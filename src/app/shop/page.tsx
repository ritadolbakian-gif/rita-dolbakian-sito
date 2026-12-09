import { PageHero, CtaBand, Faq } from "@/components/Ui";
import { ShopGrid } from "@/components/Shop";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";

export const metadata = meta("Shop: corsi di massaggio e strumenti per il benessere", "Lo Shop di Rita Dolbakian: corsi online di massaggio dell'Accademia RD Method e manuali pratici per chi lavora nel benessere. Li compri e li usi subito.", "/shop", "/media/flowshape/copertina-corso.webp");

export default function Shop() {
  return (
    <>
      <Crumbs trail={[["Shop", "/shop"]]} />
      <PageHero dark bgId="hero-stage" eyebrow="Shop" title="Impara subito, *quando vuoi tu*." answer="Corsi di massaggio e strumenti pratici che ho preparato per chi lavora nel benessere. Li compri, ti arrivano subito e restano tuoi.">
        <a href="#corso" className="btn btn-primary">Corsi di massaggio</a>
        <a href="#strumento" className="btn btn-ghost">Manuali e strumenti</a>
      </PageHero>
      <section className="section"><div className="wrap"><ShopGrid /></div></section>
      <CtaBand title="Vuoi lavorare *con me al tuo fianco*?" primary={{ href: "/percorsi", label: "Guarda i percorsi" }} secondary={{ href: "/call-orientamento", label: "Prenota la call" }} />
      <Faq items={[
        { q: "Come ricevo quello che compro?", a: "Subito dopo il pagamento ti arriva un'email con l'accesso all'area corsi, dove trovi tutto." },
        { q: "Per quanto tempo restano miei?", a: "Per sempre: li rivedi e li scarichi quando vuoi." },
        { q: "Posso pagare a rate?", a: "Per i corsi sì: nel carrello puoi scegliere Klarna o PayPal." },
        { q: "Ricevo la fattura?", a: "Sì, via email, all'indirizzo che indichi al momento del pagamento." },
      ]} />
    </>
  );
}
