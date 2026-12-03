// Rota sayfalarında isteğe bağlı ortaklık ek hizmet kartları (havalimanı araç kiralama & otel).
// Yalnızca NEXT_PUBLIC_TP_CAR_URL veya NEXT_PUBLIC_TP_HOTEL_URL tanımlıysa görünür; boşsa hiç çizilmez (ölü bağlantı yok).
import { carPartnerUrl, hotelPartnerUrl, isAffiliate } from "@/config/affiliate";
import { pick, type L } from "@/data/mock/routes";

const COPY = {
  title: {
    tr: "Yolculuğunu tamamla",
    en: "Complete your trip",
    nl: "Maak je reis compleet",
    de: "Mach deine Reise komplett",
    fr: "Complète ton voyage",
    es: "Completa tu viaje",
    it: "Completa il tuo viaggio",
  } satisfies L,
  carTitle: {
    tr: "{city} havalimanında araç kirala",
    en: "Car rental at {city} airport",
    nl: "Auto huren op luchthaven {city}",
    de: "Mietwagen am Flughafen {city}",
    fr: "Location de voiture à l'aéroport de {city}",
    es: "Alquiler de coche en el aeropuerto de {city}",
    it: "Noleggio auto all'aeroporto di {city}",
  } satisfies L,
  carDesc: {
    tr: "Havalimanından teslim al, fiyatları önden karşılaştır.",
    en: "Pick up right at the terminal and compare upfront rates.",
    nl: "Direct ophalen op de luchthaven en vooraf prijzen vergelijken.",
    de: "Direkt am Terminal abholen und Preise vorher vergleichen.",
    fr: "Récupère la voiture au terminal et compare les tarifs.",
    es: "Recoge en la terminal y compara precios sin sorpresas.",
    it: "Ritira al terminal e confronta i prezzi in anticipo.",
  } satisfies L,
  carCta: {
    tr: "Araç fiyatlarına bak →",
    en: "Compare car rentals →",
    nl: "Vergelijk huurauto's →",
    de: "Mietwagen vergleichen →",
    fr: "Comparer les voitures →",
    es: "Ver alquileres →",
    it: "Confronta auto →",
  } satisfies L,
  hotelTitle: {
    tr: "{city} otellerini karşılaştır",
    en: "Compare hotels in {city}",
    nl: "Vergelijk hotels in {city}",
    de: "Hotels in {city} vergleichen",
    fr: "Comparer les hôtels à {city}",
    es: "Comparar hoteles en {city}",
    it: "Confronta hotel a {city}",
  } satisfies L,
  hotelDesc: {
    tr: "Uçuş tarihlerinle uyumlu merkezi otel ve tatil köyleri.",
    en: "Central stays and resorts matching your flight dates.",
    nl: "Centrale hotels en resorts voor jouw reisdata.",
    de: "Zentrale Hotels und Resorts passend zu deinen Flugdaten.",
    fr: "Hôtels centraux et resorts adaptés à tes dates de vol.",
    es: "Hoteles céntricos y resorts para tus fechas de vuelo.",
    it: "Hotel centrali e resort per le date del tuo volo.",
  } satisfies L,
  hotelCta: {
    tr: "Otellere bak →",
    en: "Compare hotels →",
    nl: "Bekijk hotels →",
    de: "Hotels ansehen →",
    fr: "Voir les hôtels →",
    es: "Ver hoteles →",
    it: "Vedi hotel →",
  } satisfies L,
  note: {
    tr: "Ortaklık bağlantısı: rezervasyonlar ilgili iş ortağı sitesinde tamamlanır, ödediğin fiyat değişmez.",
    en: "Partner link: bookings are completed on the partner site at no extra cost to you.",
    nl: "Partnerlink: boeken gebeurt bij de partner zonder extra kosten voor jou.",
    de: "Partnerlink: Die Buchung erfolgt beim Partner ohne Aufpreis für dich.",
    fr: "Lien partenaire : la réservation s'effectue chez le partenaire sans surcoût.",
    es: "Enlace de socio: la reserva se completa en la web del socio sin coste extra.",
    it: "Link partner: la prenotazione avviene sul sito del partner senza costi aggiuntivi.",
  } satisfies L,
};

export function TripExtras({
  city,
  iata,
  locale,
  checkin,
  checkout,
  compact = false,
}: {
  city: string;
  iata: string;
  locale: string;
  checkin?: string;
  checkout?: string;
  compact?: boolean;
}) {
  if (!isAffiliate()) return null;
  const carUrl = carPartnerUrl({ city, iata, checkin, checkout, locale });
  const hotelUrl = hotelPartnerUrl({ city, iata, checkin, checkout, locale });
  if (!carUrl && !hotelUrl) return null;

  const fill = (l: L) => pick(l, locale).replaceAll("{city}", city);

  return (
    <section
      data-testid="trip-extras"
      className={`flex flex-col gap-4 rounded-[30px] bg-field ${compact ? "p-5 md:p-6" : "p-6 md:p-8"}`}
    >
      <div className="flex flex-col gap-1">
        <h2 className={`m-0 font-display font-bold text-ink ${compact ? "text-[22px]" : "text-[26px]"}`}>{pick(COPY.title, locale)}</h2>
        <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.note, locale)}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {hotelUrl && (
          <a
            href={hotelUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.hotelTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.hotelDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.hotelCta, locale)}</span>
          </a>
        )}
        {carUrl && (
          <a
            href={carUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.carTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.carDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.carCta, locale)}</span>
          </a>
        )}
      </div>
    </section>
  );
}
