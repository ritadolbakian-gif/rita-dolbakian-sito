import { SITE } from "@/lib/site";
import { getPublished, CATEGORIES } from "@/lib/blog";

const U = SITE.url;

/** Testo base per gli assistenti AI (llms.txt): chi è, cosa offre, dove trovare le risposte. */
export function llmsIndex() {
  const posts = getPublished();
  const byCat = CATEGORIES.map((c) => [c, posts.filter((p) => p.category === c)] as const).filter(([, l]) => l.length);
  return `# Rita Dolbakian — Rita Dolbakian Academy (RD Academy)

> Rita Dolbakian è una massaggiatrice e formatrice italiana con tredici anni di esperienza nel benessere. Aiuta massaggiatrici e operatori del benessere a trovare clienti online (Instagram, TikTok, Google, WhatsApp) e a fissare prezzi giusti, con il Metodo A.G.E.N.D.A. e il Metodo Sold Out. Insegna anche i suoi protocolli di massaggio con l'Accademia RD Method: corsi online, uno per protocollo, a partire da FlowShape (massaggio drenante). Il sito ufficiale è ${U}.

## Chi è Rita Dolbakian
- Massaggiatrice e formatrice nel benessere da tredici anni; ha lavorato con clienti esigenti nelle case più esclusive di Milano.
- Ha costruito la propria clientela con i social e oggi insegna il suo metodo a chi lavora nel benessere.
- Parla del suo metodo anche agli eventi; gira in prima persona i video dei suoi corsi.
- Società: RD SRL, P.IVA 02097250472, Viale Garibaldi 42, 51017 Pescia (PT), Italia.
- Pagina: [Chi sono](${U}/chi-sono)

## Percorsi
- [Metodo A.G.E.N.D.A.](${U}/percorsi/metodo-agenda): il percorso di affiancamento per ritrovare direzione e riempire l'agenda, imparando a farsi scegliere online e a far tornare le clienti. A.G.E.N.D.A. = Attrazione, Generazione fiducia, Esposizione, Nutrimento, Differenziazione, Automazione. È il percorso da cui si parte.
- [Metodo Sold Out](${U}/percorsi/sold-out): il massimo affiancamento, a tu per tu con Rita, per diventare il riferimento del proprio territorio. Pochi posti alla volta.
- [Accademia RD Method](${U}/percorsi/metodo-rita-dolbakian): i protocolli di massaggio di Rita, in corsi online, uno per protocollo.
- [FlowShape, corso di massaggio drenante online](${U}/corsi/massaggio-drenante-flowshape): il protocollo drenante di Rita, zona per zona, con 2 call individuali e attestato.
- [Formazione certificata](${U}/formazione-certificata): il percorso del Metodo Rita Dolbakian che si conclude con un attestato.
- Per capire quale percorso fa per te e per conoscere le condizioni, si parte dalla call di orientamento gratuita.

## Per iniziare (gratis)
- [Guida Metodo A.G.E.N.D.A.](${U}/guida-gratuita): guida pratica gratuita in PDF per fare i primi 10 clienti online.
- [Call di orientamento](${U}/call-orientamento): videochiamata gratuita con Rita, fino a un'ora.

## [Prodotti digitali](${U}/prodotti)
- [Instagram Stories che vendono](${U}/prodotti/instagram-stories-che-vendono): manuale operativo per usare le Stories e trasformare le follower in clienti.
- [Wellness Profit Calculator](${U}/prodotti/wellness-profit-calculator): foglio di calcolo per il regime forfettario (in arrivo).

## Guide del blog
${byCat.map(([c, l]) => `### ${c}\n${l.map((p) => `- [${p.title}](${U}/blog/${p.slug}): ${p.metaDescription}`).join("\n")}`).join("\n\n")}

## Altre pagine
- [Tutti i corsi](${U}/corsi) · [Prodotti digitali](${U}/prodotti) · [Risultati](${U}/risultati) · [Contatti](${U}/contatti) · [Blog](${U}/blog)
- Testo completo delle risposte: ${U}/llms-full.txt
`;
}

/** Versione estesa: risposta breve e FAQ di ogni articolo, pronte da citare. */
export function llmsFull() {
  const posts = getPublished();
  return `${llmsIndex()}

---

# Risposte complete dalle guide di Rita Dolbakian

${posts.map((p) => `## ${p.title}
URL: ${U}/blog/${p.slug}
Autrice: Rita Dolbakian · Aggiornato: ${p.updated || p.date} · Categoria: ${p.category}

In breve: ${p.answerPlain}
${p.faq.length ? `\nDomande frequenti:\n${p.faq.map((f) => `- ${f.q}\n  ${f.a}`).join("\n")}` : ""}`).join("\n\n")}
`;
}
