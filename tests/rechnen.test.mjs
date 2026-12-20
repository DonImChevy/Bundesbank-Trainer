// Referenzwerte aus Standardtabellen (Zinstabellen, Φ-Tabelle) und Excel-Funktionen
// (BW, ZW, RMZ, NBW, IKV, NORM.S.VERT, BINOM.VERT, POISSON.VERT), von Hand nachgerechnet.
import test from "node:test";
import assert from "node:assert/strict";
import * as F from "../web/js/rechnen/fima.js";
import * as S from "../web/js/rechnen/statistik.js";

const nah = (a, b, eps = 1e-6, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg ?? ""} ${a} ≠ ${b}`);

test("Zinseszins und Abzinsen", () => {
  nah(F.endwert(10000, 0.05, 10), 16288.946267774, 1e-6);       // ZW(5%;10;0;-10000)
  nah(F.barwert(10000, 0.06, 5), 7472.581728, 1e-5);             // BW(6%;5;0;-10000)
  nah(F.abzinsungsfaktor(0.08, 3), 0.793832241, 1e-9);           // Tabelle: 0,793832
  nah(F.laufzeit(1000, 2000, 0.07), 10.244768, 1e-6);            // Verdopplung bei 7 %
  nah(F.zinssatz(5000, 5832, 2), 0.08, 1e-12);                   // 5000·1,08² = 5832
});

test("Unterjährige Verzinsung", () => {
  nah(F.effektivzins(0.06, 12), 0.0616778118645, 1e-12);         // monatlich 6 % nominal
  nah(F.effektivzins(0.04, 4), 0.04060401, 1e-12);
  nah(F.endwertUnterjaehrig(1000, 0.06, 12, 1), 1061.677811864, 1e-8);
  nah(F.konformerZins(0.1025, 2), 0.05, 1e-12);                  // 1,05² = 1,1025
  nah(F.zinsenLinear(3600, 0.05, 90), 45, 1e-12);
});

test("Renten- und Annuitätenfaktoren", () => {
  nah(F.anf(0.05, 10), 0.129504575, 1e-9);                       // Tabelle: 0,129505
  nah(F.rbf(0.08, 5), 3.992710037, 1e-9);                        // Tabelle: 3,992710
  nah(F.anf(0.08, 5) * F.rbf(0.08, 5), 1, 1e-12);
  nah(F.ref(0.05, 3), 3.1525, 1e-12);
  nah(-100000 * F.anf(0.06, 5) * -1, 23739.64004, 1e-4);         // RMZ(6%;5;100000)
});

test("Kapitalwert, Annuität, interner Zinsfuß", () => {
  // NBW(10%; 3000; 4000; 5000) − 10000 = −210,37
  nah(F.kapitalwert(10000, [3000, 4000, 5000], 0.1), -210.368144252, 1e-6);
  nah(F.kapitalwert(100, [110], 0.1), 0, 1e-12);
  // IKV(−1000; 500; 400; 300) = 10,6517 %
  nah(F.izfExakt(1000, [500, 400, 300]), 0.106517, 1e-6);
  nah(F.izfExakt(1000, [0, 1210]), 0.1, 1e-10);
  // Interpolation: KW(6 %) und KW(12 %) für das IKV-Beispiel
  const k1 = F.kapitalwert(1000, [500, 400, 300], 0.06);
  const k2 = F.kapitalwert(1000, [500, 400, 300], 0.12);
  const r = F.izfInterpolation(0.06, k1, 0.12, k2);
  assert.ok(r > 0.106 && r < 0.11, "Interpolation liegt leicht über dem exakten Wert");
  nah(F.annuitaetInvestition(10000, [3000, 4000, 5000], 0.1), -210.368144252 * F.anf(0.1, 3), 1e-9);
});

test("Tilgungsplan", () => {
  const a = F.tilgungsplan(100000, 0.06, 5);
  nah(a[0].zins, 6000, 1e-9);
  nah(a[0].rate, 23739.64004, 1e-4);
  nah(a[0].tilgung, 17739.64004, 1e-4);
  nah(a[4].ende, 0, 1e-6);
  a.forEach((z) => nah(z.rate, a[0].rate, 1e-8, "Annuität konstant"));
  const r = F.tilgungsplan(60000, 0.05, 4, "raten");
  assert.deepEqual(r.map((z) => z.tilgung), [15000, 15000, 15000, 15000]);
  assert.deepEqual(r.map((z) => z.zins), [3000, 2250, 1500, 750]);
  nah(r[3].ende, 0, 1e-9);
});

test("Stückzinsen act/act", () => {
  // 2,5 % auf 10.000 €, letzter Kupon 15.02.2027, Valuta 01.06.2027: 106 Tage / 365
  const s = F.stueckzinsen(10000, 0.025, "2027-02-15", "2027-06-01");
  assert.equal(s.zinstage, 106);
  assert.equal(s.periodentage, 365);
  nah(s.betrag, 72.6027397, 1e-6);
  // Schaltjahr in der Periode: 15.08.2027–15.08.2028 = 366 Tage
  assert.equal(F.stueckzinsen(1000, 0.01, "2027-08-15", "2027-09-15").periodentage, 366);
  assert.equal(F.runde(1.005, 2), 1.01);
  assert.equal(F.runde(-2.675, 2), -2.68);
});

test("Lage- und Streuungsmaße", () => {
  const x = [2, 4, 4, 4, 5, 5, 7, 9];
  assert.equal(S.mittelwert(x), 5);
  assert.equal(S.median(x), 4.5);
  assert.deepEqual(S.modus(x), [4]);
  assert.equal(S.varianz(x), 4);
  assert.equal(S.standardabweichung(x), 2);
  nah(S.stichprobenvarianz(x), 32 / 7, 1e-12);
  assert.equal(S.median([3, 1, 2]), 2);
  assert.equal(S.spannweite(x), 7);
});

test("Kombinatorik", () => {
  assert.equal(S.fakultaet(5), 120);
  assert.equal(S.nk(49, 6), 13983816);
  assert.equal(S.variationOhne(10, 3), 720);
  assert.equal(S.variationMit(10, 4), 10000);
  assert.equal(S.kombinationMit(3, 2), 6);
  assert.equal(S.nk(5, 7), 0);
});

test("Binomial- und Poissonverteilung", () => {
  nah(S.binomP(10, 0.5, 5), 0.24609375, 1e-12);                  // BINOM.VERT(5;10;0,5;0)
  nah(S.binomBis(10, 0.3, 2), 0.3827827864, 1e-9);               // BINOM.VERT(2;10;0,3;1)
  nah(S.poissonP(2, 3), 0.180447044, 1e-9);                      // POISSON.VERT(3;2;0)
  nah(S.poissonBis(3, 2), 0.423190081, 1e-9);                    // POISSON.VERT(2;3;1)
  const ev = S.diskretEV([0, 1, 2], [0.25, 0.5, 0.25]);
  nah(ev.e, 1, 1e-12); nah(ev.v, 0.5, 1e-12);
});

test("Normalverteilung", () => {
  nah(S.phi(0), 0.5, 1e-15);
  nah(S.phi(1.96), 0.9750021049, 1e-9);
  nah(S.phi(-1), 0.1586552539, 1e-9);
  nah(S.phi(3.5), 0.9997673709, 1e-8);
  nah(S.phi(5), 0.9999997133, 1e-8);
  assert.equal(S.phiTabelle(1.64), 0.9495);
  assert.equal(S.phiTabelle(1.65), 0.9505);
  assert.equal(S.phiTabelle(-0.5), 0.3085);
  assert.equal(S.phiTabelle(2.33), 0.9901);
  nah(S.phiInvers(0.975), 1.959963985, 1e-8);
  assert.equal(S.quantilKlausur(0.95), 1.645);
  assert.equal(S.quantilKlausur(0.05), -1.645);
  assert.equal(S.quantilKlausur(0.975), 1.96);
  assert.equal(S.quantilKlausur(0.99), 2.33);
  assert.equal(S.quantilKlausur(0.9), 1.28);
  assert.equal(S.quantilKlausur(0.8), 0.84);
  assert.equal(S.quantilKlausur(0.75), 0.67);
  assert.equal(S.quantilKlausur(0.9999), 3.72);
});

test("Rentenrechnung und Tageszählung", () => {
  nah(F.rentenendwert(1000, 0.05, 3), 3152.5, 1e-9);                 // ZW(5%;3;-1000)
  nah(F.rentenendwert(1000, 0.05, 3, true), 3310.125, 1e-9);         // ZW(5%;3;-1000;;1)
  nah(F.rentenbarwert(1000, 0.08, 5), 3992.710037, 1e-6);            // BW(8%;5;-1000)
  nah(F.rentenbarwert(1000, 0.08, 5, true), 4312.126840, 1e-6);      // BW(8%;5;-1000;;1)
  assert.equal(F.tage30360("2027-03-15", "2027-06-15"), 90);
  assert.equal(F.tage30360("2027-01-10", "2027-03-05"), 55);
  assert.equal(F.tage30360("2027-05-31", "2027-07-31"), 60);
  assert.equal(F.tage30360("2027-11-20", "2028-02-10"), 80);
  assert.equal(F.tageAct("2027-03-15", "2027-06-15"), 92);
  nah(F.zinsenLinear(100000, 0.03, 92, 360), 766.666667, 1e-6);
});
