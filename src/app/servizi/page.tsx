import Link from "next/link";
import { PageHero, CtaBand } from "@/components/Ui";
import { Slot } from "@/components/Slot";
import { Reveal } from "@/components/Motion";
import { meta } from "@/lib/seo";
import { Crumbs } from "@/components/Crumbs";
import { SERVIZI } from "@/lib/servizi";

export const metadata = meta("Servizi per operatori del benessere", "Mentoring, gestione dei profili social e creazione di contenuti dal vivo: i servizi di Rita Dolbakian e del suo team per chi lavora nel benessere.", "/servizi", "/media/hero-ritratto.webp");

export default function Servizi() {
  return (
    <>
      <Crumbs trail={[["Servizi", "/servizi"]]} />
      <PageHero dark bgId="hero-seduta" eyebrow="Servizi" title="Come posso *aiutarti*." answer="Puoi imparare a farlo tu, con me al tuo fianco. Oppure puoi lasciare i social a noi. Scegli quello che ti serve oggi." />
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {SERVIZI.map((s, i) => (
            <Reveal key={s.href} delay={i * 0.08}>
              <Link href={s.href} className="lift zoom group flex h-full flex-col rounded-[1.75rem] bg-blush/40 p-4 md:p-5">
                <Slot kind="foto" id={s.img} label={s.t} ratio="4/3" />
                <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                  <h2 className="font-display text-3xl md:text-4xl leading-tight">{s.t}</h2>
                  <p className="mt-3 text-ink/75">{s.d}</p>
                  <span className="mt-auto pt-6 font-medium">Scopri di più <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Non sai cosa *fa per te*?" sub="Prenota una call: capiamo insieme da dove partire." />
    </>
  );
}
