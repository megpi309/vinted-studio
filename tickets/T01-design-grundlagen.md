# T01 · Design-Grundlagen

**Seite:** Alle Seiten  
**Vorlage:** design/seiten/SchriftKit.dc.html

## Aufgaben
- `design/tokens.css` anlegen: Schriften, Größen, Farben, Ränder, Button-Maße aus DESIGN.md als CSS-Variablen.
- Google Fonts laden: Special Elite, Archivo Narrow 500, Homemade Apple.
- SVG-Filter `typeInk`, `inkLineT`, `inkStamp` einmal zentral einbauen.
- Papier-Textur `design/assets/papier-textur.png` ins Repo kopieren und als Ebene nutzbar machen.
- Kleine Bausteine: Seitentitel, Label, Tinten-Linie, Haupt-Button, kleiner Knopf, Stempel, Bleistift-Notiz.

## Akzeptanz
- [x] Eine Testseite zeigt alle Bausteine wie im Schrift-Kit.
- [x] Keine Farbe/Größe ist hart im Code, alles kommt aus tokens.css.

## Notiz nach Abschluss
**Gemacht**
- `design/tokens.css`: alle Werte aus DESIGN.md als Variablen mit Präfix `--vs-` (kein Konflikt mit den alten `--bg`/`--ink` in index.html).
- `design/bausteine.css`: `.vs-page` (Creme + Papier-Textur, multiply), `.vs-title`, `.vs-label`, `.vs-text`, `.vs-hint`, `.vs-price`, `.vs-ink-line`, `.vs-ink-box`, `.vs-button` (+ `--fixed`), `.vs-small-button` (sichtbar 32 px, Touchfläche 44 px), `.vs-stamp`, `.vs-note` (+ `--big`).
- `design/filter.js`: hängt `typeInk`, `inkLineT`, `inkStamp` und zusätzlich `pencilK` (Bleistift, aus dem Schrift-Kit) einmal ins Dokument.
- Google Fonts (Special Elite, Archivo Narrow 500, Homemade Apple), Tokens, Bausteine und Filter in `index.html` eingebunden – das bestehende Aussehen der App ändert sich dadurch noch nicht.
- Papier-Textur liegt schon in `design/assets/papier-textur.png`.
- Testseite: `design/testseite.html`, im Browser auf 390 px geprüft.

**Offen / Abweichungen**
- Schrift-Kit und DESIGN.md widersprechen sich teils (Label 10 vs. 11 px, Hinweis 9 vs. 11 px, Seitentitel Special Elite 24 px vs. Archivo Narrow 30–36 px, Button-Abstand 0,14 vs. 0,12em). Umgesetzt nach **DESIGN.md**.
- Aus Spannen gewählt: Seitentitel 34 px, Preis 40 px, Notiz 16 px, Notiz groß 32 px, Stempel 22 px.
- Noch nicht auf echtem iPhone-Safari getestet (nur Browser-Vorschau 390 px).
- Kleine Abstände (Innenabstände, Lücken) stehen noch direkt in den Bausteinen, nur Farben/Größen sind Tokens.
