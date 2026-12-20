// Finanzmathematik – reine Rechenfunktionen (ohne UI, getestet in tests/fima.test.mjs).
// Konvention: Zinssatz i als Dezimalzahl (0,05 = 5 %), Zinsfaktor q = 1 + i.

/** Endwert bei Zinseszins: K_n = K_0 · q^n */
export const endwert = (k0, i, n) => k0 * (1 + i) ** n;

/** Barwert (Abzinsen): K_0 = K_n · q^(−n) */
export const barwert = (kn, i, n) => kn / (1 + i) ** n;

/** Abzinsungsfaktor q^(−n) */
export const abzinsungsfaktor = (i, n) => (1 + i) ** -n;

/** Laufzeit bis K_0 auf K_n wächst: n = ln(K_n/K_0) / ln(q) */
export const laufzeit = (k0, kn, i) => Math.log(kn / k0) / Math.log(1 + i);

/** Zinssatz, der K_0 in n Jahren auf K_n bringt: i = (K_n/K_0)^(1/n) − 1 */
export const zinssatz = (k0, kn, n) => (kn / k0) ** (1 / n) - 1;

/** Unterjährige Verzinsung: m Zinsperioden je Jahr zum relativen Zins i/m */
export const endwertUnterjaehrig = (k0, i, m, n) => k0 * (1 + i / m) ** (m * n);

/** Effektiver Jahreszins bei m Perioden: (1 + i/m)^m − 1 */
export const effektivzins = (i, m) => (1 + i / m) ** m - 1;

/** Konformer (äquivalenter) unterjähriger Zins zu einem Jahreszins: (1 + i)^(1/m) − 1 */
export const konformerZins = (i, m) => (1 + i) ** (1 / m) - 1;

/** Lineare (einfache) Verzinsung für t Tage, Basis 360 (deutsche kaufmännische Methode 30/360) */
export const zinsenLinear = (k, i, tage, basis = 360) => (k * i * tage) / basis;

/** Rentenbarwertfaktor (nachschüssig): (q^n − 1) / (q^n · i) */
export const rbf = (i, n) => (i === 0 ? n : ((1 + i) ** n - 1) / ((1 + i) ** n * i));

/** Annuitäten- bzw. Kapitalwiedergewinnungsfaktor: (q^n · i) / (q^n − 1) */
export const anf = (i, n) => (i === 0 ? 1 / n : ((1 + i) ** n * i) / ((1 + i) ** n - 1));

/** Rentenendwertfaktor (nachschüssig): (q^n − 1) / i */
export const ref = (i, n) => (i === 0 ? n : ((1 + i) ** n - 1) / i);

/** Kapitalwert: C_0 = −I_0 + Σ CF_t · q^(−t) (cfs[0] gehört zu t = 1) */
export function kapitalwert(i0, cfs, i) {
  return cfs.reduce((s, cf, t) => s + cf * (1 + i) ** -(t + 1), -i0);
}

/** Annuität einer Investition: Kapitalwert × Annuitätenfaktor */
export const annuitaetInvestition = (i0, cfs, i) => kapitalwert(i0, cfs, i) * anf(i, cfs.length);

/** Interner Zinsfuß exakt (Bisektion), Kapitalwert muss im Intervall das Vorzeichen wechseln */
export function izfExakt(i0, cfs, lo = -0.99, hi = 1) {
  let f = (r) => kapitalwert(i0, cfs, r);
  if (f(lo) * f(hi) > 0) return NaN;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/** Interner Zinsfuß nach linearer Interpolation (Regula falsi) aus zwei Versuchszinssätzen */
export function izfInterpolation(i1, kw1, i2, kw2) {
  return i1 - (kw1 * (i2 - i1)) / (kw2 - kw1);
}

/**
 * Tilgungsplan. art = "annuitaet" (gleichbleibende Rate) oder "raten" (gleichbleibende Tilgung).
 * Liefert je Jahr { jahr, anfang, zins, tilgung, rate, ende }. Ohne Rundung je Zeile.
 */
export function tilgungsplan(kredit, i, n, art = "annuitaet") {
  const zeilen = [];
  let rest = kredit;
  const a = kredit * anf(i, n);
  for (let jahr = 1; jahr <= n; jahr++) {
    const zins = rest * i;
    const tilgung = art === "annuitaet" ? a - zins : kredit / n;
    const rate = zins + tilgung;
    const ende = rest - tilgung;
    zeilen.push({ jahr, anfang: rest, zins, tilgung, rate, ende: Math.abs(ende) < 1e-6 ? 0 : ende });
    rest = ende;
  }
  return zeilen;
}

// ---------------------------------------------------------------- Stückzinsen (act/act, ICMA)

const TAG = 86400000;
/** Datum als UTC-Zeitstempel aus "JJJJ-MM-TT" */
export const datum = (s) => Date.parse(s + "T00:00:00Z");
/** Tage zwischen zwei Daten (bis ausschließlich) */
export const tageZwischen = (von, bis) => Math.round((datum(bis) - datum(von)) / TAG);

/**
 * Stückzinsen einer Anleihe mit jährlichem Kupon nach act/act (ICMA), Standard für Bundeswertpapiere:
 * Zinstage = letzter Kupontermin (einschließlich) bis Valuta (ausschließlich),
 * Periodentage = tatsächliche Tage der laufenden Kuponperiode.
 */
export function stueckzinsen(nennwert, kupon, letzterKupon, valuta) {
  const naechster = new Date(datum(letzterKupon));
  naechster.setUTCFullYear(naechster.getUTCFullYear() + 1);
  const naechsterStr = naechster.toISOString().slice(0, 10);
  const zinstage = tageZwischen(letzterKupon, valuta);
  const periodentage = tageZwischen(letzterKupon, naechsterStr);
  return { zinstage, periodentage, betrag: (nennwert * kupon * zinstage) / periodentage, naechster: naechsterStr };
}

/** Rundet kaufmännisch auf d Stellen (robust gegen 1,005-Fälle) */
export function runde(x, d = 2) {
  const f = 10 ** d;
  return (Math.sign(x) * Math.round(Math.abs(x) * (1 + 4 * Number.EPSILON) * f)) / f;
}

// ---------------------------------------------------------------- Rentenrechnung
/** Rentenendwert: r je Periode, nachschüssig (Zahlung am Periodenende) oder vorschüssig (am Anfang) */
export const rentenendwert = (r, i, n, vorschuessig = false) => r * ref(i, n) * (vorschuessig ? 1 + i : 1);
/** Rentenbarwert: heutiger Wert von n Zahlungen r */
export const rentenbarwert = (r, i, n, vorschuessig = false) => r * rbf(i, n) * (vorschuessig ? 1 + i : 1);

// ---------------------------------------------------------------- Tageszählung für lineare Zinsen
const teile = (s) => s.split("-").map(Number);
/**
 * Deutsche kaufmännische Zinsmethode 30/360: jeder Monat 30 Tage, das Jahr 360 Tage, der 31. zählt als 30.
 * (Sonderregeln zum Februarende hier bewusst nicht – die Aufgaben vermeiden diese Daten.)
 */
export function tage30360(von, bis) {
  const [j1, m1, t1] = teile(von), [j2, m2, t2] = teile(bis);
  return 360 * (j2 - j1) + 30 * (m2 - m1) + (Math.min(t2, 30) - Math.min(t1, 30));
}
/** act/360 (Euro-Geldmarkt, €STR, EURIBOR, Eurosystem): tatsächliche Tage, Jahr = 360 Tage */
export const tageAct = (von, bis) => tageZwischen(von, bis);
