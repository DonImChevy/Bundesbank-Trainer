// Modulstruktur Grundstudium (Quelle: Modulkatalog, Stand Einstellung 10/2025 – kann 04/2027 leicht abweichen).
// Themen mit `typ` sind aktiv (Lesen + Üben). Themen ohne `typ` sind geplant und werden als „folgt“ angezeigt.

import * as FM from "./aufgaben/fima.js";
import * as ST from "./aufgaben/statistik.js";

export const MODULE = [
  {
    id: "G1", name: "Methodische Grundlagen & digitale Kompetenzen", kurz: "Methoden & Digitales", lp: 7, farbe: "g1",
    teile: [
      { id: "G1-3a", name: "Finanzmathematik", themen: [
        { id: "fm-aufzinsen", titel: "Aufzinsen & Zinseszins", typ: "fm-aufzinsen" },
        { id: "fm-abzinsen", titel: "Abzinsen & Barwert", typ: "fm-abzinsen" },
        { id: "fm-unterjaehrig", titel: "Unterjährige Verzinsung", typ: "fm-unterjaehrig" },
        { id: "fm-linear", titel: "Tageszinsen: act/360 und 30/360", typ: "fm-linear" },
        { id: "fm-stueckzinsen", titel: "Stückzinsen", typ: "fm-stueckzinsen" },
        { id: "fm-rente", titel: "Rentenrechnung", typ: "fm-rente" },
        { id: "fm-kapitalwert", titel: "Kapitalwertmethode", typ: "fm-kapitalwert" },
        { id: "fm-annuitaet", titel: "Annuitätenmethode", typ: "fm-annuitaet" },
        { id: "fm-izf", titel: "Interner Zinsfuß", typ: "fm-izf" },
        { id: "fm-tilgung", titel: "Tilgungspläne", typ: "fm-tilgung" },
      ] },
      { id: "G1-3b", name: "Statistik", themen: [
        { id: "st-lage", titel: "Lagemaße", typ: "st-lage" },
        { id: "st-streuung", titel: "Streuungsmaße", typ: "st-streuung" },
        { id: "st-kombinatorik", titel: "Kombinatorik", typ: "st-kombinatorik" },
        { id: "st-wkt", titel: "Wahrscheinlichkeiten & Bayes", typ: "st-wkt" },
        { id: "st-zufallsvariable", titel: "Diskrete Zufallsvariablen", typ: "st-zufallsvariable" },
        { id: "st-binomial", titel: "Binomialverteilung", typ: "st-binomial" },
        { id: "st-poisson", titel: "Poissonverteilung", typ: "st-poisson" },
        { id: "st-gleich", titel: "Stetige Gleichverteilung", typ: "st-gleich" },
        { id: "st-normal", titel: "Normalverteilung", typ: "st-normal" },
      ] },
      { id: "G1-2", name: "Digitale Kompetenzen", themen: [
        { id: "sql", titel: "SQL-Abfragen (Kernbank-Datenmodell)" },
        { id: "er", titel: "ER-Modell & Normalisierung" },
        { id: "bpmn", titel: "BPMN 2.0" },
        { id: "agil", titel: "Agile Methoden & Design Thinking" },
      ] },
      { id: "G1-1", name: "Wissenschaftliches Arbeiten", themen: [{ id: "wa", titel: "Lerntechniken, Prüfungsarten, formale Regeln" }] },
    ],
  },
  {
    id: "G2", name: "Allgemeine BWL 1", kurz: "BWL & Accounting", lp: 7, farbe: "g2",
    teile: [
      { id: "G2-2", name: "Accounting 1", themen: [
        { id: "buchungssaetze", titel: "Buchungssätze (doppelte Buchführung)" },
        { id: "jahresabschluss", titel: "HGB-Jahresabschluss: Inventur, GoB, Ansatz, Bewertung" },
        { id: "bankabschluss", titel: "Jahresabschluss von Banken" },
        { id: "kostenrechnung", titel: "Kostenarten-, Kostenstellen-, Kostenträgerrechnung (BAB, Zuschlagskalkulation)" },
      ] },
      { id: "G2-1", name: "Einführung in die BWL", themen: [
        { id: "entscheidung", titel: "Entscheidungsregeln unter Unsicherheit" },
        { id: "bestellmenge", titel: "Optimale Bestellmenge" },
        { id: "bwl-grundbegriffe", titel: "Grundbegriffe, Ziele, Planung" },
      ] },
    ],
  },
  {
    id: "G3", name: "Grundlagen der Kreditwirtschaft", kurz: "Banken & Eurosystem", lp: 8, farbe: "g3",
    teile: [
      { id: "G3-1", name: "Kreditwesen & Bankwirtschaft", themen: [
        { id: "bankfunktionen", titel: "Funktionen & Geschäftsmodelle, Drei-Säulen-System" },
        { id: "aufsicht", titel: "Regulierung & Aufsicht (SSM, BaFin, Bundesbank)" },
      ] },
      { id: "G3-2", name: "Introduction to Central Banking (EN)", themen: [
        { id: "geldschoepfung", titel: "Money creation & central bank balance sheet" },
        { id: "eurosystem", titel: "Eurosystem, ECB/ESCB, independence" },
        { id: "zahlungsverkehr", titel: "Payments: cash cycle, transfers, direct debits, cards" },
      ] },
    ],
  },
  {
    id: "G4", name: "Grundlagen der Rechtsordnung", kurz: "GG, BGB, HGB", lp: 5, farbe: "g4",
    teile: [{ id: "G4", name: "Recht", themen: [
      { id: "staatsrecht", titel: "Staatsrecht: Rechtsquellen, Grundrechte, Staatsorganisation" },
      { id: "bgb", titel: "BGB: Vertragsrecht, gesetzliche Schuldverhältnisse, Sachenrecht" },
      { id: "hgb", titel: "HGB: Kaufmann, Handelsregister, Prokura" },
    ] }],
  },
  {
    id: "G5", name: "Principles of Economics", kurz: "VWL", lp: 5, farbe: "g5",
    teile: [{ id: "G5", name: "Economics", themen: [
      { id: "mikro", titel: "Mikro: Markt, Haushalt, Elastizitäten" },
      { id: "makro", titel: "Makro: VGR/BIP, Konjunktur, Wachstum, IS-LM/AS-AD" },
    ] }],
  },
];

/** Aufgabentypen: Generator + Anzeigename. */
export const TYPEN = {
  "fm-aufzinsen": { gen: FM.zinseszins, name: "Aufzinsen & Zinseszins" },
  "fm-abzinsen": { gen: FM.abzinsen, name: "Abzinsen & Barwert" },
  "fm-unterjaehrig": { gen: FM.unterjaehrig, name: "Unterjährige Verzinsung" },
  "fm-linear": { gen: FM.linear, name: "Tageszinsen" },
  "fm-stueckzinsen": { gen: FM.stueckzinsen, name: "Stückzinsen" },
  "fm-rente": { gen: FM.rente, name: "Rentenrechnung" },
  "fm-kapitalwert": { gen: FM.kapitalwert, name: "Kapitalwert" },
  "fm-annuitaet": { gen: FM.annuitaet, name: "Annuitätenmethode" },
  "fm-izf": { gen: FM.izf, name: "Interner Zinsfuß" },
  "fm-tilgung": { gen: FM.tilgung, name: "Tilgungsplan" },
  "st-lage": { gen: ST.lage, name: "Lagemaße" },
  "st-streuung": { gen: ST.streuung, name: "Streuungsmaße" },
  "st-kombinatorik": { gen: ST.kombinatorik, name: "Kombinatorik" },
  "st-wkt": { gen: ST.wahrscheinlichkeit, name: "Wahrscheinlichkeiten" },
  "st-zufallsvariable": { gen: ST.zufallsvariable, name: "Diskrete Zufallsvariable" },
  "st-binomial": { gen: ST.binomial, name: "Binomialverteilung" },
  "st-poisson": { gen: ST.poisson, name: "Poissonverteilung" },
  "st-gleich": { gen: ST.gleichverteilung, name: "Stetige Gleichverteilung" },
  "st-normal": { gen: ST.normal, name: "Normalverteilung" },
};
export const TYP_IDS = Object.keys(TYPEN);

export const ALLE_THEMEN = MODULE.flatMap((m) => m.teile.flatMap((t) => t.themen.map((th) => ({ ...th, modul: m.id, teil: t.id, teilName: t.name }))));
export const THEMA = Object.fromEntries(ALLE_THEMEN.map((t) => [t.id, t]));
export const MODUL = Object.fromEntries(MODULE.map((m) => [m.id, m]));
export const themenMitTyp = (modulId) => ALLE_THEMEN.filter((t) => t.typ && (!modulId || t.modul === modulId));
