// ===== Spielerprofile =====
// Eigene Einschätzung, keine offiziellen Zahlen. T Tempo, A Abschluss, P Pass, D Technik, V Abwehr, K Körper.
// Die Zahl sagt, wie weit jemand über oder unter dem Üblichen für seine Position und Stärke liegt.
// Beim Torwart: A Reflexe, V Stellungsspiel, K Hohe Bälle, P Fußspiel.
const TRAITS={T:`8:Kylian Mbappé,Alphonso Davies,Achraf Hakimi,Vinícius Júnior,Gareth Bale,Jérémy Doku,Thierry Henry,Kyle Walker,Timo Werner,Karim Adeyemi,Theo Hernández,Jamie Vardy,Pierre-Emerick Aubameyang,Michael Owen,Jeremie Frimpong,Yan Diomande
7:Federico Valverde,Mathys Tel,Leroy Sané,Kingsley Coman,Moussa Diaby,Marcus Rashford
6:Rafael Leão,Nico Williams,Erling Haaland,Victor Osimhen,Alejandro Balde,Nuno Mendes,Mohamed Salah,Ousmane Dembélé,Bradley Barcola,Arjen Robben,Roberto Carlos,Samuel Eto'o,Ronaldo Nazário,Nicolas Jackson,Jamie Gittens,Antonio Nusa,Sadio Mané,Raheem Sterling,Gabriel Martinelli,Johan Bakayoko,Ansgar Knauff,Josha Vagnoman,Lukas Klostermann,Cafu,Ryan Giggs,Fernando Torres,Raphaël Varane,Dayot Upamecano,Antonio Rüdiger,Ridle Baku,Donyell Malen,Benjamin Šeško,Kaká,Eljero Elia,Oliver Neuville,Said El Mala,Maximilian Beier,Randal Kolo Muani,Bum-kun Cha,Rasmus Højlund,Folarin Balogun
5:Nathaniel Brown,Ibrahima Konaté,Ronald Araújo,Gerald Asamoah,Noni Madueke,Alexander Isak,Andreas Möller,Johan Cruyff,Franck Honorat,Jamie Leweling,Marcus Thuram,Franck Ribéry,Heung-min Son,Éder Militão,Renato Sanches,Jürgen Klinsmann,Karl-Heinz Rummenigge,Jonathan Burkardt
4:Raphinha,Hugo Ekitiké,Christo Stoitschkow,Andrij Schewtschenko,Roy Makaay,Ashley Cole,Denzel Dumfries,Pelé,Rio Ferdinand,Kevin Danso,Castello Lukeba,William Saliba,N'Golo Kanté,Dominik Szoboszlai,Jakub Błaszczykowski,Ruud Gullit,Ollie Watkins,Bryan Mbeumo,Viktor Gyökeres,Rudi Völler,Kevin Keegan,Breel Embolo,Ivica Olić,Anthony Yeboah
3:Lamine Yamal,David Raum,Dani Alves,Eden Hazard,Diego Maradona,Fabio Cannavaro,Daniel Svensson,Julian Ryerson,Naby Keïta,Park Ji-sung,Marcell Jansen,Dennis Aogo,Morgan Rogers,Fabian Reese,Lothar Matthäus,Kim Min-jae,Jérôme Boateng,Adriano,David Villa,Joshua King
2:Virgil van Dijk,Nico Schlotterbeck,Moisés Caicedo,Paolo Maldini,Filip Kostić,Wayne Rooney,Jonathan Tah,Philipp Lahm,Pepe,Romelu Lukaku,Didier Drogba,Giovane Élber,Yussuf Poulsen,Memphis Depay
-2:Mesut Özil,Michael Ballack,Paulo Dybala,Atakan Karazor,Trent Alexander-Arnold,Andrés Iniesta,Robin van Persie,Gonzalo Higuaín,Ermedin Demirović,Marko Arnautović,Dušan Vlahović,Luka Jović
-3:Thiago Alcántara,Zinédine Zidane,Filippo Inzaghi,Stefan Kießling,Robin Koch,Matthias Ginter,Philipp Lienhart,Giorgio Chiellini,Nemanja Vidić,Matthijs de Ligt,Maximilian Eggestein,Raphaël Guerreiro,David Trezeguet,Ruud van Nistelrooy,Patrik Schick,Arkadiusz Milik,Claudio Pizarro,Davor Šuker,Mario Mandžukić
-4:Naldo,Zlatan Ibrahimović,Thomas Müller,İlkay Gündoğan,Francesco Totti,Tim Kleindienst,Christoph Daferner,Maximilian Arnold,Andrej Kramarić,Makoto Hasebe,Rani Khedira,Stefan Effenberg,Bastian Schweinsteiger,Gerard Piqué,Hakan Çalhanoğlu,Angelo Stiller,Mario Gómez,Klaas-Jan Huntelaar,Deniz Undav,Sebastian Haller
-5:Leonardo Bonucci,John Terry,Luca Toni,Wout Weghorst,Robert Lewandowski,Oliver Bierhoff,Haris Tabaković,Nick Woltemade,Pascal Groß,Vincenzo Grifo,Lars Stindl,Christopher Trimmel,Rodri,Cesc Fàbregas,Xavi
-6:Mats Hummels,Toni Kroos,Xabi Alonso,Niclas Füllkrug,Sandro Wagner,Harry Kane,Philipp Hofmann,Stefan Kutschke,Manuel Schäffler,Fabian Klos,Edin Džeko,Dimitar Berbatow,Max Kruse
-7:Jan Koller,Olivier Giroud,Granit Xhaka
-8:Per Mertesacker,Sergio Busquets,Andrea Pirlo`,
A:`9:Harry Kane,Gerd Müller,Filippo Inzaghi
8:Erling Haaland,Heung-min Son,Robert Lewandowski,Ruud van Nistelrooy,Alan Shearer,Ronaldo Nazário,Cristiano Ronaldo,Sergio Ramos
7:Victor Osimhen,David Trezeguet,Marco van Basten,Mario Gómez,Klaas-Jan Huntelaar,Frank Lampard
6:Karim Benzema,Miroslav Klose,Raúl,Davor Šuker,Sergio Agüero,Luis Suárez,Edinson Cavani,Radamel Falcao,David Villa,Lionel Messi,Roy Makaay,Thierry Henry,Andrij Schewtschenko,Michael Owen,Pelé,Cole Palmer,Jamie Vardy,Ciro Immobile,Serhou Guirassy,Lukas Podolski,Scott McTominay,Naldo,Robin Gosens
5:Diego Forlán,Rivaldo,Marco Reus,Hakan Çalhanoğlu,Lothar Matthäus,Alejandro Grimaldo,Roberto Carlos,Gabriel Magalhães,Denzel Dumfries,Willi Orbán,Alexander Isak,Samuel Eto'o
4:Kylian Mbappé,Didier Drogba,Mohamed Salah,Lautaro Martínez,Julián Álvarez,Viktor Gyökeres,Michael Olise,Robin van Persie,Oliver Bierhoff,Luca Toni,Giovane Élber,Arjen Robben,Deniz Undav,Tim Kleindienst,Fernando Torres,Jürgen Klinsmann,Rudi Völler,Karl-Heinz Rummenigge,Pierre-Emerick Aubameyang,Alessandro Del Piero,Francesco Totti,Wayne Rooney,Patrik Schick,Andrej Kramarić,Anthony Yeboah,Carlos Tévez,Steven Gerrard,Michael Ballack,Christo Stoitschkow,Jude Bellingham,Bryan Mbeumo,Adriano,Fermín López,Pavel Nedvěd,Yaya Touré,Andreas Brehme,Jeremie Frimpong,Achraf Hakimi
3:Claudio Pizarro,Thomas Müller,Antoine Griezmann,Paulo Dybala,Jonathan Burkardt,Diego Maradona,Stefan Kießling,Gareth Bale,João Pedro,Wesley Sneijder,Niclas Füllkrug,Haris Tabaković,André Schürrle,Kaká,Radja Nainggolan,Phil Foden,Leon Goretzka
2:Gonzalo Higuaín,Raphinha,Donyell Malen,Ermedin Demirović,Fisnik Asllani,Ivan Perišić,Dominik Szoboszlai,Bruno Fernandes,Kevin De Bruyne,Felix Nmecha,Virgil van Dijk,Mats Hummels,Nico Schlotterbeck,Philippe Coutinho,Neymar,Johan Cruyff
-2:Marcus Thuram,Mario Balotelli,Jadon Sancho,Julian Draxler,Ricardo Quaresma,Jamie Leweling,Johan Bakayoko,Xavi,Moisés Caicedo
-3:Rafael Leão,Nico Williams,Antonio Nusa,Noni Madueke,Jamie Gittens,Eljero Elia,Breel Embolo,Lucas Höler,Bernardo Silva,Andrés Iniesta,Franck Honorat,Moussa Diaby
-4:Rasmus Højlund,Kai Havertz,João Félix,Kingsley Coman,Amine Adli,Bradley Barcola,Marko Marin,Gerald Asamoah,Sergio Busquets,Mesut Özil
-5:Mathys Tel,Álvaro Morata,Randal Kolo Muani,Karim Adeyemi,Raheem Sterling,Ansgar Knauff,N'Golo Kanté
-6:Leroy Sané,Nicolas Jackson,Jérémy Doku,Yussuf Poulsen,Gennaro Gattuso
-8:Timo Werner`,
P:`10:Toni Kroos,Trent Alexander-Arnold,Franz Beckenbauer
9:Joshua Kimmich,Andrea Pirlo,Kevin De Bruyne,Mesut Özil,David Beckham,Harry Kane
8:Xavi,Xabi Alonso,Thiago Alcántara,Cesc Fàbregas,Lionel Messi,James Rodríguez,Vincenzo Grifo,Leonardo Bonucci,Mats Hummels,Jérôme Boateng,Alessandro Bastoni
7:Luka Modrić,Bruno Fernandes,David Silva,Francesco Totti,Christian Eriksen,Federico Dimarco,Andreas Brehme,Gerard Piqué,Pau Cubarsí
6:Sergio Busquets,Andrés Iniesta,Vitinha,Pedri,Rodri,Angelo Stiller,Hakan Çalhanoğlu,Granit Xhaka,Aleix García,Martin Ødegaard,Marco Verratti,İlkay Gündoğan,Pascal Groß,Zinédine Zidane,Diego Maradona,Johan Cruyff,Deco,Wesley Sneijder,Michael Olise,Florian Wirtz,Arda Güler,Juan Mata,Thomas Häßler,David Raum,Alejandro Grimaldo,Marcelo,David Alaba,Raphaël Guerreiro,Andrew Robertson,Dean Huijsen,Nico Schlotterbeck,Hakim Ziyech,Bernd Schneider,Max Kruse
5:Frenkie de Jong,Martín Zubimendi,Nuri Şahin,Ronaldinho,Julian Brandt,Philipp Lahm,Filip Kostić,João Cancelo,Dani Alves,Reece James,Virgil van Dijk,Matthias Sammer,Antoine Griezmann,Karim Benzema,Ángel Di María,Enzo Fernández,Bernardo Silva
4:Steven Gerrard,Bastian Schweinsteiger,Maximilian Arnold,Rafael van der Vaart,Diego,Lamine Yamal,Cole Palmer,Tomáš Rosický,Ivan Rakitić,Luís Figo,Ryan Giggs,Neymar,Clarence Seedorf,Stefan Effenberg,Aleksandar Pavlović,Alexis Mac Allister,Paul Pogba,Dominik Szoboszlai
3:Kim Min-jae,Dayot Upamecano,Jonathan Tah,João Neves,Kevin Kampl,Andreas Möller,Rio Ferdinand,Sergio Ramos,Dimitar Berbatow,Thomas Müller,Wayne Rooney,Lars Stindl,Franck Ribéry,Lothar Matthäus,Tom Bischof,Marvin Wanitzek,Marlon Ritter,Jonas Hofmann,Phil Foden,Dani Olmo,Martin Hinteregger
2:Nico Elvedi,Robin Koch,Mahmoud Dahoud,Niklas Süle,Matthias Ginter,Pierre-Emile Højbjerg,Makoto Hasebe,Raúl,Philippe Coutinho,Ricardo Quaresma,Exequiel Palacios,Shinji Kagawa,Giovanni Reyna,Nadiem Amiri
-2:Casemiro,Robert Andrich,Atakan Karazor,Ellyes Skhiri,Leon Goretzka,Lúcio,Per Mertesacker,Willian Pacho,Theo Hernández
-3:N'Golo Kanté,Ibrahima Konaté,Kevin Danso,Edgar Davids,Arturo Vidal,Weston McKennie,Radja Nainggolan,Fabio Cannavaro,Carles Puyol,Jaap Stam,Dejan Lovren,Kyle Walker,Alphonso Davies,Jan Koller,Nicolas Jackson,Konrad Laimer,Adriano,Roy Makaay,Romelu Lukaku
-4:Rani Khedira,Tyler Adams,Scott McTominay,Timo Werner,Giorgio Chiellini,Pepe,Rasmus Kristensen,Jeremie Frimpong,Luca Toni,Benjamin Šeško,Viktor Gyökeres,Rasmus Højlund,Pierre-Emerick Aubameyang,Ruud van Nistelrooy
-5:Danilho Doekhi,Danilo Pereira,Ronald Araújo,Karim Adeyemi,Nemanja Vidić,Diego Godín,Denzel Dumfries,Mario Gómez,Michael Owen,Jamie Vardy,David Trezeguet
-7:Victor Osimhen,Gennaro Gattuso,Filippo Inzaghi
-8:Erling Haaland`,
D:`10:Lionel Messi,Diego Maradona,Ronaldinho
9:Neymar,Zinédine Zidane,Jamal Musiala,Andrés Iniesta,Jay-Jay Okocha,Thiago Alcántara
8:Eden Hazard,Jérémy Doku,Ronaldo Nazário,Johan Cruyff,Dimitar Berbatow,Marcelo
7:Lamine Yamal,Pedri,Bernardo Silva,Marco Verratti,Ricardo Quaresma,Pelé
6:Vinícius Júnior,Khvicha Kvaratskhelia,Florian Wirtz,Arjen Robben,Franck Ribéry,Mesut Özil,Isco,Ousmane Dembélé,Frenkie de Jong,Luís Figo,Zlatan Ibrahimović,Mateo Kovačić,Riyad Mahrez,Rivaldo,Paulo Dybala,Marko Marin,Mehmet Scholl,David Silva,Eberechi Eze,Franz Beckenbauer,Désiré Doué
5:Luka Modrić,Phil Foden,Vitinha,Philippe Coutinho,Jadon Sancho,Alessandro Del Piero,Xavi,João Félix,Mario Götze,Thomas Häßler,Arda Güler,João Cancelo,Karim Benzema,Nick Woltemade,Nico Williams,Kenan Yıldız,Thierry Henry,Paul Pogba,Lennart Karl
4:Bradley Barcola,Rafael Leão,Ryan Giggs,Marco van Basten,Francesco Totti,Kaká,Deco,Tomáš Rosický,Shinji Kagawa,Dani Olmo,Xavi Simons,Dani Alves,Leroy Sané,Jamie Gittens,Antonio Nusa,Ryan Gravenberch,Said El Mala,Christo Stoitschkow,Luis Suárez,Sergio Agüero,Can Uzun,Michael Olise,Martin Ødegaard
3:Philipp Lahm,Antoine Griezmann,Mahmoud Dahoud,Kevin Kampl,Andrea Pirlo,Sergio Busquets,Luis Díaz,Eljero Elia,Carlos Tévez,Christopher Nkunku,Clarence Seedorf,Edgar Davids,Hakim Ziyech,Cole Palmer,Bukayo Saka
2:Toni Kroos,David Alaba,Kai Havertz,Jude Bellingham,Wesley Sneijder,Raúl,Max Kruse
-2:Benjamin Šeško,Haris Tabaković,Philipp Hofmann,David Trezeguet,Casemiro,Denzel Dumfries,Stefan Kießling,Robert Andrich,Tyler Adams,Scott McTominay
-3:Tim Kleindienst,Per Mertesacker,Stefan Kutschke,Manuel Schäffler,Timo Werner,Romelu Lukaku,Danilho Doekhi,Danilo Pereira
-4:Erling Haaland,Niclas Füllkrug,Luca Toni,Rani Khedira,Wout Weghorst,Sandro Wagner,David Beckham
-5:Jan Koller,Mario Gómez,Thomas Müller
-6:Oliver Bierhoff,Gennaro Gattuso,Filippo Inzaghi`,
V:`9:N'Golo Kanté
6:Declan Rice
5:Fabio Cannavaro,Paolo Maldini,Gennaro Gattuso,Moisés Caicedo,Edgar Davids,Arturo Vidal,Giorgio Chiellini,Lothar Matthäus,Antoine Griezmann
4:Rodri,Casemiro,Patrick Vieira,Tyler Adams,Javier Zanetti,Philipp Lahm,Ashley Cole,Javier Mascherano,Carles Puyol,Nemanja Vidić,John Terry,Diego Godín,Jules Koundé,Josko Gvardiol,Marc Cucurella,Exequiel Palacios,Park Ji-sung,João Neves,Radja Nainggolan,Bernardo Silva,Carlos Tévez,Danilo Pereira
3:Virgil van Dijk,Owen Hargreaves,Ellyes Skhiri,Rani Khedira,Jaap Stam,Jurriën Timber,Aurélien Tchouaméni,Konrad Laimer,Federico Valverde,Sandro Tonali,Elliot Anderson,Danilho Doekhi,Benjamin Pavard,Matthias Sammer,Thomas Müller,Sadio Mané
2:Sergio Busquets,Robert Andrich,Mark van Bommel,Frank Rijkaard,Vincent Kompany,William Saliba,Pepe,Benedikt Höwedes,Sami Khedira,Bruno Guimarães,Kyle Walker,Torsten Frings,Weston McKennie,Stephan Lichtsteiner,Dani Carvajal,Nicolò Barella
-2:Dani Alves,Alphonso Davies,Achraf Hakimi,Xavi,Leonardo Bonucci,Gerard Piqué,Hamit Altıntop,Dennis Aogo,Marcell Jansen
-3:João Cancelo,Roberto Carlos,Theo Hernández,Federico Dimarco,Robin Gosens,Ridle Baku,Granit Xhaka,Andrés Iniesta,Paul Pogba,Frank Lampard,Nuri Şahin,Piotr Trochowski,Mahmoud Dahoud,Alejandro Balde
-4:Alejandro Grimaldo,David Raum,Toni Kroos,Aleix García
-5:Jeremie Frimpong,Raphaël Guerreiro,Filip Kostić,Hakan Çalhanoğlu,Cesc Fàbregas
-7:Trent Alexander-Arnold,Marcelo
-8:Andrea Pirlo`,
K:`10:Jan Koller
8:Romelu Lukaku,Yaya Touré
7:Didier Drogba,Zlatan Ibrahimović,Niclas Füllkrug,Oliver Bierhoff,Olivier Giroud,Mario Mandžukić,Danilo Pereira
6:Luca Toni,Sandro Wagner,Viktor Gyökeres,Adriano,Alan Shearer,Stefan Kutschke,Danilho Doekhi,Jaap Stam,Patrick Vieira,Scott McTominay,Michael Ballack,Ruud Gullit,Denzel Dumfries
5:Erling Haaland,Tim Kleindienst,Wout Weghorst,Victor Osimhen,Anthony Yeboah,Philipp Hofmann,Manuel Schäffler,Fabian Klos,Sebastian Haller,Alexander Sørloth,Cristiano Ronaldo,Breel Embolo,Antonio Rüdiger,Virgil van Dijk,Nemanja Vidić,John Terry,Niklas Süle,Ibrahima Konaté,Giorgio Chiellini,Gabriel Magalhães,Ronald Araújo,Kevin-Prince Boateng,Leon Goretzka,Jude Bellingham,Morgan Rogers
4:Miroslav Klose,Mario Gómez,Haris Tabaković,Marko Arnautović,Gerald Asamoah,Lúcio,Naldo,Per Mertesacker,Jonathan Tah,Dayot Upamecano,Vincent Kompany,Pepe,Jérôme Boateng,Gennaro Gattuso,Casemiro,Arturo Vidal,Edgar Davids,Aurélien Tchouaméni,Robert Andrich,Paul Pogba,Frank Rijkaard,Javi Martínez,Kyle Walker,Theo Hernández,Weston McKennie
3:Serhou Guirassy,Nick Woltemade,Dušan Vlahović,Benjamin Šeško,Harry Kane,Edinson Cavani,Wayne Rooney,Kevin Danso,Carles Puyol,Diego Godín,Sergio Ramos,Rodri,Rani Khedira,Sami Khedira,Declan Rice,Radja Nainggolan,Stefan Effenberg,Roberto Carlos,Axel Witsel,Mark van Bommel,Moisés Caicedo,Emre Can,Martin Hinteregger,Toni Leistner,Rafael Leão,Federico Valverde,Lothar Matthäus,Cristian Romero
-2:Jamie Vardy,Angelo Stiller,Cole Palmer,Antonio Nusa,Maximilian Beier
-3:Jamal Musiala,Luka Modrić,Joshua Kimmich,Marco Verratti,Toni Kroos,Xavi Simons,Mehmet Scholl,Leroy Sané,Mathys Tel,Timo Werner,Jadon Sancho,Pau Cubarsí,Javier Mascherano,Mahmoud Dahoud,Kevin Kampl,David Villa,Raúl,Heung-min Son,Jamie Gittens
-4:Florian Wirtz,Philipp Lahm,Andrea Pirlo,Cesc Fàbregas,Lionel Messi,Lamine Yamal,Phil Foden,Bernardo Silva,Thomas Häßler,Ousmane Dembélé,Michael Owen,Jeremie Frimpong,Raphaël Guerreiro,Alejandro Grimaldo,Nuri Şahin,João Félix
-5:Pedri,David Silva,Mario Götze,Vitinha,Neymar,Arda Güler,Shinji Kagawa,Juan Mata,Tomáš Rosický,Filippo Inzaghi,Lennart Karl,Paulo Dybala,Oliver Neuville
-6:Xavi,Mesut Özil
-7:Thiago Alcántara,Andrés Iniesta,Marko Marin`};
// Torhüter
const TRAITS_TW={A:`5:David de Gea,Iker Casillas
4:Oliver Kahn,Gianluigi Donnarumma,Jan Oblak
3:Hugo Lloris,Thibaut Courtois,Emiliano Martínez,Gregor Kobel,Yann Sommer,Peter Schmeichel,Lew Jaschin,Gianluigi Buffon
2:Marc-André ter Stegen,Mike Maignan,Petr Čech,Kevin Trapp,Péter Gulácsi`,
P:`10:Ederson
8:Manuel Neuer,Marc-André ter Stegen
6:David Raya,Edwin van der Sar
5:Alisson Becker,Yann Sommer
4:Mike Maignan,Joan García
3:Alexander Nübel,Jonas Urbig
2:Oliver Baumann,Jens Lehmann,Unai Simón,Bernd Leno
-3:Wojciech Szczęsny,Petr Čech
-4:Iker Casillas,Jan Oblak
-5:Oliver Kahn,Gianluigi Donnarumma
-7:David de Gea`,V:`3:Gianluigi Buffon,Manuel Neuer,Petr Čech,Edwin van der Sar
2:Jan Oblak,Alisson Becker,David Raya`,
K:`5:Thibaut Courtois,Peter Schmeichel
4:Manuel Neuer,Petr Čech,Lew Jaschin,Edwin van der Sar
3:Gianluigi Donnarumma
2:Oliver Kahn,Jens Lehmann
-4:Iker Casillas,Yann Sommer,David de Gea`};

const TKEY='TAPDVK',TR={};for(const [t,o] of [[TRAITS,'f'],[TRAITS_TW,'g']])for(const k in t)for(const l of t[k].split('\n')){const i=l.indexOf(':');for(const n of l.slice(i+1).split(','))(TR[n]??=[0,0,0,0,0,0])[TKEY.indexOf(k)]=+l.slice(0,i)}
const NOTR=[0,0,0,0,0,0],traits=p=>!p?NOTR:!p.fr&&TR[p.n]||(p.st?p.tr??=fcProfil(p):NOTR);
// Kurze Merkmale für die Karten: höchstens zwei Stärken und eine Schwäche
const TNAME={g:['','Starke Reflexe','Spielt mit','','Steht richtig','Stark in der Luft'],b:['','Schwach am Ball','Fuß schwach','','','Schwach in der Luft']};
function tags(p){const S=stile(p),d=mako(p);if(S.length)return S.map(([t,pl])=>`<s class="p ${pl?'pl':''}">${t[0]}${pl?'+':''}</s>`).join('')+d;const h=stark(p);return h.map(k=>`<s class="p">${k[1]}</s>`).join('')+d}
// Stärken aus dem Profil, für alle ohne echte Spielstile
const stark=p=>{const a=traits(p),w=p.pos[0]==='TW',at=/ST|LA|RA|OM|LF|RF|MS/.test(p.pos[0]),up=w?TNAME.g:['Pfeilschnell',at?'Eiskalt':'Torgefährlich','Passmaschine','Dribbler','Balljäger','Bulle'];return [0,1,2,3,4,5].filter(k=>a[k]>=(w?3:k?4:5)&&up[k]).sort((x,y)=>a[y]-a[x]).slice(0,2).map(k=>[k,up[k]])};
const mako=p=>{const a=traits(p),w=p.pos[0]==='TW',at=/ST|LA|RA|OM|LF|RF|MS/.test(p.pos[0]),dn=w?TNAME.b:['Langsam',at?'Vergibt viel':'','Ungenaue Pässe','Technik wackelt',/V|ZDM|ZM/.test(p.pos[0])?'Hinten offen':'','Leicht wegzudrücken'];return [0,1,2,3,4,5].filter(k=>a[k]<=-4&&dn[k]).sort((x,y)=>a[x]-a[y]).slice(0,1).map(k=>`<s class="m">${dn[k]}</s>`).join('')};
// Echte Spielstile einer Karte: [[Stil, plus], ...], die starken zuerst. Minispiel-Spieler nehmen die ihrer Karte
const stile=p=>{if(p.sl)return p.sl;let s=p.sy;if(s==null&&!p.key&&!p.fr&&typeof KKEY!=='undefined')s=PLAYERS[KKEY[p.n]]?.sy;return p.sl=(s||'').match(/.\+?/g)?.filter(x=>STIL[x[0]]).map(x=>[STIL[x[0]],x.length>1]).sort((a,b)=>b[1]-a[1])||[]};
const topStil=p=>{const s=stile(p)[0];return s?s[0][0]+(s[1]?'+':''):stark(p)[0]?.[1]||''};
// Profil für die Simulation: Extras zählen auf ihre Gruppe drauf, ein Plus doppelt so viel. Ohne echte Stile zählen die Stärken aus dem Profil
const KRAFT=[2,4.500],kraft=p=>{if(!p)return NOTR;if(p.kr)return p.kr;const a=[...traits(p)],S=stile(p),w=p.pos[0]==='TW'?null:werte(p);
 // Abschluss kommt direkt vom Schuss-Wert der Karte: 99 trifft besser als 90. Bei schwächeren Karten zählt er im Verhältnis zum Rating
 if(w){a[1]=(w[1]-Math.min(77,p.r-3))*.45;if(p.ev==='goat')for(const k of [0,2,3,5])a[k]=Math.max(a[k],(w[k]-77)*.4)}
 if(S.length)for(const [t,pl] of S)a[t[1]]+=KRAFT[pl?1:0]*(w&&t[1]===1?.4:1);else for(const [k] of stark(p))a[k]+=w&&k===1?0:KRAFT[0];return p.kr=[...a.map(x=>clamp(x,-8,14)),ruheK(p),clamp((elferW(p)-76)/3,-6,7)]};
const FRISCH=1;
