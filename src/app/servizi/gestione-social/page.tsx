import Link from "next/link";
import { PageHero, CtaBand, Faq } from "@/components/Ui";
import { Outcomes, Steps } from "@/components/Sections";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { ZONA } from "@/lib/servizi";

export const metadata = meta("Gestione social per operatori del benessere", "Social media manager per chi lavora nel benessere: strategia, contenuti, riprese, montaggio e pubblicazione. Ci pensa il team di Rita Dolbakian.", "/servizi/gestione-social", "/media/hero-scrive.webp");

export default function GestioneSocial() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"], ["Gestione profili social", "/servizi/gestione-social"]]} />
      <PageHero dark bgId="hero-scrive" eyebrow="Gestione profili social" title="I tuoi social, *li curiamo noi*." answer="Sei brava nel tuo lavoro ma non hai tempo per i social? Ci pensiamo noi, dall'idea alla pubblicazione. Lavoriamo solo con chi fa il tuo mestiere: operatrici e operatori del benessere.">
        <Link href="/call-orientamento" className="btn btn-primary">Prenota una call <span className="arr">→</span></Link>
      </PageHero>
      <Outcomes label="Cosa facciamo" title="Tu fai il tuo lavoro. *Al resto pensiamo noi.*" cols={4} items={[
        { t: "Strategia", d: "Capiamo chi sono le tue clienti ideali e cosa pubblicare per farti scegliere." },
        { t: "Contenuti", d: "Scriviamo noi idee e testi, pensati per il benessere." },
        { t: "Riprese", d: `In ${ZONA} veniamo noi a registrare. Altrove lavoriamo con collaboratori nella tua città.` },
        { t: "Montaggio e pubblicazione", d: "Montiamo i video e li pubblichiamo noi sui tuoi profili." },
      ]} />
      <Steps title="Come *si parte*." items={[
        { t: "La call", d: "Mi racconti la tua attività e cosa vuoi ottenere dai social." },
        { t: "Il pacchetto", d: "Scegliamo insieme quanti contenuti ti servono ogni mese." },
        { t: "Le riprese", d: "Organizziamo la giornata di registrazione, con i testi già pronti." },
        { t: "Online", d: "Montiamo, pubblichiamo e ti teniamo aggiornata." },
      ]} />
      <Faq items={[
        { q: "Quanto costa?", a: "Dipende da quanti contenuti vuoi ogni mese: ci sono più pacchetti e scegliamo insieme quello giusto in call." },
        { q: "Lavorate anche lontano da Milano?", a: `Sì. In ${ZONA} veniamo noi; nelle altre città ci appoggiamo a collaboratori del posto.` },
      ]} />
      <CtaBand title="Vuoi lasciare i social *a noi*?" sub="Prenota una call per saperne di più." primary={{ href: "/call-orientamento", label: "Prenota una call" }} />
    </>
  );
}
