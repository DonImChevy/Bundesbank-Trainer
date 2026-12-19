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
 * Eingabe lesen: "1.234,56", "1234,56", "1234.56", "12 %", "5,3e-2" → Zahl.
 * Gibt NaN zurück, wenn nichts Lesbares drinsteht. prozent: true, wenn ein %-Zeichen dabei war.
 */
export function lies(text) {
  let s = String(text ?? "").trim().replace(/\s|€|\u00a0/g, "").replace(/−|–/g, "-");
  const prozent = s.endsWith("%");
  s = s.replace(/%$/, "");
  if (!s) return { wert: NaN, prozent };
  if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
  else if (s.includes(",")) s = s.replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return { wert: NaN, prozent };
  return { wert: Number(s), prozent };
}

/** HTML-Sonderzeichen entschärfen */
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Datum "2027-06-01" → "01.06.2027" */
export const datumDe = (iso) => iso.split("-").reverse().join(".");
