# DESIGN.md – Design-Bibel

Referenz-Bildschirme: `design/seiten/*.dc.html` (Breite 390 px). Schrift-Kit: `design/seiten/SchriftKit.dc.html`.

## Schriften (Google Fonts)
| Rolle | Schrift | Einsatz |
|---|---|---|
| Schreibmaschine | **Special Elite** | fast alles: Labels, Werte, Text, Buttons, Nummern |
| Druck-Akzent | **Archivo Narrow, Stärke 500** | Seitentitel, Artikelname, Preis |
| Handschrift (Bleistift) | **Homemade Apple** | Notizen, Kringel, Name – nie in GROSSBUCHSTABEN, max. 3 Notizen pro Seite |

Special Elite hat nur eine Stärke: hervorheben mit Größe, GROSSBUCHSTABEN oder Linien, nie „fett“.

## Größen
- Seitentitel 30–36 px · Label 11 px GROSS (Abstand 0,08em) · Text 13–14 px · Hinweis 11 px · Button 13 px GROSS (Abstand 0,12em) · Preis 26–46 px
- **Nie unter 11 px** (Ausnahme: winzige Deko wie das Größenetikett).

## Farben
- Farbband-Schwarz `#1E1D1B` (Text, Haupt-Button)
- Bleistift-Graphit `#3E3C39` (Handschrift)
- Stempelrot `#B3241B` (nur Stempel)
- Grautöne für Nebentexte: `#45413D`, `#2F2C29`
- Seiten-Materialien: Creme `#EFEADF` / `#ECE8E0`, Mappen-Tisch `#8E8D8A`, Ausweis-Oliv `#ABA56F`, Lookbook-Wand `#E6E5E1`, Packpapier `#C3AC86`, Collagen-Wand `#E8E8E6`

## Texturen & Effekte
- **Papier:** `design/assets/papier-textur.png` über jeder Seite, `mix-blend-mode: multiply`, `background-size: cover`.
- **Schreibmaschinen-Farbband:** leichter SVG-Filter (feTurbulence + Displacement 0,9 + kleine Lücken), siehe `typeInk` in den Vorlagen.
- **Tinten-Linien (L3a):** alle Tabellen- und Kastenlinien 0,5 px `rgba(47,44,41,0.85)` mit Filter `inkLineT` (leicht wacklig, kleine Lücken). Als eigene Linien-Elemente, nicht als CSS-Border des Inhalts.
- **Stempel:** Rahmen 2–3 px Stempelrot, schräg, Filter `inkStamp`.
- **Klammern:** echte Fotos `paperclip.png`, `binderclip.png`.

## Layout
- Ränder links/rechts **22 px**. Kopfzeile oben: links „← Ziel“, rechts Info, 12 px.
- Haupt-Button: schwarz, **54 px hoch**, 30 px vom unteren Rand.
- Kleine Knöpfe (kopieren/ändern): 0,75 px Linie, leicht grau eingefärbt (8 %).

## Übergänge
Siehe DECISIONS.md Punkt 9. Dauer 0,45–0,95 s, Kurve `cubic-bezier(.3,.7,.2,1)`. Respektiere `prefers-reduced-motion` (dann nur Überblenden).
