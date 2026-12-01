import { NextResponse, type NextRequest } from "next/server";
import { brand } from "@/config/brand";
import { isKnownPlace } from "@/data/airports";
import { convert, toTry, type Currency } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { dataMode } from "@/lib/flights";
import { recordLiveWidgetPrice } from "@/lib/live-price-store";
import { cachedRouteMonthly } from "@/lib/route-data";
import { addDays, todayIso } from "@/lib/search";

const ALLOWED_CUR = new Set<Currency>(["EUR", "TRY", "USD"]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// İstemci kaynaklı fiyat beslemesini kötüye kullanımdan korumak için IP + genel hız sınırı
const WINDOW_MS = 60_000;
const MAX_PER_IP = 12;
const MAX_GLOBAL = 120;
const ipHits = new Map<string, number[]>();
let globalHits: number[] = [];

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  globalHits = globalHits.filter((t) => t > cutoff);
  if (globalHits.length >= MAX_GLOBAL) return false;
  const prev = (ipHits.get(ip) ?? []).filter((t) => t > cutoff);
  if (prev.length >= MAX_PER_IP) {
    ipHits.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  globalHits.push(now);
  if (ipHits.size > 1000) {
    for (const [k, v] of ipHits) {
      if (!v.length || v[v.length - 1] <= cutoff) ipHits.delete(k);
    }
  }
  return true;
}

function isSameSiteOrigin(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  const originHeader = req.headers.get("origin");
  if (!originHeader) return false;
  try {
    const originHost = new URL(originHeader).hostname.toLowerCase();
    const reqHost = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(":")[0].toLowerCase();
    if (reqHost && originHost === reqHost) return true;
    return (
      originHost === brand.domain ||
      originHost === `www.${brand.domain}` ||
      originHost === "localhost" ||
      originHost === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (dataMode() === "demo") return NextResponse.json({ ok: true, skipped: true });
  if (!isSameSiteOrigin(req)) {
    return NextResponse.json({ error: "origin" }, { status: 403 });
  }
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "rate_limit" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 });
  }

  const from = typeof body.from === "string" ? body.from.trim() : "";
  const to = typeof body.to === "string" ? body.to.trim() : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";
  const returnDate = typeof body.returnDate === "string" && body.returnDate.trim() ? body.returnDate.trim() : undefined;
  const price = typeof body.price === "number" ? body.price : Number(body.price);
  const currency = typeof body.currency === "string" ? (body.currency.trim().toUpperCase() as Currency) : "EUR";

  if (!from || !to || !isKnownPlace(from) || !isKnownPlace(to)) {
    return NextResponse.json({ error: "place" }, { status: 400 });
  }
  const today = todayIso();
  const maxDate = addDays(today, 365);
  if (!ISO_DATE.test(date) || date < today || date > maxDate) {
    return NextResponse.json({ error: "date" }, { status: 400 });
  }
  if (returnDate) {
    if (!ISO_DATE.test(returnDate) || returnDate <= date) {
      return NextResponse.json({ error: "returnDate" }, { status: 400 });
    }
    const nights = Math.round((Date.parse(`${returnDate}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86_400_000);
    if (nights > 90) return NextResponse.json({ error: "nights" }, { status: 400 });
  }
  if (!ALLOWED_CUR.has(currency) || !Number.isFinite(price) || price <= 0) {
    return NextResponse.json({ error: "price" }, { status: 400 });
  }

  const rates = await getRates();
  const priceTry = toTry(price, currency, rates);
  const eur = convert(priceTry, "EUR", rates);
  const minEur = returnDate ? 35 : 20;
  if (!Number.isFinite(eur) || eur < minEur || eur > 3500) {
    return NextResponse.json({ error: "range" }, { status: 400 });
  }

  // Referans önbellekle makullük kontrolü: rotanın bilinen en ucuz ayından aşırı düşük (%45+ altında) sahte fiyat yazılmasın
  const originCode = from.replace(/^city:/i, "").toUpperCase();
  const destCode = to.replace(/^city:/i, "").toUpperCase();
  if (returnDate) {
    const monthly = await cachedRouteMonthly(originCode, destCode).catch(() => null);
    if (monthly) {
      const refs = Object.values(monthly)
        .map((m) => m.priceEur)
        .filter((p) => typeof p === "number" && p > 0);
      if (refs.length) {
        const minRef = Math.min(...refs);
        const maxRef = Math.max(...refs);
        if (eur < minRef * 0.55 || eur > maxRef * 3) {
          return NextResponse.json({ error: "implausible" }, { status: 422 });
        }
      }
    }
  }

  const { persisted } = await recordLiveWidgetPrice({ from, to, date, returnDate, priceTry });
  return NextResponse.json({ ok: true, persisted });
}
