import { GuideBook } from "@/components/GuideBook";
import type { Metadata } from "next";
import { PageHero, Label } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { BookingCalendar } from "@/components/BookingCalendar";

export const metadata: Metadata = {
  title: "La tua guida è pronta — Basta disdette all'ultimo",
  description: "Grazie! Scarica subito la guida «Basta disdette all'ultimo» e, se vuoi, prenota la tua call gratuita con Rita Dolbakian.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/guida-disdette/pronta" },
};

const GUIDE_PDF = "https://drive.google.com/file/d/1s5QAiKRY_yqJuyuqZ2IxYfrvPhAZIuqh/view?usp=drive_link";

export default function GuidaDisdettePronta() {
  return (
    <>
      <PageHero dark bgId="hero-ritratto" eyebrow="Richiesta ricevuta" title="Grazie! La tua *guida* è pronta." answer="Scarica qui sotto «Basta disdette all'ultimo» e salvala sul telefono: così hai i messaggi a portata di mano quando ti servono.">
        <a href={GUIDE_PDF} target="_blank" rel="noopener" className="btn btn-primary">Scarica la guida in PDF <span className="arr">↓</span></a>
        <a href="#call" className="btn btn-ghost">Prenota la call gratuita</a>
      </PageHero>

      <section className="section pt-10">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal><GuideBook id="guida-disdette-copertina" ratio="420 / 747" className="w-[58%] max-w-[290px] mx-auto lg:max-w-[320px]" priority /></Reveal>
          <div>
            <Label t="Il primo passo" />
            <Heading text="Parti dal messaggio di *conferma*." className="text-4xl md:text-5xl" />
            <p className="mt-4 text-stone max-w-md">Non serve cambiare tutto stasera. Leggi la guida, completa il messaggio di conferma e mandalo alla prossima persona che prenota.</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone"><li>✓ PDF fatto per il telefono</li><li>✓ Messaggi che si aprono in WhatsApp</li></ul>
          </div>
        </div>
      </section>

      <section id="call" className="section bg-blush/30 scroll-mt-24">
        <div className="wrap">
          <div className="max-w-2xl space-y-5">
            <Label t="Il passo successivo" />
            <Heading text="Vuoi *parlarne* con me?" className="text-4xl md:text-5xl" />
            <p className="text-stone max-w-md">Le regole difendono l&apos;agenda, ma prima va riempita. Se vuoi un aiuto concreto, prenota una call gratuita. Scegli lo slot che preferisci: subito dopo riceverai un breve questionario che mi permette di preparare la call su misura per te. La prenotazione si conferma solo dopo l&apos;invio del questionario.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone"><li>✓ In videochiamata, fino a un&apos;ora</li><li>✓ Gratuita</li><li>✓ Scegli tu l&apos;orario</li></ul>
          </div>
          <div className="mt-10 lg:mt-12">
            <BookingCalendar className="rounded-3xl border border-[var(--line)] overflow-hidden bg-ivory" />
          </div>
        </div>
      </section>
    </>
  );
}
