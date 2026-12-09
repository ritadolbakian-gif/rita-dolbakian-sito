import Link from "next/link";
import Image from "next/image";
import { Steps } from "@/components/Sections";
import { PageHero, Label, Faq, JsonLd } from "@/components/Ui";
import { Heading, Reveal } from "@/components/Motion";
import { Slot } from "@/components/Slot";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";

/**
 * Vetrina dell'Accademia RD Method: un protocollo = un corso, ognuno con la sua pagina di vendita.
 * L'indirizzo resta /percorsi/metodo-rita-dolbakian perché è collegato da tutto il sito.
 * Quando un protocollo è pronto: metti `href` e `price`, togli `soon`.
 */

export const metadata = meta("Accademia RD Method: i protocolli di massaggio di Rita Dolbakian", "L'Accademia RD Method di Rita Dolbakian: corsi online di massaggio, un protocollo per corso. Il primo è FlowShape, il corso di massaggio drenante.", "/percorsi/metodo-rita-dolbakian", "/media/flowshape/copertina-corso.webp");

type Protocol = { t: string; d: string; img?: string; href?: string; price?: string; soon?: boolean };

const PROTOCOLS: Protocol[] = [
  { t: "FlowShape · Massaggio drenante", d: "Il drenante che si vede dalla prima seduta: gambe leggere, pancia sgonfia, clienti che tornano a pacchetti.", img: "/media/flowshape/copertina-corso.webp", href: "/corsi/massaggio-drenante-flowshape", price: "447 €" },
  { t: "Massaggio modellante", d: "Per lavorare la silhouette e accompagnare le clienti nei percorsi di rimodellamento.", soon: true },
  { t: "Massaggio linfo-modellante", d: "Il drenante e il modellante insieme, in un unico trattamento.", soon: true },
  { t: "Massaggio drenante viso", d: "Un viso più sgonfio e luminoso, con manovre delicate e precise.", soon: true },
  { t: "Massaggio rilassante", d: "Il trattamento che fa tornare le clienti per il piacere di stare bene.", soon: true },
  { t: "Massaggio decontratturante", d: "Per sciogliere le tensioni di schiena, collo e spalle.", soon: true },
  { t: "Massaggio in gravidanza", d: "Come accompagnare le future mamme, in sicurezza e con le attenzioni giuste.", soon: true },
];

const INCLUDED = [
  ["🎬", "Il videocorso, zona per zona", "Ogni manovra mostrata piano, spiegata e poi rifatta alla velocità vera."],
  ["📖", "La dispensa fotografica", "Tutte le manovre in ordine, foto per foto, da tenere in cabina."],
  ["🧺", "Prima, durante e dopo il trattamento", "Come si gestisce una cabina: accoglienza, igiene, postura, chiusura."],
  ["📞", "2 call individuali con me", "Da usare entro 12 mesi, per rivedere le manovre insieme e correggerle."],
  ["💬", "Il gruppo di supporto", "Su Telegram, solo per chi impara i protocolli dell'Accademia."],
  ["🎓", "L'attestato di partecipazione", "Si sblocca quando completi il corso. Accesso al corso per sempre."],
];

export default function Accademia() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ritadolbakian.it";
  const ready = PROTOCOLS.filter((p) => p.href);
  return (
    <>
      <Crumbs trail={[["Corsi", "/corsi"], ["Accademia RD Method", "/percorsi/metodo-rita-dolbakian"]]} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList", name: "Accademia RD Method: i protocolli di massaggio di Rita Dolbakian",
        itemListElement: ready.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.t, url: `${base}${p.href}` })),
      }} />
      <PageHero dark bgId="hero-massaggio" eyebrow="Accademia RD Method" title="I protocolli di massaggio di *Rita Dolbakian*." answer="Corsi online di massaggio, uno per ogni protocollo: ti insegno i trattamenti che faccio ogni giorno nel mio studio, zona per zona e manovra per manovra. Li compri uno alla volta, scegli quello che ti serve e lo tieni per sempre.">
        <Link href="/corsi/massaggio-drenante-flowshape" className="btn btn-primary">Scopri il corso FlowShape <span className="arr">→</span></Link>
        <Link href="#protocolli" className="btn btn-ghost">Tutti i protocolli</Link>
      </PageHero>

      <section id="protocolli" className="section scroll-mt-24">
        <div className="wrap">
          <Label n="01" t="I protocolli" />
          <Heading text="Un protocollo, *un corso*." className="text-5xl md:text-7xl" />
          <p className="mt-5 text-lg text-stone max-w-2xl">Il primo è online: FlowShape, il mio massaggio drenante. Gli altri arrivano uno alla volta.</p>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROTOCOLS.map((p, i) => {
              const card = (
                <div className={`h-full rounded-3xl p-4 flex flex-col ${p.soon ? "bg-ivory border border-[var(--line)] opacity-80" : "lift zoom bg-blush/40"}`}>
                  <div className="relative">
                    {p.img ? <Image src={p.img} alt={p.t} width={1280} height={720} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="h-auto w-full rounded-2xl" /> : <Slot kind="foto" label={p.t} ratio="16/9" art={(["stones", "waves", "arch", "orbs", "leaf"] as const)[i % 5]} />}
                    <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs ${p.soon ? "bg-ivory text-ink" : "bg-rose text-white"}`}>{p.soon ? "In arrivo" : "Disponibile"}</span>
                  </div>
                  <div className="p-3 pt-5 flex flex-col flex-1">
                    <h3 className="font-display text-3xl leading-tight">{p.t}</h3>
                    <p className="mt-2 text-stone text-[0.95rem] flex-1">{p.d}</p>
                    {!p.soon && <p className="mt-5 flex justify-between text-sm font-medium"><span>{p.price}</span><span className="transition-transform duration-500 group-hover:translate-x-2">Scopri il corso →</span></p>}
                  </div>
                </div>
              );
              return <Reveal key={p.t} delay={(i % 3) * 0.08}>{p.href ? <Link href={p.href} className="group block h-full">{card}</Link> : card}</Reveal>;
            })}
          </div>
        </div>
      </section>

      <section className="section-dark section">
        <div className="wrap">
          <Label n="02" t="In ogni protocollo" />
          <Heading text="Non solo il massaggio. *Tutto* quello che c'è intorno." className="text-5xl md:text-6xl max-w-4xl" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(([i, t, d], k) => (
              <Reveal key={t} delay={(k % 3) * 0.07}>
                <div className="rounded-3xl border border-white/15 p-7 h-full">
                  <span className="text-3xl" aria-hidden>{i}</span>
                  <h3 className="font-display text-3xl mt-3 leading-tight">{t}</h3>
                  <p className="mt-3 text-ivory/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Steps n="03" title="Come *funziona*" items={[
        { t: "Scegli il protocollo", d: "Ogni corso è a sé: prendi quello che ti serve oggi." },
        { t: "Accedi subito", d: "Dopo il pagamento ricevi l'accesso alla tua area riservata, per sempre." },
        { t: "Ti alleni", d: "Guardi le lezioni con i tuoi tempi e ti alleni su amiche e parenti." },
        { t: "Ti correggo io", d: "Con le 2 call individuali rivediamo insieme le tue manovre." },
      ]} />

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] items-center">
          <Reveal><Slot kind="foto" id="rd-docente" label="Rita come insegnante" ratio="4/5" art="leaf" /></Reveal>
          <div>
            <Label n="04" t="Chi insegna" />
            <Heading text="Impari da chi lo *fa* ogni giorno." className="text-5xl md:text-6xl" />
            <p className="mt-6 text-lg text-stone max-w-xl">Faccio la massaggiatrice dal 2013 e ho massaggiato più di 5.500 persone, nel mio studio, a domicilio e nelle case più esclusive di Milano. Nell&apos;Accademia ti insegno i protocolli che uso ogni giorno con le mie clienti: quelli che danno risultati e le fanno tornare.</p>
            <Link href="/chi-sono" className="btn btn-ghost mt-8">Leggi la mia storia <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      <Faq items={[
        { q: "I corsi sono online?", a: "Sì: videocorsi che guardi quando vuoi, da telefono o da computer, con 2 call individuali con me per correggere le manovre." },
        { q: "Posso comprare un solo protocollo?", a: "Sì. Ogni protocollo è un corso a sé, con il suo prezzo." },
        { q: "Mi serve esperienza?", a: "I corsi sono pensati soprattutto per chi ha già le basi del massaggio. Se parti da zero puoi farli lo stesso: ti alleni di più e usi le call per farti correggere." },
        { q: "Per quanto tempo posso vedere i corsi?", a: "Per sempre. Le 2 call individuali si usano entro 12 mesi dall'acquisto." },
        { q: "Rilasciate un attestato?", a: "Sì, un attestato di partecipazione, che si sblocca quando completi il corso. Non è una qualifica riconosciuta dallo Stato." },
        { q: "Quando escono gli altri protocolli?", a: <>Uno alla volta, nei prossimi mesi. Se vuoi sapere quando esce quello che ti interessa, scrivimi dalla pagina <Link href="/contatti" className="ulink text-ink">Contatti</Link>.</>, plain: "Uno alla volta, nei prossimi mesi. Per sapere quando esce quello che ti interessa, scrivi dalla pagina Contatti." },
        { q: "È una formazione sanitaria?", a: "No. È formazione su tecniche manuali di benessere, senza promesse di cura né indicazioni mediche." },
      ]} />

      <section className="section-dark section text-center">
        <div className="wrap max-w-4xl">
          <Heading text="Inizia dal drenante: *il trattamento* che le clienti chiedono di più." className="text-4xl md:text-6xl justify-center" />
          <div className="mt-10 flex justify-center"><Link href="/corsi/massaggio-drenante-flowshape" className="btn btn-primary">Scopri il corso FlowShape <span className="arr">→</span></Link></div>
        </div>
      </section>
    </>
  );
}
