# Bundesbank-Trainer

Lern- und Übungs-App (PWA) fürs Grundstudium Zentralbankwesen (B.Sc.). Läuft offline auf Handy, iPad und PC.

**Privates Lernprojekt – nicht von der Deutschen Bundesbank oder ihrer Hochschule.** Alle Aufgaben sind selbst erstellt bzw. werden mit Zufallszahlen erzeugt; es enthält keine Inhalte aus Vorlesungsskripten.

## Was drin ist
- **Theorie zu allen fünf Klausuren:** 54 Kapitel zum Lesen, dazu 19 Rechenthemen mit Formeln und Beispielen. Umfang nach dem öffentlichen Modulkatalog.
- **Fragen am Ende jedes Kapitels,** die nach 1, 3, 7, 14 und 30 Tagen wiederkommen
- **Rechenaufgaben ohne Ende** (Finanzmathematik und Statistik) in drei Stufen mit Lösungsweg; falsch gelöste kommen mit denselben Zahlen wieder
- Interaktive Grafiken, Nachschlagen mit Suche und Begriffen (DE/EN), Φ-Tabelle, Tagesziel, Datensicherung als Datei

## Entwicklung
```
cd web && python3 -m http.server 8765      # http://localhost:8765
node --test tests/*.test.mjs                # Rechenkern, Generatoren, Theorie, Service Worker
node tools/screens.mjs <ordner>             # Screenshots hell/dunkel, meldet JS-Fehler
```
Vanilla-JS-ES-Module ohne Build. Deploy über GitHub Pages aus `web/` (Workflow `.github/workflows/pages.yml`, nur wenn die Tests grün sind).

Formelsatz: [KaTeX](https://katex.org) (MIT-Lizenz, `web/vendor/katex/`). Schriften: [Anek Latin](https://github.com/EkType/Anek) und [Source Serif 4](https://github.com/adobe-fonts/source-serif) (SIL Open Font License, `web/fonts/`).
