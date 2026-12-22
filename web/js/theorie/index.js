// Alle Theoriekapitel nach Themen-ID. Reihenfolge und Titel stehen in module.js.
import g1 from "./g1.js";
import g2 from "./g2.js";
import g3 from "./g3.js";
import g4 from "./g4.js";
import g5 from "./g5.js";

export const KAPITEL = { ...g1, ...g2, ...g3, ...g4, ...g5 };

/** Stabile Kennung einer Abfragefrage: Kapitel + kurze Prüfsumme des Fragetexts */
export function frageId(kap, frage) {
  let h = 5381;
  for (const c of frage) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  return `${kap}:${h.toString(36)}`;
}

/** Bearbeitungszeit in Minuten: Lesen (rund 110 Wörter je Minute) plus Zeit für Beispiele und Fragen */
export function lesezeit(k) {
  const b = k.abschnitte.flatMap((a) => a.b);
  const w = JSON.stringify(k.abschnitte).split(/\s+/).length;
  return Math.round(w / 110 + b.filter((x) => x.beispiel).length + b.filter((x) => x.frage).length * 0.5 + k.abfrage.length * 0.4);
}
