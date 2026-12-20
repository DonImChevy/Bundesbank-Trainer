// Aufgabe reproduzierbar erzeugen: gleicher Typ + Startwert + Stufe = gleiche Aufgabe.
// Generatoren können ungeeignete Zahlen verwerfen; dann wird mit demselben Zufallsstrom neu gezogen.
import { rng } from "./zufall.js";
import { TYPEN } from "./module.js";
import { toleranz } from "./pruefen.js";

/** Bei jeder Änderung an Generatoren erhöhen – Fehlerlisten-Einträge merken sich die Version. */
export const GEN_VERSION = 2;

/**
 * Eine Aufgabe taugt nicht, wenn
 * - der Generator selbst `neu: true` meldet,
 * - ein typischer Denkfehler (`fallen` eines Feldes) innerhalb der doppelten Toleranz läge – er würde als richtig gelten,
 * - eine Ja/Nein-Entscheidung an einem Ergebnis nahe 0 hängt (`nichtNull`) und durch Rundung kippen könnte,
 * - eine gefragte Wahrscheinlichkeit winzig oder fast 1 ist (wird bei 4 Stellen zu 0,0000 bzw. 1,0000).
 */
export function taugt(a) {
  if (a.neu) return false;
  for (const f of a.gefragt) {
    const tol = toleranz(f);
    if (f.art === "wkt" && (f.wert < 0.005 || f.wert > 0.995)) return false;
    if (f.nichtNull && Math.abs(f.wert) <= 2 * tol) return false;
    for (const x of f.fallen || []) if (Number.isFinite(x) && Math.abs(x - f.wert) <= 2 * tol) return false;
  }
  return true;
}

export function erzeuge(typ, seed, stufe = 1) {
  const r = rng(seed);
  let a;
  for (let versuch = 0; versuch < 80; versuch++) {
    a = TYPEN[typ].gen(r, stufe);
    if (taugt(a)) break;
  }
  return { ...a, typ, seed, stufe, kontrolle: a.kontrolle || [] };
}
