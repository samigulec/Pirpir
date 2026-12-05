#!/usr/bin/env node
// Günlük Felemenkçe fırsat paylaşım üreteci (Telegram / WhatsApp / Instagram / X).
// Canlı vluchtdeal.nl API'sinden en ucuz gerçek dönüşlü biletleri çeker ve doğrudan kopyala-yapıştır
// yapılabilir 5 Felemenkçe gönderi üretir. İsteğe bağlı olarak SEND_TELEGRAM=1 ile Telegram kanalına atar.
//
// Kullanım:
//   npm run deals:posts
//   SEND_TELEGRAM=1 TELEGRAM_BOT_TOKEN=... TELEGRAM_CHANNEL_ID=@vluchtdeal node scripts/daily-deal-posts.mjs

const BASE = (process.env.LIVE_URL || "https://www.vluchtdeal.nl").replace(/\/$/, "");
const HUBS = [
  { code: "AMS", label: "Amsterdam" },
  { code: "EIN", label: "Eindhoven" },
  { code: "RTM", label: "Rotterdam" },
  { code: "DUS", label: "Düsseldorf" },
];
const LIMIT = Math.max(1, Math.min(10, Number(process.env.DEALS_LIMIT || 5)));

const CITY_NL = {
  ist: "Istanbul",
  ayt: "Antalya",
  adb: "Izmir",
  esb: "Ankara",
  bjv: "Bodrum",
  dlm: "Dalaman",
  asr: "Kayseri",
  gzt: "Gaziantep",
  tzx: "Trabzon",
  bcn: "Barcelona",
  fco: "Rome",
  lhr: "Londen",
  cdg: "Parijs",
  lis: "Lissabon",
  dxb: "Dubai",
  nyc: "New York",
};

function fmtDateNl(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", timeZone: "UTC" }).format(d);
}

async function fetchEurPerTry() {
  try {
    const res = await fetch("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", { signal: AbortSignal.timeout(8_000) });
    const xml = await res.text();
    const m = xml.match(/currency=["']TRY["']\s+rate=["']([0-9.]+)["']/);
    if (m && Number(m[1]) > 1) return 1 / Number(m[1]);
  } catch {}
  return 1 / 55.2;
}

async function main() {
  const eurPerTry = await fetchEurPerTry();
  const candidates = [];

  for (const hub of HUBS) {
    const res = await fetch(`${BASE}/api/deals?from=${encodeURIComponent(hub.code)}`, {
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);
    if (!res || !res.ok) continue;
    const data = await res.json();
    for (const [id, deal] of Object.entries(data.deals || {})) {
      if (!deal || !deal.price || !deal.date || !deal.returnDate || !CITY_NL[id]) continue;
      const priceEur = Math.round(deal.price * eurPerTry);
      if (priceEur < 35 || priceEur > 450) continue;
      const routeLink = data.routeLinks?.[id];
      const url = routeLink
        ? `${BASE}/vluchten/${routeLink.nereden}/${routeLink.nereye}`
        : `${BASE}/`;
      candidates.push({
        hub: hub.code,
        hubLabel: hub.label,
        id,
        destLabel: CITY_NL[id],
        priceEur,
        date: deal.date,
        returnDate: deal.returnDate,
        seenDate: deal.seenDate || "",
        stops: deal.stops ?? 0,
        airlines: Array.isArray(deal.airlines) ? deal.airlines.slice(0, 2).join(" / ") : "",
        url,
      });
    }
  }

  // Destinasyon başına en ucuzu seç ve genel fiyata göre sırala
  const bestByDest = new Map();
  for (const c of candidates) {
    const prev = bestByDest.get(c.id);
    if (!prev || c.priceEur < prev.priceEur) bestByDest.set(c.id, c);
  }
  const top = [...bestByDest.values()].sort((a, b) => a.priceEur - b.priceEur).slice(0, LIMIT);

  if (!top.length) {
    console.error("Paylaşılacak güncel fırsat bulunamadı.");
    process.exit(1);
  }

  console.log(`\n=== GÜNÜN ${top.length} FELEMENKÇE FIRSAT PAYLAŞIMI (WhatsApp / Telegram / Reels) ===\n`);
  const posts = top.map((d, idx) => {
    const stopsLabel = d.stops === 0 ? "Direct" : `${d.stops} overstap`;
    const airlinePart = d.airlines ? ` · ${d.airlines}` : "";
    const text = [
      `✈️ Vluchtdeal gespot: ${d.hubLabel} → ${d.destLabel}`,
      `💶 Vanaf €${d.priceEur} retour (${stopsLabel}${airlinePart})`,
      `📅 ${fmtDateNl(d.date)} – ${fmtDateNl(d.returnDate)}`,
      d.seenDate ? `🕒 Gezien op ${fmtDateNl(d.seenDate)}` : null,
      `👉 Bekijk live prijzen: ${d.url}`,
    ]
      .filter(Boolean)
      .join("\n");
    console.log(`--- #${idx + 1} ---\n${text}\n`);
    return { deal: d, text };
  });

  if (process.env.SEND_TELEGRAM === "1") {
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHANNEL_ID?.trim();
    if (!token || !chatId) {
      console.error("SEND_TELEGRAM=1 için TELEGRAM_BOT_TOKEN ve TELEGRAM_CHANNEL_ID gerekli.");
      process.exit(1);
    }
    const lead = posts[0];
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lead.text, disable_web_page_preview: false }),
    });
    console.log(`Telegram gönderimi: HTTP ${res.status}`);
  }
}

main().catch((err) => {
  console.error("Hata:", err);
  process.exit(1);
});
