import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { LoginModalProvider } from "@/components/auth/LoginModal";
import { getRates } from "@/lib/currency-server";
import { brand, siteUrl } from "@/config/brand";
import { isAffiliate } from "@/config/affiliate";
import { baloo, fredoka, nunito } from "@/config/fonts";
import { routing } from "@/i18n/routing";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const OG_LOCALE: Record<string, string> = { tr: "tr_TR", en: "en_GB", nl: "nl_NL", de: "de_DE", fr: "fr_FR", es: "es_ES", it: "it_IT" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    metadataBase: new URL(siteUrl()),
    // Hollandaca ana sayfada yüksek hacimli "Goedkope vliegtickets vergelijken" başlığı, diğer dillerde hero başlığı
    title: {
      default: `${brand.name} — ${locale === "nl" ? t("metaTitle") : t("hero.title")}`,
      template: `${brand.name} — %s`,
    },
    description: t(isAffiliate() ? "metaDescriptionAff" : "metaDescription"),
    // WhatsApp, iMessage, Telegram, X ve Facebook önizlemesi: dile göre görsel (public/og, scripts/og-images.py ile üretilir)
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: OG_LOCALE[locale] ?? "nl_NL",
      images: [{ url: `/og/home-${locale}.png`, width: 1200, height: 630, alt: `${brand.name} — ${t("hero.title")}` }],
    },
    twitter: { card: "summary_large_image", images: [`/og/home-${locale}.png`] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const rates = await getRates();
  return (
    <html lang={locale} className={`${fredoka.variable} ${baloo.variable} ${nunito.variable}`}>
      <head>
        {/* Yalnızca gerçek canlı alan adında (vluchtdeal.nl / www.vluchtdeal.nl) yükle: Cloudflare/Vercel fark etmez, localhost E2E ve preview'lar GA4'ü kirletmez */}
        {process.env.NODE_ENV === "production" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){var h=location.hostname;if(h!=="www.vluchtdeal.nl"&&h!=="vluchtdeal.nl")return;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','G-DWSDH6GMSF');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-DWSDH6GMSF';document.head.appendChild(s);})();`,
            }}
          />
        )}
      </head>
      <body>
        <NextIntlClientProvider>
          <CurrencyProvider rates={rates}>
            <LoginModalProvider>{children}</LoginModalProvider>
          </CurrencyProvider>
        </NextIntlClientProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
