// Sunucu ve istemci bileşenleri için dil yardımcıları.
import { DEFAULT_LOCALE, INTL_LOCALE, isLocale, type Locale } from "@/i18n/config";

export function intlLocale(locale: string): string {
  return INTL_LOCALE[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

export function asLocale(locale: string): Locale {
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}
