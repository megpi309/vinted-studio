# T05 · Worker entfernen, APIs direkt

**Seite:** –  
**Vorlage:** –

## Aufgaben
- Alle Aufrufe über den Cloudflare-Worker und den Zugangscode entfernen.
- Gemini direkt aus dem Browser mit dem Schlüssel der Person aufrufen (Modell wie bisher, mit Fallback).
- remove.bg direkt aufrufen. **Zuerst prüfen**, ob remove.bg Aufrufe aus dem Browser erlaubt (CORS). Falls nicht: anhalten und Optionen vorschlagen (z. B. Freistellen im Browser mit einer Bibliothek), nicht selbst entscheiden.
- Zeitlimit 45 s für die Detail-Analyse, danach automatisch schnelle Variante; klare Meldung, wenn beides scheitert.

## Akzeptanz
- [x] App funktioniert ohne Worker.
- [x] Keine Schlüssel in Logs, URLs oder im Repo.

## Notiz nach Abschluss
**CORS geprüft (vor dem Umbau)**
- remove.bg: Preflight `204`, `Access-Control-Allow-Origin: *`, `x-api-key` erlaubt → direkter Aufruf aus dem Browser geht.
- Gemini: Preflight `200`, Origin wird gespiegelt, `x-goog-api-key` erlaubt.

**Gemacht**
- `callWorker`, Zugangscode, `VSP_CONFIG` (index.html) und `worker/` entfernt. Alte Worker-Einstellungen (`vsp:settings`) werden beim Start aus dem Gerät gelöscht.
- Schlüssel: `getSchluessel()` / `saveSchluessel()` mit `localStorage["vs:schluessel:gemini"]` und `["vs:schluessel:removebg"]`. Sie gehen nur im Header (`x-goog-api-key`, `X-Api-Key`) raus, nie in URL oder Log.
- Gemini direkt, Modelle wie bisher mit Fallback: `gemini-flash-latest` → `gemini-2.5-flash`, schnell: `gemini-flash-lite-latest` → `gemini-2.5-flash-lite`.
- remove.bg direkt (Datei statt Base64, `size=preview`, kostenlos).
- Detail-Analyse: 45 s Zeitlimit, danach automatisch die schnelle Variante. Scheitern beide → Meldung „Die Analyse hat nicht geklappt – weder die genaue noch die schnelle Variante …“. Abbruch durch die Person löst keinen Fallback aus.
- KI und Freistellen sind getrennt verfügbar (nur Gemini-Schlüssel → KI an, Freistellen mit Hinweis aus).
- Zahnrad-Fenster der alten App: Felder „Gemini-Schlüssel“ und „remove.bg-Schlüssel“ statt Worker-Adresse/Zugangscode (Übergang bis T04). Fehlermeldungen und README angepasst.

**Getestet (Browser)**
- Falscher Gemini-Schlüssel → „Dein Gemini-Schlüssel ist ungültig“; falscher remove.bg-Schlüssel → „Dein remove.bg-Schlüssel ist ungültig“ (echte Aufrufe, CORS klappt).
- Zeitlimit: Detail-Aufruf hängt → nach 45 s schnelle Variante; beide scheitern → klare Meldung; Abbruch → kein Fallback.
- Repo durchsucht: keine Schlüssel, keine `console.log`.

**Offen**
- Mit echten Schlüsseln noch nicht getestet (habe keine) → bitte einmal Analyse + Freistellen auf dem iPhone probieren.
- Der Cloudflare-Worker läuft noch bei Cloudflare und kann dort gelöscht werden; die Schlüssel darin sollten dann widerrufen werden.
