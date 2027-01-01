// Weitere Spieler und Trainer, nur zum Prüfen beim TicTacToe (Quellen: Wikidata, CC0; Titel- und Trainerlisten nach de.wikipedia.org)
// Name|Länder|Vereine als Spieler|andere Schreibweisen|Titel|Vereine als Trainer
const MORE=`Lionel Messi|ar|BAR,PSG||CL,WM
Cristiano Ronaldo|pt|JUV,MUN,RMA||CL,EM
Pelé|br|||WM
Diego Maradona|ar|BAR,NAP||WM
Neymar|br|BAR,PSG||CL
Zinédine Zidane|fr|JUV,RMA|Zinedine Zidane|CL,EM,WM|RMA
David Beckham|gb-eng|ACM,MUN,PSG,RMA||CL
Kylian Mbappé|fr|ASM,PSG,RMA||WM
Johan Cruyff|nl|BAR||CL|BAR
Francesco Totti|it|ROM||WM
Ronaldo|br|ACM,BAR,INT,RMA||WM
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
Robert Lewandowski|pl|BAR,BVB,FCB||CL,DFB
Mohamed Salah||CHE,LIV,ROM||CL
Andrés Iniesta|es|BAR||CL,EM,WM
Thierry Henry|fr|ARS,ASM,BAR,JUV||CL,EM,WM|ASM
Frank Lampard|gb-eng|CHE,MCI||CL|CHE
Michel Platini|fr|JUV||CL,EM
Lamine Yamal|es|BAR||EM,WM
Miroslav Klose|de|FCB,SVW||DFB,WM|FCB
Antoine Griezmann|fr|ATM,BAR||WM
Wayne Rooney|gb-eng|MUN||CL
Iker Casillas|es|RMA||CL,EM,WM
Kaká|br|ACM,RMA||CL,WM
Robin van Persie|nl|ARS,MUN
Erling Haaland||BVB,MCI||CL,DFB
Manuel Neuer|de|FCB,S04||CL,DFB,WM
Harry Kane|gb-eng|FCB,TOT||DFB
Steven Gerrard|gb-eng|LIV||CL
Jason Statham|gb-eng|MUN
Pep Guardiola|es|BAR,ROM||CL,DFB|BAR,FCB,MCI
Xavi|es|BAR||CL,EM,WM|BAR
Thomas Müller|de|FCB||CL,DFB,WM
George Weah||ACM,ASM,CHE,MCI,PSG
Eusébio|pt|||CL
Kevin De Bruyne|be|CHE,MCI,NAP,SVW,WOB||CL,DFB
Gareth Bale||RMA,TOT||CL
Ferenc Puskás|es|RMA||CL
Paul Pogba|fr|ASM,JUV,MUN||WM
Eden Hazard|be|CHE,RMA||CL
Didier Drogba||CHE||CL
Arjen Robben|nl|CHE,FCB,RMA||CL,DFB
Sadio Mané||FCB,LIV||CL
Arsène Wenger|fr||||ARS,ASM
Mario Balotelli|it|ACM,INT,LIV,MCI
Fernando Torres|es|ACM,ATM,CHE,LIV||CL,EM,WM
James Rodríguez||ASM,FCB,RMA||CL
Roberto Baggio|it|ACM,INT,JUV
Carlo Ancelotti|it|ACM,ROM||CL|ACM,CHE,FCB,JUV,NAP,PSG,RMA
Lukas Podolski|de|ARS,FCB,INT||DFB,WM
Samuel Eto’o||BAR,CHE,INT,RMA|Samuel Eto'o|CL
Gerard Piqué|es|BAR,MUN||CL,EM,WM
Gerd Müller|de|FCB||CL,DFB,EM,WM
Alfredo Di Stéfano|ar,es|RMA||CL|RMA
Sergio Ramos|es|PSG,RMA||CL,EM,WM
Jürgen Klopp|de|SGE||CL,DFB|BVB,LIV
Marco van Basten|nl|ACM||CL,EM
Olivier Giroud|fr|ACM,ARS,CHE||CL,WM
Gary Lineker|gb-eng|BAR,TOT
Romelu Lukaku|be|CHE,INT,MUN,NAP,ROM
Franck Ribéry|fr|FCB||CL,DFB
Andrij Schewtschenko||ACM,CHE|Andriy Shevchenko|CL
Thibaut Courtois|be|ATM,CHE,RMA||CL
Marcus Rashford|gb-eng|BAR,MUN
Xabi Alonso|es|FCB,LIV,RMA||CL,DFB,EM,WM|CHE,LEV,RMA
George Best||MUN||CL
Ryan Giggs||MUN||CL|MUN
Diego Forlán|uy|ATM,INT,MUN
Philipp Lahm|de|FCB,VFB||CL,DFB,WM
Alessandro Del Piero|it|JUV||CL,WM
Julio Iglesias|es|RMA
Andrea Pirlo|it|ACM,INT,JUV||CL,WM|JUV
Cesc Fàbregas|es|ARS,ASM,BAR,CHE||EM,WM
Ousmane Dembélé|fr|BAR,BVB,PSG||CL,DFB,WM
Toni Kroos|de|FCB,LEV,RMA||CL,DFB,WM
Edinson Cavani|uy|MUN,NAP,PSG
David Villa|es|ATM,BAR||CL,EM,WM
Dani Alves|br|BAR,JUV,PSG|Daniel Alves|CL
Lothar Matthäus|de|BMG,FCB,INT||DFB,EM,WM
Ángel Di María|ar|JUV,MUN,PSG,RMA||CL,WM
Fabio Cannavaro|it|INT,JUV,NAP,RMA||WM
Hugo Lloris|fr|TOT||WM
Paolo Maldini|it|ACM||CL
Michael Ballack|de|CHE,FCB,LEV||DFB
Oliver Kahn|de|FCB||CL,DFB,EM
Roberto Carlos|br|INT,RMA||CL,WM
Bobby Charlton|gb-eng|MUN||CL,WM
Raúl|es|RMA,S04||CL,DFB|RMA
Vinícius Júnior|br|RMA||CL
David de Gea|es|ATM,MUN
Jude Bellingham|gb-eng|BVB,RMA||CL,DFB
Joachim Löw|de|SGE,VFB||DFB,WM|VFB
Sergio Busquets|es|BAR||CL,EM,WM
John Terry|gb-eng|CHE||CL
Éric Cantona|fr|MUN|Eric Cantona
Ivan Rakitić|hr|BAR,S04||CL,DFB
Luís Figo|pt|BAR,INT,RMA||CL
Romário|br|BAR||WM
Son Heung-min||HSV,LEV,TOT
Paulo Dybala|ar|JUV,ROM||WM
Michael Owen|gb-eng|LIV,MUN,RMA
Casemiro|br|MUN,RMA||CL
Marcelo da Silva Júnior|br,es|RMA|Marcelo Vieira/Marcelo|CL
Rivaldo|br|ACM,BAR||CL,WM
Jordi Alba|es|BAR||EM
Carles Puyol|es|BAR||CL,EM,WM
Didier Deschamps|fr|CHE,JUV||CL,EM,WM|ASM,JUV
Jérôme Boateng|de|FCB,HSV,MCI||CL,DFB,WM
Riyad Mahrez||MCI||CL
Garrincha|br|||WM
Hernán Crespo|ar,it|ACM,CHE,INT
Marco Reus|de|BMG,BVB||DFB
Nemanja Vidić||INT,MUN||CL
Wesley Sneijder|nl|INT,RMA||CL
Edwin van der Sar|nl|JUV,MUN||CL
Raphaël Varane|fr|MUN,RMA||CL,WM
Louis van Gaal|nl|||CL,DFB|BAR,FCB,MUN
Robinho|br|ACM,MCI,RMA
Dennis Bergkamp|nl|ARS,INT
Yaya Touré||ASM,BAR,MCI||CL
Jürgen Klinsmann|de|ASM,FCB,INT,TOT,VFB||EM,WM|FCB
Mario Götze|de|BVB,FCB,SGE||DFB,WM
N’Golo Kanté|fr|CHE|N'Golo Kanté|CL,WM
Jordan Henderson|gb-eng|CHE,LIV||CL
David Silva|es|MCI||EM,WM
Gonzalo Higuaín|ar|ACM,CHE,JUV,NAP,RMA
Mario Mandžukić|hr|ACM,ATM,FCB,JUV,WOB||CL,DFB
Raheem Sterling|gb-eng|ARS,CHE,LIV,MCI
Diego Godín|uy|ATM,INT
Rodri|es|ATM,BAR,MCI||CL,EM,WM
Philippe Coutinho|br|BAR,FCB,INT,LIV||CL,DFB
Arturo Vidal||BAR,FCB,INT,JUV||DFB
Bastian Schweinsteiger|de|FCB,MUN||CL,DFB,WM
Ruud van Nistelrooy|nl|HSV,MUN,RMA|||MUN
Carlos Tévez|ar|JUV,MCI,MUN|Carlos Tevez|CL
Sami Khedira|de|JUV,RMA,VFB||CL,WM|RMA
Pepe|pt|RMA||CL,EM
Pepe Reina|es|ACM,BAR,FCB,LIV,NAP||EM,WM
Ruud Gullit|nl|ACM,CHE||CL,EM
Thiago Silva|br|ACM,CHE,PSG||CL
Alexis Sánchez||ARS,BAR,INT,MUN
Petr Čech||ARS,CHE||CL
Mats Hummels|de|BVB,FCB,ROM||DFB,WM
Juan Mata|es|CHE,MUN||CL,EM,WM
Rio Ferdinand|gb-eng|MUN||CL
Henrich Mchitarjan||ARS,BVB,INT,MUN,ROM|Henrikh Mkhitaryan
Lilian Thuram|fr|ASM,BAR,JUV||EM,WM
Arda Turan|tr|ATM,BAR
Víctor Valdés|es|BAR,MUN||CL,EM,WM
Achraf Hakimi|es|BVB,INT,PSG,RMA||CL
Virgil van Dijk|nl|LIV||CL
Alisson|br|LIV,ROM|Alisson Becker|CL
Nani|pt|MUN||CL,EM
Pierre-Emerick Aubameyang||ACM,ARS,ASM,BAR,BVB,CHE||DFB
Patrick Vieira|fr|ACM,ARS,INT,JUV,MCI||EM,WM
Ashley Cole|gb-eng|ARS,CHE,ROM||CL
David Luiz|br|ARS,CHE,PSG||CL
Diego Costa|br,es|ATM,CHE
Diogo Jota|pt|ATM,LIV
Javier Mascherano|ar|BAR,LIV||CL
Kevin Keegan|gb-eng|HSV,LIV||CL|MCI
Giorgio Chiellini|it|JUV,ROM||EM
Paul Scholes|gb-eng|MUN||CL
Keylor Navas||PSG,RMA||CL
Aaron Ramsey||ARS,JUV
Wojciech Szczęsny|pl|ARS,BAR,JUV,ROM
Bukayo Saka|gb-eng|ARS
Ivan Perišić|hr|BVB,FCB,INT,TOT,WOB||CL,DFB
Mario Gómez|de|FCB,VFB,WOB|Mario Gomez|CL,DFB
Xherdan Shaqiri||FCB,INT,LIV||CL,DFB
Javier Zanetti|ar|INT||CL
Roberto Firmino|br|LIV||CL
Paolo Rossi|it|ACM,JUV||CL,WM
Leonardo Bonucci|it|ACM,INT,JUV||EM
Álvaro Morata|es|ACM,ATM,CHE,JUV,RMA||CL,EM
Mikel Arteta|es|ARS,BAR,PSG|||ARS,MCI
Emmanuel Adebayor||ARS,ASM,MCI,RMA,TOT
Christo Stoitschkow||BAR|Hristo Stoichkov|CL
Deco|pt|BAR,CHE||CL
Pedri|es|BAR||EM,WM
Joshua Kimmich|de|FCB,RBL||CL,DFB
Álvaro Arbeloa|es|LIV,RMA||CL,EM,WM|RMA
Bruno Miguel Borges Fenandes|pt|MUN|Bruno Fernandes
Frank Rijkaard|nl|ACM||CL,EM|BAR
Klaas-Jan Huntelaar|nl|ACM,RMA,S04||DFB
Nicolas Anelka|fr|ARS,CHE,JUV,LIV,MCI,PSG,RMA||CL,EM
David Trezeguet|fr|ASM,JUV||EM,WM
Michael Laudrup||BAR,JUV,RMA||CL
Ferran Torres|es|BAR,MCI,PSG||EM,WM
André Schürrle|de|BVB,CHE,LEV,WOB||DFB,WM
Christian Eriksen||INT,MUN,TOT,WOB
Ashley Young|gb-eng|INT,MUN
Dani Carvajal|es|LEV,RMA||CL,EM
Michael Carrick|gb-eng|MUN,TOT||CL|MUN
Mario Kempes|ar|||WM
Éric Abidal|fr|ASM,BAR|Eric Abidal|CL
Patrice Evra|fr|ASM,JUV,MUN||CL
Memphis Depay|nl|ATM,BAR,MUN
Marc-André ter Stegen|de|BAR,BMG||CL
Ronald Koeman|nl|BAR||CL,EM|BAR
Luis Enrique|es|BAR,RMA||CL|BAR,PSG,ROM
Shinji Kagawa||BVB,MUN||DFB
Vincent Kompany|be|HSV,MCI||DFB|FCB
Edin Džeko||INT,MCI,ROM,S04,WOB
Gabriel Batistuta|ar|INT,ROM
Chicharito||LEV,MUN,RMA|Javier Hernández
Park Ji-sung||MUN|Park Ji-Sung|CL
Dunga|br|VFB||WM
Kai Havertz|de|ARS,CHE,LEV||CL
Diego Simeone|ar|ATM,INT|||ATM
Samuel Umtiti|fr|BAR||WM
David Alaba||FCB,RMA||CL,DFB
Salvatore Schillaci|it|INT,JUV
Dino Zoff|it|JUV,NAP||EM,WM|JUV
Raúl Albiol|es|NAP,RMA||EM,WM
Clarence Seedorf|nl|ACM,INT,RMA||CL|ACM
Filippo Inzaghi|it|ACM,JUV||CL,WM|ACM
Giuseppe Meazza|it|ACM,INT,JUV||WM|INT
Jens Lehmann|de|ACM,ARS,BVB,S04,VFB|||ARS
Per Mertesacker|de|ARS,SVW||DFB,WM
Theo Walcott|gb-eng|ARS
Falcao||ASM,ATM,CHE,MUN|Radamel Falcao
Ansu Fati|es|ASM,BAR
Takumi Minamino||ASM,LIV
İlkay Gündoğan|de|BAR,BVB,MCI||CL,DFB
Gheorghe Hagi||BAR,RMA
Gavi|es|BAR||WM
Rafael van der Vaart|nl|HSV,RMA,TOT
Dejan Lovren|hr|LIV||CL
Chwitscha Kwarazchelia||NAP,PSG|Khvicha Kvaratskhelia|CL
Julian Draxler|de|PSG,S04,WOB||DFB,WM
Federico Valverde|uy|RMA||CL
Arda Güler|tr|RMA|Αrda Güler|CL
Makoto Hasebe||SGE,WOB||DFB
Guus Hiddink|nl|||CL|CHE,RMA
Michael Essien||ACM,CHE,RMA||CL
Gianluigi Donnarumma|it|ACM,MCI,PSG||CL,EM
Davor Šuker|hr|ARS,RMA||CL
Samir Nasri|fr|ARS,MCI
Shkodran Mustafi|de|ARS,S04||WM
Declan Rice|gb-eng|ARS
César Azpilicueta||ATM,CHE||CL
Julián Álvarez|ar|ATM,MCI|Julián Alvarez|CL,WM
John Obi Mikel||CHE|Mikel John Obi|CL
Antonio Rüdiger|de|CHE,RMA,ROM,VFB||CL
Lautaro Martínez|ar|INT||WM
Wataru Endō||LIV,VFB
Dirk Kuyt|nl|LIV
Luke Shaw|gb-eng|MUN
Ole Gunnar Solskjær||MUN||CL|MUN
Isco|es|RMA||CL
Roberto Mancini|it|||EM|INT,MCI
Gennaro Gattuso|it|ACM||CL,WM|ACM,NAP
Alberto Gilardino|it|ACM||CL,WM
Cafu|br|ACM,ROM||CL,WM
Carlo Biotti|it|ACM
Divock Origi|be|ACM,LIV,WOB||CL
Emiliano Martínez|ar|ARS,CHE||WM
Ricardo Quaresma|pt|BAR,CHE,INT||EM
Thiago|es|BAR,FCB,LIV|Thiago Alcântara|CL,DFB|BAR
Branislav Ivanović||CHE||CL
Cole Palmer|gb-eng|CHE,MCI||CL
Karl-Heinz Rummenigge|de|FCB,INT||CL,DFB,EM
Mauro Icardi|ar,it|INT,PSG
Robbie Keane||INT,LIV,TOT
Antonio Conte|it|JUV||CL|CHE,INT,JUV,NAP,TOT
Jamie Carragher|gb-eng|LIV||CL
Peter Schmeichel||MCI,MUN||CL,EM
Jesús Navas|es|MCI||EM,WM
Phil Foden|gb-eng|MCI||CL
Gary Neville|gb-eng|MUN||CL
Dele Alli|gb-eng|TOT
Bebeto|br|||WM
Willian|br|ARS,CHE
Danny Welbeck|gb-eng|ARS,CHE,MUN
Thomas Vermaelen|be|ARS,BAR,ROM||CL
Santi Cazorla|es|ARS||EM
Bacary Sagna|fr|ARS,MCI
Martin Ødegaard||ARS,RMA
Sergio Romero|ar|ASM,MUN
Fábio Coentrão|pt|ASM,RMA||CL
Ricardo Carvalho|pt|ASM,CHE,RMA||CL,EM
Jakub Błaszczykowski|pl|BVB,WOB||DFB
Julio Cesar Soares Espíndola|br|INT|Júlio César|CL
Trent Alexander-Arnold|gb-eng|LIV,RMA||CL
Joe Hart|gb-eng|MCI,TOT
Mauricio Pochettino|ar|PSG|||CHE,MUN,PSG,TOT
José Ignacio Fernández Iglesias|es|RMA|Nacho|CL,EM
Daniele De Rossi|it|ROM||WM|ROM
Claudio Ranieri|it|ROM|||ASM,ATM,CHE,INT,JUV,NAP,ROM
Bruno Alves|pt|||EM
Mário Zagallo|br|||WM
Luiz Felipe Scolari|br|||WM|CHE
Kevin-Prince Boateng|de|ACM,BAR,BVB,S04,SGE,TOT||DFB
Franco Baresi|it|ACM||CL,WM
Marcel Desailly|fr|ACM,CHE||CL,EM,WM
Leonardo Nascimento de Araújo|br|ACM,PSG|Leonardo Araújo|WM|ACM,INT
Kyle Walker|gb-eng|ACM,MCI,TOT||CL
Nicklas Bendtner||ARS,JUV,WOB||DFB
Fabien Barthez|fr|ASM,MUN||CL,EM,WM
Bernardo Silva|pt|ASM,MCI,RMA||CL
Toby Alderweireld|be|ATM,TOT
Koke Resurrección|es|ATM|Koke
Dani Olmo|es|BAR,RBL||DFB,EM,WM
Raphinha|br|BAR
Jupp Heynckes|de|BMG||CL,DFB,EM,WM|BMG,FCB,LEV,RMA,S04,SGE
Ciro Immobile|it|BVB,JUV||EM
Timo Werner|de|CHE,RBL,TOT,VFB||CL,DFB
Mateo Kovačić|hr|CHE,INT,MCI,RMA||CL
Paul Breitner|de|FCB,RMA||CL,DFB,EM,WM
Michael Olise|fr|FCB||DFB
Leroy Sané|de|FCB,MCI,S04
Jamal Musiala|de|FCB||DFB
James Milner|gb-eng|LIV,MCI||CL
Fernandinho|br|MCI
Phil Jones|gb-eng|MUN
Marouane Fellaini|be|MUN
Vicente del Bosque|es|RMA||CL,EM,WM|RMA
Denis Dmitrijewitsch Tscheryschew|es|RMA|Denis Cheryshev|CL
Marcello Lippi|it|||CL,WM|INT,JUV,NAP
Patrick Kluivert|nl|ACM,BAR||CL
Alessandro Nesta|it|ACM||CL,WM
João Félix|pt|ACM,ATM,BAR,CHE
Granit Xhaka||ARS,BMG,LEV||DFB
Kepa|es|ARS,CHE,RMA|Kepa Arrizabalaga|CL
Jack Wilshere|gb-eng|ARS
Tomáš Rosický||ARS,BVB
Dimitar Berbatow||ASM,LEV,MUN,TOT|Dimitar Berbatov
Maxi Rodríguez|ar|ATM,LIV|Maxi Rodriguez
Axel Witsel|be|ATM,BVB||DFB
Thiago Motta|it|ATM,BAR,INT,PSG||CL|JUV
Claudio Bravo||BAR,MCI
Emre Can|de|BVB,FCB,JUV,LEV,LIV||DFB
Oscar|br|CHE
Benjamin Pavard|fr|FCB,INT,VFB||CL,DFB,WM
Diego Milito|ar|INT||CL
Rudi Völler|de|LEV,ROM,SVW||CL,WM|LEV,ROM
Lucas Vázquez|es|LEV,RMA||CL
Cody Gakpo|nl|LIV
Nicolás Otamendi|ar|MCI||WM
Rodrygo|br|RMA||CL
Eduardo Camavinga|fr|RMA||CL
Atsuto Uchida||S04||DFB
Jan Vertonghen|be|TOT
Bobby Robson|gb-eng||||BAR
Rafael Benítez|es|||CL|CHE,INT,LIV,NAP,RMA
Alexandre Pato|br|ACM,CHE
Bojan Krkić|es|ACM,BAR,ROM||CL
Fabio Capello|it|ACM,JUV,ROM||CL|ACM,JUV,RMA,ROM
Rafael Leão|pt|ACM
Adrien Rabiot|fr|ACM,JUV,PSG
Kolo Touré||ARS,LIV,MCI
Gabriel Jesus|br|ARS,BAR,MCI
Juan Román Riquelme|ar|BAR
João Cancelo|pt|BAR,FCB,INT,JUV,MCI
Frenkie de Jong|nl|BAR
Jadon Sancho|gb-eng|BVB,CHE,MUN||DFB
Alexander Isak||BVB,LIV||DFB
Hakim Ziyech||CHE||CL
Enzo Fernández|ar|CHE,MCI||WM
Andreas Brehme|de|FCB,INT||DFB,WM|VFB
Gōtoku Sakai||HSV,VFB
John Stones|gb-eng|INT,MCI||CL
Claudio Marchisio|it|JUV
Fernando Llorente|es|JUV,NAP,TOT||EM,WM
Blaise Matuidi|fr|JUV,PSG||WM
Kenny Dalglish||LIV||CL|LIV
Chris Smalling|gb-eng|MUN,ROM
Victor Osimhen||NAP,WOB
Marco Verratti|it|PSG||EM
Richarlison|br|TOT
Cacau|de|VFB
Roberto Rivelino|br||Rivellino|WM
Just Fontaine|fr||||PSG
Mark van Bommel|nl|ACM,BAR,FCB||CL,DFB|WOB
Sulley Muntari||ACM,INT
Adil Rami|fr|ACM||WM
Giovanni van Bronckhorst|nl|ARS,BAR||CL|LIV
Takuma Asano||ARS,VFB
Rafael Márquez||ASM,BAR||CL
Luis Aragonés|es|ATM,RMA|||ATM,BAR
Ibrahim Afellay|nl|BAR,S04||CL
Pedro|es|BAR,CHE,ROM||CL,EM,WM
Claude Makelélé|fr|CHE,PSG,RMA|Claude Makélélé|CL
Gary Cahill|gb-eng|CHE||CL
Daley Blind|nl|FCB,MUN
Luis Díaz||FCB,LIV||DFB
Kingsley Coman|fr|FCB,JUV,PSG||CL,DFB
Marco Materazzi|it|INT||CL,WM
Andrea Barzagli|it|JUV,WOB||WM
Benedikt Höwedes|de|JUV,S04||DFB,WM
Federico Chiesa|it|JUV,LIV||EM
Marcos Rojo|ar|MUN
Lorenzo Insigne|it|NAP||EM
Marco Asensio|es|PSG,RMA||CL
Rui Patrício|pt|ROM||EM
Gordon Banks|gb-eng|||WM
Antonio Cassano|it|ACM,INT,RMA,ROM
Rui Costa|pt|ACM||CL
Hakan Çalhanoğlu|tr|ACM,HSV,INT,LEV
Christian Pulisic||ACM,BVB,CHE||CL,DFB
Stephan El Shaarawy|it|ACM,ASM,ROM
Robert Pires|fr|ARS||EM,WM
Maicon|br|ASM,INT,MCI,ROM||CL
João Moutinho|pt|ASM||EM
Anthony Martial|fr|ASM,MUN|Felipe Hernández del Ángel
Henrik Larsson||BAR,MUN||CL|BAR
Sergi Roberto|es|BAR||CL
Tito Vilanova|es|BAR|||BAR
Marc Cucurella|es|BAR,CHE,RMA|Marc Hagit Cucurella|EM,WM
Laurent Blanc|fr|BAR,INT,MUN,NAP||EM,WM|PSG
Raúl Meireles|pt|CHE,LIV|Raul Meireles
Florent Malouda|fr|CHE||CL
Daniel Sturridge|gb-eng|CHE,LIV,MCI||CL
Bixente Lizarazu|fr|FCB,PSG||CL,DFB,EM,WM
Landon Donovan||FCB,LEV
Hansi Flick|de|FCB||CL,DFB|BAR,FCB
Hakan Şükür|tr|INT
Vedran Ćorluka|hr|LEV,MCI,TOT
Milan Baroš||LIV||CL
Jack Grealish|gb-eng|MCI||CL
Paul Gascoigne|gb-eng|TOT
Sven-Göran Eriksson|||||MCI,ROM
Luigi Riva|it||Gigi Riva|EM
Unai Emery|es||||ARS,PSG
Nico Williams|es|||EM,WM
Thomas Tuchel|de|||CL,DFB|BVB,CHE,FCB,PSG
Edgar Davids|nl|ACM,BAR,INT,JUV,TOT||CL
David Ospina Ramírez||ARS,NAP|David Ospina
William Gallas|fr|ARS,CHE,TOT
Serge Gnabry|de|ARS,FCB,SVW||CL,DFB
Eric Dier|gb-eng|ASM,FCB,TOT
Aurélien Tchouaméni|fr|ASM,RMA||CL
Martín Demichelis|ar|ATM,FCB,MCI||DFB|FCB,RBL
Lucas Hernández|fr|ATM,FCB,PSG|Lucas Hernandez|CL,DFB,WM
Miralem Pjanić||BAR,JUV,ROM
Jari Litmanen||BAR,LIV||CL
Jules Koundé|fr|BAR
Nuri Şahin|tr|BVB,LIV,RMA,SVW||DFB|BVB
Ivica Olić|hr|FCB,HSV,WOB||DFB
Douglas Costa de Souza|br|FCB,JUV|Douglas Costa|DFB
Matthijs de Ligt|nl|FCB,JUV,MUN
Adriano Leite Ribeiro|br|INT,ROM|Adriano
Zbigniew Boniek|pl|JUV,ROM||CL
Florian Wirtz|de|LEV,LIV||DFB
Ryan Babel|nl|LIV
Alexis Mac Allister|ar|LIV||WM
Gareth Barry|gb-eng|MCI
John O’Shea||MUN|John O'Shea|CL
Massimiliano Allegri|it|NAP|||ACM,JUV,NAP
Désiré Doué|fr|PSG||CL
Fernando Gago|ar|RMA,ROM
Jermain Defoe|gb-eng|TOT
Fritz Walter|de|||WM
Mikel Oyarzabal|es|||EM,WM
Jean-Pierre Papin|fr|ACM,FCB||CL
Nacho Monreal|es|ARS
Alex Oxlade-Chamberlain|gb-eng|ARS,LIV||CL
Junichi Inamoto||ARS,SGE
Mikel Merino|es|ARS,BVB||DFB,EM,WM
Javier Saviola|ar|ASM,BAR,RMA
John Arne Riise||ASM,LIV,ROM||CL
Ramón Díaz|ar|ASM,INT,NAP
Filipe Luís|br|ATM,CHE|||ASM
Lucas Digne|fr|BAR,PSG,ROM
Paulinho|br|BAR,TOT
Andreas Christensen||BAR,BMG,CHE||CL
Berti Vogts|de|BMG||DFB,EM,WM|LEV
Salomon Kalou||CHE||CL
Mason Mount|gb-eng|CHE,MUN||CL
Jorginho|br|FCB,LEV||WM
Renato Sanches|pt|FCB,PSG,ROM||EM
Luca Toni|it|FCB,JUV,ROM||DFB,WM
Leon Goretzka|de|FCB,S04||CL,DFB
Esteban Cambiasso|ar|INT,RMA||CL
Marko Arnautović||INT,SVW
Daniel Passarella|ar|INT||WM
Omar Sívori|ar,it|JUV,NAP
Giovanni Trapattoni|it|JUV||CL,DFB|ACM,FCB,INT,JUV,VFB
Fabio Quagliarella|it|JUV,NAP
Simon Mignolet|be|LIV||CL
Peter Crouch|gb-eng|LIV,TOT
Georginio Wijnaldum|nl|LIV,PSG,ROM||CL
Ibrahima Konaté|fr|LIV,RBL,RMA
Jesse Lingard|gb-eng|MUN
Dries Mertens|be|NAP
Careca|br|NAP
Raymond Kopa|fr|RMA||CL
Steve Mandanda|fr|||WM
Bobby Moore|gb-eng|||WM
Lionel Scaloni|ar|||WM
Gianluca Zambrotta|it|ACM,BAR,JUV||WM
Simon Kjær||ACM,ROM,WOB
Gervinho||ARS,ROM
Héctor Bellerín|es|ARS,BAR
Łukasz Fabiański|pl|ARS
Maarten Stekelenburg|nl|ASM,ROM
Youri Djorkaeff|fr|ASM,INT,PSG||EM,WM
Youri Tielemans|be|ASM,MUN
Jasper Cillessen|nl|BAR
Rüştü Reçber|tr|BAR
Frank de Boer|nl|BAR||CL|INT
Marko Marin|de|BMG,CHE,SVW
Yann Sommer||BMG,FCB,INT
Roman Weidenfeller|de|BVB||DFB,WM
Juan Cuadrado||CHE,INT,JUV
Glen Johnson|gb-eng|CHE,LIV
Reece James|gb-eng|CHE||CL
Juan Sebastián Verón|ar|CHE,INT,MUN
Nemanja Matić||CHE,MUN,ROM
Holger Badstuber|de|FCB,S04,VFB||CL,DFB
Javi Martínez|es|FCB||CL,DFB,EM,WM
Alphonso Davies||FCB||CL,DFB
Dejan Stanković||INT||CL
Wálter Samuel|ar|INT,RMA,ROM|Walter Samuel|CL
Aleksandar Kolarov||INT,MCI,ROM
Arkadiusz Milik|pl|JUV,LEV,NAP
Danilo Luiz da Silva|br|JUV,MCI,RMA|Danilo|CL
Denis Law||MCI,MUN
Darren Fletcher||MUN||CL|MUN
Marcos Aoas Correa|br|PSG,ROM|Marquinhos|CL
Santiago Bernabéu|es|RMA
Ezequiel Garay|ar|RMA
Pierre Littbarski|de|||DFB,WM|WOB
Julian Nagelsmann|de||||FCB,RBL
Peter Bosz|nl||||BVB,LEV
Christian Vieri|it|ACM,ASM,ATM,INT,JUV
Sokratis||ACM,ARS,BVB,SVW|Sokratis Papastathopoulos|DFB
Daniele Massaro|it|ACM,ROM||CL,WM
Dida|br|ACM||CL,WM
Mattia De Sciglio|it|ACM,JUV
Gianni Rivera|it|ACM||CL,EM
Ignazio Abate|it|ACM,NAP
Luka Jović||ACM,RMA,SGE||CL,DFB
Brahim Abdelkader Díaz||ACM,MCI,RMA|Brahim Díaz|CL
Philippe Mexès|fr|ACM,ROM
Stephan Lichtsteiner||ARS,JUV
Laurent Koscielny|fr|ARS
José Antonio Reyes|es|ARS,ATM,RMA
Alexandre Lacazette|fr|ARS
Yannick Carrasco|be|ASM,ATM
Fabinho|br|ASM,LIV,RMA||CL
Joan Capdevila|es|ATM||EM,WM
Kieran Trippier|gb-eng|ATM,MCI,TOT
John Heitinga|nl|ATM|||LIV
Éver Banega|ar|ATM,INT
Julen Lopetegui|es|BAR,RMA|||RMA
Giovani dos Santos||BAR,TOT
Anthony Gordon|gb-eng|BAR
Pau Cubarsí|es|BAR||WM
Matthias Ginter|de|BMG,BVB||DFB,WM
Thomas Meunier|be|BVB,PSG||DFB
Claudio Pizarro||CHE,FCB,SVW||CL,DFB
Ross Barkley|gb-eng|CHE
Paulo Ferreira|pt|CHE||CL
Joe Cole|gb-eng|CHE,LIV
Eric Maxim Choupo-Moting||FCB,HSV,PSG,S04|Éric Maxim Choupo-Moting
Lúcio|br|FCB,INT,JUV,LEV||CL,DFB,WM
Owen Hargreaves|gb-eng|FCB,MCI,MUN||CL,DFB
Giorgos Karagounis||INT||EM
Stefan de Vrij|nl|INT
Marcelo Brozović|hr|INT
Leandro Paredes|ar|JUV,PSG,ROM||WM
Domagoj Vida|hr|LEV
Hajime Hosogai||LEV,VFB
Emile Heskey|gb-eng|LIV
Djibril Cissé|fr|LIV||CL
Andy Robertson||LIV,TOT||CL
Dominik Szoboszlai||LIV,RBL||DFB
Iago Aspas|es|LIV
Aymeric Laporte|es,fr|MCI||CL,EM,WM
Ander Herrera|es|MUN,PSG
Fabián Ruiz|es|NAP,PSG|Fabián|CL,EM,WM
Hatem Ben Arfa|fr|PSG
Presnel Kimpembe|fr|PSG||CL,WM
Osvaldo Ardiles|ar|PSG,TOT||WM|TOT
Éder Gabriel Militão|br|RMA|Éder Militão|CL
Danny Rose|gb-eng|TOT
Aaron Lennon|gb-eng|TOT
Moussa Sissoko|fr|TOT
Peter Shilton|gb-eng|||CL
Unai Simón|es|||EM,WM
Riccardo Montolivo|it|ACM
Nigel de Jong|nl|ACM,HSV,MCI
Paulo Futre|pt|ACM,ATM||CL
Alessandro Florenzi|it|ACM,PSG,ROM||EM
Manuel Locatelli|it|ACM,JUV||EM
Matteo Darmian|it|ACM,INT,MUN
Gilberto Silva|br|ARS||WM
Sol Campbell|gb-eng|ARS,TOT
Emmanuel Petit|fr|ARS,ASM,BAR,CHE||EM,WM
Bernd Leno|de|ARS,LEV,VFB
Jorge Luiz Frello Filho|it|ARS,CHE,NAP|Jorginho|CL,EM
Gabriel Martinelli|br|ARS
Neto|br|ARS,BAR,JUV
Eiður Guðjohnsen||ASM,BAR,CHE,TOT||CL
Jérémy Toulalan|fr|ASM
Breel Embolo||ASM,BMG,S04
Danijel Subašić|hr|ASM
Rodrigo de Paul|ar|ATM|Rodrigo De Paul|WM
Marcos Llorente|es|ATM,RMA||CL,WM
Robert Enke|de|BAR,BMG
Txiki Begiristain|es|BAR
Martín Cáceres|uy|BAR,JUV||CL
Johan Neeskens|nl|BAR||CL
Mark Schwarzer||CHE||DFB
Kalidou Koulibaly|fr|CHE,NAP
Gianluca Vialli|it|CHE,JUV||CL|CHE
Victor Moses||CHE,INT,LIV
Sepp Maier|de|FCB||CL,DFB,EM,WM
Hamit Altıntop|tr|FCB,RMA,S04||DFB
Niko Kovač|hr|FCB,HSV,LEV||DFB|ASM,BVB,FCB,SGE,WOB
Daniel Van Buyten|be|FCB,HSV,MCI||CL,DFB
Medhi Benatia||FCB,JUV,ROM||DFB
Jonathan Tah|de|FCB,HSV,LEV||DFB
Hernanes|br|INT,JUV
Giacinto Facchetti|it|INT||CL,EM
Radja Nainggolan|be|INT,ROM
André Onana||INT,MUN
Bradley Barcola|fr|LIV,PSG||CL
Adam Lallana|gb-eng|LIV||CL
Álvaro Negredo|es|MCI,RMA||EM
Ederson|br|MCI||CL
Pablo Zabaleta|ar|MCI
Rafael|br|MUN|Rafael Pereira da Silva
Teddy Sheringham|gb-eng|MUN,TOT||CL
Scott McTominay||MUN,NAP
Lisandro Martínez|ar|MUN||WM
Jonny Evans||MUN||CL
Javier Pastore|ar|PSG,ROM
Nuno Mendes|pt|PSG||CL
Fernando Hierro|es|RMA||CL|RMA
Jorge Valdano|ar|RMA||WM|RMA
Gerald Vanenburg|nl|||CL,EM
Carlos Queiroz|pt||||RMA
Dick Advocaat|nl||||BMG
Carlos Alberto Torres|br||Carlos Alberto|WM
Gunnar Nordahl||ACM,ROM
Yoann Gourcuff|fr|ACM
Roberto Ayala|ar|ACM,NAP
Ricardo Rodríguez||ACM,WOB|Ricardo Rodriguez|DFB
Lucas Biglia|ar|ACM
Theo Hernández|fr|ACM,ATM,RMA|Théo Hernandez/Théo Hernández|CL
Franck Kessié||ACM,BAR
Jérémy Ménez|fr|ACM,ASM,PSG,ROM
Sead Kolašinac||ARS,S04
Gaël Clichy|fr|ARS,MCI
Nwankwo Kanu||ARS,INT||CL
David Raya|es|ARS||EM,WM
Kieran Gibbs|gb-eng|ARS
William Saliba|fr|ARS
Olexandr Sintschenko||ARS,MCI|Oleksandr Zinchenko
Denis Zakaria||ASM,BMG,CHE,JUV
Julio Salinas|es|ATM,BAR||CL
Emre Belözoğlu|tr|ATM,INT
José María Giménez|uy|ATM
Luuk de Jong|nl|BAR,BMG
Ernesto Valverde|es|BAR|||BAR
Nélson Semedo|pt|BAR
Matthias Sammer|de|BVB,INT,VFB||CL,EM|BVB,VFB
Raphaël Guerreiro|pt|BVB,FCB||DFB,EM
Manuel Akanji||BVB,INT,MCI||CL,DFB
Adrian Mutu||CHE,INT,JUV
Uli Hoeneß|de|FCB||CL,DFB,EM,WM
Álvaro Odriozola|es|FCB,RMA||CL,DFB
Naohiro Takahara||HSV,SGE
Uwe Seeler|de|HSV||DFB
Obafemi Martins||INT,WOB
Giuseppe Bergomi|it|INT||WM
Nicolò Barella|it|INT||EM
Denzel Dumfries|nl|INT,RMA
Ian Rush||JUV,LIV||CL
Rodrigo Bentancur|uy|JUV,TOT
Andy Carroll|gb-eng|LIV
Darwin Núñez|uy|LIV
Rúben Dias|pt|MCI||CL
Rayan Cherki|fr|MCI
Wes Brown|gb-eng|MUN||CL
Tomasz Kuszczak|pl|MUN||CL
Anderson Luís de Abreu Oliveira|br|MUN|Anderson|CL
Ezequiel Lavezzi|ar|NAP,PSG
Salvatore Sirigu|it|NAP,PSG||EM
Kevin Trapp|de|PSG,SGE
Paulo Roberto Falcão|br|ROM
Erik Lamela|ar|ROM,TOT
Daichi Kamada||SGE||DFB
Hélder Postiga|pt|TOT
Guido Buchwald|de|VFB||WM
Ottmar Hitzfeld|de|VFB||CL,DFB|BVB,FCB
Arne Friedrich|de|WOB
Carlos Marchena|es|||EM,WM
Djalma Santos|br||Neymar Mbappé|WM
Nikola Kalinić|hr|ACM,ATM,ROM
Christian Panucci|it|ACM,ASM,CHE,INT,RMA,ROM||CL
Philippe Senderos||ACM,ARS
Niclas Füllkrug|de|ACM,BVB,SVW
Alberto Aquilani|it|ACM,JUV,LIV,ROM
Mario Pašalić|hr|ACM,ASM,CHE
Aljaksandr Hleb||ARS,BAR,VFB,WOB|Aliaksandr Hleb
Eduardo Alves da Silva|hr|ARS|Eduardo da Silva
Andrew Cole|gb-eng|ARS,MCI,MUN|Andy Cole|CL
Alex Song||ARS,BAR
David Seaman|gb-eng|ARS,MCI
Mathieu Debuchy|fr|ARS
Dani Ceballos|es|ARS,RMA||CL
Noni Madueke|gb-eng|ARS,CHE
Manuel Almunia|es|ARS
Kamil Glik|pl|ASM
Nacer Chadli|be|ASM,TOT
Šime Vrsaljko|hr|ATM,INT
Alexander Sørloth||ATM,RBL
Ademola Lookman||ATM,RBL
Marc Bartra|es|BAR,BVB||CL,DFB
Paco Alcácer|es|BAR,BVB
Seydou Keita||BAR,ROM||CL
Ronald Araújo|uy|BAR,LIV
Phillip Cocu|nl|BAR
Dante|br|BMG,FCB,WOB||CL,DFB|FCB
Michy Batshuayi|be|BVB,CHE,SGE
Niklas Süle|de|BVB,FCB||CL,DFB
Ben Chilwell|gb-eng|CHE||CL
Gianfranco Zola|it|CHE,NAP|||CHE
Kurt Zouma|fr|CHE||CL
Anatolij Tymoschtschuk||FCB|Anatolii Tymoshchuk|CL,DFB
Dayot Upamecano|fr|FCB,RBL||DFB
Ryan Gravenberch|nl|FCB,LIV
Uwe Bein|de|HSV,SGE||WM
Felix Magath|de|HSV||CL,DFB,EM|FCB,HSV,S04,SGE,SVW,VFB,WOB
Siniša Mihajlović||INT,ROM||CL|ACM
Rodrigo Palacio|ar|INT
Mauro Camoranesi|it|JUV,VFB||WM
Federico Bernardeschi|it|JUV||EM
Sami Hyypiä||LEV,LIV||CL|LEV
Sardar Azmoun||LEV,ROM
Jerzy Dudek|pl|LIV,RMA||CL
Joey Barton|gb-eng|MCI
Jô|br|MCI
Wout Weghorst|nl|MUN,WOB
Ben Foster|gb-eng|MUN
Kobbie Mainoo|gb-eng|MUN
Pablo Sarabia|es|PSG,RMA
Lucas Moura|br|PSG,TOT
Vitinha|pt|PSG||CL
Guti|es|RMA||CL
Didi|br|RMA||WM
Ferland Mendy|fr|RMA||CL
Gerardo Martino|ar||||BAR
César Luis Menotti|ar|||WM|ATM,BAR
Fatih Terim|tr||||ACM
Maurizio Sarri|it||||CHE,JUV,NAP
Luciano Spalletti|it||||INT,JUV,NAP,ROM
Nabil Fekir|fr|||WM
Erik ten Hag|nl||||FCB,LEV,MUN
Jairzinho|br|||WM
Nílton Santos|br|||WM
Zinho|br|||WM
Ivan Strinić|hr|ACM,NAP
Oliver Bierhoff|de|ACM,ASM,BMG,HSV||EM
Alcides Ghiggia|it,uy|ACM,ROM||WM
Massimo Ambrosini|it|ACM,ROM||CL
Alessandro Costacurta|it|ACM||CL
Demetrio Albertini|it|ACM,ATM,BAR||CL
Mike Maignan|fr|ACM
Davide Astori|it|ACM,ROM
André Silva|pt|ACM,RBL,SGE,SVW||DFB
Christian Abbiati|it|ACM,ATM,JUV
Leandro Trossard|be|ARS
Marc Overmars|nl|ARS,BAR||CL
Tony Adams|gb-eng|ARS
Lucas Torreira|uy|ARS,ATM
Thomas Lemar|fr|ASM,ATM||WM
Stevan Jovetić||ASM,INT,MCI
Saúl|es|ATM,CHE|Saúl Ñíguez
Hugo Sánchez||ATM,RMA
Juan Francisco Torres|es|ATM,RMA|Juanfran Torres/Juanfran|EM
Matheus Cunha|br|ATM,MUN,RBL
André Gomes|pt|BAR||EM
Jon Andoni Goikoetxea|es|BAR||CL
Manu Trigueros|es|BAR
Arthur Melo|br|BAR,JUV,LIV
Eric García|es|BAR,MCI||WM
Daniel Güiza|es|BAR|Daniel González Güiza|EM
Marcell Jansen|de|BMG,FCB,HSV||DFB
Marcus Thuram|fr|BMG,INT
Thorgan Hazard|be|BMG,BVB,CHE||DFB
Torsten Frings|de|BVB,FCB,SVW||DFB
Jürgen Kohler|de|BVB,FCB,JUV||CL,EM,WM
Robert Green|gb-eng|CHE
Khalid Boulahrouz|nl|CHE,HSV,VFB
Luiz Gustavo|br|FCB,WOB||CL,DFB
Corentin Tolisso|fr|FCB||CL,DFB,WM
Fabio Grosso|it|INT,JUV||WM
Piotr Zieliński|pl|INT,NAP
Vincenzo Iaquinta|it|JUV||WM
Leonardo Spinazzola|it|JUV,NAP,ROM||EM
Angelos Charisteas||LEV,S04,SVW|Aggelos Charisteas|DFB,EM
Patrik Schick||LEV,RBL,ROM||DFB
Alberto Moreno|es|LIV||CL
Loris Karius|de|LIV,S04
Louis Saha|fr|MUN,TOT||CL
Gabriel Heinze|ar|MUN,PSG,RMA,ROM
José Callejón|es|NAP,RMA
Guillermo Stábile|ar|NAP
Yohan Cabaye|fr|PSG
Vedad Ibišević||PSG,S04,VFB
Jay-Jay Okocha||PSG,SGE
Francisco Gento|es|RMA|Paco Gento|CL
Claudio Caniggia|ar|ROM
Yasuhiko Okudera||SVW||DFB
Rinus Michels|nl|||CL,EM|BAR,LEV
Fernando Santos|pt|||EM
André Villas-Boas|pt||||CHE,INT,TOT
Müller|br|||WM
Carlos Alberto Parreira|br|||WM
Ante Rebić|hr|ACM,RBL,SGE||DFB
Kacha Kaladse||ACM|Kakha Kaladze|CL
Emerson|br|ACM,JUV,LEV,RMA,ROM
Zvonimir Boban|hr|ACM||CL
Roberto Donadoni|it|ACM||CL|NAP
Charles De Ketelaere|be|ACM
Diogo Dalot|pt|ACM,MUN
Sylvain Wiltord|fr|ARS||EM
Thomas Partey||ARS,ATM
Eberechi Eze|gb-eng|ARS
Abou Diaby|fr|ARS
Benjamin Mendy|fr|ASM,MCI||WM
Jan Koller||ASM,BVB
Vavá|br|ATM||WM
Cristian Romero|ar|ATM,JUV,TOT||WM
Robert Prosinečki|hr|BAR,RMA||CL
Richard Witschge|nl|BAR
Mark Hughes||BAR,CHE,FCB,MUN|||MCI
Luis Suárez|es|BAR,INT||CL,EM|INT
Marcos Alonso|es|BAR,CHE,RMA|Marcos Alonso Mendoza|CL
Adama Traoré|es|BAR||CL
Karim Adeyemi|de|BAR,BVB
Fermín López|es|BAR||EM
Michael Bradley||BMG,ROM
Łukasz Piszczek|pl|BVB||DFB|BVB
Marcel Schmelzer|de|BVB||DFB
Julian Brandt|de|BVB,LEV||DFB
Steven Pienaar||BVB,TOT
Nathan Aké|nl|CHE,MCI||CL
Ramires|br|CHE||CL
Wayne Bridge|gb-eng|CHE,MCI
Thomas Hitzlsperger|de|FCB,VFB,WOB
Roque Santa Cruz|es|FCB,MCI||DFB
Paolo Guerrero||FCB,HSV
Franz Josef Strauß|de|FCB
Sandro Mazzola|it|INT||CL,EM
Iván Zamorano||INT,RMA
Nicolás Burdisso|ar|INT,ROM
Goran Pandev||INT,NAP||CL
Robin Gosens|de|INT,S04
Antonio Candreva|it|INT,JUV
Silvio Piola|it|JUV||WM
Alex Sandro|br|JUV
Mirko Vučinić||JUV,ROM
Lars Bender|de|LEV
Harry Kewell||LIV||CL
Joe Gomez|gb-eng|LIV||CL
Joel Matip||LIV,S04|Joël Matip|CL,DFB
Joško Gvardiol|hr|MCI,RBL||DFB
Jérémy Doku|be|MCI
Dwight Yorke||MUN||CL
Edmundo|br|NAP
Giovanni Di Lorenzo|it|NAP||EM
João Neves|pt|PSG||CL
Alphonse Aréola|fr|PSG,RMA|Alphonse Areola|WM
Diego Lugano|uy|PSG
Roberto Soldado|es|RMA,TOT
Christian Karembeu|fr|RMA||CL,EM,WM
Emilio Butragueño|es|RMA
Andrea Belotti|it|ROM||EM
Vincenzo Montella|it|ROM|||ACM,ROM
Kevin Kurányi|de|S04,VFB
Wynton Rufer||SVW||DFB
Niko Kranjčar|hr|TOT
Stipe Pletikosa|hr|TOT
Simone Inzaghi|it||||INT
Ernst Happel||||CL,DFB|HSV
José Pedro Cea|uy||Pedro Cea|WM
Geoff Hurst|gb-eng|||WM|CHE
Luizão|br|||WM
Cesare Maldini|it|ACM||CL|ACM
Juan Schiaffino|it,uy|ACM,ROM|Juan Alberto Schiaffino|WM
Francesco Toldo|it|ACM,INT
Jon Dahl Tomasson||ACM,VFB||CL
Asmir Begović||ACM,CHE
Lucas Paquetá|br|ACM
Christopher Nkunku|fr|ACM,CHE,PSG,RBL||DFB
Marco Borriello|it|ACM,JUV,ROM
Sergiño Dest||ACM,BAR
Denis Suárez|es|ARS,BAR,MCI|Denís Suárez
Lassana Diarra|fr|ARS,CHE,PSG,RMA
Bruno Guimarães|br|ARS
Diego Benaglio||ASM,VFB,WOB||DFB
Wissam Ben Yedder|fr|ASM
Basile Boli|fr|ASM||CL
Morgan De Sanctis|it|ASM,JUV,NAP,ROM
Tiago|pt|ATM,CHE,JUV|Tiago Mendes
Nahuel Molina|ar|ATM,ROM||WM
Bernd Schuster|de|ATM,BAR,LEV,RMA||EM|RMA
Gaizka Mendieta|es|BAR
Allan Simonsen||BAR,BMG
Aleix Vidal|es|BAR,RMA
Ko Itakura||BMG,MCI,S04|Kō Itakura
Andreas Möller|de|BVB,JUV,S04,SGE||CL,DFB,EM,WM
Kevin Großkreutz|de|BVB,VFB||DFB,WM
Scott Parker|gb-eng|CHE,TOT
Mehmet Scholl|de|FCB||CL,DFB,EM|FCB
Rafinha|br|FCB,S04||CL,DFB
Valon Behrami||HSV,NAP
Álvaro Recoba|uy|INT
Cristian Chivu||INT,ROM||CL|INT
Igor Tudor|hr|JUV|||JUV,TOT
Gaetano Scirea|it|JUV||CL,WM
Enzo Maresca|it|JUV|||CHE,MCI
Simone Pepe|it|JUV,ROM
Moise Kean|it|JUV,PSG
Randal Kolo|fr|JUV,PSG,SGE,TOT|Randal Kolo Muani
Renato Augusto|br|LEV
Mamadou Sakho|fr|LIV,PSG
Craig Bellamy||LIV,MCI
Stewart Downing|gb-eng|LIV
Christian Benteke|be|LIV
Fabian Delph|gb-eng|MCI
Gerónimo Rulli|ar|MCI||WM
Mason Greenwood|gb-eng|MUN
Raymond Domenech|fr|PSG
Xavi Simons|nl|PSG,RBL,TOT
Grzegorz Krychowiak|pl|PSG
Justin Kluivert|fr|RBL
Esteban Granero|es|RMA
Endrick|br|RMA
Nico Paz|ar|RMA||CL
Hugo Almeida|pt|SVW||DFB
Deniz Undav|de|VFB||DFB
Wolfgang Overath|de|||DFB,WM
Roy Hodgson|gb-eng||||INT,LIV
Harry Redknapp|gb-eng||||TOT
Cláudio Taffarel|br|||WM|LIV
Nicolás Tagliafico|ar|||WM
Andoni Iraola|es||||LIV
Dejan Savićević||ACM||CL
Massimo Oddo|it|ACM,FCB,NAP||CL,WM|ACM
Jaap Stam|nl|ACM,MUN||CL
Marco Amelia|it|ACM,CHE,ROM||WM
Mathieu Flamini|fr|ACM,ARS
Giampaolo Pazzini|it|ACM,INT
Brian Laudrup||ACM,CHE,FCB||CL,EM
Yossi Benayoun||ARS,CHE,LIV
Cédric Soares|pt|ARS,INT||EM
Martín Zubimendi|es|ARS||EM,WM
Folarin Balogun||ARS,ASM
Fernando Morientes|es|ASM,LIV,RMA||CL
Djibril Sidibé|fr|ASM||WM
Simão Sabrosa|pt|ATM,BAR
Jimmy Floyd Hasselbaink|nl|ATM,CHE
Mateja Kežman||ATM,CHE,PSG
Clément Lenglet|fr|ATM,BAR,TOT
Edmílson|br|BAR||CL,WM
Gabriel Milito|ar|BAR
Andoni Zubizarreta|es|BAR||CL
Rafael Alcántara|br,es|BAR,INT,PSG|Rafinha|CL
Alejandro Baldé|es|BAR|Alejandro Balde
José Manuel Pinto|es|BAR
Christoph Kramer|de|BMG,LEV||WM
Sebastian Kehl|de|BVB||DFB
Marcel Sabitzer||BVB,FCB,MUN,RBL
Christoph Metzelder|de|BVB,RMA,S04||DFB
Sébastien Haller||BVB,SGE||DFB
Eduardo dos Reis Carvalho|pt|CHE|Eduardo Carvalho|EM
Shaun Wright-Phillips|gb-eng|CHE,MCI
Roberto Di Matteo|it|CHE||CL|CHE,S04
Marc Guéhi|gb-eng|CHE,MCI
Malo Gusto|fr|CHE
Giampiero Boniperti|it|JUV
Simone Perrotta|it|JUV,ROM||WM
Theofanis Gekas||LEV,SGE
Exequiel Palacios|ar|LEV||DFB,WM
Lucas Leiva|br|LIV
David James|gb-eng|LIV,MCI
Naby Keïta||LIV,RBL,SVW||CL
Phil Neville|gb-eng|MUN|||MUN
Antony|br|MUN|Antony dos Santos
Gregory van der Wiel|nl|PSG
Pauleta|pt|PSG
Lorik Cana|fr|PSG
Valdo|br|PSG
Emil Forsberg||RBL||DFB
Joselu|es|RMA,SGE||CL,EM
Santiago Cañizares|es|RMA
Mousa Dembélé|be|TOT
Florian Thauvin|fr|||WM
Luis de la Fuente|es|||EM,WM
Brian Clough|gb-eng|||CL
Rogério Ceni|br|||WM
Edílson|br||Edílson Capetinha|WM
Diego López|es|ACM,RMA||CL
Marek Jankulovski||ACM,NAP||CL
Alessio Romagnoli|it|ACM,ROM
Alex Rodrigo Dias da Costa|br|ACM,CHE,PSG
Suso|es|ACM,LIV
José Altafini|br,it|ACM,JUV,NAP||CL,WM
Gonçalo Ramos|pt|ACM,PSG||CL
Matthew Upson|gb-eng|ARS
Mattéo Guendouzi|fr|ARS
Willy Sagnol|fr|ASM,FCB||CL,DFB|FCB
João Miranda|br|ATM,INT|Miranda
Ángel Correa|ar|ATM||WM
Adriano Correia Claro|br|BAR|Adriano Correia|CL
Vítor Baía|pt|BAR||CL
Manuel Agudo Durán|es|BAR,MCI|Nolito
Carles Rexach|es|BAR|||BAR
Dominik Livaković|hr|BAR
Tomislav Marić|de|BMG,WOB|||VFB
Loïc Rémy|fr|CHE
Wilfredo Caballero|ar|CHE,MCI|Willy Caballero|CL
Édouard Mendy||CHE||CL
Mychajlo Mudryk||CHE,TOT|Mykhailo Mudryk
Hasan Salihamidžić||FCB,HSV,JUV,WOB||CL,DFB
Roy Makaay|nl|FCB||DFB
Thiago Neves|br|HSV
Yussuf Poulsen||HSV,RBL||DFB
Kwadwo Asamoah||INT,JUV
Paul Ince|gb-eng|INT,LIV,MUN
Gilmar Rinaldi|br|INT||WM
João Mário|pt|INT||EM
Federico Balzaretti|it|JUV,ROM
Claudio Gentile|it|JUV||WM
Cesare Prandelli|it|JUV||CL|ROM
Marko Pjaca|hr|JUV,S04
Simone Zaza|it|JUV
Kenan Yıldız|tr|JUV
Stefan Kießling|de|LEV
Nathaniel Clyne|gb-eng|LIV
Matt Busby||LIV,MCI||CL|MUN
Ron-Robert Zieler|de|MUN,VFB||WM
Giovani Lo Celso|ar,it|PSG,TOT
Carlos Soler|es|PSG
Rodrigo|es|RMA
Míchel Salgado|es|RMA||CL
Andrij Lunin||RMA|Andriy Lunin|CL
Sergio Canales|es|RMA|Sergio Canales Madrazo
Antônio Carlos Zago|br|ROM
Fábio Simplício|br|ROM
Andreas Köpke|de|SGE||EM,WM
Ivan Klasnić|hr|SVW||DFB
Alf Ramsey|gb-eng|TOT||WM
Helmut Rahn|de|||DFB,WM
Ruben Amorim|pt||Rúben Amorim||ACM,MUN
Leo Beenhakker|nl||||RMA
José Nasazzi|uy|||WM
Émerson Leão|br|||WM
Jorge Burruchaga|ar|||WM
Arne Slot|nl||||LIV
Márcio Amoroso|br|ACM,BVB
Mario Yepes||ACM,PSG
Alberto Zaccheroni|it|ACM|||ACM,INT,JUV
Fabricio Coloccini|ar|ACM,ATM
Fernando Redondo|ar|ACM,RMA||CL
Jay Bothroyd|gb-eng|ARS
Johan Djourou||ARS,HSV
Ian Wright|gb-eng|ARS
Gabriel|br|ARS|Gabriel Magalhães
Aaron Ramsdale|gb-eng|ARS
Sébastien Squillaci|fr|ARS,ASM
Ludovic Giuly|fr|ASM,BAR,PSG,ROM||CL
Fábio Santos Romeu|br,pt|ASM|Fábio Santos
Baltazar Maria de Moráis Junior|br|ATM|Baltazar
Moacir Rodrigues dos Santos|br|ATM|Moacir Rodrigues Santos
Stefan Savić||ATM,MCI
Cristian Rodríguez|uy|ATM,PSG
Robin Le Normand|es|ATM||EM
Paulino Alcántara|es|BAR
Gerard Deulofeu|es|BAR
Juliano Belletti|br|BAR,CHE||CL,WM
Munir El Haddadi|es|BAR||CL
Malcom|br|BAR
Günter Netzer|de|BMG,RMA||DFB,EM,WM
Stefan Effenberg|de|BMG,FCB,WOB||CL,DFB
Uwe Rahn|de|BMG,SGE
Oliver Neuville|de|BMG,LEV
Erik Durm|de|BVB,SGE||DFB,WM
Thomas Häßler|de|BVB,JUV,ROM||EM,WM
Sigfried Held|de|BVB||EM|S04
Tinga|br|BVB
Adnan Januzaj|be|BVB,MUN
Donyell Malen|nl|BVB,ROM
José Bosingwa|pt|CHE||CL
Alejandro Garnacho|ar|CHE,MUN
Juan Bernat|es|FCB,PSG||DFB
Pierre Emile Højbjerg||FCB,S04,TOT|Pierre-Emile Højbjerg|DFB
Milan Badelj|hr|HSV
Marco Tardelli|it|INT,JUV||CL,WM|INT
Davy Klaassen|nl|INT,SVW
Enzo Bearzot|it|INT||WM
Milan Škriniar||INT,PSG
Alessandro Altobelli|it|INT,JUV||WM
Hugo Campagnaro|ar|INT,NAP
Walter Gargano|uy|INT,NAP
Antonio Cabrini|it|JUV||CL,WM
Domenico Berardi|it|JUV||EM
Christian Poulsen||JUV,LIV,S04
Andreas Isaksson||JUV,MCI
Sebastian Giovinco|it|JUV
Timothy Weah||JUV,PSG
Francisco Conceição|pt|JUV
Juan|br|LEV,ROM
Sebastián Coates|uy|LIV
Bob Paisley|gb-eng|LIV||CL|LIV
Kalvin Phillips|gb-eng|MCI||CL
Omar Marmoush||MCI,SGE,TOT,VFB,WOB
Tom Heaton|gb-eng|MUN
Fred|br|MUN
Morgan Schneiderlin|fr|MUN
Fábio|br|MUN|Fabio
Duncan Edwards|gb-eng|MUN
Jesé Rodríguez|es|PSG,RMA|Jesé|CL
Warren Zaïre-Emery|fr|PSG||CL
Asier Illarramendi|es|RMA||CL
Daniel Parejo|es|RMA|Dani Parejo
Toninho Cerezo|br|ROM
Fábio Júnior Pereira|br|ROM|Fábio Júnior
Aldair|br|ROM||WM
Vincent Candela|fr|ROM||EM,WM
Cenk Tosun|de,tr|SGE
Tim Wiese|de|SVW||DFB
Darren Bent|gb-eng|TOT
Michael Dawson|gb-eng|TOT
Otto Rehhagel|de|||DFB,EM|BVB,FCB,SVW
Arrigo Sacchi|it|||CL|ACM,ATM
Wim Jansen|nl|||CL
Bert van Marwijk|nl||||BVB,HSV
José Leandro Andrade|uy|||WM
Jack Charlton|gb-eng|||WM
Marcos Senna|es|||EM
Gilmar|br|||WM
Tostão|br|||WM
Ronaldão|br||Ronaldo Rodrigues de Jesus|WM
Jimmy Greaves|gb-eng|ACM,BVB,CHE,TOT||WM
Nils Liedholm||ACM|||ACM,ROM
Mikaël Silvestre|fr|ARS,INT,MUN,SVW||CL
Mathew Ryan||ARS,ROM
Piero Hincapié||ARS,LEV||DFB
Jurriën Timber|nl|ARS
Riccardo Calafiori|it|ARS,ROM
Gabi|es|ATM|Gabriel Fernández Arena
Alejandro Grimaldo|es|ATM,LEV|Álex Grimaldo|DFB,EM,WM
Antonio Adán|es|ATM,RMA
Rade Bogdanović||ATM,SVW||DFB
Raúl García|es|ATM
Álex Baena|es|ATM||EM,WM
Ricardo Zamora|es|BAR,RMA|||ATM
Oriol Romeu|es|BAR,CHE,VFB
Pedro Porro|es|BAR,MCI,TOT||WM
Joan García|es|BAR|Joan Garcia|WM
Nico Schlotterbeck|de|BVB
Neven Subotić||BVB||DFB
Roman Bürki||BVB||DFB
Sven Bender|de|BVB,LEV||DFB|BVB
Ned Zelic||BVB,SGE
Emerson|it|CHE,ROM|Emerson Palmieri|CL,EM
Callum Hudson-Odoi|gb-eng|CHE,LEV||CL
Pedro Neto|pt|CHE
Nicolas Jackson||CHE,FCB||DFB
Frank Lebœuf|fr|CHE|Frank Leboeuf|EM,WM
Hans Jörg Butt|de|FCB,HSV,LEV|Hans-Jörg Butt|DFB
Waldemar Aureliano de Oliveira Filho|br|FCB|Mazinho Oliveira
Zvjezdan Misimović||FCB,WOB||DFB
Joris Mathijsen|nl|HSV
Filip Kostić||HSV,JUV,SGE,VFB
Andrej Panadić|hr|HSV
Walter Zenga|it|INT
Adem Ljajić||INT,ROM
Sérgio Conceição|pt|INT||CL|ACM
Álvaro Pereira|uy|INT
Alessandro Bastoni|it|INT||EM
Angelo Ogbonna|it|JUV
John Charles||JUV,ROM
Emanuele Giaccherini|it|JUV,NAP
Merih Demiral|tr|JUV
Admir Mehmedi||LEV,WOB
Tin Jedvaj|hr|LEV,ROM
Péter Gulácsi||LIV,RBL||DFB
Michael Keane|gb-eng|MUN
Jack Butland|gb-eng|MUN
Rasmus Højlund||MUN,NAP
Yan Diomandi||RBL,RMA
Bodo Illgner|de|RMA||CL,WM
Mariano||RMA|Mariano Díaz|CL
Federico Fazio|ar|ROM,TOT
Steven Nzonzi|fr|ROM||WM
Gerald Asamoah|de|S04||DFB|S04
Jefferson Farfán||S04||DFB
Ricardo Costa|pt|WOB
Manuel Pellegrini|||||MCI,RMA
William Carvalho|pt|||EM
Vittorio Pozzo|it|||WM|ACM
Óscar Tabárez|uy||||ACM
Hans Gillhaus|nl|||CL
Leopoldo Luque|ar|||WM
Franco Armani|ar|||WM
Luiz Adriano|br|ACM
Cristian Zaccardo|it|ACM,WOB||WM
Giacomo Bonaventura|it|ACM
Antonio Nocerino|it|ACM,JUV
Fabio Borini|it|ACM,CHE,LIV,ROM
Bryan Cristante|it|ACM,ROM||EM
Tammy Abraham|gb-eng|ACM,CHE,ROM||CL
Fikayo Tomori|gb-eng|ACM,CHE
Paolo Di Canio|it|ACM,JUV,NAP
Júlio Baptista|br|ARS,RMA,ROM
Ezri Konsa|gb-eng|ARS
Vágner Love|br|ASM
Diego Ribas da Cunha|br|ATM,JUV,SVW,WOB|Diego|DFB
Martin Petrow||ATM,MCI,WOB|Martin Petrov
Nicolás González|ar|ATM,JUV,VFB
Conor Gallagher|gb-eng|ATM,CHE,TOT
László Kubala|es|BAR|||BAR
Iñigo Martínez|es|BAR
Antonio de la Cruz|es|BAR|||BAR
Maxwell|br|BAR,INT,PSG||CL
Boudewijn Zenden|nl|BAR,CHE,LIV
Ronald de Boer|nl|BAR||CL
Martín Montoya|es|BAR,INT
Isaac Cuenca|es|BAR
Thomas Delaney||BVB,SVW||DFB
Nelson Valdez||BVB,SGE,SVW||DFB
Toni Schumacher|de|BVB,FCB,S04||DFB,EM
Robert Kovač|hr|BVB,FCB,JUV,LEV||DFB|ASM,BVB,FCB,SGE,WOB
Michael Rummenigge|de|BVB,FCB||DFB
Emre Mor|tr|BVB||DFB
Ryan Bertrand|gb-eng|CHE||CL
Morgan Rogers|gb-eng|CHE,MCI
Tim Borowski|de|FCB,SVW||DFB
Sven Ulreich|de|FCB,HSV,VFB||CL,DFB
Sebastian Rudy|de|FCB,S04,VFB
Danijel Pranjić|hr|FCB||DFB
Jean-Marie Pfaff|be|FCB||DFB
Klaus Augenthaler|de|FCB||DFB,WM|FCB,LEV,WOB
Frank Ordenewitz|de|HSV,SVW
Martin Harnik|de|HSV,SVW,VFB
Emir Spahić||HSV,LEV
Eljero Elia|nl|HSV,JUV,SVW
Petr Jiráček||HSV,WOB
Hwang Hee-chan||HSV,RBL,S04||DFB
Juan Jesus|br|INT,NAP,ROM
Gianluca Pagliuca|it|INT
Angelo Peruzzi|it|INT,JUV,ROM||CL,WM
Felipe Melo|br|INT,JUV
Matías Vecino|uy|INT
Alex Telles|br|INT,MUN
Luis Monti|ar,it|JUV||WM|JUV
Mattia Perin|it|JUV
Weston McKennie||JUV,S04
Teun Koopmeiners|nl|JUV
Dean Huijsen|es|JUV,RMA,ROM
Ramon Menezes Hubner|br|LEV|Ramon Menezes
Simon Rolfes|de|LEV,SVW||DFB
Jeremie Frimpong|nl|LEV,LIV||DFB
Tranquillo Barnetta||LEV,S04,SGE
Robbie Fowler|gb-eng|LIV,MCI
Albert Riera|es|LIV,MCI|||SGE
Brad Friedel||LIV,TOT
John Barnes|gb-eng|LIV
Kazimierz Deyna|pl|MCI
Elano|br|MCI
Joleon Lescott|gb-eng|MCI
Eliaquim Mangala|fr|MCI
Francisco Javier García|es|MCI,RMA|Javi García
Giuseppe Rossi|it|MUN
Martin Dúbravka||MUN,TOT
Dean Henderson|gb-eng|MUN
Bryan Robson|gb-eng|MUN
Anthony Réveillère|fr|NAP
Joubert Araújo Martins|br|NAP
Alex Meret|it|NAP||EM
Eljif Elmas||NAP,RBL
Hakan Yakin||PSG,VFB|Hakan Yakın
Christian Corrêa Dionisio|br|PSG
Gonçalo Guedes|pt|PSG
Danilo Luís Hélio Pereira|pt|PSG|Danilo Pereira|EM
Míchel|es|RMA|||RMA
Predrag Mijatović||RMA||CL
José Antonio Camacho|es|RMA|||RMA
Jesús Vallejo|es|RMA,SGE||CL
Kevin Strootman|nl|ROM
Jürgen Grabowski|de|SGE||DFB,EM,WM|SGE
Steven Zuber||SGE,VFB
Michel Vorm|nl|TOT
Éderzito António Macedo Lopes|pt||Éder|EM
Helmut Schön|de|||DFB,EM,WM
Héctor Castro|uy|||WM
Jean Tigana|fr|||EM|ASM
Ayoze Pérez|es|||EM
Papu Gómez|ar|||WM
Gonzalo Montiel|ar|||WM
Alen Halilović|hr|ACM,BAR,HSV
Daniele Bonera|it|ACM||CL|ACM
Ruben Loftus-Cheek|gb-eng|ACM,CHE
Tiemoué Bakayoko|fr|ACM,ASM,CHE,NAP
Krzysztof Piątek|pl|ACM
Matteo Pessina|it|ACM||EM
Sandro Tonali|it|ACM,TOT
Alexander Manninger||ARS,JUV,LIV
Park Chu-young||ARS,ASM
Pat Jennings||ARS,TOT
Sylvinho|br|ARS,BAR,MCI||CL
Keita Baldé||ASM,INT|Keita Balde
Gérald Passi|fr|ASM
Juan Musso|ar|ATM
Tomáš Ujfaluši||ATM,HSV
Maniche|pt|ATM,CHE,INT||CL
Jonathan David||ATM,JUV
Joan Laporta|es|BAR
Jordi Cruyff|nl|BAR,MUN
Jérémy Mathieu|fr|BAR||CL
Héctor Scarone|uy|BAR,INT||WM|RMA
Jannik Vestergaard||BMG,SVW
Andrij Woronin||BMG,LEV,LIV|Andriy Voronin
Lars Stindl|de|BMG
Gio Reyna||BMG,BVB|Giovanni Reyna|DFB
Lucas Barrios||BVB||DFB
Sebastian Rode|de|BVB,FCB,SGE||DFB
Ebi Smolarek|pl|BVB
Mitchell Langerak||BVB,VFB||DFB
Abdul Rahman Baba||CHE,S04|Baba Rahman
Robert Huth|de|CHE
Geremi Njitap||CHE,RMA|Geremi
Robert Sánchez|es|CHE
Gaël Kakuta|fr|CHE
Zé Roberto|br|FCB,HSV,LEV,RMA||DFB
Piotr Trochowski|de|FCB,HSV
Edson Braafheid|nl|FCB||DFB
Kim Min-jae||FCB,NAP
Albin Ekdal||HSV,JUV
René Adler|de|HSV,LEV
Luigi Di Biagio|it|INT,ROM
Federico Dimarco|it|INT
Dejan Kulusevski||JUV,TOT
Clemens Fritz|de|LEV,SVW||DFB
Borja Iglesias|es|LEV||DFB,WM
Robert Andrich|de|LEV||DFB
França|br|LEV|Françoaldo Sena de Souza
Ray Clemence|gb-eng|LIV,TOT||CL|TOT
José Enrique|es|LIV
Martin Kelly|gb-eng|LIV
Rickie Lambert|gb-eng|LIV
Steve Finnan||LIV||CL
Scott Carson|gb-eng|LIV,MCI||CL
Steve McManaman|gb-eng|LIV,MCI,RMA||CL
Harvey Elliott|gb-eng|LIV
Dedryck Boyata|be|MCI
Micah Richards|gb-eng|MCI
Martin O’Neill||MCI|Martin O'Neill|CL
Elliott Anderson|gb-eng|MCI|Elliot Anderson
Alan Smith|gb-eng|MUN
Federico Macheda|it|MUN,VFB
Altay Bayındır|tr|MUN
Senne Lammens|be|MUN
Christian Maggio|it|NAP
Jonathan de Guzmán|nl|NAP,SGE||DFB
Lorenzo Pellegrini|it|ROM
Paul Robinson|gb-eng|TOT
James Maddison|gb-eng|TOT
Ledley King|gb-eng|TOT
Juan Foyth|ar|TOT||WM
José Fonte|pt|||EM
Alain Giresse|fr|||EM|PSG
José Ely de Miranda|br||Zito|WM
Gérson de Oliveira Nunes|br||Gérson|WM
Marcos Acuña|ar|||WM
Urby Emanuelson|nl|ACM,ROM
Christian Ziege|de|ACM,BMG,FCB,LIV,TOT||DFB,EM|BMG
Christophe Dugarry|fr|ACM,BAR||EM,WM
Pablo Armero||ACM,NAP
Dario Šimić|hr|ACM,ASM,INT||CL
Alessio Cerci|it|ACM,ATM,ROM
Diego Laxalt|it,uy|ACM,INT
Alessandro Matri|it|ACM,JUV
Tijjani Reijnders|nl|ACM,MCI
Alexis Saelemaekers|be|ACM,ROM
Hal Robson-Kanu|gb-eng|ARS
Denílson Pereira Neves|br|ARS
Kevin Volland|de|ASM,LEV
Adrien Silva|pt|ASM||EM
Quique Setién|es|ATM|||BAR
Santiago Arias||ATM,LEV
Luis García|es|ATM,BAR,LIV||CL
Lee Kang-in||ATM,PSG||CL
Sergio Reguilón|es|ATM,MUN,RMA,TOT
Quini|es|BAR
Juan Pablo Sorín|ar|BAR,HSV,JUV,PSG||CL
Francisco Trincão|pt|BAR
Cristian Tello|es|BAR
Gonzalo Castro|de|BVB,LEV,VFB||DFB
Gregor Kobel||BVB,VFB
Pascal Groß|de|BVB
Dominic Solanke|gb-eng|CHE,LIV,TOT
Georg Schwarzenbeck|de|FCB||CL,DFB,EM,WM
Joshua Zirkzee|nl|FCB,MUN||CL,DFB
Heiko Westermann|de|HSV,S04|||BAR
Dennis Aogo|de|HSV,S04,VFB
Dino Baggio|it|INT,JUV
Franco Causio|it|INT,JUV||WM
Marko Livaja|hr|INT
Raimundo Orsi|ar,it|JUV||WM
Roberto Pereyra|ar|JUV
Giampiero Combi|it|JUV|Gianpiero Combi|WM
Domenico Criscito|it|JUV
Mohamed Sissoko||JUV,LIV,PSG
Douglas Luiz|br|JUV,MCI
Andrés Palop|es|LEV||EM
Hugo Ekitiké|fr|LIV,PSG,SGE|Hugo Ekitike
Nico O'Reilly|gb-eng|MCI
Denis Irwin||MUN||CL
Steve Bruce|gb-eng|MUN
Nicky Butt|gb-eng|MUN||CL
David Neres|br|NAP
Giovanni Simeone|ar|NAP
David Ginola|fr|PSG,TOT
Serge Aurier||PSG,TOT
Ørjan Nyland||RBL||DFB
Oscar Ruggeri|ar|RMA||WM
Kiko Casilla|es|RMA||CL
Ádám Szalai||RMA,S04,VFB
Diego Llorente|es|RMA,ROM
Bruno Conti|it|ROM||WM|ROM
Diego Perotti|ar|ROM
Marc Wilmots|be|S04||DFB|S04
Mario Gavranović||S04||DFB
Sebastian Prödl||SVW||DFB
Heurelho Gomes|br|TOT
Steve Perryman|gb-eng|TOT
Frédéric Kanouté|fr|TOT
Fraser Forster|gb-eng|TOT
Harry Winks|gb-eng|TOT
Ralf Rangnick|de|VFB||DFB|MUN,RBL,S04,VFB
Hiroki Itō||VFB||DFB
Helenio Herrera|ar,fr|||CL|ATM,BAR,INT,ROM
Nuno Espírito Santo|pt|||CL|TOT
Javier Clemente|es||||ATM
Denílson|br||Denílson de Oliveira|WM
Carlos Bilardo|ar|||WM
Graham Potter|gb-eng||||CHE
José Ernesto Sosa|ar|ACM,ATM,FCB,NAP|José Sosa|DFB
Gianluca Pessotto|it|ACM,JUV||CL
Francesco Acerbi|it|ACM,INT||EM
Youssouf Fofana|fr|ACM,ASM
Francis Coquelin|fr|ARS
Vito Mannone|it|ARS,ASM
Alan Ball|gb-eng|ARS|Alan Ball Jr.|WM|MCI
Rob Holding|gb-eng|ARS
Calum Chambers|gb-eng|ARS
Glenn Hoddle|gb-eng|ASM,CHE,TOT|||CHE,TOT
Benjamin Henrichs|de|ASM,LEV,RBL||DFB
Thilo Kehrer|de|ASM,PSG,S04
Geoffrey Kondogbia||ASM,ATM,INT
Eduardo Salvio|ar|ATM
Ubaldo Fillol|ar|ATM||WM
Georgios Seitaridis||ATM|Giourkas Seitaridis|EM
Rubén Baraja|es|ATM
Kévin Gameiro|fr|ATM,PSG|Kevin Gameiro
Giuliano Simeone|ar|ATM
Antoni Ramallets|es|BAR
Carles Aleñá|es|BAR
Riqui Puig|es|BAR
Jean-Clair Todibo|fr|BAR,S04
Horst Köppel|de|BMG,VFB||EM|BMG,BVB,SGE
Youssoufa Moukoko|de|BVB
David Odonkor|de|BVB
Davide Zappacosta|it|CHE,ROM
João Pedro|br|CHE
Álvaro Fernández Carreras|es|CHE,MUN,RMA|Álvaro Fernández
Markus Babbel|de|FCB,HSV,LIV,VFB||DFB,EM|VFB
Alou Diarra|fr|FCB,LIV
Tom Starke|de|FCB,HSV,LEV||CL,DFB
Serdar Taşçı|de|FCB,VFB||DFB
Dietmar Hamann|de|FCB,LIV,MCI||CL,DFB
Konrad Laimer||FCB,RBL||DFB
Bernardo Fernandes da Silva|br|FCB
Éder|it|INT
Ricardo Álvarez|ar|INT|Ricky Álvarez
Gabriel Barbosa|br|INT
Matteo Politano|it|INT,NAP,ROM
Curtis Jones|gb-eng|INT,LIV
Daniele Rugani|it|JUV
Tita|br|LEV
Graeme Souness||LIV,TOT||CL|LIV
Vladimír Šmicer||LIV||CL
Mikel San José|es|LIV
Jonjo Shelvey|gb-eng|LIV
John Toshack||LIV|||RMA
Fábio Aurélio|br|LIV
Kostas Tsimikas||LIV,ROM
Gelson Fernandes||MCI,SGE|Gélson Fernandes|DFB
Felix Kalu Nmecha|de|MCI|Felix Nmecha
Donny van de Beek|nl|MUN,SGE
Guillermo Varela|uy|MUN,RMA
Mariano Andújar|ar|NAP
Vlad Chiricheș||NAP,TOT
Raí|br|PSG||WM
Lutsharel Geertruida|nl|RBL
Amancio Amaro Varela|es|RMA|Amancio Amaro|CL,EM|RMA
Rafael Tolói|br,it|ROM||EM
Jordan Veretout|fr|ROM
Bas Dost|nl|SGE,WOB||DFB
Bernd Hölzenbein|de|SGE||DFB,WM
Gordon Schildenfeld|hr|SGE
Adelino André Vieira de Freitas|pt|WOB|Vieirinha|DFB,EM
Radomir Antić|||||ATM,BAR,RMA
Juande Ramos|es||||BAR,RMA,TOT
Max Morlock|de|||WM
Anthony Lopes|pt|||EM
Hans-Peter Briegel|de|||EM
Angelo Schiavio|it|||WM
Obdulio Jacinto Varela|uy||Obdulio Varela|WM
Yéremi Pino|es||Yéremy Pino/Yeremi Pino|WM
Hideraldo Luiz Bellini|br||Hilderaldo Bellini|WM
Germán Pezzella|ar|||WM
Gérard Houllier|fr||||LIV,PSG
Maxi López|ar,it|ACM,BAR||CL
Gabriel Paletta|it|ACM,LIV
Lucas Ocampos|ar|ACM,ASM
Davide Calabria|it|ACM
Cosmin Contra||ACM,ATM
Ismaël Bennacer|fr|ACM,ARS
Taribo West||ACM,INT
Ainsley Maitland-Niles|gb-eng|ARS,ROM
Emile Smith Rowe|gb-eng|ARS,RBL
Axel Disasi|fr|ASM,CHE
Layvin Kurzawa|fr|ASM,PSG
Enzo Scifo|be|ASM,INT
Lukáš Hrádecký||ASM,LEV,SGE|Lukas Hradecky|DFB
Gelson Martins|pt|ASM,ATM
Alexander Nübel|de|ASM,FCB,S04,VFB||DFB
Juan Carlos Valerón|es|ATM
Adrián López Álvarez|es|ATM
Carlos Gamarra||ATM,INT
Luciano Vietto|ar|ATM
Grégory Coupet|fr|ATM,PSG
Cristian Ansaldi|ar|ATM,INT
Thiago Almada|ar|ATM||WM
Udo Lattek|de|BAR,BMG,BVB,FCB,LEV||CL,DFB|BAR,BMG,BVB,FCB,S04
Jordi Masip|es|BAR
Rainer Bonhof|de|BMG||DFB,EM,WM|BMG
Jonas Hofmann|de|BMG,BVB,LEV||DFB
Josip Drmić||BMG,HSV,LEV
Julian Weigl|de|BMG,BVB||DFB
Mahmoud Dahoud|de|BMG,BVB,SGE,VFB||DFB
Stefan Reuter|de|BVB,FCB,JUV||CL,EM,WM
Horst Hrubesch|de|BVB,HSV||CL,EM|HSV,WOB
Adrián Ramos||BVB||DFB
Serhou Guirassy||BVB,VFB
Ethan Ampadu||CHE,RBL
Jack Cork|gb-eng|CHE
Danny Drinkwater|gb-eng|CHE,MUN
Trevoh Chalobah|gb-eng|CHE
Wesley Fofana|fr|CHE
Thomas Berthold|de|FCB,ROM,SGE,VFB||DFB,WM
Diego Contento|de|FCB||CL,DFB
Julian Green||FCB,HSV,VFB||DFB
Ali Karimi||FCB,S04||DFB
Michael Gregoritsch||HSV,S04
Josip Šimunić|hr|HSV
Rolando Jorge Pires da Fonseca|pt|INT,NAP|Rolando
Pablo Daniel Osvaldo|ar,it|INT,JUV,ROM|Dani Osvaldo
Roberto Bettega|it|JUV
Alfredo Foni|it|JUV||WM|INT,ROM
Jean-Alain Boumsong|fr|JUV
Ciro Ferrara|it|JUV,NAP||CL|JUV
Pietro Rava|it|JUV||WM
Stefano Pioli|it|JUV|||ACM,INT
Amauri|br|JUV,NAP
Mehmet Zeki Çelik|tr|JUV,ROM|Zeki Çelik
Jens Nowotny|de|LEV
Nadiem Amiri|de|LEV
Ulf Kirsten|de|LEV||DFB|LEV
Roger Hunt|gb-eng|LIV||WM
Sam Johnstone|gb-eng|MUN
Andreas Pereira|br|MUN
Manuel Ugarte|uy|MUN,PSG
Federico Fernández|ar|NAP
Leander Dendoncker|be|NAP
Allan|br|NAP
Mickaël Landreau|fr|PSG
Luis Fernández|fr|PSG|Luis Fernandez|EM|PSG
Matwei Jewgenjewitsch Safonow||PSG|Matvey Safonov|CL
Tyler Adams||RBL||DFB
Cicinho|br|RMA,ROM
Iván Helguera|es|RMA,ROM||CL
Cengiz Ünder|tr|ROM
Nabil Bentaleb||S04,TOT
Bernard Lacombe|fr|VFB||EM
Grafite|br|WOB
Héctor Cúper|ar||||INT
Johnny Rep|nl|||CL
Stefan Kuntz|de|||DFB,EM
Giancarlo Antognoni|it|||WM
Pedro Petrone|uy|||WM
Enrique Ballestrero|uy|||WM
Guido Rodríguez|ar|||WM
Gunnar Gren||ACM|||ACM,JUV
Fulvio Collovati|it|ACM,INT,ROM||WM
Kurt Hamrin||ACM,JUV,NAP||CL
Strahinja Pavlović||ACM,ASM
Lucas Pérez Martínez|es|ARS|Lucas Pérez
Armand Traoré|fr|ARS,JUV
Gabriel Armando de Abreu|br|ARS,ATM|Gabriel Paulista
Konstantinos Mavropanos||ARS,VFB
Jermaine Pennant|gb-eng|ARS,LIV
Reiss Nelson|gb-eng|ARS
Jakub Piotr Kiwior|pl|ARS|Jakub Kiwior
Mahamadou Diarra||ASM,RMA
Costinha|pt|ASM,ATM||CL
Çağlar Söyüncü|tr|ATM
Marc Pubill|es|ATM||WM
Juan Esnáider|ar|ATM,JUV,RMA
Sergio García de la Fuente|es|BAR|Sergio García|EM
Zoltán Czibor||BAR,ROM
Jeffrén|es|BAR|Jeffrén Suárez
Nico González|es|BAR,MCI|Nicolás González Iglesias
Óscar Mingueza|es|BAR
Uli Stielike|de|BMG,RMA||DFB,EM
Herbert Wimmer|de|BMG||DFB,EM,WM
Fredi Bobic|de|BVB,VFB||DFB,EM
Karl-Heinz Riedle|de|BVB,LIV,SVW||CL,WM
Mladen Petrić|hr|BVB,HSV
Salih Özcan|tr|BVB,WOB
Michael Rensing|de|FCB,LEV||DFB
Mario Basler|de|FCB,SVW||DFB,EM
Olaf Thon|de|FCB,S04||DFB,WM
Samuel Kuffour||FCB,ROM||CL,DFB
Alessandro Schöpf||FCB,S04
Aleksandar Pavlović|de|FCB||DFB
Manfred Kaltz|de|HSV||CL,DFB,EM
Aron Winter|nl|INT||EM
Julio Cruz|ar|INT|Julio Ricardo Cruz
Tarcisio Burgnich|it|INT,JUV,NAP||CL,EM
Gabriele Oriali|it|INT||WM
Joaquín Correa|ar|INT
Alen Bokšić|hr|JUV||CL
Nick Woltemade|de|JUV,SVW,VFB||DFB
Bremer|br|JUV
Sebastian Boenisch|de|LEV,S04,SVW||DFB
Bernd Schneider|de|LEV,SGE
Danny Ings|gb-eng|LIV
Gordon Milne|gb-eng|LIV
Sotirios Kyrgiakos||LIV,SGE,WOB|Sotiris Kyrgiakos
Stephen Warnock|gb-eng|LIV
Adrián|es|LIV
Doniéber Alexander Marangon|br|LIV,ROM|Doni
Adam Johnson|gb-eng|MCI
Trevor Francis|gb-eng|MCI||CL
Matija Nastasić||MCI,S04
Jack Rodwell|gb-eng|MCI
Andrei Antanassowitsch Kantschelskis||MCI,MUN|Andrei Kanchelskis
Angeliño|es|MCI,RBL,ROM||DFB
Matheus Nunes|pt|MCI
Fraizer Campbell|gb-eng|MUN,TOT
Vanja Milinković-Savić||MUN,NAP
Miguel Pérez Cuesta|es|NAP
Mário Rui|pt|NAP,ROM
Daniel Bertoni|ar|NAP||WM
Sergio Rico|es|PSG
Willian Pacho||PSG,SGE||CL
David Raum|de|RBL||DFB
Lukas Klostermann|de|RBL||DFB
Royston Drenthe|nl|RMA
Francesco Graziani|it|ROM||WM
Marten de Roon|nl|ROM
Timo Hildebrand|de|S04,SGE,VFB
Klaus Allofs|de|SVW||DFB,EM
Tom Huddlestone|gb-eng|TOT
Andros Townsend|gb-eng|TOT
Ryan Sessegnon|gb-eng|TOT
Martin Peters|gb-eng|TOT||WM
Micky van de Ven|nl|TOT,WOB
Les Ferdinand|gb-eng|TOT
Waldemar Anton|de|VFB
Ashkan Dejagah|de|WOB
Ottmar Walter|de|||WM
Hans Schäfer|de|||WM
Piet Keizer|nl|||CL
Billy Wright|gb-eng||||ARS
Ron Atkinson|gb-eng||||ATM,MUN
Santos Iriarte|uy|||WM
Mazinho|br|||WM
Aimé Jacquet|fr|||WM
Vikash Dhorasoo|fr|ACM,PSG
Roberto De Zerbi|it|ACM,NAP|||TOT
Mauro Tassotti|it|ACM||CL|ACM
Roque Júnior|br|ACM,LEV||CL,WM
Pietro Vierchowod|it|ACM,JUV,ROM||CL,WM
Carlo Cudicini|it|ACM,CHE,TOT
Giuseppe Favalli|it|ACM,INT||CL
Giovane Élber|br|ACM,BMG,FCB,VFB||CL,DFB
Milos Kerkez||ACM,LIV
Viv Anderson|gb-eng|ARS,MUN||CL
Steve Sidwell||ARS,CHE
Ethan Nwaneri|gb-eng|ARS,BVB
Carl Jenkinson|gb-eng|ARS
Marco Di Vaio|it|ASM,JUV
Terence Kongolo|nl|ASM
Victor Ikpeba||ASM,BVB
Nicolás Gaitán|ar|ATM
Augusto Fernández|ar|ATM
Juanito|es|ATM||EM
Santiago Solari|ar|ATM,INT,RMA||CL|RMA
Renan Lodi|br|ATM
Mohamed Zidan||BAR,BVB,HSV,SVW||DFB
Gheorghe Popescu||BAR,TOT
Fernando Couto|pt|BAR
Mauricio Pellegrino|ar|BAR,LIV
Andreu Fontàs|es|BAR
Sandro Ramírez|es|BAR||CL
Iñaki Peña|es|BAR
Mike Hanke|de|BMG,S04,WOB
Tomáš Galásek||BMG||DFB
Ramy Bensebaini||BMG,BVB
Sergio Gómez|es|BVB,MCI||CL
Patrik Berger||BVB,LIV
Ömer Toprak|tr|BVB,LEV,SVW
Paulo Sousa|pt|BVB,INT,JUV||CL
Patrick Bamford|gb-eng|CHE
Henrique Hilário|pt|CHE||CL
Joel Pohjanpalo||HSV,LEV
Tomás Rincón||HSV,JUV
Lewis Holtby|de|HSV,S04,TOT
Mauro Zárate|ar|INT
Giovanni Ferrari|it|INT,JUV||WM|INT,JUV
Angelo Palombo|it|INT
Darko Pančev||INT||CL
Andrea Ranocchia|it|INT
Roberto Gagliardini|it|INT
Pietro Anastasi|it|INT,JUV||EM
Stefano Sensi|it|INT
Nicolò Zaniolo|it|INT
Felice Borel|it|JUV,NAP||WM|JUV,NAP
Robert Jarni|hr|JUV,RMA
Gian Piero Gasperini|it|JUV|||INT,ROM
Helmut Haller|de|JUV
Jarell Quansah|gb-eng|LEV,LIV
Karim Bellarabi|de|LEV
Adam Hložek||LEV||DFB
Conor Coady|gb-eng|LIV
Alan Hansen||LIV||CL
Víctor Muñoz|es|LIV,RMA||WM
Jason Denayer|be|MCI
James Trafford|gb-eng|MCI
Ayyoub Bouaddi|fr|MCI
Nobby Stiles|gb-eng|MUN||CL,WM
Tyrell Malacia|nl|MUN
Axel Tuanzebe||MUN,NAP
Ruud Krol|nl|NAP
Giacomo Raspadori|it|NAP||EM
Kostas Manolas||NAP,ROM
Christophe Jallet|fr|PSG
Bernard Lama|fr|PSG||EM,WM
Illja Sabarnyj||PSG|Illya Zabarnyi|CL
Brian Brobbey|nl|RBL||DFB
Miguel Muñoz|es|RMA||CL|RMA
Rubén de la Red|es|RMA|Rubén|EM
Jonathan Woodgate|gb-eng|RMA,TOT
Borja Mayoral|es|RMA,ROM,WOB||CL
Manolo Sanchís|es|RMA||CL
Franco Mastantuono|ar|RMA
Traianos Dellas||ROM||EM
Houssem Aouar|fr|ROM
Gianluca Mancini|it|ROM
Ciprian Marica||S04,VFB
Philipp Max|de|S04,SGE
Jetro Willems|nl|SGE||DFB
Włodzimierz Smolarek|pl|SGE||DFB
Ludovic Magnin||SVW,VFB
Koen Casteels|be|SVW,WOB
Marcos Senesi|ar|TOT
Maximilian Mittelstädt|de|VFB||DFB
Krassimir Balakow||VFB|Krasimir Balakov|DFB|VFB
Lovro Majer|hr|WOB
Rafael Ferreira Silva|pt||Rafa Silva|EM
Béla Guttmann||||CL|ACM
Steve McClaren|gb-eng||||MUN,WOB
George Cohen|gb-eng|||WM
Clodoaldo|br|||WM
Marcos Roberto Silveira Reis|br||Marcos|WM
Mauro Silva|br|||WM
Sepp Herberger|de|||WM|SGE
Enrico Albertosi|it|ACM||EM
Serginho|br|ACM||CL
Marco van Ginkel|nl|ACM,CHE
Marco Storari|it|ACM,JUV,NAP,ROM||CL
Malick Thiaw|de|ACM,S04
Pierre Kalulu|fr|ACM,JUV
Michael Reiziger|nl|ACM,BAR||CL
Karl-Heinz Schnellinger|de|ACM,ROM||CL
Fabrice Muamba|gb-eng|ARS
Emmanuel Frimpong|gb-eng|ARS
Eddie Nketiah|gb-eng|ARS
Dado Pršo|hr|ASM
Diego Pérez|uy|ASM
Naldo|br|ASM,S04,SVW,WOB||DFB|S04
Manuel Amoros|fr|ASM||CL,EM
Matt Doherty||ATM,TOT
Miguel Ángel Moyà|es|ATM|Miguel Ángel Moyá
Jesper Grønkjær||ATM,CHE,VFB
Joel Robles|es|ATM
Moussa Dembélé|fr|ATM
Fernando Navarro|es|BAR||EM
Miguel Ángel Nadal|es|BAR
Henrique Adriano Buss|br|BAR,LEV,NAP|Henrique
Albert Ferrer|es|BAR,CHE||CL
Luis Alberto|es|BAR,LIV
Sergi Samper|es|BAR||CL
Marc Casadó|es|BAR
Eugen Polanski|de|BMG|||BMG
Sebastian Deisler|de|BMG,FCB||DFB
Manu Koné|fr|BMG,ROM
Sunday Oliseh||BVB,JUV
Maximilian Beier|de|BVB
Jobe Bellingham|gb-eng|BVB
Kevin Kampl|de|BVB,LEV,RBL||DFB
Lucas Piazón|br|CHE,SGE|Lucas Piazon
Kenedy|br|CHE
Terry Venables|gb-eng|CHE,TOT|||BAR,TOT
Pierluigi Casiraghi|it|CHE,JUV
Liam Delap|gb-eng|CHE,MCI
Maxence Lacroix|fr|CHE,WOB
João Palhinha|pt|FCB,TOT
Josip Stanišić|hr|FCB||DFB
Tanguy Nianzou|fr|FCB,PSG
Sébastien Frey|fr|INT
Roberto Boninsegna|it|INT,JUV
Giuseppe Signori|it|INT
Felipe Caicedo||INT,MCI
Marco Delvecchio|it|INT,ROM
Fabrizio Ravanelli|it|JUV||CL
Paolo Montero|uy|JUV|||JUV
Mark Iuliano|it|JUV
Radu Drăgușin||JUV,TOT
Loïs Openda|be|JUV,RBL
Cha Bum-kun||LEV,SGE||DFB
Robbie Kruse||LEV,VFB
Odilon Kossounou||LEV||DFB
Jacek Krzynówek|pl|LEV,WOB
Leon Bailey||LEV,ROM
Stuart Pearce|gb-eng|MCI|||MCI
Kléberson|br|MUN|José Kléberson|WM
Tahith Chong|nl|MUN,SVW
Tanguy Ndombele|fr|NAP,TOT
Noa Lang|nl|NAP
Ibrahim Mbaye|fr|PSG||CL
Xaver Schlager||RBL,WOB||DFB
Quique Sánchez Flores|es|RMA|||ATM
Carlos Alonso González|es|RMA|Santillana
Raúl Asencio|es|RMA
Mladen Krstajić||S04,SVW||DFB
Max Meyer|de|S04
Kaan Ayhan|de,tr|S04,SGE
Robin Koch|de|SGE
Miloš Veljković||SVW,TOT
Duško Tošić||SVW||DFB
Étienne Capoue|fr|TOT
Steven Bergwijn|nl|TOT
Jermaine Jenas|gb-eng|TOT
Herbert Chapman|gb-eng|TOT|||ARS
Murat Yakin|tr|VFB
Christian Träsch|de|VFB,WOB||DFB
Przemysław Tytoń|pl|VFB
Maximilian Arnold|de|WOB||DFB
Hans van Breukelen|nl|||CL,EM
Erwin Koeman|nl|||EM
Horst Eckel|de|||WM
Ralph Hasenhüttl|||||RBL,WOB
Danny Blind|nl|||CL
Vujadin Boškov|||||NAP,RMA,ROM
Óscar Míguez|uy||Óscar Omar Míguez|WM
Pablo Dorado|uy|||WM
Rudi Garcia|fr||||NAP,ROM
Dani Vivian|es||Daniel Vivian|EM
Cláudio Ibrahim Vaz Leal|br||Branco|WM
Mauro Ramos|br|||WM
Pepe|br|||WM
Alberto Suppici|uy|||WM
Américo Gallego|ar|||WM
Luis Galván|ar|||WM
Sergio Batista|ar|||WM
Zeljko Kalac||ACM||CL
Eric Gerets|be|ACM||CL|WOB
Lorenzo Buffon|it|ACM,INT
Samu Castillejo|es|ACM
Joe Willock|gb-eng|ARS
Stéphane Ruffier|fr|ASM
Gaël Givet|fr|ASM
Benoît Badiashile|fr|ASM,CHE,NAP
Allan Saint-Maximin|fr|ASM
Abdou Diallo|fr|ASM,BVB,PSG,RBL||DFB
Alexandros Tziolis||ASM,SVW||DFB
Daniel Aranzubia|es|ATM|Dani Aranzubia
Emiliano Insúa|ar|ATM,LIV,VFB
Mario Hermoso Canseco|es|ATM,LEV,RMA,ROM
Leo Franco|ar|ATM
Juan Antonio Pizzi|es|BAR
Douglas|br|BAR
Patrik Andersson||BAR,BMG,FCB||CL,DFB
Vitor Roque|br|BAR
Max Kruse|de|BMG,SVW,WOB
Martin Dahlin||BMG,HSV,ROM||DFB
Florian Neuhaus|de|BMG
Joshua King||BMG,MUN
Sergej Barbarez||BVB,HSV,LEV
Ian Maatsen|nl|BVB,CHE
Carney Chukwuemeka|gb-eng|BVB,CHE
Tosin Adarabioyo|gb-eng|CHE,MCI,TOT
Jeffrey Bruma|nl|CHE,HSV
Levi Colwill|gb-eng|CHE
Billy Gilmour||CHE,NAP||CL
Roméo Lavia|be|CHE,MCI
Jorrel Hato|nl|CHE
Martin Jol|nl|FCB|||HSV,TOT
David Jarolím||FCB,HSV
Gianluca Gaudino|de|FCB
Sandro Wagner|de|FCB,SVW
Marco Friedl||FCB,SVW
Reto Ziegler||HSV,JUV,TOT
Aaron Hunt|de|HSV,SVW,WOB||DFB
Kyriakos Papadopoulos||HSV,LEV,RBL,S04|mi tía papadopoulus|DFB
Luka Vušković|hr|HSV,TOT
Amadou Onana|be|HSV
Borja Valero|es|INT,RMA
Zdravko Kuzmanović||INT,VFB
Davide Santon|it|INT,ROM
Luigi Allemandi|it|INT,JUV,ROM||WM
Kily González|ar|INT
Hansi Müller|de|INT,VFB||EM
Davide Frattesi|it|INT
Djed Spence|gb-eng|INT,TOT
Waleri Boschinow||JUV,MCI|Valeri Bojinov
Stefano Sturaro|it|JUV
Pape Sarr||JUV,TOT|Pape Matar Sarr
Kamil Grabara|pl|JUV,WOB
Emiliano Buendía|ar|LEV
Moussa Diaby|fr|LEV,PSG
Edmond Tapsoba||LEV||DFB
Victor Boniface||LEV,SVW||DFB
Jan Kromkamp|nl|LIV
Antonio Barragán|es|LIV
Peter Beardsley|gb-eng|LIV,MCI,MUN
Emlyn Hughes|gb-eng|LIV||CL
Abel Xavier|pt|LIV,ROM
Caoimhin Kelleher||LIV|Caoimhín Kelleher|CL
Ozan Kabak|tr|LIV,S04,VFB
Dong Fangzhuo||MUN||CL
Alexander Büttner|nl|MUN
Ben Amos|gb-eng|MUN
Chris Eagles|gb-eng|MUN||CL
Ritchie De Laet|be|MUN
Facundo Pellistri|uy|MUN
Cristiano Lucarelli|it|NAP
Nereo Rocco|it|NAP||CL|ACM
Mathías Olivera|uy|NAP
Guillaume Hoarau|fr|PSG
Marcel Halstenberg|de|RBL||DFB
Willi Orbán||RBL|Willi Orban|DFB
Iván Campo|es|RMA||CL
Clément Grenier|fr|ROM
Ahmed Hossam||ROM,TOT|Mido
Nicola Zalewski|pl|ROM
Michel Bastos|br|ROM,S04
Halil Altıntop|tr|S04,SGE|||FCB,VFB
Ralf Fährmann|de|S04,SGE
Ellyes Skhiri|fr|SGE
Chris Waddle|gb-eng|TOT
Alan Pardew|gb-eng|TOT
Arnaut Groeneveld|nl|TOT|Arnaut Danjuma
Josip Brekalo|hr|VFB,WOB
Fernando Meira|pt|VFB
Tuncay Şanlı|tr|WOB
Walter Mazzarri|it||||INT,NAP
Arie Haan|nl|||CL|VFB
Nuno Valente|pt|||CL
Simone Barone|it|||WM
Benito Floro|es||||RMA
Vanderlei Luxemburgo|br||||RMA
Lorenzo Fernández|uy|||WM
Álvaro Gestido|uy|||WM
Peregrino Anselmo|uy|||WM
Álex Remiro|es||Alejandro Remiro|EM
Nery Pumpido|ar|||WM
René Houseman|ar|||WM
Ricardo Bochini|ar|||WM
José Luis Brown|ar|||WM
Christophe Galtier|fr||||PSG
Alberto Paloschi|it|ACM
Salvatore Bocchetti|it|ACM
Adel Taarabt|fr|ACM,TOT
Ray Wilkins|gb-eng|ACM,CHE,MUN,PSG
Andrea Poli|it|ACM,INT
Emerson Royal|br|ACM,BAR,TOT
David Bentley|gb-eng|ARS,TOT
Håvard Nordtveit||ARS,BMG
Martin Keown|gb-eng|ARS
David Platt|gb-eng|ARS,JUV,MUN
Ben White|gb-eng|ARS
Marcelo Gallardo|ar|ASM,PSG
Malang Sarr|fr|ASM,CHE
Khéphren Thuram-Ulien|fr|ASM,JUV|Khéphren Thuram
Maghnes Akliouche|fr|ASM,PSG
Shabani Nonda||ASM,ROM
Sonny Anderson|br|ASM,BAR
Giorgos Tzavelas||ASM,SGE|Georgios Tzavellas
Mario Suárez|es|ATM
Jonny Otto|es|ATM|Jonathan Castro Otto
Quinton Fortune||ATM,MUN,TOT
Sergio Asenjo|es|ATM
Albert Luque|es|BAR
Roberto Dinamite|br|BAR
Alfonso Pérez Muñoz|es|BAR,RMA|Alfonso Pérez
Abelardo Fernández|es|BAR
Marc Guiu|es|BAR,CHE,RBL|Marc Guiu Paz
Roman Petrowitsch Neustädter||BMG,S04|Roman Neustädter
Amin Younes|de|BMG,NAP
Martin Hinteregger||BMG,SGE
Julian Schieber|de|BVB,VFB
Thomas Helmer|de|BVB,FCB||DFB,EM
Carlton Cole|gb-eng|CHE
Franco Di Santo|ar|CHE,S04,SVW
Peter Bonetti|gb-eng|CHE||WM
Mario Stanić|hr|CHE
Ross Turnbull|gb-eng|CHE
Malik Tillman|de|FCB,LEV||CL
Douglas Santos|br|HSV
Kerem Demirbay|de,tr|HSV,LEV
Mehdi Mahdavikia||HSV,SGE
Thomas Gravesen||HSV,RMA
David Rozehnal||HSV,PSG
Okan Buruk|tr|INT
Damiano Tommasi|it|INT,ROM
Giuseppe Baresi|it|INT
Matías Almeyda|ar|INT
Angelo Di Livio|it|JUV,ROM||CL
Manolo Gabbiadini|it|JUV,NAP
Mark Flekken|nl|LEV
Cha Du-ri||LEV,SGE
Jermaine Jones||LEV,S04,SGE||DFB
Aleix García Serrano|es|LEV,MCI|Aleix García
Nordi Mukiele|fr|LEV,PSG,RBL||DFB
Charles Itandje|fr|LIV
Jamie Redknapp|gb-eng|LIV,TOT
Aly Cissokho|fr|LIV
Fábio Carvalho|pt|LIV,RBL
Fernando Francisco Reges|br|MCI|Fernando Reges
Bert Trautmann|de|MCI
Rico Lewis|gb-eng|MCI||CL
Danny Simpson|gb-eng|MUN||CL
Henning Berg||MUN||CL
Tiago Manuel Dias Correia|pt|MUN|Bebé
Freddy Rincón||NAP,RMA
Aljoša Asanović|hr|NAP
Aitor Karanka|es|RMA||CL
Ignacio Zoco|es|RMA||CL,EM
José Santamaría|es,uy|RMA||CL
Fernando Pacheco|es|RMA|Fernando Pacheco Flores
Jesús Fernández|es|RMA|Jesús Fernández Collado|CL
Maxime Gonalons|fr|ROM
Łukasz Skorupski|pl|ROM
Rick Karsdorp|nl|ROM
Rodrigo Taddei|br|ROM
Daniel Caligiuri|de|S04,WOB||DFB
Klaus Fischer|de|S04||DFB|S04
Frederik Rønnow||S04,SGE
Arthur Theate|be|SGE
Markus Rosenberg||SVW||DFB
Thomas Schaaf|de|SVW||DFB|SGE,SVW
Ludovic Obraniak|pl|SVW
Paulo Gazzaniga|ar|TOT
Vincent Janssen|nl|TOT
Pascal Chimbonda|fr|TOT
Andreas Beck|de|VFB
Ernst Willimowski|de,pl|VFB|Ernst Wilimowski|DFB
Karlheinz Förster|de|VFB||EM
Borna Sosa|hr|VFB
Wim Kieft|nl|||CL,EM
Heinz Flohe|de|||DFB,WM
Bernhard Cullmann|de||Bernd Cullmann|DFB,EM,WM
György Sárosi|||||JUV,ROM
Stéphane Guivarc’h|fr||Stéphane Guivarc'h|WM
Domenico Tedesco|de,it|||DFB|RBL,S04
Roque Máspoli|uy|||WM
José Ángel Iribar|es|||EM
Henri Michel|fr||||PSG
Luca Antonini|it|ACM
Aldo Serena|it|ACM,INT,JUV
Francesco Coco|it|ACM,BAR,INT
Giovanni Galli|it|ACM,NAP||CL,WM
Mattia Destro|it|ACM,INT,ROM
Roberto Rosato|it|ACM||CL,EM
Diego Moreira|be,pt|ACM,CHE
Yaya Sanogo|fr|ARS
Chuba Akpom|gb-eng|ARS
Fran Mérida|es|ARS,ATM,BAR
Krystian Bielik|pl|ARS
Luís Boa Morte|pt|ARS
Sabri Lamouchi|fr|ASM,INT
Frédéric Bulot|fr|ASM
Víctor Machín Pérez|es|ATM|Vitolo
Dani Pacheco|es|ATM,BAR,LIV
Sergi Barjuán|es|ATM,BAR|Sergi Barjuan||BAR
João Pinto|pt|ATM|João Vieira Pinto
Juninho Paulista|br|ATM||WM
Pablo Barrios|es|ATM
Samuel Omorodion|es|ATM|Samu Aghehowa
Marc Muniesa|es|BAR
Ilaix Moriba||BAR,RBL
Horst-Dieter Höttges|de|BMG,SVW||EM,WM
Alassane Pléa|fr|BMG
Djibril Sow||BMG,SGE
Toni Turek|de|BMG,SGE||WM
Wesley Sonck|be|BMG
Dan-Axel Zagadou|fr|BVB||DFB
Otto Addo|de|BVB,HSV
Hans Tilkowski|de|BVB,SGE||DFB|SVW
Park Joo-ho||BVB||DFB
Lee Young-pyo||BVB,TOT
Marius Wolf|de|BVB,SGE||DFB
Paul Lambert||BVB||CL
Steve Clarke||CHE|||CHE,LIV
Nathaniel Chalobah|gb-eng|CHE,NAP
Mitchell Weiser|de|FCB,LEV,SVW||DFB
Wolfgang Dremmler|de|FCB||DFB
Jens Jeremies|de|FCB||DFB
Andreas Herzog||FCB,SVW||DFB
Jan Wouters|nl|FCB||EM
Emile Mpenza|be|HSV,MCI,S04|Émile Mpenza|DFB
Thomas Doll|de|HSV,SGE|||BVB,HSV
Mergim Mavraj|de|HSV|Mërgim Mavraj
Aílton|br|HSV,S04,SVW|Aílton Gonçalves da Silva|DFB
Ermedin Demirović||HSV,VFB||DFB
Amedeo Amadei|it|INT,NAP,ROM|||NAP
Matteo Ferrari|it|INT,ROM
Danilo D’Ambrosio|it|INT|Danilo D'Ambrosio
Jorge Andrade|pt|JUV
Paolo De Ceglie|it|JUV
Yıldıray Baştürk|de|LEV,VFB
Diego Cavalieri|br|LIV
Jay Spearing|gb-eng|LIV
Ian Callaghan|gb-eng|LIV||CL,WM
Stefan Ortega Moreno|de|MCI|Stefan Ortega|CL
Colin Bell|gb-eng|MCI
Nick Powell|gb-eng|MUN
Roger Byrne|gb-eng|MUN
Ronny Johnsen||MUN||CL
Bill Foulkes|gb-eng|MUN||CL
Kieran Richardson|gb-eng|MUN
goro yro|fr|MUN|Leny Yoro
Alain Boghossian|fr|NAP||WM
Marko Rog|hr|NAP
Carlos Bianchi|ar|PSG|||ATM,PSG,ROM
Abdelaziz Barrada|fr|PSG
Benjamin Stambouli|fr|PSG,S04,TOT
Mevlüt Erdinç|fr,tr|PSG
Rani Khedira|de|RBL,VFB
Rafael Martín Vázquez|es|RMA
José Martínez Sánchez|es|RMA|Pirri|CL
Philipp Lienhart||RMA||CL
Fran García|es|RMA||CL
Abel Balbo|ar|ROM
Eraldo Monzeglio|it|ROM||WM|JUV,NAP
Enrique Guaita|it|ROM||WM
Pau López|es|ROM
Mapou Yanga-Mbiwa|fr|ROM
Matías Viña|uy|ROM
Ebbe Sand||S04||DFB
Anthony Annan||S04||DFB
Marco Bode|de|SVW||DFB,EM
Frank Baumann|de|SVW||DFB
Bobby Zamora|gb-eng|TOT
Luke Young|gb-eng|TOT
Ryan Mason|gb-eng|TOT|||TOT
Andreas Hinkel|de|VFB|||VFB
Zvonimir Soldo|hr|VFB||DFB
Paul Verhaegh|nl|WOB
Fagner|br|WOB
Aad de Mos|nl||||SVW
Andrea Stramaccioni|it||||INT
Willem van Hanegem|nl|||CL
László Bölöni||||CL|ASM
Oliver Glasner|||||SGE,WOB
Santos Urdinarán|uy|||WM
Zdeněk Zeman|||||NAP,ROM
Jimmy Armfield|gb-eng|||WM
Norman Hunter|gb-eng|||WM
Zózimo|br|||WM
Félix Miéli Venerando|br||Félix|WM
Hércules Brito Ruas|br||Brito|WM
Alberto Tarantini|ar|||WM
José Luis Cuciuffo|ar|||WM
Edin Terzić|de,hr|||DFB|BVB
Cristian Brocchi|it|ACM,INT||CL|ACM
Pierino Prati|it|ACM,ROM||CL,EM
Ricardo Oliveira|br|ACM||CL
Bartosz Salamon|pl|ACM
Mateo Musacchio|ar|ACM
Florin Răducioiu||ACM,ASM,VFB||CL
Luca Antonelli|it|ACM
Amarildo|br|ACM,ROM|Amarildo Tavares da Silveira|WM
Daniel Maldini|it|ACM
Max Dowman|gb-eng|ARS
Patrick Battiston|fr|ASM||EM
Nampalys Mendy|fr|ASM
Aymen Abdennour||ASM,SVW
Michel Hidalgo|fr|ASM||EM
Eusebio Sacristán|es|ATM,BAR||CL|BAR
Dirceu|br|ATM,NAP
Javier Manquillo|es|ATM,LIV
Germán Burgos|ar|ATM
Ignacio Camacho|es|ATM,WOB
Iván de la Peña|es|BAR
Jesús María Pereda|es|BAR,RMA||EM
Oier Olazábal|es|BAR
Jonathan Soriano|es|BAR
Gabri|es|BAR|Gabri García
Valentino Lazaro||BMG,INT
Marek Heinz||BMG,HSV
Ibrahima Traoré|fr|BMG,VFB
Manuel Friedrich|de|BVB,LEV,SVW
Philipp Degen||BVB,LIV,VFB
Eike Immel|de|BVB,MCI,VFB||EM
Joey Veerman|nl|BVB
Jamie Gittens|gb-eng|BVB,CHE
Stéphane Chapuisat||BVB||CL
Marwin Hitz||BVB,WOB||DFB
Jacob Bruun Larsen||BVB,VFB||DFB
Scott Sinclair|gb-eng|CHE,MCI
Sam Hutchinson|gb-eng|CHE
Tal Ben Haim||CHE,MCI
Estevão|br|CHE
Thomas Strunz|de|FCB,VFB||DFB,EM
Andreas Ottl|de|FCB||DFB
Carsten Jancker|de|FCB||CL,DFB
Marin Pongračić|de,hr|FCB
Thorsten Fink|de|FCB||DFB|HSV
Stéphane Henchoz||HSV,LIV
Jaroslav Drobný||HSV,SVW
Gilberto da Silva Melo|br|INT,TOT
Cristiano Zanetti|it|INT,JUV,ROM
Nicola Berti|it|INT,TOT
Jocelyn Angloma|fr|INT,PSG||CL
Juan Pablo Carrizo|ar|INT
Mauro Bellugi|it|INT,NAP
Herbert Prohaska||INT,ROM
Yann M’Vila|fr|INT|Yann M'Vila
Luigi Bertolini|it|JUV||WM|JUV
Daniel Fonseca|uy|JUV,NAP,ROM
Umberto Caligaris|it|JUV||WM|JUV
Luis del Sol|es|JUV,RMA,ROM||CL,EM
Marcelo Zalayeta|uy|JUV,NAP
Simone Padoin|it|JUV
Emil Audero|it|JUV|Emil Audero Mulyadi
Guglielmo Vicario|it|JUV,TOT
Federico Gatti|it|JUV
Pirmin Schwegler||LEV,SGE
Claudio Reyna||LEV,MCI,WOB
Hans Sarpei||LEV,S04,WOB||DFB
Timothy Fosu-Mensah|nl|LEV,MUN||DFB
Ronnie Whelan||LIV||CL
Jordon Ibe|gb-eng|LIV
Phil Neal|gb-eng|LIV||CL|MCI
Danny Murphy|gb-eng|LIV,TOT
Steven Caulker|gb-eng|LIV,TOT
Sylvain Distin|fr|MCI,PSG
Enes Ünal|tr|MCI
Patrick Roberts|gb-eng|MCI
Steve Coppell|gb-eng|MUN|||MCI
Tyler Blackett|gb-eng|MUN
Gabriel Obertan|fr|MUN
Paolo Cannavaro|it|NAP
Faouzi Ghoulam|fr|NAP
Yuri Berchiche|es|PSG,TOT
Jonathan Ikoné|fr|PSG
Dominique Rocheteau|fr|PSG||EM
Arnau Tenas|es|PSG|Arnau Francisco Tenas Bazan
Bruma|pt|RBL
Alexander Schlager||RBL,SVW
Amadou Haidara||RBL||DFB
Jordi Codina|es|RMA
Sávio|br|RMA||CL
Julien Faubert|fr|RMA
César Sánchez|es|RMA,TOT||CL
Gerson|br|ROM|Gerson Santos Putin
Attilio Ferraris|it|ROM||WM
Carlos Zambrano||S04,SGE
Gonçalo Paciência|pt|S04,SGE
Daniel Jensen||SVW||DFB
Mounir El Hamdaoui|nl|TOT
Younès Kaboul|fr|TOT|Younes Kaboul
Oliver Skipp|gb-eng|TOT
Christian Gentner|de|VFB,WOB
Angelo Stiller|de|VFB||DFB
Andrés D’Alessandro|ar|WOB|Andrés D'Alessandro
Adri van Tiggelen|nl|||EM
Eliseu|pt|||EM
Jupp Derwall|de|||EM
Roger Lemerre|fr|||EM
Christoph Daum|de||||LEV,SGE,VFB
Marcelino Martínez|es||Marcelino Martínez Cao|EM
Everaldo Marques da Silva|br||Everaldo|WM
Norberto Alonso|ar|||WM
Liam Rosenior|gb-eng||||CHE
Jamie Leweling|de|||DFB
Alberico Evani|it|ACM||CL
Mancini|br|ACM,INT,ROM
Fabrizio Miccoli|it|ACM,JUV
Ümit Davala|de|ACM,INT,SVW||DFB
Nicola Legrottaglie|it|ACM,JUV
Sandro Salvadore|it|ACM,JUV||EM
Angelo Anquilletti|it|ACM||CL,EM
Riccardo Saponara|it|ACM
José Chamot|ar|ACM,ATM
Mattia Caldara|it|ACM,JUV
Andrea Conti|it|ACM
Fodé Ballo-Touré||ACM,ASM
Guy Demel||ARS,BVB,HSV
Stefan Schwarz||ARS,LEV
Emiliano Viviano|it|ARS,INT
Benik Afobe|gb-eng|ARS
André Clarindo dos Santos|br|ARS|André Santos
Eduardo César Gaspar|br,pt|ARS|Edu
Myles Lewis-Skelly|gb-eng|ARS
Cristhian Mosquera|es|ARS
Rabiu Afolabi||ASM,NAP
Vladimir Jugović||ASM,ATM,INT,JUV||CL
Bernard Genghini|fr|ASM||EM
Søren Lerby||ASM,FCB||CL,DFB|FCB
Leandro Cufré|ar|ASM,ROM
Igor Iwanowitsch Dobrowolski||ATM|Igor Dobrovolski|CL
Óliver Torres|es|ATM
Matías Kranevitter|ar|ATM
Pedro Obiang|es|ATM
Santiago Ezquerro|es|ATM,BAR
Florent Sinama-Pongolle|fr|ATM,LIV|Florent Sinama Pongolle
Alberto Botía|es|BAR
Luis Milla|es|BAR,RMA
Oleguer|es|BAR|Oleguer Presas|CL
Efraín Juárez||BAR,RMA
Josep Samitier|es|BAR,RMA|||ATM,BAR
Víctor Muñoz|es|BAR
Rafa Mir|es|BAR
Roberto Trashorras|es|BAR
Raúl Vicente Amarilla|es|BAR|Raúl Amarilla
Fabian Johnson|de|BMG,WOB
Patrick Herrmann|de|BMG
Nico Schulz|de|BMG,BVB||DFB
Maximilian Wöber||BMG,S04,SVW
Michael Lang||BMG,SVW
Christian Wörns|de|BVB,LEV,PSG||DFB
Moritz Leitner|de|BVB,VFB||DFB
Maximilian Philipp|de|BVB,SVW,WOB
Slobodan Rajković||CHE,HSV
Gustavo Poyet|uy|CHE,TOT|Gus Poyet
Mbark Boussoufa|nl|CHE
Tariq Lamptey|gb-eng|CHE
Paulo Sérgio Silvestre do Nascimento|br|FCB,LEV,ROM|Paulo Sérgio|CL,DFB,WM
Dieter Hoeneß|de|FCB,VFB||DFB
Bernd Förster|de|FCB,VFB||EM
Nils Petersen|de|FCB,SVW
Jan Kirchhoff|de|FCB,S04|||VFB
Fiete Arp|de|FCB,HSV
Mathys Tel|fr|FCB,TOT
Anthony Yeboah||HSV,SGE|Tony Yeboah
Levin Öztunali|de|HSV,LEV,SVW|Levin Öztunalı
Mario Corso|it|INT||CL|INT
Saphir Taïder|fr|INT
Kerlon|br|INT|Kerlon Moura Souza
Vampeta|br|INT,PSG||WM
Wim Jonk|nl|INT
Angelo Domenghini|it|INT,ROM||EM
Virginio Rosetta|it|JUV||WM|JUV
Gino Colaussi|it|JUV||WM
Marco Motta|it|JUV,ROM
Moreno Torricelli|it|JUV||CL
Alessio Tacchinardi|it|JUV||CL
Rolando Mandragora|it|JUV
Carsten Ramelow|de|LEV
Cristiano Marques Gomes|br|LEV|Cris
Amine Adli||LEV||DFB
Jon Flanagan|gb-eng|LIV
Nick Barmby|gb-eng|LIV,TOT
Don Revie|gb-eng|MCI
Nedum Onuoha|gb-eng|MCI
Sávio|br|MCI,TOT|Savinho
Ryan Shawcross|gb-eng|MUN
James Wilson|gb-eng|MUN
Cameron Borthwick-Jackson|gb-eng|MUN
Diego Demme|de|NAP,RBL
Alessandro Gamberini|it|NAP
Alessandro Buongiorno|it|NAP
Rafael Cabral|br|NAP
Jesper Lindstrøm||NAP,SGE
Giuseppe Giannini|it|NAP,ROM
Paul Le Guen|fr|PSG|||PSG
Lucas Beraldo|br|PSG||CL
Joël Bats|fr|PSG||EM|PSG
Stefan Ilsanker||RBL,SGE
Francisco Buyo|es|RMA
Rafael Gordillo|es|RMA
Pedro León Sánchez Gil|es|RMA|Pedro León
Lucas Silva Borges|br|RMA|Lucas Silva
Leandro Castán|br|ROM
Ante Ćorić|hr|ROM
Mile Svilar|be|ROM
Erik Jendrišek||S04||DFB
Bernard Dietz|de|S04||EM
Nikola Katić|hr|S04
Sergio Escudero|es|S04|Sergio Escudero Palomo|DFB
Timothy Chandler||SGE||DFB
Johan Micoud|fr|SVW||DFB,EM
Jake Livermore|gb-eng|TOT
Adam Smith|gb-eng|TOT
Danny Blanchflower||TOT|||CHE
Kyle Walker-Peters|gb-eng|TOT
Bryan Gil|es|TOT
Chris Führich|de|VFB||DFB
Robin Knoche|de|WOB||DFB
Josué|br|WOB|Josué Anunciado de Oliveira
Marcel Schäfer|de|WOB||DFB
Jan Polák||WOB||DFB
Werner Liebrich|de|||WM
Werner Kohlmeyer|de|||WM
Gaetano Castrovilli|it|||EM
Raymond Goethals|be|||CL
Huub Stevens|nl|||DFB|HSV,S04,VFB
Branko Zebec|||||BVB,FCB,HSV,SGE,VFB
Gyula Lóránt|||||FCB,S04,SGE
Lucien Favre|||||BMG,BVB
Zlatko Čajkovski|hr||||FCB
Ricardo Luís Pozzi Rodrigues|br||Ricardinho|WM
Márcio Roberto dos Santos|br||Márcio Santos|WM
Jorge Olguín|ar|||WM
Ricardo Giusti|ar|||WM
Edmund Conen|de||||LEV
Romeo Benetti|it|ACM,INT,JUV,ROM
Winston Bogarde|nl|ACM,BAR,CHE||CL
Claudio Borghi|ar|ACM||WM
Marco Donadel|it|ACM,NAP
Antonio Mirante|it|ACM,JUV,ROM
Andrea Bertolacci|it|ACM,ROM
Hachim Mastour|it|ACM
Pablo García|uy|ACM,ATM,RMA|Pablo Gabriel García
José Mauri|it|ACM
Yunus Musah|gb-eng|ACM
Raoul Bellanova|it|ACM,INT
Richard Wright|gb-eng|ARS,MCI
Tony Woodcock|gb-eng|ARS||CL
Liam Brady||ARS,INT,JUV
Jérémie Aliadière|fr|ARS
Yvon Le Roux|fr|ASM,PSG||EM
Jérôme Rothen|fr|ASM,PSG
Bruno Bellone|fr|ASM||EM
Dieumerci Mbokani||ASM,WOB
Ismail Jakobs|de|ASM
Jerko Leko|hr|ASM
Salif Diao||ASM,LIV
Anderson Luiz de Carvalho|br|ASM,PSG|Nenê
Marcos Lopes|pt|ASM,MCI
Andoni Goikoetxea Olaskoaga|es|ATM|Andoni Goikoetxea
Álvaro Domínguez|es|ATM,BMG,RMA
Antonio López|es|ATM
Cléber Santana|br|ATM
Felipe|br|ATM|Felipe Augusto de Almeida Monteiro
Mariano Pernía|es|ATM
Pablo Ibáñez|es|ATM
Albert Jorquera|es|BAR
Luis Cubilla|uy|BAR
Diego Capel|es|BAR
José Mari Bakero|es|BAR||CL
Guillermo Amor|es|BAR
Estanislao Basora|es|BAR|Estanislau Basora
Joan Verdú|es|BAR
Iago Falque|es|BAR,JUV,ROM,TOT
Jordi Gómez|es|BAR
Frank Mill|de|BMG,BVB||DFB,WM
Michaël Cuisance|fr|BMG,FCB||DFB
Steve Gohouri||BMG,PSG
Reinier|br|BVB,RMA||DFB
Felipe Santana|br|BVB,S04||DFB
Jeremy Toljan|de|BVB
Felix Passlack|de|BVB||DFB
Leonardo Bittencourt|de|BVB,SVW
Josh McEachran|gb-eng|CHE
Carlos Luciano da Silva|br|CHE,S04|Mineiro
Lewis Baker|gb-eng|CHE
Dennis Wise|gb-eng|CHE
Mike Penders|be|CHE
Thomas Linke|de|FCB,S04||CL,DFB
Paul Wanner|de|FCB
Lennart Karl|de|FCB||DFB
Sidney Sam|de|HSV,LEV,S04
Tommaso Rocchi|it|INT,JUV
Andy van der Meyde|nl|INT
Marco Benassi|it|INT
Jair da Costa|br|INT,ROM||CL,WM
Ernesto Mascheroni|it,uy|INT||WM
Cristiano Biraghi|it|INT
Olivier Dacourt|fr|INT,ROM
Riccardo Ferri|it|INT
Raffaele Palladino|it|JUV
Riccardo Orsolini|it|JUV
Diego Placente|ar|LEV
Jurica Vranješ|hr|LEV,SVW,VFB||DFB
Wendell Nascimento Borges|br|LEV
Thomas Brdarić|de|LEV,VFB,WOB|||WOB
Lucas Alario|ar|LEV,SGE
Mitchel Bakker|nl|LEV,PSG
Andrea Dossena|it|LIV,NAP
Daniel Sánchez Ayala|es|LIV|Daniel Ayala
Tiago Ilori|pt|LIV
Rio Ngumoha|gb-eng|LIV
Stefan Bajčetić|es|LIV|Stefan Bajcetic
Ben Mee|gb-eng|MCI
Billy Meredith||MCI,MUN
Gary Pallister|gb-eng|MUN
Angel Gomes|gb-eng|MUN
James Garner|gb-eng|MUN
Neil El Aynaoui||RBL,ROM
Rafael Alkorta|es|RMA
Pedro Mosquera|es|RMA
Raúl de Tomás|es|RMA
Willian José|br|RMA
Chendo|es|RMA
Raúl Bravo|es|RMA
Cesare Bovo|it|ROM
Amedeo Biavati|it|ROM||WM
Amedeo Carboni|it|ROM
Roberto Pruzzo|it|ROM
Dmitri Anatoljewitsch Alenitschew||ROM|Dmitri Alenichev|CL
Orlando Engelaar|nl|S04
Eduardo Gonçalves de Oliveira|br|S04|Edu|DFB
Alfred Pfaff|de|SGE||WM
Rune Bratseth||SVW||DFB
Josef Piontek|de|SVW|Sepp Piontek|DFB|SVW
Darren Anderton|gb-eng|TOT
Steed Malbranque|fr|TOT
Bill Nicholson|gb-eng|TOT|||TOT
Tom Carroll|gb-eng|TOT
Didier Six|fr|VFB||EM
Wolfgang Weber|de|||DFB|SVW
Paulo Fonseca|pt||||ACM,ROM
Marco Rose|de|||DFB|BMG,BVB,RBL
Jorge Costa|pt|||CL
Fred Rutten|nl||||S04
Tomislav Ivić|hr||||ATM,PSG
Ray Wilson|gb-eng|||WM
Maxime Bossis|fr|||EM
Dettmar Cramer|de|||CL|FCB,LEV,SGE
Orlando Peçanha de Carvalho|br||Orlando Peçanha|WM
Ricardo La Volpe|ar|||WM
Julio Olarticoechea|ar|||WM
Omar Larrosa|ar|||WM
Rubén Galván|ar|||WM
Digão|br|ACM
Dídac Vilà|es|ACM
Alexander Merkel|de|ACM,VFB
Jesper Blomqvist||ACM,MUN||CL
Joe Jordan||ACM,MUN
Marco Simone|it|ACM,ASM,PSG||CL|ASM
Kévin Constant|fr|ACM
Gabriel Vasconcelos Ferreira|br|ACM,NAP|Gabriel
Luka Romero|ar|ACM
Koni De Winter|be|ACM,JUV
Niall Quinn||ARS,MCI
Henri Lansbury|gb-eng|ARS
Lee Dixon|gb-eng|ARS
Pablo Marí Villar|es|ARS,MCI|Pablo Marí
Paul Mariner|gb-eng|ARS
Ignasi Miquel|es|ARS,BAR
Oğuzhan Özyakup|nl,tr|ARS
George Graham||ARS,CHE,MUN|||ARS,TOT
Nacer Barazite|nl|ARS,ASM
Fábio Vieira|pt|ARS,HSV
Claude Puel|fr|ASM|||ASM
Carl Medjani|fr|ASM,LIV
Gerard López|es|ASM,BAR|||BAR
John Sivebæk||ASM,MUN||EM
Jemerson|br|ASM
Ignacio María González|uy|ASM
Philippe Christanval|fr|ASM,BAR
José Manuel Jurado|es|ATM,RMA,S04||DFB
Jesús Gámez|es|ATM
Raphael Wicky||ATM,HSV,SVW|Raphaël Wicky|DFB
Rúben Micael|pt|ATM
Larbi Ben Barek|fr|ATM|Larbi Benbarek
Pizzi|pt|ATM
Javier Arizmendi|es|ATM|Ángel Javier Arizmendi
Sergi Gómez|es|BAR
Thomas Christiansen|es|BAR
Ferran Olivella|es|BAR||EM
Albert Celades|es|BAR,RMA
Francisco Carrasco|es|BAR|Lobo Carrasco
Carles Pérez|es|BAR,ROM
Marc Bernal|es|BAR
Paul Stalteri||BMG,SVW,TOT||DFB
Karim Matmour||BMG,SGE
Mikael Forssell||BMG,CHE
Jörg Böhme|de|BMG,S04,SGE||DFB
Kasey Keller||BMG,TOT
Rubén Sosa Ardáiz|uy|BVB,INT|Rubén Sosa
Lothar Emmerich|de|BVB||DFB
Fábio Silva|pt|BVB
Asier del Horno|es|CHE
Michael Mancienne|gb-eng|CHE,HSV
Vivian Woodward|gb-eng|CHE,TOT
Thomas Kraft|de|FCB||DFB
Raimond Aumann|de|FCB||DFB,WM
Marek Saganowski|pl|HSV
Willi Schulz|de|HSV,S04
Danijel Ljuboja||HSV,PSG,VFB,WOB
Fabian Ernst|de|HSV,S04,SVW||DFB
Frank Rost|de|HSV,S04,SVW||DFB|HSV
Alex Meier|de|HSV,SGE|Alexander Meier|DFB|SGE
Marco Andreolli|it|INT,ROM
Pietro Ferraris|it|INT,NAP||WM
Ivano Bordon|it|INT||WM
Alejandro Scopelli|ar|INT,ROM
Pietro Serantoni|it|INT,JUV,ROM||WM|ROM
José Rodolfo Pires Ribeiro|br|INT,ROM
Luc Castaignos|nl|INT,SGE
Stefano Tacconi|it|INT,JUV||CL
Massimo Bonini||JUV||CL
Nicolò Fagioli|it|JUV
Jan Heintze||LEV||CL
Patrick Helmes|de|LEV,WOB
Roberto Hilbert|de|LEV,VFB
Claudio Echeverri|ar|LEV,MCI
Robson Ponte|de|LEV,WOB
Bruce Grobbelaar||LIV||CL
Bernard Diomède|fr|LIV||WM
Alex Teixeira Santos|br|LIV|Alex Teixeira
Sepp van den Berg|nl|LIV
Nathaniel Phillips|gb-eng|LIV,VFB|Nat Phillips
Karim Rekik|nl|MCI
Javier Garrido|es|MCI
Walter Winterbottom|gb-eng|MUN
Brandon Williams|gb-eng|MUN
David López Silva|es|NAP
Antonio Juliano|it|NAP||EM
Amadou Diawara||NAP,ROM
Pierluigi Gollini|it|NAP,ROM,TOT
Reinaldo da Cruz Oliveira|br|PSG|Reinaldo
Ethan Mbappé|fr|PSG
Jean-Christophe Bahebeck|fr|PSG
Mohamed Simakan|fr|RBL||DFB
Ismael Urzaiz|es|RMA
Héctor Rial|ar,es|RMA||CL
José Emilio Amavisca|es|RMA||CL
Miguel Torres|es|RMA|Miguel Torres Gómez
Jacinto Quincoces|es|RMA|||ATM,RMA
Giancarlo De Sisti|it|ROM||EM
Coke|es|S04|Jorge Andújar Moreno
Marcin Kamiński|pl|S04,VFB
Sebastian Jung|de|SGE,WOB||DFB
Ioannis Amanatidis||SGE,VFB|Giannis Amanatidis
Mijat Gaćinović||SGE||DFB
Júnior Baiano|br|SVW
Dieter Eilts|de|SVW||DFB,EM
Maximilian Eggestein|de|SVW
Kyle Naughton|gb-eng|TOT
Pedro Mendes|pt|TOT||CL
Orel Mangala|be|VFB
Timm Klose||WOB||DFB
John van ’t Schip|nl||John van 't Schip|EM
Jacques Santini|fr||||TOT
Sergio Bertoni|it|||WM
Schubert Gambetta|uy|||WM
Alfio Basile|ar||||ATM
Gian Piero Ventura|it||||NAP
Daniel Farke|de||||BMG,BVB
Ulrich Ramé|fr|||EM
Philippe Clement|be||||ASM
Leonardo Jardim|pt||||ASM
Ștefan Kovács||||CL|ASM
Vicente Feola|br|||WM
Otto Barić|hr||||VFB
Nevio Scala|it|ACM,INT,ROM|||BVB
Jonathan Biabiany|fr|ACM,INT
Ferruccio Valcareggi|it|ACM||EM|ROM
Andrea Petagna|it|ACM
Rodrigo Ely|br,it|ACM
Jim Leighton||ARS,MUN
Ray Kennedy|gb-eng|ARS,LIV||CL
Leon Britton|gb-eng|ARS
Ayden Heaven|gb-eng|ARS,MUN
Albert Sambi Lokonga|be|ARS,HSV
Rémi Garde|fr|ARS
Nikola Pokrivač|hr|ASM
Rachid Ghezzal|fr|ASM
Valère Germain|fr|ASM
Georges-Kévin Nkoudou|fr|ASM,TOT
Olivier Kapo|fr|ASM,JUV
Adelardo Rodríguez|es|ATM||EM
Isacio Calleja|es|ATM||EM
Enrique Collar|es|ATM
Demis Nikolaidis|de|ATM||EM
Roberto Jiménez Gago|es|ATM
Kiko|es|ATM
Javier Irureta|es|ATM
Santiago Denia Sánchez|es|ATM|Santi Denia
Daniel Alberto Díaz|ar|ATM|Cata Díaz
José Luis Pérez Caminero|es|ATM,RMA|José Luis Caminero
Sergio Camello|es|ATM
Arthur Vermeeren|be|ATM,RBL
Víctor Sánchez Mata|es|BAR
César Rodríguez Álvarez|es|BAR|||BAR
Jérôme Fernandez|fr|BAR
Marc Crosas|es|BAR
Josep Maria Fusté|es|BAR||EM
Rubén Iván Martínez Andrade|es|BAR|Rubén Iván Martínez
Santiago Bueno|uy|BAR
Abel Ruiz|es|BAR
Juan Miranda|es|BAR
Gerard Martín|es|BAR
Dieter Hecking|de|BMG,WOB||DFB|BMG,HSV,WOB
Marvin Compper|de,fr|BMG,RBL,VFB
Branimir Hrgota||BMG,SGE||DFB
Vincenzo Grifo|de|BMG
Marvin Ducksch|de|BVB,SVW
Leonardo Balerdi|ar|BVB,ROM
Patrick Owomoyela|de|BVB,HSV,SVW||DFB
Marcus Bettinelli|gb-eng|CHE
Chris Sutton|gb-eng|CHE
Ed de Goey|nl|CHE
Papy Mison Djilobodji||CHE,SVW|Papy Djilobodji
Graeme Le Saux|gb-eng|CHE
Mario Melchiot|nl|CHE
Alex Stepney|gb-eng|CHE,MUN||CL
Kiernan Dewsbury-Hall|gb-eng|CHE
Ciriaco Sforza||FCB,INT
Marc Roca|es|FCB|Marc Roca Junqué
Wolfgang Rolff|de|HSV,LEV||CL|SVW,VFB
Romeo Castelen|nl|HSV
Davie Selke|de|HSV,RBL,SVW
Émerson|de|HSV|Émerson Luiz Firmino
Faas Wilkes|nl|INT
Daniele Padelli|it|INT,LIV
Ugo Locatelli|it|INT,JUV||WM
Ivica Ivušić|hr|INT
Alessandro Birindelli|it|JUV
Emiliano Moretti|it|JUV
Jonathan Zebina|fr|JUV,ROM
Fabio Pecchia|it|JUV,NAP|||JUV
Cristian Molinaro|it|JUV,VFB
Marco Marchionni|it|JUV
Mattia Cassani|it|JUV
Stefan Reinartz|de|LEV,SGE
Constant Djakpa||LEV,SGE
Marko Babić|hr|LEV
Dieter Herzog|de|LEV||WM
Paul Konchesky|gb-eng|LIV,TOT
David Ngog|fr|LIV,PSG
Terry McDermott|gb-eng|LIV||CL
Sander Westerveld|nl|LIV
Danny Guthrie|gb-eng|LIV,MUN
Jack Robinson|gb-eng|LIV
Peter Reid|gb-eng|MCI|||MCI
Joe Fagan|gb-eng|MCI||CL|LIV
Justin Fashanu|gb-eng|MCI
Pablo Maffeo|es|MCI,VFB
Darius Vassell|gb-eng|MCI
Lukas Nmecha|de|MCI
Tommy Taylor|gb-eng|MUN
Laurie Cunningham|gb-eng|MUN,RMA
Giuseppe Cavanna|it|NAP||WM
Miguel Andreolo|it|NAP|Michele Andreolo|WM
Ricardo Gomes|br|PSG|||ASM,PSG
Senny Mayulu|fr|PSG||CL
Péguy Luyindula|fr|PSG|Peguy Luyindula
Gregorio Benito|es|RMA|Goyo Benito
José Manuel Ochotorena|es|RMA
Miguel Pardeza|es|RMA
Igor Jovićević|hr|RMA
Iván Piris|it|ROM
Sérgio Oliveira|pt|ROM
José Ángel Valdés Díaz|es|ROM|José Ángel Valdés
Luca Pellegrini|it|ROM
Anass Salah-Eddine|nl|ROM
Holger Osieck|de|S04
Johannes Geis|de|S04
Assan Ouédraogo|de|S04
Bruno Pezzey||SGE,SVW||DFB
Igor Matanović|hr|SGE
Niklas Stark|de|SVW
Wayne Routledge|gb-eng|TOT
Sandro Raniere|br|TOT
Dieter Müller|de|VFB||DFB
Matthias Jaissle|de|VFB
Hans-Jürgen Dörner|de||||SVW
Adolfo Baloncieri|it||||ACM,NAP,ROM
Luigi Delneri|it||||JUV,ROM
Aldo Olivieri|it|||WM|INT,JUV
Mário Coluna|pt|||CL
Velibor Vasović||||CL|PSG
Máximo Perrone|ar|||CL
Ivan Jurić|hr||||ROM
Wilson da Silva Piazza|br|||WM
Antônio Wilson Vieira Honório|br||Coutinho|WM
Júnior|br||Jenílson Ângelo de Souza|WM
Héctor Enrique|ar|||WM
Oscar Ortiz|ar|||WM
Hannes Löhr|de|||DFB
Fernando De Napoli|it|ACM,NAP||CL
Roberto Mussi|it|ACM
Felipe Mattioni|br|ACM
Franco Tancredi|it|ACM,ROM
Thomas Helveg||ACM,BMG,INT
Matías Silvestre|ar|ACM,INT
Frank Stapleton||ARS,MUN
Tommy Docherty||ARS,CHE|||CHE,MUN
John Jensen||ARS,HSV||EM
Gedion Zelalem|de|ARS
Brian Kidd|gb-eng|ARS,MCI,MUN||CL|MCI
Stuart Taylor|gb-eng|ARS,MCI
Nuno Tavares|pt|ARS
Jeff Reine-Adélaïde|fr|ARS
Mohamed Kallon||ASM,INT
Emmanuel Rivière|fr|ASM
Ivan Cavaleiro|pt|ASM
Daniel Bravo|fr|ASM,PSG||EM
Pietro Pellegri|it|ASM
Pascal Feindouno|fr|ASM
Manuel del Moral Fernández|es|ATM|Manuel del Moral
Luis Islas|ar|ATM||WM
José Francisco Molina|es|ATM
Josuha Guilavogui|fr|ATM,WOB||DFB
Juan Gómez González|es|ATM,RMA|Juanito
Joaquín Peiró|es|ATM,INT,ROM||CL|ATM
Mista|es|ATM
Léo Baptistão|br|ATM
Diego Alonso|it,uy|ATM
Ariel Ibagaza|ar,es|ATM
Samuel Lino|br|ATM
Óscar García Junyent|es|BAR
Juan Manuel Asensi|es|BAR
Miguel Bernardo Bianquetti|es|BAR|Migueli
Javier Urruticoechea|es|BAR
José Ramón Alexanko|es|BAR||CL
Salvador Sadurní|es|BAR
Jordan Larsson||BAR,S04
Pablo Torre|es|BAR
Raffael Caetano de Araújo|br|BMG,S04|Raffael
Mohamadou Idrissou||BMG,SGE|Mohammadou Idrissou
Martin Stranzl||BMG,VFB
Oliver Kirch|de|BMG,BVB|||BMG,HSV
Gert Engels|de|BMG
Rüdiger Abramczik|de|BVB,S04
Flávio Conceição|br|BVB,RMA||CL
Lars Ricken|de|BVB||CL
Flemming Povlsen||BVB||EM
Serey Dié||CHE,VFB
Peter Osgood|gb-eng|CHE
Joey Jones||CHE,LIV||CL
Emerson Thome|br|CHE
Lesley Ugochukwu|fr|CHE
Vahid Haschemian||FCB,HSV|Vahid Hashemian|DFB
Christian Lell|de|FCB||DFB
Breno Vinícius Rodrigues Borges|br|FCB|Breno Borges/Breno|DFB
Karl Mai|de|FCB||WM
Branko Oblak||FCB,S04
Tolgay Arslan|de,tr|HSV
Timothée Atouba||HSV,TOT
Jørn Andersen|de|HSV,SGE
Giampiero Marini|it|INT|Gianpiero Marini|WM|INT
Luca Castellazzi|it|INT
Harald Nielsen||INT,NAP
Mario Bertini|it|INT
Bernardo Corradi|it|INT,MCI
Attilio Demaría|ar|INT||WM
Franco Selvaggi|it|INT,ROM||WM
Pierre Womé||INT,ROM,SVW
Aristide Guarneri|it|INT,NAP||CL,EM
Armando Castellazzi|it|INT||WM|INT
Abdoulay Konko|fr|JUV
Luca Marrone|it|JUV
Mario Varglien|it|JUV||WM|ROM
Federico Peluso|it|JUV
Gianluca Lapadula|it|JUV,NAP
Lloyd Kelly|gb-eng|JUV
Karim Haggui||LEV,VFB
Miguel Gutiérrez|es|LEV,NAP,RMA||CL
Samed Yeşil|de|LEV,LIV
Thomas Dooley||LEV,S04||DFB
Gustavo Puerta||LEV||DFB
Chris Kirkland|gb-eng|LIV
Øyvind Leonhardsen||LIV,TOT
Stephen Darby|gb-eng|LIV
Igor Bišćan|hr|LIV
David Nugent|gb-eng|LIV
Ben Woodburn||LIV||CL
Jérémy Jacquet|fr|LIV
Rhian Brewster|gb-eng|LIV
Pedro Chirivella|es|LIV
Danny Mills|gb-eng|MCI
Djamel Abdoun|fr|MCI
Francis Lee|gb-eng|MCI
Issa Kaboré||MCI,SVW
Oliver Norwood|gb-eng|MUN
Tony Dunne||MUN||CL
Dennis Viollet|gb-eng|MUN
Ezekiel Fryers|gb-eng|MUN,TOT|Zeki Fryers
Bruno Uvini Bortolança|br|NAP,TOT|Bruno Uvini
Jonas Thern||NAP,ROM
Miguel Britos|uy|NAP
Víctor Ruiz|es|NAP
Fabio Liverani|it|NAP
Leonardo Pavoletti|it|NAP
Ervin Zukanović||NAP,ROM
Youssouf Mulumbu|fr|PSG
Nicolas Douchez|fr|PSG
Lucas Chevalier|fr|PSG||CL
Carlos Diogo|uy|RMA
Pedro Munitis|es|RMA
Ricardo Roberto Barreto da Rocha|br|RMA|Ricardo Rocha|WM
Francisco Pavón|es|RMA
Ricardo Gallego|es|RMA
David Mateos|es|RMA
Rubén Yáñez|es|RMA||CL
Renato Gaúcho|br|ROM
Eusebio Di Francesco|it|ROM|||ROM
Iván Marcano|es|ROM
Klaus Fichtel|de|S04,SVW||DFB
Christian Pander|de|S04||DFB
Christian Schulz|de|SVW||DFB
Felix Kroos|de|SVW
Archie Gray|gb-eng|TOT
Pavel Kuka||VFB||DFB
Grischa Prömel|de|VFB
Adhemar|br|VFB|Adhemar Ferreira de Camargo Neto
Mateusz Klich|pl|WOB
John Bosman|nl|||EM
Giacomo Bulgarelli|it|||EM
Lionel Charbonnier|fr|||WM
José Villalonga|es|||CL,EM|ATM,RMA
Peter Withe|gb-eng|||CL
Víctor Rodríguez Andrade|uy|||WM
Ron Flowers|gb-eng|||WM
Severino Reija|es|||EM
Ânderson Polga|br|||WM
Carlos José Castilho|br||Castilho|WM
Paulo César Lima|br||Paulo César Caju|WM
Paulo Sérgio Rosa|br||Viola|WM
Héctor Baley|ar|||WM
Néstor Clausen|ar|||WM
Dino Sani|br|ACM||CL,WM
Ibrahim Ba|fr|ACM
Antonio Angelillo|ar,it|ACM,INT,ROM|Antonio Valentín Angelillo
Herbert Kilpin|gb-eng|ACM,INT|||ACM
André Cruz|br|ACM,NAP
Flavio Roma|it|ACM,ASM
Steve Bould|gb-eng|ARS
Stan Mortensen|gb-eng|ARS
Paul Merson|gb-eng|ARS
Isaac Hayden|gb-eng|ARS
Kenny Sansom|gb-eng|ARS
Justin Hoyte|gb-eng|ARS
Ted Drake|gb-eng|ARS|||CHE
Ousmane Dabo|fr|ASM,INT,MCI
Yvon Douis|fr|ASM
Alain Traoré|fr|ASM
Jean-Luc Ettori|fr|ASM
Wim Suurbier|nl|ASM,S04||CL
Álvaro Fernández|es|ASM
Luciano Galletti|ar|ATM,NAP
Guilherme Siqueira|br|ATM,INT
Feliciano Rivilla|es|ATM||EM
Julio Alberto Moreno|es|ATM,BAR|Julio Alberto
Rubén Pérez|es|ATM|Rubén Pérez del Mármol
Alemão|br|ATM,NAP
Rafael Borré||ATM,SGE,SVW|Rafael Santos Borré
Edgar Ié|pt|BAR
Miguel Ángel Alonso|es|BAR|Periko Alonso
Gai Assulin|es|BAR,MCI
Roberto Fernández Bonillo|es|BAR|Robert Fernández
Venio Losert|hr|BAR
Ruud Hesp|nl|BAR
Marlon Santos|br|BAR|Marlon
Adrián Bernabé|es|BAR,MCI
Wolfgang Kleff|de|BMG||DFB,EM,WM
Reinhard Libuda|de|BVB,S04||DFB
Tamás Hajnal||BVB,S04,VFB
Dženis Burnić||BVB,VFB
Anthony Modeste|fr|BVB
Mark Bosnich||CHE,MUN
Gökhan Töre|tr|CHE,HSV
Josh Acheampong|gb-eng|CHE
Lewis Hall|gb-eng|CHE
Gernot Rohr|de|FCB
Hans-Josef Kapellmann|de|FCB|Jupp Kapellmann|CL,WM
Bruno Labbadia|de|FCB,HSV,SVW||DFB|HSV,LEV,VFB,WOB
Michael Tarnat|de|FCB,MCI||CL,DFB
Andreas Görlitz|de|FCB||DFB
Julio dos Santos|es|FCB,WOB||DFB
Josef Posipal|de|HSV||WM
Fritz Laband|de|HSV,SVW||WM
Änis Ben-Hatira|de|HSV,SGE
Ivo Iličević|de|HSV
Pierre-Michel Lasogga|de|HSV,LEV,S04,WOB|||S04
Khalilou Fadiga|be|INT
Fabián Carini|uy|INT,JUV
Houssine Kharja|fr|INT,PSG,ROM
Ezequiel Schelotto|ar,it|INT
Caner Erkin|tr|INT
Marco Caneira|pt|INT
Robert Acquafresca|it,pl|INT
Jérémie Bréchet|fr|INT
Sebastiano Esposito|it|INT
Carlos Augusto|br|INT
Giancarlo Bercellino|it|JUV||EM
Dario Knežević|hr|JUV
Rubens Fernando Moedim|br|JUV|Rubinho
Rômulo|it|JUV
Matteo Brighi|it|JUV,ROM
Roberto Anzolin|it|JUV
Franco Foda|de|LEV,VFB||DFB
Daniel Schwaab|de|LEV,VFB
Nathan Tella||LEV||DFB
Anthony Le Tallec|fr|LIV||CL
Sammy Lee|gb-eng|LIV||CL
Gerry Byrne|gb-eng|LIV||WM
Phil Thompson|gb-eng|LIV||CL
Roy Evans|gb-eng|LIV|||LIV
Mark Lawrenson|gb-eng|LIV||CL
Ryan Kent|gb-eng|LIV
Andre Wisdom|gb-eng|LIV
Tom Ince|gb-eng|LIV
Bruno Zuculini|ar|MCI
Paul Bosvelt|nl|MCI
Márton Fülöp||MCI,TOT
Michael Johnson|gb-eng|MCI
Olivier Ntcham|fr|MCI
Ravel Morrison|gb-eng|MUN
Matty James|gb-eng|MUN
Neil Webb|gb-eng|MUN
Arnold Mühren|nl|MUN||EM
Dion Dublin|gb-eng|MUN
Germán Denis|ar|NAP
Giandomenico Mesto|it|NAP
Marcelo Lipatín|uy|PSG
Éverton Santos|br|PSG
Mika Godts|be|PSG
Jean-Pierre Adams|fr|PSG
Marcin Bułka|pl|PSG
Arnaud Kalimuendo|fr|PSG
Joaquín Caparrós|es|RMA
Javier Portillo|es|RMA|Javier García Portillo
Luis Regueiro|es|RMA
Marquitos|es|RMA||CL
Miguel Ángel González Suárez|es|RMA
Omar Mascarell|es|RMA||DFB
Stefano Okaka|it|ROM
Ezequiel Ponce|ar|ROM
Loïc Négo|fr|ROM|Loïc Nego
Giacomo Losi|it|ROM
Tomasz Wałdoch|pl|S04||DFB
Marcelo Bordon|br|S04,VFB
Zé Roberto|br|S04|José Roberto de Oliveira
Sascha Riether|de|S04,WOB
Michael Skibbe|de|S04|||BVB,LEV,SGE
Bernhard Klodt|de|S04||WM
Rodrigo Zalazar|uy|SGE
Charlie Daniels|gb-eng|TOT
Alan Mullery|gb-eng|TOT
Grzegorz Rasiak|pl|TOT
Ricardo Villa|ar|TOT||WM
Mateus Fernandes|pt|TOT
Destiny Udogie|it|TOT
Daniel Didavi|de|VFB,WOB
Simon Terodde|de|VFB
Bruno Henrique|br|WOB
Berry van Aerle|nl|||CL,EM
Howard Kendall|gb-eng||||MCI
Ferdinand Daučík|||||ATM,BAR
Hennes Weisweiler|de|||DFB|BAR,BMG
Herbert Erhard|de|||WM
Richard Herrmann|de|||WM
Luis Carniglia|ar|||CL|ACM,JUV,RMA,ROM
José Águas|pt|||CL
Anfilogino Guarisi|br|||WM
Julio Pérez|uy|||WM
Eusebio Tejera|uy|||WM
Erich Ribbeck|de||||BMG,BVB,FCB,LEV,SGE
Sébastien Pocognoli|be||||ASM
Carlos Lapetra|es|||EM
Zetti|br|||WM
Aymoré Moreira|br|||WM
Daniel Killer|ar|||WM
Thomas Allofs|de|||DFB
Olaf Marschall|de|||DFB
Michael Agazzi|it|ACM
Sebastiano Rossi|it|ACM||CL
Luigi Radice|it|ACM|||ACM,INT,ROM
Max Tonetto|it|ACM,ROM
Pietro Arcari|it|ACM,NAP||WM
Francesco Antonioli|it|ACM,ROM
Giovanni Lodetti|it|ACM||CL,EM
Simone Verdi|it|ACM,NAP
Junior Messias|br|ACM
Yacine Adli|fr|ACM,PSG
Nigel Winterburn|gb-eng|ARS
George Eastham|gb-eng|ARS||WM
Ray Parlour|gb-eng|ARS
Nelson Vivas|ar|ARS,INT
Cliff Bastin|gb-eng|ARS
Faiq Bolkiah||ARS,CHE
Sambou Yatabaré|fr|ASM,SVW
Benjamin Lecomte|fr|ASM
Djimi Traoré||ASM,LIV||CL
Adolfo Valencia||ATM,FCB
Ricardo López Felipe|es|ATM,MUN|Ricardo
Rubén Olivera|uy|ATM,JUV
Ramón Grosso|es|ATM,RMA||CL
Zé Castro|pt|ATM
José Eulogio Gárate|es|ATM
Nehuén Pérez|ar|ATM
Matteo Ruggeri|it|ATM
Lucien Muller|fr|BAR,RMA|||ASM,BAR
Joan Segarra|es|BAR
Gallego|es|BAR
Fábio Rochemback|br|BAR
István Nyers|fr|BAR,INT,ROM
Juan José Nogués|es|BAR|||BAR
Josep Martínez|es|BAR,INT,RBL||DFB
Xavi Espart|es|BAR
Olcay Şahan|de|BMG
Armin Veh|de|BMG|||HSV,SGE,VFB,WOB
Karl Del’Haye|de|BMG,FCB|Karl Del'Haye|EM
Winfried Schäfer|de|BMG||DFB|VFB
André Hahn|de|BMG
Alexander Baumjohann|de|BMG,FCB,S04||DFB
Martin Max|de|BMG,S04||DFB
Tim Kleindienst|de|BMG
Kota Takai||BMG,TOT
Helmut Kremers|de|BMG,S04||DFB,WM|S04
Heinrich Kwiatkowski|de|BVB,S04|Heinz Kwiatkowski|WM|BVB
Jörg Heinrich|de|BVB||CL
Steffen Freund|de|BVB,S04,TOT||CL,EM
Bernd Storck|de|BVB||DFB|VFB
Zlatan Alomerović|de|BVB
Florian Kringe|de|BVB||DFB
Isaiah Brown|gb-eng|CHE|Izzy Brown
Charly Musonda|be|CHE
Frode Grodås||CHE,S04,TOT||DFB
Georg Niedermeier|de|FCB,VFB
Hans Pflügler|de|FCB||DFB,WM
Boubacar Sanogo||HSV,SVW||DFB
Ditmar Jakobs|de|HSV||CL,DFB
Giuliano Sarti|it|INT,JUV||CL
Benito Lorenzi|it|INT
Horst Szymaniak|de|INT
Carlo Ceresoli|it|INT,JUV||WM
Zoumana Camara|fr|INT,PSG
Igor Michailowitsch Schalimow||INT,NAP|Igor Shalimov
Gianni De Biasi|it|INT
Lorenzo Ariaudo|it|JUV
Ernesto Castano|it|JUV||EM
Mario Genta|it|JUV||WM
Nicola Leali|it|JUV
Francesco Morini|it|JUV
Carlos Alcaraz|ar|JUV
Ricardo Faty|fr|LEV,ROM
Boris Živković|hr|LEV,VFB
Paulinho|br|LEV
Miquel Roqué Farrero|es|LIV|Miki Roqué
Paul Anderson|gb-eng|LIV
Nigel Clough|gb-eng|LIV,MCI
Alan Kennedy|gb-eng|LIV||CL
Sebastián Leto|ar|LIV
Frédéric Veseli||MCI,MUN
Uwe Rösler|de|MCI
Geert De Vlieger|be|MCI
Manu García|es|MCI
Gary Bailey|gb-eng|MUN
Jonathan Greening|gb-eng|MUN||CL
Josip Radošević|hr|NAP
Erwin Hoffer||NAP,SGE
Sebastiano Nela|it|NAP,ROM
Daniel Sanchez|fr|PSG
Gabriel Calderón|ar|PSG
Mathieu Bodmer|fr|PSG
Kees Kist|nl|PSG
Manuel Velázquez|es|RMA||CL
Ángel Rodríguez Díaz|es|RMA|Ángel Luis Rodríguez Díaz
David Barral|es|RMA
Luis Molowny|es|RMA|||RMA
David Soria|es|RMA
Óscar|es|RMA|Óscar Rodríguez Arnaiz
Salih Uçan|tr|ROM
Gianluca Curci|it|ROM
Guido Masetti|it|ROM||WM|ROM
Marco Cassetti|it|ROM
Vitorino Antunes|pt|ROM
Ivan Pelizzoli|it|ROM
Devyne Rensch|nl|ROM
Rodrigo Mora|pt|ROM
Lincoln Cássio de Souza Soares|br|S04|Lincoln
Darío Rodríguez|uy|S04
Stephan Schröck|de|SGE
Marko Rehmer|de|SGE
Peter Niemeyer|de|SVW||DFB
Max Lorenz|de|SVW||DFB
Ian Crook|gb-eng|TOT
Tim Sherwood|gb-eng|TOT|||TOT
Julian Schuster|de|VFB
Christian Streich|de|VFB
Matthieu Delpierre|fr|VFB
Santiago Ascacíbar|ar|VFB
Yannick Gerhardt|de|WOB
Giovanni Sio|fr|WOB
Billy McNeill||||CL|MCI
Marco Giampaolo|it||||ACM
Carlo Parola|it||don panini||JUV
Christian Gross|||||S04,TOT,VFB
Jean-Marc Ferreri|fr|||CL,EM
Giuseppe Dossena|it|||WM
William Martínez|uy|||WM
Matías González|uy|||WM
Aníbal Paz|uy|||WM
Miguel Capuccini|uy|||WM
Domingo Tejera|uy|||WM
Max Merkel|de||||ATM,BVB,S04
Edoardo Reja|it||||NAP
Philippe Bergeroo|fr||Philippe Bergerôo|EM|PSG
Pál Csernai|||||BVB,FCB,SGE
José Maria Rodrigues Alves|br||Zé Maria|WM
José Daniel Valencia|ar|||WM
Marcelo Trobbiani|ar|||WM
Oscar Garré|ar|||WM
Pedro Pasculli|ar|||WM
Roger Schmidt|de||||LEV
Franz Binder|de|||DFB
Valerio Fiori|it|ACM
Aldo Maldera|it|ACM,ROM
Piero Pasinati|it|ACM|Pietro Pasinati|WM
José María Romero|es|ACM,ATM|José Mari
Willy Aubameyang||ACM,BVB
Kyle Bartley|gb-eng|ARS
Luke Ayling|gb-eng|ARS
Alan Smith|gb-eng|ARS
Semi Ajayi|gb-eng|ARS
Nico Yennaris|gb-eng|ARS|Li Ke
Delio Onnis|ar|ASM
José Pastoriza|ar|ASM|||ATM
Hugo Ibarra|ar|ASM
Enzo Millot|fr|ASM,VFB||DFB
Almamy Touré||ASM,SGE
Ernesto Chevantón|uy|ASM|Ernesto Javier Chevantón
Rubén Gracia Calmache|es|ATM|Rubén Gracia
Miguel Reina|es|ATM,BAR
Carlos Aguilera|es|ATM
Luis Carreras|es|ATM,BAR|Lluís Carreras
Abel Resino|es|ATM|||ATM
Mirko Votava|de|ATM,BVB,SVW|Miroslav Votava|DFB,EM|SVW
Salva Ballesta|es|ATM
Roberto Óscar Bonano|ar|BAR|Roberto Bonano
Martí Ventolrà|es|BAR
Jesús Garay|es|BAR
Keirrison|br|BAR
Chico|es|BAR|José Manuel Flores
Francesc Arnau|es|BAR
Giovanni Silva de Oliveira|br|BAR
Gerard Gumbau|es|BAR
Pau Víctor|es|BAR
Héctor Fort|es|BAR
Nico Van Kerckhoven|be|BMG,S04||DFB
Erik Thorstvedt||BMG,TOT
Henning Jensen||BMG,RMA||DFB
Jan Schlaudraff|de|BMG,FCB||DFB
Heiko Herrlich|de|BMG,BVB,LEV||CL,DFB|LEV
Michael Frontzeck|de|BMG,MCI,VFB|||BMG,WOB
Dedê|br|BVB
Tony Dorigo|gb-eng|CHE
Jamal Blackman|gb-eng|CHE
Norbert Eder|de|FCB||DFB
Johnny Ekström||FCB,SGE
Alexander Zickler|de|FCB||CL
Herbert Zimmermann|de|FCB||CL,DFB,EM
Sacha Boey|fr|FCB
Tom Bischof|de|FCB||DFB
Caspar Memering|de|HSV,S04||DFB,EM
Uli Stein|de|HSV,SGE||CL,DFB
Ola John|nl|HSV
Lido Vieri|it|INT||EM
Renato Olmi|it|INT,JUV||WM
Jonathan Cícero Moreira|br|INT|Jonathan Moreira
Humberto Maschio|it|INT
Fulvio Bernardini|it|INT,ROM|||ROM
Armando Picchi|it|INT||CL|JUV
Yann Karamoh|fr|INT
Valentín Carboni|ar|INT
Lucidio Sentimenti|it|JUV
Enzo Zidane|fr|JUV,RMA||CL
Giancarlo Marocchi|it|JUV||CL
Guglielmo Stendardo|it|JUV,NAP
Pol Lirola|es|JUV
Andreas Thom|de|LEV||DFB
Bastian Oczipka|de|LEV,S04,SGE
Junior Fernándes|br|LEV|Júnior Fernándes
Philipp Wollscheid|de|LEV,WOB
Jens Hegeler|de|LEV
Josemi|es|LIV||CL
David Martin|gb-eng|LIV
Sheyi Ojo|gb-eng|LIV
Trevor Sinclair|gb-eng|MCI
Rubén Sobrino|es|MCI,RMA
Sammy McIlroy||MCI,MUN
Mike Summerbee|gb-eng|MCI
Rolando Bianchi|it|MCI
Rabbi Matondo||MCI,S04
Rodrigo Possebon|br,it|MUN
John Connelly|gb-eng|MUN||WM
Joel Pereira|pt|MUN
Andrea Carnevale|it|NAP,ROM
Eraldo Pecci|it|NAP
Luca Bucci|it|NAP
Carlos Vinícius|br|NAP
Antonio Donnarumma|it|NAP
Armando Izzo|it|NAP
Simone Scuffet|it|NAP
Mauricio Pineda|ar|NAP
Luca Cigarini|it|NAP
Laurent Robert|fr|PSG
Alain Roche|fr|PSG
Ismaël Gharbi|es|PSG
Gérard Janvion|fr|PSG
Daniel Xuereb|fr|PSG
Colin Dagba|fr|PSG
Abel Braga|br|PSG
Lazar Samardžić|de|RBL
Vitaly Janelt|de|RBL
José Araquistáin|es|RMA||CL
José Rodríguez|es|RMA|José Rodríguez Martínez
Antonio Maceda|es|RMA
Adrián González|es|RMA
Juan Antonio Señor|es|RMA
Luis García Fernández|es|RMA
Pahiño|es|RMA
Víctor|es|RMA|Víctor Sánchez|CL
Alberto Bueno|es|RMA
Nicolás López|uy|ROM
Jonjoe Kenny|gb-eng|S04
Kurt Jara||S04|||HSV
Oliver Reck|de|S04,SVW||DFB,EM|S04
Matthias Herget|de|S04||DFB
Fritz Szepan|de|S04||DFB|S04
Karl-Heinz Körbel|de|SGE||DFB|SGE
Luca Waldschmidt|de|SGE
Marc Oliver Kempf|de|SGE,VFB
Can Uzun|tr|SGE
Jonathan Burkardt|de|SGE
David Abraham|ar|SGE||DFB
Jelle Van Damme|be|SVW
Håvard Flo||SVW||DFB
Josh Onomah|gb-eng|TOT
Karl Allgöwer|de|VFB
José Basualdo|ar|VFB
Junior Malanda|be|WOB||DFB
Adaílson Pereira Coelho|br|WOB
Paul Mebus|de|||WM
Ulrich Biesinger|de|||WM
Tarik Oulida|nl|||CL
Mario Pizziolo|it|||WM
Rubén Morán|uy|||WM
Emilio Recoba|uy|||WM
Zoilo Saldombide|uy|||WM
Adi Hütter|||||ASM,BMG,SGE
Dario José dos Santos|br||Dadá Maravilha|WM
Newton de Sordi|br||Nílton de Sordi/Nílton De Sordi|WM
Jonas Eduardo Américo|br||Edu|WM
Dida|br||Edvaldo Alves de Santa Rosa|WM
Juan López|uy||Juan López Fontana|WM
Rubén Pagnanini|ar|||WM
Miguel Oviedo|ar|||WM
Jonas Urbig|de|||DFB
Angelo Sormani|br|ACM,NAP,ROM||CL|NAP,ROM
Giovanni Stroppa|it|ACM||CL
Bruno Chizzo|it|ACM||WM
Francesco Moriero|it|ACM,INT,NAP,ROM
Tabaré Viudez|uy|ACM
Pietro Paolo Virdis|it|ACM,JUV||CL
Mark Hateley|gb-eng|ACM,ASM
Fabio Cudicini|it|ACM,ROM||CL
Soualiho Meïté|fr|ACM
Mario Gila|es|ACM,RMA
Omari Hutchinson|gb-eng|ACM,CHE
Pedro Botelho|br|ARS|Pedro Mamerto Silva Botelho
Joe Mercer|gb-eng|ARS|||MCI
Omar Rekik|nl|ARS
Nicolas Isimat-Mirin|fr|ASM
Albert Rust|fr|ASM||EM
Frédéric Piquionne|fr|ASM
Franck Sauzée|fr|ASM||CL
Marcel Tisserand|fr|ASM,WOB
Jean-Kévin Augustin|fr|ASM,PSG,RBL
Leivinha|br|ATM
Marcos Alonso Peña|es|ATM,BAR,RMA|Marcos Alonso||ATM
José Luis Capón|es|ATM
Paulo Assunção|br|ATM
Heriberto Herrera|es|ATM|||INT,JUV
Iván Sánchez Rico Soto|es|ATM,RMA|Riki
Luis García Plaza|es|ATM
Emiliano Velázquez|uy|ATM
Elías Mendes Trindade|br|ATM|Elias
Jorge Otero|es|ATM
Roberto López Ufarte|es|ATM
Keko|es|ATM
Alex Werner|ar|ATM|Axel Werner
Manuel Sanchís|es|BAR,RMA|Manuel Sanchís Martínez|CL
Patric|es|BAR|Patricio Gabarrón
Domènec Balmanya|es|BAR|||ATM,BAR
Steve Archibald||BAR,TOT
Geovanni|br|BAR,MCI|Geovanni Deiberson Maurício
Rubén Miño|es|BAR
José Bordalás|es|BAR
Sergi Canós|es|BAR,LIV
Álex Collado|es|BAR
Rob Friend||BMG,SGE
Albert Brülls|de|BMG||DFB
Filip Daems|be|BMG
Lukas Rupp|de|BMG,VFB
Manfred Burgsmüller|de|BVB,SVW
Mateu Morey|es|BVB||DFB
Niclas Jensen||BVB,MCI
Júlio César da Silva|br|BVB,JUV,SVW|Júlio César|CL
Matej Delač|hr|CHE
Dave Beasant|gb-eng|CHE,TOT
Geovany Quenda|pt|CHE
Marco Palestra|it|CHE
Mehmet Ekici|de|FCB,SVW
Sinan Kurt|de,tr|FCB
Niklas Dorsch|de|FCB
Bryan Zaragoza|es|FCB,ROM
Hans Bauer|de|FCB||DFB,WM
Alfréd Schaffer||FCB,HSV,SGE|||FCB,ROM
Patrick Ochs|de|FCB,SGE,WOB||DFB
Sonny Kittel|de|HSV,SGE
Dennis Diekmeier|de|HSV,SVW
Nicolai Müller|de|HSV
Gaby Mudingayi|be|INT
Luigi De Agostini|it|INT,JUV
Samuele Longo|it|INT
Sandro Puppo|it|INT,ROM|||BAR,JUV
Luis Jiménez|it|INT|Luis Antonio Jiménez
Salvatore Bagni|it|INT,NAP
Sergio Brio|it|JUV||CL
Antonello Cuccureddu|it|JUV
Giuseppe Furino|it|JUV
Fabián O’Neill|uy|JUV|Fabián O'Neill
Carlo Pinsoglio|it|JUV
Attilio Lombardo|it|JUV||CL|MCI
Davide Lanzafame|it|JUV
Tiago Djaló|pt|JUV
Zoran Mamić|hr|LEV
Steve Heighway||LIV||CL
Damien Plessis|fr|LIV
Steve Nicol||LIV||CL
Tommy Smith|gb-eng|LIV||CL
Djamel Belmadi||MCI,PSG
Ronald Waterreus|nl|MCI
Tim Flowers|gb-eng|MCI
Mohammed Abu||MCI,SGE
Mike Phelan|gb-eng|MUN|||MUN
Giuseppe Savoldi|it|NAP
Bruno Giordano|it|NAP
Luciano Castellini|it|NAP|||INT
Matuzalém|br|NAP
Hrvoje Milić|hr|NAP
Clément Chantôme|fr|PSG
William Ayache|fr|PSG
Bernard Mendy|fr|PSG
Antoine Kombouaré|fr|PSG|||PSG
Joel Camargo|br|PSG||WM
Sylvain Armand|fr|PSG
Humberto Coelho|pt|PSG
Bernard Allou|fr|PSG
Dominik Kaiser|de|RBL
Pachín|es|RMA||CL
Pedro Contreras|es|RMA
Tomás Mejías|es|RMA
Álvaro Medrán|es|RMA
Julio César Britos|uy|RMA||WM
Sergio Sánchez|es|RMA|Sergio Sánchez Ortega
Pablo Felipe Teixeira|br|RMA
Albano Bizzarri|ar|RMA
Alejandro Fernández Iglesias|es|RMA|Álex Fernández
Bruno Peres|br|ROM
Danny Latza|de|S04
Dieter Burdenski|de|S04,SVW
David Wagner||S04,SGE|||BVB,S04
Jiří Němec||S04||DFB
Norbert Nigbur|de|S04||DFB,WM
Habib Bellaïd|fr|SGE
Oka Nikolov|de|SGE
Felix Wiedwald|de|SGE,SVW
Lajos Détári||SGE||DFB
Stefan Bell|de|SGE
Aleksandar Ignjovski|de|SGE,SVW
Ivica Horvat||SGE|||S04,SGE
Fahrudin Jusufi||SGE|||S04
Uwe Reinders|de|SVW
Günter Hermann|de|SVW||DFB,WM
Steve Hodge|gb-eng|TOT
Ian Michael Walker|gb-eng|TOT|Ian Walker
Japhet Tanganga|gb-eng|TOT
Paul-Georges Ntep|fr|WOB
Paul Steiner|de|||DFB,WM
Derlei|br|||CL
Rinus Israël|nl|||CL
João Domingos Pinto|pt|||CL
Mario Perazzolo|it|||WM
Klaus Toppmöller|de||||HSV,LEV,SGE
Juan Ramón López Caro|es||||RMA
Juan Carlos Calvo|uy|||WM
Carlos Riolfo|uy|||WM
Ángel Melogno|uy|||WM
Juan Carlos González|uy|||WM
Thierry Tusseau|fr|||EM
Marco Antônio Feliciano|br||Marco Antônio|WM
Roberto Miranda|br|||WM
Carlos Tapia|ar|||WM
Héctor Zelada|ar|||WM
Sergio Omar Almirón|ar|||WM
Artur Jorge|pt|||CL|PSG
Bruno Saltor|es||||CHE
Marco Engelhardt|de|||DFB
Stephan Engels|de|||DFB
Diego Fuser|it|ACM,ROM
Cyril Domoraud||ACM,ASM,INT
Bruno Mora|it|ACM,JUV||CL
Romano Fogli|it|ACM||CL
Giuseppe Zappella|it|ACM
Ottavio Bianchi|it|ACM,NAP|||INT,NAP,ROM
Gianluigi Lentini|it|ACM||CL
Giuseppe Galderisi|it|ACM,JUV
Luciano Spinosi|it|ACM,JUV,ROM|||ROM
Gino Pivatelli|it|ACM,NAP||CL
Léo Duarte|br|ACM
Don Howe|gb-eng|ARS|||ARS
Pascal Cygan|fr|ARS
Jay Simpson|gb-eng|ARS
Mark Randall|gb-eng|ARS
Kevin Campbell|gb-eng|ARS
Wellington Alves da Silva|br|ARS|Wellington Silva
Stephy Mavididi|gb-eng|ARS,JUV
Juan Simón|ar|ASM
José Touré|fr|ASM
Mounir Obbadi||ASM,PSG
Éric Di Meco|fr|ASM||CL
Jean Petit|fr|ASM|||ASM
Caio Henrique|br|ASM,ATM
Ramón de la Fuente|es|ATM|Ramón de la Fuente Leal||ATM
Miquel Soler|es|ATM,BAR,RMA
Delfí Geli|es|ATM,BAR
Luís Pereira|br|ATM
Borja González|es|ATM|Borja Bastón
Javier Pinola|ar|ATM||DFB
Donato Gama da Silva|br|ATM|Donato Gama da Silveira
Fernando Moner|ar|ATM
Patrik Ćavar|hr|BAR
Rubén Rochina|es|BAR
Pablo Maqueda|es|BAR
Pedro María Artola|es|BAR
Alberto Entrerríos|es|BAR
Víctor Vázquez|es|BAR|Víctor Vázquez Solsona
Albert Tomas|es|BAR|Albert Tomàs
José Vicente Sánchez|es|BAR
Damià Abella Pérez|es|BAR|Damià Abella
Álex Moreno|es|BAR|Alexandre Moreno Lopera
Dro Fernández|es|BAR,PSG||CL
Igor de Camargo|be|BMG
Wilfried Hannes|de|BMG,S04
Tony Jantschke|de|BMG
Andrzej Juskowiak|pl|BMG,WOB
Wolfram Wuttke|de|BMG,HSV,S04
Koray Günter|de|BVB
Atakan Karazor|de|BVB,VFB||DFB
Ansgar Knauff|de|BVB,SGE
Harald Konopka|de|BVB||DFB
Markus Feulner|de|BVB,FCB||DFB
Nathan Allan de Souza|br|CHE|Nathan
Alcides Araújo Alves|br|CHE,S04
Jake Clarke-Salter|gb-eng|CHE
Aarón Anselmino|ar|CHE|Aaron Anselmino
Markus Weinzierl|de|FCB|||S04,VFB
Gerhard Tremmel|de|FCB,SVW
Max Grün|de|FCB,WOB||DFB
Franz Roth|de|FCB||CL,DFB
Valérien Ismaël|fr|FCB,SVW||DFB|WOB
Lars Lukas Mai|de|FCB||DFB
Walter Junghans|de|FCB,LEV,S04||DFB,EM
Conny Torstensson||FCB||CL
Holger Hieronymus|de|HSV||CL|HSV
Alex Silva|br|HSV
Rudi Kargus|de|HSV||DFB
Marco Richter|de|HSV
Marco Ballotta|it|INT
Aldo Donati|it|INT,ROM||WM
Ludo Coeck|be|INT
Zé Elias|br|INT,LEV
José Marcelo Ferreira|br|INT|Zé Maria
Paolo Orlandoni|it|INT
Annibale Frossi|it|INT|||INT,NAP
Mariano González|ar|INT
Tommaso Berni|it|INT
Federico Bonazzoli|it|INT
Michele Di Gregorio|it|INT,JUV
Massimo Carrera|it|JUV,NAP||CL|JUV
Lionello Manfredonia|it|JUV,ROM
Antonio Chimenti|it|JUV,ROM
Anastasios Donis||JUV,VFB|Tasos Donis
Kaio Jorge|br|JUV
Dominik Kohr|de|LEV,SGE
Ezequiel Fernández|ar|LEV|Ezequiel Fernández
Ben Davies|gb-eng|LIV
Ronny Rosenthal||LIV,TOT
Stan Collymore|gb-eng|LIV
Mark Wright|gb-eng|LIV
Titi Camara|fr|LIV
Jerome Sinclair|gb-eng|LIV
Giovanni Leoni|it|LIV
Maurizio Gaudino|de|MCI,SGE,VFB
Michael Ball|gb-eng|MCI
Philippe Sandler|nl|MCI
Taylor Harwood-Bellis|gb-eng|MCI
David Jones|gb-eng|MUN
Marnick Vermijl|be|MUN
Lee Martin|gb-eng|MUN
Antonio Doblas|es|NAP|Toni Doblas
Michael Folorunsho|it|NAP
Jesús Dátolo|ar|NAP
Bertrand Crasson|be|NAP
Fernando Cruz|pt|PSG||CL
Patrice Loko|fr|PSG
Michel Bibard|fr|PSG
Hervin Ongenda|fr|PSG
Rodrigo Batata|br|PSG
Adil Aouchiche|fr|PSG
Dominique Baratelli|fr|PSG
Bernardo Fernandes da Silva Junior|br|RBL
Mariano García Remón|es|RMA|||RMA
Luis Hernández Rodríguez|es|RMA
Mikel Lasa|es|RMA
David Aganzo|es|RMA
Gonzalo Bergessio|ar|RMA
Gaetano D’Agostino|it|ROM|Gaetano D'Agostino
Júlio Sérgio Bertagnoli|br|ROM
Cristian Volpato|it|ROM
Marco Höger|de|S04
Donis Avdijaj|de|S04
Danilo Avelar|br|S04||DFB
Willi Koslowski|de|S04|||S04
Mark Uth|de|S04
Marco Russ|de|SGE,WOB||DFB
Marc Stendera|de|SGE||DFB
Philipp Bargfrede|de|SVW
Santiago García|ar|SVW
Anthony Gardner|gb-eng|TOT
Ben Alnwick|gb-eng|TOT
Reece Oxford|gb-eng|TOT
Alex Pritchard|gb-eng|TOT
Marcelinho|br|WOB|Marcelinho Paraíba
Alexander Esswein|de|WOB
Ferhan Hasani|de|WOB
Steve Marlet|fr|WOB
Llorenç Serra Ferrer|es||Lorenzo Serra Ferrer||BAR
Giorgio Ferrini|it|||EM
Sjaak Swart|nl|||CL
Conduelo Píriz|uy|||WM
Jair Marinho de Oliveira|br||Jair Marinho|WM
Oreco|br|||WM
Davide Di Gennaro|it|ACM
Mario Magnozzi|it|ACM|||ACM
Paolo Barison|it|ACM,NAP,ROM|||ACM
Massimo Maccarone|it|ACM
Michelangelo Albertazzi|it|ACM
Agostino Di Bartolomei|it|ACM,ROM
Mathías Cardaccio|uy|ACM
Filippo Galli|it|ACM||CL
Tommaso Pobega|it|ACM
Clive Allen|gb-eng|ARS,CHE,MCI,TOT|||TOT
George Armstrong|gb-eng|ARS
Gavin Hoyte|gb-eng|ARS
Kerrea Gilbert|gb-eng|ARS
Marquinhos|br|ARS
Laurent Bonnart|fr|ASM
Corentin Jean|fr|ASM
Guido Carrillo|ar|ASM
Christian Dalger|fr|ASM
Sylvain N'Diaye|fr|ASM
Mickaël Madar|fr|ASM,PSG
Lucas Bernardi|ar|ASM
David di Tommaso|fr|ASM|David Di Tommaso
Miguel de las Cuevas|es|ATM
Tomás Reñones|es|ATM,BAR|Tomás Reñones Crego
Leandro Cabrera|uy|ATM
Martín Marculeta|es|ATM|||ATM
Juan Carlos Lorenzo|ar|ATM|||ATM,ROM
Juan Velasco Damas|es|ATM
José Manuel Jiménez Ortiz|es|ATM
Ramón Heredia|ar|ATM,PSG
Juan Valera Espín|es|ATM
Sílvio Manuel Azevedo Ferreira Sá Pereira|pt|ATM|Sílvio Manuel Pereira
Thiago Pitarch|es|ATM,RMA
Ramón Calderé|es|BAR
Rodri|es|BAR|Sergio Rodríguez García
Francisco Rufete|es|BAR
Carles Planas|es|BAR
Sebastián Riep|ar|BAR|Rodrigo Riep
Oriol Riera|es|BAR
Rubén Garabaya|es|BAR
Francisco Bru|es|BAR|||RMA
Adrián Ortolá|es|BAR
Antonio Olmo|es|BAR
Francisco Montañés|es|BAR
Klaus-Dieter Sieloff|de|BMG,VFB||DFB
Norbert Meier|de|BMG,SVW|||BMG
Bernd Krauss|de|BMG,BVB|||BMG,BVB
Peniel Mlapa|de|BMG
Janis Blaswich|de|BMG||DFB
Erwin Kremers|de|BMG,S04||DFB,EM
Diego Klimowicz|ar|BVB,WOB
Rudi Assauer|de|BVB,SVW|||S04,SVW
Ewerthon|br|BVB,VFB
Michael Zorc|de|BVB||CL,DFB
Pascal Stenzel|de|BVB,VFB||DFB
Manfred Binz|de|BVB,SGE||DFB
Hendrik Bonmann|de|BVB||DFB
Stefan Klos|de|BVB||CL
Paul Parker|gb-eng|CHE,MUN
Mustafa İzzet|gb-eng,tr|CHE|Muzzy Izzet
Faustino Anjorin|gb-eng|CHE|Tino Anjorin
Ásgeir Sigurvinsson||FCB,VFB||DFB
Vadis Odjidja-Ofoe|be|HSV
Jan Furtok|pl|HSV,SGE
Javier Farinós|es|INT
Lisandro Ezequiel López|ar|INT
Luca Caldirola|it|INT,SVW
Francesco Bardi|it|INT
Roberto Tricella|it|INT,JUV
Dalbert Henrique|br|INT|Dalbert
Andrea Pinamonti|it|INT
Michele Pazienza|it|JUV,NAP
Manuele Blasi|it|JUV,NAP,ROM
Federico Mattiello|it|JUV
Fabio Miretti|it|JUV
Andrzej Buncol|pl|LEV|||LEV
Radosław Kałużny|pl|LEV
Paulo Rink|de|LEV
Steve McMahon|gb-eng|LIV,MCI
Jack Hobbs|gb-eng|LIV
João Carlos Teixeira|pt|LIV
Cameron Brannagan|gb-eng|LIV
Allan|br|LIV
Jack Harrison|gb-eng|MCI
Florian Lejeune|fr|MCI
Lee Sharpe|gb-eng|MUN
Teden Mengi|gb-eng|MUN
Claudio Sala|it|NAP
Antonio Floro Flores|it|NAP
Lorenzo Lucca|it|NAP|Lorenzo Giacomo Lucca
Nicolao Dumitru|it|NAP
Claudio Husaín|ar|NAP
Carlos Bueno|uy|PSG
Stanley N’Soki|fr|PSG|Stanley Nsoki
Brajan Gruda|de|RBL
Marcelo Saracchi|uy|RBL
Vicente Miera|es|RMA|||ATM
Juan Alonso|es|RMA||CL
Poli Rincón|es|RMA|Hipólito Rincón
Miguel Tendillo|es|RMA
José María Zárraga|es|RMA||CL
Álvaro Mejía|es|RMA|Álvaro Mejía Pérez
Juan Carlos Pérez López|es|RMA
Antonio Betancort|es|RMA||CL
Laureano Sanabria Ruiz|es|RMA
Iván Fresneda|es|RMA
Álvaro Rodríguez|uy|RMA
Jacobo Ramón|es|RMA
Chema|es|RMA,VFB|Chema Andrés
Artur Moraes|br|ROM
Aleandro Rosi|it|ROM
Mauro Esposito|it|ROM
Gianni Guigou|uy|ROM
Marcos Assunção|br|ROM
Cristiano Lupatelli|it|ROM
Paolo Conti|it|ROM
Mauro Goicoechea|uy|ROM
Wesley|br|ROM|Wesley França
Bent Christensen Arensøe||S04||EM
Dragan Holcer||S04,VFB
Christian Clemens|de|S04
Christoph Moritz|de|S04
Srđan Lakić|hr|SGE,WOB
Aymen Barkok||SGE||DFB
Željko Čajkovski||SVW|||FCB
Victor Skripnik||SVW|Viktor Skrypnyk/Viktor Skripnik|DFB|SVW
Ryan Fredericks|gb-eng|TOT
John Bostock|gb-eng|TOT
Alejo Véliz|ar|TOT
Timo Baumgartl|de|VFB
Günter Sawitzki|de|VFB||DFB
Raphael Schäfer|de|VFB||DFB
Heinz Kubsch|de|||WM
Karl-Heinz Metzner|de|||WM
António Simões|pt|||CL
Arsenio Iglesias|es||||RMA
Ernesto Vidal|uy|||WM
Juan Burgueño|uy|||WM
Luis Rijo|uy|||WM
Carlos Romero|uy|||WM
Eberhard Vogel|de||||BMG
Ron Springett|gb-eng|||WM
Francesco Guidolin|it||||ASM
Luis María Echeberría|es|||EM
Altair|br|||WM
José Guilherme Baldocchi|br|||WM
Malik Fathi|de||||VFB
Giuseppe Pancaro|it|ACM
Giuseppe Sabadini|it|ACM
Gianmarco Zigoni|it|ACM
Paul Dickov||ARS,MCI
David Rocastle|gb-eng|ARS,CHE,MCI
Craig Eastmond|gb-eng|ARS
Thomas Eisfeld|de|ARS
Francis Jeffers|gb-eng|ARS
Josh Dasilva|gb-eng|ARS
Brian McDermott|gb-eng|ARS
Andrea Raggi|it|ASM
Alain Couriol|fr|ASM,PSG
Kevin N'Doram|fr|ASM
Willem Geubbels|fr|ASM
Rui Barros|pt|ASM,JUV
Irvin Cardona|fr|ASM
Gabriel Boschilia|br|ASM
Peter Luccin|fr|ATM,PSG
Rubén Ayala|ar|ATM
Esteban Suárez|es|ATM|Esteban Andrés Suárez
Juan Manuel López|es|ATM
Pedro Uralde|es|ATM
Jesús Glaría|es|ATM
Jean-François Larios|fr|ATM
Iván Cuéllar|es|ATM
Rafael Lesmes|es|ATM,RMA||CL
Gonzalo de los Santos|uy|ATM
Sebastián Losada|es|ATM,RMA
Antonio Jiménez Sistachs|es|ATM,BAR|Toni Jiménez
Manolo|es|ATM
Roberto Solozábal|es|ATM
Javi Montero|es|ATM
Domingo Cisma|es|ATM
Jordi Roura|es|BAR|Jordi Roura Solà
Joaquim Rifé|es|BAR|||BAR
Josep Gonzalvo|es|BAR|José Gonzalvo||BAR
Frédéric Déhu|fr|BAR,PSG
Luciano Becchio|ar|BAR
Carles Busquets|es|BAR
Juan Carlos Unzué|es|BAR
Marc Valiente|es|BAR
David Lombán|es|BAR
Raúl Baena|es|BAR
Marinho Peres|br|BAR
Aloísio Pires Alves|br|BAR
José Manuel Arnáiz Díaz|es|BAR|José Arnaiz
Jorge Cuenca|es|BAR
Marc Navarro|es|BAR
Ferran Jutglà|es|BAR
Bamba Anderson|br|BMG,LEV,SGE|Anderson Bamba
Bernd Thijs|be|BMG
Roel Brouwers|nl|BMG
Uli Borowka|de|BMG,SVW||DFB
Elias Kachunga|de|BMG
Nando Rafael|de|BMG
Tobias Sippel|de|BMG
Ioan Lupescu||BMG,LEV||DFB
Alfred Nijhuis|nl|BVB
Rolf Rüssmann|de|BVB,S04||DFB
Leonardo Rodríguez|ar|BVB
Jürgen Damm|de|BVB
Michael Schulz|de|BVB,SVW
Wolfgang Paul|de|BVB||DFB
Damien Le Tallec|fr|BVB
Wallace Oliveira dos Santos|br|CHE,INT
Erland Johnsen||CHE,FCB
Dário Essugo|pt|CHE
Robin Benzing|de|FCB
Roland Wohlfarth|de|FCB||DFB
Markus Steinhöfer|de|FCB,SGE
Christian Früchtl|de|FCB||CL,DFB
Bernd Dreher|de|FCB,LEV
Ruggiero Rizzitelli|it|FCB,ROM||DFB
Werner Krämer|de|HSV
Rudolf Noack|de|HSV||DFB
Andreas Reinke|de|HSV,SVW||DFB
Josha Vagnoman|de|HSV||DFB
Ludovit Reis|nl|HSV
Aurelio Milani|it|INT||CL
Bruno Cirillo|it|INT
Sergio Gori|it|INT,JUV
Lucien Agoumé|fr|INT
Andrea Masiello|it|JUV
Stefano Sorrentino|it|JUV
Michelangelo Rampulla|it|JUV||CL
Nicola Amoruso|it|JUV,NAP
Samuel Iling-Junior|gb-eng|JUV
Thanos Petsos||LEV,SVW
Hanno Balitsch|de|LEV
Danny da Costa|de|LEV||DFB
Dario Krešić|hr|LEV,VFB
André Ramalho|br|LEV
Manfred Manglitz|de|LEV
Leart Paçarada|de|LEV|Leart Paqarada
Antonio Núñez|es|LIV,RMA
Jimmy Case|gb-eng|LIV||CL
Michael Robinson||LIV,MCI||CL
Bruno Cheyrou|fr|LIV
Ovie Ejaria|gb-eng|LIV
Craig Johnston|gb-eng|LIV||CL
Tony Book|gb-eng|MCI|||MCI
Mark Robins|gb-eng|MCI,MUN
Dalian Atkinson|gb-eng|MCI
Carlo Nash|gb-eng|MCI
Joe Corrigan|gb-eng|MCI
Stan Bowles|gb-eng|MCI
Garry Birtles|gb-eng|MUN||CL
Raimond van der Gouw|nl|MUN||CL
Reece James|gb-eng|MUN
David Bellion|fr|MUN
Natan Bernardo de Souza|br|NAP
Mirko Valdifiori|it|NAP
Reynald Pedros|fr|NAP
Igor Protti|it|NAP
Gabriel Moscardo|br|PSG
Didier Digard|fr|PSG
Dominique Bathenay|fr|PSG
Vincent Guérin|fr|PSG
Adaílton Martins Bolzan|br|PSG
Enrique Mateos|es|RMA||CL
Pedro de Felipe|es|RMA||CL
Marañón|es|RMA
Bryan Rabello|pl|RMA
Gonzalo García García|uy|RMA
Francisco Villarroya|es|RMA
Jorge Franco Alviz|es|RMA|Jorge Franco
Javier Paredes|es|RMA
Jonathan Silva|ar|ROM|Jonathan Silváa
Marco Antônio de Mattos Filho|br|ROM
Carlo Mazzone|it|ROM|||NAP,ROM
Mert Çetin|tr|ROM
Mohamed Amsif|de|S04
Marvin Friedrich|de|S04
Lars Unnerstall|de|S04
Timon Wellenreuther|de|S04
Gustavo Varela|uy|S04
Zlatan Bajramović|de|S04,SGE|||HSV
Youri Mulder|nl|S04
Tomasz Hajto|pl|S04||DFB
Ahmed Kutucu|tr|S04
Júnior Caiçara|br|S04
Tobias Weis|de|SGE,VFB
Jens Keller|de|SGE,VFB,WOB|||S04,VFB
Ragnar Ache|de|SGE
Stefan Aigner|de|SGE
Slobodan Komljenović|de|SGE
Rudi Bommer|de|SGE||DFB|SGE
Alexander Madlung|de|SGE,WOB
Assani Lukimya|de|SVW|Assani Lukimya-Mulongoti
Alejandro Gálvez|es|SVW|Álex Gálvez
Johannes Eggestein|de|SVW
Carlos Alberto Gomes de Jesus|br|SVW|Carlos Alberto|CL
Nico Claesen|be|TOT,VFB
Vic Buckingham|gb-eng|TOT|||BAR
Federico Barba|it|VFB
Franz Wohlfahrt||VFB||DFB
Daniel Baier|de|WOB
Valdet Rama|de|WOB
Ohis Felix Uduokhai|de|WOB|Felix Uduokhai
Réver Humberto Alves Araújo|br|WOB
Peter Van der Heyden|be|WOB
Józef Młynarczyk|pl|||CL
Peter van Vossen|nl|||CL
Gerrie Mühren|nl|||CL
Coen Moulijn|nl|||CL
Michael Bella|de|||EM
Rudi Gutendorf|de||||HSV,S04,VFB
Rodolfo Pini|uy|||WM
Terry Paine|gb-eng|||WM
Jean-François Domergue|fr|||EM
Friedhelm Funkel|de|||DFB|SGE
José de Anchieta Fontana|br|||WM
Ado|br|||WM
Zequinha|br|||WM
Tayfun Korkut|de||||LEV,VFB
Adrie Koster|nl||||VFB
Željko Buvač|||||BVB,LIV
Leon Benko|hr|||DFB
Gerhard Strack|de||Gerd Strack|DFB
Heinz Strehl|de|||DFB
Ettore Puricelli|it,uy|ACM|||ACM
Mario David|it|ACM,ROM||CL
Massimo Donati|it|ACM
Javi Moreno|es|ACM,ATM,BAR
Nestor Combin|fr|ACM,JUV
Massimo Taibi|it|ACM,MUN
Alberto Bigon|it|ACM,NAP|||NAP
Stefano Eranio|it|ACM||CL
Bruno N’Gotty|fr|ACM,PSG|Bruno Ngotty
Roberto Colombo|it|ACM,NAP
Alessandro Plizzari|it|ACM
Luther Blissett|gb-eng|ACM
Lorenzo Colombo|it|ACM
Gilles Grimandi|fr|ARS,ASM
Peter Storey|gb-eng|ARS
Gilles Sunu|fr|ARS
Amaury Bischoff|fr,pt|ARS,SVW
Eddie McGoldrick||ARS,MCI
Jamie O’Hara|gb-eng|ARS,TOT|Jamie O'Hara
Malcolm Macdonald|gb-eng|ARS
Terry Neill||ARS|||ARS,TOT
Gérard Soler|fr|ASM
Nicolas Maurice-Belay|fr|ASM
Sergio Bernardo Almirón|ar|ASM,JUV
Franck Jurietti|fr|ASM
Rúben Vinagre|pt|ASM
Kévin Malcuit|fr|ASM,NAP
Ronael Pierre-Gabriel|fr|ASM
Wallace Fortuna dos Santos|br|ASM
Rolland Courbis|fr|ASM
Jordan Teze|nl|ASM
Giulian Biancone|fr|ASM
Kizito Musampa|nl|ATM,MCI|Kiki Musampa|CL
Jorge Pulido|es|ATM,RMA
Fabiano Eller|br|ATM
Nicolás Schiappacasse|uy|ATM
Jack Greenwell|gb-eng|BAR|||BAR
Erhard Wunderlich|de|BAR
Daniel García Lara|es|BAR,RMA
Urko Pardo|be|BAR|Urko Rafael Pardo
Franck Songo’o|fr|BAR|Franck Songo'o
Eladio Silvestre|es|BAR
Antonio Pinilla|es|BAR
Nando|es|BAR,RMA|Fernando Muñoz|CL
Salvador García|es|BAR
Josep Seguer|es|BAR|||BAR
Demetrio Lozano|es|BAR
Esteban Vigo|es|BAR|||BAR
Nahuel|ar|BAR|Matías Nahuel
Jonathan Rodríguez Menéndez|es|BAR
Bradley Carnell||BMG,VFB
Hubert Fournier|fr|BMG
Jan-Ingwer Callsen-Bracker|de|BMG,LEV
Julian Korb|de|BMG
Logan Bailly|be|BMG
Peter Dietrich|de|BMG,SVW
Niklas Beste|de|BVB,SVW|Jan-Niklas Beste
Aki Schmidt|de|BVB|Alfred Schmidt|DFB
Marian Sarr|de|BVB
Yasin Öztekin|de|BVB
Neil Sullivan||CHE,TOT
Sergio Tejera|es|CHE
Mal Donaghy||CHE,MUN
Kerry Dixon|gb-eng|CHE
Bjarne Goldbæk||CHE,S04
Gordon Durie||CHE,TOT
Pep Chavarría|es|CHE
Pablo Thiam|de|FCB,VFB,WOB
Björn Andersson||FCB||CL
Allan Nielsen||FCB,TOT
Werner Olk|de|FCB||DFB
Rainer Zobel|de|FCB||CL,DFB
Ludwig Goldbrunner|de|FCB|||FCB
Ron-Thorben Hoffmann|de|FCB||CL
Sebastian Langkamp|de|HSV
Peter Nogly|de|HSV||DFB
Tunay Torun|tr|HSV,VFB
Gideon Jung|de|HSV
Jürgen Kurbjuhn|de|HSV||DFB
Maximilian Beister|de|HSV
Nicola Ventola|it|INT
Aldo Campatelli|it|INT|||INT
Gonzalo Sorondo|br|INT
Gianluca Caprari|it|INT,ROM
Vratislav Greško||INT,LEV
Lorenzo Crisetig|it|INT
Rubén Botta|ar|INT
Mame Baba Thiam||INT,JUV|Mame Thiam
Zinho Vanheusden|be|INT
Sergio Pellissier|it|JUV
Giuseppe Sculli|it|JUV
Eugenio Corini|it|JUV,NAP
Daniele Gastaldello|it|JUV
Dimas Teixeira|pt|JUV
Alberto Cerri|it|JUV
Fabian Giefer|de|LEV,S04
Lee Peltier|gb-eng|LIV
David Fairclough|gb-eng|LIV||CL
Jordan Rossiter|gb-eng|LIV
Gary Ablett|gb-eng|LIV
Rhys Williams|gb-eng|LIV
Trey Nyoni|gb-eng|LIV
Bradley Wright-Phillips|gb-eng|MCI
Joe Royle|gb-eng|MCI|||MCI
Joel Fry|gb-eng|MCI
Kachaber Zchadadse||MCI,SGE|Kakhaber Tskhadadze
Richard Eckersley|gb-eng|MUN
Shay Brennan||MUN||CL
John Aston|gb-eng|MUN|John Aston, Jr./John Aston junior|CL
Josh Harrop|gb-eng|MUN
Willy Kambwala|fr|MUN
Nicolás Navarro|ar|NAP
Luís Vidigal|pt|NAP|José Luís Vidigal
Emílson Sánchez Cribari|br|NAP|Emílson Cribari
Younousse Sankharé|fr|PSG
Alexandre Letellier|fr|PSG
Antoine Bernede|fr|PSG|Antoine Bernède
Benno Schmitz|de|RBL
Juan Cruz Sol|es|RMA
David Cobeño|es|RMA
Enrique Wolff|ar|RMA
Agustín Rodríguez Santiago|es|RMA
Rogelio Domínguez|ar|RMA||CL
Roberto Muzzi|it|ROM
Paolo Castellini|it|ROM
Daniele Verde|it|ROM
Francesco Tavano|it|ROM
Nicolás Federico Spolli|ar|ROM
Mirko Slomka|de|S04|||HSV,S04
Tim Hoogland|de|S04,VFB
Markus Schubert|de|S04
Radoslav Látal||S04||DFB
Sven Vermant|be|S04||DFB
Heinz Hornig|de|S04||DFB
Pablo Insua|es|S04
Jan Rosenthal|de|SGE
Bernd Nickel|de|SGE||DFB
Paweł Kryszałowicz|pl|SGE
Ivica Mornar|hr|SGE
Marco Rossi|it|SGE
Matthias Lehmann|de|SGE,VFB
Cédric Makiadi|de|SVW,WOB|||SVW
Mateo Pavlović|hr|SVW
Onel Hernández|de|SVW,WOB
Fin Bartels|de|SVW
Florian Kohfeldt|de|SVW|||SVW,WOB
Sean Davis|gb-eng|TOT
Simon Dawkins|gb-eng|TOT
Terry Fenwick|gb-eng|TOT
Wilson Odobert|fr|TOT
Helmut Roleder|de|VFB
Fritz Walter|de|VFB
Sebastian Polter|de|WOB
Kevin Hofland|nl|WOB
Martin Wagner|de|WOB||DFB
Hilal El-Helwe|de|WOB
Kevin Behrens|de|WOB
Sjaak Troost|nl|||EM
Richard Kohn|||||BAR,FCB
Alfred Schreuder|nl||||BAR
Alexander Zorniger|de||||RBL,VFB
José Augusto|pt|||CL
Dick van Dijk|nl|||CL
Antonio Blanco|es|||CL
Mario Martín|es|||CL
Gary Shaw|gb-eng|||CL
Bertie Mee|gb-eng||||ARS
Dave Sexton|gb-eng||||CHE,MUN
Andries Jonker|nl||||FCB,WOB
Washington Ortuño|uy|||WM
Otto Glória|br||||ATM
Gregorio Manzano|es||||ATM
Jos Luhukay|nl||||BMG,VFB
Gerd Zewe|de|||DFB|BMG
Elek Schwartz|||||ASM,SGE
Moacir Claudino Pinto|br|||WM
Jurandir de Freitas|br||Jurandir|WM
Mengálvio Pedro Figueiró|br||Mengálvio|WM
Joel Antônio Martins|br|||WM
Fritz Herkenrath|de|||DFB
Ruben Buriani|it|ACM,NAP,ROM
Júlio César Santos Correa|br|ACM,RMA
Massimo Gobbi|it|ACM
Angelo Colombo|it|ACM||CL
Pasquale Foggia|it|ACM
Saul Malatrasi|it|ACM,INT,ROM||CL
Leandro Grimi|ar|ACM
Maurizio Ganz|it|ACM,INT
Luke Freeman|gb-eng|ARS
John Hollins|gb-eng|ARS,CHE|||CHE
Graham Rix|gb-eng|ARS,CHE|||CHE
Matthew Connolly|gb-eng|ARS
Jimmy Rimmer|gb-eng|ARS,MUN||CL
Jay Emmanuel-Thomas|gb-eng|ARS
Brooklyn Beckham|gb-eng|ARS
João Virgínia|pt|ARS
Valentin Eysseric|fr|ASM
Jean-Claude Piumi|fr|ASM
Adriano Pereira da Silva|br|ASM
Ali Benarbia|fr|ASM,MCI,PSG
Aníbal Tarabini|ar|ASM
Philippe Léonard|be|ASM
Olivier Sorlin|fr|ASM
Eduardo Costa|br|ASM
Dennis Appiah|fr|ASM
Borja López|es|ASM
Antonio López Habas|es|ATM|||ATM
Roman Kosecki|pl|ATM
Jorge da Silva|uy|ATM|Jorge Orosmán da Silva
Adrián Escudero|es|ATM|||ATM
Marcelino Pérez|es|ATM
José Ufarte|es|ATM|||ATM
Francisco Molinero Calderón|es|ATM|Francisco Molinero
Rubén Cano|es|ATM
Ismael Falcón|es|ATM
André Campos Moreira|pt|ATM
Pablo Alfaro|es|ATM,BAR|Pablo Alfaro Armengot
Rafael Guijosa|es|BAR
Ludovic Sylvestre|fr|BAR
Enrique Fernández|uy|BAR|Enrique Fernández Viola||BAR,RMA
Joan Román|es|BAR,MCI|Goku Román
Roger García Junyent|es|BAR
Sergio Araujo|ar|BAR
Luis López Rekarte|es|BAR
Xavi Torres|es|BAR
Rodri|es|BAR
Ilie Sánchez|es|BAR
José Manuel Casado|es|BAR|José Manuel Casado Bizcocho
Richard Dutruel|fr|BAR,PSG
Jordi Ferrón|es|BAR
Rodrí|es|BAR|Francisco Rodríguez García||BAR
Wálter Machado da Silva|br|BAR|Silva Batuta
Abraham González Casanova|es|BAR
Víctor Rodríguez Romero|es|BAR
Juan Cámara|es|BAR|Juan del Carmen Cámara
Marc Cardona|es|BAR
Oriol Busquets|es|BAR,JUV
Tolga Ciğerci|de|BMG,WOB
Ewald Lienen|de|BMG|||BMG
Daniel Ginczek|de|BVB,VFB
Uwe Hünemeier|de|BVB
Timo Konietzka|de|BVB|Friedhelm Konietzka|DFB|BVB
Jeremy Dudziak||BVB,HSV
Julian Koch|de|BVB
Wolfgang Feiersinger||BVB||CL
Bobby Tambling|gb-eng|CHE
Jacopo Sala|it|CHE,HSV
Nuno Morais|pt|CHE
Stipe Perica|hr|CHE
Hans Dorfner|de|FCB
Klaus Wunder|de|FCB,SVW||CL
Steffen Hofmann|de|FCB
Stephan Beckenbauer|de|FCB|||FCB
Hans Nowak|de|FCB,S04||DFB
Bernd Dürnberger|de|FCB||CL,DFB
Lukas Raeder|de|FCB||CL,DFB
Willi Giesemann|de|FCB,HSV,WOB|Willy Giesemann|DFB
Sven Schipplock|de|HSV,VFB
Georg Volkert|de|HSV,VFB||DFB
Ivan Buljan|hr|HSV
Matthias Ostrzolek|de|HSV
Gerard Plessers|be|HSV|Gérard Plessers|DFB
Julian Pollersbeck|de|HSV
Macauley Chrisantus|es|HSV
Raphael Wolf|de|HSV,SVW
Pelé|pt|INT
César Aparecido Rodrigues|br|INT
Virgilio Fossati|it|INT|||INT
Daniele Adani|it|INT
Francesco Bolzoni|it|INT
Andrea Mandorlini|it|INT
Luigi Sartor|it|INT,JUV,ROM
Giulio Donati|de|INT,LEV
Davide Faraoni|it|INT|Marco Davide Faraoni
Spartaco Landini|it|INT,NAP||CL
Cristian Pasquato|it|JUV
Vincenzo Fiorillo|it|JUV
Andrea Gasbarroni|it|JUV
Andrea Fortunato|it|JUV
Salvatore Aronica|it|JUV,NAP
Luca Fusi|it|JUV,NAP
Antonio Vojak|it|JUV,NAP|||NAP
Gianpietro Marchetti|it|JUV
Jorge Andrés Martínez|uy|JUV
Renato Cesarini|ar|JUV|||JUV
Luigi Simoni|it|JUV,NAP|||INT,NAP
Léo Bonatini|br|JUV
Landry Bonnefoi|fr|JUV
Adam Matysek|pl|LEV
Daniel Bierofka|de|LEV,VFB
Josip Tadić|hr|LEV
Paul Freier|de|LEV
Ralf Falkenmayer|de|LEV,SGE
Marcel Risse|de|LEV
David Johnson|gb-eng|LIV,MCI||CL
Torben Piechnik||LIV||EM
Chris Mavinga|fr|LIV,PSG
Nathan Eccleston|gb-eng|LIV
Rafael Camacho|pt|LIV||CL
Bobby Clark|gb-eng|LIV
Adam Clayton|gb-eng|MCI
Mike Doyle|gb-eng|MCI
Neil Young|gb-eng|MCI
Michael Brown|gb-eng|MCI,TOT
Shaun Goater||MCI,MUN
José Ángel Pozo|es|MCI,RMA
Antoine Sibierski|fr|MCI
Josh Wilson-Esbrand|gb-eng|MCI
Tommy Doyle|gb-eng|MCI
J. Ernest Mangnall|gb-eng|MUN|Ernest Mangnall||MCI,MUN
Pat Crerand||MUN|Paddy Crerand|CL
David May|gb-eng|MUN
Diego Sinagra|it|NAP
Gianluca Gaetano|it|NAP
Luigi Sepe|it|NAP
Zinédine Machach|fr|NAP
Alberto Grassi|it|NAP
Laurent Fournier|fr|PSG|||PSG
Jérémy Clément|fr|PSG
Pierre-Alain Frau|fr|PSG
Arthur Zagre|fr|PSG|Arthur Zagré
Florian Maurice|fr|PSG
Timothée Dembélé|fr|PSG|Timothée Pembélé
Tom Krauß|de|RBL
Massimo Bruno|be|RBL
Fabian Bredlow|de|RBL,VFB||DFB
Francisco Álvarez Uría|es|RMA|Francisco Javier Uría
Joseíto|es|RMA|José Iglesias Fernández|CL
Juanfran|es|RMA
Borja Fernández|es|RMA
Fernando Serena|es|RMA
Isidoro San José|es|RMA
Jordi Figueras Montel|es|RMA
Carlos Secretário|pt|RMA
Javier Camuñas Gallego|es|RMA|Javier Camuñas
Federico Magallanes|uy|RMA
Adrián Embarba Blázquez|es|RMA
Valmiro Lopes Rocha|br|RMA|Valdo
Cristo|es|RMA|Cristo González
Grégoire Defrel|fr|ROM
Daniele Conti|it|ROM
Marco D'Alessandro|it|ROM
William Vainqueur|fr|ROM
Konstantinos Koulierakis||ROM,WOB
Vicente Sánchez|uy|S04
Johan de Kock|nl|S04
Friedel Rausch|de|S04|||BMG,S04,SGE
Dieter Eckstein|de|S04,SGE
Mimoun Azaouagh|de|S04
Martin Lanig|de|SGE,VFB
Lucas Torró|es|SGE
Jens Todt|de|SVW,VFB||DFB,EM
Kuno Klötzer|de|SVW|||HSV,SVW
Leon Guwara|de|SVW
Noé Pamarot|fr|TOT
Dean Marney|gb-eng|TOT
Gary Mabbutt|gb-eng|TOT
Jens Grahl|de|VFB
Steffen Baumgart|de|WOB|||HSV
Vinicius Souza|br|WOB
Malcolm Allison|gb-eng||||MCI
Robert Moreno|es||||ASM,BAR,ROM
Domènec Torrent|es|||CL,DFB|BAR,FCB
Pedro Emanuel|pt|||CL
Germano de Figueiredo|pt|||CL
Nigel Spink|gb-eng|||CL
Heinz Stuy|nl|||CL
Eddy Pieters Graafland|nl|||CL
Markus Gisdol|de||||HSV
Héctor Vilches|uy|||WM
Héctor Núñez|uy||||ATM
Fred Pentland|gb-eng||||ATM
Luca Rossettini|it||||ROM
Sebastian Hoeneß|de|||DFB|FCB,VFB
Dominic Maroh|de||||VFB
Arthur|br|||DFB
Danny Blum|de|||DFB
Rudolf Raftl|de|||DFB
Willibald Kreß|de|||DFB
Alessandro Melli|it|ACM
Stefano Borgonovo|it|ACM||CL
Maurizio Domizzi|it|ACM,NAP
Nicola Pozzi|it|ACM,NAP
Rodrigo Becão|br|ACM
Chuks Aneke|gb-eng|ARS
Moritz Volz|de|ARS,S04|||FCB,RBL
Rui Fonte|pt|ARS
Jon Toral|es|ARS,BAR
Michael Thomas||ARS,LIV
Yohan Mollo|fr|ASM
Hassan El Fakiri||ASM,BMG
Toifilou Maoulida|fr|ASM
Édouard Cissé|fr|ASM,PSG
Han-Noah Massengo|fr|ASM
Camel Meriem|fr|ASM
Julien Rodriguez|fr|ASM
Robert Navarro|es|ASM,BAR
Juan Carlos Rodríguez|es|ATM,BAR||CL
Gerson Guimarães Junior|br|ATM
Rodrigo Fabri|br|ATM,RMA
Pablo Amo|es|ATM
Marcel Domingo|fr|ATM|||ATM
Eugenio Leal|es|ATM
Iván Amaya|es|ATM
Pedro Mario Álvarez|es|ATM,BAR|Pedro Mario Álvarez Abrante
Manu Sánchez|es|ATM
Quique Álvarez|es|BAR
Salvador Artigas|es|BAR|||BAR
Romà Forns|es|BAR|||BAR
José Antonio Zaldúa|es|BAR
Antonio Carlos Ortega|es|BAR
Cristian Hidalgo|es|BAR
Carlos Prieto|es|BAR|Carlos Prieto Martos
Enric Masip i Borràs|es|BAR
Toni Velamazán|es|BAR
Ramón Guzmán|es|BAR|||BAR
José Manuel Abascal|es|BAR
Ramón Encinas|es|BAR|||RMA
František Straka|de|BMG
Tobias Strobl|de|BMG
Thorben Marx|de|BMG
Peer Kluge|de|BMG,S04||DFB
Dietmar Danner|de|BMG,S04||DFB
Chris Löwe|de|BVB||DFB
Wolfgang de Beer|de|BVB||DFB
Lasse Sobiech|de|BVB,HSV
Marco Stiepermann|de|BVB
Terry Phelan||CHE,MCI
Ron Harris|gb-eng|CHE
Dujon Sterling|gb-eng|CHE
Todd Kane|gb-eng|CHE
Ramiro Blacut||FCB||DFB
Stephan Fürstner|de|FCB
Patrick Weihrauch|de|FCB||CL,DFB
Zvonko Bego||FCB,LEV
Kwasi Okyere Wriedt|de|FCB
Adrian Fein|de|FCB,HSV
Arijon Ibrahimović|de|FCB
Thomas von Heesen|de|HSV||CL,DFB
Mathias Schober|de|HSV,S04||DFB
Horst Blankenburg|de|HSV||CL,DFB
Bernardo Romeo|ar|HSV
Mathias Abel|de|HSV,S04
Daniel Heuer Fernandes|de|HSV
Waldemar Matysik|pl|HSV
Rouwen Hennings|de|HSV
Gianfranco Bedin|it|INT||CL
Benito Carbone|it|INT,NAP,ROM
Federico Piovaccari|it|INT
Jaime Valdés||INT,SVW
Luís Vinício|br|INT,NAP|||NAP
Leandro Rinaudo|it|JUV,NAP
Giuliano Giannichedda|it|JUV
Luciano Favero|it|JUV||CL
Claudio Olinto de Carvalho|br|JUV
Gabriel Appelt Pires|br|JUV
Fausto Rossi|it|JUV
Samuel Mbangula|be|JUV,SVW
Richard Sukuta-Pasu|de|LEV
Noah Mbamba|be|LEV||DFB
Craig Lindfield|gb-eng|LIV
Scott Wootton|gb-eng|LIV,MUN
Adam Hammill|gb-eng|LIV
Kevin Stewart||LIV,TOT
Connor Randall|gb-eng|LIV
Nicky Weaver|gb-eng|MCI
Keith Curle|gb-eng|MCI
Dino Toppmöller|de|MCI,SGE|||FCB,RBL,SGE
Adrian Heath|gb-eng|MCI
Earl Barrett|gb-eng|MCI
Larnell Cole|gb-eng|MUN
Patrick O’Connell||MUN|Patrick O'Connell||BAR
Wilf McGuinness|gb-eng|MUN|||MUN
Ryan Tunnicliffe|gb-eng|MUN
David Sadler|gb-eng|MUN||CL
Demetri Mitchell|gb-eng|MUN
Giuseppe Mascara|it|NAP
Vasco Regini|it|NAP
Roberto Inglese|it|NAP
Emanuele Calaiò|it|NAP
Giovanni Francini|it|NAP
Fábio César Montezine|br|NAP
Fabiano Santacroce|br|NAP
Roberto Insigne|it|NAP
Sebastiano Luperto|it|NAP
Lorenzo Tonelli|it|NAP
Bruno Pesaola|it|NAP,ROM|||NAP
Sammy Traoré|fr|PSG
Grégory Bourillon|fr|PSG
Marcos Venâncio de Albuquerque|br|PSG|Ceará
Hélder Cristóvão|pt|PSG
Fabrice Abriel|fr|PSG
El Chadaille Bitshiabu|fr|PSG,RBL
Cher Ndour|it|PSG
Yoram Zague|fr|PSG
Granddi Ngoyi|fr|PSG|Granddi N'Goyi
Loïc Mbe Soh|fr|PSG
Jules Bocandé|fr|PSG
Larrys Mabiala|fr|PSG
Didier Domi|fr|PSG
Jean-Eudes Maurice|fr|PSG
Christopher Lenz|de|RBL,SGE
Hugo Novoa|es|RBL||DFB
Pekka Lagerblom||RBL,SVW,VFB
John Metgod|nl|RMA,TOT
César Navas|es|RMA
Sabino Barinaga|es|RMA|Sabino Barinaga Alberdi||ATM
Óscar Plano|es|RMA
Gerardo García León|es|RMA
Óscar Mas|ar|RMA|Oscar Más
Miguel Ángel García Pérez-Roldán|es|RMA|Corona
David Belenguer|es|RMA
Derik Osede|es|RMA
Édgar Antonio Méndez Ortega|es|RMA
Javi Muñoz|es|RMA|Javier Muñoz
Víctor Chust|es|RMA
Carlo Zotti|it|ROM
Leandro Greco|it|ROM
Santiago Castro|ar|ROM
Tommaso Baldanzi|it|ROM
Cedric Teuchert|de|S04
Hans Bongartz|de|S04|Hannes Bongartz||BMG
Horst Heldt|de|SGE,VFB
Christian Maicon Hening|br|SGE,VFB,WOB
Faton Toski|de|SGE
Lennart Thy|de|SVW
Gustavo Nery|br|SVW|Gustavo Nery de Sá da Silva
Sebastian Mielitz|de|SVW
Gary Stevens|gb-eng|TOT
Martin Chivers|gb-eng|TOT
Sercan Sararer|de|VFB
Rudolf Hoffmann|de|VFB|Rudi Hoffmann|DFB
Boris Vukčević|de|VFB
Timo Gebhart|de|VFB
Zhang Xizhe||WOB||DFB
Fernando Baiano|br|WOB
Landry Dimata|be|WOB
Elvis Rexhbecaj|de|WOB|Elvis Rexhbeçaj
Hrvoje Čale|hr|WOB
Paul Seguin|de|WOB||DFB
Joop Hiele|nl|||EM
Hendrik Krüzen|nl||Hendrie Krüzen|EM|LEV
Jesse Carver|gb-eng||||INT,JUV,ROM
Rino Marchesi|it||||INT,JUV,NAP
Achim Beierlorzer|de||||RBL
Zsolt Lőw|||||CHE,FCB,PSG,RBL
Eugenio Bersellini|it||||INT
Kieran McKenna|||||MUN,TOT
Barry Hulshoff|nl|||CL
Gordon Cowans|gb-eng|||CL
António Sousa|pt|||CL
Alberto da Costa Pereira|pt|||CL
Pascal Olmeta|fr|||CL
René Meulensteen|nl||||MUN
Ricardo Moniz|nl||||HSV
Karel Geraerts|be||||S04
Francesco Calzona|it||||NAP
Luigi De Canio|it||||NAP
Gerardo Seoane|||||BMG,LEV
Pierre Sinibaldi|fr||||ASM
Sascha Lewandowski|de||||LEV
Heinz Wewers|de|||DFB
Roman Wójcicki|pl|||DFB
Pako Ayestarán|es||||LIV
Tom Watson|gb-eng||||LIV
Francesco Romano|it|ACM,NAP
Paulo Vitor Barreto de Souza|br|ACM|Paulo Vitor Barreto De Souza
Osvaldo Bagnoli|it|ACM|||INT
Walter Novellino|it|ACM|||NAP
Federico Giunti|it|ACM
Ricardo Ferreira|pt|ACM
Charlie George|gb-eng|ARS
Jerome Thomas|gb-eng|ARS
Joe Baker|gb-eng|ARS
Christopher Wreh||ARS,ASM
Julio Pleguezuelo|es|ARS,BAR
Matt Macey|gb-eng|ARS
Dominique Bijotat|fr|ASM
Jean-Philippe Rohr|fr|ASM
Rémy Vogel|fr|ASM
Jonathan Panzo|gb-eng|ASM
Samuel Grandsir|fr|ASM
Christian Perez|fr|ASM,PSG
Eliot Matazo|be|ASM
Thomas Mangani|fr|ASM
Moussa Sylla|fr|ASM
Gil Bastião Dias|pt|ASM,VFB
Alejandro Alonso|ar|ASM
Romain Faivre|fr|ASM
Juan Antonio Ipiña|es|ATM,RMA|||RMA
Marcelo Sosa|uy|ATM
Daniel da Cruz Carvalho|pt|ATM
José Antonio García Calvo|es|ATM,RMA
Marcial Pina|es|ATM,BAR
Emerson Moisés Costa|br|ATM
Braulio Nóbrega|es|ATM
Juan Carlos Arteche|es|ATM
Antonio Guzmán Núñez|es|ATM
Gonzalo Colsa|es|ATM
Juan Manuel Ortiz|es|ATM
José María Movilla|es|ATM,RMA
Javier Casquero|es|ATM
Óscar López Hernández|es|BAR
Jesús Olmo Lozano|es|BAR|Jesús Olmo
Martí Riverola|es|BAR
Andrea Orlandi|es,it|BAR
Pichi Alonso|es|BAR
Joan Lino Martínez|es|BAR
Nayim|es|BAR,TOT
Luis Miró|es|BAR|||BAR,ROM
Javier Espinosa|es|BAR
Armando Lozano|es|BAR
Josep Planas|es|BAR|||BAR
Antoni Torres|es|BAR
Julio César Giménez|uy|BAR|Julio César Jiménez
Oriol Rosell|es|BAR
David Juncà|es|BAR
Aitor Cantalapiedra|es|BAR
Sergi Domínguez|es|BAR
Toni Fernández|es|BAR
Christofer Heimeroth|de|BMG,S04
Jörg Albertz|de|BMG,HSV
Rubén González Rocha|es|BMG,RMA
André Schubert|de|BMG|||BMG
Hans-Günter Bruns|de|BMG,S04||DFB
Evanilson|br|BVB|Evanílson Aparecido Ferreira
Werner Lorant|de|BVB,S04,SGE||DFB
Dennis Gentenaar|nl|BVB
René Schneider|de|BVB,HSV||CL,EM
Steffen Tigges|de|BVB||DFB
Christian Nerlinger|de|BVB,FCB||DFB
Enrique de Lucas|es|CHE,PSG
Amin Affane||CHE,WOB
Kano|gb-eng|CHE
Stefano Celozzi|de|FCB,SGE,VFB
Johnny Hansen||FCB||CL,DFB
Felix Götze|de|FCB
Fabian Benko|de|FCB
Meritan Shabani|de|FCB
Gabriel Vidović|hr|FCB
Levon Hayrapetyan|de|HSV
Bastian Reinhardt|de|HSV|||HSV
Ouasim Bouy|nl|HSV,JUV
Benjamin Lauth|de|HSV,VFB
Rodolfo Esteban Cardoso|ar|HSV,SVW|Rodolfo Cardoso||HSV
Robert Tesche|de|HSV
Rick van Drongelen|nl|HSV
André Breitenreiter|de|HSV,WOB||DFB|S04
Fabio Galante|it|INT
Marco Branca|it|INT,ROM
Stéphane Dalmat|fr|INT,PSG,TOT
Carlo Carcano|it|INT,NAP|||INT,JUV
Lauri Dalla Valle||INT,LIV
Felipe|br|INT|Felipe dal Belo
Fabrizio Cacciatore|it|JUV
Matteo Paro|it|JUV
Silvio Longobucco|it|JUV
Andrea Favilli|it|JUV
Filippo Romagna|it|JUV
Zoltan Sebescen|de|LEV,WOB|Zoltán Sebescen
Pavel Hapal||LEV||DFB
Grégory Vignal|fr|LIV
Paul Walsh|gb-eng|LIV,MCI,TOT
Paul Jewell|gb-eng|LIV
Peter Thompson|gb-eng|LIV
Ronnie Moran|gb-eng|LIV|||LIV
Neil Ruddock|gb-eng|LIV,TOT
Steve Howey|gb-eng|MCI
Ishmael Miller|gb-eng|MCI
Brandon Barker|gb-eng|MCI
Luke Chadwick|gb-eng|MUN
Tom Thorpe|gb-eng|MUN
Danny Pugh|gb-eng|MUN
Ethan Laird|gb-eng|MUN
Mario Santana|ar|NAP
Gianluca Grava|it|NAP
Attila Sallustro|it|NAP|||NAP
Fabio Rossitto|it|NAP
François Brisson|fr|PSG
Leonardo Pisculichi|ar|PSG
Thierry Laurey|fr|PSG
Denílson Martins Nascimento|br|PSG|Denilson Martins Nascimento
Axel Ngando|fr|PSG
Nicolas Ouédec|fr|PSG
Lionel Letizi|fr|PSG
Wilfried Kanga|fr|PSG
Anthony Jung|de|RBL,SGE
Marius Müller|de|RBL,S04,WOB
Fernando Sanz|es|RMA
Borja García Freire|es|RMA
Pedro Filipe Mendes|pt|RMA|Pedro Mendes
Fernando Miguel Fernández|es|RMA|Fernando Fernández Escribano
Óscar Miñambres|es|RMA
Víctor Manuel Fernández Gutiérrez|es|RMA|Víctor
Víctor Laguardia|es|RMA
Juanan|es|RMA
Miguel Ángel Guerrero|es|RMA
Fernando Sánchez Cipitria|es|RMA
Rubén Belima|es|RMA
Álvaro Tejero|es|RMA||CL
José María Martín Bejarano-Serrano|es|RMA
Carlos Aranda|es|RMA
César Palacios|es|RMA
Federico Ricci|it|ROM
Daniele Galloppa|it|ROM
Michael Langer||S04,VFB
Philipp Hofmann|de|S04
Franz Hasil||S04||CL
Taleb Twatiha||SGE|Taleb Tawatha|DFB
Diant Ramaj|de|SGE
Gunnar Sauer|de|SVW||DFB
Marnon Busch|de|SVW
Melvyn Lorenzen|de|SVW
Tom Trybull|de|SVW
Christian Vander|de|SVW
Michael Zetterer|de|SVW
Matthias Blübaum|de|SVW
Felix Agu|de|SVW
Justin Edinburgh|gb-eng|TOT
Ricardo Rocha|pt|TOT
Ismail Azzaoui|be|TOT,WOB
Patrick Funk|de|VFB
Gilbert Gress|fr|VFB
Élson Falcão da Silva|br|VFB|Élson
Tobias Werner|de|VFB
Robin Yalçın|de|VFB
Ameen Al-Dakhil|be|VFB|Ameen al-Dakhil|DFB
Erwin Waldner|de|VFB||DFB
Leon Dajaku|de|VFB||DFB
Sergej Karimow|de|WOB|Sergei Karimov
Daniel Adlung|de|WOB
Jannes Horn|de|WOB
João Victor Santos Sá|br|WOB
Wim Koevermans|nl|||EM
Wilbert Suvrijn|nl|||EM
Ljubiša Broćić|||||BAR,JUV
George Raynor|gb-eng||||JUV
Theo van Duivenbode|nl|||CL
Nordin Wooter|nl|||CL
Jürgen Sundermann|de||||S04,VFB
Emiliano Mondonico|it||||NAP
Lucien Leduc|fr||||ASM,PSG
Rudolf Brunnenmeier|de|||DFB
Johann Pesser|de||Hans Pesser|DFB
Engelbert Kraus|de|||DFB
Richard Hofmann|de|||DFB
Pelé|pt|ACM
Roberto D’Aversa|it|ACM|Roberto D'Aversa
Bruno Montelongo|uy|ACM
Matteo Contini|it|ACM,NAP
Sergio Porrini|it|ACM,JUV||CL
William Garbutt|gb-eng|ARS|||ACM,NAP,ROM
Arturo Lupoli|it|ARS
John Radford|gb-eng|ARS
Paulo Nagamura|br|ARS
Tom Whittaker|gb-eng|ARS|||ARS
James Bellamy|gb-eng|ARS|Jim Bellamy||BAR
Daniel Crowley|gb-eng|ARS
Peter Simpson|gb-eng|ARS
Charlie Patino|gb-eng|ARS
Chris Willock|gb-eng|ARS
Fabien Audard|fr|ASM
Fabian Guedes|br|ASM|Bolívar
Olivier Veigneau|fr|ASM
Alex Nyarko||ASM,PSG
Japhet N’Doram|fr|ASM|Japhet N'Doram
Franck Dumas|fr|ASM
Gonzalo Vargas|uy|ASM
Gary Kagelmacher|uy|ASM,RMA
José Antonio Delgado Villar|es|ATM
Patxi Ferreira|es|ATM
Fernando Correa|uy|ATM
Roberto Fresnedoso|es|ATM
Jorge Larena|es|ATM
Quique Estebaranz|es|ATM,BAR
Toché|es|ATM
Carlos Antonio Muñoz Cobo|es|ATM,BAR
Paco Llorente|es|ATM,RMA|Francisco Llorente Gento
Iván Cuadrado|es|BAR|Ibán Cuadrado
Andreu Guerao|es|BAR|Andreu Guerao Mayoral
Dragan Škrbić|es|BAR
Edu Bedia|es|BAR
Quique Costas|es|BAR
Francisco Javier Peral|es|BAR
Felip Ortiz|es|BAR
Jordi López|es|BAR,RMA
Pedro María Zabalza|es|BAR
Cristian Ceballos|es|BAR,TOT
José Aurelio Suárez|es|BAR
Lamare Bogarde|nl|BAR
Dani Rodríguez|es|BAR
Ángel Alarcón|es|BAR
Ander Astralaga|es|BAR
Lluís Sastre|es|BAR
Eduard Oriol|es|BAR
Jofre Torrents|es|BAR
Johannes van den Bergh|de|BMG
Uwe Kamps|de|BMG||DFB|BMG
Matthias Zimmermann|de|BMG,VFB
Milan Fukal||BMG,HSV
Holger Fach|de|BMG,LEV||DFB|BMG,WOB
Marco Kurz|de|BVB,S04,VFB
Jovan Kirovski||BVB,MUN||CL
Lennard Maloney|de|BVB
Antônio da Silva|br|BVB,SGE,VFB||DFB
Reinhard Fabisch|de|BVB
Daniel Gordon|de|BVB
Juan Familia-Castillo|nl|CHE|Juan Familia Castillo
Jürgen Röber|de|FCB,LEV,SVW||DFB|BVB,VFB,WOB
Tobias Rau|de|FCB,WOB||DFB
Udo Horsmann|de|FCB||CL,DFB
Stefan Wessels|de|FCB
Frans Krätzig|de|FCB
Stefan Beinlich|de|HSV,LEV
Lars Bastrup||HSV||CL
Erik Meijer|nl|HSV,LEV,LIV
Özcan Arkoç|tr|HSV|||HSV
Christian Mathenia|de|HSV
Lucas Perrin|fr|HSV
Giovanni Invernizzi|it|INT|||INT
Franco Semioli|it|INT
Alessandro Bianchi|it|INT
Renato Cappellini|it|INT,ROM
Alessandro Pistone|it|INT
Marcelo Pagani|ar|INT
Riccardo Meggiorini|it|INT
Lampros Choutos||INT,ROM
Pietro Fanna|it|INT,JUV|Pierino Fanna
Alex Cordaz|it|INT
Desmond N'Ze|it|INT
Giovanni Pasquale|it|INT,JUV
Raffaele Di Gennaro|it|INT
Facundo Colidio|ar|INT
Bruno Nicolè|it|JUV,ROM
Rubén Pereira|uy|JUV|Ruben Pereira
Michele Paolucci|it|JUV
Michele Padovano|it|JUV,NAP||CL
Roberto Galia|it|JUV
Jocelyn Blanchard|fr|JUV
Teobaldo Depetrini|it|JUV|||JUV
Federico Munerati|it|JUV|||JUV
Simone Bentivoglio|it|JUV
Guido Vadalá|ar|JUV|Guido nahuel Vadalá
Alberto Brignoli|it|JUV
Franco Israel|uy|JUV
Nicolò Savona|it|JUV
Christoph Preuß|de|LEV,SGE
Niklas Lomb|de|LEV||DFB
Deniz Naki|de|LEV
Falko Götz|de|LEV
Lennart Grill|de|LEV
Mark Kennedy||LIV,MCI
Neil Mellor|gb-eng|LIV
John Scales|gb-eng|LIV,TOT
Dave Watson|gb-eng|LIV
Leighton Clarkson|gb-eng|LIV
Jayden Danns|gb-eng|LIV
Marcello Trotta|it|MCI,NAP
Ben Thatcher||MCI,TOT
Shaleum Logan|gb-eng|MCI
David Watson|gb-eng|MCI,SVW
Jack Crompton|gb-eng|MCI,MUN|||MUN
Honorato Gláuber|br|MCI|Gláuber
Kayky|br|MCI
Divin Mubama|gb-eng|MCI
Claudio Gomes|fr|MCI
Max Alleyne|gb-eng|MCI
Allan|br|MCI
Alan Tate|gb-eng|MUN
Davide Petrucci|it|MUN
Adam Eckersley|gb-eng|MUN
A. H. Albut|gb-eng|MUN|||MUN
Paul Heckingbottom|gb-eng|MUN
Joe Rothwell|gb-eng|MUN
Andrea Russotto|it|NAP
Philippe Jeannol|fr|PSG
André Luiz Moreira|br|PSG
Jérôme Leroy|fr|PSG
Ronan Le Crom|fr|PSG
Quentin Ndjantou|fr|PSG||CL
Kays Ruiz-Atil|fr|PSG
Franck Dja Djédjé|fr|PSG
Jean-Luc Sassus|fr|PSG
Denis Thomalla|de|RBL
Philipp Tschauner|de|RBL||DFB
Rodnei|br|RBL
Alberto Marcos Rey|es|RMA
Jaime Sánchez Fernández|es|RMA||CL
Ramón Marsal|es|RMA||CL
Ángel Atienza|es|RMA||CL
Félix Ruiz|es|RMA
Alberto Rivera Pizarro|es|RMA
Francisco Javier Aguilar García|es|RMA
Jaime Romero|es|RMA
Edwin Congo|es|RMA
Adolfo Aldana|es|RMA
Roque Olsen|ar,es|RMA|||BAR
Samuel Sáiz|es|RMA
Javier Dorado Bielsa|es|RMA|Javier Dorado
Luís Castro|pt|RMA
Alberto Abalde|es|RMA
Víctor Pérez Alonso|es|RMA
Aleix Febas|es|RMA
Javier Sánchez de Felipe|es|RMA
Aurelio Andreazzoli|it|ROM
Ubaldo Righetti|it|ROM
Souleymane Diamoutene|it|ROM
Valerio Verre|it|ROM
Federico Viviani|it|ROM
Jorge Luís Andrade|br|ROM|Andrade
Elio Capradossi|it|ROM
Sérgio da Silva Pinto|de|S04|Sérgio Pinto
Simon Cziommer|de|S04
Lukas Schmitz|de|S04,SVW
Chad Deering||S04,SVW,WOB
Adolf Urban|de|S04||DFB
Hami Mandıralı|tr|S04
Rudolf Gellesch|de|S04||DFB
Victor Agali||S04||DFB
Ronald Borchers|de|SGE|Ronny Borchers|DFB
Caio|br|SGE|Caio Alves
Tuta|br|SGE|Lucas Silva Melo
Slobodan Medojević||SGE,WOB
Francisco Geraldes|pt|SGE
Maik Franz|de|SGE,WOB
Wolfgang Sidka|de|SVW|||SVW
Alexander Nouri|de|SVW|||SVW
David Button|gb-eng|TOT
Cyril Knowles|gb-eng|TOT
Peter Taylor|gb-eng|TOT
Dane Scarlett|gb-eng|TOT
Heiko Gerber|de|VFB|||VFB
Besar Halimi|de|VFB
Jean Zimmer|de|VFB
Christian Tiffert|de|VFB
Johan Audel|fr|VFB
Jonathan Akpoborie|de|VFB,WOB
Aykut Erçetin|de|VFB
Abdelaziz Ahanfouf|de|VFB
Jeff Chabot|de|VFB||DFB
Alexander Meyer|de|VFB
Thorsten Kirschbaum|de|VFB
Berkay Özcan|tr|VFB
Noah Darvich|de|VFB
Fabian Klos|de|WOB
Akaki Gogia|de|WOB
David Ashworth|gb-eng||||LIV,MCI
Robin Dutt|de||||LEV,SVW
Willi Multhaup|de||||BVB,SVW
Daniel Thioune|de||||HSV,SVW
António Lima Pereira|pt|||CL
Jaime Magalhães|pt|||CL
Dennis Mortimer|gb-eng|||CL
Baltasar Albéniz|es||||RMA
Hans Meyer|de||||BMG
Karl Decker|de|||DFB
Herbert Neumann|de|||DFB
Ferdinando Coppola|it|ACM,NAP
Andrea Caracciolo|it|ACM
Andrea Pazzagli|it|ACM,ROM
Andrés Guglielminpietro|ar|ACM,INT
Domenico Morfeo|it|ACM,INT
Francesco Zagatti|it|ACM|||ACM
Dario Bonetti|it|ACM,JUV,ROM
Cristian Zenoni|it|ACM,JUV
Luciano Chiarugi|it|ACM,NAP
John Lukic|gb-eng|ARS
Guillaume Warmuz|fr|ARS,ASM,BVB
Paul Davis|gb-eng|ARS
Kaba Diawara|fr|ARS,PSG
Peter Nicholas||ARS,CHE
David Hillier|gb-eng|ARS
Jamie Ashdown|gb-eng|ARS
Rhys Murphy|gb-eng|ARS
Stefan O’Connor|gb-eng|ARS|Stefan O'Connor
Robert Špehar|hr|ASM
Sébastien Puygrenier|fr|ASM
Jérémy Berthod|fr|ASM
Paul Nardi|fr|ASM
Aladji Bamba|fr|ASM
Moussa Saïb||ASM,TOT
Pierre Lechantre|fr|ASM
Hugo Leal|pt|ATM,PSG
Michele Serena|it|ATM,INT,JUV
Fernando Macedo da Silva|es|ATM,BAR|Nano
Pedro Luis Jaro|es|ATM,RMA
Yanko Daučík|es|ATM,RMA|Yanko Daucik
Juan Vizcaíno|es|ATM
David Rodríguez Sánchez|es|ATM
Iván Alejo Peralta|es|ATM
David Álvarez Aguirre|es|ATM|Kily Álvarez
Roberto Olabe del Arco|es|ATM
Víctor Mollejo|es|ATM
Héctor Hernández Marrero|es|ATM
Andrei Xepkin|es|BAR
José Luis Romero|es|BAR|||ATM,BAR
Juan Carlos Pérez López|es|BAR
Manuel Clares|es|BAR
Urbano Ortega|es|BAR
Ángel Pedraza|es|BAR
Llorenç Riera Ortega|es|BAR
Francisco Martos|es|BAR|Javi Martos
Ángel Cuéllar|es|BAR
Cristóbal Parralo|es|BAR,PSG
Juan Carlos Heredia|es|BAR
Ronnie Ekelund||BAR,MCI
Gerardo Miranda|es|BAR
Sergi López Segú|es|BAR
Francisco Javier Garcia Pimienta|es|BAR|García Pimienta
Paqui|es|BAR
Antonio Rodríguez Dovale|es|BAR|Toni Dovale
Carlos González Peña|es|BAR
Dani Nieto|es|BAR
Álvaro Cortés|es|BAR
Andrés Cuenca|es|BAR
Bachirou Salou|de|BMG,BVB,SGE
Harald Nickel|de|BMG
Thomas Kleine|de|BMG,LEV
Patrick Paauwe|nl|BMG
Jens Wissing|de|BMG
Krisztián Lisztes||BMG,SVW,VFB
Markus Münch|de|BMG,FCB,LEV
Peter Nielsen||BMG||DFB,EM
Federico Insúa|ar|BMG
Marvin Bakalorz|de|BVB,SGE
Ahmed Madouni|fr|BVB,LEV|Ahmed Reda Madouni
Marc Ziegler|de|BVB,VFB
Lukas Kruse|de|BVB
Mohammed Gargo||BVB,FCB
Martin Kree|de|BVB,LEV||CL,DFB
Martin Amedick|de|BVB,SGE
Bashir Humphreys|gb-eng|CHE
Ludwig Kögl|de|FCB,VFB
Willem Hesselink|nl|FCB|||FCB
Zlatko Škorić||FCB,VFB
Willi Reimann|de|HSV||DFB|HSV,SGE,WOB
Jimmy Hartwig|de|HSV||CL
Zhi Gin Lam|de|HSV|Lam Zhi Gin
Charly Dörfel|de|HSV|Gert Dörfel|DFB
Almami Moreira|pt|HSV
Dani Schahin|de|HSV
Stephan Ambrosius|de|HSV
Graziano Bini|it|INT
Giancarlo Cella|it|INT
Marco Ferrante|it|INT,NAP
Mario Frustalupi|it|INT
Alessandro Potenza|it|INT
Luciano Siqueira de Oliveira|br|INT
Antonio Pacheco|uy|INT|Antonio Pacheco D'Agosti
Sebastián Rambert|ar|INT|Esteban Staniscia
Lorenzo Pirola|it|INT
Carlo Bigatto|it|JUV|||JUV
Massimo Briaschi|it|JUV||CL
Athirson|br|JUV,LEV|Athirson Mazzoli e Oliveira
Beniamino Vignola|it|JUV||CL
Massimo Mauro|it|JUV,NAP
Renato Buso|it|JUV,NAP
Dario Del Fabro|it|JUV
Mattia Vitale|it|JUV
Matheus Pereira da Silva|br|JUV|Matheus Pereira
Francesco Cassata|it|JUV
Rogério|br|JUV
Okan Aydın|de|LEV
Christian Schreier|de|LEV
Carlos Vinícius Santos de Jesús|br|LEV|Carlos Vinícius Santos de Jesus
Jan Šimák||LEV,VFB
Cebrails Makreckis|de|LEV|Cebrail Makreckis
Anderson Lucoqui|de|LEV
Kennet Eichhorn|de|LEV
Bobby Campbell|gb-eng|LIV|||CHE
Jean-Michel Ferri|fr|LIV
Barry Venison|gb-eng|LIV
Chris Lawler|gb-eng|LIV
David Thompson|gb-eng|LIV
Pepijn Lijnders|nl|LIV|||LIV,MCI
Adam Morgan|gb-eng|LIV
Hussein Yasser||MCI,MUN
Ian Bowyer|gb-eng|MCI||CL
Mick Channon|gb-eng|MCI
Peter Barnes|gb-eng|MCI,MUN
Cameron Humphreys|gb-eng|MCI
Joel Latibeaudiere|gb-eng|MCI
Rui Faria|pt|MUN
Brian Greenhoff|gb-eng|MUN
Michael Gray|gb-eng|MUN
Walter Crickmer|gb-eng|MUN|||MUN
Luke Daniels|gb-eng|MUN
Kieran Lee|gb-eng|MUN
Luke Steele|gb-eng|MUN
Ashley Fletcher|gb-eng|MUN
Joe Riley|gb-eng|MUN
James Weir|gb-eng|MUN
Massimo Crippa|it|NAP
Mariano Bogliacino|uy|NAP
Leandrinho|br|NAP
José Luis Calderón|ar|NAP|José Luis Calderon
Pascal Nouma|fr|PSG
Jean-Michel Larqué|fr|PSG
Aloísio José da Silva|br|PSG|Aloísio Chulapa
Alec Georgen|fr|PSG
David Hellebuyck|fr|PSG
Jean-Claude Lemoult|fr|PSG
Tim Sebastian|de|RBL
Juri Judt|de|RBL
Atınç Nukan|tr|RBL
Thomas Dähne|de|RBL
César Luís Prates|br|RMA|César Prates
Pedro Iarley|br|RMA|Iarley
Antonio Rozzi|it|RMA
Álvaro Benito|es|RMA|Álvarito Benito
Miguel Ángel Portugal|br,es|RMA
Miguel Palanca|es|RMA
Gonzalo Melero|es|RMA
Christian Giménez|ar|RMA
Luismi Quezada|es|RMA
Diego Aguado|es|RMA
Luca Antei|it|ROM
Gianluca Comotto|it|ROM
Francisco Lima|br|ROM
Alessandro Crescenzi|it|ROM
Thomas Ouwejan|nl|S04
Fabian Reese|de|S04
Ernst Kuzorra|de|S04||DFB|BVB,S04
Christian Wetklo|de|S04
Levent Mercan|de|S04
Niko Bungert|de|S04
Patrick Rakovsky|de|S04
Michael Thurk|de|SGE
Chadli Amri|fr|SGE
Dariusz Adamczuk|pl|SGE
Serge Branco||SGE,VFB
Erol Bulut|tr|SGE
Daniel Haas|de|SGE
Wesley|br|SVW|Wesley Lopes Beltrame
Timo Schultz|de|SVW
Frank Fahrenhorst|de|SVW|||VFB
Jonathan Blondel|be|TOT
Anton Walkes|gb-eng|TOT
Andy Sinton|gb-eng|TOT
Dorian Dervite|fr|TOT
Dominic Ball|gb-eng|TOT
Benjamin Uphoff|de|VFB
Felipe Lopes|br|VFB,WOB|Felipe Aliste Lopes
Mateo Klimowicz|de|VFB
Sinan Gümüş|de|VFB
Charles Akonnor|de|WOB|Charles Kwabla Akonnor
Caiuby|br|WOB
Simon Jentzsch|de|WOB
Cícero Santos|br|WOB
Frank Clark|gb-eng|||CL|MCI
Georg Knöpfle|de||||FCB,HSV,SVW
António André|pt|||CL
Augusto Inácio|pt|||CL
Tony Morley|gb-eng|||CL
Franco Scoglio|it||||NAP
Karl-Heinz Feldkamp|de||||BVB,SGE
Jorge Vilda|es|||WM
Helmut Benthaus|de||||VFB
Anthony Rouault|fr|||DFB
Marcus Diniz|br|ACM
Gianni Comandini|it|ACM,INT
Mattia Valoti|it|ACM
Lino Marzorati|it|ACM
Paolo Sammarco|it|ACM
Giacomo Beretta|it|ACM
Stefano Nava|it|ACM
Sergio Battistini|it|ACM,INT
Gilberto Noletti|it|ACM,JUV
Villiam Vecchi|it|ACM
Adrià Carmona|es|ACM
Samuele Dalla Bona|it|ACM,CHE,NAP||CL
George Allison|gb-eng|ARS|||ARS
Michal Papadopulos||ARS,LEV
Glenn Helder|nl|ARS
George Swindin|gb-eng|ARS|||ARS
Joe Hulme|gb-eng|ARS|||TOT
Brooke Norton-Cuffy|gb-eng|ARS
Gaetano Monachello|it|ASM,INT
Patrick Blondeau|fr|ASM
Malaury Martin|fr|ASM
Farès Bahlouli|fr|ASM
Yohann Thuram-Ulien|fr|ASM
Jordi Mboula|es|ASM
Julien Serrano|fr|ASM
Patrice Luzi|fr|ASM,LIV
Jean-Paul Rostagni|fr|ASM,PSG
Stéphane Porato|fr|ASM
Djamel Bakar|fr|ASM
Stjepan Andrijašević|hr|ASM
Philippe Anziani|fr|ASM
Charles Fabian|br|ATM|Charles Fabian Figueiredo Santos
Diego Rivas|es|ATM
Victoriano Rivas|es|ATM|Nano Rivas
Daniel Aquino Pintos|es|ATM
Matías Lequi|ar|ATM
Marcelo Saralegui|uy|ATM
Rufino Segovia del Burgo|es|ATM
Tote|es|ATM,RMA
Enrique Ramos González|es|ATM
Íñigo López Montaña|es|ATM
Antonio Muñoz Gómez|es|ATM
Jesús Landáburu|es|ATM,BAR
José Manuel Rodríguez Benito|es|ATM
Iván Sánchez Aguayo|es|ATM|Iván Sánchez
Jorge Miramón|es|ATM
Borja Garcés|es|ATM
Germán Valera|es|ATM
Santiago Mouriño|uy|ATM
Julio César Benítez|uy|BAR
Onésimo Sánchez|es|BAR
Cristian Ugalde|es|BAR
Antonio Hidalgo|es|BAR
Mariano González Maroto|es|BAR
Federico Bessone|ar|BAR
Goran Vučević|hr|BAR
José Quirante|es|BAR,RMA|||RMA
Mario Rosas|es|BAR
Miguel Ángel Lozano|es|BAR
Alberto García Cabrera|es|BAR
Rubén Alcaraz|es|BAR
Xavier Quintillà i Guasch|es|BAR|Xavi Quintillà
Pepín||BAR,ROM|José Machín
Marc Gual|es|BAR
Vitinho|br|BAR|Victor Hugo Santana Carvalho
Juan Brandáriz|es|BAR
Ruben Kluivert|nl|BAR
Agostinho Cá|pt|BAR
Bernd Rupp|de|BMG,SVW||DFB
Benjamin Auer|de|BMG
Christian Kulik|de|BMG||DFB
Johnny Mølby||BMG||DFB,EM
Tobias Levels|de|BMG
Willi Neuberger|de|BVB,SGE,SVW||DFB
Wladimir Wladimirowitsch But|de|BVB|Vladimir But|CL
Murdo MacLeod||BVB||DFB
Yves Makabu-Makalambay|be|CHE|Yves Ma-Kalambay
Eddie Newton|gb-eng|CHE
Charlie Colkett|gb-eng|CHE
Marvin Hinton|gb-eng|CHE
Dieter Brenninger|de|FCB,VFB||DFB
Oliver Kreuzer|de|FCB
Maximilian Riedmüller|de|FCB
Konrad Heidkamp|de|FCB|Conrad Heidkamp||FCB
Andrew Sinkala||FCB||DFB
Khalid Sinouh|nl|HSV
Ronald Maul|de|HSV
Janek Sternberg|de|HSV,SVW
Petar Chubtschew||HSV,SGE|Petar Hubchev||SGE,WOB
Jürgen Groh|de|HSV||CL
Evaristo Beccalossi|it|INT
Fabrizio Bentivoglio|it|INT
Benoît Cauet|fr|INT,PSG
Bruno Bolchi|it|INT
József Viola||INT,JUV|||ACM,INT,JUV
Francesco Colonnese|it|INT,NAP,ROM
Luca Garritano|it|INT
Juary|br|INT
Paolo Tramezzani|it|INT,TOT
Pasquale Padalino|it|INT
Matteo Bianchetti|it|INT
Eddie Salcedo|it|INT
Emanuele Belardi|it|JUV,NAP
Omar Milanetto|it|JUV
Stefano Beltrame|it|JUV
Marcelo Djaló|es|JUV
Angelo Alessio|it|JUV|||CHE,JUV
Dominick Drexler|de|LEV|||S04
Lukas Sinkiewicz|de|LEV
Adam Ledwoń|de|LEV
Larry Lloyd|gb-eng|LIV||CL
Mark Walters|gb-eng|LIV
Sean Dundee|de|LIV,VFB
Pegguy Arphexad|fr|LIV
Lawrence Vigouroux||LIV,TOT
Mark Duffy|gb-eng|LIV
Julian Dicks|gb-eng|LIV
William Townley|gb-eng|MCI|||FCB
Gary Megson|gb-eng|MCI
Dragoslav Stepanović||MCI,SGE|||LEV,SGE
Alan Brazil||MUN,TOT
Ritchie Jones|gb-eng|MUN
Ben Pearson|gb-eng|MUN
Andrea Silenzi|it|NAP
Antonio Rosati|it|NAP
Claudio Terzi|it|NAP
Alessio Zerbin|it|NAP
Claudio Garella|it|NAP
Facundo Quiroga|ar|NAP,WOB|Facundo Hernán Quiroga
Luigi Vitale|it|NAP
Francesco Baiano|it|NAP
Daniele Portanova|it|NAP,ROM
Gennaro Iezzo|it|NAP
Ignacio Fideleff|ar|NAP
Jérôme Alonzo|fr|PSG
Michel Bensoussan|fr|PSG
Christophe Landrin|fr|PSG
Édouard Michut|fr|PSG
Christophe Revault|fr|PSG
Fabrice Pancrate|fr|PSG
Filipe Teixeira|fr,pt|PSG
Rômulo Cardoso|br|RBL|Rômulo José Cardoso da Cruz
Nils Quaschner|de|RBL
Andrés Sabido|es|RMA
Julio Álvarez|es|RMA|Julio Álvarez Mosquera
Antonio Calpe|es|RMA
Fernando Zunzunegui|es|RMA
Antonio Ruiz Cervilla|es|RMA||CL
Jesús Solana|es|RMA|Jesús Ángel Solana
Marcos Tébar|es|RMA
Juanjo Camacho|es|RMA
Andrés Avelino Zapico Junquera|es|RMA
Jorge Casado|es|RMA
Manuel Herrera Yagüe|es|RMA
Adrián Dalmau|es|RMA
Stefano Sabelli|it|ROM
Francesco Rocca|it|ROM
Marco Lanna|it|ROM
Maurizio Lanzaro|it|ROM
Rodrigo Defendi|br|ROM,TOT
Felix Platte|de|S04
Mike Büskens|de|S04||DFB|S04
Antoine Hey|de|S04
Torsten Kracht|de|SGE,VFB
Heiko Butscher|de|SGE,VFB
Matheus Vivian|br|SGE|Matheus Coradini Vivian
Johannes Flum|de|SGE
Jean-Mattéo Bahoya|fr|SGE
Jan Zimmermann|de|SGE||DFB|SGE
Marcel Heller|de|SGE
Jurij Maksymow||SVW|Yuriy Maksymov/Jurij Maksimow|DFB
Alexander Walke|de|SVW
Levent Ayçiçek|de|SVW
Florian Trinks|de|SVW
Eric Oelschlägel|de|SVW
Oliver Deman|be|SVW
Mauricio Taricco|ar|TOT
Stuart Thurgood|gb-eng|TOT
Alec Stock||TOT|||ROM
Dean Richards|gb-eng|TOT
Ruel Fox|gb-eng|TOT
Benedikt Röcker|de|VFB
Tim Leibold|de|VFB
Mario Carević|hr|VFB
Rainer Adrion|de|VFB|||VFB
Erik Thommy|de|VFB
Max Besuschkow|de|VFB
Tanguy Coulibaly|fr|VFB
Kevin Müller|de|VFB
Sebastian Schindzielorz|de|WOB
Nick Proschwitz|de|WOB
Ron Saunders|gb-eng||||MCI
Ralph Kirby|gb-eng||Conyers Kirby||BAR
Enrique Orizaola|es||||BAR
Laureano Ruiz|es||||BAR
Ilario Castagner|it||||ACM,INT
Paulo Amaral|br||||JUV
Even Pellerud||||EM,WM
Giuseppe Chiappella|it||||INT,NAP
António Frasco|pt|||CL
Florian Jungwirth|de||||HSV
Hannes Wolf|de||||BVB,HSV,LEV,VFB
Manuel Baum|de||||S04
Jörg Berger|de||||S04,SGE
Kees van Wonderen|nl||||S04
Otto Bumbel|br||||ATM
Izidor Kürschner|||||FCB,SGE
Adolf Patek|||||FCB,SGE
Reinhard Saftig|de||||BVB,FCB,LEV
Dominik Reinhardt|de|||DFB
Dario Smoje|hr|ACM
Oscar Damiani|it|ACM,INT,JUV,NAP
Dimitrios Eleftheropoulos||ACM,ROM|Dimitris Eleftheropoulos
Tomas Locatelli|it|ACM
Luigi Sala|it|ACM
Simone Romagnoli|it|ACM
Nicky Maynard|gb-eng|ARS
Geoff Barnett|gb-eng|ARS
Rohan Ricketts|gb-eng|ARS,TOT
Jack Crayston|gb-eng|ARS|||ARS
Bob McNab|gb-eng|ARS
Alan Hudson|gb-eng|ARS,CHE
Andy Linighan|gb-eng|ARS
Kyle Ebecilio|nl|ARS
Gustavo Costas|ar|ARS
Albert Emon|fr|ASM
Alain Moizan|fr|ASM
Henri Stambouli|fr|ASM
Mathieu Coutadeur|fr|ASM
Franck Passi|fr|ASM
Andreas Wolf|de|ASM,SVW||DFB
Manuel dos Santos|fr|ASM|Manuel Dos Santos
Jean Baeza|fr|ASM
David Henen|be|ASM
Sebastián Ribas|uy|ASM,INT|Sebastián Rivas
Vincent Muratori|fr|ASM
Fernando Marqués|es|ATM|José Fernando Marqués Martín
Javi Guerrero|es|ATM,RMA
Agustín Elduayen|es|ATM
Juan Carlos Carcedo|es|ATM,PSG
Roberto Marina|es|ATM
Álvaro Novo|es|ATM
José Luis Villarreal|ar|ATM
Jean-François Hernández|fr|ATM
Francisco Delgado Melo|es|ATM|Paco Melo
Richard Núñez|uy|ATM
Sergio Marcos González|es|ATM
Nacho Monsalve|es|ATM
Javi Serrano|es|ATM
Marc Pedraza|es|BAR
Daniel Toribio|es|BAR
Xavier O’Callaghan|es|BAR|Xavier O'Callaghan
Aitor Etxaburu|es|BAR
Jofre Mateu González|es|BAR|Jofre Mateu
Luis Cembranos|es|BAR
Ricardo Serna|es|BAR
Luis Gustavo Ledes|pt|BAR
Sebastián Méndez|ar,it|BAR
Jesús Angoy|es|BAR
José Manuel Martínez Toral|es|BAR
Isaac Becerra|es|BAR,RMA
Joan Campins|es|BAR
Rodrigo Tarín|es|BAR
Àlex Carbonell|es|BAR|Álex Carbonell
Valery Fernández|es|BAR
Lorenz-Günther Köstner|de|BMG|||VFB,WOB
Hans-Jürgen Wittkamp|de|BMG,S04
Jean-Sébastien Jaurès|fr|BMG
Marcel Witeczek|de|BMG,FCB
Marcel Meeuwis|nl|BMG
Bernd Meier|de|BMG,BVB
Marcel Ndjeng|de|BMG,HSV|||BMG
Niels Oude Kamphuis|nl|BMG,S04||DFB
Marvin Schulz|de|BMG
Michael Fink|de|BMG,SGE,VFB
Thomas Broich|de|BMG|||SGE
Mahir Sağlık|de|BVB,WOB
Wolfgang Frank|de|BVB,VFB
Marc Arnold|de|BVB
Giovanni Federico|de|BVB
Sebastian Tyrała|de|BVB
Mehmet Akgün|de|BVB
René Tretschok|de|BVB||CL
Sahr Senesie|de|BVB
Christopher Nöthe|de|BVB
Ingo Anderbrügge|de|BVB,S04
Erwin Kostedde|de|BVB,SVW
Stewart Houston||CHE,MUN|||ARS
Allan Harris|gb-eng|CHE|||BAR
Kenny Swain|gb-eng|CHE||CL
Ken Monkou|nl|CHE
Jody Morris|gb-eng|CHE
John Swift|gb-eng|CHE
John Tait Robertson||CHE|Jacky Robertson||CHE,MUN
Duncan McKenzie|gb-eng|CHE
Eddie Niedzwiecki||CHE|||ARS
Alec Chamberlain|gb-eng|CHE,LIV
Michael Wiesinger|de|FCB||CL
Rouven Sattelmaier|de|FCB,VFB
August Starek||FCB||DFB
Ylli Sallahi|de|FCB
Benedict Hollerbach|de|FCB,VFB
Derrick Köhn|de|FCB
Bernd Wehmeyer|de|HSV||CL
Bernd Hollerbach|de|HSV|||HSV,WOB
Albert Streit|de|HSV,S04,SGE,VFB,WOB
Ferdinand Keller|de|HSV
Dimitrios Grammozis|de|HSV|Dimitris Grammozis||S04
Christian Rahn|de|HSV|||HSV
Marcel Maltritz|de|HSV,WOB
Simone Benedetti|it|INT
Alessio Scarpi|it|INT
Stefano Desideri|it|INT,ROM
Gionatha Spinesi|it|INT
Gennaro Sardo|it|INT
Caio Ribeiro|br|INT,NAP
Massimo Marazzina|it|INT,ROM
Diego Falcinelli|it|INT
Rincón|br|INT
Andrea Palazzi|it|INT
Massimiliano Vieri|it|JUV,NAP|Max Vieri
Ercole Rabitti|it|JUV|||JUV
Prince-Désir Gouano|fr|JUV
Giovanni Sacco|it|JUV
Domenico Marocchino|it|JUV
Lorenzo Squizzi|it|JUV
Gianfranco Zigoni|it|JUV,ROM
Gladstone Pereira della Valentina|br|JUV
Alberto Masi|it|JUV
Gabriele Pin|it|JUV
Manolo Portanova|it|JUV
Jeff Ekhator|it|JUV
Rüdiger Vollborn|de|LEV||DFB|LEV
Thomas Hörster|de|LEV|||LEV
Sezer Öztürk|de|LEV
Ioannis Masmanidis|de|LEV,WOB
Klaus Täuber|de|LEV,S04|||S04
Rachid Tiberkanine|be|LEV
Richard Money|gb-eng|LIV
John Welsh|gb-eng|LIV
David Amoo|gb-eng|LIV
Phil Taylor|gb-eng|LIV|||LIV
John Gidman|gb-eng|LIV,MCI,MUN
Lloyd Jones|gb-eng|LIV
Andy Hinchcliffe|gb-eng|MCI
Matt Mills|gb-eng|MCI
Ivan Golac|hr|MCI
Darren Huckerby|gb-eng|MCI
Harry Bunn|gb-eng|MCI
Terry Cooke|gb-eng|MCI,MUN
Benjamín Garré|ar|MCI
Jeremy Monga|gb-eng|MCI
Garth Crooks|gb-eng|MUN,TOT
Markus Neumayr|de|MUN
James West|gb-eng|MUN|||MUN
Stuart Pearson|gb-eng|MUN
Peter Davenport|gb-eng|MUN
Souleymane Mamam|be|MUN
Michael Tonge|gb-eng|MUN
Febian Brandy|gb-eng|MUN
Michael Appleton|gb-eng|MUN
Sam Hewson|gb-eng|MUN
Cristian Bucchi|it|NAP
Naim Krieziu||NAP,ROM|Naim Kryeziu||ROM
Dario Marcolin|it|NAP
Marco Baroni|it|NAP,ROM
Elia Caprile|it|NAP
Giancarlo Corradini|it|NAP|||JUV
Giuseppe Bruscolotti|it|NAP
Mario Cvitanović|hr|NAP
Louis Cardiet|fr|PSG
Amara Diané|fr|PSG
Tripy Makonda|fr|PSG
Romain Habran|fr|PSG
Loris Arnaud|fr|PSG
Noham Kamara|fr|PSG
Alain Goma|fr|PSG
Paulo César Arruda Parente|br|PSG
Agostinho|pt|PSG,RMA
Jean-Luc Vasseur|fr|PSG
John-Patrick Strauß|de|RBL
Jorge D'Alessandro|ar|RMA
Juan Carlos Mandiá|es|RMA
Manuel Bueno Cabral|es|RMA
Juan Carlos Touriño|ar|RMA
José María Antón|es|RMA
Miguel Ángel Nieto|es|RMA
Danilo Veron Bairros|br|RMA,S04|Danilinho
David Bettoni|fr|RMA
Carlos Javier Acuña|es|RMA
Christopher Schorch|de|RMA
Maximiliano Olivera|uy|RMA
Rafael García Cortés|es|RMA
Rubén Martín Pulido|es|RMA|Rubén Pulido
Borja Gómez Pérez|es|RMA
José Aurelio Gay|es|RMA
Manu Barreiro|es|RMA
Joaquín Marín|es|RMA|Quini
Iván González|es|RMA|Iván González López
Lucas Ontivero|ar|RMA
Enrique Corrales Martín|es|RMA|Enrique Corrales
Alberto Toril|es|RMA|||RMA
Iván Pérez Muñoz|es|RMA
Sebastiano Siviglia|it|ROM
Madjer|pt|ROM
Thomas Jaguaribe|br|ROM
Fausto Salsano|it|ROM
Roberto Trotta|ar|ROM
Marco Tumminello|it|ROM
Andreas Müller|de|S04,VFB
Marcel Sobottka|de|S04
Phil Neumann|de|S04
Nico Braun||S04||DFB
Moritz Jenz|de|S04,WOB
Aníbal Matellán|ar|S04
Giuseppe Gemiti|de|SGE
Olaf Janßen|de|SGE|||VFB
Thomas Reis|de|SGE,VFB|||S04
Benjamin Köhler|de|SGE
Thomas Kessler|de|SGE
Markus Pröll|de|SGE
Ivica Banović|hr|SVW||DFB
Bohdan Masztaler|pl|SVW
Florian Hartherz|de|SVW,WOB
Senne Lynen|be|SVW
Luca Plogmann|de|SVW
Niklas Schmidt|de|SVW
José Dominguez|pt|TOT
Ray Clarke|gb-eng|TOT
Ralph Coates|gb-eng|TOT
Yannick Kamanan|fr|TOT
Jonathan Obika|gb-eng|TOT
Chris Armstrong|gb-eng|TOT
Nathan Oduwa|gb-eng|TOT
Marco Haber|de|VFB||DFB
Marco Caligiuri|de|VFB
Michél Mazingu-Dinzey|de|VFB
Patrick Bauer|de|VFB
Alexander Stolz|de|VFB
Marcus Sorg|de|VFB|||BAR
Roberto Massimo|de|VFB
Alexander Blessin|de|VFB|||BMG,RBL
Matthias Langkamp|de|WOB
Tom van der Leegte|nl|WOB|Tommie van der Leegte
Krzysztof Nowak|pl|WOB
Paulo Otávio|br|WOB
Sefa Yılmaz|de|WOB
Oscar Ahumada|ar|WOB
Gustavo Giagnoni|it||||ACM,ROM
Luigi Maifredi|it||||JUV
Cristian Stellini|it||||TOT
Fred Grim|nl|||CL
Eduardo Luís Marques Kruss Gomes|pt||Eduardo Luís|CL
Edward Linskens|nl|||CL
Henk Wery|nl|||CL
Leslie Knighton|gb-eng||||ARS,CHE
John Bentley|gb-eng||||MUN
Aleksandar Ristić|||||HSV,S04
Josef Zinnbauer|de||||HSV
Robert Firth|gb-eng||||RMA
Michael Keeping|gb-eng||||RMA
Ton Lokhoff|nl||||VFB,WOB
Luigi Barbesino|it||||ROM
Hermann Gerland|de||||FCB
Uwe Neuhaus|de||||BVB
John Neal|gb-eng||||CHE
Ramon Hendriks|nl|||DFB
Wolfgang Funkel|de|||DFB
Finn Jeltsch|de|||DFB
William Edward Barclay|gb-eng||||LIV
Aldo Bet|it|ACM,INT,ROM
Alessandro Orlando|it|ACM,JUV
Francesco Cozza|it|ACM
Ambrogio Pelagalli|it|ACM,ROM
Steinar Nilsen||ACM,NAP
Angelo Carbone|it|ACM,NAP
Attila Filkor||ACM,INT
Lee Johnson|gb-eng|ARS
Lee Chapman|gb-eng|ARS
Juan Maldonado Jaimez Júnior|br|ARS|Juan Maldonado Jaimez
Brian Talbot|gb-eng|ARS
Ryan Smith|gb-eng|ARS
Stephen Hughes|gb-eng|ARS
Sebastian Svärd||ARS,BMG
Ömer Rıza|tr|ARS
Jean-Michel Cavalli|fr|ASM
Sylvain Monsoreau|fr|ASM
David Gigliotti|fr|ASM
Marcel Dib|fr|ASM
Pierre Pleimelding|fr|ASM
José-Karl Pierre-Fanfan|fr|ASM,PSG
Loïc Badiashile|fr|ASM
Sylvain Legwinski|fr|ASM
Wagneau Eloi|fr|ASM
Jessy Pi|fr|ASM
Dominique Malonga|fr|ASM
Jordy Gaspar|fr|ASM
Martin Djetou|fr|ASM
Luís Henrique Pereira dos Santos|br|ASM
Ibrahima Diallo|fr|ASM
Jean Marcelin|fr|ASM
Eusebio Bejarano|es|ATM
Hugo Fraile|es|ATM
Iselín Santos Ovejero|ar|ATM|Iselín Ovejero
Julio Prieto Martín|es|ATM
Víctor Daniel Bravo|es|ATM,BAR
Juan González|uy|ATM
Leonardo Biagini|ar|ATM
Jordi Lardín|es|ATM
Aitor Monroy|es|ATM|Aitor Monroy Rueda
Alberto Gómez Fernández|es|ATM
Jacobo Ynclán|es|ATM
Yordi|es|ATM
Abdelkader Oueslati|fr|ATM
Sergio Aragoneses|es|ATM|Sergio Hercules Hector
Armando Álvarez|es|ATM
Pedro Martín|es|ATM
Sergio Sánchez Sánchez|es|ATM
Alberto Fernández Fernández|es|ATM
Martín Mantovani|ar,it|ATM|Martín Maximiliano Mantovani
Toni Moya|es|ATM
Daniel Fernández Artola|es|BAR
Paco Fortes|es|BAR
Jack Alderson|gb-eng|BAR|||BAR
Iván Carril Regueiro|es|BAR|Iván Carril
Iván Iglesias|es|BAR
Cristian Lobato|es|BAR
Sergio Santamaría|es|BAR
Juan Carlos Moreno Rodríguez|es|BAR
Toni Calvo|es|BAR
José Manuel Rueda|es|BAR
Miguel Ángel Bustillo|es|BAR
Josep Maria Comadevall|es|BAR
Alejandro García Casañas|es|BAR
Paco Clos|es|BAR
Eduard Campabadal|es|BAR
Fernando Quesada|es|BAR
Moisés Delgado López|es|BAR
Francisco José Perdomo Borges|es|BAR
José Antonio Martínez Gil|es|BAR
Aleix Garrido|es|BAR
Tommy Marqués|es|BAR
Hans Klinkhammer|de|BMG
Michael Delura|de|BMG,S04
Željko Sopić|hr|BMG
Pascal Ojigwe||BMG,LEV
Sead Ramović|de|BMG,WOB
Marlon Ritter|de|BMG,S04
Moritz Nicolas|de|BMG
Ronny Teuber|de|BVB
Karsten Baumann|de|BVB
Knut Reinhardt|de|BVB,LEV||CL
Hamadi Al Ghaddioui|de|BVB,VFB
Dieter Kurrat|de|BVB||DFB|BVB
Mark Strudal||BVB||DFB
Ibrahim Tanko|de|BVB||CL
Markus Brzenska|de|BVB
Gerhard Kleppinger|de|BVB,S04|||S04
Kosi Saka||BVB,HSV
Tony Hateley|gb-eng|CHE,LIV
Barry Bridges|gb-eng|CHE
Paul Elliott|gb-eng|CHE
David Mitchell||CHE,SGE|Dave Mitchell
Pop Robson|gb-eng|CHE
Daishawn Redan|nl|CHE
Ian Pearce|gb-eng|CHE
Bernd Martin|de|FCB,VFB||DFB
Josef Pöttinger|de|FCB|||FCB,VFB
Josef Weiß|de|FCB|Sepp Weiß|CL
Radmilo Mihajlović||FCB,S04,SGE
Leopold Zingerle|de|FCB
Roland Grahammer|de|FCB
Rainer Ohlhauser|de|FCB||DFB
Antonio Di Salvo|de|FCB
Lukas Görtler|de|FCB
Reinhold Mathy|de|FCB||DFB
Martin Pieckenhagen|de|HSV
Mustafa Kučuković|de|HSV
Ingo Hertzsch|de|HSV,LEV,RBL,SGE
Daniel Stendel|de|HSV
Cléber Reis|br|HSV|Cleber Janderson Pereira Reis
Matti Steinmann|de|HSV|Ville Matti Steinmann
Cristian Raúl Ledesma|ar|HSV
Kevin Ingreso|de|HSV
Charles Takyi|de|HSV,S04|||S04
Ronny Marcos|de|HSV
Dietmar Beiersdorfer|de|HSV,SVW||DFB
Xavier Amaechi|gb-eng|HSV
Mats Köhlert|de|HSV
Mario Vušković|hr|HSV
Hanno Behrens|de|HSV
Sixto Peralta|ar|INT
Karim Laribi|it|INT
Enrico Alfonso|it|INT
Luciano Bodini|it|INT,JUV
Davide Fontolan|it|INT
Bortolo Mutti|it|INT|||NAP
Salvatore Fresi|it|INT,JUV,NAP
Massimo Paganin|it|INT
Lucio Filomeno|ar|INT
Luca Siligardi|it|INT
Maurizio Iorio|it|INT,ROM
Orazio Rancati|it|INT
Axel Bakayoko|fr|INT
Jonathan Bachini|it|JUV
Gonçalo Brandão|pt|JUV
Davide Baiocco|it|JUV
Ivano Bonetti|it|JUV
Marco Rigoni|it|JUV
Frantz Bertin|fr|JUV
Simone Loria|it|JUV,ROM
Nicola Caricola|it|JUV
Domenico Maietta|it|JUV
Valerio Lorenzo Rosseti|it|JUV|Valerio Rosseti
Michele Somma|it|JUV,ROM
Leandro Fernandes|br|JUV
Jonas Meffert|de|LEV
Zvonko Pamić|hr|LEV
Heiko Scholz|de|LEV,SVW||DFB
Thomas Zdebel|pl|LEV|Tomasz Zdebel
Benedikt Fernandez|de|LEV
Sascha Dum|de|LEV
Mike Marsh|gb-eng|LIV
David Burrows|gb-eng|LIV
Gerardo Bruna|ar|LIV
Steve Harkness|gb-eng|LIV
Steve Ogrizovic|gb-eng|LIV
Stephen Wright|gb-eng|LIV
Alec Lindsay|gb-eng|LIV
Billy Koumetio|fr|LIV
Edward Hanney|gb-eng|MCI|Ted Hanney||VFB
John Deehan|gb-eng|MCI
Jorginho|pt|MCI
Shay Facey|gb-eng|MCI
Jack Robson|gb-eng|MUN|||MUN
Ben Collett|gb-eng|MUN
Jimmy Davis|gb-eng|MUN
Mike Duxbury|gb-eng|MUN
Michael Barnes|gb-eng|MUN
Amir Ibragimov|gb-eng|MUN
Raffaele Maiello|it|NAP
Sergio Clerici|br|NAP
Piá|br|NAP
Giuliano Giuliani|it|NAP
Daniele Mannini|it|NAP
Nicolás Amodio|uy|NAP
Nikita Contini Baranovsky|it|NAP
Moreno Ferrario|it|NAP,ROM
Matteo Gianello|it|NAP
Yann Lachuer|fr|PSG
Luc Borrelli|fr|PSG
Williamis Souza|br|PSG|Willamis de Souza Silva
Romain Rocchi|fr|PSG
Lorenzo Callegari|fr|PSG
Bruno Germain|fr|PSG
José Cobos|fr|PSG
Bandiougou Fadiga|fr|PSG
Timo Rost|de|RBL,VFB
Luis Miguel Ramis|es|RMA
José Antonio Salguero García|es|RMA
Ángel de Los Santos Cano|es|RMA|Ángel de los Santos
Alípio Duarte Brandão|br|RMA|Alípio
Roberto Juan Martínez|es|RMA
Andrés Prieto Albert|es|RMA|Andrés Prieto
Stefano Guberti|it|ROM
Antonino Bernardini|it|ROM
Damiano Ferronetti|it|ROM
Luca Mazzitelli|it|ROM
Mirko Antonucci|it|ROM
Enrico Brignola|it|ROM
Alberto Di Chiara|it|ROM
Volkmar Groß|de|S04
Kai Wagner|de|S04
Hans-Jürgen Gede|de|S04
René Eijkelkamp|nl|S04
Carlos Grossmüller|uy|S04
Luca Itter|de|SGE|Gian-Luca Itter
Marcos Alvarez|de|SGE
Armin Görtz|de|SGE
Christopher Reinhard|de|SGE
Peter Reichel|de|SGE||DFB
Lilian Brassier|fr|SGE
Krešo Ljubičić|de|SGE
Bernd Hobsch|de|SVW||DFB
Manfred Bockenfeld|de|SVW||DFB
Kevin Schindler|de|SVW|||SVW
Fabrice Begeorgi|fr|SVW
Marco Reich|de|SVW
Dmitrij Kollars|de|SVW
Nathan Byrne|gb-eng|TOT
Tomislav Gomelt|hr|TOT
Jürgen Kramny|de|VFB|||SGE,VFB
Panagiotis Vlachodimos|de|VFB
İlkay Durmuş|de,tr|VFB
Ailton Ferreira Silva|br|VFB
Arianit Ferati|de|VFB
Bernd Nehrig|de|VFB
André Weis|de|VFB
Philip Heise|de|VFB
Karl Bögelein|de|VFB||DFB|VFB
Christian Wück|de|WOB
Rodrigo Alvim|br|WOB
Frank Lieberam|de|WOB
Leandro Putaro|de|WOB
Rick Hoogendorp|nl|WOB
Enric Rabassa|es||||BAR
Florian Bruns|de||||SVW
Ole Werner|de||||RBL,SVW
Perry Bräutigam|de||||RBL
Gerry Francis|gb-eng||||TOT
Fernando Bandeirinha|pt|||CL
Gary Williams|gb-eng|||CL
Joaquim Santana Silva Guimarães|pt||Joaquim Santana|CL
Vic Akers|gb-eng||||ARS
Tobias Schweinsteiger|de||||FCB,HSV
Juan Armet|es||||RMA
Eckhard Krautzun|de||||WOB
Wolfgang Wolf|de||||WOB
Frank Kramer|de||||S04
Heiko Vogel|de||||BMG,FCB
Ralf Minge|de||||LEV
Jan Siewert|de||||BVB
Hans Küppers|de|||DFB
Oliver Schäfer|de|||DFB
Karl-Heinz Thielen|de|||DFB
George Patterson|gb-eng||||LIV
Mario Sampirisi|it|ACM
Filippo Maniero|it|ACM
Giorgio Frezzolini|it|ACM,INT
Matteo Bruscagin|it|ACM
Marco Ezio Fossati|it|ACM
Kingsley Boateng|it|ACM
Jon Sammels|gb-eng|ARS
Bobby Gould|gb-eng|ARS|||CHE
Chris Kiwomya|gb-eng|ARS
Dave Bacuzzi|gb-eng|ARS,MCI
Thomas Cruise|gb-eng|ARS
Lennard Sowah|de|ARS,HSV
Gus Caesar|gb-eng|ARS
Willie Young||ARS,TOT
James Harper|gb-eng|ARS
David Court|gb-eng|ARS
Jordi Osei-Tutu|gb-eng|ARS
Marc Bola|gb-eng|ARS
Ben Sheaf|gb-eng|ARS
Cohen Bramall|gb-eng|ARS
Bruno Rodriguez|fr|ASM,PSG
Claude Quittet|fr|ASM
Nicolas Plestan|fr|ASM,S04
Frédéric Nimani|fr|ASM
Víctor Trossero|ar|ASM
Amara Simba|fr|ASM,PSG
Sébastien Grax|fr|ASM
Xavier Gravelaine|fr|ASM,PSG
Stéphane Dumont|fr|ASM
Marc-Aurèle Caillard|fr|ASM
James Debbah||ASM,PSG
Abdoulkader Thiam|fr|ASM
Franck Gava|fr|ASM,PSG
Luis Tevenet|es|ATM
Heraldo Bezerra|br|ATM
Ignacio Salcedo|es|ATM
Ángel Jesús Mejías Rodríguez|es|ATM
Fernando Usero|es|ATM
Gaspar Gálvez Burgos|es|ATM
Luis Mario Cabrera|ar|ATM|Mario Cabrera
Txomin Nagore|es|ATM
Antonio González Álvarez|es|ATM
Alberto Perea|es|ATM,BAR
Juan Francisco Rodríguez Herrera|es|ATM
Clemente Villaverde Huelga|es|ATM
Jose Pedrosa Galan|es|ATM|José Pedrosa Galán
José Ignacio Zahinos|es|ATM|José Ignacio Zahínos
Miguel Ángel Ruiz García|es|ATM
Rubén Oswaldo Díaz|ar|ATM|Rubén Díaz
José Alberto Percudani|ar|ATM|José Percudani
Jordi Pablo Ripollés|es|ATM
Giorgio Venturin|it|ATM,NAP
David Sánchez Rodríguez|es|BAR
Jesús Méndez|ar|BAR
Enric Vallès|es|BAR
Ramon Llorens|es|BAR|Ramón Llorens i Pujadas||BAR
José Pérez Serer|es|BAR
David Córcoles|es|BAR
Ramón Ros|es|BAR
Jordi Vinyals|es|BAR
Ricardo Noir|ar|BAR
Gerard Autet|es|BAR
Lluís Pujol|es|BAR
Albert Dalmau|es|BAR
Narcís Martí Filosia|es|BAR
Ricardo Ferrero|ar|BAR
Manuel Lanzarote Bruno|es|BAR
Pedro Valentín Mora|es|BAR
Robert Costa|es|BAR
Pol García|es|BAR,JUV
Arnau Comas|es|BAR
Víctor Barberà|es|BAR
Karlheinz Pflipsen|de|BMG||DFB
Hartwig Bleidick|de|BMG
Olaf Bodden|de|BMG
René Klingbeil|de|BMG,HSV
Frank Schäffer|de|BMG
Horst Wohlers|de|BMG|||BMG
Dirk Heyne|de|BMG
Mandela Egbo|gb-eng|BMG
Christian Dorda|de|BMG
Lukas Ullrich|de|BMG
Peter Meyer|de|BMG
Mathieu Béda|fr|BMG
Giuseppe Reina|de|BVB
Christian Timm|de|BVB
Cedric van der Gun|nl|BVB
Frank Pagelsdorf|de|BVB|||HSV
Theo Bücker|de|BVB,S04
Marc-André Kruska|de|BVB
Alexander Bade|de|BVB,HSV
Ralf Loose|de|BVB
Jannik Bandowski|de|BVB
Maurice Banach|de|BVB
Willi Lippens|de|BVB
Anthony Grant|gb-eng|CHE
Jacob Mellis|gb-eng|CHE||CL
Mickey Thomas||CHE,MUN
Filipe Oliveira|pt|CHE
Kyle Scott|gb-eng|CHE
David Webb|gb-eng|CHE|||CHE
Mick Harford|gb-eng|CHE
Calum McFarlane|gb-eng|CHE|||CHE
Kurt Niedermayer|de|FCB,VFB||DFB
Fabian Müller|de|FCB
Reiner Maurer|de|FCB,VFB||DFB
Manfred Schwabl|de|FCB
Ludwig Hofmann|de|FCB|||FCB
Wolfgang Kraus|de|FCB,SGE||DFB
Gerhard Siedl|de|FCB||DFB
Peter Kupferschmidt|de|FCB||DFB
Pasi Rautiainen||FCB,SVW
Hans Weiner|de|FCB||DFB
Alexander Bugera|de|FCB
Jean Carlos Dondé|br|HSV
Toni Leistner|de|HSV
Peter Hidien|de|HSV||DFB
Amir Shapourzadeh|de|HSV
Yusuf-Muri Adewunmi|de|HSV|Yusuf Adewunmi
Frank Rohde|de|HSV
Finn Porath|de|HSV,S04
Arno Steffenhagen|de|HSV
Bernd Dörfel|de|HSV
Sherjill MacDonald|nl|HSV|Sherjill Mac-Donald
Stefan Böger|de|HSV|||HSV
Tim Walter|de|HSV,VFB|||FCB,HSV,VFB
Sven Neuhaus|de|HSV,RBL
Ibrahim Maaroufi|be|INT
Pasquale Rocco|it|INT
Gianfranco Matteoli|it|INT
Franco Cordova|it|INT,ROM
Fausto Pari|it|INT,NAP
Ferruccio Mazzola|it|INT
Paolo Hernán Dellafiore|it|INT
Antonio Sabato|it|INT
Ugo Tomeazzi|it|INT,NAP
Evans Kondogbia|fr|INT
Cesare Poli|it|INT
Sergio Santarini|it|INT,ROM
Mario Giubertoni|it|INT
Senna Miangue|be|INT|Senna Miangué
Xian Emmers|be|INT
Raffaele Ametrano|it|JUV,NAP
Pietro Carmignani|it|JUV,NAP
Pasquale Bruno|it|JUV
Massimo Piloni|it|JUV
Alberto Marchetti|it|JUV
Marco Zanchi|it|JUV
Riccardo Bonetto|it|JUV
Douglas Ricardo Packer|br|JUV|Douglas Packer
Giuseppe Materazzi|it|JUV
Roberto Vieri|it|JUV,ROM
Luca Clemenza|it|JUV
Paolo Gozzi|it|JUV
Alessandro Vogliacco|it|JUV
Marco Olivieri|it|JUV
Simone Muratore|it|JUV
Andreas Neuendorf|de|LEV
Dirk Heinen|de|LEV,SGE,VFB
Burak Kaplan|tr|LEV
Peter Hyballa|de|LEV|||LEV
Emmanuel Iyoha|de|LEV
Sam Schreck|de|LEV
Bob Bolder|gb-eng|LIV
Colin Irwin|gb-eng|LIV
Derek Acorah|gb-eng|LIV
Christopher Buchtmann|de|LIV
Godwin Antwi|es|LIV
Alf Arrowsmith|gb-eng|LIV
Carl Baker|gb-eng|LIV
Jack Dunn|gb-eng|LIV
José Juan Figueras|es|LIV|José Juan Figueiras
Stephen Sama|de|LIV,VFB
Kaide Gordon|gb-eng|LIV
Phil Boyer|gb-eng|MCI
Alfons Groenendijk|nl|MCI
Hallam Hope|gb-eng|MCI
Ken McNaught||MCI||CL
Luke Bolton|gb-eng|MCI
David Faupala|fr|MCI
Lee Bradbury|gb-eng|MCI
Mahamadou Susoho|es,gb-eng|MCI
Jimmy Greenhoff|gb-eng|MUN
David Gaskell|gb-eng|MUN
William Prunier|fr|MUN,NAP
Michael Clegg|gb-eng|MUN
Mark Crossley|gb-eng|MUN
Mike Pollitt|gb-eng|MUN
Nicky Ajose|gb-eng|MUN
Nathan Bishop|gb-eng|MUN
JJ Gabriel|gb-eng|MUN
Antonio Bocchetti|it|NAP
Amato Ciciretti|it|NAP,ROM
Claudio Bellucci|it|NAP
Roberto Bordin|it|NAP
Roberto Sosa|ar|NAP
Giacomo Tedesco|it|NAP
Alfonso De Lucia|it|NAP
Salvatore Esposito|it|NAP
Jacopo Dezi|it|NAP
Mirko Savini|it|NAP
Roberto Stellone|it|NAP
João Alves|pt|PSG|João Resende Alves
Dominique Casagrande|fr|PSG
Francis Piasecki|fr|PSG
Geraldão|br|PSG
Jean-Noël Huck|fr|PSG
Mamadou Doucouré|fr|PSG
Lionel Potillon|fr|PSG
Renato Marin|it|PSG,ROM
Grégory Paisley|fr|PSG
César Belli|br|PSG
Roland Mitoraj|fr|PSG
Bernard Pardo|fr|PSG
Oumar Dieng|fr|PSG
Cyrille Pouget|fr|PSG
Grégory Arnolin|fr|PSG
Jacques Novi|fr|PSG|Jacky Novi
Jean-Marc Pilorget|fr|PSG
Luan Cândido|br|RBL
Solomon Bonnah|nl|RBL||DFB
Daniel Frahn|de|RBL
Stefan Kutschke|de|RBL,WOB
Federico Palacios|de|RBL
José Luis Sánchez Capdevila|es|RMA|José Luis Capdevil
Juanmi García|es|RMA
Antonio García Navajas|es|RMA
Ilombe Mboyo|be|RMA
Antonio Gómez Pérez|es|RMA
Matías Alustiza|ar|RMA
Juan Aguilera Núñez|es|RMA
Francisco David Sousa Franquelo|es|RMA|David Sousa
Claudemir Vítor Marques|br|RMA|Claudemir Vítor
Miguel Ángel Cordero Sánchez|es|RMA|Miguel Ángel Cordero
Juan Lozano|be|RMA
Armando Sosa Peña|es|RMA|Mandi
Edgar Pacheco|pt|RMA
Juan Epitié|es|RMA
José Luis López Peinado|es|RMA
Rolando Zárate|ar|RMA
Javi Hernández|es|RMA
Julio Llorente|es|RMA
José Antonio Grande|es|RMA
Isidro Díaz González|es|RMA
Sergio Aguza|es|RMA
Jesús Herrera Alonso|es|RMA
Juan Eduardo Lescano|ar|RMA
Jean Carlos Silva Rocha|br|RMA
Rafael Obrador|es|RMA
Kevin Méndez|uy|ROM
Vágner Rogério Nunes|br|ROM
Fabrizio Di Mauro|it|ROM
William Bianda|fr|ROM
Daniel Fuzato|br|ROM
Hendrik Herzog|de|S04,VFB
Michael Tönnies|de|S04
Toni Tapalović|de|S04
Herbert Burdenski|de|S04,SVW|||BVB,SVW
Gustavo Franchin Schiavolin|br|S04
Waldemar Ksienzyk|de|S04
Alexander Huber|de|SGE
Ralf Sievers|de|SGE||DFB
Dietrich Weise|de|SGE|||SGE
Marijan Ćavar||SGE||DFB
Peter Kunter|de|SGE||DFB
Marcel Titsch-Rivero|de|SGE
Mounir Chaftar|de|SGE
Dominik Stroh-Engel|de|SGE
Dominik Schmidt|de|SGE,SVW
Aykut Özer|tr|SGE
Frank Verlaat|nl|SVW,VFB||DFB
Samuel Firmino de Jesus|br|SVW
Niklas Andersen|de|SVW
Christoph Dabrowski|de|SVW||DFB
Heinz Steinmann|de|SVW||DFB
Arnold Schütz|de|SVW||DFB
Diethelm Ferner|de|SVW|||S04
Luca Zander|de|SVW|Luca-Milan Zander
Martin Kobylański|de,pl|SVW
Jean-Manuel Mbom|de|SVW
Mark Gower|gb-eng|TOT
Philip Ifil|gb-eng|TOT
Marvin Wanitzek|de|VFB
Soufian Benyamina|de|VFB
Danny Schwarz|de|VFB||DFB|FCB
Ante Čović|hr|VFB
Christoph Hemlein|de|VFB
Philipp Förster|de|VFB
Gledson|br|VFB
Yannik Keitel|de|VFB||DFB
Thomas Schneider|de|VFB||DFB|VFB
André Fomitschow|de|WOB
André Lenz|de|WOB
Stephan Loboué|de|WOB
Oliver Kragl|de|WOB
Viktor Maier|de|WOB
Oskar Zawada|pl|WOB
Vicente Sasot|es||Vicenç Sasot||BAR
Gero Bisanz|de|||EM|LEV
Piet Romeijn|nl|||CL
Neil Banfield|gb-eng||||ARS
Michael Oenning|de||||HSV
Ralf Kellermann|de||||WOB
Peter Neururer|de||||S04
Vincenzo Guerini|it||||NAP
Albert Sing|de||||VFB
Carles Martínez|es||Carles Martínez Novell||LEV
Axel Roos|de|||DFB
Heinz Simmet|de|||DFB
Roger Van Gool|be|||DFB
Don Welsh|gb-eng||||LIV
Davide Succi|it|ACM
Fabio Moro|it|ACM
Derek Decamps|fr|ACM
Giampiero Maini|it|ACM,ROM
Germán Pacheco|ar|ACM,ATM,SVW
Elia Legati|it|ACM,ASM
Giorgio Morini|it|ACM,INT,ROM
Giulio Nuciari|it|ACM
Claiton Machado dos Santos|br|ACM
Mario Ielpo|it|ACM
Michele Ferri|it|ACM
Massimo Agostini|it|ACM,NAP,ROM
Mauro Bressan|it|ACM
Niccolò Zanellato|it|ACM
Leroy Abanda Mfomo|fr|ACM
David Grondin|fr|ARS
Tommy Baldwin|gb-eng|ARS,CHE,MUN
Alan Miller|gb-eng|ARS
Joe Shaw|gb-eng|ARS|||ARS
Eric Obinna Chukwunyelu|fr|ARS
Harry Bradshaw|gb-eng|ARS|||ARS
Jeff Blockley|gb-eng|ARS
Fabián Caballero|ar,es|ARS
Niccolò Galli|it|ARS
Marcus McGuane|gb-eng|ARS
Tafari Moore|gb-eng|ARS
Brandon Ormonde-Ottewill|gb-eng|ARS
Fabrice Poullain|fr|ASM,PSG
Albert Vanucci|fr|ASM
Angelo Hugues|fr|ASM
Sébastien Hamel|fr|ASM
Georges Casolari|fr|ASM
Jérôme Gnako|fr|ASM
Alexandre Licata|fr|ASM
Marco Ramos|pt|ASM
Patrick Valéry|fr|ASM
Tristan Dingomé|fr|ASM
Éric Pécout|fr|ASM,PSG
Léo Schwechlen|fr|ASM
Juanma|es|ATM
Óscar Alcides Mena|ar|ATM
Iván Hernández|es|ATM
César Ortiz|es|ATM
Stefano Torrisi|it|ATM
Leonel Pilipauskas|uy|ATM
Jonathan Carril Regueiro|es|ATM,BAR|Jonathan Carril
Miguel Bastón|es|ATM
Walter Iglesias|ar|ATM
Alberto Noguera|es|ATM
Óscar Sánchez Fuentes|es|ATM
Pedro González Martínez|es|ATM
Domingo Benegas|es|ATM
Federico Azcárate|ar|ATM
Pollo|es|ATM
Sergio Cidoncha|es|ATM
Juan Manuel Barrero Barrero|es|ATM
Agustín Abadía|es|ATM
Alfredo Santaelena|es|ATM
Gabriel Moya|es|ATM
José Omar Perdomo Machado|es|ATM
Nicolás Ibáñez|ar|ATM
Luis Ruiz Sayago|es|ATM
José Antonio Solano|es|BAR|José Antonio Solano Moreno
José Ramón de la Fuente|es|BAR
Víctor Curto|es|BAR
Óscar Álvarez Sanjuán|es|BAR
David Pirri|es|BAR
Dani Tortolero|es|BAR
Josep Moratalla|es|BAR
Héctor Verdés|es|BAR
Dimas Delgado Morgado|es|BAR
Miguel Bañuz|es|BAR
Martín Domínguez|es|BAR
Tiago Calvano|br|BAR
Antonio Longás|es|BAR
Grégory Béranger|fr|BAR
Jorge Luis Gabrich|ar|BAR|Jorge Gabrich
José María García Lafuente|es|BAR|José María García Lasfuentes
Enrique Martín Sánchez|es|BAR
Jordi Xumetra|es|BAR
Pepito Ramos|es|BAR|José Antonio Ramos Huete
Juan Díaz Sánchez|es|BAR
Javier Fernández Abruñedo|es|BAR
Jordi Condom Aulí|es|BAR
Dani Morer|es|BAR
José Moré Bonet|es|BAR
Sascha Rösler|de|BMG
Herbert Heidenreich|de|BMG
Klaus Ackermann|de|BMG,BVB
Max Eberl|de|BMG,FCB
Wolfgang Kneib|de|BMG
Herbert Laumen|de|BMG,SVW
Darius Kampa|de|BMG
Uwe Gospodarek|de|BMG,FCB
Kahê|br|BMG
Zé António|pt|BMG
Christian Hochstätter|de|BMG||DFB
Marcin Mięciel|pl|BMG
Damir Burić|hr|BMG
Berkant Göktan|tr|BMG,FCB
Horst Steffen|de|BMG|||SVW
Ludwig Müller|de|BMG
Siegfried Reich|de|BMG,BVB,WOB
Gerhard Poschner|de|BVB,VFB||DFB
Harry Decheiver|nl|BVB
Patrick Kohlmann|de|BVB|||RBL,SVW
Erdal Keser|tr|BVB
Günter Kutowski|de|BVB||DFB
Juan Ramón Fernández|ar|BVB
Philipp Laux|de|BVB
Khaled Narey|de|BVB
Nizamettin Çalışkan|de,tr|BVB
Peter Houseman|gb-eng|CHE
Graham Roberts|gb-eng|CHE,TOT
Tommy Langley|gb-eng|CHE
Keith Weller|gb-eng|CHE,TOT
Tom Taiwo|gb-eng|CHE
Gavin Peacock|gb-eng|CHE
Andy Myers|gb-eng|CHE
Fábio Paím|pt|CHE
Jacob Maddox|gb-eng|CHE
Junior Mendes|gb-eng|CHE
Sławomir Wojciechowski|pl|FCB||CL,DFB
Norbert Nachtweih|de|FCB,SGE||DFB
Daniel Sikorski|pl|FCB
Stefan Buck|de|FCB|||RBL,SGE
Uli Bayerschmidt|de|FCB
Erdal Kılıçaslan|de|FCB
Raymond Victoria|nl|FCB
Helmut Winklhofer|de|FCB,LEV||DFB
Manfred Müller|de|FCB||DFB
Erich Maas|de|FCB
Helmut Schneider|de|FCB|||BVB,FCB
Rico Strieder|de|FCB
Alois Reinhardt|de|FCB,LEV||DFB
Holger Willmer|de|FCB||DFB
Rudolf Nafziger|de|FCB||DFB
Stefan Leitl|de|FCB
Philipp Heerwagen|de|FCB
Franck Evina|de|FCB
Francisco Copado|de|HSV,SGE
Peter Hermann|de|HSV,LEV|||BVB,FCB,HSV,LEV,S04
Sergio Zárate|ar|HSV
Batuhan Altıntaş|tr|HSV
Richard Golz|de|HSV|||HSV
Boriša Đorđević||HSV||CL
Sven Kmetsch|de|HSV,S04|||S04
Jürgen Milewski|de|HSV||CL
Nico-Jan Hoogma|nl|HSV
Mirosław Okoński|pl|HSV||DFB
Sascha Kirschstein|de|HSV
Christian Groß|de|HSV|||SVW
Dieter Schatzschneider|de|HSV,S04
Ken Reichel|de|HSV
Hans-Jürgen Ripp|de|HSV
Herbert Waas|de|HSV,LEV
Mohamed Gouaida|fr|HSV
Fabio Morena|de|HSV,VFB
Arturo Di Napoli|it|INT,NAP
Said Ahmed Said|it|INT
Martín Rivas|uy|INT
Luca Mezzano|it|INT
Alberto Fontana|it|INT,NAP
Andrea Mei|it|INT
Gianluca Festa|it|INT,ROM
Antonio Manicone|it|INT
Luciano Marangon|it|INT,JUV,NAP,ROM
Roberto Mozzini|it|INT
Enea Masiero|it|INT|||INT
Stefano Rossini|it|INT
Anselmo Robbiati|it|INT,NAP
Claudio Merlo|it|INT
Leonardo Morosini|it|INT
Felice Piccolo|it|JUV
Bruno Mazzia|it|JUV
Gianluigi Roveta|it|JUV
Nicolò Napoli|it|JUV
Daniele Fortunato|it|JUV
Roberto Tancredi|it|JUV
Fernando Viola|it|JUV
Gianluigi Savoldi|it|JUV
Michele Paramatti|it|JUV
Enrico Fantini|it|JUV
Luca Castiglia|it|JUV
Silvino Bercellino|it|JUV
Elio Rinero|it|JUV
Giuseppe Pillon|it|JUV
Luigi Danova|it|JUV
Roberto Crivello|it|JUV
Idrissa Touré|de|JUV,RBL
Yoan Severin|fr|JUV
Giangiacomo Magnani|it|JUV
John Thorrington||LEV,MUN
Hans-Peter Lehnhoff|de|LEV
Tomasz Bobel|pl|LEV
Pierre De Wit|de|LEV|Pierre de Wit
Axel Tape|fr|LEV,PSG
Howard Gayle|gb-eng|LIV||CL
David Hodgson|gb-eng|LIV||CL
Mike Hooper|gb-eng|LIV
Alun Evans|gb-eng|LIV
Paul Stewart||LIV,MCI,TOT
Phil Chisnall|gb-eng|LIV,MUN
Ted MacDougall||LIV,MUN
Jordy Brouwer|nl|LIV
Rafael Páez|es|LIV
Luis Longstaff|gb-eng|LIV
Jamie Pollock|gb-eng|MCI
Paul Beesley|gb-eng|MCI
Wyn Davies||MCI,MUN
John Beresford|gb-eng|MCI
John Burridge|gb-eng|MCI
Ashley Ward|gb-eng|MCI
Devante Cole|gb-eng|MCI
Diego Rosa|br|MCI
Richie Wellens|gb-eng|MUN
Lee Martin|gb-eng|MUN
John Curtis|gb-eng|MUN
Oliver Gill|gb-eng|MUN
Tommy Rowe|gb-eng|MUN
Reece Brown|gb-eng|MUN
Willie Anderson|gb-eng|MUN
Lal Hilditch|gb-eng|MUN|||MUN
Gordon Hill|gb-eng|MUN
Nick Culkin|gb-eng|MUN
Tony Young|gb-eng|MUN
Peter Abbott|gb-eng|MUN
Sean Goss|de|MUN
Matty Willock|gb-eng|MUN
D'Mani Mellor|gb-eng|MUN
Demetrius Ferreira|br|NAP
Ezio Vendrame|it|NAP
Antonino Asta|it|NAP
Dino Fava|it|NAP
Alessandro Zanoli|it|NAP
Massimo Rastelli|it|NAP
Eddy Gnahoré|fr|NAP
Alessandro Renica|it|NAP
Manlio Scopigno|it|NAP|||ROM
Philippe Redon|fr|PSG
Pierre Dréossi|fr|PSG
Daniel Kenedy|pt|PSG
Fabrice Fiorèse|fr|PSG
Alessandro Longoni|it|PSG
Loïck Landre|fr|PSG
Willy Grondin|fr|PSG
Alex Dias de Almeida|br|PSG|Alex Dias
Rudy Haddad|fr|PSG
Bruno Carotti|fr|PSG
Daniel Horlaville|fr|PSG
Fabrice Moreau|fr|PSG
Oliver Bias|de|RBL
Bastian Schulz|de|RBL,WOB
Agyemang Diawusie|de|RBL
Óscar Díaz González|es|RMA
Francisco Pineda|es|RMA
Santiago Villafañe|ar|RMA
Carlos Sánchez García|es|RMA
Francisco Bonet Serrano|es|RMA
Ángel Martín González|es|RMA
José Antonio Barrios|es|RMA
Alberto Vitoria|es|RMA
Francisco García Hernández|es|RMA
Santiago Aragón|es|RMA
Ángel Pérez García|es|RMA
Víctor Torres Mestre|es|RMA
Diego León|es|RMA
Noé Acosta|es|RMA
Pedro Astray López|es|RMA
Francisco Feuillassier|ar|RMA
Valerio Virga|it|ROM
Pierluigi Frattali|it|ROM
Massimiliano Cappioli|it|ROM
Sebastián Cejas|ar|ROM
Ismail H'Maidat|nl|ROM
Giuseppe Scurto|it|ROM
Francesco Vicari|it|ROM
Gianluca Signorini|it|ROM
Belchior|pt|ROM
Giuseppe Colucci|it|ROM
Matteo Ricci|it|ROM
Riccardo Marchizza|it|ROM
Arturo Calabresi|it|ROM
Robert Leipertz|de|S04
Ahmet Cebe|de|S04
Marvin Pourie|de|S04
Derry John Murkin|gb-eng|S04|Derry Murkin
Kilian Ludewig|de|S04
Yves Eigenrauch|de|S04||DFB
Manuel Torres|es|S04|Manuel Torres Jiménez
Fabijan Komljenović|hr|S04
Julian Dudda|de|SGE
Michael Mutzel|de|SGE,VFB,WOB
Rainer Rauffmann|de|SGE
Kevin Kraus|de|SGE
Andree Wiedener|de|SGE,SVW||DFB
Edgar Schmitt|de|SGE
Stefano Cincotta|de|SGE|Stefano Cincotta Giordano
Jürgen Pahl|de|SGE||DFB
Selim Teber|de|SGE
Frank Neubarth|de|SVW||DFB|S04
Aleksandar Stevanović|de|SVW
Özkan Yildirim|de|SVW|Özkan Yıldırım
Thomas Wolter|de|SVW||DFB|SVW
Oliver Hüsing|de|SVW
Torsten Oehrl|de|SVW
Timo Perthel|de|SVW
Dean Austin|gb-eng|TOT
Jimmy Walker|gb-eng|TOT
Johnnie Jackson|gb-eng|TOT
John Sutton|gb-eng|TOT
Calum Butcher|gb-eng|TOT
Shayon Harrison|gb-eng|TOT
Lee Barnard|gb-eng|TOT
Grant Ward|gb-eng|TOT
George Moncur|gb-eng|TOT
Rüdiger Kauf|de|VFB
Ali Gökdemir|de|VFB
Manuel Fischer|de|VFB
Silvio Meißner|de|VFB
Philipp Klement|de|VFB
David Pisot|de|VFB
Erich Berko|de|VFB
Sven Mende|de|VFB
Prince Owusu|de|VFB
Rolf Geiger|de|VFB||DFB
Radosław Gilewicz|pl|VFB||DFB
Sebastian Hertner|de|VFB
Felix Lohkemper|de|VFB
Alexander Klitzpera|de|WOB
Sebastian Stolze|de|WOB
Orkan Çınar|tr|WOB
Matthias Maucksch|de|WOB
Mamoudou Karamoko|fr|WOB
Paul Simonis|nl|WOB|||WOB
Giuseppe Bigogno|it||||ACM,INT
Gary Mills|gb-eng|||CL
Tim Smolders|be||||S04
Gianni Di Marzio|it||||NAP
Lajos Kovács|||||ROM,VFB
Rob Maas|nl||||LEV
Frank Schaefer|de||||LEV
Carl-Heinz Rühl|de|||DFB|BVB
Ron Suart|gb-eng||||CHE
Alfred Heiß|de|||DFB
Gerry Ehrmann|de|||DFB
Harry Koch|de|||DFB
Reinhard Stumpf|de|||DFB
Salvatore Lanna|it|ACM
Joachim Fernandez|fr|ACM
Alex Guerci|it|ACM
Angelo Pagotto|it|ACM,NAP
Richard Vanigli|it|ACM
Massimo Pedrazzini|it|ACM
Pierluigi Orlandini|it|ACM,INT
Davide Pinato|it|ACM
Fabrizio Ferron|it|ACM,INT
Enzo Gambaro|it|ACM,NAP
Luciano Zecchini|it|ACM
Simone Andrea Ganz|it|ACM,JUV
Stefano Carobbi|it|ACM
Davide Di Molfetta|it|ACM
Lorenzo Torriani|it|ACM
Ryan Garry|gb-eng|ARS
James Shea|gb-eng|ARS
Stewart Robson|gb-eng|ARS
Terry Anderson|gb-eng|ARS
Mark Howard|gb-eng|ARS
Kenny Dyer||ARS,TOT
Miguel Azeez|gb-eng|ARS
Reice Charles-Cook|gb-eng|ARS
Bernard Guignedoux|fr|ASM,PSG
Cyril Rool|fr|ASM
Arnaud Dos Santos|fr|ASM
Jean-Pierre Dogliani|fr|ASM,PSG
Fritz Emeran|fr|ASM
Philippe Tibeuf|fr|ASM
Pierre Mosca|fr|ASM
Jean-Louis Garcia|fr|ASM
Jean-Marc Ferratge|fr|ASM
Omar da Fonseca|ar|ASM,PSG
Félix Lacuesta|fr|ASM
Matheus Carvalho|br|ASM
Jimmy Juan|fr|ASM
Grégory Lacombe|fr|ASM
Didier Christophe|fr|ASM
Louis Floch|fr|ASM,PSG
Johann Carrasso|fr|ASM
Djibril Sidibé|fr|ASM
Umaro Embaló|pt|ASM|Úmaro Embaló
Antonio Calle|es|ATM
Ángel Bernabé|es|ATM
Cenk Güvenç|de,tr|ATM
Javi Poves|es|ATM
Juan Sabas|es|ATM
Diego Díaz Garrido|es|ATM
Manuel Alfaro|es|ATM
Juan José Enríquez|es|ATM,BAR
David Cubillo|es|ATM
Antonio Orejuela|es|ATM
Emilio Guerra|es|ATM,BAR
José Pacheco Gómez|es|ATM
Iván Rocha|br|ATM
Ramón Cabrero|ar,es|ATM
Eduardo Belza|uy|ATM
Marco Ferreira|pt|ATM
Javier del Pino González|es|ATM
Manel Expósito|es|ATM,BAR
José Juan Luque|es|ATM
Antonio Acosta Rivera|es|ATM
Manu Hervás|es|ATM
Francisco Javier Bermejo|es|ATM
Sergio González Testón|es|ATM
Sergio Castel|es|ATM
Sergio Juste|es|BAR
Jesús Rodríguez Tato|es|BAR
Patricio Toranzo|ar|BAR
Michael Ortega||BAR,LEV|Michael Javier Ortega
Pere Gratacós|es|BAR
David Bermudo|es|BAR
Toni Moral|es|BAR,RMA
Cristian Gabriel Chávez|ar|BAR,NAP
Carles Domingo Pladevall|es|BAR
Xabier Eskurza|es|BAR
Iván Benítez|es|BAR
Nakor Bueno|es|BAR
Amador Lorenzo|es|BAR,RMA
Xavier Roca Mateo|es|BAR
Óscar Arpón|es|BAR
Juan Carlos Rojo|es|BAR
Sebastián Herrera Zamora|es|BAR
Julián Rubio|es|BAR
Julen Arellano|es|BAR
Nico Frommer|de|BMG,RBL,SGE,VFB
Stephan Paßlack|de|BMG,SGE
Marcelo Pletsch|de|BMG
Bernd Korzynietz|de|BMG,WOB
Heiner Backhaus|de|BMG,S04
Robert Fleßers|de|BMG
Alexander Voigt|de|BMG
Joris Van Hout|be|BMG
Heinz Ditgens|de|BMG|||BMG
Dimo Wache|de|BMG
Gerd Zimmermann|de|BMG||DFB
Arie van Lent|de,nl|BMG,SGE,SVW||DFB|BMG
Keanan Bennetts|gb-eng|BMG,TOT
Torben Müsel|de|BMG
Wilhelm Sturm|de|BVB||DFB
Theodor Redder|de|BVB||DFB
Thomas Kroth|de|BVB,HSV,SGE||DFB
Jonas Arweiler|de|BVB
Lion Semić|de|BVB
Salvatore Gambino|de|BVB
Patrick Drewes|de|BVB,WOB||DFB
Ken Shellito|gb-eng|CHE|||CHE
Michael Woods|gb-eng|CHE
Nigel Spackman|gb-eng|CHE,LIV
Joe Keenan|gb-eng|CHE
Clive Walker|gb-eng|CHE
Bradley Collins|gb-eng|CHE
Danny Granville|gb-eng|CHE,MCI
Filipe Morais|pt|CHE
Jhon Pírez|uy|CHE
Jamie Cumming|gb-eng|CHE
Neil Shipperley|gb-eng|CHE
Genesis Antwi|gb-eng|CHE
Jude Soonsup-Bell|gb-eng|CHE
Kurt Sommerlatt|de|FCB||DFB
Florian Heller|de|FCB
Erhan Önal|tr|FCB
Eugen Bopp|de|FCB
Edgar Schneider|de|FCB||DFB
Árpád Fazekas||FCB||DFB
Philipp Bönig|de|FCB
Bernd Gersdorff|de|FCB
Dieter Koulmann|de|FCB||DFB
Maximilian Haas|de|FCB
Torben Rhein|de|FCB
Mert Yilmaz|tr|FCB,RBL|Mert Yılmaz
Horst Heese|de|HSV,SGE|||SGE
Peter Lübeke|de|HSV
Harald Spörl|de|HSV
Benedikt Pliquett|de|HSV
Benno Möhlmann|de|HSV,SVW|||HSV
Markus Karl|de|HSV
Tom Mickel|de|HSV
Björn Schlicke|de|HSV
Ashton Götz|de|HSV
Dren Feka|de|HSV
Roy Präger|de|HSV,WOB
Braydon Manu|de|HSV
Wolfgang Hesl|de|HSV
Ogechika Heil|de|HSV
Aaron Opoku|de|HSV
Erminio Rullo|it|INT,NAP
Stefano Bettarini|it|INT
Erminio Favalli|it|INT,JUV
Domenico Caso|it|INT,NAP
Antonio Paganin|it|INT
Vito D'Amato|it|INT,ROM
Sergio Pellizzaro|it|INT,ROM
Marco Landucci|it|INT
Davide Bettella|it|INT
Pedro Delgado|pt|INT
Andrea Papetti|it|INT
Andrea Luci|it|JUV
Zoran Ban|hr|JUV
Raffaele Bianco|it|JUV
Domenico Penzo|it|JUV,NAP,ROM
Vincenzo Chiarenza|it|JUV
Francesco Scardina|it|JUV
Manuel Giandonato|it|JUV
Adriano Novellini|it|JUV
Giancarlo Alessandrelli|it|JUV
Franco Varrella|it|JUV
Gabriele Moncini|it|JUV
Nico Hidalgo|es|JUV
Franco Tongya|it|JUV
Anel Džaka|de|LEV
Marc Lamti|de|LEV
Markus Anfang|de|LEV,S04|||SVW
Dieter Bast|de|LEV
Marlon Frey|de|LEV
Malcolm Cacutalua|de|LEV
André Gumprecht|de|LEV
Marek Leśniak|pl|LEV
Adrian Stanilewicz|de,pl|LEV
Trevor Storton|gb-eng|LIV
Michael Ngoo|gb-eng|LIV
Conor Thomas|gb-eng|LIV
Jon Otsemobor|gb-eng|LIV
David Raven|gb-eng|LIV
Gary Roberts|gb-eng|LIV
Doug Livermore|gb-eng|LIV|||TOT
Alan Navarro|gb-eng|LIV
Mike Newell|gb-eng|LIV
Francisco Manuel Durán|es|LIV
Paul Harrison|gb-eng|LIV
Alan Waddle|gb-eng|LIV||CL
Max Thompson|gb-eng|LIV
Marcelo Pitaluga|br|LIV
Jake Cain|gb-eng|LIV
Ian Bishop|gb-eng|MCI
Rodney Marsh|gb-eng|MCI
Karim Kerkar|fr|MCI
Glyn Pardoe|gb-eng|MCI
Paul Warhurst|gb-eng|MCI
Dennis Tueart|gb-eng|MCI
Lorenzo González|es|MCI
Ian Storey-Moore|gb-eng|MUN
Russell Beardsmore|gb-eng|MUN
John Cofie|de,gb-eng|MUN
Ernie Ackerley|gb-eng|MUN
Jack Barmby|gb-eng|MUN
Ben Williams|gb-eng|MUN
Olivier Renard|be|NAP
Giuseppe Taglialatela|it|NAP
Raffaele Di Fusco|it|NAP
Francesco Mancini|it|NAP
Raffaele Pucino|it|NAP
Andrea Agostinelli|it|NAP
Davide Bariti|it|NAP
Fabio Gatti|it|NAP
Salvatore Matrecano|it|NAP
Attilio Tesser|it|NAP
Mauro Bonomi|it|NAP
Igor Łasicki|pl|NAP
Nicola Mora|it|NAP
Nicola Caccia|it|NAP
Pierre Vermeulen|nl|PSG
Mathyas Randriamamy|fr|PSG
Youness Bengelloun|fr|PSG
Pierre Ducrocq|fr|PSG
Martín Cardetti|ar|PSG
Gaëtan Robail|fr|PSG
Jean-Claude Bras|fr|PSG
Jean-François Beltramini|fr|PSG
Jean-Pierre Destrumelle|fr|PSG|||PSG
Pascal Borel|de|RBL,SVW
Christopher Gäng|de|RBL
Erik Majetschak|de|RBL
Umut Koçin|de,tr|RBL
Gino Fechner|de|RBL
Pablo Gil|es|RMA
Manuel Canabal|es|RMA
Roberto Rojas|es|RMA
Andrés Mendieta|es|RMA
Sergio Díaz|es|RMA
Luis Costa Juan|es|RMA
Juan José Jiménez Collar|es|RMA
César Gómez|es|RMA,ROM
Manuel Tena López|es|RMA|Manuel Tena
Manu Sánchez|es|RMA
Maximiliano Estévez|ar|RMA
Miguel Palencia|es|RMA
Juan Quero|es|RMA
Andrés Imperiale|ar|RMA
Irurzun|es|RMA
Grégory Thil|fr|RMA
Javier Velayos|es|RMA
Mino|es|RMA
Juan Planelles|es|RMA
Krzysztof Król|pl|RMA
Jaime Seoane Valenciano|es|RMA
Jack Harper|es|RMA
Yeray Hernández|es|RMA
Moha Moukhliss|es|RMA
Francesco Statuto|it|ROM
Ednilson|pt|ROM
Simone Farina|it|ROM
Fabio Petruzzi|it|ROM
Silvano Benedetti|it|ROM
Andrea Campagnolo|it|ROM
Stefano Cugurra Teco|br|ROM
Giovanni Cervone|it|ROM
Francesco Di Mariano|it|ROM
Enrico Annoni|it|ROM
Mirko Pigliacelli|it|ROM
Edoardo Soleri|it|ROM
Gustavo Bartelt|ar|ROM
Filipe Gomes|br|ROM
Antonio Arena|it|ROM
Hermann Eppenhoff|de|S04|||BVB,VFB
Thorsten Legat|de|S04,SGE,SVW,VFB||DFB
İlyas Tüfekçi|tr|S04,VFB
Markus Heppke|de|S04
Sebastian Ernst|de|S04
Martin Wasinski|be|S04
Pascal Testroet|de|S04,SVW
Volkan Ünlü|de|S04
Stiven Rivić|hr|S04
Marco van Hoogdalem|nl|S04||DFB
Uwe Weidemann|de|S04
Kristijan Đorđević||S04,VFB
Filip Tapalović|hr|S04|||HSV
Yusuf Kabadayı|de,tr|S04
Michaël Goossens|be|S04
Martin Hess|de|SGE,VFB
Daniyel Cimen|de|SGE
Ralf Weber|de|SGE
Wolfgang Solz|de|SGE
Ansgar Brinkmann|de|SGE
Egon Coordes|de|SVW,VFB|||HSV,VFB
Erhan Albayrak|de|SVW
Johannes Wurtz|de|SVW
Adrian Kunz||SVW||DFB
Julian von Haacke|de|SVW
Jérôme Polenz|de|SVW|Jérome Polenz||SGE,WOB
Jonny Otten|de|SVW||DFB
Charlie Sheringham|gb-eng|TOT
Garry Brooke|gb-eng|TOT
Darren Caskey|gb-eng|TOT
Grant Hall|gb-eng|TOT
Chris Day|gb-eng|TOT
Vinny Samways|gb-eng|TOT
Shwan Jalal|gb-eng|TOT
Arthur Rowe|gb-eng|TOT|||TOT
Hans Segers|nl|TOT
Timothy Eyoma|gb-eng|TOT|TJ Eyoma
Connor Ogilvie|gb-eng|TOT
Shaquile Coulthirst|gb-eng|TOT|Shaq Coulthirst
Rory Allen|gb-eng|TOT
Ashley Phillips|gb-eng|TOT
Andy Barcham|gb-eng|TOT
Rúben Lameiras|pt|TOT
Marco Pischorn|de|VFB
Martin Stoll|de|VFB
Alessandro Riedle|de|VFB|||BMG
Sebastian Hofmann|de|VFB
Günther Schäfer|de|VFB|||VFB
Cristian Fiél|de|VFB|||RBL
Peter Krieger|de|VFB||DFB
Maxime Awoudja|de|VFB
Marijo Marić|hr|VFB
Lilian Egloff|de|VFB
Clinton Mola|gb-eng|VFB
Sebastião Pereira do Nascimento|br|VFB
Peter Perchtold|de|VFB|||VFB
Sergiu Radu||VFB,WOB
Manuel Schwenk|de|VFB
Hakan Aslantaş|de,tr|VFB
Kenneth Kronholm|de|WOB
Justin Eilers|de|WOB
Patrick Platins|de|WOB
Juan Carlos Menseguez|ar|WOB
Willi Evseev|de|WOB
Michael Schulze|de|WOB
Jens Wemmer|de|WOB
Klaus Gerwien|de|WOB
Pere Romeu|es||||BAR
Konrad Fünfstück|de||||SVW
Michael Kraft|de||||SGE,SVW
David Pleat|gb-eng||||TOT
Bryn Gunn|gb-eng|||CL
Merlin Polzin|de||||HSV
Christian Titz|de||||HSV
Daniel Bauer|de||||WOB
Karl-Heinz Marotzke|de||||S04
Uli Maslo|de||||BVB,S04
Rolf Schafstall|de||||S04
Dietmar Schwager|de||||S04
Gustav Wieser|||||S04,SGE
Oronzo Pugliese|it||||ROM
Lothar Buchmann|de||||SGE,VFB
Reinhold Fanz|de|||DFB|SGE,VFB
Tomislav Stipić|de||||SGE
Farid Benstiti|fr||||PSG
Laurent Huard|fr||||PSG
Fritz Pott|de|||DFB
Toni Schumacher|de||Anton Schumacher|DFB
Wolfgang Seel|de|||DFB
Diego De Ascentis|it|ACM
Matteo Ardemagni|it|ACM
Vinicio Verza|it|ACM,JUV
Akande Ajide||ACM,ROM
Amedeo Mangone|it|ACM,ROM
Giulio Zignoli|it|ACM
Antonio Rigamonti|it|ACM
Riccardo Allegretti|it|ACM
Matteo Serafini|it|ACM
Davide Gavazzi|it|ACM
Gianluca Sordo|it|ACM
José Germano de Sales|br|ACM
Luciano Gaudino|it|ACM
Riccardo Sogliano|it|ACM
Stefano Salvatori|it|ACM
Urano Navarrini|it|ACM
Rufo Emiliano Verga|it|ACM
Massimo Silva|it|ACM,INT
Maurizio Turone|it|ACM,ROM
Nello Santin|it|ACM||CL
Riccardo Piscitelli|it|ACM
Marcos Ariel de Paula|br|ACM|Marcos de Paula
Gian Filippo Felicioli|it|ACM
Alessio Innocenti|ar,it|ACM
Andrea De Vito|it|ACM
Filippo De Col|it|ACM
Marco Esposito|it|ACM
Giovanni Crociata|it|ACM
Stefano Gori|it|ACM
Alex Forsyth||ARS,MUN
Abu Ogogo|gb-eng|ARS
Anton Blackwood||ARS,TOT
Mark Flatts|gb-eng|ARS
Jason Banton|gb-eng|ARS,LIV,TOT
David Cork|gb-eng|ARS
Vincent van den Berg|nl|ARS
Alberto Méndez|de|ARS|Alberto Mendez
Chris Whyte|gb-eng|ARS
Martin Hayes|gb-eng|ARS
Brian Marwood|gb-eng|ARS
Steve Gatting|gb-eng|ARS
Paul Shaw|gb-eng|ARS
Jason Crowe|gb-eng|ARS
Gary Goodchild|gb-eng|ARS
Gastón Rodríguez|uy|ARS|Gastón Rodríguez Maeso
Bernard Gardon|fr|ASM
Bruno Irles|fr|ASM
Gary Coulibaly|fr|ASM
Laurent Viaud|fr|ASM
Luc Sonor|fr|ASM
Sébastien Chabbert|fr|ASM
Pascal Janin|fr|ASM
Patrick Delamontagne|fr|ASM
Abel Thermeus|fr|ASM
Yves Chauveau|fr|ASM
Éric Guérit|fr|ASM
Torben Joneleit|de|ASM
Sébastien Carole|fr|ASM
Éric Cubilier|fr|ASM,PSG
Marko Muslin|fr|ASM
Yannick Quesnel|fr|ASM
Axel Maraval|fr|ASM
Victor Chou|es|ATM
Pablo Sicilia|es|ATM
Mário Tilico|br|ATM
Raúl Cámara|es|ATM
Ricardo Pérez de Zabalza|es|ATM|Ricardo Pérez de Zabalza Goytre
Julián Vara|es|ATM
Antonio Rivas|es|ATM
Fernando Llorente Mañas|es|ATM
Juan Carlos Gómez Diaz|es|ATM
Rafael Fernández Martínez|es|ATM
Ramón González Expósito|es|ATM
Joaquín Parra|es|ATM,RMA
Francisco Manuel Ruano Bausán|es|ATM
José María Quevedo|es|ATM
Francisco Javier Mori Cuesta|es|ATM|Pirri Mori
Jesús Muñoz Calonge|es|ATM
Andrei Frascarelli|br|ATM
Eugenio Bustingorri|es|ATM
Enrique Vicente Hernández|es|ATM
Jesús María Zubiarraín Arguiñano|es|ATM
Fran Sánchez|es|ATM|Fran Rodríguez
Juan Moreno Fernández|es|ATM
Antonio Campillo|es|ATM
Jony López|es|BAR
Rafael Zuviría|ar|BAR
Albert Puigdollers|es|BAR
Goran Marić|es|BAR
Jaume Sobregrau|es|BAR
Miguel Martínez de Corta|es|BAR
Canito|es|BAR
Fali|es|BAR|Rafael Romero
Felipe Sanchón|es|BAR
Bio|br|BAR|Williams Silvio Modesto Verísimo
Ramón Masó|es|BAR
David García Haro|es|BAR
Manolo Hierro|es|BAR
Ismael Santiago López|es|BAR
Julio José Iglesias Rouget|es|BAR
José Francisco Mora|es|BAR
Emilio Gutiérrez González|es|BAR
Jiménez|es|BAR
Marc Fernández Gracia|es|BAR
Ramón Montesinos|es|BAR
Francisco Javier Sánchez Jara|es|BAR
Pablo Sanz Iniesta|es|BAR
Xavier Escaich i Ferrer|es|BAR
Mark Angel|gb-eng|BAR
Sergio Cirio|es|BAR
Jordi Masó Ribas|es|BAR
José Pablo García Castany|es|BAR
Juanan Entrena|es|BAR
Unai Hernández|es|BAR
Claus Reitmaier|de|BMG,WOB
Sebastian Schachten|de|BMG
Ulrich Surau|de|BMG
Bekim Kastrati|de|BMG
Kurt Pinkall|de|BMG
Alexander Dercho|de|BMG,SGE|Alexander Krük
Christoph Budde|de|BMG
Norbert Ringels|de|BMG
Hans-Jörg Criens|de|BMG
Franz Brungs|de|BMG,BVB||DFB
Peter van Houdt|be|BMG|Peter Van Houdt
Michael Melka|de|BMG
Macchambes Younga-Mouhani|de|BMG
Moses Lamidi|de|BMG
Tobias Raschl|de|BMG
Quido Lanzaat|nl|BMG
Bajram Sadrijaj|de|BVB
Bernd Klotz|de|BVB,VFB
Lothar Sippel|de|BVB,SGE
Damir Vrančić|de|BVB
Jürgen Wegmann|de|BVB,FCB,S04
Norbert Dickel|de|BVB||DFB
Lothar Huber|de|BVB|||BVB
Emmanuel Krontiris|de|BVB
Lars Müller|de|BVB,RBL
Steffen Karl|de|BVB,MCI
Thomas Hengen|de|BVB,WOB||DFB
Carsten Wolters|de|BVB
Marcel Höttecke|de|BVB
Laurent Charvet|fr|CHE,MCI
Bert Murray|gb-eng|CHE
Jimmy Smith|gb-eng|CHE
Mike Fillery|gb-eng|CHE
Kevin Hitchcock|gb-eng|CHE
Alex Kiwomya|gb-eng|CHE
Bernard Lambourde|fr|CHE
Ben Gordon|gb-eng|CHE
Gustavo Lazzaretti|br|CHE
Ian Hutchinson|gb-eng|CHE
David Speedie||CHE,LIV
Mark Falco||CHE,TOT
Mark Stein|gb-eng|CHE
Gordon Davies||CHE,MCI
Jim Barron|gb-eng|CHE
Ray Lewington|gb-eng|CHE
Billy Clifford|gb-eng|CHE
Charlie Brown|gb-eng|CHE
Erwin Hadewicz|de|FCB,VFB
Dieter Frey|de|FCB,SVW
Adolf Kunstwadl|de|FCB||DFB
Barbaros Barut|de,tr|FCB
Sven Scheuer|de|FCB||DFB
Phillipp Steinhart|de|FCB
Dieter Danzberg|de|FCB
Saër Sène|fr|FCB
Manfred Bender|de|FCB
Manuel Wintzheimer|de|FCB
Raphael Obermair|de|FCB
Erdal Öztürk|de|FCB
Marcel Żyłła|pl|FCB|Marcel Zylla
Markus Schupp|de|FCB,HSV,SGE||DFB
Mladen Pralija|hr|HSV
Jochen Seitz|de|HSV,S04,VFB
Peter Lux|de|HSV||DFB
Stefan Wächter|de|HSV
Uwe Hain|de|HSV,WOB
Mattia Maggio|de|HSV,VFB
Moritz Heyer|de|HSV
Andreas Sassen|de|HSV
Sebastian Jakubiak|de|HSV
Mario Fillinger|de|HSV
Alexander Laas|de|HSV,RBL,WOB
Heinz Gründel|de|HSV,SGE
Jonas David|de|HSV
Alexander Laukart|de|HSV
Andrea Zanchetta|it|INT
Marco Achilli|it|INT
Paulo Costa|pt|INT
Renato Cipollini|it|INT
Dario Passoni|it|INT,NAP
Mirko Conte|it|INT,NAP
Beniamino Abate|it|INT,NAP
Lorenzo Tassi|it|INT
Felice Natalino|it|INT
Giorgio Dellagiovanna|it|INT||CL
Mario Facco|it|INT
Francesco Forte|it|INT
Mirko Taccola|it|INT,NAP
Daniel Bessa|br|INT
Giuseppe De Feudis|it|INT
Giuseppe Massa|it|INT,NAP
Stefano Vecchi|it|INT
Enrico Baldini|it|INT
Marco Sala|it|INT
Alberto Coramini|it|JUV
Paolo Viganò|it|JUV,ROM
Vincent Péricard|fr|JUV
Riccardo Maniero|it|JUV
Giuseppe Zaniboni|it|JUV
Alessandro Dal Canto|it|JUV
Franco Carrera|it|JUV
Marco De Marchi|it|JUV,ROM
Rej Volpato|it|JUV
Marco Zamboni|it|JUV,NAP
Filippo Boniperti|it|JUV
Corrado Grabbi|it|JUV
Massimo Paci|it|JUV
Bruno Limido|it|JUV
Carlo Osti|it|JUV
Francesco Margiotta|it|JUV
Fabrizio Caligara|it|JUV
Markus Happe|de|LEV,S04||DFB
Markus Daun|de|LEV,SVW
Markus von Ahlen|de|LEV
Claus-Dieter Wollitz|de|LEV,S04,WOB||DFB
Lucas dos Santos Rocha da Silva|br|LEV|Lucas Dos Santos Rocha Da Silva
Marquinhos|br|LEV|Marcos Vicente dos Santos
Rodrigo José Queiroz das Chagas|br|LEV|Rodrigo José Queiroz Chagas
Alexander Meyer|de|LEV
Jürgen Gelsdorf|de|LEV|||BMG,LEV
Kevin Bukusu|de|LEV
Maximilian Wagener|de|LEV
Timo Röttger|de|LEV,RBL
Benjamin Kirsten|de|LEV
René Rydlewicz|de|LEV
Peter McDonnell|gb-eng|LIV
Ian Armstrong|gb-eng|LIV
Vincent Weijl|nl|LIV
Ryan Crowther|gb-eng|LIV
Robbie Threlfall|gb-eng|LIV
Peter Wall|gb-eng|LIV
Calum Woods|gb-eng|LIV
Charlie Barnett|gb-eng|LIV
Willie Carlin|gb-eng|LIV
Phil Boersma|gb-eng|LIV
Tyrell Belford|gb-eng|LIV
Joe Maguire|gb-eng|LIV
Tommy Tynan|gb-eng|LIV
James Norris|gb-eng|LIV
Adam Phillips|gb-eng|LIV
Michael Branch|gb-eng|MCI
Jon Macken|gb-eng|MCI,MUN
Peter Beagrie|gb-eng|MCI
Tony Coton||MCI,MUN
Kevin Bond|gb-eng|MCI
Lee Crooks|gb-eng|MCI
Paul Aimson|gb-eng|MCI
Carl Bradshaw|gb-eng|MCI
Fred Hill|gb-eng|MCI
Johnny Gorman||MCI,MUN
Gerard Wiekens|nl|MCI
James Horsfield|gb-eng|MCI
Paul Lake|gb-eng|MCI
Paul Power|gb-eng|MCI
Kaden Braithwaite|gb-eng|MCI
Miguel Ángel Morro|es|MCI
Les Sealey|gb-eng|MUN
Steve James|gb-eng|MUN
Carlo Sartori|it|MUN
Gary Walsh|gb-eng|MUN
Colin Gibson|gb-eng|MUN||CL
Mark Howard|gb-eng|MUN
Ronnie Wallwork|gb-eng|MUN
John Connaughton|gb-eng|MUN
Andy Kellett|gb-eng|MUN
Luke Hendrie|gb-eng|MUN
Gennaro Scarlato|it|NAP
Andrea Orlandini|it|NAP
Antonio Carannante|it|NAP
Giuseppe Volpecina|it|NAP
Ferdinando Sforzini|it|NAP
Vittorio Tosto|it|NAP
Alfredo Aglietti|it|NAP
Leandro Guerreiro|br|NAP
Luca Luzardi|it|NAP
Gennaro Tutino|it|NAP
Camillo Ciano|it|NAP
Stefan Schwoch|it|NAP
Alfredo Bifulco|it|NAP
Thierry Tinmar|fr|PSG
Edmilson Gonçalves Pimenta|br|PSG
Liazid Sandjak|fr|PSG
Jean-Michel Badiane|fr|PSG
Stéphane Mahé|fr|PSG
Vincent Fernandez|fr|PSG
Moisés Matias de Andrade|br|PSG
Hélder Baptista|pt|PSG
Patrick Colleter|fr|PSG
Pierre Bourdin|fr|PSG
Alassane També|fr,it|PSG
Francis Llacer|fr|PSG
Everson Pereira da Silva|br|PSG
Dominik Franke|de|RBL
Matthias Hamrol|de|RBL
Fabrice Hartmann|de|RBL
Sidney Raebiger|de|RBL||DFB
Lukas Krüger|de|RBL
Matthias Morys|de|RBL,VFB
Benjamin Bellot|de|RBL
Kamil Wojtkowski|pl|RBL
Agustín Torassa|ar|RMA
Juan Martínez Martínez|es|RMA
Jonathan Pérez Olivero|es|RMA
Sandro|es|RMA
Juan José García Granero|es|RMA
José María López de Silva|es|RMA
José Antonio Ríos Reina|es|RMA
César Jiménez Jiménez|es|RMA
Jesús Enrique Velasco|es|RMA
Rafael Wellington|es|RMA
Juan José Maqueda|es|RMA
Pablo Niño|es|RMA
Antonio Martínez Felipe|es|RMA
Ferran Ortuño i Blasco|es|RMA
Pietro Pipolo|it|ROM
Franco Superchi|it|ROM
Alberto Ginulfi|it|ROM
Daniele Berretta|it|ROM
Paolo Poggi|it|ROM
Fabio Lopez|it|ROM
Alessandro Zamperini|it|ROM
Tiago Casasola|ar|ROM
Massimo Bonanni|it|ROM
Stefano Fanucci|it|ROM
Fernando Orsi|it|ROM
Giammario Piscitella|it|ROM
Jonatan Lucca|br|ROM
Daniele Corvia|it|ROM
Alessio Riccardi|it|ROM
Heinz van Haaren|nl|S04||DFB
Maurice Multhaup|de|S04
Herbert Lütkebohmert|de|S04||DFB
Predrag Stevanović|de|S04,SVW
Fabian Lamotte|de|S04
Markus Kauczinski|de|S04
Ernst Kalwitzki|de|S04||DFB
Walter Rodekamp|de|S04
Christian Mikolajczak|de|S04
Otto Tibulski|de|S04|Otto Tibulsky|DFB
Pascal Itter|de|S04
Axel Kruse|de|SGE,VFB
Dieter Stinka|de|SGE|||SGE
Semih Aydilek|de|SGE
Thomas Sobotzik|de|SGE,VFB
Enis Bunjaki|de|SGE
David Kinsombi|de|SGE
Patrick Falk|de|SGE
Jakub Wierzchowski|pl|SVW
Christian Brand|de|SVW,WOB|||SVW
José-Alex Ikeng|de|SVW,VFB
Angelo Vier|de|SVW
Onur Ayık|de|SVW
Marcel Hilßner|de|SVW
Danny Thomas|gb-eng|TOT
Jason Dozzell|gb-eng|TOT
Tashan Oakley-Boothe|gb-eng|TOT
Chris Fairclough|gb-eng|TOT
Malachi Fagan-Walcott|gb-eng|TOT
Robert Schlienz|de|VFB||DFB
Olaf Schmäler|de|VFB
Hermann Ohlicher|de|VFB
Florian Lechner|de|VFB
Andreas Buck|de|VFB
Willi Entenmann|de|VFB|||VFB
Erich Retter|de|VFB||DFB
Gunther Baumann|de|VFB|||VFB
Mart Ristl|de|VFB
Peter Reichert|de|VFB
Timo Wenzel|de|VFB
Theodor Hoffmann|de|VFB
David Kopacz|pl|VFB
Roberto Pinto|de|VFB
Michael Gardawski|de|VFB
Nils Schmäler|de|VFB
Hans-Peter Makan|de|VFB
Alexander Riemann|de|VFB
Justin Diehl|de|VFB||DFB
Steffen Lang|de|VFB
Sreto Ristić|de|VFB
Daniel Reiche|de|WOB
Thomas Gerstner|de|WOB
Nicolas Abdat|de|WOB
Amara Condé|de|WOB|Amara Conde
Domingos Alexandre Martins da Costa|pt|WOB|Domingos Alexandre Martins Costa
Kevin Pannewitz|de|WOB
Patrick Weiser|de|WOB
Uwe Möhrle|de|WOB
Emre Öztürk|de|WOB
Jonatan Giráldez|es||||BAR
Robert Gebhardt|de||||SVW
Tomas Oral|de||||RBL
Danny Röhl|de||||FCB,RBL
Albino Carraro|it||||INT
David Needham|gb-eng|||CL
José Orlando Semedo|pt||José Semedo|CL
Charlie Griffiths|fr||Charles Griffiths||BMG,FCB
Jan-Moritz Lichte|de||||BMG,LEV
Michael Wimmer|de||||VFB
Oliver Barth|de||||VFB
Horst Buhtz|de||||BVB
Enrico Maaßen|de||||BVB
Hans-Dieter Tippenhauer|de||||BVB
Heiner Baltes|de|||DFB
Roger Lutz|de|||DFB
Ricardo-Horacio Neumann|ar||Horacio Neumann|DFB
Stefan Reisch|de|||DFB
Thomas Ritter|de|||DFB
Franz Islacker|de|||DFB
Daniel Klewer|de|||DFB
Markus Schroth|de|||DFB
Manfred Wagner|de|||DFB
Uwe Wegmann|de|||DFB
Mirco Gasparetto|it|ACM
Alessandro Lambrughi|it|ACM
Roberto Antonelli|it|ACM,ROM
Luca Saudati|it|ACM
Romano Perticone|it|ACM
Carlo Petrini|it|ACM,ROM
Davide Dionigi|it|ACM,NAP
Angelo Paina|it|ACM
Giuliano Fortunato|it|ACM
Andrea Icardi|it|ACM
Andrea Manzo|it|ACM
Christian Lantignotti|it|ACM
Massimo Orlando|it|ACM,JUV
Harvey Esajas|nl|ACM
Gabriele Aldegani|it|ACM
Luigi Maldera|it|ACM
Mario Bortolazzi|it|ACM
Walter De Vecchi|it|ACM,NAP
Giorgio Braglia|it|ACM,NAP,ROM
Omar Torri|it|ACM
Iván Peñaranda|es|ACM
Alessandro Budel|it|ACM
Manuel Iori|it|ACM
Enrico Lanzi|it|ACM
Juan Mauri|ar|ACM
Marco Pinato|it|ACM
Adrian Clarke|gb-eng|ARS
David Price|gb-eng|ARS
Brian Chambers|gb-eng|ARS
Brian Sparrow|gb-eng|ARS
Alex Bailey|gb-eng|ARS
Brendon Batson|gb-eng|ARS
Graham Horn|gb-eng|ARS
Stefan Malz|de|ARS
James Dunne|gb-eng|ARS
Paul Rodgers|gb-eng|ARS
Steve Williams|gb-eng|ARS
Jeffrey Monakana|gb-eng|ARS
Sam Oji|gb-eng|ARS
Moses Barnett|gb-eng|ARS
Steve Ball|gb-eng|ARS
Stuart Young|gb-eng|ARS
Michael Black|gb-eng|ARS
Philip Roberts|gb-eng|ARS
Terry Burton|gb-eng|ARS
Tommy Black|gb-eng|ARS
Mike Everitt|gb-eng|ARS
Tommy Caton|gb-eng|ARS,MCI
Gordon Ferry|gb-eng|ARS
Christophe Robert|fr|ASM
Djibril Diawara|fr|ASM
Maboula Ali Lukunku|fr|ASM|Ali Lukunku
Steve Pinau|fr|ASM
Benjamin Clément|fr|ASM
Kévin Diaz|fr|ASM
Yannick Baret|fr|ASM
Éric Marester|fr|ASM|Eric Marester
Raúl Nogués|ar|ASM
Jimmy Algerino|fr|ASM,PSG
Philippe Raschke|fr|ASM
Yvan Erichot|fr|ASM
Raphaël Diarra|fr|ASM
Zvonko Kurbos|de,fr|ASM|Tony Kurbos
Aadil Assana|fr|ASM
Jérôme Phojo|fr|ASM
Sékou Berthé|fr|ASM
Alexis Allart|fr|ASM
Uwe Krause|de|ASM
Álvaro Baigorri|es|ATM
Aitor Núñez|es|ATM
Vitor Huvos|br|ATM
Paco Casal|uy|ATM
Antonio Moreno|es|ATM
Tomás González Rivera|es|ATM
Alberto Sansimena Chamorro|es|ATM|Alberto 'Tete' Sansimena Chamorro
Paulino Martínez Soria|es|ATM
Juan José Rubio|es|ATM
Marcos Márquez|es|ATM
Francisco Regalón|es|ATM
David Fernández Cortázar|es|ATM
Enrique Morán|es|ATM,BAR
Júlio Regufe Alves|pt|ATM
Pizo Gómez|es|ATM
Carlos Llorens|es|ATM
Luís Filipe|pt|ATM
José Ignacio Soler|es|ATM
Francisco Aguilar Fernández|es|ATM
Sebastián Gallegos|uy|ATM
Elías Molina|es|ATM
Joaquín|es|ATM
Triguinho|br|BAR
Elvis Onyema|es|BAR
Joan Josep Estella Salas|es|BAR|Juan José Estella
Manuel Pérez Rodrigo|es|BAR
Santiago Castro|es|BAR
Genís García Junyent|es|BAR
Alejandro Sánchez Benítez|es|BAR
Seyit Cem Unsal|tr|BAR|Seyit Cem Ünsal
Javier Oliete|es|BAR
Juan José Carricondo|es|BAR
Severino Vasconcelos|br|BAR
Josep Setvalls i Morera|es|BAR
Ramon ALFONSEDA|es|BAR|Ramon Alfonseda
José María Cela|es|BAR
Carlos Pellicer Vázquez|es|BAR
Sergio Ayala|es|BAR
Francis Cagigao|es|BAR
Frederic Löhe|de|BMG
Matthias Hagner|de|BMG,SGE,VFB||DFB
Taifour Diane||BMG,LEV|Taifour Diané
Benjamin Baltes|de|BMG
Marcel Ketelaer|de|BMG,HSV
Tim Heubach|de|BMG
Lars Leese|de|BMG,LEV
Fritz Pliska|de|BMG,S04|||BMG,LEV
Joachim Stadler|de|BMG||DFB
Rudi Gores|de|BMG
Manfred Ritschel|de|BVB,S04
Robert Nikolic|de|BVB
Thomas Franck|de|BVB
Michael Lusch|de|BVB||DFB
Leandro de Deus Santos|br|BVB
Berkant Güner|de|BVB
Luca Unbehaun|de|BVB
Christopher Kullmann|de|BVB
Sead Kapetanović||BVB,WOB
Gerd Roggensack|de|BVB|||WOB
Fred Schaub|de|BVB,SGE
Martin Driller|de|BVB
Michael Ratajczak|de|BVB
Werner Weist|de|BVB,SVW
Reinhold Wosab|de|BVB||DFB
Malte Metzelder|de|BVB
Bodo Schmidt|de|BVB
Daniel Simmes|de|BVB
Theo Schneider|de|BVB
Johannes Focher|de|BVB
Tony Godden|gb-eng|CHE
George Adams|gb-eng|CHE
Colin Viljoen|gb-eng|CHE,MCI
Bobby Brown|gb-eng|CHE
Jimmy Aggrey|gb-eng|CHE
Dion Conroy|gb-eng|CHE
Chris Hutchings|gb-eng|CHE
Marco Ambrosio|it|CHE
Gabriele Ambrosetti|it|CHE
Fábio Ferreira|pt|CHE
Valerio Di Cesare|it|CHE
Micky Hazard|gb-eng|CHE,TOT
Paul Furlong|gb-eng|CHE
Ryan Kavuma-McQueen|gb-eng|CHE
Bertram Beierlorzer|de|FCB,VFB||DFB
Paul Thomik|de|FCB|Paweł Thomik
Marco Grimm|de|FCB,VFB||DFB
Robert Dekeyser|de|FCB
Franz Gerber|de|FCB
Matthias Hamann|de|FCB
Jonas Hummels|de|FCB
Ferdinand Oswald|de|FCB
Georg Bayerer|de|FCB|||FCB
Uğur Tütüneker|tr|FCB
Jörg Bode|de|HSV
Michael Schröder|de|HSV,VFB
Manfred Kastl|de|HSV,LEV,VFB||DFB
Jürgen Hartmann|de|HSV,VFB
Manfred Pohlschmidt|de|HSV,S04
Soner Uysal|de,tr|HSV|||HSV
Sören Bertram|de|HSV
Ole Bjørnmose||HSV,SVW||DFB
Andreas Zeyer|de|HSV
Klaus Zaczyk|de|HSV||DFB
Detlev Dammeier|de|HSV,WOB
Hans Lang|de|HSV|||HSV
Törles Knöll|de|HSV
Mahmut Yılmaz|de|HSV
Steven Lewerenz|de|HSV,RBL
Matthias Holst|de|HSV
Morten Behrens|de|HSV
Marcus Marin|de|HSV
Giovanni Bia|it|INT,NAP
Giorgio Mariani|it|INT,NAP
Renan Wagner|br|INT
Massimo Ciocci|it|INT
Corrado Colombo|it|INT
Simone Pasa|it|INT
Alessandro Sgrigna|it|INT
Marco Fortin|it|INT
Sergio Girardi|it|INT
Damiano Quintieri|it|INT
Fausto Pizzi|it|INT,NAP
Adriano Fedele|it|INT
Angelo Orlando|it|INT
Alberto Quadri|it|INT
Antonio Tempestilli|it|INT,ROM
Enrico Cucchi|it|INT
Corrado Verdelli|it|INT
Silvano Fontolan|it|INT
Rosario Di Vincenzo|it|INT
Roberto Floriano|it|INT
Giovanni Ferretti|it|INT
Mauro Milanese|it|INT,NAP
Marco Modolo|it|INT
Marcello Montanari|it|INT
Maximiliano Uggè|it|INT
Michele Rocca|it|INT
Andrea Rossi|it|JUV
Giorgio Mastropasqua|it|JUV
Fabio Bonci|it|JUV
Domenico Maggiora|it|JUV,ROM
Matteo Liviero|it|JUV
Manuel Fischnaller|it|JUV
Adriano Bonaiuti|it|JUV
Guido Onor|it|JUV
Luigi Lavecchia|it|JUV
Fausto Landini|it|JUV,ROM
Giovanni Bartolucci|it|JUV
Carlo Volpi|it|JUV
Giuliano Musiello|it|JUV,ROM
Alessandro Frara|it|JUV
Giovanni Koetting|it|JUV
Marco Pacione|it|JUV
César Pellegrín|uy|JUV
Fabio Marangon|it|JUV
Salvatore D'Elia|it|JUV
Eric Lanini|it|JUV
Sergio Buenacasa|es|JUV
Kévin Monzialo|fr|JUV
Mattia Del Favero|it|JUV
Sebastian Helbig|de|LEV
Hüzeyfe Doğan|de|LEV
Dirk Lottner|de|LEV
Torben Hoffmann|de|LEV,SGE
Stephan Hanke|de|LEV||DFB
Özkan Koçtürk|de|LEV
Marcus Feinbier|de|LEV
Werner Görts|de|LEV,SVW
Abdullah Keseroğlu|de|LEV
Julian Riedel|de|LEV
Kolja Pusch|de|LEV
Berkay Dabanlı|de|LEV
Rudolf Wojtowicz|pl|LEV
Lukas Boeder|de|LEV
Jakub Bednarczyk|pl|LEV
Harald Klose|de|LEV,S04
Ray Putterill|gb-eng|LIV
Steven Irwin|gb-eng|LIV
Hughie McAuley|gb-eng|LIV
Nick Tanner|gb-eng|LIV
Jamie Cassidy|gb-eng|LIV
Neil Edwards|gb-eng|LIV
James Smith|gb-eng|LIV
Frankie Lane|gb-eng|LIV
Ian Foster|gb-eng|LIV
Alan Harper|gb-eng|LIV,MCI
Adam Lewis|gb-eng|LIV
Thomas Hill|gb-eng|LIV
Matty Virtue|gb-eng|LIV
Herbie Kane|gb-eng|LIV
Yusuf Mersin|tr|LIV
Kevin Reeves|gb-eng|MCI
Mick Docherty|gb-eng|MCI
Alioune Touré|fr|MCI,PSG
Ian Mellor|gb-eng|MCI
Richard Dryden|gb-eng|MCI
Danny Hoekman|nl|MCI
Richard Edghill|gb-eng|MCI
Tony Towers|gb-eng|MCI
Paul Simpson|gb-eng|MCI
Antoni Sarcevic|gb-eng|MCI
Trevor Morley|gb-eng|MCI
Dave Wagstaffe|gb-eng|MCI
David Oldfield|gb-eng|MCI
George Evans|gb-eng|MCI
Wallyson Mallmann|de|MCI
Imre Varadi|gb-eng|MCI
Curtis Obeng|gb-eng|MCI
Christian Negouai|fr|MCI
Michel Vonk|nl|MCI
Barney Daniels|gb-eng|MCI,MUN
Ged Brannan|gb-eng|MCI
George Heslop|gb-eng|MCI
Mathias Bossaerts|be|MCI
Demeaco Duhaney|gb-eng|MCI
Ashley Smith-Brown|gb-eng|MCI
John Cunliffe|gb-eng|MUN
Floribert N'Galula|be|MUN
Chris McGrath||MUN,TOT
David Bradley|gb-eng|MUN
Arnie Sidebottom|gb-eng|MUN
Gary Woods|gb-eng|MUN
Bobby Noble|gb-eng|MUN
Ken Ayres|gb-eng|MUN
Neil Wood|gb-eng|MUN
Paul Bielby|gb-eng|MUN
Ashley Westwood|gb-eng|MUN
Michele Fornasier|it|MUN
Alan Foggon|gb-eng|MUN
Gaetano Fontana|it|NAP
Tebaldo Bigliardi|it|NAP
Carmelo Imbriani|it|NAP
Emanuele Pesaresi|it|NAP
Gaetano Troja|it|NAP
Andrea Mazzarani|it|NAP
Fabio Enzo|it|NAP,ROM
Luca Palmiero|it|NAP
Roberto Filippi|it|NAP
Vincenzo Montefusco|it|NAP
Francesco Montervino|it|NAP
Pierluigi Brivio|it|NAP
Emanuele Manitta|it|NAP
Roberto Policano|it|NAP,ROM
Maurizio D’Angelo|it|NAP|Maurizio D'Angelo
Giorgio Bresciani|it|NAP
Costanzo Celestini|it|NAP
Florian Makhedjouf|fr|PSG
Nicolas Laspalles|fr|PSG
Manuel Abreu|fr,pt|PSG
Kévin Rimane|fr|PSG
Samir Amirèche|fr|PSG
Didier Martel|fr|PSG
Jean-Hugues Ateba|fr|PSG
Jean-Yves M'voto|fr|PSG|Jean-Yves Mvoto
Roli Pereira de Sa|fr|PSG
Claude Arribas|fr|PSG
Gustavo Hebling|br|PSG
Emmanuel Dorado|fr|PSG
Stéphane Pichot|fr|PSG
Joscha Wosz|de|RBL
Jürgen Rische|de|RBL,WOB||DFB
Robert Wulnikowski|de|RBL,S04
Adrian Mrowiec|pl|RBL
Clemens Fandrich|de|RBL
Jeremy Karikari|de|RBL,VFB
Sebastian Heidinger|de|RBL|||RBL
Alexander Sorge|de|RBL
Esteban Gutiérrez Fernández|es|RMA
Melinho|br|RMA
Raúl Valbuena|es|RMA
Carlos Manuel da Silva Cunha|pt|RMA
Joaquín Enrique Valerio|es|RMA
José Luis Borja Alarcón|es|RMA
Borja Pérez|es|RMA
José Luis Morales|es|RMA|Kaleb Morales Gonzalez
Ángel Herrero Morales|es|RMA
José María Salmerón|es|RMA
Pascual Babiloni|es|RMA
Francisco José Rodríguez Gaitán|es|RMA
Daniel Suárez García-Osorio|es|RMA
Mink Peeters|nl|RMA
Daniele Magliocchetti|it|ROM
Ezio Sella|it|ROM
Davide Bombardini|it|ROM
Luigi Garzja|it|ROM
Sergio Ferrari|it|ROM
Lorenzo Stovini|it|ROM
Giuliano Taccola|it|ROM
Sandro Tovalieri|it|ROM
Raffaele De Martino|it|ROM
Mauro Sandreani|it|ROM
Michele Nappi|it|ROM
Buru|br|ROM
Simone Sini|it|ROM
Daniele De Vezze|it|ROM
Walter Sabatini|it|ROM
Raffaele De Vita|it|ROM
Francesco Carpenetti|it|ROM
Stefano Pellegrini|it|ROM
Umberto Eusepi|it|ROM
Gianluca Galasso|it|ROM
Antonio Comi|it|ROM
Andrea Conti|it|ROM
Babù|br|ROM
Fabrizio Grillo|it|ROM
Alexsandro da Silva Batista|br|ROM
Andrea Giallombardo|it|ROM
Saliou Lassissi|fr|ROM
Marciel Silva da Silva|br|ROM|Marciel
Matías Nani|ar|ROM
Vicente Besuijen|nl|ROM
Gianluca Freddi|it|ROM
Ünal Alpuğan|de|S04
Stefan Blank|de|S04,SVW,VFB
Karl Barufka|de|S04,VFB||DFB
Andreas Wiegel|de|S04
Martin Spanring|de|S04,VFB
Felix Schröter|de|S04
Willi Landgraf|de|S04
Kai Hesse|de|S04
Frank Hartmann|de|S04||DFB
Jonas Carls|de|S04
Marc Lorenz|de|S04
Klaus Scheer|de|S04||DFB
Josef Elting|de|S04
Ernst Poertgen|de|S04||DFB
Matthias Becker|de|SGE,VFB
Hermann Lindemann|de|SGE|||BVB
Bakary Diakité|de|SGE
Dieter Schlindwein|de|SGE,SVW||DFB
Thomas Ernst|de|SGE,VFB
Joel Gerezgiher|de|SGE
Heribert Bruchhagen|de|SGE
Yanni Regäsel|de|SGE
Harald Karger|de|SGE
István Sztani||SGE|István Sztáni||VFB
Josef Kaczor|de|SGE|Jupp Kaczor
Gert Trinklein|de|SGE||DFB
Yannick Stark|de|SGE
Maximilian Heidenreich|de|SGE,WOB
Oscar Corrochano|de|SGE|||SGE
Franciel Hengemühle|br|SGE
Marco Gebhardt|de|SGE
Markus Kreuz|de|SGE
Bernd Schmidt|de|SVW
Florian Mohr|de|SVW
Francis Banecki|de|SVW
Patrice Čović|hr|SVW
Karim Coulibaly|de|SVW
Josef Müller|de|SVW|||SVW
Willi Schröder|de|SVW||DFB
Lars Unger|de|SVW
Theo Klöckner|de|SVW||DFB
Lukas Fröde|de|SVW
Uwe Erkenbrecher|de|SVW|||WOB
Nico-Stéphàno Pellatz|de|SVW|Nico Pellatz
Dieter Zembski|de|SVW
Cimo Röcker|de|SVW
Dennis Bond|gb-eng|TOT
Dean Parrett|gb-eng|TOT
Joe Martin|gb-eng|TOT
Richard Cooke|gb-eng|TOT
Phil Beal|gb-eng|TOT
Troy Archibald-Henville|gb-eng|TOT
Mark Wright|gb-eng|TOT
Wayne Cegielski||TOT,VFB
Andy Gray|gb-eng|TOT
Cameron Lancaster|gb-eng|TOT
George Marsh|gb-eng|TOT
Günter Seibold|de|VFB||DFB
Walter Kelsch|de|VFB
Rainer Schütterle|de|VFB
Eberhard Trautner|de|VFB
Andreas Ivan|de|VFB
Berkan Afşarlı|de|VFB
Angelo Vaccaro|de|VFB
Mete Çelik|tr|VFB
Dieter Schwemmle|de|VFB
Kağan Söylemezgiller|de,tr|VFB
Thomas Kempe|de|VFB
Sebastian Enderle|de|VFB
Christian Haas|de|VFB
Sascha Maier|de|VFB
Heinz Stickel|de|VFB
Marvin Braun|de|VFB
Moritz Kuhn|de|VFB
Tobias Rathgeb|de|VFB|||VFB
Antonis Aidonis|de|VFB
Danny Galm|de|VFB|||FCB
Mike Könnecke|de|WOB
Noah Korczowski|de|WOB
Pablo Quatrocchi|ar|WOB
Sergej Evljuskin|de|WOB
Bjarne Thoelke|de|WOB
Vitus Nagorny|de|WOB
Marino Biliškov|hr|WOB
Waldemar Kryger|pl|WOB
Hendrik Hansen|de|WOB
Dennis Kempe|de|WOB
Frank Greiner|de|WOB||DFB
Kevin Wolze|de|WOB
Aaron Zehnter|de|WOB
Karl Höger|de||||HSV,SVW
Fritz Langner|de||||BMG,S04,SVW
Wolf Werner|de||||BMG,FCB,SVW
Richard Girulatis|de||||HSV
Peter Knäbel|de||||HSV
Gerd-Volker Schock|de||||HSV
Horst Franz|de||||BVB,S04
Hans Schmidt|de||||BVB,S04
Helmut Schulte|de||||S04
Fritz Fuchs|de||||BMG
Bernhard Lippert|de||||SGE
Klaus Schmidt|||||ASM,SGE
Max Schäfer|de||||FCB
Rainer Ulrich|de||||FCB,VFB
Ilija Aračić|hr||||VFB
Roland Koch|de||||VFB
Chima Onyeike|nl||||VFB
Bertrand Reuzeau|fr||||PSG
Manfred Rummel|de|||DFB|LEV
Ferdinand Fabra|de||||BVB
August Gottschalk|de|||DFB
Helmut Hilpert|de|||DFB
Roland Gerber|de|||DFB
Otto Luttrop|de|||DFB
Jarzinho Malanga|de|||DFB
Herbert Pohl|de|||DFB
Georg Köhl|de|||DFB
Markus Kranz|de|||DFB
Ferdinand Wenauer|de|||DFB
Tasso Wild|de|||DFB
Josef Schmitt|de|||DFB`.split('\n').map((l,i)=>{const sp=x=>x?x.split(','):[],[n,na,cl,al,po,tr]=l.split('|');return{id:1e5+i,n,nats:sp(na),cl:sp(cl),po:sp(po),tr:sp(tr),al:[...nameAlts(n),...(al?al.split('/').flatMap(nameAlts):[])]}});
