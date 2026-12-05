// Satış modu: "affiliate" (varsayılan) — pirpir bilet satmaz, ziyaretçiyi ortaklık bağlantısıyla Skyscanner'a gönderir
// ve komisyon kazanır. "booking" — eski akış: Duffel ile site içinde rezervasyon ve ödeme (kod duruyor, kapalı).
// NEXT_PUBLIC_ olduğu için derleme anında koda gömülür; değiştirince yeniden yayınlamak gerekir.
export type SalesMode = "affiliate" | "booking";

export const salesMode = (): SalesMode => (process.env.NEXT_PUBLIC_SALES_MODE === "booking" ? "booking" : "affiliate");
export const isAffiliate = () => salesMode() === "affiliate";

/**
 * Hesap özellikleri (giriş, profil menüsü, favoriler, alarm sayfası bağlantıları) görünür mü?
 * Ortaklık modunda kapalı (kullanıcı kararı: bilet satılmadığı için profilin anlamı yok). Altyapı kodda duruyor;
 * fiyat alarmı geri gelince NEXT_PUBLIC_ACCOUNTS=1 ile açılır. Satış modunda her zaman açık.
 */
export const accountsEnabled = () => !isAffiliate() || process.env.NEXT_PUBLIC_ACCOUNTS === "1";

/** Bilinen üretim White Label host'u. Env yoksa veya boşsa bu kullanılır. */
const DEFAULT_WL_HOST = "zoeken.vluchtdeal.nl";

/**
 * Travelpayouts White Label: kendi alt alan adımızda (zoeken.vluchtdeal.nl) canlı Aviasales araması.
 * Tanımlıysa (veya varsayılan) "Fırsata git" oraya gider (canlı fiyat, aynı komisyon).
 * Alan adının CNAME kaydı whitelabel.travelpayouts.com'a gider.
 * NEXT_PUBLIC_TP_WL_HOST env ile override edilebilir.
 */
export const whiteLabelHost = () => {
  const raw = process.env.NEXT_PUBLIC_TP_WL_HOST?.trim();
  const host = raw ? raw.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : DEFAULT_WL_HOST;
  return host || null;
};

/**
 * "Fırsata git" ortağı: Skyscanner kimliği (SKYSCANNER_MEDIA_PARTNER_ID) tanımlıysa Skyscanner (next.config.ts),
 * değilse White Label alan adı varsa kendi canlı aramamız, yoksa Aviasales.
 */
export type OutboundPartner = "skyscanner" | "aviasales" | "whitelabel";
export const outboundPartner = (): OutboundPartner =>
  process.env.NEXT_PUBLIC_OUTBOUND_PARTNER === "skyscanner" ? "skyscanner" : whiteLabelHost() ? "whitelabel" : "aviasales";

/**
 * Travelpayouts White Label "Widget" kimliği: kayıtlı fiyat az ya da yokken sonuç sayfasında canlı Aviasales sonuçları
 * gösterilir (`src/components/results/LiveWidget.tsx`). Gizli değildir (sayfa kaynağında görünür).
 * Sunucuda test ortamı için `PIRPIR_DISABLE_LIVE_WIDGET=1` veya çalışma zamanı `TP_WL_WIDGET_ID` desteklenir.
 */
/**
 * Bilinen üretim widget kimliği (Travelpayouts projesi 608596, vluchtdeal.nl). Ortam değişkeni hiç tanımlı değilse ya da
 * silinmiş eski bir kimlikte kaldıysa bu kullanılır. Eski 25161 (flypirpir projesi) Travelpayouts'ta silindi: betiği
 * "whitelabel web not found" döner ve sonuç sayfası canlı liste yerine önbellekli listeye düşüyordu.
 */
const DEFAULT_WL_WIDGET_ID = "25152";
const RETIRED_WL_WIDGET_IDS = new Set(["25161"]);

export function liveWidgetId(): string | null {
  if (typeof window === "undefined") {
    // Test anahtarı yalnızca uçtan uca testlerde (PIRPIR_E2E=1) geçerli: canlıda (Cloudflare/Vercel) yanlışlıkla
    // tanımlanırsa canlı liste kapanmasın
    if (process.env.PIRPIR_DISABLE_LIVE_WIDGET === "1" && process.env.PIRPIR_E2E === "1") return null;
    const runtime = process.env.TP_WL_WIDGET_ID?.trim();
    if (runtime) return RETIRED_WL_WIDGET_IDS.has(runtime) ? DEFAULT_WL_WIDGET_ID : runtime;
  }
  const raw = process.env.NEXT_PUBLIC_TP_WL_WIDGET_ID;
  // Hiç tanımlı değilse varsayılan; bilerek boş bırakıldıysa ("") canlı liste kapalı (testler ve örnek veri modu)
  if (raw === undefined) return DEFAULT_WL_WIDGET_ID;
  const v = raw.trim();
  if (!v) return null;
  return RETIRED_WL_WIDGET_IDS.has(v.replace(/\D/g, "")) ? DEFAULT_WL_WIDGET_ID : v;
}

/** Widget betiğinin adresi: değişkende tam adres (Travelpayouts kodundaki `script.src`) ya da yalnızca `wl_id` olabilir */
export function liveWidgetSrc(idOverride?: string | null): string | null {
  const v = idOverride !== undefined ? idOverride?.trim() || null : liveWidgetId();
  if (!v) return null;
  if (/^https:\/\/tpwgts?\.com\/wl_web\/main\.js\?wl_id=\d+$/.test(v)) return v;
  const id = v.replace(/\D/g, "");
  return id ? `https://tpwgt.com/wl_web/main.js?wl_id=${id}` : null;
}

/** Sonuç sayfasının ana listesi canlı uçuşlar mı (ortaklık modu + widget kimliği + tek kalkış ve tek varış yeri)? */
export const liveListFor = (q: { from: string[]; to: string[] }, widgetId?: string | null) => {
  const id = widgetId !== undefined ? widgetId : liveWidgetId();
  return isAffiliate() && !!id && q.from.length === 1 && q.to.length === 1;
};

/**
 * Arama canlı widget'la mı yapılıyor (ortaklık modu + widget kimliği)? Widget her zaman tam tarihi arar ve fiyatları
 * kendisi gösterir. Bu yüzden arama kutusunda "± gün" esnekliği ve takvimdeki önbellek fiyatları gösterilmez
 * (kullanıcı: "fiyatlar yanlış", "± gün çalışmıyor"). Yakın günler sonuç sayfasındaki canlı tarih şeridinden seçilir.
 */
export const liveSearch = () => isAffiliate() && !!liveWidgetId();

export type PartnerTemplateVars = {
  city: string;
  iata: string;
  checkin?: string;
  checkout?: string;
  locale?: string;
};

function resolvePartnerTemplate(raw: string | undefined, vars: PartnerTemplateVars): string | null {
  const tpl = raw?.trim();
  if (!tpl || !/^https:\/\//i.test(tpl)) return null;
  return tpl
    .replaceAll("{city}", encodeURIComponent(vars.city))
    .replaceAll("{iata}", encodeURIComponent(vars.iata))
    .replaceAll("{checkin}", encodeURIComponent(vars.checkin ?? ""))
    .replaceAll("{checkout}", encodeURIComponent(vars.checkout ?? ""))
    .replaceAll("{locale}", encodeURIComponent(vars.locale ?? "nl"));
}

function readPartnerEnv(runtimeKey: "TP_CAR_URL" | "TP_HOTEL_URL", publicValue: string | undefined): string | undefined {
  if (typeof window === "undefined") {
    const runtime = process.env[runtimeKey]?.trim();
    if (runtime) return runtime;
  }
  return publicValue;
}

/** İsteğe bağlı araç kiralama ortaklık bağlantısı (DiscoverCars / Travelpayouts). Boşsa kart gizlenir. */
export const carPartnerUrl = (vars: PartnerTemplateVars) =>
  resolvePartnerTemplate(readPartnerEnv("TP_CAR_URL", process.env.NEXT_PUBLIC_TP_CAR_URL), vars);

/** İsteğe bağlı otel ortaklık bağlantısı (Booking / Agoda / Hotellook / Travelpayouts). Boşsa kart gizlenir. */
export const hotelPartnerUrl = (vars: PartnerTemplateVars) =>
  resolvePartnerTemplate(readPartnerEnv("TP_HOTEL_URL", process.env.NEXT_PUBLIC_TP_HOTEL_URL), vars);
