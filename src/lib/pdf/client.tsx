import type { PlanData } from "./TripPlanPdf";

let queue: Promise<unknown> = Promise.resolve();

/**
 * Seyahat planı PDF'ini tarayıcıda çizer. Veri sunucudan gelir (/api/bilet-plan/[id]); react-pdf yalnız
 * gerektiğinde yüklenir. Çizimler sırayla yapılır (yazı tipi kaydı paylaşılmasın).
 */
export async function fetchPlanPdf(bookingId: string, lang: string, cur: string): Promise<{ blob: Blob; fileName: string }> {
  const res = await fetch(`/api/bilet-plan/${encodeURIComponent(bookingId)}?lang=${lang}&cur=${cur}`);
  if (!res.ok) throw new Error(`plan ${res.status}`);
  const { data, fileName } = (await res.json()) as { data: PlanData; fileName: string };
  const [{ pdf }, { TripPlanPdf, registerPlanFonts }] = await Promise.all([import("@react-pdf/renderer"), import("./TripPlanPdf")]);
  const run = queue.then(() => {
    registerPlanFonts((file) => new URL(`/fonts/${file}`, window.location.origin).toString());
    return pdf(<TripPlanPdf d={data} />).toBlob();
  });
  queue = run.catch(() => undefined);
  return { blob: await run, fileName };
}

/** PDF'i indirir (dosya adı sunucudan). */
export async function downloadPlanPdf(bookingId: string, lang: string, cur: string) {
  const { blob, fileName } = await fetchPlanPdf(bookingId, lang, cur);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
