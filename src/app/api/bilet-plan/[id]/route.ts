import { type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import { getBookingOrSample } from "@/lib/sample-booking";
import { serverCurrency } from "@/lib/currency-server";
import { logoPng } from "@/lib/pdf/logo";
import { planData } from "@/lib/pdf/plan-data";
import { planFileName } from "@/lib/trips";

// Seyahat planı PDF'inin verisi. PDF tarayıcıda çizilir (src/lib/pdf/client.tsx); Türkçe harfler için
// yazı tipi PDF'e gömülür. E-bilet değildir, belgenin üzerinde de yazar.
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const booking = await getBookingOrSample(decodeURIComponent(id));
  if (!booking) return Response.json({ error: "not_found" }, { status: 404 });
  const sp = req.nextUrl.searchParams;
  const lang = sp.get("lang");
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  // Sayfadaki seçimle aynı para birimi
  const cur = await serverCurrency(sp.get("cur"));

  const data = await planData(booking, locale, cur);
  // Havayolu logoları PNG veri adresine çevrilir (SVG PDF'e doğrudan konamaz); aynı logo bir kez
  const logos = new Map<string, Promise<string | undefined>>();
  const png = (u?: string) => (u ? (logos.get(u) ?? logos.set(u, logoPng(u)).get(u)!) : Promise.resolve(undefined));
  data.legs = await Promise.all(data.legs.map(async (l) => ({ ...l, logo: await png(l.logo) })));
  return Response.json(
    { data, fileName: planFileName(booking) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
