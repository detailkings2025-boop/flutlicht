// ===== Sammelkarten für den Draft-Bereich =====
// Jede Karte ist ein eigener Spieler-Eintrag mit eigener Nummer ab 10000. Sie liegen hinter PLAYERS (über den Prototyp),
// damit Simulation, Aufstellung und Chemie sie wie normale Spieler finden, das Quiz und die Minispiele sie aber nie sehen.
// Zu jedem neuen Event gehören auch eigene Karten von Spielern, die EA nicht hat: js/data/eigen.js.
// Neue Events einfach unten ergänzen: d = Muster (siehe js/karte.js), von, bis, Karten als "Name|Wert|Position".
const FCW={'Mesut Özil':91,'Luis Suárez':90,'Kylian Mbappé':91,'Erling Haaland':91,'Rodri':90,'Ousmane Dembélé':90,'Vitinha':90,'Harry Kane':90,'Michael Olise':90,'Pedri':90,'Lamine Yamal':90,'Thibaut Courtois':90};
const EVENTS=[
 {id:'th',d:'blitz',n:'Thunderstruck',c1:'#3b2b8f',c2:'#8fd0ff',von:'2026-11-20',bis:'2026-12-04',k:`Ronaldo Nazário|95
Garrincha|94
Zlatan Ibrahimović|92
Carlos Alberto|92
Oliver Kahn|92
Homare Sawa|92
Vitinha|92
Emilio Butragueño|91
Rivellino|91
Gabriel Magalhães|91
Claudia Pina|91|||f5mkj
Laurent Blanc|90|ZDM
Eric Cantona|90
Giorgio Chiellini|90
Pavel Nedvěd|90|LM
Mohamed Salah|90
Virgil van Dijk|90
Frenkie de Jong|90
Vinícius Júnior|90
Kenan Yıldız|90
Bum-kun Cha|89
Selma Bacha|89|||f5ozu
Enzo Fernández|89
Estêvão|89|||f1n67
Abdukodir Khusanov|89|||f5xrb
Clara Mateo|88|||f59kx
Lena Oberdorf|88|||f5bwt
Julián Quiñones|88|||f5103
Álvaro Carreras|88
Kessya Bussy|88|||f5odc
Malik Tillman|88|||f5i6t
Maximiliano Araújo|87|||f5gm9
Alexis Claude-Maurice|87|||f52gt
Jordan Teze|87|||f597f
Domenico Berardi|87|||f4irb
Jhon Durán|87|||f5apw
Leroy Sané|87
Adam Wharton|87|||f5k14
Julien Duranville|86|||f5m8p
Mario Götze|86
Ruben Kluivert|86|||f5m8m
Orbelín Pineda|86|||f4ta6
Jonathan Ikoné|86|||f5110
Thierry Correia|86|||f5b88
Lamine Yamal|92
Harry Kane|91
Caroline Graham Hansen|90|||f4v8e
Mariona|90|||f533c
Bruno Fernandes|90
Nico Schlotterbeck|89
Warren Zaïre-Emery|89|RV
Ibañez|88|||f5as9
Elena Julve|88|||f5u03
Fiamma Benítez|87|||f5ty6
Christian Pulisic|87|ST
Micky van de Ven|87|||f5o1x
Gabriel Silva|86|||f5t7g
Curtis Jones|86|||f572a
Janou Levels|86|||f5osh
Mia Hamm|94
George Best|92
Caroline Seger|92
Alessandro Nesta|91
Sócrates|91
Gabriel Batistuta|90
Manuel Neuer|86
Kevin Schade|86|LF`},
 {id:'ww',d:'eis',n:'Winter Wildcards',c1:'#0f5f6b',c2:'#dffbff',von:'2026-12-18',bis:'2027-01-01',k:`Pelé|96|ZOM
Franz Beckenbauer|94
Ruud Gullit|93
Eusébio|93|LF
Iker Casillas|91
Kelly Smith|91
Franck Ribéry|90|LM
Blaise Matuidi|89|ZDM
Park Ji-sung|89|LM
Enzo Francescoli|89|ST
Guti|87
Jamal Musiala|91|ST
Khvicha Kvaratskhelia|91
William Saliba|90
N'Golo Kanté|90
Debinha|90|||f4v2l
Nicolò Barella|89
Lauren Hemp|89|||f5ib4
Adrien Rabiot|89|ZIV
Dan Burn|88|ST
Guro Reiten|88|LF||f4vej
Zion Suzuki|87|||f5hil
Rosa Márquez|86|||f5mik
Marcos Acuña|86|||f4t3i
Diego Maradona|96
Paolo Maldini|94|ZIV
Andrés Iniesta|93
Alex Morgan|92
Lilian Thuram|91|ZIV
Jairzinho|91|ST
Abédi Pelé|91|ST
Wesley Sneijder|90
Louisa Nécib|89
Rodri|92
Ewa Pajor|91|LF||f56ly
Willian Pacho|90
Bradley Barcola|90|ST
Dayot Upamecano|90|ZDM
Lautaro Martínez|89|ZOM
Nico Paz|89|ST||f5ydy
Ángel Di María|88
Diogo Costa|88|||f5101
Ona Batlle|88|LV||f5fjw
Rúben Dias|88
Theo Hernández|87|ZM
Victor Osimhen|87
Alex Pfeiffer|86|LF||f1ie2
Ângelo|86|ZOM||f5uil
Kyle Walker|86
Uli Hoeneß|89
João Pedro|88
Sandro Tonali|88|RV
Antoine Griezmann|88|ZOM
Ben Chilwell|87|||f4xgg
Bradley Halliday|86|||f4pcb
Matt Freese|86|||f5az6
Noel|86|||f5o2y
Rodrigo De Paul|86|LF||f4k20
Pablo Aimar|89
Nico O'Reilly|88|ZDM
Éverton Ribeiro|87|||f3vob
Oli McBurnie|87|||f4prz
Koni De Winter|86|||f5p2m
Joe Snowdon|86|||f5n6k
José María Gutiérrez|87|ZOM
Hakim Ziyech|86|RF`},
 {id:'rr',d:'riot',n:'Running Riot',c1:'#7d1420',c2:'#ffb35c',von:'2027-01-01',bis:'2027-01-08',k:`Raphinha|91|ST|94,89,91,90,60,81
Waldemar Anton|90|ZIV|81,53,74,73,91,91
Niclas Füllkrug|90|ST|84,93,85,91,67,93
Pascal Groß|90|ZDM|83,85,93,90,84,85
Marquinhos|90|ZIV|81,60,78,77,92,87
Elliot Anderson|88|ZDM
Joshua Kimmich|89|ZDM
Donyell Malen|89|ST
Florian Wirtz|89|ZOM
Julian Brandt|88|ZM
Ezri Konsa|88|ZIV
Gift Orban|88|||f5v30
Fermín López|88|ZOM
Arda Güler|87|RM
Rúben Neves|87|||f4t2d
Florian Thauvin|88|RF||f4e5m
Yassir Zabiri|91||93,91,84,91,48,82|f1lmy
Ellie Carpenter|90||90,56,84,83,88,89|f557i
Yui Hasegawa|90||85,76,90,90,87,80|f59om
Lassine Sinayoko|89|||f5dsy
Salma Paralluelo|89|||f5rvg
Amine Gouiri|88|||f55rl
Felicia Schröder|88|||f1tso
Ella Peddemors|88|ZM||f1msp
Álvaro Valles|87|||f5abl
Bernadette Amani|87|||f5xd3
Selen Altunkulak|86|LM||f5rag
Gabriel Sara|86|||f5srv
Océane Hurtré|86|LF||f5qu5
Rosa Otermín|86|||f5tx1
Kenneth Taylor|86|||f5grl
Derry Scherhant|87|LF||f5s3t
Ivan Toney|87|||f4jr8
James Trafford|86|||f5mzb`},
 // Eigenes Dauer-Event: läuft nie ab, ist aber fast nie zu ziehen (Chancen in GOATC)
 {id:'goat',d:'goat',im:1,n:'The GOATs',c1:'#050505',c2:'#ffd24a',von:'2027-01-01',bis:'2099-12-31',k:`Lionel Messi|99|RF|93,97,99,99,43,76
Cristiano Ronaldo|99|ST|97,99,89,97,46,96
Manuel Neuer|99|TW|98,95,99,99,72,98`},
 {id:'dfg',d:'ruhm',n:'Destined for Glory',c1:'#06402a',c2:'#ffe08a',von:'2026-09-25',bis:'2026-10-09',k:`Andrei Rațiu|85|||f5bhh
Saud Abdulhamid|85|||f5acg
Nuno Mendes|89
Ezri Konsa|86
Yann Aurel Bisseck|85|||f56iw
Kika Nazareth|86|||f5m1r
Joey Veerman|85|||f5fat
Jauregizar|85|||f5zqs
Orkun Kökçü|86|||f57ot
Pernille Harder|88|||f5k2f
Morgan Rogers|87
Kylian Mbappé|91
Alexander Isak|88
Deniz Undav|87
Pierre-Emerick Aubameyang|86
Renato Veiga|84|||f5vci
Davide Frattesi|84|||f551b
Antonio Nusa|85
Dayot Upamecano|89
Jakub Kiwior|86|||f5p0d
Marc Cucurella|88
Charlie Cresswell|85|LV||f5g2x
Robin Gosens|85
Weston McKennie|85|ZDM
Mateus Fernandes|85|||f5szt
Ibrahim Maza|85|||f5w7p
Nico Paz|87|||f5ydy
Bryan Mbeumo|86
Kadidiatou Diani|88|RF||f4vfl
Linda Caicedo|87|||f5url
Anthony Gordon|86|||f57h0
Erling Haaland|91
Ademola Lookman|86|||f4y5v
Tarciane|84|||f5w01
Maghnes Akliouche|85|||f5oda
Gonçalo Ramos|84`},
 {id:'ow',d:'otw',n:'Ones to Watch',c1:'#160b02',c2:'#ff9a2e',von:'2026-09-17',bis:'2026-10-22',k:`Ousmane Diomande|83|||f5sqr
Ayyoub Bouaddi|83|||f5z79
Rodrigo Mora|83|||f1kbp
Savinho|83|||f5snd
Pedro Gonçalves|83|||f55x2
Crysencio Summerville|83|||f5eeq
Maxence Lacroix|83|||f58bn
Luka Vušković|83|||f5wc8
Mika Mármol|83|||f5pdc
Djed Spence|83|||f581i
Elliot Anderson|84
Youri Tielemans|85|||f4myx
Elisa Senß|83|||f5oi3
Rodrigo Zalazar|83|||f5dyp
Karim Adeyemi|83
Yan Diomande|84
Lee Kang-in|83|||f583o
Christos Tzolis|83|||f5i9g
Ferran Torres|84|LF
Nicole Anyomi|84|||f5ofn
Selina Cerci|84|||f5oht`},
 {id:'fs',d:'zuk',n:'Future Stars',c1:'#b3127c',c2:'#7df3ff',von:'2026-10-09',bis:'2026-10-23',k:`Robin Risser|85|||f5tta
Jacobo Ramón|87|||f1ira
Jon Martín|85|||f5xwp
Myles Lewis-Skelly|88|||f5z3p
Lewis Hall|86|||f5pcf
Laura Blindkilde Brown|85|||f5opx
Tom Bischof|86
Lily Yohannes|86|||f5ygv
Brajan Gruda|84|||f5uck
Josh King|85|||f1ima
Gilberto Mora|87|||f1p9j
Vicky López|90|||f5tg6
Mika Godts|88|||f5jd6
Rio Ngumoha|89|||f1q0o
Yoan Bonny|87|||f5ka5
Julian Hall|87|||f5yn2
Xavi Espart|85|||f1r5z
Claire Hutton|84|||f5ztf
Soumaïla Diabaté|84|ZM||f1lv4
Wieke Kaptein|84|||f5x6l
Divine Mukasa|84|||f1qwz
Othmane Maamma|84|||f5zc6
Arda Okan Kurtulan|84|||f5rqt
Cora Zicai|85|||f5oip
Carlos Espí|85|||f1irb
Will Lankshear|84|||f1m2w
Franculino|84|||f5xwb
Ilhan Fakili|84|||f1joq
Alyssa Thompson|87|RV||f5v0a
Finn Jeltsch|85|||f5z3w
Pubill|89|||f5p9z
Jorrel Hato|85|||f5umq
Nathaniel Brown|87
Kobbie Mainoo|89
Alex Scott|86|||f5lmb
Dro Fernández|85|||f1q8y
Franco Mastantuono|88|ZOM||f5zet
Peio Canales|85|||f1m2n
Rayan|90|RF||f1sfa
Kerim Alajbegović|86|LF||f1ma5
Paris Brunner|88|||f5vim
Merveille Kanjinga|85|||f1nga
Nicolò Tresoldi|86|||f5pxr
Gisele Thompson|87|||f5w1p
Mimi Van Zanten|84|||f1s2d
Manu Duah|84|||f1nsn
Tate Johnson|84|||f1nfv
Johan Manzambi|85|||f5xhy
Milton Delgado|84|||f1jk6
Riley Jackson|84|||f5y81
Mathias de Amorim|84|||f5ycz
Niko Tsakiris|84|||f5pna
Julio César Enciso|85|||f5h3e
Assane Diao|84|||f5wfw
William Gomes|84|||f1nft
Kat Rader|84|||f1s2i
Flávio Gonçalves|84|LM||f1s04
Pietra Tordin|84|||f1mwe`},
 {id:'us',d:'grusel',n:'Ultimate Scream',c1:'#150a24',c2:'#9dff3c',von:'2026-10-23',bis:'2026-11-06',k:`Dominik Szoboszlai|88|RV
Fabinho|87|ZIV||f4hnf
Geoffrey Kondogbia|86|ZIV||f4bfz
Taylor Flint|85|ZIV||f5qbc
Junior Alonso|85|LV||f4q0h
Castello Lukeba|85
Tahith Chong|85|ZM||f506e
Corentin Tolisso|86|ZOM||f4pib
Raphinha|90|ZOM
Hakan Çalhanoğlu|86|ZOM
Cole Palmer|87|RF
Selina Vobian|86|LM||f5tr3
Cristiano Ronaldo|89|LF
Salma Paralluelo|88|ST||f5rvg
Jaap Stam|88|ZDM
Gianfranco Zola|89|ZOM
Mario Mandžukić|87|LF
Héctor Bellerín|85|||f4d7n
Emre Mor|85|||f4yfc
Nick Woltemade|85
Federico Valverde|88|RV
James Garner|86|RV||f5809
Ana-Maria Crnogorčević|85|RV||f5rik
Scott McTominay|88|ZDM
Pathé Ciss|85|||f5dka
Michael Olise|91|ZOM
Ivan Perišić|86|ZOM
Julian Ryerson|86|RM
Lionel Messi|90|RF
Sveindís Jane Jónsdóttir|86|RF||f5pjk
Mohamed Amoura|85|LF||f5o8p
Khvicha Kvaratskhelia|89|ST
Matheus Cunha|87|ST||f55df
Laura Pérez|85|ST||f5wsr
Simone Laudehr|89|RM
Ricardo Quaresma|87|LF
David Ginola|90|ST
Jonny|85|||f4idz
Ethan Ampadu|85|||f51w7
Tijjani Reijnders|85|||f55oe
Lea Schüller|86|ZOM||f58i6
Hannibal|84|ZOM||f5j7f
Martín Ojeda|84|||f55rc
Nicolas Pépé|84|ST||f4ugu
Jeppe Tverskov|83|ZIV||f4sw3
Jill Scott|87|ZIV
Juan Sebastián Verón|87
Enzo Le Fée|86|LM||f5a32
Said El Mala|85|ST`},
 {id:'rk',d:'ko',n:'Road to the Knockouts',c1:'#0a1f8a',c2:'#cfe0ff',von:'2026-11-06',bis:'2026-11-13',k:`Senne Lammens|86|||f5glv
Marcos Llorente|88|||f4ui9
Diogo Travassos|85|||f5zvd
Alessandro Bastoni|88
Matthias Ginter|86
Fikayo Tomori|86|||f4zlg
Cristian Romero|85
Maxim De Cuyper|86|||f5e1j
Ryan Gravenberch|88
Yui Hasegawa|89|||f59om
Pedri|91
André-Franck Zambo Anguissa|86|||f4vc4
Gabri Veiga|85|||f5jmx
Lamine Camara|85|||f5waq
Aitana Bonmatí|90|||f56gz
Géraldine Reuteler|86|||f5ofc
Andreia Jacinto|86|||f5m1f
Jude Bellingham|91
Francisco Conceição|87|||f5lfe
Matías Soulé|85|||f5p0f
Younes Taha|85|||f5wii
Sakina Karchaoui|88|RM||f50am
Timothy Weah|85|||f56c8
Ousmane Dembélé|91|RF
Luis Díaz|90
Alyssa Thompson|87|||f5v0a
Jérémy Doku|87
Rafael Leão|87
Tabitha Chawinga|89|||f5yob
Romelu Lukaku|87
Tiago Djaló|84|||f5epf
Riccardo Calafiori|86
Aleix García|85
Ethan Nwaneri|85|||f5tq7
Emiliano Buendía|84|||f4uia
Brian Brobbey|85|||f5eaq
Loïs Openda|85|||f57y4`},
 {id:'hf',d:'hof',n:'Hall of FUT',c1:'#5a0f22',c2:'#ffcfb0',von:'2026-11-13',bis:'2026-11-20',k:`Hulk|90
Theo Walcott|90
David Luiz|89
Antonio Valencia|89
Alexandre Pato|88
Mario Balotelli|88
Seydou Doumbia|88
Marouane Fellaini|88
Fredy Guarín|88
Giovani dos Santos|87
Micah Richards|87
Jakub Błaszczykowski|87|RM
Gervinho|87
Adebayo Akinfenwa|86
Eljero Elia|86
Emmanuel Emenike|86
Víctor Ibarbo|86
Miguel Layún|86
Loïc Rémy|86
Alessandro Florenzi|87
Aiden McGeady|86`},
 {id:'pl',d:'pro',n:'FC Pro Live',c1:'#10161c',c2:'#35e6ff',von:'2026-11-27',bis:'2026-12-04',k:`Alessandro Longoni|71|||f1v0p
Abdoul Koné|72|||f1jqy
Nasser Al Dawsari|72|ZDM||f56oi
Cade Cowell|73|||f5au5
Quentin Ndjantou|73|||f1olx
Talles Magno|73|||f5fsr
Yussuf Poulsen|73
Shaqueel van Persie|73|||f1rj1
Marcus Bettinelli|72|||f4dli
Nosa Edward Obaretin|71|||f1kk0
Antonio Vergara|72|||f5xia
Alysson|73|||f1s0o
Tidiam Gomis|72|||f5yjx
Hamza Abdelkarim|73|||f1ufu
Tim Parker|73|||f4v03
Felipe Andrade|72|||f1opq
Izan González|73|||f1sfx
Amir Richardson|73|||f5mcc
Abdellah Ouazane|72|||f1rvp
Ianis Stoica|72|||f5bbn
Emerson Negueba|71|||f1s77
Youssoufa Moukoko|73|||f55tt`},
 {id:'bm',d:'pl',n:'Barclaysmen',c1:'#38003c',c2:'#3dffa0',von:'2026-12-04',bis:'2026-12-11',k:`Thierry Henry|92
David Silva|91
Steven Gerrard|91
Wayne Rooney|91
Didier Drogba|90
Rio Ferdinand|90
Fernando Torres|90
Yaya Touré|90
Michael Essien|89
Claude Makélélé|89
Nemanja Vidić|89
Patrick Vieira|89
Edwin van der Sar|89
Morten Gamst Pedersen|89
Daniel Sturridge|89
Carlos Tévez|89
Jermain Defoe|88
Rafael van der Vaart|88
Ledley King|87
Ramires|87
Paul Scholes|89
Jay-Jay Okocha|89
John Arne Riise|89
Ruud van Nistelrooy|89
Dimitar Berbatov|89
Samir Nasri|89
Frank Lampard|88
Eden Hazard|88|LM
Kolo Touré|88
Tugay Kerimoğlu|87
Javier Mascherano|87|ZDM
Dirk Kuyt|87|ZOM
Sami Hyypiä|87
Leighton Baines|87
Vincent Kompany|87
Tim Cahill|87|ST
Ricardo Carvalho|87
Michael Carrick|87|ZM
Robbie Keane|87
Fredrik Ljungberg|87
Cesc Fàbregas|87
Jerzy Dudek|87
Joe Cole|87|ZOM
Peter Crouch|86
Nwankwo Kanu|86
Jamie Carragher|86
Clint Dempsey|85|ZOM`},
 {id:'fd',d:'fest',n:'Festive Showdowns',c1:'#b0101c',c2:'#ffffff',von:'2026-12-11',bis:'2026-12-18',k:`Kai Havertz|88
Amad|86|||f5g20
Vivian|88|||f5bs6
Natan|86|||f5y5d
Andy Diouf|85|||f5r7a
Nicolò Rovella|87|||f5grd
Marcos Leonardo|85|||f5ycl
Borja Mayoral|87|||f4wez
Wesley|85|||f1puy
Andrea Cambiaso|87|||f5jti
Claudio Pizarro|88
Roy Makaay|90`},
 {id:'t1',d:'tw',n:'Team der Woche 1',c1:'#1c1a17',c2:'#f3dc93',von:'2026-09-16',bis:'2026-09-23',k:`Lamine Yamal|91|RM
Melchie Dumornay|89|||f5p62
David Raya|89
Felix Nmecha|86|ZDM
Lucy Bronze|86|||f4vce
Marcus Thuram|86
Esmee Brugts|85|||f5qfe
Matvey Safonov|84|||f55cx
Erëleta Memeti|84|||f5oiq
Amanda Gutierres|83|||f5qje
Álvaro Carreras|83
Gabriel Martinelli|82
Trent Koné-Doherty|80|||f5zp1
Xherdan Shaqiri|80
Franco Mastantuono|80|ZOM||f5zet
José Paradela|80|||f59be
Bruno Damiani|80|||f5w86
Gift Orban|80|||f5v30
Yannik Engelhardt|80|||f5muy
Sven Mijnans|80|||f5glh
Tiago Santos|80|||f5srj
Ianis Stoica|80|||f5bbn
Lewis Dunk|80|||f4a97`},
 {id:'t2',d:'tw',n:'Team der Woche 2',c1:'#1c1a17',c2:'#f3dc93',von:'2026-09-23',bis:'2026-09-30',k:`Michael Olise|91
Raphinha|89|ST
Sophia Wilson|89|||f5npo
Marquinhos|88
Mohamed Salah|88
Antoine Semenyo|86|RM||f5650
Moleiro|84|||f5o04
Corentin Tolisso|84|||f4pib
Vedat Muriqi|83|||f4sm6
Miguel Gutiérrez|83|||f5m21
Lorenzo Palmisani|82|||f5xit
Jonathan David|82|||f57zi
Pascal Groß|81
Olivia Holdt|81|ST||f5us9
Jack Moylan|80|ST||f5m1x
Marco Reus|80
Pablo Rosario|80|||f51fi
Anis Hadj Moussa|80|||f1ikm
Hannes Delcroix|80|||f537k
Chiara Hahn|80|||f5v33
Álvaro Rodríguez|80|||f5u7x
Bella Andersson|80|||f1pwm`},
 {id:'t3',d:'tw',n:'Team der Woche 3',c1:'#1c1a17',c2:'#f3dc93',von:'2026-09-30',bis:'2026-10-07',k:`Temwa Chawinga|90|||f5zw7
Martin Ødegaard|87
Viktor Gyökeres|87
Luka Modrić|86
Ellie Carpenter|86|||f557i
Álex Baena|84|||f5iin
João Félix|84
Michael Kayode|83|||f5yel
Heung-min Son|83
Jaedyn Shaw|82|||f5t4w
Konstantinos Tzolakis|81|||f5evc
Ayase Ueda|80|||f5eki
Zeki Amdouni|80|||f5mnm
Mexx Meerdink|80|||f5qrq
Milan Iloski|80|||f5gyz
Felicia Schröder|80|||f1tso
Shea Charles|80|||f5xhz
Chancel Mbemba|80|||f4iq9
Philipp Mwene|80
Sebastian Berhalter|80|||f5gx1
Danny Namaso|80|||f54wf
Sara Ortega|80|||f5tzd
Henry Martín|80|||f4syf`},
 {id:'t4',d:'tw',n:'Team der Woche 4',c1:'#1c1a17',c2:'#f3dc93',von:'2026-10-07',bis:'2026-10-14',k:`Alexia Putellas|92|||f4vb7
Jude Bellingham|91
Ewa Pajor|90|||f56ly
Gianluigi Donnarumma|90
Debinha|88|||f4v2l
Lauren Hemp|88|||f5ib4
Kevin De Bruyne|86
Robert Lewandowski|85
João Cancelo|85
Omar Marmoush|84|||f5i1v
Milos Kerkez|83|||f5lbg
Janine Sonis|81|||f4vg5
Mariam Toloba|81|||f1pd8
Cornelia Kramer|81|||f1kc6
Troy Parrott|81|||f59qm
Konstantinos Mavropanos|81|||f56q8
Nico Elvedi|81
Ciaron Brown|81|||f5759
Salem Al Dawsari|80|ZM||f4ii2
Annabel Schasching|80|||f5v2z
Cavan Sullivan|80|||f1kzt
Ole Romeny|80|||f5jxm`},
 {id:'t5',d:'tw',n:'Team der Woche 5',c1:'#1c1a17',c2:'#f3dc93',von:'2026-10-14',bis:'2026-10-21',k:`Patri Guijarro|89|||f533d
Alessia Russo|89|||f5jtw
Elliot Anderson|85
Florian Thauvin|84|||f4e5m
Lineth Beerensteyn|84|||f55ql
Isco|84
Ollie Watkins|84
Cristian Romero|84
Christopher Nkunku|82|ZOM
Tijjani Noslin|82|||f5nwh
Melissa Kössler|81|||f5oho
Nicolò Cambiaghi|80|||f5rbz
Jordan Henderson|80|||f3xr3
Carlo Holse|80|||f557s
Sidiki Chérif|80|||f5y3x
Frank Acheampong|80|||f4kd1
Bryan Reynolds|80|||f57ff
Adriel Ba Loua|80|||f4y7w
Marco Rente|80|||f5j1h
André Henrique|80|||f1uud
Samuel Dahl|80|||f5xxg
Jaminton Campaz|80|||f53ti
Pierce Charles|80|||f5van`},
 {id:'t6',d:'tw',n:'Team der Woche 6',c1:'#1c1a17',c2:'#f3dc93',von:'2026-10-21',bis:'2026-10-28',k:`Luis Díaz|89
Lauren James|86|||f5oo1
Antoine Griezmann|85
Yan Diomande|85
Mikel Oyarzabal|85|||f4xku
Jarrod Bowen|84|||f4t4j
Pedro Neto|83|||f5448
Javi Rodríguez|82|||f5zar
Ibrahim Maza|82|||f5w7p
Pauline Bremer|82|||f4unn
Filip Stanković|80|||f5rrr
Oliver Provstgaard|80|||f5pcb
Cecilia Marcos|80|||f5u14
Diego Gómez|80|||f5rry
Aron Dønnum|80|||f53lc
Benjamin Nygren|80|||f57zy
Lassine Sinayoko|80|||f5dsy
Antonio Raimondo|80|||f5rpa
Pablo Rodríguez|80|||f5jxd
Oumar Diakité|80|||f5xve
Alexandre Mendy|80|||f4sgm
Adem Arous|80|||f1qte
Thijs Oosting|80|||f5ioc`},
 {id:'t7',d:'tw',n:'Team der Woche 7',c1:'#1c1a17',c2:'#f3dc93',von:'2026-10-28',bis:'2026-11-04',k:`Kylian Mbappé|92
Gabriel Magalhães|90
Klara Bühl|89|||f5bzq
Georgia Stanway|87|ZM||f57t8
Victor Osimhen|86
Sergej Milinković-Savić|85|||f4sq0
Paulina Dudek|83|||f5odw
Leonardo Balerdi|83|||f57df
Andrej Kramarić|83
Amalie Vangsgaard|82|||f5uq3
Berenguer|81|||f4trl
Nicolas Jackson|81
Fernando Muslera|80|||f3wta
James Hill|80|||f5bqk
Sebastian Szymański|80|||f522t
Wael Mohya|80|||f1q2u
Natasha Flint|80|||f5onj
João Guilherme|80|||f1v88
Mathys Tel|80|LF
Tasos Douvikas|80|||f5lra
Vladyslav Vanat|80|||f5tit
Richard Kone|80|||f5zxt
Kristian Lonebu|80|||f1sfq`},
 {id:'t8',d:'tw',n:'Team der Woche 8',c1:'#1c1a17',c2:'#f3dc93',von:'2026-11-04',bis:'2026-11-11',k:`Trinity Rodman|88|||f5pyo
Unai Simón|86
Fermín López|86|ZM
Kerolin Nicoli|86|||f5q76
Morgan Rogers|85
Yannick Carrasco|84|||f4gte
Jan Paul van Hecke|83|||f5jrw
Victoria Pelova|82|||f58bk
Ermedin Demirović|82
Wout Weghorst|82
Yasin Ayari|81|||f5im0
Diego Moreira|81|||f5sd3
Selen Altunkulak|80|ZM||f5rag
Laurits Raun Pedersen|80|ZM||f5ydw
Bartosz Nowak|80|||f51ov
Liel Abada|80|||f5n81
Samuel Ballet|80|||f5frm
Antonio Nusa|80
Borja Sainz|80|LM||f5f5t
Samuel Mbangula|80|||f1lja
Gessime Yassine|80|||f1i0x
Lautaro Di Lollo|80|||f5ufn
James Collins|80|||f45pe`},
 {id:'t9',d:'tw',n:'Team der Woche 9',c1:'#1c1a17',c2:'#f3dc93',von:'2026-11-11',bis:'2026-11-18',k:`Khadija Shaw|91|||f59zf
Florian Wirtz|87
Jule Brand|85|||f5lyk
Grace Geyoro|85|||f530t
Arda Güler|84
Leandro Trossard|84|||f4g1p
Mario Hermoso|83|||f4x7o
Elia Caprile|82|||f5gzr
Jair Cunha|82|||f1pfx
Ella Peddemors|82|||f1msp
Isina Corte|82|||f5xnb
Terry Devlin|80|||f5x0m
Evangelos Patoulidis|80|||f58x6
Thierno Barry|80|||f5x6v
Brajan Gruda|80|||f5uck
Dennis Eckert Ayensa|80|||f54nv
Sam Surridge|80|||f50qx
Albert Grønbæk|80|||f5i9h
Soriba Diaoune|80|||f1np0
Murilo|80|||f4u5c
Ringo Meerveld|80|||f5o1w
Al Hassan Touré|80|||f5et0
Sydie Peck|80|||f5zpw`},
 {id:'t10',d:'tw',n:'Team der Woche 10',c1:'#1c1a17',c2:'#f3dc93',von:'2026-11-18',bis:'2026-11-25',k:`Erling Haaland|92
Dominik Szoboszlai|87
Sandy Baltimore|86|||f5lyd
Maya Le Tissier|86|||f5op9
Tijjani Reijnders|85|ZDM||f55oe
Croix Bethune|85|||f5zwk
John McGinn|84|||f4ipt
Ben White|84
Sofia Cantore|83|||f5q0k
Luka Vušković|83|||f5wc8
Takefusa Kubo|82|||f53e9
Ane Azkona|82|||f5tty
Cindy Caputo|80|||f5p80
Jaheim Headley|80|||f5jgb
Rasmus Højlund|80
Francesco Pio Esposito|80|||f5xzj
Bernadette Amani|80|||f5xd3
Andri Lucas Guðjohnsen|80|||f5sxv
Svea Stoldt|80|||f1opm
Alexander Schlager|80|||f4maq
Adrian Svanbäck|80|||f1pd1
Nathan Ngoy|80|||f5m7r
Derry Scherhant|80|||f5s3t`},
 {id:'t11',d:'tw',n:'Team der Woche 11',c1:'#1c1a17',c2:'#f3dc93',von:'2026-11-25',bis:'2026-12-02',k:`Pedri|91
Adrien Rabiot|86
Donyell Malen|84
Galeno|83|||f54sa
Daniëlle van de Donk|83|||f50d3
Dušan Vlahović|83
Rio Ngumoha|82|||f1q0o
Vanessa DiBernardo|82|||f5q84
Lotte Keukelaar|82|||f5ygw
Noah Atubolu|81
Evander|81|||f50y1
Jacobo Ramón|80|||f1ira
Diego Coppola|80|||f5rp9
Kara Bathmann|80|||f5u38
Afonso Moreira|80|||f5xnp
Noah Okafor|80|||f574y
Davy Klaassen|80|||f4d0b
Oli McBurnie|80|||f4prz
Mateo Chávez|80|||f1osg
Miguel Ángel Merentiel|80|||f55p3
Alexander Lind|80|||f5i4q
Yassir Zabiri|80|||f1lmy
Bertuğ Yıldırım|80|||f5qpt`},
 {id:'t12',d:'tw',n:'Team der Woche 12',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-02',bis:'2026-12-09',k:`Raphinha|90|ST
Marcus Thuram|87
James Maddison|86|ZOM||f4qah
Lizbeth Ovalle|86|LM||f59uz
Ashley Sanchez|86|RM||f5pbf
Nico Paz|86|||f5ydy
Ivan Toney|85|||f4jr8
Nayef Aguerd|85|||f58ul
Griedge Mbock|85|||f4vf6
Dango Ouattara|83|||f5owg
Matías Soulé|83|||f5p0f
Gabri Veiga|83|||f5jmx
Abdallah Sima|82|ST||f5kh4
Niels Nkounkou|82|LV||f5gvi
Ángel Pérez|82|||f1n8g
Steve Ngoura|82|||f5taw
Sean Longstaff|82|ZOM||f52zt
Josip Brekalo|82
Stefano Marino|82|ZOM||f5p98
Marius Bülter|82|||f58km
Zalán Vancsa|82|LM||f5rlj
Jordi Sánchez|82|||f5890
Roman Celentano|82|||f5pji`},
 {id:'t13',d:'tw',n:'Team der Woche 13',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-09',bis:'2026-12-16',k:`Bruno Fernandes|90
Nuno Mendes|90
Moisés Caicedo|87
Abde|86|||f5o1c
Nicole Anyomi|86|||f5ofn
Vangelis Pavlidis|85|||f4wuc
Patrik Schick|85
Julien Boyer|85|||f5azx
Ryan Gauld|85|RM||f4h7b
Estéban Lepaul|84|||f1ibz
Ruben Vargas|83|RM||f5439
Ángel Correa|83
Drew Spence|83|LV||f5ony
Pierre-Emile Højbjerg|83
Łukasz Skorupski|83|||f42j8
Leo Weinkauf|82|||f5413
Mats Lemmens|82|||f5thm
Fabio Miretti|82|||f5req
Ansgar Knauff|82|RV
Afimico Pululu|82|||f54mb
Adam Armstrong|82|||f4r69
Gustavo Varela|82|||f1jtd
Mika Schroers|82|||f5j0c`},
 {id:'t14',d:'tw',n:'Team der Woche 14',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-16',bis:'2026-12-23',k:`Claudia Pina|90|||f5mkj
Martin Ødegaard|88|ZOM
Ada Hegerberg|86|||f4ve6
Mattia Zaccagni|86|||f4q52
Beata Olsson|85|||f1quo
Matias Fernandez-Pardo|85|||f5x00
Karim Adeyemi|85|RF
Rodrigo Zalazar|85|||f5dyp
Milan Škriniar|84|||f4zaj
Nicolas Jackson|84
Ricardo Pepi|83|||f5duf
Laurie Cance|82|ZM||f5ra8
Adam Hložek|82|||f5aai
Francis Onyeka|82|||f1i1h
Petar Ratkov|82|||f5wy2
Phil Harres|82
Gabriel Fernández|82|||f5e57
Ilias Chair|82|||f540q
Thom van Bergen|82|ZOM||f5tto
Mahamadou Nagida|82|||f5zph
Ilario Monterisi|82|||f5sds
Ștefan Lefter|82|||f1msq
Mikey Moore|82|ST||f1jof`},
 {id:'t15',d:'tw',n:'Team der Woche 15',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-23',bis:'2026-12-30',k:`Federico Dimarco|87
Mary Earps|86|||f5az4
Cody Gakpo|86|||f574k
Marcos Llorente|86|||f4ui9
Julián Quiñones|86|||f5103
Ben White|86
Aoba Fujino|85|ZOM||f5ww2
Christopher Nkunku|85
Darwin Núñez|85|||f5f9s
Harvey Barnes|83|LM||f514m
Konstantinos Mavropanos|83|||f56q8
Georges Mikautadze|83|||f5gev
Samu|83|||f5y6l
Alysson|82|||f1s0o
Arnu|82|||f5zsy
Alexis Claude-Maurice|82|||f52gt
Gustav Isaksen|82|||f5bx5
Giorgi Kochorashvili|82|||f5l8t
Randal Kolo Muani|82|LF
Kaja Korošec|82|||f5xmm
Sophie Proost|82|RM||f1unw
Robert Navarro|82|RM||f5fbe
Daouda Weidmann|82|ZDM||f5yhc`},
 {id:'t16',d:'tw',n:'Team der Woche 16',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-30',bis:'2027-01-06',k:`Erling Haaland|93
Cole Palmer|86|RM
Jack Hinshelwood|85|ZOM||f5xyb
Luis Guilherme|85|RF||f1k4y
Matt Godden|85|||f40et
Jan Paul van Hecke|85|||f5jrw
Marcus Rashford|85|ST
Jan Bednarek|85|||f4q6y
Johan Manzambi|83|LM||f5xhy
Noah Sadiki|83|ZM||f5rqm
Daichi Kamada|83|||f4zkq
Gabriel Silva|82|RM||f5t7g
John Egan|82|||f4e4o
Kim Min Su|82|ZOM||f1m7h
Fernando|82|||f1st7
Aydan Hammond|82|ZOM||f1i5d
Massiré Sylla|82|||f1lfv
Matthias Pieklak|82|||f1umk
Iker Bravo|82|ZOM||f5omi
Jacques Ekomié|82|||f5t5h
Tommaso Rubino|82|ST||f1mau
Nahki Wells|82|||f4ce6
Lee Bonis|82|||f1p6c`}];
// Karten von Spielern, die es nur im Draft-Bereich gibt: Land, Position, Wert, Vereine, Rang (i Icon, h Hero)
const KARTEN_NEU=`George Best|gb-nir|RF|90|MUN|i
Sócrates|br|ZOM|89||i
Jairzinho|br|RF|90||i
Eusébio|pt|ST|91||i
Enzo Francescoli|uy|ZOM|88||i
Uli Hoeneß|de|ST|86|FCB|h
Warren Zaïre-Emery|fr|ZM|84|PSG|
Kevin Schade|de|LF|78|BRE|
Ben White|gb-eng|RV|82|ARS|
Nico O'Reilly|gb-eng|LV|80|MCI|
Dan Burn|gb-eng|ZIV|80|NEW|
Ezri Konsa|gb-eng|ZIV|83|AVL|
Garrincha|br|RF|93||i
Mia Hamm|us|ST|93||iw
Carlos Alberto|br|RV|91||i
Homare Sawa|jp|ZM|91||iw
Emilio Butragueño|es|ST|89|RMA|i
Rivellino|br|ZOM|90||i
Caroline Seger|se|ZM|90||iw
Kelly Smith|gb-eng|ST|89||iw
Alex Morgan|us|ST|91||iw
Paul Scholes|gb-eng|ZM|89|MUN|i
David Ginola|fr|LM|89|NEW|h
Simone Laudehr|de|ZM|88||hw
Jill Scott|gb-eng|ZM|85||hw
Louisa Nécib|fr|ZOM|87||hw
Guti|es|ZM|86|RMA|h
Dimitar Berbatov|bg|ST|87|MUN|h
Ledley King|gb-eng|ZIV|86|TOT|h
Ramires|br|ZDM|86|CHE|h
Kolo Touré|ci|ZIV|86|ARS|h
Jerzy Dudek|pl|TW|86|LIV|h
Jamie Carragher|gb-eng|ZIV|86|LIV|h
Morten Gamst Pedersen|no|LM|86||h
Daniel Sturridge|gb-eng|ST|86|LIV|h
Samir Nasri|fr|ZOM|86|ARS|e
Tugay Kerimoğlu|tr|ZDM|86||e
Leighton Baines|gb-eng|LV|86|EVE|e
Hulk|br|ST|86||e
Theo Walcott|gb-eng|RF|86|ARS|e
David Luiz|br|ZDM|86|CHE|e
Antonio Valencia|ec|RV|86|MUN|e
Alexandre Pato|br|ST|86|ACM|e
Seydou Doumbia|ci|ST|86||e
Marouane Fellaini|be|ZDM|86|MUN|e
Fredy Guarín|co|ZOM|86|INT|e
Giovani dos Santos|mx|ST|86||e
Micah Richards|gb-eng|ZIV|86|MCI|e
Gervinho|ci|LF|86|ARS|e
Adebayo Akinfenwa|gb-eng|ST|85||e
Emmanuel Emenike|ng|ST|85||e
Víctor Ibarbo|co|RF|85||e
Miguel Layún|mx|LV|85||e
Loïc Rémy|fr|ST|85||e
Alessandro Florenzi|it|RV|85|ROM|e
Aiden McGeady|ie|RM|85||e
Dino Zoff|it|TW|91|NAP,JUV|i
Sepp Maier|de|TW|90|FCB|i
Gordon Banks|gb-eng|TW|90||i
Peter Shilton|gb-eng|TW|88||i
José Luis Chilavert|py|TW|88||i
Andoni Zubizarreta|es|TW|88|ATH,VAL,BAR|i
Walter Zenga|it|TW|88|INT|i
Ubaldo Fillol|ar|TW|87||i
Harald Schumacher|de|TW|87|KOE|h
Angelo Peruzzi|it|TW|87|LAZ,INT,JUV|h
Francesco Toldo|it|TW|87|FIO,INT|h
Gianluca Pagliuca|it|TW|86|INT|h
Andreas Köpke|de|TW|86|OM|h
Bodo Illgner|de|TW|86|KOE,RMA|h
Rogério Ceni|br|TW|87||h
René Higuita|co|TW|86||h
Jorge Campos|mx|TW|85||h
Hans van Breukelen|nl|TW|86||h
Sergio Goycochea|ar|TW|85||h
Bernard Lama|fr|TW|86|PSG|h
Mickaël Landreau|fr|TW|83|LIL,PSG|h
Thomas Ravelli|se|TW|86||h
Andreas Isaksson|se|TW|83|MCI|h
Jussi Jääskeläinen|fi|TW|83|WHU|h
Vincent Enyeama|ng|TW|85|LIL|h
Thomas N'Kono|cm|TW|86|ESP|h
Carlos Kameni|cm|TW|83|ESP|h
Stipe Pletikosa|hr|TW|83||h
Eiji Kawashima|jp|TW|80||h
David James|gb-eng|TW|84|LIV|h
Ricardo Pereira|pt|TW|84||h
Mark Schwarzer|au|TW|84||h
Brad Friedel|us|TW|85|LIV,AVL,TOT|h
Diego Benaglio|ch|TW|83|WOB|h
Jan Ceulemans|be|ZOM|87||h
Eric Gerets|be|RV|87|ACM|h
Enzo Scifo|be|ZOM|88|ASM|i
Marc Wilmots|be|ZM|85|S04|h
Luc Nilis|be|ST|86|AVL|h
Bart Goor|be|LM|82|BSC|h
Philippe Albert|be|ZIV|85|NEW|h
Émile Mpenza|be|ST|83|S04|h
Timmy Simons|be|ZDM|83|FCN|h
Georges Grün|be|ZIV|84||h
Leo Clijsters|be|ZIV|84||h
Franky Van der Elst|be|ZDM|85||h
Igor Štimac|hr|ZIV|85|WHU|h
Slaven Bilić|hr|ZIV|85|EVE|h
Robert Jarni|hr|LV|86|RMA|h
Robert Prosinečki|hr|ZM|87|BAR,RMA|h
Dario Šimić|hr|ZIV|84|INT,ACM|h
Igor Tudor|hr|ZIV|85|JUV|h
Aljoša Asanović|hr|ZM|85|NAP|h
Alen Bokšić|hr|ST|86|OM,JUV,LAZ|h
Josip Šimunić|hr|ZIV|83|BSC|h
Danijel Pranjić|hr|LV|81|FCB|h
Ivan Klasnić|hr|ST|82|SVW|h
Bülent Korkmaz|tr|ZIV|85||h
Alpay Özalan|tr|ZIV|84|AVL|h
Hasan Şaş|tr|LF|85||h
Ümit Davala|tr|RV|83|SVW|h
Ümit Özat|tr|LV|82|KOE|h
Okan Buruk|tr|ZM|83|INT|h
Servet Çetin|tr|ZIV|82||h
Gökhan Gönül|tr|RV|83||h
İlhan Mansız|tr|ST|84||h
Tuncay Şanlı|tr|ST|83|WOB|h
Yıldıray Baştürk|tr|ZOM|84|LEV|h
Jorge Costa|pt|ZIV|86||h
João Pinto|pt|RV|85||h
Paulo Sousa|pt|ZDM|86|JUV,BVB|h
Paulo Ferreira|pt|RV|84|CHE|h
Nuno Valente|pt|LV|83|EVE|h
Jorge Andrade|pt|ZIV|84|JUV|h
Pedro Pauleta|pt|ST|87|PSG|h
Miguel|pt|RV|83|VAL|h
Bruno Alves|pt|ZIV|84||h
Costinha|pt|ZDM|84|ASM|h
Daniel Passarella|ar|ZIV|91|INT,FIO|i
Mario Kempes|ar|ST|91|VAL|i
Oscar Ruggeri|ar|ZIV|87|RMA|h
Diego Simeone|ar|ZDM|87|INT,LAZ,ATM|h
Ariel Ortega|ar|ZOM|86|VAL|h
Claudio Caniggia|ar|ST|86|ROM|h
Jorge Burruchaga|ar|ZM|86||h
Roberto Sensini|ar|ZIV|85|LAZ|h
Claudio López|ar|ST|85|LAZ,VAL|h
Mauricio Pochettino|ar|ZIV|84|PSG,ESP|h
Jorge Valdano|ar|ST|86|RMA|h
Kily González|ar|LM|84|INT,VAL|h
Gabriel Milito|ar|ZIV|84|BAR|h
José Chamot|ar|ZIV|83|ATM,LAZ|h
Ezequiel Garay|ar|ZIV|85|RMA,VAL|h
Pablo Zabaleta|ar|RV|85|WHU,MCI|h
Fabricio Coloccini|ar|ZIV|84|NEW|h
Alfredo Di Stéfano|ar|ST|94|RMA|i
Ronald Koeman|nl|ZIV|91|BAR|i
Rob Rensenbrink|nl|LF|88||i
Johan Neeskens|nl|ZM|90|BAR|i
Ruud Krol|nl|LV|90|NAP|i
Wim Suurbier|nl|RV|86|S04|h
Aron Winter|nl|ZM|84|INT,LAZ|h
Ronald de Boer|nl|ZOM|86|BAR|h
Winston Bogarde|nl|ZIV|84|CHE|h
Arthur Numan|nl|LV|84||h
Wim Jonk|nl|ZM|84|INT|h
Jimmy Floyd Hasselbaink|nl|ST|87|ATM,CHE|h
André Ooijer|nl|ZIV|83||h
Adri van Tiggelen|nl|ZIV|84||h
José Antonio Camacho|es|LV|88|RMA|i
Sergi Barjuan|es|LV|86|BAR|h
Albert Ferrer|es|RV|86|CHE,BAR|h
Abelardo Fernández|es|ZIV|85|BAR|h
Míchel Salgado|es|RV|86|RMA|h
Miguel Ángel Nadal|es|ZIV|85|BAR|h
Juanfran Torres|es|RV|84|ATM|h
Míchel|es|RM|88|RMA|i
Francisco Gento|es|LF|91|RMA|i
Luis Enrique|es|ZOM|87|RMA,BAR|h
Gaizka Mendieta|es|RM|87|BAR,VAL|h
Rubén Baraja|es|ZM|85|VAL|h
David Albelda|es|ZDM|85|VAL|h
Manolo Sanchís|es|ZIV|87|RMA|h
Michel Platini|fr|ZOM|93|JUV|i
Jean Tigana|fr|ZM|88|OM,OL|i
Alain Giresse|fr|ZM|88|OM|i
Maxime Bossis|fr|ZIV|87||h
Manuel Amoros|fr|LV|86|OM,ASM|h
Frank Leboeuf|fr|ZIV|85|CHE|h
Patrick Battiston|fr|ZIV|84|ASM|h
Vincent Candela|fr|LV|85|ROM|h
Mikaël Silvestre|fr|LV|83|MUN|h
Sébastien Squillaci|fr|ZIV|82|OL|h
Anthony Réveillère|fr|RV|83|OL|h
Jean-Pierre Papin|fr|ST|91|OM|i
Raymond Kopa|fr|RF|91|RMA|i
Just Fontaine|fr|ST|91||i
Basile Boli|fr|ZIV|87|OM|h
Philippe Mexès|fr|ZIV|84|ACM,ROM|h
Gaël Clichy|fr|LV|84|MCI,ARS|h
Mathieu Debuchy|fr|RV|83|LIL|h
Sylvain Distin|fr|ZIV|84|MCI,EVE|h
Sylvain Armand|fr|LV|82|PSG|h
Christophe Jallet|fr|RV|82|OL,PSG|h
Valérien Ismaël|fr|ZIV|84|FCB,SVW|h
Gaetano Scirea|it|ZIV|92|JUV|i
Giacinto Facchetti|it|LV|92|INT|i
Claudio Gentile|it|RV|89|FIO,JUV|i
Marco Tardelli|it|ZM|89|INT,JUV|i
Giuseppe Bergomi|it|RV|89|INT|i
Antonio Cabrini|it|LV|89|JUV|i
Bruno Conti|it|RF|88|ROM|i
Paolo Rossi|it|ST|91|JUV|i
Ciro Ferrara|it|ZIV|87|NAP,JUV|h
Mauro Tassotti|it|RV|87|ACM|h
Roberto Donadoni|it|RM|88|ACM|i
Massimo Ambrosini|it|ZM|84|ACM|h
Demetrio Albertini|it|ZM|87|ACM|h
Christian Panucci|it|RV|86|ACM,ROM|h
Massimo Oddo|it|RV|83|LAZ,ACM|h
Giuseppe Signori|it|ST|87|LAZ|h
Roberto Mancini|it|ZOM|88|LAZ|i
Fabrizio Ravanelli|it|ST|86|JUV|h
Dino Baggio|it|ZM|84|JUV|h
Pietro Vierchowod|it|ZIV|88||i
Berti Vogts|de|RV|90|BMG|i
Paul Breitner|de|LV|91|RMA,FCB|i
Klaus Augenthaler|de|ZIV|87|FCB|h
Jürgen Kohler|de|ZIV|90|JUV,BVB|i
Thomas Helmer|de|ZIV|86|FCB|h
Karlheinz Förster|de|ZIV|88|VFB|i
Günter Netzer|de|ZM|91|BMG|i
Pierre Littbarski|de|RF|88|KOE|i
Wolfgang Overath|de|ZM|90|KOE|i
Fritz Walter|de|ZOM|91|FCK|i
Uwe Seeler|de|ST|91|HSV|i
Guido Buchwald|de|ZIV|86|VFB|h
Stefan Reuter|de|RV|86|FCB,BVB|h
Jörg Heinrich|de|LV|84|BVB|h
Hans-Peter Briegel|de|LV|87|FCK|h
Manfred Kaltz|de|RV|88|HSV|i
Hans-Georg Schwarzenbeck|de|ZIV|87|FCB|h
Mario Basler|de|RM|86|SVW,FCB|h
Christian Pander|de|LV|81|S04|h
Robert Huth|de|ZIV|84|CHE,LEI|h
Bobby Moore|gb-eng|ZIV|92|WHU|i
Bobby Charlton|gb-eng|ZOM|93|MUN|i
Tony Adams|gb-eng|ZIV|90|ARS|i
Stuart Pearce|gb-eng|LV|88|WHU|i
Des Walker|gb-eng|ZIV|85||h
John Barnes|gb-eng|LF|89|LIV|i
Chris Waddle|gb-eng|RF|87|TOT|h
Peter Beardsley|gb-eng|ST|88|LIV,NEW|i
Bryan Robson|gb-eng|ZM|90|MUN|i
Glenn Hoddle|gb-eng|ZOM|88|TOT|i
Paul Ince|gb-eng|ZDM|87|MUN|h
Graeme Le Saux|gb-eng|LV|84|CHE|h
Gareth Southgate|gb-eng|ZIV|84|AVL|h
Lee Dixon|gb-eng|RV|86|ARS|h
Nigel Winterburn|gb-eng|LV|84|ARS|h
Steve Bruce|gb-eng|ZIV|87|MUN|h
Gary Pallister|gb-eng|ZIV|86|MUN|h
Matt Le Tissier|gb-eng|ZOM|88||i
Robbie Fowler|gb-eng|ST|88|LIV|i
Les Ferdinand|gb-eng|ST|86|TOT,NEW|h
Teddy Sheringham|gb-eng|ST|87|TOT,MUN|h
Jimmy Greaves|gb-eng|ST|91|TOT|i
Stanley Matthews|gb-eng|RF|91||i
Geoff Hurst|gb-eng|ST|89|WHU|i
Emile Heskey|gb-eng|ST|83|LIV|h
Phil Neville|gb-eng|RV|83|MUN,EVE|h
Kenny Dalglish|gb-sct|ST|91|LIV|i
Graeme Souness|gb-sct|ZM|90|LIV|i
Denis Law|gb-sct|ST|91|MUN|i
Alan Hansen|gb-sct|ZIV|89|LIV|i
Gary Speed|gb-wls|ZM|85|EVE,NEW|h
Mark Hughes|gb-wls|ST|88|MUN|i
Paul McGrath|ie|ZIV|88|MUN,AVL|i
Steve Finnan|ie|RV|84|LIV|h
John O'Shea|ie|RV|83|MUN|h
Denis Irwin|ie|LV|87|MUN|h
George Weah|lr|ST|93|PSG,ACM|i
Geremi|cm|RV|84|CHE|h
Rigobert Song|cm|ZIV|84|LIV|h
Lauren|cm|RV|86|ARS|h
Roger Milla|cm|ST|89|ASM|i
Taye Taiwo|ng|LV|83|OM|h
Taribo West|ng|ZIV|85|ACM,INT|h
Celestine Babayaro|ng|LV|84|CHE|h
Finidi George|ng|RM|85||h
Daniel Amokachi|ng|ST|84|EVE|h
Lucas Radebe|za|ZIV|87||h
Rabah Madjer|dz|ST|88||i
Stephen Appiah|gh|ZM|84|JUV|h
John Mensah|gh|ZIV|83|OL,SUN|h
Emmanuel Eboué|ci|RV|84|ARS|h
Didier Zokora|ci|ZDM|84|TOT|h
Arthur Boka|ci|LV|82|VFB|h
Guy Demel|ci|RV|82|HSV|h
El Hadji Diouf|sn|RF|84|LIV|h
Habib Beye|sn|RV|83|OM|h
Mustapha Hadji|ma|ZOM|86|AVL|h
Noureddine Naybet|ma|ZIV|86|TOT|h
Mohamed Aboutrika|eg|ZOM|87||h
Gheorghe Hagi|ro|ZOM|91|RMA,BAR|i
Dan Petrescu|ro|RV|86|CHE|h
Gheorghe Popescu|ro|ZIV|87|BAR|h
Adrian Mutu|ro|ST|86|CHE,FIO|h
Cristian Chivu|ro|LV|86|ROM,INT|h
Ferenc Puskás|hu|ST|95|RMA|i
Zbigniew Boniek|pl|ST|90|JUV|i
Grzegorz Lato|pl|RF|89||i
Kazimierz Deyna|pl|ZOM|89|MCI|i
Josef Masopust|cz|ZM|90||i
Antonín Panenka|cz|ZOM|87||h
Tomáš Ujfaluši|cz|ZIV|85|FIO,ATM|h
Zdeněk Grygera|cz|RV|83|JUV|h
Siniša Mihajlović|rs|ZIV|88|INT,LAZ|i
Dejan Savićević|me|ZOM|89|ACM|i
Dragan Stojković|rs|ZOM|87|OM|h
Vladimir Jugović|rs|ZM|86|LAZ,JUV|h
Miroslav Đukić|rs|ZIV|86|VAL|h
Mladen Krstajić|rs|ZIV|84|S04,SVW|h
Anatolij Tymoschtschuk|ua|ZDM|84|FCB|h
Oleh Blochin|ua|LF|91||i
Jurij Schirkow|ru|LV|83|CHE|h
Waleri Karpin|ru|RM|85|RSO|h
Alexander Mostowoi|ru|ZOM|86||h
Wiktor Onopko|ru|ZIV|84||h
Krassimir Balakow|bg|ZOM|86|VFB|h
Emil Kostadinow|bg|ST|84|FCB|h
Preben Elkjær|dk|ST|88|KOE|i
Jan Heintze|dk|LV|83|LEV|h
Thomas Helveg|dk|RV|84|ACM|h
Jan Mølby|dk|ZM|86|LIV|h
Morten Olsen|dk|ZIV|88|KOE|i
Jesper Grønkjær|dk|RF|83|CHE|h
Christian Poulsen|dk|ZDM|84|S04|h
Tomas Brolin|se|ZOM|87||h
Patrik Andersson|se|ZIV|86|BMG,FCB|h
Glenn Hysén|se|ZIV|85|LIV|h
Roland Nilsson|se|RV|84||h
Martin Dahlin|se|ST|86|BMG|h
Henning Berg|no|ZIV|84|MUN|h
Ronny Johnsen|no|ZIV|84|MUN|h
Tore André Flo|no|ST|84|CHE|h
John Carew|no|ST|84|VAL,AVL|h
Eiður Guðjohnsen|is|ST|86|BAR,CHE|h
Carlos Valderrama|co|ZOM|89||i
Faustino Asprilla|co|ST|87|NEW|h
Iván Córdoba|co|ZIV|86|INT|h
Mario Yepes|co|ZIV|84|PSG,ACM|h
Freddy Rincón|co|ZM|86|NAP|h
Teófilo Cubillas|pe|ZOM|90||i
Nolberto Solano|pe|RM|85|AVL,NEW|h
Carlos Gamarra|py|ZIV|88|ATM,INT|i
Francisco Arce|py|RV|87||h
Roque Santa Cruz|py|ST|84|FCB|h
Elías Figueroa|cl|ZIV|89||i
Paolo Montero|uy|ZIV|87|JUV|h
Juan Alberto Schiaffino|uy|ZOM|91|ROM,ACM|i
Álvaro Pereira|uy|LV|83|INT|h
Maxi Pereira|uy|RV|84||h
Hugo Sánchez|mx|ST|91|ATM,RMA|i
Zico|br|ZOM|94||i
Romário|br|ST|94|BAR|i
Bebeto|br|ST|90||i
Dunga|br|ZDM|89|FIO,VFB|i
Djalma Santos|br|RV|91||i
Nílton Santos|br|LV|91||i
Falcão|br|ZM|90|ROM|i
Tostão|br|ST|91||i
Aldair|br|ZIV|88|ROM|i
Júnior|br|LV|89||i
Branco|br|LV|86||h
Careca|br|ST|90|NAP|i
Leonardo|br|LV|87|PSG,ACM|h
Juan|br|ZIV|85|LEV,ROM|h
Juliano Belletti|br|RV|85|CHE,BAR|h
Sylvinho|br|LV|84|ARS,BAR|h
Cicinho|br|RV|83|RMA,ROM|h
Cris|br|ZIV|85|OL|h
Carlos Mozer|br|ZIV|87|OM|h
Raí|br|ZOM|88|PSG|i
Ricardo Gomes|br|ZIV|86|PSG|h
Hilton|br|ZIV|83|OM|h
Márcio Amoroso|br|ST|86|BVB|h
Paulo Sérgio|br|ST|85|LEV,FCB|h
Jorginho Amorim|br|RV|88|LEV,FCB|i
Rafinha|br|RV|84|S04,FCB|h
Ciriaco Sforza|ch|ZM|84|FCB,FCK|h
Ludovic Magnin|ch|LV|82|SVW,VFB|h
Stéphane Henchoz|ch|ZIV|84|LIV|h`;
const KARTE=[],KKEY={};   // KARTE = alle Sammelkarten, KKEY = fester Schlüssel -> Nummer (bleibt auch nach Updates gleich)
const KPOS={};            // dieselben Karten nach Position sortiert, für schnelles Suchen
const LIGN={},LLAND={};   // Liga-Kürzel -> Name und Land
// Nur zum Nachschlagen dazu, nicht zum Aufzählen: So bleiben die Minispiele bei ihren Vereinen und Ländern
const still=(o,k,v)=>Object.defineProperty(o,k,{value:v,enumerable:false,configurable:true});
// Profil aus den sechs Werten: wie weit über oder unter dem Üblichen für Position und Stärke
const fcProfil=p=>{const B=FC_NORM[p.sp||p.pos[0]],z=k=>{const [a,b,s]=B[k];return clamp(Math.round((p.st[k]-a-b*((p.sr||p.r)-70))/s*2.3),-8,8)};return p.pos[0]==='TW'?[0,z(3),z(2),0,z(5),z(1)]:[0,1,2,3,4,5].map(z)};
{const tab={},roh={},add=(id,o)=>{const p={al:[],leg:false,l2:false,x:true,v:0,...o,id};tab[id]={value:p};KKEY[p.key]=id;return p},rein=p=>{KARTE.push(p);return p},art=r=>r>=75?'go':r>=65?'si':'br';
 FC_LIGA.forEach(([k,n,l])=>{LIGN[k]=n;LLAND[k]=l});for(const k in FC_NAT)if(!NAT[k])still(NAT,k,FC_NAT[k]);
 // Alle Ligen aus EA FC 27. Wer auch in den Minispielen vorkommt, behält Namen und Schlüssel
 const P2=['TW','ZIV','LV','RV','ZDM','ZM','ZOM','LM','RM','LF','RF','ST'],NEUN=new Set(KARTEN_NEU.split('\n').map(l=>l.split('|')[0]));let c='',lg='';
 // Wechsel nach dem Datenstand von EA: Schlüssel -> heutiger Verein, steht in wechsel.js
 const VLG={};FC_RAW.split('\n').forEach(z=>{if(z[0]==='>'){const a=z.split('|');if(a[2][0]!=='w')VLG[a[0].slice(1)]=a[2]}});
 for(const z of FC_RAW.split('\n')){const a=z.split('|'),neu=WECHSEL[a[0]];if(z[0]==='>'){c=a[0].slice(1);lg=a[2];if(a[1]){still(CLUB,c,a[1]);still(LIGA,c,lg.replace(/^w/,''))}continue}
  const m=a[1][0]==='*',fr=a[1][0]==='!',n=m||fr?a[1].slice(1):a[1],r=+a[4],q=m&&byName[n],id=q?1e4+q.id:1e6+parseInt(a[0],36);
  const p=rein(add(id,{n,nat:a[2],pos:[...a[3]].map(x=>P2[x.charCodeAt(0)-65]),cl:[neu||c],r,lg:neu?VLG[neu]:lg,st:a[5].match(/../g).map(Number),key:m||NEUN.has(n)?n:'f'+a[0],t:art(r),fr,w:lg[0]==='w'}));if(!fr&&!roh[n]&&!p.w)roh[n]=p}
 // Icons und Heroes. Werte der Minispiele liegen etwas höher als die Kartenwerte, deshalb umgerechnet. Bekannte Werte stehen in FCW
 const fc=p=>FCW[p.n]??(p.ik?Math.round(85+(p.r-86)*.85):p.r>80?Math.round(80+(p.r-80)*.7):p.r);
 for(const p of PLAYERS)if(!p.x&&!tab[1e4+p.id]){const k=add(1e4+p.id,{n:p.n,nat:p.nat,pos:p.pos,cl:p.cl,r:fc(p),ik:p.ik,he:p.he,leg:p.leg,l2:p.l2,key:p.n,t:p.ik?'ik':p.he?'he':art(fc(p))});
  // Wer gerade keinen Verein in EA FC 27 hat, wird nicht mehr gezogen, bleibt aber in der Sammlung
  if(p.ik||p.he||p.leg&&!roh[p.n])rein(k)}
 // Rang e: kein eigenes Hero, sondern nur als Event-Karte im Spiel. w: Spielerin
 const EVB={};KARTEN_NEU.split('\n').forEach((l,i)=>{const [n,nat,pos,r,cl,g]=l.split('|'),alt=KKEY[n]!=null&&tab[KKEY[n]].value;if(alt&&(KARTE.includes(alt)||!g))return;const ik=g[0]==='i',o={n,nat,pos:[pos],cl:cl?cl.split(','):[],r:+r,ik,he:!!g&&!ik,w:g[1]==='w',leg:!!g,key:n,t:ik?'ik':g?'he':'go'};
  if(g==='e'){EVB[n]=o;return}if(alt)rein(Object.assign(alt,o));else rein(add(18000+i,o))});
 EVENTS.forEach((e,j)=>{e.ids=[];(e.k+(EIGEN[e.id]?'\n'+EIGEN[e.id]:'')).split('\n').forEach((l,i)=>{const [n,r,pos,wt,sk]=l.split('|'),b=sk?tab[KKEY[sk]]?.value:EVB[n]||KKEY[n]!=null?EVB[n]||tab[KKEY[n]].value:roh[n]||byName[n];if(!b)return console.warn('Karte fehlt',n,e.id);const id=2e4+j*200+i;e.ids.push(id);
  rein(add(id,{n:b.n,w:b.w,fr:b.fr,nat:b.nat,cl:b.cl,lg:b.lg,st:b.st,sr:b.r,sp:b.pos[0],pos:pos?[pos,...b.pos.filter(x=>x!==pos&&x!=='TW'&&!b.x)]:b.pos,r:+r,ik:b.ik,he:b.he,leg:b.leg,key:n+'|'+e.id,ev:e.id,t:'ev',...(wt?{wt:wt.split(',').map(Number)}:{})}))})});
 // Zwei Schreibweisen, ein Spieler: So steht er nie doppelt im Team
 for(const p of KARTE)p.n={'Dimitar Berbatov':'Dimitar Berbatow','Guti':'José María Gutiérrez'}[p.n]||p.n;
 Object.setPrototypeOf(PLAYERS,Object.create(Array.prototype,tab))}
const evOf=p=>p.ev&&EVENTS.find(e=>e.id===p.ev);
// Das laufende große Event (ohne Team der Woche) und das aktuelle Team der Woche
const evHaupt=()=>evNow().filter(e=>e.d!=='tw').sort((a,b)=>a.von<b.von?1:-1)[0],evTdw=()=>evNow().find(e=>e.d==='tw');
// Wie gern eine Event-Karte gezogen wird: laufendes Event am häufigsten, frisch vergangene noch öfter als alte, ganz weg ist keine
const evFrisch=p=>{const e=evOf(p);if(!e||e.im)return 1;const t=(Date.now()-Date.parse(e.bis+'T23:59:59'))/6048e5;return t<=0?6:1+2.5*Math.exp(-t/2.5)};
// Im Draft gibt es je Spieler nur seine neueste Event-Karte (dazu die normale Karte oder das Icon). The GOATs sind die Ausnahme.
// Die neueste ist die aus dem zuletzt gestarteten Event, auch wenn eine ältere höher bewertet ist. Noch nicht gestartete zählen nicht. Wird jeden Tag neu bestimmt
let AKTU=null;const aktuN=()=>{const d=new Date(),t=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);if(AKTU?.t===t)return AKTU;
 const von={},m={};for(const e of EVENTS)if(!e.im&&e.von<=t)von[e.id]=e.von;
 for(const p of KARTE){const v=von[p.ev];if(!v)continue;const a=m[p.n];if(!a||v>von[a.ev]||v===von[a.ev]&&p.r>a.r)m[p.n]=p}return AKTU={t,m}};
const aktuell=p=>!p.ev||p.ev==='goat'||aktuN().m[p.n]===p;
const evNow=(d=new Date())=>{const t=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);return EVENTS.filter(e=>!e.im&&e.von<=t&&t<=e.bis)};

// The GOATs: Chance je Pack und je Auswahl im Draft, 1 zu n
const GOATC={bronze:20000,silber:12000,gold:5000,premium:2000,spez:700,event:700,legende:250,walk:250,start:20000,boss:4000};
const goatJa=(w,x=Math.random())=>x<1/(GOATC[w]||1e9),goatP=()=>{const l=EVENTS.find(e=>e.id==='goat').ids;return PLAYERS[l[Math.floor(Math.random()*l.length)]]};
