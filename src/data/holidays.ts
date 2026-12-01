// Hollanda okul tatilleri ve sezonluk uçuş fırsat sayfaları (/vakanties/[sezon], 7 dil).
// Tarihler Hollanda hükümeti (Rijksoverheid) 2027 okul tatili takvimine dayanır; fiyatlar uydurulmaz,
// yalnızca paylaşılan 12 aylık Travelpayouts önbelleğinden (seenAt ≤ 14 gün) okunur.
import type { L } from "./mock/routes";

export type HolidaySlug = "meivakantie" | "zomervakantie" | "herfstvakantie" | "kerstvakantie" | "bayram";

export type HolidayPageSpec = {
  slug: HolidaySlug;
  /** Sayfa açılışında hedeflenen takvim ayları (MM, 01..12) */
  months: string[];
  /** Varsayılan örnek gidiş–dönüş arama tarihleri (YYYY-MM-DD) */
  defaultDepart: string;
  defaultReturn: string;
  heroBg: string;
  badge: L;
  title: L;
  metaTitle: L;
  metaDescription: L;
  intro: L;
  /** Hollanda resmi bölge tarihleri (Noord / Midden / Zuid) */
  regions: { region: L; dates: L }[];
  destinations: string[];
  faqs: { q: L; a: L }[];
};

export const HOLIDAYS: HolidayPageSpec[] = [
  {
    slug: "meivakantie",
    months: ["04", "05"],
    defaultDepart: "2027-04-24",
    defaultReturn: "2027-05-02",
    heroBg: "#EAF3FF",
    badge: {
      tr: "İlkbahar tatili · 2027",
      en: "Spring break · 2027",
      nl: "Meivakantie · 2027",
      de: "Maiferien · 2027",
      fr: "Vacances de mai · 2027",
      es: "Vacaciones de mayo · 2027",
      it: "Vacanze di maggio · 2027",
    },
    title: {
      tr: "Mayıs tatilinde Türkiye ve Avrupa'ya ucuz uçuşlar",
      en: "Cheap flights for the Dutch May holiday (Meivakantie 2027)",
      nl: "Goedkope vluchten in de meivakantie 2027",
      de: "Günstige Flüge in den Maiferien 2027 ab den Niederlanden",
      fr: "Vols pas chers pour les vacances de mai 2027",
      es: "Vuelos baratos en las vacaciones de mayo 2027",
      it: "Voli economici per le vacanze di maggio 2027",
    },
    metaTitle: {
      tr: "Mayıs Tatili 2027 Uçak Biletleri (Hollanda çıkışlı)",
      en: "May Holiday 2027 Flight Deals from the Netherlands",
      nl: "Meivakantie 2027 vliegtickets — Vergelijk vluchtdeals",
      de: "Maiferien 2027 Flugdeals ab den Niederlanden",
      fr: "Vols vacances de mai 2027 depuis les Pays-Bas",
      es: "Vuelos vacaciones de mayo 2027 desde Países Bajos",
      it: "Voli vacanze di maggio 2027 dai Paesi Bassi",
    },
    metaDescription: {
      tr: "2027 Hollanda Mayıs tatilinde Amsterdam, Eindhoven, Rotterdam ve Düsseldorf çıkışlı Türkiye ve Avrupa uçuşlarını karşılaştır.",
      en: "Compare 2027 May holiday flights from Amsterdam, Eindhoven, Rotterdam and Düsseldorf to Turkey and Europe.",
      nl: "Vergelijk live vliegtickets voor de meivakantie 2027 vanaf Amsterdam, Eindhoven, Rotterdam en Düsseldorf naar Turkije en Europa.",
      de: "Vergleiche Flüge in den Maiferien 2027 ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf in die Türkei und nach Europa.",
      fr: "Compare les vols des vacances de mai 2027 au départ d'Amsterdam, Eindhoven, Rotterdam et Düsseldorf.",
      es: "Compara vuelos para las vacaciones de mayo 2027 desde Ámsterdam, Eindhoven, Róterdam y Düsseldorf.",
      it: "Confronta i voli per le vacanze di maggio 2027 da Amsterdam, Eindhoven, Rotterdam e Düsseldorf.",
    },
    intro: {
      tr: "Mayıs tatili, Antalya, İzmir, İstanbul ve Dalaman'ın hem güneşli hem de yaz kalabalığından uzak olduğu en keyifli dönem. Amsterdam, Eindhoven, Rotterdam ve Düsseldorf çıkışlı fiyatları tek ekranda karşılaştır.",
      en: "Meivakantie is the sweet spot: Antalya, Izmir, Istanbul and Dalaman are already warm without peak summer crowds. Compare Amsterdam, Eindhoven, Rotterdam and Düsseldorf departures side by side.",
      nl: "De meivakantie is ideaal: in Antalya, Izmir, Istanbul en Dalaman is het al zonnig zonder de zomerdrukte. Vergelijk vertrek vanaf Schiphol, Eindhoven, Rotterdam en Düsseldorf.",
      de: "In den Maiferien sind Antalya, Izmir, Istanbul und Dalaman bereits angenehm warm ohne Hochsaison-Trubel. Vergleiche Abflüge ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf.",
      fr: "Les vacances de mai offrent du soleil à Antalya, Izmir, Istanbul et Dalaman avant la foule estivale. Compare les départs d'Amsterdam, Eindhoven, Rotterdam et Düsseldorf.",
      es: "En mayo Antalya, Esmirna, Estambul y Dalaman ya tienen sol sin las multitudes del verano. Compara salidas desde Ámsterdam, Eindhoven, Róterdam y Düsseldorf.",
      it: "A maggio Antalya, Smirne, Istanbul e Dalaman sono già soleggiate ma tranquille. Confronta partenze da Amsterdam, Eindhoven, Rotterdam e Düsseldorf.",
    },
    regions: [
      {
        region: { tr: "Tüm Hollanda (Kuzey, Orta, Güney)", en: "All Dutch regions (North, Central, South)", nl: "Heel Nederland (Noord, Midden, Zuid)", de: "Alle Regionen (Nord, Mitte, Süd)", fr: "Toutes les régions (Nord, Centre, Sud)", es: "Todas las regiones (Norte, Centro, Sur)", it: "Tutte le regioni (Nord, Centro, Sud)" },
        dates: { tr: "1 Mayıs – 9 Mayıs 2027 (çoğu okulda 24 Nisan'dan itibaren)", en: "1 May – 9 May 2027 (many schools start 24 April)", nl: "1 mei – 9 mei 2027 (veel scholen al vanaf 24 april)", de: "1. Mai – 9. Mai 2027 (viele Schulen ab 24. April)", fr: "1er – 9 mai 2027 (beaucoup d'écoles dès le 24 avril)", es: "1 – 9 de mayo 2027 (muchos colegios desde el 24 de abril)", it: "1 – 9 maggio 2027 (molte scuole dal 24 aprile)" },
      },
    ],
    destinations: ["city:IST", "AYT", "ADB", "DLM", "BJV", "ESB", "BCN", "LIS", "city:ROM"],
    faqs: [
      {
        q: { tr: "Mayıs tatili biletleri ne zaman alınmalı?", en: "When should I book May holiday flights?", nl: "Wanneer kun je het beste boeken voor de meivakantie?", de: "Wann sollte man Flüge für die Maiferien buchen?", fr: "Quand réserver pour les vacances de mai ?", es: "¿Cuándo reservar para las vacaciones de mayo?", it: "Quando prenotare per le vacanze di maggio?" },
        a: { tr: "Hollanda'da tüm bölgeler aynı hafta tatile girdiği için talep hızlı yükselir; genelde 2–4 ay öncesinden bakmak ve Eindhoven/Düsseldorf alternatiflerini kontrol etmek ciddi tasarruf sağlar.", en: "All Dutch regions are off in the same week, so seats fill fast. Checking 2–4 months ahead and comparing Eindhoven or Düsseldorf often saves significantly.", nl: "Omdat alle regio's tegelijk vrij zijn, stijgen de prijzen snel. 2 tot 4 maanden vooraf vergelijken — inclusief Eindhoven, Rotterdam en Düsseldorf — scheelt vaak tientallen euro's.", de: "Da alle Regionen gleichzeitig Ferien haben, steigen Preise schnell. 2–4 Monate vorher zu vergleichen (inkl. Eindhoven und Düsseldorf) spart oft deutlich.", fr: "Toutes les régions étant en vacances en même temps, comparer 2 à 4 mois avant (y compris Eindhoven et Düsseldorf) fait souvent baisser le prix.", es: "Al coincidir todas las regiones, comparar con 2–4 meses de antelación (incluyendo Eindhoven y Düsseldorf) suele ahorrar bastante.", it: "Poiché tutte le regioni hanno ferie insieme, confrontare 2–4 mesi prima (inclusi Eindhoven e Düsseldorf) fa spesso risparmiare." },
      },
      {
        q: { tr: "Eindhoven veya Düsseldorf'tan uçmak daha mı ucuz?", en: "Is flying from Eindhoven or Düsseldorf cheaper?", nl: "Is vliegen vanaf Eindhoven of Düsseldorf goedkoper?", de: "Ist fliegen ab Eindhoven oder Düsseldorf günstiger?", fr: "Est-ce moins cher depuis Eindhoven ou Düsseldorf ?", es: "¿Es más barato volar desde Eindhoven o Düsseldorf?", it: "Conviene volare da Eindhoven o Düsseldorf?" },
        a: { tr: "Özellikle Antalya, İzmir, Kayseri ve Trabzon rotalarında SunExpress, Pegasus ve Corendon'un Düsseldorf ile Eindhoven çıkışlı seferleri Schiphol'den daha uygun çıkabilir.", en: "Especially on Antalya, Izmir, Kayseri and Trabzon routes, SunExpress, Pegasus and Corendon flights from Düsseldorf or Eindhoven frequently beat Schiphol prices.", nl: "Vooral naar Antalya, Izmir, Kayseri en Trabzon zijn vluchten van SunExpress, Pegasus en Corendon vanaf Düsseldorf of Eindhoven vaak voordeliger dan Schiphol.", de: "Besonders nach Antalya, Izmir, Kayseri und Trabzon sind Flüge ab Düsseldorf oder Eindhoven oft günstiger als ab Schiphol.", fr: "Surtout vers Antalya, Izmir, Kayseri et Trabzon, les vols depuis Düsseldorf ou Eindhoven sont souvent moins chers que Schiphol.", es: "Especialmente hacia Antalya, Esmirna, Kayseri y Trebisonda, los vuelos desde Düsseldorf o Eindhoven suelen ser más baratos que Schiphol.", it: "Soprattutto per Antalya, Smirne, Kayseri e Trebisonda, i voli da Düsseldorf o Eindhoven battono spesso Schiphol." },
      },
    ],
  },

  {
    slug: "zomervakantie",
    months: ["07", "08"],
    defaultDepart: "2027-07-17",
    defaultReturn: "2027-08-07",
    heroBg: "#FFF4D6",
    badge: {
      tr: "Yaz tatili · 2027",
      en: "Summer holiday · 2027",
      nl: "Zomervakantie · 2027",
      de: "Sommerferien · 2027",
      fr: "Vacances d'été · 2027",
      es: "Vacaciones de verano · 2027",
      it: "Vacanze estive · 2027",
    },
    title: {
      tr: "2027 Yaz Tatilinde Hollanda'dan Türkiye'ye ucuz uçak biletleri",
      en: "Summer Holiday 2027 Flight Deals (Netherlands → Turkey & Europe)",
      nl: "Goedkope vluchten in de zomervakantie 2027",
      de: "Günstige Flüge in den Sommerferien 2027 (Niederlande → Türkei & Europa)",
      fr: "Vols pas chers pour les vacances d'été 2027",
      es: "Vuelos baratos en las vacaciones de verano 2027",
      it: "Voli economici per le vacanze estive 2027",
    },
    metaTitle: {
      tr: "Yaz Tatili 2027 Uçak Biletleri — Hollanda'dan Türkiye'ye",
      en: "Summer Holiday 2027 Flights from the Netherlands to Turkey",
      nl: "Zomervakantie 2027 vliegtickets naar Turkije & Europa",
      de: "Sommerferien 2027 Flüge ab den Niederlanden in die Türkei",
      fr: "Billets d'avion vacances d'été 2027 Pays-Bas – Turquie",
      es: "Vuelos vacaciones de verano 2027 Países Bajos – Turquía",
      it: "Voli vacanze estive 2027 Paesi Bassi – Turchia",
    },
    metaDescription: {
      tr: "2027 Hollanda yaz tatili (Kuzey, Orta, Güney) tarihlerinde Amsterdam, Rotterdam, Eindhoven, Düsseldorf ve Brüksel çıkışlı Türkiye uçuşlarını karşılaştır.",
      en: "Compare 2027 Dutch summer school holiday flights from Amsterdam, Rotterdam, Eindhoven, Düsseldorf and Brussels to Turkey and Europe.",
      nl: "Vergelijk vliegtickets voor de zomervakantie 2027 (Noord, Midden, Zuid) vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel naar Turkije.",
      de: "Vergleiche Flüge in den Sommerferien 2027 ab Amsterdam, Eindhoven, Rotterdam, Düsseldorf und Brüssel in die Türkei.",
      fr: "Compare les vols pour l'été 2027 depuis Amsterdam, Eindhoven, Rotterdam, Düsseldorf et Bruxelles vers la Turquie.",
      es: "Compara vuelos para el verano 2027 desde Ámsterdam, Eindhoven, Róterdam, Düsseldorf y Bruselas a Turquía.",
      it: "Confronta i voli per l'estate 2027 da Amsterdam, Eindhoven, Rotterdam, Düsseldorf e Bruxelles verso la Turchia.",
    },
    intro: {
      tr: "Yaz tatili Hollanda–Türkiye hattında yılın en yoğun dönemi. Hafta içi uçuşlara bakmak ve Amsterdam'ın yanında Rotterdam, Eindhoven, Düsseldorf ile Brüksel'i karşılaştırmak aile biletinde yüzlerce euro fark yaratabilir.",
      en: "Summer is the busiest season on Netherlands–Turkey routes. Checking midweek dates and comparing Rotterdam, Eindhoven, Düsseldorf and Brussels alongside Schiphol can save hundreds of euros for a family.",
      nl: "De zomervakantie is de drukste periode naar Turkije. Doordeweeks vliegen en vertrek vanaf Rotterdam, Eindhoven, Düsseldorf of Brussel meenemen bespaart voor een gezin al snel honderden euro's.",
      de: "Die Sommerferien sind die gefragteste Reisezeit in die Türkei. Wochentagsflüge und der Vergleich mit Rotterdam, Eindhoven, Düsseldorf und Brüssel sparen Familien oft Hunderte Euro.",
      fr: "L'été est la période la plus chargée vers la Turquie. Regarder les vols en semaine et comparer Rotterdam, Eindhoven, Düsseldorf et Bruxelles peut faire économiser des centaines d'euros.",
      es: "El verano es la temporada más alta hacia Turquía. Volar entre semana y comparar Róterdam, Eindhoven, Düsseldorf y Bruselas puede ahorrar cientos de euros a una familia.",
      it: "L'estate è il periodo più richiesto verso la Turchia. Volare infrasettimanale e confrontare Rotterdam, Eindhoven, Düsseldorf e Bruxelles fa risparmiare centinaia di euro.",
    },
    regions: [
      {
        region: { tr: "Kuzey Hollanda (Noord)", en: "North (Noord)", nl: "Regio Noord", de: "Region Nord", fr: "Région Nord", es: "Región Norte", it: "Regione Nord" },
        dates: { tr: "10 Temmuz – 22 Ağustos 2027", en: "10 July – 22 August 2027", nl: "10 juli – 22 augustus 2027", de: "10. Juli – 22. August 2027", fr: "10 juillet – 22 août 2027", es: "10 de julio – 22 de agosto 2027", it: "10 luglio – 22 agosto 2027" },
      },
      {
        region: { tr: "Orta Hollanda (Midden)", en: "Central (Midden)", nl: "Regio Midden", de: "Region Mitte", fr: "Région Centre", es: "Región Centro", it: "Regione Centro" },
        dates: { tr: "17 Temmuz – 29 Ağustos 2027", en: "17 July – 29 August 2027", nl: "17 juli – 29 augustus 2027", de: "17. Juli – 29. August 2027", fr: "17 juillet – 29 août 2027", es: "17 de julio – 29 de agosto 2027", it: "17 luglio – 29 agosto 2027" },
      },
      {
        region: { tr: "Güney Hollanda (Zuid)", en: "South (Zuid)", nl: "Regio Zuid", de: "Region Süd", fr: "Région Sud", es: "Región Sur", it: "Regione Sud" },
        dates: { tr: "24 Temmuz – 5 Eylül 2027", en: "24 July – 5 September 2027", nl: "24 juli – 5 september 2027", de: "24. Juli – 5. September 2027", fr: "24 juillet – 5 septembre 2027", es: "24 de julio – 5 de septiembre 2027", it: "24 luglio – 5 settembre 2027" },
      },
    ],
    destinations: ["city:IST", "AYT", "ADB", "ESB", "ASR", "TZX", "GZT", "DLM", "BJV"],
    faqs: [
      {
        q: { tr: "Yaz tatilinde ailece ucuza uçmanın en pratik yolu ne?", en: "What is the best way to save on summer family flights?", nl: "Hoe bespaar je het meest op zomervakantie-vluchten?", de: "Wie spart man im Sommer am meisten bei Familienflügen?", fr: "Comment économiser sur les vols d'été en famille ?", es: "¿Cómo ahorrar en vuelos de verano en familia?", it: "Come risparmiare sui voli estivi in famiglia?" },
        a: { tr: "Cumartesi yerine Salı–Çarşamba uçuşlarına bakmak, dönüşü kendi bölgenin son hafta sonundan 2–3 gün önceye çekmek ve Düsseldorf/Brüksel çıkışlarını karşılaştırmak en büyük farkı yaratır.", en: "Flying Tuesday/Wednesday instead of Saturday, returning 2–3 days before the final weekend, and checking Düsseldorf or Brussels departures makes the biggest difference.", nl: "Op dinsdag of woensdag vertrekken in plaats van zaterdag, 2–3 dagen voor het laatste weekend terugvliegen en ook vanaf Düsseldorf of Brussel zoeken levert vaak het grootste voordeel op.", de: "Dienstag/Mittwoch statt Samstag fliegen, 2–3 Tage vor dem letzten Wochenende zurückkehren und Düsseldorf/Brüssel mitvergleichen bringt meist die größte Ersparnis.", fr: "Partir mardi/mercredi plutôt que samedi, rentrer 2–3 jours avant le dernier week-end et comparer Düsseldorf ou Bruxelles fait souvent la différence.", es: "Volar martes o miércoles en lugar de sábado, regresar 2–3 días antes del último fin de semana y comparar Düsseldorf o Bruselas marca la diferencia.", it: "Partire martedì/mercoledì invece di sabato, tornare 2–3 giorni prima dell'ultimo weekend e confrontare Düsseldorf o Bruxelles fa la differenza." },
      },
      {
        q: { tr: "Yazın Anadolu şehirlerine direkt uçuş var mı?", en: "Are there direct summer flights to Anatolian cities?", nl: "Zijn er in de zomer directe vluchten naar Anatolië?", de: "Gibt es im Sommer Direktflüge nach Anatolien?", fr: "Y a-t-il des vols directs l'été vers l'Anatolie ?", es: "¿Hay vuelos directos en verano a Anatolia?", it: "Ci sono voli diretti in estate per l'Anatolia?" },
        a: { tr: "Evet: yaz sezonunda Amsterdam, Rotterdam ve özellikle Düsseldorf'tan Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trabzon (TZX), Konya (KYA) ve İzmir'e (ADB) direkt seferler açılır.", en: "Yes: in summer, direct flights run from Amsterdam, Rotterdam and especially Düsseldorf to Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trabzon (TZX), Konya (KYA) and Izmir (ADB).", nl: "Ja: in de zomer zijn er directe vluchten vanaf Amsterdam, Rotterdam en vooral Düsseldorf naar Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trabzon (TZX), Konya (KYA) en Izmir (ADB).", de: "Ja: Im Sommer gibt es Direktflüge ab Amsterdam, Rotterdam und besonders Düsseldorf nach Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trabzon (TZX), Konya (KYA) und Izmir (ADB).", fr: "Oui : en été, des vols directs relient Amsterdam, Rotterdam et surtout Düsseldorf à Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trabzon (TZX), Konya (KYA) et Izmir (ADB).", es: "Sí: en verano operan vuelos directos desde Ámsterdam, Róterdam y sobre todo Düsseldorf a Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trebisonda (TZX), Konya (KYA) y Esmirna (ADB).", it: "Sì: in estate ci sono voli diretti da Amsterdam, Rotterdam e soprattutto Düsseldorf per Kayseri (ASR), Ankara (ESB), Gaziantep (GZT), Trebisonda (TZX), Konya (KYA) e Smirne (ADB)." },
      },
    ],
  },

  {
    slug: "herfstvakantie",
    months: ["10"],
    defaultDepart: "2027-10-16",
    defaultReturn: "2027-10-24",
    heroBg: "#FFE8E0",
    badge: {
      tr: "Sonbahar tatili · 2027",
      en: "Autumn holiday · 2027",
      nl: "Herfstvakantie · 2027",
      de: "Herbstferien · 2027",
      fr: "Vacances d'automne · 2027",
      es: "Vacaciones de otoño · 2027",
      it: "Vacanze d'autunno · 2027",
    },
    title: {
      tr: "Sonbahar tatilinde güneşli Türkiye ve Avrupa uçuşları",
      en: "Autumn Holiday 2027 Flight Deals (Herfstvakantie)",
      nl: "Goedkope vluchten in de herfstvakantie 2027",
      de: "Günstige Flüge in den Herbstferien 2027",
      fr: "Vols pas chers pour les vacances d'automne 2027",
      es: "Vuelos baratos en las vacaciones de otoño 2027",
      it: "Voli economici per le vacanze d'autunno 2027",
    },
    metaTitle: {
      tr: "Sonbahar Tatili 2027 Uçak Biletleri (Herfstvakantie)",
      en: "Autumn Holiday 2027 Flight Deals from the Netherlands",
      nl: "Herfstvakantie 2027 vliegtickets — Zon & stedentrips",
      de: "Herbstferien 2027 Flugdeals ab den Niederlanden",
      fr: "Vols vacances d'automne 2027 depuis les Pays-Bas",
      es: "Vuelos vacaciones de otoño 2027 desde Países Bajos",
      it: "Voli vacanze d'autunno 2027 dai Paesi Bassi",
    },
    metaDescription: {
      tr: "Ekim 2027 Hollanda sonbahar tatilinde Antalya, Dalaman, Bodrum, İstanbul ve Avrupa şehirlerine uygun uçak biletlerini karşılaştır.",
      en: "Compare October 2027 Dutch autumn holiday flights to Antalya, Dalaman, Bodrum, Istanbul and sunny European cities.",
      nl: "Vergelijk vliegtickets voor de herfstvakantie 2027 naar Antalya, Dalaman, Bodrum, Istanbul en zonnige Europese steden.",
      de: "Vergleiche Flüge in den Herbstferien 2027 nach Antalya, Dalaman, Bodrum, Istanbul und sonnige Städte in Europa.",
      fr: "Compare les vols des vacances d'automne 2027 vers Antalya, Dalaman, Bodrum, Istanbul et l'Europe du Sud.",
      es: "Compara vuelos para las vacaciones de otoño 2027 a Antalya, Dalaman, Bodrum, Estambul y el sur de Europa.",
      it: "Confronta i voli per le vacanze d'autunno 2027 per Antalya, Dalaman, Bodrum, Istanbul e il Sud Europa.",
    },
    intro: {
      tr: "Ekim ayında Hollanda'da yağmur başlarken Antalya, Bodrum ve Dalaman'da deniz hâlâ 24 °C civarında. Bölgeler iki farklı haftaya ayrıldığı için fiyatlar yaz tatiline göre çok daha dengeli.",
      en: "While autumn rain sets in across the Netherlands, sea temperatures in Antalya, Bodrum and Dalaman stay around 24 °C. With regions split across two weeks, prices stay much friendlier than summer.",
      nl: "Terwijl het in Nederland herfst is, blijft het in Antalya, Bodrum en Dalaman vaak nog 25 °C met een warme zee. Doordat de regio's over twee weken verspreid zijn, vind je hier vaak scherpe deals.",
      de: "Während in den Niederlanden der Herbst beginnt, sind Antalya, Bodrum und Dalaman oft noch 25 °C warm. Durch die aufgeteilten Ferienwochen sind die Preise deutlich entspannter als im Sommer.",
      fr: "Alors que l'automne s'installe aux Pays-Bas, Antalya, Bodrum et Dalaman restent autour de 25 °C. Les régions étant étalées sur deux semaines, les tarifs sont plus doux qu'en été.",
      es: "Mientras llega el otoño a Países Bajos, Antalya, Bodrum y Dalaman siguen rondando los 25 °C. Al repartirse en dos semanas, los precios son mucho más amables que en verano.",
      it: "Mentre arriva l'autunno nei Paesi Bassi, Antalya, Bodrum e Dalaman restano sui 25 °C. Con le regioni divise su due settimane, i prezzi sono molto più bassi rispetto all'estate.",
    },
    regions: [
      {
        region: { tr: "Kuzey Hollanda (Noord)", en: "North (Noord)", nl: "Regio Noord", de: "Region Nord", fr: "Région Nord", es: "Región Norte", it: "Regione Nord" },
        dates: { tr: "16 Ekim – 24 Ekim 2027", en: "16 October – 24 October 2027", nl: "16 oktober – 24 oktober 2027", de: "16. Oktober – 24. Oktober 2027", fr: "16 – 24 octobre 2027", es: "16 – 24 de octubre 2027", it: "16 – 24 ottobre 2027" },
      },
      {
        region: { tr: "Orta & Güney Hollanda (Midden & Zuid)", en: "Central & South (Midden & Zuid)", nl: "Regio Midden & Zuid", de: "Region Mitte & Süd", fr: "Région Centre & Sud", es: "Región Centro y Sur", it: "Regione Centro e Sud" },
        dates: { tr: "23 Ekim – 31 Ekim 2027", en: "23 October – 31 October 2027", nl: "23 oktober – 31 oktober 2027", de: "23. Oktober – 31. Oktober 2027", fr: "23 – 31 octobre 2027", es: "23 – 31 de octubre 2027", it: "23 – 31 ottobre 2027" },
      },
    ],
    destinations: ["AYT", "DLM", "BJV", "city:IST", "ADB", "BCN", "LIS", "city:ROM", "DXB"],
    faqs: [
      {
        q: { tr: "Ekim'de Antalya ve Bodrum'da denize girilir mi?", en: "Can you still swim in Antalya and Bodrum in October?", nl: "Kun je in oktober nog zwemmen in Antalya en Bodrum?", de: "Kann man im Oktober in Antalya und Bodrum noch baden?", fr: "Peut-on encore se baigner à Antalya et Bodrum en octobre ?", es: "¿Se puede bañar en Antalya y Bodrum en octubre?", it: "Si può fare il bagno ad Antalya e Bodrum a ottobre?" },
        a: { tr: "Evet, Ekim sonuna kadar Akdeniz ve güney Ege'de gündüz sıcaklıkları 24–27 °C, deniz suyu 22–24 °C civarında seyreder.", en: "Yes — through late October daytime highs sit around 24–27 °C and sea temperatures around 22–24 °C.", nl: "Ja, tot eind oktober is het overdag meestal 24–27 °C en blijft de zee rond de 22–24 °C.", de: "Ja, bis Ende Oktober liegen die Temperaturen meist bei 24–27 °C und das Meer bei 22–24 °C.", fr: "Oui, jusqu'à fin octobre il fait souvent 24–27 °C avec une mer autour de 22–24 °C.", es: "Sí, hasta finales de octubre el día ronda los 24–27 °C y el agua los 22–24 °C.", it: "Sì, fino a fine ottobre di giorno ci sono 24–27 °C e il mare resta sui 22–24 °C." },
      },
    ],
  },

  {
    slug: "kerstvakantie",
    months: ["12", "01"],
    defaultDepart: "2026-12-23",
    defaultReturn: "2027-01-03",
    heroBg: "#D7ECFF",
    badge: {
      tr: "Kış & Yılbaşı tatili",
      en: "Winter & Christmas holiday",
      nl: "Kerstvakantie",
      de: "Weihnachtsferien",
      fr: "Vacances de Noël",
      es: "Vacaciones de Navidad",
      it: "Vacanze di Natale",
    },
    title: {
      tr: "Kış ve Yılbaşı tatilinde ucuz uçak biletleri",
      en: "Christmas & New Year Holiday Flight Deals (Kerstvakantie)",
      nl: "Goedkope vluchten in de kerstvakantie",
      de: "Günstige Flüge in den Weihnachtsferien",
      fr: "Vols pas chers pour les vacances de Noël",
      es: "Vuelos baratos en vacaciones de Navidad",
      it: "Voli economici per le vacanze di Natale",
    },
    metaTitle: {
      tr: "Kış & Yılbaşı Tatili Uçak Biletleri (Kerstvakantie)",
      en: "Christmas Holiday Flight Deals from the Netherlands",
      nl: "Kerstvakantie vliegtickets — Vergelijk live prijzen",
      de: "Weihnachtsferien Flugdeals ab den Niederlanden",
      fr: "Vols vacances de Noël depuis les Pays-Bas",
      es: "Vuelos Navidad desde Países Bajos",
      it: "Voli Natale dai Paesi Bassi",
    },
    metaDescription: {
      tr: "Aralık–Ocak kış tatilinde İstanbul, Kayseri (Erciyes), Antalya, İzmir ve Avrupa şehirlerine Amsterdam, Eindhoven, Rotterdam ve Düsseldorf çıkışlı biletleri karşılaştır.",
      en: "Compare December–January winter holiday flights to Istanbul, Kayseri (Erciyes), Antalya, Izmir and Europe from Amsterdam, Eindhoven, Rotterdam and Düsseldorf.",
      nl: "Vergelijk vliegtickets in december en januari naar Istanbul, Kayseri, Antalya, Izmir en Europese steden vanaf Amsterdam, Eindhoven, Rotterdam en Düsseldorf.",
      de: "Vergleiche Flüge im Dezember und Januar nach Istanbul, Kayseri, Antalya, Izmir und Europa ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf.",
      fr: "Compare les vols de décembre et janvier vers Istanbul, Kayseri, Antalya, Izmir et l'Europe depuis Amsterdam, Eindhoven, Rotterdam et Düsseldorf.",
      es: "Compara vuelos de diciembre y enero a Estambul, Kayseri, Antalya, Esmirna y Europa desde Ámsterdam, Eindhoven, Róterdam y Düsseldorf.",
      it: "Confronta i voli di dicembre e gennaio per Istanbul, Kayseri, Antalya, Smirne e l'Europa da Amsterdam, Eindhoven, Rotterdam e Düsseldorf.",
    },
    intro: {
      tr: "Yılbaşı haftasında aile ziyareti, İstanbul şehir kaçamağı, Erciyes'te kayak (Kayseri) ya da kış güneşi için Antalya ve Dubai'yi karşılaştır. 24–25 Aralık veya 1 Ocak kalkışları genelde en sakin ve ucuz günlerdir.",
      en: "Whether it's family visits, an Istanbul city break, skiing on Erciyes (Kayseri) or winter sun in Antalya and Dubai — flying on 24–25 December or 1 January often unlocks noticeably lower fares.",
      nl: "Voor familiebezoek, een stedentrip Istanbul, skiën bij Kayseri of winterzon in Antalya en Dubai: vliegen op 24–25 december of 1 januari is vaak opvallend voordeliger.",
      de: "Für Familienbesuche, Istanbul, Skifahren am Erciyes (Kayseri) oder Wintersonne in Antalya und Dubai: Abflüge am 24.–25. Dezember oder 1. Januar sind oft spürbar günstiger.",
      fr: "Pour rendre visite à la famille, découvrir Istanbul, skier à Kayseri ou profiter du soleil à Antalya et Dubaï : partir les 24–25 décembre ou le 1er janvier coûte souvent moins cher.",
      es: "Para visitar a la familia, escaparse a Estambul, esquiar en Kayseri o buscar sol en Antalya y Dubái: volar el 24–25 de diciembre o el 1 de enero suele ser más económico.",
      it: "Per visitare la famiglia, fare un city break a Istanbul, sciare a Kayseri o cercare il sole ad Antalya e Dubai: partire il 24–25 dicembre o il 1° gennaio costa spesso meno.",
    },
    regions: [
      {
        region: { tr: "2026–2027 (Tüm Hollanda)", en: "2026–2027 (All regions)", nl: "2026–2027 (Heel Nederland)", de: "2026–2027 (Alle Regionen)", fr: "2026–2027 (Toutes régions)", es: "2026–2027 (Todas las regiones)", it: "2026–2027 (Tutte le regioni)" },
        dates: { tr: "19 Aralık 2026 – 3 Ocak 2027", en: "19 December 2026 – 3 January 2027", nl: "19 december 2026 – 3 januari 2027", de: "19. Dezember 2026 – 3. Januar 2027", fr: "19 décembre 2026 – 3 janvier 2027", es: "19 de diciembre 2026 – 3 de enero 2027", it: "19 dicembre 2026 – 3 gennaio 2027" },
      },
      {
        region: { tr: "2027–2028 (Tüm Hollanda)", en: "2027–2028 (All regions)", nl: "2027–2028 (Heel Nederland)", de: "2027–2028 (Alle Regionen)", fr: "2027–2028 (Toutes régions)", es: "2027–2028 (Todas las regiones)", it: "2027–2028 (Tutte le regioni)" },
        dates: { tr: "25 Aralık 2027 – 9 Ocak 2028", en: "25 December 2027 – 9 January 2028", nl: "25 december 2027 – 9 januari 2028", de: "25. Dezember 2027 – 9. Januar 2028", fr: "25 décembre 2027 – 9 janvier 2028", es: "25 de diciembre 2027 – 9 de enero 2028", it: "25 dicembre 2027 – 9 gennaio 2028" },
      },
    ],
    destinations: ["city:IST", "AYT", "ADB", "ASR", "ESB", "GZT", "DXB", "BCN", "city:LON"],
    faqs: [
      {
        q: { tr: "Yılbaşı tatilinde en ucuz uçuş günleri hangileri?", en: "Which days are cheapest during the Christmas break?", nl: "Welke dagen zijn het goedkoopst in de kerstvakantie?", de: "Welche Tage sind in den Weihnachtsferien am günstigsten?", fr: "Quels jours sont les moins chers pendant les vacances de Noël ?", es: "¿Qué días son más baratos en Navidad?", it: "Quali giorni costano meno durante le vacanze di Natale?" },
        a: { tr: "21–23 Aralık arası en pahalı günlerdir; 18 Aralık öncesi ya da 24–25 Aralık kalkışları ve 4 Ocak sonrası dönüşler genelde belirgin şekilde daha ucuzdur.", en: "21–23 December are the priciest; departing before 18 December or on 24–25 December and returning after 4 January is usually noticeably cheaper.", nl: "21–23 december zijn het duurst; vertrek vóór 18 december of op 24–25 december en terugvlucht na 4 januari zijn meestal merkbaar goedkoper.", de: "21.–23. Dezember sind am teuersten; Abflug vor dem 18. oder am 24.–25. Dezember sowie Rückflug nach dem 4. Januar sind meist spürbar günstiger.", fr: "Les 21–23 décembre sont les plus chers ; partir avant le 18 ou les 24–25 décembre et rentrer après le 4 janvier coûte souvent bien moins cher.", es: "Del 21 al 23 de diciembre son los días más caros; salir antes del 18 o el 24–25 de diciembre y volver después del 4 de enero suele ser mucho más barato.", it: "Dal 21 al 23 dicembre i prezzi sono più alti; partire prima del 18 o il 24–25 dicembre e rientrare dopo il 4 gennaio conviene quasi sempre." },
      },
    ],
  },

  {
    slug: "bayram",
    months: ["03", "05"],
    defaultDepart: "2027-05-14",
    defaultReturn: "2027-05-22",
    heroBg: "#E4F4EA",
    badge: {
      tr: "Ramazan & Kurban Bayramı · 2027",
      en: "Eid al-Fitr & Eid al-Adha · 2027",
      nl: "Suikerfeest & Offerfeest · 2027",
      de: "Zuckerfest & Opferfest · 2027",
      fr: "Aïd el-Fitr & Aïd el-Adha · 2027",
      es: "Eid al-Fitr y Eid al-Adha · 2027",
      it: "Eid al-Fitr ed Eid al-Adha · 2027",
    },
    title: {
      tr: "2027 Bayram tatilinde Hollanda'dan Türkiye'ye ucuz uçak biletleri",
      en: "Eid 2027 Flights from the Netherlands to Turkey",
      nl: "Goedkope vluchten naar Turkije met Suikerfeest & Offerfeest 2027",
      de: "Günstige Flüge in die Türkei zum Zuckerfest & Opferfest 2027",
      fr: "Vols pas chers vers la Turquie pour l'Aïd 2027",
      es: "Vuelos baratos a Turquía para Eid 2027",
      it: "Voli economici per la Turchia per Eid 2027",
    },
    metaTitle: {
      tr: "Bayram 2027 Uçak Biletleri — Hollanda'dan Türkiye'ye",
      en: "Eid 2027 Flight Deals — Netherlands to Turkey",
      nl: "Suikerfeest & Offerfeest 2027 vliegtickets naar Turkije",
      de: "Zuckerfest & Opferfest 2027 Flüge in die Türkei",
      fr: "Vols Aïd 2027 Pays-Bas – Turquie",
      es: "Vuelos Eid 2027 Países Bajos – Turquía",
      it: "Voli Eid 2027 Paesi Bassi – Turchia",
    },
    metaDescription: {
      tr: "2027 Ramazan Bayramı (Mart) ve Kurban Bayramı (Mayıs) tarihlerinde Amsterdam, Eindhoven, Rotterdam, Düsseldorf ve Brüksel çıkışlı Türkiye uçuşlarını karşılaştır.",
      en: "Compare 2027 Eid al-Fitr (March) and Eid al-Adha (May) flights from Amsterdam, Eindhoven, Rotterdam, Düsseldorf and Brussels to Turkey.",
      nl: "Vergelijk live vliegtickets voor Suikerfeest (maart) en Offerfeest (mei) 2027 vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel naar Turkije.",
      de: "Vergleiche Flüge zum Zuckerfest (März) und Opferfest (Mai) 2027 ab Amsterdam, Eindhoven, Rotterdam, Düsseldorf und Brüssel in die Türkei.",
      fr: "Compare les vols pour l'Aïd el-Fitr (mars) et l'Aïd el-Adha (mai) 2027 depuis Amsterdam, Eindhoven, Rotterdam, Düsseldorf et Bruxelles vers la Turquie.",
      es: "Compara vuelos para Eid al-Fitr (marzo) y Eid al-Adha (mayo) 2027 desde Ámsterdam, Eindhoven, Róterdam, Düsseldorf y Bruselas a Turquía.",
      it: "Confronta i voli per Eid al-Fitr (marzo) ed Eid al-Adha (maggio) 2027 da Amsterdam, Eindhoven, Rotterdam, Düsseldorf e Bruxelles verso la Turchia.",
    },
    intro: {
      tr: "Bayram haftalarında İstanbul, Ankara, İzmir, Kayseri, Gaziantep, Konya, Samsun ve Trabzon biletleri hızla doluyor. Arefe gününden 2–3 gün önce uçmak ve Düsseldorf, Eindhoven, Rotterdam çıkışlarını karşılaştırmak ciddi fiyat avantajı sağlar.",
      en: "Seats to Istanbul, Ankara, Izmir, Kayseri, Gaziantep, Konya, Samsun and Trabzon sell out fast around Eid. Flying 2–3 days before Eid Eve and comparing Düsseldorf, Eindhoven and Rotterdam departures often saves significantly.",
      nl: "Rond Suikerfeest en Offerfeest raken vluchten naar Istanbul, Ankara, Izmir, Kayseri, Gaziantep, Konya, Samsun en Trabzon snel vol. 2–3 dagen eerder vertrekken en Düsseldorf, Eindhoven of Rotterdam meenemen scheelt vaak flink.",
      de: "Rund um das Zucker- und Opferfest sind Flüge nach Istanbul, Ankara, Izmir, Kayseri, Gaziantep, Konya, Samsun und Trabzon schnell ausgebucht. 2–3 Tage früher abfliegen und Düsseldorf/Eindhoven vergleichen lohnt sich.",
      fr: "Autour de l'Aïd, les vols vers Istanbul, Ankara, Izmir, Kayseri, Gaziantep, Konya, Samsun et Trabzon se remplissent vite. Partir 2 à 3 jours plus tôt et comparer Düsseldorf ou Eindhoven aide beaucoup.",
      es: "En Eid los vuelos a Estambul, Ankara, Esmirna, Kayseri, Gaziantep, Konya, Samsun y Trebisonda se llenan rápido. Volar 2–3 días antes y comparar Düsseldorf o Eindhoven suele ahorrar bastante.",
      it: "Intorno a Eid i voli per Istanbul, Ankara, Smirne, Kayseri, Gaziantep, Konya, Samsun e Trebisonda si esauriscono in fretta. Partire 2–3 giorni prima e confrontare Düsseldorf o Eindhoven fa risparmiare.",
    },
    regions: [
      {
        region: { tr: "Ramazan Bayramı 2027", en: "Eid al-Fitr 2027", nl: "Suikerfeest 2027", de: "Zuckerfest 2027", fr: "Aïd el-Fitr 2027", es: "Eid al-Fitr 2027", it: "Eid al-Fitr 2027" },
        dates: { tr: "9 – 11 Mart 2027 (Arefe 8 Mart)", en: "9 – 11 March 2027", nl: "9 – 11 maart 2027", de: "9. – 11. März 2027", fr: "9 – 11 mars 2027", es: "9 – 11 de marzo 2027", it: "9 – 11 marzo 2027" },
      },
      {
        region: { tr: "Kurban Bayramı 2027", en: "Eid al-Adha 2027", nl: "Offerfeest 2027", de: "Opferfest 2027", fr: "Aïd el-Adha 2027", es: "Eid al-Adha 2027", it: "Eid al-Adha 2027" },
        dates: { tr: "16 – 19 Mayıs 2027 (Arefe 15 Mayıs)", en: "16 – 19 May 2027", nl: "16 – 19 mei 2027", de: "16. – 19. Mai 2027", fr: "16 – 19 mai 2027", es: "16 – 19 de mayo 2027", it: "16 – 19 maggio 2027" },
      },
    ],
    destinations: ["city:IST", "AYT", "ADB", "ESB", "ASR", "GZT", "KYA", "TZX", "SZF"],
    faqs: [
      {
        q: { tr: "Bayram uçak biletleri neden hızla pahalanıyor, ne zaman almalı?", en: "Why do Eid fares rise so quickly and when should I book?", nl: "Waarom stijgen tickets met Suikerfeest en Offerfeest zo snel?", de: "Warum steigen Flugpreise rund um Bayram so schnell?", fr: "Pourquoi les prix grimpent-ils si vite pour l'Aïd ?", es: "¿Por qué suben tan rápido los vuelos en Eid?", it: "Perché i prezzi dei voli salgono così in fretta per Eid?" },
        a: { tr: "Avrupa'daki aile ziyaretleri aynı birkaç günde yoğunlaştığı için ucuz koltuklar 2–3 ay önceden tükenir. Arefe öncesi hafta ortası kalkıp bayramdan 2 gün sonra dönmek genelde en ekonomik seçenektir.", en: "Family travel from across Europe concentrates on the same few days, so cheap fare buckets sell out 2–3 months ahead. Departing midweek before Eve and returning 2 days after Eid is usually best value.", nl: "Familiebezoek vanuit heel Europa valt op dezelfde dagen, waardoor goedkope stoelen 2–3 maanden vooraf op zijn. Doordeweeks vertrekken vóór de feestdagen is meestal het voordeligst.", de: "Da Familienreisen aus ganz Europa auf dieselben Tage fallen, sind günstige Plätze 2–3 Monate vorher weg. Abflug unter der Woche einige Tage früher ist meist am günstigsten.", fr: "Les voyages familiaux se concentrent sur les mêmes jours ; partir en semaine 2 à 3 jours avant la fête permet souvent d'obtenir un bien meilleur tarif.", es: "Al concentrarse los viajes familiares en los mismos días, salir entre semana 2–3 días antes suele ofrecer precios mucho mejores.", it: "Poiché i viaggi familiari si concentrano negli stessi giorni, partire a metà settimana 2–3 giorni prima conviene quasi sempre." },
      },
      {
        q: { tr: "Anadolu şehirlerine bayramda direkt uçuş bulabilir miyim?", en: "Are there direct flights to Anatolian cities for Eid?", nl: "Zijn er directe vluchten naar Anatolische steden tijdens het feest?", de: "Gibt es Direktflüge in anatolische Städte zum Fest?", fr: "Y a-t-il des vols directs vers l'Anatolie pour l'Aïd ?", es: "¿Hay vuelos directos a Anatolia para Eid?", it: "Ci sono voli diretti per l'Anatolia per Eid?" },
        a: { tr: "Özellikle Mayıs ayındaki Kurban Bayramı'nda SunExpress, Pegasus, AJet ve Corendon'un Amsterdam, Rotterdam ve Düsseldorf çıkışlı Kayseri, Ankara, İzmir, Konya, Gaziantep ve Trabzon direkt seferleri açılır.", en: "Especially for May's Eid al-Adha, SunExpress, Pegasus, AJet and Corendon operate direct flights from Amsterdam, Rotterdam and Düsseldorf to Kayseri, Ankara, Izmir, Konya, Gaziantep and Trabzon.", nl: "Vooral rond het Offerfeest in mei vliegen SunExpress, Pegasus, AJet en Corendon direct vanaf Amsterdam, Rotterdam en Düsseldorf naar Kayseri, Ankara, Izmir, Konya, Gaziantep en Trabzon.", de: "Besonders im Mai bieten SunExpress, Pegasus, AJet und Corendon Direktflüge ab Amsterdam, Rotterdam und Düsseldorf nach Kayseri, Ankara, Izmir, Konya, Gaziantep und Trabzon.", fr: "Surtout en mai pour l'Aïd el-Adha, SunExpress, Pegasus, AJet et Corendon proposent des vols directs depuis Amsterdam, Rotterdam et Düsseldorf vers Kayseri, Ankara, Izmir, Konya, Gaziantep et Trabzon.", es: "Sobre todo en mayo, SunExpress, Pegasus, AJet y Corendon operan vuelos directos desde Ámsterdam, Róterdam y Düsseldorf a Kayseri, Ankara, Esmirna, Konya, Gaziantep y Trebisonda.", it: "Soprattutto a maggio, SunExpress, Pegasus, AJet e Corendon offrono voli diretti da Amsterdam, Rotterdam e Düsseldorf per Kayseri, Ankara, Smirne, Konya, Gaziantep e Trebisonda." },
      },
    ],
  },
];

export function holidayBySlug(slug: string): HolidayPageSpec | null {
  return HOLIDAYS.find((h) => h.slug === slug) ?? null;
}

export function getAllHolidaySlugs(): HolidaySlug[] {
  return HOLIDAYS.map((h) => h.slug);
}
