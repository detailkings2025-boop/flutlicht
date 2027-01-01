// Weitere Spieler und Trainer, nur zum Prüfen beim TicTacToe (Quellen: Wikidata, CC0; Vereine, Jugend, Titel- und Trainerlisten nach de.wikipedia.org)
// Name|Länder|Vereine als Spieler|andere Schreibweisen|Titel|Vereine als Trainer|Jugend und zweite Mannschaft
const MORE=`Lionel Messi|ar|BAR,PSG||CL,WM
Cristiano Ronaldo|pt|JUV,MUN,RMA||CL,EM
Pelé|br|||WM
Diego Maradona|ar|BAR,NAP||WM
Neymar|br|BAR,PSG||CL
Zinédine Zidane|fr|JUV,RMA|Zinedine Zidane|CL,EM,WM|RMA
David Beckham|gb-eng|ACM,MUN,PSG,RMA||CL||TOT
Kylian Mbappé|fr|ASM,PSG,RMA||WM
Johan Cruyff|nl|BAR||CL|BAR
Francesco Totti|it|ROM||WM
Ronaldo Nazário|br|ACM,BAR,INT,RMA|Ronaldo|WM
Zlatan Ibrahimović||ACM,BAR,INT,JUV,MUN,PSG
Franz Beckenbauer|de|FCB,HSV||CL,DFB,EM,WM|FCB
Ronaldinho|br|ACM,BAR,PSG||CL,WM
Alex Ferguson||||CL|MUN
Luka Modrić|hr|ACM,RMA,TOT||CL
Gianluigi Buffon|it|JUV,PSG||WM
Luis Suárez|uy|ATM,BAR,LIV||CL
José Mourinho|pt|||CL|CHE,INT,MUN,RMA,ROM,TOT
Karim Benzema|fr|RMA||CL
Mesut Özil|de|ARS,RMA,S04,SVW||DFB,WM
Mohamed Salah||CHE,LIV,ROM||CL
Robert Lewandowski|pl|BAR,BVB,FCB||CL,DFB
Andrés Iniesta|es|BAR||CL,EM,WM
Frank Lampard|gb-eng|CHE,MCI||CL|CHE
Michel Platini|fr|JUV||CL,EM
Thierry Henry|fr|ARS,ASM,BAR,JUV||CL,EM,WM|ASM
Lamine Yamal|es|BAR||EM,WM
Miroslav Klose|de|FCB,SVW||DFB,WM|FCB
Iker Casillas|es|RMA||CL,EM,WM
Wayne Rooney|gb-eng|MUN||CL
Antoine Griezmann|fr|ATM,BAR||WM
Kaká|br|ACM,RMA||CL,WM
Manuel Neuer|de|FCB,S04||CL,DFB,WM
Robin van Persie|nl|ARS,MUN
Erling Haaland||BVB,MCI||CL,DFB
Harry Kane|gb-eng|FCB,TOT||DFB||ARS
Jason Statham|gb-eng|MUN
Steven Gerrard|gb-eng|LIV||CL
Pep Guardiola|es|BAR,ROM||CL,DFB|BAR,FCB,MCI
Xavi|es|BAR||CL,EM,WM|BAR
Thomas Müller|de|FCB||CL,DFB,WM
Eusébio|pt|||CL
George Weah||ACM,ASM,CHE,MCI,PSG
Gareth Bale||RMA,TOT||CL
Kevin De Bruyne|be|CHE,MCI,NAP,SVW,WOB||CL,DFB
Ferenc Puskás|es|RMA||CL
Paul Pogba|fr|ASM,JUV,MUN||WM
Sadio Mané||FCB,LIV||CL
Eden Hazard|be|CHE,RMA||CL
Arjen Robben|nl|CHE,FCB,RMA||CL,DFB
Arsène Wenger|fr||||ARS,ASM
Didier Drogba||CHE||CL
Mario Balotelli|it|ACM,INT,LIV,MCI
James Rodríguez||ASM,FCB,RMA||CL
Fernando Torres|es|ACM,ATM,CHE,LIV||CL,EM,WM
Samuel Eto'o||BAR,CHE,INT,RMA|Samuel Eto’o|CL
Lukas Podolski|de|ARS,FCB,INT||DFB,WM
Alfredo Di Stéfano|ar,es|RMA||CL|RMA
Carlo Ancelotti|it|ACM,ROM||CL|ACM,CHE,FCB,JUV,NAP,PSG,RMA
Gerard Piqué|es|BAR,MUN||CL,EM,WM
Gerd Müller|de|FCB||CL,DFB,EM,WM
Roberto Baggio|it|ACM,INT,JUV
Sergio Agüero|ar|ATM,BAR,MCI
Sergio Ramos|es|PSG,RMA||CL,EM,WM
Jürgen Klopp|de|||CL,DFB|BVB,LIV|SGE
Olivier Giroud|fr|ACM,ARS,CHE||CL,WM
Franck Ribéry|fr|FCB||CL,DFB
Romelu Lukaku|be|CHE,INT,MUN,NAP,ROM
Gary Lineker|gb-eng|BAR,TOT
Marco van Basten|nl|ACM||CL,EM
Ryan Giggs||MUN||CL|MUN|MCI
George Best||MUN||CL
Xabi Alonso|es|FCB,LIV,RMA||CL,DFB,EM,WM|CHE,LEV,RMA
Marcus Rashford|gb-eng|BAR,MUN
Andrij Schewtschenko||ACM,CHE|Andriy Shevchenko|CL
Thibaut Courtois|be|ATM,CHE,RMA||CL
Julio Iglesias|es|RMA
Diego Forlán|uy|ATM,INT,MUN
Philipp Lahm|de|FCB,VFB||CL,DFB,WM
Alessandro Del Piero|it|JUV||CL,WM
Toni Kroos|de|FCB,LEV,RMA||CL,DFB,WM
Edinson Cavani|uy|MUN,NAP,PSG
Cesc Fàbregas|es|ARS,ASM,BAR,CHE||EM,WM
Ousmane Dembélé|fr|BAR,BVB,PSG||CL,DFB,WM
Andrea Pirlo|it|ACM,INT,JUV||CL,WM|JUV
Dani Alves|br|BAR,JUV,PSG|Daniel Alves|CL
Ángel Di María|ar|JUV,MUN,PSG,RMA||CL,WM
Lothar Matthäus|de|BMG,FCB,INT||DFB,EM,WM
David Villa|es|ATM,BAR||CL,EM,WM
Fabio Cannavaro|it|INT,JUV,NAP,RMA||WM
Hugo Lloris|fr|TOT||WM
Raúl|es|RMA,S04||CL,DFB|RMA|ATM
Michael Ballack|de|CHE,FCB,LEV||DFB
Oliver Kahn|de|FCB||CL,DFB,EM
Bobby Charlton|gb-eng|MUN||CL,WM
Vinícius Júnior|br|RMA||CL
Roberto Carlos|br|INT,RMA||CL,WM
Paolo Maldini|it|ACM||CL
David de Gea|es|ATM,MUN
Joachim Löw|de|SGE,VFB||DFB,WM|VFB
Jude Bellingham|gb-eng|BVB,RMA||CL,DFB
Eric Cantona|fr|MUN|Éric Cantona
Sergio Busquets|es|BAR||CL,EM,WM
John Terry|gb-eng|CHE||CL
Ivan Rakitić|hr|BAR,S04||CL,DFB
Michael Owen|gb-eng|LIV,MUN,RMA
Paulo Dybala|ar|JUV,ROM||WM
Romário|br|BAR||WM
Marcelo|br,es|RMA|Marcelo Vieira/Marcelo da Silva Júnior|CL
Heung-min Son||HSV,LEV,TOT|Son Heung-min
Luís Figo|pt|BAR,INT,RMA||CL
Casemiro|br|MUN,RMA||CL
Jérôme Boateng|de|FCB,HSV,MCI||CL,DFB,WM
Carles Puyol|es|BAR||CL,EM,WM
Garrincha|br|||WM
Jordi Alba|es|BAR||EM
Rivaldo|br|ACM,BAR||CL,WM
Didier Deschamps|fr|CHE,JUV||CL,EM,WM|ASM,JUV
Riyad Mahrez||MCI||CL
Wesley Sneijder|nl|INT,RMA||CL
Marco Reus|de|BMG,BVB||DFB
Hernán Crespo|ar,it|ACM,CHE,INT
Nemanja Vidić||INT,MUN||CL
Louis van Gaal|nl|||CL,DFB|BAR,FCB,MUN
Edwin van der Sar|nl|JUV,MUN||CL
Raphaël Varane|fr|MUN,RMA||CL,WM
Mario Götze|de|BVB,FCB,SGE||DFB,WM
David Silva|es|MCI||EM,WM
N'Golo Kanté|fr|CHE|N’Golo Kanté|CL,WM
Yaya Touré||ASM,BAR,MCI||CL
Dennis Bergkamp|nl|ARS,INT
Jordan Henderson|gb-eng|CHE,LIV||CL
Jürgen Klinsmann|de|ASM,FCB,INT,TOT,VFB||EM,WM|FCB
Robinho|br|ACM,MCI,RMA
Mario Mandžukić|hr|ACM,ATM,FCB,JUV,WOB||CL,DFB
Arturo Vidal||BAR,FCB,INT,JUV,LEV||DFB
Rodri|es|ATM,BAR,MCI||CL,EM,WM
Diego Godín|uy|ATM,INT
Philippe Coutinho|br|BAR,FCB,INT,LIV||CL,DFB
Raheem Sterling|gb-eng|ARS,CHE,LIV,MCI
Bastian Schweinsteiger|de|FCB,MUN||CL,DFB,WM
Ruud van Nistelrooy|nl|HSV,MUN,RMA|||MUN
Gonzalo Higuaín|ar|ACM,CHE,JUV,NAP,RMA
Pepe|pt|RMA||CL,EM
Carlos Tévez|ar|JUV,MCI,MUN|Carlos Tevez|CL
Sami Khedira|de|JUV,RMA,VFB||CL,WM|RMA
Mats Hummels|de|BVB,FCB,ROM||DFB,WM
Pepe Reina|es|ACM,BAR,FCB,LIV,NAP||EM,WM
Juan Mata|es|CHE,MUN||CL,EM,WM||RMA
Ruud Gullit|nl|ACM,CHE||CL,EM
Alexis Sánchez||ARS,BAR,INT,MUN
Thiago Silva|br|ACM,CHE,PSG||CL
Petr Čech||ARS,CHE||CL
Rio Ferdinand|gb-eng|MUN||CL
Virgil van Dijk|nl|LIV||CL
Lilian Thuram|fr|ASM,BAR,JUV||EM,WM
Alisson Becker|br|LIV,ROM|Alisson|CL
Henrikh Mkhitaryan||ARS,BVB,INT,MUN,ROM|Henrich Mchitarjan
Achraf Hakimi|es|BVB,INT,PSG,RMA||CL
Víctor Valdés|es|BAR,MUN||CL,EM,WM
Nani|pt|MUN||CL,EM
Arda Turan|tr|ATM,BAR
Ashley Cole|gb-eng|ARS,CHE,ROM||CL
Kevin Keegan|gb-eng|HSV,LIV||CL|MCI
Javier Mascherano|ar|BAR,LIV||CL
Harry Maguire|gb-eng|MUN
David Luiz|br|ARS,CHE,PSG||CL
Diogo Jota|pt|ATM,LIV
Pierre-Emerick Aubameyang||ACM,ARS,ASM,BAR,BVB,CHE||DFB
Paul Scholes|gb-eng|MUN||CL
Diego Costa|br,es|ATM,CHE
Patrick Vieira|fr|ACM,ARS,INT,JUV,MCI||EM,WM
Giorgio Chiellini|it|JUV||EM||ROM
Keylor Navas||PSG,RMA||CL
Ivan Perišić|hr|BVB,FCB,INT,TOT,WOB||CL,DFB
Wojciech Szczęsny|pl|ARS,BAR,JUV,ROM
Aaron Ramsey||ARS,JUV
Xherdan Shaqiri||FCB,INT,LIV||CL,DFB
Mario Gómez|de|FCB,VFB,WOB|Mario Gomez|CL,DFB
Javier Zanetti|ar|INT||CL
Bukayo Saka|gb-eng|ARS
Roberto Firmino|br|LIV||CL
Joshua Kimmich|de|FCB,RBL||CL,DFB||VFB
Paolo Rossi|it|ACM,JUV||CL,WM
Mikel Arteta|es|ARS,PSG|||ARS,MCI|BAR
Christo Stoitschkow||BAR|Hristo Stoichkov|CL
Leonardo Bonucci|it|ACM,INT,JUV||EM
Álvaro Arbeloa|es|LIV,RMA||CL,EM,WM|RMA
Emmanuel Adebayor||ARS,ASM,MCI,RMA,TOT
Álvaro Morata|es|ACM,ATM,CHE,JUV,RMA||CL,EM
Bruno Fernandes|pt|MUN|Bruno Miguel Borges Fenandes
Deco|pt|BAR,CHE||CL
Pedri|es|BAR||EM,WM
Ashley Young|gb-eng|INT,MUN
Dani Carvajal|es|LEV,RMA||CL,EM
Frank Rijkaard|nl|ACM||CL,EM|BAR
Mario Kempes|ar|||WM
David Trezeguet|fr|ASM,JUV||EM,WM
Michael Laudrup||BAR,JUV,RMA||CL
Nicolas Anelka|fr|ARS,CHE,JUV,LIV,MCI,PSG,RMA||CL,EM
Klaas-Jan Huntelaar|nl|ACM,RMA,S04||DFB
Christian Eriksen||INT,MUN,TOT,WOB
Michael Carrick|gb-eng|MUN,TOT||CL|MUN
Ferran Torres|es|BAR,MCI,PSG||EM,WM
André Schürrle|de|BVB,CHE,LEV,WOB||DFB,WM
Edin Džeko||INT,MCI,ROM,S04,WOB
Shinji Kagawa||BVB,MUN||DFB
Marc-André ter Stegen|de|BAR,BMG||CL
Javier Hernández||LEV,MUN,RMA|Chicharito
Gabriel Batistuta|ar|INT,ROM
Memphis Depay|nl|ATM,BAR,MUN
Patrice Evra|fr|ASM,JUV,MUN||CL||PSG
Ronald Koeman|nl|BAR||CL,EM|BAR
Éric Abidal|fr|ASM,BAR|Eric Abidal|CL
Vincent Kompany|be|HSV,MCI||DFB|FCB
Dunga|br|VFB||WM
Luis Enrique|es|BAR,RMA||CL|BAR,PSG,ROM
Park Ji-sung||MUN|Park Ji-Sung|CL
Samuel Umtiti|fr|BAR||WM
Dino Zoff|it|JUV,NAP||EM,WM|JUV
Diego Simeone|ar|ATM,INT|||ATM
Kai Havertz|de|ARS,CHE,LEV||CL
Salvatore Schillaci|it|INT,JUV
David Alaba||FCB,RMA||CL,DFB
Raúl Albiol|es|NAP,RMA||EM,WM
Gavi|es|BAR||WM
Arda Güler|tr|RMA|Αrda Güler|CL
Filippo Inzaghi|it|ACM,JUV||CL,WM|ACM
Radamel Falcao||ASM,ATM,CHE,MUN|Falcao
İlkay Gündoğan|de|BAR,BVB,MCI||CL,DFB||S04
Rafael van der Vaart|nl|HSV,RMA,TOT
Makoto Hasebe||SGE,WOB||DFB
Gheorghe Hagi||BAR,RMA
Giuseppe Meazza|it|ACM,INT,JUV||WM|INT
Federico Valverde|uy|RMA||CL
Theo Walcott|gb-eng|ARS
Julian Draxler|de|PSG,S04,WOB||DFB,WM
Dejan Lovren|hr|LIV||CL
Guus Hiddink|nl|||CL|CHE,RMA
Clarence Seedorf|nl|ACM,INT,RMA||CL|ACM
Jens Lehmann|de|ACM,ARS,BVB,S04,VFB|||ARS
Khvicha Kvaratskhelia||NAP,PSG|Chwitscha Kwarazchelia|CL
Ansu Fati|es|ASM,BAR
Per Mertesacker|de|ARS,SVW||DFB,WM
Takumi Minamino||ASM,LIV
Wataru Endō||LIV,VFB
John Obi Mikel||CHE|Mikel John Obi|CL
Davor Šuker|hr|ARS,RMA||CL
Ole Gunnar Solskjær||MUN||CL|MUN
Samir Nasri|fr|ARS,MCI
Gianluigi Donnarumma|it|ACM,MCI,PSG||CL,EM
Lautaro Martínez|ar|INT||WM
Dirk Kuyt|nl|LIV
César Azpilicueta|es|ATM,CHE||CL
Declan Rice|gb-eng|ARS||||CHE
Roberto Mancini|it|||EM|INT,MCI
Julián Álvarez|ar|ATM,MCI|Julián Alvarez|CL,WM
Shkodran Mustafi|de|ARS,S04||WM||HSV
Isco|es|RMA||CL
Luke Shaw|gb-eng|MUN
Antonio Rüdiger|de|CHE,RMA,ROM,VFB||CL||BVB
Michael Essien||ACM,CHE,RMA||CL
Dele Alli|gb-eng|TOT
Gennaro Gattuso|it|ACM||CL,WM|ACM,NAP
Mauro Icardi|ar,it|INT,PSG||||BAR
Karl-Heinz Rummenigge|de|FCB,INT||CL,DFB,EM
Jamie Carragher|gb-eng|LIV||CL
Carlo Biotti|it|ACM
Thiago Alcántara|es|BAR,FCB,LIV|Thiago Alcântara/Thiago|CL,DFB|BAR
Cafu|br|ACM,ROM||CL,WM
Branislav Ivanović||CHE||CL
Peter Schmeichel||MCI,MUN||CL,EM
Alberto Gilardino|it|ACM||CL,WM
Robbie Keane||INT,LIV,TOT
Jesús Navas|es|MCI||EM,WM
Ricardo Quaresma|pt|BAR,CHE,INT||EM
Bebeto|br|||WM
Antonio Conte|it|JUV||CL|CHE,INT,JUV,NAP,TOT
Phil Foden|gb-eng|MCI||CL
Emiliano Martínez|ar|ARS,CHE||WM
Gary Neville|gb-eng|MUN||CL
Divock Origi|be|ACM,LIV,WOB||CL
Cole Palmer|gb-eng|CHE,MCI||CL
Jakub Błaszczykowski|pl|BVB,WOB||DFB
Daniele De Rossi|it|ROM||WM|ROM
Martin Ødegaard||ARS,RMA
Júlio César|br|INT|Julio Cesar Soares Espíndola|CL
Thomas Vermaelen|be|ARS,BAR,ROM||CL
Santi Cazorla|es|ARS||EM
Joe Hart|gb-eng|MCI,TOT
Danny Welbeck|gb-eng|ARS,CHE,MUN
Luiz Felipe Scolari|br|||WM|CHE
Bruno Alves|pt|||EM
Bacary Sagna|fr|ARS,MCI
Sergio Romero|ar|ASM,MUN
Claudio Ranieri|it|ROM|||ASM,ATM,CHE,INT,JUV,NAP,ROM
Trent Alexander-Arnold|gb-eng|LIV||CL||RMA
Mário Zagallo|br|||WM
Mauricio Pochettino|ar|PSG|||CHE,MUN,PSG,TOT
Fábio Coentrão|pt|ASM,RMA||CL
José Ignacio Fernández Iglesias|es|RMA|Nacho|CL,EM
Ricardo Carvalho|pt|ASM,CHE,RMA||CL,EM
Willian|br|ARS,CHE
Toby Alderweireld|be|ATM,TOT
Kevin-Prince Boateng|de|ACM,BAR,BVB,S04,SGE,TOT||DFB
Jupp Heynckes|de|BMG||CL,DFB,EM,WM|BMG,FCB,LEV,RMA,S04,SGE
Bernardo Silva|pt|ASM,MCI,RMA||CL
Leroy Sané|de|FCB,MCI,S04||||LEV
Nicklas Bendtner||ARS,JUV,WOB||DFB
Franco Baresi|it|ACM||CL,WM
James Milner|gb-eng|LIV,MCI||CL
Fabien Barthez|fr|ASM,MUN||CL,EM,WM
Marcel Desailly|fr|ACM,CHE||CL,EM,WM
Dani Olmo|es|BAR,RBL||DFB,EM,WM
Phil Jones|gb-eng|MUN
Denis Dmitrijewitsch Tscheryschew|es|RMA|Denis Cheryshev|CL
Marouane Fellaini|be|MUN
Koke|es|ATM|Koke Resurrección
Raphinha|br|BAR
Timo Werner|de|CHE,RBL,TOT,VFB||CL,DFB
Marcello Lippi|it|||CL,WM|INT,JUV,NAP
Paul Breitner|de|FCB,RMA||CL,DFB,EM,WM
Ciro Immobile|it|BVB,JUV||EM
Fernandinho|br|MCI
Leonardo|br|ACM,PSG|Leonardo Araújo/Leonardo Nascimento de Araújo|WM|ACM,INT
Kyle Walker|gb-eng|ACM,MCI,TOT||CL
Michael Olise|fr|FCB||DFB||CHE,MCI
Vicente del Bosque|es|RMA||CL,EM,WM|RMA
Mateo Kovačić|hr|CHE,INT,MCI,RMA||CL
Jamal Musiala|de|FCB||DFB||CHE
Rafael Benítez|es|||CL|CHE,INT,LIV,NAP,RMA|RMA
Axel Witsel|be|ATM,BVB||DFB
Jack Wilshere|gb-eng|ARS
Dimitar Berbatow||ASM,LEV,MUN,TOT|Dimitar Berbatov
Nicolás Otamendi|ar|MCI||WM
Bobby Robson|gb-eng||||BAR
Patrick Kluivert|nl|ACM,BAR||CL
Maxi Rodríguez|ar|ATM,LIV|Maxi Rodriguez
Thiago Motta|it|ATM,BAR,INT,PSG||CL|JUV
Oscar|br|CHE
Benjamin Pavard|fr|FCB,INT,VFB||CL,DFB,WM
Alessandro Nesta|it|ACM||CL,WM
João Félix|pt|ACM,ATM,BAR,CHE
Emre Can|de|BVB,FCB,JUV,LEV,LIV||DFB||SGE
Cody Gakpo|nl|LIV
Tomáš Rosický||ARS,BVB
Atsuto Uchida||S04||DFB
Claudio Bravo||BAR,MCI
Jan Vertonghen|be|TOT
Kepa Arrizabalaga|es|ARS,CHE,RMA|Kepa|CL
Rodrygo|br|RMA||CL
Rudi Völler|de|LEV,ROM,SVW||CL,WM|LEV,ROM
Granit Xhaka||ARS,BMG,LEV||DFB
Lucas Vázquez|es|LEV,RMA||CL
Eduardo Camavinga|fr|RMA||CL
Diego Milito|ar|INT||CL
Alexandre Pato|br|ACM,CHE
Kolo Touré||ARS,LIV,MCI
Andreas Brehme|de|FCB,INT||DFB,WM|VFB
Bojan Krkić|es|ACM,BAR,ROM||CL
Claudio Marchisio|it|JUV
Fabio Capello|it|ACM,JUV,ROM||CL|ACM,JUV,RMA,ROM
Kenny Dalglish||LIV||CL|LIV
Fernando Llorente|es|JUV,NAP,TOT||EM,WM
Adrien Rabiot|fr|ACM,JUV,PSG||||MCI
Blaise Matuidi|fr|JUV,PSG||WM
Just Fontaine|fr||||PSG
Juan Román Riquelme|ar|BAR
Gabriel Jesus|br|ARS,BAR,MCI
Frenkie de Jong|nl|BAR
John Stones|gb-eng|INT,MCI||CL
Richarlison|br|TOT
Roberto Rivelino|br||Rivellino|WM
Alexander Isak||BVB,LIV||DFB
Victor Osimhen||NAP,WOB
Chris Smalling|gb-eng|MUN,ROM
Rafael Leão|pt|ACM
Jadon Sancho|gb-eng|BVB,CHE,MUN||DFB||MCI
Hakim Ziyech||CHE||CL
Marco Verratti|it|PSG||EM
Gōtoku Sakai||HSV,VFB
Cacau|de|VFB
João Cancelo|pt|BAR,FCB,INT,JUV,MCI
Enzo Fernández|ar|CHE,MCI||WM
Andrea Barzagli|it|JUV,WOB||WM
Takuma Asano||ARS,VFB
Daley Blind|nl|FCB,MUN
Mark van Bommel|nl|ACM,BAR,FCB||CL,DFB|WOB
Benedikt Höwedes|de|JUV,S04||DFB,WM
Marco Asensio|es|PSG,RMA||CL
Ibrahim Afellay|nl|BAR,S04||CL
Giovanni van Bronckhorst|nl|ARS,BAR||CL|LIV
Lorenzo Insigne|it|NAP||EM
Pedro|es|BAR,CHE,ROM||CL,EM,WM
Claude Makélélé|fr|CHE,PSG,RMA|Claude Makelélé|CL
Marco Materazzi|it|INT||CL,WM
Rafael Márquez||ASM,BAR||CL
Adil Rami|fr|ACM||WM
Sulley Muntari||ACM,INT
Gordon Banks|gb-eng|||WM
Gary Cahill|gb-eng|CHE||CL
Federico Chiesa|it|JUV,LIV||EM
Luis Díaz||FCB,LIV||DFB
Rui Patrício|pt|ROM||EM
Marcos Rojo|ar|MUN
Luis Aragonés|es|ATM,RMA|||ATM,BAR
Kingsley Coman|fr|FCB,JUV,PSG||CL,DFB
Nico Williams|es|||EM,WM
Robert Pirès|fr|ARS|Robert Pires|EM,WM
Stephan El Shaarawy|it|ACM,ASM,ROM
Paul Gascoigne|gb-eng|TOT
Jack Grealish|gb-eng|MCI||CL
Raúl Meireles|pt|CHE,LIV|Raul Meireles
Maicon|br|ASM,INT,MCI,ROM||CL
Henrik Larsson||BAR,MUN||CL|BAR
Milan Baroš||LIV||CL
Antonio Cassano|it|ACM,INT,RMA,ROM
Laurent Blanc|fr|BAR,INT,MUN,NAP||EM,WM|PSG
Rui Costa|pt|ACM||CL
Florent Malouda|fr|CHE||CL
Hakan Şükür|tr|INT
Landon Donovan||FCB,LEV
Vedran Ćorluka|hr|LEV,MCI,TOT
Anthony Martial|fr|ASM,MUN|Felipe Hernández del Ángel
Sven-Göran Eriksson|||||MCI,ROM
Marc Cucurella|es|BAR,CHE,RMA|Marc Hagit Cucurella|EM,WM
João Moutinho|pt|ASM||EM
Daniel Sturridge|gb-eng|CHE,LIV,MCI||CL
Christian Pulisic||ACM,BVB,CHE||CL,DFB
Tito Vilanova|es||||BAR|BAR
Takefusa Kubo||RMA||||BAR
Luigi Riva|it||Gigi Riva|EM
Unai Emery|es||||ARS,PSG
Bixente Lizarazu|fr|FCB||CL,DFB,EM,WM||PSG
Hansi Flick|de|FCB||CL,DFB|BAR,FCB
Thomas Tuchel|de|||CL,DFB|BVB,CHE,FCB,PSG
Sergi Roberto|es|BAR||CL
Hakan Çalhanoğlu|tr|ACM,HSV,INT,LEV
Désiré Doué|fr|PSG||CL
Eric Dier|gb-eng|ASM,FCB,TOT
Miralem Pjanić||BAR,JUV,ROM
Ivica Olić|hr|FCB,HSV,WOB||DFB
Martín Demichelis|ar|ATM,FCB,MCI||DFB|FCB,RBL
Adriano|br|INT,ROM|Adriano Leite Ribeiro
Ryan Babel|nl|LIV
Edgar Davids|nl|ACM,BAR,INT,JUV,TOT||CL
Fernando Gago|ar|RMA,ROM
Jermain Defoe|gb-eng|TOT
Lucas Hernández|fr|ATM,FCB,PSG|Lucas Hernandez|CL,DFB,WM
Gareth Barry|gb-eng|MCI
William Gallas|fr|ARS,CHE,TOT
Jari Litmanen||BAR,LIV||CL
Mikel Oyarzabal|es|||EM,WM
Fritz Walter|de|||WM
Matthijs de Ligt|nl|FCB,JUV,MUN
John O’Shea||MUN|John O'Shea|CL
Alexis Mac Allister|ar|LIV||WM
Massimiliano Allegri|it|NAP|||ACM,JUV,NAP
Douglas Costa|br|FCB,JUV|Douglas Costa de Souza|DFB
David Ospina||ARS,NAP|David Ospina Ramírez
Aurélien Tchouaméni|fr|ASM,RMA||CL
Jules Koundé|fr|BAR
Serge Gnabry|de|ARS,FCB,SVW||CL,DFB||VFB
Zbigniew Boniek|pl|JUV,ROM||CL
Nuri Şahin|tr|BVB,LIV,RMA,SVW||DFB|BVB
Florian Wirtz|de|LEV,LIV||DFB
Dries Mertens|be|NAP
Raymond Kopa|fr|RMA||CL
Simon Mignolet|be|LIV||CL
Jean-Pierre Papin|fr|ACM,FCB||CL
Daniel Passarella|ar|INT||WM
Andreas Christensen||BAR,BMG,CHE||CL
Jorginho|br|FCB,LEV||WM
Mikel Merino|es|ARS,BVB||DFB,EM,WM
Salomon Kalou||CHE||CL
Peter Crouch|gb-eng|LIV,TOT
Renato Sanches|pt|FCB,PSG,ROM||EM
Javier Saviola|ar|ASM,BAR,RMA
Luca Toni|it|FCB,JUV,ROM||DFB,WM
John Arne Riise||ASM,LIV,ROM||CL
Bobby Moore|gb-eng|||WM
Esteban Cambiasso|ar|INT,RMA||CL
Steve Mandanda|fr|||WM
Alex Oxlade-Chamberlain|gb-eng|ARS,LIV||CL
Omar Sívori|ar,it|JUV,NAP
Ibrahima Konaté|fr|LIV,RBL,RMA
Junichi Inamoto||ARS,SGE|Jun’ichi Inamoto
Lionel Scaloni|ar|||WM
Marko Arnautović||INT,SVW
Nacho Monreal|es|ARS
Careca|br|NAP
Ramón Díaz|ar|ASM,INT,NAP
Filipe Luís|br|ATM,CHE|||ASM|RMA
Georginio Wijnaldum|nl|LIV,PSG,ROM||CL
Mason Mount|gb-eng|CHE,MUN||CL
Giovanni Trapattoni|it|ACM||CL,DFB|ACM,FCB,INT,JUV,VFB|JUV
Fabio Quagliarella|it|JUV,NAP
Leon Goretzka|de|FCB,S04||CL,DFB
Jesse Lingard|gb-eng|MUN
Lucas Digne|fr|BAR,PSG,ROM
Paulinho|br|BAR,TOT
Berti Vogts|de|BMG||DFB,EM,WM|LEV
Peter Bosz|nl||||BVB,LEV
Jasper Cillessen|nl|BAR
Arkadiusz Milik|pl|JUV,LEV,NAP
Youri Tielemans|be|ASM,MUN
Héctor Bellerín|es|ARS,BAR
Marko Marin|de|BMG,CHE,SVW||||SGE
Holger Badstuber|de|FCB,S04,VFB||CL,DFB
Roman Weidenfeller|de|BVB||DFB,WM
Darren Fletcher||MUN||CL|MUN
Maarten Stekelenburg|nl|ASM,ROM
Gianluca Zambrotta|it|ACM,BAR,JUV||WM
Glen Johnson|gb-eng|CHE,LIV
Dejan Stanković||INT||CL
Walter Samuel|ar|INT,RMA,ROM|Wálter Samuel|CL
Javi Martínez|es|FCB||CL,DFB,EM,WM
Rüştü Reçber|tr|BAR
Gervinho||ARS,ROM
Simon Kjær||ACM,ROM,WOB
Aleksandar Kolarov||INT,MCI,ROM
Julian Nagelsmann|de||||FCB,RBL
Youri Djorkaeff|fr|ASM,INT,PSG||EM,WM
Frank de Boer|nl|BAR||CL|INT
Santiago Bernabéu|es|RMA
Denis Law||MCI,MUN
Alphonso Davies||FCB||CL,DFB
Ezequiel Garay|ar|RMA
Nemanja Matić||CHE,MUN,ROM
Reece James|gb-eng|CHE||CL
Marquinhos|br|PSG,ROM|Marcos Aoas Correa|CL
Łukasz Fabiański|pl|ARS
Danilo|br|JUV,MCI,RMA|Danilo Luiz da Silva|CL
Juan Sebastián Verón|ar|CHE,INT,MUN
Pierre Littbarski|de|||DFB,WM|WOB
Juan Cuadrado||CHE,INT,JUV
Yann Sommer||BMG,FCB,INT
Kieran Trippier|gb-eng|ATM,MCI,TOT
Claudio Pizarro||CHE,FCB,SVW||CL,DFB
Julen Lopetegui|es|BAR,RMA|||RMA
Pau Cubarsí|es|BAR||WM
Matthias Ginter|de|BMG,BVB||DFB,WM
Alexandre Lacazette|fr|ARS
Lúcio|br|FCB,INT,JUV,LEV||CL,DFB,WM
Andrew Robertson||LIV,TOT|Andy Robertson|CL
Ander Herrera|es|MUN,PSG
Luka Jović||ACM,RMA,SGE||CL,DFB
Aaron Lennon|gb-eng|TOT
Presnel Kimpembe|fr|PSG||CL,WM
Paulo Ferreira|pt|CHE||CL
Joe Cole|gb-eng|CHE,LIV
Fabián Ruiz|es|NAP,PSG|Fabián|CL,EM,WM
Dida|br|ACM||CL,WM
Christian Vieri|it|ACM,ASM,ATM,INT,JUV
Joan Capdevila|es|ATM||EM,WM
Giorgos Karagounis||INT||EM
Emile Heskey|gb-eng|LIV
Laurent Koscielny|fr|ARS
Philippe Mexès|fr|ACM,ROM
Hatem Ben Arfa|fr|PSG
Sokratis||ACM,ARS,BVB,SVW|Sokratis Papastathopoulos|DFB
Djibril Cissé|fr|LIV||CL
Éver Banega|ar|ATM,INT
Stefan de Vrij|nl|INT
Thomas Meunier|be|BVB,PSG||DFB
Stephan Lichtsteiner||ARS,JUV
Ignazio Abate|it|ACM,NAP
Gianni Rivera|it|ACM||CL,EM
Unai Simón|es|||EM,WM
Peter Shilton|gb-eng|||CL
Iago Aspas|es|LIV
Brahim Díaz|es|ACM,MCI,RMA|Brahim Abdelkader Díaz|CL
José Antonio Reyes|es|ARS,ATM,RMA
Hajime Hosogai||LEV,VFB
Éder Militão|br|RMA|Éder Gabriel Militão|CL
Dominik Szoboszlai||LIV,RBL||DFB
Eric Maxim Choupo-Moting||FCB,HSV,PSG,S04|Éric Maxim Choupo-Moting
Osvaldo Ardiles|ar|PSG,TOT||WM|TOT
Domagoj Vida|hr|LEV
Ross Barkley|gb-eng|CHE
Daniele Massaro|it|ACM,ROM||CL,WM
Mattia De Sciglio|it|ACM,JUV
Marcelo Brozović|hr|INT
Aymeric Laporte|es,fr|MCI||CL,EM,WM
Yannick Carrasco|be|ASM,ATM
Owen Hargreaves|gb-eng|FCB,MCI,MUN||CL,DFB
Anthony Gordon|gb-eng|BAR
Giovani dos Santos||BAR,TOT
Moussa Sissoko|fr|TOT
Leandro Paredes|ar|JUV,PSG,ROM||WM
Fabinho|br|ASM,LIV,RMA||CL
Danny Rose|gb-eng|TOT
John Heitinga|nl|ATM|||LIV
Robert Enke|de|BAR,BMG
Dick Advocaat|nl||||BMG
Alessandro Florenzi|it|ACM,PSG,ROM||EM
Jonathan Tah|de|FCB,HSV,LEV||DFB
Riccardo Montolivo|it|ACM
Niko Kovač|hr|FCB,HSV,LEV||DFB|ASM,BVB,FCB,SGE,WOB
Mark Schwarzer||CHE||DFB
Breel Embolo||ASM,BMG,S04
Ederson|br|MCI||CL
Nigel de Jong|nl|ACM,HSV,MCI
Eidur Gudjohnsen||ASM,BAR,CHE,TOT|Eiður Guðjohnsen|CL
Rafael|br|MUN|Rafael Pereira da Silva
Gilberto Silva|br|ARS||WM
André Onana||INT,MUN||||BAR
Martín Cáceres|uy|BAR,JUV||CL
Jérémy Toulalan|fr|ASM
Fernando Hierro|es|RMA||CL|RMA
Álvaro Negredo|es|MCI||EM||RMA
Marcos Llorente|es|ATM,RMA||CL,WM
Sol Campbell|gb-eng|ARS,TOT
Giacinto Facchetti|it|INT||CL,EM
Johan Neeskens|nl|BAR||CL
Teddy Sheringham|gb-eng|MUN,TOT||CL
Manuel Locatelli|it|ACM,JUV||EM
Gianluca Vialli|it|CHE,JUV||CL|CHE
Pablo Zabaleta|ar|MCI
Emmanuel Petit|fr|ARS,ASM,BAR,CHE||EM,WM
Javier Pastore|ar|PSG,ROM
Jonny Evans||MUN||CL
Carlos Alberto Torres|br||Carlos Alberto|WM
Victor Moses||CHE,INT,LIV
Scott McTominay||MUN,NAP
Jorge Valdano|ar|RMA||WM|RMA
Lisandro Martínez|ar|MUN||WM
Bernd Leno|de|ARS,LEV||||VFB
Carlos Queiroz|pt||||RMA
Hernanes|br|INT,JUV
Txiki Begiristain|es|BAR
Kalidou Koulibaly|fr|CHE,NAP
Danijel Šubašić|hr|ASM|Danijel Subašić
Paulo Futre|pt|ACM,ATM||CL
Jorginho|it|ARS,CHE,NAP|Jorge Luiz Frello Filho|CL,EM
Hamit Altıntop|tr|FCB,RMA,S04||DFB
Sepp Maier|de|FCB||CL,DFB,EM,WM
Daniel Van Buyten|be|FCB,HSV,MCI||CL,DFB
Matteo Darmian|it|ACM,INT,MUN
Gerald Vanenburg|nl|||CL,EM
Mehdi Benatia||FCB,JUV,ROM|Medhi Benatia|DFB
Radja Nainggolan|be|INT,ROM
Adam Lallana|gb-eng|LIV||CL
Rodrigo De Paul|ar|ATM|Rodrigo de Paul|WM
Gabriel Martinelli|br|ARS
Neto|br|ARS,BAR,JUV
Nuno Mendes|pt|PSG||CL
Bradley Barcola|fr|LIV,PSG||CL
Gunnar Nordahl||ACM,ROM
Yoann Gourcuff|fr|ACM
Kevin Trapp|de|PSG,SGE
Sead Kolašinac||ARS,S04||||VFB
José María Giménez|uy|ATM
Julio Salinas|es|ATM,BAR||CL
Andy Carroll|gb-eng|LIV
Nélson Semedo|pt|BAR
Franck Kessié||ACM,BAR
Carlos Marchena|es|||EM,WM
Rodrigo Bentancur|uy|JUV,TOT
Roberto Ayala|ar|ACM,NAP
Jérémy Ménez|fr|ACM,ASM,PSG,ROM
Gaël Clichy|fr|ARS,MCI
Oleksandr Sintschenko||ARS,MCI|Oleksandr Zinchenko/Olexandr Sintschenko
David Raya|es|ARS||EM,WM
Denzel Dumfries|nl|INT,RMA
Manuel Akanji||BVB,INT,MCI||CL,DFB
Álvaro Odriozola|es|FCB,RMA||CL,DFB
Daichi Kamada||SGE||DFB
Nicolò Barella|it|INT||EM
Emre Belözoğlu|tr|ATM,INT
Adrian Mutu||CHE,INT,JUV
Obafemi Martins||INT,WOB
Denis Zakaria||ASM,BMG,CHE,JUV
Hélder Postiga|pt|TOT
Rúben Dias|pt|MCI||CL
Ian Rush||JUV,LIV||CL
Giuseppe Bergomi|it|INT||WM
Theo Hernández|fr|ACM,ATM,RMA|Théo Hernandez/Théo Hernández|CL
Ezequiel Lavezzi|ar|NAP,PSG
Djalma Santos|br||Neymar Mbappé|WM
Salvatore Sirigu|it|NAP,PSG||EM
Paulo Roberto Falcão|br|ROM
Luuk de Jong|nl|BAR,BMG
Naohiro Takahara||HSV,SGE
Erik Lamela|ar|ROM,TOT
Ernesto Valverde|es|BAR|||BAR
Kieran Gibbs|gb-eng|ARS
Raphaël Guerreiro|pt|BVB,FCB||DFB,EM
Lucas Biglia|ar|ACM
Uli Hoeneß|de|FCB||CL,DFB,EM,WM
Uwe Seeler|de|HSV||DFB
Ottmar Hitzfeld|de|VFB||CL,DFB|BVB,FCB
Darwin Núñez|uy|LIV
Tomasz Kuszczak|pl|MUN||CL
Anderson Luís de Abreu Oliveira|br|MUN|Anderson|CL
William Saliba|fr|ARS
Matthias Sammer|de|BVB,INT,VFB||CL,EM|BVB,VFB
Nwankwo Kanu||ARS,INT||CL
Arne Friedrich|de|WOB
Rayan Cherki|fr|MCI
Ricardo Rodríguez||ACM,WOB|Ricardo Rodriguez|DFB
Guido Buchwald|de|VFB||WM
Wes Brown|gb-eng|MUN||CL
Ben Foster|gb-eng|MUN
Manuel Almunia|es|ARS
Kobbie Mainoo|gb-eng|MUN
Phillip Cocu|nl|BAR
Niklas Süle|de|BVB,FCB||CL,DFB||SGE
Alexander Sørloth||ATM,RBL
Mario Pašalić|hr|ACM,ASM,CHE
Nabil Fekir|fr|||WM
Federico Bernardeschi|it|JUV||EM
Felix Magath|de|HSV||CL,DFB,EM|FCB,HSV,S04,SGE,SVW,VFB,WOB
Christian Panucci|it|ACM,ASM,CHE,INT,RMA,ROM||CL
Dani Ceballos|es|ARS,RMA||CL
Eduardo Alves da Silva|hr|ARS|Eduardo da Silva
Philippe Senderos||ACM,ARS
Aliaksandr Hleb||ARS,BAR,VFB,WOB|Aljaksandr Hleb
Alex Song||ARS,BAR
Mauro Camoranesi|it|JUV,VFB||WM
Jerzy Dudek|pl|LIV,RMA||CL
Mathieu Debuchy|fr|ARS
Seydou Keita||BAR,ROM||CL
Alberto Aquilani|it|ACM,JUV,LIV,ROM
Sami Hyypiä||LEV,LIV||CL|LEV
José María Gutiérrez|es|RMA|Guti|CL
Joey Barton|gb-eng|MCI
Zinho|br|||WM
Dayot Upamecano|fr|FCB,RBL||DFB
Jairzinho|br|||WM
Kurt Zouma|fr|CHE||CL
David Seaman|gb-eng|ARS,MCI
Ademola Lookman||ATM,RBL
Ben Chilwell|gb-eng|CHE||CL
Andy Cole|gb-eng|ARS,MCI,MUN|Andrew Cole|CL
Wout Weghorst|nl|MUN,WOB
Michy Batshuayi|be|BVB,CHE,SGE
Ferland Mendy|fr|RMA||CL||PSG
Fatih Terim|tr||||ACM
Erik ten Hag|nl||||FCB,LEV,MUN
Siniša Mihajlović||INT,ROM||CL|ACM
Marc Bartra|es|BAR,BVB||CL,DFB
Rodrigo Palacio|ar|INT
Luciano Spalletti|it||||INT,JUV,NAP,ROM
Nikola Kalinić|hr|ACM,ATM,ROM
Didi|br|RMA||WM
Lucas Moura|br|PSG,TOT
César Luis Menotti|ar|||WM|ATM,BAR
Jô|br|MCI
Niclas Füllkrug|de|ACM,BVB,SVW
Gerardo Martino|ar||||BAR
Maurizio Sarri|it||||CHE,JUV,NAP
Šime Vrsaljko|hr|ATM,INT
Anatolij Tymoschtschuk||FCB|Anatolii Tymoshchuk|CL,DFB
Uwe Bein|de|HSV,SGE||WM
Paco Alcácer|es|BAR,BVB
Pablo Sarabia|es|PSG||||RMA
Sardar Azmoun||LEV,ROM
Ryan Gravenberch|nl|FCB,LIV
Ronald Araújo|uy|BAR,LIV
Kamil Glik|pl|ASM||||RMA
Noni Madueke|gb-eng|ARS,CHE||||TOT
Vitinha|pt|PSG||CL
Nacer Chadli|be|ASM,TOT
Dante|br|BMG,FCB,WOB||CL,DFB|FCB
Nílton Santos|br|||WM
Gianfranco Zola|it|CHE,NAP|||CHE
Torsten Frings|de|BVB,FCB,SVW||DFB
Angelos Charisteas||LEV,S04,SVW|Aggelos Charisteas|DFB,EM
Thomas Lemar|fr|ASM,ATM||WM
André Silva|pt|ACM,RBL,SGE,SVW||DFB
Oliver Bierhoff|de|ACM,ASM,BMG,HSV||EM
Marcell Jansen|de|BMG,FCB,HSV||DFB
Corentin Tolisso|fr|FCB||CL,DFB,WM
Vedad Ibišević||PSG,S04,VFB
Lucas Torreira|uy|ARS,ATM
Patrik Schick||LEV,RBL,ROM||DFB
Mike Maignan|fr|ACM,PSG
Massimo Ambrosini|it|ACM||CL||ROM
Daniel Güiza|es||Daniel González Güiza|EM||BAR
Carlos Alberto Parreira|br|||WM
Yohan Cabaye|fr|PSG
Khalid Boulahrouz|nl|CHE,HSV,VFB
Vincenzo Iaquinta|it|JUV||WM
Marcus Thuram|fr|BMG,INT
Robert Green|gb-eng|CHE
Juan Francisco Torres|es|ATM,RMA|Juanfran Torres/Juanfran|EM
André Villas-Boas|pt||||CHE,INT,TOT
Alessandro Costacurta|it|ACM||CL
Rinus Michels|nl|||CL,EM|BAR,LEV
Marc Overmars|nl|ARS,BAR||CL
Fabio Grosso|it|INT,JUV||WM
Demetrio Albertini|it|ACM,ATM,BAR||CL
Claudio Caniggia|ar|ROM
Stevan Jovetić||ASM,INT,MCI
Tony Adams|gb-eng|ARS
Jürgen Kohler|de|BVB,FCB,JUV||CL,EM,WM
Guillermo Stábile|ar|NAP
Ivan Strinić|hr|ACM,NAP
Luiz Gustavo|br|FCB,WOB||CL,DFB
Loris Karius|de|LIV,S04||||MCI,VFB
Alcides Ghiggia|uy,it|ACM,ROM||WM
Jon Andoni Goikoetxea|es|BAR||CL
Matheus Cunha|br|ATM,MUN,RBL
Fernando Santos|pt|||EM
Müller|br|||WM
Arthur Melo|br|BAR,JUV,LIV|Arthur
Davide Astori|it|ACM,ROM
Alberto Moreno|es|LIV||CL
Louis Saha|fr|MUN,TOT||CL
Hugo Sánchez||ATM,RMA
Francisco Gento|es|RMA|Paco Gento|CL
André Gomes|pt|BAR||EM
José Callejón|es|NAP,RMA
Yasuhiko Okudera||SVW||DFB
Eric García|es|BAR,MCI||WM
Jay-Jay Okocha||PSG,SGE
Christian Abbiati|it|ACM,ATM,JUV
Gabriel Heinze|ar|MUN,PSG,RMA,ROM
Leandro Trossard|be|ARS
Leonardo Spinazzola|it|JUV,NAP,ROM||EM
Manu Trigueros|es|BAR
Thorgan Hazard|be|BMG,BVB||DFB||CHE
Piotr Zieliński|pl|INT,NAP
Saúl Ñíguez|es|ATM,CHE|Saúl|||RMA
João Neves|pt|PSG||CL
Fermín López|es|BAR||EM
Wynton Rufer||SVW||DFB
Giovanni Di Lorenzo|it|NAP||EM
Adama Traoré|es|BAR||CL
Jan Koller||ASM,BVB
Roque Santa Cruz|es|FCB,MCI||DFB
Lars Bender|de|LEV
Kevin Kuranyi|de|S04,VFB|Kevin Kurányi
Łukasz Piszczek|pl|BVB||DFB|BVB
Marcel Schmelzer|de|BVB||DFB
Robin Gosens|de|INT,S04
Paolo Guerrero||FCB,HSV
Ernst Happel||||CL,DFB|HSV
Thomas Partey||ARS,ATM
Joe Gomez|gb-eng|LIV||CL
Nathan Aké|nl|CHE,MCI||CL
José Pedro Cea|uy||Pedro Cea|WM
Kakha Kaladze||ACM|Kacha Kaladse|CL
Iván Zamorano||INT,RMA
Dwight Yorke||MUN||CL
Mirko Vučinić||JUV,ROM
Steven Pienaar||BVB,TOT
Abou Diaby|fr|ARS||||PSG
Ramires|br|CHE||CL
Harry Kewell||LIV||CL
Nicolás Burdisso|ar|INT,ROM
Wayne Bridge|gb-eng|CHE,MCI
Michael Bradley||BMG,ROM
Stipe Pletikosa|hr|TOT
Geoff Hurst|gb-eng|||WM|CHE
Mark Hughes||BAR,CHE,FCB,MUN|||MCI
Emerson|br|ACM,JUV,LEV,RMA,ROM
Sylvain Wiltord|fr|ARS||EM
Roberto Soldado|es|RMA,TOT
Zvonimir Boban|hr|ACM||CL
Goran Pandev||INT,NAP||CL
Diogo Dalot|pt|ACM,MUN
Noussair Mazraoui||FCB,MUN
Luis Suárez|es|BAR,INT||CL,EM|INT
Cristian Romero|ar|ATM,JUV,TOT||WM
Alphonse Aréola|fr|PSG,RMA|Alphonse Areola|WM
Eberechi Eze|gb-eng|ARS
Christian Karembeu|fr|RMA||CL,EM,WM
Benjamin Mendy|fr|ASM,MCI||WM
Roberto Donadoni|it|ACM||CL|NAP
Silvio Piola|it|JUV||WM
Vincenzo Montella|it|ROM|||ACM,ROM
Robert Prosinečki|hr|BAR,RMA||CL
Vavá|br|ATM||WM
Simone Inzaghi|it||||INT
Sandro Mazzola|it|INT||CL,EM
Julian Brandt|de|BVB,LEV||DFB||WOB
Ante Rebić|hr|ACM,RBL,SGE||DFB
Antonio Candreva|it|INT,JUV
Luizão|br|||WM
Diego Lugano|uy|PSG
Emilio Butragueño|es|RMA
Marcos Alonso|es|BAR,CHE,RMA|Marcos Alonso Mendoza|CL
Edmundo|br|NAP
Franz Josef Strauß|de|FCB
Andrea Belotti|it|ROM||EM
Richard Witschge|nl|BAR
Alex Sandro|br|JUV
Karim Adeyemi|de|BAR,BVB||||FCB
Thomas Hitzlsperger|de|VFB,WOB||||FCB
Joël Matip||LIV,S04|Joel Matip|CL,DFB
Jérémy Doku|be|MCI
Charles De Ketelaere|be|ACM
Josko Gvardiol|hr|MCI,RBL|Joško Gvardiol|DFB
Niko Kranjčar|hr|TOT
Hugo Almeida|pt|SVW||DFB
Endrick|br|RMA
Nico Paz|ar|RMA||CL
Diego Benaglio||ASM,VFB,WOB||DFB
Grzegorz Krychowiak|pl|PSG
Wissam Ben Yedder|fr|ASM
Allan Simonsen||BAR,BMG
Mehmet Scholl|de|FCB||CL,DFB,EM|FCB
Andreas Möller|de|BVB,JUV,S04,SGE||CL,DFB,EM,WM
Kevin Großkreutz|de|BVB,VFB||DFB,WM
Fabian Delph|gb-eng|MCI
Rafinha|br|FCB,S04||CL,DFB
Craig Bellamy||LIV,MCI
Raymond Domenech|fr|PSG
Ko Itakura||BMG,MCI,S04|Kō Itakura
Stewart Downing|gb-eng|LIV
Jon Dahl Tomasson||ACM,VFB||CL
Simone Pepe|it|JUV,ROM
Roy Hodgson|gb-eng||||INT,LIV
Álvaro Recoba|uy|INT
Denis Suárez|es|ARS,BAR,MCI|Denís Suárez
Cristian Chivu||INT,ROM||CL|INT
Tiago|pt|ATM,CHE,JUV|Tiago Mendes
Scott Parker|gb-eng|CHE,TOT
Christopher Nkunku|fr|ACM,CHE,PSG,RBL||DFB
Valon Behrami||HSV,NAP
Morgan De Sanctis|it|ASM,JUV,NAP,ROM
Nahuel Molina|ar|ATM,ROM||WM
Harry Redknapp|gb-eng||||TOT
Francesco Toldo|it|ACM,INT
Justin Kluivert|nl,fr|RBL,ROM
Igor Tudor|hr|JUV|||JUV,TOT
Moise Kean|it|JUV,PSG
Esteban Granero|es|RMA
Gaizka Mendieta|es|BAR
Cláudio Taffarel|br|||WM|LIV
Cesare Maldini|it|ACM||CL|ACM
Gaetano Scirea|it|JUV||CL,WM
Lucas Paquetá|br|ACM
Mamadou Sakho|fr|LIV,PSG
Andoni Iraola|es||||LIV
Enzo Maresca|it|JUV|||CHE,MCI|ACM
Juan Schiaffino|uy,it|ACM,ROM|Juan Alberto Schiaffino|WM
Renato Augusto|br|LEV
Nicolás Tagliafico|ar|||WM
Asmir Begović||ACM,CHE
Marco Borriello|it|ACM,JUV,ROM
Bernd Schuster|de|ATM,BAR,LEV,RMA||EM|RMA
Wolfgang Overath|de|||DFB,WM
Lassana Diarra|fr|ARS,CHE,PSG,RMA
Basile Boli|fr|ASM||CL
Deniz Undav|de|VFB||DFB||SVW
Sergiño Dest||ACM,BAR
Bruno Guimarães|br|ARS
Gerónimo Rulli|ar|MCI||WM
Randal Kolo Muani|fr|JUV,PSG,SGE,TOT|Randal Kolo
Christian Benteke|be|LIV
Mason Greenwood|gb-eng|MUN
Aleix Vidal|es|BAR||||RMA
Xavi Simons|nl|PSG,RBL,TOT||||BAR
Folarin Balogun||ARS,ASM
Alejandro Balde|es|BAR|Alejandro Baldé
David James|gb-eng|LIV,MCI
Christoph Kramer|de|BMG,LEV||WM
Rogério Ceni|br|||WM
Massimo Oddo|it|ACM,FCB,NAP||CL,WM|ACM
Joselu|es|RMA,SGE||CL,EM
Dejan Savićević||ACM||CL
Sebastian Kehl|de|BVB||DFB
Christoph Metzelder|de|BVB,RMA,S04||DFB
Clément Lenglet|fr|ATM,BAR,TOT
Naby Keïta||LIV,RBL,SVW||CL
José Manuel Pinto|es|BAR
Yossi Benayoun||ARS,CHE,LIV
Shaun Wright-Phillips|gb-eng|CHE,MCI
Gabriel Milito|ar|BAR
Roberto Di Matteo|it|CHE||CL|CHE,S04
Exequiel Palacios|ar|LEV||DFB,WM
Gregory van der Wiel|nl|PSG
Theofanis Gekas||LEV,SGE
Simão Sabrosa|pt|ATM,BAR|Simão
Mateja Kežman||ATM,CHE,PSG
Mathieu Flamini|fr|ACM,ARS
Brian Clough|gb-eng|||CL
Brian Laudrup||ACM,CHE,FCB||CL,EM
Andoni Zubizarreta|es|BAR||CL
Jaap Stam|nl|ACM,MUN||CL
Phil Neville|gb-eng|MUN|||MUN
Pauleta|pt|PSG
Giampaolo Pazzini|it|ACM,INT
Lucas Leiva|br|LIV
Jimmy Floyd Hasselbaink|nl|ATM,CHE
Simone Perrotta|it|JUV,ROM||WM
Marco Amelia|it|ACM,CHE,ROM||WM
Santiago Cañizares|es|RMA
Florian Thauvin|fr|||WM
Edmílson|br|BAR||CL,WM
Eduardo dos Reis Carvalho|pt|CHE|Eduardo Carvalho|EM
Lorik Cana|fr|PSG
Luis de la Fuente|es|||EM,WM
Marc Guéhi|gb-eng|CHE,MCI
Rafinha Alcántara|br,es|BAR,INT,PSG|Rafinha/Rafinha/Rafael Alcántara|CL
Fernando Morientes|es|ASM,LIV,RMA||CL
Marcel Sabitzer||BVB,FCB,MUN,RBL
Cédric Soares|pt|ARS,INT||EM
Edílson|br||Edílson Capetinha|WM
Emil Forsberg||RBL||DFB
Mousa Dembélé|be|TOT
Antony|br|MUN|Antony dos Santos
Martín Zubimendi|es|ARS||EM,WM
Benjamin Šeško||MUN,RBL
Djibril Sidibé|fr|ASM||WM
Giampiero Boniperti|it|JUV
Sebastian Haller||BVB,SGE|Sébastien Haller|DFB
Malo Gusto|fr|CHE
Valdo|br|PSG
Arne Slot|nl||||LIV
Stefan Kießling|de|LEV
Ángel Correa|ar|ATM||WM
Kenan Yıldız|tr|JUV||||FCB
Tomislav Marić|hr,de|BMG,WOB|||VFB
Loïc Rémy|fr|CHE
Marko Pjaca|hr|JUV,S04
Roy Makaay|nl|FCB||DFB
Ivan Klasnić|hr|SVW||DFB
Hasan Salihamidžić||FCB,HSV,JUV,WOB||CL,DFB
Andreas Köpke|de|SGE||EM,WM
Ron-Robert Zieler|de|MUN,VFB||WM
Leo Beenhakker|nl||||RMA
Dominik Livaković|hr|BAR
Sergio Canales|es|RMA|Sergio Canales Madrazo
Marek Jankulovski||ACM,NAP||CL
Gilmar Rinaldi|br|INT||WM
Matthew Upson|gb-eng|ARS
Matt Busby||LIV,MCI||CL|MUN
Antônio Carlos Zago|br|ROM
Giovani Lo Celso|ar,it|PSG,TOT
Alex Rodrigo Dias da Costa|br|ACM,CHE,PSG|Alex
Míchel Salgado|es|RMA||CL
Cesare Prandelli|it|JUV||CL|ROM
Suso|es|ACM,LIV
Carlos Soler|es|PSG
Andrij Lunin||RMA|Andriy Lunin|CL
Émerson Leão|br|||WM
Mattéo Guendouzi|fr|ARS||||PSG
Édouard Mendy||CHE||CL
Federico Balzaretti|it|JUV,ROM
Vítor Baía|pt|BAR||CL
Kwadwo Asamoah||INT,JUV
Alf Ramsey|gb-eng|TOT||WM
Paul Ince|gb-eng|INT,LIV,MUN
José Nasazzi|uy|||WM
Jorge Burruchaga|ar|||WM
Diego López|es|ACM,RMA||CL
Claudio Gentile|it|JUV||WM
Miranda|br|ATM,INT|João Miranda
Carles Rexach|es|BAR|||BAR
Ruben Amorim|pt||Rúben Amorim||ACM,MUN
Thiago Neves|br|HSV
Rodrigo|es|RMA
Simone Zaza|it|JUV
Willy Caballero|ar|CHE,MCI|Wilfredo Caballero|CL
Willy Sagnol|fr|ASM,FCB||CL,DFB|FCB
Manuel Agudo Durán|es|BAR,MCI|Nolito
Fábio Simplício|br|ROM
Mychajlo Mudryk||CHE,TOT|Mykhailo Mudryk
Gonçalo Ramos|pt|ACM,PSG||CL
Helmut Rahn|de|||DFB,WM
José Altafini|br,it|ACM,JUV,NAP||CL,WM
João Mário|pt|INT||EM
Nathaniel Clyne|gb-eng|LIV
Yussuf Poulsen||HSV,RBL||DFB
Alessio Romagnoli|it|ACM,ROM
Adriano Correia Claro|br|BAR|Adriano Correia|CL
Moacir Rodrigues dos Santos|br|ATM|Moacir Rodrigues Santos
Tim Wiese|de|SVW||DFB||LEV
Pierre-Emile Højbjerg||FCB,S04,TOT|Pierre Emile Højbjerg|DFB
Warren Zaïre-Emery|fr|PSG||CL
Alejandro Garnacho|ar|CHE,MUN||||ATM
Asier Illarramendi|es|RMA||CL
Davy Klaassen|nl|INT,SVW
Morgan Schneiderlin|fr|MUN
Adnan Januzaj|be|BVB,MUN
Oliver Neuville|de|BMG,LEV
Thomas Häßler|de|BVB,JUV,ROM||EM,WM
Munir El Haddadi|es|BAR||CL
Malcom|br|BAR
Juan Bernat|es|FCB,PSG||DFB
Daniel Parejo|es|RMA|Dani Parejo
Sébastien Squillaci|fr|ARS,ASM
Marcos Senna|es|||EM
Juan|br|LEV,ROM
Christian Poulsen||JUV,LIV,S04
Andreas Isaksson||JUV,MCI
Kalvin Phillips|gb-eng|MCI||CL
Walter Gargano|uy|INT,NAP
José Bosingwa|pt|CHE||CL
Sebastian Giovinco|it|JUV
Fábio|br|MUN|Fabio
Darren Bent|gb-eng|TOT
Johan Djourou||ARS,HSV
Fabricio Coloccini|ar|ACM,ATM
Ludovic Giuly|fr|ASM,BAR,PSG,ROM||CL
Stefan Savić||ATM,MCI
Fábio Santos Romeu|br,pt|ASM|Fábio Santos
Juliano Belletti|br|BAR,CHE||CL,WM
Donyell Malen|nl|BVB,ROM||||ARS
Gabriel Magalhães|br|ARS|Gabriel
Gilmar|br|||WM
Robin Le Normand|es|ATM||EM
Duncan Edwards|gb-eng|MUN
Paulino Alcántara|es|BAR
Aaron Ramsdale|gb-eng|ARS
Omar Marmoush||MCI,SGE,TOT,VFB,WOB
Arrigo Sacchi|it|||CL|ACM,ATM
Fernando Redondo|ar|ACM,RMA||CL
Aldair|br|ROM||WM
Bert van Marwijk|nl||||BVB,HSV
Vincent Candela|fr|ROM||EM,WM
Márcio Amoroso|br|ACM,BVB
Mario Yepes||ACM,PSG
Tostão|br|||WM
Sebastián Coates|uy|LIV
Ian Wright|gb-eng|ARS
Marco Tardelli|it|INT,JUV||CL,WM|INT
Enzo Bearzot|it|INT||WM
Jack Charlton|gb-eng|||WM
Cristian Rodríguez|uy|ATM,PSG
Bob Paisley|gb-eng|LIV||CL|LIV
José Leandro Andrade|uy|||WM
Alberto Zaccheroni|it|ACM|||ACM,INT,JUV
Timothy Weah||JUV,PSG
Alessandro Altobelli|it|INT,JUV||WM
Domenico Berardi|it|JUV||EM
Gerard Deulofeu|es|ACM,BAR
Tom Heaton|gb-eng|MUN
Cenk Tosun|tr,de|SGE
Milan Badelj|hr|HSV
Günter Netzer|de|BMG,RMA||DFB,EM,WM
Stefan Effenberg|de|BMG,FCB,WOB||CL,DFB
Baltazar Maria de Moráis Junior|br|ATM|Baltazar
Jay Bothroyd|gb-eng|ARS
Uwe Rahn|de|BMG,SGE
Wim Jansen|nl|||CL
Hugo Campagnaro|ar|INT,NAP
Sigfried Held|de|BVB||EM|S04
Jesé|es|PSG,RMA|Jesé Rodríguez|CL
Otto Rehhagel|de|||DFB,EM|BVB,FCB,SVW
Tinga|br|BVB
Toninho Cerezo|br|ROM
Michael Dawson|gb-eng|TOT
Antonio Cabrini|it|JUV||CL,WM
Wilfried Zaha|gb-eng|MUN
Fábio Júnior Pereira|br|ROM|Fábio Júnior
Erik Durm|de|BVB,SGE||DFB,WM
Milan Škriniar||INT,PSG
Ronaldão|br||Ronaldo Rodrigues de Jesus|WM
Fred|br|MUN
Francisco Conceição|pt|JUV
Nicolas Jackson||CHE,FCB||DFB
Piero Hincapié||ARS,LEV||DFB
Mariano||RMA|Mariano Díaz|CL
Gerald Asamoah|de|S04||DFB|S04
Joan García|es|BAR|Joan Garcia|WM
Joris Mathijsen|nl|HSV
Yan Diomande||RBL,RMA|Yan Diomandi
Hans Gillhaus|nl|||CL
Óscar Tabárez|uy||||ACM
Hans-Jörg Butt|de|FCB,HSV,LEV|Hans Jörg Butt|DFB
Ricardo Costa|pt|WOB
Zvjezdan Misimović||FCB,WOB||DFB
Mathew Ryan||ARS,ROM
Neven Subotić||BVB||DFB
Sven Bender|de|BVB,LEV||DFB|BVB
Mikaël Silvestre|fr|ARS,INT,MUN,SVW||CL
Emanuele Giaccherini|it|JUV,NAP
Álvaro Pereira|uy|INT
Filip Kostić||HSV,JUV,SGE,VFB
Oriol Romeu|es|BAR,CHE,VFB
Alessandro Bastoni|it|INT||EM
Merih Demiral|tr|JUV
Frank Lebœuf|fr|CHE|Frank Leboeuf|EM,WM
Walter Zenga|it|INT
Jefferson Farfán||S04||DFB
Manuel Pellegrini|||||MCI,RMA
Ricardo Zamora|es|BAR,RMA|||ATM
Jimmy Greaves|gb-eng|ACM,CHE,TOT||WM||BVB
Pedro Neto|pt|CHE
William Carvalho|pt|||EM
John Charles||JUV,ROM
Nils Liedholm||ACM|||ACM,ROM
Angelo Ogbonna|it|JUV
Jack Butland|gb-eng|MUN
Adam Ljajić||INT,ROM|Adem Ljajić
Raúl García|es|ATM
Sérgio Conceição|pt|INT||CL|ACM
Vittorio Pozzo|it|||WM|ACM
Federico Fazio|ar|ROM,TOT
Péter Gulácsi||LIV,RBL||DFB
Gabi|es|ATM|Gabriel Fernández Arena
Admir Mehmedi||LEV,WOB
Leopoldo Luque|ar|||WM
Callum Hudson-Odoi|gb-eng|CHE,LEV||CL
Pedro Porro|es|MCI,TOT||WM||BAR
Steven Nzonzi|fr|ROM||WM||PSG
Antonio Adán|es|ATM,RMA
Rade Bogdanović||ATM,SVW||DFB
Andrej Panadić|hr|HSV
Roman Bürki||BVB||DFB
Émerson Palmieri|it|CHE,ROM|Emerson Palmieri/Emerson|CL,EM
Jurriën Timber|nl|ARS
Franco Armani|ar|||WM
Nico Schlotterbeck|de|BVB
Rasmus Højlund||MUN,NAP
Ned Zelic||BVB,SGE
Waldemar Aureliano de Oliveira Filho|br|FCB|Mazinho Oliveira/Mazinho
Tin Jedvaj|hr|LEV,ROM
Michael Keane|gb-eng|MUN
Bodo Illgner|de|RMA||CL,WM
Alejandro Grimaldo|es|ATM,LEV|Álex Grimaldo|DFB,EM,WM||BAR
Álex Baena|es|ATM||EM,WM
Riccardo Calafiori|it|ARS,ROM
Iñigo Martínez|es|BAR
John Barnes|gb-eng|LIV
Diego|br|ATM,JUV,SVW,WOB|Diego Ribas da Cunha|DFB
Dean Huijsen|es|JUV,RMA,ROM
Hakan Yakin||PSG,VFB|Hakan Yakın
Helmut Schön|de|||DFB,EM,WM
Alex Telles|br|INT,MUN
Ayoze Pérez|es|||EM
Cristian Zaccardo|it|ACM,WOB||WM
Danijel Pranjić|hr|FCB||DFB
Jean-Marie Pfaff|be|FCB||DFB
Nelson Valdez||BVB,SGE,SVW||DFB
Toni Schumacher|de|BVB,FCB,S04||DFB,EM
Klaus Augenthaler|de|FCB||DFB,WM|FCB,LEV,WOB
Simon Rolfes|de|LEV,SVW||DFB
Gonçalo Guedes|pt|PSG
Jesús Vallejo|es|RMA,SGE||CL
Joubert Araújo Martins|br|NAP|Beto
Ramon Menezes Hubner|br|LEV|Ramon Menezes
Hwang Hee-chan||HSV,RBL,S04||DFB
Anthony Réveillère|fr|NAP
Eljero Elia|nl|HSV,JUV,SVW
Felipe Melo|br|INT,JUV
Júlio Baptista|br|ARS,RMA,ROM
Matías Vecino|uy|INT
Robbie Fowler|gb-eng|LIV,MCI
Martin Petrow||ATM,MCI,WOB|Martin Petrov
Elano|br|MCI
Tranquillo Barnetta||LEV,S04,SGE
Michel Vorm|nl|TOT
Christian Corrêa Dionisio|br|PSG|Christian Corrêa Dionísio
Antonio Nocerino|it|ACM,JUV
Maxwell|br|BAR,INT,PSG||CL
Albert Riera|es|LIV,MCI|||SGE
Joleon Lescott|gb-eng|MCI
Petr Jiráček||HSV,WOB
Alex Meret|it|NAP||EM
Emre Mor|tr|BVB||DFB
Giuseppe Rossi|it|MUN
Predrag Mijatović||RMA||CL
Tammy Abraham|gb-eng|ACM,CHE,ROM||CL
Fikayo Tomori|gb-eng|ACM,CHE
Brad Friedel||LIV,TOT
Fabio Borini|it|ACM,CHE,LIV,ROM
Martín Montoya|es|BAR,INT
Emir Spahić||HSV,LEV
Eljif Elmas||NAP,RBL
Gonzalo Montiel|ar|||WM
Ronald de Boer|nl|BAR||CL
Ezri Konsa|gb-eng|ARS
Boudewijn Zenden|nl|BAR,CHE,LIV
Robert Kovač|hr|BVB,FCB,JUV,LEV||DFB|ASM,BVB,FCB,SGE,WOB
Éderzito António Macedo Lopes|pt||Éder|EM
Dean Henderson|gb-eng|MUN
Angelo Peruzzi|it|INT,JUV,ROM||CL,WM
Jean Tigana|fr|||EM|ASM
László Kubala|es|BAR|||BAR
Vágner Love|br|ASM
Ryan Bertrand|gb-eng|CHE||CL
Bryan Robson|gb-eng|MUN
Weston McKennie||JUV,S04
Francisco Javier García|es|MCI,RMA|Javi García
Kevin Strootman|nl|ROM
José Antonio Camacho|es|RMA|||RMA
Gianluca Pagliuca|it|INT
Luis Monti|ar,it|JUV||WM|JUV
Héctor Castro|uy|||WM
Kazimierz Deyna|pl|MCI
Teun Koopmeiners|nl|JUV
Bryan Cristante|it|ACM,ROM||EM
Nicolás González|ar|ATM,JUV,VFB
Paolo Di Canio|it|ACM,JUV,NAP
Conor Gallagher|gb-eng|ATM,CHE,TOT
Jürgen Grabowski|de|SGE||DFB,EM,WM|SGE
Juan Jesus|br|INT,NAP,ROM
Frank Ordenewitz|de|HSV,SVW
Martin Dúbravka||MUN,TOT
Isaac Cuenca|es|BAR
Míchel|es|RMA|||RMA
Eliaquim Mangala|fr|MCI
Sebastian Rudy|de|FCB,S04,VFB
Sven Ulreich|de|FCB,HSV,VFB||CL,DFB
Martin Harnik|de|HSV,SVW,VFB
Antonio de la Cruz|es|BAR|||BAR
Morgan Rogers|gb-eng|CHE||||MCI
Jeremie Frimpong|nl|LEV,LIV||DFB||MCI
Steven Zuber||SGE,VFB
Michael Rummenigge|de|BVB,FCB||DFB
Giacomo Bonaventura|it|ACM
Luiz Adriano|br|ACM
Danilo Pereira|pt|PSG|Danilo Luís Hélio Pereira|EM
Tim Borowski|de|FCB,SVW||DFB
Mattia Perin|it|JUV
Thomas Delaney||BVB,SVW||DFB
Papu Gómez|ar|||WM
Elliot Anderson|gb-eng|MCI|Elliott Anderson
Alen Halilović|hr|ACM,BAR,HSV
Keita Baldé||ASM,INT|Keita Balde|||BAR
Tiemoué Bakayoko|fr|ACM,ASM,CHE,NAP
Piotr Trochowski|de|FCB,HSV
Lucas Barrios||BVB||DFB
René Adler|de|HSV,LEV
Robert Huth|de|CHE
Clemens Fritz|de|LEV,SVW||DFB
Marcos Acuña|ar|||WM
James Maddison|gb-eng|TOT
Ruben Loftus-Cheek|gb-eng|ACM,CHE
Borja Iglesias|es|LEV||DFB,WM
Alexander Manninger||ARS,JUV,LIV
Lorenzo Pellegrini|it|ROM
Robert Andrich|de|LEV||DFB
Federico Dimarco|it|INT
Geremi||CHE,RMA|Geremi Njitap
Ledley King|gb-eng|TOT
Federico Macheda|it|MUN,VFB
Micah Richards|gb-eng|MCI
Edson Braafheid|nl|FCB||DFB
Park Chu-young||ARS,ASM
Christian Maggio|it|NAP
Krzysztof Piątek|pl|ACM
Andrij Woronin||BMG,LEV,LIV|Andriy Voronin
Paul Robinson|gb-eng|TOT
Matteo Pessina|it|ACM||EM
Alan Smith|gb-eng|MUN
Tomáš Ujfaluši||ATM,HSV
Daniele Bonera|it|ACM||CL|ACM
Steve Finnan||LIV||CL
Ebi Smolarek|pl|BVB
José Enrique|es|LIV
José Fonte|pt|||EM
Martin Kelly|gb-eng|LIV
Gérson de Oliveira Nunes|br||Gérson|WM
Kim Min-jae||FCB,NAP
Maniche|pt|ATM,CHE,INT||CL
Steve McManaman|gb-eng|LIV,MCI,RMA||CL
Jordi Cruyff|nl|BAR,MUN
Scott Carson|gb-eng|LIV,MCI||CL
Juan Foyth|ar|TOT||WM
Gaël Kakuta|fr|CHE
Martin O’Neill||MCI|Martin O'Neill|CL
Joan Laporta|es|BAR
Pat Jennings||ARS,TOT
Sylvinho|br|ARS,BAR,MCI||CL
Alain Giresse|fr|||EM|PSG
Jérémy Mathieu|fr|BAR||CL
Luigi Di Biagio|it|INT,ROM
Abdul Rahman Baba||CHE,S04|Baba Rahman
Héctor Scarone|uy|BAR,INT||WM|RMA
Dedryck Boyata|be|MCI
Ray Clemence|gb-eng|LIV,TOT||CL|TOT
Albin Ekdal||HSV,JUV
José Ely de Miranda|br||Zito|WM
Jonathan de Guzmán|nl|NAP,SGE||DFB
Sandro Tonali|it|ACM,TOT
Rickie Lambert|gb-eng|LIV
Robert Sánchez|es|CHE
Jonathan David||ATM,JUV
Harvey Elliott|gb-eng|LIV
Zé Roberto|br|FCB,HSV,LEV,RMA||DFB
Altay Bayındır|tr|MUN
Juan Musso|ar|ATM
Dejan Kulusevski||JUV,TOT
Sebastian Rode|de|BVB,FCB,SGE||DFB
Jannik Vestergaard||BMG,SVW
Lars Stindl|de|BMG
Mitchell Langerak||BVB,VFB||DFB
França|br|LEV|Françoaldo Sena de Souza
Giovanni Reyna||BMG,BVB|Gio Reyna|DFB
Gérald Passi|fr|ASM
Senne Lammens|be|MUN
Hugo Ekitiké|fr|LIV,PSG,SGE|Hugo Ekitike
Heiko Westermann|de|HSV,S04|||BAR
Nico O'Reilly|gb-eng|MCI|Nico O’Reilly
Kevin Volland|de|ASM,LEV
Diego Llorente|es|RMA,ROM
Dennis Aogo|de|HSV,S04,VFB
Christian Ziege|de|ACM,BMG,FCB,LIV,TOT||DFB,EM|BMG
Lee Kang-in||ATM,PSG||CL
Christophe Dugarry|fr|ACM,BAR||EM,WM
Heurelho Gomes|br|TOT
Dominic Solanke|gb-eng|CHE,LIV,TOT
Harry Winks|gb-eng|TOT
Andrés Palop|es|LEV||EM
Denílson Pereira Neves|br|ARS
Domenico Criscito|it|JUV
Mohamed Sissoko||JUV,LIV,PSG
Frédéric Kanouté|fr|TOT
Juan Pablo Sorín|ar|BAR,HSV,JUV,PSG||CL
Francisco Trincão|pt|BAR
Dario Šimić|hr|ACM,ASM,INT||CL
Sergio Reguilón|es|ATM,MUN,RMA,TOT
Quique Setién|es|ATM|||BAR
Ádám Szalai||S04||||RMA,VFB
Santiago Arias||ATM,LEV
Jeison Murillo||BAR,INT
Hal Robson-Kanu|gb-eng|ARS
Raimundo Orsi|ar,it|JUV||WM
Adrien Silva|pt|ASM||EM
David Neres|br|NAP
Gonzalo Castro|de|BVB,LEV,VFB||DFB
Douglas Luiz|br|JUV,MCI
Luis García|es|ATM,BAR,LIV||CL
Nicky Butt|gb-eng|MUN||CL
Javier Clemente|es||||ATM
Hiroki Itō||FCB,VFB||DFB
Helenio Herrera|ar,fr|||CL|ATM,BAR,INT,ROM
Urby Emanuelson|nl|ACM,ROM
Denílson|br||Denílson de Oliveira|WM
Sebastian Prödl||SVW||DFB
Denis Irwin||MUN||CL
Dino Baggio|it|INT,JUV
Steve Bruce|gb-eng|MUN
Marc Wilmots|be|S04||DFB|S04
Oscar Ruggeri|ar|RMA||WM
Fraser Forster|gb-eng|TOT
Giampiero Combi|it|JUV|Gianpiero Combi|WM
Franco Causio|it|INT,JUV||WM
Bruno Conti|it|ROM||WM|ROM
Carlos Bilardo|ar|||WM
Gregor Kobel||BVB,VFB
Alessandro Matri|it|ACM,JUV
Pablo Armero||ACM,NAP
Nuno Espírito Santo|pt|||CL|TOT
Steve Perryman|gb-eng|TOT
Quini|es|BAR
Tijjani Reijnders|nl|ACM,MCI
David Ginola|fr|PSG,TOT
Diego Perotti|ar|ROM
Georg Schwarzenbeck|de|FCB||CL,DFB,EM,WM
Alessio Cerci|it|ACM,ATM,ROM
Mario Gavranović||S04||DFB
Alexis Saelemaekers|be|ACM,ROM
Pascal Groß|de|BVB
Cristian Tello|es|BAR
Graham Potter|gb-eng||||CHE
Ralf Rangnick|de|||DFB|MUN,RBL,S04,VFB|VFB
Marko Livaja|hr|INT
Serge Aurier||PSG,TOT
Giovanni Simeone|ar|NAP
Joshua Zirkzee|nl|FCB,MUN||CL,DFB
Diego Laxalt|uy,it|ACM,INT
Kiko Casilla|es|RMA||CL
Ørjan Nyland||RBL||DFB
Roberto Pereyra|ar|JUV
Yéremi Pino|es||Yéremy Pino/Yeremi Pino|WM
Álvaro Carreras|es|MUN,RMA|Álvaro Fernández/Álvaro Fernández Carreras|||CHE
Giuliano Simeone|ar|ATM
Guillermo Varela|uy|MUN,SGE||||RMA
Tita|br|LEV
Gabriel Barbosa|br|INT
Anthony Lopes|pt|||EM
Ubaldo Fillol|ar|ATM||WM
Dietmar Hamann|de|FCB,LIV,MCI||CL,DFB
Daniele Rugani|it|JUV
David Odonkor|de|BVB
Éder|it|INT
Francis Coquelin|fr|ARS
Bernardo Fernandes da Silva|br|FCB|Bernardo
Vlad Chiricheș||NAP,TOT
Konrad Laimer||FCB,RBL||DFB
Donny van de Beek|nl|MUN,SGE
Alou Diarra|fr|FCB,LIV
Thilo Kehrer|de|ASM,PSG,S04||||VFB
Benjamin Henrichs|de|ASM,LEV,RBL||DFB
Rob Holding|gb-eng|ARS
Gelson Fernandes||MCI,SGE|Gélson Fernandes|DFB
Carles Aleñá|es|BAR
Fábio Aurélio|br|LIV
Kostas Tsimikas||LIV,ROM
Hideraldo Luiz Bellini|br||Hilderaldo Bellini|WM
Juande Ramos|es||||BAR,RMA,TOT
Vito Mannone|it|ARS,ASM
Gérard Houllier|fr||||LIV,PSG
Glenn Hoddle|gb-eng|ASM,CHE,TOT|||CHE,TOT
Georgios Seitaridis||ATM|Giourkas Seitaridis|EM
Rubén Baraja|es|ATM
Alan Ball|gb-eng|ARS|Alan Ball Jr.|WM|MCI
Graeme Souness||LIV,TOT||CL|LIV
Vladimír Šmicer||LIV||CL
Tom Starke|de|FCB,HSV,LEV||CL,DFB
Mikel San José|es|||||LIV
Raí|br|PSG||WM
Kévin Gameiro|fr|ATM,PSG|Kevin Gameiro
Gordon Schildenfeld|hr|SGE
José Ernesto Sosa|ar|ACM,ATM,FCB,NAP|José Sosa|DFB
Jonjo Shelvey|gb-eng|LIV
Angelo Schiavio|it|||WM
Gianluca Pessotto|it|JUV||CL||ACM
Mariano Andújar|ar|NAP
Ricardo Álvarez|ar|INT|Ricky Álvarez
John Toshack||LIV|||RMA
Radomir Antić|||||ATM,BAR,RMA
Adelino André Vieira de Freitas|pt|WOB|Vieirinha|DFB,EM
Max Morlock|de|||WM
Eduardo Salvio|ar|ATM
Germán Pezzella|ar|||WM
Bas Dost|nl|SGE,WOB||DFB
Rafael Tolói|it,br|ROM||EM
Youssoufa Moukoko|de|BVB
Lutsharel Geertruida|nl|RBL
Hans-Peter Briegel|de|||EM
Bernd Hölzenbein|de|SGE||DFB,WM
Amancio Amaro Varela|es|RMA|Amancio Amaro|CL,EM|RMA
Calum Chambers|gb-eng|ARS
Obdulio Jacinto Varela|uy||Obdulio Varela|WM
Riqui Puig|es|BAR
Davide Zappacosta|it|CHE,ROM
Francesco Acerbi|it|ACM,INT||EM
Antoni Ramallets|es|BAR
Jean-Clair Todibo|fr|BAR,S04
Youssouf Fofana|fr|ACM,ASM
Curtis Jones|gb-eng|INT,LIV
Felix Nmecha|de|BVB,MCI,WOB|Felix Kalu Nmecha
Markus Babbel|de|FCB,HSV,LIV,VFB||DFB,EM|VFB
Horst Köppel|de|BMG,VFB||EM|BMG,BVB,SGE
Serdar Tasci|de|FCB,VFB|Serdar Taşçı|DFB
João Pedro|br|CHE
Matteo Politano|it|INT,NAP,ROM
Jordan Veretout|fr|ROM
Geoffrey Kondogbia|fr|ASM,ATM,INT
Grégory Coupet|fr|ATM,PSG
Leander Dendoncker|be|NAP
Mickaël Landreau|fr|PSG
Julian Green||FCB,HSV,VFB||DFB
Nabil Bentaleb||S04,TOT
Diego Contento|de,it|FCB||CL,DFB
Julian Weigl|de|BMG,BVB||DFB
Jens Nowotny|de|LEV
Grafite|br|WOB
Gelson Martins|pt|ASM,ATM
Andreas Pereira|br|MUN
Mahmoud Dahoud|de|BMG,BVB,SGE,VFB||DFB
Layvin Kurzawa|fr|ASM,PSG
Guido Rodríguez|ar|||WM
Ainsley Maitland-Niles|gb-eng|ARS,ROM
Danny Drinkwater|gb-eng|CHE,MUN
Serhou Guirassy||BVB,VFB
Nadiem Amiri|de|LEV
Lucas Ocampos|ar|ACM,ASM
Cengiz Ünder|tr|ROM
Tyler Adams||RBL||DFB
Davide Calabria|it|ACM
Alexander Nübel|de|ASM,FCB,S04,VFB||DFB
Ismaël Bennacer|fr|ACM,ARS
Ali Karimi||FCB,S04||DFB
Enzo Scifo|be|ASM,INT
Cicinho|br|RMA,ROM
Axel Disasi|fr|ASM,CHE
Josip Drmić||BMG,HSV,LEV
Allan|br|NAP
Ethan Ampadu||CHE,RBL
Manuel Ugarte|uy|MUN,PSG
Jean-Alain Boumsong|fr|JUV
Udo Lattek|de|LEV||CL,DFB|BAR,BMG,BVB,FCB,S04|BAR,BMG,BVB,FCB
Josip Šimunić|hr|HSV
Carlos Gamarra||ATM,INT
Cosmin Contra||ACM,ATM
Iván Helguera|es|RMA,ROM||CL
Rolando Jorge Pires da Fonseca|pt|INT,NAP|Rolando
Ulf Kirsten|de|LEV||DFB|LEV
Juan Carlos Valerón|es|ATM
Maxi López|ar,it|ACM,BAR||CL
Johnny Rep|nl|||CL
Pablo Daniel Osvaldo|it,ar|INT,JUV,ROM|Dani Osvaldo
Ciro Ferrara|it|JUV,NAP||CL|JUV
Adrián López Álvarez|es|ATM|Adrián López
Héctor Cúper|ar||||INT
Luis Fernández|fr|PSG|Luis Fernandez|EM|PSG
Jordi Masip|es|BAR
Sam Johnstone|gb-eng|MUN
Stefan Reuter|de|BVB,FCB,JUV||CL,EM,WM
Luciano Vietto|ar|ATM
Gabriel Paletta|it|ACM,LIV
Pedro Petrone|uy|||WM
Matwei Jewgenjewitsch Safonow||PSG|Matvey Safonov|CL
Roger Hunt|gb-eng|LIV||WM
Horst Hrubesch|de|BVB,HSV||CL,EM|HSV,WOB
Trevoh Chalobah|gb-eng|CHE
Adrián Ramos||BVB||DFB
Enrique Ballestrero|uy|||WM
Pietro Rava|it|JUV||WM
Giancarlo Antognoni|it|||WM
Bernard Lacombe|fr|VFB||EM
Stefan Kuntz|de|||DFB,EM
Jack Cork|gb-eng|CHE
Taribo West||ACM,INT
Rainer Bonhof|de|BMG||DFB,EM,WM|BMG
Alfredo Foni|it|JUV||WM|INT,ROM
Zeki Çelik|tr|JUV,ROM|Mehmet Zeki Çelik
Emile Smith Rowe|gb-eng|ARS,RBL
Thiago Almada|ar|ATM||WM
Thomas Berthold|de|FCB,ROM,SGE,VFB||DFB,WM
Amauri|it,br|JUV,NAP
Wesley Fofana|fr|CHE
Roberto Bettega|it|JUV
Michael Gregoritsch||HSV,S04
Federico Fernández|ar|NAP
Lukas Hradecky||ASM,LEV,SGE|Lukáš Hrádecký|DFB
Cristian Ansaldi|ar|ATM,INT
Jonas Hofmann|de|BMG,BVB,LEV||DFB
Stefano Pioli|it|JUV|||ACM,INT
Óscar Mingueza|es|BAR
Nico González|es|BAR,MCI|Nicolás González Iglesias/Nico
Marc Pubill|es|ATM||WM
Aleksandar Pavlović|de|FCB||DFB
Fraizer Campbell|gb-eng|MUN,TOT
Gordon Milne|gb-eng|LIV
Gabriel Armando de Abreu|br|ARS,ATM|Gabriel Paulista
Michael Rensing|de|FCB,LEV||DFB
Bernd Schneider|de|LEV,SGE
Sebastian Boenisch|pl,de|LEV,S04,SVW||DFB
Karl-Heinz Riedle|de|BVB,LIV,SVW||CL,WM
Lukas Klostermann|de|RBL||DFB
Alessandro Schöpf||FCB,S04
Klaus Allofs|de|SVW||DFB,EM
Joaquín Correa|ar|INT
Vanja Milinković-Savić||NAP||||MUN
Çağlar Söyüncü|tr|ATM
Angeliño|es|MCI,RBL,ROM||DFB
Sotirios Kyrgiakos||LIV,SGE,WOB|Sotiris Kyrgiakos
Zoltán Czibor||BAR,ROM
Mahamadou Diarra||ASM,RMA
Armand Traoré|fr|ARS,JUV||||ASM
Doniéber Alexander Marangon|br|LIV,ROM|Doni
Billy Wright|gb-eng||||ARS
Waldemar Anton|de|BVB,VFB
Stephen Warnock|gb-eng|LIV
Lucas Pérez Martínez|es|ARS|Lucas Pérez|||ATM
Ryan Sessegnon|gb-eng|TOT
Salih Özcan|tr|BVB,WOB
Jeffrén|es|BAR|Jeffrén Suárez
Tom Huddlestone|gb-eng|TOT||||MUN
David Raum|de|RBL||DFB
Marten de Roon|nl|ROM
Royston Drenthe|nl|RMA
Mladen Petrić|hr|BVB,HSV
Jermaine Pennant|gb-eng|ARS,LIV
Jack Rodwell|gb-eng|MCI
Julio Cruz|ar|INT|Julio Ricardo Cruz
Aimé Jacquet|fr|||WM
Aron Winter|nl|INT||EM
Costinha|pt|ASM,ATM||CL
Les Ferdinand|gb-eng|TOT
Andrei Antanassowitsch Kantschelskis||MCI,MUN|Andrei Kanchelskis
Uli Stielike|de|BMG,RMA||DFB,EM
Sergio García de la Fuente|es|BAR|Sergio García|EM
Alen Bokšić|hr|JUV||CL
Gunnar Gren||ACM|||ACM,JUV
Ottmar Walter|de|||WM
Ron Atkinson|gb-eng||||ATM,MUN
Trevor Francis|gb-eng|MCI||CL
Reiss Nelson|gb-eng|ARS
Mazinho|br|||WM
Miguel Pérez Cuesta|es|NAP|Michu
Gabriele Oriali|it|INT||WM
Adrián|es|LIV
Francesco Graziani|it|ROM||WM
Kurt Hamrin||ACM,JUV,NAP||CL
Fulvio Collovati|it|ACM,INT,ROM||WM
Mario Basler|de|FCB,SVW||DFB,EM
Olaf Thon|de|FCB,S04||DFB,WM
Manfred Kaltz|de|HSV||CL,DFB,EM
Piet Keizer|nl|||CL
Herbert Wimmer|de|BMG||DFB,EM,WM
Mário Rui|pt|NAP,ROM
Bremer|br|JUV
Ashkan Dejagah|de|WOB
Santos Iriarte|uy|||WM
Daniel Bertoni|ar|NAP||WM
Matija Nastasić||MCI,S04
Hans Schäfer|de|||WM
Konstantinos Mavropanos||ARS,VFB
Tarcisio Burgnich|it|INT,JUV,NAP||CL,EM
Martin Peters|gb-eng|TOT||WM
Danny Ings|gb-eng|LIV
Timo Hildebrand|de|S04,SGE,VFB
Andros Townsend|gb-eng|TOT
Fredi Bobic|de|BVB,VFB||DFB,EM
Sergio Rico|es|PSG
Jakub Piotr Kiwior|pl|ARS|Jakub Kiwior
Strahinja Pavlović||ACM,ASM
Juan Esnáider|ar|ATM,JUV,RMA
Micky van de Ven|nl|TOT,WOB
Adam Johnson|gb-eng|MCI
Nick Woltemade|de|JUV,SVW,VFB||DFB
Armando Broja||CHE||||TOT
Willian Pacho||PSG,SGE||CL
Samuel Kuffour||FCB,ROM||CL,DFB
Matheus Nunes|pt|MCI
Mike Hanke|de|BMG,S04,WOB
James Trafford|gb-eng|MCI
Milos Kerkez||ACM,LIV
Jarell Quansah|gb-eng|LEV,LIV
Ethan Nwaneri|gb-eng|ARS,BVB
Víctor Muñoz|es|LIV,RMA||WM||BAR
Ludovic Magnin||SVW,VFB
Ayyoub Bouaddi|fr|MCI
Franco Mastantuono|ar|RMA
Joel Pohjanpalo||HSV,LEV
Kerim Alajbegović||JUV,LEV
Marco Di Vaio|it|ASM,JUV
Patrik Berger||BVB,LIV
Sepp Herberger|de|||WM|SGE
Rafael Ferreira Silva|pt||Rafa Silva|EM
Roberto Gagliardini|it|INT
Philipp Max|de|S04,SGE||||FCB
Ramy Bensebaini||BMG,BVB
Jason Denayer|be|MCI
Koen Casteels|be|SVW,WOB
Sandro Ramírez|es|BAR||CL
Borja Mayoral|es|RMA,ROM,WOB||CL
Roberto De Zerbi|it|ACM,NAP|||TOT
Carlo Cudicini|it|ACM,CHE,TOT
Tomás Rincón||HSV,JUV
Stefano Sensi|it|INT
Rubén de la Red|es|RMA|Rubén|EM
Henrique Hilário|pt|CHE||CL
Juanito|es|ATM||EM
Terence Kongolo|nl|ASM
Andreu Fontàs|es|BAR
Maximilian Mittelstädt|de|VFB||DFB
Marcos Senesi|ar|TOT
Jens Petter Hauge||ACM,SGE
Axel Tuanzebe||MUN,NAP
Giuseppe Favalli|it|ACM,INT||CL
Steve Sidwell|gb-eng|ARS,CHE
Houssem Aouar|fr|ROM
Ömer Toprak|tr|BVB,LEV,SVW
Lovro Majer|hr|WOB
Gianluca Mancini|it|ROM
Nicolò Zaniolo|it|INT,ROM
Carl Jenkinson|gb-eng|ARS
Jetro Willems|nl|SGE||DFB
Jonathan Woodgate|gb-eng|RMA,TOT
Vikash Dhorasoo|fr|ACM,PSG
Ciprian Marica||S04,VFB
Sergio Gómez|es|BVB,MCI||CL||BAR
Angelo Palombo|it|INT
Tomáš Galásek||BMG||DFB
Steve McClaren|gb-eng||||MUN,WOB
Lewis Holtby|de|HSV,S04,TOT||||BMG
Darko Pančev||INT||CL
Robert Jarni|hr|JUV,RMA
Mauro Tassotti|it|ACM||CL|ACM
Mauricio Pellegrino|ar|BAR,LIV
Ruud Krol|nl|NAP
Gheorghe Popescu||BAR,TOT
Krassimir Balakow||VFB|Krasimir Balakov|DFB|VFB
Fernando Couto|pt|BAR
Traianos Dellas||ROM||EM
Andrea Ranocchia|it|INT
Bernard Lama|fr|PSG||EM,WM
Paulo Sousa|pt|BVB,INT,JUV||CL
Santiago Solari|ar|ATM,INT,RMA||CL|RMA
Roque Júnior|br|ACM,LEV||CL,WM
Manolo Sanchís|es|RMA||CL
Patrick Bamford|gb-eng|CHE
Włodzimierz Smolarek|pl|SGE||DFB
Mauro Silva|br|||WM
Marcos Roberto Silveira Reis|br||Marcos|WM
Nobby Stiles|gb-eng|MUN||CL,WM
Pietro Vierchowod|it|ACM,JUV,ROM||CL,WM
Viv Anderson|gb-eng|ARS,MUN||CL
Béla Guttmann||||CL|ACM
Miguel Muñoz|es|RMA||CL|RMA
Victor Ikpeba||ASM,BVB
Gian Piero Gasperini|it|INT,JUV,ROM|||INT,ROM
Nicolás Gaitán|ar|ATM
Alan Hansen||LIV||CL
Giovanni Ferrari|it|INT,JUV,NAP||WM|INT,JUV
Christophe Jallet|fr|PSG
George Cohen|gb-eng|||WM
Giovane Élber|br|ACM,BMG,FCB,VFB||CL,DFB
Tyrell Malacia|nl|MUN
Clodoaldo|br|||WM
Augusto Fernández|ar|ATM
Renan Lodi|br|ATM
Helmut Haller|de|JUV
Brian Brobbey|nl|RBL||DFB
Adam Hložek||LEV||DFB
Giacomo Raspadori|it|ATM,NAP||EM
Pietro Anastasi|it|INT,JUV||EM
Kostas Manolas||NAP,ROM
Felice Borel|it|JUV,NAP||WM|JUV,NAP
Karim Bellarabi|de|LEV||||SVW
Conor Coady|gb-eng|LIV
Mohamed Zidan||BVB,HSV,SVW||DFB||BAR
Iñaki Peña|es|BAR
Mauro Zárate|ar|INT
Illja Sabarnyj||PSG|Illya Zabarnyi|CL
Maximilian Arnold|de|WOB||DFB
Jobe Bellingham|gb-eng|BVB
Murat Yakin|tr|VFB
Marc Casadó|es|BAR
Raúl Asencio|es|RMA
Lucas Piazón|br,it|CHE,SGE|Lucas Piazon
Ibrahim Mbaye|fr|PSG||CL
Robbie Kruse||LEV,VFB
Sergi Samper|es|BAR||CL
Kenedy|br|CHE
Moussa Dembélé|fr|ATM||||PSG
Sebastian Deisler|de|BMG,FCB||DFB
João Palhinha|pt|FCB,TOT
Miloš Veljković||SVW,TOT
Mladen Krstajić||S04,SVW||DFB
Kevin Kampl|de|BVB,LEV,RBL||DFB
Steven Bergwijn|nl|TOT
Xaver Schlager||RBL,WOB||DFB
Leon Bailey||LEV,ROM
Marco Storari|it|ACM,JUV,NAP||CL||ROM
Óscar Míguez|uy||Óscar Omar Míguez|WM
Luis Alberto|es|LIV||||BAR
Tahith Chong|nl|MUN,SVW
Jacek Krzynówek|pl|LEV,WOB
Marco Delvecchio|it|INT,ROM
Robin Koch|de|SGE
Tanguy Ndombélé|fr|NAP,TOT|Tanguy Ndombele
Noa Lang|nl|NAP
Jesper Grønkjær||ATM,CHE,VFB
Dado Pršo|hr|ASM
Jermaine Jenas|gb-eng|TOT
Fabrizio Ravanelli|it|JUV||CL
Przemysław Tytoń|pl|VFB
Diego Pérez|uy|ASM
Fernando Navarro|es|BAR||EM
Emmanuel Frimpong|gb-eng|ARS
Kléberson|br|MUN|José Kléberson|WM
Sébastien Frey|fr|INT
Miguel Ángel Nadal|es|BAR
Serginho|br|ACM||CL
Naldo|br|ASM,S04,SVW,WOB||DFB|S04
Henrique Adriano Buss|br|BAR,LEV,NAP|Henrique
Fabrice Muamba|gb-eng|ARS
Herbert Chapman|gb-eng|TOT|||ARS
Terry Venables|gb-eng|CHE,TOT|||BAR,TOT
Albert Ferrer|es|BAR,CHE||CL
Sergio Batista|ar|||WM
Erwin Koeman|nl|||EM
Kaan Ayhan|tr,de|S04,SGE
Hans van Breukelen|nl|||CL,EM
Carlos Alonso González|es|RMA|Santillana
Giuseppe Signori|it|INT
Paolo Montero|uy|JUV|||JUV
Michael Reiziger|nl|ACM,BAR||CL
Bum-kun Cha||LEV,SGE|Cha Bum-kun|DFB
Duško Tošić||SVW||DFB
Felipe Caicedo||INT,MCI
Cláudio Ibrahim Vaz Leal|br||Branco|WM
Quique Sánchez Flores|es|RMA|||ATM
Mark Iuliano|it|JUV
Stuart Pearce|gb-eng|MCI|||MCI
Pablo Dorado|uy|||WM
Manuel Amoros|fr|ASM||CL,EM
Vujadin Boškov|||||NAP,RMA,ROM
Pierluigi Casiraghi|it|CHE,JUV
Eddie Nketiah|gb-eng|ARS||||CHE
Matt Doherty||ATM,TOT
Danny Blind|nl|||CL
Sunday Oliseh||BVB,JUV
Roberto Boninsegna|it|INT,JUV
Enrico Albertosi|it|ACM||EM
Mauro Ramos|br|||WM
Américo Gallego|ar|||WM
Pepe|br|||WM
Eugen Polanski|pl,de|BMG|||BMG
Horst Eckel|de|||WM
Miguel Ángel Moyà|es|ATM|Miguel Ángel Moyá
Joel Robles|es|ATM
Alberto Suppici|uy|||WM
Luis Galván|ar|||WM
Loïs Openda|be|JUV,RBL
Christian Träsch|de|VFB,WOB||DFB
Maxence Lacroix|fr|CHE,WOB
Karl-Heinz Schnellinger|de|ACM,ROM||CL
Étienne Capoue|fr|TOT
Dani Vivian|es||Daniel Vivian|EM
Odilon Kossounou||LEV||DFB
Manu Koné|fr|BMG,ROM
Max Meyer|de|S04
Marco van Ginkel|nl|ACM,CHE
Josip Stanišić|hr|FCB,LEV||DFB
Tanguy Nianzou|fr|FCB,PSG
Maximilian Beier|de|BVB
Radu Drăgușin||JUV,TOT
Malick Thiaw|de|ACM,S04||||BMG,LEV
Ralph Hasenhüttl|||||RBL,WOB|FCB
Rudi Garcia|fr||||NAP,ROM
Pierre Kalulu|fr|ACM,JUV
Liam Delap|gb-eng|CHE,MCI
Pape Sarr||JUV,TOT|Pape Matar Sarr
Carney Chukwuemeka|gb-eng|BVB,CHE
Levi Colwill|gb-eng|CHE
Roméo Lavia|be|CHE,MCI
Vitor Roque|br|BAR
Jorrel Hato|nl|CHE
Luka Vušković|hr|HSV,TOT
Zdravko Kuzmanović||INT,VFB
Max Kruse|de|BMG,SVW,WOB
Christophe Galtier|fr||||PSG
Allan Saint-Maximin|fr|ASM
David Jarolím||FCB,HSV
Halil Altıntop|tr|S04,SGE|||FCB,VFB
Stefano Sturaro|it|JUV
Aaron Hunt|de|HSV,SVW,WOB||DFB
Gianluca Gaudino|de|FCB
Samu Castillejo|es|ACM
Benito Floro|es||||RMA
Emiliano Buendía|ar|LEV||||RMA
Abdou Diallo|fr|ASM,BVB,PSG,RBL||DFB
Zeljko Kalac||ACM||CL
Clément Grenier|fr|ROM
Jeffrey Bruma|nl|CHE,HSV,S04,WOB
Douglas|br|BAR
Álex Remiro|es||Alejandro Remiro|EM
Ellyes Skhiri|fr|SGE
Mario Hermoso Canseco|es|ATM,LEV,ROM|Mario Hermoso|||RMA
Tosin Adarabioyo|gb-eng|CHE,MCI,TOT
Arnaut Groeneveld|nl|TOT|Arnaut Danjuma
Josip Brekalo|hr|VFB,WOB
Mathías Olivera|uy|NAP
Willi Orbán||RBL|Willi Orban|DFB
Gaël Givet|fr|ASM
Ralf Fährmann|de|S04,SGE
Florian Neuhaus|de|BMG
Borja Valero|es|INT||||RMA
Marco Friedl||FCB,SVW
Mido||ROM,TOT|Ahmed Hossam
Davide Santon|it|INT,ROM
Chris Eagles|gb-eng|MUN||CL
Simone Barone|it|||WM
Ritchie De Laet|be|MUN
Cristiano Lucarelli|it|NAP
Martin Jol|nl|FCB|||HSV,TOT
Tuncay Şanlı|tr|WOB
Fernando Meira|pt|VFB
Kyriakos Papadopoulos||HSV,LEV,RBL,S04|mi tía papadopoulus|DFB
Michel Bastos|br|ROM,S04
Waleri Boschinow||JUV,MCI|Valeri Bojinov
Daniel Aranzubia|es|ATM|Dani Aranzubia
Nuno Valente|pt|||CL
Patrik Andersson||BAR,BMG,FCB||CL,DFB
Ben Amos|gb-eng|MUN
Jan Kromkamp|nl|LIV
Antonio Barragán|es|LIV
Guillaume Hoarau|fr|PSG
Alexandros Tziolis||ASM,SVW||DFB
Vanderlei Luxemburgo|br||||RMA
Kily González|ar|INT
Dong Fangzhuo||MUN||CL
Reto Ziegler||HSV,JUV,TOT
Iván Campo|es|RMA||CL
Arie Haan|nl|||CL|VFB
Ricardo Bochini|ar|||WM
Martin Dahlin||BMG,HSV,ROM||DFB
Peter Beardsley|gb-eng|LIV,MCI,MUN
Emiliano Insúa|ar|ATM,LIV,VFB
Chris Waddle|gb-eng|TOT
Nereo Rocco|it|NAP||CL|ACM
Alan Pardew|gb-eng|TOT
Eric Gerets|be|ACM||CL|WOB
Walter Mazzarri|it||||INT,NAP
Alexander Büttner|nl|MUN
Joe Willock|gb-eng|ARS
Billy Gilmour||CHE,NAP||CL
Sergej Barbarez||BVB,HSV,LEV
Joshua King||BMG,MUN
Peregrino Anselmo|uy|||WM
Stéphane Ruffier|fr|ASM
Lorenzo Fernández|uy|||WM
Lorenzo Buffon|it|ACM,INT
Emlyn Hughes|gb-eng|LIV||CL
Nery Pumpido|ar|||WM
René Houseman|ar|||WM
Álvaro Gestido|uy|||WM
Luigi Allemandi|it|INT,JUV,ROM||WM
Leo Franco|ar|ATM
Abel Xavier|pt|LIV,ROM
Juan Antonio Pizzi|es|BAR
Christian Nørgaard||ARS,HSV
Moussa Diaby|fr|LEV,PSG
Sandro Wagner|de|FCB,SVW
Ozan Kabak|tr|LIV,S04,VFB
Davide Frattesi|it|INT,ROM
Djed Spence|gb-eng|INT,TOT
Edmond Tapsoba||LEV||DFB
Kamil Grabara|pl|JUV,LIV,WOB
Benoît Badiashile|fr|ASM,CHE,NAP
Matěj Kovář||LEV,MUN||DFB
Victor Boniface||LEV,SVW||DFB
Hansi Müller|de|INT,VFB||EM
Nicola Zalewski|pl|INT,ROM
Caoimhin Kelleher||LIV|Caoimhín Kelleher|CL
Ian Maatsen|nl|BVB,CHE
Facundo Pellistri|uy|MUN
José Luis Brown|ar|||WM
Marcel Halstenberg|de|BVB,RBL||DFB
Amadou Onana|be|HSV
Douglas Santos|br|HSV
Fábio Carvalho|pt|LIV,RBL
Markus Rosenberg||SVW||DFB
Antonio Sanabria||ROM||||BAR
Maghnes Akliouche|fr|ASM,PSG
Rico Lewis|gb-eng|MCI||CL
Alberto Paloschi|it|ACM
Marc Guiu|es|BAR,CHE,RBL|Marc Guiu Paz
Angelo Di Livio|it|JUV,ROM||CL
Stéphane Guivarc’h|fr||Stéphane Guivarc'h|WM
Daniel Caligiuri|de,it|S04,WOB||DFB
Manolo Gabbiadini|it|NAP||||JUV
Fernando Pacheco|es|RMA|Fernando Pacheco Flores
Vincent Janssen|nl|TOT
Thomas Schaaf|de|SVW||DFB|SGE,SVW
Carlton Cole|gb-eng|CHE
Andreas Beck|de|VFB
Klaus Fischer|de|S04||DFB|S04
Rick Karsdorp|nl|ROM
Aly Cissokho|fr|LIV
Aleix García|es|LEV,MCI|Aleix García Serrano
Borna Sosa|hr|VFB
Nordi Mukiele|fr|LEV,PSG,RBL||DFB
Andrea Poli|it|ACM,INT
Freddy Rincón||NAP,RMA
Ross Turnbull|gb-eng|CHE
Ludovic Obraniak|pl|SVW
Amine Harit||S04||||PSG
Roman Petrowitsch Neustädter|de|BMG,S04|Roman Neustädter
Malang Sarr|fr|ASM,CHE
Marcelo Gallardo|ar|ASM,PSG
Ignacio Zoco|es|RMA||CL,EM
Pascal Chimbonda|fr|TOT
Ben White|gb-eng|ARS
Jermaine Jones|de|LEV,S04,SGE||DFB
Domenico Tedesco|de,it|||DFB|RBL,S04
Evan Ndicka||ROM,SGE|Evan N’Dicka
Rodrigo Taddei|br|ROM
David Rozehnal||HSV,PSG
Charles Itandje|fr|LIV
Tiago Manuel Dias Correia|pt|MUN|Bebé
Emerson Royal|br|ACM,BAR,TOT
David Bentley|gb-eng|ARS,TOT
Emanuel Pogatetz||LEV,WOB
Cha Du-ri||LEV,SGE
Thomas Gravesen||HSV,RMA
Albert Luque|es|BAR
David Platt|gb-eng|ARS,JUV||||MUN
Giorgos Tzavelas||ASM,SGE|Georgios Tzavellas
Mehdi Mahdavikia||HSV,SGE
Sonny Anderson|br|ASM,BAR
Håvard Nordtveit||ARS,BMG
Sergio Asenjo|es|ATM
Martin Keown|gb-eng|ARS
Salvatore Bocchetti|it|ACM
Danny Simpson|gb-eng|MUN||CL
Franco Di Santo|ar|CHE,S04,SVW
Alfonso Pérez Muñoz|es|BAR,RMA|Alfonso Pérez
Jamie Redknapp|gb-eng|LIV,TOT
Jonny Otto|es|ATM|Jonathan Castro Otto
Abelardo Fernández|es|BAR
Quinton Fortune||ATM,MUN||||TOT
Shabani Nonda||ASM,ROM
Henning Berg||MUN||CL
Peter Bonetti|gb-eng|CHE||WM
Damiano Tommasi|it|ROM||||INT
Mario Stanić|hr|CHE
Adel Taarabt|fr|ACM,TOT
Wim Kieft|nl|||CL,EM
Ray Wilkins|gb-eng|ACM,CHE,MUN,PSG
Giuseppe Baresi|it|INT
Matías Almeyda|ar|INT
Mario Suárez|es|ATM
Aitor Karanka|es|RMA||CL
Bert Trautmann|de|MCI
Maxime Gonalons|fr|ROM
Henri Michel|fr||||PSG
Aljoša Asanović|hr|NAP
Bernhard Cullmann|de||Bernd Cullmann|DFB,EM,WM
Okan Buruk|tr|INT
Heinz Flohe|de|||DFB,WM
Amin Younes|de|BMG,NAP,S04,SGE
György Sárosi|||||JUV,ROM
José Santamaría|uy,es|RMA||CL
Thomas Helmer|de|BVB,FCB||DFB,EM
José Ángel Iribar|es|||EM
Roque Máspoli|uy|||WM
Frederik Rønnow||S04,SGE
Roberto Dinamite|br|BAR
Ernst Willimowski|pl,de|VFB|Ernst Wilimowski|DFB
Mark Flekken|nl|LEV
Khéphren Thuram-Ulien|fr|ASM,JUV|Khéphren Thuram|||BAR
Jesús Fernández|es|RMA|Jesús Fernández Collado|CL
Julian Schieber|de|BVB,VFB
Karlheinz Förster|de|VFB||EM
Martin Hinteregger||BMG,SGE
Łukasz Skorupski|pl|ROM
Kerem Demirbay|de,tr|HSV,LEV||||BVB,S04
Tomáš Kalas||CHE,S04
Paulo Gazzaniga|ar|TOT
Malik Tillman|de|FCB,LEV||CL
Fernando Francisco Reges|br,pt|MCI|Fernando Reges/Fernando
Arthur Theate|be|SGE
Nathaniel Chalobah|gb-eng|CHE,NAP
Diego Moreira|be,pt|ACM,CHE
goro yro|fr|MUN|Leny Yoro
Pablo Barrios|es|ATM
Samuel Omorodion|es|ATM|Samu Aghehowa/Samu Omorodion
Zózimo|br|||WM
Jimmy Armfield|gb-eng|||WM
Chuba Akpom|gb-eng|ARS
Bobby Zamora|gb-eng|TOT
Frank Baumann|de|SVW||DFB
Ailton|br|HSV,S04,SVW|Aílton Gonçalves da Silva/Aílton|DFB
Andreas Herzog||FCB,SVW||DFB
Jens Jeremies|de|FCB||DFB
Zdeněk Zeman|||||NAP,ROM
Pau López|es|ROM||||TOT
Krystian Bielik|pl|ARS
Marko Rog|hr|NAP
Marius Wolf|de|BVB,SGE||DFB
Sabri Lamouchi|fr|ASM,INT
Philipp Lienhart||RMA||CL
Park Joo-ho||BVB||DFB
Yaya Sanogo|fr|ARS
Zvonimir Soldo|hr|VFB||DFB
Benjamin Stambouli|fr|PSG,S04,TOT
Paul Lambert||BVB||CL
Frédéric Bulot|fr|ASM
Jan Wouters|nl|FCB||EM
Djibril Sow||BMG,SGE
Matías Viña|uy|ROM
Luke Young|gb-eng|TOT
Jay Spearing|gb-eng|LIV
Aad de Mos|nl||||SVW
Dan-Axel Zagadou|fr|BVB,VFB||DFB||PSG
Kieran Richardson|gb-eng|MUN
Luca Antonini|it|ACM
Diego Cavalieri|br|LIV
Jorge Andrade|pt|JUV
Dani Pacheco|es|LIV||||ATM,BAR
Lee Young-pyo||BVB,TOT
Marc Muniesa|es|BAR
Fran Mérida|es|ARS,ATM||||BAR
Ebbe Sand||S04||DFB
Anthony Annan||S04||DFB
Luís Boa Morte|pt|ARS
Paolo De Ceglie|it|JUV
Andrea Stramaccioni|it||||INT
Juninho Paulista|br|ATM||WM
Abel Balbo|ar|ROM
Nick Powell|gb-eng|MUN
Francesco Coco|it|ACM,BAR,INT
Sergi Barjuán|es|ATM,BAR|Sergi Barjuan||BAR
Roger Byrne|gb-eng|MUN
Emile Mpenza|be|HSV,MCI,S04|Émile Mpenza|DFB
Matteo Ferrari|it|INT,ROM
Alain Boghossian|fr|NAP||WM
João Pinto|pt|ATM|João Vieira Pinto
Willem van Hanegem|nl|||CL
László Bölöni||||CL|ASM
Wesley Sonck|be|BMG
Rafael Martín Vázquez|es|RMA
Thomas Doll|de|HSV,SGE|||BVB,HSV
Danilo D’Ambrosio|it|INT|Danilo D'Ambrosio
Félix Miéli Venerando|br||Félix|WM
Giovanni Galli|it|ACM,NAP||CL,WM
Toni Turek|de|BMG,SGE||WM
Steve Clarke||CHE|||CHE,LIV
Mattia Destro|it|ACM,INT,ROM
Ronny Johnsen||MUN||CL
Norman Hunter|gb-eng|||WM
Marco Bode|de|SVW||DFB,EM
Santos Urdinarán|uy|||WM
Mapou Yanga-Mbiwa|fr|ROM
Mevlüt Erdinç|tr,fr|PSG
José Martínez Sánchez|es|RMA|Pirri|CL
Ryan Mason|gb-eng|TOT|||TOT
Carlos Bianchi|ar|PSG|||ATM,PSG,ROM
Roberto Rosato|it|ACM||CL,EM
Colin Bell|gb-eng|MCI
Alberto Tarantini|ar|||WM
Amedeo Amadei|it|INT,NAP,ROM|||NAP
Aldo Serena|it|ACM,INT,JUV
Bill Foulkes|gb-eng|MUN||CL
Ermedin Demirović||VFB||DFB||HSV,RBL
Alassane Pléa|fr|BMG
Otto Addo|de|BVB,HSV
Hans Tilkowski|de|BVB,SGE||DFB|SVW
Horst-Dieter Höttges|de|BMG,SVW||EM,WM
Eraldo Monzeglio|it|ROM||WM|JUV,NAP
Ian Callaghan|gb-eng|LIV||CL,WM
José Luis Cuciuffo|ar|||WM
Andreas Hinkel|de|VFB|||VFB
Edin Terzić|de,hr|||DFB|BVB
Ilaix Moriba||BAR,RBL
Mergim Mavraj|de|HSV|Mërgim Mavraj
Abdelaziz Barrada|fr|||||PSG
Mitchell Weiser|de|FCB,LEV,SVW||DFB
Hércules Brito Ruas|br||Brito|WM
Wolfgang Dremmler|de|FCB||DFB
Enrique Guaita|ar,it|ROM||WM
Yıldıray Baştürk|tr,de|LEV,VFB
Víctor Machín Pérez|es|ATM|Vitolo
Stefan Ortega Moreno|de,es|MCI|Stefan Ortega|CL
Rani Khedira|de|RBL,VFB
Oliver Glasner|||||SGE,WOB
Paul Verhaegh|nl|WOB
Fagner|br|WOB
Hannibal Mejbri||MUN||||ASM
Fran García|es|RMA||CL
Bilal El Khannouss|be|VFB
Federico Gatti|it|JUV
Manuel Friedrich|de|BVB,LEV,SVW
Jamie Gittens|gb-eng|BVB,CHE||||MCI
Estevão|br|CHE|Estêvão
Mateo Musacchio|ar|ACM
Philipp Degen||BVB,LIV,VFB
Bruma|pt|RBL|Armindo Bruma
Max Dowman|gb-eng|ARS
Liam Rosenior|gb-eng||||CHE
Valentino Lazaro||BMG,INT
Enes Ünal|tr|MCI
Tyler Blackett|gb-eng|MUN
Patrick Roberts|gb-eng|MCI
Carlos Salcedo||SGE||DFB
Gonçalo Paciência|pt|S04,SGE
Luis del Sol|es|JUV,RMA,ROM||CL,EM
Carsten Jancker|de|FCB||CL,DFB
Emil Audero|it|INT,JUV|Emil Audero Mulyadi
Gerson|br|ROM|Gerson Santos Putin
Rey Manaj||BAR,INT
Yann M’Vila|fr|INT|Yann M'Vila
Michel Hidalgo|fr|ASM||EM
Jonathan Ikoné|fr|PSG
Alexander Schlager||SVW||||RBL
Timothy Fosu-Mensah|nl|LEV,MUN||DFB
Marco Fabián||SGE||DFB
Faouzi Ghoulam|fr|NAP
Roger Lemerre|fr|||EM
Marcelino Martínez|es||Marcelino Martínez Cao|EM
Herbert Prohaska||INT,ROM
Steven Caulker|gb-eng|LIV,TOT
Amadou Haidara||RBL||DFB
Jacob Bruun Larsen||BVB,VFB||DFB
Bartosz Salamon|pl|ACM
Joey Veerman|nl|BVB
Tal Ben Haim||CHE,MCI
Adri van Tiggelen|nl|||EM
Marin Pongračić|hr,de|BVB,WOB||||FCB
Danny Murphy|gb-eng|LIV,TOT
Gabriel Obertan|fr|MUN||||PSG
Scott Sinclair|gb-eng|CHE,MCI
Younès Kaboul|fr|TOT|Younes Kaboul
Gilberto|br|INT,TOT|Gilberto da Silva Melo
Cristian Brocchi|it|ACM,INT||CL|ACM
Paolo Cannavaro|it|NAP
Marek Heinz||BMG,HSV
Sam Hutchinson|gb-eng|CHE
Stéphane Henchoz||HSV,LIV
Cristiano Zanetti|it|INT,JUV,ROM
Stéphane Chapuisat||BVB||CL
Daniel Jensen||SVW||DFB
Andrés D'Alessandro|ar|WOB|Andrés D’Alessandro
Jaroslav Drobný||HSV,SVW
César Sánchez|es|RMA,TOT||CL
Ricardo Oliveira|br|ACM||CL
Julien Faubert|fr|RMA
Javier Manquillo|es|ATM,LIV|Javi Manquillo|||RMA
Hans Sarpei||LEV,S04,WOB||DFB
Marcelo Zalayeta|uy|JUV,NAP
Sylvain Distin|fr|MCI,PSG
Iván de la Peña|es|BAR
Jordi Codina|es|RMA|Jordi Codina Rodríguez
Nampalys Mendy|fr|ASM
Juan Pablo Carrizo|ar|INT
Germán Burgos|ar|ATM
Simone Padoin|it|JUV
Gabri|es|BAR|Gabri García
Florin Răducioiu||ACM,ASM,VFB||CL
Claudio Reyna||LEV,MCI,WOB
Eusebio Sacristán|es|ATM,BAR||CL|BAR
Oier Olazábal|es|BAR
Jonathan Soriano|es|BAR|Jonatan Soriano
Sávio|br|RMA||CL
Yuri Berchiche|es|PSG,TOT
Dominique Rocheteau|fr|PSG||EM
Patrick Battiston|fr|ASM||EM
Steve Coppell|gb-eng|MUN|||MCI
Luca Antonelli|it|ACM
Everaldo Marques da Silva|br||Everaldo|WM
Carlos Zambrano||S04,SGE
Guglielmo Vicario|it|JUV,TOT
Andreas Ottl|de|FCB||DFB
Amarildo|br|ACM,ROM|Amarildo Tavares da Silveira|WM
Dirceu|br|ATM,NAP
Jocelyn Angloma|fr|INT,PSG||CL
Nicola Berti|it|INT,TOT
Daniel Fonseca|uy|JUV,NAP,ROM
Attilio Ferraris|it|ROM||WM
Phil Neal|gb-eng|LIV||CL|MCI
Ignacio Camacho|es|ATM,WOB
Mauro Bellugi|it|INT,NAP
Pierino Prati|it|ACM,ROM||CL,EM
Jupp Derwall|de|||EM
Ronnie Whelan||LIV||CL
Thorsten Fink|de|FCB||DFB|HSV|BVB
Oliver Skipp|gb-eng|TOT
Thomas Strunz|de|FCB,VFB||DFB,EM
Aymen Abdennour||ASM,SVW
Christian Gentner|de|VFB,WOB
Eike Immel|de|BVB,MCI,VFB||EM
Jordon Ibe|gb-eng|LIV
Mounir El Hamdaoui|nl|TOT
Jesús María Pereda|es|BAR,RMA||EM
Jamie Leweling|de|VFB||DFB
Luigi Bertolini|it|JUV||WM|JUV
Umberto Caligaris|it|JUV||WM|JUV
Angelo Stiller|de|FCB,VFB||DFB
Marwin Hitz||BVB,WOB||DFB
Ibrahima Traoré|fr|BMG,VFB
Eliseu|pt|||EM
Arnau Tenas|es|BAR,PSG|Arnau Francisco Tenas Bazan
Christoph Daum|de||||LEV,SGE,VFB
Pirmin Schwegler||LEV,SGE
Daniel Maldini|it|ACM
Norberto Alonso|ar|||WM
Mathys Tel|fr|FCB,TOT
Cristhian Mosquera|es|ARS
Lucas Beraldo|br|PSG||CL
Myles Lewis-Skelly|gb-eng|ARS
Erik Jendrišek||S04||DFB
Nico Schulz|de|BMG,BVB||DFB
Fabrizio Miccoli|it|JUV||||ACM
Levin Öztunalı|de|HSV,LEV,SVW|Levin Öztunali
Vladimir Jugović||ASM,ATM,INT,JUV||CL
Rabiu Afolabi||ASM,NAP
Márcio Roberto dos Santos|br||Márcio Santos|WM
Leandro Castán|br|ROM
Nils Petersen|de|FCB,SVW
Josué|br|WOB|Josué Anunciado de Oliveira
Sandro Salvadore|it|ACM,JUV||EM
Maximilian Philipp|de|BVB,SVW,WOB
Christian Wörns|de|BVB,LEV,PSG||DFB
James Wilson|gb-eng|MUN
Ante Ćorić|hr|ROM
Johan Micoud|fr|SVW||DFB,EM
Mattia Caldara|it|ACM,JUV
Rolando Mandragora|it|JUV
Roberto Trashorras|es|BAR||||RMA
Vampeta|br|INT,PSG||WM
Pedro Obiang|es|||||ATM
Zlatko Čajkovski|hr||||FCB
Andrea Conti|it|ACM
Cameron Borthwick-Jackson|gb-eng|MUN
Rafa Mir|es|BAR
Moritz Leitner|de|BVB,VFB||DFB
Maximilian Wöber||BMG,S04,SVW
Stefan Ilsanker||RBL,SGE
Paul Le Guen|fr|PSG|||PSG
Emiliano Viviano|it|ARS,INT
Ryan Shawcross|gb-eng|MUN
Marcel Schäfer|de|WOB||DFB
Gino Colaussi|it|JUV||WM
Edmund Conen|de||||LEV
Danny Blanchflower||TOT|||CHE
Benik Afobe|gb-eng|ARS
Nikola Katić|hr|S04
Óliver Torres|es|ATM
Riccardo Saponara|it|ACM
Nick Barmby|gb-eng|LIV,TOT
Mancini|br|ACM,INT,ROM
Cristiano Marques Gomes|br|LEV|Cris
Jan Polák||WOB||DFB
Kyle Walker-Peters|gb-eng|TOT
Pedro León Sánchez Gil|es|RMA|Pedro León
Nedum Onuoha|gb-eng|MCI
André Clarindo dos Santos|br|ARS|André Santos
Nicola Legrottaglie|it|ACM,JUV
Santiago Ezquerro|es|ATM,BAR
Alessandro Gamberini|it|NAP
Ümit Davala|tr,de|ACM,INT,SVW||DFB
Kerlon|br|INT|Kerlon Moura Souza
Oleguer|es|BAR|Oleguer Presas|CL
Jon Flanagan|gb-eng|LIV
Eduardo César Gaspar|br,pt|ARS|Edu
Leandro Cufré|ar|ASM,ROM
Efraín Juárez||BAR||||RMA
Paulo Sérgio|br|FCB,LEV,ROM|Paulo Sérgio Silvestre do Nascimento|CL,DFB,WM
Marco Motta|it|JUV,ROM
Gustavo Poyet|uy|CHE,TOT|Gus Poyet
Jake Livermore|gb-eng|TOT
Josep Samitier|es|BAR,RMA|||ATM,BAR
Florent Sinama-Pongolle|fr|ATM,LIV|Florent Sinama Pongolle
José Chamot|ar|ACM,ATM
Slobodan Rajković||CHE,HSV
Don Revie|gb-eng|MCI
Fodé Ballo-Touré||ACM,ASM||||PSG
Wim Jonk|nl|INT
Igor Iwanowitsch Dobrowolski||ATM|Igor Dobrovolski|CL
Guy Demel||ARS,BVB,HSV
Matías Kranevitter|ar|ATM
Gaetano Castrovilli|it|||EM
Moreno Torricelli|it|JUV||CL
Anthony Yeboah||HSV,SGE|Tony Yeboah
Víctor Muñoz|es|BAR
Alessio Tacchinardi|it|JUV||CL
Mile Svilar|be|ROM
Mario Corso|it|INT||CL|INT
Fiete Arp|de|FCB,HSV
Bernard Genghini|fr|ASM||EM
Stefan Schwarz||ARS||||LEV
Carsten Ramelow|de|LEV
Søren Lerby||ASM,FCB||CL,DFB|FCB
Huub Stevens|nl|||DFB|HSV,S04,VFB
Francisco Buyo|es|RMA
Giuseppe Giannini|it|NAP,ROM
Raymond Goethals|be|||CL
Chris Führich|de|BVB,VFB||DFB||S04
Alberico Evani|it|ACM||CL
Rafael Gordillo|es|RMA
Alberto Botía|es|BAR
Virginio Rosetta|it|JUV||WM|JUV
Raúl Vicente Amarilla|es|BAR|Raúl Amarilla
Miro Muheim||HSV||||CHE
Angelo Anquilletti|it|ACM||CL,EM
Luis Milla|es|BAR,RMA
Alessandro Buongiorno|it|NAP
Jorge Olguín|ar|||WM
Fabian Johnson|de|BMG,WOB
Branko Zebec|||||BVB,FCB,HSV,SGE,VFB
Angelo Domenghini|it|INT,ROM||EM
Lucien Favre|||||BMG,BVB
Gyula Lóránt|||||FCB,S04,SGE
Werner Liebrich|de|||WM
Patrick Herrmann|de|BMG
Mbark Boussoufa|nl|CHE
Jan Kirchhoff|de|FCB,S04|||VFB|SGE
Diego Demme|de|NAP,RBL
Adam Smith|gb-eng|TOT
Dieter Hoeneß|de|FCB,VFB||DFB
Bryan Gil|es|TOT
Werner Kohlmeyer|de|||WM
Rafael Cabral|br|NAP
Bernd Förster|de|FCB,VFB||EM
Timothy Chandler||SGE||DFB
Jesper Lindstrøm||NAP,SGE,WOB
Amine Adli||LEV||DFB
Lucas Silva Borges|br|RMA|Lucas Silva
Michael Lang||BMG,SVW
Bernard Dietz|de|S04||EM
Sergio Escudero|es|S04|Sergio Escudero Palomo|DFB
Ricardo Giusti|ar|||WM
Joël Bats|fr|PSG||EM|PSG
Ricardo Luís Pozzi Rodrigues|br||Ricardinho|WM
Tariq Lamptey|gb-eng|CHE
Robin Knoche|de|WOB||DFB
Saphir Taïder|fr|INT
Sávio|br|MCI,TOT|Savinho
Paulo Fonseca|pt||||ACM,ROM
Neil El Aynaoui||RBL,ROM
Paul Wanner|de|FCB
Stefan Bajčetić|es|LIV|Stefan Bajcetic
Mike Penders|be|CHE
Orlando Engelaar|nl|S04
Hachim Mastour|it|ACM
Rafael Alkorta|es|RMA
Winston Bogarde|nl|ACM,BAR,CHE||CL
Marco Benassi|it|INT
Steed Malbranque|fr|TOT
Lennart Karl|de|FCB||DFB||SGE
Rio Ngumoha|gb-eng|LIV||||CHE
Andrea Bertolacci|it|ACM||||ROM
Pedro Mosquera|es|RMA
Wendell|br|LEV|Wendell Nascimento Borges
Lewis Baker|gb-eng|CHE
José Mauri|it,ar|ACM
Thomas Linke|de|FCB,S04||CL,DFB
Tony Woodcock|gb-eng|ARS||CL
Álvaro Domínguez|es|ATM,BMG||||RMA
Felipe|br|ATM|Felipe Augusto de Almeida Monteiro
Felix Passlack|de|BVB||DFB
Riccardo Ferri|it|INT
Willian José|br|RMA
Ray Wilson|gb-eng|||WM
Jérôme Rothen|fr|ASM,PSG
Riccardo Orsolini|it|JUV
Pablo García|uy|ACM,ATM,RMA|Pablo Gabriel García
Marcos Lopes|pt|ASM,MCI|Rony Lopes
Raffaele Palladino|it|JUV
Antonio López|es|ATM
Angel Gomes|gb-eng|MUN
Josh McEachran|gb-eng|CHE
Andy van der Meyde|nl|INT
Andrea Dossena|it|LIV,NAP
Carlos Luciano da Silva|br|CHE,S04|Mineiro
Albert Jorquera|es|BAR
Pablo Ibáñez|es|ATM
Diego Capel|es|BAR
Raúl Bravo|es|RMA
Jerko Leko|hr|ASM
Olivier Dacourt|fr|INT,ROM
Marco Donadel|it|ACM,NAP
Anderson Luiz de Carvalho|es,br|ASM,PSG|Nenê
Mariano Pernía|es|ATM
Jeremy Toljan|de|BVB||||VFB
Jérémie Aliadière|fr|ARS
José Mari Bakero|es|BAR||CL
Dennis Wise|gb-eng|CHE
Guillermo Amor|es|BAR
Diego Placente|ar|LEV
Daniel Sánchez Ayala|es|LIV|Daniel Ayala
Salif Diao||ASM,LIV
Liam Brady||ARS,INT,JUV
Andoni Goikoetxea Olaskoaga|es|ATM|Andoni Goikoetxea
Joan Verdú|es|BAR|Joan Verdú Fernández
Jurica Vranješ|hr|LEV,SVW,VFB||DFB
Tomislav Ivić|hr||||ATM,PSG
Steve Gohouri||BMG,PSG
Darren Anderton|gb-eng|TOT
Ben Mee|gb-eng|MCI
Cesare Bovo|it|ROM
Richard Wright|gb-eng|ARS,MCI
Gary Pallister|gb-eng|MUN
Sidney Sam|de|HSV,LEV,S04
Michaël Cuisance|fr|BMG,FCB||DFB
Orlando Peçanha de Carvalho|br||Orlando Peçanha|WM
Alfred Pfaff|de|SGE||WM
Iago Falque|es|JUV,ROM,TOT||||BAR
Fred Rutten|nl||||S04
Jordi Gómez|es|||||BAR
Didier Six|fr|VFB||EM
Billy Meredith||MCI,MUN
Eduardo Gonçalves de Oliveira|br|S04|Edu|DFB
Rune Bratseth||SVW||DFB
Estanislao Basora|es|BAR|Estanislau Basora
Amedeo Biavati|it|ROM||WM
Amedeo Carboni|it|ROM
Chendo|es|RMA
Bruno Bellone|fr|ASM||EM
Jorge Costa|pt|||CL
Mitchel Bakker|nl|LEV,PSG
Josef Piontek|de|SVW|Sepp Piontek|DFB|SVW
Maxime Bossis|fr|||EM
Ricardo La Volpe|ar|||WM
Dettmar Cramer|de|||CL|FCB,LEV,SGE
Wolfgang Weber|de|||DFB|SVW
Cléber Santana|br|ATM
Roberto Pruzzo|it|ROM
Claudio Borghi|ar|ACM||WM
Julio Olarticoechea|ar|||WM
Felipe Santana|br|BVB,S04||DFB
Dmitri Anatoljewitsch Alenitschew||ROM|Dmitri Alenichev|CL
Marco Rose|de|||DFB|BMG,BVB,RBL
Frank Mill|de|BMG,BVB||DFB,WM
Dieumerci Mbokani||ASM,WOB
Luis Cubilla|uy|BAR
Lucas Alario|ar|LEV,SGE
Raoul Bellanova|it|INT||||ACM
Tom Carroll|gb-eng|TOT
Antonio Mirante|it|ACM,JUV,ROM
James Garner|gb-eng|MUN
Thomas Brdarić|de|LEV,VFB,WOB|||WOB
Raúl de Tomás|es|RMA
Reinier|br|BVB,RMA||DFB
Romeo Benetti|it|ACM,JUV,ROM||||INT
Leonardo Bittencourt|de,br|BVB,SVW
Omar Larrosa|ar|||WM
Bill Nicholson|gb-eng|TOT|||TOT
Jair da Costa|br|INT,ROM||CL,WM
Ernesto Mascheroni|uy,it|INT||WM
Ismail Jakobs|de|ASM
Tommaso Rocchi|it|INT,JUV
Tiago Ilori|pt|LIV
Cristiano Biraghi|it|INT
Rubén Galván|ar|||WM
Yvon Le Roux|fr|ASM,PSG||EM
Yunus Musah|gb-eng|ACM||||ARS
Fabian Rieder||VFB||DFB
Koni De Winter|be|ACM,JUV
Ethan Mbappé|fr|PSG
Claudio Echeverri|ar|LEV,MCI
Marc Bernal|es|BAR
Sergi Gómez|es|BAR
Claude Puel|fr|ASM|||ASM
Philippe Clement|be||||ASM
Willi Schulz|de|HSV,S04
Mijat Gaćinović||SGE||DFB
Karim Rekik|nl|MCI
José Rodolfo Pires Ribeiro|br|INT,ROM|Dodô
Jemerson|br|ASM
Patrick Helmes|de|LEV,WOB
Frank Rost|de|HSV,S04,SVW||DFB|HSV
Fabian Ernst|de|HSV,S04,SVW||DFB
Reinaldo da Cruz Oliveira|br|PSG|Reinaldo
Oliver Burke||RBL,SVW
Vivian Woodward|gb-eng|CHE,TOT
Pierluigi Gollini|it|NAP,ROM,TOT||||MUN
Ivano Bordon|it|INT||WM
Maximilian Eggestein|de|SVW
Amadou Diawara||NAP,ROM
Leonardo Jardim|pt||||ASM
Carles Pérez|es|BAR,ROM
Ulrich Ramé|fr|||EM
Dieter Eilts|de|SVW||DFB,EM
Coke|es|S04|Jorge Andújar Moreno
Gian Piero Ventura|it||||NAP
Orel Mangala|be|HSV,VFB||||BVB
Alex Meier|de|HSV,SGE|Alexander Meier|DFB|SGE
Daniel Farke|de||||BMG,BVB
Paul Stalteri||BMG,SVW,TOT||DFB
Asier del Horno|es|CHE
Karim Matmour||BMG,SGE
Javier Garrido|es|MCI
George Graham||ARS,CHE,MUN|||ARS,TOT
Miguel Torres|es|RMA|Miguel Torres Gómez
Nacer Barazite|nl|ARS,ASM
Michael Mancienne|gb-eng|CHE,HSV
Ignacio María González|uy|ASM
Dídac Vilà|es|ACM
Digão|br|ACM
Pedro Mendes|pt|TOT||CL
Ioannis Amanatidis||SGE,VFB|Giannis Amanatidis
Marcin Kamiński|pl|S04,VFB
Alexander Merkel|de|ACM||||VFB
Rúben Micael|pt|ATM
Matthew Etherington|gb-eng|TOT
Niall Quinn||ARS,MCI
Javier Arizmendi|es|ATM|Ángel Javier Arizmendi
Henri Lansbury|gb-eng|ARS
Jesper Blomqvist||ACM,MUN||CL
Mikael Forssell||BMG,CHE
Philippe Christanval|fr|ASM,BAR
Kyle Naughton|gb-eng|TOT
David López Silva|es|NAP|David López
Lee Dixon|gb-eng|ARS
Joe Jordan||ACM,MUN
Jacques Santini|fr||||TOT
Kasey Keller||BMG,TOT
Marek Saganowski|pl|HSV
Ismael Urzaiz|es|||||RMA
José Manuel Jurado|es|ATM,RMA,S04||DFB
Luc Castaignos|nl|INT,SGE
Carl Medjani|fr|ASM,LIV
Bernard Diomède|fr|LIV||WM
Stefano Tacconi|it|INT,JUV||CL
Raimond Aumann|de|FCB||DFB,WM
Marco Andreolli|it|INT,ROM
Francisco Carrasco|es|BAR|Lobo Carrasco
Ștefan Kovács||||CL|ASM
Timm Klose||WOB||DFB
Danijel Ljuboja||HSV,PSG,VFB,WOB
Marco Simone|it|ACM,ASM,PSG||CL|ASM
Júnior Baiano|br|SVW
Kévin Constant|fr|ACM
Gerard López|es|ASM,BAR|||BAR
Bruce Grobbelaar||LIV||CL
Jan Heintze||LEV||CL
Héctor Rial|es,ar|RMA||CL
Thomas Kraft|de|FCB||DFB
Raphael Wicky||ATM,HSV,SVW|Raphaël Wicky|DFB
Vicente Feola|br|||WM
José Emilio Amavisca|es|RMA||CL
Albert Celades|es|BAR,RMA
Alfio Basile|ar||||ATM
Rubén Sosa Ardáiz|uy|BVB,INT|Rubén Sosa
Lothar Emmerich|de|BVB||DFB
Sepp van den Berg|nl|LIV,S04
Thomas Christiansen|es|||||BAR
John Sivebæk||ASM,MUN||EM
Alex Teixeira Santos|br|LIV|Alex Teixeira
Jacinto Quincoces|es|RMA|||ATM,RMA
Oğuzhan Özyakup|tr,nl|ARS
John van ’t Schip|nl||John van 't Schip|EM
Walter Winterbottom|gb-eng|MUN
Paul Mariner|gb-eng|ARS
Ignasi Miquel|es|ARS||||BAR
Nicolò Fagioli|it|JUV
Mohamed Simakan|fr|RBL||DFB
Roberto Hilbert|de|LEV,VFB
Antonio Juliano|it|NAP||EM
Jean-Christophe Bahebeck|fr|PSG
Larbi Ben Barek|fr|ATM|Larbi Benbarek
Pizzi|pt|ATM
Fábio Vieira|pt|ARS,HSV
Giancarlo De Sisti|it|ROM||EM
Nathaniel Phillips|gb-eng|LIV,VFB|Nat Phillips
Fábio Silva|pt|BVB
Massimo Bonini||JUV||CL
Brandon Williams|gb-eng|MUN
Otto Barić|hr||||VFB
Alejandro Scopelli|ar,it|INT,ROM
Jörg Böhme|de|BMG,S04,SGE||DFB
Pablo Marí Villar|es|ARS,MCI|Pablo Marí
Ferran Olivella|es|BAR||EM
Jesús Gámez|es|ATM
Sergio Bertoni|it|||WM
Schubert Gambetta|uy|||WM
Pietro Ferraris|it|INT,NAP||WM
Pietro Serantoni|it|INT,JUV,ROM||WM|ROM
Sebastian Jung|de|SGE,WOB||DFB
Robson Ponte|br,it,de|LEV,WOB
Gabriel Vasconcelos Ferreira|br|ACM,NAP|Gabriel
Luka Romero|es,ar|ACM
Igor Matanović|hr|SGE
Igor Jovićević|hr|RMA
José Ángel Valdés Díaz|es|ROM|José Ángel Valdés/José Ángel
Fabio Pecchia|it|JUV,NAP|||JUV
Máximo Perrone|ar|MCI||CL
Arthur Vermeeren|be|ATM,RBL
Assan Ouédraogo|de|RBL,S04
Rémi Garde|fr|ARS
Gerard Martín|es|BAR
Senny Mayulu|fr|PSG||CL
Marvin Compper|de,fr|BMG,RBL||||VFB
Ayden Heaven|gb-eng|MUN||||ARS
Enrique Collar|es|ATM
Leon Britton|gb-eng|ARS
Ferruccio Valcareggi|it|ACM||EM|ROM
Georges-Kévin Nkoudou|fr|ASM,TOT|Georges-Kévin N’Koudou|||PSG
Davie Selke|de|HSV,RBL,SVW||||VFB
Gregorio Benito|es|RMA|Goyo Benito
Marcus Bettinelli|gb-eng|CHE,MCI
Patrick Owomoyela|de|BVB,SVW||DFB||HSV
Marco Marchionni|it|JUV
Vincenzo Grifo|it,de|BMG
Justin Fashanu|gb-eng|MCI
Ivica Ivušić|hr|INT
Júnior|br||Jenílson Ângelo de Souza|WM
Sérgio Oliveira|pt|ROM
Johannes Geis|de|S04
Santiago Denia Sánchez|es|ATM|Santi Denia
Tommy Taylor|gb-eng|MUN
Mattia Cassani|it|JUV
Pablo Maffeo|es|MCI,VFB
Santiago Bueno|uy|||||BAR
Isacio Calleja|es|ATM||EM
Kiko|es|ATM
Marc Roca|es|FCB|Marc Roca Junqué
Émerson|de,br|HSV|Émerson Luiz Firmino
David Ngog|fr|LIV,PSG|David N’Gog
Jonathan Zebina|fr|JUV,ROM
Paul Konchesky|gb-eng|LIV,TOT
Emiliano Moretti|it|JUV
Cristian Molinaro|it|JUV,VFB
Darius Vassell|gb-eng|MCI
Víctor Sánchez Mata|es|BAR
Danny Guthrie|gb-eng|LIV||||MUN
Marko Babić|hr|LEV
Rachid Ghezzal|fr|ASM
Olivier Kapo|fr|ASM,JUV
Luigi Delneri|it||||JUV,ROM
Niklas Stark|de|SVW
Marc Crosas|es|BAR
Papy Mison Djilobodji||CHE,SVW|Papy Djilobodji
Ed de Goey|nl|CHE
Sander Westerveld|nl|LIV
Péguy Luyindula|fr|PSG|Peguy Luyindula
José Luis Pérez Caminero|es|ATM|José Luis Caminero|||RMA
Joe Fagan|gb-eng|MCI||CL|LIV
César Rodríguez Álvarez|es|BAR|||BAR
Daniel Alberto Díaz|ar|ATM|Cata Díaz
Jérôme Fernandez|fr|BAR
Jim Leighton||ARS,MUN
Adelardo Rodríguez|es|ATM||EM
Mario Melchiot|nl|CHE
Valère Germain|fr|ASM
Romeo Castelen|nl|HSV
Peter Reid|gb-eng|MCI|||MCI
Graeme Le Saux|gb-eng|CHE
Chris Sutton|gb-eng|CHE
Adolfo Baloncieri|it||||ACM,NAP,ROM
Jonathan Biabiany|fr|INT||||ACM
Wayne Routledge|gb-eng|TOT
Nikola Pokrivač|hr|ASM
Jack Robinson|gb-eng|LIV
Ciriaco Sforza||FCB,INT
Stefan Reinartz|de|LEV,SGE
Alex Stepney|gb-eng|CHE,MUN||CL
Faas Wilkes|nl|INT
Abel Ruiz|es|BAR
Rubén Iván Martínez Andrade|es|BAR|Rubén Iván Martínez/Rubén Martínez
Juan Miranda|es|BAR,S04
Lukas Nmecha|de|MCI,WOB
Andrea Petagna|it|ACM,NAP
Ricardo Gomes|br|PSG|||ASM,PSG
Bruno Pezzey||SGE,SVW||DFB
Roberto Jiménez Gago|es|ATM
Miguel Pardeza|es|RMA
Demis Nikolaidis|de|ATM||EM
Albert Sambi Lokonga|be|ARS,HSV
Leonardo Balerdi|ar|BVB,ROM
Javier Irureta|es|ATM
Nevio Scala|it|ACM,INT,ROM|||BVB
Holger Osieck|de|S04
Héctor Enrique|ar|||WM
Constant Djakpa||LEV,SGE
Laurie Cunningham|gb-eng|MUN,RMA
Ray Kennedy|gb-eng|ARS,LIV||CL
Ugo Locatelli|it|INT,JUV||WM
Wilson da Silva Piazza|br|||WM
Terry McDermott|gb-eng|LIV||CL
Ivan Jurić|hr||||ROM
Oscar Ortiz|ar|||WM
Luca Pellegrini|it|JUV,ROM,SGE
Sandro Raniere|br|TOT
Dieter Müller|de|VFB||DFB
Antônio Wilson Vieira Honório|br||Coutinho|WM
Sergio Camello|es|ATM
Giuseppe Cavanna|it|NAP||WM
Anass Salah-Eddine|nl|ROM
Alessandro Birindelli|it|JUV
Wolfgang Rolff|de|HSV,LEV||CL|SVW,VFB
Matthias Jaissle|de|VFB
Dieter Herzog|de|LEV||WM
Hans-Jürgen Dörner|de||||SVW
Hannes Löhr|de|||DFB
José Manuel Ochotorena|es|RMA
Mário Coluna|pt|||CL
Josep Maria Fusté|es|BAR||EM
Dieter Hecking|de|BMG||DFB|BMG,HSV,WOB|WOB
Rodrigo Ely|br,it|ACM
Marvin Ducksch|de|BVB,SVW
Iván Piris|it|ROM
Kiernan Dewsbury-Hall|gb-eng|CHE
Branimir Hrgota||BMG,SGE||DFB
Daniele Padelli|it|INT,LIV
Miguel Andreolo|uy,it|NAP|Michele Andreolo|WM
Aldo Olivieri|it|||WM|INT,JUV
Velibor Vasović||||CL|PSG
Leonardo Pavoletti|it|NAP
Lesley Ugochukwu|fr|CHE
Mateusz Klich|pl|WOB
Pablo Torre|es|BAR
Archie Gray|gb-eng|TOT
Gustavo Puerta||LEV||DFB
Frank Stapleton||ARS,MUN
Jérémy Jacquet|fr|LIV
Mario Varglien|it|JUV||WM|ROM
Renato Gaúcho|br|ROM
Klaus Fichtel|de|S04,SVW||DFB
Gedion Zelalem|de|ARS
Jørn Andersen|de|HSV,SGE
Christian Lell|de|FCB||DFB
Rubén Yáñez|es|RMA||CL
Christian Pander|de|S04||DFB
Joey Jones||CHE,LIV||CL
Jordan Larsson||S04||||BAR
Ervin Zukanović||ROM||||NAP
Peter Osgood|gb-eng|CHE
Mista|es|ATM||||RMA
Grischa Prömel|de|VFB
Jeff Reine-Adélaïde|fr|ARS
Pedro Chirivella|es|LIV
Emerson Thome|br|CHE
Diego Alonso|uy,it|ATM
Lionel Charbonnier|fr|||WM
Ânderson Polga|br|||WM
Karl Mai|de|FCB||WM
Josuha Guilavogui|fr|ATM,WOB||DFB
Tony Dunne||MUN||CL
Vahid Hashemian||FCB,HSV|Vahid Haschemian|DFB
Ben Woodburn||LIV||CL
Felix Kroos|de|SVW
Pietro Pellegri|it|ACM,ASM
Iván Marcano|es|ROM
Severino Reija|es|||EM
Óscar García Junyent|es|BAR|Óscar García
Abdoulay Konko|fr|||||JUV
Stuart Taylor|gb-eng|ARS,MCI
Chris Kirkland|gb-eng|LIV
Ariel Ibagaza|ar,es|ATM
David Mateos|es|RMA
Danny Mills|gb-eng|MCI
Luca Castellazzi|it|INT
Nicolas Douchez|fr|PSG
Djamel Abdoun|fr|MCI||||PSG
Sylvan Ebanks-Blake|gb-eng|MUN
Léo Baptistão|br|ATM
Gert Engels|de|BMG
Øyvind Leonhardsen||LIV,TOT
Tolgay Arslan|de,tr|HSV||||BVB
Felipe Mattioni|br|ACM
Pierre Womé||INT,ROM,SVW
Pascal Feindouno|fr|ASM
Flávio Conceição|br|BVB,RMA||CL
Adhemar|br|VFB|Adhemar Ferreira de Camargo Neto
Stephen Darby|gb-eng|LIV
Carlos Diogo|uy|RMA
Lloyd Kelly|gb-eng|JUV
Manuel del Moral Fernández|es|ATM|Manuel del Moral/Manu del Moral
Timothée Atouba||HSV,TOT
Karim Haggui||LEV,VFB
Víctor Ruiz|es|NAP||||BAR
Francisco Pavón|es|RMA
Pedro Munitis|es|RMA
Branko Oblak||FCB,S04
Fabio Liverani|it|NAP
Salvador Sadurní|es|BAR
Oliver Kirch|de|BMG,BVB|||BMG,HSV
Eusebio Di Francesco|it|ROM|||ROM
Rhian Brewster|gb-eng|LIV||||CHE
Ricardo Roberto Barreto da Rocha|br|RMA|Ricardo Rocha|WM
Igor Bišćan|hr|LIV
Matías Silvestre|ar|ACM,INT
Javier Urruticoechea|es|BAR
José Ramón Alexanko|es|BAR||CL
Pavel Kuka||VFB||DFB
Breno|br|FCB|Breno Borges/Breno Vinícius Rodrigues Borges|DFB
José Francisco Molina|es|ATM
Christian Schulz|de|SVW||DFB
Mohamadou Idrissou||BMG,SGE|Mohammadou Idrissou
Miguel Bernardo Bianquetti|es|BAR|Migueli
David Nugent|gb-eng|LIV
Ricardo Gallego|es|RMA
Dennis Viollet|gb-eng|MUN
Juan Gómez González|es|RMA|Juanito|||ATM
Mohamed Kallon||ASM,INT
Peter Withe|gb-eng|||CL
Raffael|br|BMG,S04|Raffael Caetano de Araújo
Bernardo Corradi|it|INT,MCI
Flemming Povlsen||BVB||EM
John Jensen||ARS,HSV||EM
Lars Ricken|de|BVB||CL
Bruno Uvini Bortolança|br|NAP,TOT|Bruno Uvini
Paulo Sérgio Rosa|br||Viola|WM
Ezekiel Fryers|gb-eng|MUN,TOT|Zeki Fryers
Samed Yeşil|de|LEV,LIV|Samed Yesil
Juan Manuel Asensi|es|BAR
Attilio Demaría|ar,it|INT||WM
Serey Dié||VFB||||CHE
Franco Selvaggi|it|INT,ROM||WM
Jonas Thern||NAP,ROM
Paulo César Lima|br||Paulo César Caju|WM
Roberto Mussi|it|ACM
Héctor Baley|ar|||WM
Fernando De Napoli|it|ACM,NAP||CL
Gianluca Lapadula|it|ACM||||JUV,NAP
Youssouf Mulumbu|fr|PSG
Brian Kidd|gb-eng|ARS,MCI,MUN||CL|MCI
Miguel Britos|uy|NAP
Emmanuel Rivière|fr|ASM
Nuno Tavares|pt|ARS
Ivan Cavaleiro|pt|ASM
José Villalonga|es|||CL,EM|ATM,RMA
Francis Lee|gb-eng|MCI
Aristide Guarneri|it|INT,NAP||CL,EM
Carlos José Castilho|br||Castilho|WM
Issa Kaboré||MCI,SVW
Samuel Lino|br|ATM
Armando Castellazzi|it|INT||WM|INT
John Bosman|nl|||EM
Néstor Clausen|ar|||WM
Thomas Dooley||LEV,S04||DFB
Luca Marrone|it|JUV
Giampiero Marini|it|INT|Gianpiero Marini|WM|INT
Rüdiger Abramczik|de|BVB,S04
Giacomo Bulgarelli|it|||EM
Daniel Bravo|fr|ASM,PSG||EM
Víctor Rodríguez Andrade|uy|||WM
Tommy Docherty||ARS,CHE|||CHE,MUN
Franco Tancredi|it|ACM,ROM
Martin Stranzl||BMG,VFB
Miguel Gutiérrez|es|LEV,NAP,RMA||CL
Thomas Helveg||ACM,BMG,INT
Oliver Norwood|gb-eng|MUN
Harald Nielsen||INT,NAP
Luis Islas|ar|ATM||WM
Federico Peluso|it|JUV
Mario Bertini|it|INT
Ron Flowers|gb-eng|||WM
Lucas Chevalier|fr|PSG||CL
Joaquín Peiró|es|ATM,INT,ROM||CL|ATM
Lewis Hall|gb-eng|CHE
Mika Godts|be|PSG
Mateus Fernandes|pt|TOT
Josh Acheampong|gb-eng|CHE
Marcelo Lipatín|uy|||||PSG
Anthony Le Tallec|fr|LIV||CL
José Águas|pt|||CL
Alan Mullery|gb-eng|TOT
Yvon Douis|fr|ASM
Feliciano Rivilla|es|ATM||EM||RMA
Michael Tarnat|de|FCB,MCI||CL,DFB
Isaac Hayden|gb-eng|ARS
Hennes Weisweiler|de|||DFB|BAR,BMG
Ezequiel Ponce|es,it,ar|ROM
Daniel Schwaab|de|LEV,VFB
Andreas Görlitz|de|FCB||DFB
Marlon Santos|br|BAR|Marlon
Éverton Santos|br|PSG|Éverton Leandro dos Santos Pinto
Rafael Borré||ATM,SGE,SVW|Rafael Santos Borré
Tom Ince|gb-eng|LIV
Julio Alberto Moreno|es|ATM,BAR|Julio Alberto
Zetti|br|||WM
Bruno Henrique|br|WOB
Loïc Négo|fr|ROM|Loïc Nego
Olivier Ntcham|fr|MCI
Ryan Kent|gb-eng|LIV
Giacomo Losi|it|ROM
André Cruz|br|ACM,NAP
Dino Sani|br|ACM||CL,WM
Rômulo|br,it|JUV
Mark Lawrenson|gb-eng|LIV||CL
Carlos Lapetra|es|||EM
Dženis Burnić||BVB,VFB
Jean-Pierre Adams|fr|PSG
Ivo Iličević|hr,de|HSV
Álvaro Fernández|es|||||ASM
Kenny Sansom|gb-eng|ARS
Flavio Roma|it|ACM,ASM
Michael Johnson|gb-eng|MCI
Dario Knežević|hr|JUV
Justin Hoyte|gb-eng|ARS
Ted Drake|gb-eng|ARS|||CHE
Simon Terodde|de|HSV,S04,VFB
Gai Assulin|es|MCI||||BAR
Roberto Fernández Bonillo|es|BAR|Robert Fernández
Reinhard Libuda|de|BVB,S04||DFB
Stefano Okaka|it|ROM
Ibrahim Ba|fr|ACM
Marco Caneira|pt|INT
Mark Bosnich||CHE,MUN
Houssine Kharja|fr|INT,ROM||||PSG
Javier Portillo|es|RMA|Javier García Portillo
Tamás Hajnal||BVB,S04,VFB
Luciano Galletti|ar|ATM,NAP
Matteo Brighi|it|JUV,ROM
Joaquín Caparrós|es|||||RMA
Germán Denis|ar|NAP
Bruno Zuculini|it,ar|MCI
Marcelo Bordon|br|S04,VFB
Herbert Kilpin|gb-eng|ACM|||ACM|INT
Guilherme Siqueira|br|ATM||||INT
Ruud Hesp|nl|BAR
Robert Acquafresca|it,pl|INT
Khalilou Fadiga|be|INT||||PSG
Ousmane Dabo|fr|ASM,INT,MCI
Sammy Lee|gb-eng|LIV||CL
Phil Thompson|gb-eng|LIV||CL
Fabián Carini|uy|INT,JUV
Paul Merson|gb-eng|ARS
Julio dos Santos|es|FCB,WOB||DFB
Alain Traoré|fr|ASM
Giandomenico Mesto|it|NAP
Paul Bosvelt|nl|MCI
Grzegorz Rasiak|pl|TOT
Sascha Riether|de|S04,WOB
Márton Fülöp||MCI,TOT
Neil Webb|gb-eng|MUN
Ferdinand Daučík|||||ATM,BAR
Arnold Mühren|nl|MUN||EM
Sébastien Pocognoli|be||||ASM
Erich Ribbeck|de||||BMG,BVB,FCB,LEV,SGE
Charlie Daniels|gb-eng|TOT
Ezequiel Schelotto|it,ar|INT
Luis Carniglia|ar|||CL|ACM,JUV,RMA,ROM
Anfilogino Guarisi|br|||WM
Dion Dublin|gb-eng|MUN
Eusebio Tejera|uy|||WM
Wim Suurbier|nl|S04||CL||ASM
Berry van Aerle|nl|||CL,EM
Michael Skibbe|de|S04|||BVB,LEV,SGE
Rubén Pérez|es|ATM|Rubén Pérez del Mármol
Howard Kendall|gb-eng||||MCI
Jean-Luc Ettori|fr|ASM
Carlos Augusto|br|INT
Adrián Bernabé|es|||||BAR,MCI
Anthony Modeste|fr|BVB
Pierre-Michel Lasogga|de|HSV,LEV,S04|||S04|WOB
Bruno Labbadia|de|FCB,HSV,SVW||DFB|HSV,LEV,VFB,WOB
Andre Wisdom|gb-eng|LIV
Antonio Angelillo|ar,it|ACM,INT,ROM|Antonio Valentín Angelillo
Bernhard Klodt|de|S04||WM
Jérémie Bréchet|fr|INT
Miguel Ángel Alonso|es|BAR|Periko Alonso
Rodrigo Zalazar|uy|S04,SGE
Alemão|br|ATM,NAP
Tomasz Wałdoch|pl|S04||DFB
Gökhan Töre|tr|HSV||||CHE,LEV
Sebastiano Esposito|it|INT
Hans-Josef Kapellmann|de|FCB|Jupp Kapellmann|CL,WM
Änis Ben-Hatira|de|HSV,SGE
Roberto Anzolin|it|JUV
Olaf Marschall|de|||DFB
Ravel Morrison|gb-eng|MUN
Rubens Fernando Moedim|br|JUV|Rubinho
Marcin Bułka|pl|PSG||||CHE
Franco Foda|de|LEV,VFB||DFB
Giancarlo Bercellino|it|JUV||EM
Gernot Rohr|de|FCB
Wolfgang Kleff|de|BMG||DFB,EM,WM
Arnaud Kalimuendo|fr|PSG,SGE
Herbert Erhard|de|FCB||WM
Thomas Allofs|de|||DFB
Luis Regueiro|es|RMA
Venio Losert|hr|BAR
Ricardo Villa|ar|TOT||WM
Josef Posipal|de|HSV||WM
Fritz Laband|de|HSV,SVW||WM
Richard Herrmann|de|||WM
Omar Mascarell|es|RMA,S04,SGE||DFB
Daniel Killer|ar|||WM
Edgar Ié|pt|BAR
Zé Roberto|br|S04|José Roberto de Oliveira
Miguel Ángel González Suárez|es|RMA
Marquitos|es|RMA||CL
Steve Bould|gb-eng|ARS
Destiny Udogie|it|TOT
Matty James|gb-eng|MUN
Daniel Didavi|de|VFB,WOB
Stan Mortensen|gb-eng|ARS
Aymoré Moreira|br|||WM
Roy Evans|gb-eng|LIV|||LIV
Julio Pérez|uy|||WM
Caner Erkin|tr|INT
Gerry Byrne|gb-eng|LIV||WM
Nathan Tella||LEV||DFB||ARS
Ishak Belfodil||INT,SVW||||PSG
Carlo Ceresoli|it|INT,JUV||WM
Carlo Parola|it|JUV|don panini||JUV
Marco Cassetti|it|ROM
Kota Takai||BMG,TOT|Kōta Takai
Christian Gross|||||S04,TOT,VFB
Rodrigo Mora|pt|ROM
Luigi Radice|it|ACM|||ACM,INT,ROM
Daniel Sanchez|fr|PSG
Christian Streich|de|VFB
Isaiah Brown|gb-eng|CHE|Izzy Brown
Xavi Espart|es|BAR
Manuel Velázquez|es|RMA||CL
Ramón Grosso|es|ATM,RMA||CL
Francesco Morini|it|JUV
Roger Schmidt|de||||LEV
Yannick Gerhardt|de|WOB
Matthieu Delpierre|fr|VFB
Giovanni Sio|fr|WOB
Giuliano Sarti|it|INT,JUV||CL
Tim Kleindienst|de|BMG
Mario Genta|it|JUV||WM
Nicola Leali|it|JUV
Nigel Clough|gb-eng|LIV,MCI
Benjamin Lecomte|fr|ASM,ATM
Zlatan Alomerović|de|BVB
Manu García|es|MCI
Rubén Olivera|uy|ATM,JUV
David Soria|es|RMA
Charly Musonda|be|CHE
Zoumana Camara|fr|INT,PSG
José Maria Rodrigues Alves|br||Zé Maria|WM
Edoardo Reja|it||||NAP
Nelson Vivas|ar|ARS,INT
Santiago Ascacíbar|ar|VFB
Zé Castro|pt|ATM
Djimi Traoré||ASM,LIV||CL
István Nyers|fr|BAR,INT,ROM
Gallego|es|BAR|Francisco Fernández Rodríguez
Frode Grodås||CHE,S04,TOT||DFB
Geert De Vlieger|be|MCI
Mathieu Bodmer|fr|PSG
Marco Giampaolo|it||||ACM
Sambou Yatabaré|fr|ASM,SVW
Faiq Bolkiah||ARS,CHE
Óscar|es|RMA|Óscar Rodríguez Arnaiz
Pál Csernai|||||BVB,FCB,SGE
Frédéric Veseli||||||MCI,MUN
Florian Kringe|de|BVB||DFB
Max Tonetto|it|ACM,ROM
Miquel Roqué Farrero|es|LIV|Miki Roqué
Gianluca Curci|it|ROM
Boubacar Sanogo||HSV,SVW||DFB
Jonathan Greening|gb-eng|MUN||CL
Paul Anderson|gb-eng|LIV
Jeong Woo-yeong||FCB,VFB
Adolfo Valencia||ATM,FCB
Sebastián Leto|ar|LIV
Nigel Winterburn|gb-eng|ARS
Fábio Rochemback|br|BAR
Ray Parlour|gb-eng|ARS
Ricardo Faty|fr|LEV,ROM
Jörg Heinrich|de|BVB||CL
Paulinho|br|LEV
Simone Verdi|it|ACM,NAP
Ian Crook|gb-eng|TOT
Juan José Nogués|es|BAR|||BAR
Alexander Baumjohann|de|BMG,FCB,S04||DFB
Cliff Bastin|gb-eng|ARS
Kees Kist|nl|PSG
Vitorino Antunes|pt|ROM
Ricardo López Felipe|es|ATM,MUN|Ricardo
Lincoln|br|S04|Lincoln Cássio de Souza Soares
Peter Niemeyer|de|SVW||DFB
Erwin Hoffer||NAP,SGE
Lorenzo Ariaudo|it|JUV
Ivan Pelizzoli|it|ROM
Domingo Tejera|uy|||WM
Michael Agazzi|it|ACM
Horst Szymaniak|de|INT
Max Lorenz|de|SVW||DFB
Steffen Freund|de|BVB,S04,TOT||CL,EM
Matías González|uy|||WM
Gabriel Calderón|ar|PSG
André Hahn|de|BMG,HSV
Sebastiano Rossi|it|ACM||CL
Luis Molowny|es|RMA|||RMA
Billy McNeill||||CL|MCI
Lucien Muller|fr|BAR,RMA|||ASM,BAR
Yacine Adli|fr|ACM,PSG
Darío Rodríguez|uy|S04
Marko Rehmer|de|SGE
Winfried Schäfer|de|BMG||DFB|VFB
Hans Pflügler|de|FCB||DFB,WM
José Eulogio Gárate|es|ATM
Salih Uçan|tr|ROM
Joan Segarra|es|BAR
Igor Michailowitsch Schalimow||INT,NAP|Igor Shalimov
José Daniel Valencia|ar|||WM
Gianni De Biasi|it|INT
Philippe Bergeroo|fr||Philippe Bergerôo|EM|PSG
Max Merkel|de||||ATM,BVB,S04
Uwe Rösler|de|MCI
Bernd Storck|de|BVB||DFB|VFB
Ángel Rodríguez Díaz|es|RMA|Ángel Luis Rodríguez Díaz
Nehuén Pérez|ar|ATM
Georg Niedermeier|de|VFB||||FCB
Armin Veh|de|BMG|||HSV,SGE,VFB,WOB
Aníbal Paz|uy|||WM
Pietro Arcari|it|ACM,NAP||WM
Josep Martínez|es|INT,RBL||DFB||BAR
Devyne Rensch|nl|ROM
Karl Del’Haye|de|BMG,FCB|Karl Del'Haye|EM
Julian Schuster|de|VFB
Stephan Schröck|de|SGE
Ditmar Jakobs|de|HSV||CL,DFB
Franz Binder|de|||DFB
Junior Messias|br|ACM
Helmut Kremers|de|BMG,S04||DFB,WM|S04
Martin Max|de|BMG,S04||DFB
Francesco Antonioli|it|ACM,ROM
Benito Lorenzi|it|INT
Heinrich Kwiatkowski|de|BVB,S04|Heinz Kwiatkowski|WM|BVB
George Eastham|gb-eng|ARS||WM
Gary Bailey|gb-eng|MUN
Oscar Garré|ar|||WM
Giuseppe Dossena|it|||WM
David Barral|es|||||RMA
Jean-Marc Ferreri|fr|||CL,EM
Olcay Şahan|tr,de|||||BMG,LEV
Josip Radošević|hr|NAP
Carlos Alcaraz|ar|JUV|Charly Alcaraz
Boris Živković|hr|LEV,VFB
Giovanni Lodetti|it|ACM||CL,EM
Miguel Capuccini|uy|||WM
Pedro Pasculli|ar|||WM
Guido Masetti|it|ROM||WM|ROM
Alan Kennedy|gb-eng|LIV||CL
Tim Sherwood|gb-eng|TOT|||TOT
Matteo Ruggeri|it|ATM
William Martínez|uy|||WM
Sebastiano Nela|it|NAP,ROM
Ernesto Castano|it|JUV||EM
Marcelo Trobbiani|ar|||WM
Luke Ayling|gb-eng|ARS
Ismaël Gharbi|es|PSG
Tom Bischof|de|FCB||DFB
Valentín Carboni|it,ar|INT
Jonas Urbig|de|FCB||DFB
Can Uzun|tr|SGE
Héctor Fort|es|BAR
Jesús Garay|es|BAR
Nico Van Kerckhoven|be|BMG,S04||DFB
Piero Pasinati|it|ACM|Pietro Pasinati|WM
José Araquistáin|es|RMA||CL
José Basualdo|ar|VFB
Emilio Recoba|uy|||WM
Karl-Heinz Körbel|de|SGE||DFB|SGE
Antonio Maceda|es|RMA
Simone Scuffet|it|NAP
Nicolás López|uy|ROM
Armando Izzo|it|NAP
Rubén Sobrino|es|MCI,RMA
Tony Dorigo|gb-eng|CHE
Gerard Gumbau|es|BAR
Jonjoe Kenny|gb-eng|S04
Mike Summerbee|gb-eng|MCI
Lucidio Sentimenti|it|JUV
Luis Carreras|es|ATM,BAR|Lluís Carreras
Josh Onomah|gb-eng|TOT
Sheyi Ojo|gb-eng|LIV
Almamy Touré||ASM,SGE
Luca Waldschmidt|de|HSV,SGE,WOB
Joel Pereira|pt|MUN
Francesc Arnau|es|BAR
Hugo Ibarra|ar|ASM
Marc Oliver Kempf|de|SGE,VFB
Semi Ajayi|gb-eng|ARS
Zoilo Saldombide|uy|||WM
David Martin|gb-eng|LIV
Jelle Van Damme|be|SVW
Dida|br||Edvaldo Alves de Santa Rosa|WM
Jonas Eduardo Américo|br||Edu|WM
Abel Braga|br|PSG
Juan Antonio Señor|es|RMA
Mauricio Pineda|ar|NAP
Yann Karamoh|fr|INT
Daniel Xuereb|fr|PSG
Eraldo Pecci|it|NAP
Ernesto Chevantón|uy|ASM|Ernesto Javier Chevantón
Junior Malanda|be|WOB||DFB
Vitaly Janelt|de|||||HSV,RBL
Pol Lirola|es|JUV
Alberto Bueno|es|RMA
Mario Pizziolo|it|||WM
Darko Čurlinov||S04,VFB
Rolando Bianchi|it|MCI
Keirrison|br|BAR
Jan Schlaudraff|de|BMG,FCB||DFB
Valerio Fiori|it|ACM
Abel Resino|es|ATM|||ATM
Rodrigo Possebon|br,it|MUN
Enzo Zidane|fr,es|RMA||CL||JUV
Adaílson Pereira Coelho|br|WOB|Abuda
Carlos Vinícius|br|ASM,NAP,TOT
Josemi|es|LIV||CL
Rubén Gracia Calmache|es|ATM|Rubén Gracia/Cani
Adi Hütter|||||ASM,BMG,SGE
Guglielmo Stendardo|it|JUV,NAP
Miguel Oviedo|ar|||WM
Adrián González|es|RMA
Giovanni Silva de Oliveira|br|BAR
José María Romero|es|ACM,ATM|José Mari
Antonio Donnarumma|it|ACM||||NAP
Trevor Sinclair|gb-eng|MCI
Luca Cigarini|it|NAP
Willy Aubameyang||ACM||||BVB
Luis García Fernández|es|RMA
Alexander Zickler|de|FCB||CL
Laurent Robert|fr|PSG
Miguel Reina|es|ATM,BAR
Roberto Óscar Bonano|ar|BAR|Roberto Bonano/Roberto Oscar Bonano
Andrea Carnevale|it|NAP,ROM
Ulrich Biesinger|de|||WM
Andreas Thom|de|LEV||DFB
Herbert Zimmermann|de|FCB||CL,DFB,EM
Jonathan Cícero Moreira|br,it|INT|Jonathan Moreira
Luca Bucci|it|NAP
Dario José dos Santos|br||Dadá Maravilha|WM
Bastian Oczipka|de|LEV,S04,SGE
Pahiño|es|RMA
Aldo Maldera|it|ACM,ROM
Delio Onnis|ar|ASM
Víctor|es|RMA|Víctor Sánchez|CL
Ola John|nl|HSV
Philipp Wollscheid|de|LEV,WOB
Kyle Bartley|gb-eng|ARS
Sammy McIlroy||MCI,MUN
Martí Ventolrà|es|BAR
Erik Thorstvedt||BMG,TOT
Alain Roche|fr|PSG
José Rodríguez|es|RMA|José Rodríguez Martínez
Colin Dagba|fr|PSG
Rabbi Matondo||S04||||MCI
Jamal Blackman|gb-eng|CHE
Jonathan Burkardt|de|SGE
Jens Hegeler|de|LEV
Uli Stein|de|HSV,SGE||CL,DFB
Dedê|br|BVB
Nico Yennaris|gb-eng|ARS|Li Ke
Hélder Costa|pt|ASM
Tarik Oulida|nl|||CL
Giancarlo Marocchi|it|JUV||CL
Carlos Aguilera|es|ATM
Chico|es||José Manuel Flores|||BAR
Sacha Boey|fr|FCB
Leonidas Stergiou||VFB||DFB
Henning Jensen||BMG,RMA||DFB
Norbert Eder|de|FCB||DFB
Enzo Millot|fr|ASM,VFB||DFB
José Pastoriza|ar|ASM|||ATM
Fritz Szepan|de|S04||DFB|S04
Heiko Herrlich|de|BMG,BVB,LEV||CL,DFB|LEV
Michael Frontzeck|de|BMG,MCI,VFB|||BMG,WOB
David Abraham|ar|SGE||DFB
Armando Picchi|it|INT||CL|JUV
Caspar Memering|de|HSV,S04||DFB,EM||SVW
Karl Allgöwer|de|VFB
Gérard Janvion|fr|PSG
Johnny Ekström||FCB,SGE
Kurt Jara||S04|||HSV
Matthias Herget|de|S04||DFB
Mirko Votava|de|ATM,BVB,SVW|Miroslav Votava|DFB,EM|SVW
Paul Mebus|de|||WM
Oliver Reck|de|S04,SVW||DFB,EM|S04
Salva Ballesta|es|ATM
Alan Smith|gb-eng|ARS
John Connelly|gb-eng|MUN||WM
Rubén Pagnanini|ar|||WM
Lido Vieri|it|INT||EM
Håvard Flo||SVW||DFB
Newton de Sordi|br||Nílton de Sordi/Nílton De Sordi|WM
Juan López|uy||Juan López Fontana|WM
Rubén Morán|uy|||WM
Renato Olmi|it|INT,JUV||WM
Humberto Maschio|ar,it|INT
Lazar Samardžić|de|RBL
Fulvio Bernardini|it|INT,ROM|||ROM
Junior Fernándes|br|LEV|Júnior Fernándes
Pau Víctor|es|BAR
Mario Gila|es|ACM,RMA
Bryan Zaragoza|es|FCB,ROM
Omari Hutchinson|gb-eng|ACM,CHE||||ARS
Nicolas Isimat-Mirin|fr|ASM
Tommy Smith|gb-eng|LIV||CL
Bernard Allou|fr|PSG
Luca Jaquez||VFB||DFB
Chido Obi||MUN||||ARS
Geovany Quenda|pt|CHE
Marco Palestra|it|CHE||||INT
Jiří Němec||S04||DFB
Rob Friend||BMG,SGE
Héctor Zelada|ar|||WM
Steve Heighway||LIV||CL
Mario Perazzolo|it|||WM
Thierry Tusseau|fr|||EM
Giuseppe Savoldi|it|NAP
Luciano Castellini|it|NAP|||INT
Marcel Tisserand|fr|ASM,WOB
Pablo Felipe Teixeira|br|||||RMA
Álvaro Medrán|es|RMA
Hrvoje Milić|hr|NAP
Paulo Assunção|br|ATM
João Domingos Pinto|pt|||CL
Steve Hodge|gb-eng|TOT
Sinan Kurt|de,tr|FCB||||BMG
William Ayache|fr|PSG
Patric|es|BAR|Patricio Gabarrón
Alex Werner|ar|ATM|Axel Werner/Áxel Werner
Jean-Kévin Augustin|fr|ASM,PSG,RBL
Pachín|es|RMA||CL
Sergi Canós|es|BAR,LIV
Keko|es|ATM
Zoran Mamić|hr|LEV
Marco Antônio Feliciano|br||Marco Antônio|WM
Leivinha|br|ATM
Djamel Belmadi||MCI,PSG
Niklas Dorsch|de|FCB
Joel Camargo|br|PSG||WM
Geovanni|br|BAR,MCI|Geovanni Deiberson Maurício
Ángel Melogno|uy|||WM
Luis García Plaza|es|ATM
Matej Delač|hr|CHE
Stefan Bell|de|SGE
Alejandro Fernández Iglesias|es|RMA|Álex Fernández
Giovanni Stroppa|it|ACM||CL
Roberto López Ufarte|es|ATM
Carlo Pinsoglio|it|JUV
Sergio Omar Almirón|ar|||WM
Dave Beasant|gb-eng|CHE,TOT
Steve Nicol||LIV||CL
Damien Plessis|fr|LIV
Mike Phelan|gb-eng|MUN|||MUN
José Bordalás|es|BAR
Luis Jiménez|it|INT|Luis Antonio Jiménez
Ian Michael Walker|gb-eng|TOT|Ian Walker
Pedro Botelho|br|ARS|Pedro Mamerto Silva Botelho
Joe Mercer|gb-eng|ARS|||MCI
Tabaré Viudez|uy|ACM
Davide Lanzafame|it|JUV
Rubén Miño|es|BAR
Iván Sánchez Rico Soto|es||Riki|||ATM,RMA
Sylvain Armand|fr|PSG
Ronald Waterreus|nl|MCI
Frédéric Piquionne|fr|ASM
José Luis Capón|es|ATM
Habib Bellaïd|fr|SGE
Matuzalém|br|NAP
Bernard Mendy|fr|PSG
Mateu Morey|es|BVB||DFB||BAR
Gaby Mudingayi|be|INT
Bruno Saltor|es||||CHE
Dominik Kaiser|de|RBL
Filip Daems|be|BMG
Tomás Mejías|es|RMA
Clément Chantôme|fr|PSG
Bruno Peres|br|ROM
Samuele Longo|it|INT
Artur Jorge|pt|||CL|PSG
Tiago Djaló|pt|JUV||||ACM
Álex Collado|es|BAR
Angelo Sormani|it,br|ACM,NAP,ROM||CL|NAP,ROM
Klaus Toppmöller|de||||HSV,LEV,SGE
Elías Mendes Trindade|br|ATM|Elias/Elias Mendes Trindade
Sandro Puppo|it|INT,ROM|||BAR,JUV
Domènec Balmanya|es|BAR|||ATM,BAR
Franck Sauzée|fr|ASM||CL
Jorge Otero|es|ATM
Steve Archibald||BAR,TOT
Sergio Sánchez|es||Sergio Sánchez Ortega|||RMA
Tim Flowers|gb-eng|MCI
Giuseppe Furino|it|JUV
Albano Bizzarri|ar|RMA
Emiliano Velázquez|uy|ATM
Juan Ramón López Caro|es||||RMA
Danny Latza|de|S04
Salvatore Bagni|it|INT,NAP
Niclas Jensen||BVB,MCI
Nicolai Müller|de|HSV,SGE
Dennis Diekmeier|de|HSV,SVW
Philipp Köhn|de|ASM,RBL||||S04,VFB
Albert Brülls|de|BMG||DFB
Uwe Reinders|de|SVW
Francesco Moriero|it|ACM,INT,NAP,ROM
Antoine Kombouaré|fr|PSG|||PSG
Antonello Cuccureddu|it|JUV
Júlio César da Silva|br|BVB,JUV,SVW|Júlio César|CL
Alfréd Schaffer||FCB,HSV,SGE|||FCB,ROM
Oka Nikolov|de|SGE
Mehmet Ekici|tr,de|FCB,SVW
Carlos Riolfo|uy|||WM
Bruno Giordano|it|NAP
Roberto Miranda|br|||WM
Patrick Ochs|de|SGE,WOB||DFB||FCB
Hans Bauer|de|FCB||DFB,WM
Manfred Burgsmüller|de|BVB,SVW
Lukas Rupp|de|BMG,VFB
Fahrudin Jusufi||SGE|||S04
Norbert Nigbur|de|S04||DFB,WM
Sergio Brio|it|JUV||CL
Japhet Tanganga|gb-eng|TOT
Ivica Horvat||SGE|||S04,SGE
Günter Hermann|de|SVW||DFB,WM
Dieter Burdenski|de|S04,SVW
Marco Engelhardt|de|||DFB
Paul Steiner|de|||DFB,WM
Mark Hateley|gb-eng|ACM,ASM
Derlei|br|||CL
Pedro Contreras|es|RMA
Mohammed Abu||MCI,SGE
Fabián O’Neill|uy|JUV|Fabián O'Neill
Paul-Georges Ntep|fr|WOB
Pietro Paolo Virdis|it|ACM,JUV||CL
Fabio Cudicini|it|ACM,ROM||CL
Juan Carlos González|uy|||WM
Luigi De Agostini|it|INT,JUV
Humberto Coelho|pt|PSG
Soualiho Meïté|fr|ACM,ASM
Attilio Lombardo|it|JUV||CL|MCI
Manuel Sanchís|es|RMA|Manuel Sanchís Martínez|CL||BAR
Marcos Alonso Peña|es|ATM,BAR|Marcos Alonso||ATM|RMA
Sonny Kittel|de,pl|HSV,SGE
Stephan Engels|de|||DFB
Felix Wiedwald|de|SGE,SVW
El Bilal Touré||VFB||DFB
David Wagner||S04,SGE|||BVB,S04
Heriberto Herrera|es|ATM|||INT,JUV
Aleksandar Ignjovski|de|SGE,SVW
Albert Rust|fr|ASM||EM
Andri Guðjohnsen||||||BAR,RMA
Omar Rekik|nl|ARS||||MCI
Julio César Britos|uy|RMA||WM
Juan Carlos Calvo|uy|||WM
Rinus Israël|nl|||CL
Carlos Tapia|ar|||WM
Lajos Détári||SGE||DFB
Bruno Chizzo|it|ACM||WM
Daniel Peretz||FCB,HSV
Ansgar Knauff|de|BVB,SGE
Giuseppe Zappella|it|ACM
Cristian Volpato|it|ROM
Romano Fogli|it|ACM||CL
David Aganzo|es|RMA
Igor de Camargo|be|BMG
Delfí Geli|es|ATM,BAR
Aarón Anselmino|ar|BVB,CHE|Aaron Anselmino
Dominique Baratelli|fr|PSG
Giovanni Leoni|it|LIV
Marco Höger|de|S04||||LEV
Sjaak Swart|nl|||CL
Luciano Spinosi|it|ACM,JUV,ROM|||ROM
Dro Fernández|es|BAR,PSG||CL
Ludo Coeck|be|INT
Hervin Ongenda|fr|PSG
Mariano García Remón|es|RMA|||RMA
Markus Weinzierl|de|FCB|||S04,VFB
Fernando Cruz|pt|PSG||CL
Álex Moreno|es|BAR|Alexandre Moreno Lopera
Federico Bonazzoli|it|INT
Nathan Allan de Souza|br|CHE|Nathan
Franz Roth|de|FCB||CL,DFB
Rudi Kargus|de|HSV||DFB
Willi Koslowski|de|S04|||S04
Pascal Cygan|fr|ARS
Harald Konopka|de|BVB||DFB
Donis Avdijaj|de|S04
Anastasios Donis||JUV,VFB|Tasos Donis
Reece Oxford|gb-eng|BMG||||TOT
José Marcelo Ferreira|br|INT|Zé Maria
Zé Elias|br|INT,LEV
Jerome Sinclair|gb-eng|LIV
Rodrigo Batata|br|PSG
Donato Gama da Silva|br|ATM|Donato Gama da Silveira
Lee Martin|gb-eng|MUN
Albert Tomas|es|BAR|Albert Tomàs
Fernando Moner|ar|ATM
Bernardo Fernandes da Silva Junior|br|RBL|Bernardo
Luís Pereira|br|ATM
Jake Clarke-Salter|gb-eng|CHE
José Vicente Sánchez|es|BAR
Marnick Vermijl|be|MUN
Ramón de la Fuente|es|ATM|Ramón de la Fuente Leal||ATM
Oreco|br|||WM
Léo Duarte|br|ACM
Anthony Gardner|gb-eng|TOT
Jair Marinho de Oliveira|br||Jair Marinho|WM
Philippe Sandler|nl|MCI
Marcelinho|br|WOB|Marcelinho Paraíba
Jean Petit|fr|ASM|||ASM
Santiago García|ar|SVW
Borja González|es|ATM|Borja Bastón
Annibale Frossi|it|INT|||INT,NAP
Antonio Doblas|es|NAP|Toni Doblas
Caio Henrique|br|ASM,ATM
Stephy Mavididi|gb-eng|JUV||||ARS
Éric Di Meco|fr|ASM||CL
Max Grün|de|BMG,WOB||DFB||FCB
Marc Stendera|de|SGE||DFB
Mark Uth|de|S04
Paolo Orlandoni|it|INT
Michael Ball|gb-eng|MCI
Bertrand Crasson|be|NAP
Antonio Chimenti|it|JUV,ROM
Mariano González|ar|INT
Mark Randall|gb-eng|ARS
Koray Günter|de,tr|BVB
Gaetano D’Agostino|it|ROM|Gaetano D'Agostino
Marco Richter|de|HSV
Michele Di Gregorio|it|INT,JUV
Jesús Dátolo|ar|NAP
José Touré|fr|ASM
Alex Silva|br|HSV
Marco Ballotta|it|INT
Dominik Kohr|de|LEV,SGE
Stan Collymore|gb-eng|LIV
Jay Simpson|gb-eng|ARS
Valérien Ismaël|de,fr|FCB,SVW||DFB|WOB
David Jones|gb-eng|MUN
Alcides Araújo Alves|br|CHE,S04
Damià Abella Pérez|es|BAR|Damià Abella
Júlio Sérgio Bertagnoli|br|ROM
Patrice Loko|fr|PSG
Alex Pritchard|gb-eng|TOT
Wjatschaslau Hleb||HSV|Vyacheslav Hleb|||VFB
Atakan Karazor|tr,de|VFB||DFB||BVB
Ben Davies|gb-eng|LIV
Philipp Bargfrede|de|SVW
Steve Marlet|fr|WOB||||PSG
Rubén Rochina|es|||||BAR
Wilfried Hannes|de|BMG,S04
Andrzej Juskowiak|pl|BMG,WOB
Lars Lukas Mai|de|FCB,SVW||DFB
Alberto Entrerríos|es|BAR
Mark Wright|gb-eng|LIV
Cyril Domoraud||ASM,INT||||ACM
Markus Feulner|de|BVB,FCB||DFB
Alexander Ring||BMG||||LEV
Ben Alnwick|gb-eng|TOT
Tony Jantschke|de|BMG
Walter Junghans|de|FCB,LEV,S04||DFB,EM
Kaio Jorge|br|JUV
Víctor Vázquez|es|BAR|Víctor Vázquez Solsona
Luis Hernández Rodríguez|es||Luis Hernández|||RMA
Mounir Obbadi||ASM,PSG
Tommaso Berni|it|INT
Conny Torstensson||FCB||CL
Adil Aouchiche|fr|PSG,S04
Wellington Alves da Silva|br|ARS|Wellington Silva
Michel Bibard|fr|PSG
Ottavio Bianchi|it|ACM,NAP|||INT,NAP,ROM
Lionello Manfredonia|it|JUV,ROM
Michael Folorunsho|it|NAP
Holger Hieronymus|de|HSV||CL|HSV
Wolfram Wuttke|de|BMG,HSV,S04
Taylor Harwood-Bellis|gb-eng|MCI
Gerhard Tremmel|de|SVW||||FCB
Maurizio Gaudino|de|MCI,SGE,VFB
Walid Cheddira|it|NAP
Giuseppe Galderisi|it|ACM,JUV
Marco Russ|de|SGE,WOB||DFB
Llorenç Serra Ferrer|es||Lorenzo Serra Ferrer||BAR
Gianluigi Lentini|it|ACM||CL
Don Howe|gb-eng|ARS|||ARS
Ronny Rosenthal||LIV,TOT
Alexander Esswein|de|VFB,WOB
Patrik Ćavar|hr|BAR
Aldo Donati|it|INT,ROM||WM
Pablo Maqueda|es|BAR
Ezequiel Fernández|ar|LEV|Ezequiel Fernández/Equi Fernández
Miquel Soler|es|ATM,BAR,RMA
Kevin Campbell|gb-eng|ARS
Mikel Lasa|es|RMA
Titi Camara|fr|LIV
Pedro María Artola|es|BAR
Ferhan Hasani|de|WOB
Gino Pivatelli|it|ACM,NAP||CL
Javier Pinola|ar|ATM||DFB
Juan Simón|ar|ASM
Gonzalo Bergessio|ar|RMA
Danilo Avelar|br|S04||DFB
Conduelo Píriz|uy|||WM
Diego Fuser|it|ACM,ROM
Giorgio Ferrini|it|||EM
Massimo Carrera|it|JUV,NAP||CL|JUV
Bruno Mora|it|ACM,JUV||CL
João Carlos Teixeira|pt|LIV
Michael Hector||CHE,SGE
Fabio Miretti|it|JUV
Lorenzo Lucca|it|NAP|Lorenzo Giacomo Lucca
Laureano Sanabria Ruiz|es|RMA
Marquinhos|br|ARS
Claudio Sala|it|NAP
Iván Fresneda|es|RMA
Wesley|br|ROM|Wesley França
Alejo Véliz|ar|TOT
Álvaro Rodríguez|es,uy|RMA
Brajan Gruda|de|RBL
Miguel de las Cuevas|es|ATM
Jacobo Ramón|es|RMA
Dragan Holcer||S04,VFB
Victor Skripnik||SVW|Viktor Skrypnyk/Viktor Skripnik|DFB|SVW
Bernd Krauss|de|BMG,BVB|||BMG,BVB
Chema|es|RMA,VFB|Chema Andrés
Paolo Barison|it|ACM,NAP,ROM|||ACM
Thiago Pitarch|es|RMA||||ATM
Luis María Echeberría|es|||EM
Vicente Miera|es|RMA|||ATM
Hendrik Bonmann|de|BVB||DFB||S04
Timo Baumgartl|de|S04,VFB
Federico Mattiello|it|JUV
Juan Alonso|es|RMA||CL
Pascal Stenzel|de|BVB,VFB||DFB
Rodri|es|BAR|Sergio Rodríguez García
Artur Moraes|br|ROM
Paolo Conti|it|ROM
Victor Pálsson||S04||||LIV
Janis Blaswich|de|BMG,LEV,RBL||DFB
Florian Lejeune|fr|MCI
Marcos Assunção|br|ROM
Allan|br|LIV,SGE
Cameron Brannagan|gb-eng|LIV
Marcelo Saracchi|uy|RBL
Oriol Riera|es|BAR
Cristiano Lupatelli|it|ROM
Jack Harrison|gb-eng|MCI||||LIV,MUN
Leandro Cabrera|uy|ATM
Tomás Reñones|es|ATM|Tomás Reñones Crego|||BAR
Sylvain N'Diaye|fr|ASM|Sylvain N’Diaye
Luis Rijo|uy|||WM
Álvaro Mejía|es|RMA|Álvaro Mejía Pérez
Ásgeir Sigurvinsson||FCB,VFB||DFB
Antonio Betancort|es|RMA||CL
Ramón Heredia|ar|ATM,PSG
Altair|br|||WM
Mario Magnozzi|it|ACM|||ACM
Dalbert Henrique|br|INT|Dalbert
Francisco Montañés|es|BAR|Paco Montañés
Aymen Barkok||S04,SGE||DFB
Andrea Pinamonti|it|INT
Adrián Ortolá|es|BAR
Carlos Romero|uy|||WM
Christian Clemens|de|S04
Juan Valera Espín|es|ATM
Mauro Esposito|it|ROM
Corentin Jean|fr|ASM
Guido Carrillo|ar|ASM
Gavin Hoyte|gb-eng|ARS
Kerrea Gilbert|gb-eng|ARS
Michele Pazienza|it|JUV,NAP
Antonio Olmo|es|BAR
Mauro Goicoechea|uy|ROM
Željko Čajkovski||SVW|||FCB
Agostino Di Bartolomei|it|ACM,ROM
Laurent Bonnart|fr|ASM
Mathías Cardaccio|uy|ACM
Jack Hobbs|gb-eng|LIV
Manuele Blasi|it|JUV,NAP,ROM
Rudi Assauer|de|BVB,SVW|||S04,SVW
Stanley N’Soki|fr|PSG|Stanley Nsoki
Carlos Bueno|uy|PSG
Davide Di Gennaro|it|ACM
Diego Klimowicz|ar|BVB,WOB
Radosław Kałużny|pl|LEV
Heinz Kubsch|de|||WM
Norbert Meier|de|BMG,SVW|||BMG
Francesco Bardi|it|INT
Antonio Floro Flores|it|NAP
Ewerthon|br|BVB,VFB
Srđan Lakić|hr|SGE,WOB
Ron Springett|gb-eng|||WM
Francisco Rufete|es|BAR
Juan Velasco Damas|es|ATM
Aleandro Rosi|it|ROM
Malik Fathi|de||||VFB
Christoph Moritz|de|HSV,S04
Francesco Guidolin|it||||ASM
José Manuel Jiménez Ortiz|es|||||ATM
Manfred Binz|de|BVB,SGE||DFB
Roberto Tricella|it|INT,JUV
Tommaso Pobega|it|ACM
José Guilherme Baldocchi|br|||WM
Michael Zorc|de|BVB||CL,DFB
Sebastián Riep|ar|BAR|Rodrigo Riep
Christian Dalger|fr|ASM
António Simões|pt|||CL
Raphael Schäfer|de|VFB||DFB
Poli Rincón|es|RMA|Hipólito Rincón
Peniel Mlapa|de|BMG
Mickaël Madar|fr|ASM,PSG
Rubén Garabaya|es|BAR
Karl-Heinz Metzner|de|||WM
Erwin Kremers|de|BMG,S04||DFB,EM
Eberhard Vogel|de||||BMG
Faustino Anjorin|gb-eng|CHE|Tino Anjorin
Günter Sawitzki|de|VFB||DFB
Klaus-Dieter Sieloff|de|BMG,VFB||DFB
Paulo Rink|de|LEV
Stefan Klos|de|BVB||CL
Arsenio Iglesias|es||||RMA
Lee Sharpe|gb-eng|MUN
Steve McMahon|gb-eng|LIV,MCI
Clive Allen|gb-eng|ARS,CHE,MCI,TOT|||TOT
David di Tommaso|fr|ASM|David Di Tommaso
Sílvio Manuel Azevedo Ferreira Sá Pereira|pt|ATM|Sílvio Manuel Pereira/Sílvio
Francisco Bru|es|BAR|||RMA
Miguel Tendillo|es|RMA
Lisandro Ezequiel López|ar|INT
Vadis Odjidja-Ofoe|be|HSV
George Armstrong|gb-eng|ARS
Massimo Maccarone|it|ACM
Lucas Bernardi|ar|ASM
Ryan Fredericks|gb-eng|TOT
Mustafa İzzet|tr,gb-eng|CHE|Muzzy Izzet
Javier Farinós|es|INT
Paul Parker|gb-eng|CHE,MUN
José María Zárraga|es|RMA||CL
Ramón Calderé|es|BAR
Bent Christensen Arensøe||S04||EM
Michelangelo Albertazzi|it|ACM
John Bostock|gb-eng|TOT
Juan Burgueño|uy|||WM
Filippo Galli|it|ACM||CL
Juan Carlos Pérez López|es|RMA|Juan Carlos
Claudio Husaín|ar|NAP
Luca Caldirola|it|INT,SVW
Martín Marculeta|es|ATM|||ATM
Gianni Guigou|uy|ROM
Andrzej Buncol|pl|LEV|||LEV
Nicolao Dumitru|it|NAP
Juan Carlos Lorenzo|ar|ATM|||ATM,ROM
Teden Mengi|gb-eng|MUN
Carles Planas|es|||||BAR
Ernesto Vidal|uy|||WM
Jan Furtok|pl|HSV,SGE
Carlo Mazzone|it|ROM|||NAP,ROM
Júnior Caiçara|br|S04
Dário Essugo|pt|CHE
Jordi Roura|es|BAR|Jordi Roura Solà
Samuel Iling-Junior|gb-eng|JUV||||CHE
Ferran Jutglà|es|BAR
Adam Aznou||FCB||||BAR
Gabriel Moscardo|br|PSG
Vincent Guérin|fr|PSG
Dominique Bathenay|fr|PSG
Markus Steinhöfer|de|SGE||||FCB
Enrique Mateos|es|RMA||CL
Jean-François Domergue|fr|||EM
Nico Claesen|be|TOT,VFB
Tomasz Hajto|pl|S04||DFB
Jorge Franco Alviz|es||Jorge Franco/Burgui|||RMA
Réver Humberto Alves Araújo|br|WOB|Réver
Alfred Nijhuis|nl|BVB
Lars Unnerstall|de|S04
Jean-François Larios|fr|ATM
Leon Benko|hr|||DFB
Gerrie Mühren|nl|||CL
Gabriel Boschilia|br,it|ASM
Reece James|gb-eng|MUN
Jimmy Case|gb-eng|LIV||CL
Peter Van der Heyden|be|WOB
Tony Book|gb-eng|MCI|||MCI
Aurelio Milani|it|INT||CL
Andreas Reinke|de|HSV,SVW||DFB
Marvin Friedrich|de|BMG,S04
Leart Paçarada|de||Leart Paqarada|||LEV,SVW
Timon Wellenreuther|de|S04,WOB
Mark Robins|gb-eng|MCI,MUN
Michael Robinson||LIV,MCI||CL
Iván Cuéllar|es|ATM
Rafael Lesmes|es|RMA||CL||ATM
Zlatan Bajramović|de|S04,SGE|||HSV
David Lombán|es|BAR
Johannes Eggestein|de|SVW
Stan Bowles|gb-eng|MCI
Rodolfo Pini|uy|||WM
Antonio Jiménez Sistachs|es|ATM,BAR|Toni Jiménez
Bryan Rabello|pl|RMA
José Manuel Arnáiz Díaz|es|BAR|José Arnaiz/José Arnáiz
Sebastián Losada|es|ATM,RMA
Christian Früchtl|de|FCB||CL,DFB
Alain Couriol|fr|ASM,PSG
Marc Valiente|es|BAR
Leonardo Rodríguez|ar|BVB
Marco Antônio de Mattos Filho|br|ROM|Marquinho
Francisco Villarroya|es|RMA
Ado|br|||WM
Thomas Eisfeld|de|ARS||||BVB
Aloísio Pires Alves|br|BAR
Giuseppe Sabadini|it|ACM
Juan Manuel López|es|ATM
Pedro Uralde|es|ATM
Zequinha|br|||WM
Gonzalo García García|uy|RMA
Kevin N'Doram|fr|ASM|Kévin N’Doram
Didier Digard|fr|PSG
Ovie Ejaria|gb-eng|LIV||||ARS
Sergio Gori|it|INT,JUV
Jesús Glaría|es|ATM
Ohis Felix Uduokhai|de|WOB|Felix Uduokhai
Javier Paredes|es|RMA
Marc Navarro|es|BAR
Irvin Cardona|fr|ASM
Jorge Cuenca|es|BAR
Craig Johnston|gb-eng|LIV||CL
Ragnar Ache|de|SGE
Brian McDermott|gb-eng|ARS
David Bellion|fr|MUN
Gianmarco Zigoni|it|ACM
Adaílton Martins Bolzan|br|PSG
Peter Luccin|fr|ATM,PSG
Josh Dasilva|gb-eng|ARS
Paul Dickov||ARS,MCI
Adrie Koster|nl||||VFB
Mirko Valdifiori|it|NAP
Pedro de Felipe|es|RMA||CL
Hanno Balitsch|de|LEV
Željko Buvač|||||BVB,LIV
Willem Geubbels|fr|ASM
Ludovit Reis|nl|BAR,HSV,SVW
Marañón|es|RMA|Rafael Carlos Pérez González
Mert Çetin|tr|ROM
Craig Eastmond|gb-eng|ARS
Carlo Nash|gb-eng|MCI
Elias Kachunga|de|BMG
Bruno Cheyrou|fr|LIV
Bruno Cirillo|it|INT
Tobias Weis|de|SGE||||VFB
Danny da Costa|de|LEV,SGE||DFB
Michael Bella|de|||EM
Gerhard Strack|de||Gerd Strack|DFB
Andrea Masiello|it|JUV
Andrea Raggi|it|ASM
Dalian Atkinson|gb-eng|MCI
Rolf Rüssmann|de|BVB,S04||DFB
Wallace Oliveira dos Santos|br|CHE,INT
Josha Vagnoman|de|HSV,VFB||DFB
Stefano Sorrentino|it|JUV
André Ramalho|br|LEV
Roel Brouwers|nl|BMG
Uli Borowka|de|BMG,SVW||DFB
Bernd Dreher|de|FCB,LEV
Terry Paine|gb-eng|||WM
Federico Barba|it|ROM,VFB
Michelangelo Rampulla|it|JUV||CL
Giuseppe Pancaro|it|ACM
Daniel Baier|de|WOB
Georgie Welcome||ASM||||ARS
Frédéric Déhu|fr|BAR,PSG
Carles Busquets|es|BAR
Coen Moulijn|nl|||CL
Juan Carlos Unzué|es|BAR
Michael Schulz|de|BVB,SVW
Valdet Rama|de|||||WOB
Ruggiero Rizzitelli|it|FCB,ROM||DFB
Javi Montero|es|ATM,HSV
Lucien Agoumé|fr|INT
Jonathan Silva|ar|ROM|Jonathan Silváa
Jürgen Damm|de|BVB
Ahmed Kutucu|tr|S04
Antonio Núñez|es|LIV,RMA
Reynald Pedros|fr|NAP
Gonzalo de los Santos|uy|ATM
Marinho Peres|br|BAR
Alexander Madlung|de|SGE,WOB
Nicola Amoruso|it|JUV,NAP
Jens Keller|de|SGE,VFB,WOB|||S04,VFB
Rudi Gutendorf|de||||HSV,S04,VFB
Franz Wohlfahrt||VFB||DFB
Stefan Aigner|de|SGE
Raúl Baena|es|BAR
Wolfgang Paul|de|BVB||DFB
Manfred Manglitz|de|LEV
Werner Krämer|de|HSV
Alejandro Gálvez|es|SVW|Álex Gálvez
Roberto Solozábal|es|ATM
Assani Lukimya|de|SVW|Assani Lukimya-Mulongoti
Rudolf Noack|de|HSV||DFB
Robin Benzing|de|FCB
Friedhelm Funkel|de|||DFB|SGE
Roland Wohlfarth|de|FCB||DFB
Mohamed Amsif|de|S04
Slobodan Komljenović|de|SGE
Rudi Bommer|de|SGE||DFB|SGE
Heinz Strehl|de|||DFB
Erland Johnsen||CHE,FCB
Damien Le Tallec|fr|BVB
Nando Rafael|de|BMG
Peter van Vossen|nl|||CL
Tayfun Korkut|tr,de||||LEV,VFB
Manolo|es|ATM
Domingo Cisma|es|ATM
Joe Corrigan|gb-eng|MCI
Garry Birtles|gb-eng|MUN||CL
Tobias Sippel|de|BMG
Carlos Alberto Gomes de Jesus|br|SVW|Carlos Alberto|CL
Thanos Petsos||LEV,SVW
Rui Barros|pt|ASM,JUV
Mustapha Dahleb|fr|PSG
Gustavo Varela|uy|S04
José de Anchieta Fontana|br|||WM
David Rocastle|gb-eng|ARS,CHE,MCI
Ioan Lupescu||BMG,LEV||DFB
Józef Młynarczyk|pl|||CL
Bamba Anderson|br|BMG,SGE|Anderson Bamba|||LEV
Bernd Thijs|be|BMG
Vic Buckingham|gb-eng|TOT|||BAR
Esteban Suárez|es|ATM|Esteban Andrés Suárez
Joaquim Rifé|es|BAR|||BAR
Igor Protti|it|NAP
Raimond van der Gouw|nl|MUN||CL
Dario Krešić|hr|LEV||||VFB
Youri Mulder|nl|S04
Francis Jeffers|gb-eng|ARS
Rubén Ayala|ar|ATM
Josep Gonzalvo|es|BAR|José Gonzalvo||BAR
Luciano Becchio|ar|||||BAR
Natan Bernardo de Souza|br|NAP
Luther Blissett|gb-eng|ACM
Alberto Cerri|it|JUV
Eladio Silvestre|es|BAR
Wilson Odobert|fr|TOT||||PSG
Malcolm Macdonald|gb-eng|ARS
Mario Martín|es|RMA||CL
Willy Kambwala|fr|MUN
David Fairclough|gb-eng|LIV||CL
Dick van Dijk|nl|||CL
Trey Nyoni|gb-eng|LIV
Gérard Soler|fr|ASM
Nicolás Federico Spolli|ar|ROM|Nicolás Spolli
Alexander Zorniger|de||||RBL,VFB
Hubert Fournier|fr|BMG
Jan Rosenthal|de|SGE
Shay Brennan||MUN||CL
Sven Vermant|be|S04||DFB
Radoslav Látal||S04||DFB
Gary Shaw|gb-eng|||CL
Stefano Eranio|it|ACM||CL
Younousse Sankharé|fr|PSG
Terry Neill||ARS|||ARS,TOT
Roberto Muzzi|it|ROM
Josep Seguer|es|BAR|||BAR
Gianluca Caprari|it|ROM||||INT
Nahuel|es,ar||Matías Nahuel/Matías Nahuel Leiva|||BAR
Wallace Fortuna dos Santos|br|ASM
Paolo Castellini|it|ROM
Joel Fry|gb-eng|MCI
Jonathan Rodríguez Menéndez|es|BAR
José Augusto|pt|||CL
Julian Korb|de|BMG
Kachaber Zchadadse||MCI,SGE|Kakhaber Tskhadadze
Benno Schmitz|de|RBL||||FCB
Nicolás Schiappacasse|uy|||||ATM
Jordan Rossiter|gb-eng|LIV
Roberto Colombo|it|ACM,NAP
Daniele Verde|it|ROM
Elek Schwartz|||||ASM,SGE
Gideon Jung|de|HSV
Terry Fenwick|gb-eng|TOT
Juan Cruz Sol|es|RMA
Paweł Kryszałowicz|pl|SGE
Simon Dawkins|gb-eng|TOT
Onel Hernández|de|||||SVW,WOB
Jay Dasilva|gb-eng|CHE
Markus Schubert|de|S04,SGE
Hilal El-Helwe|de|||||WOB
Ronael Pierre-Gabriel|fr|ASM|Ronaël Pierre-Gabriel
Daniele Gastaldello|it|JUV
Hannes Wolf||BMG,RBL
Florian Kohfeldt|de||||SVW,WOB|SVW
Neil Sullivan||CHE,TOT
Otto Glória|br||||ATM
Eddie McGoldrick||ARS,MCI
Mengálvio Pedro Figueiró|br||Mengálvio|WM
Rolland Courbis|fr|ASM
Salvador García|es|BAR
Rúben Vinagre|pt|ASM
Enrique Wolff|ar|RMA
John Aston|gb-eng|MUN|John Aston, Jr./John Aston junior|CL
Jorge Pulido|es|ATM||||RMA
Sergio Tejera|es|CHE
Sjaak Troost|nl|||EM
Jack Greenwell|gb-eng|BAR|||BAR
Kevin Hofland|nl|WOB
Jan-Ingwer Callsen-Bracker|de|BMG,LEV
Josh Harrop|gb-eng|MUN
Alessandro Plizzari|it|ACM
Antonio Blanco|es|RMA||CL
Nicolas Maurice-Belay|fr|ASM
Bernd Nickel|de|SGE||DFB
Marian Sarr|de|BVB||||LEV,S04,WOB
Esteban Vigo|es|BAR|||BAR
Pablo Insua|es|S04
Alfred Schreuder|nl||||BAR
Massimo Taibi|it|ACM,MUN
Niklas Beste|de|BVB|Jan-Niklas Beste|||SVW
Marco Rossi|it|SGE
Sergio Bernardo Almirón|ar|ASM,JUV
Zinho Vanheusden|be|INT
Jordan Teze|nl|ASM
Amaury Bischoff|fr,pt|ARS,SVW
Richard Eckersley|gb-eng|MUN
Emílson Sánchez Cribari|br|NAP|Emílson Cribari
Kizito Musampa|nl|ATM,MCI|Kiki Musampa|CL
Sergio Pellissier|it|JUV
Giuseppe Sculli|it|JUV
Jamie O’Hara|gb-eng|TOT|Jamie O'Hara|||ARS
Francesco Tavano|it|ROM
Alexandre Letellier|fr|PSG
Bradley Carnell||BMG,VFB
Erhard Wunderlich|de|BAR
Mario David|it|ACM,ROM||CL
Fabiano Eller|br|ATM
Andries Jonker|nl||||FCB,WOB
Eugenio Corini|it|JUV,NAP
Aki Schmidt|de|BVB|Alfred Schmidt|DFB
Gregorio Manzano|es||||ATM
Gary Ablett|gb-eng|LIV
Franck Jurietti|fr|ASM
Werner Olk|de|FCB||DFB
Franck Songo’o|fr|BAR|Franck Songo'o
Massimo Donati|it|ACM
Vratislav Greško||INT,LEV
Rainer Zobel|de|FCB||CL,DFB
Bertie Mee|gb-eng||||ARS
Ron-Thorben Hoffmann|de|FCB,S04||CL||RBL
Allan Nielsen||FCB,TOT
Javi Moreno|es|ACM,ATM||||BAR
Antoine Bernede|fr|PSG|Antoine Bernède
Kevin Behrens|de|WOB||||SVW
Jürgen Kurbjuhn|de|HSV||DFB
Jurandir de Freitas|br||Jurandir|WM
Fin Bartels|de|SVW
Maximilian Beister|de|HSV
Yasin Öztekin|tr,de|BVB
Giulian Biancone|fr|ASM
Sebastian Polter|de|S04,WOB||||SVW
Antonio Pinilla|es|BAR
Nestor Combin|fr|ACM,JUV
Tunay Torun|tr|HSV,VFB
Ivica Mornar|hr|SGE
Lorenzo Crisetig|it|INT
Mirko Slomka|de|S04|||HSV,S04
Tim Hoogland|de|S04,VFB
Fritz Walter|de|VFB
Ludwig Goldbrunner|de|FCB|||FCB
Rubén Botta|it,ar|INT
Sebastian Langkamp|de|HSV,SVW||||FCB
Nando|es|BAR,RMA|Fernando Muñoz|CL
Kévin Malcuit|fr|ASM,NAP
Mal Donaghy||CHE,MUN
Lorenzo Colombo|it|ACM
Peter Nogly|de|HSV||DFB
Peter Dietrich|de|BMG,SVW
Gerd Zewe|de|||DFB|BMG
Fritz Herkenrath|de|||DFB
Heinz Hornig|de|S04||DFB
Cédric Makiadi|de|SVW,WOB|||SVW
Helmut Roleder|de|VFB
Alberto Bigon|it|ACM,NAP|||NAP
Mame Baba Thiam||INT,JUV|Mame Thiam
Bjarne Goldbæk||CHE,S04
Matthias Lehmann|de|SGE||||VFB
Fabian Giefer|de|LEV,S04
Demetrio Lozano|es|BAR
Martin Wagner|de|WOB||DFB
Kerry Dixon|gb-eng|CHE
Pablo Thiam|de|FCB,VFB,WOB
Gordon Durie||CHE,TOT
Logan Bailly|be|BMG
Nicola Ventola|it|INT
Bruno N’Gotty|fr|ACM,PSG|Bruno Ngotty
Nicolás Navarro|ar|NAP
Mateo Pavlović|hr|SVW
Gilles Grimandi|fr|ARS,ASM
David Cobeño|es|||||RMA
Dimas Teixeira|pt|JUV
Gonzalo Sorondo|uy,br|INT
Luís Vidigal|pt|NAP|José Luís Vidigal
Peter Storey|gb-eng|ARS
Dave Sexton|gb-eng||||CHE,MUN
Lee Peltier|gb-eng|LIV
Sean Davis|gb-eng|TOT
Rogelio Domínguez|ar|RMA||CL
Aldo Campatelli|it|INT|||INT
Richard Kohn|||||BAR,FCB
Jos Luhukay|nl||||BMG,VFB
Björn Andersson||FCB||CL
Bradley Wright-Phillips|gb-eng|MCI
Joe Royle|gb-eng|MCI|||MCI
Alex Tchuimeni-Nimely|gb-eng|MCI|Alex Nimely
Moacir Claudino Pinto|br|||WM
Daniel García Lara|es|BAR,RMA
Joel Antônio Martins|br|||WM
Agustín Rodríguez Santiago|es|RMA
Urko Pardo|be||Urko Rafael Pardo|||BAR
Pep Chavarría|es|CHE
Washington Ortuño|uy|||WM
Ettore Puricelli|it,uy|ACM|||ACM
Gilles Sunu|fr|ARS
Rhys Williams|gb-eng|LIV
Josh Wilson-Esbrand|gb-eng|MCI
Konstantinos Koulierakis||ROM,WOB
Anrie Chase||VFB||DFB
Luca Fusi|it|JUV,NAP
Arthur|br|LEV,SVW||DFB
Bobby Clark|gb-eng|LIV
Xavi Torres|es|BAR
Gianpietro Marchetti|it|JUV
Danny Blum|de|SGE||DFB||S04
Diego Sinagra|it|NAP
Lukas Raeder|de|FCB||CL,DFB||S04
David Johnson|gb-eng|LIV,MCI||CL
Michael Brown|gb-eng|MCI,TOT
Gerard Plessers|be|HSV|Gérard Plessers|DFB
John Hollins|gb-eng|ARS,CHE|||CHE
Laurent Fournier|fr|PSG|||PSG
Neil Young|gb-eng|MCI
Juanfran|es|RMA
Ali Benarbia|fr|ASM,MCI,PSG
Jimmy Rimmer|gb-eng|ARS,MUN||CL
Francisco Álvarez Uría|es|RMA|Francisco Javier Uría
Renato Cesarini|ar,it|JUV|||JUV
Malcolm Allison|gb-eng||||MCI
Shaun Goater||MCI,MUN
Joseíto|es|RMA|José Iglesias Fernández|CL
Rodrí|es|BAR|Francisco Rodríguez García||BAR
Adrián Embarba Blázquez|es|RMA
Jens Grahl|de|SGE,VFB
Lucas Torró|es|SGE||||RMA
Heinz Stuy|nl|||CL
Rubén Cano|es|ATM
Fabian Bredlow|de|RBL,VFB||DFB
Torben Piechnik||LIV||EM
Jean-Claude Piumi|fr|ASM
Brooklyn Beckham|gb-eng|ARS
Cristo|es|RMA|Cristo González
José Ángel Pozo|es|MCI,RMA
Alberto Grassi|it|NAP
André Campos Moreira|pt|ATM|André Moreira
Luigi Sartor|it|INT,JUV,ROM
Macauley Chrisantus|es|HSV
Léo Bonatini|br|JUV
Zinédine Machach|fr|NAP
Isidoro San José|es|RMA
Jordi Figueras Montel|es||Jordi Figueras|||RMA
Jérôme Onguéné||SGE,VFB
Leon Guwara|de|SVW
Luis López Rekarte|es|BAR
Chris Mavinga|fr|LIV,PSG
Steffen Baumgart|de|WOB|||HSV
Paul Freier|de|LEV
Jeremy Dudziak||BVB,HSV||||S04
Domènec Torrent|es|||CL,DFB|BAR,FCB
Rodri|es|||||BAR
Germano de Figueiredo|pt|||CL
Júlio César Santos Correa|br|ACM,RMA
Marcelino Pérez|es|ATM
Jordi Ferrón|es|BAR
Fred Pentland|gb-eng||||ATM
Eduardo Costa|br|ASM
Spartaco Landini|it|INT,NAP||CL
William Vainqueur|fr|ASM,ROM
José Manuel Casado|es|BAR|José Manuel Casado Bizcocho
Luigi Simoni|it|JUV,NAP|||INT,NAP
Ilie Sánchez|es|||||BAR
Eddy Pieters Graafland|nl|||CL
José Ufarte|es|ATM|||ATM
Tolga Ciğerci|tr,de|BMG,WOB
Marco D'Alessandro|it|ROM
Marc Cardona|es|BAR
Massimo Bruno|it,be|RBL
Adam Clayton|gb-eng|MCI
Julian Pollersbeck|de|HSV
Wálter Machado da Silva|br|BAR|Silva Batuta
Nigel Spink|gb-eng|||CL
Pelé|pt|INT
Landry Bonnefoi|fr|JUV
Valentin Eysseric|fr|ASM
Renat Dadashov||SGE||||RBL
Klaus Wunder|de|FCB,SVW||CL
Saul Malatrasi|it|ACM,INT,ROM||CL
Adam Matysek|pl|LEV
Antonio López Habas|es|ATM|||ATM
Jorge Andrés Martínez|uy|JUV
Leandro Grimi|ar|ACM
Fernando Serena|es|RMA
Noé Pamarot|fr|TOT
Adriano Pereira da Silva|br|ASM
Oriol Busquets|es|BAR||||JUV
Abraham González Casanova|es|BAR
Adrián Escudero|es|ATM|||ATM
Aníbal Tarabini|ar|ASM
Víctor Rodríguez Romero|es|BAR
Vicente Sánchez|uy|S04
Olivier Sorlin|fr|ASM
Stephan Beckenbauer|de|FCB|||FCB
Javier Camuñas Gallego|es|RMA|Javier Camuñas
Salvatore Aronica|it|JUV,NAP
Ludovic Sylvestre|fr|BAR
Uwe Hünemeier|de|BVB
Luke Freeman|gb-eng|ARS
Timo Konietzka|de|BVB|Friedhelm Konietzka|DFB|BVB
Dieter Eckstein|de|S04,SGE
Hans Nowak|de|FCB,S04||DFB
Andrea Fortunato|it|JUV
Andrea Gasbarroni|it|JUV
Andrea Mandorlini|it|INT
Matthias Ostrzolek|de,pl|HSV
Joan Román|es||Goku Román|||BAR,MCI
Antoine Sibierski|fr|MCI
Ismael Falcón|es|ATM
Nathan Eccleston|gb-eng|LIV
Valmiro Lopes Rocha|br|RMA|Valdo
Dennis Appiah|fr|ASM
Angelo Colombo|it|ACM||CL
Massimo Gobbi|it|ACM
Jérémy Clément|fr|PSG
Friedel Rausch|de|S04|||BMG,S04,SGE
Graham Rix|gb-eng|ARS,CHE|||CHE
Kuno Klötzer|de|SVW|||HSV,SVW
Davide Faraoni|it|INT|Marco Davide Faraoni
Willi Giesemann|de|FCB,HSV,WOB|Willy Giesemann|DFB
Raphael Wolf|de|HSV,SVW
Pasquale Foggia|it|ACM
Grégoire Defrel|fr|ROM
Borja Fernández|es|RMA
Matthew Connolly|gb-eng|ARS
Philippe Léonard|be|ASM
Bernd Dürnberger|de|FCB||CL,DFB
João Virgínia|pt|ARS
Borja López|es|ASM,BAR
David May|gb-eng|MUN
Rafael Camacho|pt|LIV||CL||MCI
Antonio Vojak|it|JUV,NAP|||NAP
Gianluca Gaetano|it|NAP
Dean Marney|gb-eng|TOT
Martin Lanig|de|SGE,VFB
Tom Krauß|de|RBL,S04
Juan Cámara|es|BAR|Juan del Carmen Cámara
Arthur Zagre|fr|PSG|Arthur Zagré
Robert Moreno|es||||ASM,BAR,ROM
Sebastian Hoeneß|de|||DFB|FCB,VFB
Giulio Donati|it,de|INT,LEV
Mimoun Azaouagh|de|S04||||SGE
Ralf Falkenmayer|de|LEV,SGE
Hans Dorfner|de|FCB
Sven Schipplock|de|HSV,VFB
Daniel Bierofka|de|FCB,LEV,VFB
Ewald Lienen|de|BMG|||BMG
Dominic Maroh|de||||VFB
Pablo Alfaro|es|ATM,BAR|Pablo Alfaro Armengot
Jens Todt|de|SVW,VFB||DFB,EM
Luigi Sepe|it|NAP
Willibald Kreß|de|||DFB
Rudolf Raftl|de|||DFB
Jay Emmanuel-Thomas|gb-eng|ARS
Julian Koch|de|BVB
Marcel Risse|de|LEV
Steffen Hofmann|de|FCB
Vinicius Souza|br|WOB|Vinícius Souza
Wolfgang Feiersinger||BVB||CL
Ivan Buljan|hr|HSV
Maurizio Ganz|it|ACM,INT
Nuno Morais|pt|CHE
J. Ernest Mangnall|gb-eng|MUN|Ernest Mangnall||MCI,MUN
César Aparecido Rodrigues|br|INT
Luca Rossettini|it||||ROM
Gary Mabbutt|gb-eng|TOT
Richard Dutruel|fr|BAR,PSG
Carlos Secretário|pt|RMA
Rafael Guijosa|es|BAR
Pierre-Alain Frau|fr|PSG
Georg Volkert|de|HSV,VFB||DFB
Tommy Doyle|gb-eng|HSV,MCI
Héctor Vilches|uy|||WM
Roman Kosecki|pl|ATM
Timothée Dembélé|fr|PSG|Timothée Pembélé
Héctor Núñez|uy||||ATM
Stipe Perica|hr|CHE
Virgilio Fossati|it|INT|||INT
Toni Silva||LIV||||CHE
Daniel Ginczek|de|BVB,VFB,WOB
Kevin Stöger||BMG,VFB
Daniele Adani|it|INT
Bobby Tambling|gb-eng|CHE
Jorge da Silva|uy|ATM|Jorge Orosmán da Silva
Enrique Fernández|uy|BAR|Enrique Fernández Viola||BAR,RMA
Vincenzo Fiorillo|it|JUV
Markus Gisdol|de||||HSV
Francesco Bolzoni|it|INT
Pedro Emanuel|pt|||CL
Daniele Conti|it|ROM
Florian Maurice|fr|PSG
Cristian Pasquato|it|JUV
Francisco Molinero Calderón|es|ATM|Francisco Molinero
Federico Magallanes|uy|RMA
Roger García Junyent|es|BAR
Johan de Kock|nl|S04
Josip Tadić|hr|LEV
Pat Crerand||MUN|Paddy Crerand|CL
Sergio Araujo|ar|||||BAR
Jacopo Sala|it|HSV||||CHE
Mike Doyle|gb-eng|MCI
Ruben Buriani|it|ACM,NAP,ROM
Noah Mbamba|be|LEV||DFB
Gabriel Appelt Pires|br,pt|JUV|Gabriel Appelt
Kevin Stewart|gb-eng|LIV,TOT
Samuel Mbangula|be|JUV,SVW
Cher Ndour|it|PSG
Santiago Castro|ar|ROM
Tommaso Baldanzi|it|ROM
Federico Piovaccari|it|INT
El Chadaille Bitshiabu|fr|PSG,RBL
Francesco Calzona|it||||NAP
Arijon Ibrahimović|de|FCB
Derik Osede|es|||||RMA
David Sadler|gb-eng|MUN||CL
Tom Watson|gb-eng||||LIV
Yoram Zague|fr|PSG
Luigi De Canio|it||||NAP
Wolfgang de Beer|de|BVB||DFB
Waldemar Matysik|pl|HSV
Gianfranco Bedin|it|INT||CL
John Metgod|nl|RMA,TOT
Enric Masip i Borràs|es|BAR
Jules Bocandé|fr|PSG
Hassan El Fakiri||ASM,BMG
František Straka|de|BMG
Jean-Eudes Maurice|fr|PSG
Roman Wójcicki|pl|||DFB
Yohan Mollo|fr|ASM
Giovanni Francini|it|NAP
Luciano Favero|it|JUV||CL
Pierre Sinibaldi|fr||||ASM
Claudio Olinto de Carvalho|br|JUV|Nené
Eugenio Bersellini|it||||INT
Alberto da Costa Pereira|pt|||CL
Gary Stevens|gb-eng|TOT
Daniel Heuer Fernandes|de,pt|HSV||||BVB
Gerson Guimarães Junior|br|||||ATM
Christian Maicon Hening|br|SGE,WOB|Chris|||VFB
Benito Carbone|it|INT,NAP,ROM
Hendrik Krüzen|nl||Hendrie Krüzen|EM|LEV
Lorenzo Tonelli|it|NAP
Joop Hiele|nl|||EM
Boris Vukčević|de|VFB
Elohor Godswill|es||Godswill Ekpolo|||BAR
Édgar Antonio Méndez Ortega|es|RMA
Patrick O’Connell||MUN|Patrick O'Connell||BAR
Demetri Mitchell|gb-eng|MUN
Cedric Teuchert|de|S04
Javi Muñoz|es|RMA|Javier Muñoz
Achim Beierlorzer|de||||RBL
Connor Randall|gb-eng|LIV
Sebastiano Luperto|it|NAP
Eugenio Leal|es|ATM
Wilf McGuinness|gb-eng|MUN|||MUN
Chuks Aneke|gb-eng|ARS
Rino Marchesi|it||||INT,JUV,NAP
Antonio Carlos Ortega|es|BAR
Alessandro Melli|it|ACM
Scott Wootton|gb-eng|MUN||||LIV
Zsolt Lőw|||||CHE,FCB,PSG,RBL
Juan Carlos Rodríguez|es|ATM,BAR||CL
Pascal Olmeta|fr|||CL
Zvonko Bego||FCB,LEV
René Meulensteen|nl||||MUN
Paul Seguin|de|S04,WOB||DFB
Tobias Strobl|de|BMG
Landry Dimata|be|WOB
Toni Velamazán|es|BAR
Ricardo Moniz|nl||||HSV
Adam Hammill|gb-eng|LIV
Kwasi Okyere Wriedt|de|FCB
Terry Phelan||CHE,MCI
Édouard Cissé|fr|ASM,PSG
Earl Barrett|gb-eng|MCI
Michael Thomas|gb-eng|ARS,LIV
Dujon Sterling|gb-eng|CHE
Christopher Lenz|de|RBL,SGE||||BMG
Toifilou Maoulida|fr|ASM
Óscar Mas|ar|RMA|Oscar Más
Víctor Chust|es|RMA
Iván Amaya|es|ATM
Marco Stiepermann|de|BVB
Chris Löwe|de|BVB||DFB
Patrick Weihrauch|de|FCB||CL,DFB
Ron Harris|gb-eng|CHE
Gerardo Seoane|||||BMG,LEV
Ramiro Blacut||FCB||DFB
Craig Lindfield|gb-eng|LIV
Adrian Heath|gb-eng|MCI
Fausto Rossi|it|JUV
Vasco Regini|it|NAP
Óscar Plano|es|||||RMA
Sabino Barinaga|es|RMA|Sabino Barinaga Alberdi||ATM
Mathias Schober|de|HSV,S04||DFB
Nikolas Nartey||VFB||DFB
Sammy Traoré|fr|PSG
Bernardo Romeo|ar|HSV
Leandro Rinaudo|it|JUV,NAP
Elvis Rexhbecaj|de|WOB|Elvis Rexhbeçaj
Lennart Thy|de|SVW
Luís Vinício|br|INT,NAP|||NAP
Sebastian Mielitz|de|SVW
Lasse Sobiech|de|BVB,HSV
Marcel Domingo|fr|ATM|||ATM
Marcos Venâncio de Albuquerque|br|PSG|Ceará/Marcos Ceará
Heinz Wewers|de|||DFB
Richard Sukuta-Pasu|de|LEV
Grégory Bourillon|fr|PSG
Rodrigo Fabri|br|ATM,RMA
Carlos Prieto|es|BAR|Carlos Prieto Martos
Barry Hulshoff|nl|||CL
Romà Forns|es|BAR|||BAR
Jaime Valdés||INT,SVW
Stefano Borgonovo|it|ACM||CL
Rodrigo Becão|br|ACM
César Navas|es|||||RMA
Giuseppe Mascara|it|NAP
Rouwen Hennings|de|||||HSV
Gustavo Nery|br|SVW|Gustavo Nery de Sá da Silva
Cristian Hidalgo|es|||||BAR
Pablo Amo|es|ATM
Adrian Fein|de|FCB,HSV
Hans Bongartz|de|S04|Hannes Bongartz||BMG
Kieran McKenna|gb-eng||||MUN,TOT|TOT
Martin Chivers|gb-eng|TOT
Han-Noah Massengo|fr|ASM
Ramón Guzmán|es|BAR|||BAR
Fabrice Abriel|fr|PSG
Robert Navarro|es|ASM||||BAR
Granddi Ngoyi|fr|PSG|Granddi N'Goyi
António Sousa|pt|||CL
Todd Kane|gb-eng|CHE
Timo Gebhart|de|VFB
Horst Heldt|de|SGE,VFB
Loïc Mbe Soh|fr|PSG
Karel Geraerts|be||||S04
Thomas von Heesen|de|HSV||CL,DFB
Pekka Lagerblom||RBL,SVW||||VFB
Horst Blankenburg|de|HSV||CL,DFB
Jesse Carver|gb-eng||||INT,JUV,ROM
Dietmar Danner|de|BMG,S04||DFB
Pedro Mario Álvarez|es|BAR|Pedro Mario Álvarez Abrante|||ATM
Hélder Cristóvão|pt|PSG
Ramón Encinas|es|BAR|||RMA
Larnell Cole|gb-eng|MUN
Sercan Sararer|tr,de|VFB
Mathias Abel|de|HSV,S04||||BVB
Rudolf Hoffmann|de|VFB|Rudi Hoffmann|DFB
Peer Kluge|de|BMG,S04||DFB
Fabiano Santacroce|it,br|NAP
Moritz Volz|de|ARS|||FCB,RBL|S04
Camel Meriem|fr|ASM
Julien Rodriguez|fr|ASM
Thorben Marx|de|BMG
Stephan Fürstner|de|FCB
Faton Toski|de|SGE
Fernando Baiano|br|WOB
Giuliano Giannichedda|it|JUV
Carlo Zotti|it|ROM
José Manuel Abascal|es|BAR
Pako Ayestarán|es||||LIV
Roberto Inglese|it|NAP
Emanuele Calaiò|it|NAP
Nicky Weaver|gb-eng|MCI
Maurizio Domizzi|it|ACM,NAP
Manu Sánchez|es|ATM
Zhang Xizhe||WOB||DFB
Sascha Lewandowski|de||||LEV
Ryan Tunnicliffe|gb-eng|MUN
Roberto Insigne|it|NAP
Dino Toppmöller|de|MCI,SGE|||FCB,RBL,SGE
Jon Toral|es|ARS||||BAR
Larrys Mabiala|fr|PSG
Gordon Cowans|gb-eng|||CL
Didier Domi|fr|PSG
Fábio César Montezine|br|NAP
Salvador Artigas|es|BAR|||BAR
Nicola Pozzi|it|ACM,NAP
Leandro Greco|it|ROM
Miguel Ángel García Pérez-Roldán|es||Corona|||RMA
Quique Álvarez|es|BAR
Gerardo García León|es|||||RMA
David Belenguer|es|||||RMA
Rui Fonte|pt|ARS
Hrvoje Čale|hr|WOB
José Antonio Zaldúa|es|BAR
Keith Curle|gb-eng|MCI
Bruno Pesaola|it|NAP,ROM|||NAP
Hugo Novoa|es|RBL||DFB
Erwin Waldner|de|VFB||DFB
Neil Ruddock|gb-eng|LIV,TOT
Diant Ramaj|de|BVB,SGE||||VFB
Charlie George|gb-eng|ARS
Gabriel Vidović|de,hr|FCB
Andrea Orlandi|es,it|BAR
Sergi Domínguez|es|BAR
César Palacios|es|RMA
Dominique Bijotat|fr|ASM
Joe Baker|gb-eng|ARS
Toni Fernández|es|BAR
Fernando Sanz|es|RMA
Walter Novellino|it|ACM|||NAP
Emerson Moisés Costa|br|ATM
Nayim|es|BAR,TOT
Paul Walsh|gb-eng|LIV,MCI,TOT
Joan Lino Martínez|es|BAR
Leonardo Pisculichi|ar|PSG
Federico Giunti|it|ACM
Borja García Freire|es|RMA
François Brisson|fr|PSG
Fabrizio Cacciatore|it|JUV
Melvyn Lorenzen|de|SVW
Federico Ricci|it|ROM
George Raynor|gb-eng||||JUV
Rubén Belima|es|RMA
Jean-Philippe Rohr|fr|ASM
Julio Pleguezuelo|es|ARS,BAR
Luis Miró|es|BAR|||BAR,ROM
Marius Müller|de|RBL,S04,WOB
Josep Planas|es|BAR|||BAR
Michael Zetterer|de|SGE,SVW
Zoltan Sebescen|de|LEV,WOB|Zoltán Sebescen
Gil Bastião Dias|pt|ASM,VFB|Gil Dias
Marnon Busch|de|SVW
Theo van Duivenbode|nl|||CL
Fabian Benko|de,hr|FCB
Lucien Leduc|fr||||ASM,PSG
Luke Chadwick|gb-eng|MUN
Felix Götze|de|FCB||||BVB
Ouasim Bouy|nl|HSV,JUV
Matthias Blübaum|de|SVW
Matt Macey|gb-eng|ARS
Wilbert Suvrijn|nl|||EM
Wim Koevermans|nl|||EM
Antonio Guzmán Núñez|es|ATM
Óscar Miñambres|es|RMA
Juanan|es|||||RMA
Christian Vander|de|SVW
Pavel Hapal||LEV||DFB
Juan Carlos Arteche|es|ATM
Aitor Cantalapiedra|es|||||BAR
Nordin Wooter|nl|||CL
Ismail Azzaoui|be|WOB||||TOT
Álvaro Tejero|es|RMA||CL
Rick van Drongelen|nl|HSV
Brandon Barker|gb-eng|MCI
João Victor Santos Sá|br|WOB|João Victor
Silvio Longobucco|it|JUV
Andrea Favilli|it|JUV
Michael Duberry|gb-eng|CHE
Marcelo Sosa|uy|ATM
Martí Riverola|es|BAR
Lionel Letizi|fr|PSG
Steffen Tigges|de|BVB||DFB
Gianluca Grava|it|NAP
Víctor Laguardia|es|RMA
Fabio Rossitto|it|NAP
Javier Espinosa|es|BAR
Filippo Romagna|it|JUV
Christian Perez|fr|ASM,PSG
Pichi Alonso|es|BAR
Jannes Horn|de|WOB
Thomas Mangani|fr|ASM
Jerome Thomas|gb-eng|ARS
Élson Falcão da Silva|br|VFB|Élson
Miguel Ángel Guerrero|es|RMA
Samuel Grandsir|fr|ASM
Carlos Aranda|es|RMA
José María Movilla|es|ATM||||RMA
José María Martín Bejarano-Serrano|es|RMA
Fernando Sánchez Cipitria|es|||||RMA
Antoni Torres|es|BAR
Danny Pugh|gb-eng|MUN
Fabio Galante|it|INT
Ronnie Moran|gb-eng|LIV|||LIV
Óscar López Hernández|es|BAR
Emiliano Mondonico|it||||NAP
Richard Hofmann|de|||DFB
Pedro Filipe Mendes|pt||Pedro Mendes|||RMA
Thierry Laurey|fr|PSG
Tom Thorpe|gb-eng|MUN
Oriol Rosell|es|BAR
Julio César Giménez|uy||Julio César Jiménez|||BAR
Wilfried Kanga|fr|PSG
Franz Hasil||S04||CL
Jonathan Panzo|gb-eng|ASM||||CHE
Kano|gb-eng|CHE
Werner Lorant|de|BVB,S04,SGE||DFB
Axel Ngando|fr|PSG
Rudolf Brunnenmeier|de|||DFB
Denílson Martins Nascimento|br|PSG|Denilson Martins Nascimento
Robert Tesche|de|HSV
Ricardo Rocha|pt|TOT
Daniele Galloppa|it|ROM
Paulo Vitor Barreto de Souza|br|ACM|Paulo Vitor Barreto De Souza
André Breitenreiter|de|HSV,WOB||DFB|S04
Johann Pesser|de||Hans Pesser|DFB
Rubén González Rocha|es|BMG,RMA
Meritan Shabani|de|FCB
André Schubert|de|BMG|||BMG
Felix Agu|de|SVW
David Juncà|es|BAR
Osvaldo Bagnoli|it|ACM|||INT
Moussa Sylla|fr|ASM,S04
Braulio Nóbrega|es|ATM
Taleb Twatiha||SGE|Taleb Tawatha|DFB
Mario Santana|ar|NAP
Engelbert Kraus|de|||DFB
Nicolas Ouédec|fr|PSG
Matteo Paro|it|JUV
Rémy Vogel|fr|ASM
Ishmael Miller|gb-eng|MCI
René Schneider|de|BVB,HSV||CL,EM
Fernando Miguel Fernández|es|RMA|Fernando Fernández Escribano
Hans-Günter Bruns|de|BMG,S04||DFB
Anthony Jung|de,es|RBL,SVW||||SGE
Grégory Vignal|fr|LIV
Christopher Wreh||ARS,ASM
Leon Dajaku|de|FCB,VFB||DFB
Romain Faivre|fr|ASM
Felipe|br|INT|Felipe dal Belo
Attila Sallustro|it|NAP|||NAP
Stefano Celozzi|de,it|SGE,VFB||||FCB
Benjamin Lauth|de|HSV,VFB
Justin Edinburgh|gb-eng|TOT
Gonzalo Colsa|es|ATM
Víctor Manuel Fernández Gutiérrez|es||Víctor|||RMA
Levon Hayrapetyan|de|||||HSV
Christofer Heimeroth|de|BMG,S04||||BVB
Johnny Hansen||FCB||CL,DFB
Christian Nerlinger|de|BVB,FCB||DFB
Jörg Albertz|de|HSV||||BMG
Gunnar Sauer|de|SVW||DFB
Daniel Adlung|de|WOB
Sergej Karimow|de|WOB|Sergei Karimov
Tom Trybull|de|SVW
Gilbert Gress|fr|VFB
Armando Lozano|es|||||BAR
Patrick Funk|de|VFB
Stéphane Dalmat|fr|INT,PSG,TOT
Bastian Reinhardt|de|HSV|||HSV|WOB
Javier Casquero|es|||||ATM
Juan Manuel Ortiz|es|ATM|Juanma Ortiz
Enrique de Lucas|es|CHE,PSG
Evanilson|br|BVB|Evanílson Aparecido Ferreira
Alejandro Alonso|ar|ASM
Ricardo Ferreira|pt|ACM
Jürgen Sundermann|de||||S04,VFB
Daniel da Cruz Carvalho|pt|ATM
Ethan Laird|gb-eng|MUN
Peter Thompson|gb-eng|LIV
Marco Branca|it|INT,ROM
Michael Langer||S04,VFB
Amin Affane||CHE||||WOB
Tobias Werner|de|VFB
Philipp Hofmann|de|S04
Carlo Carcano|it|INT|||INT,JUV|NAP
Steve Howey|gb-eng|MCI
Ljubiša Broćić|||||BAR,JUV
Lauri Dalla Valle||LIV||||INT
Jesús Olmo Lozano|es|BAR|Jesús Olmo
Paul Jewell|gb-eng|LIV
José Antonio García Calvo|es|ATM,RMA
Dennis Gentenaar|nl|BVB
Marcial Pina|es|ATM,BAR
Juan Antonio Ipiña|es|ATM,RMA|||RMA
Kevin Richardson|gb-eng|ARS
Robin Yalçın|de,tr|VFB
Francesco Romano|it|ACM,NAP
Rodolfo Esteban Cardoso|ar|HSV,SVW|Rodolfo Cardoso||HSV
Ameen Al-Dakhil|be|VFB|Ameen al-Dakhil|DFB
Eliot Matazo|be|ASM
Dane Scarlett|gb-eng|TOT
Lamare Bogarde|nl|BAR
Francisco Geraldes|pt|SGE|Chico Geraldes
Kayky|br|MCI
Charlie Patino|gb-eng|ARS|Charlie Patiño
Slobodan Medojević||SGE,WOB
Dani Rodríguez|es|BAR
Divin Mubama|gb-eng|MCI
Hami Mandıralı|tr|S04
Nicolò Savona|it|JUV
Ángel Alarcón|es|BAR
Ander Astralaga|es|BAR
Dave Watson|gb-eng|LIV
David Ashworth|gb-eng||||LIV,MCI
David Button|gb-eng|TOT
David Watson|gb-eng|MCI,SVW
John Radford|gb-eng|ARS
Noah Darvich|de|BAR,VFB
Jayden Danns|gb-eng|LIV
Frans Krätzig|de|FCB,VFB
Daniel Thioune|de||||HSV,SVW
Max Alleyne|gb-eng|MCI
Fabian Guedes|br|ASM|Bolívar
Samuel Sáiz|es|ATM||||RMA
Raffaele Di Gennaro|it|INT
Allan|br|MCI
Paulo Nagamura|br|||||ARS
Jofre Torrents|es|BAR
Yannick Boli|fr|PSG
Quentin Ndjantou|fr|PSG||CL
Jaime Sánchez Fernández|es|RMA||CL
Olivier Veigneau|fr|ASM
Federico Munerati|it|JUV|||JUV
Jovan Kirovski||BVB,MUN||CL
Mark Kennedy||LIV,MCI
Simone Bentivoglio|it|JUV
Franck Dumas|fr|ASM
Alessandro Bianchi|it|INT
Besar Halimi|de|||||SGE,VFB
Cristian Ceballos|es|BAR,TOT
Jean Zimmer|de|VFB
Luís Castro|pt|RMA
Guido Vadalá|ar|JUV|Guido nahuel Vadalá
Rodnei|br|RBL
Roberto Fresnedoso|es|ATM
Alberto Brignoli|it|JUV
James Bellamy|gb-eng|ARS|Jim Bellamy||BAR
Philippe Jeannol|fr|PSG
Jordi López|es|RMA||||BAR
Jorge Larena|es|ATM
Milan Fukal||BMG,HSV
Christian Mathenia|de|HSV
Lukas Schmitz|de|S04,SVW
Alex Cordaz|it|INT
William Garbutt|gb-eng|ARS|||ACM,NAP,ROM
Michele Padovano|it|JUV,NAP||CL
Victor Agali||S04||DFB
José Aurelio Suárez|es|||||BAR
Joe Rothwell|gb-eng|MUN
Alberto Abalde|es|RMA
Pelé|pt|ACM,ASM
Ramón Marsal|es|RMA||CL
Ubaldo Righetti|it|ROM
Aleix Febas|es|RMA
Daniel Crowley|gb-eng|ARS
Roberto Galia|it|JUV
Fabian Klos|de|||||WOB
Arturo Lupoli|it|ARS
Pietro Fanna|it|INT,JUV|Pierino Fanna
José Antonio Delgado Villar|es|ATM
Jérôme Leroy|fr|PSG
Andrea Russotto|it|NAP
Gonzalo Vargas|uy|ASM
Quique Costas|es|BAR
Jaime Magalhães|pt|||CL
Neil Mellor|gb-eng|LIV
Federico Viviani|it|ROM
Jorge Luís Andrade|br|ROM|Andrade
Cyril Knowles|gb-eng|TOT
Quique Estebaranz|es|ATM,BAR
André Luiz Moreira|br|PSG
Fernando Correa|uy|ATM
Berkay Özcan|tr|HSV,VFB
Edu Bedia|es|||||BAR
Alexander Nouri|de||||SVW|SVW
Toché|es|ATM
Chris Willock|gb-eng|ARS
Elio Capradossi|it|ROM
Pedro María Zabalza|es|BAR
Teobaldo Depetrini|it|JUV|||JUV
Jaime Romero|es|||||RMA
Lluís Sastre|es|BAR
John Scales|gb-eng|LIV,TOT
Matthias Zimmermann|de|BMG,VFB
Eduard Oriol|es|BAR
A. H. Albut|gb-eng|MUN|||MUN
Víctor Pérez Alonso|es|RMA
Giovanni Invernizzi|it|INT|||INT
Adolfo Aldana|es|RMA
Desmond N'Ze|it|INT
Franck Dja Djédjé|fr|PSG|Franck Dja Djedje
Abdelaziz Ahanfouf|de|||||VFB
Thorsten Kirschbaum|de|LEV,VFB
Daniel Gordon|de|BVB
Adam Eckersley|gb-eng|MUN
Jack Crompton|gb-eng|MCI,MUN|||MUN
Adolf Urban|de|S04||DFB
Davide Petrucci|it|MUN||||ROM
Alex Nyarko||ASM,PSG
Paco Llorente|es|ATM,RMA|Francisco Llorente Gento
Felip Ortiz|es|BAR
Samuel Okwaraji||VFB||||ROM
Bruno Montelongo|uy|ACM
Patxi Ferreira|es|ATM
Jeff Chabot|de|VFB||DFB||RBL,SGE
Valerio Verre|it|ROM
Ángel Atienza|es|RMA||CL
Peter Taylor|gb-eng|TOT
Akaki Gogia|de|WOB
Facundo Colidio|it,ar|INT
Denis Thomalla|de|RBL
Ronald Borchers|de|SGE|Ronny Borchers|DFB
Udo Horsmann|de|FCB||CL,DFB
Johannes van den Bergh|de|BMG||||LEV
Aurelio Andreazzoli|it|ROM
Niklas Lomb|de|LEV||DFB
Andreu Guerao|es||Andreu Guerao Mayoral|||BAR
Michele Paolucci|it|JUV
Rudolf Gellesch|de|S04||DFB
Lennard Maloney|de|BVB
Calum Davenport|gb-eng|TOT
Javier Dorado Bielsa|es|RMA|Javier Dorado
Uwe Kamps|de|BMG||DFB|BMG
Lampros Choutos||INT,ROM|Lambros Choutos
Herbert Neumann|de|||DFB
Karl Decker|de|||DFB
Tom Whittaker|gb-eng|ARS|||ARS
Francisco Javier Aguilar García|es|RMA|Ico Aguilar
Claudio Gomes|fr|MCI||||PSG
Alberto Marcos Rey|es|RMA
Wolfgang Sidka|de|SVW|||SVW
Roberto D’Aversa|it|ACM|Roberto D'Aversa
Reinhard Fabisch|de|BVB
Javier Sánchez de Felipe|es|RMA
Giovanni Pasquale|it|INT||||JUV
Kays Ruiz-Atil|fr|PSG||||BAR
Christoph Preuß|de|LEV,SGE
Stefan Beinlich|de|HSV,LEV
Carlos Antonio Muñoz Cobo|es|ATM|Carlos Muñoz Cobo|||BAR
Franco Israel|uy|JUV
Lennart Grill|de|LEV
António Lima Pereira|pt|||CL
Antônio da Silva|br|BVB,SGE,VFB||DFB
Tuta|br|SGE|Lucas Silva Melo
Juan Familia-Castillo|nl||Juan Familia Castillo|||CHE
Stefan Wessels|de|FCB
Peter Simpson|gb-eng|ARS
Hans Meyer|de||||BMG
Özcan Arkoç|tr|HSV|||HSV
Lars Bastrup||HSV||CL
Jürgen Röber|de|FCB,LEV,SVW||DFB|BVB,VFB,WOB
Félix Ruiz|es|RMA
Marco Kurz|de|BVB,S04,VFB
Alexander Meyer|de|BVB,VFB||||HSV
Sérgio da Silva Pinto|de,pt|S04|Sérgio Pinto
Deniz Naki|de|||||LEV
Lucas Perrin|fr|HSV
Robin Dutt|de||||LEV,SVW
Marcello Trotta|it|MCI,NAP
Jocelyn Blanchard|fr|JUV
Holger Fach|de|BMG,LEV||DFB|BMG,WOB
Gary Kagelmacher|uy|ASM,RMA
Falko Götz|de|LEV
Heiko Gerber|de|VFB|||VFB
Tobias Rau|de|FCB,WOB||DFB
Erik Meijer|nl|HSV,LEV,LIV
Simon Cziommer|de|S04
Franco Semioli|it|INT
Maik Franz|de|SGE,WOB
Souleymane Diamoutene|it|ROM
Jonathan Akpoborie|de|VFB,WOB
Paul Heckingbottom|gb-eng|MUN
Francisco Javier Peral|es|||||BAR
Johan Audel|fr|VFB
Ronan Le Crom|fr|PSG
Caio|br|SGE|Caio Alves
Chad Deering||S04,SVW,WOB
Matteo Contini|it|NAP||||ACM
Aykut Erçetin|de|||||VFB
Alberto Rivera Pizarro|es|RMA
Christian Tiffert|de|VFB
Alan Tate|gb-eng|MUN
Leighton Clarkson|gb-eng|LIV
Iván Cuadrado|es||Ibán Cuadrado|||BAR
Baltasar Albéniz|es||||RMA
Ben Thatcher||MCI,TOT
Philipp Tschauner|de|RBL||DFB
Honorato Gláuber|br|MCI|Gláuber
Edwin Congo|es|RMA
Dragan Škrbić|es|BAR
Sergio Porrini|it|ACM,JUV||CL
Alessandro Pistone|it|INT
Bruno Nicolè|it|JUV,ROM
Renato Cappellini|it|INT,ROM
Dennis Mortimer|gb-eng|||CL
Willi Multhaup|de||||BVB,SVW
Rubén Pereira|uy|JUV|Ruben Pereira
Jean-Luc Sassus|fr|PSG
Roque Olsen|ar,es|RMA|||BAR
Fabien Audard|fr|ASM
Riccardo Meggiorini|it|INT
Shaleum Logan|gb-eng|MCI
Japhet N’Doram|fr|ASM|Japhet N'Doram
Marcelo Pagani|ar|INT
Cebrails Makreckis|de||Cebrail Makreckis/Čebrails Makreckis|||BVB,LEV
Chris Lawler|gb-eng|LIV
Christian Giménez|ar|RMA
Felipe Lopes|br,pt|VFB,WOB|Felipe Aliste Lopes
Cícero Santos|br|WOB
Sebastián Rambert|ar|INT|Esteban Staniscia
Bashir Humphreys|gb-eng|CHE
Dariusz Adamczuk|pl|SGE
David Hillier|gb-eng|ARS
David Thompson|gb-eng|LIV
Álvaro Cortés|es|BAR
Andrés Cuenca|es|BAR
Kieran Lee|gb-eng|MUN
Diego Aguado|es|RMA
Jamie Ashdown|gb-eng|ARS
Kennet Eichhorn|de|LEV
Aladji Bamba|fr|ASM
Almami Moreira|pt|HSV
Fernando Macedo da Silva|es|ATM,BAR|Nano
Massimo Mauro|it|JUV,NAP
Serge Branco||SGE,VFB
Sergi López Segú|es|BAR
Pascal Nouma|fr|PSG
Walter Crickmer|gb-eng|MUN|||MUN
Jonathan Blondel|be|TOT
Luke Daniels|gb-eng|MUN
Mick Channon|gb-eng|MCI
Graziano Bini|it|INT
Dario Bonetti|it|ACM,JUV,ROM
Patrick Rakovsky|de|||||S04
Massimo Briaschi|it|JUV||CL
Thomas Dähne|de|RBL
Paul Nardi|fr|ASM
Giancarlo Cella|it|INT
Luciano Chiarugi|it|ACM,NAP
John Lukic|gb-eng|ARS
José Luis Romero|es|BAR|||ATM,BAR
Ivan Lucic|hr|FCB
Héctor Hernández Marrero|es|ATM
Hugo Leal|pt|ATM,PSG
Benjamin Uphoff|de|VFB
Marco Ferrante|it|INT,NAP
Stefan O’Connor|gb-eng|ARS|Stefan O'Connor
Gianluca Comotto|it|ROM
Dominic Ball|gb-eng|TOT
Gonzalo Melero|es|RMA
Juan Carlos Pérez López|es|BAR
Andrea Pazzagli|it|ACM,ROM
Zhi Gin Lam|de|HSV|Lam Zhi Gin
Mattia Vitale|it|JUV
Alan Oakes|gb-eng|MCI
Cristóbal Parralo|es|BAR,PSG
Tony Morley|gb-eng|||CL
Pedro Iarley|br||Iarley|||RMA
Alec Georgen|fr|PSG
Zlatko Škorić||FCB,VFB
Antonio Rozzi|it|||||RMA
Urbano Ortega|es|BAR
Ángel Pedraza|es|BAR
Leandrinho|br|NAP
Llorenç Riera Ortega|es|BAR
Iván Alejo Peralta|es|ATM
Matheus Pereira da Silva|br|JUV|Matheus Pereira
David Rodríguez Sánchez|es|ATM
Francisco Martos|es|BAR|Javi Martos
Fabian Reese|de|S04,WOB
Jorge Vilda|es|||WM
Mario Frustalupi|it|INT
Thomas Ouwejan|nl|S04
Ashley Fletcher|gb-eng|MUN
Cameron Humphreys|gb-eng|MCI
Mohammed Gargo||||||BVB,FCB
Sinan Gümüş|de,tr|||||VFB
Joe Riley|gb-eng|MUN
James Weir|gb-eng|MUN
Paqui|es|BAR
Aloísio José da Silva|br|PSG|Aloísio Chulapa
Jean-Michel Ferri|fr|LIV
Ronnie Ekelund||BAR,MCI
Andrés Guglielminpietro|ar|ACM,INT
Juan Carlos Heredia|es|BAR
Pedro Luis Jaro|es|ATM,RMA
Willem Hesselink|nl|FCB|||FCB
Luismi Quezada|es|RMA
Hussein Yasser||MCI,MUN
Patrick Paauwe|nl|BMG
José Luis Calderón|ar|NAP|José Luis Calderon
Augusto Inácio|pt|||CL
Alessandro Crescenzi|it|ROM
Francisco Javier Garcia Pimienta|es|BAR|García Pimienta
Peter Nicholas||ARS,CHE
Anton Walkes|gb-eng|TOT
Moussa Saïb||ASM,TOT
Miguel Ángel Portugal|br,es|RMA
Francisco Lima|br|ROM
Kaba Diawara|fr|ARS,PSG
Pierre Lechantre|fr|ASM
Barry Venison|gb-eng|LIV
Anderson Lucoqui|de|LEV
Francesco Cassata|it|JUV
Roberto Olabe del Arco|es|ATM
Álvaro Benito|es|RMA|Álvarito Benito
Joel Latibeaudiere|gb-eng|MCI
Andrejs Ciganiks||LEV|Andrejs Cigaņiks|||S04
Rogério|br|WOB||||JUV
Domenico Morfeo|it|ACM,INT
Antonio Rodríguez Dovale|es|BAR|Toni Dovale
Markus Münch|de|BMG,FCB,LEV
Willi Reimann|de|HSV||DFB|HSV,SGE,WOB
Adam Morgan|gb-eng|LIV
Ahmed Madouni|fr|BVB,LEV|Ahmed Reda Madouni
Paul Davis|gb-eng|ARS
Renato Buso|it|JUV,NAP
Michael Thurk|de|SGE
Carlos González Peña|es|BAR
Jimmy Hartwig|de|HSV||CL
Charly Dörfel|de|HSV|Gert Dörfel|DFB
Ian Bowyer|gb-eng|MCI||CL
Christian Schreier|de|LEV
Bachirou Salou|de|BMG,BVB,SGE
Tim Sebastian|de|RBL
Pepijn Lijnders|nl|LIV|||LIV,MCI
Timo Schultz|de|SVW
Ernst Kuzorra|de|S04||DFB|BVB,S04
Andrea Caracciolo|it|ACM
Michael Gray|gb-eng|MUN
Andrei Xepkin|es|BAR
Carlos Vinícius Santos de Jesús|br|LEV|Carlos Vinícius Santos de Jesus/Carlinhos
Stephan Ambrosius|de|HSV
Athirson|br|JUV,LEV|Athirson Mazzoli e Oliveira
Dani Nieto|es|BAR
Dario Del Fabro|it|||||JUV
Harald Nickel|de|BMG
Christian Wetklo|de|S04
Miguel Palanca|es|RMA
Andy Sinton|gb-eng|TOT
Niko Bungert|de|S04
Rhys Murphy|gb-eng|ARS
Thomas Kleine|de|BMG,LEV
Charles Akonnor|de|WOB|Charles Kwabla Akonnor
Martin Kree|de|BVB,LEV||CL,DFB
Caiuby|br|WOB
Erol Bulut|de,tr|SGE
Dani Schahin|de|||||HSV
César Luís Prates|br||César Prates|||RMA
Francesco Zagatti|it|ACM|||ACM
Antonio Pacheco|uy|INT|Antonio Pacheco D'Agosti
Víctor Mollejo|es|ATM
António André|pt|||CL
Mateo Klimowicz|de,ar|VFB||||BVB
Luke Steele|gb-eng|MUN
Juan Vizcaíno|es|ATM
Marc Ziegler|de|BVB,VFB
Ludwig Kögl|de|FCB,VFB
Jérémy Berthod|fr|ASM
Massimo Crippa|it|NAP
Frank Fahrenhorst|de|SVW|||VFB|S04
Krisztián Lisztes||BMG,SVW,VFB
Alessandro Potenza|it|INT
Levent Mercan|de,tr|S04
Juri Judt|de|RBL
Peter Barnes|gb-eng|MCI,MUN
Lorenzo Pirola|it|INT
Carlo Bigatto|it|JUV|||JUV
Gerardo Miranda|es|BAR
Simon Jentzsch|de|WOB
Anthony Rouault|fr|VFB||DFB
Martin Amedick|de|BVB,SGE
Daniel Haas|de|SGE
Rui Faria|pt|MUN
David Hellebuyck|fr|PSG
Mariano Bogliacino|uy|NAP
Federico Insúa|ar|BMG
Peter Nielsen||BMG||DFB,EM
Karl-Heinz Feldkamp|de||||BVB,SGE
Jean-Michel Larqué|fr|PSG
David Álvarez Aguirre|es||Kily Álvarez|||ATM
Simon Falette||SGE||DFB
Atınç Nukan|tr|RBL
Okan Aydın|de,tr|LEV
Yanko Daučík|es|ATM,RMA|Yanko Daucik
Beniamino Vignola|it|JUV||CL
Marvin Bakalorz|de|BVB,SGE
Bobby Campbell|gb-eng|LIV|||CHE
Helmut Benthaus|de||||VFB
Lukas Kruse|de|BVB
Guillaume Warmuz|fr|ARS,ASM,BVB
Dorian Dervite|fr|TOT
Brian Greenhoff|gb-eng|MUN
Wesley|br|SVW|Wesley Lopes Beltrame
Jean-Claude Lemoult|fr|PSG
Jens Wissing|de|BMG||||S04
Sébastien Puygrenier|fr|ASM
Chadli Amri|fr|SGE
Michele Serena|it|ATM,INT,JUV
Luciano Siqueira de Oliveira|br|INT
Cristian Zenoni|it|JUV||||ACM
Manuel Clares|es|BAR
Frank Clark|gb-eng|||CL|MCI
Jan Šimák||LEV,VFB
Ángel Cuéllar|es|BAR
Georg Knöpfle|de||||FCB,HSV,SVW
Ferdinando Coppola|it|ACM,NAP
Franco Scoglio|it||||NAP
Luca Antei|it|ROM
Robert Špehar|hr|ASM
Luca Garritano|it|INT
Isaac Donkor|it|INT
Giacomo Beretta|it|ACM
Stuart Thurgood|gb-eng|TOT
Mark Duffy|gb-eng|LIV
Édouard Michut|fr|PSG
Juary|br|INT
Rodrigo Defendi|br|ROM,TOT
Benedikt Röcker|de|VFB
Claudio Terzi|it|NAP
Brooke Norton-Cuffy|gb-eng|||||ARS,CHE
Rômulo Cardoso|br|RBL|Rômulo José Cardoso da Cruz
Devis Vásquez||ACM,ROM
Cristian Ugalde|es|BAR
Andrea Silenzi|it|NAP
Eddie Newton|gb-eng|CHE
Jean-Mattéo Bahoya|fr|SGE
Santiago Mouriño|uy|ATM
Mauricio Taricco|ar|TOT
Dominick Drexler|de|S04|||S04|LEV
Johannes Flum|de|SGE
Sergio Battistini|it|ACM,INT
Evaristo Beccalossi|it|INT
Gary Megson|gb-eng|MCI
Ilario Castagner|it||||ACM,INT
Perry Groves|gb-eng|ARS
Enrique Orizaola|es||||BAR
Malaury Martin|fr|ASM
Goran Vučević|hr|BAR
William Townley|gb-eng|MCI|||FCB
Jurij Maksymow||SVW|Yuriy Maksymov/Jurij Maksimow|DFB
Paulo Amaral|br||||JUV
Julio Álvarez|es|RMA|Julio Álvarez Mosquera
Petar Chubtschew||HSV,SGE|Petar Hubchev||SGE,WOB
Giuseppe Chiappella|it||||INT,NAP
George Swindin|gb-eng|ARS|||ARS
Facundo Quiroga|ar|NAP,WOB|Facundo Hernán Quiroga
Gilberto Noletti|it|ACM,JUV
Bruno Bolchi|it|INT
Farès Bahlouli|fr|ASM
Matheus Vivian|br|SGE|Matheus Coradini Vivian
Tim Leibold|de|HSV||||VFB
Murdo MacLeod||BVB||DFB
Erik Thommy|de|VFB
Manuel Baum|de||||S04
José Manuel Rodríguez Benito|es||Chema Rodríguez|||ATM
Johnny Mølby||BMG||DFB,EM
Jérôme Alonzo|fr|PSG
Kevin Müller|de|S04||||VFB
Janek Sternberg|de|HSV,SVW
Iván Sánchez Aguayo|es|ATM|Iván Sánchez
Francesco Colonnese|it|INT,NAP,ROM
Gianni Comandini|it|ACM,INT
Marvin Hinton|gb-eng|CHE
Felix Platte|de|S04
Marcelo Djaló|es|JUV||||RMA
Ben Pearson|gb-eng|MUN
Dean Richards|gb-eng|TOT
Julio César Benítez|uy|BAR
Mamadou Sylla|es||Mamadou Sylla Diallo|||BAR
Otto Bumbel|br||||ATM
Antonio Ruiz Cervilla|es|RMA||CL
Alec Stock||TOT|||ROM
Max Besuschkow|de|SGE,VFB
Jesús Landáburu|es|ATM,BAR
Jorge Miramón|es|ATM
Rubén Alcaraz|es|BAR
Xavier Quintillà i Guasch|es||Xavi Quintillà|||BAR
Pepín||ROM|José Machín|||BAR
Eric Oelschlägel|de|BVB,SVW
Marco Lanna|it|ROM
Lino Marzorati|it|ACM
Adrián Dalmau|es|RMA
Diego Rivas|es|ATM
Christophe Revault|fr|PSG
Marcelo Saralegui|uy|||||ATM
Charles Fabian|br|ATM|Charles Fabian Figueiredo Santos
Glenn Helder|nl|ARS
Mariano González Maroto|es|||||BAR
Omar Milanetto|it|JUV
Christophe Landrin|fr|PSG
Gaetano Monachello|it|ASM,INT
Miguel Ángel Lozano|es|||||BAR
Marcos Tébar|es|RMA
Daniel Aquino Pintos|es|ATM
Pegguy Arphexad|fr|LIV
Ignacio Fideleff|ar|NAP
Tote|es|ATM,RMA
Lawrence Vigouroux||LIV,TOT
Michel Bensoussan|fr|PSG
Vitinho|br||Victor Hugo Santana Carvalho|||BAR
Jesús Solana|es|RMA|Jesús Ángel Solana
Alan Brazil||MUN,TOT
Stjepan Andrijašević|hr|ASM
Florian Trinks|de|SVW
Philippe Anziani|fr|ASM
Charlie Colkett|gb-eng|CHE
Hannes Wolf|de||||BVB,HSV,LEV,VFB
Íñigo López Montaña|es|ATM
Juanjo Camacho|es|RMA
Paolo Sammarco|it|ACM
Rufino Segovia del Burgo|es|ATM
Ruel Fox|gb-eng|TOT
Maurizio Lanzaro|it|ROM
Marc Gual|es|BAR
Andrés Avelino Zapico Junquera|es|RMA
Ritchie Jones|gb-eng|MUN
Jordi Mboula|es|ASM||||BAR
Oliver Kreuzer|de|FCB
Christian Kulik|de|BMG||DFB
Patrick Blondeau|fr|ASM
Julian Dicks|gb-eng|LIV
Konrad Heidkamp|de|FCB|Conrad Heidkamp||FCB
Levent Ayçiçek|de,tr|SVW
Laureano Ruiz|es||||BAR
Mario Rosas|es|BAR
Fernando Zunzunegui|es|RMA
Antonio Muñoz Gómez|es|ATM
Stefano Nava|it|ACM
Andrés Sabido|es|RMA
Antonio Calpe|es|RMA
José Quirante|es|BAR,RMA|||RMA
Adolf Patek|||||FCB,SGE
Izidor Kürschner|||||FCB,SGE
Eddie Salcedo|it|INT
Alberto García Cabrera|es|BAR
Paolo Tramezzani|it|INT,TOT
Pasquale Padalino|it|INT
Villiam Vecchi|it|ACM
Adrià Carmona|es|ACM
Fabrizio Bentivoglio|it|INT
Nick Proschwitz|de|||||HSV,WOB
Willi Neuberger|de|BVB,SGE,SVW||DFB
Ronald Maul|de|HSV
Agostinho Cá|pt|||||BAR
Sean Dundee|de|LIV,VFB
Florian Jungwirth|de||||HSV
Stephen Clemence|gb-eng|TOT
Andrew Sinkala||FCB||DFB
Antonio Rosati|it|NAP
Julien Serrano|fr|ASM
Emanuele Belardi|it|JUV,NAP
Enrique Ramos González|es|ATM
Reinhard Saftig|de||||BVB,FCB,LEV
Claudio Garella|it|NAP
Mike Büskens|de|S04||DFB|S04
Alexander Walke|de|SVW
Borja Garcés|es|ATM
Jürgen Groh|de|HSV||CL
Alan Sunderland|gb-eng|ARS
Patrice Luzi|fr|ASM,LIV
Juan Brandáriz|es|BAR
Dominik Reinhardt|de|||DFB||FCB,LEV
Antoine Hey|de|S04
Jan Zimmermann|de|SGE||DFB|SGE
Lukas Sinkiewicz|de|LEV
Antonio Hidalgo|es|||||BAR
Joe Hulme|gb-eng|ARS|||TOT
Yohann Thuram-Ulien|fr|ASM
Alessio Zerbin|it|NAP||||INT
António Frasco|pt|||CL
Federico Bessone|ar|BAR
Angelo Alessio|it|JUV|||CHE,JUV
Jorge Casado|es|RMA
Khalid Sinouh|nl|HSV
Adam Ledwoń|pl,de|LEV
Ron Saunders|gb-eng||||MCI
Benjamin Auer|de|BMG
Jörg Berger|de||||S04,SGE
Maximilian Riedmüller|de|FCB
Tanguy Coulibaly|fr|VFB||||PSG
Mario Carević|hr|VFB
Luke Brattan|gb-eng|MCI
Kees van Wonderen|nl||||S04
Matteo Bianchetti|it|INT
Sebastian Schindzielorz|de|WOB
Tobias Levels|de|BMG
Marcel Heller|de|SGE
Oliver Deman|be|SVW|Olivier Deman
Dragoslav Stepanović||MCI,SGE|||LEV,SGE
Jean-Paul Rostagni|fr|ASM,PSG
Francesco Baiano|it|NAP
Paul Allen|gb-eng|TOT
Luigi Vitale|it|NAP
Heiko Butscher|de|SGE||||VFB
George Allison|gb-eng|ARS|||ARS
Torsten Kracht|de|SGE,VFB
Dieter Brenninger|de|FCB,VFB||DFB
Larry Lloyd|gb-eng|LIV||CL
Victoriano Rivas|es||Nano Rivas|||ATM
Stefano Beltrame|it|JUV
Stefano Sabelli|it|ROM
Mark Walters|gb-eng|LIV
Francesco Rocca|it|ROM
Germán Valera|es|ATM
Benoît Cauet|fr|INT,PSG
Nils Quaschner|de|RBL
Bernd Rupp|de|BMG,SVW||DFB
Ruben Kluivert|nl|BAR
Moussa Sissako|fr|PSG
Rainer Adrion|de|VFB|||VFB
Daniele Portanova|it|NAP||||ROM
József Viola||INT,JUV|||ACM,INT,JUV
Fabrice Pancrate|fr|PSG
Stéphane Porato|fr|ASM
Even Pellerud||||EM,WM
Djamel Bakar|fr|ASM
Yves Makabu-Makalambay|be|CHE|Yves Ma-Kalambay
Filipe Teixeira|fr,pt|PSG
Gennaro Iezzo|it|NAP
Matías Lequi|ar|ATM
Wladimir Wladimirowitsch But|de|BVB|Vladimir But|CL
Onésimo Sánchez|es|BAR
Michal Papadopulos||ARS,LEV
Manuel Herrera Yagüe|es|RMA
Samuele Dalla Bona|it|ACM,CHE,NAP||CL
Marcus Diniz|br|ACM
Ralph Kirby|gb-eng||Conyers Kirby||BAR
Mattia Valoti|it|ACM
Iván Pérez Muñoz|es|RMA
Alec Chamberlain|gb-eng|CHE,LIV
Oscar Damiani|it|ACM,INT,JUV,NAP
John Tait Robertson||CHE|Jacky Robertson||CHE,MUN
Javi Serrano|es|ATM
Uwe Neuhaus|de||||BVB
Cristian Bucchi|it|NAP
Domenico Marocchino|it|JUV
Giovanni Sacco|it|JUV
Roberto Trotta|ar|ROM
Rob Jones|gb-eng|LIV
Patrick Bauer|de|VFB
Finn Jeltsch|de|VFB||DFB
David Henen|be|ASM
Alberto Toril|es|RMA|||RMA
Eddie Niedzwiecki||CHE|||ARS
Jeff Ekhator|it|JUV
John Neal|gb-eng||||CHE
Marco Baroni|it|NAP,ROM
Sebastiano Siviglia|it|ROM
Peter Davenport|gb-eng|MUN
Jeremy Monga|gb-eng|MCI
Noham Kamara|fr|PSG
Oscar Ahumada|ar|WOB
Michél Mazingu-Dinzey|de|VFB
Madjer|pt|ROM
Gladstone Pereira della Valentina|br|JUV
Ken Monkou|nl|CHE
Manuel dos Santos|fr|ASM|Manuel Dos Santos/Manuel dos Santos Fernandes
Jofre Mateu González|es|BAR|Jofre Mateu
Alan Hudson|gb-eng|ARS,CHE
John Bentley|gb-eng||||MUN
Alain Moizan|fr|ASM
Richard Money|gb-eng|LIV
John Welsh|gb-eng|LIV
Gabriele Pin|it|JUV
Joan Campins|es|||||BAR
Giancarlo Corradini|it|NAP|||JUV
Giovanni Federico|de,it|BVB
Alexander Blessin|de|VFB|||BMG,RBL
Ylli Sallahi|de|FCB
James West|gb-eng|MUN|||MUN
John Swift|gb-eng|CHE
Josef Zinnbauer|de||||HSV
Romain Habran|fr|||||PSG
Ray Clarke|gb-eng|TOT
Francisco Rodríguez|es|WOB|Francisco Rodriguez
Souleymane Mamam|be|MUN
Andrea Palazzi|it|INT
Marc Pedraza|es|BAR
Daniel Toribio|es|BAR
Nathan Oduwa|gb-eng|TOT
Lloyd Jones|gb-eng|LIV
Sergio Marcos González|es|ATM
Nicky Maynard|gb-eng|ARS
Nico Braun||S04||DFB
Bohdan Masztaler|pl|SVW
Terry Cooke|gb-eng|MCI,MUN
Jean Baeza|fr|ASM
Rafael García Cortés|es|RMA
Marvin Schulz|de|BMG
Xavier O’Callaghan|es|BAR|Xavier O'Callaghan
Marcel Sobottka|de|||||S04
Rodrigo Tarín|es|BAR
Prince-Désir Gouano|fr|JUV
Ralph Coates|gb-eng|TOT
Àlex Carbonell|es|BAR|Álex Carbonell
Marco Tumminello|it|ROM
Aitor Etxaburu|es|BAR
Stefano Desideri|it|INT,ROM
Fausto Salsano|it|ROM
Alain Goma|fr|PSG
Loris Arnaud|fr|PSG
Luis Cembranos|es|BAR
Dario Smoje|hr|ACM
Fernando Marqués|es|ATM|José Fernando Marqués Martín
Nacho Monsalve|es|ATM
Iván González|es||Iván González López|||RMA
Marcel Meeuwis|nl|BMG
Thomas Reis|de|SGE|||S04|VFB
Edward Linskens|nl|||CL
Vincent Muratori|fr|ASM
Henk Wery|nl|||CL
Álvaro Novo|es|ATM
Paulo Otávio|br|WOB
Gennaro Sardo|it|INT
Borja Gómez Pérez|es|RMA
José Aurelio Gay|es|RMA
Ricardo Serna|es|BAR
Phil Neumann|de|||||S04
Lorenzo Squizzi|it|JUV
Massimo Marazzina|it|INT,ROM
Agustín Elduayen|es|ATM
Sebastián Ribas|uy|ASM,INT|Sebastián Rivas
Bob McNab|gb-eng|ARS
Niklas Schmidt|de|SVW
Matt Mills|gb-eng|MCI
Tom van der Leegte|nl|WOB|Tommie van der Leegte
Rachid Tiberkanine|be|||||LEV
Albert Emon|fr|ASM
Allan Harris|gb-eng|CHE|||BAR
Andy Hinchcliffe|gb-eng|MCI
William Edward Barclay|gb-eng||||LIV
Ton Lokhoff|nl||||VFB,WOB
Franck Passi|fr|ASM
Paulo César Arruda Parente|br|PSG
Henri Stambouli|fr|ASM
José Luis Villarreal|ar|ATM
Ingo Anderbrügge|de|BVB,S04
Jean-François Hernández|fr|ATM
René Tretschok|de|BVB||CL
Klaus Täuber|de|LEV,S04|||S04
Kyle Ebecilio|nl|ARS
Markus Neumayr|de|MUN||||SGE
Sahr Senesie|de|BVB
August Starek||FCB||DFB
Christopher Nöthe|de|BVB||||S04
José Dominguez|pt|TOT
Louis Cardiet|fr|PSG
Mahir Sağlık|de|BVB,WOB
Gustavo Costas|ar|ARS
Luis Gustavo Ledes|pt|BAR
Jorge D'Alessandro|ar|RMA
Juan Carlos Mandiá|es|RMA
Francisco Delgado Melo|es|ATM|Paco Melo
Jonathan Obika|gb-eng|TOT
Ian Allinson|gb-eng|ARS
Ivan Golac|hr|MCI
Carlos Javier Acuña|es|||||RMA
Chris Armstrong|gb-eng|TOT
José María Antón|es|||||RMA
Dario Marcolin|it|NAP
David Bettoni|fr|RMA
John-Patrick Strauß|de|||||RBL
Gustavo Giagnoni|it||||ACM,ROM
Jesús Angoy|es|BAR
Juan Carlos Touriño|ar|RMA
Sebastián Méndez|ar,it|BAR
Maximiliano Olivera|uy|RMA
Agostinho|pt|PSG,RMA
Tripy Makonda|fr|PSG
Thomas Jaguaribe|br|ROM
Alberto Masi|it|JUV
Benjamín Garré|ar|MCI
Jean-Luc Vasseur|fr|PSG
Giuseppe Gemiti|de|SGE
Yannick Kamanan|fr|TOT
Simone Romagnoli|it|ACM
Roberto Massimo|de|VFB
Sefa Yılmaz|tr,de|||||WOB
Robert Firth|gb-eng||||RMA
Rüdiger Vollborn|de|LEV||DFB|LEV
Amara Diané|fr|PSG
Hermann Gerland|de||||FCB
Cristian Stellini|it||||TOT
Bernd Wehmeyer|de|HSV||CL
Ivica Banović|hr|SVW||DFB
Olaf Janßen|de|SGE|||VFB
Dimitrios Grammozis|de|HSV|Dimitris Grammozis||S04
Ferdinand Keller|de|HSV
Michael Tonge|gb-eng|MUN
Senne Lynen|be|SVW
Andreas Wolf|de|ASM,SVW||DFB
Florian Hartherz|de|SVW||||SGE,WOB
Kenny Swain|gb-eng|CHE||CL
Febian Brandy|gb-eng|MUN
Gionatha Spinesi|it|INT
Lorenz-Günther Köstner|de|BMG|||VFB,WOB
Andy Linighan|gb-eng|ARS
Diego Falcinelli|it|INT
Thomas Hörster|de|LEV|||LEV
John Gidman|gb-eng|MCI,MUN||||LIV
Bernd Meier|de|BMG,BVB
Naim Krieziu||NAP,ROM|Naim Kryeziu||ROM
Marcel Ndjeng|de|BMG,HSV|||BMG
Dimitrios Eleftheropoulos||ACM,ROM|Dimitris Eleftheropoulos
Manu Barreiro|es|RMA
Marcel Witeczek|de|BMG,FCB
Aleksandar Ristić|||||HSV,S04
Marco Caligiuri|de,it|VFB
Geoff Barnett|gb-eng|ARS
Roberto Marina|es|ATM
Ramon Hendriks|nl|VFB||DFB
José Manuel Martínez Toral|es|BAR
Luca Plogmann|de|SVW
Sezer Öztürk|de|LEV
Harry Bunn|gb-eng|MCI
Wolfgang Funkel|de|||DFB
Christian Rahn|de|HSV|||HSV
Marcel Maltritz|de|HSV,WOB
Krzysztof Nowak|pl|WOB
David Amoo|gb-eng|LIV
Valery Fernández|es|BAR
Manuel Bueno Cabral|es|RMA
Massimiliano Vieri|it|JUV,NAP|Max Vieri
Juan Carlos Carcedo|es|ATM,PSG
Lucas Ontivero|ar|RMA
Elia Caprile|it|NAP
Miguel Ángel Nieto|es|RMA
Tomas Locatelli|it|ACM
Duncan McKenzie|gb-eng|CHE
Rincón|br|INT
Ercole Rabitti|it|JUV|||JUV
Niels Oude Kamphuis|nl|BMG,S04||DFB
Isaac Becerra|es|BAR,RMA
Caio Ribeiro|br|INT,NAP
Aníbal Matellán|ar|S04
Danilo Veron Bairros|br|RMA,S04|Danilinho
Sam Hewson|gb-eng|MUN
Phil Taylor|gb-eng|LIV|||LIV
Joaquín Marín|es|RMA|Quini
Benjamin Köhler|de|SGE
Manolo Portanova|it|JUV
Richard Núñez|uy|ATM
Mehmet Akgün|de,tr|BVB
Erwin Kostedde|de|BVB,SVW
Michael Wiesinger|de|FCB||CL
Thomas Broich|de|BMG|||SGE
Rubén Martín Pulido|es|RMA|Rubén Pulido
Marco Haber|de|VFB||DFB
Ioannis Masmanidis|de|LEV||||WOB
Matthias Langkamp|de|WOB
Sebastian Tyrała|pl,de|BVB
Thomas Kessler|de|SGE
Michael Appleton|gb-eng|MUN
Michael Fink|de|BMG,SGE||||VFB
Fred Grim|nl|||CL
Derrick Köhn|de|SVW||||FCB,HSV
Albert Streit|de|HSV,S04,SGE,WOB||||VFB
Markus Pröll|de|SGE
Christopher Schorch|de|||||RMA
Stuart Pearson|gb-eng|MUN
Darren Huckerby|gb-eng|MCI
Rouven Sattelmaier|de|FCB||||VFB
Leslie Knighton|gb-eng||||ARS,CHE
Stewart Houston||CHE,MUN|||ARS
Simone Benedetti|it|INT
Garth Crooks|gb-eng|MUN,TOT
Jody Morris|gb-eng|CHE
Javi Guerrero|es|ATM||||RMA
Andreas Müller|de|S04,VFB
Rohan Ricketts|gb-eng|ARS,TOT
Luigi Sala|it|ACM
Marcus Sorg|de||||BAR|VFB
Michael Keeping|gb-eng||||RMA
Luigi Barbesino|it||||ROM
Alexander Stolz|de|VFB
Gianfranco Zigoni|it|JUV,ROM
Bernd Hollerbach|de|HSV|||HSV,WOB
Wolfgang Frank|de|BVB,VFB
Joy-Lance Mickels||||||BMG,S04
Hans-Jürgen Wittkamp|de|BMG,S04
Marc Arnold|de|BVB
Eduardo Luís Marques Kruss Gomes|pt||Eduardo Luís|CL
Giuseppe Bruscolotti|it|NAP
Stephen Jordan|gb-eng|MCI
Jean-Sébastien Jaurès|fr|BMG
Enrique Corrales Martín|es||Enrique Corrales|||RMA
Mario Cvitanović|hr|NAP
Luigi Maifredi|it||||JUV
Jack Crayston|gb-eng|ARS|||ARS
Alessio Scarpi|it|INT
Mathieu Coutadeur|fr|ASM
Moritz Jenz|de|S04,WOB
Benedict Hollerbach|de|FCB,VFB
André Weis|de|VFB
Bortolo Mutti|it|INT|||NAP
Ivano Bonetti|it|JUV
Karl Bögelein|de|VFB||DFB|VFB
Aldo Bet|it|ACM,INT,ROM
Salvatore Fresi|it|INT,JUV,NAP
Alberto Di Chiara|it|ROM
Jürgen Kramny|de|VFB|||SGE,VFB
Paul Elliott|gb-eng|CHE
Steinar Nilsen||ACM,NAP
Aleix Garrido|es|BAR
Amir Ibragimov|gb-eng|MUN
David Mitchell||SGE|Dave Mitchell|||CHE
Florian Bruns|de||||SVW|SVW
Dieter Kurrat|de|BVB||DFB|BVB
Sergio Clerici|br|NAP
Luc Borrelli|fr|PSG
Piá|br|NAP
Naoufel El Hannach|fr|PSG
Mike Marsh|gb-eng|LIV
Enric Rabassa|es||||BAR
Tommy Marqués|es|BAR
Perry Bräutigam|de||||RBL
Rick Hoogendorp|nl|WOB
Nicolás Amodio|uy|NAP
Sixto Peralta|ar|INT
Vic Akers|gb-eng||||ARS
Simone Loria|it|ROM||||JUV
Sebastian Svärd||ARS,BMG
Ryan Smith|gb-eng|ARS
Antonino Bernardini|it|ROM
Radmilo Mihajlović||FCB,S04,SGE
Wolfgang Wolf|de||||WOB
Frank Kramer|de||||S04|FCB
Luciano Bodini|it|INT,JUV
Eduard Campabadal|es|BAR
Jessy Pi|fr|ASM
Ronny Marcos|de|HSV
Gonçalo Brandão|pt|JUV
Angelo Carbone|it|ACM,NAP
Fernando Quesada|es|BAR
Hanno Behrens|de|HSV
Cléber Reis|br|HSV|Cleber Janderson Pereira Reis
Tomislav Gomelt|hr|TOT
Valerio Lorenzo Rosseti|it|JUV|Valerio Rosseti
Andrés Prieto Albert|es||Andrés Prieto|||RMA
Marco Rigoni|it|JUV
Philip Heise|de|VFB||||BMG,LEV
Jack Robson|gb-eng|MUN|||MUN
Moisés Delgado López|es|BAR
Luca Mazzitelli|it|ROM
Ailton Ferreira Silva|br|VFB|Ailton
Lee Johnson|gb-eng|ARS
Pop Robson|gb-eng|CHE
Steve Harkness|gb-eng|LIV
Lee Chapman|gb-eng|ARS
Matti Steinmann|de|HSV|Ville Matti Steinmann
Marlon Ritter|de|BMG||||S04
Martín Mantovani|ar,it|ATM|Martín Maximiliano Mantovani
Leopold Zingerle|de|FCB,RBL
Jorginho|pt|MCI
Fabrice Begeorgi|fr|SVW
Michele Somma|it|JUV,ROM
Steve Ogrizovic|gb-eng|LIV
Damiano Ferronetti|it|ROM
Shay Facey|gb-eng|MCI
Lukas Görtler|de|FCB
Fernando Bandeirinha|pt|||CL
Jack Alderson|gb-eng|BAR|||BAR
Yordi|es|ATM
Stephen Wright|gb-eng|LIV
Kevin Ingreso|de|||||HSV
Francisco José Perdomo Borges|es|BAR|Nili Perdomo
Lorenzo Callegari|fr|PSG
Nikita Contini Baranovsky|it|NAP
Arianit Ferati|de|HSV,VFB
Iván Iglesias|es|BAR
Rainer Ohlhauser|de|FCB||DFB
Cristian Lobato|es|BAR
Wagneau Eloi|fr|ASM
Massimo Paganin|it|INT
Leandro Putaro|de|WOB
Dominique Malonga|fr|ASM
Leonardo Biagini|ar|ATM
Sylvain Legwinski|fr|ASM
Zvonko Pamić|hr|LEV
Luís Henrique Pereira dos Santos|br|ASM
Sergio Santamaría|es|BAR
Víctor Daniel Bravo|es|ATM,BAR
Roberto Juan Martínez|es|RMA
José Manuel Rueda|es|BAR
Luca Siligardi|it|INT
Toni Calvo|es|BAR
Ian Pearce|gb-eng|CHE
Juan Carlos Moreno Rodríguez|es|BAR
Attila Filkor||ACM,INT
Hans Küppers|de|||DFB
Martin Djetou|fr|ASM
Frantz Bertin|fr|JUV
Hugo Fraile|es|ATM
Loïc Badiashile|fr|ASM
Romain Rocchi|fr|PSG
Jordi Lardín|es|ATM
John Deehan|gb-eng|MCI
David White|gb-eng|MCI
Raffaele Maiello|it|NAP
Jordy Gaspar|fr|ASM
Ole Werner|de||||RBL,SVW
David Gigliotti|fr|ASM
Dmitrij Kollars|de|SVW
Josep Maria Comadevall|es|BAR
Leandro Fernandes|br|JUV
Miguel Ángel Bustillo|es|BAR
Kosi Saka||BVB,HSV
Luca Itter|de|WOB|Gian-Luca Itter|||SGE
Enrico Brignola|it|ROM
Axel Bakayoko|fr|INT
Bruno Germain|fr|PSG
Ömer Rıza|tr|ARS
Alejandro García Casañas|es|BAR
José Cobos|fr|PSG
Marcel Dib|fr|ASM
Peter Reichel|de|SGE||DFB
Pascal Ojigwe||BMG,LEV
Gerhard Kleppinger|de|BVB,S04|||S04
Frank Lieberam|de|WOB
Hans-Jürgen Gede|de|S04
Sergio Aragoneses|es|ATM|Sergio Hercules Hector
Francesco Cozza|it|ACM
Hamadi Al Ghaddioui|de|VFB||||BVB,LEV
Armando Álvarez|es|ATM
Luis Miguel Ramis|es|RMA
Michael Barnes|gb-eng|MUN
Pierre Pleimelding|fr|ASM
Domenico Maietta|it|JUV
Edward Hanney|gb-eng|MCI|Ted Hanney||VFB
Barry Bridges|gb-eng|CHE
Yann Lachuer|fr|PSG
Alberto Fernández Fernández|es|ATM
Alessandro Orlando|it|ACM,JUV
Ambrogio Pelagalli|it|ACM,ROM
Kai Wagner|de|||||S04
Nicola Caricola|it|JUV
José Antonio Martínez Gil|es|BAR
Volkmar Groß|de|S04
Paco Clos|es|BAR
Joaquim Santana Silva Guimarães|pt||Joaquim Santana|CL
Iselín Santos Ovejero|ar|ATM|Iselín Ovejero
José Antonio Salguero García|es|RMA
Julio Prieto Martín|es|ATM
Orazio Rancati|it|INT
Ángel de Los Santos Cano|es|RMA|Ángel de los Santos
Mats Köhlert|de|HSV
Toni Moya|es|ATM
Panagiotis Vlachodimos|de|||||VFB
Alípio Duarte Brandão|br||Alípio|||RMA
Moreno Ferrario|it|NAP,ROM
Antonio Di Salvo|de,it|FCB
Ingo Hertzsch|de|HSV,LEV,RBL,SGE
Roland Grahammer|de|FCB
Manfred Bockenfeld|de|SVW||DFB
Knut Reinhardt|de|BVB,LEV||CL
Bernd Hobsch|de|SVW||DFB
Aitor Monroy|es||Aitor Monroy Rueda|||ATM
Alberto Gómez Fernández|es|ATM
Mirko Antonucci|it|ROM
Karsten Baumann|de|BVB
Davide Fontolan|it|INT
Marcos Alvarez|de|SGE|Marcos Álvarez|||FCB
Paco Fortes|es|BAR
Ralf Minge|de||||LEV
Jacobo Ynclán|es|ATM||||RMA
Stephen Hughes|gb-eng|ARS
Michael Delura|de,pl|BMG,S04
Dietmar Beiersdorfer|de|HSV,SVW||DFB
Ibrahim Tanko|de|BVB||CL
Armin Görtz|de|SGE||||BVB
Heiko Scholz|de|LEV,SVW||DFB
Giuliano Giuliani|it|NAP
José-Karl Pierre-Fanfan|fr|ASM,PSG
David Burrows|gb-eng|LIV
Charles Takyi|de|HSV|||S04|S04
Daniele Mannini|it|NAP
Markus Brzenska|de|BVB
Tobias Schweinsteiger|de||||FCB,HSV|FCB
Eckhard Krautzun|de||||WOB
Daishawn Redan|nl|CHE
Kevin Schindler|de|SVW|||SVW
Gary Williams|gb-eng|||CL
Oliver Schäfer|de|||DFB
Christopher Reinhard|de|SGE
Ibrahima Diallo|fr|ASM
Moritz Nicolas|de|BMG
Jean Marcelin|fr|ASM
René Eijkelkamp|nl|S04
Stefano Guberti|it|ROM
Christian Wück|de|WOB
Abdelkader Oueslati|fr|ATM
Pedro Martín|es|ATM
Maurizio Iorio|it|INT,ROM
Williamis Souza|br|PSG|Willamis de Souza Silva/Willamis Souza
Jan Siewert|de||||BVB
İlkay Durmuş|de,tr|VFB
Sergio Sánchez Sánchez|es|ATM
Xavier Amaechi|gb-eng|HSV||||ARS
Thomas Zdebel|pl|LEV|Tomasz Zdebel
Juan Armet|es||||RMA
Gerardo Bruna|ar|LIV
Reinhold Mathy|de|FCB||DFB
Martin Pieckenhagen|de|HSV
Sascha Dum|de|LEV||||S04
Lucio Filomeno|ar|INT
Lilian Brassier|fr|SGE
Rodrigo Alvim|br|WOB
Mustafa Kučuković|de|HSV||||S04
Marco Reich|de|SVW
Krešo Ljubičić|hr,de|SGE
Christoph Knasmüllner||FCB||||INT
Carlos Grossmüller|uy|S04
Benedikt Fernandez|de|LEV
Sead Ramović|de|BMG,WOB
Nathan Byrne|gb-eng|TOT
Tony Hateley|gb-eng|CHE,LIV
Karim Laribi|it|INT
Mario Vušković|hr|HSV
Ronny Teuber|de|||||BVB
Juan González|uy|ATM
Juan Maldonado Jaimez Júnior|br|ARS|Juan Maldonado Jaimez
Billy Koumetio|fr|LIV
Daniel Fernández Artola|es|BAR
Željko Sopić|hr|BMG
Ben Collett|gb-eng|MUN
Josef Weiß|de|FCB|Sepp Weiß|CL
Heiko Vogel|de||||BMG,FCB
Enrico Alfonso|it|INT
Hans Klinkhammer|de|BMG
Daniel Stendel|de|HSV
Karl-Heinz Thielen|de|||DFB
Brian Talbot|gb-eng|ARS
Bernd Martin|de|FCB,VFB||DFB
Jonas Meffert|de|HSV,LEV
George Patterson|gb-eng||||LIV
Jean-Michel Cavalli|fr|ASM
Sylvain Monsoreau|fr|ASM
Alec Lindsay|gb-eng|LIV
Josef Pöttinger|de|FCB|||FCB,VFB
Bernd Nehrig|de|VFB
Gerry Francis|gb-eng||||TOT
Mike Duxbury|gb-eng|MUN
Timo Rost|de|RBL,VFB
Iván Carril Regueiro|es|BAR|Iván Carril
Eusebio Bejarano|es|ATM
Mark Strudal||BVB||DFB
Cristian Raúl Ledesma|ar|HSV
Matteo Gianello|it|NAP
Jimmy Davis|gb-eng|MUN
Jonathan Bachini|it|JUV
Davide Baiocco|it|JUV
Bandiougou Fadiga|fr|PSG
Kaide Gordon|gb-eng|LIV
Arnau Comas|es|BAR
Massimo Piloni|it|JUV
Filippo Maniero|it|ACM
Soufian Benyamina|de|VFB
Solomon Bonnah|nl|RBL||DFB
Mario Sampirisi|it|ACM
Jesús Herrera Alonso|es|RMA
Fabrizio Di Mauro|it|ROM
Víctor Barberà|es|BAR
Alberto Marchetti|it|JUV
Daniel Frahn|de|RBL
Oumar Dieng|fr|PSG
Pedro Valentín Mora|es|BAR
David Webb|gb-eng|CHE|||CHE
Lukas Ullrich|de|BMG
Carles Martínez|es||Carles Martínez Novell||LEV
Nicky Ajose|gb-eng|MUN
Mahamadou Susoho|es,gb-eng|MCI
Dominik Stroh-Engel|de|SGE
Stefan Kutschke|de|RBL,WOB
Renato Marin|it|PSG,ROM
Antonio Bocchetti|it|NAP
Frank Verlaat|nl|SVW,VFB||DFB
Frédéric Nimani|fr|ASM
Gledson|br|VFB
JJ Gabriel|gb-eng|MUN
Riccardo Bonetto|it|JUV
Calum McFarlane|gb-eng|CHE|||CHE
Alfonso De Lucia|it|NAP
José Luis Sánchez Capdevila|es||José Luis Capdevil|||RMA
José Ignacio Zahinos|es|ATM|José Ignacio Zahínos
Gerard Autet|es|BAR
Pasquale Rocco|it|INT
Frank Schäffer|de|BMG
Roberto Bordin|it|NAP
Marvin Wanitzek|de|VFB
Pasquale Bruno|it|JUV
Roberto Sosa|ar|NAP
Giacomo Tedesco|it|NAP
Gianfranco Matteoli|it|INT
Pietro Carmignani|it|JUV,NAP
Kingsley Boateng|it|ACM
Federico Palacios|de,es|RBL||||WOB
Hallam Hope|gb-eng|MCI
Heinz Steinmann|de|SVW||DFB
Sergio Aguza|es|RMA
Marc-Aurèle Caillard|fr|ASM
Juan Eduardo Lescano|ar|RMA
Robert Costa|es|||||BAR
Xavier Gravelaine|fr|ASM,PSG
Kevin Méndez|uy|ROM
João Alves|pt|PSG|João Resende Alves
Dominique Casagrande|fr|PSG
Stephen Sama|de|LIV,VFB||||BVB
Pol García|es|BAR,JUV
Juan Lozano|be|RMA
Colin Irwin|gb-eng|LIV
Ralf Sievers|de|SGE||DFB
Samuel Firmino de Jesus|br|SVW
Jack Dunn|gb-eng|LIV
Franco Cordova|it|INT,ROM
Sanchez Watt|gb-eng|ARS
Mickey Thomas||CHE,MUN
Mandela Egbo|gb-eng|BMG
José Alberto Percudani|ar||José Percudani|||ATM
Mark Gower|gb-eng|TOT
Amara Simba|fr|ASM,PSG
Mamadou Doucouré|fr|BMG,PSG
David Córcoles|es|BAR
Jean Carlos Silva Rocha|br|RMA
Viktor Maier|de|||||HSV,WOB
Jordi Vinyals|es|BAR
Peter Hyballa|de|LEV|||LEV
Peter Kupferschmidt|de|FCB||DFB
Jean-Noël Huck|fr|PSG
Liam Grimshaw|gb-eng|MUN
Luca Zander|de|SVW|Luca-Milan Zander
Ramón Ros|es|BAR
Ralf Kellermann|de||||WOB
Piet Romeijn|nl|||CL
Stéphane Dumont|fr|ASM
Jordi Pablo Ripollés|es|ATM
Emmanuel Iyoha|de|LEV
Lee Bradbury|gb-eng|MCI
Roberto Stellone|it|NAP
Marco Zanchi|it|JUV
Vágner Rogério Nunes|br|ROM
James Debbah||ASM,PSG
David Faupala|fr|MCI
Oskar Zawada|pl|WOB
William Prunier|fr|MUN,NAP
César Belli|br|PSG
Ricardo Noir|ar|BAR
Luis Tevenet|es|ATM
Thomas Schneider|de|VFB||DFB|VFB
Toni Leistner|de|HSV
Paolo Hernán Dellafiore|it|INT
Franck Gava|fr|ASM,PSG
Roberto Vieri|it|JUV,ROM
Edgar Pacheco|pt|RMA
Grégory Paisley|fr|PSG
Philip Ifil|gb-eng|TOT
Ralf Loose|de|BVB
Juan Epitié|es|RMA
Txomin Nagore|es|ATM
Lionel Potillon|fr|PSG
Finn Porath|de|HSV,S04
Senna Miangue|be|INT|Senna Miangué
Grégory Arnolin|fr|PSG
Mike Pollitt|gb-eng|MUN
Roland Mitoraj|fr|PSG
Amato Ciciretti|it|NAP,ROM
Cohen Bramall|gb-eng|ARS
Maurice Banach|de|BVB
Alfons Groenendijk|nl|MCI
Marc Bola|gb-eng|ARS
Bruno Rodriguez|fr|ASM,PSG
Carl Baker|gb-eng|LIV
Claude Quittet|fr|ASM
Manfred Schwabl|de|FCB
Lluís Pujol|es|BAR
Roger Van Gool|be|||DFB
Willi Lippens|nl,de|BVB
Frank Rohde|de|HSV
Dietrich Weise|de|SGE|||SGE
Peter Kunter|de|SGE||DFB
Horst Wohlers|de|BMG|||BMG
Jean-Marc Pilorget|fr|PSG
Alexander Bade|de|BVB,HSV
Dirk Heyne|de|BMG
Bernd Dörfel|de|HSV
Stefan Böger|de|HSV|||HSV
Waldemar Ksienzyk|de|S04
Sven Neuhaus|de|HSV,RBL
Christopher Buchtmann|de|||||BVB,LIV
Anthony Grant|gb-eng|CHE
Antonio Gómez Pérez|es|RMA
José Juan Figueras|es|LIV|José Juan Figueiras
Juanmi García|es|RMA
David Gaskell|gb-eng|MUN
Christian Dorda|de,pl|BMG
Neil Banfield|gb-eng||||ARS
Víctor Trossero|ar|ASM
Alf Arrowsmith|gb-eng|LIV
Antonio García Navajas|es|RMA
Antonio Sabato|it|INT
Francisco David Sousa Franquelo|es||David Sousa|||RMA
Michael Clegg|gb-eng|MUN
Bob Bolder|gb-eng|LIV
Jacques Novi|fr|PSG|Jacky Novi
Cesare Poli|it|INT
Claudemir Vítor Marques|br|RMA|Claudemir Vítor
Juan Aguilera Núñez|es|RMA
Ferruccio Mazzola|it|INT
Giorgio Frezzolini|it|ACM,INT
Giorgio Venturin|it|ATM,NAP
Albert Dalmau|es|BAR
Heraldo Bezerra|br|ATM
Ignacio Salcedo|es|ATM
Philipp Förster|de|VFB
Ángel Jesús Mejías Rodríguez|es|ATM
Fernando Usero|es|ATM
Gaspar Gálvez Burgos|es|ATM
Mario Giubertoni|it|INT
Salvatore Esposito|it|NAP
Sergio Santarini|it|INT,ROM
Ugo Tomeazzi|it|INT,NAP
Vincenzo Guerini|it||||NAP
Ben Sheaf|gb-eng|ARS
Matteo Bruscagin|it|ACM
Luca Clemenza|it|||||JUV
Derek Acorah|gb-eng|LIV
Miguel Ángel Cordero Sánchez|es|RMA|Miguel Ángel Cordero
Jean Carlos Dondé|br|HSV
Lennard Sowah|de|||||ARS,HSV
Aykut Özer|de,tr|SGE
Axel Roos|de|||DFB
Yusuf-Muri Adewunmi|de||Yusuf Adewunmi|||HSV
Herbert Burdenski|de|S04,SVW|||BVB,SVW
William Bianda|fr|ROM
Frank Pagelsdorf|de|BVB|||HSV
Vicente Sasot|es||Vicenç Sasot||BAR
Olaf Bodden|de|BMG
Amir Shapourzadeh|de|||||HSV
Arno Steffenhagen|de|HSV
Pasi Rautiainen||FCB,SVW
Alberto Perea|es|ATM,BAR
Marijan Ćavar||SGE||DFB
Theo Bücker|de|BVB,S04
Michael Oenning|de||||HSV
Antonio González Álvarez|es|ATM
Armando Sosa Peña|es|RMA|Mandi
Xian Emmers|be|INT
Narcís Martí Filosia|es|BAR
Luis Mario Cabrera|ar|ATM|Mario Cabrera
Juan Francisco Rodríguez Herrera|es|ATM
Kyle Scott|gb-eng|CHE
Niklas Andersen|de|SVW||||HSV,S04,SGE
René Klingbeil|de|HSV||||BMG
Fabian Müller|de|||||FCB
Chris Kiwomya|gb-eng|ARS
Abdoulkader Thiam|fr|ASM
Fausto Pari|it|INT,NAP
Nathan Bishop|gb-eng|MUN
André Fomitschow|de|WOB
André Lenz|de|WOB
Dave Bacuzzi|gb-eng|ARS,MCI
Gus Caesar|gb-eng|ARS
James Harper|gb-eng|ARS
Ken McNaught||MCI||CL
Christoph Dabrowski|de|SVW||DFB
Marc-André Kruska|de|BVB||||SVW
Tim Walter|de|HSV,VFB|||FCB,HSV,VFB
Evans Kondogbia|fr|INT
Aleš Chvalovský||||||LIV,VFB
Stephan Loboué|de|||||WOB
Francis Piasecki|fr|PSG
Daniel Fuzato|br|ROM
Marcel Titsch-Rivero|de|SGE
Mounir Chaftar|de|SGE
Alexander Bugera|de|FCB
Simone Muratore|it|JUV
Ante Čović|hr|VFB
Jean-Manuel Mbom|de|SVW
Sam Schreck|de|LEV||||HSV
Clemente Villaverde Huelga|es|ATM
Ilombe Mboyo|be|RMA
Geraldão|br|PSG
Luan Cândido|br|RBL
Matías Alustiza|ar|RMA
Jacopo Dezi|it|NAP
Jose Pedrosa Galan|es||José Pedrosa Galán|||ATM
Alessandro Vogliacco|it|JUV
Diethelm Ferner|de|SVW|||S04
Sébastien Grax|fr|ASM
Marco Olivieri|it|JUV
Claudio Bellucci|it|NAP
Isidro Díaz González|es|RMA
Luke Bolton|gb-eng|MCI
Ricardo Ferrero|ar|BAR
José Luis López Peinado|es|RMA
Paolo Gozzi|it|JUV
Jordi Osei-Tutu|gb-eng|||||ARS
David Court|gb-eng|ARS
Filipe Oliveira|pt|CHE
Dominik Schmidt|de|SGE,SVW
Manuel Lanzarote Bruno|es|BAR
Marco Ezio Fossati|it|ACM
Mick Harford|gb-eng|CHE
Miguel Ángel Ruiz García|es|ATM
Markus Berger||||||SGE,VFB
Arnold Schütz|de|SVW||DFB
Dirk Heinen|de|LEV,SGE,VFB
Oliver Kragl|de|WOB
Mathieu Béda|fr|BMG
Karlheinz Pflipsen|de|BMG||DFB
Jimmy Greenhoff|gb-eng|MUN
Ibrahim Maaroufi|be|INT
Jon Sammels|gb-eng|ARS
Jesús Méndez|ar|BAR
Kurt Niedermayer|de|FCB,VFB||DFB
Peter Neururer|de||||S04
Douglas Ricardo Packer|br|JUV|Douglas Packer
David Sánchez Rodríguez|es|BAR
Rubén Oswaldo Díaz|ar|ATM|Rubén Díaz
Cyrille Pouget|fr|PSG
Christian Timm|de|BVB
Albert Sing|de||||VFB
Danny Schwarz|de|VFB||DFB|FCB|FCB
Hendrik Herzog|de|S04,VFB
Bobby Gould|gb-eng|ARS|||CHE
Ludwig Hofmann|de|FCB|||FCB
Peter Meyer|de|BMG
Cedric van der Gun|nl|BVB
Martin Kobylański|de,pl|SVW
Bernard Pardo|fr|PSG
Toni Tapalović|de,hr|S04
Godwin Antwi|es|LIV
Yannik Keitel|de|VFB||DFB
Giuseppe Materazzi|it|JUV
Wolfgang Kraus|de|FCB,SGE||DFB
Michael Tönnies|de|S04
Gerhard Siedl|de|FCB||DFB
Peter Hidien|de|HSV||DFB
Hartwig Bleidick|de|BMG
Alexander Huber|de|SGE||||HSV
Hans Weiner|de|FCB||DFB
Gero Bisanz|de|||EM|LEV
Heinz Simmet|de|||DFB
Christoph Hemlein|de|VFB
Julio Llorente|es|RMA
Jannik Bandowski|de|BVB
Don Welsh|gb-eng||||LIV
José Antonio Grande|es|RMA
Mirko Savini|it|NAP
Enric Vallès|es|BAR
Willie Young||ARS,TOT
Reiner Maurer|de|FCB,VFB||DFB
Ramon Llorens|es|BAR|Ramón Llorens i Pujadas||BAR
Sherjill MacDonald|nl||Sherjill Mac-Donald|||HSV
Burak Kaplan|tr|LEV
Mark Crossley|gb-eng|MUN
Rolando Zárate|ar|RMA
Phil Boyer|gb-eng|MCI
Javi Hernández|es|RMA
Andreas Neuendorf|de|LEV
Giuseppe Reina|de|BVB
Nicolas Plestan|fr|ASM,S04
José Pérez Serer|es|BAR
Thomas Cruise|gb-eng|ARS
Rafael Obrador|es|RMA
Gustavo Franchin Schiavolin|br|S04
Raffaele Ametrano|it|JUV,NAP
Jacob Mellis|gb-eng|CHE||CL
Patrick Kohlmann|de|BVB|||RBL,SVW
Robert Leipertz|de|S04
Karim Zedadka|fr|NAP
Calum Butcher|gb-eng|TOT
Juan Díaz Sánchez|es|BAR
Oliver Gill|gb-eng|MUN
Alessandro Zanoli|it|NAP
Paul Stewart|gb-eng|LIV,MCI,TOT
Stefano Torrisi|it|ATM
Özkan Yildirim|de,tr|SVW|Özkan Yıldırım
Tom Taiwo|gb-eng|CHE
Enea Masiero|it|INT|||INT
Gianluigi Savoldi|it|JUV
Gianluca Festa|it|INT,ROM
Fernando Viola|it|JUV
Giorgio Morini|it|ACM,INT,ROM
Pedro González Martínez|es|ATM
Gordon Hill|gb-eng|MUN
Diego León|es|||||RMA
Alessandro Longoni|it|PSG
Paul Simonis|nl|WOB|||WOB
Axel Tape|fr|LEV,PSG
Elia Legati|it|ACM,ASM
Enrico Fantini|it|JUV
Giuseppe Bigogno|it||||ACM,INT
Jimmy Walker|gb-eng|TOT
Tiago Calvano|br|||||BAR
Sébastien Hamel|fr|ASM
Marcin Mięciel|pl|BMG
Lal Hilditch|gb-eng|MUN|||MUN
Joe Shaw|gb-eng|ARS|||ARS
Valerio Virga|it|ROM
Harry Bradshaw|gb-eng|ARS|||ARS
Felix Lohkemper|de|||||VFB
Silvino Bercellino|it|JUV
John Thorrington||LEV,MUN
Sebastian Stolze|de|WOB
Mauro Bressan|it|ACM
Massimiliano Cappioli|it|ROM
Javier Fernández Abruñedo|es||Bicho|||BAR
Sergio Cidoncha|es|ATM
Miguel Bañuz|es|BAR
Hans-Jürgen Ripp|de|HSV
Peter Abbott|gb-eng|MUN
Horst Steffen|de|BMG|||SVW
Tim Smolders|be||||S04
Devante Cole|gb-eng|MCI
Víctor Curto|es|BAR
Jonathan Carril Regueiro|es||Jonathan Carril|||ATM,BAR
José Antonio Solano|es||José Antonio Solano Moreno|||BAR
José Ramón de la Fuente|es|||||BAR
Alun Evans|gb-eng|LIV
Grant Ward|gb-eng|TOT
Kahê|br|BMG
Khaled Narey|de|BVB,HSV||||LEV
Andree Wiedener|de|SGE,SVW||DFB
Roberto Tancredi|it|JUV
Tafari Moore|gb-eng|ARS
Orkan Çınar|tr|WOB
Rafael Páez|es|LIV
Ashley Ward|gb-eng|MCI
Manlio Scopigno|it|NAP|||ROM
Daniel Kenedy|pt|PSG
Lee Martin|gb-eng|MUN
Leonardo Morosini|it|INT
Luis Ruiz Sayago|es|ATM
Johnnie Jackson|gb-eng|TOT
Ismail H'Maidat|nl|ROM
Mohamed Gouaida|fr|HSV
Philipp Laux|de|BVB
Pedro Astray López|es||Pedro Astray|||ATM,RMA
Manuel Torres|es||Manuel Torres Jiménez|||S04
Marco Ramos|pt|ASM
Pollo|es|ATM
Matteo Ricci|it|ROM
Rico Strieder|de|FCB
Juan Ramón Fernández|ar|BVB
David Pirri|es|BAR
Andrea Mei|it|INT
Mirosław Okoński|pl|HSV||DFB
Oliver Hüsing|de|SVW
Josep Moratalla|es|BAR
José Omar Perdomo Machado|es|ATM
Roberto Crivello|it|||||JUV
Prince Owusu|de|||||VFB
Peter Houseman|gb-eng|CHE
Arturo Calabresi|it|ROM
Tomasz Bobel|pl|LEV
Brandon Ormonde-Ottewill|gb-eng|ARS
Francesco Vicari|it|ROM
Federico Azcárate|ar|ATM
Rudolf Nafziger|de|FCB||DFB
Juan Manuel Barrero Barrero|es|ATM
Óscar Álvarez Sanjuán|es|BAR
Joel Soñora|ar|||||VFB
Alberto Fontana|it|INT,NAP
Fabio Moro|it|ACM
Giuseppe Scurto|it|ROM
Michele Paramatti|it|JUV
Davide Succi|it|ACM
David Grondin|fr|ARS
Idrissa Touré|de|RBL||||JUV,S04,SVW
Juanma|es|ATM
Stefan Leitl|de|FCB
Stefano Cincotta|de|SGE|Stefano Cincotta Giordano
Sean Goss|de|MUN
Holger Willmer|de|FCB||DFB
Agyemang Diawusie|de|RBL
Jordi Condom Aulí|es|BAR
Willy Grondin|fr|PSG
Derek Decamps|fr|ACM
Dimas Delgado Morgado|es|BAR
Zé António|pt|BMG
Junior Mendes|gb-eng|CHE
Bruno Mazzia|it|JUV
Germán Pacheco|ar|ACM,ATM,SVW
Carlos Sánchez García|es|RMA
Ali Gökdemir|de|VFB
Stefano Rossini|it|INT
Iván Hernández|es|ATM
Leonel Pilipauskas|uy|ATM
Fabrice Moreau|fr|PSG
John Sutton|gb-eng|TOT
Antonio Longás|es|BAR
Gianluca Signorini|it|ROM
Shayon Harrison|gb-eng|TOT
Rudy Haddad|fr|PSG
Léo Schwechlen|fr|||||ASM
Francisco Feuillassier|ar|RMA
Frank Schaefer|de||||LEV
Alan Miller|gb-eng|ARS
Albert Vanucci|fr|ASM
Alberto Vitoria|es|RMA
Alex Dias de Almeida|br|PSG|Alex Dias
Angelo Hugues|fr|ASM
Demetrius Ferreira|br|NAP
Éric Pécout|fr|ASM,PSG
Belchior|pt|ROM
Yoan Severin|fr|JUV
Giuseppe Colucci|it|ROM
Jeff Blockley|gb-eng|ARS
Martín Domínguez|es|BAR
Francisco García Hernández|es|RMA
Óscar Sánchez Fuentes|es|||||ATM
Riccardo Marchizza|it|ROM
Matty Willock|gb-eng|MUN
Daniel Horlaville|fr|PSG
Radosław Gilewicz|pl|VFB||DFB
Grégory Béranger|fr|BAR
Fabijan Komljenović|hr|S04
Fabrice Poullain|fr|ASM,PSG
Santiago Aragón|es|RMA
Georges Casolari|fr|ASM
Edgar Schmitt|de|SGE
Norbert Nachtweih|de|FCB,SGE||DFB
Dieter Schatzschneider|de|HSV,S04
Matthias Maucksch|de|WOB
Jürgen Pahl|de|SGE||DFB
Nizamettin Çalışkan|de,tr|BVB
Helmut Winklhofer|de|FCB,LEV||DFB
Siegfried Reich|de|BMG,BVB,WOB
Stefan Buck|de||||RBL,SGE|FCB
Ludwig Müller|de|BMG
Jérôme Gnako|fr|ASM
Keith Weller|gb-eng|CHE,TOT
Erdal Kılıçaslan|de|||||FCB
Uli Bayerschmidt|de|FCB
Daniele Fortunato|it|JUV
Arturo Di Napoli|it|INT,NAP
Walter Iglesias|ar|ATM
Rob Maas|nl||||LEV
Raymond Victoria|nl|FCB
Said Ahmed Said|it|INT
Dino Fava|it|NAP
Óscar Díaz González|es|RMA
Agustín Abadía|es|ATM
Alfredo Santaelena|es|ATM
Jordy Brouwer|nl|LIV
Patrick Valéry|fr|ASM
Phil Chisnall|gb-eng|LIV,MUN
Philippe Redon|fr|PSG
Gavin Peacock|gb-eng|CHE
Pierluigi Frattali|it|ROM
Pierre Dréossi|fr|PSG
Luca Mezzano|it|INT
Nick Culkin|gb-eng|MUN
Giampiero Maini|it|ACM,ROM
Ron Suart|gb-eng||||CHE
Ted MacDougall||LIV,MUN
Tommy Rowe|gb-eng|MUN
Tristan Dingomé|fr|ASM
Ezio Vendrame|it|NAP
Andy Myers|gb-eng|CHE
Antonio Manicone|it|INT
Claiton Machado dos Santos|br|ACM
Claudio Merlo|it|INT
Domingo Benegas|es|ATM
John Curtis|gb-eng|MUN
Gerry Ehrmann|de|||DFB
Dani Morer|es|BAR
Francisco Pineda|es|RMA
Gianni Di Marzio|it||||NAP
Giulio Nuciari|it|ACM
Giuseppe Pillon|it|JUV
Gabriel Moya|es|ATM
Howard Gayle|gb-eng|LIV||CL
Niccolò Zanellato|it|ACM
Jorge Luis Gabrich|ar|BAR|Jorge Gabrich
José María García Lafuente|es|BAR|José María García Lasfuentes
Michele Ferri|it|ACM
Luciano Marangon|it|INT,JUV,NAP,ROM
Luigi Danova|it|JUV
Mario Ielpo|it|ACM
Massimo Rastelli|it|NAP
Elio Rinero|it|JUV
Niccolò Galli|it|ARS
Roberto Mozzini|it|INT
Santiago Villafañe|ar|RMA
Ahmet Cebe|de,tr|||||S04
Willie Anderson|gb-eng|MUN
Marcus McGuane|gb-eng|ARS
George Moncur|gb-eng|TOT
José Moré Bonet|es|BAR
Julian Dudda|de|SGE||||SVW
Harry Koch|de|||DFB
Frank Neubarth|de|SVW||DFB|S04
Richard Golz|de|HSV|||HSV
Carl-Heinz Rühl|de|||DFB|BVB
Hans-Peter Lehnhoff|de|LEV
Sven Kmetsch|de|HSV,S04|||S04
Rainer Rauffmann|de|SGE
Alois Reinhardt|de|FCB,LEV||DFB
Thomas Wolter|de|SVW||DFB|SVW
Jürgen Milewski|de|HSV||CL
Sascha Kirschstein|de|HSV
Erdal Keser|tr|BVB
Aleksandar Stevanović|de|SVW||||S04
Herbert Waas|de|HSV,LEV
Batuhan Altıntaş|tr|HSV
Ángel Martín González|es|RMA
Óscar Alcides Mena|ar|ATM
Enrique Martín Sánchez|es|BAR
Jordi Xumetra|es|BAR
Fabián Caballero|ar,es|ARS
Eric Obinna Chukwunyelu|fr|ARS
Nicolás Ibáñez|ar|ATM
Gary Mills|gb-eng|||CL
Giangiacomo Magnani|it|JUV
Kevin Kraus|de|SGE
Christian Hochstätter|de|BMG||DFB
César Ortiz|es|ATM
Franck Evina|de|FCB
Dean Austin|gb-eng|TOT
Yves Eigenrauch|de|S04||DFB
Philipp Heerwagen|de|FCB
Eddy Gnahoré|fr|NAP
Darius Kampa|de|BMG
Mike Hooper|gb-eng|LIV
Uwe Gospodarek|de|BMG,FCB
Víctor Torres Mestre|es|RMA
Francisco Bonet Serrano|es|RMA
Tommy Baldwin|gb-eng|ARS,CHE,MUN
Fábio Paím|pt|CHE
Torsten Oehrl|de|SVW||||FCB
Fabio Morena|de|||||HSV,VFB
David Hodgson|gb-eng|LIV||CL
Reinhard Stumpf|de|||DFB
Oliver Bias|de|RBL
Jacob Maddox|gb-eng|CHE
Kilian Ludewig|de|S04||||RBL
Anselmo Robbiati|it|INT,NAP
Pierre De Wit|de|LEV|Pierre de Wit
Bastian Schulz|de|RBL||||WOB
Timo Perthel|de|SVW
Alberto Noguera|es|ATM
José Antonio Barrios|es|RMA
Pepito Ramos|es|BAR|José Antonio Ramos Huete
Antonino Asta|it|NAP
Miguel Bastón|es|ATM
Fabrice Fiorèse|fr|PSG
Mamoudou Karamoko|fr|WOB
Jamie Pollock|gb-eng|MCI
Ángel Pérez García|es|RMA
Derry John Murkin|gb-eng|S04|Derry Murkin
Leroy Abanda Mfomo|fr|ACM
Alexandre Licata|fr|ASM
John Beresford|gb-eng|MCI
John Burridge|gb-eng|MCI
Damir Burić|hr|BMG
Dani Tortolero|es|BAR
Berkant Göktan|tr|BMG,FCB
Héctor Verdés|es|BAR
Loïck Landre|fr|PSG
Sławomir Wojciechowski|pl|FCB||CL,DFB
Gerhard Poschner|de|BVB,VFB||DFB
Rüdiger Kauf|de|VFB
Daniel Sikorski|pl|||||FCB
Lee Barnard|gb-eng|TOT
Selim Teber|de|SGE
Harry Decheiver|nl|BVB
Sergio Zárate|ar|HSV
Manuel Fischer|de|VFB||||FCB
Sascha Rösler|de|BMG
Sebastián Cejas|ar|ROM
Paul Beesley|gb-eng|MCI
Philipp Klement|de|VFB
Nico-Jan Hoogma|nl|HSV
Graham Roberts|gb-eng|CHE,TOT
Tommy Langley|gb-eng|CHE
Francisco Copado|de,es|HSV,SGE
David Pisot|de|VFB
Boriša Đorđević||HSV||CL
Luca Castiglia|it|JUV
Silvio Meißner|de|VFB
Reece Brown|gb-eng|MUN
Diego Rosa|br|MCI
D'Mani Mellor|gb-eng|MUN
Tony Young|gb-eng|MUN
Luis Longstaff|gb-eng|LIV
Wyn Davies||MCI,MUN
Richie Wellens|gb-eng|MUN
Herbert Heidenreich|de|BMG
Noé Acosta|es|RMA
Sebastian Hertner|de|||||S04,VFB
Marvin Pourie|de|S04|Marvin Pourié|||BVB,LIV
Lajos Kovács|||||ROM,VFB
Massimo Agostini|it|ACM,NAP,ROM
Klaus Ackermann|de|BMG,BVB
Max Eberl|de|BMG,FCB
Peter Hermann|de|HSV,LEV|||BVB,FCB,HSV,LEV,S04
Manfred Müller|de|FCB||DFB
Erich Maas|de|FCB
Alfred Heiß|de|||DFB
Günter Kutowski|de|BVB||DFB
Helmut Schneider|de|FCB|||BVB,FCB
Herbert Laumen|de|BMG,SVW
Wolfgang Kneib|de|BMG
Erich Berko|de|||||VFB
Sven Mende|de|HSV||||S04,VFB
Michael Mutzel|de|SGE,VFB||||WOB
Martín Rivas|uy|INT
Gianluigi Roveta|it|JUV
Bruno Carotti|fr|PSG
Christian Groß|de|HSV,SVW|||SVW
Felice Piccolo|it|JUV
Rolf Geiger|de|VFB||DFB
Alexander Klitzpera|de|||||FCB,WOB
Nicolò Napoli|it|JUV
Alessandro Renica|it|NAP
Ken Reichel|de|||||HSV
Mathyas Randriamamy|fr|PSG
Ryan Garry|gb-eng|ARS
Miguel Azeez|gb-eng|ARS
Ogechika Heil|de|HSV
Martin Wasinski|be|S04
Heiner Backhaus|de|||||BMG,S04,SVW
Jess Vanstrattan|nl|JUV
Domenico Penzo|it|JUV,NAP,ROM
Jude Soonsup-Bell|gb-eng|CHE
Richard Vanigli|it|ACM
Michael Schulze|de|WOB
Yeray Hernández|es|RMA
James Shea|gb-eng|ARS
Pierluigi Orlandini|it|ACM,INT
Olivier Renard|be|NAP
Lion Semić|de|BVB
Ashley Phillips|gb-eng|TOT
Michael Ortega||LEV|Michael Javier Ortega|||BAR
Gustavo Bartelt|ar|ROM
Cyril Rool|fr|ASM
Johannes Wurtz|de|SVW
Igor Łasicki|pl|NAP
David Pleat|gb-eng||||TOT
Rodney Marsh|gb-eng|MCI
Eduardo Belza|uy|ATM
Trevor Storton|gb-eng|LIV
Lothar Buchmann|de||||SGE,VFB
Yusuf Kabadayı|de,tr|S04||||FCB
Dieter Koulmann|de|FCB||DFB
Ayman Aourir|de|LEV||DFB
Merlin Polzin|de||||HSV
Charlie Sheringham|gb-eng|TOT
Pere Romeu|es||||BAR
Laurent Huard|fr||||PSG
Edgar Schneider|de|FCB||DFB
Jens Wemmer|de|||||SVW,WOB
Lorenzo Torriani|it|ACM
Antonio Arena|it|ROM
Genesis Antwi|gb-eng|CHE
Simone Farina|it|ROM
Francesco Di Mariano|it|ROM
Erminio Rullo|it|NAP||||INT
Stiven Rivić|hr|S04
Micky Droy|gb-eng|CHE
Joris Van Hout|be|BMG
Jon Otsemobor|gb-eng|LIV
Silvano Benedetti|it|ROM
Erminio Favalli|it|INT,JUV
Stefano Bettarini|it|INT
Félix Lacuesta|fr|ASM
Jamie Clapham|gb-eng|TOT
Kenneth Kronholm|de|||||WOB
Mauro Bonomi|it|NAP
Sofyane Cherfa|fr|||||ASM
Nicola Caccia|it|NAP
Gerd Zimmermann|de|BMG||DFB
Andrea Campagnolo|it|ROM
Stefano Carobbi|it|ACM
Shaquile Coulthirst|gb-eng|TOT|Shaq Coulthirst
Markus Anfang|de|S04|||SVW|LEV
Xabier Eskurza|es|BAR
Vinny Samways|gb-eng|TOT
Domenico Caso|it|INT,NAP
Ernie Ackerley|gb-eng|MUN
Giovanni Cervone|it|ROM
Vincenzo Chiarenza|it|JUV
Jack Barmby|gb-eng|MUN
Reice Charles-Cook|gb-eng|ARS
Nicola Mora|it|NAP
Francisco Javier Bermejo|es|ATM
Martin Stoll|de|VFB
Ian Storey-Moore|gb-eng|MUN
John Best|gb-eng|LIV
Paul Warhurst|gb-eng|MCI
Gabriele Moncini|it|JUV
Juan José Jiménez Collar|es|RMA
Benedikt Pliquett|de|||||HSV
César Gómez|es|ROM||||RMA
Maximiliano Estévez|ar|RMA
Kristijan Đorđević||S04,VFB
Paul Harrison|gb-eng|LIV
Alan Navarro|gb-eng|LIV
Tomislav Stipić|de||||SGE
Malcolm Cacutalua|de|LEV
John Cofie|de,gb-eng|MUN
Ashton Götz|de|HSV
Tom Mickel|de|HSV
Nico Hidalgo|es|JUV
Mirko Pigliacelli|it|ROM
Jack Harper|es|RMA
Sergio Juste|es|BAR
Zoran Ban|hr|JUV
Mike Newell|gb-eng|LIV
Jimmy Juan|fr|ASM
Sergiu Radu||VFB,WOB
Rúben Lameiras|pt|TOT
Davide Di Molfetta|it|ACM
Patricio Toranzo|ar|BAR
Daniyel Cimen|de|SGE
Sebastian Hofmann|de|||||VFB
Filipe Morais|pt|CHE
Pascal Testroet|de|SVW||||S04
Patrick Platins|de|WOB
Manel Expósito|es|||||ATM,BAR
Didier Christophe|fr|ASM
Julian von Haacke|de|SVW
Dennis Tueart|gb-eng|MCI
Louis Floch|fr|ASM,PSG
Connor Ogilvie|gb-eng|TOT
Edoardo Soleri|it|ROM
Konrad Fünfstück|de||||SVW
Julen Arellano|es|BAR
Francesco Scardina|it|JUV
Marlon Frey|de|LEV
Grégory Lacombe|fr|ASM
Patrick Drewes|de|BVB,WOB||DFB
Antonio Acosta Rivera|es|ATM
Anto Grgić|hr|VFB|Anto Grgic
Kurt Sommerlatt|de|FCB||DFB
Filipe Gomes|br|ROM
Antonio Paganin|it|INT
Joachim Fernandez|fr|ACM
Miguel Palencia|es|RMA
David Bermudo|es|BAR
Toni Moral|es|BAR,RMA
Youness Bengelloun|fr|PSG
Oronzo Pugliese|it||||ROM
Manuel Giandonato|it|JUV
Carles Domingo Pladevall|es|BAR
Johann Carrasso|fr|ASM
Cristian Gabriel Chávez|ar|BAR,NAP
Peter Lübeke|de|HSV
Árpád Fazekas||FCB||DFB
Martín Cardetti|ar|PSG
Javan Vidal|gb-eng|MCI
Wolfgang Solz|de|SGE
Francisco Manuel Durán|es|LIV
Gino Fechner|de|||||RBL
Pere Gratacós|es|BAR
Alex Guerci|it|ACM
Nakor Bueno|es|BAR
Jaime Seoane Valenciano|es|RMA
Djibril Sidibé|fr|ASM
Thomas Poppler Isherwood|gb-eng||Thomas Isherwood|||FCB
Grégory Thil|fr|RMA
Ben Williams|gb-eng|MUN
Robert Fleßers|de|BMG
Jérémy Guillemenot|fr,pt|||||BAR
Pedro Delgado|pt|INT
Angelo Pagotto|it|ACM,NAP
Adriano Novellini|it|JUV
Arnaud Dos Santos|fr|ASM|Arnaud dos Santos
David Cubillo|es|ATM
Antonio Orejuela|es|ATM
Giuseppe Taglialatela|it|NAP
Bernard Guignedoux|fr|ASM,PSG
Iván Benítez|es|BAR
Moha Moukhliss|es|RMA
Jonas Arweiler|de|||||BVB
Farid Benstiti|fr||||PSG
Francesco Statuto|it|ROM
Dren Feka|de|HSV
Marco Ferreira|pt|ATM
Dieter Bast|de|LEV
Reinhold Fanz|de|||DFB|SGE,VFB
Arie van Lent|de,nl|BMG,SGE,SVW||DFB|BMG
Jean-Claude Bras|fr|PSG
Jean-François Beltramini|fr|PSG
Jean-Louis Garcia|fr|ASM
Salvatore Gambino|de|BVB
Jean-Marc Ferratge|fr|ASM
Jean-Pierre Destrumelle|fr|PSG|||PSG
Jean-Pierre Dogliani|fr|ASM,PSG
Uwe Weidemann|de|S04
Cristian Fiél|de|VFB|||RBL
Heinz Ditgens|de|BMG|||BMG
Jonny Otten|de|SVW||DFB
Jérôme Polenz|de|SVW|Jérome Polenz||SGE,WOB
Alexander Voigt|de|BMG
Filip Tapalović|hr|S04|||HSV
Roy Präger|de|HSV,WOB
André Gumprecht|de|LEV
Michael Kraft|de||||SGE,SVW
Volkan Ünlü|tr,de|S04
Marco van Hoogdalem|nl|S04||DFB
Marijo Marić|hr|VFB
Michael Woods|gb-eng|CHE
Anel Džaka|de|LEV
Mark Howard|gb-eng|ARS
Sergio Díaz|es|RMA
Iván Rocha|br|ATM
Omar da Fonseca|ar|ASM,PSG
Max Thompson|gb-eng|LIV
Philippe Tibeuf|fr|ASM
Pierre Mosca|fr|ASM
Andrés Mendieta|es|RMA
Manuel Canabal|es|RMA
Sebastião Pereira do Nascimento|br|VFB|Didi
İlyas Tüfekçi|tr|S04,VFB
Bradley Collins|gb-eng|CHE
Hans Segers|nl|TOT
Raffaele Bianco|it|JUV
Braydon Manu|de|HSV
Roberto Rojas|es|RMA
Fabio Gatti|it|NAP
Massimo Pedrazzini|it|ACM
Adrian Kunz||SVW||DFB
Alan Waddle|gb-eng|LIV||CL
Amador Lorenzo|es|BAR,RMA
Manuel Tena López|es|RMA|Manuel Tena
Antonio Calle|es|||||ATM
Ednilson|pt|ROM
Davide Pinato|it|ACM
Enzo Gambaro|it|ACM,NAP
Fabio Petruzzi|it|ROM
Bernd Gersdorff|de|FCB
Francesco Mancini|it|NAP
Franco Varrella|it|JUV
Xavier Roca Mateo|es|BAR
Javi Poves|es|ATM
Michael Ngoo|gb-eng|LIV
Karim Kerkar|fr|MCI
Luis Costa Juan|es|RMA
Juan Quero|es|RMA
Manu Sánchez|es|RMA
Luciano Zecchini|it|ACM
Marco Landucci|it|INT
Fabrizio Ferron|it|ACM,INT
Raffaele Pucino|it|NAP
Óscar Arpón|es|BAR
Russell Beardsmore|gb-eng|MUN
Salvatore Matrecano|it|NAP
Sergio Pellizzaro|it|INT,ROM
Vito D'Amato|it|INT,ROM
Torben Müsel|de|BMG
Simone Andrea Ganz|it|ACM,JUV
Jhon Pírez|uy|CHE
Davide Bariti|it|NAP
Sergio González Testón|es|ATM
Gaëtan Robail|fr|PSG
Fritz Emeran|fr|||||ASM
Florian Heller|de|FCB
David Raven|gb-eng|LIV
Hakan Aslantaş|de,tr|||||VFB
Timothy Eyoma|gb-eng|TOT|TJ Eyoma
Pascal Borel|de|RBL,SVW
Harald Spörl|de|HSV
Stephan Paßlack|de|BMG,SGE
Sebastian Ernst|de|S04
Thomas Kroth|de|BVB,HSV,SGE||DFB
Bernd Korzynietz|de|BMG,WOB
Markus Heppke|de|S04
Arthur Rowe|gb-eng|TOT|||TOT
Christopher Gäng|de|RBL
Martin Hess|de|SGE||||VFB
Andrés Imperiale|ar|RMA
Andy Barcham|gb-eng|TOT
Anthony Barness|gb-eng|CHE
Juan Sabas|es|ATM
Diego Díaz Garrido|es|ATM
Manuel Alfaro|es|ATM
Andrea Luci|it|JUV
Christian Titz|de||||HSV
Chris Day|gb-eng|TOT
Conor Thomas|gb-eng|LIV
Raffaele Di Fusco|it|NAP
Danny Granville|gb-eng|CHE,MCI
Darren Caskey|gb-eng|TOT
Paolo Tornaghi|it|INT
Doug Livermore|gb-eng|LIV|||TOT
Pierre Vermeulen|nl|PSG
Ralf Weber|de|SGE
Emilio Guerra|es|ATM,BAR
Philipp Bönig|de|||||FCB
Garry Brooke|gb-eng|TOT
Gary Roberts|gb-eng|LIV
Glyn Pardoe|gb-eng|MCI
Juan Carlos Rojo|es|BAR
Erik Majetschak|de|RBL
Grant Hall|gb-eng|TOT
Alessandro Riedle|de||||BMG|LIV,VFB
Sebastián Herrera Zamora|es|BAR
Dimo Wache|de|BMG||||LEV
Ansgar Brinkmann|de|SGE
Fritz Pott|de|||DFB
Wolfgang Hesl|de|HSV
Aaron Opoku|de|HSV
Keanan Bennetts|gb-eng|BMG||||TOT
Horst Heese|de|HSV,SGE|||SGE
Michaël Goossens|be|S04
Irurzun|es|RMA
Pablo Gil|es|RMA
Toni Schumacher|de||Anton Schumacher|DFB
Juan José Enríquez|es|ATM,BAR
Adrian Stanilewicz|de,pl|LEV
Ian Bishop|gb-eng|MCI
Davide Bettella|it|INT
Umaro Embaló|pt|ASM|Úmaro Embaló
Javier del Pino González|es|ATM
Clive Walker|gb-eng|CHE
Philipp Prosenik||ACM||||CHE
Kenny Dyer||ARS,TOT
Javier Velayos|es|||||RMA
José Pacheco Gómez|es|ATM
Juan Planelles|es|RMA
Julián Rubio|es|BAR
José Juan Luque|es|ATM
Justin Eilers|de|SVW||||WOB
Maximilian Haas|de|FCB
Marc Lamti|de|LEV
Peter Perchtold|de|VFB|||VFB
Manu Hervás|es|||||ATM
Maxime Awoudja|de|VFB||||FCB
Stefano Cugurra Teco|br|ROM
Sergio Castel|es|ATM
Jamie Cumming|gb-eng|CHE
Lorenzo González|es|MCI
Matheus Carvalho|br|ASM
Pierre Ducrocq|fr|PSG
Neil Shipperley|gb-eng|CHE
Juan Carlos Menseguez|ar|WOB
Marek Leśniak|pl|LEV
Umut Koçin|de,tr|RBL||||HSV
Ken Shellito|gb-eng|CHE|||CHE
Nigel Spackman|gb-eng|CHE,LIV
Rory Allen|gb-eng|TOT
Ramón Cabrero|ar,es|ATM
Ángel Bernabé|es|ATM
Marco Pischorn|de|VFB
Franco Tongya|it|||||JUV
Mert Yilmaz|tr||Mert Yılmaz|||FCB,RBL
Shwan Jalal|gb-eng|TOT
Attilio Tesser|it|NAP
Cenk Güvenç|de,tr|||||ATM
Terry Anderson|gb-eng|ARS
Uli Maslo|de||||BVB,S04
Marcelo Pletsch|de,br|BMG
Jake Cain|gb-eng|LIV
Benno Möhlmann|de|HSV,SVW|||HSV
Willi Evseev|de|WOB
Daniel Bauer|de||||WOB
Erhan Önal|tr|FCB
Marcelo Pitaluga|br|LIV
Lilian Egloff|de|VFB
Clinton Mola|gb-eng|VFB||||CHE
Andrea Agostinelli|it|NAP
Giancarlo Alessandrelli|it|JUV
Eugen Bopp|de|||||FCB
Karl-Heinz Marotzke|de||||S04
Wilhelm Sturm|de|BVB||DFB
Theodor Redder|de|BVB||DFB
Gustav Wieser|||||S04,SGE
Dietmar Schwager|de||||S04
Markus Karl|de|HSV
Björn Schlicke|de|HSV
Rolf Schafstall|de||||S04
Wolfgang Seel|de|||DFB
Klaus Gerwien|de|WOB
Hermann Eppenhoff|de|S04|||BVB,VFB
Stewart Robson|gb-eng|ARS
Mino|es|RMA
Thorsten Legat|de|S04,SGE,SVW,VFB||DFB
Joe Keenan|gb-eng|CHE
Jesús Rodríguez Tato|es|BAR
Krzysztof Król|pl|||||RMA
Günther Schäfer|de|VFB|||VFB
Egon Coordes|de|SVW,VFB|||HSV,VFB
Andrea Papetti|it|INT
Torben Rhein|de|||||FCB
Nico Frommer|de|BMG,RBL,SGE,VFB
Salvatore Lanna|it|ACM
Peter Krieger|de|VFB||DFB
Manuel Schwenk|de|||||VFB
Enrico Annoni|it|ROM
Erhan Albayrak|de,tr|SVW||||HSV
Bryn Gunn|gb-eng|||CL
Theodor Hoffmann|de|VFB
Hans-Peter Makan|de|VFB
Fernando Orsi|it|ROM
Nils Schmäler|de|VFB
Kurt Pinkall|de|BMG
Lorenzo Tassi|it|INT
Erwin Hadewicz|de|FCB,VFB
Steffen Lang|de|||||VFB
Mark Angel|gb-eng|BAR
José Antonio Ríos Reina|es|RMA
Ray Lewington|gb-eng|CHE
Sidney Raebiger|de|RBL||DFB||SGE
Enrico Maaßen|de||||BVB
Danny Röhl|de||||FCB,RBL
Chris Fairclough|gb-eng|TOT
Chris Whyte|gb-eng|ARS
Christian Brand|de|SVW,WOB|||SVW
Jonatan Giráldez|es||||BAR
Gennaro Scarlato|it|NAP
Vinicio Verza|it|ACM,JUV
Robert Schlienz|de|VFB||DFB
Giuseppe Zaniboni|it|JUV
Alessandro Dal Canto|it|JUV
Claus-Dieter Wollitz|de|LEV,S04,WOB||DFB
Colin Gibson|gb-eng|MUN||CL
Mirko Conte|it|INT,NAP
Miguel Martínez de Corta|es|BAR
Marco De Marchi|it|JUV,ROM
Michael Wimmer|de||||VFB
Justin Diehl|de|VFB||DFB
Daniele Corvia|it|ROM
Jon Macken|gb-eng|MCI,MUN
Pablo Niño|es|RMA
Unai Hernández|es|BAR
David Needham|gb-eng|||CL
David Speedie||CHE,LIV
Francisco Javier Mori Cuesta|es|ATM|Pirri Mori
Jesús Muñoz Calonge|es|ATM
Franz Brungs|de|BMG,BVB||DFB
Dieter Danzberg|de|FCB
Lee Crooks|gb-eng|MCI
Paul Shaw|gb-eng|ARS
Hermann Ohlicher|de|VFB
Olaf Schmäler|de|VFB
Julián Vara|es|ATM
Kaden Braithwaite|gb-eng|MCI
Matteo Serafini|it|ACM
Emmanuel Krontiris|de|BVB
Emre Öztürk|de,tr|||||WOB
Ernst Kalwitzki|de|S04||DFB
Peter van Houdt|be|BMG|Peter Van Houdt
Ferdinando Sforzini|it|NAP
Daniele Berretta|it|ROM
Bruno Limido|it|JUV
Paulo Costa|pt|INT
Robert Gebhardt|de||||SVW
Rafael Wellington|es|RMA
Tomas Oral|de||||RBL
Stefano Vecchi|it|INT
Daniel Bessa|br|INT
Benjamin Bellot|de|RBL
Maximilian Wagener|de|LEV
Heiner Baltes|de|||DFB
Enrique Vicente Hernández|es|ATM
Jesús María Zubiarraín Arguiñano|es|ATM
Mattia Maggio|de,it|HSV||||VFB
Jean-Michel Badiane|fr|PSG
Gustavo Lazzaretti|br|CHE
Rodrigo José Queiroz das Chagas|br|LEV|Rodrigo José Queiroz Chagas/Rodrigo
Renato Cipollini|it|INT
Tyrell Belford|gb-eng|LIV
Sergio Cirio|es|BAR
Antonio Martínez Felipe|es|RMA
Jordi Masó Ribas|es|BAR
Filippo De Col|it|ACM
Francesco Forte|it|INT
Gastón Rodríguez|uy|ARS|Gastón Rodríguez Maeso
Ryan Crowther|gb-eng|LIV
José Pablo García Castany|es|BAR
Vincent Fernandez|fr|PSG
Juan Carlos Gómez Diaz|es|ATM
Ian Hutchinson|gb-eng|CHE
Andy Kellett|gb-eng|MUN
Fran Sánchez|es||Fran Rodríguez|||ATM
Alexander Riemann|de|||||VFB
Enis Bunjaki|de|SGE
Pierre Bourdin|fr|PSG
Paolo Viganò|it|JUV,ROM
Michael Gardawski|de|||||VFB
Mark Flatts|gb-eng|ARS
Lars Müller|de|BVB,RBL
Albert Puigdollers|es|BAR
Jony López|es|BAR
Marcos Ariel de Paula|br|ACM|Marcos de Paula
David Kinsombi|de|HSV,SGE
Enrico Baldini|it|INT
Lucas dos Santos Rocha da Silva|br|LEV|Lucas Dos Santos Rocha Da Silva
Manfred Wagner|de|||DFB
Tiago Casasola|ar|ROM
Rafael Zuviría|ar|BAR
Jaume Sobregrau|es|BAR
Alex Kiwomya|gb-eng|CHE
Ramón Masó|es|BAR
Nicolas Abdat|de|||||WOB
Johnny Gorman||MCI,MUN
Diego De Ascentis|it|ACM
Gian Filippo Felicioli|it|ACM
Canito|es|BAR
Gennaro Tutino|it|NAP
Axel Maraval|fr|ASM
Ferran Ortuño i Blasco|es|RMA|Fernando Ortuño Blasco
Marko Muslin|fr|ASM
Juan José García Granero|es|RMA
Patrick Falk|de|SGE||||LEV
Riccardo Maniero|it|JUV
Kamil Wojtkowski|pl|RBL
Mart Ristl|de|VFB
Phil Boersma|gb-eng|LIV
Antonio Campillo|es|ATM
Phillipp Steinhart|de|FCB
Joe Maguire|gb-eng|LIV
Jonatan Lucca|br|ROM
Fali|es|BAR|Rafael Romero
Roberto Pinto|pt,de|VFB
Luke Hendrie|gb-eng|MUN
James Horsfield|gb-eng|MCI
Francesco Margiotta|it|JUV
Maurice Multhaup|de|S04
Marcel Hilßner|de|SVW
Saër Sène|fr|||||FCB,PSG
Gerard Wiekens|nl|MCI
Rej Volpato|it|JUV
Éric Cubilier|fr|ASM,PSG
Sébastien Carole|fr|ASM
Stefan Schwoch|it|NAP
Jonathan Pérez Olivero|es|RMA
Stefano Fanucci|it|ROM
Thomas Gerstner|de|WOB
Pablo Sicilia|es|ATM
Patrick Colleter|fr|PSG
Angelo Vier|de|SVW
Alassane També|fr,it|PSG
Walter Rodekamp|de|S04
Massimo Paci|it|JUV
Carl Bradshaw|gb-eng|MCI
Alfredo Bifulco|it|NAP
Amara Condé|de|WOB|Amara Conde|||LEV
Moritz Heyer|de|HSV
Herbert Lütkebohmert|de|S04||DFB
Giammario Piscitella|it|ROM
Felice Natalino|it|INT
Juan Moreno Fernández|es|ATM
Juanan Entrena|es|BAR
Giovanni Crociata|it|ACM
Ricardo-Horacio Neumann|ar||Horacio Neumann|DFB
David García Haro|es|BAR
Bernard Gardon|fr|ASM
Joaquín Parra|es|ATM,RMA
Kevin Hitchcock|gb-eng|CHE
José María López de Silva|es|RMA
Bruno Irles|fr|ASM
Francis Llacer|fr|PSG
Gary Coulibaly|fr|ASM
Andreas Sassen|de|HSV
Jürgen Gelsdorf|de|LEV|||BMG,LEV
Jason Crowe|gb-eng|ARS
Timo Röttger|de|RBL||||LEV
Steffen Karl|de|BVB,MCI
Carsten Wolters|de|BVB
Stefan Reisch|de|||DFB
Thomas Hengen|de|BVB,WOB||DFB
Michael Melka|de|BMG||||BVB
Alexander Meyer|de|LEV
Otto Tibulski|de|S04|Otto Tibulsky|DFB
Franz Islacker|de|||DFB
René Rydlewicz|de|LEV
Mario Fillinger|de|HSV
Alexander Laas|de|HSV,RBL,WOB
Macchambes Younga-Mouhani|de|BMG
Dieter Frey|de|FCB,SVW
Laurent Viaud|fr|ASM
Christian Mikolajczak|de|S04
Domingos Alexandre Martins da Costa|pt|WOB|Domingos Alexandre Martins Costa/Alex
Moses Lamidi|de|BMG
Marcel Höttecke|de|BVB
Quido Lanzaat|nl|BMG
Luc Sonor|fr|ASM
Pietro Pipolo|it|ROM
José-Alex Ikeng|de|SVW||||VFB
Bajram Sadrijaj|de|BVB
Liazid Sandjak|fr|PSG
Roger Lutz|de|||DFB
Marco Zamboni|it|JUV,NAP
Sreto Ristić|de|VFB
Tommy Tynan|gb-eng|LIV
Vittorio Tosto|it|NAP
Mladen Pralija|hr|HSV
Pascal Itter|de|S04
Pascal Janin|fr|ASM
Patrick Delamontagne|fr|ASM
Heinz van Haaren|nl|S04||DFB
Les Sealey|gb-eng|MUN
Filippo Boniperti|it|JUV
Tashan Oakley-Boothe|gb-eng|TOT
Dario Passoni|it|NAP||||INT
Stéphane Mahé|fr|PSG
Thierry Tinmar|fr|PSG
Agustín Torassa|ar|RMA
Yves Chauveau|fr|ASM
Éric Guérit|fr|ASM
Akande Ajide||ACM,ROM
Alberto Ginulfi|it|ROM
Amedeo Mangone|it|ACM,ROM
Andrea Orlandini|it|NAP
Andrei Frascarelli|br|ATM
Antonio Rigamonti|it|ACM
Adolf Kunstwadl|de|FCB||DFB
Alexander Laukart|de|HSV
Carlo Osti|it|JUV
Carlo Sartori|it|MUN
Juan Martínez Martínez|es|RMA
Riccardo Allegretti|it|ACM
Corrado Grabbi|it|JUV
Davide Gavazzi|it|ACM
Abel Thermeus|fr|ASM
Edmilson Gonçalves Pimenta|br|PSG
Franco Superchi|it|ROM
Eugenio Bustingorri|es|ATM
Gary Goodchild|gb-eng|ARS
Gary Walsh|gb-eng|MUN
Gianluca Sordo|it|ACM
Giorgio Dellagiovanna|it|INT||CL
Giuseppe De Feudis|it|INT
Giuseppe Massa|it|INT,NAP
Giuseppe Volpecina|it|NAP
José Germano de Sales|br|ACM
Manolo Hierro|es|BAR
Raúl Cámara|es|ATM
Ismael Santiago López|es|BAR
Julio José Iglesias Rouget|es|BAR
Andrea Zanchetta|it|INT
Leandro Guerreiro|br|NAP
Luca Luzardi|it|NAP
Luciano Gaudino|it|ACM
Mario Facco|it|INT
Mark Falco|gb-eng|CHE,TOT
Mark Stein|gb-eng|CHE
Massimo Silva|it|ACM,INT
Maurizio Turone|it|ACM,ROM
Mirko Taccola|it|INT,NAP
Mário Tilico|br|ATM
Nello Santin|it|ACM||CL
Paolo Poggi|it|ROM
Paul Aimson|gb-eng|MCI
Peter McDonnell|gb-eng|LIV
Riccardo Sogliano|it|ACM
Rufo Emiliano Verga|it|ACM
Stefano Salvatori|it|ACM
Steve James|gb-eng|MUN
Fabrizio Caligara|it|JUV
Urano Navarrini|it|ACM
Victor Chou|es|ATM
Andrea De Vito|it|ACM
Charlie Gilmour|gb-eng|ARS
Stefano Gori|it|ACM
Jakub Wierzchowski|pl|SVW
Sebastian Jakubiak|de|HSV
Alex Forsyth||ARS,MUN
Alessandro Zamperini|it|ROM
Vincent Weijl|nl|LIV
Massimo Bonanni|it|ROM
Thomas Ritter|de|||DFB
Claus Reitmaier|de|BMG,WOB
Uwe Möhrle|de|WOB
Abu Ogogo|gb-eng|ARS
Stefan Wächter|de|HSV
Sebastian Schachten|de|BMG||||SVW
Erdal Öztürk|de|||||FCB
Andy Booth|gb-eng|TOT
Alexander Dercho|de|SGE|Alexander Krük/Alexander Wulf|||BMG
Anton Blackwood||ARS,TOT
Antonio Rivas|es|ATM
Semih Aydilek|de|SGE
Florian Lechner|de|||||VFB
Predrag Stevanović|de|SVW||||S04
Christoph Budde|de|BMG
Sandro|es|RMA
José Francisco Mora|es|BAR
Billy Clifford|gb-eng|CHE
Calum Woods|gb-eng|LIV
Camillo Ciano|it|NAP
Charlie Barnett|gb-eng|LIV
Charlie Griffiths|fr||Charles Griffiths||BMG,FCB
Mark Howard|gb-eng|MUN
Ronnie Wallwork|gb-eng|MUN
Raphael Obermair|de|FCB
Danny Thomas|gb-eng|TOT
David Cork|gb-eng|ARS
Beniamino Abate|it|INT,NAP
Emilio Gutiérrez González|es|BAR
Vincent Péricard|fr|JUV
Fabio Lopez|it|ROM
Daniel Klewer|de|||DFB
Martin Hayes|gb-eng|ARS
Fernando Llorente Mañas|es|ATM
Brian Marwood|gb-eng|ARS
Thomas Sobotzik|de|SGE||||VFB
Albino Carraro|it||||INT
Fred Hill|gb-eng|MCI
Garry Flitcroft|gb-eng|MCI
Torben Joneleit|de|||||ASM
Adam Phillips|gb-eng|LIV
Fabrice Hartmann|de|RBL
Gordon Davies||CHE,MCI
Lukas Krüger|de|RBL
Jonas David|de|HSV
Oliver Barth|de||||VFB
Daniel Reiche|de|WOB
Matthias Hamrol|de|RBL||||BMG,WOB
Alessio Innocenti|ar,it|ACM
Heinz Gründel|de|HSV,SGE
David Kopacz|de,pl|VFB||||BVB
Franco Carrera|it|JUV
Ian Armstrong|gb-eng|LIV
Bio|br|BAR|Williams Silvio Modesto Verísimo
Hélder Baptista|pt|PSG
Ben Gordon|gb-eng|CHE
Miguel Ángel Morro|es|MCI
Jiménez|es|BAR
Manuel Wintzheimer|de|HSV||||FCB
Antonio Carannante|it|NAP
Alessio Riccardi|it|ROM
Felipe Sanchón|es|BAR
Marquinhos|br|LEV|Marcos Vicente dos Santos
Marco Sala|it|INT
Jason Banton|gb-eng|ARS,LIV,TOT
Jason Dozzell|gb-eng|TOT
Jesús Enrique Velasco|es|RMA
Jim Barron|gb-eng|CHE
Markus Schupp|de|FCB,HSV,SGE||DFB
John Connaughton|gb-eng|MUN
Johnny Morrissey|gb-eng|LIV
Giulio Zignoli|it|ACM
Marcel Żyłła|de,pl||Marcel Zylla|||FCB
Paul Lake|gb-eng|MCI
Dominik Franke|de|RBL,WOB
Tobias Raschl|de|BVB||||BMG
Yannick Quesnel|fr|ASM
José María Quevedo|es|ATM
Marc Fernández Gracia|es|BAR
Michael Branch|gb-eng|MCI
Paul Power|gb-eng|MCI
Damir Vrančić|de|||||BVB,SGE
Peter Beagrie|gb-eng|MCI
Peter Wall|gb-eng|LIV
Jan-Moritz Lichte|de||||BMG,LEV
Mike Fillery|gb-eng|CHE
Rafael Fernández Martínez|es|ATM
Ramón González Expósito|es|ATM
Ramón Montesinos|es|BAR
Riccardo Piscitelli|it|ACM
Bernard Lambourde|fr|CHE
Willi Entenmann|de|VFB|||VFB
Ricardo Pérez de Zabalza|es||Ricardo Pérez de Zabalza Goytre|||ATM
Andreas Buck|de|VFB
Jimmy Smith|gb-eng|CHE
Laurent Charvet|fr|CHE,MCI
Horst Buhtz|de||||BVB
Onur Ayık|de,tr|SVW
José Orlando Semedo|pt||José Semedo|CL
Tony Coton|gb-eng|MCI,MUN
James Norris|gb-eng|LIV
Willie Carlin|gb-eng|LIV
Barbaros Barut|de,tr|FCB
Bekim Kastrati|de|BMG
Benjamin Kirsten|de|||||LEV
Kevin Pannewitz|de|WOB
Bert Murray|gb-eng|CHE
Ulrich Surau|de|BMG
Peter Lux|de|HSV||DFB
Norbert Ringels|de|BMG
Matthias Morys|de|RBL||||VFB
Vincent van den Berg|nl|ARS
Robbie Threlfall|gb-eng|LIV
Goran Marić|es|BAR
Charlie Brown|gb-eng|CHE
Marco Achilli|it|INT
Alfredo Aglietti|it|NAP
Timo Wenzel|de|VFB
Dieter Stinka|de|SGE|||SGE
Lothar Sippel|de|BVB,SGE
Alberto Méndez|de,es|ARS|Alberto Mendez
Lothar Huber|de|BVB|||BVB
Malachi Fagan-Walcott|gb-eng|TOT
Sven Scheuer|de|FCB||DFB
Uwe Hain|de|HSV,WOB
Markus Happe|de|LEV,S04||DFB
Uwe Wegmann|de|||DFB
Markus Daun|de|LEV,SVW
Fabian Lamotte|de|S04
Patrick Weiser|de|WOB
Manfred Bender|de|FCB
Markus Schroth|de|||DFB
Hans-Jörg Criens|de|BMG
Kevin Bond|gb-eng|MCI
Jürgen Wegmann|de|BVB,FCB,S04
Norbert Dickel|de|BVB||DFB
Francisco Javier Sánchez Jara|es|BAR
Francisco Manuel Ruano Bausán|es|ATM
Axel Kruse|de|SGE,VFB
Juan José Maqueda|es|RMA
Pablo Sanz Iniesta|es|BAR
Xavier Escaich i Ferrer|es|BAR
Erich Retter|de|VFB||DFB
Gunther Baumann|de|VFB|||VFB
Bernd Klotz|de|BVB,VFB
Everson Pereira da Silva|br|PSG
Peter Reichert|de|VFB
Moisés Matias de Andrade|br|PSG
César Jiménez Jiménez|es|RMA
Steve Gatting|gb-eng|ARS
Alberto Coramini|it|JUV
Jochen Seitz|de|HSV,S04,VFB
Marco Esposito|it|ACM
Hans-Dieter Tippenhauer|de||||BVB
Sébastien Chabbert|fr|ASM
Markus von Ahlen|de|LEV
Daniel Philliskirk|gb-eng|CHE|Danny Philliskirk
Matteo Ardemagni|it|ACM
Markus Kauczinski|de|S04
Kevin Bukusu|de|LEV
Marco Grimm|de|FCB,VFB||DFB
Sebastian Enderle|de|||||VFB
Marvin Braun|de|VFB
Simone Pasa|it|INT
Martin Spanring|de|S04,VFB
Ferdinand Fabra|de||||BVB
Matthias Becker|de|SGE,VFB
Heinz Stickel|de|VFB
Paul Simpson|gb-eng|MCI
Carl Magnay|gb-eng|CHE
Michael Black|gb-eng|ARS
Ian Foster|gb-eng|LIV
Mike Everitt|gb-eng|ARS
Hermann Lindemann|de|SGE|||BVB
Wolf Werner|de||||BMG,FCB,SVW
Tobias Rathgeb|de||||VFB|VFB
Chris Perry|gb-eng|TOT
Christian Haas|de|||||VFB
Gianluca Galasso|it|ROM
Ashley Westwood|gb-eng|MUN
Alessandro Sgrigna|it|INT
Günter Seibold|de|VFB||DFB
Carlo Petrini|it|ACM,ROM
Gianluca Freddi|it|ROM
Clemens Fandrich|de|RBL
Frankie Lane|gb-eng|LIV
Domenico Maggiora|it|JUV,ROM
Manfred Kastl|de|HSV,LEV,VFB||DFB
Colin Barrett|gb-eng|MCI
Bertram Beierlorzer|de|FCB,VFB||DFB
Dirk Lottner|de|LEV
Andrea Giallombardo|it|ROM
Saliou Lassissi|fr|ROM
Adriano Bonaiuti|it|JUV
Georg Köhl|de|||DFB
Damiano Quintieri|it|INT
Danny Galm|de||||FCB|SGE,VFB
Danny Hoekman|nl|MCI
Aaron Zehnter|de|WOB
Elías Molina|es|ATM
José María Salmerón|es|RMA
Guido Onor|it|JUV
Fausto Landini|it|JUV,ROM
Steve Williams|gb-eng|ARS
Jarzinho Malanga|de|VFB||DFB
Dennis Kempe|de|||||BMG,WOB
José Ignacio Soler|es|ATM
José María Cela|es|BAR
Eberhard Trautner|de|VFB
Jürgen Hartmann|de|HSV,VFB
Detlev Dammeier|de|HSV,WOB
Jörg Bode|de|HSV
Frederic Löhe|de|||||BMG
Rainer Schütterle|de|VFB
Josef Kaczor|de|SGE|Jupp Kaczor
Carlos Pellicer Vázquez|es|BAR
Ray Putterill|gb-eng|LIV
Roland Gerber|de|||DFB
Oscar Corrochano|de,es|SGE|||SGE
Royal-Dominique Fennell|de|||||VFB
Steven Irwin|gb-eng|LIV
Harald Karger|de|SGE
István Sztani||SGE|István Sztáni||VFB
Frank Hartmann|de|S04||DFB
Giovanni Bartolucci|it|JUV
Josef Schmitt|de|||DFB
Jonas Hummels|de|FCB
Patrice Čović|de,hr|SVW
Karim Coulibaly|de|SVW||||HSV
Ernst Poertgen|de|S04||DFB
Ryan Kavuma-McQueen|gb-eng|CHE
Luís Filipe|pt|||||ATM
Giovanni Bia|it|INT,NAP
Ferdinand Oswald|de|||||FCB,S04
Ferdinand Wenauer|de|||DFB
Harvey Esajas|nl|ACM
Leandro de Deus Santos|br|BVB
Florian Makhedjouf|fr|||||PSG
Marcus Feinbier|de|LEV
Franciel Hengemühle|br|SGE
Frank Greiner|de|WOB||DFB
Fabio Bonci|it|JUV
Fred Schaub|de|BVB,SGE
Mario Bortolazzi|it|ACM
Giorgio Braglia|it|ACM,NAP,ROM
Fritz Fuchs|de||||BMG
Giorgio Bresciani|it|NAP
Fritz Langner|de||||BMG,S04,SVW
Fritz Pliska|de|BMG,S04|||BMG,LEV
Kolja Pusch|de|LEV
Pierluigi Brivio|it|NAP
Alessandro Budel|it|ACM
Gerd Roggensack|de|BVB|||WOB
Josef Elting|de|S04
Gert Trinklein|de|SGE||DFB
Karl Höger|de||||HSV,SVW
Giorgio Mariani|it|INT,NAP
Renan Wagner|br|INT
Jeremy Karikari|de|RBL||||HSV,VFB
Ángel Herrero Morales|es||Ángel Herrero|||RMA
Andreas Ivan|de|S04||||VFB
Theo Schneider|de|BVB
Mahmut Yılmaz|de,tr|HSV|Mahmut Yilmaz
Michele Fornasier|it|MUN
Hans Lang|de|HSV|||HSV
Berkan Afşarlı|de,tr|||||VFB
Antoni Sarcevic|gb-eng|MCI
Helmut Hilpert|de|||DFB
Francesco Carpenetti|it|ROM
Werner Weist|de|BVB,SVW
George Adams|gb-eng|CHE
Costanzo Celestini|it|NAP
Richard Cooke|gb-eng|TOT
Massimo Ciocci|it|INT
Marco Modolo|it|INT
George Evans|gb-eng|MCI
Wallyson Mallmann|de|MCI
Markus Kranz|de|||DFB
Hughie McAuley|gb-eng|LIV
Chris Hutchings|gb-eng|CHE
Manuel Iori|it|ACM
Ilija Aračić|hr||||VFB
Imre Varadi|gb-eng|MCI
Lorenzo Stovini|it|ROM
Steven Lewerenz|de|RBL||||HSV
Joachim Stadler|de|BMG||DFB
Julian Riedel|de|LEV
Júlio Regufe Alves|pt|ATM
Marcel Ketelaer|de|BMG,HSV
Sergio Ayala|es|BAR
Marc Lorenz|de|||||S04
Tim Heubach|de|||||BMG
Klaus Schmidt|||||ASM,SGE
Kevin Wolze|de|||||WOB
Klaus Scheer|de|S04||DFB
Pizo Gómez|es|ATM
Enrico Lanzi|it|ACM
Manuel Fischnaller|it|JUV
Matthias Holst|de|HSV
Christian Negouai|fr|MCI
Lars Leese|de|LEV||||BMG
Marco Pinato|it|ACM
Lars Unger|de|SVW
Michel Vonk|nl|MCI
Éric Marester|fr|ASM|Eric Marester
Corrado Colombo|it|INT
Antonio Comi|it|ROM
Andrea Conti|it|ROM
Manfred Rummel|de|||DFB|LEV
Marco Fortin|it|INT
Marco Gebhardt|de|SGE
Marcus Marin|de|HSV
Markus Kreuz|de|SGE
Martin Driller|de|BVB
Matteo Liviero|it|JUV
Matthias Hamann|de|FCB
Maximilian Heidenreich|de|SGE,WOB
Michael Ratajczak|de|BVB||||S04
Gordon Ferry|gb-eng|ARS
Marciel Silva da Silva|br|ROM|Marciel
Yusuf Mersin|tr|LIV
Mathias Bossaerts|be|MCI
Nick Tanner|gb-eng|LIV
Lukas Fröde|de|SVW
Noah Korczowski|de|||||S04,WOB
Tomás González Rivera|es|||||ATM
Eric Lanini|it|JUV
Taifour Diane||LEV|Taifour Diané|||BMG
Alessandro Lambrughi|it|ACM
Juan Mauri|ar|ACM
Peter Knäbel|de||||HSV
Felix Schröter|de|||||S04,VFB
Joel Gerezgiher|de|SGE
Bodo Schmidt|de|BVB,FCB
Gustavo Hebling|br|PSG|Gustavo Hebling de Aguiar
Mete Çelik|de,tr|||||VFB
Daniel Suárez García-Osorio|es|RMA
Michele Rocca|it|INT
Yanni Regäsel|de|SGE
Rainer Ulrich|de||||FCB,VFB
Reinhold Wosab|de|BVB||DFB
Sebastian Heidinger|de|RBL|||RBL|FCB
Sergio Buenacasa|es|JUV
Raphaël Diarra|fr|ASM
Didier Martel|fr|PSG
Herbert Pohl|de|||DFB
Luca Saudati|it|ACM
Luigi Lavecchia|it|JUV
Mirco Gasparetto|it|ACM
Sergej Evljuskin|de|||||WOB
Jimmy Algerino|fr|ASM,PSG
Maximiliano Uggè|it|INT
Zvonko Kurbos|de,fr|ASM|Tony Kurbos
Alan Foggon|gb-eng|MUN
Stephan Hanke|de|LEV||DFB||HSV
Roli Pereira de Sa|fr|||||PSG
James Smith|gb-eng|LIV
Lukas Boeder|de|LEV||||S04
Francisco José Rodríguez Gaitán|es|RMA
Benjamin Baltes|de|||||BMG
Jean-Hugues Ateba|fr|PSG
Triguinho|br|BAR
Sékou Berthé|fr|ASM
Theo Klöckner|de|SVW||DFB
Alberto Quadri|it|INT
Alexander Sorge|de|||||RBL
Floribert N'Galula|be|MUN
Uwe Erkenbrecher|de|SVW|||WOB
Werner Görts|de|LEV,SVW
Romano Perticone|it|ACM
Yannick Stark|de|||||SGE
Angelo Vaccaro|de,it|VFB||||SGE
Luca Palmiero|it|NAP
Ashley Smith-Brown|gb-eng|MCI
Alan Harper|gb-eng|LIV,MCI
Milija Aleksic|gb-eng|TOT
Borja Pérez|es|RMA
Emmanuel Dorado|fr|PSG
Dion Conroy|gb-eng|CHE
Hendrik Hansen|de|WOB
Klaus Zaczyk|de|HSV||DFB
Alioune Touré|fr|MCI,PSG
Chima Onyeike|nl||||VFB
Babù|br|ROM
Antonio Tempestilli|it|INT,ROM
Elvis Onyema|es|BAR
Benjamin Clément|fr|ASM
Bertrand Reuzeau|fr||||PSG
Francis Cagigao|es|BAR
Bobby Brown|gb-eng|CHE
Carlo Volpi|it|JUV
Törles Knöll|de|HSV||||SGE
Christophe Robert|fr|ASM
Claude Arribas|fr|PSG
Colin Viljoen|gb-eng|CHE,MCI
Davide Dionigi|it|ACM,NAP
Djibril Diawara|fr|ASM
Özkan Koçtürk|de,tr|LEV
Gaetano Fontana|it|NAP
Gary Woods|gb-eng|MUN
Giuliano Musiello|it|JUV,ROM
Daniel Simmes|de|BVB
Paul Thomik|de,pl||Paweł Thomik|||FCB
Jürgen Rische|de|WOB||DFB||RBL
Abdullah Keseroğlu|tr,de|||||BMG,LEV
Dieter Zembski|de|SVW
Kévin Diaz|fr|ASM
Kévin Rimane|fr|PSG
Rudolf Wojtowicz|pl|LEV
Roland Koch|de||||VFB
Manuel Abreu|fr,pt|PSG
Nico-Stéphàno Pellatz|de|SVW|Nico Pellatz|||WOB
Marco Pacione|it|JUV
Carlos Llorens|es|ATM
Nicolas Laspalles|fr|PSG
Ünal Alpuğan|de,tr|S04
Philippe Raschke|fr|ASM
Raúl Nogués|ar|ASM
Samir Amirèche|fr|PSG
Daniele De Vezze|it|ROM
Yannick Baret|fr|ASM
Adriano Fedele|it|INT
Alessandro Frara|it|JUV
Andrea Icardi|it|ACM
Andrea Manzo|it|ACM
Andrea Mazzarani|it|NAP
Angelo Orlando|it|INT
Angelo Paina|it|ACM
Carmelo Imbriani|it|NAP
Christian Lantignotti|it|ACM
Waldemar Kryger|pl|WOB
Sergio Girardi|it|INT
Corrado Verdelli|it|INT
César Pellegrín|uy|JUV
Daniele Magliocchetti|it|ROM
Emanuele Pesaresi|it|NAP
Rudi Gores|de|BMG
Esteban Gutiérrez Fernández|es|RMA
Adrian Mrowiec|pl|RBL
Ezio Sella|it|ROM
Fabio Enzo|it|NAP,ROM
Fabio Marangon|it|JUV
Fausto Pizzi|it|INT,NAP
Steve Pinau|fr|ASM
Francisco Aguilar Fernández|es|ATM
Gaetano Troja|it|NAP
Giovanni Ferretti|it|INT
Giovanni Koetting|it|JUV
Giuliano Fortunato|it|ACM
Giuliano Taccola|it|ROM
Jimmy Aggrey|gb-eng|CHE
Joan Josep Estella Salas|es|BAR|Juan José Estella
Antonio Moreno|es|ATM
Luigi Garzja|it|ROM
Luigi Maldera|it|ACM
Marcello Montanari|it|INT
Massimo Orlando|it|ACM,JUV
Maurizio D’Angelo|it|NAP|Maurizio D'Angelo
Mauro Milanese|it|INT,NAP
Mauro Sandreani|it|ROM
Michele Nappi|it|ROM
Manfred Ritschel|de|BVB,S04
Omar Torri|it|ACM
Vitor Huvos|br||Vítor Huvos|||ATM
Pablo Quatrocchi|ar|WOB|Pablo Quattrocchi
Paco Casal|uy|ATM
Raffaele De Martino|it|ROM
Raúl Valbuena|es|RMA
Roberto Filippi|it|NAP
Roberto Policano|it|NAP,ROM
Rosario Di Vincenzo|it|INT
Sandro Tovalieri|it|ROM
Sergio Ferrari|it|ROM
Silvano Fontolan|it|INT
Stefano Pellegrini|it|ROM
Trevor Morley|gb-eng|MCI
Valerio Di Cesare|it|CHE
Vincenzo Montefusco|it|NAP
Walter De Vecchi|it|ACM,NAP
Walter Sabatini|it|ROM
Álvaro Baigorri|es|ATM
Mink Peeters|nl|||||RMA
Aitor Núñez|es|ATM
Cameron Lancaster|gb-eng|TOT
Buru|br|ROM
Aadil Assana|fr|ASM
Fabrizio Grillo|it|ROM
Adrian Clarke|gb-eng|ARS
Alex Bailey|gb-eng|ARS
Matty Virtue|gb-eng|LIV
Arnie Sidebottom|gb-eng|MUN
Barney Daniels|gb-eng|MCI,MUN
Alexsandro da Silva Batista|br|ROM
Joaquín Enrique Valerio|es|RMA
Manuel Pérez Rodrigo|es|BAR
Bobby Noble|gb-eng|MUN
Andrea Rossi|it|JUV
Brendon Batson|gb-eng|ARS
Brian Chambers|gb-eng|ARS
Brian Sparrow|gb-eng|ARS
Mike Könnecke|de|||||WOB
Andreas Wiegel|de|S04
Andreas Zeyer|de|HSV
Carlos Manuel da Silva Cunha|pt|RMA
Sead Kapetanović||BVB,WOB
Christopher Kullmann|de|BVB
Chris McGrath||MUN,TOT
Tebaldo Bigliardi|it|NAP
Curtis Obeng|gb-eng|MCI
Dave Wagstaffe|gb-eng|MCI
David Bradley|gb-eng|MUN
David Fernández Cortázar|es|ATM
David Oldfield|gb-eng|MCI
David Price|gb-eng|ARS
Matías Nani|ar|ROM
Dean Parrett|gb-eng|TOT
Dennis Bond|gb-eng|TOT
Andy Gray|gb-eng|TOT
Santiago Castro|es|BAR
Francisco Regalón|es|ATM
Torben Hoffmann|de|LEV,SGE
Berkant Güner|de|BVB
Fábio Ferreira|pt|CHE
Ged Brannan|gb-eng|MCI
Genís García Junyent|es|BAR
Georg Bayerer|de|FCB|||FCB
George Heslop|gb-eng|MCI
Graham Horn|gb-eng|ARS
Herbie Kane|gb-eng|LIV
Alberto Sansimena Chamorro|es|ATM|Alberto 'Tete' Sansimena Chamorro
Alejandro Sánchez Benítez|es|BAR
Mattia Del Favero|it|JUV
Morten Behrens|de|HSV
Jakub Bednarczyk|de,pl|LEV
Uğur Tütüneker|tr|FCB
Davide Bombardini|it|ROM
Enrique Morán|es|ATM,BAR
Antonis Aidonis|de|VFB||||BVB
Gerd-Volker Schock|de||||HSV
José Luis Borja Alarcón|es|RMA
Juan José Rubio|es|ATM
Ian Brightwell|gb-eng|MCI
Ian Mellor|gb-eng|MCI
Joaquín|es|ATM
Otto Luttrop|de|||DFB
Bjarne Thoelke|de|HSV,WOB
George Marsh|gb-eng|TOT
Seyit Cem Unsal|tr|BAR|Seyit Cem Ünsal
Simone Sini|it|ROM
Enrico Cucchi|it|INT
James Dunne|gb-eng|ARS
Jamie Cassidy|gb-eng|LIV
Javier Oliete|es|BAR
Luca Unbehaun|de|BVB
Jean-Yves M'voto|fr|PSG|Jean-Yves Mvoto
Jeffrey Monakana|gb-eng|ARS
Demeaco Duhaney|gb-eng|MCI
Joe Martin|gb-eng|TOT
José Luis Morales|es|RMA|Kaleb Morales Gonzalez
Juan José Carricondo|es|BAR
Vicente Besuijen|nl|ROM
Malte Metzelder|de|BVB
Jérôme Phojo|fr|ASM
Jonas Carls|de|S04||||LEV
Ken Ayres|gb-eng|MUN
Kevin Reeves|gb-eng|MCI
Emanuele Manitta|it|NAP
Melinho|br|RMA
Francesco Montervino|it|NAP
Marcos Márquez|es|ATM
Mark Wright|gb-eng|TOT
Johannes Focher|de|BVB
Mick Docherty|gb-eng|MCI
Micky Hazard|gb-eng|CHE,TOT
Max Schäfer|de||||FCB
Moses Barnett|gb-eng|ARS
Kévin Monzialo|fr|||||JUV
Neil Edwards|gb-eng|LIV
Robert Dekeyser|be,de|FCB
Neil Wood|gb-eng|MUN
Marino Biliškov|hr|WOB
Ole Bjørnmose||HSV,SVW||DFB
Pascual Babiloni|es|RMA
Paul Bielby|gb-eng|MUN
Paul Furlong|gb-eng|CHE
Phil Beal|gb-eng|TOT
Philip Roberts|gb-eng|ARS
Paul Rodgers|gb-eng|ARS
Raffaele De Vita|it|ROM
Richard Dryden|gb-eng|MCI
Richard Edghill|gb-eng|MCI
Walter Kelsch|de|VFB
Roberto Floriano|it|INT
Alexis Allart|fr|ASM
Salvatore D'Elia|it|JUV
Sam Oji|gb-eng|ARS
Sebastián Gallegos|uy|ATM
Severino Vasconcelos|br|BAR
Stefan Malz|de|ARS
Steve Ball|gb-eng|ARS
August Gottschalk|de|||DFB
Terry Burton|gb-eng|ARS
Tommy Black|gb-eng|ARS
Tommy Caton|gb-eng|ARS,MCI
Tony Godden|gb-eng|CHE
Tony Towers|gb-eng|MCI
Troy Archibald-Henville|gb-eng|TOT
Thomas Hill|gb-eng|LIV
Bakary Diakité|de|SGE
Yvan Erichot|fr|ASM
Cimo Röcker|de|SVW
Berkay Dabanlı|de,tr|||||LEV
Harald Klose|de|LEV,S04
Kağan Söylemezgiller|tr,de|||||VFB
Bernd Schmidt|de|SVW
Soner Uysal|de,tr|HSV|||HSV
Bernhard Lippert|de||||SGE
Uwe Krause|de|ASM
Sören Bertram|de|HSV
Dieter Schlindwein|de|SGE,SVW||DFB
Robert Wulnikowski|de,pl|||||RBL,S04
Kai Hesse|de|||||S04
Adam Lewis|gb-eng|LIV
Gabriele Aldegani|it|ACM
Manfred Pohlschmidt|de|HSV,S04
Horst Franz|de||||BVB,S04
Michael Lusch|de|BVB||DFB
Josef Müller|de|SVW|||SVW
Robert Nikolic|de|BVB||||LEV
Vitus Nagorny|de|WOB||||FCB
Thomas Franck|de|BVB
Franz Gerber|de|FCB
Hüzeyfe Doğan|de,tr|LEV
Sebastian Helbig|de|LEV
Willi Schröder|de|SVW||DFB
Francis Banecki|de|SVW
Florian Mohr|de|SVW
Helmut Schulte|de||||S04
Hans Schmidt|de||||BVB,S04
Heribert Bruchhagen|de|SGE
Willi Landgraf|de|S04
Stuart Young|gb-eng|ARS
Iván Peñaranda|es|ACM
Thomas Kempe|de|VFB
Josep Setvalls i Morera|es|BAR
Ramon ALFONSEDA|es|BAR|Ramon Alfonseda
John Cunliffe|gb-eng|MUN
Dieter Schwemmle|de|VFB
Michael Schröder|de|HSV,VFB
Stefan Blank|de|SVW,VFB||||S04
Wayne Cegielski||TOT||||VFB
Maboula Ali Lukunku|fr|ASM|Ali Lukunku
Umberto Eusepi|it|ROM
Giorgio Mastropasqua|it|JUV
Tasso Wild|de|||DFB
Moritz Kuhn|de|||||VFB
Richard Girulatis|de||||HSV
Paulino Martínez Soria|es|ATM
Karl Barufka|de|S04,VFB||DFB
Marco Ambrosio|it|CHE
Gabriele Ambrosetti|it|CHE
Matthias Hagner|de|BMG,SGE,VFB||DFB
Thomas Ernst|de|SGE,VFB
Stéphane Pichot|fr|PSG
Roberto Antonelli|it|ACM,ROM
Sascha Maier|de|VFB
Joscha Wosz|de|RBL
Dieter Winter|de|WOB|||WOB
Hans Arnold|de|VFB|||VFB
Andreas Menger|de|SGE|||SGE
Marijan Kovačević|hr,de|HSV,VFB,WOB|||VFB
Kai Oswald|de|VFB|||VFB
Herwart Koppenhöfer|de|FCB,VFB|Herward Koppenhöfer|DFB
Dietmar Roth|de|S04,SGE||DFB
Alexander Strehmel|de|VFB|||WOB
Gerhard Cyliax|de|BVB||DFB
Helmut Jagielski|de|S04||DFB
Karsten Bäron|de|HSV|||HSV
Karl-Heinz Kamp|de|SVW|||SVW
Peter Pumm||FCB||DFB
Günter Breitzke|de|BVB||DFB||LEV
Horst Bertl|de|BVB,HSV||DFB
Sascha Jusufi|de|HSV,S04||DFB
Lothar Geisler|de|BVB||DFB
Oliver Freund|de|SVW||DFB
Alexander Schur|de|SGE|||SGE
Markus Krösche|de||||LEV|SVW
Michael Sziedat|de|SGE||DFB
Peter Velhorn|de|FCB||DFB
Richard Ackerschott|de|SVW|||SVW
Leon Bätge|de|SGE||DFB||WOB
Thomas Kastenmaier|de|BMG,FCB||DFB|BMG
Adrian Spyrka|de|BVB|||BMG
Andreas Fischer|de|HSV,LEV||DFB
Robert Klauß|de|RBL|||RBL
Maurice Parry||LIV|||SGE
Bernhard Trares|de|SVW||DFB|HSV,S04,VFB|SGE
Eren Şen|de|HSV|||HSV
Willi Lindner|de|SGE|||SGE
Helmut Bracht|de|BVB|||BVB
Michael Klinkert|de|BMG,S04||DFB
Paul Oßwald|de||||SGE
Peter Wynhoff|de|BMG||DFB
Hans Klodt|de|S04||DFB
Gerhard Kentschke|de|LEV|||LEV
Günter Güttler|de|FCB,S04||DFB
Horst Ehrmantraut|de|SGE|||SGE
Sven Demandt|de|LEV|||BMG
Jörg Sievers|de|WOB||DFB
Jan Zimmermann|de||||BVB,RBL|BMG,LEV
Uwe Harttgen|de|SVW||DFB
Ludwig Hinterstocker|de|VFB||DFB
Gustav Jung|de|FCB||DFB
Karl-Heinz Mrosko|de|FCB||DFB
Willibert Kremer|de|BMG|||LEV
Walter Berg|de|S04||DFB
Jörg Neun|de|BMG||DFB
Giuseppe Gola|it|JUV|||JUV
Frank Hartmann|de|FCB||DFB
Frank Schulz|de|BMG,SGE||DFB|SGE
Hans Rigotti|de|FCB||DFB
Georg Gawliczek|de|S04|||HSV,S04
Georg Schneider|de|FCB|||FCB
Paweł Wojtala|pl|HSV,SVW||DFB
Gerrit Müller|de||||VFB|VFB
Wolfgang Trapp|de|SGE||DFB
Manfred Stefes|de|BMG|||BMG,BVB
Horst Schnoor|de|HSV||DFB
Walter Bechtold|de|SGE||DFB
Marc Kienle|de|VFB|||VFB
Matthias Hönerbach|de|LEV|Mathias Hönerbach||SVW
Marinus Bester|de|HSV,S04,SVW||DFB
Markus Feldhoff|de|BMG,LEV,WOB|||SVW
Jörg Kretzschmar|de|BMG,WOB||DFB
André Kilian|de||||HSV|S04
Armin Kraaz|de|SGE|||SGE
Arrigo Morselli|it|ACM|||ACM
Bernhard Wessel|de|BVB||DFB
Günter Brocker|de|S04|||S04,SVW
Matthias Ruländer|de|BVB,SVW,WOB||DFB
Demir Hotić||VFB||DFB
Jörg Schmadtke|de|BMG,LEV|||BMG
Marco Grote|de||||SVW|HSV,SVW
Willi Rutz|de|VFB|||VFB
Daniel Jungwirth|de||||VFB|BMG,FCB
Dennis Grassow|de|FCB||DFB
Frank Schmöller|de|HSV||DFB
Davide Corti|it|ACM|||ACM
Hubert Schieth|de|SGE||DFB
Uwe Stöver|de|LEV||DFB
Wolf-Rüdiger Krause|de|WOB|||WOB
Günter Wienhold|de|SGE||DFB
Erwin Spinnler|de|BMG|||BMG
Heinz Michallik|de|BMG||DFB
Michael Kostner|de|HSV,SGE||DFB||FCB
Uwe Scherr|de|S04||DFB
Jürgen Kalb|de|||DFB
Helmut Schimeczek|de|SVW||DFB
Helmut Schmidt|de|BVB,FCB||DFB
Holger Seitz|de||||FCB|FCB
Ramon Berndroth|de||||SGE|SGE
Janusz Turowski|de,pl|SGE||DFB
Josef Nehl|de|LEV||DFB
Jürgen Luginger|de|LEV,S04|||LEV,S04
Kurt Eigl|de|HSV,LEV||DFB
Michael Koch|de|HSV||DFB
Rüdiger Wenzel|de|SGE||DFB
Sören Seidel|de|SVW||DFB||BMG
Walter Risse|de|HSV|||WOB
Wolfgang Grobe|de|FCB||DFB
Adolf Riebe||FCB|||HSV
Horst Trimhold|de|BVB,SGE||DFB
Otto Knefler|de||||BVB,SGE
Gerhard Krug|de|HSV||DFB
Hartmut Huhse|de|||DFB
Herbert Moll|de|FCB|||FCB
Rüdiger Ziehl|de||||WOB|WOB
Klaus Hänel|de|SVW||DFB
Matthias Hemmersbach|de|||DFB
Sven Benken|de|SVW||DFB
Thomas Rohrbach|de|SGE||DFB
Tobias Homp|de|HSV||DFB
Torsten Fröhling|de|HSV|||S04
Willi Soya|de|S04||DFB
Dieter Seeler|de|HSV||DFB
Alexander Ende|de||||BMG|LEV
Franz Dietl|de|FCB|||FCB
Friedhelm Groppe|de|BVB||DFB
Roland Weidle|de|VFB||DFB
Hans-Jürgen Sperlich|de|HSV||DFB
Helmut Müller|de|SGE||DFB
Peter Wulf|de|HSV||DFB
Fritz Thelen|de|S04|||BVB
Klaus Beverungen|de|||DFB
Lothar Weise|de|VFB||DFB
Ludwig Landerer|de|FCB,SGE||DFB
Oswald Pfau|de||||BVB
Otto Baitinger|de|VFB||DFB
Walter Nachtwey|de|SVW||DFB
Wilfried Kemmer|de|WOB|||WOB
Wilhelm Friedrich Boyens|de|HSV||DFB
Friedhelm Frontzeck|de|BMG||DFB
Hans Göbbels|de|BMG||DFB
Heinz de Lange|de|BMG||DFB
Werner Sottong|de||||BMG
Benedetto Muzzicato|de,it||||SVW
Deji Beyreuther|de|SGE||DFB
Dieter Praxl|de|VFB||DFB
Dietmar Rompel|de|SGE|||SGE
Gustav Carstens|de|HSV||DFB
Olaf Ansorge|de||||WOB
Ernst Kreuz|de|HSV,SGE||DFB
Richard Dörfel|de|HSV||DFB
Helmut Nerlinger|de|BVB,FCB||DFB
Rudi Agte|de|HSV|||HSV
Rolf Blessing|de|VFB||DFB
Fritz Kosar|de|FCB||DFB
Günter Jansen|de|||DFB
Werner Vollack|de|S04||DFB
Franz Seybold|de|VFB|||VFB
Oskar Hartl|de|VFB||DFB
Helmut Fendel|de|||DFB
Gerd Schommen|de|BMG|||BMG
Günter Wilmovius|de|S04,SVW||DFB
Günther Nasdalla|de|FCB||DFB
Hermann Straschitz|de|BVB||DFB
Hans Bornemann|de|S04||DFB
Dirk Hofmann|de|BVB|||SVW
Heinrich Kokartis|de|SVW||DFB
Heinz Lettl|de|FCB|||FCB
Helmut Pabst|de|S04||DFB
Herbert Briem|de|VFB|||VFB
Holger Friz|de|||DFB
Horst Barth|de|SVW||DFB
Hubert Stapelfeldt|de|HSV||DFB
Richard Job|de|LEV|||LEV
Thomas Klepper|de|SGE||DFB
Karl Becker|de|VFB|||VFB
Karl-Heinz Borutta|de|FCB,S04||DFB
Josef Weilbächer|de|SGE||DFB
Karl-Heinz Mülhausen|de|BMG||DFB
Klaus Winkler|de|BMG,HSV||DFB
Richard Steimle|de|VFB||DFB
Detlef Spincke|de|HSV||DFB
Manfred Pfeiffer|de|BVB||DFB
Paul Jahnel|de|||DFB
Peter Loontiens|de|||DFB
Friedhelm Renno|de|LEV|||LEV
Werner Huber|de|FCB||DFB
Willi Knauer|de|FCB||DFB
Rolf Eisele|de|VFB||DFB
Rudolf Grosser|de|FCB||DFB
Thomas Mayer|de|FCB||DFB
Ulrich Kohn|de|BMG||DFB
Walter Bühler|de|VFB||DFB
Albert Jansen|de|BMG||DFB
Lambert Pfeiffer|de|BMG||DFB
Theo Kirchberg|de|LEV|||LEV
Ernst Sontow|de|HSV,S04||DFB
Heinz Papenhoff|de|LEV|||LEV
Willi Mecke|de|S04||DFB
Julian Klamt|de|WOB|||WOB
Bernd Heemsoth|de|SVW||DFB
Richard Mademann|de|S04
Kerim Çalhanoğlu|de,tr|S04
Nick Bätzner|de|||||VFB
Rudi Lorch|de|VFB
Thomas Hoersen|de|BMG
Steve Tunga|de|||||BVB
Armindo Sieb|de|FCB||||RBL
Felix Irorere|de|SGE||||BVB
Hans Anapak|de|||||LEV,S04
Gillian Jurcher|de|||||HSV
Lenn Jastremski|de|||||FCB,WOB
Ângelo|br|CHE
Klaus-Willi Baumanns|de|BMG
Jamie Lawrence|de|FCB
Julian Hettwer|de|||||BVB,S04
Burkhard Kick|de|WOB
Burkhard Segler|de|BVB,FCB,LEV
Steffen Dangelmayr|de|VFB
Enzo Barrenechea|ar|JUV
Eric Martel|de|RBL
Johan Bakayoko|be|RBL
Reinhold Zech|de|VFB
Steffen Handschuh|de|VFB
Emrehan Gedikli|de,tr|LEV
Lorenzo Balestro|it|JUV
Harvey White|gb-eng|TOT
Luca Schuler|de|S04
Lorenz Hilkes|de|BMG,VFB||||FCB
Lukas Schneller|de|FCB
Steffen Kocholl|de|VFB
Nicky Summerbee|gb-eng|MCI
Tony Coleman|gb-eng|MCI
Leo Bunk|de|VFB
Noel Knothe|de|SGE
Kevin Lewis|gb-eng|LIV
Samed Onur|de,tr|LEV
Carlo Vecchione|it|JUV
Matheo Raab|de|HSV
Christopher Scott|de|FCB||||LEV
Stefan Drljača|de|BVB,VFB
Carsten Baumann|de|SVW
Carsten Kammlott|de|RBL
Carsten Lakies|de|FCB
Carsten Marquardt|de|S04
Carsten Wehlmann|de|HSV
Marvin Pieringer|de|S04
Reda Khadra|de|||||BVB
Bastian Strietzel|de|||||BMG,RBL
John McLaughlin|gb-eng|LIV
Harry Clarke|gb-eng|ARS
Cataldo Cozza|de,it|||||LEV
Noah Ohio|nl,gb-eng|RBL||||MCI,MUN
Irene Paredes|es|BAR,PSG
Egbert Zimmermann|de|||||VFB
Michael Wagner|de|||||FCB
Waldemar Josef|de|WOB
Patrick Göbel|de|||||BVB
Michael Müller|de|||||WOB
Vanderson|br|ASM
Thomas Kies|de|VFB
Marcel Kaffenberger|de|||||SGE
Tim Kübel|de|||||BVB,S04
Jonas Wieszt|de|||||VFB
Haymenn Bah-Traoré|de|||||BVB
Jayden Braaf|nl|||||BVB,MCI
Shola Shoretire|gb-eng|MUN||||MCI
Uwe Schneider|de|SGE,VFB
Massih Wassey||||||BVB,S04,WOB
Julian Rijkhoff|nl|||||BVB
Robin Meißner|de|HSV
Joselpho Barnes|de|||||S04
Cezary Tobollik|pl|SGE
Julián Malatini|ar|SVW
Andrey Santos|br|CHE,MUN
Thomas Geyer|de|||||VFB
Mehmet Can Aydin|tr|S04||||BMG
Nemanja Motika|de|FCB
Nnamdi Collins|de|SGE||||BVB
Matteo Anzolin|it|||||JUV
Lasse Günther|de|||||FCB
Kenny Nagera|fr|PSG
Thomas Meißner|de|||||BVB
Konstantin Fring|de|||||BVB
Matthis Abline|fr|ASM
Dejan Galjen|de|SVW||||VFB
Brooklyn Ezeh|de|S04||||HSV
Jimmy Kaparos||S04||||VFB
Castello Lukeba|fr|RBL
Edoardo Bove|it|ROM
Andy Diouf|fr|INT||||PSG
Mario Šuver|de,hr|||||BVB,VFB
Phil Harres|de|||||BVB
Henning Matriciani|de|S04
Tim Schreiber|de|RBL
Will Fish|gb-eng|MUN
Ernest Poku|nl|LEV
Lovro Zvonarek|hr|FCB
Matías Soulé|ar|JUV,ROM
Julian Ulbricht|de|||||HSV
Reece Devine|gb-eng|||||MCI,MUN
Bleron Krasniqi|de|S04
Yannik Jaeschke|de|||||SVW
Jonas Sonnenberg|de|||||WOB
Kamal Bafounta|fr,es|||||BVB
Timo Bornemann|de|||||BVB
Ole Pohlmann|de|BVB||||WOB
Marco Pašalić|hr|BVB||||VFB
Emanuel Mirchev|de|||||HSV
Lukas Pinckert|de|||||HSV
Soufiane Messeguem|de|||||WOB
Beyhan Ametov|de|||||BVB
Jason Çeka|de|||||S04
Jesaja Herrmann|de|||||WOB
Boris Tomiak|de|||||S04
Noah Atubolu|de|SGE
Albin Thaqi|de|||||BVB,S04
Christiaan Pförtner|de|FCB
Sergio López|de,es|||||RMA
Achim Glückler|de|VFB
Davide Marfella|it|NAP
Christian Brucia|de|||||SGE
Christian Claaßen|de|HSV
Christian Eggert|de|BVB||||S04
Christian Endler|de|||||FCB,VFB
Christian Erwig|de|S04
Florian Kleinhansl|de|||||VFB
Davide Itter|de|||||SGE,WOB
Paul Glatzel|de,gb-eng|||||LIV
Abdenego Nankishi|de|SVW||||VFB
Alexander Kuschmann|de|||||BVB
Maxime Estève|fr|RBL
Christian Hausmann|de|LEV
Christian Hauser|de|||||FCB
Julian Niehues|de|||||BMG
Christian Knappmann|de|||||BMG,BVB
Abdoulaye Kamara|fr|BVB,PSG
Christian Müller|de|RBL
Roberto Fernández|es|||||BAR
Christian Reimann|de|RBL
Christian Sauter|de|||||VFB
Martín Satriano|uy|INT
Lorenz Assignon|fr|VFB
Nathan Bitumazala|fr|PSG
Eyüp Aydın|de,tr|||||FCB
Vicky López|es|BAR
Carla Camacho||RMA||||ATM
Soumaïla Coulibaly|fr|BVB||||PSG
Kempes Tekiela|de,pl|||||BVB
Marcel Stutter|de|||||WOB
Leonhard Münst|de|||||VFB
David Blacha|pl|||||BVB
Ryan Adigo||||||BMG,HSV
Christoph Müller|de|||||S04,SGE
Christoph Semmler|de|||||BMG
Ilyes Hamache|fr|S04
James McAtee|gb-eng|MCI
Tyler Morton|gb-eng|LIV
Sergio Santos|es|RMA
CJ Egan-Riley|gb-eng|MCI
Thierno Ballo||||||CHE,LEV
Casey Stoney|gb-eng|LIV
Christopher Lamprecht|de|WOB
Steph Houghton|gb-eng|ARS,MCI
Sophie Bradley|gb-eng|LIV
Marcel Beifus|de|WOB
Rachel Yankey|gb-eng|ARS
Fara Williams|gb-eng|CHE
Lukas Griebsch|de|||||VFB
Jerôme Gondorf|de|SVW
Faride Alidou|de|HSV,SGE
Félix Lemaréchal|fr|ASM
Jill Scott|gb-eng|MCI
Anita Asante|gb-eng|CHE
Paul Linz|de|SVW
Eniola Aluko|gb-eng|JUV
Dilan Markanday|gb-eng|TOT
Toni Duggan|gb-eng|ATM,BAR,MCI
Katie Chapman|gb-eng|CHE
Tim Sechelmann|de|||||BVB
Dieter Fern|de|LEV
Iker Bravo|es|LEV||||BAR,RMA
Guille Bueno|es|BVB
Matej Maglica|hr|VFB
Umar Saho|es|||||S04,SGE
Alexis Tibidi|fr|VFB||||MCI
Flávio Nazinho|pt|ASM
Claudio Marasa|it|||||LEV
Uwe Bialon|de|VFB
Keke Topp|de|S04,SVW
Fabio Chiarodia|it|BMG,SVW
Mattia Zanotti|it|INT
Jan-Pascal Reckert|de|||||BVB
Xavier Simons|gb-eng|CHE
Sekou Yansané|fr|PSG
Martin Adeline|fr|HSV||||PSG
Peter González|es|RMA
Ralf Raps|de|SGE
Fabio Blanco|es|||||BAR,SGE
Soungoutou Magassa|fr|ASM
Estanis Pedrola|es|BAR
Björn Hardley|nl|MUN
Lucas Copado|de|FCB
Melkamu Frauendorf|de|||||LIV
Luca Stanga|it|ACM
Jahn Herrmann|de|||||FCB
William Mikelbrencis|fr|HSV
Justin Njinmah|de|BVB,SVW
Oliver Wähling|de,gb-eng|||||VFB
Jason Mbock|fr|||||ASM
Elijah Krahn|de|HSV
Cleiton|br|WOB
Dariusz Stalmach|pl|SVW||||ACM
Silvano Vos|nl|ACM
Mitch Kniat|de|||||BMG
Fally Mayulu|fr|||||WOB
Timo Çeçen|de|||||SGE,VFB
Roland Mall|de|VFB
Jeanuël Belocian|fr|LEV,WOB
Angel Chibozo||||||INT,JUV
Antonio Tikvić|de,hr|||||FCB,HSV,SGE
Vinícius Tobias|br|RMA
Antonio Foti||SGE||||BVB
Tom Rothe|de|BVB
Tim Akinola|gb-eng|||||ARS
Henning Bürger|de|S04,SGE
Robin Rosenberger|de|||||SGE
Giovane|br|NAP
Enzo Leopold|de|BMG
Norbert Siegmann|de|SVW,VFB
Mika Mármol|es|BAR
Saël Kumbedi|fr|WOB||||PSG
Cesare Casadei|it|CHE,INT
Julien Duranville|be|BVB
Hans-Jakob Klingen|de|BMG
Thomas Rausch|de|||||FCB
Lotte Keukelaar|nl|RMA
Danique Tolhoek|nl|SGE
Christian Mawissa|fr|ASM
Justin Heekeren|de|||||BMG
Noël Aséko|de|FCB,SGE
Jannis Lang|de|WOB
Niklas Heeger|de|||||VFB
Marcel Podszus|de|BMG||||LEV
Heinz Godyla|de|LEV
Norbert Heßling|de|S04
Manfred Weidmann|de|VFB
Facundo Buonanotte|ar|CHE
Manfred Mattes|de|||||SGE
Jovan Milošević||SVW,VFB
Maxwell Gyamfi|de|||||BVB,HSV,S04
Rodney Elongo-Yombo|de|BVB
Anselmo García MacNulty|es|WOB
Leonardo Scienza|br|||||S04
Mika Biereth||ARS,ASM
Sidi Sané|de,fr|S04||||LEV
Fabio Di Michele Sánchez|de,it|WOB
Muhammed Damar|de,tr|WOB||||SGE
Edan Diop|fr|ASM
Eliesse Ben Seghir||ASM,LEV
Nikos Zografakis|de|||||VFB
Prince Aning|nl|||||BVB
Davide Ancelotti|it|ACM
Göktan Gürpüz|de,tr|BVB||||S04
Joseph Nonge|be|JUV
Giacomo Faticanti|it|ROM
Rafael Brand|de|||||HSV,SVW
Madjid Albry|de|||||SVW
Burak Çoban|de,tr|||||VFB
Thomas Kastanaras|de|VFB
Tim Oermann|de|LEV,WOB
Rafa Marín|es|NAP||||RMA
Aday Ercan|de,tr|||||BVB
Ruben Providence||ROM||||PSG
Leroy Lita|gb-eng|||||CHE
Calvin Brackelmann|de|||||HSV,S04
Silas Ostrzinski|de|BVB
Ilyes Housni|fr|PSG
Bjarne Pudel|de|||||BVB
Edmund Kaczor|de|FCB
Sanoussy Ba|de|RBL
Stanis Idumbo|be|ASM
Marcel Wenig|de|SGE||||FCB
Baran Moğultay|de,tr|||||BVB
Ayman Kari|fr|PSG
Dennis Seimen|de|VFB
Charles Herrmann|de|BMG||||BVB
Tom Sanne|de|HSV
Yanis Massolin|fr|INT
Skelly Alvero|fr|SVW
Dženan Pejčinović|de|VFB,WOB||||FCB
Jakob Golz|de|||||HSV
Paris Brunner|de|ASM,BVB
Johannes Schenk|de|FCB
Shim Mheuka|gb-eng|CHE
Cédric Stoll|fr|ASM
Bent Andresen|de|HSV
Laurin Ulrich|de|VFB
Valon Zumberi|de|HSV
Falko Michel|de|||||BVB,VFB
Davino Knappe|de|||||VFB
Edwin Schwarz|de|||||FCB
Walter Krause|de|HSV
Klaus Santanius|de|S04
Sandro Plechaty|de|||||BVB,S04
José-Enrique Ríos Alonso|de,es|||||VFB
Felix Wienand|de|||||S04
Leon Deichmann|de|||||HSV
Jakob Bookjans|de|||||SGE
Dale Jennings|gb-eng|||||FCB,LIV
Álex Jiménez|es|ACM||||RMA
Fabian Hürzeler|de|||||FCB
Daniel Alabi|de|||||VFB
Daniel Batz|de|BMG
Daniel Cartus|de|LEV
Daniel Dziwniel|pl|||||SGE
Daniel Embers|de|BMG
Daniel Ernemann|de|||||FCB
George Ilenikhena|fr|ASM
Daniel Felgenhauer|de|BMG
Daniel Gunkel|de|||||SGE
Daniel Ischdonat|de|LEV
Tomas Galvez||||||MCI,TOT
Mehmet Ibrahimi|de|RBL
Daniel Mingrone|de|||||SVW
Daniel Sager|de|||||HSV
Pierre Ekwah|fr|||||CHE
Daniel Schumann|de|LEV
Daniel Vier|de,br|||||SGE,VFB
Daniel Ziebig|de|||||HSV
Daniel von der Bracke|de|||||LEV
Marco Aulbach|de|||||SGE
Danijel Prskalo|hr|||||S04
Danko Bošković|de|||||WOB
Semir Telalović|de|BMG
Franz Grigutsch|de|SGE
Moses Otuali|de|||||BVB,HSV,SGE,WOB
Dario Venitucci|it|JUV
Coli Saco|fr|NAP||||ACM
Álex Valle|es|||||BAR
Jermain Nischalke|de|||||BVB
Renato Veiga|pt|CHE,JUV
Tobias Steffen|de|||||LEV
David Herold|de|BMG||||FCB
Adedire Mebude||HSV||||MCI
Arnau Ortiz|es|ATM
Mamin Sanyang|de|||||FCB
Teoman Gündüz|de,tr
Hans Hauser|de|VFB
Felix Schiller|de|||||SVW
Jordan Majchrzak|pl|ROM||||VFB
Beatriz García|es|BAR
Shea Lacey|gb-eng|MUN
Francesco Camarda|it|ACM
Grant-Leon Ranos||BMG||||BVB,FCB
Yasmine Zouhir||RMA,ROM
Javi Fernández|es|FCB||||ATM
Fabian Ewertz|de|||||LEV
Christian Heide|de|SGE
David Montero|de|SGE
David Müller|de|||||LEV,S04
David Müller|de|||||S04,VFB
David Solga|de|||||BVB
Maxi Oyedele|pl|MUN
Peter Langer|de|LEV
Dario Gebuhr|de|SGE
Nicolai Remberg|de|HSV
Veit Stange|de|BMG||||VFB
Nacho Ferri|es|SGE
Niccolò Pisilli|it|ROM
Mehdi Loune|de|||||SGE
Dejan Janjatović|de|||||FCB
Kassoum Ouattara|fr|ASM
Michael Spies|de|BMG,HSV,VFB,WOB
Joane Gadou|fr|BVB,PSG
Saïmon Bouabré|fr|ASM
Robert Ramšak|de|RBL||||FCB
Almugera Kabar|de|BVB
Luca Stephenson|gb-eng|||||LIV
Oludare Olufunwa|gb-eng|||||LIV
Tidiam Gomis|fr|RBL
Kjell Wätjen|de|BVB
Denis Lapaczinski|de|||||S04,VFB
Denis Omerbegović|de|||||BVB
Denis Tahirović|hr|||||S04
Deniz Vural|de,tr|||||SGE
Gonzalo García|es|RMA
Taylan Bulut|de|S04||||LEV
David Odogu|de|ACM,WOB
Max Schmitt|de|FCB
Joan Tincrès|fr|ASM
Dennis Chessa|de|||||FCB
Dennis Riemer|de|WOB
Dennis Schmidt|de|||||LEV
Dennis Vogt|de|BVB||||S04
Denny Herzig|de|||||LEV
Pio Esposito|it|INT
Daniele Ghilardi|it|ROM
Lucien Hawryluk|de|||||BVB
Samuel Bamba|de|BVB
Felix Allgaier|de|||||S04
Manuel Ángel|es|RMA
Tarek Buchmann|de|FCB
Yannik Lührs|de|BVB
Mikey Moore|gb-eng|TOT
Anthony Pavlešić|hr|||||FCB
Harry Amass|gb-eng|MUN
Detlev Szymanek|de|S04
Nikolaos Chatzis|de|||||VFB
Jonas Kersken|de|BMG
Vitor Reis|br|MCI
Felipe Sánchez|ar|S04
David Jiménez|es|RMA
Nicolò Turco|it|||||JUV
Jens Jaschob|de|SVW
Mio Backhaus|de|SVW
Petar Sučić|hr|INT
Timon Burmeister|de|||||HSV,WOB
Ivan Mihaljević|hr|||||FCB
Nicolas Oliveira|de,es|HSV
Angelo Brückner|de|||||FCB
Max Scholze|de|||||FCB
Bryan Hein|de|HSV
Robin Velasco|de|||||HSV
Lasse Rosenboom|de|||||SVW
Daouda Beleme|de|||||HSV
Leon Fust|de|||||FCB
Tom Ritzy Hülsmann|de|FCB
Lorenzo Aguado|es|RMA
Afonso Moreira|pt|LEV
Leon Opitz|de|||||HSV,SVW
Max Finkgräfe|de|RBL||||BMG,BVB
Karl-Heinz Handschuh|de|VFB
Mattia Liberali|it|ACM
Benjamin Dibrani|de|||||FCB
Gideon Guzy|de|||||S04
Daniel Kyerewaa|de|S04
Joey Müller|de|S04
Michael Vitzthum|de|||||FCB,VFB
Jan Ziółkowski|pl|ROM
Heinz Libuda|de|HSV
Dieter Agatha|de|||||FCB
Dieter Allig|de|SGE
Dieter Bernhardt|de|||||FCB
Dieter Brefort|de|HSV
Brian Fariñas|es|BAR
Dieter Ferner|de|LEV
Steffen Meuer|de|||||BMG
Dieter Götz|de|S04
Dieter Kitzmann|de|SGE
Dieter Rudolf|de|SGE
Dieter Weinkauff|de|BVB
Dietmar Demuth|de|LEV
Dietmar Erler|de|BVB
Dietmar Grabotin|de|VFB
Dietmar Hirsch|de|BMG
Nathaniel Brown|de|FCB,SGE
Dietmar Schacht|de|S04
Tom Gaal|de|||||BMG,WOB
Martin Dausch|de|||||VFB
Fran González|es|RMA
Dirk Bakalorz|de|BMG,SGE
Dirk Caspers|de|||||BMG,S04
Dirk Flock|de|SVW
Dirk Hielscher|de|LEV
Davide Bartesaghi|it|ACM
Dirk Hupe|de|BVB
Dirk Schlegel|de|LEV,VFB
Bilal Nadir|fr|HSV
Dirk Wolf|de|BMG,SGE
Rodrigo Mendoza|es|ATM
Tyrique George|gb-eng|CHE
Marcus Ziegler|de|VFB
Lou Bogaert|fr|WOB
Uwe Leifeld|de|S04
Noah Ganaus|de|||||VFB
Hendry Blank|de|BVB||||LEV
Oliver Held|de|S04
Lukas Nottbeck|de|||||BVB,S04
Luca Raimund|de|VFB
Alfie Dorrington|gb-eng|TOT
Elias Baum|de|SGE
Tom Berger|de|SVW||||WOB
Tim-Justin Dietrich|de|S04,SVW
Enrique Lofolomo|de|||||BMG
Marco Wolf|de|||||LEV,VFB
Bilal Yalçınkaya|de,tr|||||HSV
Richard Meier|de|||||FCB
Per Lockl|de|||||BMG,VFB
Yannick Eduardo|nl|RBL
Jakob Sachse|de|||||RBL,S04
Daniel Yáñez|es|RMA
Maximilian Hennig|de|||||FCB
Kurt Rüger|de|||||FCB
Jan-Carlo Simić||ACM||||VFB
Maximilian Herwerth|de|VFB
Julian Kudala|de|||||VFB
Dennis Lütke-Frie|de|||||BVB,SVW
Jonas Bauer|de|||||SGE
Franz Roggow|de|||||BVB
Tiago Estêvão|de,pt|||||BMG,BVB,LEV
Domenico Sbordone|de,it|SGE||||FCB
Dominic Peitz|de|||||SVW
Mattis Daube|de|||||SVW
Dominik Jansen|de|||||BMG,S04
Micah Hamilton|gb-eng|MCI
Leon Sommer-Deiss|de|||||HSV,WOB
Dominik Rohracker|de|||||FCB
Stephen Kanu Famewo||SGE||||VFB
Ken Izekor|de|LEV
Fran Sol|es|||||RMA
Kofi Amoako|de|HSV,WOB
Sebastian Hornung|de|||||VFB
Luca Bazzoli|de,it|VFB
Maurice Krattenmacher|de|FCB
Max Lamby|de|||||S04
Christoph Siefkes|de|||||LEV
Andrea Natali|it|LEV||||ACM,BAR
Kauã Santos|br|SGE
Moritz Flotho|de|||||S04
Niklas Castelle|de|S04
Philipp Schulze|de|WOB
Antonin Cartillier|fr|ASM
Madi Monamay|be|LEV
Samuele Di Benedetto|de,it|VFB
Frank Böse|de|||||FCB
Jannik Hofmann|de|||||VFB
Ingo Schlösser|de|SGE||||LEV
Michael Okeke|gb-eng|||||MCI
Carlos Espí|es|RMA
Hans-Joachim Wagner|de|BVB||||S04
João Souza|br|TOT
Gentrit Limani|de|||||HSV,SGE
Bernd Schrage|de|BMG
Amara Nallo|gb-eng|LIV
Filippo Mane|it|BVB
Thomas Lässig|de|||||HSV
Gibson Adu|de|||||FCB
Noel Futkeu|de|SGE
Gabriel Marušić|hr|FCB
Tjark Scheller|de|||||S04
Alphadjo Cisse|it|ACM
Ingo Pickenäcker|de|BMG
Michael Guht|de|SGE
Manfred Bär|de|S04
Alexander Lorenz|de|SGE
Joel Imasuen||SVW||||S04
Renato Levy|de|SGE
Marko Mladenović|de|SGE
Mamadou Coulibaly|fr|ASM
Said El Mala|de||Saïd El Mala|||BMG
Peter Assion|de|VFB
Alejo Sarco|it,ar|BMG,LEV
Jesse Bisiwu|be|BAR
Suat Türker|de|||||FCB,VFB
Mathys Angély|fr|WOB
Nuha Jatta|de|RBL||||VFB
Lucas Michal|fr|ASM
Kurt Kremm|de|FCB
Bennit Bröger|de|WOB
Dubravko Kolinger|de,hr|||||VFB
Thorsten Ott|de|FCB
Markus Mohren|de|BMG
Marcel Rozgonyi|de|S04
Marek Trejgis|pl|HSV
Abdoul Koné|fr|RBL
Oliver Otto|de|VFB
Guido Della Rovere|it|||||FCB
Reigan Heskey|gb-eng|MCI
Michael Zepek|de|||||LEV
Nosa Edward Obaretin|it|NAP||||ACM
Adin Ličina|de|||||FCB,JUV
Noah Codjo-Evora|fr,pt|FCB
Siegfried Bronnert|de|SGE
Eckhard Deterding|de|SVW
Eckhard Müller|de|VFB
Fabio Baldé|de,pt|HSV
Kaden Amaniampong|de|||||VFB
Lukas Laupheimer|de|||||VFB
Benjamin Boakye|de|VFB
Tom Barth|de|||||VFB
Leon Reichardt|de|||||VFB
Rinto Hanashiro||||||SGE,VFB
Jakov Šuver|de,hr|||||VFB
Felix Paschke|de|HSV||||BVB
Elijah Scott|de|||||VFB
David Tritschler|de|||||VFB
Frederik Schumann|de|||||VFB
Karl-Heinz Borutta|de|WOB
Felix Meyer|de|||||RBL,S04
Uwe Greiner|de|LEV,VFB
Yannis Becker|de|||||SVW
Edson Rolando Silva Sousa|pt|TOT
Niklas Jessen|de|BVB||||FCB
Ben Hüning|de|||||BVB
David Lelle|de|BVB,RBL||||S04
Sebastian Bönig|de|||||FCB
Paul Pöpperl|de|||||S04
Emmanuel Gyamfi|de|S04
Mika Hanraths|de|||||BMG,S04
Moussa Cissé|fr|||||PSG,VFB
Michael Parensen|de|||||BVB
Florencia Quiñones|ar|BAR
Aboubaka Soumahoro|fr|HSV||||PSG
Robin Schuster|de|||||VFB
Lukas Frenkert|de|||||S04
Klaus-Dieter Jank|de|SVW,VFB
Viggo Gebel|de|RBL
Raul Paula|de,pt|||||VFB
Edwin Westenberger|de|SGE
Jack Fletcher|gb-eng|MUN||||MCI
Alexandre Azevedo|de,pt|||||VFB
Timo Schlieck|de|RBL||||BVB
Egon Flad|de|S04||||VFB
Egwin Wolf|de|BVB
Yannick Kakoko|de|||||FCB
Judit Pujols||BAR,WOB
Ismail Harnafi|de|||||BMG
Chuki|es|SVW
Kelsey Owusu|de|||||HSV,S04
Tim Köhler|de|RBL||||VFB
Ousmane Diallo|es|||||BVB
Costantino Favasuli|it|NAP
Gavin Didzilatis|de|||||HSV
Samuele Inácio|it|BVB
Kaan İnanoğlu|tr|||||SGE
Tino Kaufmann|de|||||RBL,VFB
Max Grüger|de|S04
Hans Jörg|de|FCB
Jürgen Radschuweit|de|LEV
Ndriqim Halili|de|||||HSV,VFB
Massimo Filardi|it|NAP
Filimon Gerezgiher|de|||||VFB
Roman Grill|de|FCB
Ayodele Thomas|nl|RBL
Marcus Rabenhorst|de|||||HSV
Francis Onyeka|de|LEV
Mauro Zalazar|es,uy|S04
Jahmai Simpson-Pusey|gb-eng|MCI
Alberto Costa|pt|JUV
Thorsten Walther|de|VFB
Jakob Zickler|de|||||BMG,BVB
Otto Stange|de|HSV
Fred-Werner Bockholt|de|LEV
Michael Böhnke|de|SVW
David Preu|de|||||VFB
Maurice Boakye|de|||||HSV,VFB
Farid Alfa-Ruprecht|de|LEV,MCI||||HSV
Faik Sakar|de,fr|RBL
Efe Korkut|tr|||||VFB
Jonah Husseck|de|||||BVB
Mirza Ćatović|de|VFB||||BAR
Manuel Braun|de|WOB
Kurt Ritter|de|SGE
Nick Cherny|de|||||BVB
Niklas Swider|de|||||BMG
Robinio Vaz|fr|ROM
Emre Aydınel|de,tr|||||BVB
Behar Neziri|de|||||FCB
Mario Pokar|de|||||SGE
Ebu İş|de,tr|SGE
Luca Erlein|de|LEV
Irune Dorado||RMA||||ATM
Aljoscha Hyde|de|||||SVW
Landon Emenalo|gb-eng|CHE||||ASM
Wisdom Mike|de|FCB||||BMG
Joel Agyekum|de|HSV
Rainer Behrends|de|WOB
Patrick Schorr|de|||||SGE
Ekrem Engin|de,tr|||||BMG
Nils Ramming|de|||||SGE
Zaid Tchibara||S04||||LEV
Elard Ostermann|de|HSV
Valentin Herr|de|LEV
Vivienne Lia||ARS,SGE
Karl Berger|de|VFB
Peter Remmert|de|S04
Elia Soriano|de,it|||||SGE
Emanuel Centurión|ar|VFB
Harald Krämer|de|SGE
Noah Pesch|de,hr|BMG||||LEV
Víctor Valdepeñas|es|RMA
Silvia Cristóbal|es|RMA
Tidiane Touré|de,fr|S04
Ilies Belmokhtar|fr|ASM
Frank Nouble|gb-eng|||||CHE
Joachim Jüriens|de|SGE
Ender Konca|tr|SGE
Alisson Santos|br|NAP
Kauã Prates|br|BVB
Alessandro Romano|it|ROM
Enrico Gaede|de|BMG
Raphael Ott|de|||||S04
Karim Affo|de|||||BMG
Cassiano Kiala|de|FCB
Mathys Detourbet|fr|ASM,MCI
Luca Reggiani|it|BVB
Jannik Sommer|de|||||SGE
David Santos Daiber|de,pt|FCB
Florian Pflügler|de|||||FCB
Erdal Akdarı|de,tr|||||HSV
Stanislav Fehler|de|||||BVB,S04
Guido Erhard|de|WOB
Stefan Simon|de|||||SGE
Erich Seckler|de|LEV
Antonio Vergara|it|NAP
Jakub Zieliński|pl|WOB
Salim Musah|de|SVW
Wesley Adeh|de|SVW
Mick Schmetgens|de|SVW
Joyeux Masanka Bungi|be|RBL||||VFB
Hannes Hermann|de|||||HSV
Robin Littig|de|||||VFB
Vitalie Becker|de|S04
Mertcan Ayhan|de,tr|S04
Florian Hellstern|de|VFB
Julian Lüers|de|||||VFB
Kenny Freßle|de|||||VFB
Phil Beckhoff|de|||||BMG,S04
David Hummel|de|||||VFB
Pol Calvet|es|||||BAR
Lauri Penna|de|||||VFB
Ernst Abbé|de|SGE
Maycon Cardozo|br|FCB
Oskar Wójcik|pl|SVW
Wael Mohya|de|BMG
Joshua Eze|de|LEV
Destiny Elimoghale|it|||||JUV
Ernst Savkovic|de|BVB
Persis Oteng||RBL||||TOT
Mudaser Sadat|de|||||FCB
Pape Cabral|fr|ASM
Younes Ebnoutalib|de|SGE
Mathis Jangéal|fr|PSG
André Luiz|br|NAP
Jorge Cestero|es|RMA
Magnus Dalpiaz||ACM||||FCB
Dennis Duah|de|||||HSV
Dimitrie Deumi-Nappi|de|||||BMG
Tim van der Leij|nl|||||VFB
Jan Urbich|de|BMG
Mark Müller|de|||||SGE
Jeremiah Mensah|de|LEV
Paul Scholl|de|||||FCB
Mika Wallentowitz|de|S04||||SVW
Jannic Ehlers|de|||||SVW
Robert Deziel Jr.||||||FCB,RMA
Tobias Weigel|de|||||SGE
Marc Schnier|de|||||BVB
Jan Bürger|de|WOB
Marvin Dills|de|SGE
Steffen Korell|de|BMG
Samba Konaté|fr|RBL
Joshua Endres|de|||||RBL
Jesse Derry|gb-eng|CHE
Tyler Fletcher||MUN||||MCI
Alexander Staff|de|SGE
Deniz Ofli|de,tr|FCB
Filip Pavić|de,hr|FCB
Tim Binder|de|FCB
Montrell Culbreath|de|LEV
Naiara Sanmartín||RMA||||ATM
Jacob Devaney|gb-eng|||||MUN
Queran Verset|fr|||||PSG
Daniel Mesonero|es|RMA
Konstantin Gerhardt|de|||||BMG
Davis Asante|de|||||SVW
Otávio|br|SGE
Louis Lemke|de|HSV
Shafiq Nandja|de|HSV
Evangelos Nessos|de|||||LEV
Thomas Kloss|de|SGE
Ulf-Volker Probst|de|WOB
Kushtrim Asallari|de|||||BMG
Karl-Heinz Brücken|de|BVB,LEV
Jascha Brandt|de|||||SVW
Francis Bugri|de|BVB
Samuel Nibombé|be|ASM
Fousseny Doumbia|de|SGE
Max Mergner|de|||||FCB
Eryk Grzywacz|pl|WOB
Steffen Menze|de|SGE
Hermann Rülander|de|SVW
Fabian Aupperle|de|||||VFB
Fabian Broghammer|de|||||SGE,VFB
Fabian Bröcker|de|||||HSV
Fabian Hergesell|de|||||LEV
Fabian Weiß|de|||||VFB
Jannik Löhden|de|||||SVW
Fahri Akyol|de,tr|||||HSV
Paulo Fritschi|de|||||VFB
Thomas Rathgeber|de|||||S04
Falk Schindler|de|||||HSV
Thomas Zechel|de|LEV,S04
Jerik von der Felsen|de|||||VFB
Phil Halbauer|de|||||S04
Niko Iličević|de,hr|SGE
Sofie Junge Pedersen||INT,JUV
Fatih Candan|de,tr|||||S04
Sankhoun Diawara|fr|ACM
Ilane Touré|fr|ASM
Floyd Samba|de,gb-eng|MCI
Tony Reitz|de|||||BMG,BVB
Kevin Manthey|de|||||SVW
Antonijo Janjić|de,hr|||||VFB
Max Dombrowka|de|||||FCB
Felice Vecchione|de,it|||||VFB
Mattis Hoppe|de|||||VFB
Jan Leszczyński|pl|BMG
Ferdinand Heidkamp|de|BVB
Raif Adam|de|||||HSV
Vincenzo Onofrietti|de,it|||||BVB,S04
Jonas Feddersen|de|||||BVB
Florian Hinterberger|de|LEV
Luca Podlech|de|S04
Luca Vozar|de|S04
Ertuğrul Yiğit|de,tr|VFB
Paul Erevbenagie|de|SVW
Robert Brace|gb-eng|TOT
Louis Kolbe|de|||||SGE
Oliver Rölke|de|||||VFB
Luca Berreth|de|||||VFB
Yannick Michaelis|de|||||BMG
Ouassim Karada|de|||||SGE
Alex Watson|gb-eng|LIV
Stefan Siedschlag|de|||||HSV
Taycan Etçibaşı|de,tr|||||BVB,S04
Justin Janitzek|de|||||FCB,VFB
Jung In-gyom||||||BMG,LEV,S04
Jannis Boziaris|de|||||VFB
Emanuele Lulli|it|ROM
Jeremiaha Maluze|de|SGE
Marius Duhnke|de|||||FCB
Mathieu Nguefack|de|BMG
Fritz Fleck|de|BMG||||BVB
Enis Redzepi|de|||||VFB
Wesley Schenk|de|FCB
Manfred Dubski|de|S04
Safouane Benzahra|nl|ASM
Omar Sillah|de|||||HSV
Anis Soubeir|fr|ASM
Alexander Guiddir|de|||||S04
Kian Speidel|de|||||VFB
Noelia Llamas||RMA||||ATM
Claudia de la Cuerda||RMA||||ATM
Collin Schramm|de|||||VFB
Candela Rodríguez||RMA||||ATM
Bojan Potnar|de|||||S04
Peter Reinhardt|de|||||VFB
Finn Holsing|de|||||SVW
Hubert Windsperger|de|FCB
Holger Wehlage|de|SVW
Jason Bissi Mouelle|de|HSV
Kenny Schmidt|de|||||SVW
Deli Hajdini|de|||||VFB
Theodor Rieländer|de|BVB,LEV
Manfred Burghartswieser|de|FCB
Kilian Sauck|de|||||BMG
Yannick Tonye|de|||||S04
Michael Hecht|de|FCB
Niko Horvat|hr,be|||||BMG
Jan-Luca Riedl|de|BVB||||BMG
Anas Slimani|de|||||BMG
Janina Haye|de|HSV
Sebastian Wolf|de|||||VFB
Jannes von Diczelski|de|HSV
Lukas Bornschein|de|||||HSV
Melvin Gomes|fr|ASM
Florian Brügmann|de|||||HSV
Florian Müller|de|||||FCB
Florian Weichert|de|HSV
Uwe Brunn|de|BMG
Herbert Stöckl|de|FCB
Thomas Herbst|de|BMG,FCB
Julian Leist|de|||||FCB
Paul Holz||BVB,S04
Francesco Volpe|it|JUV
Francis Hédoire|fr|PSG
Wolfgang Reichel|de|S04
Klaus Funk|de|SGE,SVW,VFB
Frank Elser|de|VFB
Frank Gerster|de|FCB,SGE
Frank Klobke|de|SVW
Frank Lehmann|de|||||SGE,VFB
Frank Löning|de|||||SVW
Frank Posch|de|VFB
Frank Saborowski|de|LEV
Frank Schön|de|S04
Frank Wiblishauser|de|FCB
Frank Würzburger|de|SGE
Thomas Richter|de|||||VFB
Franz Hiller|de|SVW
Franz Krauthausen|de|FCB,S04
Jörg Hoßbach|de|HSV,WOB
Rainer Rühle|de|VFB
Irsen Latifovic|de|VFB
Werner Habiger|de|VFB
Fred Klaus|de|HSV
Muhittin Bastürk|de,tr|||||BMG
Friederike Repohl||LEV,WOB
Friedhelm Schütte|de|S04
Sascha Boller|de|||||SGE,VFB
Marco Calamita|it|||||VFB
Mona Lohmann||BMG,SVW
Maximilian Güll|de|||||BVB
Volkan Okumak|de,tr|||||LEV
Friedrich Wagner|de|S04
Marius Müller|de|||||SGE
Horst Schauß|de|FCB
Tobias Haitz|de|||||LEV
Michael Molata|de|HSV
Klaus Hopfstock|de|BMG
Matthias Örüm|de|||||SGE
Lucas Gafarot|es|||||BAR
David Costas|es|BAR
Udo Schrötter|de|||||VFB
Dennis Wegner|de|||||SVW
Fabian Franke|de|RBL||||HSV
Holger Ballwanz|de|HSV,WOB
Michael Stuckmann|de|||||BMG
Burak Altıparmak|de,tr|||||WOB
Danilo Dittrich|de|||||WOB
Guido Kopp|de|BMG
Timo Letschert|nl|HSV
Josipa Bokanović|hr|||||LEV
Dominik Nothnagel|de|||||BVB,VFB
Hauke Wahl|de|WOB
Venus El-Kassem||LEV,SVW
Werner Grau|de|S04
Ralf Haub|de|SGE
Holger Brügmann|de|WOB
Werner Ipta|de|FCB,S04
Rudolf Krätschmer|de|BMG
Thomas Siewert|de|S04
Norbert Hönnscheidt|de|SGE
Kathrin Längert|de|FCB
Georg Bogeschdorfer|de|FCB
Peter Kleeschätzky|de|WOB
Tim Albutat|de|S04
Georg Metzger|de|||||FCB
Robert Schick|de|||||WOB
Christian Hofmeister|de|HSV
Wolfgang Kampf|de|HSV
Helmut Heeren|de|BVB
Julius Biada|de|||||LEV,S04
Jörg Bach|de|HSV
Gerald Klews|de|||||HSV
Thiago Rockenbach|br|RBL||||SVW
Gerd Kasperski|de|BVB,S04
Gerd Klier|de|HSV
Gerd Peehs|de|BVB
Manfred Kempers|de|BMG
Erik Zenga|de|||||LEV
Sven Kreyer|de|||||LEV
Shkëmb Miftari|de|||||S04,VFB,WOB
Horst Freund|de|BVB
Gerhard Wörn|de|VFB
Alexander Caspary|de|SGE
Ronny Hebestreit|de|||||FCB
Franck Honorat|fr|BMG
Gerrit Wegkamp|de|||||FCB,S04
Jürgen Stars|de|HSV
Alexander Thamm|de|||||S04
Helmut Huttary|de|VFB
Gianluca Marzullo|de,it|||||LEV
Claus-Dieter Kröger|de|HSV
Erwin Jung|de|SVW
Walter Pradt|de|||||SGE
Gilberto|es,it,pt
Markus Lösch|de|SGE
Giovanni Cannata|it|||||LEV
Giovanni Speranza|it|SGE
Fritz Kress|de|FCB
Tammo Harder|de|||||BVB,S04
Nick Weber|de|||||BVB
Giuseppe Catizone|de,it|VFB
Javier Noblejas|es|||||RMA
Gökan Lekesiz|de,tr|||||BMG
Giuseppe Pisano|de,it|||||BMG,S04
Mike Barten|de|SVW
Günther Weiß|de|FCB
John Thöle|de|||||SVW
Julian Derstroff|de|||||BVB
Günter Schlipper|de|S04
Uwe Koschinat|de|WOB
Marco Weißhaupt|de|HSV
Til Bettenstaedt|de|S04
Vittorio Caporale|it|NAP
Marco Capparella|it|NAP
Thomas Kläsener|de|RBL,S04
Marcel Schuon|de|||||VFB
Ralf Augustin|de|BVB
Marcel Großkreutz|de|||||BVB
Guido Hoffmann|de|BMG,LEV
Guido Koltermann|de|WOB||||LEV
Gunnar Weiß|de|VFB
Jürgen Weber|de|BVB,SVW
Stefan Meissner|de|WOB
Günter Drews|de|LEV
Günter Eisele|de|VFB
Günter Pangerl|de|LEV
Günther Michl|de|FCB
Sebastian Huke|de|||||WOB
Günther Rybarczyk|de|FCB
Manuel Bölstler|de|||||VFB
Michael Kroninger|de|S04
Josef Hofmeister|de|BVB,SGE
Uwe Igler|de|S04
Eren Taskin|de|||||S04
Gert Girschkowski|de|HSV
Florent Mollet|fr|S04
Ulrich van den Berg|de|S04
Karsten Oswald|de|||||FCB
Gerhard Schrader|de|WOB
Manfred Schnalke|de|VFB
Thorsten Tönnies|de|||||SVW
Manuela Zinsberger||BVB,FCB
Philipp Serrek|de|||||BVB
Sven Michel|de|||||BMG,BVB
Otis Breustedt|de|||||SVW
Erich Schmeil|de|||||FCB
Fabian Burdenski|de|||||SVW
Mark Redl|de|||||BVB
Hans-Gerd Schildt|de|BVB,SVW
Hans-Heinrich Pahl|de|WOB
Hans-Joachim Andree|de|BVB,SGE
Hans-Joachim Weller|de|VFB
Hans-Jürgen Bargfrede|de|SVW
Hans-Jürgen Brunner|de|WOB
Timo Hammel|de|||||VFB
Hans-Jürgen Wittfoht|de|VFB
Hans-Peter Boy|de|SGE
Hans-Werner Grünwald|de|FCB
Bernd Bressem|de|HSV,WOB
Alban Wüst|de|S04
Bernd Krumbein|de|WOB
Christian Mauersberger|de|||||S04
Dieter Strauß|de|HSV
Dirk Klinge|de|||||VFB
Dirk Lellek|de|SVW
Nando|br|HSV
Frank-Michael Schonert|de|LEV
Frank Ockert|de|WOB
Friedhelm Frenken|de|BMG
Friedhelm Strzelczyk|de|LEV
Hans Lindemann|de|SGE
Georg Lechner|de|SGE
Hans Meisel|de|FCB
Helmut Gabriel|de|S04
Horst Blechinger|de|S04
Kevin Langley|gb-eng|MCI
Hans-Jürgen Offermanns|de|BMG,SVW
Hans-Jürgen Scheinert|de|LEV
Hans-Werner Kremer|de|HSV
Julian Schauerte|de|||||LEV
Jan Hammes|de|||||BMG
Jens Bochert|de|HSV
Josef Lechler|de|FCB
Jörg Nowotny|de|LEV
Jürgen Boduszek|de|BVB
Jürgen Dringelstein|de|HSV
Jürgen Dudda|de|WOB
Jürgen Papies|de|LEV,SGE
Jürgen Suchanek|de|WOB
Karl-Friedrich Wessel|de|SVW
Karl-Heinz Henke|de|BVB
Klaus Brakelmann|de|BVB
Klaus Fock|de|HSV
Klaus Rütten|de|SVW
Kodjovi Koussou|de|||||FCB
Hans Schulz||HSV,SVW
Marcel Kandziora|de|||||BVB
Hans Werner Moser|de|HSV
Lothar Böhm|de|SVW
Lothar Dittmer|de|HSV
Manfred Wasner|de|HSV
Ralf Becker|de|LEV||||VFB
Marko Schröder|de|LEV
Markus Kolke|de|SVW||||SGE
Marvin Stefaniak|de|WOB
Maximilian Oesterhelweg|de|||||SGE
Michael Frech|de|||||HSV
Michel Feuillerat|fr|ASM
Mike Kahlhofen|de|SGE
Niklas Dams|de|||||BMG,BVB
Norbert Starzak|de|SVW
Oswald Semlits|de|BVB
Patrick Mainka|de|||||BVB,SVW
Rainer Borgmeier|de|S04
Rainer Dörr|de|SGE
Reiner Edelmann|de|S04
Rinik Carolus|de|||||HSV
Robert Pötzschke|de|HSV
Robin Himmelmann|de|||||S04
Rudolf Schmidt|de|FCB
Sascha Samulewicz|de|||||BVB
Harald Beck|de|VFB
Harald Ebertz|de|VFB
Harald Kohr|de|VFB
Harald Preuß|de|VFB
Siegbert Feghelm|de|SGE
Thomas Lander|de|S04
Thorsten Rohwer|de|||||SVW
Urban Klausmann|de|SVW
Uwe Dreyer|de|SVW
Uwe Höfer|de|S04
Walter Plaggemeyer|de|SVW
Walter Szaule|de|BVB
Willi Götz|de|SVW
Wolfgang Lüttges|de|LEV
Harry Gniech|de|LEV
Robert Glatzel|de|HSV,WOB
Stefan Dinauer|de|FCB
Hartmut Konschal|de|SVW
Kylian Hazard|be|||||CHE
Kenan Karaman|tr|S04||||VFB
Marianela Szymanowski|ar|ATM
Jörg Kaessmann|de|BMG
Kai Bruckmann|de|S04
Thomas Brechler|de|||||WOB
Daniel Ripic|hr|||||VFB
Stefan Hoffmann|de|||||BMG,BVB
Patrick Schmidt|de|||||S04,VFB
André Mandt|de|||||LEV
Markus Schwiderowski|de|BVB,S04
Dawid Kownacki|pl|SVW
Oliver Dittberner|de|||||HSV
Ralf Bulang|de|||||SVW
Heinz-Dieter Lömm|de|S04
Heinz-Josef Koitka|de|HSV,SGE
Heinz-Werner Eggeling|de|BVB
Heinz Tochtermann|de|VFB
Heinz Wittmann|de|BMG
Daley Sinkgraven|nl|LEV
Helmut Gulich|de|SGE
Hendrik Liebers|de|||||LEV
Lee Grant|gb-eng|MUN
Herbert Demange|de|S04
Herbert Meyer|de|BVB,SVW
Sebastian Hille|de|||||BVB
Herbert Schröder|de|FCB,SVW
Hermann-Dieter Bellut|de|SGE,WOB
Hermann Lindner|de|VFB
Serkan Göcer|de|||||S04
Hervenogi Unzola|de|||||BVB,LEV
Jörn Neumeister|de|||||BVB
Johannes Rahn|de|||||VFB
Markus Kullig|de|WOB
Michael Wenczel|de|SGE
Jörg Wolff|de|VFB
Hayley Raso||MCI,RMA,SGE
Demi Stokes|gb-eng|MCI
Virginia Torrecilla|es|ATM,BAR
Gorka Unda|es|||||RMA
Ellis Plummer|gb-eng|||||MCI
Holger Aden|de|LEV
Holger Anthes|de|SGE
Holger Gehrke|de|S04
Holger Hiemann|de|HSV,WOB
Holger Stein|de|HSV
Thorsten Kohn|de|HSV,WOB
Timmy Thiele|de|||||BVB,S04,SVW
Werner Biskup|de|LEV
Horst-Werner Schlierer|de|VFB
Horst Haug|de|VFB
Horst Knauf|de|LEV
Horst Mühlmann|de|S04
Raphael Schaschko|de|VFB
Dieter Tippelt|de|HSV,SVW
Heribert Dittrich|de|S04
Waldomir Pacheco Buca|br|HSV
Hubert Clute-Simon|de|S04
Hubert Schöll|de|HSV
Hugo Dausmann|de|SVW
Sören Pirson|de|BVB
Michael Bochtler|de|VFB
Alessandro Caruso|de|||||VFB
René Lewejohann|de|||||S04
Michael Habryka|de,pl|WOB||||SVW
Peter Martin|de|||||BVB
Markus Krauss|de|||||VFB
Kevin Schulze|de|||||WOB
Ulrike Schmetz|de|FCB
Nahikari García|es|RMA
Joachim Trautmann|de|WOB
Marco Küntzel|de|BMG
Michael Wollitz|de|S04
Ivan Paurević|de,hr|||||BVB
Ingo Peter|de|BVB
Katarzyna Kiedrzynek|pl|PSG,WOB
Sven Schimmel|de|||||VFB
Lars Schlichting|de|||||HSV
Ralf Obermüller|de|VFB
Gerrit Nauber|de|||||LEV
Uwe Eckel|de|HSV
Jürgen-Michael Galbierz|de|S04
Norbert Ivangean|de|FCB
Sascha Wolf|de|S04
Isabelle Linden|de|LEV
Tobias Pachonik|de|||||S04
Issam Aledrissi||||||BVB,S04
Ivan Ćosić|hr|||||FCB,SGE,VFB
Mario Klinger|de|S04
Walter Hohnhausen|de|BVB
Saša Janić|de,hr|VFB
Jacek Dembiński|pl|HSV
Marc Beckers|de|BMG
Thomas Hagn|de|||||FCB,VFB
Thomas Eichin|de|BMG
Jakob Dallevedove|de|||||S04
Shergo Biran|de|||||WOB
Ralf Schmitt|de|SGE
Thomas Vogel|de|BMG,HSV
Jan-André Sievers|de|||||HSV
Jan Fießer|de|||||S04,SGE
Jan Mauersberger|de|FCB
Jan Schanda|de|WOB
Alexander Schwolow|de|S04
Claus Vogler|de|HSV
Siegfried Köstler|de|BVB
Markus Beierle|de|SGE||||VFB
Jean-Pierre de Keyser|de|LEV
Jens-Peter Fischer|de|HSV
Jens Bäumer|de|BMG
Jens Rasiejewski|de|SGE||||VFB
Michael Künast|de|SGE
Jerome Assauer|de|||||BMG
Pierre Dell’Oste|fr|ASM
Jesús Brenes|es|||||ATM
Matías Cenci|it,ar|||||ATM
Joachim Benfeld|de|FCB
Joachim Gehrmann|de|BMG
Joachim Schwabe|de|||||VFB
Joachim Weber|de|SGE
Wolfgang Vöge|de|BVB,LEV
Reinhold Daschner|de|FCB
Jonas Deumeland|de|||||WOB
Jonas Erwig-Drüppel|de|||||S04
Jonas Grüter|de|||||SGE
Jonas Strifler|de|||||S04
Markus Elmer|de|LEV,VFB
Marcus Hoffmann|de|RBL
Julian Grundt|de|||||SVW
Julian Loose|de|||||S04
Christoph Hanses|de|SVW
Timur Temeltaş|tr|||||LEV
Raffael Tonello|it|||||SGE
Jörg Albracht|de|S04
Jörg Bergen|de|||||FCB
Jörg Jung|de|BMG
Jörg Sauerland|de|BVB
Markus Oberleitner|de|FCB
Jörn Schmiedel|de|||||VFB
Jörn Wemmer|de|||||WOB
Jürgen Ey|de|FCB||||SVW
Jürgen Fleer|de|BMG
Jürgen Friedrich|de|SGE
Jürgen Marek|de|FCB
Jürgen Mössmer|de|||||SGE
Jürgen Prange|de|VFB
Jürgen Rollmann|de|SVW
Jürgen Rynio|de|BVB
Jürgen Schmid|de|||||FCB
Jürgen Täuber|de|S04
Klaus Beckfeld|de|BVB
Udo Mai|de|S04
Kai-Bastian Evers|de|||||BVB
Kai Achilles|de|||||SVW
Kai Gehring|de|||||VFB
Kai Steffen|de|HSV
Thomas Krisp|de|BMG
Roger Roebben|be|BMG
Chioma Ubogagu|gb-eng|ARS,RMA,TOT
Karin Danner|de|FCB
Riccardo Baich|de|HSV
Karl-Heinz Lappe|de|||||FCB
Karl-Heinz Wohland|de|FCB
Karl Darlow|gb-eng|MUN
Karl Deuerling|de|FCB
Christian Derflinger||||||FCB,HSV
Abner Felipe|br|||||RMA
Laurynas Kulikas|de|||||HSV
George Kelbel|de|||||HSV
Marcel Deelen|de|||||BVB
Philip Hauck|de|||||WOB
Karl Schneider|de|FCB
Karlheinz Meininger|de|SVW
Karsten Fischer|de|WOB
Thomas Kurz|de|||||FCB
Ralf Faber|de|SVW
Peter Woldmann|de|HSV
Kathleen Radtke|de|MCI
Katja Schroffenegger|it|FCB,INT,LEV
Tim Petersen|de|||||HSV
Kevin Artmann|de|||||FCB,SVW
Nils Bahr|de|HSV
Kevin Möhwald|de|SVW
Kevin Scheidhauer|de|WOB||||S04
Walace|br|HSV
Kim Falkenberg|de|||||LEV
Bernd Eufinger|de|SGE
Andreas Fehse|de|LEV
Özkan Gümüş|tr|HSV
Pascal Reinhardt|de|||||FCB
Simon Kranitz|de|||||VFB
Christoph Zimmermann|de|||||BMG,BVB
Fabian Eisele|de|||||VFB
Klaus-Dieter Bone|de|||||FCB,S04
Klaus Amrath|de|BMG
Klaus Basten|de|||||BMG
Klaus Berge|de|S04
Klaus Klein|de|FCB
Klaus Mirwald|de|VFB
Klaus Perfetto|de|VFB
Klaus Senger|de|S04
Klaus Walleitner|de|FCB
Luca Dürholtz|de|||||LEV
Dennis Erdmann|de|||||S04
Thomas Kraus|de|||||BMG
Jean-Luc Dompé|fr|HSV
Erik Wille|de|||||SGE
Raif Husić|de|FCB,SVW
Timo Brauer|de|||||HSV,S04
Daniel Wein|de|||||FCB
Wilfried Feldhaus|de|SVW
Matt Crooks|gb-eng|||||MUN
Alexander Ogrinc|de|||||VFB
Alexander Mühling|de|||||BMG,LEV
Bentley Baxter Bahn|de|||||HSV
Tiziano Polenghi|it|INT
Markus Osthoff|de|BMG
Denis Streker|de|||||SGE
Jennifer Martens||SVW,WOB
Michael Kessel|de|||||BMG
Philip Türpitz|de|||||S04
Reagy Ofosu|de|||||HSV
Ronald Feuerhahn|de|WOB
Rupert Gerl|de|BVB
Mohamed El-Bouazzati|de|||||BVB
Nico Knystock|de|||||BVB
Olivier Caillas|de,fr|||||S04
Maximilian Mehring|de|||||SGE
Alex Greenwood|gb-eng|MCI
Wolfgang Sühnholz|de|FCB
Thomas Walter|de|||||VFB
Wolfgang Matz|de|WOB
Stefan Frühbeis|de|||||FCB
Timothée Kolodziejczak|fr,pl|BMG,S04
Cihan Kaptan|de,tr|||||BVB,LEV
Norman Theuerkauf|de|||||SGE,SVW
Uwe Bracht|de|SVW
Christian Pospischil|de|||||BMG,SGE
Kristin Demann|de|FCB,WOB
Kristoffer Andersen|be|||||BMG
Norbert Ziegler|de|LEV
Sebastian Albert|de|RBL
Uwe Klein|de|WOB
Markus Reiter|de|BMG
Marco Kostmann|de|||||HSV
Siegfried Grams|de|BMG,S04
Jürgen Welp|de|S04
Antonio Barreca|it|ASM
Markus Gröger|de|||||SGE
Markus Kurth|de|LEV
Michele Rizzi|de,it|||||VFB,WOB
Patrick Pflücke|de|||||BVB
Robert Frese|de|SVW
Peter Stichler|de|S04
Tolcay Ciğerci|de,tr|HSV||||WOB
Leah Williamson|gb-eng|ARS
Lena Petermann|de|HSV,SVW
Marinko Miletić|de,hr|||||BMG
Leonhard Haas|de|||||FCB,HSV
Hans-Peter Gummlich|de|HSV
Peter Haak|de|SVW
Holger Haltenhof|de|HSV
Heiko Racky|de|SGE
Lucas Scholl|de|FCB
Thomas Stratos|de|HSV
Franz Pfanne|de|||||BVB
Björn Pistauer|de|SGE
Dieter Ungewitter|de|SGE||||VFB
Tjorben Uphoff|de|||||S04,SVW
Willi Hölzgen|de|LEV
Robert Bauer|de|SVW
Ivan Provedel|it|INT
Benjamin Kirchhoff|de|||||SGE,VFB
Boubacar Barry|de|||||SVW
Melike Pekel|tr|FCB,PSG
Sascha Eichmeier|de|||||LEV
Dimitrios Ferfelis|de|||||SVW
Lothar Schämer|de|SGE
Lothar Skala|de|SGE
Arvid Rinast|de|||||WOB
Nicolas Jüllich|de|||||FCB
Luka Tankulic|de|||||BVB,WOB
Lukas Kiefer|de|||||VFB
Lutz Schwerinski|de|WOB
Waldemar Slomiany|de,pl
Willi Marzok|de|LEV
Alicilio Pinto Silva Junior|br|||||RMA
Mahir Savranlıoğlu|tr|||||S04
Malte Beermann|de|||||SVW
Manfred Günther|de|VFB
Manfred Seifert|de|FCB
Manfred Wirth|de|SGE
Manuel Hegen|de|||||VFB
Manuel Lenz|de|||||S04
László Bénes||BMG,HSV
Manfred Pomp|de|LEV
Marc Heider|de|||||SVW
Marc Heitmeier|de|||||BVB
Marc Pfitzner|de|||||SVW
Marc Rzatkowski|de|S04
Marcel Reichwein|de|||||LEV,WOB
Marcel Sökler|de|||||VFB
Marco Grüttner|de|||||VFB
Marco Höferth|de|||||FCB
Marco Löring|de|||||BVB
Marco Neppe|de|||||SGE
Marco Quotschalla|de|S04||||LEV
Marcus Mlynikowski|de|||||SVW
Marcus Piossek|de,pl|||||BVB
Marcus Steegmann|de|BVB||||HSV
Marie-Louise Eta||HSV,SVW
Mario Bäger|de|||||BMG
Mario Erb|de|||||FCB
Mario Hohn|de|||||VFB
Mario Kontny|de|SVW
Mario Neunaber|de|||||SVW
Mario Tolkmitt|de|LEV
Mario Wildmann|de|VFB
Marion Wilmes|de|HSV
Mark Römer|de|||||VFB
Marko Kück|de|HSV
Markus Hausweiler|de|BMG
Markus Hayer|de|||||LEV
Markus Kaya|de|S04
Markus Pazurek|de|||||BMG,VFB
Marta Corredera|es|ATM,BAR,RMA
Martin Fritz|de|VFB
Martin Groth|de|HSV
Martin Przondziono|de|SVW
Martin Stahlberg|de|||||HSV
Martin Wildgruber|de|FCB
Massimo Cannizzaro|de|||||HSV
Massimo Ornatelli|it|||||BVB
Mathias Schipper|de|S04
Matthias Brücken|de|LEV
Matthias Dworschak|de|SGE
Matthias Zimmermann|de|||||FCB
Michaël Murcy|fr|||||PSG
Maurice Müller|de|||||S04
Max Wegner|de|||||SVW
Maximilian Watzka|de|RBL
Axel Noruschat|de|SVW
Michael Aničić|de|SGE
Michael Blättel|de|SGE
Michael Dahms|de|HSV
Claus-Peter Zick|de|SGE
Dennis Engelman|de|||||LEV
Michael Hertwig|de|FCB
Frank Glaß|de|LEV
Michael Jakobs|de|S04
Michael Jürgen|de|SVW
Burak Çamoğlu|de,tr|||||BVB
Michael Klauß|de|||||VFB
Michael König|de|SGE
Michael Lerchl|de|RBL||||FCB
Hans-Peter Kirchwehm|de|S04
Hubert Makel|de|LEV
Michael Oelkuch|de|VFB||||FCB,SVW
Michael Ohnesorge|de|||||S04
Michael Opitz|de|S04
Michael Oscislawski|de,pl|||||BVB
Michael Probst|de|FCB
Michael Prus|de|S04
Michael Rechner|de|||||HSV
Michael Rundio|de|VFB
Andaç Güleryüz|de,tr|||||WOB
Michael Schmidt|de|HSV
Michael Stegmayer|de|FCB,WOB
Mark Schierenberg|de|S04
Nico Granatowski|de|||||WOB
Michał Janicki|pl|WOB||||BVB
Simon Skarlatidis|de|||||VFB
Vladimir Rankovic|de|||||FCB
Mike Möllensiep|de|S04
Mirko Dickhaut|de|SGE
Mirosław Spiżak|pl|LEV
Synne Jensen||ATM,WOB
Jarno Peters|de|||||BVB,S04
Dan-Patrick Poggenberg|de|||||WOB
Marvin Weiss|de|||||VFB
Ludwig Sklarski|de|FCB
Marvin Büyüksakarya|de,tr|||||VFB
Katie Zelem|gb-eng|JUV||||MUN
Uwe Behrens|de|SVW
Maik Odenthal|de|||||BMG
Nedim Hasanbegović|de|||||BVB,S04
Sergi Palencia|es|||||BAR
Vincent-Louis Stenzel|de|||||BVB
Neşat Gülünoğlu|tr|ROM
Nicky Wood|gb-eng|MUN
Nico Däbritz|de|WOB
Nico Hillenbrand|de|BVB
Nico Klotz|de|||||VFB
Ridvan Balci|de,tr|||||BMG,S04
Oskar Gasecki|pl|||||BVB
Dries Wouters|be|S04
Niklas Hörber|de|||||SVW
Nikolaos Nakas|de|||||VFB
Nils Teixeira|de|||||LEV
Florijon Belegu|de|||||SGE
Paterson Chato|de|||||BVB,LEV,S04
René Guder|de|||||HSV
Marco Hober|de|||||BVB
Odsonne Édouard|fr|PSG
Norbert Elgert|de|S04
Norbert Eilenfeldt|de|S04
Wilhelm Mense|de|SVW
Norbert Lücke|de|LEV
Norbert Runge|de|BVB
Jorge Marco de Oliveira Moraes|br|ASM
William|br|S04,WOB
Axel Borgmann|de|||||S04
Ruben Aguilar|fr|ASM
Thomas Didillon-Hödl|fr|ASM
Kusi Kwame|de|||||HSV
Maurice Pluntke|de|||||BMG
Monica Hickmann Alves|br|ATM
Oliver Beer|de|||||FCB
Oliver Pagé|de|LEV
Oliver Petersch|de|||||LEV
Oliver Roth|de|BVB
Oliver Stang|de|||||BMG
Oliver Stierle|de|||||FCB
Oliver Straube|de|HSV
Osman Köse|de|||||S04
Alexander Siebeck|de|RBL
Karl-Heinz Emig|de|WOB
Serdar Bingöl|de,tr|||||BVB,S04
Giuliano Modica|ar|||||SGE
Pascal Breier|de|VFB
Pascal Schmidt|de|||||S04
Patric Klandt|de|||||SGE
Patrice M’Bock|fr|||||FCB
Patrick Bick|de|RBL
Patrick Mayer|de|||||SGE,VFB
Patrick Wolf|de|||||WOB
Patrick Würll|de|||||FCB
Onur Cenik|de,tr|||||BVB
Beth Mead|gb-eng|ARS,MCI
Alessandro Abruscia|it|||||VFB
Peter Barfuß|de|HSV
Peter Bengsch|de|WOB
Michel Niemeyer|de|||||RBL
Marius Funk|de|VFB
Peter Czernotzky|de|BVB
Onur Capin|de,tr|||||SVW
Manuel Farrona Pulido|de,es|||||HSV
Carl Klaus|de|||||VFB,WOB
Peter Deißenberger|de|SGE
Nikita Parris|gb-eng|MCI
Peter Endrulat|de|BVB,S04
Daniele Gabriele|de,it|||||VFB
Tim Häußler|de|||||FCB
Peter Gruber|de|FCB
Maik Łukowicz|de,pl|SVW
Peter Grünberger|de|FCB
Peter Hobday|gb-eng|SGE
Peter Klimke|de|LEV
Tugay Uzan|de,tr|||||WOB
Peter Quallo|de|BVB
Peter Rübenach|de|LEV
Peter Salisch|de|S04
Peter Sichmann|de|LEV
Peter Sirch|de|FCB
Peter Southey|gb-eng|TOT
Peter Szech|de|LEV
Peter Werner|de|FCB
Peter Zanter|de|LEV
Jordan Brown|de|||||HSV
Sebastian Schonlau|de|HSV
John Clay|gb-eng|MCI
Philip Albrecht|de|||||HSV
Ivana Andrés|es|INT,RMA
Michaela Specht||||||FCB,SGE
Jérémie Boga||CHE,JUV
Piotr Tyszkiewicz|pl|WOB
Josef Röckenwagner|de|FCB
Christopher Mandiangu|de|||||BMG
Sam Lammers|nl|SGE
Tobias Henneböle|de|||||SGE,WOB
Dieter Suchanek|de|WOB
Dirk Spannuth|de|||||SVW
Manfred Balcerzak|de|BVB
Harry Sieber|de|FCB
Joaquín Zeballos|uy|||||BAR
Wolfgang Berg|de|BVB
Marc Brašnić|de,hr|LEV
Wilfried Klinge|de|LEV
Tobias Schäper|de|||||BVB
Hans-Dieter Mangold|de|S04
Otto Jaworski|de|FCB
Andreas Hahn|de|BVB
Frank Möller|de|SGE
Hans-Dieter Wacker|de|SGE
Evans Nyarko|de|||||BVB,HSV
Suat Serdar|de|S04
Pedro Aguilar|es|S04
Tim Skarke|de|S04
Thaer Bawab||||||BAR,RMA
Ole Käuper|de|SVW
Siegmar Bieber|de|S04
Siri Worm|nl|SGE,TOT
Rachid Belarbi|de|S04
Rainer Aigner|de|FCB
Rainer Berg|de|||||FCB
Rainer Budde|de|S04
Dodi Lukébakio|be|WOB
Reiner Künkel|de|FCB
Ralf Allgöwer|de|VFB
Ralf Balzis|de|HSV,SGE
Ralf Brunnecker|de|HSV
Ralf Ewen|de|WOB||||LEV
Ken Gipson|de|RBL||||VFB
Ralf Regenbogen|de|S04
Ralf Schneider|de|||||SGE
Rogier Krohne|nl|||||S04
Oliver Gensch|de|||||FCB
Jesper Verlaat|nl|SVW||||BVB
Reinhard Lippert|de|FCB
Hans-Jürgen Gundelach|de|SGE,SVW
Renaud Connen|fr|ASM
René Deffke|de|WOB
René Schnitzler|de|BMG||||LEV
Richard Cyron|pl|HSV
Richard Mamajewski|de|FCB
Meryem Yamak|tr|FCB
Robbert te Loeke|nl|||||SVW
Walter Volkert|de|HSV
Robert Matiebel|de|||||HSV
Ahmet Arslan|de,tr|HSV
Robert Vujević|hr|VFB
Laura Coombs|gb-eng|MCI
Philipp Eggersglüß|de|||||SVW,WOB
Paul Grischok|de,pl|||||LEV
Rolf Baumann|de|VFB
Rolf Meyer|de|BVB,SVW
Roman Geschlecht|de,pl|LEV,S04
Romas Dressler|de|||||HSV
Ronny Kujat|de|RBL
Dren Hodja|de|||||S04
Roswitha Bindl|de|FCB
Nico Rinderknecht|de|SGE
Rudi Entenmann|de|VFB
Ivo Grbić|hr|ATM
Rubén Martínez|es|||||BAR
Niklas Bolten|de|||||BMG,VFB
Joachim Krug|de|WOB
Lorenzo Di Livio|it|ROM
Risa Shimizu||LIV,MCI
Sam Williamson|gb-eng|MCI
Tim Erfen|de|||||BMG
Sascha Amstätter|de|SGE
Sascha Marquet|de|||||LEV
Sascha Wolfert|de|||||SGE
Patrick Erras|de|SVW
Hans-Peter Alt|de|||||FCB
Rudolf Böck|de|FCB
Wolfgang Comploy|de|FCB
Peter Crhak|de|||||FCB
Harald Greifenegger|de|||||FCB
Günter Haslbeck|de|||||FCB
Karl Haymann|de|FCB
Jörg Horn|de|BVB
Norbert Hoyer|de|SVW
Anton Huber|de|FCB
Georg Hutsteiner|de|FCB
Jürgen Kiefert|de|SVW
Fritz Kienzler|de|FCB
Manuel Mirbach|de|S04
Andreas Nagel|de|LEV
Edgar Nobs|de|HSV,WOB
Jonas Omlin||BMG,LEV
Dieter Regh|de|LEV
Ludwig Reitter|de|FCB
Björn Rother|de|||||LEV,SVW
Franz-Josef Schmedding|de|BVB
Josef Staudner|de|||||FCB
Tomas Tomic|de|FCB
Gerhard Wagner|de|SGE
Martin Wiercimok|de|BVB
Ludger Winkel|de|S04
Dirk Wojewsky|de|HSV
Otto Ziegler|de|FCB
Albert Voß|de|SVW
Josef Bader|de|FCB
Louis Samson|de|||||S04
Matthias Stammann|de|LEV,WOB
Sebastian Backer|de|FCB
Sebastian Hauck|de|RBL
Sebastian Kneißl|de|CHE||||SGE
Sebastian Patzler|de|||||SVW
Sebastian Plate|de|BMG
Sebastian Schoof|de|LEV
Kiko Femenía|es|||||BAR,RMA
Serhan Zengin|de,tr|||||SVW
Shaban Ismaili||RBL||||VFB
Shanice van de Sanden|nl|WOB
Siegfried Beyer|de|HSV
Siegfried Böhringer|de|VFB
Simon Henzler|de|VFB
Ilyes Chaïbi|fr|ASM
Berkan Algan|de,tr|||||HSV
Tomislav Zivic|hr|||||VFB
Eric Schaaf|de|||||BMG,SGE
Nicolai Rapp|de|SVW
Paul Francke|de|FCB
Stefan Brasas|de|SVW
Stefan Ertl|de|BMG
Stefan Holze|de|WOB
Stefan Jarosch|de|||||VFB
Stefan Kohn|de|LEV,S04,SVW
Stefan Lottermann|de|SGE
Stefan Rieß|de|||||FCB
Stefan Ronneburg|de|||||SVW
Stefan Schmitt|de|VFB
Stefan Schürf|de|||||FCB
Stefan Studer|de|SGE||||HSV
Stefan Wöber|de|||||SGE
Stefan Zinnow|de|SGE
Erik Willaarts|nl|BMG
Hugo Maradona|ar|NAP
Stephan Kling||FCB,HSV
Stephan Täuber|de|S04,WOB
Stephanie Goddard|de|SVW
Steven Ruprecht|de|||||BVB
Volker Schöttner|de|SVW
Radosław Majecki|pl|ASM
Sven Boy|de|||||WOB
Sven Günther|de|SGE
Sven Hartwig|de|||||VFB
Sven Ratke|de|WOB
Sven Schaffrath|de|||||LEV
Sven Schmitt|de|SGE
Christos Albanis||||||SGE,SVW
Tom Nattermann|de|RBL
Torben Rehfeldt|de|||||SVW
Thore Jacobsen|de|SVW||||HSV
Enis Bytyqi|de|||||SVW
Malte Karbstein|de|||||SVW
Robin Becker|de|LEV
Tobias Schwede|de|||||SVW
Marc Wachs|de|||||SGE
Tanju Öztürk|de|||||LEV,S04
Abdullah Dogan|de,tr|||||SVW
Taygun Kuru|de|||||FCB
Lion Schweers|de|BMG
Telmo Teixeira-Rebelo|de,pt|||||SGE
Benedict dos Santos|de|||||VFB
Alexander Groiß|de|||||VFB
Georgia Stanway|gb-eng|ARS,FCB
Keira Walsh|gb-eng|BAR,MCI
Florian Müller|de|VFB
Gabi Nunes|br|ATM
Ringo Herrig|de|||||BVB,S04,SGE,VFB
Thomas Epp|de|SGE||||VFB
Thomas Gomminginger|de|VFB
Thomas Hinz|de|HSV
Thomas Kruse|de|S04
Thomas Lasser|de|SGE
Dani Fernández|es|||||RMA
Thomas Radlspeck|de|||||FCB
Thomas Reichenberger|de|LEV,SGE
Thomas Romeikat|de|LEV
Thomas Seeliger|de|WOB
Thomas Zetzmann|de|||||BVB
Hermann Lindemann|de|FCB
Thorsten Albustin|de|BMG
Thorsten Flick|de|NAP,SGE
Thorsten Nehrbauer|de|LEV
Thorsten Wörsdörfer|de|FCB,S04||||LEV
Thorsten Wittek|de|LEV
Tim Gutberlet|de|BVB||||FCB
Tim Jerat|de|||||LEV
Tim Kruse|de|||||LEV
Timo Heinze|de|||||FCB
Tobias Feisthammel|de|||||VFB
Tobias Rühle|de|||||VFB
Tobias Willers|de|RBL
Tomasz Wisio|pl|RBL
Tommaso Romito|it|NAP
Toni Gänge|de|||||SVW
Toni Jurascheck|de|RBL
Torsten Wohlert|de|BVB
Maurice Hehne|de|||||SVW
Guillermo Burdisso|ar|ROM
Mel Lawley|gb-eng|MCI
Tuncay Nadaroğlu|tr|||||SGE
Filip Faletar|hr|||||S04
Beth England|gb-eng|CHE,LIV,TOT
Felix Beiersdorf|de|RBL
Fırat Suçsuz|de,tr|||||RBL
Lars Toborg|de|||||SVW
Ufuk Özbek|tr|||||BVB,S04
Ulf Kliche|de|FCB
Alexander Sieghart|de|||||FCB
Ulrich Bittorf|de|LEV
Joshua Bitter|de|S04||||SVW
Florian Valot|fr|||||ASM,PSG
Davinia Vanmechelen|be|PSG
Sari van Veenendaal|nl|ARS,ATM
Andy Lonergan|gb-eng|LIV
Uwe Bindewald|de|SGE
Uwe Grauer|de|BVB||||S04
Uwe Jähnig|de|HSV
Uwe Kleina|de|S04
Uwe Mackensen|de|HSV
Uwe Müller|de|SGE
Uwe Schreml|de|SGE
Uwe Tschiskale|de|FCB,S04
Uwe Zimmermann|de|WOB
Daniel Engelbrecht|de|||||LEV
Chloe Kelly|gb-eng|ARS,MCI
Victor Lopes|de,pt|VFB
Vivaldo Nascimento|br|SGE
Volker Abramczik|de|S04
Volker Ohling|de|SVW
Walter Modick|de|FCB
Walter Posner|de|BMG,LEV
Werner Adler|de|BMG
Werner Gass|de|VFB
Werner Köddermann|de|BVB
Werner Pfeifer|de|VFB
Werner Steinkirchner|de|FCB
Wilfried Ahnefeld|de|WOB
Wilhelm Reisinger|de|FCB
Willi Mumme|de|BVB
Winfried Geier|de|S04
Wolfgang April|de|SGE
Wolfgang Bordel|de|||||SVW
Wolfgang Gierlinger|de|FCB
Wolfgang Homberg|de|BVB
Wolfgang Patzke|de|LEV,S04
Wolfgang Schlief|de|SVW
Wolfgang Schüler|de|BVB
Frank Plagge|de|WOB
Yilmaz Örtülü|de|SGE
Fernando Abreu|br,it|||||ATM
Matthias Strohmaier|de|||||FCB
Moritz Sprenger|de|||||WOB
Maximilian Rossmann|de|||||WOB
David Sauerland|de|||||BVB
Dominik Reimann|de|BVB
Janni Serra|de|||||BVB
Damir Bektić|de|||||SVW
Robin Ziegele|de|WOB
Patrik Džalto|hr|LEV||||RBL,VFB
Philipp Müller|de|HSV||||WOB
Klaus Meul|de|LEV
Karl-Heinz Kuzmierz|de|S04
Heinz-Willi Raßmanns|de|BMG
Manfred Walz|de|BVB
Maurice Neubauer|de|||||S04
Heinz Pier|de|LEV
Wenanty Fuhl|pl|S04
Uwe Weigert|de|SGE
Rudolf Schonhoff|de|S04
Gerd Simons|de|SGE
Gaëtan Charbonnier|fr|||||PSG
Marcelo Salinas|pt|||||BVB,WOB
Cagatay Kader|de|||||BMG,LEV,S04
Aurélio Buta|pt|SGE
Guilherme Ramos|pt|HSV
Jules Schwadorf|de|||||LEV
Gedson Fernandes|pt|TOT
Friedrich Lehmann|de|BVB
Rémy Descamps|fr|PSG
Fabian Graudenz|de|||||HSV
Semih Dağlar|de,tr|||||BVB
Alain Vandeputte|fr|PSG
Albrecht Wachsmann|de|FCB,SGE
Miles Müller|de|||||S04
Adama Diakhaby|fr|ASM
Alexander Benede|de|||||FCB
Alexander Buch|de|||||FCB
Alexander Conrad|de|BVB,SGE
Alexander Hessel|de|||||SVW
Alexander Langlitz|de|||||S04
Alexander Ziolkewitz|de|SVW
Chiquinho|de,br|BMG
Alexis Nicolas|gb-eng|CHE
Alfons Sikora|de|BVB
Alfred Brecht|de|FCB
Ali Pala|de|||||VFB
Ali Çamdalı|de|||||BMG,LEV
Andrine Hegerberg||PSG,ROM
Antonio Pangallo|de,it|||||FCB
Reinhold Jessl|de|SGE
Stephan Ritz|de|BVB
Andrea Sánchez|es|ATM,BAR
Christian Beer|de|LEV
Dario Schumacher|de|||||S04
Mapi León|es|ATM,BAR
Sergio Akieme|es|BAR
Fabian Gmeiner||||||HSV,VFB
Florentino|pt|ASM
Dominic Volkmer|de|||||SVW
Nazım Sangaré|tr|||||BMG
Rasmus Kristensen||ROM,SGE
Kevin Rodrigues Pires|de,pt|||||LEV,S04
Jesse Weißenfels|de|||||BMG,S04
Michael Schlicht|de|||||RBL
Kristijan Jakić|hr|SGE
Jann Bangert|de|||||SGE
Britta Carlson|de|HSV,WOB
Sarah Günther-Werlein|de|HSV
Alessia Russo|gb-eng|ARS,CHE,MUN
Amalie Vangsgaard||JUV,PSG
Benito Raman|be|S04
Dennis Rosin|de|||||HSV,SVW
Justin Möbius|de|WOB
Taylan Duman|de,tr|BVB
Alexander Hettich|de|||||LEV
Manfred Bergfeld|de|BMG
Markus Falkenstein|de|LEV
Tim Wendel|de|||||S04
Frederikke Thøgersen||INT,ROM
Leon Jensen|de|||||SVW
Mariona Caldentey|es|ARS,BAR
Patricia Guijarro|es|BAR
Barbora Votíková||PSG,TOT
Pascal Schmidt|de|||||VFB
Iván Márquez|es|||||ATM
Martin Terrier|fr|LEV
Thorsten Burkhardt|de|LEV
Aitana Bonmatí|es|BAR
Stefan Fengler|de|||||BVB
Steven Skrzybski|de|S04
Meinolf Koch|de|BVB
Facundo Medina|ar|LEV
Mateo Panadić|hr|||||S04
Alberto Poli|it|PSG
Patrick Cutrone|it|ACM
Ba-Muaka Simakala|de|BMG
Jarosław Biernat|pl|SGE
Kaylen Hinds|gb-eng|WOB||||ARS
Tin Plavotić|hr|||||S04
David Roesler|de|||||SGE
Érika Cristiano dos Santos|br|PSG
Vesel Limaj|de|||||HSV
Greg Allen|gb-eng|ARS
Kurt Roder|de|SVW
Gerhard Teupel|de|SVW
Jonathan Schmude|de|||||SVW
Henri Weigelt|de|||||BVB
Abbie McManus|gb-eng|MCI,MUN,TOT
Ajdin Hrustić||SGE||||S04
Matheus Fernandes|br|BAR
David Buchholz|de|||||S04
Carlos Ruiter de Oliveira Santos|br|ASM
Mario Kallnik|de|||||VFB
Süleyman Çelikyurt|de,tr|||||WOB
Niamh Charles|gb-eng|LIV,MCI
Wout Faes|be|ASM
Dirk Rehbein|de|LEV
David Prats|es|||||BAR
Carl Shutt|gb-eng|MCI
Malcolm Badu|de|||||WOB
Rosana|br|PSG
Özgür Kart|tr|||||HSV
Öztürk Karataş|tr|||||VFB
Abdenour Amachaibou|de|||||BVB,LEV
Franck Tanasi|fr|PSG
Rafael Czichos|de|||||WOB
Georges Polny|fr|ASM
Patrick van Aanholt|nl|CHE
Jacques Laposte|fr|PSG
Gerald Schröder|de|WOB||||SVW
Malte Grashoff|de|||||SVW
Florian Nagel|de|||||SVW
Clemens Schoppenhauer|de|||||SVW
Friedhelm Schwarze|de|BVB
Fritz Stefens|de|SVW
Günter Selke|de|HSV
Jens Lellek|de|SVW
Jörg Mielers|de|S04
Jürgen Seifert|de|HSV
Klaus Müller|de|SVW
Klaus Schulze|de|LEV
Matthias Rose|de|HSV
Norbert Otto|de|SGE
Oliver Lüttkenhaus||HSV,WOB
Oliver Möller|de|HSV
Peter Zerr|de|WOB
Reinhard Löffler|de|HSV
Reinhard Pfeiffer|de|S04
Richard Sieburg|de|BMG
Siegfried Zoppke|de|BMG
Stefan Strerath|de|BVB
Thomas Reubold|de|SGE
Tibor Nadj|de|HSV
Timo Reuter|de|SGE
Ulrich Schröder|de|S04
Uwe Michel|de|BVB
Viktor Bopp|de|||||FCB
Kleber Rogerio do Carmo Silva|br|||||S04
Tobias Kempe|de|||||BMG,SVW
Otto Gratzmüller|de|FCB
Mehmet Boztepe|tr|||||BMG,BVB
Sandro Stallbaum|de|||||SVW
Marvin Schwäbe|de|||||SGE
Viola Calligaris||ATM,JUV,PSG
Franz Wagner|de|FCB
Cédric Kipré|fr|||||PSG
Stefano Pellizzari|it|JUV
Mahamadou Dembélé|fr|||||PSG
Furkan Zorba|de,tr|SGE
Merveille Biankadi|de|||||FCB
Dominik Ernst|de|||||S04
Sören Reddemann|de|||||RBL
Jannes Vollert|de|||||SVW
Lars Bünning|de|||||BVB,HSV,SVW
Florian Dietz|de|||||SVW
Nico Brandenburger|de|||||BMG
Benjamin Girth|de|||||RBL
Marvin Kleihs|de|||||WOB
Oliver Schnitzler|de|||||LEV
Max Huiberts|nl|BMG
Jota|es|||||RMA
Daniel Brückner|de|||||SVW
Lianne Sanderson|gb-eng|JUV
Tim Rubink|de|BMG||||LEV
Achim Feyl|de|VFB
Achim Hollerieth|de|VFB
Saša Kalajdžić||SGE,VFB
Riechedly Bazoer|nl|WOB
Patrick Glöckner|de|SGE
Joy-Slayd Mickels|de|||||BMG
Rodney Kongolo|nl|||||MCI
Omar Richards|gb-eng|FCB
Fridolin Wagner|de|||||RBL,SVW
Admir Terzić|de|||||BVB
Adnan Masić|de|||||VFB
Anthony Barylla|de|||||RBL
Sebastian Bösel|de|||||FCB
Lotte Wubben-Moy|gb-eng|ARS
Przemysław Płacheta|pl|||||RBL
Florian Pick|de|||||S04
José Luis Cabrera Cava|es|||||RMA
Carmine Gautieri|it|NAP,ROM
Nelson Mandela Mbouhom||SGE||||BAR
Damir Stojak||NAP,SGE
Steffen Nkansah|de|||||BMG
Moritz Fritz|de|||||BVB,S04
Adrian Horn|de|||||HSV
Ewerton|br|HSV
Timo Mauer|de|||||RBL
Gaetano Salvemini|it|INT||||ACM
Giuseppe Carnevale|it|||||VFB
Grzegorz Kasprzik|pl|||||HSV
Christian Demirtas|de|||||SGE
Helmut Lausen|de|BMG
Matteo Gabbia|it|ACM
Roger Tamba M’Pinda|fr|JUV
Jairo|es|HSV
Juan Alberto Acosta|uy|RMA
Myron Boadu|nl|ASM
Agus García|es|||||RMA
Patrick Mölzl|de|FCB
Leon Henze|de|||||SVW,WOB
Caroline Møller||INT,RMA
Melvin Krol|de|||||HSV,SVW
Leon Fesser|de|||||FCB,SGE
Aaron Nemane|gb-eng|MCI
Tsiy William Ndenge|de|BMG||||LEV
Scott Minto|gb-eng|CHE
Matthias Stingl|de|||||FCB
Janik Bachmann|de|S04||||SGE
Sam Beukema|nl|NAP
Giuseppe Leo|de,it|||||FCB
Ella Toone|gb-eng|MCI||||MUN
Esme Morgan|gb-eng|MCI
Ajara Nchout||ATM,INT
Luke Hemmerich|de|S04||||LEV
Robin Hack|de|BMG
Tim Handwerker|de|||||LEV
Athanasios Noutsos|de|||||LEV
Justin Steinkötter|de|||||BMG
Pietro Terracciano|it|ACM
Alexander Brunst|de|HSV||||WOB
Signe Bruun||MUN,PSG,RMA
Antonios Papadopoulos|de|BVB
Lauren James|gb-eng|MUN
Taylor Hinds||ARS,LIV
Ahmet Canbaz|de,tr|||||SVW
Michael Schuhmacher|de|BMG
Linda Sembrant||FCB,JUV
Loes Geurts|nl|PSG
Alexandra Popp|de|BVB,WOB
Nicolas Cozza|fr,it|WOB
Boubakary Soumaré|fr|||||PSG
Robert Herrmann|de|||||WOB
Florian Stritzel|de|HSV
Wilfried Sarr|de|||||BMG,LEV,S04
Yann Aurel Bisseck|de|INT
Pasquale Mazzocchi|it|NAP
Viola Odebrecht|de|WOB
Jeffrey Hoogervorst|nl|||||BAR,RMA
Ramona Bachmann||CHE,PSG,WOB
Camille Abily|fr|PSG
Bryan Lasme|fr|S04
Oumar Touré||JUV||||INT
Amand Theis|de|BVB
Antonia Göransson||HSV,LEV
Nicola Sansone|it|FCB
Marcel Benger|de|BMG
Kosovare Asllani||ACM,MCI,PSG,RMA
Ridle Baku|de|RBL,WOB
Bartosz Bereszyński|pl|NAP
Monchu|es|BAR
Hasan Kuruçay|tr|S04
Marco Antwerpen|de|||||S04
Denis Epstein|de|||||LEV
Alan Ogley|gb-eng|MCI
Michael Olczyk|de,pl|||||S04
Alessandro da Silva|br|SGE
Mario Vrančić||||||BVB,SGE
Claudia Pina|es|BAR
Luis Milla Manzanares|es|||||ATM,RMA
Oliver Steurer|de|||||BVB,S04
Eike Bansen|de|||||BVB
Björn Kopplin|de|||||FCB
Hartmuth Hahn|de|||||VFB
Henrik Ernst|de|RBL
Sezer Badur|de,tr|||||BVB
Asterios Karagiannis|de|||||BVB,S04
Ana-Maria Crnogorčević||ATM,BAR,HSV
Lauren Hemp|gb-eng|MCI
Benjamin Kruse|de|HSV
Bernhard Weis|de|||||BMG,FCB
Marc Stein|de|||||VFB
Billy Molyneux|gb-eng|LIV
Björn Dreyer|de|||||SVW
Charlotte Voll||LEV,PSG
André Fliess|de|||||SGE
Andrea Cupi|it|NAP,ROM
Andreas Brandts|de|BMG
Andreas Gaber|de|S04
Andreas Hindelang|de|||||VFB
Andreas Karow|de|HSV
Andreas Lambertz|de|||||BMG
Andreas Mayer|de|FCB
Andreas Merkle|de|HSV,VFB
Andreas Müller|de|||||BVB
Andreas Sandt|de|S04
Can Özkan|de|||||BVB
Andreas Schön|de|||||SVW
Andreas Spann|de|BMG
Andreas Voglsammer|de|||||FCB
Andreas Voss||LEV,WOB
Andreas Winkler|de|FCB,WOB
Rocío Gálvez|es|ATM,RMA
Carsten Hennig|de|SGE
Carsten Kober|de|HSV
Alejandro Marqués||||||BAR,JUV
Slađan Ašanin|hr|BMG
Yunus Malli|tr|WOB||||BMG
Nicolas Kühn|de|BMG||||FCB,RBL
Maëlle Lakrar|fr|RMA
Peter Haack|de|HSV
Maciej Zięba|pl|||||LEV
Chris Jones|gb-eng|MCI
Christian Ritter|de|WOB
Mohammed Lartey|de|||||LEV
Jeroen Gies|de,nl|||||SVW
Claudia Zornoza|es|ATM,RMA
Clive Wilson|gb-eng|CHE,MCI,TOT
Cláudia Neto|pt|WOB
Florian Mayer|de|BMG||||S04
Nataša Andonova||BAR,PSG
Jessica Clarke|gb-eng|LIV
André Bistram|de|S04
Cyrill Akono|de|||||BVB,S04
Gaël N’Lundulu|fr|||||PSG
André Köhler|de|SGE
André Luge|de|RBL||||SVW
Danny Fütterer|de|SVW
Wolfgang Rausch|de|FCB
Dave Connor|gb-eng|MCI
André Wiwerink|de|||||S04
André Winkhold|de|BMG
David Howells|gb-eng|TOT
Dominik Martinović|de,hr|||||FCB,RBL,VFB
Marco Kaffenberger|de|||||SVW
David Lee|gb-eng|CHE
Davor Krznarić|hr|BMG
Jean Lucas Oliveira|br|ASM
Timothy van der Meulen|nl|||||FCB
Anduele Pryor|nl|||||FCB
Dennis Dowidat|de|||||BMG
Diego Bortolozzo|br,it|TOT
Dietmar Wuttke|de|||||FCB
Josephine Henning|de|PSG,WOB
Tinja-Riikka Korpela||FCB,ROM,TOT
Nadia Nadim||ACM,MCI,PSG
Enrico Catuzzi|it|NAP
Jucinara Thais Soares Paz|br|ATM
Ersan Doğu|de|SVW
Paul Jaeckel|de|WOB
Yacine Qasmi|fr|||||PSG
Dieter Schönberger|de|||||FCB
Colin Pates|gb-eng|ARS,CHE
Filippo Perucchini|it|ACM
David Vržogić|de|||||BVB,FCB
Timo Becker|de|||||FCB
Michael Netolitzky|de|||||FCB
Salva Sevilla|es|||||ATM
Romée Leuchter|nl|PSG
Frank Riethmann|de|BVB
Frank Saul|gb-eng|TOT
Fridolina Rolfö||BAR,FCB,MUN,WOB
Ludmila da Silva|br|ATM
Horst Hayer|de|||||VFB
Werner Nickel|de|||||SVW
Noah Okafor||ACM,NAP
Roger Ibañez|br|ROM
Patrick Kapp|de|||||VFB
Ronny Minkwitz|de|||||VFB
Gonzalo Villar|es|ROM
Niclas Stierlin|de|RBL
Sebastiaan Bornauw|be|HSV,WOB
René Klingenburg|de|||||S04
Korbinian Burger|de|||||FCB
Marco Hingerl|de|||||FCB
Michael Eberwein|de|||||BVB,FCB
Niclas Fiedler|de|||||S04
Connor Krempicki|de|||||BVB,S04
Anton Donkor|de|S04||||WOB
Lasse Schlüter|de|||||HSV
Marco Komenda|de,hr|||||BMG
Misa Rodríguez|es|ARS,ATM,RMA
Terrence Boyd||RBL||||BVB
Graham Stuart|gb-eng|CHE
Jonas Hildebrandt|de|||||RBL
Tobias Mohr|de|S04
Marius Bülter|de|S04
Felix Brügmann|de|||||HSV
Janik Mäder|de|||||RBL
Abdoulaye Dabo|fr|||||JUV
Atakan Akkaynak|de,tr|LEV
Ante Palaversa|hr|MCI
Malik Batmaz|de,tr|||||VFB
Kristian Böhnlein|de|||||HSV
Herbert Paul|de|||||FCB
Nicolás Sessa|de,ar|||||VFB
Illan Meslier|fr|ARS
Jordan Beyer|de|BMG,HSV
Jonas Hofmann|de|S04
Tiago Dantas|pt|FCB
Hakan Cengiz|tr|SGE
Moritz Broschinski|de|||||BVB
Lars Dietz|de|||||BVB
Luca Pfeiffer|de|VFB
Javairô Dilrosun|nl|||||MCI
Hans-Jürgen Kurrat|de|BVB
Hans-Jürgen Salewski|de|S04
Hans-Werner Hartl|de|BVB
Markus Miller|de|||||VFB
Enes Küç|de,tr|||||HSV
Noah Awassi|de|||||S04
Jack Clarke|gb-eng|TOT
Gianluca Frabotta|it|JUV
Allyson Swaby||ACM,PSG,ROM
Ceyhun Gülselam|tr|||||FCB
Kevin Vogt|de|SVW
Paul-Werner Hofmann|de|SGE
Arnold Budimbu|de|||||S04
Tobias Knost|de|HSV
Philipp Sander|de|BMG
Moritz Kwarteng|de|HSV||||RBL,VFB
Dominik Draband|de|||||VFB
Tobias Stirl|de|SGE||||WOB
Paul Will|de|||||FCB
Luis Coordes||||||HSV,VFB
Finn Dahmen|de|||||SGE
Tomasz Kucz|pl|LEV
Samuel Abifade|de|||||WOB
Yassin Ben Balla|fr|S04
Patrick Koronkiewicz|de|RBL||||LEV
Maximilian Hippe|de|||||BVB
Kevin Holzweiler|de|||||BMG
Nils Winter|de|||||WOB
Norbert Janzon|de|FCB,S04
Egon Milder|de|BMG
Ana Vitória Angélica Kliemaschewsk de Araújo|br|ATM,PSG
Tobias Duffner|de|||||SVW
Romuald Peiser|fr|||||LEV,PSG
Riccardo Sottil|it|ACM
Laura Sieger||HSV,LEV
Hans Nicolussi Caviglia|it|JUV
Cameron Puertas|es|SVW
Gabriel Brazão|br|INT
Lena Lattwein|de|WOB
Gerald Hillringhaus|de|FCB,S04
Xavier Mbuyamba|nl|CHE||||BAR
Fabijan Buntić|de,hr|||||VFB
Jordi Quintillà|es|||||BAR
Cyril Ngonge|be|NAP
Anton Schrobenhauser|de|FCB
Michael Butrej|de|WOB
Radomir Novaković|de|||||BMG,S04
Benjamin Goller|de|S04,SVW
Steffen Wohlfarth|de|||||FCB
Alexander Dürr|de|||||FCB
Ian Culverhouse|gb-eng|TOT
Khalil Mohammad|de|||||BMG
Sébastien Cibois|fr|PSG
Ali Akman|tr|SGE
Ömer Beyaz|tr|VFB
Matthias Kleinsteiber|de|BVB
Daiane Limeira|br|PSG,RMA
Ki-Jana Hoever|nl|LIV
Christian Hock|de|BMG
Henning Grieneisen|de|||||SVW
Joshua Holtby|de|||||BMG
João Mário|pt|JUV
Maarten Vandevoordt|be|RBL
Bartol Franjić|hr|WOB
Juan Manuel Sanabria|uy|ATM
Nicolás Capaldo|ar|HSV
Isobel Christiansen|gb-eng|MCI
Jonathan Meier|de|FCB
Ivica Jozić||WOB||||S04
Jannis Kübler|de|||||S04
Mohamed Ihattaren|nl|JUV
Mike Feigenspan|de|||||BMG
Jaden Brown|gb-eng|||||TOT
Jade Moore|gb-eng|ATM
Sören Dieckmann|de|||||BVB
Amos Pieper|de|SVW||||BVB
Xavi Moro|fr,es|||||BAR
Jan Boller|de|LEV
Nils Rütten|de|BMG
Kevin Koffi|it|NAP,ROM
Jens Tschiedel|de|LEV
Łukasz Poręba|pl|HSV
Niklas-Wilson Sommer|de|||||VFB
Herbert Bockhorn|de|||||BVB,SVW
José María Relucio|es|||||ATM,BVB
Nabil Alioui|fr|||||ASM
John Moncur|gb-eng|TOT
John Polston|gb-eng|TOT
Bert Hallows|gb-eng|MCI
Jonas Nietfeld|de|||||S04
Murat Sağlam|tr|||||WOB
Sascha Herröder|de|||||SGE
Marco Brescianini|it|ACM
Metehan Güçlü|fr,tr|PSG
Marta Cardona|es|ATM,RMA
Jürgen Gredig|de|S04
Anthony Musaba|nl|ASM
Kathellen Sousa|br|INT,RMA
Ken Mulhearn|gb-eng|MCI
Richard Weil|de|||||SGE,VFB
Kenti Robles||ATM,BAR,RMA
Andy Firth|gb-eng|LIV
Enzo Le Fée|fr|ROM
Emre Demir|tr|||||BAR
Jurica Puljiz|hr|SGE
Lara Marti||LEV,RBL
Moussa Ndiaye||S04,SVW||||BAR
Maik Nawrocki|de,pl|||||SVW
Marcos Paulo|br,pt|ATM
Hrvoje Smolčić|hr|SGE
Nathan Ngoumou|fr|BMG
Bernd Schipmann||||||S04,SGE
Lee Briscoe|gb-eng|MCI
Ludwig Schuster|de|FCB
Luis García Conde|es|||||ATM
Karl-Heinz Wirth|de|SGE
Manuel Polster||||||VFB,WOB
Till Schumacher|de|||||BVB
Holger Stanislawski|de|||||HSV
Simon Seferings|de|||||FCB
Sofie Svava||RMA,WOB
Kilian Senkbeil|de|FCB||||RBL
Oliver Batista-Meier|de,br|FCB
Jannik Rochelt|de|||||FCB
Angelo Mayer|de|||||FCB
Leo Weinkauf|de|FCB||||SVW
Jonas Behounek|de|HSV
Eric Hottmann|de|||||VFB
Aster Vranckx|be|ACM,WOB
Iago Herrerín|es|ATM
Flavius Daniliuc||||||FCB,RMA
Junior Dina Ebimbe||PSG,S04,SGE
Alexander Nollenberger|de|||||FCB
Félix Correia|pt|JUV||||MCI
Tim Treude|de|||||BVB
Leroy Kwadwo|de|||||BVB,S04
Jan-Pelle Hoppe|de|||||SVW
Filip Bilbija|de|HSV
Sven Köhler|de|||||BVB,S04
Ted Tattermusch|de|||||BVB
Maximilian Rohr|de|HSV
Paul Grauschopf|de|||||RBL
Valentino Vermeulen|nl|||||BVB
Migel-Max Schmeling|de|||||BVB,S04
Şahverdi Çetin|de,tr|SGE
Marley Aké|fr|JUV
Patrick Osterhage|de|||||BVB,SVW
Florian Kastenmeier|de|||||VFB
Frederik Jäkel|de|RBL
Malik Talabidi|de|S04||||RBL
Luca Kilian|de|||||BVB
Simon Straudi|it|SVW
David Philipp|de|||||SVW
Luc Ihorst|de|SVW
Niklas Tarnat|de|||||FCB
Ekin Çelebi|de,tr|||||VFB
Paul-Philipp Besong|de|||||BVB
Luca Mack|de|VFB
Lee Buchanan|gb-eng|SVW
Daniel Jelisic|de|||||FCB
Nikola Jelisić|hr|||||FCB
DJ Buffonge|gb-eng|||||ARS,MUN
Phillip Menzel|de|WOB
Tim Siersleben|de|WOB
Jannis Heuer|de|||||WOB
Yannik Möker|de|||||WOB
Anton Stach|de|||||SVW,WOB
Luca Horn|de|WOB||||SVW
Richmond Tachie|de|||||BVB,WOB
Julian Justvan|de|||||WOB
Phillip König|de|||||WOB
Eduardo Dos Santos Haesler|de,br|SVW||||BMG
Julian Rieckmann|de|SVW
Niklas Wiemann|de|S04||||HSV,SVW
Dominik Becker|de|SVW
Henry Rorig|de|||||SVW,WOB
Yannik Engelhardt|de|BMG||||SVW
Kebba Badjie|de|SVW
Kevin Schumacher|de|||||SVW
Frank Ronstadt|de|HSV||||SVW
Justin Plautz|de|||||SVW
Norbert Dörmann|de|BVB,S04
Umut Güneş|de,tr|||||VFB
Willi Hoffmann|de|FCB
Jan Paul van Hecke|nl|TOT
Weronika Zawistowska|pl|FCB
Maximilian Franzke|de|||||FCB
Lucy Bronze|gb-eng|BAR,CHE,LIV,MCI
Lucy Staniforth|gb-eng|LIV,MUN
Rodrigo Riquelme|es|ATM
Daniel Hanslik|de|||||WOB
Rayan Philippe|fr|HSV
Anneke Borbe||ARS,SVW,WOB
Manfred Wuttich|de|WOB
Ignace Van der Brempt|be|HSV
Marco Sportiello|it|ACM
Matthias Küfner|de|||||FCB
Maximilian Welzmüller|de|||||FCB
Daniel Rosin|de|RBL||||FCB
Florian Flick|de|S04
Stéphane Stassin|be|BMG
Mike Sheron|gb-eng|MCI
Armin Eck|de|FCB,HSV
Kevin Pezzoni|de|||||SGE
Moritz Göttel|de|||||BMG,WOB
Thomas Gentner|de|||||SGE,VFB
Murat Salar|de,tr|||||SVW
Arno Schäfer|de|VFB
Arnold Dybek|de|S04
Andrea Cambiaso|it|JUV
Noah Katterbach|de|HSV
Leo Oppermann|de|HSV
Niklas Tauer|de|S04
Samuele Ricci|it|ACM
Nico Neidhart|de|||||S04
Niko Opper|de|||||LEV
Noyan Öz|de,tr|||||SGE
Arthur Jeske|de|VFB
Patricio Margetic|ar|BVB
Paul Hince|gb-eng|MCI
Peter Kracke|de|BMG
Peter Sprung|de|||||SGE
Philipp Kreuels|de|||||WOB
Lino Tempelmann|de|S04||||FCB
Bilal Aziz|tr|||||S04
Tom Geißler|de|RBL
Ruud ter Heide|nl|||||SVW
Jakub Kamiński|pl|WOB
Richard Jobson|gb-eng|MCI
Rick Holden|gb-eng|MCI
Chrislain Matsima|fr|ASM
Brandon Soppy|fr|S04
Naouirou Ahamada|fr|VFB||||JUV
Damian Rączka|pl|||||BMG,S04
Nicolò Rovella|it|JUV
Sergio Suárez|es|||||RMA
Steven van der Sloot|nl|S04
Mohamed Sankoh|nl|VFB
Florian Thorwart|de|BVB||||S04
Yan Couto|br|BVB,MCI
Nelson Amadin|nl|S04
Spencer Prior|gb-eng|MCI
Stan Horne|gb-eng|MCI
Stefan Haben|de|||||SGE
Nadine Keßler|de|WOB
Steve Jones|gb-eng|MUN
Steve Sedgley|gb-eng|TOT
Jan Sandmann|de|HSV
Manuel Duhnke|de|||||FCB
Largie Ramazani|be|MUN
Tessa Wullaert|be|INT,MCI,WOB
Timo Becker|de|S04
Jérémy Serwy|be|||||BVB
Katharina Baunach|de|FCB,WOB
Volker Nenne|de|||||SVW
Maximilian Ahlschwede|de|||||WOB
Tim Bauer|de|||||SVW
Tim Knipping|de|||||BMG
Tobias Hager|de|||||FCB
Robert Scannewin||RBL||||LEV
Tony Grant|gb-eng|MCI
Tony Grimshaw|gb-eng|MUN
Umut Kekilli|de,tr|||||LEV
Ian Joy||||||HSV,MUN
Vanessa Bernauer||ROM,WOB
Axel Thoma|de|VFB
Vladimir Maljković|hr|SGE
Bartosz Białek|pl|WOB
Walter Wagner|de|SGE
Werner Kaiser|de|BMG
Werner Protzel|de|||||FCB
Hans-Peter Mentzel|de|S04
Bahadir Incilli|de|||||S04
Wojciech Pollok|de,pl|||||BVB
Baldo Di Gregorio|de,it|SGE
Zoran Tomčić|hr|WOB
Bartosz Broniszewski|de|||||FCB
Bastian Müller|de|||||FCB
Yasmim Assis Ribeiro|br|RMA
Benjamin Adrion|de|||||VFB
Benjamin Baier|de|RBL
Benjamin Barg|de|||||BMG
Loïc Badé|fr|LEV
Benjamin Gorka|de|||||HSV
Benjamin Knoche|de|BVB||||BMG
Benjamin Pintol|de|||||SGE
Benjamin Schöckel|de|||||FCB
Benjamin Schüßler|de|BMG
Benjamin Siegert|de|WOB
Benjamin Wingerter|de|||||S04
Benjamín Martínez|es|||||BAR
Felix Klaus|de|WOB
Nurettin Kayaoğlu|tr|||||S04
Gerrit Pressel|de|||||HSV
Kai-Fabian Schulz|de|HSV
Bernard Schuiteman|nl|LEV
Ensar Baykan|tr|||||BVB
Rico Benatelli|de|||||BVB
Alexander Hahn|de|||||SVW
Florian Hübner|de|||||BVB
Paul Ehmann|de|||||BVB
Kiyan Soltanpour|de|||||BVB
Bernd Dierßen|de|S04
Bernd Düker|de|||||SVW
Bernd Frick|de|VFB
Bernd Gerdes|de|||||SVW
Bernd Gorski|de|HSV
Peter Geyer|de|BVB
Bernd Grabosch|de|S04
Serkan Atak|de,tr|||||FCB
Burhanettin Kaymak|de,tr
Bernd Schmider|de|BMG,VFB
Bernd Thiele|de|S04
Oğuzhan Kefkir|de,tr|||||BVB
Bernd Windhausen|de|SVW
Tillmann Grove|de|||||HSV
Fabian Bäcker|de|BMG
Fabian Götze|de|||||BVB
Michael Görlitz|de|||||FCB
Alexander Kutschera|de|SGE||||FCB
Marco Villa|de,it|BMG
Berthil ter Avest|nl|BMG
Matthias Schwarz|de|||||FCB,VFB
Bertul Kocabaş|de,tr|||||BVB,HSV
Preston Zimmerman|de|||||HSV
Alexander Rosen|de|SGE
Thomas Hübener|de|||||LEV
Tom Schütz|de|||||FCB
Michael Kokocinski|de|||||FCB
Jens Grembowietz|de|||||S04
Uğur Albayrak|de,tr|||||SGE
Kevin Maek|de|||||SVW,WOB
Deniz Dogan|de,tr|||||HSV
Durmuş Bayram|tr|||||S04
Betsy Hassett||MCI,SVW
Eduard Kirschner|de|FCB
Rafael Kazior|de,pl|||||HSV,SVW
Thomas Richter|de|||||BMG
Kolja Afriyie|de|||||HSV
Oliver Hampel|de|||||HSV
Erik Domaschke|de|LEV,RBL
Marc Hornschuh|de|BVB||||HSV
Kenan Şahin|de,tr|LEV
Berk Çetin|de,tr|||||BMG
Álvaro Sanz|es|BAR
Bernd Winter|de|WOB
Marcel Langer|de|S04
Luis Henrique|br|INT
Wesley|br|||||JUV
Vitória Yaya|br|PSG
Youri Regeer|nl|SVW
Charalambos Makridis|de|BMG
Lucas Rosa|br|||||JUV
Franz Michelberger|de|FCB
Wolfgang Rieker|de|||||VFB
Thomas Zampach|de|SGE
Peter Közle|de|||||FCB
Thomas Pfannkuch|de|BMG
Ersin Demir|de,tr|LEV
Fred Arbinger|de|FCB
Christian Sackewitz|de|LEV
Nicolas Feldhahn|de|FCB||||SVW
Stefan Lorenz|de|WOB
Robert Paul|de|||||SVW
Johann Ettmayer||HSV,VFB
Henrietta Csiszár||INT,LEV
Timo Kunert|de|HSV,S04
Volker Schmidt|de|HSV
Franz-Josef Hönig|de|HSV
Michael Kügler|de|||||BVB
René Beuchel|de|SGE
Martin Schneider|de|BMG||||FCB
Dennis Weiland|de|||||BVB
Felix Luz|de|||||VFB
Michael Sternkopf|de|BMG,FCB
Jörg Reeb|de|LEV
Jochen Kientz|de|HSV,SGE
Jens Truckenbrod|de|||||BMG
Karl-Heinz Geils|de|SVW
Oihane Hernández|es|RMA
Uwe Kliemann|de|SGE
Franz-Josef Tenhagen|de|BVB
Marco Stier|de|SVW||||FCB
Björn Kluft|de|||||LEV
Björn Mehnert|de|BVB
Björn Schierenbeck|de|SVW
Stefan Schnoor|de|HSV,WOB
Christian Lenze|de|SGE||||SVW
Rainer Eisenhardt|de|||||VFB
Uwe Wassmer|de|S04
Blaise Mamoum||||||HSV,SVW
Christof Babatz|de|HSV
Hans-Joachim Abel|de|S04
Bobby Mimms|gb-eng|MCI,TOT
Bodo Jopp|de|VFB
Mirko Casper|de|||||LEV
Bogdan Müller|de|S04
Boné Uaferro|de|||||S04
Boris Kolb|de|||||SGE
Michael Kutzop|de|SVW
Boy Deul|nl|||||FCB
Bianca Rech|de|FCB
Edin Pepic|de|||||BMG,BVB
Görkem Can|de,tr|||||S04
Brian Kettle|gb-eng|LIV
Joseph Laumann|de|S04
Klaus Ondera|de|BVB
Simon Zoller|de|||||VFB
Simone Giacchetta|it|NAP
Tadeusz Krafft|pl|BVB
Tomasz Kosztowniak|pl|||||BVB
Vincent Rabiega|pl|||||RBL
Kay Wenschlag|de|SVW
Kevin Kratz|de|||||LEV
Lindsay Johnson|gb-eng|LIV
Jessic Ngankam|de|SGE
Neil Pointon|gb-eng|MCI
Stephan Schulz-Winge|de|BMG
Dennis Brinkmann|de|||||BVB
Iba May|de|WOB
Mike Rietpietsch|de|LEV
Florian Krebs|de|||||BVB
Christian Viet|de|||||BVB
Charlotte Wardlaw||CHE,LIV
Immanuël Pherai||BVB,HSV
Dennis Waidner|de|||||FCB
Daniela Sabatino|it|ACM
Can Bozdoğan|de,tr|S04
Maximilian Zaiser|de|FCB
Jonas Weik|de|||||VFB
Justin Butler||||||BVB,FCB
Aaron Herzog|de|BMG
Ayman Azhil|de|BVB,LEV
Conor Noß|de|BMG
Kaan Kurt|de|BMG||||S04
Lino Kasten|de|WOB
Luca Netz|de|BMG
Marco Rente|de|||||BVB
Dennis Borkowski|de|RBL
Maximilian Großer|de|||||HSV
Alexander Höck|de|||||LEV,SVW
Tiago Tomás|pt|VFB,WOB
Sébastien Corchia|fr|||||PSG
Niels Nkounkou|fr|SGE
Siegfried Grüninger|de|VFB
Isak Hansen-Aarøen||SVW||||MUN
Gerhard Heinze|de|VFB
Fynn Otto|de|SGE
Jabez Makanda|de|SGE
Ron Schallenberg|de|S04
Oscar Schönfelder|de|SVW
Lucas Gourna-Douath|fr|ROM
Klaus Bruckmann|de|LEV
Amy Carr||CHE||||ARS
Amira Arfaoui||LEV,SVW
Lucía Rodríguez|es|ATM,RMA
Nuria Rábano|es|BAR,WOB
Hanna Hamdi||BMG,S04
Merle Kirschstein||ACM,HSV
Camilla Küver|de|SGE,WOB
Paulina Krumbiegel|de|JUV,SGE
Livia Peng||CHE,SVW
Sophie Nachtigall||HSV,SGE
Julia Magerl||RBL,SVW
Michela Croatto||HSV,RBL
Justin Che|de|||||FCB
Axel Jüptner|de|VFB
Jarne Teulings|be|SGE
Ariana Arias||BAR,RMA,WOB
Sara Ezquerro||RMA||||ATM
Luna Vanzeir|be|SVW
Rainer Zietsch|de|VFB
Hannah Etzold||SVW||||RBL
Elena Mühlemann||SVW||||SGE
Jan Olschowsky|de|BMG
Yannick Brugger|de|SGE||||FCB
Elias Bördner|de|SGE
Louis Poznański|de,pl|||||FCB,SVW
Eren Dinkçi|de,tr|SVW
Markus Husterer|de|SGE,VFB||||FCB
Rocco Reitz|de|BMG,RBL
Mika Schroers|de|BMG
Kurtulus Öztürk|de,tr|||||BVB
Hans Eisele|de|VFB
Denis Baum|de|||||VFB
Marco Rapp|de|||||VFB
Armin Jäger|de|VFB
Klaus Bachlechner|it|INT
Miguel Baeza|es|||||RMA
Momo Cissé|fr|VFB
Karl Hein||ARS,SVW
Michael Zeyer|de|VFB
Günter Thiele|de|BMG
Michael Mayer|de|VFB
Joseph Boyamba|de|||||BVB,S04
Emanuel Emegha|nl|CHE
Timo Kern|de|FCB
Bright Arrey-Mbi|de|FCB||||CHE
David Tomić|de|||||VFB
Kilian Fischer|de|WOB
Julian Schwermann|de|||||BVB
Sergio Arribas|es|RMA
Marvin Park|es|RMA
Cem Türkmen|de,tr|LEV
Maxen Kapo|fr|PSG
Alexander Lungwitz|de|FCB
Lenny Borges|de|ACM||||FCB,HSV
Gerhard Welz|de|FCB,VFB
Christian Gomis|fr|||||PSG`.split('\n').map((l,i)=>{const sp=x=>x?x.split(','):[],[n,na,cl,al,po,tr,ju]=l.split('|');return{id:1e5+i,n,nats:sp(na),cl:sp(cl),po:sp(po),tr:sp(tr),ju:sp(ju),al:[...nameAlts(n),...(al?al.split('/').flatMap(nameAlts):[])]}});
