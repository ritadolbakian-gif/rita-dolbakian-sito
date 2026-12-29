"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FlowShapeCheckoutForm } from "./GuideForm";

const SALES = "/corsi/massaggio-drenante-flowshape";
const COVER = "/media/flowshape/copertina-corso.webp";
const ZONE = ["Gambe anteriori", "Addome", "Braccia", "Gambe posteriori", "Schiena"];
/** Stesse cose promesse nella pagina di vendita: se cambiano lì, aggiornarle anche qui. */
const INCLUDE = ["Il videocorso, zona per zona", "Il manuale con le foto", "2 call individuali con me", "Il gruppo di supporto su Telegram", "L'attestato di partecipazione"];

/** Pagamento in due passi: riepilogo con pulsante, poi il modulo GoHighLevel da solo al centro. */
export function FlowShapeCheckout() {
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, behavior: "instant" });
    top.current?.focus({ preventScroll: true });
  }, [open]);

  if (open) return (
    <div ref={top} tabIndex={-1} className="mx-auto max-w-2xl outline-none">
      <button type="button" onClick={() => setOpen(false)} className="ulink text-sm text-stone">← Torna al riepilogo</button>
      <div className="mt-6 flex items-center gap-4 rounded-3xl bg-blush/40 p-4">
        <Image src={COVER} alt="" width={1280} height={720} sizes="128px" className="h-auto w-28 shrink-0 rounded-xl md:w-32" />
        <h1 className="font-display text-2xl md:text-3xl"><span className="text-rose">FlowShape</span> · Protocollo Drenante</h1>
      </div>
      <p className="mt-5 text-sm text-stone">Compila tutti i campi e spunta la casella: i pulsanti di PayPal si accendono dopo.</p>
      <div className="relative mt-4 rounded-3xl bg-white p-2 pb-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,.4)]">
        <p className="absolute inset-x-0 top-16 text-center text-stone" aria-hidden="true">Apro il modulo di pagamento…</p>
        <FlowShapeCheckoutForm className="relative [&>p]:px-4" />
      </div>
    </div>
  );

  return (
    <div ref={top} tabIndex={-1} className="outline-none">
      <Link href={SALES} className="ulink text-sm text-stone">← Torna alla pagina del corso</Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="rounded-3xl bg-blush/40 p-5 md:p-7">
          <Image src={COVER} alt="Copertina del corso FlowShape · Protocollo Drenante di Rita Dolbakian" width={1280} height={720} sizes="(min-width: 1024px) 50vw, 90vw" priority className="h-auto w-full rounded-2xl" />
          <h1 className="mt-6 font-display text-3xl md:text-4xl"><span className="text-rose">FlowShape</span> · Protocollo Drenante</h1>
          <div className="mt-4 space-y-4 text-stone">
            <p>Come offrire un trattamento drenante completo, con una sequenza chiara dall&apos;inizio alla fine.</p>
            <p>Il videocorso pratico per massaggiatori e operatori del benessere che vogliono un protocollo strutturato da applicare sui propri clienti.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">{ZONE.map((z) => <li key={z}>✦ {z}</li>)}</ul>
            <p>Lo segui passo dopo passo, in video. Lo rivedi quando vuoi.</p>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_-40px_rgba(0,0,0,.4)] md:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl">Cosa ricevi</h2>
          <ul className="mt-5 space-y-3 text-stone">{INCLUDE.map((x) => <li key={x} className="flex gap-3"><span className="text-rose" aria-hidden="true">✓</span>{x}</li>)}</ul>
          <button type="button" onClick={() => setOpen(true)} className="btn btn-primary mt-8 w-full justify-center">Sì, voglio FlowShape <span className="arr">→</span></button>
          <div className="mt-5 space-y-2 text-sm text-stone">
            <p>Paghi con carta, Klarna o PayPal, anche a rate.</p>
            <p>Hai un codice sconto? Lo inserisci nel prossimo passaggio.</p>
            <p>Accesso al corso dopo il pagamento.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
