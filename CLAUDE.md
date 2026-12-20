# Bundesbank-Trainer – Hinweise für Claude

Persönliche Lern-App (PWA) fürs Grundstudium Zentralbankwesen (Start 01.04.2027, 5 Klausuren ca. 09/2027).
Vanilla-JS-ES-Module **ohne Build**, alles in `web/`, Deploy über GitHub Pages. Antworten an den Nutzer auf Deutsch.

## Regeln des Nutzers
- **Üben vor Bauen:** MVP höchstens 2–3 Wochenenden. Danach neue Funktionen nur, wenn beim Üben ein konkretes Problem aufgefallen ist. Ab April 2027 nur noch Inhalte. Wenn der Nutzer Funktionen statt Inhalte will, freundlich daran erinnern.
- **Keine Skriptinhalte im Repo** (öffentlich!): nur eigene Formulierungen und generierte Aufgaben. Material aus Vorlesungen bleibt privat.
- **Fachlich korrekt:** Jede Rechnung kommt aus `web/js/rechnen/` (rein, getestet). Neue Formeln zuerst dort mit Referenzwerten (Tabelle/Excel) testen.
- Nutzer lernt Rechnen am besten **an einem konkreten Beispiel Schritt für Schritt**: Lösungswege immer Formel → eingesetzt → Ergebnis, mit den Zahlen der Aufgabe.
- Lesen und Üben: je Thema Grundlagen (`inhalte/lesen.js`) **und** Aufgaben. Nur Basis, die sicher im Modul relevant ist; mit Skripten ab April erweitern.
- Konventionen (bis die Vorlesung anderes sagt): q = 1 + i, Faktoren 6 Stellen, Euro auf Cent; Stückzinsen act/act; Geldmarkt act/360, deutsche kaufmännische Methode 30/360; IZF per linearer Interpolation; Normalverteilung mit Φ-Tabelle (z auf 2 Stellen, Φ auf 4), Quantile = nächster Tabellenwert (`quantilKlausur`, 0,95 → 1,645).

## Arbeitsablauf
- Bei jeder Änderung an `web/`: `VERSION` in `web/sw.js` erhöhen (`bbt-vN`), neue Dateien in `DATEIEN` (Test prüft das).
- Vor dem Push: `node --test tests/*.test.mjs`; Screenshots `cd web && python3 -m http.server 8765 &` dann `node tools/screens.mjs <ordner>` (hell + dunkel, 430 px, meldet JS-Fehler und Überlauf).

## Aufbau
- `js/module.js` – Module G1–G5 → Teile → Themen. Thema mit `typ` = aktiv, ohne = „folgt“. `TYPEN` = Generator je Typ.
- `js/rechnen/fima.js`, `js/rechnen/statistik.js` – reine Rechenfunktionen.
- `js/aufgaben/*.js` – Generatoren `(r, stufe) → { text, tabelle?, gefragt[], kontrolle[], loesung[{t, f}], merke?, plan? }`. `r` = Zufall aus `zufall.js` (Startwert → gleiche Aufgabe). Felder `{key, label, art: euro|prozent|wkt|zahl|ganz|wahl, wert, stellen?, tol?}`; Prozent als Dezimalzahl. Euro-Felder tragen `basis` (Summe der mit gerundeten Faktoren multiplizierten Beträge → Toleranz 0,011 + 6·10⁻⁵·basis), `fallen` (typische Fehlwerte, dürfen nicht innerhalb der Toleranz liegen) und ggf. `nichtNull`. Ungeeignete Ziehungen (`a.neu`, Wahrscheinlichkeit außerhalb 0,5–99,5 %, Fallen zu nah) zieht `taugt()` in `aufgabe.js` neu. **Bei jeder Generator-Änderung `GEN_VERSION` in `aufgabe.js` erhöhen** (Fehlerliste merkt sie sich als `gv`). `f` = TeX (KaTeX), Zahlen über `tz/te/tp/tq` aus `format.js`.
- `js/pruefen.js` – Eingaben lesen (deutsch/englisch, %), Toleranzen, „exakt“ vs. „richtig (Rundungsdifferenz)“.
- `js/inhalte/lesen.js` – Lesetext je Thema; Beispiel kommt live aus dem Generator (Seed 7, Stufe 1). In Texten `$…$` = Inline-Formel.
- `js/speicher.js` – localStorage `bbt.v1`: Tage, Typen (Verlauf der letzten 10), Fehlerliste (Typ/Seed/Stufe), Einstellungen; Export/Import JSON.
- `js/app.js` – UI: Hash-Routen `#/`, `#/m/<modul>`, `#/l/<thema>`, `#/u/<typ|mix|fehler>`, `#/fehler`, `#/tabelle`, `#/einstellungen`; `render()` baut neu, Aktionen über `data-a`/`data-v` und `AKTIONEN`.
- Design: `css/app.css` – Papier/Tinte, Lösungsweg auf Karopapier, Modulfarben `.g1`–`.g5` über `--m`/`--m-flaeche`, hell und dunkel (`data-theme` oder System).
- Tests: `tests/rechnen.test.mjs` (Referenzwerte), `tests/aufgaben.test.mjs` (alle Generatoren × 3 Stufen × 150 Seeds: Musterlösung besteht Prüfung, KaTeX setzt alles, reproduzierbar), `tests/sw.test.mjs`.

## Nächste Schritte (Reihenfolge laut Nutzer)
Buchungssatz-Trainer (G2-2, klassische HGB-Buchführung) → Karteikarten mit Lernkartei + Import (G3/G5/G4, DE/EN) → Kostenrechnung/BWL-Rechnen (G2) → SQL im Browser (G1-2) → Klausursimulator. Sync zwischen Geräten (Supabase) wenn Export/Import nervt.
