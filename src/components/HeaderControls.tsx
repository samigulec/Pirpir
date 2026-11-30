"use client";

import { useId, useMemo, useRef, useState, useTransition } from "react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useCurrency } from "./CurrencyProvider";
import { CURRENCIES, SYMBOLS, isCurrency, type Currency } from "@/lib/currency";
import {
  MARKETS,
  isMarketId,
  marketById,
  type MarketId,
} from "@/config/markets";
import { DEFAULT_LOCALE, LOCALES, LOCALE_LABELS, isLocale, type Locale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Picker, type PickerItem } from "./Picker";

const selectBase =
  "min-h-[44px] cursor-pointer rounded-pill border-0 bg-field font-extrabold text-ink";

/** Dil listesi: kendi dilindeki adı, yanında sayfa dilindeki adı (Deutsch · Almanca) */
function useLanguageItems(): PickerItem[] {
  const locale = useLocale();
  return useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "language" });
    return LOCALES.map((l) => {
      const here = names.of(l);
      return { value: l, label: LOCALE_LABELS[l], hint: here && here.toLocaleLowerCase(locale) !== LOCALE_LABELS[l].toLocaleLowerCase(locale) ? here : undefined, icon: { text: l.toUpperCase() } };
    });
  }, [locale]);
}

function useCurrencyItems(): PickerItem[] {
  const locale = useLocale();
  return useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "currency" });
    return CURRENCIES.map((c) => ({ value: c, label: c, hint: names.of(c), icon: { text: SYMBOLS[c] } }));
  }, [locale]);
}

const pickerField = "min-h-[48px] rounded-[18px] border-2 border-solid border-line bg-field px-4 text-base font-bold text-ink";

export function CurrencySelect({ labelId }: { labelId: string }) {
  const { cur, setCur } = useCurrency();
  return (
    <div className="min-w-[220px]">
      <Picker items={useCurrencyItems()} value={cur} onChange={(c) => isCurrency(c) && setCur(c)} labelId={labelId} className={pickerField} />
    </div>
  );
}

/** Dil değişince aynı sayfanın o dildeki adresine gider (/ara → /en/search). */
export function LanguageSelect({ labelId }: { labelId: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, startTransition] = useTransition();

  const change = (next: Locale) => {
    const query = Object.fromEntries(
      new URLSearchParams(window.location.search),
    );
    const { locale: _current, ...rest } = params;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- pathname ve params aynı sayfadan geldiği için birbiriyle uyumlu.
        { pathname, params: rest, query },
        { locale: next, scroll: false },
      );
    });
  };

  return (
    <div className="min-w-[220px]">
      <Picker
        items={useLanguageItems()}
        value={locale}
        onChange={(l) => isLocale(l) && l !== locale && change(l)}
        labelId={labelId}
        disabled={pending}
        className={pickerField}
      />
    </div>
  );
}

/**
 * Kiwi'deki gibi tek pencerede ülke, dil ve para birimi. Ülke ana sayfadaki kalkış yerini ve popüler rotaları
 * belirler; ülke değişince para birimi o ülkeninkine geçer (kaydetmeden önce değiştirilebilir).
 */
export function RegionSettings({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("common.region");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const { cur, setCur, market, setMarket } = useCurrency();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const hintId = useId();
  const [pending, startTransition] = useTransition();
  const [draft, setDraft] = useState<{
    market: MarketId;
    locale: Locale;
    cur: Currency;
  }>({ market: "NL", locale: DEFAULT_LOCALE, cur: "EUR" });
  const countryItems = useMemo<PickerItem[]>(() => {
    const names = new Intl.DisplayNames([locale], { type: "region" });
    return MARKETS.map((m) => ({ value: m.id, label: names.of(m.id) ?? m.id, icon: { flag: m.id }, keywords: m.id })).sort((a, b) =>
      a.label.localeCompare(b.label, locale),
    );
  }, [locale]);
  const languageItems = useLanguageItems();
  const currencyItems = useCurrencyItems();

  const open = () => {
    setDraft({
      market: market ?? "NL",
      locale: isLocale(locale) ? locale : DEFAULT_LOCALE,
      cur,
    });
    ref.current?.showModal();
  };

  const save = () => {
    ref.current?.close();
    setCur(draft.cur);
    const marketChanged = draft.market !== market;
    if (marketChanged) setMarket(draft.market);
    if (draft.locale !== locale) {
      const query = Object.fromEntries(
        new URLSearchParams(window.location.search),
      );
      const { locale: _current, ...rest } = params;
      startTransition(() => {
        router.replace(
          // @ts-expect-error -- pathname ve params aynı sayfadan geldiği için birbiriyle uyumlu.
          { pathname, params: rest, query },
          { locale: draft.locale, scroll: false },
        );
      });
    } else if (marketChanged) {
      // Ana sayfadaki kalkış yeri ve rotalar sunucuda ülkeye göre çizilir
      startTransition(() => router.refresh());
    }
  };

  const field = "flex flex-col gap-[6px] font-extrabold";

  return (
    <>
      <button
        type="button"
        onClick={open}
        disabled={pending}
        title={t("open")}
        className={`${selectBase} inline-flex items-center gap-2 whitespace-nowrap ${compact ? "px-3 py-[10px] text-sm" : "px-3 py-[10px] text-sm md:px-[14px] md:text-[15px]"}`}
      >
        <span className="sr-only">{t("open")}: </span>
        {market && <span>{market}</span>}
        {market && (
          <span aria-hidden="true" className="text-muted">
            ·
          </span>
        )}
        {/* Telefonda dil adı sığmaz; dil yine pencerede seçilir */}
        {!compact && (
          <span className="hidden md:inline">{LOCALE_LABELS[isLocale(locale) ? locale : DEFAULT_LOCALE]}</span>
        )}
        {!compact && (
          <span aria-hidden="true" className="hidden text-muted md:inline">
            ·
          </span>
        )}
        <span>
          {SYMBOLS[cur] === cur ? cur : `${SYMBOLS[cur]} ${cur}`}
        </span>
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto box-border w-[calc(100%-32px)] max-w-[440px] rounded-[28px] border-0 bg-white p-0 text-ink shadow-search backdrop:bg-ink/50"
      >
        {/* Form değil: başlık bir sayfa formunun içinde de kullanılabilir (iç içe form olmasın) */}
        <div className="flex flex-col gap-4 px-6 py-6">
          <h2 id={titleId} className="m-0 font-display text-2xl font-semibold">
            {t("title")}
          </h2>
          <div className={field}>
            <span id={`${titleId}-country`}>{t("country")}</span>
            <Picker
              inline
              items={countryItems}
              value={draft.market}
              onChange={(m) => isMarketId(m) && setDraft((d) => ({ ...d, market: m, cur: marketById(m).currency }))}
              labelId={`${titleId}-country`}
              className={pickerField}
              searchPlaceholder={t("countrySearch")}
              emptyText={t("none")}
            />
            <span id={hintId} className="text-sm font-semibold text-muted">
              {t("countryHint")}
            </span>
          </div>
          <div className={field}>
            <span id={`${titleId}-language`}>{t("language")}</span>
            <Picker
              inline
              items={languageItems}
              value={draft.locale}
              onChange={(l) => isLocale(l) && setDraft((d) => ({ ...d, locale: l }))}
              labelId={`${titleId}-language`}
              className={pickerField}
            />
          </div>
          <div className={field}>
            <span id={`${titleId}-currency`}>{t("currency")}</span>
            <Picker
              inline
              items={currencyItems}
              value={draft.cur}
              onChange={(c) => isCurrency(c) && setDraft((d) => ({ ...d, cur: c }))}
              labelId={`${titleId}-currency`}
              className={pickerField}
              searchPlaceholder={t("currencySearch")}
              emptyText={t("none")}
            />
          </div>
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="min-h-[48px] cursor-pointer rounded-pill border-0 bg-field px-6 font-display text-lg font-semibold text-ink"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={save}
              className="min-h-[48px] cursor-pointer rounded-pill border-0 bg-primary px-6 font-display text-lg font-semibold text-white"
            >
              {t("save")}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
