# T05 · Worker entfernen, APIs direkt

**Seite:** –  
**Vorlage:** –

## Aufgaben
- Alle Aufrufe über den Cloudflare-Worker und den Zugangscode entfernen.
- Gemini direkt aus dem Browser mit dem Schlüssel der Person aufrufen (Modell wie bisher, mit Fallback).
- remove.bg direkt aufrufen. **Zuerst prüfen**, ob remove.bg Aufrufe aus dem Browser erlaubt (CORS). Falls nicht: anhalten und Optionen vorschlagen (z. B. Freistellen im Browser mit einer Bibliothek), nicht selbst entscheiden.
- Zeitlimit 45 s für die Detail-Analyse, danach automatisch schnelle Variante; klare Meldung, wenn beides scheitert.

## Akzeptanz
- [ ] App funktioniert ohne Worker.
- [ ] Keine Schlüssel in Logs, URLs oder im Repo.

## Notiz nach Abschluss
_(von Claude Code ausfüllen)_
