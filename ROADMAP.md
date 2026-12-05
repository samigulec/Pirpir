# vluchtdeal.nl — Sürekli Geliştirme Ajanı Yol Haritası (`ROADMAP.md`)

Bu belge, Antigravity zamanlanmış ajanı (`/automation` / `/schedule`) veya çoklu ajan ekibi (`/teamwork` / `/goal`) için tek kaynaklı çalışma rehberi ve görev kuyruğudur.

---

## 1. Değişmez Güvenlik Kuralları (Guardrails)

Her otonom çalışma bu kurallara **istisnasız** uymalıdır:

1. **Doğrudan `main`’e denetimsiz push yok:** Otonom geliştirmeler ayrı bir branch’te (`agent/<tarih>-<konu>`) yapılır; yalnızca `npm run lint && npx next build && npm run e2e` (35/35) yeşil geçtikten sonra PR / özet rapor sunulur.
2. **Ana pazar Hollanda (`nl`):**
   - Kök `/` ve öneksiz tüm yollar (`/zoeken`, `/vluchten/*`, `/vanaf/*`, `/bestemmingen/*`, `/vliegtickets/*`, `/vakanties/*`, `/deals`) her zaman **Felemenkçe (`nl`)** ve **`og:locale="nl_NL"`** dönmelidir.
   - `localeDetection` kesinlikle `false` kalmalıdır.
3. **Ortaklık gelir bütünlüğü:**
   - Travelpayouts marker (`812756`), White Label host (`zoeken.vluchtdeal.nl`) ve widget (`25244`) bağlantıları asla bozulmamalıdır.
   - `TP_HOTEL_URL` / `TP_CAR_URL` tanımlı değilken ölü link çizilmemelidir.
4. **Dürüst veri ilkesi:**
   - Hiçbir fiyat, bagaj ücreti veya uçuş süresi uydurulmaz.
   - GA4 (`G-DWSDH6GMSF`) yalnızca `www.vluchtdeal.nl` / `vluchtdeal.nl` alan adlarında çalışır; yerel testler ve senkron botları GA4’e veri göndermez.
5. **Cloudflare Workers uyumluluğu:**
   - Üretim ortamı Cloudflare Workers (`OpenNext`, `wrangler.jsonc`, `worker.ts`) üzerinde çalışır; Vercel’e özgü zorunlu env bağımlılığı eklenmez.

---

## 2. Periyodik Sağlık Denetimi (Her Çalışmada Önce Kontrol Et)

- [ ] `https://www.vluchtdeal.nl/` Türkçe `Accept-Language: tr-TR` başlığıyla `200 OK` ve `<html lang="nl">` dönüyor mu?
- [ ] `https://www.vluchtdeal.nl/robots.txt` arama yollarını (`/zoeken`, `/*/ara`, `/*/search`) engelliyor mu?
- [ ] `https://www.vluchtdeal.nl/sitemap.xml` geçerli XML ve `nl + tr + en` odaklı (~990 URL) mi?
- [ ] GitHub Actions `Sync Live Card Prices` son 24 saatte en az 2 kez `success` oldu mu? (Hata varsa sebebini raporla.)
- [ ] Ana sayfa (`AMS`) en popüler 4 kartın fiyatı canlı White Label fiyatına makul yakınlıkta mı (±€15)?

---

## 3. Öncelikli Geliştirme Kuyruğu (Her Ajan Koşusunda 1 Görev)

### P1 — Hızlı Trafik & Sıralama Kazancı (Search Console Verisine Dayalı)
- [ ] **İlk sayfa adayları için derin Felemenkçe rota rehberleri (`src/data/route-guides.ts`):** Search Console’da ilk 20’de gösterim alan **Lissabon (LIS)**, **Barcelona (BCN)**, **Faro (FAO)** ve **Kayseri (ASR)** rehberlerini Hollandaca odaklı havalimanı ulaşımı + en ucuz ay + havayolu ipuçlarıyla zenginleştir.
- [ ] **Core Web Vitals / LCP denetimi:** Ana sayfa (`/`) ve `/vanaf/eindhoven` için mobilde LCP, CLS ve ilk yükleme boyutunu ölç; gereksiz istemci JS veya büyük görselleri optimize et.
- [ ] **Otomatik günlük fırsat özeti:** `npm run deals:posts` çıktısını haftalık en iyi 5 Hollanda fırsatını seçen sosyal görsel/metin şablonlarıyla geliştir.

### P2 — Dönüşüm & Gelir Artışı
- [ ] **GA4 dönüşüm olayları (`affiliate_click`, `flight_search`, `extras_click`):** Hangi SEO sayfasının gerçek White Label ve otel/araç tıklaması getirdiğini GA4’te ölçülebilir hale getir.
- [ ] **Otel + Araç kiralama kartı yerleşimi:** `TP_HOTEL_URL` ve `TP_CAR_URL` aktif olduğunda `/vanaf/*` ve `/vakanties/*` sayfalarında da en uygun varış şehri için göster.
- [ ] **Rota sayfasında havayolu bagaj karşılaştırması:** İspanya ve Fas rotaları için (Transavia, Ryanair, Vueling, Royal Air Maroc) doğrulanmış kabin/el bagajı özet satırları ekle *(ücret rakamı uydurmadan)*.

### P3 — Orta Vadeli Büyüme
- [ ] **Fiyat Alarmı (`Prijsalarm`) aktivasyonu:** Resend domain doğrulaması tamamlandığında `NEXT_PUBLIC_ACCOUNTS=1` akışını son kez E2E ile doğrula.
- [ ] **Yeni Hollanda havayolu / tatil sayfaları:** Search Console verisi 30 güne ulaştığında en çok gösterim alan yeni sorgulara göre yeni hub sayfaları (ör. `vliegtickets/ryanair`, `vliegtickets/tui`, `bestemmingen/griekenland`, `bestemmingen/italie`) ekle.
