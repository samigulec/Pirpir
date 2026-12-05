import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/brand";
import { getAllAirlineHubSlugs } from "@/data/airline-hubs";
import { getAllAirportHubSlugs } from "@/data/airport-hubs";
import { getAllCountryHubSlugs } from "@/data/country-hubs";
import { getAllHolidaySlugs } from "@/data/holidays";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getAllRouteSlugs } from "@/lib/route-data";

type Href =
  | "/"
  | "/firsatlar"
  | "/gizlilik"
  | "/kosullar"
  | { pathname: "/tatiller/[sezon]"; params: { sezon: string } }
  | { pathname: "/kalkis/[havalimani]"; params: { havalimani: string } }
  | { pathname: "/ulkeler/[ulke]"; params: { ulke: string } }
  | { pathname: "/havayollari/[havayolu]"; params: { havayolu: string } }
  | { pathname: "/ucuslar/[nereden]/[nereye]"; params: { nereden: string; nereye: string } };

// Arama motorları için öncelikli pazar dilleri (nl ana hedef + tr + en).
// Diğer diller (de/fr/es/it) sitede çalışmaya devam eder; sitemap'ten çıkarılarak yeni domain'in Google tarama bütçesi 2.3x Hollanda'ya odaklanır.
const SITEMAP_LOCALES = ["nl", "tr", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const url = (href: Href, locale: string) => base + getPathname({ href, locale }).replace(/\/$/, "");
  const pages: Href[] = [
    "/",
    "/firsatlar",
    ...getAllAirportHubSlugs().map((havalimani) => ({ pathname: "/kalkis/[havalimani]" as const, params: { havalimani } })),
    ...getAllCountryHubSlugs().map((ulke) => ({ pathname: "/ulkeler/[ulke]" as const, params: { ulke } })),
    ...getAllAirlineHubSlugs().map((havayolu) => ({ pathname: "/havayollari/[havayolu]" as const, params: { havayolu } })),
    ...getAllHolidaySlugs().map((sezon) => ({ pathname: "/tatiller/[sezon]" as const, params: { sezon } })),
    ...getAllRouteSlugs().map((params) => ({ pathname: "/ucuslar/[nereden]/[nereye]" as const, params })),
    "/gizlilik",
    "/kosullar",
  ];
  return pages.flatMap((href) => {
    const languages = {
      ...Object.fromEntries(SITEMAP_LOCALES.map((l) => [l, url(href, l) || base])),
      "x-default": url(href, routing.defaultLocale) || base,
    };
    return SITEMAP_LOCALES.map((locale) => ({
      url: url(href, locale) || base,
      alternates: { languages },
      changeFrequency: href === "/" ? ("daily" as const) : ("weekly" as const),
      priority: href === "/" ? (locale === "nl" ? 1 : 0.8) : typeof href === "string" ? 0.3 : locale === "nl" ? 0.9 : 0.7,
    }));
  });
}
