// Geburtsorte mit Koordinaten (Wikidata, CC0): Name|Ort|Breite|Länge
const GEO_RAW=`Owen Hargreaves|Calgary, Kanada|51.05|-114.06
Martin Ødegaard|Drammen, Norwegen|59.75|10.21
Riccardo Calafiori|Rom, Italien|41.89|12.48
Francesco Totti|Rom, Italien|41.89|12.48
Alessandro Bastoni|Casalmaggiore, Italien|44.99|10.41
Alessandro Del Piero|Conegliano, Italien|45.89|12.3
Ritsu Doan|Amagasaki, Japan|34.73|135.41
Makoto Hasebe|Fujieda, Japan|34.87|138.26
Julian Ryerson|Flekkefjord, Norwegen|58.33|6.67
Alejandro Balde|Barcelona, Spanien|41.38|2.18
Gerard Piqué|Barcelona, Spanien|41.38|2.18
Achraf Hakimi|Madrid, Spanien|40.42|-3.7
Rodri|Madrid, Spanien|40.42|-3.7
Alejandro Grimaldo|Valencia, Spanien|39.47|-0.38
Martín Zubimendi|Donostia-San Sebastián, Spanien|43.32|-1.98
Marc Cucurella|Alella, Spanien|41.5|2.3
Cesc Fàbregas|Arenys de Mar, Spanien|41.58|2.55
Dani Olmo|Terrassa, Spanien|41.56|2.01
Nico Elvedi|Zürich, Schweiz|47.37|8.54
Granit Xhaka|Basel, Schweiz|47.56|7.59
Fermín López|El Campillo, Spanien|37.69|-6.63
Dominik Szoboszlai|Székesfehérvár, Volksrepublik Ungarn|47.19|18.41
Antonio Nusa|Langhus, Norwegen|59.75|10.83
Denzel Dumfries|Rotterdam, Niederlande|51.92|4.48
Robin van Persie|Rotterdam, Niederlande|51.92|4.48
Lamine Yamal|Esplugues de Llobregat, Spanien|41.38|2.09
Carles Puyol|La Pobla de Segur, Spanien|42.25|0.97
Romelu Lukaku|Antwerpen, Belgien|51.22|4.4
Daniel Svensson|Stockholm, Schweden|59.33|18.07
Alexander Isak|Stockholm, Schweden|59.33|18.07
Konrad Laimer|Salzburg, Österreich|47.8|13.04
Mateo Kovačić|Linz, Österreich|48.31|14.29
Rasmus Højlund|Kopenhagen, Dänemark|55.68|12.57
Klaas-Jan Huntelaar|Voor-Drempt, Niederlande|52.01|6.18
Eden Hazard|La Louvière, Belgien|50.48|4.19
Johan Bakayoko|Overijse, Belgien|50.78|4.53
Jérémy Doku|Borgerhout, Belgien|51.21|4.43
Kevin De Bruyne|Drongen, Belgien|51.05|3.66
Declan Rice|Kingston-upon-Thames, Vereinigtes Königreich|51.41|-0.3
Harry Kane|Walthamstow, Vereinigtes Königreich|51.58|-0.02
Kevin Keegan|Doncaster, Vereinigtes Königreich|53.52|-1.13
Rio Ferdinand|Peckham, Vereinigtes Königreich|51.47|-0.06
Noni Madueke|Barnet, Vereinigtes Königreich|51.64|-0.2
Reece James|Redbridge, Vereinigtes Königreich|51.58|0.05
Cole Palmer|Wythenshawe, Vereinigtes Königreich|53.39|-2.26
Dani Carvajal|Leganés, Spanien|40.33|-3.77
David Silva|Arguineguín, Spanien|27.76|-15.68
Ferran Torres|Foios, Spanien|39.54|-0.36
Pedri|Tegueste, Spanien|28.52|-16.34
Aleix García|Ulldecona, Spanien|40.6|0.45
Federico Dimarco|Mailand, Italien|45.47|9.19
Paolo Maldini|Mailand, Italien|45.47|9.19
Nicolò Barella|Cagliari, Italien|39.21|9.11
Fabio Cannavaro|Neapel, Italien|40.84|14.25
Mario Balotelli|Palermo, Italien|38.12|13.36
Marcus Thuram|Parma, Italien|44.8|10.33
Marco Verratti|Pescara, Italien|42.46|14.21
Andrea Pirlo|Flero, Italien|45.48|10.17
Sandro Tonali|Lodi, Italien|45.32|9.5
Filippo Inzaghi|Piacenza, Italien|45.05|9.7
Giorgio Chiellini|Pisa, Italien|43.72|10.4
Lucas Hernández|Marseille, Frankreich|43.3|5.38
Aurélien Tchouaméni|Rouen, Frankreich|49.44|1.1
David Trezeguet|Rouen, Frankreich|49.44|1.1
Ibrahima Konaté|Paris, Frankreich|48.86|2.35
Kylian Mbappé|Bondy, Frankreich|48.9|2.48
N'Golo Kanté|Paris, Frankreich|48.86|2.35
Kingsley Coman|Paris, Frankreich|48.86|2.35
Désiré Doué|Angers, Frankreich|47.47|-0.55
Hugo Ekitiké|Reims, Frankreich|49.27|4.03
Franck Honorat|Toulon, Frankreich|43.12|5.93
Marcus Rashford|Manchester, Vereinigtes Königreich|53.48|-2.25
Phil Foden|Stockport, Vereinigtes Königreich|53.41|-2.15
Kobbie Mainoo|Stockport, Vereinigtes Königreich|53.41|-2.15
Jamie Gittens|London, Vereinigtes Königreich|51.51|-0.13
Michael Olise|London, Vereinigtes Königreich|51.51|-0.13
Erling Haaland|Leeds, Vereinigtes Königreich|53.8|-1.54
Kyle Walker|Sheffield, Vereinigtes Königreich|53.38|-1.47
Robert Lewandowski|Warschau, Polen|52.23|21.01
Miroslav Klose|Opole, Polen|50.67|17.92
Lukas Podolski|Gleiwitz, Polen|50.29|18.67
Rasmus Kristensen|Brande, Dänemark|55.94|9.12
Lúcio|Brasília, Brasilien|-15.79|-47.88
Luca Toni|Pavullo nel Frignano, Italien|44.33|10.83
Sadio Mané|Bambali, Senegal|12.6|-15.66
Mario Götze|Memmingen, Deutschland|47.99|10.18
Benedikt Höwedes|Haltern am See, Deutschland|51.75|7.18
Jean Zimmer|Bad Dürkheim, Deutschland|49.46|8.17
Julian Brandt|Bremen, Deutschland|53.08|8.81
Nick Woltemade|Bremen, Deutschland|53.08|8.81
Maximilian Mittelstädt|Berlin, Deutschland|52.52|13.38
Antonio Rüdiger|Berlin, Deutschland|52.52|13.38
Cafu|Itaquaquecetuba, Brasilien|-23.49|-46.35
Marquinhos|São Paulo, Brasilien|-23.55|-46.63
Raphinha|Porto Alegre, Brasilien|-30.03|-51.23
Ronaldinho|Porto Alegre, Brasilien|-30.03|-51.23
Rivaldo|Recife, Brasilien|-8.05|-34.88
Diego Maradona|Lanús, Argentinien|-34.7|-58.4
Haris Tabaković|Grenchen, Schweiz|47.19|7.4
Ivan Rakitić|Rheinfelden, Schweiz|47.55|7.8
Marcel Sabitzer|Wels, Österreich|48.15|14.02
Kevin Danso|Voitsberg, Österreich|47.05|15.15
Philipp Lienhart|Lilienfeld, Österreich|48.02|15.6
Rúben Dias|Amadora, Portugal|38.75|-9.23
Nuno Mendes|Sintra, Portugal|38.8|-9.39
João Cancelo|Barreiro, Portugal|38.66|-9.07
Luís Figo|Lissabon, Portugal|38.71|-9.14
Rafael Leão|Almada, Portugal|38.68|-9.16
João Neves|Tavira, Portugal|37.13|-7.65
Gonçalo Ramos|Olhão, Portugal|37.03|-7.84
Bruno Fernandes|Maia, Portugal|41.23|-8.62
David Alaba|Wien, Österreich|48.21|16.37
Romano Schmid|Graz, Österreich|47.07|15.44
Jurriën Timber|Utrecht, Niederlande|52.09|5.12
Dean Huijsen|Amsterdam, Niederlande|52.37|4.88
Jeremie Frimpong|Amsterdam, Niederlande|52.37|4.88
Ryan Gravenberch|Amsterdam, Niederlande|52.37|4.88
Ruud van Nistelrooy|Oss, Niederlande|51.77|5.52
Rafael van der Vaart|Heemskerk, Niederlande|52.51|4.67
Cristian Romero|Córdoba, Argentinien|-31.42|-64.18
Alexis Mac Allister|Santa Rosa de Toay, Argentinien|-36.62|-64.29
Lionel Messi|Rosario, Argentinien|-32.96|-60.64
Lautaro Martínez|Bahía Blanca, Argentinien|-38.72|-62.27
João Félix|Viseu, Portugal|40.66|-7.91
Renato Sanches|Lissabon, Portugal|38.71|-9.14
Bernardo Silva|Lissabon, Portugal|38.71|-9.14
Ricardo Quaresma|Lissabon, Portugal|38.71|-9.14
Nemanja Vidić|Užice, Serbien|43.85|19.85
Arda Güler|Altındağ, Türkei|39.95|32.86
Benjamin Šeško|Ratschach, Slowenien|46.07|15.17
Arjen Robben|Bedum, Niederlande|53.3|6.6
Jérôme Boateng|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Kevin-Prince Boateng|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Edinson Cavani|Salto, Uruguay|-31.39|-57.96
Luis Suárez|Salto, Uruguay|-31.39|-57.96
Ronald Araújo|Rivera, Uruguay|-30.9|-55.54
Federico Valverde|Montevideo, Uruguay|-34.91|-56.19
Diego Forlán|Montevideo, Uruguay|-34.91|-56.19
Castello Lukeba|Lyon, Frankreich|45.77|4.83
Karim Benzema|Lyon, Frankreich|45.77|4.83
Bradley Barcola|Villeurbanne, Frankreich|45.77|4.88
Raphaël Varane|Lille, Frankreich|50.63|3.06
Fares Chaïbi|3. Arrondissement, Frankreich|45.76|4.86
Christopher Nkunku|Lagny-sur-Marne, Frankreich|48.88|2.71
Paul Pogba|Lagny-sur-Marne, Frankreich|48.88|2.71
Gonzalo Higuaín|Brest, Frankreich|48.39|-4.49
Alphonso Davies|Buduburam, Ghana|5.52|-0.48
Anthony Yeboah|Kumasi, Ghana|6.7|-1.62
Benjamin Pavard|Maubeuge, Frankreich|50.28|3.97
Olivier Giroud|Chambéry, Frankreich|45.57|5.92
Moussa Diaby|12. Arrondissement von Paris, Frankreich|48.84|2.39
Dayot Upamecano|Évreux, Frankreich|49.02|1.15
Antoine Griezmann|Mâcon, Frankreich|46.31|4.83
Pierre-Emerick Aubameyang|Laval, Frankreich|48.07|-0.77
Jules Koundé|14. Arrondissement von Paris, Frankreich|48.83|2.33
Riyad Mahrez|Clichy, Frankreich|48.9|2.31
Bryan Mbeumo|Avallon, Frankreich|47.49|3.91
Raphaël Guerreiro|Le Blanc-Mesnil, Frankreich|48.94|2.46
Ousmane Dembélé|Vernon, Frankreich|49.09|1.49
Randal Kolo Muani|Bondy, Frankreich|48.9|2.48
Adrien Rabiot|Saint-Maurice, Frankreich|48.82|2.43
Ellyes Skhiri|Lunel, Frankreich|43.68|4.14
Gareth Bale|Cardiff, Vereinigtes Königreich|51.48|-3.18
Ryan Giggs|Cardiff, Vereinigtes Königreich|51.48|-3.18
Philippe Coutinho|Rio de Janeiro, Brasilien|-22.91|-43.21
Bruno Guimarães|Rio de Janeiro, Brasilien|-22.91|-43.21
Marcelo|Rio de Janeiro, Brasilien|-22.91|-43.21
Raheem Sterling|Kingston, Jamaika|17.97|-76.79
Kai Havertz|Aachen, Deutschland|50.78|6.08
Jamal Musiala|Stuttgart, Deutschland|48.78|9.18
Kenan Karaman|Stuttgart, Deutschland|48.78|9.18
Rani Khedira|Stuttgart, Deutschland|48.78|9.18
Sami Khedira|Stuttgart, Deutschland|48.78|9.18
Mehmet Scholl|Karlsruhe, Deutschland|49.02|8.4
Felix Nmecha|Hamburg, Deutschland|53.55|10.0
Josha Vagnoman|Hamburg, Deutschland|53.55|10.0
Ermedin Demirović|Hamburg, Deutschland|53.55|10.0
Hauke Wahl|Hamburg, Deutschland|53.55|10.0
Jonathan Tah|Hamburg, Deutschland|53.55|10.0
Andreas Brehme|Hamburg, Deutschland|53.55|10.0
Kevin Großkreutz|Dortmund, Deutschland|51.51|7.47
Marco Reus|Dortmund, Deutschland|51.51|7.47
Fabian Reese|Kiel, Deutschland|54.32|10.14
Robert Andrich|Potsdam, Deutschland|52.4|13.06
Maximilian Eggestein|Hannover, Deutschland|52.37|9.74
Niclas Füllkrug|Hannover, Deutschland|52.37|9.74
Per Mertesacker|Hannover, Deutschland|52.37|9.74
Ridle Baku|Mainz, Deutschland|50.0|8.27
Angelo Stiller|München, Deutschland|48.14|11.57
Karim Adeyemi|München, Deutschland|48.14|11.57
Philipp Lahm|München, Deutschland|48.14|11.57
Franz Beckenbauer|München, Deutschland|48.14|11.57
Aleksandar Pavlović|München, Deutschland|48.14|11.57
Niklas Süle|Frankfurt am Main, Deutschland|50.11|8.68
Marlon Ritter|Essen, Deutschland|51.45|7.01
Leroy Sané|Essen, Deutschland|51.45|7.01
Atakan Karazor|Essen, Deutschland|51.45|7.01
Jamie Leweling|Nürnberg, Deutschland|49.45|11.08
David Raum|Nürnberg, Deutschland|49.45|11.08
Leon Goretzka|Bochum, Deutschland|51.48|7.22
Rocco Reitz|Duisburg, Deutschland|51.43|6.76
Hakan Çalhanoğlu|Mannheim, Deutschland|49.49|8.47
Pascal Groß|Mannheim, Deutschland|49.49|8.47
Mesut Özil|Gelsenkirchen, Deutschland|51.51|7.09
Matthias Ginter|Freiburg im Breisgau, Deutschland|47.99|7.85
Marvin Friedrich|Kassel, Deutschland|51.32|9.5
Nadiem Amiri|Ludwigshafen am Rhein, Deutschland|49.48|8.44
André Schürrle|Ludwigshafen am Rhein, Deutschland|49.48|8.44
Felix Klaus|Osnabrück, Deutschland|52.28|8.04
Jonas Hofmann|Heidelberg, Deutschland|49.41|8.69
Jonathan Burkardt|Darmstadt, Deutschland|49.87|8.65
Can Uzun|Regensburg, Deutschland|49.02|12.08
Ansgar Knauff|Göttingen, Deutschland|51.53|9.94
Mats Hummels|Bergisch Gladbach, Deutschland|50.99|7.14
Lothar Matthäus|Erlangen, Deutschland|49.59|11.01
Robin Koch|Kaiserslautern, Deutschland|49.44|7.77
Patrick Mainka|Gütersloh, Deutschland|51.9|8.38
Rudi Völler|Hanau, Deutschland|50.13|8.92
Julian Draxler|Gladbeck, Deutschland|51.57|6.98
Philipp Hofmann|Arnsberg, Deutschland|51.4|8.06
Benjamin Henrichs|Bocholt, Deutschland|51.83|6.62
Maximilian Beier|Brandenburg an der Havel, Deutschland|52.41|12.55
Jürgen Klinsmann|Göppingen, Deutschland|48.7|9.65
Michael Ballack|Görlitz, Deutschland|51.16|14.99
Florian Wirtz|Pulheim, Deutschland|51.0|6.8
Nico Schlotterbeck|Waiblingen, Deutschland|48.83|9.32
Marnon Busch|Stade, Deutschland|53.6|9.48
Nathaniel Brown|Amberg, Deutschland|49.44|11.85
Marvin Wanitzek|Bruchsal, Deutschland|49.13|8.6
Maximilian Arnold|Riesa, Deutschland|51.31|13.29
Fabian Klos|Gifhorn, Deutschland|52.49|10.55
Bukayo Saka|Ealing, Vereinigtes Königreich|51.51|-0.31
Ashley Cole|Stepney, Vereinigtes Königreich|51.52|-0.05
Michael Owen|Chester, Vereinigtes Königreich|53.2|-2.88
Eberechi Eze|Greenwich, Vereinigtes Königreich|51.48|0.0
Scott McTominay|Lancaster, Vereinigtes Königreich|54.05|-2.8
John Terry|Barking, Vereinigtes Königreich|51.54|0.08
Jadon Sancho|Camberwell, Vereinigtes Königreich|51.47|-0.09
Morgan Rogers|Halesowen, Vereinigtes Königreich|52.45|-2.05
Jude Bellingham|Stourbridge, Vereinigtes Königreich|52.46|-2.15
Frank Lampard|Romford, Vereinigtes Königreich|51.58|0.18
Kaká|Gama, Brasilien|-16.02|-48.07
Pepe|Maceió, Brasilien|-9.67|-35.73
Deco|São Bernardo do Campo, Brasilien|-23.69|-46.56
Gabriel Martinelli|Guarulhos, Brasilien|-23.47|-46.53
João Pedro|Ribeirão Preto, Brasilien|-21.18|-47.81
Diego|Ribeirão Preto, Brasilien|-21.18|-47.81
Casemiro|São José dos Campos, Brasilien|-23.18|-45.89
Naldo|Londrina, Brasilien|-23.31|-51.16
Giovane Élber|Londrina, Brasilien|-23.31|-51.16
Neymar|Mogi das Cruzes, Brasilien|-23.52|-46.19
Dani Alves|Juazeiro, Brasilien|-9.41|-40.5
Roberto Carlos|Garça, Brasilien|-22.22|-49.65
Joshua Kimmich|Rottweil, Deutschland|48.17|8.62
Bastian Schweinsteiger|Kolbermoor, Deutschland|47.85|12.07
Gerd Müller|Nördlingen, Deutschland|48.85|10.5
Deniz Undav|Varel, Deutschland|53.4|8.14
Lennart Karl|Frammersbach, Deutschland|50.07|9.47
Ivica Olić|Davor, Kroatien|45.12|17.52
Enzo Fernández|San Martín, Argentinien|-34.58|-58.54
Carlos Tévez|Ciudadela, Argentinien|-34.63|-58.53
Exequiel Palacios|Famaillá, Argentinien|-27.05|-65.4
Patrik Schick|Prag, Tschechien|50.09|14.42
Alexis Sánchez|Tocopilla, Chile|-22.09|-70.2
Claudio Pizarro|Callao, Peru|-12.05|-77.14
Josko Gvardiol|Zagreb, Kroatien|45.81|15.98
Josip Brekalo|Zagreb, Kroatien|45.81|15.98
Davor Šuker|Osijek, Kroatien|45.56|18.67
Ivan Perišić|Split, Kroatien|43.51|16.44
Luka Modrić|Zadar, Kroatien|44.11|15.23
Mario Mandžukić|Slavonski Brod, Kroatien|45.16|18.01
Moisés Caicedo|Santo Domingo de los Colorados, Ecuador|-0.25|-79.17
Arturo Vidal|Santiago de Chile, Chile|-33.44|-70.65
Luis Díaz|Barrancas, Kolumbien|10.96|-72.79
Edin Džeko|Sarajevo, Bosnien und Herzegowina|43.86|18.41
Branimir Hrgota|Zenica, Bosnien und Herzegowina|44.2|17.9
Samuel Eto'o|Douala, Kamerun|4.05|9.7
Miloš Veljković|Belgrad, Serbien|44.82|20.46
Dušan Vlahović|Belgrad, Serbien|44.82|20.46
Edmond Tapsoba|Ouagadougou, Burkina Faso|12.37|-1.53
Javier Zanetti|Buenos Aires, Argentinien|-34.6|-58.38
Naby Keïta|Conakry, Guinea|9.51|-13.71
Jay-Jay Okocha|Enugu, Nigeria|6.44|7.49
Nicolas Jackson|Senegal, Senegal|14.37|-14.28
Patrick Vieira|Dakar, Senegal|14.67|-17.43
Park Ji-sung|Seoul, Südkorea|37.56|126.99
Marc Guéhi|Abidjan, Elfenbeinküste|5.34|-4.03
Didier Drogba|Abidjan, Elfenbeinküste|5.34|-4.03
Fikayo Tomori|Calgary, Kanada|51.05|-114.06
Alexander Sørloth|Trondheim, Norwegen|63.44|10.4
John Carew|Lørenskog, Norwegen|59.9|10.96
Folarin Balogun|Brooklyn, Vereinigte Staaten|40.65|-73.95
Fernando Torres|Madrid, Spanien|40.42|-3.7
Joshua King|Oslo, Norwegen|59.91|10.74
John Arne Riise|Molde, Norwegen|62.73|7.18
Ole Gunnar Solskjær|Kristiansund, Norwegen|63.11|7.73
Christian Pulisic|Hershey, Vereinigte Staaten|40.28|-76.65
Juan Mata|Villafranca Montes de Oca, Spanien|42.39|-3.31
David Villa|Langreo, Spanien|43.29|-5.68
Raúl|Madrid, Spanien|40.42|-3.7
Isco|Benalmádena, Spanien|36.6|-4.55
Marco Asensio|Calvià, Spanien|39.57|2.52
Javi Martínez|Estella, Spanien|42.67|-2.03
Dries Mertens|Löwen, Belgien|50.88|4.7
Marouane Fellaini|Etterbeek, Belgien|50.84|4.39
Leandro Trossard|Maasmechelen, Belgien|51.0|5.7
Dodi Lukébakio|Asse, Belgien|50.9|4.2
Mousa Dembélé|Wilrijk, Belgien|51.17|4.38
Axel Witsel|Lüttich, Belgien|50.64|5.57
Orel Mangala|Groß-Brüssel, Belgien|50.85|4.35
Radja Nainggolan|Antwerpen, Belgien|51.22|4.4
Charles De Ketelaere|Brügge, Belgien|51.21|3.22
Divock Origi|Ostende, Belgien|51.23|2.92
Jan Vertonghen|Sint-Niklaas, Belgien|51.16|4.14
Adnan Januzaj|Brüssel, Belgien|50.85|4.35
Jari Litmanen|Lahti, Finnland|60.98|25.65
Sami Hyypiä|Porvoo, Finnland|60.39|25.66
Markus Rosenberg|Malmö, Schweden|55.58|13.0
Michael Laudrup|Frederiksberg, Dänemark|55.68|12.53
Pierre-Emile Højbjerg|Kopenhagen, Dänemark|55.68|12.57
Daniel Jensen|Kopenhagen, Dänemark|55.68|12.57
Jon Dahl Tomasson|Kopenhagen, Dänemark|55.68|12.57
Nicklas Bendtner|Kopenhagen, Dänemark|55.68|12.57
Ebbe Sand|Hadsund, Dänemark|56.72|10.12
Daniel Agger|Hvidovre Kommune, Dänemark|55.65|12.48
Christian Eriksen|Middelfart, Dänemark|55.51|9.73
Andreas Christensen|Lillerød, Dänemark|55.87|12.36
Henrik Larsson|Helsingborg, Schweden|56.04|12.72
Emil Forsberg|Sundsvall, Schweden|62.4|17.29
Sebastian Giovinco|Turin, Italien|45.08|7.68
Claudio Marchisio|Turin, Italien|45.08|7.68
Gianluca Zambrotta|Como, Italien|45.81|9.09
Federico Chiesa|Genua, Italien|44.41|8.93
Christian Vieri|Bologna, Italien|44.49|11.34
Marco Borriello|Neapel, Italien|40.84|14.25
Bernardo Corradi|Siena, Italien|43.32|11.33
Fabrizio Ravanelli|Perugia, Italien|43.11|12.39
Antonio Cassano|Bari, Italien|41.13|16.87
Moise Kean|Vercelli, Italien|45.33|8.42
Gianluca Vialli|Cremona, Italien|45.13|10.02
Fabio Quagliarella|Castellammare di Stabia, Italien|40.69|14.48
Nicolò Zaniolo|Massa, Italien|44.03|10.13
Federico Bernardeschi|Carrara, Italien|44.08|10.1
Marco Materazzi|Lecce, Italien|40.35|18.17
Leonardo Bonucci|Viterbo, Italien|42.42|12.1
Alberto Gilardino|Biella, Italien|45.57|8.05
Fabio Grosso|Rom, Italien|41.89|12.48
Alessandro Nesta|Rom, Italien|41.89|12.48
Daniele De Rossi|Rom, Italien|41.89|12.48
Paolo Di Canio|Rom, Italien|41.89|12.48
Alessandro Costacurta|Jerago con Orago, Italien|45.7|8.8
Matteo Darmian|Legnano, Italien|45.6|8.91
Roberto Baggio|Caldogno, Italien|45.61|11.51
Emanuele Giaccherini|Bibbiena, Italien|43.7|11.81
Gennaro Gattuso|Corigliano Calabro, Italien|39.6|16.52
Jakub Błaszczykowski|Truskolasy, Polen|50.87|18.83
Piotr Trochowski|Dirschau, Polen|54.09|18.79
Arkadiusz Milik|Tychy, Polen|50.12|18.99
Lorenzo Insigne|Frattamaggiore, Italien|40.94|14.27
Ciro Immobile|Torre Annunziata, Italien|40.76|14.44
Andrea Barzagli|Fiesole, Italien|43.8|11.3
Cristian Zaccardo|Formigine, Italien|44.57|10.85
Andrea Belotti|Calcinate, Italien|45.62|9.8
Giampaolo Pazzini|Pescia, Italien|43.9|10.69
Franco Baresi|Travagliato, Italien|45.52|10.08
Davide Zappacosta|Sora, Italien|41.72|13.62
Alessio Romagnoli|Anzio, Italien|41.45|12.63
Gianfranco Zola|Oliena, Italien|40.27|9.4
Luuk de Jong|Aigle, Schweiz|46.32|6.96
Manuel Akanji|Neftenbach, Schweiz|47.53|8.67
Oliver Neuville|Locarno, Schweiz|46.17|8.8
Martin Hinteregger|St. Veit an der Glan, Österreich|46.77|14.36
Christoph Baumgartner|Horn, Österreich|48.67|15.66
Marko Arnautović|Wien, Österreich|48.21|16.37
Brian Laudrup|Wien, Österreich|48.21|16.37
Georginio Wijnaldum|Rotterdam, Niederlande|51.92|4.48
Royston Drenthe|Rotterdam, Niederlande|51.92|4.48
Giovanni van Bronckhorst|Rotterdam, Niederlande|51.92|4.48
Nathan Aké|Den Haag, Niederlande|52.08|4.31
Roy Makaay|Wijchen, Niederlande|51.81|5.72
Joshua Zirkzee|Schiedam, Niederlande|51.92|4.4
Dirk Kuyt|Katwijk, Niederlande|52.2|4.42
Justin Kluivert|Zaandam, Niederlande|52.44|4.84
Kevin Strootman|Ridderkerk, Niederlande|51.87|4.6
Marten de Roon|Zwijndrecht, Niederlande|51.82|4.61
Hakim Ziyech|Dronten, Niederlande|52.52|5.71
Khalid Boulahrouz|Maassluis, Niederlande|51.92|4.26
Johan Cruyff|Amsterdam, Niederlande|52.37|4.88
Donyell Malen|Wieringen, Niederlande|52.9|4.97
Eljero Elia|Voorburg, Niederlande|52.07|4.36
Samir Nasri|Marseille, Frankreich|43.3|5.38
Robert Pirès|Reims, Frankreich|49.27|4.03
Florent Malouda|Cayenne, Frankreich|4.94|-52.34
Danny Welbeck|Manchester, Vereinigtes Königreich|53.48|-2.25
Jack Wilshere|Stevenage, Vereinigtes Königreich|51.9|-0.2
Ashley Young|Stevenage, Vereinigtes Königreich|51.9|-0.2
Ross Barkley|Liverpool, Vereinigtes Königreich|53.41|-2.99
Gareth Barry|Hastings, Vereinigtes Königreich|50.85|0.58
Glen Johnson|Greenwich, Vereinigtes Königreich|51.48|0.0
Joe Cole|London Borough of Islington, Vereinigtes Königreich|51.54|-0.1
James Milner|Leeds, Vereinigtes Königreich|53.8|-1.54
Kieran Trippier|Bury, Vereinigtes Königreich|53.59|-2.3
Didier Deschamps|Bayonne, Frankreich|43.49|-1.48
Adil Rami|Bastia, Frankreich|42.7|9.45
Amine Adli|Béziers, Frankreich|43.34|3.22
Louis Saha|13. Arrondissement von Paris, Frankreich|48.83|2.36
Emmanuel Petit|Dieppe, Frankreich|49.92|1.07
Laurent Blanc|Alès, Frankreich|44.13|4.08
Hatem Ben Arfa|Clamart, Frankreich|48.8|2.26
Moussa Dembélé|Pontoise, Frankreich|49.05|2.1
Nicolas Pépé|Mantes-la-Jolie, Frankreich|48.99|1.72
Moussa Sissoko|Le Blanc-Mesnil, Frankreich|48.94|2.46
Benjamin Mendy|Longjumeau, Frankreich|48.7|2.3
Jérémy Ménez|Longjumeau, Frankreich|48.7|2.3
Bixente Lizarazu|Saint-Jean-de-Luz, Frankreich|43.39|-1.66
Christophe Dugarry|Lormont, Frankreich|44.88|-0.52
Nicolas Anelka|Le Chesnay, Frankreich|48.82|2.13
Presnel Kimpembe|Beaumont-sur-Oise, Frankreich|49.14|2.29
Anthony Martial|Massy, Frankreich|48.73|2.28
Lilian Thuram|Pointe-à-Pitre, Frankreich|16.24|-61.53
Gabriel Jesus|São Paulo, Brasilien|-23.55|-46.63
Malcom|São Paulo, Brasilien|-23.55|-46.63
Ewerthon|São Paulo, Brasilien|-23.55|-46.63
Paulo Sérgio|São Paulo, Brasilien|-23.55|-46.63
Lucas Moura|São Paulo, Brasilien|-23.55|-46.63
Júlio Baptista|São Paulo, Brasilien|-23.55|-46.63
Paulinho|São Paulo, Brasilien|-23.55|-46.63
Cacau|Santo André, Brasilien|-23.65|-46.53
Dante|Salvador, Brasilien|-12.98|-38.49
Fred|Belo Horizonte, Brasilien|-19.93|-43.94
Lincoln|Belo Horizonte, Brasilien|-19.93|-43.94
Dedê|Belo Horizonte, Brasilien|-19.93|-43.94
Gerald Asamoah|Mampong, Ghana|7.07|-1.4
Marcel Desailly|Accra, Ghana|5.56|-0.2
Noussair Mazraoui|Leiderdorp, Niederlande|52.16|4.53
Matthijs de Ligt|Leiderdorp, Niederlande|52.16|4.53
Memphis Depay|Moordrecht, Niederlande|51.99|4.67
Marc Overmars|Emst, Niederlande|52.31|5.97
Mark van Bommel|Maasbracht, Niederlande|51.15|5.88
Micky van de Ven|Wormer, Niederlande|52.5|4.81
Joris Mathijsen|Goirle, Niederlande|51.52|5.07
Jordi Cruyff|Amsterdam, Niederlande|52.37|4.88
Patrick Kluivert|Amsterdam, Niederlande|52.37|4.88
Nigel de Jong|Amsterdam, Niederlande|52.37|4.88
Dennis Bergkamp|Amsterdam, Niederlande|52.37|4.88
Ryan Babel|Amsterdam, Niederlande|52.37|4.88
Ruud Gullit|Amsterdam, Niederlande|52.37|4.88
Frank Rijkaard|Amsterdam, Niederlande|52.37|4.88
Daley Blind|Amsterdam, Niederlande|52.37|4.88
Marco van Basten|Utrecht, Niederlande|52.09|5.12
Boudewijn Zenden|Maastricht, Niederlande|50.87|5.68
Phillip Cocu|Eindhoven, Niederlande|51.43|5.48
Cody Gakpo|Eindhoven, Niederlande|51.43|5.48
Davy Klaassen|Hilversum, Niederlande|52.23|5.18
Frank de Boer|Hoorn, Niederlande|52.65|5.07
Bas Dost|Deventer, Niederlande|52.25|6.17
Jaap Stam|Kampen, Niederlande|52.55|5.92
Charles Aránguiz|Puente Alto, Chile|-33.62|-70.58
Alexandre Lacazette|Lyon, Frankreich|45.77|4.83
Aymeric Laporte|Agen, Frankreich|44.2|0.62
Gaël Clichy|Toulouse, Frankreich|43.6|1.44
Blaise Matuidi|Toulouse, Frankreich|43.6|1.44
Marcos Rojo|La Plata, Argentinien|-34.93|-57.95
Juan Sebastián Verón|La Plata, Argentinien|-34.93|-57.95
Giovani Lo Celso|Rosario, Argentinien|-32.96|-60.64
Santiago Solari|Rosario, Argentinien|-32.96|-60.64
Mauro Icardi|Rosario, Argentinien|-32.96|-60.64
Maxi Rodríguez|Rosario, Argentinien|-32.96|-60.64
Rodrigo Palacio|Bahía Blanca, Argentinien|-38.72|-62.27
Maximilian Philipp|Berlin, Deutschland|52.52|13.38
Robin Gosens|Emmerich am Rhein, Deutschland|51.84|6.25
Michael Carrick|Wallsend, Vereinigtes Königreich|54.99|-1.53
Darren Bent|Tooting, Vereinigtes Königreich|51.43|-0.17
Gary Cahill|Dronfield, Vereinigtes Königreich|53.3|-1.47
Jermain Defoe|Beckton (London), Vereinigtes Königreich|51.51|0.07
Jack Grealish|Birmingham, Vereinigtes Königreich|52.48|-1.9
Daniel Sturridge|Birmingham, Vereinigtes Königreich|52.48|-1.9
Mason Mount|Portsmouth, Vereinigtes Königreich|50.81|-1.09
Emile Heskey|Leicester, Vereinigtes Königreich|52.64|-1.13
Gary Lineker|Leicester, Vereinigtes Königreich|52.64|-1.13
Chris Smalling|Greenwich, Vereinigtes Königreich|51.48|0.0
Jordan Henderson|Sunderland, Vereinigtes Königreich|54.9|-1.38
Giovanni Reyna|Sunderland, Vereinigtes Königreich|54.9|-1.38
Paul Gascoigne|Gateshead, Vereinigtes Königreich|54.95|-1.6
Peter Crouch|Macclesfield, Vereinigtes Königreich|53.26|-2.13
Douglas Costa|Sapucaia do Sul, Brasilien|-29.84|-51.14
Luiz Gustavo|Pindamonhangaba, Brasilien|-22.92|-45.46
Alex Sandro|Catanduva, Brasilien|-21.14|-48.97
Josué|Vitória de Santo Antão, Brasilien|-8.13|-35.31
Jorginho|Imbituba, Brasilien|-28.24|-48.67
Edmílson|Taquaritinga, Brasilien|-21.41|-48.51
Gilberto Silva|Lagoa da Prata, Brasilien|-20.02|-45.54
Ramires|Barra do Piraí, Brasilien|-22.47|-43.83
Grafite|Campo Limpo Paulista, Brasilien|-23.21|-46.78
Alexandre Pato|Pato Branco, Brasilien|-26.23|-52.67
Danilo|Bicas, Brasilien|-21.73|-43.06
Kléberson|Uraí, Brasilien|-23.2|-50.8
Diego Costa|Lagarto, Brasilien|-10.92|-37.65
Márcio Amoroso|Brasília, Brasilien|-15.79|-47.88
Kevin Kuranyi|Rio de Janeiro, Brasilien|-22.91|-43.21
Allan|Rio de Janeiro, Brasilien|-22.91|-43.21
Juan|Rio de Janeiro, Brasilien|-22.91|-43.21
Emerson|Pelotas, Brasilien|-31.77|-52.34
Matheus Cunha|João Pessoa, Brasilien|-7.12|-34.88
Roberto Firmino|Maceió, Brasilien|-9.67|-35.73
Marcelo Bordon|Ribeirão Preto, Brasilien|-21.18|-47.81
Fernandinho|Londrina, Brasilien|-23.31|-51.16
Rafinha|Londrina, Brasilien|-23.31|-51.16
Marcelinho|Campina Grande, Brasilien|-7.23|-35.88
Robinho|São Vicente, Brasilien|-23.97|-46.39
Maicon|Novo Hamburgo, Brasilien|-29.68|-51.13
Oscar|Americana, Brasilien|-22.74|-47.33
David Luiz|Diadema, Brasilien|-23.69|-46.62
Richarlison|Nova Venécia, Brasilien|-18.71|-40.4
Ailton|Mogeiro, Brasilien|-7.3|-35.48
Filipe Luís|Jaraguá do Sul, Brasilien|-26.49|-49.07
Andreas Möller|Frankfurt am Main, Deutschland|50.11|8.68
Kevin Volland|Marktoberdorf, Deutschland|47.77|10.62
Lars Stindl|Waghäusel, Deutschland|49.25|8.52
Mario Gómez|Riedlingen, Deutschland|48.16|9.47
Max Kruse|Reinbek, Deutschland|53.51|10.25
Salih Özcan|Köln, Deutschland|50.94|6.96
Dennis Aogo|Karlsruhe, Deutschland|49.02|8.4
Oliver Bierhoff|Karlsruhe, Deutschland|49.02|8.4
Sandro Wagner|München, Deutschland|48.14|11.57
Matthias Sammer|Dresden, Deutschland|51.05|13.74
Emre Can|Frankfurt am Main, Deutschland|50.11|8.68
Marcell Jansen|Mönchengladbach, Deutschland|51.2|6.43
Hamit Altıntop|Gelsenkirchen, Deutschland|51.51|7.09
Kevin Kampl|Solingen, Deutschland|51.17|7.08
Kenan Yıldız|Regensburg, Deutschland|49.02|12.08
Bernd Schneider|Jena, Deutschland|50.93|11.59
Nuri Şahin|Lüdenscheid, Deutschland|51.22|7.63
Karl-Heinz Rummenigge|Lippstadt, Deutschland|51.67|8.35
Lewis Holtby|Erkelenz, Deutschland|51.08|6.32
Lukas Klostermann|Herdecke, Deutschland|51.4|7.43
Pavel Nedvěd|Cheb, Tschechien|50.08|12.37
Jan Koller|Smetanova Lhota, Tschechien|49.45|14.09
Marko Marin|Gradiška, Bosnien und Herzegowina|45.13|17.25
Dejan Lovren|Zenica, Bosnien und Herzegowina|44.2|17.9
Marcelo Salas|Temuco, Chile|-38.74|-72.59
Dimitar Berbatow|Blagoewgrad, Bulgarien|42.01|23.09
Filip Kostić|Kragujevac, Serbien|44.01|20.92
Luka Jović|Loznica, Serbien|44.53|19.23
Gylfi Sigurðsson|Reykjavík, Island|64.15|-21.93
Martín Demichelis|Justiniano Posse, Argentinien|-32.88|-62.67
Fernando Redondo|Adrogué, Argentinien|-34.8|-58.38
Javier Saviola|Belgrano, Argentinien|-34.56|-58.46
Diego Milito|Bernal, Argentinien|-34.7|-58.28
Gary Medel|Santiago de Chile, Chile|-33.44|-70.65
Iván Zamorano|Santiago de Chile, Chile|-33.44|-70.65
Dejan Stanković|Belgrad, Serbien|44.82|20.46
Andrij Schewtschenko|Jahotyn, Ukraine|50.26|31.78
Christo Stoitschkow|Plowdiw, Bulgarien|42.14|24.74
Gabriel Batistuta|Reconquista, Argentinien|-29.14|-59.64
Mauro Camoranesi|Tandil, Argentinien|-37.32|-59.13
Esteban Cambiasso|Partido San Fernando, Argentinien|-34.45|-58.57
Lucas Barrios|San Fernando, Argentinien|-34.44|-58.56
Juan Román Riquelme|San Fernando, Argentinien|-34.44|-58.56
Hernán Crespo|Florida, Argentinien|-34.52|-58.5
Ezequiel Lavezzi|Villa Gobernador Gálvez, Argentinien|-33.03|-60.63
Leandro Paredes|San Justo, Argentinien|-34.68|-58.55
Rodrigo De Paul|Sarandí, Argentinien|-34.68|-58.33
Erik Lamela|Buenos Aires, Argentinien|-34.6|-58.38
Pablo Zabaleta|Buenos Aires, Argentinien|-34.6|-58.38
Nicolás Otamendi|Buenos Aires, Argentinien|-34.6|-58.38
Mahmoud Dahoud|Amude, Syrien|37.1|40.93
Kolo Touré|Bouaké, Elfenbeinküste|7.68|-5.03
Gervinho|Anyama, Elfenbeinküste|5.49|-4.05
Eric Bailly|Bingerville, Elfenbeinküste|5.35|-3.9
Roque Santa Cruz|Asunción, Paraguay|-25.28|-57.63
Claude Makélélé|Kinshasa, Demokratische Republik Kongo|-4.32|15.31
Christian Benteke|Kinshasa, Demokratische Republik Kongo|-4.32|15.31
Patrice Evra|Dakar, Senegal|14.67|-17.43
Clarence Seedorf|Paramaribo, Suriname|5.87|-55.17
Jimmy Floyd Hasselbaink|Paramaribo, Suriname|5.87|-55.17
Edgar Davids|Paramaribo, Suriname|5.87|-55.17
Breel Embolo|Yaoundé, Kamerun|3.86|11.52
Hiroki Itō|Hamamatsu, Japan|34.71|137.73
Hidetoshi Nakata|Kōfu, Japan|35.66|138.57
Keisuke Honda|Settsu, Japan|34.78|135.56
Daichi Kamada|Iyo, Japan|33.76|132.7
Maya Yoshida|Nagasaki, Japan|32.75|129.88
Atsuto Uchida|Kannami, Japan|35.09|138.95
Marc Bartra|Sant Jaume dels Domenys, Spanien|41.3|1.56
Lucas Vázquez|Curtis, Spanien|43.14|-8.04
Fernando Morientes|Cáceres, Spanien|39.47|-6.37
Iago Aspas|Moaña, Spanien|42.31|-8.74
Denis Suárez|Salceda de Caselas, Spanien|42.1|-8.56
Míchel Salgado|As Neves, Spanien|42.09|-8.41
Marcos Llorente|Barcelona, Spanien|41.38|2.18
Héctor Bellerín|Barcelona, Spanien|41.38|2.18
Luis García|Badalona, Spanien|41.43|2.23
Pablo Sarabia|Madrid, Spanien|40.42|-3.7
Koke|Madrid, Spanien|40.42|-3.7
Ander Herrera|Bilbao, Spanien|43.26|-2.94
Roy Keane|Cork, Irland|51.9|-8.47
Alberto Moreno|Sevilla, Spanien|37.39|-6.0
Roberto Soldado|Valencia, Spanien|39.47|-0.38
Brahim Díaz|Málaga, Spanien|36.72|-4.42
Mikel Merino|Pamplona, Spanien|42.82|-1.65
Nacho Monreal|Pamplona, Spanien|42.82|-1.65
Fernando Llorente|Pamplona, Spanien|42.82|-1.65
Iván Campo|Donostia-San Sebastián, Spanien|43.32|-1.98
Mikel Arteta|Donostia-San Sebastián, Spanien|43.32|-1.98
Jesé|Las Palmas de Gran Canaria, Spanien|28.13|-15.43
Iván Helguera|Santander, Spanien|43.47|-3.8
Luis Enrique|Gijón, Spanien|43.53|-5.68
Keita Baldé|Arbúcies, Spanien|41.82|2.51
Gerard Deulofeu|Riudarenes, Spanien|41.82|2.72
Pedro|Santa Cruz de Tenerife, Spanien|28.47|-16.25
Jordi Alba|L’Hospitalet de Llobregat, Spanien|41.36|2.1
Damien Duff|Ballyboden, Irland|53.28|-6.29
Robbie Keane|Tallaght, Irland|53.29|-6.36
Paco Alcácer|Torrent, Spanien|39.44|-0.47
Jesús Navas|Los Palacios y Villafranca, Spanien|37.16|-5.92
Gavi|Los Palacios y Villafranca, Spanien|37.16|-5.92
Fernando Hierro|Vélez-Málaga, Spanien|36.78|-4.1
Bojan Krkić|Linyola, Spanien|41.71|0.91
José Antonio Reyes|Utrera, Spanien|37.18|-5.78
Borja Mayoral|Parla, Spanien|40.24|-3.77
Juan Bernat|Cullera, Spanien|39.17|-0.25
Raúl Albiol|Vilamarxant, Spanien|39.57|-0.62
Jannik Vestergaard|Kopenhagen, Dänemark|55.68|12.57
Ebi Smolarek|Łódź, Polen|51.75|19.47
Haris Seferović|Sursee, Schweiz|47.17|8.11
Landon Donovan|Ontario, Vereinigte Staaten|34.05|-117.63
Josh Sargent|O’Fallon, Vereinigte Staaten|38.78|-90.71
Clint Dempsey|Nacogdoches, Vereinigte Staaten|31.61|-94.65
Cengiz Ünder|Sındırgı, Türkei|39.24|28.18
Emre Belözoğlu|Zeytinburnu, Türkei|41.01|28.91
Hasan Salihamidžić|Istanbul, Türkei|41.01|28.96
DaMarcus Beasley|Fort Wayne, Vereinigte Staaten|41.08|-85.14
Aleksandar Dragović|Wien, Österreich|48.21|16.37
Andreas Herzog|Wien, Österreich|48.21|16.37
André Gomes|Grijó, Portugal|41.03|-8.58
Diogo Jota|Freguesia de Massarelos, Portugal|41.15|-8.63
Fernando Couto|Espinho, Portugal|41.01|-8.64
João Palhinha|Lissabon, Portugal|38.71|-9.14
Nélson Semedo|Lissabon, Portugal|38.71|-9.14
Costinha|Lissabon, Portugal|38.71|-9.14
Maniche|Lissabon, Portugal|38.71|-9.14
Oscar Wendt|Skövde, Schweden|58.4|13.85
Josip Drmić|Lachen, Schweiz|47.19|8.86
Gökhan Inler|Olten, Schweiz|47.35|7.91
Philippe Senderos|Genf, Schweiz|46.2|6.15
Ciriaco Sforza|Wohlen, Schweiz|47.35|8.28
Piotr Zieliński|Ząbkowice Śląskie, Polen|50.59|16.81
Krzysztof Piątek|Dzierżoniów, Polen|50.73|16.65
Jacek Krzynówek|Kamieńsk, Polen|51.2|19.5
José María Giménez|Toledo, Uruguay|-34.74|-56.09
Manuel Ugarte|Montevideo, Uruguay|-34.91|-56.19
Gustavo Poyet|Montevideo, Uruguay|-34.91|-56.19
Emanuel Pogatetz|Graz, Österreich|47.07|15.44
Florian Kainz|Graz, Österreich|47.07|15.44
Michael Gregoritsch|Graz, Österreich|47.07|15.44
Julian Baumgartlinger|Salzburg, Österreich|47.8|13.04
Denis Zakaria|Genf, Schweiz|46.2|6.15
Ricardo Rodríguez|Zürich, Schweiz|47.37|8.54
Eren Derdiyok|Basel, Schweiz|47.56|7.59
Raúl Jiménez|Municipio Tepeji del Río de Ocampo, Mexiko|19.91|-99.34
Hirving Lozano|Mexiko-Stadt, Mexiko|19.35|-99.14
Giovani dos Santos|Mexiko-Stadt, Mexiko|19.35|-99.14
Kwadwo Asamoah|Accra, Ghana|5.56|-0.2
Mohammed Kudus|Accra, Ghana|5.56|-0.2
Michael Essien|Accra, Ghana|5.56|-0.2
Rodrigo Bentancur|Colonia del Sacramento, Uruguay|-34.47|-57.84
Christian Fuchs|Neunkirchen, Österreich|47.73|16.08
Florian Grillitsch|Neunkirchen, Österreich|47.73|16.08
Guido Burgstaller|Villach, Österreich|46.62|13.83
Faouzi Ghoulam|Saint-Priest-en-Jarez, Frankreich|45.47|4.38
Marouane Chamakh|Tonneins, Frankreich|44.39|0.31
Abdou Diallo|Tours, Frankreich|47.39|0.69
Alassane Pléa|Lille, Frankreich|50.63|3.06
Omar Marmoush|Kairo, Ägypten|30.04|31.24
Carlos Vela|Cancún, Mexiko|21.16|-86.82
Marco Fabián|Guadalajara, Mexiko|20.68|-103.34
Carlos Salcedo|Guadalajara, Mexiko|20.68|-103.34
Andrés Guardado|Guadalajara, Mexiko|20.68|-103.34
Kostas Manolas|Naxos, Griechenland|37.08|25.47
Angelos Charisteas|Serres, Griechenland|41.08|23.55
Kyriakos Papadopoulos|Katerini, Griechenland|40.27|22.51
Kalidou Koulibaly|Saint-Dié-des-Vosges, Frankreich|48.28|6.95
Anthony Modeste|Cannes, Frankreich|43.55|7.02
Johan Micoud|Cannes, Frankreich|43.55|7.02
Ismaël Bennacer|Arles, Frankreich|43.68|4.63
Djibril Cissé|Arles, Frankreich|43.68|4.63
Hakan Şükür|Adapazarı, Türkei|40.78|30.4
Arda Turan|Fatih, Türkei|41.01|28.95
Conor Gallagher|Epsom, Vereinigtes Königreich|51.34|-0.27
Andros Townsend|Leytonstone, Vereinigtes Königreich|51.57|0.01
Ian Rush|St Asaph, Vereinigtes Königreich|53.26|-3.44
Reece Oxford|Edmonton, Vereinigtes Königreich|51.62|-0.07
Ademola Lookman|Wandsworth, Vereinigtes Königreich|51.45|-0.19
Luke Shaw|Kingston-upon-Thames, Vereinigtes Königreich|51.41|-0.3
Ruben Loftus-Cheek|Lewisham, Vereinigtes Königreich|51.46|-0.01
Craig Bellamy|Cardiff, Vereinigtes Königreich|51.48|-3.18
Kalvin Phillips|Leeds, Vereinigtes Königreich|53.8|-1.54
Harry Maguire|Sheffield, Vereinigtes Königreich|53.38|-1.47
John Stones|Barnsley, Vereinigtes Königreich|53.55|-1.48
Diogo Dalot|Braga, Portugal|41.53|-8.42
Paulo Sousa|Viseu, Portugal|40.66|-7.91
Rui Costa|Amadora, Portugal|38.75|-9.23
Paulo Ferreira|Cascais, Portugal|38.7|-9.42
Hugo Almeida|Figueira da Foz, Portugal|40.15|-8.86
Ricardo Carvalho|Amarante, Portugal|41.27|-8.08
João Moutinho|Portimão, Portugal|37.13|-8.53
André Silva|Baguim do Monte, Portugal|41.19|-8.53
Paulo Futre|Montijo, Portugal|38.7|-8.98
Fábio Coentrão|Vila do Conde, Portugal|41.35|-8.75
Raffael|Fortaleza, Brasilien|-3.73|-38.53
Breno|Cruzeiro, Brasilien|-22.58|-44.96
Jan Schlaudraff|Waldbröl, Deutschland|50.88|7.62
Marius Wolf|Coburg, Deutschland|50.26|10.96
Holger Badstuber|Memmingen, Deutschland|47.99|10.18
Erik Durm|Pirmasens, Deutschland|49.2|7.6
Christoph Metzelder|Haltern am See, Deutschland|51.75|7.18
Nils Petersen|Wernigerode, Deutschland|51.84|10.79
Roberto Hilbert|Forchheim, Deutschland|49.72|11.06
Maurizio Gaudino|Brühl, Deutschland|49.4|8.54
Marko Rehmer|Berlin, Deutschland|52.52|13.38
Andrij Jarmolenko|Sankt Petersburg, Russland|59.95|30.32
Andreas Beck|Kemerowo, Russland|55.33|86.07
Mark Uth|Köln, Deutschland|50.94|6.96
Patrick Helmes|Köln, Deutschland|50.94|6.96
Joselu|Stuttgart, Deutschland|48.78|9.18
Sead Kolašinac|Karlsruhe, Deutschland|49.02|8.4
Levin Öztunalı|Hamburg, Deutschland|53.55|10.0
Otto Addo|Hamburg, Deutschland|53.55|10.0
Eric Maxim Choupo-Moting|Hamburg, Deutschland|53.55|10.0
Martin Harnik|Hamburg, Deutschland|53.55|10.0
Lars Ricken|Dortmund, Deutschland|51.51|7.47
Fabian Ernst|Hannover, Deutschland|52.37|9.74
Amin Younes|Düsseldorf, Deutschland|51.23|6.78
Fabian Johnson|München, Deutschland|48.14|11.57
Diego Contento|München, Deutschland|48.14|11.57
Markus Babbel|München, Deutschland|48.14|11.57
Andreas Ottl|München, Deutschland|48.14|11.57
Marcel Schmelzer|Magdeburg, Deutschland|52.13|11.64
Jan Kirchhoff|Frankfurt am Main, Deutschland|50.11|8.68
Jermaine Jones|Frankfurt am Main, Deutschland|50.11|8.68
Malik Tillman|Nürnberg, Deutschland|49.45|11.08
Joël Matip|Bochum, Deutschland|51.48|7.22
Gonzalo Castro|Wuppertal, Deutschland|51.27|7.18
Christian Wörns|Mannheim, Deutschland|49.49|8.47
Halil Altıntop|Gelsenkirchen, Deutschland|51.51|7.09
Alexander Madlung|Braunschweig, Deutschland|52.27|10.52
Darwin Núñez|Artigas, Uruguay|-30.4|-56.46
Matías Vecino|Canelones, Uruguay|-34.52|-56.28
Lucas Torreira|Fray Bentos, Uruguay|-33.12|-58.31
Jörg Heinrich|Rathenow, Deutschland|52.6|12.33
Patrick Herrmann|Uchtelfangen, Deutschland|49.38|7.02
Robert Prosinečki|Schwenningen, Deutschland|48.06|8.54
Max Meyer|Oberhausen, Deutschland|51.47|6.85
Mike Hanke|Hamm, Deutschland|51.68|7.82
Christoph Kramer|Solingen, Deutschland|51.17|7.08
Danny da Costa|Neuss, Deutschland|51.2|6.69
Christian Träsch|Ingolstadt, Deutschland|48.76|11.43
Luca Waldschmidt|Siegen, Deutschland|50.88|8.02
Moritz Volz|Siegen, Deutschland|50.88|8.02
Daniel Caligiuri|Villingen-Schwenningen, Deutschland|48.06|8.49
Sebastian Rudy|Villingen-Schwenningen, Deutschland|48.06|8.49
Philipp Max|Viersen, Deutschland|51.26|6.39
Mitchell Weiser|Troisdorf, Deutschland|50.82|7.16
Pierre-Michel Lasogga|Gladbeck, Deutschland|51.57|6.98
Sebastian Kehl|Fulda, Deutschland|50.55|9.68
Kerem Demirbay|Herten, Deutschland|51.6|7.13
Lars Bender|Rosenheim, Deutschland|47.86|12.13
Cenk Tosun|Wetzlar, Deutschland|50.57|8.5
Julian Weigl|Bad Aibling, Deutschland|47.86|12.01
Mohamed Zidan|Port Said, Ägypten|31.26|32.31
Mohamed Elneny|Mahalla al-Kubra, Ägypten|30.97|31.17
Rafael Márquez|Zamora, Mexiko|19.98|-102.28
Samuel Kuffour|Kumasi, Ghana|6.7|-1.62
Hans Sarpei|Tema, Ghana|5.67|-0.02
Peter Pekarík|Žilina, Slowakei|49.22|18.73
Miroslav Karhan|Trnava, Slowakei|48.38|17.59
Manu Koné|Colombes, Frankreich|48.92|2.25
Amine Harit|Pontoise, Frankreich|49.05|2.1
Demba Ba|Sèvres, Frankreich|48.82|2.21
Salif Sané|Lormont, Frankreich|44.88|-0.52
Ibrahima Traoré|Villepinte, Frankreich|48.96|2.53
Frédéric Kanouté|Sainte-Foy-lès-Lyon, Frankreich|45.73|4.8
Goran Pandev|Strumica, Nordmazedonien|41.44|22.64
Mario Yepes|Cali, Kolumbien|3.44|-76.52
Duván Zapata|Cali, Kolumbien|3.44|-76.52
Carlos Bacca|Barranquilla, Kolumbien|10.98|-74.8
Predrag Mijatović|Podgorica, Montenegro|42.44|19.26
Leon Bailey|Kingston, Jamaika|17.97|-76.79
Lee Kang-in|Incheon, Südkorea|37.46|126.65
Koo Ja-cheol|Chungju, Südkorea|37.02|127.88
Ji Dong-won|Jeju-si, Südkorea|33.51|126.52
Hwang Hee-chan|Chuncheon, Südkorea|37.87|127.73
Jarell Quansah|Warrington, Vereinigtes Königreich|53.39|-2.6
Mark Hughes|Wrexham, Vereinigtes Königreich|53.05|-2.99
Aaron Ramsey|Caerphilly, Vereinigtes Königreich|51.58|-3.22
Alexander Baumjohann|Waltrop, Deutschland|51.62|7.4
Dietmar Hamann|Waldsassen, Deutschland|50.0|12.3
Florian Neuhaus|Landsberg am Lech, Deutschland|48.05|10.87
Dennis Diekmeier|Thedinghausen, Deutschland|52.96|9.02
Marco Reich|Meisenheim, Deutschland|49.72|7.67
Andreas Görlitz|Weilheim in Oberbayern, Deutschland|47.83|11.13
Jens Nowotny|Malsch, Deutschland|48.88|8.33
Hanno Balitsch|Alsbach-Hähnlein, Deutschland|49.74|8.62
Sebastian Rode|Seeheim-Jugenheim, Deutschland|49.77|8.65
Robert Huth|Biesdorf, Deutschland|52.51|13.56
Carsten Ramelow|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Robert Kovač|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Christian Ziege|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Niko Kovač|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Oleksandr Sintschenko|Radomyschl, Ukraine|50.49|29.23
Dmytro Tschyhrynskyj|Isjaslaw, Ukraine|50.12|26.8
David Jarolím|Čáslav, Tschechien|49.91|15.39
Karel Poborský|Jindřichův Hradec, Tschechien|49.14|15.0
Milan Baroš|Vigantice, Tschechien|49.44|18.18
Mychajlo Mudryk|Krasnohrad, Ukraine|49.37|35.46
Andrij Woronin|Odessa, Ukraine|46.48|30.73
Anatolij Tymoschtschuk|Luzk, Ukraine|50.75|25.32
Marek Hamšík|Banská Bystrica, Slowakei|48.74|19.15
Milan Škriniar|Žiar nad Hronom, Slowakei|48.59|18.85
Patrik Berger|Prag, Tschechien|50.09|14.42
Marek Jankulovski|Ostrava, Tschechien|49.84|18.29
Admir Mehmedi|Gostivar, Nordmazedonien|41.8|20.92
Alen Bokšić|Makarska, Kroatien|43.29|17.02
Danijel Pranjić|Našice, Kroatien|45.48|18.1
Nikola Kalinić|Solin, Kroatien|43.53|16.49
Fredi Bobic|Maribor, Slowenien|46.55|15.63
Marcelo Brozović|Zagreb, Kroatien|45.81|15.98
Ante Rebić|Split, Kroatien|43.51|16.44
Alen Halilović|Dubrovnik, Kroatien|42.64|18.11
Dado Pršo|Zadar, Kroatien|44.11|15.23
Miralem Pjanić|Tuzla, Bosnien und Herzegowina|44.54|18.68
Mladen Krstajić|Zenica, Bosnien und Herzegowina|44.2|17.9
Mirko Vučinić|Nikšić, Montenegro|42.77|18.94
Islam Slimani|Algier, Algerien|36.78|3.06
Ramy Bensebaini|Constantine, Algerien|36.37|6.61
Harry Kewell|Sydney, Australien|-33.87|151.21
Mathew Leckie|Melbourne, Australien|-37.81|144.96
Aleksandar Kolarov|Zemun, Serbien|44.85|20.4
Mateja Kežman|Zemun, Serbien|44.85|20.4
Nemanja Matić|Šabac, Serbien|44.76|19.69
Branislav Ivanović|Sremska Mitrovica, Serbien|44.97|19.61
Milos Kerkez|Vrbas, Serbien|45.57|19.64
Bernardo Romeo|Tandil, Argentinien|-37.32|-59.13
Andrés D'Alessandro|La Paternal, Argentinien|-34.6|-58.47
Diego Klimowicz|Quilmes, Argentinien|-34.72|-58.27
Juan Arango|Maracay, Venezuela|10.25|-67.6
Jefferson Farfán|Lima, Peru|-12.06|-77.04
Paolo Guerrero|Lima, Peru|-12.06|-77.04
Ashkan Dejagah|Teheran, Iran|35.69|51.39
Mehdi Mahdavikia|Teheran, Iran|35.69|51.39
Iván Córdoba|Rionegro, Kolumbien|7.26|-73.15
Jackson Martínez|Quibdó, Kolumbien|5.69|-76.66
Juan Cuadrado|Necoclí, Kolumbien|8.43|-76.78
Piero Hincapié|Esmeraldas, Ecuador|0.95|-79.67
Antonio Valencia|Nueva Loja, Ecuador|0.08|-76.89
Mahamadou Diarra|Bamako, Mali|12.65|-7.99
Amadou Haidara|Bamako, Mali|12.65|-7.99
Ali Daei|Ardabil, Iran|38.25|48.3
Johan Djourou|Abidjan, Elfenbeinküste|5.34|-4.03
Ansu Fati|Bissau, Guinea-Bissau|11.86|-15.58
José Bosingwa|Mbandaka, Demokratische Republik Kongo|0.05|18.26
Emmanuel Adebayor|Lomé, Togo|6.13|1.22
Nani|Praia, Kap Verde|14.92|-23.51
Idrissa Gueye|Dakar, Senegal|14.67|-17.43
Obafemi Martins|Lagos, Nigeria|6.46|3.39
Alex Iwobi|Lagos, Nigeria|6.46|3.39
Alex Song|Nkenglicock, Kamerun|3.77|11.21
Rigobert Song|Nkenglicock, Kamerun|3.77|11.21
John Obi Mikel|Jos, Nigeria|9.93|8.88
Kelechi Iheanacho|Owerri, Nigeria|5.48|7.03
Nwankwo Kanu|Owerri, Nigeria|5.48|7.03
Mehdi Taremi|Buschehr, Iran|28.97|50.84
Sardar Azmoun|Gonbad-e Kavus, Iran|37.25|55.17
Ali Karimi|Karadsch, Iran|35.83|50.99
Danilo Pereira|Bissau, Guinea-Bissau|11.86|-15.58
Mathys Tel|Sarcelles, Frankreich|49.0|2.38
Kasey Keller|Olympia, Vereinigte Staaten|47.04|-122.89
Pál Dárdai|Pécs, Königreich Ungarn|46.07|18.23
Simon Mignolet|Sint-Truiden, Belgien|50.82|5.18
Steffen Iversen|Oslo, Norwegen|59.91|10.74
Tore André Flo|Stryn, Norwegen|61.84|6.86
Roland Sallai|Budapest, Ungarn|47.5|19.04
Péter Gulácsi|Budapest, Ungarn|47.5|19.04
Ádám Szalai|Budapest, Ungarn|47.5|19.04
Shinji Kagawa|Tarumi-ku, Japan|34.63|135.06
Thomas Gravesen|Vejle, Dänemark|55.71|9.53
Thomas Delaney|Frederiksberg, Dänemark|55.68|12.53
Victor Lindelöf|Västerås, Schweden|59.62|16.54
Shay Given|Lifford, Irland|54.84|-7.48
Gregor Kobel|Zürich, Schweiz|47.37|8.54
Diogo Costa|Rothrist, Schweiz|47.3|7.88
David Raya|Barcelona, Spanien|41.38|2.18
Santiago Cañizares|Madrid, Spanien|40.42|-3.7
Álvaro Negredo|Madrid, Spanien|40.42|-3.7
Pepe Reina|Madrid, Spanien|40.42|-3.7
David de Gea|Madrid, Spanien|40.42|-3.7
Álvaro Morata|Madrid, Spanien|40.42|-3.7
Diego Tristán|Sevilla, Spanien|37.39|-6.0
Iker Muniain|Pamplona, Spanien|42.82|-1.65
Nico Williams|Pamplona, Spanien|42.82|-1.65
Sergio Busquets|Sabadell, Spanien|41.55|2.11
Xavi|Terrassa, Spanien|41.56|2.01
Unai Simón|Vitoria-Gasteiz, Spanien|42.85|-2.67
Víctor Valdés|L’Hospitalet de Llobregat, Spanien|41.36|2.1
Suso|Cádiz, Spanien|36.53|-6.3
Álvaro Arbeloa|Salamanca, Spanien|40.97|-5.66
Iker Casillas|Móstoles, Spanien|40.33|-3.87
Álvaro Carreras|Ferrol, Spanien|43.48|-8.23
Sergi Roberto|Reus, Spanien|41.15|1.11
Mikel Oyarzabal|Eibar, Spanien|43.18|-2.47
Xabi Alonso|Tolosa, Spanien|43.14|-2.07
Sergio Ramos|Camas, Spanien|37.4|-6.03
Christian Abbiati|Abbiategrasso, Italien|45.4|8.92
Simone Zaza|Policoro, Italien|40.2|16.67
Çağlar Söyüncü|Izmir, Türkei|38.41|27.14
Yusuf Yazıcı|Trabzon, Türkei|41.01|39.72
Danilho Doekhi|Rotterdam, Niederlande|51.92|4.48
Virgil van Dijk|Breda, Niederlande|51.59|4.78
Brad Friedel|Lakewood, Vereinigte Staaten|41.48|-81.8
Weston McKennie|Little Elm, Vereinigte Staaten|33.16|-96.93
Tyler Adams|Wappingers Falls, Vereinigte Staaten|41.6|-73.92
Tim Howard|North Brunswick, Vereinigte Staaten|40.45|-74.48
Theo Hernández|Marseille, Frankreich|43.3|5.38
Eric Cantona|Marseille, Frankreich|43.3|5.38
Tiemoué Bakayoko|Paris, Frankreich|48.86|2.35
Hugo Lloris|Nizza, Frankreich|43.7|7.27
Willy Sagnol|Saint-Étienne, Frankreich|45.43|4.39
Mike Maignan|Cayenne, Frankreich|4.94|-52.34
Serhou Guirassy|Arles, Frankreich|43.68|4.63
Toby Alderweireld|Wilrijk, Belgien|51.17|4.38
Thomas Vermaelen|Antwerpen, Belgien|51.22|4.4
Vincent Kompany|Uccle/Ukkel, Belgien|50.8|4.33
Thorgan Hazard|La Louvière, Belgien|50.48|4.19
Thibaut Courtois|Bree, Belgien|51.13|5.58
Koen Casteels|Bonheiden, Belgien|51.03|4.55
Youri Tielemans|Sint-Pieters-Leeuw, Belgien|50.78|4.25
Robin Quaison|Stockholm, Schweden|59.33|18.07
Zlatan Ibrahimović|Malmö, Schweden|55.58|13.0
Peter Schmeichel|Gladsaxe, Dänemark|55.74|12.47
Yussuf Poulsen|Kopenhagen, Dänemark|55.68|12.57
Kasper Schmeichel|Kopenhagen, Dänemark|55.68|12.57
Simon Kjær|Horsens, Dänemark|55.86|9.85
Francesco Toldo|Padua, Italien|45.41|11.87
Guglielmo Vicario|Udine, Italien|46.07|13.23
Gianluigi Donnarumma|Castellammare di Stabia, Italien|40.69|14.48
Stephan El Shaarawy|Savona, Italien|44.31|8.48
Gianluigi Buffon|Carrara, Italien|44.08|10.1
Stanislav Lobotka|Messina, Italien|38.19|15.55
Wojciech Szczęsny|Warschau, Polen|52.23|21.01
Yann Sommer|Morges, Schweiz|46.51|6.5
Jerzy Dudek|Rybnik, Polen|50.08|18.5
Łukasz Fabiański|Kostrzyn nad Odrą, Polen|52.59|14.67
Łukasz Piszczek|Czechowice-Dziedzice, Polen|49.91|19.0
Vincenzo Montella|Pomigliano d’Arco, Italien|40.92|14.4
Angelo Peruzzi|Blera, Italien|42.27|12.03
Wayne Rooney|Liverpool, Vereinigtes Königreich|53.41|-2.99
Trent Alexander-Arnold|Liverpool, Vereinigtes Königreich|53.41|-2.99
Jamie Vardy|Sheffield, Vereinigtes Königreich|53.38|-1.47
Stephan Lichtsteiner|Adligenswil, Schweiz|47.07|8.37
Christopher Trimmel|Oberpullendorf, Österreich|47.5|16.52
Zeki Çelik|Yıldırım, Türkei|40.19|29.1
Nihat Kahveci|Istanbul, Türkei|41.01|28.96
Rüştü Reçber|Korkuteli, Türkei|37.07|30.2
Burak Yılmaz|Antalya, Türkei|36.91|30.7
Wesley Sneijder|Utrecht, Niederlande|52.09|5.12
Xavi Simons|Amsterdam, Niederlande|52.37|4.88
Steven Bergwijn|Amsterdam, Niederlande|52.37|4.88
Wout Weghorst|Amsterdam, Niederlande|52.37|4.88
Tijjani Reijnders|Zwolle, Niederlande|52.52|6.1
Teun Koopmeiners|Castricum, Niederlande|52.55|4.66
Sofyan Amrabat|Huizen, Niederlande|52.3|5.25
Nordin Amrabat|Naarden, Niederlande|52.3|5.16
Sylvinho|São Paulo, Brasilien|-23.55|-46.63
Zé Roberto|Ipiranga (Distrikt von São Paulo), Brasilien|-23.59|-46.6
Tinga|Porto Alegre, Brasilien|-30.03|-51.23
Wendell|Fortaleza, Brasilien|-3.73|-38.53
Fisnik Asllani|Berlin, Deutschland|52.52|13.38
Stevan Jovetić|Podgorica, Montenegro|42.44|19.26
Vitinha|Faro, Portugal|37.02|-7.93
Bruno Alves|Póvoa de Varzim, Portugal|41.39|-8.76
Nuno Gomes|Amarante, Portugal|41.27|-8.08
Vítor Baía|São Pedro da Afurada, Portugal|41.14|-8.65
Claudio Bravo|Loncoche, Chile|-39.37|-72.63
Sergiño Dest|Almere, Niederlande|52.38|5.23
Stefan de Vrij|Ouderkerk aan den IJssel, Niederlande|51.93|4.64
Nabil Fekir|Lyon, Frankreich|45.77|4.83
Youri Djorkaeff|6. Arrondissement von Lyon, Frankreich|45.77|4.85
Manolis Saliakas|Heraklion, Griechenland|35.34|25.13
Sokratis|Kalamata, Griechenland|37.04|22.11
Theofanis Gekas|Larisa, Griechenland|39.64|22.41
Wissam Ben Yedder|Sarcelles, Frankreich|49.0|2.38
Sofiane Feghouli|Levallois-Perret, Frankreich|48.89|2.29
Yohan Cabaye|Tourcoing, Frankreich|50.72|3.16
William Gallas|Asnières-sur-Seine, Frankreich|48.91|2.29
Zinédine Zidane|16. Arrondissement, Frankreich|43.36|5.33
Karl Toko Ekambi|20. Arrondissement von Paris, Frankreich|48.87|2.4
Thierry Henry|Les Ulis, Frankreich|48.68|2.17
Tanguy Ndombélé|Longjumeau, Frankreich|48.7|2.3
William Saliba|Bondy, Frankreich|48.9|2.48
Dimitri Payet|Saint-Pierre, Frankreich|-21.34|55.48
Sebastian Haller|Ris-Orangis, Frankreich|48.65|2.41
Thomas Lemar|Baie-Mahault, Frankreich|16.27|-61.59
Édouard Mendy|Montivilliers, Frankreich|49.55|0.19
Éric Abidal|Saint-Genis-Laval, Frankreich|45.7|4.79
Asamoah Gyan|Accra, Ghana|5.56|-0.2
Petr Čech|Pilsen, Tschechien|49.74|13.38
Vladimír Darida|Pilsen, Tschechien|49.74|13.38
Marek Mintál|Žilina, Slowakei|49.22|18.73
Sulley Muntari|Konongo, Ghana|6.62|-1.22
Abédi Pelé|Dome, Ghana|5.66|-0.23
Thiago Silva|Rio de Janeiro, Brasilien|-22.91|-43.21
Ángel Correa|Rosario, Argentinien|-32.96|-60.64
Ángel Di María|Rosario, Argentinien|-32.96|-60.64
Éver Banega|Rosario, Argentinien|-32.96|-60.64
Emiliano Martínez|Mar del Plata, Argentinien|-38.0|-57.55
Thomas Häßler|West-Berlin, Bundesrepublik Deutschland bis 1990|52.5|13.28
Keylor Navas|San Isidro de El General, Costa Rica|9.34|-83.73
Timo Horn|Köln, Deutschland|50.94|6.96
Ron-Robert Zieler|Hannover, Deutschland|52.37|9.74
Lukas Kübler|Bonn, Deutschland|50.74|7.1
Timo Werner|Stuttgart, Deutschland|48.78|9.18
Tayfun Korkut|Stuttgart, Deutschland|48.78|9.18
Tjark Ernst|Stuttgart, Deutschland|48.78|9.18
Serge Gnabry|Stuttgart, Deutschland|48.78|9.18
Oliver Kahn|Karlsruhe, Deutschland|49.02|8.4
Stefan Effenberg|Niendorf, Deutschland|53.62|9.95
Sidney Sam|Kiel, Deutschland|54.32|10.14
Lars Ritzka|Hannover, Deutschland|52.37|9.74
Finn Dahmen|Wiesbaden, Deutschland|50.08|8.24
Benjamin Hübner|Wiesbaden, Deutschland|50.08|8.24
Kingsley Ehizibue|München, Deutschland|48.14|11.57
Zvjezdan Misimović|München, Deutschland|48.14|11.57
Thomas Hitzlsperger|München, Deutschland|48.14|11.57
Stefan Kutschke|Dresden, Deutschland|51.05|13.74
Toni Leistner|Dresden, Deutschland|51.05|13.74
Timothy Chandler|Frankfurt am Main, Deutschland|50.11|8.68
Boris Tomiak|Essen, Deutschland|51.45|7.01
Jens Lehmann|Essen, Deutschland|51.45|7.01
Ümit Davala|Mannheim, Deutschland|49.49|8.47
Sinan Kurt|Mönchengladbach, Deutschland|51.2|6.43
Marc-André ter Stegen|Mönchengladbach, Deutschland|51.2|6.43
İlkay Gündoğan|Gelsenkirchen, Deutschland|51.51|7.09
Manuel Neuer|Gelsenkirchen, Deutschland|51.51|7.09
Said El Mala|Krefeld, Deutschland|51.33|6.57
Noah Atubolu|Freiburg im Breisgau, Deutschland|47.99|7.85
Jonas Föhrenbach|Freiburg im Breisgau, Deutschland|47.99|7.85
Kevin Müller|Rostock, Deutschland|54.08|12.13
Yıldıray Baştürk|Herne, Deutschland|51.54|7.22
Hans-Jörg Butt|Oldenburg, Deutschland|53.14|8.21
Alexander Nübel|Paderborn, Deutschland|51.72|8.77
Vincenzo Grifo|Pforzheim, Deutschland|48.89|8.7
Robert Enke|Jena, Deutschland|50.93|11.59
Willi Orbán|Kaiserslautern, Deutschland|49.44|7.77
Serdar Tasci|Esslingen am Neckar, Deutschland|48.74|9.31
Thilo Kehrer|Tübingen, Deutschland|48.52|9.06
Timo Hildebrand|Worms, Deutschland|49.63|8.36
Tom Bischof|Aschaffenburg, Deutschland|49.97|9.15
Tim Borowski|Neubrandenburg, Deutschland|53.56|13.26
Sven Bender|Rosenheim, Deutschland|47.86|12.13
Jonas Urbig|Euskirchen, Deutschland|50.66|6.79
Toni Kroos|Greifswald, Deutschland|54.08|13.38
Simon Rolfes|Ibbenbüren, Deutschland|52.28|7.72
Bernd Leno|Bietigheim-Bissingen, Deutschland|48.95|9.14
Joel Grodowski|Selm, Deutschland|51.68|7.48
Sven Ulreich|Schorndorf, Deutschland|48.8|9.53
Torsten Frings|Würselen, Deutschland|50.82|6.13
Phil Harres|Datteln, Deutschland|51.65|7.34
Uwe Rösler|Altenburg, Deutschland|50.98|12.43
Manuel Schäffler|Fürstenfeldbruck, Deutschland|48.18|11.26
Loris Karius|Biberach an der Riß, Deutschland|48.1|9.79
Kevin Trapp|Merzig, Deutschland|49.44|6.64
Lucas Höler|Achim, Deutschland|53.01|9.03
Shkodran Mustafi|Bad Hersfeld, Deutschland|50.87|9.71
Joe Hart|Shrewsbury, Vereinigtes Königreich|52.71|-2.75
Ollie Watkins|Torquay, Vereinigtes Königreich|50.46|-3.53
Matty Cash|Slough, Vereinigtes Königreich|51.51|-0.59
Tammy Abraham|Camberwell, Vereinigtes Königreich|51.47|-0.09
Steve McManaman|Bootle, Vereinigtes Königreich|53.45|-2.99
Jordan Pickford|Washington, Vereinigtes Königreich|54.9|-1.52
Alan Shearer|Newcastle upon Tyne, Vereinigtes Königreich|54.98|-1.61
Steven Gerrard|Whiston, Vereinigtes Königreich|53.41|-2.8
Theo Walcott|Stanmore, Vereinigtes Königreich|51.62|-0.33
Vinícius Júnior|São Gonçalo, Brasilien|-22.83|-43.05
Thiago Motta|São Bernardo do Campo, Brasilien|-23.69|-46.56
Júlio César|Duque de Caxias, Brasilien|-22.79|-43.31
Willian|Ribeirão Pires, Brasilien|-23.71|-46.41
Luizão|Rubineia, Brasilien|-20.18|-51.0
Dida|Irará, Brasilien|-12.05|-38.77
Éder Militão|Sertãozinho, Brasilien|-21.14|-47.99
Alex Alves|Campo Formoso, Brasilien|-10.51|-40.32
Stefan Kießling|Lichtenfels, Deutschland|50.15|11.07
Christoph Daferner|Pöttmes, Deutschland|48.58|11.1
Suat Serdar|Bingen am Rhein, Deutschland|49.97|7.89
Tim Kleindienst|Jüterbog, Deutschland|51.99|13.07
Oliver Baumann|Breisach am Rhein, Deutschland|48.03|7.58
Roman Weidenfeller|Diez, Deutschland|50.37|8.02
Marius Müller|Heppenheim, Deutschland|49.64|8.64
Marcel Schuhen|Kirchen, Deutschland|50.81|7.88
Thomas Müller|Weilheim in Oberbayern, Deutschland|47.83|11.13
Robin Zentner|Rüdesheim am Rhein, Deutschland|49.98|7.92
Vladimír Šmicer|Děčín, Tschechien|50.77|14.2
Tomáš Souček|Havlíčkův Brod, Tschechien|49.61|15.58
Tomáš Ujfaluši|Rýmařov, Tschechien|49.93|17.27
Alfreð Finnbogason|Reykjavík, Island|64.15|-21.93
Zvonimir Boban|Imotski, Kroatien|43.45|17.22
Samir Handanović|Ljubljana, Slowenien|46.05|14.51
Jan Oblak|Krainburg, Slowenien|46.24|14.36
Sergej Barbarez|Mostar, Bosnien und Herzegowina|43.34|17.81
Josip Iličić|Prijedor, Bosnien und Herzegowina|44.97|16.7
Asmir Begović|Trebinje, Bosnien und Herzegowina|42.71|18.35
Vedad Ibišević|Vlasenica, Bosnien und Herzegowina|44.18|18.93
Tomáš Rosický|Prag, Tschechien|50.09|14.42
Waldemar Anton|Olmaliq, Usbekistan|40.85|69.6
Walter Samuel|Laborde, Argentinien|-33.15|-62.86
Pablo Aimar|Río Cuarto, Argentinien|-33.12|-64.35
Willy Caballero|Santa Elena, Argentinien|-30.95|-59.8
Lukas Hradecky|Bratislava, Slowakei|48.15|17.11
Sergio Agüero|Buenos Aires, Argentinien|-34.6|-58.38
Tin Jedvaj|Zagreb, Kroatien|45.81|15.98
Andrej Kramarić|Zagreb, Kroatien|45.81|15.98
Šime Vrsaljko|Rijeka, Kroatien|45.33|14.43
Danijel Šubašić|Zadar, Kroatien|44.11|15.23
Jackson Irvine|Melbourne, Australien|-37.81|144.96
Yves Bissouma|Bamako, Mali|12.65|-7.99
Seydou Keita|Bamako, Mali|12.65|-7.99
Salomón Rondón|Caracas, Venezuela|10.51|-66.91
Papiss Demba Cissé|Dakar, Senegal|14.67|-17.43
Victor Moses|Lagos, Nigeria|6.46|3.39
Victor Osimhen|Lagos, Nigeria|6.46|3.39
Wilfred Ndidi|Lagos, Nigeria|6.46|3.39
Yaya Touré|Bouaké, Elfenbeinküste|7.68|-5.03
Wilfried Bony|Bingerville, Elfenbeinküste|5.35|-3.9
Willian Pacho|Rosa Zárate, Ecuador|0.33|-79.47
Wilfried Zaha|Abidjan, Elfenbeinküste|5.34|-4.03
Yan Diomande|Abidjan, Elfenbeinküste|5.34|-4.03
Youssef En-Nesyri|Fès, Marokko|34.04|-5.0
Sunday Oliseh|Port Harcourt, Nigeria|4.77|7.02
Ahmed Musa|Jos, Nigeria|9.93|8.88
Victor Boniface|Akure, Nigeria|7.25|5.2
Xherdan Shaqiri|Gjilan, Kosovo|42.47|21.47
Hiroshi Kiyotake|Ōita, Japan|33.24|131.61
Wataru Endō|Totsuka-ku, Japan|35.4|139.53
Yuto Nagatomo|Saijō, Japan|33.92|133.18
Shinji Okazaki|Takarazuka, Japan|34.8|135.36
Takumi Minamino|Izumisano, Japan|34.41|135.33
Takashi Usami|Nagaokakyō, Japan|34.93|135.7
Takefusa Kubo|Asao-ku, Japan|35.6|139.51
Takehiro Tomiyasu|Fukuoka, Japan|33.59|130.4
Roman Bürki|Münsingen, Schweiz|46.87|7.56
Remo Freuler|Ennenda, Schweiz|47.03|9.08
Stéphane Chapuisat|Lausanne, Schweiz|46.53|6.63
Ruben Vargas|Adligenswil, Schweiz|47.07|8.37
Tranquillo Barnetta|St. Gallen, Schweiz|47.42|9.38
Diego Benaglio|Zürich, Schweiz|47.37|8.54
Fabian Schär|Wil, Schweiz|47.47|9.05
Yunus Musah|New York City, Vereinigte Staaten|40.71|-74.01
Xaver Schlager|Linz, Österreich|48.31|14.29
Álvaro Recoba|Montevideo, Uruguay|-34.91|-56.19
Tomáš Galásek|Frýdek-Místek, Tschechien|49.69|18.35
Nicolas Höfler|Überlingen, Deutschland|47.77|9.16
Stefan Schnoor|Neumünster, Deutschland|54.07|9.99
Moussa Niakhaté|Roubaix, Frankreich|50.69|3.18
Ümit Özat|Ankara, Türkei|39.94|32.84
Tim Cahill|Sydney, Australien|-33.87|151.21
Mark Schwarzer|Sydney, Australien|-33.87|151.21
Mark Viduka|Melbourne, Australien|-37.81|144.96
Valérien Ismaël|Straßburg, Frankreich|48.57|7.75
Zlatko Junuzović|Loznica, Serbien|44.53|19.23
Valon Behrami|Mitrovica, Kosovo|42.88|20.87
Fernando Muslera|Buenos Aires, Argentinien|-34.6|-58.38
Jhon Córdoba|Istmina, Kolumbien|5.16|-76.69
David Ospina|Itagüí, Kolumbien|6.17|-75.61
Enner Valencia|San Lorenzo, Ecuador|1.29|-78.84
Vahid Hashemian|Teheran, Iran|35.69|51.39
Joaquín|El Puerto de Santa María, Spanien|36.6|-6.24
Fabián Ruiz|Los Palacios y Villafranca, Spanien|37.16|-5.92
Kepa Arrizabalaga|Ondarroa, Spanien|43.32|-2.42
José María Gutiérrez|Madrid, Spanien|40.42|-3.7
Joan García|Sallent de Llobregat, Spanien|41.83|1.89
Yassine Bounou|Montreal, Kanada|45.5|-73.59
Jordan Pefok|Washington, D.C., Vereinigte Staaten|38.9|-77.04
Michy Batshuayi|Brüssel, Belgien|50.85|4.35
Thiago Alcántara|San Pietro Vernotico, Italien|40.51|18.01
Fredrik Ljungberg|Vittsjö, Schweden|56.33|13.66
Ozan Kabak|Çankaya, Türkei|39.91|32.85
Merih Demiral|Karamürsel, Türkei|40.69|29.62
Simão Sabrosa|Freguesia de Constantim, Portugal|41.28|-7.7
Stefan Posch|Judenburg, Österreich|47.17|14.66
Philipp Mwene|Wien, Österreich|48.21|16.37
Javier Hernández|Guadalajara, Mexiko|20.68|-103.34
Evan Ndicka|20. Arrondissement von Paris, Frankreich|48.87|2.4
Mehdi Benatia|Courcouronnes, Frankreich|48.62|2.41
Diego Godín|Rosario, Uruguay|-34.32|-57.35
Émerson Palmieri|Santos, Brasilien|-23.93|-46.33
Arthur Melo|Goiânia, Brasilien|-16.68|-49.26
Leonardo|Niterói, Brasilien|-22.88|-43.1
Alisson Becker|Novo Hamburgo, Brasilien|-29.68|-51.13
Ronaldo Nazário|Itaguaí, Brasilien|-22.85|-43.77
Pelé|Três Corações, Brasilien|-21.69|-45.26
Miranda|Paranavaí, Brasilien|-23.07|-52.47
Gilberto|Rio de Janeiro, Brasilien|-22.91|-43.21
Adriano|Rio de Janeiro, Brasilien|-22.91|-43.21
Rafinha Alcántara|São Paulo, Brasilien|-23.55|-46.63
Juninho Pernambucano|Recife, Brasilien|-8.05|-34.88
Mido|Kairo, Ägypten|30.04|31.24
Elliot Anderson|Whitley Bay, Vereinigtes Königreich|55.05|-1.44
Andrew Robertson|Glasgow, Vereinigtes Königreich|55.86|-4.25
Andy Cole|Nottingham, Vereinigtes Königreich|52.95|-1.15
Ömer Toprak|Ravensburg, Deutschland|47.78|9.61
John Brooks|Berlin, Deutschland|52.52|13.38
Aleksandr Golowin|Kaltan, Russland|53.52|87.27
Roman Pawljutschenko|Mostowskoi, Russland|44.41|40.79
Lew Jaschin|Moskau, Russland|55.75|37.62
Andrej Arschawin|Sankt Petersburg, Russland|59.95|30.32
Aliaksandr Hleb|Minsk, Belarus|53.9|27.56
Eidur Gudjohnsen|Reykjavík, Island|64.15|-21.93
Radamel Falcao|Santa Marta, Kolumbien|11.24|-74.2
Gabriel Magalhães|Medellín, Kolumbien|6.25|-75.57
Kakha Kaladze|Samtredia, Georgien|42.16|42.34
Giorgi Mamardashvili|Tiflis, Georgien|41.72|44.79
Khvicha Kvaratskhelia|Tiflis, Georgien|41.72|44.79
Alexander Iaschwili|Tiflis, Georgien|41.72|44.79
Levan Kobiashvili|Tiflis, Georgien|41.72|44.79
Lucio González|Buenos Aires, Argentinien|-34.6|-58.38
Ki Sung-yueng|Gwangju, Südkorea|35.17|126.92
Heung-min Son|Chuncheon, Südkorea|37.87|127.73
Kim Min-jae|Tongyeong, Südkorea|34.85|128.42
Bum-kun Cha|Hwaseong, Südkorea|37.2|126.77
Adam Ljajić|Novi Pazar, Serbien|43.15|20.52
Geremi|Bafoussam, Kamerun|5.47|10.42
Henrikh Mkhitaryan|Jerewan, Armenien|40.18|44.51`;
