# Ideen für später (noch nicht gebaut)

## Profile, Trophäen, Bestenliste
- Jeder kann sich ein eigenes Profil bzw. Konto anlegen.
- Freischaltbare Sachen, zum Beispiel Trikots, die man dann bei der Farbauswahl benutzen kann.
- Trikots ausrüsten statt nur Farben wählen: eigene Muster (Streifen, Hälften, Schärpe, Karo), angelehnt an bekannte Farbkombinationen, ohne Wappen, Vereinsnamen, Sponsoren und Herstellerzeichen.
- Trophäen für Erfolge, zum Beispiel drei Runden TicTacToe zu dritt gewonnen.
- Highscores werden gespeichert, mit einer Liste, wer in welchem Spiel den Rekord hält.
- Ziel: ein Anreiz, etwas zu erreichen. Man soll dafür etwas tun müssen.

Offen: Konten und gemeinsame Bestenliste brauchen eine Datenbank, GitHub Pages speichert nichts.

## Veröffentlichung
- Version mit gezeichneten, neutralen Spielern statt echter Fotos.

## Karriere-Modus (später)
- Start in der Kreisliga mit einer Silber-Elf, Aufstieg Liga für Liga bis zur Champions League, auch Abstieg möglich.
- Jede Saison ein Ziel vom Vorstand, dazu Pokal und Rivalen. Der Stand bleibt immer erhalten.

## Münzen kaufen (fertig gebaut, aber ausgeblendet)
- Liegt in js/album.js unter „Kasse“ und erscheint erst, wenn die App eine Kasse (window.FlutlichtKasse) bereitstellt.
- 0,99 €: 4.500 Münzen und ein Gold-Pack.
- 2,49 €: 15.000 statt 12.000 Münzen.
- 3,99 €: 19.000 Münzen und ein Spezial-Pack.
- 5,99 €: 24.000 Münzen und ein Walkout-Legenden-Pack, Icon oder Hero ab 86 sicher.

Vorher nötig:
1. Konten und ein Server, der Münzen speichert und Käufe prüft.
2. Anderes Hosting, GitHub Pages erlaubt keinen Verkauf.
3. Rechte an Spielernamen, Fotos und Event-Namen klären.
4. Impressum, AGB, Datenschutz, Widerruf und die Chancen der Packs vor dem Kauf anzeigen.
5. Anbindung an App Store und Google Play.

## Liga an neue Events anpassen (bei jedem neuen Event prüfen)
Mit jedem Event kommen stärkere Karten dazu, die Divisionen müssen irgendwann mitwachsen. Nicht bei jedem Event, sondern sobald man zu leicht an ein Team für die oberen Divisionen kommt.
- Prüfen mit `node werkzeug/teamstaerke.js` (Spiel läuft lokal auf Port 8150). Es misst, wie stark ein Team nach 20, 50, 100 und 200 Packs ist.
- Ausgangswert 1. Januar 2027: 88,5 / 90,3 / 91,8 / 92,9. Karten ab 90: 177, ab 92: 53, ab 94: 20, ab 96: 5. Nach den neuen Ehemaligen für die All-Stars: 88,4 / 90,3 / 91,7 / 92,7.
- Liegt der Wert nach 100 Packs um einen Punkt oder mehr darüber, die oberen Divisionen in `DIVT` (js/klub.js) um denselben Abstand anheben. Division 10 bis 8 bleiben für neue Spieler leicht.
- Drei Punkte Vorsprung sind rund 68 % Siege, drei Punkte Rückstand 14 %.
- Den Boss gleich mit prüfen. Er besteht aus den besten Sonderkarten und wächst von selbst mit.
- Nach jeder Änderung an `DIVT` oder an vielen Karten: `node werkzeug/liga.js` laufen lassen und `WELTV` in js/klub.js um 1 erhöhen. Jeden echten Verein und jede All-Stars-Elf gibt es nur einmal.
- Hin- und Rückspiele gibt es ab Division 3 (`nSp` in js/klub.js). Kann auf Wunsch verschoben werden.

## Neymar
- Spielt noch, bleibt vorerst ohne Icon. Bekommt er kein echtes Event, eine eigene Sonderkarte erfinden.
