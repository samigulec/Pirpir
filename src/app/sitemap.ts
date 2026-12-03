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

// Arama motorları için herkese açık sayfalar, her dilde ayrı adresle ve diğer dillerin karşılıklarıyla.
// Rezervasyon, hesap ve giriş sayfaları listede yok (robots.ts'te de kapalı).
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
    const languages = { ...Object.fromEntries(routing.locales.map((l) => [l, url(href, l) || base])), "x-default": url(href, routing.defaultLocale) || base };
    return routing.locales.map((locale) => ({
      url: url(href, locale) || base,
      alternates: { languages },
      changeFrequency: href === "/" ? ("daily" as const) : ("weekly" as const),
      priority: href === "/" ? 1 : typeof href === "string" ? 0.3 : 0.8,
    }));
  });
}
