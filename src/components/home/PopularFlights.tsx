"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useCurrency } from "../CurrencyProvider";
import {
  Adana, Amsterdam, Ankara, Antalya, Barselona, Bodrum, Dalaman, Dubai, Gaziantep, Istanbul, Izmir, Kapadokya, Kayseri, Konya,
  Lizbon, Londra, Malatya, NewYork, Paris, Roma, Samsun, Trabzon,
} from "../cities";
import type { CategoryId, PopularDestination } from "@/data/mock/home";
import type { Deal, DealMap, RouteFactMap, RouteLinkMap } from "@/lib/deals";
import { coreCityByCode, countryName, expandMetro, findCoreAirport } from "@/data/airports-core";
import { isAffiliate } from "@/config/affiliate";
import { searchHref } from "@/lib/search";
import { formatDayShort, formatRangeShort, minsParts } from "@/lib/dates";
import { intlLocale } from "@/lib/intl";

const CATEGORIES: CategoryId[] = ["all", "tr", "eu", "sea", "city"];

function shortCardAirline(name: string): string {
  if (/^Corendon\b/i.test(name)) return "Corendon";
  if (/^TUI\b/i.test(name)) return "TUI fly";
  return name;
}

const ILLUSTRATIONS = {
  ist: Istanbul, ayt: Antalya, fco: Roma, bcn: Barselona, lhr: Londra, cdg: Paris,
  adb: Izmir, bjv: Bodrum, dxb: Dubai, nyc: NewYork, lis: Lizbon, ams: Amsterdam,
  nav: Kapadokya, asr: Kayseri, kya: Konya, tzx: Trabzon, esb: Ankara, gzt: Gaziantep,
  dlm: Dalaman, szf: Samsun, ada: Adana, mlx: Malatya,
};

/** Başta gösterilen kart sayısı (masaüstünde üç satır) */
const INITIAL = 9;

/** Türkçe ay adlarının bulunma hali (ses uyumuna uygun, hidrasyon farkı yaratmaz). */
const TR_MONTH_LOC = [
  "Ocak’ta", "Şubat’ta", "Mart’ta", "Nisan’da", "Mayıs’ta", "Haziran’da",
  "Temmuz’da", "Ağustos’ta", "Eylül’de", "Ekim’de", "Kasım’da", "Aralık’ta",
] as const;

function monthLabelFor(isoDate: string, locale: string, loc: string): string {
  const m = Number(isoDate.slice(5, 7));
  if (m < 1 || m > 12) return "";
  if (locale === "tr") return TR_MONTH_LOC[m - 1];
  const raw = new Intl.DateTimeFormat(loc, { timeZone: "UTC", month: "long" }).format(
    new Date(`${isoDate.slice(0, 7)}-15T12:00:00Z`),
  );
  return raw ? raw.charAt(0).toLocaleUpperCase(loc) + raw.slice(1) : raw;
}

/** "En ucuz" ve "En kısa uçuş" rozetleri bulunan fırsatlardan hesaplanır (en kısa: direkt uçuşlar arasında). */
function computedBadges(deals: DealMap, ids: string[]) {
  const found = ids.map((id) => [id, deals[id]] as const).filter((e): e is readonly [string, Deal] => !!e[1]);
  const cheapest = [...found].sort((a, b) => a[1].price - b[1].price)[0]?.[0];
  // En kısa uçuş en ucuz kartla aynıysa ikinci bir rozet verilmez (yanlış karta "en kısa" yazılmasın).
  const shortest = found.filter(([, d]) => d.stops === 0 && d.mins > 0).sort((a, b) => a[1].mins - b[1].mins)[0]?.[0];
  return { cheapest, fastest: shortest === cheapest ? undefined : shortest };
}

export function PopularFlights({
  fromLabel,
  fromCodes,
  destinations,
  deals,
  meta = {},
  routeLinks = {},
  loading,
  live,
  hubs,
  onPickHub,
}: {
  fromLabel: string;
  fromCodes: string[];
  destinations: PopularDestination[];
  deals: DealMap;
  meta?: RouteFactMap;
  routeLinks?: RouteLinkMap;
  loading: boolean;
  live: boolean;
  hubs?: string[];
  onPickHub?: (code: string) => void;
}) {
  const t = useTranslations("home.popular");
  const tc = useTranslations("common");
  const { fmt } = useCurrency();
  const locale = useLocale();
  const loc = intlLocale(locale);
  const [cat, setCat] = useState<CategoryId>("all");
  const [expanded, setExpanded] = useState(false);

  // Kalkış şehriyle aynı yerdeki kart gösterilmez (İstanbul'dan İstanbul'a fırsat olmaz).
  const originAirports = fromCodes.flatMap((c) => expandMetro(c));
  const origin = new Set(originAirports);
  // Türkiye dışından (NL, DE, BE...) bakanlar için "Tümü"nde Türkiye şehirleri önde;
  // Türkiye'den bakanlar için bunlar yurt içi olduğundan Avrupa/yurt dışı şehirleri önde.
  const isTrOrigin =
    originAirports.length > 0 && originAirports.every((a) => findCoreAirport(a)?.country === "TR");

  const available = destinations.filter((d) => !d.airports.some((a) => origin.has(a)) && !origin.has(d.code));
  const indexMap = new Map(available.map((d, i) => [d.id, i]));
  const inCategory = available
    .filter((d) => cat === "all" || d.tags.includes(cat))
    .sort((a, b) => {
      if (cat === "all") {
        const aTr = a.tags.includes("tr");
        const bTr = b.tags.includes("tr");
        const aGroup = isTrOrigin ? (aTr ? 1 : 0) : aTr ? 0 : 1;
        const bGroup = isTrOrigin ? (bTr ? 1 : 0) : bTr ? 0 : 1;
        if (aGroup !== bGroup) return aGroup - bGroup;
      }
      const da = deals[a.id];
      const db = deals[b.id];
      const aHas = da ? 0 : 1;
      const bHas = db ? 0 : 1;
      if (aHas !== bHas) return aHas - bHas;
      if (da && db && da.price !== db.price) return da.price - db.price;
      return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
    });

  const shown = expanded ? inCategory : inCategory.slice(0, INITIAL);
  const hidden = inCategory.length - shown.length;
  const badges = computedBadges(deals, available.map((d) => d.id));

  // Fiyat takviminden gelen fiyatın ne zaman bulunduğu: "2 saat önce"
  const ago = (iso: string) => {
    const mins = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
    const rtf = new Intl.RelativeTimeFormat(intlLocale(locale), { numeric: "auto" });
    return mins < 60 ? rtf.format(-mins, "minute") : rtf.format(-Math.round(mins / 60), "hour");
  };
  const stopsLabel = (n: number) => (n === 0 ? tc("direct") : n === 1 ? tc("oneStop") : tc("stops", { n }));

  return (
    <section id="populer" className="mx-auto flex max-w-page flex-col gap-[22px] px-4 pt-12 md:px-6 md:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-[2px]">
          <span className="font-extrabold text-muted">{t("from", { city: fromLabel })}</span>
          <h2 className="m-0 font-display text-[40px] font-bold leading-[1.1]">{t("title")}</h2>
        </div>
        <div role="tablist" aria-label={t("categoryLabel")} className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const on = cat === c;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setCat(c);
                  setExpanded(false);
                }}
                className={`min-h-[44px] cursor-pointer rounded-pill border-0 px-[18px] leading-[normal] py-[10px] font-display text-base font-semibold ${
                  on ? "bg-ink text-white" : "bg-field text-ink"
                }`}
              >
                {t(`categories.${c}`)}
              </button>
            );
          })}
        </div>
      </div>

      {hubs && onPickHub && (
        <div data-testid="hub-switcher" className="flex flex-wrap items-center gap-2">
          {hubs.map((code) => {
            const active = fromCodes.length === 1 && fromCodes[0] === code;
            return (
              <button
                key={code}
                type="button"
                data-hub={code}
                aria-pressed={active}
                onClick={() => onPickHub(code)}
                className={`min-h-[44px] cursor-pointer rounded-pill border-2 border-solid px-4 py-2 text-[14px] font-extrabold leading-none transition-colors ${
                  active
                    ? "border-primary bg-sky text-primary"
                    : "border-line bg-white text-muted hover:border-primary/50 hover:text-ink"
                }`}
              >
                {coreCityByCode(code, locale)}
              </button>
            );
          })}
        </div>
      )}

      <div
        aria-busy={loading}
        className={`grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] items-stretch gap-[18px] transition-opacity ${loading ? "opacity-60" : ""}`}
      >
        {shown.map((d) => {
          const Illustration = ILLUSTRATIONS[d.id];
          const deal = deals[d.id];
          const fact = meta[d.id] ?? null;
          const routeSlug = routeLinks[d.id];
          const href = deal?.dealId
            ? ({ pathname: "/firsatlar/[id]" as const, params: { id: deal.dealId } })
            : deal
              ? searchHref({ from: fromCodes, to: d.searchCode, date: deal.date, returnDate: deal.returnDate })
              : routeSlug
                ? ({ pathname: "/ucuslar/[nereden]/[nereye]" as const, params: routeSlug })
                : searchHref({ from: fromCodes, to: d.searchCode });
          const badge = d.id === badges.cheapest ? t("badges.cheapest") : d.id === badges.fastest ? t("badges.fastest") : t(`cards.${d.id}.badge`);

          const stops = deal ? deal.stops : fact?.stops;
          const mins = deal && deal.mins > 0 ? deal.mins : (fact?.mins ?? 0);
          const airlines = [...new Set((deal?.airlines.length ? deal.airlines : (fact?.airlines ?? [])).map(shortCardAirline))].slice(0, 2);
          const infoParts: string[] = [];
          if (stops !== undefined) infoParts.push(stopsLabel(stops));
          if (mins > 0) infoParts.push(tc("duration", minsParts(mins, true)));
          if (airlines.length > 0) infoParts.push(airlines.join(", "));
          const infoLine = infoParts.join(" · ");

          const formattedPrice = deal ? fmt(deal.price) : "";
          const priceParts = deal
            ? deal.monthPrice
              ? t("priceInMonth", { month: monthLabelFor(deal.date, locale, loc), price: "\0" }).split("\0")
              : deal.seenDate || (live && isAffiliate())
                ? t("priceFrom", { price: "\0" }).split("\0")
                : ["", ""]
            : null;

          return (
            <Link
              key={d.id}
              href={href}
              data-card-id={d.id}
              onClick={() => {
                if (deal && !deal.dealId) {
                  try {
                    window.sessionStorage.setItem(
                      "vd.initialSort",
                      JSON.stringify({
                        to: d.searchCode.replace(/^city:/i, "").toUpperCase(),
                        date: deal.date,
                        mode: "cheap",
                        at: Date.now(),
                      }),
                    );
                  } catch {}
                }
              }}
              className="flex h-full min-h-[352px] flex-col gap-3 rounded-[30px] border-2 border-solid border-line bg-white px-[10px] pb-[18px] pt-[10px] text-ink no-underline transition-colors hover:border-primary/40"
            >
              <div className="relative h-[180px] shrink-0 overflow-hidden rounded-[22px]">
                <Illustration aria-label={t(`cards.${d.id}.alt`)} className="block h-full w-full" />
                <span className="absolute left-3 top-3 rounded-pill bg-white px-3 py-1 font-display text-sm font-semibold">{badge}</span>
              </div>
              <div className="flex items-start justify-between gap-2 px-2">
                <div className="flex min-w-0 flex-col">
                  <span className="font-display text-[24px] font-semibold leading-[1.15] sm:text-[26px]">
                    {coreCityByCode(d.code, locale)}
                  </span>
                  <span className="truncate text-[13px] font-bold text-muted sm:text-[14px]">
                    {countryName(findCoreAirport(d.code)?.country ?? "", locale)} · {(deal?.airports ?? d.airports).join(", ")}
                  </span>
                </div>
                <div className="flex shrink-0 flex-col items-end text-right">
                  {deal ? (
                    <>
                      <span className="text-[12px] font-bold text-muted">
                        {tc("roundTrip")} · {formatRangeShort(deal.date, deal.returnDate, loc)}
                      </span>
                      <span
                        className={`font-display font-bold leading-[1.15] ${
                          deal.monthPrice ? "text-[18px] sm:text-[20px]" : "text-[24px] sm:text-[26px]"
                        }`}
                      >
                        {priceParts?.[0]}
                        <span className="text-coral-vivid">{formattedPrice}</span>
                        {priceParts?.[1]}
                      </span>
                      {deal.seenDate ? (
                        <span className="text-[12px] font-bold text-muted">{t("seenDate", { date: formatDayShort(deal.seenDate, loc) })}</span>
                      ) : (
                        deal.seenAt && (
                          <span suppressHydrationWarning className="text-[12px] font-bold text-muted">{t("seen", { time: ago(deal.seenAt) })}</span>
                        )
                      )}
                    </>
                  ) : (
                    <span className="pt-1 font-display text-lg font-semibold text-primary">{t("seePrices")}</span>
                  )}
                </div>
              </div>
              {infoLine && (
                <div className="mt-auto flex items-center px-2 pt-1">
                  <span className="max-w-full truncate rounded-pill bg-field px-[10px] py-[4px] text-[13px] font-extrabold text-ink">
                    {infoLine}
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </div>
      {(hidden > 0 || expanded) && inCategory.length > INITIAL && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="min-h-[48px] cursor-pointer self-center rounded-pill border-2 border-solid border-line bg-white px-6 py-3 font-display text-lg font-semibold leading-[normal] text-ink hover:border-primary"
        >
          {expanded ? t("showLess") : t("showMore", { n: hidden })}
        </button>
      )}
      <p className="m-0 text-sm font-semibold text-muted">{t(live ? (isAffiliate() ? "noteLiveAff" : "noteLive") : "noteSample")}</p>
    </section>
  );
}
