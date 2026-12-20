// Aufgabengeneratoren Statistik (G1-3). Jede Lösung wird aus dem Rechenkern berechnet.
import * as S from "../rechnen/statistik.js";
import { zahl, zahlKurz, pz, tz, tzk } from "../format.js";

const St = (t, f) => ({ t, f });
const feld = (key, label, art, wert, extra = {}) => ({ key, label, art, wert, ...extra });
const liste = (xs, d = 0) => xs.map((x) => zahl(x, d)).join("; ");
const tliste = (xs) => xs.map((x) => tzk(x, 2)).join(" + ");

// ---------------------------------------------------------------- Lagemaße
const LAGE_KONTEXT = [
  ["Anzahl der Kundengespräche je Tag in einer Filiale", "Gespräche"],
  ["Bearbeitungsdauer von Kreditanträgen in Tagen", "Tage"],
  ["Anzahl der Überweisungsfehler je Woche", "Fehler"],
  ["Wartezeit am Schalter in Minuten", "Minuten"],
];
export function lage(r, stufe) {
  const [kontext] = r.wahl(LAGE_KONTEXT);
  if (stufe < 3) {
    const n = r.int(7, 10);
    let xs;
    do {
      xs = Array.from({ length: n }, () => r.int(2, 30));
      if (stufe === 2) xs[r.int(0, n - 1)] = xs[r.int(0, n - 1)]; // für einen Modus sorgen
    } while (stufe === 2 && S.modus(xs).length !== 1);
    const m = S.mittelwert(xs), med = S.median(xs), s = S.sortiert(xs);
    const gefragt = [feld("m", "Arithmetisches Mittel", "zahl", m, { stellen: 2, tol: 0.006 }), feld("med", "Median", "zahl", med, { stellen: 1, tol: 0.001 })];
    if (stufe === 2) gefragt.push(feld("mod", "Modus", "zahl", S.modus(xs)[0], { stellen: 0, tol: 0 }), feld("sw", "Spannweite", "zahl", S.spannweite(xs), { stellen: 0, tol: 0 }));
    const mitte = n % 2 ? `Ungerade Anzahl (n = ${n}): Median ist der ${(n + 1) / 2}. Wert = <b>${zahl(med, 1)}</b>` : `Gerade Anzahl (n = ${n}): Mittel aus ${n / 2}. und ${n / 2 + 1}. Wert = (${s[n / 2 - 1]} + ${s[n / 2]}) / 2 = <b>${zahlKurz(med, 1)}</b>`;
    return {
      text: `Beobachtet wurde die ${kontext}:\n${liste(xs)}\nBerechne ${stufe === 2 ? "arithmetisches Mittel, Median, Modus und Spannweite" : "arithmetisches Mittel und Median"}.`,
      gefragt,
      kontrolle: [feld("sum", "Summe aller Werte", "zahl", S.summe(xs), { stellen: 0, tol: 0 })],
      loesung: [
        St("Arithmetisches Mittel = Summe durch Anzahl:", `\\bar{x} = \\frac{1}{n}\\sum x_i = \\frac{${S.summe(xs)}}{${n}} = \\mathbf{${tz(m, 2)}}`),
        St(`Für den Median zuerst sortieren: ${liste(s)}`),
        St(mitte),
        ...(stufe === 2 ? [
          St(`Modus = häufigster Wert: <b>${S.modus(xs)[0]}</b> (kommt ${xs.filter((x) => x === S.modus(xs)[0]).length}-mal vor).`),
          St("Spannweite = größter minus kleinster Wert:", `R = ${s[n - 1]} - ${s[0]} = \\mathbf{${S.spannweite(xs)}}`),
        ] : []),
      ],
      merke: "Median immer erst nach dem Sortieren bestimmen. Er ist robust gegen Ausreißer, das Mittel nicht.",
    };
  }
  // Stufe 3: Häufigkeitstabelle
  const werte = S.sortiert([...new Set(Array.from({ length: 6 }, () => r.int(1, 6)))]).slice(0, 5);
  while (werte.length < 4) werte.push(werte[werte.length - 1] + 1);
  const h = werte.map(() => r.int(2, 15)), n = S.summe(h);
  const alle = werte.flatMap((x, j) => Array(h[j]).fill(x));
  const m = S.mittelwert(alle), med = S.median(alle);
  return {
    text: `Eine Bank zählt, wie viele Konten ihre Kunden haben:\n(Zeile „Anzahl Kunden“ = absolute Häufigkeit)\nBerechne das arithmetische Mittel und den Median der Kontenzahl.`,
    tabelle: { kopf: ["Konten je Kunde", ...werte.map(String)], zeilen: [["Anzahl Kunden", ...h.map(String)]] },
    gefragt: [feld("m", "Arithmetisches Mittel", "zahl", m, { stellen: 2, tol: 0.006 }), feld("med", "Median", "zahl", med, { stellen: 1, tol: 0.001 })],
    kontrolle: [feld("n", "Anzahl Kunden n", "zahl", n, { stellen: 0, tol: 0 }), feld("sum", "Σ xᵢ · hᵢ", "zahl", S.summe(alle), { stellen: 0, tol: 0 })],
    loesung: [
      St("Gewogenes arithmetisches Mittel – jeder Wert zählt so oft, wie er vorkommt:", `\\bar{x} = \\frac{\\sum x_j \\cdot h_j}{\\sum h_j} = \\frac{${werte.map((x, j) => `${x} \\cdot ${h[j]}`).join(" + ")}}{${n}} = \\frac{${S.summe(alle)}}{${n}} = \\mathbf{${tz(m, 2)}}`),
      St(`Median: n = ${n}, also ${n % 2 ? `der ${(n + 1) / 2}. Wert` : `Mittel aus dem ${n / 2}. und ${n / 2 + 1}. Wert`} der sortierten Reihe. Kumulierte Häufigkeiten: ${werte.map((x, j) => `bis ${x}: ${S.summe(h.slice(0, j + 1))}`).join(", ")}.`),
      St(`→ Median = <b>${zahlKurz(med, 1)}</b>`),
    ],
    merke: "Bei Häufigkeitstabellen: Median über die kumulierten Häufigkeiten finden, nicht die Liste ausschreiben.",
  };
}

// ---------------------------------------------------------------- Streuung
export function streuung(r, stufe) {
  // Datensätze mit ganzzahligem Mittel, damit von Hand gut rechenbar
  const n = stufe === 3 ? r.int(5, 7) : r.int(5, 6);
  let xs;
  do xs = Array.from({ length: n }, () => r.int(1, 20));
  while (S.summe(xs) % n !== 0 || S.varianz(xs) === 0);
  const m = S.mittelwert(xs);
  const abw = xs.map((x) => x - m), qs = abw.map((d) => d * d), sq = S.summe(qs);
  const tabelle = { kopf: ["xᵢ", ...xs.map(String)], zeilen: [] };
  const rechnung = [
    St("Mittelwert:", `\\bar{x} = \\frac{${S.summe(xs)}}{${n}} = ${tzk(m, 2)}`),
    St("Quadrierte Abweichungen vom Mittelwert:", `${abw.map((d) => `(${tzk(d, 2)})^2`).join(" + ")} = ${qs.join(" + ")} = ${sq}`),
  ];
  if (stufe === 1) {
    const v = S.varianz(xs), s = Math.sqrt(v);
    return {
      text: `Renditen von ${n} Fonds in %: ${liste(xs)}\nBerechne die (empirische) Varianz (Division durch n) und die Standardabweichung.`,
      tabelle,
      gefragt: [feld("v", "Varianz", "zahl", v, { stellen: 2, tol: 0.006 }), feld("s", "Standardabweichung", "zahl", s, { stellen: 2, tol: 0.006 })],
      kontrolle: [feld("m", "Mittelwert", "zahl", m, { stellen: 2, tol: 0.001 }), feld("sq", "Summe der Abweichungsquadrate", "zahl", sq, { stellen: 0, tol: 0 })],
      loesung: [
        ...rechnung,
        St("Empirische Varianz:", `s^2 = \\frac{1}{n}\\sum (x_i - \\bar{x})^2 = \\frac{${sq}}{${n}} = \\mathbf{${tz(v, 2)}}`),
        St("Standardabweichung = Wurzel aus der Varianz:", `s = \\sqrt{${tz(v, 4)}} = \\mathbf{${tz(s, 2)}}`),
      ],
      merke: "Erst Abweichungen bilden, dann quadrieren, dann mitteln. Probe: Die Abweichungen summieren sich immer zu 0.",
    };
  }
  if (stufe === 2) {
    const v = S.varianz(xs), s = Math.sqrt(v), vk = s / m;
    const quadrate = xs.map((x) => x * x);
    return {
      text: `Tägliche Bargeldabhebungen an einem Automaten (in Tsd. €): ${liste(xs)}\nBerechne Varianz (÷ n), Standardabweichung und Variationskoeffizient. Nutze den Verschiebungssatz.`,
      tabelle,
      gefragt: [feld("v", "Varianz", "zahl", v, { stellen: 2, tol: 0.006 }), feld("s", "Standardabweichung", "zahl", s, { stellen: 2, tol: 0.006 }), feld("vk", "Variationskoeffizient", "zahl", vk, { stellen: 4, tol: Math.max(0.0006, 0.006 / m) })],
      kontrolle: [feld("x2", "Mittelwert der Quadrate", "zahl", S.mittelwert(quadrate), { stellen: 2, tol: 0.006 })],
      loesung: [
        St("Verschiebungssatz: Varianz = Mittel der Quadrate minus Quadrat des Mittels.", `s^2 = \\overline{x^2} - \\bar{x}^2`),
        St("Mittel der Quadrate:", `\\overline{x^2} = \\frac{${quadrate.join(" + ")}}{${n}} = \\frac{${S.summe(quadrate)}}{${n}} = ${tz(S.mittelwert(quadrate), 2)}`),
        St("Varianz:", `s^2 = ${tz(S.mittelwert(quadrate), 2)} - ${tzk(m, 2)}^2 = \\mathbf{${tz(v, 2)}}`),
        St("Standardabweichung:", `s = \\sqrt{${tz(v, 4)}} = \\mathbf{${tz(s, 2)}}`),
        St("Variationskoeffizient (relative Streuung, einheitenlos):", `v = \\frac{s}{\\bar{x}} = \\frac{${tz(s, 4)}}{${tzk(m, 2)}} = \\mathbf{${tz(vk, 4)}}`),
      ],
      merke: "Den Variationskoeffizienten braucht man, wenn man Streuungen von Größen mit unterschiedlichem Niveau vergleicht.",
    };
  }
  const v = S.stichprobenvarianz(xs), s = Math.sqrt(v);
  return {
    text: `Aus einer großen Grundgesamtheit wurde eine Stichprobe gezogen: ${liste(xs)}\nSchätze die Varianz der Grundgesamtheit (Stichprobenvarianz, Division durch n − 1) und die Standardabweichung.`,
    tabelle,
    gefragt: [feld("v", "Stichprobenvarianz", "zahl", v, { stellen: 2, tol: 0.006 }), feld("s", "Standardabweichung", "zahl", s, { stellen: 2, tol: 0.006 })],
    kontrolle: [feld("sq", "Summe der Abweichungsquadrate", "zahl", sq, { stellen: 0, tol: 0 })],
    loesung: [
      ...rechnung,
      St("Stichprobenvarianz – geteilt durch n − 1, weil der Mittelwert selbst aus der Stichprobe geschätzt wurde:", `s^{*2} = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2 = \\frac{${sq}}{${n - 1}} = \\mathbf{${tz(v, 2)}}`),
      St("Standardabweichung:", `s^{*} = \\sqrt{${tz(v, 4)}} = \\mathbf{${tz(s, 2)}}`),
    ],
    merke: "÷ n: Beschreibung der vorliegenden Daten. ÷ (n − 1): Schätzung für die Grundgesamtheit. Achte in der Aufgabe auf das Signalwort.",
  };
}

// ---------------------------------------------------------------- Kombinatorik
export function kombinatorik(r, stufe) {
  const varianten = {
    1: ["perm", "varMit"],
    2: ["varOhne", "kombOhne"],
    3: ["kombMit", "produkt", "permWdh"],
  }[stufe];
  const art = r.wahl(varianten);
  const formel = {
    perm: ["Permutation (alle Elemente, Reihenfolge wichtig)", "n!"],
    varMit: ["Variation mit Wiederholung (Reihenfolge wichtig, Zurücklegen)", "n^k"],
    varOhne: ["Variation ohne Wiederholung (Reihenfolge wichtig, ohne Zurücklegen)", "\\frac{n!}{(n-k)!}"],
    kombOhne: ["Kombination ohne Wiederholung (Reihenfolge egal, ohne Zurücklegen)", "\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}"],
    kombMit: ["Kombination mit Wiederholung (Reihenfolge egal, Zurücklegen)", "\\binom{n+k-1}{k}"],
  };
  let text, wert, schritte;
  if (art === "perm") {
    const n = r.int(4, 8);
    text = `Eine Kundenberaterin muss heute ${n} Firmenkunden nacheinander besuchen. Wie viele verschiedene Reihenfolgen gibt es?`;
    wert = S.fakultaet(n);
    schritte = [St("Alle Kunden werden besucht, nur die Reihenfolge variiert → " + formel.perm[0] + ".", `n! = ${n}! = ${Array.from({ length: n }, (_, j) => n - j).join(" \\cdot ")} = \\mathbf{${tz(wert, 0)}}`)];
  } else if (art === "varMit") {
    const k = r.int(3, 6), n = r.wahl([10, 26, 2]);
    const was = { 10: ["Ziffern 0 bis 9", "PIN"], 26: ["26 Großbuchstaben", "Kennung"], 2: ["den Zeichen 0 und 1", "Bitfolge"] }[n];
    text = `Eine ${was[1]} besteht aus ${k} Stellen, gebildet aus ${was[0]}. Zeichen dürfen mehrfach vorkommen. Wie viele verschiedene Möglichkeiten gibt es?`;
    wert = S.variationMit(n, k);
    schritte = [St(`Reihenfolge wichtig, Wiederholung erlaubt → ${formel.varMit[0]}.`, `n^k = ${n}^{${k}} = \\mathbf{${tz(wert, 0)}}`)];
  } else if (art === "varOhne") {
    const n = r.int(6, 14), k = 3;
    text = `Aus ${n} Mitgliedern des Personalrats werden eine Vorsitzende, eine Stellvertretung und eine Schriftführung gewählt (eine Person kann nur ein Amt übernehmen). Wie viele Besetzungen sind möglich?`;
    wert = S.variationOhne(n, k);
    schritte = [St(`Die Ämter sind verschieden → Reihenfolge wichtig, niemand doppelt → ${formel.varOhne[0]}.`, `${formel.varOhne[1]} = ${n} \\cdot ${n - 1} \\cdot ${n - 2} = \\mathbf{${tz(wert, 0)}}`)];
  } else if (art === "kombOhne") {
    const n = r.int(8, 20), k = r.int(2, 5);
    text = `Aus ${n} Bewerbungen sollen ${k} Personen zum Auswahlgespräch eingeladen werden. Wie viele verschiedene Gruppen sind möglich?`;
    wert = S.nk(n, k);
    schritte = [St(`Es zählt nur, wer eingeladen wird, nicht in welcher Reihenfolge → ${formel.kombOhne[0]}.`, `\\binom{${n}}{${k}} = \\frac{${Array.from({ length: k }, (_, j) => n - j).join(" \\cdot ")}}{${k}!} = \\mathbf{${tz(wert, 0)}}`)];
  } else if (art === "kombMit") {
    const n = r.int(3, 6), k = r.int(2, 5);
    text = `Ein Kunde kauft ${k} Sammlermünzen; zur Auswahl stehen ${n} Motive, jedes in beliebiger Stückzahl. Wie viele verschiedene Zusammenstellungen sind möglich (nur die Anzahl je Motiv zählt)?`;
    wert = S.kombinationMit(n, k);
    schritte = [St(`Reihenfolge egal, Motive dürfen mehrfach gewählt werden → ${formel.kombMit[0]}.`, `\\binom{n+k-1}{k} = \\binom{${n + k - 1}}{${k}} = \\mathbf{${tz(wert, 0)}}`)];
  } else if (art === "produkt") {
    const A = r.int(5, 9), B = r.int(4, 8), a = r.int(2, 3), b = r.int(1, 3);
    text = `In einen Projektausschuss sollen ${a} von ${A} Mitarbeitenden aus dem Zahlungsverkehr und ${b} von ${B} Mitarbeitenden aus der Bankenaufsicht entsandt werden. Wie viele verschiedene Ausschüsse sind möglich?`;
    wert = S.nk(A, a) * S.nk(B, b);
    schritte = [
      St("Zwei unabhängige Auswahlen (jeweils Reihenfolge egal) → Ergebnisse multiplizieren (Produktregel).", `\\binom{${A}}{${a}} \\cdot \\binom{${B}}{${b}} = ${S.nk(A, a)} \\cdot ${S.nk(B, b)} = \\mathbf{${tz(wert, 0)}}`),
    ];
  } else {
    const u = r.int(2, 4), l = r.int(1, 3), k = r.int(1, 2), n = u + l + k;
    text = `An einem Tag gehen auf einem Konto ${u} Überweisungen, ${l} Lastschriften und ${k} Kartenzahlung${k > 1 ? "en" : ""} ein. Zahlungen derselben Art sind nicht unterscheidbar. Wie viele unterscheidbare Reihenfolgen der ${n} Buchungen gibt es?`;
    wert = S.fakultaet(n) / (S.fakultaet(u) * S.fakultaet(l) * S.fakultaet(k));
    schritte = [St("Permutation mit Wiederholung: alle Anordnungen durch die Vertauschungen gleicher Elemente teilen.", `\\frac{n!}{n_1!\\,n_2!\\,n_3!} = \\frac{${n}!}{${u}!\\,${l}!\\,${k}!} = \\frac{${tz(S.fakultaet(n), 0)}}{${S.fakultaet(u) * S.fakultaet(l) * S.fakultaet(k)}} = \\mathbf{${tz(wert, 0)}}`)];
  }
  return {
    text,
    gefragt: [feld("n", "Anzahl Möglichkeiten", "ganz", wert)],
    kontrolle: [],
    loesung: [St("Zwei Fragen entscheiden: Kommt es auf die Reihenfolge an? Darf ein Element mehrfach vorkommen?"), ...schritte],
    merke: "Reihenfolge wichtig → Variation/Permutation. Reihenfolge egal → Kombination (Binomialkoeffizient).",
  };
}

// ---------------------------------------------------------------- Wahrscheinlichkeiten
export function wahrscheinlichkeit(r, stufe) {
  if (stufe === 1) {
    const p = r.stufe(2, 20, 1) / 100, n = r.int(3, 10);
    const keinmal = (1 - p) ** n, mind = 1 - keinmal;
    return {
      text: `Eine Überweisung wird mit einer Wahrscheinlichkeit von ${pz(p, 0)} vom Prüfsystem zur manuellen Kontrolle aussortiert (unabhängig voneinander).\nWie groß ist die Wahrscheinlichkeit, dass von ${n} Überweisungen mindestens eine aussortiert wird?`,
      gefragt: [feld("p", "P(mindestens eine)", "wkt", mind)],
      kontrolle: [feld("q", "P(keine)", "wkt", keinmal)],
      loesung: [
        St("„Mindestens eine“ rechnet man am einfachsten über das Gegenereignis „keine“:", `P(\\text{mind. eine}) = 1 - P(\\text{keine})`),
        St("Keine wird aussortiert – alle n Überweisungen laufen durch (unabhängig → multiplizieren):", `P(\\text{keine}) = (1 - ${tzk(p, 2)})^{${n}} = ${tzk(1 - p, 2)}^{${n}} = ${tz(keinmal, 4)}`),
        St("Gegenereignis:", `P(\\text{mind. eine}) = 1 - ${tz(keinmal, 4)} = \\mathbf{${tz(mind, 4)}}`),
      ],
      merke: "Signalwort „mindestens eine“ → Gegenereignis.",
    };
  }
  // Vierfeldertafel / totale Wahrscheinlichkeit / Bayes
  const pa = r.stufe(2, 20, 1) / 100;            // Anteil ausfallgefährdeter Kredite
  const sens = r.stufe(80, 98, 1) / 100;          // Frühwarnsystem schlägt bei gefährdeten an
  const fehl = r.stufe(3, 15, 1) / 100;           // Fehlalarm bei gesunden
  const pb = pa * sens + (1 - pa) * fehl;
  const bayes = (pa * sens) / pb;
  const text = `${pz(pa, 0)} der Kredite einer Bank sind ausfallgefährdet. Ein Frühwarnsystem schlägt bei ausfallgefährdeten Krediten mit ${pz(sens, 0)} Wahrscheinlichkeit an, bei gesunden Krediten (Fehlalarm) mit ${pz(fehl, 0)}.`;
  const total = [
    St("Ereignisse: A = „Kredit ausfallgefährdet“, W = „System schlägt an“. Totale Wahrscheinlichkeit (beide Wege zur Warnung addieren):", `P(W) = P(A) \\cdot P(W|A) + P(\\bar{A}) \\cdot P(W|\\bar{A})`),
    St("Einsetzen:", `P(W) = ${tzk(pa, 2)} \\cdot ${tzk(sens, 2)} + ${tzk(1 - pa, 2)} \\cdot ${tzk(fehl, 2)} = ${tz(pa * sens, 4)} + ${tz((1 - pa) * fehl, 4)} = \\mathbf{${tz(pb, 4)}}`),
  ];
  if (stufe === 2) {
    return {
      text: text + "\nMit welcher Wahrscheinlichkeit schlägt das System bei einem zufällig gewählten Kredit an?",
      gefragt: [feld("pw", "P(System schlägt an)", "wkt", pb)],
      kontrolle: [feld("paw", "P(gefährdet und Warnung)", "wkt", pa * sens)],
      loesung: total,
      merke: "Baumdiagramm: Wahrscheinlichkeiten entlang eines Pfades multiplizieren, Pfade mit demselben Ergebnis addieren.",
    };
  }
  return {
    text: text + "\nDas System schlägt bei einem Kredit an. Wie groß ist die Wahrscheinlichkeit, dass dieser Kredit tatsächlich ausfallgefährdet ist?",
    gefragt: [feld("pab", "P(gefährdet | Warnung)", "wkt", bayes)],
    kontrolle: [feld("pw", "P(System schlägt an)", "wkt", pb)],
    loesung: [
      ...total,
      St("Satz von Bayes – Anteil des „echten“ Pfades an allen Warnungen:", `P(A|W) = \\frac{P(A) \\cdot P(W|A)}{P(W)} = \\frac{${tz(pa * sens, 4)}}{${tz(pb, 4)}} = \\mathbf{${tz(bayes, 4)}}`),
      ...(bayes < 0.5 ? [St(`Nur rund ${pz(bayes, 0)} der Warnungen betreffen wirklich gefährdete Kredite – bei seltenen Ereignissen erzeugen schon wenige Fehlalarme viele falsche Treffer.`)] : [St(`Zum Vergleich: Ohne Warnung läge die Wahrscheinlichkeit nur bei ${pz(pa, 0)} – die Warnung erhöht sie auf rund ${pz(bayes, 0)}.`)]),
    ],
    merke: "Bayes = gesuchter Pfad ÷ alle Pfade, die zur Beobachtung führen.",
  };
}

// ---------------------------------------------------------------- Diskrete Zufallsvariable
export function zufallsvariable(r, stufe) {
  const werte = r.janein() ? [0, 1, 2, 3] : [0, 1, 2, 3, 4];
  let ps;
  do {
    const roh = werte.map(() => r.int(1, 9));
    const sum = S.summe(roh);
    ps = roh.map((x) => Math.round((x / sum) * 20) / 20);
  } while (Math.abs(S.summe(ps) - 1) > 1e-9 || ps.some((p) => p <= 0));
  const { e, v, s } = S.diskretEV(werte, ps);
  const fehlt = stufe >= 2 ? r.int(0, werte.length - 1) : -1;
  const tabelle = { kopf: ["xᵢ (Ausfälle)", ...werte.map(String)], zeilen: [["P(X = xᵢ)", ...ps.map((p, j) => (j === fehlt ? "?" : zahlKurz(p, 2)))]] };
  const eTex = `E(X) = \\sum x_i \\cdot p_i = ${werte.map((x, j) => `${x} \\cdot ${tzk(ps[j], 2)}`).join(" + ")} = \\mathbf{${tzk(e, 4)}}`;
  const intro = "X = Anzahl der Kreditausfälle in einem kleinen Portfolio pro Jahr. Die Wahrscheinlichkeitsverteilung lautet:";
  if (stufe === 1) {
    return {
      text: `${intro}\nBerechne den Erwartungswert E(X).`,
      tabelle,
      gefragt: [feld("e", "E(X)", "zahl", e, { stellen: 2, tol: 0.006 })],
      kontrolle: [],
      loesung: [St("Erwartungswert = jeder Wert mal seine Wahrscheinlichkeit, aufsummiert:", eTex)],
      merke: "Der Erwartungswert ist der langfristige Durchschnitt – er muss selbst kein möglicher Wert sein.",
    };
  }
  const gefragt = [feld("p", `Fehlende Wahrscheinlichkeit P(X = ${werte[fehlt]})`, "wkt", ps[fehlt], { stellen: 2 }), feld("e", "E(X)", "zahl", e, { stellen: 2, tol: 0.006 })];
  if (stufe === 3) gefragt.push(feld("v", "Var(X)", "zahl", v, { stellen: 4, tol: 0.006 }), feld("s", "Standardabweichung σ", "zahl", s, { stellen: 4, tol: 0.004 }));
  const ex2 = S.summe(werte.map((x, j) => x * x * ps[j]));
  return {
    text: `${intro}\nBestimme die fehlende Wahrscheinlichkeit und E(X)${stufe === 3 ? " sowie Varianz und Standardabweichung" : ""}.`,
    tabelle,
    gefragt,
    kontrolle: stufe === 3 ? [feld("ex2", "E(X²)", "zahl", ex2, { stellen: 2, tol: 0.006 })] : [],
    loesung: [
      St("Alle Wahrscheinlichkeiten summieren sich zu 1:", `P(X = ${werte[fehlt]}) = 1 - (${ps.filter((_, j) => j !== fehlt).map((p) => tzk(p, 2)).join(" + ")}) = \\mathbf{${tzk(ps[fehlt], 2)}}`),
      St("Erwartungswert:", eTex),
      ...(stufe === 3 ? [
        St("Varianz über den Verschiebungssatz:", `E(X^2) = ${werte.map((x, j) => `${x}^2 \\cdot ${tzk(ps[j], 2)}`).join(" + ")} = ${tzk(ex2, 4)}`),
        St("", `\\operatorname{Var}(X) = E(X^2) - E(X)^2 = ${tzk(ex2, 4)} - ${tzk(e, 4)}^2 = \\mathbf{${tz(v, 4)}}`),
        St("Standardabweichung:", `\\sigma = \\sqrt{${tz(v, 4)}} = \\mathbf{${tz(s, 4)}}`),
      ] : []),
    ],
    merke: "Erst die Summe-gleich-1-Probe, dann rechnen.",
  };
}

// ---------------------------------------------------------------- Binomialverteilung
export function binomial(r, stufe) {
  const n = r.int(5, 12), p = r.stufe(5, 25, 5) / 100;
  const ctx = `Ein Kreditportfolio besteht aus ${n} gleichartigen, unabhängigen Krediten. Jeder fällt im Jahr mit Wahrscheinlichkeit ${pz(p, 0)} aus. X = Anzahl der Ausfälle.`;
  const term = (k) => `\\binom{${n}}{${k}} \\cdot ${tzk(p, 2)}^{${k}} \\cdot ${tzk(1 - p, 2)}^{${n - k}}`;
  const voraus = St("X ist binomialverteilt (n unabhängige Versuche, je Erfolg/Misserfolg, gleiches p):", `P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}`);
  if (stufe === 1) {
    const k = r.int(0, Math.min(4, n)), w = S.binomP(n, p, k);
    return {
      text: `${ctx}\nWie groß ist die Wahrscheinlichkeit für genau ${k} Ausfälle?`,
      gefragt: [feld("p", `P(X = ${k})`, "wkt", w)],
      kontrolle: [feld("bk", `Binomialkoeffizient (${n} über ${k})`, "ganz", S.nk(n, k))],
      loesung: [voraus, St("Einsetzen:", `P(X = ${k}) = ${term(k)} = ${S.nk(n, k)} \\cdot ${tz(p ** k, 6)} \\cdot ${tz((1 - p) ** (n - k), 6)} = \\mathbf{${tz(w, 4)}}`)],
      merke: "Der Binomialkoeffizient zählt, an welchen Stellen die k Erfolge liegen können.",
    };
  }
  if (stufe === 2) {
    const k = r.int(1, 2), w = S.binomBis(n, p, k);
    return {
      text: `${ctx}\nWie groß ist die Wahrscheinlichkeit für höchstens ${k} Ausfälle?`,
      gefragt: [feld("p", `P(X ≤ ${k})`, "wkt", w)],
      kontrolle: Array.from({ length: k + 1 }, (_, j) => feld(`p${j}`, `P(X = ${j})`, "wkt", S.binomP(n, p, j))),
      loesung: [
        voraus,
        St(`„Höchstens ${k}“ heißt 0 bis ${k} Ausfälle – Einzelwahrscheinlichkeiten addieren:`, `P(X \\le ${k}) = ${Array.from({ length: k + 1 }, (_, j) => `P(X=${j})`).join(" + ")}`),
        ...Array.from({ length: k + 1 }, (_, j) => St("", `P(X = ${j}) = ${term(j)} = ${tz(S.binomP(n, p, j), 4)}`)),
        St("Summe:", `P(X \\le ${k}) = \\mathbf{${tz(w, 4)}}`),
      ],
      merke: "„höchstens k“ = P(X ≤ k), „weniger als k“ = P(X ≤ k − 1).",
    };
  }
  const k = r.int(2, 3), w = 1 - S.binomBis(n, p, k - 1), e = n * p, sd = Math.sqrt(n * p * (1 - p));
  return {
    text: `${ctx}\nWie groß ist die Wahrscheinlichkeit für mindestens ${k} Ausfälle? Gib außerdem Erwartungswert und Standardabweichung von X an.`,
    gefragt: [feld("p", `P(X ≥ ${k})`, "wkt", w), feld("e", "E(X)", "zahl", e, { stellen: 2, tol: 0.006 }), feld("s", "σ(X)", "zahl", sd, { stellen: 4, tol: 0.002 })],
    kontrolle: [feld("q", `P(X ≤ ${k - 1})`, "wkt", S.binomBis(n, p, k - 1))],
    loesung: [
      voraus,
      St(`„Mindestens ${k}“ über das Gegenereignis „höchstens ${k - 1}“:`, `P(X \\ge ${k}) = 1 - P(X \\le ${k - 1}) = 1 - (${Array.from({ length: k }, (_, j) => tz(S.binomP(n, p, j), 4)).join(" + ")})`),
      St("", `P(X \\ge ${k}) = 1 - ${tz(S.binomBis(n, p, k - 1), 4)} = \\mathbf{${tz(w, 4)}}`),
      St("Erwartungswert und Standardabweichung der Binomialverteilung:", `E(X) = n \\cdot p = ${n} \\cdot ${tzk(p, 2)} = \\mathbf{${tzk(e, 2)}} \\qquad \\sigma = \\sqrt{n p (1-p)} = \\sqrt{${tzk(n * p * (1 - p), 4)}} = \\mathbf{${tz(sd, 4)}}`),
    ],
    merke: "„mindestens k“ = 1 − P(X ≤ k − 1).",
  };
}

// ---------------------------------------------------------------- Poissonverteilung
export function poisson(r, stufe) {
  const ctx = r.wahl([
    { ein: "Reklamation", mehr: "Reklamationen", je: "pro Tag", in: "an einem Tag" },
    { ein: "Kartensperrung", mehr: "Kartensperrungen", je: "pro Stunde", in: "in einer Stunde" },
    { ein: "Anruf bei der Störungshotline", mehr: "Anrufe bei der Störungshotline", je: "pro Viertelstunde", in: "in einer Viertelstunde" },
  ]);
  const anzahl = (k) => `${k} ${k === 1 ? ctx.ein : ctx.mehr}`;
  const voraus = St("Seltene, unabhängige Ereignisse pro Zeiteinheit → Poissonverteilung:", `P(X = k) = \\frac{\\lambda^k}{k!} \\cdot e^{-\\lambda}`);
  if (stufe === 1) {
    const l = r.stufe(5, 60, 5) / 10, k = r.int(0, 4), w = S.poissonP(l, k);
    return {
      text: `Im Mittel gibt es ${zahlKurz(l, 1)} ${ctx.mehr} ${ctx.je} (poissonverteilt).\nWie groß ist die Wahrscheinlichkeit für genau ${anzahl(k)} ${ctx.in}?`,
      gefragt: [feld("p", `P(X = ${k})`, "wkt", w)],
      kontrolle: [feld("e", "e^(−λ)", "zahl", Math.exp(-l), { stellen: 6 })],
      loesung: [voraus, St("Einsetzen:", `P(X = ${k}) = \\frac{${tzk(l, 1)}^{${k}}}{${k}!} \\cdot e^{-${tzk(l, 1)}} = \\frac{${tz(l ** k, 4)}}{${S.fakultaet(k)}} \\cdot ${tz(Math.exp(-l), 6)} = \\mathbf{${tz(w, 4)}}`)],
      merke: "λ ist zugleich Erwartungswert und Varianz der Poissonverteilung.",
    };
  }
  if (stufe === 2) {
    const l = r.stufe(10, 50, 5) / 10, k = r.int(1, 3), w = S.poissonBis(l, k);
    return {
      text: `Im Mittel gibt es ${zahlKurz(l, 1)} ${ctx.mehr} ${ctx.je} (poissonverteilt).\nWie groß ist die Wahrscheinlichkeit für höchstens ${anzahl(k)} ${ctx.in}?`,
      gefragt: [feld("p", `P(X ≤ ${k})`, "wkt", w)],
      kontrolle: Array.from({ length: k + 1 }, (_, j) => feld(`p${j}`, `P(X = ${j})`, "wkt", S.poissonP(l, j))),
      loesung: [
        voraus,
        St("Einzelwahrscheinlichkeiten addieren:", `P(X \\le ${k}) = e^{-${tzk(l, 1)}} \\left(${Array.from({ length: k + 1 }, (_, j) => `\\frac{${tzk(l, 1)}^{${j}}}{${j}!}`).join(" + ")}\\right)`),
        St("", `= ${tz(Math.exp(-l), 6)} \\cdot ${tz(S.summe(Array.from({ length: k + 1 }, (_, j) => l ** j / S.fakultaet(j))), 4)} = \\mathbf{${tz(w, 4)}}`),
      ],
      merke: "e^(−λ) ausklammern spart Tipparbeit.",
    };
  }
  const proStunde = r.stufe(2, 12, 1), minuten = r.wahl([10, 15, 20, 30, 40]);
  const l = (proStunde * minuten) / 60, w = 1 - Math.exp(-l);
  return {
    text: `Bei einer Hotline gehen durchschnittlich ${proStunde} Anrufe pro Stunde ein (poissonverteilt).\nWie groß ist die Wahrscheinlichkeit, dass in ${minuten} Minuten mindestens ein Anruf eingeht?`,
    gefragt: [feld("p", "P(X ≥ 1)", "wkt", w)],
    kontrolle: [feld("l", `λ für ${minuten} Minuten`, "zahl", l, { stellen: 4, tol: 0.0005 })],
    loesung: [
      St("λ auf den gefragten Zeitraum umrechnen (proportional):", `\\lambda = ${proStunde} \\cdot \\frac{${minuten}}{60} = ${tzk(l, 4)}`),
      St("Mindestens einer → Gegenereignis „keiner“:", `P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-${tzk(l, 4)}} = 1 - ${tz(Math.exp(-l), 4)} = \\mathbf{${tz(w, 4)}}`),
    ],
    merke: "λ immer erst auf das Zeitintervall der Frage umrechnen.",
  };
}

// ---------------------------------------------------------------- Stetige Gleichverteilung
export function gleichverteilung(r, stufe) {
  const a = r.stufe(0, 20, 5), b = a + r.stufe(10, 60, 5);
  const ctx = `Die Wartezeit X (in Minuten) auf einen Termin ist gleichverteilt zwischen ${a} und ${b} Minuten.`;
  const dichte = St("Dichte der stetigen Gleichverteilung auf [a; b]:", `f(x) = \\frac{1}{b-a} = \\frac{1}{${b} - ${a}} = \\frac{1}{${b - a}}`);
  if (stufe === 1) {
    let c, d;
    do { c = r.int(a, b - 1); d = r.int(c + 1, b); } while (d - c === b - a);
    const w = (d - c) / (b - a);
    return {
      text: `${ctx}\nWie groß ist die Wahrscheinlichkeit, dass die Wartezeit zwischen ${c} und ${d} Minuten liegt?`,
      gefragt: [feld("p", `P(${c} ≤ X ≤ ${d})`, "wkt", w)],
      kontrolle: [],
      loesung: [dichte, St("Wahrscheinlichkeit = Fläche = Breite des Intervalls mal Höhe:", `P(${c} \\le X \\le ${d}) = \\frac{${d} - ${c}}{${b - a}} = \\mathbf{${tz(w, 4)}}`)],
      merke: "Bei stetigen Verteilungen ist P(X = x) = 0 – ≤ und < sind deshalb gleichwertig.",
    };
  }
  if (stufe === 2) {
    const e = (a + b) / 2, v = (b - a) ** 2 / 12, s = Math.sqrt(v);
    return {
      text: `${ctx}\nBerechne Erwartungswert und Standardabweichung von X.`,
      gefragt: [feld("e", "E(X)", "zahl", e, { stellen: 2, tol: 0.006 }), feld("s", "σ(X)", "zahl", s, { stellen: 2, tol: 0.006 })],
      kontrolle: [feld("v", "Var(X)", "zahl", v, { stellen: 2, tol: 0.006 })],
      loesung: [
        St("Erwartungswert = Mitte des Intervalls:", `E(X) = \\frac{a+b}{2} = \\frac{${a} + ${b}}{2} = \\mathbf{${tzk(e, 2)}}`),
        St("Varianz:", `\\operatorname{Var}(X) = \\frac{(b-a)^2}{12} = \\frac{${b - a}^2}{12} = ${tz(v, 4)}`),
        St("Standardabweichung:", `\\sigma = \\sqrt{${tz(v, 4)}} = \\mathbf{${tz(s, 2)}}`),
      ],
      merke: "Die 12 im Nenner der Varianz muss man auswendig können.",
    };
  }
  const p = r.wahl([0.1, 0.2, 0.25, 0.75, 0.8, 0.9]), x = a + p * (b - a);
  return {
    text: `${ctx}\nWelche Wartezeit wird mit ${pz(p, 0)} Wahrscheinlichkeit nicht überschritten?`,
    gefragt: [feld("x", "Wartezeit x", "zahl", x, { stellen: 2, tol: 0.006, einheit: "Min." })],
    kontrolle: [],
    loesung: [
      St("Verteilungsfunktion der Gleichverteilung:", `F(x) = \\frac{x - a}{b - a}`),
      St(`Gleichung F(x) = ${zahlKurz(p, 2)} nach x auflösen:`, `x = a + ${tzk(p, 2)} \\cdot (b - a) = ${a} + ${tzk(p, 2)} \\cdot ${b - a} = \\mathbf{${tzk(x, 2)}}`),
    ],
    merke: "Quantil = Verteilungsfunktion rückwärts.",
  };
}

// ---------------------------------------------------------------- Normalverteilung
/** μ, σ und ein x mit ganzzahligem Wert und z auf genau zwei Stellen; Bargeld nie negativ (σ ≤ μ/4) */
function normalWerte(r) {
  let mu, sigma;
  do { sigma = r.wahl([4, 5, 8, 10, 20, 25, 40, 50]); mu = r.wahl([50, 100, 200, 250, 500, 1000, 1200]); } while (sigma * 4 > mu);
  let k;
  do k = r.int(-250, 250); while ((k * sigma) % 100 !== 0 || k === 0);
  return { mu, sigma, z: k / 100, x: mu + (k * sigma) / 100 };
}
/** Tabellenwert Φ(z) mit Rechenweg – bei negativem z über die Symmetrie */
function phiTex(z) {
  const w = S.phiTabelle(z);
  return z < 0 ? `\\Phi(${tz(z, 2)}) = 1 - \\Phi(${tz(-z, 2)}) = 1 - ${tz(S.phiTabelle(-z), 4)} = ${tz(w, 4)}` : `\\Phi(${tz(z, 2)}) = ${tz(w, 4)}`;
}
export function normal(r, stufe) {
  // Gelegentlich wird die Varianz statt der Standardabweichung genannt – typische Klausurfalle
  const mitVarianz = r.next() < 0.3;
  const ctx = (mu, s) => `Der tägliche Bargeldbedarf X einer Filiale (in Tsd. €) ist normalverteilt mit μ = ${zahl(mu, 0)} und ${mitVarianz ? `Varianz σ² = ${zahl(s * s, 0)}` : `σ = ${zahl(s, 0)}`}.`;
  const sigmaSchritt = (s) => (mitVarianz ? [St("Achtung, gegeben ist die Varianz – zuerst die Standardabweichung bilden:", `\\sigma = \\sqrt{${s * s}} = ${s}`)] : []);
  const stand = St("Standardisieren – jede Normalverteilung wird auf die Standardnormalverteilung zurückgeführt:", `z = \\frac{x - \\mu}{\\sigma}`);
  const symm = (z) => (z < 0 ? " Negativer z-Wert: Die Tabelle enthält nur z ≥ 0, deshalb Φ(−z) = 1 − Φ(z)." : "");
  if (stufe === 1) {
    const { mu, sigma, z, x } = normalWerte(r);
    const w = S.phiTabelle(z);
    return {
      text: `${ctx(mu, sigma)}\nWie groß ist die Wahrscheinlichkeit, dass der Bedarf höchstens ${zahl(x, 0)} beträgt? (Φ-Tabelle verwenden)`,
      gefragt: [feld("p", `P(X ≤ ${zahl(x, 0)})`, "wkt", w, { tol: 0.0011, fallen: [1 - w] })],
      kontrolle: [feld("z", "z-Wert", "zahl", z, { stellen: 2, tol: 0.001 })],
      loesung: [
        ...sigmaSchritt(sigma),
        stand,
        St("Einsetzen:", `z = \\frac{${x} - ${mu}}{${sigma}} = ${tz(z, 2)}`),
        St(`In der Tabelle ablesen.${symm(z)}`, `P(X \\le ${x}) = ${phiTex(z).replace(/= ([\d{},]+)$/, "= \\mathbf{$1}")}`),
      ],
      merke: mitVarianz ? "σ² gegeben? Erst die Wurzel ziehen – sonst stimmt kein z-Wert." : "Φ(−z) = 1 − Φ(z).",
    };
  }
  if (stufe === 2) {
    const A = normalWerte(r);
    if (r.janein()) {
      const w = 1 - S.phiTabelle(A.z);
      return {
        text: `${ctx(A.mu, A.sigma)}\nMit welcher Wahrscheinlichkeit liegt der Bedarf über ${zahl(A.x, 0)}?`,
        gefragt: [feld("p", `P(X > ${zahl(A.x, 0)})`, "wkt", w, { tol: 0.0011, fallen: [1 - w] })],
        kontrolle: [feld("z", "z-Wert", "zahl", A.z, { stellen: 2, tol: 0.001 })],
        loesung: [
          ...sigmaSchritt(A.sigma),
          stand,
          St("Einsetzen:", `z = \\frac{${A.x} - ${A.mu}}{${A.sigma}} = ${tz(A.z, 2)}`),
          St(`Tabellenwert.${symm(A.z)}`, phiTex(A.z)),
          St("„Größer als“ über das Gegenereignis:", `P(X > ${A.x}) = 1 - ${tz(S.phiTabelle(A.z), 4)} = \\mathbf{${tz(w, 4)}}`),
        ],
        merke: "Die Tabelle liefert immer P(X ≤ x). Alles andere über 1 − … oder Differenzen.",
      };
    }
    let k2;
    do k2 = r.int(-250, 250); while ((k2 * A.sigma) % 100 !== 0 || k2 === Math.round(A.z * 100));
    const z1 = Math.min(A.z, k2 / 100), z2 = Math.max(A.z, k2 / 100);
    const x1 = A.mu + z1 * A.sigma, x2 = A.mu + z2 * A.sigma;
    const p1 = S.phiTabelle(z1), p2 = S.phiTabelle(z2), w = p2 - p1;
    return {
      text: `${ctx(A.mu, A.sigma)}\nWie groß ist die Wahrscheinlichkeit, dass der Bedarf zwischen ${zahl(x1, 0)} und ${zahl(x2, 0)} liegt?`,
      gefragt: [feld("p", `P(${zahl(x1, 0)} ≤ X ≤ ${zahl(x2, 0)})`, "wkt", w, { tol: 0.0015, fallen: [p2 + p1, 1 - w] })],
      kontrolle: [feld("z1", "unterer z-Wert", "zahl", z1, { stellen: 2, tol: 0.001 }), feld("z2", "oberer z-Wert", "zahl", z2, { stellen: 2, tol: 0.001 })],
      loesung: [
        ...sigmaSchritt(A.sigma),
        stand,
        St("Beide Grenzen standardisieren:", `z_1 = \\frac{${x1} - ${A.mu}}{${A.sigma}} = ${tz(z1, 2)} \\qquad z_2 = \\frac{${x2} - ${A.mu}}{${A.sigma}} = ${tz(z2, 2)}`),
        St(`Tabellenwerte.${symm(z1)}`, `\\begin{aligned}${phiTex(z2)} \\\\ ${phiTex(z1)}\\end{aligned}`),
        St("Differenz der Verteilungsfunktion:", `P = ${tz(p2, 4)} - ${tz(p1, 4)} = \\mathbf{${tz(w, 4)}}`),
      ],
      merke: "Intervall = obere Grenze minus untere Grenze, beide als Φ-Wert.",
    };
  }
  let mu, sigma;
  do { mu = r.wahl([100, 200, 500, 1000]); sigma = r.wahl([10, 20, 25, 40, 50]); } while (sigma * 4 > mu);
  const p = r.wahl([0.9, 0.95, 0.975, 0.99, 0.8, 0.75]);
  const z = S.quantilKlausur(p), x = mu + z * sigma;
  return {
    text: `${ctx(mu, sigma)}\nWie viel Bargeld (in Tsd. €) muss die Filiale vorhalten, damit der Bedarf mit ${pz(p, 1)} Wahrscheinlichkeit gedeckt ist?`,
    gefragt: [feld("x", "Bargeldbestand", "zahl", x, { stellen: 2, tol: sigma * 0.011, einheit: "Tsd. €", fallen: [mu - z * sigma] })],
    kontrolle: [feld("z", "z-Wert (Quantil)", "zahl", z, { stellen: 3, tol: 0.011 })],
    loesung: [
      ...sigmaSchritt(sigma),
      St(`Gesucht ist x mit P(X ≤ x) = ${zahlKurz(p, 3)}. In der Tabelle den Wert suchen, der ${zahlKurz(p, 3)} am nächsten kommt, und z ablesen (Tabelle rückwärts lesen)${p === 0.95 ? " – 0,95 liegt genau zwischen Φ(1,64) = 0,9495 und Φ(1,65) = 0,9505, deshalb z = 1,645" : ""}:`, `\\Phi(z) = ${tzk(p, 3)} \\;\\Rightarrow\\; z \\approx ${tzk(z, 3)}`),
      St("Rücktransformation:", `x = \\mu + z \\cdot \\sigma = ${mu} + ${tzk(z, 3)} \\cdot ${sigma} = \\mathbf{${tz(x, 2)}}`),
    ],
    merke: "Typische Quantile auswendig: z(0,90) ≈ 1,28, z(0,95) ≈ 1,645, z(0,975) = 1,96, z(0,99) ≈ 2,33.",
  };
}
