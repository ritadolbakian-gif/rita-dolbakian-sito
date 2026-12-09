import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Label, Faq, JsonLd, courseLd } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { Slot } from "@/components/Slot";
import { Crumbs } from "@/components/Crumbs";
import { CheckoutButton } from "@/components/ProductPage";
import { meta } from "@/lib/seo";
import { CHECKOUT } from "@/lib/products";

/**
 * Pagina di vendita del corso FlowShape (Accademia RD Method).
 * Testo approvato nel brain: «05. ACCADEMIA/materiali/Pagina di vendita FlowShape testo.md».
 * Prezzo fisso 447 €, niente prezzo barrato, niente garanzia (accesso immediato al contenuto digitale).
 */

const PATH = "/corsi/massaggio-drenante-flowshape";
const PRICE = "447 €";
/** Bonus prime 10 iscritte: aggiornare a mano dopo ogni vendita. A 0 il riquadro sparisce da solo. */
const POSTI_BONUS = 10;
const M = "/media/flowshape";

export const metadata = meta(
  "Corso di massaggio drenante online FlowShape",
  "Il corso online di massaggio drenante di Rita Dolbakian: il protocollo FlowShape zona per zona, manuale con le foto, 2 call individuali e attestato. Risultati dalla prima seduta, clienti che tornano a pacchetti.",
  PATH,
  `${M}/copertina-corso.webp`,
);

const PAY_NOTE = "Puoi pagare anche a rate con Klarna o PayPal.";

function Buy({ children = `Voglio il corso FlowShape · ${PRICE}`, note = true, center = false }: { children?: ReactNode; note?: boolean; center?: boolean }) {
  return (
    <div className={center ? "flex flex-col items-center" : ""}>
      <CheckoutButton href={CHECKOUT.flowshape}>{children}</CheckoutButton>
      {note && <p className="mt-3 text-sm opacity-70">{PAY_NOTE}</p>}
    </div>
  );
}

const LESSONS: [string, string, string][] = [
  ["00", "Introduzione al metodo FlowShape", "Chi sono, come è nato il metodo e come costruire pacchetti e percorsi per le tue clienti."],
  ["01", "Gambe davanti", "Dall'inguine al piede: come si «apre» la stazione, gli scivolamenti sulla coscia, il ginocchio, la caviglia, le dita."],
  ["02", "La tua postura", "Come stai in piedi e come usi il corpo, per lavorare bene e non distruggerti la schiena."],
  ["03", "Addome", "La direzione giusta, il pompaggio, il movimento che segue l'intestino e la «farfalla»."],
  ["04", "Braccia", "Dall'ascella alla mano, partendo dalle stazioni che aprono il braccio."],
  ["05", "Come girare la cliente", "Senza imbarazzi e senza perdere il ritmo del trattamento."],
  ["06", "Gambe dietro", "Gluteo, coscia, polpaccio e pianta del piede."],
  ["07", "Schiena", "Il drenaggio leggero e la chiusura rilassante."],
  ["08", "Il massaggio completo, tutto di fila", "Lo guardi mentre ti alleni."],
  ["09", "La chiusura del trattamento", "Come accompagni la cliente alla fine, perché si ricordi di te."],
];

const MESSAGES: { n: number; alt: string }[] = [
  { n: 6, alt: "«Gambe super leggere e pancia piattissima! Ricominciamo con pacchetto da 10 solito? Mani da favola»" },
  { n: 5, alt: "«Grazie per il massaggio di ieri. Mi sento le gambe leggerissime e addome sgonfissimo!»" },
  { n: 4, alt: "«Dopo un mese di attesa finalmente oggi ti ho conosciuta! Vorrei prendere un pacchetto da 10 sedute.»" },
  { n: 7, alt: "«9 mesi di gravidanza e sento le gambe volare. Il tuo massaggio una bomba! Prenoterei un pacchetto da 5 sedute prima del parto.»" },
  { n: 1, alt: "Recensione a 5 stelle: «I suoi massaggi drenanti mi hanno migliorato la circolazione, io che soffro di ritenzione idrica…»" },
  { n: 2, alt: "«Siamo giunte alla fine del terzo pacchetto… Ho perso 10 kg, dormo meglio e sono molto più sgonfia.»" },
  { n: 3, alt: "«Instagram mi ha regalato te quest'anno! Sei diventata la mia massaggiatrice preferita!»" },
];

const INCLUDED: { i: string; t: string; d: ReactNode; soon?: string }[] = [
  { i: "🎬", t: "Il videocorso FlowShape", d: "Tutta la sequenza divisa per zone del corpo, con la postura e il massaggio completo di fila. Lo guardi quando vuoi, da telefono o da computer, e l'accesso è per sempre." },
  { i: "📖", t: "La dispensa fotografica", d: "Il manuale con tutte le manovre in ordine, foto per foto, e la mappa dei punti di scarico. Da tenere in cabina." },
  { i: "🧺", t: "Prima, durante e dopo il trattamento", d: "Come si gestisce una cabina: il lettino, l'igiene, come ti presenti, l'accoglienza in studio e a domicilio, il comfort della cliente, la chiusura e cosa fare dopo." },
  { i: "📏", t: "Il Kit Risultati", soon: "In arrivo: disponibile dai primi di gennaio", d: <><ol className="mt-1 list-decimal pl-5 space-y-1"><li>Come si prendono le misure</li><li>Come si fanno le foto</li><li>Come si costruiscono casi studio per vendere i tuoi pacchetti</li></ol><p className="mt-3">Non ti insegno solo a fare il drenante: ti insegno a <strong>far vedere</strong> i risultati. Così le clienti capiscono quanto vale e lo prenotano a pacchetti.</p></> },
  { i: "📞", t: "2 call individuali con me", d: "Da usare entro 12 mesi. Mi mandi un video mentre fai le manovre, e in call le rivediamo insieme e ti correggo." },
  { i: "💬", t: "Il gruppo di supporto su Telegram", d: "Solo per chi impara il metodo FlowShape. Domande, dubbi, confronto con le altre operatrici." },
  { i: "🎓", t: "L'attestato di partecipazione", d: "Si sblocca quando hai completato tutto il corso." },
];

const COMPARE: [string, string][] = [
  ["Fai un drenante «piacevole», ma il risultato non si vede", "Le clienti si alzano dal lettino e si guardano le gambe"],
  ["La cliente viene una volta e sparisce", "Prenota a pacchetti da 5, 10, 20 sedute"],
  ["Hai paura di alzare il prezzo", "Hai un trattamento che vale una tariffa più alta"],
  ["Vai a memoria, senza sapere perché fai una manovra", "Conosci la sequenza, l'ordine e il perché di ogni gesto"],
  ["Non sai come dimostrare quello che fai", "Prendi misure e foto e le trasformi in casi studio"],
];

const DISCLAIMER = "I massaggi non fanno dimagrire. Sono un supporto incredibile a un'alimentazione personalizzata e a uno stile di vita attivo.";

export default function FlowShape() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ritadolbakian.it";
  return (
    <>
      <Crumbs trail={[["Corsi", "/corsi"], ["Accademia RD Method", "/percorsi/metodo-rita-dolbakian"], ["FlowShape · Massaggio drenante", PATH]]} />
      <JsonLd data={{
        ...courseLd("FlowShape · Corso di massaggio drenante online", "Il protocollo di massaggio drenante di Rita Dolbakian, zona per zona: videocorso, dispensa fotografica, 2 call individuali, gruppo di supporto e attestato di partecipazione.", PATH),
        image: `${base}${M}/copertina-corso.webp`,
        offers: { "@type": "Offer", price: "447", priceCurrency: "EUR", category: "Paid", availability: "https://schema.org/InStock", url: `${base}${PATH}` },
      }} />

      {/* 1 · In alto */}
      <section data-hero-dark="" className="section-dark relative overflow-hidden pt-28 pb-14 md:pt-40 md:pb-20">
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3"><span className="inline-block h-px w-8 bg-rose" />Accademia RD Method · Corso online</p>
            <Heading as="h1" text="Alza le tue tariffe in cabina con il *massaggio drenante* che dà risultati fin dalla prima seduta." className="text-[clamp(2.1rem,5.6vw,3.6rem)] max-w-3xl" delay={0.1} immediate />
            <p className="rd-fade mt-7 max-w-xl text-lg text-ivory/75" style={{ animationDelay: "0.5s" }}>Più richieste, più pacchetti, clienti che tornano: ti insegno il mio protocollo FlowShape, manovra per manovra.</p>
            <div className="rd-fade mt-8" style={{ animationDelay: "0.6s" }}><Buy /></div>
          </div>
          <div className="rd-fade" style={{ animationDelay: "0.3s" }}>
            <Slot kind="video" src={`${M}/video-flowshape-720.mp4`} poster={`${M}/copertina-corso.webp`} label="Rita presenta il corso FlowShape" alt="Video: Rita Dolbakian presenta il metodo FlowShape" ratio="16/9" priority className="shadow-[0_40px_80px_-40px_rgba(0,0,0,.8)]" />
            <p className="mt-3 text-sm text-ivory/55">▶ Guarda il video: 4 minuti con me, prima di decidere.</p>
          </div>
        </div>
        <div className="wrap relative mt-12 md:mt-16">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-center md:grid-cols-4">
            {[["Dal 2013", "sul lettino, ogni giorno"], ["5.500+", "persone massaggiate"], ["★ 4,7/5", "dalle clienti"], ["Per sempre", "l'accesso al corso"]].map(([a, b]) => (
              <li key={a} className="bg-ink px-4 py-5"><p className="font-display text-3xl">{a}</p><p className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory/55">{b}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · Il problema */}
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div>
            <Label n="01" t="Ti riconosci?" />
            <Heading text="Questo protocollo *va bene per te* se…" className="text-5xl md:text-6xl" />
          </div>
          <Reveal>
            <ul className="space-y-3 max-w-2xl">
              {[
                "le clienti ti chiedono il drenante, ma non sei sicura di farlo nel modo giusto",
                "fai un bel massaggio, ma alla fine la cliente non vede una vera differenza",
                "vendi sedute singole e fai fatica a proporre un pacchetto",
                "vorresti alzare i prezzi, ma hai paura che le clienti se ne vadano",
                "hai già fatto dei corsi, ma ti hanno lasciato solo gesti da ripetere a memoria",
              ].map((x) => <li key={x} className="flex gap-3 rounded-2xl bg-blush/40 px-6 py-4 text-lg"><span className="text-rose" aria-hidden>✓</span><span>{x}</span></li>)}
            </ul>
            <p className="mt-8 font-display text-3xl text-ink leading-snug max-w-2xl">Non è colpa tua: nessuno ti ha insegnato un drenante <em className="kw">che si vede</em>. Ed è proprio questo che cambia tutto: quando la cliente vede il risultato, torna, compra il pacchetto e accetta un prezzo più alto.</p>
          </Reveal>
        </div>
      </section>

      {/* 3 · Da dove arriva */}
      <section className="section bg-blush/30">
        <div className="wrap grid gap-14 lg:grid-cols-2 items-center">
          <Reveal><Slot kind="foto" id="rita-studio" label="Rita Dolbakian nel suo studio" ratio="4/5" art="stones" /></Reveal>
          <div>
            <Label n="02" t="Da dove arriva il FlowShape" />
            <Heading text="Non l'ho trovato già fatto. *L'ho costruito* sul lettino." className="text-5xl md:text-6xl" />
            <div className="mt-8 space-y-4 text-lg text-stone max-w-xl">
              <p>Faccio questo lavoro dal 2013. Ho massaggiato più di 5.500 persone: nel mio studio, a domicilio, nelle case più esclusive di Milano, con clienti abituate al meglio.</p>
              <p>Tra tutti i massaggi che faccio, il drenante è quello che le mie clienti mi chiedono di più. Il motivo è semplice: <strong className="text-ink">il risultato si vede.</strong> Gambe più leggere, meno gonfiore, una pancia più sgonfia, una silhouette più definita. Spesso già dalla prima seduta.</p>
              <p>Sono partita dalle basi che ho studiato e poi, cliente dopo cliente, l&apos;ho cambiato: ho tenuto quello che funzionava, ho tolto quello che non serviva e ho aggiunto le mie tecniche. Così è nato il <strong className="text-ink">FlowShape</strong>: la sequenza esatta del mio drenante.</p>
              <p>Oggi ho deciso di insegnarlo. Perché so cosa vuol dire, per un&apos;operatrice, avere in mano un trattamento che funziona davvero.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Risultati */}
      <section className="section-dark section">
        <div className="wrap">
          <Label n="03" t="I risultati, sulle mie clienti" />
          <Heading text="Il drenante *che si vede*." className="text-5xl md:text-7xl max-w-3xl" />
          <p className="mt-5 text-lg text-ivory/70 max-w-2xl">Queste sono mie clienti, fotografate nel mio studio, con il loro permesso.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[1, 2, 3].map((n, i) => (
              <Reveal key={n} delay={i * 0.08}>
                <figure className="overflow-hidden rounded-3xl bg-white">
                  <Image src={`${M}/prima-dopo-${n}.webp`} alt={`Prima e dopo di una cliente di Rita: addome e fianchi (${n})`} width={1000} height={1000} sizes="(min-width:640px) 33vw, 100vw" className="h-auto w-full" />
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Reveal><article className="rounded-3xl border border-white/15 p-8 h-full">
              <p className="eyebrow">Caso studio · nome di fantasia</p>
              <h3 className="font-display text-4xl mt-3">Chiara: 20 drenanti, poi due anni di pacchetti</h3>
              <p className="mt-4 text-ivory/75">Imprenditrice e mamma, giornate pienissime. È arrivata da me con le gambe gonfie e pesanti, piena di ritenzione. Abbiamo costruito un primo pacchetto di <strong className="text-ivory">20 massaggi drenanti</strong>, insieme all&apos;attività fisica e al suo nutrizionista. I primi centimetri sono andati via già dalle prime sedute. Dopo quel pacchetto ne abbiamo fatti altri, per due anni. Oggi viene da me per il mantenimento.</p>
            </article></Reveal>
            <Reveal delay={0.1}><article className="rounded-3xl border border-white/15 p-8 h-full">
              <p className="eyebrow">Caso studio · nome di fantasia</p>
              <h3 className="font-display text-4xl mt-3">Veronica: 10 massaggi per accompagnare una trasformazione</h3>
              <p className="mt-4 text-ivory/75">Stava perdendo più di 50 kg e aveva la pelle morbida, che cedeva. Con un percorso di <strong className="text-ivory">10 massaggi</strong>, rinnovato circa ogni mese e mezzo, abbiamo lavorato per tonificarla e accompagnarla nel cambiamento. È una delle trasformazioni più belle della mia carriera, e la massaggio ancora oggi.</p>
            </article></Reveal>
          </div>
          <p className="mt-6 rounded-2xl bg-white/5 px-6 py-4 text-sm text-ivory/75"><strong className="text-ivory">Una cosa importante:</strong> {DISCLAIMER} È quello che dico alle mie clienti, ed è quello che insegnerò a dire anche a te.</p>

          <h3 className="mt-20 font-display text-4xl md:text-5xl">Cosa mi scrivono le clienti <em className="kw">dopo un drenante</em></h3>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {MESSAGES.map((m, i) => (
              <Reveal key={m.n} delay={(i % 3) * 0.06}>
                <figure className="break-inside-avoid overflow-hidden rounded-2xl bg-white p-3">
                  <Image src={`${M}/messaggio-${m.n}.webp`} alt={m.alt} width={900} height={600} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="h-auto w-full" />
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 font-display text-3xl md:text-4xl max-w-3xl">Hai notato? Quasi tutte finiscono con <em className="kw">«vorrei un pacchetto»</em>. Questo è quello che succede quando il drenante si vede.</p>
          <div className="mt-10"><Buy>Voglio imparare il FlowShape</Buy></div>
        </div>
      </section>

      {/* 5 · Cosa impari */}
      <section className="section">
        <div className="wrap">
          <Label n="04" t="Cosa impari, zona per zona" />
          <Heading text="Il trattamento, *esattamente* come lo faccio io in studio." className="text-5xl md:text-6xl max-w-4xl" />
          <p className="mt-5 text-lg text-stone max-w-2xl">In ogni video ti mostro la manovra piano, te la spiego, e poi la rifaccio alla velocità vera. E ti dico i nomi giusti di muscoli, ossa e stazioni linfatiche, così sai sempre dove sono le tue mani e perché.</p>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map(([n, t, d], i) => (
              <li key={n}><Reveal delay={(i % 3) * 0.06}>
                <div className="lift h-full overflow-hidden rounded-3xl border border-[var(--line)] bg-ivory">
                  <Image src={`${M}/lezione-${n}.webp`} alt={`Copertina della lezione ${t}`} width={640} height={360} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="h-auto w-full" />
                  <div className="p-6"><p className="eyebrow">Lezione {Number(n)}</p><h3 className="font-display text-2xl mt-2 leading-tight">{t}</h3><p className="mt-2 text-stone text-[0.95rem]">{d}</p></div>
                </div>
              </Reveal></li>
            ))}
            <li><Reveal delay={0.12}>
              <div className="lift h-full overflow-hidden rounded-3xl border border-rose/40 bg-blush/30">
                <Image src={`${M}/lezione-10.webp`} alt="Copertina del video bonus Prima, durante e dopo il trattamento" width={640} height={360} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="h-auto w-full" />
                <div className="p-6"><p className="eyebrow !text-rose">Bonus</p><h3 className="font-display text-2xl mt-2 leading-tight">Prima, durante e dopo il trattamento</h3><p className="mt-2 text-stone text-[0.95rem]">Come si gestisce una cabina, dall&apos;accoglienza alla chiusura.</p></div>
              </div>
            </Reveal></li>
          </ol>
        </div>
      </section>

      {/* 6 · Dentro il corso */}
      <section className="section bg-blush/30">
        <div className="wrap">
          <Label n="05" t="Guarda dentro il corso" />
          <Heading text="Non compri *a scatola chiusa*." className="text-5xl md:text-6xl max-w-3xl" />
          <p className="mt-5 text-lg text-stone max-w-2xl">La dispensa fotografica che trovi nella tua area riservata: tutte le manovre in ordine, foto per foto, con la mappa dei punti di scarico.</p>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {[["manuale-copertina", "La copertina della dispensa"], ["manuale-mappa", "La mappa dei punti di scarico"], ["manuale-manovre", "Le manovre della coscia, foto per foto"], ["manuale-addome", "L'addome, con lo schema"]].map(([f, c], i) => (
              <Reveal key={f} delay={i * 0.07}>
                <figure>
                  <div className="overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_-25px_rgba(11,10,9,.45)]"><Image src={`${M}/${f}.webp`} alt={c} width={1000} height={1415} sizes="(min-width:768px) 22vw, 45vw" className="h-auto w-full" /></div>
                  <figcaption className="mt-3 text-sm text-stone">{c}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Tutto quello che ricevi */}
      <section className="section" id="cosa-ricevi">
        <div className="wrap">
          <Label n="06" t="Tutto quello che ricevi" />
          <Heading text="Non solo il massaggio. *Tutto* quello che c'è intorno." className="text-5xl md:text-6xl max-w-4xl" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 0.07}>
                <div className={`lift h-full rounded-3xl border p-7 ${x.soon ? "border-rose/50 bg-blush/20" : "border-[var(--line)]"}`}>
                  <span className="text-3xl" aria-hidden>{x.i}</span>
                  <h3 className="font-display text-3xl mt-3 leading-tight">{x.t}</h3>
                  {x.soon && <p className="mt-2 inline-block rounded-full bg-ink px-3 py-1 text-xs text-ivory">{x.soon}</p>}
                  <div className="mt-3 text-stone text-[0.97rem]">{x.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Prima e dopo il FlowShape */}
      <section className="section-dark section">
        <div className="wrap">
          <Label n="07" t="Fai una scelta" />
          <Heading text="Oggi, e *con il FlowShape*." className="text-5xl md:text-6xl max-w-3xl" />
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/15">
            <div className="grid grid-cols-2 text-xs uppercase tracking-[0.15em]"><p className="p-5 text-ivory/50">Oggi</p><p className="p-5 text-rose">Con il FlowShape</p></div>
            {COMPARE.map(([a, b]) => (
              <div key={a} className="grid grid-cols-2 border-t border-white/10">
                <p className="p-5 text-ivory/60">✕ {a}</p>
                <p className="p-5 bg-white/5">✓ {b}</p>
              </div>
            ))}
          </div>
          <div className="mt-10"><Buy /></div>
        </div>
      </section>

      {/* 9 · Per chi è */}
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <Reveal><div className="rounded-3xl bg-blush/30 p-8 md:p-10 h-full">
            <h3 className="font-display text-4xl">A chi si rivolge</h3>
            <ul className="mt-5 space-y-3 text-stone">
              <li>✓ sei una massaggiatrice, un&apos;estetista o un&apos;operatrice olistica e vuoi aggiungere un drenante che dà risultati visibili</li>
              <li>✓ vuoi vendere pacchetti, non sedute singole</li>
              <li>✓ vuoi alzare le tue tariffe con un trattamento che le vale</li>
              <li>✓ vuoi imparare con calma, da casa, e farti correggere da chi lo fa da anni</li>
            </ul>
            <p className="mt-6 rounded-2xl bg-ivory p-5 text-stone"><strong className="text-ink">Parti da zero?</strong> Puoi farlo lo stesso. Ti chiedo solo di allenarti di più, su amiche, sorelle, mamma, e di usare le due call per farti correggere. Non provare le manovre sulle clienti finché non ti vengono naturali.</p>
          </div></Reveal>
          <Reveal delay={0.1}><div className="rounded-3xl border border-[var(--line)] p-8 md:p-10 h-full">
            <h3 className="font-display text-4xl">Non è per te se…</h3>
            <ul className="mt-5 space-y-3 text-stone">
              <li>✕ cerchi un trucco per far dimagrire le clienti: i massaggi non fanno dimagrire</li>
              <li>✕ non hai tempo di allenarti: il risultato arriva quando le mani vanno da sole</li>
              <li>✕ cerchi una qualifica riconosciuta dallo Stato: questo è un corso di formazione con attestato di partecipazione</li>
            </ul>
          </div></Reveal>
        </div>
      </section>

      {/* 10 · Bonus prime 10 */}
      {POSTI_BONUS > 0 && (
        <section className="section bg-blush/30">
          <div className="wrap max-w-4xl">
            <div className="rounded-3xl border-2 border-rose bg-ivory p-8 md:p-12">
              <p className="eyebrow !text-rose">Bonus per le prime 10 iscritte · ne restano {POSTI_BONUS}</p>
              <Heading text="Se sei tra le prime 10, *ricevi anche*:" className="text-4xl md:text-5xl" />
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div><h3 className="font-display text-3xl">🎁 Il manuale «Instagram Stories che vendono»</h3><p className="mt-2 text-stone">Valore 37 €. Come usare le stories per far vedere i tuoi risultati e vendere i pacchetti.</p></div>
                <div><h3 className="font-display text-3xl">🎁 Le schede pronte da stampare</h3><ul className="mt-2 space-y-1 text-stone"><li>— La scheda della cliente, con anamnesi e controindicazioni</li><li>— La scheda delle misure, seduta per seduta</li><li>— Il modulo di consenso per le foto del prima e dopo</li></ul></div>
              </div>
              <p className="mt-8 text-sm text-stone">Finite le 10, i bonus si chiudono.</p>
            </div>
          </div>
        </section>
      )}

      {/* 11 · Prezzo */}
      <section id="acquista" className="section-dark section scroll-mt-24">
        <div className="wrap max-w-3xl text-center">
          <Label t="Il corso completo" />
          <Heading text="FlowShape · *Massaggio drenante*" className="text-5xl md:text-6xl justify-center" />
          <p className="mt-6 text-ivory/70">Videocorso · Dispensa fotografica · Prima, durante e dopo il trattamento · Kit Risultati · 2 call individuali · Gruppo Telegram · Attestato · Accesso per sempre</p>
          <p className="mt-8 font-display text-7xl md:text-8xl">{PRICE}</p>
          <div className="mt-8"><Buy center note={false} /></div>
          <p className="mt-4 text-ivory/70">Paga in un&apos;unica soluzione oppure a rate con Klarna o PayPal.</p>
          <p className="mt-2 text-sm text-ivory/50">Pagamento sicuro · accesso immediato alla tua area riservata</p>
        </div>
      </section>

      {/* 12 · Chi sono */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] items-center">
          <Reveal><Slot kind="foto" id="rd-docente" label="Rita Dolbakian" ratio="4/5" art="leaf" /></Reveal>
          <div>
            <Label n="08" t="Chi sono" />
            <Heading text="Sono *Rita Dolbakian*." className="text-5xl md:text-6xl" />
            <div className="mt-6 space-y-4 text-lg text-stone max-w-xl">
              <p>Faccio la massaggiatrice dal 2013 e ho massaggiato più di 5.500 persone. All&apos;inizio il massaggio non mi piaceva nemmeno: per anni è stato il mio secondo lavoro. Poi ho deciso di fare sul serio, e il lettino mi ha cambiato la vita, anche dal punto di vista economico.</p>
              <p>Oggi, con la RD Academy, aiuto le operatrici del benessere a riempire l&apos;agenda. Con l&apos;Accademia RD Method insegno i miei protocolli di massaggio, quelli che uso ogni giorno con le mie clienti.</p>
            </div>
            <Link href="/chi-sono" className="btn btn-ghost mt-8">Leggi la mia storia <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      {/* 13 · Domande */}
      <Faq items={[
        { q: "Mi serve esperienza nel drenante?", a: "No. Ti servono le basi del massaggio e la voglia di allenarti. Se parti da zero puoi farlo lo stesso: ti alleni di più e usi le call per farti correggere." },
        { q: "Quanto dura il corso? Entro quando devo finirlo?", a: "Non c'è una scadenza: l'accesso è per sempre. Lo guardi con i tuoi tempi, e ogni volta che vuoi ripassare una manovra la ritrovi lì." },
        { q: "Come funzionano le 2 call?", a: "Le prenoti quando vuoi, entro 12 mesi dall'acquisto. Prima della call mi mandi un video mentre fai le manovre, così le rivediamo insieme e ti correggo." },
        { q: "Ricevo un attestato?", a: "Sì, un attestato di partecipazione, che si sblocca quando hai completato tutto il corso. Non è una qualifica riconosciuta dallo Stato." },
        { q: "Il drenante fa dimagrire?", a: "No, e non devi mai prometterlo alle tue clienti. Il drenante aiuta a sentire le gambe leggere e a ridurre il gonfiore, ed è un supporto a un'alimentazione personalizzata e a uno stile di vita attivo. Nel corso ti spiego come parlarne alle clienti." },
        { q: "Ci sono casi in cui il drenante non si fa?", a: "Sì. Nel corso c'è una lezione sulle controindicazioni: quando non si fa, quando serve il parere del medico e come lo chiedi alla cliente. Nelle schede bonus trovi anche la scheda di anamnesi." },
        { q: "Si può fare in gravidanza?", a: "Sì, con le attenzioni giuste. Nel corso ti spiego quali." },
        { q: "Posso pagare a rate?", a: "Sì: al momento del pagamento scegli Klarna o PayPal e dividi la spesa." },
        { q: "Quando ricevo il Kit Risultati?", a: "I video del Kit Risultati escono nei primi giorni di gennaio. Se compri prima, li trovi nella tua area riservata appena sono pronti, senza pagare niente in più." },
        { q: "Come accedo al corso dopo l'acquisto?", a: "Subito dopo il pagamento ricevi un'email con l'accesso alla tua area riservata." },
        { q: "Posso chiedere il rimborso?", a: "Il corso è un contenuto digitale con accesso immediato, quindi non è previsto il rimborso. Se hai dubbi prima di comprare, scrivimi: ti rispondo io." },
        { q: "Ho ancora un dubbio.", a: <>Scrivimi dalla pagina <Link href="/contatti" className="ulink text-ink">Contatti</Link> e ti rispondo io.</>, plain: "Scrivimi dalla pagina Contatti del sito e ti rispondo io." },
      ]} />

      {/* 14 · In fondo */}
      <section className="section-dark section text-center">
        <div className="wrap max-w-4xl">
          <Heading text="Il drenante che si vede. *Le clienti che tornano.*" className="text-4xl md:text-6xl justify-center" />
          <p className="mt-6 text-xl font-display italic text-ivory/80">Ogni settimana in cui aspetti è una settimana in cui le tue clienti prenotano il drenante da qualcun&apos;altra.</p>
          <div className="mt-10"><Buy center /></div>
          <p className="mt-10 text-xs text-ivory/45 max-w-2xl mx-auto">{DISCLAIMER} Le foto e i messaggi sono di clienti di Rita, pubblicati con il loro consenso: i risultati variano da persona a persona. Il corso è formazione su una tecnica manuale di benessere, non una formazione sanitaria.</p>
        </div>
      </section>
    </>
  );
}
