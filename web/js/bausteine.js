// Theoriebausteine als HTML-Zeichenketten. Ein Block = ein Objekt aus theorie/*.js (Arten siehe CLAUDE.md, Abschnitt Theorie).
import katex from "../vendor/katex/katex.mjs";
import { esc } from "./format.js";
import { grafikBlock, sym } from "./grafiken.js";
import { frageId } from "./theorie/index.js";

export const tex = (f, display = true) => katex.renderToString(f, { throwOnError: false, displayMode: display, strict: "ignore" });
const HOCH = '<svg class="rf" viewBox="0 0 12 14" role="img" aria-label="steigt"><path d="M6 13V2M1.5 6.5L6 2l4.5 4.5"/></svg>';
const RUNTER = HOCH.replace("steigt", "sinkt").replace("<path", '<path transform="rotate(180 6 7)"');
const RECHTS = HOCH.replace("steigt", "nach rechts, dann").replace("<path", '<path transform="rotate(90 6 7)"');
const LINKS = HOCH.replace("steigt", "nach links").replace("<path", '<path transform="rotate(-90 6 7)"');

/** Umbruchschutz bei Paragrafen, Einheiten und Kürzeln; Pfeile als Zeichnung (fehlen in der Schrift) */
export const satz = (t) => t
  .replace(/(§§?|Art\.|Abs\.|Nr\.|Satz|Alt\.) (?=\d)/g, "$1&nbsp;")
  .replace(/(\d) (?=(%|€|Mio|Mrd|Tsd|Prozent|Jahre|Tage|Stück|weeks|months)\b|%|€)/g, "$1&nbsp;")
  .replace(/(\d[a-z]?) (?=(BGB|HGB|GG|KWG|AEUV|VwVfG|VwGO|GenG|AktG)\b)/g, "$1&nbsp;")
  .replace(/z\. B\./g, "z.&nbsp;B.").replace(/↑/g, HOCH).replace(/↓/g, RUNTER).replace(/→/g, RECHTS).replace(/←/g, LINKS);

/** **fett**, $Formel$ und `Code` im Fließtext; alles andere wird maskiert */
export const inline = (t) => t.split(/(`[^`]+`|\$[^$]+\$)/).map((x) => (x.length > 2 && x.startsWith("`") && x.endsWith("`") ? `<code>${esc(x.slice(1, -1)).replace(/[(;]/g, "$&<wbr>")}</code>` : x.length > 2 && x.startsWith("$") && x.endsWith("$") ? tex(x.slice(1, -1), false) : satz(esc(x)))).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

const de = (x) => x.toLocaleString("de-DE");
const istZahl = (s) => /^[−+]?[\d.,]+( ?(%|€|T€|Mio\. €))?$/.test(s) || s === "–" || s === "";

function tabelle({ kopf, zeilen, paar }) {
  if (paar) return `<table class="b-vergleich paar block"><thead><tr><th class="a" scope="col">${inline(kopf[0])}</th><th class="b" scope="col">${inline(kopf[1])}</th></tr></thead><tbody>${zeilen.map((z) => `<tr><td>${inline(z[0])}</td><td>${inline(z[1])}</td></tr>`).join("")}</tbody></table>`;
  const z2 = kopf.length === 3 && kopf[0] === "" && zeilen.some((z) => z[1].length > 13 || z[2].length > 13);
  if (z2) return `<table class="b-vergleich block"><thead><tr><td></td><th class="a" scope="col">${inline(kopf[1])}</th><th class="b" scope="col">${inline(kopf[2])}</th></tr></thead><tbody>${zeilen.map((z) => `<tr><th scope="row">${inline(z[0])}</th><td>${inline(z[1])}</td><td>${inline(z[2])}</td></tr>`).join("")}</tbody></table>`;
  const zahl = kopf.map((_, j) => j > 0 && zeilen.every((z) => istZahl(z[j].replace(/\*\*/g, ""))));
  // Am Handy: kurze Zellen bleiben Spalten, eine einzelne Textspalte rückt unter die Zeilenbezeichnung, sonst wird gestapelt
  const laenge = kopf.map((k, j) => Math.max(...k.split(" ").map((w) => w.length), ...zeilen.map((z) => z[j].replace(/\*\*/g, "").length)));
  const lang = laenge.map((l, j) => (j && l > 17 ? j : 0)).filter(Boolean), rest = laenge.reduce((s, l, j) => s + (j && !lang.includes(j) ? l : 0), 0);
  const kurz = kopf.length === 2 || laenge.slice(1).every((l) => l <= 13) || (!lang.length && rest <= 26);
  const falte = !kurz && lang.length === 1 && rest <= 30 ? lang[0] : 0;
  const kl = (j) => { const c = [zahl[j] ? "z" : "", j && j === falte ? "nur-breit" : ""].filter(Boolean).join(" "); return c ? ` class="${c}"` : ""; };
  return `<table class="b-tab block${kurz ? "" : falte ? " falte" : " stapel"}"><thead><tr>${kopf.map((k, j) => `<th scope="col"${kl(j)}>${inline(k)}</th>`).join("")}</tr></thead><tbody>${zeilen.map((z) => `<tr>${z.map((c, j) => (j ? `<td data-l="${esc(kopf[j])}"${kl(j)}><span>${inline(c)}</span></td>` : `<th scope="row">${inline(c)}${falte ? `<small class="nur-schmal">${inline(z[falte])}</small>` : ""}</th>`)).join("")}</tr>`).join("")}</tbody></table>`;
}

function buchung({ text, soll, haben }) {
  return `<table class="b-buchung schmal-tab block">${text ? `<caption>${inline(text)}</caption>` : ""}<thead><tr><td></td><th class="a" scope="col">Soll</th><th class="b" scope="col">Haben</th></tr></thead><tbody>
    ${soll.map(([k, b]) => `<tr><th scope="row">${esc(k)}</th><td>${de(b)}</td><td></td></tr>`).join("")}${haben.map(([k, b], i) => `<tr class="an${i ? " folge" : ""}"><th scope="row">${esc(k)}</th><td></td><td>${de(b)}</td></tr>`).join("")}</tbody></table>`;
}

function kontoSeite(liste, andere, summe) {
  const p = ([n, w, art]) => (art === "kopf" ? `<p class="gruppe"><span>${esc(n)}</span></p>` : `<p><span>${esc(n)}</span><span>${de(w)}</span></p>`);
  return `<div>${liste.map(p).join("")}${liste.length < andere.length ? '<i class="nase"></i>' : ""}<p class="sum"><span>${de(summe)}</span></p></div>`;
}
const konto = (titel, l, r, links, rechts) => {
  const s = links.reduce((x, z) => x + (z[1] || 0), 0);
  return `<figure class="b-konto block"><figcaption><span>${l}</span><b>${esc(titel)}</b><span>${r}</span></figcaption><div class="seiten">${kontoSeite(links, rechts, s)}${kontoSeite(rechts, links, s)}</div></figure>`;
};

/** Bilanz mit Höhe ∝ Betrag, für die Schritt-Ansicht */
export function stufenBild(b, i, en) {
  const st = b.stufen[i], sum = st.aktiv.reduce((s, z) => s + z[1], 0);
  const seite = (l, k) => `<div class="${k}">${l.map(([n, w, neu]) => `<p style="--w:${w}"${neu ? ' class="neu"' : ""}><span>${esc(n)}</span><b>${de(w)}</b></p>`).join("")}</div>`;
  return `<p class="stufen-text" aria-live="polite">${inline(st.text)}</p>
    <div class="bilanz" style="--mass:${(300 / Math.max(...b.stufen.map((x) => x.aktiv.reduce((s, z) => s + z[1], 0)))).toFixed(2)}px"><div class="bilanz-kopf"><span>${en ? "Assets" : "Aktiva"}</span><span>${en ? "Liabilities" : "Passiva"}</span></div>
    <div class="bilanz-seiten">${seite(st.aktiv, "a")}${seite(st.passiv, "b")}</div><div class="bilanz-summe"><div><span>${de(sum)}</span></div><div><span>${de(sum)}</span></div></div></div>
    <div class="stufen-nav"><button type="button" class="knopf" data-a="stufeZurueck" ${i ? "" : "disabled"}>${en ? "Back" : "Zurück"}</button><span>${i + 1} ${en ? "of" : "von"} ${b.stufen.length}</span><button type="button" class="knopf haupt" data-a="stufeVor" ${i < b.stufen.length - 1 ? "" : "disabled"}>${en ? "Next step" : "Nächster Schritt"}</button></div>`;
}

function beispiel(b, en) {
  return `<div class="b-beispiel schmal block"><h3>${esc(b.titel)}</h3><p class="gegeben">${inline(b.sv)}</p>
    <ol class="weg">${b.schritte.map(([t, f], i) => `<li${i ? " hidden" : ""}><p>${inline(t)}</p>${f ? `<div>${tex(f)}</div>` : ""}</li>`).join("")}</ol>
    ${b.buchung ? `<div data-nach hidden>${buchung(b.buchung)}</div>` : ""}
    ${b.schritte.length > 1 ? `<div class="knopfreihe"><button type="button" class="knopf haupt" data-a="schritt">${en ? "Next step" : "Nächster Schritt"}</button><button type="button" class="knopf text" data-a="alleSchritte">${en ? "Show all" : "Alle zeigen"}</button></div>` : ""}</div>`;
}

const deckel = (en) => `<button type="button" class="deckel" data-a="aufdecken"><span>${en ? "Say the answer out loud first." : "Sag die Antwort erst laut."}</span><b>${en ? "Reveal" : "Aufdecken"}</b></button>`;

/** @param b Block, @param en Kapitel auf Englisch */
export function block(b, en, pfad) {
  if (b.p) return `<p class="schmal">${inline(b.p)}</p>`;
  if (b.liste) return `<ul class="b-liste schmal">${b.liste.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
  if (b.begriffe) return `<dl class="b-glossar block">${b.begriffe.map(([d, e, t]) => `<div><dt>${esc(d)}${e && e.toLowerCase() !== d.toLowerCase() ? `<span lang="${en ? "de" : "en"}">${esc(e)}</span>` : ""}</dt><dd>${inline(t)}</dd></div>`).join("")}</dl>`;
  if (b.tab) return tabelle(b.tab);
  if (b.schema) return `<ol class="b-ablauf schmal block">${b.schema.map(([t, x]) => `<li><div><b>${inline(t)}</b><span>${inline(x)}</span></div></li>`).join("")}</ol>`;
  if (b.merke) return `<p class="b-merk block">${inline(b.merke)}</p>`;
  if (b.formel) return `<div class="b-formel schmal block"><div class="tex">${tex(b.formel)}</div>${b.text ? `<p>${inline(b.text)}</p>` : ""}</div>`;
  if (b.beispiel) return beispiel(b.beispiel, en);
  if (b.buchung) return buchung(b.buchung);
  if (b.konto) return konto(b.konto.titel, en ? "Debit" : "Soll", en ? "Credit" : "Haben", b.konto.soll, b.konto.haben);
  if (b.bilanz) return konto(b.bilanz.titel, en ? "Assets" : "Aktiva", en ? "Liabilities" : "Passiva", b.bilanz.aktiv, b.bilanz.passiv);
  if (b.matrix) return `<div class="b-matrix block"><div class="mx"><span></span>${b.matrix.x.map((x) => `<b>${esc(x)}</b>`).join("")}</div>${b.matrix.y.map((y, i) => `<div class="mz"><b>${esc(y)}</b>${[0, 1].map((j) => { const [t, x] = b.matrix.felder[i * 2 + j]; return `<div class="f${i * 2 + j}"><strong>${esc(t)}</strong>${inline(x)}</div>`; }).join("")}</div>`).join("")}</div>`;
  if (b.stufen) return `<table class="b-stufen block"><tbody>${b.stufen.map(([o, n, w, z], i) => `<tr${o === "=" ? ' class="zw"' : ""}><td class="op">${o}</td><th scope="row">${inline(n)}${z ? `<small>${inline(z)}</small>` : ""}</th><td class="z">${i === b.stufen.length - 1 ? `<span class="abschluss">${w}</span>` : w}</td></tr>`).join("")}</tbody></table>`;
  if (b.schritte) return `<figure class="b-schritte block" data-stufen="${pfad}" data-i="0"><h3>${esc(b.schritte.titel)}</h3><div class="stufen-bild">${stufenBild(b.schritte, 0, en)}</div></figure>`;
  if (b.code) return `<pre class="b-code schmal block" tabindex="0"><code>${esc(b.code).replace(/\b(SELECT|DISTINCT|FROM|JOIN|INNER|LEFT|ON|WHERE|AND|OR|GROUP BY|HAVING|ORDER BY|DESC|ASC|AS|IS NULL|IS NOT NULL|INSERT INTO|VALUES|UPDATE|SET|DELETE|CREATE TABLE|PRIMARY KEY|REFERENCES|FOREIGN KEY|COUNT|SUM|AVG|MIN|MAX|LIKE|BETWEEN|IN)\b/g, "<b>$1</b>")}</code></pre>${b.text ? `<p class="schmal">${inline(b.text)}</p>` : ""}`;
  if (b.frage) return `<div class="b-frage schmal block"><p class="frage">${inline(b.frage)}</p><div class="deck"><p class="antwort">${inline(b.antwort)}</p>${deckel(en)}</div></div>`;
  if (b.stand) return `<p class="b-stand"><b>${/study/.test(b.stand) ? "" : en ? "As of " : "Stand "}${esc(b.stand.replace(/^(from|seit) /, ""))}</b>${inline(b.text)}</p>`;
  if (b.grafik) return grafikBlock(b.grafik);
  throw new Error("Unbekannter Baustein: " + Object.keys(b));
}

/** Zeitabhängige Werte stehen am Rand neben dem Baustein davor */
export function abschnitt(a, i, en) {
  const teile = [];
  a.b.forEach((b, j) => {
    const h = block(b, en, `${i}.${j}`);
    if (b.stand && teile.length) teile.push(`<div class="mit-rand block"><div>${teile.pop()}</div>${h}</div>`);
    else teile.push(h);
  });
  return `<section><h2 id="a${i}">${inline(a.h)}</h2>${teile.join("")}</section>`;
}

/** Zählfeld: j richtig, n falsch, > jetzt, . offen */
export const zaehl = (s, label = "", n = s.length) => `<div class="zaehl" style="--n:${n}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${[...s].map((c) => `<i class="${{ j: "ja", n: "nein", ">": "jetzt" }[c] || ""}"></i>`).join("")}</div>`;

/** Eine Lernfrage mit Deckblatt und Selbsteinschätzung */
export const karte = (f, a, en) => `<div class="b-frage"><p class="frage">${inline(f)}</p><div class="deck"><p class="antwort">${inline(a)}</p><div class="selbst"><button type="button" class="knopf" data-a="karte" data-v="0">${en ? "Not yet" : "Noch nicht"}</button><button type="button" class="knopf haupt" data-a="karte" data-v="1">${en ? "I knew it" : "Wusste ich"}</button></div>${deckel(en)}</div></div>`;
export { sym, frageId };
