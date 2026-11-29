# CLAUDE.md – Arbeitsregeln für Claude Code

Du arbeitest am Repo **vinted-studio**: eine private, kostenlose Web-App (PWA auf GitHub Pages),
mit der man aus Kleidungsfotos fertige Vinted-Inserate macht.

## Bevor du anfängst
1. Lies `CONTEXT.md` (was die App ist), `DESIGN.md` (wie sie aussieht) und `DECISIONS.md` (was feststeht).
2. Öffne das Ticket, das dir genannt wird (`tickets/Txx-….md`). Arbeite **immer nur an einem Ticket**.
3. Die Design-Vorlagen liegen in `design/seiten/` (eine HTML-Datei pro Bildschirm). Sie sind die Referenz für Aussehen und Texte – nicht für die Code-Struktur.

## Regeln
- Sprache der Oberfläche: **Deutsch**. Code-Kommentare kurz, gern Deutsch.
- Technik beibehalten: `index.html` + `app.jsx` (React über Babel im Browser), **kein Build-Schritt**, damit alles direkt auf GitHub bearbeitbar bleibt.
- Design-Werte nur aus `design/tokens.css` (Schriften, Farben, Linien, Texturen). Neue Werte nicht erfinden – fragen.
- Ziel-Gerät: iPhone, Breite 390 px, Safari. Jede Seite dort prüfen.
- Barrierefreiheit: echte `<button>`, `<a>`, `<input>` mit `<label>`; Text mindestens 11 px; Touch-Flächen mindestens 44 px.
- API-Schlüssel nur im Gerät speichern (`localStorage`), nie loggen, nie ins Repo schreiben.
- Kleine Commits mit klarer Nachricht, z. B. `T04: Einrichtungs-Seite mit Schlüssel-Test`.
- Wenn ein Ticket unklar ist oder etwas Design-Entscheidungen braucht: **anhalten und fragen**.

## Fertig heißt
- Alle Punkte unter „Akzeptanz“ im Ticket erfüllt.
- Auf 390 px Breite in Safari geprüft.
- Kurze Notiz am Ende des Tickets: was gemacht wurde, was offen ist.
