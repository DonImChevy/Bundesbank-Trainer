// Zahlen deutsch formatieren und Eingaben tolerant lesen.

const fmt = new Map();
function nf(d, gruppe = true) {
  const k = `${d}|${gruppe}`;
  if (!fmt.has(k)) fmt.set(k, new Intl.NumberFormat("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: gruppe }));
  return fmt.get(k);
}

/** 1234.5 → "1.234,50" (d Nachkommastellen); −0 wird zu 0 */
export function zahl(x, d = 2) {
  const v = Math.abs(x) < 0.5 * 10 ** -d ? 0 : x;
  return nf(d).format(v).replace("-", "−");
}
/** Nachkommastellen nur so viele wie nötig (höchstens d) */
export function zahlKurz(x, d = 4) {
  const s = zahl(x, d);
  return s.includes(",") ? s.replace(/0+$/, "").replace(/,$/, "") : s;
}
export const euro = (x, d = 2) => `${zahl(x, d)} €`;
/** Dezimalzahl als Prozent: 0.0525 → "5,25 %" */
export const pz = (x, d = 2) => `${zahlKurz(x * 100, d)} %`;

// ---- TeX-Varianten (Komma ohne Abstand, Tausenderpunkt bleibt)
export const tz = (x, d = 2) => zahl(x, d).replace(/,/g, "{,}").replace(/−/g, "-");
export const tzk = (x, d = 4) => zahlKurz(x, d).replace(/,/g, "{,}").replace(/−/g, "-");
export const te = (x, d = 2) => `${tz(x, d)}\\,\\text{€}`;
export const tp = (x, d = 2) => `${tzk(x * 100, d)}\\,\\%`;
/** Zinsfaktor q als TeX: 1,05 */
export const tq = (i) => tzk(1 + i, 6);

/**
 * Eingabe lesen – deutsches und englisches Zahlformat. Liefert alle plausiblen Lesarten:
 * - ein Trennzeichen, 1–3 Ziffern (nicht „0“) davor und genau 3 danach („1.645“, „5,040“, „1.234“) → dezimal UND Tausender
 * - sonst ein Trennzeichen → dezimal („0.125“, „12,5“)
 * - mehrere gleiche Trennzeichen in 3er-Gruppen → Tausender („1.000.000“, „308,915,776“)
 * - Punkt und Komma → das letzte ist das Dezimalzeichen, das andere trennt Tausender („1.234,56“, „1,234.56“)
 * prozent: true, wenn ein %-Zeichen dabei war. wert = erste Lesart (NaN, wenn unlesbar).
 */
export function lies(text) {
  let s = String(text ?? "").trim().replace(/[\s\u00a0\u202f'’€]/g, "").replace(/[−–]/g, "-");
  const prozent = s.endsWith("%");
  s = s.replace(/%$/, "");
  const werte = lesarten(s);
  return { wert: werte.length ? werte[0] : NaN, werte, prozent };
}

function lesarten(s) {
  if (!s) return [];
  const m = s.match(/^(-?)([\d.,]*)(e-?\d+)?$/i);
  if (!m || !/\d/.test(m[2])) return [];
  const [, vz, kern, exp = ""] = m;
  const zahl = (t) => Number(vz + t + exp);
  const punkte = (kern.match(/\./g) || []).length, kommas = (kern.match(/,/g) || []).length;
  const gruppen = (t, z) => new RegExp(`^\\d{1,3}(\\${z}\\d{3})+$`).test(t);
  if (!punkte && !kommas) return [zahl(kern)];
  if (punkte && kommas) {
    const dez = kern.lastIndexOf(".") > kern.lastIndexOf(",") ? "." : ",";
    const tausend = dez === "." ? "," : ".";
    const i = kern.lastIndexOf(dez);
    const vor = kern.slice(0, i), nach = kern.slice(i + 1);
    if (kern.split(dez).length > 2 || !/^\d*$/.test(nach) || !gruppen(vor, tausend)) return [];
    return [zahl(vor.split(tausend).join("") + "." + nach)];
  }
  const z = punkte ? "." : ",";
  if (punkte + kommas > 1) return gruppen(kern, z) ? [zahl(kern.split(z).join(""))] : [];
  const [vor, nach] = kern.split(z);
  if (!/^\d*$/.test(vor) || !/^\d*$/.test(nach) || (!vor && !nach)) return [];
  const dezimal = zahl(`${vor || "0"}.${nach || "0"}`);
  if (/^[1-9]\d{0,2}$/.test(vor) && nach.length === 3) {
    const tausender = zahl(vor + nach);
    return z === "," ? [dezimal, tausender] : [tausender, dezimal];
  }
  return [dezimal];
}

/** HTML-Sonderzeichen entschärfen */
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Datum "2027-06-01" → "01.06.2027" */
export const datumDe = (iso) => iso.split("-").reverse().join(".");
