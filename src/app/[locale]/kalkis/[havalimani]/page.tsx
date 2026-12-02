import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { Price } from "@/components/Price";
import { cityByCode, countryName, expandCode, findAirport } from "@/data/airports";
import { AIRPORT_HUBS, airportHubBySlug, getAllAirportHubSlugs } from "@/data/airport-hubs";
import { COUNTRY_HUBS } from "@/data/country-hubs";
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
import { absoluteUrl, alternatesFor, safeJsonLd } from "@/lib/seo";

type Params = { locale: string; havalimani: string };

export const revalidate = 21600; // 6 saat ISR

export function generateStaticParams() {
  return getAllAirportHubSlugs().map((havalimani) => ({ havalimani }));
}

const UI = {
  home: { tr: "Ana sayfa", en: "Home", nl: "Home", de: "Startseite", fr: "Accueil", es: "Inicio", it: "Home" } satisfies L,
  airports: { tr: "Kalkış havalimanları", en: "Departure airports", nl: "Vertrekluchthavens", de: "Abflughäfen", fr: "Aéroports de départ", es: "Aeropuertos de salida", it: "Aeroporti di partenza" } satisfies L,
  highlightsTitle: { tr: "Havalimanı hakkında hızlı bilgiler", en: "Airport quick facts", nl: "Handig om te weten", de: "Gut zu wissen", fr: "Bon à savoir", es: "Información útil", it: "Informazioni utili" } satisfies L,
  airlinesTitle: { tr: "Öne çıkan havayolları", en: "Main airlines", nl: "Belangrijkste maatschappijen", de: "Wichtigste Airlines", fr: "Principales compagnies", es: "Aerolíneas principales", it: "Compagnie principali" } satisfies L,
  routesTitle: { tr: "{city} kalkışlı popüler destinasyonlar ve güncel fiyatlar", en: "Popular destinations & fares from {city}", nl: "Populaire bestemmingen & vliegticket prijzen vanaf {city}", de: "Beliebte Ziele & Flugpreise ab {city}", fr: "Destinations populaires et tarifs depuis {city}", es: "Destinos populares y precios desde {city}", it: "Destinazioni popolari e tariffe da {city}" } satisfies L,
  seeLive: { tr: "Canlı biletleri gör →", en: "Check live prices →", nl: "Bekijk live tickets →", de: "Live-Preise ansehen →", fr: "Voir les billets en direct →", es: "Ver billetes en vivo →", it: "Vedi biglietti live →" } satisfies L,
  routeGuide: { tr: "Rota rehberi", en: "Route guide", nl: "Routegids", de: "Routenguide", fr: "Guide de la route", es: "Guía de la ruta", it: "Guida alla rotta" } satisfies L,
  faqTitle: { tr: "Sık sorulan sorular", en: "Frequently asked questions", nl: "Veelgestelde vragen", de: "Häufige Fragen", fr: "Questions fréquentes", es: "Preguntas frecuentes", it: "Domande frequenti" } satisfies L,
  otherHubs: { tr: "Diğer kalkış havalimanları", en: "Compare other nearby airports", nl: "Vergelijk andere luchthavens in de buurt", de: "Weitere Flughäfen in der Nähe", fr: "Comparer d'autres aéroports", es: "Comparar otros aeropuertos", it: "Confronta altri aeroporti" } satisfies L,
  popularCountries: { tr: "Popüler ülkeler", en: "Popular countries", nl: "Populaire vakantielanden", de: "Beliebte Länder", fr: "Pays populaires", es: "Países populares", it: "Paesi popolari" } satisfies L,
  priceNote: { tr: "Fiyatlar kişi başı gidiş-dönüş olup son 14 günde görülen gerçek önbellek kayıtlarıdır; tıklayınca canlı biletler açılır.", en: "Prices are per person, return, from real fares seen in the last 14 days. Click any card to open live fares.", nl: "Prijzen zijn per persoon, retour, uit echte tarieven van de afgelopen 14 dagen. Klik voor live vliegtickets.", de: "Preise pro Person, hin und zurück, aus echten Tarifen der letzten 14 Tage. Ein Klick öffnet Live-Preise.", fr: "Prix par personne, aller-retour, issus de vrais tarifs vus ces 14 derniers jours.", es: "Precios por persona, ida y vuelta, de tarifas reales vistas en los últimos 14 días.", it: "Prezzi a persona, andata e ritorno, da tariffe reali viste negli ultimi 14 giorni." } satisfies L,
};

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, havalimani } = await params;
  const spec = airportHubBySlug(havalimani);
  if (!spec) return {};
  const title = pick(spec.metaTitle, locale);
  const description = pick(spec.metaDescription, locale);
  return {
    title,
    description,
    alternates: alternatesFor({ pathname: "/kalkis/[havalimani]", params: { havalimani } }, locale),
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function AirportHubPage({ params }: { params: Promise<Params> }) {
  const { locale, havalimani } = await params;
  const spec = airportHubBySlug(havalimani);
  if (!spec) notFound();
  setRequestLocale(locale);

  const loc = intlLocale(locale);
  const tc = await getTranslations("common");
  const th = await getTranslations("home.popular");
  const today = todayIso();
  const minDate = addDays(today, 3);
  const defaultDepart = addDays(today, 21);
  const defaultReturn = addDays(today, 28);
  const isLiveTp = priceSource() === "travelpayouts";
  const rates = isLiveTp ? await getRates() : undefined;
  const hubCity = cityByCode(spec.searchCode, locale);

  const cards = await Promise.all(
    spec.destinations.map(async (destCode) => {
      const destTp = destCode.replace(/^city:/, "");
      const airport = findAirport(expandCode(destCode, 1)[0]);
      const routeSlugs = routeSlugsForCodes(spec.searchCode, destCode);
      let priceTry: number | null = null;
      let date = defaultDepart;
      let returnDate = defaultReturn;
      let seenDate: string | null = null;
      let airline: string | null = null;

      if (isLiveTp && rates) {
        const monthly = await cachedRouteMonthly(spec.code, destTp).catch(() => null);
        if (monthly) {
          const pool = Object.values(monthly).flatMap((m) => (m.fresh ? [m, m.fresh] : [m]));
          const hits = pool
            .filter((m) => {
              if (!m || m.priceEur <= 0 || m.date < minDate || !m.returnDate || m.returnDate <= m.date) return false;
              if (typeof m.transfers === "number" && m.transfers > 1) return false;
              if (!m.seenAt || !/^\d{4}-\d{2}-\d{2}$/.test(m.seenAt)) return false;
              const age = daysBetween(m.seenAt, today);
              return age >= -1 && age <= 14;
            })
            .sort((a, b) => a.priceEur - b.priceEur);
          const freshHits = hits.filter((m) => m.seenAt && daysBetween(m.seenAt, today) <= 3);
          const chosen = freshHits[0] ?? hits[0];
          if (chosen) {
            priceTry = toTry(chosen.priceEur, "EUR", rates);
            date = chosen.date;
            returnDate = chosen.returnDate!;
            seenDate = chosen.seenAt;
            airline = chosen.airline ? airlineName(chosen.airline) : null;
          }
        }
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

  // Fiyatlı kartlar üstte, ucuzdan pahalıya
  cards.sort((a, b) => {
    if ((a.priceTry !== null) !== (b.priceTry !== null)) return a.priceTry !== null ? -1 : 1;
    if (a.priceTry !== null && b.priceTry !== null) return a.priceTry - b.priceTry;
    return 0;
  });

  const canonical = absoluteUrl({ pathname: "/kalkis/[havalimani]", params: { havalimani } }, locale);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(UI.home, locale), item: absoluteUrl("/", locale) },
      { "@type": "ListItem", position: 2, name: pick(spec.badge, locale), item: canonical },
    ],
  };
  const faqJsonLd = {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <SiteHeader width="page" />

      <main className="mx-auto flex max-w-page flex-col gap-10 px-4 pb-20 pt-2 md:gap-12 md:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-ink">
            {pick(UI.home, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{pick(UI.airports, locale)}</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(spec.badge, locale)}</span>
        </nav>

        <section className="flex flex-col gap-4 rounded-[36px] bg-sky px-6 py-8 md:px-10 md:py-10">
          <span className="inline-flex w-fit items-center rounded-pill bg-white px-4 py-1.5 font-display text-sm font-semibold text-primary">
            {pick(spec.badge, locale)}
          </span>
          <h1 className="m-0 font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[46px]">
            {pick(spec.h1, locale)}
          </h1>
          <p className="m-0 max-w-[780px] text-[16px] font-semibold leading-relaxed text-ink/80 md:text-[18px]">
            {pick(spec.lead, locale)}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {AIRPORT_HUBS.map((h) => {
              const active = h.slug === spec.slug;
              return (
                <Link
                  key={h.slug}
                  href={{ pathname: "/kalkis/[havalimani]", params: { havalimani: h.slug } }}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid px-4 py-1.5 text-sm font-extrabold no-underline transition-colors ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-primary/25 bg-white text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  {cityByCode(h.searchCode, locale)} ({h.code})
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2 rounded-[26px] border-2 border-solid border-line bg-white p-5 md:col-span-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.highlightsTitle, locale)}</h2>
            <ul className="m-0 flex flex-col gap-2 pl-5 text-[15px] font-semibold leading-relaxed text-muted">
              {spec.highlights.map((item, i) => (
                <li key={i}>{pick(item, locale)}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-[26px] border-2 border-solid border-line bg-field p-5">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.airlinesTitle, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {spec.airlines.map((a) => (
                <span key={a} className="rounded-pill bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(UI.routesTitle, locale).replace("{city}", hubCity)}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => {
              const liveUrl = searchHref({ from: [spec.searchCode], to: c.destCode, date: c.date, returnDate: c.returnDate });
              return (
                <div
                  key={c.destCode}
                  className="flex flex-col justify-between gap-4 rounded-[26px] border-2 border-solid border-line bg-white p-5 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-xs font-extrabold text-muted">
                        {spec.code} → {c.destTp}
                      </span>
                      <span className="font-display text-[24px] font-bold leading-tight text-ink">{c.city}</span>
                      <span className="text-sm font-bold text-muted">{c.country}</span>
                    </div>
                    <div className="flex flex-col items-end text-right">
                      {c.priceTry !== null ? (
                        <>
                          <span className="text-xs font-bold text-muted">
                            {tc("roundTrip")} · {formatRangeShort(c.date, c.returnDate, loc)}
                          </span>
                          <span className="font-display text-[26px] font-bold leading-tight text-coral-vivid">
                            <Price amount={c.priceTry} />
                          </span>
                          {c.seenDate && (
                            <span className="text-xs font-bold text-muted">
                              {th("seenDate", { date: formatDayShort(c.seenDate, loc) })}
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="pt-1 font-display text-base font-semibold text-primary">{th("seePrices")}</span>
                      )}
                    </div>
                  </div>

                  {c.airline && (
                    <span className="w-fit rounded-pill bg-field px-3 py-1 text-xs font-extrabold text-ink">{c.airline}</span>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-0 border-t border-solid border-line pt-3">
                    <Link href={liveUrl} className="text-sm font-extrabold text-primary no-underline hover:underline">
                      {pick(UI.seeLive, locale)}
                    </Link>
                    {c.routeSlugs && (
                      <Link
                        href={{ pathname: "/ucuslar/[nereden]/[nereye]", params: c.routeSlugs }}
                        className="text-xs font-bold text-muted no-underline hover:text-ink"
                      >
                        {pick(UI.routeGuide, locale)}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="m-0 text-sm font-semibold text-muted">{pick(UI.priceNote, locale)}</p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">{pick(UI.faqTitle, locale)}</h2>
          <div className="flex flex-col gap-3">
            {spec.faqs.map((f, idx) => (
              <details key={idx} className="rounded-[22px] border-2 border-solid border-line bg-white px-5 py-4">
                <summary className="cursor-pointer font-display text-[18px] font-semibold text-ink">{pick(f.q, locale)}</summary>
                <p className="mb-0 mt-2 text-[15px] font-semibold leading-relaxed text-muted">{pick(f.a, locale)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[28px] bg-field p-6">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.otherHubs, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {AIRPORT_HUBS.filter((h) => h.slug !== spec.slug).map((h) => (
                <Link
                  key={h.slug}
                  href={{ pathname: "/kalkis/[havalimani]", params: { havalimani: h.slug } }}
                  className="inline-flex min-h-[42px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(h.badge, locale)}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.popularCountries, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {COUNTRY_HUBS.map((c) => (
                <Link
                  key={c.slug}
                  href={{ pathname: "/ulkeler/[ulke]", params: { ulke: c.slug } }}
                  className="inline-flex min-h-[42px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(c.badge, locale)}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}
