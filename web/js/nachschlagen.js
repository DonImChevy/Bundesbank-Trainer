// Suche über Kapitel, Abschnitte, Begriffe und Formelthemen (rein, getestet).
import { KAPITEL } from "./theorie/index.js";
import { LESEN } from "./inhalte/lesen.js";
import { ALLE_THEMEN } from "./module.js";

const roh = (t) => t.split(/(`[^`]+`)/).map((x) => (x.startsWith("`") ? x.slice(1, -1) : x.replace(/\*\*|<[^>]+>/g, "").replace(/\$[^$]*\$/g, ""))).join("");
const norm = (t) => t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

/** Deutsche Suchwörter für die englischen Kapitel */
export const DEUTSCH = {
  geld: "Geldfunktionen Geldmenge Bargeld Buchgeld Zentralbankgeld", geldschoepfung: "Geldschöpfung Zentralbankbilanz Giralgeld Mindestreserve",
  "eu-recht": "EU-Recht Europarecht Primärrecht Sekundärrecht Verordnung Richtlinie Beschluss Subsidiarität Anwendungsvorrang Europäische Kommission Europäischer Rat Gesetzgebung",
  eurosystem: "Europäische Zentralbank EZB ESZB EZB-Rat Direktorium Unabhängigkeit Preisstabilität Kapitalschlüssel", geldpolitik: "Geldpolitik Leitzins Leitzinsen Einlagefazilität Spitzenrefinanzierung Offenmarktgeschäfte Transmission Zinskorridor",
  bargeld: "Bargeldlogistik Bargeldkreislauf Falschgeld Banknoten Münzen gesetzliches Zahlungsmittel", zahlungsverkehr: "Zahlungsverkehr Überweisung Lastschrift Echtzeitüberweisung Kartenzahlung digitaler Euro Abwicklung",
};

/** Alle lesbaren Textstücke eines Bausteins: Absätze, Tabellenzeilen, Listenpunkte, Schritte, Fragen. Formeln bleiben draußen. */
function stuecke(b) {
  const paar = (l) => l.map(([a, x]) => (x ? `${a}: ${x}` : a));
  if (b.tab) return b.tab.zeilen.map((z) => (b.tab.paar ? z.map((c, j) => `${b.tab.kopf[j]}: ${c}`).join(", ") : z.map((c, j) => (j === 1 ? ": " : j ? ", " : "") + c).join("")));
  if (b.begriffe) return b.begriffe.map(([d, en, x]) => `${d} (${en}): ${x}`);
  if (b.schema) return paar(b.schema);
  if (b.liste) return b.liste;
  if (b.beispiel) return [`${b.beispiel.titel}: ${b.beispiel.sv}`, ...b.beispiel.schritte.map(([x]) => x)];
  if (b.frage) return [`${b.frage} ${b.antwort}`];
  if (b.matrix) return paar(b.matrix.felder);
  if (b.buchung) return [`${b.buchung.text || ""} ${b.buchung.soll.map(([k]) => k).join(", ")} an ${b.buchung.haben.map(([k]) => k).join(", ")}`];
  if (b.stufen) return b.stufen.map(([, n, , z]) => (z ? `${n}: ${z}` : n));
  if (b.schritte) return [b.schritte.titel, ...b.schritte.stufen.map((s) => s.text)];
  if (b.code) return [b.code, b.text || ""];
  return [b.p || b.merke || b.text || ""];
}

/** Einträge: {art: "thema"|"begriff"|"abschnitt"|"frage", titel, text, thema, modul, anker, teile, suche} */
export const INDEX = ALLE_THEMEN.flatMap((t) => {
  const e = (art, titel, text, anker = "", mehr = []) => { const teile = [text, ...mehr].filter(Boolean).map(roh); return { art, titel, text: teile[0] || "", thema: t.id, modul: t.modul, anker, teile, suche: norm([roh(titel), ...teile].join(" ")) }; };
  const k = KAPITEL[t.id], l = LESEN[t.id];
  if (!k) return [e("thema", t.titel, l.kern, "", [...l.formeln.map((f) => f.text), ...l.vorgehen, ...(l.signal || []), ...l.fallen]), ...(l.begriffe || []).map(([d, en]) => e("begriff", d, en))];
  const fragen = k.sprache === "en" ? "Questions" : "Fragen", fehler = k.sprache === "en" ? "Common mistakes" : "Typische Fehler";
  return [e("thema", t.titel, k.kern, "", [k.leitfrage, DEUTSCH[t.id]]), e("frage", fehler, k.fallen[0], `a${k.abschnitte.length}`, k.fallen.slice(1)), e("frage", fragen, k.abfrage[0].join(" "), "abfrage", k.abfrage.slice(1).map((f) => f.join(" "))), ...k.abschnitte.flatMap((a, i) => [((l) => e("abschnitt", a.h, l[0], `a${i}`, l.slice(1)))(a.b.flatMap(stuecke).filter(Boolean)), ...a.b.flatMap((b) => (b.begriffe || []).map(([d, en, x]) => e("begriff", en && en.toLowerCase() !== d.toLowerCase() ? `${d} (${en})` : d, x, `a${i}`)))])];
});
export const BEGRIFFE = INDEX.filter((e) => e.art === "begriff").sort((a, b) => a.titel.localeCompare(b.titel, "de"));

/** Das Textstück mit den meisten Suchwörtern, damit man sieht, warum etwas gefunden wurde */
function fundstelle(e, w) {
  let best = e.text, max = 0;
  for (const x of e.teile) {
    if (x === DEUTSCH[e.thema]) continue;
    const n = norm(x), z = w.filter((q) => n.includes(q)).length; if (z > max) { max = z; best = x; } }
  return best;
}

export function suche(q, max = 40) {
  const w = norm(q).split(/\s+/).filter(Boolean);
  if (!w.length) return [];
  const GEW = { thema: 3, begriff: 2, abschnitt: 1, frage: 0 };
  return INDEX.map((e) => {
    if (!w.every((x) => e.suche.includes(x))) return null;
    const t = norm(e.titel);
    return { e, p: GEW[e.art] + w.reduce((s, x) => s + (t.startsWith(x) ? 8 : t.includes(x) ? 5 : 0), 0) };
  }).filter(Boolean).sort((a, b) => b.p - a.p).slice(0, max).map(({ e }) => ({ ...e, text: fundstelle(e, w) }));
}
