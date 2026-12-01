"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useCurrency } from "../CurrencyProvider";
import { Bulut } from "../characters";
import { ArrowRight } from "../icons";
import { formatDayShort } from "@/lib/dates";
import { intlLocale } from "@/lib/intl";
import { searchHref } from "@/lib/search";
import type { Deal } from "@/lib/deals";

/** Yalnızca telefonda: Mobile.dc.html'deki Bulut fırsat kartı. Fiyat, seçili kalkıştan Roma fırsatı. */
export function MobileDeal({ deal, from }: { deal: Deal | null; from: string[] }) {
  const t = useTranslations("home.mobileDeal");
  const tp = useTranslations("home.popular");
  const tc = useTranslations("common.characters");
  const loc = intlLocale(useLocale());
  const { fmt } = useCurrency();
  return (
    <div className="box-border flex w-full items-center gap-3 rounded-[24px] bg-sun-soft px-4 py-[14px] md:hidden">
      <Bulut aria-label={tc("bulut")} bold highlights={false} width={64} height={44} className="flex-none" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="font-display text-[17px] font-semibold leading-[1.25]">{t("title")}</span>
        <span className="text-sm font-bold text-muted">
          {deal ? t.rich("price", { price: () => fmt(deal.price) }) : t("noPrice")}
          {deal?.seenDate && ` · ${tp("seenDate", { date: formatDayShort(deal.seenDate, loc) })}`}
        </span>
      </div>
      <Link
        href={searchHref({ from, to: "city:ROM", ...(deal && { date: deal.date, returnDate: deal.returnDate }) })}
        aria-label={t("cta")}
        className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white text-ink"
      >
        <ArrowRight />
      </Link>
    </div>
  );
}
