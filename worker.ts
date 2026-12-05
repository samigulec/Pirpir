// Cloudflare giriş noktası: OpenNext'in Next.js işçisi + zamanlanmış görevler (eski Vercel Cron)
// @ts-ignore — derlemede .open-next/worker.js üretilir
import { default as handler } from "./.open-next/worker.js";

const CRON_PATHS: Record<string, string> = {
  "0 5 * * *": "/api/cron/price-alerts",
  "0 6 * * *": "/api/cron/deals",
};

export default {
  fetch: handler.fetch,

  async scheduled(controller: ScheduledController, env: { CRON_SECRET?: string; NEXT_PUBLIC_SITE_URL?: string }, ctx: ExecutionContext) {
    const path = CRON_PATHS[controller.cron];
    if (!path) return;
    const base = env.NEXT_PUBLIC_SITE_URL || "https://www.vluchtdeal.nl";
    const req = new Request(new URL(path, base), {
      headers: { authorization: `Bearer ${env.CRON_SECRET ?? ""}` },
    });
    ctx.waitUntil(
      handler.fetch(req, env, ctx).then(async (res: Response) => {
        console.log(`cron ${path}: ${res.status}`, (await res.text()).slice(0, 500));
      }),
    );
  },
} satisfies ExportedHandler<{ CRON_SECRET?: string; NEXT_PUBLIC_SITE_URL?: string }>;

// @ts-ignore
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
