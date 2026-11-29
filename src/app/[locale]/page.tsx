import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { alternatesFor } from "@/lib/seo";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeView } from "@/components/home/HomeView";
import { CharacterTips } from "@/components/home/CharacterTips";
import { PopularRoutes } from "@/components/home/PopularRoutes";
import { Steps } from "@/components/home/Steps";
import { PriceAlert } from "@/components/home/PriceAlert";
import { accountsEnabled } from "@/config/affiliate";
import { Faq } from "@/components/home/Faq";
import { MobileNav } from "@/components/home/MobileNav";
import { SiteFooter } from "@/components/SiteFooter";
import { dataMode, getPopularDestinations } from "@/lib/flights";
import { getMarket } from "@/lib/market-server";
import { getDestinationDealsWithMeta, getRouteDates, popularRouteLinks, type DealMap, type RouteFactMap } from "@/lib/deals";
import { todayIso } from "@/lib/search";


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor("/", locale) };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Kalkış yeri ziyaretçinin ülkesine göre (Kiwi'deki gibi); sayfa bu yüzden her istekte çizilir.
  // Fiyatlar paylaşılan arama önbelleğinden gelir; hazır olmayanları tarayıcı tamamlar.
  const market = await getMarket(locale);
  // Fiyatlar beklenmez: sayfa (arama kutusu dahil) hemen gider, fiyatlı bölümler hazır olunca akışla gelir
  const dealsWithMeta = getDestinationDealsWithMeta([market.from], 3500).catch(
    (): { deals: DealMap; meta: RouteFactMap } => ({ deals: {}, meta: {} }),
  );
  const deals = dealsWithMeta.then((r) => r.deals);
  const routeLinks = popularRouteLinks(market.from);
  const routeDates = getRouteDates(market.routes).catch(() => ({}));
  const live = dataMode() === "live";
  return (
    <div className="min-h-screen w-full bg-white pb-[84px] md:pb-0">
      <HomeHeader />
      <main>
        <HomeView
          key={market.id}
          destinations={getPopularDestinations()}
          dealsWithMeta={dealsWithMeta}
          routeLinks={routeLinks}
          live={live}
          defaults={{ today: todayIso() }}
          defaultFrom={market.from}
        />
        <Suspense fallback={<CharacterTips deals={{}} from={market.from} />}>
          <TipsWithDeals deals={deals} from={market.from} />
        </Suspense>
        <Suspense fallback={<PopularRoutes routes={market.routes} dates={{}} />}>
          <RoutesWithDates routes={market.routes} dates={routeDates} />
        </Suspense>
        <Steps />
        {/* Fiyat alarmı hesapla birlikte kapalı (kullanıcı kararı); NEXT_PUBLIC_ACCOUNTS=1 ile geri gelir */}
        {accountsEnabled() && <PriceAlert defaultFrom={market.from} />}
        <Faq />
      </main>
      <SiteFooter />
      <MobileNav />
    </div>
  );
}

async function TipsWithDeals({ deals, from }: { deals: Promise<DealMap>; from: string }) {
  return <CharacterTips deals={await deals} from={from} />;
}

async function RoutesWithDates({ routes, dates }: { routes: [string, string][]; dates: Promise<Record<string, { date: string; returnDate: string }>> }) {
  return <PopularRoutes routes={routes} dates={await dates} />;
}
