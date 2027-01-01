// ===== Extras (Spielstile), echte Nebenpositionen und Trainer =====
// Jeder Stil: Zeichen -> [Name, Gruppe wie in traits.js (0 Tempo, 1 Abschluss, 2 Pass, 3 Technik, 4 Abwehr, 5 Körper), was er bringt]
const STIL={
 q:['Blitzstart',0,'Explosiv auf den ersten Metern'],r:['Pfeilschnell',0,'Hängt Gegner im Lauf ab, auch mit Ball'],
 f:['Schlenzer',1,'Trifft öfter aus seitlichen Lagen'],l:['Flachschuss',1,'Platziert flach ins Eck'],p:['Hammerschuss',1,'Mehr Wucht, schwerer zu halten'],c:['Lupfer',1,'Hebt den Ball über den Torwart'],s:['Standardspezialist',1,'Gefährlich bei ruhendem Ball'],h:['Kopfballstark',1,'Trifft per Kopf'],a:['Akrobat',1,'Trifft auch aus schwierigen Lagen'],g:['Außenrist',1,'Trifft, wo andere ausholen müssen'],
 i:['Steckpass',2,'Pässe in die Tiefe kommen an'],d:['Scharfer Pass',2,'Schnelle Pässe durch die Linien'],b:['Langer Ball',2,'Weite Pässe kommen an'],k:['Tiki-Taka',2,'Sicher im Kurzpass'],w:['Flankengott',2,'Flanken finden den Mitspieler'],v:['Ideengeber',2,'Überraschende Pässe'],
 t:['Edeltechniker',3,'Zieht im Dribbling vorbei'],e:['Erster Kontakt',3,'Ball klebt am Fuß'],y:['Trickser',3,'Gewinnt Duelle mit Finten'],n:['Pressingresistent',3,'Verliert den Ball unter Druck kaum'],
 o:['Abfangjäger',4,'Fängt mehr Pässe ab'],j:['Vorausschauend',4,'Gewinnt mehr Zweikämpfe'],m:['Klebt am Gegner',4,'Stellt Angreifer, ohne auszusteigen'],x:['Schussblocker',4,'Wirft sich in Schüsse'],u:['Grätscher',4,'Saubere Grätschen'],
 B:['Bulle',5,'Setzt sich im Körperduell durch'],L:['Lufthoheit',5,'Gewinnt Kopfballduelle'],E:['Ballabschirmer',5,'Lässt sich nicht wegdrücken'],R:['Dauerläufer',5,'Wird nicht müde'],T:['Weiter Einwurf',5,'Einwürfe wie Flanken'],
 D:['Reflexmonster',1,'Hält Schüsse, die andere durchlassen'],G:['Lange Arme',1,'Kommt auch in die Ecken'],F:['Fußabwehr',1,'Pariert mit den Beinen'],O:['Rauskommer',4,'Schnell aus dem Tor'],C:['Strafraumchef',5,'Pflückt Flanken herunter'],A:['Weiter Abwurf',2,'Leitet Konter ein']};
// Aktuelle Trainer: Name, Land, Liga. Stand Dezember 2026 (Wikidata)
const TRAIN=`Vincent Kompany|be|de
Niko Kovač|hr|de
Sebastian Hoeneß|de|de
Adi Hütter|at|de
Julian Schuster|de|de
Urs Fischer|ch|de
Christian Ilzer|at|de
Martín Demichelis|ar|de
Carles Martínez|es|de
Daniel Thioune|de|de
Merlin Polzin|de|de
Mikel Arteta|es|en
Enzo Maresca|it|en
Xabi Alonso|es|en
Mauricio Pochettino|ar|en
Roberto De Zerbi|it|en
Unai Emery|es|en
Oliver Glasner|at|en
Thomas Frank|dk|en
Matthias Jaissle|de|en
Daniel Farke|de|en
Marco Rose|de|en
Fabian Hürzeler|de|en
David Moyes|gb-sct|en
Régis Le Bris|fr|en
Frank Lampard|gb-eng|en
Hansi Flick|de|es
José Mourinho|pt|es
Diego Simeone|ar|es
Edin Terzić|de|es
Manuel Pellegrini|cl|es
Iñigo Pérez|es|es
Pellegrino Matarazzo|us|es
Javier Aguirre|mx|es
José Bordalás|es|es
Cristian Chivu|ro|it
Massimiliano Allegri|it|it
Luciano Spalletti|it|it
Ruben Amorim|pt|it
Gian Piero Gasperini|it|it
Cesc Fàbregas|es|it
Maurizio Sarri|it|it
Gennaro Gattuso|it|it
Daniele De Rossi|it|it
Ivan Jurić|hr|it
Luis Enrique|es|fr
Bruno Génésio|fr|fr
Filipe Luís|br|fr
Davide Ancelotti|it|fr
Liam Rosenior|gb-eng|fr
William Still|be|fr
Valérien Ismaël|fr|fr
Peter Bosz|nl|nl
John van den Brom|nl|nl
Dick Lukkien|nl|nl
Francesco Farioli|it|pt
Marco Silva|pt|pt
Paulo Fonseca|pt|pt
Carlos Vicens|es|pt`.split('\n').map(l=>{const [n,nat,lg]=l.split('|');return{n,nat,lg}});
// Daten aus stile.js auf die Karten verteilen. Basiskarten haben ihre Positionen schon, Sonderkarten bekommen die echten
{const P='TW ZIV LV RV ZDM ZM ZOM LM RM LF RF ST LAV RAV MS'.split(' ');for(const l of EXTRA.split('\n')){const [k,s,o,w]=l.split(':'),p=PLAYERS[KKEY[k]];if(!p)continue;p.sy=s;if(o)p.pos=[...o].map(c=>P[c.charCodeAt(0)-65]);if(w){p.wt=w.split(',').map(Number)}}}
