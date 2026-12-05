#!/usr/bin/env node
// Canlı kart fiyat senkronizasyonu: öncelikli 5 hub'ın (AMS, DUS, EIN, RTM, BRU)
// ana sayfada görünen en popüler kartlarının gerçek White Label fiyatlarını okuyup
// POST /api/cron/refresh-prices ile Supabase price_calendar tablosuna kaydeder.
//
// Kullanım:
//   CRON_SECRET=... node scripts/sync-live-prices.mjs
//   DRY_RUN=1 MAX_ROUTES=4 node scripts/sync-live-prices.mjs

import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("@playwright/test");

const BASE = (process.env.LIVE_URL || "https://www.vluchtdeal.nl").replace(/\/$/, "");
const CRON_SECRET = process.env.CRON_SECRET?.trim() || "";
const DRY_RUN = process.env.DRY_RUN === "1";
const MAX_ROUTES = Math.max(1, Math.min(40, Number(process.env.MAX_ROUTES || 18)));

// Hub başına doğrulanacak kart kotaları (en yüksek trafikli hub'lar önde)
const HUB_QUOTAS = [
  { hub: "AMS", count: 8 },
  { hub: "DUS", count: 5 },
  { hub: "EIN", count: 2 },
  { hub: "RTM", count: 2 },
  { hub: "BRU", count: 1 },
];

// Destinasyon id -> arama kodu (popularDestinations ile eşleşir)
const DEST_SEARCH_CODES = {
  ist: "city:IST",
  ayt: "AYT",
  adb: "ADB",
  esb: "ESB",
  bjv: "BJV",
  dlm: "DLM",
  asr: "ASR",
  gzt: "GZT",
  tzx: "TZX",
  kya: "KYA",
  szf: "SZF",
  ada: "ADA",
  mlx: "MLX",
  nav: "NAV",
  fco: "city:ROM",
  bcn: "BCN",
  lhr: "city:LON",
  cdg: "city:PAR",
  lis: "LIS",
  dxb: "DXB",
  nyc: "city:NYC",
};

const TR_IDS = new Set(["ist", "ayt", "adb", "esb", "bjv", "dlm", "asr", "gzt", "tzx", "kya", "szf", "ada", "mlx", "nav"]);

function detectChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  for (const p of [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/opt/pw-browsers/chromium",
  ]) {
    if (existsSync(p)) return p;
  }
  if (existsSync("/opt/pw-browsers")) {
    for (const entry of readdirSync("/opt/pw-browsers")) {
      if (!entry.startsWith("chromium")) continue;
      for (const rel of ["chrome-linux/chrome", "chrome-linux64/chrome"]) {
        const cand = path.join("/opt/pw-browsers", entry, rel);
        if (existsSync(cand)) return cand;
      }
    }
  }
  return undefined;
}

async function refreshServerCache() {
  if (!CRON_SECRET) {
    console.log("[1/4] CRON_SECRET yok — sunucu önbellek tazeleme atlanıyor (salt okuma / DRY_RUN).");
    return;
  }
  console.log(`[1/4] GET ${BASE}/api/cron/refresh-prices çağrılıyor...`);
  try {
    const res = await fetch(`${BASE}/api/cron/refresh-prices`, {
      headers: { authorization: `Bearer ${CRON_SECRET}` },
      signal: AbortSignal.timeout(55_000),
    });
    const txt = await res.text();
    if (res.status === 401) {
      throw new Error(
        `GET /api/cron/refresh-prices HTTP 401 (unauthorized): Cloudflare Workers dashboard'undaki CRON_SECRET ile GitHub Secrets CRON_SECRET eşleşmiyor!`,
      );
    }
    if (!res.ok) {
      console.warn(`  ! GET /api/cron/refresh-prices HTTP ${res.status} (${txt.slice(0, 200)}) — canlı Chrome doğrulaması yine de devam ediyor.`);
      return;
    }
    console.log("  Sunucu önbelleği tazelendi:", txt.slice(0, 300));
  } catch (err) {
    if (err instanceof Error && err.message.includes("HTTP 401")) throw err;
    console.warn("  ! Sunucu önbellek tazeleme uyarısı:", err instanceof Error ? err.message : err);
  }
}

async function selectTargets() {
  console.log("[2/4] Öncelikli hub kartları çekiliyor...");
  const targets = [];
  const seen = new Set();

  for (const { hub, count } of HUB_QUOTAS) {
    if (targets.length >= MAX_ROUTES) break;
    const res = await fetch(`${BASE}/api/deals?from=${encodeURIComponent(hub)}`, {
      headers: { "cache-control": "no-cache" },
      signal: AbortSignal.timeout(20_000),
    }).catch(() => null);
    if (!res || !res.ok) {
      console.warn(`  ! /api/deals?from=${hub} alınamadı (HTTP ${res?.status ?? "ERR"})`);
      continue;
    }
    const body = await res.json();
    const entries = Object.entries(body.deals || {})
      .filter(([id, d]) => d && d.date && d.returnDate && DEST_SEARCH_CODES[id])
      .sort(([idA, a], [idB, b]) => {
        const aTr = TR_IDS.has(idA) ? 0 : 1;
        const bTr = TR_IDS.has(idB) ? 0 : 1;
        if (aTr !== bTr) return aTr - bTr;
        return (a.price || 1e9) - (b.price || 1e9);
      });

    let picked = 0;
    for (const [id, deal] of entries) {
      if (picked >= count || targets.length >= MAX_ROUTES) break;
      const to = DEST_SEARCH_CODES[id];
      const key = `${hub}|${to}|${deal.date}|${deal.returnDate}`;
      if (seen.has(key)) continue;
      seen.add(key);
      targets.push({
        from: hub,
        to,
        id,
        date: deal.date,
        returnDate: deal.returnDate,
        cachedTry: deal.price,
        seenDate: deal.seenDate || "?",
      });
      picked++;
    }
  }

  console.log(`  Seçilen hedef rota sayısı: ${targets.length}`);
  return targets;
}

async function readLiveEurPrice(page, target) {
  const qs = new URLSearchParams({
    from: target.from,
    to: target.to,
    date: target.date,
    return: target.returnDate,
    adults: "1",
  });
  const url = `${BASE}/zoeken?${qs.toString()}`;
  // Ana sayfadaki kart tıklamasıyla birebir aynı davranış: "En ucuz" sıralamasıyla aç
  await page.addInitScript(
    ({ to, date }) => {
      try {
        window.sessionStorage.setItem(
          "vd.initialSort",
          JSON.stringify({ to: to.replace(/^city:/i, "").toUpperCase(), date, mode: "cheap", at: Date.now() }),
        );
      } catch {}
    },
    { to: target.to, date: target.date },
  );
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25_000 });

  // Kartların shadow DOM'a düşmesini bekle (en fazla 22 sn)
  const start = Date.now();
  let cards = 0;
  while (Date.now() - start < 22_000) {
    cards = await page
      .evaluate(() => document.getElementById("tpwl-tickets")?.shadowRoot?.querySelectorAll('[data-role="flight-card"]').length ?? 0)
      .catch(() => 0);
    if (cards > 0) break;
    await page.waitForTimeout(500);
  }
  if (cards === 0) return { ok: false, reason: "no-cards" };

  // Kalan havayolları + "En ucuz" sıralamasının oturması için bekleme
  await page.waitForTimeout(3500);

  return page.evaluate(() => {
    const sr = document.getElementById("tpwl-tickets")?.shadowRoot;
    if (!sr) return { ok: false, reason: "no-shadow" };
    const soft = sr.querySelector('[data-testid="soft-tickets-notice"], [class*="SoftTicketsNotice-module__root___"]');
    if (soft) return { ok: false, reason: "soft-notice" };

    const cardEls = [...sr.querySelectorAll('[data-role="flight-card"]')];
    let bestNum = Infinity;
    let bestRaw = "";
    for (const card of cardEls) {
      const el =
        card.querySelector('[data-testid^="flight-card-price"]') ??
        card.querySelector('[class*="FlightCard-module__cardLeftPrice___"]');
      const raw = (el?.textContent ?? "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\u00a0/g, " ").trim();
      const num = Number(raw.replace(/[^\d]/g, ""));
      if (num > 0 && num < bestNum) {
        bestNum = num;
        bestRaw = raw;
      }
    }
    if (!Number.isFinite(bestNum) || bestNum < 20 || bestNum > 3500) {
      return { ok: false, reason: `unreadable(${bestRaw})` };
    }
    return { ok: true, priceEur: bestNum, raw: bestRaw, cards: cardEls.length };
  });
}

async function main() {
  await refreshServerCache();
  const targets = await selectTargets();
  if (!targets.length) {
    console.error("Hedef rota bulunamadı.");
    process.exit(1);
  }

  console.log(`[3/4] Gerçek Chrome ile ${targets.length} rota canlı doğrulanıyor...`);
  const execPath = detectChromium();
  const browser = await chromium.launch({
    ...(execPath ? { executablePath: execPath } : {}),
    headless: false,
    args: ["--window-position=-2400,-2400"],
  });

  const verified = [];
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    locale: "nl-NL",
    timezoneId: "Europe/Amsterdam",
  });
  // Fiyat doğrulama botu GA4 ve Vercel Analytics verilerini kirletmesin
  await ctx.route(
    /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|\/_vercel\/insights/,
    (route) => route.abort(),
  );

  for (const t of targets) {
    const page = await ctx.newPage();
    try {
      const res = await readLiveEurPrice(page, t);
      if (res.ok) {
        verified.push({
          from: t.from,
          to: t.to,
          date: t.date,
          returnDate: t.returnDate,
          priceEur: res.priceEur,
        });
        console.log(`  ✓ ${t.from} → ${t.to} (${t.date}..${t.returnDate}, seen ${t.seenDate}): canlı €${res.priceEur} (${res.cards} kart)`);
      } else {
        console.log(`  - ${t.from} → ${t.to} (${t.date}..${t.returnDate}): atlandı (${res.reason})`);
      }
    } catch (err) {
      console.warn(`  ! ${t.from} → ${t.to}: hata (${err instanceof Error ? err.message : err})`);
    } finally {
      await page.close();
    }
  }

  await ctx.close();
  await browser.close();

  console.log(`\n[4/4] Doğrulanan canlı fiyat: ${verified.length}/${targets.length}`);
  if (!verified.length) {
    console.warn("Hiç canlı fiyat okunamadı (sunucu önbellek tazelemesi yine de tamamlandı).");
    return;
  }

  if (DRY_RUN || !CRON_SECRET) {
    console.log("DRY_RUN / CRON_SECRET yok — toplu kayıt atlandı. Örnek:", JSON.stringify(verified.slice(0, 3)));
    return;
  }

  const postRes = await fetch(`${BASE}/api/cron/refresh-prices`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${CRON_SECRET}`,
    },
    body: JSON.stringify({ items: verified }),
    signal: AbortSignal.timeout(30_000),
  });
  const postText = await postRes.text();
  if (!postRes.ok) {
    throw new Error(`POST /api/cron/refresh-prices HTTP ${postRes.status}: ${postText.slice(0, 200)}`);
  }
  console.log("Supabase canlı fiyat kaydı tamamlandı:", postText);
}

main().catch((err) => {
  console.error("Senkronizasyon hatası:", err);
  process.exit(1);
});
