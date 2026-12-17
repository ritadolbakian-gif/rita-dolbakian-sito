import { GuideBook } from "@/components/GuideBook";
import Link from "next/link";
import { PageHero, Label, Faq, CtaBand } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { Slot } from "@/components/Slot";
import { GuidaDisdetteForm } from "@/components/GuideForm";
import { Steps } from "@/components/Sections";
import { QuoteWall } from "@/components/Proof";
import { ReviewBadge } from "@/components/Reviews";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";

export const metadata = meta("Basta disdette all'ultimo: guida gratuita", "La guida gratuita di Rita Dolbakian per massaggiatori: la regola delle disdette, la caparra e i messaggi WhatsApp già scritti da copiare e mandare ai clienti.", "/guida-disdette", "/media/guida-disdette-copertina.webp");

const chapters = [
  ["La tua regola, in una frase", "Quante ore di preavviso chiedere, dove scriverla e come funziona con i pacchetti."],
  ["Il messaggio di conferma", "Quello da mandare a ogni prenotazione, così nessuno può dirti «non lo sapevo»."],
  ["La caparra", "A chi chiederla, quanto chiedere e il messaggio già scritto per farlo senza imbarazzo."],
  ["La risposta a chi disdice", "Cosa scrivere al posto di «tranquilla, capisco», con un esempio di chat intera."],
  ["Obiezioni e casi difficili", "Emergenze, ritardi, chi non si presenta e chi ti dice «gli altri non la chiedono»."],
  ["Il piano di 7 giorni", "Un passo al giorno per mettere le regole, anche con i clienti che hai già."],
];

export default function GuidaDisdette() {
  return (
    <>
      <Crumbs trail={[["Basta disdette all'ultimo", "/guida-disdette"]]} />
      <PageHero dark bgId="hero-pensierosa" eyebrow="Guida gratuita per massaggiatori" title="Basta disdette *all'ultimo*." answer="Ti disdicono due ore prima e tu rispondi «tranquilla, capisco», ma dentro stai malissimo. In questa guida trovi le regole e i messaggi già scritti per far rispettare il tuo tempo, con gentilezza.">
        <a href="#modulo" className="btn btn-primary">Scarica la guida gratis <span className="arr">→</span></a>
        <a href="#dentro" className="btn btn-ghost">Cosa trovi dentro</a>
      </PageHero>

      <section className="section pt-10">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="order-last lg:order-none"><GuideBook id="guida-disdette-copertina" ratio="420 / 747" className="w-[58%] max-w-[290px] mx-auto lg:max-w-[320px]" priority /></Reveal>
          <div id="modulo" className="scroll-mt-24">
            <Label t="Gratis, subito" />
            <Heading text="Dimmi chi sei e *scaricala*." className="text-5xl md:text-6xl" />
            <p className="mt-4 text-stone max-w-md">Compila il modulo: subito dopo si apre la pagina con la guida.</p>
            <div className="mt-8 max-w-xl"><GuidaDisdetteForm /></div>
            <ReviewBadge />
          </div>
        </div>
      </section>

      <section id="dentro" className="section bg-blush/30 scroll-mt-24">
        <div className="wrap">
          <Label n="01" t="Cosa trovi dentro" />
          <Heading text="Regole chiare e messaggi *da copiare*." className="text-5xl md:text-6xl max-w-3xl" />
          <p className="mt-4 text-stone max-w-xl">È un PDF fatto per il telefono: lo leggi in un quarto d&apos;ora. Sotto ogni messaggio c&apos;è un pulsante che lo apre già scritto in WhatsApp.</p>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map(([t, d], i) => (
              <li key={t}><Reveal delay={(i % 3) * 0.08}>
                <div className="lift h-full rounded-3xl bg-ivory p-7">
                  <span className="font-display text-6xl kw leading-none">{i + 1}</span>
                  <h3 className="font-display text-3xl mt-3 leading-tight">{t}</h3>
                  <p className="mt-3 text-stone text-[0.97rem]">{d}</p>
                </div>
              </Reveal></li>
            ))}
          </ol>
          <div className="mt-12 grid gap-5 sm:grid-cols-3 max-w-4xl mx-auto">
            {["guida-disdette-pag-1", "guida-disdette-pag-2", "guida-disdette-pag-3"].map((id, i) => (
              <Reveal key={id} delay={i * 0.08}><Slot id={id} label="Anteprima pagina interna" ratio="420/747" className="rounded-2xl shadow-[0_24px_60px_-30px_rgba(11,10,9,.5)] max-w-[300px] mx-auto" /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <Steps n="02" label="Come funziona" title="Semplice, e *gratis*." items={[
        { t: "Compili il modulo", d: "Mi lasci i tuoi dati e acconsenti al trattamento." },
        { t: "Scarichi la guida", d: "Si apre subito la pagina con il pulsante per scaricarla." },
        { t: "Mandi il primo messaggio", d: "Copi la conferma, la completi e la mandi alla prossima prenotazione." },
        { t: "Se vuoi, ne parliamo", d: "Se ti serve una mano, puoi prenotare una call gratuita con me." },
      ]} />

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="grid grid-cols-5 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="col-span-3"><Slot kind="foto" id="guida-rita" label="Rita Dolbakian" ratio="3/4" art="leaf" /></div>
              <div className="col-span-2 self-end"><Slot kind="foto" id="rita-studio" label="Rita nel suo studio" ratio="3/4" art="waves" /></div>
            </div>
          </Reveal>
          <div>
            <Label n="03" t="Chi l'ha scritta" />
            <Heading text="Ci sono passata *anche io*." className="text-5xl md:text-6xl" />
            <div className="mt-6 space-y-4 text-lg text-stone max-w-xl">
              <p>Sono Rita Dolbakian, massaggiatrice da 13 anni. Mi hanno disdetto un massaggio quando ero già dentro il palazzo del cliente. Da quando ho regole chiare, le cose sono nettamente migliorate.</p>
              <p>Con la RD Academy formo i massaggiatori su personal brand, posizionamento, marketing e acquisizione clienti, e li aiuto a riempire la loro agenda.</p>
            </div>
            <div className="mt-8"><Link href="/chi-sono" className="btn btn-ghost">Leggi la mia storia <span className="arr">→</span></Link></div>
          </div>
        </div>
      </section>

      <section className="section bg-blush/30"><div className="wrap">
        <p className="eyebrow mb-5">Cosa dicono di me</p>
        <QuoteWall />
      </div></section>

      <Faq items={[
        { q: "La guida è davvero gratuita?", a: "Sì. Compili il modulo e la scarichi subito." },
        { q: "E se i clienti se ne vanno?", a: "È la paura di quasi tutti, e nella guida ne parliamo. Ti spiego anche come partire solo dai clienti nuovi, se preferisci andare per gradi." },
        { q: "Va bene anche se lavoro a domicilio?", a: "Sì. Trovi come scegliere le ore di preavviso sia se lavori in studio sia se ti sposti a casa dei clienti." },
        { q: "Posso cambiare i messaggi?", a: "Certo, anzi te lo consiglio: le parti da completare sono evidenziate, il resto lo adatti al tuo modo di parlare." },
        { q: "Come vengono usati i miei dati?", a: <>Come spiegato nell&apos;<a target="_blank" rel="noopener" href="https://www.iubenda.com/privacy-policy/59136129" className="ulink text-ink">informativa privacy</a>.</>, plain: "Come spiegato nell'informativa privacy." },
      ]} />

      <CtaBand title="Il tuo tempo *vale*." sub="Scarica la guida e comincia dal primo messaggio." primary={{ href: "#modulo", label: "Scarica la guida gratis" }} secondary={{ href: "/call-orientamento", label: "Preferisco parlarne in call" }} />
    </>
  );
}
