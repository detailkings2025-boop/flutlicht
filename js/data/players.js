// Name|Nation|Position|Stärke|Marktwert Mio|Vereine (Kürzel, chronologisch; nur Top-5-Ligen und deutsche 2. Liga)|Spitznamen|Marker: L=Legende/Ex-Profi, 2=2. Bundesliga
// Stärke und Marktwert sind eigene Spielwerte (Stand Winter 2026), keine offiziellen Zahlen.
const PL_RAW=`
Manuel Neuer|de|TW|84|3|S04,FCB||
Marc-André ter Stegen|de|TW|83|6|BMG,BAR|ter Stegen|
Alexander Nübel|de|TW|80|10|S04,FCB,ASM,VFB||
Oliver Baumann|de|TW|82|3|SCF,TSG||
Gregor Kobel|ch|TW|86|40|TSG,FCA,VFB,BVB||
Gianluigi Donnarumma|it|TW|91|45|ACM,PSG,MCI||
Thibaut Courtois|be|TW|90|16|ATM,CHE,RMA||
Alisson Becker|br|TW|87|14|ROM,LIV|Alisson|
Ederson|br|TW|84|10|MCI||
David Raya|es|TW|89|40|BRE,ARS||
Emiliano Martínez|ar|TW|85|12|ARS,AVL,CHE|Dibu|
Mike Maignan|fr|TW|87|28|LIL,ACM||
Jan Oblak|si|TW|85|14|ATM||
Unai Simón|es|TW|87|25|ATH||
Joan García|es|TW|87|45|ESP,BAR||
Kevin Trapp|de|TW|77|1|FCK,SGE,PSG||
Péter Gulácsi|hu|TW|78|1|RBL||
Noah Atubolu|de|TW|81|28|SCF||
Jonas Urbig|de|TW|80|22|KOE,FCB||
Sven Ulreich|de|TW|66|0.5|VFB,FCB,HSV||
Yann Sommer|ch|TW|81|2|BMG,FCB,INT||
Robin Zentner|de|TW|75|1|M05||
Diogo Costa|pt|TW|85|40|||X
Guglielmo Vicario|it|TW|82|22|TOT,JUV||
Jordan Pickford|gb-eng|TW|82|14|EVE||
Finn Dahmen|de|TW|76|7|M05,FCA||
Nico Schlotterbeck|de|IV|87|55|SCF,FCU,BVB||
Jonathan Tah|de|IV|87|32|HSV,LEV,FCB||
Dayot Upamecano|fr|IV|88|65|RBL,FCB||
Kim Min-jae|kr|IV|82|24|NAP,FCB|Kim|
Antonio Rüdiger|de|IV|84|8|VFB,ROM,CHE,RMA||
William Saliba|fr|IV|91|90|OM,ARS||
Gabriel Magalhães|br|IV|91|75|LIL,ARS|Gabriel|
Virgil van Dijk|nl|IV|87|16|LIV|van Dijk|
Rúben Dias|pt|IV|87|60|MCI|Ruben Dias|
Pau Cubarsí|es|IV|88|85|BAR||
Alessandro Bastoni|it|IV|88|70|ATA,INT||
Willian Pacho|ec|IV|89|75|SGE,PSG||
Marquinhos|br|IV|86|22|ROM,PSG||
Dean Huijsen|es|IV|85|65|JUV,ROM,RMA||
Éder Militão|br|IV|85|25|RMA||
Cristian Romero|ar|IV|86|50|JUV,ATA,TOT,ATM||
Ronald Araújo|uy|IV|82|22|BAR,LIV||
Marc Guéhi|gb-eng|IV|87|60|CHE,MCI||
Ibrahima Konaté|fr|IV|85|50|RBL,LIV,RMA||
Waldemar Anton|de|IV|82|22|VFB,BVB||
Robin Koch|de|IV|80|14|SCF,SGE||
Matthias Ginter|de|IV|79|4|SCF,BVB,BMG||
Niklas Süle|de|IV|74|2|TSG,FCB,BVB||L
Willi Orbán|hu|IV|79|4|FCK,RBL||
Castello Lukeba|fr|IV|83|42|OL,RBL||
Edmond Tapsoba|bf|IV|82|28|LEV||
Nico Elvedi|ch|IV|76|4|BMG||
Danilho Doekhi|nl|IV|80|13|FCU||
Philipp Lienhart|at|IV|77|6|SCF||
Kevin Danso|at|IV|78|15|FCA,TOT||
Marvin Friedrich|de|IV|72|2|FCA,FCU,BMG||
Alphonso Davies|ca|LV|84|40|FCB||
Nuno Mendes|pt|LV|92|85|PSG||
Alejandro Grimaldo|es|LV|85|22|LEV,ATM||
David Raum|de|LV|83|20|TSG,RBL||
Maximilian Mittelstädt|de|LV|81|16|BSC,VFB||
Nathaniel Brown|de|LV|82|48|SGE,FCB||
Theo Hernández|fr|LV|84|22|ATM,RSO,RMA,ACM||
Marc Cucurella|es|LV|87|45|BAR,CHE,RMA||
Federico Dimarco|it|LV|87|40|INT||
Josko Gvardiol|hr|LV/IV|87|70|RBL,MCI|Gvardiol|
Andrew Robertson|gb-sct|LV|80|6|LIV||
Álvaro Carreras|es|LV|83|45|MUN,RMA||
Riccardo Calafiori|it|LV|84|48|ROM,ARS||
Alejandro Balde|es|LV|83|45|BAR||
Maximilian Arnold|de|ZM/ZDM|75|3|WOB||2
Daniel Svensson|se|LV|80|22|BVB||
Philipp Mwene|at|LV|72|1|M05||
Miloš Veljković|rs|IV|72|2|SVW||X
Joshua Kimmich|de|ZM/ZDM/RV|89|38|RBL,FCB||
Achraf Hakimi|ma|RV|92|78|RMA,BVB,INT,PSG||
Trent Alexander-Arnold|gb-eng|RV|85|55|LIV,RMA|Trent;Arnold|
Dani Carvajal|es|RV|80|4|LEV,RMA||
Jules Koundé|fr|RV|87|58|SEV,BAR||
Denzel Dumfries|nl|RV|84|24|INT,RMA||
Jurriën Timber|nl|RV|87|65|ARS||
Reece James|gb-eng|RV|85|50|CHE||
Konrad Laimer|at|RV|83|28|RBL,FCB||
Julian Ryerson|no|RV|81|22|FCU,BVB||
Benjamin Henrichs|de|RV|77|8|LEV,ASM,RBL||
Rasmus Kristensen|dk|RV|78|12|SGE||
Ridle Baku|de|RV|79|14|M05,WOB,RBL||
Lukas Kübler|de|RV|74|1|SCF||
Kyle Walker|gb-eng|RV|76|2|TOT,AVL,MCI,ACM||
Christopher Trimmel|at|RV|70|0.5|FCU||
Josha Vagnoman|de|RV|76|10|HSV,VFB||
Jeremie Frimpong|nl|RV|82|32|LEV,LIV||
Rodri|es|ZDM|91|65|ATM,MCI|Rodrigo Hernandez|
Pedri|es|ZM|93|140|BAR||
Vitinha|pt|ZM/ZDM|93|115|PSG||
João Neves|pt|ZM/ZDM|90|115|PSG|Joao Neves|
Jude Bellingham|gb-eng|OM/ZM|90|145|BVB,RMA||
Declan Rice|gb-eng|ZM/ZDM|91|120|WHU,ARS||
Federico Valverde|uy|ZM|89|110|RMA||
Frenkie de Jong|nl|ZM/ZDM|87|40|BAR|de Jong|
Aurélien Tchouaméni|fr|ZDM|87|72|ASM,RMA||
Moisés Caicedo|ec|ZDM|90|105|CHE||
Enzo Fernández|ar|ZM/ZDM|88|105|CHE,MCI||
Alexis Mac Allister|ar|ZM|87|80|LIV|Mac Allister|
Ryan Gravenberch|nl|ZDM/ZM|87|85|FCB,LIV||
Dominik Szoboszlai|hu|OM/ZM|88|95|RBL,LIV||
Nicolò Barella|it|ZM|86|55|INT||
Hakan Çalhanoğlu|tr|ZDM/ZM|85|14|KSC,HSV,LEV,ACM,INT||
Luka Modrić|hr|ZM|82|3|TOT,RMA,ACM||
Bruno Guimarães|br|ZM/ZDM|87|72|OL,NEW,ARS||
Sandro Tonali|it|ZM/ZDM|86|78|ACM,NEW,TOT||
Aleksandar Pavlović|de|ZDM/ZM|86|75|FCB||
Leon Goretzka|de|ZM/ZDM|80|10|BOC,S04,FCB||
Felix Nmecha|de|ZM/ZDM|84|50|MCI,WOB,BVB||
Angelo Stiller|de|ZDM/ZM|85|48|FCB,TSG,VFB||
Granit Xhaka|ch|ZDM/ZM|83|8|BMG,ARS,LEV,SUN||
Robert Andrich|de|ZDM|78|6|FCU,LEV||
Pascal Groß|de|ZM/ZDM|76|2|TSG,BVB||
Marcel Sabitzer|at|ZM|78|6|RBL,FCB,MUN,BVB||
Ellyes Skhiri|tn|ZDM|76|5|KOE,SGE||
Maximilian Eggestein|de|ZDM/ZM|77|5|SVW,SCF||
Nadiem Amiri|de|OM/ZM|82|20|TSG,LEV,M05||
Rocco Reitz|de|ZM/ZDM|79|22|BMG,RBL||
Rani Khedira|de|ZDM|74|1.5|VFB,RBL,FCA,FCU||
Atakan Karazor|de|ZDM|77|7|VFB||
Tom Bischof|de|ZM|81|40|TSG,FCB||
Exequiel Palacios|ar|ZM/ZDM|82|25|LEV||
Aleix García|es|ZDM/ZM|82|20|MCI,LEV||
Kobbie Mainoo|gb-eng|ZM/ZDM|83|50|MUN||
Martín Zubimendi|es|ZDM|88|75|RSO,ARS||
Adrien Rabiot|fr|ZM|82|15|PSG,JUV,OM,ACM||
Scott McTominay|gb-sct|ZM|86|42|MUN,NAP||
Elliot Anderson|gb-eng|ZM/ZDM|87|100|NEW,MCI||
Jamal Musiala|de|OM|90|115|FCB||
Florian Wirtz|de|OM|88|110|LEV,LIV||
Cole Palmer|gb-eng|OM|89|105|MCI,CHE||
Martin Ødegaard|no|OM|87|65|RSO,RMA,ARS||
Bruno Fernandes|pt|OM|89|40|MUN||
Phil Foden|gb-eng|OM|86|80|MCI||
Kevin De Bruyne|be|OM|83|9|CHE,SVW,WOB,MCI,NAP|de Bruyne;KDB|
Bernardo Silva|pt|OM/ZM|85|22|ASM,MCI,RMA||
Fermín López|es|OM|87|85|BAR|Fermin|
Dani Olmo|es|OM|86|58|RBL,BAR||
Morgan Rogers|gb-eng|OM|87|95|MCI,AVL,CHE||
Xavi Simons|nl|OM|84|60|PSG,RBL,TOT||
Eberechi Eze|gb-eng|OM|85|60|ARS||
Arda Güler|tr|OM|87|85|RMA||
Julian Brandt|de|OM|79|13|LEV,BVB||
Kai Havertz|de|ST/OM|86|60|LEV,CHE,ARS||
Can Uzun|de|OM|81|40|SGE||
Vincenzo Grifo|it|OM|79|3|SCF,BMG,TSG||
Andrej Kramarić|hr|OM/ST|80|3|LEI,TSG||
Paulo Dybala|ar|OM|80|7|JUV,ROM||
Marco Reus|de|OM|74|1|BMG,BVB||
Jonas Hofmann|de|OM|73|2|TSG,BVB,M05,BMG,LEV||
Mario Götze|de|OM|75|2|BVB,FCB,SGE||
Romano Schmid|at|OM|78|15|SVW||
Lennart Karl|de|OM/RA|83|70|FCB||
Vinícius Júnior|br|LA|90|140|RMA|Vini;Vini Jr;Vinicius|
Raphinha|br|LA|91|75|BAR||
Khvicha Kvaratskhelia|ge|LA|93|100|NAP,PSG|Kvara|
Luis Díaz|co|LA|90|75|LIV,FCB|Diaz|
Rafael Leão|pt|LA|85|65|LIL,ACM|Leao|
Nico Williams|es|LA|87|65|ATH||
Bradley Barcola|fr|LA|86|85|OL,PSG,LIV||
Désiré Doué|fr|LA/RA|90|105|PSG|Doue|
Leroy Sané|de|RA/LA|81|14|S04,MCI,FCB|Sane|
Serge Gnabry|de|RA|84|20|ARS,SVW,TSG,FCB||
Karim Adeyemi|de|LA|81|28|BVB,BAR||
Jamie Gittens|gb-eng|LA|80|35|BVB,CHE||
Jamie Leweling|de|RA/LA|82|32|FCU,VFB||
Marcus Rashford|gb-eng|LA|83|38|MUN,AVL,BAR||
Gabriel Martinelli|br|LA|83|42|ARS||
Jérémy Doku|be|LA|87|72|MCI|Doku|
Maximilian Beier|de|LA/ST|82|30|TSG,BVB||
Ritsu Doan|jp|RA|81|18|SCF,SGE||
Antonio Nusa|no|LA|82|35|RBL||
Ansgar Knauff|de|RA|75|8|BVB,SGE||
Fares Chaïbi|dz|LA|77|12|SGE||
Philippe Coutinho|br|LA|74|2|INT,LIV,BAR,FCB,AVL||L
Neymar|br|LA|80|6|BAR,PSG||
Eden Hazard|be|LA|89|0|LIL,CHE,RMA||L
Lamine Yamal|es|RA|95|210|BAR|Yamal|
Michael Olise|fr|RA|94|170|FCB||
Bukayo Saka|gb-eng|RA|90|120|ARS||
Mohamed Salah|eg|RA|86|22|CHE,FIO,ROM,LIV|Mo Salah|
Ousmane Dembélé|fr|RA/ST|93|95|BVB,BAR,PSG||
Rodrygo|br|RA|85|60|RMA||
Yan Diomande|ci|RA|87|105|RBL,RMA||
Lionel Messi|ar|RA|91|15|BAR,PSG|Leo Messi|
Riyad Mahrez|dz|RA|80|5|LEI,MCI||
Ángel Di María|ar|RA|80|2|RMA,MUN,PSG,JUV|di Maria|
Jadon Sancho|gb-eng|RA|78|14|BVB,MUN,CHE,AVL||
Franck Honorat|fr|RA|75|6|BMG||
Bryan Mbeumo|cm|RA|87|70|BRE,MUN||
Noni Madueke|gb-eng|RA|83|50|CHE,ARS||
Johan Bakayoko|be|RA|77|16|RBL||
Harry Kane|gb-eng|ST|95|60|TOT,LEI,FCB||
Erling Haaland|no|ST|95|200|BVB,MCI||
Kylian Mbappé|fr|ST/LA|95|185|ASM,PSG,RMA||
Lautaro Martínez|ar|ST|90|85|INT|Lautaro|
Julián Álvarez|ar|ST|89|100|MCI,ATM|Alvarez|
Alexander Isak|se|ST|87|95|BVB,RSO,NEW,LIV||
Victor Osimhen|ng|ST|89|75|WOB,LIL,NAP||
Viktor Gyökeres|se|ST|86|65|STP,ARS|Gyokeres|
Robert Lewandowski|pl|ST|84|6|BVB,FCB,BAR|Lewy|
Serhou Guirassy|gn|ST|86|35|LIL,KOE,VFB,BVB||
Deniz Undav|de|ST|85|28|VFB||
Nick Woltemade|de|ST|83|60|SVW,VFB,NEW,JUV||
Hugo Ekitiké|fr|ST|88|90|PSG,SGE,LIV||
Benjamin Šeško|si|ST|84|65|RBL,MUN|Sesko|
Ollie Watkins|gb-eng|ST|84|28|BRE,AVL||
Marcus Thuram|fr|ST|86|60|BMG,INT||
Dušan Vlahović|rs|ST|83|28|FIO,JUV||
Gonçalo Ramos|pt|ST|83|42|PSG,ACM|Ramos|
João Pedro|br|ST|86|72|CHE|Joao Pedro|
Nicolas Jackson|sn|ST|80|32|CHE,FCB||
Patrik Schick|cz|ST|83|20|ROM,RBL,LEV||
Jonathan Burkardt|de|ST|82|32|M05,SGE||
Tim Kleindienst|de|ST|79|7|BMG||
Niclas Füllkrug|de|ST|77|5|SVW,BVB,WHU,ACM||
Fisnik Asllani|xk|ST|82|32|TSG||
Ermedin Demirović|ba|ST|80|16|SCF,FCA,VFB||
Álvaro Morata|es|ST|77|5|RMA,JUV,CHE,ATM,ACM||
Antoine Griezmann|fr|ST/OM|82|8|RSO,ATM,BAR||
Karim Benzema|fr|ST|82|4|OL,RMA||
Cristiano Ronaldo|pt|ST|82|10|MUN,RMA,JUV|CR7|
Romelu Lukaku|be|ST|80|9|CHE,EVE,MUN,INT,ROM,NAP||
Timo Werner|de|ST|74|3|VFB,RBL,CHE,TOT||
Lucas Höler|de|ST|73|2|SCF||
Said El Mala|de|LA|82|45|KOE|El Mala|
Haris Tabaković|ba|ST|75|4|BSC,TSG,BMG||
Rasmus Højlund|dk|ST|83|45|ATA,MUN,NAP|Hojlund|
Ferran Torres|es|ST/LA|86|55|VAL,MCI,BAR,PSG||
Edin Džeko|ba|ST|73|1|WOB,MCI,ROM,INT,FIO,S04|Dzeko|
Kenan Karaman|tr|ST|75|3|TSG,S04||
Loris Karius|de|TW|75|2|M05,LIV,FCU,S04||
Fabian Reese|de|LA|77|9|S04,BSC,WOB||2
Phil Harres|de|ST|73|4|KSV||2
Josip Brekalo|hr|LA|74|3|VFB,WOB,FIO,BSC||2
Joel Grodowski|de|ST|71|2|DSC||2
Jackson Irvine|au|ZM/ZDM|74|2|STP||2
Hauke Wahl|de|IV|72|1.5|STP||2
Patrick Mainka|de|IV|72|1.5|FCH||2
Philipp Hofmann|de|ST|70|0.8|BRE,FCK,S04,BOC||2
Timo Horn|de|TW|70|0.5|KOE,BOC||2
Marvin Wanitzek|de|OM|71|1|VFB,KSC||2
Marlon Ritter|de|OM|68|0.6|BMG,FCK||2
Stefan Kutschke|de|ST|63|0.2|RBL,WOB,DRE||2
Christoph Daferner|de|ST|67|1|DRE||2
Branimir Hrgota|se|OM|69|0.7|BMG,SGE,GRF||2
Marcel Schuhen|de|TW|71|0.8|KOE,DAR||2
Tjark Ernst|de|TW|75|8|BSC||2
Toni Leistner|de|IV|66|0.3|HSV,KOE,FCU,BSC||2
Manuel Schäffler|de|ST|52|0.1|M60||2
Felix Klaus|de|RA|65|0.4|SCF,WOB,GRF||2
Kevin Müller|de|TW|71|0.6|FCH||2
Jonas Föhrenbach|de|LV|69|0.7|SCF,FCH||2
Marnon Busch|de|RV|66|0.4|M60,SVW,FCH||2
Manolis Saliakas|gr|RV|71|1.5|STP||2
Lars Ritzka|de|LV|66|0.5|STP||2
Boris Tomiak|de|IV|69|1|FCK||2
Jean Zimmer|de|RV|64|0.3|VFB,FCK||2
Fabian Klos|de|ST|60|0.1|WOB,DSC||L2
Marius Müller|de|TW|65|0.3|RBL,S04,WOB||2
Mats Hummels|de|IV|88|0|FCB,BVB,ROM||L
Philipp Lahm|de|RV/LV|94|0|FCB,VFB||L
Bastian Schweinsteiger|de|ZM/ZDM|91|0|FCB,MUN|Schweini|L
Toni Kroos|de|ZM/ZDM|93|0|FCB,LEV,RMA||L
Thomas Müller|de|OM|90|0|FCB|Muller|L
Miroslav Klose|de|ST|89|0|FCK,SVW,FCB,LAZ||L
Lukas Podolski|de|LA|86|0|KOE,FCB,ARS,INT|Poldi|L
Mesut Özil|de|OM|90|0|S04,SVW,RMA,ARS||L
Sami Khedira|de|ZM/ZDM|87|0|VFB,RMA,JUV,BSC||L
Jérôme Boateng|de|IV|89|0|BSC,HSV,MCI,FCB,OL||L
Per Mertesacker|de|IV|86|0|H96,SVW,ARS||L
Benedikt Höwedes|de|IV|82|0|S04,JUV||L
İlkay Gündoğan|de|ZM/ZDM|85|4|FCN,BVB,MCI,BAR|Gündogan|
André Schürrle|de|LA|83|0|M05,LEV,CHE,WOB,BVB|Schürrle|L
Julian Draxler|de|LA|76|0|S04,WOB,PSG||L
Oliver Kahn|de|TW|93|0|KSC,FCB|Titan|L
Jens Lehmann|de|TW|88|0|S04,ACM,BVB,ARS,VFB||L
Michael Ballack|de|ZM|91|0|FCK,LEV,FCB,CHE||L
Franz Beckenbauer|de|IV|97|0|FCB,HSV|Kaiser|L
Gerd Müller|de|ST|97|0|FCB|Bomber|L
Lothar Matthäus|de|ZM/ZDM|95|0|BMG,FCB,INT||L
Jürgen Klinsmann|de|ST|91|0|VFB,INT,ASM,TOT,FCB||L
Rudi Völler|de|ST|90|0|M60,SVW,ROM,OM,LEV||L
Andreas Brehme|de|LV|90|0|FCK,FCB,INT||L
Mehmet Scholl|de|OM|85|0|KSC,FCB||L
Stefan Effenberg|de|ZM|88|0|BMG,FCB,FIO,WOB||L
Kevin Großkreutz|de|RV|75|0|BVB,VFB||L
Lew Jaschin|ru|TW|97|0||Yashin;Jashin;Lev Yashin|L
Gianluigi Buffon|it|TW|95|0|JUV,PSG||L
Iker Casillas|es|TW|93|0|RMA||L
Petr Čech|cz|TW|91|0|CHE,ARS|Cech|L
Edwin van der Sar|nl|TW|90|0|JUV,MUN|van der Sar|L
Paolo Maldini|it|LV/IV|96|0|ACM||L
Roberto Carlos|br|LV|94|0|INT,RMA||L
Cafu|br|RV|94|0|ROM,ACM||L
Dani Alves|br|RV|92|0|SEV,BAR,JUV,PSG||L
Sergio Ramos|es|IV|93|0|SEV,RMA,PSG|Ramos|L
Carles Puyol|es|IV|92|0|BAR||L
Gerard Piqué|es|IV|90|0|MUN,BAR||L
Fabio Cannavaro|it|IV|93|0|NAP,INT,JUV,RMA||L
Giorgio Chiellini|it|IV|90|0|ROM,FIO,JUV||L
John Terry|gb-eng|IV|91|0|CHE,AVL||L
Rio Ferdinand|gb-eng|IV|90|0|WHU,MUN||L
Nemanja Vidić|rs|IV|90|0|MUN,INT|Vidic|L
Lúcio|br|IV|89|0|LEV,FCB,INT,JUV|Lucio|L
David Alaba|at|IV|80|3|TSG,FCB,RMA||
Marcelo|br|LV|90|0|RMA||L
Ashley Cole|gb-eng|LV|89|0|ARS,CHE,ROM||L
Xavi|es|ZM|95|0|BAR||L
Andrés Iniesta|es|ZM|95|0|BAR||L
Sergio Busquets|es|ZDM|91|0|BAR||L
Andrea Pirlo|it|ZDM/ZM|93|0|INT,ACM,JUV||L
Steven Gerrard|gb-eng|ZM|92|0|LIV||L
Frank Lampard|gb-eng|ZM|92|0|WHU,CHE,MCI||L
Zinédine Zidane|fr|OM|97|0|JUV,RMA|Zizou|L
Patrick Vieira|fr|ZM/ZDM|91|0|ACM,ARS,JUV,INT,MCI||L
N'Golo Kanté|fr|ZDM/ZM|84|4|LEI,CHE|Kante|
Paul Pogba|fr|ZM|76|2|MUN,JUV,ASM||
Casemiro|br|ZDM|82|5|RMA,MUN||
Marco Verratti|it|ZM/ZDM|80|4|PSG||
Xabi Alonso|es|ZDM/ZM|90|0|RSO,LIV,RMA,FCB||L
Cesc Fàbregas|es|ZM|89|0|ARS,BAR,CHE,ASM|Fabregas|L
David Silva|es|OM|90|0|VAL,MCI,RSO||L
Arjen Robben|nl|RA|92|0|CHE,RMA,FCB||L
Franck Ribéry|fr|LA|91|0|OM,FCB,FIO||L
Wesley Sneijder|nl|OM|89|0|RMA,INT||L
Robin van Persie|nl|ST|90|0|ARS,MUN|van Persie|L
Ruud van Nistelrooy|nl|ST|90|0|MUN,RMA,HSV|van Nistelrooy|L
Rafael van der Vaart|nl|OM|86|0|HSV,RMA,TOT|van der Vaart|L
Klaas-Jan Huntelaar|nl|ST|85|0|RMA,ACM,S04|Hunter|L
Ronaldinho|br|OM/LA|95|0|PSG,BAR,ACM||L
Ronaldo Nazário|br|ST|97|0|BAR,INT,RMA,ACM|Ronaldo;R9|L
Kaká|br|OM|92|0|ACM,RMA|Kaka|L
Rivaldo|br|OM|93|0|BAR,ACM||L
Adriano|br|ST|87|0|INT,FIO,ROM||L
Giovane Élber|br|ST|88|0|ACM,VFB,FCB,OL,BMG|Elber|L
Diego|br|OM|84|0|SVW,JUV,WOB,ATM||L
Zé Roberto|br|ZM|86|0|RMA,LEV,FCB,HSV|Ze Roberto|L
Naldo|br|IV|83|0|SVW,WOB,S04,ASM||L
Pelé|br|ST|98|0||Pele|L
Diego Maradona|ar|OM|98|0|BAR,NAP,SEV|Maradona|L
Sergio Agüero|ar|ST|91|0|ATM,MCI,BAR|Kun Agüero;Aguero|L
Gonzalo Higuaín|ar|ST|87|0|RMA,NAP,JUV,ACM,CHE|Higuain|L
Carlos Tévez|ar|ST|88|0|WHU,MUN,MCI,JUV|Tevez|L
Javier Zanetti|ar|RV|91|0|INT||L
Javier Mascherano|ar|IV|88|0|WHU,LIV,BAR||L
Ángel Correa|ar|ST|80|10|ATM|Correa|
Samuel Eto'o|cm|ST|92|0|RMA,BAR,INT,CHE,EVE|Etoo|L
Didier Drogba|ci|ST|91|0|OM,CHE||L
Yaya Touré|ci|ZM/ZDM|90|0|ASM,BAR,MCI|Yaya Toure|L
Sadio Mané|sn|LA|82|8|LIV,FCB|Mane|
Pierre-Emerick Aubameyang|ga|ST|79|2|ACM,LIL,ASM,BVB,ARS,BAR,CHE,OM|Auba|
Zlatan Ibrahimović|se|ST|92|0|JUV,INT,BAR,ACM,PSG,MUN|Ibrahimovic;Zlatan|L
Thierry Henry|fr|ST|94|0|ASM,JUV,ARS,BAR||L
David Trezeguet|fr|ST|88|0|ASM,JUV||L
Olivier Giroud|fr|ST|78|1|ARS,CHE,ACM,LIL||
Kingsley Coman|fr|LA|82|15|PSG,JUV,FCB||
Benjamin Pavard|fr|RV/IV|81|14|LIL,VFB,FCB,INT,OM||
Lucas Hernández|fr|IV/LV|80|14|ATM,FCB,PSG|Lucas Hernandez|
Raphaël Varane|fr|IV|89|0|RMA,MUN|Varane|L
Hugo Lloris|fr|TW|87|0|OL,TOT||L
Christopher Nkunku|fr|ST|80|24|PSG,RBL,CHE,ACM||
Randal Kolo Muani|fr|ST|81|25|SGE,PSG,JUV,TOT|Kolo Muani|
Moussa Diaby|fr|RA|81|25|PSG,LEV,AVL||
Kingsley Ehizibue|nl|RV|68|0.8|KOE||X
Jay-Jay Okocha|ng|OM|86|0|SGE,PSG|Okocha|L
Anthony Yeboah|gh|ST|86|0|SGE,HSV|Tony Yeboah|L
Kevin-Prince Boateng|gh|OM|82|0|BSC,TOT,BVB,ACM,S04,SGE,BAR,FIO|Boateng|L
Naby Keïta|gn|ZM|74|1|RBL,LIV,SVW|Keita|
Shinji Kagawa|jp|OM|84|0|BVB,MUN||L
Makoto Hasebe|jp|ZDM|80|0|WOB,FCN,SGE||L
Heung-min Son|kr|LA|82|12|HSV,LEV,TOT|Son|
Bum-kun Cha|kr|ST|87|0|SGE,LEV|Cha|L
Park Ji-sung|kr|ZM|84|0|MUN|Park|L
Ivan Rakitić|hr|ZM|86|0|S04,SEV,BAR|Rakitic|L
Ivan Perišić|hr|LA|79|1|BVB,WOB,INT,FCB,TOT|Perisic|
Mario Mandžukić|hr|ST|87|0|WOB,FCB,ATM,JUV,ACM|Mandzukic|L
Mateo Kovačić|hr|ZM/ZDM|81|12|INT,RMA,CHE,MCI|Kovacic|
Davor Šuker|hr|ST|90|0|SEV,RMA,ARS,WHU,M60|Suker|L
Ivica Olić|hr|ST|82|0|BSC,HSV,FCB,WOB,M60|Olic|L
Claudio Pizarro|pe|ST|87|0|SVW,FCB,CHE,KOE|Pizarro|L
Arturo Vidal|cl|ZM/ZDM|85|0|LEV,JUV,FCB,BAR,INT|Vidal|L
Alexis Sánchez|cl|ST|84|0|BAR,ARS,MUN,INT,OM,SEV|Alexis;Sanchez|L
James Rodríguez|co|OM|79|2|ASM,RMA,FCB,EVE|James|
Radamel Falcao|co|ST|88|0|ATM,ASM,MUN,CHE|Falcao|L
Luis Suárez|uy|ST|85|0|LIV,BAR,ATM|Suarez|L
Edinson Cavani|uy|ST|88|0|NAP,PSG,MUN,VAL|Cavani|L
Diego Forlán|uy|ST|88|0|MUN,ATM,INT|Forlan|L
Diego Godín|uy|IV|88|0|ATM,INT|Godin|L
Luís Figo|pt|RA|93|0|BAR,RMA,INT|Figo|L
Deco|pt|OM|89|0|BAR,CHE||L
Pepe|pt|IV|88|0|RMA||L
Ricardo Quaresma|pt|RA|83|0|BAR,INT,CHE|Quaresma|L
Renato Sanches|pt|ZM|75|3|FCB,LIL,PSG,ROM||
João Cancelo|pt|RV|82|10|VAL,INT,JUV,MCI,FCB,BAR|Cancelo|
Raphaël Guerreiro|pt|LV|80|6|BVB,FCB|Guerreiro|
João Félix|pt|ST|80|20|ATM,CHE,BAR,ACM|Joao Felix|
Wayne Rooney|gb-eng|ST|91|0|EVE,MUN||L
David Beckham|gb-eng|RA|90|0|MUN,RMA,ACM,PSG|Beckham|L
Michael Owen|gb-eng|ST|88|0|LIV,RMA,NEW,MUN||L
Gareth Bale|gb-wls|RA|90|0|TOT,RMA||L
Ryan Giggs|gb-wls|LA|91|0|MUN||L
Jamie Vardy|gb-eng|ST|80|1|LEI|Vardy|
Raheem Sterling|gb-eng|LA|78|8|LIV,MCI,CHE,ARS|Sterling|
Alan Shearer|gb-eng|ST|91|0|NEW||L
Kevin Keegan|gb-eng|ST|90|0|LIV,HSV,NEW||L
Owen Hargreaves|gb-eng|ZDM|83|0|FCB,MUN,MCI||L
Alessandro Del Piero|it|OM|92|0|JUV|Del Piero|L
Francesco Totti|it|OM|93|0|ROM||L
Luca Toni|it|ST|87|0|FIO,FCB,ROM,JUV|Toni|L
Mario Balotelli|it|ST|82|0|INT,MCI,ACM,LIV,OM|Balotelli|L
Filippo Inzaghi|it|ST|88|0|ATA,JUV,ACM|Pippo Inzaghi;Inzaghi|L
Gennaro Gattuso|it|ZDM|87|0|ACM|Gattuso|L
Leonardo Bonucci|it|IV|88|0|INT,JUV,ACM,FCU|Bonucci|L
Ciro Immobile|it|ST|82|1|JUV,BVB,SEV,LAZ|Immobile|
Fernando Torres|es|ST|89|0|ATM,LIV,CHE,ACM|Torres|L
David Villa|es|ST|90|0|VAL,BAR,ATM|Villa|L
Raúl|es|ST|93|0|RMA,S04|Raul Gonzalez|L
Javi Martínez|es|ZDM/IV|86|0|ATH,FCB|Javi Martinez|L
Thiago Alcántara|es|ZM/ZDM|89|0|BAR,FCB,LIV|Thiago|L
Isco|es|OM|83|4|VAL,RMA,SEV||
Marco Asensio|es|OM|81|12|RMA,PSG,AVL|Asensio|
Juan Mata|es|OM|86|0|VAL,CHE,MUN|Mata|L
David de Gea|es|TW|82|4|ATM,MUN,FIO|de Gea|
Dimitar Berbatow|bg|ST|87|0|LEV,TOT,MUN,ASM|Berbatov;Berbatow|L
Christo Stoitschkow|bg|ST|92|0|BAR|Stoichkov|L
Andrij Schewtschenko|ua|ST|92|0|ACM,CHE|Shevchenko;Schewtschenko|L
Pavel Nedvěd|cz|LA|91|0|LAZ,JUV|Nedved|L
Tomáš Rosický|cz|OM|86|0|BVB,ARS|Rosicky|L
Jan Koller|cz|ST|84|0|BVB,ASM|Koller|L
Vladimír Darida|cz|ZM|73|0|SCF,BSC|Darida|L
Jakub Błaszczykowski|pl|RA|84|0|BVB,FIO,WOB|Kuba;Blaszczykowski|L
Łukasz Piszczek|pl|RV|84|0|BSC,BVB|Piszczek|L
Wojciech Szczęsny|pl|TW|80|1|ARS,ROM,JUV,BAR|Szczesny|
Arkadiusz Milik|pl|ST|75|1|LEV,FCA,NAP,OM,JUV|Milik|
Peter Schmeichel|dk|TW|93|0|MUN,AVL,MCI|Schmeichel|L
Christian Eriksen|dk|OM|78|2|TOT,INT,MUN,WOB|Eriksen|
Pierre-Emile Højbjerg|dk|ZDM/ZM|82|14|FCB,FCA,S04,TOT,OM|Höjbjerg;Hojbjerg|
Thomas Delaney|dk|ZM/ZDM|75|0|SVW,BVB,SEV|Delaney|L
Yussuf Poulsen|dk|ST|74|2|RBL,HSV|Poulsen|
Joshua King|no|ST|74|0|MUN|King|L
Alexander Sørloth|no|ST|84|22|RBL,RSO,ATM|Sorloth|
Marko Arnautović|at|ST|78|0|INT,SVW,WHU|Arnautovic|L
Martin Hinteregger|at|IV|79|0|BMG,FCA,SGE|Hinteregger|L
Christoph Baumgartner|at|OM|83|32|TSG,RBL|Baumgartner|
Xherdan Shaqiri|ch|RA|80|1|FCB,INT,LIV,OL|Shaqiri|
Manuel Akanji|ch|IV|84|25|BVB,MCI,INT|Akanji|
Breel Embolo|ch|ST|79|12|S04,BMG,ASM|Embolo|
Stephan Lichtsteiner|ch|RV|82|0|LIL,LAZ,JUV,ARS,FCA|Lichtsteiner|L
Jaap Stam|nl|IV|90|0|MUN,LAZ,ACM|Stam|L
Johan Cruyff|nl|OM|97|0|BAR|Cruijff|L
Marco van Basten|nl|ST|96|0|ACM|van Basten|L
Ruud Gullit|nl|OM|94|0|ACM,CHE|Gullit|L
Frank Rijkaard|nl|ZDM/IV|92|0|ACM|Rijkaard|L
Roy Makaay|nl|ST|87|0|FCB|Makaay|L
Mark van Bommel|nl|ZDM/ZM|86|0|BAR,FCB,ACM|van Bommel|L
Clarence Seedorf|nl|ZM|91|0|RMA,INT,ACM|Seedorf|L
Edgar Davids|nl|ZM/ZDM|89|0|ACM,JUV,BAR,INT,TOT|Davids|L
Memphis Depay|nl|ST|80|6|MUN,OL,BAR,ATM|Memphis;Depay|
Matthijs de Ligt|nl|IV|84|38|JUV,FCB,MUN|de Ligt|
Georginio Wijnaldum|nl|ZM|77|1|NEW,LIV,PSG,ROM|Wijnaldum|
Wout Weghorst|nl|ST|78|2|WOB,BSC,MUN,TSG|Weghorst|
Donyell Malen|nl|RA/ST|82|28|BVB,AVL,ROM|Malen|
Kevin Kampl|si|ZM/ZDM|76|0|LEV,BVB,RBL|Kampl|L
Vincent Kompany|be|IV|89|0|HSV,MCI|Kompany|L
Thomas Vermaelen|be|IV|83|0|ARS,BAR,ROM|Vermaelen|L
Axel Witsel|be|ZDM|78|1|BVB,ATM|Witsel|
Thorgan Hazard|be|LA|76|1|CHE,BMG,BVB|Hazard|
Michy Batshuayi|be|ST|76|1|OM,CHE,BVB,SGE|Batshuayi|
Radja Nainggolan|be|ZM|80|0|ROM,INT|Nainggolan|L
Christian Pulisic|us|RA|85|45|BVB,CHE,ACM|Pulisic|
Weston McKennie|us|ZM|82|25|S04,JUV|McKennie|
Giovanni Reyna|us|OM|75|5|BVB,BMG|Reyna|
Folarin Balogun|us|ST|82|35|ARS,ASM|Balogun|
Tyler Adams|us|ZDM|81|25|RBL|Adams|
Amine Adli|ma|LA|78|18|LEV|Adli|
Hakim Ziyech|ma|RA|78|2|CHE|Ziyech|
Noussair Mazraoui|ma|RV|81|18|FCB,MUN|Mazraoui|
Mehdi Benatia|ma|IV|82|0|OM,ROM,FCB,JUV|Benatia|L
Eljero Elia|nl|LA|76|0|HSV,JUV,SVW|Elia|L
Emre Can|de|ZDM/IV|78|5|FCB,LEV,LIV,JUV,BVB|Can|
Shkodran Mustafi|de|IV|79|0|EVE,VAL,ARS,S04|Mustafi|L
Mario Gómez|de|ST|87|0|VFB,FCB,FIO,WOB|Gomez|L
Max Kruse|de|ST|82|0|SVW,STP,SCF,BMG,WOB,FCU,SCP|Kruse|L
Sandro Wagner|de|ST|77|0|FCB,SVW,BSC,TSG|Wagner|L
Stefan Kießling|de|ST|83|0|FCN,LEV|Kiessling|L
Kevin Volland|de|ST|77|1|M60,TSG,LEV,ASM,FCU|Volland|
Lars Stindl|de|OM|80|0|KSC,H96,BMG|Stindl|L
Kevin Kuranyi|de|ST|82|0|VFB,S04,TSG|Kuranyi|L
Marcell Jansen|de|LV|80|0|BMG,FCB,HSV|Jansen|L
Dennis Aogo|de|LV|78|0|SCF,HSV,S04,VFB|Aogo|L
Lewis Holtby|de|OM|77|0|S04,M05,TOT,HSV|Holtby|L
Piotr Trochowski|de|ZM|79|0|FCB,HSV,SEV|Trochowski|L
Torsten Frings|de|ZDM/ZM|86|0|SVW,BVB,FCB|Frings|L
Bernd Schneider|de|ZM|86|0|SGE,LEV|Schneider|L
Oliver Neuville|de|ST|82|0|LEV,BMG|Neuville|L
Gerald Asamoah|de|ST|80|0|H96,S04,STP|Asamoah|L
Oliver Bierhoff|de|ST|87|0|HSV,BMG,ACM,ASM|Bierhoff|L
Thomas Häßler|de|OM|90|0|KOE,JUV,ROM,KSC,BVB,M60|Icke Häßler;Hässler|L
Andreas Möller|de|OM|90|0|SGE,BVB,JUV,S04|Möller|L
Matthias Sammer|de|IV/ZDM|93|0|VFB,INT,BVB|Sammer|L
Karl-Heinz Rummenigge|de|ST|94|0|FCB,INT|Rummenigge|L
Marko Marin|de|LA|77|0|BMG,SVW,CHE,SEV,FIO|Marin|L
Lukas Klostermann|de|RV/IV|75|3|RBL|Klostermann|
Thilo Kehrer|de|IV|79|14|S04,PSG,WHU,ASM|Kehrer|
Robin Gosens|de|LV|79|6|ATA,INT,FCU,FIO|Gosens|
Bernd Leno|de|TW|82|6|VFB,LEV,ARS|Leno|
Mahmoud Dahoud|de|ZM/ZDM|73|1|BMG,BVB,VFB,SGE|Dahoud;Mo Dahoud|
Maximilian Philipp|de|ST|72|1|SCF,BVB,WOB,BSC|Philipp|
Suat Serdar|de|ZM|76|4|M05,S04,BSC|Serdar|
Emil Forsberg|se|OM|77|2|RBL|Forsberg|
Robin Quaison|se|ST|74|0|M05|Quaison|L
Dejan Lovren|hr|IV|76|0|OL,LIV|Lovren|L
Sebastian Haller|ci|ST|75|1|SGE,WHU,BVB|Haller;Sébastien Haller|
Luka Jović|rs|ST|77|2|SGE,RMA,FIO,ACM|Jovic|
Filip Kostić|rs|LV|76|1|VFB,HSV,SGE,JUV|Kostic|
Dejan Stanković|rs|ZM|85|0|LAZ,INT|Stankovic|L
Nuri Şahin|tr|ZM/ZDM|83|0|BVB,RMA,LIV,SVW|Sahin|L
Kenan Yıldız|tr|LA|87|85|JUV|Yildiz|
Hamit Altıntop|tr|ZM|81|0|S04,FCB,RMA|Altintop;Hamit Altintop|L
Ömer Toprak|tr|IV|79|0|SCF,LEV,BVB,SVW|Toprak|L
Salih Özcan|tr|ZDM/ZM|75|3|KOE,BVB,WOB|Özcan|
Christian Vieri|it|ZM|70|0|JUV,ATM,LAZ,INT,ACM,ASM,FIO,ATA||X
Roberto Baggio|it|ZM|70|0|FIO,JUV,ACM,INT||X
Hernán Crespo|ar|ZM|70|0|LAZ,INT,CHE,ACM||X
Juan Sebastián Verón|ar|ZM|70|0|LAZ,MUN,CHE,INT||X
Claude Makélélé|fr|ZM|70|0|OM,RMA,CHE,PSG||X
Nicolas Anelka|fr|ZM|70|0|PSG,ARS,RMA,LIV,MCI,CHE,JUV||X
Didier Deschamps|fr|ZM|70|0|OM,JUV,CHE,VAL||X
Marcel Desailly|fr|ZM|70|0|OM,ACM,CHE||X
Lilian Thuram|fr|ZM|70|0|ASM,JUV,BAR||X
Emmanuel Petit|fr|ZM|70|0|ASM,ARS,BAR,CHE||X
Robert Pirès|fr|ZM|70|0|OM,ARS,AVL||X
Christophe Dugarry|fr|ZM|70|0|ACM,BAR,OM||X
Laurent Blanc|fr|ZM|70|0|NAP,BAR,OM,INT,MUN||X
Youri Djorkaeff|fr|ZM|70|0|ASM,PSG,INT,FCK||X
Willy Sagnol|fr|ZM|70|0|ASM,FCB||X
Bixente Lizarazu|fr|ZM|70|0|ATH,FCB,OM||X
Patrice Evra|fr|ZM|70|0|ASM,MUN,JUV,OM,WHU||X
Gaël Clichy|fr|ZM|70|0|ARS,MCI||X
Samir Nasri|fr|ZM|70|0|OM,ARS,MCI,SEV,WHU||X
William Gallas|fr|ZM|70|0|OM,CHE,ARS,TOT||X
Louis Saha|fr|ZM|70|0|NEW,MUN,EVE,TOT,LAZ,SUN||X
Florent Malouda|fr|ZM|70|0|OL,CHE||X
Éric Abidal|fr|ZM|70|0|ASM,LIL,OL,BAR||X
Eric Cantona|fr|ZM|70|0|OM,MUN||X
Blaise Matuidi|fr|ZM|70|0|PSG,JUV||X
Dimitri Payet|fr|ZM|70|0|LIL,OM,WHU||X
Alexandre Lacazette|fr|ZM|70|0|OL,ARS||X
Anthony Martial|fr|ZM|70|0|OL,ASM,MUN,SEV||X
Nabil Fekir|fr|ZM|70|0|OL||X
Wissam Ben Yedder|fr|ZM|70|0|SEV,ASM||X
Tanguy Ndombélé|fr|ZM|70|0|OL,TOT,NAP||X
Tiemoué Bakayoko|fr|ZM|70|0|ASM,CHE,ACM,NAP||X
Thomas Lemar|fr|ZM|70|0|ASM,ATM||X
Benjamin Mendy|fr|ZM|70|0|OM,ASM,MCI||X
Aymeric Laporte|es|ZM|70|0|ATH,MCI||X
Presnel Kimpembe|fr|ZM|70|0|PSG||X
Moussa Dembélé|fr|ZM|70|0|OL,ATM||X
Moussa Sissoko|fr|ZM|70|0|NEW,TOT||X
Hatem Ben Arfa|fr|ZM|70|0|OL,OM,NEW,PSG,LIL||X
Jérémy Ménez|fr|ZM|70|0|ASM,ROM,PSG,ACM||X
Adil Rami|fr|ZM|70|0|LIL,VAL,ACM,SEV,OM||X
Yohan Cabaye|fr|ZM|70|0|LIL,NEW,PSG||X
Franck Kessié|ci|ZM|70|0|ATA,ACM,BAR||X
Gervinho|ci|ZM|70|0|LIL,ARS,ROM||X
Salomon Kalou|ci|ZM|70|0|CHE,LIL,BSC||X
Kolo Touré|ci|ZM|70|0|ARS,MCI,LIV||X
Wilfried Bony|ci|ZM|70|0|MCI||X
Nicolas Pépé|ci|ZM|70|0|LIL,ARS||X
Wilfried Zaha|ci|ZM|70|0|MUN||X
Eric Bailly|ci|ZM|70|0|MUN,OM||X
Keylor Navas|cr|ZM|70|0|RMA,PSG||X
Roque Santa Cruz|py|ZM|70|0|FCB,MCI||X
Nelson Valdez|py|ZM|70|0|SVW,BVB,SGE,VAL||X
Lucas Barrios|py|ZM|70|0|BVB||X
Marcelo Salas|cl|ZM|70|0|LAZ,JUV||X
Iván Zamorano|cl|ZM|70|0|SEV,RMA,INT||X
Gary Medel|cl|ZM|70|0|SEV,INT||X
Charles Aránguiz|cl|ZM|70|0|LEV||X
Claudio Bravo|cl|ZM|70|0|RSO,BAR,MCI||X
Diego Milito|ar|ZM|70|0|INT||X
Esteban Cambiasso|ar|ZM|70|0|RMA,INT,LEI||X
Walter Samuel|ar|ZM|70|0|ROM,RMA,INT||X
Gabriel Heinze|ar|ZM|70|0|PSG,MUN,RMA,OM,ROM||X
Maxi Rodríguez|ar|ZM|70|0|ESP,ATM,LIV||X
Pablo Zabaleta|ar|ZM|70|0|ESP,MCI,WHU||X
Martín Demichelis|ar|ZM|70|0|FCB,ATM,MCI,ESP||X
Lucio González|ar|ZM|70|0|OM||X
Pablo Aimar|ar|ZM|70|0|VAL||X
Javier Saviola|ar|ZM|70|0|BAR,ASM,SEV,RMA||X
Juan Román Riquelme|ar|ZM|70|0|BAR||X
Gabriel Batistuta|ar|ZM|70|0|FIO,ROM,INT||X
Fernando Redondo|ar|ZM|70|0|RMA,ACM||X
Santiago Solari|ar|ZM|70|0|ATM,RMA,INT||X
Ezequiel Lavezzi|ar|ZM|70|0|NAP,PSG||X
Éver Banega|ar|ZM|70|0|VAL,ATM,SEV,INT||X
Mauro Icardi|ar|ZM|70|0|INT,PSG||X
Leandro Paredes|ar|ZM|70|0|ROM,PSG,JUV||X
Marcos Rojo|ar|ZM|70|0|MUN||X
Nicolás Otamendi|ar|ZM|70|0|VAL,MCI||X
Nicolás Burdisso|ar|ZM|70|0|INT,ROM||X
Rodrigo Palacio|ar|ZM|70|0|INT||X
Rodrigo De Paul|ar|ZM|70|0|VAL,ATM||X
Giovani Lo Celso|ar|ZM|70|0|PSG,TOT||X
Erik Lamela|ar|ZM|70|0|ROM,TOT,SEV||X
Willy Caballero|ar|ZM|70|0|MCI,CHE||X
Paulo Sérgio|br|ZM|70|0|LEV,FCB,ROM||X
Emerson|br|ZM|70|0|LEV,ROM,JUV,RMA,ACM||X
Émerson Palmieri|it|ZM|70|0|ROM,CHE,OL,WHU||X
Jorginho|it|ZM|70|0|NAP,CHE,ARS||X
Lucas Moura|br|ZM|70|0|PSG,TOT||X
Fernandinho|br|ZM|70|0|MCI||X
Gabriel Jesus|br|ZM|70|0|MCI,ARS||X
Roberto Firmino|br|ZM|70|0|TSG,LIV||X
Willian|br|ZM|70|0|CHE,ARS||X
Oscar|br|ZM|70|0|CHE||X
Ramires|br|ZM|70|0|CHE||X
David Luiz|br|ZM|70|0|CHE,PSG,ARS||X
Thiago Silva|br|ZM|70|0|ACM,PSG,CHE||X
Robinho|br|ZM|70|0|RMA,MCI,ACM||X
Alexandre Pato|br|ZM|70|0|ACM,CHE||X
Maicon|br|ZM|70|0|ASM,INT,MCI,ROM||X
Júlio Baptista|br|ZM|70|0|SEV,RMA,ARS,ROM||X
Júlio César|br|ZM|70|0|INT||X
Dida|br|ZM|70|0|ACM||X
Juninho Pernambucano|br|ZM|70|0|OL||X
Leonardo|br|ZM|70|0|VAL,PSG,ACM||X
Sylvinho|br|ZM|70|0|ARS,BAR,MCI||X
Edmílson|br|ZM|70|0|OL,BAR||X
Juan|br|ZM|70|0|LEV,ROM||X
Dante|br|ZM|70|0|BMG,FCB,WOB||X
Luiz Gustavo|br|ZM|70|0|TSG,FCB,WOB,OM||X
Rafinha|br|ZM|70|0|S04,FCB||X
Rafinha Alcántara|br|ZM|70|0|BAR,INT,PSG||X
Douglas Costa|br|ZM|70|0|FCB,JUV||X
Grafite|br|ZM|70|0|WOB||X
Josué|br|ZM|70|0|WOB||X
Ailton|br|ZM|70|0|SVW,S04,HSV||X
Marcelo Bordon|br|ZM|70|0|VFB,S04||X
Lincoln|br|ZM|70|0|S04||X
Tinga|br|ZM|70|0|BVB||X
Dedê|br|ZM|70|0|BVB||X
Márcio Amoroso|br|ZM|70|0|BVB,ACM||X
Ewerthon|br|ZM|70|0|BVB||X
Cacau|de|ZM|70|0|VFB||X
Luizão|br|ZM|70|0|BSC||X
Marcelinho|br|ZM|70|0|BSC,WOB||X
Alex Alves|br|ZM|70|0|BSC||X
Gilberto|br|ZM|70|0|BSC,TOT||X
Gilberto Silva|br|ZM|70|0|ARS||X
Kléberson|br|ZM|70|0|MUN||X
Anderson|br|ZM|70|0|MUN||X
Paulinho|br|ZM|70|0|TOT,BAR||X
Arthur Melo|br|ZM|70|0|BAR,JUV,LIV,FIO||X
Danilo|br|ZM|70|0|RMA,MCI,JUV||X
Alex Sandro|br|ZM|70|0|JUV||X
Miranda|br|ZM|70|0|ATM,INT||X
Filipe Luís|br|ZM|70|0|ATM,CHE||X
Diego Costa|es|ZM|70|0|ATM,CHE||X
Allan|br|ZM|70|0|NAP,EVE||X
Richarlison|br|ZM|70|0|EVE,TOT||X
Antony|br|ZM|70|0|MUN||X
Fred|br|ZM|70|0|MUN||X
Malcom|br|ZM|70|0|BAR||X
Matheus Cunha|br|ZM|70|0|RBL,BSC,ATM,MUN||X
Wendell|br|ZM|70|0|LEV||X
Bernardo Corradi|it|ZM|70|0|INT,LAZ,VAL,MCI||X
Alessandro Nesta|it|ZM|70|0|LAZ,ACM||X
Alessandro Costacurta|it|ZM|70|0|ACM||X
Franco Baresi|it|ZM|70|0|ACM||X
Mauro Camoranesi|it|ZM|70|0|JUV,VFB||X
Gianluca Zambrotta|it|ZM|70|0|JUV,BAR,ACM||X
Fabio Grosso|it|ZM|70|0|INT,OL,JUV||X
Marco Materazzi|it|ZM|70|0|EVE,INT||X
Marco Borriello|it|ZM|70|0|ACM,ROM,JUV||X
Alberto Gilardino|it|ZM|70|0|ACM,FIO||X
Antonio Cassano|it|ZM|70|0|ROM,RMA,INT,ACM||X
Vincenzo Montella|it|ZM|70|0|ROM||X
Daniele De Rossi|it|ZM|70|0|ROM||X
Claudio Marchisio|it|ZM|70|0|JUV||X
Andrea Barzagli|it|ZM|70|0|WOB,JUV||X
Cristian Zaccardo|it|ZM|70|0|WOB,ACM||X
Federico Chiesa|it|ZM|70|0|FIO,JUV,LIV||X
Federico Bernardeschi|it|ZM|70|0|FIO,JUV||X
Lorenzo Insigne|it|ZM|70|0|NAP||X
Moise Kean|it|ZM|70|0|JUV,EVE,PSG,FIO||X
Stephan El Shaarawy|it|ZM|70|0|ACM,ROM,ASM||X
Giampaolo Pazzini|it|ZM|70|0|FIO,INT,ACM||X
Fabio Quagliarella|it|ZM|70|0|NAP,JUV||X
Sebastian Giovinco|it|ZM|70|0|JUV||X
Gianfranco Zola|it|ZM|70|0|NAP,CHE||X
Gianluca Vialli|it|ZM|70|0|JUV,CHE||X
Fabrizio Ravanelli|it|ZM|70|0|JUV,OM,LAZ||X
Paolo Di Canio|it|ZM|70|0|LAZ,JUV,NAP,ACM,WHU||X
Emanuele Giaccherini|it|ZM|70|0|JUV,SUN,NAP||X
Matteo Darmian|it|ZM|70|0|MUN,INT||X
Davide Zappacosta|it|ZM|70|0|CHE,ROM,ATA||X
Francesco Toldo|it|ZM|70|0|FIO,INT||X
Christian Abbiati|it|ZM|70|0|ACM,JUV,ATM||X
Angelo Peruzzi|it|ZM|70|0|JUV,INT,LAZ||X
Alessio Romagnoli|it|ZM|70|0|ROM,ACM,LAZ||X
Andrea Belotti|it|ZM|70|0|ROM,FIO||X
Nicolò Zaniolo|it|ZM|70|0|ROM,AVL,ATA||X
Simone Zaza|it|ZM|70|0|JUV,WHU,VAL||X
Thiago Motta|it|ZM|70|0|BAR,ATM,INT,PSG||X
Lukas Hradecky|fi|ZM|70|0|SGE,LEV,ASM||X
Jari Litmanen|fi|ZM|70|0|BAR,LIV||X
Sami Hyypiä|fi|ZM|70|0|LIV,LEV||X
Eidur Gudjohnsen|is|ZM|70|0|CHE,BAR,ASM,TOT||X
Gylfi Sigurðsson|is|ZM|70|0|TSG,TOT,EVE||X
Alfreð Finnbogason|is|ZM|70|0|RSO,FCA||X
Henrik Larsson|se|ZM|70|0|BAR,MUN||X
Fredrik Ljungberg|se|ZM|70|0|ARS,WHU||X
Markus Rosenberg|se|ZM|70|0|SVW||X
Victor Lindelöf|se|ZM|70|0|MUN,AVL||X
Dejan Kulusevski|se|ZM|70|0|JUV,TOT||X
John Arne Riise|no|ZM|70|0|ASM,LIV,ROM||X
Ole Gunnar Solskjær|no|ZM|70|0|MUN||X
John Carew|no|ZM|70|0|VAL,ROM,OL,AVL||X
Tore André Flo|no|ZM|70|0|CHE||X
Steffen Iversen|no|ZM|70|0|TOT||X
Jan Åge Fjørtoft|no|ZM|70|0|SGE||X
Ebbe Sand|dk|ZM|70|0|S04||X
Jon Dahl Tomasson|dk|ZM|70|0|NEW,ACM,VFB||X
Brian Laudrup|dk|ZM|70|0|FCB,FIO,ACM,CHE||X
Michael Laudrup|dk|ZM|70|0|LAZ,JUV,BAR,RMA||X
Thomas Gravesen|dk|ZM|70|0|HSV,EVE,RMA||X
Daniel Agger|dk|ZM|70|0|LIV||X
Simon Kjær|dk|ZM|70|0|WOB,ROM,LIL,SEV,ATA,ACM||X
Nicklas Bendtner|dk|ZM|70|0|ARS,SUN,JUV,WOB||X
Andreas Christensen|dk|ZM|70|0|CHE,BMG,BAR||X
Daniel Jensen|dk|ZM|70|0|SVW||X
Kasper Schmeichel|dk|ZM|70|0|LEI,MCI||X
Dennis Bergkamp|nl|ZM|70|0|INT,ARS||X
Marc Overmars|nl|ZM|70|0|ARS,BAR||X
Patrick Kluivert|nl|ZM|70|0|ACM,BAR,NEW,VAL,LIL||X
Phillip Cocu|nl|ZM|70|0|BAR||X
Frank de Boer|nl|ZM|70|0|BAR||X
Giovanni van Bronckhorst|nl|ZM|70|0|ARS,BAR||X
Jimmy Floyd Hasselbaink|nl|ZM|70|0|ATM,CHE||X
Boudewijn Zenden|nl|ZM|70|0|BAR,CHE,LIV,OM,SUN||X
Dirk Kuyt|nl|ZM|70|0|LIV||X
Ryan Babel|nl|ZM|70|0|LIV,TSG||X
Nigel de Jong|nl|ZM|70|0|HSV,MCI,ACM||X
Khalid Boulahrouz|nl|ZM|70|0|HSV,CHE,SEV,VFB||X
Joris Mathijsen|nl|ZM|70|0|HSV||X
Royston Drenthe|nl|ZM|70|0|RMA,EVE||X
Luuk de Jong|nl|ZM|70|0|BMG,NEW,SEV,BAR||X
Bas Dost|nl|ZM|70|0|WOB,SGE||X
Kevin Strootman|nl|ZM|70|0|ROM,OM||X
Daley Blind|nl|ZM|70|0|MUN,FCB||X
Davy Klaassen|nl|ZM|70|0|EVE,SVW,INT||X
Stefan de Vrij|nl|ZM|70|0|LAZ,INT||X
Nathan Aké|nl|ZM|70|0|CHE,MCI||X
Justin Kluivert|nl|ZM|70|0|ROM,RBL,VAL||X
Steven Bergwijn|nl|ZM|70|0|TOT||X
Joshua Zirkzee|nl|ZM|70|0|FCB,MUN||X
Cody Gakpo|nl|ZM|70|0|LIV||X
Micky van de Ven|nl|ZM|70|0|WOB,TOT||X
Marten de Roon|nl|ZM|70|0|ATA||X
Teun Koopmeiners|nl|ZM|70|0|ATA,JUV||X
Tijjani Reijnders|nl|ZM|70|0|ACM,MCI||X
Jordi Cruyff|nl|ZM|70|0|BAR,MUN||X
Daniel Van Buyten|be|ZM|70|0|OM,MCI,HSV,FCB||X
Jan Vertonghen|be|ZM|70|0|TOT||X
Toby Alderweireld|be|ZM|70|0|ATM,TOT||X
Mousa Dembélé|be|ZM|70|0|TOT||X
Marouane Fellaini|be|ZM|70|0|EVE,MUN||X
Dries Mertens|be|ZM|70|0|NAP||X
Divock Origi|be|ZM|70|0|LIL,LIV,WOB,ACM||X
Adnan Januzaj|be|ZM|70|0|MUN,BVB,SUN,RSO,SEV||X
Christian Benteke|be|ZM|70|0|AVL,LIV||X
Simon Mignolet|be|ZM|70|0|SUN,LIV||X
Yannick Carrasco|be|ZM|70|0|ASM,ATM||X
Leandro Trossard|be|ZM|70|0|ARS||X
Youri Tielemans|be|ZM|70|0|ASM,LEI,AVL||X
Charles De Ketelaere|be|ZM|70|0|ACM,ATA||X
Koen Casteels|be|ZM|70|0|TSG,SVW,WOB||X
Orel Mangala|be|ZM|70|0|VFB,OL,EVE||X
Dodi Lukébakio|be|ZM|70|0|BSC,WOB,SEV||X
Gary Lineker|gb-eng|ZM|70|0|LEI,EVE,BAR,TOT||X
Steve McManaman|gb-eng|ZM|70|0|LIV,RMA,MCI||X
Paul Gascoigne|gb-eng|ZM|70|0|NEW,TOT,LAZ,EVE||X
Joe Hart|gb-eng|ZM|70|0|MCI,WHU||X
Joe Cole|gb-eng|ZM|70|0|WHU,CHE,LIV,LIL,AVL||X
Glen Johnson|gb-eng|ZM|70|0|WHU,CHE,LIV||X
Peter Crouch|gb-eng|ZM|70|0|AVL,LIV,TOT||X
Jermain Defoe|gb-eng|ZM|70|0|WHU,TOT,SUN||X
Darren Bent|gb-eng|ZM|70|0|TOT,SUN,AVL||X
Daniel Sturridge|gb-eng|ZM|70|0|MCI,CHE,LIV||X
Danny Welbeck|gb-eng|ZM|70|0|MUN,SUN,ARS||X
Theo Walcott|gb-eng|ZM|70|0|ARS,EVE||X
Jack Wilshere|gb-eng|ZM|70|0|ARS,WHU||X
Gary Cahill|gb-eng|ZM|70|0|AVL,CHE||X
Gareth Barry|gb-eng|ZM|70|0|AVL,MCI,EVE||X
James Milner|gb-eng|ZM|70|0|NEW,AVL,MCI,LIV||X
Jordan Henderson|gb-eng|ZM|70|0|SUN,LIV,BRE||X
Sol Campbell|gb-eng|ZM|70|0|TOT,ARS,NEW||X
Andy Cole|gb-eng|ZM|70|0|NEW,MUN,MCI,SUN||X
Teddy Sheringham|gb-eng|ZM|70|0|TOT,MUN,WHU||X
Michael Carrick|gb-eng|ZM|70|0|WHU,TOT,MUN||X
Emile Heskey|gb-eng|ZM|70|0|LEI,LIV,AVL||X
Chris Smalling|gb-eng|ZM|70|0|MUN,ROM||X
Tammy Abraham|gb-eng|ZM|70|0|CHE,AVL,ROM,ACM||X
Fikayo Tomori|gb-eng|ZM|70|0|CHE,ACM||X
Kieran Trippier|gb-eng|ZM|70|0|TOT,ATM,NEW||X
Mason Mount|gb-eng|ZM|70|0|CHE,MUN||X
Ross Barkley|gb-eng|ZM|70|0|EVE,CHE,AVL||X
Ashley Young|gb-eng|ZM|70|0|AVL,MUN,INT,EVE||X
Jack Grealish|gb-eng|ZM|70|0|AVL,MCI,EVE||X
Harry Maguire|gb-eng|ZM|70|0|LEI,MUN||X
John Stones|gb-eng|ZM|70|0|EVE,MCI||X
Conor Gallagher|gb-eng|ZM|70|0|CHE,ATM,TOT||X
Andros Townsend|gb-eng|ZM|70|0|TOT,NEW,EVE||X
Kalvin Phillips|gb-eng|ZM|70|0|MCI,WHU||X
Reece Oxford|gb-eng|ZM|70|0|WHU,BMG,FCA||X
Ainsley Maitland-Niles|gb-eng|ZM|70|0|ARS,ROM,OL||X
Mason Greenwood|gb-eng|ZM|70|0|MUN,OM||X
Luke Shaw|gb-eng|ZM|70|0|MUN||X
Aaron Ramsey|gb-wls|ZM|70|0|ARS,JUV||X
Craig Bellamy|gb-wls|ZM|70|0|NEW,LIV,WHU,MCI||X
Ian Rush|gb-wls|ZM|70|0|LIV,JUV,NEW||X
Mark Hughes|gb-wls|ZM|70|0|MUN,BAR,FCB,CHE,EVE||X
Robbie Keane|ie|ZM|70|0|INT,TOT,LIV,WHU,AVL||X
Damien Duff|ie|ZM|70|0|CHE,NEW||X
Shay Given|ie|ZM|70|0|NEW,MCI,AVL||X
Roy Keane|ie|ZM|70|0|MUN||X
Álvaro Arbeloa|es|ZM|70|0|LIV,RMA,WHU||X
Míchel Salgado|es|ZM|70|0|RMA||X
Fernando Hierro|es|ZM|70|0|RMA||X
Luis Enrique|es|ZM|70|0|RMA,BAR||X
Fernando Morientes|es|ZM|70|0|RMA,ASM,LIV,VAL,OM||X
Iván Helguera|es|ZM|70|0|ROM,ESP,RMA,VAL||X
Santiago Cañizares|es|ZM|70|0|RMA,VAL||X
Joaquín|es|ZM|70|0|VAL,FIO||X
José Antonio Reyes|es|ZM|70|0|SEV,ARS,RMA,ATM||X
Jesús Navas|es|ZM|70|0|SEV,MCI||X
Roberto Soldado|es|ZM|70|0|RMA,VAL,TOT||X
Álvaro Negredo|es|ZM|70|0|SEV,MCI,VAL||X
Fernando Llorente|es|ZM|70|0|ATH,JUV,SEV,TOT,NAP||X
Pepe Reina|es|ZM|70|0|BAR,LIV,NAP,FCB,ACM,AVL,LAZ||X
Víctor Valdés|es|ZM|70|0|BAR,MUN||X
Raúl Albiol|es|ZM|70|0|VAL,RMA,NAP||X
Pedro|es|ZM|70|0|BAR,CHE,ROM,LAZ||X
Alberto Moreno|es|ZM|70|0|SEV,LIV||X
Iago Aspas|es|ZM|70|0|LIV,SEV||X
Ander Herrera|es|ZM|70|0|ATH,MUN,PSG||X
Bojan Krkić|es|ZM|70|0|BAR,ROM,ACM,M05||X
Gerard Deulofeu|es|ZM|70|0|BAR,EVE,SEV,ACM||X
Santi Cazorla|es|ZM|70|0|ARS||X
Nacho Monreal|es|ZM|70|0|ARS,RSO||X
Héctor Bellerín|es|ZM|70|0|ARS,BAR||X
Denis Suárez|es|ZM|70|0|MCI,BAR,SEV,ARS||X
Suso|es|ZM|70|0|LIV,ACM,SEV||X
Saúl Ñíguez|es|ZM|70|0|ATM,CHE,SEV||X
Koke|es|ZM|70|0|ATM||X
Marcos Llorente|es|ZM|70|0|RMA,ATM||X
Lucas Vázquez|es|ZM|70|0|RMA,ESP,LEV||X
Fabián Ruiz|es|ZM|70|0|NAP,PSG||X
Pablo Sarabia|es|ZM|70|0|RMA,SEV,PSG||X
Paco Alcácer|es|ZM|70|0|VAL,BAR,BVB||X
Marc Bartra|es|ZM|70|0|BAR,BVB||X
Juan Bernat|es|ZM|70|0|VAL,FCB,PSG||X
Mikel Merino|es|ZM|70|0|BVB,NEW,RSO,ARS||X
Kepa Arrizabalaga|es|ZM|70|0|ATH,CHE,RMA,ARS||X
Mikel Oyarzabal|es|ZM|70|0|RSO||X
Mikel Arteta|es|ZM|70|0|PSG,RSO,EVE,ARS||X
José María Gutiérrez|es|ZM|70|0|RMA|Guti|X
Diego Tristán|es|ZM|70|0|WHU||X
Iker Muniain|es|ZM|70|0|ATH||X
Ansu Fati|es|ZM|70|0|BAR,ASM||X
Gavi|es|ZM|70|0|BAR||X
Sergi Roberto|es|ZM|70|0|BAR||X
Jordi Alba|es|ZM|70|0|VAL,BAR||X
Borja Mayoral|es|ZM|70|0|RMA,WOB,ROM||X
Joselu|es|ZM|70|0|TSG,SGE,H96,NEW,ESP,RMA||X
Jesé|es|ZM|70|0|RMA,PSG||X
Brahim Díaz|ma|ZM|70|0|MCI,RMA,ACM||X
Rui Costa|pt|ZM|70|0|FIO,ACM||X
Paulo Sousa|pt|ZM|70|0|JUV,BVB,INT,ESP||X
Nuno Gomes|pt|ZM|70|0|FIO||X
Paulo Futre|pt|ZM|70|0|ATM,OM,ACM,WHU||X
Vítor Baía|pt|ZM|70|0|BAR||X
Fernando Couto|pt|ZM|70|0|BAR,LAZ||X
Ricardo Carvalho|pt|ZM|70|0|CHE,RMA,ASM||X
Paulo Ferreira|pt|ZM|70|0|CHE||X
Simão Sabrosa|pt|ZM|70|0|BAR,ATM,ESP||X
Maniche|pt|ZM|70|0|CHE,ATM,INT,KOE||X
Costinha|pt|ZM|70|0|ASM,ATM,ATA||X
Hugo Almeida|pt|ZM|70|0|SVW||X
Fábio Coentrão|pt|ZM|70|0|RMA,ASM||X
Nani|pt|ZM|70|0|MUN,VAL,LAZ||X
João Moutinho|pt|ZM|70|0|ASM||X
André Gomes|pt|ZM|70|0|VAL,BAR,EVE,LIL||X
Bruno Alves|pt|ZM|70|0|ROM||X
Diogo Jota|pt|ZM|70|0|ATM,LIV||X
Nélson Semedo|pt|ZM|70|0|BAR||X
André Silva|pt|ZM|70|0|ACM,SEV,SGE,RBL,SVW||X
João Palhinha|pt|ZM|70|0|FCB,TOT||X
Diogo Dalot|pt|ZM|70|0|MUN,ACM||X
José Bosingwa|pt|ZM|70|0|CHE||X
Sinan Kurt|de|ZM|70|0|BMG,FCB,BSC||X
Marko Rehmer|de|ZM|70|0|BSC,SGE||X
Christian Ziege|de|ZM|70|0|FCB,ACM,LIV,TOT,BMG||X
Jörg Heinrich|de|ZM|70|0|SCF,BVB,FIO,KOE||X
Dietmar Hamann|de|ZM|70|0|FCB,NEW,LIV,MCI||X
Markus Babbel|de|ZM|70|0|HSV,FCB,LIV,VFB||X
Robert Huth|de|ZM|70|0|CHE,LEI||X
Moritz Volz|de|ZM|70|0|ARS||X
Thomas Hitzlsperger|de|ZM|70|0|AVL,VFB,LAZ,WHU,WOB,EVE||X
Maurizio Gaudino|de|ZM|70|0|VFB,SGE,MCI||X
Uwe Rösler|de|ZM|70|0|MCI||X
Fredi Bobic|de|ZM|70|0|VFB,BVB,BSC||X
Fabian Ernst|de|ZM|70|0|H96,HSV,SVW,S04||X
Tim Borowski|de|ZM|70|0|SVW,FCB||X
Andreas Görlitz|de|ZM|70|0|FCB,KSC||X
Andreas Ottl|de|ZM|70|0|FCB,BSC,FCA,FCN||X
Jan Schlaudraff|de|ZM|70|0|BMG,FCB,H96||X
Hans-Jörg Butt|de|ZM|70|0|HSV,LEV,FCB||X
Mike Hanke|de|ZM|70|0|S04,WOB,H96,BMG,SCF||X
Christian Wörns|de|ZM|70|0|LEV,PSG,BVB||X
Jens Nowotny|de|ZM|70|0|KSC,LEV||X
Carsten Ramelow|de|ZM|70|0|BSC,LEV||X
Christoph Metzelder|de|ZM|70|0|BVB,RMA,S04||X
Robert Enke|de|ZM|70|0|BMG,BAR,H96||X
Timo Hildebrand|de|ZM|70|0|VFB,VAL,TSG,S04,SGE||X
Roman Weidenfeller|de|ZM|70|0|FCK,BVB||X
Christoph Kramer|de|ZM|70|0|BOC,LEV,BMG||X
Ron-Robert Zieler|de|ZM|70|0|MUN,H96,LEI,VFB,KOE||X
Erik Durm|de|ZM|70|0|BVB,SGE,FCK||X
Marcel Schmelzer|de|ZM|70|0|BVB||X
Sebastian Kehl|de|ZM|70|0|H96,SCF,BVB||X
Sven Bender|de|ZM|70|0|M60,BVB,LEV||X
Lars Bender|de|ZM|70|0|M60,LEV||X
Lars Ricken|de|ZM|70|0|BVB||X
Florian Neuhaus|de|ZM|70|0|M60,BMG||X
Holger Badstuber|de|ZM|70|0|FCB,S04,VFB||X
Diego Contento|de|ZM|70|0|FCB||X
Sebastian Rudy|de|ZM|70|0|VFB,TSG,FCB,S04||X
Sebastian Rode|de|ZM|70|0|SGE,FCB,BVB||X
Sidney Sam|de|ZM|70|0|HSV,FCK,LEV,S04,DAR,BOC||X
Simon Rolfes|de|ZM|70|0|LEV||X
Roberto Hilbert|de|ZM|70|0|VFB,LEV||X
Gonzalo Castro|de|ZM|70|0|LEV,BVB,VFB,DSC||X
Julian Weigl|de|ZM|70|0|M60,BVB,BMG||X
Jannik Vestergaard|dk|ZM|70|0|TSG,SVW,BMG,LEI||X
Andreas Beck|de|ZM|70|0|VFB,TSG||X
Serdar Tasci|de|ZM|70|0|VFB,FCB||X
Christian Träsch|de|ZM|70|0|VFB,WOB||X
Ashkan Dejagah|ir|ZM|70|0|BSC,WOB||X
Patrick Helmes|de|ZM|70|0|KOE,LEV,WOB||X
Hanno Balitsch|de|ZM|70|0|KOE,LEV,M05,H96,FCN||X
Max Meyer|de|ZM|70|0|S04,KOE||X
Leon Bailey|jm|ZM|70|0|LEV,AVL,ROM||X
Amin Younes|de|ZM|70|0|BMG,NAP,SGE,S04||X
Mitchell Weiser|de|ZM|70|0|KOE,FCB,BSC,LEV,SVW||X
Pierre-Michel Lasogga|de|ZM|70|0|BSC,HSV||X
Alexander Baumjohann|de|ZM|70|0|S04,BMG,FCB,FCK,BSC||X
Dennis Diekmeier|de|ZM|70|0|FCN,HSV||X
Kerem Demirbay|de|ZM|70|0|HSV,TSG,LEV||X
Levin Öztunalı|de|ZM|70|0|HSV,LEV,SVW,M05,FCU||X
Luca Waldschmidt|de|ZM|70|0|SGE,HSV,SCF,WOB,KOE||X
Marius Wolf|de|ZM|70|0|M60,H96,SGE,BVB,FCA||X
Danny da Costa|de|ZM|70|0|LEV,SGE,M05||X
Mark Uth|de|ZM|70|0|KOE,TSG,S04||X
Anthony Modeste|fr|ZM|70|0|TSG,KOE,BVB||X
Jan Kirchhoff|de|ZM|70|0|M05,FCB,S04,SUN||X
Philipp Max|de|ZM|70|0|S04,KSC,FCA,SGE||X
Benjamin Hübner|de|ZM|70|0|TSG||X
Alassane Pléa|fr|ZM|70|0|OL,BMG||X
Ibrahima Traoré|gn|ZM|70|0|BSC,FCA,VFB,BMG||X
Raffael|br|ZM|70|0|BSC,S04,BMG||X
Juan Arango|ve|ZM|70|0|BMG||X
Salomón Rondón|ve|ZM|70|0|NEW,EVE||X
Oscar Wendt|se|ZM|70|0|BMG||X
Oleksandr Sintschenko|ua|ZM|70|0|MCI,ARS||X
Mychajlo Mudryk|ua|ZM|70|0|CHE||X
Andrij Jarmolenko|ua|ZM|70|0|BVB,WHU||X
Andrij Woronin|ua|ZM|70|0|BMG,M05,KOE,LEV,LIV,BSC||X
Anatolij Tymoschtschuk|ua|ZM|70|0|FCB||X
Henrikh Mkhitaryan|am|ZM|70|0|BVB,MUN,ARS,ROM,INT||X
Aliaksandr Hleb|by|ZM|70|0|VFB,ARS,BAR,WOB||X
Sokratis|gr|ZM|70|0|ACM,SVW,BVB,ARS||X
Kostas Manolas|gr|ZM|70|0|ROM,NAP||X
Theofanis Gekas|gr|ZM|70|0|BOC,LEV,BSC,SGE||X
Angelos Charisteas|gr|ZM|70|0|SVW,FCN,LEV,S04||X
Kyriakos Papadopoulos|gr|ZM|70|0|S04,LEV,RBL,HSV||X
Vedad Ibišević|ba|ZM|70|0|TSG,VFB,BSC,S04||X
Miralem Pjanić|ba|ZM|70|0|OL,ROM,JUV,BAR||X
Asmir Begović|ba|ZM|70|0|CHE,EVE||X
Sead Kolašinac|ba|ZM|70|0|S04,ARS,OM,ATA||X
Hasan Salihamidžić|ba|ZM|70|0|HSV,FCB,JUV,WOB||X
Zvjezdan Misimović|ba|ZM|70|0|FCB,BOC,FCN,WOB||X
Sergej Barbarez|ba|ZM|70|0|FCU,BVB,HSV,LEV||X
Robert Kovač|hr|ZM|70|0|FCN,LEV,FCB,JUV,BVB||X
Niko Kovač|hr|ZM|70|0|BSC,LEV,HSV,FCB||X
Dado Pršo|hr|ZM|70|0|ASM||X
Zvonimir Boban|hr|ZM|70|0|ACM||X
Robert Prosinečki|hr|ZM|70|0|RMA,BAR,SEV||X
Alen Bokšić|hr|ZM|70|0|OM,LAZ,JUV||X
Marcelo Brozović|hr|ZM|70|0|INT||X
Mladen Petrić|hr|ZM|70|0|BVB,HSV||X
Ante Rebić|hr|ZM|70|0|FIO,RBL,SGE,ACM||X
Nikola Kalinić|hr|ZM|70|0|FIO,ACM,ATM,ROM||X
Danijel Pranjić|hr|ZM|70|0|FCB||X
Danijel Šubašić|hr|ZM|70|0|ASM||X
Tin Jedvaj|hr|ZM|70|0|ROM,LEV,FCA||X
Šime Vrsaljko|hr|ZM|70|0|ATM,INT||X
Alen Halilović|hr|ZM|70|0|BAR,HSV,ACM||X
Branislav Ivanović|rs|ZM|70|0|CHE||X
Aleksandar Kolarov|rs|ZM|70|0|LAZ,MCI,ROM,INT||X
Nemanja Matić|rs|ZM|70|0|CHE,MUN,ROM,OL||X
Mateja Kežman|rs|ZM|70|0|CHE,ATM,PSG||X
Aleksandar Dragović|at|ZM|70|0|LEV,LEI||X
Adam Ljajić|rs|ZM|70|0|FIO,ROM,INT||X
Stevan Jovetić|me|ZM|70|0|FIO,MCI,INT,SEV,ASM,BSC||X
Mirko Vučinić|me|ZM|70|0|ROM,JUV||X
Predrag Mijatović|me|ZM|70|0|VAL,RMA,FIO||X
Goran Pandev|mk|ZM|70|0|LAZ,INT,NAP||X
Samir Handanović|si|ZM|70|0|LAZ,INT||X
Josip Iličić|si|ZM|70|0|FIO,ATA||X
Marek Hamšík|sk|ZM|70|0|NAP||X
Milan Škriniar|sk|ZM|70|0|INT,PSG||X
Stanislav Lobotka|sk|ZM|70|0|NAP||X
Peter Pekarík|sk|ZM|70|0|WOB,BSC||X
Marek Mintál|sk|ZM|70|0|FCN||X
Milan Baroš|cz|ZM|70|0|LIV,AVL,OL||X
Vladimír Šmicer|cz|ZM|70|0|LIV||X
Patrik Berger|cz|ZM|70|0|BVB,LIV,AVL||X
Karel Poborský|cz|ZM|70|0|MUN,LAZ||X
Tomáš Souček|cz|ZM|70|0|WHU||X
Tomáš Ujfaluši|cz|ZM|70|0|HSV,FIO,ATM||X
Marek Jankulovski|cz|ZM|70|0|NAP,ACM||X
David Jarolím|cz|ZM|70|0|FCB,FCN,HSV||X
Krzysztof Piątek|pl|ZM|70|0|ACM,BSC,FIO||X
Ebi Smolarek|pl|ZM|70|0|BVB||X
Łukasz Fabiański|pl|ZM|70|0|ARS,WHU||X
Jerzy Dudek|pl|ZM|70|0|LIV,RMA||X
Jan Bednarek|pl|ZM|70|0|AVL||X
Piotr Zieliński|pl|ZM|70|0|NAP,INT||X
Matty Cash|pl|ZM|70|0|AVL||X
Jacek Krzynówek|pl|ZM|70|0|FCN,LEV,WOB,H96||X
Ádám Szalai|hu|ZM|70|0|M05,S04,TSG,H96||X
Roland Sallai|hu|ZM|70|0|SCF||X
Milos Kerkez|hu|ZM|70|0|LIV||X
Pál Dárdai|hu|ZM|70|0|BSC||X
Emre Belözoğlu|tr|ZM|70|0|INT,NEW,ATM||X
Nihat Kahveci|tr|ZM|70|0|RSO||X
Rüştü Reçber|tr|ZM|70|0|BAR||X
Hakan Şükür|tr|ZM|70|0|INT||X
Arda Turan|tr|ZM|70|0|ATM,BAR||X
Halil Altıntop|tr|ZM|70|0|FCK,S04,SGE,FCA||X
Yıldıray Baştürk|tr|ZM|70|0|BOC,LEV,BSC,VFB||X
Cenk Tosun|tr|ZM|70|0|EVE,S04||X
Çağlar Söyüncü|tr|ZM|70|0|SCF,LEI,ATM||X
Merih Demiral|tr|ZM|70|0|JUV,ATA||X
Cengiz Ünder|tr|ZM|70|0|ROM,LEI,OM||X
Burak Yılmaz|tr|ZM|70|0|LIL||X
Zeki Çelik|tr|ZM|70|0|LIL,ROM||X
Yusuf Yazıcı|tr|ZM|70|0|LIL||X
Tayfun Korkut|tr|ZM|70|0|RSO,ESP||X
Ümit Davala|tr|ZM|70|0|ACM,SVW||X
Ozan Kabak|tr|ZM|70|0|VFB,S04,LIV,TSG||X
Michael Essien|gh|ZM|70|0|OL,CHE,RMA,ACM||X
Sulley Muntari|gh|ZM|70|0|INT,SUN,ACM||X
Abédi Pelé|gh|ZM|70|0|OM,LIL,OL,M60||X
Samuel Kuffour|gh|ZM|70|0|FCB,ROM||X
Asamoah Gyan|gh|ZM|70|0|SUN||X
Thomas Partey|gh|ZM|70|0|ATM,ARS||X
Kwadwo Asamoah|gh|ZM|70|0|JUV,INT||X
Otto Addo|gh|ZM|70|0|H96,BVB,M05,HSV||X
Hans Sarpei|gh|ZM|70|0|WOB,LEV,S04||X
Mohammed Kudus|gh|ZM|70|0|WHU,TOT||X
Emmanuel Adebayor|tg|ZM|70|0|ASM,ARS,MCI,RMA,TOT||X
Nwankwo Kanu|ng|ZM|70|0|INT,ARS||X
John Obi Mikel|ng|ZM|70|0|CHE||X
Obafemi Martins|ng|ZM|70|0|INT,NEW,WOB||X
Victor Moses|ng|ZM|70|0|CHE,LIV,WHU,INT||X
Ahmed Musa|ng|ZM|70|0|LEI||X
Kelechi Iheanacho|ng|ZM|70|0|MCI,LEI,SEV||X
Alex Iwobi|ng|ZM|70|0|ARS,EVE||X
Wilfred Ndidi|ng|ZM|70|0|LEI||X
Ademola Lookman|ng|ZM|70|0|EVE,RBL,LEI,ATA||X
Victor Boniface|ng|ZM|70|0|LEV,SVW||X
Sunday Oliseh|ng|ZM|70|0|KOE,JUV,BVB,BOC||X
Rigobert Song|cm|ZM|70|0|LIV,WHU,KOE||X
Joël Matip|cm|ZM|70|0|S04,LIV||X
Eric Maxim Choupo-Moting|cm|ZM|70|0|HSV,FCN,M05,S04,PSG,FCB||X
Alex Song|cm|ZM|70|0|ARS,BAR,WHU||X
André Onana|cm|ZM|70|0|INT,MUN||X
Karl Toko Ekambi|cm|ZM|70|0|OL||X
Geremi|cm|ZM|70|0|RMA,CHE,NEW||X
Kalidou Koulibaly|sn|ZM|70|0|NAP,CHE||X
Édouard Mendy|sn|ZM|70|0|CHE||X
Papiss Demba Cissé|sn|ZM|70|0|SCF,NEW||X
Demba Ba|sn|ZM|70|0|TSG,WHU,NEW,CHE||X
Idrissa Gueye|sn|ZM|70|0|LIL,AVL,EVE,PSG||X
Keita Baldé|sn|ZM|70|0|LAZ,ASM,INT||X
Salif Sané|sn|ZM|70|0|H96,S04||X
Abdou Diallo|sn|ZM|70|0|ASM,M05,BVB,PSG,RBL||X
Seydou Keita|ml|ZM|70|0|SEV,BAR,ROM||X
Frédéric Kanouté|ml|ZM|70|0|OL,WHU,TOT,SEV||X
Amadou Haidara|ml|ZM|70|0|RBL||X
Yves Bissouma|ml|ZM|70|0|LIL,TOT||X
Mahamadou Diarra|ml|ZM|70|0|OL,RMA,ASM||X
Islam Slimani|dz|ZM|70|0|LEI,NEW,ASM,OL||X
Ismaël Bennacer|dz|ZM|70|0|ACM,OM||X
Sofiane Feghouli|dz|ZM|70|0|VAL,WHU||X
Ramy Bensebaini|dz|ZM|70|0|BMG,BVB||X
Faouzi Ghoulam|dz|ZM|70|0|NAP||X
Marouane Chamakh|ma|ZM|70|0|ARS,WHU||X
Youssef En-Nesyri|ma|ZM|70|0|SEV||X
Yassine Bounou|ma|ZM|70|0|ATM,SEV|Bono|X
Sofyan Amrabat|ma|ZM|70|0|FIO,MUN||X
Nordin Amrabat|ma|ZM|70|0|LEI||X
Amine Harit|ma|ZM|70|0|S04,OM||X
Mohamed Elneny|eg|ZM|70|0|ARS||X
Mido|eg|ZM|70|0|OM,ROM,TOT||X
Omar Marmoush|eg|ZM|70|0|WOB,STP,VFB,SGE,MCI||X
Mohamed Zidan|eg|ZM|70|0|SVW,M05,HSV,BVB||X
Patrick Herrmann|de|ZM|70|0|BMG,DAR||X
Landon Donovan|us|ZM|70|0|LEV,FCB,EVE||X
Clint Dempsey|us|ZM|70|0|TOT||X
Tim Howard|us|ZM|70|0|MUN,EVE||X
Brad Friedel|us|ZM|70|0|LIV,AVL,TOT||X
Kasey Keller|us|ZM|70|0|TOT,BMG||X
Jermaine Jones|us|ZM|70|0|SGE,LEV,S04||X
DaMarcus Beasley|us|ZM|70|0|MCI,H96||X
John Brooks|us|ZM|70|0|BSC,WOB,TSG||X
Timothy Chandler|us|ZM|70|0|FCN,SGE||X
Fabian Johnson|us|ZM|70|0|M60,WOB,TSG,BMG||X
Sergiño Dest|us|ZM|70|0|BAR,ACM||X
Yunus Musah|us|ZM|70|0|VAL,ACM,ATA||X
Brenden Aaronson|us|ZM|70|0|FCU||X
Jordan Pefok|us|ZM|70|0|FCU,BMG||X
Josh Sargent|us|ZM|70|0|SVW||X
Javier Hernández|mx|ZM|70|0|MUN,RMA,LEV,WHU,SEV|Chicharito|X
Rafael Márquez|mx|ZM|70|0|ASM,BAR||X
Carlos Vela|mx|ZM|70|0|ARS,RSO||X
Hirving Lozano|mx|ZM|70|0|NAP||X
Giovani dos Santos|mx|ZM|70|0|BAR,TOT||X
Andrés Guardado|mx|ZM|70|0|VAL,LEV||X
Marco Fabián|mx|ZM|70|0|SGE||X
Carlos Salcedo|mx|ZM|70|0|FIO,SGE||X
Raúl Jiménez|mx|ZM|70|0|ATM||X
Keisuke Honda|jp|ZM|70|0|ACM||X
Yuto Nagatomo|jp|ZM|70|0|INT,OM||X
Hidetoshi Nakata|jp|ZM|70|0|ROM,FIO||X
Takumi Minamino|jp|ZM|70|0|LIV,ASM||X
Wataru Endō|jp|ZM|70|0|VFB,LIV||X
Takefusa Kubo|jp|ZM|70|0|RSO||X
Shinji Okazaki|jp|ZM|70|0|VFB,M05,LEI||X
Maya Yoshida|jp|ZM|70|0|S04||X
Takehiro Tomiyasu|jp|ZM|70|0|ARS||X
Atsuto Uchida|jp|ZM|70|0|S04,FCU||X
Daichi Kamada|jp|ZM|70|0|SGE,LAZ||X
Hiroki Itō|jp|ZM|70|0|VFB,FCB||X
Hiroshi Kiyotake|jp|ZM|70|0|FCN,H96,SEV||X
Takashi Usami|jp|ZM|70|0|FCB,TSG,FCA||X
Koo Ja-cheol|kr|ZM|70|0|WOB,FCA,M05||X
Ji Dong-won|kr|ZM|70|0|SUN,FCA,BVB,DAR,M05||X
Hwang Hee-chan|kr|ZM|70|0|HSV,RBL||X
Lee Kang-in|kr|ZM|70|0|VAL,PSG||X
Ki Sung-yueng|kr|ZM|70|0|SUN,NEW||X
Harry Kewell|au|ZM|70|0|LIV||X
Mark Schwarzer|au|ZM|70|0|KSC,CHE,LEI||X
Mathew Leckie|au|ZM|70|0|BMG,BSC||X
Mathew Ryan|au|ZM|70|0|VAL,ARS,RSO,ROM||X
Tim Cahill|au|ZM|70|0|EVE||X
Mark Viduka|au|ZM|70|0|NEW||X
Luis García|es|ZM|70|0|ATM,BAR,LIV||X
Iván Campo|es|ZM|70|0|RMA,VAL||X
Djibril Cissé|fr|ZM|70|0|LIV,OM,SUN,LAZ||X
Gökhan Inler|ch|ZM|70|0|NAP,LEI||X
Valon Behrami|ch|ZM|70|0|LAZ,WHU,FIO,NAP,HSV||X
Tranquillo Barnetta|ch|ZM|70|0|LEV,H96,S04,SGE||X
Philippe Senderos|ch|ZM|70|0|ARS,ACM,EVE,AVL,VAL||X
Johan Djourou|ch|ZM|70|0|ARS,H96,HSV||X
Haris Seferović|ch|ZM|70|0|FIO,RSO,SGE||X
Admir Mehmedi|ch|ZM|70|0|SCF,LEV,WOB||X
Josip Drmić|ch|ZM|70|0|FCN,LEV,BMG,HSV||X
Ricardo Rodríguez|ch|ZM|70|0|WOB,ACM||X
Fabian Schär|ch|ZM|70|0|TSG,NEW||X
Denis Zakaria|ch|ZM|70|0|BMG,JUV,CHE,ASM||X
Roman Bürki|ch|ZM|70|0|SCF,BVB||X
Diego Benaglio|ch|ZM|70|0|WOB,ASM||X
Stéphane Chapuisat|ch|ZM|70|0|BVB||X
Ciriaco Sforza|ch|ZM|70|0|FCK,FCB,INT||X
Eren Derdiyok|ch|ZM|70|0|LEV,TSG||X
Ruben Vargas|ch|ZM|70|0|FCA,SEV||X
Remo Freuler|ch|ZM|70|0|ATA||X
Andreas Herzog|at|ZM|70|0|SVW,FCB||X
Emanuel Pogatetz|at|ZM|70|0|LEV,H96,WOB,WHU,FCN||X
Martin Harnik|at|ZM|70|0|SVW,VFB,H96,HSV||X
Zlatko Junuzović|at|ZM|70|0|SVW||X
Florian Kainz|at|ZM|70|0|SVW,KOE||X
Julian Baumgartlinger|at|ZM|70|0|M60,M05,LEV,FCA||X
Christian Fuchs|at|ZM|70|0|BOC,M05,S04,LEI||X
Florian Grillitsch|at|ZM|70|0|SVW,TSG||X
Stefan Posch|at|ZM|70|0|TSG,ROM,ATA,M05||X
Xaver Schlager|at|ZM|70|0|WOB,RBL||X
Guido Burgstaller|at|ZM|70|0|FCN,S04,STP||X
Michael Gregoritsch|at|ZM|70|0|TSG,STP,BOC,HSV,FCA,S04,SCF||X
Iván Córdoba|co|ZM|70|0|INT||X
Juan Cuadrado|co|ZM|70|0|FIO,CHE,JUV,INT,ATA||X
Mario Yepes|co|ZM|70|0|PSG,ACM||X
Jackson Martínez|co|ZM|70|0|ATM||X
Carlos Bacca|co|ZM|70|0|SEV,ACM||X
Duván Zapata|co|ZM|70|0|NAP,ATA||X
David Ospina|co|ZM|70|0|ARS,NAP||X
Davinson Sánchez|co|ZM|70|0|TOT||X
Jhon Córdoba|co|ZM|70|0|M05,KOE,BSC||X
Jefferson Farfán|pe|ZM|70|0|S04||X
Paolo Guerrero|pe|ZM|70|0|FCB,HSV||X
Álvaro Recoba|uy|ZM|70|0|INT||X
Gustavo Poyet|uy|ZM|70|0|CHE,TOT||X
Fernando Muslera|uy|ZM|70|0|LAZ||X
Lucas Torreira|uy|ZM|70|0|ARS,ATM,FIO||X
Rodrigo Bentancur|uy|ZM|70|0|JUV,TOT||X
Matías Vecino|uy|ZM|70|0|FIO,INT,LAZ||X
José María Giménez|uy|ZM|70|0|ATM||X
Darwin Núñez|uy|ZM|70|0|LIV||X
Manuel Ugarte|uy|ZM|70|0|PSG,MUN||X
Enner Valencia|ec|ZM|70|0|WHU,EVE||X
Antonio Valencia|ec|ZM|70|0|MUN||X
Piero Hincapié|ec|ZM|70|0|LEV,ARS||X
Dmytro Tschyhrynskyj|ua|ZM|70|0|BAR||X
Andrej Arschawin|ru|ZM|70|0|ARS||X
Roman Pawljutschenko|ru|ZM|70|0|TOT||X
Aleksandr Golowin|ru|ZM|70|0|ASM||X
Ruben Loftus-Cheek|gb-eng|ZM|70|0|CHE,ACM||X
Malik Tillman|us|ZM|70|0|FCB,LEV||X
Jarell Quansah|gb-eng|ZM|70|0|LIV,LEV||X
Moussa Niakhaté|sn|ZM|70|0|M05,OL||X
Manu Koné|fr|ZM|70|0|BMG,ROM||X
Evan Ndicka|ci|ZM|70|0|SGE,ROM||X
Daniel Caligiuri|de|ZM|70|0|SCF,WOB,S04,FCA||X
Nicolas Höfler|de|ZM|70|0|SCF||X
Nils Petersen|de|ZM|70|0|FCB,SVW,SCF||X
Breno|br|ZM|70|0|FCB,FCN||X
Valérien Ismaël|fr|ZM|70|0|SVW,FCB,H96||X
Johan Micoud|fr|ZM|70|0|SVW||X
Marco Reich|de|ZM|70|0|FCK,KOE,SVW||X
Mladen Krstajić|rs|ZM|70|0|SVW,S04||X
Ümit Özat|tr|ZM|70|0|KOE||X
Miroslav Karhan|sk|ZM|70|0|WOB,M05||X
Diego Klimowicz|ar|ZM|70|0|WOB,BVB,BOC||X
Bernardo Romeo|ar|ZM|70|0|HSV||X
Andrés D'Alessandro|ar|ZM|70|0|WOB||X
Stefan Schnoor|de|ZM|70|0|HSV,WOB||X
Tomáš Galásek|cz|ZM|70|0|FCN,BMG||X
Alexander Madlung|de|ZM|70|0|BSC,WOB,SGE||X
Levan Kobiashvili|ge|ZM|70|0|SCF,S04,BSC||X
Kakha Kaladze|ge|ZM|70|0|ACM||X
Giorgi Mamardashvili|ge|ZM|70|0|VAL,LIV||X
Alexander Iaschwili|ge|ZM|70|0|SCF||X
Vahid Hashemian|ir|ZM|70|0|HSV,BOC,FCB,H96||X
Ali Daei|ir|ZM|70|0|DSC,FCB,BSC||X
Mehdi Mahdavikia|ir|ZM|70|0|BOC,HSV,SGE||X
Ali Karimi|ir|ZM|70|0|FCB,S04||X
Sardar Azmoun|ir|ZM|70|0|LEV,ROM||X
Mehdi Taremi|ir|ZM|70|0|INT||X
Mathys Tel|fr|LA/ST|80|30|FCB,TOT|Tel|
Danilo Pereira|pt|ZDM/IV|79|3|PSG||
Neven Subotić|rs|IV|70|0|M05,FCU,KOE,BVB||X
Jens Jeremies|de|ZDM|70|0|M60,FCB||X
Arne Friedrich|de|IV|70|0|DSC,WOB,BSC||X
David Odonkor|de|RM|70|0|BVB||X
Simon Terodde|de|ST|70|0|KOE,FCU,BOC,VFB,HSV,S04||X
Darijo Srna|hr|RV|70|0|||X
Vedran Ćorluka|hr|IV|70|0|MCI,LEV,TOT||X
Niko Kranjčar|hr|OM|70|0|TOT||X
Danijel Subašić|hr|TW|70|0|ASM||X
Luís Fabiano|br|ST|70|0|SEV|Fabiano|X
Felipe Melo|br|ZDM|70|0|FIO,INT,JUV|Melo|X
Cláudio Taffarel|br|TW|70|0|||X
Roque Júnior|br|IV|70|0|ACM,LEV|Roque Junior|X
John Heitinga|nl|IV|70|0|ATM,EVE||X
Maarten Stekelenburg|nl|TW|70|0|ROM,EVE||X
Ron Vlaar|nl|IV|70|0|AVL||X
Danny Blind|nl|IV|70|0||Blind|X
Michael Reiziger|nl|RV|70|0|ACM,BAR||X
Laurent Koscielny|fr|IV|70|0|ARS||X
Mathieu Valbuena|fr|OM|70|0|OM,OL||X
Steve Mandanda|fr|TW|70|0|OM||X
Bacary Sagna|fr|RV|70|0|MCI,ARS||X
Sidney Govou|fr|RA|70|0|OL||X
Fabien Barthez|fr|TW|70|0|ASM,MUN,OM||X
Grégory Coupet|fr|TW|70|0|ATM,PSG,OL|Gregory Coupet|X
Ludovic Giuly|fr|RA|70|0|OL,ASM,ROM,PSG,BAR||X
Sylvain Wiltord|fr|RA|70|0|OL,ARS||X
Phil Jagielka|gb-eng|IV|70|0|EVE||X
Shaun Wright-Phillips|gb-eng|RM|70|0|MCI,CHE|Wright-Phillips|X
David Seaman|gb-eng|TW|70|0|MCI,ARS||X
Gary Neville|gb-eng|RV|70|0|MUN|Neville|X
Raul Meireles|pt|ZM|70|0|LIV,CHE|Meireles|X
Tiago Mendes|pt|ZM|70|0|CHE,OL,JUV,ATM|Tiago|X
Diego Lugano|uy|IV|70|0|||X
Sebastián Abreu|uy|ST|70|0|RSO|Abreu|X
Kim Källström|se|ZM|70|0|ARS,OL|Kallstrom|X
Olof Mellberg|se|IV|70|0|JUV,AVL||X
Martin Škrtel|sk|IV|70|0|LIV||X
Georgios Samaras|gr|ST|70|0|MCI||X
Simone Perrotta|it|ZM|70|0|ROM||X
Riccardo Montolivo|it|ZM|70|0|ATA,FIO,ACM||X
Selçuk İnan|tr|ZM|70|0||Selcuk Inan|X
Marcos Senna|es|ZDM|70|0|||X
Joan Capdevila|es|LV|70|0|ATM,ESP||X
Carlos Marchena|es|IV|70|0|SEV,VAL||X
Aritz Aduriz|es|ST|70|0|ATH,VAL||X
Lucas Biglia|ar|ZDM|70|0|LAZ,ACM||X
Roberto Abbondanzieri|ar|TW|70|0|||X
Roberto Ayala|ar|IV|70|0|NAP,ACM,VAL||X
Juan Pablo Sorín|ar|LV|70|0|JUV,LAZ,BAR,PSG,HSV|Sorin|X
Michel Preud'homme|be|TW|70|0||Preudhomme|X
Jean-Marie Pfaff|be|TW|70|0|FCB||X
Bryan Ruiz|cr|OM|70|0|||X`.trim();
// Liga je Verein, für die Chemie
const LIGA={};for(const [l,c] of [['de','FCB,BVB,LEV,RBL,SGE,S04,BMG,SVW,HSV,VFB,WOB,TSG,SCF,KOE,BSC,M05,FCA,FCU,BOC,STP'],['es','RMA,BAR,ATM,SEV,VAL,RSO,ATH,ESP'],['en','MCI,MUN,LIV,CHE,ARS,TOT,NEW,AVL,EVE,LEI,WHU,BRE,SUN'],['it','JUV,INT,ACM,NAP,ROM,LAZ,FIO,ATA'],['fr','PSG,OM,OL,ASM,LIL']])for(const x of c.split(','))LIGA[x]=l;
const CLUB={FCB:'FC Bayern',BVB:'Dortmund',LEV:'Leverkusen',RBL:'RB Leipzig',SGE:'Frankfurt',S04:'Schalke',BMG:"M'gladbach",SVW:'Werder Bremen',HSV:'HSV',VFB:'Stuttgart',WOB:'Wolfsburg',TSG:'Hoffenheim',SCF:'Freiburg',KOE:'1. FC Köln',BSC:'Hertha BSC',M05:'Mainz 05',FCA:'Augsburg',FCU:'Union Berlin',RMA:'Real Madrid',BAR:'FC Barcelona',ATM:'Atlético Madrid',SEV:'FC Sevilla',VAL:'FC Valencia',RSO:'Real Sociedad',ATH:'Athletic Bilbao',ESP:'Espanyol',MCI:'Manchester City',MUN:'Manchester United',LIV:'FC Liverpool',CHE:'FC Chelsea',ARS:'FC Arsenal',TOT:'Tottenham',NEW:'Newcastle',AVL:'Aston Villa',EVE:'FC Everton',LEI:'Leicester',WHU:'West Ham',BRE:'Brentford',SUN:'Sunderland',JUV:'Juventus',INT:'Inter Mailand',ACM:'AC Mailand',NAP:'SSC Neapel',ROM:'AS Rom',LAZ:'Lazio Rom',FIO:'Florenz',ATA:'Atalanta',PSG:'Paris SG',OM:'Marseille',OL:'Lyon',ASM:'Monaco',LIL:'Lille',BOC:'Bochum',STP:'St. Pauli',KSV:'Holstein Kiel',DSC:'Bielefeld',FCH:'Heidenheim',KSC:'Karlsruhe',FCK:'Kaiserslautern',DRE:'Dresden',GRF:'Fürth',DAR:'Darmstadt',H96:'Hannover 96',FCN:'Nürnberg',M60:'1860 München',SCP:'Paderborn'};
// Vereinsfarben für die Wappen-Plaketten [Grund, Schrift]
const CC={FCB:['#d5102d','#fff'],BVB:['#fde100','#111'],LEV:['#e32221','#111'],RBL:['#f3f3f3','#d4002a'],SGE:['#111','#e1000f'],S04:['#004d9d','#fff'],BMG:['#fff','#111'],SVW:['#1d9053','#fff'],HSV:['#0a3f86','#fff'],VFB:['#fff','#e32219'],WOB:['#65b32e','#fff'],TSG:['#1961b5','#fff'],SCF:['#c8102e','#fff'],KOE:['#ed1c24','#fff'],BSC:['#005ca9','#fff'],M05:['#c3141e','#fff'],FCA:['#ba3733','#fff'],FCU:['#eb1923','#fde100'],RMA:['#fff','#3b3a78'],BAR:['#a50044','#ffcb00'],ATM:['#cb3524','#fff'],SEV:['#fff','#d81920'],VAL:['#fff','#ee7b10'],RSO:['#0067b1','#fff'],ATH:['#ee2523','#fff'],ESP:['#007fc8','#fff'],MCI:['#6cabdd','#102a43'],MUN:['#da291c','#fbe122'],LIV:['#c8102e','#fff'],CHE:['#034694','#fff'],ARS:['#ef0107','#fff'],TOT:['#fff','#132257'],NEW:['#111','#fff'],AVL:['#670e36','#95bfe5'],EVE:['#003399','#fff'],LEI:['#003090','#fdbe11'],WHU:['#7a263a','#1bb1e7'],JUV:['#111','#fff'],INT:['#0b3b8c','#fff'],ACM:['#fb090b','#111'],NAP:['#12a0d7','#fff'],ROM:['#8e1f2f','#f0bc42'],LAZ:['#87d8f7','#12336b'],FIO:['#482e92','#fff'],ATA:['#1e71b8','#111'],PSG:['#004170','#fff'],OM:['#2faee0','#fff'],OL:['#fff','#14387f'],ASM:['#e63031','#fff'],LIL:['#e01e13','#fff'],BOC:['#005ba1','#fff'],STP:['#5a3a22','#fff'],FCK:['#c8102e','#fff']};
const NAT={de:'Deutschland',ch:'Schweiz',it:'Italien',be:'Belgien',br:'Brasilien',es:'Spanien',ar:'Argentinien',fr:'Frankreich',si:'Slowenien',hu:'Ungarn',pt:'Portugal','gb-eng':'England',kr:'Südkorea',nl:'Niederlande',ec:'Ecuador',uy:'Uruguay',bf:'Burkina Faso',at:'Österreich',ca:'Kanada',hr:'Kroatien','gb-sct':'Schottland',se:'Schweden',rs:'Serbien',ma:'Marokko',no:'Norwegen',dk:'Dänemark',tr:'Türkei',tn:'Tunesien',ge:'Georgien',co:'Kolumbien',jp:'Japan',dz:'Algerien',eg:'Ägypten',ci:'Elfenbeinküste',cm:'Kamerun',ng:'Nigeria',pl:'Polen',gn:'Guinea',sn:'Senegal',cz:'Tschechien',xk:'Kosovo',ba:'Bosnien',au:'Australien',gr:'Griechenland',ru:'UdSSR',ga:'Gabun',gh:'Ghana',pe:'Peru',cl:'Chile','gb-wls':'Wales',bg:'Bulgarien',ua:'Ukraine',us:'USA',mx:'Mexiko',cr:'Costa Rica',py:'Paraguay',fi:'Finnland',me:'Montenegro',mk:'Nordmazedonien',sk:'Slowakei',ir:'Iran',am:'Armenien',by:'Belarus',ml:'Mali',tg:'Togo',ve:'Venezuela',jm:'Jamaika',ie:'Irland',"is":'Island'};
// Namen der Positionen im Spiel: ZIV, LV, RV, LAV, RAV, ZDM, ZM, ZOM, LM, RM, LF, RF, MS, ST
const PN={IV:'ZIV',OM:'ZOM',LA:'LF',RA:'RF'},POSX={},WIDE={};POS_RAW.split('\n').forEach(l=>{const [n,p]=l.split('|');n[0]==='+'?WIDE[n.slice(1)]=p.split('/'):POSX[n]=p});
const PLAYERS=PL_RAW.split('\n').map((l,id)=>{const [n,nat,pos,r,v,cl,al,fl='']=l.split('|');
  const X=fl.includes('X'),w=POSX[n];
  return{id,n,nat,pos:(X&&w?w:pos).split('/').map(x=>PN[x]||x),r:+r,v:+v,cl:cl?cl.split(','):[],al:[...nameAlts(n),...(al?al.split(';'):[])],leg:fl.includes('L'),l2:fl.includes('2'),x:fl.includes('X')}});
const byName=Object.fromEntries(PLAYERS.map(p=>[p.n,p]));
