"use client";

import { useState, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { useCurrency } from "../CurrencyProvider";

/** Seyahat planı PDF'i: sayfanın dili ve seçili para birimiyle tarayıcıda çizilip indirilir. */
export function PdfLink({ bookingId, className, children }: { bookingId: string; className: string; children: ReactNode }) {
  const locale = useLocale();
  const { cur } = useCurrency();
  const [busy, setBusy] = useState(false);
  const download = async () => {
    setBusy(true);
    try {
      const { downloadPlanPdf } = await import("@/lib/pdf/client");
      await downloadPlanPdf(bookingId, locale, cur);
    } catch (e) {
      console.error("PDF", e);
    } finally {
      setBusy(false);
    }
  };
  return (
    <button type="button" onClick={download} disabled={busy} aria-busy={busy} className={`${className} cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
      {children}
    </button>
  );
}
