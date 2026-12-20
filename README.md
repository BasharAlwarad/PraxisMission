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
