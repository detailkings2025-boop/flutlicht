// ===== Eigene Karten in echten Events =====
// EA hat rund 600 unserer Icons, Heroes und vereinslosen Spieler gar nicht, sie bekämen also nie eine Event-Karte. Deshalb mischen wir zu jedem passenden Event eigene dazu.
// Regel: Das Event muss zum Spieler passen. Future Stars, Ones to Watch, Road to the Knockouts, FC Pro und Team der Woche bleiben echt, dort geht es um aktive Spieler.
// Rating höchstens 1 bis 4 über der normalen Karte. Aufbau wie in karten.js: Name|Wert|Position. Neue Zeilen immer unten anhängen.
const EIGEN={
// Running Riot: Spieler, die alle Erwartungen übertroffen und ihr Team mitgerissen haben
rr:`Mesut Özil|92
Arjen Robben|92
Neymar|91|LF
Roger Milla|91
Jakub Błaszczykowski|88
Luis Suárez|91
Grafite|87
Ailton|87
Lukas Podolski|88
Edgar Davids|90
Asamoah Gyan|85
Dante|86
Philippe Coutinho|87`,
// Winter Wildcards: bekannte Spieler auf ungewohnter Position
ww:`Jérôme Boateng|90|ZDM
Michael Ballack|91|ZOM
Christo Stoitschkow|92|LF
Michel Platini|94|ST
Bebeto|91|LF
Gerard Piqué|90|ST
Jordi Alba|89|LM
Dani Alves|91|RM
Clarence Seedorf|91|ZOM
Neymar|90|ZOM
Sergio Busquets|90|ZIV
Lukas Podolski|87|ST
Kevin Großkreutz|86|TW`,
// Thunderstruck: harte Schüsse und blitzschnelle Antritte
th:`George Weah|94
Romário|95
Oleh Blochin|92
Uwe Seeler|92
Christian Vieri|90
Jürgen Klinsmann|91
Paul Breitner|92
Marc Overmars|89
Siniša Mihajlović|90
Gerald Asamoah|85
Adriano|89
Mario Gómez|87`,
// Ultimate Scream: Spieler, vor denen man Angst hatte, und verrückte Typen
us:`Lew Jaschin|95
Claudio Gentile|91
Stuart Pearce|90
Edgar Davids|89
Paul Gascoigne|89
René Higuita|89
José Luis Chilavert|90
Jens Lehmann|88
Mark van Bommel|87
Marco Materazzi|87
Paolo Montero|88
Felipe Melo|86
Stefan Effenberg|88`,
// Hall of FUT: Spieler, die in alten FIFA-Teilen jeder haben wollte
hf:`Neymar|90
Arjen Robben|91
Hatem Ben Arfa|87
Jackson Martínez|88
Shinji Kagawa|87
Seydou Keita|86
Gökhan Inler|85
Jérôme Boateng|89
Papiss Demba Cissé|86
Julian Draxler|85
Marko Marin|84
Luiz Gustavo|85`,
// Barclaysmen: Kultspieler der Premier League
bm:`Mesut Özil|93
Ryan Giggs|91
John Terry|91
Tony Adams|91
Matt Le Tissier|90
Robbie Fowler|90
Jimmy Floyd Hasselbaink|89
Emmanuel Adebayor|87
Santi Cazorla|87
Nani|87
Nicolas Anelka|87
Demba Ba|86
Damien Duff|87
Jack Wilshere|85`,
// Festive Showdowns: Duelle zwischen großen Rivalen
fd:`Sergio Ramos|92
Gerard Piqué|89
Michael Ballack|90
Lukas Podolski|86
Mats Hummels|89
Arjen Robben|91
Roberto Mancini|90
Filippo Inzaghi|89`,
// Destined for Glory: Spieler, die für die ganz großen Titel gemacht waren
dfg:`Mesut Özil|92|ZOM
Andreas Brehme|90
Sami Khedira|89
Per Mertesacker|89
David Villa|90
Fabio Grosso|87
Mats Hummels|88
Dani Alves|91
Didier Deschamps|89`};
