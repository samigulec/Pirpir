import { NextResponse, type NextRequest } from "next/server";
import { MARKET_COOKIE, MARKET_GUESS_COOKIE, isMarketId, marketById, resolveMarket } from "@/config/markets";
import { CURRENCY_COOKIE, isCurrency } from "@/lib/currency";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import { parseGo } from "@/lib/outbound";
import { aviasalesUrl, skyscannerUrl } from "@/lib/outbound-server";
import { outboundPartner } from "@/config/affiliate";
import { travelpayoutsToken } from "@/lib/providers/travelpayouts";
import { supabaseAdmin } from "@/lib/auth/supabase-server";

// "Fırsata git": tıklamayı sayar ve ziyaretçiyi ortaklık bağlantısıyla Skyscanner'a (kimliği yoksa Aviasales'e) gönderir.
// Arama motorları izlemez (robots.txt + X-Robots-Tag); geçersiz istek ana sayfaya döner.
export async function GET(req: NextRequest) {
  const t = parseGo(req.nextUrl.searchParams);
  if (!t) return NextResponse.redirect(new URL("/", req.nextUrl.origin));
  const locale = isLocale(t.locale) ? t.locale : DEFAULT_LOCALE;
  const saved = req.cookies.get(MARKET_COOKIE)?.value ?? req.cookies.get(MARKET_GUESS_COOKIE)?.value;
  const marketId = isMarketId(saved) ? saved : resolveMarket(null, req.headers.get("x-vercel-ip-country"), locale);
  const cur = req.cookies.get(CURRENCY_COOKIE)?.value;
  const currency = isCurrency(cur) ? cur : marketById(marketId).currency;
  const partner = outboundPartner();
  const srcTag = t.src.split(":")[0] || undefined;
  let url = partner === "skyscanner" ? skyscannerUrl(t, { market: marketId, locale, currency, utmTerm: srcTag }) : aviasalesUrl(t, { currency, locale, subId: srcTag });
  if (partner !== "skyscanner" && t.deep?.startsWith("/tp-click/")) {
    const [, , searchId, clickUrlId] = t.deep.split("/");
    const token = travelpayoutsToken();
    if (searchId && clickUrlId && token) {
      try {
        const res = await fetch(
          `https://api.travelpayouts.com/v1/flight_searches/${encodeURIComponent(searchId)}/clicks/${encodeURIComponent(clickUrlId)}.json`,
          { headers: { "X-Access-Token": token }, cache: "no-store", signal: AbortSignal.timeout(5000) },
        );
        if (res.ok) {
          const data = (await res.json()) as { url?: string };
          if (data.url && /^https?:\/\//i.test(data.url)) url = data.url;
        }
      } catch {
        // Süresi dolmuşsa veya hata olursa aviasalesUrl yedek olarak çalışır
      }
    }
  }

  // Tıklama kaydı (Supabase varsa); yönlendirmeyi bekletmez, hata siteyi etkilemez
  const admin = supabaseAdmin();
  if (admin) {
    void admin
      .from("clicks")
      .insert({ src: t.src || null, origin: t.from, destination: t.to, depart: t.date, return_date: t.returnDate ?? null, market: marketId, partner })
      .then(({ error }) => error && console.error("Tıklama kaydedilemedi:", error.message));
  }
  return NextResponse.redirect(url, { status: 302, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
}
