import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { Price } from "@/components/Price";
import { cityByCode, countryName, expandCode, findAirport } from "@/data/airports";
import { getAllHolidaySlugs, HOLIDAYS, holidayBySlug } from "@/data/holidays";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";
import { toTry } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { formatDayShort, formatRangeShort } from "@/lib/dates";
import { priceSource } from "@/lib/flights";
import { intlLocale } from "@/lib/intl";
import { airlineName } from "@/lib/providers/travelpayouts";
import { cachedRouteMonthly, routeSlugsForCodes } from "@/lib/route-data";
import { addDays, searchHref, todayIso } from "@/lib/search";
import { absoluteUrl, alternatesFor, safeJsonLd, socialMeta } from "@/lib/seo";

type Params = { locale: string; sezon: string };

export const revalidate = 21600; // 6 saat ISR

export function generateStaticParams() {
  return getAllHolidaySlugs().map((sezon) => ({ sezon }));
}

const UI = {
  home: { tr: "Ana sayfa", en: "Home", nl: "Home", de: "Startseite", fr: "Accueil", es: "Inicio", it: "Home" } satisfies L,
  holidays: { tr: "Tatiller", en: "Holidays", nl: "Vakanties", de: "Ferien", fr: "Vacances", es: "Vacaciones", it: "Vacanze" } satisfies L,
  datesTitle: { tr: "Hollanda resmi tatil tarihleri", en: "Official Dutch school holiday dates", nl: "Officiële schoolvakantie data (Nederland)", de: "Offizielle Schulferien (Niederlande)", fr: "Dates officielles des vacances (Pays-Bas)", es: "Fechas oficiales de vacaciones (Países Bajos)", it: "Date ufficiali delle vacanze (Paesi Bassi)" } satisfies L,
  fromAirports: { tr: "Hızlı kalkış havalimanı seç", en: "Compare departure airports", nl: "Vergelijk vertrekluchthavens", de: "Abflughäfen vergleichen", fr: "Comparer les aéroports de départ", es: "Comparar aeropuertos de salida", it: "Confronta gli aeroporti di partenza" } satisfies L,
  routesTitle: { tr: "{city} çıkışlı popüler tatil rotaları", en: "Popular holiday routes from {city}", nl: "Populaire vakantieroutes vanaf {city}", de: "Beliebte Ferienrouten ab {city}", fr: "Itinéraires populaires depuis {city}", es: "Rutas populares desde {city}", it: "Rotte popolari da {city}" } satisfies L,
  seeLive: { tr: "Canlı fiyatlara bak →", en: "Check live prices →", nl: "Bekijk live prijzen →", de: "Live-Preise ansehen →", fr: "Voir les prix en direct →", es: "Ver precios en vivo →", it: "Vedi prezzi live →" } satisfies L,
  routeGuide: { tr: "Rota rehberi", en: "Route guide", nl: "Routegids", de: "Routenguide", fr: "Guide de la route", es: "Guía de la ruta", it: "Guida alla rotta" } satisfies L,
  faqTitle: { tr: "Sık sorulan sorular", en: "Frequently asked questions", nl: "Veelgestelde vragen", de: "Häufige Fragen", fr: "Questions fréquentes", es: "Preguntas frecuentes", it: "Domande frequenti" } satisfies L,
  otherSeasons: { tr: "Diğer okul tatilleri", en: "Other Dutch school holidays", nl: "Andere schoolvakanties", de: "Weitere Schulferien", fr: "Autres vacances scolaires", es: "Otras vacaciones escolares", it: "Altre vacanze scolastiche" } satisfies L,
  priceNote: { tr: "Fiyatlar kişi başı gidiş-dönüş olup son 14 günde görülen gerçek önbellek kayıtlarıdır; tıklayınca canlı biletler açılır.", en: "Prices are per person, return, from real fares seen in the last 14 days. Click any card to open live fares.", nl: "Prijzen zijn per persoon, retour, uit echte tarieven van de afgelopen 14 dagen. Klik voor live prijzen.", de: "Preise pro Person, hin und zurück, aus echten Tarifen der letzten 14 Tage. Ein Klick öffnet Live-Preise.", fr: "Prix par personne, aller-retour, issus de vrais tarifs vus ces 14 derniers jours. Clique pour les prix en direct.", es: "Precios por persona, ida y vuelta, de tarifas reales vistas en los últimos 14 días. Haz clic para precios en vivo.", it: "Prezzi a persona, andata e ritorno, da tariffe reali viste negli ultimi 14 giorni. Clicca per i prezzi live." } satisfies L,
};

const COMPARE_HUBS = ["AMS", "EIN", "RTM", "DUS", "BRU"] as const;

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, sezon } = await params;
  const spec = holidayBySlug(sezon);
  if (!spec) return {};
  const title = pick(spec.metaTitle, locale);
  const description = pick(spec.metaDescription, locale);
  const href = { pathname: "/tatiller/[sezon]" as const, params: { sezon } };
  return {
    title,
    description,
    alternates: alternatesFor(href, locale),
    ...socialMeta({ href, locale, title, description }),
  };
}

export default async function HolidaySeasonPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ from?: string }>;
}) {
  const [{ locale, sezon }, sp] = await Promise.all([params, searchParams]);
  const spec = holidayBySlug(sezon);
  if (!spec) notFound();
  setRequestLocale(locale);

  const rawFrom = (sp.from ?? "").trim().toUpperCase();
  const selectedHub: (typeof COMPARE_HUBS)[number] = (COMPARE_HUBS as readonly string[]).includes(rawFrom)
    ? (rawFrom as (typeof COMPARE_HUBS)[number])
    : "AMS";
  const selectedFromCode = selectedHub === "BRU" ? "city:BRU" : selectedHub;
  const selectedHubCity = cityByCode(selectedFromCode, locale);

  const loc = intlLocale(locale);
  const tc = await getTranslations("common");
  const th = await getTranslations("home.popular");
  const today = todayIso();
  const minDate = addDays(today, 3);
  const isLiveTp = priceSource() === "travelpayouts";
  const rates = isLiveTp ? await getRates() : undefined;
  const monthSet = new Set(spec.months);

  const cards = await Promise.all(
    spec.destinations.map(async (destCode) => {
      const destTp = destCode.replace(/^city:/, "");
      const airport = findAirport(expandCode(destCode, 1)[0]);
      const routeSlugs = routeSlugsForCodes(selectedFromCode, destCode);
      let priceTry: number | null = null;
      let date = spec.defaultDepart;
      let returnDate = spec.defaultReturn;
      let seenDate: string | null = null;
      let airline: string | null = null;

      if (isLiveTp && rates) {
        const monthly = await cachedRouteMonthly(selectedHub, destTp).catch(() => null);
        if (monthly) {
          const hits = Object.entries(monthly)
            .filter(([ym, m]) => {
              const mm = ym.slice(5, 7);
              if (!monthSet.has(mm)) return false;
              if (!m || m.priceEur <= 0 || m.date < minDate || !m.returnDate || m.returnDate <= m.date) return false;
              if (!m.seenAt || !/^\d{4}-\d{2}-\d{2}$/.test(m.seenAt)) return false;
              const age = daysBetween(m.seenAt, today);
              return age >= -1 && age <= 14;
            })
            .map(([, m]) => m)
            .sort((a, b) => a.priceEur - b.priceEur);
          if (hits[0]) {
            priceTry = toTry(hits[0].priceEur, "EUR", rates);
            date = hits[0].date;
            returnDate = hits[0].returnDate!;
            seenDate = hits[0].seenAt;
            airline = hits[0].airline ? airlineName(hits[0].airline) : null;
          }
        }
      }

      // Tatil başlangıcı geçtiğinde önbelleksiz kartlar geçmiş tarihe link vermesin
      if (date < minDate) {
        date = minDate;
        returnDate = addDays(minDate, 7);
      } else if (!returnDate || returnDate <= date) {
        returnDate = addDays(date, 7);
      }

      return {
        destCode,
        destTp,
        city: cityByCode(destCode, locale),
        country: countryName(airport?.country ?? "", locale),
        routeSlugs,
        priceTry,
        date,
        returnDate,
        seenDate,
        airline,
      };
    }),
  );

  const pageUrl = absoluteUrl({ pathname: "/tatiller/[sezon]", params: { sezon } }, locale);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(UI.home, locale), item: absoluteUrl("/", locale) },
      { "@type": "ListItem", position: 2, name: pick(spec.badge, locale), item: pageUrl },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.map((f) => ({
      "@type": "Question",
      name: pick(f.q, locale),
      acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) },
    })),
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <SiteHeader width="page" />
      <main className="mx-auto flex max-w-page flex-col gap-10 px-4 pb-20 pt-2 md:px-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />

        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-ink">{pick(UI.home, locale)}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(spec.badge, locale)}</span>
        </nav>

        <section style={{ backgroundColor: spec.heroBg }} className="flex flex-col gap-5 rounded-[36px] px-6 py-8 md:px-10 md:py-10">
          <span className="self-start rounded-pill bg-white px-4 py-1.5 font-display text-sm font-semibold text-ink">
            {pick(spec.badge, locale)}
          </span>
          <h1 className="m-0 font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[46px]">
            {pick(spec.title, locale)}
          </h1>
          <p className="m-0 max-w-[760px] text-[17px] font-semibold leading-relaxed text-ink-soft">
            {pick(spec.intro, locale)}
          </p>

          <div className="flex flex-col gap-2 rounded-[24px] bg-white/90 p-5">
            <span className="text-xs font-extrabold uppercase tracking-wide text-muted">{pick(UI.datesTitle, locale)}</span>
            <div className="grid gap-3 md:grid-cols-3">
              {spec.regions.map((r, i) => (
                <div key={i} className="flex flex-col gap-0.5 rounded-[16px] bg-field px-4 py-3">
                  <span className="text-sm font-extrabold text-ink">{pick(r.region, locale)}</span>
                  <span className="text-sm font-bold text-primary">{pick(r.dates, locale)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-sm font-extrabold text-ink-soft">{pick(UI.fromAirports, locale)}:</span>
            {COMPARE_HUBS.map((hub) => {
              const active = hub === selectedHub;
              return (
                <Link
                  key={hub}
                  href={{
                    pathname: "/tatiller/[sezon]",
                    params: { sezon },
                    ...(hub === "AMS" ? {} : { query: { from: hub } }),
                  }}
                  rel={hub !== "AMS" ? "nofollow" : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid px-4 py-1.5 font-display text-sm font-semibold no-underline transition-colors ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {cityByCode(hub === "BRU" ? "city:BRU" : hub, locale)} ({hub})
                </Link>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="m-0 font-display text-[28px] font-bold leading-tight text-ink md:text-[34px]">
              {pick(UI.routesTitle, locale).replaceAll("{city}", selectedHubCity)}
            </h2>
            <p className="m-0 text-sm font-semibold text-muted">{pick(UI.priceNote, locale)}</p>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-4">
            {cards.map((c) => (
              <div
                key={c.destCode}
                className="flex flex-col justify-between gap-4 rounded-[26px] border-2 border-solid border-line bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-display text-[22px] font-bold leading-tight text-ink">{c.city}</span>
                    <span className="text-sm font-bold text-muted">{c.country} · {selectedHub} → {c.destTp}</span>
                  </div>
                  <div className="flex flex-col items-end text-right">
                    {c.priceTry !== null ? (
                      <>
                        <span className="text-xs font-bold text-muted">{tc("roundTrip")} · {formatRangeShort(c.date, c.returnDate, loc)}</span>
                        <span className="font-display text-[24px] font-bold leading-tight text-coral-vivid">
                          <Price amount={c.priceTry} />
                        </span>
                        {c.seenDate && (
                          <span className="text-xs font-bold text-muted">
                            {th("seenDate", { date: formatDayShort(c.seenDate, loc) })}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-sm font-bold text-muted">{formatRangeShort(c.date, c.returnDate, loc)}</span>
                    )}
                  </div>
                </div>

                {c.airline && (
                  <span className="self-start rounded-pill bg-field px-3 py-1 text-xs font-extrabold text-ink">
                    {c.airline}
                  </span>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Link
                    href={searchHref({ from: [selectedFromCode], to: c.destCode, date: c.date, returnDate: c.returnDate })}
                    className="inline-flex min-h-[42px] items-center rounded-pill bg-primary px-4 font-display text-sm font-semibold text-white no-underline hover:bg-primary-dark"
                  >
                    {pick(UI.seeLive, locale)}
                  </Link>
                  {c.routeSlugs && (
                    <Link
                      href={{ pathname: "/ucuslar/[nereden]/[nereye]", params: c.routeSlugs }}
                      className="text-sm font-extrabold text-primary no-underline hover:underline"
                    >
                      {pick(UI.routeGuide, locale)}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[30px] bg-field p-6 md:p-8">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink">{pick(UI.faqTitle, locale)}</h2>
          <div className="flex flex-col gap-3">
            {spec.faqs.map((f, i) => (
              <details key={i} open={i === 0} className="rounded-[20px] bg-white px-5 py-4">
                <summary className="font-display text-[18px] font-semibold text-ink">{pick(f.q, locale)}</summary>
                <p className="mb-0 mt-2 text-[15px] font-semibold leading-relaxed text-muted">{pick(f.a, locale)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="m-0 font-display text-[22px] font-bold text-ink">{pick(UI.otherSeasons, locale)}</h2>
          <div className="flex flex-wrap gap-2">
            {HOLIDAYS.filter((h) => h.slug !== spec.slug).map((h) => (
              <Link
                key={h.slug}
                href={{ pathname: "/tatiller/[sezon]", params: { sezon: h.slug } }}
                className="inline-flex min-h-[44px] items-center rounded-pill border-2 border-solid border-line bg-white px-5 font-display text-base font-semibold text-ink no-underline hover:border-primary hover:text-primary"
              >
                {pick(h.badge, locale)}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SimpleFooter />
    </div>
  );
}
