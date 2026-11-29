// Fiyatlı takvim. Ortaklık modunda (Travelpayouts) ayın fiyatları tek istekte `grouped_prices` ile çekilir.
// Duffel'da "ayın fiyatları" sorgusu olmadığı için sitede yapılan her aramanın kişi başı en düşük fiyatı
// Supabase'de saklanır ve son 24 saatte görülenler gösterilir. Örnek modda fiyatlar doğrudan hesaplanır.
import "server-only";
import { unstable_cache } from "next/cache";
import { findAirport } from "@/data/airports";
import { supabaseAdmin } from "./auth/supabase-server";
import { toTry } from "./currency";
import { getRates } from "./currency-server";
import { dataMode, priceSource, searchFlights } from "./flights";
import { groupedPrices, returnMonthPrices, seenOn } from "./providers/travelpayouts";
import { addDays, todayIso, type MultiQuery } from "./search";
import type { Offer } from "./providers/types";

/** Takvimde gösterilecek en eski fiyat */
const MAX_AGE_MS = 24 * 3600 * 1000;

export type CalendarRoute = { from: string[]; to: string[]; cabin: string };

export const routeKey = (r: Pick<CalendarRoute, "from" | "to">) => `${[...r.from].sort().join(",")}>${[...r.to].sort().join(",")}`;
const nightsOf = (q: { date: string; returnDate?: string }) =>
  q.returnDate ? Math.round((Date.parse(q.returnDate) - Date.parse(q.date)) / 86400000) : -1;

/** Arama sonucunun en düşük fiyatını kaydeder. Yalnızca yetişkinli aramalar (çocuk/bebek fiyatı kişi başını değiştirir). */
export async function recordPrice(q: MultiQuery, offers: Offer[]): Promise<void> {
  const mode = dataMode();
  if (mode === "demo" || !offers.length || q.pax.children || q.pax.infants) return;
  const admin = supabaseAdmin();
  if (!admin) return;
  const row = {
    route: routeKey({ from: q.from, to: q.to }),
    cabin: q.cabin ?? "economy",
    mode,
    depart: q.date,
    nights: nightsOf(q),
    price_try: Math.min(...offers.map((o) => o.price)),
    seen_at: new Date().toISOString(),
  };
  try {
    let { error } = await admin.from("price_calendar").upsert({ ...row, details: detailsOf(offers) });
    // 0003 göçü çalıştırılmadıysa "details" sütunu yoktur: fiyat yine de kaydedilsin
    if (error && /details/.test(error.message)) ({ error } = await admin.from("price_calendar").upsert(row));
    if (error) console.error("Takvim fiyatı kaydedilemedi:", error.message);
  } catch (e) {
    console.error("Takvim fiyatı kaydedilemedi:", e instanceof Error ? e.message : e);
  }
}

/** Kartlarda gösterilen özet: en ucuz teklifin gidiş bacağı, bulunan havayolları ve varış havalimanları. */
export type PriceDetails = { stops: number; mins: number; airlines: string[]; airports: string[] };

function detailsOf(offers: Offer[]): PriceDetails {
  const sorted = [...offers].sort((a, b) => a.price - b.price);
  const distinct = (list: string[]) => [...new Set(list)].slice(0, 3);
  return {
    stops: sorted[0].outbound.stops,
    mins: sorted[0].outbound.mins,
    airlines: distinct(sorted.flatMap((o) => o.airline.split(" + "))),
    airports: distinct(sorted.map((o) => o.outbound.toCode)),
  };
}

export type KnownPrice = { depart: string; nights: number; price: number; seenAt: string; details?: PriceDetails };

/**
 * Rotaların son `maxAgeH` saatte görülen en ucuz gidiş-dönüş fiyatı (yalnızca yetişkinli aramalardan, ekonomi).
 * Tablo yoksa ya da Supabase bağlı değilse boş döner.
 */
export async function bestKnownPrices(routes: Pick<CalendarRoute, "from" | "to">[], maxAgeH = 6): Promise<Record<string, KnownPrice>> {
  const mode = dataMode();
  const admin = mode === "demo" ? null : supabaseAdmin();
  if (!admin || !routes.length) return {};
  const keys = [...new Set(routes.map(routeKey))];
  const since = new Date(Date.now() - maxAgeH * 3600 * 1000).toISOString();
  // En az iki gün sonrası: yarının uçuşu "fırsat" diye gösterilmez
  const fromDay = addDays(new Date().toISOString().slice(0, 10), 2);
  const query = (cols: string) =>
    admin
      .from("price_calendar")
      .select(cols)
      .in("route", keys)
      .eq("cabin", "economy")
      .eq("mode", mode)
      .gte("nights", 0)
      .gte("depart", fromDay)
      .gte("seen_at", since)
      .order("price_try", { ascending: true })
      .limit(500)
      .returns<{ route: string; depart: string; nights: number; price_try: number; seen_at: string; details?: PriceDetails | null }[]>();
  let { data, error } = await query("route, depart, nights, price_try, seen_at, details");
  // 0003 göçü yoksa özetsiz okunur
  if (error && /details/.test(error.message)) ({ data, error } = await query("route, depart, nights, price_try, seen_at"));
  if (error) {
    console.error("Bilinen fiyatlar okunamadı:", error.message);
    return {};
  }
  const out: Record<string, KnownPrice> = {};
  for (const r of data ?? []) {
    if (out[r.route]) continue; // fiyata göre sıralı: ilk görülen en ucuzu
    out[r.route] = { depart: r.depart, nights: r.nights, price: r.price_try, seenAt: r.seen_at, details: r.details ?? undefined };
  }
  return out;
}

export type CalendarPrices = {
  /** Gidiş günü → fiyat (gidiş-dönüşte `nights` gecelik yolculuk, tek yönde tek yön) */
  departs: Record<string, number>;
  /** `depart` sabitken dönüş günü → fiyat */
  returns: Record<string, number>;
};

/** `first` gününden başlayan `days` gün için bilinen fiyatlar. */
export async function getCalendarPrices(
  r: CalendarRoute,
  first: string,
  days: number,
  nights: number,
  depart?: string,
): Promise<CalendarPrices> {
  if (priceSource() === "travelpayouts") return travelpayoutsCalendarPrices(r, first, days, nights, depart);
  const mode = dataMode();
  if (mode === "demo") return demoPrices(r, first, days, nights, depart);
  const admin = supabaseAdmin();
  const out: CalendarPrices = { departs: {}, returns: {} };
  if (!admin) return out;
  const since = new Date(Date.now() - MAX_AGE_MS).toISOString();
  const base = () =>
    admin.from("price_calendar").select("depart, nights, price_try").eq("route", routeKey(r)).eq("cabin", r.cabin).eq("mode", mode).gte("seen_at", since);
  const [a, b] = await Promise.all([
    base().eq("nights", nights).gte("depart", first).lte("depart", addDays(first, days - 1)),
    depart && nights >= 0 ? base().eq("depart", depart).gte("nights", 0) : Promise.resolve({ data: [], error: null }),
  ]);
  if (a.error || b.error) {
    console.error("Takvim fiyatları okunamadı:", (a.error ?? b.error)?.message);
    return out;
  }
  for (const row of a.data ?? []) out.departs[row.depart] = row.price_try;
  for (const row of b.data ?? []) out.returns[addDays(row.depart, row.nights)] = row.price_try;
  return out;
}

// ---- Travelpayouts aylık önbellek (`grouped_prices`) ----
const TP_MONTH_TTL = 10 * 60;
const TP_SOON_MS = 3 * 3600 * 1000;
const MAX_TP_PAIRS = 9;

/** Aviasales şehir kodlarını (IST, LON, PAR…) doğrudan tanır; `city:` öneki kaldırılır. */
function tpPairs(from: string[], to: string[]): [string, string][] {
  const clean = (list: string[]) => [...new Set(list.map((c) => c.replace(/^city:/, "")))];
  const pairs: [string, string][] = [];
  for (const f of clean(from)) {
    for (const t of clean(to)) {
      if (f === t) continue;
      const a = findAirport(f);
      const b = findAirport(t);
      if (a && b && a.slug === b.slug && a.country === b.country) continue;
      pairs.push([f, t]);
      if (pairs.length >= MAX_TP_PAIRS) return pairs;
    }
  }
  return pairs;
}

type GroupedDayEntry = { price: number; seenAt: string | null };

async function loadGroupedMonth(
  origin: string,
  destination: string,
  depMonth: string,
  retMonth: string,
  nights: number,
  cabin: string,
): Promise<Record<string, GroupedDayEntry>> {
  const [data, rates] = await Promise.all([
    groupedPrices({
      origin,
      destination,
      departureAt: depMonth,
      returnAt: retMonth || undefined,
      groupBy: "departure_at",
      minTripDuration: nights >= 0 ? nights : undefined,
      maxTripDuration: nights >= 0 ? nights : undefined,
      cabin: cabin as MultiQuery["cabin"],
    }),
    getRates(),
  ]);
  const out: Record<string, GroupedDayEntry> = {};
  const cutoff = Date.now() + TP_SOON_MS;
  for (const [key, item] of Object.entries(data)) {
    if (!item || typeof item.price !== "number" || !item.departure_at) continue;
    if (Date.parse(item.departure_at) <= cutoff) continue;
    const depDate = item.departure_at.slice(0, 10) || key;
    if (nights >= 0) {
      if (!item.return_at) continue;
      const actualNights = Math.round((Date.parse(item.return_at.slice(0, 10)) - Date.parse(depDate)) / 86_400_000);
      if (actualNights !== nights) continue;
    }
    const price = toTry(item.price, "EUR", rates);
    const seenAt =
      (item.found_at && /^\d{4}-\d{2}-\d{2}/.test(item.found_at) ? item.found_at.slice(0, 10) : null) ??
      (item.link ? seenOn(item.link) ?? null : null);
    if (out[depDate] === undefined || price < out[depDate].price) {
      out[depDate] = { price, seenAt };
    }
  }
  return out;
}

const cachedGroupedMonth = unstable_cache(loadGroupedMonth.bind(null), ["tp-grouped-v2"], { revalidate: TP_MONTH_TTL });
const groupedInFlight = new Map<string, Promise<Record<string, GroupedDayEntry>>>();

function getGroupedMonth(
  origin: string,
  destination: string,
  depMonth: string,
  retMonth: string,
  nights: number,
  cabin: string,
): Promise<Record<string, GroupedDayEntry>> {
  const key = `${origin}|${destination}|${depMonth}|${retMonth}|${nights}|${cabin}`;
  let p = groupedInFlight.get(key);
  if (!p) {
    p = cachedGroupedMonth(origin, destination, depMonth, retMonth, nights, cabin).finally(() => groupedInFlight.delete(key));
    groupedInFlight.set(key, p);
  }
  return p;
}

async function loadReturnMonth(
  origin: string,
  destination: string,
  depart: string,
  retMonth: string,
  cabin: string,
): Promise<Record<string, number>> {
  return returnMonthPrices({ origin, destination, depart, returnMonth: retMonth, cabin: cabin as MultiQuery["cabin"] });
}

const cachedReturnMonth = unstable_cache(loadReturnMonth.bind(null), ["tp-returns-v1"], { revalidate: TP_MONTH_TTL });
const returnInFlight = new Map<string, Promise<Record<string, number>>>();

function getReturnMonth(
  origin: string,
  destination: string,
  depart: string,
  retMonth: string,
  cabin: string,
): Promise<Record<string, number>> {
  const key = `${origin}|${destination}|${depart}|${retMonth}|${cabin}`;
  let p = returnInFlight.get(key);
  if (!p) {
    p = cachedReturnMonth(origin, destination, depart, retMonth, cabin).finally(() => returnInFlight.delete(key));
    returnInFlight.set(key, p);
  }
  return p;
}

/**
 * Travelpayouts `grouped_prices` ile verilen tarih aralığının gün fiyatları (kişi başı TRY).
 * Her ay tek istekte çekilir ve 10 dk önbellekte tutulur; kayıt olmayan günler sonuçta yer almaz.
 */
export async function travelpayoutsDayPrices(
  r: CalendarRoute,
  first: string,
  days: number,
  nights: number,
): Promise<{ prices: Record<string, number>; seen: Record<string, string | null>; failed: boolean }> {
  const today = todayIso();
  const wanted = Array.from({ length: days }, (_, i) => addDays(first, i)).filter((d) => d >= today);
  if (!wanted.length) return { prices: {}, seen: {}, failed: false };
  const pairs = tpPairs(r.from, r.to);
  if (!pairs.length) return { prices: {}, seen: {}, failed: false };

  // Gidiş-dönüşte dönüş ertesi aya taşabileceği için gereken (gidişAyı, dönüşAyı) çiftleri toplanır
  const monthPairs = new Map<string, [string, string]>();
  for (const d of wanted) {
    const depMonth = d.slice(0, 7);
    const retMonth = nights >= 0 ? addDays(d, nights).slice(0, 7) : "";
    monthPairs.set(`${depMonth}|${retMonth}`, [depMonth, retMonth]);
  }

  const tasks: Promise<Record<string, GroupedDayEntry>>[] = [];
  for (const [origin, destination] of pairs) {
    for (const [depMonth, retMonth] of monthPairs.values()) {
      tasks.push(getGroupedMonth(origin, destination, depMonth, retMonth, nights, r.cabin));
    }
  }

  const settled = await Promise.allSettled(tasks);
  const ok = settled.filter((s): s is PromiseFulfilledResult<Record<string, GroupedDayEntry>> => s.status === "fulfilled");
  if (settled.length && !ok.length) {
    console.error("Travelpayouts ay fiyatları alınamadı:", (settled[0] as PromiseRejectedResult).reason);
    return { prices: {}, seen: {}, failed: true };
  }
  settled.forEach((s) => s.status === "rejected" && console.error("Travelpayouts ay fiyatı başarısız:", s.reason));

  const wantedSet = new Set(wanted);
  const prices: Record<string, number> = {};
  const seen: Record<string, string | null> = {};
  for (const res of ok) {
    for (const [day, entry] of Object.entries(res.value)) {
      if (!wantedSet.has(day)) continue;
      if (prices[day] === undefined || entry.price < prices[day]) {
        prices[day] = entry.price;
        seen[day] = entry.seenAt;
      }
    }
  }
  return { prices, seen, failed: false };
}

/** Takvim ve fiyat trendi için Travelpayouts ay verisi. `depart` verilirse yalnızca dönüş günleri çekilir. */
export async function travelpayoutsCalendarPrices(
  r: CalendarRoute,
  first: string,
  days: number,
  nights: number,
  depart?: string,
): Promise<CalendarPrices> {
  if (depart && nights >= 0) {
    const wanted = Array.from({ length: days }, (_, i) => addDays(first, i)).filter((d) => d > depart);
    const pairs = tpPairs(r.from, r.to);
    if (!wanted.length || !pairs.length) return { departs: {}, returns: {} };
    const retMonths = [...new Set(wanted.map((d) => d.slice(0, 7)))];
    const tasks = pairs.flatMap(([origin, destination]) =>
      retMonths.map((retMonth) => getReturnMonth(origin, destination, depart, retMonth, r.cabin)),
    );
    const settled = await Promise.allSettled(tasks);
    settled.forEach((s) => s.status === "rejected" && console.error("Travelpayouts dönüş ayı başarısız:", s.reason));
    const wantedSet = new Set(wanted);
    const returns: Record<string, number> = {};
    for (const s of settled) {
      if (s.status !== "fulfilled") continue;
      for (const [day, price] of Object.entries(s.value)) {
        if (!wantedSet.has(day)) continue;
        if (returns[day] === undefined || price < returns[day]) returns[day] = price;
      }
    }
    return { departs: {}, returns };
  }
  const { prices } = await travelpayoutsDayPrices(r, first, days, nights);
  return { departs: prices, returns: {} };
}

async function demoPrices(r: CalendarRoute, first: string, days: number, nights: number, depart?: string): Promise<CalendarPrices> {
  const pax = { adults: 1, children: 0, infants: 0 };
  const cabin = r.cabin as MultiQuery["cabin"];
  const min = async (q: MultiQuery) => {
    const offers = await searchFlights(q).catch(() => []);
    return offers.length ? Math.min(...offers.map((o) => o.price)) : null;
  };
  const dates = Array.from({ length: days }, (_, i) => addDays(first, i));
  const departs = await Promise.all(
    dates.map((d) => min({ from: r.from, to: r.to, date: d, returnDate: nights >= 0 ? addDays(d, nights) : undefined, pax, cabin })),
  );
  const returns =
    depart && nights >= 0
      ? await Promise.all(dates.map((d) => (d > depart ? min({ from: r.from, to: r.to, date: depart, returnDate: d, pax, cabin }) : null)))
      : [];
  const pick = (list: (number | null)[]) => Object.fromEntries(dates.flatMap((d, i) => (list[i] == null ? [] : [[d, list[i]!]])));
  return { departs: pick(departs), returns: pick(returns) };
}

/**
 * Belirli gün (ve yolculuk süresi) için son 24 saatte görülen en düşük kişi başı fiyat; yeni arama yapmaz.
 * Örnek modda doğrudan hesaplanır.
 */
export async function knownDayPrice(q: Pick<MultiQuery, "from" | "to" | "date" | "returnDate" | "cabin">): Promise<number | null> {
  const mode = dataMode();
  if (mode === "demo") {
    const offers = await searchFlights({ ...q, pax: { adults: 1, children: 0, infants: 0 } }).catch(() => []);
    return offers.length ? Math.min(...offers.map((o) => o.price)) : null;
  }
  const admin = supabaseAdmin();
  if (!admin) return null;
  const { data, error } = await admin
    .from("price_calendar")
    .select("price_try")
    .eq("route", routeKey(q))
    .eq("cabin", q.cabin ?? "economy")
    .eq("mode", mode)
    .eq("depart", q.date)
    .eq("nights", nightsOf(q))
    .gte("seen_at", new Date(Date.now() - MAX_AGE_MS).toISOString())
    .maybeSingle();
  if (error) {
    console.error("Gün fiyatı okunamadı:", error.message);
    return null;
  }
  return data?.price_try ?? null;
}
