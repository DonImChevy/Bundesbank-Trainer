// Modulstruktur Grundstudium (Quelle: Modulkatalog, Einstellungstermin 10/2025 und 10/2026; der für 04/2027 kann leicht abweichen).
// Themen mit `typ` haben Grundlagen (inhalte/lesen.js) und Aufgaben, alle anderen ein Theoriekapitel (theorie/).
// `klausur` = Dauer in Minuten laut Ausgestaltungsordnung des Prüfungsamts.

import * as FM from "./aufgaben/fima.js";
import * as ST from "./aufgaben/statistik.js";

export const MODULE = [
  {
    id: "G1", name: "Methodische Grundlagen & digitale Kompetenzen", kurz: "Methoden und Digitales", lp: 7, klausur: 180, farbe: "g1",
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
        { id: "st-begriffe", titel: "Merkmale, Skalen & Häufigkeiten" },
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
        { id: "projekt", titel: "Projektmanagement" },
        { id: "bpmn", titel: "Prozesse modellieren mit BPMN 2.0" },
        { id: "daten", titel: "Datenanalyse: Vorgehen & Datenqualität" },
        { id: "db-modell", titel: "Datenbanken: ER-Modell & Normalisierung" },
        { id: "sql", titel: "SQL-Abfragen" },
        { id: "excel", titel: "Excel: Finanzfunktionen & Auswertung" },
        { id: "innovation", titel: "Innovation & digitale Transformation" },
        { id: "agil", titel: "Agile Methoden & Design Thinking" },
      ] },
      { id: "G1-1", name: "Wissenschaftliches Arbeiten", themen: [{ id: "wa", titel: "Wissenschaftlich arbeiten, Word & Lernen" }] },
    ],
  },
  {
    id: "G2", name: "Allgemeine BWL 1", kurz: "BWL und Accounting", lp: 7, klausur: 180, farbe: "g2",
    teile: [
      { id: "G2-1", name: "Einführung in die BWL", themen: [
        { id: "bwl-grundbegriffe", titel: "Grundbegriffe, Kennzahlen & Ziele" },
        { id: "fuehrung", titel: "Unternehmensführung & Organisation" },
        { id: "entscheidung", titel: "Entscheidungstheorie" },
        { id: "bestellmenge", titel: "Beschaffung & optimale Bestellmenge" },
        { id: "produktion", titel: "Produktion & Gewinnschwelle" },
        { id: "marketing", titel: "Marketing" },
      ] },
      { id: "G2-2", name: "Accounting 1", themen: [
        { id: "bilanz-inventur", titel: "Inventur, Bilanz & GoB" },
        { id: "buchungssaetze", titel: "Buchungssätze & Konten" },
        { id: "buchen-abschluss", titel: "Abschreibung, Abgrenzung, Rückstellungen" },
        { id: "bewertung", titel: "Ansatz & Bewertung nach HGB" },
        { id: "bankabschluss", titel: "Jahresabschluss von Banken" },
        { id: "kostenarten", titel: "Kostenrechnung: Begriffe & Aufbau" },
        { id: "kalkulation", titel: "BAB & Zuschlagskalkulation" },
      ] },
    ],
  },
  {
    id: "G3", name: "Grundlagen der Kreditwirtschaft", kurz: "Banken und Eurosystem", lp: 8, klausur: 180, farbe: "g3",
    teile: [
      { id: "G3-1", name: "Kreditwesen & Bankwirtschaft", themen: [
        { id: "bankfunktionen", titel: "Was Banken leisten" },
        { id: "bankensystem", titel: "Drei-Säulen-System" },
        { id: "aktiv-passiv", titel: "Einlagen, Kredite & Sicherheiten" },
        { id: "aufsicht", titel: "Regulierung & Bankenaufsicht" },
        { id: "einlagensicherung", titel: "Einlagensicherung" },
        { id: "banken-trends", titel: "FinTech, Klimarisiken & Governance" },
      ] },
      { id: "G3-2", name: "Introduction to Central Banking", themen: [
        { id: "geld", titel: "Money: functions & aggregates" },
        { id: "geldschoepfung", titel: "Money creation & central bank balance sheet" },
        { id: "eu-recht", titel: "EU law and institutions" },
        { id: "eurosystem", titel: "The Eurosystem" },
        { id: "geldpolitik", titel: "Monetary policy" },
        { id: "bundesbank", titel: "Die Deutsche Bundesbank" },
        { id: "bargeld", titel: "Cash logistics" },
        { id: "zahlungsverkehr", titel: "Payments" },
      ] },
    ],
  },
  {
    id: "G4", name: "Grundlagen der Rechtsordnung", kurz: "Rechtsordnung", lp: 5, klausur: 120, farbe: "g4",
    teile: [
      { id: "G4a", name: "Staat & Grundrechte", themen: [
        { id: "rechtsordnung", titel: "Rechtsquellen & Staatsprinzipien" },
        { id: "grundrechte", titel: "Grundrechte & Verhältnismäßigkeit" },
        { id: "staatsorganisation", titel: "Verfassungsorgane & Gesetzgebung" },
      ] },
      { id: "G4b", name: "Bürgerliches Recht", themen: [
        { id: "gutachten", titel: "Gutachtenstil & Anspruchsaufbau" },
        { id: "vertrag", titel: "Willenserklärung & Vertrag" },
        { id: "schuldverhaeltnisse", titel: "Kauf, Pflichtverletzung, Delikt" },
        { id: "sachenrecht", titel: "Sachenrecht" },
      ] },
      { id: "G4c", name: "Handelsrecht", themen: [{ id: "hgb", titel: "Kaufmann, Register, Prokura" }] },
    ],
  },
  {
    id: "G5", name: "Principles of Economics", kurz: "Economics", lp: 5, klausur: 120, farbe: "g5",
    teile: [
      { id: "G5a", name: "Mikroökonomik", themen: [
        { id: "vwl-grundlagen", titel: "Knappheit & komparativer Vorteil" },
        { id: "markt", titel: "Angebot & Nachfrage" },
        { id: "elastizitaet", titel: "Elastizität & Wohlfahrt" },
        { id: "haushalt", titel: "Haushaltstheorie" },
        { id: "marktformen", titel: "Monopol, Wettbewerb, Marktversagen" },
      ] },
      { id: "G5b", name: "Makroökonomik", themen: [
        { id: "vgr", titel: "BIP & Inflation messen" },
        { id: "islm", titel: "Multiplikator & IS-LM" },
        { id: "asad", titel: "AS-AD & Konjunktur" },
        { id: "wachstum", titel: "Wachstum & Staat" },
      ] },
    ],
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
