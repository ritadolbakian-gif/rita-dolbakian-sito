import Link from "next/link";
import { PageHero, CtaBand, Faq } from "@/components/Ui";
import { Slot } from "@/components/Slot";
import { Heading, Reveal } from "@/components/Motion";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";

export const metadata = meta("Mentoring per operatori del benessere: Metodo A.G.E.N.D.A. e Sold Out", "I due percorsi di mentoring di Rita Dolbakian per riempire l'agenda: Metodo A.G.E.N.D.A., un affiancamento di gruppo con altri colleghi, e Sold Out, il suo percorso più esclusivo, completamente individuale.", "/servizi/mentoring", "/media/rita-agenda-lettino.webp");

const PERCORSI = [
  { href: "/percorsi/metodo-agenda", img: "corso-agenda", k: "In gruppo, con me che vi guido", t: "Metodo A.G.E.N.D.A.", d: "Entri in un gruppo di massaggiatori e operatori del benessere che fanno il tuo stesso lavoro, e io vi guido. Impari a farti trovare, a farti scegliere e a far tornare chi è già stato da te, senza restare da sola.", dark: true },
  { href: "/percorsi/sold-out", img: "corso-wm", k: "Io e te, a tu per tu", t: "Sold Out", d: "Il mio percorso più esclusivo: 6 mesi di mentoring completamente individuale. Tutta la mia attenzione sulla tua attività, per diventare il riferimento del tuo territorio.", dark: false },
];

export default function Mentoring() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"], ["Mentoring", "/servizi/mentoring"]]} />
      <PageHero dark bgId="hero-ritratto" eyebrow="Mentoring" title="Riempi l'agenda *con il mio metodo*." answer="Due percorsi: uno di gruppo, insieme ad altri colleghi, e uno completamente individuale. Scegli quello che ti somiglia oggi, o lo capiamo insieme in call.">
        <Link href="/call-orientamento" className="btn btn-primary">Prenota la call <span className="arr">→</span></Link>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <Heading text="Due percorsi, *una sola guida*." className="text-5xl md:text-6xl max-w-3xl" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PERCORSI.map((p, i) => (
              <Reveal key={p.href} delay={i * 0.1}>
                <Link href={p.href} className={`lift zoom group block h-full rounded-[1.75rem] p-5 md:p-6 ${p.dark ? "section-dark" : "bg-blush/60"}`}>
                  <Slot kind="foto" id={p.img} label={p.t} ratio="16/9" />
                  <div className="p-3 md:p-4 pt-6">
                    <p className="eyebrow">{p.k}</p>
                    <h2 className="mt-3 font-display text-4xl md:text-5xl">{p.t}</h2>
                    <p className={`mt-4 ${p.dark ? "text-ivory/75" : "text-ink/75"}`}>{p.d}</p>
                    <span className="mt-6 inline-flex items-center gap-3 font-medium">Scopri il percorso <span className="transition-transform duration-500 group-hover:translate-x-2">→</span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Faq items={[
        { q: "Qual è la differenza tra i due percorsi?", a: "Il Metodo A.G.E.N.D.A. è un affiancamento di gruppo: entri in un gruppo di colleghi e io vi guido. Sold Out è il mio percorso più esclusivo, completamente individuale: 6 mesi io e te, a tu per tu. Il resto te lo spiego in call." },
        { q: "Da quale parto?", a: "Di solito dal Metodo A.G.E.N.D.A. Se in call vediamo che fa per te, puoi entrare direttamente in Sold Out." },
        { q: "Quanto costano?", a: "Te lo dico in call, dopo aver capito qual è il percorso giusto per te." },
      ]} />
      <CtaBand title="Capiamo insieme *da dove partire*." sub="La call è gratuita e in videochiamata." />
    </>
  );
}
