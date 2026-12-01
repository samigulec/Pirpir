// Hollanda–Türkiye hattında sık uçan 6 havayolunun özet bagaj kuralları tablosu (7 dil).
// Kesin bagaj hakları seçilen bilet paketine göre değiştiğinden alt notta açıkça belirtilir.
import { pick, type L } from "@/data/mock/routes";

type BaggageRow = {
  airline: string;
  cabin: L;
  checked: L;
};

const COPY = {
  title: {
    tr: "Hollanda–Türkiye havayolları bagaj özeti",
    en: "Baggage rules on Netherlands–Turkey airlines",
    nl: "Bagageregels van maatschappijen naar Turkije",
    de: "Gepäckregeln der Airlines in die Türkei",
    fr: "Règles bagages des compagnies vers la Turquie",
    es: "Normas de equipaje en vuelos a Turquía",
    it: "Regole bagagli delle compagnie per la Turchia",
  } satisfies L,
  colAirline: { tr: "Havayolu", en: "Airline", nl: "Maatschappij", de: "Airline", fr: "Compagnie", es: "Aerolínea", it: "Compagnia" } satisfies L,
  colCabin: { tr: "El / kabin bagajı", en: "Cabin / hand luggage", nl: "Handbagage", de: "Handgepäck", fr: "Bagage cabine", es: "Equipaje de mano", it: "Bagaglio a mano" } satisfies L,
  colChecked: { tr: "Kayıtlı bagaj", en: "Checked luggage", nl: "Ruimbagage", de: "Aufgabegepäck", fr: "Bagage en soute", es: "Equipaje facturado", it: "Bagaglio da stiva" } satisfies L,
  note: {
    tr: "Bagaj hakkı seçilen bilet paketine (Light/Eco/Flex) göre değişir; kesin ölçü ve kg bilgisi satın alma adımında satıcıda gösterilir.",
    en: "Allowances depend on the fare bundle (Light/Eco/Flex); exact dimensions and weights are confirmed at checkout.",
    nl: "Bagage hangt af van het gekozen tarief (Light/Eco/Flex); exacte maten en kilo's zie je bij het boeken.",
    de: "Freigepäck hängt vom Tarif (Light/Eco/Flex) ab; genaue Maße und Gewichte werden bei der Buchung bestätigt.",
    fr: "La franchise dépend du tarif choisi (Light/Eco/Flex) ; les dimensions exactes sont confirmées au paiement.",
    es: "La franquicia depende de la tarifa (Light/Eco/Flex); las medidas exactas se confirman al reservar.",
    it: "La franchigia dipende dalla tariffa (Light/Eco/Flex); dimensioni e chili esatti sono confermati al checkout.",
  } satisfies L,
};

const ROWS: BaggageRow[] = [
  {
    airline: "Turkish Airlines",
    cabin: {
      tr: "8 kg kabin (55×40×23 cm) + 4 kg kişisel eşya",
      en: "8 kg cabin (55×40×23 cm) + 4 kg personal item",
      nl: "8 kg handbagage (55×40×23 cm) + 4 kg persoonlijk item",
      de: "8 kg Handgepäck (55×40×23 cm) + 4 kg persönlicher Gegenstand",
      fr: "8 kg cabine (55×40×23 cm) + 4 kg effet personnel",
      es: "8 kg cabina (55×40×23 cm) + 4 kg artículo personal",
      it: "8 kg cabina (55×40×23 cm) + 4 kg oggetto personale",
    },
    checked: {
      tr: "EcoFly'da ek ücretli; ExtraFly/PrimeFly'da 20–30 kg dahil",
      en: "Extra on EcoFly; 20–30 kg included on ExtraFly/PrimeFly",
      nl: "Extra bij EcoFly; 20–30 kg inbegrepen bij ExtraFly/PrimeFly",
      de: "Aufpreis bei EcoFly; 20–30 kg bei ExtraFly/PrimeFly",
      fr: "En option sur EcoFly ; 20–30 kg inclus en ExtraFly/PrimeFly",
      es: "Extra en EcoFly; 20–30 kg incluidos en ExtraFly/PrimeFly",
      it: "Extra su EcoFly; 20–30 kg inclusi in ExtraFly/PrimeFly",
    },
  },
  {
    airline: "Pegasus",
    cabin: {
      tr: "Light'ta 3 kg koltuk altı (40×30×15 cm); Saver'da 8 kg kabin",
      en: "Light: 3 kg under-seat (40×30×15 cm); Saver: 8 kg cabin",
      nl: "Light: 3 kg onder stoel (40×30×15 cm); Saver: 8 kg trolley",
      de: "Light: 3 kg unter Sitz (40×30×15 cm); Saver: 8 kg Kabine",
      fr: "Light : 3 kg sous le siège (40×30×15 cm) ; Saver : 8 kg cabine",
      es: "Light: 3 kg bajo asiento (40×30×15 cm); Saver: 8 kg cabina",
      it: "Light: 3 kg sotto sedile (40×30×15 cm); Saver: 8 kg cabina",
    },
    checked: {
      tr: "Light'ta hariç; Saver/Plus paketlerde 20 kg dahil",
      en: "Excluded on Light; 20 kg included on Saver/Plus",
      nl: "Niet inbegrepen bij Light; 20 kg bij Saver/Plus",
      de: "Bei Light gegen Aufpreis; 20 kg bei Saver/Plus",
      fr: "Non inclus en Light ; 20 kg inclus en Saver/Plus",
      es: "No incluido en Light; 20 kg en Saver/Plus",
      it: "Escluso in Light; 20 kg inclusi in Saver/Plus",
    },
  },
  {
    airline: "AJet",
    cabin: {
      tr: "Basic'te 4 kg kişisel eşya; EcoJet+ paketlerde 8 kg kabin",
      en: "Basic: 4 kg personal item; EcoJet+: 8 kg cabin bag",
      nl: "Basic: 4 kg persoonlijk item; EcoJet+: 8 kg handbagage",
      de: "Basic: 4 kg persönlicher Gegenstand; EcoJet+: 8 kg Kabine",
      fr: "Basic : 4 kg effet personnel ; EcoJet+ : 8 kg cabine",
      es: "Basic: 4 kg artículo personal; EcoJet+: 8 kg cabina",
      it: "Basic: 4 kg oggetto personale; EcoJet+: 8 kg cabina",
    },
    checked: {
      tr: "Basic'te hariç; EcoJet/Flex'te 20 kg kayıtlı bagaj dahil",
      en: "Excluded on Basic; 20 kg checked included on EcoJet/Flex",
      nl: "Niet bij Basic; 20 kg ruimbagage bij EcoJet/Flex",
      de: "Nicht bei Basic; 20 kg Aufgabegepäck bei EcoJet/Flex",
      fr: "Non inclus en Basic ; 20 kg soute en EcoJet/Flex",
      es: "No en Basic; 20 kg facturados en EcoJet/Flex",
      it: "Non in Basic; 20 kg stiva in EcoJet/Flex",
    },
  },
  {
    airline: "SunExpress",
    cabin: {
      tr: "SunLight'ta 4 kg koltuk altı; SunEco+ paketlerde 8 kg kabin",
      en: "SunLight: 4 kg under-seat; SunEco+: 8 kg cabin bag",
      nl: "SunLight: 4 kg onder stoel; SunEco+: 8 kg handbagage",
      de: "SunLight: 4 kg unter Sitz; SunEco+: 8 kg Handgepäck",
      fr: "SunLight : 4 kg sous le siège ; SunEco+ : 8 kg cabine",
      es: "SunLight: 4 kg bajo asiento; SunEco+: 8 kg cabina",
      it: "SunLight: 4 kg sotto sedile; SunEco+: 8 kg cabina",
    },
    checked: {
      tr: "SunLight'ta hariç; SunEco/Classic'te 20–25 kg dahil",
      en: "Excluded on SunLight; 20–25 kg included on SunEco/Classic",
      nl: "Niet bij SunLight; 20–25 kg inbegrepen bij SunEco/Classic",
      de: "Nicht bei SunLight; 20–25 kg bei SunEco/Classic",
      fr: "Non en SunLight ; 20–25 kg inclus en SunEco/Classic",
      es: "No en SunLight; 20–25 kg incluidos en SunEco/Classic",
      it: "Non in SunLight; 20–25 kg inclusi in SunEco/Classic",
    },
  },
  {
    airline: "Corendon",
    cabin: {
      tr: "Eco'da 40×30×20 cm koltuk altı; Flex'te 8 kg üst dolap",
      en: "Eco: 40×30×20 cm under-seat; Flex: 8 kg overhead cabin",
      nl: "Eco: 40×30×20 cm onder stoel; Flex: 8 kg trolley in bagagevak",
      de: "Eco: 40×30×20 cm unter Sitz; Flex: 8 kg Kabinengepäck",
      fr: "Eco : 40×30×20 cm sous le siège ; Flex : 8 kg cabine",
      es: "Eco: 40×30×20 cm bajo asiento; Flex: 8 kg cabina",
      it: "Eco: 40×30×20 cm sotto sedile; Flex: 8 kg cabina",
    },
    checked: {
      tr: "Eco'da ek ücretli; Flex/Premium paketlerde 20–30 kg",
      en: "Extra on Eco; 20–30 kg on Flex/Premium",
      nl: "Bijboeken bij Eco; 20–30 kg bij Flex/Premium",
      de: "Zubuchbar bei Eco; 20–30 kg bei Flex/Premium",
      fr: "En option en Eco ; 20–30 kg en Flex/Premium",
      es: "Extra en Eco; 20–30 kg en Flex/Premium",
      it: "Extra in Eco; 20–30 kg in Flex/Premium",
    },
  },
  {
    airline: "Transavia",
    cabin: {
      tr: "Basic'te 40×30×20 cm koltuk altı; kabin bavulu (10 kg) ek",
      en: "Basic: 40×30×20 cm under-seat; 10 kg cabin trolley extra",
      nl: "Basic: 40×30×20 cm onder stoel; 10 kg trolley bijboeken",
      de: "Basic: 40×30×20 cm unter Sitz; 10 kg Trolley gegen Aufpreis",
      fr: "Basic : 40×30×20 cm sous le siège ; bagage cabine 10 kg en option",
      es: "Basic: 40×30×20 cm bajo asiento; maleta de cabina 10 kg aparte",
      it: "Basic: 40×30×20 cm sotto sedile; trolley 10 kg extra",
    },
    checked: {
      tr: "Basic'te hariç; Plus'ta 20 kg, Max'ta 30 kg dahil",
      en: "Excluded on Basic; 20 kg on Plus, 30 kg on Max",
      nl: "Niet bij Basic; 20 kg bij Plus, 30 kg bij Max",
      de: "Nicht bei Basic; 20 kg bei Plus, 30 kg bei Max",
      fr: "Non en Basic ; 20 kg en Plus, 30 kg en Max",
      es: "No en Basic; 20 kg en Plus, 30 kg en Max",
      it: "Non in Basic; 20 kg in Plus, 30 kg in Max",
    },
  },
];

export function AirlineBaggageTable({ locale }: { locale: string }) {
  return (
    <section aria-labelledby="baggage-guide-title" className="flex flex-col gap-4 rounded-[30px] bg-field p-6 md:p-8">
      <div className="flex flex-col gap-1">
        <h2 id="baggage-guide-title" className="m-0 font-display text-[26px] font-bold text-ink">
          {pick(COPY.title, locale)}
        </h2>
        <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.note, locale)}</p>
      </div>

      <div className="overflow-x-auto rounded-[22px] bg-white">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-0 border-b-2 border-solid border-line text-xs font-extrabold uppercase tracking-wide text-muted">
              <th className="px-4 py-3">{pick(COPY.colAirline, locale)}</th>
              <th className="px-4 py-3">{pick(COPY.colCabin, locale)}</th>
              <th className="px-4 py-3">{pick(COPY.colChecked, locale)}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.airline} className="border-0 border-b border-solid border-line/70 last:border-b-0">
                <td className="whitespace-nowrap px-4 py-3 font-display text-[15px] font-bold text-ink">{row.airline}</td>
                <td className="px-4 py-3 font-semibold text-ink-soft">{pick(row.cabin, locale)}</td>
                <td className="px-4 py-3 font-semibold text-muted">{pick(row.checked, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
