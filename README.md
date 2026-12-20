# PraxisMission

Interaktive Lern-App für LF4 (FOS Gesundheit & Soziales): Begüm und Irem gründen eine Physiotherapiepraxis in Hannover – und lernen dabei die wirtschaftlichen Fachbegriffe.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Fortschritt in `localStorage` · responsive (Smartphone, Tablet, Laptop)

## Starten

```bash
npm install
npm run dev       # Entwicklung: http://localhost:5173
npm run build     # Produktions-Build nach dist/
npm run preview   # Build lokal ansehen
```

## Tests

```bash
npm test              # alles
npm run test:content  # Inhalte & Logik (ohne Browser, Node Test Runner)
npm run test:e2e      # Build + Browser-Test der kompletten App
```

- `tests/content.test.mjs` prüft alle Antwortschlüssel, Optionen, Erklärungen, das Glossar, die Quiz-Abdeckung aller Level, das Mischen der Antworten und unbenutzte Imports.
- `tests/e2e.mjs` spielt die gebaute App im Browser durch: alle 8 Level, Fehlerantworten, Budget-Challenge, Quiz (nicht bestanden / genau 80 % / 100 %), Zertifikat inkl. Druckansicht, Glossar-Suche, Präsentationsmodus, Zurücksetzen, kaputten bzw. gesperrten `localStorage` und fünf Bildschirmbreiten (320–1440 px).

Der Browser-Test nutzt den installierten Microsoft Edge (`playwright-core`, kein zusätzlicher Browser-Download). Mit `BROWSER_CHANNEL=chrome` läuft er in Google Chrome, mit `HEADED=1` sichtbar.

## Veröffentlichen

**Live:** https://basharalwarad.github.io/PraxisMission/

Jeder Push auf `main` startet `.github/workflows/deploy.yml`: Tests (Inhalte + Browser-Test in Chrome) → Build → Veröffentlichung auf dem Branch `gh-pages`. Schlägt ein Test fehl, wird nicht veröffentlicht.

Der Ordner `dist/` kann auf jedem statischen Hosting liegen (z. B. GitHub Pages, Netlify). Direkt als Datei (`file://`) öffnen funktioniert nicht, weil Browser dort keine JavaScript-Module laden.

## Inhalte

| Bereich | Datei |
|---|---|
| 8 Level: Fachbegriffe, Beispiele, Übungen | `src/data/levels.js` |
| Abschlussquiz (30 Fragen, Bestehensgrenze) | `src/data/quiz.js` |

Das Glossar wird automatisch aus den Fachbegriffen aller Level erstellt.

Übungstypen: `assign` (Zuordnen), `order` (Pyramide sortieren), `budget` (Budget-Challenge), `circuit` (Wirtschaftskreislauf), `mc` (Multiple Choice / Fallbeispiele).

## Funktionen

- Level schalten sich nacheinander frei, 1–3 Sterne pro Level
- Die Praxis-Illustration wächst mit dem Fortschritt und wird nach dem Quiz eröffnet
- Lernkarten-Modus, deutsche Vorlesefunktion (Browser-Stimme), durchsuchbares Glossar
- Separates Abschlussquiz mit Erklärungen und „Das solltest du wiederholen“
- Zertifikat mit Namen, druckbar bzw. als PDF speicherbar
- Präsentationsmodus (alle Level frei) und Zurücksetzen unter „Erfolge“
- Fortschritt wird pro Browser/Gerät in `localStorage` gespeichert (Schlüssel `praxismission:v1`)
