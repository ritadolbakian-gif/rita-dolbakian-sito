import { Outcomes, Steps } from "@/components/Sections";
import Link from "next/link";
import { PageHero, Label, CtaBand, Faq, JsonLd, courseLd } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { Slot } from "@/components/Slot";
import { TrustBar } from "@/components/Proof";
import { TestimonialWall } from "@/components/TestimonialWall";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { AgendaTimeline } from "@/components/AgendaTimeline";

export const metadata = meta("Metodo A.G.E.N.D.A.: affiancamento di gruppo per operatori del benessere", "Il Metodo A.G.E.N.D.A. di Rita Dolbakian: un affiancamento di gruppo per massaggiatori e operatori del benessere che vogliono farsi trovare, farsi scegliere e riempire l'agenda, insieme a colleghi che fanno il loro stesso lavoro.", "/percorsi/metodo-agenda", "/media/hero-scrive.webp");

export default function MetodoAgenda() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"], ["Mentoring", "/servizi/mentoring"], ["Metodo A.G.E.N.D.A.", "/percorsi/metodo-agenda"]]} />
      <JsonLd data={courseLd("Metodo A.G.E.N.D.A.", "Affiancamento di gruppo guidato da Rita Dolbakian, massaggiatrice dal 2013, per operatori del benessere che vogliono farsi trovare, farsi scegliere e riempire l'agenda.", "/percorsi/metodo-agenda", ["online"])} />
      <PageHero dark bgId="hero-scrive" eyebrow="Metodo A.G.E.N.D.A. · Affiancamento di gruppo" title="Lavori nel benessere? L'agenda *non si riempie da sola*." answer="Il Metodo A.G.E.N.D.A. è il mio affiancamento di gruppo: entri in un gruppo di massaggiatori e operatori del benessere che fanno il tuo stesso lavoro, e io vi guido. Impari a farti trovare, a farti scegliere e a riempire l'agenda, senza restare da sola davanti al telefono.">
        <Link href="/call-orientamento" className="btn btn-primary">Prenota la call <span className="arr">→</span></Link>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 items-center">
          <div>
            <Label n="01" t="Ti riconosci?" />
            <Heading text="Non ti manca la tecnica. Ti manca *una direzione*." className="text-5xl md:text-6xl" />
            <Reveal delay={0.1}><ul className="mt-8 space-y-3 text-lg text-stone max-w-xl">
              <li>— Un mese non respiri, il mese dopo il telefono sta zitto.</li>
              <li>— Vivi di passaparola e speri che arrivi.</li>
              <li>— Pubblichi quando ti ricordi, e non sai cosa funziona.</li>
              <li>— Ti scrivono «quanto costa?», rispondi, e la persona sparisce.</li>
              <li>— A fine mese fai i conti e non sai se hai guadagnato o ti sei solo stancata.</li>
            </ul></Reveal>
            <Reveal delay={0.15}><p className="mt-6 text-lg text-ink max-w-xl">Nessuno ti ha insegnato a farti trovare e a farti scegliere. Si impara, come hai imparato a massaggiare.</p></Reveal>
          </div>
          <Reveal><Slot kind="foto" id="agenda-hero" label="Rita con il gruppo" ratio="4/3" art="orbs" /></Reveal>
        </div>
      </section>

      <section className="section-dark section">
        <div className="wrap grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <Label n="02" t="Cos'è, in parole semplici" />
            <Heading text="Un gruppo di colleghi. *E io che vi guido*." className="text-5xl md:text-6xl" />
          </div>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-lg text-ivory/80">
              <p>Sono massaggiatrice a domicilio dal 2013. Sono partita anch'io dal passaparola e dai mesi vuoti, e ho imparato a riempire l'agenda lavorando nelle case più esclusive di Milano.</p>
              <p>Nel Metodo A.G.E.N.D.A. ti porto quello che ho imparato, dentro un gruppo di persone che fanno il tuo stesso lavoro. Vi confrontate, vi sostenete, vedete cosa funziona per gli altri. E io ci sono: vi guido, vi correggo, vi spingo quando serve.</p>
              <p className="text-ivory">Non sei più da sola a chiederti cosa pubblicare o cosa rispondere. Sei con colleghi che ti capiscono, e con chi ci è già passata.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-blush/30 overflow-hidden">
        <div className="wrap">
          <Label t="Il metodo" />
          <Heading text="Sei lettere, *un'agenda piena*." className="text-5xl md:text-6xl max-w-3xl" />
          <Reveal delay={0.15}><p className="mt-5 max-w-xl text-lg text-stone">È la strada che percorriamo insieme, passo dopo passo. Come si lavora su ogni lettera te lo racconto in call.</p></Reveal>
          <div className="mt-16"><AgendaTimeline /></div>
        </div>
      </section>

      <Outcomes n="03" label="Cosa cambia" title="Cosa *cambia*, per te." cols={3} note={<span className="text-xs">Cosa si lavora per ottenere, non una promessa di risultato: ogni situazione di partenza è diversa.</span>} items={[
        { t: "Ti fai trovare", d: "Chi ti cerca capisce subito cosa fai, per chi lavori e come prenotare." },
        { t: "Ti fai scegliere", d: "Le persone ti scelgono per come lavori, non perché costi meno." },
        { t: "Prezzi giusti", d: "Impari a chiedere quello che vali e a dirlo senza disagio." },
        { t: "Un'agenda più piena", d: "Richieste più regolari, non solo quando capita." },
        { t: "Clienti che tornano", d: "Chi è già stato da te ha un motivo per tornare." },
        { t: "Meno ansia", d: "Sai cosa fare questa settimana e la prossima. Niente più tentativi a caso." },
      ]} />

      <section className="section bg-blush/30">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <Reveal><div className="rounded-3xl bg-ivory p-8 md:p-10 h-full"><h3 className="font-display text-3xl">È per te se…</h3><ul className="mt-5 space-y-2 text-stone"><li>✓ lavori nel benessere e hai già la tua competenza;</li><li>✓ hai poca continuità e sei stanca di provare cose a caso;</li><li>✓ vuoi imparare a farlo tu, con una guida e un gruppo accanto;</li><li>✓ sei disposta a metterci la faccia.</li></ul></div></Reveal>
          <Reveal delay={0.1}><div className="section-dark rounded-3xl p-8 md:p-10 h-full"><h3 className="font-display text-3xl">Non è per te se…</h3><ul className="mt-5 space-y-2 text-ivory/70"><li>✕ vuoi tutto e subito;</li><li>✕ cerchi una soluzione «automatica», senza metterci del tuo;</li><li>✕ non vuoi comparire sui social;</li><li>✕ cerchi solo il prezzo più basso.</li></ul></div></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Label n="04" t="Chi l'ha fatto" />
          <Heading text="Prima e dopo, nelle *loro* parole." className="text-5xl md:text-6xl max-w-3xl" />
          <p className="mt-6 text-xs text-stone max-w-2xl">Risultati individuali, riferiti a singole persone: non sono garantiti e non rappresentano un risultato medio. Dipendono dalla situazione di partenza e dall'impegno di ciascuno.</p>
          <div className="mt-16"><TestimonialWall max={9} /></div>
          <div className="mt-16"><TrustBar /></div>
        </div>
      </section>

      <Steps n="05" label="Come si parte" title="Si parte *da una call*." dark items={[
        { t: "Prenoti la call", d: "Scegli il giorno che ti va bene. È gratuita e in videochiamata." },
        { t: "Ci conosciamo", d: "Mi racconti cosa fai, per chi e cosa non ti torna. Non devi preparare niente." },
        { t: "Ti spiego tutto", d: "Come funziona, i tempi e l'investimento: te lo dico in call, chiaro." },
        { t: "Decidi tu", d: "Se ha senso partire insieme, partiamo. Se no, hai comunque una direzione." },
      ]} />

      <Faq items={[
        { q: "Che cos'è il Metodo A.G.E.N.D.A.?", a: "È il mio affiancamento di gruppo: entri in un gruppo di massaggiatori e operatori del benessere che fanno il tuo stesso lavoro, e io vi guido a farvi trovare, farvi scegliere e riempire l'agenda." },
        { q: "È di gruppo: avrò comunque attenzione?", a: "Sì. Il gruppo è un valore in più, non un modo per lasciarti da sola: io ti seguo e ti correggo. Come, nel dettaglio, te lo spiego in call." },
        { q: "Come funziona nel dettaglio?", a: "Te lo spiego in call: come si lavora, i tempi e cosa trovi dentro. Preferisco raccontartelo dopo aver capito dove sei." },
        { q: "Quanto costa?", a: "Te lo dico in call, dopo aver capito se è il percorso giusto per te." },
        { q: "Devo aver già studiato marketing?", a: "No. Si parte dalla tua situazione reale, senza dare nulla per scontato." },
        { q: "Che differenza c'è con Sold Out?", a: <>Il Metodo A.G.E.N.D.A. è di gruppo: impari tu, con me e con i colleghi accanto. <Link href="/percorsi/sold-out" className="ulink">Sold Out</Link> è il mio percorso più esclusivo, completamente individuale: lavoriamo a tu per tu.</>, plain: "Il Metodo A.G.E.N.D.A. è di gruppo: impari tu, con me e con i colleghi accanto. Sold Out è il mio percorso più esclusivo, completamente individuale: lavoriamo a tu per tu." },
        { q: "E se alla call capisco che non fa per me?", a: "Nessun problema, ci salutiamo così. E ti dico comunque da dove partirei." },
      ]} />
      <CtaBand title="Se vuoi *ripartire*, comincia dalla call." />
    </>
  );
}
