import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { scanDeals } from "@/lib/deal-scanner";
import { warmPopularHubs } from "@/lib/deals";
import { triggerGithubPriceSync } from "@/lib/github-sync";

// Vercel Cron her sabah 06:00 UTC'de çağırır (vercel.json). CRON_SECRET ile korunur.
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    revalidateTag("route-monthly", "max");
  } catch (err) {
    console.warn("revalidateTag atlandı:", err instanceof Error ? err.message : err);
  }
  const [summary, hubs, dispatch] = await Promise.all([
    scanDeals(),
    warmPopularHubs(),
    triggerGithubPriceSync(),
  ]);
  console.log("Fırsat taraması ve fiyat tazeleme tamamlandı:", JSON.stringify({ summary, hubs, dispatch }));
  return NextResponse.json({ ...summary, hubs, dispatch });
}
