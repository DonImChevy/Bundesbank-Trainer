# Bundesbank-Trainer – Hinweise für Claude

Persönliche Lern-App (PWA) fürs Grundstudium Zentralbankwesen (Start 01.04.2027, 5 Klausuren ca. 09/2027).
Vanilla-JS-ES-Module **ohne Build**, alles in `web/`, Deploy über GitHub Pages. Antworten an den Nutzer auf Deutsch.

## Regeln des Nutzers
- **Üben vor Bauen:** MVP höchstens 2–3 Wochenenden. Danach neue Funktionen nur, wenn beim Üben ein konkretes Problem aufgefallen ist. Ab April 2027 nur noch Inhalte. Wenn der Nutzer Funktionen statt Inhalte will, freundlich daran erinnern.
- **Keine Skriptinhalte im Repo** (öffentlich!): nur eigene Formulierungen und generierte Aufgaben. Material aus Vorlesungen bleibt privat.
- **Fachlich korrekt:** Jede Rechnung kommt aus `web/js/rechnen/` (rein, getestet). Neue Formeln zuerst dort mit Referenzwerten (Tabelle/Excel) testen.
- Nutzer lernt Rechnen am besten **an einem konkreten Beispiel Schritt für Schritt**: Lösungswege immer Formel → eingesetzt → Ergebnis, mit den Zahlen der Aufgabe.
- **Theorie zählt so viel wie Üben** (Nutzer, 22.12.2026). Aufgenommen wird nur, was laut öffentlichem Modulkatalog im Modul steht und mit mindestens 80 % Sicherheit in der Klausur vorkommen kann; Standardstoff ohne ausdrückliche Nennung trägt `quelle: "standard"` und wird im Kapitel so gekennzeichnet. Mit Skripten ab April erweitern.
- **Gestaltung darf nicht nach Vorlage aussehen** (Nutzer: kein „Standard-KI-Slop“). Größere Umbauten von einem zweiten Agenten als Nutzer prüfen lassen.
- Konventionen (bis die Vorlesung anderes sagt): q = 1 + i, Faktoren 6 Stellen, Euro auf Cent; Stückzinsen act/act; Geldmarkt act/360, deutsche kaufmännische Methode 30/360; IZF per linearer Interpolation; Normalverteilung mit Φ-Tabelle (z auf 2 Stellen, Φ auf 4), Quantile = nächster Tabellenwert (`quantilKlausur`, 0,95 → 1,645).

## Arbeitsablauf
- Bei jeder Änderung an `web/`: `VERSION` in `web/sw.js` erhöhen (`bbt-vN`), neue Dateien in `DATEIEN` (Test prüft das).
- Vor dem Push: `node --test tests/*.test.mjs`; Screenshots `cd web && python3 -m http.server 8765 &` dann `node tools/screens.mjs <ordner>` `[breite] [hell|dunkel|beide] [alle]` (412/820/1024/1440 px; „alle“ öffnet jedes Kapitel; meldet JS-Fehler, Überlauf und überlappende Beschriftungen in Grafiken; `SCHRIFT=130 node tools/screens.mjs …` prüft mit größerer Schrift, Handy auch mit 360 px). App-Icon: `node tools/icon.mjs`.

## Aufbau
- `js/module.js` – Module G1–G5 → Teile → Themen. Thema mit `typ` = Rechenthema (Text in `inhalte/lesen.js`), ohne = Theoriekapitel (`js/theorie/`). `TYPEN` = Generator je Typ.
- `js/rechnen/fima.js`, `js/rechnen/statistik.js` – reine Rechenfunktionen.
- `js/aufgaben/*.js` – Generatoren `(r, stufe) → { text, tabelle?, gefragt[], kontrolle[], loesung[{t, f}], merke?, plan? }`. `r` = Zufall aus `zufall.js` (Startwert → gleiche Aufgabe). Felder `{key, label, art: euro|prozent|wkt|zahl|ganz|wahl, wert, stellen?, tol?}`; Prozent als Dezimalzahl. Euro-Felder tragen `basis` (Summe der mit gerundeten Faktoren multiplizierten Beträge → Toleranz 0,011 + 6·10⁻⁵·basis), `fallen` (typische Fehlwerte, dürfen nicht innerhalb der Toleranz liegen) und ggf. `nichtNull`. Ungeeignete Ziehungen (`a.neu`, Wahrscheinlichkeit außerhalb 0,5–99,5 %, Fallen zu nah) zieht `taugt()` in `aufgabe.js` neu. **Bei jeder Generator-Änderung `GEN_VERSION` in `aufgabe.js` erhöhen** (Fehlerliste merkt sie sich als `gv`). `f` = TeX (KaTeX), Zahlen über `tz/te/tp/tq` aus `format.js`.
- `js/pruefen.js` – Eingaben lesen (deutsch/englisch, %), Toleranzen, „exakt“ vs. „richtig (Rundungsdifferenz)“.
- `js/inhalte/lesen.js` – Lesetext je Thema; Beispiel kommt live aus dem Generator (Seed 7, Stufe 1). In Texten `$…$` = Inline-Formel.
- `js/speicher.js` – localStorage `bbt.v1`: Tage, Typen (Verlauf der letzten 10), Fehlerliste (Typ/Seed/Stufe), Einstellungen; Export/Import JSON.
- **Theorie** `js/theorie/g1.js`…`g5.js`: Kapitel `{ leitfrage, kern, sprache?: "en", quelle?: "standard", abschnitte: [{ h, b: [Bausteine] }], fallen[], abfrage: [[Frage, Antwort]] }`. Leitfrage → Kernaussage → Abschnitte mit Zwischenfragen → Abfrage. G3 ist englisch (Klausursprache). Bausteine zeichnet `bausteine.js` (Text, Liste, `tab` mit `paar: 1` für zwei gleichrangige Spalten, Glossar, Vergleich, Ablauf, Stufenrechnung, Formel, Konto, Buchungssatz, Bilanz in Schritten, Beispiel, Matrix, Code, Grafik, Merksatz, Frage). `**fett**`, `$…$`, Pfeile `→ ↑ ↓` werden gezeichnet (fehlen in der Schrift). Zeitabhängige Werte tragen immer ein Datum. Höchstens ein Merksatz je Abschnitt, drei je Kapitel; Ablaufnummern nur, wenn die Reihenfolge zählt.
- Fragen-Kennung = `kapitel:hash(Frage)`: Wer den Fragetext ändert, setzt den Lernstand dieser Frage zurück.
- `js/wiederholung.js` – Lernkartei 1–3–7–14–30 Tage. `js/fortschritt.js` – fertig: Rechenthema ab 4 Aufgaben mit 70 % der letzten 10, Theorie wenn alle Fragen beantwortet und 70 % gewusst.
- `js/grafiken.js` – Icons `sym()`, Modulfiguren `figur()` und interaktive Grafiken `GRAFIKEN` (Regler/Auswahl zeichnen über `grafikNeu()` neu). Zahlen der Grafiken müssen zum Kapiteltext passen.
- `js/nachschlagen.js` – Suche und Begriffe, entstehen aus den Kapiteln (alle Bausteine; neue Bausteinart auch in `stuecke()` eintragen).
- Laufende Übungsrunde liegt in localStorage `bbt.runde` und wird nach dem Neuladen fortgesetzt (`sitzungSichern`/`sitzungLaden` in app.js).
- Tabellen am Handy (`tabelle()` in bausteine.js): kurze Zellen bleiben Spalten, genau eine Textspalte rückt unter die Zeilenbezeichnung (`.falte`), sonst gestapelt (`.stapel`). `` `Code` `` für Zellbezüge wie `$B$2`, sonst würden sie als Formel gesetzt.
- **Abgleich mit dem Modulkatalog** (Einstellung 10/2025 und 10/2026, gelesen am 22.12.2026): Verwaltungsakt gehört zu A4, nicht zu G4; Gesellschaftsrecht zu W4. Der Katalog für 04/2027 lag noch nicht vor, bei Erscheinen erneut abgleichen.
- `js/app.js` – UI: Hash-Routen `#/`, `#/m/<modul>`, `#/l/<thema>[/a<n>|/abfrage]`, `#/u/<typ|mix|fehler>`, `#/k/<thema|modul|faellig>`, `#/wiederholen`, `#/nachschlagen`, `#/tabelle`, `#/einstellungen`; `render()` baut die Seite, im Kapitel ändern Aktionen nur ihren Baustein (Leseposition bleibt). Aktionen über `data-a`/`data-v` und `AKTIONEN`.
- **Design „Zweitdruck“** (`css/app.css`): Jedes Modul ist ein Bogen in zwei Druckfarben, heller Bogen `--feld` und dunkle Druckfarbe `--m`; im Dunkelmodus tauschen sie. Jedes fertige Thema druckt ein Stück der Modulfigur (G1 Zinseszins-Säulen, G2 Bilanz, G3 Geldringe, G4 Normenpyramide, G5 Marktkreuz). Farben tragen Bedeutung: `--a` = Soll/Aktiva/Angebot, `--b` = Haben/Passiva/Nachfrage; Fläche = Menge; Doppelstrich (`.abschluss`) nur für das fertige Ergebnis; Falsches wird einmal durchgestrichen, die Lösung steht darunter. Anek Latin für alles außer Lesetext, Source Serif 4 nur für Lesetext. **Nicht verwenden:** Karten mit Schatten, farbige Seitenstreifen, Verläufe, Pillen, Fortschrittsringe, Versal-Labels, Emojis.
- Tests: `tests/rechnen.test.mjs` (Referenzwerte), `tests/aufgaben.test.mjs` (alle Generatoren × 3 Stufen × 150 Seeds: Musterlösung besteht Prüfung, KaTeX setzt alles, reproduzierbar), `tests/theorie.test.mjs` (Themen ⇄ Inhalte, Soll = Haben, Aktiva = Passiva, KaTeX, nachgerechnete Beispiele), `tests/wiederholung.test.mjs`, `tests/sw.test.mjs`.

## Nächste Schritte (Reihenfolge laut Nutzer)
Buchungssatz-Trainer (G2-2, klassische HGB-Buchführung) → Kostenrechnung/BWL-Rechnen (G2) → SQL im Browser (G1-2) → Klausursimulator. Sync zwischen Geräten (Supabase) wenn Export/Import nervt.
