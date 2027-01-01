# Flutlicht

Fußball-Partyspiel für mehrere Handys oder ein gemeinsames Gerät. Läuft direkt im Browser, ohne Konto.

Die Spielerfotos stammen von Wikimedia Commons. Urheber und Lizenz jedes Bildes stehen in `js/data/photos.js` und in der App.

## Draft-Bereich

`js/data/karten.js` enthält alle Sammelkarten und die Events mit Datum. Neue Events dort in `EVENTS` ergänzen (`von`, `bis`, Karten als `Name|Wert|Position`). `js/klub.js` ist Klub, Packs, Sammlung und Liga, `js/cup.js` der Draft mit vier Runden und das Dream-Team-Duell. Der Klub liegt nur im Browser-Speicher des jeweiligen Geräts.
