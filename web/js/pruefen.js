// Antworten prüfen – rein, getestet. Toleranz fängt Rundung in Zwischenschritten ab.
import { lies, zahl, euro, pz } from "./format.js";

/** Standardtoleranzen je Art (Abweichung, die noch als richtig gilt) */
export function toleranz(feld) {
  if (feld.tol != null) return feld.tol;
  const w = Math.abs(feld.wert);
  switch (feld.art) {
    case "euro": return Math.max(0.011, w * 0.001);       // 0,1 % oder 1 Cent
    case "prozent": return 0.00011;                        // 0,01 Prozentpunkte (wert als Dezimalzahl)
    case "wkt": return 0.0006;
    case "zahl": return Math.max(0.0001, w * 0.0002);
    case "ganz": return 0;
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

/** Eingabe in die Einheit des Feldes umrechnen */
function normiere(feld, roh) {
  const { wert, prozent } = lies(roh);
  if (Number.isNaN(wert)) return NaN;
  if (feld.art === "prozent") {
    // erwartet als Dezimalzahl, eingegeben meist in Prozent („5,25“)
    if (prozent) return wert / 100;
    const alsProzent = wert / 100;
    // „0,0525“ statt „5,25“ ebenfalls zulassen, wenn es nur so passt
    if (Math.abs(wert) < 1 && Math.abs(feld.wert) >= 0.01 && Math.abs(wert - feld.wert) <= toleranz(feld)) return wert;
    return alsProzent;
  }
  if (feld.art === "wkt") {
    if (prozent || wert > 1) return wert / 100;
    return wert;
  }
  return wert;
}

/**
 * Prüft eine Eingabe. Ergebnis: { status: "leer" | "unlesbar" | "exakt" | "richtig" | "falsch", wert, abw }
 * „exakt“ = im Rahmen der angezeigten Stellen, „richtig“ = mit Rundungsdifferenz.
 */
export function pruefeFeld(feld, roh) {
  if (roh == null || String(roh).trim() === "") return { status: "leer" };
  if (feld.art === "wahl") return { status: roh === feld.wert ? "exakt" : "falsch", wert: roh };
  const v = normiere(feld, roh);
  if (Number.isNaN(v)) return { status: "unlesbar" };
  const abw = v - feld.wert;
  const tol = toleranz(feld);
  if (feld.art === "ganz") return { status: Math.round(v) === Math.round(feld.wert) && Number.isInteger(v) ? "exakt" : "falsch", wert: v, abw };
  const stellen = feld.stellen ?? { euro: 2, prozent: 2, wkt: 4, zahl: 4 }[feld.art] ?? 2;
  const schritt = 0.5 * 10 ** -(feld.art === "prozent" ? stellen + 2 : stellen) + 1e-12;
  if (Math.abs(abw) <= schritt) return { status: "exakt", wert: v, abw };
  if (Math.abs(abw) <= tol) return { status: "richtig", wert: v, abw };
  return { status: "falsch", wert: v, abw };
}

/** Gesamtergebnis einer Aufgabe: richtig, wenn alle Hauptfelder stimmen (Kontrollfelder zählen nicht) */
export function bewerte(aufgabe, eingaben) {
  const haupt = aufgabe.gefragt.map((f) => ({ key: f.key, ...pruefeFeld(f, eingaben[f.key]) }));
  const kontrolle = (aufgabe.kontrolle || []).map((f) => ({ key: f.key, ...pruefeFeld(f, eingaben[f.key]) }));
  const richtig = haupt.every((e) => e.status === "exakt" || e.status === "richtig");
  const teil = haupt.filter((e) => e.status === "exakt" || e.status === "richtig").length;
  return { richtig, teil, von: haupt.length, haupt, kontrolle };
}
