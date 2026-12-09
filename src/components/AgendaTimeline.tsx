"use client";
import { motion, useReducedMotion } from "framer-motion";

const STEPS = [
  ["A", "Attrazione"],
  ["G", "Generazione fiducia"],
  ["E", "Esposizione"],
  ["N", "Nutrimento"],
  ["D", "Differenziazione"],
  ["A", "Automazione"],
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

/** Le sei lettere del Metodo A.G.E.N.D.A. su una linea, da «Oggi» ad «Agenda piena». Solo i nomi: i dettagli si spiegano in call. */
export function AgendaTimeline() {
  const reduce = useReducedMotion();
  const vp = { once: true, margin: "-80px" };
  const dot = (d: number) => ({ initial: reduce ? false : { scale: 0 }, whileInView: { scale: 1 }, viewport: vp, transition: { duration: 0.5, delay: d, ease } });
  const line = { initial: reduce ? false : { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: vp, transition: { duration: 1.8, ease } };

  return (
    <div>
      {/* Computer: in orizzontale */}
      <div className="relative hidden md:block">
        <div className="grid grid-cols-[3rem_repeat(6,1fr)_3rem] items-end gap-x-2">
          <span />
          {STEPS.map(([l, w], i) => (
            <div key={i} className="text-center">
              <span className="block font-display text-[clamp(3.5rem,6vw,6rem)] leading-none text-ink">{l}</span>
              <span className="mt-5 block min-h-[2.6em] text-xs font-medium uppercase tracking-[0.18em] text-ink/80">{w}</span>
            </div>
          ))}
          <span />
        </div>
        <div className="relative mt-6 grid grid-cols-[3rem_repeat(6,1fr)_3rem] items-center gap-x-2">
          <motion.div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-rose" {...line} />
          <span className="relative flex flex-col items-start"><span className="h-3 w-3 rounded-full bg-ink" /><span className="absolute top-6 whitespace-nowrap text-[0.7rem] uppercase tracking-[0.2em] text-stone">Oggi</span></span>
          {STEPS.map((_, i) => (
            <span key={i} className="relative flex justify-center"><motion.span className="h-5 w-5 rounded-full bg-rose shadow-[0_0_0_6px_rgba(212,87,122,.18)]" {...dot(0.3 + i * 0.18)} /></span>
          ))}
          <span className="relative flex flex-col items-end"><span className="h-3 w-3 rounded-full bg-ink" /><span className="absolute top-6 right-0 whitespace-nowrap text-[0.7rem] uppercase tracking-[0.2em] text-stone">Agenda piena</span></span>
        </div>
      </div>

      {/* Telefono: in verticale */}
      <div className="relative md:hidden pl-10">
        <div className="absolute left-[0.6rem] top-2 bottom-2 w-[2px] bg-rose" />
        <p className="relative mb-8 text-[0.7rem] uppercase tracking-[0.2em] text-stone"><span className="absolute -left-[2.15rem] top-1 h-3 w-3 rounded-full bg-ink" />Oggi</p>
        <ol className="space-y-7">
          {STEPS.map(([l, w], i) => (
            <li key={i} className="relative flex items-baseline gap-5">
              <span className="absolute -left-[2.35rem] top-3 h-4 w-4 rounded-full bg-rose shadow-[0_0_0_5px_rgba(212,87,122,.18)]" />
              <span className="w-12 font-display text-6xl leading-none text-ink">{l}</span>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink/80">{w}</span>
            </li>
          ))}
        </ol>
        <p className="relative mt-8 text-[0.7rem] uppercase tracking-[0.2em] text-stone"><span className="absolute -left-[2.15rem] top-1 h-3 w-3 rounded-full bg-ink" />Agenda piena</p>
      </div>
    </div>
  );
}
