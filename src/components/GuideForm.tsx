"use client";
import Script from "next/script";
import { useEffect, useRef } from "react";

/**
 * Tiene visibile un iframe GHL: form_embed.js a volte lo scambia per un popup e lo nasconde
 * (opacity 0, left -9999px, display none), soprattutto su iPhone. Applica l'altezza comunicata via iFrameSizer.
 */
function useKeepVisible(ref: React.RefObject<HTMLIFrameElement | null>, minHeight = 0) {
  useEffect(() => {
    const f = ref.current;
    if (!f) return;
    let h = 0;
    const fix = () => {
      const st = f.style;
      if (st.opacity === "0" || st.visibility === "hidden" || st.left === "-9999px" || st.position === "absolute" || st.position === "fixed" || st.display === "none" || st.width === "0px") {
        st.opacity = "1"; st.visibility = "visible"; st.left = ""; st.top = ""; st.position = "relative"; st.display = "block"; st.pointerEvents = "auto"; st.width = "100%";
      }
      const want = Math.max(h, minHeight);
      if (want && f.getBoundingClientRect().height < want - 1) st.height = `${want}px`;
    };
    const mo = new MutationObserver(fix);
    mo.observe(f, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
    const onMsg = (e: MessageEvent) => {
      if (!String(e.origin).includes("leadconnectorhq.com") || typeof e.data !== "string") return;
      const m = e.data.match(/^\[iFrameSizer\][^:]*:(\d+(?:\.\d+)?):/);
      if (m) { h = Math.ceil(Number(m[1])); fix(); }
    };
    window.addEventListener("message", onMsg);
    fix();
    const t = window.setInterval(fix, 1000);
    const stop = window.setTimeout(() => window.clearInterval(t), 15000);
    return () => { mo.disconnect(); window.removeEventListener("message", onMsg); window.clearInterval(t); window.clearTimeout(stop); };
  }, [ref, minHeight]);
}

/** Form GoHighLevel (LeadConnector) incorporato, con link di riserva al modulo a pagina intera. */
export function GhlForm({ id, name, height, className = "", allow }: { id: string; name: string; height: number; className?: string; allow?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useKeepVisible(ref, height);
  const url = `https://api.leadconnectorhq.com/widget/form/${id}`;
  return (
    <div className={className}>
      <iframe
        ref={ref}
        src={url}
        allow={allow}
        style={{ width: "100%", height: `${height}px`, border: "none", borderRadius: 12, display: "block" }}
        id={`inline-${id}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={name}
        data-height={height}
        data-layout-iframe-id={`inline-${id}`}
        data-form-id={id}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title={name}
      />
      <p className="mt-3 text-sm text-stone">Non vedi il modulo? <a href={url} className="ulink text-ink">Aprilo qui</a>.</p>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}

/** Form della guida gratuita. */
export function GuideForm({ className = "", height = 638 }: { className?: string; height?: number }) {
  return <GhlForm id="kJW39OTeJDTngYTAZA4a" name="Form Guida" height={height} className={className} />;
}

/** Form della guida «Basta disdette all'ultimo». */
export function GuidaDisdetteForm({ className = "", height = 645 }: { className?: string; height?: number }) {
  return <GhlForm id="5I3muqg8pX5U9XXqMUsq" name="Form Guida Disdette" height={height} className={className} />;
}

/** Modulo di pagamento del FlowShape. `allow="payment"` serve a Google Pay e Apple Pay dentro l'iframe. */
export function FlowShapeCheckoutForm({ className = "", height = 1500 }: { className?: string; height?: number }) {
  return <GhlForm id="Ia097t8NIkgnLWdR5c3q" name="Pagamento FlowShape" height={height} className={className} allow="payment" />;
}

/**
 * Quiz GoHighLevel incorporato.
 * form_embed.js serve per l'handshake di ridimensionamento ("[iFrameSizer]id:altezza:larghezza:tipo"),
 * ma a volte scambia il quiz per un popup e lo nasconde (opacity 0, left -9999px).
 * Qui lo teniamo sempre visibile e applichiamo noi l'altezza comunicata dal quiz.
 */
export function GhlQuiz({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const f = ref.current;
    if (!f) return;
    let h = 0;
    const fix = () => {
      const st = f.style;
      if (st.opacity === "0" || st.visibility === "hidden" || st.left === "-9999px" || st.position === "absolute" || st.display === "none") {
        st.opacity = "1"; st.visibility = "visible"; st.left = ""; st.position = ""; st.display = "block"; st.pointerEvents = "auto";
      }
      if (h && st.height !== `${h}px`) st.height = `${h}px`;
    };
    const mo = new MutationObserver(fix);
    mo.observe(f, { attributes: true, attributeFilter: ["style", "class"] });
    const onMsg = (e: MessageEvent) => {
      if (!String(e.origin).includes("leadconnectorhq.com") || typeof e.data !== "string") return;
      const m = e.data.match(/^\[iFrameSizer\][^:]*:(\d+(?:\.\d+)?):/);
      if (m) { h = Math.ceil(Number(m[1])); fix(); }
    };
    window.addEventListener("message", onMsg);
    fix();
    return () => { mo.disconnect(); window.removeEventListener("message", onMsg); };
  }, []);
  return (
    <div className={className}>
      <iframe
        ref={ref}
        src={`https://api.leadconnectorhq.com/widget/quiz/${id}`}
        className="block w-full border-0 min-h-[320px]"
        scrolling="no"
        id={id}
        title="Quiz diagnostico"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
