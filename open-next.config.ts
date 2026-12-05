import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";

// Sayfa önbelleği (ISR / revalidateTag) Cloudflare KV'de tutulur — ücretsiz planda çalışır
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
});
