# Bundesbank-Trainer

Lern- und Übungs-App (PWA) fürs Grundstudium Zentralbankwesen (B.Sc.). Läuft offline auf Handy, iPad und PC.

**Privates Lernprojekt – nicht von der Deutschen Bundesbank oder ihrer Hochschule.** Alle Aufgaben sind selbst erstellt bzw. werden mit Zufallszahlen erzeugt; es enthält keine Inhalte aus Vorlesungsskripten.

## Was drin ist (Stand MVP)
- **G1-3 Finanzmathematik:** Aufzinsen, Abzinsen, unterjährige Verzinsung, Stückzinsen (act/act), Kapitalwert, Annuitätenmethode, interner Zinsfuß, Tilgungspläne
- **G1-3 Statistik:** Lage- und Streuungsmaße, Kombinatorik, Wahrscheinlichkeiten/Bayes, diskrete Zufallsvariablen, Binomial-, Poisson-, Gleich- und Normalverteilung
- Je Thema **Grundlagen zum Lesen** (Formeln, Vorgehen, Signalwörter, typische Fehler, Begriffe DE/EN, Rechenbeispiel) und **unbegrenzt Übungsaufgaben** in drei Stufen mit Lösungsweg Schritt für Schritt
- Optionale Zwischenwerte, Toleranz bei Rundung, Fehlerliste (gleiche Zahlen kommen wieder), Tagesziel, Serie, Φ-Tabelle, Datensicherung als JSON

## Entwicklung
```
cd web && python3 -m http.server 8765      # http://localhost:8765
node --test tests/*.test.mjs                # Rechenkern, alle Generatoren, Service Worker
node tools/screens.mjs <ordner>             # Screenshots hell/dunkel, meldet JS-Fehler
```
Vanilla-JS-ES-Module ohne Build. Deploy über GitHub Pages aus `web/` (Workflow `.github/workflows/pages.yml`, nur wenn die Tests grün sind).

Formelsatz: [KaTeX](https://katex.org) (MIT-Lizenz, `web/vendor/katex/`).
