// Çekirdek havalimanı listesi: öne çıkan şehirler, Türkçe/İngilizce/Hollandaca adları ve rota sayfası adresleri.
// Tarayıcıya gönderilebilecek kadar küçüktür. Dünyadaki tüm havalimanları sunucuda: ./airports.ts

export type Lang = "tr" | "en" | "nl" | "de" | "fr" | "es" | "it";
/** Şehir adının diğer dillerdeki yazılışı (Türkçe ad `city` alanında) */
export type CityI18n = Partial<Record<Exclude<Lang, "tr">, string>>;

export type Airport = {
  code: string;
  /** Türkçe şehir adı (çekirdek listede) ya da İngilizce şehir adı (dünya listesinde). */
  city: string;
  name: string;
  /** ISO 3166-1 alpha-2 ülke kodu */
  country: string;
  /** Rota sayfası adresinde kullanılan şehir adı (ör. "istanbul"). */
  slug: string;
  lat: number;
  lon: number;
  /** 3: büyük, 2: orta, 1: küçük havalimanı */
  size: 1 | 2 | 3;
  aliases?: string[];
  /** Türkçeden farklıysa İngilizce / Hollandaca / Almanca şehir adı. */
  i18n?: CityI18n;
};

export const coreAirports: Airport[] = [
  { code: "AMS", city: "Amsterdam", name: "Schiphol", country: "NL", slug: "amsterdam", lat: 52.31, lon: 4.76, size: 3 },
  { code: "EIN", city: "Eindhoven", name: "Eindhoven", country: "NL", slug: "eindhoven", lat: 51.45, lon: 5.37, size: 2 },
  { code: "RTM", city: "Rotterdam", name: "Rotterdam The Hague", country: "NL", slug: "rotterdam", lat: 51.96, lon: 4.44, size: 2, aliases: ["Lahey", "Den Haag"] },
  { code: "GRQ", city: "Groningen", name: "Groningen Eelde", country: "NL", slug: "groningen", lat: 53.12, lon: 6.58, size: 1 },
  { code: "MST", city: "Maastricht", name: "Maastricht Aachen", country: "NL", slug: "maastricht", lat: 50.92, lon: 5.78, size: 1 },
  { code: "BRU", city: "Brüksel", name: "Brussels Airport", country: "BE", slug: "brussel", lat: 50.9, lon: 4.48, size: 3, aliases: ["Brussels"], i18n: { en: "Brussels", nl: "Brussel", de: "Brüssel", fr: "Bruxelles", es: "Bruselas", it: "Bruxelles" } },
  { code: "CRL", city: "Charleroi", name: "Brussels South Charleroi", country: "BE", slug: "charleroi", lat: 50.46, lon: 4.45, size: 2 },
  { code: "DUS", city: "Düsseldorf", name: "Düsseldorf", country: "DE", slug: "dusseldorf", lat: 51.29, lon: 6.77, size: 2 },
  { code: "CGN", city: "Köln", name: "Köln/Bonn", country: "DE", slug: "keulen", lat: 50.87, lon: 7.14, size: 2, aliases: ["Cologne", "Bonn"], i18n: { en: "Cologne", nl: "Keulen", de: "Köln", fr: "Cologne", es: "Colonia", it: "Colonia" } },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt am Main", country: "DE", slug: "frankfurt", lat: 50.04, lon: 8.56, size: 3 },
  { code: "MUC", city: "Münih", name: "Franz Josef Strauss", country: "DE", slug: "munchen", lat: 48.35, lon: 11.79, size: 3, aliases: ["München", "Munich"], i18n: { en: "Munich", nl: "München", de: "München", fr: "Munich", es: "Múnich", it: "Monaco di Baviera" } },
  { code: "BER", city: "Berlin", name: "Berlin Brandenburg", country: "DE", slug: "berlin", lat: 52.37, lon: 13.5, size: 2 },
  { code: "IST", city: "İstanbul", name: "İstanbul Havalimanı", country: "TR", slug: "istanbul", lat: 41.26, lon: 28.74, size: 3, i18n: { en: "Istanbul", nl: "Istanbul", de: "Istanbul", fr: "Istanbul", es: "Estambul", it: "Istanbul" } },
  { code: "SAW", city: "İstanbul", name: "Sabiha Gökçen", country: "TR", slug: "istanbul", lat: 40.9, lon: 29.31, size: 3, i18n: { en: "Istanbul", nl: "Istanbul", de: "Istanbul", fr: "Istanbul", es: "Estambul", it: "Istanbul" } },
  { code: "ADB", city: "İzmir", name: "Adnan Menderes", country: "TR", slug: "izmir", lat: 38.29, lon: 27.16, size: 2, i18n: { en: "Izmir", nl: "Izmir", de: "Izmir", fr: "Izmir", es: "Esmirna", it: "Smirne" } },
  { code: "AYT", city: "Antalya", name: "Antalya", country: "TR", slug: "antalya", lat: 36.9, lon: 30.8, size: 2 },
  { code: "ESB", city: "Ankara", name: "Esenboğa", country: "TR", slug: "ankara", lat: 40.13, lon: 32.99, size: 2 },
  { code: "DLM", city: "Dalaman", name: "Dalaman", country: "TR", slug: "dalaman", lat: 36.71, lon: 28.79, size: 2, aliases: ["Fethiye", "Marmaris"] },
  { code: "BJV", city: "Bodrum", name: "Milas-Bodrum", country: "TR", slug: "bodrum", lat: 37.25, lon: 27.66, size: 2 },
  { code: "ASR", city: "Kayseri", name: "Erkilet", country: "TR", slug: "kayseri", lat: 38.77, lon: 35.5, size: 1, aliases: ["Kapadokya"] },
  { code: "GZT", city: "Gaziantep", name: "Gaziantep", country: "TR", slug: "gaziantep", lat: 36.95, lon: 37.48, size: 1 },
  { code: "TZX", city: "Trabzon", name: "Trabzon", country: "TR", slug: "trabzon", lat: 40.99, lon: 39.79, size: 1 },
  { code: "ADA", city: "Adana", name: "Şakirpaşa", country: "TR", slug: "adana", lat: 36.98, lon: 35.28, size: 1 },
  { code: "KYA", city: "Konya", name: "Konya", country: "TR", slug: "konya", lat: 37.98, lon: 32.56, size: 1 },
  { code: "SZF", city: "Samsun", name: "Çarşamba", country: "TR", slug: "samsun", lat: 41.25, lon: 36.57, size: 1 },
  { code: "DIY", city: "Diyarbakır", name: "Diyarbakır", country: "TR", slug: "diyarbakir", lat: 37.89, lon: 40.2, size: 1, i18n: { en: "Diyarbakir", nl: "Diyarbakir", de: "Diyarbakır", fr: "Diyarbakır", es: "Diyarbakır", it: "Diyarbakır" } },
  { code: "EZS", city: "Elazığ", name: "Elazığ", country: "TR", slug: "elazig", lat: 38.61, lon: 39.29, size: 1, i18n: { en: "Elazig", nl: "Elazig", de: "Elazığ", fr: "Elazığ", es: "Elazığ", it: "Elazığ" } },
  { code: "MLX", city: "Malatya", name: "Malatya", country: "TR", slug: "malatya", lat: 38.44, lon: 38.09, size: 1 },
  { code: "ERZ", city: "Erzurum", name: "Erzurum", country: "TR", slug: "erzurum", lat: 39.96, lon: 41.17, size: 1 },
  { code: "VAN", city: "Van", name: "Ferit Melen", country: "TR", slug: "van", lat: 38.47, lon: 43.33, size: 1 },
  { code: "HTY", city: "Hatay", name: "Hatay", country: "TR", slug: "hatay", lat: 36.36, lon: 36.28, size: 1, aliases: ["Antakya"] },
  { code: "DNZ", city: "Denizli", name: "Çardak", country: "TR", slug: "denizli", lat: 37.79, lon: 29.7, size: 1 },
  { code: "LHR", city: "Londra", name: "Heathrow", country: "GB", slug: "londen", lat: 51.47, lon: -0.45, size: 3, aliases: ["London"], i18n: { en: "London", nl: "Londen", de: "London", fr: "Londres", es: "Londres", it: "Londra" } },
  { code: "LGW", city: "Londra", name: "Gatwick", country: "GB", slug: "londen", lat: 51.15, lon: -0.18, size: 2, aliases: ["London"], i18n: { en: "London", nl: "Londen", de: "London", fr: "Londres", es: "Londres", it: "Londra" } },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "FR", slug: "paris", lat: 49.01, lon: 2.55, size: 3 },
  { code: "ORY", city: "Paris", name: "Orly", country: "FR", slug: "paris", lat: 48.73, lon: 2.36, size: 2 },
  { code: "FCO", city: "Roma", name: "Fiumicino", country: "IT", slug: "rome", lat: 41.8, lon: 12.25, size: 3, aliases: ["Rome"], i18n: { en: "Rome", nl: "Rome", de: "Rom", fr: "Rome", es: "Roma", it: "Roma" } },
  { code: "MXP", city: "Milano", name: "Malpensa", country: "IT", slug: "milaan", lat: 45.63, lon: 8.72, size: 2, aliases: ["Milan"], i18n: { en: "Milan", nl: "Milaan", de: "Mailand", fr: "Milan", es: "Milán", it: "Milano" } },
  { code: "BCN", city: "Barselona", name: "El Prat", country: "ES", slug: "barcelona", lat: 41.3, lon: 2.08, size: 3, aliases: ["Barcelona"], i18n: { en: "Barcelona", nl: "Barcelona", de: "Barcelona", fr: "Barcelone", es: "Barcelona", it: "Barcellona" } },
  { code: "MAD", city: "Madrid", name: "Barajas", country: "ES", slug: "madrid", lat: 40.47, lon: -3.56, size: 3 },
  { code: "LIS", city: "Lizbon", name: "Humberto Delgado", country: "PT", slug: "lissabon", lat: 38.77, lon: -9.13, size: 2, aliases: ["Lisbon", "Lisboa"], i18n: { en: "Lisbon", nl: "Lissabon", de: "Lissabon", fr: "Lisbonne", es: "Lisboa", it: "Lisbona" } },
  { code: "DXB", city: "Dubai", name: "Dubai International", country: "AE", slug: "dubai", lat: 25.25, lon: 55.36, size: 3 },
  { code: "NAV", city: "Kapadokya", name: "Nevşehir Kapadokya", country: "TR", slug: "cappadocie", lat: 38.77, lon: 34.53, size: 2, aliases: ["Nevşehir", "Cappadocia"], i18n: { en: "Cappadocia", nl: "Cappadocië", de: "Kappadokien", fr: "Cappadoce", es: "Capadocia", it: "Cappadocia" } },
  { code: "JFK", city: "New York", name: "John F. Kennedy", country: "US", slug: "new-york", lat: 40.64, lon: -73.78, size: 3 },
  { code: "EWR", city: "New York", name: "Newark Liberty", country: "US", slug: "new-york", lat: 40.69, lon: -74.17, size: 3 },
  { code: "ATH", city: "Atina", name: "Eleftherios Venizelos", country: "GR", slug: "athene", lat: 37.94, lon: 23.94, size: 2, aliases: ["Athens"], i18n: { en: "Athens", nl: "Athene", de: "Athen", fr: "Athènes", es: "Atenas", it: "Atene" } },
  { code: "VIE", city: "Viyana", name: "Schwechat", country: "AT", slug: "wenen", lat: 48.11, lon: 16.57, size: 3, aliases: ["Vienna", "Wien"], i18n: { en: "Vienna", nl: "Wenen", de: "Wien", fr: "Vienne", es: "Viena", it: "Vienna" } },
  { code: "PRG", city: "Prag", name: "Václav Havel", country: "CZ", slug: "praag", lat: 50.1, lon: 14.26, size: 2, aliases: ["Prague"], i18n: { en: "Prague", nl: "Praag", de: "Prag", fr: "Prague", es: "Praga", it: "Praga" } },
  { code: "CPH", city: "Kopenhag", name: "Kastrup", country: "DK", slug: "kopenhagen", lat: 55.62, lon: 12.65, size: 2, aliases: ["Copenhagen"], i18n: { en: "Copenhagen", nl: "Kopenhagen", de: "Kopenhagen", fr: "Copenhague", es: "Copenhague", it: "Copenaghen" } },
  { code: "ZRH", city: "Zürih", name: "Zürih", country: "CH", slug: "zurich", lat: 47.46, lon: 8.55, size: 3, aliases: ["Zurich"], i18n: { en: "Zurich", nl: "Zürich", de: "Zürich", fr: "Zurich", es: "Zúrich", it: "Zurigo" } },
  { code: "GVA", city: "Cenevre", name: "Cenevre", country: "CH", slug: "geneve", lat: 46.24, lon: 6.11, size: 2, aliases: ["Geneva", "Genève"], i18n: { en: "Geneva", nl: "Genève", de: "Genf", fr: "Genève", es: "Ginebra", it: "Ginevra" } },
  { code: "OSL", city: "Oslo", name: "Gardermoen", country: "NO", slug: "oslo", lat: 60.19, lon: 11.1, size: 3, i18n: { en: "Oslo", nl: "Oslo", de: "Oslo", fr: "Oslo", es: "Oslo", it: "Oslo" } },
  { code: "WAW", city: "Varşova", name: "Chopin", country: "PL", slug: "warschau", lat: 52.17, lon: 20.97, size: 3, aliases: ["Warsaw", "Warszawa"], i18n: { en: "Warsaw", nl: "Warschau", de: "Warschau", fr: "Varsovie", es: "Varsovia", it: "Varsavia" } },
  { code: "KRK", city: "Krakov", name: "Jan Pawel II", country: "PL", slug: "krakau", lat: 50.08, lon: 19.78, size: 2, aliases: ["Kraków", "Krakow", "Cracow"], i18n: { en: "Kraków", nl: "Krakau", de: "Krakau", fr: "Cracovie", es: "Cracovia", it: "Cracovia" } },
  { code: "DUB", city: "Dublin", name: "Dublin", country: "IE", slug: "dublin", lat: 53.43, lon: -6.26, size: 3, i18n: { en: "Dublin", nl: "Dublin", de: "Dublin", fr: "Dublin", es: "Dublín", it: "Dublino" } },
  // Hollanda yüksek hacimli tatil ve aile-ziyareti destinasyonları (Google Keyword Planner NL)
  { code: "CUR", city: "Curaçao", name: "Hato International", country: "CW", slug: "curacao", lat: 12.19, lon: -68.96, size: 3, aliases: ["Curacao", "Willemstad"], i18n: { en: "Curaçao", nl: "Curaçao", de: "Curaçao", fr: "Curaçao", es: "Curazao", it: "Curaçao" } },
  { code: "PMI", city: "Mallorca", name: "Palma de Mallorca", country: "ES", slug: "mallorca", lat: 39.55, lon: 2.74, size: 3, aliases: ["Palma de Mallorca", "Palma"], i18n: { en: "Mallorca", nl: "Mallorca", de: "Mallorca", fr: "Majorque", es: "Mallorca", it: "Maiorca" } },
  { code: "AGP", city: "Málaga", name: "Málaga-Costa del Sol", country: "ES", slug: "malaga", lat: 36.68, lon: -4.5, size: 3, aliases: ["Malaga", "Costa del Sol"], i18n: { en: "Málaga", nl: "Málaga", de: "Málaga", fr: "Malaga", es: "Málaga", it: "Malaga" } },
  { code: "ALC", city: "Alicante", name: "Alicante-Elche", country: "ES", slug: "alicante", lat: 38.28, lon: -0.56, size: 3, aliases: ["Costa Blanca", "Benidorm"] },
  { code: "VLC", city: "Valencia", name: "Valencia", country: "ES", slug: "valencia", lat: 39.49, lon: -0.48, size: 3, aliases: ["Valensiya"] },
  { code: "SVQ", city: "Sevilla", name: "Sevilla", country: "ES", slug: "sevilla", lat: 37.42, lon: -5.89, size: 2, aliases: ["Seville"], i18n: { en: "Seville", nl: "Sevilla", de: "Sevilla", fr: "Séville", es: "Sevilla", it: "Siviglia" } },
  { code: "IBZ", city: "Ibiza", name: "Ibiza", country: "ES", slug: "ibiza", lat: 38.87, lon: 1.37, size: 2, aliases: ["Eivissa"] },
  { code: "RAK", city: "Marakeş", name: "Marrakesh Menara", country: "MA", slug: "marrakech", lat: 31.6, lon: -8.04, size: 3, aliases: ["Marrakech", "Marrakesh"], i18n: { en: "Marrakech", nl: "Marrakech", de: "Marrakesch", fr: "Marrakech", es: "Marrakech", it: "Marrakech" } },
  { code: "NDR", city: "Nador", name: "Nador Al Aaroui", country: "MA", slug: "nador", lat: 34.99, lon: -3.03, size: 2, aliases: ["Al Aaroui"] },
  { code: "TNG", city: "Tanca", name: "Tanger Ibn Battuta", country: "MA", slug: "tanger", lat: 35.73, lon: -5.92, size: 2, aliases: ["Tanger", "Tangier"], i18n: { en: "Tangier", nl: "Tanger", de: "Tanger", fr: "Tanger", es: "Tánger", it: "Tangeri" } },
  { code: "CMN", city: "Kazablanka", name: "Mohammed V", country: "MA", slug: "casablanca", lat: 33.37, lon: -7.59, size: 3, aliases: ["Casablanca"], i18n: { en: "Casablanca", nl: "Casablanca", de: "Casablanca", fr: "Casablanca", es: "Casablanca", it: "Casablanca" } },
  { code: "GZP", city: "Alanya", name: "Gazipaşa-Alanya", country: "TR", slug: "alanya", lat: 36.3, lon: 32.3, size: 2, aliases: ["Gazipaşa", "Gazipasa"] },
];

/** Birden çok havalimanı olan şehirler: "Tüm havalimanları" seçeneği. Anahtarlar havalimanı kodlarıyla çakışmasın diye "city:" önekiyle kullanılır. */
export const METROS: Record<string, { airports: string[]; city: string; i18n?: CityI18n }> = {
  IST: { airports: ["IST", "SAW"], city: "İstanbul", i18n: { en: "Istanbul", nl: "Istanbul", de: "Istanbul", fr: "Istanbul", es: "Estambul", it: "Istanbul" } },
  LON: { airports: ["LHR", "LGW", "STN", "LTN", "LCY", "SEN"], city: "Londra", i18n: { en: "London", nl: "Londen", de: "London", fr: "Londres", es: "Londres", it: "Londra" } },
  PAR: { airports: ["CDG", "ORY", "BVA"], city: "Paris", i18n: { fr: "Paris", es: "París", it: "Parigi" } },
  ROM: { airports: ["FCO", "CIA"], city: "Roma", i18n: { en: "Rome", nl: "Rome", de: "Rom", fr: "Rome", es: "Roma", it: "Roma" } },
  MIL: { airports: ["MXP", "LIN", "BGY"], city: "Milano", i18n: { en: "Milan", nl: "Milaan", de: "Mailand", fr: "Milan", es: "Milán", it: "Milano" } },
  BRU: { airports: ["BRU", "CRL"], city: "Brüksel", i18n: { en: "Brussels", nl: "Brussel", de: "Brüssel", fr: "Bruxelles", es: "Bruselas", it: "Bruxelles" } },
  STO: { airports: ["ARN", "BMA", "NYO"], city: "Stockholm", i18n: { fr: "Stockholm", es: "Estocolmo", it: "Stoccolma" } },
  MOW: { airports: ["SVO", "DME", "VKO"], city: "Moskova", i18n: { en: "Moscow", nl: "Moskou", de: "Moskau", fr: "Moscou", es: "Moscú", it: "Mosca" } },
  NYC: { airports: ["JFK", "EWR", "LGA"], city: "New York", i18n: { fr: "New York", es: "Nueva York", it: "New York" } },
  CHI: { airports: ["ORD", "MDW"], city: "Chicago", i18n: { fr: "Chicago", es: "Chicago", it: "Chicago" } },
  WAS: { airports: ["IAD", "DCA", "BWI"], city: "Washington", i18n: { fr: "Washington", es: "Washington", it: "Washington" } },
  TYO: { airports: ["HND", "NRT"], city: "Tokyo", i18n: { fr: "Tokyo", es: "Tokio", it: "Tokyo" } },
  OSA: { airports: ["KIX", "ITM"], city: "Osaka", i18n: { fr: "Osaka", es: "Osaka", it: "Osaka" } },
  SEL: { airports: ["ICN", "GMP"], city: "Seul", i18n: { en: "Seoul", nl: "Seoel", de: "Seoul", fr: "Séoul", es: "Seúl", it: "Seul" } },
  BJS: { airports: ["PEK", "PKX"], city: "Pekin", i18n: { en: "Beijing", nl: "Peking", de: "Peking", fr: "Pékin", es: "Pekín", it: "Pechino" } },
  SHA: { airports: ["PVG", "SHA"], city: "Şanghay", i18n: { en: "Shanghai", nl: "Shanghai", de: "Shanghai", fr: "Shanghai", es: "Shanghái", it: "Shanghai" } },
  BKK: { airports: ["BKK", "DMK"], city: "Bangkok", i18n: { fr: "Bangkok", es: "Bangkok", it: "Bangkok" } },
  DXB: { airports: ["DXB", "DWC"], city: "Dubai", i18n: { fr: "Dubaï", es: "Dubái", it: "Dubai" } },
  SAO: { airports: ["GRU", "CGH", "VCP"], city: "São Paulo", i18n: { fr: "São Paulo", es: "São Paulo", it: "San Paolo" } },
  RIO: { airports: ["GIG", "SDU"], city: "Rio de Janeiro", i18n: { fr: "Rio de Janeiro", es: "Río de Janeiro", it: "Rio de Janeiro" } },
  BUE: { airports: ["EZE", "AEP"], city: "Buenos Aires", i18n: { fr: "Buenos Aires", es: "Buenos Aires", it: "Buenos Aires" } },
};

export const CITY_PREFIX = "city:";
export const isCityCode = (code: string) => code.startsWith(CITY_PREFIX);
export const metroOf = (code: string) => (isCityCode(code) ? METROS[code.slice(CITY_PREFIX.length)] : undefined);

/** "city:IST" → ["IST", "SAW"]; havalimanı kodu olduğu gibi. */
export const expandMetro = (code: string) => metroOf(code)?.airports ?? [code.toUpperCase()];

const coreByCode = new Map(coreAirports.map((a) => [a.code, a]));
export const findCoreAirport = (code: string) => coreByCode.get(code.toUpperCase());

export function cityName(a: Pick<Airport, "city" | "i18n">, lang: string = "tr"): string {
  // O dilde yazılışı yoksa İngilizcesi (Türkçe ad yabancı dilde garip durur: "Brüksel")
  if (lang === "tr") return a.city;
  return a.i18n?.[lang as Exclude<Lang, "tr">] || a.i18n?.en || a.city;
}

const regionNames = new Map<string, Intl.DisplayNames>();
/** ISO ülke kodu → ülke adı, sayfa dilinde (Türkiye / Turkey / Turkije). */
export function countryName(iso: string, lang: string = "tr"): string {
  if (!iso) return "";
  try {
    let dn = regionNames.get(lang);
    if (!dn) {
      dn = new Intl.DisplayNames([lang], { type: "region" });
      regionNames.set(lang, dn);
    }
    return dn.of(iso) ?? iso;
  } catch {
    return iso;
  }
}

/** Çekirdek listede ya da şehir grubunda (city:LON) yerel ad; yoksa yedek değer veya kod. */
export function coreCityByCode(code: string, lang: string = "tr", fallback?: string): string {
  const m = metroOf(code);
  if (m) return cityName(m, lang);
  const a = findCoreAirport(code);
  return a ? cityName(a, lang) : (fallback ?? code);
}

export type PlaceSuggestion = {
  /** Havalimanı kodu ya da "city:LON" */
  code: string;
  /** "nearby": bu yer ve çevresindeki havalimanları birlikte (Kiwi'deki "+ yakın havalimanları") */
  kind: "airport" | "city" | "nearby";
  /** Yalnızca "nearby": birlikte eklenecek yakın havalimanları */
  nearby?: { code: string; label: string; km: number }[];
  city: string;
  /** Havalimanı adı ya da şehirdeki havalimanı kodları */
  detail: string;
  country: string;
};
