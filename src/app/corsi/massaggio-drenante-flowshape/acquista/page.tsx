import type { Metadata } from "next";
import { FlowShapeCheckout } from "@/components/FlowShapeCheckout";

/** Pagina di pagamento del FlowShape: riepilogo con pulsante, poi il modulo GoHighLevel. Fuori da menu, sitemap e Google. */
const SALES = "/corsi/massaggio-drenante-flowshape";

export const metadata: Metadata = {
  title: "Acquista FlowShape",
  description: "Completa l'acquisto del videocorso FlowShape · Protocollo Drenante.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SALES}/acquista` },
};

export default function AcquistaFlowShape() {
  return (
    <section className="pt-36 pb-16 md:pb-24">
      <div className="wrap"><FlowShapeCheckout /></div>
    </section>
  );
}
