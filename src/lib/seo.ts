// SEO yardımcıları: 7 dil hreflang + x-default + kanonik adres, OpenGraph/Twitter paylaşım meta verisi ve güvenli JSON-LD serileştirme.
import type { Metadata } from "next";
import { brand, siteUrl } from "@/config/brand";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { asLocale } from "./intl";

export const OG_LOCALE: Record<string, string> = {
  tr: "tr_TR",
  en: "en_GB",
  nl: "nl_NL",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
};

export type PublicHref =
  | "/"
  | "/firsatlar"
  | "/gizlilik"
  | "/kosullar"
  | { pathname: "/firsatlar/[id]"; params: { id: string } }
  | { pathname: "/tatiller/[sezon]"; params: { sezon: string } }
  | { pathname: "/kalkis/[havalimani]"; params: { havalimani: string } }
  | { pathname: "/ulkeler/[ulke]"; params: { ulke: string } }
  | { pathname: "/havayollari/[havayolu]"; params: { havayolu: string } }
  | { pathname: "/ucuslar/[nereden]/[nereye]"; params: { nereden: string; nereye: string } };

export function absoluteUrl(href: PublicHref, locale: string): string {
  const base = siteUrl();
  const path = getPathname({ href, locale: asLocale(locale) }).replace(/\/$/, "");
  return path ? `${base}${path}` : base;
}

/** Tüm 7 dil (tr, en, nl, de, fr, es, it) + x-default hreflang ve mevcut dilin kanonik adresi. */
export function alternatesFor(href: PublicHref, locale: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = absoluteUrl(href, l);
  }
  languages["x-default"] = absoluteUrl(href, routing.defaultLocale);
  return {
    canonical: absoluteUrl(href, locale),
    languages,
  };
}

/**
 * Alt sayfalarda `openGraph: { title, description }` yazmak layout.tsx'teki `images`, `siteName` ve `locale`
 * alanlarını ezdiği için tüm sosyal paylaşım (WhatsApp/iMessage/Telegram/X) meta alanlarını eksiksiz döner.
 * Kendi dinamik `opengraph-image.tsx` dosyası olan sayfalarda `includeDefaultImage: false` verilir.
 */
export function socialMeta({
  href,
  locale,
  title,
  description,
  includeDefaultImage = true,
}: {
  href: PublicHref;
  locale: string;
  title: string;
  description: string;
  includeDefaultImage?: boolean;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const loc = asLocale(locale);
  const url = absoluteUrl(href, loc);
  const img = `/og/home-${loc}.png`;
  return {
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: OG_LOCALE[loc] ?? "nl_NL",
      url,
      title,
      description,
      ...(includeDefaultImage ? { images: [{ url: img, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(includeDefaultImage ? { images: [img] } : {}),
    },
  };
}

/** `<script type="application/ld+json">` içinde güvenli JSON (script kırılmasını önlemek için `<` kaçar). */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
