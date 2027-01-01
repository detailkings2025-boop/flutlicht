// "Es ist die Liste": [Titel, Untertitel, Einträge]. Eintrag "Name;Alternative=Zusatz"
const L_RAW=[
['Weltmeister-Nationen','Alle Länder mit WM-Titel','Brasilien=5 Titel|Deutschland=4 Titel|Italien=4 Titel|Argentinien=3 Titel|Frankreich=2 Titel|Uruguay=2 Titel|Spanien=2 Titel|England=1 Titel'],
['Sieger der Champions League','Inklusive Landesmeister-Cup','Real Madrid;Real=15|AC Mailand;Milan;AC Milan=7|FC Bayern;Bayern;Bayern München=6|FC Liverpool;Liverpool=6|FC Barcelona;Barcelona;Barca=5|Ajax Amsterdam;Ajax=4|Inter Mailand;Inter=3|Manchester United;ManU;Man United=3|Juventus;Juventus Turin;Juve=2|Benfica Lissabon;Benfica=2|Nottingham Forest;Nottingham=2|FC Porto;Porto=2|FC Chelsea;Chelsea=2|Paris Saint-Germain;PSG;Paris=2|Celtic Glasgow;Celtic=1|Hamburger SV;HSV;Hamburg=1|Steaua Bukarest;Steaua=1|Olympique Marseille;Marseille=1|Borussia Dortmund;Dortmund;BVB=1|Manchester City;City;ManCity=1|Aston Villa;Villa=1|PSV Eindhoven;PSV;Eindhoven=1|Feyenoord Rotterdam;Feyenoord=1|Roter Stern Belgrad;Roter Stern;Belgrad=1'],
['Meister der Bundesliga','Alle Vereine seit 1963','FC Bayern;Bayern;Bayern München=34|Borussia Dortmund;Dortmund;BVB=5|Borussia Mönchengladbach;Gladbach;Mönchengladbach=5|Werder Bremen;Bremen;Werder=4|Hamburger SV;HSV;Hamburg=3|VfB Stuttgart;Stuttgart=3|1. FC Köln;Köln=2|1. FC Kaiserslautern;Kaiserslautern;Lautern=2|1860 München;1860;Sechzig=1|Eintracht Braunschweig;Braunschweig=1|1. FC Nürnberg;Nürnberg=1|VfL Wolfsburg;Wolfsburg=1|Bayer Leverkusen;Leverkusen=1'],
['Europameister-Nationen','Alle Länder mit EM-Titel','Spanien=4|Deutschland=3|Italien=2|Frankreich=2|Sowjetunion;UdSSR;Russland=1960|Tschechoslowakei;Tschechien=1976|Niederlande;Holland=1988|Dänemark=1992|Griechenland=2004|Portugal=2016'],
['WM-Gastgeberländer','Alle Ausrichter von 1930 bis 2026','Uruguay=1930|Italien=1934, 1990|Frankreich=1938, 1998|Brasilien=1950, 2014|Schweiz=1954|Schweden=1958|Chile=1962|England=1966|Mexiko=1970, 1986, 2026|Deutschland=1974, 2006|Argentinien=1978|Spanien=1982|USA;Amerika;Vereinigte Staaten=1994, 2026|Südkorea;Korea=2002|Japan=2002|Südafrika=2010|Russland=2018|Katar;Qatar=2022|Kanada=2026'],
['DFB-Weltmeister 2014','Alle 23 Spieler im Kader','Manuel Neuer=1|Kevin Großkreutz=2|Matthias Ginter=3|Benedikt Höwedes=4|Mats Hummels=5|Sami Khedira=6|Bastian Schweinsteiger=7|Mesut Özil=8|André Schürrle=9|Lukas Podolski;Poldi=10|Miroslav Klose=11|Ron-Robert Zieler=12|Thomas Müller=13|Julian Draxler=14|Erik Durm=15|Philipp Lahm=16|Per Mertesacker=17|Toni Kroos=18|Mario Götze=19|Jérôme Boateng=20|Shkodran Mustafi=21|Roman Weidenfeller=22|Christoph Kramer=23'],
['FIFA-Weltrangliste','Top 30, Stand 25.11.2026','Spanien|Argentinien|Frankreich|England|Portugal|Brasilien|Marokko|Belgien|Niederlande;Holland|Kolumbien|Deutschland|Schweiz|Mexiko|Italien|Kroatien|USA;Amerika|Japan|Senegal|Norwegen|Uruguay|Dänemark|Österreich|Iran|Ecuador|Kanada|Ägypten|Australien|Elfenbeinküste|Nigeria|Südkorea;Korea'],
['Bundesliga 2026/27','Alle 18 Vereine','FC Bayern;Bayern;Bayern München|Borussia Dortmund;Dortmund;BVB|RB Leipzig;Leipzig|VfB Stuttgart;Stuttgart|TSG Hoffenheim;Hoffenheim|Bayer Leverkusen;Leverkusen|SC Freiburg;Freiburg|Eintracht Frankfurt;Frankfurt|FC Augsburg;Augsburg|Mainz 05;Mainz|Union Berlin;Union|Borussia Mönchengladbach;Gladbach;Mönchengladbach|Hamburger SV;HSV;Hamburg|1. FC Köln;Köln|Werder Bremen;Bremen;Werder|Schalke 04;Schalke|SV Elversberg;Elversberg|SC Paderborn;Paderborn'],
["Ballon d’Or seit 2000",'Alle Gewinner bis 2026','Luís Figo=2000|Michael Owen=2001|Ronaldo Nazário;Brasilien Ronaldo;Ronaldo Brasilien;R9=2002|Pavel Nedvěd=2003|Andrij Schewtschenko;Shevchenko;Schewtschenko=2004|Ronaldinho=2005|Fabio Cannavaro=2006|Kaká=2007|Cristiano Ronaldo;CR7=5×|Lionel Messi=8×|Luka Modrić=2018|Karim Benzema=2022|Rodri=2024|Ousmane Dembélé=2025|Harry Kane=2026'],
['Ewige WM-Torschützen','Alle mit 12 oder mehr WM-Toren','Kylian Mbappé=22|Lionel Messi=21|Miroslav Klose=16|Ronaldo Nazário;Ronaldo;R9=15|Gerd Müller=14|Harry Kane=14|Just Fontaine=13|Pelé=12'],
['Rekordtorschützen des DFB','Top 10 der Nationalmannschaft','Miroslav Klose=71|Gerd Müller=68|Lukas Podolski;Poldi=49|Jürgen Klinsmann=47|Rudi Völler=47|Karl-Heinz Rummenigge=45|Thomas Müller=45|Uwe Seeler=43|Michael Ballack=42|Oliver Bierhoff=37'],
['Premier-League-Meister','Alle Vereine seit 1992','Manchester United;ManU;Man United=13|Manchester City;City;ManCity=8|FC Chelsea;Chelsea=5|FC Arsenal;Arsenal=4|FC Liverpool;Liverpool=2|Blackburn Rovers;Blackburn=1995|Leicester City;Leicester=2016'],
['Bayern-Trainer seit 2000','Ohne Interimstrainer','Ottmar Hitzfeld|Felix Magath|Jürgen Klinsmann|Louis van Gaal;van Gaal|Jupp Heynckes|Pep Guardiola|Carlo Ancelotti|Niko Kovač|Hansi Flick|Julian Nagelsmann|Thomas Tuchel|Vincent Kompany'],
['BVB-Trainer 2008 bis 2025','Ohne Interimstrainer','Jürgen Klopp|Thomas Tuchel|Peter Bosz|Peter Stöger|Lucien Favre|Edin Terzić|Marco Rose|Nuri Şahin|Niko Kovač'],
['Bundestrainer','Alle seit 1926, Stand Sommer 2026','Otto Nerz|Sepp Herberger|Helmut Schön|Jupp Derwall|Franz Beckenbauer|Berti Vogts|Erich Ribbeck|Rudi Völler|Jürgen Klinsmann|Joachim Löw;Jogi Löw|Hansi Flick|Julian Nagelsmann'],
['WM-Torschützenkönige','Seit 1990','Salvatore Schillaci;Toto Schillaci=1990|Christo Stoitschkow;Stoichkov=1994|Oleg Salenko=1994|Davor Šuker=1998|Ronaldo Nazário;Ronaldo;R9=2002|Miroslav Klose=2006|Thomas Müller=2010|James Rodríguez;James=2014|Harry Kane=2018|Kylian Mbappé=2022, 2026'],
['Bundesliga-Torjägerkanone','Alle Gewinner seit 2010','Edin Džeko=2010|Mario Gómez=2011|Klaas-Jan Huntelaar=2012|Stefan Kießling=2013|Robert Lewandowski=7×|Alexander Meier;Alex Meier=2015|Pierre-Emerick Aubameyang=2017|Niclas Füllkrug=2023|Christopher Nkunku=2023|Harry Kane=3×'],
['Spielorte der EM 2024','Alle 10 Städte','Berlin|München|Dortmund|Stuttgart|Gelsenkirchen|Hamburg|Düsseldorf|Köln|Leipzig|Frankfurt'],
['Spielorte der WM 2006','Alle 12 Städte','Berlin|München|Dortmund|Stuttgart|Gelsenkirchen|Hamburg|Frankfurt|Köln|Leipzig|Hannover|Nürnberg|Kaiserslautern'],
['7:1 gegen Brasilien','Alle 14 eingesetzten Deutschen','Manuel Neuer|Philipp Lahm|Jérôme Boateng|Mats Hummels|Benedikt Höwedes|Sami Khedira|Bastian Schweinsteiger|Toni Kroos|Mesut Özil|Thomas Müller|Miroslav Klose|Per Mertesacker|André Schürrle|Julian Draxler'],
['Bayern im CL-Finale 2020','Alle eingesetzten Spieler','Manuel Neuer|Joshua Kimmich|Jérôme Boateng|David Alaba|Alphonso Davies|Thiago|Leon Goretzka|Serge Gnabry|Thomas Müller|Kingsley Coman|Robert Lewandowski|Niklas Süle|Ivan Perišić|Philippe Coutinho|Corentin Tolisso'],
['WM-Finalisten','Alle Länder, die je im Finale standen','Deutschland|Brasilien|Italien|Argentinien|Frankreich|Niederlande;Holland|Uruguay|Spanien|England|Ungarn|Tschechoslowakei;Tschechien|Schweden|Kroatien'],
['CL-Sieger seit 2000','Vereine bis 2026','Real Madrid;Real|FC Bayern;Bayern;Bayern München|AC Mailand;Milan;AC Milan|FC Porto;Porto|FC Liverpool;Liverpool|FC Barcelona;Barcelona;Barca|Manchester United;ManU|Inter Mailand;Inter|FC Chelsea;Chelsea|Manchester City;City;ManCity|Paris Saint-Germain;PSG;Paris']
];
const LISTS=L_RAW.map(([t,s,r],id)=>({id,t,s,e:r.split('|').map(x=>{const [n,v='']=x.split('=');const al=n.split(';');const p=byName[al[0]]||(al[0].includes(' ')&&!/[0-9]/.test(al[0])&&id!==1&&id!==2&&id!==7&&id!==11&&id!==22?{}:null);return{n:al[0],v,al:p?[...new Set([...al,...nameAlts(al[0])])]:al}})}));

// Higher or Lower: [Titel, Einheit, "Name=Wert|…"], niedrig → hoch wird sortiert. x: Bildtyp (p=Spieler, n=Nation, c=Verein, ''=Text)
const HL=[
['Ablösesummen','Mio. €','p','Neymar=222|Kylian Mbappé=180|Ousmane Dembélé=135|Jack Grealish=117.5|Romelu Lukaku=113|Paul Pogba=105|Harry Kane=95|Harry Maguire=87|Lucas Hernández=80|Jadon Sancho=85|Virgil van Dijk=84.7|Dayot Upamecano=42.5|Michael Olise=53|Erling Haaland=60|Robert Lewandowski=45|Mario Götze=37|Manuel Neuer=30|Toni Kroos=25|Alphonso Davies=10','Wechsel mit der höchsten bekannten Ablöse des Spielers bzw. nach Bayern/Dortmund/Real'],
['Stadien in Deutschland','Plätze','','Signal Iduna Park=81365|Allianz Arena=75024|Olympiastadion Berlin=74475|Veltins-Arena=62271|MHPArena Stuttgart=60058|Deutsche Bank Park=59500|Volksparkstadion=57000|Borussia-Park=54057|RheinEnergieStadion=50000|Red Bull Arena Leipzig=47800|Weserstadion=42100|Europa-Park Stadion=34700|Mewa Arena=33305|WWK Arena=30660|BayArena=30210|Alte Försterei=22012'],
['Stadien in Europa','Plätze','','Wembley=90000|Santiago Bernabéu=83186|San Siro=75817|Old Trafford=74197|Olympiastadion Rom=70634|Metropolitano=70460|Stade Vélodrome=67394|Tottenham Stadium=62850|Anfield=61276|Emirates Stadium=60704|Groupama Stadium Lyon=59186|St James’ Park=52305|Mestalla=49430|Prinzenpark=47929|Juventus Stadium=41507|Stamford Bridge=40341'],
['Gründungsjahr: Deutschland','','c','VfL Bochum=1848|1860 München=1860|HSV=1887|Hertha BSC=1892|VfB Stuttgart=1893|Hannover 96=1896|Werder Bremen=1899|FC Bayern=1900|Schalke 04=1904|Mainz 05=1905|FC Augsburg=1907|Borussia Dortmund=1909|FC St. Pauli=1910|VfL Wolfsburg=1945|1. FC Köln=1948|Union Berlin=1966|RB Leipzig=2009'],
['Gründungsjahr: Europa','','c','Aston Villa=1874|Manchester United=1878|Manchester City=1880|Tottenham=1882|FC Arsenal=1886|FC Sevilla=1890|FC Liverpool=1892|Juventus=1897|FC Barcelona=1899|Real Madrid=1902|Atlético Madrid=1903|FC Chelsea=1905|Inter Mailand=1908|SSC Neapel=1926|AS Rom=1927|Paris SG=1970'],
['Tore für Deutschland','Tore','p','Miroslav Klose=71|Gerd Müller=68|Lukas Podolski=49|Rudi Völler=47|Thomas Müller=45|Michael Ballack=42|Oliver Bierhoff=37|Mario Gómez=31|Bastian Schweinsteiger=24|Mesut Özil=23|André Schürrle=22|Toni Kroos=17|Marco Reus=15|Philipp Lahm=5|Per Mertesacker=4|Jérôme Boateng=1'],
['Körpergröße','cm','p','Peter Crouch=201|Per Mertesacker=198|Erling Haaland=195|Manuel Neuer=193|Harry Kane=188|Cristiano Ronaldo=187|Robert Lewandowski=185|Toni Kroos=183|Kylian Mbappé=178|Joshua Kimmich=177|Mohamed Salah=175|Luka Modrić=172|Lionel Messi=170|Lorenzo Insigne=163'],
['Einwohner','Mio.','n','USA=340|Brasilien=212|Mexiko=130|Japan=124|Türkei=85|Deutschland=84|Frankreich=68|Italien=59|Spanien=49|Kanada=41|Marokko=38|Australien=27|Niederlande=18|Portugal=10.7|Österreich=9.2|Norwegen=5.6|Kroatien=3.9'],
['Landesmeistertitel','Titel (Stand Sommer 2026)','c','Real Madrid=36|FC Bayern=35|FC Barcelona=29|Inter Mailand=21|Manchester United=20|AC Mailand=19|Paris SG=14|Atlético Madrid=11|Manchester City=10|1. FC Nürnberg=9|Borussia Dortmund=8|Schalke 04=7|FC Chelsea=6|VfB Stuttgart=5|Werder Bremen=4|1. FC Köln=3'],
['Tore in der Champions League','Tore','p','Cristiano Ronaldo=140|Lionel Messi=129|Karim Benzema=90|Raúl=71|Thomas Müller=57|Ruud van Nistelrooy=56|Thierry Henry=50|Andrij Schewtschenko=48|Filippo Inzaghi=46|Didier Drogba=44|Neymar=43|Alessandro Del Piero=42|Sergio Agüero=41|Arjen Robben=31|Kaká=30|Miroslav Klose=24'],
['Tore in der Bundesliga','Tore','p','Gerd Müller=365|Robert Lewandowski=312|Klaus Fischer=268|Jupp Heynckes=220|Claudio Pizarro=197|Ulf Kirsten=181|Mario Gómez=170|Thomas Müller=150|Stefan Kießling=144|Giovane Élber=133|Miroslav Klose=121|Marco Reus=120|Arjen Robben=99|Pierre-Emerick Aubameyang=98|Franck Ribéry=86|Klaas-Jan Huntelaar=82|Erling Haaland=62'],
['Was war früher?','','','Wunder von Bern=1954|Wembley-Tor=1966|Bayern holt drei Landesmeister-Cups in Folge=1976|Hand Gottes=1986|Brehmes Elfmeter in Rom=1990|Bierhoffs Golden Goal=1996|BVB gewinnt die Champions League=1997|Schalke „Meister der Herzen“=2001|Griechenland wird Europameister=2004|Zidanes Kopfstoß=2006|„Finale dahoam“=2012|Götzes Siegtor in Rio=2014|Leicester wird Meister=2016|8:2 gegen Barcelona=2020|Messi wird Weltmeister=2022|Leverkusen ungeschlagen Meister=2024|Kane gewinnt den Ballon d’Or=2026'],
['Wer ist älter? (Geburtsjahr)','','p','Franz Beckenbauer=1945|Lothar Matthäus=1961|Oliver Kahn=1969|Zinédine Zidane=1972|David Beckham=1975|Ronaldinho=1980|Philipp Lahm=1983|Cristiano Ronaldo=1985|Lionel Messi=1987|Thomas Müller=1989|Toni Kroos=1990|Neymar=1992|Harry Kane=1993|Joshua Kimmich=1995|Kylian Mbappé=1998|Erling Haaland=2000|Jamal Musiala=2003|Lamine Yamal=2007'],
['Rückennummer beim größten Klub','','p','Manuel Neuer=1|Joshua Kimmich=6|Cristiano Ronaldo=7|Toni Kroos=8|Harry Kane=9|Lionel Messi=10|Marco Reus=11|Mats Hummels=15|Philipp Lahm=21|David Beckham=23|Thomas Müller=25|Bastian Schweinsteiger=31|Trent Alexander-Arnold=66']
].map(([t,u,x,r,note],id)=>({id,t,u,x,note:note||'',e:r.split('|').map(q=>{const [n,v]=q.split('=');return{n,v:+v}}).sort((a,b)=>a.v-b.v)}));

// Transferkarussell: "Name|Jahr Verein;Jahr Verein:Ablöse" – L = Leihe, R = Rückkehr aus Leihe, - = ablösefrei
const CAR=`Cristiano Ronaldo|02 Sporting CP;03 Manchester United:19;09 Real Madrid:94;18 Juventus:117;21 Manchester United:17;23 Al-Nassr:-
Robert Lewandowski|06 Znicz Pruszków;08 Lech Posen:0,4;10 Dortmund:4,8;14 FC Bayern:-;22 FC Barcelona:45;26 Chicago Fire:-
Harry Kane|09 Tottenham;11 Leyton Orient:L;11 Tottenham:R;12 Millwall:L;12 Norwich:L;13 Leicester:L;13 Tottenham:R;23 FC Bayern:95
Erling Haaland|16 Bryne FK;17 Molde FK:0,1;19 RB Salzburg:8;20 Dortmund:20;22 Manchester City:60
Zlatan Ibrahimović|99 Malmö FF;01 Ajax:7,8;04 Juventus:16;06 Inter Mailand:24;09 FC Barcelona:69,5;10 AC Mailand:L;12 Paris SG:21;16 Manchester United:-;18 LA Galaxy:-;20 AC Mailand:-
Neymar|09 FC Santos;13 FC Barcelona:88;17 Paris SG:222;23 Al-Hilal:90;25 FC Santos:-
Mats Hummels|06 FC Bayern;08 Dortmund:L;09 Dortmund:4,2;16 FC Bayern:35;19 Dortmund:30;24 AS Rom:-
Mario Götze|09 Dortmund;13 FC Bayern:37;16 Dortmund:22;20 PSV Eindhoven:-;22 Frankfurt:3
Toni Kroos|07 FC Bayern;09 Leverkusen:L;10 FC Bayern:R;14 Real Madrid:25
Lukas Podolski|03 1. FC Köln;06 FC Bayern:10;09 1. FC Köln:10;12 FC Arsenal:15;15 Inter Mailand:L;15 Galatasaray:2,5;17 Vissel Kobe:-;20 Antalyaspor:-;21 Górnik Zabrze:-
Miroslav Klose|99 Kaiserslautern;04 Werder Bremen:5;07 FC Bayern:15;11 Lazio Rom:-
Kevin De Bruyne|08 KRC Genk;12 FC Chelsea:8;12 Werder Bremen:L;14 VfL Wolfsburg:22;15 Manchester City:76;25 SSC Neapel:-
Mohamed Salah|10 Al-Mokawloon;12 FC Basel:2,5;14 FC Chelsea:16,5;15 Florenz:L;15 AS Rom:L;17 FC Liverpool:42;26 Trabzonspor:-
Arjen Robben|00 FC Groningen;02 PSV Eindhoven:4;04 FC Chelsea:18;07 Real Madrid:35;09 FC Bayern:25;20 FC Groningen:-
Franck Ribéry|04 FC Metz;05 Galatasaray:-;05 Marseille:-;07 FC Bayern:30;19 Florenz:-;21 Salernitana:-
Pierre-Emerick Aubameyang|08 AC Mailand;11 St-Étienne:1,8;13 Dortmund:13;18 FC Arsenal:63,8;22 FC Barcelona:-;22 FC Chelsea:12;23 Marseille:-;24 Al-Qadsiah:-;25 Marseille:-
Mesut Özil|06 Schalke 04;08 Werder Bremen:5;10 Real Madrid:18;13 FC Arsenal:47;21 Fenerbahçe:-;22 Başakşehir:-
Ousmane Dembélé|15 Stade Rennes;16 Dortmund:35;17 FC Barcelona:135;23 Paris SG:50
Jadon Sancho|17 Dortmund;21 Manchester United:85;24 Dortmund:L;24 FC Chelsea:L;25 Aston Villa:L
Jude Bellingham|19 Birmingham City;20 Dortmund:30;23 Real Madrid:127
Florian Wirtz|20 Leverkusen;25 FC Liverpool:125
Kai Havertz|16 Leverkusen;20 FC Chelsea:80;23 FC Arsenal:75
Timo Werner|13 VfB Stuttgart;16 RB Leipzig:14;20 FC Chelsea:53;22 RB Leipzig:20;24 Tottenham:L
Leroy Sané|14 Schalke 04;16 Manchester City:52;20 FC Bayern:49;25 Galatasaray:-
Leon Goretzka|12 VfL Bochum;13 Schalke 04:3,3;18 FC Bayern:-
Joshua Kimmich|13 RB Leipzig;15 FC Bayern:8,5
Serge Gnabry|12 FC Arsenal;15 West Bromwich:L;16 Werder Bremen:5;17 FC Bayern:8;17 Hoffenheim:L;18 FC Bayern:R
Granit Xhaka|10 FC Basel;12 Mönchengladbach:8,5;16 FC Arsenal:45;23 Leverkusen:15;25 Sunderland:15
Niclas Füllkrug|11 Werder Bremen;13 Greuther Fürth:L;14 1. FC Nürnberg:-;16 Hannover 96:2,2;19 Werder Bremen:6,5;23 Dortmund:15;24 West Ham:27
Serhou Guirassy|13 Stade Laval;15 OSC Lille:1;16 1. FC Köln:4;19 SC Amiens:6;20 Stade Rennes:15;22 VfB Stuttgart:L;23 VfB Stuttgart:9;24 Dortmund:18
Deniz Undav|18 SV Meppen;20 Union Saint-Gilloise:-;22 Brighton:7;23 VfB Stuttgart:L;24 VfB Stuttgart:27
Nick Woltemade|20 Werder Bremen;22 SV Elversberg:L;23 Werder Bremen:R;24 VfB Stuttgart:-;25 Newcastle:75;26 Juventus
Antonio Rüdiger|12 VfB Stuttgart;15 AS Rom:L;16 AS Rom:9;17 FC Chelsea:35;22 Real Madrid:-
Sadio Mané|11 FC Metz;12 RB Salzburg:4;14 Southampton:23;16 FC Liverpool:41;22 FC Bayern:32;23 Al-Nassr:30
Romelu Lukaku|09 RSC Anderlecht;11 FC Chelsea:15;12 West Bromwich:L;13 FC Everton:L;14 FC Everton:35;17 Manchester United:85;19 Inter Mailand:74;21 FC Chelsea:113;22 Inter Mailand:L;23 AS Rom:L;24 SSC Neapel:30
Paul Pogba|11 Manchester United;12 Juventus:-;16 Manchester United:105;22 Juventus:-;25 AS Monaco:-
Antoine Griezmann|09 Real Sociedad;14 Atlético Madrid:30;19 FC Barcelona:120;21 Atlético Madrid:L;26 Orlando City:-
Kylian Mbappé|15 AS Monaco;17 Paris SG:L;18 Paris SG:180;24 Real Madrid:-
Lionel Messi|04 FC Barcelona;21 Paris SG:-;23 Inter Miami:-
Luis Suárez|05 Nacional;06 FC Groningen:1;07 Ajax:7,5;11 FC Liverpool:26,5;14 FC Barcelona:82;20 Atlético Madrid:-;22 Nacional:-;23 Grêmio:-;24 Inter Miami:-
Ángel Di María|05 Rosario Central;07 Benfica:8;10 Real Madrid:33;14 Manchester United:75;15 Paris SG:63;22 Juventus:-;23 Benfica:-;25 Rosario Central:-
James Rodríguez|08 Banfield;10 FC Porto:7;13 AS Monaco:45;14 Real Madrid:75;17 FC Bayern:L;20 FC Everton:-;21 Al-Rayyan:8
Philippe Coutinho|10 Inter Mailand;12 Espanyol:L;13 FC Liverpool:13;18 FC Barcelona:135;19 FC Bayern:L;22 Aston Villa:L
Thiago Alcántara|09 FC Barcelona;13 FC Bayern:25;20 FC Liverpool:22
Xabi Alonso|99 Real Sociedad;04 FC Liverpool:16;09 Real Madrid:35;14 FC Bayern:9
David Alaba|10 FC Bayern;11 Hoffenheim:L;11 FC Bayern:R;21 Real Madrid:-
Manuel Neuer|06 Schalke 04;11 FC Bayern:30
Marco Reus|06 Rot Weiss Ahlen;09 Mönchengladbach:1;12 Dortmund:17;24 LA Galaxy:-
İlkay Gündoğan|09 1. FC Nürnberg;11 Dortmund:5,5;16 Manchester City:27;23 FC Barcelona:-;24 Manchester City:-;25 Galatasaray:-
Bastian Schweinsteiger|02 FC Bayern;15 Manchester United:9;17 Chicago Fire:-
Michael Ballack|95 Chemnitzer FC;97 Kaiserslautern:0,1;99 Leverkusen:4;02 FC Bayern:6;06 FC Chelsea:-;10 Leverkusen:-
Edin Džeko|05 FK Teplice;07 VfL Wolfsburg:4;11 Manchester City:37;15 AS Rom:L;21 Inter Mailand:2;23 Fenerbahçe:-;25 Florenz:-
Claudio Pizarro|99 Werder Bremen;01 FC Bayern:8;07 FC Chelsea:-;08 Werder Bremen:L;12 FC Bayern:-;15 Werder Bremen:-;17 1. FC Köln:-;18 Werder Bremen:-
Ivan Perišić|09 KSV Roeselare;11 Dortmund:5,5;13 VfL Wolfsburg:8;15 Inter Mailand:19;19 FC Bayern:L;22 Tottenham:-;24 PSV Eindhoven:-
Kevin-Prince Boateng|05 Hertha BSC;07 Tottenham:7,9;09 Dortmund:L;09 Portsmouth:5;10 AC Mailand:L;13 Schalke 04:10;16 UD Las Palmas:-;17 Frankfurt:-;18 Sassuolo:3;19 FC Barcelona:L
Gianluigi Donnarumma|15 AC Mailand;21 Paris SG:-;25 Manchester City:30
Alexander Isak|16 AIK Solna;17 Dortmund:8,6;19 Willem II:L;19 Real Sociedad:6,5;22 Newcastle:70;25 FC Liverpool:145
Achraf Hakimi|17 Real Madrid;18 Dortmund:L;20 Inter Mailand:43;21 Paris SG:68
Dani Olmo|14 Dinamo Zagreb;20 RB Leipzig:29;24 FC Barcelona:55
Xavi Simons|21 Paris SG;22 PSV Eindhoven:-;23 Paris SG:6;23 RB Leipzig:L;25 RB Leipzig:50;25 Tottenham:65
Christopher Nkunku|15 Paris SG;19 RB Leipzig:13;23 FC Chelsea:60;25 AC Mailand:37
Omar Marmoush|17 Wadi Degla;20 VfL Wolfsburg:-;21 FC St. Pauli:L;21 VfB Stuttgart:L;23 Frankfurt:-;25 Manchester City:75
Randal Kolo Muani|18 FC Nantes;22 Frankfurt:-;23 Paris SG:95;25 Juventus:L;25 Tottenham:L
Heung-min Son|10 HSV;13 Leverkusen:10;15 Tottenham:30;25 Los Angeles FC:22
Hakan Çalhanoğlu|12 Karlsruher SC;13 HSV:2,5;14 Leverkusen:14,5;17 AC Mailand:23;21 Inter Mailand:-
Emre Can|12 FC Bayern;13 Leverkusen:5;14 FC Liverpool:12;18 Juventus:-;20 Dortmund:25
Julian Brandt|14 Leverkusen;19 Dortmund:25;26 Ajax:-
Jonathan Tah|13 HSV;14 Fortuna Düsseldorf:L;15 Leverkusen:8;25 FC Bayern:-
Sami Khedira|06 VfB Stuttgart;10 Real Madrid:14;15 Juventus:-;21 Hertha BSC:-
Jérôme Boateng|07 Hertha BSC;07 HSV:1,1;10 Manchester City:12,5;11 FC Bayern:13,5;21 Lyon:-;24 Salernitana:-;24 LASK:-
Mario Gómez|03 VfB Stuttgart;09 FC Bayern:30;13 Florenz:15,5;15 Beşiktaş:L;16 VfL Wolfsburg:7;18 VfB Stuttgart:3
Klaas-Jan Huntelaar|02 PSV Eindhoven;04 SC Heerenveen:-;06 Ajax:9;09 Real Madrid:20;09 AC Mailand:15;10 Schalke 04:14;17 Ajax:-;21 Schalke 04:-
Raúl|94 Real Madrid;10 Schalke 04:-;12 Al-Sadd:-;14 New York Cosmos:-
Ruud van Nistelrooy|97 SC Heerenveen;98 PSV Eindhoven:6;01 Manchester United:28,5;06 Real Madrid:14;10 HSV:-;11 FC Málaga:-
David Beckham|93 Manchester United;95 Preston North End:L;95 Manchester United:R;03 Real Madrid:37,5;07 LA Galaxy:-;09 AC Mailand:L;13 Paris SG:-
Ronaldinho|98 Grêmio;01 Paris SG:5;03 FC Barcelona:32;08 AC Mailand:24;11 Flamengo:3;12 Atlético Mineiro:-
Thierry Henry|94 AS Monaco;99 Juventus:12,5;99 FC Arsenal:16;07 FC Barcelona:24;10 New York Red Bulls:-
Samuel Eto'o|97 Real Madrid;00 RCD Mallorca:7;04 FC Barcelona:27;09 Inter Mailand:20;11 Anschi Machatschkala:27;13 FC Chelsea:-;14 FC Everton:-
Alexis Sánchez|05 Cobreloa;06 Udinese:3;11 FC Barcelona:26;14 FC Arsenal:42;18 Manchester United:34;19 Inter Mailand:L;22 Marseille:-;23 Inter Mailand:-;24 Udinese:-;25 FC Sevilla:-;26 CF Montréal:-
João Cancelo|14 Benfica;15 FC Valencia:15;17 Inter Mailand:L;18 Juventus:40;19 Manchester City:65;23 FC Bayern:L;23 FC Barcelona:L;24 Al-Hilal:25;26 FC Barcelona
Wout Weghorst|12 FC Emmen;14 Heracles Almelo:-;16 AZ Alkmaar:1,5;18 VfL Wolfsburg:10,5;22 Burnley:14;22 Beşiktaş:L;23 Manchester United:L;23 Hoffenheim:L;24 Ajax:2
Luka Modrić|03 Dinamo Zagreb;08 Tottenham:21;12 Real Madrid:35;25 AC Mailand:-
Gareth Bale|06 Southampton;07 Tottenham:14,7;13 Real Madrid:101;20 Tottenham:L;22 Los Angeles FC:-
Luis Díaz|17 Junior Barranquilla;19 FC Porto:7;22 FC Liverpool:47;25 FC Bayern:70
Michael Olise|19 FC Reading;21 Crystal Palace:9;24 FC Bayern:53
Dayot Upamecano|16 RB Salzburg;17 RB Leipzig:18,5;21 FC Bayern:42,5
Victor Osimhen|17 VfL Wolfsburg;18 RSC Charleroi:L;19 OSC Lille:22;20 SSC Neapel:79;24 Galatasaray:L;25 Galatasaray:75
Marcus Thuram|15 FC Sochaux;17 EA Guingamp:0,5;19 Mönchengladbach:9;23 Inter Mailand:-
Khvicha Kvaratskhelia|17 Dinamo Tiflis;19 Rubin Kasan:0,5;22 Dinamo Batumi:-;22 SSC Neapel:12;25 Paris SG:70
Casemiro|10 FC São Paulo;13 Real Madrid:6;14 FC Porto:L;15 Real Madrid:R;22 Manchester United:71;26 Inter Miami:-`.split('\n').map((l,id)=>{const [n,r]=l.split('|');const p=byName[n];return{id,n,al:p?p.al:nameAlts(n),st:r.split(';').map(s=>{const m=s.match(/^(\d\d) ([^:]+)(?::(.+))?$/);return{y:m[1],c:m[2],f:m[3]||''}})}});

// Wo ist das?: Frage|Ort|Breite|Länge|Bild-Schlüssel
const WO=`Wo wurde Cristiano Ronaldo geboren?|Funchal, Madeira|32.65|-16.91|Cristiano Ronaldo
Wo gewann Deutschland 2014 mit 7:1 gegen Brasilien?|Belo Horizonte|-19.87|-43.97|st:Mineirão
In welcher Stadt steht der Signal Iduna Park?|Dortmund|51.493|7.452|st:Westfalenstadion
Wo schoss Mario Götze Deutschland 2014 zum Weltmeister?|Rio de Janeiro (Maracanã)|-22.912|-43.23|st:Maracanã
Wo wurde Lionel Messi geboren?|Rosario, Argentinien|-32.95|-60.66|Lionel Messi
Wo wurde Spanien 2026 Weltmeister?|East Rutherford bei New York|40.813|-74.074|st:MetLife Stadium
Wo steht das Anfield?|Liverpool|53.431|-2.961|st:Anfield
Wo steht das Camp Nou?|Barcelona|41.381|2.123|st:Camp Nou
Wo steht das San Siro?|Mailand|45.478|9.124|st:San Siro
Wo steht das Wembley-Stadion?|London|51.556|-0.28|st:Wembley-Stadion
Wo gelang 1954 das „Wunder von Bern“?|Bern, Schweiz|46.963|7.465|
Wo gewann Liverpool 2005 nach 0:3 noch die Champions League?|Istanbul (Atatürk-Stadion)|41.074|28.766|
Wo wurde Erling Haaland geboren?|Leeds, England|53.8|-1.55|Erling Haaland
Wo wurde Jamal Musiala geboren?|Stuttgart|48.78|9.18|Jamal Musiala
Wo wurde Miroslav Klose geboren?|Oppeln, Polen|50.67|17.93|Miroslav Klose
Wo wurde Lukas Podolski geboren?|Gleiwitz, Polen|50.29|18.67|Lukas Podolski
Wo wurde Zinédine Zidane geboren?|Marseille|43.3|5.37|Zinédine Zidane
Wo wurde Diego Maradona geboren?|Lanús bei Buenos Aires|-34.7|-58.4|
Wo wurde Luka Modrić geboren?|Zadar, Kroatien|44.12|15.23|Luka Modrić
Wo wurde Toni Kroos geboren?|Greifswald|54.09|13.38|Toni Kroos
Wo wurde Alphonso Davies geboren (Flüchtlingslager)?|Buduburam, Ghana|5.53|-0.49|Alphonso Davies
Wo steht das Stadion von Real Madrid?|Madrid|40.453|-3.688|st:Santiago-Bernabéu-Stadion
Wo fand das WM-Finale 2022 statt?|Lusail, Katar|25.421|51.49|st:Lusail Iconic Stadium
Wo fand das WM-Finale 2018 statt?|Moskau|55.716|37.554|st:Olympiastadion Luschniki
Wo fand das WM-Finale 2010 statt?|Johannesburg|-26.235|27.983|st:FNB-Stadion
Wo gewann Deutschland 1990 das WM-Finale?|Rom|41.934|12.455|
Wo gewann Deutschland 1974 das WM-Finale?|München (Olympiastadion)|48.173|11.547|
Wo spielt der FC Bayern?|München (Allianz Arena)|48.219|11.625|st:Allianz Arena
Wo spielt Schalke 04?|Gelsenkirchen|51.555|7.068|st:Veltins-Arena
Wo spielt der SC Freiburg?|Freiburg im Breisgau|48.022|7.83|
Wo spielt RB Leipzig?|Leipzig|51.346|12.348|st:Red Bull Arena (Leipzig)
Wo spielt Werder Bremen?|Bremen|53.066|8.838|st:Weserstadion
Wo spielt der FC St. Pauli?|Hamburg|53.555|9.968|
Wo spielt der 1. FC Kaiserslautern?|Kaiserslautern|49.435|7.777|st:Fritz-Walter-Stadion
Wo spielt die TSG Hoffenheim (Stadion)?|Sinsheim|49.238|8.888|
Wo spielt die SV Elversberg?|Spiesen-Elversberg, Saarland|49.32|7.12|
Wo spielt Borussia Mönchengladbach?|Mönchengladbach|51.175|6.385|
Wo spielt der SC Paderborn?|Paderborn|51.73|8.71|
Wo spielt Olympique Marseille?|Marseille|43.27|5.396|st:Stade Vélodrome
Wo spielt Manchester United?|Manchester|53.463|-2.291|st:Old Trafford
Wo spielt Newcastle United?|Newcastle upon Tyne|54.976|-1.622|
Wo spielt Juventus?|Turin|45.11|7.641|
Wo spielt die SSC Neapel?|Neapel|40.828|14.193|
Wo spielt der FC Sevilla?|Sevilla|37.384|-5.971|
Wo spielt Athletic Bilbao?|Bilbao|43.264|-2.949|
Wo spielt Olympique Lyon?|Lyon|45.765|4.982|
Wo spielt AS Monaco?|Monaco|43.728|7.416|
Wo spielt der FC Valencia?|Valencia|39.475|-0.358|
Wo spielt Inter Miami?|Fort Lauderdale bei Miami|26.193|-80.161|
Wo spielt Galatasaray?|Istanbul|41.103|28.991|
Wo spielt Celtic?|Glasgow|55.85|-4.205|
Wo spielt Benfica?|Lissabon|38.753|-9.185|
Wo spielt Ajax?|Amsterdam|52.314|4.942|
Wo gewann der BVB 1997 die Champions League?|München (Olympiastadion)|48.173|11.547|
Wo besiegte Bayern 2020 Barcelona mit 8:2?|Lissabon|38.753|-9.185|
Wo gewann Bayern 2013 das Finale gegen Dortmund?|London (Wembley)|51.556|-0.28|
Wo verlor Bayern das „Finale dahoam“?|München|48.219|11.625|
Wo verlor Bayern 1999 in der Nachspielzeit gegen Manchester United?|Barcelona|41.381|2.123|
Wo wurde Mohamed Salah geboren?|Nagrig, Ägypten|30.83|30.93|Mohamed Salah
Wo wurde Robert Lewandowski geboren?|Warschau|52.23|21.01|Robert Lewandowski
Wo wurde Neymar geboren?|Mogi das Cruzes bei São Paulo|-23.52|-46.19|Neymar
Wo wurde Kylian Mbappé geboren?|Paris|48.86|2.35|Kylian Mbappé
Wo wurde Franz Beckenbauer geboren?|München|48.12|11.58|Franz Beckenbauer
Wo wurde Harry Kane geboren?|London (Walthamstow)|51.58|-0.02|Harry Kane
Wo wurde Franck Ribéry geboren?|Boulogne-sur-Mer|50.73|1.61|Franck Ribéry
Wo wurde Zlatan Ibrahimović geboren?|Malmö|55.6|13|Zlatan Ibrahimović
Wo wurde Heung-min Son geboren?|Chuncheon, Südkorea|37.88|127.73|Heung-min Son
Wo wurde Khvicha Kvaratskhelia geboren?|Tiflis, Georgien|41.72|44.79|Khvicha Kvaratskhelia
Wo wurde Granit Xhaka geboren?|Basel|47.56|7.59|Granit Xhaka
Wo spielte Deutschland das „Schande von Gijón“-Spiel 1982?|Gijón, Spanien|43.536|-5.637|
Wo hatte Deutschland 2014 sein WM-Quartier, das Campo Bahia?|Santo André, Bahia|-16.24|-39.02|
Wo fand das Auftaktspiel der WM 2026 statt?|Mexiko-Stadt (Aztekenstadion)|19.303|-99.15|st:Aztekenstadion
Wo steht die Alte Försterei?|Berlin-Köpenick|52.457|13.568|
Wo steht das Volksparkstadion?|Hamburg|53.587|9.899|st:Volksparkstadion`.split('\n').map((l,id)=>{const [f,o,la,lo,b]=l.split('|');return{id,f,o,la:+la,lo:+lo,b}});
