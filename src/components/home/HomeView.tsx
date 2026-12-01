"use client";

import { Suspense, use, useEffect, useState, type ComponentProps } from "react";
import { useLocale } from "next-intl";
import { coreCityByCode } from "@/data/airports-core";
import { HomeHero } from "./HomeHero";
import { MobileDeal } from "./MobileDeal";
import { PopularFlights } from "./PopularFlights";
import type { AirportValue } from "./AirportField";
import type { PopularDestination } from "@/data/mock/home";
import type { Deal, DealMap, RouteFactMap, RouteLinkMap } from "@/lib/deals";

type DealsPayload = { deals: DealMap; meta: RouteFactMap };

/**
 * Arama kutusu ile "… çıkışlı" başlığı aynı "Nereden" değerini paylaşır; kartların fiyatları da o yerden.
 * Fiyatlar sayfayı bekletmez: sunucu sayfayı hemen gönderir, `dealsWithMeta` sözü (Promise) hazır olunca kartlar dolar.
 */
export function HomeView({
  destinations,
  dealsWithMeta,
  routeLinks,
  live,
  defaults,
  defaultFrom: DEFAULT_FROM,
}: {
  destinations: PopularDestination[];
  /** `defaultFrom` çıkışlı fırsatlar ve uçuş bilgileri (sunucuda hesaplanır, akışla gelir) */
  dealsWithMeta: Promise<DealsPayload>;
  /** `defaultFrom` çıkışlı katalog rota bağlantıları */
  routeLinks: RouteLinkMap;
  live: boolean;
  defaults: { today: string };
  /** Ziyaretçinin ülkesine göre kalkış yeri; varış boş başlar (herkese aynı şehri önermeyelim) */
  defaultFrom: string;
}) {
  const locale = useLocale();
  const [from, setFrom] = useState<AirportValue>([{ code: DEFAULT_FROM, label: coreCityByCode(DEFAULT_FROM, locale) }]);
  const [to, setTo] = useState<AirportValue>([]);
  const [activeFco, setActiveFco] = useState<{ key: string; deal: Deal | null } | null>(null);
  const fromCodes = from.length ? from.map((p) => p.code) : [DEFAULT_FROM];
  const fromKey = fromCodes.join(",");
  const fromLabel = from.map((p) => p.label).join(", ") || coreCityByCode(DEFAULT_FROM, locale);
  const hubs = DEFAULT_FROM === "AMS" ? ["AMS", "EIN", "RTM", "DUS", "BRU"] : undefined;
  const onPickHub = hubs ? (code: string) => setFrom([{ code, label: coreCityByCode(code, locale) }]) : undefined;
  const flights = { fromLabel, fromCodes, destinations, live, hubs, onPickHub };

  return (
    <>
      <HomeHero
        from={from}
        to={to}
        onFrom={setFrom}
        onTo={setTo}
        defaults={defaults}
        afterHero={
          <Suspense fallback={<MobileDeal deal={null} from={fromCodes} />}>
            <MobileDealFrom
              dealsWithMeta={dealsWithMeta}
              from={fromCodes}
              fromKey={fromKey}
              defaultFrom={DEFAULT_FROM}
              activeFco={activeFco}
            />
          </Suspense>
        }
      />
      <Suspense fallback={<PopularFlights {...flights} deals={{}} meta={{}} routeLinks={routeLinks} loading />}>
        <LiveFlights
          {...flights}
          initial={dealsWithMeta}
          initialRouteLinks={routeLinks}
          defaultFrom={DEFAULT_FROM}
          onFcoChange={setActiveFco}
        />
      </Suspense>
    </>
  );
}

function MobileDealFrom({
  dealsWithMeta,
  from,
  fromKey,
  defaultFrom,
  activeFco,
}: {
  dealsWithMeta: Promise<DealsPayload>;
  from: string[];
  fromKey: string;
  defaultFrom: string;
  activeFco: { key: string; deal: Deal | null } | null;
}) {
  const initialFco = use(dealsWithMeta).deals.fco ?? null;
  // Kalkış şehri değiştiyse varsayılan şehrin (ör. AMS) fiyatını yeni kalkış linkine (ör. DUS) bağlama
  const deal = activeFco?.key === fromKey ? activeFco.deal : fromKey === defaultFrom ? initialFco : null;
  return <MobileDeal deal={deal} from={from} />;
}

/** Popüler uçuş kartları: sunucudan gelen fiyatlarla başlar, kalkış yeri değişince o yer için yeniden alınır. */
function LiveFlights({
  initial,
  initialRouteLinks,
  defaultFrom: DEFAULT_FROM,
  onFcoChange,
  ...props
}: Omit<ComponentProps<typeof PopularFlights>, "deals" | "meta" | "routeLinks" | "loading"> & {
  initial: Promise<DealsPayload>;
  initialRouteLinks: RouteLinkMap;
  defaultFrom: string;
  onFcoChange: (v: { key: string; deal: Deal | null }) => void;
}) {
  const first = use(initial);
  const key = props.fromCodes.join(",");
  const [loaded, setLoaded] = useState({
    key: DEFAULT_FROM,
    deals: first.deals,
    meta: first.meta,
    routeLinks: initialRouteLinks,
  });

  useEffect(() => {
    onFcoChange({ key: loaded.key, deal: loaded.deals.fco ?? null });
  }, [loaded.key, loaded.deals.fco, onFcoChange]);

  // Sunucunun süresi içinde bitmeyen kartlar tamamlanır, diğerleri paylaşılan önbelleğin güncel fiyatıyla eşitlenir.
  useEffect(() => {
    fetch(`/api/deals?from=${encodeURIComponent(DEFAULT_FROM)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res: { deals: DealMap; meta?: RouteFactMap; routeLinks?: RouteLinkMap } | null) => {
        if (res) {
          setLoaded((l) =>
            l.key === DEFAULT_FROM
              ? {
                  key: l.key,
                  deals: { ...l.deals, ...stripNulls(res.deals) },
                  meta: { ...l.meta, ...(res.meta ? stripNulls(res.meta) : {}) },
                  routeLinks: res.routeLinks ?? l.routeLinks,
                }
              : l,
          );
        }
      })
      .catch(() => {});
  }, [DEFAULT_FROM]);

  // Kalkış yeri değişince fırsatlar ve rota bilgileri o yer için yeniden alınır
  useEffect(() => {
    if (key === loaded.key) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/deals?from=${encodeURIComponent(key)}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : { deals: {}, meta: {}, routeLinks: {} }))
        .then((res: { deals: DealMap; meta?: RouteFactMap; routeLinks?: RouteLinkMap }) =>
          setLoaded({ key, deals: res.deals, meta: res.meta ?? {}, routeLinks: res.routeLinks ?? {} }),
        )
        .catch(() => {
          if (!ctrl.signal.aborted) setLoaded({ key, deals: {}, meta: {}, routeLinks: {} });
        });
    }, 300);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [key, loaded.key]);

  return (
    <PopularFlights
      {...props}
      deals={loaded.deals}
      meta={loaded.meta}
      routeLinks={loaded.routeLinks}
      loading={loaded.key !== key}
    />
  );
}

const stripNulls = <T,>(m: Record<string, T | null>): Record<string, T> =>
  Object.fromEntries(Object.entries(m).filter((e): e is [string, T] => e[1] != null));
