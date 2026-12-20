// Antworten prüfen – rein, getestet. Toleranz fängt Rundung in Zwischenschritten ab, aber keine Denkfehler.
import { lies, zahl, euro, pz } from "./format.js";

/**
 * Standardtoleranzen je Art (Abweichung, die noch als richtig gilt).
 * Euro: 1 Cent + 6·10⁻⁵ · B. B (feld.basis) = Summe der Beträge, die in der Handrechnung mit einem
 * gerundeten Faktor (qⁿ, q⁻ⁿ, ANF … auf 4 Stellen) multipliziert werden; ohne Angabe der Betrag selbst.
 * Damit gilt jede Handrechnung mit 4- oder 6-stelligen Faktoren als richtig (geprüft über 10.000 Startwerte).
 */
export function toleranz(feld) {
  if (feld.tol != null) return feld.tol;
  const w = Math.abs(feld.wert);
  switch (feld.art) {
    case "euro": return 0.011 + 6e-5 * (feld.basis ?? w);
    case "prozent": return 0.00011;                        // 0,01 Prozentpunkte (wert als Dezimalzahl)
    case "wkt": return 0.0006;
    case "zahl": return Math.max(0.0001, w * 0.0002);
    default: return 0;
  }
}

/** Anzeige eines Sollwerts */
export function anzeige(feld, wert = feld.wert) {
  const d = feld.stellen;
  switch (feld.art) {
    case "euro": return euro(wert, d ?? 2);
    case "prozent": return pz(wert, d ?? 2);
    case "wkt": return zahl(wert, d ?? 4);
    case "ganz": return zahl(wert, 0) + (feld.einheit ? ` ${feld.einheit}` : "");
    case "wahl": return feld.optionen.find((o) => o.v === wert)?.t ?? String(wert);
    default: return zahl(wert, d ?? 4) + (feld.einheit ? ` ${feld.einheit}` : "");
  }
}

/** Eine gelesene Zahl in die Einheit des Feldes umrechnen (mehrere Deutungen möglich) */
function deutungen(feld, wert, prozent) {
  if (feld.art === "prozent") {
    if (prozent) return [wert / 100];
    // meist in Prozent eingegeben („5,25“); „0,0525“ als Dezimalzahl ebenfalls zulassen
    return Math.abs(wert) < 1 ? [wert / 100, wert] : [wert / 100];
  }
  if (feld.art === "wkt") return [prozent || wert > 1 ? wert / 100 : wert];
  return [wert];
}

const RANG = { exakt: 0, richtig: 1, falsch: 2 };

/**
 * Prüft eine Eingabe. Ergebnis: { status: "leer" | "unlesbar" | "exakt" | "richtig" | "falsch", wert, abw }
 * „exakt“ = im Rahmen der angezeigten Stellen, „richtig“ = mit Rundungsdifferenz.
 * Mehrdeutige Eingaben („1.645“) gelten als richtig, wenn eine Lesart passt.
 */
export function pruefeFeld(feld, roh) {
  if (roh == null || String(roh).trim() === "") return { status: "leer" };
  if (feld.art === "wahl") return { status: roh === feld.wert ? "exakt" : "falsch", wert: roh };
  const { werte, prozent } = lies(roh);
  if (!werte.length) return { status: "unlesbar" };
  const tol = toleranz(feld);
  const stellen = feld.stellen ?? { euro: 2, prozent: 2, wkt: 4, zahl: 4 }[feld.art] ?? 2;
  const schritt = 0.5 * 10 ** -(feld.art === "prozent" ? stellen + 2 : stellen) + 1e-12;
  let bestes = null;
  for (const w of werte) {
    for (const v of deutungen(feld, w, prozent)) {
      const abw = v - feld.wert;
      let status;
      if (feld.art === "ganz") status = Number.isInteger(v) && v === Math.round(feld.wert) ? "exakt" : "falsch";
      else status = Math.abs(abw) <= schritt ? "exakt" : Math.abs(abw) <= tol ? "richtig" : "falsch";
      const e = { status, wert: v, abw };
      if (!bestes || RANG[status] < RANG[bestes.status] || (status === bestes.status && Math.abs(abw) < Math.abs(bestes.abw))) bestes = e;
    }
  }
  return bestes;
}

/** Gesamtergebnis einer Aufgabe: richtig, wenn alle Hauptfelder stimmen (Kontrollfelder zählen nicht) */
export function bewerte(aufgabe, eingaben) {
  const haupt = aufgabe.gefragt.map((f) => ({ key: f.key, ...pruefeFeld(f, eingaben[f.key]) }));
  const kontrolle = (aufgabe.kontrolle || []).map((f) => ({ key: f.key, ...pruefeFeld(f, eingaben[f.key]) }));
  const ok = (e) => e.status === "exakt" || e.status === "richtig";
  return { richtig: haupt.every(ok), teil: haupt.filter(ok).length, von: haupt.length, haupt, kontrolle };
}
