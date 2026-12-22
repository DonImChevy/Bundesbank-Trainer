// Lernstand in localStorage (nur auf diesem Gerät). Export/Import als JSON.
import { GEN_VERSION } from "./aufgabe.js";
import { planen, faellige, stand } from "./wiederholung.js";
const KEY = "bbt.v1";
const LEER = () => ({ v: 1, tage: {}, typen: {}, fehler: [], gelesen: {}, karten: {}, einst: { ziel: 15, design: "auto" } });

export let stat = laden();

function laden() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 1) return { ...LEER(), ...s, einst: { ...LEER().einst, ...(s.einst || {}) } };
  } catch {}
  return LEER();
}
export function speichern() {
  try { localStorage.setItem(KEY, JSON.stringify(stat)); } catch {}
}

export const heute = (d = new Date()) => {
  const z = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

/** Ergebnis einer Aufgabe erfassen. Falsch → Fehlerliste; richtig → aus der Fehlerliste streichen. */
export function erfasse(typ, seed, stufe, richtig) {
  const t = heute();
  const tag = (stat.tage[t] ||= { n: 0, r: 0, k: 0 });
  tag.n++; if (richtig) tag.r++;
  tag.f = ((tag.f || "") + (richtig ? "j" : "n")).slice(-60);
  const ty = (stat.typen[typ] ||= { n: 0, r: 0, verlauf: "", stufe: 1 });
  ty.n++; if (richtig) ty.r++;
  ty.verlauf = (ty.verlauf + (richtig ? "1" : "0")).slice(-10);
  ty.letzte = Date.now();
  const i = stat.fehler.findIndex((f) => f.typ === typ && f.seed === seed && f.stufe === stufe);
  if (richtig && i >= 0) stat.fehler.splice(i, 1);
  if (!richtig && i < 0) stat.fehler.push({ typ, seed, stufe, t: Date.now(), gv: GEN_VERSION });
  if (stat.fehler.length > 200) stat.fehler.shift();
  speichern();
}

/** Anteil richtig der letzten (bis zu) 10 Versuche je Typ – Grundlage für den Fortschrittsring */
export function quote(typ) {
  const v = stat.typen[typ]?.verlauf || "";
  return { anzahl: v.length, richtig: [...v].filter((c) => c === "1").length, anteil: v.length ? [...v].filter((c) => c === "1").length / v.length : 0 };
}

export function stufeVon(typ) { return stat.typen[typ]?.stufe || 1; }
export function stufeSetzen(typ, s) {
  (stat.typen[typ] ||= { n: 0, r: 0, verlauf: "", stufe: 1 }).stufe = s;
  speichern();
}

export function gelesen(thema) { if (!stat.gelesen[thema]) { stat.gelesen[thema] = Date.now(); speichern(); } }
/** Zuletzt geöffnetes Kapitel mit Abschnitt, für „Weiterlesen“ */
export function zuletzt(id, abschnitt) { if (stat.zuletzt?.id !== id || stat.zuletzt.a !== abschnitt) { stat.zuletzt = { id, a: abschnitt }; speichern(); } }

/** Theoriefrage beantwortet (selbst eingeschätzt). Zählt für Tagesziel und Serie, nicht für die Quote der Rechenaufgaben. */
export function karteErfassen(id, gewusst) {
  const t = heute();
  const tag = (stat.tage[t] ||= { n: 0, r: 0, k: 0 });
  tag.k = (tag.k || 0) + 1;
  tag.f = ((tag.f || "") + (gewusst ? "j" : "n")).slice(-60);
  stat.karten[id] = planen(stat.karten[id], gewusst, t);
  speichern();
}
export const faelligeKarten = () => faellige(stat.karten, heute());
export const kartenStand = (ids) => stand(stat.karten, ids);
const aktivitaet = (tag) => (stat.tage[tag]?.n || 0) + (stat.tage[tag]?.k || 0);

/** Tage in Folge mit mindestens einer Aufgabe oder Theoriefrage (heute zählt mit, wenn schon geübt; sonst ab gestern) */
export function serie() {
  let n = 0;
  const d = new Date();
  if (!aktivitaet(heute(d))) d.setDate(d.getDate() - 1);
  while (aktivitaet(heute(d)) > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const heuteStat = () => ({ n: 0, r: 0, k: 0, f: "", ...stat.tage[heute()] });

export function einstellung(k, v) { stat.einst[k] = v; speichern(); }

export function exportieren() {
  return JSON.stringify({ app: "bundesbank-trainer", datum: new Date().toISOString(), stat }, null, 1);
}
export function importieren(text) {
  const d = JSON.parse(text);
  if (d?.app !== "bundesbank-trainer" || d.stat?.v !== 1) throw new Error("Keine Sicherung des Bundesbank-Trainers.");
  stat = { ...LEER(), ...d.stat };
  speichern();
}
export function zuruecksetzen() { stat = LEER(); speichern(); }
