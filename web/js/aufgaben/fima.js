// Aufgabengeneratoren Finanzmathematik (G1-3). Jede Lösung wird aus dem Rechenkern berechnet.
// Rückgabe: { text, tabelle?, gefragt[], kontrolle[], loesung[{t, f}], merke?, plan?, neu? }
// Felder: basis = Summe der Beträge, die in der Handrechnung mit einem gerundeten Faktor multipliziert werden (Toleranz),
//         fallen = Ergebnisse typischer Denkfehler (die Aufgabe wird neu gezogen, wenn eines davon als richtig gälte),
//         nichtNull = Entscheidung hängt am Vorzeichen (Aufgabe wird neu gezogen, wenn das Ergebnis fast 0 ist).
import * as F from "../rechnen/fima.js";
import { zahl, euro, pz, tz, tzk, te, tp, tq, datumDe } from "../format.js";

const S = (t, f) => ({ t, f });
const feld = (key, label, art, wert, extra = {}) => ({ key, label, art, wert, ...extra });
const zinsWahl = (r, lo = 1, hi = 8, schritt = 0.25) => r.stufe(lo * 100, hi * 100, schritt * 100) / 10000;
const betrag = (r, lo, hi, schritt) => r.stufe(lo, hi, schritt);
const JA_NEIN = [{ v: "ja", t: "Ja, vorteilhaft" }, { v: "nein", t: "Nein, nicht vorteilhaft" }];
const summe = (xs) => xs.reduce((a, b) => a + b, 0);
const jahre = (n) => `${n} ${n === 1 ? "Jahr" : "Jahre"}`;

// ---------------------------------------------------------------- Aufzinsen
export function zinseszins(r, stufe) {
  if (stufe === 1) {
    const k0 = betrag(r, 1000, 50000, 500), i = zinsWahl(r), n = r.int(2, 12);
    const qn = (1 + i) ** n, kn = F.endwert(k0, i, n);
    return {
      text: `Ein Sparer legt ${euro(k0)} für ${n} Jahre zu ${pz(i)} p. a. an. Die Zinsen werden jährlich gutgeschrieben und mitverzinst.\nWie hoch ist das Guthaben nach ${n} Jahren?`,
      gefragt: [feld("kn", `Guthaben nach ${n} Jahren (K${sub(n)})`, "euro", kn, { basis: k0, fallen: [k0 * (1 + i * n), k0 * (1 + i) ** (n - 1), k0 * (1 + i) ** (n + 1)] })],
      kontrolle: [feld("qn", `Aufzinsungsfaktor q${sup(n)}`, "zahl", qn, { stellen: 6 })],
      loesung: [
        S("Formel für den Endwert bei Zinseszins:", `K_n = K_0 \\cdot q^n \\quad\\text{mit}\\quad q = 1 + i`),
        S("Zinsfaktor bestimmen:", `q = 1 + ${tzk(i, 4)} = ${tq(i)}`),
        S("Aufzinsungsfaktor ausrechnen:", `q^{${n}} = ${tq(i)}^{${n}} = ${tz(qn, 6)}`),
        S("Einsetzen:", `K_{${n}} = ${te(k0)} \\cdot ${tz(qn, 6)} = \\mathbf{${te(kn)}}`),
      ],
      merke: "Zinseszins heißt: Jedes Jahr wird das bisherige Guthaben mit q multipliziert – n Jahre also mit qⁿ.",
    };
  }
  if (stufe === 2) {
    const k0 = betrag(r, 2000, 40000, 1000), i1 = zinsWahl(r, 1, 4), i2 = zinsWahl(r, 3, 7);
    const n1 = r.int(2, 5), n2 = r.int(2, 6);
    const k1 = F.endwert(k0, i1, n1), k2 = F.endwert(k1, i2, n2);
    return {
      neu: Math.abs(i1 - i2) < 0.005,
      text: `Ein Kunde legt ${euro(k0)} an. Die Bank zahlt in den ersten ${n1} Jahren ${pz(i1)} p. a., danach für weitere ${n2} Jahre ${pz(i2)} p. a. (jährliche Zinsgutschrift, Zinseszins).\nÜber welchen Betrag verfügt der Kunde nach ${n1 + n2} Jahren?`,
      gefragt: [feld("kn", `Guthaben nach ${n1 + n2} Jahren`, "euro", k2, { basis: k0 + k1, fallen: [F.endwert(k0, i1, n1 + n2), F.endwert(k0, i2, n1 + n2), F.endwert(k0, (i1 + i2) / 2, n1 + n2)] })],
      kontrolle: [feld("k1", `Guthaben nach ${n1} Jahren`, "euro", k1, { basis: k0 })],
      loesung: [
        S("Bei wechselndem Zinssatz wird abschnittsweise aufgezinst – jeder Abschnitt mit seinem eigenen q.", `K_n = K_0 \\cdot q_1^{n_1} \\cdot q_2^{n_2}`),
        S(`Abschnitt 1 (${n1} Jahre zu ${pz(i1)}):`, `K_{${n1}} = ${te(k0)} \\cdot ${tq(i1)}^{${n1}} = ${te(k1)}`),
        S(`Abschnitt 2 (${n2} Jahre zu ${pz(i2)}):`, `K_{${n1 + n2}} = ${te(k1)} \\cdot ${tq(i2)}^{${n2}} = \\mathbf{${te(k2)}}`),
      ],
      merke: "Das Ergebnis des ersten Abschnitts ist das Anfangskapital des zweiten.",
    };
  }
  // Stufe 3: Zinssatz oder Laufzeit gesucht
  if (r.janein()) {
    const k0 = betrag(r, 2000, 30000, 1000), i = zinsWahl(r, 1.5, 7, 0.25), n = r.int(3, 10);
    const kn = F.runde(F.endwert(k0, i, n), 2);
    const iw = F.zinssatz(k0, kn, n);
    return {
      text: `Eine Anlage von ${euro(k0)} wächst in ${n} Jahren mit Zinseszins auf ${euro(kn)} an.\nZu welchem Jahreszinssatz wurde das Geld angelegt?`,
      gefragt: [feld("i", "Zinssatz p. a.", "prozent", iw, { tol: 0.0002, fallen: [(kn / k0 - 1) / n] })],
      kontrolle: [feld("q", "Zinsfaktor q", "zahl", 1 + iw, { stellen: 6 })],
      loesung: [
        S("Endwertformel nach q umstellen:", `K_n = K_0 \\cdot q^n \\;\\Rightarrow\\; q = \\sqrt[n]{\\frac{K_n}{K_0}}`),
        S("Einsetzen:", `q = \\sqrt[${n}]{\\frac{${tz(kn)}}{${tz(k0)}}} = \\sqrt[${n}]{${tz(kn / k0, 6)}} = ${tz(1 + iw, 6)}`),
        S("Zinssatz ablesen:", `i = q - 1 = ${tz(iw, 6)} \\approx \\mathbf{${tp(iw)}}`),
      ],
      merke: "Die n-te Wurzel rechnet der Taschenrechner als „hoch (1/n)“.",
    };
  }
  const k0 = betrag(r, 1000, 20000, 500), i = zinsWahl(r, 2, 8, 0.5);
  const faktor = r.wahl([1.5, 2, 2.5, 3]);
  const kn = k0 * faktor, n = F.laufzeit(k0, kn, i);
  return {
    text: `Wie viele Jahre dauert es, bis ${euro(k0)} bei ${pz(i)} p. a. (Zinseszins) auf ${euro(kn)} angewachsen sind?\nGib das Ergebnis auf zwei Nachkommastellen an.`,
    gefragt: [feld("n", "Laufzeit in Jahren", "zahl", n, { stellen: 2, tol: 0.011, einheit: "Jahre", fallen: [(faktor - 1) / i] })],
    kontrolle: [feld("lnq", "ln(q)", "zahl", Math.log(1 + i), { stellen: 6 })],
    loesung: [
      S("Endwertformel nach n umstellen (logarithmieren):", `K_n = K_0 \\cdot q^n \\;\\Rightarrow\\; n = \\frac{\\ln(K_n / K_0)}{\\ln q}`),
      S("Einsetzen:", `n = \\frac{\\ln(${tz(kn)} / ${tz(k0)})}{\\ln ${tq(i)}} = \\frac{\\ln ${tzk(faktor, 2)}}{\\ln ${tq(i)}} = \\frac{${tz(Math.log(faktor), 6)}}{${tz(Math.log(1 + i), 6)}}`),
      S("Ergebnis:", `n \\approx \\mathbf{${tz(n, 2)}\\ \\text{Jahre}}`),
    ],
    merke: "Gesucht im Exponenten → logarithmieren. Welcher Logarithmus (ln oder lg) ist egal, solange oben und unten derselbe steht.",
  };
}

// ---------------------------------------------------------------- Abzinsen
export function abzinsen(r, stufe) {
  if (stufe === 1) {
    const kn = betrag(r, 5000, 100000, 1000), i = zinsWahl(r), n = r.int(2, 10);
    const af = F.abzinsungsfaktor(i, n), k0 = F.barwert(kn, i, n);
    return {
      text: `In ${n} Jahren wird eine Zahlung von ${euro(kn)} fällig. Der Kalkulationszinssatz beträgt ${pz(i)} p. a.\nWie hoch ist der Barwert der Zahlung heute?`,
      gefragt: [feld("k0", "Barwert K₀", "euro", k0, { basis: kn, fallen: [kn * (1 - i) ** n, kn / (1 + i * n), kn * (1 - i * n), F.barwert(kn, i, n - 1), F.barwert(kn, i, n + 1)] })],
      kontrolle: [feld("af", `Abzinsungsfaktor q⁻${sup(n)}`, "zahl", af, { stellen: 6 })],
      loesung: [
        S("Abzinsen ist die Umkehrung des Aufzinsens:", `K_0 = \\frac{K_n}{q^n} = K_n \\cdot q^{-n}`),
        S("Abzinsungsfaktor:", `q^{-${n}} = \\frac{1}{${tq(i)}^{${n}}} = ${tz(af, 6)}`),
        S("Einsetzen:", `K_0 = ${te(kn)} \\cdot ${tz(af, 6)} = \\mathbf{${te(k0)}}`),
      ],
      merke: "Der Barwert ist immer kleiner als der spätere Betrag – Geld heute ist mehr wert als Geld morgen.",
    };
  }
  if (stufe === 2) {
    const i = zinsWahl(r, 2, 8, 0.5);
    const n1 = r.int(1, 3), n2 = n1 + r.int(1, 4);
    const z1 = betrag(r, 2000, 20000, 500), z2 = betrag(r, 2000, 30000, 500);
    const b1 = F.barwert(z1, i, n1), b2 = F.barwert(z2, i, n2), sum = b1 + b2;
    return {
      text: `Ein Schuldner bietet an, ${euro(z1)} in ${jahre(n1).replace("Jahre", "Jahren")} und ${euro(z2)} in ${n2} Jahren zu zahlen. Kalkulationszinssatz: ${pz(i)} p. a.\nWelchen Betrag müsste er heute zahlen, damit beide Angebote gleichwertig sind?`,
      gefragt: [feld("k0", "Barwert beider Zahlungen", "euro", sum, { basis: z1 + z2, fallen: [F.barwert(z1 + z2, i, n2), F.barwert(z1 + z2, i, n1)] })],
      kontrolle: [feld("b1", `Barwert der Zahlung in ${n1} J.`, "euro", b1, { basis: z1 }), feld("b2", `Barwert der Zahlung in ${n2} J.`, "euro", b2, { basis: z2 })],
      loesung: [
        S("Zahlungen zu verschiedenen Zeitpunkten darf man nur vergleichen oder addieren, wenn sie auf denselben Zeitpunkt bezogen sind – hier t = 0.", `K_0 = \\frac{Z_1}{q^{${n1}}} + \\frac{Z_2}{q^{${n2}}}`),
        S("Erste Zahlung abzinsen:", `\\frac{${tz(z1)}}{${tq(i)}^{${n1}}} = ${te(b1)}`),
        S("Zweite Zahlung abzinsen:", `\\frac{${tz(z2)}}{${tq(i)}^{${n2}}} = ${te(b2)}`),
        S("Summe:", `K_0 = ${te(b1)} + ${te(b2)} = \\mathbf{${te(sum)}}`),
      ],
      merke: "Erst auf einen gemeinsamen Zeitpunkt bringen, dann addieren.",
    };
  }
  // Stufe 3: Zeitwert zu einem Zeitpunkt zwischen den Zahlungen
  const i = zinsWahl(r, 2, 7, 0.5);
  const t1 = r.int(0, 2), t2 = t1 + r.int(3, 6), t = r.int(t1 + 1, t2 - 1);
  const z1 = betrag(r, 3000, 20000, 1000), z2 = betrag(r, 3000, 20000, 1000);
  const w1 = z1 * (1 + i) ** (t - t1), w2 = z2 * (1 + i) ** -(t2 - t), sum = w1 + w2;
  return {
    text: `Zahlungsstrom: ${euro(z1)} im Zeitpunkt t = ${t1} und ${euro(z2)} im Zeitpunkt t = ${t2}. Zinssatz ${pz(i)} p. a.\nWelchen Wert hat der Zahlungsstrom im Zeitpunkt t = ${t}?`,
    gefragt: [feld("kt", `Zeitwert in t = ${t}`, "euro", sum, { basis: z1 + z2, fallen: [z1 + z2, z1 * (1 + i) ** -(t - t1) + z2 * (1 + i) ** (t2 - t)] })],
    kontrolle: [feld("w1", `Erste Zahlung, bewertet in t = ${t}`, "euro", w1, { basis: z1 }), feld("w2", `Zweite Zahlung, bewertet in t = ${t}`, "euro", w2, { basis: z2 })],
    loesung: [
      S("Zahlungen vor dem Bezugszeitpunkt werden aufgezinst, Zahlungen danach abgezinst.", `K_t = Z_1 \\cdot q^{t - t_1} + Z_2 \\cdot q^{-(t_2 - t)}`),
      S(`Erste Zahlung ${jahre(t - t1)} aufzinsen:`, `${tz(z1)} \\cdot ${tq(i)}^{${t - t1}} = ${te(w1)}`),
      S(`Zweite Zahlung ${jahre(t2 - t)} abzinsen:`, `${tz(z2)} \\cdot ${tq(i)}^{-${t2 - t}} = ${te(w2)}`),
      S("Summe:", `K_{${t}} = \\mathbf{${te(sum)}}`),
    ],
    merke: "Zeitstrahl skizzieren: Pfeile nach rechts = aufzinsen (· qⁿ), nach links = abzinsen (: qⁿ).",
  };
}

// ---------------------------------------------------------------- Unterjährige Verzinsung
const PERIODEN = [
  { m: 2, wort: "halbjährlich", periode: "Halbjahr" },
  { m: 4, wort: "vierteljährlich", periode: "Quartal" },
  { m: 12, wort: "monatlich", periode: "Monat" },
];
export function unterjaehrig(r, stufe) {
  const P = r.wahl(PERIODEN);
  if (stufe === 1) {
    const k0 = betrag(r, 1000, 30000, 500), i = zinsWahl(r, 1, 8, 0.5), n = r.int(1, 6);
    const ip = i / P.m, perioden = P.m * n, kn = F.endwertUnterjaehrig(k0, i, P.m, n);
    return {
      text: `${euro(k0)} werden ${jahre(n)} angelegt. Der nominelle Jahreszins beträgt ${pz(i)}, die Zinsen werden ${P.wort} gutgeschrieben (relativer Periodenzins).\nWie hoch ist das Endkapital?`,
      gefragt: [feld("kn", "Endkapital", "euro", kn, { basis: k0, fallen: [F.endwert(k0, i, n), k0 * (1 + i * n), k0 * (1 + ip) ** n] })],
      kontrolle: [feld("ip", `Zinssatz je ${P.periode}`, "prozent", ip, { stellen: 4 }), feld("np", "Anzahl Zinsperioden", "ganz", perioden)],
      loesung: [
        S("Bei unterjähriger Verzinsung wird mit dem Periodenzins i/m über m · n Perioden aufgezinst:", `K_n = K_0 \\cdot \\left(1 + \\frac{i}{m}\\right)^{m \\cdot n}`),
        S(`Periodenzins (m = ${P.m}):`, `\\frac{i}{m} = \\frac{${tp(i)}}{${P.m}} = ${tp(ip, 4)}`),
        S("Anzahl der Perioden:", `m \\cdot n = ${P.m} \\cdot ${n} = ${perioden}`),
        S("Einsetzen:", `K_{${n}} = ${te(k0)} \\cdot ${tzk(1 + ip, 8)}^{${perioden}} = \\mathbf{${te(kn)}}`),
      ],
      merke: "Je öfter im Jahr Zinsen gutgeschrieben werden, desto höher das Endkapital (Zinseszins innerhalb des Jahres).",
    };
  }
  if (stufe === 2) {
    const i = zinsWahl(r, 2, 12, 0.5), eff = F.effektivzins(i, P.m), qm = (1 + i / P.m) ** P.m;
    return {
      text: `Ein Kredit wird mit nominal ${pz(i)} p. a. verzinst, die Zinsen werden ${P.wort} belastet.\nWie hoch ist der effektive Jahreszins? (auf zwei Nachkommastellen in %)`,
      gefragt: [feld("ieff", "Effektiver Jahreszins", "prozent", eff, { fallen: [i] })],
      kontrolle: [feld("qm", `Faktor (1 + i/m)^${P.m}`, "zahl", qm, { stellen: 6 })],
      loesung: [
        S("Der effektive Jahreszins ist der Zins, der bei jährlicher Verzinsung dasselbe Ergebnis liefert:", `i_{\\text{eff}} = \\left(1 + \\frac{i}{m}\\right)^{m} - 1`),
        S("Einsetzen:", `i_{\\text{eff}} = \\left(1 + \\frac{${tzk(i, 4)}}{${P.m}}\\right)^{${P.m}} - 1 = ${tz(qm, 6)} - 1`),
        S("Ergebnis:", `i_{\\text{eff}} = ${tz(eff, 6)} \\approx \\mathbf{${tp(eff)}}`),
      ],
      merke: "Effektivzins > Nominalzins, sobald unterjährig verzinst wird.",
    };
  }
  const ieff = zinsWahl(r, 2, 9, 0.5), ik = F.konformerZins(ieff, P.m);
  return {
    text: `Eine Bank möchte ${P.wort} Zinsen gutschreiben, aber effektiv genau ${pz(ieff)} p. a. bieten.\nWelchen Zinssatz muss sie je ${P.periode} ansetzen (konformer Zins)? Gib das Ergebnis in % mit vier Nachkommastellen an.`,
    gefragt: [feld("ik", `Konformer Zins je ${P.periode}`, "prozent", ik, { stellen: 4, tol: 0.000002, fallen: [ieff / P.m] })],
    kontrolle: [],
    loesung: [
      S("Konformer Zins: m Perioden mit i_k sollen genau ein Jahr mit i_eff ergeben.", `(1 + i_k)^{m} = 1 + i_{\\text{eff}} \\;\\Rightarrow\\; i_k = \\sqrt[m]{1 + i_{\\text{eff}}} - 1`),
      S("Einsetzen:", `i_k = \\sqrt[${P.m}]{${tq(ieff)}} - 1 = ${tz(1 + ik, 8)} - 1`),
      S("Ergebnis:", `i_k \\approx \\mathbf{${tp(ik, 4)}}`),
      S(`Zum Vergleich der relative Zins: ${pz(ieff)} ÷ ${P.m} = ${pz(ieff / P.m, 4)} – er wäre zu hoch, weil Zinseszins innerhalb des Jahres entsteht.`),
    ],
    merke: "Relativer Zins = i/m (teilt einfach). Konformer Zins = m-te Wurzel (berücksichtigt den Zinseszins).",
  };
}

// ---------------------------------------------------------------- Lineare Verzinsung mit Tageszählung
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
function datumZiehen(r, jahr, monatVon = 1, monatBis = 12) {
  const m = r.int(monatVon, monatBis), t = r.int(1, 28);
  return `${jahr}-${String(m).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
export function linear(r, stufe) {
  const jahr = r.wahl([2027, 2028]);
  const von = datumZiehen(r, jahr, 1, 8);
  let bis = datumZiehen(r, jahr, 2, 12);
  if (bis <= von) bis = `${jahr + 1}${bis.slice(4)}`;
  const k = betrag(r, 10000, 500000, 5000), i = zinsWahl(r, 1, 5, 0.05);
  const act = F.tageAct(von, bis), d30 = F.tage30360(von, bis);
  if (stufe === 1 || stufe === 3) {
    const z = F.zinsenLinear(k, i, act, 360);
    if (stufe === 3) {
      const zr = F.runde(z, 2);
      const iw = (zr * 360) / (k * act);
      return {
        neu: act < 30 || act > 360,
        text: `Eine Bank legt ${euro(k, 0)} als Termingeld vom ${datumDe(von)} bis zum ${datumDe(bis)} an und erhält dafür ${euro(zr)} Zinsen (Zinsmethode act/360, keine Zinseszinsen).\nZu welchem Zinssatz p. a. wurde das Geld angelegt?`,
        gefragt: [feld("i", "Zinssatz p. a.", "prozent", iw, { tol: 0.00011, fallen: [(zr * 365) / (k * act), (zr * 360) / (k * d30)] })],
        kontrolle: [feld("t", "Zinstage", "ganz", act, { einheit: "Tage" })],
        loesung: [
          S("Zinsformel nach i umstellen:", `Z = K \\cdot i \\cdot \\frac{t}{360} \\;\\Rightarrow\\; i = \\frac{Z \\cdot 360}{K \\cdot t}`),
          S(`Zinstage act: vom ${datumDe(von)} bis ${datumDe(bis)} = ${act} tatsächliche Tage (erster Tag zählt, letzter nicht).`),
          S("Einsetzen:", `i = \\frac{${tz(zr)} \\cdot 360}{${tz(k, 0)} \\cdot ${act}} = ${tz(iw, 6)} \\approx \\mathbf{${tp(iw)}}`),
        ],
        merke: "Bei act/360 hat das Jahr nur 360 Tage – ein volles Kalenderjahr bringt deshalb etwas mehr als den Nominalzins.",
      };
    }
    return {
      neu: act < 30 || act > 360,
      text: `Ein Kreditinstitut legt ${euro(k, 0)} als Termingeld zu ${pz(i)} p. a. an, vom ${datumDe(von)} bis zum ${datumDe(bis)}. Es gilt die Zinsmethode act/360 (Euro-Geldmarkt), keine Zinseszinsen.\nWie hoch sind die Zinsen?`,
      gefragt: [feld("z", "Zinsen", "euro", z, { fallen: [F.zinsenLinear(k, i, act, 365), F.zinsenLinear(k, i, d30, 360), F.zinsenLinear(k, i, act + 1, 360)] })],
      kontrolle: [feld("t", "Zinstage", "ganz", act, { einheit: "Tage" })],
      loesung: [
        S("Lineare (einfache) Verzinsung für einen Teil des Jahres:", `Z = K \\cdot i \\cdot \\frac{t}{360}`),
        S(`Zinstage act: tatsächliche Kalendertage vom ${datumDe(von)} bis ${datumDe(bis)} = ${act} Tage (erster Tag zählt, letzter nicht).`),
        S("Einsetzen:", `Z = ${tz(k, 0)} \\cdot ${tzk(i, 4)} \\cdot \\frac{${act}}{360} = \\mathbf{${te(z)}}`),
      ],
      merke: "act/360: Tage echt zählen, aber durch 360 teilen – Standard am Euro-Geldmarkt (€STR, EURIBOR, Geschäfte des Eurosystems).",
    };
  }
  const z = F.zinsenLinear(k, i, d30, 360);
  const [j1, m1, t1] = von.split("-").map(Number), [j2, m2, t2] = bis.split("-").map(Number);
  return {
    neu: d30 < 30 || d30 > 360,
    text: `Ein Darlehen über ${euro(k, 0)} wird vom ${datumDe(von)} bis zum ${datumDe(bis)} mit ${pz(i)} p. a. verzinst. Die Zinsen werden nach der deutschen kaufmännischen Methode (30/360) berechnet.\nWie viele Zinstage ergeben sich und wie hoch sind die Zinsen?`,
    gefragt: [feld("t", "Zinstage", "ganz", d30, { einheit: "Tage" }), feld("z", "Zinsen", "euro", z, { fallen: [F.zinsenLinear(k, i, act, 360)] })],
    kontrolle: [],
    loesung: [
      S("30/360: Jeder Monat hat 30 Tage, das Jahr 360 Tage.", `t = 360 \\cdot (J_2 - J_1) + 30 \\cdot (M_2 - M_1) + (T_2 - T_1)`),
      S(`Vom ${t1}. ${MONATE[m1 - 1]} ${j1} bis zum ${t2}. ${MONATE[m2 - 1]} ${j2}:`, `t = 360 \\cdot ${j2 - j1} + 30 \\cdot (${m2} - ${m1}) + (${t2} - ${t1}) = \\mathbf{${d30}}\\ \\text{Tage}`),
      S("Zinsen:", `Z = ${tz(k, 0)} \\cdot ${tzk(i, 4)} \\cdot \\frac{${d30}}{360} = \\mathbf{${te(z)}}`),
      S(`Zum Vergleich act/360: ${act} tatsächliche Tage → ${euro(F.zinsenLinear(k, i, act, 360))}.`),
    ],
    merke: "30/360: Der 31. zählt wie der 30.; die Zahl der Monate × 30 plus die Differenz der Tage.",
  };
}

// ---------------------------------------------------------------- Stückzinsen
const KUPONTERMINE = ["01-15", "02-15", "03-01", "04-15", "05-15", "07-04", "08-15", "10-01", "11-15"];
function plusTage(iso, tage) {
  return new Date(F.datum(iso) + tage * 86400000).toISOString().slice(0, 10);
}
/** Valuta auf einen Bankarbeitstag legen (Sa/So → Montag; Feiertage vereinfacht unberücksichtigt) */
function arbeitstag(iso) {
  const tag = new Date(F.datum(iso)).getUTCDay();
  return tag === 6 ? plusTage(iso, 2) : tag === 0 ? plusTage(iso, 1) : iso;
}
export function stueckzinsen(r, stufe) {
  const jahr = r.wahl([2026, 2027, 2028]);
  const termin = r.wahl(KUPONTERMINE);
  const letzter = `${jahr}-${termin}`;
  const valuta = arbeitstag(plusTage(letzter, r.int(20, 330)));
  const nenn = betrag(r, 10000, 100000, 5000), kupon = r.stufe(50, 450, 25) / 10000;
  const s = F.stueckzinsen(nenn, kupon, letzter, valuta);
  const [, mm, dd] = letzter.split("-");
  const schritte = [
    S("Stückzinsen = Zinsen seit dem letzten Kupontermin, die der Käufer dem Verkäufer vergütet (Methode act/act, Standard bei Bundeswertpapieren):", `\\text{StZ} = \\text{Nennwert} \\cdot \\text{Kupon} \\cdot \\frac{\\text{Zinstage}}{\\text{Tage der Kuponperiode}}`),
    S(`Zinstage: vom letzten Kupontermin ${datumDe(letzter)} (einschließlich) bis zur Valuta ${datumDe(valuta)} (ausschließlich) = ${s.zinstage} Tage.`),
    S(`Kuponperiode: ${datumDe(letzter)} bis ${datumDe(s.naechster)} = ${s.periodentage} Tage${s.periodentage === 366 ? " (Schaltjahr – der 29. Februar liegt in der Periode)" : ""}.`),
    S("Einsetzen:", `\\text{StZ} = ${te(nenn, 0)} \\cdot ${tp(kupon)} \\cdot \\frac{${s.zinstage}}{${s.periodentage}} = \\mathbf{${te(s.betrag)}}`),
  ];
  const kontrolle = [feld("tage", "Zinstage", "ganz", s.zinstage, { einheit: "Tage" }), feld("periode", "Tage der Kuponperiode", "ganz", s.periodentage, { einheit: "Tage" })];
  const falsch = [(nenn * kupon * (s.zinstage + 1)) / s.periodentage, (nenn * kupon * s.zinstage) / 360, (nenn * kupon * s.zinstage) / (s.periodentage === 365 ? 366 : 365)];
  if (stufe === 1) {
    return {
      text: `Eine Bundesanleihe mit Nennwert ${euro(nenn, 0)} und Kupon ${pz(kupon)} (Zinszahlung jährlich am ${dd}.${mm}.) wird mit Valuta ${datumDe(valuta)} verkauft.\nWie hoch sind die Stückzinsen (act/act)?`,
      gefragt: [feld("stz", "Stückzinsen", "euro", s.betrag, { tol: 0.011, fallen: falsch })],
      kontrolle,
      loesung: schritte,
      merke: "Zinstage zählen: erster Tag zählt mit, Valuta-Tag nicht.",
    };
  }
  const kurs = r.stufe(9200, 10600, 5) / 100;
  const kw = (nenn * kurs) / 100, preis = kw + s.betrag;
  const text3 = stufe === 3
    ? `Ein Kunde kauft eine ${pz(kupon)}-Anleihe (jährlicher Kupon, Zinstermin am ${dd}.${mm}., Zinsmethode act/act) im Nennwert von ${euro(nenn, 0)} zum Kurs von ${zahl(kurs, 2)} %. Valuta ist der ${datumDe(valuta)}. Spesen bleiben unberücksichtigt.\nBestimme den letzten Kupontermin selbst. Wie hoch sind die Stückzinsen und der Kaufpreis (Kurswert + Stückzinsen)?`
    : `Eine Anleihe (Nennwert ${euro(nenn, 0)}, jährlicher Kupon ${pz(kupon)}, letzter Kupontermin ${datumDe(letzter)}, Zinsmethode act/act) wird zum Kurs von ${zahl(kurs, 2)} % mit Valuta ${datumDe(valuta)} gekauft. Spesen bleiben unberücksichtigt.\nWie hoch sind die Stückzinsen und der Kaufpreis?`;
  return {
    text: text3,
    gefragt: [feld("stz", "Stückzinsen", "euro", s.betrag, { tol: 0.011, fallen: falsch }), feld("preis", "Kaufpreis", "euro", preis, { tol: 0.011, fallen: [kw, kw - s.betrag] })],
    kontrolle: [...kontrolle, feld("kw", "Kurswert", "euro", kw)],
    loesung: [
      ...(stufe === 3 ? [S(`Letzter Kupontermin vor der Valuta ${datumDe(valuta)}: der ${datumDe(letzter)}.`)] : []),
      ...schritte,
      S("Kurswert (Kurs in % vom Nennwert):", `${te(nenn, 0)} \\cdot ${tz(kurs)}\\,\\% = ${te(kw)}`),
      S("Kaufpreis = Kurswert + Stückzinsen:", `${te(kw)} + ${te(s.betrag)} = \\mathbf{${te(preis)}}`),
    ],
    merke: "Der Kurs (Clean Price) enthält keine Stückzinsen – sie werden extra berechnet (Dirty Price = Kurswert + Stückzinsen).",
  };
}

// ---------------------------------------------------------------- Rentenrechnung
export function rente(r, stufe) {
  const i = zinsWahl(r, 1, 7, 0.5), n = r.int(3, 15);
  const q = 1 + i, qn = q ** n;
  if (stufe === 1) {
    const rate = betrag(r, 500, 6000, 100);
    const rf = F.ref(i, n), en = F.rentenendwert(rate, i, n);
    return {
      text: `Eine Kundin zahlt ${n} Jahre lang jeweils am Jahresende ${euro(rate, 0)} auf einen Sparplan ein (${pz(i)} p. a., Zinseszins).\nÜber welchen Betrag verfügt sie unmittelbar nach der letzten Einzahlung?`,
      gefragt: [feld("en", "Rentenendwert", "euro", en, { basis: rate * n, fallen: [rate * n, F.rentenendwert(rate, i, n, true), rate * n * (1 + i * n / 2)] })],
      kontrolle: [feld("ref", "Rentenendwertfaktor", "zahl", rf, { stellen: 6 })],
      loesung: [
        S("Gleich hohe Zahlungen am Periodenende = nachschüssige Rente. Jede Rate wird bis zum Ende aufgezinst; die Summe ist eine geometrische Reihe:", `R_n = r \\cdot \\frac{q^n - 1}{q - 1}`),
        S("Rentenendwertfaktor:", `\\frac{${tq(i)}^{${n}} - 1}{${tzk(i, 4)}} = \\frac{${tz(qn, 6)} - 1}{${tzk(i, 4)}} = ${tz(rf, 6)}`),
        S("Einsetzen:", `R_{${n}} = ${tz(rate, 0)} \\cdot ${tz(rf, 6)} = \\mathbf{${te(en)}}`),
        S(`Davon sind ${euro(rate * n, 0)} eingezahlt, ${euro(en - rate * n)} sind Zinsen.`),
      ],
      merke: "Die letzte Rate (am Ende von Jahr n) bekommt keine Zinsen mehr – deshalb steht im Zähler qⁿ − 1.",
    };
  }
  if (stufe === 2) {
    const rate = betrag(r, 1000, 30000, 500);
    const bf = F.rbf(i, n), bw = F.rentenbarwert(rate, i, n);
    return {
      text: `Ein Ruheständler möchte ${n} Jahre lang jeweils am Jahresende ${euro(rate, 0)} entnehmen. Das Guthaben wird mit ${pz(i)} p. a. verzinst und ist danach aufgebraucht.\nWelchen Betrag muss er heute anlegen?`,
      gefragt: [feld("bw", "Rentenbarwert", "euro", bw, { basis: rate * n, fallen: [rate * n, F.rentenbarwert(rate, i, n, true), F.rentenendwert(rate, i, n)] })],
      kontrolle: [feld("rbf", "Rentenbarwertfaktor", "zahl", bf, { stellen: 6 })],
      loesung: [
        S("Gesucht ist der heutige Wert aller künftigen Entnahmen (Rentenbarwert, nachschüssig):", `R_0 = r \\cdot \\frac{q^n - 1}{q^n \\cdot (q - 1)}`),
        S("Rentenbarwertfaktor:", `\\frac{${tz(qn, 6)} - 1}{${tz(qn, 6)} \\cdot ${tzk(i, 4)}} = ${tz(bf, 6)}`),
        S("Einsetzen:", `R_0 = ${tz(rate, 0)} \\cdot ${tz(bf, 6)} = \\mathbf{${te(bw)}}`),
        S("Probe-Idee: Der Rentenbarwertfaktor ist der Kehrwert des Annuitätenfaktors – mit diesem Betrag als Kredit wäre die Annuität genau die Rate."),
      ],
      merke: "Rentenbarwert = Rentenendwert abgezinst: R₀ = Rₙ · q⁻ⁿ.",
    };
  }
  // Stufe 3: vorschüssig
  const rate = betrag(r, 100, 1500, 50), m = r.janein();
  if (m) {
    const en = F.rentenendwert(rate, i, n, true);
    return {
      text: `Eltern zahlen ${n} Jahre lang jeweils zu Jahresbeginn ${euro(rate, 0)} auf ein Sparkonto (${pz(i)} p. a.).\nWie hoch ist das Guthaben am Ende des ${n}. Jahres?`,
      gefragt: [feld("en", "Endwert (vorschüssig)", "euro", en, { basis: rate * n, fallen: [F.rentenendwert(rate, i, n), rate * n] })],
      kontrolle: [feld("ref", "Rentenendwertfaktor (nachschüssig)", "zahl", F.ref(i, n), { stellen: 6 })],
      loesung: [
        S("Zahlung zu Jahresbeginn = vorschüssige Rente: Jede Rate wird ein Jahr länger verzinst als bei der nachschüssigen Rente – also einmal mehr mit q multiplizieren.", `R_n^{\\text{vor}} = r \\cdot q \\cdot \\frac{q^n - 1}{q - 1}`),
        S("Einsetzen:", `R_{${n}} = ${tz(rate, 0)} \\cdot ${tq(i)} \\cdot ${tz(F.ref(i, n), 6)} = \\mathbf{${te(en)}}`),
      ],
      merke: "vorschüssig = nachschüssig · q.",
    };
  }
  const bw = F.rentenbarwert(rate, i, n, true);
  return {
    text: `Ein Mieter soll ${n} Jahre lang jeweils zu Jahresbeginn ${euro(rate, 0)} zahlen. Stattdessen bietet er eine Einmalzahlung heute an. Kalkulationszins ${pz(i)} p. a.\nWie hoch muss die Einmalzahlung sein, damit sie gleichwertig ist?`,
    gefragt: [feld("bw", "Barwert (vorschüssig)", "euro", bw, { basis: rate * n, fallen: [F.rentenbarwert(rate, i, n), rate * n] })],
    kontrolle: [feld("rbf", "Rentenbarwertfaktor (nachschüssig)", "zahl", F.rbf(i, n), { stellen: 6 })],
    loesung: [
      S("Zahlung zu Jahresbeginn = vorschüssig. Die erste Rate ist schon heute fällig und wird gar nicht abgezinst; jede Rate liegt ein Jahr früher als bei der nachschüssigen Rente:", `R_0^{\\text{vor}} = r \\cdot q \\cdot \\frac{q^n - 1}{q^n \\cdot (q - 1)}`),
      S("Einsetzen:", `R_0 = ${tz(rate, 0)} \\cdot ${tq(i)} \\cdot ${tz(F.rbf(i, n), 6)} = \\mathbf{${te(bw)}}`),
    ],
    merke: "Signalwort „zu Beginn“, „im Voraus“ → vorschüssig: Formel der nachschüssigen Rente mal q.",
  };
}

// ---------------------------------------------------------------- Kapitalwert
/** Rückflüsse so wählen, dass der Kapitalwert etwa gleich oft positiv wie negativ ist */
function cashflows(r, n, i0, i, rest = 0) {
  const basis = (i0 - rest * (1 + i) ** -n) * F.anf(i, n);
  return Array.from({ length: n }, () => Math.round((basis * (0.8 + 0.4 * r.next())) / 500) * 500);
}
function kwSchritte(i0, cfs, i, kw, rest = 0) {
  const alle = cfs.map((c, t) => c + (t === cfs.length - 1 ? rest : 0));
  const bw = alle.map((cf, t) => cf * (1 + i) ** -(t + 1));
  return {
    bw,
    schritte: [
      S("Kapitalwert = Summe aller Barwerte, Anschaffungsauszahlung abgezogen:", `C_0 = -I_0 + \\sum_{t=1}^{n} \\frac{CF_t}{q^t}`),
      ...(rest ? [S(`Der Liquidationserlös fließt im letzten Jahr zusätzlich zu: ${zahl(cfs[cfs.length - 1], 0)} + ${zahl(rest, 0)} = ${zahl(alle[alle.length - 1], 0)} €.`)] : []),
      S("Rückflüsse einzeln abzinsen:", `\\begin{aligned}${bw.map((b, t) => `\\tfrac{${tz(alle[t], 0)}}{${tq(i)}^{${t + 1}}} &= ${tz(b)}`).join(`\\\\`)}\\end{aligned}`),
      S("Zusammenfassen:", `C_0 = -${tz(i0, 0)} + ${tz(summe(bw))} = \\mathbf{${te(kw)}}`),
    ],
  };
}
export function kapitalwert(r, stufe) {
  const i = zinsWahl(r, 4, 10, 1);
  if (stufe < 3) {
    const n = stufe === 1 ? 3 : r.int(4, 5);
    const i0 = betrag(r, 20000, 150000, 5000);
    const rest = stufe === 2 ? betrag(r, 2000, 15000, 1000) : 0;
    const cfs = cashflows(r, n, i0, i, rest);
    const alle = cfs.map((c, t) => c + (t === n - 1 ? rest : 0));
    const kw = F.kapitalwert(i0, alle, i);
    const { bw, schritte } = kwSchritte(i0, cfs, i, kw, rest);
    const zeilen = [["Rückfluss (€)", ...cfs.map((c) => zahl(c, 0))]];
    if (rest) zeilen.push(["Liquidationserlös (€)", ...cfs.map((_, t) => (t === n - 1 ? zahl(rest, 0) : "–"))]);
    return {
      text: `Eine Bank prüft eine Investition in ein IT-System. Anschaffungsauszahlung ${euro(i0, 0)}, Kalkulationszinssatz ${pz(i)}.${rest ? " Am Ende der Nutzungsdauer kann das System noch verkauft werden (Liquidationserlös)." : ""}\nBerechne den Kapitalwert. Ist die Investition vorteilhaft?`,
      tabelle: { kopf: ["Jahr", ...cfs.map((_, t) => String(t + 1))], zeilen },
      gefragt: [
        feld("kw", "Kapitalwert C₀", "euro", kw, { basis: summe(alle), nichtNull: true, fallen: [rest ? F.kapitalwert(i0, cfs, i) : NaN, summe(alle) - i0, kw - i0 * i] }),
        feld("lohnt", "Vorteilhaft?", "wahl", kw >= 0 ? "ja" : "nein", { optionen: JA_NEIN }),
      ],
      kontrolle: [feld("sbw", "Summe der Barwerte der Rückflüsse", "euro", summe(bw), { basis: summe(alle) })],
      loesung: [
        ...schritte,
        S(kw >= 0
          ? "Entscheidung: C₀ ≥ 0 → die Investition verzinst sich mindestens zum Kalkulationszins und ist <b>vorteilhaft</b>."
          : "Entscheidung: C₀ < 0 → die Kalkulationsverzinsung wird nicht erreicht, die Investition ist <b>nicht vorteilhaft</b>."),
      ],
      merke: "Kapitalwert > 0 bedeutet: Rückflüsse decken Anschaffung + Kalkulationszins + Überschuss in Höhe von C₀ (in Euro von heute).",
    };
  }
  // Stufe 3: Vergleich A/B
  const n = 3, i0a = betrag(r, 30000, 90000, 5000), i0b = i0a + betrag(r, -15000, 15000, 5000);
  const a = cashflows(r, n, i0a, i), b = cashflows(r, n, i0b, i);
  const kwa = F.kapitalwert(i0a, a, i), kwb = F.kapitalwert(i0b, b, i);
  const besser = Math.max(kwa, kwb) < 0 ? "keine" : kwa >= kwb ? "A" : "B";
  const tolA = 0.011 + 6e-5 * summe(a), tolB = 0.011 + 6e-5 * summe(b);
  return {
    // Entscheidung darf nicht an Rundung hängen
    neu: Math.abs(kwa - kwb) <= 2 * (tolA + tolB) || Math.abs(kwa) <= 2 * tolA || Math.abs(kwb) <= 2 * tolB,
    text: `Zwei sich ausschließende Investitionen stehen zur Wahl, Kalkulationszinssatz ${pz(i)}.\nBerechne beide Kapitalwerte. Welche Alternative ist vorzuziehen?`,
    tabelle: { kopf: ["", "t = 0", "t = 1", "t = 2", "t = 3"], zeilen: [["A", zahl(-i0a, 0), ...a.map((c) => zahl(c, 0))], ["B", zahl(-i0b, 0), ...b.map((c) => zahl(c, 0))]] },
    gefragt: [
      feld("kwa", "Kapitalwert A", "euro", kwa, { basis: summe(a) }),
      feld("kwb", "Kapitalwert B", "euro", kwb, { basis: summe(b) }),
      feld("wahl", "Vorzuziehen", "wahl", besser, { optionen: [{ v: "A", t: "A" }, { v: "B", t: "B" }, { v: "keine", t: "Keine (beide C₀ < 0)" }] }),
    ],
    kontrolle: [],
    loesung: [
      S("Investition A:"), ...kwSchritte(i0a, a, i, kwa).schritte.slice(1),
      S("Investition B:"), ...kwSchritte(i0b, b, i, kwb).schritte.slice(1),
      S(besser === "keine" ? "Beide Kapitalwerte sind negativ → keine Investition durchführen." : `Gewählt wird die Alternative mit dem höheren (positiven) Kapitalwert: <b>${besser}</b>.`),
      ...(i0a !== i0b ? [S("Annahme dabei: Der Unterschied im Kapitaleinsatz wird zum Kalkulationszins angelegt bzw. finanziert (Differenzinvestition mit Kapitalwert 0).")] : []),
    ],
    merke: "Bei sich ausschließenden Alternativen gewinnt der höchste positive Kapitalwert.",
  };
}

// ---------------------------------------------------------------- Annuitätenmethode
export function annuitaet(r, stufe) {
  const i = zinsWahl(r, 4, 10, 1), n = r.int(3, 8);
  const af = F.anf(i, n);
  const anfTex = `\\text{ANF} = \\frac{q^n \\cdot i}{q^n - 1} = \\frac{${tq(i)}^{${n}} \\cdot ${tzk(i, 4)}}{${tq(i)}^{${n}} - 1} = ${tz(af, 6)}`;
  if (stufe === 1) {
    const i0 = betrag(r, 20000, 100000, 5000);
    const cfs = cashflows(r, 3, i0, i), kw = F.kapitalwert(i0, cfs, i), af3 = F.anf(i, 3), a = kw * af3;
    return {
      text: `Für eine Investition (Anschaffung ${euro(i0, 0)}, Laufzeit 3 Jahre, Kalkulationszins ${pz(i)}) sind die Rückflüsse unten angegeben.\nBerechne die Annuität der Investition.`,
      tabelle: { kopf: ["Jahr", "1", "2", "3"], zeilen: [["Rückfluss (€)", ...cfs.map((c) => zahl(c, 0))]] },
      gefragt: [feld("a", "Annuität", "euro", a, { basis: af3 * summe(cfs) + Math.abs(kw), nichtNull: true, fallen: [kw, kw / 3, kw * F.rbf(i, 3)] })],
      kontrolle: [feld("kw", "Kapitalwert", "euro", kw, { basis: summe(cfs) }), feld("anf", "Annuitätenfaktor", "zahl", af3, { stellen: 6 })],
      loesung: [
        S("Annuitätenmethode: Der Kapitalwert wird gleichmäßig auf die Laufzeit verteilt.", `A = C_0 \\cdot \\text{ANF}`),
        ...kwSchritte(i0, cfs, i, kw).schritte.slice(1),
        S("Annuitätenfaktor (Kapitalwiedergewinnungsfaktor) für n = 3:", `\\text{ANF} = \\frac{${tq(i)}^{3} \\cdot ${tzk(i, 4)}}{${tq(i)}^{3} - 1} = ${tz(af3, 6)}`),
        S("Annuität:", `A = ${tz(kw)} \\cdot ${tz(af3, 6)} = \\mathbf{${te(a)}}`),
        S(a >= 0 ? "A ≥ 0 → vorteilhaft (gleiche Aussage wie der Kapitalwert)." : "A < 0 → nicht vorteilhaft."),
      ],
      merke: "Annuität = durchschnittlicher jährlicher Überschuss über die Kalkulationsverzinsung hinaus.",
    };
  }
  const i0 = betrag(r, 20000, 120000, 5000);
  if (stufe === 2) {
    const e = Math.round((i0 * af * (0.8 + 0.4 * r.next())) / 100) * 100;
    const kapitaldienst = i0 * af, a = e - kapitaldienst;
    return {
      text: `Eine Anlage kostet ${euro(i0, 0)} und bringt ${n} Jahre lang jährlich gleichbleibend ${euro(e, 0)} Einzahlungsüberschuss. Kalkulationszins ${pz(i)}, kein Restwert.\nWie hoch ist die Annuität? Ist die Anlage vorteilhaft?`,
      gefragt: [
        feld("a", "Annuität", "euro", a, { basis: i0, nichtNull: true, fallen: [e - i0 / n, e - i0 * i, e - i0 * F.anf(i, n + 1), e - i0 * F.anf(i, n - 1)] }),
        feld("lohnt", "Vorteilhaft?", "wahl", a >= 0 ? "ja" : "nein", { optionen: JA_NEIN }),
      ],
      kontrolle: [feld("anf", "Annuitätenfaktor", "zahl", af, { stellen: 6 }), feld("kd", "Kapitaldienst I₀ · ANF", "euro", kapitaldienst, { basis: i0 })],
      loesung: [
        S("Bei gleichbleibenden Rückflüssen: Annuität = Rückfluss minus Kapitaldienst.", `A = e - I_0 \\cdot \\text{ANF}`),
        S(`Annuitätenfaktor für n = ${n}:`, anfTex),
        S("Kapitaldienst (jährliche Tilgung + Verzinsung der Anschaffung):", `${tz(i0, 0)} \\cdot ${tz(af, 6)} = ${te(kapitaldienst)}`),
        S("Annuität:", `A = ${tz(e, 0)} - ${tz(kapitaldienst)} = \\mathbf{${te(a)}}`),
        S(a >= 0 ? "A ≥ 0 → <b>vorteilhaft</b>." : "A < 0 → <b>nicht vorteilhaft</b>."),
      ],
      merke: "Der Kapitaldienst ist die Rate, mit der man die Anschaffung samt Zinsen in n gleichen Jahresbeträgen zurückverdient.",
    };
  }
  const kd = i0 * af;
  return {
    text: `Ein Kreditinstitut plant eine Investition von ${euro(i0, 0)} mit ${n} Jahren Nutzungsdauer (kein Restwert), Kalkulationszins ${pz(i)}.\nWie hoch muss der jährlich gleichbleibende Rückfluss mindestens sein, damit sich die Investition lohnt?`,
    gefragt: [feld("e", "Mindestrückfluss pro Jahr", "euro", kd, { basis: i0, fallen: [i0 / n, i0 / n + i0 * i, i0 * F.anf(i, n + 1), i0 * F.anf(i, n - 1), i0 * F.rbf(i, n) / n] })],
    kontrolle: [feld("anf", "Annuitätenfaktor", "zahl", af, { stellen: 6 })],
    loesung: [
      S("Die Investition lohnt sich, sobald die Annuität ≥ 0 ist, also der Rückfluss den Kapitaldienst deckt:", `e_{\\min} = I_0 \\cdot \\text{ANF}`),
      S(`Annuitätenfaktor für n = ${n}:`, anfTex),
      S("Einsetzen:", `e_{\\min} = ${tz(i0, 0)} \\cdot ${tz(af, 6)} = \\mathbf{${te(kd)}}`),
    ],
    merke: "Genau diese Formel ist auch die Rate eines Annuitätendarlehens.",
  };
}

// ---------------------------------------------------------------- Interner Zinsfuß
export function izf(r, stufe) {
  if (stufe === 1) {
    const i0 = betrag(r, 5000, 50000, 1000), n = r.int(2, 6), ziel = zinsWahl(r, 3, 9, 0.5);
    const cf = Math.round(F.endwert(i0, ziel, n) / 10) * 10;
    const exakt = (cf / i0) ** (1 / n) - 1;
    return {
      text: `Eine Investition kostet heute ${euro(i0, 0)} und liefert nach ${n} Jahren eine einzige Rückzahlung von ${euro(cf, 0)}.\nWie hoch ist der interne Zinsfuß (Rendite)?`,
      gefragt: [feld("r", "Interner Zinsfuß", "prozent", exakt, { tol: 0.0002, fallen: [(cf / i0 - 1) / n] })],
      kontrolle: [],
      loesung: [
        S("Der interne Zinsfuß ist der Zins, bei dem der Kapitalwert genau 0 ist:", `0 = -I_0 + \\frac{CF_n}{(1 + r)^n}`),
        S("Bei nur einer Rückzahlung lässt sich direkt nach r auflösen:", `r = \\sqrt[n]{\\frac{CF_n}{I_0}} - 1`),
        S("Einsetzen:", `r = \\sqrt[${n}]{\\frac{${tz(cf, 0)}}{${tz(i0, 0)}}} - 1 = ${tz(exakt, 6)} \\approx \\mathbf{${tp(exakt)}}`),
      ],
      merke: "Sonderfall: eine Zahlung → Wurzel ziehen statt Interpolation.",
    };
  }
  const n = stufe === 2 ? 3 : 4;
  const i0 = betrag(r, 10000, 80000, 5000);
  const cfs = cashflows(r, n, i0, zinsWahl(r, 4, 12, 1));
  const exakt = F.izfExakt(i0, cfs);
  if (!(exakt > 0.02 && exakt < 0.2)) return { neu: true, gefragt: [] };
  const unten = Math.floor(exakt * 100);
  const i1 = Math.max(1, unten - r.int(0, 2)) / 100;
  const i2 = (unten + 1 + r.int(0, 2)) / 100;
  const k1 = F.kapitalwert(i0, cfs, i1), k2 = F.kapitalwert(i0, cfs, i2);
  const rInt = F.izfInterpolation(i1, k1, i2, k2);
  const kalk = stufe === 3 ? zinsWahl(r, 4, 12, 1) : null;
  const gefragt = [feld("r", "Interner Zinsfuß (interpoliert)", "prozent", rInt, { tol: 0.0003 })];
  if (kalk != null) gefragt.push(feld("lohnt", `Vorteilhaft bei ${pz(kalk)} Kalkulationszins?`, "wahl", rInt >= kalk ? "ja" : "nein", { optionen: JA_NEIN }));
  return {
    // Entscheidung muss mit dem exakten Wert übereinstimmen und darf nicht an Rundung hängen
    neu: kalk != null && (Math.abs(kalk - rInt) < 0.005 || Math.abs(kalk - exakt) < 0.005),
    text: `Anschaffungsauszahlung ${euro(i0, 0)}, Rückflüsse siehe Tabelle.\nBestimme den internen Zinsfuß durch lineare Interpolation mit den Versuchszinssätzen ${pz(i1, 0)} und ${pz(i2, 0)}.${kalk != null ? ` Lohnt sich die Investition bei einem Kalkulationszins von ${pz(kalk)}?` : ""}`,
    tabelle: { kopf: ["Jahr", ...cfs.map((_, t) => String(t + 1))], zeilen: [["Rückfluss (€)", ...cfs.map((c) => zahl(c, 0))]] },
    gefragt,
    kontrolle: [feld("k1", `Kapitalwert bei ${pz(i1, 0)}`, "euro", k1, { basis: summe(cfs) }), feld("k2", `Kapitalwert bei ${pz(i2, 0)}`, "euro", k2, { basis: summe(cfs) })],
    loesung: [
      S("Kapitalwert mit beiden Versuchszinssätzen berechnen (einer muss positiv, einer negativ sein):",
        `C_0(${tp(i1, 0)}) = ${te(k1)} \\qquad C_0(${tp(i2, 0)}) = ${te(k2)}`),
      S("Zwischen den beiden Punkten wird linear interpoliert (Sekante durch die Nullstelle):", `r \\approx i_1 - C_{0,1} \\cdot \\frac{i_2 - i_1}{C_{0,2} - C_{0,1}}`),
      S("Einsetzen:", `r \\approx ${tzk(i1, 4)} - ${tz(k1)} \\cdot \\frac{${tzk(i2, 4)} - ${tzk(i1, 4)}}{${tz(k2)} - ${tz(k1)}} = ${tz(rInt, 6)} \\approx \\mathbf{${tp(rInt)}}`),
      S(`Zum Vergleich der exakte Wert (z. B. Excel IKV): ${pz(exakt)} – die Interpolation liegt wegen der Krümmung der Kapitalwertkurve leicht darüber.`),
      ...(kalk != null ? [S(rInt >= kalk ? `r = ${pz(rInt)} ≥ ${pz(kalk)} → <b>vorteilhaft</b>.` : `r = ${pz(rInt)} < ${pz(kalk)} → <b>nicht vorteilhaft</b>.`)] : []),
    ],
    merke: "Je enger die Versuchszinssätze beieinander liegen, desto genauer die Interpolation.",
  };
}

// ---------------------------------------------------------------- Tilgungsplan
export function tilgung(r, stufe) {
  const kredit = betrag(r, 20000, 300000, 10000), i = zinsWahl(r, 2, 8, 0.5), n = r.int(4, 10);
  if (stufe === 1) {
    const plan = F.tilgungsplan(kredit, i, n, "raten"), k = r.int(2, n), z = plan[k - 1];
    return {
      text: `Ein Ratendarlehen über ${euro(kredit, 0)} wird in ${n} gleichen jährlichen Tilgungsbeträgen zurückgezahlt, Zinssatz ${pz(i)} p. a. (Zinsen auf die Restschuld).\nWie hoch sind Zinsen und Gesamtrate (Zinsen + Tilgung) im ${k}. Jahr?`,
      gefragt: [
        feld("zins", `Zinsen im Jahr ${k}`, "euro", z.zins, { fallen: [kredit * i, plan[k - 2].zins, z.ende * i] }),
        feld("rate", `Rate im Jahr ${k}`, "euro", z.rate, { fallen: [kredit * i + z.tilgung, plan[k - 2].rate] }),
      ],
      kontrolle: [feld("t", "Tilgung pro Jahr", "euro", z.tilgung), feld("rest", `Restschuld zu Beginn von Jahr ${k}`, "euro", z.anfang)],
      plan,
      loesung: [
        S("Ratentilgung: Die Tilgung ist jedes Jahr gleich.", `T = \\frac{K}{n} = \\frac{${tz(kredit, 0)}}{${n}} = ${te(z.tilgung)}`),
        S(`Restschuld zu Beginn von Jahr ${k} (nach ${k - 1} Tilgungen):`, `K_{${k - 1}} = ${tz(kredit, 0)} - ${k - 1} \\cdot ${tz(z.tilgung)} = ${te(z.anfang)}`),
        S("Zinsen auf die Restschuld:", `Z_{${k}} = ${tz(z.anfang)} \\cdot ${tzk(i, 4)} = \\mathbf{${te(z.zins)}}`),
        S("Rate = Zinsen + Tilgung:", `R_{${k}} = ${tz(z.zins)} + ${tz(z.tilgung)} = \\mathbf{${te(z.rate)}}`),
      ],
      merke: "Ratentilgung: Tilgung konstant, Zinsen und Rate sinken jedes Jahr.",
    };
  }
  const plan = F.tilgungsplan(kredit, i, n, "annuitaet"), a = plan[0].rate, af = F.anf(i, n);
  if (stufe === 2) {
    return {
      text: `Ein Annuitätendarlehen über ${euro(kredit, 0)} wird in ${n} Jahren mit gleichbleibenden Jahresraten getilgt, Zinssatz ${pz(i)} p. a.\nBerechne die Annuität, die Tilgung im 1. Jahr und die Restschuld am Ende des 2. Jahres.`,
      gefragt: [
        feld("a", "Annuität", "euro", a, { basis: kredit, fallen: [kredit / n + kredit * i, kredit * F.anf(i, n + 1)] }),
        feld("t1", "Tilgung Jahr 1", "euro", plan[0].tilgung, { basis: kredit, fallen: [kredit / n] }),
        feld("r2", "Restschuld Ende Jahr 2", "euro", plan[1].ende, { basis: (2 + i) * kredit, fallen: [kredit - 2 * plan[0].tilgung, kredit - 2 * kredit / n] }),
      ],
      kontrolle: [feld("anf", "Annuitätenfaktor", "zahl", af, { stellen: 6 }), feld("z1", "Zinsen Jahr 1", "euro", plan[0].zins)],
      plan,
      loesung: [
        S("Annuität = Kredit · Annuitätenfaktor:", `A = K \\cdot \\frac{q^n \\cdot i}{q^n - 1} = ${tz(kredit, 0)} \\cdot ${tz(af, 6)} = \\mathbf{${te(a)}}`),
        S("Jahr 1 – Zinsen und Tilgung:", `Z_1 = ${tz(kredit, 0)} \\cdot ${tzk(i, 4)} = ${tz(plan[0].zins)} \\qquad T_1 = A - Z_1 = \\mathbf{${te(plan[0].tilgung)}}`),
        S("Restschuld Ende Jahr 1:", `${tz(kredit, 0)} - ${tz(plan[0].tilgung)} = ${te(plan[0].ende)}`),
        S("Jahr 2:", `Z_2 = ${tz(plan[0].ende)} \\cdot ${tzk(i, 4)} = ${tz(plan[1].zins)} \\qquad T_2 = ${tz(a)} - ${tz(plan[1].zins)} = ${tz(plan[1].tilgung)}`),
        S("Restschuld Ende Jahr 2:", `${tz(plan[0].ende)} - ${tz(plan[1].tilgung)} = \\mathbf{${te(plan[1].ende)}}`),
      ],
      merke: "Annuitätentilgung: Rate konstant, Zinsanteil sinkt, Tilgungsanteil steigt.",
    };
  }
  const k = r.int(3, n), z = plan[k - 1], qk = (1 + i) ** (k - 1);
  return {
    text: `Annuitätendarlehen: ${euro(kredit, 0)}, ${n} Jahre, ${pz(i)} p. a., jährliche Annuität.\nWie hoch sind Tilgung und Zinsen im ${k}. Jahr? (Tipp: Die Tilgung wächst jedes Jahr mit dem Faktor q.)`,
    gefragt: [
      feld("tk", `Tilgung Jahr ${k}`, "euro", z.tilgung, { basis: kredit * qk + plan[0].tilgung, fallen: [plan[k - 2].tilgung, plan[0].tilgung * (1 + i) ** k, plan[0].tilgung] }),
      feld("zk", `Zinsen Jahr ${k}`, "euro", z.zins, { basis: kredit * (1 + qk) + plan[0].tilgung, fallen: [plan[k - 2].zins, kredit * i] }),
    ],
    kontrolle: [feld("a", "Annuität", "euro", a, { basis: kredit }), feld("t1", "Tilgung Jahr 1", "euro", plan[0].tilgung, { basis: kredit })],
    plan,
    loesung: [
      S("Annuität:", `A = ${tz(kredit, 0)} \\cdot ${tz(af, 6)} = ${te(a)}`),
      S("Tilgung im ersten Jahr:", `T_1 = A - K \\cdot i = ${tz(a)} - ${tz(plan[0].zins)} = ${te(plan[0].tilgung)}`),
      S("Die Tilgungen wachsen geometrisch, weil jedes Jahr die Zinsersparnis der Vorjahrestilgung dazukommt:", `T_k = T_1 \\cdot q^{k-1} = ${tz(plan[0].tilgung)} \\cdot ${tq(i)}^{${k - 1}} = \\mathbf{${te(z.tilgung)}}`),
      S("Zinsen = Annuität − Tilgung:", `Z_{${k}} = ${tz(a)} - ${tz(z.tilgung)} = \\mathbf{${te(z.zins)}}`),
    ],
    merke: "T_k = T₁ · q^(k−1) spart in der Klausur den ganzen Tilgungsplan.",
  };
}

// kleine Hilfen für Hoch-/Tiefstellung in Feldnamen
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
function sup(n) { return String(n).split("").map((c) => SUP[c]).join(""); }
function sub(n) { return String(n).split("").map((c) => SUB[c]).join(""); }
