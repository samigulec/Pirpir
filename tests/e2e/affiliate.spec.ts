import { test, expect, type Page } from "@playwright/test";
import { pickDealCandidates } from "../../src/lib/deal-rules";
import { isTelegramConfigured, postDealToTelegram } from "../../src/lib/telegram";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    // Google Analytics betiği dış ağı olmayan test ortamında yüklenemez; sitenin kendi hatası değildir
    if (msg.type() === "error" && !/googletagmanager\.com/.test(msg.location().url)) errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

function nextMonthDay(day: number): string {
  const now = new Date();
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, day));
  return d.toISOString().slice(0, 10);
}

test.describe("Ortaklık modu (sahte Travelpayouts sunucusu)", () => {
  test("Hesap kapalı (kullanıcı kararı): giriş/profil, alarm bölümü, Pırpır alarm kartı ve alarm vaadi görünmez", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("button", { name: /Giriş yap|Profil/ })).toHaveCount(0);
    await expect(page.locator("section#alarm")).toHaveCount(0);
    await expect(page.locator('a[href="#alarm"]')).toHaveCount(0);
    await expect(page.getByText("Fiyat düşünce haber veririz")).toHaveCount(0);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.getByRole("navigation").filter({ hasText: "Ara" }).getByRole("link", { name: /Alarmlar/ })).toHaveCount(0);
  });

  test("Rota sayfası gerçek aylık grafik, veri olmayan ayda 'Fiyata bak' ve en ucuz tarihleri gösterir", async ({ page }) => {
    const errors = trackErrors(page);
    // Viyana → İstanbul derlemede statik üretilmediği için ortaklık sunucusunda ISR ile sahte Travelpayouts'tan dolar
    await page.goto("/tr/ucuslar/wenen/istanbul", { waitUntil: "networkidle" });

    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText(/Aviasales önbelleğinde/i)).toBeVisible();

    // 12 ay grafiğinde 4 ayda fiyat, kalan aylarda '—' / 'Fiyata bak' olmalı
    const group = page.getByRole("radiogroup", { name: /Ay seçimi/i });
    await expect(group).toBeVisible();
    const emptyMonth = group.getByRole("radio", { name: /Fiyata bak/i }).first();
    await expect(emptyMonth).toBeVisible();
    await emptyMonth.click();
    await expect(page.getByText("Bu ay için kayıtlı fiyat yok")).toBeVisible();

    // En ucuz tarihlerde görülme günü, Seç (searchHref) ve Fırsata git (goHref, src=route:wenen-istanbul) bulunur
    await expect(page.getByText(/tarihinde görüldü/i).first()).toBeVisible();
    const goLink = page.locator("a[href^='/git?']").first();
    await expect(goLink).toBeVisible();
    const href = (await goLink.getAttribute("href")) ?? "";
    expect(href).toContain("src=route%3Awenen-istanbul");

    expect(errors).toEqual([]);
  });

  test("Ana sayfa popüler uçuşlar 12 aylık önbellek, 14 gün tazelik, NL-TR sırası ve eşit kart yüksekliğiyle çalışır", async ({ page, request, context, baseURL }) => {
    const errors = trackErrors(page);
    const TR_IDS = new Set(["ist", "ayt", "adb", "esb", "asr", "gzt", "tzx", "bjv", "nav", "dlm", "kya", "szf", "ada", "mlx"]);

    const api = await request.get("/api/deals?from=AMS");
    expect(api.status()).toBe(200);
    const body = (await api.json()) as {
      deals: Record<string, { price: number; seenDate?: string; monthPrice?: boolean } | null>;
      meta: Record<string, { stops?: number; mins?: number; airlines?: string[] } | null>;
    };
    const filled = Object.entries(body.deals).filter(([id, v]) => id !== "ams" && v && v.price > 0);
    expect(filled.length).toBeGreaterThanOrEqual(18);
    expect(body.deals.fco?.seenDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.deals.ayt?.seenDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(body.deals.ayt?.monthPrice).toBe(true);
    // 16.1: 60 günden uzak aylık kaydı olan Samsun (SZF) yine fiyat gösterir
    expect(body.deals.szf?.price ?? 0).toBeGreaterThan(0);
    expect(body.deals.szf?.monthPrice).toBe(true);
    // 16.1 + 16.2: 20 günlük eski kaydı olan Malatya (MLX) fiyatı elenir (null), ancak uçuş bilgisi kalır
    expect(body.deals.mlx).toBeNull();
    expect(body.meta.mlx?.mins ?? 0).toBeGreaterThan(0);

    // NL pazarında Türkçe sayfa: "Tümü"nde ilk kart Türkiye şehri, ay adıyla fiyat ve eşit kart yüksekliği
    const originUrl = baseURL ?? "http://localhost:3112";
    await context.addCookies([{ name: "market", value: "NL", url: originUrl }]);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/tr", { waitUntil: "networkidle" });
    await expect(page.locator("#populer")).toBeVisible();
    await expect(page.locator("#populer").getByText(/tarihinde görüldü/i).first()).toBeVisible();
    await expect(
      page.locator("#populer").getByText(/(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)’[td][ae]\s+.*’dan/).first(),
    ).toBeVisible();

    const cards = page.locator("#populer a[data-card-id]");
    const firstId = await cards.first().getAttribute("data-card-id");
    expect(TR_IDS.has(firstId ?? "")).toBe(true);

    // Tüm görünür kartlar eşit yükseklikte (fiyatlı ve fiyatsız yan yana eşit)
    const heights = await cards.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
    expect(heights.length).toBe(9);
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(2);

    // Daha fazla şehir açınca eski kayıtlı Malatya (mlx) fiyatsız ("Fiyatlara bak") ama uçuş bilgili görünür
    await page.locator("#populer").getByRole("button", { name: /Daha fazla şehir/ }).click();
    const mlxCard = page.locator('#populer a[data-card-id="mlx"]');
    await expect(mlxCard).toBeVisible();
    await expect(mlxCard.getByText("Fiyatlara bak")).toBeVisible();
    await expect(mlxCard.getByText(/sa\s+\d+\s+dk/)).toBeVisible();

    // Kategori filtresi gerçek veriyle çalışır
    for (const label of ["Türkiye", "Avrupa", "Deniz & güneş", "Şehir turu", "Tümü"]) {
      const tab = page.getByRole("tab", { name: label });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-selected", "true");
      await expect(cards.first()).toBeVisible();
    }

    // Mobilde (390px) yatay taşma olmaz
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);

    // TR pazarında (İstanbul çıkışlı) Türkiye şehirleri yurt içi olduğundan ilk kart Avrupa/yurt dışı olmalı
    await context.addCookies([{ name: "market", value: "TR", url: originUrl }]);
    await page.goto("/", { waitUntil: "networkidle" });
    const trMarketFirstId = await page.locator("#populer a[data-card-id]").first().getAttribute("data-card-id");
    expect(TR_IDS.has(trMarketFirstId ?? "")).toBe(false);

    expect(errors).toEqual([]);
  });

  test("/api/date-prices?strip=1 ±3 günü tek istekte döndürür, kayıtsız günler null kalır", async ({ request }) => {
    // Sahte sunucu her ayda 5, 11, 15, 21, 22, 24 günlerini döndürür; 19 ve 20 kayıtlı değil (null)
    const dep = nextMonthDay(22);
    const ret = nextMonthDay(29);
    const res = await request.get(`/api/date-prices?from=AMS&to=IST&date=${dep}&return=${ret}&strip=1`);
    expect(res.status()).toBe(200);
    const json = (await res.json()) as { prices: Record<string, number | null>; failed: boolean };
    expect(json.failed).toBe(false);

    const d19 = nextMonthDay(19);
    const d21 = nextMonthDay(21);
    const d22 = nextMonthDay(22);
    expect(json.prices[d19]).toBeNull();
    expect(typeof json.prices[d21]).toBe("number");
    expect((json.prices[d21] ?? 0) > 0).toBe(true);
    expect(typeof json.prices[d22]).toBe("number");
    expect((json.prices[d22] ?? 0) > 0).toBe(true);
  });

  test("Fırsat tarayıcısı (pickDealCandidates): %75 / 30 € / 3 gün / max 3 kurallarını uygular", async () => {
    const today = "2027-01-10";
    const mk = (day: number, price: number, foundAt = "2027-01-09T10:00:00Z") => ({
      origin: "AMS",
      destination: "IST",
      price,
      airline: "PC",
      departure_at: `2027-02-${String(day).padStart(2, "0")}T10:00:00+01:00`,
      return_at: `2027-02-${String(day + 5).padStart(2, "0")}T14:00:00+03:00`,
      transfers: 0,
      found_at: foundAt,
      link: `/search/AMS${String(day).padStart(2, "0")}02IST${String(day + 5).padStart(2, "0")}021?search_date=09012027`,
    });

    // Ortanca = 200 € (6 normal gün: 200, 200, 210, 220, 230, 240; 4 ucuz gün <= 150 € ve >= 30 € tasarruf + 1 eski seen_at)
    const items = [
      mk(1, 200), mk(2, 200), mk(3, 210), mk(4, 220), mk(5, 230), mk(6, 240),
      mk(7, 110), // aday 1 (en ucuz)
      mk(8, 120), // aday 2
      mk(9, 130), // aday 3
      mk(10, 140), // 4. ucuz -> max 3 sınırı nedeniyle dışarıda
      mk(11, 100, "2027-01-01T10:00:00Z"), // 9 gün önce görülmüş -> reddedilmeli
      mk(12, 160), // %80 -> %75 eşiğinin üstünde -> reddedilmeli
    ];

    const picked = pickDealCandidates("AMS", "IST", items, today);
    expect(picked).toHaveLength(3);
    expect(picked.map((x) => x.price_eur)).toEqual([110, 120, 130]);
    expect(picked.every((x) => x.seen_at === "2027-01-09")).toBe(true);

    // 6 günden az veri varsa ortanca anlamsız -> boş dizi
    expect(pickDealCandidates("AMS", "IST", [mk(1, 200), mk(2, 90)], today)).toEqual([]);
  });

  test("/api/alert-price önbellek fiyatı ve görülme günü; sonuç sayfasında trend/alarm düğmesi yok", async ({ page, request }) => {
    const errors = trackErrors(page);
    const dep = nextMonthDay(22);
    const ret = nextMonthDay(29);

    // 1. /api/alert-price doğrudan doğrulama (tam tarih, esnek ±3, direkt, geçersiz -> 400)
    const bad = await request.get("/api/alert-price?from=AMS");
    expect(bad.status()).toBe(400);

    const exactRes = await request.get(`/api/alert-price?from=AMS&to=IST&date=${dep}&return=${ret}&adults=1&flex=0&direct=0`);
    expect(exactRes.status()).toBe(200);
    const exactJson = (await exactRes.json()) as { best: { price: number; seenAt?: string } | null; source: string };
    expect(exactJson.source).toBe("travelpayouts");
    expect(exactJson.best?.price ?? 0).toBeGreaterThan(0);
    expect(exactJson.best?.seenAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    const flexRes = await request.get(`/api/alert-price?from=AMS&to=IST&date=${dep}&return=${ret}&adults=1&flex=3&direct=1`);
    expect(flexRes.status()).toBe(200);
    const flexJson = (await flexRes.json()) as { best: { price: number; stops: number; seenAt?: string } | null };
    expect(flexJson.best?.price ?? 0).toBeGreaterThan(0);
    expect(flexJson.best?.stops).toBe(0);

    // 2. Kullanıcı kararı: sonuç sayfasında fiyat trendi ve fiyat alarmı düğmesi yok (önbellek fiyatları canlıyla uyuşmuyordu)
    await page.goto(`/tr/ara?from=AMS&to=IST&date=${dep}&return=${ret}&adults=1`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Fiyat alarmı kur" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Fiyat trendleri" })).toHaveCount(0);

    expect(errors).toEqual([]);
  });

  test("Telegram fırsat bildirimi: değişken yoksa kapalı, varsa sendPhoto + OG görseli, hatada engellemez", async () => {
    const sample = {
      id: "11111111-2222-3333-4444-555555555555",
      origin: "AMS",
      destination: "IST",
      depart: "2027-02-07",
      return_date: "2027-02-12",
      price_eur: 110,
      median_eur: 200,
      seen_at: "2027-01-09",
    };

    // 1. Değişkenler boşsa fetch hiç çağrılmaz
    let calls = 0;
    const noopFetch: typeof fetch = async () => {
      calls++;
      return new Response("ok", { status: 200 });
    };
    expect(isTelegramConfigured({ token: "", channelId: "" })).toBe(false);
    expect(isTelegramConfigured({ token: "only-token", channelId: "" })).toBe(false);
    const skipped = await postDealToTelegram(sample, { token: "", channelId: "", fetchImpl: noopFetch });
    expect(skipped).toEqual({ sent: false, reason: "unconfigured" });
    expect(calls).toBe(0);

    // 2. Tanımlıysa sendPhoto çağrılır; rota, fiyat, görüldüğü gün, fırsat bağlantısı ve OG görseli yer alır
    let capturedUrl = "";
    let capturedBody: { chat_id?: string; photo?: string; caption?: string } = {};
    const okFetch: typeof fetch = async (input, init) => {
      capturedUrl = String(input);
      capturedBody = JSON.parse(String(init?.body ?? "{}")) as typeof capturedBody;
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    };
    const ok = await postDealToTelegram(sample, {
      token: "test-bot-token",
      channelId: "@vluchtdeal_test",
      baseUrl: "https://www.vluchtdeal.nl",
      fetchImpl: okFetch,
    });
    expect(ok).toEqual({ sent: true });
    expect(capturedUrl).toBe("https://api.telegram.org/bottest-bot-token/sendPhoto");
    expect(capturedBody.chat_id).toBe("@vluchtdeal_test");
    expect(capturedBody.photo).toBe("https://www.vluchtdeal.nl/nl/firsatlar/11111111-2222-3333-4444-555555555555/opengraph-image");
    expect(capturedBody.caption).toContain("Amsterdam → Istanbul (AMS → IST)");
    expect(capturedBody.caption).toContain("€110");
    expect(capturedBody.caption).toContain("normaal €200");
    expect(capturedBody.caption).toContain("7 – 12 feb");
    expect(capturedBody.caption).toContain("Gezien op");
    expect(capturedBody.caption).toContain("https://www.vluchtdeal.nl/deals/11111111-2222-3333-4444-555555555555");

    // 3. API 500 ya da ağ hatası yayınlamayı engellemez (hata fırlatmaz)
    const errRes = await postDealToTelegram(sample, {
      token: "test-bot-token",
      channelId: "@flypirpir_test",
      fetchImpl: async () => new Response("bad gateway", { status: 502 }),
    });
    expect(errRes).toEqual({ sent: false, reason: "error", status: 502 });

    const netErr = await postDealToTelegram(sample, {
      token: "test-bot-token",
      channelId: "@flypirpir_test",
      fetchImpl: async () => {
        throw new Error("network down");
      },
    });
    expect(netErr).toEqual({ sent: false, reason: "error" });
  });

  test("POST /api/live-price: dış kökeni ve makul olmayan sahte fiyatları reddeder, geçerli canlı fiyatı kabul eder", async ({ request, baseURL }) => {
    const dep = nextMonthDay(15);
    const ret = nextMonthDay(22);
    const origin = baseURL ?? "http://localhost:3112";

    // 1. Origin yok veya yabancı site → 403
    const noOrigin = await request.post("/api/live-price", {
      data: { from: "AMS", to: "IST", date: dep, returnDate: ret, price: 115, currency: "EUR" },
    });
    expect(noOrigin.status()).toBe(403);

    const badOrigin = await request.post("/api/live-price", {
      headers: { origin: "https://evil.example" },
      data: { from: "AMS", to: "IST", date: dep, returnDate: ret, price: 115, currency: "EUR" },
    });
    expect(badOrigin.status()).toBe(403);

    // 2. Aynı köken ama sahte aşırı düşük fiyat (€40 vs mock en ucuz ay €112 → %55 altı) → 422
    const fakeLow = await request.post("/api/live-price", {
      headers: { origin },
      data: { from: "AMS", to: "IST", date: dep, returnDate: ret, price: 40, currency: "EUR" },
    });
    expect(fakeLow.status()).toBe(422);

    // 3. Aynı köken + makul canlı fiyat (€108) → 200
    const ok = await request.post("/api/live-price", {
      headers: { origin },
      data: { from: "AMS", to: "IST", date: dep, returnDate: ret, price: 108, currency: "EUR" },
    });
    expect(ok.status()).toBe(200);
  });

  test("Önceki /tr veya /en ziyareti Hollandaca kök URL'leri (/vluchten/..., /zoeken) kaçırmaz", async ({ page }) => {
    await page.goto("/tr", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");

    await page.goto("/vluchten/amsterdam/istanbul", { waitUntil: "domcontentloaded" });
    expect(new URL(page.url()).pathname).toBe("/vluchten/amsterdam/istanbul");
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");

    await page.goto("/en", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    const dep = nextMonthDay(15);
    const ret = nextMonthDay(22);
    await page.goto(`/zoeken?from=AMS&to=IST&date=${dep}&return=${ret}&adults=1`, { waitUntil: "domcontentloaded" });
    expect(new URL(page.url()).pathname).toBe("/zoeken");
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
  });

  test("Okul tatilleri SEO sayfaları (/vakanties/..., /tr/tatiller/...), DUS/BRU çipleri ve yeni TR rota rehberleri çalışır", async ({ page, request }) => {
    const errors = trackErrors(page);

    // 1. Sitemap tatil sayfalarını içerir
    const sm = await request.get("/sitemap.xml");
    expect(sm.status()).toBe(200);
    const xml = await sm.text();
    expect(xml).toContain("/vakanties/zomervakantie");
    expect(xml).toContain("/tr/tatiller/zomervakantie");
    expect(xml).toContain("/vakanties/bayram");
    expect(xml).toContain("/tr/tatiller/bayram");

    // 2. Zomervakantie NL + DUS havalimanı geçişi + Bayram TR sayfası
    await page.goto("/vakanties/zomervakantie", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("h1")).toContainText(/zomervakantie/i);
    const ldTypes = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
      els.map((el) => (JSON.parse(el.textContent || "{}") as { "@type"?: string })["@type"]),
    );
    expect(ldTypes).toContain("FAQPage");
    expect(ldTypes).toContain("BreadcrumbList");

    await page.goto("/vakanties/zomervakantie?from=DUS", { waitUntil: "networkidle" });
    await expect(page.getByText(/DUS → IST/)).toBeVisible();

    await page.goto("/tr/tatiller/bayram", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await expect(page.locator("h1")).toContainText(/Bayram/i);

    await page.goto("/tr/tatiller/meivakantie", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await expect(page.locator("h1")).toContainText(/Mayıs tatili/i);

    // 3. Yeni zengin rehberli Kayseri, Samsun, Konya ve Trabzon rota sayfalarında havalimanı + 6 havayolu bagaj tablosu görünür
    await page.goto("/vluchten/amsterdam/kayseri", { waitUntil: "networkidle" });
    await expect(page.getByText(/Kayseri Erkilet/i).first()).toBeVisible();
    await expect(page.getByText("Corendon").first()).toBeVisible();
    await expect(page.getByText("SunExpress").first()).toBeVisible();

    await page.goto("/vluchten/amsterdam/samsun", { waitUntil: "networkidle" });
    await expect(page.getByText(/Samsun Çarşamba/i).first()).toBeVisible();

    await page.goto("/vluchten/dusseldorf/konya", { waitUntil: "networkidle" });
    await expect(page.getByText(/Konya/i).first()).toBeVisible();

    await page.goto("/vluchten/dusseldorf/trabzon", { waitUntil: "networkidle" });
    await expect(page.getByText(/Trabzon/i).first()).toBeVisible();

    // 4. NL ana sayfada AMS, EIN, RTM, DUS, BRU hızlı kalkış çipleri görünür
    await page.goto("/tr", { waitUntil: "networkidle" });
    await page.context().addCookies([{ name: "market", value: "NL", url: new URL(page.url()).origin }]);
    await page.goto("/tr", { waitUntil: "networkidle" });
    for (const hub of ["Amsterdam", "Eindhoven", "Rotterdam", "Düsseldorf"]) {
      await expect(page.locator("#populer").getByRole("button", { name: hub })).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("manifest.webmanifest 200 döner; hesap kapalıyken /inloggen ve /account ana sayfaya yönlenir (yönetim girişi açık kalır)", async ({ request }) => {
    const manifest = await request.get("/manifest.webmanifest");
    expect(manifest.status()).toBe(200);
    const mf = await manifest.json();
    expect(mf.name).toBe("vluchtdeal.nl");

    const login = await request.get("/inloggen", { maxRedirects: 0 });
    expect(login.status()).toBe(307);
    expect(login.headers()["location"] ?? "").toMatch(/\/$/);

    const acc = await request.get("/account", { maxRedirects: 0 });
    expect(acc.status()).toBe(307);
    expect(acc.headers()["location"] ?? "").toMatch(/\/$/);

    const adminLogin = await request.get("/inloggen?next=%2Fyonetim%2Ffirsatlar", { maxRedirects: 0 });
    expect(adminLogin.status()).toBe(200);
  });

  test("Tekli arama: yeni kalkış seçilince Amsterdam +1 oluşmaz, doğrudan yeni şehre geçer ve '+ yakın havalimanları' gizlidir", async ({ page, context, baseURL }) => {
    const errors = trackErrors(page);
    await context.addCookies([{ name: "market", value: "NL", url: baseURL ?? "http://localhost:3112" }]);
    await page.goto("/tr", { waitUntil: "networkidle" });

    const fromInput = page.getByLabel("Nereden", { exact: true }).first();
    await expect(fromInput).toHaveValue("Amsterdam");
    await fromInput.click();
    await fromInput.fill("Düsseldorf");

    const dusOption = page.getByRole("option", { name: /Düsseldorf|DUS/i }).first();
    await expect(dusOption).toBeVisible();
    // "+ yakın havalimanları" seçeneği tekli arama modunda görünmez
    await expect(page.getByRole("option", { name: /\+|omgeving|nearby|yakın/i })).toHaveCount(0);
    await dusOption.click();

    await expect(fromInput).toHaveValue("Düsseldorf");
    expect(errors).toEqual([]);
  });

  test("Hollanda SEO hub sayfaları (/vanaf/eindhoven, /vanaf/dusseldorf, /bestemmingen/spanje, /bestemmingen/curacao, /bestemmingen/marokko) ve Vliegtickets başlıkları çalışır", async ({ page, request }) => {
    const errors = trackErrors(page);

    await page.goto("/vanaf/eindhoven", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("h1")).toContainText(/Eindhoven Airport vluchten/i);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);

    await page.goto("/vanaf/dusseldorf", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("h1")).toContainText(/Düsseldorf Airport vluchten/i);

    await page.goto("/bestemmingen/spanje?from=EIN", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("h1")).toContainText(/vliegtickets naar Spanje/i);
    await expect(page.locator("main")).toContainText("EIN →");

    await page.goto("/bestemmingen/curacao", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("h1")).toContainText(/Vliegtickets Curaçao/i);
    await expect(page.locator("main")).toContainText("AMS → CUR");
    await expect(page.locator("main")).toContainText("DUS → CUR");

    await page.goto("/bestemmingen/marokko", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
    await expect(page.locator("main")).toContainText("Marrakech");
    await expect(page.locator("main")).toContainText("Nador");

    await page.goto("/vluchten/amsterdam/curacao", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText(/Vliegtickets naar Curaçao/i);

    const dlmHtml = await (await request.get("/vluchten/amsterdam/dalaman", { headers: { "accept-language": "" } })).text();
    expect(dlmHtml).toContain("Dalaman Turkije");

    // Havayolu SEO hub sayfaları (Corendon, Transavia, Pegasus, SunExpress)
    for (const [slug, label] of [
      ["corendon", "Corendon"],
      ["transavia", "Transavia"],
      ["pegasus", "Pegasus"],
      ["sunexpress", "SunExpress"],
    ] as const) {
      await page.goto(`/vliegtickets/${slug}`, { waitUntil: "networkidle" });
      await expect(page.locator("html")).toHaveAttribute("lang", "nl");
      await expect(page.locator("h1")).toContainText(label);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "nl_NL");
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\/home-nl\.png$/);
    }

    // Eski Türkçe şehir slug'larından kanonik Felemenkçe slug'lara kalıcı 301 yönlendirme
    for (const [oldPath, expectedPath] of [
      ["/vluchten/eindhoven/barselona", "/vluchten/eindhoven/barcelona"],
      ["/vluchten/rotterdam/lizbon", "/vluchten/rotterdam/lissabon"],
      ["/vluchten/bruksel/atina", "/vluchten/brussel/athene"],
      ["/tr/ucuslar/viyana/istanbul", "/tr/ucuslar/wenen/istanbul"],
    ] as const) {
      const redir = await request.get(oldPath, { maxRedirects: 0 });
      expect(redir.status(), `${oldPath} 301`).toBe(301);
      expect(redir.headers()["location"], `${oldPath} location`).toContain(expectedPath);
    }

    const sm = await (await request.get("/sitemap.xml")).text();
    expect(sm).toContain("/vanaf/eindhoven");
    expect(sm).toContain("/vanaf/dusseldorf");
    expect(sm).toContain("/bestemmingen/curacao");
    expect(sm).toContain("/bestemmingen/spanje");
    expect(sm).toContain("/vluchten/amsterdam/curacao");
    expect(sm).toContain("/vluchten/eindhoven/barcelona");
    expect(sm).toContain("/vluchten/rotterdam/lissabon");
    expect(sm).toContain("/vliegtickets/corendon");
    expect(sm).toContain("/vliegtickets/transavia");
    expect(sm).toContain("/vliegtickets/pegasus");
    expect(sm).toContain("/vliegtickets/sunexpress");

    expect(errors).toEqual([]);
  });
});
