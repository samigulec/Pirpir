// Hollanda ve sınır bölgesi kalkış havalimanı SEO hub sayfaları (/vanaf/eindhoven, /vanaf/dusseldorf vb.).
// Google Keyword Planner NL verisine göre en düşük rekabetli, yüksek hacimli havalimanı aramalarına odaklıdır.
import type { L } from "./mock/routes";

export type AirportHubSlug = "eindhoven" | "dusseldorf" | "amsterdam" | "rotterdam" | "brussel";

export type AirportHubFaq = { q: L; a: L };

export type AirportHubSpec = {
  slug: AirportHubSlug;
  /** Travelpayouts / IATA kodu */
  code: string;
  /** Arama linklerinde kullanılan kod */
  searchCode: string;
  badge: L;
  metaTitle: L;
  metaDescription: L;
  h1: L;
  lead: L;
  airlines: string[];
  highlights: L[];
  destinations: string[];
  faqs: AirportHubFaq[];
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

export const AIRPORT_HUBS: AirportHubSpec[] = [
  {
    slug: "eindhoven",
    code: "EIN",
    searchCode: "EIN",
    badge: l("Eindhoven Airport (EIN)", "Eindhoven Havalimanı (EIN)", "Eindhoven Airport (EIN)", "Flughafen Eindhoven (EIN)"),
    metaTitle: l(
      "Eindhoven Airport vluchten — Goedkope vliegtickets & bestemmingen vanaf Eindhoven",
      "Eindhoven kalkışlı uçak biletleri — Direkt uçuşlar ve güncel fiyatlar",
      "Flights from Eindhoven Airport (EIN) — Cheap tickets & destinations",
      "Flüge ab Eindhoven Airport (EIN) — Günstige Flugtickets & Ziele",
    ),
    metaDescription: l(
      "Vergelijk alle goedkope Eindhoven Airport vluchten en bestemmingen vanaf Eindhoven (EIN). Bekijk actuele prijzen naar Spanje, Turkije, Italië en Marokko.",
      "Eindhoven Havalimanı (EIN) çıkışlı ucuz uçak biletlerini ve popüler rotaları karşılaştır; Málaga, Alicante, İstanbul, Antalya ve daha fazlası.",
      "Compare cheap flights and top destinations from Eindhoven Airport (EIN) to Spain, Turkey, Italy and Morocco with live prices.",
      "Vergleiche günstige Flüge und Ziele ab Eindhoven Airport (EIN) nach Spanien, Türkei, Italien und Marokko.",
    ),
    h1: l(
      "Eindhoven Airport vluchten — vliegtickets vanaf Eindhoven (EIN)",
      "Eindhoven Havalimanı (EIN) kalkışlı ucuz uçak biletleri",
      "Flights from Eindhoven Airport (EIN)",
      "Flüge ab Eindhoven Airport (EIN)",
    ),
    lead: l(
      "Eindhoven Airport is de tweede luchthaven van Nederland en ideaal voor goedkope rechtstreekse vluchten naar Spanje, Italië, Turkije, Portugal en Marokko. Vergelijk actuele retourprijzen en directe bestemmingen vanaf EIN.",
      "Hollanda'nın en büyük ikinci havalimanı Eindhoven (EIN); İspanya, Türkiye, İtalya ve Fas'a uygun fiyatlı direkt uçuşlarıyla öne çıkar. Güncel gidiş-dönüş fiyatları burada.",
      "Eindhoven Airport is the Netherlands' second-largest airport and a hub for low-cost direct flights across Europe, Turkey and Morocco.",
      "Eindhoven Airport ist der zweitgrößte Flughafen der Niederlande mit vielen günstigen Direktflügen in den Süden.",
    ),
    airlines: ["Transavia", "Ryanair", "Wizz Air", "TUI fly", "Pegasus", "SunExpress"],
    highlights: [
      l(
        "Korte looptijden en snelle security — meestal 1,5 tot 2 uur voor vertrek aanwezig zijn is voldoende.",
        "Küçük terminal ve hızlı güvenlik — kalkıştan 1,5–2 saat önce gelmek çoğu uçuşta yeterlidir.",
        "Compact terminal with fast security — arriving 1.5–2 hours before departure is usually enough.",
      ),
      l(
        "Directe buslijn 400 en 401 vanaf Eindhoven Centraal in ca. 20 minuten voor de terminal.",
        "Eindhoven Centraal tren garından 400 ve 401 numaralı otobüslerle ~20 dakikada kapıya ulaşım.",
        "Direct buses 400 & 401 from Eindhoven Centraal station reach the terminal in ~20 minutes.",
      ),
      l(
        "Populairste bestemmingen vanaf Eindhoven: Málaga, Alicante, Valencia, Mallorca, Barcelona, Istanbul en Antalya.",
        "Eindhoven'dan en popüler rotalar: Málaga, Alicante, Valencia, Mallorca, İstanbul, Antalya ve Roma.",
        "Top routes from Eindhoven: Málaga, Alicante, Valencia, Mallorca, Barcelona, Istanbul and Antalya.",
      ),
    ],
    destinations: ["AGP", "ALC", "VLC", "PMI", "BCN", "IBZ", "SVQ", "city:IST", "AYT", "city:ROM", "city:LON", "RAK"],
    faqs: [
      {
        q: l(
          "Welke bestemmingen vliegen rechtstreeks vanaf Eindhoven Airport?",
          "Eindhoven Havalimanı'ndan hangi şehirlere direkt uçuş var?",
          "Which destinations have direct flights from Eindhoven Airport?",
        ),
        a: l(
          "Vanaf Eindhoven (EIN) vlieg je direct naar ruim 75 bestemmingen, waaronder Málaga, Alicante, Valencia, Mallorca, Ibiza, Barcelona, Sevilla, Rome, Londen, Lissabon, Istanbul, Antalya, Izmir en Marrakech.",
          "Eindhoven (EIN) kalkışlı Málaga, Alicante, Valencia, Mallorca, Barselona, Roma, Londra, İstanbul, Antalya, İzmir ve Marakeş dahil 75'ten fazla direkt rota bulunur.",
          "Eindhoven (EIN) serves 75+ direct destinations including Málaga, Alicante, Valencia, Mallorca, Barcelona, Rome, London, Istanbul, Antalya and Marrakech.",
        ),
      },
      {
        q: l(
          "Welke maatschappijen vliegen vanaf Eindhoven Airport?",
          "Eindhoven'dan hangi havayolları uçuyor?",
          "Which airlines operate from Eindhoven Airport?",
        ),
        a: l(
          "De grootste maatschappijen op Eindhoven zijn Transavia, Ryanair en Wizz Air, aangevuld met TUI fly, Pegasus en SunExpress voor zon- en Turkije-routes.",
          "Eindhoven'daki ana taşıyıcılar Transavia, Ryanair ve Wizz Air'dir; Türkiye ve tatil hatlarında Pegasus, SunExpress ve TUI fly de sefer düzenler.",
          "Main carriers at Eindhoven are Transavia, Ryanair and Wizz Air, alongside TUI fly, Pegasus and SunExpress.",
        ),
      },
      {
        q: l(
          "Wanneer zijn vliegtickets vanaf Eindhoven het goedkoopst?",
          "Eindhoven çıkışlı biletler ne zaman en ucuz olur?",
          "When are flights from Eindhoven cheapest?",
        ),
        a: l(
          "Buiten de Nederlandse schoolvakanties — vooral op dinsdag en woensdag in januari, februari, maart en november — liggen de retourprijzen vanaf Eindhoven het laagst.",
          "Okul tatilleri dışında, özellikle Ocak–Mart ve Kasım aylarındaki Salı–Çarşamba uçuşları en düşük fiyatlıdır.",
          "Outside school holidays — especially Tuesdays and Wednesdays in January–March and November — fares from Eindhoven are lowest.",
        ),
      },
    ],
  },
  {
    slug: "dusseldorf",
    code: "DUS",
    searchCode: "DUS",
    badge: l("Düsseldorf Airport (DUS)", "Düsseldorf Havalimanı (DUS)", "Düsseldorf Airport (DUS)", "Flughafen Düsseldorf (DUS)"),
    metaTitle: l(
      "Düsseldorf Airport vluchten — Alle vluchten & goedkope vliegtickets vanaf Düsseldorf",
      "Düsseldorf (DUS) kalkışlı ucuz uçak biletleri — Türkiye ve Avrupa direkt uçuşları",
      "Flights from Düsseldorf Airport (DUS) — Compare cheap tickets",
      "Flüge ab Düsseldorf Airport (DUS) — Alle Flüge & günstige Tickets",
    ),
    metaDescription: l(
      "Vergelijk Düsseldorf Airport vluchten en alle goedkope vliegtickets vanaf Düsseldorf (DUS). Voor Nederlanders vaak veel goedkoper naar Turkije, Spanje en Curaçao.",
      "Düsseldorf Havalimanı (DUS) çıkışlı tüm ucuz uçak biletleri; Antalya, İstanbul, İzmir, Kayseri, Trabzon, Mallorca ve Curaçao canlı fiyatları.",
      "Compare flights from Düsseldorf Airport (DUS) — often much cheaper during Dutch school holidays for Turkey, Spain and Curaçao.",
      "Vergleiche alle günstigen Flüge ab Düsseldorf Airport (DUS) nach Türkei, Spanien und Europa.",
    ),
    h1: l(
      "Düsseldorf Airport vluchten — vliegtickets vanaf Düsseldorf (DUS)",
      "Düsseldorf Havalimanı (DUS) kalkışlı uçak biletleri",
      "Flights from Düsseldorf Airport (DUS)",
      "Flüge ab Düsseldorf Airport (DUS)",
    ),
    lead: l(
      "Net over de grens vanuit Limburg, Gelderland en Brabant biedt Düsseldorf Airport (DUS) honderden directe vluchten — en tijdens Nederlandse schoolvakanties vaak honderden euro's lagere ticketprijzen dan Schiphol.",
      "Hollanda sınırına çok yakın olan Düsseldorf (DUS), özellikle Hollanda okul tatillerinde Schiphol'e göre çok daha uygun fiyatlı direkt Türkiye ve Avrupa uçuşları sunar.",
      "Just across the Dutch border, Düsseldorf Airport (DUS) offers hundreds of direct routes and frequently lower fares during Dutch school holidays.",
      "Düsseldorf Airport (DUS) bietet hunderte Direktflüge nach Türkei, Spanien und weltweit zu günstigen Tarifen.",
    ),
    airlines: ["SunExpress", "Pegasus", "Corendon", "Turkish Airlines", "AJet", "Eurowings", "Condor", "TUI fly"],
    highlights: [
      l(
        "Duitse deelstaat Noordrijn-Westfalen heeft andere vakantiedata: ideaal om Nederlandse meivakantie- en zomerpieken te omzeilen.",
        "Almanya NRW eyaleti tatil tarihleri Hollanda'dan farklı olduğu için meivakantie ve yaz tatilinde ciddi fiyat avantajı sağlar.",
        "Different school holiday dates in North Rhine-Westphalia often mean big savings during Dutch school breaks.",
      ),
      l(
        "Enorm aanbod directe Turkije-vluchten naar Antalya, Istanbul, Izmir, Ankara, Kayseri, Trabzon, Bodrum en Dalaman.",
        "Antalya, İstanbul, İzmir, Ankara, Kayseri, Trabzon, Bodrum ve Dalaman'a yıl boyu yoğun direkt uçuşlar.",
        "Huge network of direct flights to Turkey (Antalya, Istanbul, Izmir, Ankara, Kayseri, Trabzon, Bodrum, Dalaman) plus Spain.",
      ),
      l(
        "Rechtstreekse ICE-trein vanaf Amsterdam, Utrecht en Arnhem naar Düsseldorf Flughafen (SkyTrain naar de terminal).",
        "Amsterdam, Utrecht ve Arnhem'den direkt ICE treniyle Düsseldorf Flughafen istasyonuna kolay ulaşım.",
        "Direct ICE trains from Amsterdam, Utrecht and Arnhem connect straight to Düsseldorf Airport station.",
      ),
    ],
    destinations: ["city:IST", "AYT", "ADB", "ESB", "ASR", "TZX", "BJV", "DLM", "PMI", "AGP", "ALC", "CUR"],
    faqs: [
      {
        q: l(
          "Waarom vliegen veel Nederlanders vanaf Düsseldorf Airport?",
          "Hollanda'dan neden bu kadar çok kişi Düsseldorf'tan uçuyor?",
          "Why do many Dutch travellers fly from Düsseldorf Airport?",
        ),
        a: l(
          "Düsseldorf ligt op 45–90 minuten rijden vanuit Oost- en Zuid-Nederland, heeft meer directe Turkije- en zonvluchten (o.a. SunExpress, Eurowings, Pegasus, Corendon) en is tijdens Nederlandse schoolvakanties vaak flink goedkoper.",
          "Doğu ve Güney Hollanda'dan 45–90 dk mesafededir; SunExpress, Pegasus, Corendon, Eurowings gibi çok sayıda direkt uçuş sunar ve Hollanda tatil haftalarında genellikle daha ucuzdur.",
          "It's 45–90 minutes from eastern/southern Netherlands, offers extensive direct Turkey & sun routes, and avoids Dutch holiday price spikes.",
        ),
      },
      {
        q: l(
          "Hoe kom ik met de trein op Düsseldorf Airport vanuit Nederland?",
          "Hollanda'dan trenle Düsseldorf Havalimanı'na nasıl gidilir?",
          "How do I reach Düsseldorf Airport by train from the Netherlands?",
        ),
        a: l(
          "Vanaf Amsterdam Centraal, Utrecht en Arnhem rijdt de ICE/RE19 richting Düsseldorf Flughafen. Vanaf het station brengt de SkyTrain je in 7 minuten naar alle terminals.",
          "Amsterdam, Utrecht ve Arnhem'den kalkan trenlerle Düsseldorf Flughafen istasyonuna inip SkyTrain ile 7 dakikada terminale geçebilirsin.",
          "Take the ICE or RE19 from Amsterdam, Utrecht or Arnhem to Düsseldorf Flughafen, then the 7-minute SkyTrain to the terminals.",
        ),
      },
      {
        q: l(
          "Welke Turkse steden worden direct vanaf Düsseldorf aangevlogen?",
          "Düsseldorf'tan Türkiye'nin hangi şehirlerine direkt uçuş var?",
          "Which Turkish cities have direct flights from Düsseldorf?",
        ),
        a: l(
          "Vanaf DUS gaan directe vluchten naar Istanbul, Antalya, Izmir, Ankara, Kayseri, Trabzon, Bodrum, Dalaman, Gaziantep, Samsun, Konya en Adana (deels seizoensgebonden).",
          "DUS'tan İstanbul, Antalya, İzmir, Ankara, Kayseri, Trabzon, Bodrum, Dalaman, Gaziantep, Samsun, Konya ve Adana'ya direkt seferler (bazıları sezonluk) yapılır.",
          "Direct flights operate from DUS to Istanbul, Antalya, Izmir, Ankara, Kayseri, Trabzon, Bodrum, Dalaman, Gaziantep, Samsun and Konya.",
        ),
      },
    ],
  },
  {
    slug: "amsterdam",
    code: "AMS",
    searchCode: "AMS",
    badge: l("Amsterdam Schiphol (AMS)", "Amsterdam Schiphol (AMS)", "Amsterdam Schiphol (AMS)", "Amsterdam Schiphol (AMS)"),
    metaTitle: l(
      "Vliegtickets vanaf Amsterdam Schiphol — Vergelijk goedkope vluchten (AMS)",
      "Amsterdam Schiphol (AMS) kalkışlı ucuz uçak biletleri",
      "Cheap flights from Amsterdam Schiphol (AMS) — Compare live fares",
      "Günstige Flüge ab Amsterdam Schiphol (AMS) vergleichen",
    ),
    metaDescription: l(
      "Vergelijk goedkope vliegtickets vanaf Amsterdam Schiphol (AMS) naar Turkije, Curaçao, Spanje, Marokko en heel Europa met actuele retourprijzen.",
      "Amsterdam Schiphol (AMS) çıkışlı Türkiye, Curaçao, İspanya, Fas ve Avrupa uçak biletlerini canlı fiyatlarla karşılaştır.",
      "Compare cheap flights from Amsterdam Schiphol (AMS) to Turkey, Curaçao, Spain, Morocco and Europe with live prices.",
      "Vergleiche günstige Flugtickets ab Amsterdam Schiphol (AMS) nach Türkei, Curaçao, Spanien und Europa.",
    ),
    h1: l(
      "Vliegtickets vanaf Amsterdam Schiphol (AMS)",
      "Amsterdam Schiphol (AMS) çıkışlı ucuz uçak biletleri",
      "Flights from Amsterdam Schiphol (AMS)",
      "Flüge ab Amsterdam Schiphol (AMS)",
    ),
    lead: l(
      "Schiphol biedt het grootste aanbod directe vluchten van Nederland — van citytrips naar Londen en Barcelona tot directe vluchten naar Istanbul, Antalya, Curaçao en Marrakech.",
      "Hollanda'nın en geniş direkt uçuş ağına sahip Schiphol (AMS) çıkışlı güncel gidiş-dönüş fırsatlarını tek ekranda karşılaştır.",
      "Schiphol offers the widest direct flight network in the Netherlands — from short European city breaks to Curaçao, Istanbul and Antalya.",
      "Schiphol bietet das größte Direktflugnetz der Niederlande — von Städtetrips bis Curaçao und in die Türkei.",
    ),
    airlines: ["KLM", "Transavia", "Corendon", "TUI fly", "Turkish Airlines", "Pegasus", "AJet", "SunExpress", "easyJet", "Vueling"],
    highlights: [
      l(
        "Directe treinen onder de terminal (Schiphol Airport station) vanuit heel Nederland, 24 uur per dag.",
        "Terminalin altındaki tren istasyonundan Hollanda'nın her yerine 7/24 direkt tren bağlantısı.",
        "24/7 direct train station directly underneath the terminal connecting the entire Netherlands.",
      ),
      l(
        "Enige Nederlandse luchthaven met rechtstreekse intercontinentale vluchten naar Curaçao, New York en Dubai.",
        "Curaçao, New York ve Dubai'ye direkt uzun mesafe uçuş sunan tek Hollanda havalimanı.",
        "Only Dutch airport with direct long-haul flights to Curaçao, New York and Dubai.",
      ),
      l(
        "Vergelijk Schiphol altijd even met Eindhoven, Rotterdam en Düsseldorf voor de laagste totaalprijs.",
        "En düşük toplam fiyat için Schiphol'ü mutlaka Eindhoven, Rotterdam ve Düsseldorf ile kıyasla.",
        "Always compare Schiphol with Eindhoven, Rotterdam and Düsseldorf to spot cheaper nearby departures.",
      ),
    ],
    destinations: ["city:IST", "AYT", "CUR", "ADB", "DLM", "BJV", "PMI", "AGP", "ALC", "BCN", "city:LON", "RAK"],
    faqs: [
      {
        q: l(
          "Hoe vroeg moet ik op Schiphol aanwezig zijn?",
          "Schiphol'de uçuş öncesi ne kadar erken olmalıyım?",
          "How early should I arrive at Amsterdam Schiphol?",
        ),
        a: l(
          "Voor Europese vluchten adviseren maatschappijen 2 uur voor vertrek; voor intercontinentale vluchten (zoals Curaçao of New York) en drukke vakantiedagen 3 uur.",
          "Avrupa uçuşlarında 2 saat, uzun mesafe (Curaçao, New York) ve yoğun tatil günlerinde 3 saat önce terminalde olmanız önerilir.",
          "Arrive 2 hours ahead for European flights and 3 hours for long-haul flights or peak holiday periods.",
        ),
      },
      {
        q: l(
          "Welke bestemmingen zijn vanaf Amsterdam het meest populair?",
          "Amsterdam'dan en çok aranan destinasyonlar hangileri?",
          "Which destinations are most popular from Amsterdam?",
        ),
        a: l(
          "Londen, Barcelona, Málaga, Alicante, Mallorca, Rome, Istanbul, Antalya, Curaçao en Marrakech behoren het hele jaar tot de meest gezochte routes vanaf AMS.",
          "İstanbul, Antalya, İzmir, Londra, Barselona, Málaga, Alicante, Mallorca, Curaçao ve Marakeş yıl boyu en çok aranan AMS rotalarıdır.",
          "London, Barcelona, Málaga, Alicante, Mallorca, Rome, Istanbul, Antalya, Curaçao and Marrakech are among the top AMS routes.",
        ),
      },
      {
        q: l(
          "Kan ik op Schiphol gratis een tijdslot voor security reserveren?",
          "Schiphol'de güvenlik geçişi için ücretsiz saat randevusu alınabilir mi?",
          "Can I book a free security timeslot at Schiphol?",
        ),
        a: l(
          "Ja, via schiphol.nl kun je vanaf 3 dagen voor vertrek kosteloos een tijdslot voor de veiligheidscontrole boeken.",
          "Evet, schiphol.nl üzerinden uçuştan 3 gün öncesinden itibaren ücretsiz güvenlik geçiş randevusu alabilirsin.",
          "Yes, you can reserve a free security timeslot on schiphol.nl starting 3 days before departure.",
        ),
      },
    ],
  },
  {
    slug: "rotterdam",
    code: "RTM",
    searchCode: "RTM",
    badge: l("Rotterdam Airport (RTM)", "Rotterdam Havalimanı (RTM)", "Rotterdam Airport (RTM)", "Flughafen Rotterdam (RTM)"),
    metaTitle: l(
      "Rotterdam Airport vluchten — Goedkope vliegtickets vanaf Rotterdam (RTM)",
      "Rotterdam Havalimanı (RTM) kalkışlı ucuz uçak biletleri",
      "Flights from Rotterdam The Hague Airport (RTM) — Cheap tickets",
      "Flüge ab Rotterdam Airport (RTM) — Günstige Flugtickets",
    ),
    metaDescription: l(
      "Vergelijk goedkope vliegtickets vanaf Rotterdam The Hague Airport (RTM) naar Spanje, Turkije, Marokko en Londen. Compact, snel en direct.",
      "Rotterdam The Hague Havalimanı (RTM) çıkışlı İspanya, Türkiye, Fas ve Avrupa uçak biletlerini canlı fiyatlarla karşılaştır.",
      "Compare cheap flights from Rotterdam The Hague Airport (RTM) to Spain, Turkey, Morocco and London.",
      "Vergleiche günstige Flüge ab Rotterdam Airport (RTM) nach Spanien, Türkei, Marokko und London.",
    ),
    h1: l(
      "Rotterdam Airport vluchten — vliegtickets vanaf Rotterdam (RTM)",
      "Rotterdam Havalimanı (RTM) çıkışlı uçak biletleri",
      "Flights from Rotterdam Airport (RTM)",
      "Flüge ab Rotterdam Airport (RTM)",
    ),
    lead: l(
      "Rotterdam The Hague Airport (RTM) is geliefd om het snelle instappen zonder lange wachtrijen — met directe vluchten naar Spanje, Turkije, Marokko, Portugal en Londen.",
      "Kuyruksuz hızlı geçişiyle sevilen Rotterdam (RTM); İstanbul, Antalya, İspanya ve Fas'a (Tanger, Nador, Kazablanka) direkt seferleriyle öne çıkar.",
      "Rotterdam The Hague Airport (RTM) offers fast boarding without big-airport queues, with direct flights to Spain, Turkey, Morocco and London.",
      "Rotterdam Airport (RTM) bietet kurzes Boarding ohne lange Warteschlangen mit Direktflügen nach Spanien, Türkei und Marokko.",
    ),
    airlines: ["Transavia", "Pegasus", "TUI fly", "Corendon", "British Airways", "Royal Air Maroc"],
    highlights: [
      l(
        "Sterk aanbod zonvluchten naar Spanje (Málaga, Alicante, Barcelona, Valencia, Ibiza, Mallorca) met Transavia.",
        "Transavia ile İspanya'ya (Málaga, Alicante, Barselona, Valencia, Ibiza, Mallorca) güçlü direkt uçuş ağı.",
        "Strong leisure network to Spain (Málaga, Alicante, Barcelona, Valencia, Ibiza, Mallorca) with Transavia.",
      ),
      l(
        "Directe Turkije- en Marokko-vluchten waaronder Istanbul (Pegasus), Antalya, Kayseri, Tanger en Casablanca.",
        "İstanbul (Pegasus), Antalya, Kayseri, Tanger ve Kazablanka'ya popüler direkt uçuşlar.",
        "Popular direct routes to Istanbul (Pegasus), Antalya, Kayseri, Tangier and Casablanca.",
      ),
      l(
        "Met metro E en bus 33 in ca. 25 minuten vanaf Rotterdam Centraal bij de vertrekhal.",
        "Rotterdam Centraal'dan metro E + 33 otobüsüyle ~25 dakikada terminale ulaşım.",
        "About 25 minutes from Rotterdam Centraal via Metro E and Bus 33.",
      ),
    ],
    destinations: ["AGP", "ALC", "BCN", "PMI", "VLC", "IBZ", "city:IST", "AYT", "CMN", "TNG", "city:ROM", "LIS"],
    faqs: [
      {
        q: l(
          "Welke maatschappijen vliegen vanaf Rotterdam Airport?",
          "Rotterdam Havalimanı'ndan hangi havayolları uçuyor?",
          "Which airlines fly from Rotterdam Airport?",
        ),
        a: l(
          "Transavia is de grootste maatschappij op Rotterdam, naast Pegasus, TUI fly, Corendon, British Airways en Royal Air Maroc.",
          "Rotterdam'daki ana taşıyıcı Transavia'dır; yanında Pegasus, TUI fly, Corendon, British Airways ve Royal Air Maroc uçar.",
          "Transavia is the main carrier at Rotterdam, alongside Pegasus, TUI fly, Corendon, British Airways and Royal Air Maroc.",
        ),
      },
      {
        q: l(
          "Vliegt er een rechtstreekse vlucht van Rotterdam naar Spanje?",
          "Rotterdam'dan İspanya'ya direkt uçuş var mı?",
          "Are there direct flights from Rotterdam to Spain?",
        ),
        a: l(
          "Ja, vanaf Rotterdam vlieg je direct naar onder andere Málaga, Alicante, Barcelona, Valencia, Mallorca, Ibiza en Sevilla.",
          "Evet; Rotterdam'dan Málaga, Alicante, Barselona, Valencia, Mallorca, Ibiza ve Sevilla'ya direkt uçuşlar vardır.",
          "Yes, direct flights operate from Rotterdam to Málaga, Alicante, Barcelona, Valencia, Mallorca, Ibiza and Seville.",
        ),
      },
      {
        q: l(
          "Zijn vluchten vanaf Rotterdam naar Istanbul en Marokko direct?",
          "Rotterdam'dan İstanbul ve Fas'a direkt uçuş var mı?",
          "Are flights from Rotterdam to Istanbul and Morocco direct?",
        ),
        a: l(
          "Ja, Pegasus vliegt rechtstreeks van Rotterdam naar Istanbul (SAW), en Transavia/Royal Air Maroc bieden directe vluchten naar onder meer Tanger en Casablanca.",
          "Evet; Pegasus Rotterdam'dan İstanbul'a (SAW) direkt uçar, Transavia ve Royal Air Maroc da Fas şehirlerine direkt sefer düzenler.",
          "Yes, Pegasus flies direct to Istanbul (SAW), and direct flights operate to Tangier, Casablanca and Nador.",
        ),
      },
    ],
  },
  {
    slug: "brussel",
    code: "BRU",
    searchCode: "city:BRU",
    badge: l("Brussels Airport (BRU)", "Brüksel Havalimanı (BRU)", "Brussels Airport (BRU)", "Flughafen Brüssel (BRU)"),
    metaTitle: l(
      "Vliegtickets vanaf Brussel — Goedkope vluchten vanaf Brussels Airport (BRU)",
      "Brüksel (BRU) kalkışlı ucuz uçak biletleri — Türkiye, Fas ve Avrupa",
      "Cheap flights from Brussels Airport (BRU) — Compare live fares",
      "Günstige Flüge ab Brüssel (BRU) vergleichen",
    ),
    metaDescription: l(
      "Vergelijk goedkope vliegtickets vanaf Brussel (BRU / CRL) naar Turkije, Marokko, Spanje en Curaçao. Handig alternatief voor Zuid-Nederland.",
      "Brüksel (BRU) kalkışlı Türkiye, Fas, İspanya ve Curaçao ucuz uçak biletleri; Güney Hollanda için güçlü alternatif.",
      "Compare cheap flights from Brussels (BRU / CRL) to Turkey, Morocco, Spain and Curaçao — a smart option for southern Netherlands.",
      "Vergleiche günstige Flüge ab Brüssel (BRU) nach Türkei, Marokko, Spanien und Curaçao.",
    ),
    h1: l(
      "Vliegtickets vanaf Brussel (BRU)",
      "Brüksel (BRU) kalkışlı ucuz uçak biletleri",
      "Flights from Brussels (BRU)",
      "Flüge ab Brüssel (BRU)",
    ),
    lead: l(
      "Voor reizigers uit Noord-Brabant, Zeeland en Limburg is Brussel (Zaventem & Charleroi) vaak een voordelig alternatief voor vluchten naar Turkije, Marokko, Spanje en lange afstanden.",
      "Güney Hollanda (Brabant, Limburg, Zeeland) için Brüksel, Türkiye, Fas ve İspanya uçuşlarında sık sık daha düşük bilet fiyatları sunar.",
      "For travellers from southern Netherlands, Brussels (BRU & CRL) is often a cheaper gateway to Turkey, Morocco, Spain and long-haul destinations.",
      "Für Reisende aus den südlichen Niederlanden ist Brüssel oft eine günstige Alternative für Flüge nach Türkei, Marokko und Spanien.",
    ),
    airlines: ["Brussels Airlines", "TUI fly Belgium", "Turkish Airlines", "Pegasus", "SunExpress", "Ryanair", "Air Arabia Maroc", "Royal Air Maroc"],
    highlights: [
      l(
        "Sterk in rechtstreekse vluchten naar Marokko (Nador, Tanger, Casablanca, Marrakech) en Turkije (Istanbul, Antalya, Izmir, Kayseri, Ankara).",
        "Fas (Nador, Tanger, Kazablanka, Marakeş) ve Türkiye (İstanbul, Antalya, İzmir, Kayseri, Ankara) direkt seferlerinde çok güçlü.",
        "Strong direct network to Morocco (Nador, Tangier, Casablanca, Marrakech) and Turkey (Istanbul, Antalya, Izmir, Kayseri).",
      ),
      l(
        "Belgische schoolvakanties wijken vaak af van Nederland — daardoor lagere tarieven in mei- en herfstvakantie.",
        "Belçika okul tatilleri Hollanda'dan farklı dönemlerde olduğu için tatil haftalarında fiyat avantajı sağlar.",
        "Different Belgian school holiday dates often unlock cheaper fares during Dutch school breaks.",
      ),
      l(
        "Intercity Brussel vanaf Rotterdam en Breda brengt je rechtstreeks tot onder de luchthaven (Brussels Airport-Zaventem).",
        "Rotterdam ve Breda'dan Intercity treniyle doğrudan Brussels Airport-Zaventem terminalinin altına ulaşım.",
        "Direct Intercity trains from Rotterdam and Breda arrive right beneath Brussels Airport-Zaventem.",
      ),
    ],
    destinations: ["city:IST", "AYT", "ADB", "ESB", "NDR", "TNG", "CMN", "RAK", "AGP", "ALC", "PMI", "CUR"],
    faqs: [
      {
        q: l(
          "Is vliegen vanaf Brussel goedkoper dan vanaf Schiphol?",
          "Brüksel'den uçmak Schiphol'den daha mı ucuz?",
          "Is flying from Brussels cheaper than Amsterdam Schiphol?",
        ),
        a: l(
          "Vooral tijdens Nederlandse schoolvakanties en op routes naar Marokko, Turkije en Spanje liggen de ticketprijzen vanaf Brussel regelmatig lager dan vanaf Amsterdam.",
          "Özellikle Hollanda okul tatillerinde ve Fas, Türkiye, İspanya rotalarında Brüksel fiyatları Schiphol'ün altında kalabilir.",
          "Especially during Dutch school holidays and on Morocco, Turkey and Spain routes, Brussels fares are often noticeably cheaper.",
        ),
      },
      {
        q: l(
          "Wat is het verschil tussen Brussel Zaventem (BRU) en Charleroi (CRL)?",
          "Brüksel Zaventem (BRU) ile Charleroi (CRL) arasındaki fark nedir?",
          "What is the difference between Brussels Zaventem (BRU) and Charleroi (CRL)?",
        ),
        a: l(
          "Zaventem (BRU) ligt vlak bij Brussel met een eigen treinstation onder de terminal; Charleroi (CRL) ligt ~55 km zuidelijker en is de thuisbasis van budgetvluchten zoals Ryanair en Wizz Air.",
          "Zaventem (BRU) merkeze yakın ana havalimanıdır ve içinde tren istasyonu bulunur; Charleroi (CRL) ~55 km güneyde olup Ryanair/Wizz Air uçuşlarının merkezidir.",
          "Zaventem (BRU) is the main airport with an on-site train station; Charleroi (CRL) is ~55 km south and serves budget carriers like Ryanair.",
        ),
      },
      {
        q: l(
          "Welke maatschappijen vliegen direct vanaf Brussel naar Marokko en Turkije?",
          "Brüksel'den Fas ve Türkiye'ye hangi havayolları direkt uçuyor?",
          "Which airlines fly direct from Brussels to Morocco and Turkey?",
        ),
        a: l(
          "Onder andere TUI fly Belgium, Royal Air Maroc, Air Arabia Maroc, Turkish Airlines, Pegasus, SunExpress en Corendon bieden directe vluchten vanaf Brussel.",
          "TUI fly Belgium, Royal Air Maroc, Air Arabia Maroc, Turkish Airlines, Pegasus, SunExpress ve Corendon direkt seferler düzenler.",
          "TUI fly Belgium, Royal Air Maroc, Air Arabia Maroc, Turkish Airlines, Pegasus, SunExpress and Corendon operate direct routes.",
        ),
      },
    ],
  },
];

const BY_SLUG = new Map<string, AirportHubSpec>(AIRPORT_HUBS.map((h) => [h.slug, h]));

export function airportHubBySlug(slug: string): AirportHubSpec | null {
  return BY_SLUG.get(slug.toLowerCase()) ?? null;
}

export function getAllAirportHubSlugs(): AirportHubSlug[] {
  return AIRPORT_HUBS.map((h) => h.slug);
}
