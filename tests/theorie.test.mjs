// Theoriekapitel: vollständig, rechnerisch stimmig, darstellbar.
import { inline } from "../web/js/bausteine.js";
import { suche, DEUTSCH } from "../web/js/nachschlagen.js";
import test from "node:test";
import assert from "node:assert/strict";
import katex from "../web/vendor/katex/katex.mjs";
import { KAPITEL, frageId, lesezeit } from "../web/js/theorie/index.js";
import { LESEN } from "../web/js/inhalte/lesen.js";
import { ALLE_THEMEN } from "../web/js/module.js";

const ALLE = Object.entries(KAPITEL);
const bloecke = (k) => k.abschnitte.flatMap((a) => a.b);
const texte = (x) => (typeof x === "string" ? [x] : Array.isArray(x) ? x.flatMap(texte) : x && typeof x === "object" ? Object.values(x).flatMap(texte) : []);

test("jedes Thema hat Inhalt, jedes Kapitel ein Thema", () => {
  for (const t of ALLE_THEMEN) assert.ok(t.typ ? LESEN[t.id] : KAPITEL[t.id], t.id);
  const ids = new Set(ALLE_THEMEN.map((t) => t.id));
  assert.equal(ids.size, ALLE_THEMEN.length, "doppelte Themen-ID");
  for (const [id] of ALLE) assert.ok(ids.has(id), `${id} fehlt in module.js`);
});

test("Kapitel sind vollständig", () => {
  for (const [id, k] of ALLE) {
    assert.ok(/\?“?$/.test(k.leitfrage), `${id}: Leitfrage`);
    assert.ok(k.kern.length > 60 && k.kern.length < 420, `${id}: Kern ${k.kern.length}`);
    assert.ok(["katalog", "standard"].includes(k.quelle), id);
    assert.ok(k.abschnitte.length >= 2 && k.fallen.length >= 2 && k.abfrage.length >= 4, id);
    assert.ok(bloecke(k).some((b) => b.frage), `${id}: keine eingestreute Frage`);
    assert.ok(lesezeit(k) <= 15, `${id}: zu lang`);
    for (const a of k.abschnitte) assert.ok(a.h && a.b.length, `${id}: ${a.h}`);
  }
});

test("Frage-Kennungen sind eindeutig", () => {
  const alle = ALLE.flatMap(([id, k]) => k.abfrage.map(([f]) => frageId(id, f)));
  assert.equal(new Set(alle).size, alle.length);
});

test("Buchungen, Bilanzen und Konten gehen auf", () => {
  const s = (l) => l.reduce((x, z) => x + (z[1] || 0), 0);
  for (const [id, k] of ALLE) for (const b of bloecke(k)) {
    for (const bu of [b.buchung, b.beispiel?.buchung]) if (bu) assert.equal(s(bu.soll), s(bu.haben), `${id}: Buchung`);
    if (b.bilanz) assert.equal(s(b.bilanz.aktiv), s(b.bilanz.passiv), `${id}: ${b.bilanz.titel}`);
    if (b.konto) assert.equal(s(b.konto.soll), s(b.konto.haben), `${id}: ${b.konto.titel}`);
    if (b.schritte) for (const st of b.schritte.stufen) assert.equal(s(st.aktiv), s(st.passiv), `${id}: ${st.text}`);
  }
});

test("Tabellen haben gleich viele Zellen je Zeile", () => {
  for (const [id, k] of ALLE) for (const b of bloecke(k)) if (b.tab) for (const z of b.tab.zeilen) assert.equal(z.length, b.tab.kopf.length, `${id}: ${z[0]}`);
});

test("Formeln lassen sich setzen, Auszeichnung ist geschlossen", () => {
  const setzen = (f, id) => assert.doesNotThrow(() => katex.renderToString(f, { throwOnError: true, strict: "ignore" }), `${id}: ${f}`);
  for (const [id, k] of ALLE) {
    for (const b of bloecke(k)) {
      if (b.formel) setzen(b.formel, id);
      for (const [, f] of b.beispiel?.schritte || []) if (f) setzen(f, id);
    }
    for (const t of texte(k)) {
      assert.equal((t.match(/\*\*/g) || []).length % 2, 0, `${id}: ** offen: ${t.slice(0, 60)}`);
      if (!t.includes("\\")) assert.equal((t.match(/\$/g) || []).length % 2, 0, `${id}: $ offen: ${t.slice(0, 60)}`);
      for (const [, f] of t.matchAll(/\$([^$]+)\$/g)) setzen(f, id);
    }
  }
});

/** Zahlen der Rechenbeispiele unabhängig nachgerechnet */
test("Rechenbeispiele stimmen", () => {
  const nah = (a, b, m) => assert.ok(Math.abs(a - b) < 0.006, `${m}: ${a} ≠ ${b}`);
  // excel
  nah(-10000 + 6000 / 1.1 + 6050 / 1.21, 454.55, "NBW");
  // bewertung, buchen-abschluss
  nah(80000 * 0.9 + 1500 + 2500 - 0.02 * 72000, 74560, "Anschaffungskosten");
  nah((60000 / 5) * (9 / 12), 9000, "AfA");
  // kalkulation
  const mk = 200 * 1.2, fk = 100 * 2.2, hk = mk + fk, sk = hk * 1.16;
  nah(hk, 460, "HK"); nah(sk, 533.6, "SK"); nah(sk * 1.25, 667, "BVP"); nah(667 / 0.98, 680.61, "ZVP"); nah(680.61 / 0.9, 756.23, "LVP");
  // bwl-grundbegriffe
  nah(60 / 400, 0.15, "EKR"); nah(80 / 1000, 0.08, "GKR");
  // entscheidung: Tabelle gegen Regeln
  const m = [[100, 40, -20], [60, 50, 10], [30, 30, 25]], sm = [0, 1, 2].map((j) => Math.max(...m.map((z) => z[j])));
  assert.deepEqual(m.map((z) => Math.min(...z)), [-20, 10, 25]);
  assert.deepEqual(m.map((z) => Math.round(0.4 * Math.max(...z) + 0.6 * Math.min(...z))), [28, 30, 27]);
  assert.deepEqual(m.map((z) => Math.max(...z.map((v, j) => sm[j] - v))), [45, 40, 70]);
  assert.deepEqual(m.map((z) => Math.round(z[0] * 0.3 + z[1] * 0.5 + z[2] * 0.2)), [46, 45, 29]);
  // bestellmenge, produktion
  nah(Math.sqrt((200 * 7200 * 50) / (10 * 20)), 600, "Andler"); nah((600 / 2) * 10 * 0.2, 12 * 50, "Lager = Bestell");
  nah(24000 / 20, 1200, "Break-even");
  // aufsicht
  nah(17.6 / (200 * 0.35 + 150), 0.08, "CET1");
  // markt, elastizität, haushalt, marktformen
  nah(120 - 2 * 30, -30 + 3 * 30, "Marktgleichgewicht"); nah(120 - 40 - (-30 + 60), 50, "Überhang");
  nah(190 * 11, 2090, "Umsatz"); nah(3 * 10 + 6 * 5, 60, "Budget"); nah(0.5 * 40 * 40, 800, "Wohlfahrtsverlust");
  // vgr, islm
  nah(4000 + 150 - 800 - 350, 3000, "Volkseinkommen"); nah((0.75 / 0.25) * 10, 30, "Steuermultiplikator");
});

test("Schreibweise: kein Gedankenstrich-Minus, Prozent mit Leerzeichen, keine geraden Anführungszeichen im deutschen Text", () => {
  for (const [id, k] of ALLE) for (const t of texte({ ...k, abschnitte: k.abschnitte.map((a) => ({ ...a, b: a.b.map((b) => ({ ...b, code: undefined, formel: undefined })) })) })) {
    if (t.includes("\\") || !/[a-zäöü]{2}/.test(t)) continue;
    assert.ok(!/\d%/.test(t), `${id}: ${t.slice(0, 80)}`);
    assert.ok(!/\s-\s/.test(t), `${id}: ${t.slice(0, 80)}`);
    if (k.sprache !== "en") assert.ok(!t.includes('"'), `${id}: ${t.slice(0, 80)}`);
  }
});

test("Suche findet auch Wörter aus Tabellen, Beispielen und Fragen", () => {
  for (const [q, thema] of [["Hurwicz", "entscheidung"], ["LCR", "aufsicht"], ["SVERWEIS", "excel"], ["Kapitalerhaltungspuffer", "aufsicht"], ["Machtpromotor", "innovation"], ["Kritischer Pfad", "projekt"], ["Subsidiarity", "eu-recht"], ["$B$2", "excel"]]) {
    const t = suche(q);
    assert.ok(t.some((e) => e.thema === thema), `„${q}“ führt nicht zu ${thema}`);
    assert.ok(t.some((e) => (e.titel + e.text).toLowerCase().includes(q.toLowerCase().split(" ")[0])), `„${q}“ steht nicht im gezeigten Text`);
  }
});

test("Englische Kapitel sind auch mit deutschen Wörtern zu finden", () => {
  for (const [q, thema] of [["digitaler Euro", "zahlungsverkehr"], ["Falschgeld", "bargeld"], ["Anwendungsvorrang", "eu-recht"], ["Leitzins", "geldpolitik"]]) assert.ok(suche(q).some((e) => e.thema === thema), q);
  for (const [id, k] of Object.entries(KAPITEL)) if (k.sprache === "en") assert.ok(DEUTSCH[id], `${id}: deutsche Suchwörter fehlen`);
});

test("Zellbezüge bleiben Text und werden nicht als Formel gesetzt", () => {
  const h = inline("Bezug `$B$2` und `$B2`, aber $x^2$ ist eine Formel");
  assert.match(h, /<code>\$B\$2<\/code>/);
  assert.match(h, /<code>\$B2<\/code>/);
  assert.match(h, /katex/);
});
