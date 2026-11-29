// Marka: tek yerden değiştirilir. Logo işareti ana karakter uçağıdır (src/components/Logo.tsx).
export const brand = {
  name: "vluchtdeal.nl",
  shortName: "vluchtdeal",
  tagline: "vluchtdeal.nl",
  /** Ana alan adı (eski flypirpir.nl Vercel'de buraya yönlendirilir) */
  domain: "vluchtdeal.nl",
} as const;

/** Metinlerdeki {brand} yer tutucusunu marka adıyla değiştirir (yasal metinler gibi çeviri dışı içerik için). */
export const withBrand = (s: string) => s.replaceAll("{brand}", brand.name);

/**
 * Sitenin kanonik adresi (site haritası, robots, canonical/hreflang, paylaşım önizlemeleri, e-posta bağlantıları).
 * Ortam değişkeni yalnızca ana alan adını (ya da www'sunu) gösteriyorsa kullanılır; eski bir alan adında kalmışsa
 * (ör. flypirpir.nl, alan adı geçişinden sonra) yok sayılır, yoksa Google ve paylaşım görselleri ölü adrese gider.
 */
export const siteUrl = () => {
  const fallback = `https://www.${brand.domain}`;
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (!env) return fallback;
  try {
    const host = new URL(env).hostname;
    return host === brand.domain || host === `www.${brand.domain}` ? env : fallback;
  } catch {
    return fallback;
  }
};
