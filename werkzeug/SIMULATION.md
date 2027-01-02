# Spielberechnung: Messwerte, Änderungen, offene Punkte

Gemessen mit `node werkzeug/simulation.js 8171 5`, `11` und `form` (Anleitung im Kopf der Datei). Vor jeder Änderung an `js/match.js` erst messen, danach wieder.
Quote = Siege + halbe Unentschieden. Ohne Chemie und ohne die Regel „kein Aufholen nach zwei Toren Rückstand" aus `games-big.js`.
Fehler je Szenario im 5er: Tore etwa ±0,05, Quote etwa ±1,5 bis 2 Punkte, Verhältnisse zweier Torzahlen etwa ±4 Punkte.

## Durchgang 1 (Januar 2027): 5 gegen 5 ohne gelernten Stürmer

Anlass: „Bei 5 gegen 5 machst du keine Tore, sobald du keinen Stürmer hast."
Das stimmte zum Teil. Ohne Stürmer fielen weniger Tore, aber nicht keine. Weltklasse-Flügel trafen auch vorher gut, starke Mittelfeldspieler zu wenig.
Zwei Ursachen: der Abzug auf der fremden Position (Flügel −5, Zehner −7, Achter −16) und dass 83 % aller Tore vom Platz ST kamen, egal wie gut die Flügel waren.

| 5 gegen 5 | vorher | nachher |
|---|---|---|
| Tore je Spiel | 2,97 | 2,76 |
| Unentschieden | 24 % | 27 % |
| Spiele mit 10 und mehr Toren | 0 % | 0 % |
| Schüsse je Spiel | 8,4 | 8,3 |
| Quote bei +2 / +4 / +8 Stärke | 60 / 73 / 83 % | 60 / 70 / 87 % |
| Anteil der Tore vom Platz ST | 83 % | 70 % |
| Tore je Mann und Spiel: ST | 1,13 | 0,89 |
| LF / RF | 0,28 / 0,25 | 0,38 / 0,37 |
| LM / RM | 0,07 / 0,06 | 0,26 / 0,25 |
| ZM / ZOM | 0,16 / 0,22 | 0,24 / 0,27 |
| a) Flügel statt ST, Tore der Mannschaft gegenüber gleich starkem ST | 84 % | 91 % |
| a) Zehner statt ST | 77 % | 87 % |
| a) Achter statt ST | 63 % | 81 % |
| f) Innenverteidiger statt ST | 50 % | 49 % |
| b) Maradona, Pelé, Raphinha, Yamal gegen mittlere Abwehr, Tore | 2,67 | 2,72 |
| c) dieselben gegen Weltklasse-Abwehr | 2,29 (−14 %) | 2,11 (−22 %) |
| b) nur Raphinha und Yamal als Doppelspitze (2-2) | 2,15 | 2,40 |
| c) dieselben gegen Weltklasse-Abwehr | 1,82 (−15 %) | 1,68 (−30 %) |
| d) starkes Mittelfeld ohne ST, Tore (gegenüber mit ST) | 1,57 (72 %) | 1,71 (83 %) |
| e) Abwehr 91, Rest 80, gegen eine 84er-Mannschaft, Quote | 53 % | 55 % |
| g) Flügel 92 und ST 78, Tore gegenüber ST 92 und Flügel 78 | 83 % | 96 % |
| beste und schwächste Formation, Quote | 64 % und 36 % | 54 % und 47 % |

Geändert, alles nur bei 5 gegen 5:
- `eff5` und `V5` in `js/match.js`: kleinerer Abzug für Offensive ganz vorn (Flügel und Zehner −2, Außen −3, Achter −6). `er` in `js/games-big.js` benutzt das, deshalb zeigen Draft und Auktion dieselbe Zahl, mit der gerechnet wird.
- `tausch` in `Sim.half`: Bei jedem Ballgewinn geht einer der Angreifer in die Spitze, die Gefährlichsten am häufigsten (Werte in `F5T`).
- `F5T.ab` und `F5T.tq`: gute Verteidiger laufen schneller zurück, gute Torwarte halten mehr Querpässe.
- `SQ.b5` von .57 auf .595, um einen Teil der dadurch fehlenden Tore auszugleichen.
- `BAL[5]`: Ausgleich der Formationen neu bestimmt.

11 gegen 11 rechnet Zeile für Zeile dasselbe wie vorher (Ausgabe des Messwerkzeugs identisch): 2,97 Tore, 24 % Unentschieden, Quote 64 / 79 / 94 % bei +2 / +4 / +8.

## Offen, nach Wichtigkeit

1. **Auktion:** Ein reiner Flügelspieler kann dort nicht für den Platz ST ersteigert werden (`VERW` kennt für LF nur LM). Jede 5er-Formation hat einen Platz ST oder MS. Wer vorn knapp bei Kasse ist, bekommt also einen schwachen Stürmer statt des starken Flügels. Das ist eine Spielregel, deshalb nicht geändert.
2. **11 gegen 11, Tore der Flügel:** ST 0,84 Tore je Mann und Spiel, LF 0,24, RF 0,17, LM und RM 0,01 bis 0,02. 75 % aller Tore kommen vom Platz ST. Ein Flügel statt ST bringt 78 %, ein Achter 67 % der Tore. Der Platztausch würde auch hier helfen, verschiebt aber womöglich Liga, Draft und Boss.
3. **Elfmeter:** höchstens 0,01 je Spiel, in echt etwa 0,25. Im Strafraum gibt es fast nie einen gewonnenen Zweikampf, an dem der Elfmeter hängt.
4. **Achse (1-1-1-1) und Falsche Neun im 5er:** nur etwa 1 Tor je Mannschaft und Spiel, bei 1-0-3 sind es 1,9. Achse gegen Achse hatte vor der Änderung nur etwa 0,7 Schüsse je Mannschaft und Spiel.
5. **Querpässe:** 42 % aller Tore fallen nach einem Querpass vor das Tor, das ist viel.
6. **Chemie:** Ein Achter oder ein reiner Außenspieler (LM, RM) auf ST gilt für die Chemie weiter als falsch eingesetzt (`spielbar` rechnet mit dem großen Abzug) und bekommt dort 0 Punkte. Flügelstürmer (LF, RF) und Zehner sind nicht betroffen.

Nicht auffällig: Ballbesitzphasen im Schnitt 7,7 Sekunden auf dem Bildschirm, länger als 20 Sekunden nur 0,05 mal je Spiel. Keine Spiele mit 10 oder mehr Toren.
Nicht gemessen: Torwartfehler (die gibt es als eigenes Ereignis nicht), Wirkung der Chemie, ganze Auktionen und Drafts von Anfang bis Ende.

## Regel des Besitzers für Flügel im Sturm (2. Januar 2027)
Wer Stürmer auch als Position hat (Raphinha, Luis Díaz, Gnabry, Vinícius), ist ganz vorn vollwertig. Wer sie nicht hat (Olise, Yamal, Saka), verliert dort im 5 gegen 5 sieben Punkte. In der Auktion kommen für den Sturm nur die Ersten. Die Werte „a Flügel“ und „a Zehner“ sind deshalb mit Absicht wieder niedriger (77 und 76 %).

## Abschluss der Flügel (2. Januar 2027)
Gemessen mit spielwert.js: Flügel mit gutem Abschluss machten ihr Team schlechter (bis 0,57 Tore je Spiel), weil sie zu weit in die Mitte liefen (`TG.dia`) und dem Stürmer im Weg standen. Jetzt `dia` 0, dafür trifft ein guter Schütze außen und in der Spitze besser (`TG.fa`, `TG.sa`). Zwei gute Flügel bringen jetzt rund +0,1 Tore, ein guter Stürmer rund +0,3.

## Allein vor dem Tor und Ruhe (2. Januar 2027, Hinweis des Besitzers)
Gemessen mit `node werkzeug/durch.js 11` und `5` (Port 8123). Stürmer durch, kein Gegner mehr davor: Abspiel quer oder zurück 27 bis 31 %, Schuss ab 14 m 20 %, Abschluss unter 9 m nur 11 %. Jetzt (`DU` in match.js): Abschluss unter 9 m rund 50 %, ab 14 m 7 %, Querpass 5 % und nur zu einem wirklich freien Mitspieler. Schnelle Stürmer gelten auch als durch, wenn Gegner fast auf gleicher Höhe sind.
Ruhe (js/data/ruhe.js, `at[6]`) und Elfmeterstärke (`at[7]`): Nervöse schließen öfter überhastet ab und treffen allein vor dem Tor schlechter, in der Schlussphase stärker. Sturm mit Ruhe 92 gegen Ruhe 70: 1,08 gegen 0,95 Tore, +0,19 Tore Unterschied je Spiel.
Erwünscht: 11 gegen 11 rund 3,1 Tore, 5 gegen 5 rund 2,9. Offen: Elfmeter weiter sehr selten, LM und RM treffen kaum.

## Klatschen und Trefferquote (2. Januar 2027, Hinweis des Besitzers: 1:6 als Favorit)
Nachgestellt (Stärke 93,6 gegen 92,5, 2.259 Spiele): Sieg 65 %, Niederlage 21 %, Niederlage mit fünf oder mehr Toren 0,27 %. Alte und neue Version gleich, also Ausreißer und kein Fehler. Auffällig war aber: 5,7 Tore je Spiel, 57 % der Schüsse drin, weil Weltstars fast jede Chance nutzen.
Jetzt: Chancen über 35 % zählen darüber nur noch zu 45 % (Querpass 70 %, `DU.kn/ks/kt`), Quote im Starduell 46 %, 4,8 Tore. Dazu lost `half()` in games-big.js neu aus, wenn der klar Schwächere (ab 0,5 Stärke) mit mehr als drei Toren führt oder gleich Starke mehr als vier trennen.
Danach 11 gegen 11: 2,85 Tore, Quote 64 / 79 / 95 % bei +2 / +4 / +8. 5 gegen 5: 2,60 Tore, 63 / 72 / 87 %.
