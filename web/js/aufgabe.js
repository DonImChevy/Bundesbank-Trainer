// Aufgabe reproduzierbar erzeugen: gleicher Typ + Startwert + Stufe = gleiche Aufgabe.
import { rng } from "./zufall.js";
import { TYPEN } from "./module.js";

export function erzeuge(typ, seed, stufe = 1) {
  const a = TYPEN[typ].gen(rng(seed), stufe);
  return { ...a, typ, seed, stufe, kontrolle: a.kontrolle || [] };
}
