# CONTEXT.md – Worum es geht

**Vinted Studio** ist eine private Web-App für die Besitzerin und ihre Freund:innen.
Man fotografiert ein Kleidungsstück, die KI erkennt Marke, Größe, Farbe usw., schreibt Titel und
Beschreibung und schlägt einen Preis vor. Danach kopiert man alles Schritt für Schritt in die Vinted-App.

## Ablauf (Seiten)
| Nr. | Seite | Zweck |
|---|---|---|
| 1 | Erster Start (Projektmappe) | erscheint **bei jedem Öffnen**; Name nur beim ersten Mal eingeben; „Mappe öffnen“ klappt den Deckel auf |
| 0 | Einrichtung | **nur einmal** nach Seite 1: eigene Schlüssel für Gemini und remove.bg holen und einfügen |
| 2 / 2b | Startseite / Startseite leer | letztes Inserat im Notizbuch-Look; ohne Inserat die leere Variante |
| 3a | Art wählen | Oberteil, Hose/Rock, Jacke/Mantel, Kleid, Schuhe, Tasche, Accessoire |
| 3 | Kamera | 4 geführte Fotos je nach Art, danach bis zu 6 Extras (max. 10) |
| 4 | Fotos ordnen | Reihenfolge (Foto 01 = Titelbild), antippen → Foto-Editor, halten & ziehen → umsortieren |
| 5 | Foto-Editor | Looks, Regler, Hintergrund entfernen (remove.bg), Pinsel, „für alle Fotos“ |
| 6 | KI-Analyse | Prüfbericht füllt sich Zeile für Zeile, Stempel „Geprüft“ |
| 7 | Inserat | alle Felder änderbar, Zustand, Preis, Textstil, Titel/Beschreibung/Hashtags kopieren |
| 8 | Vinted-Modus | Laufzettel mit 6 Schritten zum Hochladen bei Vinted |
| 9 | Entwürfe | alle Inserate als Collagen, Filter Entwurf/Online/Verkauft |
| 10 | Einstellungen | Name, eigene Schlüssel ändern, Standards, Entwürfe löschen |

## Technik heute
- GitHub Pages: `index.html` lädt `app.jsx` per Babel.
- Bisher liefen KI und Freistellen über einen Cloudflare-Worker mit Zugangscode. **Der fällt weg** (siehe DECISIONS.md).
- Entwürfe und Fotos liegen im Gerät (localStorage / IndexedDB für Bilder).
