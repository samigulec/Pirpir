import { NextResponse, type NextRequest } from "next/server";
import { isKnownPlace } from "@/data/airports";
import { getDestinationDealsWithMeta, popularRouteLinks } from "@/lib/deals";

// Kalkış yeri değişince popüler uçuş kartlarının fiyatları ve rota bilgileri buradan yenilenir.
export async function GET(req: NextRequest) {
  const from = [...new Set((req.nextUrl.searchParams.get("from") ?? "").split(",").map((s) => s.trim()))]
    .filter((c) => c && isKnownPlace(c))
    .slice(0, 3);
  if (!from.length) return NextResponse.json({ error: "from" }, { status: 400 });
  const { deals, meta } = await getDestinationDealsWithMeta(from);
  const routeLinks = popularRouteLinks(from[0]);
  return NextResponse.json(
    { from, deals, meta, routeLinks },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } },
  );
}
