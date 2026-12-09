import Link from "next/link";
import { Slot } from "./Slot";
import { Heading, Reveal } from "./Motion";

type P = { id: string; t: string; d: string; fmt: string; price: string; badge?: string; href: string };

const GROUPS: { id: string; title: string; lead: string; items: P[] }[] = [
  {
    id: "affiancamento", title: "Percorsi di *affiancamento*", lead: "Lavoriamo insieme, con una guida vera: per far crescere la tua attività o per imparare a massaggiare.",
    items: [
      { id: "corso-agenda", t: "Metodo A.G.E.N.D.A.", d: "Ritrovi direzione e riempi l'agenda: impari a farti scegliere online e a far tornare le clienti, con me al tuo fianco.", fmt: "Per chi lavora nel benessere", price: "", badge: "Con me al tuo fianco", href: "/percorsi/metodo-agenda" },
      { id: "corso-wm", t: "Metodo Sold Out", d: "Il massimo affiancamento, a tu per tu: lavoriamo insieme finché non diventi il riferimento del tuo territorio.", fmt: "Il massimo affiancamento", price: "", badge: "Pochi posti alla volta", href: "/percorsi/sold-out" },
      { id: "corso-flowshape", t: "FlowShape · Massaggio drenante", d: "Il drenante che si vede dalla prima seduta: il mio protocollo, zona per zona, con 2 call individuali.", fmt: "Accademia RD Method", price: "", badge: "Nuovo", href: "/corsi/massaggio-drenante-flowshape" },
      { id: "corso-rd-vetrina", t: "Accademia RD Method", d: "Tutti i miei protocolli di massaggio, in corsi online: uno per protocollo.", fmt: "Per le tue mani", price: "", href: "/percorsi/metodo-rita-dolbakian" },
    ],
  },
  {
    id: "digitali", title: "Prodotti *digitali*", lead: "Manuali e strumenti da usare subito, con i tuoi tempi, a un prezzo contenuto.",
    items: [
      { id: "prodotto-stories", t: "Instagram Stories che vendono", d: "Il manuale operativo per riempire l'agenda con le Stories.", fmt: "Manuale", price: "37 €", badge: "Garanzia 14 giorni", href: "/prodotti/instagram-stories-che-vendono" },
      { id: "prodotto-calcolatore", t: "Wellness Profit Calculator", d: "Il foglio di calcolo per il regime forfettario.", fmt: "Foglio XLS", price: "In arrivo", badge: "In arrivo", href: "/prodotti/wellness-profit-calculator" },
    ],
  },
  {
    id: "gratis", title: "Per iniziare, *gratis*", lead: "Un primo passo per capire da dove partire.",
    items: [
      { id: "card-quiz", t: "Quiz: cosa ti blocca?", d: "In 2 minuti scopri dove stai perdendo clienti e da dove partire.", fmt: "Quiz", price: "Gratis", badge: "2 minuti", href: "/quiz-diagnostico" },
      { id: "corso-guida", t: "Guida Metodo A.G.E.N.D.A.", d: "La guida pratica per fare i primi 10 clienti online.", fmt: "Guida", price: "Gratis", badge: "Gratis", href: "/guida-gratuita" },
      { id: "card-call", t: "Call di orientamento", d: "Una videochiamata con me per capire da dove partire.", fmt: "Videochiamata", price: "Gratis", badge: "Gratis", href: "/call-orientamento" },
    ],
  },
];

/** `only`: gli id dei gruppi da mostrare (es. ["digitali"]). I numeri si ricalcolano in base a cosa si vede. */
export function CatalogoCorsi({ only, numbered = true }: { only?: string[]; numbered?: boolean } = {}) {
  const groups = only ? GROUPS.filter((g) => only.includes(g.id)) : GROUPS;
  return (
    <div className="space-y-20 md:space-y-28">
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className="scroll-mt-28">
          {numbered && <p className="eyebrow mb-4">{String(gi + 1).padStart(2, "0")}</p>}
          <Heading text={g.title} className="text-4xl md:text-6xl" />
          <p className="mt-4 text-stone max-w-xl">{g.lead}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 0.08}>
                <Link href={p.href} className="lift zoom group block h-full rounded-3xl bg-blush/30 p-5">
                  <div className="relative"><Slot kind="foto" id={p.id} label="Copertina" ratio="16/9" />{p.badge && <span className="absolute top-3 left-3 bg-ink text-ivory text-xs rounded-full px-3 py-1">{p.badge}</span>}</div>
                  <div className="p-3 pt-5">
                    <p className="eyebrow">{p.fmt}</p>
                    <h3 className="font-display text-3xl mt-2 leading-tight">{p.t}</h3>
                    <p className="mt-2 text-stone text-[0.95rem]">{p.d}</p>
                    <p className="mt-5 flex justify-between text-sm font-medium"><span>{p.price}</span><span className="transition-transform duration-500 group-hover:translate-x-2">Scopri di più →</span></p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
