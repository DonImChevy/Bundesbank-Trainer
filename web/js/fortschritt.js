// Fortschritt je Thema und Modul. Ein fertiges Thema druckt ein Stück der Modulfigur.
import { ALLE_THEMEN, THEMA, MODULE } from "./module.js";
import { KAPITEL, frageId, lesezeit } from "./theorie/index.js";
import { LESEN } from "./inhalte/lesen.js";
import * as SP from "./speicher.js";

export const themenVon = (modul) => ALLE_THEMEN.filter((t) => t.modul === modul);
export const frageIds = (id) => (KAPITEL[id] ? KAPITEL[id].abfrage.map(([f]) => frageId(id, f)) : []);
/** Kennung → {thema, frage, antwort, en} */
export const FRAGE = Object.fromEntries(Object.entries(KAPITEL).flatMap(([id, k]) => k.abfrage.map(([f, a]) => [frageId(id, f), { thema: id, frage: f, antwort: a, en: k.sprache === "en" }])));

/** Fertig: Rechenthema ab 4 Aufgaben mit 70 % richtig (letzte 10), Theorie: alle Fragen beantwortet, 70 % gewusst */
export function fertig(id) {
  const t = THEMA[id];
  if (t.typ) { const q = SP.quote(t.typ); return q.anzahl >= 4 && q.anteil >= 0.7; }
  const s = SP.kartenStand(frageIds(id));
  return s.gesehen === s.gesamt && s.sicher >= 0.7 * s.gesamt;
}
export function modulStand(modul, { jetzt = null, frisch = null } = {}) {
  const l = themenVon(modul);
  const stand = l.map((t) => (t.id === frisch ? "frisch" : fertig(t.id) ? 1 : t.id === jetzt ? "jetzt" : 0));
  return { stand, fertig: l.filter((t) => fertig(t.id)).length, gesamt: l.length };
}
/** Bearbeitungszeit in Minuten; Rechenthemen: Lesen, je Formel eine Minute, zwei für das Beispiel */
export const minuten = (id) => { const l = LESEN[id]; return l ? Math.round(JSON.stringify([l.kern, l.vorgehen, l.signal, l.fallen]).split(/\s+/).length / 110 + l.formeln.length + 2) : lesezeit(KAPITEL[id]); };

/** Vorschlag zum Weiterlesen: letztes offenes Kapitel, sonst das nächste offene danach */
export function naechstes() {
  const z = SP.stat.zuletzt;
  if (z && THEMA[z.id] && !fertig(z.id)) return { id: z.id, a: z.a };
  const ids = ALLE_THEMEN.map((t) => t.id), i = z ? ids.indexOf(z.id) : -1;
  const id = [...ids.slice(i + 1), ...ids.slice(0, i + 1)].find((x) => !fertig(x));
  return id ? { id, a: null } : null;
}
export const LP = MODULE.reduce((s, m) => s + m.lp, 0);
