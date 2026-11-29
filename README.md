# Vinted Studio Pro

Private App für dich und deine Freunde: Fotos machen, Artikel automatisch erkennen lassen, Hintergrund entfernen und den fertigen Vinted-Text kopieren. Alles läuft kostenlos.

**So funktioniert es:**
- **GitHub Pages** stellt die App kostenlos ins Internet.
- **Google Gemini** (kostenlos) erkennt Marke, Größe, Material und sortiert die Fotos.
- **remove.bg** (50 kostenlose Bilder pro Monat) entfernt den Hintergrund.
- **Eigene Schlüssel:** Jede Person trägt ihre eigenen kostenlosen Schlüssel in der App ein. Sie bleiben nur auf dem eigenen Gerät.

```
index.html            Startseite der App
app.jsx               der komplette App-Code – hier bearbeitest du alles
manifest.webmanifest  damit die App ein eigenes Icon auf dem Home-Bildschirm bekommt
icons/                App-Icons
design/               Design-Vorlagen, Tokens und Bausteine
tickets/              Aufgaben für den Umbau
```

---

## Einrichtung (einmalig, ca. 10 Minuten)

### 1. Repo auf GitHub anlegen
1. Erstelle ein Konto auf [github.com](https://github.com).
2. Klicke oben rechts auf **+ → New repository**, nenne es `vinted-studio` und wähle **Public**.
3. Klicke auf **uploading an existing file** und ziehe alle Dateien und Ordner aus diesem Paket hinein.
4. Klicke auf **Commit changes**.

### 2. GitHub Pages einschalten
1. Öffne im Repo **Settings → Pages**.
2. Wähle bei *Source* **Deploy from a branch**, dann Branch **main** und Ordner **/ (root)**.
3. Klicke auf **Save**. Nach 1–2 Minuten ist deine App erreichbar unter:
   `https://DEINNAME.github.io/vinted-studio/`

### 3. Gemini-Schlüssel holen (kostenlos)
1. Öffne [aistudio.google.com](https://aistudio.google.com) und melde dich mit Google an.
2. Klicke auf **Get API key → Create API key** und kopiere den Schlüssel.

### 4. remove.bg-Schlüssel holen (kostenlos)
1. Erstelle ein Konto auf [remove.bg](https://www.remove.bg).
2. Öffne **Dashboard → API Keys → New API Key** und kopiere den Schlüssel.

### 5. Auf dem iPhone installieren
1. Öffne **Safari** und gib deine App-Adresse ein: `https://DEINNAME.github.io/vinted-studio/`
2. Trage beim Zahnrad deine **beiden Schlüssel** aus Schritt 3 und 4 ein.
3. Tippe auf **Teilen → Zum Home-Bildschirm → Hinzufügen**.

Fertig. Deinen Freunden schickst du einfach den Link. Jede Person holt sich ihre eigenen Schlüssel (Schritt 3 und 4).

---

## Grenzen der kostenlosen Version

- **Gemini:** Es gibt Tageslimits pro Schlüssel. Wenn das Limit erreicht ist, zeigt die App eine Meldung. Am nächsten Tag geht es weiter. Im kostenlosen Tarif darf Google eingesendete Inhalte zur Verbesserung seiner Dienste verwenden. Schick also keine privaten Fotos durch die Analyse.
- **remove.bg:** 50 Freistellungen pro Monat und Konto, in Vorschau-Auflösung. Die App verfeinert die Kanten danach selbst auf voller Auflösung. Jedes Foto wird nur einmal an remove.bg geschickt. Look, Hintergrund und Pinsel kannst du danach beliebig ändern, ohne dass es nochmal zählt.
- **Entwürfe** werden nur auf dem jeweiligen Gerät gespeichert. Das Home-Bildschirm-Icon und Safari haben auf dem iPhone getrennte Speicher.

## Bearbeiten

- Kleine Änderungen machst du direkt auf github.com: Datei öffnen, Stift anklicken, ändern, **Commit changes**. Nach etwa einer Minute ist alles live.
- Die wichtigsten Stellen in `app.jsx` sind oben in der Datei beschrieben (Marken-Preise, Textstile, Bild-Looks).
- Für größere Umbauten kannst du `app.jsx` auch Claude geben und sagen, was du ändern willst.

## Probleme?

| Meldung | Lösung |
|---|---|
| „Dein Gemini-Schlüssel ist ungültig“ | Schlüssel beim Zahnrad neu einfügen (Schritt 3). |
| „Dein remove.bg-Schlüssel ist ungültig“ | Schlüssel beim Zahnrad neu einfügen (Schritt 4). |
| „Die Analyse hat nicht geklappt“ | Internetverbindung prüfen und nochmal versuchen. |
| „Kostenloses Limit erreicht“ | Später nochmal versuchen. |
| Weiße Seite | Seite neu laden. Hilft das nicht: In `app.jsx` ist beim Bearbeiten ein Tippfehler passiert, letzte Änderung rückgängig machen. |
