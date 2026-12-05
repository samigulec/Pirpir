import "server-only";

// Yazı tipi dosyasını yükler. Node sunucusunda (Vercel, yerel) diskten okunur;
// Cloudflare Workers'ta disk olmadığı için public/fonts/ altındaki statik kopya ASSETS bağından alınır.
const cache = new Map<string, Promise<ArrayBuffer | null>>();

async function fromDisk(file: string): Promise<ArrayBuffer | null> {
  try {
    const { readFile } = await import("node:fs/promises");
    const path = await import("node:path");
    const buf = await readFile(path.join(process.cwd(), "assets", "fonts", file));
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  } catch {
    return null;
  }
}

async function fromAssets(file: string): Promise<ArrayBuffer | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const assets = (env as { ASSETS?: { fetch: (u: string) => Promise<Response> } }).ASSETS;
    if (!assets) return null;
    const res = await assets.fetch(`https://assets.local/fonts/${file}`);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export function loadFontFile(file: string): Promise<ArrayBuffer | null> {
  let p = cache.get(file);
  if (!p) {
    p = fromDisk(file).then((b) => b ?? fromAssets(file));
    cache.set(file, p);
    p.then((b) => { if (!b) cache.delete(file); });
  }
  return p;
}

/** react-pdf için: yazı tipini data URL olarak verir (diske bağlı değil). */
export async function fontDataUrl(file: string): Promise<string | null> {
  const buf = await loadFontFile(file);
  if (!buf) return null;
  return `data:font/ttf;base64,${Buffer.from(buf).toString("base64")}`;
}
