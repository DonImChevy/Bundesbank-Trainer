// Jeder Generator, jede Stufe, viele Startwerte: Werte endlich, Musterlösung besteht die eigene Prüfung,
// alle Formeln lassen sich mit KaTeX setzen, gleiche Startwerte liefern gleiche Aufgaben.
import test from "node:test";
import assert from "node:assert/strict";
import katex from "../web/vendor/katex/katex.mjs";
import { erzeuge } from "../web/js/aufgabe.js";
import { TYP_IDS, ALLE_THEMEN, TYPEN } from "../web/js/module.js";
import { pruefeFeld, bewerte, anzeige, toleranz } from "../web/js/pruefen.js";
import { lies } from "../web/js/format.js";
import { LESEN } from "../web/js/inhalte/lesen.js";
import * as F from "../web/js/rechnen/fima.js";
import * as S from "../web/js/rechnen/statistik.js";

const SEEDS = 150;

for (const typ of TYP_IDS) {
  test(`Generator ${typ}`, () => {
    for (let stufe = 1; stufe <= 3; stufe++) {
      for (let seed = 1; seed <= SEEDS; seed++) {
        const a = erzeuge(typ, seed, stufe);
        const wo = `${typ} Stufe ${stufe} Seed ${seed}`;
        assert.ok(a.text && a.text.length > 20, `${wo}: Text`);
        assert.ok(a.gefragt.length >= 1, `${wo}: gefragt`);
        assert.ok(!/NaN|undefined|Infinity/.test(a.text), `${wo}: Text enthält ${a.text}`);
        for (const f of [...a.gefragt, ...a.kontrolle]) {
          if (f.art === "wahl") {
            assert.ok(f.optionen.some((o) => o.v === f.wert), `${wo}: Wahl ${f.key}`);
            continue;
          }
          assert.ok(Number.isFinite(f.wert), `${wo}: ${f.key} = ${f.wert}`);
          // Die angezeigte Musterlösung (gerundet) muss als richtig gelten.
          const roh = anzeige(f).match(/[−-]?[\d.,]*\d/)[0];
          const p = pruefeFeld(f, f.art === "prozent" ? roh + "%" : roh);
          assert.ok(p.status === "exakt" || p.status === "richtig", `${wo}: Musterlösung ${f.key} „${anzeige(f)}“ → ${p.status}`);
          if (f.art === "wkt") assert.ok(f.wert >= 0 && f.wert <= 1, `${wo}: Wahrscheinlichkeit ${f.wert}`);
        }
        for (const s of a.loesung) {
          assert.ok(!/NaN|undefined|Infinity/.test((s.t || "") + (s.f || "")), `${wo}: Lösungsschritt ${s.t} ${s.f}`);
          if (s.f) {
            try {
              katex.renderToString(s.f, { throwOnError: true, displayMode: true, strict: "ignore" });
            } catch (e) {
              assert.fail(`${wo}: KaTeX ${e.message}\n${s.f}`);
            }
          }
        }
        assert.ok(!a.neu, `${wo}: keine taugliche Aufgabe gefunden`);
        // Typische Denkfehler dürfen nie als richtig gelten
        for (const f of a.gefragt) {
          for (const x of f.fallen || []) {
            if (!Number.isFinite(x)) continue;
            const roh = f.art === "prozent" ? `${(x * 100).toFixed(6)}%` : x.toFixed(6);
            assert.equal(pruefeFeld(f, roh).status, "falsch", `${wo}: Denkfehler ${x} bei ${f.key} (Soll ${f.wert}) gilt als richtig`);
          }
          if (f.art === "wkt") assert.ok(f.wert >= 0.005 && f.wert <= 0.995, `${wo}: Wahrscheinlichkeit ${f.wert} zu klein/groß`);
          if (f.nichtNull) assert.ok(Math.abs(f.wert) > 2 * toleranz(f), `${wo}: Entscheidung hängt an Rundung`);
        }
        assert.deepEqual(JSON.stringify(erzeuge(typ, seed, stufe)), JSON.stringify(a), `${wo}: reproduzierbar`);
      }
    }
  });
}

test("Fachliche Stichproben gegen den Rechenkern", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const t = erzeuge("fm-tilgung", seed, 3);
    const plan = t.plan;
    const k = plan.findIndex((z) => Math.abs(z.tilgung - t.gefragt[0].wert) < 1e-6) + 1;
    assert.ok(k >= 3, "Tilgung Jahr k aus dem Plan");
    // T_k = T_1 · q^(k−1)
    const i = plan[0].zins / plan[0].anfang;
    assert.ok(Math.abs(plan[0].tilgung * (1 + i) ** (k - 1) - plan[k - 1].tilgung) < 1e-6);

    const n = erzeuge("st-normal", seed, 1);
    assert.ok(Math.abs(n.gefragt[0].wert - S.phiTabelle(n.kontrolle[0].wert)) < 1e-12);

    const z = erzeuge("fm-izf", seed, 2);
    const k1 = z.kontrolle[0].wert, k2 = z.kontrolle[1].wert;
    assert.ok(k1 >= 0 && k2 < 0, `IZF ${seed}: Versuchszinssätze umschließen die Nullstelle (${k1}, ${k2})`);
  }
  assert.ok(F.anf(0.05, 10) > 0);
});

test("Prüfen: Eingabeformate und Toleranz", () => {
  const e = { key: "x", art: "euro", wert: 16288.95 };
  assert.equal(pruefeFeld(e, "16.288,95").status, "exakt");
  assert.equal(pruefeFeld(e, "16288,95 €").status, "exakt");
  assert.equal(pruefeFeld(e, "16288.95").status, "exakt");
  assert.equal(pruefeFeld(e, "16.289").status, "richtig");
  assert.equal(pruefeFeld(e, "16300").status, "falsch");   // 11 € daneben: kein Rundungsfehler mehr
  assert.equal(pruefeFeld(e, "16400").status, "falsch");
  assert.equal(pruefeFeld(e, "").status, "leer");
  assert.equal(pruefeFeld(e, "abc").status, "unlesbar");
  const p = { key: "i", art: "prozent", wert: 0.0617 };
  assert.equal(pruefeFeld(p, "6,17").status, "exakt");
  assert.equal(pruefeFeld(p, "6,17 %").status, "exakt");
  assert.equal(pruefeFeld(p, "0,0617").status, "exakt");
  assert.equal(pruefeFeld(p, "6,2").status, "falsch");
  const w = { key: "p", art: "wkt", wert: 0.2461 };
  assert.equal(pruefeFeld(w, "0,2461").status, "exakt");
  assert.equal(pruefeFeld(w, "24,61 %").status, "exakt");
  assert.equal(pruefeFeld(w, "0,246").status, "richtig");
  assert.equal(pruefeFeld({ key: "n", art: "ganz", wert: 720 }, "720").status, "exakt");
  assert.equal(pruefeFeld({ key: "n", art: "ganz", wert: 720 }, "720,5").status, "falsch");
  const b = bewerte({ gefragt: [e, p], kontrolle: [] }, { x: "16288,95", i: "7" });
  assert.equal(b.richtig, false);
  assert.equal(b.teil, 1);
});

test("Englisches und deutsches Zahlformat", () => {
  const w = (t) => lies(t).werte;
  assert.deepEqual(w("0.125"), [0.125]);
  assert.deepEqual(w("1.645"), [1645, 1.645]);
  assert.deepEqual(w("5,040"), [5.04, 5040]);
  assert.deepEqual(w("1,234.56"), [1234.56]);
  assert.deepEqual(w("1.234,56"), [1234.56]);
  assert.deepEqual(w("308,915,776"), [308915776]);
  assert.deepEqual(w("1.000.000"), [1000000]);
  assert.deepEqual(w("12.5"), [12.5]);
  assert.deepEqual(w(",5"), [0.5]);
  assert.deepEqual(w("-3,42 €"), [-3.42]);
  assert.deepEqual(w("1.23.4"), []);
  assert.deepEqual(w("abc"), []);
  assert.equal(pruefeFeld({ art: "zahl", wert: 1.645, stellen: 3, tol: 0.011 }, "1.645").status, "exakt");
  assert.equal(pruefeFeld({ art: "ganz", wert: 5040 }, "5,040").status, "exakt");
  assert.equal(pruefeFeld({ art: "euro", wert: 1234.56 }, "1,234.56").status, "exakt");
  assert.equal(pruefeFeld({ art: "wkt", wert: 0.125 }, "0.125").status, "exakt");
  assert.equal(pruefeFeld({ art: "euro", wert: 16288.95, basis: 10000 }, "16.289").status, "richtig");
});

test("Lesebeispiele sind aussagekräftig", () => {
  for (const t of ALLE_THEMEN.filter((t) => t.typ)) {
    const [seed, stufe] = LESEN[t.id].beispiel || [7, 1];
    const a = erzeuge(t.typ, seed, stufe);
    assert.ok(!/in einer Tag|1 Reklamationen/.test(a.text), `${t.id}: Text`);
    for (const f of a.gefragt) if (f.art === "wkt") assert.ok(anzeige(f) !== "0,0000", `${t.id}: Beispiel mit 0,0000`);
  }
});

test("Jedes aktive Thema hat einen Lesetext mit gültigen Formeln", () => {
  for (const t of ALLE_THEMEN.filter((t) => t.typ)) {
    const l = LESEN[t.id];
    assert.ok(l, `Lesetext fehlt: ${t.id}`);
    assert.ok(TYPEN[t.typ], `Typ fehlt: ${t.typ}`);
    assert.ok(l.kern && l.formeln?.length && l.vorgehen?.length, `${t.id}: kern/formeln/vorgehen`);
    for (const f of l.formeln) katex.renderToString(f.tex, { throwOnError: true, displayMode: true, strict: "ignore" });
    for (const [de, en] of l.begriffe || []) assert.ok(de && en, `${t.id}: Begriffspaar`);
  }
});
