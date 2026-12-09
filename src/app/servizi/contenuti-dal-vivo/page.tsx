import Link from "next/link";
import { PageHero, CtaBand, Faq } from "@/components/Ui";
import { Steps, Outcomes } from "@/components/Sections";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { ZONA } from "@/lib/servizi";

export const metadata = meta("Creazione contenuti dal vivo per operatori del benessere", "Una giornata di riprese con Rita Dolbakian e Matteo: luci, microfoni e testi già scritti. Tu registri, loro montano e ti consegnano i contenuti pronti da pubblicare.", "/servizi/contenuti-dal-vivo", "/media/hero-palco.webp");

export default function ContenutiDalVivo() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"], ["Creazione contenuti dal vivo", "/servizi/contenuti-dal-vivo"]]} />
      <PageHero dark bgId="hero-palco" eyebrow="Creazione contenuti dal vivo" title="Un giorno di riprese, *un mese di contenuti*." answer="Arriviamo io e Matteo con luci, microfoni e i testi già scritti. Tu registri, noi montiamo e ti consegniamo i contenuti pronti da pubblicare.">
        <Link href="/call-orientamento" className="btn btn-primary">Prenota una call <span className="arr">→</span></Link>
      </PageHero>
      <Steps label="Come funziona" title="Tu ci metti la faccia. *Al resto pensiamo noi.*" items={[
        { t: "Scriviamo prima", d: "Prepariamo noi idee e testi, pensati per la tua attività e le tue clienti." },
        { t: "Il giorno delle riprese", d: "Veniamo da te con l'attrezzatura professionale. In una giornata registri anche 15 contenuti." },
        { t: "Montaggio", d: "Montiamo noi i video, pronti per Instagram e TikTok." },
        { t: "Consegna", d: "Ti consegniamo i contenuti pronti: devi solo pubblicarli." },
      ]} />
      <Outcomes label="Cosa ottieni" title="Social pieni, *senza pensarci ogni giorno*." cols={3} items={[
        { t: "Fino a 15 contenuti", d: "In un solo giorno, in base a quanto ti senti sciolta davanti alla camera." },
        { t: "Una volta al mese", d: "Di solito ci vediamo una volta al mese: così hai contenuti per tutto il mese." },
        { t: "Qualità professionale", d: "Luci e microfoni professionali: video che sembrano fatti da un'agenzia, perché lo sono." },
      ]} />
      <Faq items={[
        { q: "Dove venite?", a: `In ${ZONA}. Nelle altre città ci appoggiamo a collaboratori del posto.` },
        { q: "Quanto costa?", a: "Dipende da quante giornate e quanti contenuti ti servono: lo vediamo insieme in call." },
        { q: "E se non sono brava davanti alla camera?", a: "È normale all'inizio. Ti guidiamo noi, e i testi sono già scritti: devi solo dirli a modo tuo." },
      ]} />
      <CtaBand title="Organizziamo la tua *giornata di riprese*?" sub="Prenota una call per saperne di più." primary={{ href: "/call-orientamento", label: "Prenota una call" }} />
    </>
  );
}
