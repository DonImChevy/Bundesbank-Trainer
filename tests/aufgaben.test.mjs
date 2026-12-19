// Jeder Generator, jede Stufe, viele Startwerte: Werte endlich, Musterlösung besteht die eigene Prüfung,
// alle Formeln lassen sich mit KaTeX setzen, gleiche Startwerte liefern gleiche Aufgaben.
import test from "node:test";
import assert from "node:assert/strict";
import katex from "../web/vendor/katex/katex.mjs";
import { erzeuge } from "../web/js/aufgabe.js";
import { TYP_IDS, ALLE_THEMEN, TYPEN } from "../web/js/module.js";
import { pruefeFeld, bewerte, anzeige } from "../web/js/pruefen.js";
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
          const roh = anzeige(f).replace(/[^\d,.−-]/g, "");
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
  assert.equal(pruefeFeld(e, "16300").status, "richtig");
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
