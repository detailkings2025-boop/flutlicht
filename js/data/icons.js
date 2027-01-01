// ===== Icons und Heroes =====
// Icon: ganz große Karriere mit den größten Titeln. Hero: Kult, aber nicht ganz so viel gewonnen.
// Dazugekommen (Name|Position|Stärke), sortiert nach Icon und Hero
const IKON_NEU=`Franco Baresi|ZIV|94
Alessandro Nesta|ZIV|92
Roberto Baggio|ZOM/ST|94
Dennis Bergkamp|ST/ZOM|91
Gabriel Batistuta|ST|91
Eric Cantona|ST/ZOM|91
Fernando Redondo|ZDM|90
Laurent Blanc|ZIV|90
Marcel Desailly|ZIV/ZDM|90
Lilian Thuram|RV/ZIV|91
Claude Makélélé|ZDM|90
Juan Román Riquelme|ZOM|90
Michael Laudrup|ZOM|91
Roy Keane|ZM/ZDM|90
Gary Lineker|ST|89
Ian Rush|ST|89
Fernando Hierro|ZIV/ZDM|90
Rui Costa|ZOM|89
Christian Vieri|ST|89
Hernán Crespo|ST|89
Patrick Kluivert|ST|88
Henrik Larsson|ST|88
Gianluca Zambrotta|RV/LV|88
Alessandro Costacurta|ZIV|88
Phillip Cocu|ZM/ZDM|87
Frank de Boer|ZIV|88
Marc Overmars|LF/LM|88
Robert Pirès|LM/LF|88
Emmanuel Petit|ZDM/ZM|88
Didier Deschamps|ZDM|88
Juan Sebastián Verón|ZM|88
Gianluca Vialli|ST|88
Gianfranco Zola|ST/ZOM|88
Daniele De Rossi|ZDM/ZM|87
Bixente Lizarazu|LV|88
Dida|TW|88
Júlio César|TW|88
Zvonimir Boban|ZOM/ZM|88
Hakan Şükür|ST|87
Patrice Evra|LV|87
Sol Campbell|ZIV|87
Ricardo Carvalho|ZIV|87
Emerson|ZDM|86
Gilberto Silva|ZDM|86
Jari Litmanen|ZOM|88
Jordi Alba|LV/LAV|88
Fernandinho|ZDM/ZM|88
Maicon|RV/RAV|89
Juninho Pernambucano|ZM/ZOM|88
Cláudio Taffarel|TW|88
Víctor Valdés|TW|88
Rafael Márquez|ZIV/ZDM|88
Fabien Barthez|TW|89
David Seaman|TW|89
Gary Neville|RV|88
Vítor Baía|TW|88
Michel Preud'homme|TW|88
Jean-Marie Pfaff|TW|88
Éric Abidal|LV/ZIV|87
Per Mertesacker|ZIV|88
Sami Khedira|ZM/ZDM|88
Javier Mascherano|ZDM/ZIV|89
Mario Mandžukić|ST/LF|88
Ivan Rakitić|ZM|88`;
const HELD_NEU=`Diego Milito|ST|88
Pablo Aimar|ZOM|87
Javier Saviola|ST|85
Walter Samuel|ZIV|88
Esteban Cambiasso|ZDM/ZM|87
Iván Zamorano|ST|87
Marcelo Salas|ST|86
Paulo Futre|LF|88
Abédi Pelé|ZOM|89
Michael Essien|ZDM/ZM|87
Nwankwo Kanu|ST|85
Emmanuel Adebayor|ST|85
Sunday Oliseh|ZDM|85
Samuel Kuffour|ZIV|85
Frédéric Kanouté|ST|86
Hidetoshi Nakata|ZOM/ZM|86
Keisuke Honda|ZOM|82
Shinji Okazaki|ST|80
Atsuto Uchida|RV|80
Landon Donovan|ST/RF|85
Clint Dempsey|ST/ZOM|85
Tim Howard|TW|85
Tim Cahill|ZOM/ST|85
Harry Kewell|LF/LM|85
Mark Viduka|ST|84
Robbie Keane|ST|86
Shay Given|TW|85
Damien Duff|LM/LF|85
Fredrik Ljungberg|RM/LM|87
Ole Gunnar Solskjær|ST|86
John Arne Riise|LV/LM|86
Sami Hyypiä|ZIV|87
Jon Dahl Tomasson|ST|85
Brian Laudrup|RF/LF|87
Ebbe Sand|ST|84
Dirk Kuyt|RF/ST|86
Joe Cole|LM/ZOM|86
Steve McManaman|RM/LM|87
Paul Gascoigne|ZM/ZOM|88
Peter Crouch|ST|84
Jermain Defoe|ST|84
Michael Carrick|ZDM/ZM|86
Andy Cole|ST|87
Fernando Morientes|ST|87
Joaquín|RM/RF|86
Santiago Cañizares|TW|87
Diego Tristán|ST|84
Santi Cazorla|ZM/ZOM|86
José Antonio Reyes|LF/LM|84
Marek Hamšík|ZM/ZOM|86
Claudio Marchisio|ZM|86
Andrea Barzagli|ZIV|87
Marco Materazzi|ZIV|86
Fabio Grosso|LV|84
Mauro Camoranesi|RM|86
Antonio Cassano|ST|84
Fabio Quagliarella|ST|84
Alberto Gilardino|ST|84
Christian Ziege|LV/LAV/LM|85
Fredi Bobic|ST|83
Jens Nowotny|ZIV|84
Carsten Ramelow|ZDM|83
Christoph Metzelder|ZIV|84
Christian Wörns|ZIV|84
Roman Weidenfeller|TW|85
Hans-Jörg Butt|TW|84
Robert Enke|TW|85
Sebastian Kehl|ZDM|84
Sven Bender|ZDM/ZIV|83
Lars Bender|ZDM/RV|83
Lars Ricken|ZOM|84
Simon Rolfes|ZDM/ZM|83
Dietmar Hamann|ZDM/ZM|85
Markus Babbel|RV/ZIV|85
Dedê|LV|85
Ailton|ST|85
Grafite|ST|84
Marcelo Bordon|ZIV|84
Dante|ZIV|84
Daniel Van Buyten|ZIV|85
Vedad Ibišević|ST|82
Hasan Salihamidžić|RM/RV|84
Zvjezdan Misimović|ZOM|84
Sergej Barbarez|ZOM/ST|83
Niko Kovač|ZDM/ZM|83
Robert Kovač|ZIV|84
Johan Micoud|ZOM|85
Milan Baroš|ST|84
Patrik Berger|LM/ZOM|84
Karel Poborský|RM|85
Marek Jankulovski|LV/LM|84
Samir Handanović|TW|87
Branislav Ivanović|RV/ZIV|86
Predrag Mijatović|ST|87
Aliaksandr Hleb|RM/ZOM|84
Andrej Arschawin|LF/ZOM|86
Willy Sagnol|RV|86
Youri Djorkaeff|ZOM/ST|87
Nicolas Anelka|ST|86
Blaise Matuidi|ZM|85
Dimitri Payet|ZOM/LF|85
Stéphane Chapuisat|ST|86
Ali Daei|ST|84
Mehdi Mahdavikia|RM/RV|83
Asamoah Gyan|ST|83
Naldo|ZIV|83
Kevin Großkreutz|RV/RM|81
Christoph Kramer|ZDM/ZM|80
Erik Durm|LV/RV|80
Holger Badstuber|ZIV/LV|83
Marcel Schmelzer|LV/LAV|82
Tim Borowski|ZM/ZOM|82
Thomas Hitzlsperger|ZM/LM|83
Jermaine Jones|ZDM|82
Jens Jeremies|ZDM|84
Arne Friedrich|ZIV/RV|83
David Odonkor|RM|80
Simon Terodde|ST|81
Neven Subotić|ZIV|84
Martín Demichelis|ZIV/ZDM|85
Marcelinho|ZOM|86
Raffael|ZOM/ST|82
Lucas Barrios|ST|84
Demba Ba|ST|84
Papiss Demba Cissé|ST|84
Theofanis Gekas|ST|83
Tranquillo Barnetta|LM/ZOM|81
Gökhan Inler|ZDM/ZM|84
Valon Behrami|ZDM|82
Christian Fuchs|LV|82
Martin Harnik|ST/RF|80
Zlatko Junuzović|ZOM/ZM|81
Sokratis|ZIV|84
Georgios Samaras|ST/LF|81
Álvaro Arbeloa|RV/LV|83
Pepe Reina|TW|86
Fernando Llorente|ST|85
Marcos Senna|ZDM|86
Joan Capdevila|LV|85
Carlos Marchena|ZIV|84
Aritz Aduriz|ST|86
Ramires|ZM/RM|85
Júlio Baptista|ZOM/ST|84
Miranda|ZIV|86
Filipe Luís|LV|86
Luís Fabiano|ST|86
Felipe Melo|ZDM|84
Jorginho|RV|87
Edmílson|ZIV/ZDM|85
Roque Júnior|ZIV|84
Ezequiel Lavezzi|LF/ST|85
Gabriel Heinze|LV/ZIV|85
Lucas Biglia|ZDM|84
Roberto Abbondanzieri|TW|86
Roberto Ayala|ZIV|88
Juan Pablo Sorín|LV/LM|86
Jan Vertonghen|ZIV/LV|87
Toby Alderweireld|ZIV/RV|87
Marouane Fellaini|ZM/ZOM|84
Mousa Dembélé|ZM|86
Nigel de Jong|ZDM|85
John Heitinga|ZIV/RV|83
Maarten Stekelenburg|TW|84
Ron Vlaar|ZIV|82
Danny Blind|ZIV|87
Michael Reiziger|RV|85
Giovanni van Bronckhorst|LV/ZM|86
Joris Mathijsen|ZIV|84
Samir Nasri|ZOM/LF|85
Yohan Cabaye|ZM|84
Florent Malouda|LM/LF|86
Hatem Ben Arfa|ZOM/RF|84
Laurent Koscielny|ZIV|86
Mathieu Valbuena|ZOM/RF|84
Steve Mandanda|TW|85
Bacary Sagna|RV|86
Sidney Govou|RF/RM|83
Grégory Coupet|TW|86
Ludovic Giuly|RF/RM|85
Sylvain Wiltord|RF/ST|85
William Gallas|ZIV|87
Gary Cahill|ZIV|86
Daniel Sturridge|ST|85
Jack Wilshere|ZM|83
Theo Walcott|RF/ST|84
Gareth Barry|ZDM/ZM|84
Darren Bent|ST|83
Joe Hart|TW|86
Glen Johnson|RV|83
Phil Jagielka|ZIV|84
Shaun Wright-Phillips|RM/RF|83
Nani|LF/RF|86
Maniche|ZM|86
Nuno Gomes|ST|85
Fábio Coentrão|LV|85
Simão Sabrosa|LF|86
Tiago Mendes|ZM|85
Raul Meireles|ZM|84
Fernando Couto|ZIV|86
Jackson Martínez|ST|85
Salomon Kalou|LF/ST|84
Gervinho|RF/LF|83
Kolo Touré|ZIV|86
Seydou Keita|ZM|86
Alex Song|ZDM|83
John Obi Mikel|ZDM|84
Sulley Muntari|ZM/ZDM|83
Antonio Valencia|RV/RM|86
Daniel Agger|ZIV|85
Nicklas Bendtner|ST|82
Aleksandar Kolarov|LV/LAV|86
Darijo Srna|RV/RM|87
Vedran Ćorluka|ZIV/RV|84
Niko Kranjčar|ZOM/LM|83
Danijel Subašić|TW|86
Diego Lugano|ZIV|85
Álvaro Recoba|ST/ZOM|86
Sebastián Abreu|ST|83
Kim Källström|ZM|84
Olof Mellberg|ZIV|85
Martin Škrtel|ZIV|85
Sebastian Giovinco|ST/ZOM|84
Giampaolo Pazzini|ST|83
Christian Abbiati|TW|85
Marco Borriello|ST|83
Simone Perrotta|ZM|84
Riccardo Montolivo|ZM|84
Arda Turan|LM/LF|86
Nihat Kahveci|ST|85
Emre Belözoğlu|ZM|85
Burak Yılmaz|ST|85
Rüştü Reçber|TW|87
Selçuk İnan|ZM/ZDM|84
Carlos Vela|ST/RF|85
Giovani dos Santos|ZOM/ST|82
Bryan Ruiz|ZOM|82`;
// Wer im alten Bestand Hero ist, obwohl die Stärke für ein Icon reicht, und umgekehrt
const IKON_JA='Miroslav Klose,Michael Owen,Gennaro Gattuso,David Trezeguet,Filippo Inzaghi,Carlos Tévez,Pepe,Mats Hummels,Edinson Cavani,Luis Suárez'.split(','),
 IKON_NEIN='Rudi Völler,Yaya Touré,Lúcio,Vincent Kompany,Thomas Häßler,Andreas Möller,Robin van Persie,Thiago Alcántara,Deco,Nemanja Vidić'.split(',');
{const neu=(t,ik)=>t.split('\n').forEach(l=>{const [n,pos,r]=l.split('|'),p=byName[n];if(!p)return console.warn('Icon fehlt',n);if(p.x||p.r<+r){p.x=false;p.pos=pos.split('/');p.r=+r;p.v=0}p.leg=true;p.neu=ik?1:2});
 neu(IKON_NEU,1);neu(HELD_NEU,0);
 for(const p of PLAYERS)if(p.leg&&!p.l2){p.ik=p.neu===1||!p.neu&&(IKON_JA.includes(p.n)||p.r>=89&&!IKON_NEIN.includes(p.n));p.he=!p.ik&&(p.neu===2||p.r>=79)}}
// Liga eines Heros: dort, wo er die meisten großen Vereine hatte
const hliga=p=>{const c={};p.cl.forEach(x=>LIGA[x]&&(c[LIGA[x]]=(c[LIGA[x]]||0)+1));return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]};
const RANG=p=>p.ik?'Icon':p.he?'Hero':'';
