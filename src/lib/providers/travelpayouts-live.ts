// Travelpayouts Flight Search API (v1/flight_search): çoklu havalimanı (AMS + RTM + EIN) canlı arama birleştiricisi.
// Sonuçlar parça parça (onPartial) akar; her teklif /git üzerinden canlı click API ile satıcıya yönlenir.
import "server-only";
import crypto from "node:crypto";
import { cityByCode } from "@/data/airports";
import { toTry, type Rates } from "../currency";
import { getRates } from "../currency-server";
import type { CabinClass, SearchQuery } from "../search";
import { airlineName, travelpayoutsProvider, travelpayoutsToken } from "./travelpayouts";
import type { BagInfo, FareConditions, FlightProvider, Leg, Offer, SearchOptions, Segment } from "./types";

const SEARCH_URL = "https://api.travelpayouts.com/v1/flight_search";
const RESULTS_URL = "https://api.travelpayouts.com/v1/flight_search_results";
const MARKER = (process.env.TRAVELPAYOUTS_MARKER || process.env.NEXT_PUBLIC_TP_MARKER || "812756").trim();
const HOST = (process.env.TRAVELPAYOUTS_HOST || "www.vluchtdeal.nl").trim();

const TRIP_CLASS: Record<CabinClass, string> = {
  economy: "Y",
  premium_economy: "W",
  business: "C",
  first: "F",
};

type RawFlight = {
  departure?: string;
  arrival?: string;
  departure_date?: string;
  departure_time?: string;
  arrival_date?: string;
  arrival_time?: string;
  duration?: number;
  delay?: number;
  operating_carrier?: string;
  marketing_carrier?: string;
  number?: string | number;
  aircraft?: string;
};

type RawTerm = {
  currency?: string;
  price?: number;
  unified_price?: number;
  url?: string | number;
  flights_baggage?: (string | boolean)[][];
  flights_handbags?: (string | boolean)[][];
  flight_additional_tariff_infos?: {
    return_before_flight?: { available?: boolean };
    change_before_flight?: { available?: boolean };
  }[][];
};

type RawProposal = {
  sign?: string;
  carriers?: string[];
  total_duration?: number;
  segment?: { flight?: RawFlight[] }[];
  terms?: Record<string, RawTerm>;
};

type InitResponse = {
  search_id?: string;
  currency_rates?: Record<string, number>;
};

type ResultChunk = {
  search_id?: string;
  proposals?: RawProposal[];
};

const normCode = (c: string) => c.replace(/^city:/i, "").trim().toUpperCase();

function signPayload(token: string, body: Record<string, unknown>): string {
  const vals = (o: unknown): string[] =>
    Array.isArray(o)
      ? o.flatMap(vals)
      : o && typeof o === "object"
        ? Object.keys(o as Record<string, unknown>)
            .sort()
            .flatMap((k) => vals((o as Record<string, unknown>)[k]))
        : [String(o)];
  return crypto.createHash("md5").update([token, ...vals(body)].join(":")).digest("hex");
}

function dayOffset(startIso: string, endIso: string): number {
  if (!startIso || !endIso || startIso === endIso) return 0;
  const diff = Math.round((Date.parse(`${endIso}T00:00:00Z`) - Date.parse(`${startIso}T00:00:00Z`)) / 86_400_000);
  return Number.isFinite(diff) && diff > 0 ? diff : 0;
}

function parseBagKg(val: string | boolean | undefined): number | undefined {
  if (typeof val !== "string") return undefined;
  const m = /PC(\d+)|^(\d+)K/i.exec(val);
  const kg = m ? Number(m[1] ?? m[2]) : NaN;
  return Number.isFinite(kg) && kg > 0 ? kg : undefined;
}

function hasBag(matrix?: (string | boolean)[][]): { included: boolean; kg?: number } {
  if (!matrix?.length) return { included: false };
  const flat = matrix.flat();
  if (!flat.length) return { included: false };
  const allOk = flat.every((v) => v !== false && v !== "" && v !== "0PC" && v !== "0K" && v !== "false");
  if (!allOk) return { included: false };
  const kg = flat.map(parseBagKg).find((n): n is number => n !== undefined);
  return { included: true, kg };
}

function buildLeg(flights: RawFlight[], fallbackDate: string): Leg | null {
  if (!flights.length) return null;
  const first = flights[0];
  const last = flights[flights.length - 1];
  const fromCode = (first.departure || "").toUpperCase();
  const toCode = (last.arrival || "").toUpperCase();
  if (!fromCode || !toCode) return null;

  const segments: Segment[] = flights.map((f, idx) => {
    const code = (f.marketing_carrier || f.operating_carrier || "").toUpperCase();
    const carrier = code ? airlineName(code) : "";
    const depDate = f.departure_date || fallbackDate;
    const arrDate = f.arrival_date || depDate;
    const nextDelay = idx < flights.length - 1 ? flights[idx + 1]?.delay : undefined;
    return {
      fromCode: (f.departure || "").toUpperCase(),
      toCode: (f.arrival || "").toUpperCase(),
      date: depDate,
      dep: (f.departure_time || "00:00").slice(0, 5),
      arr: (f.arrival_time || "00:00").slice(0, 5),
      arrDayOffset: dayOffset(depDate, arrDate),
      mins: typeof f.duration === "number" && f.duration > 0 ? f.duration : 0,
      carrier,
      flightNumber: code && f.number ? `${code} ${f.number}` : undefined,
      aircraft: f.aircraft || undefined,
      layoverMins: typeof nextDelay === "number" && nextDelay > 0 ? nextDelay : undefined,
    };
  });

  const mins = segments.reduce((sum, s) => sum + s.mins + (s.layoverMins ?? 0), 0);
  const depDate = first.departure_date || fallbackDate;
  const arrDate = last.arrival_date || depDate;
  const viaSeg = flights.length > 1 ? segments[0] : undefined;
  const airlines = [...new Set(segments.map((s) => s.carrier).filter(Boolean))];

  return {
    date: depDate,
    dep: (first.departure_time || "00:00").slice(0, 5),
    arr: (last.arrival_time || "00:00").slice(0, 5),
    arrDayOffset: dayOffset(depDate, arrDate),
    fromCode,
    toCode,
    fromCity: cityByCode(fromCode, "nl"),
    toCity: cityByCode(toCode, "nl"),
    airline: airlines.join(" + ") || "Airline",
    mins,
    stops: Math.max(0, flights.length - 1),
    via: viaSeg ? { city: cityByCode(viaSeg.toCode, "nl"), code: viaSeg.toCode, waitMins: viaSeg.layoverMins ?? 0 } : undefined,
    viaCodes: flights.length > 1 ? segments.slice(0, -1).map((s) => s.toCode) : undefined,
    segments,
  };
}

function toLiveOffer(
  p: RawProposal,
  searchId: string,
  eurRate: number,
  q: SearchQuery,
  rates: Rates,
  expiresAt: string,
): Offer | null {
  const segs = p.segment;
  if (!segs?.length) return null;
  const outLeg = buildLeg(segs[0]?.flight ?? [], q.date);
  if (!outLeg) return null;
  const inLeg = q.returnDate && segs[1]?.flight?.length ? buildLeg(segs[1].flight, q.returnDate) : undefined;
  if (q.returnDate && !inLeg) return null;

  const termEntries = Object.values(p.terms ?? {}).filter(
    (t): t is RawTerm & { unified_price: number; url: string | number } =>
      typeof t?.unified_price === "number" && t.unified_price > 0 && t.url !== undefined && t.url !== null,
  );
  if (!termEntries.length) return null;
  termEntries.sort((a, b) => a.unified_price - b.unified_price);
  const bestTerm = termEntries[0];

  const totalEur = bestTerm.unified_price / eurRate;
  if (!Number.isFinite(totalEur) || totalEur <= 0) return null;
  const totalTry = toTry(totalEur, "EUR", rates);
  const paxCount = Math.max(1, q.pax.adults + q.pax.children + q.pax.infants);
  const perPersonTry = Math.round(totalTry / paxCount);

  const carrierCodes = [...new Set((p.carriers ?? []).map((c) => c.toUpperCase()).filter(Boolean))];
  const names = carrierCodes.map((c) => airlineName(c)).filter(Boolean);
  const logos = carrierCodes.slice(0, 2).map((c) => `https://pics.avs.io/64/64/${c}.png`);

  const checked = hasBag(bestTerm.flights_baggage);
  const cabin = hasBag(bestTerm.flights_handbags);
  const bagInfo: BagInfo = {
    cabin: cabin.included,
    checked: checked.included,
    checkedCount: checked.included ? 1 : 0,
    checkedKg: checked.kg,
  };

  const tariffFlat = (bestTerm.flight_additional_tariff_infos ?? []).flat();
  const conditions: FareConditions = {};
  if (tariffFlat.some((x) => x?.return_before_flight?.available !== undefined)) {
    conditions.refundable = tariffFlat.every((x) => x?.return_before_flight?.available === true);
  }
  if (tariffFlat.some((x) => x?.change_before_flight?.available !== undefined)) {
    conditions.changeable = tariffFlat.every((x) => x?.change_before_flight?.available === true);
  }

  return {
    id: `tpl_${searchId.slice(0, 8)}_${p.sign || bestTerm.url}`,
    provider: "travelpayouts",
    query: q,
    fromCity: outLeg.fromCity,
    toCity: outLeg.toCity,
    airline: names.join(" + ") || outLeg.airline,
    airlineLogo: logos[0],
    airlineLogos: logos.length ? logos : undefined,
    outbound: outLeg,
    inbound: inLeg ?? undefined,
    price: perPersonTry,
    total: totalTry,
    raw: { amount: totalEur.toFixed(2), currency: "EUR" },
    bagInfo,
    bags: {
      cabin: { included: cabin.included ? 1 : 0, max: 0, kg: cabin.kg },
      checked: { included: checked.included ? 1 : 0, max: 0, kg: checked.kg },
    },
    cabin: q.cabin ?? "economy",
    conditions,
    passportRequired: false,
    expiresAt,
    deepLink: `/tp-click/${searchId}/${bestTerm.url}`,
  };
}

const MAX_LIVE_OFFERS = 40;

async function searchLiveOnce(q: SearchQuery, opts?: SearchOptions): Promise<Offer[]> {
  const token = travelpayoutsToken();
  if (!token) return travelpayoutsProvider.search(q, opts);

  const origin = normCode(q.from);
  const destination = normCode(q.to);
  const segments = q.returnDate
    ? [
        { origin, destination, date: q.date },
        { origin: destination, destination: origin, date: q.returnDate },
      ]
    : [{ origin, destination, date: q.date }];

  const payload: Record<string, unknown> = {
    marker: MARKER,
    host: HOST,
    user_ip: "82.161.10.10",
    locale: "nl",
    trip_class: TRIP_CLASS[q.cabin ?? "economy"] ?? "Y",
    passengers: {
      adults: q.pax.adults,
      children: q.pax.children,
      infants: q.pax.infants,
    },
    segments,
  };
  payload.signature = signPayload(token, payload);

  const [initRes, rates] = await Promise.all([
    fetch(SEARCH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }),
    getRates(),
  ]);

  if (!initRes.ok) {
    console.error("Travelpayouts canlı arama başlatılamadı:", initRes.status);
    return travelpayoutsProvider.search(q, opts);
  }
  const init = (await initRes.json()) as InitResponse;
  const searchId = init.search_id;
  const eurRate = init.currency_rates?.eur ?? 90;
  if (!searchId) return travelpayoutsProvider.search(q, opts);

  const expiresAt = new Date(Date.now() + 12 * 60 * 1000).toISOString();
  const byKey = new Map<string, Offer>();
  const deadline = Date.now() + Math.min(opts?.timeoutMs ?? 11_000, 14_000);
  let done = false;

  const snapshot = () =>
    [...byKey.values()].sort((a, b) => a.price - b.price).slice(0, MAX_LIVE_OFFERS);

  for (let poll = 0; poll < 7 && !done && Date.now() < deadline; poll++) {
    await new Promise((r) => setTimeout(r, poll === 0 ? 1100 : 1400));
    const res = await fetch(`${RESULTS_URL}?uuid=${encodeURIComponent(searchId)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    }).catch(() => null);
    if (!res || !res.ok) break;
    const chunks = (await res.json().catch(() => null)) as ResultChunk[] | null;
    if (!Array.isArray(chunks)) break;

    let added = false;
    for (const ch of chunks) {
      if (Array.isArray(ch.proposals) && ch.proposals.length) {
        for (const prop of ch.proposals) {
          const offer = toLiveOffer(prop, searchId, eurRate, q, rates, expiresAt);
          if (!offer) continue;
          const prev = byKey.get(offer.id);
          if (!prev || offer.price < prev.price) {
            byKey.set(offer.id, offer);
            added = true;
          }
        }
      }
      if (Object.keys(ch).length <= 2 && ch.search_id && !ch.proposals) {
        done = true;
      }
    }
    if (added && opts?.onPartial) opts.onPartial(snapshot());
  }

  const finalOffers = snapshot();
  return finalOffers.length ? finalOffers : travelpayoutsProvider.search(q, opts);
}

export const travelpayoutsLiveProvider: FlightProvider = {
  ...travelpayoutsProvider,
  search: searchLiveOnce,
};
