import { ReviewsSection } from "@/components/Reviews";
import { PageNav } from "@/components/PageNav";
import { Outcomes, Steps } from "@/components/Sections";
import { PageHero, Label, CtaBand, Faq, JsonLd, courseLd } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { meta } from "@/lib/seo";
import Link from "next/link";
import { TrustBar } from "@/components/Proof";
import { TestimonialWall } from "@/components/TestimonialWall";
import { Crumbs } from "@/components/Crumbs";

export const metadata = meta("Sold Out: il mentoring 1:1 più esclusivo per operatori del benessere", "Sold Out è il percorso più esclusivo di Rita Dolbakian: 6 mesi di mentoring completamente individuale per operatori del benessere che vogliono diventare il riferimento del proprio territorio.", "/percorsi/sold-out", "/media/hero-palco.webp");

export default function SoldOut() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"], ["Mentoring", "/servizi/mentoring"], ["Sold Out", "/percorsi/sold-out"]]} />
      <JsonLd data={courseLd("Sold Out", "Il percorso più esclusivo di Rita Dolbakian, massaggiatrice dal 2013: 6 mesi di mentoring completamente individuale, a tu per tu, per operatori del benessere che vogliono diventare il riferimento del proprio territorio.", "/percorsi/sold-out", ["online"])} />
      <PageHero dark bgId="hero-palco" eyebrow="Mentoring 1:1 · Sold Out" title="Da bravi ma *invisibili* a riferimento del proprio territorio." answer="Sold Out è il mio percorso più esclusivo: 6 mesi in cui lavoriamo io e te, a tu per tu. Nessun gruppo, nessun programma uguale per tutti: tutta la mia attenzione sulla tua attività, sulla tua storia e sulle tue clienti.">
        <Link href="/call-orientamento" className="btn btn-primary">Prenota la call <span className="arr">→</span></Link>
      </PageHero>

      <PageNav items={[{ id: "cose", t: "Cos'è" }, { id: "risultati", t: "Risultati" }, { id: "domande", t: "Domande" }]} cta={{ href: "/call-orientamento", label: "Prenota la call" }} />

      <section className="section pt-12">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Label n="01" t="Ti riconosci?" />
            <Heading text="Hai mani straordinarie. E ogni mese è *una scommessa*." className="text-4xl md:text-6xl" />
          </div>
          <Reveal>
            <div className="space-y-4 text-lg text-stone">
              <p>Hai tecniche solide e clienti che ti adorano. Eppure ogni mese ti chiedi se l'agenda si riempirà. Aspetti il passaparola, pubblichi quando ti ricordi, confronti i prezzi con la collega del centro accanto. E intanto regali sconti e trattamenti per non perdere nessuno.</p>
              <p className="text-ink">Il problema non è la tua bravura. È che nessuno ti ha insegnato a trasformarla in un nome che le persone riconoscono e scelgono.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="cose" className="section-dark section scroll-mt-28">
        <div className="wrap grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <Label n="02" t="Cos'è, in parole semplici" />
            <Heading text="Io e te. *Per sei mesi*." className="text-5xl md:text-6xl" />
          </div>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-lg text-ivory/80">
              <p>Sono massaggiatrice a domicilio dal 2013. Ho lavorato nelle case più esclusive di Milano, con imprenditori e volti noti di TV, spettacolo e sport. So cosa vuol dire essere scelta per il proprio valore, e so quanto lavoro c'è dietro.</p>
              <p>Sold Out è il mio percorso più esclusivo: un mentoring completamente individuale. Non entri in un gruppo e non segui un programma uguale per tutti. Lavoriamo sulla tua attività, con la tua storia e le tue clienti, e io ti seguo da vicino per sei mesi.</p>
              <p className="text-ivory">Per questo seguo poche persone alla volta: l'attenzione che ti do è vera, e non si divide.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Outcomes n="03" label="Cosa cambia" title="Cosa *cambia*, per te." cols={3} note={<span className="text-xs">Cosa si lavora per ottenere, non una promessa di risultato: ogni situazione di partenza è diversa.</span>} items={[
        { t: "Un nome riconoscibile", d: "Smetti di essere «una delle tante»: chi ti trova capisce subito chi sei e cosa fai di diverso." },
        { t: "Ti fai scegliere", d: "Le persone ti cercano per come lavori, non per quanto costi." },
        { t: "Prezzi giusti", d: "Smetti di lavorare gratis tra sconti e omaggi, e ti fai pagare per il valore che dai." },
        { t: "Un'agenda più piena", d: "Dal «chissà se questo mese va bene» a richieste più regolari, da clienti che scegli tu." },
        { t: "Clienti che tornano", d: "Chi è già stato da te ha un motivo per tornare e per parlare di te." },
        { t: "Meno ansia", d: "Sai dove stai andando e perché. Non sei più da sola a decidere." },
      ]} />

      <section className="section bg-blush/30">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <Reveal><div className="rounded-3xl bg-ivory p-8 md:p-10 h-full"><h3 className="font-display text-3xl">È per te se…</h3><ul className="mt-5 space-y-2 text-stone"><li>✓ hai già esperienza nel benessere e vuoi far crescere un'attività seria;</li><li>✓ sei disposta a metterci la faccia;</li><li>✓ hai già provato da sola e sei stanca di risultati che non arrivano;</li><li>✓ vuoi qualcuno accanto solo per te, non un corso da guardare quando capita.</li></ul></div></Reveal>
          <Reveal delay={0.1}><div className="section-dark rounded-3xl p-8 md:p-10 h-full"><h3 className="font-display text-3xl">Non è per te se…</h3><ul className="mt-5 space-y-2 text-ivory/70"><li>✕ cerchi una soluzione «automatica», senza metterci del tuo;</li><li>✕ non vuoi comparire sui social;</li><li>✕ vuoi tutto e subito;</li><li>✕ cerchi il prezzo più basso, non il percorso più efficace.</li></ul></div></Reveal>
        </div>
      </section>

      <section id="risultati" className="section scroll-mt-28">
        <div className="wrap">
          <Label n="04" t="Risultati" />
          <Heading text="I risultati di chi ha lavorato con me, *raccontati* da loro." className="text-5xl md:text-6xl max-w-4xl" />
          <p className="mt-6 text-xs text-stone max-w-2xl">Risultati individuali, riferiti a singole persone: non sono garantiti e non rappresentano un risultato medio. Dipendono dalla situazione di partenza e dall'impegno di ciascuno.</p>
          <div className="mt-16"><TestimonialWall max={9} /></div>
          <div className="mt-16"><TrustBar /></div>
        </div>
      </section>

      <Steps n="05" label="Come si parte" title="Si parte *da una call*." dark items={[
        { t: "Prenoti la call", d: "Scegli il giorno che ti va bene. È gratuita e in videochiamata." },
        { t: "Ci conosciamo", d: "Mi racconti cosa fai, per chi e dove vuoi arrivare." },
        { t: "Ti spiego tutto", d: "Come funziona, i tempi e l'investimento: te lo dico in call, chiaro." },
        { t: "Decidi tu", d: "Se vediamo che è il percorso giusto, partiamo insieme." },
      ]} />

      <ReviewsSection />

      <Faq id="domande" items={[
        { q: "Che cos'è Sold Out?", a: "È il mio percorso più esclusivo: 6 mesi di mentoring completamente individuale, io e te a tu per tu, sulla tua attività." },
        { q: "Perché è così esclusivo?", a: "Perché è tutto su misura e lavoro io con te, personalmente. Per farlo bene seguo poche persone alla volta." },
        { q: "Come funziona nel dettaglio?", a: "Te lo spiego in call: come lavoriamo, i tempi e cosa facciamo insieme. Prima voglio capire dove sei e dove vuoi arrivare." },
        { q: "Quanto costa?", a: "Te lo dico in call, dopo aver capito se è il percorso giusto per te." },
        { q: "Posso entrare direttamente in Sold Out?", a: <>Sì, se in call vediamo che fa per te. Di solito ci si arriva dopo il <Link href="/percorsi/metodo-agenda" className="ulink">Metodo A.G.E.N.D.A.</Link>, ma non è obbligatorio.</>, plain: "Sì, se in call vediamo che fa per te. Di solito ci si arriva dopo il Metodo A.G.E.N.D.A., ma non è obbligatorio." },
        { q: "Che differenza c'è con il Metodo A.G.E.N.D.A.?", a: "Il Metodo A.G.E.N.D.A. è un affiancamento di gruppo, con altri colleghi e io che vi guido. Sold Out è completamente individuale: il mio percorso più esclusivo." },
        { q: "Devo mostrarmi sui social?", a: "Sì. Le persone scelgono te, quindi serve metterci la faccia. All'inizio è normale sentirsi impacciati: si migliora strada facendo." },
      ]} />
      <CtaBand title="Se senti che è il momento *di fare il salto*, parliamone." />
    </>
  );
}
