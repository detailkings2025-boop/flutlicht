# Münzen und Packs: Werte, Ziele, Messung

Stand Januar 2027. Messen: Spiel lokal starten (`python3 -m http.server 8150`), dann `node werkzeug/muenzen.js 8150`. Dauert etwa 45 Sekunden. Mit `8150 35 tdw` kaufen Normal- und Vielspieler zusätzlich das Team-der-Woche-Pack.

## Zielwerte
| Spieler | Legenden-Packs (gewonnen und gekauft) |
|---|---|
| Gelegenheit, 20 min, Mittel | etwa alle 2 Tage, nie 3 |
| Normal, 60 min, Schwer | 1 bis 2 am Tag |
| Vielspieler, 3 h, Profi | höchstens 4 bis 5 am Tag |
| Könner, 3 h, gewinnt fast alles | darf über 10 liegen, das ist die Belohnung |

Dazu: Kein Pack darf beim Verkauf aller Karten mehr als die Hälfte seines Preises bringen. Im Album darf kein Verein billiger sein als sein Lohn. Eine schwerere Stufe bringt je Draft immer mehr Gegenwert.

## Quellen
| Was | Wert | Wo |
|---|---|---|
| Eigenes Spiel, Sieg 2:1 | Leicht 140, Mittel 420, Schwer 560, Profi 700. Liga 280 bis 700 je Division, Boss 280 | `spielMu`, album.js |
| Draft-Packs | `DLOHN` (klub.js), andere Modi `MODI` und `TOPF` (modi.js) | im Schnitt je Draft 664 / 1.408 / 6.127 / 7.005 |
| Tagesziele | je 250 und ein Pack, alle drei 1.000 und Premium | `ZMU`, `ZIELE`, ziele.js |
| Tagesbelohnung | 400 bis 2.000 und ein Pack, am siebten Tag Legende | `TAGM`, `GRATIS` |
| Level | Gold, jedes 3. Premium, jedes 5. Event, jedes 10. Legende. Höchstens 1.800 XP je Level | `xpZiel`, `lvLohn` |
| Liga | je Division und Platz, einmal je Saison | `DIVL`, klub.js |
| Boss | bei 50 % Spezial, besiegt Legende und zwei Spezial, einmal je Woche | `BL`, modi.js |
| SBCs | Packs gegen Karten, Stückzahl je Tag oder Woche | `SBT`, `sbcs`, modi.js |
| Trophäen | 500 / 1.500 / 4.000 und Gold / Premium / Legende, je einmal | `ESTU`, erfolge.js |
| Album | Verein komplett: 15 % des Kartenwerts (höchstens 3.000) und ein Pack nach Wert | `albLohn`, album.js |
| Online gegen Zufallsgegner | 450 / 300 / 200 und Packs | `zufBuch`, online.js |
| Runde mit Freunden | 200 je Minispiel, ab dem elften am Tag 50, unter einer Minute nichts. Bei Team und Draft dazu Gold oder Premium | `RUMU`, `onlineLohn` |
| Doppelte verkaufen | ein Elftel des Kaufpreises | `kWert` |
| Codes | 50.000 oder 100.000, jeder einmal | konto.js, ui.js |

## Senken
| Was | Preis |
|---|---|
| Bronze, Silber, Gold, Premium | 150, 350, 900, 2.500 |
| Spezial, Event, Legende | 7.500, 9.000, 20.000 |
| Packs für kurze Zeit (`LPK`) | 2.200 bis 9.000, Hero 10.000, Doppel-Event 15.000, Icon 22.000 |
| Einzelne Karte (`kPreis`) | 60 bis 25.000, Sonderkarten bis zum Doppelten |
| Trainer | 850 bis 2.700, Verkauf höchstens 75 % |

## Messung: Legenden-Packs am Tag (Schnitt Tag 8 bis 30, Könner Tag 3 bis 7)
| Spieler | vorher | nachher | nachher mit TdW-Pack |
|---|---|---|---|
| Gelegenheit | 0,64 | 0,42, alle 2,4 Tage | |
| Normal | 3,36 | 2,14 | 1,75 |
| Vielspieler | 11,9 | 5,1 | 4,8 |
| Könner | 25,9 | 14,3 | 13,2 |
| Nur Minispiele, 45 min | 0,52 | 0,35, alle 2,9 Tage | |

Es sind nur 2 bis 3 Läufe je Typ, einzelne Werte schwanken um etwa 10 bis 20 %. Gerechnet ist der Extremfall: Alle Münzen gehen in Legenden-Packs, und es gibt keine Pausen. „Vorher“ und „nachher“ rechnen beide mit 4 % und 12 % Chance auf eine Sonderkarte in Gold und Premium. Siegquoten und Dauer stehen oben im Skript.

## Gefundene Fehler
- Album: 713 von 753 Vereinen kosteten weniger als ihr Lohn. Ein kleiner Verein für 1.050 Münzen brachte 3.000 Münzen und ein Legenden-Pack, beliebig oft mit dem nächsten Verein. Behoben.
- Minispiele: Starten und sofort „Spiel beenden“ brachte jedes Mal 300 Münzen. Behoben.
- Trainer: Verkauf brachte durch Rundung bis zu 78 %. Behoben.

## Offen
- Normalspieler und Vielspieler liegen ohne TdW-Pack am oberen Rand. Nächste Schraube wäre `kWert` oder der Legenden-Preis, aber dann wartet die Gelegenheit bald 3 Tage.
- Ein Code über 50.000 reicht jetzt für 2 Legenden-Packs (vorher 4).
- Kasse (ausgeblendet): Die Texte in `MTXT` passen nicht mehr. 15.000 Münzen reichen nicht für ein Legenden-Pack und 24.000 nicht für zwei. Vor dem Freischalten anpassen.
- Wer online mitten im Minispiel neu lädt und dessen Ende in unter einer Minute erlebt, bekommt dafür nichts.
- Der erste Trainer ist gratis und lässt sich verkaufen, einmalig bis 2.000 Münzen. Wer die Uhr am Handy vorstellt, bekommt Tageslohn. Beides bleibt so.

## Bei neuen Packs oder Events
1. Messen und die Liste „Pack kaufen und alles verkaufen“ ansehen.
2. Enthält das Pack sicher eine Sonderkarte, nicht unter 7.500. Icon sicher immer teurer als das Legenden-Pack.
3. Im `LPK` hängt die GOAT-Chance am Preis. Ändert sich nur der Preis, den alten als `g` eintragen, dann bleibt die Chance gleich.
4. Neue Stückzahlen je Tag oder Woche begrenzen, kein unbegrenzter Gratis-Weg zu Spezial, Event oder Legende.
5. Nach Änderungen an `kPreis` prüfen, ob beim Album wieder ein Kreislauf gemeldet wird.

## Entscheidungen danach (2. Januar 2027)
- Profi, 4 Siege: 2 Spezial, 1 Event, 2 Legenden. Wer alles gewinnt, soll es merken. Das betrifft nur etwa jeden zwanzigsten Profi-Draft.
- Team-der-Woche-Pack: 6.000 Münzen, 3 Stück je Woche. Es ist schwächer als das Event-Pack (rund 40 % der Karten bis 82).

## Aufstieg (2. Januar 2027)
Ziel: Das eigene Team soll über Wochen wachsen, nicht in einem Abend. Kleine Verbesserungen sollen am Anfang zählen. Gemessen mit `werkzeug/aufstieg.js`.

| Spielstunden | vorher | jetzt |
|---|---|---|
| 0 | 81 | 77 |
| 1 | 86 | 80 bis 81 |
| 3 | 87 | 82 bis 83 |
| 10 | 88 bis 90 | 84 bis 85 |
| 30 | 90 bis 93 | 87 |
| 90 | nicht gemessen | 88 bis 90 |

Stellschrauben: `PST` (klub.js, wie steil hohe Ratings seltener werden), `PKS`/`LPK` (ab welchem Rating), `DLOHN`, `DIVL`, `lvLohn`, `MODI[..].l` (wie viele Packs), `KST` (album.js, Kaufpreis einzelner Karten). Verkauf und Album rechnen weiter mit `STU`.
Die älteren Tabellen oben zu Packinhalt und Draft-Löhnen gelten nicht mehr.

## Abwechslung im Draft
`mischung()` in js/draft.js. Gemessen mit `werkzeug/abwechslung.js`: häufigste normale Karte vorher 57 % der Drafts (Pacho), jetzt höchstens etwa 25 %. Icons und Heroes, die in 240 Drafts nie kamen: vorher 124, jetzt 5.

## Transfermarkt (js/markt.js)
- `mWert` aus vier Teilen: Rating (`MW` = Gold), Kartenart samt Seltenheit (`mArt`: Event 1,9, Hero 2,2, Icon 3,3, Event-Icon 4), gemessene Spielstärke (`mSpiel`, Gewichte aus `werkzeug/spielwert.js`) und Gefragtheit (`GEFR`, grobe Stufen nach dem Verhältnis der Preise in FC 27). Dazu Position und Tempo.
- **Keine Gelddruckmaschine:** Auf dem Markt gekaufte Karten (`K.mb`) lassen sich nie teurer einstellen als bezahlt. Ob ein überhöhter Preis klappt, wird je Karte nur einmal in der Woche gewürfelt (`mGl`). Geprüft für alle Karten: Kaufen und Verkaufen kostet immer mindestens 5 %.
- Verkaufen: 5 Plätze, 12 Stunden, 5 % Gebühr, Spanne 70 % bis 115/120/125 %.
- Kaufen: je Position fünf persönliche Angebote, alle 12 Stunden neu, dazu ein Star der Woche je Klub und drei Wunschplätze. `mKauf`: Einfache Karten kosten deutlich mehr, als sie bringen.
- Regel: Der Inhalt eines Packs darf im Schnitt nicht mehr wert sein als sein Preis. Das Event-Pack rechnet seinen Preis selbst aus (`evPreis`).
- Gemessen (aufstieg.js, mit Markt): Stunde 1 = 81, 3 = 83, 10 = 85 bis 86, 30 = 88 bis 89. Der Markt hat in 82 bis 97 % der Fälle jemand Besseren.

## Galerie
Belohnungen in js/galerie.js. Der Lohn je Verein oder Gruppe wird aus den echten Kosten berechnet (Kaufpreis minus Erlös beim Weiterverkaufen, davon höchstens 75 %), weil eine Karte nach dem Verkauf in der Galerie bleibt. Packwerte stehen in GPW. Ändern sich die Packs deutlich, GPW neu messen (seltene Karten ziehen den Schnitt stark, deshalb mindestens 1.000 Packs je Sorte).
