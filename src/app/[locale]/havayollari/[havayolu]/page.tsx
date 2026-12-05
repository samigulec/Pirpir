import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { Price } from "@/components/Price";
import { TripExtras } from "@/components/route/TripExtras";
import { cityByCode, countryName, expandCode, findAirport } from "@/data/airports";
import { AIRLINE_HUBS, airlineHubBySlug, getAllAirlineHubSlugs } from "@/data/airline-hubs";
import { AIRPORT_HUBS } from "@/data/airport-hubs";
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
import { absoluteUrl, alternatesFor, safeJsonLd, socialMeta } from "@/lib/seo";

type Params = { locale: string; havayolu: string };

export const revalidate = 21600; // 6 saat ISR

export function generateStaticParams() {
  return getAllAirlineHubSlugs().map((havayolu) => ({ havayolu }));
}

const l = (nl: string, tr: string, en: string, de?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: en,
  es: en,
  it: en,
});

const UI = {
  home: l("Home", "Ana sayfa", "Home", "Startseite"),
  pickHub: l("Kies vertrekluchthaven", "Kalkış havalimanı seç", "Choose departure airport", "Abflughafen wählen"),
  routesTitle: l(
    "Populaire routes om {airline} te vergelijken vanaf {hub}",
    "{hub} çıkışlı popüler {airline} ve alternatif rotalar",
    "Popular routes to compare {airline} from {hub}",
    "Beliebte Strecken für {airline} ab {hub}",
  ),
  ctaLive: l("Live prijzen →", "Canlı fiyatlar →", "Live prices →", "Live-Preise →"),
  ctaRoute: l("Prijskalender", "Fiyat takvimi", "Price calendar", "Preiskalender"),
  noPrice: l("Bekijk live prijzen", "Canlı fiyatlara bak", "Check live fares", "Live-Preise prüfen"),
  roundTrip: l("retour · p.p.", "gidiş-dönüş · kişi başı", "return · per person", "Hin & Rück · p.P."),
  priceNote: l(
    "Getoonde prijzen zijn de laagst recent geziene retourtarieven op deze route (alle maatschappijen vergeleken). Klik op een bestemming voor live {airline}- en concurrerende prijzen.",
    "Gösterilen fiyatlar bu rotada son görülen en düşük gidiş-dönüş fiyatlardır (tüm havayolları karşılaştırılır). Canlı {airline} ve rakip fiyatları için bir şehre tıkla.",
    "Fares shown are the lowest recently seen return prices on each route across airlines. Click any city to compare live {airline} and rival fares.",
    "Angezeigte Preise sind die niedrigsten kürzlich gesehenen Hin- und Rückflugtarife auf dieser Strecke. Klicke für Live-Preise von {airline} und Alternativen.",
  ),
  tipsTitle: l("Goed om te weten over {airline}", "{airline} hakkında bilmen gerekenler", "Good to know about {airline}", "Gut zu wissen über {airline}"),
  faqTitle: l("Veelgestelde vragen", "Sık sorulan sorular", "Frequently asked questions", "Häufig gestellte Fragen"),
  otherAirlines: l("Andere luchtvaartmaatschappijen", "Diğer havayolları", "Other airlines", "Weitere Airlines"),
  byAirport: l("Vliegen vanaf Nederlandse & grensluchthavens", "Kalkış havalimanına göre", "Fly from NL & border airports", "Abflughäfen vergleichen"),
  byCountry: l("Populaire landen", "Popüler ülkeler", "Popular destinations", "Beliebte Länder"),
};

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, havayolu } = await params;
  const spec = airlineHubBySlug(havayolu);
  if (!spec) return {};
  const title = pick(spec.metaTitle, locale);
  const description = pick(spec.metaDescription, locale);
  const href = { pathname: "/havayollari/[havayolu]" as const, params: { havayolu } };
  return {
    title,
    description,
    alternates: alternatesFor(href, locale),
    ...socialMeta({ href, locale, title, description }),
  };
}

export default async function AirlineHubPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ from?: string }>;
}) {
  const [{ locale, havayolu }, sp] = await Promise.all([params, searchParams]);
  const spec = airlineHubBySlug(havayolu);
  if (!spec) notFound();
  setRequestLocale(locale);

  const rawFrom = (sp.from ?? "").trim().toUpperCase();
  const selectedHub = (spec.hubs as readonly string[]).includes(rawFrom)
    ? (rawFrom as (typeof spec.hubs)[number])
    : spec.hubs[0];
  const selectedFromCode = selectedHub === "BRU" ? "city:BRU" : selectedHub;
  const selectedHubCity = cityByCode(selectedFromCode, locale);

  const loc = intlLocale(locale);
  const th = await getTranslations("home.popular");
  const today = todayIso();
  const minDate = addDays(today, 7);
  const defaultDepart = addDays(today, 28);
  const defaultReturn = addDays(today, 35);
  const isLiveTp = priceSource() === "travelpayouts";
  const rates = isLiveTp ? await getRates() : undefined;

  const airlineCodeSet = new Set(spec.iataCodes.map((c) => c.toUpperCase()));

  const cards = await Promise.all(
    spec.destinations.map(async (destCode) => {
      const destTp = destCode.replace(/^city:/, "");
      const airport = findAirport(expandCode(destCode, 1)[0]);
      const routeSlugs = routeSlugsForCodes(selectedFromCode, destCode);
      let priceTry: number | null = null;
      let date = defaultDepart;
      let returnDate = defaultReturn;
      let seenDate: string | null = null;
      let airline: string | null = null;
      let matchedOwnAirline = false;

      if (isLiveTp && rates) {
        const monthly = await cachedRouteMonthly(selectedHub, destTp).catch(() => null);
        if (monthly) {
          const pool = Object.values(monthly).flatMap((m) => (m.fresh ? [m, m.fresh] : [m]));
          const valid = pool
            .filter(
              (m) =>
                m.priceEur > 0 &&
                m.date >= minDate &&
                m.returnDate &&
                m.returnDate > m.date &&
                daysBetween(m.date, m.returnDate) <= 21 &&
                (!m.seenAt || daysBetween(m.seenAt.slice(0, 10), today) <= 14),
            )
            .sort((a, b) => a.priceEur - b.priceEur);

          const ownMatch = valid.find((m) => m.airline && airlineCodeSet.has(m.airline.toUpperCase()));
          const best = ownMatch ?? valid[0];
          if (best && best.returnDate) {
            priceTry = toTry(best.priceEur, "EUR", rates);
            date = best.date;
            returnDate = best.returnDate;
            seenDate = best.seenAt?.slice(0, 10) ?? null;
            airline = best.airline ? airlineName(best.airline) : null;
            matchedOwnAirline = Boolean(ownMatch);
          }
        }
      }

      return {
        destCode,
        destTp,
        city: cityByCode(destCode, locale),
        country: airport ? countryName(airport.country, locale) : "",
        routeSlugs,
        priceTry,
        date,
        returnDate,
        seenDate,
        airline,
        matchedOwnAirline,
      };
    }),
  );

  cards.sort((a, b) => (a.priceTry ?? 1e12) - (b.priceTry ?? 1e12));

  const pageUrl = absoluteUrl({ pathname: "/havayollari/[havayolu]", params: { havayolu } }, locale);
  const homeUrl = absoluteUrl("/", locale);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(UI.home, locale), item: homeUrl },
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

  const leadDestCode = spec.destinations[0];

  return (
    <div className="min-h-screen w-full bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />

      <SiteHeader width="page" />

      <main className="mx-auto flex max-w-page flex-col gap-10 px-4 pb-20 pt-2 md:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-primary">
            {pick(UI.home, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(spec.badge, locale)}</span>
        </nav>

        <section className="flex flex-col gap-5 rounded-[36px] bg-sky px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-pill bg-white px-4 py-1.5 text-sm font-extrabold text-primary">
              {spec.name} ({spec.iataCodes[0]})
            </span>
            <span className="inline-flex items-center rounded-pill bg-white/80 px-3.5 py-1.5 text-xs font-extrabold text-muted">
              {spec.hubs.join(" · ")}
            </span>
          </div>
          <h1 className="m-0 font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-ink md:text-[46px]">
            {pick(spec.h1, locale)}
          </h1>
          <p className="m-0 max-w-[740px] text-base font-semibold leading-relaxed text-muted md:text-lg">
            {pick(spec.lead, locale)}
          </p>

          <div className="flex flex-col gap-2 pt-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-muted">{pick(UI.pickHub, locale)}</span>
            <div className="flex flex-wrap gap-2">
              {spec.hubs.map((hub) => {
                const active = hub === selectedHub;
                const hubLabel = cityByCode(hub === "BRU" ? "city:BRU" : hub, locale);
                return (
                  <Link
                    key={hub}
                    href={{ pathname: "/havayollari/[havayolu]", params: { havayolu }, query: { from: hub } }}
                    rel="nofollow"
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-pill px-4 py-1.5 text-sm font-extrabold no-underline transition-colors ${
                      active
                        ? "bg-primary text-white"
                        : "border-2 border-solid border-line bg-white text-ink hover:border-primary hover:text-primary"
                    }`}
                  >
                    <span>{hubLabel}</span>
                    <span className={active ? "text-white/80" : "text-muted"}>({hub})</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(UI.routesTitle, locale)
              .replace("{airline}", spec.name)
              .replace("{hub}", `${selectedHubCity} (${selectedHub})`)}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => {
              const liveSearchUrl = searchHref({
                from: selectedFromCode,
                to: c.destCode,
                date: c.date,
                returnDate: c.returnDate,
                pax: { adults: 1, children: 0, infants: 0 },
              });
              return (
                <article
                  key={c.destCode}
                  className="flex flex-col justify-between gap-4 rounded-[26px] border-2 border-solid border-line bg-white p-5 transition-colors hover:border-primary"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[20px] font-bold text-ink">{c.city}</span>
                      <span className="rounded-pill bg-field px-2.5 py-0.5 text-xs font-extrabold text-muted">
                        {selectedHub} → {c.destTp}
                      </span>
                    </div>
                    {c.country && <span className="text-xs font-bold text-muted">{c.country}</span>}
                    {c.priceTry !== null ? (
                      <div className="mt-2 flex flex-col gap-0.5">
                        <span className="font-display text-[28px] font-bold leading-none text-primary">
                          <Price amount={c.priceTry} />
                        </span>
                        <span className="text-xs font-bold text-muted">
                          {pick(UI.roundTrip, locale)} · {formatRangeShort(c.date, c.returnDate, loc)}
                        </span>
                        {c.airline && (
                          <span className={`text-xs font-bold ${c.matchedOwnAirline ? "text-primary" : "text-muted"}`}>
                            {c.airline}
                          </span>
                        )}
                        {c.seenDate && (
                          <span className="text-[11px] font-semibold text-muted">
                            {th("seenDate", { date: formatDayShort(c.seenDate, loc) })}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="mt-2 text-sm font-bold text-muted">{pick(UI.noPrice, locale)}</span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Link
                      href={liveSearchUrl}
                      rel="nofollow"
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-pill bg-primary px-4 text-sm font-extrabold text-white no-underline hover:bg-primary-dark"
                    >
                      {pick(UI.ctaLive, locale)}
                    </Link>
                    {c.routeSlugs && (
                      <Link
                        href={{ pathname: "/ucuslar/[nereden]/[nereye]", params: c.routeSlugs }}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-pill border-2 border-solid border-line bg-white px-3 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                      >
                        {pick(UI.ctaRoute, locale)}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="m-0 text-sm font-semibold text-muted">
            {pick(UI.priceNote, locale).replaceAll("{airline}", spec.name)}
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(UI.tipsTitle, locale).replace("{airline}", spec.name)}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {spec.highlights.map((h, i) => (
              <div key={i} className="flex flex-col gap-2 rounded-[26px] bg-field p-6">
                <h3 className="m-0 font-display text-[19px] font-bold text-ink">{pick(h.title, locale)}</h3>
                <p className="m-0 text-[15px] font-semibold leading-relaxed text-muted">{pick(h.text, locale)}</p>
              </div>
            ))}
          </div>
        </section>

        <TripExtras
          city={cityByCode(leadDestCode, locale)}
          iata={leadDestCode.replace(/^city:/i, "").toUpperCase()}
          locale={locale}
        />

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
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.otherAirlines, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {AIRLINE_HUBS.filter((a) => a.slug !== spec.slug).map((a) => (
                <Link
                  key={a.slug}
                  href={{ pathname: "/havayollari/[havayolu]", params: { havayolu: a.slug } }}
                  className="inline-flex min-h-[42px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(a.badge, locale)}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.byCountry, locale)}</h2>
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
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.byAirport, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {AIRPORT_HUBS.map((h) => (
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
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}
