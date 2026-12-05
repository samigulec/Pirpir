import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { isKnownPlace } from "@/data/airports";
import { toTry } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { warmPopularHubs } from "@/lib/deals";
import { triggerGithubPriceSync } from "@/lib/github-sync";
import { recordLiveWidgetPrice } from "@/lib/live-price-store";
import { addDays, todayIso } from "@/lib/search";

// Öncelikli 5 hub'ın (AMS, DUS, EIN, RTM, BRU) rota ve kart fiyat önbelleğini tazeler.
// CRON_SECRET ile korunur (harici 4–6 saatlik cron veya canlı fiyat doğrulayıcı beslemesi için).
export const maxDuration = 60;
export const dynamic = "force-dynamic";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  return !!secret && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    revalidateTag("route-monthly", "max");
  } catch (err) {
    console.warn("revalidateTag atlandı:", err instanceof Error ? err.message : err);
  }
  const wantDispatch = req.nextUrl.searchParams.get("dispatch") === "1";
  const [hubs, dispatch] = await Promise.all([
    warmPopularHubs(),
    wantDispatch ? triggerGithubPriceSync() : Promise.resolve(undefined),
  ]);
  console.log("Fiyat önbelleği tazelendi:", JSON.stringify({ hubs, dispatch }));
  return NextResponse.json({
    ok: true,
    refreshedAt: new Date().toISOString(),
    hubs,
    ...(dispatch ? { dispatch } : {}),
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  let body: { items?: unknown[] };
  try {
    body = (await req.json()) as { items?: unknown[] };
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 });
  }
  const items = Array.isArray(body.items) ? body.items.slice(0, 60) : [];
  if (!items.length) return NextResponse.json({ error: "empty" }, { status: 400 });

  const rates = await getRates();
  const today = todayIso();
  const maxDate = addDays(today, 365);
  let saved = 0;
  let persisted = 0;

  for (const raw of items) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const from = typeof item.from === "string" ? item.from.trim() : "";
    const to = typeof item.to === "string" ? item.to.trim() : "";
    const date = typeof item.date === "string" ? item.date.trim() : "";
    const returnDate = typeof item.returnDate === "string" && item.returnDate.trim() ? item.returnDate.trim() : undefined;
    const priceEur = typeof item.priceEur === "number" ? item.priceEur : Number(item.priceEur);
    if (!from || !to || !isKnownPlace(from) || !isKnownPlace(to)) continue;
    if (!ISO_DATE.test(date) || date < today || date > maxDate) continue;
    if (returnDate && (!ISO_DATE.test(returnDate) || returnDate <= date)) continue;
    if (!Number.isFinite(priceEur) || priceEur < 20 || priceEur > 3500) continue;

    const priceTry = toTry(priceEur, "EUR", rates);
    const res = await recordLiveWidgetPrice({ from, to, date, returnDate, priceTry });
    saved++;
    if (res.persisted) persisted++;
  }

  return NextResponse.json({ ok: true, saved, persisted });
}
