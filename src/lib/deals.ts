// Ana sayfadaki fırsatlar: popüler uçuş kartları, karakter ipuçları ve popüler rota tarihleri.
// Fiyatlar uydurulmaz; arama sonuçlarıyla aynı sağlayıcıdan (canlı Duffel ya da örnek veri) aranır.
// Amaç her şehir için en ucuz tarihi göstermek: önümüzdeki haftalardaki hafta sonu ve bir haftalık geziler
// sırayla (her 10 dakikada başka bir tarih) aranır; bulunan fiyatlar fiyat takvimine yazılır ve kartta
// son saatlerde görülen en ucuz tarih gösterilir. Örnek veri modunda tüm tarihler bir kerede taranır.
import "server-only";
import { after } from "next/server";
import { popularDestinations } from "@/data/mock/home";
import { toTry, type Rates } from "./currency";
import { getRates } from "./currency-server";
import { publishedDealsForOrigins, type DealRow } from "./deal-store";
import { dataMode, priceSource, searchFlightsCached } from "./flights";
import { backgroundRetryIn, inBackground, isSkipped } from "./providers/rate-limit";
import { airlineName } from "./providers/travelpayouts";
import { cachedRouteMonthly, editorialRouteFacts, routeSlugsForCodes, type MonthlyRouteEntry } from "./route-data";
import { addDays, todayIso, type MultiQuery } from "./search";
import type { Offer } from "./providers/types";
import { cheapestWithBags } from "./extras";
import { bestKnownPrices, routeKey, travelpayoutsDayPrices, type KnownPrice } from "./price-calendar";
import { readLiveWidgetPricesForOrigins, readLiveWidgetStrip } from "./live-price-store";

export type Deal = {
  /** Yayınlanmış fırsat motoru kaydıysa kimliği (kart /firsatlar/[id] sayfasına gider). */
  dealId?: string;
  /** Kişi başı en düşük gidiş-dönüş fiyatı (TRY). */
  price: number;
  date: string;
  returnDate: string;
  /** En ucuz teklifin gidiş bacağı */
  stops: number;
  mins: number;
  /** Bulunan havayolları, ucuzdan pahalıya (en fazla 3) */
  airlines: string[];
  /** Bulunan varış havalimanları (en fazla 3) */
  airports: string[];
  /** Fiyat takviminden geldiyse ne zaman bulunduğu (ISO zaman damgası, Duffel) */
  seenAt?: string;
  /** Ortaklık / Aviasales önbelleğinde fiyatın görüldüğü gün (YYYY-MM-DD) */
  seenDate?: string;
  /** 12 aylık ortaklık önbelleğinden seçilen "en ucuz ay" fiyatı (ör. "Aralık'ta €141'dan") */
  monthPrice?: boolean;
};

export type DealMap = Record<string, Deal | null>;

/** Fiyat olmasa bile kartta gösterilebilecek doğrulanmış uçuş bilgileri (uydurma süre içermez). */
export type RouteFact = {
  stops?: number;
  mins?: number;
  airlines?: string[];
};

export type RouteFactMap = Record<string, RouteFact | null>;

export type RouteLinkMap = Record<string, { nereden: string; nereye: string }>;

/** Verilen kalkış kodu için katalogda rota sayfası bulunan popüler şehirlerin slug eşleşmesi. */
export function popularRouteLinks(fromCode: string): RouteLinkMap {
  const out: RouteLinkMap = {};
  for (const d of popularDestinations) {
    const slugs = routeSlugsForCodes(fromCode, d.searchCode);
    if (slugs) out[d.id] = slugs;
  }
  return out;
}

/**
 * Taranan gezi tarihleri: ilk Cuma en az iki hafta sonra; 8 hafta sonu (Cuma → Pazartesi) ve
 * araya serpiştirilmiş 4 bir haftalık gezi (Cumartesi → Cumartesi).
 */
export function candidateTrips(now = new Date()): [string, string][] {
  const today = todayIso(now);
  const dow = new Date(`${today}T00:00:00Z`).getUTCDay();
  const firstFriday = addDays(today, ((5 - dow + 7) % 7) + 14);
  const out: [string, string][] = [];
  for (let i = 0; i < 8; i++) {
    const fri = addDays(firstFriday, i * 7);
    out.push([fri, addDays(fri, 3)]);
    if (i % 2 === 1) out.push([addDays(fri, 1), addDays(fri, 8)]);
  }
  return out;
}

/** Canlıda her şehir için bu 10 dakikalık dilimde aranacak tek tarih (şehirler farklı tarihlerden başlar). */
function rotatingTrip(index: number, now = Date.now()): [string, string] {
  const trips = candidateTrips(new Date(now));
  const slot = Math.floor(now / (10 * 60 * 1000));
  return trips[(slot + index * 5) % trips.length];
}

async function findDeal(from: string[], to: string, trips: [string, string][]): Promise<Deal | null> {
  const settled = await Promise.allSettled(
    trips.map(([date, returnDate]) =>
      searchFlightsCached({ from, to: [to], date, returnDate, pax: { adults: 1, children: 0, infants: 0 }, cabin: "economy" }),
    ),
  );
  settled.forEach((r) => r.status === "rejected" && !isSkipped(r.reason) && console.error("Fırsat araması başarısız:", from.join(","), to, r.reason));
  const offers: Offer[] = settled.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  if (!offers.length) return null;
  offers.sort((a, b) => a.price - b.price);
  const best = offers[0];
  const distinct = (list: string[]) => [...new Set(list)].slice(0, 3);
  return {
    price: best.price,
    date: best.query.date,
    returnDate: best.query.returnDate ?? addDays(best.query.date, 3),
    stops: best.outbound.stops,
    mins: best.outbound.mins,
    airlines: distinct(offers.flatMap((o) => o.airline.split(" + "))),
    airports: distinct(offers.map((o) => o.outbound.toCode)),
  };
}

/** Canlı API'yi boğmamak için aynı anda en fazla `limit` rota aranır. */
async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

// Canlıda/testte Duffel istek sınırını zorlamaz; Travelpayouts aylık önbelleği rota başına tek istektir.
const concurrency = () => (dataMode() === "demo" ? 16 : priceSource() === "travelpayouts" ? 8 : 3);

// Ayrı bir fırsat önbelleği yok: kart fiyatı her seferinde sonuç sayfasının kullandığı arama önbelleğinden
// hesaplanır. Böylece karta tıklayınca açılan aramadaki en ucuz fiyat, kartta yazanla aynıdır.
/** Örnek modda tüm tarihler, canlıda bu dilimin tek tarihi aranır. */
async function dealFor(from: string[], to: string, index: number): Promise<Deal | null> {
  try {
    // Arka plan önceliği: ziyaretçinin kendi araması istek sınırında önce gelir
    return await inBackground(() => findDeal(from, to, dataMode() === "demo" ? candidateTrips() : [rotatingTrip(index)]));
  } catch (e) {
    if (isSkipped(e)) return null;
    console.error("Fırsat hesaplanamadı:", from.join(","), to, e instanceof Error ? e.message : e);
    return null;
  }
}

/** Fiyat takviminde bilinen daha ucuz bir tarih varsa onu kullanır. */
function cheaper(found: Deal | null, known: KnownPrice | undefined): Deal | null {
  if (!known || (found && found.price <= known.price)) return found;
  if (!known.details && !found) return null;
  const d = known.details ?? found!;
  return {
    price: known.price,
    date: known.depart,
    returnDate: addDays(known.depart, known.nights),
    stops: d.stops,
    mins: d.mins,
    airlines: d.airlines,
    airports: d.airports,
    seenAt: known.seenAt,
  };
}

/**
 * Sayfa en fazla `ms` bekler: o ana kadar bulunanlar döner, kalan aramalar arka planda sürüp önbelleğe yazılır
 * (ilk ziyaretçi birkaç kartta "Fiyatlara bak" görür, sonrakiler fiyatları hemen görür).
 */
async function withDeadline<T>(keys: string[], run: (key: string) => Promise<T>, ms: number): Promise<Record<string, T>> {
  const out: Record<string, T> = {};
  const all = mapLimit(keys, concurrency(), async (k) => {
    out[k] = await run(k);
  });
  // Sayfa yanıtlandıktan sonra da kalan aramalar bitsin (sunucusuz ortamda aksi halde yarıda kalır)
  try {
    after(() => all);
  } catch {
    // Derleme sırasında istek bağlamı yok; orada zaten tamamı beklenir
  }
  await Promise.race([all, new Promise((r) => setTimeout(r, ms))]);
  return { ...out };
}

const DEADLINE_MS = 9000;
/** 16.1: 2 haftadan (14 gün) eski fiyatlar ana sayfada gösterilmez. */
const MAX_SEEN_AGE_DAYS = 14;

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

function isFreshSeenDate(seenAt: string | null | undefined, today: string): seenAt is string {
  if (!seenAt || !/^\d{4}-\d{2}-\d{2}$/.test(seenAt)) return false;
  const age = daysBetween(seenAt, today);
  return age >= -1 && age <= MAX_SEEN_AGE_DAYS;
}

/** Gerçek Travelpayouts aylık kayıtlarından yalnızca doğrulanmış uçuş bilgilerini çıkarır (uydurma süre yok). */
function factsFromMonthlyEntries(entries: MonthlyRouteEntry[]): RouteFact | null {
  if (!entries.length) return null;
  const withTransfers = entries.filter((e) => typeof e.transfers === "number");
  const hasDirect = withTransfers.some((e) => e.transfers === 0);
  const stops = hasDirect
    ? 0
    : withTransfers.length
      ? Math.min(...withTransfers.map((e) => e.transfers!))
      : undefined;

  const durPool = hasDirect ? entries.filter((e) => e.transfers === 0) : entries;
  const validDurs = durPool
    .map((e) => e.durationTo)
    .filter((d): d is number => typeof d === "number" && d >= 35);
  const mins = validDurs.length ? Math.min(...validDurs) : undefined;

  const counts = new Map<string, number>();
  for (const e of durPool) {
    if (!e.airline) continue;
    const name = airlineName(e.airline);
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const airlines = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name);

  if (stops === undefined && mins === undefined && airlines.length === 0) return null;
  return {
    ...(stops !== undefined ? { stops } : {}),
    ...(mins !== undefined ? { mins } : {}),
    ...(airlines.length ? { airlines } : {}),
  };
}

/**
 * 16.1 + 16.2: Rota sayfalarıyla aynı 12 aylık Travelpayouts önbelleğinden (`cachedRouteMonthly`)
 * hem en ucuz taze ayı (seenAt ≤ 14 gün, gidiş +3..+365 gün) hem de gerçek uçuş bilgisini üretir.
 */
async function tpMonthlyFor(
  from: string[],
  to: string,
  fallbackAirport: string,
  rates: Rates,
): Promise<{ deal: Deal | null; fact: RouteFact | null }> {
  const dest = to.replace(/^city:/, "");
  const origins = [...new Set(from.map((c) => c.replace(/^city:/, "")))].filter((o) => o && o !== dest);
  if (!origins.length) return { deal: null, fact: null };

  const settled = await Promise.allSettled(origins.map((o) => cachedRouteMonthly(o, dest)));
  const allEntries: MonthlyRouteEntry[] = [];
  for (const r of settled) {
    if (r.status === "fulfilled" && r.value) {
      allEntries.push(...Object.values(r.value));
    }
  }

  const fact = factsFromMonthlyEntries(allEntries) ?? editorialRouteFacts(origins[0], dest);

  const today = todayIso();
  const minDate = addDays(today, 3);
  const maxDate = addDays(today, 365);

  const eligible = allEntries.filter((e) => {
    if (
      typeof e.priceEur !== "number" ||
      e.priceEur <= 0 ||
      e.date < minDate ||
      e.date > maxDate ||
      !e.returnDate ||
      e.returnDate <= e.date ||
      !isFreshSeenDate(e.seenAt, today)
    ) {
      return false;
    }
    if (typeof e.transfers === "number" && e.transfers > 1) return false;
    // Yakın tarihli uçuşlarda (≤ 10 gün) eski önbellek canlıda tutmaz: en fazla 2 günlük kayıt kabul edilir
    if (daysBetween(today, e.date) <= 10 && daysBetween(e.seenAt, today) > 2) return false;
    return true;
  });

  if (!eligible.length) return { deal: null, fact };

  eligible.sort(
    (a, b) => a.priceEur - b.priceEur || (a.transfers ?? 9) - (b.transfers ?? 9) || a.date.localeCompare(b.date),
  );
  const cheapest = eligible[0];
  const cheapestDirect = eligible.find((e) => e.transfers === 0);
  const best =
    cheapestDirect &&
    cheapest.transfers !== 0 &&
    cheapestDirect.priceEur <= Math.min(cheapest.priceEur * 1.25, cheapest.priceEur + 35)
      ? cheapestDirect
      : cheapest;

  const airlinePool = best.transfers === 0 ? eligible.filter((x) => x.transfers === 0) : eligible;
  const airlines = [
    ...new Set(
      [best, ...airlinePool.slice(0, 8)]
        .map((x) => (x.airline ? airlineName(x.airline) : ""))
        .filter(Boolean),
    ),
  ].slice(0, 3);

  const airports = [
    ...new Set(
      [best, ...eligible.slice(1, 8)]
        .map((x) => x.destinationAirport || dest)
        .filter(Boolean),
    ),
  ].slice(0, 3);

  const bestMins = typeof best.durationTo === "number" && best.durationTo >= 35 ? best.durationTo : (fact?.mins ?? 0);

  return {
    deal: {
      price: toTry(best.priceEur, "EUR", rates),
      date: best.date,
      returnDate: best.returnDate!,
      stops: typeof best.transfers === "number" ? best.transfers : (fact?.stops ?? 0),
      mins: bestMins,
      airlines: airlines.length ? airlines : (fact?.airlines ?? []),
      airports: airports.length ? airports : [fallbackAirport],
      seenDate: best.seenAt!,
      monthPrice: true,
    },
    fact,
  };
}

async function tpDealFor(from: string[], to: string, fallbackAirport: string, rates: Rates): Promise<Deal | null> {
  return (await tpMonthlyFor(from, to, fallbackAirport, rates)).deal;
}

/**
 * Popüler uçuş kartları için seçilen kalkış yerlerinden fırsatlar + doğrulanmış uçuş bilgileri.
 * Yayınlanmış fırsatlar önceliklidir (seen_at ≤ 14 gün); yoksa ortaklık modunda rota sayfalarıyla
 * paylaşılan 12 aylık `cachedRouteMonthly` önbelleği kullanılır.
 */
export async function getDestinationDealsWithMeta(
  from: string[],
  deadlineMs = DEADLINE_MS,
): Promise<{ deals: DealMap; meta: RouteFactMap }> {
  const list = popularDestinations.map((d, i) => ({
    id: d.id as string,
    code: d.code,
    to: d.searchCode,
    airports: d.airports,
    index: i,
  }));

  const src = priceSource();
  const rates = src !== "demo" ? await getRates() : undefined;
  const today = todayIso();

  // Yayınlanmış fırsat motoru kayıtları (yalnızca gerçek modda ve 14 gün kuralına uyanlar)
  const publishedMap = new Map<string, Deal>();
  if (src !== "demo" && rates) {
    const pubRows = await publishedDealsForOrigins(from).catch((): DealRow[] => []);
    for (const d of list) {
      const destCodes = new Set([d.code, d.to.replace(/^city:/, ""), ...d.airports]);
      const match = pubRows.find(
        (r) =>
          destCodes.has(r.destination) &&
          r.return_date &&
          r.return_date > r.depart &&
          r.depart >= addDays(today, 3) &&
          isFreshSeenDate(r.seen_at, today),
      );
      if (match && match.return_date) {
        const ed = editorialRouteFacts(from[0], d.to);
        publishedMap.set(d.id, {
          dealId: match.id,
          price: toTry(match.price_eur, "EUR", rates),
          date: match.depart,
          returnDate: match.return_date,
          stops: match.transfers ?? ed?.stops ?? 0,
          mins: ed?.mins ?? 0,
          airlines: match.airline ? [airlineName(match.airline)] : (ed?.airlines ?? []),
          airports: [match.destination],
          seenDate: match.seen_at ?? undefined,
          monthPrice: true,
        });
      }
    }
  }

  const remaining = list.filter((d) => !publishedMap.has(d.id));
  const byId = new Map(remaining.map((d) => [d.id, d]));

  // Ortaklık modunda (Travelpayouts): paylaşılan 12 aylık önbellek + son 24 saatlik canlı widget beslemesi
  if (src === "travelpayouts" && rates) {
    const [tpFound, liveRows] = await Promise.all([
      remaining.length
        ? withDeadline(
            [...byId.keys()],
            (id) => {
              const item = byId.get(id)!;
              return tpMonthlyFor(from, item.to, item.code, rates);
            },
            deadlineMs,
          )
        : Promise.resolve({} as Record<string, { deal: Deal | null; fact: RouteFact | null }>),
      readLiveWidgetPricesForOrigins(from, 24).catch(() => []),
    ]);
    const minLiveDate = addDays(today, 3);
    const deals: DealMap = {};
    const meta: RouteFactMap = {};
    for (const d of list) {
      const pub = publishedMap.get(d.id);
      if (pub) {
        deals[d.id] = pub;
        meta[d.id] = editorialRouteFacts(from[0], d.to);
      } else {
        const hit = tpFound[d.id];
        const fact = hit?.fact ?? editorialRouteFacts(from[0], d.to);
        let deal = hit?.deal ?? null;
        const destCodes = new Set([d.code, d.to.replace(/^city:/i, ""), ...d.airports].map((c) => c.toUpperCase()));
        const liveMatches = liveRows.filter(
          (r) => destCodes.has(r.dest) && r.returnDate && r.depart >= minLiveDate,
        );
        if (liveMatches.length) {
          // Aynı tarihte canlı widget fiyatı görüldüyse eski önbellek fiyatını kesin canlı fiyatla güncelle
          const sameDate = deal
            ? liveMatches.find((r) => r.depart === deal!.date && r.returnDate === deal!.returnDate)
            : undefined;
          if (sameDate && deal) {
            deal = { ...deal, price: sameDate.priceTry, seenDate: sameDate.seenAt.slice(0, 10) };
          }
          // Başka bir tarihte daha ucuz taze canlı fiyat varsa onu öne al (mevcut referansın %60'ından şüpheli biçimde düşük değilse)
          const cheapestLive = [...liveMatches].sort((a, b) => a.priceTry - b.priceTry)[0];
          const plausibleLive = !deal || cheapestLive.priceTry >= deal.price * 0.6;
          if (cheapestLive && cheapestLive.returnDate && plausibleLive && (!deal || cheapestLive.priceTry < deal.price)) {
            deal = {
              price: cheapestLive.priceTry,
              date: cheapestLive.depart,
              returnDate: cheapestLive.returnDate,
              stops: fact?.stops ?? deal?.stops ?? 0,
              mins: fact?.mins ?? deal?.mins ?? 0,
              airlines: fact?.airlines ?? deal?.airlines ?? [],
              airports: [cheapestLive.dest],
              seenDate: cheapestLive.seenAt.slice(0, 10),
              monthPrice: true,
            };
          }
        }
        deals[d.id] = deal;
        meta[d.id] = fact;
      }
    }
    return { deals, meta };
  }

  const [found, known] = remaining.length
    ? await Promise.all([
        withDeadline([...byId.keys()], (id) => dealFor(from, byId.get(id)!.to, byId.get(id)!.index), deadlineMs),
        bestKnownPrices(remaining.map((d) => ({ from, to: [d.to] }))).catch(() => ({}) as Record<string, KnownPrice>),
      ])
    : [{}, {} as Record<string, KnownPrice>];

  const deals: DealMap = {};
  const meta: RouteFactMap = {};
  for (const d of list) {
    deals[d.id] = publishedMap.get(d.id) ?? cheaper(found[d.id] ?? null, known[routeKey({ from, to: [d.to] })]);
    meta[d.id] = editorialRouteFacts(from[0], d.to);
  }
  return { deals, meta };
}

/** Popüler uçuş kartları için seçilen kalkış yerlerinden fırsatlar. */
export async function getDestinationDeals(from: string[], deadlineMs = DEADLINE_MS): Promise<DealMap> {
  return (await getDestinationDealsWithMeta(from, deadlineMs)).deals;
}

/**
 * Popüler rota bağlantılarının tarihleri: fiyat takviminde bilinen en ucuz tarih; bilinmiyorsa ilk aday hafta sonu.
 * Canlıda yeni arama yapılmaz (rotalarda fiyat gösterilmiyor). Örnek modda en ucuz tarih hesaplanır.
 */
export async function getRouteDates(routes: [string, string][]): Promise<Record<string, { date: string; returnDate: string }>> {
  const key = ([f, t]: [string, string]) => `${f}>${t}`;
  const first = candidateTrips()[0];
  const fallback = { date: first[0], returnDate: first[1] };
  if (dataMode() === "demo") {
    const deals = await Promise.all(routes.map(([f, t], i) => dealFor([f], t, i)));
    return Object.fromEntries(routes.map((r, i) => [key(r), deals[i] ? { date: deals[i]!.date, returnDate: deals[i]!.returnDate } : fallback]));
  }
  const known = await bestKnownPrices(routes.map(([f, t]) => ({ from: [f], to: [t] }))).catch(() => ({}) as Record<string, KnownPrice>);
  return Object.fromEntries(
    routes.map(([f, t]) => {
      const k = known[routeKey({ from: [f], to: [t] })];
      return [key([f, t]), k ? { date: k.depart, returnDate: addDays(k.depart, k.nights) } : fallback];
    }),
  );
}

/**
 * Esnek tarih şeridinde bir günün en düşük kişi başı fiyatı: sonuç sayfasıyla aynı (önbellekli) arama,
 * bu yüzden şeritteki fiyat o güne tıklayınca çıkan en ucuz uçuşla aynıdır ve tıklayınca sonuç anında gelir.
 * Eski (takvimde saklanan) fiyat gösterilmez: tıklayınca çıkan fiyatla çelişirdi. İstek sınırı darken arama
 * gönderilmez, `busy` döner ve şerit istek hakkı yenilenince (`retryMs`) yeniden sorar.
 * `price: null` o gün uçuş yok; `failed` fiyat alınamadı.
 */
export async function getDayPrice(q: MultiQuery): Promise<{ price: number | null; busy?: boolean; retryMs?: number; failed?: boolean }> {
  if (priceSource() === "travelpayouts") {
    if (q.bags && (q.bags.cabin || q.bags.checked)) return { price: null };
    const nights = q.returnDate ? Math.round((Date.parse(q.returnDate) - Date.parse(q.date)) / 86_400_000) : -1;
    const { prices, failed } = await travelpayoutsDayPrices({ from: q.from, to: q.to, cabin: q.cabin ?? "economy" }, q.date, 1, nights);
    return failed ? { price: null, failed: true } : { price: prices[q.date] ?? null };
  }
  try {
    const offers = await inBackground(() => searchFlightsCached(q));
    return { price: cheapestWithBags(offers, q.bags) };
  } catch (e) {
    if (isSkipped(e)) return { price: null, busy: true, retryMs: backgroundRetryIn() };
    console.error("Gün fiyatı alınamadı:", q.date, e instanceof Error ? e.message : e);
    return { price: null, failed: true };
  }
}

/**
 * Esnek tarih şeridi (±3 gün) için Travelpayouts ay verisi: tek/iki `grouped_prices` isteğiyle tüm komşu günler.
 * Kayıt olmayan günler `null` döner; `seen` alanı her fiyatın görüldüğü günü (YYYY-MM-DD) taşır.
 */
export async function getStripPrices(
  q: MultiQuery,
): Promise<{ prices: Record<string, number | null>; seen: Record<string, string | null>; failed: boolean }> {
  const today = todayIso();
  const days = [-3, -2, -1, 0, 1, 2, 3].map((n) => addDays(q.date, n)).filter((d) => d >= today);
  const empty = () => ({
    prices: Object.fromEntries(days.map((d) => [d, null])),
    seen: Object.fromEntries(days.map((d) => [d, null])),
    failed: false,
  });
  const totalPax = q.pax.adults + q.pax.children + q.pax.infants;
  if (!days.length || totalPax > 1 || (q.bags && (q.bags.cabin || q.bags.checked)) || (q.cabin && q.cabin !== "economy")) {
    return empty();
  }
  const nights = q.returnDate ? Math.round((Date.parse(q.returnDate) - Date.parse(q.date)) / 86_400_000) : -1;
  const [{ prices, seen, failed }, liveOverlay] = await Promise.all([
    travelpayoutsDayPrices({ from: q.from, to: q.to, cabin: q.cabin ?? "economy" }, days[0], days.length, nights),
    q.from.length === 1 && q.to.length === 1
      ? readLiveWidgetStrip(q.from[0], q.to[0], days, nights, 24).catch(() => ({} as Record<string, { priceTry: number; seenDate: string }>))
      : Promise.resolve({} as Record<string, { priceTry: number; seenDate: string }>),
  ]);
  if (failed) return { prices: {}, seen: {}, failed: true };
  return {
    prices: Object.fromEntries(days.map((d) => [d, liveOverlay[d]?.priceTry ?? prices[d] ?? null])),
    seen: Object.fromEntries(days.map((d) => [d, liveOverlay[d]?.seenDate ?? seen[d] ?? null])),
    failed: false,
  };
}

/**
 * Arama kutusu için: bu rotanın bilinen en ucuz gidiş-dönüş tarihi (fiyat takviminden; örnek modda taranır).
 * Bilinmiyorsa null: kutu tarihi boş bırakır, kullanıcı seçer.
 */
export async function getBestDates(from: string[], to: string[]): Promise<{ date: string; returnDate: string; price: number } | null> {
  if (dataMode() === "demo") {
    const deal = await findDeal(from, to[0], candidateTrips()).catch(() => null);
    return deal ? { date: deal.date, returnDate: deal.returnDate, price: deal.price } : null;
  }
  if (priceSource() === "travelpayouts") {
    const rates = await getRates();
    const deal = await tpDealFor(from, to[0], to[0].replace(/^city:/, ""), rates).catch(() => null);
    if (deal) return { date: deal.date, returnDate: deal.returnDate, price: deal.price };
  }
  const known = await bestKnownPrices([{ from, to }]).catch(() => ({}) as Record<string, KnownPrice>);
  const k = known[routeKey({ from, to })];
  return k ? { date: k.depart, returnDate: addDays(k.depart, k.nights), price: k.price } : null;
}
