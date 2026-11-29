# DECISIONS.md – Was feststeht

1. **Verteilung:** kostenlose Web-App mit Home-Bildschirm-Icon über GitHub Pages. Keine native App.
2. **Eigene Schlüssel:** Jede Person nutzt eigene API-Schlüssel (Google Gemini für die KI, remove.bg fürs Freistellen). Die App speichert sie nur im Gerät und verwendet sie weiter. **Kein Cloudflare-Worker, kein Zugangscode mehr.**
3. **Seite 1 bei jedem Öffnen:** Die Projektmappe ist immer der Einstieg. Den Namen gibt man nur beim ersten Mal ein, danach steht er handgeschrieben auf der Mappe.
4. **Einrichtung nur einmal:** Seite 0 kommt nach Seite 1, solange noch keine Schlüssel gespeichert sind. „Später einrichten“ ist erlaubt; KI-Funktionen zeigen dann einen Hinweis.
5. **Art selbst wählen:** Vor der Kamera wählt man die Art; die 4 Foto-Schritte passen sich an (siehe Ticket T07).
6. **Bis zu 10 Fotos:** 4 geführte + bis zu 6 Extras.
7. **Freistellen:** pro Foto ein remove.bg-Aufruf (50 gratis pro Monat und Konto); erneutes Bearbeiten kostet nichts extra.
8. **Kopier-Knöpfe bleiben:** Im Vinted-Modus bleiben erledigte Schritte erneut kopierbar.
9. **Übergänge:** Mappe klappt auf; vorwärts schiebt sich das neue Blatt von rechts drüber; zurück zieht es nach rechts weg; Foto antippen → Foto hebt sich an und wird groß. Referenz: `design/seiten/MusterUebergaenge.dc.html` und `ErsterStart.dc.html`.
10. **Theme:** alles wie mit alter Schreibmaschine auf echtes Papier gedruckt; Details in DESIGN.md.
