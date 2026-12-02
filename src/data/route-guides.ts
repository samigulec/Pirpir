// Popüler varış şehirleri için havalimanı rehberi, karakter ipuçları ve illüstrasyon eşlemesi.
// Pazarlardaki (src/config/markets.ts) tüm rota sayfaları şehir bilgilerini buradan alır.
import type { CharacterKey, L } from "./mock/routes";

export type HeroArtKey =
  | "istanbul"
  | "antalya"
  | "izmir"
  | "ankara"
  | "bodrum"
  | "dalaman"
  | "gaziantep"
  | "trabzon"
  | "kayseri"
  | "konya"
  | "samsun"
  | "adana"
  | "malatya"
  | "kapadokya"
  | "londra"
  | "barselona"
  | "roma"
  | "lizbon"
  | "paris"
  | "amsterdam"
  | "dubai"
  | "new-york"
  | "sky";

export type AirportCard = {
  code: string;
  name: L;
  side: L;
  tone: "ink" | "coral";
  facts: L[];
};

export type TipCard = {
  character: CharacterKey;
  role: L;
  quote: L;
};

export type CityGuide = {
  illustration: HeroArtKey;
  heroBg: string;
  airportsShort: string;
  airports: AirportCard[];
  tips: TipCard[];
  /** Aynı ülkedeki (veya yakın bölgedeki) diğer önerilen şehir kodları */
  others: string[];
};

const PASSPORT_TIP: TipCard = {
  character: "pasi",
  role: {
    tr: "Pasi · belge dostu",
    en: "Pasi · document buddy",
    nl: "Pasi · documentenmaatje",
    de: "Pasi · Dokumentenfreund",
    fr: "Pasi · ami des documents",
    es: "Pasi · amigo de los documentos",
    it: "Pasi · amico dei documenti",
  },
  quote: {
    tr: "“Yola çıkmadan pasaportunun geçerlilik tarihini kontrol et.”",
    en: "“Check your passport's expiry date before you go.”",
    nl: "“Controleer de geldigheid van je paspoort voor vertrek.”",
    de: "“Prüf vor der Abreise, wie lange dein Reisepass noch gültig ist.”",
    fr: "“Vérifie la date d'expiration de ton passeport avant de partir.”",
    es: "“Revisa la fecha de caducidad de tu pasaporte antes de salir.”",
    it: "“Prima di partire controlla la scadenza del tuo passaporto.”",
  },
};

const BAG_TIP: TipCard = {
  character: "valiz",
  role: {
    tr: "Valiz · bagaj notu",
    en: "Valiz · baggage note",
    nl: "Valiz · bagagetip",
    de: "Valiz · Gepäcktipp",
    fr: "Valiz · conseil bagages",
    es: "Valiz · consejo de equipaje",
    it: "Valiz · consiglio bagagli",
  },
  quote: {
    tr: "“Ekonomik biletlerde kabin bagajı boyutu değişebilir; ödeme adımında kontrol et.”",
    en: "“Cabin bag sizes vary on budget fares — double-check at checkout.”",
    nl: "“Handbagageregels verschillen per tarief — kijk het even na bij het boeken.”",
    de: "“Handgepäckmaße variieren bei günstigen Tarifen — kurz vor der Buchung prüfen.”",
    fr: "“Les dimensions du bagage cabine varient selon le tarif : vérifie avant de payer.”",
    es: "“Las medidas del equipaje de mano cambian según la tarifa; revísalo al reservar.”",
    it: "“Le dimensioni del bagaglio a mano variano per tariffa: controllale prima di pagare.”",
  },
};

export const CITY_GUIDES: Record<string, CityGuide> = {
  IST: {
    illustration: "istanbul",
    heroBg: "#FFD9C7",
    airportsShort: "IST · SAW",
    airports: [
      {
        code: "IST",
        name: { tr: "İstanbul Havalimanı", en: "Istanbul Airport", nl: "Luchthaven Istanbul", de: "Flughafen Istanbul", fr: "Aéroport d'Istanbul", es: "Aeropuerto de Estambul", it: "Aeroporto di Istanbul" },
        side: { tr: "Avrupa yakası", en: "European side", nl: "Europese kant", de: "Europäische Seite", fr: "Rive européenne", es: "Lado europeo", it: "Lato europeo" },
        tone: "ink",
        facts: [
          { tr: "Taksim'e yaklaşık 40 km", en: "About 40 km to Taksim", nl: "Ongeveer 40 km naar Taksim", de: "Etwa 40 km bis Taksim", fr: "Environ 40 km jusqu'à Taksim", es: "Unos 40 km hasta Taksim", it: "Circa 40 km da Taksim" },
          { tr: "Şehre M11 metro ve Havaist otobüsleriyle", en: "To the city by M11 metro and Havaist buses", nl: "Naar de stad met metro M11 en Havaist-bussen", de: "In die Stadt mit der Metro M11 und Havaist-Bussen", fr: "Accès au centre par le métro M11 et les bus Havaist", es: "A la ciudad en la línea de metro M11 y en los autobuses Havaist", it: "In città con la metro M11 e gli autobus Havaist" },
          { tr: "Turkish Airlines ve KLM uçuşları buraya iner", en: "Turkish Airlines and KLM flights land here", nl: "Vluchten van Turkish Airlines en KLM landen hier", de: "Flüge von Turkish Airlines und KLM landen hier", fr: "Les vols Turkish Airlines et KLM atterrissent ici", es: "Aquí aterrizan los vuelos de Turkish Airlines y KLM", it: "Qui atterrano i voli di Turkish Airlines e KLM" },
        ],
      },
      {
        code: "SAW",
        name: { tr: "Sabiha Gökçen", en: "Sabiha Gökçen", nl: "Sabiha Gökçen", de: "Sabiha Gökçen", fr: "Sabiha Gökçen", es: "Sabiha Gökçen", it: "Sabiha Gökçen" },
        side: { tr: "Anadolu yakası", en: "Asian side", nl: "Aziatische kant", de: "Asiatische Seite", fr: "Rive asiatique", es: "Lado asiático", it: "Lato asiatico" },
        tone: "coral",
        facts: [
          { tr: "Kadıköy'e yaklaşık 40 km", en: "About 40 km to Kadıköy", nl: "Ongeveer 40 km naar Kadıköy", de: "Etwa 40 km bis Kadıköy", fr: "Environ 40 km jusqu'à Kadıköy", es: "Unos 40 km hasta Kadıköy", it: "Circa 40 km da Kadıköy" },
          { tr: "Şehre M4 metro ve Havabüs ile", en: "To the city by M4 metro and Havabüs", nl: "Naar de stad met metro M4 en Havabüs", de: "In die Stadt mit der Metro M4 und Havabüs", fr: "Accès au centre par le métro M4 et Havabüs", es: "A la ciudad en la línea de metro M4 y en Havabüs", it: "In città con la metro M4 e Havabüs" },
          { tr: "Pegasus ve AJet uçuşları genelde buraya iner", en: "Pegasus and AJet flights usually land here", nl: "Pegasus- en AJet-vluchten landen meestal hier", de: "Pegasus- und AJet-Flüge landen meistens hier", fr: "Les vols Pegasus et AJet atterrissent généralement ici", es: "Los vuelos de Pegasus y AJet suelen aterrizar aquí", it: "Di solito qui atterrano i voli Pegasus e AJet" },
        ],
      },
    ],
    tips: [
      {
        character: "marti",
        role: { tr: "Martı · İstanbul rehberi", en: "Martı · Istanbul guide", nl: "Martı · gids voor Istanbul", de: "Martı · Istanbul-Guide", fr: "Martı · guide d'Istanbul", es: "Martı · guía de Estambul", it: "Martı · guida di Istanbul" },
        quote: { tr: "“Vapura binip simit atmadan dönme, söz mü?”", en: "“Don't leave without a ferry ride and a simit, promise?”", nl: "“Ga niet terug zonder een boottocht en een simit, beloofd?”", de: "“Fahr nicht nach Hause ohne eine Fährfahrt und einen Simit, versprochen?”", fr: "“Ne repars pas sans un tour en ferry et un simit, promis ?”", es: "“No te vayas sin dar un paseo en ferri y comerte un simit, ¿prometido?”", it: "“Non tornare a casa senza un giro in traghetto e un simit, promesso?”" },
      },
      {
        character: "gunes",
        role: { tr: "Güneş · hava durumu", en: "Güneş · weather", nl: "Güneş · het weer", de: "Güneş · das Wetter", fr: "Güneş · la météo", es: "Güneş · el tiempo", it: "Güneş · meteo" },
        quote: { tr: "“Sonbaharda İstanbul ılıktır, yanına ince bir ceket al.”", en: "“Istanbul is mild in autumn, pack a light jacket.”", nl: "“In de herfst is Istanbul zacht, neem een dun jasje mee.”", de: "“Im Herbst ist Istanbul mild, pack eine leichte Jacke ein.”", fr: "“Istanbul est douce en automne, prends une veste légère.”", es: "“En otoño hace un tiempo suave en Estambul, llévate una chaqueta ligera.”", it: "“In autunno Istanbul è mite, metti in valigia una giacca leggera.”" },
      },
      PASSPORT_TIP,
    ],
    others: ["AYT", "ADB", "ESB", "ASR", "TZX"],
  },

  AYT: {
    illustration: "antalya",
    heroBg: "#BFE3FF",
    airportsShort: "AYT",
    airports: [
      {
        code: "AYT",
        name: { tr: "Antalya Havalimanı", en: "Antalya Airport", nl: "Luchthaven Antalya", de: "Flughafen Antalya", fr: "Aéroport d'Antalya", es: "Aeropuerto de Antalya", it: "Aeroporto di Antalya" },
        side: { tr: "Şehir merkezinin doğusu", en: "East of city centre", nl: "Ten oosten van het centrum", de: "Östlich des Zentrums", fr: "À l'est du centre-ville", es: "Al este del centro", it: "A est del centro" },
        tone: "ink",
        facts: [
          { tr: "Kaleiçi ve şehir merkezine yaklaşık 13 km", en: "About 13 km to Kaleiçi and the city centre", nl: "Ongeveer 13 km naar Kaleiçi en het centrum", de: "Etwa 13 km nach Kaleiçi und ins Zentrum", fr: "Environ 13 km jusqu'à Kaleiçi et le centre", es: "Unos 13 km hasta Kaleiçi y el centro", it: "Circa 13 km da Kaleiçi e dal centro" },
          { tr: "AntRay tramvay (T1A) ve Havaş servisleriyle kolay ulaşım", en: "Easy access via AntRay tram (T1A) and Havaş shuttles", nl: "Gemakkelijk bereikbaar met AntRay-tram (T1A) en Havaş-bussen", de: "Bequem mit der Straßenbahn AntRay (T1A) und Havaş-Shuttles", fr: "Accès facile par le tram AntRay (T1A) et les navettes Havaş", es: "Fácil acceso en tranvía AntRay (T1A) y autobuses Havaş", it: "Facile accesso con il tram AntRay (T1A) e navette Havaş" },
          { tr: "İç hatlar ve iki dış hat terminali bulunur", en: "One domestic and two international terminals", nl: "Eén binnenlandse en twee internationale terminals", de: "Ein Inlands- und zwei internationale Terminals", fr: "Un terminal domestique et deux terminaux internationaux", es: "Una terminal nacional y dos internacionales", it: "Un terminal nazionale e due internazionali" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · sezon ipucu", en: "Güneş · season tip", nl: "Güneş · seizoenstip", de: "Güneş · Saisontipp", fr: "Güneş · conseil saison", es: "Güneş · consejo de temporada", it: "Güneş · consiglio stagione" },
        quote: { tr: "“Mayıs ve Ekim'de deniz hâlâ ılık, biletler ise yaza göre daha sakin.”", en: "“In May and October the sea is still warm and fares are calmer.”", nl: "“In mei en oktober is de zee nog warm en zijn tickets rustiger geprijsd.”", de: "“Im Mai und Oktober ist das Meer noch warm und die Preise sind entspannter.”", fr: "“En mai et octobre la mer reste douce et les tarifs sont plus calmes.”", es: "“En mayo y octubre el mar sigue templado y las tarifas son más bajas.”", it: "“A maggio e ottobre il mare è ancora caldo e i prezzi sono più tranquilli.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "ADB", "DLM", "BJV", "ESB"],
  },

  ADB: {
    illustration: "izmir",
    heroBg: "#D7ECFF",
    airportsShort: "ADB",
    airports: [
      {
        code: "ADB",
        name: { tr: "Adnan Menderes Havalimanı", en: "Adnan Menderes Airport", nl: "Luchthaven Adnan Menderes", de: "Flughafen Adnan Menderes", fr: "Aéroport Adnan Menderes", es: "Aeropuerto Adnan Menderes", it: "Aeroporto Adnan Menderes" },
        side: { tr: "Gaziemir · güney", en: "Gaziemir · south", nl: "Gaziemir · zuid", de: "Gaziemir · Süden", fr: "Gaziemir · sud", es: "Gaziemir · sur", it: "Gaziemir · sud" },
        tone: "ink",
        facts: [
          { tr: "İzmir şehir merkezine yaklaşık 18 km", en: "About 18 km to central Izmir", nl: "Ongeveer 18 km naar het centrum van Izmir", de: "Etwa 18 km bis ins Zentrum von Izmir", fr: "Environ 18 km du centre d'Izmir", es: "Unos 18 km hasta el centro de Esmirna", it: "Circa 18 km dal centro di Smirne" },
          { tr: "İZBAN banliyö treni terminalden merkeze doğrudan gider", en: "İZBAN commuter train connects directly to the centre", nl: "De İZBAN-trein rijdt rechtstreeks naar het centrum", de: "Die İZBAN-S-Bahn fährt direkt ins Stadtzentrum", fr: "Le train İZBAN relie directement le terminal au centre", es: "El tren İZBAN conecta directamente con el centro", it: "Il treno İZBAN collega direttamente al centro" },
          { tr: "Çeşme, Alaçatı ve Kuşadası servisleri terminal çıkışından kalkar", en: "Shuttles to Çeşme, Alaçatı and Kuşadası depart right outside", nl: "Bussen naar Çeşme, Alaçatı en Kuşadası vertrekken voor de terminal", de: "Shuttles nach Çeşme, Alaçatı und Kuşadası starten am Terminal", fr: "Navettes vers Çeşme, Alaçatı et Kuşadası devant le terminal", es: "Autobuses a Çeşme, Alaçatı y Kuşadası frente a la terminal", it: "Navette per Çeşme, Alaçatı e Kuşadası fuori dal terminal" },
        ],
      },
    ],
    tips: [
      {
        character: "marti",
        role: { tr: "Martı · Ege rehberi", en: "Martı · Aegean guide", nl: "Martı · Egeïsche gids", de: "Martı · Ägäis-Guide", fr: "Martı · guide Égée", es: "Martı · guía del Egeo", it: "Martı · guida Egeo" },
        quote: { tr: "“Kordon'da gün batımı ve sabah boyozu olmadan İzmir eksik kalır.”", en: "“Sunset at Kordon and a morning boyoz make Izmir complete.”", nl: "“Zonsondergang op de Kordon en een verse boyoz horen bij Izmir.”", de: "“Sonnenuntergang am Kordon und Boyoz am Morgen gehören zu Izmir.”", fr: "“Coucher de soleil sur le Kordon et boyoz du matin : un classique.”", es: "“Atardecer en Kordon y un boyoz por la mañana completan el viaje.”", it: "“Tramonto sul Kordon e boyoz al mattino rendono Smirne unica.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "AYT", "BJV", "DLM", "ESB"],
  },

  DLM: {
    illustration: "dalaman",
    heroBg: "#D7ECFF",
    airportsShort: "DLM",
    airports: [
      {
        code: "DLM",
        name: { tr: "Dalaman Havalimanı", en: "Dalaman Airport", nl: "Luchthaven Dalaman", de: "Flughafen Dalaman", fr: "Aéroport de Dalaman", es: "Aeropuerto de Dalaman", it: "Aeroporto di Dalaman" },
        side: { tr: "Muğla · güneybatı", en: "Muğla · southwest", nl: "Muğla · zuidwest", de: "Muğla · Südwesten", fr: "Muğla · sud-ouest", es: "Muğla · suroeste", it: "Muğla · sud-ovest" },
        tone: "ink",
        facts: [
          { tr: "Fethiye'ye yaklaşık 50 km, Marmaris'e 95 km", en: "About 50 km to Fethiye, 95 km to Marmaris", nl: "Ongeveer 50 km naar Fethiye, 95 km naar Marmaris", de: "Etwa 50 km nach Fethiye, 95 km nach Marmaris", fr: "Environ 50 km jusqu'à Fethiye, 95 km jusqu'à Marmaris", es: "Unos 50 km a Fethiye y 95 km a Marmaris", it: "Circa 50 km da Fethiye, 95 km da Marmaris" },
          { tr: "MUTTAŞ ve Havaş servisleri Fethiye ile Marmaris'e düzenli gider", en: "MUTTAŞ and Havaş shuttles run regularly to Fethiye and Marmaris", nl: "MUTTAŞ- en Havaş-bussen rijden regelmatig naar Fethiye en Marmaris", de: "MUTTAŞ- und Havaş-Busse fahren regelmäßig nach Fethiye und Marmaris", fr: "Navettes MUTTAŞ et Havaş régulières vers Fethiye et Marmaris", es: "Autobuses MUTTAŞ y Havaş regulares a Fethiye y Marmaris", it: "Navette MUTTAŞ e Havaş regolari per Fethiye e Marmaris" },
          { tr: "Nisan–Ekim arasında direkt Avrupa seferleri yoğunlaşır", en: "Direct European flights peak from April to October", nl: "Directe vluchten uit Europa pieken van april tot oktober", de: "Direktflüge aus Europa sind von April bis Oktober am häufigsten", fr: "Les vols directs européens sont nombreux d'avril à octobre", es: "Los vuelos directos europeos abundan de abril a octubre", it: "I voli diretti europei si concentrano da aprile a ottobre" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · tatil notu", en: "Güneş · holiday tip", nl: "Güneş · vakantietip", de: "Güneş · Urlaubstipp", fr: "Güneş · conseil séjour", es: "Güneş · consejo de viaje", it: "Güneş · consiglio vacanza" },
        quote: { tr: "“Ölüdeniz ve Göcek koyları için Haziran ve Eylül hem sıcak hem sakin.”", en: "“For Ölüdeniz and Göcek bays, June and September are warm and peaceful.”", nl: "“Voor Ölüdeniz en Göcek zijn juni en september warm en rustig.”", de: "“Für Ölüdeniz und Göcek sind Juni und September warm und ruhig.”", fr: "“Pour Ölüdeniz et Göcek, juin et septembre allient chaleur et calme.”", es: "“Para Ölüdeniz y Göcek, junio y septiembre son cálidos y tranquilos.”", it: "“Per Ölüdeniz e Göcek, giugno e settembre sono caldi e tranquilli.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["AYT", "BJV", "ADB", "IST"],
  },

  ESB: {
    illustration: "ankara",
    heroBg: "#FFE2C6",
    airportsShort: "ESB",
    airports: [
      {
        code: "ESB",
        name: { tr: "Ankara Esenboğa Havalimanı", en: "Ankara Esenboğa Airport", nl: "Luchthaven Ankara Esenboğa", de: "Flughafen Ankara Esenboğa", fr: "Aéroport d'Ankara Esenboğa", es: "Aeropuerto de Ankara Esenboğa", it: "Aeroporto di Ankara Esenboğa" },
        side: { tr: "Kuzeydoğu · Akyurt", en: "Northeast · Akyurt", nl: "Noordoosten · Akyurt", de: "Nordosten · Akyurt", fr: "Nord-est · Akyurt", es: "Noreste · Akyurt", it: "Nord-est · Akyurt" },
        tone: "ink",
        facts: [
          { tr: "Kızılay ve Ulus merkeze yaklaşık 28 km", en: "About 28 km to Kızılay and Ulus centre", nl: "Ongeveer 28 km naar het centrum (Kızılay/Ulus)", de: "Etwa 28 km ins Zentrum (Kızılay/Ulus)", fr: "Environ 28 km jusqu'au centre (Kızılay/Ulus)", es: "Unos 28 km al centro (Kızılay/Ulus)", it: "Circa 28 km dal centro (Kızılay/Ulus)" },
          { tr: "EGO 442 ve AnkaraAir otobüsleri Kızılay ile AŞTİ'ye gider", en: "EGO 442 and AnkaraAir buses run to Kızılay and AŞTİ", nl: "EGO 442- en AnkaraAir-bussen rijden naar Kızılay en AŞTİ", de: "EGO 442- und AnkaraAir-Busse fahren nach Kızılay und AŞTİ", fr: "Bus EGO 442 et AnkaraAir vers Kızılay et AŞTİ", es: "Autobuses EGO 442 y AnkaraAir a Kızılay y AŞTİ", it: "Autobus EGO 442 e AnkaraAir per Kızılay e AŞTİ" },
          { tr: "AJet, SunExpress ve Pegasus'un Avrupa bağlantıları yoğundur", en: "Strong European connections via AJet, SunExpress and Pegasus", nl: "Veel Europese verbindingen met AJet, SunExpress en Pegasus", de: "Viele Europa-Verbindungen mit AJet, SunExpress und Pegasus", fr: "Nombreuses liaisons européennes avec AJet, SunExpress et Pegasus", es: "Buenas conexiones europeas con AJet, SunExpress y Pegasus", it: "Ottimi collegamenti europei con AJet, SunExpress e Pegasus" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · hava durumu", en: "Güneş · weather", nl: "Güneş · het weer", de: "Güneş · das Wetter", fr: "Güneş · la météo", es: "Güneş · el tiempo", it: "Güneş · meteo" },
        quote: { tr: "“Ankara akşamları yazın bile serinler; çantana ince bir hırka at.”", en: "“Ankara evenings cool down even in summer — pack a light layer.”", nl: "“Avonden in Ankara koelen zelfs in de zomer af — neem een vest mee.”", de: "“Abends kühlt es in Ankara selbst im Sommer ab — nimm eine leichte Jacke mit.”", fr: "“Les soirées à Ankara rafraîchissent même en été : prends une veste légère.”", es: "“Las noches en Ankara refrescan incluso en verano; lleva una chaqueta ligera.”", it: "“Le sere ad Ankara rinfrescano anche in estate: porta una giacca leggera.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "ASR", "ADB", "AYT", "GZT"],
  },

  BJV: {
    illustration: "bodrum",
    heroBg: "#BFE3FF",
    airportsShort: "BJV",
    airports: [
      {
        code: "BJV",
        name: { tr: "Milas–Bodrum Havalimanı", en: "Milas–Bodrum Airport", nl: "Luchthaven Milas–Bodrum", de: "Flughafen Milas–Bodrum", fr: "Aéroport de Milas–Bodrum", es: "Aeropuerto de Milas–Bodrum", it: "Aeroporto di Milas–Bodrum" },
        side: { tr: "Muğla · yarımada girişi", en: "Muğla · peninsula gateway", nl: "Muğla · toegang tot het schiereiland", de: "Muğla · Tor zur Halbinsel", fr: "Muğla · entrée de la péninsule", es: "Muğla · acceso a la península", it: "Muğla · porta della penisola" },
        tone: "ink",
        facts: [
          { tr: "Bodrum merkeze yaklaşık 36 km (~40 dk)", en: "About 36 km (~40 min) to Bodrum centre", nl: "Ongeveer 36 km (~40 min) naar Bodrum centrum", de: "Etwa 36 km (~40 Min.) ins Zentrum von Bodrum", fr: "Environ 36 km (~40 min) du centre de Bodrum", es: "Unos 36 km (~40 min) al centro de Bodrum", it: "Circa 36 km (~40 min) dal centro di Bodrum" },
          { tr: "MUTTAŞ ve Havaş otobüsleri doğrudan Bodrum Otogarı'na gider", en: "MUTTAŞ and Havaş shuttles go straight to Bodrum bus station", nl: "MUTTAŞ- en Havaş-bussen rijden direct naar het busstation van Bodrum", de: "MUTTAŞ- und Havaş-Busse fahren direkt zum Busbahnhof Bodrum", fr: "Navettes MUTTAŞ et Havaş directes vers la gare routière de Bodrum", es: "Autobuses MUTTAŞ y Havaş directos a la estación de Bodrum", it: "Navette MUTTAŞ e Havaş dirette alla stazione di Bodrum" },
          { tr: "Mayıs–Ekim arasında Hollanda ve Almanya'dan direkt seferler artar", en: "Direct flights from the Netherlands and Germany run May–October", nl: "Directe vluchten vanuit Nederland en Duitsland vliegen van mei t/m oktober", de: "Direktflüge aus Deutschland und den Niederlanden von Mai bis Oktober", fr: "Vols directs depuis les Pays-Bas et l'Allemagne de mai à octobre", es: "Vuelos directos desde Países Bajos y Alemania de mayo a octubre", it: "Voli diretti da Paesi Bassi e Germania da maggio a ottobre" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · tatil notu", en: "Güneş · holiday tip", nl: "Güneş · vakantietip", de: "Güneş · Urlaubstipp", fr: "Güneş · conseil séjour", es: "Güneş · consejo de viaje", it: "Güneş · consiglio vacanza" },
        quote: { tr: "“Eylül ve Ekim'de Bodrum'da deniz hâlâ sıcak, otel ve bilet fiyatları daha sakin.”", en: "“In September and October the sea is still warm and fares are calmer.”", nl: "“In september en oktober is de zee nog warm en zijn tickets rustiger geprijsd.”", de: "“Im September und Oktober ist das Meer noch warm und die Preise entspannter.”", fr: "“En septembre et octobre, la mer reste chaude et les tarifs plus doux.”", es: "“En septiembre y octubre el mar sigue cálido y los precios bajan.”", it: "“A settembre e ottobre il mare è ancora caldo e i prezzi più bassi.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["DLM", "ADB", "AYT", "IST"],
  },

  ASR: {
    illustration: "kayseri",
    heroBg: "#D7ECFF",
    airportsShort: "ASR",
    airports: [
      {
        code: "ASR",
        name: { tr: "Kayseri Erkilet Havalimanı", en: "Kayseri Erkilet Airport", nl: "Luchthaven Kayseri Erkilet", de: "Flughafen Kayseri Erkilet", fr: "Aéroport de Kayseri Erkilet", es: "Aeropuerto de Kayseri Erkilet", it: "Aeroporto di Kayseri Erkilet" },
        side: { tr: "Şehir merkezine 5 km", en: "5 km from city centre", nl: "5 km van het centrum", de: "5 km vom Stadtzentrum", fr: "À 5 km du centre-ville", es: "A 5 km del centro", it: "A 5 km dal centro" },
        tone: "ink",
        facts: [
          { tr: "Şehir merkezine taksi ve belediye otobüsüyle 15 dk", en: "15 min to the centre by taxi or city bus", nl: "15 min naar het centrum per taxi of stadsbus", de: "15 Min. ins Zentrum per Taxi oder Stadtbus", fr: "15 min du centre en taxi ou bus municipal", es: "15 min al centro en taxi o autobús urbano", it: "15 min dal centro in taxi o autobus" },
          { tr: "Kapadokya (Göreme/Ürgüp) araçla yaklaşık 1 saat, Erciyes Kayak Merkezi 35 dk", en: "Cappadocia ~1 h by car; Mount Erciyes ski resort 35 min", nl: "Cappadocië ~1 uur rijden; skigebied Erciyes 35 min", de: "Kappadokien ~1 Std. mit dem Auto; Skigebiet Erciyes 35 Min.", fr: "Cappadoce à ~1 h en voiture ; station de ski d'Erciyes à 35 min", es: "Capadocia a ~1 h en coche; estación de Erciyes a 35 min", it: "Cappadocia a ~1 ora in auto; piste di Erciyes a 35 min" },
          { tr: "Yaz sezonunda Amsterdam, Rotterdam ve Düsseldorf'tan direkt seferler bulunur", en: "Summer direct flights operate from Amsterdam, Rotterdam and Düsseldorf", nl: "In de zomer zijn er directe vluchten vanaf Amsterdam, Rotterdam en Düsseldorf", de: "Im Sommer Direktflüge ab Amsterdam, Rotterdam und Düsseldorf", fr: "Vols directs en été depuis Amsterdam, Rotterdam et Düsseldorf", es: "Vuelos directos en verano desde Ámsterdam, Róterdam y Düsseldorf", it: "Voli diretti in estate da Amsterdam, Rotterdam e Düsseldorf" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · sezon notu", en: "Güneş · season tip", nl: "Güneş · seizoentip", de: "Güneş · Saisontipp", fr: "Güneş · conseil saison", es: "Güneş · consejo de temporada", it: "Güneş · consiglio stagione" },
        quote: { tr: "“Kapadokya için Nisan–Mayıs, Erciyes'te kayak için Ocak–Mart en keyifli aylar.”", en: "“April–May for Cappadocia; January–March for skiing on Erciyes.”", nl: "“April–mei voor Cappadocië; januari–maart om te skiën op de Erciyes.”", de: "“April–Mai für Kappadokien; Januar–März zum Skifahren am Erciyes.”", fr: "“Avril–mai pour la Cappadoce ; janvier–mars pour skier sur l'Erciyes.”", es: "“Abril–mayo para Capadocia; enero–marzo para esquiar en Erciyes.”", it: "“Aprile–maggio per la Cappadocia; gennaio–marzo per sciare sull'Erciyes.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["ESB", "IST", "GZT", "AYT"],
  },

  GZT: {
    illustration: "gaziantep",
    heroBg: "#FFE8B8",
    airportsShort: "GZT",
    airports: [
      {
        code: "GZT",
        name: { tr: "Gaziantep Oğuzeli Havalimanı", en: "Gaziantep Oğuzeli Airport", nl: "Luchthaven Gaziantep Oğuzeli", de: "Flughafen Gaziantep Oğuzeli", fr: "Aéroport de Gaziantep Oğuzeli", es: "Aeropuerto de Gaziantep Oğuzeli", it: "Aeroporto di Gaziantep Oğuzeli" },
        side: { tr: "Merkeze 20 km · güneydoğu", en: "20 km southeast of centre", nl: "20 km ten zuidoosten van het centrum", de: "20 km südöstlich des Zentrums", fr: "À 20 km au sud-est du centre", es: "A 20 km al sureste del centro", it: "A 20 km a sud-est del centro" },
        tone: "ink",
        facts: [
          { tr: "Havaş servisleri tüm uçuş inişlerine göre şehir merkezine kalkar (~30 dk)", en: "Havaş shuttles meet arriving flights to the city centre (~30 min)", nl: "Havaş-bussen sluiten aan op vluchten naar het centrum (~30 min)", de: "Havaş-Busse fahren passend zu den Flügen ins Zentrum (~30 Min.)", fr: "Navettes Havaş calées sur les arrivées vers le centre (~30 min)", es: "Autobuses Havaş coordinados con los vuelos al centro (~30 min)", it: "Navette Havaş in coincidenza con i voli verso il centro (~30 min)" },
          { tr: "Şanlıurfa ve Kahramanmaraş çevresine karayoluyla kolay bağlantı", en: "Easy road access to Şanlıurfa and Kahramanmaraş", nl: "Goede wegverbinding met Şanlıurfa en Kahramanmaraş", de: "Gute Straßenanbindung nach Şanlıurfa und Kahramanmaraş", fr: "Accès routier facile vers Şanlıurfa et Kahramanmaraş", es: "Fácil acceso por carretera a Şanlıurfa y Kahramanmaraş", it: "Facile collegamento stradale con Şanlıurfa e Kahramanmaraş" },
          { tr: "İstanbul (IST/SAW) üzerinden yıl boyu sık aktarma, yazın Avrupa direkt seferleri", en: "Frequent year-round connections via Istanbul plus summer direct Europe flights", nl: "Het hele jaar via Istanbul, plus directe zomer-vluchten vanuit Europa", de: "Ganzjährig über Istanbul sowie direkte Sommerflüge aus Europa", fr: "Correspondances fréquentes via Istanbul et vols directs européens l'été", es: "Conexiones todo el año vía Estambul y vuelos directos en verano", it: "Collegamenti tutto l'anno via Istanbul e voli diretti europei in estate" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · seyahat notu", en: "Güneş · travel tip", nl: "Güneş · reistip", de: "Güneş · Reisetipp", fr: "Güneş · conseil voyage", es: "Güneş · consejo de viaje", it: "Güneş · consiglio viaggio" },
        quote: { tr: "“Gaziantep mutfağı ve Zeugma Müzesi için ilkbahar ve sonbahar en rahat dönem.”", en: "“Spring and autumn are the most comfortable seasons for Gaziantep.”", nl: "“Voorjaar en najaar zijn het fijnst voor een bezoek aan Gaziantep.”", de: "“Frühling und Herbst sind die angenehmsten Zeiten für Gaziantep.”", fr: "“Le printemps et l'automne sont les meilleures saisons pour Gaziantep.”", es: "“Primavera y otoño son las mejores épocas para visitar Gaziantep.”", it: "“Primavera e autunno sono le stagioni più piacevoli per Gaziantep.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "ESB", "ASR", "AYT"],
  },

  TZX: {
    illustration: "trabzon",
    heroBg: "#D8F1E2",
    airportsShort: "TZX",
    airports: [
      {
        code: "TZX",
        name: { tr: "Trabzon Havalimanı", en: "Trabzon Airport", nl: "Luchthaven Trabzon", de: "Flughafen Trabzon", fr: "Aéroport de Trabzon", es: "Aeropuerto de Trabzon", it: "Aeroporto di Trabzon" },
        side: { tr: "Kıyı şeridi · merkeze 6 km", en: "Coastline · 6 km to centre", nl: "Kustlijn · 6 km naar het centrum", de: "Küstenstraße · 6 km ins Zentrum", fr: "Bord de mer · à 6 km du centre", es: "Costa · a 6 km del centro", it: "Costa · a 6 km dal centro" },
        tone: "ink",
        facts: [
          { tr: "Meydan'a dolmuş, Havaş ve taksiyle 10–15 dk", en: "10–15 min to Meydan by dolmuş, Havaş or taxi", nl: "10–15 min naar Meydan met dolmuş, Havaş of taxi", de: "10–15 Min. zum Meydan mit Dolmuş, Havaş oder Taxi", fr: "10–15 min de Meydan en dolmuş, Havaş ou taxi", es: "10–15 min a Meydan en dolmuş, Havaş o taxi", it: "10–15 min da Meydan in dolmuş, Havaş o taxi" },
          { tr: "Rize, Uzungöl ve Sümela Manastırı için en yakın ana havalimanı", en: "Main gateway to Uzungöl, Sümela Monastery and Rize", nl: "Belangrijkste toegangspoort voor Uzungöl, Sümela en Rize", de: "Wichtigstes Tor zu Uzungöl, dem Sümela-Kloster und Rize", fr: "Porte d'entrée principale vers Uzungöl, Sümela et Rize", es: "Puerta principal a Uzungöl, el monasterio de Sümela y Rize", it: "Porta principale per Uzungöl, il monastero di Sümela e Rize" },
          { tr: "Yazın Düsseldorf ve Amsterdam'dan direkt, yıl boyu İstanbul üzerinden sık sefer", en: "Direct summer flights from Düsseldorf/Amsterdam; year-round via Istanbul", nl: "In de zomer direct vanaf Düsseldorf/Amsterdam; hele jaar via Istanbul", de: "Im Sommer direkt ab Düsseldorf/Amsterdam; ganzjährig über Istanbul", fr: "Vols directs l'été depuis Düsseldorf/Amsterdam ; toute l'année via Istanbul", es: "Directos en verano desde Düsseldorf/Ámsterdam; todo el año vía Estambul", it: "Diretti in estate da Düsseldorf/Amsterdam; tutto l'anno via Istanbul" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · hava durumu", en: "Güneş · weather", nl: "Güneş · het weer", de: "Güneş · das Wetter", fr: "Güneş · la météo", es: "Güneş · el tiempo", it: "Güneş · meteo" },
        quote: { tr: "“Karadeniz yaylaları yazın bile yağmurlu olabilir; hafif bir yağmurluk hayat kurtarır.”", en: "“Black Sea highlands can rain even in summer — pack a light rain jacket.”", nl: "“In de hooglanden van de Zwarte Zee kan het ook 's zomers regenen — neem een regenjasje mee.”", de: "“Im Schwarzmeer-Hochland regnet es selbst im Sommer mal — Regenjacke einpacken.”", fr: "“Sur les plateaux de la mer Noire, une averse arrive vite même en été : prends un coupe-vent.”", es: "“En las montañas del mar Negro llueve incluso en verano; lleva chubasquero.”", it: "“Sugli altipiani del Mar Nero può piovere anche in estate: porta un k-way.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "ESB", "ASR", "GZT"],
  },

  KYA: {
    illustration: "konya",
    heroBg: "#FFF1C9",
    airportsShort: "KYA",
    airports: [
      {
        code: "KYA",
        name: { tr: "Konya Havalimanı", en: "Konya Airport", nl: "Luchthaven Konya", de: "Flughafen Konya", fr: "Aéroport de Konya", es: "Aeropuerto de Konya", it: "Aeroporto di Konya" },
        side: { tr: "Merkeze 18 km · Selçuklu", en: "18 km north · Selçuklu", nl: "18 km ten noorden · Selçuklu", de: "18 km nördlich · Selçuklu", fr: "À 18 km au nord · Selçuklu", es: "A 18 km al norte · Selçuklu", it: "A 18 km a nord · Selçuklu" },
        tone: "ink",
        facts: [
          { tr: "Havaş otobüsleri her uçuş sonrası şehir merkezine gider (~30 dk)", en: "Havaş shuttles meet every flight to the city centre (~30 min)", nl: "Havaş-bussen rijden na elke vlucht naar het centrum (~30 min)", de: "Havaş-Busse fahren nach jedem Flug ins Zentrum (~30 Min.)", fr: "Navettes Havaş vers le centre après chaque vol (~30 min)", es: "Autobuses Havaş al centro tras cada vuelo (~30 min)", it: "Navette Havaş per il centro dopo ogni volo (~30 min)" },
          { tr: "Hollanda (Amsterdam/Rotterdam) ve Almanya'dan yazın direkt, yıl boyu İstanbul aktarmalı uçuşlar", en: "Direct summer flights from the Netherlands & Germany; year-round via Istanbul", nl: "Directe zomervluchten vanuit Nederland & Duitsland; hele jaar via Istanbul", de: "Direkte Sommerflüge aus den Niederlanden & Deutschland; ganzjährig über Istanbul", fr: "Vols directs l'été depuis les Pays-Bas et l'Allemagne ; toute l'année via Istanbul", es: "Directos en verano desde Países Bajos y Alemania; todo el año vía Estambul", it: "Diretti in estate da Paesi Bassi e Germania; tutto l'anno via Istanbul" },
          { tr: "Yüksek Hızlı Tren (YHT) ile Ankara ve İstanbul'a kolay devam bağlantısı", en: "Easy high-speed train (YHT) connections to Ankara and Istanbul", nl: "Goede hogesnelheidstrein (YHT) naar Ankara en Istanbul", de: "Gute Hochgeschwindigkeitszug-Anbindung (YHT) nach Ankara und Istanbul", fr: "Liaison TGV (YHT) rapide vers Ankara et Istanbul", es: "Conexión en tren de alta velocidad (YHT) a Ankara y Estambul", it: "Collegamento alta velocità (YHT) per Ankara e Istanbul" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · hava durumu", en: "Güneş · weather", nl: "Güneş · het weer", de: "Güneş · das Wetter", fr: "Güneş · la météo", es: "Güneş · el tiempo", it: "Güneş · meteo" },
        quote: { tr: "“Konya'da kışlar soğuk, yaz akşamları ferah olur; mevsime göre katmanlı giyin.”", en: "“Winters are crisp and summer nights are breezy — pack layers.”", nl: "“Winters zijn koud en zomeravonden fris — kleed je in laagjes.”", de: "“Winter sind kalt und Sommerabende frisch — Zwiebellook einpacken.”", fr: "“Les hivers sont froids et les soirs d'été frais : pense aux couches.”", es: "“Los inviernos son fríos y las noches de verano frescas; lleva capas.”", it: "“Inverni freddi e sere estive fresche: vestiti a strati.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["ESB", "ASR", "AYT", "IST"],
  },

  SZF: {
    illustration: "samsun",
    heroBg: "#D8F1E2",
    airportsShort: "SZF",
    airports: [
      {
        code: "SZF",
        name: { tr: "Samsun Çarşamba Havalimanı", en: "Samsun Çarşamba Airport", nl: "Luchthaven Samsun Çarşamba", de: "Flughafen Samsun Çarşamba", fr: "Aéroport de Samsun Çarşamba", es: "Aeropuerto de Samsun Çarşamba", it: "Aeroporto di Samsun Çarşamba" },
        side: { tr: "Merkeze 25 km · doğu", en: "25 km east of centre", nl: "25 km ten oosten van het centrum", de: "25 km östlich des Zentrums", fr: "À 25 km à l'est du centre", es: "A 25 km al este del centro", it: "A 25 km a est del centro" },
        tone: "ink",
        facts: [
          { tr: "BAFAŞ servis otobüsleri Samsun merkez ve Bafra yönüne düzenli kalkar", en: "BAFAŞ shuttle buses connect the airport to Samsun centre and Bafra", nl: "BAFAŞ-bussen verbinden de luchthaven met Samsun centrum en Bafra", de: "BAFAŞ-Shuttlebusse fahren ins Zentrum von Samsun und nach Bafra", fr: "Navettes BAFAŞ vers le centre de Samsun et Bafra", es: "Autobuses BAFAŞ al centro de Samsun y Bafra", it: "Navette BAFAŞ per il centro di Samsun e Bafra" },
          { tr: "Ordu, Sinop ve Amasya çevresi için pratik Karadeniz giriş noktası", en: "Convenient Black Sea gateway for Amasya, Sinop and Ordu", nl: "Handige toegangspoort aan de Zwarte Zee voor Amasya, Sinop en Ordu", de: "Praktischer Zugang am Schwarzen Meer für Amasya, Sinop und Ordu", fr: "Porte d'accès pratique sur la mer Noire pour Amasya, Sinop et Ordu", es: "Acceso cómodo en el mar Negro hacia Amasya, Sinop y Ordu", it: "Comodo scalo sul Mar Nero per Amasya, Sinop e Ordu" },
          { tr: "Düsseldorf'tan sezonluk direkt, yıl boyu İstanbul (IST/SAW) üzerinden sık bağlantı", en: "Seasonal direct flights from Düsseldorf; frequent year-round flights via Istanbul", nl: "Seizoensgebonden direct vanaf Düsseldorf; hele jaar via Istanbul", de: "Saisonal direkt ab Düsseldorf; ganzjährig über Istanbul", fr: "Directs saisonniers depuis Düsseldorf ; toute l'année via Istanbul", es: "Directos de temporada desde Düsseldorf; todo el año vía Estambul", it: "Diretti stagionali da Düsseldorf; tutto l'anno via Istanbul" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · hava durumu", en: "Güneş · weather", nl: "Güneş · het weer", de: "Güneş · das Wetter", fr: "Güneş · la météo", es: "Güneş · el tiempo", it: "Güneş · meteo" },
        quote: { tr: "“Samsun sahili Haziran–Eylül arası en güneşli dönemini yaşar.”", en: "“The Samsun coast is sunniest between June and September.”", nl: "“De kust van Samsun is het zonnigst van juni tot september.”", de: "“Die Küste von Samsun ist von Juni bis September am sonnigsten.”", fr: "“La côte de Samsun est la plus ensoleillée de juin à septembre.”", es: "“La costa de Samsun disfruta más sol entre junio y septiembre.”", it: "“La costa di Samsun è più soleggiata da giugno a settembre.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["TZX", "IST", "ESB", "ASR"],
  },

  ADA: {
    illustration: "adana",
    heroBg: "#FFE2C6",
    airportsShort: "ADA · COV",
    airports: [
      {
        code: "ADA",
        name: { tr: "Çukurova / Adana Bölgesi", en: "Çukurova / Adana Region", nl: "Regio Çukurova / Adana", de: "Region Çukurova / Adana", fr: "Région de Çukurova / Adana", es: "Región de Çukurova / Adana", it: "Regione di Çukurova / Adana" },
        side: { tr: "Adana & Mersin girişi", en: "Gateway to Adana & Mersin", nl: "Toegang tot Adana & Mersin", de: "Tor zu Adana & Mersin", fr: "Accès à Adana & Mersin", es: "Acceso a Adana y Mersin", it: "Accesso ad Adana e Mersin" },
        tone: "ink",
        facts: [
          { tr: "Adana ve Mersin merkezine Havaş servisleriyle direkt ulaşım", en: "Direct Havaş shuttles to both Adana and Mersin centres", nl: "Directe Havaş-bussen naar zowel Adana als Mersin", de: "Direkte Havaş-Busse nach Adana und Mersin", fr: "Navettes Havaş directes vers Adana et Mersin", es: "Autobuses Havaş directos a Adana y Mersin", it: "Navette Havaş dirette per Adana e Mersin" },
          { tr: "SunExpress, Pegasus, AJet ve Turkish Airlines'ın Avrupa bağlantıları", en: "European connections with SunExpress, Pegasus, AJet and Turkish Airlines", nl: "Europese verbindingen met SunExpress, Pegasus, AJet en Turkish Airlines", de: "Europa-Verbindungen mit SunExpress, Pegasus, AJet und Turkish Airlines", fr: "Liaisons européennes via SunExpress, Pegasus, AJet et Turkish Airlines", es: "Conexiones europeas con SunExpress, Pegasus, AJet y Turkish Airlines", it: "Collegamenti europei con SunExpress, Pegasus, AJet e Turkish Airlines" },
          { tr: "İlkbahar ve sonbahar sıcaklığı 25 °C civarında, yaz ayları çok sıcaktır", en: "Spring and autumn average ~25 °C; July–August are very hot", nl: "Voor- en najaar rond 25 °C; juli en augustus zijn erg heet", de: "Frühling und Herbst ca. 25 °C; Juli–August sind sehr heiß", fr: "Printemps et automne autour de 25 °C ; été très chaud", es: "Primavera y otoño rondan los 25 °C; verano muy caluroso", it: "Primavera e autunno sui 25 °C; estate molto calda" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · seyahat notu", en: "Güneş · travel tip", nl: "Güneş · reistip", de: "Güneş · Reisetipp", fr: "Güneş · conseil voyage", es: "Güneş · consejo de viaje", it: "Güneş · consiglio viaggio" },
        quote: { tr: "“Adana ve Mersin için Nisan–Mayıs ve Ekim ayları hem ılık hem keyifli.”", en: "“April–May and October are the most pleasant months for Adana and Mersin.”", nl: "“April–mei en oktober zijn het aangenaamst voor Adana en Mersin.”", de: "“April–Mai und Oktober sind die angenehmsten Monate für Adana und Mersin.”", fr: "“Avril–mai et octobre sont les mois les plus agréables pour Adana et Mersin.”", es: "“Abril–mayo y octubre son los meses más agradables para Adana y Mersin.”", it: "“Aprile–maggio e ottobre sono i mesi più piacevoli per Adana e Mersin.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["GZT", "AYT", "ESB", "IST"],
  },

  MLX: {
    illustration: "malatya",
    heroBg: "#FFE8B8",
    airportsShort: "MLX",
    airports: [
      {
        code: "MLX",
        name: { tr: "Malatya Erhaç Havalimanı", en: "Malatya Erhaç Airport", nl: "Luchthaven Malatya Erhaç", de: "Flughafen Malatya Erhaç", fr: "Aéroport de Malatya Erhaç", es: "Aeropuerto de Malatya Erhaç", it: "Aeroporto di Malatya Erhaç" },
        side: { tr: "Merkeze 34 km · batı", en: "34 km west of centre", nl: "34 km ten westen van het centrum", de: "34 km westlich des Zentrums", fr: "À 34 km à l'ouest du centre", es: "A 34 km al oeste del centro", it: "A 34 km a ovest del centro" },
        tone: "ink",
        facts: [
          { tr: "MOTAŞ ve Havaş servisleri iniş saatlerine göre merkeze gider (~35 dk)", en: "MOTAŞ and Havaş shuttles match flight arrivals (~35 min to centre)", nl: "MOTAŞ- en Havaş-bussen sluiten aan op vluchten (~35 min naar centrum)", de: "MOTAŞ- und Havaş-Busse fahren passend zu Ankünften (~35 Min.)", fr: "Navettes MOTAŞ et Havaş calées sur les arrivées (~35 min)", es: "Autobuses MOTAŞ y Havaş coordinados con los vuelos (~35 min)", it: "Navette MOTAŞ e Havaş in coincidenza con i voli (~35 min)" },
          { tr: "İstanbul (IST/SAW) ve Ankara (ESB) üzerinden yıl boyu günlük bağlantılar", en: "Daily year-round connections via Istanbul (IST/SAW) and Ankara (ESB)", nl: "Dagelijkse verbindingen via Istanbul (IST/SAW) en Ankara (ESB)", de: "Tägliche Verbindungen über Istanbul (IST/SAW) und Ankara (ESB)", fr: "Liaisons quotidiennes via Istanbul (IST/SAW) et Ankara (ESB)", es: "Conexiones diarias vía Estambul (IST/SAW) y Ankara (ESB)", it: "Collegamenti giornalieri via Istanbul (IST/SAW) e Ankara (ESB)" },
          { tr: "Yaz sezonunda Düsseldorf ve Frankfurt'tan sezonluk direkt uçuşlar bulunur", en: "Seasonal direct flights from Düsseldorf and Frankfurt in summer", nl: "In de zomer seizoensgebonden directe vluchten vanaf Düsseldorf en Frankfurt", de: "Im Sommer saisonale Direktflüge ab Düsseldorf und Frankfurt", fr: "Vols directs saisonniers l'été depuis Düsseldorf et Francfort", es: "Vuelos directos de verano desde Düsseldorf y Fráncfort", it: "Voli diretti estivi da Düsseldorf e Francoforte" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · sezon notu", en: "Güneş · season tip", nl: "Güneş · seizoentip", de: "Güneş · Saisontipp", fr: "Güneş · conseil saison", es: "Güneş · consejo de temporada", it: "Güneş · consiglio stagione" },
        quote: { tr: "“Kayısı hasadı Temmuz'da; Mayıs–Eylül arası Malatya'ya gitmek için en güzel dönem.”", en: "“Apricot harvest is in July; May–September is the nicest time to visit.”", nl: "“De abrikozenoogst is in juli; mei–september is de beste reistijd.”", de: "“Die Aprikosenernte ist im Juli; Mai–September ist die schönste Reisezeit.”", fr: "“La récolte d'abricots a lieu en juillet ; mai–septembre est la période idéale.”", es: "“La cosecha de albaricoques es en julio; mayo–septiembre es la mejor época.”", it: "“La raccolta delle albicocche è a luglio; maggio–settembre è il periodo migliore.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["GZT", "ASR", "ESB", "IST"],
  },

  NAV: {
    illustration: "kapadokya",
    heroBg: "#FFE8B8",
    airportsShort: "NAV · ASR",
    airports: [
      {
        code: "NAV",
        name: { tr: "Nevşehir Kapadokya Havalimanı", en: "Nevşehir Kapadokya Airport", nl: "Luchthaven Nevşehir Kapadokya", de: "Flughafen Nevşehir Kapadokya", fr: "Aéroport de Nevşehir Kapadokya", es: "Aeropuerto de Nevşehir Kapadokya", it: "Aeroporto di Nevşehir Kapadokya" },
        side: { tr: "Göreme'ye 40 km", en: "40 km to Göreme", nl: "40 km naar Göreme", de: "40 km nach Göreme", fr: "À 40 km de Göreme", es: "A 40 km de Göreme", it: "A 40 km da Göreme" },
        tone: "ink",
        facts: [
          { tr: "Göreme, Ürgüp ve Avanos otellerine paylaşımlı transferle 35–45 dk", en: "35–45 min by shared shuttle to Göreme, Ürgüp and Avanos hotels", nl: "35–45 min per gedeelde shuttle naar hotels in Göreme, Ürgüp en Avanos", de: "35–45 Min. per Shuttle zu Hotels in Göreme, Ürgüp und Avanos", fr: "35–45 min en navette vers les hôtels de Göreme, Ürgüp et Avanos", es: "35–45 min en traslado compartido a hoteles de Göreme, Ürgüp y Avanos", it: "35–45 min in navetta per gli hotel di Göreme, Ürgüp e Avanos" },
          { tr: "Alternatif olarak Kayseri (ASR, ~1 saat) daha fazla direkt Avrupa seferi sunar", en: "Kayseri (ASR, ~1 h away) offers additional direct European flight options", nl: "Kayseri (ASR, ~1 uur) biedt vaak extra directe Europese vluchten", de: "Kayseri (ASR, ~1 Std.) bietet oft zusätzliche Direktflüge aus Europa", fr: "Kayseri (ASR, ~1 h) offre souvent plus de vols directs depuis l'Europe", es: "Kayseri (ASR, ~1 h) ofrece más opciones directas desde Europa", it: "Kayseri (ASR, ~1 ora) offre ulteriori voli diretti dall'Europa" },
          { tr: "İstanbul (IST/SAW) üzerinden günde birçok aktarmalı bağlantı", en: "Multiple daily connections via Istanbul (IST/SAW)", nl: "Meerdere dagelijkse verbindingen via Istanbul (IST/SAW)", de: "Mehrmals täglich erreichbar über Istanbul (IST/SAW)", fr: "Plusieurs liaisons quotidiennes via Istanbul (IST/SAW)", es: "Varias conexiones diarias vía Estambul (IST/SAW)", it: "Più collegamenti giornalieri via Istanbul (IST/SAW)" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · balon notu", en: "Güneş · balloon tip", nl: "Güneş · ballontip", de: "Güneş · Ballontipp", fr: "Güneş · conseil montgolfière", es: "Güneş · consejo globo", it: "Güneş · consiglio mongolfiera" },
        quote: { tr: "“Sıcak hava balonu için sabahlar serin olur; Nisan–Haziran ve Eylül–Ekim en ideal aylar.”", en: "“Sunrise balloon mornings are chilly; April–June and Sept–Oct are ideal.”", nl: "“Vroege ballonochtenden zijn fris; april–juni en sept–okt zijn ideaal.”", de: "“Ballonfahrten am Morgen sind kühl; April–Juni und Sept.–Okt. sind ideal.”", fr: "“Les matins en montgolfière sont frais ; avril–juin et sept.–oct. sont parfaits.”", es: "“Las mañanas en globo son frescas; abril–junio y sept–oct son ideales.”", it: "“Le mattine in mongolfiera sono fresche; aprile–giugno e sett–ott sono ideali.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["ASR", "IST", "ESB", "AYT"],
  },

  LON: {
    illustration: "londra",
    heroBg: "#D7ECFF",
    airportsShort: "LHR · LGW · STN",
    airports: [
      {
        code: "LHR",
        name: { tr: "Heathrow", en: "Heathrow", nl: "Heathrow", de: "Heathrow", fr: "Heathrow", es: "Heathrow", it: "Heathrow" },
        side: { tr: "Batı Londra", en: "West London", nl: "West-Londen", de: "West-London", fr: "Ouest de Londres", es: "Oeste de Londres", it: "Ovest di Londra" },
        tone: "ink",
        facts: [
          { tr: "Merkeze Elizabeth Line ve Piccadilly metrosuyla 30–45 dk", en: "30–45 min to central London via Elizabeth Line or Piccadilly line", nl: "30–45 min naar het centrum met Elizabeth Line of Piccadilly Line", de: "30–45 Min. ins Zentrum mit Elizabeth Line oder Piccadilly Line", fr: "30 à 45 min du centre via l'Elizabeth Line ou la Piccadilly Line", es: "30–45 min al centro con Elizabeth Line o Piccadilly Line", it: "30–45 min dal centro con Elizabeth Line o Piccadilly Line" },
          { tr: "British Airways, Turkish Airlines ve ana taşıyıcılar", en: "Main hub for British Airways and full-service carriers", nl: "Knooppunt voor British Airways en grote maatschappijen", de: "Drehkreuz für British Airways und Linienfluggesellschaften", fr: "Hub principal pour British Airways et grandes compagnies", es: "Centro principal de British Airways y aerolíneas tradicionales", it: "Hub principale per British Airways e grandi compagnie" },
          { tr: "Temassız kart veya Oyster ile şehir içi ulaşım kolay", en: "Pay easily with contactless card or Oyster", nl: "Eenvoudig betalen met contactloze pas of Oyster", de: "Einfach mit kontaktloser Karte oder Oyster zahlen", fr: "Paiement simple par carte sans contact ou Oyster", es: "Paga fácil con tarjeta sin contacto u Oyster", it: "Paga facilmente con carta contactless o Oyster" },
        ],
      },
      {
        code: "LGW",
        name: { tr: "Gatwick", en: "Gatwick", nl: "Gatwick", de: "Gatwick", fr: "Gatwick", es: "Gatwick", it: "Gatwick" },
        side: { tr: "Güney Londra", en: "South London", nl: "Zuid-Londen", de: "Süd-London", fr: "Sud de Londres", es: "Sur de Londres", it: "Sud di Londra" },
        tone: "coral",
        facts: [
          { tr: "Victoria veya London Bridge'e trenle 30–35 dk", en: "30–35 min by train to Victoria or London Bridge", nl: "30–35 min per trein naar Victoria of London Bridge", de: "30–35 Min. mit dem Zug nach Victoria oder London Bridge", fr: "30 à 35 min en train vers Victoria ou London Bridge", es: "30–35 min en tren a Victoria o London Bridge", it: "30–35 min in treno per Victoria o London Bridge" },
          { tr: "easyJet, Vueling ve ekonomik Avrupa seferleri yaygın", en: "Popular for easyJet and budget European flights", nl: "Veel easyJet- en voordelige Europese vluchten", de: "Beliebt für easyJet und günstige Europaflüge", fr: "Très fréquenté par easyJet et les vols européens économiques", es: "Muy usado por easyJet y vuelos europeos económicos", it: "Molto usato da easyJet e voli europei economici" },
          { tr: "Kuzey ve Güney terminalleri ücretsiz trenle bağlı", en: "Free shuttle links North and South terminals", nl: "Gratis shuttle verbindt Noord- en Zuidterminal", de: "Kostenloser Shuttle verbindet Nord- und Südterminal", fr: "Navette gratuite entre les terminaux Nord et Sud", es: "Lanzadera gratuita entre las terminales Norte y Sur", it: "Navetta gratuita tra i terminal Nord e Sud" },
        ],
      },
    ],
    tips: [
      {
        character: "bulut",
        role: { tr: "Bulut · hava notu", en: "Bulut · weather note", nl: "Bulut · weertip", de: "Bulut · Wettertipp", fr: "Bulut · conseil météo", es: "Bulut · consejo del tiempo", it: "Bulut · consiglio meteo" },
        quote: { tr: "“Londra'da hava gün içinde değişebilir; küçük bir şemsiye her zaman işe yarar.”", en: "“London weather changes fast — a compact umbrella always helps.”", nl: "“Het weer in Londen slaat snel om — een kleine paraplu is altijd handig.”", de: "“Das Londoner Wetter wechselt schnell — ein kleiner Schirm hilft immer.”", fr: "“À Londres la météo change vite : garde un petit parapluie dans ton sac.”", es: "“El tiempo en Londres cambia rápido; un paraguas compacto siempre ayuda.”", it: "“A Londra il meteo cambia in fretta: un ombrello pieghevole torna sempre utile.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["PAR", "AMS", "DUB", "BCN", "ROM"],
  },

  BCN: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "BCN",
    airports: [
      {
        code: "BCN",
        name: { tr: "Barcelona El Prat", en: "Barcelona El Prat", nl: "Barcelona El Prat", de: "Barcelona El Prat", fr: "Barcelone El Prat", es: "Barcelona-El Prat", it: "Barcellona El Prat" },
        side: { tr: "Şehrin güneybatısı", en: "Southwest of the city", nl: "Ten zuidwesten van de stad", de: "Südwestlich der Stadt", fr: "Sud-ouest de la ville", es: "Suroeste de la ciudad", it: "Sud-ovest della città" },
        tone: "ink",
        facts: [
          { tr: "Plaça de Catalunya'ya yaklaşık 15 km", en: "About 15 km to Plaça de Catalunya", nl: "Ongeveer 15 km naar Plaça de Catalunya", de: "Etwa 15 km bis zur Plaça de Catalunya", fr: "Environ 15 km jusqu'à la Plaça de Catalunya", es: "Unos 15 km hasta la Plaza de Cataluña", it: "Circa 15 km da Plaça de Catalunya" },
          { tr: "Aerobús ekspres otobüsü ve L9 Sud metrosu ile merkeze ulaşım", en: "Aerobús express and L9 Sud metro go straight into town", nl: "Aerobús en metro L9 Sud brengen je direct naar de stad", de: "Aerobús-Express und Metro L9 Sud fahren direkt in die Stadt", fr: "Aerobús express et métro L9 Sud directs vers le centre", es: "Aerobús exprés y metro L9 Sud directos al centro", it: "Aerobús espresso e metro L9 Sud diretti in centro" },
          { tr: "Terminal 1 ve Terminal 2 arasında ücretsiz otobüs çalışır", en: "Free shuttle bus connects Terminal 1 and Terminal 2", nl: "Gratis pendelbus tussen Terminal 1 en Terminal 2", de: "Kostenloser Shuttlebus zwischen Terminal 1 und Terminal 2", fr: "Navette gratuite entre le Terminal 1 et le Terminal 2", es: "Autobús gratuito entre la Terminal 1 y la Terminal 2", it: "Navetta gratuita tra il Terminal 1 e il Terminal 2" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · şehir ipucu", en: "Güneş · city tip", nl: "Güneş · stadstip", de: "Güneş · Städtetipp", fr: "Güneş · conseil ville", es: "Güneş · consejo local", it: "Güneş · consiglio città" },
        quote: { tr: "“İlkbahar ve sonbaharda Barselona yürümek için harika, biletler de daha uygun.”", en: "“Spring and autumn are ideal for walking Barcelona, with gentler fares.”", nl: "“Lente en herfst zijn ideaal voor Barcelona, met vriendelijkere prijzen.”", de: "“Frühling und Herbst sind perfekt für Barcelona — auch bei den Preisen.”", fr: "“Le printemps et l'automne sont parfaits pour Barcelone, à tarifs plus doux.”", es: "“Primavera y otoño son ideales para pasear por Barcelona con mejores precios.”", it: "“Primavera e autunno sono ideali per Barcellona, con tariffe più convenienti.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["MAD", "LIS", "ROM", "PAR"],
  },

  ROM: {
    illustration: "roma",
    heroBg: "#FFE2C6",
    airportsShort: "FCO · CIA",
    airports: [
      {
        code: "FCO",
        name: { tr: "Fiumicino (Leonardo da Vinci)", en: "Fiumicino (Leonardo da Vinci)", nl: "Fiumicino (Leonardo da Vinci)", de: "Fiumicino (Leonardo da Vinci)", fr: "Fiumicino (Leonardo da Vinci)", es: "Fiumicino (Leonardo da Vinci)", it: "Fiumicino (Leonardo da Vinci)" },
        side: { tr: "Ana havalimanı · batı", en: "Main airport · west", nl: "Hoofdluchthaven · west", de: "Hauptflughafen · Westen", fr: "Aéroport principal · ouest", es: "Aeropuerto principal · oeste", it: "Aeroporto principale · ovest" },
        tone: "ink",
        facts: [
          { tr: "Termini istasyonuna Leonardo Express treniyle 32 dk", en: "32 min to Termini station via Leonardo Express train", nl: "32 min naar station Termini met de Leonardo Express", de: "32 Min. zum Bahnhof Termini mit dem Leonardo Express", fr: "32 min jusqu'à la gare Termini avec le Leonardo Express", es: "32 min hasta la estación Termini en el Leonardo Express", it: "32 min per la stazione Termini con il Leonardo Express" },
          { tr: "Kısa ve uzun mesafe ana havayolları buraya iner", en: "Served by major European and long-haul airlines", nl: "Grote Europese en intercontinentale luchtvaartmaatschappijen", de: "Angefahren von großen europäischen und Langstrecken-Airlines", fr: "Desservi par les grandes compagnies européennes et long-courriers", es: "Operado por grandes aerolíneas europeas y de larga distancia", it: "Servito dalle principali compagnie europee e intercontinentali" },
          { tr: "FL1 bölgesel treni daha ekonomik bir şehir içi seçenek", en: "FL1 regional train is a budget-friendly city link", nl: "De regionale FL1-trein is een voordelige verbinding", de: "Der Regionalzug FL1 ist eine günstige Verbindung", fr: "Le train régional FL1 est une option plus économique", es: "El tren regional FL1 es una alternativa económica", it: "Il treno regionale FL1 è una scelta più economica" },
        ],
      },
      {
        code: "CIA",
        name: { tr: "Ciampino", en: "Ciampino", nl: "Ciampino", de: "Ciampino", fr: "Ciampino", es: "Ciampino", it: "Ciampino" },
        side: { tr: "Güneydoğu Roma", en: "Southeast Rome", nl: "Zuidoost-Rome", de: "Südost-Rom", fr: "Sud-est de Rome", es: "Sureste de Roma", it: "Sud-est di Roma" },
        tone: "coral",
        facts: [
          { tr: "Şehir merkezine yaklaşık 15 km", en: "About 15 km to central Rome", nl: "Ongeveer 15 km naar het centrum van Rome", de: "Etwa 15 km bis ins Zentrum von Rom", fr: "Environ 15 km du centre de Rome", es: "Unos 15 km hasta el centro de Roma", it: "Circa 15 km dal centro di Roma" },
          { tr: "Termini'ye ekspres otobüsler yaklaşık 40 dk sürer", en: "Express buses to Termini take about 40 min", nl: "Snelbussen naar Termini duren ongeveer 40 min", de: "Expressbusse nach Termini dauern rund 40 Min.", fr: "Les bus express vers Termini mettent environ 40 min", es: "Los autobuses exprés a Termini tardan unos 40 min", it: "Gli autobus espressi per Termini impiegano circa 40 min" },
          { tr: "Genellikle ekonomik Avrupa seferleri kullanır", en: "Mostly used by European low-cost carriers", nl: "Vooral gebruikt door voordelige Europese maatschappijen", de: "Vor allem für günstige europäische Airlines", fr: "Surtout utilisé par les compagnies européennes économiques", es: "Usado sobre todo por aerolíneas europeas de bajo coste", it: "Usato soprattutto dalle compagnie europee low-cost" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Roma rehberi", en: "Güneş · Rome guide", nl: "Güneş · gids voor Rome", de: "Güneş · Rom-Guide", fr: "Güneş · guide de Rome", es: "Güneş · guía de Roma", it: "Güneş · guida di Roma" },
        quote: { tr: "“Rahat yürüyüş ayakkabısı şart; Roma'nın en güzel sokakları yürüyerek keşfedilir.”", en: "“Pack comfy walking shoes — Rome's best corners are explored on foot.”", nl: "“Neem fijne wandelschoenen mee — Rome ontdek je het best te voet.”", de: "“Bequeme Schuhe einpacken — Rom entdeckt man am besten zu Fuß.”", fr: "“Prends de bonnes chaussures : Rome se découvre surtout à pied.”", es: "“Lleva calzado cómodo: los mejores rincones de Roma se recorren a pie.”", it: "“Scarpe comode indispensabili: gli angoli più belli di Roma si girano a piedi.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["BCN", "ATH", "PAR", "LIS"],
  },

  LIS: {
    illustration: "lizbon",
    heroBg: "#FFE8B8",
    airportsShort: "LIS",
    airports: [
      {
        code: "LIS",
        name: { tr: "Humberto Delgado", en: "Humberto Delgado", nl: "Humberto Delgado", de: "Humberto Delgado", fr: "Humberto Delgado", es: "Humberto Delgado", it: "Humberto Delgado" },
        side: { tr: "Şehrin kuzeyi", en: "North of the city", nl: "Ten noorden van de stad", de: "Nördlich der Stadt", fr: "Nord de la ville", es: "Norte de la ciudad", it: "Nord della città" },
        tone: "ink",
        facts: [
          { tr: "Şehir merkezine sadece 7 km uzaklıkta", en: "Just 7 km from central Lisbon", nl: "Slechts 7 km van het centrum van Lissabon", de: "Nur 7 km vom Zentrum Lissabons entfernt", fr: "À seulement 7 km du centre de Lisbonne", es: "A solo 7 km del centro de Lisboa", it: "A soli 7 km dal centro di Lisbona" },
          { tr: "Kırmızı metro hattı (Linha Vermelha) doğrudan terminalden kalkar", en: "Red metro line (Linha Vermelha) departs right from Terminal 1", nl: "Rode metrolijn (Linha Vermelha) vertrekt direct bij Terminal 1", de: "Rote Metrolinie (Linha Vermelha) fährt direkt ab Terminal 1", fr: "La ligne rouge du métro (Linha Vermelha) part directement du Terminal 1", es: "La línea roja de metro (Linha Vermelha) sale de la Terminal 1", it: "La linea rossa della metro (Linha Vermelha) parte dal Terminal 1" },
          { tr: "Terminal 2 (ekonomik seferler) ile T1 arasında ücretsiz servis var", en: "Free shuttle links Terminal 2 (budget airlines) with Terminal 1", nl: "Gratis pendelbus tussen Terminal 2 en Terminal 1", de: "Kostenloser Shuttle zwischen Terminal 2 und Terminal 1", fr: "Navette gratuite entre le Terminal 2 et le Terminal 1", es: "Lanzadera gratuita entre la Terminal 2 y la Terminal 1", it: "Navetta gratuita tra il Terminal 2 e il Terminal 1" },
        ],
      },
    ],
    tips: [
      {
        character: "marti",
        role: { tr: "Martı · Lizbon notu", en: "Martı · Lisbon note", nl: "Martı · tip voor Lissabon", de: "Martı · Lissabon-Tipp", fr: "Martı · conseil Lisbonne", es: "Martı · consejo Lisboa", it: "Martı · consiglio Lisbona" },
        quote: { tr: "“Okyanus rüzgârı akşamları serinletir; yazın bile hafif bir üstlük iyi gider.”", en: "“Atlantic breezes cool the evenings — bring a light layer even in summer.”", nl: "“De oceaanwind maakt avonden fris — een licht vestje is zelfs in de zomer fijn.”", de: "“Der Atlantikwind kühlt die Abende ab — eine leichte Jacke lohnt sich immer.”", fr: "“La brise atlantique rafraîchit les soirées : prévois une petite veste.”", es: "“La brisa del Atlántico refresca las noches; lleva algo ligero incluso en verano.”", it: "“La brezza atlantica rinfresca la sera: porta un capo leggero anche d'estate.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["MAD", "BCN", "ROM", "PAR"],
  },

  PAR: {
    illustration: "paris",
    heroBg: "#FCE2EC",
    airportsShort: "CDG · ORY",
    airports: [
      {
        code: "CDG",
        name: { tr: "Charles de Gaulle", en: "Charles de Gaulle", nl: "Charles de Gaulle", de: "Charles de Gaulle", fr: "Charles-de-Gaulle", es: "Charles de Gaulle", it: "Charles de Gaulle" },
        side: { tr: "Kuzeydoğu Paris", en: "Northeast Paris", nl: "Noordoost-Parijs", de: "Nordost-Paris", fr: "Nord-est de Paris", es: "Noreste de París", it: "Nord-est di Parigi" },
        tone: "ink",
        facts: [
          { tr: "Merkeze RER B treniyle yaklaşık 35–40 dk", en: "About 35–40 min to central Paris on RER B train", nl: "Ongeveer 35–40 min naar het centrum met RER B", de: "Etwa 35–40 Min. ins Zentrum mit der RER B", fr: "Environ 35 à 40 min jusqu'au centre en RER B", es: "Unos 35–40 min al centro en el tren RER B", it: "Circa 35–40 min dal centro con il treno RER B" },
          { tr: "Air France ve uzun mesafe seferlerinin ana üssü", en: "Main hub for Air France and international flights", nl: "Hoofdbasis van Air France en internationale vluchten", de: "Hauptdrehkreuz für Air France und Fernflüge", fr: "Hub principal d'Air France et des vols internationaux", es: "Base principal de Air France y vuelos internacionales", it: "Hub principale di Air France e voli internazionali" },
          { tr: "RoissyBus doğrudan Opéra meydanına gider", en: "RoissyBus goes directly to Opéra", nl: "RoissyBus rijdt rechtstreeks naar Opéra", de: "RoissyBus fährt direkt zur Opéra", fr: "Le RoissyBus rejoint directement Opéra", es: "El RoissyBus va directo hasta Opéra", it: "Il RoissyBus arriva direttamente a Opéra" },
        ],
      },
      {
        code: "ORY",
        name: { tr: "Orly", en: "Orly", nl: "Orly", de: "Orly", fr: "Orly", es: "Orly", it: "Orly" },
        side: { tr: "Güney Paris", en: "South Paris", nl: "Zuid-Parijs", de: "Süd-Paris", fr: "Sud de Paris", es: "Sur de París", it: "Sud di Parigi" },
        tone: "coral",
        facts: [
          { tr: "Merkeze yalnızca 14 km uzaklıkta", en: "Only 14 km from central Paris", nl: "Slechts 14 km van het centrum van Parijs", de: "Nur 14 km vom Pariser Zentrum entfernt", fr: "À seulement 14 km du centre de Paris", es: "A solo 14 km del centro de París", it: "A soli 14 km dal centro di Parigi" },
          { tr: "14 numaralı metro hattı doğrudan şehir merkezine bağlanır", en: "Metro Line 14 connects directly to central Paris", nl: "Metrolijn 14 rijdt rechtstreeks naar het centrum", de: "Metrolinie 14 verbindet direkt mit dem Zentrum", fr: "La ligne 14 du métro relie directement le centre", es: "La línea 14 de metro conecta directamente con el centro", it: "La linea 14 della metro collega direttamente al centro" },
          { tr: "Transavia, Vueling ve pek çok Avrupa uçuşu buradan", en: "Popular for Transavia, Vueling and European routes", nl: "Veel gebruikt door Transavia, Vueling en Europese vluchten", de: "Beliebt für Transavia, Vueling und Europaflüge", fr: "Très fréquenté par Transavia, Vueling et les vols européens", es: "Muy usado por Transavia, Vueling y rutas europeas", it: "Molto usato da Transavia, Vueling e rotte europee" },
        ],
      },
    ],
    tips: [
      {
        character: "bulut",
        role: { tr: "Bulut · şehir notu", en: "Bulut · city note", nl: "Bulut · stadstip", de: "Bulut · Städtetipp", fr: "Bulut · conseil ville", es: "Bulut · consejo urbano", it: "Bulut · consiglio città" },
        quote: { tr: "“Biletini seçerken CDG mi ORY mi indiğine bak; 14. metro ile Orly merkeze çok hızlı.”", en: "“Check whether your flight lands at CDG or ORY — Metro 14 makes Orly super quick.”", nl: "“Let bij het boeken op CDG of ORY — met metro 14 is Orly erg snel.”", de: "“Achte auf CDG oder ORY — mit Metro 14 geht es ab Orly besonders schnell.”", fr: "“Regarde si tu arrives à CDG ou ORY : avec la ligne 14, Orly est très rapide.”", es: "“Fíjate si llegas a CDG u ORY: con la línea 14, Orly es muy rápido.”", it: "“Controlla se atterri a CDG o ORY: con la metro 14 Orly è velocissimo.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["LON", "AMS", "BCN", "ROM"],
  },

  AMS: {
    illustration: "amsterdam",
    heroBg: "#D7ECFF",
    airportsShort: "AMS",
    airports: [
      {
        code: "AMS",
        name: { tr: "Amsterdam Schiphol", en: "Amsterdam Schiphol", nl: "Amsterdam Schiphol", de: "Amsterdam Schiphol", fr: "Amsterdam Schiphol", es: "Ámsterdam Schiphol", it: "Amsterdam Schiphol" },
        side: { tr: "Güneybatı Amsterdam", en: "Southwest Amsterdam", nl: "Ten zuidwesten van Amsterdam", de: "Südwestlich von Amsterdam", fr: "Sud-ouest d'Amsterdam", es: "Suroeste de Ámsterdam", it: "Sud-ovest di Amsterdam" },
        tone: "ink",
        facts: [
          { tr: "Amsterdam Centraal'a trenle sadece 15–17 dk", en: "Just 15–17 min by train to Amsterdam Centraal", nl: "Slechts 15–17 min per trein naar Amsterdam Centraal", de: "Nur 15–17 Min. mit dem Zug nach Amsterdam Centraal", fr: "Seulement 15 à 17 min en train jusqu'à Amsterdam Centraal", es: "Solo 15–17 min en tren a Amsterdam Centraal", it: "Solo 15–17 min in treno per Amsterdam Centraal" },
          { tr: "Tren istasyonu doğrudan terminalin altında yer alır", en: "The train station sits right underneath the terminal", nl: "Het treinstation ligt direct onder de terminal", de: "Der Bahnhof liegt direkt unter dem Terminal", fr: "La gare se trouve juste sous le terminal", es: "La estación de tren está justo debajo de la terminal", it: "La stazione ferroviaria si trova proprio sotto il terminal" },
          { tr: "KLM, Transavia ve pek çok Avrupa/Türkiye direkt seferi", en: "Hub for KLM, Transavia and frequent European direct flights", nl: "Thuisbasis van KLM, Transavia en veel directe vluchten", de: "Drehkreuz für KLM, Transavia und viele Direktflüge", fr: "Hub de KLM, Transavia et nombreux vols directs européens", es: "Centro de KLM, Transavia y muchos vuelos directos", it: "Hub di KLM, Transavia e molti voli diretti europei" },
        ],
      },
    ],
    tips: [
      {
        character: "bulut",
        role: { tr: "Bulut · hava notu", en: "Bulut · weather note", nl: "Bulut · weertip", de: "Bulut · Wettertipp", fr: "Bulut · conseil météo", es: "Bulut · consejo del tiempo", it: "Bulut · consiglio meteo" },
        quote: { tr: "“Kanal kenarında rüzgâr serin olabilir; yağmurluk şemsiyeden daha pratik.”", en: "“Canal breezes can feel brisk — a light raincoat beats an umbrella.”", nl: "“Langs de grachten kan het waaien — een regenjas is handiger dan een paraplu.”", de: "“An den Grachten weht oft Wind — eine Regenjacke ist praktischer als ein Schirm.”", fr: "“Le vent souffle vite sur les canaux : un coupe-vent imperméable vaut mieux qu'un parapluie.”", es: "“Junto a los canales suele haber viento: un chubasquero es mejor que un paraguas.”", it: "“Lungo i canali c'è spesso vento: meglio un impermeabile dell'ombrello.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["LON", "PAR", "BCN", "IST"],
  },

  DXB: {
    illustration: "dubai",
    heroBg: "#FFE2C6",
    airportsShort: "DXB",
    airports: [
      {
        code: "DXB",
        name: { tr: "Dubai Uluslararası Havalimanı", en: "Dubai International Airport", nl: "Dubai International Airport", de: "Flughafen Dubai International", fr: "Aéroport international de Dubaï", es: "Aeropuerto Internacional de Dubái", it: "Aeroporto Internazionale di Dubai" },
        side: { tr: "Al Garhoud · merkeze yakın", en: "Al Garhoud · close to centre", nl: "Al Garhoud · dicht bij centrum", de: "Al Garhoud · zentrumsnah", fr: "Al Garhoud · proche du centre", es: "Al Garhoud · cerca del centro", it: "Al Garhoud · vicino al centro" },
        tone: "ink",
        facts: [
          { tr: "Downtown Dubai'ye yaklaşık 15 km", en: "About 15 km to Downtown Dubai", nl: "Ongeveer 15 km naar Downtown Dubai", de: "Etwa 15 km nach Downtown Dubai", fr: "Environ 15 km jusqu'à Downtown Dubaï", es: "Unos 15 km hasta Downtown Dubái", it: "Circa 15 km da Downtown Dubai" },
          { tr: "Kırmızı metro hattı Terminal 1 ve Terminal 3'ten doğrudan geçer", en: "Red metro line serves Terminal 1 and Terminal 3 directly", nl: "Rode metrolijn stopt direct bij Terminal 1 en Terminal 3", de: "Rote Metrolinie bedient Terminal 1 und Terminal 3 direkt", fr: "La ligne rouge du métro dessert directement T1 et T3", es: "La línea roja de metro pasa directo por las terminales 1 y 3", it: "La linea rossa della metro serve direttamente i Terminal 1 e 3" },
          { tr: "Emirates, flydubai ve geniş aktarmasız bağlantı ağı", en: "Hub for Emirates, flydubai and major international airlines", nl: "Knooppunt voor Emirates, flydubai en internationale vluchten", de: "Drehkreuz für Emirates, flydubai und internationale Airlines", fr: "Hub d'Emirates, flydubai et grandes compagnies internationales", es: "Hub de Emirates, flydubai y aerolíneas internacionales", it: "Hub di Emirates, flydubai e grandi compagnie internazionali" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · sezon ipucu", en: "Güneş · season tip", nl: "Güneş · seizoenstip", de: "Güneş · Saisontipp", fr: "Güneş · conseil saison", es: "Güneş · consejo de temporada", it: "Güneş · consiglio stagione" },
        quote: { tr: "“Kasım–Mart arası hava açık havada gezmek için en keyifli dönemdir.”", en: "“November to March offers the most comfortable weather for exploring outdoors.”", nl: "“Van november tot maart is het weer het prettigst om buiten rond te lopen.”", de: "“Von November bis März ist das Wetter draußen am angenehmsten.”", fr: "“De novembre à mars, la météo est idéale pour profiter de l'extérieur.”", es: "“De noviembre a marzo el clima es el más agradable para pasear al aire libre.”", it: "“Da novembre a marzo il clima è il migliore per girare all'aperto.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["IST", "ATH", "ROM", "BCN"],
  },

  NYC: {
    illustration: "new-york",
    heroBg: "#D7ECFF",
    airportsShort: "JFK · EWR",
    airports: [
      {
        code: "JFK",
        name: { tr: "John F. Kennedy", en: "John F. Kennedy", nl: "John F. Kennedy", de: "John F. Kennedy", fr: "John F. Kennedy", es: "John F. Kennedy", it: "John F. Kennedy" },
        side: { tr: "Queens · güneydoğu", en: "Queens · southeast", nl: "Queens · zuidoost", de: "Queens · Südosten", fr: "Queens · sud-est", es: "Queens · sureste", it: "Queens · sud-est" },
        tone: "ink",
        facts: [
          { tr: "Manhattan'a AirTrain + LIRR veya metro ile 45–60 dk", en: "45–60 min to Manhattan via AirTrain + LIRR or subway", nl: "45–60 min naar Manhattan via AirTrain + LIRR of metro", de: "45–60 Min. nach Manhattan mit AirTrain + LIRR oder U-Bahn", fr: "45 à 60 min vers Manhattan via AirTrain + LIRR ou métro", es: "45–60 min a Manhattan en AirTrain + LIRR o metro", it: "45–60 min per Manhattan con AirTrain + LIRR o metro" },
          { tr: "Avrupa'dan pek çok direkt transatlantik sefer buraya iner", en: "Main gateway for direct transatlantic flights from Europe", nl: "Belangrijkste aankomstpunt voor vluchten vanuit Europa", de: "Hauptziel für Direktflüge aus Europa", fr: "Principale porte d'entrée des vols directs depuis l'Europe", es: "Puerta principal de los vuelos directos desde Europa", it: "Porta principale per i voli diretti dall'Europa" },
          { tr: "Pasaport kontrolü yoğun saatlerde uzun sürebilir, pay bırak", en: "Immigration queues can be busy at peak times — allow buffer", nl: "Paspoortcontrole kan druk zijn — reken op extra tijd", de: "Die Einreise kann zu Stoßzeiten dauern — etwas Puffer einplanen", fr: "Le contrôle des passeports peut prendre du temps aux heures de pointe", es: "El control de pasaportes puede tardar en horas punta", it: "Il controllo passaporti può richiedere tempo nelle ore di punta" },
        ],
      },
      {
        code: "EWR",
        name: { tr: "Newark Liberty", en: "Newark Liberty", nl: "Newark Liberty", de: "Newark Liberty", fr: "Newark Liberty", es: "Newark Liberty", it: "Newark Liberty" },
        side: { tr: "New Jersey · batı", en: "New Jersey · west", nl: "New Jersey · west", de: "New Jersey · Westen", fr: "New Jersey · ouest", es: "Nueva Jersey · oeste", it: "New Jersey · ovest" },
        tone: "coral",
        facts: [
          { tr: "Manhattan Penn Station'a AirTrain + NJ Transit ile ~35 dk", en: "~35 min to Manhattan Penn Station via AirTrain + NJ Transit", nl: "~35 min naar Penn Station via AirTrain + NJ Transit", de: "~35 Min. zur Penn Station mit AirTrain + NJ Transit", fr: "~35 min jusqu'à Penn Station via AirTrain + NJ Transit", es: "~35 min a Penn Station en AirTrain + NJ Transit", it: "~35 min per Penn Station con AirTrain + NJ Transit" },
          { tr: "Midtown'ın batısına ulaşım sık sık JFK'den daha hızlı olur", en: "Often faster to West Midtown than JFK", nl: "Vaak sneller naar West Midtown dan vanaf JFK", de: "Oft schneller nach West Midtown als ab JFK", fr: "Souvent plus rapide vers l'ouest de Midtown que JFK", es: "A menudo más rápido hacia el oeste de Midtown que JFK", it: "Spesso più veloce verso Midtown ovest rispetto a JFK" },
          { tr: "United ve birçok Avrupa havayolu doğrudan uçar", en: "Served directly by United and several European carriers", nl: "Directe vluchten van United en diverse Europese maatschappijen", de: "Direktflüge von United und mehreren europäischen Airlines", fr: "Desservi directement par United et plusieurs compagnies européennes", es: "Vuelos directos de United y varias aerolíneas europeas", it: "Servito direttamente da United e varie compagnie europee" },
        ],
      },
    ],
    tips: [
      {
        character: "pasi",
        role: { tr: "Pasi · ABD belgesi", en: "Pasi · US entry check", nl: "Pasi · VS-reistip", de: "Pasi · USA-Einreise", fr: "Pasi · entrée aux États-Unis", es: "Pasi · entrada a EE. UU.", it: "Pasi · ingresso USA" },
        quote: { tr: "“ABD uçuşundan önce ESTA veya vize gerekliliğini en az birkaç gün önce tamamla.”", en: "“Sort out your ESTA or visa at least a few days before flying to the US.”", nl: "“Regel je ESTA of visum minstens een paar dagen voor vertrek naar de VS.”", de: "“Kümmere dich mindestens ein paar Tage vor Abflug um ESTA oder Visum.”", fr: "“Pense à faire ton ESTA ou visa quelques jours avant le départ.”", es: "“Tramita tu ESTA o visado al menos unos días antes de volar a EE. UU.”", it: "“Richiedi ESTA o visto con qualche giorno di anticipo prima di volare negli USA.”" },
      },
      BAG_TIP,
      {
        character: "bulut",
        role: { tr: "Bulut · zaman notu", en: "Bulut · timing tip", nl: "Bulut · timingtip", de: "Bulut · Zeittipp", fr: "Bulut · conseil timing", es: "Bulut · consejo de fechas", it: "Bulut · consiglio periodo" },
        quote: { tr: "“Ocak–Mart dönemi New York biletlerinin en sakin ve uygun olduğu aylardandır.”", en: "“January to March often brings the calmest fares to New York.”", nl: "“Januari tot maart biedt vaak de laagste prijzen naar New York.”", de: "“Von Januar bis März sind Flüge nach New York oft am günstigsten.”", fr: "“De janvier à mars, les billets pour New York sont souvent plus abordables.”", es: "“De enero a marzo suelen verse las tarifas más bajas a Nueva York.”", it: "“Da gennaio a marzo i biglietti per New York sono spesso più convenienti.”" },
      },
    ],
    others: ["LON", "PAR", "AMS", "LIS"],
  },

  ATH: {
    illustration: "sky",
    heroBg: "#EAF3FF",
    airportsShort: "ATH",
    airports: [
      {
        code: "ATH",
        name: { tr: "Eleftherios Venizelos", en: "Eleftherios Venizelos", nl: "Eleftherios Venizelos", de: "Eleftherios Venizelos", fr: "Elefthérios-Venizélos", es: "Eleftherios Venizelos", it: "Eleftherios Venizelos" },
        side: { tr: "Spata · doğu", en: "Spata · east", nl: "Spata · oost", de: "Spata · Osten", fr: "Spata · est", es: "Spata · este", it: "Spata · est" },
        tone: "ink",
        facts: [
          { tr: "Syntagma meydanına M3 metrosuyla yaklaşık 40 dk", en: "About 40 min to Syntagma Square on Metro Line 3", nl: "Ongeveer 40 min naar het Syntagmaplein met metrolijn 3", de: "Etwa 40 Min. zum Syntagma-Platz mit Metrolinie 3", fr: "Environ 40 min jusqu'à la place Syntagma par la ligne 3", es: "Unos 40 min hasta la plaza Syntagma en la línea 3 de metro", it: "Circa 40 min da piazza Syntagma con la metro linea 3" },
          { tr: "X95 ekspres otobüsü 24 saat şehir merkezine çalışır", en: "X95 express bus runs 24/7 to the city centre", nl: "De X95-snelbus rijdt 24 uur per dag naar het centrum", de: "Der Expressbus X95 fährt rund um die Uhr ins Zentrum", fr: "Le bus express X95 dessert le centre 24h/24", es: "El autobús exprés X95 funciona las 24 horas hacia el centro", it: "L'autobus espresso X95 collega il centro 24 ore su 24" },
          { tr: "Pire limanına (feribotlar) doğrudan X96 otobüsü gider", en: "X96 bus connects directly to Piraeus ferry port", nl: "Bus X96 rijdt rechtstreeks naar de haven van Piraeus", de: "Bus X96 fährt direkt zum Fährhafen Piräus", fr: "Le bus X96 relie directement le port du Pirée", es: "El autobús X96 conecta directamente con el puerto del Pireo", it: "Il bus X96 collega direttamente al porto del Pireo" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Atina notu", en: "Güneş · Athens tip", nl: "Güneş · tip voor Athene", de: "Güneş · Athen-Tipp", fr: "Güneş · conseil Athènes", es: "Güneş · consejo Atenas", it: "Güneş · consiglio Atene" },
        quote: { tr: "“Akropolis'i serin sabah saatlerinde gezmek yaz sıcağında büyük rahatlık sağlar.”", en: "“Visiting the Acropolis early in the morning beats both heat and crowds.”", nl: "“Bezoek de Akropolis vroeg in de ochtend om de warmte en drukte voor te zijn.”", de: "“Die Akropolis frühmorgens zu besuchen spart Hitze und Gedränge.”", fr: "“Visiter l'Acropole tôt le matin évite la chaleur et la foule.”", es: "“Visitar la Acrópolis temprano evita el calor y las colas.”", it: "“Visitare l'Acropoli al mattino presto evita caldo e folla.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["ROM", "IST", "BCN", "LIS"],
  },

  MAD: {
    illustration: "sky",
    heroBg: "#FFE8E0",
    airportsShort: "MAD",
    airports: [
      {
        code: "MAD",
        name: { tr: "Adolfo Suárez Madrid-Barajas", en: "Adolfo Suárez Madrid-Barajas", nl: "Adolfo Suárez Madrid-Barajas", de: "Adolfo Suárez Madrid-Barajas", fr: "Adolfo-Suárez Madrid-Barajas", es: "Adolfo Suárez Madrid-Barajas", it: "Adolfo Suárez Madrid-Barajas" },
        side: { tr: "Kuzeydoğu Madrid", en: "Northeast Madrid", nl: "Noordoost-Madrid", de: "Nordost-Madrid", fr: "Nord-est de Madrid", es: "Noreste de Madrid", it: "Nord-est di Madrid" },
        tone: "ink",
        facts: [
          { tr: "Şehir merkezine yaklaşık 13 km uzaklıkta", en: "About 13 km from central Madrid", nl: "Ongeveer 13 km van het centrum van Madrid", de: "Etwa 13 km vom Zentrum Madrids entfernt", fr: "Environ 13 km du centre de Madrid", es: "A unos 13 km del centro de Madrid", it: "Circa 13 km dal centro di Madrid" },
          { tr: "8 numaralı metro hattı tüm terminalleri Nuevos Ministerios'a bağlar", en: "Metro Line 8 links all terminals to Nuevos Ministerios", nl: "Metrolijn 8 verbindt alle terminals met Nuevos Ministerios", de: "Metrolinie 8 verbindet alle Terminals mit Nuevos Ministerios", fr: "La ligne 8 du métro relie tous les terminaux à Nuevos Ministerios", es: "La línea 8 de metro conecta todas las terminales con Nuevos Ministerios", it: "La linea 8 della metro collega tutti i terminal a Nuevos Ministerios" },
          { tr: "Exprés Aeropuerto otobüsü 24 saat Cibeles ve Atocha'ya gider", en: "Airport Express bus runs 24/7 to Cibeles and Atocha", nl: "De Airport Express-bus rijdt 24/7 naar Cibeles en Atocha", de: "Der Airport-Expressbus fährt 24/7 nach Cibeles und Atocha", fr: "Le bus Exprés Aeropuerto dessert Cibeles et Atocha 24h/24", es: "El Exprés Aeropuerto llega las 24 h a Cibeles y Atocha", it: "Il bus Exprés Aeropuerto raggiunge Cibeles e Atocha 24 ore su 24" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Madrid notu", en: "Güneş · Madrid tip", nl: "Güneş · tip voor Madrid", de: "Güneş · Madrid-Tipp", fr: "Güneş · conseil Madrid", es: "Güneş · consejo Madrid", it: "Güneş · consiglio Madrid" },
        quote: { tr: "“Madrid'de akşam yemeği geç başlar; öğleden sonra Retiro Parkı'nda mola iyi gelir.”", en: "“Dinner starts late in Madrid — take a slow afternoon stroll in Retiro Park.”", nl: "“Dineren begint laat in Madrid — een rustige middag in Retiro Park past er perfect bij.”", de: "“In Madrid wird spät gegessen — ein Nachmittag im Retiro-Park passt perfekt.”", fr: "“À Madrid on dîne tard : profite de l'après-midi dans le parc du Retiro.”", es: "“En Madrid se cena tarde; una pausa por la tarde en el Retiro sienta genial.”", it: "“A Madrid si cena tardi: una pausa pomeridiana al Parco del Retiro è l'ideale.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["BCN", "LIS", "ROM", "PAR"],
  },

  CUR: {
    illustration: "antalya",
    heroBg: "#BFE3FF",
    airportsShort: "CUR",
    airports: [
      {
        code: "CUR",
        name: { tr: "Curaçao Hato Havalimanı", en: "Curaçao International (Hato)", nl: "Curaçao International Airport (Hato)", de: "Flughafen Curaçao (Hato)", fr: "Aéroport international de Curaçao (Hato)", es: "Aeropuerto Internacional de Curazao (Hato)", it: "Aeroporto Internazionale di Curaçao (Hato)" },
        side: { tr: "Willemstad'a ~12 km", en: "~12 km to Willemstad", nl: "~12 km van Willemstad", de: "~12 km bis Willemstad", fr: "~12 km de Willemstad", es: "~12 km de Willemstad", it: "~12 km da Willemstad" },
        tone: "ink",
        facts: [
          { tr: "Amsterdam'dan KLM, TUI fly ve Corendon direkt uçar (~9–10 saat)", en: "Direct flights from Amsterdam with KLM, TUI fly and Corendon (~9–10h)", nl: "Rechtstreekse vluchten vanaf Schiphol met KLM, TUI fly en Corendon (~9–10 uur)", de: "Direktflüge ab Amsterdam mit KLM, TUI fly und Corendon (~9–10 Std.)", fr: "Vols directs depuis Amsterdam avec KLM, TUI fly et Corendon (~9–10 h)", es: "Vuelos directos desde Ámsterdam con KLM, TUI fly y Corendon (~9–10 h)", it: "Voli diretti da Amsterdam con KLM, TUI fly e Corendon (~9–10 h)" },
          { tr: "Düsseldorf veya Brüksel çıkışlı aktarmalı biletler tatil dönemlerinde daha ucuz olabilir", en: "Connecting fares from Düsseldorf or Brussels can be cheaper during school holidays", nl: "In schoolvakanties zijn tickets vanaf Düsseldorf of Brussel vaak voordeliger", de: "In den Ferien sind Flüge ab Düsseldorf oder Brüssel oft günstiger", fr: "Pendant les vacances, les départs de Düsseldorf ou Bruxelles peuvent être moins chers", es: "En vacaciones escolares los vuelos desde Düsseldorf o Bruselas suelen ser más baratos", it: "Durante le vacanze i voli da Düsseldorf o Bruxelles possono costare meno" },
          { tr: "Adada ulaşım için havalimanından araç kiralamak en pratik seçenektir", en: "Renting a car at Hato Airport is the easiest way to explore the island's beaches", nl: "Een huurauto vanaf Hato Airport is de handigste manier om alle stranden te bereiken", de: "Ein Mietwagen ab Hato Airport ist am praktischsten für alle Strände", fr: "Louer une voiture à Hato Airport est le plus pratique pour explorer les plages", es: "Alquilar un coche en Hato Airport es lo más práctico para recorrer las playas", it: "Noleggiare un'auto all'aeroporto Hato è il modo migliore per visitare le spiagge" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Curaçao notu", en: "Güneş · Curaçao tip", nl: "Güneş · tip voor Curaçao", de: "Güneş · Curaçao-Tipp", fr: "Güneş · conseil Curaçao", es: "Güneş · consejo Curazao", it: "Güneş · consiglio Curaçao" },
        quote: { tr: "“Curaçao yıl boyu 28–31°C; Mayıs, Haziran ve Kasım genelde en uygun retourticket aylarıdır.”", en: "“Curaçao stays 28–31°C year-round; May, June and November usually offer the lowest return fares.”", nl: "“Op Curaçao is het het hele jaar 28–31°C; in mei, juni en november vind je vaak de laagste retourticket prijzen.”", de: "“Auf Curaçao sind es ganzjährig 28–31°C; Mai, Juni und November bieten oft die günstigsten Preise.”", fr: "“Il fait 28–31°C toute l'année à Curaçao ; mai, juin et novembre offrent souvent les meilleurs tarifs.”", es: "“En Curazao hace 28–31°C todo el año; mayo, junio y noviembre suelen tener las tarifas más bajas.”", it: "“A Curaçao ci sono 28–31°C tutto l'anno; maggio, giugno e novembre offrono spesso i prezzi migliori.”" },
      },
      BAG_TIP,
      PASSPORT_TIP,
    ],
    others: ["AMS", "MAD", "LIS", "NYC"],
  },

  PMI: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "PMI",
    airports: [
      {
        code: "PMI",
        name: { tr: "Palma de Mallorca Havalimanı", en: "Palma de Mallorca Airport", nl: "Palma de Mallorca Airport", de: "Flughafen Palma de Mallorca", fr: "Aéroport de Palma de Majorque", es: "Aeropuerto de Palma de Mallorca", it: "Aeroporto di Palma di Maiorca" },
        side: { tr: "Palma merkeze ~8 km", en: "~8 km to Palma centre", nl: "~8 km van Palma centrum", de: "~8 km bis Palma Zentrum", fr: "~8 km du centre de Palma", es: "~8 km del centro de Palma", it: "~8 km dal centro di Palma" },
        tone: "ink",
        facts: [
          { tr: "Amsterdam, Eindhoven, Rotterdam ve Düsseldorf'tan çok sayıda direkt uçuş", en: "Frequent direct flights from Amsterdam, Eindhoven, Rotterdam and Düsseldorf", nl: "Veel rechtstreekse vluchten vanaf Amsterdam, Eindhoven, Rotterdam en Düsseldorf", de: "Zahlreiche Direktflüge ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf", fr: "Nombreux vols directs depuis Amsterdam, Eindhoven, Rotterdam et Düsseldorf", es: "Numerosos vuelos directos desde Ámsterdam, Eindhoven, Róterdam y Düsseldorf", it: "Numerosi voli diretti da Amsterdam, Eindhoven, Rotterdam e Düsseldorf" },
          { tr: "A1 otobüsüyle Palma merkeze yaklaşık 20 dakika", en: "About 20 minutes to Palma centre on bus A1", nl: "Met bus A1 in ongeveer 20 minuten naar Palma centrum", de: "Mit dem Bus A1 in ca. 20 Minuten ins Zentrum von Palma", fr: "Environ 20 minutes jusqu'au centre de Palma en bus A1", es: "Unos 20 minutos hasta el centro de Palma en el autobús A1", it: "Circa 20 minuti per il centro di Palma con l'autobus A1" },
          { tr: "Transavia, Ryanair, easyJet, Vueling ve Eurowings bu hatta aktif", en: "Transavia, Ryanair, easyJet, Vueling and Eurowings operate this route", nl: "Transavia, Ryanair, easyJet, Vueling en Eurowings vliegen op Mallorca", de: "Transavia, Ryanair, easyJet, Vueling und Eurowings bedienen diese Strecke", fr: "Transavia, Ryanair, easyJet, Vueling et Eurowings desservent Majorque", es: "Transavia, Ryanair, easyJet, Vueling y Eurowings operan esta ruta", it: "Transavia, Ryanair, easyJet, Vueling ed Eurowings operano questa rotta" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Mallorca notu", en: "Güneş · Mallorca tip", nl: "Güneş · tip voor Mallorca", de: "Güneş · Mallorca-Tipp", fr: "Güneş · conseil Majorque", es: "Güneş · consejo Mallorca", it: "Güneş · consiglio Maiorca" },
        quote: { tr: "“Nisan–Mayıs ve Eylül–Ekim'de Mallorca hem sıcak hem de yaz pikine göre çok daha ucuz.”", en: "“In April–May and September–October Mallorca is warm and far cheaper than peak summer.”", nl: "“In april–mei en september–oktober is Mallorca heerlijk warm én veel goedkoper dan in het hoogseizoen.”", de: "“Im April–Mai und September–Oktober ist Mallorca warm und deutlich günstiger als im Hochsommer.”", fr: "“En avril–mai et septembre–octobre, Majorque est douce et bien moins chère qu'en plein été.”", es: "“En abril–mayo y septiembre–octubre Mallorca es cálida y mucho más económica que en agosto.”", it: "“Ad aprile–maggio e settembre–ottobre Maiorca è calda e molto più economica dell'alta stagione.”" },
      },
      BAG_TIP,
    ],
    others: ["AGP", "ALC", "IBZ", "VLC", "BCN"],
  },

  AGP: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "AGP",
    airports: [
      {
        code: "AGP",
        name: { tr: "Málaga-Costa del Sol Havalimanı", en: "Málaga-Costa del Sol Airport", nl: "Málaga-Costa del Sol Airport", de: "Flughafen Málaga-Costa del Sol", fr: "Aéroport de Malaga-Costa del Sol", es: "Aeropuerto de Málaga-Costa del Sol", it: "Aeroporto di Malaga-Costa del Sol" },
        side: { tr: "Málaga merkeze ~8 km", en: "~8 km to Málaga centre", nl: "~8 km van Málaga centrum", de: "~8 km bis Málaga Zentrum", fr: "~8 km du centre de Malaga", es: "~8 km del centro de Málaga", it: "~8 km dal centro di Malaga" },
        tone: "ink",
        facts: [
          { tr: "C1 banliyö treniyle Málaga merkeze 12 dakika, Torremolinos ve Fuengirola'ya direkt", en: "C1 suburban train reaches Málaga centre in 12 min and continues to Torremolinos & Fuengirola", nl: "Met de C1-trein in 12 minuten naar Málaga centrum en door naar Torremolinos en Fuengirola", de: "Mit der S-Bahn C1 in 12 Min. nach Málaga Zentrum und weiter nach Torremolinos & Fuengirola", fr: "Train C1 en 12 min vers le centre de Malaga, Torremolinos et Fuengirola", es: "Tren Cercanías C1 en 12 min al centro de Málaga, Torremolinos y Fuengirola", it: "Treno C1 in 12 min per il centro di Malaga, Torremolinos e Fuengirola" },
          { tr: "Eindhoven, Rotterdam, Amsterdam ve Düsseldorf'tan yıl boyu direkt uçuş", en: "Year-round direct flights from Eindhoven, Rotterdam, Amsterdam and Düsseldorf", nl: "Het hele jaar directe vluchten vanaf Eindhoven, Rotterdam, Amsterdam en Düsseldorf", de: "Ganzjährige Direktflüge ab Eindhoven, Rotterdam, Amsterdam und Düsseldorf", fr: "Vols directs toute l'année depuis Eindhoven, Rotterdam, Amsterdam et Düsseldorf", es: "Vuelos directos todo el año desde Eindhoven, Róterdam, Ámsterdam y Düsseldorf", it: "Voli diretti tutto l'anno da Eindhoven, Rotterdam, Amsterdam e Düsseldorf" },
          { tr: "Transavia, Ryanair, Vueling ve KLM ana taşıyıcılar", en: "Transavia, Ryanair, Vueling and KLM operate daily services", nl: "Transavia, Ryanair, Vueling en KLM vliegen dagelijks op Málaga", de: "Transavia, Ryanair, Vueling und KLM fliegen täglich nach Málaga", fr: "Transavia, Ryanair, Vueling et KLM assurent des vols quotidiens", es: "Transavia, Ryanair, Vueling y KLM operan vuelos diarios", it: "Transavia, Ryanair, Vueling e KLM operano voli giornalieri" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Málaga notu", en: "Güneş · Málaga tip", nl: "Güneş · tip voor Málaga", de: "Güneş · Málaga-Tipp", fr: "Güneş · conseil Malaga", es: "Güneş · consejo Málaga", it: "Güneş · consiglio Malaga" },
        quote: { tr: "“Kış güneşinde bile 18–20°C; Eindhoven ve Rotterdam kalkışları genelde en ucuzu.”", en: "“Even winter sun hits 18–20°C; Eindhoven and Rotterdam departures are often cheapest.”", nl: "“Zelfs in de winter 18–20°C; vliegtickets vanaf Eindhoven en Rotterdam zijn vaak het voordeligst.”", de: "“Selbst im Winter 18–20°C; Abflüge ab Eindhoven und Rotterdam sind oft am günstigsten.”", fr: "“Même en hiver il fait 18–20°C ; les départs d'Eindhoven et Rotterdam sont souvent les moins chers.”", es: "“Incluso en invierno alcanza 18–20°C; los vuelos desde Eindhoven y Róterdam suelen ser los más baratos.”", it: "“Anche in inverno ci sono 18–20°C; i voli da Eindhoven e Rotterdam sono spesso i più convenienti.”" },
      },
      BAG_TIP,
    ],
    others: ["ALC", "SVQ", "PMI", "VLC", "BCN"],
  },

  ALC: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "ALC",
    airports: [
      {
        code: "ALC",
        name: { tr: "Alicante-Elche Havalimanı", en: "Alicante-Elche Airport", nl: "Alicante-Elche Airport", de: "Flughafen Alicante-Elche", fr: "Aéroport d'Alicante-Elche", es: "Aeropuerto de Alicante-Elche", it: "Aeroporto di Alicante-Elche" },
        side: { tr: "Alicante ~11 km · Benidorm ~55 km", en: "~11 km to Alicante · ~55 km to Benidorm", nl: "~11 km van Alicante · ~55 km van Benidorm", de: "~11 km bis Alicante · ~55 km bis Benidorm", fr: "~11 km d'Alicante · ~55 km de Benidorm", es: "~11 km de Alicante · ~55 km de Benidorm", it: "~11 km da Alicante · ~55 km da Benidorm" },
        tone: "ink",
        facts: [
          { tr: "Eindhoven, Rotterdam ve Amsterdam'dan yıl boyu yoğun Transavia & Ryanair seferleri", en: "Frequent year-round Transavia & Ryanair flights from Eindhoven, Rotterdam and Amsterdam", nl: "Het hele jaar door veel Transavia- en Ryanair-vluchten vanaf Eindhoven, Rotterdam en Amsterdam", de: "Ganzjährig viele Transavia- und Ryanair-Flüge ab Eindhoven, Rotterdam und Amsterdam", fr: "Vols fréquents Transavia et Ryanair depuis Eindhoven, Rotterdam et Amsterdam", es: "Vuelos frecuentes de Transavia y Ryanair desde Eindhoven, Róterdam y Ámsterdam", it: "Voli frequenti Transavia e Ryanair da Eindhoven, Rotterdam e Amsterdam" },
          { tr: "C6 otobüsüyle Alicante merkeze ~20 dakika; Benidorm ve Torrevieja'ya direkt otobüs var", en: "Bus C6 to Alicante centre (~20 min), plus direct coaches to Benidorm and Torrevieja", nl: "Bus C6 rijdt in ~20 min naar Alicante centrum; directe bussen naar Benidorm en Torrevieja", de: "Bus C6 in ~20 Min. nach Alicante Zentrum; Direktbusse nach Benidorm und Torrevieja", fr: "Bus C6 vers le centre d'Alicante (~20 min) et cars directs pour Benidorm et Torrevieja", es: "Autobús C6 al centro de Alicante (~20 min) y buses directos a Benidorm y Torrevieja", it: "Bus C6 per il centro di Alicante (~20 min) e pullman diretti per Benidorm e Torrevieja" },
        ],
      },
    ],
    tips: [
      {
        character: "gunes",
        role: { tr: "Güneş · Costa Blanca notu", en: "Güneş · Costa Blanca tip", nl: "Güneş · tip voor Costa Blanca", de: "Güneş · Costa-Blanca-Tipp", fr: "Güneş · conseil Costa Blanca", es: "Güneş · consejo Costa Blanca", it: "Güneş · consiglio Costa Blanca" },
        quote: { tr: "“Salı–Çarşamba uçuşları Eindhoven ve Rotterdam çıkışlarında hafta sonuna göre yarı fiyatına inebilir.”", en: "“Tuesday–Wednesday flights from Eindhoven and Rotterdam can be half the weekend price.”", nl: "“Dinsdag- en woensdagvluchten vanaf Eindhoven of Rotterdam zijn vaak veel goedkoper dan het weekend.”", de: "“Flüge dienstags oder mittwochs ab Eindhoven oder Rotterdam sind oft deutlich günstiger.”", fr: "“Les vols du mardi et mercredi depuis Eindhoven ou Rotterdam coûtent souvent bien moins cher.”", es: "“Los vuelos de martes y miércoles desde Eindhoven o Róterdam suelen ser mucho más baratos.”", it: "“I voli di martedì e mercoledì da Eindhoven o Rotterdam costano spesso molto meno.”" },
      },
      BAG_TIP,
    ],
    others: ["AGP", "VLC", "PMI", "IBZ", "BCN"],
  },

  VLC: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "VLC",
    airports: [
      {
        code: "VLC",
        name: { tr: "Valencia Havalimanı", en: "Valencia Airport", nl: "Valencia Airport (Manises)", de: "Flughafen Valencia", fr: "Aéroport de Valence", es: "Aeropuerto de Valencia", it: "Aeroporto di Valencia" },
        side: { tr: "Merkeze ~8 km", en: "~8 km to city centre", nl: "~8 km van het centrum", de: "~8 km bis ins Zentrum", fr: "~8 km du centre-ville", es: "~8 km del centro", it: "~8 km dal centro" },
        tone: "ink",
        facts: [
          { tr: "Metro 3 ve 5 numaralı hatlarla 20 dakikada doğrudan şehir merkezine", en: "Metro lines 3 and 5 reach the city centre in 20 minutes", nl: "Met metrolijn 3 en 5 sta je in 20 minuten midden in het centrum", de: "Mit den Metro-Linien 3 und 5 in 20 Minuten direkt ins Zentrum", fr: "Les lignes de métro 3 et 5 rejoignent le centre en 20 minutes", es: "Las líneas 3 y 5 de metro llegan al centro en 20 minutos", it: "Le linee metro 3 e 5 raggiungono il centro in 20 minuti" },
          { tr: "Eindhoven, Amsterdam ve Rotterdam'dan direkt Transavia, Ryanair, KLM ve Vueling uçuşları", en: "Direct flights from Eindhoven, Amsterdam and Rotterdam with Transavia, Ryanair, KLM and Vueling", nl: "Rechtstreeks vanaf Eindhoven, Amsterdam en Rotterdam met Transavia, Ryanair, KLM en Vueling", de: "Direktflüge ab Eindhoven, Amsterdam und Rotterdam mit Transavia, Ryanair, KLM und Vueling", fr: "Vols directs depuis Eindhoven, Amsterdam et Rotterdam avec Transavia, Ryanair, KLM et Vueling", es: "Vuelos directos desde Eindhoven, Ámsterdam y Róterdam con Transavia, Ryanair, KLM y Vueling", it: "Voli diretti da Eindhoven, Amsterdam e Rotterdam con Transavia, Ryanair, KLM e Vueling" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["ALC", "BCN", "PMI", "AGP", "SVQ"],
  },

  SVQ: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "SVQ",
    airports: [
      {
        code: "SVQ",
        name: { tr: "Sevilla Havalimanı", en: "Seville Airport (San Pablo)", nl: "Sevilla Airport (San Pablo)", de: "Flughafen Sevilla", fr: "Aéroport de Séville", es: "Aeropuerto de Sevilla", it: "Aeroporto di Siviglia" },
        side: { tr: "Merkeze ~10 km", en: "~10 km to centre", nl: "~10 km van het centrum", de: "~10 km bis ins Zentrum", fr: "~10 km du centre", es: "~10 km del centro", it: "~10 km dal centro" },
        tone: "ink",
        facts: [
          { tr: "EA ekspres otobüsüyle Santa Justa tren garı ve merkeze ~30 dakika", en: "EA airport bus reaches Santa Justa station and the centre in ~30 min", nl: "Met bus EA in ca. 30 minuten naar station Santa Justa en het centrum", de: "Mit dem Bus EA in ca. 30 Min. zum Bahnhof Santa Justa und ins Zentrum", fr: "Bus EA en ~30 min vers la gare Santa Justa et le centre", es: "Autobús EA en ~30 min hasta la estación de Santa Justa y el centro", it: "Autobus EA in ~30 min verso la stazione Santa Justa e il centro" },
          { tr: "Eindhoven, Amsterdam ve Rotterdam'dan direkt Ryanair & Transavia seferleri", en: "Direct Ryanair & Transavia flights from Eindhoven, Amsterdam and Rotterdam", nl: "Rechtstreekse vluchten met Ryanair en Transavia vanaf Eindhoven, Amsterdam en Rotterdam", de: "Direktflüge mit Ryanair und Transavia ab Eindhoven, Amsterdam und Rotterdam", fr: "Vols directs Ryanair et Transavia depuis Eindhoven, Amsterdam et Rotterdam", es: "Vuelos directos de Ryanair y Transavia desde Eindhoven, Ámsterdam y Róterdam", it: "Voli diretti Ryanair e Transavia da Eindhoven, Amsterdam e Rotterdam" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["AGP", "VLC", "MAD", "BCN", "LIS"],
  },

  IBZ: {
    illustration: "barselona",
    heroBg: "#FFE2C6",
    airportsShort: "IBZ",
    airports: [
      {
        code: "IBZ",
        name: { tr: "Ibiza Havalimanı", en: "Ibiza Airport", nl: "Ibiza Airport", de: "Flughafen Ibiza", fr: "Aéroport d'Ibiza", es: "Aeropuerto de Ibiza", it: "Aeroporto di Ibiza" },
        side: { tr: "Ibiza merkeze ~7 km", en: "~7 km to Ibiza Town", nl: "~7 km van Ibiza-Stad", de: "~7 km bis Ibiza-Stadt", fr: "~7 km d'Ibiza-Ville", es: "~7 km de Ibiza ciudad", it: "~7 km da Ibiza città" },
        tone: "ink",
        facts: [
          { tr: "10 numaralı otobüsle Ibiza merkeze ~20 dakika", en: "Bus 10 connects to Ibiza Town in ~20 minutes", nl: "Bus 10 rijdt in ~20 minuten naar Ibiza-Stad", de: "Bus 10 fährt in ~20 Minuten nach Ibiza-Stadt", fr: "Le bus 10 rejoint Ibiza-Ville en ~20 minutes", es: "El autobús 10 llega a Ibiza ciudad en ~20 minutos", it: "L'autobus 10 collega a Ibiza città in ~20 minuti" },
          { tr: "Nisan–Ekim arası Amsterdam, Eindhoven, Rotterdam ve Düsseldorf'tan sık direkt uçuş", en: "Frequent April–October direct flights from Amsterdam, Eindhoven, Rotterdam and Düsseldorf", nl: "Van april t/m oktober veel directe vluchten vanaf Amsterdam, Eindhoven, Rotterdam en Düsseldorf", de: "Von April bis Oktober häufige Direktflüge ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf", fr: "Vols directs fréquents d'avril à octobre depuis Amsterdam, Eindhoven, Rotterdam et Düsseldorf", es: "Vuelos directos frecuentes de abril a octubre desde Ámsterdam, Eindhoven, Róterdam y Düsseldorf", it: "Voli diretti frequenti da aprile a ottobre da Amsterdam, Eindhoven, Rotterdam e Düsseldorf" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["PMI", "ALC", "VLC", "BCN", "AGP"],
  },

  RAK: {
    illustration: "dubai",
    heroBg: "#FFE8B8",
    airportsShort: "RAK",
    airports: [
      {
        code: "RAK",
        name: { tr: "Marakeş Menara Havalimanı", en: "Marrakesh Menara Airport", nl: "Marrakech Menara Airport", de: "Flughafen Marrakesch-Menara", fr: "Aéroport de Marrakech-Ménara", es: "Aeropuerto de Marrakech-Menara", it: "Aeroporto di Marrakech-Menara" },
        side: { tr: "Medina'ya ~6 km", en: "~6 km to the Medina", nl: "~6 km van de Medina", de: "~6 km bis zur Medina", fr: "~6 km de la Médina", es: "~6 km de la Medina", it: "~6 km dalla Medina" },
        tone: "ink",
        facts: [
          { tr: "L19 havalimanı otobüsüyle Jemaa el-Fnaa meydanına ~20 dakika", en: "Airport bus L19 reaches Jemaa el-Fnaa square in ~20 min", nl: "Met bus L19 in ca. 20 minuten naar het Jemaa el-Fnaa plein", de: "Mit dem Bus L19 in ca. 20 Minuten zum Platz Djemaa el Fna", fr: "Bus L19 en ~20 min jusqu'à la place Jemaa el-Fna", es: "Autobús L19 en ~20 min hasta la plaza Jemaa el-Fna", it: "Autobus L19 in ~20 min fino a piazza Jemaa el-Fna" },
          { tr: "Amsterdam, Eindhoven, Brüksel ve Düsseldorf'tan Transavia, Ryanair, easyJet ve TUI fly uçuşları", en: "Direct flights from Amsterdam, Eindhoven, Brussels and Düsseldorf with Transavia, Ryanair, easyJet & TUI fly", nl: "Rechtstreekse vluchten vanaf Amsterdam, Eindhoven, Brussel en Düsseldorf met Transavia, Ryanair, easyJet en TUI fly", de: "Direktflüge ab Amsterdam, Eindhoven, Brüssel und Düsseldorf mit Transavia, Ryanair, easyJet & TUI fly", fr: "Vols directs depuis Amsterdam, Eindhoven, Bruxelles et Düsseldorf avec Transavia, Ryanair, easyJet et TUI fly", es: "Vuelos directos desde Ámsterdam, Eindhoven, Bruselas y Düsseldorf con Transavia, Ryanair, easyJet y TUI fly", it: "Voli diretti da Amsterdam, Eindhoven, Bruxelles e Düsseldorf con Transavia, Ryanair, easyJet e TUI fly" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["NDR", "TNG", "CMN", "AGP"],
  },

  NDR: {
    illustration: "dubai",
    heroBg: "#FFE8B8",
    airportsShort: "NDR",
    airports: [
      {
        code: "NDR",
        name: { tr: "Nador Al Aaroui Havalimanı", en: "Nador International Airport", nl: "Nador Al Aaroui Airport", de: "Flughafen Nador", fr: "Aéroport de Nador-Al Aroui", es: "Aeropuerto de Nador", it: "Aeroporto di Nador" },
        side: { tr: "Nador merkeze ~24 km", en: "~24 km to Nador centre", nl: "~24 km van Nador centrum", de: "~24 km bis Nador Zentrum", fr: "~24 km du centre de Nador", es: "~24 km del centro de Nador", it: "~24 km dal centro di Nador" },
        tone: "ink",
        facts: [
          { tr: "Amsterdam, Rotterdam, Eindhoven, Brüksel ve Düsseldorf'tan Air Arabia Maroc, Royal Air Maroc, TUI fly ve Transavia seferleri", en: "Air Arabia Maroc, Royal Air Maroc, TUI fly and Transavia serve Nador from NL, BE and DE", nl: "Air Arabia Maroc, Royal Air Maroc, TUI fly en Transavia vliegen vanaf Nederland, België en Düsseldorf op Nador", de: "Air Arabia Maroc, Royal Air Maroc, TUI fly und Transavia fliegen ab NL, BE und Düsseldorf nach Nador", fr: "Air Arabia Maroc, Royal Air Maroc, TUI fly et Transavia relient les Pays-Bas, la Belgique et Düsseldorf à Nador", es: "Air Arabia Maroc, Royal Air Maroc, TUI fly y Transavia conectan Países Bajos, Bélgica y Düsseldorf con Nador", it: "Air Arabia Maroc, Royal Air Maroc, TUI fly e Transavia collegano Paesi Bassi, Belgio e Düsseldorf a Nador" },
          { tr: "Yaz tatilinde (Temmuz–Ağustos) erken rezervasyon ve Düsseldorf/Brüksel kıyaslaması ciddi tasarruf sağlar", en: "Booking early and comparing Düsseldorf/Brussels saves significantly in July–August", nl: "In de zomervakantie loont vroeg boeken en vergelijken met Brussel (BRU) en Düsseldorf (DUS)", de: "In den Sommerferien lohnt sich frühes Buchen und der Vergleich mit Brüssel und Düsseldorf", fr: "En été, réserver tôt et comparer avec Bruxelles et Düsseldorf permet de belles économies", es: "En verano conviene reservar con antelación y comparar con Bruselas y Düsseldorf", it: "In estate conviene prenotare presto e confrontare Bruxelles e Düsseldorf" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["TNG", "CMN", "RAK", "AGP"],
  },

  TNG: {
    illustration: "dubai",
    heroBg: "#FFE8B8",
    airportsShort: "TNG",
    airports: [
      {
        code: "TNG",
        name: { tr: "Tanca Ibn Battuta Havalimanı", en: "Tangier Ibn Battuta Airport", nl: "Tanger Ibn Battuta Airport", de: "Flughafen Tanger", fr: "Aéroport de Tanger-Ibn Battouta", es: "Aeropuerto de Tánger", it: "Aeroporto di Tangeri" },
        side: { tr: "Tanca merkeze ~15 km", en: "~15 km to Tangier centre", nl: "~15 km van Tanger centrum", de: "~15 km bis Tanger Zentrum", fr: "~15 km du centre de Tanger", es: "~15 km del centro de Tánger", it: "~15 km dal centro di Tangeri" },
        tone: "ink",
        facts: [
          { tr: "Rotterdam, Amsterdam, Eindhoven ve Brüksel'den direkt Air Arabia Maroc, Royal Air Maroc, Transavia ve Ryanair uçuşları", en: "Direct flights from Rotterdam, Amsterdam, Eindhoven and Brussels with Air Arabia Maroc, RAM, Transavia & Ryanair", nl: "Directe vluchten vanaf Rotterdam, Amsterdam, Eindhoven en Brussel met Air Arabia Maroc, Royal Air Maroc, Transavia en Ryanair", de: "Direktflüge ab Rotterdam, Amsterdam, Eindhoven und Brüssel mit Air Arabia Maroc, RAM, Transavia & Ryanair", fr: "Vols directs depuis Rotterdam, Amsterdam, Eindhoven et Bruxelles avec Air Arabia Maroc, RAM, Transavia et Ryanair", es: "Vuelos directos desde Róterdam, Ámsterdam, Eindhoven y Bruselas con Air Arabia Maroc, RAM, Transavia y Ryanair", it: "Voli diretti da Rotterdam, Amsterdam, Eindhoven e Bruxelles con Air Arabia Maroc, RAM, Transavia e Ryanair" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["NDR", "CMN", "RAK", "AGP"],
  },

  CMN: {
    illustration: "dubai",
    heroBg: "#FFE8B8",
    airportsShort: "CMN",
    airports: [
      {
        code: "CMN",
        name: { tr: "Kazablanka Mohammed V Havalimanı", en: "Casablanca Mohammed V Airport", nl: "Casablanca Mohammed V Airport", de: "Flughafen Casablanca", fr: "Aéroport de Casablanca-Mohammed V", es: "Aeropuerto de Casablanca", it: "Aeroporto di Casablanca" },
        side: { tr: "Merkeze ~30 km (ONCF tren bağlantısı)", en: "~30 km to centre (ONCF airport train)", nl: "~30 km van het centrum (ONCF-trein)", de: "~30 km bis ins Zentrum (ONCF-Zug)", fr: "~30 km du centre (train ONCF)", es: "~30 km del centro (tren ONCF)", it: "~30 km dal centro (treno ONCF)" },
        tone: "ink",
        facts: [
          { tr: "Havalimanı terminalinden kalkan ONCF treniyle Casa Voyageurs'a ~35 dakika", en: "ONCF airport train reaches Casa Voyageurs station in ~35 min", nl: "De ONCF-trein vanaf de terminal rijdt in ~35 minuten naar station Casa Voyageurs", de: "Der ONCF-Zug ab dem Terminal erreicht Casa Voyageurs in ~35 Min.", fr: "Le train ONCF depuis le terminal rejoint Casa Voyageurs en ~35 min", es: "El tren ONCF desde la terminal llega a Casa Voyageurs en ~35 min", it: "Il treno ONCF dal terminal raggiunge Casa Voyageurs in ~35 min" },
          { tr: "Amsterdam, Rotterdam ve Brüksel'den Royal Air Maroc ve Transavia direkt uçar", en: "Royal Air Maroc and Transavia fly direct from Amsterdam, Rotterdam and Brussels", nl: "Royal Air Maroc en Transavia vliegen rechtstreeks vanaf Amsterdam, Rotterdam en Brussel", de: "Royal Air Maroc und Transavia fliegen direkt ab Amsterdam, Rotterdam und Brüssel", fr: "Royal Air Maroc et Transavia volent en direct depuis Amsterdam, Rotterdam et Bruxelles", es: "Royal Air Maroc y Transavia vuelan directo desde Ámsterdam, Róterdam y Bruselas", it: "Royal Air Maroc e Transavia volano diretti da Amsterdam, Rotterdam e Bruxelles" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["RAK", "NDR", "TNG"],
  },

  GZP: {
    illustration: "antalya",
    heroBg: "#BFE3FF",
    airportsShort: "GZP",
    airports: [
      {
        code: "GZP",
        name: { tr: "Gazipaşa-Alanya Havalimanı", en: "Gazipaşa-Alanya Airport", nl: "Gazipaşa-Alanya Airport", de: "Flughafen Gazipaşa-Alanya", fr: "Aéroport de Gazipaşa-Alanya", es: "Aeropuerto de Gazipaşa-Alanya", it: "Aeroporto di Gazipaşa-Alanya" },
        side: { tr: "Alanya merkeze ~40 km", en: "~40 km to Alanya centre", nl: "~40 km van Alanya centrum", de: "~40 km bis Alanya Zentrum", fr: "~40 km du centre d'Alanya", es: "~40 km del centro de Alanya", it: "~40 km dal centro di Alanya" },
        tone: "ink",
        facts: [
          { tr: "Alanya otellerine Antalya Havalimanı'na göre 1 saatten fazla zaman kazandırır", en: "Saves over an hour of transfer time to Alanya compared to Antalya Airport (AYT)", nl: "Bespaart ruim een uur transfer naar Alanya vergeleken met Antalya Airport (AYT)", de: "Spart über eine Stunde Transferzeit nach Alanya gegenüber Antalya (AYT)", fr: "Fait gagner plus d'une heure de transfert vers Alanya par rapport à Antalya (AYT)", es: "Ahorra más de una hora de traslado a Alanya frente al aeropuerto de Antalya (AYT)", it: "Fa risparmiare oltre un'ora di trasferimento verso Alanya rispetto ad Antalya (AYT)" },
          { tr: "Corendon yaz sezonunda Amsterdam ve Rotterdam'dan direkt uçar; yıl boyu Pegasus & THY İstanbul aktarmalı gelir", en: "Corendon flies direct in summer from NL; Pegasus & Turkish Airlines connect year-round via Istanbul", nl: "Corendon vliegt in de zomer rechtstreeks vanaf Nederland; via Istanbul vlieg je het hele jaar met Pegasus en Turkish Airlines", de: "Corendon fliegt im Sommer direkt; ganzjährig Verbindungen über Istanbul mit Pegasus & Turkish Airlines", fr: "Corendon opère des vols directs en été ; liaisons toute l'année via Istanbul avec Pegasus et Turkish Airlines", es: "Corendon vuela directo en verano; todo el año con escala en Estambul vía Pegasus y Turkish Airlines", it: "Corendon vola diretto in estate; collegamenti tutto l'anno via Istanbul con Pegasus e Turkish Airlines" },
        ],
      },
    ],
    tips: [BAG_TIP, PASSPORT_TIP],
    others: ["AYT", "DLM", "BJV", "IST"],
  },
};

export const CITY_HERO_ART: Record<string, { illustration: HeroArtKey; heroBg: string }> = {
  IST: { illustration: "istanbul", heroBg: "#FFD9C7" },
  SAW: { illustration: "istanbul", heroBg: "#FFD9C7" },
  AYT: { illustration: "antalya", heroBg: "#BFE3FF" },
  ADB: { illustration: "izmir", heroBg: "#D7ECFF" },
  ESB: { illustration: "ankara", heroBg: "#FFE2C6" },
  BJV: { illustration: "bodrum", heroBg: "#BFE3FF" },
  GZT: { illustration: "gaziantep", heroBg: "#FFE8B8" },
  TZX: { illustration: "trabzon", heroBg: "#D8F1E2" },
  ASR: { illustration: "kayseri", heroBg: "#D7ECFF" },
  DLM: { illustration: "dalaman", heroBg: "#D7ECFF" },
  KYA: { illustration: "konya", heroBg: "#FFF1C9" },
  SZF: { illustration: "samsun", heroBg: "#D8F1E2" },
  ADA: { illustration: "adana", heroBg: "#FFE2C6" },
  MLX: { illustration: "malatya", heroBg: "#FFE8B8" },
  NAV: { illustration: "kapadokya", heroBg: "#FFE8B8" },
  LON: { illustration: "londra", heroBg: "#D7ECFF" },
  LHR: { illustration: "londra", heroBg: "#D7ECFF" },
  BCN: { illustration: "barselona", heroBg: "#FFE2C6" },
  ROM: { illustration: "roma", heroBg: "#FFE2C6" },
  FCO: { illustration: "roma", heroBg: "#FFE2C6" },
  LIS: { illustration: "lizbon", heroBg: "#FFE8B8" },
  PAR: { illustration: "paris", heroBg: "#FCE2EC" },
  CDG: { illustration: "paris", heroBg: "#FCE2EC" },
  AMS: { illustration: "amsterdam", heroBg: "#D7ECFF" },
  DXB: { illustration: "dubai", heroBg: "#FFE2C6" },
  NYC: { illustration: "new-york", heroBg: "#D7ECFF" },
  JFK: { illustration: "new-york", heroBg: "#D7ECFF" },
  CUR: { illustration: "antalya", heroBg: "#BFE3FF" },
  PMI: { illustration: "barselona", heroBg: "#FFE2C6" },
  AGP: { illustration: "barselona", heroBg: "#FFE2C6" },
  ALC: { illustration: "barselona", heroBg: "#FFE2C6" },
  VLC: { illustration: "barselona", heroBg: "#FFE2C6" },
  SVQ: { illustration: "barselona", heroBg: "#FFE2C6" },
  IBZ: { illustration: "barselona", heroBg: "#FFE2C6" },
  RAK: { illustration: "dubai", heroBg: "#FFE8B8" },
  NDR: { illustration: "dubai", heroBg: "#FFE8B8" },
  TNG: { illustration: "dubai", heroBg: "#FFE8B8" },
  CMN: { illustration: "dubai", heroBg: "#FFE8B8" },
  GZP: { illustration: "antalya", heroBg: "#BFE3FF" },
};

export function heroArtForDestination(code: string): { illustration: HeroArtKey; heroBg: string } {
  const clean = code.replace(/^city:/, "").toUpperCase();
  return CITY_HERO_ART[clean] ?? { illustration: "sky", heroBg: "#EAF3FF" };
}

export function guideForDestination(code: string): CityGuide | null {
  const clean = code.replace(/^city:/, "").toUpperCase();
  if (CITY_GUIDES[clean]) return CITY_GUIDES[clean];
  if (clean === "SAW") return CITY_GUIDES.IST;
  if (clean === "LHR" || clean === "LGW" || clean === "STN") return CITY_GUIDES.LON;
  if (clean === "FCO" || clean === "CIA") return CITY_GUIDES.ROM;
  if (clean === "CDG" || clean === "ORY") return CITY_GUIDES.PAR;
  if (clean === "JFK" || clean === "EWR" || clean === "LGA") return CITY_GUIDES.NYC;
  return null;
}
