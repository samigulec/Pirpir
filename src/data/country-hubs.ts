// Hollanda Google Keyword Planner verisine dayalı yüksek hacimli ülke/bölge SEO hub sayfaları
// (/bestemmingen/spanje, /bestemmingen/curacao, /bestemmingen/marokko, /bestemmingen/turkije).
import type { L } from "./mock/routes";

export type CountryHubSlug = "spanje" | "curacao" | "marokko" | "turkije";

export type CountryHubFaq = { q: L; a: L };

export type CountryHubSpec = {
  slug: CountryHubSlug;
  badge: L;
  metaTitle: L;
  metaDescription: L;
  h1: L;
  lead: L;
  airlines: string[];
  /**
   * "cities": seçili kalkış hub'ından (?from=AMS|EIN|RTM|DUS|BRU) o ülkedeki şehirlere kartlar.
   * "hubs": tek destinasyon (ör. Curaçao CUR) için 5 kalkış hub'ından (AMS, DUS, BRU, EIN, RTM) canlı karşılaştırma.
   */
  mode: "cities" | "hubs";
  destinations: string[];
  faqs: CountryHubFaq[];
};

const l = (nl: string, tr: string, en: string, de?: string, fr?: string, es?: string, it?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: fr ?? en,
  es: es ?? en,
  it: it ?? en,
});

export const COUNTRY_HUBS: CountryHubSpec[] = [
  {
    slug: "spanje",
    badge: l("Vliegtickets Spanje", "İspanya Uçak Biletleri", "Flights to Spain", "Flüge nach Spanien"),
    metaTitle: l(
      "Vliegtickets Spanje — Goedkoop vliegen naar Málaga, Alicante, Mallorca & Barcelona",
      "İspanya uçak biletleri — Hollanda'dan Málaga, Alicante, Mallorca ve Barselona",
      "Cheap flights to Spain — Compare Málaga, Alicante, Mallorca & Barcelona",
      "Günstige Flüge nach Spanien — Málaga, Alicante, Mallorca & Barcelona",
    ),
    metaDescription: l(
      "Vergelijk goedkope vliegtickets naar Spanje vanaf Amsterdam, Eindhoven, Rotterdam en Düsseldorf. Bekijk actuele prijzen voor Málaga, Alicante, Mallorca, Valencia, Ibiza en Sevilla.",
      "Hollanda'dan İspanya'ya (Málaga, Alicante, Mallorca, Valencia, Barselona, Ibiza, Sevilla) ucuz uçak biletlerini canlı fiyatlarla karşılaştır.",
      "Compare cheap flights to Spain from Amsterdam, Eindhoven, Rotterdam and Düsseldorf: Málaga, Alicante, Mallorca, Valencia, Ibiza and Seville.",
      "Vergleiche günstige Flugtickets nach Spanien: Málaga, Alicante, Mallorca, Valencia, Ibiza und Sevilla.",
    ),
    h1: l(
      "Goedkope vliegtickets naar Spanje vergelijken",
      "Hollanda'dan İspanya'ya ucuz uçak biletleri",
      "Compare cheap flights to Spain",
      "Günstige Flugtickets nach Spanien vergleichen",
    ),
    lead: l(
      "Van winterzon in Málaga en Alicante tot een stedentrip Valencia, Sevilla of Barcelona en zomervakantie op Mallorca of Ibiza: vergelijk live retourprijzen naar Spanje vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel.",
      "Kış güneşinde Málaga ve Alicante'den yaz tatilinde Mallorca ve Ibiza'ya: 5 kalkış havalimanından İspanya'nın en popüler 8 şehrine güncel gidiş-dönüş fiyatları.",
      "From winter sun in Málaga and Alicante to island breaks in Mallorca and Ibiza: compare live return fares to Spain across 5 departure airports.",
      "Von Wintersonne in Málaga und Alicante bis Mallorca und Ibiza: vergleiche aktuelle Hin- und Rückflugpreise nach Spanien.",
    ),
    airlines: ["Transavia", "Ryanair", "Vueling", "KLM", "easyJet", "Eurowings"],
    mode: "cities",
    destinations: ["AGP", "ALC", "PMI", "BCN", "VLC", "IBZ", "SVQ", "MAD"],
    faqs: [
      {
        q: l(
          "Vanaf welke luchthaven vlieg je het goedkoopst naar Spanje?",
          "İspanya'ya en ucuz hangi havalimanından uçulur?",
          "Which airport is cheapest for flights to Spain?",
        ),
        a: l(
          "Voor Málaga, Alicante, Valencia, Sevilla en Mallorca bieden Eindhoven (EIN) en Rotterdam (RTM) met Transavia en Ryanair vaak de laagste retourprijzen, vooral op doordeweekse dagen.",
          "Málaga, Alicante, Valencia, Sevilla ve Mallorca için Eindhoven (EIN) ve Rotterdam (RTM) çıkışlı Transavia ve Ryanair uçuşları genellikle en ucuzudur.",
          "For Málaga, Alicante, Valencia, Seville and Mallorca, Eindhoven (EIN) and Rotterdam (RTM) with Transavia and Ryanair often offer the lowest fares.",
        ),
      },
      {
        q: l(
          "Wanneer zijn vliegtickets naar Mallorca en Ibiza het voordeligst?",
          "Mallorca ve Ibiza biletleri hangi aylarda en ucuzdur?",
          "When are flights to Mallorca and Ibiza cheapest?",
        ),
        a: l(
          "In april, mei, begin juni en oktober liggen de prijzen naar Mallorca en Ibiza vaak 40–60% lager dan in juli en augustus, terwijl het weer nog heerlijk warm is.",
          "Nisan, Mayıs, Haziran başı ve Ekim'de Mallorca ve Ibiza biletleri Temmuz–Ağustos pikine göre %40–60 daha uygundur.",
          "April, May, early June and October are typically 40–60% cheaper than July–August while still offering warm weather.",
        ),
      },
      {
        q: l(
          "Hoe lang is het vliegen van Nederland naar Spanje?",
          "Hollanda'dan İspanya'ya uçuş kaç saat sürer?",
          "How long is the flight from the Netherlands to Spain?",
        ),
        a: l(
          "Barcelona en Mallorca liggen op ca. 2 uur 15 min vliegen; Alicante en Valencia op ~2 uur 30 min; Málaga en Sevilla op ~2 uur 55 min.",
          "Barselona ve Mallorca ~2 sa 15 dk, Alicante ve Valencia ~2 sa 30 dk, Málaga ve Sevilla ~2 sa 55 dk sürer.",
          "Barcelona and Mallorca take ~2h 15m, Alicante and Valencia ~2h 30m, and Málaga and Seville ~2h 55m direct.",
        ),
      },
    ],
  },
  {
    slug: "curacao",
    badge: l("Vliegtickets Curaçao", "Curaçao Uçak Biletleri", "Flights to Curaçao", "Flüge nach Curaçao"),
    metaTitle: l(
      "Vliegtickets Curaçao — Goedkoop vliegen & retourticket Curaçao vergelijken",
      "Curaçao uçak biletleri — Amsterdam, Düsseldorf ve Brüksel'den fiyat karşılaştır",
      "Cheap flights to Curaçao (CUR) — Compare return tickets from NL, DE & BE",
      "Günstige Flüge nach Curaçao (CUR) — Hin- und Rückflug vergleichen",
    ),
    metaDescription: l(
      "Goedkoop vliegen naar Curaçao (CUR)? Vergelijk actuele retourticket prijzen vanaf Amsterdam Schiphol, Düsseldorf en Brussel met KLM, TUI fly en Corendon.",
      "Curaçao (CUR) için en uygun gidiş-dönüş biletlerini Amsterdam Schiphol, Düsseldorf ve Brüksel çıkışlı olarak karşılaştır.",
      "Compare return ticket prices to Curaçao (CUR) from Amsterdam Schiphol, Düsseldorf and Brussels with KLM, TUI fly and Corendon.",
      "Vergleiche Hin- und Rückflüge nach Curaçao (CUR) ab Amsterdam, Düsseldorf und Brüssel.",
    ),
    h1: l(
      "Vliegtickets Curaçao — goedkoop vliegen naar Curaçao (CUR)",
      "Curaçao (CUR) ucuz uçak biletleri — 5 havalimanından karşılaştır",
      "Cheap flights to Curaçao (CUR)",
      "Günstige Flugtickets nach Curaçao (CUR)",
    ),
    lead: l(
      "Rechtstreeks vanaf Amsterdam Schiphol met KLM, TUI fly of Corendon in ca. 9,5 uur naar de zon — of bespaar flink door ook vertrek vanaf Düsseldorf en Brussel te vergelijken.",
      "Amsterdam Schiphol'den KLM, TUI fly ve Corendon ile ~9,5 saatte direkt Curaçao'ya uçabilir ya da tatil dönemlerinde Düsseldorf/Brüksel kalkışlarını kıyaslayıp tasarruf edebilirsin.",
      "Fly direct from Amsterdam Schiphol with KLM, TUI fly or Corendon in ~9.5 hours, or compare Düsseldorf and Brussels departures for extra savings.",
      "Direkt ab Amsterdam mit KLM, TUI fly oder Corendon in ca. 9,5 Stunden oder günstig über Düsseldorf und Brüssel.",
    ),
    airlines: ["KLM", "TUI fly", "Corendon Dutch Airlines", "Lufthansa", "Avianca"],
    mode: "hubs",
    destinations: ["CUR"],
    faqs: [
      {
        q: l(
          "Welke maatschappijen vliegen rechtstreeks van Amsterdam naar Curaçao?",
          "Amsterdam'dan Curaçao'ya hangi havayolları direkt uçuyor?",
          "Which airlines fly direct from Amsterdam to Curaçao?",
        ),
        a: l(
          "KLM, TUI fly en Corendon vliegen rechtstreeks van Amsterdam Schiphol (AMS) naar Curaçao International Airport (CUR) in ongeveer 9 tot 10 uur.",
          "KLM, TUI fly ve Corendon Amsterdam Schiphol'den (AMS) Curaçao'ya (CUR) yaklaşık 9–10 saatte direkt uçar.",
          "KLM, TUI fly and Corendon operate direct flights from Amsterdam Schiphol (AMS) to Curaçao (CUR) in roughly 9–10 hours.",
        ),
      },
      {
        q: l(
          "Wanneer vind je het goedkoopste retourticket naar Curaçao?",
          "Curaçao gidiş-dönüş bileti hangi aylarda en ucuzdur?",
          "When are return tickets to Curaçao cheapest?",
        ),
        a: l(
          "Mei, juni, september en november zijn meestal de goedkoopste maanden voor een retourticket Curaçao. In december (kerstvakantie) en juli–augustus liggen de tarieven het hoogst.",
          "Mayıs, Haziran, Eylül ve Kasım genelde en uygun aylardır; Aralık sonu (Noel tatili) ve Temmuz–Ağustos en pahalı dönemlerdir.",
          "May, June, September and November usually offer the lowest return fares; late December and July–August are peak season.",
        ),
      },
      {
        q: l(
          "Zit ruimbagage inbegrepen bij een vliegticket naar Curaçao?",
          "Curaçao uçak biletinde check-in bagajı dahil mi?",
          "Is checked baggage included on Curaçao flights?",
        ),
        a: l(
          "Bij de goedkoopste Light/Basic-tarieven van KLM, TUI en Corendon is vaak alleen handbagage inbegrepen. Controleer bij het kiezen van je ticket altijd het tarief inclusief 20–23 kg ruimbagage.",
          "En ucuz Light/Basic tarifelerde genelde sadece el bagajı dahildir; bilet seçerken 20–23 kg bagaj dahil toplam fiyatı mutlaka kontrol et.",
          "Lowest Light/Basic fares often include hand luggage only; always compare the total price with 20–23 kg checked baggage included.",
        ),
      },
    ],
  },
  {
    slug: "marokko",
    badge: l("Vliegtickets Marokko", "Fas Uçak Biletleri", "Flights to Morocco", "Flüge nach Marokko"),
    metaTitle: l(
      "Vliegtickets Marokko — Goedkope vluchten naar Marrakech, Nador, Tanger & Casablanca",
      "Fas uçak biletleri — Hollanda'dan Marakeş, Nador, Tanca ve Kazablanka",
      "Cheap flights to Morocco — Marrakech, Nador, Tangier & Casablanca",
      "Günstige Flüge nach Marokko — Marrakesch, Nador, Tanger & Casablanca",
    ),
    metaDescription: l(
      "Vergelijk goedkope vluchten en vliegtickets naar Marokko (Marrakech, Nador, Tanger en Casablanca) vanaf Amsterdam, Rotterdam, Eindhoven, Brussel en Düsseldorf.",
      "Amsterdam, Rotterdam, Eindhoven, Brüksel ve Düsseldorf çıkışlı Fas (Marakeş, Nador, Tanca, Kazablanka) ucuz uçak biletlerini karşılaştır.",
      "Compare cheap flights to Morocco (Marrakech, Nador, Tangier and Casablanca) from Amsterdam, Rotterdam, Eindhoven, Brussels and Düsseldorf.",
      "Vergleiche günstige Flüge nach Marokko (Marrakesch, Nador, Tanger, Casablanca) ab NL, BE und Düsseldorf.",
    ),
    h1: l(
      "Vliegtickets Marokko — vluchten naar Marrakech, Nador, Tanger & Casablanca",
      "Hollanda'dan Fas'a ucuz uçak biletleri",
      "Compare cheap flights to Morocco",
      "Günstige Flüge nach Marokko vergleichen",
    ),
    lead: l(
      "Of je nu familie bezoekt in Nador, Tanger of Casablanca of een stedentrip Marrakech plant: vergelijk direct alle vluchten vanaf Amsterdam, Rotterdam, Eindhoven, Brussel en Düsseldorf.",
      "İster Nador, Tanca ve Kazablanka'ya aile ziyareti ister Marakeş tatili: 5 havalimanından Fas'a güncel gidiş-dönüş fiyatları burada.",
      "Whether visiting family in Nador, Tangier or Casablanca or planning a Marrakech trip, compare live fares across 5 departure hubs.",
      "Ob Familienbesuch in Nador, Tanger und Casablanca oder Städtetrip nach Marrakesch: vergleiche Flüge ab 5 Flughäfen.",
    ),
    airlines: ["Transavia", "Royal Air Maroc", "Air Arabia Maroc", "TUI fly", "Ryanair", "easyJet"],
    mode: "cities",
    destinations: ["RAK", "NDR", "TNG", "CMN"],
    faqs: [
      {
        q: l(
          "Welke maatschappijen vliegen rechtstreeks van Nederland naar Marokko?",
          "Hollanda'dan Fas'a hangi havayolları direkt uçuyor?",
          "Which airlines fly direct from the Netherlands to Morocco?",
        ),
        a: l(
          "Transavia, Royal Air Maroc, Air Arabia Maroc, TUI fly, Ryanair en easyJet bieden rechtstreekse vluchten vanaf Amsterdam, Rotterdam, Eindhoven en Brussel naar Marrakech, Nador, Tanger en Casablanca.",
          "Transavia, Royal Air Maroc, Air Arabia Maroc, TUI fly, Ryanair ve easyJet; Amsterdam, Rotterdam, Eindhoven ve Brüksel'den direkt uçar.",
          "Transavia, Royal Air Maroc, Air Arabia Maroc, TUI fly, Ryanair and easyJet operate direct routes from NL and Belgium.",
        ),
      },
      {
        q: l(
          "Hoe bespaar je op zomervliegtickets naar Nador en Tanger?",
          "Yazın Nador ve Tanca biletlerinde nasıl tasarruf edilir?",
          "How can I save on summer flights to Nador and Tangier?",
        ),
        a: l(
          "Vergelijk altijd zowel Amsterdam en Rotterdam als Brussel (BRU/CRL) en Düsseldorf (DUS). Buiten het hoogseizoen (juni of september) liggen de retourprijzen vaak de helft lager.",
          "Amsterdam ve Rotterdam'a ek olarak mutlaka Brüksel (BRU) ve Düsseldorf'u (DUS) karşılaştır; Haziran ve Eylül fiyatları Temmuz–Ağustos'un yarısına kadar düşebilir.",
          "Always compare Amsterdam/Rotterdam with Brussels (BRU) and Düsseldorf (DUS); June and September are far cheaper than peak July–August.",
        ),
      },
      {
        q: l(
          "Hoe lang duurt een vlucht van Nederland naar Marokko?",
          "Hollanda'dan Fas'a uçuş kaç saat sürer?",
          "How long is a flight from the Netherlands to Morocco?",
        ),
        a: l(
          "Naar Nador en Tanger vlieg je in ca. 3 uur; naar Casablanca en Marrakech in ongeveer 3 uur 30 tot 3 uur 45 minuten.",
          "Nador ve Tanca'ya ~3 saat, Kazablanka ve Marakeş'e ~3 sa 30–45 dk sürer.",
          "Nador and Tangier take ~3 hours; Casablanca and Marrakech take around 3h 30m to 3h 45m direct.",
        ),
      },
    ],
  },
  {
    slug: "turkije",
    badge: l("Vliegtickets Turkije", "Türkiye Uçak Biletleri", "Flights to Turkey", "Flüge in die Türkei"),
    metaTitle: l(
      "Vliegtickets Turkije — Goedkoop vliegen naar Istanbul, Antalya, Dalaman & Izmir",
      "Hollanda'dan Türkiye'ye ucuz uçak biletleri — 15 şehir canlı fiyat karşılaştırma",
      "Cheap flights to Turkey — Istanbul, Antalya, Dalaman, Izmir & Bodrum",
      "Günstige Flüge in die Türkei — Istanbul, Antalya, Dalaman & Izmir",
    ),
    metaDescription: l(
      "Vergelijk goedkope vliegtickets naar Turkije vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel. Actuele prijzen voor Istanbul, Antalya, Dalaman Turkije, Izmir, Bodrum en Kayseri.",
      "Amsterdam, Eindhoven, Rotterdam, Düsseldorf ve Brüksel'den İstanbul, Antalya, Dalaman, İzmir, Bodrum, Ankara, Kayseri ve Trabzon'a ucuz uçak biletleri.",
      "Compare cheap flights to Turkey from Amsterdam, Eindhoven, Rotterdam, Düsseldorf and Brussels with live return fares.",
      "Vergleiche günstige Flüge in die Türkei ab Amsterdam, Eindhoven, Rotterdam, Düsseldorf und Brüssel.",
    ),
    h1: l(
      "Goedkope vliegtickets naar Turkije vergelijken",
      "Hollanda'dan Türkiye'ye ucuz uçak biletleri",
      "Compare cheap flights to Turkey",
      "Günstige Flüge in die Türkei vergleichen",
    ),
    lead: l(
      "Vergelijk live ticketprijzen naar 12+ Turkse luchthavens — van Istanbul, Antalya en Dalaman Turkije tot Izmir, Bodrum, Alanya, Ankara, Kayseri en Trabzon vanaf alle 5 nabijgelegen luchthavens.",
      "İstanbul, Antalya, Dalaman, İzmir, Bodrum, Alanya, Ankara, Kayseri, Trabzon ve Samsun'a 5 havalimanından güncel gidiş-dönüş fiyatları tek sayfada.",
      "Compare live return fares to 12+ Turkish airports — from Istanbul, Antalya and Dalaman to Izmir, Bodrum, Ankara, Kayseri and Trabzon.",
      "Vergleiche aktuelle Flugpreise zu über 12 türkischen Flughäfen ab Amsterdam, Düsseldorf, Eindhoven, Rotterdam und Brüssel.",
    ),
    airlines: ["Turkish Airlines", "Pegasus", "AJet", "SunExpress", "Corendon", "Transavia", "TUI fly"],
    mode: "cities",
    destinations: ["city:IST", "AYT", "DLM", "ADB", "BJV", "GZP", "ESB", "ASR", "TZX", "GZT", "KYA", "SZF"],
    faqs: [
      {
        q: l(
          "Wat zijn de goedkoopste luchthavens om naar Turkije te vliegen?",
          "Türkiye'ye en ucuz hangi havalimanından uçulur?",
          "Which departure airports are cheapest for flights to Turkey?",
        ),
        a: l(
          "Naast Amsterdam Schiphol zijn Düsseldorf (DUS), Eindhoven (EIN), Rotterdam (RTM) en Brussel (BRU) vaak tientallen tot honderden euro's goedkoper — vooral met Pegasus, SunExpress, Corendon en AJet.",
          "Amsterdam'ın yanı sıra Düsseldorf (DUS), Eindhoven (EIN), Rotterdam (RTM) ve Brüksel (BRU) sık sık çok daha ucuz direkt fırsatlar sunar.",
          "Alongside Amsterdam, Düsseldorf (DUS), Eindhoven (EIN), Rotterdam (RTM) and Brussels (BRU) often offer much lower fares with Pegasus, SunExpress and Corendon.",
        ),
      },
      {
        q: l(
          "Welke luchthaven kies ik voor Marmaris, Fethiye of Alanya?",
          "Marmaris, Fethiye veya Alanya için hangi havalimanı seçilmeli?",
          "Which airport should I pick for Marmaris, Fethiye or Alanya?",
        ),
        a: l(
          "Voor Marmaris, Fethiye en Ölüdeniz vlieg je op Dalaman Turkije (DLM). Voor Alanya is Gazipaşa-Alanya (GZP) het dichtstbij (~40 km) en Antalya (AYT) biedt de meeste directe vluchten het hele jaar door.",
          "Marmaris, Fethiye ve Ölüdeniz için Dalaman (DLM); Alanya için en yakın havalimanı Gazipaşa (GZP, ~40 km), yıl boyu en sık direkt uçuş ise Antalya'dır (AYT).",
          "Fly to Dalaman (DLM) for Marmaris, Fethiye and Ölüdeniz. For Alanya, Gazipaşa (GZP) is closest (~40 km) while Antalya (AYT) has the most year-round flights.",
        ),
      },
      {
        q: l(
          "Welke maanden zijn het goedkoopst voor vliegtickets naar Turkije?",
          "Türkiye uçak biletleri hangi aylarda en ucuzdur?",
          "Which months are cheapest for flights to Turkey?",
        ),
        a: l(
          "Januari, februari, maart en november zijn doorgaans het voordeligst voor Istanbul, Ankara en Anatolië; voor Antalya, Bodrum en Dalaman bieden mei en oktober de beste combinatie van zon en lage prijzen.",
          "İstanbul ve Anadolu şehirleri için Ocak–Mart ve Kasım en ucuz dönemlerdir; Antalya, Bodrum ve Dalaman'da Mayıs ve Ekim hem sıcak hem uygundur.",
          "January–March and November are cheapest for Istanbul and inland cities; May and October offer the best value for Antalya, Bodrum and Dalaman.",
        ),
      },
    ],
  },
];

const BY_SLUG = new Map<string, CountryHubSpec>(COUNTRY_HUBS.map((c) => [c.slug, c]));

export function countryHubBySlug(slug: string): CountryHubSpec | null {
  return BY_SLUG.get(slug.toLowerCase()) ?? null;
}

export function getAllCountryHubSlugs(): CountryHubSlug[] {
  return COUNTRY_HUBS.map((c) => c.slug);
}
