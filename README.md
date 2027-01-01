# Flutlicht

Fußball-Partyspiel für mehrere Handys oder ein gemeinsames Gerät. Läuft direkt im Browser, ohne Konto.

Die Spielerfotos stammen von Wikimedia Commons. Urheber und Lizenz jedes Bildes stehen in `js/data/photos.js` und in der App.

## Draft-Bereich

- `js/data/karten.js`: Sammelkarten und Events mit Datum. Neue Events in `EVENTS` ergänzen (`von`, `bis`, Karten als `Name|Wert|Position`, `d` = Kartendesign).
- `js/data/fc.js`: 19.789 Spieler aus 63 Ligen, Werte aus github.com/LakshmiKanth11/EA_FC_ANALYSIS. Nur im Draft-Bereich, die Minispiele bleiben bei den Top-5-Ligen.
- `js/karte.js` und `klub.css`: Kartendesigns und Aussehen. `js/walkout.js`: Pack-Animation.
- `js/klub.js`: Klub, Packs, Sammlung, Liga, Statistik. `js/limit.js`: Packs für kurze Zeit mit Stückzahl. `js/erfolge.js`: Trophäen, erspielte Trikots, Tagesbelohnung. `js/ziele.js`: Tagesziele, Gratis-Pack, Level, Sichern und Laden.
- `js/cup.js`: Draft mit vier Runden und Team-Duell. Chemie: `chemT` in `js/games-big.js`.
- `js/ton.js`: Musik und Effekte, komplett im Gerät erzeugt.

Der Klub liegt nur im Speicher des jeweiligen Geräts.

## App

`app.webmanifest`, `sw.js` und `icons/` machen die Seite installierbar. Alle Pfade sind relativ, der Ordner lässt sich deshalb unverändert in eine App-Hülle (zum Beispiel Capacitor) legen.
