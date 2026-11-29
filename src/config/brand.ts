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

/** Sitenin kanonik adresi (site haritası, paylaşım önizlemeleri): önce ortam değişkeni, yoksa ana alan adı. */
export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || `https://${brand.domain}`).replace(/\/$/, "");
