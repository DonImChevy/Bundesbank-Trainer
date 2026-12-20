// Statistik – reine Rechenfunktionen (ohne UI, getestet in tests/statistik.test.mjs).

export const summe = (xs) => xs.reduce((s, x) => s + x, 0);
export const mittelwert = (xs) => summe(xs) / xs.length;
export const sortiert = (xs) => [...xs].sort((a, b) => a - b);

export function median(xs) {
  const s = sortiert(xs);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

/** Modus: alle häufigsten Werte (Liste) */
export function modus(xs) {
  const h = new Map();
  xs.forEach((x) => h.set(x, (h.get(x) || 0) + 1));
  const max = Math.max(...h.values());
  return [...h].filter(([, c]) => c === max).map(([x]) => x).sort((a, b) => a - b);
}

export const spannweite = (xs) => Math.max(...xs) - Math.min(...xs);

/** Empirische Varianz (Division durch n) */
export function varianz(xs) {
  const m = mittelwert(xs);
  return summe(xs.map((x) => (x - m) ** 2)) / xs.length;
}
/** Stichprobenvarianz (Division durch n − 1) */
export function stichprobenvarianz(xs) {
  const m = mittelwert(xs);
  return summe(xs.map((x) => (x - m) ** 2)) / (xs.length - 1);
}
export const standardabweichung = (xs) => Math.sqrt(varianz(xs));
export const variationskoeffizient = (xs) => standardabweichung(xs) / mittelwert(xs);

// ---------------------------------------------------------------- Kombinatorik
export function fakultaet(n) {
  let f = 1;
  for (let k = 2; k <= n; k++) f *= k;
  return f;
}
/** Binomialkoeffizient n über k */
export function nk(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let r = 1;
  for (let j = 1; j <= k; j++) r = (r * (n - k + j)) / j;
  return Math.round(r);
}
/** Variation ohne Wiederholung: n! / (n − k)! */
export function variationOhne(n, k) {
  let r = 1;
  for (let j = 0; j < k; j++) r *= n - j;
  return r;
}
export const variationMit = (n, k) => n ** k;
export const kombinationOhne = nk;
export const kombinationMit = (n, k) => nk(n + k - 1, k);

// ---------------------------------------------------------------- Diskrete Verteilungen
export const binomP = (n, p, k) => nk(n, k) * p ** k * (1 - p) ** (n - k);
export function binomBis(n, p, k) {
  let s = 0;
  for (let j = 0; j <= k; j++) s += binomP(n, p, j);
  return s;
}
export const poissonP = (lambda, k) => (Math.exp(-lambda) * lambda ** k) / fakultaet(k);
export function poissonBis(lambda, k) {
  let s = 0;
  for (let j = 0; j <= k; j++) s += poissonP(lambda, j);
  return s;
}

/** Erwartungswert und Varianz einer diskreten Zufallsvariablen (werte, wahrscheinlichkeiten) */
export function diskretEV(werte, ps) {
  const e = summe(werte.map((x, j) => x * ps[j]));
  const v = summe(werte.map((x, j) => (x - e) ** 2 * ps[j]));
  return { e, v, s: Math.sqrt(v) };
}

// ---------------------------------------------------------------- Normalverteilung
/** Fehlerfunktion: Taylorreihe für |x| < 3, asymptotische Reihe von erfc darüber (Fehler < 1e-8) */
function erf(x) {
  const ax = Math.abs(x);
  if (ax < 3) {
    let sum = x, term = x;
    for (let n = 1; n < 200; n++) {
      term *= (-x * x) / n;
      const add = term / (2 * n + 1);
      sum += add;
      if (Math.abs(add) < 1e-17) break;
    }
    return (2 / Math.sqrt(Math.PI)) * sum;
  }
  const t = 1 / (2 * ax * ax);
  const reihe = 1 - t + 3 * t * t - 15 * t ** 3 + 105 * t ** 4;
  const erfc = (Math.exp(-ax * ax) / (ax * Math.sqrt(Math.PI))) * reihe;
  return Math.sign(x) * (1 - erfc);
}

/** Verteilungsfunktion der Standardnormalverteilung Φ(z), exakt */
export const phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

/** Tabellenwert Φ(z) wie in der Klausurtabelle: z auf 2 Stellen, Φ auf 4 Stellen */
export function phiTabelle(z) {
  const zr = Math.round(Math.abs(z) * 100) / 100;
  const v = Math.round(phi(zr) * 10000) / 10000;
  return z < 0 ? Math.round((1 - v) * 10000) / 10000 : v;
}

/** Quantil der Standardnormalverteilung (exakt, per Bisektion) */
export function phiInvers(p) {
  let lo = -8, hi = 8;
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (phi(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * Quantil wie in der Klausur aus der Tabelle: nächstliegender Tabellenwert = exaktes Quantil auf 2 Stellen.
 * Bei p = 0,95 bzw. 0,05 liegt der Wert genau zwischen zwei Tabellenzeilen → üblich ±1,645.
 */
export function quantilKlausur(p) {
  if (Math.abs(p - 0.95) < 1e-12) return 1.645;
  if (Math.abs(p - 0.05) < 1e-12) return -1.645;
  return Math.round(phiInvers(p) * 100) / 100;
}
