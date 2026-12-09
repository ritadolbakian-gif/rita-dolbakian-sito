import Link from "next/link";
import { Slot } from "./Slot";
import { Heading, Reveal } from "./Motion";
import { SHOP, type ShopItem } from "@/lib/shop";

function Card({ p, dark = false }: { p: ShopItem; dark?: boolean }) {
  return (
    <Link href={p.href} className={`lift zoom group flex h-full flex-col rounded-[1.75rem] p-4 md:p-5 ${dark ? "bg-ivory/[0.06] ring-1 ring-ivory/10 hover:ring-rose" : "bg-blush/40"}`}>
      <div className="relative overflow-hidden rounded-2xl">
        <Slot kind="foto" id={p.id} label={p.t} ratio="16/10" />
        {p.badge && <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-medium ${p.soon ? "bg-ink/80 text-ivory" : "bg-rose text-white"}`}>{p.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <p className="eyebrow">{p.cat}</p>
        <h3 className="mt-2 font-display text-3xl leading-tight md:text-[2.1rem]">{p.t}</h3>
        <p className={`mt-3 text-[0.98rem] ${dark ? "text-ivory/75" : "text-ink/75"}`}>{p.d}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="font-medium">{p.price ?? ""}</span>
          {p.soon
            ? <span className={`text-sm ${dark ? "text-ivory/60" : "text-stone"}`}>Presto disponibile</span>
            : <span className="btn btn-primary !min-h-11 !py-2.5">Lo voglio <span className="arr">→</span></span>}
        </div>
      </div>
    </Link>
  );
}

/** Vetrina della home: su telefono le schede scorrono di lato, su computer stanno in fila. */
export function ShopShowcase() {
  return (
    <section className="section-dark section overflow-hidden">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3"><span className="inline-block h-px w-10 bg-rose" />Shop</p>
            <Heading text="Impara subito, *quando vuoi tu*." className="text-5xl md:text-7xl max-w-3xl" />
            <Reveal delay={0.15}><p className="mt-5 max-w-xl text-lg text-ivory/75">Corsi di massaggio e strumenti pronti da usare. Li compri, ti arrivano subito e restano tuoi.</p></Reveal>
          </div>
          <Link href="/shop" className="ulink text-ivory">Vai allo Shop →</Link>
        </div>
      </div>
      <div className="wrap mt-12">
        <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 [scrollbar-width:none]">
          {SHOP.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="w-[84%] shrink-0 snap-center sm:w-[60%] md:w-auto">
              <Card p={p} dark />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Le schede dello Shop, divise per tipo. */
export function ShopGrid() {
  const groups: { k: ShopItem["kind"]; t: string; d: string }[] = [
    { k: "corso", t: "Corsi di *massaggio*", d: "I protocolli dell'Accademia RD Method, online: video, dispensa, 2 call individuali con me e l'attestato di partecipazione." },
    { k: "strumento", t: "Manuali e *strumenti*", d: "Da usare subito per la tua attività, con i tuoi tempi." },
  ];
  return (
    <div className="space-y-20 md:space-y-28">
      {groups.map((g) => (
        <section key={g.k} id={g.k} className="scroll-mt-28">
          <Heading text={g.t} className="text-4xl md:text-6xl" />
          <p className="mt-4 max-w-xl text-stone">{g.d}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOP.filter((p) => p.kind === g.k).map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}><Card p={p} /></Reveal>
            ))}
            {g.k === "corso" && (
              <Reveal delay={0.08}>
                <Link href="/percorsi/metodo-rita-dolbakian" className="lift group flex h-full flex-col justify-between rounded-[1.75rem] border border-dashed border-rose/60 p-8">
                  <div>
                    <p className="eyebrow">Accademia RD Method</p>
                    <h3 className="mt-3 font-display text-3xl leading-tight">Gli altri protocolli sono in arrivo.</h3>
                    <p className="mt-3 text-stone">Modellante, viso, rilassante e altri ancora: guarda cosa sto preparando.</p>
                  </div>
                  <span className="mt-8 font-medium">Scopri l'Accademia <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span></span>
                </Link>
              </Reveal>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
