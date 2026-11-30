import { NextResponse, type NextRequest } from "next/server";
import { isKnownPlace } from "@/data/airports";
import { convert, toTry, type Currency } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { dataMode } from "@/lib/flights";
import { recordLiveWidgetPrice } from "@/lib/live-price-store";
import { todayIso } from "@/lib/search";

const ALLOWED_CUR = new Set<Currency>(["EUR", "TRY", "USD"]);
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  if (dataMode() === "demo") return NextResponse.json({ ok: true, skipped: true });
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
  if (!ISO_DATE.test(date) || date < today) {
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
  if (!Number.isFinite(eur) || eur < 15 || eur > 5000) {
    return NextResponse.json({ error: "range" }, { status: 400 });
  }

  await recordLiveWidgetPrice({ from, to, date, returnDate, priceTry });
  return NextResponse.json({ ok: true });
}
