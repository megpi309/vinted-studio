# T02 · Navigation & Übergänge

**Seite:** Alle Seiten  
**Vorlage:** design/seiten/MusterUebergaenge.dc.html, ErsterStart.dc.html

## Aufgaben
- Einfacher Seiten-Wechsel ohne Router-Bibliothek (Zustand in React).
- Übergänge: vorwärts schiebt sich das neue Blatt von rechts drüber (alte Seite leicht zurück und dunkler), zurück zieht nach rechts weg.
- Foto antippen → Foto wächst vom Vorschaubild auf Editor-Größe.
- `prefers-reduced-motion`: nur Überblenden.

## Akzeptanz
- [x] Alle Wechsel zwischen den Seiten 1→0→2→3a→3→4→5/6→7→8 laufen mit den Übergängen.
- [x] Zurück-Links funktionieren überall.

## Notiz nach Abschluss
**Gemacht**
- Neuer Ablauf in `app.jsx` (`NeuApp`, `useBlattNavigation`, `SEITEN`), erreichbar über **`index.html?neu`**. Ohne `?neu` startet weiter die alte App, damit die Live-Version benutzbar bleibt, bis T03–T15 fertig sind.
- Seiten-Stapel in React-Zustand, kein Router. `go(id)` = vorwärts, `back()` = zurück, `back("start")` = mehrere Blätter zurück (Kamera „← Abbrechen“). Nach Einrichtung / „Fertig“ im Vinted-Modus beginnt der Stapel neu bei der Startseite.
- Übergänge in `design/bausteine.css`: vorwärts schiebt sich das Blatt von rechts drüber (altes Blatt −40 px, 97 %, 85 % Helligkeit), zurück zieht es nach rechts weg. Werte aus MusterUebergaenge als neue Tokens (`--vs-dur-page`, `--vs-under-*`, `--vs-sheet-shadow`, `--vs-zoom-shadow`).
- Foto antippen (Seite 4) → Foto wächst auf Editor-Größe (Seite 5), „← Fotos“/„Fertig“ schrumpft es zurück aufs Vorschaubild.
- `prefers-reduced-motion`: nur Überblenden (auch für den Foto-Zoom).
- Während eines Übergangs sind Klicks gesperrt; danach bekommt der Seitentitel den Fokus (VoiceOver), verdeckte Blätter sind `inert`.
- Alle Seiten sind Platzhalter (Titel, Kopfzeile, Haupt-Button) und werden in den jeweiligen Tickets ersetzt. Seiten 9/10 sind von der Startseite aus erreichbar.
- Im Browser auf 390 px geprüft: ganze Kette vor und zurück, Abbrechen, Entwürfe/Einstellungen, Foto-Zoom hin und zurück.

**Offen**
- Mappe aufklappen (3D, Seite 1) kommt mit T03; bis dahin normaler Blattwechsel.
- `hatSchluessel()` prüft vorläufig `localStorage["vs:schluessel:gemini"]`; T04 legt den echten Speicherort fest.
- „Weniger Bewegung“ konnte ich im Browser nicht simulieren → auf dem iPhone prüfen.
- Zurück-Wischgeste / Browser-Zurück-Taste sind noch nicht angebunden.
- Noch nicht auf echtem iPhone-Safari getestet.
