// Ziyaretçilerin canlı widget'ta gördüğü en düşük fiyatları (1 yetişkin, ekonomi, bagajsız)
// mevcut `price_calendar` tablosuna (mode="live", details.source="widget") ve sıcak belleğe yazar;
// ana sayfa ile tarih şeridi buradan tazelenir.
import "server-only";
import { supabaseAdmin } from "./auth/supabase-server";
import { addDays, todayIso } from "./search";

export type LiveWidgetRow = {
  origin: string;
  dest: string;
  depart: string;
  returnDate: string | null;
  nights: number;
  priceTry: number;
  seenAt: string;
};

// 0002_price_calendar.sql `mode in ('test', 'live')` kısıtıyla uyumlu olmalı;
// ortaklık modunda Duffel çalışmadığından `live` satırları doğrudan canlı widget fiyatlarını taşır.
const WIDGET_MODE = "live";
const MEM_TTL_MS = 12 * 3600 * 1000;
const MAX_MEM = 800;
const mem = new Map<string, LiveWidgetRow>();

const normCode = (c: string) => c.replace(/^city:/i, "").trim().toUpperCase();
const pairKey = (origin: string, dest: string) => `${normCode(origin)}>${normCode(dest)}`;
const rowKey = (origin: string, dest: string, depart: string, nights: number) =>
  `${pairKey(origin, dest)}|${depart}|${nights}`;

function pruneMem() {
  const cutoff = Date.now() - MEM_TTL_MS;
  for (const [k, v] of mem) {
    if (Date.parse(v.seenAt) < cutoff) mem.delete(k);
  }
  if (mem.size > MAX_MEM) {
    const oldest = [...mem.entries()].sort((a, b) => a[1].seenAt.localeCompare(b[1].seenAt));
    for (const [k] of oldest.slice(0, mem.size - MAX_MEM)) mem.delete(k);
  }
}

export async function recordLiveWidgetPrice(input: {
  from: string;
  to: string;
  date: string;
  returnDate?: string;
  priceTry: number;
}): Promise<{ persisted: boolean }> {
  const origin = normCode(input.from);
  const dest = normCode(input.to);
  if (!origin || !dest || origin === dest) return { persisted: false };
  const nights = input.returnDate
    ? Math.round((Date.parse(`${input.returnDate}T00:00:00Z`) - Date.parse(`${input.date}T00:00:00Z`)) / 86_400_000)
    : -1;
  const priceTry = Math.round(input.priceTry);
  if (!Number.isFinite(priceTry) || priceTry <= 0) return { persisted: false };

  const seenAt = new Date().toISOString();
  const entry: LiveWidgetRow = {
    origin,
    dest,
    depart: input.date,
    returnDate: nights > 0 ? addDays(input.date, nights) : null,
    nights,
    priceTry,
    seenAt,
  };
  mem.set(rowKey(origin, dest, input.date, nights), entry);
  pruneMem();

  const admin = supabaseAdmin();
  if (!admin) return { persisted: false };
  try {
    const baseRow = {
      route: pairKey(origin, dest),
      cabin: "economy",
      mode: WIDGET_MODE,
      depart: input.date,
      nights,
      price_try: priceTry,
      seen_at: seenAt,
    };
    let { error } = await admin.from("price_calendar").upsert({ ...baseRow, details: { source: "widget" } });
    // 0003_price_calendar_details.sql henüz uygulanmadıysa details olmadan yaz
    if (error && /details/i.test(error.message)) {
      ({ error } = await admin.from("price_calendar").upsert(baseRow));
    }
    if (error) {
      console.error("Canlı widget fiyatı kaydedilemedi:", error.message);
      return { persisted: false };
    }
    return { persisted: true };
  } catch (e) {
    console.error("Canlı widget fiyatı kaydedilemedi:", e instanceof Error ? e.message : e);
    return { persisted: false };
  }
}

/** Verilen kalkış havaliman(lar)ı için son `maxAgeH` saatte canlı widget'ta görülen gidiş-dönüş fiyatları. */
export async function readLiveWidgetPricesForOrigins(origins: string[], maxAgeH = 48): Promise<LiveWidgetRow[]> {
  const normOrigins = [...new Set(origins.map(normCode).filter(Boolean))];
  if (!normOrigins.length) return [];
  const sinceMs = Date.now() - maxAgeH * 3600 * 1000;
  const sinceIso = new Date(sinceMs).toISOString();
  const minDepart = addDays(todayIso(), 2);

  const byKey = new Map<string, LiveWidgetRow>();
  const put = (r: LiveWidgetRow) => {
    const k = rowKey(r.origin, r.dest, r.depart, r.nights);
    const prev = byKey.get(k);
    if (!prev || r.seenAt > prev.seenAt) byKey.set(k, r);
  };

  pruneMem();
  for (const r of mem.values()) {
    if (normOrigins.includes(r.origin) && r.nights > 0 && r.depart >= minDepart && Date.parse(r.seenAt) >= sinceMs) {
      put(r);
    }
  }

  const admin = supabaseAdmin();
  if (admin) {
    try {
      const orFilter = normOrigins.map((o) => `route.like.${o}>%`).join(",");
      const { data, error } = await admin
        .from("price_calendar")
        .select("route, depart, nights, price_try, seen_at")
        .eq("cabin", "economy")
        .eq("mode", WIDGET_MODE)
        .gte("nights", 1)
        .gte("depart", minDepart)
        .gte("seen_at", sinceIso)
        .or(orFilter)
        .order("seen_at", { ascending: false })
        .limit(400)
        .returns<{ route: string; depart: string; nights: number; price_try: number; seen_at: string }[]>();
      if (!error && data) {
        for (const r of data) {
          const [origin, dest] = r.route.split(">");
          if (!origin || !dest) continue;
          put({
            origin,
            dest,
            depart: r.depart,
            returnDate: addDays(r.depart, r.nights),
            nights: r.nights,
            priceTry: r.price_try,
            seenAt: r.seen_at,
          });
        }
      }
    } catch (e) {
      console.error("Canlı widget fiyatları okunamadı:", e instanceof Error ? e.message : e);
    }
  }

  return [...byKey.values()];
}

/** Tarih şeridi (±3 gün) için belirli rota ve gece sayısında canlı widget'tan görülmüş taze fiyatları döndürür. */
export async function readLiveWidgetStrip(
  from: string,
  to: string,
  dates: string[],
  nights: number,
  maxAgeH = 24,
): Promise<Record<string, { priceTry: number; seenDate: string }>> {
  const origin = normCode(from);
  const dest = normCode(to);
  if (!origin || !dest || !dates.length) return {};
  const sinceMs = Date.now() - maxAgeH * 3600 * 1000;
  const sinceIso = new Date(sinceMs).toISOString();
  const wanted = new Set(dates);
  const out: Record<string, { priceTry: number; seenDate: string; seenAt: string }> = {};

  const put = (depart: string, priceTry: number, seenAt: string) => {
    if (!wanted.has(depart)) return;
    const prev = out[depart];
    if (!prev || seenAt > prev.seenAt) {
      out[depart] = { priceTry, seenDate: seenAt.slice(0, 10), seenAt };
    }
  };

  pruneMem();
  for (const r of mem.values()) {
    if (r.origin === origin && r.dest === dest && r.nights === nights && Date.parse(r.seenAt) >= sinceMs) {
      put(r.depart, r.priceTry, r.seenAt);
    }
  }

  const admin = supabaseAdmin();
  if (admin) {
    try {
      const { data, error } = await admin
        .from("price_calendar")
        .select("depart, price_try, seen_at")
        .eq("route", pairKey(origin, dest))
        .eq("cabin", "economy")
        .eq("mode", WIDGET_MODE)
        .eq("nights", nights)
        .in("depart", dates)
        .gte("seen_at", sinceIso)
        .returns<{ depart: string; price_try: number; seen_at: string }[]>();
      if (!error && data) {
        for (const r of data) put(r.depart, r.price_try, r.seen_at);
      }
    } catch {
      // Hata olursa önbellek şeridi normal çalışmaya devam eder
    }
  }

  return Object.fromEntries(Object.entries(out).map(([d, v]) => [d, { priceTry: v.priceTry, seenDate: v.seenDate }]));
}
