// Suche über Kapitel, Abschnitte, Begriffe und Formelthemen (rein, getestet).
import { KAPITEL } from "./theorie/index.js";
import { LESEN } from "./inhalte/lesen.js";
import { ALLE_THEMEN } from "./module.js";

const roh = (t) => t.replace(/\*\*|<[^>]+>/g, "").replace(/\$[^$]*\$/g, "");
const norm = (t) => roh(t).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

/** Einträge: {art: "thema"|"begriff"|"abschnitt", titel, text, thema, modul, anker, suche} */
export const INDEX = ALLE_THEMEN.flatMap((t) => {
  const e = (art, titel, text, anker = "") => ({ art, titel, text: roh(text), thema: t.id, modul: t.modul, anker, suche: norm(titel + " " + text) });
  const k = KAPITEL[t.id], l = LESEN[t.id];
  if (!k) return [e("thema", t.titel, l.kern), ...(l.begriffe || []).map(([d, en]) => e("begriff", d, en))];
  return [e("thema", t.titel, k.kern), ...k.abschnitte.flatMap((a, i) => [e("abschnitt", a.h, a.b.map((b) => b.p || b.merke || "").join(" ").slice(0, 400), `a${i}`), ...a.b.flatMap((b) => (b.begriffe || []).map(([d, en, x]) => e("begriff", en && en !== d ? `${d} (${en})` : d, x, `a${i}`)))])];
});
export const BEGRIFFE = INDEX.filter((e) => e.art === "begriff").sort((a, b) => a.titel.localeCompare(b.titel, "de"));

export function suche(q, max = 40) {
  const w = norm(q).split(/\s+/).filter(Boolean);
  if (!w.length) return [];
  const GEW = { thema: 3, begriff: 2, abschnitt: 1 };
  return INDEX.map((e) => {
    if (!w.every((x) => e.suche.includes(x))) return null;
    const t = norm(e.titel);
    return { e, p: GEW[e.art] + w.reduce((s, x) => s + (t.startsWith(x) ? 8 : t.includes(x) ? 5 : 0), 0) };
  }).filter(Boolean).sort((a, b) => b.p - a.p).slice(0, max).map((x) => x.e);
}
