/**
 * Lo Shop: tutto quello che si compra subito, senza call.
 * Per aggiungere un prodotto: una riga qui. Compare da solo nella vetrina della home e nella pagina /shop.
 * `price` vuoto = il prezzo si vede solo nel carrello. `soon: true` = «In arrivo», senza link d'acquisto.
 */
export type ShopItem = {
  id: string; // id dell'immagine in media.ts
  t: string;
  kind: "corso" | "strumento";
  cat: string;
  d: string;
  href: string;
  price?: string;
  badge?: string;
  soon?: boolean;
};

export const SHOP: ShopItem[] = [
  { id: "corso-flowshape", t: "FlowShape · Massaggio drenante", kind: "corso", cat: "Corso di massaggio · Accademia RD Method", d: "Il mio protocollo drenante zona per zona, con 2 call individuali con me. Lo segui al tuo ritmo e resta tuo per sempre.", href: "/corsi/massaggio-drenante-flowshape", badge: "Nuovo" },
  { id: "prodotto-stories", t: "Instagram Stories che vendono", kind: "strumento", cat: "Manuale", d: "Il manuale operativo per riempire l'agenda con le Stories, anche se non ami stare davanti alla fotocamera.", href: "/prodotti/instagram-stories-che-vendono", price: "37 €" },
  { id: "prodotto-calcolatore", t: "Wellness Profit Calculator", kind: "strumento", cat: "File Excel", d: "Il file per calcolare costi fissi e variabili e capire quanto ti resta davvero in tasca.", href: "/prodotti/wellness-profit-calculator", soon: true, badge: "In arrivo" },
];

/** La striscia in cima a tutte le pagine. Vuota = non si vede. */
export const ANNOUNCE = { text: "Nuovo: FlowShape, il corso online di massaggio drenante", cta: "Scoprilo", href: "/corsi/massaggio-drenante-flowshape" };
