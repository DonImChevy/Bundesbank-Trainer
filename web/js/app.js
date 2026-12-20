// Oberfläche: Hash-Routing, render() baut die Seite neu, Aktionen über data-a / data-v.
import katex from "../vendor/katex/katex.mjs";
import { MODULE, MODUL, THEMA, TYPEN, TYP_IDS, themenMitTyp } from "./module.js";
import { LESEN } from "./inhalte/lesen.js";
import { erzeuge } from "./aufgabe.js";
import { bewerte, anzeige } from "./pruefen.js";
import { neuerSeed, rng } from "./zufall.js";
import { esc, zahl, euro } from "./format.js";
import { phiTabelle } from "./rechnen/statistik.js";
import * as SP from "./speicher.js";
import { ICON } from "./icons.js";

const app = document.getElementById("app");
const STUDIENSTART = new Date(2027, 3, 1);
const RUNDE = 10;

/** Laufende Übung (nur im Speicher) */
let sitzung = null;

// ---------------------------------------------------------------- Hilfen
const tex = (f, display = true) => katex.renderToString(f, { throwOnError: false, displayMode: display, strict: "ignore" });
/** $…$ im Text als Inline-Formel setzen, Zeilenumbrüche erhalten */
const textMitFormeln = (t) => t.split(/(\$[^$]+\$)/).map((teil) => (teil.startsWith("$") ? tex(teil.slice(1, -1), false) : teil)).join("").replace(/\n/g, "<br>");
const modulVon = (typ) => Object.values(THEMA).find((t) => t.typ === typ)?.modul || "G1";
const themaVon = (typ) => Object.values(THEMA).find((t) => t.typ === typ);

function ring(anteil, anzahl, groesse = 44) {
  const r = groesse / 2 - 4, u = 2 * Math.PI * r;
  const voll = anzahl ? anteil : 0;
  return `<svg class="ring${anzahl ? "" : " neu"}" width="${groesse}" height="${groesse}" viewBox="0 0 ${groesse} ${groesse}" aria-hidden="true">
    <circle cx="${groesse / 2}" cy="${groesse / 2}" r="${r}" class="ring-bahn"/>
    ${voll > 0 ? `<circle cx="${groesse / 2}" cy="${groesse / 2}" r="${r}" class="ring-wert" stroke-dasharray="${u * voll} ${u}" transform="rotate(-90 ${groesse / 2} ${groesse / 2})"/>` : ""}
  </svg>`;
}

function kopf(titel, zurueck = "#/", farbe = "") {
  return `<header class="kopf ${farbe}">
    <a class="kopf-zurueck" href="${zurueck}" aria-label="Zurück">${ICON.zurueck}</a>
    <h1 class="kopf-titel">${titel}</h1>
  </header>`;
}

function navLeiste(aktiv) {
  const fehler = SP.stat.fehler.length;
  const p = [["#/", "start", "Start"], ["#/fehler", "fehler", "Fehler"], ["#/tabelle", "tabelle", "Φ-Tabelle"], ["#/einstellungen", "einst", "Mehr"]];
  return `<nav class="nav" aria-label="Hauptnavigation">${p.map(([h, i, t]) => `<a href="${h}" class="${aktiv === i ? "aktiv" : ""}" ${aktiv === i ? 'aria-current="page"' : ""}>${ICON[i]}<span>${t}</span>${i === "fehler" && fehler ? `<b class="zaehler">${fehler}</b>` : ""}</a>`).join("")}</nav>`;
}

// ---------------------------------------------------------------- Startseite
function startSeite() {
  const h = SP.heuteStat(), ziel = SP.stat.einst.ziel, serie = SP.serie();
  const tageBis = Math.ceil((STUDIENSTART - new Date()) / 86400000);
  const fehler = SP.stat.fehler.length;
  const anteil = Math.min(1, h.n / ziel);
  return `
  <main class="seite start">
    <section class="hero">
      <div class="hero-text">
        <p class="hero-ueber">Grundstudium Zentralbankwesen</p>
        <h1 class="hero-titel">Bundesbank-Trainer</h1>
        <p class="hero-info">${tageBis > 0 ? `Noch <b>${tageBis}</b> Tage bis zum Studienstart` : "Studium läuft – dranbleiben."}</p>
      </div>
      <div class="tagesziel" role="img" aria-label="Tagesziel: ${h.n} von ${ziel} Aufgaben">
        ${ring(anteil, 1, 96)}
        <div class="tagesziel-zahl"><b>${h.n}</b><span>von ${ziel}</span></div>
      </div>
    </section>
    <section class="kennzahlen">
      <div><b>${serie}</b><span>${serie === 1 ? "Tag" : "Tage"} in Folge</span></div>
      <div><b>${h.n ? Math.round((h.r / h.n) * 100) + " %" : "–"}</b><span>heute richtig</span></div>
      <div><b>${fehler}</b><span>offene Fehler</span></div>
    </section>
    <section class="aktionen">
      <button class="knopf haupt" data-a="mix">${ICON.blitz}<span>Gemischt üben<small>${RUNDE} Aufgaben aus allen Themen</small></span></button>
      ${fehler ? `<button class="knopf" data-a="fehlerUeben">${ICON.fehler}<span>Fehler wiederholen<small>${fehler} ${fehler === 1 ? "Aufgabe" : "Aufgaben"} warten</small></span></button>` : ""}
    </section>
    <h2 class="abschnitt">Module</h2>
    <section class="module">${MODULE.map(modulKarte).join("")}</section>
    <p class="fussnote">Privates Lernprojekt – nicht von der Deutschen Bundesbank. Alle Aufgaben sind selbst erstellt bzw. generiert.</p>
  </main>${navLeiste("start")}`;
}

function modulKarte(m) {
  const aktiv = themenMitTyp(m.id);
  const geplant = m.teile.flatMap((t) => t.themen).length - aktiv.length;
  const q = aktiv.map((t) => SP.quote(t.typ));
  const fort = aktiv.length ? q.reduce((s, x) => s + x.anteil * Math.min(1, x.anzahl / 5), 0) / aktiv.length : 0;
  return `<a class="modul-karte ${m.farbe}${aktiv.length ? "" : " leise"}" href="#/m/${m.id}">
    <span class="modul-kennung">${m.id}</span>
    <span class="modul-name">${m.name}<small>${m.lp} LP · ${aktiv.length ? `${aktiv.length} Themen bereit` : "Inhalte folgen"}${aktiv.length && geplant ? ` · ${geplant} geplant` : ""}</small></span>
    ${aktiv.length ? `<span class="modul-balken" aria-label="Fortschritt ${Math.round(fort * 100)} %"><i style="width:${fort * 100}%"></i></span>` : ""}
  </a>`;
}

// ---------------------------------------------------------------- Modulseite
function modulSeite(id) {
  const m = MODUL[id];
  if (!m) return startSeite();
  return `${kopf(`${m.id} · ${m.kurz}`, "#/", m.farbe)}
  <main class="seite modul ${m.farbe}">
    <p class="modul-lang">${m.name} · ${m.lp} LP</p>
    ${m.teile.map((t) => `
      <h2 class="abschnitt">${t.name}</h2>
      <div class="themen">${t.themen.map(themaKarte).join("")}</div>`).join("")}
  </main>${navLeiste("")}`;
}

function themaKarte(t, i) {
  if (!t.typ) return `<div class="thema geplant"><span class="thema-nr">–</span><span class="thema-titel">${esc(t.titel)}<small>folgt</small></span></div>`;
  const q = SP.quote(t.typ), gelesen = SP.stat.gelesen[t.id];
  return `<div class="thema">
    <a class="thema-lesen" href="#/l/${t.id}">
      <span class="thema-nr">${i + 1}</span>
      <span class="thema-titel">${esc(t.titel)}<small>${gelesen ? "Grundlagen gelesen ✓" : "Grundlagen lesen"} ›</small></span>
    </a>
    <a class="thema-ueben" href="#/u/${t.typ}" aria-label="${esc(t.titel)} üben">
      ${ring(q.anteil, q.anzahl, 40)}
      <span>Üben<small>${q.anzahl ? `${q.richtig}/${q.anzahl}` : "neu"}</small></span>
    </a>
  </div>`;
}

// ---------------------------------------------------------------- Lesen
function leseSeite(id) {
  const t = THEMA[id], l = LESEN[id];
  if (!t || !l) return startSeite();
  const m = MODUL[t.modul];
  const bsp = erzeuge(t.typ, ...(l.beispiel || [7, 1]));
  SP.gelesen(id);
  return `${kopf(esc(t.titel), `#/m/${t.modul}`, m.farbe)}
  <main class="seite lesen ${m.farbe}">
    <p class="lesen-ort">${t.teilName}</p>
    <section class="karte kern"><p>${l.kern}</p></section>

    <h2 class="abschnitt">Formeln</h2>
    <section class="formeln">${l.formeln.map((f) => `<div class="formel"><div class="formel-tex">${tex(f.tex)}</div><p>${textMitFormeln(f.text)}</p></div>`).join("")}</section>

    <h2 class="abschnitt">So gehst du vor</h2>
    <ol class="karte vorgehen">${l.vorgehen.map((s) => `<li>${s}</li>`).join("")}</ol>

    <h2 class="abschnitt">Beispiel Schritt für Schritt</h2>
    <section class="karte beispiel">
      ${aufgabeText(bsp)}
      <div class="loesungsweg">${loesungsweg(bsp)}</div>
      ${ergebnisListe(bsp)}
    </section>

    ${l.signal?.length ? `<h2 class="abschnitt">Signalwörter</h2><ul class="karte liste signal">${l.signal.map((s) => `<li>${s}</li>`).join("")}</ul>` : ""}
    <h2 class="abschnitt">Typische Fehler</h2>
    <ul class="karte liste fallen">${l.fallen.map((s) => `<li>${s}</li>`).join("")}</ul>
    ${l.begriffe?.length ? `<h2 class="abschnitt">Begriffe Deutsch – Englisch</h2>
    <dl class="karte begriffe">${l.begriffe.map(([de, en]) => `<div><dt>${de}</dt><dd lang="en">${en}</dd></div>`).join("")}</dl>` : ""}

    <a class="knopf haupt breit" href="#/u/${t.typ}">${ICON.blitz}<span>Jetzt üben</span></a>
  </main>${navLeiste("")}`;
}

// ---------------------------------------------------------------- Aufgabe anzeigen
function aufgabeText(a) {
  const tab = a.tabelle ? `<div class="tabelle-rahmen"><table class="daten"><thead><tr>${a.tabelle.kopf.map((k) => `<th>${k}</th>`).join("")}</tr></thead><tbody>${a.tabelle.zeilen.map((z) => `<tr>${z.map((c, j) => (j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  return `<div class="aufgabe-text">${textMitFormeln(esc(a.text))}</div>${tab}`;
}

function loesungsweg(a) {
  return `<ol class="schritte">${a.loesung.map((s) => `<li>${s.t ? `<p>${s.t}</p>` : ""}${s.f ? `<div class="schritt-tex">${tex(s.f)}</div>` : ""}</li>`).join("")}</ol>
  ${a.plan ? tilgungsTabelle(a.plan) : ""}
  ${a.merke ? `<p class="merke">${ICON.merke}<span>${a.merke}</span></p>` : ""}`;
}

function tilgungsTabelle(plan) {
  return `<details class="plan"><summary>Vollständiger Tilgungsplan</summary><div class="tabelle-rahmen"><table class="daten zahlen">
    <thead><tr><th>Jahr</th><th>Restschuld Anfang</th><th>Zinsen</th><th>Tilgung</th><th>Rate</th><th>Restschuld Ende</th></tr></thead>
    <tbody>${plan.map((z) => `<tr><th>${z.jahr}</th><td>${zahl(z.anfang)}</td><td>${zahl(z.zins)}</td><td>${zahl(z.tilgung)}</td><td>${zahl(z.rate)}</td><td>${zahl(z.ende)}</td></tr>`).join("")}</tbody>
  </table></div></details>`;
}

function ergebnisListe(a) {
  return `<dl class="ergebnis">${a.gefragt.map((f) => `<div><dt>${f.label}</dt><dd>${anzeige(f)}</dd></div>`).join("")}</dl>`;
}

function eingabeFeld(f, x, geprueft) {
  const e = geprueft?.find((g) => g.key === f.key);
  const cls = e ? ({ exakt: "ok", richtig: "ok", falsch: "falsch", leer: "leer", unlesbar: "falsch" })[e.status] : "";
  const rueck = e ? rueckmeldung(f, e) : "";
  const einheit = { euro: "€", prozent: "%", wkt: "", ganz: f.einheit || "", zahl: f.einheit || "" }[f.art] ?? "";
  if (f.art === "wahl") {
    return `<div class="feld wahl ${cls}"><span class="feld-label">${f.label}</span>
      <div class="segment" role="radiogroup" aria-label="${esc(f.label)}">${f.optionen.map((o) => `<button type="button" role="radio" aria-checked="${x.eingaben[f.key] === o.v}" class="${x.eingaben[f.key] === o.v ? "an" : ""}" data-a="wahl" data-v="${f.key}|${o.v}" ${geprueft ? "disabled" : ""}>${o.t}</button>`).join("")}</div>${rueck}</div>`;
  }
  return `<label class="feld ${cls}"><span class="feld-label">${f.label}</span>
    <span class="feld-eingabe"><input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="next" data-feld="${f.key}" value="${esc(x.eingaben[f.key] || "")}" ${geprueft ? "readonly" : ""} placeholder="${f.art === "wkt" && !geprueft ? "z. B. 0,1234" : ""}">${einheit ? `<i>${einheit}</i>` : ""}</span>${rueck}</label>`;
}

function rueckmeldung(f, e) {
  const soll = anzeige(f);
  switch (e.status) {
    case "exakt": return `<span class="rm ok">${ICON.haken} Richtig</span>`;
    case "richtig": return `<span class="rm ok">${ICON.haken} Richtig (Rundungsdifferenz) · genau: ${soll}</span>`;
    case "leer": return `<span class="rm leer">Lösung: ${soll}</span>`;
    case "unlesbar": return `<span class="rm falsch">Nicht lesbar · Lösung: ${soll}</span>`;
    default: return `<span class="rm falsch">${ICON.kreuz} Lösung: ${soll}</span>`;
  }
}

// ---------------------------------------------------------------- Üben
function neueSitzung(art, typ) {
  let liste;
  if (art === "typ") liste = Array.from({ length: RUNDE }, () => ({ typ, seed: neuerSeed(), stufe: SP.stufeVon(typ) }));
  else if (art === "fehler") liste = SP.stat.fehler.slice(0, RUNDE).map((f) => ({ typ: f.typ, seed: f.seed, stufe: f.stufe }));
  else liste = mischung();
  sitzung = { art, typ, liste, pos: 0, ergebnisse: [], x: null };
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

function uebenSeite() {
  if (!sitzung) return startSeite();
  if (sitzung.pos >= sitzung.liste.length) return auswertungSeite();
  const x = sitzung.x, a = x.a, th = themaVon(x.typ), m = MODUL[th.modul];
  const geprueft = x.ergebnis ? [...x.ergebnis.haupt, ...x.ergebnis.kontrolle] : null;
  const zurueck = sitzung.art === "typ" ? `#/m/${th.modul}` : "#/";
  const kontrolleOffen = x.kontrolleOffen || (geprueft && a.kontrolle.some((f) => x.eingaben[f.key]));
  return `${kopf(sitzung.art === "typ" ? esc(th.titel) : sitzung.art === "fehler" ? "Fehler wiederholen" : "Gemischt üben", zurueck, m.farbe)}
  <main class="seite ueben ${m.farbe}">
    <div class="fortschritt" aria-label="Aufgabe ${sitzung.pos + 1} von ${sitzung.liste.length}">
      ${sitzung.liste.map((_, i) => `<i class="${i < sitzung.ergebnisse.length ? (sitzung.ergebnisse[i] ? "ok" : "falsch") : i === sitzung.pos ? "jetzt" : ""}"></i>`).join("")}
    </div>
    <div class="aufgabe-kopf">
      <span class="etikett">${sitzung.art === "typ" ? `Aufgabe ${sitzung.pos + 1}/${sitzung.liste.length}` : esc(th.titel)}</span>
      ${sitzung.art === "fehler" ? `<span class="stufe-anzeige">Stufe ${x.stufe}</span>` : `<div class="stufen" role="radiogroup" aria-label="Schwierigkeit">${[1, 2, 3].map((s) => `<button role="radio" aria-checked="${x.stufe === s}" class="${x.stufe === s ? "an" : ""}" data-a="stufe" data-v="${s}" ${x.ergebnis ? "disabled" : ""} title="Stufe ${s}">${"●".repeat(s)}${"○".repeat(3 - s)}</button>`).join("")}</div>`}
    </div>
    <section class="karte aufgabe">${aufgabeText(a)}</section>

    <form class="antwort" data-form="antwort" novalidate>
      ${a.gefragt.map((f) => eingabeFeld(f, x, geprueft)).join("")}
      ${a.kontrolle.length ? `<details class="kontrolle" ${kontrolleOffen ? "open" : ""} data-a-toggle="kontrolle">
        <summary>Zwischenwerte eingeben <small>(optional – zeigt, wo ein Fehler steckt)</small></summary>
        ${a.kontrolle.map((f) => eingabeFeld(f, x, geprueft)).join("")}
      </details>` : ""}
      ${x.ergebnis ? "" : `<div class="knopfreihe">
        <button type="button" class="knopf leise" data-a="aufgeben">Lösung zeigen</button>
        <button type="submit" class="knopf haupt">Prüfen</button>
      </div>`}
    </form>

    ${x.ergebnis ? `
      <section class="urteil ${x.ergebnis.richtig ? "ok" : "falsch"}" role="status">
        ${x.ergebnis.richtig ? `${ICON.haken}<b>Richtig!</b>` : `${ICON.kreuz}<b>${x.ergebnis.aufgegeben ? "Hier ist der Weg" : x.ergebnis.teil ? `${x.ergebnis.teil} von ${x.ergebnis.von} richtig` : "Noch nicht"}</b><span>Die Aufgabe kommt in deine Fehlerliste.</span>`}
      </section>
      <section class="karte loesungsweg"><h2>Lösungsweg</h2>${loesungsweg(a)}</section>
      <div class="knopfreihe">
        <a class="knopf leise" href="#/l/${th.id}">Grundlagen</a>
        <button class="knopf haupt" data-a="weiter" autofocus>${sitzung.pos + 1 < sitzung.liste.length ? "Weiter" : "Auswertung"}</button>
      </div>` : ""}
  </main>`;
}

function auswertungSeite() {
  const n = sitzung.ergebnisse.length, r = sitzung.ergebnisse.filter(Boolean).length;
  const th = sitzung.typ ? themaVon(sitzung.typ) : null;
  const m = th ? MODUL[th.modul] : null;
  const h = SP.heuteStat();
  const satz = r === n ? "Alles richtig – stark!" : r >= n * 0.7 ? "Gute Runde." : r >= n * 0.4 ? "Solide Basis – die Fehler kommen wieder." : "Dranbleiben: Lies die Grundlagen und wiederhole die Fehler.";
  return `${kopf("Auswertung", "#/", m?.farbe || "")}
  <main class="seite auswertung">
    <section class="karte gross">
      ${ring(n ? r / n : 0, 1, 120)}
      <p class="gross-zahl"><b>${r}</b> von ${n}</p>
      <p>${satz}</p>
      <p class="leise-text">Heute: ${h.n} Aufgaben · Tagesziel ${SP.stat.einst.ziel}${h.n >= SP.stat.einst.ziel ? " erreicht ✓" : ""}</p>
    </section>
    <div class="knopfreihe">
      <a class="knopf leise" href="#/">Start</a>
      ${SP.stat.fehler.length && sitzung.art !== "fehler" ? `<button class="knopf" data-a="fehlerUeben">Fehler wiederholen (${SP.stat.fehler.length})</button>` : ""}
      <button class="knopf haupt" data-a="nochmal">Noch eine Runde</button>
    </div>
  </main>`;
}

// ---------------------------------------------------------------- Fehlerliste
function fehlerSeite() {
  const f = [...SP.stat.fehler].reverse();
  return `${kopf("Fehlerliste")}
  <main class="seite fehlerliste">
    <p class="einleitung">Falsch gelöste Aufgaben kommen hier hinein – mit genau denselben Zahlen. Löst du sie richtig, verschwinden sie.</p>
    ${f.length ? `<button class="knopf haupt breit" data-a="fehlerUeben">${ICON.fehler}<span>${Math.min(RUNDE, f.length)} Fehler wiederholen</span></button>
    <ul class="karte fehler-liste">${f.map((e) => {
      const th = themaVon(e.typ);
      return `<li class="${MODUL[th.modul].farbe}"><span class="punkt"></span><span>${esc(th.titel)}<small>Stufe ${e.stufe} · ${new Date(e.t).toLocaleDateString("de-DE")}</small></span><button class="knopf klein" data-a="einzelFehler" data-v="${e.typ}|${e.seed}|${e.stufe}">Üben</button></li>`;
    }).join("")}</ul>` : `<section class="karte leer-zustand">${ICON.haken}<p>Keine offenen Fehler.</p></section>`}
  </main>${navLeiste("fehler")}`;
}

// ---------------------------------------------------------------- Φ-Tabelle
function tabelleSeite() {
  const spalten = Array.from({ length: 10 }, (_, j) => j / 100);
  const zeilen = Array.from({ length: 31 }, (_, i) => i / 10);
  return `${kopf("Standardnormalverteilung Φ(z)")}
  <main class="seite phi">
    <p class="einleitung">Zeile = z bis zur ersten Nachkommastelle, Spalte = zweite Nachkommastelle. Für negative z: Φ(−z) = 1 − Φ(z).</p>
    <div class="tabelle-rahmen"><table class="daten zahlen phi-tab">
      <thead><tr><th>z</th>${spalten.map((s) => `<th>${zahl(s, 2).slice(-3)}</th>`).join("")}</tr></thead>
      <tbody>${zeilen.map((z) => `<tr><th>${zahl(z, 1)}</th>${spalten.map((s) => `<td>${zahl(phiTabelle(z + s), 4).slice(1)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
    <p class="leise-text">Werte ohne führende „0“ – z. B. ,9750 = 0,9750 bei z = 1,96.</p>
  </main>${navLeiste("tabelle")}`;
}

// ---------------------------------------------------------------- Einstellungen
function einstSeite() {
  const e = SP.stat.einst;
  const gesamt = Object.values(SP.stat.tage).reduce((s, t) => s + t.n, 0);
  return `${kopf("Einstellungen & Daten")}
  <main class="seite einst">
    <section class="karte">
      <h2>Tagesziel</h2>
      <div class="segment">${[10, 15, 20, 30].map((z) => `<button class="${e.ziel === z ? "an" : ""}" data-a="ziel" data-v="${z}">${z}</button>`).join("")}</div>
      <h2>Darstellung</h2>
      <div class="segment">${[["auto", "Automatisch"], ["hell", "Hell"], ["dunkel", "Dunkel"]].map(([v, t]) => `<button class="${e.design === v ? "an" : ""}" data-a="design" data-v="${v}">${t}</button>`).join("")}</div>
    </section>
    <section class="karte">
      <h2>Datensicherung</h2>
      <p class="leise-text">Dein Lernstand liegt nur auf diesem Gerät (${gesamt} Aufgaben bisher). Sichere ihn regelmäßig oder übertrage ihn so auf ein anderes Gerät.</p>
      <div class="knopfreihe links">
        <button class="knopf" data-a="export">Sicherung speichern</button>
        <label class="knopf">Sicherung laden<input type="file" accept="application/json,.json" data-a-datei="import" hidden></label>
      </div>
      <button class="knopf leise warn" data-a="reset">Lernstand löschen</button>
    </section>
    <section class="karte">
      <h2>Über die App</h2>
      <p class="leise-text">Privates Lernprojekt fürs Grundstudium Zentralbankwesen. Nicht von der Deutschen Bundesbank oder ihrer Hochschule. Alle Aufgaben sind selbst erstellt und werden mit Zufallszahlen erzeugt; die Rechenwege werden automatisch gegen Referenzwerte getestet.</p>
      <p class="leise-text">Version <span data-version>…</span> · <button class="link" data-a="update">Nach Update suchen</button></p>
    </section>
  </main>${navLeiste("einst")}`;
}

// ---------------------------------------------------------------- Rendern
function render() {
  const h = location.hash.replace(/^#\/?/, "");
  const [seite, arg] = h.split("/");
  let html;
  if (seite === "m") html = modulSeite(arg);
  else if (seite === "l") html = leseSeite(arg);
  else if (seite === "u") html = uebenSeite();
  else if (seite === "fehler") html = fehlerSeite();
  else if (seite === "tabelle") html = tabelleSeite();
  else if (seite === "einstellungen") html = einstSeite();
  else html = startSeite();
  app.innerHTML = html;
  versionZeigen();
}

function weiterRendern(fokus = true) {
  const y = window.scrollY;
  render();
  if (!fokus) window.scrollTo(0, y);
}

/** Navigation in eine Übung: Sitzung anlegen, dann Seite wechseln */
function zurUebung(art, typ) {
  neueSitzung(art, typ);
  const ziel = `#/u/${art === "typ" ? typ : art}`;
  if (location.hash === ziel) { render(); window.scrollTo(0, 0); } else location.hash = ziel;
}

const AKTIONEN = {
  mix: () => zurUebung("mix"),
  fehlerUeben: () => zurUebung("fehler"),
  einzelFehler: (v) => {
    const [typ, seed, stufe] = v.split("|");
    sitzung = { art: "fehler", liste: [{ typ, seed: +seed, stufe: +stufe }], pos: 0, ergebnisse: [] };
    ladeAufgabe();
    location.hash = "#/u/fehler";
  },
  nochmal: () => zurUebung(sitzung?.art === "fehler" ? (SP.stat.fehler.length ? "fehler" : "mix") : sitzung?.art || "mix", sitzung?.typ),
  stufe: (v) => {
    const s = +v;
    SP.stufeSetzen(sitzung.x.typ, s);
    sitzung.liste.forEach((e, i) => { if (i >= sitzung.pos && e.typ === sitzung.x.typ) e.stufe = s; });
    ladeAufgabe();
    weiterRendern(false);
  },
  wahl: (v) => {
    const [k, w] = v.split("|");
    sitzung.x.eingaben[k] = w;
    weiterRendern(false);
  },
  aufgeben: () => pruefen(true),
  weiter: () => {
    sitzung.pos++;
    if (sitzung.pos < sitzung.liste.length) ladeAufgabe();
    else if (updateWartet) meldung("Eine neue Version ist da – sie wird beim nächsten Seitenwechsel geladen.");
    render();
    window.scrollTo(0, 0);
    app.querySelector("input[data-feld]")?.focus({ preventScroll: true });
  },
  ziel: (v) => { SP.einstellung("ziel", +v); render(); },
  design: (v) => { SP.einstellung("design", v); designSetzen(); render(); },
  export: () => {
    const blob = new Blob([SP.exportieren()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `bundesbank-trainer-${SP.heute()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset: () => { if (confirm("Wirklich den gesamten Lernstand auf diesem Gerät löschen?")) { SP.zuruecksetzen(); designSetzen(); render(); } },
  update: async () => {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    meldung(reg?.waiting || reg?.installing ? "Update wird geladen …" : "Die App ist aktuell.");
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
    meldung(b.haupt.every((e) => e.status === "leer")
      ? "Gib zuerst ein Ergebnis ein – oder tippe auf „Lösung zeigen“."
      : "Es fehlt noch eine Antwort – fülle alle Felder aus (Zwischenwerte sind freiwillig).");
    return;
  }
  x.ergebnis = { ...b, aufgegeben };
  sitzung.ergebnisse.push(b.richtig);
  SP.erfasse(x.typ, x.seed, x.stufe, b.richtig);
  render();
  app.querySelector(".urteil")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

// ---------------------------------------------------------------- Ereignisse
app.addEventListener("click", (ev) => {
  const el = ev.target.closest("[data-a]");
  if (!el || el.tagName === "INPUT") return;
  const f = AKTIONEN[el.dataset.a];
  if (f) { ev.preventDefault(); if (sitzung?.x && !sitzung.x.ergebnis) eingabenLesen(); f(el.dataset.v); }
});
app.addEventListener("submit", (ev) => {
  if (ev.target.dataset.form === "antwort") { ev.preventDefault(); pruefen(); }
});
app.addEventListener("keydown", (ev) => {
  // Enter springt zum nächsten Hauptfeld, im letzten wird geprüft
  if (ev.key !== "Enter" || !ev.target.matches("input[data-feld]")) return;
  const felder = [...app.querySelectorAll("input[data-feld]:not([readonly])")].filter((i) => i.offsetParent);
  const i = felder.indexOf(ev.target);
  if (i >= 0 && i < felder.length - 1) { ev.preventDefault(); felder[i + 1].focus(); }
});
app.addEventListener("toggle", (ev) => {
  if (ev.target.dataset?.aToggle === "kontrolle" && sitzung?.x) sitzung.x.kontrolleOffen = ev.target.open;
}, true);
app.addEventListener("change", async (ev) => {
  if (ev.target.dataset.aDatei !== "import") return;
  const datei = ev.target.files?.[0];
  if (!datei) return;
  try { SP.importieren(await datei.text()); designSetzen(); render(); meldung("Sicherung geladen."); }
  catch (e) { meldung(e.message || "Datei nicht lesbar."); }
});

window.addEventListener("hashchange", () => {
  const h = location.hash;
  // Direkt aufgerufene Übungsseite ohne laufende Sitzung: passende Sitzung starten
  const m = h.match(/^#\/u\/(.+)$/);
  const ziel = m?.[1];
  const passt = sitzung && sitzung.pos < sitzung.liste.length && (TYPEN[ziel] ? sitzung.art === "typ" && sitzung.typ === ziel : sitzung.art === ziel);
  if (m && !passt) {
    if (TYPEN[m[1]]) neueSitzung("typ", m[1]);
    else if (m[1] === "fehler" && SP.stat.fehler.length) neueSitzung("fehler");
    else if (m[1] === "mix") neueSitzung("mix");
  }
  render();
  window.scrollTo(0, 0);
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
/** Neue Version laden – aber nie mitten in einer Übung; sonst beim nächsten Seitenwechsel */
function updateEinspielen() {
  const laeuft = sitzung && sitzung.pos < sitzung.liste.length;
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
if (/^#\/u\//.test(location.hash)) location.hash = "#/";
render();
