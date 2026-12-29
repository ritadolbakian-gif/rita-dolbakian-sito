import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FlowShapeCheckoutForm } from "@/components/GuideForm";

/** Pagina di pagamento del FlowShape: descrizione a fianco del modulo GoHighLevel. Fuori da menu, sitemap e Google. */
const SALES = "/corsi/massaggio-drenante-flowshape";

export const metadata: Metadata = {
  title: "Acquista FlowShape",
  description: "Completa l'acquisto del videocorso FlowShape · Protocollo Drenante.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SALES}/acquista` },
};

const ZONE = ["Gambe anteriori", "Addome", "Braccia", "Gambe posteriori", "Schiena"];

export default function AcquistaFlowShape() {
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="wrap">
        <Link href={SALES} className="ulink text-sm text-stone">← Torna alla pagina del corso</Link>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-3xl bg-blush/40 p-5 md:p-7 lg:sticky lg:top-28">
            <Image src="/media/flowshape/copertina-corso.webp" alt="Copertina del corso FlowShape · Protocollo Drenante di Rita Dolbakian" width={1280} height={720} sizes="(min-width: 1024px) 45vw, 90vw" priority className="h-auto w-full rounded-2xl" />
            <h1 className="mt-6 font-display text-3xl md:text-4xl"><span className="text-rose">FlowShape</span> · Protocollo Drenante</h1>
            <div className="mt-4 space-y-4 text-stone">
              <p>Come offrire un trattamento drenante completo, con una sequenza chiara dall&apos;inizio alla fine.</p>
              <p>Il videocorso pratico per massaggiatori e operatori del benessere che vogliono un protocollo strutturato da applicare sui propri clienti.</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
                {ZONE.map((z) => <li key={z}>✦ {z}</li>)}
              </ul>
              <p>Lo segui passo dopo passo, in video.<br />Lo rivedi quando vuoi.</p>
              <p>Accesso al corso dopo il pagamento.</p>
            </div>
          </div>
          <FlowShapeCheckoutForm className="rounded-3xl bg-white p-2 pb-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,.4)] [&>p]:px-4" />
        </div>
      </div>
    </section>
  );
}
