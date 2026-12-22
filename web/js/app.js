// Oberfläche: Hash-Routing, render() baut die Seite neu, Aktionen über data-a / data-v.
// Innerhalb eines Kapitels ändern Aktionen nur den betroffenen Baustein, damit die Leseposition bleibt.
import { MODULE, MODUL, THEMA, TYPEN, TYP_IDS, ALLE_THEMEN } from "./module.js";
import { LESEN, LEITFRAGEN } from "./inhalte/lesen.js";
import { KAPITEL } from "./theorie/index.js";
import { erzeuge, GEN_VERSION } from "./aufgabe.js";
import { bewerte, anzeige } from "./pruefen.js";
import { neuerSeed, rng } from "./zufall.js";
import { esc, zahl } from "./format.js";
import { phiTabelle } from "./rechnen/statistik.js";
import * as SP from "./speicher.js";
import { tex, inline, abschnitt, zaehl, karte, stufenBild } from "./bausteine.js";
import { figur, sym, grafikNeu } from "./grafiken.js";
import { themenVon, frageIds, FRAGE, fertig, modulStand, minuten, naechstes, LP } from "./fortschritt.js";
import { suche, BEGRIFFE } from "./nachschlagen.js";

const app = document.getElementById("app");
const STUDIENSTART = new Date(2027, 3, 1);
const RUNDE = 10;

/** Laufende Übung und laufende Fragenrunde (nur im Speicher) */
let sitzung = null;
let runde = null;

// ---------------------------------------------------------------- Hilfen
/** Texte der Rechenthemen: HTML erlaubt, $…$ als Formel */
const textMitFormeln = (t) => t.split(/(\$[^$]+\$)/).map((teil) => (teil.length > 2 && teil.startsWith("$") ? tex(teil.slice(1, -1), false) : teil)).join("").replace(/\n/g, "<br>");
const themaVon = (typ) => ALLE_THEMEN.find((t) => t.typ === typ);
const mz = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
const offen = () => ({ fehler: SP.stat.fehler.length, faellig: SP.faelligeKarten().filter((id) => FRAGE[id]) });
const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Kopfleiste. zurueck = [Ziel, Text] oder null (dann Name der App) */
function kopf({ zurueck = null, aktiv = "", nav = true, rechts = "" } = {}) {
  const links = zurueck ? `<a class="kopf-zurueck" href="${zurueck[0]}">${sym("links")}<span>${zurueck[1]}</span></a>` : `<a class="kopf-marke" href="#/">Bundesbank-Trainer</a>`;
  return `<header class="kopf">${links}${nav ? navLeiste(aktiv) : ""}${rechts}</header>`;
}
function navLeiste(aktiv) {
  const o = offen(), n = o.fehler + o.faellig.length;
  const p = [["#/", "start", "Start"], ["#/nachschlagen", "suche", "Nachschlagen"], ["#/wiederholen", "wieder", "Wiederholen"], ["#/einstellungen", "mehr", "Mehr"]];
  return `<nav class="nav" aria-label="Hauptnavigation">${p.map(([h, i, t]) => `<a href="${h}" ${aktiv === i ? 'aria-current="page"' : ""}>${sym(i)}<span>${t}</span>${i === "wieder" && n ? `<b aria-label="${n} offen">${n > 99 ? "99+" : n}</b>` : ""}</a>`).join("")}</nav>`;
}

// ---------------------------------------------------------------- Startseite
function startSeite() {
  const h = SP.heuteStat(), ziel = SP.stat.einst.ziel, heute = h.n + h.k, rest = ziel - heute, serie = SP.serie();
  const tage = Math.ceil((STUDIENSTART - new Date()) / 86400000), o = offen(), neu = !Object.keys(SP.stat.tage).length;
  const falsch = [...h.f].filter((c) => c === "n").length;
  const titel = rest <= 0 ? "Tagesziel geschafft" : heute ? `Noch ${mz(rest, "Aufgabe", "Aufgaben")} für heute` : `${ziel} Aufgaben für heute`;
  const text = heute
    ? `<b>${heute} von ${ziel} erledigt,</b> ${falsch ? `davon ${falsch} noch nicht gewusst.` : "alle richtig."} ${serie > 1 ? `Du lernst den ${serie}. Tag in Folge.` : ""}`
    : neu ? "Lies ein Kapitel und beantworte die Fragen am Ende, oder rechne gleich los. Beides zählt." : serie ? `${mz(serie, "Tag", "Tage")} in Folge gelernt. Heute zählt jede Aufgabe und jede Theoriefrage.` : "Eine kurze Runde reicht, um wieder reinzukommen.";
  const lauf = sitzung && sitzung.pos < sitzung.liste.length ? `<button class="knopf haupt" data-a="fortsetzen">Runde fortsetzen, Aufgabe ${sitzung.pos + 1} von ${sitzung.liste.length}</button>` : "";
  const wdh = o.faellig.length ? `<a class="knopf${lauf ? "" : " haupt"}" href="#/k/faellig">${mz(o.faellig.length, "Frage", "Fragen")} auffrischen</a>` : "";
  return kopf({ aktiv: "start", rechts: tage > 0 ? `<span class="kopf-stand">${mz(tage, "Tag", "Tage")} bis Studienstart</span>` : "" }) + `<main>
  <div class="start-kopf">
    <section class="heute">
      <h1>${titel}</h1>
      ${zaehl(h.f.slice(-Math.max(ziel, 30)).padEnd(ziel, "."), `Heute ${heute} von ${ziel} erledigt`, Math.min(ziel, 15))}
      <p>${text}</p>
      <div class="knopfreihe">${lauf}${wdh}<button class="knopf${wdh || lauf ? "" : " haupt"}" data-a="mix">Gemischt rechnen</button>${o.fehler ? `<button class="knopf" data-a="fehlerUeben">${mz(o.fehler, "Fehler", "Fehler")} wiederholen</button>` : ""}</div>
    </section>
    ${weiterFeld()}
  </div>
  <section class="module">
    <h2>Fünf Klausuren, ${LP} Leistungspunkte</h2>
    <p>Je größer die Fläche, desto mehr zählt das Modul. Jedes fertige Thema druckt ein Stück der Figur.</p>
    <div class="saeule">${MODULE.map((m) => { const s = modulStand(m.id); return `<a class="${m.farbe}" style="--lp:${m.lp}" href="#/m/${m.id}"><b>${m.kurz.replace("Rechtsordnung", "Rechts&shy;ordnung")}</b><span>${s.fertig} von ${s.gesamt} Themen</span>${figur(m.farbe, s.stand)}</a>`; }).join("")}</div>
  </section>
  <p class="fussnote">Privates Lernprojekt, nicht von der Deutschen Bundesbank. Alle Texte sind selbst geschrieben, alle Rechenaufgaben werden mit Zufallszahlen erzeugt.</p>
</main>`;
}

function weiterFeld() {
  const n = naechstes();
  if (!n) return `<section class="weiter g3"><div><h2>Alle Themen sind gedruckt</h2><p>Jetzt hält Wiederholen das Wissen frisch.</p></div>${figur("g3", modulStand("G3").stand)}<a class="knopf haupt" href="#/k/G3">Fragen mischen</a></section>`;
  const t = THEMA[n.id], m = MODUL[t.modul], k = KAPITEL[n.id];
  const ab = n.a > 0 && k?.abschnitte[n.a];
  return `<section class="weiter ${m.farbe}"><div><h2>${esc(t.titel)}</h2><p>${ab ? `Weiter bei „${inline(ab.h)}“.` : inline(k ? k.leitfrage : LEITFRAGEN[n.id])}</p></div>
    ${figur(m.farbe, modulStand(m.id, { jetzt: n.id }).stand)}<a class="knopf haupt" href="#/l/${n.id}${ab ? `/a${n.a}` : ""}">${ab ? "Weiterlesen" : `Lesen, ${minuten(n.id)}&nbsp;Minuten`}</a></section>`;
}

// ---------------------------------------------------------------- Modulseite
function modulSeite(id) {
  const m = MODUL[id];
  if (!m) return startSeite();
  const s = modulStand(id), theorie = themenVon(id).filter((t) => !t.typ);
  return kopf({ zurueck: ["#/", "Alle Module"] }) + `<main>
  <div class="bogen modul-kopf"><div class="bogen-innen">
    <div><h1>${m.kurz}</h1><p class="unter">${m.name}. Klausur ${m.id}: ${m.klausur}&nbsp;Minuten, ${m.lp}&nbsp;Leistungs&shy;punkte.</p></div>
    <p class="stand"><b>${s.fertig} von ${s.gesamt} Themen fertig</b><a href="#/k/${id}">${Math.min(RUNDE, theorie.length * 5)} Fragen gemischt</a></p>
    ${figur(m.farbe, s.stand, `${s.fertig} von ${s.gesamt} Themen fertig`)}
  </div></div>
  <div class="modul-inhalt">${m.teile.map((t) => `<section class="teil"><h2>${t.name.replace("Finanzmathematik", "Finanzmathe&shy;matik").replace("Wissenschaftliches", "Wissenschaft&shy;liches")}</h2><div class="t-liste"><div class="zeile titelzeile" aria-hidden="true"><span>Lesen</span><span>Üben</span></div>${t.themen.map(themaZeile).join("")}</div></section>`).join("")}</div>
</main>`;
}
function themaZeile(t) {
  const links = `<a class="lesen" href="#/l/${t.id}"><b>${esc(t.titel)}</b><span>${SP.stat.gelesen[t.id] ? "gelesen" : `${minuten(t.id)} Minuten`}</span></a>`;
  let rechts;
  if (t.typ) {
    const q = SP.quote(t.typ), v = SP.stat.typen[t.typ]?.verlauf || "";
    rechts = `<a class="ueben" href="#/u/${t.typ}" aria-label="${esc(t.titel)} üben${q.anzahl ? `, ${q.richtig} der letzten ${q.anzahl} richtig` : ""}"><span>${q.anzahl ? `${q.richtig} von ${q.anzahl} richtig` : "Rechnen"}</span>${q.anzahl ? zaehl(v.replace(/1/g, "j").replace(/0/g, "n").padEnd(10, ".")) : ""}</a>`;
  } else {
    const ids = frageIds(t.id), s = SP.kartenStand(ids);
    rechts = `<a class="ueben" href="#/k/${t.id}" aria-label="${esc(t.titel)}: Fragen${s.gesehen ? `, ${s.sicher} von ${s.gesamt} gewusst` : ""}"><span>${s.gesehen ? `${s.sicher} von ${s.gesamt} gewusst` : `${s.gesamt} Fragen`}</span>${s.gesehen ? zaehl(ids.map((i) => (SP.stat.karten[i] ? (SP.stat.karten[i].ok ? "j" : "n") : ".")).join("")) : ""}</a>`;
  }
  return `<div class="zeile">${links}${rechts}</div>`;
}

// ---------------------------------------------------------------- Kapitel lesen
function leseSeite(id) {
  const t = THEMA[id];
  if (!t) return startSeite();
  const m = MODUL[t.modul], k = KAPITEL[id], en = k?.sprache === "en", l = themenVon(t.modul), i = l.findIndex((x) => x.id === id);
  const teile = k ? theorieTeile(k, en) : formelTeile(id);
  if (!fertig(id)) SP.zuletzt(id, 0);
  if (k) rundeStarten("kapitel", id);
  return kopf({ zurueck: [`#/m/${m.id}`, m.kurz], rechts: '<i class="kopf-lesen" aria-hidden="true"></i>' }) + `<main>
  <div class="bogen kapitel-kopf"><div class="bogen-innen">
    <h1${en ? ' lang="en"' : ""}>${esc(t.titel)}</h1>
    <p class="leitfrage"${en ? ' lang="en"' : ""}>${inline(k ? k.leitfrage : LEITFRAGEN[id])}</p>
    <p class="stand"${en ? ' lang="en"' : ""}>${en ? `Topic ${i + 1} of ${l.length}<br>about ${minuten(id)}&nbsp;minutes` : `Thema ${i + 1} von ${l.length}<br>etwa ${minuten(id)}&nbsp;Minuten`}</p>
    ${figur(m.farbe, modulStand(m.id, { jetzt: id }).stand)}
  </div></div>
  <div class="buch">
    <nav class="buch-nav" aria-label="In diesem Kapitel">${teile.map(([h], j) => `<a href="#/l/${id}/a${j}">${h}</a>`).join("")}${k ? `<a href="#/l/${id}/abfrage">${en ? "Questions" : "Fragen"}</a>` : ""}</nav>
    <article class="kapitel" data-kapitel="${id}"${en ? ' lang="en"' : ""}>
      <p class="kernaussage">${k ? inline(k.kern) : textMitFormeln(LESEN[id].kern)}</p>
      ${teile.map(([, h]) => h).join("")}
      ${k?.quelle === "standard" ? `<p class="herkunft schmal">${en ? "This topic is standard textbook material; the module catalogue does not name it explicitly." : "Der Modulkatalog nennt dieses Thema nicht ausdrücklich. Es gehört aber zum Standardstoff solcher Grundlagenklausuren."}</p>` : ""}
    </article>
  </div>
  ${k ? `<section class="abfrage" id="abfrage"${en ? ' lang="en"' : ""}><div class="abfrage-innen" data-runde>${rundeHtml()}</div></section>`
    : `<section class="abfrage"><div class="abfrage-innen"><h2>Jetzt selbst rechnen</h2><p class="abfrage-text">Zehn Aufgaben mit immer neuen Zahlen. Ab sieben richtigen ist das Thema fertig.</p><a class="knopf haupt" href="#/u/${t.typ}">Zehn Aufgaben starten</a><div class="fertig-bild">${figur(m.farbe, modulStand(m.id, { jetzt: id }).stand)}</div></div></section>`}
  <nav class="kapitel-weiter" aria-label="${en ? "More chapters" : "Weitere Kapitel"}"${en ? ' lang="en"' : ""}>${l[i + 1] ? `<a href="#/l/${l[i + 1].id}">${en ? "Next chapter" : "Nächstes Kapitel"}: ${esc(l[i + 1].titel)}</a>` : `<a href="#/m/${m.id}">${en ? "Last chapter. Back to the overview" : "Letztes Kapitel. Zurück zur Übersicht"}</a>`}${i ? `<a href="#/l/${l[i - 1].id}">${en ? "Previous chapter" : "Voriges Kapitel"}: ${esc(l[i - 1].titel)}</a>` : ""}</nav>
</main>`;
}
/** [Überschrift, HTML] je Abschnitt */
function theorieTeile(k, en) {
  const l = k.abschnitte.map((a, i) => [inline(a.h), abschnitt(a, i, en)]);
  const h = en ? "Common mistakes" : "Typische Fehler";
  return [...l, [h, `<section><h2 id="a${l.length}">${h}</h2><ul class="b-fallen schmal">${k.fallen.map((f) => `<li>${inline(f)}</li>`).join("")}</ul></section>`]];
}
function formelTeile(id) {
  const l = LESEN[id], bsp = erzeuge(THEMA[id].typ, ...(l.beispiel || [7, 1]));
  const s = [
    ["Ein Beispiel", `<div data-beispiel="${THEMA[id].typ}">${beispielHtml(bsp)}</div>`],
    ["Die Formeln", `<div class="formel-liste">${l.formeln.map((f) => `<div class="b-formel schmal block"><div class="tex">${tex(f.tex)}</div><p>${textMitFormeln(f.text)}</p></div>`).join("")}</div>`],
    ["So gehst du vor", `<ol class="b-ablauf schmal block">${l.vorgehen.map((x) => `<li><div>${textMitFormeln(x)}</div></li>`).join("")}</ol>`],
    ["Daran erkennst du den Aufgabentyp", l.signal?.length ? `<ul class="b-liste schmal">${l.signal.map((x) => `<li>${inlineHtml(x)}</li>`).join("")}</ul>` : ""],
    ["Typische Fehler", `<ul class="b-fallen schmal">${l.fallen.map((x) => `<li>${inlineHtml(x)}</li>`).join("")}</ul>`],
    ["Begriffe auf Englisch", l.begriffe?.length ? `<dl class="b-woerter schmal block">${l.begriffe.map(([d, e]) => `<div><dt>${d}</dt><dd lang="en">${e}</dd></div>`).join("")}</dl>` : ""],
  ].filter(([, h]) => h);
  return s.map(([h, x], i) => [h, `<section><h2 id="a${i}">${h}</h2>${x}</section>`]);
}
const inlineHtml = (x) => textMitFormeln(x).replace(/→/g, () => inline("→"));
function beispielHtml(a) {
  return `<div class="b-beispiel schmal block"><div class="aufgabe">${aufgabeText(a)}</div>
    <ol class="weg">${schritte(a, true)}</ol>
    <div data-nach hidden>${a.plan ? tilgungsTabelle(a.plan) : ""}${ergebnisListe(a)}</div>
    <div class="knopfreihe"><button type="button" class="knopf haupt" data-a="schritt">Nächster Schritt</button><button type="button" class="knopf text" data-a="alleSchritte">Alle zeigen</button></div>
    <button type="button" class="knopf" data-a="neuesBeispiel" data-nach hidden>Mit anderen Zahlen</button></div>`;
}

// ---------------------------------------------------------------- Theoriefragen
/** art: kapitel (am Ende des Kapitels), thema, modul, faellig */
function rundeStarten(art, id) {
  let ids;
  if (art === "faellig") ids = offen().faellig.slice(0, 20);
  else if (art === "modul") { const r = rng(neuerSeed()), alle = themenVon(id).flatMap((t) => frageIds(t.id)); ids = alle.map((x) => [SP.stat.karten[x]?.ok ? 1 + r.next() : r.next(), x]).sort((a, b) => a[0] - b[0]).slice(0, RUNDE).map(([, x]) => x); }
  else ids = frageIds(id);
  runde = { art, id, ids, pos: 0, erg: [], vorher: art === "kapitel" || art === "thema" ? fertig(id) : null };
}
function rundeHtml() {
  const r = runde, n = r.ids.length, einKap = r.art === "kapitel" || r.art === "thema", thema = einKap ? THEMA[r.id] : null, en = thema && KAPITEL[r.id].sprache === "en";
  const zf = zaehl(r.erg.map((x) => (x ? "j" : "n")).join("") + (r.pos < n ? ">" : "") + ".".repeat(Math.max(0, n - r.pos - 1)), `${r.pos} von ${n} beantwortet`);
  const m = MODUL[thema?.modul || (r.pos < n ? THEMA[FRAGE[r.ids[r.pos]].thema].modul : THEMA[FRAGE[r.ids[n - 1]].thema].modul)];
  if (r.pos < n) {
    const f = FRAGE[r.ids[r.pos]];
    const bild = figur(m.farbe, modulStand(m.id, { jetzt: f.thema }).stand);
    return `${einKap ? `<h2>${en ? `${n} questions to finish the chapter` : `${n} Fragen, dann ist das Kapitel fertig`}</h2>` : `<h2 class="frage-ort">${esc(THEMA[f.thema].titel)}</h2>`}${zf}${karte(f.frage, f.antwort, f.en)}<div class="fertig-bild">${bild}</div>`;
  }
  const g = r.erg.filter(Boolean).length, jetztFertig = einKap && fertig(r.id), frisch = jetztFertig && !r.vorher;
  const kopfzeile = en ? `You knew ${g} of ${n}` : `${g} von ${n} gewusst`;
  const satz = en ? (jetztFertig ? "This chapter is finished. The questions come back after 1, 3, 7, 14 and 30 days." : "Read the parts you missed again. The open questions come back tomorrow.")
    : jetztFertig ? "Das Kapitel ist fertig. Die Fragen kommen nach 1, 3, 7, 14 und 30 Tagen wieder." : g === n ? "Alles gewusst. Die Fragen kommen in wachsenden Abständen wieder." : "Was du nicht wusstest, kommt morgen wieder. Lies die Stellen vorher noch einmal nach.";
  const l = thema ? themenVon(thema.modul) : [], nach = thema && l[l.findIndex((x) => x.id === r.id) + 1];
  const falsch = [...new Set(r.ids.filter((_, i) => !r.erg[i]).map((x) => FRAGE[x].thema))].slice(0, 4);
  return `<h2>${kopfzeile}</h2>${zf}<p class="abfrage-text">${satz}</p>
    ${!einKap && falsch.length ? `<ul class="nachlesen">${falsch.map((x) => `<li><a href="#/l/${x}">${esc(THEMA[x].titel)} nachlesen</a></li>`).join("")}</ul>` : ""}
    <div class="knopfreihe">${r.art === "thema" && g < n ? `<a class="knopf haupt" href="#/l/${r.id}">Kapitel lesen</a>` : nach && r.art !== "kapitel" ? `<a class="knopf haupt" href="#/l/${nach.id}">Weiter: ${esc(nach.titel)}</a>` : ""}<button type="button" class="knopf" data-a="rundeNochmal">${en ? "Ask me again" : r.art === "modul" ? "Neue Fragen mischen" : "Noch einmal fragen"}</button></div>
    <div class="fertig-bild">${figur(m.farbe, modulStand(m.id, { frisch: frisch ? r.id : null }).stand)}</div>`;
}
function kartenSeite(arg) {
  if (!runde || runde.schluessel !== arg) {
    if (arg === "faellig") rundeStarten("faellig");
    else if (MODUL[arg]) rundeStarten("modul", arg);
    else if (KAPITEL[arg]) rundeStarten("thema", arg);
    else return startSeite();
    runde.schluessel = arg;
  }
  if (!runde.ids.length) return wiederholenSeite();
  const m = arg === "faellig" ? null : MODUL[arg] || MODUL[THEMA[arg].modul];
  const zurueck = arg === "faellig" ? ["#/wiederholen", "Wiederholen"] : [`#/m/${m.id}`, m.kurz];
  return kopf({ zurueck, nav: false, rechts: KAPITEL[arg] ? `<a class="kopf-stand link" href="#/l/${arg}">Kapitel lesen</a>` : "" }) + `<main class="karten-seite"><section class="abfrage"><div class="abfrage-innen" data-runde>${rundeHtml()}</div></section></main>`;
}

// ---------------------------------------------------------------- Aufgabe anzeigen
function aufgabeText(a) {
  const z = a.text.split("\n"), i = z.length > 1 ? z.findIndex((x, j) => j && /\?/.test(x)) : -1;
  const vor = i > 0 ? z.slice(0, i) : z, frage = i > 0 ? z.slice(i) : [];
  const tab = a.tabelle ? `<div class="tabelle-rahmen"><table class="daten"><thead><tr>${a.tabelle.kopf.map((k) => `<th scope="col">${k}</th>`).join("")}</tr></thead><tbody>${a.tabelle.zeilen.map((r) => `<tr>${r.map((c, j) => (j === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  return `<p>${textMitFormeln(esc(vor.join("\n")))}</p>${tab}${frage.length ? `<p class="gesucht">${textMitFormeln(esc(frage[0]))}</p>${frage[1] ? `<p class="zusatz">${textMitFormeln(esc(frage.slice(1).join("\n")))}</p>` : ""}` : ""}`;
}
const schritte = (a, zu) => a.loesung.map((s, i) => `<li${zu && i ? " hidden" : ""}>${s.t ? `<p>${s.t}</p>` : ""}${s.f ? `<div>${s.f.split("\\qquad").map((f) => tex(f)).join("")}</div>` : ""}</li>`).join("");
function tilgungsTabelle(plan) {
  return `<details class="zwischen"><summary>Vollständiger Tilgungsplan</summary><div class="tabelle-rahmen"><table class="daten">
    <thead><tr><th>Jahr</th><th>Schuld Anfang</th><th>Zinsen</th><th>Tilgung</th><th>Rate</th><th>Schuld Ende</th></tr></thead>
    <tbody>${plan.map((z) => `<tr><th>${z.jahr}</th><td>${zahl(z.anfang)}</td><td>${zahl(z.zins)}</td><td>${zahl(z.tilgung)}</td><td>${zahl(z.rate)}</td><td>${zahl(z.ende)}</td></tr>`).join("")}</tbody>
  </table></div></details>`;
}
const ergebnisListe = (a) => `<dl class="ergebnis">${a.gefragt.map((f) => `<div><dt>${f.label}</dt><dd><span class="abschluss">${anzeige(f)}</span></dd></div>`).join("")}</dl>`;

function eingabeFeld(f, x, geprueft) {
  const wert = x.eingaben[f.key] || "";
  if (geprueft) return befund(f, wert, geprueft.find((g) => g.key === f.key));
  if (f.art === "wahl") return `<div class="feld"><span class="name">${f.label}</span><div class="wahl-leiste" role="radiogroup" aria-label="${esc(f.label)}">${f.optionen.map((o) => `<button type="button" role="radio" aria-checked="${wert === o.v}" data-a="wahl" data-v="${f.key}|${o.v}">${o.t}</button>`).join("")}</div></div>`;
  const einheit = { euro: "€", prozent: "%", wkt: "" }[f.art] ?? (f.einheit || "");
  return `<label class="feld"><span class="name">${f.label}</span><span class="eingabe${einheit.length > 2 ? " lang" : ""}"><input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" data-feld="${f.key}" value="${esc(wert)}" ${f.art === "wkt" ? 'placeholder="z. B. 0,1234"' : ""}>${einheit ? `<i>${einheit}</i>` : ""}</span></label>`;
}
/** Geprüftes Feld: richtig mit Doppelstrich, falsch einmal durchgestrichen und berichtigt */
function befund(f, wert, e) {
  const soll = `<span class="abschluss">${anzeige(f)}</span>`, eing = f.art === "wahl" ? f.optionen.find((o) => o.v === wert)?.t || "" : esc(wert);
  let h;
  if (e.status === "exakt" || e.status === "richtig") h = `<div class="befund ja"><span class="urteil-wort">${sym("haken")}${e.status === "exakt" ? "richtig" : "richtig, nur gerundet"}</span>${soll}</div>`;
  else if (e.status === "leer") h = `<div class="befund"><span class="urteil-wort">Lösung</span>${soll}</div>`;
  else h = `<div class="befund nein"><span class="urteil-wort">${sym("kreuz")}${e.status === "unlesbar" ? "nicht lesbar" : "deine Eingabe"}</span><s>${eing}</s><span class="soll"><small>Lösung</small>${soll}</span></div>`;
  return `<div class="feld"><span class="name">${f.label}</span>${h}</div>`;
}

// ---------------------------------------------------------------- Üben
function neueSitzung(art, typ) {
  let liste;
  if (art === "typ") liste = Array.from({ length: RUNDE }, () => ({ typ, seed: neuerSeed(), stufe: SP.stufeVon(typ) }));
  else if (art === "fehler") liste = SP.stat.fehler.slice(0, RUNDE).map((f) => ({ typ: f.typ, seed: f.seed, stufe: f.stufe }));
  else liste = mischung();
  sitzung = { art, typ, liste, pos: 0, ergebnisse: [], zeilen: [], x: null, vorher: typ ? { fertig: fertig(themaVon(typ).id), verlauf: SP.stat.typen[typ]?.verlauf || "" } : null };
  ladeAufgabe();
}

/** Gemischte Runde: neue und schwache Themen häufiger, kein Typ zweimal hintereinander */
function mischung() {
  const r = rng(neuerSeed());
  const gewicht = (typ) => { const q = SP.quote(typ); return q.anzahl < 3 ? 3 : 1 + 3 * (1 - q.anteil); };
  const liste = [];
  let vorher = null;
  while (liste.length < RUNDE) {
    const kandidaten = TYP_IDS.filter((t) => t !== vorher);
    const summe = kandidaten.reduce((s, t) => s + gewicht(t), 0);
    let z = r.next() * summe, typ = kandidaten[0];
    for (const t of kandidaten) { z -= gewicht(t); if (z <= 0) { typ = t; break; } }
    liste.push({ typ, seed: neuerSeed(), stufe: SP.stufeVon(typ) });
    vorher = typ;
  }
  return liste;
}

function ladeAufgabe() {
  const e = sitzung.liste[sitzung.pos];
  sitzung.x = { ...e, a: erzeuge(e.typ, e.seed, e.stufe), eingaben: {}, ergebnis: null, start: Date.now() };
}

/** Laufende Runde merken, damit Neuladen oder ein geschlossener Tab nichts kostet */
const RUNDE_KEY = "bbt.runde";
function sitzungSichern() {
  try {
    if (!sitzung || sitzung.pos >= sitzung.liste.length) return localStorage.removeItem(RUNDE_KEY);
    const { x, ...s } = sitzung;
    localStorage.setItem(RUNDE_KEY, JSON.stringify({ ...s, gv: GEN_VERSION, t: Date.now(), eingaben: x.eingaben, geprueft: x.ergebnis ? { aufgegeben: !!x.ergebnis.aufgegeben } : null }));
  } catch {}
}
function sitzungLaden() {
  try {
    const { gv, t, eingaben, geprueft, ...s } = JSON.parse(localStorage.getItem(RUNDE_KEY)) || {};
    if (gv !== GEN_VERSION || Date.now() - t > 2 * 86400000 || !(s.pos < s.liste?.length)) return;
    sitzung = s;
    ladeAufgabe();
    sitzung.x.eingaben = eingaben || {};
    if (geprueft) sitzung.x.ergebnis = { ...bewerte(sitzung.x.a, geprueft.aufgegeben ? {} : sitzung.x.eingaben), aufgegeben: geprueft.aufgegeben };
  } catch { sitzung = null; }
}
const uebungsZiel = () => `#/u/${sitzung.art === "typ" ? sitzung.typ : sitzung.art}`;

/** Überschrift nach dem Prüfen: sagt, was stimmt, statt nur „falsch“ */
function urteil(e, a) {
  if (e.aufgegeben) return ["So geht der Weg", "Die Aufgabe steht jetzt in deiner Fehlerliste, mit denselben Zahlen."];
  if (e.richtig) return ["Richtig", ""];
  const falsch = e.haupt.filter((x) => x.status !== "exakt" && x.status !== "richtig");
  const name = a.gefragt.find((f) => f.key === falsch[0].key).label;
  return [e.haupt.length > 1 ? `${e.teil} von ${e.von} stimmen` : "Das stimmt noch nicht", `${e.haupt.length > 1 && falsch.length === 1 ? `Offen ist: ${name}. ` : ""}Vergleiche deinen Weg mit der Lösung. Die Aufgabe steht jetzt in deiner Fehlerliste.`];
}
function uebenSeite() {
  if (!sitzung) return startSeite();
  if (sitzung.pos >= sitzung.liste.length) return auswertungSeite();
  const x = sitzung.x, a = x.a, th = themaVon(x.typ), n = sitzung.liste.length;
  const g = x.ergebnis ? [...x.ergebnis.haupt, ...x.ergebnis.kontrolle] : null, e = sitzung.ergebnisse;
  const zurueck = sitzung.art === "typ" ? [`#/m/${th.modul}`, esc(th.titel)] : sitzung.art === "fehler" ? ["#/wiederholen", "Fehler wiederholen"] : ["#/", "Gemischt rechnen"];
  const zf = zaehl(e.map((r) => (r ? "j" : "n")).join("") + (e.length < n ? (x.ergebnis ? "." : ">") : "") + ".".repeat(Math.max(0, n - e.length - 1)), `Aufgabe ${sitzung.pos + 1} von ${n}`);
  const zw = a.kontrolle.filter((f) => !g || x.eingaben[f.key]);
  const [titel, hinweis] = x.ergebnis ? urteil(x.ergebnis, a) : [];
  return kopf({ zurueck, nav: false, rechts: `<a class="kopf-stand link" href="#/l/${th.id}">Theorie</a>` }) + `<main class="ueben-seite${x.ergebnis ? " geprueft" : ""}">
  <div class="runde">${zf}<div class="runde-text"><span>Aufgabe ${sitzung.pos + 1} von ${n}${sitzung.art === "typ" ? "" : `, ${esc(th.titel)}`}</span>
    ${sitzung.art === "fehler" ? "" : `<div class="stufe" role="radiogroup" aria-label="Schwierigkeit">${["leicht", "mittel", "schwer"].map((s, i) => `<button type="button" role="radio" aria-checked="${x.stufe === i + 1}" data-a="stufe" data-v="${i + 1}">${s}</button>`).join("")}</div>`}</div></div>
  <div class="ueben-blatt">
    <section class="aufgabe">${aufgabeText(a)}</section>
    ${x.ergebnis ? `<div>
      <div role="status"><h2 class="ergebnis-satz" tabindex="-1">${titel}</h2>${hinweis ? `<p class="ergebnis-hinweis">${hinweis}</p>` : ""}</div>
      <div class="antwort-form">${a.gefragt.map((f) => eingabeFeld(f, x, g)).join("")}${zw.length ? `<h3>Zwischenwerte</h3>${zw.map((f) => eingabeFeld(f, x, g)).join("")}` : ""}</div>
      <section class="weg-block"><h2>Lösungsweg</h2><ol class="weg">${schritte(a)}</ol>${a.plan ? tilgungsTabelle(a.plan) : ""}${a.merke ? `<p class="merke">${a.merke}</p>` : ""}</section>
      <div class="fuss-aktion"><button type="button" class="knopf haupt" data-a="weiter">${sitzung.pos + 1 < n ? "Nächste Aufgabe" : "Zur Auswertung"}</button></div>
    </div>` : `<form class="antwort-form" data-form="antwort" novalidate>
      ${a.gefragt.map((f) => eingabeFeld(f, x)).join("")}
      ${zw.length ? `<details class="zwischen" ${x.kontrolleOffen ? "open" : ""} data-a-toggle="kontrolle"><summary>Zwischenwerte mitprüfen</summary><div>${zw.map((f) => eingabeFeld(f, x)).join("")}</div></details>` : ""}
      <div class="fuss-aktion"><button type="button" class="knopf text" data-a="aufgeben">Lösung zeigen</button><button type="submit" class="knopf haupt">Prüfen</button></div>
    </form>`}
  </div>
</main>`;
}

function auswertungSeite() {
  const s = sitzung, n = s.ergebnisse.length, r = s.ergebnisse.filter(Boolean).length, th = s.typ ? themaVon(s.typ) : null, m = th ? MODUL[th.modul] : MODUL.G1;
  const h = SP.heuteStat(), ziel = SP.stat.einst.ziel, frisch = th && fertig(th.id) && !s.vorher.fertig, st = modulStand(m.id, { frisch: frisch ? th.id : null, jetzt: th?.id });
  const satz = frisch ? `${esc(th.titel)} ist fertig. Ein neues Stück deiner Figur ist gedruckt.` : r === n ? "Kein einziger Fehler in dieser Runde." : r >= n * 0.7 ? "Das sitzt fast. Die Fehler warten mit denselben Zahlen auf dich." : "Lies die Theorie noch einmal nach und rechne dann die Fehler neu.";
  const neueFehler = n - r;
  return kopf({ zurueck: ["#/", "Start"], nav: false, rechts: `<span class="kopf-stand">${th ? esc(th.titel) : s.art === "fehler" ? "Fehler" : "Gemischt"}</span>` }) + `<main>
  <div class="bogen aus-kopf"><div class="bogen-innen"><div><h1>${r} von ${n} richtig</h1><p class="unter">${satz}</p></div>${zaehl(s.ergebnisse.map((x) => (x ? "j" : "n")).join(""), `${r} richtig, ${n - r} falsch`)}${figur(m.farbe, st.stand)}</div></div>
  <div class="aus-inhalt">
    <section><h2>Deine Ergebnisse</h2><table class="aufstellung"><thead><tr><th scope="col">Gesucht</th><th scope="col">Ergebnis</th></tr></thead><tbody>${s.zeilen.map((z) => `<tr><td>${z.name}</td><td>${z.falsch ? `<s>${z.falsch}</s>` : ""}<b>${z.soll}</b></td></tr>`).join("")}</tbody><tfoot><tr><th>Richtig</th><td><span>${r} von ${n}</span></td></tr></tfoot></table></section>
    <section><h2>Was sich geändert hat</h2><ul class="wirkung">
      ${th ? (() => { const q = SP.quote(s.typ); return `<li><h3>${esc(th.titel)}</h3>${zaehl(SP.stat.typen[s.typ].verlauf.replace(/1/g, "j").replace(/0/g, "n").padEnd(10, "."))}<p>${q.richtig} der letzten ${q.anzahl} richtig.${s.vorher.verlauf ? ` Vor der Runde waren es ${[...s.vorher.verlauf].filter((c) => c === "1").length} von ${s.vorher.verlauf.length}.` : ""}</p></li>`; })() : ""}
      <li><h3>${h.n + h.k >= ziel ? "Tagesziel erreicht" : "Tagesziel"}</h3>${zaehl(h.f.slice(-30).padEnd(ziel, "."), "", Math.min(ziel, 15))}<p>${h.n + h.k} erledigt, ${ziel} sind geplant.</p></li>
      <li><h3>Fehlerliste</h3><p>${s.art === "fehler" ? `${mz(r, "Fehler ist", "Fehler sind")} erledigt, ${mz(SP.stat.fehler.length, "Aufgabe bleibt", "Aufgaben bleiben")} offen.` : neueFehler ? `${mz(neueFehler, "Aufgabe ist", "Aufgaben sind")} dazugekommen.` : "Nichts dazugekommen."}</p></li></ul>
      <div class="knopfreihe">${SP.stat.fehler.length ? `<button class="knopf haupt" data-a="fehlerUeben">${mz(Math.min(RUNDE, SP.stat.fehler.length), "Fehler", "Fehler")} wiederholen</button>` : ""}<button class="knopf${SP.stat.fehler.length ? "" : " haupt"}" data-a="nochmal">Noch eine Runde</button></div></section>
  </div>
</main>`;
}

// ---------------------------------------------------------------- Wiederholen
function wiederholenSeite() {
  const f = [...SP.stat.fehler].reverse(), o = offen(), kartei = Object.entries(SP.stat.karten).filter(([id]) => FRAGE[id]).map(([, k]) => k.faellig).sort(), karten = kartei.length;
  const naechste = kartei[0];
  return kopf({ aktiv: "wieder" }) + `<main class="einfach">
  <h1>Wiederholen</h1>
  <section class="teil"><h2>Theorie&shy;fragen</h2><div>${o.faellig.length ? `<p>${mz(o.faellig.length, "Frage ist", "Fragen sind")} heute fällig. Was du weißt, kommt in immer größeren Abständen wieder.</p><a class="knopf haupt" href="#/k/faellig">${Math.min(20, o.faellig.length)} Fragen beantworten</a>`
    : `<p>${karten ? `Heute ist nichts fällig. Die nächsten Fragen kommen am ${naechste.split("-").reverse().join(".")}` : "Noch keine Fragen in der Kartei. Beantworte die Fragen am Ende eines Kapitels, dann kommen sie nach 1, 3, 7, 14 und 30 Tagen hierher zurück."}</p>`}</div></section>
  <section class="teil"><h2>Rechen&shy;fehler</h2><div>${f.length ? `<p>Falsch gelöste Aufgaben warten hier mit genau denselben Zahlen. Rechnest du sie richtig, verschwinden sie.</p><button class="knopf haupt" data-a="fehlerUeben">${mz(Math.min(RUNDE, f.length), "Aufgabe", "Aufgaben")} neu rechnen</button>
    <div class="t-liste fehler">${f.map((e) => { const th = themaVon(e.typ); return `<div class="zeile"><a class="lesen" href="#/l/${th.id}"><b>${esc(th.titel)}</b><span>${["leicht", "mittel", "schwer"][e.stufe - 1]}, ${new Date(e.t).toLocaleDateString("de-DE", { day: "numeric", month: "long" })}</span></a><button type="button" class="ueben" data-a="einzelFehler" data-v="${e.typ}|${e.seed}|${e.stufe}"><span>Neu rechnen</span></button></div>`; }).join("")}</div>` : "<p>Keine offenen Rechenfehler.</p>"}</div></section>
</main>`;
}

// ---------------------------------------------------------------- Nachschlagen
function nachschlagenSeite() {
  return kopf({ aktiv: "suche" }) + `<main class="einfach">
  <h1>Nachschlagen</h1>
  <label class="suchfeld"><span class="nur-vorlesen">Suchen</span>${sym("suche")}<input type="search" data-suche placeholder="Prokura, Barwert, Deckungsbeitrag" autocomplete="off" enterkeyhint="search"></label>
  <div data-treffer>${glossar()}</div></main>`;
}
const trefferZeile = (e) => `<a class="treffer ${MODUL[e.modul].farbe}" href="#/l/${e.thema}${e.anker ? "/" + e.anker : ""}"><b>${esc(e.titel)}</b><span>${esc(e.text.length > 170 ? e.text.slice(0, 160).replace(/\s\S*$/, "") + " …" : e.text)}</span><small>${esc(THEMA[e.thema].titel)}</small></a>`;
const glossar = () => `<p class="tafel-link"><a href="#/tabelle">Tabelle der Standardnormalverteilung</a></p><h2>${BEGRIFFE.length} Begriffe von A bis Z</h2><div class="treffer-liste">${BEGRIFFE.map(trefferZeile).join("")}</div>`;
function sucheZeigen(q) {
  const t = suche(q);
  app.querySelector("[data-treffer]").innerHTML = !q.trim() ? glossar() : t.length ? `<p class="treffer-zahl" role="status">${mz(t.length, "Treffer", "Treffer")}</p><div class="treffer-liste">${t.map(trefferZeile).join("")}</div>` : `<p class="treffer-zahl" role="status">Nichts gefunden. Versuch es mit einem kürzeren Wort oder dem englischen Begriff.</p>`;
}

function tabelleSeite() {
  const spalten = Array.from({ length: 10 }, (_, j) => j / 100), zeilen = Array.from({ length: 31 }, (_, i) => i / 10);
  return kopf({ zurueck: ["#/nachschlagen", "Nachschlagen"] }) + `<main class="einfach breit">
  <h1>Φ(z) ablesen</h1>
  <p>Die Zeile ist z bis zur ersten Nachkommastelle, die Spalte die zweite. Bei z = 1,96 steht in Zeile 1,9 und Spalte 6 der Wert 0,9750. Für negative z gilt Φ(−z) = 1 − Φ(z).</p>
  <div class="tabelle-rahmen"><table class="daten phi-tab"><thead><tr><th scope="col">z</th>${spalten.map((s) => `<th scope="col">${Math.round(s * 100)}</th>`).join("")}</tr></thead>
    <tbody>${zeilen.map((z) => `<tr><th scope="row">${zahl(z, 1)}</th>${spalten.map((s) => `<td>${zahl(phiTabelle(z + s), 4)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
</main>`;
}

// ---------------------------------------------------------------- Einstellungen
function einstSeite() {
  const e = SP.stat.einst, tage = Object.values(SP.stat.tage), auf = tage.reduce((s, t) => s + t.n, 0), fr = tage.reduce((s, t) => s + (t.k || 0), 0);
  const leiste = (l, a, wert, name) => `<div class="wahl-leiste" role="radiogroup" aria-label="${name}">${l.map(([v, t]) => `<button type="button" role="radio" aria-checked="${wert === v}" data-a="${a}" data-v="${v}">${t}</button>`).join("")}</div>`;
  return kopf({ aktiv: "mehr" }) + `<main class="einfach">
  <h1>Einstellungen</h1>
  <section class="teil"><h2>Tagesziel</h2><div>${leiste([10, 15, 20, 30].map((z) => [z, String(z)]), "ziel", e.ziel, "Tagesziel")}<p>Rechenaufgaben und Theoriefragen zählen beide.</p></div></section>
  <section class="teil"><h2>Darstellung</h2><div>${leiste([["auto", "Wie das Gerät"], ["hell", "Hell"], ["dunkel", "Dunkel"]], "design", e.design, "Darstellung")}</div></section>
  <section class="teil"><h2>Lernstand</h2><div><p>Bisher ${mz(auf, "Aufgabe", "Aufgaben")} gerechnet und ${mz(fr, "Theoriefrage", "Theoriefragen")} beantwortet. Der Lernstand liegt nur auf diesem Gerät. Speichere ihn ab und zu als Datei, damit überträgst du ihn auch auf ein anderes Gerät.</p>
    <div class="knopfreihe"><button class="knopf" data-a="export">Als Datei speichern</button><label class="knopf">Datei laden<input type="file" accept="application/json,.json" data-a-datei="import" class="nur-vorlesen"></label></div>
    <button class="knopf text warn" data-a="reset">Lernstand löschen</button></div></section>
  <section class="teil"><h2>Über die App</h2><div><p>Privates Lernprojekt fürs Grundstudium Zentralbankwesen, nicht von der Deutschen Bundesbank oder ihrer Hochschule. Die Themen folgen dem öffentlichen Modulkatalog. Alle Texte und Aufgaben sind selbst geschrieben, die Rechenwege werden automatisch gegen Referenzwerte geprüft. Zeitabhängige Werte tragen ein Datum: Schau vor der Klausur nach, ob sie noch stimmen.</p>
    <p>Version <span data-version>…</span></p><button class="knopf" data-a="update">Nach Update suchen</button></div></section>
</main>`;
}

// ---------------------------------------------------------------- Rendern
let gezeigt = "";
function render() {
  const [seite, arg] = location.hash.replace(/^#\/?/, "").split("/");
  const S = { m: () => modulSeite(arg), l: () => leseSeite(arg), u: uebenSeite, k: () => kartenSeite(arg), fehler: wiederholenSeite, wiederholen: wiederholenSeite, nachschlagen: nachschlagenSeite, tabelle: tabelleSeite, einstellungen: einstSeite };
  app.innerHTML = (S[seite] || startSeite)();
  gezeigt = `${seite || ""}/${arg || ""}`;
  const t = seite === "u" && sitzung ? themaVon(sitzung.x?.typ || sitzung.typ) : THEMA[arg], modul = seite === "u" && sitzung && sitzung.pos >= sitzung.liste.length && !sitzung.typ ? "G1" : MODUL[arg]?.id || t?.modul;
  app.className = [["m", "l", "u", "k"].includes(seite) && modul ? MODUL[modul].farbe : seite === "k" ? rundeFarbe() : "", ["u", "k"].includes(seite) ? "ohne-nav" : ""].join(" ").trim();
  document.title = (app.querySelector("h1")?.textContent.replace(/\u00ad/g, "") || "Bundesbank-Trainer") + (seite ? " · Bundesbank-Trainer" : "");
  versionZeigen();
  formelnEinpassen();
  leseStand();
  sitzungSichern();
}
/** Zu breite Formeln etwas verkleinern oder am Rechenzeichen umbrechen, damit sie am Handy ohne Wischen lesbar sind */
function formelnEinpassen(wo = app) {
  const f = [...wo.querySelectorAll(".tex, .weg > li > div")].filter((e) => e.offsetParent);
  f.forEach((e) => { e.style.fontSize = ""; e.classList.remove("umbruch"); });
  f.map((e) => [e, e.clientWidth / e.scrollWidth]).forEach(([e, q]) => { if (q >= 0.995) return; if (q < 0.8) e.classList.add("umbruch"); else e.style.fontSize = `${(q * 0.985).toFixed(3)}em`; });
}
// Formelschriften laden erst bei Bedarf und ändern die Breite
document.fonts.addEventListener?.("loadingdone", () => formelnEinpassen());
let breiteAlt = innerWidth;
addEventListener("resize", () => { if (innerWidth !== breiteAlt) { breiteAlt = innerWidth; formelnEinpassen(); } });
/** Gemischte Fragen tragen die Farbe des Moduls der aktuellen Frage */
const rundeFarbe = () => { const id = runde?.ids[Math.min(runde.pos, runde.ids.length - 1)]; return id ? MODUL[THEMA[FRAGE[id].thema].modul].farbe : ""; };
function rundeNeu() {
  const el = app.querySelector("[data-runde]");
  if (!el) return;
  el.innerHTML = rundeHtml();
  if (runde.art === "faellig") app.className = `${rundeFarbe()} ohne-nav`;
}
function weiterRendern() { const y = window.scrollY; render(); window.scrollTo(0, y); }
const nachOben = () => window.scrollTo({ top: 0, behavior: "instant" });

function zuAnker(id, sanft) {
  const z = document.getElementById(id);
  if (z) z.scrollIntoView({ behavior: sanft && !ruhig() ? "smooth" : "instant", block: "start" });
}

/** Lesefortschritt: Linie im Kopf, Inhaltsverzeichnis, zuletzt gelesener Abschnitt */
function leseStand() {
  const kap = app.querySelector("[data-kapitel]");
  if (!kap) return;
  const r = kap.getBoundingClientRect(), id = kap.dataset.kapitel, anteil = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
  document.documentElement.style.setProperty("--gelesen", anteil.toFixed(3));
  let i = -1;
  kap.querySelectorAll("h2[id]").forEach((h, j) => { if (h.getBoundingClientRect().top < 160) i = j; });
  app.querySelectorAll(".buch-nav a").forEach((l, j) => { l.classList.toggle("gelesen", j < i || (anteil === 1 && j <= i)); if (j === Math.max(0, i)) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
  if (anteil > 0.95) SP.gelesen(id);
  if (i > 0 && !fertig(id)) SP.zuletzt(id, i);
}
let leseBild = 0;
addEventListener("scroll", () => { cancelAnimationFrame(leseBild); leseBild = requestAnimationFrame(leseStand); }, { passive: true });

/** Navigation in eine Übung: Sitzung anlegen, dann Seite wechseln */
function zurUebung(art, typ) {
  neueSitzung(art, typ);
  const ziel = uebungsZiel();
  if (location.hash === ziel) { render(); nachOben(); } else location.hash = ziel;
}

/** Beispiel im Kapitel: Schritte der Reihe nach zeigen */
function schrittZeigen(el, alle) {
  const box = el.closest(".b-beispiel"), zu = [...box.querySelectorAll(".weg > li[hidden]")];
  (alle ? zu : zu.slice(0, 1)).forEach((l) => { l.hidden = false; });
  if (alle || zu.length <= 1) { el.closest(".knopfreihe").remove(); box.querySelectorAll("[data-nach]").forEach((x) => { x.hidden = false; }); }
  formelnEinpassen(box);
}
function stufeWechseln(el, d) {
  const box = el.closest("[data-stufen]"), [i, j] = box.dataset.stufen.split(".").map(Number), k = KAPITEL[app.querySelector("[data-kapitel]").dataset.kapitel];
  box.dataset.i = +box.dataset.i + d;
  box.querySelector(".stufen-bild").innerHTML = stufenBild(k.abschnitte[i].b[j].schritte, +box.dataset.i, k.sprache === "en");
  box.querySelector(`[data-a=${d > 0 ? "stufeVor" : "stufeZurueck"}]:not([disabled])`)?.focus({ preventScroll: true });
}

const AKTIONEN = {
  fortsetzen: () => { location.hash = uebungsZiel(); },
  mix: () => zurUebung("mix"),
  fehlerUeben: () => zurUebung("fehler"),
  einzelFehler: (v) => {
    const [typ, seed, stufe] = v.split("|");
    sitzung = { art: "fehler", liste: [{ typ, seed: +seed, stufe: +stufe }], pos: 0, ergebnisse: [], zeilen: [] };
    ladeAufgabe();
    location.hash = "#/u/fehler";
  },
  nochmal: () => zurUebung(sitzung?.art === "fehler" ? (SP.stat.fehler.length ? "fehler" : "mix") : sitzung?.art || "mix", sitzung?.typ),
  stufe: (v) => {
    const s = +v;
    SP.stufeSetzen(sitzung.x.typ, s);
    sitzung.liste.forEach((e, i) => { if (i >= sitzung.pos && e.typ === sitzung.x.typ) e.stufe = s; });
    ladeAufgabe();
    weiterRendern();
  },
  wahl: (v) => { const [k, w] = v.split("|"); sitzung.x.eingaben[k] = w; weiterRendern(); },
  aufgeben: () => pruefen(true),
  weiter: () => {
    sitzung.pos++;
    if (sitzung.pos < sitzung.liste.length) ladeAufgabe();
    else if (updateWartet) meldung("Eine neue Version ist da. Sie wird beim nächsten Seitenwechsel geladen.");
    render();
    nachOben();
    app.querySelector("input[data-feld]")?.focus({ preventScroll: true });
  },
  aufdecken: (_, el) => { const b = el.closest(".b-frage"); b.classList.add("auf"); (b.querySelector(".selbst .haupt") || b.querySelector(".antwort")).focus({ preventScroll: true }); },
  karte: (v) => { const id = runde.ids[runde.pos]; SP.karteErfassen(id, v === "1"); runde.erg.push(v === "1"); runde.pos++; rundeNeu(); app.querySelector("[data-runde] .deckel, [data-runde] h2")?.focus({ preventScroll: true }); },
  rundeNochmal: () => { const { art, id, schluessel } = runde; rundeStarten(art, id); runde.schluessel = schluessel; if (runde.ids.length) rundeNeu(); else location.hash = "#/wiederholen"; },
  schritt: (_, el) => schrittZeigen(el),
  alleSchritte: (_, el) => schrittZeigen(el, true),
  neuesBeispiel: (_, el) => { const b = el.closest("[data-beispiel]"); b.innerHTML = beispielHtml(erzeuge(b.dataset.beispiel, neuerSeed(), 1)); formelnEinpassen(b); b.previousElementSibling.scrollIntoView({ block: "start" }); },
  stufeVor: (_, el) => stufeWechseln(el, 1),
  stufeZurueck: (_, el) => stufeWechseln(el, -1),
  ziel: (v) => { SP.einstellung("ziel", +v); weiterRendern(); },
  design: (v) => { SP.einstellung("design", v); designSetzen(); weiterRendern(); },
  export: () => {
    const blob = new Blob([SP.exportieren()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bundesbank-trainer-${SP.heute()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset: () => { if (confirm("Wirklich den gesamten Lernstand auf diesem Gerät löschen?")) { SP.zuruecksetzen(); sitzung = null; designSetzen(); render(); } },
  update: async () => {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    meldung(reg?.waiting || reg?.installing ? "Das Update wird geladen." : "Die App ist aktuell.");
  },
};

function eingabenLesen() {
  app.querySelectorAll("input[data-feld]").forEach((i) => { sitzung.x.eingaben[i.dataset.feld] = i.value; });
}

function pruefen(aufgegeben = false) {
  const x = sitzung.x;
  if (x.ergebnis) return;
  eingabenLesen();
  const b = bewerte(x.a, aufgegeben ? {} : x.eingaben);
  if (!aufgegeben && b.haupt.some((e) => e.status === "leer")) {
    meldung(b.haupt.every((e) => e.status === "leer") ? "Gib zuerst ein Ergebnis ein oder lass dir die Lösung zeigen." : "Es fehlt noch eine Antwort. Zwischenwerte sind freiwillig.");
    return;
  }
  const unklar = aufgegeben ? null : [...b.haupt, ...b.kontrolle].find((e) => e.status === "unlesbar");
  if (unklar) {
    meldung(`„${x.eingaben[unklar.key].trim().slice(0, 20)}“ ist keine Zahl. Schreib zum Beispiel 1234,56.`);
    app.querySelector(`input[data-feld="${unklar.key}"]`)?.focus();
    return;
  }
  x.ergebnis = { ...b, aufgegeben };
  sitzung.ergebnisse.push(b.richtig);
  // Zeile für die Auswertung: das erste falsche Feld, sonst das erste gefragte
  const e = b.haupt.find((y) => y.status !== "exakt" && y.status !== "richtig") || b.haupt[0], f = x.a.gefragt.find((g) => g.key === e.key);
  const ein = f.art === "wahl" ? f.optionen.find((o) => o.v === x.eingaben[f.key])?.t : esc(x.eingaben[f.key] || "");
  sitzung.zeilen.push({ name: sitzung.art === "typ" ? `${sitzung.pos + 1}. ${f.label}` : `${esc(themaVon(x.typ).titel)}: ${f.label}`, soll: anzeige(f), falsch: b.richtig ? "" : ein });
  SP.erfasse(x.typ, x.seed, x.stufe, b.richtig);
  render();
  const u = app.querySelector(".ergebnis-satz");
  u.focus({ preventScroll: true });
  if (innerWidth < 900) u.scrollIntoView({ behavior: ruhig() ? "auto" : "smooth", block: "start" }); else nachOben();
}

// ---------------------------------------------------------------- Ereignisse
app.addEventListener("click", (ev) => {
  const w = ev.target.closest("[data-grafik-wahl]");
  if (w) { w.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", b === w)); grafikNeu(w.closest("[data-grafik]")); return; }
  const el = ev.target.closest("[data-a]");
  if (!el || el.tagName === "INPUT") return;
  const f = AKTIONEN[el.dataset.a];
  if (f) { ev.preventDefault(); if (sitzung?.x && !sitzung.x.ergebnis) eingabenLesen(); f(el.dataset.v, el); }
});
app.addEventListener("input", (ev) => {
  if (ev.target.matches("[data-suche]")) sucheZeigen(ev.target.value);
  else if (ev.target.matches("input[data-feld]")) { sitzung.x.eingaben[ev.target.dataset.feld] = ev.target.value; sitzungSichern(); }
  else if (ev.target.closest("[data-grafik]")) grafikNeu(ev.target.closest("[data-grafik]"));
});
app.addEventListener("submit", (ev) => { if (ev.target.dataset.form === "antwort") { ev.preventDefault(); pruefen(); } });
app.addEventListener("keydown", (ev) => {
  // Enter springt zum nächsten Hauptfeld, im letzten wird geprüft
  if (ev.key === "Enter" && ev.target.matches("input[data-feld]")) {
    const felder = [...app.querySelectorAll("input[data-feld]")].filter((i) => i.offsetParent), i = felder.indexOf(ev.target);
    if (i >= 0 && i < felder.length - 1) { ev.preventDefault(); felder[i + 1].focus(); }
  }
  // Pfeiltasten in Auswahlleisten
  if (/^Arrow(Left|Right)$/.test(ev.key) && ev.target.matches("[role=radio]")) {
    const l = [...ev.target.parentElement.querySelectorAll("[role=radio]")], z = l[(l.indexOf(ev.target) + (ev.key === "ArrowRight" ? 1 : l.length - 1)) % l.length];
    ev.preventDefault(); z.focus();
  }
});
app.addEventListener("toggle", (ev) => { if (ev.target.dataset?.aToggle === "kontrolle" && sitzung?.x) sitzung.x.kontrolleOffen = ev.target.open; }, true);
app.addEventListener("change", async (ev) => {
  if (ev.target.dataset.aDatei !== "import") return;
  const datei = ev.target.files?.[0];
  if (!datei) return;
  try { SP.importieren(await datei.text()); designSetzen(); render(); meldung("Lernstand geladen."); }
  catch (e) { meldung(e.message || "Die Datei ist nicht lesbar."); }
});

window.addEventListener("hashchange", () => {
  const [seite, ziel, anker] = location.hash.replace(/^#\/?/, "").split("/");
  // Sprung innerhalb desselben Kapitels: nicht neu aufbauen
  if (seite === "l" && anker && gezeigt === `l/${ziel}`) return zuAnker(anker, true);
  // Direkt aufgerufene Übungsseite ohne laufende Sitzung: passende Sitzung starten
  const passt = sitzung && sitzung.pos < sitzung.liste.length && (TYPEN[ziel] ? sitzung.art === "typ" && sitzung.typ === ziel : sitzung.art === ziel);
  if (seite === "u" && !passt) {
    if (TYPEN[ziel]) neueSitzung("typ", ziel);
    else if (ziel === "fehler" && SP.stat.fehler.length) neueSitzung("fehler");
    else if (ziel === "mix") neueSitzung("mix");
  }
  if (seite !== "k") runde = null;
  else if (runde && (runde.schluessel !== ziel || runde.pos >= runde.ids.length)) runde = null;
  render();
  if (anker) document.fonts.ready.then(() => zuAnker(anker)); else nachOben();
  updateEinspielen();
});

// ---------------------------------------------------------------- Design, Meldungen, Service Worker
function designSetzen() {
  const d = SP.stat.einst.design;
  if (d === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = d;
}

let meldungTimer;
function meldung(text) {
  let el = document.getElementById("meldung");
  if (!el) { el = document.createElement("div"); el.id = "meldung"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = text;
  el.classList.add("sichtbar");
  clearTimeout(meldungTimer);
  meldungTimer = setTimeout(() => el.classList.remove("sichtbar"), 3200);
}

let swVersion = null;
let updateWartet = false, neuGeladen = false;
/** Neue Version laden – aber nie mitten in einer Übung oder einem Kapitel; sonst beim nächsten Seitenwechsel */
function updateEinspielen() {
  const laeuft = (sitzung && sitzung.pos < sitzung.liste.length && /^#\/u\//.test(location.hash)) || /^#\/[kl]\//.test(location.hash);
  if (updateWartet && !laeuft && !neuGeladen) { neuGeladen = true; location.reload(); }
}
function versionZeigen() {
  const el = app.querySelector("[data-version]");
  if (el) el.textContent = swVersion || "–";
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").then((reg) => {
    const frage = () => reg.active?.postMessage("version");
    navigator.serviceWorker.ready.then(frage);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("message", (e) => { if (e.data?.version) { swVersion = e.data.version; versionZeigen(); } });
  navigator.serviceWorker.addEventListener("controllerchange", () => { updateWartet = true; updateEinspielen(); });
}

designSetzen();
sitzungLaden();
if (/^#\/u\//.test(location.hash) && (!sitzung || location.hash !== uebungsZiel())) location.hash = "#/";
render();
{ const a = location.hash.split("/")[3]; if (a) document.fonts.ready.then(() => zuAnker(a)); }
