// Lernstand in localStorage (nur auf diesem Gerät). Export/Import als JSON.
import { GEN_VERSION } from "./aufgabe.js";
const KEY = "bbt.v1";
const LEER = () => ({ v: 1, tage: {}, typen: {}, fehler: [], gelesen: {}, einst: { ziel: 15, design: "auto" } });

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
  const tag = (stat.tage[t] ||= { n: 0, r: 0 });
  tag.n++; if (richtig) tag.r++;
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

export function gelesen(thema) { stat.gelesen[thema] = Date.now(); speichern(); }

/** Tage in Folge mit mindestens einer Aufgabe (heute zählt mit, wenn schon geübt; sonst ab gestern) */
export function serie() {
  let n = 0;
  const d = new Date();
  if (!stat.tage[heute(d)]) d.setDate(d.getDate() - 1);
  while (stat.tage[heute(d)]?.n > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const heuteStat = () => stat.tage[heute()] || { n: 0, r: 0 };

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
