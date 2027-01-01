// ===== Alle Ligen für den Draft-Bereich =====
// 19.789 Spieler aus EA SPORTS FC 27 (Stand September 2026), Quelle: github.com/LakshmiKanth11/EA_FC_ANALYSIS.
// Die Minispiele benutzen diese Liste nicht, dort bleiben es die Top-5-Ligen.
// Liga: Kürzel|Name|Land. Kürzel mit w davor: Frauen
const FC_LIGA=`es|La Liga|es
en|Premier League|gb-eng
de|Bundesliga|de
fr|Ligue 1|fr
it|Serie A|it
de2|2. Bundesliga|de
de3|3. Liga|de
en2|Championship|gb-eng
en3|League One|gb-eng
en4|League Two|gb-eng
it2|Serie B|it
es2|La Liga 2|es
fr2|Ligue 2|fr
pt|Liga Portugal|pt
nl|Eredivisie|nl
be|Pro League (Belgien)|be
tr|Süper Lig|tr
sa|Saudi Pro League|sa
us|MLS|us
ar|Liga Profesional (Argentinien)|ar
lib|Copa Libertadores|
sud|Copa Sudamericana|
mx|Liga MX|mx
at|Bundesliga (Österreich)|at
ch|Super League (Schweiz)|ch
sc|Premiership (Schottland)|gb-sct
pl|Ekstraklasa|pl
ro|Superliga (Rumänien)|ro
dk|Superliga (Dänemark)|dk
no|Eliteserien|no
se|Allsvenskan|se
ie|Premier Division (Irland)|ie
kr|K League 1|kr
cn|Super League (China)|cn
in|Super League (Indien)|in
au|A-League|au
gr|Griechenland|gr
cz|Tschechien|cz
ua|Ukraine|ua
hr|Kroatien|hr
cy|Zypern|cy
th|Thailand|th
hu|Ungarn|hu
co|Kolumbien|co
ae|Emirate|ae
fi|Finnland|fi
br|Brasilien|br
az|Aserbaidschan|az
bg|Bulgarien|bg
wde|Frauen-Bundesliga|de
wen|Women’s Super League|gb-eng
wes|Liga F (Frauen)|es
wus|NWSL (Frauen)|us
wfr|Première Ligue (Frauen)|fr
wit|Italien (Frauen)|it
wnl|Niederlande (Frauen)|nl
wse|Schweden (Frauen)|se
wcz|Tschechien (Frauen)|cz
wpt|Portugal (Frauen)|pt
wch|Schweiz (Frauen)|ch
wno|Norwegen (Frauen)|no
wsc|Schottland (Frauen)|gb-sct
wis|Island (Frauen)|is`.split('\n').map(l=>l.split('|'));
const FC_NAT={'mw':'Malawi','ht':'Haiti','zm':'Sambia','uz':'Usbekistan','nz':'Neuseeland','cd':'DR Kongo','sa':'Saudi-Arabien','mz':'Mosambik','ro':'Rumänien','gm':'Gambia','al':'Albanien','id':'Indonesien','gb-nir':'Nordirland','il':'Israel','do':'Dominikanische Republik','lu':'Luxemburg','ao':'Angola','tt':'Trinidad und Tobago','km':'Komoren','gw':'Guinea-Bissau','lr':'Liberia','jo':'Jordanien','ph':'Philippinen','gt':'Guatemala','cf':'Zentralafrika','mr':'Mauretanien','zw':'Simbabwe','cv':'Kap Verde','ae':'Emirate','sr':'Suriname','za':'Südafrika','gq':'Äquatorialguinea','hn':'Honduras','nc':'Neukaledonien','bi':'Burundi','pa':'Panama','cw':'Curaçao','ly':'Libyen','az':'Aserbaidschan','pk':'Pakistan','sl':'Sierra Leone','ee':'Estland','lt':'Litauen','cy':'Zypern','mt':'Malta','bj':'Benin','lv':'Lettland','cg':'Kongo','ne':'Niger','cn':'China','bo':'Bolivien','tz':'Tansania','mg':'Madagaskar','er':'Eritrea','sy':'Syrien','sv':'El Salvador','td':'Tschad','ke':'Kenia','kn':'St. Kitts und Nevis','tw':'Taiwan','th':'Thailand','iq':'Irak','hk':'Hongkong','in':'Indien','bd':'Bangladesch','lc':'St. Lucia','ps':'Palästina','ad':'Andorra','kz':'Kasachstan','md':'Moldau','ug':'Uganda','gy':'Guyana','lb':'Libanon','fo':'Färöer','vu':'Vanuatu','gd':'Grenada','cu':'Kuba','bm':'Bermuda','li':'Liechtenstein','ag':'Antigua und Barbuda','qa':'Katar','na':'Namibia','lk':'Sri Lanka','bb':'Barbados','rw':'Ruanda','mu':'Mauritius','so':'Somalia','ms':'Montserrat','st':'São Tomé und Príncipe','kp':'Nordkorea','af':'Afghanistan','pr':'Puerto Rico','om':'Oman','gi':'Gibraltar','ye':'Jemen'};
// Üblicher Wert je Position: bei Stärke 70, Zuwachs je Punkt, Streuung. Feld: Tempo, Schuss, Pass, Dribbling, Abwehr, Körper. Tor: Abtauchen, Fangen, Abschlag, Reflexe, Tempo, Stellung
const FC_NORM={"TW":[[70,0.95,2.1],[68.2,0.93,2.1],[67.1,0.88,3.5],[71.1,0.99,2.1],[70,0.95,2.1],[69.2,1.04,2]],"ZIV":[[61.6,0.35,10.4],[39.1,0.75,8.2],[54.1,1.06,5.9],[57.1,1,6],[69.9,1.04,1.4],[73.7,0.73,4.9]],"LV":[[74.5,0.56,7.2],[51.2,1.18,8.6],[63.7,1.26,4.1],[67.3,1,3.5],[65.9,1,2.4],[67.3,0.73,6.2]],"RV":[[74.8,0.61,7.6],[50.4,1.07,9],[62.8,1.19,4.1],[66.9,1,3.8],[66.1,1.01,2.5],[68,0.75,6.4]],"ZDM":[[62.7,0.21,9],[55.8,1.1,7.1],[64.9,1.03,3.4],[67,0.93,3.5],[67.2,0.99,2],[70.6,0.8,5.8]],"ZM":[[66.7,0.27,8.4],[62.8,1.07,4.5],[68.1,1.01,2.5],[70.6,0.92,2.4],[62.7,0.94,4.7],[67.1,0.75,7.1]],"ZOM":[[70.7,0.37,7.3],[65.6,1.18,3.7],[67.9,1.01,2.7],[71.8,0.96,2.1],[46.9,0.64,9.9],[60.1,0.73,8.1]],"LM":[[78.6,0.5,6.9],[64.4,1.09,4.3],[64.8,1.06,2.8],[71.4,0.98,2.1],[42.2,0.68,12],[60.6,0.74,7.7]],"RM":[[78.3,0.46,7.2],[64.3,1.05,4.1],[65.1,1.09,2.8],[71.3,0.97,2.1],[43.4,0.7,11.6],[60.6,0.7,8.3]],"LF":[[79.2,0.63,6.3],[66.1,1,3.6],[64.5,1.08,3],[72,0.96,2],[36.5,0.63,8.5],[59.4,0.78,7.7]],"RF":[[77.9,0.6,6.5],[65.8,0.97,3.4],[65.1,1.12,3.1],[72,0.95,2],[38.1,0.68,9],[59.2,0.8,7.3]],"ST":[[72,0.5,9.5],[69.7,1.03,1.8],[58.5,1.08,5],[68.3,0.94,3.2],[33.3,0.67,7.5],[68.9,0.82,7.3]]};
// >Verein|Name|Liga, darunter Nummer|Name|Land|Positionen|Stärke|sechs Werte. Stern: auch in den Minispielen dabei, Ausrufezeichen: heißt nur so wie ein anderer bekannter Spieler
const FC_RAW=`>x0|London City|wen
4vb7|Alexia Putellas|es|FGL|91|809091927275
52gv|Mapi León|es|B|88|776880778986
4vfl|Kadidiatou Diani|fr|IK|87|918481885673
4z62|Delphine Cascarino|fr|IK|85|917578884967
530t|Grace Geyoro|fr|FEG|84|897280828278
5ofn|Nicole Anyomi|de|LJGH|84|908274845583
4v7h|Elena Linari|it|B|82|675064688381
5az4|Mary Earps|gb-eng|A|82|787984827882
4v5h|Saki Kumagai|jp|EBF|81|436272778278
50d3|Daniëlle van de Donk|nl|FGEL|81|727781856671
4v57|Kosovare Asllani|se|GFE|80|737981794654
51u3|Nikita Parris|gb-eng|HLJ|80|868076814767
4v8l|Alanna Kennedy|au|BE|78|374670647972
5ril|Jana|es|DBIK|78|705371677974
5u1h|Elene Lete|es|A|76|797470767975
5wxl|Isa Kardinaal|nl|B|76|634850597968
5x6x|Freya Godfrey|gb-eng|IK|76|646876743470
5xk3|Malou Marcetto|dk|FLEG|76|697474767069
1les|Rosa Kafaji|se|HJ|75|687473752055
5ynm|Lucía Corrales|es|C|74|774769757165
5oqg|Poppy Pattinson|gb-eng|CH|72|684966627163
5u4s|Rofiat Imuran|ng|CH|72|755865726866
5us3|Janni Thomsen|dk|DI|72|835667676964
5pmw|Isobel Goodwin|gb-eng|L|71|667360693867
5rip|María Pérez|es|FE|71|736068706464
5u0p|Daniela Arques|es|FEIB|70|656869696648
1p2a|Corinne Henson|us|B|65|495553596860
5suh|Sophie Hillyerd|gb-eng|A|63|626361636259
5z6m|Sophia Poor|gb-eng|A|62|605758646063
>RMA||es
4ytf|*Kylian Mbappé|fr|LJ|91|969180922976
448n|*Thibaut Courtois|be|A|90|878978908790
5eqb|*Jude Bellingham|gb-eng|GFHL|90|798683887985
5496|*Vinícius Júnior|br|JLH|89|938580913171
54gd|*Federico Valverde|uy|FDIE|87|908483818185
54lb|*Marc Cucurella|es|C|86|756479788478
1o70|*Yan Diomande|ci|KJIH|84|937775874770
4oq3|*Bernardo Silva|pt|FEKI|84|507784877165
4ygh|*Trent Alexander-Arnold|gb-eng|DI|84|757289807772
53e6|*Ibrahima Konaté|fr|B|84|773465688485
55aa|*Éder Militão|br|B|84|795471728582
56g5|*Aurélien Tchouaméni|fr|EFB|84|747079778382
584k|*Rodrygo|br|JKLH|84|877779873363
4ej0|*Antonio Rüdiger|de|B|83|755471698385
4zuw|*Denzel Dumfries|nl|DI|83|827074797887
5nxx|*Arda Güler|tr|IFGK|83|777985845557
4yk2|Brahim Díaz|ma|IHLK|81|807378843363
5bjn|Eduardo Camavinga|fr|FEC|81|796780827880
5rh5|*Álvaro Carreras|es|CBH|81|866677807581
5yrx|*Dean Huijsen|es|B|81|725572728277
4wei|Ferland Mendy|fr|C|80|806274757881
588g|Andriy Lunin|ua|A|80|807879818079
5u9l|Endrick|br|LKGI|79|878166803073
1mc5|Asencio|es|BD|78|844361727779
1irb|Carlos Espí|es|L|77|777760693880
1qcn|Thiago Pitarch|es|FEG|70|665766675867
1t1e|Manuel Ángel|es|FEG|65|685364675049
1vyh|Alexis Ciria|es|JH|65|736358681847
1mkt|Daniel Yáñez|es|KI|64|726257653357
1rus|Cestero|es|FE|64|635259605663
1mb8|Fortea|es|DI|63|643360655665
5u9j|Sergio Mestre|es|A|60|615958646161
>RMA||wes
5url|Linda Caicedo|co|JHGF|85|937578893768
5k4s|Athenea|es|KIHJ|84|907877852575
4ven|Sara Däbritz|de|FEG|83|798184837474
55ql|Lineth Beerensteyn|nl|LKJI|83|908273865076
5oi3|Elisa Senß|de|FEG|83|827178847771
5tu0|María Méndez|es|B|83|795369668378
5b71|Merle Frohms|de|A|82|788376827885
5m1f|Andreia Jacinto|pt|FEIG|82|806779806574
5o9h|Eva Navarro|es|DIK|82|897776837975
5p4p|Maëlle Lakrar|fr|B|82|744667728377
4vf4|Sandie Toletti|fr|FEGB|81|777683807176
5noc|Filippa Angeldahl|se|FEG|81|757079787273
5ofm|Signe Bruun|dk|LG|80|568366754574
5osh|Janou Levels|nl|CHJ|78|846374747257
1pwm|Bella Andersson|se|B|76|662450577578
1tso|Felicia Schröder|se|LG|75|727453742263
5ohs|Sara Holmgaard|dk|CHBJ|75|675273697380
5ygw|Lotte Keukelaar|nl|JKHI|74|816868763563
1ncx|Irune Dorado|es|FG|68|684563705572
1mtu|Silvi|es|BD|64|452747556760
1lvo|Noe|es|DIK|61|644261535761
1qx9|Adriana Folgado|es|GF|61|485563554545
5zcz|Pau Comendador|es|JHL|61|785654613665
1ny2|Laia López|es|A|60|586056595859
>MCI||en
54h9|*Erling Haaland|no|L|91|879271804789
4xy5|*Gianluigi Donnarumma|it|A|89|908372909088
551m|*Rúben Dias|pt|B|87|584469698783
5e42|Rayan Cherki|fr|KIGF|86|747985914167
562v|*Marc Guéhi|gb-eng|B|85|694670728582
5650|Antoine Semenyo|gh|KJIH|85|828579844680
5e2l|*Josko Gvardiol|hr|BC|85|787076778582
53ek|*Phil Foden|gb-eng|GFKI|84|778282885753
5a50|*Jérémy Doku|be|JHKI|84|917578884072
5g6b|*Elliot Anderson|gb-eng|EF|84|687183828178
5fb8|Matheus Nunes|pt|DF|83|877080797875
5y2b|*Nico O'Reilly|gb-eng|CFE|83|837078798181
4fcl|Jack Grealish|gb-eng|HJ|82|697682865367
5i1v|Omar Marmoush|eg|JLHG|82|878376833469
5xrb|Abdukodir Khusanov|uz|B|82|883964688380
4g1e|*Mateo Kovačić|hr|FEG|81|577480817368
5781|Rayan Aït-Nouri|dz|CH|81|845276847769
5gt9|Nico González|es|EF|81|657079777877
4m50|Gerónimo Rulli|ar|A|80|817780858175
5snd|Savinho|br|KJIH|80|877276843452
5tjq|Rico Lewis|gb-eng|DCFE|77|755574797458
1n4g|Vitor Reis|br|B|76|733360687675
1lzg|Juma Bah|sl|B|73|652553547375
5xdc|Claudio Echeverri|ar|GL|73|866770793849
5f98|Issa Kaboré|bf|DI|72|864464726674
1qwy|Stephen Mfuni|gb-eng|BC|69|743757666869
4dli|Marcus Bettinelli|gb-eng|A|69|696969696970
1o9m|Jeremy Monga|gb-eng|JHKI|67|776063703452
5o89|Joshua Wilson-Esbrand|gb-eng|CHJ|66|814160686158
1s79|Jaden Heskey|gb-eng|FGE|65|706061665969
>MCI||wen
59zf|Khadija Shaw|jm|L|90|799071814288
59om|Yui Hasegawa|jp|EFG|88|777186888168
50cy|Vivianne Miedema|nl|GL|87|838680863482
5ib4|Lauren Hemp|gb-eng|HJ|87|927783876369
4vcm|Alex Greenwood|gb-eng|CBF|85|726579738582
5odn|Kerstin Casparij|nl|DI|85|805873768371
59nu|Beth Mead|gb-eng|IK|84|838482846773
59og|Ayaka Yamashita|jp|A|84|848580838481
5q6p|Sam Coffey|us|FE|83|737283817778
5zos|Jade Rose|ca|B|83|753154658578
5mxr|Niamh Charles|gb-eng|CH|82|866678758071
5ww2|Aoba Fujino|jp|IK|82|797580822356
5a4u|Rebecca Knaak|de|B|81|625768688377
5bz3|Mary Fowler|au|ILHK|80|807777816064
5opx|Laura Blindkilde Brown|gb-eng|EF|80|736672798054
5b73|Sydney Lohmann|de|IEKF|79|727679797080
5oqd|Grace Clinton|gb-eng|GHFJ|79|737776776776
59oi|Risa Shimizu|jp|DI|78|795371717754
1lqe|Gracie Prior|gb-eng|B|75|564051617765
5oh0|Laura Wienroither|at|D|72|695564707251
5plf|Eartha Cumings|gb-sct|A|72|726970727273
5x8e|Iman Beney|ch|IFKG|71|706666714557
1od4|Sacha Lewis|gb-eng|D|60|602849535760
5wy7|Tara O'Hanlon|ie|C|59|575454555746
1mov|Mayzee Davies|gb-wls|B|57|582440505857
>FCB||de
4bym|*Harry Kane|gb-eng|L|90|629483824983
5b83|*Michael Olise|fr|IKG|90|838289914769
4k26|*Joshua Kimmich|de|EFD|88|717390848179
560s|*Luis Díaz|co|HJL|88|828283874474
4klv|*Jonathan Tah|de|B|87|623860638786
4x4m|*Dayot Upamecano|fr|B|87|804565758683
5i52|*Jamal Musiala|de|GHJ|87|798179906265
4twf|*Konrad Laimer|at|DCEI|85|866978778177
4f1d|*Serge Gnabry|de|GHLJ|83|778379844365
52xq|*Kim Min-jae|kr|B|83|733258638482
5k7s|Ismael Saibari|ma|GFLE|83|837877835582
5wf6|*Aleksandar Pavlović|de|EF|83|666882827979
4wzz|João Palhinha|pt|EF|82|506874728384
50v0|*Alphonso Davies|ca|CH|82|936678847476
3l8n|*Manuel Neuer|de|A|81|808087788082
5s3p|*Nathaniel Brown|de|CH|81|906076837359
5dmz|Josip Stanišić|hr|DBCI|80|764669718175
5nit|*Tom Bischof|de|FEC|79|577280806768
5nm7|*Jonas Urbig|de|A|79|797685797977
50pp|Hiroki Itō|jp|BC|78|745771728072
1o8f|*Lennart Karl|de|IGKF|77|737373843443
5tt8|Bryan Zaragoza|es|HJGF|77|827272823044
5bka|Sacha Boey|fr|DI|75|705566747576
5pfg|Arijon Ibrahimović|de|HIJK|75|856871773058
3zyh|*Sven Ulreich|de|A|73|746962747473
1rwe|Felipe Chávez|pe|FGE|64|625163675553
1trd|Bara Sapoko Ndiaye|sn|FE|64|815561706257
1p79|Santos Daiber|pt|EF|59|574958595847
1t42|Maycon Cardozo|br|IHK|59|665255673537
>FCB||wde
5bzq|Klara Bühl|de|HJ|88|848585863774
5k2f|Pernille Harder|dk|GLIK|87|828180882879
54oh|Linda Dallmann|de|IGKF|84|777680874658
5azd|Vanessa Gilles|ca|B|84|573854558680
5b70|Giulia Gwinn|de|DI|84|846879848270
5bwt|Lena Oberdorf|de|EF|84|606277748584
5ody|Glódís Perla Viggósdóttir|is|B|84|735470618683
4v5i|Magdalena Eriksson|se|B|83|544672668482
5pyt|Arianna Caruso|it|FEG|83|748082877172
5y30|Edna Imade|es|L|83|768365774580
5tro|Ena Mahmutovic|de|A|82|798078847981
5oef|Sarah Zadrazil|at|EF|81|646973807582
5of9|Barbara Dunst|at|FHGJ|81|647179817472
5sql|Franziska Kett|de|CDF|81|786876777971
5ogy|Katharina Naschenweng|at|CDHI|80|775677768072
1i4h|Momoko Tanikawa|jp|GIFK|79|727676795666
5oe2|Jovana Damnjanović|rs|GLF|79|807872774378
5xd3|Bernadette Amani|ci|EF|78|715370727879
5us0|Stine Ballisager|dk|B|77|474764608172
5xrj|Alara|de|IGFK|75|717374746470
5wxs|Regina van Eijk|nl|A|74|737269767373
5oek|Anna Klink|de|A|73|717069757174
1v29|Sarah Mattner|de|HJ|72|766667733152
1unw|Sophie Proost|nl|HIGJ|71|716771725060
1ifm|Kassandra Potsi|de|HGLJ|68|666561734748
1t6g|Laila Portella|de|FG|61|665559606057
>PSG||fr
4ykz|*Ousmane Dembélé|fr|LKGI|90|908983935570
5gyd|*Vitinha|pt|FE|90|728188917570
5b2r|*Khvicha Kvaratskhelia|ge|JKHI|89|868584905981
5ek1|*Nuno Mendes|pt|CH|89|947780868480
5hok|*Willian Pacho|ec|B|89|803463659086
51ho|*Achraf Hakimi|ma|DI|88|927981828281
5uiq|*João Neves|pt|FE|88|727584878682
4ge1|*Marquinhos|br|B|87|745675738978
4ulb|Fabián Ruiz|es|FEG|86|607783827773
5tfh|*Désiré Doué|fr|KJFI|86|838179905580
5o7g|*Bradley Barcola|fr|JKHI|85|927678843967
56b9|*Ferran Torres|es|LJH|84|888478824074
55cx|Matvey Safonov|ru|A|83|827680868283
5sup|*Warren Zaïre-Emery|fr|FDEI|83|797178817985
4qdq|*Lucas Hernández|fr|BCH|81|715272718275
5oda|Maghnes Akliouche|fr|GIFK|81|747280844862
4aoa|Lucas Digne|fr|CH|80|666879767873
5e94|Lucas Chevalier|fr|A|80|837573848378
5jod|Illia Zabarnyi|ua|B|80|773765648180
1i0k|Senny Mayulu|fr|FLEG|79|757575796462
5ztp|Lucas Beraldo|br|EBF|79|644571688075
5jd6|Mika Godts|be|JH|78|837271844265
1lg1|Ibrahim Mbaye|sn|KJIH|76|907064802852
4y27|*Renato Sanches|pt|FE|75|706975787072
1q8y|Dro Fernández|es|FGE|73|705771775555
1olx|Quentin Ndjantou|fr|JGHF|70|766463734356
1v0p|Alessandro Longoni|it|A|65|676265686763
1ilq|Yoram Zague|fr|DI|64|814957665855
1u38|Dimitri Lucea|fr|BC|64|642342546464
>PSG||wfr
50am|Sakina Karchaoui|fr|FHCE|87|897687887972
4vf6|Griedge Mbock|fr|B|83|645567668484
5mih|Olga Carmona|es|CH|83|877478808075
5qff|Romée Leuchter|nl|LJH|83|828470802972
50fw|Jackie Groenen|nl|FEB|81|806681827275
5aau|Rasheedat Ajibade|ng|IHJK|81|877973853776
5odw|Paulina Dudek|pl|B|81|594662688575
1nga|Merveille Kanjinga|cd|LIGK|80|867863732975
5fkt|Élisa de Almeida|fr|BDF|80|743464618182
5p64|Naomie Feller|fr|JLIH|80|878071823775
5wwc|Jennifer Echegini|ng|FLEG|80|767172796773
5oeh|Jade Le Guilly|fr|DI|78|715572727873
5yei|Thiniba Samoura|fr|BDF|78|613259697974
1qzd|Isabela|br|DIK|77|765666697675
5og7|Katarzyna Kiedrzynek|pl|A|77|777673797777
5yoh|Tara Elimbi Gilbert|fr|CHFJ|77|805068727355
5w07|Yaya|br|FE|76|766675796170
1imr|Anaïs Ebayilin|fr|FE|75|476572756663
1pp2|Florianne Jourde|ca|FE|67|656465694653
5xk6|Océane Toussaint|ht|A|66|676368696762
1m07|Ornella Graziani|fr|HJ|65|645763674056
1poz|Noémie Fatier|fr|CH|63|543057596161
1qu5|Léa Morissaint|fr|L|62|705748632057
1r34|Tanté Diakité|fr|EF|62|583855555759
1wkv|Maren Groothoff|nl|A|58|655754616555
>BAR||es
4ywq|*Rodri|es|EF|90|627886818581
5eby|*Pedri|es|FEG|90|767589917775
5y8b|*Lamine Yamal|es|KI|90|868487933861
503v|*Raphinha|br|JKGH|88|918685875476
4wgu|*Frenkie de Jong|nl|FEG|86|777085847777
5k98|*Joan García|es|A|86|858580888584
5yji|*Pau Cubarsí|es|B|86|784469778581
56by|*Jules Koundé|fr|DBI|85|825374788383
592l|Eric García|es|BDEF|85|795877768682
5xvf|*Fermín López|es|GFH|85|818480846372
58h0|*Dani Olmo|es|GFHJ|84|747982855159
4ifm|*João Cancelo|pt|CDIH|83|847284857772
5nw0|Gavi|es|FEHG|83|766678856870
57h0|Anthony Gordon|gb-eng|JLH|82|917877825071
5ebw|*Karim Adeyemi|de|IJGK|82|958072823669
5ndm|*Alejandro Balde|es|CH|82|905275797769
3zmx|*Wojciech Szczęsny|pl|A|81|787974817882
1lge|Gerard Martín|es|BCH|79|745375708079
4kv1|Andreas Christensen|dk|BFE|79|723267698171
1lgf|Marc Bernal|es|EF|78|716273777379
5uc8|Marc Casadó|es|EF|78|596472777663
5oxs|Roony Bardghji|se|KI|74|767170782758
5z7v|Héctor Fort|es|DCIF|72|846066706766
1r5z|Xavi Espart|es|DEF|67|774664666456
1vxn|Jesse Eugen Bisiwu|be|JKLH|67|866259723259
1mg2|Álvaro Cortés|es|B|66|643554546765
1lzo|Toni Fernández|es|KI|65|746058672349
1ufu|Hamza Abdelkarim|eg|L|65|756252632369
1lx8|Guille Fernández|es|FG|64|676158655563
>BAR||wes
56gz|Aitana Bonmatí|es|FG|90|808586887572
4v8e|Caroline Graham Hansen|no|KI|89|888788904776
56ly|Ewa Pajor|pl|LJGH|89|939165892272
5mkj|Claudia Pina|es|JLH|89|918984884573
533d|Patri Guijarro|es|EF|88|788283888488
4vau|Irene Paredes|es|B|87|745267708884
5q76|Kerolin Nicoli|br|ILKG|85|857881844377
5rim|Cata Coll|es|A|85|828176878282
5qfe|Esmee Brugts|nl|CJLF|84|877379818074
5tg6|Vicky López|es|KGFI|84|858081864760
5m1r|Kika Nazareth|pt|FLG|83|858282846080
5fjv|Laia Aleixandri|es|BFE|81|614572598271
1ogl|Clara Serrajordi|es|FGL|79|756875755677
4vav|Marta Torrejón|es|BDF|76|515373687775
5y9v|Sydney Schertenleib|ch|FJGE|76|776473806067
1qq1|Aïcha Cámara|es|DBI|73|805164637171
5rin|Gemma Font|es|A|71|716968707170
5rir|Martina Fernández|es|B|71|574660607366
1je0|Julia Torres|es|CB|67|684857606250
1ph7|Renee van Asten|nl|BD|67|664353596963
5zyq|Carla Julià|es|HCJ|66|665462655160
1jdy|Rosalía Domínguez|es|GF|63|615558603956
1sns|Maria Llorella|es|D|63|455260616653
1lx3|Emilia Szymczak|pl|FEB|62|614756665553
>x1|Inter Miami CF|us
3dxj|*Lionel Messi|ar|GLKI|89|768789903363
4afl|*Casemiro|br|EF|83|357480698378
4k20|Rodrigo De Paul|ar|FEIG|83|757783837583
3s90|Luis Suárez|uy|LG|78|518174764175
5328|Germán Berterame|mx|LKJ|77|767769763473
5arg|Dayne St. Clair|ca|A|73|736861757373
599b|Reguilón|es|C|72|755870737063
1isb|Yannick Bright|it|EF|71|703661627070
5apg|Facundo Mura|ar|DICK|71|836366706571
5kns|Telasco Segovia|ve|FHGJ|71|716767725967
5pq8|Tadeo Allende|ar|IHLK|71|837663703672
5vq4|Micael|br|B|69|732753576778
5gfm|David Ayala|ar|EF|68|705360686463
5k2q|Maximiliano Falcón|uy|B|68|734237426685
5mf7|Gonzalo Luján|ar|BD|68|623456596776
5qow|Noah Allen|gr|CBE|68|784059646666
5l6k|Ian Fray|jm|DBI|66|744154636469
1l0g|Mateo Silvetti|ar|IHGK|65|816259663853
5aoh|Luis Barraza|us|A|64|646269636464
5s4k|Rocco Ríos Novo|ar|A|63|625960646262
5wdx|David Ruíz|hn|FED|62|684958656057
1qxe|Dániel Pintér|us|JIH|59|675352612637
1vui|Fricio Caicedo|ec|B|58|602236355765
5yo9|Santiago Morales|us|GIF|58|644655603549
5x3d|Israel Boatwright|do|D|55|702234615250
5yvz|Tyler Hall|us|BE|55|532851565748
>MUN||en
4jqe|*Bruno Fernandes|pt|GF|89|678592856875
4myx|Youri Tielemans|be|FEG|85|537985807670
55df|Matheus Cunha|br|HGLJ|84|778679844473
57ie|*Bryan Mbeumo|cm|IKL|84|898378864975
4cu7|Harry Maguire|gb-eng|B|82|355769658383
4yrh|*Marcus Rashford|gb-eng|JHL|82|928378813368
51ij|*Matthijs de Ligt|nl|B|82|605966678281
54n9|Lisandro Martínez|ar|B|82|665976758275
5glv|Senne Lammens|be|A|82|808377838082
5l2o|*Benjamin Šeško|si|L|82|858267784677
5ro0|*Kobbie Mainoo|gb-eng|EF|81|667077837875
52ep|*Noussair Mazraoui|ma|DB|80|746476787871
5unu|Andrey Santos|br|FE|80|697076798078
4exw|Luke Shaw|gb-eng|CE|79|665878757980
5g20|Amad|ci|IDK|79|837574835453
4zu0|Mason Mount|gb-eng|GHFJ|78|667680796261
50zy|Diogo Dalot|pt|DCIH|78|786373747478
5rmn|Leny Yoro|fr|B|78|694160657973
5y2g|Patrick Dorgu|dk|HC|78|867372777273
5dn5|Joshua Zirkzee|nl|L|77|677673804275
5fga|Manuel Ugarte|uy|EF|77|596471737675
456b|Karl Darlow|gb-wls|A|76|767470777675
1lxr|Ayden Heaven|gb-eng|B|75|693159677674
5r4n|Toby Collyer|gb-eng|EF|70|675069686769
5v3z|Harry Amass|gb-eng|CHFJ|69|774262706559
3hz4|Tom Heaton|gb-eng|A|67|686665676868
5r4r|Daniel Gore|gb-eng|FE|66|725264706165
1noq|Chido Obi|dk|L|65|696456622859
1ryr|Tyler Fletcher|gb-sct|FE|65|665467656364
5ylo|Shea Lacey|gb-eng|IK|65|825960703541
1l7i|Diego León|py|CH|64|774958645959
1jj9|Ethan Wheatley|gb-eng|L|63|756250623165
1m7j|Jack Fletcher|gb-eng|FEG|63|675763655660
5r3z|Dermot Mee|gb-nir|A|59|605857596058
>MUN||wen
58i6|Lea Schüller|de|LG|85|888271823373
5op9|Maya Le Tissier|gb-eng|B|85|846074738679
5oqk|Jess Park|gb-eng|IK|85|837680876465
4v5x|Fridolina Rolfö|se|HCJ|84|818181828181
5mxv|Ella Toone|gb-eng|GFE|84|818181845264
5q6k|Phallon Tullis-Joyce|us|A|83|818079838185
50d8|Dominique Janssen|nl|B|82|765474738382
5pfy|Elisabeth Terland|no|L|82|798273803671
5tym|Andrea Medina|es|CBH|82|805374758176
5utn|Hinata Miyazawa|jp|EHFJ|80|635978767474
5oe8|Celin Bizet|no|IKD|79|837376793767
5ayd|Julia Zigiotti|se|EF|78|676375767367
5dhb|Jayde Riviere|ca|DI|78|745170717868
5tyq|Hanna Lundkvist|se|DI|77|755872717677
5wx2|Anna Sandberg|se|CH|75|765972687165
5oe1|Janina Leitzig|de|A|73|727175737274
1o9g|Ellen Wangerheim|se|LIK|71|737056692256
5wy4|Simi Awujo|ca|FE|69|756659726968
5yh9|Emma Watson|gb-sct|FE|62|705958616259
1o0p|Scarlett Hill|gb-wls|D|61|654756545745
1o0o|Mared Griffiths|gb-wls|FE|60|645453605355
5val|Jess Simpson|gb-eng|C|60|613051526155
1m62|Lucy Newell|gb-eng|B|59|573243566155
1qyw|Jessica Anderson|gb-eng|FE|59|635160625948
>ARS||en
4zgk|*Gabriel Magalhães|br|B|89|644464669184
4qg5|*David Raya|es|A|88|878688888786
50ui|*Declan Rice|gb-eng|EF|88|727586818584
581v|*William Saliba|fr|B|88|774168739082
5abx|*Bukayo Saka|gb-eng|KI|87|798285876073
4rt5|*Martin Ødegaard|no|FG|86|657888876663
56gj|*Viktor Gyökeres|se|L|86|818772784487
5b8r|*Bruno Guimarães|br|FE|86|597585848080
4voe|*Ezri Konsa|gb-eng|B|84|715572758680
51xu|*Eberechi Eze|gb-eng|GJFH|84|748082875768
5bh0|*Martín Zubimendi|es|EF|84|657182808075
5eal|*Jurriën Timber|nl|DCBI|84|764876788378
5hol|Piero Hincapié|ec|CB|84|834871728481
4trd|Mikel Merino|es|FLG|83|517980798179
5i9g|Christos Tzolis|gr|JH|82|828079833871
5iun|*Riccardo Calafiori|it|CBF|82|716876778078
4yyo|*Ben White|gb-eng|DI|81|684975758177
51xq|*Kai Havertz|de|LGF|81|697977804872
5e3y|*Gabriel Martinelli|br|JH|80|887674824669
5glo|*Noni Madueke|gb-eng|KI|80|887574834569
4xze|Gabriel Jesus|br|LG|79|787974843968
4feh|Kepa Arrizabalaga|es|A|78|777782807776
5i9q|Fábio Vieira|pt|GKFI|78|757479795757
5ocu|Cristhian Mosquera|es|BD|78|744865667977
5z3p|Myles Lewis-Skelly|gb-eng|CEF|78|716075777677
4yl4|Reiss Nelson|gb-eng|IHKJ|75|766972793648
5tq7|Ethan Nwaneri|gb-eng|KI|75|816974775054
578g|Illan Meslier|fr|A|71|697068716970
1lsc|Tommy Setford|gb-eng|A|63|636263646361
>ARS||wen
533c|Mariona|es|FE|89|798586907882
5jtw|Alessia Russo|gb-eng|LG|88|848873863978
5fjw|Ona Batlle|es|DCIH|87|886280828272
57t8|Georgia Stanway|gb-eng|EF|86|827980867878
5iax|Chloe Kelly|gb-eng|IHKJ|86|898585844369
4v8m|Caitlin Foord|au|HJ|85|877779844570
5a56|Leah Williamson|gb-eng|B|85|754873738678
5bmf|Emily Fox|us|DI|85|804771798174
4v8v|Steph Catley|au|B|84|816680808483
59ps|Kim Little|gb-sct|EF|84|767585897869
5ofc|Géraldine Reuteler|ch|FIEK|84|908281856478
5oht|Selina Cerci|de|LG|84|828475825380
502c|Stina Blackstenius|se|LG|83|848462824276
5jlk|Daphne van Domselaar|nl|A|83|828083858282
5501|Frida Maanum|no|GL|82|708082827266
5jol|Misa|es|A|82|847970808482
5mxx|Lotte Wubben-Moy|gb-eng|B|81|564262658379
5xe0|Olivia Smith|ca|IHKJ|81|847974832569
5ok2|Anneke Borbe|de|A|78|757675787578
5mtu|Kyra Cooney-Cross|au|EF|77|757577757072
5pyb|Taylor Hinds|gb-eng|CF|76|776171747164
5x6z|Michelle Agyemang|gb-eng|L|76|697759756073
1opp|Lisa Baum|de|IK|75|837373754458
1ivv|Katie Reid|gb-eng|B|70|553651527268
1prp|Smilla Holmberg|se|DI|69|714958656669
1vni|Isabella Damm|dk|A|58|575957575758
>x2|KC Current|wus
5zw7|Temwa Chawinga|mw|HJ|89|918381864684
4v2l|Debinha|br|GL|87|857985894657
5ur4|Lorena|br|A|85|808478868084
5qa0|Lo'eau LaBonta|us|FE|83|847780827362
5zwk|Croix Bethune|us|GFEL|82|727279825556
5q84|Vanessa DiBernardo|us|FE|80|757679836456
5q8c|Kayla Sharples|us|B|80|504553648372
5v0b|Michelle Cooper|us|IK|80|747177794266
5qa7|Izzy Rodriguez|us|CH|79|705475677963
5q9t|Elizabeth Ball|us|B|78|334459638173
5npn|Alana Cook|us|B|77|364462608075
1ik9|Ellie Bravo-Young|us|DI|74|726668707267
5q6y|Rocky Rodríguez|cr|EFB|74|387472777082
5q7q|Bayley Feist|us|EFG|74|806770757160
5v0g|Penelope Hocking|us|HLJ|72|736769715167
5v0k|Haley Hopkins|us|HLJ|71|716968674964
5qf5|Marisa Jordan|us|A|70|676869726771
5v0o|Gabrielle Robinson|us|B|68|484255556964
1mw3|Clare Gagne|us|A|67|666765676665
1mw5|Katie Scott|us|EF|67|684061616667
1mw4|Mary Long|us|L|65|696160683560
1s26|Gianna Paul|us|L|65|696049652064
1s1t|Amelia White|us|IK|64|686257682848
1s28|Kolo Suliafu|us|B|64|613548546361
1s29|Laney Rouse|us|D|64|613052546268
1s2b|Meila Brewer|us|B|62|592341416169
>ATM||es
4amd|*Jan Oblak|si|A|88|859079878586
59yn|*Julián Álvarez|ar|LG|86|868682875877
4i2b|*Alejandro Grimaldo|es|HCG|85|737787857265
4ui9|Marcos Llorente|es|DIF|85|917980827983
4n39|*Alexander Sørloth|no|LKI|83|758371743783
4y5v|Ademola Lookman|ng|LGHJ|83|868373843268
58sd|Morten Hjulmand|dk|EF|83|707678778084
5anz|Dávid Hancko|sk|BC|83|776774758384
5iin|Álex Baena|es|HFGJ|83|787583826668
5u81|Pablo Barrios|es|FE|83|807178837578
4lvn|Juan Musso|ar|A|82|808273838081
4n0s|José María Giménez|uy|B|82|684660628380
4ze0|*Cristian Romero|ar|B|82|644862648381
5fis|Giuliano|ar|IKHJ|82|927675805783
45hv|Koke|es|FE|81|507284777677
505q|Robin Le Normand|es|B|81|663160638180
5p9z|Pubill|es|BD|81|795671748182
583o|Lee Kang-in|kr|KGIF|80|727681835263
5k8s|Johnny Cardoso|us|EF|80|746775777978
4ksd|Thomas Lemar|fr|FGHE|77|727478796761
5nh1|Obed Vargas|mx|EFHJ|72|735467726764
5ywr|Rodri Mendoza|es|FG|71|696471736666
5os4|Carlos Martín|es|JKLH|70|767064704068
5o9u|Arnau Ortiz|es|HJ|69|786865693154
1kra|Aleksa Purić|rs|B|67|644153506673
1rsp|Javi Boñar|es|DB|65|714259606166
1q8x|Salvi Esquivel|es|A|64|636360636362
1rzt|Iker Luque|es|KI|64|766159643650
5zpt|Rayane Belaid|es|GIFK|64|675861675558
1rur|Dani Martinez|es|BCEF|63|653452536263
1tui|Miguel Cubo|es|L|63|666353612660
>ATM||wes
5ty6|Fiamma Benítez|es|GFE|84|837681836077
5txw|Lauren Leal|br|B|83|793361688481
4vb8|Lola Gallardo|es|A|82|847875828483
5w0s|Luany|br|ILKG|82|868175824374
5u18|Allegra Poljak|rs|CHDJ|81|806375747683
5mkx|Amaiur Sarriegi|es|LKJI|80|877775834781
5tvu|Viola Calligaris|ch|BD|79|795971757980
5tvw|Silvia Lloris|es|BC|79|796271707976
4vft|Synne Jensen|no|LKHG|78|798073793073
5toe|Gio Garbelini|br|LHGJ|78|878062802772
5tz3|Maite Zubieta|es|FBE|78|686876787269
5q15|Henrietta Csiszàr|hu|FGE|77|677675747176
5tx1|Rosa Otermín|es|CHJ|77|786674757483
5rk1|Lucía Rodríguez|es|DCBE|76|765274767370
5tyl|Xènia Pérez|es|B|75|634266667572
5xzv|Alexia Fernández|es|DCIH|75|786467747271
5unm|Kathrine Møller Kühl|dk|FIGK|74|665966756567
1vmn|Celia Segura|es|L|70|707156742765
5upc|Génesis Pérez|cr|A|60|626061636258
1r0t|Celia Gómez|es|L|58|556151591955
>LIV||en
4cxc|*Virgil van Dijk|nl|B|88|706072708985
4k7z|*Alisson Becker|br|A|87|858782868586
50cj|*Alexander Isak|se|L|86|818772823972
52p0|*Dominik Szoboszlai|hu|GDEF|86|828386847477
5i0m|*Florian Wirtz|de|GHFJ|86|777986885461
59w8|*Ryan Gravenberch|nl|EF|85|797681838080
5iix|*Hugo Ekitiké|fr|LG|85|868372843373
5525|*Alexis Mac Allister|ar|FE|84|618183827774
5mn1|Giorgi Mamardashvili|ge|A|83|828175838282
574k|Cody Gakpo|nl|HLJ|82|778380814774
5fbx|*Jeremie Frimpong|nl|DIK|81|946274827262
5lbg|Milos Kerkez|hu|CH|81|845975787679
51y5|Federico Chiesa|it|ILK|80|877975834468
5fcb|*Ronald Araújo|uy|BD|80|795464597881
1moa|Víctor Muñoz|es|HJKI|79|947470805065
4tos|Joe Gomez|gb-eng|BDC|79|702970718073
5nxm|Conor Bradley|gb-nir|DI|79|796271757673
4zdz|Wataru Endō|jp|EF|78|566871747871
59y6|Harvey Elliott|gb-eng|GFK|77|727176815044
5z7b|Jérémy Jacquet|fr|B|77|643861627777
4z6n|Kostas Tsimikas|gr|CH|76|785673737472
1q0o|Rio Ngumoha|gb-eng|HJ|75|907168793749
5fjo|Vítězslav Jaroš|cz|A|72|727071737271
5tuv|Stefan Bajcetic|es|EFB|72|695267737162
1inc|Giovanni Leoni|it|B|71|573054587268
4roy|Freddie Woodman|gb-eng|A|71|726962717268
1is2|Lewis Koumas|gb-wls|HIJK|69|806762713365
5yqc|James McConnell|gb-eng|EF|68|645768676164
5zdk|Trey Nyoni|gb-eng|FGE|67|675766706058
5tuw|Luke Chambers|gb-eng|CBH|66|664562636263
5f4x|Calvin Ramsay|gb-sct|DI|65|714763646258
5tux|Harvey Davies|gb-eng|A|61|606357606059
>LIV||wen
5u1s|Natalia Ramos|es|EF|82|787477767887
5oin|Vivien Endemann|de|KI|80|877574794570
5poo|Khiara Keating|gb-eng|A|79|777881807778
5ohr|Sara Agrež|si|BCE|78|764868657880
1quo|Beata Olsson|se|L|75|767562733965
5oph|Grace Fisk|gb-eng|BD|75|434366627872
5pzz|Sophie Román Haug|no|L|75|747464714067
5u1b|Alejandra Bernabé|es|CH|75|765468727473
5ohn|Marie Höbinger|at|FEG|74|656471726764
5pyi|Ceri Holland|gb-wls|HIJK|74|787070766770
5t0s|Fuka Nagano|jp|EF|74|776073786964
1lrh|Cornelia Kapocs|se|GFE|73|667269732265
1pbf|Aurélie Csillag|ch|L|73|787360713066
5oqw|Lily Woodham|gb-wls|C|73|755365667269
5r60|Samantha Kerr|gb-sct|EF|71|616968746764
5xiq|Mia Enderby|gb-eng|LHJ|71|776855722166
5r5y|Jenna Clark|gb-sct|B|70|613552647263
5sl6|Anna Langås Jøsendal|no|HCJ|70|796665716061
5tql|Faye Kirby|gb-eng|A|70|686968706871
1s1e|Alice Bergström|se|IK|69|696465673973
5py3|Rachael Laws|gb-eng|A|69|686965696870
1pmz|Kirsty Maclean|gb-sct|FE|66|665761655354
1voe|Mao Itamura|jp|GF|66|596159723551
5qgv|Lucy Parry|gb-eng|DI|62|704557605960
1jso|Zara Shaw|gb-eng|FE|59|585756594956
1mos|Neve McDonald|gb-sct|L|58|625751572848
5xzo|Mari Ward|gb-eng|C|57|562245475948
>x3|Portland Thorns|wus
5npo|Sophia Wilson|us|LG|88|918779884578
5q6v|Olivia Moultrie|us|GL|83|697983807166
4vgb|Jessie Fleming|ca|FEIK|81|837478826956
4vv9|Mackenzie Arnold|au|A|81|807777818080
5p50|Julie Dufour|fr|KHIJ|79|787778815161
1j43|Reilyn Turner|us|LIK|78|717360774368
1mwe|Pietra Tordin|us|LHJ|78|727260804467
5q6b|Sam Hiatt|us|B|78|643961647976
5q6n|Bella Bixby|us|A|78|767771797680
5r0v|Deyna Castellanos|ve|LJFG|78|747879815473
5oj4|Marie Müller|de|CDI|77|786977797669
5pbh|Morgan Weaver|us|JH|76|787575764575
5qb3|Mary Alice Vignola|us|CH|76|665364707577
5v0e|Reyna Reyes|mx|CD|76|654970707563
1sgg|Cassandra Bogere|no|EF|75|635563677271
5us6|Isabella Obaze|dk|BDE|73|714659627467
1mfe|Nina Nijstad|nl|FE|71|726868716460
5w0f|Morgan Messner|us|A|69|676866696767
5w1m|Mackenzie Wood|us|A|69|677066716767
1nql|Jayden Perry|us|B|68|535955596866
1o2x|Caiya Hanks|us|HLJG|68|706364692955
1jap|Mallie McKenzie|us|DI|67|644460606867
1sdk|Carolyn Calzada|us|B|65|562442436470
1qtf|Valerin Loboa|co|L|63|596151642965
1s5t|Maddie Padelski|us|L|60|685646622550
>x4|Lyon (Frauen)|wfr
5p62|Melchie Dumornay|ht|LFGE|88|928579906073
5rvg|Salma Paralluelo|es|JLKH|87|938479854678
5yob|Tabitha Chawinga|mw|JLHG|87|948376863681
59pz|Caroline Weir|gb-sct|GFE|86|808384876972
5a0w|Marie Katoto|fr|LG|86|848477823975
5ozu|Selma Bacha|fr|CJH|86|887385827981
4ve6|Ada Hegerberg|no|LG|85|718576823979
59s4|Christiane Endler|cl|A|85|848083858486
4vec|Wendie Renard|fr|B|84|486270698684
57f4|Ingrid Syrstad Engen|no|BEF|84|726180748581
5lyk|Jule Brand|de|JH|84|917579835674
5ow0|Damaris Egurrola|nl|EF|84|627182808182
4vgg|Ashley Lawrence|ca|DCIH|83|836782798277
5p69|Vicki Becho|fr|KLIG|83|907972864569
5vdm|Korbin Shrader|us|FEG|83|747679807176
56c3|Johanna Kaneryd|se|KI|82|897579824969
5oeb|Maria-Luisa Grohs|de|A|80|787974787879
5ygv|Lily Yohannes|us|FEG|80|737475816868
5w01|Tarciane|br|BDE|78|723965617684
5xv6|Julie Swierot|fr|FE|77|706870757171
5bxr|Teagan Micah|au|A|76|747276787475
5ofk|Inès Benyahia|fr|GFLE|75|627373766370
1mvs|Elma Junttila Nelhage|se|B|72|553552547367
5xv5|Wassa Sangaré|fr|B|71|543254647174
5xvb|Liana Joseph|fr|LG|70|757157692762
5oe5|Féerine Belhadj|fr|A|66|686363706864
1qu6|Maïssa Fathallah|fr|B|60|654452576253
1jm5|Ambre Ouazar|fr|GF|58|604857614146
>x5|Orlando Pride|wus
5x8n|Barbra Banda|zm|LG|88|928464803382
4v2i|Marta|br|GLF|84|698483874467
59uz|Lizbeth Ovalle|mx|IKHJ|81|728278815354
5p4w|Anna Moorhouse|gb-eng|A|81|787774827883
5qa3|Hailie Mace|us|DBF|81|776076758175
4vh9|Rafaelle|br|B|79|513968658180
5q67|Angelina|br|FHEJ|79|727078796568
5tu1|Oihane Hernández|es|DI|79|796275737674
53yu|Gabi Nunes|br|L|77|857572793979
57pa|Haley McCutcheon|us|FEG|77|666574757464
5fcn|Luana|br|FE|77|487277816664
5qf3|Kerry Abello|us|CH|76|686474767362
5q99|Kylie Nadaner|us|B|75|704969667775
1iee|Ally Lemos|us|FE|74|666674757066
5q8z|Julie Doyle|us|HLJG|73|786970724465
5q9c|Viviana Villacorta|us|FE|71|575864696869
5p7i|Cosette Morché|us|A|70|726868707271
1i90|Hannah Anderson|us|B|69|524153556875
5v1c|Summer Yates|us|HFJE|69|616568714152
5w0m|McKinley Crone|us|A|69|666766696670
1j6z|Cori Dyke|us|CE|68|634061647162
5uuu|Nicole Payne|ng|DI|68|786060696665
1n0l|Zara Chavoshi|ca|B|67|514050606760
5wpr|Solai Washington|jm|HLJ|67|715961672749
1sd8|Cara Martin|us|A|66|666763666665
1m7f|Zoe Matthews|us|FHEJ|60|655355604756
>x6|Trabzonspor|tr
4hir|*Mohamed Salah|eg|IKGL|87|848383864572
4hnf|Fabinho|br|EFB|82|516977758184
4uyp|André Onana|cm|A|78|807480808076
4jvi|Paul Onuachu|ng|L|77|597861674584
1lbr|Arseniy Batagov|ua|B|76|684060637774
4dwf|Stefan Savić|me|B|76|543556567875
5i91|Aral Şimşir|tr|JHLG|76|826974783672
4yzl|Ruslan Malinovskyi|ua|FG|75|687878776474
58cy|Batista Mendy|fr|EF|75|696167707482
5ljf|Ernest Muçi|al|GHIJ|75|767375773257
1lut|Chibuike Nwaiwu|ng|B|72|653353547276
4ec1|Okay Yokuşlu|tr|EBF|72|646969687181
4s6q|Ozan Tufan|tr|EGDF|72|757671746979
58na|Mustafa Eskihellaç|tr|CH|72|866067726665
5jdo|Cenk Özkacar|tr|B|72|683656617175
5my5|Samet Akaydın|tr|B|72|513743497476
5xnx|Wagner Pina|cv|DIK|72|835966726666
5xoy|Tim Jabol-Folcarelli|fr|EF|72|665768706675
1i8h|Sidny Cabral|cv|DCIH|71|856169706369
4awa|John Lundstram|gb-eng|EFB|71|546970676872
1qwe|Noah Saviolo|pt|HIJK|69|836462692960
4xy8|Umut Nayir|tr|L|69|636953643177
59my|Denis Drăguș|ro|LIHG|69|756959742170
5055|Melih Kabasakal|tr|EF|68|685165686468
5tgc|Benjamin Bouchouari|ma|FE|68|665969745757
5n8d|Metehan Mimaroğlu|tr|HLJG|67|826661693764
5mx8|Göktan Gürpüz|tr|IFGK|66|705466694451
5pm2|Cihan Çanak|tr|IGHK|64|765861673950
5za1|Onuralp Çevikkan|tr|A|62|626158636261
1pva|René Mitongo|be|L|61|755948574261
1m4u|Ahmet Yıldırım|tr|A|57|545655615457
>ACM||it
4mfm|*Mike Maignan|fr|A|87|838681898384
3skr|*Luka Modrić|hr|FEG|85|657587867359
4i1k|*Adrien Rabiot|fr|FE|85|817981817885
4vro|*Christian Pulisic|us|GKIL|83|878381844760
56ih|*Rafael Leão|pt|JHLG|83|937979833073
5res|Mario Gila|es|B|81|855368758179
4zbv|*Christopher Nkunku|fr|LG|80|758379824156
4zlg|Fikayo Tomori|gb-eng|B|80|854063688080
55ed|Matteo Gabbia|it|B|80|553559668281
578o|Alexis Saelemaekers|be|DI|80|786776827462
59j2|Youssouf Fofana|fr|FG|80|756976797874
5i87|*Gonçalo Ramos|pt|L|80|727965764779
4kv6|Ruben Loftus-Cheek|gb-eng|GF|79|807677797679
5sd3|Diego Moreira|be|IHDC|79|896970836469
53li|Pervis Estupiñán|ec|CH|78|735776787465
595s|Santiago Giménez|mx|L|78|767970764568
59y4|Samuel Chukwueze|ng|IHKJ|78|877373823657
5fkx|Samuele Ricci|it|FE|78|756274807472
5gmw|Strahinja Pavlović|rs|B|78|725060707686
4et0|Pietro Terracciano|it|A|76|767472787678
5ig2|Ardon Jashari|ch|EF|76|756775737276
5p2m|Koni De Winter|be|B|75|734060677677
5yot|Davide Bartesaghi|it|CH|74|785867667076
5fcp|Yunus Musah|us|FE|73|886971787068
5tjv|Filippo Terracciano|it|BCD|71|776171716973
5ikp|Warren Bondo|fr|EF|70|716168756554
1lhq|Sankhoun Diawara|fr|BC|69|583444526871
5yra|Alphadjo Cissè|it|GF|66|796165714953
5yrz|Kevin Zeroli|it|FG|66|735962706559
5zfm|Francesco Camarda|it|L|66|766651662463
1q6t|Christian Comotto|it|FE|65|695565695964
1joz|Lorenzo Torriani|it|A|62|595666655962
>INT||it
4t0o|*Nicolò Barella|it|FE|87|777884868172
4yly|*Lautaro Martínez|ar|L|87|808876855174
4ul8|*Federico Dimarco|it|CH|86|817885818074
535z|*Alessandro Bastoni|it|B|86|744776788682
4glc|*Hakan Çalhanoğlu|tr|EF|85|688185828168
4vzx|*Marcus Thuram|fr|L|85|868375815081
4tln|Ivan Provedel|it|A|83|818082868183
4wvp|*Manuel Akanji|ch|B|83|754870748481
4d2u|John Stones|gb-eng|B|82|545874748371
4icm|Piotr Zieliński|pl|FEG|82|777781837063
44tv|Henrikh Mkhitaryan|am|FG|81|697781827272
4v1f|*Benjamin Pavard|fr|B|80|756675708178
572a|Curtis Jones|gb-eng|FEG|80|717479817372
581i|Djed Spence|gb-eng|CD|80|895471797675
5jko|Carlos Augusto|br|CBH|80|777277797974
56iw|Yann Aurel Bisseck|de|B|78|785764727780
5ka5|Yoan Bonny|ci|L|78|877673783375
5x6e|Petar Sučić|hr|FE|78|737177816478
5i0o|Luis Henrique|br|DI|77|907472787076
5xzj|Francesco Pio Esposito|it|L|77|597871733875
57qn|Josep Martínez|es|A|76|787269777875
5r7a|Andy Diouf|fr|FG|76|777172786775
5yr2|Aleksandar Stanković|rs|EF|76|656772707472
5o8r|Kristjan Asllani|al|EF|73|656173746964
4pj7|Raffaele Di Gennaro|it|A|68|716762697165
5slh|Yanis Massolin|fr|FE|68|726267676279
1mz1|Luka Topalovič|si|FG|65|616259665157
>x7|Gotham FC|wus
4z2j|Rose Lavelle|us|GFL|87|857984876065
5jba|Ann-Katrin Berger|de|A|87|878582878782
4vej|Guro Reiten|no|CHJ|86|868085857969
4v91|Sam Kerr|au|L|85|798574864180
4z2i|Emily Sonnett|us|B|83|765775738384
5onz|Jess Carter|gb-eng|BD|81|554669668282
5q7a|Denise O'Sullivan|ie|FE|81|827272798078
583d|Midge Purce|us|IDK|80|877276784262
58b1|Tierna Davidson|us|B|80|605067668376
5pk1|Jaelin Howell|us|EF|80|656470787677
5t4w|Jaedyn Shaw|us|HJGL|80|827277784465
57pc|Savannah McCaskill|us|EF|77|647775787283
5q6r|Shelby Hogan|us|A|76|767277767674
1seu|Jordynn Dudley|us|IK|73|606273701967
5q7h|Meredith Speck|us|HJ|73|696573746559
5tsl|Bruninha|br|DI|72|765769766866
5qaq|Taryn Torres|us|EF|70|565463676766
5qah|Mandy Freeman|us|DCIH|69|365665667573
1s8v|Teagan Wy|us|A|67|656664676568
1ru0|Talia Sommer|il|L|66|676251683963
1nbr|Sofia Cook|us|FE|65|665864685759
1pzf|Kayla Duran|us|BD|65|623356526468
1s5q|Andrea Kitahata|us|L|62|585950632364
>BVB||de
51dt|*Gregor Kobel|ch|A|87|888564888886
5b7v|*Nico Schlotterbeck|de|B|87|816076748684
4m8h|*Serhou Guirassy|gn|L|85|728575814583
5ahb|*Felix Nmecha|de|FE|85|837878848288
4x2c|*Waldemar Anton|de|B|84|694768678585
4xdv|*Julian Ryerson|no|DCIH|82|756376777882
5fat|Joey Veerman|nl|FEG|82|487484776671
4e4b|*Marcel Sabitzer|at|FEG|81|747980807877
4gr1|*Emre Can|de|BE|81|707671728182
5g2t|*Maximilian Beier|de|GLHJ|81|868074815665
4szo|Ramy Bensebaini|dz|BCH|79|737070777978
5kc1|Giannis Konstantelias|gr|GJHF|79|806976843863
5kec|*Daniel Svensson|se|CHJ|79|756076777575
5eh1|Fábio Silva|pt|LGJH|78|767567813376
5k4c|Carney Chukwuemeka|at|GFE|78|746975836570
5t2s|Jobe Bellingham|gb-eng|FE|77|706973768083
1ie9|Konstantinos Karetsas|gr|GIFK|76|767174802447
55zu|Alexander Meyer|de|A|74|727179757274
4ims|Patrick Drewes|de|A|71|737067707371
1smc|Samuele Inácio|it|GL|70|735867773649
1j1y|Joane Gadou|fr|B|68|733449516772
1ses|Kauã Prates|br|CBH|67|763759666164
1smf|Luca Reggiani|it|B|67|623048606865
1jvn|Justin Lerma|ec|GFH|66|775962695860
1qeh|Mathis Albert|us|HGJF|66|765961702937
1kc8|Filippo Mané|it|BD|65|672546576561
5py2|Silas Ostrzinski|de|A|63|656059656562
1omp|Mussa Kaba|de|EF|62|553559576162
1umy|Enzo dos Santos|lu|FE|61|694061665158
>CHE||wen
5mxt|Hannah Hampton|gb-eng|A|87|878489858785
5onr|Katie McCabe|ie|CH|86|798182838381
4vce|Lucy Bronze|gb-eng|DBI|85|716881808587
557i|Ellie Carpenter|au|DI|85|855179778083
57da|Keira Walsh|gb-eng|EF|85|664681797976
59q2|Erin Cuthbert|gb-sct|EF|85|798084838075
5lyd|Sandy Baltimore|fr|HCJ|85|897483867271
5oo1|Lauren James|gb-eng|HIJK|85|908178874082
5v0a|Alyssa Thompson|us|HIJK|85|938178834767
5jma|Melvine Malard|fr|HLJ|84|878279844169
5qba|Naomi Girma|us|B|84|805170748579
5m8d|Sjoeke Nüsken|de|EF|83|677277798277
5yg6|Manaka Matsukubo|jp|GL|83|748276846048
4vg7|Kadeisha Buchanan|ca|B|82|654458668481
5tvl|Mayra Ramírez|co|LG|81|908074823284
5v1s|Maika Hamano|jp|GFE|79|767270815155
5x6l|Wieke Kaptein|nl|GFE|79|687172776969
5axx|Nathalie Björn|se|BFE|78|754070657977
5snb|Agnes Beever-Jones|gb-eng|LHGJ|78|668163773770
1lyc|Veerle Buurman|nl|B|77|673555517970
5uyr|Livia Peng|ch|A|76|757278777577
5x1e|Giulia Dragoni|it|FGE|74|747364756765
5oo6|Becky Spencer|jm|A|73|737267717376
1lo5|Lexi Potter|gb-eng|EF|67|615463606461
5oo0|Jorja Fox|gb-eng|D|67|683766626660
1m4j|Nelly Las|gb-eng|CD|63|613153576245
1mho|Lola Brown|gb-eng|HLJG|61|675257602538
>CHE||en
5anm|*Enzo Fernández|ar|FEG|86|687886837476
5hlb|*Moisés Caicedo|ec|EF|86|696877818482
5ipq|*Cole Palmer|gb-eng|GIFK|85|758385855064
53p6|*Reece James|gb-eng|DEF|84|767183788382
5kt3|*Morgan Rogers|gb-eng|GHFJ|84|768282846778
5eh6|*João Pedro|br|LG|83|778374843874
58bn|Maxence Lacroix|fr|B|82|864561678382
5448|Pedro Neto|pt|IHKJ|81|917677824070
1n67|Estêvão|br|IK|80|897675843357
3zmq|Danny Welbeck|gb-eng|L|80|548273774577
4wj9|Robert Sánchez|es|A|80|817878818179
5mtn|Levi Colwill|gb-eng|B|80|684371718178
5bw7|Wesley Fofana|fr|B|79|774162718077
5jcz|Pep Chavarría|es|CH|79|867074757477
5jzx|*Nicolas Jackson|sn|L|79|767769794076
5k2z|Malo Gusto|fr|DF|79|825575797573
5n7u|Valentín Barco|ar|FE|79|775281807363
3xr3|Jordan Henderson|gb-eng|EF|78|537180747571
5jet|Emanuel Emegha|nl|L|78|887660693178
5nes|Roméo Lavia|be|EF|78|665274787772
5syt|Mike Penders|be|A|78|807780788075
5umq|Jorrel Hato|nl|CBE|78|854270747674
5yrn|Marco Palestra|it|DI|78|906569807081
4rdk|Tosin Adarabioyo|gb-eng|B|77|674663637778
4xfa|Axel Disasi|fr|BD|77|524860587778
5jvb|Liam Delap|gb-eng|L|77|767760753079
5p9s|*Jamie Gittens|gb-eng|HJ|77|927266822755
5wkz|Mamadou Sarr|sn|B|77|683858577875
5zb8|Geovany Quenda|pt|IHGK|76|866472794168
1jab|Josh Acheampong|gb-eng|BD|75|755067697573
5a2s|Mychajlo Mudryk|ua|HJ|75|927171783857
5lsq|Dário Essugo|pt|EF|75|726169747476
5lce|David Datro Fofana|ci|L|72|827060742573
5yuv|Aarón Anselmino|ar|B|72|724562637370
5z4t|Marc Guiu|es|L|71|717055693672
5bha|Gabriel Slonina|us|A|68|706463707065
1ntw|Shumaira Mheuka|gb-eng|L|66|736551653163
5iee|Teddy Sharman-Lowe|gb-eng|A|64|636363646363
>x8|Washington Spirit|wus
5pyo|Trinity Rodman|us|HIJK|87|918281835582
5pvk|Aubrey Kingsbury|us|A|83|838072838383
5tyr|Leicy Santos|co|GF|83|757782836977
5q0k|Sofia Cantore|it|LG|81|828076814265
5qzq|Rosemonde Kouassi|ci|IHKJ|81|947973793759
57pb|Ashley Hatch|us|LG|80|697973814770
5pzu|Lucia Di Guglielmo|it|DC|80|904171717565
5q7x|Tara Rudd|us|B|80|656673738080
5u1l|Gift Monday|ng|LHJ|80|887571806278
57p9|Andi Sullivan|us|EF|79|636478757773
1jm2|Mélissa Bethi|dz|FE|77|746671766451
564o|Rebeca Bernal|mx|BEF|77|745669747873
5b59|Gabrielle Carle|ca|DCIH|77|734966677662
5oqj|Esme Morgan|gb-eng|B|77|753471687772
1j7s|Hal Hershfelt|us|EF|76|705868737570
52le|Casey Krueger|us|CH|76|735671737478
5jtv|Sandy MacIver|gb-sct|A|76|727475757278
1j7t|Kate Wiesner|us|CHJ|75|705570717266
5xkt|Élisabeth Tsé|ca|BDE|73|553953627176
5q8v|Kaylie Collins|us|A|72|736769737372
5w0r|Paige Metayer|us|DI|72|626067697173
5wwb|Deborah Abiodun|ng|EF|71|676062706571
1mxr|Tamara Bolt|br|L|68|756555683366
1sev|Claudia Martínez|py|L|68|666455702058
1muz|Emma Gaines-Ramos|us|L|64|686253663354
>x9|Denver Summit FC|wus
4yko|Lindsey Heaps|us|FGEL|86|768486846480
5q6z|Yazmeen Ryan|us|HIJK|82|827678795279
583f|Abby Smith|us|A|80|757970827583
5oho|Melissa Kössler|de|L|79|837871774578
5q7c|Carson Pickett|us|CHJ|79|815774737577
4vg5|Janine Sonis|ca|CDHI|78|847377787169
1in4|Eva Gaetino|us|B|77|554267657682
5q77|Kaleigh Kurtz|us|B|76|585057588073
5rho|Megan Reid|ca|B|76|514049597874
4vcb|Gemma Bonner|gb-eng|B|75|404846587674
5onj|Natasha Flint|gb-eng|GL|75|567566753977
5q6l|Ally Brazier|us|LIK|75|877266714263
5og0|Delanie Sheehan|us|FELG|74|547172755674
5q7n|Camryn Biegalski|us|DC|74|584868697566
5a1a|Nahikari|es|L|73|757466722449
5qep|Jordan Baggett|us|FGE|73|696969745756
1j68|Kat Asman|us|A|68|736567677365
1s9g|Jordan Nytes|us|A|68|666765666667
1p53|Emma Regan|ca|EF|67|655561656167
1s9f|Natalie Means|us|DHJ|67|582452516769
1s9h|Devin Lynch|us|EB|67|625963646270
1s1x|Ayooluwa Oke|us|DI|66|653457616448
1s5w|Yuna McCormack|us|IHDC|66|755760675372
1sdf|Olivia Thomas|us|L|66|706353651870
1s5r|Jasmine Aikey|us|L|65|686151641963
1o11|Meg Boade|us|FE|62|655659625369
>xa|FC Porto|pt
5101|Diogo Costa|pt|A|86|858486848584
4q6y|Jan Bednarek|pl|B|82|502263708383
5p0d|Jakub Kiwior|pl|BC|82|714272768378
5zaf|Victor Froholdt|dk|FEG|82|797676817880
5jmx|Gabri Veiga|es|FG|80|767779806273
5l2v|Alan Varela|ar|EF|80|696575767780
5y6l|Samu|es|L|80|798058703684
51fi|Pablo Rosario|do|EFB|78|636470747682
5suq|Alberto Costa|pt|DI|78|836373707476
1nft|William Gomes|br|KJIH|77|847373793056
4wnh|André Silva|pt|L|77|717770774675
54c0|Pepê|br|KIJH|77|866770825261
1jml|Martim Fernandes|pt|DCIH|76|825670757167
4vxm|Hwang In Beom|kr|FEG|76|627076776365
58fi|Nehuén Pérez|ar|B|76|553754557876
5e5b|Francisco Moura|pt|CH|76|746375757174
5f5t|Borja Sainz|es|JH|76|827673765570
1mga|Oskar Pietuszewski|pl|HJIK|74|846871732258
570s|Stephen Eustáquio|ca|EFB|74|666773727273
5e2w|Zaidu Sanusi|ng|CH|74|863758667172
4969|Cláudio Ramos|pt|A|73|787264727872
5tc4|Dominik Prpić|hr|B|73|693161677276
5yyj|Deniz Gül|tr|L|72|727160713175
4ylu|João Costa|pt|A|69|706768737070
5vha|Vasco Sousa|pt|GFE|69|695868734946
1nce|João Afonso|pt|A|66|666762666663
1u3g|Tiago Silva|pt|FE|63|626162646159
1u9y|Bernardo Lima|pt|FE|63|715861636067
1qwb|André Miranda|pt|KJIH|60|776453602662
>NAP||it
531y|*Scott McTominay|gb-sct|FGE|86|808377828086
44wp|*Kevin De Bruyne|be|GF|85|598289846667
4n03|Stanislav Lobotka|sk|FE|83|686981827562
58h3|Amir Rrahmani|xk|B|83|755161648480
4o3y|Giovanni Di Lorenzo|it|DBI|82|837173727980
4vc4|André-Franck Zambo Anguissa|cm|FG|82|727776817981
4tp8|Alex Meret|it|A|81|787675857882
52l4|David Neres|br|JH|81|867675854653
57op|Alessandro Buongiorno|it|B|81|754767658382
4cjo|Leonardo Spinazzola|it|CH|80|846876797667
4mzd|Matteo Politano|it|KI|80|797778845652
4thg|Vanja Milinković-Savić|rs|A|80|798080807981
54pg|Noa Lang|nl|HJ|79|807773845068
5k5j|*Rasmus Højlund|dk|L|78|837865734279
5mgq|Sam Beukema|nl|B|78|415564658077
55qk|Mathías Olivera|uy|CBH|77|735169727770
576a|Benoît Badiashile|fr|B|76|594564627674
5xx8|Rafa Marín|es|B|76|702863637776
59t4|Billy Gilmour|gb-sct|FE|75|555976777152
5r5m|Lorenzo Lucca|it|L|75|617759653475
1p5y|Alisson Santos|br|GL|74|836770783952
5rbf|Michael Folorunsho|it|FLG|74|767470727082
58mw|Jens-Lys Cajuste|se|EF|73|646368737175
59m5|Jesper Lindstrøm|dk|IK|73|776869754359
5a61|Cyril Ngonge|be|ILKG|72|797267743560
5r6n|Walid Cheddira|ma|L|72|757265684173
1py3|Giovane|br|LG|71|747168753863
54xr|Pasquale Mazzocchi|it|DI|71|745970736861
5xia|Antonio Vergara|it|GF|69|746668704964
5yem|Costantino Favasuli|it|ID|69|765767706754
1kk0|Nosa Edward Obaretin|it|B|68|573751516679
5yr3|Luca Marianucci|it|B|68|352648567059
4q5w|Nikita Contini|it|A|67|686661696864
1kl1|Lorenzo Sgarbi|it|LG|65|576558672770
>JUV||it
54v0|Bremer|br|B|86|855259688785
4rct|Manuel Locatelli|it|EF|84|567081758176
5ygy|*Kenan Yıldız|tr|GHLJ|84|858179855970
5ary|Khéphren Thuram|fr|FE|81|797478798185
5h9i|Pierre Kalulu|fr|BD|81|795368728379
51z4|Michele Di Gregorio|it|A|80|818078848179
547s|*Weston McKennie|us|FGIK|80|787479797981
5597|*Guglielmo Vicario|it|A|80|797777827979
57zi|Jonathan David|ca|L|80|797971793873
5jti|Andrea Cambiaso|it|CDHI|80|807278807472
5lfe|Francisco Conceição|pt|GILK|80|887276864455
4t7u|Zeki Çelik|tr|DBI|79|745972737677
55pu|Nico González|ar|HIGJ|79|857674795467
5px4|Federico Gatti|it|B|79|774256678082
4t5y|Jérémie Boga|ci|GL|78|857273844868
52hf|Douglas Luiz|br|EF|78|627581797568
5503|Edon Zhegrova|xk|IK|78|826775843458
55pj|Teun Koopmeiners|nl|GEBF|78|667482777471
4ymw|Lloyd Kelly|gb-eng|B|77|764867707778
53e7|*Randal Kolo Muani|fr|LIGK|77|887768773863
48s9|Mattia Perin|it|A|76|757671767577
4ebb|*Arkadiusz Milik|pl|L|76|518071723963
4yef|Jhon Lucumí|co|B|76|743964617682
5req|Fabio Miretti|it|FG|75|736476796866
4j20|Daniele Rugani|it|B|74|314054597765
5ece|Juan David Cabal|co|CBE|74|704367687465
1ma5|Kerim Alajbegović|ba|GHJL|71|737269754162
1lh1|Jeff Ekhator|it|L|68|676649692461
423i|Carlo Pinsoglio|it|A|68|686861686867
>JUV||wit
5aeu|Alba Redondo|es|LJKH|83|858470812664
4v7k|Barbara Bonansea|it|HJG|82|798177823874
4v7m|Cecilia Salvai|it|BC|81|734970678280
4v7f|Martina Rosucci|it|BFE|79|716879788076
5pyx|Martina Lenzini|it|BD|79|744771687977
5b10|Annamaria Serturini|it|JKH|78|817174793155
5m17|Tatiana Pinto|pt|FGE|76|747173746765
5oeg|Léa Khelifi|fr|FLE|76|816875816868
5tvz|Estela Carbonell|es|CHJI|76|835171737473
5ww0|Remina Chiba|jp|LG|75|857761752356
5yd0|Danique Noordman|nl|FCE|73|716672716866
5m1g|Ana Capeta|pt|L|72|707262692865
1p4w|Daniëlle de Jong|nl|A|71|687070716872
5oft|Kysha Sylla|fr|B|71|553755597273
1pfv|Larissa Rusek|at|A|70|686967736870
1q16|Federica D'Auria|it|B|70|592846537363
5pyr|Chiara Beccari|it|JLKH|69|736660703563
5und|Eva Schatzer|it|FE|69|676772696563
1mvz|Abi Brighton|us|FE|68|686258706266
1nhm|Emma Stølen Godø|no|FGLE|67|686561685459
5q1g|Matilde Pavan|it|FE|67|716066685159
5riq|Júlia Bartel|es|FEG|64|685457675476
5q0j|Michela Cambiaghi|it|L|63|686357663557
>ATA||it
5eka|Marco Carnesecchi|it|A|86|848576878486
5pwy|Éderson|br|FE|82|817378808081
5e1a|Charles De Ketelaere|be|GL|81|737881825767
4gul|Marten de Roon|nl|FE|80|527378768378
4ms6|Davide Zappacosta|it|IHDC|79|737378777567
4sa1|Mario Pašalić|hr|FGE|79|637678776675
5ahn|Odilon Kossounou|ci|B|79|773562658079
5l5l|Isak Hien|se|B|79|653749598083
5omc|Giorgio Scalvini|it|B|79|733659628080
4ghl|Sead Kolašinac|ba|B|78|656268697880
4uxi|Gianluca Scamacca|it|L|78|608066733872
5arh|Raoul Bellanova|it|DI|78|855471757377
5f7u|Giacomo Raspadori|it|LGJH|78|797872832861
5hmb|Lazar Samardžić|rs|GF|78|717475796157
5m8x|Nicola Zalewski|pl|HGJF|78|886674786564
4mpt|Marco Sportiello|it|A|76|757274767579
569a|Eljif Elmas|mk|GF|76|687073796569
5ydr|Nikola Krstović|me|L|76|607858722773
1lgz|Honest Ahanor|it|B|74|664358667667
5ahp|Gianluca Gaetano|it|GEF|74|717274776360
5hk3|Kamaldeen Sulemana|gh|HGLJ|74|886769783054
5ltx|Thomas Kristensen|dk|B|74|552650587578
54p4|Mitchel Bakker|nl|CH|73|756269717078
5tjt|Ibrahim Sulemana|gh|EF|73|726565707172
1lji|Lorenzo Bernasconi|it|HC|71|686067706863
5ybt|Federico Zuccon|it|FE|66|735667686367
46dq|Francesco Rossi|it|A|62|636263626360
>SUN||en
49xr|*Granit Xhaka|ch|EF|85|457585747881
4uie|Nordi Mukiele|fr|DBE|81|715071738180
55gn|Omar Alderete|py|B|81|586163708180
5njq|Robin Roefs|nl|A|81|817977838181
524t|Reinildo|mz|C|80|785769747977
5a32|Enzo Le Fée|fr|GHFJ|80|647281826964
5rqm|Noah Sadiki|cd|EFG|80|796775807575
4c5f|Thomas Meunier|be|DI|78|597473717882
5878|Daniel Ballard|gb-nir|B|78|604358607882
5eaq|Brian Brobbey|nl|L|78|837561733085
5pk0|Trai Hume|gb-nir|DCI|78|755267707676
5nxh|Habib Diarra|sn|FG|77|707075777171
5w88|Chemsdine Talbi|ma|IHKJ|77|887271805155
5l7v|Simon Adingra|ci|HIJK|76|877070803054
1lh7|Dayann Methalie|fr|CH|75|895065717178
5auf|Wilson Isidor|ht|L|75|767462723273
5v03|Chris Rigg|gb-eng|GIF|74|686874766056
4mfo|Luke O'Nien|gb-eng|B|73|665865677274
5nv1|Nilson Angulo|ec|HIJK|73|786969743859
4n0w|Alan Browne|ie|FEIG|72|696970726978
5rhj|Romaine Mundle|gb-eng|HJ|72|787168743853
1s84|Jocelin Ta Bi|ci|IK|69|886862743953
5klv|Melker Ellborg|se|A|68|696766686967
5plv|Jenson Seelt|nl|BDE|68|563549506872
55ur|Ajibola Alese|gb-eng|CBH|66|743553596674
45t2|Simon Moore|gb-eng|A|65|666465656664
5m9x|Abdoullah Ba|fr|KJIH|65|725862685655
1lso|Timur Tutierov|ua|LHJ|63|746351642059
>AVL||en
4chn|*Emiliano Martínez|ar|A|85|838182858385
52uz|Boubacar Kamara|fr|EF|84|645678788378
4ipt|John McGinn|gb-sct|IHGK|83|698081827884
4r29|*Ollie Watkins|gb-eng|L|83|788272785176
4vae|Matty Cash|pl|DI|81|706775767876
56bc|Pau Torres|es|B|81|664175698374
5ich|Amadou Onana|be|EF|81|736874748182
4uia|Emiliano Buendía|ar|HGJF|80|657881846660
5xhy|Johan Manzambi|ch|FEG|80|717473837071
5bpt|Ian Maatsen|nl|CH|79|876575817363
4xdk|Aaron Wan-Bissaka|cd|DI|78|795168737673
5kao|Matteo Ruggeri|it|CH|78|786174717375
5v07|João Gomes|br|EF|78|546674757676
49p1|Ross Barkley|gb-eng|FGE|77|537778776566
4aem|Marco Bizot|nl|A|77|777471777778
4jwj|Tyrone Mings|gb-eng|B|77|574467617677
4r18|Victor Lindelöf|se|B|77|505171687771
4xea|Leon Bailey|jm|IK|77|867373823858
4yig|Tammy Abraham|gb-eng|L|77|727665723672
5r4m|Alejandro Garnacho|ar|HJ|77|867772793753
5hil|Zion Suzuki|jp|A|76|767576767674
5nv5|Lamare Bogarde|nl|EFD|74|665367707269
1s0o|Alysson|br|IK|70|766565733460
1ntg|Modou Kéba Cissé|sn|B|68|693853536969
1mu7|Jamaldeen Jimoh-Aloba|gb-eng|GHIF|65|826061674057
1o9t|Triston Rowe|gb-eng|DIK|65|803353576168
1q8c|Brian Madjo|gb-eng|L|65|706550582274
1qcw|Bradley Burrowes|gb-eng|ILK|65|846358663551
1rji|George Hemmings|gb-eng|EFG|65|685164676163
5qo9|Tommi O'Reilly|gb-eng|IK|65|755961665053
5r7q|Josh Feeney|gb-eng|B|64|543247526471
1mgn|Ben Broggio|gb-eng|IHGK|63|645860633958
1rzq|Aidan Borland|gb-sct|FE|59|645259635454
>AVL||wen
5fjd|Lynn Wilms|nl|DBI|80|796681747777
5og9|Oriane Jean-François|fr|EF|80|716872727975
51u1|Rachel Daly|gb-eng|LGF|79|797876796474
5ode|Océane Deslandes|fr|BC|78|665573727977
5onv|Noëlle Maritz|ch|CHE|78|744773717875
1kcj|Justine Kielland|no|EFG|77|707173727571
1kze|Kamilla Melgård|no|LIFG|77|837671794270
5ut1|Chasity Grant|nl|IK|76|716772743770
1q7a|Lucia Kendall|gb-eng|FGLE|75|646567746473
5b78|Ellie Roebuck|gb-eng|A|75|747571747475
5onp|Anna Patten|ie|B|75|564564647678
5uq3|Amalie Vangsgaard|dk|LKI|75|737567694866
5qb2|Miriaél Taylor|gb-sct|FEL|74|457070726475
5odo|Jill Baijings|nl|GFE|73|687273736463
5opn|Lucy Parker|gb-eng|B|73|493959617572
5pye|Missy Bo Kearns|gb-eng|FGE|73|746876756065
5uuz|Mathilde Harviken|no|B|72|633850577272
5ool|Emily Ramsey|gb-eng|A|70|707171687067
5yhr|Georgia Mullett|gb-eng|L|69|597057693259
1o29|Rachel Maltby|gb-eng|CHJ|66|543461616846
1qcd|Maya Hijikata|jp|GF|66|597054662041
1m10|Lily Murphy|gb-eng|HJ|64|755762591944
1vpo|Akane Okuma|jp|A|60|606266586055
1mew|Soffia Kelly|gb-wls|A|59|575857605760
1uod|Mia McAulay|gb-sct|L|58|615849572049
>EVE||en
4e4n|*Jordan Pickford|gb-eng|A|85|848089878482
5809|James Garner|gb-eng|EDF|82|647182778077
5lj8|Iliman Ndiaye|sn|HIJK|82|867774864465
5362|Kiernan Dewsbury-Hall|gb-eng|GFE|81|687782817071
4cef|James Tarkowski|gb-eng|B|80|414764598184
4ikp|Christian Nørgaard|dk|EF|79|446575717776
5b35|Jarrad Branthwaite|gb-eng|B|79|714062598076
5dzx|Brennan Johnson|gb-wls|KIJH|78|857673774358
58kc|Vitaliy Mykolenko|ua|CH|77|735570717572
5ed0|Beto|gw|L|77|747760692583
5f9a|Hayden Hackney|gb-eng|FEG|77|676874777074
4g6n|Michael Keane|gb-eng|B|76|425862597776
5fly|Jake O'Brien|ie|DBI|76|755067627680
5ppt|Tim Iroegbunam|gb-eng|EF|76|655868747572
5x6v|Thierno Barry|fr|L|76|807565732573
5hua|Carlos Alcaraz|ar|GFE|75|717173784663
5kea|Merlin Röhl|de|GFE|74|766571756366
5znt|Tyler Dibling|gb-eng|IGK|74|766771773864
1lf1|Harrison Armstrong|gb-eng|FEG|73|676472726971
1jjy|Tyrique George|gb-eng|HILJ|72|786767743755
4z8c|Mark Travers|ie|A|72|736969747372
5izs|Nathan Patterson|gb-sct|D|71|684666697267
1icw|Adam Aznou|ma|C|67|765263706549
4u42|Tom King|gb-wls|A|64|646361646463
>EVE||wen
5b79|Hannah Blundell|gb-eng|DCIH|79|685470728068
5tob|Honoka Hayashi|jp|FHEJ|79|787278806255
5twx|Ornella Vignola|es|HJI|78|827074775877
5tx4|Inma Gabarro|es|HLJ|78|857773795269
59oq|Yuka Momiki|jp|GHLF|77|787474784553
5opz|Mayumi Pacheco|ph|CHJ|77|815172767476
59dv|Aurora Galli|it|FEB|76|717275776657
5oqb|Courtney Brosnan|ie|A|75|717268777177
5oqm|Ruby Mace|gb-eng|BEF|75|394563587678
5oqe|Megan Finnigan|gb-eng|B|74|504365637570
5ohg|Karen Holmgaard|dk|BDI|73|425567637373
5wwg|Rion Ishikawa|jp|B|73|482851547469
5wxo|Rosa van Gool|nl|FE|73|666465716766
1pd5|Hikaru Kitagawa|jp|C|71|715267706864
5ocf|Clare Wheeler|au|FEID|71|606168696960
5onc|Hannah Cain|gb-wls|ILK|70|696665703655
5py6|Rylee Foster-Inman|ca|A|70|706864697070
5why|Noémie Mouchon|fr|LG|70|616956663466
5yh7|Jutta Rantala|fi|LIGK|70|567354692557
5pfm|Holly McNamara|au|HJ|67|776462682349
5wje|Naomi Layzell|gb-eng|BCE|67|383251526963
1k6q|Zara Kramžar|si|FLE|64|565460664844
1j2f|Isabella Hobson|gb-eng|D|60|665654575654
5qgx|Hannah Silcock|gb-eng|B|60|583756596053
1jn6|Ellie Jones|gb-eng|FE|59|595654595053
>ROM||it
4iw6|*Paulo Dybala|ar|GL|85|778485864262
4y54|Mile Svilar|rs|A|85|798178867985
4x5a|Gianluca Mancini|it|B|84|695061668582
4yl3|*Donyell Malen|nl|L|83|868373853868
52er|Evan Ndicka|ci|B|83|745369708384
4gp8|Bryan Cristante|it|FE|81|547479767982
4x7o|Mario Hermoso|es|B|81|714972698280
5dgj|Manu Koné|fr|FG|81|747477837783
1puy|Wesley|br|CDHI|80|906375817577
5p0f|Matías Soulé|ar|GL|80|827679814866
4w4b|Lorenzo Pellegrini|it|GF|78|727779787171
1kbp|Rodrigo Mora|pt|GFJL|77|766675804041
4zuk|Nahuel Molina|ar|DI|77|807273747370
5mqh|Neil El Aynaoui|ma|FE|77|646376767275
5qol|Santiago Castro|ar|L|77|787764774374
5se5|Konstantinos Koulierakis|gr|B|76|664457657678
5jpm|Devyne Rensch|nl|IHBD|75|795970737466
5rco|Anass Salah-Eddine|ma|CH|75|784571777067
4j7f|Pierluigi Gollini|it|A|74|747271767474
5wez|Niccolò Pisilli|it|FG|74|696770757267
5y9r|Daniele Ghilardi|it|B|74|614249547673
4zxh|Devis Vásquez|co|A|72|726871757270
1myi|Robinio Vaz|fr|L|71|847056673166
5xhk|Jan Ziółkowski|pl|B|70|642846537169
1psb|Mattia Mannini|it|D|65|693552626247
1p13|Antonio Arena|it|L|63|626050612462
>ROM||wit
4v87|Manuela Giugliano|it|FEG|85|818083867274
5pzx|Giada Greggi|it|FE|83|847173857673
4v84|Martina Piemonte|it|L|78|757963754173
5af6|Valentina Bergamaschi|it|HCJ|78|847175757478
5nrt|Omorinsola Babajide|ng|JLHG|77|847772785077
5x6k|Frederikke Thøgersen|dk|DI|77|785171677569
5wvj|Alayah Pilgrim|ch|KLI|76|717573744868
1nlt|Shukurat Oladipo|ng|B|75|735765707770
1vns|Elisabetta Oliviero|it|C|75|742661677463
5fsd|Rachele Baldi|it|A|75|747573737473
5pzt|Alice Corelli|it|KLI|74|757468752265
5u51|Annalena Rieke|de|EF|74|516874696973
5wtf|Olivie Lukášová|cz|A|74|717170767175
1j8w|Maya Doms|us|FE|72|666570715862
1vo5|Bianca Vergani|it|CB|71|704157707163
5q1d|Marta Pandini|it|FIGK|69|725967705862
1q1b|Giulia Galli|it|JH|68|716660693554
1vnk|Sofia Jahnukainen|fi|L|67|696752692259
5q25|Valentina Soggiu|it|A|67|586667725870
1vo7|Ella Ottey|ca|JH|63|675761624358
1vvi|Magda Piekarska|pl|B|63|592543566464
5pfn|Winonah Heatley|au|D|63|672550516361
1k9b|Giada Cimò|it|D|61|662949555947
1q1f|Martina Cherubini|it|FE|58|635550604949
>xb|Al Hilal|sa
4t2d|Rúben Neves|pt|EFB|85|607587797880
4sq0|Sergej Milinković-Savić|rs|FEGL|84|617981807789
3jfl|*Karim Benzema|fr|L|82|698181813772
4b40|Kalidou Koulibaly|sn|B|82|724862668283
4i0t|Yassine Bounou|ma|A|82|808276868081
4zio|*Theo Hernández|fr|CH|82|897878827683
4ii2|Salem Al Dawsari|sa|HJ|80|867275835580
5eeq|Crysencio Summerville|nl|HKJI|78|897470823654
4pt7|Mohammed Kanno|sa|FEB|74|737273747076
59mf|Hassan Tombakti|sa|B|74|833659647674
1mby|Mohamed Kader Meïté|ci|L|72|677253682471
4ud4|Sultan Mandash|sa|IKJH|70|826363734864
4iqz|Mohammed Al Owais|sa|A|69|756156747562
4wj3|Ali Lajami|sa|B|69|764960606776
56oi|Nasser Al Dawsari|sa|FECH|69|706271696673
4xcr|Ali Al Bulayhi|sa|B|68|404243416576
5hsb|Muteb Al Harbi|sa|CHDF|68|935463685863
5990|Hamad Al Yami|sa|DIK|66|855659655861
5za0|Yusuf Akçiçek|tr|B|66|643650576574
5zrf|Saïmon Bouabré|fr|HGIJ|66|715763744152
5xwx|Mohammed Mahzari|sa|DFCI|65|784754586172
1kzj|Murad Hawsawi|sa|FEB|63|685464655767
1rzh|Sabri Dahal|sa|IHKJ|62|745354653255
5998|Mohammed Al Rubaie|sa|A|62|685760646858
5a3x|Nawaf Al Habashi|sa|HJL|62|835252643666
5sc0|Abdullah Al Anzi|sa|GHFC|58|715153582555
1rfm|Meshal Al Dawood|sa|B|53|542838415262
1s5m|Mohamed Al Sarnoukh|sa|D|53|583541495145
5xy7|Rayan Al Dawsari|sa|A|52|515050555151
>WOB||wde
4vex|Svenja Huth|de|IGFK|85|827584855867
5oiv|Janina Minge|de|EB|84|707980818081
5odc|Kessya Bussy|fr|JKHI|83|877977854358
5b72|Lena Lattwein|de|FE|82|697380827883
5off|Lara Prašnikar|si|LG|82|788074824479
5ipm|Sophia Kleinherne|de|B|81|794673738474
5oh8|Sarai Linder|de|DCIH|80|795271767776
5oim|Stina Johannes|de|A|80|788077787879
5sb8|Lou Bogaert|fr|CH|80|825171757769
5oir|Giovanna Hoffmann|de|L|79|797971774775
5oia|Katharina Piljić|de|FE|78|467277757473
5oip|Cora Zicai|de|JH|78|777674795166
56lz|Joelle Wedemeyer|de|DBI|76|733860647877
5ofa|Camilla Küver|de|B|76|695370627776
1msp|Ella Peddemors|nl|GFE|75|696771747166
5oh3|Martina Tufeković|de|A|75|757474767573
5u8y|Julia Landenberger|de|B|75|635560617673
1pax|Smilla Vallotto|ch|FG|73|686673736162
1unr|Lieske Carleer|nl|B|73|653752547472
5w2m|Mara Alber|de|HIJK|73|776369725466
5sl5|Thea Bjelde|no|DI|72|765667746954
5usa|Cecilie Fløe Nielsen|dk|L|71|727059704171
1mb2|Judit Pujols|es|CH|68|686064626656
1ou3|Anny Kerim-Lindland|no|L|64|766351632948
1qzu|Linnea Sælen|no|L|63|746356623664
1qzf|Ylvi Eisenbeiß|de|A|60|565860625659
1v2a|Weronika Arasniewicz|pl|GF|60|685458624350
1pav|Christina Schönwetter|at|A|58|555459615557
>WOB||de2
4w7z|Kamil Grabara|pl|A|81|827976858283
4fcf|*Maximilian Arnold|de|EF|79|628079767575
5o8p|Mohamed Amoura|dz|LJHG|79|878171864760
42yk|*Christian Eriksen|dk|GEF|77|607482765356
4sli|Timon Wellenreuther|de|A|76|777469767773
4wnm|Mattias Svanberg|se|FE|76|757074766673
512u|Joakim Mæhle|dk|CDHF|76|805669737275
55y4|Denis Vavro|sk|B|76|685958577681
4ypq|*Fabian Reese|de|HLIJ|75|837469734278
5mvl|Vinicius Souza|br|EF|75|655765687582
5r14|Saël Kumbedi|fr|DI|75|774568767062
4jrp|Yannick Gerhardt|de|FE|74|597072737074
4y4n|*Hauke Wahl|de|B|74|583256647576
56c6|Moritz Jenz|de|B|74|682950557480
5scd|Aaron Zehnter|de|CHJ|74|746874726863
55c1|Elvis Rexhbeçaj|xk|FEG|73|596770736874
5h43|Alexander Bernhardsson|se|ILGK|73|857265734971
52id|Robert Glatzel|de|L|72|587251663076
57h1|Fraser Hornby|gb-sct|LG|72|667163622577
5egr|Aster Vranckx|be|FE|72|486570747070
5hqx|Kilian Fischer|de|DB|72|833864676670
5k8y|Bence Dárdai|hu|GFE|72|646269754458
5tam|Muhammed Damar|de|GHFJ|72|606671743861
5xga|Jonas Adjetey|gh|B|70|682347507169
1lrz|Kento Shiogai|jp|L|69|846955702261
4a91|Pavao Pervan|at|A|69|697064706965
56fx|Rogério|br|CHJ|69|615368746950
5nic|Alessio Besio|ch|LG|67|716656653167
1rs7|Cleiton|br|B|66|583440476769
1jh5|Mathys Angély|fr|BE|61|443048566263
1rf6|Pharell Hensel|de|FEG|61|635364625255
1ne0|Eryk Grzywacz|pl|EBF|60|604558615760
1ru7|Trevor Benedict|de|JH|60|685854613149
1or3|Jakub Zieliński|pl|A|59|605360606059
>xc|San Diego Wave|wus
4vfd|Kenza Dali|fr|EF|85|757984868078
4vr4|Sandra Paños|es|A|82|817874818180
5hlr|Perle Morroni|fr|CH|82|844676797856
5mey|Catarina Macario|us|GLFE|82|808279865772
1pr0|Dudinha|br|HJ|81|717378814152
55z3|Ludmila|br|LG|80|877771813881
5ogt|Gia Corley|us|GFE|79|657176796361
5qaw|Didi Haračić|ba|A|79|787773797880
5qbe|Kristen McNabb|us|B|78|774972748069
1j8i|Kennedy Wesley|us|B|77|484863657970
1jep|Kimmi Ascanio|us|FEIK|77|696668787158
1s2d|Mimi Van Zanten|jm|DI|77|733962677559
4vgl|Adriana Leon|ca|LH|77|807869803650
5oec|Laurina Fazer|fr|EF|77|847173847263
1s2a|Lia Godfrey|us|GF|76|736769775556
53yk|Gabi Portilho|br|KHIJ|73|786367743457
5yg7|Melanie Barcenas|us|IK|72|686467775061
1n1i|Trinity Armstrong|us|B|70|634253627165
5q7d|Kiki Pickett|us|DCE|70|485868717245
1mt5|Brooklyn Courtnall|us|B|69|634151626964
1sgf|Luisa Agudelo|co|A|67|656762676565
1mhb|Trinity Byars|us|L|66|666455673762
1o3s|Jordan Fusco|us|FE|62|675455614971
1o3r|Nya Harrison|us|D|60|562851526059
1mfb|Laila Harbert|gb-eng|FE|58|585053605051
>ATH||es
4y51|*Unai Simón|es|A|85|848176858482
4jqy|Aymeric Laporte|es|B|84|535276708579
5hxg|*Nico Williams|es|JH|84|937779863767
58sj|Sancet|es|GFLE|82|758080846981
5bs6|Vivian|es|BD|82|765061688283
4mtl|Iñaki Williams|gh|KLI|80|927974774783
4vvy|Yeray|es|B|80|644973668275
3xlk|Yuri Berchiche|es|CH|79|776875747781
4eat|Ruiz de Galarreta|es|EF|79|506579807570
4trl|Berenguer|es|KHGI|79|817877806768
5zqs|Jauregizar|es|FE|79|757276777880
4yds|Guruzeta|es|L|78|717873785279
5k90|Aitor Paredes|es|B|78|644253577977
5nep|Beñat Prados|es|EFB|77|676271757675
54vy|Areso|es|DI|76|804571747077
55zt|Gorosabel|es|D|76|765170727468
5fbe|Robert Navarro|es|KIJH|76|847170784566
5zaq|Hugo Rincón|es|DIK|75|836469726975
5tc6|Álvaro Djaló|es|KJLI|74|876869775054
1ia0|Adama Boiro|sn|CHJ|73|775966707074
1m2n|Peio Canales|es|GF|73|687172726473
1oly|Rego|es|EF|73|615565677375
5au8|Unai Vencedor|es|EF|72|606873736772
1ndd|Maroan|ma|L|71|687158673382
5k66|Nico Serrano|es|JHIK|71|826464772754
1pzq|Gerenabarrena|es|FE|70|715767706369
5ytk|Egiluz|es|B|70|534046457173
5t4q|Álex Padilla|mx|A|69|716863717168
1rd8|Selton|es|GFE|66|655259675243
1pem|Mikel Santos|es|A|63|656460636566
1qzp|Iker Monreal|es|BC|63|652847486363
5thl|Johaneko|fr|DCH|61|693252575652
>ATH||wes
5u1g|Adriana Nanclares|es|A|80|807770818079
5u17|Maddi Torre|es|B|79|595676698274
1k3l|Eunate Astralaga|es|A|78|787678777877
5tz1|Ane Elexpuru|es|DIBK|78|856875777464
5tty|Ane Azkona|es|LKI|77|807770784972
5tvs|Leire Baños|es|EFBG|77|627072717575
5tzb|Clara Pinedo|es|GFHE|77|817676766369
1lx1|Daniela Agote|es|HKJI|76|856968793771
5tyv|Landaluze|es|BD|76|643365617871
5tz0|Bibiane Schulze Solano|de|B|75|583569627674
5tz5|Irene Oguiza|es|EF|75|525964697876
5tzd|Sara Ortega|es|HFIC|73|786869745563
5tze|Jone Amezaga|es|LJH|71|867465744258
1lpe|Maite Valero|es|FE|70|665664676165
1lx2|Maitane Vilariño|es|KID|70|706065716261
5wn6|Ane Campos|es|LJH|70|786961704061
5z0b|Eider Arana|es|BCHJ|69|605066636876
5u31|Garazi Fácila|es|CBH|68|744568676766
1s7x|Ziara Vega|es|A|67|696770686962
5xb1|Patri Zugasti|es|LJGH|66|536964683265
5tz2|Amaia Martínez|es|BFDG|65|593658516668
1shw|Ane Bordagaray|es|B|63|584056566464
5wn5|Irati Martín|es|L|63|606352633843
1kts|Amaia Iribarren|es|FGE|62|635462595673
1ki7|Marina Artero|es|BFEG|61|634248516556
1nwp|Elene Gurtubay|es|GF|61|684858594274
>xd|Chicago Stars FC|wus
4z2h|Mallory Swanson|us|HLJG|85|848082834258
4zwe|Leila Ouahabi|es|CH|82|715274748273
4un3|Alyssa Naeher|us|A|80|798083767986
4wes|Maitane|es|EF|79|696877737882
5b58|Julia Grosso|ca|FGE|78|756778797058
5q9l|Katie Atkinson|us|A|78|777773797778
5q80|Sam Staab|us|B|77|535268647877
5azc|Jordyn Huitema|ca|L|76|777266724262
5q6t|Natalia Kuikka|fi|DCBE|76|765370747580
5tyy|Valdezate|es|BE|76|745061657675
5q8m|Ryan Connaughton|us|HC|74|716773754872
5wwy|Anna Gasper|de|FEK|74|756174746463
5q7e|Brianna Pinto|us|LFE|73|846972776362
5qat|Simone Charley|us|LI|73|667570704269
5q8i|Michelle Alozie|ng|DI|72|766870736571
5se7|Jenna Bike|us|DI|71|756168726761
1i8x|Jameese Joseph|us|ILK|70|716768704669
1i91|Bea Franklin|us|FEB|70|696266686775
1n1g|Manaka Hayashi|jp|FE|70|686466695864
1j6k|Nádia Gomes|pt|HC|69|686864714466
5rnn|Taylor Wood|us|CD|69|475969686872
1mm8|Halle Mackiewicz|us|A|68|676664686766
1sdc|Tessa Dellarose|us|CH|67|705360716266
1s9e|Elise Evans|us|B|66|532542496570
1sde|Emma Egizii|us|FE|64|745760675360
1n8e|Micayla Johnson|us|L|62|695956673557
>xe|Galatasaray|tr
4z8l|*Victor Osimhen|ng|L|85|898465785186
4st3|Lucas Torreira|uy|EF|81|727278757876
4qd5|Davinson Sánchez|co|B|80|815762728086
4roc|*Leroy Sané|de|IHKJ|80|847978832965
4um4|Uğurcan Çakır|tr|A|80|807681828080
5n39|Barış Alper Yılmaz|tr|HILJ|80|937572806986
5srv|Gabriel Sara|br|FEG|80|797583816876
4xe9|Abdülkerim Bardakcı|tr|B|79|555070697985
553o|Yunus Akgün|tr|GIHK|79|857575814658
408u|*İlkay Gündoğan|de|FEG|78|527780776964
4k7f|Mario Lemina|ga|EFB|78|736774747884
50or|Roland Sallai|hu|DI|78|807072767577
5f2a|Wilfried Singo|ci|BD|78|826168747784
5id8|Lesley Ugochukwu|fr|EFG|76|656270727476
5eo5|Ismail Jakobs|sn|CH|75|895864747175
5kfe|Evren Eren Elmalı|tr|CH|75|835872726978
51u2|Victor Nelsson|dk|B|74|534359657576
4gby|Kaan Ayhan|tr|EBD|73|516373677471
4jic|Günay Güvenç|tr|A|72|727274727270
5mmn|Kazımcan Karataş|tr|CH|67|755759656271
5t9n|Jankat Yılmaz|tr|A|66|666560686665
1i7h|Arda Ünyay|tr|BD|65|702954606371
1ob4|Renato Nhaga|gw|FE|64|764656685860
1sm9|Can Armando Güner|ar|KJIH|64|716162673151
5ymw|Eyüp Aydın|tr|EF|64|655465666066
1mk4|Berat Luş|tr|JH|62|805656662649
>xf|FC Twente|wnl
55qi|Jill Roord|nl|FG|85|758385846574
1uny|Jaimy Ravensbergen|nl|L|79|758065753373
1unz|Eva Oude Elberink|nl|HCFJ|74|837270735864
1uq3|Danique van Ginkel|nl|EBF|74|696569707469
5m0c|Diede Lemey|be|A|73|727173757274
1unv|Lynn Groenewegen|nl|EBF|72|676368707363
1vnn|Karlijn Woons|nl|B|72|653754597468
50g5|Inessa Naberman|nl|FE|72|727073736566
1uns|Leonie Carpay|nl|DI|71|745666666963
1uo4|Fenna Meijer|nl|B|71|674858627269
5wx6|Nikita Tromp|nl|LG|70|696962694264
58gd|Marthe Munsterman|nl|FE|69|725871695964
5m08|Ella Van Kerkhoven|be|L|69|717058692758
1uo0|Katelyn Hendriks|nl|IHGK|68|766865684559
1unu|Imre van der Vegt|nl|CD|67|694360536758
1uo1|Rose Ivens|nl|HLJG|66|766263664056
1uo5|Moon Biegel Esteves|nl|A|65|646567676464
1unq|Fiene Bussman|nl|A|63|626365646261
1unx|Anne Gelevert|nl|HFCE|63|745762655857
1unt|Maud Koster|nl|B|62|673847556356
1vno|Juul Oudenampsen|nl|CH|61|735757585849
1vnp|Jette Wiefferink|nl|D|59|714653505754
1vv3|Senna Brand|nl|L|59|715944572754
1vnr|Tess Doeschot|nl|A|58|585756605857
1vnq|Cornelia Los|au|B|57|583339475857
>xf|FC Twente|nl
4sll|*Wout Weghorst|nl|L|77|547861625785
4a6x|Lars Unnerstall|de|A|76|767565797676
5mef|Bart van Rooij|nl|DF|76|875168716977
4w53|Joël Drommel|nl|A|74|747275767474
5eqn|Ramiz Zerrouki|dz|EF|74|566671736879
5ka3|Daan Rots|nl|KI|73|786969754064
1imp|Sondre Ørjasæter|no|JH|72|796266773162
4gum|Robin Pröpper|nl|B|72|475160557474
52he|Sam Lammers|nl|LG|72|637067763668
3h94|Remko Pasveer|nl|A|71|667678626678
59ay|Thomas van den Belt|nl|FE|71|566769686568
5jyz|Mees Hilgers|id|B|71|724354607173
1nqf|Ruud Nijstad|nl|B|70|674957677072
4x5l|Marko Pjaca|hr|JLHG|70|646967743961
5k7q|Mathias Kjølø|no|EF|70|465668686562
5y2v|Stav Lemkin|il|B|70|693753506977
5w4v|Kristian Hlynsson|is|GFE|69|626364724161
4syr|Arno Verschueren|be|GFE|68|686663666666
5grm|Naci Ünüvar|tr|HGJ|68|656169733841
5i7r|Taylor Booth|us|KJIH|68|756265705354
5kd5|Max Bruns|nl|B|68|624361626871
5wii|Younes Taha|ma|GIHL|68|797065713762
5t60|Aske Adelgaard|dk|C|67|723555656365
5y5i|Gijs Besselink|nl|EF|65|525158616266
5yhc|Daouda Weidmann|fr|FE|65|705765675853
5wch|Filip Erik Thorvaldsen|no|IHLK|64|845755673049
54p7|Issam El Maach|ma|A|63|646064656462
1p9i|Guilherme Peixoto|pt|D|62|743453625859
5xq7|Krzysztof Kurowski|pl|CH|62|745159625557
1iff|Lucas Vennegoor of Hess.|nl|L|61|585942582466
1ob8|Yannick Gerritsen|nl|A|57|555659605559
>TOT||en
5614|*Sandro Tonali|it|EF|85|797482808184
57y0|Pedro Porro|es|DI|83|767382797875
4qah|James Maddison|gb-eng|FG|82|658186845753
52hm|Marcos Senesi|ar|B|82|584373718380
595v|Mohammed Kudus|gh|IKLG|81|887674866074
59br|*Xavi Simons|nl|GHJL|81|757679846166
5aw2|Dejan Kulusevski|se|FKGI|81|697983846370
5jrw|Jan Paul van Hecke|nl|B|81|544775708280
5o1x|Micky van de Ven|nl|BC|81|906065728081
4mvf|*Andrew Robertson|gb-sct|CH|80|726278767773
5szt|Mateus Fernandes|pt|FGE|80|677379807573
4u0z|Dominic Solanke|gb-eng|L|79|707966764275
4vkf|Rodrigo Bentancur|uy|EF|79|596877767872
53mp|*Kevin Danso|at|B|79|693257627881
5kan|Destiny Udogie|it|CH|79|886473777575
5kik|Pape Matar Sarr|sn|FE|79|666677797874
4yyv|Richarlison|br|LJH|78|717872785376
53t4|Conor Gallagher|gb-eng|FEG|78|687377767879
5r45|*Mathys Tel|fr|HJLG|78|868070792964
5ss3|Wilson Odobert|fr|HJIK|78|867372803051
5ula|Lucas Bergvall|se|FGE|78|746877787271
1krw|Antonín Kinský|cz|A|77|777676787776
4q2f|Martin Dúbravka|sk|A|77|777676777777
5shs|Archie Gray|gb-eng|EBDF|77|686173757572
1jof|Mikey Moore|gb-eng|JHGF|74|766872773554
4ew3|Ben Davies|gb-wls|B|74|525870707567
5o8u|Kota Takai|jp|B|72|633255627270
1sc5|Souza|br|CH|70|784565706662
52jc|Brandon Austin|gb-eng|A|67|696564666965
5yxp|Jamie Donley|gb-nir|GF|67|666366673760
1lri|George Abbott|gb-eng|FEG|66|726264666063
5lep|Dane Scarlett|gb-eng|LJH|65|756352662363
1jrw|Tyrese Hall|jm|GFHJ|64|735861665861
1s2c|Oliver Irow|gb-eng|HILJ|64|736160653656
1mgq|Callum Olusesi|gb-eng|FGE|62|705962665657
1r6z|Jun'ai Byfield|gb-eng|B|62|673243506165
5zd9|Alfie Dorrington|gb-eng|B|62|623052536167
>TOT||wen
5ojo|Alice Sombath|fr|BDF|80|703764668272
5pyz|Amanda Nildén|se|CE|79|835273727475
5us9|Olivia Holdt|dk|GHFJ|79|747372785772
5vx0|Clare Hunt|au|B|79|614561648076
1p9u|Tōko Koga|jp|B|78|603458668172
5ofq|Shekiera Martinez|de|LG|78|837669804473
5ony|Drew Spence|jm|EF|78|357275747580
5ooa|Jessica Naz|gb-eng|LIHG|78|837769824367
5ooq|Kirsty Hanson|gb-sct|LHJG|78|817973785576
5mii|Maite Oroz|es|FE|77|696875816366
5ppi|Eveliina Summanen|fi|EF|77|486975757581
58bk|Victoria Pelova|nl|FE|76|757174786659
5osg|Caitlin Dijkstra|nl|B|76|593057477773
58be|Lize Kop|nl|A|74|746871747476
1mfh|Cathinka Tandberg|no|L|73|717557703873
5nvt|Julie Blakstad|no|CHJ|73|796664716963
5zyl|Matilda Vinberg|se|HIJK|73|627169715867
1mfi|Signe Gaupset|no|FG|72|747371755569
1p4j|Selma Panengstuen|no|A|70|676869726770
5yha|Olga Ahtinen|fi|FE|70|536062695762
1m0i|Anna Csiki|hu|FE|68|676166705863
1s1f|Matilda Nildén|se|IHKJ|68|646563703052
1loi|Ella Morris|gb-eng|D|67|634263626558
1nuv|Hanna Wijk|se|DI|65|643056566345
5xiu|Lenna Gunning-Williams|gb-eng|LI|64|626550651947
1k02|Araya Dennis|gb-eng|LI|62|556352622560
>VFB||de
58eo|*Deniz Undav|de|LG|85|678676833381
4vnj|*Maximilian Mittelstädt|de|CH|83|766379788074
5dn3|*Angelo Stiller|de|EF|83|595984847672
54oc|Julian Chabot|de|B|81|503852568385
54c4|*Ermedin Demirović|ba|L|80|678273784278
56o5|Chris Führich|de|HGJF|78|867272825158
5esg|*Jamie Leweling|de|IHGK|78|837368814676
5iow|Bilal El Khannouss|ma|GHFJ|78|816676833856
4wdv|Grischa Prömel|de|FE|77|657572747579
54hk|*Atakan Karazor|tr|EF|76|453663687773
5eb9|Ramon Hendriks|nl|BCH|76|823359667776
5icx|Tiago Tomás|pt|HLJG|76|857467793968
576y|*Josha Vagnoman|de|DI|75|856169736982
5l26|Lorenz Assignon|fr|DI|75|765364737372
5sqs|Dženan Pejčinović|de|L|75|767559733173
5z3w|Finn Jeltsch|de|B|75|723860657573
1lww|Chema|es|EF|74|624767697369
53xn|Nikolas Nartey|dk|GFCH|74|736171786974
5sox|Badredine Bouanani|dz|IKGL|74|716873773358
540c|Dan-Axel Zagadou|fr|B|73|463457507372
5y3u|Leo Sauer|sk|JH|73|886466764063
5prx|Luca Jaquez|ch|B|72|714253637273
5t6y|Dennis Seimen|de|A|72|726875767267
4sj7|Fabian Bredlow|de|A|71|716766747168
5av4|Leonidas Stergiou|ch|DBE|71|784259677074
5ndh|Ameen Al Dakhil|be|B|71|772751617171
517u|Marius Funk|de|A|68|686862676868
5jqo|Stefan Drljača|de|A|66|686255716864
5v5v|Justin Diehl|de|HIJK|66|886555702244
5yb2|Jeremy Arévalo Mera|ec|LG|66|736752652460
1ks1|Jarzinho Malanga|de|HGJF|65|725759672659
1mpj|Mirza Ćatović|rs|EF|64|474657616070
1p6s|Lazar Jovanović|rs|IHK|64|755657702846
1v55|Ertugrul Yigit|de|FEG|58|684755595361
>VFB||wde
5oed|Maxi Rall|de|DI|76|706774747575
5ogq|Chantal Hagel|de|FE|76|497074747280
5oh5|Nicole Billa|at|L|76|787569754279
5oje|Adriana Achcińska|pl|FEG|76|406568716972
4v7z|Laura Giuliani|it|A|75|717474777177
5ois|Greta Stegemann|de|BDE|75|454963637680
5m8a|Fabienne Dongus|de|FEB|74|616571727577
5ofe|Janina Hechler|de|B|74|814967667477
5of7|Verena Wieder|de|HLJ|73|777170724770
5ojm|Jana Beuschlein|de|ILKG|73|726870715177
5ojz|Yuka Hirano|jp|CH|72|756070706851
5xqu|Kiara Beck|de|A|72|706967747071
5oki|Reena Wichmann|de|HICD|71|666471706670
5q0o|Tamar Dongus|de|B|71|704156617271
1ugy|Dafina Redzepi|al|GF|70|656970714952
1uh7|Julia Glaser|ch|L|70|706759712961
1uh8|Rosa Rückert|de|L|70|727060672963
1ugt|Linette Hofmann|de|B|68|694152567064
1uh5|Leonie Schetter|de|FE|68|666066696457
5ztb|Julia Mickenhagen|de|CH|68|686164646658
1ugu|Lenelotte Müller|de|B|67|674054596960
1ugv|Katharina Schäfer|de|BC|67|653750576963
5xm7|Eve Boettcher|de|A|67|666565686666
1uha|Haruka Osawa|jp|L|66|776557712850
1lxu|Luzie Zähringer|de|B|65|613247536562
1v31|Mira Arouna|de|L|65|786549612760
1v32|Katana Norman|us|CH|64|764760566153
1uh1|Muriel Dürr|de|FE|62|695661636251
>xg|Paris FC|wfr
59kx|Clara Mateo|fr|LIGK|85|878580855677
5odd|Mylène Chavas|fr|A|82|807976848081
5xll|Melween N'Dongala|fr|DI|81|834067788075
56dm|Théa Greboval|fr|B|80|596072658182
5lsa|Évelyne Viens|ca|L|80|817962802863
5og3|Daphné Corboz|fr|EF|80|697579827579
5s6r|Anaële Le Moguédec|fr|FGE|80|886877826570
1pd8|Mariam Toloba|be|L|77|747755772158
5xjx|Klaudia Jedlińska|pl|IHKJ|77|836973784855
5ofz|Célina Ould Hocine|fr|BDE|76|585365687873
5xmm|Kaja Korošec|si|EF|76|677571767379
5t8m|Fiona Liaigre|fr|DCIH|74|764663677269
5xdw|Océane Picard|fr|FGE|74|666874775069
5s6x|Hillary Diaz|fr|BEF|72|755364627275
5xv7|Maeline Mendy|fr|GF|72|846468724970
1psd|Manoly Baquerizo|ec|CH|71|755451706875
1vo3|Aurélie Reynders|be|HJ|70|756367693356
5w0y|Sheika Scott|cr|GF|70|616362764653
5oei|Hawa Sangaré|fr|L|67|786758673163
1vbn|Saki Ishizaka|jp|C|65|713357626054
1jm6|Kenza Roche-Dufour|fr|HFJE|64|654961693241
1ojj|Kinga Seweryn|pl|A|64|636463626366
1jl6|Kadidia Traoré|fr|IK|63|665260623642
5y33|Hajar Saïd|ma|BE|63|634655616361
1npo|Karla Torres|co|L|62|646158674154
1pw1|Rafaela Mendonça|pt|A|60|605755616058
1r6a|Sharlie Yerro|fr|FE|60|325356625145
>xg|Paris FC|fr
41sf|*Kevin Trapp|de|A|78|787770817877
4xhg|Pierre Lees-Melou|fr|EF|77|567177767270
5dsy|Lassine Sinayoko|ml|LJGH|77|767868764377
5ie6|Ilan Kebbal|dz|IKGF|77|767374822453
4nas|Moses Simon|ng|HJ|76|877169803662
5pbn|Pablo Pagis|fr|GHFJ|76|687873783261
4pl9|Hamari Traoré|ml|DE|75|705772747472
4sv2|Maxime Lopez|fr|FEG|75|606877796454
5110|Jonathan Ikoné|fr|IK|75|796772803556
5as0|Moustapha Mbow|sn|B|75|703654607478
5rp9|Diego Coppola|it|B|75|604058607677
1o8m|Rudy Matondo|fr|FE|74|746168776575
5gyq|Obed Nkambadio|fr|A|74|747167797472
1i0s|Nhoa Sangui|fr|CFHE|73|774563706964
5i3f|Jean-Philippe Krasso|ci|LG|73|637264722170
5w8u|Otávio|br|B|73|724253617279
5x9q|Adama Camara|fr|FDEI|73|736369747070
5pa1|Luca Koleosho|it|HIJK|72|906563753051
1n88|Patrick Zabi|ci|FE|71|796466736177
534j|Thibault De Smet|be|CH|71|655264666771
5bq5|Samir Chergui|dz|BD|71|464364657266
4wiu|Vincent Marchetti|fr|FE|70|585769696771
5uc7|Tuomas Ollila|fi|CH|68|785764636366
1v8o|Emmanuel Mbemba|fr|CB|65|673253536761
5pel|Yoan Koré|fr|BD|65|573656576368
5yq3|Omar Sissoko|fr|L|61|656048672152
>xh|Brighton|wen
5ab5|Chiamaka Nnadozie|ng|A|85|878080888784
4vcn|Fran Kirby|gb-eng|GKFI|81|838177824261
5ons|Lia Wälti|ch|EFG|81|806276808076
5tjk|Jelena Čanković|rs|FE|80|717976826271
5u1c|Manuela Vanegas|co|B|80|786173718080
5b7h|Moeka Minami|jp|B|79|605658708177
5wwj|Kiko Seike|jp|IK|78|757376785967
1kul|Nadia Krezyman|pl|HIJK|77|895771724364
5xm6|Madison Haley|us|LKJI|77|777465733568
5op8|Maisie Symonds|gb-eng|FE|75|666770746871
5p0p|Marisa Olislagers|nl|CHJ|75|655769687368
5p4q|Maelys Mpome|fr|BDE|75|653764677669
5po7|Gabrielle George|gb-eng|CBH|75|575769677879
1n6d|Caitlin Hayes|ie|B|74|584050637569
5p0b|Charlize Rule|au|DE|74|775562677363
1lo2|Marit Auée|nl|DBE|66|572353566755
1vqj|Emily Murphy|ie|L|66|736753652859
1i8w|Melina Loeck|de|A|65|635963676368
1lo3|Rebecca Rayner|gb-eng|GF|64|586058633554
1lnt|Aisha Masaka|tz|L|63|616452631846
1qth|Fuka Tsunoda|jp|FE|63|655758645461
1vn8|Sophie Peskett|gb-eng|IK|63|685759623153
5ppa|Hannah Poulter|gb-eng|A|63|596359605962
1s4o|Olaug Tvedten|no|GHFJ|61|526163583647
5uv1|Emilie Joramo|no|FE|61|625258605257
5oo7|Eleanor Heeps|gb-eng|A|60|596056615957
>xh|Brighton|en
5h71|Kaoru Mitoma|jp|HJ|81|837676865763
5jgi|Bart Verbruggen|nl|A|81|807781848081
5wc8|Luka Vušković|hr|B|81|546262658382
51g0|Ferdi Kadıoğlu|tr|CDF|80|796876807667
5tq0|Yankuba Minteh|gm|IHKJ|80|937273845757
5u9g|Carlos Baleba|cm|EF|80|747076797878
4371|*Pascal Groß|de|EF|79|377484787171
5byx|Mats Wieffer|nl|DEFI|79|676776757876
5im0|Yasin Ayari|se|EF|79|697677807464
4u9z|Olivier Boscagli|fr|B|78|605375757873
5e1j|Maxim De Cuyper|be|CH|78|767380777372
5rry|Diego Gómez|py|FGIE|78|707676777376
4a97|Lewis Dunk|gb-eng|B|77|365266647879
55r2|Matt O'Riley|dk|GFE|77|617779766769
59j9|Georginio Rutter|fr|GL|77|757575796171
5xyb|Jack Hinshelwood|gb-eng|EGDF|77|667176767472
1kdq|Promise David|ca|L|76|717960672985
54ow|Pascal Struijk|nl|B|76|604661647679
56ep|Igor Julio|br|BC|75|624261577579
5eee|!Costinha|pt|DI|75|786572747077
5kbc|Evan Ferguson|ie|LG|74|687560712172
1l0d|Charalampos Kostoulas|gr|L|73|797261744172
41pg|Jason Steele|gb-eng|A|73|747278727473
5vyj|Stefanos Tzimas|gr|L|73|757256703170
5di3|Michael Svoboda|at|B|72|564753557183
5vtg|Ibrahim Osman|gh|HIJK|72|916463762857
5nmy|Eíran Cashin|ie|BC|71|554356597077
1int|Malick Yalcouyé|ci|FIGK|70|816167726567
5tof|Amario Cozier-Duberry|gb-eng|IK|69|826562723753
1pyy|Zadok Yohanna|ng|IKGF|67|846358704058
5yg2|Kamari Doyle|gb-eng|GILF|65|606367665160
5uji|Mark O'Mahony|ie|L|63|756454603972
57yc|Tom McGill|ca|A|62|626063636261
5y4o|Caylan Vickers|gb-eng|LIHG|62|785855693655
>xi|Al Nassr|sa
g1t|*Cristiano Ronaldo|pt|L|84|678875783375
4dt9|Iñigo Martínez|es|BC|83|705672678283
4km9|*Kingsley Coman|fr|IHKJ|83|877579873064
572k|*João Félix|pt|GLJH|83|818179844571
4h1u|*Sadio Mané|sn|HILJ|82|818178854475
585q|Mohamed Simakan|fr|BD|82|784366708383
1kre|Bento|br|A|80|807178838081
5h72|Samú Costa|pt|EF|78|636669707780
5uil|Ângelo|br|FHIE|76|856674826363
563x|Abdulelah Al Amri|sa|B|73|683653517181
4zdp|Sultan Al Ghannam|sa|DI|71|836071726270
5gil|Nawaf Boushal|sa|CDHI|71|844558686674
5h1k|Nawaf Al Aqidi|sa|A|71|746873737465
5fk0|Ayman Yahya|sa|CIHK|70|856261696569
53fd|Abdullah Al Khaibari|sa|EF|69|734362646674
56wf|Abdullah Al Hamdan|sa|LGJF|66|746565624169
57e7|Ali Al Hassan|sa|EF|65|695359646071
5hel|Nader Al Sharari|sa|BDE|65|712548476473
5kvr|Saad Al Nasser|sa|CHFJ|64|835756665669
5sc1|Salem Al Najdi|sa|C|62|683548576161
1sis|Haydeer Abdulkareem|iq|FE|61|655761585766
50ix|Sami Al Najai|sa|GIHF|61|645959655464
59fi|Raghid Al Najjar|sa|A|61|645758616459
1pc6|Abdulmalik Al Jaber|sa|FE|59|585058604759
5h1l|Mohammed Marran|sa|LI|58|635741562055
5uik|Majed Qasheesh|sa|CHJ|56|762640525048
1lum|Saad Haqawi|sa|L|55|795141552961
1luh|Rakan Al Ghamdi|sa|GF|54|694453564654
1m0z|Mubarak Al Buainain|sa|A|51|485047534850
1m8g|Bassam Hazazi|sa|FE|51|544048484452
>xj|Club Brugge|be
3t3n|*Yann Sommer|ch|A|84|808283858084
4afv|Hans Vanaken|be|GFE|81|368085786079
4jqk|Brandon Mechele|be|B|78|394057598179
1qfn|Jan Virgili|es|JHIK|76|866769793951
5r9f|Joel Ordoñez|ec|B|76|722655577580
5pxr|Nicolò Tresoldi|de|L|75|787256742271
5y2a|Carlos Forbs|pt|IKJH|75|927167753865
1j0p|Joaquin Seys|be|CDHI|74|815470726868
5o5f|Freddie Potts|gb-eng|EF|73|655871707071
5odh|Félix Lemaréchal|fr|GFE|73|646773756368
5w8b|Romeo Vermant|be|L|73|797158711969
4ssd|Gustaf Nilsson|se|L|72|697358623280
5lfq|Lee Han Beom|kr|B|72|683557627275
5w8a|Kyriani Sabbe|be|DCIH|72|756269716671
53tn|Hugo Vetlesen|no|EKFI|71|826669766672
4rhz|Nordin Jackers|be|A|70|696966716972
5kaq|Hugo Siquet|be|IDK|70|746273686468
5tt9|Jorne Spileers|be|BDF|70|723158586974
5x5s|Mamadou Diakhon|sn|HJ|70|826363743263
1iwf|Cheveyo Tsawa|ch|FGIE|66|635265656560
5r9m|Lynnt Audoor|be|EF|66|645465706166
5yw3|Alejandro Granados|es|FGE|66|676169675152
1lez|Matteo Dams|be|CBH|65|725054596171
1ldo|Andre Garcia|gb-eng|CJH|63|865557675557
1sax|Tian Nai Koren|si|GF|63|715762683541
5z1k|Argus Vanden Driessche|be|A|63|645955696464
5z9v|Axl De Corte|be|A|62|666059636662
1mb9|Andrej Vasović|ch|L|61|566542562052
1irj|Bi Abdoul Kader Yameogo|ci|B|60|642639406262
1v9w|Gianluca Okon-Engstler|it|EF|60|573959575458
>xk|Chicago Fire FC|us
41hd|*Robert Lewandowski|pl|L|84|678579804480
4m8j|Philip Zinckernagel|dk|KIJH|77|827475775067
4tod|Jonathan Bamba|ci|JHGF|75|837271763967
4ppr|Anton Salétros|se|FE|73|646675716673
4w60|Robin Lod|fi|FGIK|73|707174755976
1ric|Mbekezeli Mbokazi|za|B|72|646451567278
53nc|Jack Elliott|gb-eng|B|71|492448527085
5ldi|Chris Brady|us|A|71|747262727467
5mha|André Franco|pt|IGFK|69|576869734157
559x|Maren Haile-Selassie|ch|IHLK|68|835961694262
5asu|Andrew Gutman|us|CHJ|68|795360656471
5hhw|Joel Waterman|ca|BDEF|67|434257506773
5pi6|Samuel Rogers|us|B|65|654251606177
5v2m|Jonathan Dean|us|DCIH|65|723757606159
1nsm|Leonardo Barroso|pt|DI|64|745353636059
5gyx|Mauricio Pineda|us|EFBG|64|503148586470
57a2|Chris Mueller|us|HIJK|62|746156642559
5t57|Sergio Oregel|us|FE|62|505061664743
5ztl|Josh Cohen|us|A|62|606163606060
5kjv|Jeff Gal|us|A|61|605863626062
1s8r|Puso Dithejane|za|KI|57|785147603856
1qtt|Viktor Radojević|rs|C|56|602539495457
1oca|Christopher Cupps|us|B|55|602832475560
1nru|Dean Boltz|us|L|53|615238502355
5saw|David Poreba|us|FGE|53|594052534962
>TSG||de
45gi|*Oliver Baumann|de|A|84|858180848581
4mxu|*Andrej Kramarić|hr|GLF|81|678378843372
58mu|Vladimír Coufal|cz|DI|80|735774747778
5ox5|*Fisnik Asllani|xk|LG|79|658065782976
5xpl|Leon Avdullahu|xk|EF|79|696179787275
553m|Ozan Kabak|tr|B|78|683759667680
58b6|Wouter Burger|nl|FE|78|716877757683
5gfa|Patrick Wimmer|at|HGJC|77|806971814972
5hys|Tim Lemperle|de|LKI|77|817567764076
5aai|Adam Hložek|cz|LIGK|76|767772773078
5jwi|Albian Hajdari|xk|BC|76|603256557779
5myp|Alexander Prass|at|CHFJ|76|756774767176
5xgm|Robin Hranáč|cz|B|76|703852537678
1lrr|Arthur Chaves|br|B|75|813752547676
4zmt|Bernardo|br|CB|75|665363687576
4zop|Koki Machida|jp|B|75|724060567577
59pj|Valentin Gendrey|fr|DI|74|743760677272
5r6g|Adam Daghim|dk|ILKG|74|926764745172
5w2a|Mats Rots|nl|CF|74|806071736775
1l1d|Nathan De Cat|be|EF|71|585067676868
51qe|Dennis Geiger|de|EF|71|555372766356
5qme|Bambasé Conté|de|GL|70|756464723461
1mdi|Alessandro Vogt|ch|L|69|687047642573
1pwa|Cajetan Lenz|de|EF|69|605464656771
5zp2|Max Moerstedt|de|L|69|646750633063
5ism|Luca Philipp|de|A|68|686464706869
1ke9|Sean Dulić|de|B|66|732547566476
1jhx|Luis Engelns|de|FE|65|595362655961
1kds|Lúkas Petersson|is|A|65|706059697064
1sh2|Natnael Abraha|de|DBI|59|632648495857
1qzl|Tristan Spranger|de|B|57|642634405761
>TSG||wde
5ogz|Laura Dick|de|A|80|797776827978
5p0n|Lisa Doorn|nl|B|77|535661607777
5ojc|Svenja Fölmli|ch|L|76|777470755367
5w2n|Vanessa Diehm|de|BEF|76|676068727871
5ogs|Franziska Harsch|de|FE|74|616469717180
5udt|Lisann Kaut|de|CHJ|74|713757577361
5m1z|Lisa Lichtfus|be|A|73|697568766971
1pcv|Wiëlle Douma|nl|B|72|724756607470
1qbm|Valesca Ampoorter|be|FE|72|636471707059
5wx9|Jonna van de Velde|nl|CEF|72|736067706966
1pcw|Naomi Luyet|ch|HICD|71|797067755158
5m0i|Féli Delacauw|be|IHLK|71|776169726263
1pcs|Laura Gloning|de|FDIE|70|716469676960
1v2b|Ilse Kemper|nl|EFHC|69|695368686758
5v33|Chiara Hahn|de|DIFK|68|696264676357
5w2q|Marie Steiner|de|LHFG|68|756958675245
1oe9|Janna Grimm|de|FE|66|696466646546
1pcu|Linda Natter|at|L|66|826857682958
1lpv|Sara Ritter|de|B|63|584542536459
1r46|Svenja Vöhringer|de|B|62|675152566162
1rew|Laia Martret|es|KGIF|62|546554674348
1rdb|Martine Fenger|no|GF|61|625257603354
1nja|Nadine Bitzer|de|D|59|664650525854
1oh3|Romy Bräutigam|de|A|59|575860615757
1njb|Milena Röder|de|FE|58|664855585954
>xl|Orlando City|us
46a5|*Antoine Griezmann|fr|LGF|84|728585875972
55rc|Martín Ojeda|ar|GLHF|77|837576763465
4krk|Maxime Crépeau|ca|A|73|727168747272
52bu|Eduard Atuesta|co|FEB|72|655773756471
5mqc|Marco Pašalić|hr|IKGL|71|767566753556
5c12|Braian Ojeda|py|EF|70|675463716573
4tjt|Adrián Marín|es|CBE|69|724862656771
52ps|Iván Angulo|co|HCIJ|69|866061714057
5agx|Griffin Dorsey|us|DI|69|805766686276
5gsj|Daryl Dike|us|L|69|637047622076
5nrp|David Brekalo|si|BCE|69|732753636781
4cqp|Robin Jansson|se|BCE|68|482853606975
1r8c|Tiago Souza|br|JLH|67|766756713151
1j9e|Tyrese Spicer|tt|HJC|66|826055694058
4r1c|Wilder Cartagena|pe|EFB|65|735457646470
1ss3|Luis Otávio|br|EF|63|613453596363
1nxb|Joran Gerbet|fr|EF|60|504353555759
1pn8|Justin Ellis|us|LG|60|555945601967
1pn6|Zakaria Taifi|us|D|59|613449535567
1sm8|Nolan Miller|us|B|59|592434435675
5xvp|Javier Otero|ve|A|58|585655565858
1ocf|Gustavo Caraballo|ve|KJI|53|614746562139
1sbp|Harvey Sarajian|us|GLF|53|714741572152
>xm|Lecce|it
4ik4|Wladimiro Falcone|it|A|84|807978858084
58tp|Antonino Gallo|it|CH|75|845269676967
4xjv|Lassana Coulibaly|ml|EFG|74|695869727276
565u|Willem Geubbels|fr|L|72|787260722767
5wsn|Kialonda Gaspar|ao|B|72|583042517284
52qu|Youssef Maleh|ma|FE|71|506572736760
5fbn|Santiago Pierotti|ar|IKD|71|726865716074
5yds|Omri Gandelman|il|GFE|71|567265697075
5k2r|Jamil Siebert|de|B|70|663350526879
5t99|Lameck Banda|zm|HJ|70|866659763044
5vcr|Nikola Štulić|rs|L|70|487360662874
1ifv|Tiago Gabriel|pt|B|69|563546526978
54ut|Marco Bleve|it|A|69|726974747266
5nal|Mohamed Kaba|fr|EF|69|585658696771
5t0o|Gaby Jean|fr|B|69|463346507072
5t9a|Medon Berisha|al|FG|69|435968676157
5tir|Danilo Veiga|pt|DI|69|685760686770
1lhi|Owen Kouassi|ci|DBE|68|723550536879
5b3o|Konan N'Dri|ci|IK|68|866661735153
5azs|Corrie Ndaba|ie|CBE|66|692855606473
5pwg|Oumar Ngom|mr|EF|66|534959666265
5nnx|Sadik Fofana|tg|EF|65|644556616569
1q70|!Niko Kovač|ba|FE|62|565563655262
1q72|Olaf Gorter|nl|EF|62|495160585958
5w4w|Sebastian Esposito|au|B|62|572939506361
>LEV||de
4wjx|*Aleix García|es|FEG|84|767585857569
4yn5|*Exequiel Palacios|ar|FE|83|627679828171
50qk|*Patrik Schick|cz|L|83|708371813878
5asf|*Edmond Tapsoba|bf|B|82|745873728280
5m21|Miguel Gutiérrez|es|CH|80|797179787667
5w7p|Ibrahim Maza|dz|GFE|80|746977856466
52pw|Facundo Medina|ar|BC|79|734470727981
5i6t|Malik Tillman|us|GFJE|79|677777806776
4jrm|*Robert Andrich|de|BEF|78|577275677781
534g|Nathan Tella|ng|ILGK|78|907471804660
5xnp|Afonso Moreira|pt|HJ|78|897170785070
1myo|Christian Kofane|cm|L|77|817662733374
4jdm|Mark Flekken|nl|A|77|787581777876
52pe|Martin Terrier|fr|GHLJ|77|737775783671
5gua|Loïc Badé|fr|B|77|614557677778
5v5f|Jarell Quansah|gb-eng|BD|77|804862697776
4iac|*Jonas Hofmann|de|GF|76|617577786468
5b3z|Victor Boniface|ng|LG|76|557865773876
5nvf|Ernest Poku|nl|IKHJ|76|906768774064
5m9z|Ezequiel Fernández|ar|EF|75|614767727378
4dh8|Janis Blaswich|de|A|74|766859777676
4gyy|Lucas Vázquez|es|DI|74|627379797065
5uh9|Eliesse Ben Seghir|ma|GHFJ|74|737271782861
5w7o|Arthur|br|ID|73|844669756558
5scx|Tim Oermann|de|BDE|72|773455627276
5r9q|Jeanuël Belocian|fr|BCH|71|714164667168
1r5g|Montrell Culbreath|de|IGD|70|825963745049
1pvu|Kennet Eichhorn|de|EF|68|624963716562
1mfs|Axel Tape|fr|B|67|714259656959
4ibi|Niklas Lomb|de|A|66|685864706863
>LEV||wde
5orl|Vanessa Fudalla|de|LG|83|868578805573
54og|Carolin Simon|de|CH|82|755775798073
5oj8|Rafaela Borggräfe|de|A|79|807677808079
1kc6|Cornelia Kramer|dk|L|78|818059754874
5of0|Lilla Turányi|hu|B|78|715564627786
5oik|Selina Ostermeier|de|B|78|755062667877
5u4y|Natasha Kowalski|de|GLFE|78|757877774572
5oi2|Carlotta Wamser|de|CDHI|77|736772717574
5xcr|Loreen Bender|de|IK|76|757071795057
5of5|Sofie Zdebel|de|FE|75|646367737169
5xxs|Estrella Merino Gonzalez|de|DI|75|756568707261
1pb5|Claudia Wenger|at|B|74|764956577672
5orm|Marlene Müller|de|HC|74|716970725972
1mz5|Ruby Grant|gb-eng|IFDE|73|746572716968
1kck|Caroline Kehrer|ca|LG|72|727158694569
5okd|Maja Sternad|si|ILKG|72|777169694370
5oke|Charlotte Voll|de|A|72|707073747071
1kc9|Paulina Platner|de|EF|71|646661676865
1onl|Paulina Tomasiak|pl|LKJI|70|876968692648
1pb2|Valentina Mädl|at|L|70|836766703169
5of2|Melissa Friedrich|de|B|70|394755587172
1v2e|Emily Wallrabenstein|de|B|58|623647496055
1poy|Amy Wrigge|de|L|57|635844562456
1pox|Louisa Remien|de|A|56|565558575653
>RSO||es
4xku|Mikel Oyarzabal|es|L|84|718681844574
4v93|Álex Remiro|es|A|81|817880828179
4t5n|Guedes|pt|JILH|80|818277783768
53e9|Takefusa Kubo|jp|IK|80|857576834365
50o9|Carlos Soler|es|FGE|79|707680787170
5ac0|Barrenetxea|es|JHIK|79|847574813672
1l63|Gorrotxa|es|EF|78|706070727580
50lo|Yangel Herrera|ve|FE|78|687575777880
56kz|Sergio Gómez|es|CHF|78|797579817167
5xwp|Jon Martín|es|B|78|683157677877
50cq|Zubeldia|es|B|77|726373717781
5ki0|Jon Mikel Aramburu|ve|D|77|765571717775
5jo7|Luka Sučić|hr|FGL|76|777475776872
5mjy|Turrientes|es|EF|76|656774767371
5hf2|Pacheco|es|BC|74|492352557571
5ovk|Unai Marrero|es|A|74|737465747372
5rpe|Orri Óskarsson|is|L|74|747563703173
50kz|Odriozola|es|D|73|725568737165
5ae4|Aihen Muñoz|es|C|73|735668727168
5o8t|Arsen Zakharyan|ru|IFHK|73|767173725358
5u87|Pablo Marín|es|FEHG|73|706972746461
1l5z|Mikel Goti|es|GFI|69|596668685167
1p3p|Job Nguono Ochieng|ke|HIJK|68|876759672669
5mk1|Karrikaburu|es|LG|67|686652672766
>RSO||wes
5tvr|Paula Fernández|es|FEB|82|777478817880
1jo5|Ainhoa Marín|es|KIL|81|877673834167
5hri|Ainhoa Moraza|es|BDCE|81|834963678275
5k3q|Nerea Eizagirre|es|FHLE|81|818480826275
5tzt|Ainoa|es|FEB|80|717676767467
5tx2|Klára Cahynová|cz|EFB|77|703771737782
5xif|Nahia Aparicio|es|B|76|643964607673
5ris|María Molina|es|B|75|664462657575
1oef|Aiara Agirrezabala|es|CHJ|73|816064696875
5tww|Arola Aparicio|es|IK|73|836567746363
5wn8|Laura Camino|es|DIHK|73|795467666975
5rk3|Claudia Florentino|es|BFE|71|633557667268
5rit|Esther Laborde|es|FEB|70|745369676963
5u14|Cecilia Marcos|es|JCH|69|756568715470
1k5r|Intza Eguiguren|es|HGJF|66|726064643875
5zql|Julia Arrula|es|A|66|706359617064
1imk|Alazne Estensoro|es|A|65|656662616568
>xn|Al Qadsiah|sa
5103|Julián Quiñones|mx|LJGH|84|918370813782
55oe|Tijjani Reijnders|nl|FEG|84|757881837176
44wo|Koen Casteels|be|A|82|827974858283
4avo|Nacho Fernández|es|B|81|713768708079
56m2|Mateo Retegui|it|L|81|758067773677
4icr|Otávio|pt|FGE|80|766981846974
4rbg|Julian Weigl|de|EF|79|556475737574
4y7p|Nahitan Nández|uy|FIDG|78|826975797483
5nkg|Musab Al Juwair|sa|FGE|78|766982765875
5i28|Puertas|es|GFIE|76|717577786977
5mix|Souffian El Karouani|ma|CH|76|705877747072
5pv1|Gastón Álvarez|uy|BCE|75|762759657678
5w4h|Christopher Bonsu Baah|gh|HIJK|75|876666793469
1lfo|Mohammed Abu Al Shamat|sa|DIK|73|765069746668
1lmz|Jehad Thekri|sa|BDE|69|703149576778
5c04|Waleed Al Ahmed|sa|B|68|643046476674
5z3b|Iker Almena|es|IHKJ|68|736061682549
4j43|Abdullah Al Salem|sa|LG|67|656660665276
56kx|Turki Al Ammar|sa|CHIJ|67|735763696264
1jzl|Aarón Martín|es|GFE|65|715864676370
4ii3|Yasser Al Shahrani|sa|CDE|65|775461676159
4y35|Ali Hazazi|sa|FEB|65|635062676273
4hab|Ahmed Al Kassar|sa|A|63|626355656262
56te|Ibrahim Mahnashi|sa|EFB|61|674455605866
5osf|Mohammed Al Qahtani|sa|IK|61|804953673142
5bk0|Meshari Sanyour|sa|A|60|615655626160
1s9z|Sultan Harun|sa|L|58|675839561957
4lu3|Mohammed Qasem|sa|C|58|735652615268
5iya|Haitham Asiri|sa|ILK|58|785149592463
1sel|Ahmed Al Siyahi|sa|EFB|56|534245525655
1s64|Eyad Houssa|sa|GF|52|694450553852
>SGE||wde
5lzh|Laura Freigang|de|GL|84|848276833780
5406|Sara Doorsoun|de|B|82|776273768482
5oiq|Erëleta Memeti|xk|IFHK|82|857879825664
4v4z|Amanda Ilestedt|se|B|81|634865638378
5okh|Nina Lührßen|de|CH|80|757078767678
1kcf|Larissa Mühlhaus|de|LG|78|787970735374
5m8c|Paulina Krumbiegel|de|ID|78|847074786472
5oil|Sophia Winkler|de|A|77|787673797876
5yd3|Danique Tolhoek|nl|L|77|748057724665
5noe|Hanna Bennison|se|FG|76|757177795576
5nqy|Rebecka Blomqvist|se|LKGI|76|777672784667
1kvm|Lina Altenburg|de|A|75|757470777574
4v9d|Hayley Raso|au|IKD|75|897067793459
5ogf|Pia-Sophie Wolter|de|DI|75|787270767274
5uuy|Marthine Østenstad|no|B|73|664055507575
5m04|Jarne Teulings|be|GFJH|72|676671724752
1paz|Noemi Ivelj|ch|BE|71|635965677367
5ty9|Ainhoa Alguacil|es|FGE|71|776472726260
5oce|Jamilla Rankin|au|CBE|70|713458566855
5tf0|Dilara Açıkgöz|de|C|69|624062636849
5uoq|Sofie Lundgaard|dk|FE|67|656659685758
1w3k|Mina Matijević|rs|B|62|633546526261
1vp5|Tessa Zimmermann|de|FG|59|665659585451
5zdl|Vivienne Lia|gb-eng|L|59|635850583054
1pay|Janne Krumme|de|A|58|575658605755
1vp4|Elâ Demirbaş|de|FE|57|674755605651
>SGE||de
58gx|*Jonathan Burkardt|de|L|82|808367814476
4zi7|*Ritsu Doan|jp|IGDF|80|767177844464
52ic|*Robin Koch|de|B|79|634462658082
5iim|Arthur Theate|be|BC|78|674070707880
5mu8|Raphael Onyedika|ng|EF|78|736469727584
5wg0|*Can Uzun|tr|GLF|78|738172813864
44e6|*Mario Götze|de|FGIK|77|527382825364
5rhc|Hugo Larsson|se|FE|77|727271777176
5ipw|*Ansgar Knauff|de|HGIJ|76|897169765764
5kxj|Elye Wahi|ci|L|76|897564763165
5s4g|Jean-Mattéo Bahoya|fr|HGJF|76|946768784659
5sum|*Fares Chaïbi|dz|GFHE|76|706879777072
4vfu|Michael Zetterer|de|A|75|747181777474
5hx0|Nnamdi Collins|de|BDI|74|843064687475
5w5k|Oscar Højlund|dk|FE|74|736669757573
1oju|Ayoube Amaimouni|ma|IK|72|827163772556
5gvi|Niels Nkounkou|fr|HC|72|814969746565
5zra|Noël Aséko|de|FEIG|72|696167746867
5yg9|Kauã Santos|br|A|71|766563777662
5yok|Elias Baum|de|DI|71|755061686768
1muy|Younes Ebnoutalib|de|LH|70|766853682471
1jaw|Keita Kosugi|jp|CH|69|814056676561
5i1e|Jessic Ngankam|de|L|68|806759692774
1n1j|Love Arrhov|se|GHFJ|65|705959665059
1rci|Jeremiaha Maluze|de|BE|64|683255406371
1uzs|Malik Pimpong|dk|LHIJ|64|726353643060
1o94|Otávio|br|BCE|63|502348586264
3xll|Jens Grahl|de|A|63|656058646562
4c3w|Timothy Chandler|us|DI|63|346768616865
1mhu|Amil Šiljević|ba|A|60|615460656156
1p4i|Julian Etse|de|B|59|632938406060
>xo|NC Courage|wus
5pbf|Ashley Sanchez|us|JFHE|84|867981833860
53e1|Kailen Sheridan|ca|A|82|808079858082
5oow|Vilde Bøe Risa|no|FEGB|80|757876817180
5q7j|Ryan Williams|us|DIK|80|795072727865
50fi|Felicitas Rauch|de|HCJ|79|796778818076
5qb4|Dani Weatherholt|us|CFE|74|655572697572
5qss|Natalie Jacobs|us|B|74|754763647570
1iwo|Maycee Bell|us|B|73|384059567275
5q6m|Hannah Betfort|us|LKI|72|647063664266
5y81|Riley Jackson|us|FEB|72|666472746566
5v0w|Ally Schlegel|us|LGF|71|696766714461
1slx|Carly Wickenheiser|ca|FE|70|686464725770
1j41|Payton Crawford|us|IK|69|646765694068
1n69|Shinomi Koyama|jp|ELF|69|705765706751
1nuw|Evelyn Ijeh|se|L|69|726551692064
5v0f|Olivia Wingate|us|LJH|69|666959683953
1jan|Talia Staude|us|B|67|584152626862
1k5q|Madison White|us|A|67|636766686365
1t4j|Uno Shiragaki|jp|B|67|673145566768
1s6l|Molly Pritchard|us|A|64|626660626267
1qwt|Olivia Peña|us|IEK|63|715758655248
1r5c|Sydney Schmidt|us|B|63|563749596460
1sgh|Cameron Brooks|us|CH|63|593351586268
1s1y|Chioma Okafor|ng|L|62|625848642163
1rty|Lauryn Thompson|gb-eng|L|61|605649651853
1tr7|Erica Meg Parkinson|gb-eng|GF|60|615755614557
>xp|Rac. Louisville|wus
5qbc|Taylor Flint|us|EFBG|84|717575788491
1j5y|Emma Sears|us|IK|80|897275784468
5q9i|Savannah DeMelo|us|FGL|79|647680806270
5q85|Rachel Hill|us|IK|78|817176794864
5q9e|Jordyn Bloomer|us|A|78|777568807776
1nu4|Katie O'Kane|us|FE|77|726876746261
5q8h|Arin Wright|us|B|77|585467757878
5q9p|Lauren Milliet|us|DI|77|775873777252
5q9b|Marisa DiGrande|us|FEG|75|635868737567
5v0p|Kayla Fischer|us|LG|74|766969773968
5q95|Courtney Petersen|us|CBE|73|756069706969
1nbt|Sarah Weber|us|L|71|696866724566
5qdu|Ellie Jean|us|B|71|713960667268
1tbc|Erynn Floyd|us|A|69|676566726770
5zz8|Makenna Morris|us|IHCK|69|656768706561
1mt1|Macey Hodge|us|EF|68|676366706570
1n1h|Ella Hase|us|JHC|68|676366696449
1s9c|Macy Philippus|us|D|68|642753586760
1o13|Maddie Prohaska|us|A|67|666566666667
5ybq|Maddie Pokorny|us|HCJ|67|646464663860
1mt6|Quincy McMahon|us|CD|66|474561596961
1o5o|Avery Ciorbu|us|FE|65|696159674961
1s2f|Taylor White|us|ILD|64|746358662156
1s9d|Maja Lardner|us|L|63|706250662156
1s5x|Mirann Gacioch|us|B|62|663443546357
>xq|Como|it
5ydy|Nico Paz|ar|GL|84|817879845468
56vt|Luis Milla|es|FE|81|687384787776
4y6e|Trevoh Chalobah|gb-eng|B|80|655369698178
4w8t|Emil Audero|id|A|79|817674818178
5mt6|Martin Baturina|hr|GHFJ|79|767279836258
4b7l|*Álvaro Morata|es|L|78|777772763274
4tq5|Jean Butez|fr|A|78|747984797476
5aba|Maxence Caqueret|fr|EFG|78|726777807563
5gfn|Lucas Da Cunha|fr|EF|78|777276817559
5lra|Tasos Douvikas|gr|L|78|777867763770
5qs7|Máximo Perrone|ar|EF|78|685570777562
5jwj|Yan Couto|br|DIK|77|766278847159
1ira|Jacobo Ramón|es|B|76|694154597873
1lwv|Jesús Rodríguez|es|HJ|76|796972783552
4ilb|Marc-Oliver Kempf|de|B|76|694661667679
5561|Nicolas Kühn|de|IK|76|907168804763
5wfw|Assane Diao|sn|IHKJ|76|907467773867
1njf|Ivan Smolčić|hr|DI|75|645666717773
1tau|Kaiki|br|CH|75|784666727475
5vbn|Álex Valle|es|CF|75|855871727066
53bm|Alberto Dossena|it|B|73|394053587472
5hgc|Noel Törnqvist|se|A|73|717168727175
4qs3|Luca Mazzitelli|it|FEB|72|427073726763
4sh0|Edoardo Goldaniga|it|B|72|443450557473
5e14|Ignace Van der Brempt|be|D|72|705768697067
5zgn|Jayden Addai|nl|IK|71|806564743355
5k67|Iván Azón|es|L|70|736858643879
1iii|Tommaso Fumagalli|it|LG|68|796663683665
1l66|Mattia Liberali|it|GL|68|766465734847
5jgp|Matthias Braunöder|at|FE|68|795670726555
5rb6|Alessandro Gabrielloni|it|L|68|766858683868
3zzn|Mauro Vigorito|it|A|64|636360656365
5id4|Marlon Suliman Mustapha|at|L|63|806454622476
1lyu|Adrian Lahdo|se|FE|60|575558594848
>FIO||it
44zc|*David de Gea|es|A|83|818076858184
52ki|Moise Kean|it|L|82|858259814174
5z80|Álex Jiménez|es|DI|79|855571787664
50n4|Dodô|br|DI|78|855975797165
4ty7|Rolando Mandragora|it|FE|77|467475747669
53n8|Albert Guðmundsson|is|LJGH|77|867771813768
5zet|Franco Mastantuono|ar|IKG|77|747175795065
5iiy|João Mário|pt|DI|76|776372767255
5l93|Nicolò Fagioli|it|EF|76|786579807160
5uhb|Arthur Atta|fr|FG|76|787073786476
55s9|Luca Ranieri|it|B|75|744260687572
5jts|Fabiano Parisi|it|CDF|75|756670777363
5a5b|Riccardo Sottil|it|HJ|74|856668763444
5kp5|Radu Drăgușin|ro|B|74|673857647574
53xe|Marin Pongračić|hr|B|73|522754627279
55j8|M'Bala Nzola|ao|L|73|797061702979
5t4b|Giovanni Fabbian|it|FG|73|617072746764
1lnz|Christ Ravynel Inao Oulaï|ci|EGF|72|765969766666
52pj|Antonín Barák|cz|GF|72|707273736577
5iwp|Marco Brescianini|it|FG|72|567068726772
5xhm|Cher Ndour|it|FE|72|676569726472
52om|Oliver Christensen|dk|A|71|726969747269
5n3x|Mateo Pellegrino|ar|L|71|467455683578
1vgo|Viery|br|B|70|594360586973
4pfk|Luca Lezzerini|it|A|69|706762717070
1o2j|Víctor Valdepeñas|es|BCH|66|704156576469
1q49|Eman Košpo|ba|B|61|603040436264
>xr|Real Betis|es
48lx|*Isco|es|GFE|83|577885865960
4uqg|Fornals|es|FGE|81|667583807472
5h4j|Antony|br|KI|81|858179824871
5o1c|Abde|ma|JH|81|897573843770
4uk2|Giovani Lo Celso|ar|GFE|80|747782816768
48vx|Marc Bartra|es|B|79|675970718076
4k1m|Diego Llorente|es|B|79|594163688176
52wa|Cucho Hernández|co|LG|79|817875814578
5y5d|Natan|br|B|79|663359667980
5221|Marc Roca|es|EF|78|556675747673
59qm|Troy Parrott|ie|LG|78|747866774574
56mj|Aitor Ruibal|es|IDHC|77|807673756970
5aa6|Fran García|es|CH|77|875069757174
5aa8|Fidalgo|mx|FGE|77|776777806065
5abl|Álvaro Valles|es|A|77|777677797777
4d7n|Héctor Bellerín|es|DI|76|785470747265
5ep0|Riquelme|es|HGIJ|76|807273765058
5jhi|Diego Conde|es|A|76|747468777475
5qok|Valentín Gómez|ar|BC|76|783364717676
5qcm|Nelson Deossa|co|EFG|75|777672747378
563k|Junior Firpo|do|CH|74|766170707273
5vax|Facundo Bernal|uy|EF|74|705969707076
5f41|Iker Losada|es|GHFJ|72|697170734058
1n7n|Pablo García|es|KIHJ|70|797066714367
1n7o|Ángel Ortiz|es|D|70|814964686464
1i9p|Gonzalo Petit|uy|L|69|526960672859
1lnh|Manu González|es|A|64|636060686360
>xs|Olympiacos FC|gr
4de4|Konstantinos Fortounis|gr|GLF|83|778084814474
4bvs|Remo Freuler|ch|EF|81|487277777871
57ya|Ayoub El Kaabi|ma|L|80|828162754677
5hib|Santiago Hezze|ar|EF|79|715968737882
4afz|Stefan Ortega|de|A|78|787685797876
4v73|Gelson Martins|pt|IHK|78|876971835164
51be|Panagiotis Retsos|gr|B|78|733864647778
5812|Chiquinho|pt|FGIE|78|747578786970
4jnf|Rodinei|br|IDK|77|786673797076
56kc|Mehdi Taremi|ir|L|77|707772753967
5il4|Lorenzo Pirola|it|BC|77|694561677776
5t5d|Gustavo Sá|pt|GFE|76|757075757076
55q6|Roman Yaremchuk|ua|L|75|707569694575
5t3b|Clayton|br|L|75|777666723778
1sv1|Armando González|mx|L|74|727252703358
4yxb|Yusuf Yazıcı|tr|GIHF|74|627576774668
58y9|Nair Tiknizyan|ru|CH|74|765965727067
1l0c|Christos Mouzakitis|gr|FGE|73|706374746266
5e5c|David Carmo|ao|B|73|553958517478
5rvx|Jota Silva|pt|HILJ|73|807168754469
5ufi|Joel Roca|es|JH|73|836666754563
4mte|Dani García|es|EF|72|486266687173
4rpq|*Manolis Saliakas|gr|DIFK|72|675868726467
5tgl|Bruno Onyemaechi|ng|CH|71|804764676872
5xnn|Zinedin Smajlović|se|B|70|664255596978
1lmx|Lorenzo Scipioni|ar|EFB|68|635559656572
1v9l|Balša Popović|me|A|68|696765686968
1l6t|Theofanis Bakoulas|gr|EF|64|665755625967
1v9n|Dimitrios Stournaras|gr|A|64|656460676565
1l67|Isidoros Koutsidis|gr|B|63|593450456268
1vmm|Christos Filis|gr|EF|61|605059555764
1vmo|Georgios Siozios|gr|D|60|754148615256
>RBL||de
4dwe|*Willi Orbán|hu|B|83|544056568683
52n3|*David Raum|de|CHJ|83|836282817679
56vf|*Christoph Baumgartner|at|GFLE|82|737977835768
5iz8|Nicolas Seiwald|at|EFB|81|786277748079
5m9m|*Castello Lukeba|fr|BC|81|794370748276
55qd|*Ridle Baku|de|DIKF|79|837275807576
1kmu|Rômulo|br|LG|78|727869773781
4wdf|*Benjamin Henrichs|de|DICF|78|685475767770
57en|Maarten Vandevoordt|be|A|78|807782788076
5mtr|*Antonio Nusa|no|JHGF|78|857370854264
5j0f|*Rocco Reitz|de|FE|77|727074787772
5uck|Brajan Gruda|de|GIFK|77|837274823264
5m6y|Maxime Estève|fr|B|76|744057637679
5otm|*Johan Bakayoko|be|KI|76|807269803363
5s83|Arthur Vermeeren|be|FE|76|665578776666
5xfe|Assan Ouédraogo|de|FGE|76|827276825971
4rjv|*Lukas Klostermann|de|BD|75|764962677572
5n2x|El Chadaille Bitshiabu|fr|B|75|673660567479
5y9l|Conrad Harder|dk|L|75|797666723081
3z2r|Ørjan Nyland|no|A|74|737375747373
5x4o|Ezechiel Banzuzi|nl|FEG|73|696369716674
5yf3|Max Finkgräfe|de|CHF|72|755467756768
1p1f|Andrija Maksimović|rs|KGFI|71|707072703758
5yjx|Tidiam Gomis|fr|HILJ|71|826362733358
1jqy|Abdoul Koné|fr|BD|69|824356596778
4rpu|Leopold Zingerle|de|A|69|706666717068
1s5d|Suleman Sani|ng|JH|68|786260732957
1sj1|Ayodele Thomas|nl|JLH|64|776257673554
1lhs|Viggo Gebel|de|GHIF|63|715761694347
1psw|Joyeux Masanka Bungi|be|HJ|60|675160565061
1rsx|Samba Konaté|fr|L|59|685851572960
1rxb|Benno Kaltefleiter|de|EF|59|524655565958
>RBL||wde
5oji|Elvira Herzog|ch|A|77|767573777676
1pim|Andrea Norheim|no|B|75|584461607677
5p60|Lou-Ann Joly|fr|FE|75|346374727474
5qbh|Marleen Schimmer|de|GHFJ|75|757470754258
5v2z|Annabel Schasching|at|FEG|75|766574727070
5m89|Sandra Starke|de|FEB|74|827070786072
1v2p|Alieke Tuin|nl|C|73|805565667168
1v2s|Linde Veefkind|nl|B|73|665357557472
1v2u|Jasmien Mathys|be|DI|73|774661647162
5r55|Zenia Mertens|be|BE|73|664358687470
1pil|Nikoline Dudek|dk|BDE|72|744865617465
1sjm|Nikée van Dijk|nl|LG|72|797161703073
1j0n|Diána Németh|hu|CH|71|724957677069
1msn|Emilía Ásgeirsdóttir|is|GHFJ|71|827161713071
1v2v|Charlotte Hulst|nl|KI|71|846364723961
5oez|Lara Marti|ch|HICD|71|725670706866
5xxr|Delice Boboy|de|LG|71|717156694361
5v1n|Therese Simonsson|se|L|70|696964724768
1krr|Sophie Lindner|at|A|67|696760666970
1v2o|Aude Waldbillig|be|A|67|656671696566
1v2t|Emanuela Pfister|ch|LJKH|67|776455702959
1pii|Mirja Kropp|de|A|57|565558585654
>SCF||de
4gdy|*Matthias Ginter|de|B|83|555871668677
4jnk|*Vincenzo Grifo|it|HJ|79|667481804366
4yiu|*Philipp Lienhart|at|B|79|652859648077
5mo3|*Noah Atubolu|de|A|79|797479807976
55j7|Jan-Niklas Beste|de|IHDC|77|766778786162
5gwh|Yuito Suzuki|jp|GL|77|856871794857
5kfa|Igor Matanović|hr|L|77|677456683584
5r4c|Mio Backhaus|de|A|77|787171827876
4uig|*Maximilian Eggestein|de|EF|76|616269717379
5moa|Philipp Treu|de|DCIF|76|784668786867
4gr3|*Lukas Kübler|de|DBE|75|765461677376
4hx2|Christian Günter|de|CH|75|765968707180
5dmb|Patrick Osterhage|de|EF|74|745662687673
5muy|Yannik Engelhardt|de|EF|74|785165647378
5175|Florian Müller|de|A|73|736872797370
5my6|Max Rosenfelder|de|BD|73|803056677567
5s3t|Derry Scherhant|de|HLJG|73|806764762966
1n2y|Keisuke Gotō|jp|LG|72|687252673068
518b|*Lucas Höler|de|LG|72|657156635179
54y8|Florent Muslija|xk|GHFJ|72|736673753444
5moc|Jordy Makengo|fr|CH|72|783662666974
5t1n|Rihito Yamamoto|jp|FE|72|606465716864
5zb9|Bruno Ogbus|ch|BD|72|802755657270
5zd7|Berkay Yilmaz|tr|CFHE|72|753561706762
1lfj|Cyriaque Irié|bf|ILK|70|856262712770
4gex|Anthony Jung|de|B|70|535659607172
4x8c|Jannik Huth|de|A|69|716474717167
1rxq|Karl Steinmann|de|DCI|63|644156596261
1sw8|Rouven Tarnutzer|ch|FE|60|624459615655
>SCF||wde
5oj1|Lisa Karl|de|CH|79|816469777975
5oj5|Meret Felde|de|EF|78|447075737374
4veq|Laura Benkarth|de|A|77|787779757876
5tr3|Selina Vobian|de|GIHF|77|787177784457
5oej|Amira Arfaoui|ch|GIFK|74|806871765970
5oiu|Jana Vojteková|sk|BC|74|525459637574
5oj2|Lisa Kolb|at|IHKJ|74|747171764665
5ol5|Luca Birkholz|de|L|74|757463715370
5s2l|Ingibjörg Sigurðardóttir|is|B|74|695863667571
5tr9|Alena Bienz|ch|HGLJ|73|797168725070
5uyj|Julia Stierli|ch|B|73|544951547474
5oj7|Nia Szenk|de|D|72|755763667064
1jt9|Maj Schneider|de|EFG|70|535163626961
1kci|Nicole Ojukwu|at|EFG|70|676165666663
1v2n|Carina Brunold|at|L|70|767157652862
5q24|Sabah Seghir|ma|HJ|70|715969745952
1ljo|Tessa Blumenberg|de|IHLK|68|716265674660
1v2k|Lorena Barth|ch|A|68|656766706567
5oh1|Lina von Schrader|de|A|67|686468696868
5pk4|Alina Axtmann|de|BD|67|514957557055
5tf1|İlayda Açıkgöz|de|GHFJ|67|596365695758
1j0e|Borbála Vincze|hu|HFGC|64|715460655150
1pbv|Mia-Lena Maas|de|B|63|654045486363
1v2m|Emma Memminger|de|CH|62|725255575950
1ls9|Nora Scherer|de|L|60|675843592151
1rep|Zoe Schick|de|DIK|59|715155575652
1v2l|Johanna Hebben|de|FE|59|665357605853
1lsa|Weena Simmen|de|FE|57|665456575252
1stq|Anna Reimann|de|A|57|555658605556
>xt|Al Ahli|sa
4jr8|Ivan Toney|gb-eng|L|83|758471775284
58ve|Trincão|pt|GIKF|83|808180844072
5as9|Ibañez|br|BD|83|874858698386
511u|Édouard Mendy|sn|A|81|837777818380
54sa|Galeno|br|HJ|81|917776824570
53rk|Merih Demiral|tr|B|80|724153618083
5gte|Artem Bondarenko|ua|GFE|77|757176766364
5wap|Valentin Atangana|fr|EF|75|695867747272
1v87|Eduard Spertsyan|am|GJKF|73|677073734459
5429|Feras Al Brikan|sa|LHGJ|73|816961694776
574a|Ali Majrashi|sa|DF|72|874452656777
1o81|Abubacarr Sedi Kinteh|gm|B|71|812649586783
5n2m|Ziyad Al Johani|sa|EF|68|685364666368
5sl7|Zakaria Hawsawi|sa|CHJ|68|913758735966
1qsn|Matheus Gonçalves|br|HIGJ|67|745861733557
1s3e|Ricardo Mathias|br|L|67|546749622671
5mdc|Saleh Abu Al Shamat|sa|HIGJ|66|775558733548
5kmi|Saad Balobaid|sa|CH|65|824250615865
5nuz|Rayan Hamed|sa|BDE|64|673051546566
1igo|Naif Masoud|sa|EFC|62|614855516069
1lyf|Mohammed Sulaiman|sa|CDBE|62|653546506268
5xza|Mohammed Abdulrahman|sa|DI|62|773445545861
5lnx|Abdullah Radif|sa|LKJG|61|845743573169
5nln|Abdulrahman Al Sanbi|sa|A|61|605554646062
5x1w|Meshal Al Mutairi|sa|JKDH|60|725454612449
4ir2|Abdullah Ateef|sa|EF|56|304064575443
1rzi|Ramez Al Attar|sa|IK|55|774452583051
1ss4|Salman Al Jadaani|sa|A|51|505052535050
5y37|Abdullah Abdo|sa|A|51|525148515252
>xu|Fenerbahçe|tr
4mlm|*N'Golo Kanté|fr|EF|83|746573808379
59xf|Mason Greenwood|gb-eng|IGKL|83|838578843763
44jd|*Romelu Lukaku|be|L|82|778275734178
4i8h|*Ederson|br|A|82|808190818083
4qea|*Marco Asensio|es|GF|82|738182824463
4jzf|Anderson Talisca|br|GL|81|788380814073
4sm6|Vedat Muriqi|xk|L|81|628366713383
4zaj|Milan Škriniar|sk|B|81|545260658382
52hc|Mattéo Guendouzi|fr|EF|81|727379807779
4h7c|Nathan Aké|nl|BCE|80|665371748271
4sym|Sofyan Amrabat|ma|EF|79|737074767684
5jis|Kerem Aktürkoğlu|tr|HLJG|79|867675794258
4pil|Diego Carlos|br|B|78|684663677969
56h3|Dominik Livaković|hr|A|78|787570807878
4vvc|Nélson Semedo|pt|DI|77|806371787373
5kz6|İsmail Yüksek|tr|EF|77|745970757679
5j7c|Jayden Oosterwolde|nl|BC|76|884264727581
5kss|Dorgeles Nene|ml|IHKJ|75|857369763962
4tx7|İrfan Can Kahveci|tr|IEFK|74|717475755867
4z3r|Çağlar Söyüncü|tr|B|74|694757647379
5npd|Oğuz Aydın|tr|HIJK|74|847068765667
42ox|Mert Günok|tr|A|73|737373727373
520h|Cengiz Ünder|tr|IK|73|747274733654
57wm|Mert Müldür|tr|DCBE|73|765465727075
5ev4|Levent Mercan|tr|CFHE|73|746374736868
5mwo|Archie Brown|gb-eng|CHJ|73|875468736580
544d|Rodrigo Becão|br|B|71|513553567174
1ng1|Ognjen Mimović|rs|DI|70|764464706671
5f27|Tarık Çetin|tr|A|69|676963736769
5l3y|Bartuğ Elmaz|tr|EF|66|595665676263
1qaj|Yiğit Efe Demir|tr|BD|65|633053546469
5f46|Emre Demir|tr|GIFK|64|735764693751
1uto|Amara Diouf|sn|HJ|60|766651662652
>WHU||en2
4t4j|Jarrod Bowen|gb-eng|ILK|83|758178824671
53f4|Taty Castellanos|ar|L|78|727871774573
56q8|Konstantinos Mavropanos|gr|B|78|715654587879
5w4j|El Hadji Malick Diouf|sn|C|78|796773757475
4ghw|Joël Veltman|nl|DI|77|635068717975
51z8|Edson Álvarez|mx|EFB|77|665868727882
4vvb|Kyle Walker-Peters|gb-eng|DI|76|764768767364
52pk|Tomáš Souček|cz|EF|76|387269657778
59cc|Jean-Clair Todibo|fr|B|76|744762667675
5afb|Manor Solomon|il|HJ|76|847272794341
4501|Alphonse Areola|fr|A|75|757472767575
4em9|James Ward-Prowse|gb-eng|FEG|74|407480736755
59aw|Maximilian Kilman|gb-eng|B|74|544265637475
59xq|Mads Hermansen|dk|A|74|757375757573
5as1|Joël Piroe|sr|L|74|647665722966
5uju|Arne Engels|be|FE|74|737175706875
4mie|Maxwel Cornet|ci|HC|73|827469746656
5nxe|Pablo|pt|LG|73|697364713669
5w9q|Soungoutou Magassa|fr|EFB|73|544966647273
5vhy|Oliver Scarles|gb-eng|C|71|694865687064
5r84|Keiber Lamadrid|ve|HJGF|70|716468715563
1qwz|Divine Mukasa|gb-eng|GF|69|686769705860
5yky|Kaelan Casey|gb-eng|B|63|553443486366
5yq4|Mohamadou Kanté|fr|EF|63|654355616167
1i6u|Lewis Orford|gb-eng|EF|61|614659595761
1miq|Ezra Mayers|gb-eng|B|60|672839445966
>WHU||wen
5oe7|Constance Picaud-Inconnu|fr|A|83|828078858283
4vf8|Viviane Asseyi|fr|JH|80|868176815071
5oop|Katie Zelem|gb-eng|EF|80|657881797781
5q9s|Ebony Salmon|gb-eng|LG|78|867875764164
5bx4|Riko Ueki|jp|L|77|697767764669
5hlq|Estelle Cascarino|fr|B|76|664565657770
5p4l|Inès Belloumou|dz|CH|76|815267717370
1k5z|Oona Siren|fi|FIEK|75|596874747070
1pzb|Yu Endo|jp|DI|75|623366627451
54zw|Tuva Hansen|no|BDI|75|544868667967
5p87|Kelly Gago|fr|LHJ|75|787367753467
5uyl|Nadine Riesen|ch|DCIH|75|706469697465
5pz9|Laia Codina|es|B|74|384264667866
5uyk|Seraina Piubel|ch|ILK|74|646973744350
5opb|Megan Walsh|ie|A|72|716970757172
5wji|Ffion Morgan|gb-wls|ID|72|747069742456
1k5w|Eva Nyström|fi|B|70|534260667069
1siv|Ylinn Tennebø|no|D|67|573253636645
1jm3|Leila Wandeler|ch|IK|66|716362663345
1vne|Sienna Wareing|gb-eng|L|62|656350622355
5ppk|Halle Houssein|tr|GF|62|735758664348
1s6k|Ria Bose|gb-eng|D|61|604052566156
1j2g|Rebekah Dowsett|gb-eng|A|60|595857595958
1nef|Niamh Peacock|gb-eng|B|60|572545515960
>xv|Bay FC|wus
4v7l|Cristiana Girelli|it|L|83|788170814578
5txo|Racheal Kundananji|zm|HLJG|81|948073825988
5ztf|Claire Hutton|us|EFB|81|716974817871
5a3g|Aldana Cometti|ar|B|79|623056638077
52ld|Abby Dahlkemper|us|B|78|395063628168
5q6s|Kelli Hubly|us|B|77|474666618076
5qae|Caprice Dydasco|us|DC|77|785671747460
5q6u|Emily Menges|us|B|74|474860677771
5q7m|Dorian Bailey|us|FE|74|736373727165
5v0r|Jordan Silkowitz|us|A|73|737072707372
1j8f|Kennedy Fuller|us|GIFK|72|656773736267
1mxl|Taylor Huff|us|GFE|72|686972745655
5q6g|Alyssa Malonson|us|C|72|635665697253
5q8j|Joelle Anderson|us|B|72|576772737271
1nje|Hannah Bebar|us|EF|71|676367706468
1j8v|Caroline Conti|us|FLHG|70|676870695566
1mt2|Karlie Lema|us|LG|70|806765674375
5v0d|Jenna Nighswonger|us|CH|70|717173676859
5v6f|Anouk Denton|gb-eng|DE|70|714759616956
1ie2|Alex Pfeiffer|us|KI|69|706669694362
5v0h|Sydney Collins|ca|DBCE|68|564054587160
5y4k|Keira Barry|gb-eng|HJ|66|676362652262
1jb4|Maddie Moreau|us|CH|64|645258636148
1s27|Heather Gilchrist|us|B|64|542545446360
1jj3|Emmie Allen|us|A|62|636056636357
>xw|Nottingham Forest|en
523z|Morgan Gibbs-White|gb-eng|GF|83|757883856374
5yio|Murillo|br|B|82|795567718283
448r|Chris Wood|nz|L|81|538267714080
4a1l|Matz Sels|be|A|81|827978828281
5sqr|Ousmane Diomande|ci|B|81|802652708088
53pr|Nikola Milenković|rs|B|80|534662608184
57jl|Neco Williams|gb-wls|CD|80|715073757972
4tcg|Ola Aina|ng|DC|79|876271747775
4zxn|Xaver Schlager|at|EF|78|666972767478
51gl|Ibrahim Sangaré|ci|EF|78|586673727782
53i3|Nicolás Domínguez|ar|EFHJ|78|676575767674
55r8|Callum Hudson-Odoi|gb-eng|HJ|78|777575805063
5fk4|Arnaud Kalimuendo|fr|LHIG|78|797965793472
1p9m|Igor Jesus|br|L|77|687765723676
5j24|Dan Ndoye|ch|HIJK|77|887270796265
5did|Dilane Bakwa|fr|IK|76|877272773064
5kq9|Omari Hutchinson|gb-eng|IGK|76|797372795558
1lc6|Nicolò Savona|it|DI|75|685369697471
1pfx|Jair Cunha|br|B|75|673859587479
51tm|Ryan Yates|gb-eng|EF|75|476167677575
5hjc|Morato|br|BC|75|533757607580
5i4t|Luca Netz|de|CHJ|73|714970737066
5nz1|James McAtee|gb-eng|IGKF|73|706970754156
5144|John Victor|br|A|71|746766767468
5y5s|Tyler Bindon|nz|B|70|554659646973
560k|Steven Benda|de|A|68|686563706866
1laa|Zach Abbott|gb-eng|BD|63|633452546366
1j9u|Eric da Silva Moreira|de|DI|61|694757635956
>NEW||en
5pcf|Lewis Hall|gb-eng|C|83|786481828068
4i2n|Fabian Schär|ch|B|81|496876738376
5eap|Sven Botman|nl|B|81|563762658280
5hqd|Malick Thiaw|de|B|81|704770718280
5m92|Tino Livramento|gb-eng|DCIH|81|825173797873
4sbq|Joelinton|br|FE|80|687276798290
514m|Harvey Barnes|gb-eng|JKHI|80|828175814366
516w|Yoane Wissa|cd|L|80|808170783170
5g06|*Nick Woltemade|de|LG|80|678072814177
48sw|*Dan Burn|gb-eng|BC|79|423666637984
4f0l|Jacob Murphy|gb-eng|KI|79|767778796066
5iny|Anthony Elanga|se|KI|79|947074803965
1j3u|Bazoumana Touré|ci|JHGF|78|917071822952
4da9|Nick Pope|gb-eng|A|78|787764807876
5aiz|Jacob Ramsey|gb-eng|FJGH|78|787576816971
5jso|Lukáš Horníček|cz|A|77|767674787676
5vly|Lewis Miley|gb-eng|FDEI|77|686676757669
534h|Joe Willock|gb-eng|FG|76|757274787268
5ikh|Amar Dedić|ba|D|76|836272806878
5sqf|William Osula|dk|L|75|887360762571
1mfq|Aladji Bamba|fr|FE|72|595767706775
1nj4|Sean Steur|nl|FEG|72|715371756467
1jkm|Ewen Jaouen|fr|A|70|717068707170
1iys|Park Seung Soo|kr|JH|62|875853652652
48t3|Mark Gillespie|gb-eng|A|62|636160646361
1jrt|Leo Shahar|gb-eng|DI|60|694255605651
1o0v|Sean Neave|gb-eng|LG|59|656053602250
5yo2|Aidan Harris|gb-eng|A|59|595758595958
>xx|Angel City FC|wus
5pjk|Sveindís Jane Jónsdóttir|is|LKGI|83|927677834672
59ov|Hina Sugita|jp|EF|81|747881837758
1j6v|Ally Sentnor|us|GLF|78|727276806462
4umk|Sydney Leroux|us|L|78|747578784476
5b7n|Jun Endo|jp|HIJK|78|797374784867
1nxh|Riley Tiernan|us|LHJ|77|677365763065
57t7|Claire Emslie|gb-sct|IK|77|717178754568
5qav|Sarah Gorden|us|B|76|855455677777
5v0c|Emily Sams|us|BD|76|604659637971
5q9m|Nealy Martin|us|EF|75|584968667769
5w1p|Gisele Thompson|us|DI|75|825965746958
5uii|Ary Borges|br|FE|73|737468756364
5v10|Angelina Anderson|us|A|70|706866717068
1p4k|Hannah Seabert|us|A|69|676664726768
1pe4|Evelyn Shores|us|CH|69|713262566665
1o6c|Maiara Niehues|br|IGFK|68|556267656269
1j7o|Savy King|us|B|67|665357676766
1nhj|Prisca Chilufya|zm|L|66|756156663569
1s5s|Taylor Suarez|us|HJ|66|715762675561
1s70|Faith Nguyen|us|A|66|665864676666
1s2g|Carina Lageyre|us|FE|65|675961655470
1oqy|Sophia Mattice|us|B|64|513848536664
1s2h|Karsyn Cherry|us|B|62|582842446365
>xy|Badalona Women|wes
5u03|Elena Julve|es|KILG|83|897780846577
4vb5|Vicky Losada|es|FEB|78|617276786668
5tyn|Sonia Majarín|es|BCEF|78|735269657778
5ura|Antonia Canales|cl|A|78|777868797779
5txc|Itziar Pinillos|es|DCIH|76|735873787273
5tzg|Cristina Cubedo|es|B|76|545062657581
5tzo|María Llompart|es|FGE|76|857373786776
5tzz|Irina Uribe|es|LJHG|76|807670774577
5wso|Lauri|es|LGFE|76|757672764272
5tzl|Sheila|es|L|74|737266755069
5txx|Berta Pujadas|es|B|73|756563597277
5tw5|María Valenzuela|es|A|72|706975737072
5u0s|Lucía Martínez|es|EFB|72|715474716967
5rk2|Lorena Navarro|es|FEL|70|546369695354
5twu|Jessica Martínez|py|LJH|70|597369704672
5u19|Izarne Sarasola|es|CDE|70|585968677161
5u13|Mirari Uria|es|LKI|69|707170704561
5yqx|Nerea Carmona|es|B|65|343558526854
5zb1|Paula Sánchez|es|FEIG|64|575360624856
1qu8|Berta Doltra|es|DIK|59|645053525757
>xz|Rosario Central|ar
3xwa|*Ángel Di María|ar|KIGL|82|718085854362
53ti|Jaminton Campaz|co|HGJF|76|827373763059
4pdu|Conan Ledesma|ar|A|75|777270787772
5giv|Franco Ibarra|ar|EFB|75|695266677480
5bin|Facundo Mallo|uy|B|74|593144487480
4j0l|Pol Fernández|ar|FEIB|73|646572736563
5a2n|Federico Navarro|ar|EFB|73|744465717263
5hvd|Vicente Pizarro|cl|EF|73|635667716970
5nby|Agustín Sández|py|CE|73|814459637084
4rmk|Juan Cruz Komar|ar|B|72|583650547280
53wc|Enzo Copetti|ar|LGF|72|817064704979
573m|Emanuel Coronel|ar|DIEK|72|733256597068
5ay3|Gastón Ávila|ar|BC|72|724665667271
4s45|Franco Cervi|ar|HJ|71|746670725549
4ymr|Alexis Soto|ar|CHJ|71|794663716476
5thp|Alan Rodríguez|uy|FEKG|71|736267775849
57v9|Tomás Badaloni|ar|L|70|537053642970
3jqw|Marco Ruben|ar|L|69|536963654267
4m25|Axel Werner|ar|A|69|717072687167
1iun|Sebastián Zaracho|py|B|68|614550556969
1m3w|Gaspar Duarte|ar|IK|68|765959693162
1np8|Ignacio Ovando|ar|B|68|642746566969
5qoq|Julián Fernández|ar|KIJH|68|776362733852
1o8u|Giovanni Cantizano|ar|HGJF|66|645064724651
5otg|Ulises Ciccioli|ar|D|63|683951565960
5tgv|Fabricio Oviedo|ar|LIK|63|576348613560
1jaf|Juan Giménez|ar|BDE|61|483154446359
1mhd|Damián Fernández|ar|A|60|586056605858
1rfp|Elías Verón|ar|D|60|673648525655
1t7o|Lucas Ramos|ar|FE|60|655956604858
1u0o|Lisandro Duarte|ar|LK|60|626247612444
1lqs|Kevin Tomás Gutiérrez|ar|FE|59|674857585251
1m0n|Santiago Segovia|ar|GFE|59|695455603456
1tpa|Marcelo Cabrera|ar|GHF|59|675755594557
1mfa|Luca Raffin|ar|B|58|672540415864
1se9|Alvaro Güich|ar|BD|58|524049455759
>x10|Villarreal CF|es
3yua|*Péter Gulácsi|hu|A|82|818171818185
5o04|Moleiro|es|HGJF|82|867677845168
4gkd|Gerard Moreno|es|LKGI|81|768277804873
4ugu|Nicolas Pépé|ci|KLIG|81|878075843769
4mcm|Ayoze|es|LJGH|80|818178815966
56i3|Pape Gueye|sn|FE|80|727375787882
5sw8|Carlos Romero|es|CH|80|817577807774
51xh|Santi Comesaña|es|FE|79|597274757777
531h|Juan Foyth|ar|BD|79|664772718076
5gev|Georges Mikautadze|ge|L|79|838074824174
5mgy|Sergi Cardona|es|CH|79|825675767575
5jr9|Luiz Júnior|br|A|78|787770787878
5vci|Renato Veiga|pt|B|78|786073727782
5xcd|Santiago Mouriño|uy|DB|78|784165737982
587n|Logan Costa|cv|B|76|564059677777
5afk|Tajon Buchanan|ca|IK|76|907068776773
5ox6|Ilias Akhomach|ma|KI|75|777171773260
5z0j|Pau Navarro|es|BDF|74|624062677766
5qq8|Alex Freeman|us|DF|73|826669716974
5r3y|Willy Kambwala|fr|B|72|663056647171
5t6s|Tani Oluwaseyi|ca|LI|71|857256663169
1rs9|Carlos Macià|es|FE|65|655358656062
5tot|Rubén Gómez|es|A|63|636261616363
1mg4|Alassane Diatta|sn|EF|62|534254526461
>x11|CA Osasuna|es
41bj|Ante Budimir|hr|L|82|658363743681
4sub|Sergio Herrera|es|A|79|797975807977
5jwa|Enzo Boyomo|cm|B|79|773859577886
514a|Valentin Rosier|fr|DIK|78|806072777576
455u|Aitor Fernández|es|A|77|777468807776
4itq|Rubén García|es|IK|77|737579774753
5894|Catena|es|B|77|583961547778
5ayv|Moncayola|es|FEIG|77|637076767376
4fem|Moi Gómez|es|FE|76|597178776662
4gll|Lucas Torró|es|EF|76|456468677576
4q2m|Diego Rico|es|CB|76|695776717576
5jsp|Aimar Oroz|es|GFHJ|76|677376786567
5t7t|Abel Bretones|es|CHJ|76|776871717280
5fjc|Raúl García|es|LG|75|687663702970
5j6j|Raúl Moro|es|JHIK|75|846670782751
5nm3|Dubasin|es|KJLI|74|787369733664
5u7l|Herrando|es|B|74|453757657573
4trk|Kike Barja|es|JHKI|73|746970733759
5voz|Iker Muñoz|es|EF|73|546466707170
1j8u|Osambela|es|BEF|66|625557646570
1lfe|Rockson Yeboah|gh|B|65|733643526272
1izx|Arguibide|es|DIK|63|704958635958
1qcl|Mauro Echegoyen|es|EF|63|654855596163
>x12|Ajax|nl
44hs|*Marc-André ter Stegen|de|A|82|818285828181
4jqa|*Julian Brandt|de|GFE|82|697783844569
5nvg|Youri Baas|nl|BCF|78|734172747973
5ycl|Marcos Leonardo|br|LG|78|777760732766
4wgf|Kasper Dolberg|dk|L|77|687866753067
4zco|Caio Henrique|br|CH|77|775877777266
5vn4|Oscar Gloukh|il|GJFH|77|727473823449
4ais|Steven Berghuis|nl|KGIF|76|627584764266
4d0b|Davy Klaassen|nl|FE|76|417772707475
438f|Daley Blind|nl|BCF|75|346282757768
5jrz|Tolu Arokodare|ng|L|75|767456653182
5zxd|Maher Carrizo|ar|KI|74|866966784271
5ory|Youri Regeer|nl|EFDB|73|695771727169
5fiv|Oliver Edvardsen|no|JKHI|72|806764745672
5u5h|Lucas Rosa|br|DCE|72|784262676970
1j1z|Jorthy Mokio|cd|EFC|71|675064726970
52jf|Maarten Paes|id|A|71|726866727272
52jg|Owen Wijndal|nl|CH|71|785469696571
5roh|Anton Gaaei|dk|DI|71|866663656275
1l7g|Dies Janse|nl|B|70|633661636879
1ndc|Rayane Bounida|ma|KGI|69|666272743355
1mqc|Aaron Bouwman|nl|B|68|575156616870
1pua|Joeri Heerkens|nl|A|66|676367696768
1rvp|Abdellah Ouazane|ma|GJFH|66|766164714263
5plc|Amourricho van Axel Dongen|nl|JH|66|795959702955
1mi0|Paul Reverson|gh|A|65|666265706664
5z7j|Tristan Gooijer|nl|DBE|65|713852646272
1q8n|Jofre Torrents|es|C|64|663259646063
1ma0|Jan Faberski|pl|KI|63|815253712639
1r5h|Pharell Nash|nl|JLH|63|865756652655
1ru8|Jinairo Johnson|nl|BEF|62|764455606069
1mi6|Diego Pugno|it|LG|61|586152612254
>x12|Ajax|wnl
50cz|Sherida Spitse|nl|BE|82|677080738481
58bf|Katja Snoeijs|nl|LGIF|78|817966774367
5hly|Joëlle Smits|nl|L|75|737657722268
5wxt|Nadine Noordam|nl|FE|74|696468715468
5yd1|Daliyah de Klonia|nl|D|73|744559657268
1pgy|Nurija van Schoonhoven|nl|FG|72|696771696065
1ph5|Louise van Oosten|nl|FE|71|695970686667
1tr2|Amber Visscher|nl|CB|71|642757607061
5r59|Sari Kees|be|B|71|613246597465
5oi4|Ella Touon|ch|CB|70|694864667071
1mwb|Bo van Egmond|nl|LKI|67|826762662958
1ph1|Ranneke Derks|nl|L|66|846755633354
1ki3|Jade van Hensbergen|nl|FE|65|686057685561
1p75|Isa Colin|nl|FE|65|685962646461
1mfg|Femke Liefting|nl|A|63|606163636062
1ph6|Xanne Kip|nl|L|63|835954642459
1ph8|Mirte van Koppen|nl|JKHI|63|806055642454
1nln|Danae van der Vliet|nl|A|59|595660615955
>x13|Panathinaikos|gr
48ww|Stefan de Vrij|nl|B|82|664267698575
4wlt|Davide Calabria|it|DF|77|775770737566
4wtd|Levi García|tt|LKI|77|877470803579
1ikp|Kings Kangwa|zm|FE|75|817573796269
4goq|Anastasios Bakasetas|gr|GF|75|608076745975
4zux|Rick van Drongelen|nl|B|75|623061607480
59x7|Iñaki Peña|es|A|75|747274777474
1ryw|Andreas Tetteh|gr|LK|74|827057713879
4sur|Pedro Chirivella|es|EF|74|545170676969
5fdp|Giorgos Kyriakopoulos|gr|CHJ|74|706667707072
5l9n|Anass Zaroury|ma|HGJF|74|847069772761
5ngt|Vicente Taborda|ar|GFIK|74|737070745266
1sb5|Adriano Jagušić|hr|GKIF|73|726873753863
4qum|Sverrir Ingi Ingason|is|B|73|525357577377
4rhy|Cyriel Dessers|ng|L|73|727455672875
5b91|Adam Gnezda Čerin|si|FE|73|736571736672
5ffn|Facundo Pellistri|uy|IHKJ|73|826466753863
4kk8|Lucas Cháves|ar|A|72|677280746773
4pc5|Erik Palmer-Brown|us|B|72|623052547175
52if|Ahmed Touba|dz|B|72|705362627080
1v6o|Triantafyllos Tsapras|gr|DI|71|745169686470
5kfm|Victor Kristiansen|dk|C|71|675965686870
1qqi|Miloš Pantović|rs|LJ|70|757055713367
3xia|Moussa Sissoko|fr|FIEK|70|516371696978
4d1r|Tonny Vilhena|nl|FEG|70|667172697171
5sto|Etienne Camara|fr|EF|70|594560636871
1lxe|Santino Andino|ar|HIGJ|69|886260733663
1rz1|Sotiris Kontouris|gr|EF|69|765861676569
1s1i|Pavlos Pantelidis|gr|IHK|69|806861683870
4thq|Konstantinos Kotsaris|gr|A|69|716564737168
5xgl|Elmin Rastoder|mk|L|69|736850662172
1sfh|Georgios Katris|gr|B|68|643747586966
1pks|Georgios Kyriopoulos|gr|KGI|64|735758682853
1pl1|Giannis Bokos|gr|KI|63|745956662549
1s93|Iason Nempis|gr|L|56|625741522649
>x14|Al Ittihad|sa
4b08|*Danilo Pereira|pt|B|82|526468718285
56m4|*Moussa Diaby|fr|IKHJ|82|946976854459
51n6|Youssef En-Nesyri|ma|L|80|788162703581
4uch|Steven Bergwijn|nl|GHJF|78|817675824171
5196|Houssem Aouar|dz|GFEL|78|687475816567
56in|Predrag Rajković|rs|A|77|777572797777
5nkk|Roger Fernandes|pt|HIJK|75|906766785761
5jzq|Dion Lopy|sn|EFB|73|766269737181
56uk|Muhannad Al Shanqeeti|sa|DCF|72|834964676671
5v2i|George Ilenikhena|ng|L|72|797056712762
5st1|Mahamadou Doumbia|ml|FEG|71|776968806272
4ior|Hassan Kadish|sa|CBE|70|764962626677
53ob|Abdulrahman Al Obud|sa|IHKJ|69|916159714559
5u3z|Marwan Al Sahafi|sa|JLKH|69|886558704760
5xr2|Jan-Carlo Simić|rs|B|69|673046496969
4ixx|Saleh Al Shehri|sa|L|68|636652632873
4r16|Ahmed Sharahili|sa|B|68|663360636769
4zph|Mukhtar Ali|sa|EF|68|655667685972
5k6a|Ahmed Al Ghamdi|sa|HIGJ|66|806259704261
5rgq|Bryant Ortega|ve|EFG|66|736164666057
4tof|Fawaz Al Sagour|sa|DCI|64|894658615464
5hmq|Faris Abdi|sa|C|64|743951605873
5nm4|Saad Al Mousa|sa|B|64|532553556471
1smo|Stephane Keller|cm|B|61|593141455971
56p7|Hamed Al Ghamdi|sa|FGE|61|686262695143
1mez|Mateo Borrell|ar|EF|60|694453595764
5uim|Muath Faqihi|sa|CH|60|743347555669
5x87|Abdulellah Hawsawi|sa|FEG|60|684756725267
5ylw|Rakan Kaabi|sa|EF|60|683750535866
5wag|Ahmed Al Julaydan|sa|DIK|58|673150565260
5xwz|Farhah Al Shamrani|sa|FE|58|684456635760
5yoj|Talal Haji|sa|L|58|545845531861
5zqh|Mohammed Al Absi|sa|A|58|585855625853
1ks9|Mohammed Barnawi|sa|BD|55|592239465362
5tjl|Osama Al Mermesh|sa|A|55|565150595650
1los|Mohammed Fallatah|sa|FE|51|414147524845
1lun|Yaseen Al Jaber|sa|B|51|492234385156
1omk|Adnan Al Bishri|sa|LG|50|614748524753
>x15|RC Lens|fr
4e5m|Florian Thauvin|fr|KLIG|82|707984834668
4wvo|Matthieu Udol|fr|CH|81|706176767984
5tta|Robin Risser|fr|A|81|827684848278
50ga|Odsonne Édouard|fr|L|78|687766764573
5t3p|Samson Baidoo|at|B|78|742654657779
1m48|Ismaëlo Ganiou|fr|B|77|735661677780
4qqs|Jonathan Gradit|fr|B|77|642963697777
4sj1|Ruben Aguilar|fr|DI|77|645370747575
5acg|Saud Abdulhamid|sa|DIFK|77|865067757171
1lsg|Franjo Ivanović|hr|L|75|747666722973
4d0e|*Thorgan Hazard|be|GJLF|75|627475785367
53zz|Amadou Haidara|ml|FE|75|616775767168
4vc0|Florian Sotoca|fr|LKGI|74|567474705071
1klg|Yacine Titraoui|dz|EF|73|645871746967
1nht|Andrija Bulatović|me|FE|73|685874736463
1nwh|Rayan Fofana|fr|L|73|877159723563
5kh4|Abdallah Sima|sn|JH|73|877466714172
54zk|Michaël Cuisance|fr|FIGK|72|676774785166
1ngg|Nidal Čelik|ba|B|71|593552586974
5e5t|Michał Skóraś|pl|JH|71|816464744470
4a3t|Mathieu Gorgelin|fr|A|70|676968726771
5hem|Maik Nawrocki|pl|B|70|715158617069
5jv7|Jhoanner Chávez|ec|CHJ|70|815964706565
1m47|Kyllian Antonio|fr|B|69|633754617164
3ski|Régis Gurtner|fr|A|69|656670686571
1nyl|Souleymane Sagnan|ml|B|66|613551526666
1olv|Ilan Jourdren|fr|A|62|606158656059
>x15|RC Lens|wfr
5whi|Elisa Launay|fr|A|72|687376746873
5whx|Carla Polito|fr|EFB|70|615360656769
1oth|Emma Smaali|dz|CHB|69|713858676957
5s6s|Roseline Éloissaint|ht|LG|69|746867754161
5wi3|Louann Archier|fr|KI|69|816959703065
5p5z|Léa Notel|fr|BC|68|604865656965
5usq|Jennyfer Limage|ht|BEF|68|595458666776
1jbm|Morgane Duporge|fr|FE|67|605961665960
1otj|Clara Bertrand|fr|FE|66|694362674348
1v0t|Sofia Djoubri|fr|IK|63|665360643448
1v0u|Noémie Gelders|be|GF|63|595164654051
1v0s|Caroline Devant|fr|B|62|573041456362
5tey|Ananée Yeboah|fr|L|62|815950662553
1v0v|Léna Mouzon|fr|D|61|633754545952
5s6w|Laureen Oillic|fr|BC|61|744151616262
1j2t|Noa Lambrecht|fr|CB|60|542449535755
1ot8|Ambre Bouchard|fr|A|60|585759595862
1lko|Célia Aggoune|fr|GLF|58|625249573639
1soz|Lou Marchal|fr|A|58|595953585956
>x16|Beşiktaş|tr
4g1p|Leandro Trossard|be|JH|82|768279853059
57ot|Orkun Kökçü|tr|FEG|82|728084807080
5a5a|*Dušan Vlahović|rs|L|81|778469753584
4sr1|*Alexander Nübel|de|A|80|817579828177
4nbw|Václav Černý|cz|IGFK|77|857271773965
5jin|Emmanuel Agbadou|ci|B|77|805063657681
4uzq|Wilfred Ndidi|ng|EF|75|646571727380
5bwo|Oh Hyeon Gyu|kr|L|75|787555694382
4k7i|João Mário|pt|HIGJ|74|657276776064
4wtr|Milot Rashica|xk|IHKJ|74|817571755671
4z4g|Felix Uduokhai|de|B|74|693955617478
51n3|*Salih Özcan|tr|EF|74|635967727578
53ip|Amir Murillo|pa|DBI|74|805870726976
5eok|Ali Al Musrati|ly|EF|74|436668667277
5epf|Tiago Djaló|pt|B|74|764261637375
5hk1|Emirhan Topçu|tr|BC|74|733357657576
5vw8|Semih Kılıçsoy|tr|LG|73|697467773267
5els|Rıdvan Yılmaz|tr|CF|72|865666746659
5vd9|Kassoum Ouattara|fr|CHJ|72|774465696668
4ztp|Amir Hadžiahmetović|ba|EF|71|516072686870
5pxt|Junior Olaitan|bj|HGFJ|71|806769716178
5hha|Jean Onana|cm|FEB|70|446668707076
5tdu|Yasin Özcan|tr|BCE|70|744862647072
5g7s|Kartal Yılmaz|tr|EF|69|675272686568
59oe|Doğan Alemdar|tr|A|68|676666696770
1jsr|Taylan Bulut|de|DI|67|824959616269
5z9z|Mustafa Erhan Hekimoğlu|tr|LHIJ|67|746553673271
1nkh|Élan Ricardo|co|FE|66|625663635771
5n18|Can Keleş|at|IHKJ|66|786359683561
1joq|Ilhan Fakili|tr|HIJK|64|745555691956
5s7g|Emrecan Uzunhan|tr|B|62|573044516071
1jld|Fahri Kerem Ay|tr|FGE|60|665559615257
1ryg|Ahmet Sami Bircan|tr|LIHK|60|676248601951
1m8e|Emir Yaşar|tr|A|58|566363585655
5z9x|Yakup Arda Kılıç|tr|JKH|57|725248632853
>x17|Al Shabab|sa
4gte|Yannick Carrasco|be|JHL|82|888178845871
4i11|Thomas Partey|gh|EF|78|597176747778
4plh|Roger Martínez|co|LG|77|797968784181
4uz2|Daniel Podence|pt|HIJK|76|766973823351
57zf|Yacine Adli|fr|FGE|76|726977757075
4q9f|Josh Brownhill|gb-eng|EFG|75|687473747178
4mm2|Tin Jedvaj|hr|BD|72|705156647373
5ukq|Dhari Al Enazi|sa|CH|67|783255685966
1jfc|Hammam Al Hammami|sa|IK|64|795656693551
55nc|Ali Al Asmari|sa|FEB|63|646061645770
5wm0|Mohammed Al Shuwayrikh|sa|B|63|622949546171
1jlq|Mamadou Thierno Barry|sn|B|61|564350556067
59fy|Mohammad Al Thani|sa|DIK|61|805354645163
5tlh|Hussain Al Sibyani|sa|HCIJ|61|814150635451
5k4e|Awadh Al Nashri|sa|EF|60|543949515867
5uip|Mubarak Al Rajih|sa|DBE|60|672341466169
5glk|Mohammed Al Mahasna|sa|A|58|575454615760
5rw9|Hisham Al Dubais|sa|L|57|695643552257
5s36|Ali Makki|sa|BDCE|57|492746425865
5vc9|Mohammed Harboush|sa|DCI|57|772844555044
1l5m|Majed Abdullah|sa|L|54|545638511763
1nts|Talal Al Shubili|sa|EF|54|534049535261
5o22|Abdullah Matuq|sa|IHK|54|804945542359
5xhd|Abdulaziz Al Ouwiradi|sa|A|54|565050575655
1ksa|Hamad Al Khorayef|sa|L|53|515145543160
1ouw|Abdulaziz Hadhood|sa|EFG|53|674549535261
1m8y|Emad Qaysi|sa|HIJ|52|714246533950
1n8t|Meshal Saad|sa|A|52|585649475848
1m8x|Amjad Haraj|sa|BD|51|482431375355
1rzj|Mohammed Al Otaibi|sa|A|51|514953535147
1s3c|Nasser Al Bishi|sa|BE|51|652840495053
>x18|Sassuolo|it
4irb|Domenico Berardi|it|KI|82|818080833768
57yh|Armand Laurienté|fr|JH|80|917574823651
43j6|Nemanja Matić|rs|EF|77|306674727676
57ad|Kristian Thorstvedt|no|FE|76|577274736883
51z6|Andrea Pinamonti|it|L|75|647759722967
5mgs|Jay Idzes|id|B|75|434762627583
5nv3|Ismaël Koné|ca|FE|75|756670766771
4zws|Arijanet Murić|xk|A|74|727175767273
57vt|Sebastian Walukiewicz|pl|DI|74|643959657574
5gdi|Stefano Turati|it|A|74|787169767872
5h6x|Josh Doig|gb-sct|CH|73|766266696867
5wcn|Fedde Leysen|be|B|73|594060547375
5p29|Cristian Volpato|au|KI|72|697068733959
5r5a|Daniel Boloca|ro|FE|72|506169726771
5rzq|Benjamín Domínguez|ar|HJ|72|826867754249
56fw|Nicholas Pierini|it|LIHG|71|906964764359
5i6w|Fali Candé|gw|BCH|71|785665677073
5ifg|Andrea Ghion|it|FE|70|665669726664
5miy|Cas Odenthal|nl|B|70|603652587075
5o8b|Riccardo Ciervo|it|IDK|70|806264705468
1lxp|Vasilije Adžić|me|GF|69|606867725957
5jgr|Rafael Obrador|es|CH|69|794361636561
5vym|Luca Lipani|it|FE|69|465566686764
57wn|Fabrizio Caligara|it|FG|67|595964696568
5ids|Kieron Bowie|gb-sct|L|67|696658634180
5p2a|Filippo Missori|it|DI|67|623558596660
5su9|Edoardo Iannoni|it|FE|67|536067655962
5t3y|Yeferson Paz|co|D|67|735163686357
5xi9|Edoardo Pieragnolo|it|CH|67|663460626464
1jmq|Darryl Bakola|fr|GF|66|575666695359
5ijw|Laurs Skjellerup|dk|L|66|836256613571
5t45|Patrick Amoako Nuamah|it|GHFJ|65|815864665864
5f7v|Alessandro Russo|it|A|64|686257646861
1lhk|Flavio Russo|it|L|63|606445652557
5yge|Kevin Miranda|it|B|63|533146496563
1qcr|Gioele Zacchi|it|A|62|616259626161
>x19|SC Braga|pt
4kr0|Ricardo Horta|pt|GJIF|82|788181824670
59i5|Víctor Gómez|es|DIK|78|835175787275
3h9n|João Moutinho|pt|FE|77|366780757065
5rvw|Leonardo Lelo|pt|HC|76|815973757173
56cy|Jonas Wind|dk|LG|75|527671753674
5h4f|Vítor Carvalho|br|EFB|75|766064717280
5jwe|Pau Víctor|es|LKGI|75|737570765169
5nun|Gustaf Lagerbielke|se|B|75|523761647478
55j9|Sikou Niakaté|ml|B|74|723952647479
5jbf|Bright Arrey-Mbi|de|BC|74|842953667280
5o0y|Jean Baptiste Gorby|fr|EF|74|455567697172
5o1i|Gabri Martínez|es|HIJK|74|836666765967
5t7g|Gabriel Silva|br|JLIH|74|957067742962
5zvd|Diogo Travassos|pt|DCIH|74|886470766773
5aoy|Fran Navarro|es|L|73|737456713675
5kal|Sergio Barcia|es|B|73|793260637378
5x74|Jovan Milošević|rs|L|72|547357693371
5yen|Demir Ege Tıknaz|tr|EF|72|696566696876
1j6j|Bernardo|br|A|71|696966706972
5r5g|Adrian Barišić|ba|B|71|492745417477
5s9u|Denis Huseinbašić|ba|EFBG|70|666265736370
5thj|Mario Dorgeles|ci|FIGE|70|756267745864
1mts|Diego Rodrigues|pt|FE|68|675864696366
5zyw|Adrian Bajrami|ch|BCE|67|652744446867
56pk|Tiago Sá|pt|A|66|656563646565
1lzu|Jónatas Noro|pt|B|64|722241536763
1trv|Luisinho|pt|GF|64|685266654462
1rlz|Tommy Marqués|es|EF|63|644159626165
1tzf|António Gil|pt|GF|63|725461634256
>OL||fr
4pib|Corentin Tolisso|fr|FEG|82|687980767982
4u9v|Moussa Niakhaté|sn|B|81|684965648281
5n1f|Dominik Greif|sk|A|81|787683827882
57y4|Loïs Openda|be|LG|80|947969783075
5ami|Pavel Šulc|cz|GL|79|747775784773
5otv|Tyler Morton|gb-eng|EF|79|656580777474
4j08|Nicolás Tagliafico|ar|CH|78|685670757776
4grw|Clinton Mata|ao|B|77|796168747778
4u7q|Ainsley Maitland-Niles|gb-eng|DIFK|77|796574767274
5hus|Malick Fofana|be|HJ|77|856970834046
5nk7|Abner Vinícius|br|CHF|76|806073747169
50ub|Rémy Descamps|fr|A|75|747265767475
5hm0|Tanner Tessmann|us|EF|75|536571717280
5m8m|Ruben Kluivert|nl|B|75|853458657477
4ttb|Duje Ćaleta-Car|hr|B|74|534055577377
5rdn|Ernest Nuamah|gh|IK|74|817069782458
1ps3|Khalis Merah|fr|GFE|73|665571785845
5a4i|Mads Bidstrup|dk|EF|73|705869707174
5m8p|Julien Duranville|be|IHJK|72|886163822649
5mh0|Felix Bacher|at|B|72|573447567180
1iwy|Noah Nartey|dk|FLG|71|666165755764
1sck|Kaïl Boudache|dz|ILKG|71|725967763045
1s7i|Rémi Himbert|fr|LKJI|70|757059743358
5ajn|Paul Akouokou|ci|EF|69|635664696863
5x3w|Mohamed Ouédraogo|bf|CHJ|69|753760656466
1oco|Noham Kamara|fr|B|68|694459616962
1q9e|Mathys De Carvalho|pt|EF|68|565464636363
5zvq|Zachary Athekame|ch|DI|68|794856656466
5z45|Mahamadou Diawara|fr|FE|67|635464656270
1t39|Steeve Kango|fr|D|66|764050675962
1nhh|Lassine Diarra|ml|A|64|656058666563
1oap|Alejandro Gomes Rodríguez|gb-eng|LJG|64|716353642060
1rj3|Adil Hamdani|fr|HJ|64|755360723242
5yku|Justin Bengui|fr|A|61|615755626160
>LAZ||it
4q52|Mattia Zaccagni|it|JH|82|877877845762
4ict|Alessio Romagnoli|it|B|81|584056698282
551b|Davide Frattesi|it|FG|80|807777807374
4ziq|*Danilho Doekhi|nl|B|79|634258618085
4j35|Danilo Cataldi|it|FE|78|657278787366
4sv3|Adam Marušić|me|DCIH|78|796667747478
5a02|Boulaye Dia|sn|LG|78|837966784366
5grd|Nicolò Rovella|it|EF|78|736377797566
5grl|Kenneth Taylor|nl|FE|78|697778806769
4w5q|Pedraza|es|CH|76|777172737371
5bx5|Gustav Isaksen|dk|KI|76|887269774154
5e2y|Nuno Tavares|pt|CH|76|836772796872
5hs5|Josip Šutalo|hr|B|76|723263717578
4pfh|Samuel Gigot|fr|B|75|553862607573
51m6|Manuel Lazzari|it|DI|75|896175816851
4f0y|Patric|es|B|74|555368707662
57ol|Luca Pellegrini|it|CH|74|665466767255
5jre|Fisayo Dele-Bashiru|ng|GF|74|847265766872
5nnd|Matteo Cancellieri|it|KI|74|817370764165
5nwh|Tijjani Noslin|nl|L|74|757366784360
5yj4|Christos Mandas|gr|A|74|767172787670
5pcb|Oliver Provstgaard|dk|B|70|603953626877
5ycq|Edoardo Motta|it|A|69|746768687466
1knj|Gabriele Artistico|it|L|68|657055682968
1l5j|Romano Floriani Mussolini|it|IHDC|68|705765676664
5wy2|Petar Ratkov|rs|L|68|636952673167
5wbf|Reda Belahyane|ma|FE|67|595064766745
1md9|Filipe Bordon|br|B|66|583950496376
5vrg|Adrian Przyborek|pl|GIFK|66|735763682957
1j39|Davide Renzetti|it|A|62|596061625962
5si1|Alessio Furlanetto|it|A|61|636058656355
>x1a|Houston Dash|wus
4v88|Lisa Boattin|it|C|82|767582847875
53t0|Jane Campbell|us|A|81|797883827984
4yt4|Danielle Colaprico|us|FE|80|817677817468
5zwj|Avery Patterson|us|DICK|80|686675797966
4vgt|Sophie Schmidt|ca|EF|78|397474777673
5p4u|Sarah Puntigam|at|EF|78|366072747483
5qaz|Paige Nielsen|us|B|78|754861647881
5qb9|Makenzy Robbe|us|HLJG|77|807672764071
1s2i|Kat Rader|us|HJ|75|706774762157
4vg8|Allysha Chapman|ca|CH|75|715162737566
1n6a|Maggie Graham|us|FE|73|676570736770
5p52|Malia Berkely|us|B|73|445767657463
1ij7|Kiki Van Zanten|jm|HLJ|72|757070716559
5qp8|Hillary Beall|us|A|70|687069716869
5wy5|Clarissa Larisey|ca|L|70|777053702057
1s5z|Linda Ullmark|us|IK|68|735963675261
5v0u|Messiah Bright|us|LG|68|696859654367
1s5u|Leah Klenke|us|CBE|67|612553486575
1sdg|Caroline DeLisle|us|A|66|646558666467
1s6m|Kate Faasse|us|L|65|676248671860
5tez|Evelina Duljan|se|IK|65|686063685957
1mw9|Khyah Harper|us|L|64|706253673660
1p2e|Miljana Ivanović|rs|L|62|626150632158
>x1b|SL Benfica|pt
4wuc|Vangelis Pavlidis|gr|L|82|798272804782
4yy1|Fredrik Aursnes|no|FEIK|81|757278807782
4n37|Rafa|pt|GKI|80|867577844857
4yk8|Dodi Lukébakio|be|KIJH|80|857975823165
5dhd|Anatoliy Trubin|ua|A|80|777677847783
5lco|Andreas Schjelderup|no|JH|80|817575824259
5983|Alexander Bah|dk|DI|78|886572757380
5apw|Jhon Durán|co|L|78|808162753480
5kjt|Georgiy Sudakov|ua|GHJ|78|807677806072
5mu9|Richard Ríos|co|FEG|78|816976817285
5pbk|Tomás Araújo|pt|BD|78|823069727779
4q3c|Clément Lenglet|fr|B|77|534569667775
598l|Leandro Barreiro|lu|FEG|77|807069797369
5ahj|Enzo Barrenechea|ar|EF|77|576972747273
5etr|Jakub Kamiński|pl|HGIC|77|847069795762
4j3c|Bruma|pt|JH|75|817470783259
5rsc|Gianluca Prestianni|ar|KIGL|75|876465814453
5xxg|Samuel Dahl|se|CH|75|835268766870
5rht|Alessandro Circati|au|B|74|504158517479
5vi1|Manu Silva|pt|EBF|72|575166646980
5sdo|Samuel Soares|pt|A|70|696783726968
1phj|Joshua Wynder|us|B|66|603144546568
1r0q|Gonçalo Moreira|pt|GF|66|696262753647
1phi|Diogo Ferreira|pt|A|64|646051656463
1scp|Daniel Banjaqui|pt|D|63|794455625862
1scq|Anísio|pt|L|63|606649573162
1urc|Gabriel Índio|br|BC|63|632949515878
5ze0|Jaden Umeh|ie|JH|63|845558682852
1viw|Miguel Figueiredo|pt|FE|62|604861645661
1rug|José Neto|pt|CH|61|674353585856
>x1b|SL Benfica|wpt
5rk0|Caroline Møller|dk|GLF|79|767772784675
5r5i|Lúcia Alves|pt|HCJ|78|756277786862
5wwn|Nycole Raysla|br|JKLH|76|807774763367
5m13|Ana Borges|pt|BD|75|775165687771
5m19|Diana Silva|pt|L|75|797966742660
5m1a|Andreia Norton|pt|FGE|75|676573776065
5m1u|Catarina Amado|pt|DCI|74|776066697070
5okb|Lena Pauels|de|A|73|727269737272
5uv4|Marit Bratberg Lund|no|CB|73|666970647165
5wws|Pauleta|es|EF|73|677274717066
1io3|Chandra Davidson|ca|KI|72|747067725166
5m1p|Diana Gomes|pt|B|72|693057607372
1vtn|Ziqin Shao|cn|L|71|667550653159
1ki6|Beatriz Cameirão|pt|FE|70|686566676163
1nlq|Rakel Engesvik|no|GF|70|706868714465
1vth|Michaely Bihina|cm|A|68|696576726967
1m1p|Frøya Dorsin|no|LK|67|686751692459
5yc4|Lara Martins|pt|L|66|676853642851
1qf6|Clarinha|br|GF|63|685260673848
1lnc|Thaís Lima|br|A|62|615960636164
1r3y|Carolina Tristão|pt|FE|61|665955625666
1m3t|Neide Guedes|pt|GF|60|675154613337
1vtk|Diana Costa|pt|L|60|626147612846
1vti|Carolina Simões|pt|B|59|572644545959
>x1c|Crystal Palace|en
500q|Dean Henderson|gb-eng|A|82|837979828381
53da|Daniel Muñoz|co|DI|82|767073778077
5k14|Adam Wharton|gb-eng|FE|82|546385807769
51ll|Ismaïla Sarr|sn|KI|81|878076804069
52gd|Jean-Philippe Mateta|fr|L|81|758269764281
5dmy|Chris Richards|us|B|80|652760668178
5kdq|Mingueza|es|DHI|80|786979777676
4zkq|Daichi Kamada|jp|FE|79|687579806766
55wz|Tyrick Mitchell|gb-eng|CH|79|755469747773
5k4x|Yeremy Pino|es|JKHI|79|757480813851
1ip4|Anan Khalaili|il|IDK|78|847271806672
4m2f|Walter Benítez|ar|A|78|787772797878
5jf0|Evann Guessand|ci|KIL|78|787673783672
4fck|Will Hughes|gb-eng|EF|77|366276757367
5484|Jørgen Strand Larsen|no|L|77|737962703280
1l79|Jaydee Canvot|fr|B|76|753262687676
4l47|Jefferson Lerma|co|EFB|76|667069737676
4zqi|Takehiro Tomiyasu|jp|CDBF|76|673367717876
577f|Cheick Doucouré|ml|EF|76|545572747470
57pu|Dwight McNeil|gb-eng|IHG|76|677677775565
52v0|Eddie Nketiah|gb-eng|L|75|807564762564
5jga|Chadi Riad|ma|B|74|613263637473
1l0n|Justin Devenny|gb-nir|FKHG|72|636873716566
57ss|Borna Sosa|hr|CH|72|685375737066
5z6j|Zavier Gozo|us|IGKF|71|886559744865
5nqb|Jesurun Rak-Sakyi|gh|IK|70|816864732451
5v4g|Romain Esse|gb-eng|IHKJ|70|766465754458
5v6l|David Ozoh|gb-eng|EF|70|655561686777
5oss|Matheus França|br|GJKF|69|776865733665
5t93|Joe Whitworth|gb-eng|A|66|656766656564
4d9s|Remi Matthews|gb-eng|A|63|646362636462
1rwf|Joél Drakes-Thomas|gb-eng|JGKH|62|725559643551
>x1c|Crystal Palace|wen
59ya|Pauline Peyraud-Magnin|fr|A|81|807782808083
5hwp|Bethany England|gb-eng|LGF|81|618372784272
5oon|Hayley Ladd|gb-wls|EF|79|535772707878
5b74|Ashleigh Weerden|sr|HJ|76|807268803464
5ooe|Molly Bartrip|gb-eng|B|76|655668677870
59z3|Allyson Swaby|jm|B|75|624255667673
5lzu|Justine Vanhaevermaet|be|FE|74|436972697280
5onm|Shannon O'Brien|gb-eng|LG|73|707060775275
5pll|Teyah Goldie|gb-eng|B|72|544862637560
5uxy|Hayley Nolan|ie|B|71|616065687271
5v0m|Sierra Enge|us|FE|71|485366686671
5wel|Shae Yáñez|us|A|71|717269707168
1jw0|Molly-Mae Sharpe|gb-eng|LI|69|716959683455
1lt9|My Cato|se|FE|69|566665695755
5oob|Josie Green|gb-wls|DBE|69|705766666764
1k03|Annabel Blanchard|gb-eng|GF|66|626464675142
5uxu|Abbie Larkin|ie|HJ|66|695660654950
5yfr|Jamie-Lee Napier|gb-sct|C|65|686768676153
1jni|Aimee Everett|gb-eng|B|62|685459646359
>x1d|Bologna|it
507o|Riccardo Orsolini|it|IK|82|808278835469
572y|Artem Dovbyk|ua|L|79|807967753379
42j8|Łukasz Skorupski|pl|A|78|787468797878
56y0|Lewis Ferguson|gb-sct|EF|77|687974777376
512n|Jens Odgaard|dk|GF|76|707872745074
55w3|Juan Miranda|es|CH|76|786274717270
5pms|Jonathan Rowe|gb-eng|HIJK|76|837369784860
5rbz|Nicolò Cambiaghi|it|HJ|76|737472794360
4jw4|Federico Bernardeschi|it|IK|75|697478795465
58ha|Nikola Moro|hr|EF|75|607375747271
5abk|Emil Holm|se|DI|75|826267687177
5bme|Torbjørn Heggem|no|B|75|694861667482
5bnl|Roberto Piccoli|it|L|75|797556673578
5kf8|Martin Vitík|cz|B|75|703957627575
4yvw|Jesper Karlsson|se|JH|74|727470784059
550a|Nicolò Casale|it|B|74|695366667473
5eho|Tommaso Pobega|it|EF|74|707669767474
1lq5|Mikel Amondarain|ar|FEIB|73|756670736874
5es8|Nadir Zortea|it|DI|73|756869716975
1kpq|Rahim Alhassane|ne|CH|71|864558636572
5s4x|Oussama El Azzouzi|ma|EF|70|626167726564
3nf4|Lorenzo De Silvestri|it|DI|69|486370657071
5z2c|Eivind Helland|no|B|68|694854576770
1mfx|Massimo Pessina|it|A|62|616165616162
>x1e|Sporting CP|pt
55x2|Pedro Gonçalves|pt|HGJ|82|728282836368
595y|Luis Javier Suárez|co|L|82|838269804278
5dyp|Rodrigo Zalazar|uy|GFK|82|828380826676
4ic1|Rui Silva|pt|A|81|827877848281
5gm9|Maximiliano Araújo|uy|HCJ|81|856976817175
5ifv|Gonçalo Inácio|pt|B|80|763771738181
5pbl|Geny Catamo|mz|IHKJ|79|927469826462
5ek0|Eduardo Quaresma|pt|BD|78|815468747875
5g6u|Zeno Debast|be|BEF|78|705676747877
5ejz|Daniel Bragança|pt|FGE|77|767176796663
5xbr|Altimira|es|EF|77|696571737677
5j33|Fotis Ioannidis|gr|L|76|777562773577
5pfx|Fresneda|es|DI|76|815161757272
4vua|Nuno Santos|pt|HCJ|75|737874756972
5h8y|Georgios Vagiannidis|gr|DI|75|815470757070
1i0n|Silas Andersen|dk|EF|74|665565667184
1kmb|Issa Doumbia|it|FE|73|736870736777
1jdx|Ibrahima Ba|sn|B|72|643045607078
1k4y|Luis Guilherme|br|HIGJ|72|766366763357
53ew|João Virgínia|pt|A|72|737466757370
1lzi|João Simões|pt|FEG|70|726069706169
5pfp|Nestory Irankunda|au|ILHK|70|927163734374
5yhf|Pedro Lima|br|FGE|69|645469705862
1ix4|Rafael Nel|pt|L|68|766753682470
1tud|Jesse Derry|gb-eng|HJ|68|766563712853
5t01|Diego Calai|br|A|68|686566706870
1rui|Salvador Blopa|pt|IKD|67|846359643970
1s04|Flávio Gonçalves|pt|GJFH|66|725763703944
1mqj|Eduardo Felicíssimo|pt|EFB|64|593754606663
>SEV||wes
5mik|Rosa Márquez|es|FEG|82|857579827375
4weu|Esther Sullastres|es|A|80|797977757981
5wsr|Laura Pérez|es|IGLK|79|827279785866
563i|Gemma Gili|es|FGLE|78|647273757178
5wn9|Andrea Álvarez|gt|LG|77|768068774174
5tx3|Eva Llamas|es|BEF|74|754066617477
5tzm|Fatoumata Kanteh Cham|gm|LKIG|74|787465753371
5u0k|Raquel Morcillo|es|CJHF|74|756573746966
5u16|Iris Arnaiz|es|EFB|74|686067657375
5u22|Clau Blanco|es|CDHI|72|776471736549
5wse|Alicia Redondo|es|EF|72|675666677266
5o7z|Jassina Blom|be|L|71|707062712564
5u2e|Sandra Castelló|es|FE|71|576466676774
5u0c|Esther Martín|es|CH|70|685671667072
5xuh|Alice Marques|pt|B|70|644357617359
5y6d|Isa Álvarez|es|B|70|425770557070
1kw2|Millaray Cortés|cl|GLFE|69|466572714363
1j67|Cheza|es|A|65|625762696271
5z8e|Alba López|es|DI|64|604556586352
>SEV||es
4jkm|Odysseas Vlachodimos|gr|A|79|787874807878
5439|Ruben Vargas|ch|JGKH|78|877273805667
5nu4|Carmona|es|DBC|77|856670717477
53oi|Chidera Ejuke|ng|JHIK|76|896869834062
5acb|Lucien Agoumé|fr|EFG|76|716271747479
5kr6|Juan Iglesias|es|DCIK|76|833962687372
5tor|Kike Salas|es|BCE|76|675162627677
57iy|Alfon|es|JHGL|75|767371773866
1hzj|Isaac Romero|es|LG|74|827268732675
4x75|Gabriel Suazo|cl|CHJ|74|745970717075
59wh|Adrià Pedrosa|es|CHJ|74|866169746672
5l8t|Giorgi Kochorashvili|ge|FEGB|74|717172756877
5mcd|Arouna Sangante|sn|BD|74|533460597477
5skd|Peque|es|GHLF|74|767271754151
1ogv|Oso|es|CHJ|73|786670716763
4l25|Fábio Cardoso|pt|B|73|553253647377
50vu|Marcão|br|B|73|543657657278
53qm|Guridi|es|FGLE|73|547071746861
5qrc|Andrés Castrín|es|B|73|653750577375
5iyl|Robbie Ure|gb-sct|L|71|756955683075
1rzs|Julio Díaz|es|CHJ|68|734161666359
5wlc|Manu Bueno|es|FGE|67|596267686257
1q96|Miguel Sierra|es|KJIH|65|716261663046
5yt6|Fran González|es|A|65|646361666465
1u10|Nico Guillén|es|FE|63|675664645759
5zo3|Rafa Romero|es|A|62|606062656060
>x1f|Strasbourg|wfr
5oey|Kristin Kögel|de|HJ|82|877977814670
5rik|Ana-Maria Crnogorčević|ch|KDI|78|787675797381
1jbf|Manon Wahl|fr|A|77|757472777578
5p5i|Léa Declercq|fr|EFB|77|717074767377
4vf9|Laëtitia Philippe|fr|A|76|797367777977
5wvk|Viktoria Pinther|at|LHGJ|75|707258733765
5p7o|Morgane Martins|pt|CHJ|74|704666677069
5wlh|Luisa Guttenberger|de|EFB|74|544862597668
1m66|Emmi Siren|fi|DF|73|732753607463
5ojg|Amber Barrett|ie|L|73|727358715466
1jbu|Laurine Hannequin|fr|IFLK|72|586870714660
5ojs|Grace Kazadi|fr|DBE|72|734764717069
5p81|Élise Bonet|fr|BDCE|71|703758657172
5t2v|Marion Haelewyn|fr|B|71|533955547275
5ucf|Manssita Traoré|fr|HICD|70|766461754860
5uxh|Bruna Lourenço|pt|B|70|623247586974
1jbr|Mégane Hoeltzel|fr|FE|69|455357686060
1l45|Natalia Wróbel|pl|FGE|69|676264695558
1s4k|Emilie Byrnak|dk|B|68|623753547066
1pdd|Célia Bensalem|fr|FE|62|624957654235
>x1f|Strasbourg|fr
5v84|Joaquín Panichelli|ar|L|79|698163732882
5wco|Guéla Doué|ci|DBE|78|725271727678
4xgg|Ben Chilwell|gb-eng|CH|77|686077747669
5ide|Ismaël Doukouré|fr|BEF|77|624263667777
5jg5|Filip Jörgensen|dk|A|77|777672787777
5ttw|Martial Godo|ci|HJ|76|856668813758
5i4u|Sebastian Nanasi|se|GHFJ|75|676573793263
5zti|Samir El Mourabet|ma|FE|75|596567747165
5lvz|Andrew Omobamidele|ie|B|74|682752587575
5uo4|Mateo Del Blanco|ar|CH|74|856467716880
5x95|Lucas Høgsberg|dk|B|74|663161647572
1i0x|Gessime Yassine|ma|IHKJ|73|656370814046
1nwk|Karim Coulibaly|de|B|73|653755587571
59gl|*Giovanni Reyna|us|GIFK|73|627172773866
5lrr|Soumaïla Coulibaly|fr|B|72|833654646977
5tnt|Pape Demba Diop|sn|FE|72|766269717168
5y61|Samuel Amo-Ameyaw|gb-eng|IGKF|72|776069763046
1i10|Mathis Amougou|fr|FE|71|675769736867
5irw|Sékou Mara|fr|L|71|766853702667
5rri|Maxi Oyedele|pl|FE|71|675967736865
1j5h|Diogo Sousa|pt|EF|70|585665686861
1kie|Jeyland Mitchell|cr|BD|70|783341466972
5rkb|Abakar Sylla|ci|B|70|653056686971
1l6e|Fábio Baldé|pt|JKHI|68|885961693264
1i08|Miloš Luković|rs|L|67|706649652574
1nzx|Genesis Antwi|se|DCIH|67|813856646365
5yip|Omari Kellyman|gb-eng|GILK|67|716564684465
1jca|Benjamin Brantlind|se|HFJG|66|546064724948
1knq|Pape Diong|sn|EF|65|574259586172
5ylc|Miłosz Piekutowski|pl|A|65|676462656765
1tzu|Yaya Diémé|sn|ILK|64|656161673349
1wj8|Jacobo Ortega|es|L|64|696252583964
1tt7|Idrissa Sabaly|fr|EF|62|624156546068
1sh9|Tyrese Noubissie|fr|FE|61|654757674856
1t04|Jean-Baptiste Bosey|fr|L|60|795547712043
>OM||wfr
5p51|Maëlle Garbino|fr|IGHK|82|877978835366
5og8|Mathilde Bourdieu|fr|L|81|838269793676
5p75|Louise Fleury|fr|HC|79|867374776066
5p67|Sonia Ouchene|fr|FGHJ|78|836876796271
1jw6|Maureen Cosson|fr|BEF|77|413860627977
5p82|Emily Burns|ca|A|76|747269797477
1jwa|Nelly Rodrigues|pt|BDI|74|694760647671
4vfj|Claire Lavogez|fr|GLFE|74|746974725179
5st7|Salomé Elisor|fr|EFB|74|716772756876
59zj|Jody Brown|jm|HJ|73|797664725562
5uv6|Carina Baltrip-Reyes|pa|DC|73|716171717167
5p48|Amandine Béché|fr|DIK|71|795867716659
5raa|Marie-Morgane Sieber|fr|A|71|706870747071
1oo4|Jenny Perret|fr|FEG|70|546264704960
5wi0|Naomie Bamenga|fr|FEG|68|496871725449
1uzu|Beatriz Fonseca|pt|KI|66|716062674246
1n4c|Sintia Cabezas|co|CIH|65|674055666469
5usv|Maudeline Moryl|ht|EF|65|654858676556
1sbb|Mary Álvarez|co|B|60|552544576064
1sep|Jagoda Cyraniak|pl|C|60|562750565963
1onw|Violette Gobert|fr|B|58|552842465755
>OM||fr
4kuo|*Pierre-Emile Højbjerg|dk|EF|80|497175747682
55rl|Amine Gouiri|dz|LG|80|778277814571
58ul|Nayef Aguerd|ma|B|80|755066658181
57df|Leonardo Balerdi|ar|B|79|744665698079
5eam|Quinten Timber|nl|FEG|79|767775797483
5tew|Igor Paixão|br|HJ|79|877875803270
56c8|Timothy Weah|us|ID|78|877572776867
4ils|Émerson Palmieri|it|CH|77|716375767471
4bfz|Geoffrey Kondogbia|cf|EBF|76|586670707780
55kr|Angel Gomes|gb-eng|GEF|75|717074787260
5a1l|Himad Abdelli|dz|GFE|75|597276775971
5o0h|Bamo Meïté|ci|B|75|613351587675
5qw3|CJ Egan-Riley|gb-eng|B|75|803261667479
4jew|Neal Maupay|fr|L|74|707468744270
4z35|Amine Harit|ma|HFJE|74|756471795957
54uf|Jeffrey de Lange|nl|A|74|737274737374
57i9|Derek Cornelius|ca|B|74|664555597184
4s6f|Ulisses Garcia|ch|CH|73|774964707066
5i1p|Faris Pemi Moumbagna|cm|L|71|837157652868
1oig|Tochukwu Nnadi|ng|EF|70|695266616971
1jkk|Keyliane Abdallah|fr|ILK|66|776058672752
1rc3|Tadjidine Mmadi|fr|HGJ|64|715058664052
1tt6|Nouhoum Kamissoko|ml|EF|64|574059576258
5ykv|Jelle Van Neck|be|A|63|666055666657
59pa|Théo Vermot|fr|A|60|625761646256
>BRE||en
5wsb|Igor Thiago|br|L|82|748367754485
5jjd|Mamadou Sangaré|ml|FE|81|806776817872
5yel|Michael Kayode|it|DI|81|814972767880
4x97|Mathias Jensen|dk|FEG|80|637282787072
55w1|Caoimhín Kelleher|ie|A|80|807779828080
56ck|Mikkel Damsgaard|dk|GFH|80|667382816665
5bqc|Nathan Collins|ie|B|79|543158648081
5lby|*Kevin Schade|de|HLJ|79|927571783073
5owg|Dango Ouattara|bf|IHLK|79|857473805466
51gf|Vitaly Janelt|de|EF|78|537074737676
572t|Sepp van den Berg|nl|B|78|723864677976
5ssw|Yehor Yarmoliuk|ua|EF|78|666575767473
4t1e|Kristoffer Ajer|no|BDC|77|675665687679
57yu|Keane Lewis-Potter|gb-eng|CHIJ|77|777074787264
47zm|Callum Wilson|gb-eng|L|76|657866754262
4t7y|Rico Henry|jm|CH|76|804566757462
580l|Jaidon Anthony|gb-eng|HIJK|76|787270763967
5471|Ethan Pinnock|jm|B|75|523655597769
5bzc|Aaron Hickey|gb-sct|DCIH|75|695670747464
5i39|Fábio Carvalho|pt|GFE|74|746970774641
5nfc|Antoni Milambo|nl|FG|73|706870756259
4yl1|Josh Dasilva|gb-eng|FE|71|647172746461
5nt1|Hákon Valdimarsson|is|A|69|686670706868
5z8t|Jayden Meghoma|gb-eng|CHJ|68|754463716260
1lon|Gustavo Nunes|br|HIJK|67|816161693148
1pny|Jannik Schuster|at|B|67|594051506868
1m7w|Kaye Furo|be|L|65|676554622967
5qo4|Kim Ji Soo|kr|B|65|522947466571
1im5|Benjamin Fredrick|ng|BD|63|703249586267
52lz|Ellery Balcombe|gb-eng|A|63|646261646460
>x1g|Stade Rennais FC|fr
1ibz|Estéban Lepaul|fr|L|81|768361783971
4e37|Brice Samba|fr|A|81|788181837880
4h3n|Adrien Thomasson|fr|FE|81|577482807175
4sqq|Valentin Rongier|fr|EF|80|606675787478
5g2x|Charlie Cresswell|gb-eng|B|78|563152597977
522t|Sebastian Szymański|pl|FGIE|77|777479766166
57zj|Mahdi Camara|fr|FEG|77|746773777678
5jzr|Mousa Al Tamari|jo|HIJK|77|897168815670
5lv4|Quentin Merlin|fr|CH|77|745975767266
4joq|Przemysław Frankowski|pl|DI|76|877074756971
4mww|Seko Fofana|ci|FE|76|687673757179
4ybi|Ludovic Blas|fr|IGKF|76|707776795863
5dys|Lilian Brassier|fr|B|76|673763697676
5eu8|Anthony Rouault|fr|B|76|583061617774
5fb5|Issa Soumaré|sn|HLJ|75|836868753762
57ff|Bryan Reynolds|us|DIK|74|694767726975
5j16|Alidu Seidu|gh|BDI|74|624361707568
1ive|Djaoui Cissé|fr|FE|73|626969756868
1kh4|Abdelhamid Aït Boudlal|ma|B|73|733455587374
52hy|Arnaud Nordin|fr|IHKJ|73|767070743862
5tao|Eliezer Mayenda|es|LIK|72|817163703367
4w4f|Nicolas Lemaître|fr|A|70|716967707169
5zph|Mahamadou Nagida|cm|CDHI|70|774659726656
1phm|Gonçalo Oliveira|pt|B|65|593750586470
5xkj|Ayanda Sishuba|be|GJF|63|685958713238
>M05||de
1kdy|Kaishū Sano|jp|EF|81|815968818376
4tul|*Nadiem Amiri|de|FG|80|688083826173
4sl3|Stefan Posch|at|BDI|77|705568677974
4t17|*Robin Zentner|de|A|77|807259828072
52l8|Anthony Caci|fr|DIK|77|715672727475
5icz|Paul Nebel|de|GF|77|757472814960
4r1j|Lee Jae Sung|kr|FGE|76|657173786666
5i9a|Eric Martel|de|EBF|76|585164707682
4c71|Danny da Costa|de|BDI|75|785664687578
4jqs|Dominik Kohr|de|BEF|75|726360697481
4mvn|*Philipp Mwene|at|CHID|75|755569756969
4zy8|Phillip Tietz|de|L|75|527657683483
5jmj|Benedict Hollerbach|de|LG|75|837666792876
4soe|Sheraldo Becker|sr|LJKH|74|887269763571
491s|Stefan Bell|de|B|73|423852487671
4ch1|Alexander Schwolow|de|A|73|737270737373
4mse|Silvan Widmer|ch|DCI|73|756269717272
4wbq|Andreas Hanche-Olsen|no|B|73|703855637378
59ro|Silas|cd|LKI|73|786860784970
55p9|Lennard Maloney|us|EBFG|72|614456607484
1qtv|Kacper Potulski|pl|B|71|682947537174
53p0|Marco Richter|de|IGFK|71|687070724862
58cs|Hong Hyun Seok|kr|GFE|71|707071746558
5gsc|Ransford-Yeboah Königsdörffer|gh|LKI|71|876864734266
5hmn|William Bøving|dk|LGHF|71|776966753263
5pal|Sota Kawasaki|jp|FDEI|71|706265756163
5x6j|Fabio Gruber|pe|B|70|623653547071
1skv|Otto Ruoppi|fi|GKFI|66|755364704158
1v0m|Alynho Haidara|ci|L|62|676247612367
1x00|Rael Nakuzola|de|C|60|644150565866
5nlt|Maximilian Kinzig|de|A|59|585857605859
>M05||wde
1uhz|Vital Kats|il|JGLH|74|817466733558
5tr2|Chiara Bouziane|de|KJI|74|767270754366
1uhs|Nadine Anstatt|de|L|73|717361714463
5tqj|Paula Flach|de|CH|73|705269677268
1uhn|Akari Kurishima|jp|EF|72|665765677160
1v3a|Sabina Jackson|ch|BEF|72|634855607469
5ofp|Saskia Matheis|de|FEGB|72|476467736772
5u38|Kara Bathmann|de|D|72|696467657172
1uhb|Mamiko Matsumoto|jp|A|71|717071747173
1uhf|Anna Donner|de|B|71|624554567365
5olo|Marina Georgieva|at|B|71|504458617079
1uhq|Yurina Imai|jp|FE|70|686167696557
1uhw|Johanna Berg|de|L|70|686756682963
1v34|Rio Takizawa|jp|FG|70|696068755355
1uhk|Suguri Hashitani|jp|B|69|694650567162
1uht|Maja Pageler|de|FE|69|656368696262
1v35|Ivana Slipčević|hr|GF|69|736368705362
1uhr|Emma Junold|de|FE|68|696167686452
5okw|Gentiana Fetaj|xk|FG|68|726467696258
1v36|Lara Martin|de|FG|67|666767656459
1uhg|Marie Voth|de|D|66|693657606550
1v33|Nicola Hauk|de|B|66|644551556864
1v39|Leonie Stöhr|de|DIK|65|736062616158
1uhd|Marisa Schön|de|A|64|646366666463
1v37|Laura Pawlowski|de|A|62|616164646162
1w11|Christine Kilian|de|EF|59|634856565858
1vg0|Mattson Strickler|ca|L|56|825643542550
>x1h|PSV|nl
3w0i|*Ivan Perišić|hr|JKHI|81|748081796877
56cl|Mauro Júnior|br|CEDH|81|836676827660
51fx|Jerdy Schouten|nl|BEF|80|575974788174
5eak|Sergiño Dest|us|DCIH|79|876075837275
51u7|Guus Til|nl|GLFE|78|797774746576
563n|Lutsharel Geertruida|nl|BDEI|78|706270757877
5duf|Ricardo Pepi|us|L|78|718061734673
4fb7|Alassane Pléa|fr|LGJH|77|737880793869
4gxq|*Filip Kostić|rs|CH|77|807180767170
5562|Dennis Man|ro|KI|77|887471784572
57gk|Matěj Kovář|cz|A|77|767678777677
5glh|Sven Mijnans|nl|GFE|77|527177776573
5ycx|Kodai Sano|jp|FE|77|676275817068
5z0l|Yarek|es|BC|77|705265687776
5pfh|Paul Wanner|at|GFKE|76|726674775766
5stl|Ryan Flamingo|nl|B|76|616366677578
4t0x|Nick Olij|nl|A|75|787460787873
5637|Armando Obispo|cw|B|74|654360667373
5s73|Esmir Bajraktarević|ba|KI|74|786669794461
5wnc|Ruben van Bommel|nl|JH|74|867065762568
5jnl|Couhaib Driouech|ma|JH|72|926561752663
5lc2|Kiliann Sildillia|fr|DBI|72|643061677373
5lpq|Adamo Nagalo|bf|B|69|702953616878
1qqw|Noah Fernandez|be|GCFE|67|715767715361
5y3d|Isaac Babadi|nl|GFJ|67|715360734359
1q00|Joël van den Berg|nl|FGE|65|676065676070
1vyt|Amir Bouhamdi|ma|JH|64|755559723343
1s6g|Fabian Merién|nl|B|63|763554606263
1lz7|Tijn Smolenaars|nl|A|62|626160626262
1vyx|Shuryjano Cornecion|cw|GFE|61|695661614459
>x1i|Celta Vigo|es
44mt|Iago Aspas|es|KLGI|81|728481833762
4sz7|Borja Iglesias|es|L|80|628371744077
44n2|Marcos Alonso|es|BC|79|547481748077
51qa|Aleix Febas|es|FE|79|746878827071
4qdx|Carl Starfelt|se|B|78|733158697880
50mu|Ionuț Andrei Radu|ro|A|78|797775807976
5k0x|Ilaix Moriba|gn|FE|78|727173767679
4yp3|Javi Galán|es|CH|77|775775777472
1jvu|Javi Rueda|es|DIK|76|886471747067
4pqp|Matías Vecino|uy|FEG|76|537374767773
5f42|Carreira|es|DIHC|76|765873767166
5n3v|Williot Swedberg|se|JFGH|76|747175786162
5xjd|Álvaro Núñez|es|DIBF|76|755175747274
5zar|Javi Rodríguez|es|BD|76|735068717676
57zz|Altay Bayındır|tr|A|75|777270777775
5p3c|Ferran Jutglà|es|LKJG|75|757666772977
5pi3|Hugo Álvarez|es|HIJK|75|696873766259
5u85|Pablo Durán|es|LJGH|74|717565733667
5xr9|Miguel Román|es|FE|74|636275717065
4rqk|Iván Villar|es|A|72|707070737070
55ou|Carles Pérez|es|IHKJ|72|757269743761
5szw|Jones El-Abdellaoui|ma|KIHJ|72|866664723060
1jvt|Yoel Lago|es|B|71|612657587271
5yhd|Abdoulaye Faye|sn|B|71|763452647172
5y8h|Hugo González|es|IKHD|68|686766683654
>x1j|LAFC|us
4aeg|*Heung-min Son|kr|LJGH|81|818179804174
4ucf|Denis Bouanga|ga|JLHG|79|858171813879
3ll8|Hugo Lloris|fr|A|75|747569737476
4gy8|Mark Delgado|us|EF|74|675871706970
4qwg|Ryan Hollingshead|us|CDF|71|606667697081
55fj|Timothy Tillman|us|FGJH|71|755968765670
55iv|Ryan Porteous|gb-sct|B|71|654263616980
5jyy|Armindo Sieb|de|LG|71|797056742766
4re3|Aaron Long|us|B|70|784054606878
4w69|Sergi Palencia|es|DICF|70|785661706472
5325|Eddie Segura|co|BDCF|70|593048587073
5u4d|David Martínez|ve|KIGL|70|806659752648
5hjs|Nkosi Tafari|us|B|69|703647566876
58so|Mathieu Choinière|ca|FHEJ|68|605967676259
5iki|Yevgen Cheberko|ua|B|67|723260656664
4jbs|Tyler Boyd|us|IHKJ|66|786659694864
532g|Jeremy Ebobisse|us|LG|66|716361663470
1ltn|Igor Jesus|br|FEB|65|744462696564
5dy0|Jacob Shaffelburg|ca|IHCK|65|906358635263
5hcs|Ryan Raposo|ca|IHCK|63|665861655550
5biw|Thomas Hasal|ca|A|60|605958606059
1occ|Kenny Nielsen|us|B|59|642541375962
1sb2|Cabral Carter|us|A|58|555956585557
1nsk|Jude Terry|us|EF|57|573949545552
>x1k|Boca Juniors|ar
4g27|Leandro Paredes|ar|FE|81|707084797481
4z78|Santiago Ascacíbar|ar|EFIK|77|817472757376
50iv|Sebastián Villa|co|LHJG|77|917874793472
4x45|Álvaro Montero|co|A|76|767472767675
55p3|Miguel Ángel Merentiel|uy|L|76|777561733776
5ig1|Lautaro Blanco|ar|CH|76|865474736977
5l2x|Exequiel Zeballos|ar|JKHI|76|856768803057
5pwc|Leandro Lozano|uy|DI|76|845870697280
5ufn|Lautaro Di Lollo|ar|B|76|793145487685
4b5z|Agustín Marchesín|ar|A|75|767473747675
5aci|Adam Bareiro|py|L|75|787562734182
4pfc|Rodrigo Battaglia|ar|EBF|74|586565687575
57h7|Carlos Palacios|cl|GHFJ|74|787272752766
5jne|Malcom Braida|ar|HC|74|796869757176
5lgp|Ayrton Costa|ar|B|74|734666657476
1jk6|Milton Delgado|ar|FE|73|755664746872
4pzb|Enner Valencia|ec|LJH|73|807366724875
4pmp|Nicolás Figal|ar|B|72|694461667177
56fb|Tomás Belmonte|ar|FE|72|686567716987
5avc|Juan Barinaga|ar|DI|72|754968666973
5emm|Alan Velasco|ar|HIGJ|72|766869755262
5kgd|Kevin Zenón|ar|HFJE|72|766474736165
4q0c|Ángel Romero|py|KJLI|71|717068734771
5lih|Milton Giménez|ar|L|71|647351642879
5w5f|Marco Pellegrino|ar|B|71|653952567272
1sho|Tomás Aranda|ar|HGJ|70|765969735364
5810|Williams Alarcón|cl|FEG|70|676469706674
5r9n|Leandro Brey|ar|A|70|676661716772
1ijl|Mauricio Benítez|ar|FEB|69|536565686469
3ts6|Javier García|ar|A|68|696570676968
1shp|Leonel Flores|ar|LKI|66|726557682161
1kur|Dylan Gorosito|ar|D|65|753147666047
1n9x|Camilo Rey Domenech|ar|EF|65|653960646463
1shn|Gonzalo Gelini|ar|KI|65|726358683452
>x1l|Rayo Vallecano|es
4n0f|Álvaro García|es|JHLG|81|887778795145
57xj|De Frutos|es|KLIG|81|828176814772
4zea|Isi|es|GILF|80|807780824065
5bhh|Andrei Rațiu|ro|DIK|80|946774817471
48qk|Florian Lejeune|fr|B|79|536572667981
4vaq|Augusto Batalla|ar|A|79|787881817877
57xi|Óscar Valentín|es|EF|77|645368687676
5dka|Pathé Ciss|sn|EFB|77|635764657683
4rli|Unai López|es|FE|76|677277777070
52df|Luiz Felipe|it|B|75|692961677573
52h8|Pedro Díaz|es|FEG|75|657575746973
59de|Marash Kumbulla|al|B|75|543555587774
4d31|Iván Balliu|al|DCIH|74|755268737069
524h|Dani Cárdenas|es|A|74|727271747273
5957|Giorgi Tsitaishvili|ge|HCJ|74|856368773650
5bz9|Sergio Camello|es|LG|74|767468753862
5te5|Fran Pérez|es|KJIH|74|787169744256
5xnj|Alemão|br|L|74|727463712984
4ia3|Raúl De Tomás|es|L|72|667471713970
5e98|Randy Nteka|ao|LGF|70|707065675484
1kkk|Jozhua Vertrouwd|nl|BCH|68|744560636772
59j4|Miguel Morro|es|A|65|646662686461
1l8i|Pelayo Fernández|es|B|64|434456506471
5u92|Diego Méndez|es|EF|64|615053606560
5lnf|Etienne Eto'o|cm|LG|63|696358622459
1pbm|Samu Becerra|es|FGIE|61|675461645454
1liv|De las Sías|es|BD|59|524543485864
>x1m|Leeds United|en
4qau|Harry Wilson|gb-wls|KIG|81|768281824659
51w7|Ethan Ampadu|gb-wls|EF|80|685575737879
5ig7|Anton Stach|de|FE|80|677281767879
4qw7|Dominic Calvert-Lewin|gb-eng|L|79|737765733983
5mzb|James Trafford|gb-eng|A|79|797778807978
4qwj|*Nico Elvedi|ch|B|78|703962647978
52qe|Gabriel Gudmundsson|se|CH|78|876473777275
4wwi|Joe Rodon|gb-wls|B|77|764058597779
574y|Noah Okafor|ch|JLHG|77|887670783268
58ge|Jaka Bijol|si|B|77|635964627881
4xj8|Lukas Nmecha|de|L|76|777666734074
4xzi|Lucas Perri|br|A|76|767770777675
4yo2|James Justin|gb-eng|DCB|76|755370727372
52os|Ao Tanaka|jp|FE|76|677074777268
52zt|Sean Longstaff|gb-eng|FE|76|556977737267
57lq|Largie Ramazani|be|JHIK|76|917069794165
58q7|Jayden Bogle|gb-eng|DI|76|775670757172
5av5|Brenden Aaronson|us|KGIF|76|787174776062
4z3c|Daniel James|gb-wls|KI|75|897169765058
5bnk|Ilia Gruev|bg|EF|75|645774727269
5m6j|Tarik Muharemović|ba|B|75|572354617678
5jru|Wilfried Gnonto|it|JHKI|74|867266794667
5shq|Mateo Joseph|es|LIGK|72|827359704572
1l7l|Sam Chambers|gb-sct|GIF|62|675761644551
4csv|Alex Cairns|gb-eng|A|62|636161626362
1kll|Rhys Chadwick|gb-eng|FE|60|664858605862
1u4k|Jayden Lienou|gb-wls|CH|60|783748595654
1uag|Alfie Cresswell|gb-eng|FE|60|684960625562
1wdd|Callum Mills|gb-eng|GFHJ|60|705360634753
1wda|Rory Mahady|gb-sct|A|59|605859606058
>ASM||fr
4wwd|Denis Zakaria|ch|EFB|81|806774778085
5axz|*Folarin Balogun|us|L|80|848063782471
5waq|Lamine Camara|sn|FE|80|796982797172
43bx|Lukas Hradecky|fi|A|79|817764818179
4u4f|Alexandr Golovin|ru|GHFJ|78|727578825966
597f|Jordan Teze|nl|DIFK|78|765571737678
4c4f|Eric Dier|gb-eng|B|77|466266627780
4uk5|*Thilo Kehrer|de|B|77|694465657977
4uv7|Takumi Minamino|jp|HGJL|77|757375814064
54p0|Philipp Köhn|ch|A|77|777969787775
5f7w|Ansu Fati|es|HGJL|77|817573803053
5nj9|Vanderson|br|DIFK|77|786274777271
58z7|Mohammed Salisu|gh|B|76|573650557780
5o12|Matthis Abline|fr|LJKH|76|867667813365
5sde|Mika Biereth|dk|L|76|757663713176
5uhd|Christian Mawissa|fr|BC|75|793157647574
1n48|Mathys Detourbet|fr|HJ|73|766669792040
5ztg|Mamadou Coulibaly|fr|FE|73|706369746670
5lsr|Nazinho|pt|CH|72|753361686765
5yk1|Sadibou Sané|sn|B|70|653950507173
1ip9|Stanis Idumbo|be|HJ|68|786161702756
5w7f|Edan Diop|fr|HJ|68|696367724144
5vim|Paris Brunner|de|LH|66|656754682759
5tm5|Yann Lienard|fr|A|65|656160666563
1r0f|Pape Cabral|fr|EF|63|615359606162
1maq|Samuel Nibombé|be|EBF|62|623652546272
1s0y|Ilane Touré|fr|DBI|62|704354625863
1ml0|Jules Stawiecki|fr|A|60|605856626058
>x1n|Seattle Reign|wus
56qw|Sofia Huerta|us|DBCI|81|846875777781
5q69|Jess Fishlock|gb-wls|GF|81|737779827355
52lc|Lynn Biyendolo|us|LG|80|927875785375
5q68|Claudia Dickey|us|A|80|777875817783
1mwc|Maddie Dahlien|us|HJ|78|676776766472
5p4t|Nérilia Mondésir|ht|GLF|78|877572814063
5q89|Cassie Miller|us|A|75|777075777776
5q90|Mia Fishel|us|L|75|737667742367
1kwr|Jordyn Bugg|us|B|74|624655667561
5q7f|Brittany Ratcliffe|us|FIEK|74|727171735751
1j5z|Sam Meza|us|FE|73|656870746265
5q6h|Phoebe McClernon|us|B|73|384058637666
1j96|Emeri Adames|us|IGKF|71|686770695463
5q8t|Angharad James-Turner|gb-wls|FE|71|516373697068
1i3i|Madison Curry|us|CDHI|69|726164686768
1jaq|Maddie Mercado|us|LIGK|69|686767705665
5qf8|Ryanne Brown|us|DF|68|574864656953
1kws|Ainsley McCammon|us|EF|67|595962676369
1mwd|Emily Mason|us|B|67|473255606762
1o69|Sally Menti|us|FGE|65|706266664454
5v0s|Shae Holmes|us|CBE|65|493754596863
1sd2|Evan O'Steen|us|A|63|636456636360
>x1o|Boston Legacy FC|wus
583j|Casey Murphy|us|A|81|837777818385
5qj0|Aïssata Traoré|ml|LG|81|857871794279
522i|Nichelle Prince|ca|ILKG|80|837376804069
5qje|Amanda Gutierres|br|L|79|737862743777
1mw6|Lilly Reale|us|C|78|715873757676
5rq0|Deja Davis|us|B|77|464955637882
5q8e|Ella Stevens|us|LHGJ|76|777268794366
5q8d|Bianca St-Georges|ca|BDI|74|696474757279
5urh|Jorelyn Carabalí|co|B|74|633865617572
5viz|Barbara Olivieri|ve|IKHJ|73|696271734456
5xcv|Laís Araújo|br|BEC|73|623863667368
5zta|Annie Karich|us|EBF|73|685965687171
1mt4|Sarah Schupansky|us|FG|72|686573735565
5q6c|Laurel Ivory|us|A|71|687170726872
5ua2|Nicki Hernández|mx|C|71|705661666976
5xm3|Aleigh Gambone|us|JH|71|666772736153
1ocw|Emerson Elgin|us|BD|68|714460576871
1idw|Hannah Stambaugh|jp|A|67|666662676667
1q7h|Laurel Ansbrow|us|B|67|582644426572
1s2e|Samantha Smith|us|HC|67|696062661856
5ue1|Alba Caño|es|FE|67|526462676258
5xa9|Amanda Allen|ca|L|67|736656684358
1s1v|!Kaká|br|B|66|522243496472
5us7|Josefine Hasbo|dk|FHEC|65|715558655464
1rtz|Fauzia Najjemba|ug|LI|62|685749651962
5w1i|Chloe Ricketts|us|FLE|61|575561644248
>x1p|AFC Bournemouth|en
5lmb|Alex Scott|gb-eng|FEG|81|687180827673
5i4h|Adrien Truffert|fr|CH|80|835773757673
5yfp|Eli Junior Kroupi|fr|LG|80|838371814865
1sfa|Rayan|br|IK|79|857874803574
4zs7|*Tyler Adams|us|EF|79|776073767975
52t4|Justin Kluivert|nl|GHJ|79|867877814260
538l|Marcus Tavernier|gb-eng|HIGJ|79|807877796067
5a91|Bafodé Diakité|fr|B|79|694666708078
5i04|Evanilson|br|L|79|757869773775
5s1m|Đorđe Petrović|rs|A|79|807873818077
4l18|Ryan Christie|gb-sct|EF|78|667176777374
4t2e|Lewis Cook|gb-eng|EDF|78|686376777570
5bqk|James Hill|gb-eng|BD|78|714062677875
5gxj|*Amine Adli|ma|HLJG|77|787572814669
5see|António Silva|pt|B|77|773764697780
4pwk|David Brooks|gb-wls|IK|76|707177784957
5nu6|Juanlu Sánchez|es|DIK|76|806873757173
5u7x|Álvaro Rodríguez|uy|LG|75|827264763877
5b3y|Julián Araujo|mx|DI|74|833564707172
1ipj|Alex Tóth|hu|FE|73|676874727063
43ad|Adam Smith|gb-eng|DI|73|565972707368
1qqv|Veljko Milosavljević|rs|B|72|533955557176
3ovf|Fraser Forster|gb-eng|A|71|706967717071
5pvj|Ben Gannon-Doak|gb-sct|IK|71|886667752852
558c|Max Aarons|gb-eng|DI|70|764264716570
5mc3|Daniel Jebbison|ca|L|68|856551623076
5s6c|Julio Soler|ar|CH|68|734760676758
57jc|Will Dennis|gb-eng|A|66|676563676766
1mu6|Remy Rees-Dottin|gb-eng|L|60|696146613051
5tos|Matai Akinmboni|us|B|57|542537435861
>x1q|Deportivo La Coruña|wes
5m1k|Inês Pereira|pt|A|81|807979818077
1jq5|Millene Cabral|br|LG|79|787972783272
5wn7|Esperanza Pizarro|uy|FLJG|78|748178786569
5tw4|Andrea Tarazona|es|A|77|777475817778
5uri|Daniela Caracas|co|DI|77|784267687471
5txl|Lucía Pardo|es|LG|75|837572773864
5ohp|Merle Barth|de|B|73|554565627371
5ynn|Olaya Rodríguez|es|FGJE|73|756673735563
1k9a|Eva Alonso|es|B|71|606063667170
1js0|Paula Monteagudo|es|CHJ|70|693664556570
1jo6|Eva Dios|es|FE|69|585365666160
1mah|Sofía Domínguez|ar|ID|69|725066675864
1js2|Floriangel Apóstol|ve|KI|68|746365682757
1s4e|Adriana Ranera|es|B|66|624048536961
1rev|Ainoa Gómez|es|GHF|64|575860664252
1k6m|Paula Novo|es|ID|63|624561605563
5zfz|Marisa|es|LJHG|62|556451652744
1kcn|Elena Vázquez|es|B|61|463954495973
1m68|Lucía Rivas|es|GJF|61|655255613763
1k2h|Carmen Carballada|es|FE|60|355561585252
>x1q|Deportivo La Coruña|es
41hz|*Pierre-Emerick Aubameyang|ga|L|79|828171783663
4q97|Angeliño|es|CH|78|707079807465
5jfm|Leo Román|es|A|77|787473787875
5o30|Yeremay|es|HLGJ|77|867473802255
5kz3|Mario Soriano|es|GFLE|75|817272775472
52hv|Álvaro Ferllo|es|A|74|737169747374
5xsd|Luismi Cruz|es|KGJI|74|886271774860
54q3|Loureiro|es|BDE|73|725157697379
5h7g|Giacomo Quagliata|it|CHJ|73|815366696672
5lal|Villares|es|FE|73|746670707179
5quq|Lucas Noubi|be|BDE|73|742655657179
5rqk|Alti|es|DIK|73|766671736868
5yj7|Mella|es|IDHK|73|926764742556
5ykw|Lorenzo Amatucci|it|FE|73|725572747472
48sn|Ximo Navarro|es|DB|72|735863697177
5e4v|Riki|es|FE|72|686670725963
5mgu|Zakaria Eddahchouri|nl|L|72|657266674373
5yi9|Dani Barcia|es|B|71|585151627073
1jqu|Jonathan Asp-Jensen|dk|JGFH|69|706469695459
1rek|Bil Nsongo|cm|L|69|716856682976
4d79|José Ángel|es|EF|69|556064646477
4jxh|Germán Parreño|es|A|68|666964676668
5pdb|Arnau Comas|es|B|68|643557546873
5kq8|Charlie Patiño|gb-eng|FEG|67|634867676467
1myh|Bright Ede|pl|B|66|753749506571
1i1l|Teun Gijselhart|nl|FE|64|705960665156
1p4m|Jairo Noriega|es|GF|64|685863655459
1l1c|Kevin Sánchez|es|LI|63|656552632353
1run|Noé Carrillo|es|FGHJ|63|646062645564
5zyx|Eric Puerto|es|A|63|656260656558
1l1q|Rubén López|es|FCE|62|625164645854
1mdo|Samu Fernández|es|BD|61|602654536160
>x1r|Birmingham City|wen
5mxw|Millie Turner|gb-eng|B|81|525063658477
5obr|Marie Levasseur|ca|D|76|776465727380
5on5|Veatriki Sarri|gr|HJ|74|777072726766
5p5w|Jade Rastocle|fr|BD|73|573958637568
5qu5|Océane Hurtré|fr|HJC|73|756972766769
5r5n|Lisa Fjeldstad Naalsund|no|EF|73|505967726969
5xl8|Chancelle Effa Effa|fr|L|73|827057723264
1ugi|Lucy Thomas|gb-eng|A|72|737467707366
1vwk|Lily Crosthwaite|gb-eng|LK|72|727459714656
1vwf|Neve Herron|gb-eng|B|71|592648617563
1vwg|Wilma Leidhammar|se|GF|71|706863703860
5on3|Rebecca Holloway|gb-nir|CB|71|583962677249
5p7f|Batcheba Louis|ht|LIGK|71|817165724666
59u5|Lee Geum Min|kr|LG|70|776969704168
5b7c|Asato Miyagawa|jp|EF|70|664866647065
5oov|Sophie Baggaley|gb-eng|A|70|716776687167
1jto|Chelsea Cornet|gb-sct|FEI|68|636264705662
1vw7|Rebecca McKenna|gb-nir|D|68|643555596855
5vcv|Shannon Cooke|gb-eng|B|65|655251556569
5pni|Katie Startup|gb-eng|A|64|606367696065
5oqi|Simone Magill|gb-nir|L|63|626057663556
5oos|Martha Harris|gb-eng|DC|60|394562616154
>x1r|Birmingham City|en2
58v3|Carlos Vicente|es|IK|76|797274754064
4813|Marvin Ducksch|de|LG|73|557575733369
570y|Christoph Klarer|at|B|73|643751617477
5e6b|Luis Vázquez|ar|L|73|687361694379
4q8p|Demarai Gray|jm|HIJK|72|806965773858
4ra6|Patrick Roberts|gb-eng|IK|72|816566782843
4x82|Dael Fry|gb-eng|B|72|602956597273
529l|Phil Neumann|de|B|72|793561667279
5374|Paik Seung Ho|kr|EF|72|646770746675
56a3|Max Bird|gb-eng|FGE|72|676369706870
5a5o|Tomoki Iwata|jp|DEF|72|756467696977
5lmp|Kristoffer Lund|us|CH|72|855466686568
4vu4|Bright Osayi-Samuel|ng|DI|71|835863726575
57yd|Alex Cochrane|gb-eng|CH|71|724566686768
5nt7|Marc Leonard|gb-sct|EFG|71|716471696567
5qpi|Jhon Solís|co|EF|71|586264666877
49kj|Jack Robinson|gb-eng|B|70|484161617073
59xr|Ethan Laird|gb-eng|DCIH|70|855462696472
5avt|Lee Buchanan|gb-eng|CB|70|734159666761
5gx2|Jay Stansfield|gb-eng|LGHJ|70|787161693069
5izv|Kanya Fujimoto|jp|GFE|70|776569725445
5v4l|James Beadle|gb-eng|A|70|706968717070
5y95|August Priske|dk|L|70|766957654173
4a6c|Ryan Allsop|gb-eng|A|68|666772696666
4tjn|Scott Wright|gb-sct|IKHJ|68|895961712947
5nge|Taylor Gardner-Hickman|gb-eng|FEIG|68|726268686463
1im4|Brad Mayo|gb-eng|A|55|545355545453
>x1s|Whitecaps FC|us
42ak|Thomas Müller|de|GLIK|80|577982775565
4rml|Andrés Cubas|py|EF|75|694767717456
57uo|Brian White|us|L|75|777452684678
4h7b|Ryan Gauld|gb-sct|JLKH|74|736773785147
58s0|Yohei Takaoka|jp|A|73|727274727273
576s|Tristan Blackmon|us|B|72|864359677083
5fg0|Mathías Laborda|uy|BDIK|72|774759627173
58t2|Cheikh Sabaly|sn|LHIG|71|867166752752
5w8e|Edier Ocampo|co|DIK|70|845960726360
1nfv|Tate Johnson|us|CH|69|774058636565
55yi|Emmanuel Sabbi|us|KIJH|69|906359723859
5k9j|Kenji Cabrera|pe|GHFJ|69|696166705554
5heb|Ranko Veselinović|rs|B|68|522749486875
5k28|Ralph Priso|ca|EFB|68|654157616571
1m1s|Jeevan Badwal|ca|FIGK|66|645461655767
5lql|Oliver Larraz|us|EF|65|534356646262
4prw|Sam Adekugbe|ca|CHJ|64|815059695969
59pn|J.C. Ngando|cm|FE|64|745264715763
1nnl|Bruno Caicedo|ec|HJ|61|825253633556
5saz|Belal Halbouni|sy|B|60|553945465871
1sbl|Mihail Gherasimencov|md|C|59|622644545656
5jcf|Isaac Boehmer|ca|A|58|585656595858
1pnj|Rayan Elloumi|tn|L|57|595745582048
4x15|Adrían Zendejas|us|A|57|595755575956
1o5s|Liam MacKenzie|ca|GF|54|624951553951
1pni|Nikola Djordjevic|us|D|53|612934425254
>LIL||fr
434i|Benjamin André|fr|EF|80|546473767983
5z79|Ayyoub Bouaddi|ma|EF|80|755674797576
54ly|Berke Özer|tr|A|79|797472827979
4yhi|Romain Perraud|fr|CH|78|717578767272
5m88|Hákon Arnar Haraldsson|is|GHFJ|78|776775815770
5rxx|Alexsandro|br|B|78|624063587881
5x00|Matias Fernandez-Pardo|be|LHJ|78|917770824376
3tql|*Olivier Giroud|fr|L|77|477870724176
4kkw|Nabil Bentaleb|dz|EF|77|507277797173
5m7r|Nathan Ngoy|be|B|77|794963717778
1ko9|Hamza Igamane|ma|LG|76|797463783476
4zag|Gaëtan Perrin|fr|IHKJ|75|797175763763
5a8k|Osame Sahraoui|ma|HGJL|75|816368814553
5fcf|Félix Correia|pt|HIJK|75|846969764264
5srj|Tiago Santos|pt|DI|75|825671757062
1kln|Başar Önal|tr|HIJK|74|816868763069
56l9|Mohamed Bayo|gn|L|74|697559732668
5yn0|Ethan Mbappé|fr|IFKE|74|826770755555
4vrm|Calvin Verdonk|id|CBH|73|765869677074
5vrj|Ngal'ayel Mukau|cd|EFID|73|706166707075
539x|Arnaud Bodart|be|A|72|726970727272
5f6p|Tanguy Nianzou|fr|B|71|603755636974
5jvy|Tiago Morais|pt|JHKI|69|816762742556
5ynz|Noah Edjouma|fr|IGK|69|696562732952
1np0|Soriba Diaoune|fr|HGJ|67|785760693653
1n87|Isaac Cossier|fr|B|66|592850526770
1km9|Loun Srdanovic|ch|D|65|683649616351
>x1t|Pumas|mx
44y9|Keylor Navas|cr|A|80|807974818080
5lk6|Pedro Vite|ec|FEG|76|806173757367
4w1o|Álvaro Angulo|co|CH|74|924965696469
57x4|Adalberto Carrasquilla|pa|FEIG|74|746271765970
4qr1|Guillermo Martínez|mx|L|73|637755613577
4uvh|Rubén Duarte|es|CBE|73|623865667470
51m3|Juninho Vieira|br|LJH|73|887360692967
5kq3|Robert Morales|py|LJGH|72|717254692453
53n1|Uriel Antuna|mx|KJIH|71|936761733152
54wd|Alan Medina|mx|IK|71|766268705968
5oco|Nathan Silva|br|B|71|543643527273
1inp|Rodrigo López|mx|DEGI|70|685770686560
50iq|Cristian Calderón|mx|CJH|70|855665696470
56ti|Sebastián Córdova|mx|GJKF|70|696970725767
54vc|José Juan Macías|mx|L|69|606959672563
1u59|Ángel Azuaje|ve|B|68|663041496580
5o5s|Pablo Bennevendo|mx|DBI|68|723653646664
1i5y|Luciano Herrera|ar|HIGJ|67|606861662570
5qm6|Santiago Trigos|mx|EF|66|644360646860
1u5a|Pablo Monroy|mx|DC|63|653351536363
5guj|Jesús Rivas|mx|DI|63|663249576351
5mbm|Tony Leone|mx|B|63|532439396272
1u4j|Víctor Arteaga|mx|EF|62|574856566269
1u5b|Ángel Rico|mx|GF|62|615165634745
1ikf|Pablo Lara|mx|A|60|675468666754
>x1u|Fulham|en
4kuv|Alex Iwobi|ng|HEJF|80|687779826372
4wys|Antonee Robinson|us|CH|80|885774767676
44kz|*Bernd Leno|de|A|79|787975797880
4t0d|Joachim Andersen|dk|B|79|395771658083
4vzw|Sander Berge|no|EF|79|556475707584
4mve|Kenny Tete|nl|DI|78|734869737875
56ak|Calvin Bassey|ng|B|78|774463687785
520b|Ryan Sessegnon|gb-eng|CH|77|786874787364
55e9|Emile Smith Rowe|gb-eng|GHFJ|77|677376805360
1igb|Kevin|br|HJ|76|827070823358
539u|Jorge Cuenca|es|B|76|603760607773
5nyp|Rodrigo Muniz|br|L|76|677760734276
5xyn|Oscar Bobb|no|IHKJ|76|816673813543
4rol|Timothy Castagne|be|DI|75|665670727371
5ytb|Gonzalo|es|L|75|727664714673
1ima|Josh King|gb-eng|GFE|74|696673786152
46ma|Tom Cairney|gb-sct|FE|74|457176736662
4avq|Benjamin Lecomte|fr|A|73|717274747172
5xhz|Shea Charles|gb-nir|EF|73|646472716976
4exy|Harrison Reed|gb-eng|EF|72|516271687161
1s83|César Palacios|es|GFL|67|656464674556
5za8|Luc De Fougerolles|ca|B|66|633245526767
5yya|Jonah Kusi-Asare|se|L|62|635944602665
>BMG||de
4l74|*Tim Kleindienst|de|L|80|648062704486
51ca|Moritz Nicolas|de|A|79|848077798478
4qfg|*Franck Honorat|fr|ILKG|78|827577765463
4thl|Kevin Diks|id|BCDF|77|796770727778
54p3|Robin Hack|de|HLJG|77|777671803360
4zwg|Ko Itakura|jp|BEF|76|655662737675
4a63|Daniel Batz|de|A|75|767367787675
57ru|Philipp Sander|de|BEF|75|706773747772
5nuq|Jens Castrop|kr|HDFC|75|806671776671
4dsh|Kevin Stöger|at|GFHE|74|517279766461
57lp|Joe Scally|us|DBI|74|795460697377
5mod|Enzo Leopold|de|FE|74|686073766570
4wl7|Isac Lidberg|se|L|73|797158694081
51a7|Florian Neuhaus|de|FGE|73|596974726567
5njw|Yukhym Konoplia|ua|DIC|73|824771696671
59iu|Shuto Machino|jp|LGJF|72|767367724071
5t73|Lukas Ullrich|de|CH|72|685663727170
5ulf|Hugo Bolin|se|HIFJ|72|747165764658
1q2u|Wael Mohya|de|GL|71|726564783838
1uob|Zento Uno|jp|EF|71|653962707166
5aiv|Tomáš Čvančara|cz|LIK|71|796964683377
5vhp|David Herold|de|CH|71|693762686774
56qe|Daiki Hashioka|jp|DBIE|70|695965686576
5oaj|Fabio Chiarodia|it|B|70|653350587268
5iih|Jan Olschowsky|de|A|67|696868686966
3sxv|Tobias Sippel|de|A|64|606074626064
1rud|Fritz Fleck|de|KGI|63|675959683545
1mmy|Jan Leszczyński|pl|B|62|573850546266
1w8q|Danfa|gw|L|61|696351613354
1w8r|Mathieu Nguefack|de|EF|61|604658585963
>x1v|Belgrano|ar
4m3q|Lucas Zelarayán|am|GLF|80|777778824468
4tu1|Nicolás Fernández|ar|L|77|867667794076
4g33|Franco Vázquez|ar|GLEF|75|527676745877
4m3f|Emiliano Rigoni|ar|IHKJ|74|866971744761
4thy|Lucas Passerini|ar|L|74|407559662881
55og|Leonardo Morales|ar|BDE|74|653358627583
5ffb|Thiago Cardozo|uy|A|74|727370737274
4lxn|Lisandro López|ar|B|73|524450517472
50dw|Alexis Maldonado|ar|B|72|533146497279
5aeq|Francisco González Metilli|ar|FHGE|72|736973745473
5kdm|Adrián Sánchez|ar|EFI|72|665568656774
4sgd|Adrián Spörle|ar|CH|71|745363646872
5v8o|Santiago Longo|ar|FEG|71|545368707077
1j7e|Alcides Benítez|py|DI|70|904758746359
4zcl|Federico Ricca|uy|CBE|70|624960636971
1jum|Juan Martín Velázquez|ar|HC|66|756062652956
1lp0|Ramiro Hernandes|ar|GF|64|685660675050
1obd|Agustín Falcón|ar|D|64|602650586454
1rii|Lautaro Gutiérrez|ar|GF|63|625760624258
4j0e|Manuel Vicentini|ar|A|63|626463626262
1lpp|Gonzalo Zelarayán|ar|GLJF|60|665553633254
1sdh|Ramiro Tulián|ar|GF|60|685156624351
1o2r|Álvaro Ocampo|ar|B|57|623734385663
1jer|Matías Daniele|ar|A|54|615553526150
>x1w|Getafe CF|es
4ssw|David Soria|es|A|80|827974808279
4o5w|Dakonam Djené|tg|BDEF|77|644367687777
5kxg|Zaid Romero|ar|BC|77|743053627787
5nyd|Martín Satriano|uy|LJH|77|747666744579
4l56|Johan Mojica|co|CH|76|866574747072
4wez|Borja Mayoral|es|L|76|627770753964
1km6|Christantus Uche|ng|LGFE|75|677468726178
4s7x|Enes Ünal|tr|L|75|537868744068
50m6|Orel Mangala|be|EF|75|585770777172
42hw|Kiko Femenía|es|DIEK|74|675869697466
4ui5|Javi Muñoz|es|FGIK|74|666573737075
59j0|Abdelkabir Abqar|ma|B|74|533153597476
5k8x|Terrats|es|IFGK|74|646975756968
5vay|Sebastián Boselli|uy|BDE|74|745263667378
5vuj|Mario Martín|es|FEGL|74|666370737178
53cq|Yvan Neyou|cm|FE|73|626371767372
5wjw|Andrés García|es|DI|73|756469737164
5wya|Álex Sancris|es|IHKJ|73|786970692961
5yil|Saba Sazonov|ge|B|73|514058607368
5hsl|Francho Serrano|es|FIDG|72|875970726979
48oz|Juanmi|es|LHJ|71|707167733358
1km5|Jiří Letáček|cz|A|69|706865717069
1p9d|Davinchi|es|CH|69|764958676464
55uj|Berrocal|es|B|69|583850537074
1q98|Jean Ives Valou|ci|BC|66|623154576670
1km7|Ismael Bekhoucha|ma|D|64|764055635866
1jjd|Risco|es|GF|62|545762634244
1q8z|Joselu Pérez|es|L|60|666047573052
1rm0|Jorge Montes|es|CHJ|59|662951555755
5ydd|Jorge Benito|es|A|58|615859586155
>x1x|Al Ain FC|ae
4uo8|Kaku|py|GLFE|80|807481805466
5nz0|Soufiane Rahimi|ma|LJKH|78|877871793868
552a|Georgios Giakoumakis|gr|L|76|747555682979
59wb|Matías Palacios|ae|GFE|76|737177765162
4ix7|Valentino Lazaro|at|DCIH|75|676777767165
4q1o|Ramy Rabia|eg|B|73|635156577375
5ig4|Erik|ae|CH|73|845169736574
5an4|Khalid Eissa|ae|A|70|716759767167
5m5j|Adis Jašić|at|DIEK|70|795964676472
5zbp|Abdoul Karim Traore|ml|EGF|69|685863676170
1kiw|Rafa Rodrigues|pt|CHDJ|68|724763706363
1pd9|Marcel Ratnik|si|B|68|622547456973
1pdb|Yahya Benkhaleq|ma|B|68|634050576578
1pde|Houssine Rahimi|ma|LJ|68|746841622162
1v3o|Baba Ilou|cm|L|64|616650592162
5man|Mohammed Abbas|ae|GFIE|64|655162645554
1us8|Djordje Skoko|rs|B|62|523442416072
5o6v|Jonatas Santos|ae|IHLK|62|826053652659
1vgu|Marcos Maia|br|B|61|643843435872
5amz|Mohammed Busanda|ae|A|59|595953605956
1lva|Mohammed Abdul Hamid|ae|EF|58|653949535758
1qt6|Amadou Niang|ae|DB|57|612643485763
1j7i|Eisa Khalfan|ae|L|56|575839521956
5y6e|Hazim Mohammed|ae|IGK|56|674652593361
1qtb|Hassan Sani|ng|A|53|565752515649
1vjl|Ibrahima Ndiaye|sn|FIE|53|604153555551
1vjk|Abdullah Hamisi|tz|A|52|604750566045
1vjp|Ismaila Okpoti|gh|B|52|602526345459
1qtd|Joshua Udoh|ng|FE|51|583848524158
>x1y|River Plate|ar
4zix|Mauro Arambarri|uy|FE|80|687976788081
44fi|Nicolás Otamendi|ar|B|78|355765617984
4lw5|*Ángel Correa|ar|GJLH|78|817974815072
5933|Aníbal Moreno|ar|EF|78|816873767677
59bv|Thiago Almada|ar|GHIF|78|797578815358
4yi4|Gonzalo Montiel|ar|DI|77|787271747380
4qmd|Sebastián Driussi|ar|LG|76|827472784572
4t3i|Marcos Acuña|ar|CH|76|727177806985
4wh0|Lucas Martínez Quarta|ar|B|76|746770707583
5mcg|Tomás Galván|ar|GHFJ|76|856873776469
1k4p|Lautaro Rivero|ar|BC|75|745667677482
4qfn|Rafael Santos Borré|co|LG|75|747773764576
5a0i|Lucas Beltrán|ar|LGHJ|75|717670774675
52ft|Fabricio Bustos|ar|DIK|74|796571766775
56x5|Fausto Vera|ar|EFB|74|757271747276
595e|Giuliano Galoppo|ar|FG|74|787471756972
5vun|Kendry Páez|ec|GILF|74|796971784757
45dt|Germán Pezzella|ar|B|73|525255587474
5kgc|Juan Portillo|ar|BEF|73|786066727180
5zeo|Santiago Beltrán|ar|A|73|756766737573
56y7|Francisco Ortega|ar|C|72|845968726672
5b7e|Giovanni González|uy|DB|72|724361646873
1tw5|Lucas Silva|ar|EF|71|655667686866
59zw|Ezequiel Centurión|ar|A|71|756867727569
1rh4|Joaquín Freitas|ar|LGI|70|856762753762
1p5a|Tobías Andrada|ar|EIGF|69|665769716262
5yis|Matías Galarza|py|FHGJ|69|796963736678
1ijb|Tobías Ramírez|ar|B|68|823957616872
1tp7|Lautaro Pereyra|ar|GJF|68|695766664454
5zel|Agustín Ruberto|ar|L|68|706858673564
1pl9|Juan Cruz Meza|ar|FIG|67|665865686268
1qz7|Facundo González|ar|BC|62|563452536461
1vyq|Valentín Lucero|ar|CH|59|664140585651
>x1z|Torino|it
5613|Nikola Vlašić|hr|GF|80|717878825771
4m5h|Duván Zapata|co|L|79|707963763579
4nao|Giovanni Simeone|ar|L|77|678063744172
4ugd|Ché Adams|gb-sct|L|77|798064794366
5oz6|Saúl Coco|gq|B|76|845658617782
4be5|Cristiano Biraghi|it|CH|75|686878757267
5jln|Ivan Ilić|rs|FE|75|627276776964
5joe|Ardian Ismajli|al|B|75|623049627968
5vbv|Cesare Casadei|it|FE|75|617075737071
5yro|Pietro Comuzzo|it|B|75|523152607769
51wc|Alberto Paleari|it|A|74|727171757279
5bsk|Zakaria Aboukhlal|ma|GIHF|74|817269754167
5sfx|Franco Israel|uy|A|74|777070787773
50gt|Eray Cömert|ch|BEF|73|654962557276
57vd|Marcus Pedersen|no|DI|73|884969736566
5rrw|Gaetano Oristanio|it|GLKI|73|847269765155
5vd8|Gvidas Gineitis|lt|FE|72|426272716463
5mbu|Kian Fitz-Jim|nl|FG|71|735969776354
52f1|Sandro Kulenović|hr|L|70|767254604176
5pg1|Emirhan İlkhan|tr|FE|70|595867766145
54bd|Pietro Pellegri|it|L|68|546854672170
5bq2|Tino Anjorin|gb-eng|FE|68|726867735667
1jp0|Niccolò Fortini|it|CH|67|695663706159
1odz|Alessio Cacciamani|it|CH|66|785060666057
1ids|Alieu Njie|se|L|65|756555712450
1ltf|Marco Dalla Vecchia|it|FG|65|714863675964
5vdc|Ali Bina Dembélé|fr|BID|65|674256626564
5zyr|Diego Mascardi|it|A|65|656363666562
1idt|Aaron Ciammaglichella|it|FE|62|665760646358
1idr|Côme Bianay Balcot|fr|D|61|494255576361
1r92|Lapo Siviero|it|A|56|515652605156
>x20|Madrid CFF|wes
5a1b|Ángela Sosa|es|FEIK|80|777884826477
5azu|Emilie Nautnes|no|L|78|827665782460
5txu|Sandra Villafañe|es|B|76|722556607965
5txt|Ana González|es|EFB|74|666469687177
5u2c|Raiderlín Carrasco|ve|CHJ|73|815865736970
5txk|Alba Ruiz|es|DCHI|72|725462697059
5uui|Kate Taylor|nz|B|72|673853547270
5tx9|Paola Ulloa|es|A|71|697270696970
5p66|Romane Lejeune|fr|B|70|443449607074
5z0d|Paula León|es|L|70|687051663558
5y9h|Belén de Gracia|es|A|68|666571686670
5txp|Marina Rivas|es|FE|67|556166685370
>x21|Cagliari|it
5gzr|Elia Caprile|it|A|80|797676857980
4q5n|Yerry Mina|co|B|76|465051547684
5b9s|Sebastiano Esposito|it|LG|76|787878775072
5pqk|Adam Obert|sk|CB|75|725870697372
5h8b|Daniel Maldini|it|LG|74|787175774265
5f6s|Gabriele Zappa|it|DBI|73|766066676968
5gqu|Michel Ndary Adopo|fr|FE|73|706267737079
5z0s|Zé Pedro|pt|B|73|705266667375
1o7p|Juan Rodríguez|uy|B|72|624252537276
5c0p|Mattia Felici|it|HC|72|906765754853
5ppg|Jacopo Fazzini|it|GF|72|626871766154
5ufp|Matteo Prati|it|EF|72|536772716866
4rls|Harry Winks|gb-eng|EF|71|516071706766
5nm2|Alieu Fadera|gm|JH|71|796464765866
1kef|Riyad Idrissi|it|C|70|805957676666
4x9r|Alessandro Deiola|it|FE|70|616864657081
5eqq|Kevin Carlos|es|L|70|606952682782
4yap|Boris Radunović|rs|A|69|696869716968
5f66|Gennaro Borrelli|it|L|69|546949632978
5vct|Giuseppe Aurelio|it|CH|69|886362636278
5yeo|Raphael Kofler|it|B|69|565061626782
1i1t|Kingstone Mutandwa|zm|L|68|736854653363
1jci|Agustín Albarracín|uy|HIGJ|68|726968714144
1kz2|Alen Sherri|al|A|66|696367656964
1q1j|Joseph Liteta|zm|FE|66|635361686565
1mz3|Alessandro Romano|ch|EF|65|646263646064
1soj|Paul Mendy|sn|L|65|766352642668
5t9e|Nicolò Cavuoti|it|GF|65|676065694256
1rw8|Yael Trepy|fr|L|63|766358662366
>FCU||wde
5of1|Lisanne Gräwe|de|FE|80|547175786970
5ofu|Tanja Pawollek|pl|EF|78|477073747579
5r4z|Jill Janssens|be|DIK|77|877271757053
5ojb|Samantha Steuerwald|de|B|76|535062657680
1one|Lisa Heiseler|de|GFE|75|707474755859
5ohu|Sophie Weidauer|de|LIGK|75|807464715168
5zt9|Eileen Campbell|at|LG|75|787565755065
5ofb|Cara Bösl|de|A|74|737476737370
5ohd|Dina Orschmann|de|HILJ|74|807371735063
5wuh|Leela Egli|ch|HILC|74|807168733765
5xrl|Jella Veit|de|BE|74|654352567668
5m07|Hannah Eurlings|be|HC|72|756868753158
5m01|Amber Tysiak|be|B|71|673844577174
5ogw|Judith Steinert|de|CH|71|775364666770
5okp|Anna Weiß|de|DI|71|695060577271
5trs|Antonia Halverkamps|de|IHDC|71|756570685868
1s0i|Lia Kamber|ch|FE|70|676568696858
1onh|Naika Reissner|at|HC|69|836467694055
1m4h|Tomke Schneider|de|BC|68|695061527165
1on8|Katja Orschmann|de|B|68|484949517260
5pjz|Anna Aehling|de|DBE|68|724260576671
1pir|Nadine Böhi|ch|A|67|666568696667
5wlq|Nele Bauereisen|de|LHJ|67|716665655863
1onb|Ida Heikkinen|fi|CFHE|66|704260556550
1s0f|Silje Helgesen|no|B|66|603847476768
5xm9|Korina Janež|si|FG|66|716264705658
1on4|Sherly Schulz|de|A|62|616263646162
1puv|Nelly Smolarczyk|de|A|59|585661625859
1rdg|Leona Seifert|de|FE|57|634451624354
>FCU||de
4bat|Frederik Rønnow|dk|A|78|787869797877
5ox4|Leopold Querfeld|at|B|77|575058577878
4jkv|*Rani Khedira|tn|EF|76|634458627983
4546|*Christopher Trimmel|at|DI|75|616574687479
5dml|Derrick Köhn|gh|CH|75|846971776970
5lc3|Zeno Van den Bosch|be|B|75|542866537573
5ycn|Andrej Ilić|rs|L|75|717158693181
52si|Michel Aebischer|ch|FE|74|596772757470
5alu|András Schäfer|hu|FGE|74|716269766570
5tm3|Aljoscha Kemlein|de|FE|74|596170747173
4jhj|Janik Haberer|de|FIGK|73|646770736370
4u3k|Oliver Burke|gb-sct|LIGK|73|957064674173
54iq|Jeong Woo Yeong|kr|GLF|73|756268783661
5iwb|Josip Juranović|hr|DIHC|73|756475746965
5qvo|Tom Rothe|de|CH|73|635070687176
5x90|Ilyas Ansah|de|LGJH|73|797160732773
4m8p|Robert Skov|dk|CDIH|72|677776746766
4rod|*Marvin Friedrich|de|B|72|584154507471
4wx2|Tim Skarke|de|LIGK|72|857363744765
5xev|Livan Burcu|tr|HJKI|72|726767755258
56ol|Stanley Nsoki|fr|BCE|71|793862667076
533j|Emmanuel Latte Lath|ci|L|70|866761713768
5io8|Matheo Raab|de|A|70|706967707070
5mm3|Marin Ljubičić|hr|LKGI|69|727058702473
5eso|Carl Klaus|de|A|68|686966716866
1put|Andrik Markgraf|de|CH|63|713951616152
5zfn|Oluwaseun Ogbemudia|de|B|63|693546546071
1v5l|Mekhi Gray|jm|LK|60|526043572969
1v5n|Julien Friedrich|de|JCH|60|676056635241
1v5o|Tim Blaszczak|de|EF|58|654854615654
1wzx|Fritz Gagzow|de|A|57|585655565853
>x22|C. Adeje Tenerife|wes
5u23|Noelia Ramos|es|A|80|797871847976
5u2p|Elba Vergés|es|B|80|656167688178
5u24|Nayluisa Cáceres|ve|A|78|767671807675
5typ|Cinta Rodríguez|es|B|77|724668677779
5xrs|Ari Mingueza|es|FE|76|727077746667
5ro9|Aleksandra Zaremba|pl|DIK|75|735772727169
5u1i|Koko Ange N'Guessan|ci|KIL|74|747276754148
5u20|Patri Gavira|es|B|74|725365697478
1nxv|Aithiara Carballo|es|CHJ|73|754263686869
5tvo|Érika González|es|LFHG|73|527772734858
5xy6|Natalia Padilla Bidas|pl|GHIL|73|796968724564
5u0n|Marina Martí|es|KLI|72|756967723867
5u1w|Pisco|es|CHJ|72|696872727178
5ws5|Alba Pérez|es|BD|72|713766627470
5tw9|Violeta Quiles|es|HC|71|786568726666
5uex|Yerliane Moreno|ve|FGE|71|395566686469
1jrx|Henar Muiña|es|EFB|70|465162656869
1m2f|Fatou Dembele|ml|B|69|574046417266
5xtv|Carlota Suárez|es|LJH|69|706866684363
5q8n|Paulina Gramaglia|ar|LKI|68|746766683962
5twf|Noelia Salazar|es|EF|68|625867666565
1p2i|Iratxe Pérez|es|L|66|466951681840
>x23|DUX Logroño|wes
5xnb|Isina Corte|es|GHFJ|80|877874783675
5s32|Daiana Falfán|ar|FE|77|727167787180
5wmw|María Miralles|es|A|74|737771737372
1ovl|Ximena Velazco|uy|FEI|72|496067705551
5twv|Ana Franco|es|LHIJ|72|847368744667
5u1f|Olatz Santana|es|A|71|747165697469
1k70|Francisca Altgelt|ar|JLH|70|676763702645
1ppj|Flavine Mawete|cd|KI|70|786863732749
5xbo|Annelie Leitner|at|DCIH|70|644560646969
1lwi|Cristina Redondo|es|L|69|716956702267
1vfn|Valentina Donolato|it|B|69|575159637162
1o6a|Rebeca|br|B|64|573347536363
1ov7|Mia Asenjo|do|LHKJ|64|716355672664
1ov8|Marta Masferrer|es|BFE|64|543848516565
1ovo|Justina Morcillo|ar|DIEK|63|652547486367
1ju6|María Barquero|es|L|62|675858593466
1pfl|Andrea Colomina|es|BD|62|632648466163
1prv|Margarita Giménez|ar|GF|62|675355613650
1k6i|Milagros Martín|ar|CH|61|683353645651
1ovp|Laura Martínez|es|FE|61|555258604465
1r0v|Comfort Yeboah|gh|B|61|563648486353
>x24|Al Diriyah|sa
45aa|Idrissa Gueye|sn|EF|79|586072728069
4gmd|Berat Djimsiti|al|B|79|583962548180
4hnz|Gaëtan Laborde|fr|LKI|78|687876784078
4pjo|Georges-Kévin Nkoudou|cm|HJ|78|927971813463
5en7|Enzo Millot|fr|GFE|77|746975816155
5f9s|Darwin Núñez|uy|LJH|77|867672744982
5mwc|Nikola Vasilj|ba|A|77|787365817876
4iq9|Chancel Mbemba|cd|B|75|655664677574
4uso|Omar Colley|gm|B|73|633148507183
54o7|Óscar|es|HFCG|71|507676745853
4h8u|Hattan Bahbri|sa|JILH|66|746662674664
54g2|Hussain Al Qahtani|sa|FEB|66|555966655965
51q2|Saeed Al Rubaie|sa|B|65|632544426375
4y0p|Abdulelah Al Malki|sa|EFG|64|575561616265
4wj4|Qasem Lajami|sa|B|63|682647506370
56er|Sultan Farhan|sa|EF|63|614251575977
4414|Waleed Abdullah|sa|A|61|646468536462
1upt|Saleh Al Rahmani|sa|LJ|59|736046602143
4to9|Muteb Sharahili|sa|A|59|595955595960
4y1p|Amin Bukhari|sa|A|59|605656586057
1jl2|Abdulaziz Al Faraj|sa|D|58|692344475551
1upx|Mohammed Thiban|sa|C|58|593352535545
5um5|Meshari Al Nemer|sa|L|58|715340553359
1ln3|Hussain Al Zarie|sa|C|57|693147515158
1ump|Clayton Diandy|sn|KI|57|745448582443
1ox5|Faisal Al Mutairi|sa|KI|56|604954603142
1oww|Abdullah Al Zaid|sa|HFGJ|55|724850564955
5ync|Khalid Al Asiri|sa|BC|53|622835375357
1upy|Taher Wadi|sa|D|52|602533435153
>x25|Levante UD|es
49jx|Mathew Ryan|au|A|79|787879807878
4b7b|Aïssa Mandi|dz|BD|79|554671688075
5vkx|Carlos Álvarez|es|IGKF|77|767375814058
5ep3|Manu Sánchez|es|C|76|784567707267
5nu5|Iván Romero|es|LHJG|75|847365784468
5tfa|Karl Edouard Etta Eyong|cm|L|75|777461704576
4llq|Jeremy Toljan|de|DI|74|845369716771
56ev|Brugui|es|LHIJ|74|867064754369
599m|Dela|es|BD|74|686370647476
5mjo|Olasagasti|es|FEHG|74|596574717073
5nrz|Hugo Sotelo|es|FE|74|676676736866
5wcl|Thiago Fernández|ar|HJ|74|836768785255
56xz|Oriol Rey|es|FEB|73|546172727074
5qrp|Enzo Bardeli|fr|FGHJ|73|696772765453
59tn|Víctor García|es|ID|72|776869715866
5y9g|Dani Requena|es|FGE|70|676269745970
1rwy|Kareem Tunde|es|IHK|69|826162695167
5tik|Pablo Campos|es|A|69|706765737066
1jzn|Paco Cortés|es|JH|68|766062733144
1j30|Cabello|es|BC|67|683956546869
1n84|Tay Abed|il|KI|67|786061714457
1q93|Nacho Pérez|es|D|67|783759626257
5y87|Xavi Grande|es|DIK|67|734263646459
1pjt|Dani Martín|es|A|62|645954646459
1q92|Martín Wilhelm Krug|pa|B|62|543046506068
1p5z|Ifeanyi Ndukwe|at|B|61|682448595966
5roa|Álex Primo|es|A|60|616055616158
>x26|N.E.C. Nijmegen|nl
49vu|Dušan Tadić|rs|GHLF|79|567584804374
56m6|Perr Schuurs|nl|B|76|686471667868
5mlw|Darko Nejašmić|hr|EF|76|604965697178
4dgc|Tjaronn Chery|sr|GF|75|627975752971
1ikl|Sami Ouaissa|nl|IK|74|836666774068
49ui|Bryan Linssen|nl|LG|74|607471734669
5fdn|Gonzalo Crettaz|ar|A|74|727273767273
5o9k|Ahmetcan Kaplan|tr|B|74|623058597478
512v|Philippe Sandler|nl|B|73|684470697277
4yfc|Emre Mor|tr|GILK|72|856565823856
5t1v|Noé Lebreton|fr|GFHE|72|736468736677
5iop|Nikolas Polster|at|A|71|716866727169
4znh|Koki Ogawa|jp|L|70|507157672968
1jjk|Gabriel Brás|pt|B|69|633255507070
1qrm|Deveron Fonville|cw|BC|69|733447596967
4wtf|Thomas Ouwejan|nl|HCB|69|686271696470
4ycu|Jamiro Monteiro|cv|FGE|69|715970725468
54pe|Kaj Sierhuis|nl|L|69|547256662970
44zn|Bram Nuytinck|nl|B|68|394051476972
53k7|Vito van Crooij|nl|GHIF|68|696668674270
5ss2|Willum Þór Willumsson|is|GIFK|68|546769695274
5ys7|Clement Bischoff|dk|HCGJ|67|766263695262
1v1m|Adam Tahaui|ma|IGKF|66|746065664462
5pr1|Brayann Pereira|fr|BDI|66|824158676569
5z5y|Almugera Kabar|de|CH|65|754560655970
5t32|Tobias Storm|dk|BDI|64|774558606372
5r4k|Isak Hansen-Aarøen|no|GFE|63|705161684750
1qct|Yassin Moslih|nl|B|62|572845496261
1nuh|Yousri Sbai|nl|BDEF|60|744150636061
1q5o|Sam de Laat|nl|FGE|59|634458604757
1sd1|Kevin Kers|nl|HIJ|59|685554583354
1q5p|Freek Entius|nl|A|58|585457595855
1qyt|Merijn van de Wiel|nl|BE|58|644354575956
1vva|Joep Geneste|nl|A|55|545355595459
>x27|KAA Gent|be
4i2k|Christian Burgess|gb-eng|B|79|303455548282
4dtx|Davy Roef|be|A|76|767373757677
5nux|Abdelkahar Kadri|dz|FGHE|75|717273806464
50on|Siebe Van der Heyden|be|BCE|73|543457537475
5prt|Mathias Delorge|be|FEB|72|606174686272
4upr|Leonardo Lopes|pt|FEB|71|776466746873
5148|László Bénes|sk|FGEL|71|677374734966
5ky8|Atsuki Ito|jp|EF|71|536265666976
5jvn|Matisse Samoise|be|DIK|70|756466706273
5ln1|Max Dean|gb-eng|LG|70|707255662772
5nul|Maksim Paskotši|ee|BDE|70|524456597070
4mxa|Pieter Gerkens|be|FG|69|436868666669
5ibf|Hugo Gambor|cf|BD|69|783654646775
5nx4|Tiago Araújo|pt|HC|69|836066685969
1ng5|Hyllarion Goore|ci|L|67|776553692358
1reo|Matties Volckaert|be|BD|67|603357566864
1t3q|Ibrahima Cisse|sn|L|67|587351622764
5s54|Tom Vandenberghe|be|A|67|676460666770
5tu9|Momodou Lamin Sonko|se|HIJK|67|856357712657
1k0z|Aimé Omgba|nl|GJF|66|806263684556
1i5r|Tibe De Vlieger|be|GEF|65|656765663547
5slr|Kjell Peersman|be|A|63|656461636561
5ucp|Kyrell Wilson|gb-eng|IK|63|815755652350
1snw|El Bachir Ngom|sn|B|62|623239436465
1mcf|Gilles De Meyer|be|DIH|60|725555645145
1ptq|Mohammed El Âdfaoui|be|FE|58|616159655449
1vf9|Lars Cooman|be|C|58|672938516054
5w7h|Moctar Diop|sn|L|57|835440521864
1vfa|Josué Vergara|pa|L|56|535440503068
1i7x|Abdul Rachid Ayindé|bf|C|55|793142565344
1vfb|Victor De Coninck|be|A|53|545659535448
>x28|New England|us
4ir6|Carles Gil|es|GLF|79|707179803862
4zzn|Matt Turner|us|A|75|757269757574
58yn|Alhassan Yusuf|ng|EFHJ|75|766268747176
5sez|Luca Langoni|ar|ILKG|74|906666743467
4z2o|Jack Harrison|gb-eng|IK|73|776970754758
51zd|Mamadou Fofana|ml|B|72|653355647279
5b9e|Griffin Yow|us|IHK|71|776465713356
1ip8|Dor Turgeman|il|L|69|736750672878
1kuh|Peyton Miller|us|CHJ|68|895861696265
4bs7|Diego Fagúndez|uy|HJGF|68|746264723961
1nuf|Ilay Feingold|il|DICK|67|735463656166
4uzt|Matt Polster|us|EFD|67|444663626377
5fnk|Leonardo Campana|ec|L|67|546850643266
5rkd|Brooklyn Raines|us|EF|67|723661646169
5pru|Will Sands|us|CH|66|744957665875
532h|Jackson Yueill|us|EF|65|596163646171
5gv4|Tanner Beason|us|BCE|65|512543566571
5wx3|Ethan Kohler|us|B|63|634257586266
4k1c|Andrew Farrell|us|BD|61|424158625968
1q1y|Tylon Smith|za|B|60|722949565963
5wga|Cody Baker|us|DCIH|58|692639545560
5k6t|Wilson Harris|us|L|57|705839562052
1qtr|Marcos Zambrano|us|L|54|535939472355
1nrt|Damario McIntosh|us|D|53|592439504955
1nry|Donovan Parisian|am|A|53|545153535453
1pmx|Eric Klein|us|FEB|53|604149545158
1pn0|Cristiano Oliveira|us|GF|53|614253543651
>HSV||de
4jqd|Daniel Heuer Fernandes|pt|A|79|797784807979
56o8|Albert Sambi Lokonga|be|FE|77|676775777072
4znr|Miro Muheim|ch|CH|75|776673737173
578n|Sebastiaan Bornauw|be|B|75|644561577573
5ahx|Nicolás Capaldo|ar|BEDI|75|826868737577
5x1z|Nicolai Remberg|de|EF|75|665965717485
4tl6|Jean-Luc Dompé|fr|JH|74|817172783854
52tv|Jordan Torunarigha|ng|B|74|793960637381
5grc|Terem Moffi|ng|LKI|73|817254682572
5i9h|Albert Grønbæk|dk|GFHE|73|736772766266
5nea|Bilal Nadir|ma|FG|73|566469756166
5pgg|Martin Adeline|fr|FGL|73|696770736266
5eex|Rayan Philippe|fr|LKGI|72|857058732266
5i6u|Warmed Omari|km|B|72|733457617274
5say|Daniel Elfadli|ly|BEF|72|645261617376
4gbz|*Yussuf Poulsen|dk|L|71|656766695876
5iqo|Sander Tangvik|no|A|71|736868707370
511s|Bakery Jatta|gm|IKD|70|846666664773
5874|Immanuël Pherai|sr|GFE|69|815865733850
5znm|Kofi Jeremy Amoako|de|EF|69|724960706768
5642|Patson Daka|zm|L|68|866658692664
5mz4|Emir Sahiti|xk|KI|68|726566724163
5zfx|Otto Stange|de|LJ|66|766653662264
1jsv|Alexander Røssing-Lelesiit|no|JIHK|63|755555672344
1neb|Joel Agyekum|de|B|60|542946396264
1rnz|Shafiq Nandja|de|B|59|543339416061
1nv9|Fernando Dickes|de|A|57|605655596052
>HSV||wde
5of6|Sylwia Matysik|pl|DB|74|615764627874
5ogg|Nikola Karczewska|pl|L|74|747463733772
5s6l|Kinga Szemik|pl|A|74|717371757174
1v30|Celainy Obispo|nl|B|73|654853607472
1opm|Svea Stoldt|de|BEF|72|636469647469
1opt|Pauline Machtens|de|EF|72|666469687165
5oij|Nina Räcke|de|B|72|625268647274
5p61|Magou Doucouré|fr|D|72|794963677071
5xzt|Leïla Peneau|fr|FE|72|656969716561
1p4l|Melanie Brunnthaler|at|LG|71|727163743259
1piu|Sophie Hillebrand|at|ILKG|71|837065702563
1opv|Victoria Schulz|de|B|70|796671697066
1se7|Camilla Linberg|no|LG|70|767164702961
1v2z|Andrea Švíbková|cz|L|70|727058652667
1oph|Annaleen Böhler|de|DBE|68|695560517161
1opj|Jaqueline Dönges|de|B|68|735260576969
1opo|Carla Morich|de|GF|68|596569705357
1opy|Lotta Wrede|de|HFCG|68|746565695158
1pit|Larissa Haidner|at|A|68|666767696667
5xcq|Paulina Bartz|de|FE|68|726268715453
1sef|Nigar Mirzaliyeva|az|CDB|67|674861596865
5ohx|Viktoria Schwalm|de|LGF|67|656659684658
5u3p|Laura Sieger|de|A|67|666566686667
1opn|Melina Krüger|de|IHLK|66|686463685658
5oix|Jule Baum|de|A|66|686361676864
1ose|Leni Eggert|de|CH|65|716363676259
1osc|Jonna Wrede|de|CEHF|62|685159596050
5wyd|Gloria Slišković|ba|B|61|592542556263
>x29|Toluca FC|mx
4n2r|!Paulinho|pt|LJ|79|677870744482
4uf1|Jesús Gallardo|mx|CHJ|77|836871767274
4zzg|Alexis Vega|mx|JLHG|77|767775783272
590t|Marcel Ruiz|mx|FGE|77|766676766668
5fih|Federico Viñas|uy|LIHK|76|777364764785
5hfm|Federico Pereira|uy|BD|75|734457637878
4wq2|Víctor Guzmán|mx|GFE|73|747270736970
5092|Jesús Angulo|mx|GJF|73|776872744857
5a42|Bruno Méndez|uy|BDI|73|672746497578
5hug|Santiago Simón|ar|DFKE|73|846068756774
5k8g|Nicolás Castro|ar|FEG|73|557072726471
5n1l|Helinho|br|KJIH|72|836665733449
5nbg|Franco Agustín Romero|ar|EFB|72|735466696668
5nod|Pável Pérez|mx|JGKH|72|735969765463
5r9w|Everardo López|mx|B|72|753548637569
4iu1|Luis Manuel García|mx|A|71|706766747072
4j9t|Luan|br|B|71|674153627181
58qv|Brian García|mx|DC|71|845364686555
40a6|Hugo González|mx|A|70|696870676973
448i|Antonio Briseño|mx|B|70|544347576876
4qeu|Érick Gutiérrez|mx|FE|70|676772696769
5395|Diego Barbosa|mx|DI|70|795861666369
4rl7|Fernando Arce|us|EF|68|565362636675
56r6|Jorge Díaz Price|mx|JGHL|66|755465684652
5imq|Edgar López|mx|L|66|746559665364
1u5o|Oswaldo Virgen|mx|LJ|64|636550622461
1u5q|Sebastián Aceves|mx|DI|63|713549595953
1u5p|David Shrem|mx|A|61|655463686556
>x2a|Abha Club|sa
4n4i|Nabil Fekir|fr|GLF|79|737779813974
4egx|Donovan Léon|fr|A|77|777684797775
4dtd|*Michy Batshuayi|be|L|73|667563723672
50oe|Alimami Gory|fr|HILJ|72|906661743760
5mh8|Loreintz Rosier|fr|EBF|70|595864666582
4u5r|Abdou Diallo|sn|BC|68|634267686771
5dlx|Juriën Gaari|cw|BDI|65|824050616373
5erp|Mohammed Al Dawsari|sa|DI|64|783354625862
4iqa|Abdullah Al Fahad|sa|B|63|734651556272
4he6|Mustafa Malaeka|sa|A|62|596262615965
59ff|Abdulbasit Hindi|sa|BC|62|552349526170
5n21|Basil Al Sayali|sa|FEG|60|655059635763
1iuh|Majed Dawran|sa|DBC|58|764852615066
5ar8|Nasser Al Dajani|sa|GF|58|734558563646
5y3z|Abdulkarim Darisi|sa|DI|58|784650585363
1irw|Safwan Al Johani|sa|C|57|672747535252
5bij|Firas Al Ghamdi|sa|IHK|56|734851544855
1qyb|Mohammed Al Zaid|sa|IGK|55|724651554654
1sk1|Keshim Al Qahtani|sa|L|55|565537512055
5y3m|Faisal Al Sibyani|sa|EF|55|592847535460
5vby|Abdulrahman Al Bouq|sa|A|54|555150545556
5zvt|Nawaf Al Ghulaimish|sa|DIBK|54|603443455057
1u57|Kamil Boumedmed|fr|LJK|53|545337541745
5kkk|Hazim Al Zahrani|sa|C|53|673243544953
1v1e|Mohammed Al Hamsal|sa|EF|52|613343505550
1v1f|Ali Mubarki|sa|FE|52|604055575049
5y4n|Bader Al Mutairi|sa|KJGI|51|594550564849
1v1b|Moayad Bunayyan|sa|B|50|642627305448
>x2b|FK Bodø/Glimt|no
4rgz|Patrick Berg|no|EF|79|746978737483
4rlh|Nikita Haikin|ru|A|77|777273807774
50fs|Jens Petter Hauge|no|JKHI|76|847272774465
56uq|Håkon Evjen|no|IFKE|76|876671766366
50eg|Fredrik Bjørkan|no|CH|75|825367736876
577j|Odin Luraas Bjørtuft|no|B|74|643964627284
5r2v|Fredrik Sjøvold|no|DI|73|845366706766
4to5|Sondre Fet|no|FE|71|696067706773
5jrg|Ole Didrik Blomberg|no|KJLI|70|766367695872
4ikn|Haitam Aleesami|no|B|69|595666616872
4qix|Ulrik Saltnes|no|FG|69|676467676877
574z|Joshua Kitolano|no|EF|69|795963726374
5npm|Joel Mvuka|no|IKD|69|905960724448
4w38|Andreas Helmersen|no|L|68|706752623072
4w3y|Jostein Gundersen|no|B|68|514554606874
53to|Ola Brynhildsen|no|L|68|796963705065
5hu5|Isak Dybvik Määttä|no|KJCI|67|865562675865
5hzq|Sondre Auklend|no|FKEI|67|796265715966
1jgq|Villads Nielsen|dk|B|66|633659556571
5aud|August Mikkelsen|no|JLHG|66|786160693450
4y2r|Julian Faye Lund|no|A|65|666464686664
5lm7|Magnus Riisnæs|no|KI|65|756063675866
5rd0|Daniel Bassi|no|JKCH|64|855357674645
1nh3|Mikkel Bro Hansen|dk|L|61|766248602351
5zzt|Isak Sjong|no|A|56|565457565654
>KOE||wde
4uo7|Kathrin Hendrich|de|B|79|734470738172
5bwr|Marina Hegering|de|B|78|515763688175
5ofg|Laura Feiersinger|at|FEB|77|796675786668
5zoj|Sandra Maria Jessen|is|L|76|787770745367
4unn|Pauline Bremer|de|LJGH|75|737268733777
5ojy|Weronika Zawistowska|pl|HIJK|75|807271754779
5tu8|Laura Vogt|de|EF|75|686669687467
5oie|Laureta Elmazi|de|IHLK|74|736872745371
58i5|Lisa Schmitz|de|A|73|707271727076
5ogp|Celina Degen|at|BEF|73|535161627373
5ohb|Anna Gerhardt|de|DC|73|675969707164
5oi1|Beke Sterner|de|DIK|73|735972717269
1kch|Taylor Ziemer|us|LFE|72|767068726072
5u36|Lydia Andrade|ch|LIHK|72|767169745068
5oha|Vanessa Leimenstoll|de|ILK|71|787067734560
5oeq|Dóra Zeller|hu|HFCE|70|746966714767
5ojn|Laura Donhauser|de|IHDC|70|795566696548
5oky|Inga Schuldt|de|A|70|696970716970
5to0|Elise Stenevik|no|B|70|693864667167
1kcd|Anna-Lena Stolze|de|LHGJ|69|676856664869
1qrb|Irina Fuchs|ch|A|69|686867706866
5xc0|Carlotta Imping|de|DIEK|69|616058666858
5xrk|Sophie Nachtigall|de|GFE|69|666062706064
1ktw|Amelie Bohnen|de|B|67|563444526966
5zok|Sædís Rún Heiðarsdóttir|is|CDHI|67|714160576554
1pzl|Zoë Hasenauer|us|FGE|66|645663676450
5xm2|Paula Hoppe|de|A|66|706263677064
1m74|Julia Schiffarth|de|IK|65|815558643953
5ojt|Pauline Nelles|de|A|64|626464666263
1lxt|Carolin Elsen|de|L|62|726150612660
1pio|Merle Hokamp|de|B|62|664853586459
1v2i|Alina Kerschbaumer|at|FE|62|695362636049
1pcx|Lina Szaraz|de|B|60|643950486253
1v2j|Jil Schäfer|de|FE|55|685455565454
>KOE||de
1ix6|*Said El Mala|de|HLJG|78|897868844167
4svd|Marvin Schwäbe|de|A|78|767477817678
4tpi|*Ellyes Skhiri|tn|EF|76|627271747574
51ls|Ragnar Ache|de|L|76|777553682978
5egl|Thijs Dallinga|nl|LG|75|677467723864
50j1|Alessio Castro-Montes|be|IHDC|74|696974747069
58km|Marius Bülter|de|LHJG|74|707767704876
5afy|Ísak Bergmann Jóhannesson|is|FGE|74|726474746371
5aok|Gideon Mensah|gh|CH|74|765765726967
5dz4|Tom Krauß|de|EF|74|746565717278
5gha|Sebastian Sebulonsen|no|DIB|74|836665697077
3zms|Ron-Robert Zieler|de|A|73|717069737176
4pth|Luca Waldschmidt|de|GLIF|73|707868742959
57hx|Linton Maina|de|HLJG|73|876266733056
1mbd|Jahmai Simpson-Pusey|gb-eng|B|72|672859657270
5147|Timo Hübers|de|B|72|614056577270
5ghw|Jan Thielmann|de|IKD|72|786966725567
5je4|Joël Schmied|ch|B|72|723343437373
5jfk|Luka Lochoshvili|ge|B|71|462840497182
5k6q|Rav van den Berg|nl|B|71|713552617171
1l2c|Julian Pauli|de|B|68|662651506870
5xj3|Imad Rondić|ba|L|66|586547612872
1pws|Paul Okon-Engstler|au|EF|65|643958586063
5vd7|Elias Bakatukanda|cd|B|65|592541416564
1s3q|Youssoupha Niang|de|KLI|64|806157662854
1rx5|Reigan Heskey|gb-eng|JKH|63|785557662359
1l4r|Fayssal Harchaoui|de|EF|62|633655635955
1rsg|Martin James|fr|A|61|605562656058
1ix5|Malek El Mala|de|LH|59|565848584959
1w5p|Gil Neves|lu|EF|58|564755565562
54t2|Matthias Köbbing|de|A|56|615752566151
>ESP||es
4vdm|Marko Dmitrović|rs|A|79|787978807878
4xd2|Edu Expósito|es|GFE|77|657480787369
58r2|Puado|es|JLGH|77|787771775174
44s0|Leandro Cabrera|uy|B|76|464560557781
5l1e|Urko González|es|EF|76|634567687675
1kpt|Cala|es|GLIK|75|777475766267
44o6|Kike García|es|LG|75|457866694473
4ubq|Pere Milla|es|HLGJ|75|737573745570
55vo|Unai Núñez|es|BD|75|622451517576
58l3|Pol Lozano|es|EF|75|646072687271
5lw6|Omar El Hilali|ma|DBE|75|824165677277
5t75|Quilindschy Hartman|nl|C|75|765575747173
5icn|Tyrhys Dolan|gb-eng|KIHJ|74|816772765564
5ngc|Roberto Fernández|es|L|74|777465715378
5jt1|Jofre|es|KIHJ|73|807170734161
5xps|Javi Hernández|es|ILGK|73|737172753753
1oei|Marcos Fernández|es|L|72|737262723274
5zub|Gabriel Moscardo|br|EFB|72|645262717078
59az|Vanja Drkušić|si|BD|71|713250486976
5mj3|Rubén Sánchez|es|DIK|71|836064686570
5ndj|Clemens Riedel|de|BD|70|603058587070
1jj8|Rafa Bauza|es|EF|68|636366656668
1nyf|Roger Hinojo|es|CBE|68|784463666363
5jt0|Fortuño|es|A|65|636464656365
1j20|Llorenç Serred|es|A|62|626159626260
>ESP||wes
5s9t|Romane Salvador|fr|A|76|777674727776
5tyd|Anita Marcos|es|L|76|767773775173
1jtz|Júlia Guerra|es|B|74|745865697476
1nxt|Ana Velázquez|es|EF|74|773861587163
5mij|Anna Torrodà|es|FE|74|687072717069
5wsj|Naima García|es|HLGJ|74|757169744765
5rio|Ona Baradad|es|KIJH|73|757270733668
5olv|Phoenetia Browne|kn|LJH|71|746965693875
5tzc|Paula Arana|es|LHGJ|71|687372695464
1jo3|Paula Gutiérrez|es|FE|70|735570696573
1jry|Raquel García|es|B|70|643160577171
1jtk|Mar Torras|es|FGE|70|666067656469
5tzn|Bicho|es|FE|70|646869736264
5u2j|Patri Ojeda|es|IDB|70|646669696773
5u2o|Carla Morera|es|DI|70|726367646862
5ugi|Natalia Escot|es|LG|69|756658614653
5u04|Laura Martínez|es|FIGK|68|726067696366
5xns|Cristina Baudet|es|GFHE|68|696867695062
1ki2|Iara Lacosta|es|JHKI|66|795561693256
1jq7|Clara Rodríguez|es|CH|65|583452526562
1jtl|Lucía Vallejo|es|CHBJ|65|664163595971
1ki5|Paula Coba|es|A|62|616055636162
5riv|Meritxell Muñoz|es|A|61|575961635759
>x2c|Al Fateh|sa
4vl6|Lukáš Haraslín|sk|JKLH|79|807773824060
5k1t|Mourad Batna|ma|LIKG|78|787975783678
52qm|Zaydou Youssouf|km|EF|77|716573797082
54v9|Wilfried Kanga|ci|L|74|707559662581
520i|Marwane Saadane|ma|BFE|73|515263627183
54ej|Kennedy Boateng|tg|B|70|634149496978
5fsu|Mihai Lixandru|ro|EFB|68|735459656773
5wm5|Abdulelah Al Khaibari|sa|CH|65|755157626070
5uk1|Saeed Baetaih|sa|DIK|64|724155555864
1kwh|Fahad Al Zubaidi|sa|LIHK|60|845549594369
59d8|Hussain Qasim|sa|CBH|58|722549555368
5niu|Othman Al Othman|sa|IGHK|58|834751581943
1q47|Robin Kelder|nl|BE|57|612943475961
5zqf|Saad Al Sharfa|sa|L|57|705741571857
5kt6|Ziyad Al Jari|sa|BDE|56|523035395665
1qoj|Abdulrahman Al Khaibari|sa|DBCI|55|602639455558
1qpg|Abdulaziz Al Fawaz|sa|FIE|55|584052574564
1r66|Jefferson Ramos|cv|L|55|595338551762
1s5k|Fawaz Al Hamad|sa|B|55|622835385560
4y25|Habib Al Watyan|sa|A|55|555656545555
4ycq|Waleed Al Enezi|sa|A|55|555353585555
5ynt|Ali Al Masoud|sa|JH|55|645547543454
1r9h|Abdulaziz Al Suwailem|sa|BC|54|582334365560
59bg|Faisal Darsi|sa|BC|54|613041505364
1ln2|Mahdi Al Aboud|sa|FE|52|544247534950
1ln4|Muntathir Al Shaqaq|sa|CH|52|674347504657
1lzc|Faisal Al Abdulwahed|sa|L|52|704941523156
1qx1|Mohammed Al Sahihi|sa|FE|52|573748534348
5ylx|Sattam Tombakti|sa|EDF|52|683549514851
1uf8|Ahmed Gabal|eg|L|51|615036501939
1st5|Mahmoud Al Bureh|sa|A|50|534950535350
1uff|Mohammed Bumuaykel|sa|L|49|544739541938
>x2d|KRC Genk|be
4x7f|Bryan Heynen|be|EF|79|557376767478
5wgp|Zakaria El Ouahdi|ma|DIFK|78|826671786972
4zpl|Junya Ito|jp|IKJH|76|866972765870
5l22|Jarne Steuckers|be|IK|76|687477754067
5t4o|Matte Smets|be|B|76|633369677775
4ryz|Joris Kayembe|cd|CBHJ|75|806072736874
57wq|Mujaid|es|B|75|564163597380
1oif|Jeppe Erenbjerg|dk|GFKE|74|677271755264
5uqw|Rafiu Durosinmi|ng|L|74|747261712774
51ii|Daan Heymans|be|GFE|73|397671745771
4dn8|Hendrik Van Crombrugge|be|A|71|716969727172
58wa|Tobias Lawal|at|A|71|746867727470
5tsu|Kevin Amaro|uy|DKI|71|845357696865
5tfd|Yaimar Medina|ec|CJH|70|915864676165
5xw6|Ibrahima Sory Bangoura|gn|EF|70|604157566877
1ie8|Noah Adedeji-Sternberg|be|HJ|69|886662722451
5t3n|Nikolas Sattlberger|at|EF|69|434362626770
5ad5|Ken Nkuba|be|ID|67|766161706168
5yvj|Aaron Bibout|cm|L|67|596844652059
1nwm|Robin Mirisola|be|LK|66|676754662863
1ld9|Ayumu Yokoyama|jp|HLJ|64|785860662341
5z3t|Josue Kongolo|be|B|63|692948486165
1kaj|Adrián Palacios|ve|B|62|642947536168
1sqx|August De Wannemacker|be|FGE|62|714957674851
1kv0|Lucca Brughmans|be|A|61|665756616662
1n75|Jerry Afriyie|gh|L|61|766351672260
1l19|Emile Doucouré|ml|A|56|595255595952
1j9o|Christian Akpan|ng|C|52|674051524350
>SVW||de
4zk7|Jens Stage|dk|FE|79|617674777780
4fen|Mitchell Weiser|de|DIFK|77|726374807268
53bv|Marco Friedl|at|BC|77|734464697977
5lwb|Senne Lynen|be|EFB|77|676272677578
4eif|*Niclas Füllkrug|de|L|76|467970714373
5agk|Amos Pieper|de|B|76|653254538073
1lja|Samuel Mbangula|be|HJ|74|837166773555
57rq|Felix Agu|ng|CHJ|74|875664767062
4kc1|Niklas Stark|de|B|73|755062667275
5b6j|Olivier Deman|be|CH|73|776370726872
5bx8|Karl Hein|ee|A|73|727169767273
5hyc|Marco Grüll|at|HLIJ|73|827468733668
5jbg|Eren Dinkçi|tr|GIHF|73|857368743160
4maq|Alexander Schlager|at|A|72|717069757172
4zw3|Cedric Itten|ch|L|72|687462673679
5pdz|Justin Njinmah|de|LIGK|72|927263733060
5tb7|Chuki|es|GILF|72|716869743647
4qnk|Dawid Kownacki|pl|L|70|717162713467
55pn|Ludovit Reis|nl|FE|70|736366726771
5lj2|Julián Malatini|ar|BDI|69|743557636874
5smm|Oskar Wójcik|pl|B|69|663350517075
1rub|Kenny Quetant|fr|LG|68|696750663163
5p1x|Keke Topp|de|L|68|636851623077
5tan|Skelly Alvero|fr|EF|68|535262676481
4jje|Markus Kolke|de|A|67|666561686669
1mq7|Patrice Čović|hr|GF|66|665564714139
5ox8|Dariusz Stalmach|pl|FE|66|635763705863
1pb3|Salim Musah|de|L|64|676352592767
1nif|Mick Schmetgens|de|B|59|543339376059
1pb9|Stefan Smarkalev|bg|A|59|605760626055
>SVW||wde
5okf|Michelle Ulbrich|de|B|76|425768687779
1kvp|Mariella El Sherif|at|A|75|737176777374
4vpy|Lena Petermann|de|LG|75|617666714373
5xcp|Lilli Purtscheller|at|ID|75|797069733965
5oex|Juliane Wirtz|de|FE|74|376870727071
5okm|Tuana Mahmoud|de|HILJ|74|786572726063
1v2h|Luna Vanzeir|be|KI|73|786968743757
5m0d|Elena Dhont|be|KGJI|73|796870742747
5orq|Medina Dešić|me|L|73|647355704271
1pd0|Chiara D'Angelo|at|CH|72|755668656961
1v2g|Mei Shimada|jp|L|72|837158753354
5oem|Caroline Siems|de|CH|72|776769707161
5ohw|Vanessa Fischer|de|A|72|716973717171
5okc|Lina Hausicke|de|FE|72|646772707068
5xcm|Julia Magerl|at|B|72|674553557462
1lep|Wiktoria Zieniewicz|pl|DB|71|763059626851
5u3g|Isabella Jaron|de|LG|70|757165684371
5okg|Michelle Weiß|de|D|69|655363656767
1lu2|Felicia Sträßer|de|DB|68|663255586445
1sjr|Sarah Gutmann|at|BC|68|715062596967
5wlk|Elena Mühlemann|ch|FE|68|586068665863
1sia|Sarah Ernst|de|LG|67|766856682755
5u3a|Thea Farwick|de|A|66|646665676464
1tzb|Marie Gmeineder|de|EF|63|675060586359
1ml9|Maria Penner|de|D|59|673546445857
1pcy|Sinem Özdemir|tr|A|55|515257565155
>x2e|Union Saint-Gilloise|be
4zym|Kevin Mac Allister|ar|B|79|764961737983
54oe|Hervé Koffi|bf|A|79|798074827976
5mvh|Adem Zorgane|dz|EF|79|437178777384
4egp|Rob Schoofs|be|FEG|76|477276746769
1lub|Ousseynou Niang|sn|HC|75|857068776171
5ej0|Anouar Ait El Hadj|be|GFHE|74|707171774462
1p7q|Raul Florucz|at|KLIG|73|727570763165
51ro|Ross Sykes|gb-eng|B|73|324758557381
5bc4|Darius Olaru|ro|FGEL|73|847573756677
5t1j|Besfort Zeneli|se|FGE|71|706570695666
5ubd|Kevin Rodríguez|ec|LG|71|856858703271
5dv3|Kamiel Van de Perre|be|EF|70|714663736653
1rnx|Relebohile Mofokeng|za|GHLJ|69|786066733753
5lmo|Louis Patris|be|ID|69|755966696771
5t15|Mohammed Fuseini|gh|L|69|887160732753
1q6n|Guilherme Smith|br|JKLH|68|716568691859
5e6i|Nikki Havenaar|jp|B|68|403842396781
5ner|Vic Chambaere|be|A|67|686565716867
1ne8|Marc Giger|ch|LHI|65|576760653666
1v9x|Nohim Chibani|fr|B|65|645160586667
5wcd|Ondřej Kričfaluši|cz|B|65|582746516276
1ujh|Ilan Hurtevent|be|KGI|63|726057653558
5sfu|Mateo Biondic|de|L|63|596349593267
5lhn|Ivan Pavlic|be|FGE|62|685965665466
1lfv|Massiré Sylla|sn|BE|61|464045565969
5u4v|Keo Boets|be|A|58|635858626352
1p7o|Giorgi Kavlashvili|ge|A|55|625251596248
>x2f|FC Midtjylland|dk
500l|*Rasmus Kristensen|dk|DBI|79|686770727980
4qay|Philip Billing|dk|FE|77|637574747280
50x4|Mads Bech Sørensen|dk|B|76|764262607584
58mg|Martin Erlić|hr|B|74|583950567477
5acw|Elías Rafn Ólafsson|is|A|74|767462767674
5xwb|Franculino|gw|LG|74|877364723877
5yik|Darío Osorio|cl|IKGL|74|906869745169
1ktp|Ousmane Diao|sn|B|72|705861667080
5squ|Victor Bak|dk|CHFJ|72|855866666674
5hpa|Magnus Jensen|dk|B|70|475048546883
5nhl|Pedro Bravo|co|FE|70|696067696676
5sqw|Valdemar Byskov|dk|FIEK|70|746574685958
5xvx|Denil Castillo|ec|FE|70|836370676677
5zh0|Mikel Gogorza|dk|JH|70|756867724061
5aqb|Júnior Brumado|br|L|69|666760703875
4kzb|Mikael Uhre|dk|LG|68|716856653775
5b46|Cho Gue Sung|kr|L|68|686752652971
5sv2|Dani Silva|pt|FE|68|595767696068
1iko|Kjell Wätjen|de|FGIK|67|755465705856
5oba|Adam Gabriel|cz|DI|65|834156586068
5qu9|Friday Etim|ng|L|65|566744632867
5wuo|Nordin Bakker|nl|A|65|646461646466
5778|Edward Chilufya|zm|LK|64|756361673670
1m32|Sofus Johannesen|dk|IGK|63|715556644254
1l3q|Ovie Ejeheri|gb-eng|A|62|616059616162
1udx|Djé Beni|ci|CH|62|694858545862
5z1h|Stanley Iheanacho|ng|LJ|60|735851603163
1snq|Julius Emefile|dk|KJIH|59|725655603751
1ss7|Abdou Aziz Ndiaye|sn|DIC|59|683552565359
5tn5|Mark Nnamdi Ugboh|ng|A|59|615857636156
5z9e|Alamara Djabi|gw|FE|55|654951575053
1q1x|Liam Selin|se|A|54|505658535050
>x2g|Al Taawoun|sa
50pk|Aschraf El Mahdioui|ma|EF|79|675576757381
5852|Mailson|br|A|78|767875797677
5got|Oscar Dorley|lr|EFH|77|765775797572
4kxt|Abderrazak Hamdallah|ma|LG|76|547870743176
4tky|Mohammed Al Kuwaykibi|sa|KI|71|836665732758
53d4|Nedim Bajrami|al|GHIF|71|756769755864
1kof|Zineddine Belaïd|dz|B|66|622856536667
1sjw|Marin Petkov|bg|CJIH|65|766460705864
4zj7|Muteb Al Mufarrij|sa|BCE|64|642646526470
56me|Awon Al Bishi|sa|B|64|623844386471
5z8i|Rakan Al Tulayhi|sa|GFE|62|695860663946
5lja|Bassam Al Hurayji|sa|DFBI|61|683856635765
1v66|Younes El Bahraoui|ma|L|60|745941651753
56x1|Fahad Al Rashidi|sa|IHK|60|845751633958
5nv2|Ahmed Bahusayn|sa|FGJ|60|645059635257
4jly|Abdullah Al Jadani|sa|A|59|645757596458
1v8u|Abdulrahman Hindi|sa|FE|58|684461624651
51r3|Ibrahim Al Shuayl|sa|CH|58|694157555355
1lt5|Saif Rajab|sa|HIJ|56|834348602437
1luc|Bassem Al Arini|sa|L|55|785540582754
5n8r|Mohammed Al Aqel|sa|LIHK|55|695346563657
1ndb|Abdulrahman Al Senaidi|sa|A|53|555147525553
1p59|Abdulrahman Al Ghamdi|sa|A|53|544851585450
1qq7|Moustapha Sémbène|sn|B|53|542528325464
5ymx|Turki Al Jaadi|sa|C|53|733641504753
1qph|Mohammed Al Saedi|sa|EF|52|673643475258
1usb|Adeeb Al Hassan|sa|C|52|602835455152
1wk8|Nawaf Al Hwairi|sa|B|50|592330324967
1lyb|Anas Al Ghamdi|sa|L|48|724836461945
>x2h|FC Cincinnati|us
50y1|Evander|br|GFLE|79|727879816671
532e|Kévin Denkey|tg|L|76|757855732983
58vo|Pavel Bucha|cz|FEIK|75|717174756977
5ve9|Bryan Ramírez|ec|HIKJ|73|866666716266
532f|Miles Robinson|us|B|72|823554667179
5pji|Roman Celentano|us|A|72|727169727274
4mbx|Matt Miazga|us|B|71|462646577177
5jr5|Obinna Nwobodo|ng|FEB|71|816267727374
5wl7|Ender Echenique|ve|ILHK|67|816553732445
4r1s|Nick Hagglund|us|B|66|452959516668
54r2|Teenage Hadebe|zw|B|66|813247486573
5av0|Kyle Smith|us|DCFE|65|692650586273
1qts|Samuel Gidi|sk|EF|64|624156645866
4mxm|Alvas Powell|jm|DIBE|64|924555635774
57ur|Tom Barlow|us|LG|64|766248553577
5jjw|Ayoub Jabbari|ma|LHJ|64|606353622769
5gw9|Tah Anunga|cm|FEB|63|565061616271
1pa4|Kenji Mboma Dem|fr|LH|62|546442611743
5wnm|Gerardo Valenzuela|us|GLF|62|695259634260
536f|Evan Louro|us|A|60|626162606261
5tv6|Kristian Fletcher|us|HJK|57|735747592553
1is3|Fabian Mrozek|pl|A|56|535556595356
1tzh|Ayoub Lajhar|ly|JH|55|685446552249
5vu6|Stiven Jimenez|us|EF|54|603450535445
1nt9|Ștefan Chirilă|ro|L|53|525640502644
1s1j|Ademar Chávez|mx|GJF|51|594253503649
>x2i|Neom|sa
51oe|Malang Sarr|fr|B|79|614668658176
4q8d|Saïd Benrahma|dz|HJGF|77|777674804263
53sa|Marcin Bułka|pl|A|77|787671777879
455h|Alexandre Lacazette|fr|LG|76|648073754473
5ad0|Georgios Masouras|gr|HILJ|75|767473754974
5uqr|Nathan Zézé|fr|B|74|643651617576
58ik|Luís Maximiano|pt|A|71|717068737167
5z7a|Amadou Koné|ci|EF|71|675765666676
4qt6|Mohammed Al Buraik|sa|DCI|68|705672696264
1nch|Mohannad Abu Taha|jo|HCJ|66|786563645461
5ldd|Faisal Al Ghamdi|sa|EF|66|665362676174
5yny|Muhannad Al Saad|sa|IK|66|825857722743
4yux|Alaa Al Hajji|sa|FEG|65|685864655966
5oc7|Abdulmalek Al Ayeri|sa|DFIE|64|824455615869
5sos|Abdulaziz Noor|sa|IHKJ|64|805561633059
4xbc|Riyadh Sharahili|sa|EF|62|495355605975
5bqa|Khalifa Al Dawsari|sa|DBCI|62|723947535972
578l|Haroune Camara|sa|L|61|835950592170
5s37|Isalm Hawsawi|sa|CH|61|862852605360
1ln1|Abdulaziz Al Othman|sa|L|60|755448563469
5kxq|Abbas Al Hassan|sa|FEJ|60|765157595674
4u18|Abdulrahman Dagriri|sa|A|59|605458616058
5nys|Khalil Al Absi|sa|HJI|58|754849602950
1iqw|Thamer Al Khaibari|sa|L|57|615638532366
1owv|Mohammed Al Dawsari|sa|BC|57|512539395769
5qnn|Raed Azybi|sa|A|56|525653575258
1tpk|Ahmed Al Anzi|sa|JKGH|55|694750583444
5wkr|Mohammed Al Dawsari|sa|B|54|633541455261
5ylv|Khalid Al Rammah|sa|CH|54|813033524749
1lup|Mohammed Al Hakim|sa|A|51|514952525151
>x2j|San Diego FC|us
52t2|Anders Dreyer|dk|KJIH|79|808076794165
4sw3|Jeppe Tverskov|dk|EFB|76|495266687183
4m33|Marcus Ingvartsen|dk|L|74|627767733872
59kl|Onni Valakari|fi|FLEG|72|716670695882
4tii|Amahl Pellegrino|no|HJ|71|827264703864
4nh3|Aníbal Godoy|pa|FEB|70|435665676475
4r84|Lewis Morgan|gb-sct|LHGJ|70|797169735565
5ng8|Elias Achouri|tn|HJ|69|816263723160
56vr|Christopher McVey|se|BDCF|68|653358566679
1m1w|Luca Bombino|us|CDF|67|664259646261
1nsn|Manu Duah|gh|BE|66|744553596477
5xyt|Gabriel Pirani|br|GFLE|66|735965694157
5bhk|Dagur Dan Þorhallsson|is|DFIE|65|705961695866
5gnf|Alex Mighten|gb-eng|HIJK|65|785759682850
5qw2|Ian Murphy|us|BC|63|582848576468
5ztm|Duran Ferree|us|A|63|636160646360
1kuf|Oscar Anthony Verhoeven|us|DCIH|62|703248585864
5h2r|Bryce Duke|us|GF|62|505765684641
5qic|CJ dos Santos|cv|A|62|616361646162
51s6|Pablo Sisniega|mx|A|61|616064606163
4nwm|Emmanuel Boateng|gh|HIJK|60|806057624156
5pmz|Alejandro Alvarado|us|GF|60|525164624436
1i2i|Kieran Sargeant|us|CH|59|672546585561
1kzy|David Vazquez|us|JFH|59|675550632246
1q78|Pedro Soma|us|EF|59|604052575366
1sll|Osvald Søe|dk|BD|58|612334385767
5p1i|Willy Kumado|gh|DIK|58|794152635244
1o5r|Ian Pilcher|us|BC|56|552747375760
>x2k|Rangers|sc
551e|Nicolas Raskin|be|EF|79|736976787574
4mu2|Lawrence Shankland|gb-sct|LG|77|637869752880
59ti|Cameron Devlin|au|EF|74|685365737272
5n60|Emmanuel Fernandez|ng|B|74|714654637181
5t02|Youssef Chermiti|pt|L|74|737158713373
5tno|Djeidi Gassama|mr|HIJK|74|837166772662
53p3|Dujon Sterling|gb-eng|BCDH|73|755167707175
5jg3|Dan Neil|gb-eng|EF|73|726470726877
4jz8|John Souttar|gb-sct|B|72|734864707076
4u81|Ben Godfrey|gb-eng|BDC|72|814360607075
5fyq|Connor Barron|gb-sct|EF|72|706172696674
5jix|Ivor Pandur|hr|A|72|736966767370
1l9b|Kosta Nedeljković|rs|DI|71|784465696866
4z6c|James Penrice|gb-sct|CHJ|71|775170716466
5jzl|Thelo Aasgaard|no|GFE|71|677071724663
5sap|Bojan Miovski|mk|L|71|727162692873
5vgp|Tuur Rommens|be|CHJ|71|684765696765
5vkf|Daisuke Yokota|jp|KGIF|71|826067774649
50qd|Ross McCrorie|gb-sct|DCIH|70|765361676784
5gv5|José Cifuentes|ec|FE|70|716167726978
1n8w|Findlay Curtis|gb-sct|JIH|69|636667693651
1vj8|Vanja Dragojević|rs|EF|69|625061606868
5ek4|Tochi Chukwuani|dk|FE|69|706266716473
5mft|Lyall Cameron|gb-sct|FGE|68|776567685957
5z1c|Olwethu Makhanya|za|B|68|743346526871
4trn|Liam Kelly|gb-sct|A|67|686667696866
5z4z|Ross McCausland|gb-nir|IK|67|805862692739
5zgu|Ryan Naderi|de|LG|67|686753623373
5zrt|Clinton Nsiala|fr|B|60|573050545968
>x2l|Utah Royals FC|wus
59or|Mina Tanaka|jp|GFLE|79|737469775263
5owz|Cloé Lacasse|ca|HIJK|79|817675792656
5q88|Tatumn Milazzo|us|CB|78|664269707982
5q9w|Kate Del Fava|us|B|78|724969718074
5u1a|Ana Tejada|es|EBF|78|736170707978
5qbg|Kaleigh Riehl|us|B|77|424357667965
5tg4|Nuria Rábano|es|C|77|786073747764
57cm|Kiana Palacios|mx|L|76|847467812566
59op|Narumi Miura|jp|EF|76|617176757353
5q9k|CeCe Delzer|us|IGKF|76|737273774668
5qam|Paige Cronin|us|IK|76|717073764771
5un6|Mandy McGlynn|us|A|74|707573737075
5q6a|Madison Hammond|us|EFB|72|675167677368
5wwi|Miyabi Moriya|jp|CD|72|776071726655
5qa2|Alex Loera|us|BFE|70|324360637564
1j7r|Courtney Brown|us|HJ|69|636065706864
1mt8|Mia Justus|us|A|69|676968686769
5v0j|Alexa Spaanstra|us|KJIH|69|766365684148
5usc|Dayana Pierre-Louis|ht|EF|68|716268676474
1j6x|Brecken Mozingo|us|HIJK|66|635968654760
1nn8|DeAira Jackson|us|A|64|616561656160
5wpw|Kameron Simmonds|jm|D|63|676353595960
1mt7|KK Ream|us|L|60|695349643559
>x2m|BK Häcken|wse
59xk|Jennifer Falk|se|A|79|787774787878
59xl|Anna Anvegård|se|LGI|78|767863784669
4v58|Elin Rubensson|se|EFI|77|837074777566
1neu|Josefine Rybrink|se|D|76|584865677772
1tsn|Monica Jusu Bah|se|HJ|76|736473762659
1ut9|Emma Östlund|se|B|75|634155687668
5us5|Stine Sandbech|dk|JH|75|776969754968
5aax|Halimatu Ayinde|ng|EF|74|696362697371
1uut|Tabby Tindell|us|L|73|737655732967
4vly|Aivi Luik|au|BE|73|685670687277
1ute|Alva Selerud|se|C|72|724159617066
1uuq|Nesrin Akgün|se|D|71|623763687459
1uv8|Jóhanna Fossdalsá|dk|EF|71|644565686861
1imz|Pernille Sanvig|dk|FE|70|616167666565
1vq9|Joy Omewa|ng|L|69|756754682170
1uuu|Laney Matriano|us|EF|67|614161606661
1uva|Helena Sampaio|br|FE|66|675660655964
5xvl|Disa Hellwig|se|A|66|666566656664
1uux|Josefin Baudou|se|JH|65|726258692756
1uup|Lisa Löwing|se|B|64|562944556660
1uvd|Tuva Ölvestad|se|L|64|676553632162
1tua|Thelma Karen Pálmadóttir|is|KLI|63|685857642460
1uv9|Nathalie Staaf|se|EF|61|624354605958
1uv1|Faith Chinzimu|mw|EF|60|583857565954
1uvc|Tilde Karlsson|se|L|60|626042652149
>x2m|BK Häcken|se
4228|Etrit Berisha|al|A|71|677167706771
4g5f|Filip Helander|se|B|70|333248517073
4tg9|Brice Wembangomo|no|DF|70|905263716375
1inq|Julius Lindberg|se|DHFJ|69|766465706465
4gfq|Andreas Linde|se|A|69|706366727069
50xk|Mikkel Rygaard|dk|GFE|69|606872706171
4q7s|Adam Lundkvist|se|CH|68|675263626466
1pd1|Adrian Svanbäck|fi|LHIG|67|736758663365
5ztq|Simen Hestnes|no|FE|67|726163666069
50s3|Leo Väisänen|fi|B|65|673055566468
5rva|Sanders Ngabo|dk|HJ|65|746061675566
5wbd|David Andersson|se|A|65|646168676462
1nnj|Harry Hilvenius|se|BDI|64|602946516367
1p6v|Olle Samuelsson|se|BCF|64|732849566466
5h2u|David Seger|se|FE|64|706060635163
5uf9|Gustav Lindgren|se|L|64|686549633164
5vu2|Harun Ibrahim|se|FCEH|64|736061665764
1tor|Abdoulaye Doumbia|ci|EFB|63|614752536165
1q7v|Christ Wawa|ci|KI|62|815655632453
1m7u|Filip Öhman|se|DI|61|674254585759
5z28|Markus Haaland|no|JH|61|715555605360
1mdx|Wilson Lindberg Uhrström|se|GF|59|705254594149
1pz0|Sabri Kondo|tz|IK|59|775353602550
5tfb|Ben Engdahl|se|DC|58|773546565257
>x2n|Hull City|en
5evc|Konstantinos Tzolakis|gr|A|79|787676837878
56sn|Hidemasa Morita|jp|FE|78|687175787278
4co2|Jack Butland|gb-eng|A|75|767472767675
4prz|Oli McBurnie|gb-sct|L|75|597666713684
5xg9|Nobel Mendy|sn|BC|75|804658627382
5ufc|Elliot Stroud|se|CHJ|74|866769716876
5ukf|Charlie Hughes|gb-eng|B|74|684063657380
59ut|Joe Gelhardt|gb-eng|GIFK|73|767369754171
5y8v|Mohamed Belloumi|dz|IK|73|807271763759
4e4o|John Egan|ie|B|72|504652597376
4kw1|Paddy McNair|gb-nir|B|72|606267677375
4opv|Matt Targett|gb-eng|CHB|72|605170697268
55wd|Liam Millar|ca|HJ|72|856666755259
56ox|Regan Slater|gb-eng|EF|72|716270746870
57yw|Ryan Giles|gb-eng|CH|72|866071736267
4ced|Matt Crooks|gb-eng|GFE|71|546968696785
4ggg|Semi Ajayi|ng|B|70|674852596978
4swz|Lewie Coyle|gb-eng|DCIH|70|695366676775
5iif|Lucas Gourna-Douath|fr|EF|70|755664706972
5jep|Eliot Matazo|be|EF|70|686067736772
5r93|Óscar Zambrano|ec|EF|70|695968706769
4yu9|Abdülkadir Ömür|tr|IGFD|69|786368715356
5ge9|Cody Drameh|gb-eng|DCIH|69|823758696672
4uox|Kieran Dowell|gb-eng|IGKF|68|606771714555
5sht|Darko Gyabi|gb-eng|FEG|68|696065706573
5w6b|Jens Hjertø-Dahl|no|FE|68|626363686476
4uck|David Akintola|ng|IHKJ|67|876259674070
1lzd|Lucas Herrington|au|B|66|653246536383
4psq|Dillon Phillips|gb-eng|A|66|666562666665
5bw4|Matty Jacob|gb-eng|C|64|604058626165
5z1w|Tyrell Sellars-Fleming|gb-eng|LHJ|57|715846582760
>x2o|Slavia Praha|cz
5frz|Lukáš Provod|cz|GJKF|79|777579786583
1kog|Štěpán Chaloupek|cz|B|77|745259697680
597d|Michal Sadílek|cz|EF|77|586175727379
5drg|Tomáš Holeš|cz|BE|76|745869697580
5haf|David Zima|cz|B|76|763956677775
58vt|Tomáš Chorý|cz|L|75|577560643288
5w4a|Mojmír Chytil|cz|L|75|737456702981
1mpu|David Moses|ng|FIE|74|756470747074
4r85|Jindřich Staněk|cz|A|74|727276777274
577v|Igoh Ogbu|ng|B|74|763955607281
5ekz|Jakub Markovič|cz|A|74|727275777274
5qh6|David Jurásek|cz|CHJ|74|836173716975
5ryd|David Douděra|cz|IDK|74|896969716567
5bhl|Tomáš Vlček|cz|BD|73|753960677375
1vc5|Danijel Šturm|sk|JH|69|717062702166
5n5j|Ivan Schranz|sk|HKJ|69|727265686172
1s23|Samuel Isife|ng|IDK|68|795361676363
1vcb|Emmanuel Ayaosi|ng|JH|68|826562682053
1lo6|Youssoupha Sanyang|gm|JHKI|67|796161712550
1vc4|Nazar Domchak|ua|A|67|656463696566
5vd4|Ange Caumenan N'Guessan|fr|B|67|723250586868
1n7i|Mikuláš Konečný|cz|B|66|653043416767
1nvc|Wiktor Nowak|pl|FLE|66|696165665469
1tsq|Mubarak Suleiman|ng|FGE|66|765864695868
1vm2|Albert Labik|cz|C|66|753157606056
1p51|Oskar Kubiak|pl|HCJ|65|816458644957
58mr|Ondřej Kolář|cz|A|65|636271676366
1vc2|Toumani Diakité|ci|FE|63|715558626067
1vlz|Denis Halinsky|cz|B|63|622743506568
1vm4|Adonija Ouanda|ca|KI|63|756155632550
5x2h|Sahmkou Camara|gn|BD|63|683241556076
1vc9|Pavel Kačor|cz|GF|60|765355623248
1vm5|Elias Pitak|cz|D|54|603242534953
1vm0|Jakub Kolisek|cz|C|53|642335515157
>x2o|Slavia Praha|wcz
5oi8|Barbora Votíková|cz|A|77|806970818079
5opk|Kateřina Svitková|cz|HGJF|76|737873787169
5wtc|Tereza Szewieczková|cz|HLJ|74|677273746370
5wth|Diana Bartovičová|sk|B|74|564154587771
1pis|Mária Mikolajová|sk|FEG|73|676671697265
5qb7|Belle Briede|us|FGE|73|466768746658
5wto|Tereza Krejčiříková|cz|EFI|73|694770647173
5q0p|Kamila Dubcová|cz|HJ|71|766969705160
5uvz|Hilary Jaén|pa|DC|70|684860656864
5wtu|Denisa Veselá|cz|IDK|70|726268706164
1m64|Klára Cvrčková|cz|L|68|677048612765
5wti|Lucie Bendová|cz|BD|68|692546526961
1l8r|Vanesa Jílková|cz|A|67|686660686863
5wtq|Tamara Morávková|sk|HJ|67|716563684363
1l8y|Barbora Polcarová|cz|EBF|66|665659586555
5wtr|Kristýna Růžičková|cz|HILJ|66|655862645664
1vtw|Kateryna Korsun|ua|D|62|633050596045
1mht|Jana Žufánková|cz|L|61|676144582756
1vtj|Jovana Petrović|rs|A|61|645857616465
1vu5|Sabina Střížová|cz|L|60|666044611946
1vtu|Lucie Jelínková|cz|B|59|612238386154
1vu0|Sierra Pennock|us|FE|59|684957614440
1vub|Roksolana Kravchuk|ua|L|59|615947582246
5wtp|Lucie Kroupová|cz|FE|57|614452584846
1l8t|Gabriela Sobotková|cz|A|55|545552595450
>x2p|Girona FC|es2
5gut|Azzedine Ounahi|ma|FGHE|79|777378826872
58k1|Viktor Tsygankov|ua|KIL|78|787777784361
4ebm|Paulo Gazzaniga|ar|A|77|777678787775
51u6|Abdul Mumin|gh|B|77|765661697776
523h|Fran Beltrán|es|FE|77|556776767569
5l8v|Arnau Martínez|es|DCE|77|785572727572
5tit|Vladyslav Vanat|ua|L|77|787764753471
4ngs|Álex Moreno|es|C|76|786373757368
3zxl|Cristhian Stuani|uy|L|75|537868684971
5af5|Bryan Gil|es|JHIC|75|846773783148
5g86|Francés|es|BDI|75|754668687577
4bhd|David López|es|B|74|365769647572
4e8e|Portu|es|JIHK|74|777472745672
4qsz|Donny van de Beek|nl|GFE|74|557474757065
5tgo|Yáser Asprilla|co|IHKJ|74|817271755063
54lu|Abel Ruiz|es|L|72|727268733969
1m7h|Kim Min Su|kr|JH|71|816564752649
1sfx|Izan González|es|FE|71|746269736668
5h4c|Iván Morante|es|EF|68|636162666766
5p1h|Dawda Camara|mr|L|68|866653593073
5z3a|Jastin|pt|HJ|68|786161712361
5yo8|Gabriel Misehouy|nl|GLF|67|676167703458
1v9m|Oleksandr Pyshchur|ua|L|66|656450573171
1qzo|Lass Kourouma|gn|FGE|65|575660646065
5yt3|Unai Hernández|es|HFGJ|65|805858694859
5zya|Antal Yaakobishvili|hu|B|65|582550536567
1mng|Vladyslav Krapyvtsov|ua|A|64|646462646464
54ls|Sergi Puig|es|A|63|616257636160
1qsi|Gibi|es|D|62|703059605854
1qsk|Papa Dame Ba|sn|IGK|62|785656642954
1rsb|!Juan Arango|ve|HLJ|61|695657633448
1wip|Holmes Júnior|es|BEF|59|573445565862
>x2q|Wolverhampton|en2
1lrm|André|br|EF|78|575874777472
4e1y|Raúl Jiménez|mx|L|78|547973734675
5ehs|Ladislav Krejčí|cz|B|78|716868687684
3zs9|Kieran Trippier|gb-eng|DI|77|546382747866
51ns|Marshall Munetsi|zw|FEG|76|657170707478
53dm|Santiago Bueno|uy|B|76|503156567777
4jx6|José Sá|pt|A|75|767470767673
5jjj|Toti|pt|B|75|774765667576
5lk8|Hugo Bueno|es|CH|75|735674787068
1nvd|Mateus Mané|pt|GJKF|74|777074765164
4f0b|Sam Johnstone|gb-eng|A|74|757368757573
51og|Jean-Ricner Bellegarde|ht|FGJE|74|796472797063
553x|Saša Kalajdžić|at|LG|74|507269684564
5jz6|Rodrigo Gomes|pt|JHIK|74|796967765851
1mcs|Fer López|es|KGFI|73|676874743953
4r69|Adam Armstrong|gb-eng|L|73|737466733568
4uoc|Hwang Hee-chan|kr|LJKH|73|747469743967
5i1m|Yerson Mosquera|co|B|73|813050537276
5m9j|David Møller Wolfe|no|CH|73|755366696773
5ove|Jordan James|gb-wls|FGE|73|606970726670
5g2w|Tommy Doyle|gb-eng|EF|72|656673746762
5ie0|Rafiki Saïd|km|HLJG|72|846962752566
5mvt|Jackson Tchatchoua|cm|DI|72|945960696676
5aej|Ki-Jana Hoever|nl|DI|71|725567706770
5f73|Boubacar Traoré|ml|EF|71|645368716673
5n1x|Nasser Djiga|bf|B|70|672748577073
1kd5|Pedro Lima|br|DI|68|754867716557
1mgs|Tom Edozie|gb-eng|KGIF|65|776257663650
5zof|Tawanda Chirewa|zw|HGIJ|64|805658683955
5vpl|Enso González|py|JKHI|63|775258693538
>x2r|Montpellier|wfr
1m0a|Justine Rouquet|fr|HJ|78|857572815458
4yib|Marion Torrent|fr|FE|76|716271777676
56dn|Solène Durand|fr|A|75|737573787374
5p4z|Ella Palis|fr|BEFG|74|666865707773
5qzp|Aïrine Fontaine|fr|IJHK|74|737068764163
5odx|Manon Revelli|fr|CDH|73|785467687172
5p6j|Laura Bourgouin|fr|FE|72|787272765571
1m5k|Rose Kadzere|mw|ILK|70|766762714965
5p0z|Wurigumula|cn|L|69|697152702459
1v6k|Natalia Oleszkiewicz|pl|KLI|67|716659642849
5oh9|Annaëlle Tchakounté|fr|B|67|644859646673
1m09|Élisa Rambaud|fr|IFKE|65|505561694745
1qtz|Ceylin Yilmaz|fr|A|65|636258686366
1qyo|Chiara Baylet|fr|C|65|695559596252
5xz6|Lola Gstalter|fr|HC|64|695262663635
1jwg|Suya Haering|nz|C|63|663255556354
5ogx|Adja Binate|fr|FE|63|746260685867
1i6z|Célia Chabod|fr|L|62|586150612146
1m0d|Rosalie Chaine|fr|EGF|62|653558586060
1swf|Grace Gillard|gb-eng|B|62|623953556361
1m0c|Kentissia Bacoul-Juillard|fr|HCJ|60|664658575163
1vfy|Bouchra Kharafi|fr|EF|60|543852566155
>x2r|Montpellier|fr2
4w5e|Julien Laporte|fr|B|73|532946497379
4hqq|Florian Tardieu|fr|FEGB|70|345970686674
562t|Théo Sainte-Luce|fr|CH|70|774759696565
5sqe|Enzo Tchato|cm|DI|70|904560646571
5gvj|Simon Ngapandouetnbu|cm|A|69|726967727270
5tca|Khalil Fayad|ma|FEHJ|69|665968756346
1nbs|Nicolas Pays|fr|IKL|68|915564673968
5egb|Daylam Meddah|fr|BEF|67|705162666573
5mqa|Mamadou Camara|ml|LHIG|67|786558662768
4hlb|Mathieu Michel|fr|A|66|676565686762
1lgt|Théo Chennahi|fr|EF|65|665664655971
5y7y|Everson Junior|fr|EF|65|785661685772
5yy3|Yanis Issoufou|fr|HJ|65|725462665561
1jr2|Yaël Mouanga|fr|BEF|64|492644586467
1lwx|Naoufel El Hannach|ma|DBE|64|663255586467
1nyj|Wilfried Ndollo Bille|cm|D|63|673248615968
1ilp|Junior Ndiaye|ae|LGI|62|676151632064
1t6k|Noah Vidal-Cartoux|fr|FGE|61|694261656245
5u8g|Axel Gueguin|fr|IHBK|61|765554673341
1sgl|Nabil Homssa|fr|FE|60|635257645370
1pyf|Viktor Džodić|rs|A|58|595756575954
1vo1|Grégory Ayem|fr|FGE|57|654858575467
1vo4|Daryll Benlahlou|dz|LKJ|57|625647561749
1vpa|Kevin Kamdem|cm|A|57|605553596055
>S04||de
3vlu|*Edin Džeko|ba|L|78|478173764075
4slt|*Robin Gosens|de|C|78|687372747675
4d8f|*Loris Karius|de|A|74|747070767474
4jrk|*Kenan Karaman|tr|GLF|74|737370753274
4yvy|Maximilian Wöber|at|BC|73|545266647370
55w4|Dejan Ljubičić|at|FGIK|73|686870736976
5mvs|Soufiane El-Faouzi|de|FEG|73|746169756772
4tzj|Hasan Kuruçay|tr|B|72|644955557080
53f0|Moussa Sylla|ml|L|72|857159722567
58fg|Nikola Katić|ba|B|72|583546537086
5bst|Junior Dina Ebimbe|cm|HIJK|72|796469736974
5fam|Adil Aouchiche|dz|GHFJ|72|756571765457
5g6d|Timo Becker|de|DBI|72|745860657179
54hn|Ron Schallenberg|de|EFB|71|664959636875
4cjd|*Kevin Müller|de|A|70|706665717070
5iz9|Junior Adamu|at|L|70|787055702661
1oll|Mertcan Ayhan|tr|B|69|715464636871
4x28|Finn Porath|de|IHCD|69|756366716368
5i41|Satoshi Tanaka|jp|EBF|69|695765696667
1kas|Vitalie Becker|de|CHJ|68|765966656165
4b6q|Tomáš Kalas|cz|B|68|664752546674
539h|Bryan Lasme|fr|LKI|67|906453622475
5rzy|Adrian Gantenbein|ch|DI|67|774859646071
1kib|Christian Gomis|sn|LGF|66|926552653168
4swu|Janik Bachmann|de|EFG|66|545759566280
1kav|Max Grüger|de|EF|65|574960626366
4z63|Anton Donkor|de|CH|64|826057645778
5nh7|Martin Wasinski|be|BED|64|642746586463
1kei|Dylan Leonard|au|B|63|623446536466
5xpv|Emil Højlund|dk|L|61|725748592867
1qbw|Johannes Siebeking|de|A|59|595655615955
1nog|Zaid Tchibara|tg|KGLI|58|655754602651
1re2|Luca Vozar|de|EFG|57|674853605254
>x2s|Estudiantes|ar
3wta|Fernando Muslera|uy|A|78|797471797980
4m5i|Guido Carrillo|ar|L|76|507765734579
5lef|Tiago Palacios|uy|IGKL|76|777173794756
4a2d|Leandro González Pirez|ar|B|75|675361657483
5ffr|Gabriel Neves|uy|EF|75|706473737369
5722|Edwuin Cetré|co|HJK|74|787169774369
5drw|Ezequiel Piovi|ar|EF|74|606673746971
5ngq|Eros Mancuso|ar|DCF|74|766567726675
5qhe|Gastón Benedetti|ar|CH|74|746168717071
5sa6|Santiago Núñez|ar|B|74|642951527484
1m4v|Joaquín Tobio Burgos|ar|HGJF|73|836670754760
32fl|José Sosa|ar|FGLE|73|426776736370
4m5e|Joaquín Correa|ar|LG|73|617274794061
4w2b|Alexis Castro|ar|FHEJ|73|737370746675
5ti0|Brian Aguirre|ar|JHIK|73|866366733360
5bed|Santiago Arzamendia|py|CHJ|72|816667726774
5hr3|Facundo Farías|ar|LGIF|72|857165773970
5j56|Eric Meza|ar|DI|72|926465736278
5r7y|Tomás Palacios|ar|B|72|703851517371
1lxd|Fabricio Pérez|ar|HIGJ|70|836560732768
4m61|Lucas Alario|ar|L|70|656859662873
5wgf|Baltasar Rodríguez|ar|FHJG|70|746470745448
5xlp|Fabricio Iacovich|ar|A|70|697067706970
4a2b|Ramiro Funes Mori|ar|B|69|415065626767
59dp|Adolfo Gaich|ar|L|67|636554652984
5nbh|Bautista Kociubinski|ar|FE|67|545967656661
1iju|Rodrigo Borzone|ar|A|64|646160636464
1j5v|Joaquín Pereyra|ar|C|62|705157605864
1q4n|Franco Domínguez|ar|LJ|57|765544591953
1lq4|Valente Pierani|ar|B|54|622432315561
>x2t|Al Khaleej|sa
3z2m|Joshua King|no|LHJ|78|787970773876
570m|Musa Barrow|gm|JHLG|78|848171783266
3y3r|Anthony Moris|lu|A|77|777481767777
4gz0|Omar Mascarell|gq|EFB|75|446370727371
4uzp|Angelo Fulgini|nc|FGE|75|727177776671
519u|Pedro Rebocho|pt|CH|74|825770736775
5mh7|Miguel Crespo|pt|FE|72|706470737277
5aln|Boubakar Kouyaté|ml|B|71|513650577178
4sjx|Saleh Al Amri|sa|HLJG|68|796563683467
4q2u|Mansour Hamzi|sa|EFIK|66|806460706168
4weo|Mohammed Khubrani|sa|B|66|462440446874
4y22|Saeed Al Hamsal|sa|DI|64|833650585771
4u2o|Abdullah Al Ammar|sa|CHJ|63|745160625766
50ly|Majed Kanabah|sa|FE|63|614761625765
4g9w|Abdullah Al Hafith|sa|B|62|333650446372
4h8l|Ahmed Asiri|sa|BDE|62|593044416169
4zj5|Marwan Al Haidari|sa|A|61|605855586064
5m28|Nawaf Al Saadi|sa|IKH|61|755254653249
4uit|Hamad Al Jayzani|sa|CD|59|704052575263
5bmc|Bader Monshi|sa|EF|59|624454605659
5dqr|Hussain Al Eissa|sa|HIJ|59|814951624356
1nd4|Ali Abdulrauof|sa|HGJ|56|644252564150
1n2r|Hussain Al Sultan|sa|LI|54|585237532053
5tat|Ali Al Shaefi|sa|CB|54|653345515049
1rk4|Abdoulie Mboge|gm|EF|52|533246494760
1sd5|Faisal Al Bakr|sa|FE|52|673948564651
5t1t|Mohammed Al Abdullah|sa|IGK|52|614351534244
1ovd|Mohammed Al Ghanem|sa|A|51|604756536045
>x2u|LA Galaxy|us
41by|*Marco Reus|de|GFE|78|538181795261
49zg|Sergi Roberto|es|EF|75|686379757355
4rag|Hirving Lozano|mx|JKHI|74|757471764149
57cw|Riqui Puig|es|FGL|74|587174805044
562y|Joseph Paintsil|gh|HLJG|73|916965763566
4r51|Erik Thommy|de|GKFI|72|756871735052
503c|Jakob Glesnes|no|B|72|525556617379
57hy|Klauss|br|L|72|647362663686
4zwx|Miki Yamane|jp|DI|70|746164706571
59gi|Kyogo Furuhashi|jp|L|70|836966724764
5am6|Justin Haak|us|BEF|68|564160646870
1i9r|Lucas Sanabria|uy|EF|67|635662666465
43vk|Maya Yoshida|jp|B|67|464154616574
5vaa|Carlos Emiro Garcés|co|BD|67|893547506674
579r|JT Marcinkowski|us|A|66|656567656565
5ato|John Nelson|us|CH|66|812748606162
5j5b|Julián Aude|ar|CF|66|724661726062
5554|Robert Taylor|fi|JHIK|65|716565674960
1ns2|Elijah Wynder|us|FGE|64|565360655459
5w7s|Novak Mićović|rs|A|64|636364636362
1nse|Harbor Miller|us|HJ|60|683656585451
5kxx|Isaiah Parente|us|FEGB|60|515361656138
1m1y|Rubén Ramos Jr|us|GF|58|594554593746
560z|Brady Scott|us|A|57|586054565859
5vmj|Chris Rindov|us|B|57|552529345967
1sav|Riley Dalgado|us|C|53|612834485054
>x2v|Racing Santander|es
42tq|Sergio Canales|es|IGHK|78|777680776370
5840|Iñigo Vicente|es|HGJF|77|797177774770
59uk|Andrés Martín|es|KI|77|847674773573
5aj4|Iván Martín|es|FEG|77|707178786963
5nm0|Agirrezabala|es|A|76|767577767675
45j6|Villalibre|es|L|74|707656703983
5vab|Gustavo Puerta|co|EF|74|636472746978
1lke|Jorge Salinas|es|CB|72|734968686973
5rpp|Mantilla|es|DE|71|802659626775
5s1z|Arana|es|L|70|706955703369
1lkw|Simon Eriksson|se|A|69|687067696870
1ls1|Maguette Gueye|sn|EF|69|535259626870
1r2c|Pedro Felipe|br|B|69|724956636771
1s4w|Giorgi Guliashvili|ge|L|69|737063703162
57mb|Manu Hernando|es|B|69|594250636974
5a5z|Pablo Ramón|es|B|69|604059626971
5y71|Facundo González|uy|B|69|453251486973
5fzp|Íñigo Sainz-Maza|es|EF|67|713658646376
1lmy|Yassir Zabiri|ma|L|66|726653692648
1q8j|Sergio Martínez|es|EF|64|594357586370
1m5u|Aitor Crespo|es|B|60|643850576064
1pqd|Laro Gómez|es|A|60|565956615662
1mcw|Diego Díaz|es|GF|59|595558603939
>x2w|Nacional|lib
48if|Sebastián Coates|uy|B|78|544949618279
54kn|Maximiliano Gómez|uy|L|75|587568683280
5p2e|Luciano Boggio|uy|FE|73|736771736569
4daw|Bruno Zuculini|ar|FE|72|557169727078
56zj|Camilo Cándido|uy|CJHF|72|846269686557
4bxl|Luis Mejía|pa|A|71|746463747469
4o25|Alexis Martín Arias|ar|A|71|706970727069
5qby|Maximiliano Silvera|uy|L|71|706961722769
5ks0|Lucas Rodríguez|uy|EF|69|716060686667
5m5h|Emiliano Ancheta|uy|DI|69|574256647371
5nz5|Baltasar Barcia|uy|IKFD|69|856264645773
4keg|Francisco Calvo|cr|BCHE|68|624458646776
5ei2|Agustín Rogel|uy|B|68|513348546871
5gh0|Nicolás Rodríguez|uy|DCF|68|645873686460
5pwi|Juan Cruz De Los Santos|uy|JKH|68|806558733358
5zzm|Tomás Verón Lupi|ar|KGIL|68|736661713752
5v5n|Santiago Silva|uy|FE|67|605463635364
5zgt|Tiziano Correa|uy|L|66|697053582565
1ni3|Paolo Calione|uy|BDE|64|582853496663
1qav|Agustín dos Santos|uy|FGE|64|635964615947
1s8d|Tomás Viera|uy|CB|64|683455606463
1v60|Benjamín Núñez|uy|CH|63|674958596059
1s8e|Rodrigo Martínez|uy|JKH|62|715562642459
1tq1|Pavel Núñez|uy|L|62|646249562968
1uep|Juan Ignacio García|uy|EF|61|545357575956
1t4d|Luciano González|uy|EF|60|674760635748
1tq3|Juan Felipe Bianchi|uy|A|58|615652586155
>x2x|RCD Mallorca|es2
4cd4|Sergi Darder|es|FGHE|78|697280796973
4wjp|Raíllo|es|B|78|353760618082
4pfl|Martin Valjent|sk|B|77|583659647883
56m8|Manu Morlanes|es|EF|75|646474737167
5jw9|Arnau Tenas|es|A|75|747081777474
5qrs|Pablo Torre|es|GFHE|75|716677764553
5y5u|Adri Fuentes|es|L|74|887263702980
5n19|Antoniu Roca|es|IHKJ|73|796468744261
4z0o|Toni Lato|es|CH|72|765669706860
5xxx|Adrián Liso|es|LHIG|72|837066734076
4t6e|Adam Buksa|pl|L|71|497356673276
5bzo|Mateu Morey|es|DCI|71|744666726760
5jur|Zito Luvumbo|ao|LIHK|71|866965764470
5p1g|Álex Sala|es|EF|71|626867697071
4cf0|Abdón Prats|es|LGF|70|597259683056
570h|Puigmal|es|IK|70|856466715755
5f59|Antonio Sánchez|es|IFDE|70|696570706574
5yt4|David López|es|B|70|583248536977
1pjb|Josep Cerdà|es|JH|68|766463693163
5lof|Lucas Bergström|fi|A|68|666865696667
35e0|Pichu Cuéllar|es|A|67|656764676566
5hzw|Daniel Luna|co|KIH|65|775760663342
5w7k|Justin Kalumba|fr|HCIJ|65|685163695055
1j97|Aboubaka Soumahoro|fr|BCF|64|622552576267
1lng|Jan Salas|es|FGE|62|555858635654
1u3f|Orejuela|es|C|61|663655555553
>x2y|Viking FK|no
4ece|Zlatko Tripić|no|IHKJ|78|847674765783
5g3i|Joe Bell|nz|EF|76|686573707181
4hiv|Kristoffer Haugen|no|CH|73|806067666874
59c8|Peter Buch Christiansen|dk|L|73|867160723676
5b62|Gianni Stensness|au|B|71|664259606881
5hv7|Henrik Falchener|no|B|71|684957606883
5icw|Henrik Heggheim|no|DI|71|785259626879
59w4|Kristoffer Askildsen|no|FE|70|666367686577
5tb5|Edvin Austbø|no|HJ|70|806462733461
5hvv|Jesper Daland|no|B|69|584050566976
4you|Nick D'Agostino|au|LIK|68|846561684380
5a46|Sondre Flem Bjørshol|no|DI|68|754560616370
5mto|Simen Kvia-Egeskog|no|FLG|68|796764716073
1iqs|Ruben Alte|no|HFJG|67|696162655867
1siy|Ľubomír Belko|sk|A|67|666564686666
51qk|Martin Ove Roseth|no|BCF|67|613255596668
57rn|Anders Bærtelsen|dk|B|67|674748616574
5f5a|Romano Postema|nl|L|67|726853634070
3zws|Arild Østbø|no|A|66|656364666564
4bs0|Veton Berisha|no|L|65|786559643774
5hk8|Herman Haugen|no|DKI|65|724454596071
1kmd|Jakob Segadal Hansen|no|FG|64|725958645470
1jrp|Tobias Moi|no|EF|63|765159646066
4lmi|Viljar Helland Vevatne|no|BCH|63|646156596170
5zg1|Vetle Auklend|no|C|63|794454595764
1kj2|Niklas Fuglestad|no|IK|62|865853632962
1nzp|Ola Visted|no|IFKE|61|705357625161
1v0q|Amin Cosic|is|JKH|59|755751622756
1t4s|Kelvin Frimpong|gh|HJ|58|765151592647
55ka|Erlend Jacobsen|no|A|58|595852605958
>x2z|Monterrey|mx
4h3d|Óliver Torres|es|FHGJ|78|687279806563
4ta6|Orbelín Pineda|mx|GF|78|817374827371
509q|Hugo Cuypers|be|L|78|757868714478
4eo0|Lucas Ocampos|ar|JLHG|76|757675775781
56nn|Diego Rossi|uy|GL|75|857370763457
5a53|Luca Orellano|ar|HIJK|73|927165783760
5gxe|Víctor Guzmán|mx|B|73|703549577580
451p|Jesús Corona|mx|KJGI|72|716374776661
4tgc|Jorge Rodríguez|ar|EFB|72|546161687180
5h2a|Fidel Ambríz|mx|EF|72|635062647067
1u5y|Iker Fimbres|mx|FEG|71|656670695958
4ll5|Stefan Medina|co|DB|71|704967677173
4xcf|Ricardo Chávez|mx|DI|71|733564706769
52ih|Gerardo Arteaga|mx|CH|71|825366746467
4k9k|Carlos Salcedo|mx|B|70|534250607073
4mut|Luis Cárdenas|mx|A|70|667068716672
4quu|Uroš Đurđević|me|L|70|787255653184
4sx3|Erick Aguirre|mx|CDFE|70|865866686373
5kad|Alonso Aceves|mx|CB|70|744357636961
4eu1|Esteban Andrada|ar|A|69|636480706370
55ws|Roberto de la Rosa|mx|LG|69|707152651972
5102|Luis Reyes|mx|CB|67|624870676649
1mq1|César Garza|mx|FE|60|585355626062
5j0m|César Ramos|mx|A|60|595860645961
1nt6|Sebastián Rodríguez|mx|FE|55|604452535249
>x30|Nashville SC|us
4i1x|Hany Mukhtar|de|GLFE|78|827477804462
4uoh|Cristian Espinoza|ar|IKGF|76|827073764865
50qx|Sam Surridge|gb-eng|L|76|647757702975
49bl|Andy Nájar|hn|DIBF|75|716372757466
5edd|Maxwell Woledzi|gh|B|73|683855597280
4r2p|Daniel Lovitz|us|CBH|70|745366636570
4uy9|Jeison Palacios|co|B|70|542552467074
5vf4|Elias Saad|tn|JHGL|70|746566743157
1lxa|Warren Madrigal|cr|JLH|69|737064684169
5f3u|Edvard Tagseth|no|EFC|69|796165696566
5lmh|Brian Schwake|us|A|69|706862697066
5m2b|Patrick Yazbek|au|EF|68|685463636474
4c13|Joe Willis|us|A|67|666564676666
4yxa|Alex Muyl|us|HIDC|67|785961666380
550m|Bryan Acosta|hn|FE|67|706567666578
5lev|Ahmed Qasem|iq|IHGK|66|726162673958
5k2k|Jack Maher|us|B|65|532447526669
5m2a|Josh Bauer|us|BD|63|553047486371
1nud|Matthew Corcoran|us|EF|62|614454585868
5mbk|Reed Baker-Whiting|us|CDHI|61|745755615663
1iud|Woobens Pacius|ht|L|59|625736552364
5vxl|Shakur Mohammed|gh|HGJ|57|765952582450
1nrr|Christopher Applewhite|us|B|56|563145445564
1u41|Charles-Emile Brunet|ca|EF|55|643451505351
1r3f|Jordan Knight|ca|CHDJ|54|794044494961
5n45|Thomas Williams|us|BC|54|543137455365
5uk7|Xavier Valdez|do|A|54|585354555852
1nii|Malachi Molina|jm|DKI|53|865240524745
5zts|Zidane Yáñez|cl|L|53|565540512348
>x31|Atlanta United|us
4l70|Aleksey Miranchuk|ru|GFIE|78|716977813160
4y81|Miguel Almirón|py|KIHJ|75|857169785763
4q0h|Junior Alonso|py|BC|74|705562637382
4lgk|Paulo Díaz|cl|B|73|705967687181
4t3w|Lucas Hoyos|ar|A|70|716967727166
5e0m|Enea Mihaj|al|B|70|614250527172
4n8a|Stian Gregersen|no|B|69|784452466683
52i9|Steven Alzate|co|EFB|69|666370746569
520d|Tristan Muyumba|fr|EF|68|725162706270
1lpc|Elías Báez|ar|CHJ|67|744857636265
4y8f|Fafà Picault|ht|JLH|67|826560703844
5w43|Mauricio Amaro|uy|EF|66|685958656562
55w9|Ronald Hernández|ve|DCBE|65|803857636167
5osa|Tomás Jacob|ar|DBE|65|753553616165
4urj|Sergio Santos|br|LG|64|826155643468
5vmp|Ajani Fortune|tt|FEG|62|725060604863
1ply|Cooper Sanchez|us|FE|61|664554605368
4zm9|Cayman Togashi|jp|LK|61|656045613266
5yvu|Luke Brennan|us|KI|59|645154654855
1mzq|Will Reilly|us|FEG|58|725357584963
1nsj|Jayden Hibbert|jm|A|58|556359575554
1lku|Matthew Edwards|us|DBCE|57|794548535462
1o7w|Dominik Chong-Qui|us|C|55|652738505156
1su1|Adrian Gill|us|FE|54|604353594846
1sui|Santiago Pita|us|GF|51|603651543646
>x32|Real Oviedo|es2
4q1r|Aarón Escandell|es|A|78|787773807875
4pmw|David Costas|es|B|74|674666717476
5me4|Ilyas Chaira|ma|JKHI|74|797369744063
4f4b|Juan Cruz|es|CBE|73|684064647369
5m9o|Carlos Domínguez|es|B|73|612856567472
5wy9|Alberto Reina|es|GEF|73|686973746770
4p4c|Dani Calvo|es|B|72|444653557379
56ph|Chris Ramos|es|L|72|806963713470
4qja|Carlos Fernández|es|LG|71|627362682673
53vl|Nacho Vidal|es|D|71|715967676766
5238|Jacobo González|es|JH|70|777269723353
5mjp|Aldasoro|es|EF|70|676565706771
5pda|Estanis Pedrola|es|HIJK|70|867064732653
1otx|Aisar|es|IKD|69|805963715958
5856|Luka Ilić|rs|GF|69|686669694665
1i8t|Pablo Sáenz|es|KI|68|846661693164
5ilw|Brandon Domingues|fr|HIGJ|68|746665693754
5pbo|Villahermosa|es|FG|68|666769696169
5xja|Youness Lachhab|ma|EF|66|545459606675
5iw5|Alexandru Ișfan|ro|LIKG|65|786457673465
5y25|Marco Esteban|es|B|64|653056596362
1khp|Miguel Narváez|es|A|63|646556626459
5zdx|Dieguito|es|FGI|62|696063665057
>VAL||es
4u4b|Guido Rodríguez|ar|EF|78|426271697873
4j2s|Stole Dimitrievski|mk|A|77|767673767676
4jc8|Gayà|es|CH|77|766174757471
4qse|Maffeo|ar|D|77|785870777473
4t5r|Luis Rioja|es|IHKJ|77|817374765358
57iw|Hugo Duro|es|L|77|737869745076
5nvy|Diego López|es|JILH|77|837472763762
5pl0|Javi Guerra|es|FEG|77|747375767475
4xwy|Mouctar Diakhaby|gn|B|76|593955597775
4y2q|Pepelu|es|FEB|76|647077747376
4yq3|Umar Sadiq|ng|L|76|807662713675
5bkm|Justin de Haas|nl|B|76|623746597581
52b8|Arnaut Danjuma|nl|JLH|75|837571764468
52lt|Filip Ugrinić|ch|FEG|75|767375757085
5p1a|César Tárrega|es|B|75|604560667580
56bb|Dani Raba|es|KLGI|74|707274734464
5b5d|André Almeida|pt|GHLF|74|686775766763
5n8k|Copete|es|B|74|543356607572
5g6n|Aliou Dieng|ml|EF|73|745563697080
4crt|Dimitri Foulquier|fr|DBE|72|725965667074
1v17|Ryunosuke Sato|jp|HIFJ|71|726267723854
5koi|Jesús Vázquez|es|CH|71|765066676865
4sul|Sergi Canós|es|HJI|68|686868695871
1lpd|Iker Córdoba|es|B|65|544051566571
563f|Cristian Rivero|es|A|65|656263666562
5p9r|Rubén Iranzo|es|BD|64|604657556465
5wg5|Alberto Marí|es|LG|64|416654622763
5zy4|David Otorbi|es|KIH|64|725659663164
1q97|Aimar Blázquez|es|L|62|556349602262
>VAL||wes
1l30|Danielle Marcano|us|ILK|73|655970722655
59s7|Camila Sáez|cl|BC|73|543651547377
5txz|Pauleta Sancho|es|CJ|73|756569707169
5u07|Yasmin Mrabet|ma|FE|73|716266717175
1ju4|Carol Marín|es|FE|72|786772756171
5rpu|Alice Pinguet|fr|A|72|707070757069
5tys|Wifi|es|L|72|737161713958
5tzr|Tere Morató|ad|L|69|666863694161
5u2v|Rebecca Elloh|ci|JKH|69|646967705158
4weq|Débora|es|D|68|705566696461
5uut|Amanda Mbadi|ng|EF|68|684961706468
5u34|Jana Xin|es|A|66|656365696570
5u0v|Lena Pérez|es|B|65|544561666861
5ucy|Sara Tamarit|es|DFE|65|564164636368
5tx8|Nazareth Martin|es|B|64|344061576374
1kum|Andrea Recio|es|ID|63|685660635357
>x33|Al Faisaly|sa
4us3|Andrei Girotto|br|B|78|476568687880
4o45|Théo Bongonda|cd|IHK|73|787169773358
4i08|Pacheco|es|A|72|727268717272
4nx0|Abdoulaye Seck|sn|B|72|744855576887
4sgm|Alexandre Mendy|gw|L|70|726952652584
4yci|Christian Bassogog|cm|IKLG|69|896658723874
5b75|Jaime Seoane|es|FGEB|69|717271736269
5euj|Ibrahima Ndiaye|sn|LIHG|68|906561734960
4nzh|Raphael Silva|br|B|66|383438406874
59dq|Ahmed Abdu|sa|L|64|556549612965
4i6e|Mohammed Jahfali|sa|B|63|553648446268
4r0w|Yaseen Barnawi|sa|DI|62|713852575871
56oy|Yousef Al Mozairib|sa|LJH|61|725949634262
56wh|Jaber Issa|sa|EF|60|414252515964
5wmh|Eid Al Muwallad|sa|EF|60|654052555966
59fa|Abdullah Al Mogren|sa|GLHF|59|685457623460
5fcx|Ahmad Al Mohaimeed|sa|DFE|59|593450525966
1upu|Abdullah Subayt|sa|B|58|682538366259
4iql|Abdulrahman Al Shereaf|sa|FGE|58|565661555264
5f87|Mohammed Al Shanqeeti|sa|CH|57|663044525456
5f9p|Mohammed Al Hassawi|sa|A|57|575551585755
5y40|Ayman Fallatah|sa|EFG|57|644753635363
1vgq|André-Jordy Ella|ga|JH|56|665149602547
5x1u|Mohammed Al Aqeel|sa|FLGE|56|614655575356
1ucu|Mishal Haddad|sa|B|53|602232325657
1vga|Fawaz Rabie|sa|BD|52|602329305458
1vg9|Khalid Al Harbi|sa|DB|51|602832455153
1uct|Abdulelah Nassief|sa|A|50|534950495347
>x34|Club América|mx
4utv|Alejandro Zendejas|us|KJGI|78|837375825263
50w7|Raphael Veiga|br|GF|77|788076784464
5f9h|Brian Rodríguez|uy|JLHG|77|857171793356
5eg8|Israel Reyes|mx|DBE|76|826566707677
5fex|Sebastián Cáceres|uy|B|75|604154617878
4v9t|Cristian Borja|co|CBH|74|865569736874
4zim|Luis Ángel Malagón|mx|A|74|747370767477
51qp|Erick Sánchez|mx|FGEL|74|757374717072
5g1z|Ramón Juárez|mx|B|73|643546487477
4pna|Miguel Borja|co|L|72|727267694175
5f80|Kevin Álvarez|mx|D|72|854965666769
4syf|Henry Martín|mx|L|71|717162673870
5ae1|Alexis Gutiérrez|mx|FHIE|71|746469736465
3zle|Rodolfo Cota|mx|A|70|676865706772
4tyn|Víctor Dávila|cl|LG|69|726964723265
54w1|Alan Cervantes|mx|EF|69|575262646676
1u4m|Raúl Zúñiga|co|L|68|567051642662
1u74|Franco Rossano|mx|CJH|68|723963636466
5az9|Edwin Cerrillo|us|EF|68|634760656370
5jwt|Fernando Tapia|mx|A|68|707164727064
5k3x|Isaías Violante|mx|KJIH|68|796465715661
1u4o|Patricio Salas|mx|LG|67|686746612868
5ota|Emilio Lara|mx|DB|67|822951566768
5vlj|Óscar Perea|co|HJ|67|815659732762
5tgy|Dagoberto Espinoza|mx|DIK|66|725265695957
1u4n|Miguel Vázquez|mx|B|65|593442476670
5iz0|Santiago Naveda|mx|FE|64|715862666265
5xn4|Esteban Lozano|mx|L|64|726346593271
>x35|FC Fleury 91|wfr
4vfh|Annaïg Butel|fr|B|78|604264618177
1l5v|Lucie Calba|fr|LJGH|77|787771802749
5p49|Charlotte Fernandes|fr|DCIH|77|815568727472
5p5j|Léna Goetsch|fr|DI|77|804666677576
5p80|Cindy Caputo|fr|HLJG|77|847572784568
5ra8|Laurie Cance|fr|GFLE|77|807472795478
59y9|Emelyne Laurent|fr|ILKG|76|807369794744
5a94|Falone Meffometou|cm|BC|76|655667727878
5p4g|Cyrielle Blanc|fr|FE|75|556569726977
5t2u|Aude Bizet|fr|B|75|353653647670
5ogi|Katriina Talaslahti|fi|A|74|737170777374
5oh6|Louna Ribadeira|fr|LG|72|747164753563
5qsg|Shana Chossenotte|fr|IKD|70|826663723657
1sgm|Sarah Sundahl|dk|FE|68|596665685662
5sri|Chloé N'Gazi|dz|A|68|696666706964
1pdi|Aleksandra Gajić|rs|B|67|352447517066
1pid|Lourdjina Étienne|ht|L|65|686050672369
1r69|Salima Sidi Moussa|dz|GF|63|705057654950
1q39|Amira Benaïssa|dz|A|60|576157615758
1qu2|Naomi Ekwalla|fr|HJ|60|675755612752
1q3c|Clara Hoarau|au|FE|59|614453614557
1tbm|Tania Marques|fr|FE|59|674456625151
>x36|Celtic|sc
4w26|Cameron Carter-Vickers|us|B|78|773359717784
5hm3|Alistair Johnston|ca|DI|78|825973727380
4ivp|Callum McGregor|gb-sct|EF|77|747575797177
4urf|Kieran Tierney|gb-sct|CBH|77|766175757572
50zu|Jota|pt|JKHI|76|837272803757
57zy|Benjamin Nygren|se|FGKE|75|737576736373
5akv|Liam Scales|ie|B|75|665666647483
51wr|Auston Trusty|us|B|74|764756607282
57nn|Kasper Høgh|dk|L|74|827257693383
5hby|Reo Hatate|jp|FG|74|707374746468
49ds|Alex Oxlade-Chamberlain|gb-eng|FEHG|73|717373756769
59pq|Haissem Hassan|eg|KI|73|916164802657
5kx9|Yang Hyun Jun|kr|KJIH|73|827069744069
4at2|James Forrest|gb-sct|KI|72|746969724952
5htr|Sebastian Tounekti|tn|JH|72|836566752462
5mkd|Luke McCowan|gb-sct|FGE|72|747272736366
5pla|Mika Baur|de|FJEH|72|765868755852
5jsg|Viljami Sinisalo|fi|A|71|716969737169
1r24|Camilo Durán|co|JKLH|70|776765703767
50m0|Anthony Ralston|gb-sct|DBI|70|765968686478
5igo|Michel Ange Balikwisha|cd|JH|70|816867715365
5lcn|Johnny Kenny|ie|LG|70|826954663371
1mql|Colby Donovan|gb-sct|DBI|68|734861646469
5nd5|Dane Murray|gb-sct|B|67|643456596859
1p7y|Callum Osmand|gb-eng|L|65|766650642355
5ihh|Ross Doohan|gb-sct|A|61|615857626160
>x37|Gimnasia Mendoza|ar
4wk3|Matías Vargas|ar|HLGJ|78|877371804068
401z|Ezequiel Muñoz|ar|B|72|373147537466
5v8k|Ulises Sánchez|ar|IFHK|72|766572715960
4m36|César Rigamonti|ar|A|71|706968717071
5yu8|Facundo Lencioni|ar|HCFJ|70|755965714164
5ujd|Santiago Rodríguez|ar|LG|69|727064713266
5wg8|Tomás O'Connor|ar|FEG|69|565366725556
1inu|Ignacio Sabatini|ar|KJI|67|705268694157
5a8i|Tomás Ortíz|ar|GFE|67|786065715861
5gkk|Blas Armoa|py|IKL|67|796162672356
5se3|Ismael Cortez|ar|D|67|703250606564
58xf|Germán Guiffrey|ar|BC|66|693645576672
5h3v|Juan José Franco|py|DI|66|545461656462
52zr|Imanol González|ar|B|65|462938386570
1ik8|Agustín Módica|it|L|64|586746602660
5lnp|Luciano Cingolani|ar|IK|64|806156672842
1j3g|Lautaro Carrera|ar|B|62|472838376467
4vup|Brian Andrada|ar|HILJ|60|825654652339
504g|Fermín Antonini|ar|FE|60|565363613562
5ygs|Franco Saavedra|ar|C|60|644657585765
1ik4|Esteban Fernández|ar|GFI|59|615657674039
1j4t|Julián Ceballos|ar|IGHD|58|714756613840
1oha|Valentino Simoni|ar|L|55|545440482563
1sdt|Diego Mondino|ar|B|55|612739375751
1sds|Nahuel Barboza|ar|FE|54|674455514456
1sdw|Luciano Paredes|ar|D|54|623542505257
1sdu|Matías Recalde|ar|C|52|512531525355
1sdv|Lautaro Petruchi|ar|A|52|565049465654
>x38|Alavés|es
516y|Toni Martínez|es|L|78|758062723179
5m5f|Antonio Blanco|es|EF|78|495974737668
4rbt|Lucas Boyé|ar|LG|77|697667785481
4rnk|Sivera|es|A|77|777677807776
55x5|Nahuel Tenaglia|ar|BD|77|694465747879
4idz|Jonny|es|DCBI|76|725372747669
4ebs|Denis Suárez|es|FHEJ|74|637077756457
4zvd|Aleñá|es|HFIC|74|676974745864
55je|Ander Guevara|es|EF|74|416370717170
5904|Carlos Protesoni|uy|EFB|73|654966697271
5nts|Pablo Ibáñez|es|FE|73|696470736867
5qjl|Nicolás Valentini|ar|B|73|693559627573
5sz6|Abde Rebbach|dz|JHC|73|797169755571
1n8g|Ángel Pérez|es|IDHK|72|886363726771
5jmy|Miguel Rodríguez|es|KI|72|816767735566
5yib|Yusi|ma|CH|70|794563696659
1r3k|Ville Koski|fi|BE|68|602848486969
5fds|Adrián Rodríguez|ar|A|68|756050757562
1p3m|Mikel Rodríguez|es|FE|67|716267705364
4r0n|Mariano|do|L|67|646960664362
5osd|Owono|gq|A|67|686766666865
1i5j|Aitor Mañas|es|L|64|566447613057
5j3t|Hugo Novoa|es|ID|64|796059675054
5yte|Selu Diallo|gn|FEG|64|776161685978
1rwx|Xanet Oláiz|es|BC|63|633544486463
5qra|Tomás Mendes|es|FE|62|625454635064
1r2j|Carlos Ballestero|es|DCB|61|753646585968
>x38|Alavés|wes
5xsh|Andrea Gómez|es|LGHF|77|747672784670
5qp9|Juliette Vidal|fr|EFCH|72|645260667274
1nhl|Kim Shin Ji|kr|FE|71|676365675562
5tx5|Almudena Rivero|es|GF|71|606970714659
5xl5|Elene Viles|es|DC|70|525468667251
5u0d|Laia Parera|es|DCB|69|674158637073
5utv|Hanane Aït El Haj|ma|DI|69|675162666860
5vcn|Sofía Fuente|es|A|68|617067666170
5wwm|Somea Položen|ba|A|68|676967666765
5zqk|Amaya Garcia|es|B|62|674049486261
1qdz|Sarah Brasero|gb-eng|GF|61|645757623747
>x39|Lanús|ar
51or|Marcelino Moreno|ar|GL|78|877375815367
4rma|Nahuel Losada|ar|A|76|777472767776
4p46|Ramiro Carrera|ar|HFEC|75|817273726478
43cs|Eduardo Salvio|ar|IHKJ|74|727270785466
4lpq|Carlos Izquierdoz|ar|B|74|405856527482
5lla|Sasha Marcich|ar|C|74|815059717275
5huf|Franco Petroli|ar|A|73|717171747174
52go|Agustín Cardozo|ar|EFB|72|685666716874
5fee|José Canale|py|B|72|643249517275
53w0|Matías Sepúlveda|cl|IGKF|70|746471696565
5nyb|Felipe Peña Biafore|ar|EFB|70|695867647168
5r4f|Ronaldo Dejesús|py|B|70|553849487165
5ukv|Franco Watson|ar|GF|70|726268685556
5w2y|Allan Wlk|py|L|70|747149632165
4laq|Raúl Loaiza|co|EF|69|444663636871
52yq|Tomás Guidara|ar|DIK|69|824161676275
5hfl|Gonzalo Pérez|uy|DEB|69|653860517271
5yuu|Dylan Aquino|ar|HJ|69|825864713543
5l1u|Lucas Besozzi|ar|HICD|68|716363692754
1lqg|Agustín Medina|ar|EF|67|674959636369
5gwt|Nicolás Morgantini|ar|DCIH|65|715061656160
1ta1|Yoshan Valois|co|L|63|546850572457
1icf|Nicólas Claa|ar|A|59|615958626159
1jwx|Octavio Ontivero|ar|C|59|653653605750
1lqi|Mariano Gerez|ar|EF|56|603146595445
1o8s|Facundo Sánchez|ar|FE|55|634848595557
>x3a|Columbus Crew|us
5220|Brais Méndez|es|FGL|78|687879796672
4j93|André Gomes|pt|EF|73|416573727069
4u04|Eric Bailly|ci|B|73|634259657370
53ut|Dániel Gazdag|hu|GLF|73|777166735473
59pb|Dylan Chambost|fr|FGE|72|636572715968
4ged|Josef Martínez|ve|L|71|787260692364
5pjq|Sean Zawadzki|us|BFE|71|735061666977
4jw1|Steven Moreira|cv|BDI|70|733367707074
5jfc|Lautaro Giaccone|ar|IHJK|70|736567733548
56xj|Malte Amundsen|dk|BCH|69|744764666874
59wa|Andrés Herrera|ar|DIFK|69|846362696470
5hxw|Gonzalo Tapia|cl|LK|69|796860713466
5pjp|Patrick Schulte|us|A|69|696571696970
4fbp|Rudy Camacho|fr|B|68|384661576877
53dq|Brooks Lennon|us|DIK|68|716271666169
574j|Wessam Abou Ali|ps|LJ|67|766753683067
5sys|Mohamed Farsi|dz|IDK|67|735364706353
1i4r|Taha Habroune|us|GFE|65|665361665067
4k6u|Jamal Thiaré|sn|L|65|836351672371
5tdx|Sekou Tidiany Bangoura|gn|EF|63|635659665664
5afo|Amar Sejdič|us|FGE|61|475761635864
5qjo|Nicholas Hagen|gt|A|61|606060616062
4fdh|Evan Bush|us|A|60|606059606061
1o5t|Cesar Ruvalcaba|us|B|56|623343475467
1p4f|Tristan Brown|us|CH|55|764547565153
1pmc|Owen Presthus|us|C|55|612740485253
1j5l|Cole Mrowka|us|GF|53|543654573947
1pmd|Luke Pruter|us|A|53|515155575150
1pmf|Chase Adams|us|L|53|585535521841
1nt7|Stanislav Lapkes|by|A|49|485057494851
>x3b|Club Tigres|mx
5223|Juan Brunetta|ar|GJLF|78|717582755064
3sif|Nahuel Guzmán|ar|A|76|737571757380
53mz|Diego Lainez|mx|KGIF|76|866769815055
55jr|Fernando Gorriarán|uy|EF|76|746974767371
1u9x|Joaquim|br|B|74|665564577479
54ze|Jesús Angulo|mx|BC|73|805061687379
5a1j|Ozziel Herrera|mx|JKLH|73|906763763266
5hjg|Rômulo|br|EBF|73|654862617379
4szt|Rodrigo Aguirre|uy|LKJ|72|787458682368
53c4|Alan Franco|ar|B|72|593456667178
5elb|Jesús Garza|mx|DCI|71|755259667050
5ked|Marcelo Flores|ca|JGKH|71|826265773456
1u5t|Diego Sánchez|mx|JKHI|69|746564753843
4ibq|Juan Pablo Vigón|mx|FE|69|616270667071
5kiq|César Araújo|uy|EFG|69|655356636371
52jv|Marco Farfán|us|CHBE|68|714857666467
5908|Vladimir Loroña|mx|DC|68|753758646473
3t1x|Felipe Rodríguez|mx|A|67|636670656371
4ux5|Mauro Lainez|mx|HJ|67|775963685468
4xc7|Osvaldo Rodríguez|mx|C|67|685559666664
1u5u|Francisco Reyes|mx|CB|65|723549566570
1u5v|Rafael Guerrero|mx|B|65|604244506565
1u5w|Fernando Ordóñez|mx|CH|61|653651535964
5qmy|Antonio Carrera|us|A|59|585654615858
>x3c|Ipswich|en
52mz|Saša Lukić|rs|EF|78|756576737579
5a29|Daizen Maeda|jp|HJLG|78|927770766477
5h3e|Julio César Enciso|py|GL|78|787472833353
50zt|Florentino|pt|EF|77|485368727874
580r|Kjell Scherpen|nl|A|76|787271787875
5lnc|Jaden Philogene|gb-eng|HIJK|76|847371794166
4yq9|Issa Diop|ma|B|75|573755577578
51n1|Dara O'Shea|ie|B|75|693356587579
54os|Azor Matusiwa|nl|EF|75|575367697379
57fg|Jack Clarke|gb-eng|HJ|75|787370784263
5acd|Leif Davis|gb-eng|CH|75|795476737072
5qjk|Abdul Fatawu|gh|IK|75|847472784767
1n9f|Emersonn|br|L|74|817261763073
51oi|Cédric Kipré|ci|B|74|683650557287
5btm|Jacob Greaves|gb-eng|BC|74|664063647478
1m46|Abdoul Ouattara|ci|IFDE|73|765969744764
4fdt|Christian Walton|gb-eng|A|73|747272737472
4sqt|Darnell Furlong|gb-eng|DI|73|734561706978
5hkj|Marcelino Núñez|cl|GEF|73|627174746470
50fv|Jack Taylor|ie|EFG|72|696868706974
5dj4|Anis Mehmeti|al|GHFJ|72|767068745466
4koa|Chuba Akpom|gb-eng|LG|71|747059703173
4srp|Alex Palmer|gb-eng|A|71|727070717270
5p3d|Kasey McAteer|ie|IKGF|71|816766715464
1iva|Sindre Walle Egeli|no|IK|70|846262712564
4y8t|Chiedozie Ogbene|ie|IK|70|896364706370
5t7y|Kayne van Oevelen|nl|A|69|696574686969
5nuw|Cameron Humphreys|gb-eng|GFE|67|676266686064
5n80|Ali Al Hamadi|iq|L|65|806447631874
3pwd|David Button|gb-eng|A|62|626059616261
>x3d|Club Guadalajara|mx
52wj|Roberto Alvarado|mx|IHGK|78|817078756568
1kkt|Raúl Rangel|mx|A|77|757475797578
57if|Luis Romo|mx|EFB|76|686671677182
57e0|Efraín Álvarez|mx|GKJL|74|686873792545
58zo|Kevin Castañeda|mx|GLF|74|707471733666
5ldk|Brian Gutiérrez|mx|GHFJ|74|686572734263
1u4r|Diego Campillo|mx|BEF|73|673967607475
5hlu|Richard Ledezma|mx|DFIE|73|806172746663
5k7m|Bryan González|mx|CHJ|73|906164736471
4a2x|Ángel Sepúlveda|mx|L|72|677466714270
4qux|Omar Govea|mx|FGE|71|596072706766
5n48|Daniel Aguirre|us|BE|71|664459657367
1u4s|Santiago Sandoval|mx|GL|70|766363754247
4q35|Óscar Whalley|es|A|70|716672717167
5ioh|Jordan Carrillo|mx|HFIJ|70|736668743447
5nf2|José Castillo|mx|BDC|70|693755587268
4kp0|Rubén González|mx|EF|69|474864676668
1u4t|Miguel Gómez|mx|DI|67|693756626465
1u4u|Hugo Camberos|mx|KJIH|67|726265713750
58yw|Miguel Tapias|mx|BCE|67|683750526868
53ix|Ricardo Marín|mx|L|66|646852612358
5kvv|Luis Rey|mx|BE|65|563446456568
1u4y|Eduardo García|mx|A|63|646061666461
5hk7|Jonathan Pérez|mx|IHKJ|60|825151652941
>x3e|Frosinone|it
54yd|*Romano Schmid|at|GHFJ|78|816678835658
4w6o|Florian Grillitsch|at|FBE|77|596175747372
4jgw|Kevin Akpoguma|ng|BD|73|744859697374
5e9l|Giacomo Calò|it|EF|73|705672736677
53dx|Alessio Zerbin|it|IHDC|72|726770736964
5xlz|Sebastiano Desplanches|it|A|72|746970747470
5zyd|Farès Ghedjemis|dz|KI|72|777066733353
1lig|Gabriele Bracaglia|it|CBH|70|694154577073
5rdb|Ilias Koutsoupias|gr|FG|70|646266696373
5rpa|Antonio Raimondo|it|L|70|687060713269
5sds|Ilario Monterisi|it|B|70|493350516978
5spy|Anthony Oyono|ga|DI|70|733859656668
1i4z|Luis Hasa|al|FE|69|756365745655
1li0|Gabriele Calvani|it|B|69|583449537074
5phc|Giorgio Cittadini|it|B|69|403044507067
5xae|Giorgi Kvernadze|ge|JH|69|806564703567
5xg8|Anouar El Azzouzi|ma|EF|69|634561646477
5xit|Lorenzo Palmisani|it|A|69|666666706669
1lid|Matteo Cichella|it|FE|68|575965696154
5evx|Aleksa Terzić|rs|CH|68|784662676464
5sfn|Niccolò Corrado|it|CH|68|715066696551
5vkl|Francesco Gelli|it|FG|68|606066735448
5xc5|Patrizio Masini|it|EF|68|625662676754
5fb4|Ben Lhassine Kone|ci|FE|67|806265726062
1lc0|Jérémy Oyono|ga|DI|65|694455616361
4tn1|Matteo Pisseri|it|A|65|646667636465
5ygo|Omar Fayed|eg|B|65|523450576570
5yry|Seydou Fini|it|IK|65|805756683164
5r5e|Sergio Kalaj|al|B|62|472743426168
1m7t|Kevin Barcella|it|FE|61|655560644353
5rpb|Wisdom Amey|it|B|61|573543485969
1mg1|Filippo Grosso|it|FG|59|585759614948
>x3f|Charlotte FC|us
56pt|Pep Biel|es|GLIF|78|707477794863
4mys|Allan Saint-Maximin|fr|JH|76|896969832967
5pgq|Kristijan Kahlina|hr|A|75|777373747774
421s|Ashley Westwood|gb-eng|EF|73|546475666874
48z9|Tim Ream|us|BC|73|454469607475
4f0m|Harry Toffolo|gb-eng|CH|71|675367666967
5e3f|David Schnegg|at|CHJ|70|745565676575
5n81|Liel Abada|il|IHKJ|70|876763704159
1m3j|Idan Toklomati|il|L|69|846451652673
4wzn|Luca de la Torre|us|FG|69|646170716259
4chq|Nathan Byrne|gb-eng|DCIH|68|775064686376
5gue|Henry Kessler|us|B|68|412747596673
53kw|Brandt Bronico|us|FGE|67|675964676574
5a1n|Djibril Diani|fr|EF|67|634557616378
5vty|Andrew Privett|us|B|65|633254576671
1svz|Morrison Agyemang|gh|B|63|604045405976
5mns|Archie Goodwin|au|L|63|766250643265
4yx2|Tyler Miller|us|A|60|595960605960
1jon|Tyger Smalls|gb-eng|JILH|57|595557572641
5vy6|Nimfasha Berchimas|us|JH|56|754653582647
1oc9|Mikah Thomas|us|CB|55|722839495564
1r39|Baye Coulibaly|ml|FE|54|613853525265
5w4e|Isaac Walker|us|A|54|585454555853
5w74|Jack Neeley|us|BD|54|552534375658
1t3t|Aron John|us|FE|53|644254534647
>x3g|Udinese|it
56wu|Oumar Solet|fr|B|78|844362687781
4w71|Mërgim Vojvoda|xk|DI|76|625476767567
4ytb|Keinan Davis|gb-eng|L|76|797656754068
53oz|Nicolò Zaniolo|it|LG|76|747773754775
5iiw|Maduka Okoye|ng|A|76|757672787574
4lmq|Jesper Karlström|se|EF|75|686072717178
57ox|Jurgen Ekkelenkamp|nl|FG|75|676974746675
42us|Christian Kabasele|be|B|73|455051587477
4sqi|Sandi Lovrič|si|FE|73|546474736659
4q2t|Hassane Kamara|ci|CH|72|786267746660
4xg5|Jakub Piotrowski|pl|FE|72|666569726874
5634|Giorgi Chakvetadze|ge|HGJL|72|746871754164
5rao|Alessandro Zanoli|it|DI|72|785464706967
5tgz|Nicolò Bertola|it|B|72|643347527373
5ya4|Unai Gómez|es|GHFJ|72|766871704672
5jjr|Oier Zarraga|es|FE|71|656171746457
5vmm|Rui Modesto|ao|DI|70|895963716265
5wle|Lennon Miller|gb-sct|FE|70|786470706462
55yn|Enzo Ebosse|cm|B|69|443554617067
5o3h|James Abankwah|ie|BD|69|693552626870
1i7g|Saba Goglichidze|ge|B|68|532544506971
1myj|!Idrissa Gueye|sn|L|68|626849682454
5agg|Vakoun Issouf Bayo|ci|L|68|746854672567
1jt0|Matteo Palma|de|B|67|602942496770
1q0s|Branimir Mlačić|hr|B|65|534853546367
3h89|Daniele Padelli|it|A|65|626556626270
5wov|Juan David Arizala|co|ID|63|845251652545
>x3h|Dynamo Kyiv|ua
58k6|Mykola Shaparenko|ua|FGE|78|797179796871
58k5|Vitalii Buialskii|ua|GFE|76|747174786755
57p4|Oleksandr Pikhalyonok|ua|FGE|75|667077726465
5958|Denys Popov|ua|BDE|75|654255647578
5y2n|Volodymyr Brazhko|ua|EFB|75|706871707275
4i54|Tomasz Kędziora|pl|DBC|74|764565667475
46ay|Andriy Yarmolenko|ua|ILJK|73|607674744271
5jb8|Oleksandr Tymchyk|ua|DBC|72|864564696860
5ptv|Vladyslav Dubinchak|ua|CHJ|71|754669706859
1iu2|Matviy Ponomarenko|ua|LKJ|70|717154682666
1j1e|Taras Mykhavko|ua|B|70|673959607069
5f1x|Ruslan Neshcheret|ua|A|70|736867737367
5vz8|Vladyslav Kabaiev|ua|HGKJ|70|776064753350
5vza|Nazar Voloshyn|ua|HIGJ|70|826566712955
1k2l|Maksym Bragaru|ua|HCJ|69|705563736164
1luq|Eduardo Guerrero|pa|L|69|756865732166
5tiu|Kostyantyn Vivcharenko|ua|CBH|69|724867686567
5tnu|Oleksiy Sych|ua|DI|69|764866676469
1l5h|Mykola Mykhailenko|ua|FEB|68|676067696467
5ifm|Oleksandr Syrota|ua|B|68|692748486971
5tnc|Vladislav Blănuță|ro|L|68|706448642675
5y2q|Kristian Bilovar|ua|BED|68|683753566869
1kee|Valentyn Rubchynskyi|ua|FGE|67|735467715957
5vzd|Maksym Diachuk|ua|B|67|643256586670
59ck|Vladyslav Supriaha|ua|L|66|786552681947
5e5p|Justin Lonwijk|sr|FIEK|66|706263656175
1r2y|Shola Ogundana|ng|JH|65|766663653569
5yml|Ángel Torres|co|KJIH|65|836461664170
5yy1|Aliou Thiaré|sn|B|64|583441516274
1rn7|Bohdan Redushko|ua|JHF|62|695961644153
1tzt|Pierre Mounguengue|fr|L|62|706353662248
5vzb|Reshat Ramadani|mk|EF|62|613653545965
1jh2|Oleksiy Gusev|ua|D|61|705453595761
1jh3|Roman Salenko|ua|FGE|61|665762615762
1q0t|Vyacheslav Surkis|ua|A|59|605560626059
1vlh|Maksym Korobov|ua|D|53|612630515258
1vlo|Vladyslav Zakharchenko|ua|B|53|622731375364
>x3i|Feyenoord|nl
5aga|Tsuyoshi Watanabe|jp|B|78|743953617978
5eki|Ayase Ueda|jp|L|78|747862733073
1ikm|Anis Hadj Moussa|dz|KI|77|797469843161
58u0|Sem Steijn|nl|GFE|77|678274764370
5mbx|Luciano Valente|nl|FGE|77|716778796275
5l0p|Jordan Bos|au|CJH|76|906568756980
5neb|Oussama Targhalline|ma|EF|76|646472767468
5tb6|Givairo Read|nl|DI|76|795670737175
58yh|Charles Vanhoutte|be|EF|75|526573717278
5pdc|Mika Mármol|es|BC|75|855566737479
4v1h|Jeremiah St. Juste|nl|B|74|895765717474
550i|Jakub Moder|pl|FGE|74|557074726777
5y3v|Gjivai Zechiël|nl|FEB|74|756768756971
5132|Jordan Lotomba|ch|DCF|73|714865717269
5hlt|Javi López|es|CH|73|734567707069
5iou|Gijs Smal|nl|CFEH|73|686175706970
5nj1|Thomas Beelen|nl|B|73|774363687278
4uw6|Bart Nieuwkoop|nl|DKI|72|706271707073
5j0g|Casper Tengstedt|dk|L|72|727263693661
5mrq|Mats Deijl|nl|DI|72|685862667076
5mvn|*Tjark Ernst|de|A|72|777362767769
5f5v|Luka Ivanušec|hr|GHFJ|71|586970775771
5plh|Gonçalo Borges|pt|KJIH|71|835862742958
1p7u|Gaoussou Diarra|ml|JKH|70|836962722958
5tuz|Nacho Ferri|es|L|70|687054682978
5lw4|Neraysho Kasanwirjo|nl|BDE|68|754254586974
1nxc|Thijs Kraaijeveld|nl|EBF|67|595261656959
1ngi|Stéphano Carrillo|mx|L|66|686459623576
1np1|Tobias van den Elshout|nl|JGFH|66|676064694764
1rj1|Shaqueel van Persie|nl|LKI|65|696553682356
4wsa|Liam Bossin|ie|A|65|666361656662
1tnf|Jivayno Zinhagel|nl|JH|59|885452593044
5yg8|Mannou Berger|nl|A|59|605753646057
1w42|Tijme Wessels|nl|BC|58|693442516057
>x3j|Peñarol|lib
5f5z|Leonardo Fernández|uy|GF|78|778079764060
41fo|Abel Hernández|uy|L|73|727465703163
5ghp|Matías Arezo|uy|L|73|677562724465
5fvb|Washington Aguerre|uy|A|72|696868756970
4kns|Diego Laxalt|uy|CH|71|766268726666
5fff|Jesús Trindade|uy|EF|71|724770646874
5fg8|Nicolás Fernández|uy|FEG|71|806270736480
5vge|Lucas Ferreira|uy|B|71|605154557178
5w5h|Nahuel Herrera|uy|B|71|673846477471
5y4t|Luis Miguel Angulo|co|HIJK|71|756668743049
4t31|Javier Cabrera|uy|IKHD|70|746668704968
4v9u|Sebastián Britos|uy|A|70|667558666678
4wkm|Eric Remedi|ar|EF|70|445160616980
4wwm|Mauricio Lemos|uy|BE|70|605463687072
52e6|Maximiliano Olivera|uy|C|70|605868627069
5oc4|Facundo Batista|uy|L|70|657356652360
1p4v|Leandro Umpiérrez|uy|IFK|68|756463683362
5u6y|Eduardo Darias|uy|FIHE|68|766165726075
5v6z|!Lucas Hernández|uy|CH|68|515468656965
5v5p|Franco González|uy|GHF|67|806264713657
1ig3|Andrés Madruga|uy|B|64|552843396569
1t97|Kevin Rodríguez|uy|D|64|672854575953
1q1n|Stiven Muhlethaler|uy|KI|63|695960644248
1um3|Brian Barboza|uy|B|63|652844406857
1um2|Facundo Álvez|uy|B|62|632443366173
1kgg|Tomás Olase|uy|FE|58|625256575463
1tbl|Leandro Díaz|uy|A|58|606363606050
1t61|Brandon Álvarez|uy|JH|57|635649602748
>x3k|Toulouse FC|fr
5ovq|Guillaume Restes|fr|A|78|797580807978
5f61|Yann Gboho|fr|JGHL|77|797071823665
51ik|Rasmus Nicolaisen|dk|B|76|464156607680
53lc|Aron Dønnum|no|IHKJ|76|816872775274
5752|Cristian Cásseres Jr|ve|EF|76|776469737677
56vn|Mark McKenzie|us|B|75|773651667578
5s47|Santiago Hidalgo|ar|KIL|73|777069753571
1ix2|Thomas Jørgensen|dk|FE|72|706569716562
1q9k|Alexis Vossah|fr|EF|71|675362696974
51ce|Niklas Schmidt|de|FGE|71|556973726068
1jmr|Rafik Messali|dz|DIK|70|774163666664
1q9j|Seny Koumbassa|fr|B|70|573247547071
1kpb|Mathys Niflore|fr|A|69|706872727067
1p9a|Mário Sauer|sk|FGE|69|706666705063
5ebp|Abu Francis|gh|FEB|69|716665716871
5s9v|Jacen Russell-Rowe|ca|LG|68|766750642267
1uc8|Ismaïl Diallo|fr|D|67|765458626065
1qbn|Julián Vignolo|ar|LKI|66|746755652962
1kjq|David Odogu|de|B|65|633245526566
1oh7|Ilyas Azizi|fr|JLH|65|765762692345
1ujb|Christ Tapé|ci|CB|65|785558646069
1n1m|Sion Oppong|se|HJ|63|825554632755
1q9f|Enzo Faty|fr|L|62|766248592362
1qbo|Darris Zema|dz|KGIF|62|675562703542
1l7a|Mathis Saka|fr|FG|61|644962684851
1qbr|Frédéric Efuele Ngoyala|cd|BEF|61|613740546360
1vn6|Wassim Dardake|ma|JH|61|745156713145
5ynx|Ylies Aradj|fr|CHJ|61|553355605959
1q9i|Thibaud Garondo|fr|D|60|722745555762
1t6a|Adam El Ouali|fr|FE|60|685154675158
1qbp|Naïme Saïd Mchindra|km|A|59|605956626055
1qbq|Gaëtan Bakhouche|fr|BC|59|643444466156
>x3k|Toulouse FC|wfr
5p7k|Julie Rabanne|fr|DCIH|77|687376767673
5rag|Selen Altunkulak|tr|LHG|73|777468776055
5sdd|Christy Gavory|fr|FE|72|706871756255
5wia|Chloé Tapia|fr|CH|71|705462716872
1i70|Lina Gay|fr|FE|69|685761695259
1u6l|Roma Grinfan|fr|HJ|69|715467672952
5p4f|Chloé Marty|fr|KJI|69|746369714852
5rae|Fiona Bogi|fr|BD|69|383652567070
1u6e|Lou Jumere Seignou|fr|B|68|643249566969
1u6g|Pauline Pardon|fr|D|67|703356576368
1u6i|Alexandra Atamaniuk|fr|FE|67|606163736058
1u6n|Tatiana Solanet|fr|FE|67|636567676167
1v41|Göknur Güleryüz|tr|A|66|696560686964
5zfp|Alyssa Fernandes|fr|A|66|646667706463
1lvz|Azzurra Gallo|it|CBH|64|623755596156
1vg2|Anna Conesa|fr|FE|63|644362645465
1v40|Luísa Brás|pt|GF|62|655059654356
1vg1|Ludivine Bardet|fr|IHK|61|714458632943
1vl3|Annalise Rasmussen|au|L|61|575954612852
>x3l|Nantes|wfr
5p5x|Julie Pasquereau|fr|B|78|543864597981
5s79|Madeline Roth|fr|IFDE|77|807470785670
5uuf|Imane Saoud|ma|KJLI|74|786870763356
5ort|Victoria Krug|de|BDE|73|583655557472
1jwv|Camille Robillard|fr|GLF|72|407062753958
1sfz|Zoï van de Ven|nl|GFK|71|726472714765
1vhl|Sofie Grøn|dk|A|71|736969737375
5svo|Margaux Vairon|fr|CDE|71|684257557162
1vbm|Constance Brackman|be|B|69|602852517071
5s6y|Juliette Mossard|fr|GLF|69|655859704352
1pr8|Gabriela Grzybowska|pl|FE|68|624663686564
5pwt|Liucija Vaitukaitytė|lt|EF|68|634561646465
1vjq|Clara Jepsen|dk|C|67|653356616659
1oji|Natalia Radkiewicz|pl|A|66|696667636961
1o2w|Moira Kelley|us|BD|64|413046506462
5xw2|Adèle Connesson|fr|JKLH|64|696453662750
1v3u|Noémie Potier|ch|L|61|636254632348
1nwx|Juliane Denizot|fr|C|60|464355576259
1usm|Esther Buabadi|cd|L|60|705848632249
>x3l|Nantes|fr2
4dsx|Maxime Dupé|fr|A|74|727372747273
4yb5|Ibrahima Sissoko|ml|EF|74|556069677183
4vbq|Frédéric Guilbert|fr|DE|73|684767707169
5jjv|Johann Lepenant|fr|FGE|73|646072747273
1lgp|Louis Leroux|fr|FCEH|71|656268726563
1lgr|Bahereba Guirassy|fr|JKHI|71|876264712949
1q62|Tylel Tati|fr|B|71|693654567174
4yf7|Kelvin Amian|fr|DBI|71|774858657177
4yf8|Mathieu Cafaro|fr|HIJK|71|736770734764
5622|Ignatius Ganago|cm|LHJ|71|787161743466
5g6f|Mostafa Mohamed|eg|L|71|667158643876
5mmk|Killian Corredor|fr|HGLJ|71|796967722766
4xg3|Fabien Centonze|fr|DC|70|675172686768
57uh|Lucas Perrin|fr|B|70|343551557077
1idp|Dehmaine Tabibou|fr|FIKG|69|655671745460
5j84|Yassine Benhattab|fr|IK|69|835165773541
5jxr|Saïdou Sow|gn|B|69|584153606874
5vre|Antoine Joujou|fr|HIJK|68|706563712253
5hbu|Wilitty Younoussa|cm|FG|66|734958706757
1pcp|Bahmed Deuff|mr|EF|65|645059656274
5t0u|Lamine Diack|sn|EFB|65|735960626370
1m44|Sékou Doucouré|fr|B|64|602443496563
1p3b|Malang Gomes|fr|EF|63|583454616162
1vvu|Moustapha Dabo|fr|KI|63|775658652944
1mfv|Alexis Mirbach|fr|A|60|675858636756
1vvt|Hugo Lamy|fr|D|60|603653555850
1r29|Sacha Ziani|fr|EF|59|603852635553
>x3m|Dinamo Zagreb|hr
5teg|Dion Drena Beljo|hr|L|78|638055723176
4qnq|Mislav Oršić|hr|JH|75|787972745960
4ud2|Scott McKenna|gb-sct|B|75|603251567680
505i|Miha Zajc|si|FGE|74|627275746664
1lio|Sergi Domínguez|es|B|73|594151547470
1ppp|Mateo Lisica|hr|KI|73|896969713364
4y8v|Josip Mišić|hr|EF|72|696275626673
5yfh|Luka Stojković|hr|GJKF|72|727172734370
1mtf|Niko Galešić|hr|B|71|665450617076
1ppo|Moris Valinčić|hr|D|71|814559676667
1sud|Stjepan Radeljić|ba|B|70|563652507178
5zzp|Arbër Hoxha|al|JH|70|836962723767
1q3a|Bruno Goda|hr|C|69|692758596770
5li0|Ivan Nevistić|hr|A|69|696466756968
1jqt|Matteo Pérez Vinlöf|se|CHJ|67|723753656656
4sj0|Smail Prevljak|ba|L|67|626959672370
5ygl|Lukas Kačavenda|hr|GFH|67|676265715765
1vlf|Marko Zebić|hr|B|65|673151576568
1w6h|Aleks Stojaković|si|LGJ|65|716255662256
5atq|Robert Mudražija|hr|GF|65|706164704961
5o14|Ivan Filipović|hr|A|65|666160686664
1vle|Sven Šunta|si|GF|64|675566693950
5w91|Fran Topić|hr|KLI|64|706255682860
1i8p|Noa Mikić|hr|D|63|815056685460
1ogs|Dani Rodríguez|es|IJK|63|675662662544
1s7a|Paul Bismarck Tabinas|ph|D|61|703349485369
58gy|Danijel Zagorac|hr|A|61|616159636160
>x3n|Botafogo|sud
5uqa|Danilo Santos|br|FE|78|727075777471
4jxq|Alex Telles|br|CH|76|737378757268
58s5|Vitinho|br|DI|76|854568756968
59yi|Arthur Cabral|br|L|75|677663733178
5lga|Cristian Medina|ar|FGE|75|756373796973
5zx8|Álvaro Montoro|ar|HGJF|75|826174803351
4a96|Allan|br|EF|73|686770757269
4dfk|Edenilson|br|FIEG|73|746871776872
5hfa|Santiago Rodríguez|uy|IHGK|73|776568753851
598r|Kaio Pantaleão|br|BEF|72|544059667374
1n4j|Lucas Villalba|uy|KI|71|876565694062
5a44|Nahuel Ferraresi|ve|BD|71|652648427173
1mzi|Domingos Andrade|ao|EF|70|655162626971
5h7e|Júnior Santos|br|LKIG|70|777153692670
5hca|Warleson|br|A|70|706772737067
5v02|Matheus Martins|br|HIJK|70|806966722858
1vfz|Gabriel Justino|br|B|69|694454587170
5v5q|Mateo Ponte|uy|DBE|69|823559666366
5ebr|!Paulinho|br|CHJ|68|706467686364
5npe|Lucas Monzón|uy|BCE|68|702440436874
1vvn|Huguinho|br|EF|67|734761676758
1r74|Raul|br|A|66|676561646766
1rhh|Kadir Barría|pa|L|65|656749602260
5wh0|Jordan Barrera|co|GHFJ|64|765156703252
1sf2|!Marquinhos|br|BEF|61|574554446461
1itr|Cristhian Loor|ec|A|60|595456655959
1sf7|Ythallo|br|B|60|673444406263
>x3o|FC Lorient|fr
1jms|Arsène Kouassi|bf|CH|77|885673747074
4eyb|Yvon Mvogo|ch|A|77|787774807873
1i0d|Arthur Avom Ebong|cm|FE|75|716270757074
59cy|Montassar Talbi|tn|B|75|543047577678
4xzy|Jean-Victor Makengo|fr|GF|74|647073757469
5ow8|Théo Le Bris|fr|IHDC|74|775971736755
5xf6|Noah Cadiou|fr|FE|74|666769727084
5fct|Aiyegun Tosin|bj|LG|72|877260723877
4wui|Alec Georgen|fr|DCEI|71|805062746568
5jto|Isaak Touré|fr|B|70|613050546782
5t5v|Nathaniel Adjei|gh|B|70|762548597071
5wyv|Panos Katseris|gr|ID|70|796065706170
5xwg|Mohamed Bamba|ci|L|70|786858702971
4t6i|Bingourou Kamara|sn|A|69|706964697068
5k0f|Formose Mendy|sn|BD|68|723754586773
1orx|Gabin Bernardeau|fr|GIFK|67|666065712959
1pdn|Souleymane Faye|sn|JKHI|67|816160703964
48i1|Benjamin Leroy|fr|A|67|626666676268
5lo0|Noah Mbamba|be|EFB|67|713755666672
5thv|Dembo Sylla|gn|ID|67|795660676571
1m2c|Jérémy Hatchi|fr|HIJK|64|785458642749
5dja|Bandiougou Fadiga|fr|FGE|64|625362705747
1lwz|Enzo Genton|fr|B|63|654247496460
1s1d|Daniel Semedo|pt|GF|61|754661653843
>x3p|Bahia|br
1r8b|Luciano Juba|br|CHJ|77|847073787062
5du9|Jean Lucas|br|FE|77|727174777375
3vob|Éverton Ribeiro|br|FGE|76|697579775251
46j9|Willian José|br|L|76|637865703980
5ei0|Santiago Ramos Mingo|ar|B|75|593856597672
1r89|Erick Pulga|br|JKHI|73|777063772949
4rtb|Everaldo|br|L|73|767362704076
59jc|Ronaldo|br|A|73|757170747571
5few|Nicolás Acevedo|uy|EFDI|73|776271717070
5jpf|Cristian Olivera|uy|KLIG|73|886862773760
5nka|Erick|br|EF|73|657068707170
1r87|Rodrigo Nestor|br|FGJ|72|737172735960
51wu|David Duarte|br|B|72|612343467377
5jib|Caio Alexandre|br|EF|72|666667746967
5o7i|Ademir|br|KI|72|866663753349
5rp4|Alejo Veliz|ar|L|72|717157672975
5jh5|Léo Vieira|br|A|71|677365686773
1j3c|Román Gómez|ar|DI|70|735862696870
1r88|Michel Araújo|uy|JKFH|70|746768724256
5if8|Kanu|br|B|70|693347497075
5qoc|Mateo Sanabria|ar|JKHI|68|686061702654
1sl1|Marcos Victor|br|B|66|622937456671
1r8a|!Luiz Gustavo|br|B|64|533546426574
1r8d|Ruan Pablo|br|KJIH|63|675753712553
1r8e|Zé Guilherme|br|C|63|633453566157
1vgt|Dell|br|L|63|696446592150
>x3q|AZ|nl
49vi|Jordy Clasie|nl|EF|77|436379757067
5v88|Wouter Goes|nl|B|77|603158677781
52k1|Calvin Stengs|nl|GFKE|76|646877775067
1j70|Kees Smit|nl|FEG|75|596374796569
5koc|Peer Koopmeiners|nl|EF|74|605473657275
5qrq|Mexx Meerdink|nl|L|74|697258733278
58fu|Jari De Busser|be|A|73|757065767571
5qd2|Denso Kasius|nl|DI|73|905868716573
1m9r|Ro-Zangelo Daal|nl|JH|72|786266773657
1qfj|Patati|br|KI|72|876864733164
1qof|Matěj Šín|cz|GFE|72|616471755064
5nwn|Isak Jensen|dk|JKHI|72|776767753575
5pav|Seiya Maikuma|jp|DF|72|726167716872
5wuz|Stije Resink|nl|EF|72|665968696775
58o1|Ibrahim Sadiq|gh|KI|71|836559743459
1m9o|Elijah Dijkstra|nl|DCF|70|835364706166
1osg|Mateo Chávez|mx|CH|70|774563706565
5n0b|Mees de Wit|nl|CDHI|70|755469716373
5um6|Rome-Jayden Owusu-Oduro|nl|A|70|686566736869
56ln|Jizz Hornkamp|nl|L|69|657456645569
437e|Jeroen Zoet|nl|A|68|667069666669
5yeg|Dave Kwakman|nl|FE|68|675766696166
1sgu|Rion Ichihara|jp|B|67|763564596668
5huz|Mayckel Lahdo|se|KIJ|67|796359712757
5qve|Maxim Dekker|nl|B|67|493655516765
5t7v|Billy van Duijl|nl|B|67|543453556871
1lgc|Ayoub Oufkir|nl|KJIH|66|826063683847
1njl|Sem van Duijn|nl|LG|65|726259673066
1umm|Sam de Grand|nl|C|65|744261645963
4auw|Hobie Verhulst|nl|A|65|646370656465
5vts|Lewis Schouten|nl|BE|65|554759606370
1ta0|Bendegúz Kovács|hu|L|64|646446582969
1o4u|Wassim Bouziane|nl|JH|63|765558693356
1puc|Jerolldino Bergraaf|nl|L|63|736040592769
1o4v|Julian Oerip|nl|GF|62|644865624557
1my4|Andrea Natali|it|B|60|563353546060
1w5u|Hessel de Wit|nl|GEF|60|664862655253
>x3r|Al Riyadh|sa
4ecb|Milan Borjan|ca|A|77|747775757481
4ufy|Trezeguet|eg|HJGF|75|777271783671
4rnd|Bernard Mensah|gh|FGE|72|747472765969
5ffg|Rodrigo Abascal|uy|B|71|594455587178
4tl3|Mamadou Sylla|sn|L|70|797160673775
5o8o|Kader Keïta|ci|EFB|69|664557636678
4l01|Victor Lekhal|dz|EF|68|715261646476
55kn|Teddy Okou|fr|KILG|68|906658723164
4he9|Hussain Al Shuwaysh|sa|B|62|392449506078
4hhd|Yahia Al Shehri|sa|FIGE|62|506067663144
1rk0|Jan Petek|si|A|60|655858566558
5l5r|Hassan Al Ali|sa|LIK|59|765745581755
1knl|Marzouq Tombakti|sa|BDI|58|612636375672
1ox2|Osama Al Bawardi|sa|DCIH|58|612844555454
59fq|Abdullah Hassoun|sa|DIK|58|724050585268
5k1u|Saud Zaidan|sa|FEB|58|644357625667
5lh1|Sulaiman Hazazi|sa|CHJ|58|833146535070
5sa4|Mohammed Al Khaibari|sa|B|58|612637385768
1ouy|Luca Ramirez|ar|L|56|615239542562
5xk8|Abdulrahman Al Shammari|sa|A|56|575652565753
1py7|Ahmed Khatir|ma|BE|55|563035365464
5xl4|Mohammed Suhluli|sa|HLJ|55|714552585050
1qfq|Khaled Al Asbahi|ye|HJ|54|624946592545
5991|Emad Al Feda|sa|A|52|535150545350
1q53|Abdulaziz Al Asbahi|ye|FE|49|564347504150
>x3s|Hajduk Split|hr
4eu7|Marko Livaja|hr|LG|77|637876764380
5u56|Rokas Pukštas|us|FGE|74|687067757070
1mzx|Michele Šego|hr|JLKH|73|857763732870
5wdi|Niko Sigur|ca|DEK|72|716169736568
51uh|Dario Marešić|at|B|71|473157567271
5zf8|Šimun Hrgović|hr|CD|71|844869706260
52il|Dennis Hadžikadunić|ba|B|70|613556546880
56y8|Ivica Ivušić|hr|A|70|656872726570
4vls|Dario Melnjak|hr|C|69|696563686566
5suw|Adrion Pajaziti|al|EFH|69|646471696466
57v5|Fran Karačić|au|D|68|775162646373
5ixz|Abdoulie Sanyang|gm|IKJ|68|886058724062
5obo|Dalisson|es|GFHL|68|736866704156
1kry|Marin Soticek|hr|KJIH|67|786454722459
1pw8|Ron Raçi|xk|B|66|663550476568
5baz|Alec Van Hoorenbeeck|be|BCH|66|622956616473
5dmj|Dante Stipica|hr|A|66|676664656770
5mz5|Toni Silić|hr|A|66|676563646764
5s1y|Alberto del Moral|es|EFB|66|486264656561
5yla|Mihael Žaper|hr|EFB|66|635263606470
1lgq|Mathieu Acapandié|mg|D|65|693853616262
5vui|Roko Brajković|hr|KJLI|63|796052682660
1q1h|Marino Skelin|hr|B|60|582441376064
1r5j|Luka Hodak|hr|DE|60|662852565349
1vlu|Adam Huram|ua|GJKF|60|645856653157
1vls|Etnik Brruti|al|FGHE|58|746056614864
1vlv|Davyd Fesyuk|ua|A|54|595654535951
1vw3|Roko Gabrić|hr|B|52|602928335463
1vlx|Anđelo Šutalo|hr|GF|50|643851513852
1vwe|Illia Kutia|ua|FE|48|674148483853
>x3t|AEK Athens|gr
4jp3|Thomas Strakosha|al|A|77|797670797975
4who|Harold Moukoudi|cm|BEF|77|503557617787
4zcg|*Luka Jović|rs|L|77|737868763373
52hq|Barnabás Varga|hu|L|77|717559723274
4zcu|Kaan Kairinen|fi|FE|76|646377746973
51yd|Răzvan Marin|ro|FE|76|657478756774
52wv|Oleksandr Zubkov|ua|IHKJ|76|837573763070
54fo|Aboubakary Koita|mr|HILJ|76|857770805870
58h1|Lovro Majer|hr|GFIK|76|707177786069
5h6d|Lazaros Rota|gr|D|76|814766707276
5nmh|Filipe Relvas|pt|B|76|634468607680
4go0|Petros Mantalos|gr|FGHE|75|716779776265
4qi1|Niclas Eliasson|se|IHK|75|866573764165
5qox|Kervin Arriaga|hn|EFB|74|656264657484
4iba|Alberto Brignoli|it|A|73|717178747175
4ibx|Charalampos Lykogiannis|gr|CH|73|726671667073
4xwk|Mijat Gaćinović|rs|HIGJ|73|806169746469
50hp|Dereck Kutesa|ch|HJ|73|897166744067
5z0k|Zine|ao|LJK|73|936959733870
49pi|Domagoj Vida|hr|B|72|594158557472
5zbs|Stavros Pilios|al|C|71|804163706467
1ojp|Dimitrios Kaloskamis|gr|IGFK|69|716366724265
1osx|Milán Vitális|hu|FE|69|746269675971
1ryl|Martin Georgiev|bg|BD|68|703358566870
1mz0|Christos Alexiou|gr|B|67|673552506574
5zo5|Hakim Sahabo|rw|EFG|65|704658666261
>x3u|Al Ettifaq|sa
4jy4|Medrán|es|FEG|77|567180766373
4s13|Marek Rodák|sk|A|75|787073777872
4res|Ondrej Duda|sk|FEB|73|647072756472
4tus|Jack Hendry|gb-sct|B|73|755664646985
5bqq|Khaled Al Ghannam|sa|HIJK|72|866763772946
4pwm|Bersant Celina|xk|HFJE|71|826467712668
4j9j|Moussa Dembélé|fr|L|68|626959632975
1m71|Rayane Messi|fr|HIJK|66|775657742455
1pg0|Mohau Nkota|za|IHCD|65|906053674346
57j9|Abdullah Al Khatib|sa|BD|65|742850606474
59d2|Radhi Al Otaibi|sa|DCIH|65|844457605667
4ixc|Madallah Al Olayan|sa|CD|62|664256595767
4l1p|Abdullah Madu|sa|B|62|342544396270
4tnp|Ahmad Al Ruhaili|sa|A|61|625954596260
5f9z|Meshal Sibyani|sa|BE|59|513044455774
5xz8|Meshal Al Alaeli|sa|C|58|813747575061
1qw9|Matija Gluscevic|rs|JDH|56|805344584459
1rfl|Yasir Al Shammari|sa|FGE|56|654555565053
5bjz|Abdulbasit Hawsawi|sa|A|56|565555585653
5z30|Fares Al Ghamdi|sa|FEG|56|583952574959
1oaw|Jalal Al Salem|sa|JIHK|55|715049553452
1psr|Awad Dahal|sa|D|54|663347524956
1mf5|Turki Baljawsh|sa|A|52|545147525450
1ova|Ziyad Al Ghamdi|sa|KI|51|684646542747
1sig|Abdulrahman Nabza|sa|FE|51|653950504253
5xz9|Belal Al Doaa|sa|A|51|565054565645
>x3v|Stade Brestois 29|fr
4pjp|Ludovic Ajorque|fr|L|77|647662684685
4m7m|Brendan Chardonnet|fr|B|76|414554607876
4ypo|Romain Del Castillo|fr|IK|76|827275794166
58n4|Hugo Magnetti|fr|EF|76|405969757077
4dhl|Kenny Lala|fr|DI|75|716172727372
4rim|Gautier Lloris|fr|B|75|353654567678
5nms|Bradley Locko|fr|CH|75|735063717467
5qk6|Kamory Doumbia|ml|GF|75|677071785949
4vc2|Lucas Tousart|fr|EFG|73|595563687379
53m0|Mama Baldé|gw|JLH|73|917165724975
5ev1|Joris Chotard|fr|EF|73|615772746874
1mo3|Raphaël Le Guen|fr|B|70|612847507071
5b23|Egil Selvik|no|A|70|706966707069
5tmx|Pathé Mboup|sn|HLJ|70|866560732758
1o1x|Hamidou Makalou|ml|EF|68|585560726754
5zpx|Luck Zogbé|ci|DC|68|633453616762
1n7e|Justin Bourgault|fr|CH|65|614354596267
5ksr|Mamady Diambou|ml|EF|65|745258676267
5z7y|Joseph Nonge|be|FGHJ|65|665264706258
5o3k|Axel Camblan|fr|IK|64|805761674139
52z1|Romain Cagnon|fr|A|60|615954616158
1lh5|Ibrahim Kanté|fr|IK|59|745353622947
>x3w|PAOK FC|gr
4qbu|Andrija Živković|rs|IKJ|77|807374805666
41oj|Taison|br|HJG|76|827573814464
52g9|Dimitris Giannoulis|gr|CH|76|855569737064
4ehb|Soualiho Meïté|fr|EF|75|616072737178
4plc|Baptiste Santamaría|fr|FE|75|426772747275
59sp|Kiril Despodov|bg|KIH|75|827773752868
5nyi|Christos Zafeiris|gr|FE|75|787173786873
4hqs|Rahman Baba|gh|C|74|756569747175
4t1j|Jonjoe Kenny|gb-eng|DI|74|725366697073
4ujx|Aritz Elustondo|es|BD|74|493962597471
52jr|Jiří Pavlenka|cz|A|74|806966758071
5fbk|Giannis Michailidis|gr|B|74|625166627475
539s|Mady Camara|gn|FE|73|747471737379
5ynf|Tom Louchet|fr|IFHK|73|696370736360
4gj9|Dimitrios Pelkas|gr|GIHF|72|747072744462
4qzp|Alexander Jeremejeff|se|L|72|677161642968
4urw|Greg Taylor|gb-sct|CH|72|715569717072
5xf3|Antonis Tsiftsis|gr|A|72|746969757470
4wta|Pantelis Hatzidiakos|gr|B|70|655062646978
51cl|Fedor Chalov|ru|L|69|747066703063
530b|Cherif Ndiaye|sn|L|69|816655673880
5ld8|Taha Ali|se|HILJ|69|866058753549
1phl|Dimitrios Chatsidis|gr|ILHK|68|775959703561
1k8k|Konstantinos Thymianis|gr|EBF|67|614956616672
1pjo|Anestis Mythou|gr|L|67|726547602766
5lbi|Shola Shoretire|gb-eng|HIGC|67|745761713859
5pc6|Jonathan Germán Gómez|us|CH|66|823651636060
1mk7|Dimitrios Kottas|gr|BE|63|613550476367
1pi2|Dimitrios Bataoulas|gr|B|63|603647466269
1lwn|Dimitrios Monastirlis|gr|A|62|635756666360
>x3x|FC Andorra|es2
4qlb|Pau López|es|A|77|767677777677
1phz|Gael Alonso|es|B|68|624355576871
1kqs|Nacho Quintana|es|GLJF|67|756465695169
4wgz|Diego Alende|es|B|67|442646486669
4xkm|Sergio Molina|es|FEB|67|586164646872
56ch|Thomas Carrique|fr|DI|67|723859676467
5kng|Lautaro|uy|L|67|656749652067
5xxv|Juan Sebastián|es|DBCI|67|693763586581
1pjc|Marc Doménech|es|FE|66|656268645567
4shy|Nicolás Ratti|ar|A|66|666564666665
59l4|Martí Vilà|es|CBF|66|714259626167
5sd1|Randy Schneider|ph|FGJE|66|765664725362
5tub|Bomba|es|B|66|653154546572
50tz|Andoni López|es|C|65|743457586066
5lbs|Julian Rijkhoff|nl|LG|65|706357702554
5w24|Álex Calvo|es|KI|65|826161673656
5zyh|Efe Akman|tr|FE|65|735662715557
5n77|Théo Le Normand|fr|GFE|64|735963663270
1oqw|Hugo Solozábal|es|FE|61|605864624949
5o6x|Enes Sali|ro|JKHI|61|815254682337
1qos|Hugo López|es|GHJF|60|625556614349
>x3y|Ferencvárosi TC|hu
4qzu|Dénes Dibusz|hu|A|77|787574807874
5sdw|Cadu|br|HIJ|74|756771766862
4qi3|*Naby Keïta|gn|FEG|72|606871796656
53b2|Kristoffer Zachariassen|no|GKJF|71|716668706276
54xh|Jonathan Levi|se|KGI|71|797067693763
1ip3|Gavriel Kanichowsky|il|FE|70|676469696269
1kht|Marius Corbu|ro|GHF|70|686265725364
4hkq|Elton Acolatse|nl|HJL|70|836865712761
52q9|Habib Maïga|ci|EF|70|585265666777
5mgz|Philippe Rommens|be|EF|70|556373686465
5z0o|Bamidele Yusuf|ng|JLH|70|816964692963
4yfq|Attila Osváth|hu|DI|69|735762656771
5idf|Toon Raemaekers|be|B|69|594661587070
1p0z|Bence Ötvös|hu|EBF|68|636768686369
4iv0|Kodro|ba|LGF|68|397069653774
4jxi|Callum O'Dowda|ie|CHJ|68|826065696065
4y0u|Endre Botka|hu|DB|68|684058606972
5jco|Júlio Romão|br|EF|68|593957706481
5jo3|Aleksandar Ćirković|rs|HJ|68|736464694063
5mnw|Lenny Joseph|ht|KLI|68|816259712765
1p16|Barnabás Nagy|hu|CH|67|733955606768
4y6w|Ádám Nagy|hu|FE|67|665467716661
5183|Daniel Arzani|au|IHGK|67|936059723473
5k1k|Franko Kovačević|hr|LJ|67|726754652670
5l8u|Edgar Sevikyan|am|GLKF|67|696464713158
51e6|Ádám Varga|hu|A|66|696362676965
5750|Mariano Gómez|ar|BDE|66|534445486577
5rng|Krisztián Lisztes|hu|GF|66|696361694260
1sc3|Ádám Madarász|hu|FE|64|635160715761
1k9i|Isaac Pappoe|gh|FE|63|674961646168
5vbk|Dániel Radnóti|hu|A|62|646061646462
5ll8|Gergő Szécsi|hu|A|58|595857575958
>x3z|Talleres|ar
4uwf|Federico Fattori|ar|EF|77|645469717386
4s55|Franco Cristaldo|ar|GFHE|76|787273766573
4rov|Ezequiel Unsain|ar|A|75|796976797971
4uuk|Diego Valoyes|co|IHLK|74|886970744968
5qi2|Matías Galarza|ar|EF|74|665769746973
4lvy|Matías Catalán|cl|BD|73|785765657376
4wpj|Gabriel Báez|ar|CH|72|735463636972
5jq6|Agustín Álvarez|uy|LG|71|717064713667
5h1p|Bruno Barticciotto|cl|LGJF|70|816764722662
5jap|Juan Sforza|ar|FE|70|716069696470
58ut|Augusto Schott|ar|DCIH|69|814556676369
5kq4|Ronaldo Martínez|py|LGHJ|69|797047682057
5xld|Román Riquelme|ar|B|69|603958636869
5ve4|Valentín Depietri|ar|HIGJ|68|746065694956
1nfp|Rick|br|HGIJ|67|807060702639
5x1n|Santiago Fernández|ar|B|67|683239456676
5zxh|Valentín Fascendini|ar|B|67|523246516769
1o5w|Alexandro Maidana|py|C|65|735961635957
5yus|Mateo Cáceres|ar|EIFK|65|795165665666
1ptj|Giovanni Baroni|ar|GIF|64|675565633754
5ygr|Matías Gómez|ar|FED|64|676062656252
1mfl|Valentín Dávila|ar|L|62|656153632059
1mbj|Santino Barbi|ar|A|58|576048615756
1o5p|Timoteo Chamorro|ar|DI|51|612832504851
1obf|Emiliano Chiavassa|ar|KI|50|625142532338
>x40|Sounders FC|us
4v07|Cristian Roldan|us|EIFK|77|766469737783
4id3|Albert Rusnák|sk|GEF|76|717476754964
5dr5|Dejan Joveljić|rs|L|75|767562703273
538d|Nouhou Tolo|cm|CBH|74|833656617282
56bz|Jesús Ferreira|us|GILF|73|786870754664
5qsb|Jackson Ragen|us|B|73|482555507281
4t58|Yeimar Gómez Andrade|co|B|72|633348587375
5788|Alex Roldan|sv|DIBK|71|755868706671
5l4h|Paul Rothrock|us|HIJK|71|856366715168
4uer|Jordan Morris|us|LHJ|69|786660653877
59ul|Pedro De la Vega|ar|IKJH|69|727165735064
5mki|Andrew Thomas|us|A|69|706865697068
431l|Stefan Frei|us|A|68|666765686669
1nxj|Kalani Kossa-Rienzi|us|DIFK|67|785559676270
4nzm|Paul Arriola|us|IKHJ|66|736362686171
1q76|Snyder Brunell|us|EFI|65|715057686364
57qe|Danny Musovski|mk|L|65|646451624365
5ayc|Hassani Dotson|us|FE|65|656160646467
4cmy|Kim Kee Hee|kr|B|64|334356496471
1oqi|Osaze De Rosario|gy|L|63|626344552667
1iya|Nikola Petković|rs|EGFL|61|545059616058
5qmx|Ryan Sailor|us|B|59|492434396167
5ymf|Stuart Hawkins|us|B|57|532848425761
1r4z|Sebastian Gomez|us|HIJ|53|673550583441
5rpo|Max Anchor|ca|A|53|535554535352
>x41|Burnley|en2
4w1j|Josh Cullen|ie|EF|77|536375747469
41cp|*Kyle Walker|gb-eng|D|76|816372717376
54p9|Zian Flemming|nl|L|76|667971725582
51sz|Marcus Edwards|gb-eng|IK|75|806870803044
52i4|Anel Ahmedhodžić|ba|B|75|694159607580
54kj|Grégoire Coudert|fr|A|75|747269777473
5j7f|Hannibal|tn|FG|75|686374766977
4tq3|Connor Roberts|gb-wls|DE|74|726171727167
5mnm|Zeki Amdouni|ch|LG|74|677669764660
5uh5|Bashir Humphreys|gb-eng|BCD|74|694366687474
5xsc|Lucas Pires|br|CH|74|764969727071
4vjj|Jacob Bruun Larsen|dk|HIJK|73|757170745566
4o2q|Josh Laurent|gb-eng|EFB|72|696164707180
4y0k|Joe Worrall|gb-eng|B|72|402551457370
5639|Lyle Foster|za|LHJ|72|787161703672
578k|Jordan Beyer|de|B|72|653461657265
5fby|Mike Trésor|be|HJ|72|786772753847
5hqk|Armando Broja|al|L|72|667254713070
5mru|Oliver Sonne|pe|DCIH|72|784965696667
1lp2|Ugo Raghouber|fr|EF|71|706165726870
5eos|Hjalmar Ekdal|se|B|71|523353627272
5lza|Andréas Hountondji|bj|LIHK|71|826958722268
1mu2|Max Alleyne|gb-eng|B|70|703458667072
5rmw|Max Weiß|de|A|70|726868727267
407t|Ashley Barnes|gb-eng|LG|69|407267664668
5pge|!Aaron Ramsey|gb-eng|GHFJ|69|726367705060
1wev|Dastan Satpayev|kz|LIHK|68|836760692764
5koz|Shurandy Sambo|cw|D|66|714559666169
5umv|Jaydon Banel|nl|HJIK|66|906258692948
56xl|Michael Obafemi|ie|L|65|726555672366
5vd3|Enock Agyei|be|IK|63|775757662447
1tvm|Lluc Castell|es|HGLJ|62|755956663243
3pwb|Ben Amos|gb-eng|A|62|606567606061
>x42|Shakhtar Donetsk|ua
4x3s|Mykola Matviienko|ua|BCD|77|775871697876
5bwa|Valeriy Bondar|ua|BDC|75|723564657674
5h4g|Pedrinho|br|IGJK|74|826571794254
5oyk|Dmytro Riznyk|ua|A|74|756778767577
52yd|Oleksandr Karavaiev|ua|DIC|73|765270726864
1s35|Prosper Obah|ng|KLJI|72|916464722964
4mfr|Marlon|br|B|72|684458637077
5vzg|Dmytro Kryskiv|ua|FE|72|676371716263
5xvt|Pedro Henrique|br|CHD|72|823466736665
1o00|Kauã Elias|br|L|71|806763743972
5adk|Lassina Traoré|bf|LHK|71|786960672975
5r3v|Vinícius Tobías|br|DIC|71|784967716666
1inx|Marlon Gomes|br|FGE|70|746269736264
1o3f|Alisson|br|KGJI|70|826668704760
5xvu|Newerton|br|JH|70|835861792847
5y2w|Eguinaldo|br|HJL|70|886356762856
5ykb|Irakli Azarov|ge|CHJ|70|783766706457
4xwf|Maryan Shved|ua|IKL|69|756863733853
56qt|Yehor Nazaryna|ua|FED|69|695967726464
1k9h|Kiril Fesiun|ua|A|68|696768706969
1k9j|Alaa Ghram|tn|BEF|67|724257636769
1qeq|Lucas Ferreira|br|KHGI|67|815760712761
1qfo|Luca Meirelles|br|LJ|66|706363682361
1qfp|Isaque|br|GF|66|694862713352
1w3p|Bruninho|br|KI|66|896057662547
5tj0|Oleg Ocheretko|ua|GF|66|656162694363
1i06|Gleiker Mendoza|ve|JKHI|65|746155712750
1ioe|Viktor Tsukanov|ua|FGIE|65|666064675661
1l69|Anton Hluschenko|ua|JHG|64|735956673861
1qb8|Gabriel Carvalho|br|KI|63|755257702741
1w3m|Ryan Roberto|br|JH|63|765854662653
1j1f|Denys Tvardovskyi|ua|A|61|605761616059
1mhm|Diego Arroyo|bo|B|60|622245545964
5njx|Tymur Puzankov|ua|A|60|605862626061
>x43|Minnesota United|us
4zus|Joaquín Pereyra|ar|FHKG|77|677077756469
55z6|Tomás Chancalay|ar|HJLG|73|837269764062
5dul|Kelvin Yeboah|it|L|72|867057723771
5t59|Anthony Markanich Jr|us|CHBJ|72|725957627175
5t0n|Nectarios Triantis|gr|FEB|71|656667706879
4bzu|Michael Boxall|nz|B|70|524360576980
1kzi|Morris Duggan|de|B|69|663149466786
1l5b|Jefferson Díaz|co|BDI|68|644159596975
4jwo|Wil Trapp|us|EF|68|485064686466
57cv|Dominik Fitz|at|GFJE|68|586973694558
5m9q|Nicolás Romero|ar|B|68|604555576873
5o3o|Bongokuhle Hlongwane|za|DIKF|68|806758706370
524m|Kyle Duncan|jm|DCIH|67|834451676371
5gqa|Drake Callender|us|A|67|666763656666
5nt5|Owen Gene|fr|FEB|67|695864676669
531j|Julian Gressel|us|IDFK|65|486269655970
5m8e|Aziel Jackson|us|GLF|65|795858723358
5v2k|Peter Stroud|us|EFI|65|744261656263
5ka8|Carlos Harvey|pa|BFDG|64|404252586272
5t6q|Devin Padelford|us|CB|63|713150576265
1sb7|Mauricio González|co|JKH|62|806056624164
5ljg|D.J. Taylor|us|DCIH|61|703050585771
1qt8|Mamadou Dieng|sn|L|59|775643532960
1sb6|Kenyel Michel|cr|JKH|58|815349623235
1khn|Alec Smir|us|A|55|605361546052
1oqh|Kieran Chandler|us|C|55|672538485352
1pms|Darius Randell|us|KJI|55|815145582243
1t2m|Marcus Caldeira|ca|L|54|685341522163
59tw|Jordan Adebayo-Smith|us|L|53|775246552453
1pmr|Kayne Rizvanovich|us|A|50|485947524847
>x44|Southampton|en2
50i6|Aaron Ramsdale|gb-eng|A|77|777680797774
4uzd|Cyle Larin|ca|L|75|707566702877
57fo|Yukinari Sugawara|jp|DI|75|715473727171
5f21|Taylor Harwood-Bellis|gb-eng|B|75|654362667579
5sb0|Léo Scienza|br|HJG|75|807071782853
5ydb|Daniel Peretz|il|A|75|747573777471
4ue4|Ryan Manning|ie|CHJ|74|706372716867
559d|Flynn Downes|gb-eng|EF|74|635969727076
5ehu|Finn Azaz|ie|GHFJ|74|737273745768
4rf0|James Bree|gb-eng|DBI|73|675267667178
5pkm|Caspar Jander|de|FE|73|705572736672
4ceh|Jack Stephens|gb-eng|B|72|424261637371
53rh|Mads Roerslev|dk|DI|72|684568697067
595t|Nathan Wood|gb-eng|B|72|712448557174
5no1|Samuel Edozie|gb-eng|HJ|72|846265752856
5nzn|Tom Fellows|gb-eng|IK|72|826469724664
5p8p|Welington|br|CH|72|775267706864
50eb|Ben Brereton Díaz|cl|IGHK|71|787165704172
5jsi|Cameron Archer|gb-eng|L|71|827159722565
5nqf|Lewis Dobbin|gb-eng|HLJG|71|856762734159
5phk|Kuryu Matsuki|jp|FILG|70|736567726371
5w5c|Damion Downs|us|L|70|756853642467
5u9d|Joshua Quarshie|de|B|69|813348526876
57y9|Gavin Bazunu|ie|A|68|686768686867
5ta3|Divin Mubama|gb-eng|L|68|726649652871
5tmd|Juan Larios|es|CH|68|843660696454
4c0n|George Long|gb-eng|A|66|676666676764
5zq3|Cameron Bragg|gb-sct|FE|66|675765685859
1iwb|Romeo Akachukwu|ie|GHF|60|725354614867
1rf9|Barnaby Williams|gb-eng|EF|57|684451585556
>FCA||de
52gt|Alexis Claude-Maurice|fr|GL|77|757373826866
5jeo|Chrislain Matsima|fr|B|77|803452587978
49vz|Michael Gregoritsch|at|L|76|517868694275
4c0p|Jeffrey Gouweleeuw|nl|B|76|685866647873
57cy|*Finn Dahmen|de|A|76|767080797675
58bo|Keven Schlotterbeck|de|B|76|623053567773
5a9u|Han-Noah Massengo|fr|EF|76|695370757375
5k2y|Fabian Rieder|ch|GFIE|76|757173765567
5pkx|Anton Kade|de|IHGK|76|817371754169
5izl|Kristijan Jakić|hr|EF|75|636264687579
5rsp|Robin Fellhauer|de|IFEK|75|806070737276
1ncq|Hennes Behrens|de|CHF|73|703962737163
4t61|Marius Wolf|de|DIK|73|737070716976
5f8s|Nathanaël Mbuku|cd|IHFK|73|896368743358
5vle|Mert Kömür|de|GLF|73|716766763853
1kw3|Noahkai Banks|us|B|72|663554597373
5tu5|Nediljko Labrović|hr|A|72|736763757372
5s9k|Calvin Brackelmann|de|BC|71|804759536980
4tir|Steve Mounié|bj|L|70|627064664479
5hme|Yannik Keitel|de|EFB|70|624863656972
5rfp|Rodrigo Ribeiro|pt|LKI|69|726658712261
5k9z|Tim Breithaupt|de|EFB|68|534460606968
1qah|Uchenna Ogundu|ng|L|66|926448592564
5z5e|Sima Suso|de|ECBF|66|634663656567
5san|Thomas Kastanaras|de|L|63|596451602262
1jub|Mahmut Kücüksahin|tr|EF|60|463655586047
1mih|Faik Sakar|de|GF|58|625156633449
1rx9|Tim Schnitzer|de|EBF|58|544654605656
1u0b|Tom Wisbereit|de|A|56|605451576055
>x45|OGC Nice|fr
54hh|Jonathan Clauss|fr|DI|77|836875777169
3sw5|*Axel Witsel|be|EFB|76|346474737673
4kmv|Laurent Abergel|fr|FE|76|575674747175
50qn|Gauthier Hein|fr|GILF|76|767674793657
51td|Yehvann Diouf|sn|A|76|797374787972
58yk|Sofiane Diop|ma|JHGF|76|777175805452
5ges|Melvin Bard|fr|CHBE|76|835268737275
4iq8|Morgan Sanson|fr|FGE|75|607275757074
5ezr|Ali Abdi|tn|CH|75|856269736875
5fc5|Hicham Boudaoui|dz|FE|75|736773767375
5h65|Youssouf Ndayishimiye|bi|BE|75|664968717578
5hwc|Mohamed-Ali Cho|fr|KLI|74|806869762659
5vdo|Kojo Peprah Oppong|gh|B|74|732547607575
5vu0|Moïse Bombito|ca|B|74|884458647376
5u9v|Antoine Mendy|sn|BDE|73|674156657473
5dgk|Nathan Ngoumou|cm|IKHJ|72|877064713363
5ehn|Salis Abdul Samed|gh|EF|72|554963677173
5ros|Mohamed Abdelmonem|eg|B|72|564061597370
5f6o|Isak Jansson|se|JLGH|71|836660744167
1lgu|Issiaga Camara|gn|EF|66|715560686272
1ml1|Everton Pereira|fr|EF|64|545156606162
1ruc|Zoumana Diallo|fr|L|64|776145622465
5ihf|Teddy Boulhendi|dz|A|64|656263646561
1lgw|Victor Orakpo|ng|LHGJ|63|756049582570
1rct|Brad-Hamilton Mantsounga|cg|B|63|572539496269
1vge|Martin Ponsot|fr|A|62|636068646358
1prz|Djibril Coulibaly|fr|FE|61|704858635870
1q9d|Hamza Koutoune|ma|DI|61|753149595550
1vgp|Xavier Junior Mandza|fr|FE|60|705558605669
>x46|Al Fayha|sa
58kn|Fashion Sakala|zm|HJLG|77|907765773267
4mdc|Jason|es|LIHG|73|797469784966
54wp|Alfa Semedo|gw|EF|72|616463687179
5noo|Orlando Mosquera|pa|A|72|747069747469
4ik7|Paulo Oliveira|pt|B|70|323452587069
1v8n|Hugo Moura|br|EFG|69|624759616869
51q1|Silvère Ganvoula|cg|L|67|786752622675
5tmh|Lázaro|br|LIHG|67|786564683960
54ie|Mohammed Al Baqawi|sa|DBI|64|712852556072
55fs|Ahmed Bamsaud|sa|CH|63|764956605565
57m9|Mukhair Al Rashidi|sa|BDE|62|753648566363
4yvh|Ziyad Al Sahafi|sa|B|60|375652515870
4trf|Abdulhadi Al Harajin|sa|HIFC|59|705355602545
59c1|Nawaf Al Harthi|sa|FHIG|59|704559634961
5fdj|Abdullah Al Qahtani|sa|HIGJ|59|695051612656
5k45|Mansour Al Bishi|sa|FGE|58|664857624667
5y3j|Abdelraouf Al Duqail|sa|A|58|535358605361
1pc2|Rayan Al Mutairi|sa|IKD|56|725845592547
1lmp|Ali Al Hussain|sa|FGE|54|653753605058
1r0c|Ammar Al Khaibari|sa|KIH|54|644843602239
5hek|Malek Al Abdulmunem|sa|L|54|735237561950
1oby|Osama Al Thumayri|sa|A|53|545645565450
1ksb|Sattam Al Shammari|sa|A|52|554855525552
1s3o|Danyal Al Habeeb|sa|LJ|51|665041512954
5zsc|Mohammed Al Dowaish|sa|DB|51|562431395357
1wk7|Fahad Al Hubayshi|sa|KI|48|655141502442
>x47|Viktoria Plzeň|cz
58vr|Patrik Hrošovský|sk|FGEB|77|607676777171
5jzo|Václav Jemelka|cz|BC|76|664965687678
1n3u|Amar Memić|ba|IHJK|75|896971736268
5xr5|Sampson Dweh|lr|BD|75|733462687476
1izf|Lukáš Červ|cz|EF|74|696867687178
4917|Matěj Vydra|cz|LG|74|767566713668
1pos|Tomáš Ladra|cz|GF|73|747173745166
5ije|Cheick Souaré|fr|HCFJ|72|766770736770
1loh|Prince Kwabena Adu|gh|L|71|737058682668
1ppz|Karel Spáčil|cz|BCH|71|675662667273
1ka1|Florian Wiegele|at|A|69|716765687167
1n3v|Merchas Doski|iq|CH|69|755465726363
1ps9|Denis Višinský|cz|JGKH|69|766666694759
58vw|Matěj Valenta|cz|FGE|69|666467676569
1krv|Filip Prebsl|cz|BF|68|704667706674
1ryy|Dávid Krčík|sk|B|68|585552456974
5n5f|Marián Tvrdoň|sk|A|68|726569727269
1ka0|Christophe Kabongo|cz|L|67|686857672569
5y5t|Jan Paluska|cz|B|67|683352566769
1sfc|Salim Fago Lawal|ng|LJ|66|856553634368
5z91|Viktor Baier|cz|A|66|666464696666
1lf7|Alexandr Sojka|cz|FGE|65|695564655867
1lkz|Jiří Maxim Panoš|cz|GKF|64|725464682449
1vmd|Stefan Pirgić|rs|FE|63|655857645562
1vmb|Sebastian Bohac|cz|FE|60|624957624956
1s75|Dominik Ťapaj|sk|A|57|545658625454
1vmc|Baboucarr Faal|gm|L|54|515536472562
>x48|FC Dallas|us
58vx|Petar Musa|hr|LG|77|827663714181
543w|Daniel|br|A|72|717170747174
5les|Herman Johansson|se|IDK|72|935964686577
4me3|Ramiro|br|FED|70|676565696866
4z3s|Shaq Moore|us|DBIE|70|795661666274
58si|Osaze Urhoghide|gb-eng|B|70|793545637075
5bb1|Santiago Moreno|co|IHKJ|70|836659765156
1obg|Kaick|br|FE|68|675864686166
4z9o|Sebastien Ibeagha|us|B|68|662646476675
5v3d|Joaquín Valiente|uy|GIKF|68|796466704855
1izd|Logan Farrington|us|LG|67|666649642267
5a1y|Christian Cappis|us|FCEH|66|745763666074
5w9p|Bernard Kamungo|us|HIKC|66|775957684556
1nig|Michael Collodi|us|A|65|646460646465
5ayu|Jonathan Sirois|ca|A|65|666355656665
5hoi|Patrickson Delgado|ec|FGE|65|595558675962
5g1f|Anderson Julio|ec|LHIJ|64|866260663362
5ucb|Nolan Norris|us|CBFE|63|675655606163
531a|Lalas Abubakar|gh|BDE|62|433247486075
5erk|Don Deedson Louicius|ht|KLI|62|816053642257
1pmj|Samuel Sarver|us|LK|60|675746562560
1swu|Ran Binyamin|il|HFCG|59|654358604253
1o7g|Álvaro Augusto|br|B|57|692439325666
5uih|Geovane Jesus|br|D|55|794042545555
1pmi|Joshua Torquato|us|CH|54|593340485150
1sak|Nicholas Simmonds|jm|LG|54|575337481767
1nij|Daniel Baran|pl|KJI|53|705439572441
1nil|Enzo Newman|us|D|53|793243564849
1nrv|Diego García|us|FGE|53|685250544656
1sah|Caleb Swann|us|FE|53|614049504351
1sam|Ricky Louis|ht|LG|53|625344511758
1san|Jaidyn Contreras|hn|JH|53|685145532238
1sai|Slade Starnes|us|B|52|602331395168
1t33|Kaka Scabin|us|B|52|602531305359
>x49|CF Cruz Azul|mx
59be|José Paradela|ar|GKIF|77|736778775963
59o2|Willer Ditta|co|B|77|653251617684
5iwo|Erik Lira|mx|EFB|77|796065707876
51ml|Carlos Rodríguez|mx|FEG|76|776773786569
5axm|Agustín Palavecino|ar|FGE|75|766978786569
5lpl|Kevin Mier|co|A|74|757167777572
4phy|Gonzalo Piovi|ar|BCH|73|736672687275
5763|Rodolfo Rotondi|ar|HJ|73|806666755474
5guf|Jeremy Márquez|mx|FDEI|73|816069756771
5e57|Gabriel Fernández|uy|L|72|767159624878
5jfn|Luka Romero|ar|IGKF|72|806567765358
5l2n|Omar Campos|mx|CDHI|72|866064726762
5nks|Jesús Orozco Chiquete|mx|B|72|653049427575
52bj|Nicolás Ibáñez|ar|L|71|727059693771
1i9s|Christian Ebere|ng|LKJG|70|827153732671
5f29|Andrés Gudiño|mx|A|70|686762716873
1u4z|Amaury Morales|mx|IHKJ|68|666066684166
5qvf|Andrés Montaño|mx|HGFJ|68|626168712753
1u50|Jorge Luis Rodarte|mx|DBI|66|723959636161
5ip3|Amaury García|mx|EB|66|616261656556
1u51|Mateo Levy|mx|L|65|616748592864
5g79|Emmanuel Ochoa|mx|A|65|656264716564
5ioa|Alán Montes|mx|B|63|633348526272
4v0w|Juan José Calero|co|LJGH|61|566250622855
>x4a|Racing Club|ar
5fei|Adrián Martínez|ar|L|77|617859724284
5hfq|Gastón Martirena|uy|ID|76|907371727065
4zid|Facundo Cambeses|ar|A|75|767170777674
56zq|Gastón Lódico|ar|FEHJ|75|796675806067
5aor|Pacha Espino|uy|CHFJ|74|776568696980
5ksp|Marco Di Cesare|ar|B|74|613151517283
5s8b|Lautaro Díaz|ar|LKGI|74|857566722861
4bra|Marcos Rojo|ar|B|73|516067637271
52hn|Tomás Conechny|ar|HJC|73|857265753363
5v73|!Santiago Solari|ar|KJIH|73|867068743965
4y7z|Duván Vergara|co|JIHK|72|787169734164
521i|Matías Zaracho|ar|FGIK|72|856871776362
5eh0|Nazareno Colombo|ar|BDE|72|633953547182
5a2o|Matko Miljević|us|GFHE|71|656670735360
5uca|Valentín Carboni|ar|GIKF|71|716971724662
5shz|Ezequiel Cannavó|ar|DIK|70|745268676474
1n6p|Elías Torres|ar|LG|69|806656662877
4lvl|Matías Kranevitter|ar|EB|69|674966706866
1leh|Toto Fernández|ar|HIFJ|68|756367673668
5s8x|Ulises Ortegoza|cl|FEHB|68|686367686461
53pp|Matías Tagliamonte|ar|A|67|646362706471
5lx7|Ignacio Agustín Rodríguez|ar|HFIC|67|625668655352
5xlf|Tobías Rubio|ar|DBE|66|624158686372
1p5c|Alan Forneris|ar|EFB|64|364058516271
5yv4|Leonel Pérez|ar|FE|62|685559645873
1vv5|Mateo Martínez|ar|B|61|543544476355
1t2a|Alejandro Tello|ar|EF|59|564755555953
1t2b|Ezequiel Pérez|ar|GKJF|57|614460614338
1j14|Gonzalo Escudero|ar|B|56|582742435856
>x4b|New York City FC|us
5iyy|Nicolás Fernández|ar|GLIF|77|857274786069
5l4b|Bénie Traoré|ci|HIJK|75|887464793268
52tj|Hannes Wolf|at|HIJK|74|817068755568
5az6|Matt Freese|us|A|74|747369737474
3xw7|Maxi Moralez|ar|GFE|73|596876755251
56w6|James Sands|us|EF|73|495062677374
50e6|Thiago|br|B|71|714156587174
56k7|Keaton Parks|us|EF|71|366368686873
5r1m|Agustín Ojeda|ar|IHJK|71|885763754155
4y5k|Aiden O'Neill|au|EFB|70|766165686677
5rcb|Alonso Martínez|cr|L|70|777159732955
1k95|Raul Gustavo|br|BCE|69|664152597069
5ezg|Kai Trewin|au|BEF|69|664358606979
5gd8|Tayvon Gray|jm|DBE|69|783061656565
5qsp|Kevin O'Toole|ie|CHFJ|67|735356656462
5fsr|Talles Magno|br|JHL|66|786058714163
59un|Andrés Perea|us|EFH|65|725158646568
5ulr|Mitja Ilenič|si|ID|65|804059665759
1o3b|Nico Cavallo|us|CH|61|693951545767
1ics|Malachi Jones|sl|JH|59|775550622744
5w6u|Jonathan Shore|us|EF|59|505054585856
5lbq|Tomás Romero|sv|A|58|565960575657
1pn2|Seymour Reid|jm|L|57|605743552553
5w66|Máximo Carrizo|us|GF|56|784652592338
5axk|Greg Ranjitsingh|tt|A|55|544947615457
5xyu|Drew Baiera|us|DC|55|612837515247
1sv6|Kevin Pierre|us|FE|54|574552554163
1ocd|Max Murray|us|B|53|612227305368
1ry7|Cooper Flax|us|FGE|53|624354583243
1ryh|Kamran Acito|us|B|53|592531335363
1s38|Mac Learned|us|A|53|465455564658
>x4c|UD Almería|es2
5jsb|Arribas|es|GIFK|77|847674794364
4ppt|Embarba|es|JKHI|75|757676754264
4jgx|Álex Muñoz|es|CBE|74|787067676984
1kkl|Brian Cipenga|cd|JKHI|73|886765763367
5g26|Federico Bonini|it|B|73|685357587377
34vs|Andrés Fernández|es|A|72|726965727270
5axu|Álex Sola|es|KID|72|805966756071
5jje|Morci|es|JH|72|797170734868
5snj|Luna|es|DIK|72|815263666983
35dv|Vesga|es|EF|71|457067647072
4c7h|Rodrigo Ely|br|B|71|323142537270
4exk|Léo Baptistão|br|KLIG|71|716970733370
55n1|Miguel de la Fuente|es|L|71|756961703781
1lgs|Stefan Džodić|rs|EFB|70|575060646880
4rra|Nélson Monte|pt|B|70|583760597078
5koy|Daijiro Chirino|cw|DBIE|70|865562716381
5x46|Áron Yaakobishvili|hu|A|70|696968706968
4apz|Pulido|es|B|69|344353506881
5233|Álex Pozo|es|ID|69|736466726452
5f39|Melamed|es|JHGL|69|746568724059
4eeg|Fernando Martínez|es|A|68|686368686870
5nf6|Gui Guedes|pt|EF|68|725966696370
1qta|Thalys|br|L|66|716657663874
56ky|Chumi|es|B|66|533652516564
1uiy|Quim Junyent|es|FGE|64|765664705451
1sn0|Andrej Popović|rs|B|63|524055586364
5u6j|Jesús López|es|A|58|566155585656
>x4d|Argentinos Jrs.|ar
5u5a|Alan Lescano|ar|FKGI|77|717274786675
5761|Francisco Álvarez|ar|B|75|673153637580
5bjb|Hernán López Muñoz|ar|GKIF|75|856970793662
4lym|Brayan Cortés|cl|A|74|747172747472
4s5d|Nicolás Oroz|ar|FIEK|74|786674756476
4zlp|Tomás Molina|ar|L|72|807156692571
5j6h|Sebastián Prieto|ar|CH|72|744661676776
4m16|Erik Godoy|ar|B|71|633255527078
56ll|Kevin Gutiérrez|ar|EF|70|846067726374
4lvc|Federico Mancuello|ar|FGE|69|616573725656
56x6|Gastón Verón|ar|LG|69|656764704267
5uiv|Matías Giménez|ar|LJGH|69|736766703169
5230|Iván Morales|cl|LKI|68|646755683278
5lv2|Joaquín Gho|ar|HICD|68|616864724360
5oue|Emiliano Viveros|ar|JHFE|68|716465685761
4zie|!Claudio Bravo|ar|CHJ|67|704758616370
5fbj|Gabriel Florentín|ar|FGE|67|746267745767
5gyg|Franco Paredes|ar|BDE|67|753964686569
5rmo|Alan Nuñez|py|DI|66|745459646063
1sda|Facundo Jainikoski|ar|JH|65|726255692064
5j5k|Gino Infantino|ar|IFHK|65|716362685957
1ijd|Gonzalo Siri|ar|A|64|656164646562
1nz0|Diego Porcel|ar|LJKH|64|696452681959
5qgl|Luciano Sánchez|ar|CD|64|675662696460
1iue|Kevin Coronel|ar|DCIH|63|704963625749
1q3w|Ryoga Kida|jp|L|61|766250652142
1rde|Facundo Carrizo|ar|GF|56|594660584535
>x4e|Venezia|it
5y65|Albion Rrahmani|xk|L|77|747865743474
4m6b|Lorenzo Montipò|it|A|76|747270797474
52oo|Kike Pérez|es|FE|75|556572756471
56zg|Gianluca Busio|us|FE|75|756872776759
5997|Toma Bašić|hr|FG|75|407176747475
5pg0|Akor Jerome Adams|ng|L|75|767660703078
58re|Simon Sohm|ch|FE|74|737071737178
5b88|Thierry Correia|pt|DCIH|74|895068726969
5rrr|Filip Stanković|rs|A|74|727474757271
57b7|John Yeboah|ec|LG|73|927067793054
5jxf|Andrea Adorante|it|L|73|727258713977
5xlg|Matías Moreno|ar|B|73|543151557375
4gwn|Alfred Duncan|gh|EF|72|676270736973
5ayx|Armel Bella-Kotchap|de|B|72|682653537276
5trk|Antoine Hainaut|fr|DI|71|655664677068
51y0|Marin Šverko|hr|B|70|663955616878
54qi|Lion Lauberbach|de|L|70|806559684079
5xwe|Joël Marcel Schingtienne|be|B|70|532950527080
1p11|Matteo Dagasso|it|FG|69|636066745556
4ic0|Ridgeciano Haps|sr|CHFJ|69|826366696265
5gpc|Bartol Franjić|hr|B|69|705166626873
5w9b|Richie Sagrado|be|CF|69|815559686368
518u|Emil Bohinen|no|FE|68|556268676670
5nft|Þórir Jóhann Helgason|is|FG|68|636468685363
5w8r|Lamine Fanne|es|EF|67|784258646672
5o7l|Redouane Halhal|ma|B|66|573044506667
5x5o|Marko Farji|iq|HIJK|66|836060673165
1qvn|Ale Gomes|es|BD|65|664165676567
1sjx|Alvin Obinna Okoro|it|L|65|696452633264
5vhs|Calixte Ligue|ch|CBH|64|775958665968
1ir7|Kornel Lisman|pl|HJ|63|795758634157
1vgn|Alessio Pozzi|it|A|60|615655636158
4xyk|Matteo Grandi|it|A|60|586059565861
>x4f|Granada CF|wes
1lej|Laura Sánchez|es|A|76|747573727476
5twm|Paula Perea|es|C|75|704971697277
5wmu|Jujuba Cardozo|br|B|75|534651557775
5tx7|Teresa Mérida|es|B|73|633556607373
1qx8|Iris Ashley|es|L|72|726960664265
5twg|Leles Carrión|es|FEID|72|786870676774
5u32|Miku Kojima|jp|FEIK|72|596069737267
5zs4|Raquel Gil|es|FE|69|795860675574
5u29|Bárbara López|es|LJGH|68|746962722470
1jq1|Yohana Gómez|es|A|67|676064696770
5zfb|Elene Guridi|es|FEG|66|555566575769
1p80|Welma Fon|be|L|65|806349721943
1qu9|Vera Molina|es|HJ|63|644762623835
5two|Jenni López|es|B|58|313855556439
>x4f|Granada CF|es2
4luo|Gumbau|es|FE|73|407075697270
4xb0|Rubén Alcaraz|es|FEB|72|446873706983
5qkl|Manu Lama|es|B|72|634856637178
4wlv|Benedikt Gimber|de|BEF|71|644859577177
4yne|José Arnáiz|es|JGKH|71|807070714053
57jb|Alejandro Marqués|ve|L|71|697160713666
5afa|Abdoul Kader Bamba|fr|JHG|70|826464723659
5uko|Alemañ|es|FG|70|706470735264
1lkc|Oscar Naasei|gh|DBE|69|835457626774
49ml|Raúl Lizoain|es|A|69|676867676770
55zz|Diego Pampín|es|CH|69|774164696364
599j|Sergio López|es|DI|69|765666716462
5li9|Baïla Diallo|sn|CH|69|893858676267
5wif|Jorge Pascual|es|LG|68|756763703776
5u7f|Alberto Flores|es|A|65|656663646563
1js5|Rodelas|es|JH|64|815758673138
5tfz|Casadesús|es|DI|63|764456585767
5wo6|Hormigo|es|CEB|63|682653575961
1m2t|Iker García|es|A|60|625860586258
1q9v|Gambín|es|GF|59|575659614941
1uis|Owen Emeka|es|KJGI|58|805149612945
>x4g|Málaga CF|es
1liy|Chupe|es|L|76|807660732475
57qo|Pablo Martínez|es|FHEG|76|697276766572
51kg|Alfonso Herrero|es|A|75|737370777373
55ep|Calero|es|B|75|534266677670
5jge|Larrubia|es|KI|75|846769803859
1koc|Murillo|es|BDE|72|663456627278
5jlo|Salinas|es|CHJ|72|765665696866
5p3o|Dani Lorenzo|es|GFL|72|836068745859
5yz4|Adrián Niño|es|LJ|72|816959752761
1khb|Puga|es|DI|71|843859736565
5a10|Joaquín Muñoz|es|JH|71|886364732460
1l9e|Izan Merino|es|EF|70|685264676776
57ys|Juan Cruz|es|IGHK|70|756969713248
5xp1|Dotor|es|GFLE|70|516668716264
4plg|Einar Galilea|es|B|69|493344486877
1noi|Rafita|es|DCIH|68|783558666361
1oc1|Rafa Rodríguez|es|GLF|68|736761674867
56zh|Jauregi|es|L|68|616952622574
5rqj|Álex Pastor|es|B|67|492751536673
1liz|Aarón Ochoa|ie|HGLJ|66|606163724054
5h2e|Lobete|es|JLKH|66|756558672361
1koa|Dani Sánchez|es|CH|65|705459646063
1pw9|Ángel Recio|es|B|65|662746496570
5f67|Ramón Enríquez|es|FE|65|566168675855
5kvs|Haitam Abaida|ma|KJI|63|735457672539
5thf|Carlos López|es|A|62|626060656260
5ngd|Moussa Diarra|ml|B|61|523549455963
1l9f|Andrés Céspedes|es|A|58|595848575956
>x4h|Hearts|sc
1p62|Cláudio Braga|pt|LGHJ|76|747668764770
4rbx|Craig Halkett|gb-sct|B|75|495160627577
4vvt|Stuart Findlay|gb-sct|B|75|594560537578
1ng3|Harry Milne|gb-sct|CIHK|74|852769716872
4vqn|Calvin Miller|gb-sct|HIGJ|70|775867695361
5jtz|Beau Reus|nl|A|70|706865717069
1oxn|Ageu|br|FGE|69|666566706273
4skv|Blair Spittal|gb-sct|HFGJ|69|686567685667
5fav|Oisín McEntee|ie|FBDE|69|605366657078
1lha|Sabri Guendouz|fr|GKJF|68|716163732952
1q0p|Tómas Bent Magnússon|is|FGIE|68|695561666276
4sn7|Stephen Kingsley|gb-sct|CBH|68|535468676672
5f6n|Josh McPake|gb-sct|HJ|68|816360682554
1s9j|Rogers Mato|ug|JHL|67|826658663154
4vvz|Jamie McCart|gb-sct|BCH|67|653247556674
4ywn|Yan Dhanda|gb-eng|GHFJ|67|706166714756
59t5|Tom Renaud|fr|EF|67|535560656269
1q2w|Pierre Landry Kaboré|bf|LKJI|66|756457642765
4dm5|Zander Clark|gb-sct|A|66|666365646666
59qq|Malachi Fagan-Walcott|gb-eng|B|66|714053616571
5y9x|Jordi Altena|nl|DF|66|735665655857
1psg|Sabah Kerjota|al|KI|65|675963662647
53pn|Christian Dahle Borchgrevink|no|DI|65|685060616167
5lqo|Sander Erik Kartum|no|FE|64|715963675863
5wzi|Amadou Ba-Sy|fr|L|64|696147652466
5yyw|James Wilson|gb-sct|L|64|726344632056
4pcq|Ryan Fulton|gb-sct|A|63|636263656362
4yhm|Elton Kabangu|be|LJH|63|756459633354
5w4x|MJ Kamson-Kamara|gb-eng|B|59|612438485864
5n5p|Finlay Pollock|gb-sct|GLF|58|685055624047
>x4i|Defensa|ar
3ts2|Éver Banega|ar|FEGB|76|527279777072
5hx2|Aaron Molinas|ar|FGHE|74|777070765468
56e9|David Martínez|py|BC|73|755469687077
57v8|Matías Borgogno|ar|A|73|717165757172
4sw1|Domingo Blanco|ar|HIFJ|71|776569746669
5e7a|Damián Fernández|ar|B|71|843352586980
4vd6|David Barbona|ar|GIFK|70|736472703863
5939|Julián López|ar|EF|70|705465716670
5jpd|Juan Manuel Gutiérrez|uy|HGLJ|70|866961744055
5j29|Lautaro Amadé|ar|A|69|696768696967
4gja|Leandro Fernández|ar|L|68|796868694270
5k4h|Fernando Román|py|CBE|68|784959636367
5o3f|Facundo Altamira|ar|IKL|68|876762684055
5qqj|César Pérez|cl|EF|68|706059696169
5soo|Lucas Souto|ar|DIBE|67|703049656468
1klr|Ayrton Portillo|ar|DIK|64|775756625865
1lrc|Maximiliano Porcel|ar|HFJ|64|744362705155
1psy|Tiziano Perrotta|ar|LG|64|666459673766
5if5|Agustín Hausch|ar|LJKG|64|806553672953
1jhg|Santiago Sosa|ar|FE|62|494954645766
5ntf|Nicolás Palavecino|ar|HGJL|62|576164624658
1saa|Máximo Rodríguez|ar|CHF|61|685159625563
5xxe|Samuel Lucero|ar|BC|61|573241446458
1ijk|Jeremías Lucco|ar|GIHF|60|624763644645
1sa8|Juan Pablo Moreno|ar|GF|60|605263604464
5xfh|Tomás Pérez|ar|KJI|59|714852652948
1qz6|Demián Domínguez|ar|C|58|703443645254
1sa9|Nazareno Roselli|ar|B|58|452933386059
1lq2|Mateo Aguiar|ar|GHF|52|574254533847
1t9q|Alan Coria|ar|JGHF|52|665045552441
>x4j|Vélez Sarsfield|ar
41to|Manuel Lanzini|ar|GHFJ|76|707276795150
4qkd|Elías Gómez|ar|CH|75|826371756983
4qy7|Emanuel Mammana|ar|B|75|754865707578
5k21|Tomás Marchiori|ar|A|75|767371777674
4kt9|Diego Valdés|cl|GF|74|737072755774
4lcu|Claudio Baeza|cl|EF|74|696669757177
5hxo|Joaquín García|ar|DI|74|814866726974
4j0f|Lisandro Magallán|ar|B|73|373853587478
4zt1|Rodrigo Aliendro|ar|FE|73|707170786776
51c0|Lucas Robertone|ar|FEB|73|677073727071
58yc|Matías Pellegrini|ar|IHKJ|73|837168745463
1lrd|Jano Gordon|ar|D|72|763864686972
5mtt|Facundo Sanguinetti|ar|A|72|736769767371
1lr9|Thiago Silvero|ar|BD|69|703052636677
1ptr|Dilan Godoy|ar|LHIG|64|636457692554
1ptn|Matías Arias|ar|GHFJ|61|766053612457
1svw|Luca Feler|ar|FE|61|653861644955
1p4y|Álex Verón|ar|HIJ|60|735655633046
1see|Simón Escobar|ar|CH|60|743450715257
>x4k|FC Basel 1893|ch
456s|*Xherdan Shaqiri|ch|GKLF|76|677978784071
4shq|Jonas Omlin|ch|A|73|747266747471
58qj|Bećir Omeragić|ch|BEF|73|754062677373
5pjv|Philip Otele|ng|HJLG|72|797462782771
5jr4|Keigo Tsunemoto|jp|DI|71|785262656861
5egh|Flavius Daniliuc|at|BD|70|544259606974
5ib1|Nicolas Vouilloz|ch|BDE|69|732849536679
5m7i|Metinho|br|EFB|69|705463736769
5reb|Kazeem Olaigbe|be|HGJ|68|876359723360
5ul4|Ludwig Małachowski Thorell|se|FKEI|68|696264715746
55fh|Žan Celar|si|L|67|746756642775
5950|Djordje Jovanović|rs|L|67|676956642363
5x7n|Aaron Malouda|fr|GF|67|745761713754
4rkg|Albian Ajeti|ch|L|66|706655642873
1mrv|Jonas Harder|it|FE|65|645362666261
559f|Kevin Rüegg|ch|DIFK|64|685562646068
5nm1|Moussa Cissé|fr|CHJ|64|743653656057
1i0y|Coleen Louis|fr|C|62|652949536859
4his|Mirko Salvi|ch|A|62|626060606263
1pzr|Andrej Bacanin|rs|EF|61|504157565860
5xs4|Gabriel Sigua|ge|FEG|61|655753635374
1v3b|Akpe Victory|ng|B|60|503345445770
1sik|Giacomo Koloto|ch|L|59|595938602254
1n4a|Kaio Eduardo|br|L|58|675946601953
1uru|Asane Sow|it|JKHI|56|675345622446
1v7y|Renato|it|A|56|515753605158
5xge|Adriano Onyegbule|de|GF|56|724651633458
1svp|Bennett Hoch|ch|A|52|494952584949
>x4l|RSC Anderlecht|be
4ad7|Colin Coosemans|be|A|76|777474797776
5dsk|Adriano Bertaccini|be|LIJG|75|907562772973
4k3q|Ludwig Augustinsson|se|CH|74|645974677373
5lzk|Enric Llansana|nl|EBF|73|586066657381
5tjf|Moussa N'Diaye|sn|CBH|73|812763736969
5ac7|Giulian Biancone|fr|BD|72|674565687175
5aoi|Danylo Sikan|ua|LJGH|72|797062702969
5axj|Oliver Antman|fi|IHGK|72|836569713764
5bsf|Léo Pétrot|fr|BC|72|653358597278
5etk|Killian Sardella|be|DBI|72|733868736872
5kqq|Mario Stroeykens|cd|FGE|72|717270754669
1lkq|Tawfik Bentayeb|ma|L|71|847152732264
5a1d|César Huerta|mx|JKHI|71|856767724872
5kxa|Nathan-Dylan Saliba|ca|FE|71|666669765864
5rv9|Lucas Hey|dk|B|71|584158657173
1odx|Mihajlo Cvetković|rs|LJH|70|707165723365
5mbt|Marten Winkler|de|IHKJ|70|926360702461
5tv4|Lukáš Ambros|cz|FGIK|69|686068685463
5yl7|Ilay Camara|sn|DHIF|69|795466746168
5etl|Marco Kana|be|BEF|68|653264686769
5nd2|Tristan Degreef|be|KJGI|68|666266733234
1i2d|Cedric Hatenboer|nl|FE|67|624864695564
56rh|Majeed Ashimeru|gh|FEGB|66|706266706167
5sar|Justin Heekeren|de|A|66|665872716666
1mdm|Ali Maamar|ma|DCHF|65|583654576462
1ptm|Basile Vroninks|be|DI|61|722955655447
1viy|Jayden Onia Seke|be|KJI|61|785152672559
1vvm|Kaïs Barry|be|B|61|612749585966
1vj0|Noa Ojea|be|JGH|60|795750642237
1wa0|Michiel Haentjens|be|A|60|625865646253
5zd6|Zoumana Keita|de|B|59|562439365863
1tsd|Joshua Nga Kana|be|KGI|58|635455613036
1viz|Noah Kalonji|be|EFB|57|583356575464
1twv|Mattis Seghers|be|A|56|605461626049
>x4m|Le Mans FC|fr
4b4i|Djibril Sidibé|fr|DIB|76|615771687874
5j1z|Billal Brahimi|dz|KLHI|72|756969732767
5ns7|Torrente|es|B|72|653153497276
1ov2|Dame Gueye|sn|L|71|527354692369
4z3q|Antoine Rabillard|fr|L|71|646859733465
56l6|Lucas Buades|fr|DI|71|746265646774
5pp6|Louis Mafouta|cf|L|71|847051682974
4x72|Samuel Yohou|ci|B|70|543450537084
4zc1|Nicolas Kocik|fr|A|69|696867706972
5oz7|Lucas Calodat|fr|CHJ|69|856058686371
1orp|Harold Voyer|fr|B|68|492750556875
1ors|Noa Boissé|fr|BDE|68|663555627064
1ort|Théo Eyoum|fr|B|68|562851526777
1orw|Edwin Quarshie|fr|EF|68|455756646671
5eoe|Yasser Larouci|dz|CH|68|704860696464
5bmt|Alexandre Lauray|fr|EF|67|674466626571
1jdu|Rayan Bamba|fr|IDK|66|796257656269
1os3|Erwan Colas|fr|LG|66|836651712252
1so9|Adil Bourabaa|fr|IFDK|66|715963665359
5ilx|Milan Robin|fr|FG|66|696465675866
1pwl|William Harhouz|fr|L|65|686254602070
1ory|Martin Rossignol|fr|FE|64|596263694543
1pc9|Lucas Bretelle|fr|EF|64|624662635959
1p1h|Jean Vercruysse|fr|FG|63|656168654972
5ghy|Ewan Hatfout|fr|A|63|636468646366
5zth|Daouda Traoré|fr|FEIK|59|645555625565
1oro|Augustin Delbecque|fr|A|57|565951595662
>x4n|Elche CF|es
4f4e|Bigas|es|B|76|575466657679
4gfz|Matías Dituro|ar|A|76|757378777574
5gng|Valera|es|HCIJ|76|886772766662
5llc|David Affengruber|at|B|76|734357697683
5aft|Marc Aguado|es|EF|74|645472716969
5jz9|Víctor Chust|es|B|74|693661627671
5rxz|Facundo Buonanotte|ar|GIFK|74|747073753045
4qaz|Ezequiel Ponce|ar|L|72|747160723776
4x7n|Josan|es|IDK|72|776967726648
58kp|Gonzalo Villar|es|FGE|72|536072736968
5ewe|Fer Niño|es|LG|72|747258693478
5sf1|Martim Neto|pt|FEG|72|766970756069
1isl|Lucas Cepeda|cl|JFGH|71|817264715075
54xj|Tete Morente|es|HJIC|71|776769704565
4yks|Grady Diangana|cd|GIFK|70|816464713462
5rr6|Yago Santiago|es|JHIK|70|866165713354
5s1i|Federico Redondo|ar|FE|70|726167706676
5koj|John Donald|es|BEF|69|525457647066
5zfk|Buba Sangaré|es|DBI|69|834461676664
1lj3|Matia Barzić|hr|B|68|603647456677
5qur|Abiel Osorio|ar|LG|68|796653643581
57xv|Bambo Diaby|sn|B|67|643554546380
5nsk|Iturbe|es|A|66|666466696665
1lj1|Ali Houary|ma|GF|65|705762694154
5zaz|Adam Boayar|ma|L|64|716448642753
1s99|Álex Sánchez|es|IHGK|62|665461633838
1ie3|Rafa Núñez|do|KJIH|61|595960643544
>x4o|Red Bulls|us
4gu8|*Emil Forsberg|se|GFE|76|617579763561
5phx|Jorge Ruvalcaba|mx|JKHI|74|866470753155
3xn5|Eric Maxim Choupo-Moting|cm|LG|72|537168753866
4pjs|Ethan Horvath|us|A|69|716766707167
5wf2|Ronald Donkor|gh|EF|68|753563706265
5yn2|Julian Hall|us|LH|68|776452692770
5gs9|Dylan Nealis|us|DBIE|67|724354596778
4v03|Tim Parker|us|B|66|623144506378
5au5|Cade Cowell|us|KHJI|66|936056683477
5h0n|Jahkeele Marshall-Rutty|ca|DICK|66|815158695956
1nrj|Adri Mehmeti|us|EF|65|604055606269
5hwz|Robert Voloder|de|BC|64|662843546464
5jyv|Justin Che|us|DBI|64|722755626070
1mad|Mohammed Sofo|gh|HJI|63|786356643458
1swn|Matthew dos Santos|us|CF|63|703053545659
4vut|John McCarthy|us|A|63|626357656264
5huy|Cameron Harper|us|IDGK|62|815752654958
5yvs|Omar Valencia|pa|CHJ|62|684560625856
5s1d|Juan José Mina|co|D|61|704050565860
5r3m|Dennis Gjengaar|no|IK|60|845151615164
1q3o|Rafael Mosquera|pa|JHC|59|825348603751
5zek|Nehuén Benedetti|ar|HJ|59|675756595759
1pn4|Andy Rojas|cr|JH|57|755545602553
5qmj|AJ Marcucci|us|A|56|575751585756
1nt8|Tanner Rosborough|us|L|55|485639521755
1i02|Roald Mitchell|tt|L|54|675539521944
1sbs|Tobias Szewczyk|us|A|54|535958555349
1kzm|Aidan Stokes|us|A|53|594948565955
>x4p|RB Salzburg|at
4jky|*Haris Tabaković|ba|L|76|667452673381
54fc|Dominik Schmid|ch|CH|75|805875746773
5lak|Maurits Kjaergaard|dk|FEG|73|757072726477
5kms|Yorbe Vertessen|be|LG|72|857266713470
5vrh|Karim Konaté|ci|L|71|847056724062
1kb3|Abubakr Barry|gm|FGE|70|686567726575
4smk|Stefan Lainer|at|DI|70|686365647070
51j6|Christian Früchtl|de|A|70|736867717366
5jfd|Kévin Boma|tg|B|70|423749577171
5qom|Nikolas Veratschnig|at|DIK|70|875260666667
5rmk|Umut Tohumcu|de|FEG|70|686269735653
5y90|Frans Krätzig|de|CHFJ|70|715967736656
1izh|Tim Drexler|de|BDE|69|714251567067
5nzt|Leandro Morgalla|de|DBE|69|754154616874
1ien|Gaoussou Diakité|ml|GL|68|846460724468
1lv4|Soumaïla Diabaté|ml|EF|68|745459676565
5lju|Damir Redzic|hu|ILKG|68|837060712851
5qp5|Sota Kitano|jp|GIFK|68|676462703252
1npc|Bartosz Mazurek|pl|GFE|67|756061704751
1ilc|Anrie Chase|jp|B|66|682741486673
1m2o|Edmund Baidoo|gh|LKIG|65|776859682849
1mi9|Christian Zawieschitzky|at|A|65|636264696364
5x04|Hendry Blank|de|BC|65|673346556566
5t3s|Justin Omoregie|at|ECFH|64|635260646466
1ust|Filip Matijašević|rs|GKJF|63|725662655157
5wbz|John Mellberg|se|B|63|602946546466
1usu|Johannes Moser|at|HGJF|61|705457653348
1usv|Valentin Zabransky|at|B|61|633747526261
1v16|Aboubacar Sidik Camara|bf|JLHG|61|765955633350
1pnx|Enrique Aguilar|ch|HLJ|59|825548632755
1usw|Nikola Sarcevic|at|A|57|575858595755
>x4q|Atlas FC|mx
4jmr|Camilo Vargas|co|A|76|737476727378
5qi9|Luís Esteves|pt|FGE|76|767076795960
4ghc|Alfonso González|mx|GJFL|73|627073766971
505x|Jorge Sánchez|mx|D|73|845063716978
4kwf|Aldo Rocha|mx|EF|72|676569706673
4ujm|Gustavo Ferrareis|br|DIK|72|795964766865
4wf3|Ryan Mmaee|ma|L|72|757157722864
5gxd|Florián Monzón|ar|L|72|767154672867
1u81|Paulo Ramírez|mx|EF|71|525065626873
1u82|Víctor Hugo Ríos|mx|EFB|71|684962607072
58m8|Juan Sánchez Purata|mx|B|71|484851557171
5901|Manuel Capasso|ar|B|71|473845516981
4z98|Gaddi Aguirre|mx|B|70|704553577074
5ssz|Duk|cv|JKHI|69|816964714382
53iw|Edgar Zaldívar|mx|EF|68|705964696667
53jn|Rodrigo Schlegel|ar|B|68|363343426878
4zk4|Milton Valenzuela|ar|CHJ|67|734463686171
1u83|Sergio Hernández|mx|HECF|66|695564655344
5723|Adrián Mora|mx|B|66|643244426477
5kwq|Jorge Alejandro Rodríguez|mx|C|65|852847446056
5eg7|Rivaldo Lozano|mx|HCJ|64|784358665768
1u84|Luis Mario Gamboa|mx|KJI|62|656260642951
5ky5|Antonio Sánchez|mx|A|61|665861636657
>x4r|Coventry City|en
4jo6|Matt Grimes|gb-eng|EF|76|566177757071
5n6z|Carl Rushworth|gb-eng|A|76|767575777675
514l|Gustavo Hamer|nl|HGJF|75|707378757274
52pc|Ephron Mason-Clark|jm|HJ|75|867169763678
54tl|Frank Onyeka|ng|EF|75|756668747379
5e5m|Milan van Ewijk|nl|DI|75|925867736872
5e7e|Jack Rudoni|gb-eng|GFE|75|717174776474
4y82|Taiwo Awoniyi|ng|L|74|667360693273
547r|Haji Wright|us|LHJ|74|837361713375
5gou|Tatsuhiro Sakamoto|jp|IK|74|756671786264
5ihx|Bobby Thomas|gb-eng|B|74|645151577383
5szi|Aurèle Amenda|ch|BD|74|682853547377
1kti|Caleb Yirenkyi|gh|FBE|73|756567737089
4zlf|Jay Dasilva|gb-wls|CH|73|774870766763
51wg|Brandon Thomas-Asante|gh|LGIK|73|837164724580
56gd|Victor Torp|dk|EFG|73|617375736867
5ahl|Liam Kitching|gb-eng|B|73|624158627182
5ods|Loum Tchaouna|fr|IKL|73|867366723763
55kk|Luke Woolfenden|gb-eng|B|72|633461627275
5lnb|Kaine Kesler-Hayden|gb-eng|DICK|72|885566716565
5y3x|Sidiki Chérif|fr|L|72|867160723578
4ztj|Joel Latibeaudiere|jm|BD|71|533857617176
5dtq|Ellis Simms|gb-eng|L|71|717256653478
5e3n|Josh Eccles|gb-eng|EFG|71|696569696971
491q|Daniel Bentley|gb-eng|A|70|716768717170
5hig|Oliver Dovin|se|A|70|706868717068
47yw|Jake Bidwell|gb-eng|CH|68|564763616773
4e1l|Ben Wilson|gb-eng|A|68|706762717065
1jvr|Brau|es|C|67|694962666360
5fiz|Raphael|au|IHDC|63|845553664566
5y8p|Kai Andrews|gb-wls|FGE|62|725660645763
>x4s|SJ Earthquakes|us
4jq4|*Timo Werner|de|HLJG|76|917368763566
53p4|Eduard Löwen|de|FEG|74|657174727083
1nug|Beau Leroux|us|FE|72|726867716573
4mx1|Angus Gunn|gb-sct|A|71|727169717270
5afn|DeJuan Jones|us|CHIJ|71|825765706675
5pna|Niko Tsakiris|us|GFE|71|685266726161
5r5v|Preston Judd|us|L|71|686946622180
5vtx|Daniel Munie|us|B|70|832552577077
50if|Ronaldo Vieira|gw|EF|69|715864706574
5pjb|Ousseni Bouda|bf|HILJ|68|785160712062
1l05|Jamar Ricketts|us|HC|67|915159645758
4xdj|Dave Romney|us|B|67|503258596577
54s3|Jonathan González|mx|FE|67|715764716863
5lh6|Benjamin Kikanović|us|DJH|67|875853686163
1nt3|Reid Roberts|us|BCE|66|612343446677
4zb8|Vítor Costa|br|CHFJ|65|765459646064
5361|Ian Harkes|us|FE|65|665763646071
5ubf|Luka Jovanović|au|L|65|796252663467
57li|Paul Marie|fr|DCIH|64|754956655960
5rrl|Darius Johnson|gd|HJ|63|885252642458
1nso|Max Floriani|us|B|62|623451446265
5hm6|Jack Skahan|us|FIGK|62|594760674861
5pry|Noel Buck|gb-eng|FEK|61|605858645562
4vnp|Earl Edwards Jr.|us|A|60|616061606161
1sw2|Jack Jasinski|us|D|59|622643495761
1os5|Nick Fernandez|us|FGE|58|614954564856
1svx|Nonso Adimabua|ng|L|57|645638541967
1oci|Francesco Montali|us|A|54|585451545851
1i5o|Nate Crockford|us|A|53|515355505157
1ns0|Edwyn Mendoza|us|EF|53|603646515051
>FCH||de2
4mtj|*Patrick Mainka|de|B|76|514451537882
4tlg|*Marnon Busch|de|DBIE|72|785364686774
4z4s|Mathias Honsak|at|HJLC|72|826968725769
53cx|Budu Zivzivadze|ge|L|72|667258673573
5hr8|Jan Schöppner|de|EF|72|655762637480
5kua|Marvin Pieringer|de|LGF|72|577159703579
5mqq|Julian Niehues|de|EF|72|526161647379
4sk1|Leart Paçarada|xk|CHJ|71|664773716568
4wwt|*Jonas Föhrenbach|de|CHB|71|684360637072
5jp8|Tim Siersleben|de|B|71|624251557273
5pqp|Frank Feller|de|A|70|747170717473
4i1i|Thomas Dähne|de|A|69|726561737267
56pb|Marcel Costly|de|IDLK|69|885760705772
5doa|Sirlord Conteh|de|LIK|69|956456703763
5kwh|Luca Kerber|de|FE|69|636265696772
5r4e|Oualid Mhamdi|ma|DI|69|825962646469
598w|Mikkel Kaufmann|dk|LHIJ|68|796754652571
5by5|Christian Conteh|de|ILGK|68|916051742858
5xk5|Michael Heule|ch|CH|68|715361696159
1mou|Paul Hennrich|de|HJGL|67|776266673855
57wx|Maximilian Breunig|de|L|65|586552622668
1pjm|Adam Kölle|de|B|63|453538416369
1pwn|Yannik Wagner|de|HLJ|60|676054643050
1v11|Marko Zrilić|hr|EF|59|594352555767
5mve|Paul Tschernuth|at|A|59|606160606058
1v0z|Felix Mark|de|A|58|605957606058
>x4t|Atl. Nacional|co
4o7i|Cristian Arango|co|LGJH|76|687869743570
4r2q|Alfredo Morelos|co|L|76|707666724377
4l5r|Mateus Uribe|co|FE|74|727573687571
4l95|William Tesillo|co|BC|74|622962677574
4lko|Franco Armani|ar|A|74|737268757377
44eu|Edwin Cardona|co|GJHF|73|477378723368
4ly7|Milton Casco|ar|CDF|73|736671786972
5322|Felipe Román|co|DI|73|825666646575
56xn|Jorman Campuzano|co|EFB|73|734061677173
1qoh|Juan Manuel Rengifo|co|GFE|71|766871725965
51aj|Andrés Sarmiento|co|HJ|71|756965722764
5ebl|Juan Manuel Zapata|co|GFE|70|786767686566
1l4s|Simón García|co|B|69|704253577169
4u8j|Marlos Moreno|co|HIJK|69|876260692854
57su|Ian Poveda|co|KIFE|68|765762723352
5bgl|César Haydar|co|B|68|623045536865
5tl7|Kevin Parra|co|GJFH|68|736262723245
5v7m|Elías Cabrera|ar|HGLJ|68|706666746063
5vlx|Samuel Velásquez|co|C|68|714360666353
5o5o|Luis Miguel Marquínez|co|A|67|696460696963
1nsu|Nicolás Rodríguez|co|IKGF|66|676160703046
59uo|Andrés Reyes|co|B|64|633340476369
1nd2|Elkin Rivero|co|FE|63|705865635157
1s3z|Yeicar Perlaza|co|D|63|674444646155
1t60|Néider Parra|co|B|59|622638396062
1on1|Juan José Rosa|co|KI|57|855344602656
1sh1|Matías Lozano|co|GF|57|654653653446
1t5z|Edimer Zea|co|A|56|585755595854
1tbi|Felipe Marín|co|FE|56|664252564645
1un3|Xavi Ríos|co|D|55|632645495248
>x4u|Palermo|it2
4pvp|Joel Pohjanpalo|fi|L|76|727766734283
5225|Gabriel Strefezza|br|ILKG|76|846873773245
4tli|Antonio Palumbo|it|GF|75|786975766676
4a8w|Jesse Joronen|fi|A|74|737272747374
4t4q|Mattia Bani|it|B|74|554355587481
4tz7|Hernani|br|EFG|74|556971727273
559g|Tommaso Augello|it|CH|74|795872726874
58y2|Filippo Ranocchia|it|FE|73|836973746676
5t1q|Niccolò Pierozzi|it|DIB|73|866565726775
4ppw|Pietro Ceccaroni|it|B|72|686166657275
5714|Giangiacomo Magnani|it|B|72|654250567277
58x0|Jacopo Segre|it|FGE|72|806868716981
5f8b|Matteo Brunori|it|LG|72|817264754874
5idz|Jérémy Le Douaron|fr|LG|72|746867725279
4q4r|Emmanuel Gyasi|gh|IGDF|71|806364735066
539a|Dennis Johnsen|no|LHGJ|71|927067744266
55y8|Nahuel Estévez|ar|FE|71|627073736761
592j|Claudio Gomes|fr|FE|71|866570776969
5rgc|Patryk Peda|pl|B|71|745264636980
4j8l|Federico Barba|it|BC|69|663159616872
4s1y|Alexis Blin|fr|EF|68|505464626478
5jic|Tommaso Cassandro|it|BD|68|614861626873
1owm|Mattia Fortin|it|A|67|676966706761
1pv0|Andrea Bozzolan|it|CH|65|634457636165
>x4v|Charleroi|be
4t18|Patrick Pflücke|de|IHGK|76|786774785154
5yhj|Parfait Guiagon|ci|HFJE|74|717070782659
588h|Antoine Bernier|be|IHK|71|796865733771
5922|Aiham Ousou|sy|B|71|753159677076
5u6v|Check Keita|fr|B|71|373044527174
5s6b|Martin Delavallée|be|A|70|706966687068
5sas|Kévin Van Den Kerkhof|dz|DI|70|826666686375
5b03|Aurélien Scheidler|fr|L|69|437057663179
5nn6|Mohamed Koné|ci|A|68|686864706864
5edj|Mardochée Nzita|be|C|67|614662686453
5vyl|Jakob Napoleon Romsaas|no|LGF|67|776461653664
5y6i|Adama Bojang|gm|LIGK|65|696250633666
5gy1|Antoine Colassin|be|GLHF|64|756258672258
5wzh|Freddy Mbemba|fr|HJ|64|796253662654
5xyd|Severin Nioule|ci|HIJK|64|895853662350
1l1m|Massamba Sow|fr|BDE|63|643041486662
1pto|Yassine Khalifi|ma|EFG|60|665460675360
1vqn|Isaac Cissé|ci|EF|60|623450465960
1kss|Yoann Cissé|fr|FE|59|545261654740
1j9k|Amine Boukamir|ma|EF|57|523549535949
5w9c|Noah Solheid|be|BE|57|582640465760
1v7q|Naël Piron|be|B|53|633141375357
1v7p|Arthur Cremer|be|A|52|505254565049
1vd7|Boubakar Dembaga|fr|EF|52|613748494955
>x4w|Independiente|ar
4ulq|Gabriel Ávalos|py|L|76|687564744585
4ly5|Rodrigo Rey|ar|A|75|747371767476
5hh1|Santiago Montiel|ar|IHGK|74|807070776668
5l1t|Kevin Lomónaco|ar|B|74|724967717475
4dlv|Santiago Arias|co|DI|73|725367717169
4lxt|Iván Marcone|ar|EFB|73|446571687077
4n7g|Maximiliano Meza|ar|FKIE|73|697173766873
4w8v|Leonardo Godoy|ar|DIK|73|835760706879
4wbs|Chimy Ávila|ar|LIKG|73|727369725278
5k1n|Santiago Mele|uy|A|72|726866747271
5uln|Matías Abaldo|uy|HIKJ|72|836766734546
5fy7|Franco Calderón|ar|B|71|613648516981
5mli|Facundo Zabala|ar|CH|70|785262686564
5uno|Sebastián Valdéz|ar|B|70|512945487065
1icl|Juan Manuel Fedorco|ar|BDE|69|513842497171
1kis|Lautaro Millán|cl|FGIK|69|715570716362
4rl1|Luciano Cabral|cl|GFE|69|816367704762
1jcs|Maximiliano Gutiérrez|cl|IDK|68|815362676072
1r2n|Mateo Pérez Curci|ar|FE|65|695063676360
56s9|Joaquín Blázquez|ar|A|65|635964686368
1igc|David Martínez|ar|EF|64|624555616568
1lqa|Jonathan de Irastorza|ar|CH|60|723457585357
1t9w|Felipe Tempone|ar|L|57|645939482057
1t0q|Facundo Valdéz|ar|LJ|56|555642632156
>x4x|Portland Timbers|us
4usp|Vincent Janssen|nl|LGFE|76|677469724889
5hxu|Alexander Aravena|cl|HJL|73|827063752467
5jyb|David da Costa|pt|GJFH|73|766671773447
59b1|Cole Bassett|us|EFHJ|72|686369706867
53vj|Kristoffer Velde|no|HIJK|71|816865744363
5nnv|Antony|br|HIJK|71|895963724057
5pd2|Finn Surman|nz|B|71|653349566982
4cor|Diego Chará|co|EF|69|655260666770
54cn|James Pantemis|ca|A|69|726860697268
575m|Brandon Bye|us|DI|69|755860636576
5b34|Kamal Miller|ca|B|69|754858596680
5r0s|Kevin Kelsy|ve|L|68|726651642765
5go7|Joao Ortiz|ec|EF|67|726862676572
5jxj|Jímer Fory|co|CHEJ|67|745060646176
4xdl|Ariel Lassiter|cr|HILC|65|786458663857
5hg6|Juan David Mosquera|co|DIK|65|795260705866
5v21|Alex Bonetig|au|B|64|582950536275
5ang|Omir Fernandez|us|HIGJ|62|775357664451
1nx8|Ian Smith|us|CHJ|61|563750496057
4r14|Eric Miller|us|CDBH|60|553751585970
5icr|Zac McGraw|ca|B|60|404152495970
1pnb|Gage Guerra|us|L|59|595642552460
5auq|Trey Muse|us|A|54|565553575656
5l6v|Hunter Sulte|us|A|53|545453575447
6002|Sawyer Jura|us|CD|53|653345514651
>x4y|Charlton Athletic|wen
4v8p|Emily van Egmond|au|EF|76|566474707580
1ugk|Sophie Whitehouse|ie|A|75|757066767575
5oo4|Ashleigh Neville|gb-eng|DC|75|737073727479
1k63|Anna Koivunen|fi|A|74|747268737474
5whz|Lorena Azzaro|fr|LG|74|687560743466
1uma|Kiera Skeels|gb-eng|B|73|562649577666
1vpm|Leah Davidson|au|EF|71|674462697067
1ugq|Lucy Fitzgerald|gb-eng|GF|70|596365693756
5opt|Elisha N'Dow|gb-eng|B|70|534257577075
1l4v|Katie Lockwood|gb-eng|GFI|69|687261683960
1ugl|Anna Pedersen|gb-eng|A|68|686961676865
1vpu|Grace Johnston|au|D|68|673557676760
5vco|Paula Partido|es|ILGD|67|627064693638
1ugm|Ellie Mason|gb-nir|B|65|562344526765
5pyh|Carla Humphrey|gb-eng|FE|65|675263686262
5opw|Jodie Hutton|gb-eng|JCBH|63|346470635964
1ony|Lucia Lobato|ie|B|62|562444476266
1ugn|Charlotte Newsham|gb-sct|C|62|652850536060
5pmx|Mary McAteer|gb-wls|KLI|62|616160633153
1unb|Lizzie Waldie|gb-eng|B|61|502240386459
1ugr|Glória Siber|hu|L|60|586146592253
5szx|Keira Flannery|gb-eng|GF|60|684954595458
>x4z|Club Pachuca|mx
4wi3|Oussama Idrissi|ma|JH|76|757674783572
4xzc|Eduardo Bauermann|br|B|74|743145627482
56mo|Sergio Barreto|ar|B|74|803047517382
59bj|Carlos Moreno|mx|A|74|757773727574
1u7o|Elías Montiel|mx|FEG|73|636675736750
4zuf|Christian Rivera|co|EFG|73|496267677174
420y|Salomón Rondón|ve|L|72|407365693375
4mdz|Kenedy|br|KJIH|72|666970756066
5sdm|Adrián Alcaraz|py|LJH|71|796954701953
1u7n|Alán Bautista|mx|FGE|70|706071714858
51qo|Francisco Venegas|mx|CB|70|695565646869
4imh|Rodolfo Pizarro|mx|GJFH|69|726367735061
5t08|Javier Nicolas Vallejo|ar|JKH|69|866462724364
4y3x|Alan Mozo|mx|D|68|785064676374
1u7r|Alexéi Domínguez|mx|KI|67|676570683842
1u7t|Carlos Sánchez|mx|DCI|66|614461656359
5h2i|Mauricio Isais|mx|CH|66|706262626354
1u7q|Jorge Berlanga|mx|BD|64|673543456566
1u7v|Lenin Rodríguez|mx|EF|64|594861626451
1sje|José Eulogio|mx|A|63|646165696460
1u7w|Gael Álvarez|mx|GF|63|445864663446
5nf3|Illian Hernández|mx|L|60|686050572766
>x50|Genoa|it
4xa0|Djibril Sow|ch|FE|76|767373757478
541g|Leo Østigård|no|B|76|503753627580
577t|Morten Frendrup|dk|EF|76|766166757469
4z6t|Justin Bijlow|nl|A|75|757475767573
55sj|Hamed Junior Traoré|ci|HJ|75|817071765661
58jh|Johan Vásquez|mx|B|75|533560627774
5l4d|Brooke Norton-Cuffy|gb-eng|DI|75|824966757068
5nkl|Vitinha|pt|LG|75|737667773871
5rsw|Tommaso Baldanzi|it|GF|75|767272764542
52br|Aarón Martín|es|CH|74|505475757359
5i83|Lorenzo Colombo|it|L|74|767655723075
55wq|Junior Messias|br|FG|72|787370776049
5xbx|Alessandro Marcandalli|it|B|72|614051527273
4f2n|Stefano Sabelli|it|DI|71|653959617058
5o1g|Mikael Egill Ellertsson|is|FDCG|71|677068736869
5vhe|Alan Matturro|uy|B|70|643054557171
5j6r|Mario Mitaj|al|CH|69|773565696268
5x3m|Elias Havel|at|LJH|69|896762672867
1ofg|Franz-Ethan Meichtry|ch|GHIF|68|706759714860
1vgm|David Puczka|at|CH|68|636167646459
5tsa|Sebastian Otoa|dk|B|68|583549506869
1if0|Franz Stolz|at|A|67|686564666866
1pnt|Amorim|br|FE|67|616063745958
1mrw|Lorenzo Venturino|it|IHKJ|65|695358652354
1sq7|Samuel Wiafe|it|FG|62|665859665158
4ty0|Daniele Sommariva|it|A|62|645662686459
1quz|Ernestas Lysionok|lt|A|59|565856625659
>H96||de2
4zvp|Marcel Hartel|de|GFJE|76|727374765965
59hq|Benjamin Källman|fi|LG|72|816959692380
5mtq|Pascal Loretz|ch|A|72|727068737272
5rsm|Maurice Neubauer|de|CHDJ|72|765068686669
5m93|*Boris Tomiak|de|BEF|71|734748457180
1j0h|Lars Gindorf|de|GL|70|637664713761
52gq|Mustapha Bundu|sl|KGLI|70|856664714471
5bft|Virgil Ghiță|ro|B|70|704453526881
5ml3|Stefán Teitur Þórðarson|is|FE|70|636668686666
5e2n|Jean Hugonet|fr|B|69|674663616974
5yfq|Kolja Oudenne|se|HIGJ|69|776266703958
1p68|Ime Okon|za|B|68|773046596872
5dxq|Benedikt Pichler|at|LG|68|736661643372
5ebz|Waniss Taïbi|fr|FGJH|68|525768695667
1k2q|Hayate Matsuda|jp|IHCD|67|864059685849
1k2r|Husseyn Chakroun|lb|JGHL|67|765662712149
5l57|Bastian Allgeier|de|BID|67|763963646576
5413|Leo Weinkauf|de|A|66|656753716569
5mzd|Franz Roggow|de|EFB|65|615962626370
1ube|Tom Hobrecht|de|LH|62|616555652045
1irt|Noah Engelbreth|de|EFB|61|553352526159
1uwb|Taycan Etçibasi|de|LGH|59|685950642656
1v3n|Alexander Vogel|de|GHJF|59|654961603646
1n2h|Denis Husser|de|L|58|605540532265
1r4p|Mwisho Mhango|mw|FGE|58|704455684448
1v3j|Yunus Ünal|de|JCKH|58|635453624046
1pyt|Jonas Schwanke|de|A|57|605756596051
1pys|Taycan Kurt|de|JLKH|55|744848572544
>x51|Angers SCO|fr
50yb|Jordan Lefort|mr|B|76|652665667777
49x6|Anthony Lopes|pt|A|75|757164797572
4t6k|Haris Belkebla|dz|EF|75|434971717075
5jev|Ousmane Camara|ml|B|75|475060587480
4wdr|Carlens Arcus|ht|DI|74|794468686977
5vaj|Lilian Raolisoa|fr|DI|74|775463727163
4wti|Branco van den Boomen|nl|FE|73|437280686272
5s4d|Louis Mouton|fr|GFE|73|715570776473
5s4h|Yassin Belkhdim|ma|FEIG|73|555970717172
5t5h|Jacques Ekomié|ga|CH|73|753260676970
5v5u|Amine Sbaï|ma|HLJ|73|776866783257
1oev|Prosper Peter|fr|L|72|727156693870
5ue4|Amine El Ouazzani|ma|L|72|707061692073
5wva|Emmanuel Biumla|fr|B|70|624553597170
5dtj|Jim Allevinah|ga|IHDC|69|806864714749
1i0l|Anthony Bermont|fr|HJ|68|745463715056
1r5l|Harouna Djibirin|cm|IK|68|776063703350
1lfu|Joseph Kalulu|fr|CH|67|924054595874
1m73|Marius Louër|fr|DB|67|683456596566
5ilv|Melvin Zinga|fr|A|66|666769706665
5l2m|Usman Simbakoli|cf|L|66|826748592867
1ifh|Oumar Pona|ml|A|62|626357636259
1trh|Bané Diatta|fr|EF|60|664255615762
>x52|KVC Westerlo|be
51u5|Doğucan Haspolat|tr|EF|76|605673727071
1iv6|Yang Min Hyeok|kr|IHKJ|69|756662733148
5e16|Thomas Van Den Keybus|be|EHIF|69|635466696463
5nbc|Isa Sakamoto|jp|GLF|69|746761722141
4qhg|Serhiy Sydorchuk|ua|EF|68|586561636874
5o93|Fabio Ferraro|be|CHJ|68|685761696144
5r0y|Cameron Congreve|gb-wls|IKHJ|68|756265714853
5l29|Cisse Sandra|be|LIGK|67|706565725267
5o6l|Norman Bassette|be|L|67|846551673169
5z32|Reno Münz|de|BCEF|67|863760636673
1nz6|Afonso Patrão|pt|LGK|65|766149692467
5ysa|Lasse Flø|dk|DIK|65|714657636164
1l7c|Dylan Ourega|fr|CHJ|64|655357606068
5gmp|Seiji Kimura|jp|B|64|632747496169
5uon|Andreas Jungdal|dk|A|64|676157676763
1i85|Amando Lapage|be|B|62|633840486172
5vrc|Ibrahim Fofana|ci|FE|62|675460635968
1p1n|Reda Laalaoui|ma|FE|61|625461615459
1m9y|Felix Emmanuel Tsimba|ch|LK|60|666047561862
5sb9|Karol Borys|pl|EF|60|635556696145
58uz|Bill Lathouwers|be|A|59|625756636257
1q0g|Lucas Mbamba-Muanda|be|DI|58|632451445463
1sau|Shunsuke Saito|jp|KI|58|736151612859
1sb0|Naoufal Bohamdi-Kamoni|be|JKH|57|724456612148
1t93|Jahnilo Wiegel|sr|A|57|665562566650
1sji|Michée Ndembi|be|B|56|662547385858
1vda|David Amegnaglo|fr|KJGI|55|715749552850
>x53|Monza|it
54vx|Matteo Pessina|it|FE|76|677074757374
5efo|Andrea Colpani|it|GF|76|767575766663
52vf|Samuele Birindelli|it|DBI|75|875566736961
50o3|Dany Mota|pt|LG|74|777366743365
53f7|Patrick Cutrone|it|LG|74|747565723472
5578|Ricardo Mangas|pt|CH|73|756667736775
4plw|Patrick Ciurria|it|GIFK|72|797172735852
52yv|Demba Thiam|sn|A|72|707270767069
4mi1|Keita Baldé|sn|LG|71|826969743071
5038|Idrissa Touré|de|ID|71|696268716278
5iaw|Andrea Carboni|it|B|71|493857627468
53cc|Filippo Delli Carri|it|B|70|413746497081
1jtd|Gustavo Varela|pt|L|68|676951672362
5yqp|Lorenzo Lucchesi|it|B|68|553547556875
1idj|Ebenezer Akinsanmiro|ng|FE|67|736767686166
5bif|Valentin Antov|bg|B|67|553849596766
5nzo|Nicolas Galazzi|it|GF|67|756765694259
5rgr|Semuel Pizzignacco|it|A|67|686466706862
1jel|Leonardo Colombo|it|FE|65|695359656467
1obs|Jay Robinson|gb-eng|GLIK|65|756559682854
1qf1|Adam Bakoune|it|DI|65|644050586363
5r4l|Omari Forson|gb-eng|IK|65|726063693148
1lta|Eddy Kouadio|it|B|62|613041496361
1m2g|Kevin Martins|it|IK|62|855453663353
>x54|Başakşehir|tr
555o|Eldor Shomurodov|uz|LG|76|797568764072
4epa|Edin Višća|ba|IHKJ|73|707472764760
52l1|Christopher Opéri|ci|CH|73|786170726871
5575|Andreas Skov Olsen|dk|IKGL|73|837470743969
5699|Yusuf Sarı|tr|IK|73|846969783355
5h6u|Emin Bayram|tr|B|73|564260707473
4k2a|Davie Selke|de|L|72|707253653779
521n|Muhammed Şengezer|tr|A|72|747169737471
56i6|Jerome Opoku|gh|B|72|594354597281
4pvz|Olivier Kemen|cm|EF|71|776765726781
1pyo|Abbosbek Fayzullaev|uz|IHKJ|70|706770734654
5bh1|Michał Karbownik|pl|CFDH|70|834567756259
5qpt|Bertuğ Yıldırım|tr|L|70|676954673876
4y4p|Nuno da Costa|cv|LHJ|69|786861683068
54g3|Umut Bozok|tr|LG|69|717061693366
558g|Ousseynou Ba|sn|B|69|673147536878
5gzh|Umut Güneş|tr|EF|69|655370696566
5mm2|Ivan Brnić|hr|HJ|69|766664714252
4s2x|Ömer Ali Şahiner|tr|DCFI|68|746765716269
5hcw|Jakub Kałuziński|pl|EF|68|665667676264
4ewj|Onur Bulut|tr|DI|67|746165676367
51vp|Berkay Özcan|tr|FGLE|67|686468695470
41gs|Volkan Babacan|tr|A|66|656564656570
5ndr|Onur Ergün|tr|EF|66|456264636570
1ida|Hamza Güreler|tr|B|65|643553486469
5wo8|Deniz Dilmen|tr|A|65|666460676660
5yew|Batuhan Çelik|tr|L|60|666046612154
>x55|FC Famalicão|pt
55tu|Lazar Carević|me|A|76|757573757574
1irf|Sorriso|br|IHKJ|75|807268763052
4x1p|Gil Dias|pt|IKD|74|746771756268
5y6y|Óscar Aranda|es|HLIJ|74|787267802966
5xze|Rodrigo Pinheiro|pt|DI|73|803964706972
5ycz|Mathias de Amorim|pt|FGE|73|706570756468
55pp|Tom van de Looi|nl|EFB|71|686669716875
1kod|Gustavo Garcia|br|DI|70|784062726363
524u|Ivan Zlobin|ru|A|70|696864706969
5x3h|Finn van Breemen|nl|B|70|633151586974
5fhi|Leonardo Realpe|ec|B|69|622649526875
1k6g|Paulo Moreira|pt|FGE|68|696471675664
1l65|Pedro Santos|pt|IFGK|68|775864703348
1neo|Pedro Bondo|ao|CH|68|794055686166
5jpu|Georgios Koutsias|gr|L|67|866756692361
1pui|Umar Abubakar|ng|L|66|716644612765
1w5k|Tamás Szücs|hu|FE|65|705764675165
5s69|Leny Meyer|ch|CHJ|65|614761656061
1r0b|Mathis Jangéal|fr|GF|64|685961664449
5z4u|Marcos Peña|es|FE|64|635463685449
1mg7|Gonzalo Pastor|es|IGFK|63|685861644051
1puj|Renan Santana|br|B|63|482836356568
1st6|Rudi Almeida|pt|L|63|656353612358
5zoa|Roméo Beney|ch|KLI|63|656152651958
1ljm|Gabriel Cabral|br|A|62|665958656665
1sl9|Vojin Serafimović|rs|B|61|513234366370
1qro|Lamine Bèye|sn|GF|60|605458593467
>x56|Stade de Reims|fr2
57fm|Keito Nakamura|jp|HJLG|76|857470774175
5k38|Théo Leoni|be|FE|73|706772726970
5kst|Daouda Guindo|ml|CH|73|844962726969
4vl2|Jordan Siebatcheu|us|L|72|527161703976
5j22|Sambou Soumano|sn|L|72|697458722856
5xve|Oumar Diakité|ci|L|72|827157702171
4ugn|Akieme|es|CH|71|815256686677
5f9t|Joseph Okumu|ke|B|71|784156626978
5l1q|Reda Khadra|de|GHLF|71|856567774967
5h7f|Youssef El Kachati|ma|L|70|897259703061
5y8r|Mory Gbane|ci|EFB|70|464159616781
5a63|Mohamed Daramy|dk|LJHG|69|836765732766
5y91|Tom Ritzy Hülsmann|de|A|68|676666696768
1i0r|Yaya Fofana|ci|FE|67|725462716262
1nyo|Martial Tia|ml|GFE|67|686165704663
5ule|Samuel Kotto|cm|B|67|713553576381
1qfa|Elie N'Tamon|ci|B|66|413346506671
4dfm|Alexis Sauvage|fr|A|66|696763666963
5167|Yohan Demoncy|fr|LGF|66|656166685776
5qdl|Amine Salama|fr|LHGJ|66|856456652458
5krn|John Patrick|ie|FE|65|745558675774
1ls6|Quentin Paris|fr|LJGH|64|736052692557
1mty|Hafiz Umar Ibrahim|ng|L|64|796244602666
5jxo|Armel Zohouri|ci|DB|61|663052565864
1pd7|Soumaïla Sylla|gn|A|60|615860596158
1vwb|Tidiane Diarrassouba|fr|KI|59|686052602248
1t0e|Jean Mambuku|it|D|58|652450505557
1vwa|John Otomewo|ng|EF|57|613651595359
1vwc|Arone Gadou|fr|L|57|645746532349
5k53|Edin Omeragić|ch|A|57|625053586256
>x57|SK Brann|wno
5azz|Amalie Eikeland|no|IFK|76|796872744156
1urd|Mia Authen|no|B|74|674054637571
5uy3|Lauren Davidson|gb-sct|LK|74|797566713767
1urg|Karoline Haugland|no|FG|73|676972726363
1k57|Joanna Tynnilä|fi|BC|71|644161677268
5w1n|Brenna Lovera|us|LH|71|637155694866
5azv|Cecilie Redisch Kvamme|no|D|70|673359646962
1ur6|Josefine Birkelund|no|DI|69|743862626458
1mam|Nea Lehtola|fi|CD|68|674254596657
1uri|Anna Aahjem|no|L|68|706755653163
5b2l|Heidi Ellingsen|no|FE|68|656064665866
1ur8|Tomine Svendheim|no|C|67|713857576265
1ur9|Emma Peuhkurinen|fi|FE|67|685863676569
1urf|Carina Wik Alfredsen|no|EF|67|705564646663
1mt3|Stella Nyamekye|gh|FE|64|685963665761
1ur7|Sandra Stavenes|no|A|64|666360686664
1ur5|Monica Isaksen|no|L|63|636353622160
5utb|Diljá Ýr Zomers|is|JH|63|635964612962
1urh|Maria Flister|no|A|62|605963646061
1ura|Maren Johnsen|no|FE|57|694452595352
>x57|SK Brann|no
4jnn|Sondre Tronstad|no|EF|72|556368706973
50bt|Jacob Sørensen|dk|EF|72|635566677075
4gxp|Mathias Dyngeland|no|A|69|706768687070
53uf|Fredrik Knudsen|no|B|69|353147456882
5qjp|Kristian Eriksen|no|GLFE|69|716865704470
4hgw|Bård Finne|no|LJKH|68|776861702771
4tsz|Joachim Soltvedt|no|CH|68|735966616470
5ald|Vetle Dragsnes|no|CDBH|68|815464646178
5jme|Noah Jean Holm|no|LKI|68|706753663179
1mv5|Denzel De Roeve|be|DI|67|663655626669
502r|Niklas Castro|cl|JH|67|726664694262
57sw|Rabbi Matondo|gb-wls|HJLG|67|906460693844
5rvc|Sævar Atli Magnússon|is|KLI|67|786560693765
5t84|Kristall Máni Ingason|is|LGFE|66|746564684657
5bjp|Thore Pedersen|no|DCBI|65|685260646270
5gv9|Simen Vidtun Nilsen|no|A|65|666262656664
5lov|Ulrik Mathisen|no|KLIG|65|745862675461
1inv|Eggert Aron Guðmundsson|is|FE|64|625961664864
5mq5|Niklas Jensen Wassberg|no|FEJG|64|656061665948
59as|Sakarias Opsahl|no|FE|63|646364636164
1pk4|Kjartan Már Kjartansson|is|EF|59|553853565760
1qpm|Nana Kwame Boakye|gh|B|59|502946515767
5x5n|Jonas Torsvik|no|C|59|673946575653
1jpc|Lars Remmem|no|FE|58|645051575255
1tby|Cheikh Mbacke Diop|sn|B|58|463041385962
5yk4|Tom Bramel|nl|A|55|545554565455
1odj|Julian Lægreid|no|JH|53|685444542646
>x58|Parma|it
5f22|Adrián Bernabé|es|FG|76|747075797057
5esa|Enrico Delprato|it|BD|75|795465707674
5fca|Hans Nicolussi Caviglia|it|EF|75|596877756967
5jmi|Emanuele Valeri|it|CH|75|777073747167
5lsz|Mandela Keita|be|EF|75|756265777375
5jym|Abdoulaye Ndiaye|sn|B|74|613651547472
5wi1|Matija Frigan|hr|L|73|787360723770
5h61|El Bilal Touré|ml|HLJ|72|817163732370
5hx8|David Romero|ar|LG|72|797355703963
5j1w|Oliver Sørensen|dk|FG|72|706768726873
52n6|Pontus Almqvist|se|KI|71|756762743844
5jmc|Botond Balogh|hu|B|70|533350517270
5vbw|Christian Ordoñez|ar|FE|70|795364736767
5yuc|Mariano Troilo|ar|B|70|363047466976
59xw|Lautaro Valenti|ar|B|69|645155596975
5teh|Edoardo Corvi|it|A|69|696666696967
5uen|Benjamin Cremaschi|us|FGIK|68|735764726055
5yrj|Giovanni Daffara|it|A|67|666766676666
1mdb|Sascha Britschgi|ch|DI|65|613054586458
5wai|Nesta Elphege|fr|L|65|526447593073
5xjb|Rachid Kouda|it|FE|65|875260675672
5sph|Franco Carboni|ar|CHJ|63|544055586261
5z9c|Peter Amoran|se|B|63|592845506267
>x59|AGF|dk
5fj5|Gift Links|za|HICJ|76|946472746871
5dtt|Kristian Arnstad|no|JFHE|74|786970776471
5i3u|Tobias Bech|dk|KI|73|747068755776
4yvo|Frederik Tingager|dk|B|72|633851537083
52s3|Mikael Anderson|is|FG|72|766769756877
5bhr|Magnus Knudsen|no|FE|72|726471746672
5fkw|Eric Kahl|se|B|72|785061657278
2uf8|Jesper Hansen|dk|A|71|726869677271
4diw|Jens Jønsson|dk|EF|71|685663687074
57wz|Kevin Yakob|iq|FE|70|636669706468
4kre|Nicolai Poulsen|dk|FE|69|555970686674
5dk6|Rasmus Carstensen|dk|ID|69|735865686372
586m|Tobias Mølgaard|dk|B|68|694458656775
5kqd|Markus Solbakken|no|FE|68|786167666166
5855|Colin Rösler|no|B|67|653251576576
5r6i|Jacob Andersen|dk|IDK|67|724966676467
55k9|Mads Hedenstad|no|A|66|676566686764
5dk7|Sebastian Jørgensen|dk|KI|66|646665682963
1nz5|Frederik Emmery|dk|JH|65|775961683544
4z6p|Janni Serra|de|L|65|536555603973
5gn5|Youssouph Badji|sn|L|64|656352632969
5lwm|Jonas Jensen-Abbew|dk|B|64|763448566369
1l13|Luka Callø|dk|B|63|633349586363
1ktq|Richmond Gyamfi|gh|HLJ|62|795855642561
1pdo|Stefen Tchamche|dk|L|60|785950591960
1sku|James Bogere|ug|L|58|635843582553
1ovu|Oskar Haugstrup|dk|FE|57|495156575642
>x5a|Middlesbrough|en2
5gx1|Sebastian Berhalter|us|EF|76|716577706978
5s3i|Radek Vítek|cz|A|75|757274767574
5vtz|Max Arfsten|us|HCIJ|75|776667796372
5f24|Morgan Whittaker|gb-eng|IGLK|74|777368743867
5gvd|Aidan Morris|us|EF|74|735362717084
3zn0|Luke Ayling|gb-eng|BDI|73|535865697474
4z5l|Callum Brittain|gb-eng|DI|73|795267716675
505r|Riley McGree|au|HGIJ|72|776769736373
52cb|Alfie Jones|ca|B|72|644059597178
5mmd|Adilson Malanda|fr|B|72|773653607279
56v9|Neto Borges|br|CHBE|71|675065676878
5llv|Tommy Conway|gb-sct|LHGJ|71|816959713565
5o9n|Ashley Phillips|gb-eng|B|71|664056607176
1m2w|Will Lankshear|gb-eng|L|70|667053662972
4wm0|George Edmundson|gb-eng|B|70|683551576980
5nc2|Jeremy Sarmiento|ec|HJG|70|796565743758
5o8k|David Strelec|sk|L|70|686956683465
57dx|Sol Brynn|gb-eng|A|69|696867696969
5dvv|Kyle Joseph|gb-sct|LHIJ|69|756660685278
5mcv|Alex Bangura|sl|CH|68|933755686076
5ndq|Myles Peart-Harris|gb-eng|HILJ|68|686265675771
5xln|Abdoulaye Kanté|ci|EF|68|634459666670
5zp6|Leo Castledine|gb-eng|GFHE|68|746467705057
414u|Jon McLaughlin|gb-sct|A|66|656767666564
1i1f|Micah Hamilton|gb-eng|HIJK|64|806258692949
5zgz|Law McCabe|gb-eng|FEG|60|715159635459
1lcj|George McCormick|gb-eng|C|57|664251565254
1rl6|Cruz Ibeh|gb-eng|L|57|695642552158
>x5b|AJ Auxerre|fr
5uke|Kévin Danois|fr|FE|76|716374766968
5769|Romain Faivre|fr|IK|75|667275796265
5igk|Sinaly Diomandé|ci|B|74|625061587376
54wf|Danny Namaso|cm|HLGJ|73|797162772368
5myc|Bryan Okoh|ch|B|73|713154607177
5r4o|Lamine Sy|fr|DI|73|893957656956
5vyc|Rémy Labeau Lascary|fr|LHIJ|73|767365722861
5y4f|Clément Akpa|ci|B|73|694261677472
5n0o|Marvin Senaya|gh|DB|72|694659677067
5kp0|Fredrik Oppegård|no|CH|71|806064706664
5lcf|Josué Casimir|ht|ILDG|71|826863714367
4wg9|Francisco Sierralta|cl|B|70|433352526973
5k05|Naouirou Ahamada|fr|FGE|70|646267736162
5x7f|Arthur Piedfort|be|EF|70|593254576971
5xjt|Mamadou Diop|mr|A|70|706766747071
4f4a|Paul Nardi|fr|A|69|706566707067
4xkw|Assane Dioussé|sn|EF|69|544764726664
59h7|Theo Bair|ca|L|69|746651642980
5n99|Lasso Coulibaly|ci|IK|68|885558713360
5myf|Sékou Fofana|ci|CH|67|733351606467
5wg9|Christ Makosso|cg|BDI|67|703548586771
1ocn|Telli Siwe|fr|B|66|592444486866
1lwr|Aristide Zossou|ci|HIJK|63|835255663455
1q89|Rayan Mandengue|cm|HJ|62|804655652659
5gxc|Eros Maddy|nl|IK|62|865354662750
1u9w|Lamfia Dioubaté|fr|FE|61|664659665055
1o48|Wei Xiangxin|cn|LHJ|60|675752683950
1q88|Louis Mezerette|fr|A|60|585760635858
1rc0|Yvan Zaddy|ci|EF|60|563649526061
1q87|Elikya Legros|fr|B|59|602842515959
1q8a|Ryan Rodin|fr|L|59|715444622059
1qwi|Alvin Petit Dol|fr|B|59|652536435966
1rse|Mamoudou Cissokho|fr|IK|59|594757613353
1q8b|Tidiane Devernois|fr|FE|58|634654664047
>x5c|Ind. Rivadavia|ar
5var|Alex Arce|py|L|76|747851712374
58fh|Maximiliano Salas|ar|LG|75|897270755082
1lyl|Sheyko Studer|ar|B|73|733748587282
5fep|José Florentín|py|EF|73|666765676986
4znk|Luciano Gómez|ar|CDIH|72|826264736664
5z2v|Fabrizio Sartori|ar|LKGI|71|866957693271
1n71|Tomás Bottari|ar|EFB|70|704565666471
4t8f|Ezequiel Bonifacio|ar|DICK|70|725866736572
5g9l|Iván Villalba|py|B|70|623552566965
5s4s|Leonel Bucca|ar|GKFI|70|776664726477
1hz9|Juan Manuel Elordi|ar|CHFJ|69|604569687158
1n72|Matías Fernández|ar|GIFK|69|736467713859
4yfu|Ramiro Macagno|ar|A|69|716866697168
5apa|Alex Vigo|ar|DIK|69|865662706169
5pdd|Gonzalo Ríos|ar|HIFJ|69|746364745050
5u96|Leonard Costa|uy|B|69|704753586972
1i63|Kevin Vázquez|ar|FEB|68|695768686269
1rdn|Nicolás Bolcato|ar|A|68|706664687067
5ttb|Stefano Moreyra|ar|EFG|68|654360656867
5zvk|Rodrigo Atencio|ar|GFIE|68|726470694660
1nc9|Alejo Osella|ar|DBIK|67|733049586571
5if4|Luis Sequeira|ar|GFHE|67|756067685071
5v6a|Iván Valdez|py|GHIF|67|786361694157
50ww|Victorio Ramis|ar|LJIH|66|746057683969
5veq|Emmanuel Gómez Riga|ar|A|65|676265666760
1u0g|Matías Nahuel Salvo|ar|CH|62|705052665864
1sb9|Diego Crego|ar|LJ|61|666649673243
1se2|Luciano Sábato|ar|L|60|626050572553
5xcg|Alessandro Riep|cl|HIDJ|59|774951622350
1sba|Santiago Cena|ar|B|57|613331376060
>x5d|SD Eibar|wes
5wmz|Carla Andrés|es|BEF|76|765869697775
5tw8|Carmen Álvarez|es|L|74|817363724357
1jpz|Samara Ortiz|az|DIHK|73|744067667369
1kqh|Mireia Masegur|es|B|73|454354547570
1ovk|Alimata Bélem|bf|BFCE|71|643456627463
1pfq|Aitana Zumárraga|es|DBI|71|702558557068
1jtg|Simona Botero|co|BDE|70|723953526973
1m3i|Nerea Sánchez|cl|FE|70|536260675453
5wsm|Ángeles|es|LJH|70|656659694666
1uvj|Thirsa De Meester|be|L|69|736649693157
5ohc|Anna Wellmann|de|A|69|686670696869
1lwh|Emma Moreno|es|IFDE|64|685458664063
>x5d|SD Eibar|es2
56c1|Nolaskoain|es|EBF|72|546261647180
5k4i|Magunagoitia|es|A|72|727168737269
49o6|Sergio Álvarez|es|EFB|70|526564646777
508k|Elgezabal|es|B|70|544958597175
5mxq|Imanol|es|CH|70|684767666762
5nur|Javi Martón|es|L|70|627256662574
4ab6|Arbilla|es|BCF|69|445468596675
4zyn|Jon Bautista|es|L|69|607260682664
5gox|Cubero|es|DI|69|713260626577
5rqg|Iván Gil|es|FGHJ|69|737069725860
1krd|Guruzeta|es|GHFJ|68|756266683464
4e8d|Juan Bernat|es|CH|68|656371726958
4xad|Olaetxea|es|FE|68|596865676778
5wae|Aleix Garrido|es|FE|68|756065735652
514b|Jair Amador|pt|B|67|533043436682
573t|Pejiño|es|IHKJ|67|867163703253
5o7t|Magunazelaia|es|GLF|67|746663684657
5yaf|Mada|es|GIFK|67|756664674663
5312|Alvaro Rodríguez|es|DCIH|66|644360616371
5t4t|Adu Ares|es|HIJK|66|767062672565
5nu2|Luis López|es|A|64|646360646462
1jzv|Eric|es|HJ|62|705960612856
1op9|Lucas Núñez|es|FE|60|535756625660
1pxw|Hugo García|es|IHK|59|705355592941
1q68|Korta|es|B|58|603446486158
1pxx|Sarasketa|es|HCJ|57|625754573944
>x5e|Swansea City|en2
5xik|Žan Vipotnik|si|L|76|677960702370
1oii|Joseph Opoku|gh|HLIJ|73|757070734262
4ko5|Lawrence Vigouroux|cl|A|73|757070757570
4n8o|Cameron Burgess|au|B|73|483757547381
4zlj|Josh Tymon|gb-eng|CH|73|755770706772
58in|Ross Stewart|gb-sct|L|72|687258643070
5bvz|Ben Cabango|gb-wls|B|72|602847527277
5g3c|Elijah Just|nz|GHIL|72|816967744858
5jj8|Gonçalo Franco|pt|EF|72|656469726773
5kdc|Marko Stamenić|nz|EF|71|655966706775
5kzw|Eom Ji Sung|kr|HIJK|71|856463733665
5n7o|Leo Walta|fi|GFE|71|687171726065
58hs|Adam Idah|ie|L|70|806957662378
5lez|Zeidane Inoussa|se|HJ|70|846664723666
5wsp|Ronald|br|IK|70|856463713657
4r7m|Jay Fulton|gb-sct|EF|68|525864666671
58xy|Josh Key|gb-eng|DI|68|815060676171
5h79|Stephen Welsh|gb-sct|B|68|633157626770
5ulg|Melker Widell|se|FG|68|716167705866
5y6v|Filip Lissah|cz|DCBI|68|684458676666
5xtr|Moussa Yeo|ml|HIGJ|67|736264705345
50r8|Andy Fisher|gb-eng|A|66|666468676665
5jry|Florian Bianchini|fr|LHIJ|65|836460673057
4jpr|Paul Farman|gb-eng|A|63|635863646364
>x5f|Instituto|ar
1icp|Alex Luna|ar|GLJF|75|867373744960
5dxn|Giuliano Cerato|ar|DIFK|71|836465696572
4u9u|Marcos Ledesma|ar|A|70|716662717169
4uuw|Jonathan Galván|ar|BEF|70|555963656881
52fk|Diego Sosa|ar|CHJ|70|745464666571
5b6o|!Jhon Córdoba|co|KILG|70|826364704958
53qn|Matías Tissera|ar|L|69|697052662366
56hs|Hernán de la Fuente|ar|DI|69|826260706374
4wnz|Fernando Alarcón|ar|B|68|553344366877
4ylz|Leonel Mosevich|ar|B|68|313946436977
56o7|Juan Ignacio Méndez|ar|FE|68|676067696668
56ob|Franco Moyano|ar|FE|68|685564726668
554w|Nicolás Guerra|cl|LJKG|67|696654672267
5s4r|Andrés Meli|ar|CHJ|67|774861695966
1ipd|Jeremías Lázaro|ar|GIKF|66|725864704454
1nfh|Matías Gallardo|ar|GFH|66|715966665461
53mx|Jonás Acevedo|ar|IHFK|66|686465665057
5hnj|Lucas Sanseviero|uy|KJI|66|866458662858
5kpz|Wílder Viera|py|EF|66|593256546271
5vkk|Matías Fonseca|uy|L|64|676657643659
1i48|Agustín Bravo|ar|BC|63|703838456565
584c|Gustavo Abregú|ar|EF|63|565359626065
5pif|Facundo Suárez|ar|LG|62|416951632850
5we1|Manuel Romero|py|LKIG|62|626247602458
1se5|Luca Rafaelli|ar|JKH|61|765355613146
5x1i|Emanuel Sittaro|ar|A|61|646161606458
1shx|Agustín Massaccesi|ar|BD|59|623038455966
>x5g|Padova|it2
32ec|Alejandro Gómez|ar|GL|75|767474763947
4cio|Gianluca Caprari|it|LG|71|757273754048
521r|Luca Zanimacchia|it|DCIH|71|747073696461
4q5h|Francesco Di Mariano|it|LIHG|70|796866725262
4tk5|Kevin Lasagna|it|L|70|836862714071
5jsy|Matteo Lovato|it|B|70|663753577180
1oys|Mattia Bortolussi|it|LG|69|487257673284
1oyv|Alessandro Capelli|it|ID|69|886463696265
51jw|Lorenzo Carissoni|it|DI|69|775060646477
1oyu|Kevin Varas|ec|GF|68|716566755850
4q4t|Antonio Barreca|it|CH|68|724762666366
4rex|Cristian Buonaiuto|it|LG|68|766767725062
53cd|Marco Pompetti|it|FE|68|656167706155
5byr|Luca Moro|it|L|68|606849682360
5hmf|Emanuele Zuelli|it|FE|68|686168696261
1nvz|Matteo Cocchi|it|CH|67|785362676263
1oyw|Pietro Fusi|it|FE|67|746067676583
1oyx|Carlo Faedo|it|BDC|67|483852546776
58f2|Filippo Sgarbi|it|B|67|542944486678
5edz|Giulio Favale|it|CH|67|785361626252
5isk|Christian Pastina|it|B|67|613154586768
5t7u|Alessandro Sorrentino|it|A|67|656965676567
1jmp|Alessandro Dellavalle|it|B|66|622843526670
1sif|Enrico Silletti|it|B|65|512945476472
5tgs|Giovanni Giunti|it|FE|65|656058665763
1vqx|Tommaso Bordoni|it|B|62|613246456166
5vy2|Alessandro Seghetti|it|L|62|616253662348
1vs8|Diego Marcolini|it|EF|61|573753535861
1mi3|Jacopo Bacci|it|FE|56|574950585049
5zpm|Louis Mouquet|pt|A|56|545956525456
>x5h|CF Montréal|us
3yp9|Alexis Sánchez|cl|LGF|75|697777784861
58gq|Prince Owusu|gh|L|73|807153593885
5850|Matty Longstaff|gb-eng|FE|69|626567735464
5a1o|Brayan Vera|co|BC|68|705453556674
5l7o|Wikelman Carmona|ve|HIKJ|68|836163714659
5xpc|Brayan Ceballos|co|B|68|692650506973
5lkt|Dani Pereira|ve|FE|67|805462726064
5s5a|Victor Loturi|ca|FE|67|726164696266
4kf8|Samuel Piette|ca|EF|66|562352526675
5pi7|Luca Petrasso|ca|CHBJ|66|705062636266
1ncc|Hennadii Synchuk|ua|IGKF|65|716160693860
5b1a|Frankie Amaya|us|EF|65|725763696160
5l3v|Jalen Neal|us|B|65|742352606565
1lkv|Dawid Bugaj|pl|DIK|64|654052646270
51gw|Daniel Ríos|mx|L|64|487047592561
5kke|Efraín Morales|bo|B|64|652342526471
1ogj|Olger Escobar|gt|GKF|61|725955692049
4z52|Fabian Herbers|de|FEHG|61|566161625866
5l1d|Brandan Craig|us|BEF|61|654252555971
5lx3|Sébastian Breza|ca|A|61|616150636162
1nvt|Aleksandr Guboglo|ca|DICK|60|803853675161
5jvj|Bode Hidalgo|us|DBE|60|774345655658
1t32|Ivan Losenko|ua|FE|55|625251574557
1nhf|Owen Graham-Roache|ca|L|54|725336531859
1sp2|Samsy Keita|ca|A|51|584547495848
>x5i|St. Louis CITY SC|us
41x9|Roman Bürki|ch|A|75|747560757473
557s|Carlo Holse|dk|GFE|73|806772775867
5l6m|Conrad Wallem|no|IDFK|70|786167725468
4sk9|Timo Baumgartl|de|B|69|563653516780
5p9t|Daniel Edelman|us|EF|69|705260656768
536n|Chris Durkin|us|FEIK|68|566168686479
5bg1|Alexandru Mățan|ro|GF|68|866166734652
57c7|Dante Polvara|us|BFIE|67|625762646479
5n5r|Mamadou Mbacke|sn|BD|67|613448566668
5ars|Rafael Santos|br|CHJ|66|744556616163
5kzp|Jeong Sang Bin|kr|IKGF|66|876155682467
55au|Tomas Totland|no|DICK|65|813351675563
5t7r|Kyle Hiebert|ca|BCDE|65|592546536369
5x5t|Fallou Fall|sn|B|65|613251626469
5uqs|Célio Pompeu|br|HGIJ|64|755755722958
5ppu|Jaziel Orozco|us|BDI|63|623341426174
5tbx|Simon Becher|us|LIH|63|586446583967
5pst|Lukas MacNaughton|ca|B|62|603340496269
4j3v|Ben Lundt|de|A|60|595957625961
5arx|Tomáš Ostrák|cz|FGE|60|565662695456
5vss|Miguel Perez|us|EF|59|625255645758
1icq|Tahir Reid-Brown|us|CD|58|782841495450
1nsr|Mykhi Joyner|us|HJ|56|705452573046
1pnd|Brendan McSorley|us|LIK|56|585742562253
1l09|Tyson Pearce|us|EF|54|663949495355
1s8w|Zach Zengue|us|GF|53|614053553447
5w5a|Caden Glover|us|L|53|605134541759
>x5j|APOEL FC|cy
45ll|Filip Đuričić|rs|GHF|75|717374774260
515i|Konstantinos Laifis|cy|B|72|595866697374
456g|Vid Belec|si|A|71|697066726971
5spa|!Marquinhos|br|HJG|71|856865702659
4v1u|Dálcio|gw|EFI|70|796767746566
4x53|Daniel Mancini|ar|IK|70|776767735566
4yp0|Joan Sastre|es|DC|70|744559666863
4bzb|Konstantinos Stafylidis|gr|CDB|69|576167696869
5f8m|Facundo Pérez|ar|FEID|69|706166706666
5slf|Diego Rosa|br|FE|69|695568696168
4opn|Pieros Sotiriou|cy|L|68|746652683875
4x5d|Miloš Degenek|au|B|68|665861576677
55e7|Dimitris Limnios|gr|IHKJ|68|786463695066
1kal|Gabriel Maioli|br|KIH|66|795962663557
4y4g|Fabricio Pedrozo|ar|L|66|716561693256
5mls|Nikolas Koutsakos|cy|LK|66|806353642561
4x3f|Ángel García|es|C|65|735861635974
1kzu|Panagiotis Kattirtzis|cy|FE|64|715560695761
1vn5|Georgios Angelopoulos|cy|BE|62|653448526268
5s8o|Andreas Christodoulou|cy|A|62|646059656462
5n4h|Stylianos Vrontis|cy|FE|60|685255615556
1kzv|Charles Yaw Appiah|gh|KJGI|57|725050622547
1qff|Konstantinos Poursaitidis|cy|JH|57|724848612547
1qfk|Pedro Ataíde|br|L|56|695441542549
1vk8|Gustavo Manduca|br|LGJ|56|635447593353
1sqw|Savvas Michos|cy|A|55|585749595848
>x5k|Junior|lib
49mu|Luis Muriel|co|LG|75|697773792965
56f5|Cristian Barrios|co|IHKJ|72|806865744052
4l84|Yimmi Chará|co|HIGJ|71|836663734968
57s3|Edwin Herrera|co|CD|71|845059626761
5kj1|Mauro Silveira|uy|A|71|696867706971
5vi9|Yeison Suárez|co|CHB|71|694358686956
4z5v|Juan David Ríos|co|EF|70|645361637075
54bk|Jean Carlos Pestaña|co|BE|70|572743427273
59c2|Jesús David Rivas|co|FEG|70|706365676560
59vl|Bryan Castrillón|co|HIJ|70|816265734149
5fil|Jermein Peña|co|B|70|673749597266
5gie|Guillermo Paiva|py|LG|70|647055672665
47cm|Teófilo Gutiérrez|co|LG|69|537269672867
4ldf|Guillermo Celis|co|EF|69|615160686668
5ezb|Kevin Pérez|co|GJHF|69|796162704552
1myf|Daniel Rivera|co|BD|68|632851517067
5vub|Jannenson Sarmiento|co|GF|68|756565683753
1leb|Joel Canchimbo|co|IHKJ|67|806062662858
4l5f|Jefersson Martínez|co|A|67|676566666767
4l5y|Harold Rivera|co|EFG|67|695466626369
5eda|Fabián Ángel|co|FE|67|675761686955
1lec|Jhon Navia|co|CHJ|64|675356636054
1t29|Dilan Villarreal|co|FE|58|615459594756
1udi|Daniel Socarrás|co|D|57|664853545256
1tcj|Andrés Schmalbach|co|FGE|55|674654584153
>x5l|Atlético San Luis|mx
49qu|!João Pedro|it|L|75|627770743868
4z3o|Sébastien Salles-Lamonge|fr|FGE|73|637073745663
1u65|Eduardo Águila|mx|B|71|673550537273
44p7|Juanpe|es|B|71|344157487172
56ro|Jesús Medina|py|IGKF|70|716770683459
571b|Oscar Macías|mx|FE|70|725868706265
5hsn|Robson Bambu|br|B|70|794054607268
5mwl|Andrés Sánchez|mx|A|70|716773727168
1u68|Román Torres|mx|DI|69|723661656667
4ktw|Felipe Mora|cl|L|69|716855702661
1u66|Miguel Alonso García|mx|FIHE|68|695263656072
55bl|Benjamín Galindo|mx|B|68|513448476774
5a62|Benjamín Galdames|mx|KIG|68|656565713749
5um1|Anderson Duarte|uy|KGJI|68|886657723655
4o2d|Gibrán Lajud|mx|A|66|676261666768
5557|Roberto Meráz|mx|FE|66|744965676278
56lb|Aldo Cruz|mx|C|66|733960626265
5pkk|Sebastián Pérez Bouquet|mx|GF|65|685562674842
5no4|Lucas Esteves|br|HC|64|734460665860
5k5q|Santiago Muñóz|mx|LG|63|716258672559
1u67|César López|mx|A|61|675654656760
5m0r|David Rodríguez|us|FG|61|585257614955
5rew|Leonardo Flores|mx|L|60|566344591951
>x5m|Libertad|lib
4dy3|Lorenzo Melgarejo|py|LJHG|75|767669745666
4mpj|Federico Carrizo|ar|GFHE|72|797070734664
530f|Matías Rojas|py|KGIF|71|687073755663
5fef|Matías Espinoza|py|CHJ|71|764764656669
5k5u|Álvaro Campuzano|py|EFB|70|714758646583
5h3g|Lucas Sanabria|py|FE|69|675670695658
5hng|Rodrigo Morínigo|py|A|69|686864706868
5aiq|Robert Rojas|py|DBE|68|735763636574
5c11|Hugo Fernández|py|HJKI|68|776164664355
5feg|Iván Franco|py|IKJH|68|796564703661
5c10|Hernesto Caballero|py|EF|67|535959636965
5gj3|Néstor Giménez|py|BC|67|703452576770
5gv2|Alan Benítez|py|DIK|67|745862656267
5zn9|Amín Molinas|py|EF|66|654559576060
5r73|Gustavo Aguilar|py|L|65|646553622765
1m1k|Alexis Fretes|py|HCJ|64|794360635763
5vpm|Marcelo Fernández|py|HLIJ|64|746456662452
5sze|Rodrigo Villalba|py|IKJ|63|794956644259
1mjm|Víctor Rojas|py|A|60|616061626162
1r1x|Thiago Fernández|py|BEF|60|593452566257
1slo|Estiven Villalba|py|IDK|60|684959595153
5lxj|Ángel González|py|A|60|645858626458
1iu8|Christian Martínez|py|FE|58|644259544661
1jqv|Pedro Villalba|py|HJG|58|695050613548
1r53|Rodrigo Acuña Vera|py|L|58|685338552058
1l7j|Santiago Delvalle|py|B|57|612943395662
1pa5|Joaquín Bogarín|py|HIJ|57|754051642648
1t34|Elías Díaz|py|B|57|562744415859
>x5n|Servette FC|ch
4f5a|Miroslav Stevanović|ba|IGKF|75|777075723969
58kv|Timothé Cognat|fr|FEG|74|806574766570
4uw0|Edvinas Gertmonas|lt|A|72|746764737473
4x1k|Florian Ayé|fr|L|71|856957683174
517s|Houboulang Mendes|gw|DIEK|70|764259636872
5id7|Junior Kadile|fr|HLIJ|70|896566703059
1kza|Lilian Njoh|fr|CH|69|654763676561
52nl|Lamine Fomba|fr|EF|69|675264716877
54zg|Ablie Jallow|gm|IGKF|69|776565733448
58ex|Samuel Mráz|sk|L|69|726854643272
1ut1|Pedro Naressi|br|EF|68|655462656669
4kaz|David Douline|fr|EF|68|435862656773
4th1|Steve Rouiller|ch|B|68|392747526876
50nu|Bradley Mazikou|cg|CDBE|68|783261646363
51rh|Dylan Bronn|tn|B|68|596164616876
4f6r|Jérémy Frick|ch|A|67|686766646867
530d|Yoan Severin|fr|BCE|67|652750516677
5eun|Marco Burch|ch|BD|67|674553516674
549w|Quentin Maceiras|ch|DC|66|795663656169
5yom|Mathis Lambourde|fr|GIFK|64|776556702152
5xha|Tiemoko Ouattara|ch|HLIJ|62|745752662755
5xh5|Léo Besson|xk|A|59|645659626456
1rfk|Thomas Lopes|fr|IK|58|655753574252
5z4y|Jarell Njiké Simo|ch|FEG|58|664953605571
5zc7|Téo Allix|fr|BD|58|583144465857
1tsa|Louis Rieder|ch|A|54|585453545849
1vk3|Ivan Izquierdo|ch|HJ|54|624350574349
1vk1|Sylvain Djoho|br|C|53|613435545250
1r14|Alonzo Vincent|ch|FE|52|564452504252
>x5o|Lech Poznań|pl
4ffm|Mikael Ishak|se|L|75|707963685484
4z0n|Mateusz Lis|pl|A|74|757368767577
57xb|Ali Gholizadeh|ir|IK|74|697174784562
5e47|Allahyar Sayyadmanesh|ir|HILJ|74|877065754779
5yk5|Luis Palma|hn|HJLG|73|747373734062
1jmn|Wojciech Mońka|pl|B|72|643356567372
5jac|Joel Pereira|pt|DF|72|735573716667
5lh0|Antoni Kozubal|pl|FEB|72|675869726973
51k8|Bartosz Mrozek|pl|A|71|717070717170
535n|Leo Bengtsson|se|HJ|71|796765753555
4hl5|Radosław Murawski|pl|EF|70|715966696970
4qgg|Filip Jagiełło|pl|FG|70|716870745863
5g3o|Patrik Wålemark|se|IHKJ|70|826666713262
5w26|Michał Gurgul|pl|CH|70|723863666770
1i4w|Terry Yegbe|gh|B|69|774752576679
4vda|Gustav Berggren|se|FE|69|595966696679
503l|Robert Gumny|pl|DIK|69|744259676668
5br0|Mateusz Skrzypczak|pl|B|69|524455576879
5jxd|Pablo Rodríguez|es|GFLE|69|806665714164
577p|!João Moutinho|pt|CF|68|753764666366
1i2s|Alex Douglas|se|B|67|813251606573
5p1j|Yannick Agnero|ci|L|67|846651632171
5tcu|Daniel Håkans|fi|HIJK|67|915956703061
5ecs|Bryan Fiabema|no|L|62|875953642559
5xiz|Mateusz Pruchniewski|pl|A|59|595862575960
1qpb|Kamil Jakóbczyk|pl|L|57|645645582456
1vde|Karol Delikat|pl|GFL|56|725154583351
1rja|Hubert Janyszka|pl|B|55|613141455365
>x5p|Dalian Yingbo|cn
4jqn|Nicolae Stanciu|ro|GF|75|727477766171
4k1l|Cephas Malele|ch|LG|71|826948673380
4kd1|Frank Acheampong|gh|HLJ|71|916864734473
52w9|Mamadou Traoré|ml|B|69|653254556873
5x0s|Isnik Alimi|mk|FE|69|666267666475
5s0b|Lü Zhuoyi|cn|DC|67|804556626172
1o42|Liao Jintao|cn|FEB|64|634462606071
4td1|Bi Jinhao|cn|BL|61|345855555775
4rfy|Lü Peng|cn|EFB|60|504253595972
5dwb|De Erjiaduo|cn|LGI|60|635864604366
1n0y|Mao Weijie|cn|CIH|58|805251605069
567o|Zhang Huachen|cn|FE|58|735060605663
5drc|Huang Zihao|cn|A|58|615554596157
1n0z|Yang Mingrui|cn|HIJK|57|785044592156
4rkf|Luo Jing|cn|HIFJ|57|675654565861
4uj9|Feng Jin|cn|IDK|57|615454585066
1n13|Zhu Pengyu|cn|LHI|56|645535562463
4rfk|Liu Weiguo|cn|A|55|544959585457
4rn5|Cao Haiqing|cn|CDHI|55|503941575446
55hj|Feng Boxuan|cn|DIK|55|635152605056
55hl|Wen Jiabao|cn|CFHE|55|664747585062
5j0w|Song Yue|cn|BCE|55|483750515847
1n0u|Huang Shan|cn|FE|52|634447544644
1pp4|Peng Shunjie|cn|B|49|662738484955
1n0q|Ge Peng|cn|A|48|464851484653
>x5q|Konyaspor|tr
4jyj|Arthur Masuaku|cd|CH|75|796274786878
531z|Enis Bardhi|mk|GHFJ|73|707575755852
4yji|Diogo Gonçalves|pt|HGJF|72|826970726169
4zjp|Chidozie Awaziem|ng|B|72|713950627176
4maz|Deniz Türüç|tr|IKG|71|697074725868
5jo9|Adil Demirbağ|tr|B|71|493650527273
5jlp|Jackson Muleka|cd|LHGJ|70|816959713675
5ps0|Enis Destan|tr|L|69|676863674870
51ok|Bahadır Güngördü|tr|A|68|706763687066
5nx8|Rayyan Baniya|tr|B|68|643142546777
58th|Marko Jevtović|rs|EBF|67|376060596676
5dvg|Blaž Kramer|si|L|67|736655633770
4yna|Yhoan Andzouana|cg|DI|66|815961705770
59bf|Uğurcan Yazğılı|tr|BD|66|503442506571
5gis|Ebrima Colley|gm|KFJI|66|836458692753
5flf|Melih Ibrahimoglu|tr|FE|65|705664696066
5yiw|Deniz Ertaş|tr|A|63|656361656561
5we2|Arif Boşluk|tr|CHJ|62|694055625760
1mjv|Kaan Akyazı|tr|HJ|60|715854613056
>x5r|Kocaelispor|tr
4m8v|Bruno Petković|hr|LG|75|687377774176
4btv|Massadio Haïdara|ml|CH|72|746062707077
4zbx|Anfernee Dijksteel|sr|BD|70|733856686974
5kd7|Berkan Kutlu|tr|ECFH|70|756464676975
5ou1|Matej Maglica|hr|B|70|435346436882
5m9l|Habib Keïta|ml|FE|69|685966726370
514f|Aleksandar Jovanović|rs|A|67|676463686769
5ed2|Show|ao|EF|67|633960666467
1jom|Gonçalo Sousa|pt|IHKJ|66|716761663456
4tec|Tayfur Bingöl|tr|FHEG|66|766065675969
4w7y|Dan Agyei|gh|ILHK|66|896254673673
54sl|Makana Baku|de|HIJK|66|906154712761
5612|Rigoberto Rivas|hn|IHDK|65|766160663456
5ob5|Tanguy Zoukrou|fr|BDE|65|553243426571
5zrc|Mahamadou Susoho|es|EF|63|604760656063
1p22|Onur Öztonga|tr|BDE|62|673040486463
1wjy|Bedirhan Yıldız|tr|IHFK|62|735657635259
4s7a|Onurcan Piri|tr|A|62|626058626263
5ysh|Emir Ortakaya|tr|B|62|633753546267
1p23|Muharrem Cinan|tr|CH|61|784248595555
1t47|Arda Özyar|tr|L|60|636246582352
5kdi|Uğur Kaan Yıldız|tr|DFIG|60|594554585959
1k4b|Samet Yalçın|tr|FE|59|634355605760
5kyz|Metehan Altunbaş|tr|HILJ|59|625955612155
1wot|Mikdat Çil|tr|B|58|623847495863
1rxj|Haydar Karataş|tr|JKHI|57|705552592745
1pq9|Serhat Öztaşdelen|tr|A|53|555049555553
>x5s|Cremonese|it2
4q5y|Sebastiano Luperto|it|B|75|554860627776
5r8d|Federico Baschirotto|it|B|75|645360587490
4np6|Jari Vandeputte|be|FHGJ|72|796572756358
4qb4|Andrea Fulignati|it|A|72|726971747272
4s69|Federico Bonazzoli|it|LG|72|597464732963
4xzt|Giuseppe Pezzella|it|HC|72|776268696875
5e9e|Salvatore Elia|it|DCIH|72|866766726467
4egj|Matteo Bianchetti|it|B|71|393557597273
4rnv|Morten Thorsby|no|FG|71|476269727273
5r8g|Michele Collocolo|it|FEG|71|666269696876
5wbe|Tommaso Barbieri|it|DI|71|794561666762
44so|Milan Đurić|ba|L|70|316955603283
4wlu|Simone Pontisso|it|FE|70|656470696474
59ha|Alessandro Vogliacco|it|B|70|653654567168
1leu|Tommaso Berti|it|GF|69|696669745259
4q4b|Alberto Grassi|it|FE|69|436267706661
5367|Manuel De Luca|it|L|69|486957643773
1v6u|David Stückler|dk|L|68|756751682472
4txw|Fabio Gerli|it|EF|68|655968716458
4xyf|Marco Festa|it|A|68|676670696770
5st2|Marco Nasti|it|L|67|566858703355
1m1l|Fellipe Jack|it|B|66|702746496665
5ypw|Yuri Rocchetti|it|HC|66|685661666367
1lg0|Francesco Folino|it|B|65|523648476471
5xp4|Alessio Brambilla|it|EF|65|635065626166
5p2u|Gianluca Saro|it|A|61|596461615960
1trk|Simone Lottici Tessadri|it|FE|58|544760565357
1m02|Dachi Lordkipanidze|ge|FE|56|564552574950
>x5t|Jagiellonia|pl
4sya|Jesús Imaz|es|GFLE|75|707472783564
4t3k|Taras Romanczuk|pl|EF|72|546267647181
5ng6|Bernardo Vital|pt|B|72|713348527374
5qsa|Sławomir Abramowicz|pl|A|70|716670727170
5ewm|Sergio Lozano|es|FEHJ|69|577071725852
5f3v|Leon Flach|us|EF|69|805762686666
5jjg|Norbert Wojtuszek|pl|DI|69|794962676667
5t3x|Nik Prelec|si|LG|68|676758653674
5vb3|Dušan Stojinović|si|B|68|633148606774
1j1r|Jeremy Agbonifo|se|IK|67|896059693365
5hz6|Kajetan Szmyt|pl|HIJK|67|856062723852
1nhg|Ousmane Sow|sn|IK|66|786359673266
4zye|Kamil Jóźwiak|pl|HIJK|66|835759693662
5mvw|Apostolos Konstantopoulos|gr|BDE|66|672654596670
5nda|Rodrigo Conceição|pt|IDHC|66|755562666267
5ttt|Dawid Drachal|pl|IFDE|66|825761674855
5ybc|Guilherme Montóia|pt|CHJ|66|724561686165
1ld0|Dimitris Rallis|gr|L|65|676453642464
57o4|Yuki Kobayashi|jp|B|65|663953556567
5ii3|Anders Klynge|dk|FE|65|696061666168
1kbj|Michał Perchel|pl|A|64|636266666365
1lu1|Cezary Polak|pl|CH|63|743951595964
5lny|Youssuf Sylla|be|LG|63|656247602071
1lzv|Eryk Kozłowski|pl|EF|59|654454605455
1sne|Zachary Zalewski|pl|IK|59|725055622138
1r63|Adrian Damasiewicz|pl|A|54|575457545752
>x5u|Unión|ar
4uzx|Víctor Ignacio Malcorra|ar|FG|75|697278776469
4zkp|Cristian Tarragona|ar|L|73|747559704374
5gft|Julián Palacios|ar|IFHK|73|826268745361
5n38|Matías Mansilla|ar|A|72|717170727172
5pdn|Juan de Dios Pintado|uy|DI|72|824966716758
5yu6|Lautaro Vargas|ar|DIK|71|834460696469
5fx0|Mauro Luna Diale|ar|FLE|70|866865736271
1prf|Maizon Rodríguez|uy|B|69|694050517266
4g28|Franco Fragapane|ar|HGFJ|69|876566724062
5s1f|Marcelo Estigarribia|ar|LKGI|69|646753652570
4jqu|Augusto Solari|ar|IK|68|776067685871
4m1l|Lucas Menossi|ar|FIEK|68|756067706366
5upj|Juan Pablo Ludueña|ar|B|68|533243516872
5v2w|Matías Rocha|uy|BDF|68|545157586873
4w37|Eric Ramírez|ar|LGIK|67|836560663158
4yam|Bruno Pittón|ar|CHJ|67|606769646363
5w9o|Joaquín Mosqueira|ar|EF|67|685565656467
5pid|Brahian Cuello|ar|HIJK|65|816361653169
5ydo|Lucas Meuli|ar|A|63|685963636858
5xfg|Santino Vera|ar|EF|61|744258625962
5yf4|Federico Gomes Gerth|ar|A|60|616449606154
1r2r|Misael Aguirre|ar|L|52|585244502352
1r1b|Santiago Grella|ar|GF|51|613853513644
>KSC||de2
4w45|*Marvin Wanitzek|de|FHGJ|75|707477746169
4crd|Marcel Franke|de|B|70|463147457078
58nf|Christoph Kobald|at|B|70|642654547168
44nm|Sebastian Jung|de|DI|69|655265676768
588o|Moritz Broschinski|de|L|69|786860663370
1j5e|Louey Ben Farhat|tn|L|68|836760753551
1jnk|Rafael Pinto Pedrosa|de|DIK|68|752960696361
5a00|Hans Christian Bernat|dk|A|68|696867696966
5fde|Kwon Hyeok Kyu|kr|EF|67|685361616378
5gcw|Lilian Egloff|de|FGL|67|666367705065
5kmm|Tim Civeja|al|FEG|67|655767695565
5sqa|Noel Eichinger|de|GLIK|67|716564643165
5ukb|Viktor Bergh|se|CHJ|67|795463656067
1i4l|Shio Fukuda|jp|L|66|716750712348
1p5x|Paul Scholl|de|B|65|542843436473
4h0n|Robin Himmelmann|de|A|65|656258686564
5aed|Santeri Väänänen|fi|FE|65|745163666265
5rak|Kevin Wiethaup|de|FG|63|744963695354
1r5i|Eymen Laghrissi|de|ILK|62|645756663045
1kg6|Niclas Dühring|de|CH|60|683752515554
1rwb|Deniz Ofli|tr|C|60|654047595756
1v3l|Jason Ponente-Ramirez|it|KI|59|695750652850
1w8b|John Davis Meyer|de|L|58|595739502466
1r07|Danyal Zor|de|EF|57|684654565356
1v0g|Ferdinand Gebert|de|A|57|575654595756
>x5v|Hellas Verona|it2
4xip|*Suat Serdar|de|FE|75|617271797468
4bbn|Nicola Leali|it|A|74|757168747574
5163|Antoine Bernede|fr|FE|72|666670757167
534n|Grigoris Kastanos|cy|GF|72|747071735560
53nd|Martin Frese|dk|CB|72|756465676965
5eg0|Domagoj Bradarić|hr|CH|72|705767716957
5gxt|Tomáš Suslov|sk|GLF|72|767171755265
56oh|Abdou Harroui|ma|FG|71|636968756963
5hvp|Amin Sarr|se|LG|71|847060733364
57nk|Samuele Mulattieri|it|L|70|717060703771
5pp5|Daniel Mosquera|co|L|70|647258673272
5x7e|Rafik Belghali|dz|DI|70|806365716662
4knw|Paweł Dawidowicz|pl|B|69|384860626969
5v4s|Tobias Slotsager|dk|B|69|652749616964
1kzh|Dailon Livramento|cv|LGJF|68|806756683464
1p0d|Andrias Edmundsson|fo|B|67|513447546770
5viq|Seid Korać|lu|B|67|533150556578
1l64|Isaac|br|L|66|616754673165
1qe5|Fallou Cham|gm|D|66|724354626568
5h3x|Juan Manuel Cruz|ar|L|66|616752622860
5nj6|Kacper Sezonienko|pl|HLIJ|66|816159652764
5t9d|Nunzio Lella|it|FG|66|805661666373
5xl0|Mattia Compagnon|it|IK|66|686459714248
5z4k|Nicolò Calabrese|it|B|66|613648536763
1jkt|Christian Corradi|it|B|65|623348496464
1vi6|Leorat Bega|ch|FG|65|715959615771
5mvm|Daniel Oyegoke|gb-eng|DBI|65|734354636461
5zyc|Charlys|br|FE|65|566061656367
1qoz|Ioan Vermeșan|ro|L|62|626148601958
1r8y|Andréa Le Borgne|fr|EF|62|624351556064
1jv1|Giacomo Toniolo|it|A|56|585154635852
>x5w|Shandong Taishan|cn
4xxl|Cryzan|br|GLHJ|75|847369792786
4ehl|Vako|ge|HGLJ|73|757369754170
5e0a|Pedro Álvaro|pt|B|71|643245537181
5r15|Zeca|br|LJGH|71|807059672779
1n7s|Guilherme Madruga|br|EF|67|746263656578
3wls|Wang Dalei|cn|A|67|676665676766
55cf|Liu Yang|cn|CHJ|67|815459656373
5m3r|Xie Wenneng|cn|IHDC|67|846360663165
4saq|Li Yuanyi|cn|FEG|65|736065646174
4zon|Gao Zhunyi|cn|BCDE|65|705261656274
5036|Huang Zhengyu|cn|EFB|65|723758636467
5euc|Chen Pu|cn|HIJK|62|805556623660
43tg|Zheng Zheng|cn|B|58|325764586049
4r6e|Wang Tong|cn|DI|58|734955585559
5woz|Peng Xiao|cn|B|57|573137355763
5rl4|Chen Zeshi|cn|FE|56|664851574562
1o4f|Raphael Merkies|hk|JGKH|54|695744572550
5m3s|Yu Jinyong|cn|A|54|575452585749
5ugc|Mijit Mewlan|cn|ILD|54|715241561856
5wox|Shi Songchen|cn|B|54|462936405458
1pp6|Qi Qiancheng|cn|B|51|622634365157
1o4g|Mei Shuaijun|cn|FIGE|50|625045473752
1ppa|Liu Qiwei|cn|A|50|484651554847
5kck|Sun Qihang|cn|A|49|455547514547
5woy|Imran Memet|cn|EF|49|533544464755
1o4h|Shemshidin Yusupjan|cn|IK|48|593745474045
1pp7|Peng Yixiang|cn|L|48|494734422662
>x5x|Estoril Praia|pt
4yjj|João Carvalho|pt|GJHF|75|727176773351
53jj|Jordan Holsgrove|gb-sct|FE|75|716574756674
57mp|Yanis Begraoui|ma|LGIK|75|777666763267
522b|Rafik Guitane|dz|KGIF|74|836568803156
46z8|Joel Robles|es|A|72|727069737270
52lb|Xeka|pt|FE|72|356271696875
5hd1|Ricard|es|DIK|71|826065686663
56ws|Ferro|pt|B|70|494254597075
5nsp|Antef Tsoungui|be|BE|69|713654626672
1ipo|André Lacximicant|pt|L|68|547152643162
1j0b|Fabrício Garcia|cv|HJKI|67|726759662844
5mvu|Stélios Andreou|cy|BD|67|643053576577
5s8i|Gonçalo Costa|pt|CHJ|67|784149736264
5syk|Jandro Orellana|es|EF|67|605065666755
5rhs|Martin Turk|si|A|66|685858746866
1l0a|Pedro Carvalho|pt|DIK|65|704148646066
1pyw|Diogo Brasido|pt|DI|65|733456626063
5nyz|Medrano|es|CHJ|65|794657655756
1pdc|Peixinho|pt|KGI|64|685759683147
1lg8|Ismael Sierra|es|B|63|573041466660
1nzg|Tiago Parente|pt|CH|63|664356615854
1ob5|Tiago Brito|pt|EF|63|704054596167
5vpx|Khayon Edwards|jm|L|62|676444582157
1m4k|Luís Gomes|pt|GF|61|644955693137
5xo4|Diogo Dias|pt|A|59|566253605655
>x5y|Club León|mx
50eu|Jhohan Romaña|co|B|75|682952567481
4ywr|Ismael Díaz|pa|JGHL|74|927163733578
5lf8|Diber Cambindo|co|L|73|697346672578
4qud|Rodrigo Echeverría|cl|EBF|72|726367697075
1u90|Óscar García|mx|A|71|737159727367
52yz|José Ivan Rodríguez|mx|EF|71|674465667254
5555|Fernando Beltrán|mx|FE|71|685671726653
4p1r|Sebastián Vegas|cl|BC|70|565462616976
1u5n|Juan Pablo Domínguez|mx|KI|69|716263743750
40kj|Julio González|mx|A|68|656866696567
52qx|Jordi Cortizo|mx|KJIH|68|766668716365
57md|Iván Moreno|mx|DIK|68|755566706560
5558|Salvador Reyes|mx|CH|67|745663676263
5k87|Édgar Guerra|co|IK|67|875058682845
1l4y|Juan José Guevara|co|B|66|622345496571
4wxj|Bryan Colula|mx|DI|66|865159676062
1u8w|Daniel Arcila|co|GL|65|616163683765
4rdw|David Ramírez|mx|DHIC|65|806060636063
1u91|Valentín Gauthier|uy|B|64|603539416277
58zp|Alfonso Alvarado|mx|LJG|64|536755613659
1u9j|Sebastián Santos|mx|DE|63|653956556163
1u8x|Paúl Bellón|mx|BC|62|633237416463
1u8y|Ángel Estrada|mx|HICD|62|685357653758
1u92|Abraham Villegas|mx|CBE|61|673347535966
1wp7|Sebastián Fierro|mx|EF|60|624655555566
>x5z|Houston Dynamo|us
516r|Guilherme|br|HJ|75|857467762664
5kzj|Jack McGlynn|us|FIEK|74|647077706065
4z7j|Agustín Bouzat|ar|EF|73|785868756877
5auv|Mateusz Bogusz|pl|KLJI|73|757274734863
51nk|Diadié Samassékou|ml|EF|72|604960707270
55xs|Marcelo Saracchi|uy|CHJ|72|796469726568
3crr|Héctor Herrera|mx|FEB|71|537271666874
4hq5|Antônio Carlos|br|B|71|543443447181
50ne|Artur|br|EF|70|624363686874
1opq|Felipe Andrade|br|CDIE|69|784856616777
5j8g|Ondřej Lingr|cz|HGIJ|69|716866715276
5mzg|Lawrence Ennali|de|HIJK|69|906058733152
1s4s|Lucas Halter|br|B|68|634548536875
48q0|Jonathan Bond|gb-eng|A|68|686664676867
5w2h|Duncan McGuire|us|L|68|656443612466
4a4h|Erik Sviatchenko|dk|B|67|564957576578
52bd|Franco Negri|ar|CHJ|67|775964696267
4l30|Duane Holmes|us|IGFK|65|726362675861
57bl|Sam Vines|us|CH|64|753355635968
5wd1|Ibrahim Aliyu|ng|HLJG|64|746356653258
5qot|Nicholas Markanich|us|LK|62|496353632660
4cay|Jimmy Maurer|us|A|60|596159615962
1s59|Logan Erb|us|A|59|605856626060
1o1q|Blake Gillingham|us|A|57|575852545759
1s7d|Reese Miller|us|C|55|724852585251
>x60|GKS Katowice|pl
51ov|Bartosz Nowak|pl|GJHL|75|687076764565
52dn|Bartosz Wolski|pl|FEG|70|666274656275
58e8|Arkadiusz Jędrych|pl|B|70|535357546986
4vq2|Lukas Klemenz|pl|B|69|554446496881
52gb|Marcin Wasielewski|pl|IDHC|69|874365676374
5har|Erik Jirka|sk|IKD|69|836362674065
5ith|Rafał Strączek|pl|A|69|706664707068
5wdd|Mateusz Kowalczyk|pl|FE|69|716166686567
55kj|Eman Marković|no|KJGI|68|896361693266
5f5d|Pau Resta|es|B|68|544156576972
4rjt|Mateusz Wdowiak|pl|KGJI|67|906162684257
505a|Borja Galán|es|HJC|67|756164664868
5508|Alan Czerwiński|pl|BIDK|67|744263656676
554q|Damian Rasak|pl|EF|67|696061646473
58ef|Sebastian Milewski|pl|EFHC|67|715662656465
5gu9|Ilya Shkuryn|by|L|67|736460643477
1k9n|Maciej Kikolski|pl|A|66|676364656765
5eqm|Jesse Bosch|nl|FE|65|676163665971
5eu5|Marcel Wędrychowski|pl|IK|65|775862673747
1kkf|Kacper Łukasiak|pl|GFE|64|685764665061
54wb|Adam Zreľák|sk|L|64|506552622974
5em7|Aleksander Paluszek|pl|B|64|432743446369
1jg2|Marius Olsen|no|B|63|423242536369
1ujt|Szymon Bartlewicz|pl|GHJF|63|775563643753
46a9|Adrian Błąd|pl|KGIL|63|706162655255
5s3v|Gabriel Kobylak|pl|A|63|626163646266
5xhl|Filip Rejczyk|pl|FEG|58|655257585562
1rcx|Jakub Kokosiński|pl|L|55|615343562249
1k0e|Patryk Szczuka|pl|A|54|575252585752
1ttt|Wojciech Pańkowski|pl|A|53|485846564852
>x61|Al Hazem|sa
54mb|Afimico Pululu|cd|LG|75|857459772775
4pka|Bruno Varela|cv|A|73|727168757273
5h4v|Sofiane Bendebka|dz|EFG|73|747170736673
5nmd|Amir Sâyoud|dz|KILG|73|757070793264
5f8v|Mory Konaté|gn|EFB|71|355060616682
4h97|Ibrahim Zaid|sa|A|65|676062666763
1qon|Aboubacar Bah|gn|FEI|62|574960655056
1k4k|Saud Al Rashid|sa|DI|61|754949575368
1slq|Youssouf Oumarou|ne|FE|61|605357585971
58v5|Sultan Tunkar|sa|B|61|603446485974
59hi|Abdulrahman Al Dakheel|sa|B|60|522743485870
5xfl|Khaled Al Subaie|sa|EFC|60|705562615463
1oyb|Abdulaziz Al Dwehe|sa|IHGK|59|765152603649
5y3a|Ahmed Kassarah|sa|CHJ|59|713549575364
1vyi|Mohammed Al Hamdani|sa|KJI|58|635355632442
1vz0|Bonheur Mugisha|rw|EF|58|563552475864
56cw|Waleed Al Shanqeeti|sa|L|58|655845562361
5e6j|Ayman Al Hejaili|sa|HGJ|58|774754623947
5k4y|Abdullah Al Shanqeeti|sa|BDE|58|613341495569
5tlg|Mohammed Al Yami|sa|EF|57|673345525668
5y47|Abdulaziz Al Harbi|sa|DIK|57|722946545156
1oyc|Ahmed Al Shamrani|sa|CFHE|56|714651614756
5mdr|Farhan Al Azmi|sa|CH|56|714151555158
5f48|Majed Al Ghamdi|sa|A|55|585356555853
5znc|Nawaf Al Bishri|sa|HLJ|54|754947563053
1oy0|Yazan Al Ruwaili|sa|A|52|534859535350
1t3v|Amadou Bamba Dieng|sn|L|52|614342473666
1jta|Hassan Idris|sa|FE|49|633746504247
1qy9|Mohammed Al Darwish|sa|EF|49|653646484552
>x62|FC Utrecht|nl
54mg|Vasilios Barkas|gr|A|75|757371787573
5n50|Yoann Cathline|fr|JGHF|75|837067784566
54ox|Dani de Wit|nl|FGLE|74|487569707180
4i1m|Joris van Overeem|nl|EFB|73|645870756964
5gyw|Kevin Paredes|us|HCGF|72|786165765847
5m6h|Alonzo Engwanda|be|EF|71|755261696975
5vp1|Alarcón|es|KGIF|71|856860732861
51hy|Siebe Horemans|be|BDIE|70|704062656877
5svi|Matisse Didden|be|B|70|563758566980
54pf|Victor Jensen|dk|FGE|69|696765725564
5rcy|Marius Broholm|no|IK|69|746364684956
1lod|Artem Stepanov|ua|L|68|696751642671
4mbe|Michael Brouwer|nl|A|68|716765677164
5bto|Arthur Zagré|bf|HC|68|805260736158
5j1j|David Min|nl|L|68|766653602865
1oz9|Guus Offerhaus|nl|BEF|67|633752476772
5ju0|Davy van den Berg|nl|FE|67|626666666073
5ktk|Noah Ohio|nl|L|67|896551672569
5p30|Zidane Iqbal|iq|FE|67|615169715960
5toi|Adrian Blake|gb-eng|JGH|67|776459702550
1p7b|Neville Ogidi Nwankwo|nl|B|66|733647466576
5aua|Niklas Vesterlund|dk|IDK|66|755460656275
5rcn|Miliano Jonathans|id|KGIF|66|756162682354
1s6s|Oualid Agougil|ma|FE|62|654561635660
1tq4|Per Kloosterboer|nl|B|62|643048536265
5pn9|Kevin Gadellaa|nl|A|62|636258636359
1t36|Emmanuel Chigozie Owen|de|IHK|60|755553633850
1uuj|Jamie Schuldes|de|BD|60|592749476064
1q9n|Mees Eppink|nl|A|59|615857616152
1rkp|Ferdinand Pohl|de|B|59|553448476157
>x63|Philadelphia|us
54yg|Kai Wagner|de|C|75|695472717078
5kzh|Nathan Harriel|us|DBE|74|783251617382
4ne3|Andre Blake|jm|A|73|717071757174
5gyz|Milan Iloski|us|LHGJ|72|787258702456
5ret|Danley Jean Jacques|ht|EF|72|696366706874
5gop|Indiana Vassilev|us|HGIJ|69|756264696467
5w86|Bruno Damiani|uy|LG|69|666855653277
5v3i|Jovan Lukić|rs|FGE|68|766265695963
5vuh|Agustín Anello|us|HJ|68|776863712970
1kzt|Cavan Sullivan|us|IHKJ|67|836160703760
5c0n|Japhet Sery Larsen|dk|B|67|784155636575
5l1f|Quinn Sullivan|us|ILHK|67|676363714952
1nsb|Frankie Westfield|us|DCIH|65|724562626262
5klm|Jesús Bueno|ve|FE|65|595663656567
1mzh|Ezekiel Alladoh|gh|L|63|796149602574
43id|Alejandro Bedoya|us|FIGK|63|336464656462
5pj9|Ben Bender|us|GHFJ|63|645962624259
1q3y|Philippe Ndinga|cg|C|62|733744585866
1k91|Andrew Rick|us|A|61|605859626062
1sm5|Geiner Martínez|co|B|59|652433385573
5ln9|Jeremy Rafanello|us|GFE|59|625956602957
1pn9|Stas Korzeniowski|us|L|58|506043521863
5qoy|George Marks|us|A|58|605961596060
1sbm|Finn Sundstrom|us|B|56|582634405757
1och|Sal Olivas|us|L|55|505338512264
>x64|Ulsan HD FC|kr
5932|Lee Dong Gyeong|kr|GLFE|75|777473755973
4kpr|Darijan Bojanić|se|FEB|73|476474726272
4jww|Jo Hyeon Woo|kr|A|72|756962757571
50bz|Thomas Oude Kotte|nl|EBF|72|795067626879
5gsb|Cho Hyun Taek|kr|CHJ|71|894058656472
53tc|Marcão|br|L|70|707047662881
5shn|Yago Cariello|br|L|69|686953632377
4bi0|Kim Young Gwon|kr|B|68|644462586675
4vri|Jeong Seung Hyun|kr|B|68|443352456876
4vxl|Lee Gyu Seong|kr|EFG|68|754460666374
4q88|Miłosz Trojak|pl|B|66|544859586675
5vxs|Seo Myeong Kwan|kr|B|66|553047466570
4rv2|Kang Sang Woo|kr|DCIH|65|765563655965
4uvw|Park Yong Woo|kr|EBF|65|505462566266
5436|Lee Jin Hyun|kr|FGIK|65|795866685361
5b5w|Lee Hee Kyun|kr|FLEG|65|756462715261
1j3o|Choi Seok Hyun|kr|DBI|64|722544496376
1o28|Erick Farias|br|LIKG|64|726355642050
57d6|Lee Jae Ik|kr|BC|63|643050456174
5auy|Benji Michel|us|HILJ|63|816053632258
4qyn|Sim Sang Min|kr|CH|62|764657625568
53m5|Yoon Jong Gyu|kr|DIFK|62|733856625765
1mvt|Pedrinho|br|LJH|59|725855632659
52y1|Moon Jung In|kr|A|59|575858615759
1ii2|Jung Jae Sang|kr|L|58|805339572166
5vqn|Jang Si Young|kr|HIDJ|58|695046612752
5w7d|Lee Min Hyeok|kr|FEH|58|604956614168
4wby|Hwang ByeongGeun|kr|A|56|565653565654
1nk6|Baek In Woo|kr|FE|52|644648543854
1nky|Ryu Seong Min|kr|A|50|514948505149
1smn|Jo Min Seo|kr|EF|50|573748474749
1nl0|Jung Seong Bin|kr|B|49|572626304959
1l3s|Park Woo Jin|kr|EF|48|613745484255
1smm|Choi Ju Ho|kr|A|48|494546494947
>x65|SK Sturm Graz|at
5936|Otar Kiteishvili|ge|GFE|75|727272776858
4uhd|Jon Gorenc Stanković|si|EF|73|364659647581
5qzn|Nelson Weiper|de|LG|70|726752682673
580d|Albert Vallci|at|B|69|696160576778
58lv|Jürgen Heil|at|DBFE|69|645964666673
5e07|Maurice Malone|de|LG|68|776863673175
5en0|Paul Koller|at|B|68|593247556876
5won|Simon Seidl|at|IFGK|68|766465685464
1l6r|Jacob Peter Hödl|at|HIFC|67|606769686454
1s0n|Gizo Mamageishvili|ge|GL|67|736665675058
1kex|Arjan Malić|ba|DI|66|624256576467
1uss|Petar Petrović|rs|BDC|66|684354556571
5ikc|Szymon Włodarczyk|pl|L|66|746551642367
5lm5|Seedy Jatta|no|LG|66|826348672667
5no9|Daniil Khudyakov|ru|A|66|656366686566
5h68|Niklas Geyrhofer|at|B|65|583047466572
5vtr|Leon Grgić|hr|L|65|676454612163
5x9n|Filip Rózga|pl|GFIE|65|886362683859
5y75|Emran Soglo|gb-eng|HC|65|755462675845
5ijc|Ammar Helac|at|A|64|656459676564
5z2i|Axel Kayombo|cd|LGHF|64|796259672754
1r15|Luca Weinhandl|at|FE|63|655962616360
1s7r|Luís Balbo|ve|CH|63|593453596252
5s7z|Belmin Beganović|at|LIK|63|836153632960
5zdm|Amady Camara|ml|L|62|785956642263
1j0a|Elias Lorenz|at|A|58|605460606058
>x66|Glasgow City FC|wsc
59pr|Lee Gibson|gb-sct|A|75|767173777676
1l4e|Nicole Kozlova|ua|LGJ|74|677565714868
5opl|Lisa Evans|gb-sct|DIK|73|776974776959
5aib|Linda Motlhalo|za|FE|72|766671746763
5awn|Abigail Harrison|gb-sct|LJH|72|747662712465
59qb|Hayley Lauder|gb-sct|FE|71|716471716765
5wvv|Lisa Forrest|gb-sct|LH|71|717161683759
1vq7|Yana Kotyk|ua|B|70|642349647459
5omr|Emily Whelan|ie|IHLK|70|696865705263
1l41|Sofia Määttä|fi|HIJ|69|676365695456
5ppb|Tia Primmer|gb-eng|FE|69|765564705661
5q75|Emily Gray|us|GF|69|746167724754
5uy7|Amy Muir|gb-sct|CB|68|624357586963
1l48|Amy Anderson|gb-sct|FE|66|686261655658
5q4h|Lana Golob|si|B|65|562644446566
5ymr|Sophia Martin|gb-sct|LG|65|626555664962
1pgx|Emma Brownlie|gb-sct|BDC|64|632346496465
5wvt|Erin Clachers|gb-sct|A|60|605754626061
1pgw|Louisa Boyes|gb-sct|FE|59|685653634557
1prx|Erín McLaughlin|ie|FGE|59|654354614667
>x67|F.C. København|dk
5a0r|Dominik Kotarski|hr|A|75|767275767673
5vkb|Gabriel Pereira|br|B|75|713962677382
4cwy|Mohamed Elyounoussi|no|GLI|74|797369765875
4qjk|Asger Sørensen|dk|B|74|574563617576
53ta|Felix Beijmo|se|BD|74|845665667384
5bq6|Diant Ramaj|de|A|74|767082787671
4t51|Jordan Larsson|se|IK|72|817165743573
5alw|Alex Král|cz|FGE|72|666671737275
5nhb|Rodrigo Huescas|mx|DI|72|816368716765
454z|Thomas Delaney|dk|EF|71|616164637178
51tg|Mads Emil Madsen|dk|FEG|71|636268706880
55tt|Youssoufa Moukoko|de|L|71|757061763371
55xq|Magnus Mattsson|dk|GFLE|71|606968745768
5pg4|Junnosuke Suzuki|jp|DBF|71|755463676876
59tq|Marcos López|pe|CH|70|785765716470
5tv0|William Clem|dk|EF|70|555565646769
1la1|Robert|br|HJ|69|836462733161
4pca|Birger Meling|no|CDHI|69|564863676862
4btj|Andreas Cornelius|dk|L|67|626555572879
4rqa|Rúnar Alex Rúnarsson|is|A|66|666566666664
1qz9|Viktor Daðason|is|L|64|756149602471
1lzw|Dominik Sarapata|pl|FE|62|635361605862
1s7c|Kenay Myrie|cr|D|62|745356625766
1slk|Geovanni Ndjee|cm|L|61|666246612558
1p31|Liam West|no|ILK|59|775653632942
1nr6|Hunor Németh|hu|FE|58|695256605561
1umv|Tobias Breum-Harild|dk|A|55|595655565955
>x68|Real Salt Lake|us
5ep2|Juan Manuel Sanabria|uy|CHE|75|766269737069
5sqd|Diego Luna|us|HGJL|74|796768764271
5ibg|Morgan Guilavogui|gn|JLKH|73|747168723972
44gd|Rafael|br|A|71|706472737072
4vmu|Stijn Spierings|nl|FEB|71|486867697174
54zv|Saba Lobjanidze|ge|IKHJ|71|826867734563
5wot|Noel Caliskan|de|EFDB|71|665565666864
4rq5|Justen Glad|us|B|70|673551547174
5etj|Victor Olatunji|ng|L|70|776756662376
5l9m|Lukas Engel|dk|BCHE|70|795865707070
4k4y|DeAndre Yedlin|us|DIBF|68|785060646467
55j4|Pablo Ruiz|ar|EF|67|626166696559
5tlc|Juan Arias|co|B|66|502643466769
5vu1|Philip Quinton|us|BDE|66|512441426479
5w62|Emeka Eneli|us|EF|66|704763666645
5atp|Sam Junqua|us|BCH|65|574051606573
5x0i|Dominik Marczuk|pl|IK|65|656162655550
1swo|Sergi Solans|es|L|64|626046622071
55kl|Alexandros Katranis|gr|CH|64|724958646066
5yjj|Zach Booth|us|IHGK|63|735658655162
1nrk|Aiden Hezarkhani|us|KLI|61|696253613050
5z6i|Griffin Dillon|us|FE|60|634757615164
1iqe|Ariath Piol|au|L|59|795644573065
1l02|Luca Moisa|us|FE|58|654753574855
1nrs|Colin Guske|us|EF|58|583649505557
1ofd|Jesús Barea|es|L|58|576143552556
1lwy|Kobi Henry|tt|B|57|603445445761
1vuj|Van Parker|ca|KI|55|635748532343
1l06|Chance Cowell|us|JH|54|705549562845
1l03|Luis Rivera|us|C|53|602934485055
1nsp|Max Kerkvliet|us|A|53|485853524852
1nsv|Omar Marquez|us|KI|53|654745562536
1nsx|Owen Anderson|us|GF|53|664149513766
1sbh|Antonio Riquelme|us|GF|53|654050513648
1nsc|Gio Villa|us|D|52|633235495054
>x69|Millwall|en2
5fjt|Femi Azeez|ng|IHKJ|75|787073754168
5mlk|Tristan Crama|fr|BD|75|685163677582
4n1d|Jake Cooper|gb-eng|B|74|483248527384
5ngl|Caleb Taylor|gb-eng|B|73|584051567280
4ykf|Casper De Norre|be|EF|72|646568726872
5etf|Alfie Doughty|gb-eng|CH|72|785871696768
5ifq|Mathis Servais|be|FHGJ|71|636369725361
5xig|Camiel Neghli|dz|IHGK|71|807067705066
1lrl|Mihailo Ivanović|rs|L|70|727056684070
4aup|Ryan Leonard|gb-eng|DE|70|696365666875
4fdy|Max Crocombe|nz|A|70|697066686970
5lzg|Taïryk Arconte|fr|LIK|70|787063712970
5yif|Zak Sturge|gb-eng|C|70|734762676672
57sd|Lukas Jensen|dk|A|69|696864696969
5agv|Mark Sykes|ie|ID|69|726364696368
5asv|Lyndon Dykes|gb-sct|L|69|666852642983
5fkl|Luke Cundle|gb-eng|GFE|69|716368705455
5lq0|Josh Coburn|gb-eng|L|69|556952642571
46hp|Danny Batth|gb-eng|B|68|302342416878
1msk|Ra'ees Bangura-Williams|gb-eng|IGKF|66|806062673451
504i|Jordi Osei-Tutu|gb-eng|DI|66|905859685863
5ob6|Derek Mazou-Sacko|fr|EF|66|665563666465
1owb|Kyrell Lisbie|gb-eng|HIJK|65|896257652861
5zrd|Jenson Metcalfe|gb-eng|FE|64|645661645963
1i6k|Daniel Kelly|gb-sct|FE|63|696058655865
5l8e|Elkan Baggott|id|B|63|532440466272
1nzk|George Evans|gb-eng|A|62|626262606261
4plf|Joel Coleman|gb-eng|A|60|585957605858
1jlp|Ajay Matthews|gb-eng|L|58|685747583052
1pex|Jack Howland|gb-eng|IK|58|745252603651
5pmu|Zak Lovelace|gb-eng|LIK|58|875748602548
>x6a|AS Saint-Étienne|fr2
5i5c|Jakob Breum|dk|GEF|75|667273773863
5mo1|Lucas Stassin|be|LG|74|797667763570
5tmw|Zuriko Davitashvili|ge|HJ|74|906468772562
4y13|Gautier Larsonneur|fr|A|73|717272757173
5mfc|Julien Le Cardinal|fr|B|73|733163657377
520g|Irvin Cardona|mt|IK|72|897164713074
5o1l|Augustine Boakye|gh|KGJI|72|886462743061
5bms|Thierno Ballo|at|HJL|71|886464745049
5zvc|Chico Lamba|pt|B|71|784353656983
1j5r|Sohaïb Naïr|dz|B|70|652849567074
1p5h|Tamar Svetlin|si|FGE|70|726568725866
547x|Mickaël Nadé|fr|B|70|333045507083
57yj|Maxime Bernauer|fr|BE|70|665372686978
5bq1|Pierre Ekwah|fr|FE|70|616666676675
5ew1|João Ferreira|pt|DBE|70|794160656776
5uba|Áron Csongvai|hu|FEB|70|616369636777
5ijs|Aïmen Moueffek|ma|FE|69|705666716470
1k2o|Mamour Ndiaye|sn|A|68|706667677066
5mdt|Ben Old|nz|CHJ|68|845863715972
1ip1|Mahmoud Jaber|il|FE|67|674061725865
1q3q|Ebenezer Annan|gh|CH|66|722753576570
1lgo|Kévin Pedro|fr|DBCE|65|692850606468
5zg8|Joshua Duffus|gb-eng|LKG|63|796253673865
1q55|Nadir El Jamali|fr|FKGI|62|695261654860
5ved|Lucas Lavallée|fr|A|62|626158636260
1mtw|Djylian N'Guessan|fr|L|61|756045642457
1pff|Lassana Traoré|sn|C|60|712842525571
1q7g|Strahinja Stojković|rs|D|60|612947536075
1rt4|Paul Eymard|fr|FE|58|695358585559
1sun|Marten-Chris Paalberg|ee|L|57|615647562557
1tzc|Adam Baallal|ma|FE|57|644858554856
>x6b|Stoke City|en2
5kzi|Sorba Thomas|gb-wls|HIDJ|75|877174734870
56gb|Viktor Johansson|se|A|74|757170777573
508y|George Hirst|gb-sct|L|72|727155664374
53xx|Ben Wilmot|gb-eng|BD|72|523956597276
56lu|Ben Johnson|gb-eng|DICK|72|694864687269
57zs|Ethan Galbraith|gb-nir|DEF|72|736470746666
5j59|Million Manhoef|nl|IK|71|826765745671
4xee|Svante Ingelsson|se|FGE|70|776568716484
5kil|Junior Tchamadeu|cm|DI|70|865460686274
5pue|Bae Jun Ho|kr|GHFJ|70|746269743655
1jzh|Tomáš Rigo|sk|EGF|69|646368686568
42b3|Aaron Cresswell|gb-eng|CBE|69|405972697460
4kvt|Ben Pearson|gb-eng|EF|69|525060666574
5pdw|Maksym Talovierov|ua|BDE|69|583851566878
5y72|Djibril Soumaré|sn|EF|69|575660646872
5ydn|Bosun Lawal|ie|BFDE|69|736064666780
5yys|Luke Graham|gb-sct|BC|69|623354617168
4l1t|Sam Gallagher|gb-eng|L|68|636957634577
5f1h|Josh Griffiths|gb-eng|A|68|686666686866
5h2p|Róbert Boženík|sk|L|68|746862653474
5h3q|Éric Bocat|fr|CH|68|775265676267
5m82|Lamine Cissé|fr|LIHG|68|816761722759
4amw|Ben Gibson|gb-eng|B|67|402848466775
3ms5|Frank Fielding|gb-eng|A|63|616259656163
1sjk|Ato Ampah|gh|IK|62|775657633350
1ldj|Freddie Anderson|us|B|58|522547515664
>x6c|Colorado Rapids|us
5l0r|Paxten Aaronson|us|FGE|75|837170766965
5xfv|Rafael Navarro|br|L|74|707258735579
4w5j|Rob Holding|gb-eng|B|71|403458627271
52z6|Youssef Maziz|fr|GFE|71|526972753464
4z01|Keegan Rosenberry|us|DCIH|69|685161656674
515l|Zack Steffen|us|A|69|696766696967
52vc|Reggie Cannon|us|DBI|69|853556646377
5o9s|Loïc Williams|es|B|69|633752576782
5x4f|Hamzat Ojediran|ng|EF|69|625462666775
5b24|Dante Sealy|tt|IHKJ|66|856759663451
5h41|Miguel Navarro|ve|CHBE|65|733151626266
5i92|Josh Atencio|us|EFB|65|644652556677
5lqn|Darren Yapi|us|LHIG|65|746048632368
5qo7|Kosi Thompson|ca|DBE|65|815455625972
1i6m|Wayne Frederick|tt|FGE|63|655155674952
1juj|Georgi Minoungou|bf|JHK|63|884648722254
5t5b|Jackson Travis|us|C|63|773147625654
5vmo|Noah Cobb|us|BDE|63|712843466463
5pwk|Theodore Ku-DiPietro|us|HGKJ|62|735953653856
5nof|Nico Hansen|dk|A|61|626255606258
1nrl|Alex Harris|us|JH|58|715948551852
5zp4|Ali Fadal|gh|FE|55|534654535345
1i6j|Kimani Stewart-Baynes|ca|JLH|54|695643552050
1q75|Sydney Wathuta|ca|L|54|665244552265
1i4e|Adam Beaudry|us|A|53|555356535549
1po1|Bryce Jamison|us|KI|53|654745562259
1sk3|Donovan Philip|lc|L|53|405636511761
>x6d|Sparta Praha|cz
5lmj|Veljko Birmančević|rs|JLKH|75|787173783857
5mei|Jonatan Braut Brunes|no|L|75|787457703778
4d3p|Pavel Kadeřábek|cz|DIK|74|644771707175
5pja|Matěj Ryneš|cz|HCJ|74|776974736776
5wdl|Patrik Vydra|cz|EBF|74|696870687180
1k28|John Mercado|ec|JHKI|73|876966733671
49sr|Jaroslav Zelený|cz|BCH|73|736271717275
5ia2|Adam Karabec|cz|IK|73|706874733864
56xr|Andy Irving|gb-sct|FGE|72|576773726573
1mpt|Emmanuel Uchenna|ng|B|71|684456557075
1nb4|Adam Ševínský|cz|B|71|734358637371
1jg8|Tobias Guddal|no|B|70|693651566877
4zf2|Elias Cobbaut|be|BC|69|644065646873
53io|Magnus Kofod Andersen|dk|FEG|69|726068716176
5m4z|Joao Grimaldo|pe|KJI|69|756764713659
5nkf|Sivert Mannsverk|no|EFG|69|605866686474
5x8b|Jakub Surovčík|sk|A|69|696672716967
5ybf|Josimar Alcócer|cr|HGCF|69|726262712461
1r3t|Jakub Martinec|cz|B|68|552343366970
1uiq|Hugo Sochůrek|cz|FEG|68|756164716160
5qko|Martin Suchomel|cz|DIH|68|725261646576
5tc0|Matěj Jurásek|cz|IK|68|776765695362
5i3c|Santiago Eneme|gq|GF|67|715765715864
1s74|Matyáš Vojta|cz|L|66|656555622871
5r58|Garang Kuol|au|JHKI|66|875858682846
1ioj|Dominik Hollý|sk|GFHE|65|705862655559
1iqq|Indrit Tuci|al|LK|65|676457612772
1vma|Viktor Vitályos|hu|C|63|723051595664
1vm9|Ebrima Singhateh|gm|JH|62|785956622453
5vi0|Krisztián Hegyi|hu|A|60|615858616159
1vm7|Ondrej Penxa|cz|JH|56|625852572356
>x6e|Standard Liège|be
5md5|Matthieu Epolo|cd|A|75|777168767774
54nv|Dennis Eckert Ayensa|ir|LGF|73|747254712970
4ilv|Casper Nielsen|dk|EF|71|677069706776
4qcu|Marco Ilaimaharitra|mg|EF|71|436267677074
53yh|Marlon Fossey|us|DIK|71|875362696573
4yvv|Thomas Henry|fr|L|70|397364633881
52nc|Dimitri Lavalée|be|BCE|70|625063657072
586n|Tobias Mohr|de|HCJ|70|816568695869
5byo|Timothé Nkada|fr|L|70|857256692465
5ijm|Bruny Nsimba|be|LG|70|886855713263
5svg|Ibe Hautekiet|be|B|70|633351507076
54f7|Josué Homawoo|tg|B|69|683046496783
5hg3|Boško Šutalo|hr|BDIE|69|584454627071
1kb0|Ryan Fosso|cm|EF|68|674861696170
514k|Mohammed El Hankouri|ma|HFLJ|68|666664716362
5l2i|Daan Dierckx|be|B|68|493149516872
4st1|Lucas Pirard|be|A|67|676565686766
57b5|Alexis Trouillet|fr|FE|67|585567716065
5nh3|Henry Lawrence|gb-eng|BDCI|67|754558616671
5r6v|Adnane Abid|be|IK|67|706760752143
1lfx|Rayan Touzghar|ma|FE|65|705765685970
1rtj|Salieu Drammeh|gm|HIJK|65|716058673160
1vdg|Laurens Goemaere|be|EF|65|604067635866
5bw6|Ibrahim Karamoko|fr|BEF|65|574754606573
5h1t|Sylvester Jasper|bg|IHK|64|765760683949
5t31|Gustav Mortensen|dk|CH|61|753350605653
5xi8|Belmin Dizdarević|ba|A|61|635856666362
1mo2|Bernard Nguene|cm|LJ|60|755847622358
>x6f|Havre AC|wfr
5raf|Zoé Stiévenart|fr|LHGJ|75|807369766174
5whv|Maïté Boucly|fr|CHJ|72|596772726969
5xk7|Marie Petiteau|fr|A|72|727270757271
5og1|Sarah Kassi|ma|FED|70|365866686569
5xxp|Taylor Beitz|ca|A|70|686576736872
5rar|Solène Champagnac|fr|EF|69|445963656865
1j2u|Célestine Boisard|fr|BCE|68|513948556871
5p4i|Esther Mbakem-Niaro|fr|L|68|846462673573
5xpn|Jade Nassi|ma|IDK|68|726365736461
5y05|Judith Coquet|fr|FE|68|676263695859
1m0g|Ikram Adjabi|dz|L|67|656461694272
5tqb|Mélinda Mendy|fr|FIGK|67|715964695462
5urs|Ángela Barón|co|B|66|633648496866
5xsb|Kédie Johnson|tt|CHJ|66|755660676267
1nnw|Shadia Nankya|ug|B|63|634247586267
1m0f|Emmy Lefèvre|fr|FE|61|625158635053
1m31|Luna Laboucarie|fr|L|58|595845563553
1mbe|Thaïs Gallais|fr|L|58|556044612141
1mbg|Talila Seika|fr|LD|58|635649593339
1okm|Maël Doré|fr|B|58|532643506146
>x6f|Havre AC|fr
4qdw|Mory Diaw|sn|A|74|757271757573
5asg|Ayumu Seko|jp|BEF|74|644266707478
5edy|Rassoul Ndiaye|sn|FEG|74|666174757072
41h6|Vincent Sasso|fr|B|73|322752547381
4s6m|Lionel Mpasi|cd|A|73|727069787270
1jue|Yanis Zouaoui|fr|CH|72|615369716966
5omj|Elias Jelert Kristensen|dk|DCIH|72|845768736762
5rpc|Junior Mwanga|fr|EF|72|635162687173
4o9e|Ally Samatta|tz|L|71|726962663772
5im6|Fodé Doucouré|ml|IDK|71|865965706465
5mcc|Amir Richardson|ma|FE|71|656367726569
5tas|Simon Ebonog|fr|FE|71|686070716865
51g9|Josh Maja|ng|L|70|757062702866
5iie|Timothée Pembélé|fr|DBI|70|784963716662
5f9u|Godson Kyeremeh|fr|IHLK|68|846561713642
5nw5|Kaito Mizuta|jp|GHFJ|68|746563724759
1o1u|Stephan Zagadou|fr|B|67|613648516862
1v8y|Sota Nakamura|jp|LHJ|67|776557732254
5azj|Félix Mambimbi|ch|LHIG|67|866456722654
1qyj|Enzo Koffi|fr|CH|65|764557625957
1nhz|Joan Tincres|fr|L|64|816049682356
5ykt|Mokrane Bentoumi|fr|GIFK|64|695760723846
5zrk|Ismaïl Bouneb|fr|GF|64|685662693851
1izl|Paul Argney|fr|A|63|656060646560
1kt4|Daren Mosengo|fr|FE|63|525361635956
1kt5|Guy Noël Zohouri|ci|FE|61|525262605755
>FCN||wde
5ws0|Nastassja Lein|de|HLJ|75|787372743759
5u52|Rebecca Adamczyk|de|A|73|716772757173
1ktz|Emőke Pápai|hu|LG|72|727267735160
5oew|Julia Pollak|de|CE|72|744969676970
1pfu|Sanja Homann|de|ID|71|746671686457
5wvl|Lourdes Romero|de|A|71|686873736869
1otg|Fany Proniez|fr|ID|70|635468696667
1pg1|Selma Ličina|me|FE|70|646368716364
1u6o|Louna Lapassouse|fr|LK|70|687358702353
1v2x|Marie Bleil|de|DCIH|70|725263656964
5tf2|Jonna Brengel|de|GF|70|666261743757
1ou2|Lara Meroni|ch|HJ|69|836366702844
1pfy|Laura Miller|lu|FE|69|595968676562
1sk7|Leia Varley|au|B|69|604652486874
1vfv|Alexsandra Lobanova|se|D|69|664660577070
5trw|Meret Günster|de|FE|69|426464646163
5tke|Maëlle Seguin|fr|FE|68|515664695655
5wlj|Amelie Thöle|de|FIEK|68|615866657165
5wlp|Franziska Mai|de|ID|68|616168665760
5oeo|Clara Fröhlich|de|B|66|405357626770
1ou4|Jacqueline Baumgärtel|de|LG|65|696860643144
1v2y|Keira Bednorz|de|D|65|764358576456
1sju|Zuzanna Grzywińska|pl|D|64|705158606256
5xys|Sina Tölzel|de|A|63|616263646160
5xyr|Marlene Lindner|de|C|62|684050556160
1oe5|Charline Coutel|fr|FE|59|635054624847
1ptg|Hanna Deuber|de|L|57|655749552451
>FCN||de2
5i1u|Julian Justvan|de|GKFI|73|796371755453
1qd0|Mohamed Alì Zoma|it|LJHG|72|887158733164
5949|Finn Ole Becker|de|FE|72|615568766360
1qr2|Adam Markhiev|fi|EF|71|625868706670
1kg9|Rafael Lubach|de|FEG|70|776268765763
5hph|Jan Reichert|de|A|70|726864707269
58jc|Giannis Masouras|gr|DI|68|904960645967
5m8t|Alexios Kalogeropoulos|gr|B|68|683451536773
5wzf|Rayan Ghrieb|fr|KI|68|726663713660
4m7t|Christian Mathenia|de|A|67|696652706965
50bv|Sigurd Haugen|no|L|67|846551663277
5id5|Fynn Otto|de|B|67|543348546769
5xtq|Mikayil Faye|sn|B|67|715259586570
1ld3|Andrea Ceresoli|it|CBH|66|654356626360
46ny|Adriano Grimaldi|de|L|66|556652603576
5wne|Tim Janisch|de|DI|66|795459695854
1sla|Styopa Mkrtchyan|am|B|65|633449436567
1p5u|Piet Scobel|de|L|64|556546592768
5udu|Javier Fernández|es|FGE|63|625161645162
1khd|Can Moustfa|sy|JGH|62|835256673143
1p4g|Justin von der Hitz|de|DI|62|775757655750
1ipm|Winners Osawe|de|EF|61|663848556067
1olp|Eric Porstner|de|CB|61|642849585866
1o26|Robin Lisewski|pl|A|58|605553666053
1p5s|Kristian Mandić|hr|B|57|662748545753
1w80|Marc Barjuan|de|FE|57|684954575257
5w6l|Nicolas Ortegel|de|A|54|565552565650
>x6g|Çorum FK|tr
5x4j|Alexandros Kyziridis|gr|JHIK|75|837373762565
5ekk|Jesús Ramírez|ve|L|74|787361703673
5hh4|Mohammed Diomande|ci|EFG|73|766871786871
5nxc|Alexandre Penetra|pt|B|73|663659597476
5rve|Hrvoje Smolčić|hr|B|72|682849587375
4nfz|Mame Thiam|sn|L|70|716966702972
583v|Ylber Ramadani|al|EF|70|455860656874
5szz|Andrei Borza|ro|CH|70|886164666370
459x|Fredy|ao|FGE|69|816765726959
4p8r|Marcos Felipe|br|A|69|716463757171
5c0m|Berat Özdemir|tr|EF|69|676069676573
5nk0|Gökhan Sazdağı|tr|D|69|696468676562
5nr6|Serdar Saatçı|tr|B|69|673048616872
5h4a|Markus Seehusen Karlsbakk|no|FJGH|67|726363715765
5apj|Cemali Sertel|tr|CB|66|703859636368
47ha|Serdar Gürler|tr|KJHI|65|806363664658
543f|Ahmed Ildız|tr|FGE|65|686466685964
52v8|Atakan Akkaynak|de|FIE|64|575161655666
5s77|Erhan Erentürk|tr|A|63|666261666662
1rw4|Hasan Abdulkareem|iq|KI|62|676457603348
5gsl|Hüseyin Bulut|tr|DI|56|655260614847
1v3q|Arif Şimşir|tr|A|51|494759584950
>x6h|STVV|be
1ja1|Leo Kokubo|jp|A|74|767064757671
4zyh|Shogo Taniguchi|jp|B|74|534561617574
51xz|Abdoulaye Sissako|fr|FEB|74|706469766978
5t9v|Arbnor Muja|al|HIKJ|74|906968744667
5pon|Visar Musliu|mk|B|73|683453667274
5pvz|Ilias Sebaoui|ma|HJ|72|756867754954
5zsj|Robert-Jan Vanwesemael|be|IDFE|70|686066725659
5h3i|Ryotaro Araki|jp|GLHF|69|816663722250
1pv7|Ryan Merlen|fr|FG|68|576966685369
5btn|Loïc Mbe Soh|fr|B|68|562948476676
1ju0|Samed Baždar|ba|LG|67|596667714058
55d5|Joedrick Pupe|be|B|67|462949436869
5hey|Taiga Hata|jp|CDHI|67|785663675969
1s8i|Shion Shinkawa|jp|GF|66|715463713746
5y8f|Oumar Diouf|sn|LKJ|64|716751642451
50o4|Wolke Janssens|be|BDE|62|596255626267
5tvb|Frederic Soelle Soelle|be|L|61|656048603264
1mir|Jay David Mbalanda|be|L|60|716246553359
1q0v|Kaito Matsuzawa|jp|GF|59|785160644256
5zwe|Alouis Diriken|be|BE|57|342238465857
5u4w|Matt Lendfers|be|A|55|644953606450
1pv6|Illyès Benachour|ma|GF|54|544850612946
5xs7|Ahmed Abo Rasain|sa|A|52|564850525652
>x6i|FC Seoul|kr
1koq|Yazan Al Arab|jo|B|74|762946527383
1som|Hrovje Babec|hr|EF|72|615664636481
5bi4|Song Min Kyu|kr|HJ|72|786766733976
5dsp|Choi Jun|kr|DFEB|72|825064696675
5g5t|Anderson Oliveira|br|HILJ|72|867064723366
4klh|Kim Jin Su|kr|CH|71|774565656575
4yws|Leonardo Ruiz|co|L|70|776958704284
52ol|Patryk Klimala|pl|L|70|836849663178
5myd|Ros|es|BEF|70|694761606976
50rc|Jeong Seung Won|kr|IFKE|69|776564686277
514s|Gu Sung Yun|kr|A|68|686662686865
52y5|Lee Seung Mo|kr|FE|67|726260666069
584w|Park Soo Il|kr|DCF|65|795561665769
4x8e|Moon Seon Min|kr|HIJK|64|906253663760
50q6|Cho Young Wook|kr|LIK|64|746459642868
5v97|Hwang Do Yun|kr|FE|64|744861675566
4r88|Kang Hyeon Mu|kr|A|62|626162646259
4zs5|Lee Han Do|kr|B|62|513849586074
1s39|Son Jeong Beom|kr|FGE|61|654456604754
5pec|Park Seong Hun|kr|B|61|603449546065
5432|Lee Sang Min|kr|B|58|432541385862
5aj6|Cheon Seong Hoon|kr|L|56|505441543062
5v9c|Ahn Jae Min|kr|CD|53|763044504559
1nbw|Yun Ki Wook|kr|A|51|515246595145
1nbq|Bato|ci|IK|50|694839542354
1pum|Kim Jee Won|kr|BL|50|612226305062
5pee|Park Jang Han Gyeol|kr|GF|50|634053512941
5qqy|Lim Jun Sub|kr|A|48|455152524546
1s37|Ko Pil Gwan|kr|FE|47|613949493845
>x6j|KV Mechelen|be
1n2v|Nacho Miras|es|A|74|727272767273
4a1w|Dennis Praet|be|GIFK|74|687175745967
4anh|Benito Raman|be|LIK|73|887367733464
51t9|Ortwin De Wolf|be|A|73|737075747374
5ron|Myron van Brederode|nl|HGJF|73|776465783248
58g0|Fredrik Hammar|se|EFG|72|605766666673
5rr2|Mike Eerdhuijzen|nl|B|71|492554467178
5rmp|José Marsà|es|BHCJ|70|784156606974
5fi8|Tommy St. Jago|nl|BDE|69|743253616775
5x5u|Thérence Koudou|fr|DIK|69|705765696570
59tj|Ryan Teague|au|EF|68|585661666281
5xsg|Bilal Bafdili|be|GFLE|68|725865733939
5v29|Kobe Corbanie|be|DEF|67|735563676359
5w7n|Gora Diouf|sn|BCE|67|712744576771
5fyp|Leo Hjelde|no|CB|66|663255606667
1p73|Luc Marijnissen|nl|BD|65|612445446367
5p22|Dikeni Salifou|tg|EF|65|444859596363
1n2w|Keano Vanrafelghem|be|LGK|64|526658683552
1shm|Bouke Boersma|nl|L|64|556753563265
5zbe|Bill Antonio|zw|IK|64|795859674140
1pts|Ian Struyf|be|B|63|704856546268
1qek|Maxim Kireev|by|GLKF|62|705359653241
1pag|Moncef Zekri|ma|HC|61|712855665259
1pr6|Halil Özdemir|be|LG|60|656150672048
5zw5|Lovro Golič|si|B|60|513839456453
1p7s|Tijn Van Ingelgom|be|A|58|566058605657
1p7t|Axel Willockx|be|A|56|615846546158
5x76|Massimo Decoene|be|FEB|55|413954564562
1pr4|Amine Ouahabi|ma|FE|54|654655594042
1m84|Noah Makanza|be|EF|50|554145514753
>x6k|US Saint-Malo|wfr
1ooc|Mama Diop|sn|LG|74|747556672375
5og5|Thelma Eninger|fr|FIEK|74|687074766154
5t0v|Eva Kouache|fr|DI|73|774962676965
5s9y|Julie Pian|fr|GFL|72|736969733661
5sz2|Morgane Belkhiter|dz|DI|71|765760646770
1u70|Kelly Koné|fr|L|69|696856672959
1u6s|Charlotte Boisneau|fr|EF|68|624061656267
1u6w|Florie Saint-Cricq|fr|FE|68|695263676164
1jw8|Maureen Umeugochukwu|ng|B|67|512447536864
5s6v|Claire Lelarge|fr|FE|67|605562656170
5saf|Inès Marques|fr|A|67|716568717163
1u73|Pamela Babinga|fr|L|65|806458652952
5zqa|Taëryne Job|fr|D|65|622651526063
1u6y|Jeanne Dumets|fr|FE|64|635561655857
>x6l|Club Tijuana|mx
1p9j|Gilberto Mora|mx|GJFH|74|716674764249
445l|José Antonio Rodríguez|mx|A|74|727567737272
5l6s|Jackson Porozo|ec|B|73|693244467276
4wm4|Ignacio Rivero|uy|HCFJ|72|766371736856
5bgg|Alejandro Gómez|mx|BCE|72|683554637371
4wz4|Unai Bilbao|es|B|71|324657507176
5ae3|Iván Tona|mx|FGE|71|645768706456
5k99|Francisco González|ar|KJHI|71|806868722562
1sjc|Rafael Fernández Inzunza|mx|DB|70|703957617069
1u89|Ramiro Árciga|mx|KJIH|70|696170733763
5jam|Adonis Preciado|ec|HIJK|70|915562704956
1u88|Alan Vega|mx|CH|69|754859636567
52xh|Frank Boya|cm|EF|69|415761616887
5gvn|Mourad Daoudi El Ghezouani|ma|L|68|466855643274
1u4v|Yael Padilla|mx|JGKH|67|666668693360
1u4p|Aarón Mejía|mx|D|65|653446596764
5j0n|Ángel Zapata|mx|FE|65|665364665854
1u8a|Pablo Ortíz|mx|C|64|663850556565
5t97|Elias Manoel|br|L|64|895946682170
1r6k|Diego Abreu|uy|L|62|706250583262
1u8b|Aldahir Pérez|mx|GF|62|655362624860
1u8c|Salim Hernández|mx|A|62|665857626659
1lzl|Juan Usma|ec|GF|58|604655603749
5ph8|Christian Castillo|mx|HJ|58|614954653442
>x6m|PFC Ludogorets|bg
1uoz|Petar Stanić|rs|GFJH|74|717074754970
4n2e|Hendrik Bonmann|de|A|74|767566727675
4szu|Ivaylo Chochev|bg|FEGL|74|697570726877
51ln|Deroy Duarte|cv|FEG|74|726468757178
5eie|Son|es|DICH|74|785266716777
1up0|Caio Vidal|br|HIJK|73|825967763453
1up1|Erick Marcus|br|IHKJ|73|866465743365
5192|Kwadwo Duah|ch|LIHK|73|847258703172
507d|Anton Nedyalkov|bg|CB|72|704661646977
515v|Bernard Tekpetey|gh|ILHK|71|816463733060
540b|Olivier Verdon|bj|B|71|542942457177
1hzz|Filip Kaloč|cz|EF|70|625962656975
44fa|Sergio Padt|nl|A|70|676964706772
1r72|Nathan Fernandes|br|HIJK|69|854965753247
1r8o|Hossam Abdelmaguid|eg|B|69|562947567065
5klx|Edvin Kurtulus|se|BD|69|713857636870
1uox|Idan Nachmias|il|B|68|573042506870
4vm8|Joel Andersson|se|DCIH|67|745164666366
5n6m|Aguibou Camara|gn|GIHF|66|795862724550
1q77|Rwan Cruz|br|LG|65|656652622361
1up3|Alberto Salido|es|LG|63|666459661946
1uoy|Ivan Yordanov|bg|EFC|62|674456595961
1pou|Mihail Polendakov|bg|DI|61|774252585659
4f6f|Georgi Terziev|bg|B|59|483638416066
>x6n|Indep. Santa Fe|lib
3m2d|Hugo Rodallega|co|L|74|617768714365
4ldo|Daniel Torres|co|EF|72|516170646675
4qpf|Andrés Mosquera|co|A|72|716966757173
53si|Nahuel Bustos|ar|LGHJ|72|837067743372
56py|Omar Fernández|co|GHFJ|72|746969733759
4m03|Emmanuel Olivera|ar|B|71|664351557273
4pdz|Christian Mafla|co|CH|71|634767706973
4r0l|Víctor Moreno|co|B|71|684152637176
50hw|Maximiliano Lovera|ar|HIGJ|71|856264753162
4oyt|Helibelton Palacios|co|BD|70|733959617075
4tzy|Kevin Balanta|co|BEF|70|855760656783
1myb|Luis Ángel Palacios|co|IGKD|68|756361692455
4os7|Alexis Zapata|co|IGK|68|766763713159
50ts|Mateo Puerta|co|D|68|782455666252
5b0r|Yílmar Velásquez|co|EFG|68|695363686573
5hgw|Iván Scarpeta|co|BC|68|633248626871
5owr|Franco Fagúndez|uy|GLF|68|737265682668
4vm2|Jáder Obrian|co|IKHJ|67|876358693662
5vio|Jhojan Torres|co|EF|67|554064656563
4rjj|Jeison Angulo|co|C|66|723556656369
5tld|Kilian Toscano|co|EF|65|645060626265
53s6|Andrés Amaya|co|ILK|64|805653673445
5qbn|Weimar Asprilla|co|A|63|616176616161
1tck|Martín Palacios|co|JH|57|704954582353
>x6o|Sampdoria|it2
48y3|Lorenzo Insigne|it|GHLJ|74|737275773242
4y1d|Tobias Lauritsen|no|L|74|477556624379
4yf9|Peter Vindahl|dk|A|74|757076777570
5a4z|Yari Verschaeren|be|GIFK|74|687074794448
5eo2|Salvatore Esposito|it|EF|74|696273757169
5mbv|Björn Meijer|nl|CHJ|73|676270697079
5943|Luca Ravanelli|it|B|72|593949557472
5jk2|Danel Sinani|lu|GILF|72|696874734169
4wre|Oliver Abildgaard|dk|EFB|71|576266666884
4x18|Stefan Gartenmann|ch|B|71|613361637178
5nqk|Mattia Viti|it|B|71|663553537273
4q5s|Gennaro Tutino|it|LG|70|797068723966
5lkr|Alessandro Di Pardo|it|DI|70|785465666765
5xj4|Tjaš Begić|si|GIHL|70|826666724855
4f6q|Jordan Ferri|fr|EF|69|526068716572
4pn0|Alex Ferrari|it|B|69|563752616976
4pps|Liam Henderson|gb-sct|FEG|69|736568706676
4qh1|Alessandro Bellemo|it|FE|69|446268706572
51yy|Fabio Depaoli|it|DI|69|735564656567
5een|Manuel Cicconi|it|CH|69|736569706264
5sx0|Simone Ghidotti|it|A|69|696867696968
5yim|Alessandro Pio Riccio|it|B|67|523448506771
4w7u|Antonino La Gumina|it|L|66|736660663671
5xku|Nikola Sekulov|it|LG|65|656464685160
>x6p|Chengdu FC|cn
499n|Wellington Silva|br|HILJ|74|917066773167
4ugg|Rômulo|br|IKGL|74|817172765373
58tv|Felipe Silva|br|L|74|767360682882
1ink|Matheus Jussa|br|EF|70|655562666778
4sc0|Wei Shihao|cn|HJLG|70|906862713567
4u1b|Egor Sorokin|ru|B|70|633948437171
4tdq|Liu Dianzuo|cn|A|69|686869696870
4n8l|Yang Mingyang|cn|FEG|65|805462675568
4r55|Liao Lisheng|cn|FE|62|706161646364
56xw|Wang Ziming|cn|LG|62|816050623271
5rxg|Hu Hetao|cn|DCF|62|842743545568
4z7k|Han Pengfei|cn|B|61|435152565879
5fm6|Li Yang|cn|B|61|512638456172
1j5b|Behram Abduweli|cn|LIH|59|745743592073
5rz7|Wang Dongsheng|cn|DCIH|58|692643555351
5wfq|Jian Tao|cn|A|58|575855585757
4t9u|Gan Chao|cn|FIGK|57|795457595261
4u6k|Dong Yanfeng|cn|BD|56|702747575466
5ria|He Yiran|cn|BCH|56|562637455571
3zp2|Feng Zhuoyi|cn|EFB|55|324952535658
4r6f|Muzepper Mirahmetjan|cn|FEB|55|385761545854
5rxo|Mutellip Iminqari|cn|JHK|55|554550574559
5wfr|Tang Chuang|cn|L|54|625536492160
1ppw|Alex Jojo|hk|D|53|632532465252
5rxk|Ran Weifeng|cn|A|50|515053525148
5wfu|Liao Rongxiang|cn|FE|50|663848504459
1o3y|Li Moyu|cn|L|49|605242532037
1ppt|Peng Haochen|cn|A|49|495049484949
1o40|Wang Ziteng|cn|D|48|592528474657
5wfs|Qeyser Ezimet|cn|KI|48|654739522542
>x6q|Cerro Porteño|lib
49nz|Juan Iturbe|py|KLI|74|817667763166
55ss|Manuel Roffo|ar|A|74|747473737474
4o29|Pablo Vegetti|ar|L|73|527461654076
4uae|Cecilio Domínguez|py|HIKJ|73|797169744468
5aco|Gustavo Velázquez|py|BDE|73|743147557278
505g|Blás Riveros|py|CHJ|72|805369746669
4r9f|Jonatan Torres|ar|LG|71|607054682371
4zex|Lucas Merolla|ar|B|71|402650497181
59xd|Ignacio Aliseda|ar|HLJG|71|816966733660
5h0l|Matías Pérez|ar|BEF|71|623646467371
598f|Fabricio Domínguez|uy|DIFG|70|835465706066
5fer|Jorge Morel|py|EFB|70|676261606878
4vr0|Gastón Giménez|py|EF|69|615967686477
453t|Roberto Fernández|py|A|68|686664686865
48w1|Sergio Araujo|ar|LG|68|657167704471
50l1|Robert Piris da Motta|py|EBF|68|613957626776
5902|Iván Ramírez|py|D|68|694867666469
5duz|Mateo Klimowicz|de|GLJF|68|775763743146
5vme|Lucas Quintana|py|B|68|703946526967
1ir0|Gabriel Aguayo|py|IK|66|846059683855
4y4x|Abel Luciatti|ar|BC|66|595045526765
1jst|Alexis Cañete|py|BD|65|664453546663
4zfb|Guillermo Benítez|ar|CH|65|724855606464
1ijf|Ariel Gamarra|py|EFB|63|554655616565
1tc8|Marcelo Chaparro|py|CH|62|744966585664
1tc9|César Bobadilla|py|FEG|62|734560615661
1rgm|Darío Espínola|py|IK|60|665856603458
1smr|Carlos Franco|py|GF|60|705761604152
1o61|Freddy Noguera|py|L|59|535944502164
1v0r|Matías Vera|py|A|57|615854566152
>x6r|Platense|ar
4g9v|Nicolás López|uy|LKG|74|708174792553
5nzh|Ignacio Vázquez|ar|B|74|465245547580
4lxq|Víctor Cuesta|ar|B|73|564646597481
539k|Gastón Togni|ar|HJC|73|747071736371
5aaa|Juan Pablo Cozzani|ar|A|73|727069777271
5nbi|Franco Zapiola|ar|HGJF|71|786168716073
1n0o|Maximiliano Amarfil|ar|FEIB|70|665967726762
502k|Bautista Merlini|ar|GHIF|70|796567724152
5237|Iván Gómez|ar|FGE|70|616264716574
55z5|Leonardo Heredia|ar|LJH|70|537067704375
56qa|Guido Mainero|ar|IK|70|866561714771
56qr|Augusto Lotti|ar|LG|70|807058682973
5elc|Agustín Lagos|ar|D|70|825564706471
5vzk|Juan Saborido|ar|D|70|763660676268
1nen|Tomás Nasif|ar|L|69|737055694468
5s0v|Juan Carlos Gauto|ar|IHFK|69|816263722957
1l0f|Luciano Giménez|ar|LG|68|696656654474
1nb1|Eugenio Raggio|ar|BD|68|654961616966
1ngb|Nicolás Retamar|ar|IKG|68|816956713263
5qhx|Héctor Bobadilla|py|L|68|696854662061
5vii|Martín Barrios|uy|FEB|68|616367666266
5vtl|Santiago Quirós|ar|BC|68|643656586865
1n0j|Brian Bustos|ar|A|67|666664696666
522m|Gonzalo Goñi|ar|B|67|462844466773
5ava|Gonzalo Lencina|ar|L|67|716949632450
5qmr|Tomás Silva|ar|C|65|734158646147
1m3x|Fabricio López|ar|DI|64|774052555955
1lp5|Mateo Mendía|ar|B|63|503135446565
1lpb|Manuel Tucker|ar|IK|62|765457653042
1lrb|Felipe Bussio|ar|EF|62|604358625672
1siw|Pablo Ferreira|ar|FE|62|664961635557
1lp4|Santiago Dalmasso|ar|FE|60|685357615457
1lpa|Franco Minerva|ar|HJ|59|675456603152
1oe3|Celías Ingenthron|ar|C|58|713851535458
5ahg|Nicolás Sumavil|ar|A|52|475362574752
>x6s|FC Lugano|ch
4ig9|Renato Steffen|ch|IGLK|74|807072744964
5tjp|Mattia Zanotti|it|DIK|74|805970746872
5t1d|Uran Bislimi|ch|FGEL|72|696671746474
4wyg|Anto Grgić|ch|EF|71|616876666574
556w|Antonios Papadopoulos|de|B|71|663356596883
58te|Kevin Behrens|de|L|71|706951644184
4p64|David von Ballmoos|ch|A|70|717172697170
1kfz|Daniel dos Santos|ch|GFE|69|696068703950
1p4h|Ahmed Kendouci|dz|FKGE|69|736965726262
537k|Hannes Delcroix|ht|BCE|69|663560606870
5jdl|Yanis Cimignani|fr|IHKJ|69|766464715263
4eye|Ezgjan Alioski|mk|CHJ|68|697070736468
57pn|Lars Lukas Mai|de|B|68|493555536578
5kee|Felix Gebhardt|de|A|68|676465716766
5wiy|Beckham Castro|co|HJG|68|705861693059
5y0w|Claudio Cassano|it|GLF|68|826364733644
5xhf|Joel Bichsel|ch|B|66|602942516480
5xgy|Martim Marques|pt|CHJ|65|713659696146
1p2w|Damian Kelvin|ch|B|63|622841435978
1n5g|Elias Pihlström|se|JH|62|675858632655
5xhe|Fotis Pseftis|gr|A|62|656163656559
1squ|Carbone|br|B|60|613948525965
1ujk|Bekhruz Karimov|uz|DC|60|714154615552
1i89|Diego Mina|ch|A|56|535654575354
1v8s|Gjan Ajdin|se|EF|56|524048515257
1irn|Jason Parente|ch|HJ|55|754850543255
1vjm|Christian Raffa|ch|JH|55|705546582543
1sil|Nicolò Puddu|ch|GL|54|585051561944
1urt|Dereck Moncada|hn|KI|54|695445602741
>x6t|Daejeon Hana|kr
4irh|Lee Chang Geun|kr|A|74|747467757472
5kze|Kim Bong Soo|kr|FEB|72|675965696879
58w0|Kim Moon Hwan|kr|DIEK|70|835361696468
4khx|Joo Min Kyu|kr|L|69|627056674679
5hte|Gustav Ludwigson|se|HCKI|69|796462703079
52xv|Kim Hyeon Ug|kr|KILG|68|776566704856
5vye|Cho Sung Gwon|kr|BD|68|832851526577
4rc4|Lee Myung Jae|kr|CBH|67|806262686167
50ro|Jeong Jae Hee|kr|IKJ|66|816558674665
53pu|Lee Soon Min|kr|FEB|66|695962676578
5e4c|Seo Jin Su|kr|LHJG|66|786658672365
5hae|Diogo Oliveira|br|LK|66|846346623280
5jcm|João Victor|br|IK|66|815758693155
5myi|Anton Krivotsyuk|az|BCE|66|824055616477
5njf|Bobsin|br|FEB|66|675162666474
53wy|Ha Chang Rae|kr|B|65|453346486474
5ajd|Um Won Sang|kr|IKL|65|796159683765
5ay7|Masatoshi Ishida|jp|LFGE|65|766561674570
5dlc|Kim Min Duk|kr|BDE|65|863439546472
5eow|Park Kyu Hyun|kr|CHJ|65|762951646070
4wc6|Yu Kang Hyun|kr|LG|64|676546632764
50dm|Kang Yoon Seong|kr|DIFE|64|734756625971
442z|Lim Jong Eun|kr|B|62|343852526171
51op|Seo Young Jae|kr|CH|62|723352605761
57mt|Kim Jun Bum|kr|FGE|62|735357655466
57mv|Lee Hyun Sik|kr|FDIE|61|715459645764
5vlr|Moon Geon Ho|kr|KLJI|58|715048604866
52ju|Kim Jin Ya|kr|DCIH|57|784953595157
5k1j|Lee Kyung Tae|kr|A|57|575551585757
4zhu|Oh Jae Suk|kr|DC|55|333453585665
5lgy|Lee Jun Seo|kr|A|55|565353565654
1ixz|Kim Min Su|kr|A|51|534948525349
1tp9|Kim Do Yeon|kr|C|49|602634454750
1tp3|Gu Hun Min|kr|JH|48|644841512436
1tp0|Park Byeong Chan|kr|EF|47|593345444253
1tpd|Kim Ji Ho|kr|KI|47|654840482347
>x6u|Gaziantep|tr
4iut|Alexandru Maxim|ro|GLF|74|637376763459
5eu4|Kacper Kozłowski|pl|FIGE|72|656568756470
51e8|Luis Pérez|es|DI|70|824659646474
4uwl|Juninho Bacuna|cw|FEG|69|736869726375
5a8y|Deian Sorescu|ro|IDK|69|867064686169
5gkg|Sontje Hansen|cw|HIGJ|69|876362722957
5yda|Trivante Stewart|jm|L|69|826960673673
4f14|Serdar Dursun|tr|L|68|556959633973
4k02|Myenty Abena|sr|B|68|694155576581
5f0x|Arda Kızıldağ|tr|B|68|613748527071
5l21|Ulrich Meleke|ci|EBF|68|742753636680
5nzg|Drissa Camara|ci|FGE|68|695767686162
545g|Nazim Sangaré|tr|BDI|66|784759686568
5be1|Florin Ștefan|ro|CHJ|66|735762626170
5jv2|Kerim Çalhanoğlu|de|CH|66|725163655965
5mcr|Kacper Tobiasz|pl|A|66|646364676466
5nww|Ogün Özçiçek|tr|EF|66|675765696259
5div|Halil İbrahim Dervişoğlu|tr|LG|65|706362713962
5l1r|Mirza Cihan|tr|HIJ|59|675256633341
1pyp|Enver Kulasin|ba|IK|58|686049633147
1our|Ali Osman Kalın|tr|L|53|565538481846
>x6v|FC Juárez|mx
4jah|Rodrigo Dourado|br|EF|74|704266677573
5146|José Luis Rodríguez|pa|JKHI|73|886866752866
56od|Monchu|es|FE|73|667373716869
4wih|Óscar Estupiñán|co|L|72|647252663382
51f8|Sebastián Jurado|mx|A|72|746671757469
54if|Alejandro Mayorga|mx|CF|72|845764776875
5r7p|Denzell García|mx|EDF|72|655265677163
1u85|Guilherme Castilho|br|FE|71|686474705868
4pei|Jesús Murillo|co|BDE|71|803854627177
5esm|Haret Ortega|mx|B|69|534045526976
5wm4|Madson|br|IHKJ|69|816462702144
44f2|Javier Aquino|mx|DCI|68|736368716454
52qy|Jairo Torres|mx|KGJI|68|826563695267
5fi9|Gilberto Sepúlveda|mx|B|68|653746486876
5ndi|Ricardinho|pt|KHJI|67|726664684058
5dro|Francisco Nevárez|mx|DI|66|584361666656
5fak|Raymundo Fulgencio|mx|IHK|66|855461665263
5j4x|Luca Martínez Dupuy|mx|L|66|756651662566
5odq|Ettson Ayón|mx|L|63|656646572355
5h25|Benny Díaz|us|A|62|625959666262
1u86|Eder López|mx|DC|60|663351585662
1n27|Guillermo Ruiz|es|A|55|544849615456
>x6w|Qarabağ FK|az
4kau|Abdellah Zoubir|fr|JHG|74|736871763360
52f8|Kady|br|GF|74|746775734669
5j9b|Mateusz Kochalski|pl|A|74|747166807473
5mno|Cebrail Makreckis|lv|DI|72|815869746674
5y7b|Renaldo Cephas|jm|HIJ|72|916763732965
5e67|Bruno Langa|mz|CHJ|71|834960726470
5t7j|Pedro Bicalho|br|FE|71|666566716775
1suf|Martin Zlomislić|ba|A|70|687067706868
51bc|Marko Janković|me|FE|70|715968726262
1k85|Elvin Cafarquliyev|az|CHF|69|725065706564
5ii9|Matheus Silva|br|DBI|69|824959716468
4ywx|Joni Montiel|es|GHFJ|68|616670734460
5y34|Oleksiy Kashchuk|ua|KIH|68|726368683657
5ym9|Shahruddin Magomedaliyev|az|A|68|706562717067
1k87|Bahlul Mustafazada|az|BED|67|622648596869
1k89|Badavi Hüseynov|az|B|67|542950576667
1qeg|Dani Bolt|br|DI|67|743256666364
5xfq|Musa Qurbanli|az|L|66|706649642267
1k8d|Abbas Hüseynov|az|DBC|65|734261636264
1v9q|Bence Várkonyi|hu|B|65|653047496567
1sk0|Jérémie Gnali|fr|CH|64|763857625964
5t58|Samuel Lobato|pt|FGE|64|565560635966
5e4u|Jaly Mouaddib|fr|GIKF|63|795360654657
1o5x|Zakaria Sawo|gm|L|62|836152572471
1sl4|Hikmat Cabrayilzada|az|GF|59|765156623454
>x6x|Derby County|en2
4kgw|Carlton Morris|gb-eng|LG|74|697459703477
4qzk|Matt Clarke|gb-eng|B|73|483754627479
5alq|Jacob Widell Zetterström|se|A|73|757265757568
4kyu|Alex Mowatt|gb-eng|EF|72|506973696571
4puz|Sammie Szmodics|ie|GHLF|72|747268745162
50sv|Lewis Travis|gb-eng|EF|72|635965686978
5ei1|Filip Bilbija|de|GLF|72|657070733267
5tuu|Bobby Clark|gb-eng|GFE|71|686169735159
5vy5|Patrick Agyemang|us|LGHJ|71|786953682774
5xyx|Sondre Langås|no|B|71|863857646885
4dzs|Charlie Taylor|gb-eng|CBE|70|545267687270
4wm6|Joe Ward|gb-eng|DI|70|795668696261
57z0|Dion Sanderson|gb-eng|B|70|664055586975
5rr4|Derry John Murkin|gb-eng|CH|70|854963676177
4oh3|Ryan Hedges|gb-wls|HICD|69|766464705867
53zw|Rhian Brewster|gb-eng|LGHJ|69|776956703262
5ovi|Oscar Luigi Fraulo|dk|EFG|69|686166696270
4rfc|Lars-Jørgen Salvesen|no|L|68|676653613881
5j3o|Max Johnston|gb-sct|DI|68|814161636272
4sxu|Josh Vickers|gb-eng|A|67|666765676665
4y4w|Corey Blackett-Taylor|gb-eng|HJ|67|886158715159
59w3|Kenzo Goudmijn|nl|FGE|67|725766726154
4doh|Craig Forsyth|gb-sct|CBH|66|385764616966
4wgc|Ryan Nyambe|na|DI|65|773556636274
3wla|Richard O'Donnell|gb-eng|A|64|636463646363
1nd9|Cruz Allen|gb-wls|GF|56|674855593451
1nzj|Owen Eames|gb-eng|FE|56|665255595253
>x6y|Atlético Tucumán|ar
4lq1|Leandro Díaz|ar|L|74|647562692775
5906|Juan Gabriel Rodríguez|ar|B|73|683956637279
4lvx|Martín Benítez|ar|GILF|72|766968744961
51bw|Gastón Suso|ar|B|72|434652487282
4rba|Leonel Di Plácido|ar|DI|71|866063716372
5ika|Renzo Tesuri|ar|IFDK|71|766568734249
5tdc|Kevin Ortiz|ar|FEB|71|696265706873
1jse|Clever Ferreira|py|B|70|622345577070
584i|Luis Ingolotti|ar|A|69|706864727064
5eld|Ramiro Ruiz Rodríguez|ar|ILHK|69|796864673667
4pbw|Julián Fernández|ar|EF|68|675460666675
4vlz|Alexis Canelo|ar|HLJ|68|786965662871
57xw|Maximiliano Villa|uy|DIC|68|583654626866
59dr|Gianluca Ferrari|ar|B|68|724359616385
5zwo|Franco Nicola|uy|HGFJ|68|806562684455
4rm9|Ezequiel Ham|sy|FGE|67|565867675569
58xx|Gabriel Compagnucci|ar|DIBK|67|755859636262
5leg|Juan Infante|ar|CHJ|66|695256636472
5lns|Nicolás Laméndola|ar|HIJC|66|826061685161
55x7|Tomás Durso|ar|A|64|646360656466
5ulx|Manuel Brondo|ar|L|63|716151632756
5obc|Ignacio Galván|ar|CHJ|62|703858605763
5w6a|Moisés Brandán|ar|D|60|673252605855
1nmf|Luciano Vallejo|ar|BC|59|613140466066
5946|Patricio Albornoz|ar|A|59|605954626055
1lpi|Lautaro Godoy|ar|FGE|58|605058634865
1qwq|Carlos Abeldaño|ar|L|55|645649552152
1rfo|Leonel Vega|ar|EF|55|633651535157
>x6z|Club Necaxa|mx
4lyc|Lorenzo Faravelli|ar|FGE|74|817272747066
5zvl|Javier Ruiz|ar|KJGI|72|816568765167
1pqt|Naves|br|B|70|642947556975
55xl|Julián Carranza|ar|L|70|656960694376
5tl9|Juan Pablo Torres|co|GF|70|696965705448
1u76|Kevin Duvan Ante Rosero|co|KJI|69|726568705264
5hni|Agustín Oliveros|uy|BC|69|583561667071
1u7f|Ricardo Monreal|mx|LKGI|68|686953632371
4y42|Alexis Peña|mx|B|68|454350506675
1u75|Raúl Martínez|mx|BD|67|624254536673
5c0o|Danny Leyva|us|FEB|67|596066675858
1khs|Emilio Rodríguez|mx|KJI|66|906060705158
5rp7|Pedro Pedraza|mx|EF|66|604357596370
1u87|Diego Ochoa|mx|BE|63|503950476370
53qa|Carlos Vargas|mx|BC|63|824654616170
1sjd|Luis Ronaldo Jiménez|mx|A|62|735855627359
1u71|Francisco Méndez|mx|B|61|532943436067
1u77|Rogelio Cortéz|mx|L|61|746347612553
5yuw|Matías Espíndola|ar|GF|61|625158624859
5o8s|Emilio Martínez|mx|D|60|713851585664
1u8e|Javier Orantes|mx|A|58|655155606554
>x70|BSC Young Boys|ch
4mbo|Edimilson Fernandes|ch|EFB|74|676469717569
52dt|Cédric Zesiger|ch|B|74|674355597185
5kts|Alvyn Sanches|ch|GFLE|74|866569776366
519d|Christian Fassnacht|ch|ILGK|73|767068733669
4q9l|Gregory Wüthrich|ch|B|72|413551547283
59lg|Samuel Essende|cd|L|72|746950672681
5i3a|Marvin Keller|ch|A|72|737070737373
5jsc|Joël Almada Monteiro|ch|HILJ|72|816964734778
45a4|Loris Benito|ch|BC|71|665063647079
5e5d|Armin Gigović|ba|EFG|71|656070736375
5eum|Darian Males|ch|IGFK|71|796567713666
4xe4|Sandro Lauper|ch|BEF|70|736565696972
5i4o|Isaac Schmidt|ch|CFDH|70|775460746664
5qe5|Lewin Blum|ch|DC|70|742764696667
41ul|Joël Mall|cy|A|69|716663707169
5dhq|Kastriot Imeri|ch|GHFL|69|727168715966
5j92|Jaouen Hadjam|dz|CHBJ|69|795459696575
1m97|Dominik Pech|cz|FGE|68|676268715665
5ijr|Alan Virginius|fr|HILJ|68|906059702742
5k1w|Kaly Sène|sn|L|68|856863732768
5smb|Ryan Andrews|gb-eng|DIK|68|855658696264
4pvw|Saidy Janko|gm|DBI|66|835257646172
5xoz|Facinet Conte|gn|LKI|63|816344661945
1mdk|Rhodri Smith|ch|C|62|693852595953
1sie|Stefan Bukinac|rs|CH|62|614151576066
1qq9|Olivier Mambwa|ch|C|58|603748565361
4wp2|Dario Marzino|ch|A|57|635253606353
1i86|Benjamin Kabeya|ch|EDF|54|653549525064
1vjf|Edin Etoski|ch|IK|53|624847552841
>x71|Avellino|it2
4ms1|Armando Izzo|it|B|74|424053657572
4ln8|Tommaso Biasci|it|L|70|806958713770
5wfx|Tommaso Martinelli|it|A|70|716968707169
1p0w|Brando Moruzzi|it|CH|69|744560646467
4jvh|Roberto Insigne|it|G|69|816869713548
53bu|Lorenco Šimić|hr|B|69|373447466882
5ezk|Marco Sala|it|CH|69|825466696363
5qh5|Daniel Fila|cz|L|69|726857673272
4hqa|Tommaso Cancellotti|it|DBI|68|685259656472
4q5t|Luca Palmiero|it|EF|68|676271716258
5iyr|Martin Njøten Palumbo|no|GF|68|756265695762
499l|Antony Iannarilli|it|A|67|666766686666
4uqs|Andrea Favilli|it|L|67|526751652567
5eep|Luca Pandolfi|it|L|67|756657643768
5tjo|Alessandro Fontanarosa|it|BC|67|755256646862
5ykc|Michele Besaggio|it|FG|67|706268715971
59h4|Michael Venturi|it|B|66|494857596764
5u82|Giacomo Faticanti|it|EF|66|484459606367
1qdg|Luca Di Maggio|it|FG|65|685661656066
>x72|Albacete BP|es2
4py5|Munir|ma|HIJK|74|767472743461
59qe|Rober|es|KGIF|73|806271773248
4ksp|Puertas|es|ILHK|72|697171734369
4tqh|Vallejo|es|B|72|624255637263
4sq5|Agus Medina|es|FGIK|70|666967696677
58f9|Corpas|es|IHDC|70|836467695965
5ags|Carlos Neva|es|CBH|70|765260686570
50kw|Lluís López|es|B|69|643656616877
5830|Fran Gámez|es|DI|69|705459646576
5glf|Pepe Sánchez|es|B|69|634859666966
5eth|Samuel Obeng|gh|L|68|836850622485
5g2b|Carlos Marín|es|A|68|706464707065
5x11|Sergio Ortuño|es|FEB|68|716362696369
49xh|Diego Mariño|es|A|67|676764656766
1skx|Álex Rubio|es|LJK|66|746754672352
4j8t|Higinio|es|L|66|546759643760
5pc5|Javi Moreno|es|BD|66|683653596471
5s24|Pacheco|es|FEG|66|545963676063
1l83|Javi Villar|es|FEB|65|575762656662
1mif|Lorenzo Aguado|es|DI|65|693456616360
1pen|Víctor Valverde|es|HIJK|65|786058663457
1skf|San Bartolomé|es|GF|65|676166665169
5edu|Soberón|es|LG|64|476863633263
1mct|Capi|es|EF|62|735458646061
1ogw|Dani Bernabéu|es|CH|62|794756655450
1lk2|Mario Ramos|es|A|59|596252565961
1ndf|Jota|es|D|58|734449595349
1qb2|Antonio Velilla|es|B|58|722543545767
1rj2|Alberto Morientes|es|LG|58|736144612139
>x73|Shanghai Shenhua|cn
4q79|Rafael Ratão|br|JLKH|74|787368774378
54ax|Wilson Manafá|pt|DCIH|71|835864726676
4ibt|João Teixeira|pt|GFLE|70|706867713661
1kvq|Chan Shinichi|hk|CH|69|855461666276
56a2|Gao Tianyi|cn|FIGK|69|736170685776
592p|Zhu Chenjie|cn|B|69|804147606782
4nk1|Wu Xi|cn|FE|68|696468646778
4rke|Xie Pengfei|cn|IKG|66|776163664966
592o|Jiang Shenglong|cn|B|66|645055596769
59jo|Makhtar Gueye|sn|L|66|466854593171
1imy|Luís Asué|gq|LKI|65|666651612664
5nd7|Saulo Mineiro|br|LKJI|63|666354642169
592q|Xu Haoyang|cn|CFHE|62|765560625462
5dra|Wang Haijian|cn|FEB|62|725858646157
5dnm|Ma Zhen|cn|A|61|606157636056
4chk|Li Ke|cn|EF|60|636061636053
5679|Xue Qinghao|cn|A|60|616259616159
567a|Yang Shuai|cn|B|59|463543415967
5xqx|Jin Shunkai|cn|B|59|682233385774
4vzg|Yang Zexiang|cn|CDHI|58|735454585370
4r6i|Li Songyi|cn|B|57|434057575765
1j4d|Yang Haoyu|cn|FG|56|685053604365
1j46|Liu Chengyu|cn|LGF|55|725539521659
5928|Wang Shilong|cn|DB|54|473749455057
5m3u|Zhu Yue|cn|DB|54|562639415458
1ppy|Wu Qipeng|cn|BE|52|632428365358
1j4g|Han Jiawen|cn|HJ|51|674345542441
1j48|Huang Ming|cn|DB|50|612633365053
1o4r|Zhang Bin|cn|B|49|602132355155
>STP||de2
4rkx|Eric Smith|se|BEF|74|675967677376
4tte|Mathias Rasmussen|no|FGE|73|706872776467
5kz4|Joel Chima Fujita|jp|GEF|73|706168776273
4ztx|Mathias Pereira Lage|pt|LJGH|72|787274735867
5rrk|Martijn Kaars|nl|L|72|787167703672
4hnk|*Branimir Hrgota|se|GLF|71|737267712565
1s1k|Tomoya Andō|jp|B|70|603450537171
4wid|Marcus Mathisen|dk|BE|70|585560626980
5izi|Arkadiusz Pyrka|pl|DIHK|70|855660686563
4j36|Adam Dźwigała|pl|BD|69|704454566773
4tts|Dimitar Mitov|bg|A|69|686965706870
5eot|David Nemeth|at|B|69|502947516976
5xfm|Louis Oppie|de|CHFJ|69|736065666478
53jw|*Lars Ritzka|de|CBHE|68|704862656465
55oo|Connor Metcalfe|au|FKIG|68|686066706273
5gcy|Ricky-Jade Jones|gb-eng|LHJ|68|936454662966
1mtg|Abdoulie Ceesay|gm|L|67|706748652667
58c9|Taichi Hara|jp|LKJ|67|596558642671
5e09|Ben Voll|de|A|67|686465706866
5km1|Erik Ahlstrand|se|ILFK|65|725659653657
1mva|Gísli Þórðarson|is|EF|64|714959625864
5h00|Scott Banks|gb-sct|IHKJ|64|766059633556
5s65|Rony Jansson|fi|DBI|64|693361605965
5pqd|Sam Klein|au|FE|63|675457615872
1kf3|Simon Spari|at|A|61|615861646159
1m8k|Marwin Schmitz|de|EGF|59|593454575754
1qam|Nick Schmidt|jp|FE|58|653957635649
>x74|KS Wieczysta Kraków|pl
4rps|Efthymios Koulouris|gr|L|74|687659722882
4us6|Antonio Milić|hr|B|71|424262507084
4t2m|Mateusz Wieteska|pl|B|69|543750606968
5780|Tobias Christensen|no|FGE|69|695870705268
4tpp|Mikkel Maigaard|dk|FGEB|68|606669686067
4cny|Lucas Piazón|br|GFE|67|646669693461
5hkf|Christopher Lungoyi|ch|HLJ|67|876259693265
57t6|Lisandro Semedo|cv|KIJ|66|786260693066
1pcq|Matúš Vojtko|sk|CH|65|693959596261
5n4s|Antoni Mikułko|pl|A|65|636562686364
5sov|Nikola Čavlina|hr|A|65|665961706663
5x0d|Stefan Feiertag|at|L|65|646448612667
4piu|Kamil Dankowski|pl|D|64|735355625966
51k7|Kamil Pestka|pl|CBE|64|554060636567
53nf|Petar Pušić|ch|GKJF|64|726263664660
54wj|Karol Fila|pl|DI|64|715058646168
592a|Ben Lederman|pl|EFG|64|675660656063
5mpy|Miki Villar|es|KIJH|64|825960643061
1uk3|Aleksandar Djermanović|rs|B|63|643552536274
1upe|Duje Dujmović|hr|B|63|602640546370
5g6z|Bartosz Białek|pl|LG|63|486546633466
1uk4|Nikola Knežević|rs|GFJE|61|675759614265
4yyt|Dawid Szymonowicz|pl|B|61|583650565968
5eev|Jacky Donkor|be|JKHI|60|815454613152
5zcc|Tobiasz Mras|pl|GFE|54|705252554048
>x75|Vitória SC|pt
4sau|Samu|pt|GFE|74|736972745967
5iga|Telmo Arcanjo|cv|IKGF|72|746168723861
5vao|Beni|ao|EF|72|676064707074
1lll|Gustavo Silva|br|HJL|71|827062694669
5plp|João Mendes|pt|CHJ|71|784765676673
1pqx|Oumar Camara|fr|ILHK|70|796764712956
5nfp|Miguel Maga|pt|DIBK|70|785664686656
5tf7|Oliwier Zych|pl|A|70|726972727268
1pqy|Matija Mitrović|rs|EFB|69|595560686468
1p71|Juan Castillo|co|A|68|676861676770
4ww7|Charles|br|A|68|706560707068
5pr8|Óscar Rivas|es|BEF|68|544450506871
5slv|Lohann Doucet|bf|EF|68|615062656269
1n6u|Vando Félix|gw|HICD|66|815854702846
1n8y|Alioune Ndoye|sn|L|66|676845572766
5t06|Miguel Nóbrega|pt|B|66|473646476575
5v86|Gonçalo Nogueira|pt|EF|66|666162666062
5mwa|Fabio Blanco|es|HIJ|64|695760672846
5wl8|Tony Strata|ro|DCIH|64|653553656164
1kwy|Marco Cruz|pt|FE|63|564666655260
5srh|João Oliveira|pt|A|62|625756646261
5uds|Victor Gonçalves Andersson|se|HILJ|62|845655642357
1jsi|Patrick Ouotro|ci|L|61|696044632169
1qpv|Miguel Nogueira|pt|GF|61|515960624350
1t99|Francisco Dias|es|C|61|664457625958
1p70|Thiago Balieiro|br|B|60|483134446164
1sn9|Zeega|pt|GKFI|60|605959633248
1vkh|Yeimar Jesús M. Mosquera|co|B|60|633941396165
1w79|Santi Verdi|pt|FE|60|625156595860
1qwf|Rica Rocha|pt|EF|58|584250585955
>x76|Incheon United|kr
4su2|Stefan Mugoša|me|L|74|717556672681
4hm1|Gerso|pt|IJKH|70|946659734177
5yqu|Seo Jae Min|kr|FE|70|725061715670
595z|Juan Ibiza|es|B|69|553550526969
4gzg|Lee Myung Joo|kr|FE|68|715965656175
4r6r|Lee Ju Yong|kr|CHJ|68|795858656083
3bvf|Lee Chung Yong|kr|IHGK|67|555668704757
5eyb|Kim Dong Heon|kr|A|67|676670686765
4ks1|Morgan Ferrier|gy|LJH|66|896250652475
4wz5|Undabarrena|es|FEG|65|446167656566
5nvm|Kim Myung Soon|kr|DI|65|774052595872
4sbs|Leandrinho|br|LJHG|64|816260672958
4zsj|Jeong Chi In|kr|HJ|64|866153652869
5exw|Oh Hoo Sung|kr|HLJ|64|806154644064
5uh0|Kim Geon Hui|kr|B|64|702446456474
5v9h|Park Seung Ho|kr|LKI|64|776251652373
1nmu|Park Gyeong Seop|kr|B|63|662649485982
5f2l|Lee Dong Ryul|kr|IJLK|63|796050653757
4rrc|Lee Tae Hui|kr|A|62|616159636162
5piz|Yeo Seung Won|kr|CD|61|724546595672
52y6|Lee Sang Ki|kr|DCIH|60|695756615469
53tu|Mun Ji Hwan|kr|FE|59|484754585867
53u2|Kim Yeon Soo|kr|B|59|512329366068
4zwo|Jung Won Jin|kr|FGIE|58|675659605663
5pmn|Kim Seong Min|kr|HIKJ|56|764047585057
1iig|Choi Seung Gu|kr|DE|55|742739504764
1j3p|Kim Young Hwan|kr|FJE|55|605150594967
1ssd|Lee Jun Seop|kr|DCI|50|602832454746
1sse|Wang Min Jun|kr|A|50|455153554549
1iif|Baek Min Gyu|kr|HJ|49|604840511953
1ssf|Oh Jun Yeop|kr|GF|48|683950433652
>x77|Estrela Amadora|pt
4t2t|Joan Jordán|es|FE|74|507375726872
1pch|Bernardo Schappo|br|B|72|453843517278
1r71|Léo Linck|br|A|70|716667727167
4oxk|Rafa Soares|pt|CH|70|736067706567
5bbn|Ianis Stoica|ro|HLJG|70|896761702967
5nk5|Luan Patrick|br|B|70|513349577359
5o1u|Abraham Marcus|ng|IKFE|70|756867703567
1pi0|!Robinho|br|FGE|68|695864685566
5ypi|Lucas Mincarelli|fr|CBE|68|695162646663
58qh|Sydney van Hooijdonk|nl|L|67|686856632670
5fd5|Jefferson Encada|gw|DIK|67|855361705870
5yj5|Stefan Leković|rs|B|67|455552506866
5zpp|Diogo Pinto|pt|A|67|706567697068
1k2t|Tom Moustier|fr|FE|66|655862666267
5j51|Dudu|de|A|66|706667667061
5gdu|Kevin Höög Jansson|se|FBE|65|445660636375
5ry1|Lovro Zvonarek|hr|FGE|65|696065694457
1jsd|Max Scholze|de|DIK|64|633847596463
1p6x|Atanas Chernev|bg|B|64|593135346673
1p74|David Grilo|pt|A|64|646162666466
1scs|Eddy Gueladan Doué|ci|EF|63|664855616263
1vgb|Bénito Souza|fr|JKH|63|846652652765
1w5v|Santiago Serra|pt|EF|62|644055596166
1w7n|Emerson Vanga|fr|GF|60|665359624849
5rpr|Leandro Antonetti|pr|LJ|60|406447612440
1mtd|Georgiy Tunguliadi|ru|B|59|512434436067
1qyl|Alisson|br|JLKH|58|675847642941
>x78|Sporting Gijón|es2
4t64|Juan Ferney Otero|co|LIHG|74|887372743181
57vn|Gelabert|es|GIHF|74|746872755170
4pmk|Rubén Yáñez|es|A|73|736964787369
4wuv|Àlex Corredera|es|FEG|73|646473746180
5hlc|Guille Rosas|es|DI|73|795772746681
52jh|Pablo Vázquez|es|B|70|513249506969
5a34|Hugo Guillamón|es|FEB|70|526465687570
5i7p|Gaspar Campos|es|HIJK|70|807565693376
1kn4|Antonio Casas|es|L|69|776858683275
5tq5|Diego Sánchez|es|CBE|69|734158636776
4toy|Jorge Sáenz|es|B|68|534156586778
5fu9|Emanuel Gularte|uy|BD|68|522938456973
5jny|Pablo García|es|CHJ|68|784460686272
5ocm|Nacho Martín|es|EF|68|704766676469
5v4a|Andrés Ferrari|uy|LKI|68|766857682867
5jbj|Nikita Iosifov|ru|JKLH|67|766465682646
5925|Mamadou Loum|sn|EB|66|335558606574
5ibl|Konrad de la Fuente|us|HJ|66|776462722048
5ttc|Egoitz Arana|es|A|66|656863666565
1iv1|Alejo Sarco|ar|L|64|726450652859
1loa|Andrés Cuenca|es|BC|64|713963636265
1qb4|Enol Prendes|es|GLF|63|735762663456
1rd1|Manu Rodríguez|es|FE|62|645460645755
1lkg|Iker Martínez|es|D|61|623353605764
>x79|Gil Vicente|pt
4u5c|Murilo|br|IHKJ|74|857269752565
5yeu|Santi García|es|GFE|74|676972746873
4lum|Héctor|es|L|72|687453672961
5hxq|Facundo Agustín Cáseres|ar|EFB|70|676064706663
5j1t|Weverson|br|CH|70|815464636763
4hw8|Buatu|ao|B|69|454152546979
4vsb|Samuel Portugal|br|A|69|696771716968
4jqt|Ricardo Esgaio|pt|IDBK|68|676567707062
5f40|Bermejo|es|IGKF|68|765666734155
5u7a|Martín Fernández Benítez|uy|HGJF|68|736366684653
5xse|Tidjany Touré|fr|HIJK|68|816160702663
5gyh|Joelson Fernandes|pt|HJ|67|905857732444
5tjs|Zé Carlos|pt|DEF|67|734559696167
1i8b|Diogo Prioste|pt|FE|66|636062675764
5n0q|Marvin Elimbi|fr|B|66|533537456673
5swc|Espigares|es|B|66|603955466766
1nz9|José Silva|pt|DI|65|723958646262
1ls5|Mohamed Bamba|ci|EFB|64|614956616169
1pqv|Agustín Moreira|uy|KJIH|64|726154703044
5xrr|Carlos Eduardo|br|L|64|456645552566
1p6u|David Moreira|cv|BC|63|783849596563
1v8b|Walace França|br|L|62|546444562162
1to7|Gil Martins|pt|GF|61|675663624652
1v8f|Andreas Sejr Lausen|dk|FE|61|676661624967
5kv6|Lucão|br|A|61|635759666355
5t1l|André Picornell|se|A|59|626058616258
1qat|Gonçalo Maia|pt|GF|58|615257624647
>x7a|Wuhan Three Towns|cn
4wxz|Jhonder Cádiz|ve|L|74|637557693376
4xzd|Gustavo Sauer|br|IGLK|72|766970715575
530u|Antoine Leautey|fr|IHKJ|71|926463704557
5tc1|Adriano Firmino|br|EFB|69|555363627069
4t9e|Wang Jinxian|cn|HFIJ|65|815158644866
4r52|Fang Jingqi|cn|A|64|646460626463
5aql|Ming Tian|cn|DI|64|843554615672
4tdg|Liao Chengjian|cn|EFD|63|703654545974
4tbt|He Guan|cn|B|62|703151525972
4td9|Zhang Xiaobin|cn|FE|62|545557575875
4tde|Li Ang|cn|BCF|62|515760566075
4zp4|Chen Zhechao|cn|CH|61|693552575871
567q|Liu Yiming|cn|B|59|533044465869
4rg7|Zheng Kaimu|cn|BFG|58|345151525862
51fn|Long Wei|cn|EF|58|463850535665
5iol|Xu Haofeng|cn|DCIH|58|692742525662
5nq5|Wang Yi|cn|CDHI|58|802744565357
4tcz|Zhong Jinbao|cn|FHEJ|57|355155575767
4r6n|Liu Binbin|cn|IKHD|56|765554584337
5wc6|Zheng Haoqian|cn|LIK|56|635437552257
1pp5|Wang Kang|cn|CD|55|622742535156
592w|Li Shenyuan|cn|DBI|55|692844525354
5m45|Guo Jiayu|cn|A|54|535354555353
5ybx|Xiong Jizheng|cn|EF|54|663446525156
5wpc|Yu Tianle|cn|B|49|462134394956
5wpb|Min Zixi|cn|FE|48|613943514244
5yby|Xia Zihao|cn|FE|48|453945483943
>x7b|Zhejiang Pro|cn
4xbg|Alexandru Mitriță|ro|GJHF|74|857368802762
580p|Park Jin Seob|kr|EBF|73|705462637385
5j9y|Marko Tolić|hr|GF|71|637173754072
54b2|Lucas Possignolo|br|B|68|493745506878
5lvo|Felippe Cardoso|br|L|67|526852633170
5yc6|Wang Yudong|cn|JLIH|65|876252652560
5rz4|Zhao Bo|cn|A|64|646358686463
45gx|Qian Jiegei|cn|EF|63|715760636069
50ii|Tong Lei|cn|DIK|62|735154625368
4rg0|Sun Guowen|cn|CHDJ|61|774755615074
4rmw|Cheng Jin|cn|FIEK|61|735962644954
5ryy|Liu Haofan|cn|B|60|662646455870
5bnc|Tao Qianglong|cn|LIFG|59|875746623155
5m4k|Fang Hao|cn|KIH|59|675855604055
4t7f|Dong Chunyu|cn|A|58|575758575760
4efn|Zhang Jiaqi|cn|EF|57|405751515671
1nuu|Wang Shiqin|cn|BCE|56|762541535366
43td|Gao Di|cn|LIHG|56|575547564157
1pq3|Zhang Aihui|cn|B|55|612635385659
5wpk|Xu Junchi|cn|GF|55|614151553852
50ih|Wu Wei|cn|FEB|54|624750535369
50ij|Wang Yang|cn|B|54|433344475358
5rz5|Bao Shengxin|cn|FE|52|584550564757
5rlc|Huo Shenping|cn|A|51|535055505353
1pty|Wang Pengbo|cn|D|48|622431454554
5wpm|Ma Haoqi|cn|IK|47|504842502240
5wpn|Ning Fangze|cn|JH|47|593947473845
>x7c|Toronto FC|us
4yez|Niklas Dorsch|de|FEB|74|767172777171
5394|Djordje Mihailovic|us|GF|74|717275746067
56sb|Josh Sargent|us|L|74|747562694881
4kov|Jonathan Osorio|ca|FGE|73|506870736367
4tsk|Benjamín Kuscevic|cl|B|72|704154627178
4z2p|Richie Laryea|ca|ID|72|906163736471
4z4k|Dániel Sallói|hu|JH|72|757168733577
4k1b|Walker Zimmerman|us|B|71|565054556982
5o1d|Nelson Palacio|co|EFB|70|726363686570
5w68|Alonso Coello|es|FEB|70|605467696668
519r|Raheem Edwards|ca|CHFJ|67|775262706170
5yfw|Luka Gavran|ca|A|67|686666666866
5jnq|Theo Corbeanu|ca|IHLK|66|665965674766
3ki3|Derrick Etienne Jr.|ht|HLJG|65|816060684060
5t49|Matheus Pereira|br|CHJ|65|775760676265
5zab|Emilio Aristizábal|co|L|65|726447652367
5kq7|Zane Monlouis|jm|B|64|673144536470
5r4h|Kobe Franklin|ca|DCIF|64|694255616149
1j3j|Nicksoen Gomis|fr|BCE|62|622843486168
5ppz|DeAndre Kerr|ca|LIK|62|815952604770
40ae|William Yarbrough|us|A|60|596160615959
533v|Henry Wingo|us|DBI|60|724655595768
1png|Malik Henry|ca|IK|59|735056584360
5xch|Lazar Stefanović|ca|B|59|682335446058
5lut|Jules-Anthony Vilsaint|ca|L|58|665843562656
5z13|Markus Cimermancic|ca|FHE|58|685257574771
1nih|Adisa De Rosario|ca|A|53|525660535255
1rgk|Stefan Kapor|ca|B|53|562433405357
>x7d|Amedspor|tr
4yrv|Alban Lafont|ci|A|74|717069797175
4pur|Mbaye Diagne|sn|L|73|597656632974
5v30|Gift Orban|ng|L|73|757865751957
4u9p|Rayan Raveloson|mg|EFG|71|736865726976
5pq0|Yira Sor|ng|LJHG|71|937062753761
5avj|Dia Saba|il|GL|70|786970712963
5nat|Lumbardh Dellova|xk|B|69|662948527069
5uq4|Ermal Krasniqi|xk|HJIK|68|796662692561
1i12|Rayan Lutin|km|GHIF|67|775364745147
4wtx|Gökhan Gül|de|EBF|67|613755626672
50r2|Mehmet Yeşil|tr|B|67|523644516774
51w1|David Bates|gb-sct|B|67|372947476777
4t7s|Furkan Soyalp|tr|FEG|66|696168695463
59wm|Umut Meraş|tr|C|66|714458646269
5dld|Mustafa Burak Bozan|tr|A|66|676564686766
5frm|Samuel Ballet|ch|IKHD|65|776357682572
4wdg|Veysel Sapan|tr|A|64|646265676460
5t3u|Cem Üstündag|at|FE|64|675559666150
1mhv|Amadou Cissé|gn|BD|63|562241476560
51ab|Kahraman Demirtaş|tr|BC|62|703248536167
5yso|Ali Turap Bülbül|tr|DI|62|834656635665
1uuw|Muhammed Hasan Yıldırım|tr|JH|58|666249613042
1v73|Berk Kızıldemir|tr|KI|58|615949642949
1uv0|Cıvan Süer|tr|KI|57|626149632742
1uuz|Miraç Acer|tr|DB|56|593234386052
>x7e|Universidad Católica|lib
4zj2|Fernando Zampedri|cl|L|74|587956672975
5vmi|Agustín García Basso|ar|BC|73|585262637375
4tx0|Branco Ampuero|cl|BDE|72|483053477274
5ll9|Justo Giani|ar|GJKF|72|786969735567
5h2w|Daniel González|cl|BD|70|732349537073
5j8z|Clemente Montes|cl|HIJK|70|866160712463
5lid|Matías Palavecino|ar|GHFJ|70|696470714658
4pg5|Cristián Cuevas|cl|HFCE|69|855763696068
45bw|Gary Medel|cl|EB|68|484958636871
4hu8|Eugenio Mena|cl|CH|68|625164676665
4ut8|Jimmy Martínez|cl|FE|68|675968675663
4wi0|Jhojan Valencia|co|EF|68|665262676368
55z2|Juan Ignacio Díaz|ar|BC|68|744158556967
5hxt|Vicente Bernedo|cl|A|68|666764726665
4m0j|Fernando Zuqui|ar|FEG|67|626268666668
5h91|Alfred Canales|cl|FE|67|645462676172
4lnx|Tomás Asta-Buruaga|cl|BD|66|634251496670
57sq|Diego Valencia|cl|LJKH|66|686258662669
1obw|Sebastián Arancibia|cl|D|65|682758616169
4n2s|Bernardo Cerezo|cl|DC|65|633949586477
4svt|Agustín Farías|ar|FE|63|556060616171
5w84|Diego Corral|cl|HIJ|63|815455632449
5xwa|Juan Francisco Rossel|cl|GHLF|63|725856652659
4lgo|Darío Melo|cl|A|62|626358626260
1w4k|Martín Gómez|ar|EF|60|633954575959
5w83|Axel Cerda|cl|L|58|645839552054
1o5z|Francisco Valdés|cl|A|56|585652635850
>LEI||en3
51cs|Wout Faes|be|B|74|503954607475
4jyc|Wes Burns|gb-wls|IK|72|906764736071
4xe5|Harry Souttar|au|B|72|452851537174
4u4j|Conor Chaplin|gb-eng|GIK|71|747167734656
55zm|Oliver Skipp|gb-eng|EF|71|554764676969
5dxj|Woyo Coulibaly|ml|DCIH|71|735266716971
4u7r|Stephy Mavididi|gb-eng|HJ|70|816464712866
550c|Jakub Stolarczyk|pl|A|70|716564717168
4d0u|Bobby De Cordova-Reid|jm|GIHF|69|656868715958
4w6k|Hamza Choudhury|bd|DEF|69|615063647073
50id|Liam Cullen|gb-wls|GLF|69|766964693166
5llt|Caleb Okoli|it|B|69|553045556876
4230|Alex McCarthy|gb-eng|A|68|696762706966
5gcm|Luke Thomas|gb-eng|CB|68|694265666563
5t28|Ben Nelson|gb-eng|B|68|673555626871
5wdq|Tom Watson|gb-eng|HIJK|68|786562692956
5qos|Sammy Braybrooke|gb-eng|EF|65|675665675960
1ocz|Harry Howell|gb-eng|IGK|64|696061653150
1per|Louis Page|gb-eng|GFE|64|745562665451
5mpq|Franco Ravizzoli|ar|A|64|636365646364
5oa0|Christian McFarlane|gb-eng|CH|64|784055635965
1pep|Jayden Joseph|gb-eng|DI|63|784955635658
5t9u|Will Alves|gb-eng|HIGJ|63|655461674551
1i4y|Michael Golding|gb-eng|GF|62|665763645760
1od1|Olabade Aluko|gb-eng|CD|60|743744595761
>x7f|Santos Laguna|mx
51gv|Carlos Acevedo|mx|A|74|777167757773
541i|Franco Pardo|ar|B|72|704252547179
5vda|Diego González|py|KGIL|72|876966745149
4r6s|Carlos Gruezo|ec|EFB|70|554662696773
50by|Lucas Di Yorio|ar|L|70|766758643173
5aeb|Eduardo Aguirre|mx|LG|70|826858713169
4n2g|Javier Güemez|mx|EF|69|386765656678
4xgn|Fran Villalba|es|GIHF|69|695970714844
4nkg|Javier Abella|mx|D|68|734961626562
59zx|Ezequiel Bullaude|ar|GLF|68|716862703365
5lqb|Ramiro Sordo|ar|JHK|67|816561683355
5vcg|Felipe Sánchez|ar|BCE|67|614151556674
1u8g|Emmanuel Echeverría|mx|CF|66|673356596461
5hs2|Aldo López|mx|EF|66|594964626451
1u8f|Salvador Mariscal|mx|EF|65|634659606468
5wdv|Mauricio Cuevas|us|DIK|65|744562676050
1u8i|Kevin Picón|mx|DI|64|673960636160
5vaf|Kevin Palacios|co|HJC|64|716060642449
53dl|Efraín Orona|mx|BE|63|704657516174
5izx|Héctor Holguín|mx|A|62|655754666562
1u8h|Geovanni Pérez|mx|B|61|693337446070
5flc|Diego Medina|mx|KJI|61|655057664849
1qb3|Joshua Mancha|mx|GF|60|665257653651
1u8l|Tahiel Jiménez|mx|L|60|635848562762
1u8m|Lucca Vuoso|mx|L|57|665843532449
1u8n|Sergio Barajas|mx|A|57|655453636550
>x7g|Gimnasia|ar
53bc|Nelson Insfrán|ar|A|74|727372757273
4mny|Ignacio Fernández|ar|FGIE|73|657175746662
5ffi|Enzo Martínez|uy|B|72|694153577379
4qoz|Germán Conti|ar|B|71|533851467175
50dt|Pedro Silva Torrejón|ar|CH|71|834868676673
55x8|Matías Melluso|ar|C|70|784561716165
5h85|Harlen Castillo|co|A|70|686775716869
5lir|Ignacio Miramón|ar|EF|68|665761676574
5m9y|Renzo Giampaoli|ar|BDE|68|653752606774
1ncl|Agustín Auzmendi|ar|L|67|656945643268
1r4h|Nicolás Barros Schelotto|ar|GFE|67|727066695363
4m1u|Lucas Janson|ar|JHL|67|756761694063
5o5e|Augusto Max|ar|EF|67|555865636363
5wj2|Juan José Pérez|co|GIHF|67|785664733957
1mow|Facundo Di Biasi|ar|EIFK|66|744960655977
55t7|Marcelo Torres|ar|L|66|746356673271
5ito|Ivo Mammini|ar|LG|66|716659652856
5naq|Franco Torres|ar|ILHK|66|796657682943
5upl|Bautista Barros Schelotto|ar|D|66|714057596365
5vj5|Maximiliano Zalazar|ar|HIGJ|66|736360693156
5lq9|Manuel Panaro|ar|HIKJ|65|835756693457
5rcs|Mateo Seoane|ar|FEB|65|674963655965
5tqw|Alexis Steimbach|ar|DIE|65|705763655965
1lq6|Jeremías Merlo|ar|IHJK|64|785055682351
5lix|Leandro Mamut|ar|FHGJ|64|685359715860
1i49|Julián Kadijevic|ar|A|63|625960646264
1nbn|Agustín Colazo|ar|LKI|63|626552642557
5upw|Diego Mastrángelo|ar|BHJ|63|672951576461
1ijv|Juan Cortazzo|ar|B|62|542943516271
1r4g|Pablo Aguiar|ar|EF|62|745157625866
1ofo|Jorge de Asís|ar|L|60|506243552865
>x7h|Tianjin JMT FC|cn
53dy|Bruno Xadas|pt|GIFK|74|797275744371
52q2|Quiles|es|LIK|73|797264693173
52iz|Guilherme Schettine|br|L|71|637359682566
5mhj|Aitor Córdoba|es|B|70|533649527174
4t76|Ba Dun|cn|DIK|64|876059625675
52v9|Cris Salvador|es|FEB|63|605959646474
57l9|Xie Weijun|cn|BL|61|795748565773
4vzh|Wang Qiuming|cn|FIHE|60|815258615469
5el1|Huang Jiahui|cn|EFB|60|713548585864
1j36|Sun Minghim|hk|CHJ|59|664950605566
4r6m|Wu Xinghan|cn|DCHI|59|725157605166
5ro5|Yan Bingliang|cn|A|59|546055625458
5wfc|Ji Shengpan|cn|HICD|58|715349593757
4ued|Guo Hao|cn|FE|57|684153635662
57ei|Yang Fan|cn|BDE|57|623149565570
57ku|Wang Xianjun|cn|B|56|683746495270
5nb3|Shi Yan|cn|HIJ|55|584852583653
1ptx|Chen Zhexuan|cn|FE|54|754250544955
57kn|Qi Yuxi|cn|A|54|595052535946
5dnx|Wang Zhenghao|cn|DCBE|54|503039525364
5rkp|Li Yongjia|cn|FE|53|563855565037
5nqw|Liu Junxian|cn|LF|49|585136511740
1o50|Zhang Haoran|cn|A|48|524951485247
>x7i|FC Nordsjælland|dk
53qs|Nicklas Røjkjær|dk|FE|74|707071746675
4il7|Andreas Hansen|dk|A|72|727076737271
1r8m|Ibrahim Adel|eg|JH|71|747064733058
4yf5|Mark Brink|dk|EFB|71|605668716567
5i4q|Alexander Lind|dk|L|71|786957693878
4vk0|Tobias Salquist|dk|B|70|604252526978
1nx0|Prince Amoako Junior|gh|JH|69|896261722756
56sq|Ola Solbakken|no|KI|69|766965693465
1ktn|Noah Markmann|dk|B|68|724456636772
1l9x|Justin Janssen|dk|FE|68|656266656569
1ntc|Juho Lähteenmäki|fi|CDF|67|795761666061
4gxg|Peter Ankersen|dk|DBI|67|706163656370
5mal|Runar Norheim|no|CH|67|735661676062
1ktg|Levy Néné|ci|LG|65|846456692658
1nub|Villum Berthelsen|dk|GLF|65|736159675461
1ryk|Lamine Sadio|sn|KGFI|64|766059665158
4i05|Jakob Busk|dk|A|64|646263646463
5gdt|Carljohan Eriksson|fi|A|64|626564636263
1nvp|Stephen Acquah|gh|B|62|763947595968
1pdv|Malte Heyde|dk|FE|61|665758606063
1pm4|Hjalte Boe Rasmussen|dk|KI|61|735856622651
1nu1|Markus Walker|dk|BC|60|663647566062
1pz7|Souleymane Alio|bf|L|59|735850581954
1r19|Victor Gustafsen|dk|D|59|704953575455
1r41|Andreas Søndenbroe|dk|A|55|585556555854
1tt2|Matej Tuka|se|BC|54|613147495259
>x7j|Erzurumspor|tr
53y0|Elisha Owusu|gh|EF|74|545468707070
4u45|Gyrano Kerk|sr|KLJI|72|847363713576
4tiy|Miguel Cardoso|pt|HGLJ|71|746867723962
1u19|Matija Orbanić|hr|A|69|706561707067
4s5m|Eren Tozlu|tr|LHG|69|616762714757
1k86|Nariman Akhundzada|az|KLI|68|686762713156
1u1b|Yakup Kırtay|tr|BC|68|633147436970
45z8|Ertuğrul Taşkıran|tr|A|68|686862696866
58q4|Brandon Baiye|be|EF|68|524562636473
5ndf|Festy Ebosele|ie|DIK|68|885559716274
1u1n|Mustafa Fettahoğlu|tr|JKHI|67|686861702546
58ta|Sefa Akgün|tr|FEG|67|636064665859
5dsw|Nihad Mujakić|ba|BC|66|712850556477
5tmk|Amar Gërxhaliu|xk|B|66|412841416763
4a5p|Mustafa Yumlu|tr|B|65|363745476475
4loe|Martín Rodríguez|cl|JGH|65|816165674360
4s7v|Orhan Ovacıklı|tr|D|65|633960616363
5ihm|Guram Giorbelidze|ge|CH|65|764858666165
57yf|Fernando Andrade|br|HLIJ|64|676562642666
5bh9|Murat Cem Akpınar|tr|FG|63|715764686248
1u1c|Ömer Arda Kara|tr|B|58|602435375962
1u1d|Cengizhan Bayrak|tr|CH|57|602545555346
1u1o|İlkan Sever|tr|LJ|57|685741561749
1u1a|Erkan Anapa|tr|A|56|585457555854
1u1m|Mert Önal|tr|FE|54|654650564459
>x7k|Jeonbuk Hyundai|kr
542y|Song Bum Keun|kr|A|74|766967767672
4vnv|Kim Jin Gyu|kr|FEG|73|706872735270
5qbt|Cho Wi Je|kr|B|71|783151546985
5rhb|Kang Sang Yoon|kr|FGE|71|805768726073
4rqu|Kim Young Bin|kr|BC|70|642855576877
4z0g|Lee Seung Woo|kr|JGLH|70|806564754164
57jp|Lee Dong Jun|kr|IK|69|906258723965
5mi7|Andrea Compagno|it|L|69|426950613379
5un4|Bruno Mota|br|L|69|716744613281
4ka8|Park Ji Soo|kr|B|68|694855596775
5qnl|Tiago Orobó|br|L|68|776751622776
49q7|Kim Tae Hwan|kr|DBI|67|785159626177
57d1|Kim Seung Sub|kr|HJLG|67|846657682665
580o|Kim Tae Hyun|kr|CDBH|67|724862656167
1s8z|Gytis Paulauskaas|lt|L|65|756344602769
4vxj|Lee Yeong Jae|kr|FIEK|65|716166685863
5v9k|Choi Woo Jin|kr|CHJ|64|705555645956
4wj2|João Gamboa|pt|EF|63|525860636073
5es0|Maeng Seong Ung|kr|EFB|63|563960575761
5y0y|Kim Ha Jun|kr|CB|62|754348555963
4r4x|Patrick Twumasi|gh|HLGJ|61|676257633151
50p6|Yeon Je Woon|kr|BEF|61|573149496071
1nlj|Lee Sang Myung|kr|DB|60|673146545770
5gxz|Lee Joo Hyun|kr|A|60|636260646356
1tps|Kim Ye Geon|kr|GIHF|59|795349652953
1j1c|Park Ju Yeong|kr|JLH|57|795042622765
1nl7|Choi Jin Woong|kr|B|54|422739385359
1oc2|Han Seok Jin|kr|HIJ|53|653849514055
1t01|Chung Dae Young|kr|A|52|485951554850
5pgd|Eom Seung Min|kr|KLI|52|754642562245
1o3h|Lee Han Gyeol|kr|A|51|525346505249
1nlz|Seo Jeong Hyeok|kr|C|50|552235464551
1o3k|Jeon Ji Wan|kr|A|50|554754525551
1o3t|Kim Soo Hyung|kr|B|48|582135404855
1szw|Kim Ju Hyeong|kr|B|48|592632364957
1j1d|Kim Chang Hun|kr|L|47|554540532142
>x7l|Go Ahead Eagles|nl
54t4|Melle Meulensteen|nl|EBF|74|656768717276
4w7f|Joris Kramer|nl|B|73|593657567476
1k8s|Mathis Suray|be|HGFJ|71|647068724763
4t36|Kjetil Haug|no|A|71|716868737171
5kk1|Victor Edvardsen|se|LG|70|836965682878
44kv|Gerrit Nauber|de|B|69|443545487073
5rr3|Dean James|id|CH|69|805665656365
1l16|Stefán Ingi Sigurðarson|is|L|68|556853612371
539j|Alfons Sampsted|is|D|68|734760666372
58tx|Evert Linthorst|nl|EF|68|626061666574
5do6|Søren Tengstedt|dk|IGKL|67|656463692465
1pkt|Erik Flataker|no|L|66|766552631966
5aog|Richonell Margaret|sr|IHLK|66|776159672861
5s4z|Julius Dirksen|nl|BC|66|643052576764
4auy|Nick Marsman|nl|A|65|656166656566
5zfd|Tomas Galvez|fi|CH|65|793958606059
5dxx|Thibo Baeten|be|LG|64|786245674062
1p57|Yassir Rahmouni|nl|EF|63|514760685761
5g83|Oskar Sivertsen|no|HIJK|63|785857652840
5y9w|Giovanni van Zwam|nl|BD|63|563242486268
1pzz|Eus Waayers|nl|D|61|673551565760
5tba|Robbin Weijenberg|nl|ECF|60|664964635560
1nw8|Ofosu Boakye|gh|L|57|605749603451
5pqx|Nando Verdoni|nl|A|57|565560575655
5tb9|Pim Saathof|nl|BD|57|574752605851
>x7m|Pisa|it2
55st|Mattéo Tramoni|it|GL|74|877070775361
1k9g|Simone Zanon|it|DI|72|836166706561
4s1b|Stefano Moreo|it|LG|72|776965694778
5o2o|Simone Canestrelli|it|B|72|594452557478
1iym|Felipe Loyola|cl|FEG|71|616470707069
49om|Antonio Caracciolo|it|B|71|423248587279
4psg|Simone Scuffet|it|A|71|707064727070
55p0|Mehdi Léris|dz|ID|71|766267706072
58he|Adrian Šemper|hr|A|71|726866727270
5sua|Samuele Angori|it|HC|71|675869716669
1k76|Giuseppe Leone|it|FE|70|686068696673
4mfd|Andrea Petagna|it|L|70|397166683577
55p1|Emanuel Vignato|it|GF|70|676369743949
5xz1|Henrik Meister|dk|L|69|686655673276
1qry|Omar Correia|fr|FE|68|585763686474
4x52|Arturo Calabresi|it|BD|68|453158616869
5ree|Gabriele Piccinini|it|FE|68|595867696166
1q7q|Emanuele Rao|it|GL|67|766464683762
51yz|Alessandro Confente|it|A|67|656766666565
5egx|Tomás Esteves|pt|DCGF|67|784860686264
5rie|Nicholas Bonfanti|it|L|67|726953672951
5fko|Malthe Højholt|dk|EF|66|574458666256
5yru|Mateus Lusuardi|br|B|66|472947506670
1q6y|Tommaso Marras|it|GIFK|65|685863673661
1k9c|Rosen Bozhinov|bg|B|64|693150526264
1j0g|İsak Vural|tr|FE|63|505862675143
5jw1|Leonardo Loria|it|A|63|656360656563
1lrw|Daniel Denoon|ch|B|62|563352496067
5yqe|Francesco Coppola|it|B|62|562639476363
1npf|Louis Buffon|cz|HJL|60|685655582658
>x7n|Watford|en2
57ca|Imrân Louza|ma|FE|74|596973746567
55xm|Martín Payero|ar|FG|73|666772776670
4u7j|Marc Bola|gb-eng|CH|72|834258676873
55ox|Federico Ravaglia|it|A|72|746770767472
5maj|Edoardo Bove|it|FE|72|606970747362
5b2f|Jeremy Ngakia|cd|D|71|724962686864
5kc2|Jordan Zemura|zw|CH|71|705566716750
56w9|Edo Kayembe|cd|FG|70|716769706778
5acn|Mattie Pollock|gb-eng|B|70|512749507178
5ieo|Omar Traoré|de|DI|70|765461696669
5zc6|Othmane Maamma|ma|IHKJ|70|756364742967
5f4j|Hector Kyprianou|cy|EF|69|635960646775
5glz|Kwadwo Baah|de|IHLK|68|886360703165
5sn2|Luca Kjerrumgaard|dk|L|68|686752622270
5tv3|Kévin Keben|cm|BD|68|643251566871
5wcc|Rocco Vata|ie|HJG|68|856561713253
1ix9|Mamadou Doumbia|ml|L|67|666650632270
4hoc|Daniel Bachmann|at|A|66|666561666665
5omi|Iker Bravo|es|LG|66|636759702659
4aq5|Sam Walker|gb-eng|A|65|656362656563
1jpr|Amin Nabizada|gb-eng|IGKF|60|695657632538
5v40|Jack Grieves|gb-eng|IGLK|59|735755594961
1j9f|Albert Eames|gb-eng|D|58|673650575556
5v3y|Michael Adu-Poku|gb-eng|ILK|57|805350561863
>x7o|Dep. Riestra|ar
5833|Ignacio Arce|ar|A|74|747570757473
50wq|Carlos Quintana|ar|B|73|343848507476
4ly1|Milton Céliz|ar|FGE|68|726166686173
59wc|Alexander Díaz|ar|LG|68|776553693570
5lsx|Braian Sánchez|ar|HFIJ|68|586867724055
50dr|Nicolás Benegas|ar|LG|67|586848642778
573p|Jonatan Goitia|ar|FED|67|735261646669
5ujh|Nicolás Watson|ar|EFHJ|67|614562636566
1i1x|Pablo Monje|ar|FE|66|525765676567
4up7|Cristian Paz|ar|BDE|66|543441466674
4usz|Matías García|ar|EF|66|654963596068
5pw6|Antony Alonso|uy|FLHE|66|596660685461
1nf3|Eric Tovo|ar|B|65|622532436870
1nf6|Gabriel Obredor|ar|LKJ|65|596751612364
5jq4|Nicolás Sansotre|ar|DBCI|65|693754566169
5k1z|Ignacio Gariglio|ar|B|65|553245406766
5spj|Tomás González|ar|LHC|65|846655683145
4p47|Juan Cruz Randazzo|ar|B|64|642939436669
5wve|Rodrigo Gallo|ar|CBHE|64|754656606064
1nf1|Facundo Miño|ar|BDE|63|632641446270
1nf2|Mariano Bracamonte|ar|DC|63|732648595864
1pwh|Angel Stringa|ar|JH|63|726156663246
1ryc|Mauro Smarra|ar|GF|63|686159674249
5j40|Pedro David Ramírez|ar|CDIH|63|653554646068
1i6e|Yeison Murillo|co|BD|62|502934326374
1sad|Iván López|ar|A|62|656263656562
1tp1|Lautaro Duarte|ar|HC|62|715458631845
1v8k|Thiago Lauro|ar|GF|62|626362645249
5gko|Marino Arzamendia|py|A|61|615958606158
1tti|Benjamín Pérez|ar|GF|58|644763574250
>x7p|UD Las Palmas|es2
58h2|Dinko Horkaš|hr|A|74|737270787372
59va|Iván Jaime|es|HGJL|74|747471764563
5doj|Kirian|es|EF|74|537574747073
5ei7|Manu Fuster|es|GIHF|74|747377755859
4o03|Sandro|es|ILHK|73|797771743169
50tq|Viti Rozada|es|DIK|73|906066736673
57va|Enzo Loiodice|fr|FEB|73|646471756969
5aow|Taisei Miyashiro|jp|KLJI|73|807067784879
4c9f|Jesé|es|LIHG|72|767267732574
58kq|Clemente|es|CBE|72|837067726975
1i9q|Jeremía Recoba|uy|LGHJ|71|776970725976
4ez3|Jefté|es|L|71|687062703277
5ytf|Juanma Herzog|es|B|71|743554547175
5dxl|Álex Suárez|es|BD|70|743658596879
5u7i|Ale García|es|HLIJ|70|857161715069
515n|Caro|es|A|69|706867707068
5dkx|Sergio Ruiz|es|EF|69|616364656670
5926|Nicholas Opoku|gh|B|68|593747526779
5jsa|Marvin|es|DIK|68|915465695964
5ys2|Giovanni Bonfanti|it|B|68|453756547069
5ytc|Iñaki González|es|EF|68|716059696471
1pe0|Edward Cedeño|pa|EF|66|675657646477
1ldu|Aboubacar Bassinga|bf|FGE|63|725960685770
1ldv|Valentín Pezzolesi|es|D|63|785460665767
1p1z|Adam Arvelo|es|KJI|61|795856634043
5xx3|Adri Suárez|es|A|61|636061606359
>x7q|Fortuna Sittard|nl
5ak0|Mohamed Ihattaren|ma|GIFK|74|647175764170
4iog|Mattijs Branderhorst|nl|A|71|726966727270
4q1t|Iván Márquez|es|B|69|474350496976
5nd0|Rodrigo Guth|br|B|69|673851527071
1p56|Philip Brittijn|nl|EFG|68|706164666567
48o4|Ivo Pinto|pt|DI|68|764663646274
5lkx|Édouard Michut|fr|EF|68|665768736165
4ic2|Kristoffer Peterson|se|HJ|67|776863683464
5gig|Yassin Oukili|ma|FE|67|586764645977
5jxm|Ole Romeny|id|GIFK|67|686962683167
5kyc|Syb van Ottele|nl|BE|67|565651496871
1l2k|Shiloh 't Zand|nl|GJFH|66|636763705165
4c7t|Luuk Koopmans|nl|A|66|666564666665
5jpj|Jasper Dahlhaus|nl|C|66|755960685961
5gdj|Anthony Descotte|be|LHJ|65|766855702961
5jse|Justin Hubner|id|BC|65|604054566473
5rrf|Lequincio Zeefuik|nl|L|65|806449632675
1vl6|Nick de Groot|nl|C|64|675455606265
5orz|Siebe Wylin|be|DI|63|723755635861
1q0q|Moussa Gbemou|be|GF|58|674853643753
5xce|Kaylen Reitmaier|de|A|58|605756586058
>x7r|Aldosivi|ar
5ap3|Andrés Vombergar|si|LKI|74|817262673380
4lzz|Leonardo Sigali|ar|B|73|535159617374
3y34|Nicolás Gaitán|ar|GHF|70|576773744754
4eo1|Lucas Castro|ar|FGE|70|567269716475
4q8g|Lucas Acosta|ar|A|70|706967717068
4yfj|Braian Cufré|ar|CHJ|70|746366676574
52m6|Nicolás Zalazar|ar|B|70|683643496975
4s4a|Andrés Chávez|ar|L|69|697163673679
4svl|Néstor Breitenbruch|ar|BDE|69|765357626676
4zn5|Ignacio Chicco|ar|A|69|686965686869
5oy1|Guillermo Enrique|ar|D|69|794953686774
4lzw|Sebastián Moyano|ar|A|68|696361696970
523b|Nicolás Cordero|ar|L|68|686764683072
55xg|Nicolás Linares|ar|FE|68|545665666767
5b6m|Rodrigo González|ar|DIK|68|763357665866
5ezm|Elías López|ar|DIK|68|845261716072
5vch|Alan Sosa|ar|HFGC|68|795660715174
5xlr|Agustín Palavecino|ar|IHJK|68|796362683768
5jm4|Matías Godoy|ar|HLIJ|67|736165653965
5ry5|Francisco Perruzzi|ar|FEB|67|525460656070
4y88|Federico Gino|uy|FE|66|484966656370
5fwz|Tomás Fernández|ar|IGKL|66|696160703063
5klf|Natanael Guzmán|ar|HFIJ|66|785363654143
5lej|Roberto Bochi|ar|EF|66|505363676364
4lms|Lucas Rodríguez|ar|CHJ|65|745362646068
5r9o|Joaquín Pombo|ar|B|65|553240426379
5sn1|Santiago Moya|ar|B|65|543242506665
1p99|Bautista Dadín|ar|L|64|736461653771
1s9w|Federico Laurelli|ar|BC|63|543547546560
5nik|Rodrigo Márquez|ar|HIJK|61|715658623156
1psm|Martín García|ar|FEI|60|714756605361
>x7s|Rio Ave FC|pt
5b96|Cezary Miszta|pl|A|74|737471777373
4di1|Jakub Brabec|cz|B|72|655162627375
58hr|Marios Vrousai|gr|DIK|72|746871726674
5li1|Dario Špikić|hr|JHG|70|836663735261
5rcf|Brandon Aguilera|cr|FGE|70|726569725967
1iyo|Jalen Blesa|es|LG|69|737054672359
1k7z|Andreas Ntoi|gr|BFE|69|624956576877
5x33|Tamás Nikitscher|hu|EFB|69|596665676377
5g78|Ennio van der Gouw|nl|A|68|676567696768
5xqe|Diogo Nascimento|pt|FEG|68|735367735856
1ijw|Francisco Petrasso|ar|BDE|67|473042506676
1ksc|João Tomé|pt|DIK|67|754659656170
1q6p|Georgios Liavas|gr|EFB|67|595458656373
1qr0|Gustavo Mancha|br|B|67|503356556869
1kkn|Kevin Chamorro|cr|A|66|696661656963
1s7o|Diogo Bezerra|br|IGHK|66|736261682754
1sky|Ryan Guilherme|br|EF|66|685964636368
5jh6|Nelson Abbey|gb-eng|BC|66|743150606570
1vgd|Roland Galčík|sk|KLI|65|766459702643
5yff|Julien Lomboto|fr|BE|65|643544366672
5zz9|Tamble|gw|L|65|706152622264
1qeu|Rafael Lobato|br|KJI|64|696658673359
5yua|Tobías Medina|ar|FGE|64|625764674653
1v8j|Miguel Patrício|pt|GF|62|685859643344
1v5w|Samuel Alves|br|L|61|796343532251
>x7t|Olimpia|sud
5c14|Richard Sánchez|py|FE|74|756873757175
5gg9|Gastón Olveira|py|A|74|737664757371
4vk8|Braian Romero|ar|L|73|847364745279
5w9t|Gustavo Vargas|py|BDE|72|652845657373
4ho3|Derlis González|py|LHGJ|71|747168734555
5fe9|Alan Rodríguez|py|CHJ|71|835269686360
5kmz|Mateo Gamarra|py|BC|71|732651547370
5qmg|Iván Leguizamón|py|JHIK|71|886366703660
5t5r|Rubén Lezcano|py|IFGK|71|746366695861
4myp|Richard Ortiz|py|EBF|70|736867706581
58ww|Sebastián Ferreira|py|L|70|687157713861
5vew|Juan Fernando Alfaro|ar|EF|70|686164696969
5fev|Sebastián Lentinelly|uy|A|69|667361736667
5c15|Fernando Cardozo|py|IHGD|68|786659702663
5hi2|Raúl Cáceres|py|DI|68|674661616469
5qh0|Esteban Matus|cl|CH|68|765458686363
5wbu|Romeo Benítez|py|HJ|68|805764713356
5qnr|Bryan Bentaberry|uy|BCE|67|734255616673
5vbe|Franco Alfonso|ar|IGHK|67|866161724144
5zp8|César Olmedo|py|DI|67|765961646362
5k8b|Juan Vera|py|B|66|594251536772
5wnf|Alex Franco|py|FG|66|735862655758
1qv5|Eduardo Delmás|py|GHFJ|65|746061703040
1ja9|Tiago Caballero|py|L|64|696451653557
5ltd|Hugo Sandoval|py|L|64|566744542464
5tgf|Sebastián Quintana|py|FCE|64|645864626265
4hjl|Tim Payne|nz|DI|63|645658585975
1o9l|Lucas Verza|py|A|60|606258626058
>x7u|Bolton|en2
5dox|Larrazabal|es|ID|74|806768736679
5u63|Samuel Iling-Junior|gb-eng|HICD|72|806468755659
4jv2|Josh Sheehan|gb-wls|EF|68|785768706263
4kd5|Ben Davies|gb-eng|B|68|573957626870
54tw|Eoin Toal|gb-nir|B|68|583146526678
5a48|Lewis Brunt|gb-eng|B|68|784958646674
5yj2|Luca Stephenson|gb-eng|DFIE|68|735962646667
4ug4|Ryan Hardie|gb-sct|L|67|826651672765
51j7|Akin Famewo|gb-eng|BC|67|682950576579
52i8|Sam Dalby|gb-eng|LG|67|686552612570
58gg|Chris Forino|lc|B|67|692443476678
58ph|Ethan Erhahon|gb-sct|EF|67|745963666473
5tmc|Xavier Simons|gb-eng|EF|67|695562646474
5w52|David Watson|gb-sct|FGE|67|606463656266
5wgk|Rúben Rodrigues|pt|GFE|67|696566685767
53xc|John McAtee|gb-eng|LG|66|796462673860
58xz|Joel Randall|gb-eng|GF|66|796264683353
5t0m|Kyliane Dong|fr|HILJ|66|746157702346
4ax6|Cyrus Christie|ie|DI|65|635763646468
4byl|Jack Bonham|ie|A|65|666265656664
5p0k|Max Conway|gb-eng|CH|65|724258655862
5yhu|Thierry Gale|bb|HJ|65|815957692640
59xy|David Harrington|gb-wls|A|60|606059606059
1p1m|Charlie Warren|gb-eng|ILK|57|715751572757
5pwa|Nathan Broome|gb-eng|A|57|565857585654
1tch|Toby Ritchie|gb-eng|GF|55|665154564351
5f4v|Luke Hutchinson|gb-eng|A|55|565253585652
>x7v|Huracán|ar
5fhm|Hernán Galíndez|ec|A|74|747370747476
4kst|Martín Nervo|ar|B|73|474356567281
4q0e|Óscar Romero|py|GFK|73|746673776578
4mok|Leonardo Gil|cl|EFG|72|456574696677
5ds2|Fabio Pereyra|ar|B|72|613548507279
5g0w|Facundo Waller|uy|HFEC|72|766871726770
5j7o|Sebastián Meza|ar|A|71|707070707071
53wb|Lucas Blondel|ch|DIFK|70|746160696571
5fem|Rodrigo Fernández Cedrés|uy|EF|70|465666646772
5kga|Federico Vera|ar|D|70|874160726171
5n7p|Alejandro Martínez|ar|JKLH|70|836860743363
4pe8|Ignacio Pussetto|ar|LG|69|726962712456
5fig|César Ibáñez|ar|C|69|823358636568
5r6k|Jordy Caicedo|ec|L|69|646849653477
50mz|Emmanuel Ojeda|ar|EF|68|635263666375
5prl|Óscar Cortés|co|HJ|68|786465704857
5vq9|Juan Bisanz|ar|HILJ|68|756162694755
5zeq|Daniel Zabala|ar|BD|65|664658646566
1m2i|Ignacio Campo|ar|D|64|733557576072
1nfa|Leandro Lescano|ar|C|63|682856545968
5yug|Nazareno Durán|ar|A|58|575552595757
>x7w|Korona Kielce|pl
5h0v|Patrik Hellebrand|cz|FE|74|726473706670
1ndy|Konstantinos Soteriou|cy|B|69|643245486875
574d|Dawid Błanik|pl|JHGF|69|806768704263
5i9l|Xavier Dziekoński|pl|A|69|697068706968
4ktp|Simon Gustafson|se|FEG|68|466669666676
4yyb|Martin Remacle|be|FEG|68|646768686269
5816|Wiktor Długosz|pl|IGKD|68|906161684964
5xyh|Slobodan Rubežić|me|B|68|573042476781
4gqa|Mariusz Stępiński|pl|L|67|646759673269
5ikb|Ariel Mosór|pl|B|67|663346506674
5wxb|Marcel Pięczek|pl|BCHJ|67|874765596571
1kwz|Bartłomiej Smolarczyk|pl|B|65|553143466670
1olj|Kamil Jakubczyk|pl|FGE|65|706060665960
1pfm|Stjepan Davidović|hr|KIGL|65|735863673157
4izv|Nono|es|GFKE|65|656465675460
5mzt|Morgan Faßbender|de|KJLI|65|846055662764
5nbp|Konrad Matuszewski|pl|HC|65|755060646065
5xzm|Rafał Mamla|pl|A|65|656666666562
1kt1|Hubert Zwoźny|pl|ID|64|784560645764
5e1t|Wojciech Kamiński|pl|EFB|63|584253566170
5z9a|Norbert Barczak|pl|DI|63|744759595661
5z7g|Daniel Bąk|pl|L|61|576247632349
1nji|Konrad Ciszek|pl|HJ|57|664654564853
1plj|Kacper Minuczyc|pl|FG|56|655157574554
1ttu|Michał Mikielewicz|pl|A|52|535147565348
>x7x|Austin FC|us
5hmw|Facundo Torres|uy|IHGK|74|817069743867
5ljo|Myrto Uzuni|al|LJH|74|817271763268
4kie|Brad Stuver|us|A|72|727074737272
4jpm|Mikkel Desler|dk|DIFK|71|716066696668
49ze|Ilie Sánchez|es|FE|69|475065686571
5ntp|Joseph Rosales|hn|CHFJ|69|794460706281
5z6s|Oleksandr Svatok|ua|B|69|633654537073
4vtb|Besard Sabovic|se|FEB|68|556567666372
52s5|Brandon Vázquez|us|L|68|746752643368
54r3|Przemysław Płacheta|pl|IHKJ|68|916160713954
577k|Jon Gallagher|ie|DCHI|68|795862646062
6006|Guilherme Biro|br|CBH|68|724059636570
4yz0|Brendan Hines-Ike|us|B|67|515356596673
52xf|Christian Ramirez|us|LG|67|596759653174
5h0r|Jayden Nelson|ca|JKHI|67|925958724859
5rof|Owen Wolff|us|FHGJ|67|725866716167
5lnz|Žan Kolmanič|si|CHJ|64|665367625764
5ltp|Jon Bell|jm|BC|64|732538506469
5vi3|CJ Fodrey|us|LJ|58|715340551861
1qt7|Mateja Djordjević|rs|B|56|502938365665
1plz|Ervin Torres|us|FE|53|644049514152
5pt2|Damian Las|us|A|53|545355545452
6001|Micah Burton|us|GF|53|664648603139
1oje|Riley Thomas|us|D|52|603335505358
>x7y|Yunnan Yukun|cn
5ipa|Oscar Taty Maritu|cd|ILHK|74|907262732767
50gi|Alexandru Ioniță|ro|FG|72|776473755468
1sgp|Cléber|br|L|70|636860613382
5bcz|Andrei Burcă|ro|B|69|684145526778
1sgr|Caio|br|EF|67|656365626870
4yz6|Xu Xin|cn|EF|65|695358636273
52vm|Deng Hanwen|cn|DIK|65|815760666168
4rka|Shi Ke|cn|B|63|582744476275
4um0|Ye Chugui|cn|HIFJ|62|775856625265
592n|Duan Liuyu|cn|GLHF|62|795861634068
4ryd|Hou Yongyong|cn|FIGE|61|755459625368
56fn|Huang Zichang|cn|IKCD|61|845653634366
55js|Hu Ruibao|cn|B|60|702945545966
5bxb|Bao Yaxiong|cn|A|59|586058575858
5m4i|Yang Zihao|cn|CH|59|732845545268
4b42|Yi Teng|cn|B|58|333748425862
4rmr|Zhao Yuhao|cn|EBF|58|524048545671
5arc|Wang Zhifeng|cn|A|58|586057585857
579m|Han Zilong|cn|HJ|57|615754563057
1n3p|Zhang Chenliang|cn|DBE|56|622341425465
5wp3|Fei Ernanduo|cn|L|54|485538521951
5m37|Zhang Xiangshuo|cn|CBE|52|613847494858
5m3j|Cui Qi|cn|BCD|52|582635415362
5fyn|Sun Xuelong|cn|FHE|50|694150534050
1n3l|Yu Jianxian|cn|A|49|465449514645
1n3n|Qiu Shengjun|cn|A|47|484647454845
>x7z|Legia Warszawa|pl
5ips|Jan Kuchta|cz|LKJ|74|777265723480
4mo3|Bartosz Kapustka|pl|FEG|70|756870705462
4so3|Damian Szymański|pl|EF|70|696264676976
5bt6|Ottó Hindrich|ro|A|70|716967717168
5egi|Kamil Piątkowski|pl|B|70|784762646881
1kjp|Ivan Brkić|hr|A|69|707471647067
4d2o|Paweł Wszołek|pl|DIK|69|726267706270
4oyx|Rafał Augustyniak|pl|BEF|69|505460606780
51gk|Rúben Vinagre|pt|CHJ|69|815569736062
5x05|Michal Ševčík|cz|GKIL|69|726967734465
4udn|Petar Stojanović|si|DIFK|68|705163656468
54jv|Zoran Arsenić|hr|B|68|644056596679
5pgl|Vahan Bichakhchyan|am|IKGL|68|786765685561
4qcx|Antonio Čolak|hr|L|67|566757673370
5154|Arkadiusz Reca|pl|CHJ|67|785663666164
5uj9|Mileta Rajović|dk|L|67|746554632877
5aub|Rafał Adamski|pl|LG|66|666356652568
5hcz|Kacper Chodyna|pl|IK|66|826162655964
1j5p|Wojciech Urbański|pl|FGL|65|645965694457
1mpi|Henrique Arreiol|pt|EF|64|554758626368
5j14|Łukasz Zjawiński|pl|L|64|626446592470
1jr3|Mateusz Szczepaniak|pl|GKIF|62|765758653756
1len|Jakub Żewłakow|pl|HIJK|61|745257624146
1uoe|Robert Deziel Jr.|us|BE|60|624146556261
1shj|Samuel Kováčik|sk|JHGF|58|765151602541
1vap|Erykh Mikanovich|by|JH|54|675052562644
1va5|Jan Bienduga|pl|A|53|515354555152
>x80|Arouca|pt
5kio|Ignacio De Arruabarrena|uy|A|74|717272747173
5986|Javi Sánchez|es|B|73|635755617376
5hfo|Alfonso Trezza|uy|IHLK|73|887162735070
5efu|Tiago Esgaio|pt|DCBE|72|725670726869
5nuk|Taichi Fukui|jp|FGE|72|755770766049
551k|Nico Mantl|de|A|71|727169747270
59wg|Naïs Djouahra|fr|HIJK|71|766866763059
5xfc|Lee Hyun Ju|kr|GIFK|71|656165743256
5jmw|José Fontán|es|BC|70|634560626974
5y8w|Espen van Ee|nl|EF|70|655862686769
5am8|Orest Lebedenko|ua|CH|69|714463606562
5h45|Barbero|es|L|69|567256632271
1mv2|Climent|es|CHJ|68|776363656369
5gv8|Pablo Gozálbez|es|GHIF|68|526667714847
5v5r|Pedro Santos|pt|FGE|68|725666696665
5nkt|Miguel Puche|es|HLIJ|67|806559704263
5r5w|Brian Mansilla|uy|IHJK|67|736262704861
1m17|Mateo Flores|es|EF|66|625662666364
5jlr|Boris Popović|rs|B|66|453351516571
5wop|Fally Mayulu|fr|L|66|776651652472
5zzj|Dylan Nandín|uy|L|66|666645632365
1imu|Uladzislau Marozau|by|L|64|746242612772
5nhy|Diogo Monteiro|pt|B|64|592451596464
1nal|Jakub Vinarčík|sk|A|60|605763606062
1pvl|Park Si Hoo|kr|JH|56|885142582542
>x81|Universitario|lib
5obg|Jairo Concha|pe|FEG|74|737170786063
52as|Anderson Santamaría|pe|B|72|615861666983
5k1f|Alex Valera|pe|LG|72|667252672880
4sk5|Andy Polo|pe|IKD|71|796267736062
55ai|Williams Riveros|py|B|71|493952547278
5duh|Caín Fara|ar|DBE|71|683963627079
4irr|Edison Flores|pe|LJGH|70|727167723963
5poa|Matías Di Benedetto|ar|B|70|603549437271
5zc4|César Inga|pe|CHBJ|69|715364626563
59bh|Lisandro Alzugaray|ar|LGIK|68|707065684455
5kba|Diego Romero|pe|A|68|666765686668
4x05|Miguel Vargas|cl|A|67|666464686668
5oyj|José Rivera|pe|LH|67|726762694766
4rtx|Héctor Fértoli|ar|HIGC|66|746161694460
47rk|Aldo Corzo|pe|BDI|65|534962586570
59tp|Horacio Calcaterra|pe|FGE|65|476669655854
5kkl|Jorge Murrugarra|pe|EF|65|625160626067
1jgj|Jhefferson Rodríguez|pe|A|58|575655575758
1quj|Sebastián Flores|pe|FE|56|674552554652
>x82|FC Zürich|wch
5oh2|Luana Bühler|ch|B|74|615669677571
5uym|Naomi Mégroz|ch|BEC|74|646263637568
5uxj|Claire O'Riordan|ie|B|72|635054607367
5xyz|Amelie Schuster|de|FE|71|656165706266
5oen|Chiara Bücher|de|LID|70|716866674550
5wud|Kim Dubs|ch|IHK|70|666368684361
5xfr|Sanja Kovačević|rs|L|69|706863695467
1lve|Luisa Blumenthal|ch|DI|68|625762636663
1m5l|Martina Cavar|ch|L|67|686853652956
1l47|Briana Eads|us|B|66|654754606961
5yae|Luana Bürge|ch|CB|66|644857596566
1lvr|Larissa Uetz|ch|B|63|594545556366
1prl|Amelie Roduner|at|JLH|62|676350652651
1l43|Riana Gmür|ch|A|59|595856585957
1mne|Derin Degirmenler|ch|FE|59|655359595053
1pri|Faith Hutchins|us|A|59|595850605958
1s5h|Wasiima Mohammed|gh|L|59|626042592153
1jqd|Yasmine Ammar|ch|A|58|585652595857
1s5f|Janina Egli|ch|L|56|615545552454
1mnf|Rahel Hinder|ch|L|55|675640571745
1prn|Nevia Stoob|ch|FE|55|654450554357
>x82|FC Zürich|ch
4ybr|Alexander Hack|de|B|71|543859497176
57ip|Lindrit Kamberi|ch|DBIE|69|713758656874
59y0|Bledian Krasniqi|xk|FGIK|68|726667726262
5dyt|Philippe Keny|sn|L|67|806555652971
5saj|Kevin Spadanuda|ch|HFCE|67|726664683956
43zb|Valon Berisha|xk|HFCE|66|576368685973
453z|Heinz Lindner|at|A|66|656663656568
4wiq|Jorge Segura|co|B|66|562938396776
1khu|Umeh Emmanuel|ng|JLHG|65|836355673057
5fcl|Juan José Perea|co|L|65|776656672666
54qp|Chris Kablan|ch|DCI|64|755359606064
5wcm|Livano Comenencia|cw|DCGF|64|745557645964
1kig|Silas Huber|ch|A|63|646058636462
1n37|Damienus Reverson|nl|LGF|63|746150652762
59bl|Ilan Sauter|ch|BCE|60|743846495969
5ts7|Miguel Reichmuth|ch|FEG|60|544858655544
5wxk|Daniel Ihendu|de|B|60|693036335872
1izj|Nevio Di Giusto|ch|KGIF|59|715356645242
5ts6|Selmin Hodza|ch|DI|58|644755585448
1ni5|Neil Volken|ch|CH|57|683347595345
1vl4|Leandro Schödler|ch|BEF|57|564149505858
1l3t|Mohamed Bangoura|gn|EF|56|633755565449
1p4a|Yevhen Morozov|ua|A|56|586257535850
1l4m|Cosimo Fiorini|it|EF|55|624854555352
1vl1|Tyrese Pinthus|ch|A|54|555554585549
>x83|San Lorenzo|ar
5r9p|Gastón Hernández|ar|B|74|673752587572
4vuk|Nicolás Tripichio|ar|EFI|73|815367747075
1m2k|Orlando Gill|py|A|72|697270726972
1n05|Martín Río|ar|FE|72|646470696767
53my|Nahuel Barrios|ar|JGFH|72|816567773746
5dp2|Alexis Cuello|ar|LJGH|72|897257743364
5l2p|Gonzalo Abrego|ar|FEG|72|696170736682
4xci|Diego Herazo|co|L|71|727559652873
1ijz|Matías Reali|ar|HLIJ|70|806663732846
1pk6|Rodrigo Auzmendi|ar|L|70|736958695070
4pdx|Ezequiel Cerutti|ar|IJKH|70|816265713462
4ttu|José Devecchi|ar|A|70|706658727070
4vit|Facundo Altamirano|ar|A|69|706770707067
4vq4|Danilo Arboleda|co|B|69|752453466976
5kl6|Gustavo Del Prete|ar|LJH|69|797062702760
1o8x|Ignacio Perruzzi|ar|EFB|68|583759586864
4uii|Emiliano Amor|sy|B|68|403647506871
54sj|Juan Pablo Álvarez|ar|IHFK|68|746466674058
598h|Manuel Insaurralde|ar|FED|68|715767696065
5fft|Guzmán Corujo|uy|B|68|483546467171
1lqv|Gonzalo Alassia|ar|FE|67|706562636168
1o2v|Teo Rodríguez Pagano|ar|CH|67|784059646460
1pte|Facundo Gulli|ar|GIHF|67|655768674046
5v71|Mathías De Ritis|uy|CH|67|624660616767
1jev|Daniel Herrera|ar|BDE|66|613246506764
1m1a|Mauricio Cardillo|ar|FIG|66|835164685771
1o8w|Alejo Córdoba|ar|B|65|514051496664
5p3y|Ezequiel Herrera|ar|DBE|65|713954606267
1mdh|Agustín Ladstatter|ar|HICD|64|705459645256
1sbq|Franco Lorenzon|ar|B|63|572943446759
1sea|Nicolás Blanco|ar|D|63|713749546056
1nfk|Juan Rattalino|ar|FE|62|635658635452
5zfg|Nahuel Arias|ar|DE|60|684052595646
1j52|Mateo Clemente|ar|A|59|585958605858
1ohe|Lautaro Montenegro|ar|B|56|642939495658
>x84|ESTAC Troyes|fr
5tmz|Junior Diaz|ci|B|74|782953537477
1ke5|Antoine Mille|fr|FE|73|696874725876
4mfw|Adrien Monfray|fr|B|72|645161627183
1jnu|Merwan Ifnaoui|fr|IK|71|736269723651
1n19|Dermane Karim|tg|GFE|71|806066766470
5i50|Ismaël Boura|km|CH|71|855161716471
5qhb|Patrick Beach|au|A|71|736672757366
5y0c|Mouhamed Diop|sn|FE|70|765964676071
4hli|Renaud Ripart|fr|LIGK|69|616766686479
4sw4|Hillel Konaté|bf|A|69|666667696668
5uir|Hugo Picard|fr|HIJK|69|786566725454
5yq2|Yvann Titi|fr|DE|69|742955656666
5b66|Iron Gomis|fr|FE|68|735965715969
5nrj|Kandet Diawara|gn|IK|68|846158702366
5pa9|Amar Fatah|se|HJKI|67|785858702853
5y0a|Lucas Maronnier|fr|DI|66|744157606162
4b76|Zacharie Boucher|fr|A|65|665963676664
5bo8|Paolo Gozzi|it|BC|65|742748596573
5bt4|Alexandre Phliponeau|fr|EF|64|384362615967
1q56|Anis Ouzenadji|fr|C|63|734661655859
1qrg|Elijah Odede|ng|KI|61|725453663051
1lhn|Tom Akpakoun|fr|BD|60|552940436162
1vkn|Christ Batola|fr|L|60|645946542367
1ljx|Ibrahim Traoré|fr|HJ|59|715454622662
1q5a|Roman Murcy|fr|FE|58|624456595263
1re5|Noah Donkor|fr|D|58|682849555553
1qdq|Amadou Diakité|fr|KI|57|705552583151
>x85|Independiente del Valle|lib
5tod|Patrik Mercado|ec|FEHG|74|756472746362
4qbn|Junior Sornoza|ec|GFJH|73|687373734149
5608|Mateo Carabajal|ar|B|73|714361637377
4vgi|Carlos González|py|L|72|627254663575
51m7|Aldair Quintana|co|A|72|737267737370
5c13|Hugo Quintana|py|FHGJ|71|716168715555
5j6e|Juan Viacava|uy|B|71|695860637172
52wm|Guido Villar|ar|A|70|687068696872
59ux|Jhegson Méndez|ec|EF|70|685766696567
5fh9|Richard Schunke|ec|B|70|573453527076
5g0n|Jordy Alcívar|ec|EF|70|666567686471
5prg|Layan Loor|ec|CHJ|70|845765666365
5khd|Arón Rodríguez|ec|HIJK|69|895760684258
5g1h|Djorkaeff Reasco|ec|L|68|746958653467
5qsn|Daykol Romero|ec|IDCK|68|845060675864
1ijh|Matías Perelló|ar|IKJH|67|736561723244
1nrd|Emerson Pata|ec|HJ|67|795760662648
5fhy|Gustavo Cortéz|ec|CH|67|814752686070
5g5f|Jhon Espinoza|ec|DIB|67|744560656473
5ltc|Ronald Briones|ec|HFIJ|67|796062675361
5psb|Luis Zárate|py|B|67|612542496672
5r0b|Andy Velasco|ec|B|66|715459606668
4gvs|Juan Cazares|ec|GFE|65|716368663339
1nre|Jean Arroyo|ec|IGKF|64|805561636067
1r5f|Yandri Vásquez|ec|LH|63|746052612750
1swd|Youri Ochoa|ec|EF|62|714857625659
1tow|Juan Riquelme Angulo|ec|L|62|796140571961
1pa3|Miguel Peralta|ec|A|60|626057636260
1ud9|Aníbal Gómez|ec|B|60|643142526061
>x86|FC Rosengård|wse
5wwl|Ria Laihonen|fi|IDFK|74|716371756466
5x5a|Jo-Anne Cronquist|se|BC|71|603252587366
1n57|Molly Johansson|se|DI|70|674561646762
5uf0|Elli Pikkujämsä|fi|BEF|70|314357607264
1mss|Thea Sørbo|no|FCEH|69|605162686868
1vtp|Isabel Gomez|au|EF|69|624063666858
5ab1|Anam Imo|ng|L|69|696954682058
5ocg|Remy Siemsen|au|LK|69|666765662752
5zzx|Anni Hartikainen|fi|CH|69|655968706663
1ou0|Klara Svensson Senelius|se|DB|68|673557537071
1s5e|Moa Edrud|se|A|68|676859656767
5och|Bryleeh Henry|au|L|68|676949692955
1ijg|Amanda West|ca|LHGJ|67|686659683964
1ow9|Simone Jackson|us|L|66|696449673659
1lsz|Tilde Björklund|se|FE|63|655259635659
1pap|Cecily Wellesley-Smith|gb-eng|B|61|673445476159
1o58|Filippa Sjöström|se|FE|60|625355594847
1n55|Saga Andersson|se|A|59|595656625957
>x87|GAIS|se
1i41|Gustav Lundgren|se|KFIE|73|766772734276
5kf7|Ibrahim Diabate|ci|L|72|847255653175
5qmm|Oskar Ågren|se|B|70|653255586879
1i3c|Robin Frej|se|BD|69|373449576879
1i3j|William Milovanović|se|FG|69|685965666572
1nay|Matteo de Brienne|ca|CF|69|855654646467
5lgr|Kevin Holmén|se|FE|69|546467685861
1i3b|Anes Čardaklija|ba|B|68|523344566777
1i3g|August Wängberg|se|DI|68|593655626676
5krm|Mërgim Krasniqi|se|A|68|696566686968
1i3d|Filip Beckman|se|B|67|543142526574
1mha|Rasmus Niklasson Petrovic|se|JKHI|67|766262673167
1i3f|Robin Wendin Thomasson|se|CF|66|713858596175
1t1h|Samuel Salter|ca|L|66|666643673066
5ul0|Nikola Vasić|se|L|66|646552595275
1i3h|Joackim Fagerjord|se|FEB|65|525557636172
5aex|Oscar Pettersson|se|IKLG|65|835961645163
1nbk|Róbert Frosti Þorkelsson|is|FKGI|64|706259655060
4uvd|Christos Gravius|se|FEB|64|635164655463
5w77|Kees Sims|nz|A|64|616065646165
1ngy|Henry Sletsjøe|se|FE|63|705760616169
1vc6|Simon Jørgensen|dk|JH|61|716054633057
4ail|Jonas Lindberg|se|FE|61|406161634468
569x|Lucas Hedlund|se|L|61|746052603463
5aiw|Dennis Collander|se|IFKE|61|685458645759
5u9h|Andreas Hermansen|dk|A|60|595760625958
1rxt|Max Andersson|se|KGIF|59|655354633553
1i94|Mohamed Bawa|se|KI|57|625253612244
1t1g|Blessing Asumang|gh|KJIH|57|755447602740
>x88|Cercle Brugge|be
1ipi|Abdoulie Manneh|gm|JLHG|73|896766734272
5e35|Gary Magnée|be|HIDJ|72|616770746169
51ac|Lazare Amani|ci|FGKL|71|766568776572
4bfi|Hannes Van Der Bruggen|be|FEB|70|336270686871
5qub|Christiaan Ravych|be|BDCE|70|362853597063
5195|Dante Vanzeir|be|LG|69|846669703773
5193|Gaëtan Coucke|be|A|68|726866707262
1lxl|Emmanuel Kakou|ci|BDE|67|693555636764
5jnv|Maxime Delanghe|be|A|67|666565696667
5taw|Steve Ngoura|fr|L|67|606750662067
5u6n|Lawrence Agyekum|gh|FIEK|67|756262725639
1id6|Lucas Michal|fr|HIJK|66|745860702352
1lu4|Joel Ndala|gb-eng|HJ|66|905957713057
5qdw|Tayo Adaramola|ie|CH|66|915060645861
5ubc|Ibrahim Diakité|gn|BDI|64|764253636468
5wzb|Geoffrey Kondo|fr|CBE|64|684258646263
5odb|Heriberto Jurado|mx|HIJ|63|745660622958
1plp|Valy Konaté|ci|CE|62|725557575563
1i3n|Erick|br|ID|61|654961645961
1i81|Abdoul Kader Ouattara|bf|LG|61|726246581754
1olo|Charles Herrmann|de|IK|61|706158643551
1nd1|Royer Caicedo|co|B|60|752334376170
1plg|Ibrahima Diaby|fr|EF|60|523653536165
5xl9|Lukas Mondele|be|BE|59|524454576051
1kdf|Alama Bayo|be|KJI|57|675043662546
5qud|Bas Langenbick|be|A|57|625755616253
1mfu|Krys Kouassi|fr|IK|56|745252562339
1vi0|Tiemen De Bel|be|A|52|555252535551
>x89|Univ. Craiova|ro
1k6p|Carlos Mora|cr|DIHK|73|826266716672
1pab|Oleksandr Romanchuk|ua|B|73|594357587379
5eco|Ștefan Baiaram|ro|KLJI|72|926263743164
5pv7|Răzvan Sava|ro|A|72|717365747171
1i5v|Anzor Mekvabishvili|ge|EF|71|725368676867
57in|Vladimir Screciu|ro|BE|71|763959626976
57i1|Alexandru Cicâldău|ro|GFE|70|566872715969
5jha|Simon Elisor|fr|L|70|736958693770
1pfo|Pavlo Isenko|ua|A|69|706770717068
57i0|Nicușor Bancu|ro|CHJ|69|796567696272
57pi|Heri Tavares|cv|JKHI|69|776963713064
5be0|Adrian Rus|ro|B|69|724755606874
5hi9|Assad Al Hamlawi|ps|L|69|716951673073
57ij|Tudor Băluță|ro|EF|68|545562586673
5pok|Nikola Stevanović|rs|B|68|462342476879
5bee|Laurențiu Popescu|ro|A|67|676665696765
5s4j|Steven Nsimba|fr|LG|67|746656642471
5vq5|Mihnea Rădulescu|ro|IDK|67|936059684751
1opg|David Matei|ro|FGK|66|676166665763
1rkk|Ronaldo Webster|jm|CJKH|66|825261715871
5xb8|Teles|pt|FE|66|675562675970
5hqn|Alexandru Crețu|ro|BEF|65|435855586378
57ee|Monday Etim|ng|LKG|64|856155651958
1m8m|Luca Băsceanu|ro|GJHF|62|705861653138
1uls|Alexandru Maxim|ro|A|54|615357486150
>x8a|Mjällby AIF|se
1lck|Abdullah Iqbal|pk|B|73|703452617181
5jh1|Axel Norén|se|B|72|663049607179
4pnd|Jesper Gustavsson|se|FE|70|436265666979
1n5j|Robin Wallinder|se|A|69|686765706867
5gcl|Viktor Gustafson|se|FKGI|69|546267646378
5i3w|Jeppe Kjær|dk|KLIG|69|816363714253
4gts|Tom Pettersson|se|B|68|325159576682
5f85|Jacob Bergström|se|L|68|596750623881
5um7|Villiam Granath|se|IKD|67|765762605778
1ipy|Tony Miettinen|fi|B|66|543546536671
5a6b|Ali Youssef|tn|JLGH|66|766061664064
56p4|Timo Stavitski|fi|HIJK|64|816061612861
5jy6|Mads Enggård|dk|FEB|64|675860656064
5lz6|Ian Hoffmann|us|DCIH|64|755261665762
5wf3|Bork Bang-Kittilsen|no|KJIH|63|705956642755
1jlc|Ludvig Tidstrand|se|BCH|62|614751626065
1toj|Áki Samuelsen|fo|JKHI|62|715656632749
1mdz|Romeo Leandersson|se|FE|61|625454615144
4cro|Alexander Lundin|se|A|61|586058605861
5hv0|Ludvig Svanberg|se|B|61|652339506063
1slm|Max Nielsen|dk|DI|59|613846565656
1pwf|Teo Helge|se|EF|58|654650545558
5tqf|Martin Agnarsson|fo|CJ|58|674354625142
1oe1|Olle Lindberg|se|FHEJ|57|624651604851
1r9c|Villum Dalsgaard|dk|KI|57|665753592546
1nb8|Måns Isaksson|se|FE|55|674949554557
>x8b|Motor Lublin|pl
1nb3|Karol Czubak|pl|L|73|677648663071
4v25|Ivo Rodrigues|pt|FGE|69|686869705868
1k11|Mbaye Ndiaye|sn|KIJH|68|856264683966
1k16|Filip Luberecki|pl|CH|68|794060646365
5n6d|Mateusz Łęgowski|pl|FEG|68|715965696270
5rxt|Fábio Ronaldo|pt|JHC|68|826662706261
4a4z|Bartosz Bereszyński|pl|B|67|755663666672
53b6|Tin Plavotić|hr|B|67|343248436777
5fqw|Mihai Popa|ro|A|67|636262716365
1kb9|Marek Bartoš|sk|B|66|534547476672
5rux|Thomas Santos|dk|DKFI|66|865559655966
1k8r|Makan Aïko|fr|LHIJ|65|806158672855
1myg|Gašper Tratnik|si|A|64|636561636365
5xn1|Kamil Lukoszek|pl|HIJK|64|735562632751
1knb|Christopher Simon|sn|GFL|63|765958645569
55cz|Yacine Bourhane|km|EF|63|675659606167
1p3x|Florian Haxha|xk|IKD|62|655163624453
1pe1|Paskal Meyer|pl|BC|57|655350535467
1vad|Dominik Gregorski|pl|L|57|655747582357
1plk|Franciszek Lewandowski|pl|GF|54|674547573851
1pv3|Patryk Kukulski|pl|A|52|525051545256
>x8c|Pogoń Szczecin|pl
3taa|Kamil Grosicki|pl|HJLG|73|816772733765
45t1|Fredrik Ulvestad|no|FEGB|70|646466726677
55dc|Jean-Pierre Nsame|cm|L|70|587152662675
4svy|Patryk Dziczek|pl|EF|69|575567676278
52cq|Valentin Cojocaru|ro|A|69|716672667169
5fci|Attila Szalai|hu|B|69|674560616877
5sx8|Léo Borges|br|CBF|69|714764636875
1qef|Rajmund Molnár|hu|LGF|68|796861664465
4kih|Kellyn Acosta|us|EF|68|666569686472
4l2l|Linus Wahlqvist Egnell|se|DI|68|785165646279
5ew4|Paul Mukairu|ng|HILJ|68|866063672963
4osa|José Pozo|es|GFE|67|656466715548
5pl1|Dimitrios Keramitsis|gr|B|67|533043446772
1kk2|Mads Agger|dk|IKH|66|736458662262
4e38|Benjamin Mendy|fr|CHJ|66|535067696862
5e3d|Darko Churlinov|mk|HIJK|66|786461685060
5xl1|Filip Čuić|ba|L|66|736444642668
1l5x|Nikolaos Botis|gr|A|65|666161696666
5f0g|Hussein Ali|iq|DIK|65|695257616162
5gel|Musa Juwara|gm|IKG|65|826457682753
5kum|Jan Biegański|pl|EF|65|614856596272
5r6a|Lukas Willen|be|B|65|682948526569
5t0l|Mor Ndiaye|sn|EF|65|665357606472
4jvy|Karol Angielski|pl|L|64|666354642668
1pll|Natan Ława|pl|HGC|62|775157623541
5zre|Patryk Paryzek|pl|L|60|625854604562
1snh|Jacek Czapliński|pl|HJ|58|744951622340
1le5|Maciej Wojciechowski|pl|GF|54|694354573242
1q41|Alex Pesković|sk|A|52|495148584948
>x8d|Omonia FC|cy
41h5|Loïc Négo|hu|DIK|73|706468697066
3you|Fabiano|cy|A|72|747072707474
4ho9|Muamer Tanković|se|HGLJ|71|716970723768
4r2e|Ewandro|br|IHGK|71|806861723449
4x8p|Jean-Kévin Duverne|ht|BDCI|71|553860677274
4hg0|Ľubomír Šatka|sk|B|70|652955547172
4jum|Loïs Diony|fr|L|70|667263682570
52mw|Anastasios Chatzigiovanis|gr|HIJK|70|726567713660
54d9|Jure Balkovec|si|CBE|70|645768656972
58un|Senou Coulibaly|ml|B|70|634050526975
1v3p|Jaden Montnor|sr|JLH|69|836666683266
50pn|Carel Eiting|nl|FE|69|525676685564
1uqe|Mateo Marić|ba|EF|68|605263556768
1uqi|Ioannis Kousoulos|cy|EF|68|525159566969
1uqk|Nikolas Panagiotou|cy|B|68|713959596967
54i8|Francis Uzoho|ng|A|68|696667706966
1uql|Panagiotis Andreou|cy|FE|67|755561675965
4pfr|Stefan Simić|cz|B|67|422746536969
4by9|Moses Odubajo|gb-eng|DCI|66|735562666270
1o0d|Andronikos Kakoullis|cy|L|65|736551632265
1uqj|Andreas Christou|cy|CH|65|794065676058
1uqf|Angelos Neophytou|cy|L|64|746550642554
4z97|Mihlali Mayambela|za|IKHJ|64|755859643865
5p9c|Fotis Kitsos|gr|CH|64|805459655559
1vz3|Pantelis Michail|cy|A|60|655859546556
1vz4|Christos Constantinides|cy|BD|59|663348475959
5ykk|Mateusz Musiałowski|pl|GJKF|59|715553652338
>x8e|Hammarby IF|se
486w|Nahir Besara|se|GLFE|73|497473724473
4rzo|Warner Hahn|sr|A|72|726973737271
5pi9|Victor Eriksson|se|B|72|703652567083
4vsr|Tesfaldet Tekie|er|FE|71|796671726165
5hs6|Paulos Abraham|se|LHGJ|71|886963723562
5nip|Victor Lind|dk|HJ|71|876863704673
5oa5|Montader Madjed|iq|ILKG|70|796665742560
5wey|Markus Karlsson|se|EFG|70|675864666677
1jcf|Hampus Skoglund|se|DI|69|824457646373
57pw|Frederik Winther|dk|BCH|69|543755626876
1i9n|Amin Boudri|se|FJGH|67|606565715959
4scz|Oscar Johansson Schellhas|se|IFEK|67|745964644871
5mbs|Noah Persson|se|CH|67|825259645970
5sqy|Frank Junior Adjei|gh|FE|67|736163665863
5jqy|Ibrahima Breze Fofana|gn|BD|66|703459626567
1uvm|Suwaibou Kebbeh|gm|L|60|746040582158
5htk|Felix Jakobsson|se|A|60|586059605856
5xdg|Waylon Renecke|za|BC|60|712643485963
1rxs|Oscar Steinke Brånby|se|C|58|663249465454
5zao|Oliver Jordan Hagen|no|IK|58|674853564051
1nbh|Björn Hedlöf|se|BFE|55|604148495456
1toi|Sourou Koné|ci|FG|55|514751563751
>BOC||de2
4akc|*Timo Horn|de|A|73|737559747369
4ff2|*Philipp Hofmann|de|L|72|447256653979
4t5z|Maximilian Wittek|de|C|72|776767726672
4uru|Karol Mets|ee|B|71|644857597178
4wee|Gerrit Holtmann|ph|HJC|70|916463685658
55ft|Berkan Taz|de|GL|70|766866743264
58mv|Oliver Olsen|dk|DI|70|755863646475
5o1m|Philipp Strompf|de|B|70|643545476783
4zwf|Koji Miyoshi|jp|IGKL|69|766568734844
58ae|Ibrahim Sissoko|ml|L|69|717054633275
5boy|Daniel Hanslik|de|LGHJ|69|686862672674
5tqx|Enis Çokaj|al|EF|69|685965686868
5981|Michael Steinwender|at|BD|68|353147526875
5vw9|Mats Pannewig|de|FEG|68|486164676472
562m|Jean-Manuel Mbom|de|DFEI|67|686064676375
5umu|Christian Rasmussen|dk|ILKG|67|816560672766
5ri0|Mikkel Rakneberg|no|CH|65|725458636164
5wei|Mansour Ouro-Tagba|tg|LHGJ|65|816151673269
1jvp|Babis Drakas|de|IHDK|63|796055645052
4rbc|Tino Casali|at|A|63|646254656463
5raj|Yiğit Karademir|tr|B|63|732742446465
1j2v|Hugo Rölleke|de|A|60|626156616262
1pxk|Alessandro Crimaldi|it|JKH|60|695856632751
1vbq|Tom Meyer|de|EF|57|583450486160
1vbr|Lasse Isbruch|de|EF|55|634954604951
>x8f|Buriram United|th
4bbe|Robert Žulj|at|GLF|73|567475723975
5hso|Guilherme Bissoli|br|L|73|837452632966
4r8r|Peter Žulj|at|FGE|71|536971706575
4u2l|Caju|br|C|71|765164676871
4gae|!Paulinho|br|LGK|70|827068754466
56zz|Theerathon Bunmathan|th|FCEH|70|715571726559
4taw|Goran Čaušić|rs|FE|69|536969676070
54h2|Stefan Schimmer|de|L|69|617148642972
4zv5|Kenny Dougall|au|BEF|68|675163646772
542x|Kingsley Schindler|gh|IDK|68|776262685370
5njh|Darlan|br|FLE|68|566763705668
1r1n|Supachai Chaided|th|LG|67|686545562063
4u0p|Nathan|br|B|67|624452576670
5jil|Eduardo Mancha|br|B|67|613246566867
4ct4|Curtis Good|au|B|66|653655556479
4j02|Uroš Radaković|rs|B|66|343445446671
4ypc|Marc Navarro|es|ID|66|596470636465
5ar3|Vukan Savićević|me|GEF|66|666365676170
1r1l|Pansa Hemviboon|th|B|65|662338396372
452a|Neil Etheridge|ph|A|65|636555666365
4pku|Sebas Moyano|es|JHGF|65|736860673543
5nbt|Sasalak Haiprakhon|th|CH|65|852649535652
54ms|Narubadin Weerawatnodom|th|DI|63|782752565667
1r1w|Phitiwat Sookjitthammakul|th|EF|61|623357535657
1r23|Shinnaphat Leeaoh|th|B|59|602444406062
1w0m|Jakkaphan Praisuwan|th|B|59|592630366258
1r1z|Thanakrit Chotmuangpak|th|HJ|58|834847583038
4ofv|Chatchai Bootprom|th|A|58|595653565957
1w0i|Anan Yodsangwal|th|JH|54|645347572246
1r1y|Korraphat Nareechan|th|A|52|535253535349
1r22|Nathakorn Rattanasuwan|th|L|51|665240561645
1w0k|Iklas Sanron|th|JH|51|584945552247
1w0n|Prapot Chongcharoen|th|A|51|544955525450
>x8g|Norwich|en2
4bdk|Kenny McLean|gb-sct|EFC|73|576870706876
5j79|Anthony Musaba|nl|HIJK|73|906664773467
5dk5|Pelle Mattsson|dk|EF|72|555465676975
5fle|Darlin Yongwa|cm|CBH|72|844061676671
5ifj|Mathias Kvistgaarden|dk|LG|72|877161744868
5myg|Vladan Kovacević|ba|A|72|727070737271
5ucc|Ali Ahmed|ca|HIFJ|72|836167736164
4qqq|Jack Stacey|gb-eng|DI|71|705564696873
52iv|Harry Darling|gb-eng|B|71|684559627178
1k3o|José Córdoba|pa|B|70|763154636976
1mgo|Ruairi McConville|gb-nir|B|70|623250517072
50it|Sam Field|gb-eng|EF|70|555460657168
5dw8|Jakov Medić|hr|B|70|615058576781
5hcn|Mohamed Touré|au|L|70|896957683375
5n0r|Jovon Makama|gb-eng|LIGK|70|776951652679
5tqg|Andre Brooks|jm|IGKF|70|746466724859
5wyc|Kellen Fisher|gb-eng|DC|70|733760656774
5x72|Mirko Topić|rs|EF|70|654861617075
5gx6|Anis Ben Slimane|tn|GFE|69|656666715873
5le4|Amankwah Forson|gh|FGIK|69|876269755747
5s9b|Oscar Schwartau|dk|HGIF|69|766462724066
585l|Paris Maghoma|gb-eng|FGIE|68|676165745966
5hyk|Ben Chrisene|gb-eng|CH|68|725563666366
5i0c|Liam Gibbs|gb-eng|FEG|68|665765686566
5wh8|Papa Amadou Diallo|sn|HIJK|68|796760702352
5yjl|Ante Crnac|hr|LIK|68|776952682872
1is4|Jacob Wright|gb-eng|EFG|67|645467646366
4tkj|Daniel Grimshaw|gb-eng|A|67|696269696965
5wgn|Lucien Mahovo|gb-eng|CH|64|784457605963
5x1x|Vicente Reyes|cl|A|64|646263646463
1uoc|!Bruno Alves|br|B|63|573249556363
1oat|Errol Mundle-Smith|gb-eng|LHJ|61|786048642051
5xov|Gabriel Forsyth|gb-sct|GIFK|60|725257634150
1ldi|Elliot Myles|gb-wls|GHFJ|58|844653603346
>x8h|Sheffield United|en2
4bex|Matt Doherty|ie|BDI|73|546369697472
53oq|Callum O'Hare|gb-eng|GHFJ|73|736571776268
4swh|Kalvin Phillips|gb-eng|EF|72|526572707165
52k8|Japhet Tanganga|gb-eng|B|72|703461667177
55y3|Michael Cooper|gb-eng|A|72|727073737271
5bea|Harrison Burrows|gb-eng|CH|72|756472726668
4fd2|Patrick Bamford|gb-eng|L|71|667166683670
4qqd|Jaïro Riedewald|nl|EF|71|526172687070
5zpw|Sydie Peck|gb-eng|EF|71|685968706672
4kvx|Joe Rothwell|gb-eng|EF|70|736570716967
506e|Tahith Chong|cw|GIFK|70|776570715462
55sf|Tyrese Campbell|gb-eng|L|70|797160693371
59xn|Sam McCallum|gb-eng|C|70|785563666770
5bo5|Mark McGuinness|ie|B|70|523550586977
5jdi|Ivo Grbić|hr|A|70|706968717067
5nus|Femi Seriki|gb-eng|DI|70|874761686371
5t5j|Oliver Arblaster|gb-eng|FE|70|656169716571
5udn|Tom Cannon|ie|L|70|787058702865
59lf|Jamie Shackleton|gb-eng|DFEI|69|774965726468
4avf|Adam Davies|gb-wls|A|68|696565696967
55s5|Rhys Norrington-Davies|gb-wls|CBH|68|674461646566
5z7r|Romelle Donovan|gb-eng|IGK|67|776262712943
1j7l|Nils Zätterström|se|B|64|703449556077
5lvs|Jamal Baptiste|gb-eng|B|63|683446546268
5z74|Ryan Oné|gb-sct|LIHK|63|756151602166
>x8i|FC Metz|fr2
4epi|Téji Savanier|fr|GFE|73|577276766269
1i3q|Jonathan Fischer|dk|A|71|716970727170
49fx|Nampalys Mendy|sn|EF|71|555568727167
4tu5|Habib Diallo|sn|L|71|717259672275
5652|Jessy Deminguet|fr|EFB|71|666472716473
4b74|Maxime Colin|fr|CDE|69|644361666969
4uhe|Florian Miguel|fr|C|69|655361676778
1kp9|Alpha Touré|sn|EF|68|675162666764
1l1l|Pape Sy|sn|A|68|716464687165
1l1o|Pape Moussa Fall|sn|L|68|526946653074
4drs|Bouna Sarr|sn|DI|68|606570726562
516m|Jean Ruiz|fr|B|68|784261636677
5jvx|Cristian Devenish|co|BDE|68|503645486774
1nj1|Urie-Michel Mboula|ga|B|67|612441506969
5yhn|Giorgi Abuashvili|ge|HIJK|67|746060732659
1kky|Morgan Bokele|cm|HIJK|66|775959702755
1sh8|Nathan Mbala|cd|HIJK|65|726161683358
5ylj|Ibou Sané|sn|L|65|766452652256
5liq|Ousmane Ba|sn|A|63|656264676559
1vw9|Idris Mohamed|km|B|62|583238446270
1mm5|Joseph Mangondo|fr|L|60|775949612360
1kkz|Édouard Soumah-Abbad|fr|HIJ|59|725154602940
1t68|Jahyann Pandore|fr|FE|59|654956655151
1tu4|Tahirys dos Santos|fr|C|58|693444555554
>x8j|Portsmouth|en2
4f0j|Josh Murphy|gb-eng|HJ|73|916968733861
4zbw|Ebou Adams|gm|EF|71|715961657082
553u|Nicolas Schmid|at|A|71|716968717170
5x0m|Terry Devlin|gb-nir|DI|71|735963666877
4pen|Conor Shaughnessy|ie|B|70|624960596978
4u1h|Regan Poole|gb-wls|B|70|684156606978
5mqk|Adrian Segečić|hr|IGHK|70|817165723657
4j76|John Swift|gb-eng|GFE|69|586970715862
4r24|Colby Bishop|gb-eng|L|69|666860644283
4rlr|Connor Ogilvie|gb-eng|CBH|69|704662646677
4vom|Keshi Anderson|gb-eng|HIGJ|69|796365705463
5f9d|Zak Swanson|gb-eng|DC|69|714964656667
5qv3|Rocco Shein|ee|FE|69|766364696367
5tmr|Marko Milovanović|rs|L|69|587051653177
47xw|Marlon Pack|gb-eng|EBF|68|336270656575
58gw|Daniel Bielica|pl|A|68|696765676968
5smj|Abu Kamara|gb-eng|IKHJ|68|866359703959
5319|Josh Knight|gb-eng|B|67|555254586773
55sg|Josef Bursik|gb-eng|A|66|656465686564
5hav|Luke Le Roux|za|FE|66|625961676370
5yma|Benjamin Arthur|gb-eng|B|66|633350546570
568z|Odin Bailey|gb-eng|FGE|65|826064685661
5osu|Jacob Farrell|au|CBE|65|684555606474
5z53|Madiodio Dia|sn|B|65|562844546470
1i5s|Hayden Matthews|au|B|64|682647516470
1u3w|Ryan Kavuma-McQueen|gb-eng|IHKJ|64|816259673261
5mek|Márk Kosznovszky|hu|FEIK|64|685763655863
4kvh|Ben Killip|gb-eng|A|63|636260646363
5upm|Thomas Waddingham|au|L|63|776147603767
5ujj|Franco Umeh|ie|IHKJ|62|826055625465
5yly|Harvey Blair|gb-eng|HIJK|62|855554642755
5w22|Eoin Kenny|gb-nir|ILK|60|616052623562
1mqd|Luke Brooke-Smith|nz|IHKJ|58|815751594072
1pf0|Tayo Singerr|gb-eng|L|55|675441551951
>x8k|Aberdeen|sc
4gs7|*Marius Müller|de|A|73|737260757374
4tut|Kevin Nisbet|gb-sct|LG|70|657063674072
4c2y|Stuart Armstrong|gb-sct|FGE|69|606771686566
4dfl|Nicky Devlin|gb-sct|DBCE|68|775459646377
53o8|Mats Knoester|nl|B|68|632949586776
5woi|Alexander Briedl|at|FHEC|68|595567656470
57aw|Afeez Aremu|ng|EF|67|705556656872
5agu|Brad Lyons|gb-nir|FDEI|67|706263656672
5h6t|Kristers Tobers|lv|B|67|534254496775
5ls8|Lewis Mayo|gb-sct|BDE|67|683654596574
4rdp|Chris Cadden|gb-sct|ID|66|685963656074
1uv3|Ayoub Mouloua|ma|L|65|706359643158
4w8o|Connor Ronan|ie|FEG|65|646565706159
5aq9|Ante Palaversa|hr|EF|65|486363616368
5evv|Lewis Smith|gb-sct|IKL|65|805859653042
5fif|Kusini Yengi|au|LHIJ|65|786454663175
53s3|Dan Happe|gb-eng|B|64|532847466377
5c1c|Nesta Guinness-Walker|gb-eng|CBE|64|823760635864
5peq|Gavin Molloy|ie|B|64|565253566470
5qmw|Jack Milne|gb-sct|BID|64|563757536464
5tfl|Tony Yogane|gb-eng|HJ|64|785858652352
4zia|Toyosi Olusanya|gb-eng|LKI|62|836051632242
5igm|Mitchy Ntelo|be|L|62|796145622363
5zwz|Mitchel Frame|gb-sct|CH|62|764553605760
5w94|Kenan Bilalović|se|IKJ|61|665557603661
1jui|Emmanuel Gyamfi|de|HC|60|715058575362
52t3|Nick Suman|au|A|57|565754565657
5xin|Findlay Marshall|gb-sct|GFI|57|665256594144
>x8l|OH Leuven|be
4hv8|Siebe Schrijvers|be|FGEB|73|667273726868
4bqp|Noë Dussenne|be|B|71|295052507280
57q6|Tobe Leysen|be|A|71|706968747071
5l05|Łukasz Łakomy|pl|FEGB|71|716566706774
59xp|Ewoud Pletinckx|be|B|70|343046476980
5a18|Óscar Gil|es|DIK|70|814663656371
5jwq|Jamie Lawrence|de|B|70|592649467074
5x19|Emmanuel Addai|gh|HLJ|70|806066712557
5ydk|Chukwubuikem Ikwuemesi|ng|L|69|746961673775
534p|Thibaud Verlinden|be|HGJF|68|706264693943
5s7m|Shin Yamada|jp|LKI|68|816749623071
4iof|Birger Verstraete|be|FE|67|546368706571
58x7|William Balikwisha|cd|GFE|67|756163724160
56rx|Takuya Ogiwara|jp|CHD|66|825966675571
1pqc|Viktor Damjanić|hr|B|65|663853436568
5rck|Kyan Vaesen|be|L|65|636458613266
5x7g|Henok Teklab|de|HC|65|686165664158
59yh|Thibault Vlietinck|be|ID|63|715659646057
5n57|Bryang Kayo|us|FG|63|675260645971
5nfr|Roggerio Nyakossi|ch|B|63|502645456076
1pl8|Abdoul Karim Traoré|gn|L|62|676749652448
5ji3|Dani van den Heuvel|nl|A|62|656062636560
5nmc|Manuel Osifo|be|EBDF|62|772651596265
1mgw|Davis Opoku|be|D|61|682949615941
5kc8|Wouter George|be|FEB|59|515162693846
5jdr|Owen Jochmans|be|A|58|656154626552
1l1a|Christ Souanga|be|C|55|622732525452
>x8m|CE Sabadell FC|es2
4jcq|Pere Pons|es|FGE|73|586371716969
5g03|Nicholas Gioacchini|us|LI|70|817057702972
58r5|Pipa|es|DC|68|785763686468
5az0|Edgar González|es|B|67|635259586579
5j7r|Diego Fuoli|es|A|67|666665676664
5tdr|López-Pinto|es|HIJ|67|756964672965
1iyv|Gastón Valles|uy|L|65|686455623271
4x10|Yanis Rahmani|fr|JKHI|65|826359673158
1oqx|Xavi Moreno|es|KJI|64|755760642554
4w8d|Nikolay Obolskii|ru|L|64|536355612669
5zdc|Català|es|B|63|554351546266
>x8n|Kasımpaşa|tr
4jdw|Kerem Demirbay|de|EF|73|536977736765
4us5|Haris Hajradinović|ba|FGE|73|717376745666
57ma|Adrian Benedyczak|pl|HLJ|72|847066693270
4n44|Cláudio Winck|br|DI|71|736268696674
4iaf|Andreas Gianniotis|gr|A|70|716765717169
5ykn|Matei Ilie|ro|B|70|702949556978
50h5|Mamadou Fall|sn|ILK|69|826764684071
59bs|Güven Yalçın|tr|LHIG|68|727161692362
5n4n|Godfried Frimpong|nl|CH|68|803956676466
5n9k|Mortadha Ben Ouanes|tn|HFIC|68|726068676665
52ts|Fousseni Diabaté|ml|HGIJ|67|836459704351
5xee|Marcus Rafferty|se|JHL|67|746461695573
4a2r|Kamil Çörekçi|tr|DCE|66|754963686268
5hk4|Andri Fannar Baldursson|is|EF|65|464960636270
1onp|Jakob Jessen|dk|C|64|705459616060
1qte|Adem Arous|tn|B|63|593243446565
5j9a|Ali Yavuz Kol|tr|HIJK|63|776057632265
1uuh|Emirhan Boz|tr|EF|61|594157575853
5xyc|Ali Emre Yanar|tr|A|61|655858606559
1m11|Ayberk Karapo|tr|DBI|60|583350486160
1ubz|Elson Mendes|cv|EF|60|664255605661
5rhn|Atakan Müjde|tr|FE|60|525257585755
1v81|Sercan Deniz|tr|JH|58|606852582751
5yb4|Taylan Utku Aydın|tr|BD|58|363442415966
1swk|Burak Gültekin|tr|EF|57|594055585362
5x9u|Ramazan Özkanlı|tr|A|52|554959565546
>x8o|LASK|at
4kl1|Sascha Horvath|at|FEG|73|786972766163
57wl|Robert Ljubičić|hr|FIGE|72|776470746672
5t6c|Moses Usor|ng|LIGK|72|907266733967
5f49|Andrés Andrade|pa|B|70|745161647079
5tm2|Xavier Mbuyamba|nl|B|70|673348516976
5vdb|João Tornich|br|B|70|633244447277
577o|George Bello|us|CHJ|69|864760726171
5b6u|Kasper Jørgensen|dk|ID|69|806264666474
5hy8|Melayro Bogarde|sr|EFDB|69|654464666868
5mw0|Lukas Jungwirth|at|A|69|696867716967
5nh2|Samuel Adeniran|us|L|69|557154573079
5ryg|Kryštof Daněk|cz|GIFK|69|706168722660
1p8t|Ramiz Harakaté|fr|LGKI|68|717165742559
4qgt|Alessandro Schöpf|at|FE|68|676267696070
1l0x|Miguel Freckleton|gb-eng|BCE|66|683350556675
54pu|Florian Flecker|at|ID|66|846057695771
5nag|Christoph Lang|at|GIFK|66|836561673363
1poa|Art Smakaj|xk|EF|65|665359616664
1usr|Yvan Dibango|cm|CH|65|694259576367
1vd6|Manoël Verhaeghe|cd|B|62|623947496264
4sqk|Tobias Schützenauer|at|A|62|636063626364
1r5r|Cheikne Kébé|ml|B|59|683849465865
1vhh|Fabian Schillinger|at|A|56|545658585455
>x8p|Banfield|ar
4lud|Diego Rodríguez|ar|A|73|717173747174
1net|Santiago López García|ar|DIFK|70|736366716959
4pbv|Nehuén Paz|ar|B|70|394155526970
5v8n|Nicolás Meriano|ar|BCE|70|594149507178
1ner|Ignacio Abraham|sy|CHJ|69|675564696755
5lig|Bruno Sepúlveda|ar|L|68|427054652876
5qi1|David Zalazar|ar|KHIJ|68|826562693757
5gpz|Lautaro Ríos|ar|FE|67|685962676664
5lzn|Gino Santilli|ar|A|67|676664666768
5u95|Alexander Machado|uy|LJH|67|776657662055
5yva|Tomás Adoryán|am|HIJK|67|626362705353
1j1h|Renzo Malanca|ar|B|66|622539446572
1jiv|Juan Luis Alfaro|ar|DIK|66|696161666260
1m4z|Santiago Esquivel|ar|FE|66|695163646265
4vma|Favio Álvarez|ar|GIHF|66|626466674066
1iqn|Juan Iribarren|ar|D|65|775857645964
1l6c|Lautaro Cano|ar|C|65|714159676163
1lpk|Lisandro Piñero|ar|IK|65|705860703746
55z0|Neyder Moreno|co|HIJK|65|716562654861
1o73|Santiago Daniele|ar|B|64|633543506564
1i5u|Lautaro Gomez|ar|GIF|63|796058664243
1ijj|Federico Medina|ar|KI|63|636062685947
1mf1|Brandon Oviedo|ar|BDE|63|563251616747
4u5u|Federico Anselmo|ar|L|63|566246582867
5jc1|Ignacio Pais|ar|FE|63|585161636248
1iqo|Lautaro Villegas|ar|FE|61|685760665252
4yg0|Thomas Rodríguez|cl|IKH|61|675155644163
1icr|Lucas Palavecino|ar|EF|60|694453625948
5ry4|Matías Hernández|ar|L|60|645849602550
1shl|Marcos López|ar|D|58|783644545455
>x8q|Charlton Ath|en2
4m4l|Lloyd Jones|gb-eng|B|73|533648507183
41dc|Thomas Kaminski|be|A|70|697068706969
4gcc|Amari'i Bell|jm|BCH|70|755060677074
4u4k|Karlan Grant|gb-eng|HLGJ|70|827063713367
59x5|Kayne Ramsay|gb-eng|BD|70|795162686972
5abz|Arthur Okonkwo|ng|A|70|696868706970
5mtc|Sonny Carey|gb-eng|FGHE|70|657066696166
53wg|Joe Rankin-Costello|gb-eng|DFIE|69|735964676670
1iy7|Millenic Alli|ie|HLJ|68|856558703067
40et|Matt Godden|gb-eng|L|68|646956653165
4evd|Nathaniel Chalobah|gb-eng|EF|68|516165636766
4thm|Greg Docherty|gb-sct|FE|68|676264686677
55un|Conor Coventry|ie|EF|68|665365676572
5aa4|Charlie Kelman|us|L|68|806853673270
5qqu|Tyreece Campbell|jm|HLJG|68|916360693564
4qvk|Reece Burke|gb-eng|B|67|603653606673
54r7|Danny McNamara|ie|DC|67|704259646465
56ac|Harvey Knibbs|gb-eng|FGE|67|706864676174
5k8j|Rob Apter|gb-sct|IK|67|816161694347
1k99|Josh Edwards|gb-sct|C|66|725359626169
5t5m|Miles Leaburn|gb-eng|L|66|686550612876
4yrl|Will Mannion|gb-eng|A|65|636764646365
5h3t|Ivan Mesík|sk|CBE|65|724157606375
5qqt|Daniel Kanu|sl|L|64|786451643266
5r3u|Collins Sichenje|ke|B|64|613248556371
5tlp|Timothy Noor Ouma|ke|FE|64|765761636369
5zgx|Micah Mbick|gb-eng|LG|64|726251642969
5xzz|Nathan Asiimwe|ug|DI|63|744054605773
5gfw|Billy Koumetio|fr|B|62|583243446071
5wgl|Tiernan Brooks|ie|A|60|605760606058
1ohs|Ibrahim Fullah|gb-eng|FE|59|745457654555
>x8r|Widzew Łódź|pl
4ma6|Bartłomiej Drągowski|pl|A|73|736970777373
57n5|Przemysław Wiśniewski|pl|B|73|833547537282
4nwl|Lukas Lerager|dk|EF|72|566663637278
5ryb|Steve Kapuadi|cd|B|72|713345517084
4t2l|Karol Świderski|pl|LG|71|667263703169
56o1|Sebastian Bergier|pl|L|71|777158692672
5g1w|Emil Kornvig|dk|FKGE|71|696869706771
5s1c|Juljan Shehu|al|FE|70|676467706672
5s1s|Fran Álvarez|es|FGE|70|706670715462
5jx9|Jusuf Gazibegović|ba|DIHK|69|734366706766
57k8|Carlos Isaac|es|DF|68|764556626479
59ni|Paulinho Bóia|br|HJI|68|826562722750
5io1|Mariusz Fornalczyk|pl|JH|68|926159712764
5j3s|Giannis Papanikolaou|gr|EF|68|725562676375
5lp4|Lindon Selahi|al|EFB|68|685362666573
5vhc|Mario García|es|CH|68|693357676565
1k97|Marcel Krajewski|pl|DIK|67|855158646162
1qri|Veljko Ilić|rs|A|67|666560696666
512z|Andi Zeqiri|ch|L|67|616960682370
58yj|Mateusz Żyro|pl|B|67|683957536677
5ds7|Christopher Cheng|no|CHFJ|67|805661666154
5i7y|Ángel Baena|es|KI|67|845563692856
5yzo|Ricardo Visus|es|B|67|642749506771
1oyn|Samuel Akere|ng|KIJH|66|905859662655
5mm1|Stipe Biuk|hr|JKHI|66|775662703861
5gdh|Pape Meïssa Ba|sn|L|65|696446612572
5k74|Szymon Czyż|pl|FGE|65|706063715565
5xht|Antoni Klukowski|ca|LKI|59|565952602655
5x8i|Jan Krzywański|pl|A|55|555557555552
>x8s|Wrexham|en2
4p5c|Josh Windass|gb-eng|GLIK|73|827369743566
4u7n|Ben Sheaf|gb-eng|EF|73|545671717273
5a4x|Anthony Patterson|gb-eng|A|73|737172757370
5n8e|Callum Doyle|gb-eng|BC|73|584467677376
4n5f|Kieffer Moore|gb-wls|L|72|637056664581
4qqp|Dominic Hyam|gb-sct|B|72|513254587376
4tnz|Ben Whiteman|gb-eng|EF|72|576370676975
4zfl|Nathan Broadhead|gb-wls|HGLJ|72|757269733767
52ia|Lewis O'Brien|gb-eng|FGE|72|636266756872
5725|Liberato Cacace|nz|CHGF|72|716067716973
3zmj|Matty James|gb-eng|EF|70|506271656769
4bwg|Conor Coady|gb-eng|BEF|70|405670637265
4ghq|Danny Ward|gb-wls|A|70|716968697168
4to0|Zak Vyner|ke|BFDE|70|683856627072
4u7d|George Dobson|gb-eng|FE|70|525968686877
5hgp|George Thomason|gb-eng|CFHG|70|616168696772
5mkb|Max Cleworth|gb-eng|B|70|662956636975
1ksv|Danny Imray|gb-eng|DI|69|835662676274
51pk|Oliver Rathbone|gb-eng|FGIK|69|816464706476
51in|Sam Smith|gb-eng|L|68|726657654275
52h3|Davis Keillor-Dunn|gb-eng|LGHJ|68|796863713964
53lj|Dan Scarr|gb-eng|B|68|514046516777
5djd|Ryan Longman|gb-eng|DHIC|68|776662686273
4i4c|Elliot Lee|gb-eng|FLG|67|676665686068
5s04|Bailey Cadamarteri|jm|L|65|766351633263
5wnj|Sebastian Revan|gb-eng|CBH|64|664455626060
4rdb|Callum Burton|gb-eng|A|62|636160636359
1l1z|Harry Ashfield|gb-wls|FE|58|625255575056
5tri|Aaron James|gb-eng|BDI|55|672738465564
1q64|Alex Moore|gb-eng|FE|53|664553564751
>x8t|Modena|it2
4phj|Francesco Zampano|it|CDHI|73|865466696670
43v0|Leandro Chichizola|ar|A|72|697472716974
4glu|Davide Adorni|it|B|72|754655567376
4rlg|Paulo Azzi|br|CH|72|886361706779
5th1|Alessandro Bianco|it|FE|72|695771756561
4eqm|Gastón Brugman|uy|FE|71|716871736861
571n|Simone Santoro|it|FE|71|856369746775
5jok|Giuseppe Caso|it|GF|70|826664753949
1qe7|Daniel Tonoli|it|B|69|694853586975
5gmg|Pedro Mendes|pt|L|69|736959673481
5t9r|Bryant Nieling|nl|B|69|584353566975
1k29|Stênio|br|IK|68|806261732845
5y9s|Alessandro Sersanti|it|FE|68|795966706765
1kx3|Gady-Pierre Beyuku|fr|DI|67|805357626272
1qe6|Steven Nador|tg|B|67|634450496576
5kyw|Giacomo Olzer|it|GLF|67|736465684869
5ufq|Giuseppe Ambrosino|it|LG|67|786461674070
1sjg|Antonio Imputato|it|IHKJ|66|856162674366
5omh|Abdullah Laidani|ch|A|65|656262666566
5u9r|Daniele Montevago|it|L|65|686458642967
5xra|Kleis Bozhanaj|al|GF|65|656563684757
5y7z|Diego Ronco|it|B|64|673950586369
1v7k|Leonardo Consiglio|it|A|62|616058626162
1v7m|Luca Bacchin|it|L|62|666260623949
1v7j|Joris Manquant|fr|L|60|686153622061
1v7l|Martino Odero|it|D|58|663842565754
>x8u|Henan FC|cn
4pok|Bruno Nazário|br|GLIK|73|786972744563
4rux|Gustavo|br|L|72|757351652478
1oy7|Maranhão|br|IHKJ|70|766563713148
4uhz|Iago Maidana|br|B|70|754045506982
5kou|Lucas Maia|br|BCH|68|715057626679
4n8g|Wang Shangyuan|cn|FEGB|66|716067686480
4v12|Wang Guoming|cn|A|63|636261676364
5fym|Huang Ruifeng|cn|CDBH|63|774458625772
4t7a|He Chao|cn|EF|62|735558606076
5e4i|Yeljan Shinar|cn|DI|60|743950575672
57kg|Zhong Yihao|cn|IHCK|59|725753575275
5rhx|Moxmet Nebijan|cn|CHJ|58|583653595956
5rj3|Liu Yixin|cn|CH|58|722940435556
1j1w|Oliver Gerbig|hk|B|57|504246455663
4tbb|Zheng Dalun|cn|DIHK|56|565555635540
5kcl|Abudulam Abdurasul|cn|HFIC|56|784051583850
5m4a|Ablahan Haliq|cn|FE|56|734254624763
4t9n|Xu Jiamin|cn|A|55|555355555554
5m5c|Wang Jinshuai|cn|A|55|585453565854
5ryo|Yang Yilin|cn|HICD|55|524952573653
57kp|Yin Congyao|cn|LG|54|675250563952
5m31|Liu Jiahui|cn|B|52|513740305262
4tcr|Yang Kuo|cn|D|51|435251525257
5io3|Shi Chenglong|cn|A|51|505051525052
>x8v|Bristol City|en2
4s6v|Rob Dickie|gb-eng|B|73|534554577379
53cj|Scott Twine|gb-eng|GHIF|72|767172735553
56lc|Rob Atkinson|gb-eng|B|72|602549587279
5eqg|Jason Knight|ie|FE|72|716470726772
5sch|Tomi Horvat|si|FGIE|72|747073755569
58i0|Emil Riis|dk|L|71|727354672870
5aw3|Luke McNally|ie|B|71|523553607174
4exe|Jed Wallace|gb-eng|ILKG|70|726769714562
51a5|Cameron Pring|gb-eng|CHB|70|794861676671
57cg|George Tanner|gb-eng|BD|70|704961667070
5dwq|Adam Randell|gb-eng|FE|70|726568716773
5tii|Dom Ballard|gb-eng|L|70|787154682863
1knp|Yū Hirakawa|jp|IGKF|69|825964733751
4t1l|Joe Williams|gb-eng|EF|69|525767686867
1p9h|Gibson Yah|nl|EFG|68|724465666478
5fj3|Sam Greenwood|gb-eng|GFLE|68|706869695268
5km9|Noah Eile|se|B|68|732747626674
5pxi|Lorent Tolaj|ch|L|68|766857653978
5kk6|Sam Bell|gb-eng|HLJ|66|786457672360
5n3i|Sam Tickle|gb-eng|A|66|666564666665
1v64|Lisav Eissat|ro|BC|65|653553556568
4u13|Brad Collins|gb-eng|A|65|666366666665
1q9z|Rio Cardines|tt|DICH|62|694860615658
1sg9|Seb Naylor|gb-eng|CH|60|764953615455
4wwq|Lewis Thomas|gb-wls|A|59|595857605958
1jng|Elijah Morrison|gb-eng|HJ|58|725152622842
1ldm|Leo Pecover|gb-eng|FGE|56|695256614949
>x8w|Newell’s Old Boys|ar
4s9d|Gabriel Arias|cl|A|73|727172727273
5kll|Matías Coccaro|uy|LG|70|727148694071
4m0b|Lautaro Giannetti|ar|B|69|643452557073
4rqz|Franco Escobar|ar|CDE|69|714758676869
4whm|Saúl Salcedo|py|B|69|463347546977
51uj|Mateo García|ar|HGJF|69|726364722847
52pv|Walter Mazzantti|ar|IK|69|886656722170
1mp2|Luca Regiardo|ar|EF|68|475059636764
4r9c|Lucas Carrizo|ar|BCE|68|693953656976
5frq|Ignacio Ramírez|uy|L|68|696951642462
5emo|Alan Soñora|us|FGIE|67|726368716066
5j43|Rodrigo Herrera|ar|EF|67|535161646379
5g5w|Oscar Salomón|ar|B|66|603347506674
5qpo|Martín Luciano|ar|CH|66|833353666065
5som|Martín Ortega|ar|DI|66|714956636067
5tp3|Marcelo Esponda|ar|EFB|66|686563666365
1ijc|Lucas Gómez|ar|FHEC|65|675562656070
5qe3|Bruno Cabrera|py|B|65|685055586471
5am5|Alejo Montero|ar|DIK|64|635165675864
5tkc|Ian Glavinovich|ar|B|64|633253536663
1j4x|Josué Reinatti|ar|A|63|675757686764
5v2a|Nicolás Goitea|ar|B|62|552442506362
5wit|David Sotelo|ar|FE|62|595160606160
5z2p|Jerónimo Russo|ar|CH|62|694255595657
1jet|Fabricio Tirado|ar|FGE|60|714564614856
1lsv|Valentino Acuña|ar|GFE|59|534957634851
1pta|Alejo Navarro|ar|L|59|546251571944
1m0l|Pablo Altamirano|ar|GF|58|425061585244
1pt8|Jerónimo Gómez Mattar|ar|FE|58|664656605746
1nuy|Facundo Guch|ar|JIHK|56|675249592543
1sbi|Walter Núñez|ar|GF|54|594154594065
1o2u|Francisco Scarpeccio|ar|L|53|605242493155
>x8x|Pau FC|fr2
4tam|Jessy Benet|fr|FEG|73|597073726578
1pfs|Giovani Versini|fr|ILKG|69|856962752636
47h8|Brice Maubleu|fr|A|69|696766686970
4pry|Gaëtan Paquiez|fr|DBI|69|635460626876
4s6a|Anthony Briançon|fr|B|69|394756526867
56ma|Axel Bamba|ci|B|67|743354576574
5w2l|Mathys Tourraine|ma|D|67|783959666264
1jnp|Hacène Benali|dz|L|66|756658633165
534z|Abdel Hakim Abdallah|km|CH|66|834557635966
1idl|Tom Pouilly|fr|DI|65|734758646068
4rxg|Esteban Salles|fr|A|65|666463646665
55qx|Lorenzo Rajot|fr|FE|65|855763666064
50ot|Quentin Daubin|fr|EFB|64|455358586372
1lny|Kyllian Gasnier|fr|GIF|63|705462663658
1mfr|Rony Mimb|cm|BC|63|563041396174
1v5y|Babacar Leye|fr|L|63|546646562664
5yja|Alexis Lefebvre|fr|ILHK|63|836255653545
5ylg|Souleymane Basse|sn|CHJ|63|663750575854
1i0h|Royce Openda|ga|IHLK|62|825953663043
5v28|Tom Saettel|fr|HIJ|61|785656653137
1q52|Luan Gadegbeku|fr|FE|60|674055635662
1tri|Abdoulaye Mbaye|sn|L|59|735945632953
5ypz|Cheikh Fall|sn|FE|58|564956664659
1rfg|Axel Dodote|fr|B|57|372944445858
>x8y|Blackburn Rovers|en2
4u6s|Todd Cantwell|gb-eng|GHFJ|73|696973754356
48rb|Sam Morsy|eg|EF|71|506066676975
56da|Sean McLoughlin|ie|BC|70|513255586976
57gi|Dapo Afolayan|gb-eng|IKL|70|786964724467
59mu|Yuki Ohashi|jp|LG|70|707061693670
5hf3|Ryoya Morishita|jp|GIFK|70|735968736363
5kq6|Ryan Alebiosu|ng|DI|70|864361686376
1knn|Moussa Baradji|fr|FGE|69|666665686872
1lnq|Balázs Tóth|hu|A|69|706765707067
55n7|Aynsley Pears|gb-eng|A|69|716667717167
5sxv|Andri Lucas Guðjohnsen|is|L|69|766653682970
45me|Adam Forshaw|gb-eng|FE|68|456269676568
4yno|Scott Wharton|gb-eng|B|68|523252606875
5317|Yuri Ribeiro|pt|CBH|68|735165676566
57b3|Hayden Carter|gb-eng|BD|68|704056586777
57sb|Mathias Jørgensen|dk|HILJ|68|816761683367
5bah|Lewis Miller|au|BDI|68|674559616675
1kh8|Sidnei Tavares|cv|EF|67|665665666367
51x6|Harry Pickering|gb-eng|CH|67|735263656371
58r6|Augustus Kargbo|sl|LGIK|67|826755692056
5nfq|Dion De Neve|be|CH|67|806162676058
1i3m|Axel Henriksson|se|FG|66|696263665775
5o5h|Jayden Fevrier|gb-eng|IHKJ|66|915658665178
5pbj|Connor O'Riordan|ie|B|65|533348506476
5sfw|Kristi Montgomery|gb-sct|FDE|64|734762676262
5z7s|Tom Atcheson|gb-nir|B|64|553448526565
1oa3|George Pratt|gb-eng|B|63|602640516366
1md3|Matthew Litherland|gb-eng|BD|62|592749536164
5ht2|Jake Garrett|gb-eng|EF|61|645357625864
1jis|Igor Tyjon|gb-eng|LG|58|695946602251
>x8z|Tigre|ar
4uo9|Gonzalo Martínez|ar|GJF|73|657473773650
4uz8|Joaquín Laso|ar|B|71|544153586979
4yio|Jalil Elías|sy|FEI|71|736569726670
5zzy|Ian Subiabre|ar|HILJ|71|906561753662
1ijm|Jabes Saralegui|ar|IFKE|70|756568705967
5hn5|Felipe Zenobio|ar|A|70|706868697069
5j4y|Ignacio Russo|ar|L|70|756953683268
5kiz|Mauro Méndez|uy|L|70|647066683773
5nbk|Bruno Leyes|ar|EF|70|725262686379
5jim|Nahuel Banegas|ar|CH|69|704457626671
593r|Alfio Oviedo|py|L|68|806548672661
5f84|Lautaro Morales|ar|A|68|685866736872
5rzm|Alan Barrionuevo|ar|B|68|602940416877
5xli|Santiago López|ar|JLIH|68|876458714360
5zzw|Santiago González|ar|FE|68|695163646479
1iy9|Tiago Serrago|ar|HIJK|67|695966693253
56yq|Guillermo Soto|cl|DCIH|67|762760656162
5lib|Martín Garay|ar|DIK|67|705464706462
5qbk|Sebastián Medina|ar|HC|67|836463656066
1i8j|Simón Rivero|ar|FIGK|66|795866715361
4pv7|Federico Álvarez|ar|CHJ|66|693253586468
4vkt|Ramón Arias|uy|B|66|493041476871
5yv0|Valentín Moreno|ar|DC|65|714350616271
1n7g|Manuel Fernández|ar|IK|64|865654712842
1ij8|Nicolás Dubersarsky|ar|FEB|63|594661635575
1k3j|Ángelo Marchese|ar|C|62|692947616058
1n0g|Juan Villalba|ar|BC|61|673447526262
5x1k|Gonzalo Requena|ar|B|61|552940456168
5ytu|Tomás Fernández|ar|B|61|703441486070
1r7c|Ignacio Peluffo|ar|KDI|60|656356614853
1kz7|Luka Fuster|ar|A|58|615860616158
>x90|Beijing FC|cn
4vk7|Fábio Abreu|ao|L|73|827459692677
4rxl|Chadrac Akolo|cd|LJH|70|876763762970
4tza|Sai Erjiniao|cn|FLIE|70|717272714779
4vxt|Zhang Yuning|cn|LG|68|766959613077
5pdm|Dawhan|br|EF|68|705266646374
4fb3|Jeremy Dudziak|tn|CFGE|67|656067736363
5b80|Aboubacar Konté|ml|FHE|67|825465716161
5653|Lin Liangming|cn|HJKI|66|866360662564
5mtx|Guilherme Ramos|pt|B|66|603346506573
43s8|Hou Sen|cn|A|65|656660646565
50a5|Béni Nkololo|fr|KJIH|65|735961643064
4r5o|Zhang Xizhe|cn|FLEG|64|516167675258
4vyn|Cao Yongjing|cn|ILHK|64|835956645573
4ml0|Uroš Spajić|rs|BD|62|464051636460
49m8|Wang Gang|cn|DBI|61|635354595875
5m2m|Bai Yang|cn|B|61|562636396076
5tie|Yue Tze-Nam|hk|DF|61|785150615463
4tc8|Li Lei|cn|CH|60|724458615569
5fyb|Han Jiaqi|cn|A|60|606156606060
5art|Wu Shaocong|cn|B|59|614754525961
5680|Yang Liyu|cn|KIL|58|545656604368
57kk|Abduhamit Abdugheni|cn|BDCI|58|714248565571
5t3i|Liu Shaoziyang|cn|A|58|615552606156
4vy9|Chi Zhongguo|cn|FE|55|445356575956
1kuv|Fan Shuangjie|cn|BE|54|552439475558
5bjh|He Yupeng|cn|DCE|54|513845515256
5nl3|Wang Yu|cn|EF|53|573847534959
5nq1|Jia Feifan|cn|DI|53|693950504661
5wbo|Abbas Nureli|cn|A|49|564948485650
>x91|Preston|en2
4w8q|Daniel Iversen|dk|A|73|747061777470
5nuc|Alfie Devine|gb-eng|GFHE|72|776771735466
51oo|Jordan Storey|gb-eng|B|71|523454577275
55kg|Lewis Gibson|gb-eng|B|71|593959627175
55pd|Callum Lang|gb-eng|GIK|71|797066724972
57wg|Ali McCann|gb-nir|FE|71|676067707176
5b1r|Léo Leroy|fr|EF|71|526071716571
5n3y|Milutin Osmajić|me|L|71|837255623779
4ltm|Andrew Hughes|gb-wls|BC|70|564262607078
4mdy|Liam Lindsay|gb-sct|B|70|383850517178
59lt|Harry Clarke|gb-eng|DI|70|785760656679
5o11|Thierry Small|gb-eng|CDIH|70|876064716277
57z7|Delano Burgzorg|sr|HILJ|69|816557733071
5nt9|Odel Offiah|gb-eng|BD|69|843353646873
5r91|Jusef Erabi|se|L|69|816749672678
4fgd|Brad Potts|gb-eng|DFIE|68|696566656377
4xko|Jordan Thompson|gb-nir|FEC|68|675969696368
515r|Andrija Vukčević|me|CH|68|835262636369
52ee|Pol Valentín|es|DI|68|843960696168
5nso|Andrew Moran|ie|GFIE|68|755967714557
48zx|Lee Nicholls|gb-eng|A|66|656758666565
1nr2|Max Wilson|gb-nir|GF|55|674952573551
>x92|FC St. Gallen|ch
4xfo|Lawrence Ati Zigi|gh|A|73|727066747273
4wf9|Lukas Görtler|de|FE|72|706975685977
5jog|Carlo Boukhalfa|de|GFE|72|716766746178
5ni9|Christian Witzig|ch|HFGJ|71|686570736169
54ec|Lukas Daschner|de|EFL|70|736967746369
5el3|Hugo Vandermersch|fr|DIK|70|704561636772
574v|Stephan Ambrosius|gh|B|68|643144526777
58ne|Jozo Stanić|hr|BDE|68|612859596876
59dg|Chima Okoroji|de|BHC|68|874162686871
5lqc|Aliou Baldé|gn|LJKH|67|906857723363
5p8w|Tom Gaal|de|B|67|533650586772
5x2a|Colin Kleine-Bekel|de|B|67|542842416973
5qe6|Andrin Hunziker|ch|L|66|636649602578
1l10|Behar Neziri|xk|EBF|65|685157606160
5j3v|Mihailo Stevanović|rs|FE|65|716062656172
1omh|Cyrill May|ch|B|64|642742466568
52g1|Kevin Csoboth|hu|HJK|64|845959622746
1iec|Corsin Konietzke|ch|EF|63|634460625871
5ypg|Malamine Efekele|fr|ILK|63|856254671957
1r5u|Diego Besio|ch|LG|62|686245592655
5egu|Betim Fazliji|xk|EBF|62|564156576265
54zm|Lukas Watkowiak|de|A|61|615960626163
1pu5|Enoch Owusu|it|HICD|57|795747572652
1n35|Pascal Büttiker|ch|B|56|472837365667
1r5y|Joel Ruiz|ch|B|56|572640415756
5scz|Bela Dumrath|de|A|56|585956555853
5zsm|Leon Frokaj|ch|EF|56|644553555160
1srv|Nevio Scherrer|ch|L|55|565640552048
1vl9|Mostafa Heydari|ir|B|55|552834385561
1sub|Yannick Bujard|ch|A|54|535656535351
>x93|Barcelona SC|lib
4yp8|José Contreras|ve|A|73|717070747173
5fel|Javier Báez|py|BDE|72|655565667371
4lxx|Darío Benedetto|ar|L|71|597368713365
5g66|Bryan Carabalí|ec|DCIH|70|794164696467
1iyz|Alex Rangel|ec|BDE|69|653148517071
4lz7|Héctor Villalba|py|ILHK|69|796964684463
5g4c|Gustavo Vallecilla|ec|BCE|69|673556646876
5gyp|Jonathan Perlaza|ec|HCJ|69|785862695060
1t2e|Matías Lugo|ar|FE|68|694966676469
5fdz|Jhonny Quiñónez|ec|EF|68|796264686473
5kjl|Luis Cano|ec|JIKH|68|826163695057
4k5n|Tomás Martínez|ar|FGEL|67|736468705154
5040|Joao Rojas|ec|HJG|67|756463684853
569q|Jefferson Intriago|ec|FE|67|685267686778
5fmp|Byron Castillo|ec|IDK|66|855461656063
5pa4|Marcos Mejía|ec|HJI|66|756262663958
5jdt|Sergio Núñez|uy|L|65|726649621854
5vcy|Walter Jhonnier Chalá|ec|B|65|722445506471
5kjo|Willian Vargas|ec|DC|64|784258635862
1m3z|Jandry Gómez|ec|IKG|63|764859613546
5wrl|Ronald Perlaza|ec|HCJ|62|775554644848
5lpb|Kleber Pinargote|ec|A|60|635959586359
>x94|Casa Pia AC|pt
4ytl|Jérémy Livolant|fr|KJGI|73|846967735669
5sdi|Patrick Gilmar Sequeira|cr|A|73|767269727671
4j8p|Cassiano|br|L|71|647054652676
5asa|Lawrence Ofori|gh|EF|71|746567746670
4lla|Sebastián Pérez|co|EF|70|636163696470
1kgb|João Goulart|pt|B|69|453145516881
4rnh|Rochinha|pt|HJ|69|746364734054
5fbu|Kaique Rocha|br|BDE|69|594253616777
5vf2|!André Gomes|pt|A|69|706777707064
1jrf|João Rego|pt|GIFK|68|656363744756
1plc|Ivan Mandić|hr|A|68|656768706569
5py1|Henrique Araújo|pt|L|68|676759622671
5l4u|Raúl Blanco|es|GLF|67|796261714843
5my2|David Sousa|br|B|67|543449556672
4r3q|André Geraldes|pt|DBE|66|694163656662
5gf0|Kélian Nsona|fr|HJI|66|815856692657
5i3m|Alassana Jatta|gm|L|65|736351623674
5oc9|Iyad Mohamed|km|EF|65|465059626667
1nk2|Korede Osundina|us|JKGH|64|796955622858
5aq4|Abdu Conté|pt|CHJ|64|674553666073
5jsd|Clau Mendes|gw|L|64|876259603559
1no9|Khaly|ao|B|63|563637496565
1q4p|Kevin Prieto|uy|IDK|63|715458635264
5ylq|Selvi Clua|es|EF|63|534657576267
1i8c|Daniel Azevedo|pt|A|62|616556626163
1sn6|Pedro Rosas|pt|CH|62|584049596263
1v89|Gabi Pereira|pt|FE|60|544761555968
1to6|Abdu Dafé|gw|FE|57|685358625049
>x95|CD Leganés|es2
4ywg|Álvaro Tejero|es|DCFI|73|766673726667
494j|Dani Rodríguez|es|HGFJ|72|676873716059
5nak|Yassine Kechta|ma|FG|72|566072746363
401k|Raúl Fernández|es|A|71|717367717173
4xxx|Amadou Diawara|gn|EFB|71|595765717174
5gle|Atienza|es|FE|71|506262666776
5n2y|Ismaël Gharbi|tn|HGJF|71|716467774154
4izt|Rubén Peña|es|DIK|70|696768706765
58ob|Javi Hernández|es|CBE|70|685666666771
5kom|Alex Millán|es|L|70|746960683575
5p1p|Zico Buurmeester|nl|FEG|70|646367716469
5vp2|Lalo Aguilar|es|BDE|70|653249567177
4vjo|Melero|es|FGE|68|377171636566
557z|Patrick Soko|cm|LJKH|68|896762683477
55fb|Luca Zidane|dz|A|68|646367736464
5ek2|Franquesa|es|CHJ|68|715263666362
5vsm|Marvel|es|BCE|68|743455516385
47yf|Ignasi Miquel|es|B|67|363555556670
59y1|Roberto López|es|GFIE|67|446970684856
5jks|Rubén Pulido|es|B|67|613752616670
5nvo|Naim García|es|HICD|67|786163674343
1k1m|Benjamin Pauwels|be|JKHI|64|825558672658
1sl8|Unax del Cura|es|LGF|64|596461654663
1pq7|Andrés Campos|es|IHGK|63|706161633259
1rsi|Marcos Leiva|es|DFEI|63|635261615966
1utq|Alfred Gøthler|dk|LKJ|62|686358654651
1s3f|Gift Siame|zm|GFI|58|635956583953
>x96|Gangwon FC|kr
4zsq|Kim Dae Won|kr|HJIK|73|906968723072
5lhk|Lee Gi Hyuk|kr|BFIE|73|825664707279
5x2k|Marko Tući|me|B|71|703646516883
5h58|Seo Min Woo|kr|FEB|70|615862666679
4k87|Park Chung Hyo|kr|A|69|706772717066
53rx|Mo Jae Hyeon|kr|IFKE|69|856359702265
1siz|Abdallah Khalaihal|il|L|68|657247612364
53pl|Lee You Hyeon|kr|FEDB|68|835663686276
5grx|Jesse Sekidika|ng|HIJ|67|896058704557
5w90|Kang Joon Hyuck|kr|DCF|67|853353626262
59st|Kim Dong Hyun|kr|FEB|65|614960656078
5hgt|Goh Young Jun|kr|GLF|65|845460713456
5kx8|Park Sang Hyuk|kr|LJGH|65|686145602170
1iv3|Shin Min Ha|kr|B|64|602536416570
5vg3|Lee Seung Won|kr|FLEG|64|806164664657
5ufa|Karim Mammar|se|BCH|62|774850556070
49qc|Hong Chul|kr|CHEJ|61|635161655867
4yxy|Kim Gun Hee|kr|LKGI|61|745850623672
59su|Choi Byeong Chan|kr|LDG|60|735153655166
5lfi|Kang Yoon Gu|kr|IGLK|60|684958613560
1mto|Lee Ji Ho|kr|HILJ|58|735448592060
5vg9|Kim Do Hyun|kr|KLDI|58|874750562952
5fda|Park Ho Young|kr|B|56|442732375471
1iv5|Kim Yu Seong|kr|A|51|504850525053
5vib|Cho Min Kyu|kr|A|51|565049535648
1mrk|Jung Seung Bin|kr|B|50|432427324962
1spu|Lee Hyo Bin|kr|D|50|652829445052
1spv|Jo Won Woo|kr|L|50|514836462660
1kny|Jin Jun Seo|kr|HJ|49|635038522252
1pvg|Hong Jin Hyuk|kr|A|49|495149494950
1spz|Lee Yong Jae|kr|GF|49|593453463439
1mtn|Kim Tae Hwan|kr|FE|48|633745494050
1ns1|Kim Jung Hoon|kr|A|48|494849474949
1spw|Yeo Jun Yeop|kr|FE|48|654250483465
1sq0|Choi Ji nam|kr|L|48|604837501645
1trf|Ko Eun Seok|kr|EBF|48|553445444454
1spx|Lee Jeong Hyun|kr|B|47|552228324954
1spy|Kim Eo Jin|kr|GF|47|654146443642
>x97|1. FC Magdeburg|de2
506o|Barış Atik|tr|JGHF|73|737071774457
588d|Mateusz Żukowski|pl|LIHK|72|787563725068
5dmr|Alexander Nollenberger|de|HCKJ|70|896363705367
4we7|Dominik Reimann|de|A|68|666673736664
4yih|Emmanuel Iyoha|de|HCID|68|696363716473
554o|Tobias Müller|de|B|68|593149586873
57gu|Paul Jaeckel|de|B|68|663353526868
5ajz|Lubambo Musonda|zm|ICGD|68|846261705863
5ege|Herbert Bockhorn|ug|DIK|68|746163676467
5nvb|Falko Michel|de|EFHJ|68|675663676673
54xe|Torben Müsel|de|FEG|67|686365685670
588y|Moritz-Broni Kwarteng|de|KGIL|67|736462723649
5muh|Anselmo García MacNulty|ie|BC|67|673556606575
5n91|Roko Šimić|hr|L|67|636862693071
5rsy|Daniel Heber|de|B|67|754252556773
1kb2|Luka Hyryläinen|fi|EF|66|554360646274
5ezq|Richmond Tachie|de|LIKG|66|806559702864
1kjy|Pierre Nadjombe|tg|DIK|65|724652676261
1ng2|Tony Reitz|de|EF|64|594958606270
1ixx|Yoon Do Young|kr|IFKG|63|785755673448
5nv4|Noah Kruth|de|A|62|656464636563
1oab|Magnus Baars|de|JKHI|61|686052652753
5o7d|Eldin Džogović|lu|DB|61|672854605762
1v6s|Kevin Manthey|de|L|60|616438552661
54e6|Tarek Chahed|de|D|60|685755625561
5xy9|Robert Kampa|de|A|57|575754575756
1pvn|Lee Chung Hyun|kr|L|53|625244552048
>x98|Cienciano|sud
50p0|Alejandro Hohberg|pe|JKGH|73|686976763363
56cb|Carlos Garcés|ec|L|71|627252663277
5gby|Cristian Souza|uy|KJHI|70|886461702752
4z2b|Neri Bandiera|ar|JLGH|69|706467714748
5gjj|Claudio Nuñez|py|BDE|69|634153627069
5fp8|Italo Espinoza|pe|A|67|666058746666
5ft8|Gerson Barreto|pe|FE|67|646868676076
1my9|Ademar Robles|pe|FE|66|666567685457
5kbf|Carlos Cabello|pe|DI|66|755159636253
5pev|Gonzalo Falcón|uy|A|66|656464666565
5vau|Marcos Martinich|ar|C|66|792658636464
1pfh|Henry Caparó|pe|EF|65|614558636164
5l43|Matías Succar|pe|L|65|746354622166
5jq5|Didier La Torre|pe|HKIJ|64|755759663655
52ax|Ray Sandoval|pe|JKIH|63|706359652355
5j8r|Sebastián Cavero|pe|CHJ|63|766055685549
5z39|Gonzalo Aguirre|pe|FE|63|655060635962
>BSC||de2
513r|*Josip Brekalo|hr|HJGF|73|737172773855
4r7h|Paul Seguin|de|EF|71|526172696773
4x6w|Mads Pedersen|dk|CDHI|70|725265716664
56bm|Jón Dagur Þorsteinsson|is|JH|70|806465733973
5i4s|Márton Dárdai|hu|B|70|683668627073
5o5p|Linus Gechter|de|BD|70|643456526978
520r|Deyovaisio Zeefuik|nl|CDBE|69|834159646378
5kfc|Luca Schuler|de|L|69|836645633277
1kfh|Niklas Kolbe|de|BCE|68|742542456775
1pur|Farid Alfa-Ruprecht|de|IHKJ|68|906159693553
5494|Leon Jensen|de|FEB|68|646265706158
4ksl|Marius Gersbeck|de|A|67|677054676764
511j|Sebastian Grønning|dk|L|67|666554653274
57ha|Kevin Sessa|de|FEIK|67|786365736156
5r7c|Julian Eitschberger|de|DI|67|775063676263
5vzj|Pascal Klemens|de|EB|67|683757616871
5x8k|Gustav Christensen|dk|HIDC|65|776157682651
5y6s|Konstantin Heide|de|A|63|676058676761
1m18|Boris Mamuzah Lum|de|EF|62|714056656152
1kzz|Selim Telib|eg|FE|60|614857615658
5v8y|Tim Goller|de|A|60|606255586063
1ubg|Soufian Gouram|ee|FE|58|554857624960
1os7|Niklas Hildebrandt|de|L|57|575742552464
1w9m|Kian Todorovic|tr|FE|57|675359585154
1w87|Jerome Diallo|de|B|56|624046455756
1w9l|Mayson Grothe|de|CH|56|694451515354
>x99|Qingdao W. Coast|cn
52z3|Davidson|br|HJ|73|807267754179
51qw|Samir Memišević|ba|BE|72|595257636986
5bys|Abdul-Aziz Yakubu|gh|L|71|837056682272
5jmz|Nélson da Luz|ao|IK|71|826861743472
50qa|Bruno Viana|br|B|68|664154556775
1nut|Li Hao|cn|A|65|636159676363
567r|Zhang Xiuwei|cn|GFE|62|735160645859
4nk8|Peng Xinli|cn|FHGJ|61|716061636064
4vwi|Wang Peng|cn|B|60|625252575773
50b5|Liu Shibo|cn|A|58|605453616054
5234|Nan Song|cn|IFDE|58|614955584054
5m3t|He Longhai|cn|CD|58|734951615156
4r9w|Sun Jie|cn|B|57|334249515857
4rj6|Ding Haifeng|cn|CH|57|665159595258
5rkz|Asqer Afrden|cn|HILC|57|804943612560
3wqx|Zhang Chengdong|cn|BDE|56|344956555750
4t9c|Zhao Honglue|cn|CHJ|55|363553605749
4rmq|Dong Yu|cn|D|54|535451585164
5rnf|Meng Jingchao|cn|FE|54|734150534661
1tqe|Barak Braunshtain|hk|FEG|53|604353534553
5zpa|Dong Hang|cn|A|53|565357545651
1o4e|Zhang Boxuan|cn|L|48|524936441937
>x9a|West Brom|en2
53ld|Felix Horn Myhre|no|FE|73|726772746872
5415|Mikey Johnston|ie|HIJK|72|866964762948
4zxt|Chris Mepham|gb-wls|B|71|463754597272
50mf|Callum Styles|hu|CH|71|686267716666
55we|Nat Phillips|gb-eng|B|71|483050517076
5r9y|Isaac Price|gb-nir|GHIF|71|666769706470
1ils|Rabby Nzingoula|fr|EF|70|684956667074
4qdj|Max O'Leary|ie|A|70|706868727069
4tff|Krystian Bielik|pl|BEF|70|524562606977
52d4|Jayson Molumby|ie|EF|70|585465686466
5e21|Ousmane Diakité|ml|EF|69|685763636678
5fk1|Aune Selland Heggebø|no|L|69|686955682578
5he8|George Campbell|us|BD|69|763445626778
4d7r|Conor Townsend|gb-eng|CH|68|644664676863
5wf4|Nolan Galves|fr|DI|68|793765606268
1por|Barney Stewart|gb-sct|L|67|626654603266
4dsm|Matt Ingram|gb-eng|A|67|686566696866
5yov|Jimmy-Jay Morgan|gb-eng|GLF|65|776358662160
1ioc|Tammer Bany|jo|GLF|63|696356642460
1msr|Ollie Bostock|gb-wls|GHIF|60|705557624148
5z9y|Harry Whitwell|gb-eng|FE|58|645357605458
1qdw|Alex Williams|gb-wls|DEF|56|633951555253
1qpy|Joe Wallis|nz|A|55|555454555554
>x9b|Queens Park Rangers|en2
540q|Ilias Chair|ma|HGJF|73|776671763250
57o7|Nicolas Madsen|dk|EFG|73|576874726871
4kuu|Glen Kamara|fi|EF|72|735768756870
51g4|Jimmy Dunne|ie|BD|72|614663657280
571u|Tariq Lamptey|gh|DI|72|824465756844
5i67|Dennis Cirkin|lv|C|72|745667696962
5m7s|Jonathan Varane|fr|EF|72|635065697079
4y2e|Jake Clarke-Salter|gb-eng|B|70|603353507173
5ep6|Rumarn Burrell|jm|L|70|916954672166
5h7u|Koki Saito|jp|HJ|70|786365742451
5j7b|Ronnie Edwards|gb-eng|BDE|70|693555637174
5zxt|Richard Kone|ci|LG|70|816955684079
1ng4|Calum Ward|gb-eng|A|69|686767676870
560j|Paul Smyth|gb-nir|HIJK|69|916161714054
5dp0|Kwame Poku|gh|IK|69|866363724449
5eas|Boy Kemper|nl|CBH|69|643958646674
5osk|Harvey Vale|ie|IHGK|69|756567695758
5van|Pierce Charles|gb-nir|A|69|686675686866
5aca|Karamoko Dembélé|gb-eng|IK|68|806364724342
5o1h|Amadou Mbengue|sn|DB|68|853753586675
5wf5|Liam Morrison|gb-sct|B|68|513148556868
1lxx|Kieran Morgan|gb-eng|FGE|66|676065675862
5y8q|Rayan Kolli|dz|L|65|776559672652
5zp3|Kealey Adamson|au|DIFK|64|734556615970
5idt|Ziyad Larkeche|fr|CH|63|774256635856
5mdu|Alfie Lloyd|gb-eng|LHJ|63|826045631767
5xoj|Justin Obikwu|tt|L|61|835946583170
5umd|Isak Alemayehu|se|FGE|60|685557674853
>x9c|FC Anyang|kr
55eg|Matheus Oliveira|br|GLFE|73|777172734766
1sxv|Airton Moisés|br|KJHI|70|926354712555
4jyd|Danny Bakker|nl|BE|70|635462637072
4k6i|Kwon Kyung Won|kr|B|69|644162616779
4z6w|Kim Jung Hyun|kr|EFB|68|675560656574
4vrj|Lee Tae Hee|kr|DIK|67|744056616366
4k6g|Lee Chang Yong|kr|B|66|563251576675
5eye|Kim Jeong hoon|kr|A|66|666459666664
4juj|Kim Young Chan|kr|B|65|652945546374
4rr4|Kim Dong Jin|kr|CBH|65|692445556273
5gy5|Choi Geon Ju|kr|KHLI|64|885650652261
49qz|Kim Da Sol|kr|A|63|616261666162
5435|Kang Ji Hoon|kr|DCIF|63|755552625764
1j4v|Chae Hyun Woo|kr|IHFD|62|775655633660
1j9y|Kim Woon|kr|L|62|566245582061
5i53|Lee Jin Yong|kr|FE|62|594859626070
555m|Ivan Jukić|ba|HJI|61|745655622953
1j9z|Han Ka Ram|kr|EF|60|625156575561
1spp|Herculano|br|L|60|885939531965
49ov|Kim Bo Kyung|kr|FGH|59|425762624956
444r|Jeong Jun Yeon|kr|BD|58|713956615868
4w28|Joo Hyeon Woo|kr|DCIH|58|725356594860
5o71|Branislav Knežević|rs|FE|57|595452595053
5v9z|Moon Seong Woo|kr|FHGJ|57|814650575259
1jbd|Park Jeong Hoon|kr|JH|55|694944562254
5erw|Kim Tae Hun|kr|A|54|575453595752
1spr|Kim kang|kr|IK|53|644647552540
1mxo|Kim Ji Hoon|kr|B|52|542336375261
5va0|Kim Sung Dong|kr|A|52|514957565150
1spq|Kim Jae Hyeon|kr|C|50|632630454951
1mxn|Jang Jung Woo|kr|FE|48|543345484150
1spm|Kang Ji Wan|kr|B|48|602333385053
1sps|Oh Hyung Jun|kr|L|47|604738441748
>x9d|Club Puebla|mx
58v8|Kevin Velasco|co|KJIH|73|857068745959
598o|Juan Pablo Vargas|cr|B|72|422649527178
58ws|Daniel Gutiérrez|mx|A|71|687167726870
5a8j|Facundo Almada|ar|B|70|703949577171
5kff|Emiliano Gómez|uy|LJGH|70|756963702468
5ktw|Luifer Hernández|ve|LJ|69|647150682559
1off|Mathías Tomás|uy|IK|68|695663703459
1u97|José Pachuca|mx|B|68|674351556874
1u98|Fernando Monárrez|mx|CH|68|683858636863
1u99|Eduardo Navarro|mx|B|67|693445546965
5nki|Alejandro Organista|mx|FGE|67|675969685845
5qs3|Ignacio Maestro Puch|ar|LKI|67|816652652365
5r9v|Iker Moreno|mx|DI|66|685064666359
4yf3|Brayan Garnica|mx|IK|65|795960673349
53mi|Jair Díaz|mx|CB|64|673253596270
1u96|Carlos Baltazar|mx|JGHF|63|596163653756
1u9b|Alonso Ramírez|mx|EF|63|594757576262
1mw7|Sergio Sanabria|py|EF|62|644655575672
4edv|Iván Rodríguez|mx|A|62|665455686662
5o99|Alberto Herrera|mx|EF|61|514255575961
5kae|Eduardo Mustre|mx|L|60|446248572058
5mwm|Raúl Castillo|mx|FGE|60|564660625661
1udl|Álvaro de la Rosa|mx|DE|57|633247445757
1wkt|Yael Ortega|mx|A|55|575156625755
>x9e|Royal Antwerp FC|be
5dth|Thibo Somers|be|IGKF|73|816965715580
56qb|Daam Foulon|be|HC|72|725870736573
5x75|Rein Van Helden|be|BD|71|592962597077
5i9c|Christopher Scott|de|GHF|70|706764722859
4gm7|Michael Frey|ch|L|69|606961594185
5hon|Anthony Valencia|ec|IGK|69|826461755251
1q6s|Yuto Tsunashima|jp|BE|68|644351506967
593w|Maxime Busi|be|DF|68|614962666573
5sz0|Ibrahim Salah|ma|ILHK|68|726760703068
46ih|Geoffry Hairemans|be|GKIF|66|336873665069
417u|Yannick Thoelen|be|A|64|646462616464
1iql|Youssef Hamdaoui|ma|GF|63|755360684033
1unm|Carlos Mejia|ec|KI|63|845457693359
5gsf|Taishi Brandon Nozawa|jp|A|63|666261626661
1lui|Semm Renders|be|DI|62|733055645854
1pb6|Mukhammadali Urinboev|uz|KGJI|62|576862663150
1lc9|Farouck Adekami|ci|GLHF|61|755156653953
1twx|Jules Ahoka|cd|EF|61|663550576163
1lg2|Andreas Verstraeten|be|BEF|59|723757595962
1t3o|Luca Schelfhout|be|B|59|494044436060
1v9z|Koki Ando|jp|JH|59|735553652437
1tsh|Jeff Godelaine|be|L|58|566141532063
1udb|Modibo Fofana|ci|FIED|58|694957675050
5yxm|Niels Devalckeneer|be|A|58|595756605954
5zew|Eran Tuypens|be|CB|58|743752535556
1ldw|Gerard Vandeplas|be|L|57|665843581953
1va0|Luis Narh|gh|L|57|675736532264
1t3p|Louie Van Gelder|be|FE|56|654653605369
1nwa|Gabriel Jesus David|ng|L|55|635339492566
1rdk|Xander Dierckx|be|FGE|55|564949574851
1vh5|Aaron Ibrahim|be|C|55|763248574859
>x9f|CFR 1907 Cluj|ro
5dus|Andrei Cordea|ro|KI|73|927168713771
1kn2|Meriton Korenica|xk|JGKH|72|806971725363
1k41|Simão Rocha|pt|CDF|67|764964626271
1pae|Lorenzo Biliboc|ro|JKHI|67|796560672859
54vw|Stefan Dražić|rs|L|67|616758662769
5rxr|Renato Pantalon|hr|B|67|513240426677
43f6|Mário Camora|ro|CH|66|465866606764
58dv|Adrian Păun|ro|GFE|66|716566684167
5bt7|Alin Fică|ro|FE|66|685966656167
5vfb|Francisco Barrios|uy|EF|66|655463596668
57nu|Aly Abeid|mr|CDBE|65|724255626267
57t2|Christopher Braun|de|DCIH|64|734457605875
5yrh|Andres Sfait|ro|JHL|64|735463664056
1llv|Viktor Kun|ro|DI|63|675463635865
51qy|Anton Krešić|hr|B|63|523840416173
5bp7|Ovidiu Perianu|ro|EF|62|755357635972
5dpt|Octavian Vâlceanu|ro|A|62|616159636161
1vbu|Nicolae Sula|md|L|59|655845583162
1ne5|Răzvan Gligor|ro|GF|56|655253584548
5t8c|Rareș Gal|ro|A|55|535654635352
>x9g|FC Groningen|nl
5h44|Jacob Ondrejka|se|JH|73|757271734651
5mbw|Thijmen Blokzijl|nl|B|72|613257597273
5dlw|Etienne Vaessen|sr|A|71|716970747170
5yod|Márk Csinger|hu|BD|69|712748506970
5j1h|Marco Rente|de|DBE|68|833153536779
5tto|Thom van Bergen|nl|LG|68|776356704674
5unk|Jorg Schreuders|nl|HIDJ|68|726362676069
5wib|Tygo Land|nl|FEG|68|695371755344
524l|Pelle Clement|nl|FE|67|656170675962
5lqp|Brynjólfur Willumsson|is|L|67|556956653872
5mby|Tika de Jonge|nl|FE|67|605867686363
5wb5|Malcolm Jeng|se|B|67|683254606770
1mim|David van der Werff|nl|IHGK|66|615868674662
4t38|Oskar Zawada|pl|L|66|636555583869
1jsb|Wouter Prins|nl|C|64|702952616161
1pl2|Tyrique Mercera|cw|DI|64|834455625863
1ld7|Nils Eggens|nl|L|63|686350572566
5y1v|Travis Hernes|no|FHE|63|665560665561
5wfz|Lovro Štubljar|si|A|62|636162646361
5gra|Noam Emeran|rw|HIJK|61|755758633153
5p1v|Rijk Janse|nl|A|59|605556586058
1o12|Elvis van der Laan|se|B|58|542440535861
1s9b|Ryan Metu|nl|HJ|57|714953632736
>x9h|FC Luzern|ch
5iac|Matteo Di Giusto|ch|GHLF|73|837168763155
4j59|Leonardo Bertone|ch|EF|72|677071706674
57wy|Karlo Letica|hr|A|71|716665717173
4y9r|Pius Dorn|de|DFIE|69|826666685969
516p|Stefan Knežević|ch|B|68|373750626876
1ku1|Bung Meng Freimann|ch|BCE|67|782755616766
54qw|Adrian Grbić|at|L|67|656953653172
5w9e|Lars Villiger|ch|L|67|726854633872
5uqv|Andrejs Cigaņiks|lv|CHJ|66|695261636063
1pu2|Lucas Ferreira|pt|GIFK|65|675960664260
1qx4|Oscar Kabwit|cd|LIFG|65|776652693659
5ikg|Tyron Owusu|ch|FEHJ|65|704862686176
1muf|Rúben Dantas Fernandes|ch|CHEJ|64|695356606059
1ozk|Aurelio Oehlers|nl|IJHK|64|825951692757
5ama|Jesper Löfgren|se|B|64|343043566271
5uhf|Simon Simoni|al|A|64|685958666864
5x3g|Loïc Lüthi|ch|B|64|563247506373
5zqn|Levin Winkler|ch|FE|64|645662636262
1lg5|Daniel Mikołajewski|pl|L|62|566351622755
1mda|Ronaldo Dantas Fernandes|ch|GFH|62|835156642943
1o1p|Bung Hua Freimann|ch|DB|61|702750575752
1l2o|Tim Hottiger|ch|A|56|595058585956
1pzy|Sandro Wyss|ch|LG|56|765740552244
5t1r|Nando Toggenburger|ch|L|56|545837562149
1rta|Erblin Sadikaj|ch|B|55|492838435557
5jzz|Raphael Radtke|ch|A|55|605748566053
5zgp|Sascha Meyer|ch|LG|55|595252553561
1pu3|Mio Zimmermann|ch|FE|53|603951554463
1vyu|Jérôme Bieler|ch|A|51|564845485651
1jfj|Demir Xhemalija|ch|EF|50|613244524655
>x9i|sc Heerenveen|nl
5jy3|Jacob Trenskow|dk|KI|73|757069754851
5o1w|Ringo Meerveld|nl|GHFJ|73|806769775164
5f7r|Vasilios Zagaritis|gr|CH|70|834661676468
5mf2|Dirk Proper|nl|EF|70|545665746660
1ig9|Marcus Linday|se|EF|69|605962676477
5y94|Oliver Braude|no|DI|69|794666686170
1p2z|Maas Willemsen|nl|B|68|593451576875
5mgt|Luuk Brouwers|nl|EGF|68|636566676275
5vbu|Bernt Klaverboer|nl|A|68|696367696967
1k8t|Levi Smans|nl|GF|67|696263694357
4odg|Andries Noppert|nl|A|67|686465666867
53hr|Dylan Vente|sr|L|67|736754642657
5grr|Maxence Rivera|fr|JH|67|836161693756
1n7u|Hristiyan Petrov|bg|BC|66|633449456965
5e96|Sam Kersten|nl|B|66|764548476377
5hrn|Luca Oyen|be|JH|66|756064703951
1oh5|Lanroy Machine|fr|L|65|736449662566
5rnk|Nikolai Hopland|no|B|65|634250576570
5y9z|Mats Egbring|nl|D|61|573556575963
5zrg|Darling Bladi|fr|C|60|602653635753
5zaa|Nolhan Courtens|cd|GFL|58|714257653939
1rlj|Kirayno Schaken|nl|KJIH|57|864752622838
>x9j|LDU Quito|lib
5kjk|Gonzalo Valle|ec|A|73|737170747373
5oy2|Ricardo Adé|ht|B|73|693658587278
5fgq|Leonel Quiñonez|ec|CBHE|72|726370676871
4m7x|Deyverson|br|L|71|717055694174
5fgv|Janner Corozo|ec|IKL|71|846565715164
1i5t|Alejandro Tobar|ec|FHGE|70|686870715266
4lx8|Fernando Cornejo|cl|FEG|70|686370696571
5djr|Jesús Pretell|pe|EFBG|70|695066686769
5feq|Rodney Redes|py|KIL|70|836564714561
5fhc|Luis Segovia|ec|BC|70|714253566975
5gu2|José Carabalí|ec|CHJ|70|875663696266
5khm|Gabriel Villamíl|bo|FGE|70|726866705861
4yny|José Quintero|ec|DIK|69|826063676570
55ww|Michael Estrada|ec|L|69|766351662477
49mn|Alexander Domínguez|ec|A|68|657068666568
5g4d|Richard Mina|ec|B|68|663752536676
5g5a|Alexander Alvarado|ec|HFJG|68|786466686163
5ves|Yerlin Quiñónez|ec|HIJK|67|836456683561
5srx|Josué Cuero|ec|DIBK|63|793853625755
1mk8|Juan Rodríguez|ec|EF|62|695559635853
5o8v|Sebastián González|ec|FHEJ|62|696060645761
1ud7|Patrick Ortiz|ec|B|61|593047576162
1p6z|Ederson Castillo|ec|EF|60|664156615554
5vz1|Alexis Villa|ec|A|60|605962596058
1ud8|Edison Gomez|ec|FE|59|655060605358
1voi|Ruddy Mina|ec|L|58|695543522867
>x9k|SV Elversberg|de
5lbx|Lukas Petkov|bg|IK|73|827068725664
5xh0|Noel Futkeu|de|L|73|747253722970
1kfj|Luca Sirch|de|BE|72|704665637373
5rsl|Nicolas Kristof|at|A|72|727271737271
5a1p|Łukasz Poręba|pl|EF|71|675364676872
5dx4|Maximilian Rohr|de|B|71|555364617076
5mm7|Lukas Pinckert|de|B|71|754157616978
5mwy|Tom Zimmerschied|de|HJ|71|766167713962
1i1h|Francis Onyeka|de|GLF|70|676964724858
5lyp|Lasse Günther|de|CH|70|856263696366
4mzk|Jan Gyamerah|gh|DIK|69|804858656470
4wuo|Florian Le Joncour|fr|B|69|583842417076
517w|Amara Condé|gn|EF|69|615967716468
5rhw|Maurice Krattenmacher|de|GLFE|68|746461734557
5sre|Felix Keidel|de|CDHI|68|744869696262
1kbu|Frederik Schmahl|de|FE|67|635967685767
1kdd|Cole Campbell|us|IK|67|825759712642
1mqt|David Mokwa|fr|L|67|686749652858
544n|Luca Schnellbacher|de|L|67|656653674171
5muq|Jason Ceka|de|IK|67|696262723448
5wj0|Noah Darvich|de|IGKL|67|766360733458
58g9|Luca Pfeiffer|de|LGF|66|346650593378
5ah6|Nicholas Mickelson|th|CDHI|66|723352626170
540p|Tim Boss|de|A|64|676260646762
1kbw|Filimon Gerezgiher|de|IHLK|63|755858653661
1s0r|Raif Adam|de|IHGK|62|715956653147
42jh|Frank Lehmann|de|A|61|636265606357
1v4m|Elias Etringer|de|A|60|615859616160
5zfw|Luis Seifert|de|B|58|563242466057
>x9l|Al Kholood|sa
5lg0|Ramiro Enrique|ar|LJH|73|807461742766
5nct|Edgaras Utkus|lt|BDE|73|513760597377
57b1|John Buckley|gb-eng|FE|72|736170746466
56de|Shaquille Pinas|sr|BCH|71|766468687176
5occ|Kortajarena|es|HGFJ|70|746966696678
5qi0|Seydouba Cissé|gn|FEB|70|816764696974
1ler|Coba da Costa|es|JHKI|69|786465703243
1ucc|Julien Domingues|fr|L|66|636749623061
1k4j|Mohammed Sawaan|sa|HILC|64|835656643950
5wmr|Abdulaziz Al Olewah|sa|IHKJ|64|875754663350
4zpk|Abdulrahman Al Dawsari|sa|FE|61|704358645669
575q|Ramzi Solan|sa|DIK|61|844951635263
1k4l|Sultan Al Shehri|sa|CH|59|764347565367
1ntq|Guga|br|L|58|695751593555
1jfv|Hamed Al Shanqity|sa|A|57|635355576354
5y3n|Yaseen Al Zubaidi|sa|IHKJ|56|704450572839
1s63|Mansour Camara|gn|B|55|582437405562
1r68|Odai Abdulghani|sa|D|52|653144524847
1s50|Ibrahim Barabaa|sa|EF|52|583345535058
1s5c|Abdullah Al Ajian|sa|L|51|664941512859
1l55|Abdulmalek Al Harbi|sa|JH|50|704043522748
1n8j|Muhannad Al Yahya|sa|A|50|544549545453
>x9m|FC Alverca|pt
5mhc|Chiquinho|pt|HJKI|73|826768753458
4xk5|Jhonatan|br|A|72|737171727371
1qr3|Figueiredo|br|KJGI|71|737067733762
49zt|Sergi Gómez|es|B|71|564660587170
1ij3|Chissumba|pt|CHJ|70|814466716371
5yjt|Bastien Meupiyou|fr|B|69|543350596971
1qbt|Matheus Mendes|br|A|68|696763696964
502l|Stéphane Diarra|ci|IHKJ|67|725864704145
5g6c|Nabil Touaizi|ma|ID|67|776056713863
1pjv|Rayan Lucas|br|EF|66|714560646369
57t5|André Vidigal|ao|HLJG|66|826258682857
5ejt|Marco Essimi|cm|IHKJ|66|796158673056
5tac|Noah Raveyre|fr|A|66|646669666464
5vcu|Vivaldo Semedo|pt|L|66|766448613271
1jjh|Diogo Spencer|pt|DIK|65|755065705553
1q6u|Julián Martinez|hn|B|65|613146606759
1pnp|Cédric Nuozzi|be|JKHI|64|726257653047
1i3x|Yaya Bojang|gm|B|63|853247555973
1ksw|Mofe Jemide|gb-eng|B|63|683255576170
1q7l|Toni Tamarit|es|DIK|63|835557645562
1s7k|Vasco Moreira|pt|FE|63|665761636054
5g5y|Sabit Abdulai|gh|FE|63|515461606259
5jwb|André Paulo|pt|A|63|636162646363
1ljb|Isaac James|ng|CH|62|644250625868
1w5m|Ian Luccas|br|EF|62|604558625857
5z4c|Steven Baseya|fr|B|62|482636496457
1pno|Davy Gui|ci|FE|61|575056595773
1v9t|Samy Merheg|co|L|60|605950612057
1pns|Ikker Julian|be|C|58|703340585359
1pqu|Abderrahmane Soumare|mr|EF|58|534051576152
>x9n|D.C. United|us
5n2k|Tai Baribo|il|L|73|737455702872
437g|Sean Johnson|us|A|72|726970737273
5bvm|Louis Munteanu|ro|LG|72|827265733074
50i3|Kye Rowles|au|B|71|642446487179
5hp3|Matti Peltola|fi|EF|71|643459616984
1jhm|João Peglow|br|HJIK|69|736564704358
4ybo|Silvan Hefti|ch|DIFK|69|724962656675
4zzw|Andre Dozzell|gb-eng|EF|69|686167706367
56ym|Brandon Servania|us|EF|68|665062666574
5pv9|Lucas Bartlett|us|B|68|522641456684
5gmx|Keisuke Kurokawa|jp|CH|67|723558606071
5axv|Sean Nealis|us|B|66|583239496576
5wxy|Nathan Ordaz|sv|LJKG|66|706548682160
57uw|Jared Stroud|us|IKGF|65|675663635467
5rbh|Jackson Hopkins|us|FILE|65|655559674777
5k1d|Caden Clark|us|GHJF|64|636162665061
1juf|Hosei Kijima|jp|GEHF|61|605457625059
4uzm|Alex Bono|us|A|61|605860616059
5zvv|Garrison Tubbs|us|B|59|512431336165
1s9s|Nikola Markovic|ca|DFE|58|513352495665
5v2p|Gabriel Segal|us|L|56|585740543062
1ocb|Gavin Turner|us|GF|54|654350583140
1vuh|Grant Leveille|us|A|53|505455545050
>FCK||de2
5n73|Naatan Skyttä|fi|GFE|73|696572755753
5n95|Paul Joly|fr|DI|72|613460587372
4snf|*Marlon Ritter|de|GFE|71|696970746568
5349|Mërgim Berisha|de|L|71|697170703769
58ld|Julian Krahl|de|A|71|757065737570
5rsr|Semih Sahin|de|EF|71|625768686764
1kfl|Mika Haas|de|CHJ|70|835062666562
516z|Jacob Rasmussen|dk|B|70|533961626980
5e05|Fabian Kunze|de|EF|70|594056587179
5ter|Ivan Prtajin|hr|L|70|647154642975
5do1|Maxwell Gyamfi|de|B|69|843855576878
5i2p|Jan Elvedi|ch|B|69|733557576878
1ntx|Ibrahim Kanaté|ml|JH|68|826360692956
57du|Simon Asta|de|ID|68|843664696071
1kfk|Leon Robinson|de|BEF|67|613259546866
5f3i|Erencan Yardımcı|tr|L|67|856251652873
4xet|Erik Wekesser|de|CHEJ|65|746261656172
5st5|Alex Murphy|ie|CBH|65|664154606570
1ois|Kelven Frees|de|B|63|432341386073
1pix|Enis Kamga|de|A|62|606460646064
1u01|David Schramm|de|EBF|61|603649566165
1v3s|Thierry Tazemeta|at|KLI|61|726153613065
1oir|Yannick Onohiol|de|A|59|576364605756
1r9i|Dion Hofmeister|de|EFB|58|634753575553
1rt6|Owen Gibs|de|GF|58|675359554256
1rt8|Erik Müller|de|FKGE|57|745553604362
1tzy|Ben Jungfleisch|de|IDHK|57|683955595245
1v6w|Kian Scheer|de|L|56|605738521951
>x9o|Gençlerbirliği|tr
5rgk|Tiago Gouveia|pt|KJHI|73|816867754456
4hhl|Kévin Rodrigues|pt|CHJ|72|727273716766
4x8n|Dimitrios Goutas|gr|B|71|404548537277
50th|İrfan Can Eğribayat|tr|A|71|717073717170
5aei|Sékou Koïta|ml|LGIF|71|927168753571
5bv9|Cheikh Niasse|sn|EF|70|504660697065
4nam|Salih Uçan|tr|FEB|69|536873696562
4y3s|Pedro Pereira|pt|DBIK|69|705765676670
4x6t|Gökhan Akkan|tr|A|68|686666706868
59ku|Adama Traoré|ml|IHLK|68|846860692661
5tis|Žan Žužek|si|B|67|723347516868
5zzs|Thalisson Kelven|br|CBE|67|662553536771
50wp|Oghenekaro Etebo|ng|EF|66|716464706571
5l7u|Franco Tongya|it|FHGJ|66|715766675663
5o2t|Oğulcan Ülgün|tr|FEG|66|655563646067
5te0|Metehan Baltacı|tr|BD|66|633350596670
1sts|Ousmane Diabate|gn|EF|65|724858616262
56hk|Abdurrahim Dursun|tr|CH|64|704753646158
1pyk|Moussa Kyabou|ml|EF|62|635057606166
5dry|Fıratcan Üzüm|tr|DI|62|686259645950
1pym|Ensar Kemaloğlu|tr|FE|60|665363595458
1q14|Dilhan Demir|de|KJI|59|655360574659
1uu2|Berat Can Sebat|tr|DI|58|613439555856
1uu3|Emirhan Ünal|de|D|57|633042555655
1q33|Arda Çağan Çelik|tr|B|54|532437325563
1uu1|Berk Deniz Çukurcu|tr|A|51|495857474950
>x9p|Moreirense FC|pt
5tgb|Dinis Pinto|pt|D|73|754467707063
58ac|André Ferreira|pt|A|72|717066737171
5e75|Maracás|br|B|72|753050587275
5mhq|Kiko Bondoso|pt|HJIK|71|776967733356
5xay|!Gilberto|gw|BDE|70|623055617072
5sw9|Rodri Alonso|es|IFHD|69|626767695252
1mve|Leandro Santos|pt|DI|68|824859695960
1paw|Mateja Stjepanović|rs|EFBG|67|655456646774
1o8c|Jimi Gower|gb-eng|FGE|66|645266675559
1kh7|Guilherme Liberato|br|EF|65|584256596469
1oj9|Afonso Assis|pt|EF|65|524360626164
1p47|Alexandre Parsemain|fr|L|65|706748602260
1pfc|João Veloso|pt|FE|65|616264685767
1jj1|Michael Dacosta|es|IHK|60|775850633557
5lhp|Nile John|gb-eng|GF|60|595658654056
>x9q|Motherwell|sc
5tn1|Tawanda Maswanhise|zw|LIK|73|907363734767
57z6|Lukas Fadinger|at|EFG|68|656368706263
5hp4|Emmanuel Longelo|gb-eng|CHJ|68|826163676160
4y4e|Regan Charles-Cook|gd|HLIJ|67|826361675365
5mkr|Ibrahim Said|ng|KIJH|67|805656752443
4lu4|Jordan McGhee|gb-sct|DBI|66|555458586671
5659|Apostolos Stamatelopoulos|au|L|66|706458654078
5nl7|Alex Paulsen|nz|A|66|676367696763
5u4k|Jake Girdwood-Reich|au|BEF|66|654153556575
4jcr|Paul McGinn|gb-sct|B|65|655356616473
5lew|Joe Hodge|ie|EFG|65|745560686271
5osx|Martin Moormann|at|B|65|624851506574
5ptw|Alex Lowry|gb-sct|GFHE|65|716064683761
4ksi|Stephen O'Donnell|gb-sct|DBIE|64|564359576374
52ky|John Koutroumbis|au|DCBI|64|744053586174
5y51|Oscar Priestman|au|FE|64|705359645866
5nsj|Dylan Williams|gb-eng|FHIE|63|674961656262
5rha|Tom Sparrow|gb-wls|IKD|63|686159615466
5yb7|Jamie Knight-Lebel|ca|B|63|672645536272
1v10|Willy Vogt|ch|KJIH|62|686155623349
55nb|Callum Hendry|gb-sct|LG|62|726254623371
5xkk|Ewan Wilson|gb-sct|CHFJ|61|704556605766
1s92|Eythor Bjørgolfsson|no|L|60|536139523166
5xou|Seb Palmer-Houlden|gb-eng|LIK|60|745852593362
5t6u|Matthew Connelly|gb-sct|A|57|555555575558
5xkl|Luca Ross|gb-sct|ILK|56|805349552537
1r0s|Zander McAllister|gb-sct|FE|55|614752544852
5zqc|Olly Whyte|gb-sct|FDE|55|664851535355
>x9r|Santa Clara|pt
5wgw|Vinícius Lopes|br|KJIH|73|767069732764
4n0k|Gonçalo Paciência|pt|L|72|397559753375
1klh|Sidney Lima|br|B|71|573546527271
51rq|Lucas França|br|A|71|716963727171
5ecz|Lucas Soares|br|DIK|69|823760686361
5tje|Matheus Nunes|br|BCH|69|696669686874
5ake|Diogo Calila|mz|DICK|68|734858676469
5jct|Pedro Ferreira|pt|EF|68|664859626677
5tdp|Rildo|br|HIJ|68|706562723761
1s7q|Welinton Torrão|br|JKHI|67|716861683050
5z9q|Brenner|br|KI|67|786259702856
1kt9|João Costa|pt|L|66|696644632461
1sn8|Guilherme Romão|br|CH|66|734151646069
55dg|Pedro Pacheco|pt|B|66|413945506867
1ore|Djé Tavares|cv|GF|65|674963694560
1v8h|Emanuel Moreira|pt|B|64|563634526279
5prz|Tiago Ribeiro|pt|EF|64|606368616162
1lln|Daniel Borges|br|EF|63|592752556265
1st7|Fernando|br|L|63|726460643056
1v6n|Vitinho|br|GF|63|605060694242
5y3e|Tomé Sousa|pt|A|63|605763676063
1l4n|Neneca|br|A|62|626460666260
1ls0|João Vasconcelos|pt|IGK|62|665659663944
1uzy|Kamika|pt|CJ|61|624149596050
1w9p|Hiago Santos|br|FE|60|704559625361
1v04|Fredy|pt|GF|59|625557653656
1v9p|Afonso Duarte|pt|JH|59|635752633042
>x9s|Nacional|pt
1kfc|Zé Vítor|br|B|72|633248536984
59af|Liziero|br|FE|70|716167746565
5zyg|Renato Marin|it|A|70|706473727068
5efv|João Gonçalves|pt|A|69|696867686970
1l5f|Matheus Dias|br|EFBG|68|505060626670
51zi|Léo Santos|br|B|68|664251586677
5mlp|Stavros Gavriel|cy|IK|68|706664693551
5o2w|José Gomes|pt|CH|68|705055646468
5tbt|Joel Silva|pt|FEC|68|756163706070
1kd0|Ulisses Wilson|br|B|67|433143536678
1lca|Chiheb Labidi|tn|FE|67|645162686372
1lhv|Daniel de la Cruz|ec|DI|67|814757636364
5ja7|Miguel Baeza|es|FIGE|67|646368695053
5ejv|Filipe Soares|pt|FGE|66|666665675668
5et2|Matchoi Djaló|pt|FGKE|66|825968684656
5m5k|Williams Kokolo|fr|CHBJ|66|874453625976
1pbr|Pablo Ruan|br|IK|65|646359672759
1qet|Daniel Júnior|br|KGI|65|625864714153
1k37|Francisco Gonçalves|pt|B|64|463437506373
590j|Ivanildo Fernandes|cv|B|64|412846476272
5z60|Allen Obando|ec|L|64|666149632866
5zfu|Danel Dongmo|cm|FEB|64|675662666068
5lcb|Wesley Gasolina|br|IDK|63|794959655458
1par|Kevyn Vinícius|br|A|62|625854656261
5y83|Markus Jensen|dk|KJIH|62|765456612457
1uzv|Mateus Iseppe|br|GF|61|525758673748
1i29|Motez Nourani|tn|HIJ|60|695456643352
1k36|Martim Watts|pt|KGI|60|785352673647
1p7f|Deivison|br|FE|60|755457625864
>x9t|Córdoba CF|es2
1kn9|Carracedo|es|KI|72|796470733265
5kam|Isma Ruiz|es|EF|71|535965676976
5y4v|Juan Gutiérrez|es|BDE|70|723247496884
52sy|Álex Martín|es|BD|69|664250536873
5nu8|Kevin Medina|es|JH|69|856162743343
5s21|Iker Álvarez|ad|A|69|696769706966
5yt7|Guilherme|pt|A|69|686965686868
1pbi|Franck Fomeyem|cm|B|68|803344526779
5jlt|Diego Bri|es|JCH|68|796165705267
5me3|Rubén Alves|br|B|68|665552616769
5ozr|Tasende|es|CHJ|68|776968686169
5y29|Enol Rodríguez|es|LJH|68|716960682476
1kjm|Youssouf Diarra|ml|FGHJ|67|815764695977
1kn8|Albarrán|es|DCIH|67|725361586377
1kna|Adilson|pt|JH|67|776262723148
1j2z|Dani Budesca|es|DI|66|764663636366
1ro5|Eder García|es|FEG|66|676265676456
5yym|Salim El Jebari|ma|HLJ|65|725759672452
5zh4|Théo|fr|FGEL|65|536763645764
1p35|Percan|es|KLI|64|696256661959
5kp4|Damián Cáceres|es|EF|64|655456606469
1l6u|Alejandro Arévalo|es|A|57|565352605655
>x9u|Göztepe|tr
1kzs|!Juan|br|LG|72|826967763458
587e|Efkan Bekiroğlu|tr|GFE|71|687073724669
1q6x|Rhaldney|br|EF|70|614664636774
1uud|André Henrique|br|L|70|646849652966
5mph|Malcom Bokélé|cm|B|70|734755577071
1q6z|Janderson|br|L|69|676850622573
4z3v|Luka Gugeshashvili|ge|A|69|736769707367
5jrm|Gökdeniz Bayrakdar|tr|ILK|69|766963683865
5rqt|Arda Okan Kurtulan|al|IDK|69|766064696271
5s97|Novatus Miroshi|tz|FBE|69|755666706575
5dho|Alexis Antunes|ch|GHLJ|68|696265725165
5u5p|Sinclair Armstrong|ie|L|68|906554652378
5xds|Amin Cherni|tn|HCJ|68|754361666068
1q6w|Allan Godoi|br|B|67|733345576873
5puy|Taha Altıkardeş|tr|B|67|644354656771
5yq8|Alex Matos|gb-eng|FEG|67|746064686480
1k8p|Ogün Bayrak|tr|IK|66|796263656062
4ppq|Noah Sonko Sundberg|gm|B|66|624148516475
5npc|Furkan Bayır|tr|B|65|613143566471
1q81|Ibrahim Sabra|jo|L|64|916141622356
5kxl|Arda Özçimen|tr|A|63|646162686459
1l9o|Bekir Turaç Böke|tr|L|61|606646572144
1krs|Ege Yıldırım|tr|B|56|573330395862
5ybn|Şamil Öztürk|tr|A|51|535251525349
>x9v|FC Univ. Cluj|ro
1m15|Jovo Lukić|ba|L|72|667159652978
4jr6|Dan Nistor|ro|GFLE|71|586875706069
4x7d|Dino Mikanović|hr|D|70|764863656574
4jm8|Alexandru Chipciu|ro|CHDJ|69|636466686670
5bdh|Iulian Cristea|ro|B|69|723852586874
5beh|Ovidiu Bic|ro|FEHJ|69|645967676574
5lbm|Issouf Macalou|ci|ILKG|69|766664703474
5g6x|Florent Poulolo|fr|B|68|624854556683
5ycu|Jonathan Cissé|ci|B|68|463546526683
4vhf|Alibek Aliev|se|L|67|756555613178
587o|Mouhamadou Drammeh|gm|FE|67|616164676468
1k3b|Dorin Codrea|ro|EFBG|66|605158576570
5ldu|Oucasse Mendy|fr|LHIG|66|776662694058
5mn4|Neofytos Michael|cy|A|66|636069696369
1msq|Ștefan Lefter|ro|A|65|686264666863
5bbi|Gabriel Simion|ro|EF|65|774959616374
5ebm|Marius Ștefănescu|ro|KHIJ|65|756062685257
5y7m|Friday Adams|ng|DIK|65|915859705761
1sh6|Jug Stanojev|rs|ID|64|725761655257
5xhw|Andrei Gheorghiță|ro|HIJK|64|866159653365
5x6w|Pedro Pinho|pt|EF|63|594355606366
1i7q|Alin Techereș|ro|C|61|774957625559
1uok|Ibuchi Chukwu|ng|LJGH|61|726053583267
5xie|Alin Chinteș|ro|D|61|703656625560
1lnb|Denis Moldovan|ro|A|52|544953555450
>x9w|SC Telstar|nl
1oz7|Ronald Koeman Jr.|nl|A|72|707180727070
4raa|Jeff Hardeveld|nl|CBH|70|606273666774
4aey|Marvin Peersman|be|BCE|69|704858626780
5psy|Nils Rossen|nl|FE|67|675764666062
1naj|Gerald Alders|nl|DCIH|66|853455695962
1ozn|Tyrone Owusu|nl|FEG|66|695364666471
5sp7|Patrick Brouwer|nl|GIFK|66|786661655267
1ozm|Soufiane Hetli|nl|LGIK|65|786356682364
5s4w|Rui Mendes|pt|IGKF|65|756656672955
5r4u|Sem Valk|nl|B|64|643648446375
1lcq|Harrie Kuster|nl|GFE|63|626460635362
1p1l|Emirhan Demircan|tr|HGJF|63|795357653056
1pmk|Nigel Ogidi Nwankwo|nl|CHJ|63|764454625771
5lyz|Daan Reiziger|nl|A|63|596362645961
1r9g|Jelani Seedorf|nl|L|62|786145582272
1vj6|Fabiano Rust|nl|GLF|62|766260594648
5s7b|Prince Aning|nl|CHJ|62|823954685254
5gx8|Gabi Caschili|nl|DFE|61|664758675354
1jsc|Fofin Turay|nl|HJ|59|794752652452
1lcx|Isaiah Ahmed|cw|EF|59|604452585761
1q6k|Rojendro Oudsten|sr|EDFI|59|674159655648
1sr4|Finn Mulder|nl|A|55|525559605254
>x9x|Sheffield Wednesday|en3
3xmc|Barry Bannan|gb-sct|FE|72|446375746059
1og6|Jordi Liongola|bi|IHDC|71|656968713068
52cc|Yan Valery|tn|DBFI|71|635263697075
5e3s|Billy Mitchell|gb-eng|EF|71|665765676771
4j3s|Jamal Lowe|jm|LG|69|826761704071
4jno|Max Lowe|gb-eng|BCE|69|764964696969
4nig|Joe Lumley|gb-eng|A|69|696672706968
426o|Liam Cooper|gb-sct|B|68|353553556871
492h|Liam Palmer|gb-sct|BD|68|665965656774
4wtn|Callum Slattery|gb-eng|FGHE|68|706366686173
5f8q|Di'Shon Bernard|jm|B|68|644053596774
5jsk|Louie Barry|gb-eng|HJLG|68|896861712954
4jne|Ricardo Santos|cv|B|67|623947496579
1kwv|Gabriel Otegbayo|ie|B|66|603344586675
5p2p|Mason Burstow|gb-eng|LJHG|66|726656622767
1r9d|Kieran Morrison|gb-nir|IGFK|65|816362663950
5o0r|Sil Swinkels|nl|B|64|523947516370
1odu|Harry Gray|gb-eng|LHG|63|766252652957
1qab|Ernie Weaver|gb-eng|B|63|652740546368
5vq2|Sean Fusire|zw|DFIG|63|755658615862
1q3f|Jarvis Thornton|gb-eng|FE|62|615361645760
1qac|George Brown|gb-eng|L|62|736048612669
5n28|Tyler Onyango|gb-eng|FBIG|62|505358596076
4u07|Connal Trueman|gb-eng|A|61|616059626160
1nu0|Cole McGhee|gb-eng|B|60|532839465963
1qdv|Will Grainger|gb-wls|L|58|675847602051
1qss|Joe Emery|gb-eng|B|58|552740495761
1rz3|Devlan Moses|gb-nir|L|58|715844581847
>x9y|FK Austria Wien|at
41vo|Aleksandar Dragović|at|B|72|465162617475
50v3|Johannes Eggestein|de|LG|71|607171723765
4m6g|Reinhold Ranftl|at|DIK|70|715864636677
54he|Philipp Wiesinger|at|B|69|445459607255
58zx|Manfred Fischer|at|FEG|69|676768696476
5lfr|Lee Tae Seok|kr|CHJ|69|795367676272
454o|Samuel Şahin-Radlinger|at|A|68|676865676770
56dc|Manprit Sarkaria|at|LGF|67|766769713566
5kbv|Julian Hettwer|de|GHIF|67|876360673362
5u40|Ibrahim Buhari|ng|B|67|723254546576
5bpy|Johannes Handl|at|B|66|473048446676
5nl0|Noah Botić|au|L|66|686654622862
5om9|Moritz Wels|at|GFE|66|686463673962
1joj|Sanel Šaljić|at|GFE|65|716066693956
54qa|Mirko Kos|at|A|65|646359676463
5gnr|Lee Kang Hee|kr|EFB|65|714654606480
5ic3|Kelvin Boateng|gh|LG|65|696543612865
1lhl|Philipp Maybach|at|EF|63|664354656159
1usx|Jonas Feddersen|de|BCEF|63|632845496363
1oag|Matteo Schablas|at|CH|62|734659635857
1son|Vasilije Markovic|at|FGE|62|665663646060
1ut2|Hasan Deshishku|at|KLIG|61|735755653150
5pq2|Florian Wustinger|at|EF|61|663954626258
1rux|Marijan Österreicher|at|IHDC|60|725658634451
1usz|Valentin Toifl|at|B|60|603445475966
4phl|Lukas Wedl|at|A|60|605756606058
1t0g|Romeo Mörth|at|GF|59|675459594657
1usy|Kenan Jusic|at|A|59|575859615757
1lc2|Abdoulaye Kanté|ci|LKJ|58|825941602147
1twb|Daniel Nnodim|de|DI|58|723451565452
>x9z|AIK|se
448x|Kristoffer Nordfeldt|se|A|72|706971707071
4utz|Sotirios Papagiannopoulos|se|B|70|593958576683
50lu|Johan Hove|no|FG|69|776568716273
4ttl|Mads Døhr Thychosen|dk|DBI|68|765559626384
5x3x|Dino Beširović|ba|FECG|68|615965666075
4ssb|Hervé Matthys|be|B|67|624160586671
5e6c|Amel Mujanic|se|FE|66|706364676065
5uc6|Diogo Tomas|fi|B|66|614245536572
1quu|Axel Kouame|ci|GLF|65|786060653657
5fao|Ibrahim Cissé|ci|B|65|622949506278
5mc0|Eskil Edh|no|C|65|805157635962
5spz|Linus Carlstrand|se|L|64|746446632365
1n5n|Lukas Bergquist|se|CH|63|674355595865
4w77|Kalle Joelsson|se|A|63|646265666463
55ph|Martin Ellingsen|no|EBF|63|385964646159
5u9u|Taha Ayari|se|ILGK|63|755857652740
5vb6|Abdihakim Ali|se|FE|63|645457645449
1ll1|Stanley Wilson|ke|CH|62|745457625760
1p5e|Kevin Filling|se|LI|62|706253622657
1p5f|Yannick Geiger|se|IFDE|62|685557594849
5ul2|Fredrik Nissen|se|B|62|662547586261
1nbd|Andreas Redkin|se|HFJE|60|675454594959
1nbf|Charlie Pavey|se|DBI|59|694548565558
1pq5|Wilmer Olofsson|se|CBH|59|673343515762
1q7y|Adrián Helm|se|HLJ|59|775553562253
1jpa|Linus Järeteg|se|HJ|56|584953544348
1rdy|Sixten Gustafsson|se|L|56|615642582250
>xa0|Mantova|it2
45iy|Francesco Bardi|it|A|72|766867727671
4ptg|César Falletti|uy|GLF|71|826669753354
1k7y|Davide Bragantini|it|GILK|69|726367733544
1kd1|Francesco Ruocco|it|GHFJ|69|706062753754
4t8c|Leonardo Mancuso|it|L|69|786864703972
5qup|Simone Trimboli|it|FE|69|595670676559
5rc0|Davis Mensah|it|LG|69|796759674472
4psx|Ettore Gliozzi|it|L|68|636857673573
5eds|Andrea Meroni|it|B|68|423948496878
5mj4|Rareș Andrei Ilie|ro|GF|68|806366704668
1icy|Fahem Benaïssa-Yahia|fr|CH|67|675660656570
1k7s|Nicolò Radaelli|it|DI|67|703862626364
1k7u|David Wieser|it|FE|67|695566706159
1khc|Stefano Cella|it|B|67|583649486676
1lt8|Vanja Vlahović|rs|L|67|656857682666
1l7q|Lorenzo Ignacchiti|it|FE|66|636164676364
1njh|Alessio Castellini|it|B|66|562548516768
1o6r|Matteo Spinaccè|it|L|66|686459673665
54dc|Žan Majer|si|FE|66|626167686165
1k7w|Giacomo Fedel|it|DI|65|674958656154
5vhm|Flavio Paoletti|it|FE|65|644963675862
5pi5|Luca Gemello|it|A|64|646466676465
1qwj|Bodin Tomašević|me|B|61|612641466164
58n7|Manuel Gasparini|it|A|60|605658656056
>xa1|Malmö FF|se
45uh|Pontus Jansson|se|B|72|444551587283
4upq|Sead Hakšabanović|me|HLJG|72|816667743165
5j1u|Warren Kamanzi|no|DIFK|72|815265716867
54id|Erik Botheim|no|L|71|736962693875
5v6m|Busanello|br|CH|71|775767696684
3ix0|Johan Dahlin|se|A|70|657165636578
4g5h|Robin Olsen|se|A|70|706872707072
5p0g|Otto Rosengren|se|FE|70|686870716273
1pd3|Andrej Đurić|me|B|68|672246516772
450t|Jens Stryger Larsen|dk|DF|68|716064626479
4a5s|Anders Christiansen|dk|GFE|68|666967706469
5nvp|Diego García|es|L|66|556852642457
5ybb|Adrian Skogmar|se|IFDE|66|654761725267
1jch|Bleon Kurtulus|se|B|65|643046596472
507e|Yanis Karabelyov|bg|FE|65|605361615858
5w8m|Daníel Guðjohnsen|is|LG|65|706452641971
1jjw|Kenan Busuladžić|se|FE|64|675256655663
5ttf|Emmanuel Ekong|se|ILK|64|816455622463
1rdz|Theodor Lundbergh|se|FCE|63|615358625757
1tbx|Oscar Sjöstrand|se|HIJK|63|775853643258
5wfi|Noah Åstrand John|se|C|60|593344555961
1shh|Jovan Milosavljević|rs|FE|58|555054605356
1nbl|William Nieroth Lundgren|se|A|57|585452575856
1nt5|Anton Höög|se|HICD|57|674553555054
1nbi|Gentian Lajqi|se|HJ|56|645055542641
1owt|Malte Frejd Pålsson|se|B|56|572335415658
1mh9|Viggo Jeppsson|se|FE|54|674651554555
1p60|Omar Krajina|me|L|52|715041511950
>xa2|Randers FC|dk
4bbp|Daniel Høegh|dk|B|72|484154517279
4dqg|Paul Izzo|au|A|72|737069737371
4l0v|Kasper Junker|dk|L|72|837159703373
4si6|Wessel Dammers|nl|B|72|656060657084
5a5e|John Björkengren|se|EFB|72|746068696978
4t7n|Mathias Greve|dk|HIFJ|71|596870716173
5jtt|Elies Mahmoud|fr|IHKJ|70|795563725070
5e4r|Nikolas Dyhr|dk|CH|68|795763666372
4ij6|Jannich Storch|dk|A|67|676659686767
5hle|Lucas Lissens|be|BD|67|712755556667
5ydv|Sabil Hansen|dk|DI|67|793658546567
5ydw|Laurits Raun Pedersen|dk|EF|67|625164646365
4x34|Frederik Lauenborg|dk|FE|66|635666666368
1ize|Mike Themsen|dk|GHIF|65|675664675162
5pgs|Martin André Sjølstad|no|CH|64|815360665664
4w9b|Warren Caddy|mg|L|63|666352623266
5m6l|Mohamed Sankoh|nl|L|63|865950632459
1snp|Cyril Edudzi|gh|HIJ|62|715558633150
5tv8|Musa Touré|au|L|61|876052633761
5sp3|Amin Al-Hamawi|iq|L|60|535947632458
1qtk|Ousseynou Fall Seck|sn|IK|59|714856573864
1sjv|Benjamin Örn|se|D|59|653252575455
1psj|Max Albæk|dk|FE|58|325454585054
1py9|Mert Demirci|nl|A|58|585756585855
5u69|Oliver Jones|au|B|58|634049505668
1ucn|Felix Sommer|dk|B|54|593239435658
1umw|Hector Lux|dk|FE|53|503749514255
>xa3|Cesena|it2
4c8p|Dimitri Bisoli|it|FE|72|736770736875
1k7o|Cristian Shpendi|al|L|70|747154733567
1k7h|Andrea Ciofi|it|BD|69|673754567069
1k7x|Antonio Fiori|it|HJ|69|786965713648
50nz|Massimiliano Mangraviti|it|B|69|734560586776
54zi|Jonathan Klinsmann|us|A|69|676968696769
1qdc|Jacopo Gelli|it|B|68|613346516577
5iup|Gianluca Frabotta|it|CH|68|675864676467
1idu|Mihajlo Ilić|rs|B|67|364251536866
1k7l|Matteo Francesconi|it|FE|66|766363696368
1l1k|Alessandro Debenedetti|it|L|66|666554642676
1vcu|Luca Schirone|it|FE|66|676568676559
55sk|Marco Olivieri|it|LG|66|766556672962
1jky|Maat Daniel Caprini|it|HJ|65|705860664049
5rig|Matteo Piacentini|it|B|65|604246496473
5th6|Luca D'Andrea|it|IK|65|785859703446
1k7j|Simone Pieraccini|it|BDC|64|733950596365
1vko|Xavello Druiventak|nl|IHKJ|64|696557654067
5l3d|Mark Natta|au|BC|64|763349566181
1k7g|Alessandro Siano|it|A|62|655564646565
1pvs|Matteo Guidi|it|BC|62|653952596164
1q85|Vittorio Magni|it|DC|62|673850536061
5xp3|Riccardo Pagano|it|FG|62|515963685240
1k7k|Antonio David|ro|CH|61|654249545959
1r5o|Filippo Bertaccini|it|EF|61|604553596058
1n2m|Niccolò Fontana|it|A|59|595658625961
>xa4|Energie Cottbus|de2
4cpu|Leonardo Bittencourt|de|GFE|72|656871785759
4t8m|Tolcay Ciğerci|tr|GKFI|70|636669744367
5dhn|Erik Engelhardt|de|L|69|696954673980
5me2|Marcel Lotka|pl|A|68|686556716869
5545|Dominik Pelivan|de|EB|67|625163586475
1mqi|Lukas Michelbrink|lt|EF|66|755464696262
4tcl|Axel Borgmann|de|FCEH|66|715665666175
57j5|Julian Guttau|de|GHIF|66|816462673862
5iiu|Henry Rorig|de|DI|66|865666665474
5x43|Moritz Hannemann|de|KGIF|66|826359664972
5z5c|King Samuel Manu|de|B|66|713140536477
1ncr|Luca Erlein|de|DBI|65|543752566565
5e1m|Christian Kinsombi|de|HGIJ|65|745658673158
5iez|Ryan Malone|us|B|65|653147426278
5pff|Lucas Copado|de|KJLI|65|796353692247
1jz9|Jannis Boziaris|de|GJFH|64|836061673653
50es|Anderson Lucoqui|ao|C|64|774558655966
57wu|Tim Campulka|de|B|64|373148476568
1vcv|Kevin Kratzsch|de|A|63|646261646459
58c3|!Jonas Hofmann|de|FE|63|725363646162
5ib5|Justin Butler|us|JLH|63|855853652367
5eb3|Ted Tattermusch|de|L|61|655848595074
1kgj|Yusuf Wardak|de|GF|60|665453623047
1qwv|Fousseny Doumbia|ml|BC|60|533052526063
5yol|Dmytro Bogdanov|ua|L|58|676042562157
1uz7|Jannis Zaydan|de|C|57|743942535252
1v3e|Joey Taubeneck|de|BC|56|653437415755
1pjz|Max Böhnke|de|A|55|535752605350
1uz8|Aaron Reschke|de|FE|55|704352574853
1v0x|Malte Wilke|de|A|54|535056545355
>xa5|Sporting Cristal|lib
4dtq|Yoshimar Yotún|pe|FEH|72|616975746672
582b|Santiago González|ar|KJGI|71|807066745559
5foz|Martín Távara|pe|FE|71|666566686469
1sml|Cristiano|br|CD|70|755866716671
5b6s|Juan Manuel Cuesta|co|HLJ|70|806462743742
5p2y|Diego Enríquez|pe|A|70|706867707068
441c|Hernán Barcos|ar|L|69|437266614672
5loh|Rafael Lutiger|pe|B|69|544047467075
1niy|Maxloren Castro|pe|JIKH|68|815757743951
47w0|Írven Ávila|pe|LKGI|68|647062693359
4udu|Miguel Araujo|pe|B|68|583649596773
4yyi|Leandro Sosa|uy|DKEI|68|706867716568
5g5o|Luis Iberico|pe|JLKH|68|786861692572
499g|Michael Hoyos|ar|L|67|766662683970
4cq7|Gabriel|br|GKFI|67|646666674655
1srd|Juan González|ar|DKI|66|714053606264
4w4v|Christofer Gonzáles|pe|GJFH|66|636567675161
50oy|Luis Abram|pe|BC|66|454255556474
5fp9|Renato Solís|pe|A|66|706462667064
5wjq|Catriel Cabellos|pe|FIEK|66|736464676156
1iwx|Ian Wisdom|pe|EF|65|654759646255
4i4g|Cristian Benavente|pe|GHF|63|685964642649
5o50|Leonardo Díaz|pe|BC|63|573051476368
5wb2|Anderson Villacorta|pe|BD|62|592542446265
1ud5|Fabrizio Lora|pe|CJH|61|715253615558
1j5f|César Bautista|pe|A|60|645157646458
1pfi|Jair Moretti|pe|JH|59|755648632751
1qv1|Duham Ballumbrosio|pe|D|58|692740545453
1ud6|Joao Cuenca|pe|DKI|58|714252695151
>xa6|Catanzaro|it2
4el6|Mirko Pigliacelli|it|A|72|727274727270
4hql|Pietro Iemmello|it|LG|72|797557722665
4kza|Federico Di Francesco|it|HJ|72|736971745160
5sec|Mehdi Dorval|dz|CH|72|855259686569
1l39|Marco Ruggero|it|B|70|603849527174
447b|Marco D'Alessandro|it|HCJ|70|825867755944
4twl|Jacopo Petriccione|it|FE|70|455270706467
5tjr|Simone Pafundi|it|GL|70|836270764753
5ww8|Filippo Pittarello|it|L|70|726861654384
52s9|Matias Antonini|br|B|68|594760586678
5eor|Antonio Candela|it|DI|68|795361666371
5iw8|Nicola Mosti|it|GF|68|606666705760
5xek|Emanuele Pecorino|it|L|68|526658653881
5t9p|Samuel Giovane|it|EF|67|815766706464
5wzn|Nicolò Buso|it|GHLJ|67|846462673356
1ind|Gabriele Alesi|it|GF|66|665860683144
1qd1|Ervin Bashi|al|B|66|583648486571
5o5q|N'Dri Philippe Koffi|ci|L|65|726553632353
1puk|Ruggero Frosinini|it|B|64|603249506663
1pul|Bruno Verrengia|it|B|64|602849486370
5npy|Gonçalo Esteves|pt|DI|64|774160706060
1kng|Giovanni Volpe|it|HJ|62|655956622341
1oan|Gabriel Arditi|it|L|62|766047632458
1qd3|Christian Marietta|it|A|61|596261615962
1qp2|Sayha Seha|mg|HJ|60|665055602651
5xtp|Edoardo Borrelli|it|A|60|606157606057
>DAR||de2
4i0z|*Marcel Schuhen|de|A|72|736967747371
1pj6|Hiroki Akiyama|jp|EFB|71|684467726661
5dyl|Kai Klefisch|de|EFB|71|605360657080
5lh7|Lee Ho Jae|kr|L|71|537549623980
55b0|Luca Marseiler|de|HILJ|70|916762723660
56eu|Patric Pfeiffer|gh|B|70|643549566975
57zg|Aleksandar Vukotić|rs|B|70|534350416882
5dw7|Fabian Nürnberger|bg|CHEJ|70|746169716564
5mog|Noah Weißhaupt|de|HJLG|70|786067714660
4u58|Matthias Bader|de|DIFK|68|684161676564
5my9|Lars Kehl|de|GLF|68|766663724059
5rf8|Milan Smit|nl|L|68|726755662763
5wuq|Lance Duijvestijn|nl|GLF|68|626864704266
5fkz|Merveille Papela|de|FEI|67|615464736453
5k71|Christopher Lannert|de|DIK|67|784459605964
53d6|Raoul Petretta|it|CBHE|66|773660666171
574t|Carlo Sickinger|de|EBF|66|574959646566
5n01|Florian Kleinhansl|de|CHJ|66|633962695962
5mrc|Fynn Lakenmacher|de|L|65|726349633076
5p39|Yosuke Furukawa|jp|HJ|65|705260703141
5ukg|Yannik Lührs|de|B|65|642743476571
4ss5|Alexander Brunst|de|A|64|666460656664
5rru|Ibrahim El Kadiri|ma|HJ|63|805953672339
5x4d|Meldin Drešković|me|B|63|602837486368
1nae|Grayson Dettoni|us|B|62|683340446169
1rx3|Nicolas Verkooijen|be|FG|61|644958595457
1puq|Benedikt Börner|de|A|58|625952606256
1v45|Milian Herbst|de|GF|58|745059573850
1v46|Manolo Merx|de|KJLI|57|715649602749
1pup|Max Pfister|de|B|55|573032345465
>xa7|América de Cali|sud
4lem|Rafael Carrascal|co|FE|72|696772697372
53mm|Yeison Guzmán|co|GF|72|786769753348
5kzl|Jorge Daniel Valencia|ec|LK|71|746959713466
5z3y|Marcos Mina|co|CH|71|814064696666
5z41|Josen Escobar|co|EF|71|743168656768
1mwj|Mateo Castillo|co|D|70|765463706761
1n1o|Jan Lucumí|co|KIH|70|826467713162
4snc|Marlon Torres|co|B|70|744456516780
51br|Jean|br|A|70|706968707072
4whu|Jhon Murillo|ve|KHIJ|69|836362733653
53jx|Cristian Tovar|co|BD|69|692442427366
54xt|Omar Bertel|co|C|69|764155606760
3sa3|Adrián Ramos|co|L|68|667065654169
4ly3|Dany Rosero|co|B|68|633851576780
5bkp|Dylan Borrero|co|HGIJ|68|785563732257
5kzm|Tomás Ángel|co|LJHG|68|816755691857
1ncf|José Cavadía|co|FE|65|745662675061
1rh9|Jhon Tilman Palacios|co|JH|65|746053662343
5ap6|Nicolás Hernández|co|B|65|672150496475
1t62|Luis Mina|co|D|63|663352595960
1ow8|Kevin Angulo|co|L|60|806244512661
1t63|Bryan Correa|co|D|59|672944486144
1vyc|Alejandro Benítez|co|A|57|576060595755
>xa8|Millonarios|sud
4lzc|Rodrigo Contreras|ar|LG|72|707462703379
4ywm|Leonardo Castro|co|L|72|807362713264
5bpu|Andrés Llinás|co|B|72|642950557275
432n|Darwin Quintero|co|GJHF|71|736969752855
4l9v|Jorge Arias|co|BC|71|764861607178
4lfy|Rodrigo Ureña|cl|EFD|71|586361647070
59qs|Mateo García|co|FEIB|71|746067725463
1t5r|Sebastián Valencia|co|CH|70|686267686564
4ley|!David Silva|co|GHFJ|70|626773685468
4lfd|Danovis Banguero|co|C|70|735862666675
4l5i|Sergio Mosquera|co|B|69|535242507075
4txr|Stiven Vega|co|EFB|68|665565646670
1o6p|Carlos Sarabia|co|D|66|644156576256
1t5t|Sebastián Viveros|ec|FIE|65|665865665260
5u62|Dewar Victoria|co|FE|65|565964684450
5ufr|Julián Angulo|co|IKJ|65|625462672254
5qmk|Alex Moreno Paz|co|B|64|532842506469
1t5s|Samuel Martín|co|D|61|675459585555
1t5u|Sebastián Mosquera|co|JH|55|675154563361
1t5x|David Rodríguez|co|A|55|515258605155
>xa9|CD Castellón|es2
4mc4|Alberto Jiménez|es|B|72|605659606988
4xac|Iñigo Córdoba|es|HC|72|817067736274
5byh|Jérémy Mellot|fr|DBE|72|804363706682
5an9|Amir Saipi|xk|A|71|716968727172
1ljs|Lucas Alcázar|es|CHJ|70|833662706366
55os|Fabrizio Brignani|it|B|70|604341547177
5638|Diego Barri|es|FE|70|655966696881
5edi|Romain Matthys|be|A|70|696967696969
5uks|Ousmane Camara|gn|L|70|866857722261
535s|Juanjo Nieto|es|D|69|796264696268
5l2r|Jari Vlak|nl|EFG|69|595558646477
5rsq|Isra Suero|es|LGFE|69|707365724256
56bo|Raúl Sánchez|es|HIJK|68|676764656176
1qco|Pablo Santiago|es|JGFH|67|786564693250
5843|Adam Jakobsen|dk|LJGH|67|826663662674
5eib|Douglas Aurélio|br|LKIG|67|786761684869
5hxs|Agustín Sienra|ar|B|67|693758626772
5vkw|Ilias Kostis|gr|BC|67|532247516769
59yg|Marc-Olivier Doué|fr|EFD|66|625359616171
5xz3|Álvaro Martín|es|FE|65|716067675255
1rls|Rodrigo Rêgo|pt|KI|64|716258663350
1sce|Álvaro García|es|L|63|536445612570
1nde|Tincho|es|CH|62|654155605953
1pug|Michał Willmann|pl|DI|62|785059625556
5er4|Fran Castillo|es|FGE|62|615464684848
1mlb|Sergi Torner|es|A|57|555759585558
>xaa|Always Ready|lib
4nif|Alain Baroja|ve|A|72|716866747170
5081|Fernando Saucedo|bo|FGE|69|476866656358
4nld|Enrique Triverio|ar|L|68|457155663074
5fos|Richet Gómez|bo|BD|68|655158617071
5qdd|Rai Pablo Lima|bo|EF|68|665766656470
4orv|Alex Rambal|co|B|67|553850586767
5o90|Juan Godoy|bo|LKGI|67|646948653464
1sfe|Jesús Maraude|bo|HJGF|66|755862703443
4uw3|Joel Amoroso|ar|IKHJ|66|716262664470
1j1p|Darío Torrico|bo|GIFK|65|716163673243
5ss5|Carlitos Rodriguez|bo|DIK|65|813660655748
5o7r|Javier Uzeda|bo|FHIE|63|785359615054
1vbs|Carlos Collazo|bo|GJFH|61|746058653850
1j73|Enzo Rodríguez|bo|A|60|586060605859
1j7d|Carlos Damian Medina|bo|DC|58|744157565044
1sgq|Santiago Cuestas|bo|EBF|56|593549475859
>xab|Südtirol|it2
4pkf|Salvatore Molina|it|DI|72|816268736474
5rdg|Daniele Casiraghi|it|FG|71|766971726369
51zr|Marco Varnier|it|B|70|623953577075
5vhl|Niklas Pyyhtiä|fi|FG|70|656869686374
1k5y|Simone Tronchin|it|EF|69|585665676672
5rbt|Hamza El Kaouakibi|ma|DB|69|714457606677
5v42|Andrea Giorgini|it|B|69|594154566783
4d8k|Frédéric Veseli|al|B|68|674655656771
5jhh|Bjarki Steinn Bjarkason|is|HC|68|736165695960
5rdf|Simone Davi|it|CH|68|845461676166
5xaz|Davide Veroli|it|BC|68|724557616870
5y8x|Silvio Merkaj|al|L|68|706754634284
1l5s|Federico Davi|it|CBH|67|613957666558
52e2|Alessandro Plizzari|it|A|67|676661706765
5rdd|Fabian Tait|it|FG|67|706166685975
5xb7|Aljoša Vasić|rs|FG|67|826466706570
1k2a|Vasco Lopes|cv|IKHJ|66|806060693155
5ys0|Giacomo Stabile|it|B|66|593345506568
5zn5|Fabio Rispoli|it|FE|66|756065715958
1l2t|Jacopo Martini|it|FG|65|715564685959
5y84|Rareş Cătălin Burnete|ro|L|65|576653662762
1l4t|Alessandro Vimercati|it|B|58|533445475862
>xac|Newcastle Jets|au
4qz7|Joe Lolley|gb-eng|IK|72|737270725063
4hfe|Alex Grant|au|B|69|514652566883
4k77|Zach Clough|gb-eng|IHGK|67|686365684563
499c|Joe Shaughnessy|ie|B|66|592347526770
4u71|Max Burgess|au|EF|66|816164645973
4rpo|Nikolaos Vergos|gr|L|64|706347613267
5b8c|Daniel Wilmering|au|CH|64|724859625664
5kfr|Thomas Aquilina|au|IDB|64|834658645672
5nr3|Alex Badolato|au|FLG|63|696359665861
54ff|James Delianov|au|A|61|626061606257
1lkm|Will Dobson|au|FHIG|60|695156635240
5kbx|Patrick Wood|au|L|60|775851562969
1qtj|Xavier Bertoncello|au|HIJK|59|735053602445
5vf9|Joel Bertolissio|au|DI|59|573953535763
5x09|Zane Schreiber|au|EF|58|664251545657
1qtm|Max Cooper|au|B|55|642433345663
1k9d|Oscar Fryer|au|IHLK|54|684848562952
1m9l|Will Kennedy|au|CDH|54|513746495270
1kej|Alex Nunes|au|GF|51|564847553437
1n62|Alex Nassiep|au|A|50|524846525247
1o8p|Jordan Baylis|au|A|50|494860524949
>xad|Samsunspor|tr
4s7b|Okan Kocuk|tr|A|72|757166757570
56pq|Elliot Watt|gb-sct|FE|72|676171726568
5ssl|Antoine Makoumbou|cg|EF|72|705966766774
58st|Marius Mouandilmadji|td|L|71|747253693281
5jm2|Afonso Sousa|pt|GF|71|786869735557
54g5|Emre Kılınç|tr|HIJK|70|746766725161
58k9|Toni Borevković|hr|B|70|403047497177
5yfi|Logi Tómasson|is|CH|70|805865676475
55ug|Bilal Bayazıt|tr|A|69|696562726970
5dzd|Tanguy Coulibaly|fr|IHLK|69|785861764266
5nla|Joe Mendes|se|DIK|69|844060736267
1kpz|Anto Sekongo|ml|FIGK|68|777062735462
57ud|Fatih Kaya|de|LGKI|68|736658683375
5f5h|Yalçın Kayan|tr|FEG|68|686867676468
5mf3|Elayis Tavşan|nl|KIGL|68|816462712456
5myk|Igor Drapiński|pl|BC|68|654257546874
5ttd|Gabriele Guarino|it|B|68|583450496875
57pj|Celil Yüksel|tr|EF|67|655262666663
5x9l|Yunus Emre Çift|tr|BEDF|65|633145536570
5y4a|Jaurès Assoumou|ci|HLIJ|65|706555672350
1s7u|Ali Badra Diabaté|ci|B|64|703642496473
5ul3|Richie Omorowa|se|L|63|736152624272
1s1s|Saikuba Jarju|gm|HJ|62|765858622856
5jrl|Samed Onur|tr|FE|61|676063664343
5ysm|Enes Albak|tr|C|61|644454595959
1jvl|Bedirhan Çetin|tr|B|58|592737395965
1q83|Ebrima Ceesay|gm|L|58|496245552349
1qy2|Tahsin Bülbül|tr|HJ|58|646152623146
5zu8|Mustafa Tan|tr|DI|57|793345585454
1mkb|Efe Berat Törüz|tr|A|54|575650545750
>xae|FCSB|ro
4s8v|Florin Tănase|ro|GFLE|72|757172734566
5pt4|Daniel Bîrligea|ro|LG|72|877061713677
4na8|Juri Cisotti|it|FIHG|71|716872736155
4cxt|Eddy Gnahoré|fr|EFB|70|426366646683
1p5i|João Paulo|cv|FEC|69|736567676669
551i|Dylan Batubinsika|cd|B|69|682851556777
5bex|Ștefan Târnovanu|ro|A|69|706563727070
5eyr|Joyskim Dawa|cm|B|69|794945466688
5bfj|Risto Radunović|me|CEH|68|625862636674
5glc|Aymen Boutoutaou|dz|KJGI|68|766463753245
5ix7|David Miculescu|ro|KLI|68|726665684981
5jsu|Octavian Popescu|ro|JKHI|68|846365743151
51o2|Siyabonga Ngezana|za|B|67|733747586676
5a8x|Mihai Popescu|ro|BDE|67|624049576577
4jv1|Paul Arnold Garita|cm|L|66|716853613375
5sma|André Duarte|pt|B|66|533053556482
1ioo|Ofri Arad|il|EBF|65|726264666267
5b3u|Dennis Politic|ro|JHL|65|796359683169
5bc0|Valentin Crețu|ro|DI|65|744054596171
1mmg|Matei Popa|ro|A|64|646364686462
1mmh|Ricardo Pădurariu|ro|CH|64|734461695862
5sm4|Ronny Labonne|fr|DI|63|774058615462
5yy5|Mihai Toma|ro|JFDH|63|875661655357
1io0|Alexandru Stoian|ro|LJKG|62|866055672053
1p3h|Luca Stancu|ro|DCIH|62|794555605563
1ioa|David Popa|ro|KI|58|725453584552
5i81|Mihai Udrea|ro|A|57|565556555658
1mrb|Andrei Dăncuș|ro|B|55|573647535455
>xaf|FC Dinamo 1948|ro
4sqn|Daniel Armstrong|gb-sct|IKD|72|856768725465
5kq5|Cătălin Cîrjan|ro|FGHE|72|846470765652
5e9x|Raul Opruț|ro|CH|70|863758666374
5n1n|Alexandru Musi|ro|JLHG|70|866664732762
1pad|Nikita Stoinov|il|B|69|613149567074
4qga|Devis Epassy|cm|A|68|676665696766
5xq4|Alaa Bellaarouch|ma|A|68|716370697168
57ig|Alberto Soro|es|IGFK|67|745963704947
1k6a|Alexandru Roșca|ro|A|66|696358696964
53gs|Matthias Verreth|be|FE|66|726465705266
5hkx|Mamoudou Karamoko|fr|LG|66|816455642376
5wow|Alexandru Pop|ro|LKJI|66|816559682267
5xg1|Cristian Mihai|ro|EFG|66|715961646371
5y9p|Andrei Mărginean|ro|FBE|66|546063676573
4u44|George Pușcaș|ro|LJ|65|626555623670
58zb|Martín Pascual|es|B|65|432745456477
5hos|Diogo Pinto|pt|GKFI|65|766158682448
5km6|Oliver Hintsa|er|L|65|776157672263
5t03|Adrian Mazilu|ro|KJIH|65|866259673565
5zo2|Darío Benavides|es|DI|65|414963666461
5xfu|David Irimia|ro|DIFK|62|865558645156
1uoi|Răzvan Radu|ro|CH|59|682844545560
1q4e|Matteo Duțu|ro|B|58|592634415675
1scf|Ianis Tarbă|ro|KJI|57|665553592647
1ne6|Ștefan Opriș|ro|DI|53|734145524842
>xag|Cusco FC|lib
4u2e|Iván Colman|ar|GF|72|686771765161
4m64|Facundo Callejo|ar|LG|71|777261683363
4spu|Lucas Colitto|ar|HIJK|71|736469735261
5foi|Aldair Fuentes|pe|BE|69|624556596679
5kg4|Pedro Díaz|pe|A|69|696666706970
4klb|Alvaro Ampuero|pe|CBE|67|684564646468
4syp|Juan Manuel Tévez|ar|L|67|747054632664
5g4o|Carlo Diez|pe|EFID|67|606166616568
4zet|Nicolás Silva|ar|IHKJ|66|755963682340
5m4y|Diego Soto|pe|FEGB|66|655966686359
5fw2|José Zevallos|pe|DC|65|713457656359
5oti|José Bolívar|pe|CBE|65|755862626067
5zc3|Gu Rum Choi|pe|B|65|562252536569
5g9y|Miguel Aucca|pe|EF|64|676162636365
5wzw|Joel Herrera|pe|IFK|61|695158634842
>xah|Hibernian|sc
4ua8|Jamie McGrath|ie|GHFJ|72|717071746268
4iz9|Martin Boyle|au|LIK|71|867265734358
49h4|Grant Hanley|gb-sct|B|70|463049496978
4wcy|Raphael Sallinger|at|A|70|687072736868
4vzk|Felix Passlack|de|DIK|69|726366716468
585e|Nicky Cadden|gb-sct|HCJ|69|836167695467
51w0|Warren O'Hora|ie|B|68|514056556879
54m3|Rocky Bushiri|cd|B|68|683345476585
5mfu|Josh Mulligan|gb-sct|FIDG|68|796166706477
5szh|Miguel Chaiwa|zm|FGE|68|726066706671
4ayc|Jordan Obita|ug|CHBJ|67|685765656271
4u2d|Jason Kerr|gb-sct|B|67|674452586478
5r01|Thibault Klidje|tg|L|67|816859693064
4cgj|Joe Newell|gb-eng|FE|66|465767666472
5bwu|Jack Iredale|au|B|66|594359596475
5vs8|Nathan Lowe|gb-eng|LG|66|656550632972
5yi5|Owen Elding|ie|LIGK|66|696757654870
1slz|Ante Šuto|au|LJK|65|666556634075
55ot|Alasana Manneh|gm|EFG|65|685964686161
571z|Callum Wright|gb-eng|GHFJ|65|676263675562
5nl9|Josh Campbell|gb-sct|GFE|65|706163656273
1sjz|Jacob Devaney|ie|EF|64|675364646163
4rz0|Jordan Smith|gb-eng|A|64|656561636561
5phb|Azeem Abdulai|gb-sct|FHEC|63|725761625969
5tmj|Adam Mayor|gb-eng|CH|63|855455655560
5xio|Kanayo Megwa|gb-eng|DIK|62|715154575860
5yi1|Rudi Molotnikov|gb-sct|HGJF|60|755356603451
1j90|Jacob MacIntyre|gb-sct|FE|55|654651554755
1vk5|Freddie Owens|gb-sct|A|54|535449525353
>xai|Alanyaspor|tr
4utk|Ianis Hagi|ro|GHIJ|72|607273743662
5y0v|Iván Cédric|cm|LG|72|847155712474
4q8c|Florent Hadergjonaj|xk|ID|71|755968696468
51rm|Gaius Makouta|cg|FE|71|656667726680
4js4|Hwang Ui Jo|kr|GLHJ|70|777264724272
4503|Paulo Victor|br|A|69|706765687066
5xug|Ümit Akdağ|ro|B|69|573559577071
1iqh|Maestro|ao|EF|68|664861716569
4rad|Fidan Aliti|xk|B|68|614657606680
5jki|Nuno Lima|pt|B|68|643141446968
55vw|Fatih Aksoy|tr|BE|67|344254606872
5e30|Meschack Elia|cd|GL|67|786664692669
1qag|İbrahim Kaya|tr|GJKL|66|776563662954
5nxa|Yusuf Özdemir|tr|HC|66|785359655866
1qw8|Ruan|br|HIJC|65|746258682857
5vuc|Baran Ali Gezek|tr|FE|64|425562656161
1ta6|Omar Ben Ali|tn|L|63|636449572556
1wju|Arouna Soro|ci|GF|63|705262673455
1wpl|Bilal Demirag|tr|BD|60|673752545962
5nx9|Yusuf Karagöz|tr|A|60|615953606157
1q2z|Bedirhan Özyurt|tr|B|59|534747495769
5net|İzzet Çelik|tr|FGIE|59|615559654138
5y93|Enes Keskin|tr|IHFK|57|484559565552
5yjs|Batuhan Yavuz|tr|DB|57|684052545154
1w7b|Şahin Dik|tr|HIJK|56|686249623138
1ks8|Mert Bayram|tr|A|52|525551535251
1m9t|Arda Usluoğlu|tr|L|52|465542481850
>xaj|Brøndby IF|dk
4wbd|Patrick Pentz|at|A|72|696968746971
57o6|Bartosz Slisz|pl|EF|72|745666686875
59qk|Luis Binks|gb-eng|B|70|563455616880
3p4a|Daniel Wass|dk|FEB|69|596671706572
43fv|Patrick Mortensen|dk|L|69|447156632977
4zx6|Mats Köhlert|de|CH|69|786267686265
5dk3|Frederik Alves|dk|B|69|543145526877
5o3n|Marko Divković|hr|CIHK|69|866164676164
54fb|Emmanuel Dennis|ng|LHGJ|68|816559713866
586c|Mads Frøkjær|dk|GLFE|68|626367705070
4jo9|Jordi Vanlerberghe|be|B|67|486066606772
5edg|Oliver Villadsen|dk|DIK|67|834761725963
5t5z|Max Ejdum|dk|FE|67|706163696266
1kps|Olti Hyseni|dk|JLHG|66|796155722158
1pdx|Shō Fukuda|jp|ILKG|66|816458691959
4ply|Sean Klaiber|sr|BDI|66|736064626281
5uc4|Benjamin Tahirović|ba|EF|66|515562635973
1npu|Jacob Ambæk|dk|L|65|846048692561
4ucc|Rasmus Lauritsen|dk|B|65|313954486573
5if9|Filip Bundgaard|dk|LGHJ|65|846761683862
5v22|Marcus Younis|au|IK|64|785456683954
1ks0|Christopher Olivier|at|DBEI|63|715560625867
5507|Adrian Kappenberger|dk|A|63|626261636265
5t6w|Gavin Beavers|us|A|63|656464656562
1npt|Mathias Jensen|dk|FE|60|625156615354
1rdu|Viggo Poulsen|dk|GHFJ|59|725058614441
1m8o|William Sonne-Schmidt|dk|A|58|565860575658
1ts8|Raphael Canut|dk|BD|58|442640396052
1ttn|Oskar Fenger|dk|L|55|605438531949
1rth|Philip Søndergaard|dk|B|53|612131375359
>xak|IFK Göteborg|se
4wlb|Tobias Heintz|no|HFGJ|72|776668714172
4hva|Sam Larsson|se|GLHF|69|776868713859
5i5b|Max Fenger|dk|L|69|707059682273
5w93|Elis Bishesari|se|A|69|676466716770
53um|August Erlingmark|se|B|68|625557596580
5jlj|David Kruse|dk|EF|68|606266656375
53v2|Alexander Jallow|se|CDE|67|835558666064
5umg|Filip Ottosson|se|EF|67|645464626373
5ycv|Kolbeinn Þórðarson|is|FEG|67|666261646174
1lma|Sebastian Clemmensen|dk|JIHK|66|826357653359
51ue|Ramon Pascal Lundqvist|se|GFLE|66|606668675865
583w|Arbnor Mucolli|al|JGHL|66|696463685261
1jju|Noah Tolf|se|CH|65|705456666161
4gyd|Hjörtur Hermannsson|is|BD|65|423454586573
4rjs|Jonas Bager|dk|B|65|693149556375
5t4n|Felix Eriksson|se|DCF|64|674154616065
4rnr|Jonathan Rasheed|no|A|63|626160626265
5aew|Adam Bergmark Wiberg|se|LIGK|63|726154632564
5srz|Viktor Andersson|se|A|62|615866646159
1sty|Tiago Coimbra|ca|L|61|596245552064
1lr1|Issaka Seidu|gh|C|60|764554595454
1nvq|Alfons Borén|se|KI|59|665555592340
1rxv|Gabriel Ersoy|se|B|57|542739396058
5z8k|Rasmus Nåfors Dahlin|se|D|56|623140485253
1tos|Oliver Månsson|se|EF|53|533749524947
1ttj|Leo Radakovic|se|GF|53|654053513551
>xal|CD Tenerife|es2
4wo1|Mauro Pittón|ar|FEB|72|785970726772
589l|Enric Gallego|es|L|70|547158632574
4y2y|Nacho Gil|es|IHFK|69|786465714452
561r|Dani Martín|es|A|68|676766696767
5do0|Jesús Alvarez|es|EF|68|655460656775
5fhg|Anthony Landázuri|ec|BDCE|68|774353566776
1kkm|Jesús de Miguel|es|L|67|626852613074
5kb4|David Rodríguez|es|DCB|67|855157646166
5mym|Martin Pečar|si|LGJ|67|766565714758
5nnp|Chapela|es|HIJK|67|746662693056
5nwu|Jorge More|es|BDE|67|723748476676
5y9f|Víctor Moreno|es|KIH|67|815864663163
44my|Marc Mateu|es|CH|66|616972686263
5szr|Roko Jureškin|hr|CH|66|825162665765
1sca|Baba|es|JLKH|65|826460644372
4s5s|José León|es|B|65|693652536473
5o2y|Noel|es|HLIJ|65|816155682854
5zgh|César Álvarez|es|DI|65|783651626159
1jvv|Dani Fernández|es|IHGK|64|725860684149
5u8l|Alassan|es|HIJ|63|855857653553
5x1q|Anes Krdžalić|ba|FE|63|685961714753
5x8m|Grant-Leon Ranos|am|L|63|626553652755
1snc|Neal Viereck|nl|BE|62|613541466267
5zax|Sergio Aragoneses|es|A|60|596058635957
>xam|Carrarese Calcio|it2
4x1v|Nicolás Adrián Schiavi|ar|FE|72|756871776662
429i|Bartosz Salamon|pl|B|69|354756526875
5seq|Fabio Abiuso|it|L|69|686960673874
1kmi|Filippo Oliana|it|B|68|662645517066
1lcp|Jonas Rouhi|se|CH|68|644260656756
3yvo|Vincenzo Fiorillo|it|A|68|706461697066
4l4a|Niccolò Belloni|it|CH|68|736166696461
51fh|Mattia Finotto|it|L|68|806662683666
535y|Filippo Melegoni|it|FG|67|415767685966
56xk|Marco Imperiale|it|B|67|673856616965
5zgc|Fabio Andrea Ruggeri|it|B|66|603148566863
1mau|Tommaso Rubino|it|GL|65|695858694646
1ppg|Gabriele Parlanti|it|FE|65|696264675962
1psc|Filippo Reale|it|BC|64|583548516465
1v5q|Lorenzo Romani|it|B|64|642840486566
5qzz|Moustapha Cissé|gn|L|64|836351662155
1v5r|Giacomo Marconi|it|L|63|586540542865
5tjz|Giovanni Garofani|it|A|63|666558656658
1qyi|Pietro Pinelli|it|EF|62|675162615760
5yri|Tommaso Guercio|pl|DCIH|62|595557626459
1vmj|Filippo Liberati|it|FE|61|625757596270
1mlj|David Vujević|ch|B|60|652135366070
1r0d|Yanis Khafi|ma|FE|60|675356635157
1k7b|Stefano Mazzini|it|A|59|595955605958
>xan|Rodez AF|fr2
4yso|Quentin Braat|fr|A|72|727274727271
5f8x|Jean-Lambert Evan's|fr|CH|69|766062676767
1pg7|Mathis Magnin|ch|B|68|532650526880
5n0m|Ibrahima Baldé|fr|L|68|756854652565
1pg3|Jordan Mendes|cv|EF|66|695162646368
1pg8|Clément Jolibois|fr|B|66|593746486579
5t00|Nachon Nsingi|be|L|66|836558692659
5y2f|Raphaël Lipinski|fr|BC|66|685256586774
1ke6|Loni Laurent|fr|B|65|602645526569
5imb|Samy Benchamma|fr|EF|65|755461656469
5y4e|Mathis Touho|fr|JLKH|65|736657653554
1pg6|Octave Joly|fr|FE|64|614561656271
5lyx|Kenny Nagera|fr|L|63|856352652345
1pg5|Dylan Vangi|fr|B|62|663246406068
5i6z|Damjan Pavlović|rs|FED|62|714961615972
5ieu|Lucas Margueron|fr|A|61|636162646360
5jfq|Ryan Ponti|mg|HCJ|61|775853653549
5tak|Mehdi Baaloudj|dz|LHJ|61|566154622165
5xmp|Cheick Doumbia|fr|C|61|694456625751
5xmw|Enzo Crombez|fr|A|61|626359636262
5yxx|Antonin Cartillier|fr|CEH|60|694756615554
1m70|Corentin Issanchou|fr|DI|59|644551565656
5ma4|Hermann Tebily|fr|L|59|735752612268
>xao|Benevento|it2
50ck|David Okereke|ng|LHJ|72|817258752659
4a5c|Luca Caldirola|it|B|69|314262597162
50j4|Leonardo Sernicola|it|DI|69|725867686570
59f7|Pietro Beruatto|it|HCB|69|795664686870
5z92|Luigi Cherubini|it|GLIF|69|686766755158
1umg|Davide Lamesta|it|IK|68|726265683146
47x5|Simone Verdi|it|GL|68|746469734351
4eq4|Stefano Scognamillo|it|B|68|714558596876
5r6m|Mattia Maita|it|FE|68|735566665965
5rda|Edoardo Pierozzi|it|DI|68|756064706162
4uqr|Giacomo Ricci|it|CH|67|633455626564
4z28|Marco Tumminello|it|LG|67|616851643567
4pgw|Jacopo Manconi|it|GHLJ|66|756563673951
56vw|Christian Kouan Oulaï|ci|FEG|66|716464696478
5iwq|Christian Dalle Mura|it|B|66|533350496765
4qvc|Raffaele Celia|it|CH|65|664257646263
59rf|Gianmarco Vannucchi|it|A|65|666261676665
5pba|Angelo Talia|it|EF|65|644657626364
>SCP||de
52gj|Felix Götze|de|BE|72|685164677273
53x7|Raphael Obermair|ph|HIJD|72|836467716571
5x8v|Laurin Curda|de|IDB|72|825870666884
5t11|Laurin Ulrich|de|FGJE|71|696169746064
5yn6|Tjark Scheller|de|BFE|71|583653547174
58ag|Oliver Batista Meier|de|GHLF|70|736668753254
5x7b|Santiago Castañeda|us|EF|70|664965686768
5meq|Nahuel Noll|de|A|69|706574727069
5x8z|Mattes Hansen|de|BEF|69|634063636970
545c|Steffen Tigges|de|L|68|596657564580
554l|Sebastian Klaas|de|FG|68|736269704953
5qpn|Gabriel Vidović|hr|HJG|68|686761742654
5x6n|Jano ter Horst|de|DB|68|733754616768
5zd8|Deniz Zeitler|de|LJGH|68|756856694056
1ncs|Luka Đurić|ba|FEG|67|605865665861
1pcf|Nyamekye Awortwie-Grant|de|B|67|752741486676
1pl4|Ruben Müller|de|GHLF|67|775765665554
4k9b|Sven Michel|de|LJGH|67|666963703369
4wu8|Tom Baack|de|FEB|67|645762646576
5dm6|Marcel Hoffmeier|de|BCH|67|754461656673
5ijf|Nick Bätzner|de|GIFK|67|686070705359
5p98|Stefano Marino|de|L|67|746449682365
5sc8|Timur Gayret|de|FGIE|67|705863715562
5we6|Jonah Sticker|de|CBDE|66|723061666163
1mv7|Clemens Lippmann|de|DICK|65|823352635867
1o04|Tristan Zobel|de|B|65|582741486574
50un|Markus Schubert|de|A|65|676362676760
5w6v|Kennedy Okpala|de|LIHG|65|866450672863
1rx2|Albert Millgramm|de|JKH|62|746352673050
1r3d|Niklas Mohr|de|C|61|624651565955
5xa0|Florian Pruhs|de|A|60|615857666150
1v4n|Lasse Eickel|de|L|59|636047562857
>xap|KV Kortrijk|be
55ch|Goduine Koyalipou|cf|L|72|757062713471
1ujg|Jellert Van Landschot|be|JKLH|71|886966704165
4b4j|Brecht Dejaegere|be|FGH|71|616971726766
4qsm|Thierry Ambrose|fr|LIG|71|787261712960
5jmm|Marko Ilić|rs|A|69|687060716865
1v9y|Ken Masui|jp|HJ|68|775761713856
1l7t|Matthew Anderson|gb-sct|CH|67|765158636064
5e37|Boris Lambert|be|EBF|67|473657616775
5m6g|Nayel Mehssatou|cl|FEDG|67|745765696255
1lk9|Sixtus Ogbuehi|ng|L|66|696952643870
1njm|Shandre Campbell|za|JKH|66|806258722750
1ujf|Lenn De Smet|be|JHIC|66|696865653658
4rzx|Gilles Ruyssen|be|B|66|423246416772
5996|Patrik Gunnarsson|is|A|66|666969656666
5yed|Rudy Kohon|fr|BD|66|673044546572
1k21|Lennard Hens|be|FE|65|566265625758
1nb2|James Ndjeungoue|cm|BC|65|743355576272
5o7o|Suf Podgoreanu|il|JKHI|65|766460663468
1uje|Liam De Smet|be|FE|64|625465636059
1vd8|Harrison Murray-Campbell|gb-eng|B|64|604342556568
4mqx|Gilles Dewaele|be|DI|64|666160576268
5b1s|Bryan Adinany|km|L|64|646542581967
1ujd|Mohamed Fofana|ci|DB|62|654856576064
5xsa|Ebbe De Vlaeminck|be|A|59|625957596258
1i82|Tristen Alliet|be|A|57|605755576058
1w5n|Guust Lamerand|be|BE|55|583248515659
>xaq|Red Star FC|fr2
55rj|Gaëtan Poussin|fr|A|72|756663787574
4sqw|Pierre Lemonnier|fr|B|71|472849597278
1jns|Damien Durand|fr|LHGJ|70|727471713761
5svk|Dylan Durivaux|fr|BDI|70|845963647081
5pmt|Balthazar Pierret|fr|EF|69|665159656874
5qma|Leonardo Buta|pt|CH|69|814960656369
57tg|Bradley Danger|fr|BFE|68|736363686675
1jnt|Ryad Hachem|fr|FHGJ|67|726165696471
1jnq|Kémo Cissé|fr|HICD|66|875960692347
4prx|Saîf-Eddine Khaoui|tn|FGE|66|516068694964
5a5u|Kévin Cabral|fr|LIGK|66|846358684560
5efh|Matthieu Huard|fr|BCH|66|694057676576
1jnv|Jovany Ikanga|fr|LG|65|776559642069
5hnu|Samuel Renel|fr|FE|65|726166695060
5teq|Josué Escartin|fr|B|65|623046456370
5tlu|Théo Magnin|ch|DEIF|65|704256656051
1pg2|Guillaume Trani|fr|GF|64|676662644057
1hzn|Elyaz Zidane|fr|BC|62|604554576362
1v8x|Yanis Benchaouch|ma|A|62|626465666260
1v5z|Sékou Guindo|ml|CH|59|744344595351
1qe1|Islamdine Halifa|fr|EF|58|594155555559
1r4v|Cheick Konaté|ci|FE|58|714255615153
>xar|Braunschweig|de2
56mb|Ron-Thorben Hoffmann|de|A|72|707062757073
51nc|Maximilian Entrup|at|L|69|736955672872
560t|Lino Tempelmann|de|FG|69|735867726668
5dzh|Kevin Ehlers|de|B|69|612951547070
5lqe|Mehmet Can Aydın|tr|DIFE|69|736265706368
1kc0|Max Marie|de|FGE|68|715868705660
4f29|Benjamin Uphoff|de|A|68|676964676768
5s10|Robin Heußer|de|FEG|68|605267706373
58ga|Aaron Opoku|de|IHGK|67|835662703961
5bsw|Florian Flick|de|EFB|67|504961636371
5e0r|Frederik Jäkel|de|B|67|562944486673
5n1t|Johan Arath Gómez|us|IGKF|67|796257713867
5sot|Fabio Di Michele Sanchez|de|CHJ|67|794456646267
5t10|Andi Hoti|xk|B|67|622746516771
5x6o|Lukas Frenkert|de|B|67|692547546872
5abu|Noah Katterbach|de|CIHD|66|684157706556
5xi1|Yann Sturm|de|HGLJ|66|766360683553
5mzp|Louis Breunig|de|B|65|742650516669
1ixj|Jovan Mijatović|rs|L|64|666254652860
5s8j|Sanoussy Ba|de|DICK|64|833958675762
5t88|Sidi Sané|de|LGHJ|64|726058674458
5x23|Damjan Kovačević|at|DIK|64|743753576248
5zrb|Samuele Di Benedetto|de|FE|64|725560686062
1r26|Jan Urbich|de|L|63|546649592660
5mci|Sidney Raebiger|de|FGE|62|625265665544
1l3c|Tristan Wagner|de|FE|61|684760625966
5xxy|Junior Arlet Zé|ch|HJI|59|715054652949
1uua|Nick Bodon|de|A|57|595758605957
1so5|Hugo Luis Afonso|lu|EBF|55|603651545358
>xas|Çaykur Rizespor|tr
56v7|Yahia Fofana|ci|A|72|727170747271
51bb|Qazim Laçi|al|FGE|71|726771736878
1l4x|Zakaria Ariss|ma|CHJ|70|774962676868
4m57|Ali Sowe|gm|L|70|746859703178
56i4|Modibo Sagnan|ml|B|70|643256567074
5wq3|Ibrahim Olawoyin|ng|FEG|70|826565736168
5xwh|Taha Şahin|tr|DI|69|764660696562
5bek|Valentin Mihăilă|ro|HGJF|68|836463693353
5g7t|Zafer Görgen|tr|A|68|686663696867
5zny|Moussa Diakité|ml|EF|68|576059656776
57fr|Tayyip Talha Sanuç|tr|B|67|544347576674
59la|Attila Mocsi|hu|B|67|633442496674
59mq|Ahmed Kutucu|tr|HLJ|67|767261684169
4te6|Taylan Antalyalı|tr|EF|66|676465656472
5wq2|Mithat Pala|tr|DCE|66|745263656064
5y68|Khusniddin Alikulov|uz|BEF|66|633347496671
5xyl|Adedire Mebude|gb-sct|IK|65|756457682457
5y7v|Dal Varešanović|ba|GFE|65|656264674055
1i15|Siaka Bakayoko|fr|B|63|622950496463
1i75|Emrecan Bulut|tr|HJ|63|695759613260
5y8g|Mame Mor Faye|sn|IK|62|736051692851
1wjn|Mustafa Coşkun Tosun|tr|L|58|705645572260
1wjo|Emirhan Yılmaz|tr|FE|58|605161644550
1jve|Habil Özbakır|tr|B|53|632839475355
1oad|Efe Doğan|tr|A|53|505853595046
>xat|Académico de Viseu FC|pt
571i|André Clóvis|br|L|72|747259682567
4pcc|Luís Silva|pt|FE|70|566771696073
1oy2|André Ceitil|pt|EF|68|634960616670
4zvg|Cihan Kahraman|tr|GF|67|696169695053
56e8|Cristian Ferreira|ar|GFE|67|716970695760
5mwu|Soufiane Messeguem|de|EF|67|654862666175
1k0v|Anthony Correia|fr|B|66|613136466873
5i9d|Mortimer|es|KJGI|64|765957662145
5mqg|Mohamed Bouldini|ma|L|64|666551593578
1v88|João Guilherme|br|KJI|63|736258633454
1vkg|Ewerton|br|A|63|636261636364
55sn|Marcos Lavín|es|A|63|606456656063
5b8j|!Robinho|pt|DK|63|735460705253
5e4t|Dominik Steczyk|pl|L|63|746255612866
5ncz|Nikolaos Michelis|gr|B|63|543442466367
1ryz|Mestanza|es|GJKF|62|705058654060
1umn|Gustavo Costa|pt|C|62|634955575857
5sdn|Tomás Domingos|pt|DI|62|724160645755
5vhv|!Paulinho|pt|L|62|636345602570
1umo|Pedro Barcelos|br|B|61|583240436264
1una|Matheus Sampaio|br|A|61|605960636062
1ubv|Rúben Pereira|pt|B|60|402535336170
1ue3|Simão Silva|pt|JGH|60|784756632849
1ue4|Gohi Lorougnon|ci|JKH|60|785253632254
1ue0|Milioransa|br|CB|59|612955525467
1un9|Tomás Silva|pt|FE|59|645262615152
>xau|FC Botoșani|ro
58e2|Sebastian Mailat|ro|HIJK|72|846968762846
54mf|Giannis Anestis|gr|A|70|706967737070
4kw6|Hervin Ongenda|fr|GF|69|756668713762
5bcy|Andrei Miron|ro|B|68|344250516781
58my|Mihai Bordeianu|ro|EF|66|636063616171
5vzi|Charles Petro|mw|EFB|66|864858626670
5wvx|Zoran Mitrov|ro|HIJK|66|806362683756
5dur|Andrei Dumiter|ro|LIGK|65|806558653867
5ilc|Lucas de Vega|br|FE|65|676166685754
5jcs|Ștefan Bodișteanu|md|HJ|65|876058673758
4zlk|Djibril Diaw|sn|B|64|363044446182
5wha|Narcis Ilaș|ro|DIK|64|814356615850
1p34|Riad Šuta|ba|B|63|593050556276
53up|Jovan Marković|ro|L|63|756152633168
5b40|Mykola Kovtalyuk|ua|L|63|536247592476
5bd6|Enriko Papa|al|EF|63|575961605970
5e5v|Alexandru Țigănașu|ro|CE|63|414860576369
5th4|Brian Jepthe Bayeye|cd|IDK|63|765060615569
1uoq|Mamadou Diarra|fr|B|62|653849486072
5706|Rijad Sadiku|ba|BDE|61|443247515975
5n3b|Miguel Muñoz|es|B|61|623452536265
5o38|Roland Idowu|ie|GKLF|60|715658644463
5smc|Ionuț Gurău|ro|A|60|606055606058
5x2c|Răzvan Creț|ro|CH|60|763757585556
1w0l|David Dinca|ro|A|53|485657634845
1kok|Denis Ștefan|ro|L|52|645241531950
>xav|SZ Peng City|cn
58h9|Filip Benković|hr|B|72|594454557181
1r85|Gabriel Xavier|br|B|71|584045477176
4gv4|Chow Tim|tw|FE|70|696869696775
4zb1|Wesley|br|L|70|666966654083
5vfs|Eden Karzev|il|EF|70|696567686681
5tid|Deabeas Owusu-Sekyere|nl|IHKJ|67|856456702572
5l45|Albion Ademi|al|HIFJ|65|796159703055
55t1|Dai Weijun|cn|FHIG|61|725962654662
5rnr|Ji Jiabao|cn|A|61|616056656158
4ri9|Jiang Zhipeng|cn|CHJ|60|565962625865
5h8w|Yang Yiming|cn|B|60|485038475877
4rie|Tang Miao|cn|DIK|59|694255615374
571q|Yao Junsheng|cn|IFGK|58|705857595556
5u4a|Peng Peng|cn|A|58|585652655857
4t9q|Yu Rui|cn|B|57|353951515569
55w5|Zhang Yufeng|cn|FE|56|634554575657
5ugn|Li Ning|cn|HIFC|56|624849614653
1o1g|Xuan Zhijian|cn|CKHI|55|622538455060
5689|Li Long|cn|HIKJ|55|664351563953
592k|Zhao Jianfei|cn|BDE|55|522537455557
5m3v|Wei Minzhe|cn|A|55|555453555555
1o4w|Shen Huanming|cn|B|53|582434395459
1o4y|Zhang Haonan|cn|A|48|494651474950
>xaw|Molde FK|no
59v3|Emil Breivik|no|FGLE|72|786667696380
4brp|Mats Møller Dæhli|no|EF|71|705768766574
4j39|Eirik Hestad|no|IFKE|70|746466725064
56ix|Birk Risa|no|B|70|745662646977
5sb7|Albert Posiadała|pl|A|70|716964697171
498n|Martin Linnes|no|DI|69|805863676366
4pqu|Vebjørn Hoff|no|EF|69|665465666671
4s9h|Eirik Haugan|no|B|68|444048596875
52l6|Halldor Stenevik|no|DIK|68|835862675970
5azy|Caleb Zady Sery|ci|HIJK|68|915562712159
1o5b|Samukele Kabini|za|CH|67|713457626571
5ae9|Mads Kikkenborg|dk|A|67|656867686568
5nxi|Mathias Løvik|no|CH|66|813957666166
5xef|Jalal Abdullai|gh|L|66|876355632765
5vc5|Fredrik Dahl|no|CBE|65|684256606468
5z1y|Oskar Spiten-Nysæter|no|HJ|65|746358662856
1i9k|Sondre Granaas|no|HFGJ|64|645661665352
1rtn|Sivert Hansen|no|B|64|553943476766
5nxj|Niklas Ødegård|no|FE|63|765959645881
1nh7|Daniel Daga|ng|EF|61|684452586061
5zp1|Trent Koné-Doherty|ie|HIJK|59|745648653042
1sc1|Viktor Bender|dk|FE|57|684459554743
1vcs|Seydina Diop|sn|KI|57|665249572846
5mse|Peder Hoel Lervik|no|A|57|585660585850
1oml|Igor Gosik|no|L|55|585742551947
>xax|FC Sion|ch
5adl|Ilyas Chouaref|mt|HILJ|72|806964753874
4a8i|Numa Lavanchy|ch|D|71|826164706371
57xx|Anthony Racioppi|ch|A|71|747068727468
586y|Baltazar|br|EF|70|675666726373
5sl4|Donat Rrudhani|xk|GFIE|70|757168713970
1p4c|Rilind Nivokazi|xk|L|69|647049652574
5133|Ali Kabacalman|ch|EF|69|595660666572
58df|Nias Hefti|ch|CHJ|69|834363696166
5c0q|Timothy Fayulu|cd|A|69|716665707166
5ni4|Kreshnik Hajrizi|xk|B|68|673351626776
1icb|Franck Surdez|ch|HGIJ|67|786461683159
4ji7|Benjamin Kololli|xk|GHLJ|67|667064715473
5i2i|Josias Lukembila|ch|HIJK|67|836159672362
585w|Jan Kronig|ch|BCE|66|703044546770
1pgv|Winsley Boteli|ch|L|65|786448631960
5o13|Théo Berdayes|ch|IGHK|65|766054662161
5ygf|Fodé Sylla|fr|FE|65|575762636167
1pnz|Lorenzo Villa|it|B|64|633142516368
4n9n|Francesco Ruberto|ch|A|64|676563636760
5nq9|Noé Sow|fr|BEF|64|543451576369
58nl|Marquinhos Cipriano|br|CHJ|63|745361635659
5pq7|Liam Chipperfield|ch|FIGK|63|705760664763
1p2x|Altin Shala|xk|KJI|61|716358612153
1nqo|Gabriele Mulazzi|it|DIC|60|714956595558
1ouc|Adrien Llukes|ch|LKG|57|705544621843
1p4e|Nevio Biner|ch|BEF|57|683843445759
1v90|Jason Almeida|pt|IK|57|685350602942
1s6x|Simon Caillet|ch|A|56|555652605555
1sri|Ryan Kessler|ch|B|55|503038365660
>xay|Sporting KC|us
5bhi|Lasse Berg Johnsen|no|FEB|72|656670696982
5js7|Moisés Mosquera|co|B|71|343150507272
5yix|André Luiz|br|IKJH|71|896757742064
55cy|Magomed-Shapi Suleymanov|ru|IGKF|70|746866733153
5jmq|Capita|ao|HIJK|68|906259702349
5o06|Jake Davis|us|DEF|68|755055616561
58zw|Emir Karić|ba|CHJ|67|694460636374
5lus|Calvin Harris|gb-eng|IHLK|66|826058643474
5hkl|John Pulskamp|us|A|65|676160676763
1nsi|Jacob Bartlett|us|EF|64|665158586261
5aol|Zorhan Bassong|ca|EFCB|63|743560636063
1nuc|Wyatt Meyer|us|B|62|613339485876
1o5u|Jansen Miller|us|B|62|573145426166
5ui5|Jayden Reid|us|CB|62|853252625170
1nsg|Ian James|us|B|61|522237415974
532a|Stefan Cleveland|us|A|61|606058596060
5wdw|Stephen Afrifa|ca|JLKH|59|726046631951
5y7n|Justin Reynolds|us|DI|59|583145535560
1sat|Kwaku Agyabeng|gh|FED|56|644155574653
1t9g|Diego Borges|br|B|56|562734355765
1uca|Or Blorian|il|B|56|402732365765
1io2|Ryan Schewe|us|A|53|555259555548
1ocj|Jack Kortkamp|us|A|53|554948565553
1rka|Cielo Tschantret|us|EF|53|613548515256
>xaz|SK Rapid|at
5dsv|Serge-Philippe Raux-Yao|fr|B|72|633555517280
5p1m|Romeo Amane|ci|FE|71|806268746772
5tco|Tonni Adamsen|dk|LG|71|797162683473
5wom|Matthias Seidl|at|GFE|71|687070705171
5alt|Tobias Gulliksen|no|GJFH|70|766669745367
5i96|Niklas Hedl|at|A|70|736569737369
5n41|Bendegúz Bolla|hu|DIFK|70|786766706370
4ywy|Jannes Horn|de|CBHE|69|722855656773
5wwe|Nenad Cvetković|rs|B|69|534452426977
5y4d|Petter Nosa Dahl|no|JH|69|876463723556
1lus|Nikolaus Wurmbrand|at|KLI|68|886558693161
576z|Jean Harisson Marcelin|mg|B|68|593952536871
1jki|Dominic Vincze|at|B|67|754555556770
5h30|Ercan Kara|at|L|67|706852602786
5pnz|Ange Ahoussou|ci|BC|67|613352556772
1k42|Jakob Schöller|at|BD|66|853754596569
1nhs|Andrija Radulović|me|IK|66|796462692963
1pac|Claudy Mbuyi|fr|L|66|826652643067
4iex|Louis Schaub|at|GIFK|66|516467694161
51yk|Paul Gartler|at|A|66|666463696667
59tl|Marco Tilio|au|GIHF|66|836163714456
5ech|Yusuf Demir|at|IGKF|66|726163741946
1lwl|Furkan Demir|tr|DCIH|65|694259606264
58vv|Jonas Auer|at|CH|65|755563576073
5x29|Nicolas Bajlicz|at|FEG|65|685865725754
5odp|Moritz Oswald|at|FEDG|64|676060646169
1stg|Moulaye Haïdara|ml|KLI|62|816054643343
1ldt|Amìn-Elias Gröller|tn|B|61|622541406170
1nhi|Eaden Roka|at|DI|59|783952545452
1j4f|Laurenz Orgler|at|A|58|585759625856
1kwm|Benjamin Göschl|at|A|56|544957635455
>xb0|Shanghai Port FC|cn
5goe|!Leonardo|br|L|72|767260723675
546o|Mateus Vital|br|EFG|71|776670756374
4tav|Yan Junling|cn|A|68|686867666868
4aw5|Jiang Guangtai|cn|B|67|793648636678
52mf|Melendo|es|GFIE|66|706367685761
5aiu|Jaume Grau|es|FE|66|656164676774
1k6x|Prince Ampem|gh|JIHK|65|916559652854
567k|Wei Zhen|cn|B|65|663453546373
5m4b|Liu Zhurun|cn|HLIJ|65|825955653955
4qv9|Wu Lei|cn|ILKG|64|736760663766
55ab|Gabrielzinho|br|HJ|64|715956713661
1s5g|Jean Claude|tg|FGE|63|645663646464
57ks|Li Shuai|cn|CH|63|804156645672
1n7x|Yang Xi|cn|DCF|62|752649545774
4tb0|Wang Shenchao|cn|DCIH|61|623252595769
54vt|Liu Ruofan|cn|ILKG|61|735555614170
1j35|Umidjan Yusup|cn|BD|60|702533406068
567x|Zhang Yuan|cn|FEB|60|644557615868
5rl5|Lu Yongtao|cn|EFG|59|665452595466
4au8|Zhang Linpeng|cn|BD|58|475456535673
567j|Chen Wei|cn|A|58|585753605855
1o4i|Kuai Jiwen|cn|GF|57|734351563656
1o4k|Li Xinxiang|cn|JIHK|57|835244582454
1j59|Matt Orr|hk|L|56|585839562053
4t9h|Yue Xin|cn|CH|56|572443545458
4tbk|Fu Huan|cn|DCBF|56|493555585850
5ipf|Wang Zhen'ao|cn|DCIH|56|595048585244
4tbr|Yang Shiyuan|cn|FE|54|644053595659
1j42|Bao Shimeng|cn|CD|53|712434514843
1o4m|Li Zhiliang|cn|A|48|495150474946
>xb1|Rosenborg BK|no
5h48|Simen Bolkan Nordli|no|HIFJ|72|716969715571
1ijp|Tomáš Nemčík|sk|B|71|554055567277
49a9|Jonas Svensson|no|DCF|70|735865686777
4dvo|Ole Kristian Selnæs|no|FEB|70|576670686779
59gh|Emil Ceïde|no|HJLG|70|766162733357
4s9j|Aslak Fonn Witry|no|DCIH|69|785664646468
56im|Adrian Nilsen Pereira|no|CDHI|69|825863676272
4mix|Dino Islamović|me|L|68|507058643573
1ihw|Dávid Ďuriš|sk|ILFK|67|776462673755
1ko7|Amin Chiakha|dz|L|67|756560682977
4ky9|Iver Fossum|no|FG|66|686465676272
5pp1|Mark Mampassi|ru|B|65|674053556469
1kfa|Mads Bomholt|dk|FLIE|64|625763655956
57me|Leopold Wahlstedt|se|A|64|646262646463
59kk|Jonas Mortensen|dk|DC|64|704258626158
5js8|Mikkel Ceïde|no|B|64|642650536375
5z35|Jesper Reitan-Sunde|no|JKHI|63|845658643646
1jvd|Tobias Solheim Dahl|no|CB|62|725157605964
5bkr|Rasmus Sandberg|no|A|62|616059636160
5u4i|Noah Donovan Sahsah|dk|HIJ|62|755655652448
1jgc|Håkon Volden|no|B|61|572645516067
5px7|Johan Bakke|no|FE|60|565558605545
1q2n|Haakon Ingdal Sørum|no|A|56|555457555557
1owc|Elias Slørdal|no|FG|55|454552564750
1q2m|Aleksander Borgersen|no|GF|54|654452574448
>xb2|Atlante FC|mx
5lzd|Aarón Quirós|ar|BC|72|704961666979
52u6|Martín Sarrafiore|ar|HFJG|70|746766705559
5g07|Jhojan Julio|ec|JGHF|69|866464716068
5hfr|Martín Fernández|uy|EFB|69|676365696572
5e9s|Walter Clar|py|C|67|614361656569
5kah|Luis Calzadilla|mx|KJGI|67|686065665358
44uy|Oscar Jiménez|mx|A|66|676763676763
5h27|Eugenio Pizzuto|mx|FE|66|515666646156
1u8z|Jordan García|co|A|65|696261676964
1vfq|Walter Portales|us|DI|65|684553646165
1u9r|Hardy Meza|mx|FE|64|705762626062
1u9t|Luis Puente|mx|L|64|676453573269
551q|Eduardo Tercero|mx|B|64|713653636466
1u60|Joaquín Moxica|mx|L|63|636548582558
1u9s|Edgar Jiménez|mx|IHDC|63|675661624958
5k5i|Luis Gustavo Sánchez|mx|BC|63|573538416564
5oxh|Nico Carrera|us|B|63|582940446366
1u7x|Cristóbal Alfaro|mx|B|62|573341436262
5imn|Armando Escobar|mx|CBH|62|605254636356
1jix|Jairón Charcopa|ec|LK|61|766258633262
1ubd|Maximiliano García|mx|FE|61|664860596058
1ubo|José Daniel González|mx|GKIF|61|695357624255
1vfp|Leonardo Mejía Soto|mx|FE|61|634561596158
1vho|Octavio Vázquez|mx|GF|61|595365634455
2hiw|Christian Bermúdez|mx|HGJ|61|506563633037
5imo|Javier Ibarra|mx|HFGJ|61|646255623450
1u7u|Ari Contreras|mx|CH|60|673752565764
1vfo|Axl Padilla|mx|CH|60|654346535961
5z5h|Diogo Bagüí|ec|B|59|632537415864
1vfs|Gilberto Adame|mx|KI|58|665952623354
>xb3|Mohun Bagan SG|in
5nhp|Alberto|es|B|72|493852527273
4jrc|Jamie Maclaren|au|LGF|71|777061693570
5965|Subhasish Bose|in|CBH|69|624056586880
5bk9|Rahul Bheke|in|BDCE|68|553556516677
4yyk|Lallianzuala Chhangte|in|IKLG|67|885764653764
542f|!Robinho|br|HLJG|67|756862692758
5964|Vishal Kaith|in|A|67|646666696467
1r7n|Samir Zeljković|ba|EBGF|66|642646526871
5bl8|Manvir Singh|in|IHKJ|65|796060593574
5fl3|Liston Colaço|in|HIJK|65|826259612157
5frc|Asish Rai|in|DIEK|65|734259625764
5keq|Mehtab Singh|in|BDCE|65|563245336473
5frk|Lalengmawia Ralte|in|FEB|64|545259626070
4xkk|Dejan Dražić|rs|HFGJ|63|756059634665
596a|Anirudh Thapa|in|FEG|59|574959605665
5b2m|Sahal Abdul Samad|in|FHIG|58|604659614959
5fl0|Deepak Tangri|in|EFB|58|583850525474
5psu|Kiyan Nassiri|in|LIFG|57|535947582252
5y3q|Abhishek Singh|in|CDH|57|763342545057
5swm|Alex Saji|in|BDE|55|553141445566
5y3r|Suhail Bhat|in|L|53|575543531750
1itz|Syed Zahid|in|A|52|584853595845
5psx|Abhishek Suryavanshi|in|FEB|51|514453553841
1rvj|Priyansh Dubey|in|A|50|505254495053
1ss2|Umer Muhthar|in|C|50|582635464749
1imi|Sayan Banerjee|in|HJI|48|624443482842
>xb4|Breidablik|wis
5s2p|Agla María Albertsdóttir|is|JKHI|72|737169723564
5s2j|Elísa Viðarsdóttir|is|D|70|713359646965
5s2q|Berglind Björg Þorvaldsdóttir|is|L|70|717056703670
1uqt|Barbára Sól Gísladóttir|is|CDH|69|684161586466
1uqq|Kristín Dís Árnadóttir|is|B|65|522746456669
1uqr|Elín Helena Karlsdóttir|is|B|64|623041506563
5tc7|Karitas Tómasdóttir|is|FE|64|665461646362
1uqu|Edith Kristín Kristjánsdóttir|is|IDK|63|734860615653
1uqv|Líf van Bemmel|is|DI|63|704453595960
1uqw|Mikaela Nótt Pétursdóttir|is|B|63|613147506561
1uqz|Herdís Halla Guðbjartsdóttir|is|A|63|666259666664
5vpp|Ólöf Sigríður Kristinsdóttir|is|L|63|706455632666
5zol|Bryndís Arna Níelsdóttir|is|L|63|686454632355
1uqy|Sunna Rún Sigurðardóttir|is|IK|62|735559594752
1uqs|Hrafnhildur Ása Halldórsdóttir|is|LIGK|61|646356613850
1ur3|Taylor Kane|us|A|60|645856636458
1ur0|Katie Duong|us|FE|59|614957625556
1ur2|Dórothea Ósk Haraldsdóttir|is|GF|58|664656623240
1ur1|Olga Ingibjörg Einarsdóttir|is|B|56|592838415757
>xb5|Górnik Zabrze|pl
5sda|Lukáš Sadílek|cz|FEG|72|696371746768
4b70|Rafał Janicki|pl|B|71|533656527180
4saz|Jarosław Kubicki|pl|EF|71|736168686874
5n9r|Paulo Bernardo|pt|FEG|71|717073716775
4udo|Erik Janža|si|CH|70|715470666569
551c|Michal Sáček|cz|D|70|736368716670
1j4r|Ondřej Zmrzlý|cz|CJ|69|706369666469
1k0c|Maksym Khlan|ua|HJIK|69|826062724863
4pxi|Paweł Bochniewicz|pl|B|69|402552496970
52c0|Josema|es|B|69|674263606972
5pco|Peter Federico|do|KJIH|69|736263733841
1qsl|Erik Prekop|sk|LKJI|68|676655642974
5aju|Sondre Liseth|no|LGF|68|637161663069
5gmb|Kacper Urbański|pl|FHJE|68|756466745353
5qdn|Taofeek Ismaheel|ng|IHKJ|68|846263682552
5hen|Janis Antiste|fr|LGF|67|756662693161
5mv9|Maximilian Dietz|us|EFBG|67|632650576771
5n54|Philipp Schulze|de|A|67|646562716466
56hl|Roberto Massimo|de|IHGK|66|835857695361
58p2|Michał Rakoczy|pl|GJHF|66|776365684158
1lky|Bruno Durdov|hr|KI|64|796557693457
5z55|Yvan Ikia Dimi|fr|HILJ|64|776154672143
1uk5|Michał Synoś|pl|B|63|643145556266
1uk6|Patryk Warczak|pl|DI|63|684459605762
4tfd|Tomasz Loska|pl|A|62|616364656160
1p0t|Bastien Donio|fr|EF|59|664750595961
1pss|Piotr Pietryga|pl|A|53|565358505650
>xb6|IK Sirius|se
5srk|Isak Bjerkebo|se|HILJ|72|866563723070
5l1n|Tobias Anker|dk|B|69|683954576780
5wrh|Marcus Lindberg|dk|FEG|69|666366666270
520c|Oscar Krusnell|se|CH|68|813959616267
5fz0|Joakim Persson|se|IHKJ|68|896057672266
5vit|Melker Heier|se|EF|68|776263696175
4vst|Henrik Rönnlöf Castegren|se|DBI|67|583657576775
1i7z|Mohamed Soumah|gn|B|66|582648386766
1iyf|David Ćelić|se|A|66|646762666465
5xz2|Otso Liimatta|fi|HGIJ|66|695867664540
1ilz|Jesper Uneken|nl|L|65|686453603164
1pwi|Neo Jönsson|se|IK|65|686061672553
4gkv|Simon Sandberg|se|B|64|614260576271
5kjy|Ismael Diawara|ml|A|64|646262666463
5krl|Noel Milleskog|se|IHLK|64|815855632850
5o3p|Adam Wikman|se|EFB|64|475858636251
1jce|Victor Ekström|se|DCE|62|593852596060
1o7u|Victor Svensson|se|GFE|62|715754615356
1pkw|Odera Samuel Adindu|ng|LKI|62|746149622158
1qur|Matthias Nartey|nl|GF|62|765658633765
5x93|August Ljungberg|se|HJ|62|825655612459
1mdp|Charlie Nildén|se|EFG|58|615051585361
1uzb|Villy Strindlund Larsen|se|A|56|555852605554
1ua7|Elliot Eld|se|B|54|512535385456
>xb7|Barracas Central|ar
5ulu|Rodrigo Insua|ar|CHJ|72|816266636768
5gje|Juan Espínola|py|A|71|756768707571
5pwz|Iván Tapia|ar|FEG|71|687269715371
51us|Yonatthan Rak|uy|B|70|663955547065
5qe1|Facundo Bruera|ar|L|70|547452612877
5ttp|Gonzalo Morales|ar|L|70|826754642567
4kop|Fernando Tobio|ar|B|69|453053476876
4mnt|Dardo Miloc|ar|EF|69|504660646776
4pv8|Nicolás Orsini|ar|LKGI|69|706957643268
4sx4|Damián Martínez|ar|DIK|69|726265706572
4yek|Esteban Rolón|ar|FEG|69|555366726566
50n0|Gonzalo Maroni|ar|GLHF|69|705769754357
5239|Norberto Briasco|am|JLKH|69|786564693670
53ve|Marcelo Miño|ar|A|69|726656657271
4tgx|Rafael Barrios|ar|DIK|68|673658636964
4uz1|Lucas Gamba|ar|LGF|68|766869692868
561s|Nicolás Demartini|ar|B|68|612946496974
5feh|Rodrigo Bogarín|py|GFHE|68|726265702266
5h07|Jhonatan Candia|uy|LKI|68|737163683562
5ult|Nicolás Capraro|ar|B|68|693351586874
5zx3|Tomás Porra|ar|FCIE|68|645567745153
1n74|Kevin Jappert|ar|BDE|67|704050536671
56o9|Elías Pereyra|ar|CH|67|823254666165
5pvt|Carlos Arce|ar|EF|67|686263616665
4l8u|Yeison Gordillo|co|EF|66|414456606478
4q31|Gastón Campi|ar|B|66|494560576378
1n70|Juan Barbieri|ar|L|65|616943602964
5s3e|Manuel Duarte|ar|FGH|65|746463684756
1mp4|Iván Guaraz|ar|EF|63|774558596062
5u49|Maximiliano Puig|ar|IFEK|62|575363616157
1nfc|Enzo Taborda|ar|JH|61|724857693748
1s9a|Tomás Lavezzi|ar|FE|57|644456605350
5lu9|Wilfredo Rivera|pr|HJ|57|774251582541
1noj|Juan Pablo Insúa|ar|A|56|585554575856
>xb8|Querétaro FC|mx
5v45|Santiago Homenchenko|uy|EFB|72|766265646879
5k9d|Mateo Coronel|ar|LJGH|71|857170673767
5ntr|Iker Benito|es|JIHK|71|796368725765
5vpq|Lucas Abascia|ar|B|71|533648497272
445o|Diego Reyes|mx|B|70|463643527170
5kq2|Enzo Giménez|py|DI|70|785765676462
1u8q|Alí Ávila|mx|L|68|736857673061
49ql|Guillermo Allison|mx|A|68|657066666567
5kol|Carlo Adriano|es|FEB|68|546266696358
1lua|Paulo Victor|br|CHJ|66|744363685865
1u5s|Bernardo Parra|mx|EF|66|594057596672
1u8t|Jean Unjanque|sn|ID|65|685662654263
1mce|Bayron Duarte|co|DC|64|693251575957
4z39|José Hernández|mx|A|64|646762646465
51qm|Daniel Parra|mx|CBH|64|664658646252
4q3o|Eduardo Pérez|mx|L|63|626153602859
1u8p|Juan Eduardo Robles|mx|JH|62|666060653345
4id6|Carlos Villanueva|mx|DB|62|595057586169
1u8s|Waldo Madrid|mx|EB|61|664154556069
1u8u|Juan Pablo Cázares|mx|JH|61|675860623061
5mbl|Érik Dueñas|mx|FED|60|703556695740
>xb9|Liaoning FC|cn
5veu|Jeffinho|br|HIJK|72|865864763553
4zrt|Takahiro Kunimoto|jp|KFI|70|816469744570
52ly|Pavle Vagić|se|B|69|705463676877
5h5o|Guy Mbenza|cg|L|68|816850662369
4r5u|Li Tixiang|cn|FEB|65|665666635776
5b3x|Yan Dinghao|cn|FGE|64|685562645467
56bx|Chen Binbin|cn|HJC|63|835858624069
566r|Yuan Mincheng|cn|B|61|612436346476
4r6d|Han Rongze|cn|A|60|605957596059
50as|Zhang Yan|cn|A|60|605852636059
5bxs|Dilmurat Mawlanyaz|cn|DCE|60|794950615261
504p|Pan Ximing|cn|B|59|613250485965
4t9m|Gao Jiarun|cn|BEF|58|713847575670
5dhz|Li Haoran|cn|HC|58|784851654659
4tbq|Xu Dong|cn|CBE|57|652938475767
53q1|Li Peng|cn|B|54|342842365559
5685|Tian Yinong|cn|EF|54|373148535450
4rk9|Zang Yifeng|cn|HJ|53|565153572835
579k|Liu Guobo|cn|IHLK|53|714746504062
5rhv|Tian Yuda|cn|LH|52|525338491758
>xba|UTA Arad|ro
5wd5|Alin Roman|ro|GFE|72|746871743459
1k18|Dmytro Pospelov|ua|B|69|385654556975
1p1v|Din Alomerović|mk|CH|68|844364646263
53du|Hakim Abdallah|mg|LIJG|68|796458633777
1jv8|Marius Coman|ro|L|67|636452633172
5pta|Marinos Tzionis|cy|HJIK|67|765459712642
5e66|Jayson Papeau|fr|HGIC|66|806162683864
5rvi|Andrei Gorcea|ro|A|66|646463706464
57yn|Peter Ouaneh|fr|B|65|603048456478
5tcc|Richard Odada|ke|EF|65|504555596473
5744|Alexandru Benga|ro|B|64|343645376476
5jn8|Andrea Padula|ro|CDHI|64|583852596267
5rw0|Sota Mino|jp|EF|64|565057596273
1k1f|Andrei Dorobanțu|ro|D|63|755656605964
51mc|Răzvan Oaidă|ro|FEB|62|655760616367
5bfs|Árpád Tordai|ro|A|62|606065616062
5bg6|Alexi Pitu|ro|JH|62|725563663655
1mh6|Denis Țăroi|ro|KGIF|61|765357623139
1uoh|Ismet Sinani|xk|LJH|61|636150572059
5uls|Robert Badescu|ro|CB|61|673852526069
1t37|Andrei Tolcea|ro|JH|53|715046542653
1vnm|Denis Ile|ro|KI|53|695247532845
1n8b|Alexandru Matei|ro|GF|52|694247573536
1vyl|Alexandru Popescu|ro|A|51|485756524846
>xbb|Cádiz CF|es2
1lcd|Izeta|es|LJH|71|677262672675
4cd7|Suso|es|KGIF|71|647074723252
5h2m|Javi Castro|es|BD|71|633248637175
5zd4|Damián Rodríguez|es|EF|71|705967696872
1q8q|Manu Fernández|es|B|70|594356577068
1qfh|Iuri Tabatadze|ge|KHIJ|70|807465715160
4twz|Ezkieta|es|A|70|686967706867
5u41|Cristian Gutiérrez|es|CHJ|70|816267706567
5vz6|Giorgi Gocholeishvili|ge|DI|69|755563696270
1mob|García Pascual|es|LG|68|696656662874
4ua4|David Gil|es|A|68|686766686867
4yqg|Ontiveros|es|JHGL|68|647070682946
5l5g|Iker Recio|es|B|68|724054546776
1l9d|Antoñito Cordero|es|JKHI|67|786463693257
1lpg|Bojan Kovačević|rs|B|67|793945576573
553q|Rominigue Kouamé|ml|FEB|67|585964706866
5uor|Jerónimo Domina|ar|L|67|806957713957
5ytg|De la Rosa|es|KJIH|67|796258673055
5xp8|Sergio Arribas|es|CBE|66|703057606468
1r2h|Ibon Sánchez|es|GF|65|656665664558
1q8l|Efe Aghama|ng|JH|64|825156702340
1ml7|Juan Díaz|es|DI|63|692757595959
1pds|Joaquín González|es|EF|63|664959595970
>xbc|NorthEast United|in
1lco|Alaeddine Ajaraie|ma|LIHG|71|787255692357
4joe|Nikola Ninković|rs|GF|66|686565672857
5ynp|Macarton Louis Nickson|in|FEG|66|635958655839
5kp6|Gurmeet Singh|in|A|65|646366646466
4fcq|Satrústegui|es|CB|64|604655566375
5n31|Ethyan|es|L|64|656458593064
5nvr|Moyano|es|FEG|63|625961605963
5mz6|Abdul Rabeeh|in|IDK|56|684850574450
5tm8|Jithin Subran|in|IHJK|56|775149563353
1keb|Mayakkannan Muthu|in|EFI|55|643854574956
5bm6|Redeem Tlang|in|IDH|55|754548552957
5u48|Parthib Gogoi|in|ILK|55|805046552553
5y6a|Asheer Akhtar|in|BDE|54|503342425171
5bkk|Tondonba Singh|in|CH|53|603537484961
1qoi|Lalbiakdika Vanlalvunga|in|L|52|585236501944
5y42|Buanthanglun Samte|in|CH|52|603146504554
5y43|Dinesh Singh|in|DBCE|52|552435425168
1ieq|Ankith Padmanabhan|in|LK|51|635238511947
1lyx|Danny Meitei Laishram|in|HIJ|51|684643522344
1n7p|Mohammed Arshaf|in|FGE|51|583549554849
5vbr|Mark Zothanpuia|in|CHFE|51|573547484558
5ymd|Dipesh Chauhan|in|A|51|605145526046
1qrh|Lalrinzuala Lalbiaknia|in|L|50|555237521840
5z0u|Robin Yadav|in|DE|49|442531415255
5y45|Fredy Chawngthansanga|in|GF|48|574045543243
5yno|Bekey Oram|in|DFIG|48|573746524234
>KSV||de2
1mq2|David Zec|si|B|71|654049587077
4jtt|Jonas Meffert|de|EF|71|514863666975
5ebe|John Tolkin|us|CHJ|71|834868696167
4aop|Steven Skrzybski|de|GLF|70|767465714065
51yc|Giorgi Kvilitaia|ge|L|70|636859683674
5mw2|*Phil Harres|de|L|70|737150603373
5tvd|Jonas Therkelsen|no|GHLF|69|846164745367
5ybr|Adrián Kaprálik|sk|ILGK|69|876159713363
1kf9|Kasper Davidsen|dk|EF|68|634860646273
1mzl|Hiroki Sekine|jp|DI|68|733154616573
1n6q|Ivan Nekić|hr|BD|68|673649526774
589t|Timon Weiner|de|A|68|706763717065
5wru|Lasse Rosenboom|de|DIK|68|704758616774
5x3b|Marko Ivezić|rs|B|68|663956566874
5n9o|Guillermo Balzi|ar|GF|67|676562685460
5p96|Gyan de Regt|nl|JLHG|67|886359692866
4lus|Sebastian Schonlau|de|B|66|434153586769
5o0p|Faride Alidou|de|IJLK|66|815958702863
1kfx|Andu Kelati|de|GF|65|625664693338
1psu|Taisei Abe|jp|EFB|65|705057656068
5wno|Frederik Roslyng|dk|B|64|592741486467
1t44|Ikem Ugoh|de|EF|63|645159646260
4wnb|Marcel Engelhardt|de|A|63|675861656764
5zg4|Marcus Müller|de|L|63|526246583584
1p6q|Hamza Muqaj|xk|FE|61|654060605764
5zam|Lio Rothenhagen|de|A|60|625957626259
1p6r|Leon Parduzi|xk|CH|59|713453635651
1v6p|Moritz Reimers|de|JGKH|59|675755622746
1v8e|Tayar Tasdelen|de|GKF|57|614956633149
1v6q|Ben Schmit|lu|A|56|585953565859
1v8d|Caspar Medlin|de|B|56|622439335662
>xbd|Djurgårdens IF|se
1pco|Bo Hegland|no|GL|71|776768713569
1nbj|Matias Siltanen|fi|EF|69|715561646270
4qz4|Jacob Rinne|se|A|69|706575727063
5hx7|Kristian Lien|no|L|69|816749632173
50yi|Jeppe Okkels|dk|HJ|68|846463683767
56ry|Hampus Finndell|se|EF|68|636162636578
5gr6|Miro Tenho|fi|B|68|412348496875
4srn|Piotr Johansson|se|DI|67|815057616180
535b|Lukas Jonsson|se|A|67|696664676968
56rr|Adam Ståhl|fi|DIK|67|775763606276
5ksk|Oskar Fallenius|se|IHKJ|67|875759662059
1i34|Patric Åslund|se|IFKG|66|706263645168
5p9p|Daniel Stensson|se|EF|66|416065636170
5vmk|Mikael Marqués|se|B|66|712741586575
4kqh|Jacob Une|se|B|65|464453496572
5t6a|Nino Žugelj|si|KI|65|766058683369
1i2v|Max Larsson|se|CHJ|64|695358615864
1vcz|Christos Almyras|gr|FE|64|685860636367
5zce|Peter Langhoff|dk|FE|63|675459645961
>xbe|Recoleta|sud
1t2r|Wilfrido Báez|py|IKFG|71|696770702658
1it5|Aldo González|py|HLJ|70|796462714252
1t2u|Nelson Ferreira|py|A|70|707360667071
1t2v|Nicolás Marotta|ar|B|69|602842407075
1pa8|Lucas Monzón|ar|BC|68|642353517067
4ovo|Alejandro Silva|uy|FIEK|68|716570696167
1t2s|Facundo Echeguren|py|D|67|754657576463
1t2t|José Espínola|py|EFB|67|755053587071
4h9p|Luis Cardozo|py|B|66|463545526967
1j7h|Kevin Parzajuk|py|L|65|736261624670
1t2w|Pedro Ríos|py|CHJ|65|783453615760
4l9t|Dairon Mosquera|co|C|65|723958606171
5rtb|Juan Alexander Franco|py|FE|65|695459666471
4ase|Marcelo Cañete|ar|GHFJ|64|426469643252
5ke1|Oscar Toledo|py|A|64|656259696561
5qd5|Richart Ortiz|py|L|64|656350632061
5zwy|Paul Charpentier|ar|L|64|626641602267
1lr2|Andrés Marsengo|ar|A|62|665863666659
1t53|Juan Núñez|py|B|62|613735396370
1tce|Marcos Pereira|py|B|62|592547516266
5v6e|Ronal Domínguez|py|EF|62|614758606162
1t2x|Claudio Garay|py|FE|61|624461566164
1t31|Eliezer Barreto|py|C|61|674750545966
1t51|Claudio Figueredo|py|D|61|643548516261
1t55|Blas Marcelo Medina|py|D|61|634949566060
1t4y|Luis Mario Mendoza|py|C|60|654248575759
1tsr|Carlos Vera|py|EF|60|584049506367
1su0|Julio Domínguez|py|B|59|622930366162
1t2z|Manuel Schupp|py|HJ|59|675656583555
1t30|Héctor López|py|IHKJ|58|675653583351
1t4x|Brahian Ferreira|py|IK|58|755554572652
1t4z|Thiago Vidal|py|L|58|625942562154
1t50|Juan José Falcón|py|JH|58|675750612748
1t52|Fernando Galeano|py|FE|57|635256575661
1tcl|Giuseppe Guggiari|py|HJ|57|724352564250
1tsp|Mathías Masi|py|KI|56|715349573342
>xbf|Melb. Victory|au
3tew|Juan Mata|es|GIFK|71|386677753434
4hf0|Philipp Ziereis|de|B|69|562454556880
52sa|Denis Genreau|au|EFG|68|606266666367
48nb|Jason Davidson|au|CBH|66|595162646470
5lks|Keegan Jelacic|au|IHGK|66|786061665575
5wam|Jordi Valadon|au|EF|66|625059636351
49pu|Brendan Hamill|au|B|64|354151506565
56ww|Louis D'Arrigo|au|EF|64|714961626062
5ymk|Matthew Grimaldi|au|IHGK|64|705862644562
1m67|Santos|br|HIJK|63|736157622352
4j37|Tom Lockyer|gb-wls|B|63|433552556265
535r|Harrison Sawyer|au|L|63|616245553482
4ibk|Jack Duncan|au|A|61|626058606257
5sfe|Jack Warshawsky|au|A|58|605352606056
5xg3|Franco Lino|au|CH|58|894241565167
5xfy|Joshua Inserra|au|D|56|562745465557
1iep|Harrison Shillington|au|D|53|532843525144
1r6q|Xavier Stella|au|EF|53|623948505154
1kg0|Daniel Graskoski|au|A|52|485845494849
1r6r|Oliver Dragicevic|au|FE|52|694151524253
>xbg|SK Beveren|be
3v33|Christian Brüls|be|GF|71|596974725162
5lde|Johannes Schenk|de|A|70|706767717068
1sx9|Jearl Margaritha|cw|JKHI|69|846664723358
1tc5|Lennart Mertens|be|L|69|567156552878
4ibd|Bruno Godeau|be|B|69|333559517272
5ao8|Sieben Dewaele|be|EF|68|664766686463
5s2c|Viktor Boone|be|B|68|532751546774
5sq8|Cheick Condé|gn|FE|68|676563697072
1tc3|Guillaume De Schryver|be|GF|67|606568684258
4f5p|Laurent Jans|lu|D|67|604963616767
52c2|Christophe Janssens|be|C|66|653364606470
53wm|Kurt Abrahams|za|KGJI|66|806359704059
52kn|Dante Rigo|be|EF|65|465868676159
5ump|Chris Lokesa|be|JGKH|65|805759683852
5xpg|Jannik Robatsch|at|BCE|65|663149506564
5nyj|Ilyes Najim|fr|JKH|64|736260673239
5taq|Yoni Gomis|fr|B|64|572750556464
1nb9|Elohim Kaboré|ci|L|63|846149631758
1tc4|Ferre Slegers|be|KI|63|715962653649
58f8|Dominic Thompson|gb-eng|CHIJ|63|744057595765
5uh4|Léandre Kuavita|be|FG|63|635860646073
5ekg|Maxim Deman|be|A|61|655956626557
5r82|Noah Mawete Kinsiona|cd|EBF|60|673148535968
1v0j|Josua Lusamba|cd|A|58|595554625953
1voq|Milan De Schutter|be|A|57|605147596062
1v0k|Tibe S'Jongers|be|EF|54|613850535157
1v0l|Junior Diouf|sn|L|54|655738431863
>xbh|Laval MFC|fr2
421j|Francis Coquelin|fr|FE|71|506572707365
42r7|Mamadou Samassa|ml|A|71|716866697173
5589|Cyril Mandouki|fr|EFB|68|395363626575
5ewn|Sam Sanna|fr|FEC|68|755868736361
5lhx|Malik Sellouki|fr|FIGK|68|746868735967
5nah|Jules Gaudin|fr|CH|68|655562656465
50yx|Teddy Bouriaud|fr|FE|66|615669676154
5edn|Aboubacar Lô|sn|BD|66|503542456868
5rsd|Julien Maggiotti|fr|GFL|66|586465685780
1lf4|Sidi Bane|sn|B|64|694855536265
4wqd|Aboubakary Kanté|gm|L|64|886256622376
54su|William Bianda|fr|B|64|422843506373
1pwv|Ethan Clavreul|fr|HGCF|63|635559674061
4a3d|Maxime Hautbois|fr|A|63|616562646162
5x7o|Trévis Dago|fr|L|63|776345631861
1pcr|Mattéo Commaret|fr|BC|62|643040456563
1pkl|Corentin Fatou|fr|L|62|756152613055
1r3x|Joseph Layousse Samb|sn|C|62|643652546166
1vw0|Esteban Mouton|fr|D|61|612952535758
1vw1|Hermann Esmel|fr|EBF|61|613653545669
1mo8|Aymeric Faurand-Tournaire|fr|L|60|686049622161
1s08|Mathys Houdayer|fr|FE|60|575453575863
5xdr|Noa Mupemba|fr|LJ|58|636146552558
1kba|Chafik Gourichy|fr|GDKF|57|845051654040
1w75|Mamadou Sidibé|fr|D|57|602947465554
>xbi|Cracovia|pl
44vv|Mateusz Klich|pl|FEGB|71|586872706376
4xbu|Dominik Baumgartner|at|B|71|703553517279
5g8t|Ajdin Hasić|ba|IKGL|71|825970743856
5vpd|Mauro Perković|hr|CHBE|71|763660636874
51bx|Otar Kakabadze|ge|DIK|69|805668696276
4rzw|Sebastian Madejski|pl|A|68|676968676767
5lma|Amir Al Ammari|iq|FE|68|685969666272
1jm8|Vincent Burlet|be|HCJF|67|596364676660
59lm|Gustav Henriksson|se|B|67|633953556776
5abd|Filip Marchwiński|pl|GF|67|646365674059
5bih|Martin Minchev|bg|JLH|67|826660663473
5rya|Dominik Piła|pl|DIBK|67|755559606468
5rzu|Sayfallah Ltaief|tn|HJLG|67|845961703563
5bgz|Mateusz Praszelik|pl|FEG|66|706365696263
5lwr|Brahim Traoré|fr|B|66|693043496572
5t3r|Dijon Kameri|at|GFLE|66|726563713864
4z43|Henrich Ravas|sk|A|65|656564646564
5now|Mohamed Berte|be|LKJG|65|836457662057
5y35|Kahveh Zahiroleslam|us|LG|65|786052643767
5msp|Karol Knap|pl|FEG|64|635762645768
1scm|Beno Selan|si|EF|63|704661636157
430z|Kamil Glik|pl|B|62|313243516066
5w9w|Wiktor Bogacz|pl|L|62|686841543166
1sk6|Mateusz Tabisz|pl|IFHD|58|674559584751
5xqp|Kacper Śmiglewski|pl|L|57|505648592363
1vid|Jakub Chrapusta|pl|A|54|525851515252
1pzk|Konrad Cymerys|pl|A|53|545456535450
>xbj|Wycombe|en3
44xf|Steve Cook|gb-eng|B|71|333455567276
4e6v|Jack Grimmer|gb-sct|DB|67|735357636575
4ev3|Cauley Woodrow|gb-eng|LG|67|546959653066
4qod|Fred Onyedinma|ng|IHKJ|67|816561665071
538e|Dan Casey|ie|B|67|473647526677
4cqq|Josh Scowen|gb-eng|EF|66|535563656371
4us2|Daniel Harvie|gb-sct|CBH|66|734758626272
51y7|Aaron Morley|gb-eng|EF|66|686267656269
54i7|Luke Leahy|gb-eng|EFC|66|556366606275
56y9|Conor Hazard|gb-nir|A|66|666563676665
5dk2|Anders Hagelskjær|dk|B|66|544859596574
5do9|Caolán Boyd-Munce|gb-nir|EF|66|625863646466
5mq3|Connor Taylor|gb-eng|B|66|572948496576
5bm0|Taylor Allen|gb-eng|BC|65|775362616374
5f6y|Armando Quitirna|gw|IDK|65|786159705050
4knz|Matt Macey|gb-eng|A|64|666364626663
57zv|Ewan Henderson|gb-sct|FEG|63|565864635357
5n8z|Jamie Mullins|ie|GFE|63|735862665455
5tl6|Emre Tezgel|gb-eng|L|63|716347613366
5yiv|Mikki van Sas|nl|A|63|626663616261
1kzp|Silko Thomas|gb-eng|HIJK|62|775557663550
5z8u|Sam Parker|gb-wls|DI|60|673851575662
4oo1|Stuart Moore|gb-eng|A|59|605856606059
1qbk|Micah Olabiyi|gb-eng|IK|54|784848582442
1u0k|Mohamed Keita|gb-eng|FE|54|644554574853
>xbk|PEC Zwolle|nl
459c|Nick Viergever|nl|B|71|575363657075
4usr|Younes Namli|dk|IK|71|626471744459
58sk|Jasper Schendelaar|nl|A|71|726966747269
579e|Simon Graves|dk|B|68|574759626874
5i6n|Tobias Sommer|dk|EF|68|654760656571
4qcb|Ryan Thomas|nz|FE|67|555768695768
5aqx|Dylan Mbayo|be|IKHJ|67|865958712951
5ri7|Ibrahim Cissoko|gn|HJ|67|796061713254
5zo4|Tom de Graaff|nl|A|67|676766716763
600c|Koen Kostons|nl|LG|67|736361662970
53fo|Odysseus Velanas|nl|HGFJ|66|706565654361
584p|Elias Sørensen|dk|HJ|66|766562632769
4zuy|Sherel Floranus|cw|CDE|65|774254666074
5ioc|Thijs Oosting|nl|FGE|65|646665665865
5k6r|Tijs Velthuis|nl|B|65|623046406572
5ums|Olivier Aertssen|nl|DBE|65|673856606569
5pkh|Damian van der Haar|nl|CH|64|633251586364
5ygn|Nick Fichtinger|nl|EF|64|565058626361
1orl|Jan Bürger|de|DI|63|754751625960
1osh|Gabriël Reiziger|nl|GF|62|766155684349
1q6e|Givaro Rahajaän|nl|GF|60|754958674142
1sr2|Gilles van der Wal|nl|GF|59|565661614447
5wij|Duke Verduin|nl|A|57|575650575757
>xbl|Bolívar|lib
47x1|Carlos Lampe|bo|A|71|696665746975
4m4c|Martín Cauteruccio|uy|L|71|587463683867
5vmb|Robson Matheus|bo|FGE|71|706968725966
4g2m|Patricio Rodríguez|ar|JHLG|70|736767732935
4lea|Dairon Asprilla|co|LHJ|70|737162694376
5fnq|Carlos Melgar|bo|FJKG|70|717372735162
4zk5|Damián Batallini|ar|KI|69|726669735469
53xj|José Sagredo|bo|CBE|69|794457606673
5623|Leonel Justiniano|bo|EF|68|615662636872
5a4m|Xavier Arreaga|ec|B|68|622849596772
5vm6|Dorny Romero|do|LKJI|68|786957682964
4uq7|Santiago Echeverría|ar|B|67|532341416870
506c|Bruno Miranda|bo|L|67|816656663955
597z|Billy Arce|ec|GHJF|67|756864683459
1ja6|Jhon Cristian Velásquez|bo|KLJI|66|775855703149
4yh1|Erwin Saavedra|bo|FDEI|65|726464666153
5hdi|Jesús Sagredo|bo|BD|65|652947546863
1nte|Escleizon Freita|bo|DCIH|64|735354616264
57lr|John García|bo|HIGJ|64|745963653550
5o48|Lucas Chávez|bo|GJFH|64|796259644961
5zt2|Ervin Vaca|bo|CEF|64|675159606060
5kka|Diego Méndez|bo|A|63|626362626264
5yce|Luis Fernando Paz|bo|DCHI|63|723959595654
1ius|Carlos Sejas|bo|FE|60|664458635052
1qw6|Fernando Mena|bo|B|58|534244445963
1jip|Matías Galindo|bo|EF|57|594157605257
1w25|Juan José López|bo|A|56|545662595451
1nx4|Anderson Ayhuana|bo|FDE|55|634253585151
>xbm|Wisła Płock|pl
4a4x|Marcin Kamiński|pl|B|71|505764597179
41hm|Dani Pacheco|es|EF|70|496473736561
1un7|Jurica Pršir|hr|GFIE|68|756564694361
4wvf|Rafał Leszczyński|pl|A|68|696668696968
5jfl|Žan Rogelj|si|DIK|68|785163686167
1p5g|Dion Gallapeni|xk|CHJ|67|715163636163
4hlq|Marcus Haglind-Sangré|se|B|67|534147526584
4wr4|Łukasz Sekulski|pl|L|67|576746642671
54sx|Patryk Kun|pl|HC|67|794863706052
5n5z|Michał Król|pl|KI|67|755569685166
1p0e|Jorge Jiménez|es|GLFE|66|656566674847
5mp7|Adam Radwański|pl|GIFK|66|726065674859
5nwb|Deni Jurić|au|L|66|706654602777
4rwd|Kyriakos Savvidis|gr|EF|65|505161616365
5sfl|Olaf Kobacki|pl|HJGL|65|765960664660
4l0f|Marcin Flis|pl|BCH|64|635751596273
5spt|Saïd Hamulić|ba|L|63|736155612764
1p0g|Gleb Kuchko|by|HJI|62|695656632556
1p0f|Krystian Pomorski|pl|FGE|61|575861575456
4xzv|Fabian Hiszpański|pl|DI|61|565357636054
1kac|Jakub Burek|pl|A|57|565953575656
1var|Przemysław Misiak|pl|B|57|592436445863
1ufe|Nikodem Rogowski|pl|CH|54|623442535050
1vbf|Marcin Więckowski|pl|B|54|562933405562
1vbd|Szymon Wadas|pl|A|52|534950555352
>xbn|Odense BK|dk
4bbr|Rasmus Falk|dk|FE|71|515369756564
5565|Jann-Fiete Arp|de|GIF|69|786867693970
1qq3|Ismahila Ouédraogo|bf|EF|68|685763676570
4jm0|Ulrik Yttergård Jenssen|no|CBH|68|505464606875
5udk|Topi Keskinen|fi|HIKJ|68|876461674558
5x68|Noah Ganaus|de|L|68|796755633174
4q7c|Viljar Myhra|no|A|67|676763676768
5oc6|Christian Gammelgaard|dk|KLIG|67|796561693869
1oo5|Julius Berthel Askou|dk|B|66|704054606669
4xwh|Jay-Roy Grot|sr|L|66|846358594586
5n66|Anssi Suhonen|fi|GFE|66|665865704459
5vmg|Jona Niemiec|de|L|66|906358633672
1oo6|Marcus McCoy|dk|CDBH|65|794460596168
59xj|Alexander Ahl Holmström|se|L|65|756551622974
5e4q|Peter Therkildsen|dk|DC|65|674759616170
57a0|Adam Sørensen|dk|CH|64|874758645558
5i3p|Jakob Bonde|dk|FE|64|466161606166
1oo8|William Martin|dk|GLF|62|516157633755
3y08|Martin Hansen|dk|A|62|616160616162
5i6v|James Gomez|gm|B|62|723649596072
1oo7|Nikolaj Juul-Sandberg|dk|FE|58|675352574659
1pdp|Magnus Andersen|dk|DIH|58|755155555153
1qzb|Vitus Friis|dk|EFB|57|633952545554
1pdt|Marcus Eskildsen|dk|A|56|575556565754
1rvn|Lasse Legolas|dk|L|55|695540542456
1urv|Adam Amrani|dk|B|53|622433375357
>xbo|Shamrock Rovers|ie
4bvi|Pico Lopes|cv|B|71|443051557178
3xmg|Graham Burke|ie|LG|68|587169723066
4os8|Jack Byrne|ie|FGE|67|626270714850
53l3|Ed McGinty|ie|A|67|686462696864
5v39|Matt Healy|ie|EF|66|565763616266
4zts|Daniel Cleary|ie|B|65|533845536477
44ki|Enda Stevens|ie|BC|64|624460646371
52do|Dylan Watts|ie|FGE|64|485865645564
55xu|Danny Mândroiu|ie|GFJE|64|636464655261
5iwf|Tunmise Sobowale|ie|BDI|64|854954606081
1jhr|Michael Noonan|ie|L|63|756248632463
597t|Jonathan Afolabi|ie|L|63|756348592372
1nsy|Victor Ozhianvuna|ie|GF|62|675160664854
1sh3|Adam Brennan|ie|HCJ|62|775356635053
4yh3|Lee Grace|ie|B|62|322943506265
56em|Will Fitzgerald|ie|HCJ|62|784856614460
57mj|Danny Grant|ie|IHDC|62|785554645455
5y58|Maleace Asamoah|gb-eng|HILJ|62|905549652955
4qxq|Gary O'Neill|ie|FE|61|435464575759
5bwz|Connor Malley|gb-eng|EF|61|575959605567
5ye4|Cory O'Sullivan|ie|B|61|723950556067
5ye5|Naj Razi|ie|GF|61|674759693750
1ox1|John McGovern|gb-nir|LG|60|785846582257
4973|Aaron Greene|ie|L|60|626253604153
4ww1|Jake Mulraney|ie|IHKJ|60|855554614154
45ig|Adam Matthews|gb-wls|DBE|59|495260596060
4g3n|Rory Gaffney|ie|L|59|366154563760
5tj8|John O'Sullivan|ie|FE|58|604956595458
5w97|Luke O'Regan|ie|D|58|623651545457
1no7|Alex Noonan|ie|A|57|585755575856
1iw9|Cian Barrett|ie|FEB|56|554954555261
1jmy|Max Kovalevskis|ie|IK|56|694850582435
1u3r|Ben Mahon|ie|LG|56|605454584156
4vle|Lee Steacy|ie|A|56|555553555557
1szp|Eric Koufie|ie|L|53|645237542055
>GRF||de2
4bxk|*Felix Klaus|de|IGKF|71|866964714269
5n5b|Ole Pohlmann|de|GFJE|71|726570745772
5muv|Jannis Heuer|de|B|69|645258526774
59wv|Paul Will|de|EF|68|635165646577
5f53|Shinta Appelkamp|de|GFLE|68|635869733745
4uif|Jannik Dehm|de|DICK|67|785060656068
52w0|Luca Itter|de|BCH|67|784358646869
5x81|Aaron Keller|ch|HIGC|67|755860693465
1p6e|Florian Hellstern|de|A|66|686263696864
4t7v|Christian Ortag|de|A|66|696660676968
54hl|Dennis Srbeny|de|LG|66|636458653970
1s20|Doni Arifi|fi|EF|65|555563646169
1jnm|Lukas Reich|de|DIK|64|734258645768
1mox|Silas Prüfrock|de|A|64|665870696661
1r9j|Mika Wallentowitz|de|IGDF|64|775556655162
53rr|Pelle Boevink|nl|A|64|645956666462
5y3c|Sacha Bansé|bf|EF|64|715161656261
5z2g|Philipp Müller|de|EF|64|653957555967
1p7d|Benjamin Zank|de|L|63|646545503176
1p9e|Omar Sillah|de|L|63|826148573374
1po3|Krisztián Keresztes|hu|BCE|63|612544526564
5nvj|Noah König|de|B|62|443139466267
1i30|Leander Popp|de|HGIJ|61|765852632159
1pz2|Raul Mariţa|ro|CBH|59|682752595456
1rxi|Mehmet Avlayici|de|EF|58|604254585554
5t9q|Omar Megeed|eg|JGH|58|655353622752
5xmn|Maxim Dal|de|B|58|514139465961
>xbp|Vålerenga Fotball|no
4dxf|Ghayas Zahid|no|GFHE|71|736470744360
4lst|Henrik Bjørdal|no|FLIE|69|726467696485
1n0d|Brice Ambina|cm|EF|67|685461656370
4mr6|Ivan Näsberg|no|B|67|623552546676
5v2h|Aaron Kiil Olsen|no|B|67|772948546577
1n0e|Carl Lange|dk|FGE|66|796263655561
512a|Oscar Hedvall|dk|A|66|686368686866
5479|Kevin Tshiembe|dk|B|66|684053546377
5992|Kolbeinn Finnsson|is|CH|66|745461646170
1jgb|Håkon Sjåtil|no|D|65|654356616266
1pky|Mathias Grundetjern|no|L|65|736553632560
4rgn|Petter Strand|no|FIGK|65|806263666278
57pv|Magnus Westergaard|dk|FGE|65|725660646069
5l1z|Ole Christian Sæter|no|L|65|696552622977
5nlx|Magnus Sjøeng|no|A|65|666262656664
5ah8|Odin Thiago Holm|no|FE|64|765564645559
3zq3|Vegar Eggen Hedenstad|no|DE|63|705160615966
5bm9|Sebastian Jarl|no|B|63|473755576176
1qpo|Promise Meliga|ng|IK|62|815753613550
4w9y|Mohamed Ofkir|no|LHGJ|61|835955643066
52vv|Lucas Haren|dk|IHK|61|805655603359
5ucj|Omar Bully Drammeh|no|JH|58|745251623548
1t49|Alexander Ordal|no|A|55|555355575556
1pql|Even Forcha|no|FE|54|665151544652
>xbq|Fortuna Düsseldorf|de3
4f3q|Dominique Heintz|de|B|71|433761577273
4k5v|Jorrit Hendrix|nl|EF|71|686667686775
4yq0|Fabian Schleusener|de|L|70|756859673275
5nfl|Tim Oberdorf|de|B|70|634662617174
44l3|Matthias Zimmermann|de|DEF|68|605864686769
53ac|Philipp Förster|de|GFIE|68|576969676277
5iir|Andreas Müller|de|EF|68|666368696559
1o3e|Elias Egouli|de|B|67|562845376579
5n0s|Lasse Rieß|de|A|67|706561657067
5x6p|Yassine Bouchama|de|GIFK|67|655965685066
5znf|Steven van der Sloot|nl|DI|67|763255646359
56ng|Marcel Benger|de|EF|66|545660606374
5dzt|Eric Hottmann|de|L|66|746453612675
5ejh|Jomaine Consbruch|de|FGIE|65|796061695451
5mof|Sascha Risch|de|CHJ|65|704060665956
1kcm|Jordi Paulina|cw|L|64|755957653868
1vf2|Miguel Gonçalves|lu|FE|63|734161696564
5syn|Lukas Eixler|de|IK|62|595557624760
5t8j|Louis Lord|de|A|62|675760696759
1vf6|Noah Egouli|de|B|61|622746406069
1nqd|Felix Meiser|de|B|60|433345516162
1sj4|Kilian Sauck|de|GJF|60|694958693337
1vf4|Milán Czakó|hu|A|60|596364635959
5sbx|Hamza Anhari|ma|GF|60|654853653049
5vyr|Kaden Amaniampong|de|DBE|60|692548565858
1vf8|Levi Mentzel|de|B|59|612546406258
1vf3|Elias Arden|de|FE|58|704558615354
1vf7|Anas Slimani|ma|KI|58|794951613052
>xbr|IF Elfsborg|se
4hbb|Sebastian Holmén|se|B|71|453648507274
4r8f|Arbër Zeneli|xk|JH|71|657071733560
52ff|Simon Olsson|se|FE|71|535567716077
4g5d|Marcus Rohdén|se|FEIK|70|676766696175
4hb9|Simon Hedlund|se|IHDC|70|846164706174
5abi|Rasmus Wikström|se|BDE|70|693150596977
1i3w|Júlíus Magnússon|is|EF|69|665061646775
4486|Niklas Hult|se|CHJ|69|705966706467
52qf|Isak Pettersson|se|A|68|696469686966
58f4|Thomas Isherwood|se|B|68|373346446686
1m0u|Rufai Mohammed|gh|B|66|642946576573
5pyn|Frederik Ihler|dk|LKI|66|796554653473
5viu|Alexander Jensen|dk|DIK|66|765862676370
1lds|Leo Östman|se|LKI|65|716351671858
1o43|Ari Sigurpálsson|is|JKHI|65|746158662866
4v6y|Tim Erlandsson|se|A|65|656572626564
5g77|Taylor Silverholt|se|LJKH|65|726448652166
5m7c|Theo Sander|dk|A|64|666467676663
5ma1|Julius Beck|dk|GFE|64|735561656064
4hba|Per Frick|se|L|63|596156593684
4iul|Lucas Hägg Johansson|se|A|60|626060586259
5sqt|Dion Krasniqi|xk|L|60|755845592264
1lhy|Frode Aronsson|se|CD|59|683149545552
>xbs|Indep. Medellín|lib
4l5k|Frank Fabra|co|CHJ|71|746773746574
4ldz|Didier Moreno|co|EFB|71|684555657179
4yr7|Daniel Cataño|co|GIFK|71|676867724661
4uyj|Baldomero Perlaza|co|EF|70|576259627183
4vo4|Salvador Ichazo|uy|A|70|706461767073
53pd|Esneyder Mena|co|IKHD|70|795662703656
4lfz|Eder Chaux|co|A|69|696762696970
5m83|Agustín Martegani|ar|FG|69|736668715865
5v5k|Léider Berrío|co|FGLE|69|716069705568
1ldb|Juan Córdoba|co|KIL|68|876062702353
4pj9|Yony González|co|LJH|68|776863664676
4vjv|Diego Moreno|co|EFG|68|656360636472
573w|Jeison Medina|co|LG|68|756559693664
5agf|Alexis Serna|co|FE|68|736060636268
5o4l|Kevin Mantilla|co|B|68|563550496871
5u5r|Joaquín Varela|uy|B|68|494153576970
1sj9|Halam Loboa|co|EF|67|574462616558
5oma|Alfonso Simarra|co|B|67|583245456774
1j8p|John Montaño|co|KHIJ|65|725555701942
57n8|Hayen Palacios|co|KI|65|786156692448
5k9h|Carlos Lucumí|co|L|65|696840571869
1ncj|Luis Escorcia|co|B|64|682940456474
1t5v|Gerónimo Mancilla|co|KJI|60|715451673445
1vxe|Jhan Mena|co|C|60|663846585653
1t5y|Alan Valdelamar|co|EF|59|464154535655
1vxg|Keiner Klinger|co|GF|58|674854613549
>xbt|Central Córdoba|ar
4lf4|Felipe Aguilar|co|B|71|424048497279
4y7o|Michael Santos|uy|L|71|767163734169
5emn|Lucas González|ar|FEG|71|755971746172
4lzn|Alan Aguerre|ar|A|70|726763737271
55jd|Alejandro Maciel|ar|B|69|513238487173
55rb|Leonardo Sequeira|ar|LIHG|69|776961653571
4x40|Horacio Tijanovich|ar|HLIJ|68|786961693660
579f|Darío Cáceres|py|CHJ|68|813655636469
5n9m|Facundo Mansilla|ar|BCE|68|443144547068
4w7r|Matías Vera|ar|EF|67|574762626468
5nbj|Ezequiel Naya|ar|L|67|636552633379
5zws|Marco Iacobellis|ar|IGHK|67|776365664952
50wy|Fernando Juárez|ar|EF|66|634461646366
54kd|Santiago Moyano|ar|DIK|66|733353646570
5qc2|Juan Pablo Pignani|ar|B|66|543752636574
5eff|Leonardo Marchi|ar|CHJ|65|754254645963
1jk5|Yuri Casermeiro|ar|B|64|543238456370
5xic|Juan Cardozo|py|EFB|64|615762665966
5n96|Lucas Varaldo|ar|LG|63|646546612564
5trj|Fernando Martínez|ar|DIK|63|633143606355
5veg|Diego Barrera|ar|CKH|62|695255685854
5riy|José Gómez|ar|DB|61|643340576363
1lps|Lucas Bernabéu|ar|B|59|623134386161
1nak|Javier Vallejos|ar|A|59|616264606158
5yv3|Tiago Cravero|ar|FE|54|543754535457
>xbu|Oxford United|en3
4qh8|Cameron Brannagan|gb-eng|EF|71|647272716475
5dlt|Brian De Keersmaecker|be|EF|71|746170686673
4pv0|Frankie Kent|gb-eng|B|70|593051596879
56qc|Jeon Jin Woo|kr|IHKJ|70|886461733561
4p7h|Michał Helik|pl|B|69|535547546880
5759|Ciaron Brown|gb-nir|BC|69|654656606975
4j9m|Greg Leigh|jm|CH|68|735960656574
53ih|Mark Harris|gb-wls|L|68|826662694869
53p2|Jamie Cumming|gb-eng|A|68|686767686867
5jm6|Jack Currie|gb-eng|C|68|754158676363
5nlh|Tyler Goodrham|ie|HI|68|736465695158
5stp|Brodie Spencer|gb-nir|DBC|68|804656636574
5sus|Stanley Mills|gb-eng|IHKJ|68|766463693659
1i6t|Jamie McDonnell|gb-nir|EF|67|665158606678
4iyr|Sam Long|gb-eng|DB|67|624659646773
54om|Siriki Dembélé|gb-sct|HIJK|67|856458712854
59b0|Louie Sibley|gb-eng|GHFJ|67|676166686164
5n53|Aidomo Emakhu|ie|HIJK|67|816360674161
5eng|Ruben Roosken|nl|CH|66|804460655969
5h02|Peter Kioso|cd|DB|66|694558636368
3q6f|Simon Eastwood|gb-eng|A|63|616463626163
1ljn|Marselino Ferdinan|id|GHFJ|61|755556624048
5sa2|Gatlin O'Donkor|gb-eng|L|61|716048623167
5pox|James Golding|ie|BDE|60|622743516060
1si7|Mo Missanga|gb-eng|HIJK|55|774848561849
>xbv|UCV FC|lib
4smi|Juan Zapata|co|LG|71|837767713062
5kib|Kendrys Silva|ve|DIK|70|694962636867
5ueq|Gonzalo Mottes|ar|B|70|654855536978
5uo2|Francisco Solé|ar|EF|70|685770656970
56ta|Samuel Sosa|ve|JLKH|69|707071713966
5fv6|Giancarlo Schiavone|ve|A|68|666563706668
5bsb|Edwin Mosquera|co|IHJK|67|865861661860
5ki8|Williams Lugo|ve|GF|67|645966656265
570q|Alexander González|pa|EF|66|613257596463
5klo|Daniel Carrillo|ve|CH|66|734358596053
53d8|Edwin Peraza|ve|B|65|582243526468
5ki2|Yohán Cumaná|ve|CH|65|756064685760
1mno|Daniel De Sousa|ve|KLJI|64|875559653050
5kon|Steven Pabón|ve|B|64|674246576468
5oav|Vicente Rodríguez|ve|FE|64|656063626364
5fax|Williams Velásquez|ve|B|63|672743546266
5qr8|Maicol Ruiz|ve|DI|63|715161725866
5m23|Carlos González|ve|A|62|606264606062
1nbo|Alexander Granko|ve|HGJ|60|753956634440
1nbm|Diego Andrés Ochoa|ve|A|58|596158595959
1s9r|Roberto Sarli|ve|L|56|674850542977
>xbw|Deportes Tolima|lib
4u8k|Bryan Rovira|co|EF|71|555964637279
5f7i|Junior Hernández|co|CH|71|816666706760
4gez|Neto Volpi|br|A|70|726675707269
51u9|Homer Martínez|co|EBF|70|753855547272
52kc|Luis Sandoval|co|LGI|70|737163683967
533l|Yordan Osorio|ve|B|70|453145517174
57i4|Anderson Angulo|co|B|70|632638467076
57ib|Sebastián Guzmán|co|EF|70|695566656375
1sj6|Jan Ángulo|co|B|69|662850457169
4vjt|Cristian Arrieta|co|D|69|855064666073
4zb5|Adrián Parra|co|LHGJ|69|716845643165
5h87|Jherson Mosquera|co|DBE|69|714159596575
5a4c|Luis Sánchez|co|GFHE|68|716465714365
5joj|Cristian Trujillo|co|EF|68|755960666563
1sj7|Kelvin Flórez|co|KIJ|67|756261713558
4xcj|Ever Valencia|co|HJ|67|775559684461
56zn|Edwar López|co|LHG|67|766755684870
555p|Jader Valencia|co|HJ|66|716060675064
53en|Miguel Ortega|mx|A|65|675960696764
5v3o|Juan José Mera|co|B|65|633435406669
5wb4|Shean Barbosa|co|C|64|823750605961
1su2|Daniel Pedrozo|co|BC|63|613153536564
5sui|Gali Balanta|co|A|63|626561656261
5ugy|Jorge Hurtado|co|L|63|796345652865
1t5h|Yoimar Moreno|co|IHK|62|725659643840
1u4w|Sergio Aguayo|mx|L|62|646245562264
1t5f|Yimar Parra|co|KI|58|685351633848
1t5g|Victor Reyes|co|FGE|58|675657645745
1t5e|Neifer Sánchez|co|KI|56|655147633341
>xbx|Sarmiento|ar
4uzy|Mauricio Martínez|ar|FEG|71|515967686680
5kn2|Junior Marabel|py|L|71|667548653178
5phi|Cristian Zabala|ar|FE|71|655769696672
3a3o|Juan Manuel Insaurralde|ar|B|70|395757576973
4lha|Iván Mauricio Arboleda|co|A|69|716564707168
4rl6|Lucas Suárez|ar|BCE|69|632948537074
5aw8|Carlos Villalba|ar|FE|69|666461696874
5fy9|Gastón González|ar|HJC|69|816762694073
5gvc|Renzo Orihuela|uy|BDE|69|734260666872
5o9p|Manuel García|ar|EF|69|626360686869
1ij2|Thiago Santamaría|ar|DI|68|754561676368
4lpw|Nicolás Pasquini|ar|CHF|68|725971626470
5895|Jonathan Herrera|ar|L|68|677060642369
5rnw|Gabriel Díaz Núñez|ar|CHJ|68|703560676656
4lwy|Pablo Magnín|ar|LGF|67|576853653165
4s57|Diego Churín|ar|L|65|486550633174
5lnr|Yair Arismendi|ar|CHJ|65|766158656061
5vqg|Santiago Salle|ar|DIHK|65|675462656068
5z2x|Julián Contrera|ar|IFHK|65|686060694857
1lqy|Agustín Seyral|ar|B|64|652748586371
1nfo|Elian Gimenez|ar|FEB|64|625558646163
1npb|Gastón Arturia|ar|B|64|532746406461
1s3u|Juan Manuel Cabrera|ar|BD|64|644354586469
1sc9|Osmar Giménez|py|GIHF|63|645164674651
5ttn|Agustín Nadruz|uy|EF|63|564955546075
5yv9|Thyago Ayala|ar|A|63|606560636059
5zem|Ulises Giménez|ar|B|63|803152606166
1lr3|Joel Godoy|ar|CB|61|632447435960
1nev|Julián Mavilla|ar|HJ|61|665366584754
5zes|Alexis González|ar|L|61|716347602152
1ipe|Jeremías Vallejos|ar|D|60|554449635758
1lqz|Brandon Márquez|ar|L|59|676145583257
1si1|Facundo Alaggia|ar|GF|57|654661584750
1obt|Jhon Rentería|co|IK|55|674944582360
>xby|RAAL La Louvière|be
4zfp|Marcos Peano|ar|A|71|707071717071
1og3|Djibril Lamego|fr|B|70|765063636971
1kse|Zsombor Gruber|hu|LK|69|727058703058
5bzp|Shaquil Delos|fr|DI|69|845458686373
5ma8|Wagane Faye|sn|BDE|69|642847646969
1ogd|Joël Ito|be|FG|68|726364716067
5tgi|Yllan Okou|fr|B|68|683751626760
5y3w|Marius Courcoul|fr|EF|68|554158626868
1ipk|Tiago Pereira Cardoso|lu|A|67|716668707165
59h9|Mouhamed Belkheir|dz|L|67|616867663069
5ajm|Ismaila Coulibaly|ml|FEB|67|776362716269
1ogb|Mohamed Guindo|ml|L|66|616846653068
1pkb|Siad Gourville|fr|B|66|553849496572
5dwx|Sami Lahssaini|be|FE|66|576063676265
5x7r|Patrick Nkoa|cm|B|66|652944426276
5ekp|Thierry Lutonda|be|CHJ|65|803157675858
1og7|Samuel Gueulette|rw|EF|64|565561655767
5nx1|Mehdi Boukamir|ma|B|64|572542526560
5dwt|Bryan Soumaré|fr|GIKF|63|645765645764
5ua9|Mustapha Isah|ng|LHGJ|63|885953662652
1ogc|Norlan Gillot|fr|DI|61|553054526070
1l31|Théo Radelet|be|A|57|605755596054
1m81|Quentin Benaets|be|KI|56|645847612538
1sqy|Lucas Monteiro|pt|A|56|565251615656
1whi|Léandro Rousseau|be|L|56|625345572153
1rvl|Noah Makembo-Ntemo|be|GF|55|624459594547
1m0t|Anas Tajaouart|ma|EF|54|654656564941
>xbz|Chongqing FC|cn
52mq|Michael Ngadeu|cm|B|71|604356537078
4ytd|Landry Dimata|be|LHIG|70|936762693979
4j3q|Ibrahim Amadou|fr|EFB|68|665762686677
5e9m|Alexandru Cîmpanu|ro|IK|68|786864673769
4ovs|Lucão|br|B|67|653344566872
4rfn|Jin Pengxiang|cn|BDE|58|593553575668
51hw|Yeerjieti Yeerzati|cn|A|57|595561555955
5uhp|He Xiaoqiang|cn|CH|57|622439525466
5m2p|Ruan Qilong|cn|DF|56|593237405661
5rns|Du Yuezheng|cn|L|56|595542562454
5h7x|Chen Chunxin|cn|FDG|55|774154594963
5rl9|Wei Suowei|cn|CDHI|54|744143554645
>xc0|FC Rapid 1923|ro
535u|Alex Dobre|ro|KJIH|71|867267714471
5be9|Claudiu Petrila|ro|JH|71|936368723361
4cjq|Benjamin Siegrist|ch|A|70|696859686972
53cu|Alexandru Pașcanu|ro|BD|70|714055576876
56l0|Lars Kramer|nl|B|70|383449497081
5dp8|Marian Aioani|ro|A|69|676866706769
1uop|Vladan Bubanja|me|EGF|68|615962636479
5666|Olimpiu Moruțan|ro|GIKF|68|746566734559
5h6y|Filip Stojilković|ch|L|68|876849662966
4s8t|Cristian Manea|ro|DBI|67|804858606273
5a8z|Denis Ciobotariu|ro|B|67|593349566679
5bvs|Constantin Grameni|ro|FEB|67|776566686367
52c3|Daniel Graovac|ba|BDE|66|344057496771
5wrf|Omar El Sawy|ro|IHGK|66|886261673458
5agb|Mohammed Kamara|lr|JKHI|65|826261652972
5f9w|Răzvan Onea|ro|DICK|65|865856635571
5ix9|Cătălin Vulturar|ro|EF|65|685256596268
5mip|Cristian Ignat|ro|B|65|673138426381
5t8k|Rareș Pop|ro|IKGF|65|855658672444
1k1t|Robert Sălceanu|ro|CH|64|713355605967
1kb6|Timotej Jambor|sk|LG|63|756253632666
1i7d|Borisav Burmaz|rs|LJGH|62|766157623568
1i7e|Bogdan Ungureanu|ro|A|60|626054616260
1ref|Alin Kumer Čelik|si|B|58|583135425867
1urr|Jason Kodor|ro|L|57|615642502261
5yd6|Raul Stanciu|ro|JLHG|56|715150562348
1oyk|Andrei Sucu|ro|GLF|55|634652563450
1vd2|Stefan Senciuc|ro|D|55|662944455158
1vnh|Andrei Niculcea|ro|GF|54|594954583345
>xc1|Real Valladolid|es2
578f|Julien Ponceau|fr|HFEJ|71|706268725560
57tz|Miguel Rubio|es|B|70|372948456973
5wkl|Chacón|es|GLHF|70|776668712649
4ygg|Iván Alejo|es|DIK|69|786665676575
5mlx|Stanko Jurić|hr|EF|69|586757656885
5n8h|Pablo Tomeo|es|B|69|645663656880
5sqp|Aceves|es|A|69|686871676868
5t0f|David Torres|es|BC|69|622755476970
1ifl|Kaj de Rooij|nl|JKH|68|736965673465
52gi|Clément Michelin|fr|DI|68|715663676470
5lbv|Mathis Lachuer|fr|FEG|68|725868716474
5o1k|Guille Bueno|es|CHJ|68|833459725964
5swi|Thiago Ojeda|ar|EF|68|656162636676
5tmq|Latasa|es|L|68|606755632174
5uny|Yeray Cabanzón|es|KI|68|756765712949
5eic|Marcos André|br|L|67|676760673771
4e30|Clerc|es|CBH|66|745763666075
5fc0|Vegard Erlien|no|L|66|666560673571
5jo1|Meseguer|es|FEL|66|606663646374
5o2x|Trilli|es|DF|66|702754556366
5re0|Homam Al Amin|qa|CH|66|734858595974
1mb1|Ramón Martínez|es|BD|65|462950566566
5qrb|Álex Balboa|gq|FEG|65|615962665868
5yig|Iván Garriel|es|C|65|753652686253
1lkd|Víctor Jr|es|GFH|64|726061673439
1r2q|Robin van Duiven|nl|LKI|64|676450622553
5u93|Dani Pérez|es|GF|64|565464685339
5wvd|Víctor Barberá|es|LK|64|776257662058
5yve|Lucas Lavagnino|ar|A|64|636160676361
5zsy|Arnu|es|L|62|626349612662
1jmz|Koke Iglesias|es|DI|61|473947596348
>xc2|Raków|pl
59gk|Stratos Svarnas|gr|B|71|703657577181
5866|Oskar Repka|pl|FE|70|556067686782
58uy|Lamine Diaby Fadiga|gn|GLKF|70|696864712572
5gme|Fran Tudor|hr|BID|70|836065716876
5jbb|Kacper Trelowski|pl|A|70|726669707270
5lf4|Bogdan Racovițan|ro|B|70|723240467178
5lhz|Marko Bulat|hr|FE|70|816873696268
5n3c|Michael Ameyaw|pl|IGHK|70|876464704157
5r3f|Vladyslav Kochergin|ua|FG|70|637071695563
51mu|Jean Carlos|br|HIJK|69|856165695765
5dzn|Karol Struski|pl|FE|69|686170735356
5n4d|Tomasz Pieńko|pl|GJKF|69|866364701962
5bso|Patryk Makuch|pl|GLK|68|756564663577
5goj|Erick Otieno|ke|HICD|68|894864696171
5ms0|Mahir Emreli|az|LG|68|767155682870
1kd6|Adriano Amorim|br|HGIJ|67|915559702457
546n|Arvid Brorsson|se|B|67|495158626672
1upd|Tarik Karić|ba|A|66|626762676265
1v28|Ádin Molnár|hu|KIGF|66|726559663062
5wny|Dieudonné Gaucho Debohi|ci|BE|65|604154566569
5yye|Isak Brusberg|se|LGF|65|676159664265
1qrj|Bogdan Mirčetić|rs|IGKF|64|735959653251
1upg|Oliwier Kwiatkowski|pl|GFL|64|736557653556
1mcy|Marko Perović|me|HCIJ|62|745658625560
1m93|Adam Basse|pl|L|60|535843543471
1s9u|Abraham Ojo|ng|EF|60|704155585761
1uzk|Jakub Jendryka|pl|KIGF|60|764959632544
1snk|Jerzy Napieraj|pl|BC|59|703151595859
1st3|Wiktor Żołneczko|pl|A|59|576056615759
>xc3|Burgos CF|es2
5do5|José Gragera|es|EFB|71|595066647176
1kq6|David González|es|ID|70|686768695571
1lqr|Santiago Lencina|ar|GIFK|70|736770745756
4ph1|Cantero|es|A|70|706968707071
4yt1|Curro Sánchez|es|GF|70|746968724057
59w1|Sergio González|es|B|70|565262626785
5s23|Alex Forés|es|L|70|687356673760
1piw|Alex Lizancos|es|DI|69|714263646573
54rf|Kévin Appin|fr|FHEG|69|726267676478
5nse|Javi Llabrés|es|JHIK|69|786363703252
5sle|Vilarrasa|es|CHJ|69|746169676277
59tb|Mollejo|es|LIHG|68|816365693977
5n2i|Oier Luengo|es|BDE|68|583249546879
4p2v|Pablo Galdames|cl|FGE|67|746067685972
4tlh|Gregorio Sierra|es|B|67|435052566778
5wkp|Brais Martínez|es|CH|66|753358636267
5zzq|Dadie|es|D|66|785962665970
1mep|Mario Cantero|es|FIE|64|646159646259
5tdq|del Cerro|es|FBCE|63|415361595971
5yth|Bruno Iribarne|es|A|63|616162646161
1l1j|!Marcelo|es|EF|61|595362625563
1q8i|Ethan|es|FE|61|635360606269
1q9l|Fermín García|es|IK|61|674957623762
1myn|Diego González|es|A|57|575755585757
>xc4|Zulte Waregem|be
5dxp|Marley Aké|fr|HIJK|71|786765733952
5h2g|Anton Tanghe|be|B|70|474159547174
551h|Jakob Kiilerich|dk|B|69|563451586773
5mwi|Anosike Ementa|dk|LG|69|596855673276
5sfp|Salim Diakité|ml|BDI|69|826261616775
1ijq|Thomas Claes|be|FEGB|68|586471665566
1qxx|Youssoupha Mbodji|sn|CHB|68|725459616770
58ts|Brent Gabriël|be|A|68|696459726968
5xh8|Enrique Lofolomo|de|EFB|67|685461686471
1oib|Yannick Cappelle|be|CHJ|66|684461656367
52kq|Laurent Lemoine|be|BDE|66|453242466670
1pp3|Serxho Ujka|al|GFE|65|636066635071
5wew|Malick Mbaye|sn|IK|65|836259652959
1lxo|Tobias Hedl|at|L|64|516647621759
1q8d|Nikola Mituljikić|rs|KLGI|64|756059673558
1vk9|Zalán Átrok|hu|JGKH|64|756358632556
5tgu|Kadir Seven|tr|B|62|593043426461
1oid|Wilguens Paugain|ht|DIK|61|573655625865
5yn9|Hemsley Akpa-Chukwu|cm|L|61|566150592158
1qqn|Benoit De Jaegere|be|BDC|60|542942546157
1q6q|Kewan Vemba|be|JH|59|745156612857
1txe|Franz Tangala|be|D|59|753350555359
1txf|Mouhamadou Sall|sn|BD|59|602843426064
4bqv|Louis Bostyn|be|A|59|605955546059
5td4|Dirk Asare|be|EF|58|683349595660
1py1|Arnaud Dobbels|be|A|57|575455635755
1s6z|Tristan Panduro|dk|FEG|56|594552544766
>xc5|FC Thun|ch
5i3j|Fabio Fehr|ch|DIK|71|735769646462
56m7|Genís|es|BDE|69|604063597164
5wr9|Niklas Steffen|ch|A|69|736669727365
1ofe|Valmir Matoshi|xk|FGHE|67|686662685965
4j5a|Marco Bürki|ch|BCE|67|592656566776
4wzl|Mattias Käit|ee|FE|67|706163646470
4yqq|Jan Bamert|ch|BDE|67|543252586870
54o1|Brighton Labeau|fr|L|67|776654672478
5gch|Tom Strannegård|se|HC|67|755162705454
4t62|Nicolas Bürgy|ch|B|66|554649536576
5mza|Nils Reichmuth|cl|GFIE|66|665963684758
5pp0|Nassim Zoukit|ch|EF|66|584858606371
1oeo|Lucien Dähler|ch|DIK|65|683956616251
5egt|Justin Roth|ch|EFI|65|634658576261
5lj0|Nico Maier|ch|GIFK|64|685862653543
5xpj|Layton Stewart|gb-eng|L|64|736551673356
1iqr|Furkan Dursun|at|L|62|676049612467
5wqx|Tim Spycher|ch|A|61|606162626058
1ofi|Marc Gutbub|ch|LK|60|646352592649
1q4c|Riccardo Braschi|it|L|59|585943571957
1vj9|Fabio Saiz|ch|EF|59|604454585559
5h1u|Ashvin Balaruban|ch|CH|58|683044545445
1vjb|Dorian Derbaci|ch|FE|57|545055584452
1oem|Dario Wälti|ch|A|56|555655575557
1vjd|Simon Lengen|ch|L|55|605443552248
1rtc|Adam Ilic|ch|FE|54|493850564655
1vb9|Louis Passavant|ch|B|54|573434415459
1i87|Mats Seiler|ch|BC|52|582629335362
1vjc|Leo Stucki|ch|A|51|555248535545
>xc6|Estudiantes Río Cuarto|ar
5jfb|Alejandro Cabrera|ar|FE|71|516466696673
1i4t|Gonzalo Maffini|ar|B|69|482945467162
52kg|Lucas Bruera|ar|A|69|686768696867
4t5f|Gabriel Alanís|ar|HIJK|68|766163665571
4zer|Facundo Cobos|ar|CH|68|644858666770
5lq6|Siro Rosané|ar|FGE|68|565664626573
4luk|Sergio Ojeda|ar|B|67|473441446863
5im7|Raúl Alberto Lozano|ar|DC|67|805055636269
1sdo|Tomás González|ar|FGE|66|615066715065
4m0w|Juan Garro|ar|ILHK|66|746159672661
1i54|Matías Valenti|ar|BC|65|514043606770
55z4|Matías Ruiz Díaz|ar|D|65|783854606063
5tic|Gonzalo González|ar|D|65|753350596463
5v8m|Ibrahim Hesar|sy|HGJ|65|635663664045
5yu3|Agustín Quiroga|ar|CB|65|704048616759
52fh|Yeison Moreno|co|L|64|636640523469
52ys|Francisco Romero|ar|EF|64|603957596265
5ngp|Agustín Lastra|ar|A|64|726667637257
1i1n|Juan Antonini|ar|BD|63|543146456371
4zmn|Nicolás Talpone|ar|FGE|63|805262695444
5947|Lucas González|ar|L|63|656347592164
59wj|Mauro Valiente|ar|LIG|63|576150672457
5k09|Mateo Bajamich|ar|LHGJ|63|686560652662
1sdn|Javier Ferreira|py|L|62|596742511953
5h14|Francesco Lo Celso|ar|HGFJ|62|575665655656
5tsn|Fernando Rodríguez|ar|C|62|673649556167
5xfp|Ezequiel Forclaz|ar|IHGK|62|685760653546
1sdq|Martín Garnerone|ar|LIHG|60|576342602451
>xc7|Bucheon FC 1995|kr
5k3h|Galego|br|JHIK|71|926861714872
5ek6|Patrick William|br|B|69|586268586775
50t4|Kim Hyeong Geun|kr|A|68|696469686966
1nns|Thiaguinho|br|HICD|67|895755705867
4as9|Yoon Bit Garam|kr|FEB|67|626570685867
4zoh|Ahn Tae Hyun|kr|DCH|67|806055636071
5v04|Rodrigo Bassani|br|KLFI|67|816563684272
5kzg|Hong Sung Wook|kr|B|66|662641436677
5ezp|Kim Sang Jun|kr|EFB|65|624356565974
5un0|Kazuki Takahashi|jp|FE|65|594959655571
4ru6|Baek Dong Gyu|kr|BE|64|483646486472
5xd0|Vitor Gabriel|br|L|64|796243622169
4vrf|Kim Jong Woo|kr|FLGE|63|726062655666
5dso|Jeong Ho Jin|kr|BEF|63|623954576365
5bji|Shin Jae Won|kr|DKI|62|785859605173
5gvs|Kim Min Jun|kr|KIL|62|805757632970
5ksh|Lee Ui Hyeong|kr|LKJ|61|685945591763
4cmc|Han Ji Ho|kr|LJK|59|675859603157
4khp|Cho Sung Joon|kr|LHKJ|58|775455633859
5bgj|Park Jung In|kr|LG|58|705755613662
5vlm|Lee Jae Won|kr|BD|58|542741485772
1iye|Kim Dong Hyeon|kr|JKHI|56|704749603258
5qo2|Kim Gyu Min|kr|HIJK|56|724247613057
5vxt|Kim Hyeon Yeob|kr|A|56|565553595653
1j55|Lee Ye Chan|kr|B|55|553443445558
53n3|Yeo Bong Hun|kr|DFE|53|515654585062
5lg3|Kang Jae Woo|kr|LHJ|53|644747584659
5s66|Kim Jong Min|kr|B|53|552533335361
5psg|Yu Seung Hyun|kr|D|52|663036535043
1skl|Eo Dam|kr|L|50|555139452046
1nmv|Lee Sang Hyeon|kr|A|49|505147485045
1nnu|Sung Shin|kr|FGE|49|653453493351
1skm|Kim Seung Bin|kr|GF|48|603755463541
>xc8|Excelsior|nl
5rwa|Stijn van Gassel|nl|A|71|727066727268
5i7w|Casper Widell|se|B|70|582952467080
5ovz|Rick Meissen|nl|BD|69|593444486776
4mkf|Alireza Jahanbakhsh|ir|KI|68|677066704775
5wy6|Irakli Yegoian|ge|GFE|68|656464724959
1ma7|Aymen Sliti|nl|JKH|67|875859712748
5jmg|Celton Biai|gw|A|67|696465686964
5nf9|Lennard Hartjes|nl|EF|67|784763716264
5t72|Noah Naujoks|nl|FGE|67|756262646275
1ll8|Jan Plug|nl|B|66|724859576568
5vrk|Mathijs Tielemans|nl|FE|66|666164675956
1ipp|Kasey Bos|au|CH|65|724654606454
1vm1|Daniel van Vianen|nl|EF|65|635064596169
1vm6|Yacqub Finey|se|GLKF|65|666260673956
591y|Simon Janssen|nl|CEF|64|695363645860
1pr2|Stan Henderikx|nl|B|63|553043516367
1pue|Nolan Martens|be|DC|62|663247576157
5yon|Domi|es|L|62|686247642754
1o9f|Valentin Sulzbacher|at|FE|61|665658566068
1vm8|Marlon van de Wetering|jm|DI|61|663048575958
1vps|Osman Turay|de|CH|61|854453635164
1vmf|David Garden|nl|L|60|566343552065
1puf|Nesto Groen|nl|L|59|646145553359
1pud|Tijmen Holla|nl|A|58|585957595855
1q4t|Guilliano Cairo|nl|B|58|653140486058
>xc9|En Avant Guingamp|fr2
5t56|Donatien Gomis|sn|B|71|712947457279
1jtu|Amine Hemia|fr|LGF|69|767170705968
4tqu|Dylan Louiserre|fr|FE|69|696467696573
5avd|Tom Ducrocq|fr|EF|69|766364696873
4e5i|Adrián Ortolá|es|A|68|696871686965
4u51|Erwin Koffi|ci|DI|67|855562626073
5nad|Albin Démouchy|fr|B|66|393252536669
5grq|Teddy Bartouche-Selbonne|fr|A|65|705864647065
5kgu|Florent Sanchez|fr|FHE|65|685767685456
1qes|Stanislas Kielt|fr|L|64|686250652161
1orq|Jérémie Matumona|fr|DCI|63|634650605967
1v22|Samir Ben Brahim|fr|IHK|63|725357662946
5ioq|Darly N'Landu|fr|FE|63|765760685867
1l7f|Tanguy Ahile|fr|EF|62|606263635766
1pfe|Teddy Andami Averlant|ga|ILK|62|695659612657
5hru|Gautier Ott|fr|HJ|62|855853641843
1i1w|Vimoj Muntu|fr|C|61|683353555652
1s58|Amadou Samoura|fr|HJ|61|875851653353
1v23|Jasser Chamakh|fr|IHLK|61|796151663344
1tw4|Nathan Fondja|fr|B|60|562541405967
1v21|Joël Matondo|cd|FGE|60|645555605457
5xjs|Noah Marec|fr|A|59|615958626159
1tw1|Ibrahima Diakité|ml|BE|57|632743455859
>xca|FC Annecy|fr2
5x79|Antoine Larose|fr|KGIL|71|836466713362
4zbu|Florian Escales|fr|A|70|747166687470
41p5|Ahmed Kashi|dz|FEB|69|455267676078
5s50|Clément Billemaz|fr|HGCF|69|866464684966
4wiv|François Lajugie|fr|B|68|653758576875
5lzf|Moïse Sahi|ci|LGF|68|746859692861
1ke2|Julien Kouadio|fr|BDCE|67|672948596674
1ke3|Axel Drouhin|fr|B|67|662745516677
5elp|Thibault Rambaud|fr|LKI|67|566852603178
581r|Thomas Callens|fr|A|65|686558666865
5wl9|Ben Hamed Touré|ci|LIKG|65|596454662664
1mc3|Zépiqueno Redmond|nl|LIH|64|796252672154
5y4b|Thibault Delphis|fr|BDI|64|683955526372
1mtz|Kilyan Jusseron Veniere|fr|HGJ|63|755560634468
1qtg|Alexis Casadei|fr|FE|63|494961636268
1pfp|Paul Venot|fr|FEG|62|634863605364
1p5t|Mattéo Veillon|fr|BFE|61|523145376563
5vos|Kadan Young|gb-eng|HIJK|61|835454633553
1utm|Sacha Lima|fr|B|60|582541396064
1v5v|Esteban Marre|fr|D|60|672952585558
1l4c|Nolan Ferro|fr|EF|59|565058605263
1lju|Matéo Gonzalez|fr|A|57|575554605753
1mra|Pascal Mozie|pl|EF|57|664551555658
1o1s|Adam Yahi|fr|LJ|57|625844552156
>xcb|Ascoli|it2
5xi5|Simone D'Uffizi|it|HJ|71|836567732455
56oa|Federico Gattoni|ar|B|70|676059637069
4tik|Marcos Curado|ar|B|69|563646466679
5jpb|Samuele Damiani|it|EF|69|715771686268
4gtk|Matteo Ricci|it|EF|68|686566736561
55sa|Gabriele Gori|it|L|67|546950622763
5ru9|Andrea Silipo|it|IK|67|816064713651
5yhv|Giovanni Corradini|it|EF|67|574061646561
4tpk|Gennaro Acampora|it|FG|66|676664685966
4w7q|Manuel Nicoletti|it|B|66|703251596566
5k9r|Tommaso Milanese|it|FG|66|776163715454
5tev|Andrea Oliveri|it|ID|66|755763676356
5tih|Abdoul Guiebre|bf|CH|66|864760685758
1n24|Giacomo De Pieri|it|GILK|65|786261662361
4ugi|Ferdinando Del Sole|it|IK|64|705961683836
1mnv|Sergiu Perciun|md|GF|62|625257644843
5js6|Gian Marco Crespi|it|A|62|625965646260
>xcc|SS Juve Stabia|it2
1k73|Marco Bellich|it|B|70|543950497079
1l44|Nicola Pietrangeli|it|B|69|534147516879
55jv|Leonardo Candellone|it|L|69|706964654073
5tea|Nermin Karić|se|FG|69|666168706175
1l5k|Christian Pierobon|it|FE|68|646365686264
5e4z|Kevin Piscopo|it|GHFJ|67|806365695468
1j3d|Justin Kumi|it|FE|66|605965675858
1k7t|Tommaso Maggioni|it|DI|66|643758616468
1vq0|Luigi Caccavo|it|L|66|616549602571
1vq2|Terrence John Douglas|nl|CH|66|683953596364
55su|Davide Buglio|it|FE|66|575661666470
5bhn|Davide Bettella|it|B|66|463549526764
1l1p|Federico Artioli|it|EF|65|514963666163
1vsz|Giulio Scuderi|it|CH|65|673752586262
54v8|Cristian Andreoni|it|DCIH|65|723053606265
5klh|Pietro Boer|it|A|65|656662686561
5reo|Emanuele Torrasi|it|FE|65|686161666061
5vcp|Gregorio Morachioli|it|GLF|65|706160722433
1lf9|Manuel Ricciardi|it|DI|64|633752576263
5t2k|Thomas Battistella|it|FG|64|686064645864
1k75|Matteo Baldi|it|D|61|673251525865
5yrk|Nicola Patanè|it|IK|61|655658634353
5yrm|Saná Fernandes|pt|LG|61|815852693637
1k79|Enrico Piovanello|it|IHKJ|60|715653632545
1npd|Alessandro Louati|tn|FE|60|504656595865
1k74|Francesco D'Amore|it|CH|58|662845535758
>xcd|Sparta Rotterdam|nl
1ld4|Marvin Young|nl|BE|70|753363687072
4ywo|Mitchell van Bergen|nl|IK|70|946061702753
1kc4|Teo Quintero|ve|BC|69|673157536778
4nw1|Bas Kuipers|nl|CH|69|674464676675
5zwg|Shunsuke Mito|jp|HIJK|69|856260733252
49z2|Bruno Martins Indi|nl|B|68|354257556870
1mk6|Nick Verschuren|nl|B|67|642946536775
1riy|Lushendry Martes|nl|DBE|67|823456636265
48s6|Jens Toornstra|nl|FEG|67|376871656165
5rxb|Julian Baas|nl|EF|67|495869666070
1plb|Ayoni Santos|cv|GFE|66|745664675964
1q3t|Robin van Cruijsen|nl|GFE|66|736368663952
4h6m|Filip Bednarek|pl|A|66|656465656566
5jg9|Casper Terho|fi|IHGK|66|706262673659
1iqx|Alwande Roaldsøy|no|EF|65|606059616170
1pi4|Milan Zonneveld|nl|L|65|586446553070
53oa|Boyd Reith|nl|DF|65|663759596264
5xtt|Nökkvi Þórisson|is|LG|65|686556622961
5k5n|Joel Ideho|nl|HJ|64|765560663655
1q6g|Giannino Vianello|nl|C|61|684051605762
1rsa|Younes Jaber El Meftahi|nl|HGJ|59|674854663151
5rwb|Pascal Kuiper|nl|A|59|625958606257
1u54|Rik Suur|nl|A|57|595361605957
5yxs|Max de Ligt|nl|B|57|563042426060
>xce|FC Argeș|ro
1opa|Rober Sierra|es|FE|70|596368686270
1opz|Mario Tudose|ro|B|70|653649557075
1q66|Igor Nikic|me|A|69|706870717067
5bc8|Cătălin Căbuz|ro|A|69|686763706868
5hlw|Ricardo Matos|pt|L|69|716959692766
1oyg|Leard Sadriu|xk|BCE|68|553750556777
5iv1|Dorinel Oancea|ro|DCIH|67|764957666264
51j9|Silviu Balaure|ro|KJDI|66|826165674461
5ebs|Robert Moldoveanu|ro|LJKG|66|856555652664
5ecm|Florin Borța|ro|DCIH|66|893659596062
1k3e|Evagoras Antoniou|cy|B|65|623248576667
5dph|Vadim Rață|md|FG|65|716165656166
5mpc|Guilherme Garutti|br|B|65|454553436280
5r5c|Gabriel Charpentier|cg|L|65|486748642760
5ivy|Ionuț Rădescu|ro|FKIG|64|635564645759
5wcb|Yanis Pîrvu|ro|FIGK|64|756063645656
59eb|Xian Emmers|be|FGE|63|715662645867
5bbc|Cătălin Straton|ro|A|63|606262626064
5y0x|Claudiu Micovschi|ro|JHI|63|825958644061
1oq0|Patrick Dulcea|ro|HGJC|62|705359642951
541a|Taylor Luvambo|fr|LKG|62|866056685060
5iv3|Costinel Tofan|ro|D|62|734458575662
5v66|Gabriel Gheorghe|ro|KGI|61|814457673754
1p0a|Daniel Sandu|ro|KGIF|59|705455602254
1stv|Michael Idowu|ng|KI|59|605555613642
1vbz|Eduard Gabriel Cotea|ro|FE|53|634350504861
1rjv|Mario Marin|ro|B|52|602833345458
>xcf|Entella|it2
1p21|Andrea Franzoni|it|FG|70|616866716175
1p2m|Stefano Di Mario|it|CH|70|765964716569
425y|Simone Colombi|it|A|70|697161706969
54s6|Ivan Marconi|it|B|68|614054526876
58yy|Andrea Tiritiello|it|B|68|524849546975
5ee4|Luigi Cuppone|it|L|68|806554702768
1lhh|Francesco Mezzoni|it|DI|67|664455656567
1p0x|Niccolò Squizzato|it|EF|67|554466656467
1p2u|Bernat Guiu|es|LG|67|716866723361
1s0v|Mattia Alborghetti|it|B|67|693956626669
4b0o|Davide Bariti|it|DI|67|725766706154
4l49|Francesco Forte|it|L|67|446961653271
58sg|Leonardo Benedetti|it|FG|67|755864706462
5ar2|Luca Parodi|it|B|67|773854617059
5ivs|Federico Del Frate|it|A|67|696362676970
5tgx|Mattia Motolese|it|B|66|493347456568
5xjm|Giacomo Corona|it|L|66|696463634377
1l5c|Riccardo Turicchia|it|CH|65|684260626361
1sja|Mattia Tirelli|it|L|65|596343662369
1von|Nicolas Previtali|it|DB|65|682956606267
1p2r|Matteo Casarotto|it|L|64|746656712354
1p2p|Gabriele Costa|it|FG|60|624860615259
1whp|Tommaso Annoni|it|FE|58|624256595452
1wie|Edoardo Torrielli|it|A|56|565257595658
>xcg|Lincoln City|en2
1qpa|Andrei Coubiș|ro|B|70|613647526880
4d7p|Sonny Bradley|gb-eng|B|70|372946466982
4dkn|Adam Reach|gb-eng|CH|70|706568696668
4ak5|Tendayi Darikwa|zw|DI|69|765662656578
4m7o|Callum Elder|au|CH|69|624564646671
4ttr|Conor McGrandles|gb-sct|EF|69|645663646377
5310|Reeco Hackett|lc|IHKJ|69|796664685270
5joo|George Wickens|gb-eng|A|69|686866686868
57p0|Tom Hamer|gb-eng|BD|68|715057616584
1qbx|Ivan Varfolomeev|ua|EF|67|675060646470
54u9|Tom Bayliss|gb-eng|EFG|67|766165686369
5513|Ben House|gb-sct|HLGJ|67|716660664780
5l6b|Rob Street|gb-eng|LIHK|67|726460653675
5ya1|Yunus Emre Konak|tr|EF|67|654861646469
45pe|James Collins|ie|LG|66|496655624176
5f0y|Josh Honohan|ie|CBH|66|795154646372
5jjs|Ryley Towler|gb-eng|BC|66|673652586473
5mai|Freddie Draper|gb-eng|LG|66|646457633577
4dkr|Adam Jackson|gb-eng|B|65|473445526470
587h|Joe Gauci|au|A|65|666459676663
59fh|Isaac Olaofe|gb-eng|LHJ|65|916150652070
5mu7|Dominic Jefferies|gb-wls|HCFE|65|805860645966
5x8a|Mason Melia|ie|L|65|766359652768
5nym|Deji Elerewe|gb-eng|B|64|702946566374
59av|Jamie Pardington|gb-eng|A|56|565555565655
5zff|Charlie Parks|gb-eng|B|53|572836445258
>xch|Alianza Atlético|sud
1s31|Germán Díaz|ar|FGE|70|655671726671
1s2s|José Villegas|ar|B|67|613349526672
1s2x|Hernán Lupu|pe|EFB|66|705361646367
4s3y|Cristian Penilla|ec|JLGH|66|746562682862
5ot0|Erick Perleche|pe|DC|66|725158636166
1id2|Anthony Gordillo|pe|C|65|663157616361
1s2v|Daniel Prieto|pe|A|65|646261656466
5m0w|Jimmy Pérez|pe|FEG|65|676162646261
1s30|Valentín Robaldo|ar|L|64|716157662572
1sl5|Román Suárez|ar|B|64|622947516272
5kcs|Franchesco Flores|pe|GKJF|64|675963654146
5kkj|Jesús Mendieta|pe|CB|64|752759586056
1s2z|Williams Guzmán|pe|B|63|693956596268
59by|Ariel Muñoz|ar|GF|63|715859656056
5krv|José Luján|pe|B|63|542345506365
5wau|Jorge Del Castillo|pe|HFJ|63|735059664550
5o72|Guillermo Larios|pe|ILK|62|696058624553
5p34|Stefano Fernández|pe|FBE|62|635760626065
5oa8|Juan Jesús Quiñones|pe|BC|61|634055566162
1s32|Cristhian Valladolid|pe|KLI|60|695754612755
1t95|Luiggi Alburquerque|pe|B|60|642946506062
5z3d|Mariano Barreda|pe|L|60|556244592350
1quk|Juan Delgado|pe|EF|58|574254555557
1jqw|Jesús Rossi|pe|A|57|595256585957
>xci|Macará|sud
1t5j|Federico Paz|ar|JLH|70|766366704159
1t5i|Rodrigo Gabriel Rodríguez|uy|A|69|697069706969
5edp|José Marrufo|ve|BC|69|642456556874
5g0m|José Luis Cazares|ec|EFB|68|695061646570
5g13|Luis Ayala|ec|CH|68|805663646270
5pw5|Santiago Etchebarne|uy|B|68|582547496873
1t5k|Franco Posse|uy|L|66|646551642565
1t5l|Stefano Mateo Viera|ec|KI|66|775862653953
1t5n|Martín Tello|ec|FG|66|694964665963
1t5o|Juan Antonio Espinoza|ec|D|65|764256606058
1t5p|Luca Agustín Ferro|ar|L|65|626547622063
5g37|Matías Miranda|ar|GFH|65|705865675548
5p3w|Jordán Mohor|ec|HJ|65|745961645054
4oyn|Darwin Cuero|ec|A|64|646262636462
5fhw|Jeison Chalá|ec|KJLI|64|785960653363
5pb5|Denilson Bolaños|ec|DC|64|724761606059
1i5x|Marlon Medranda|ec|BC|63|713755586468
1ueq|Toño Espinoza|ec|DK|62|674358585954
5vx3|Tommy Chamba|ec|GF|62|645059643751
1tnm|José Klinger|ec|JH|61|765257612348
1tnn|Carlos Daniel Caicedo|ec|FE|59|664357615559
1tnt|Julio Cárdenas|ec|A|58|575854605757
1tnu|Andres Patricio Ramos|ec|L|58|625848572654
>xcj|Willem II|nl
1ukf|Devin Haen|nl|L|70|807050662457
4pld|Thomas Didillon-Hödl|fr|A|68|686668706868
4yvj|Justin Hoogma|nl|B|68|322952576774
4upw|Hidde ter Avest|nl|DIK|67|695263656471
1jlz|Jaden Slory|nl|IHKJ|66|845857702846
1oai|Kasper Boogaard|nl|EF|66|454860646469
5524|Thomas Verheydt|nl|L|66|586544573480
5rre|Calvin Twigt|nl|EF|66|545967656068
4szj|Alessandro Ciranni|be|DI|65|735762656063
5rx7|Nathan Tjoe-A-On|id|CH|65|763957575868
5thm|Mats Lemmens|be|BD|65|714756556471
1j24|Finn Stam|nl|BD|64|593755476368
1l24|Amine Lachkar|nl|EFB|64|584963616066
4uw5|Jari Schuurman|nl|GFE|64|696561654349
1mji|Uriël van Aalst|nl|GF|63|725459654552
1mv4|Amine Et-Taïbi|ma|DB|63|722952596267
1ukd|Armin Ćulum|se|HJ|63|676154682743
1ljp|Per van Loon|nl|CDHI|62|665554635942
1n7v|Eser Gürbüz|nl|IHKJ|62|665457672852
1ukc|Anass Zarrouk|nl|EF|61|654455595962
1ljq|Jens Mathijsen|nl|BD|60|583048476159
513s|Wouter van der Steen|nl|A|57|515257605162
1uke|Lasse Abildgaard|dk|IK|56|686049593044
1uka|Karst de Leeuw|nl|A|55|575552575753
1w3y|Julian van Esdonk|nl|FE|54|684352544756
>xck|KFUM-Kameratene|no
3a3c|Magnus Wolff Eikrem|no|GLF|70|556972703551
5ztt|Robin Rasch|no|FE|69|346268626469
1n4u|Eirik Saunes|no|CBF|67|713357606571
1i5l|David Hickson|no|KHIJ|66|825959675369
4y1h|Emil Ødegaard|no|A|66|656366666565
5ztw|Håkon Helland Hoseth|no|DIHF|66|764960625974
5v5d|Fredrik Berglie|no|B|65|542751556374
4qcy|Moussa Njie|no|HIJK|64|865854652459
520y|Magnus Retsius Grødem|no|FLG|64|676364654671
555k|Tore André Sørås|no|EFG|64|625659626074
571v|Bilal Njie|so|JLH|64|875853662756
5til|Bjørn Martin Kristensen|ph|LKI|64|826150662767
5ztv|Jonas Lange Hjorth|no|HC|64|744860635667
1i3p|Håvar Grøntvedt Jenssen|no|A|63|636158646361
1o1m|Daniel Schneider|no|B|63|573549576268
5qhd|Håkon Røsten|no|B|63|543346556366
5ztx|Ayoub Aleesami|no|B|63|593648506175
5gke|Brage Skaret|no|B|62|482945556167
5xr6|Julian Bakkeli Gonstad|no|L|62|696153652153
5y4h|Rasmus Eggen Vinge|no|KJIH|62|895352662246
3ujb|Amin Nouri|no|DIK|61|334859616365
5hhc|Sander Sjøkvist|no|IHDC|61|735356594657
5ztu|Momodou Lion Njie|gm|B|61|663046465777
1rs3|Martin Vinjor|no|KFIG|60|625956624552
1rij|Mostafa Najafzadeh|no|KI|56|745051573754
>xcl|Derry City|ie
495l|James McClean|ie|CEHF|70|596667676780
4i8n|Michael Duffy|ie|JHLG|70|916563694054
56wl|Brian Maher|ie|A|65|646162676465
53mf|Barry Cotter|ie|DICK|64|895156585671
59x4|Adam O'Reilly|ie|FEG|64|645363685657
4bsd|Carl Winchester|gb-nir|FEB|63|535461625861
53l9|Brandon Fleming|gb-eng|CHJ|63|733660645757
585k|Brooklyn Lyons-Foster|gb-eng|DCBI|62|703049506066
5llo|James Clarke|ie|LGF|62|636056674764
55lj|Ellis Chapman|gb-eng|GFE|61|586161615368
5dub|Darragh Burns|ie|IK|61|755458624251
1rex|Nick Twisk|nl|EF|60|563958595658
4bcy|Liam Boyce|gb-nir|LG|60|396254584068
4v7u|Darragh Markey|ie|GIFK|60|584758684647
58rz|Gavin Whyte|gb-nir|GIKF|60|765558614338
1sew|Kevin dos Santos|pt|IHK|59|575657623661
4qnj|Cameron Dummigan|gb-nir|DEFB|59|494058545857
4w12|Patrick McClean|ie|BCH|59|594947525573
55s7|Tyler Smith|gb-eng|LIK|59|745850602859
5apq|James Olayinka|gb-eng|FEG|59|745558665659
53uc|Jamie Stott|gb-eng|B|58|622646475667
1oa6|Tom Norcott|gb-eng|A|55|555554555553
1rip|Christy Grogan|ie|B|55|532634425464
5xr3|Conor Barr|gb-nir|DBE|52|533040395458
1ufk|Terence Doherty|ie|L|50|595236462143
>xcm|SCR Altach|at
4erj|Dejan Stojanović|at|A|70|716564737170
5mgg|Patrick Greil|at|GF|68|686869665064
4sea|Benedikt Zech|at|B|67|672954556872
55k1|Vesel Demaku|xk|FEB|67|495661676563
1poe|Yann Massombo|fr|FG|66|645963616568
4x2d|Mike-Steven Bähre|de|FEB|66|746365695770
5sfs|Benjamin Böckle|at|CH|66|733455556174
5x39|Niklas Niehoff|de|IHKJ|66|795659685362
5y3i|Srdjan Hrstić|rs|L|64|786353592071
1pod|Daniel Antosch|at|A|63|626365646262
1slt|Rassa Rahmani|se|BC|63|683955546367
1utc|Shingo Nakano|jp|L|63|696350623058
1utf|Yanis Eisschill|at|EF|63|655259566366
4seb|Lukas Jäger|at|BEF|63|614556596273
54yk|Marko Raguž|at|L|63|516258672258
5sd4|Denizcan Cosgun|at|GLF|63|686359653556
1i9j|Ousmane Diawara|ml|L|62|825955612869
1kfp|Filip Milojević|at|B|62|573348426268
1mfw|Erkin Yalcin|at|LIK|59|675645592860
1utb|Jakob Brandtner|at|CB|58|704553535654
1utd|Henrique Bell|br|B|57|623442525659
5y2u|Paul Piffer|at|A|57|605352606055
1kso|Elias Scherf|at|A|56|585558585854
1ksk|Salif Tietietta|bf|GF|54|614158534153
>xcn|Tromsø IL|no
4g7l|Jakob Haugaard|dk|A|70|666775696672
5a1f|Leo Cornic|no|DI|69|834261656367
5qju|Vetle Skjærvik|no|B|69|733752606874
3ssf|Ruben Yttergård Jenssen|no|EF|68|395967646376
5km8|David Edvardsson|se|FE|68|706264685662
1i9m|Alexander Warneryd|se|CH|66|815356665963
1kix|Vince Osuji|ng|B|66|783149586474
5hej|Lars Olden Larsen|no|HLJG|66|756559675464
58bc|Casper Øyvann|no|B|65|674151526569
5hv1|Leon Hien|se|B|65|755950566472
5i71|Isak Dahlqvist|se|IK|64|785960632456
5zui|Mathias Tønnessen|no|B|64|563053536368
1ktf|Heine Åsen Larsen|no|LIGK|63|716152604763
5z1v|Isak Vådebu|no|BDE|63|683353576267
1lue|Frederik Christensen|dk|L|62|686146572562
1nv5|Daniel Braut|no|L|62|706147552466
5xx2|Troy Engseth Nyhammer|no|ILDG|62|556158632558
5z34|Sander Håvik Innvær|no|HIJK|62|675757643159
1nwz|Ole Kristian Lauvli|no|A|60|605956576059
1s6r|Jesper Grundt|no|FE|57|595153575255
1nhc|Sigurd Prestmo|no|FE|56|705649564250
1owq|Mads Mikkelsen|no|FE|54|654651534846
>xco|Auckland FC|au
4gw8|Hiroki Sakai|jp|DBE|70|745364636676
532s|Francis de Vries|nz|CHJ|70|655468636679
5g3j|Nando Pijnaker|nz|B|67|594857556579
559c|Lachlan Brook|au|IGKL|66|836257723661
4ioa|Felipe Gallegos|cl|FE|65|755562685973
4v6o|Sam Cosgrove|gb-eng|L|65|606652563275
55dy|Jake Brimmer|mt|FEGB|65|696167685863
4jzr|Aaron Calver|au|B|64|623351526276
5x5l|Lachlan Bayliss|nz|FIGE|64|745960675958
59yr|Callan Elliot|nz|DC|63|784855615569
4gwv|Cameron Howieson|nz|FLE|62|686062615467
4udl|Oliver Sail|nz|A|62|646250626460
4yah|Logan Rogerson|nz|IHLK|62|766155624871
51zo|Michael Woud|nz|A|61|654965656559
1keq|Jonty Bidois|nz|L|54|725240501763
1kep|Oliver Middleton|nz|FIE|53|694353564651
1l1t|Joe Knowles|nz|A|53|545351545451
>xcp|Adelaide United|au
4hy8|Craig Goodwin|au|HLIJ|70|797068695572
5ptg|Ethan Alagich|au|EF|68|695363656370
4e4j|Joshua Smits|nl|A|67|686567696866
48be|Anselmo|br|GLF|66|606463676179
4mtd|Bart Vriends|nl|B|66|473247486480
49ij|Juan Muñiz|es|FHIG|65|636868674560
5v1y|Panagiotis Kikianis|au|B|65|603149506472
53ex|Dylan Pierias|au|DI|64|915053675669
5l3q|Jonny Yull|au|IHFK|64|705759675160
1m9i|Ryan White|au|FGE|63|715459635366
4qdv|Ryan Kitto|au|CH|63|785558625474
5dlb|Jay Barnett|au|DEF|62|614356605864
55ms|Ben Folami|au|HIJK|61|815154632566
5fk7|Luke Duzel|au|FGE|60|665358595264
1lz8|Jacob Brazete|au|HFJE|58|765153613357
5nr8|Ethan Cox|au|A|58|595755585955
1njq|Amlani Tatu|au|HIJ|57|705251572648
1luy|Max Vartuli|au|A|56|605659536054
1njr|Harry Crawford|au|DI|56|724554585139
1jcv|Fabian Talladira|au|FCE|54|594354584952
1rcf|Joey Garuccio|au|GILF|54|705451552652
1rch|Sotirios Phillis|au|B|54|592838385365
1qvc|Feyzo Kasumovic|au|B|53|592436425168
5sfc|Jake Najdovski|au|LG|53|785243562449
1qvd|Malual Nichola|au|DB|52|672639464856
1r9a|Vinko Stanisic|au|B|52|562740405256
1rcg|Israel Mbula-Monga|au|B|51|592836445154
>xcq|Perth Glory|au
4j7d|Tom Lawrence|gb-wls|GL|70|737270724370
4cdw|Adam Taggart|au|L|67|806663673872
4nrz|Brian Kaltak|vu|B|67|824755586286
5izm|Calem Nieuwenhof|au|FE|67|766262696468
4cu8|Scott Wootton|gb-eng|B|65|412947536482
4w36|Lachlan Jackson|au|B|65|432742446577
5o9d|Henry Hore|au|HIGJ|65|706261665166
56sm|Matthew Sutton|au|A|64|646361646466
5fc1|Sam Sutton|nz|CH|63|795762655571
5u4j|Jaiden Kucharski|au|LIHG|62|766251613566
1iqz|Charbel Shamoon|iq|DCIH|60|673854605460
5ius|Stefan Colakovski|mk|LIK|60|785752623456
5l14|Trent Ostler|au|IDHC|60|705652605061
1keu|William Freney|au|FE|58|654957555255
1ier|Andriano Lebib|au|B|56|912435365660
1ohl|Sebastian Despotovski|au|LIGK|56|515451564764
1qy5|Matthew Dench|au|CH|56|663740555152
1lal|Lucas Scicluna|mt|EF|54|644451555055
5wv3|Arion Sulemani|au|L|54|685538503358
1r54|Tadiwanashe Kuzamba|au|D|52|683744524756
1pjq|Oliver Evans|au|GF|50|693952503545
>xcr|Coquimbo Unido|lib
4kt3|Juan Cornejo|cl|CH|70|745769666573
4lnz|Diego Sánchez|cl|A|70|707069717065
4wup|Alejandro Camargo|ar|FE|70|606368676878
54ad|Manuel Fernández|uy|B|69|492744466975
5gr1|Benjamín Gazzolo|cl|B|69|632343487072
1j4j|Francisco Salinas|cl|DI|68|754959666366
3y64|Lucas Pratto|ar|LG|67|536867655576
4r19|Guido Vadalá|ar|GKJF|67|766266722447
5bk1|Sebastián Galani|cl|EF|67|684660616464
1j4h|Nicolás Johansen|ar|L|66|626746662164
549r|Luis Riveros|py|KLJI|66|736559663362
5bk2|Cristián Zavala|cl|KI|66|786063683148
1j4i|Alejandro Azócar|cl|HLJ|65|736062642261
1jcq|Benjamín Chandía|cl|HIGJ|65|785560652258
4z5u|Salvador Cordero|cl|CF|65|674054606256
5dsi|Facundo Pons|ar|L|65|646746593470
1ji4|Martín Mundaca|cl|HIJ|63|746160612838
5bk3|Sebastián Cabrera|cl|C|63|694056625959
1mvh|Gonzalo Flores|cl|A|62|616362626161
5hhk|Lukas Soza|cl|D|62|723550555948
5hka|Elvis Hernández|ar|B|62|582836406268
1tno|Pablo Rodríguez|cl|GKF|60|685456623048
1tnp|Dixon Pereira|cl|JLH|60|685759622258
1jc6|Cristóbal Dorador|cl|A|57|585857585857
1jc7|Matías Alvarado|cl|IHK|56|665351572247
>xcs|Juventud|sud
4luz|Emmanuel Más|ar|CH|70|766065696773
4eht|Sebastián Sosa|uy|A|69|676564716769
4x6s|Gastón Pereiro|uy|LGKI|68|716970683962
5if7|Federico Barrandeguy|uy|DI|68|754765676456
5l6q|Alejo Cruz|uy|JKHI|68|746265713850
1hzf|Agustín Alaniz|uy|LHGJ|67|726960703760
1la0|Leonel Roldán|ar|FE|67|696064686264
4sga|Emanuel Cecchini|ar|FE|67|646366666871
5ver|Patricio Pernicone|ar|B|67|583349546573
3wtb|Martín Cáceres|uy|BDE|66|615263646571
5v2d|Renzo Rabino|uy|CH|66|635958646667
5v2v|Rodrigo Chagas|uy|FEI|64|726162666361
>xct|Viborg FF|dk
4mfa|Jeppe Grønning|dk|EFB|70|395662596880
5mkt|Mads Søndergaard|dk|FE|69|876468675967
50xx|Daniel Anyembe|ke|BDC|68|724560636677
5i3q|Lucas Lund|dk|A|68|696568706969
5sn3|Charly Nouck|dk|JKHI|68|925856702251
5y6x|Srđan Kuzmić|si|CDF|68|804360626468
1pof|Sami Jalal Karchoud|dk|KJIH|67|806262696067
5kwv|Valgeir Lunddal|is|DIFK|67|643759636379
5dn4|Oliver Bundgaard|dk|CH|66|824959666058
5noz|Bilal Brahimi|fr|KI|66|506567704957
5sqo|Žan Zaletel|si|B|66|393249556766
57od|Tim Freriks|nl|L|65|846250612471
5r6f|Asker Beck|dk|FG|65|715965666049
5xv3|Yonis Njoh|fr|JH|65|726558662259
5ysf|Lukas Kirkegaard|dk|B|65|603653556563
1ltg|Hjalte Bidstrup|dk|DCF|64|755458625858
1pkz|Dorian Hanza|gq|L|63|876046582469
1v27|Mohamed Iyadh Riahi|tn|D|61|774656595355
5z4w|Frederik Damkjer|dk|FE|61|405457605755
1s9t|Osman Addo|dk|JH|60|705856614453
5r0o|Kasper Kiilerich|dk|A|60|615756606162
1rso|Adam Kleis-Kristoffersen|dk|L|57|585643512661
1rsq|Philip Keller|dk|FE|54|645751555152
>DRE||de2
4nav|Vincent Vermeij|nl|L|70|487059593874
50up|Niklas Hauptmann|de|GF|70|685869745854
58dh|Alexander Rossipal|de|CHBE|70|635568646673
4vjr|Nicolai Rapp|de|BEF|69|544355597074
5dw9|Thomas Keller|de|BEF|69|584858546971
5mzo|Robert Wagner|de|EF|69|624665696176
51g5|*Christoph Daferner|de|L|68|546854663276
5f5b|Tim Schreiber|de|A|68|716361737167
5i9m|Jonas Sterner|de|DIK|68|804462646264
5mo9|Kenneth Schmidt|de|BC|68|772655606870
5nw7|Ben Bobzien|de|HJLG|68|746861713454
5uqi|Jakob Lemmer|de|KIHJ|68|766263703763
1k4z|Elias Bethke|de|A|67|656562706568
4u3o|Lukas Boeder|de|BEFG|67|663657616673
52kl|Lennart Grill|de|A|67|716056727164
5nu0|Jonas Oehmichen|de|HFJE|66|715263674747
1rfb|Friedrich Müller|de|B|65|664259596761
52uo|Ahmet Muhamedbegovic|at|B|65|512545426669
54wi|Lars Bünning|de|B|65|834154566371
57s0|Nils Fröling|se|GHLF|65|826659664279
5bzr|Simon Straudi|it|DI|65|725160666165
5mob|Luca Herrmann|de|FE|65|695469685466
5b55|Tobias Raschl|de|FEB|64|595562675863
5m91|Brooklyn Ezeh|de|CHJ|64|694559635968
1i9g|Kaan Inanoglu|tr|GF|63|765954632757
4ro4|Daniel Mesenhöler|de|A|62|626456616259
1lj6|Till Neininger|de|B|58|423044446059
>xcu|Cardiff City|en2
4srl|Perry Ng|gb-eng|DBI|70|686065656675
53os|Nathan Trott|gb-eng|A|70|706768707068
4u7t|Chris Willock|gb-eng|HJ|69|786663712956
5i03|Will Fish|gb-eng|B|69|613451556877
5in1|Rubin Colwill|gb-wls|GL|69|666869695470
5m1x|Jack Moylan|ie|GFHE|69|736866684664
1jla|Dylan Lawlor|gb-wls|B|68|724553636672
4exx|Calum Chambers|gb-eng|BE|68|505765646870
4fcm|Callum Robinson|ie|LG|68|786863703262
4ydt|Gabriel Osho|ng|B|68|673054626775
50n3|David Turnbull|gb-sct|EFG|68|536971686265
5hxa|Joel Bagan|ie|CBH|68|674461636568
5kd9|Alex Robertson|au|EGF|68|706368726363
5nj3|Yousef Salech|dk|L|68|656748622680
5rp3|Ollie Tanner|gb-eng|IK|68|746267685557
5in2|Isaak Davies|gb-wls|LHIJ|67|826656682558
1i16|Cian Ashford|gb-wls|IHKJ|66|776360662659
1m3k|Ronan Kpakio|gb-wls|DF|66|794459665960
5y6o|Joel Colwill|gb-wls|GFE|66|746063695761
5a1k|Kion Etete|gb-eng|LG|64|686145603276
5r9z|Harry Tyrer|gb-eng|A|64|656162656562
5oze|Eli King|gb-wls|EF|63|575360615966
5z72|Calum Scanlon|gb-eng|CH|63|754356635860
5y6q|Matthew Turner|gb-wls|A|62|626061626261
1jpu|Dakarai Mafico|gb-wls|FCE|55|674853595049
1r2z|Rob Tankiewicz|gb-wls|FGE|54|625253584837
>xcv|Pohang Steelers|kr
4vn4|Jeon Min Gwang|kr|BDE|70|795158586880
5006|Hwang In Jae|kr|A|70|726863707266
3v3v|Ki Sung-yueng|kr|FEB|69|526172646274
5hq4|Park Chan Yong|kr|B|69|653153436873
5lg6|Eo Jeong Won|kr|CDHI|69|825157676364
4wyn|Wanderson|br|CHFJ|68|736464716567
5m2g|Juninho Rocha|br|IKL|66|856160673557
1oov|Jakob Tranziska|de|LJ|65|826343632366
3yo5|Shin Kwang Hoon|kr|DBE|65|605662616175
5vr9|Jorge Teixeira|br|LJHG|65|796147612480
1iln|Kim Dong Jin|kr|FEB|63|625158615765
1sj0|Kento Nishiya|jp|EF|63|705758636066
582y|Kim Ye Sung|kr|CDHI|62|782743585767
5uj3|Kim Yong Hak|kr|IKJ|62|725756673137
5vxw|Kim Seung Ho|kr|FGJE|62|765158645371
1ilj|Hwang Seo Ung|kr|GF|61|564454673255
1mxz|Kang Min Jun|kr|DIEK|60|732547525360
4kab|Yoon Pyung Gook|kr|A|60|586158615859
5epp|Won Ki Jong|kr|LH|60|746044602550
5lhi|An Jae Jun|kr|LK|60|756046602459
1sc8|Kim Ho Jin|kr|BE|59|592547495765
1mxx|Cho Sang Hyeok|kr|L|58|535641492262
5f6u|Hwang Jae Hwan|kr|GHF|58|665255623340
1j19|Jin Si Woo|kr|B|57|802839385658
5h6q|Jung Han Min|kr|HILJ|57|695945602759
5h5s|Jo Sung Wook|kr|B|56|352328315669
1my2|Lee Chang Woo|kr|DI|54|612540505058
1mxu|Hong Sung Min|kr|A|53|605556506050
1pvj|Lee Soo Ah|kr|GF|52|644153493846
1n9s|Kwon Neung|kr|A|50|585845455845
1sen|Cho Young Jun|kr|DC|50|612435464454
1mxv|Baek Seung Won|kr|KI|48|624441532637
1scb|Yun Dae Geun|kr|B|48|572428305050
1sgi|Kim Bum Jun|kr|FGE|47|584047474145
>xcw|MK Dons|en3
4vry|Daniel Barlaser|gb-eng|EF|70|446271666569
4vvd|Ryan Wintle|gb-eng|EF|70|675766666869
5dt4|Samuel Silvera|au|HIJK|68|726263704361
4ayw|Curtis Nelson|gb-eng|B|67|573651566579
4ilg|Callum Paterson|gb-sct|L|67|616561635681
4wp1|Charlie Goode|gb-eng|B|67|523752566674
51sy|Kane Wilson|gb-eng|DI|67|855262685969
5diy|Marvin Ekpiteta|gb-eng|B|67|592948506775
46fo|Nathaniel Méndez-Laing|gt|LHGJ|66|786463674963
4gq6|Alex Gilbey|gb-eng|FGHJ|66|786562655980
51we|Sam Nombe|gb-eng|L|66|896554653170
52wc|Ryan Barnett|gb-eng|DI|66|825063665861
54fj|Ben Wiles|gb-eng|FGIK|66|716566675864
5iof|Jack Sanders|gb-eng|B|66|473347476479
4smn|Craig MacGillivray|gb-sct|A|64|656362646565
4t6n|Gethin Jones|au|DBI|64|734656596173
4tks|Daniel Crowley|gb-eng|FGE|64|776165674752
4u05|Aaron Collins|gb-wls|L|64|806460643569
5301|Cohen Bramall|gb-eng|HC|64|925960635764
4w1g|Rushian Hepburn-Murphy|gb-eng|LIHG|63|906349662540
5hve|Jay Matete|gb-eng|FE|63|735560686166
5x07|Charlie Waller|gb-eng|B|56|622740405567
5ox1|Callum Tripp|gb-wls|BDI|55|674045465268
1iu5|Seb Stacey|gb-eng|A|53|535356555352
>xcx|Palestino|sud
52u4|Joe Abrigo|cl|GHFJ|70|776469733945
513x|Sebastián Pérez|cl|A|69|687067736868
4jr5|Enzo Roco|cl|B|68|344154566866
4ldp|Dilan Zúñiga|cl|CD|68|794559676265
4lvu|Fernando Meza|ar|BEDF|68|653860676870
1szf|Nelson da Silva|ar|L|67|726848603166
45by|Sebastián Gallegos|uy|FE|67|666067675754
4g7t|Bryan Carrasco|cl|ILK|67|816463684263
57so|César Munder|cl|HKJI|67|846258693160
4ld0|Ariel Martínez|cl|FE|66|656367715165
4wux|Jonathan Benítez|ar|HGFC|66|766258683971
1lin|Ian Garguez|cl|DBI|65|693155586262
1o9h|Vicente Espinoza|cl|DBE|65|753858615965
1lur|Francisco Montes|cl|FE|64|614261635959
1mkz|Gonzalo Tapia|cl|L|64|686544612366
4lrn|Ronnie Fernández|cl|L|64|616361632569
4x8x|José Bizama|cl|BD|64|754557616273
5h2v|Jason León|cl|CE|64|724562656054
5n1h|Antonio Ceza|cl|B|64|652236346761
5o0s|Nicolás Meza|cl|FE|64|665157645665
5wjr|Martín Araya|cl|HJI|62|735562634858
1mqu|Sebastián Salas|cl|A|60|596362645959
5wjp|Dilan Salgado|cl|JKHI|60|735357613367
1q7c|Ian Alegría|cl|JH|59|785053612549
1w4o|Albert Gómez|cl|L|57|645842522161
>xcy|Eyüpspor|tr
5397|Abdelhamid Sabiri|ma|GF|70|506870725970
5ds0|Horațiu Moldovan|ro|A|70|706966717071
4ulz|Bilal Boutobba|fr|ILKG|69|776867732241
56jz|Jawad El Yamiq|ma|B|69|765353606679
5seg|Simone Giordano|it|CH|69|765365636566
5mxi|Calegari|br|DIK|68|823360676063
559z|Konrad Michalak|pl|KHI|67|915461713955
55wt|Lenny Pintor|fr|HJ|66|816458692757
5yhq|Chandrel Matondo|cg|EF|66|723956656960
1wnj|Musa Eren Karakas|tr|HIDJ|64|725758655358
5jgv|Emre Bilgin|tr|A|64|686358676865
5kbp|Yusuf Barası|tr|LHJ|64|756452652161
1k6v|Taşkın İlter|az|EF|63|464657616069
4y47|Zak Jules|gb-sct|B|63|724055586174
54o5|Mete Kaan Demir|tr|JKH|63|795557662745
5wq6|Anıl Yaşar|tr|B|63|542246386272
1s76|Charles-André Raux-Yao|fr|FHG|62|745861636168
1v3d|David Costa|cv|GHIF|60|685258663941
5ta4|Talha Ülvan|tr|D|60|583851625859
1qxr|Christ Sadia|ci|KJI|58|755449623961
5vl7|Ahmed Abdullahi|ng|L|58|755842601853
1stt|Abdou Sy|sn|L|57|525737502972
5t8h|Hamza Yiğit Akman|tr|FE|57|735055664840
1t6p|Diabel Ndoye|sn|BE|56|633136435958
1mj1|Arda Yavuz|tr|CB|55|602843515057
1to3|Umut Keseci|tr|A|52|575057555745
>DSC||de2
54ur|Tim Handwerker|de|CHFJ|70|815463666269
55ta|*Joel Grodowski|de|LKJG|70|896861683372
5udw|Monju Momuluh|de|IK|70|906360713564
59b7|Maximilian Bauer|de|B|69|532647527073
5f3x|Stefano Russo|de|EFB|69|685362636777
5scc|Henri Koudossou|de|DICK|69|765364656566
4vwq|Marvin Mehlem|de|FGL|68|706568715864
5iwj|Maximilian Großer|de|B|68|593455556776
5j0a|Jonas Kersken|de|A|68|675368766771
5sn7|Marius Wörl|de|FJGH|68|746266696366
5dmq|Jannik Rochelt|de|HGJF|67|816161674664
1jvo|Benjamin Boakye|de|IHDC|66|815658664761
505w|Joel Felix|dk|B|66|493948516670
588n|Leon Schneider|de|B|66|754054616571
1ltm|Felix Hagmann|de|DCIH|65|754456616161
5463|Arne Sicker|de|CBH|65|814058646057
54x9|Isaiah Young|us|KHIJ|65|825958683164
597g|Roberts Uldriķis|lv|L|65|476355563378
51js|Sam Schreck|de|FEGB|64|665061656057
5l1w|Jeredy Hilterman|sr|L|64|676452632269
5mt4|Lukas Kunze|de|FG|64|726259616077
5fcj|Leo Oppermann|de|A|61|635959656358
1l29|Daniel Richter|de|JKLH|59|725652633444
1qe3|Philip Hildesheim|de|A|58|605854606056
1vvl|Till Wegener|de|FE|58|603858614953
1rmc|Eyyüb Yasar|de|EF|57|575254565549
>xcz|Jeju United|kr
54vg|Julien Célestine|fr|B|70|672647567073
1s77|Emerson Negueba|br|HLJ|68|905755724072
4z29|Kim Dong Joon|kr|A|68|706965707064
5lhe|Kim Ryun Seong|kr|CEHF|68|733558636268
1ic3|Italo|br|FE|67|716465666680
4qvv|Lee Chang Min|kr|FE|67|606769686170
4zo9|Yu In Soo|kr|HDJC|67|805957665670
54bp|Matheus Aiás|br|LG|67|746652692763
1nar|Jang Min Gyu|kr|EBF|66|602751486476
56si|Kim Jae Woo|kr|BDE|65|734546506373
1nka|Park Su Bin|kr|FIE|64|695364655065
4jrb|Tobias Figueiredo|pt|B|64|453044506473
57ry|Park Chang Jun|kr|HJD|64|805553655969
4ee6|Rim Chang Woo|kr|DBE|62|704852605972
4jar|Chung Woon|kr|BC|60|525762615966
5lgw|Shin Sang Eun|kr|KLDI|60|815151602264
5ped|Kim Shin Jin|kr|LFBE|59|625551585170
1nkb|Choi Byung Wook|kr|IK|57|705448622541
5htv|Heo Ja Woong|kr|A|57|565654585655
1smp|Kwon Gi Min|kr|B|56|592337425659
1j4z|Jo In Jung|kr|FCE|54|655249514560
5l3u|Heo Kang Joon|kr|B|53|552741495164
1smt|Park Min Jae|kr|DI|50|662534444753
1j34|Kim Jae Min|kr|FIE|49|533948494155
1nke|Joo Seung Min|kr|A|49|495049454949
1smu|Yoo Seung Jae|kr|KI|48|594640502041
1sxa|Kang Dong Hwi|kr|FE|48|594046483954
>xd0|Dundee United|sc
56mr|Will Ferry|ie|HCJ|70|825468686471
55dv|Mehdi Merghem|dz|IK|68|766564705071
1kec|Jesse Randall|nz|JLKH|67|846758683763
1kou|Vicko Ševelj|hr|EFB|67|614861606770
5o2l|Dylan Tait|gb-sct|EGF|67|715964676363
5rxf|Zac Sapsford|au|LJKG|67|826655663358
4w7l|Jack Walton|gb-eng|A|66|676460666767
55fv|Panutche Camará|gw|FGE|66|836060676472
1sk2|Emmanuel Agyei|gh|EF|65|664558656270
54jr|Julius Eskesen|dk|GFE|65|675864656063
5jyj|Ross Graham|gb-sct|B|65|523944506665
5kem|Lachlan Rose|au|LJH|65|826255634671
1pjr|Iurie Iovu|md|B|64|592841436569
5al5|Neil Farrugia|ie|HIKC|64|845457635567
5ueb|Kevin Ciubotaru|ro|CHJ|64|814258635865
1j8l|Idjessi Metsoko|tg|L|63|636045572161
5l11|Joshua Rawlins|au|DBI|63|734055605769
5ptc|Bert Esselink|nl|B|63|543146436273
1po7|Dario Naamo|iq|DIH|62|732951605658
5xe9|Daniel Bennie|au|IHLK|62|746055642155
1icu|Michael Forbes|gb-nir|B|61|523145506067
5t5k|Jordan Amissah|gh|A|61|625760646258
5r05|Miller Thomson|gb-sct|KID|59|735157615546
>xd1|Silkeborg IF|dk
580i|Callum McCowatt|nz|GHIF|70|767068705575
5pxm|Pedro Ganchas|pt|B|68|623748476879
5mkq|Younes Bakiz|dk|GJFH|67|696667683267
5mm4|Alexander Busch|dk|B|67|683748596865
1kto|Mads Freundlich|dk|FE|66|565561646171
52rv|Andreas Poulsen|dk|CH|66|744462646073
586r|Mads Larsen|dk|FE|66|745761666062
5ibw|Robin Østrøm|no|BDC|66|703655596478
5sm3|Maël de Gevigney|fr|BD|65|612850526670
4kzv|Jens Martin Gammelby|dk|DI|64|836459585474
5b3e|Rami Al Hajj|se|GFLE|63|695661654861
5f0h|Pontus Rödin|se|B|63|602845596268
5mkp|Sofus Berger|dk|FG|63|695264645656
5o7y|Oliver Ross|dk|GLF|63|696158663058
5om3|Aske Andrésen|dk|A|63|626162646262
5qmf|Alexander Simmelhack|dk|L|63|756151602967
5ysb|Villads Westh|dk|FHEJ|63|665162655763
1ktl|Julius Lorents|dk|FG|62|765257635661
1l38|Alexander Madsen|dk|B|61|592637506264
1pp0|Simon Stüker|dk|DC|60|734657625448
1vnu|William Møller|dk|B|58|512544385861
5isc|Melker Jonsson|se|B|58|602435415862
1pdr|Bastian Holm|dk|A|56|575556565754
1pp1|Mikkel Øxenberg|dk|EF|56|634749525457
1ucm|Malthe Hansen|dk|L|53|575339483159
>xd2|Arezzo|it2
58ps|Julián Illanes|ar|B|70|693149547172
1ub1|Emiliano Pattarello|it|KI|68|736966703152
44ln|Artur Ioniță|md|FE|68|566867676878
5j4r|Camillo Tavernelli|it|JH|68|686967704859
5xo5|Alessandro Arena|it|KLIG|68|826463723550
4evr|Marco Chiosa|it|B|67|663453616769
4kzp|Alberto Cerri|it|L|67|347152603878
595c|Pietro Cianci|it|L|67|626762664469
5wyq|Muhamed Serifo Varela Djamanca|gw|JKHI|67|746463683753
1ld2|Mario Ravasio|it|L|66|626754652766
1ub2|Matteo Gilli|it|B|66|593148546769
1ufm|Luca Chierico|it|FE|66|736865695958
4pcv|Filippo De Col|it|DI|66|715559646268
5rb4|Andrea Cagnano|it|CB|66|634361616471
1j2k|Mattia Sala|it|GIFK|65|646160664965
1ub3|Alessandro Renzi|it|DI|65|674356626064
1v7i|Fabio Tito|it|C|65|654957626161
48jd|Andrea Seculin|it|A|65|656259666565
4s2n|Mauro Coppolaro|it|BD|65|684253576470
4sxl|Alessandro Capello|it|L|65|706359633066
52ym|Shaka Eklu Mawuli|gh|FE|65|746362686373
57jd|Mattia Viviani|it|EF|65|665562636167
5rf7|Samuele Righetti|it|CH|65|653755596160
1pvv|Alessandro Nunziante|it|A|62|616156626162
1svl|Marlon Mena Martínez|do|D|62|684049545962
1ucj|Luca Trombini|it|A|61|636063596362
1qew|Matias Casarosa|ar|B|60|663950585866
1vcw|Aleandro Manes|it|GF|56|674951573951
>xd3|Puerto Cabello|sud
5dju|Joel Graterol|ve|A|70|716768687170
5u4p|Gustavo González|ve|EF|69|675667646663
5fus|Robinson Flores|ve|IHKJ|68|756561715471
5pjn|Jiovany Ramos|pa|B|68|593356556872
3x4g|Roberto Rosales|ve|CDH|67|706465706466
53a6|Jefre Vargas|ve|DI|67|755058636267
55xy|Júnior Moreno|ve|EFB|67|555765666272
58o2|Pablo Lima|uy|EF|67|605269606171
58wy|Edwuin Pernía|ve|L|66|586951582671
5fx3|Daniel Saggiomo|ve|GKJF|66|686066664256
5kln|Jean Franco Castillo|ve|KJHI|66|786560652161
5lcy|Gerónimo Bortagaray|uy|B|66|632535386970
5qbp|José Manuel Hernández|ve|JKH|66|716965683861
47wx|José Manuel Velázquez|ve|B|65|533254596466
50lr|Andrés Ponce|ve|L|65|706648642667
5e9p|Luis Romero|ve|A|65|646565656467
5w40|Gerardo Padrón|ve|HFGJ|65|725660684945
1mh0|Geremías Meléndez|ve|B|64|642543486570
5gpp|Luis Casiani|ve|DICK|64|714958615963
5kbi|Jhon Marchán|ve|GFE|64|795957692733
5u4q|Harrison Contreras|ve|FE|64|656664656460
5uf3|Jayson Martínez|ve|KJI|63|755659634552
5kui|Eduardo Herrera|ve|A|62|625961636260
5lrd|Pierangelo Pagnano|ve|FGKE|62|706059615452
5w41|Heiber Linares|ve|CBH|62|713446556360
1nom|Musa Isah|ng|FE|61|704063595848
1not|Diego Osorio|ve|L|59|636249562254
>xd4|Radomiak Radom|pl
5dmc|Jan Grzesik|pl|CDIH|70|786270676372
4dgu|Rafał Wolski|pl|GFE|69|526572723563
5jmh|Zié Ouattara|ci|DIK|69|795462706467
1mvv|Steve Kingue|cm|B|68|653345496675
52ho|Adrián Diéguez|es|B|68|493158546872
58ey|Luquinhas|br|HFJE|68|776564713557
5n4u|Kryspin Szcześniak|pl|BD|68|722748486872
4ylg|Roberto Alves|ch|FEG|67|736568675561
57np|Elves Baldé|gw|IKHJ|67|896261712644
58p3|Filip Majchrowicz|pl|A|67|706165677066
5at4|Ibrahima Camará|gn|EF|67|544861636471
5eh2|Romário Baró|pt|FIEK|67|686166695965
54bz|Conrado|br|CHJ|66|825659686163
5fe1|Abdoul Fessal Tapsoba|bf|LHIJ|66|816754682255
5mjs|Jérémy Blasco|fr|B|66|634158566574
4ich|Christos Donis|gr|EF|64|696262645972
1jlh|Ronaldo Lumungo|st|IKHJ|63|755256642546
50pm|Ché Nunnely|sr|IKHJ|63|855454672555
56u9|Bartłomiej Gradecki|pl|A|63|676060646762
5rto|Kacper Karasek|pl|FE|63|706464655059
4jae|Mateusz Cichocki|pl|B|62|393249486261
5rcp|Fernand Gouré|ci|L|62|555948572661
5lhb|Filip Koperski|pl|DIFE|60|644655575760
5z98|Wiktor Koptas|pl|A|59|605855626057
1mii|Manu|ao|IHLK|57|735252592941
1snj|Adam Żabicki|pl|FE|54|714554584552
1t0f|Oskar Markiewicz|pl|CD|52|552936395462
>xd5|Lausanne-Sport|ch
5i7e|Jamie Roche|se|FEB|70|706565676978
5awf|Kevin Mouanga|cg|BDE|69|703146517077
5jdz|Brandon Soppy|fr|DIFK|69|815063676374
4ow7|Olivier Custodio|ch|FEDG|68|545072666571
5f6v|Nicky Beloko|ch|FE|68|736262686678
5nog|Karim Sow|ch|B|68|593344396876
1l6l|Omar Janneh|es|LJ|67|796647641865
4hhk|Florent Mollet|fr|GFIE|67|536675655154
4yh7|Morgan Poaty|cg|CH|67|835055666273
1ni2|Beyatt Lekoueiry|mr|GFLE|66|755762713864
5iu4|Alban Ajdini|xk|LHJ|65|746563683365
5rqp|Tyler Fredricson|gb-eng|B|65|653650566567
5ulb|Theo Bergvall|se|DCIH|65|844257635866
1ls3|Enzo Molebe|fr|LH|64|806350711960
5vd2|Nathan Butler-Oyedeji|gb-eng|LFGE|63|796256664160
1nq3|Sékou Koné|ml|EF|61|584953625857
4ifh|Thomas Castella|ch|A|61|616160626162
5nhc|Melvin Mastil|dz|A|61|625959636261
5xhj|Seydou Traoré|ci|LKG|60|715842602160
1r0y|Ibrahim Bah Mendes|ch|IK|59|725250643353
5zbg|Hamza Abdallah|fr|D|59|773544525551
1ief|Dircssi Ngonzo|ch|BC|58|582637425868
1ku0|Souleymane N'Diaye|ch|FEL|57|694752595364
1vjj|Emilien Grosso|ch|A|52|524952605248
>xd6|City Torque|sud
5igr|Gonzalo Montes|uy|FEB|70|676569685965
5yn4|Pablo Siles|uy|EF|70|554568626866
55p2|Franco Torgnascioli|uy|A|69|697362646969
5kgy|Esteban Obregón|ar|KIJ|69|826661715171
5kk8|Franco Pizzichillo|uy|FDE|69|645969676455
5ggq|Facundo Silvera|uy|CH|68|685962626771
5kaj|Salomón Rodríguez|uy|L|68|636654613167
1sqq|Sebastián Cáceres|uy|FEI|66|666163646765
5ffo|Ezequiel Busquets|uy|DC|66|665457606464
5vb9|Gastón Rodríguez|uy|A|66|676763656766
1sqg|Eduardo Agüero|uy|DBI|65|664437516665
1sqi|Nahuel da Silva|uy|L|65|686748622167
1sqk|Diogo Guzmán|ar|KJFI|65|726262655058
1t2d|Ramiro Lecchini|uy|JKHI|64|695559672457
5hd5|Juan Ignacio Quintana|uy|IKD|64|815458635168
5vcj|Kevin Silva|ar|B|63|673337416570
1sqh|Luka Andrade|ar|JKH|62|706255672247
1sqj|Lucas Duré|uy|FE|61|685360624863
1sql|Nahuel Leivas|uy|CH|61|683650595856
1sqo|José Tarán|uy|BE|61|614052546166
1t78|Facundo Martínez|uy|JKH|60|735654624452
1sr7|Valentino Würth|uy|D|59|654852595356
1sqn|Fabricio Silveira|uy|B|58|612734356061
1u11|Nicolás Pérez|uy|BDC|57|543441426060
1umb|Andrés Muñoz|uy|L|56|605944493158
>xd7|Carabobo FC|sud
5lw0|Maurice Cova|ve|FEGB|70|707174704566
4can|Yohandry Orozco|ve|GHJF|69|716966723138
5uez|Juan Camilo Pérez|ve|FCHG|68|696468695858
1o91|Matías Núñez|ar|EFB|67|715363606560
1o92|Joshuan Berríos|co|KJHI|67|676658672258
1o93|Ezequiel Neira|ar|B|67|522737416775
4gec|Alexander González|ve|DIC|67|766561726175
5gmi|Leonardo Aponte|ve|BDE|66|703052626766
5k1g|Eric Ramírez|ve|L|66|666754624173
5kig|Jean Franco Fuentes|ve|B|66|603852476768
5lka|Edson Castillo|ve|EF|66|535360646366
5gi8|Marcel Guaramato|ve|DBCE|64|774757616167
5vtm|Franner López|ve|FJEH|64|626162656058
5vtn|Loureins Martínez|ve|L|63|796545602252
5w8t|Angelo Lucena|ve|IGFK|63|696660634951
5kor|Abraham Bahachille|ve|FBE|62|585959585965
5vtp|Franyer Oliveros|ve|BC|60|582348326064
1oa1|Sebastián Mendoza|ve|FE|59|644356615154
>xd8|Brommapojkarna|se
5mpt|Mads Hansen|dk|KILG|70|816764694172
5lgq|Oliver Zandén|se|CH|69|744261576665
4w6d|Oliver Berg|no|GFLE|66|626763675277
1klw|Lukas Björklund|se|FLG|65|696462675272
1lkt|Leo Cavallius|se|A|65|646367656462
57lh|Simon Strand|se|CDEF|65|813253615876
5zug|Obilor Denzel Okeke|no|HJLG|65|856058672272
1six|Andreas Troelsen|dk|B|64|644549536370
1sli|Jordan Simpson|se|B|64|593045556371
5thk|Kaare Barslund|dk|EFB|64|622951616369
4kqi|Serge-Junior Martinsson Ngouali|ga|EF|63|505861646167
5qc4|Rasmus Örqvist|se|FKDG|63|686059646276
1n1l|Oskar Cotton|se|BC|62|642245556264
4bxb|Davor Blažević|se|A|62|635856646361
5ulc|Wilmer Odefalk|se|GFE|62|645759655558
1o7h|David Isso|se|L|61|696041581966
5um0|Anton Kurochkin|se|HIJK|61|725455623257
1jv9|Evans Botchway|gh|ILHK|60|915249632742
1jmd|Kamilcan Sever|tr|L|59|755746571758
1qus|Baba Salifu Apiiga|gh|C|59|782651605252
1quv|Courage Otokwefor|ng|L|58|735748561755
1r0u|John-Oliver Lacayo|se|A|57|625552596254
1rxx|Rasmus Bergvall|se|D|56|643549515149
1n1k|Emir El-Kathemi|se|D|55|573348545152
1r33|Atle Wahlund|se|FGE|55|705851593150
>xd9|Empoli|it2
5pat|Gerard Yepes|es|FE|70|645867737053
4y4q|Samuele Perisan|it|A|69|686467746867
50ty|Lars Joseph Ceesay|gm|IDGF|69|895960685972
5rdm|Marco Curto|it|B|69|624049526877
5y4r|Stiven Shpendi|al|LG|69|687060693462
49ft|Simone Romagnoli|it|B|68|414550556871
5jw2|Luca Magnino|it|EF|68|785663666576
5o08|Karim Zedadka|dz|CH|68|775863706455
5tte|Duccio Degli Innocenti|it|EF|68|725765696468
1lh6|Bohdan Popov|ua|L|67|656753643671
5f0q|Cristian Cauz|it|B|67|775059626669
5set|Edoardo Saporiti|it|GF|66|716163675166
5sq3|Luca Belardinelli|it|FE|66|685663636369
5y73|Filippo Distefano|it|L|65|736856693246
5o0i|Flavio Bianchi|it|LG|64|716548642654
1lh8|Lorenzo Tosto|it|B|62|632942466363
5ttg|Gabriele Indragoli|it|B|62|623348476264
5ir0|Federico Brancolini|it|A|61|576367605763
5ys4|Jacopo Seghetti|it|A|61|615859586165
1mnt|Thomas Campaniello|it|L|58|545845591944
>xda|GC Zürich|ch
5sd2|Justin Hammel|ch|A|70|736867747368
55ls|Giotto Morandi|ch|GIFK|68|766668695263
54ek|Maximilian Ullmann|at|CHJ|67|825961646070
5x3e|Abdoulaye Diaby|ml|B|66|562741416283
1llf|Imourane Hassane|bj|EFB|65|653755586269
49rm|Amir Abrashi|al|EF|65|345458655969
58q8|Julian von Moos|ch|LIKG|65|816260682859
5gyi|Óscar Clemente|es|HKFJ|65|655565624947
5lrm|Lee Young Jun|kr|L|65|656647572377
5tli|Ismajl Beka|xk|B|65|433945426373
5y5g|Tim Meyer|ch|FE|65|715362676465
1ldc|Bujar Pllana|al|B|64|633547476372
5mk2|Nikolas Muci|ch|LHG|64|666645612066
1r61|Samuel Krasniqi|ch|IHJD|63|655559663046
57bb|Allan Arigoni|ch|DBCI|63|883849596071
5p35|Luke Plange|gb-eng|LKJG|63|706449653356
5xgk|Simone Stroscio|ch|BHIC|63|644558596461
4kln|Saulo Decarli|ch|B|61|443449526066
1m9w|Yannick Bettkober|de|BD|60|652334356163
5zsl|Samuel Marques|ch|ID|60|644657614548
1ne7|Leart Kabashi|ch|FHLE|59|714756625063
1s2r|Luka Mikulić|ba|B|59|542836435960
1pgj|Matteo Mantini|it|EF|57|553651545457
1ptb|Dorian Paloschi|it|B|57|492633355669
1rm2|Nico Rissi|ch|C|57|643642545560
1pgm|Pantaleo Creti|it|D|56|612835545553
1vl0|Denis Sahin|ch|FE|56|654154614454
1pu9|Loris Giandomenico|ch|C|55|642737545156
1vjz|Alieu Conateh|gm|JH|54|595045602446
1v67|Dominik Papic|ch|FE|53|654252524660
1v92|Marvin Hübel|ch|A|52|485157524856
>xdb|SC Oțelul Galați|ro
1i8q|João Lameira|pt|FEB|69|615462696374
4t96|Pedro Nuno|pt|GFE|68|616567704359
5ila|Cosmin Dur-Bozoancă|ro|A|68|676665706768
5t2l|Andrezinho|pt|HGJF|68|765766703045
5bfy|Paul Iacob|ro|B|66|525060606671
1s4y|Teodor Lungu|md|FE|65|575765626464
58b2|Patrick|cv|LHJ|65|466754632972
5sdz|Habib Sylla|ci|DI|65|713758656166
5ucl|Né Lopes|pt|B|65|583750496570
5x2m|Milen Zhelev|bg|D|65|603051596372
5yhk|Miguel Silva|pt|C|65|684058626274
5bg5|Andrei Ciobanu|ro|FG|64|536065675059
1il5|Kazu|br|CH|63|764658615963
1n21|João Paulino|cv|JKGH|63|746261643660
1uog|Giannis Christopoulos|gr|BD|62|613133396175
5z4v|Denis Bordun|ro|IK|61|665155642549
1vck|Robert Olteanu|ro|CH|59|755153565458
1vco|Viorel Balanica|ro|KI|59|745656593152
5n7s|Mario Contra|ro|A|58|565961575658
1pgi|Dan-Emilian Neicu|ro|B|57|533340405568
1pgl|Matei Frunză|ro|FE|57|664855575454
1pgk|Dan-Cristian Neicu|ro|L|56|565739552161
1vcn|Darius Ionut Paharnicu|ro|A|56|585657565854
1ora|Radu Postelnicu|ro|KGI|53|724347562640
>xdc|Lyngby BK|dk
1ikq|Munashe Garananga|zw|B|69|684352596677
5g1v|Casper Winther|dk|FE|67|665964685969
50xl|Frederik Gytkjær|dk|L|66|666558663774
5bxp|Ísak Þorvaldsson|is|L|66|726360655277
4s7m|Jens Jakob Thomasen|dk|FEB|65|536063636266
5kpe|Lauge Sandgrav|dk|FHGJ|65|606062645865
5k7h|Jonathan Ægidius|dk|A|64|646156666463
5vkn|Mikkel Fischer|dk|B|64|652745566464
1ono|Daníel Freyr Kristjánsson|is|CEHF|63|624357596059
54iz|Oskar Snorre|dk|A|63|636261636361
5e26|Malik Abubakari|gh|L|63|716250592775
5rr1|Oskar Buur|dk|DIK|63|863253635666
1igf|Gustav Fraulo|dk|IK|62|675959594961
4s2u|Mathias Hebo|dk|FE|62|446162615668
57p5|Simon Colyn|ca|HLJ|62|646259653054
5wg4|Asbjørn Bøndergaard|dk|L|62|556350603063
5yfo|Diego Kochen|us|A|62|616260636162
1ko8|Oliver Højer|dk|GHF|61|525961654851
1ujc|Renzo Tytens|be|C|61|784050565754
1ovv|William Steindorsson|dk|FLEG|57|705552574654
1ovw|Mathias Kaarsbo|dk|FE|57|685251574956
1urp|Aksel Lund Jørgensen|dk|FE|53|524249534352
1w00|Malthe Henriksen|dk|B|53|502742355552
>xdd|Grenoble Foot 38|fr2
1is8|Leonardo Cerri|it|L|69|516849603273
4yxl|Maël Corboz|us|FEG|69|776166696173
58n0|Clément Vidal|fr|B|69|403548577072
5jf2|Matthéo Xantippe|fr|CFE|69|775259706273
4ybl|Alexandre Olliero|fr|A|68|686366706867
5p09|Yadaly Diaby|gn|HLIJ|68|806963703674
590q|Yohann Magnin|fr|EFDI|67|655759646568
5ir4|Lucas Bernadou|fr|FE|67|655466676065
5kqn|Loris Mouyokolo|fr|B|66|584143466482
4wmo|Bobby Allain|fr|A|65|636567646366
58ay|Moussa Djitté|sn|L|65|706256672865
5byf|Ugo Bonnet|fr|L|65|716552623071
5m0n|Mamady Bangré|bf|IFGK|65|725662684547
1lhd|Nesta Zahui|fr|IDLK|64|815258685846
5ow9|Baptiste Mouazan|fr|GLF|64|575462685958
5bwn|Allan Tchaptchet|fr|B|63|383646416175
5szl|Samba Lélé Diba|sn|EF|63|484852586178
5wqq|Evans Maurin|fr|HIGJ|63|736355662061
1pfr|Mathieu Mion|fr|C|62|682947566259
1s6y|Arthur Lallias|fr|LI|62|645848652565
5rpf|Efe Sarıkaya|tr|B|62|723247546074
1i0m|Mohamed Bechikh|fr|L|61|726251592257
5ygi|Ange-Loïc N'Gatta|ci|D|61|563551626166
5i02|Dillon Hoogewerf|nl|IHK|60|795851622547
5uqt|Théo Borne|fr|A|60|586352645856
1vvx|Farouq Limouri|nl|B|59|582839396257
1vvw|Sakhalou Niakaté|fr|D|58|653244545558
>xde|HamKam Fotball|no
1iuk|Loris Mettler|ch|FG|69|606565706555
5ain|Fredrik Sjølstad|no|B|68|554358636774
1n52|Duarte Moreira|pt|L|67|726753652866
43ht|Marcus Sandberg|se|A|67|656663676565
5h0z|Patrick Metcalfe|ca|FDEG|67|605862666173
1j0c|Luc Mares|nl|BE|66|515258556574
4ikg|Anders Trondsen|no|CFEH|66|736565656271
53sj|Viðar Ari Jónsson|is|DIK|66|835659636069
1nhd|Aksel Baran Potur|tr|FG|65|705860636264
5z1p|Martin Gjone|no|B|65|573248546569
511q|Henrik Udahl|no|L|64|756247622572
5umf|Danilo Al Saed|iq|HJ|64|805955662655
1pza|Ethan Amundsen-Day|no|BCE|63|652544506267
4x7y|Snorre Strand Nilsen|no|DI|63|664255585972
5qjy|Halvor Rødølen Opsahl|no|B|63|542543486367
1itv|Markus Johnsgård|no|FE|62|605961615159
1iu6|William Osnes-Ringen|no|GFE|62|585760624557
1pxj|Blerton Isufi|xk|GF|60|685460583958
5dvw|Noah Alexandersson|se|GF|60|725355634837
5v4f|Sander Østraat|no|A|58|585657595856
1o82|David de Ornelas|no|KI|56|655652562837
5v3b|Aleksander Andresen|no|CH|56|763953614644
1rnw|Simon Rusen|no|A|55|545251545455
1u3i|David Benjamin|ng|JLH|54|735340562146
1nh1|Ola Nikolai Rye|no|C|53|602634465259
>xdf|Dep. La Guaira|lib
1r1p|Carlos Faya|ve|FE|69|676268686363
4hbk|Carlos Rivero|ve|B|69|573352606874
5knd|Juan Castellanos|ve|IGK|68|646569704354
5pou|José Alí Meza|ve|LKG|68|716963683865
5pt1|Flabián Londoño|co|LJ|68|786753662261
4ly6|Guillermo Ortíz|ar|B|67|614146496672
5ftr|Cristopher Varela|ve|A|67|676072706767
5hl4|Luis Peña|ve|DKI|67|775165696058
5ae7|Anthony Uribe|ve|L|66|746546631978
5kj4|Rommell Ibarra|ve|EFB|66|705662626465
5kny|Juan Perdomo|ve|FE|66|705664685658
5qui|Martín Gianoli|uy|B|66|643447496766
1r7h|José Miguel Correa|ve|FE|63|645465635258
5eio|Nelson Hernández|ve|DI|63|705660685857
5h93|Yackson Rivas|ve|KI|63|795954654257
5lrt|Manuel Sulbarán|ve|HIGJ|63|775256663946
5z47|Miguel González|ve|HJ|62|725256644548
5z48|César da Silva|ve|FE|62|605555606155
1sh5|Jorge Sánchez|ve|A|61|645548656460
1na4|Genderson Ascanio|ve|C|58|652647565456
1tpl|Abraham Pacheco|ve|A|55|585748575851
>xdg|SC Cambuur|nl
1u2a|Ismaël Baouf|ma|B|69|623548546967
4qen|Mathieu Maertens|be|GLF|69|667068686469
5jhx|Jamal Amofa|nl|B|68|753450656772
5k7e|Thijs Jansen|nl|A|68|706664707064
5esy|Devid Eugene Bouah|it|DI|67|694263656362
1u2d|Rik Mulders|nl|DI|65|692753556350
5o39|Ilyes Hamache|fr|JKLH|65|806059702155
1u2i|Iwan Henstra|nl|KJIH|64|666257652455
54sp|Nicky Souren|cw|EF|64|765462636062
5pl3|Jorn Berkhout|nl|B|64|733246566563
1w1u|Sami Bouhoudane|ma|L|63|676345602052
1mlm|Rafik El Arguioui|ma|GF|62|665661654356
1o1i|Lucas Jetten|nl|CKJH|62|874556675452
1pu1|Skye Vink|nl|LG|62|705947623060
5t3l|Nicolas Binder|at|L|62|626045582776
1u0v|Ryan van de Pavert|nl|FDE|61|704657665959
1u2f|Daan Visser|nl|EF|61|653553505662
1u2j|Wiebe Kooistra|nl|JKDH|61|775751622242
1u2h|Fabian Kvam|no|JH|60|715752612437
1u2g|Ethan Apkakou|fr|EF|59|583353515657
1v3x|Morgan Costarelli|fr|C|58|633544605454
1v3z|Wiebe van der Heide|nl|FE|58|655062664451
1v3y|Danyello Look|nl|JKHI|57|746149583153
5u7c|Jasper Meijster|nl|A|56|555760565556
1u29|Matthijs Kalisvaart|nl|A|55|555551535556
>xdh|Stockport|en3
3zmn|Oliver Norwood|gb-nir|FE|69|336373646663
4isp|Ben Osborn|gb-eng|FCHG|68|626470706359
4tm1|Kyle Wootton|gb-eng|LB|68|686652645886
4qru|Eoghan O'Connell|ie|B|67|584149546581
4wr5|Josh Dacres-Cogley|gb-eng|DBI|67|905160665971
56b0|Jack Diamond|gb-eng|IGKF|66|896059663458
5loe|Lewis Bate|gb-eng|FE|66|685865686058
5roe|Ethan Pye|gb-eng|B|66|683251566677
5pcd|Arttu Hoskonen|fi|B|65|623648486472
5xas|Brad Hills|gb-eng|B|65|694048566475
5yl5|Malik Mothersille|jm|HGJL|65|836355663164
1ike|Adama Sidibeh|gm|LIGK|64|886149641967
4wzm|Tayo Edun|gb-eng|CH|64|735258636065
5mx1|Lewis Fiorini|gb-sct|FE|64|655961665559
5na5|Ryan Glover|gb-eng|IHKJ|64|835358635267
5r4s|Ethan Ennis|gb-eng|IDK|64|805758655171
5rok|Owen Moxon|gb-eng|FE|64|666064636274
1u4d|Oliver Whatmuff|gb-eng|A|63|626065636262
4e0h|Mikaël Mandron|fr|LG|63|526453604576
4kce|Callum Camps|gb-nir|FEG|63|676062645764
5e3e|Kyron Gordon|gb-eng|BDI|63|683949556172
5nfm|Harry Wood|gb-eng|GLF|63|665964645359
1mnk|Benoný Breki Andrésson|is|LG|62|706152603561
570u|Luca Ashby-Hammond|gb-eng|A|62|635962646358
5a09|Ryan Rydel|gb-eng|CHJ|62|815356595564
1ngd|Thomas Wilson-Brown|gb-eng|B|61|592643496070
5jxs|Jay Mingi|gb-eng|BDFI|61|715158665867
1v25|Jason Adigun|gb-eng|GF|58|655255593654
1ldn|Che Gardner|gb-eng|IDGK|57|755548594239
5w2s|Andrew Wogan|ie|A|56|575455575754
>xdi|USL Dunkerque|fr2
410g|Steven Nzonzi|fr|EF|69|325665636971
4xg6|Thomas Robinet|fr|LG|69|736962704073
55du|Opa Sangante|gw|B|69|465158596980
57rv|Lenny Vallier|fr|CH|67|756065666369
4yw1|Maxence Prévot|fr|A|66|646766636467
5bva|Allan Linguet|fr|DCI|66|713150666267
1ta4|Khalil Ayari|tn|KI|65|745962692949
5dr7|Adrien Lebeau|fr|GFI|65|765665694753
5yph|Ousmane Touré|fr|B|65|712649576664
1kst|Victor Mayela|fr|BCH|64|543950546365
56d8|Moha Ramos|es|A|64|646366636464
5xvg|Bram Lagae|be|BC|64|683448556568
1v6m|Egor Prutsev|ru|HGIJ|63|745361624245
1j22|Enzo Mayilla|fr|L|61|616047532467
1q3l|Théna Massock|fr|EBF|61|493853545860
1ps2|Souleymane Keita|fr|HLJ|60|795452643057
1s6o|Maedine Makhloufi|dz|C|60|634253575658
5wo4|Alex Daho|fr|HIJ|60|646658634354
1ru2|Mouhamed Sissokho|sn|A|59|605757606061
1vfi|Jordan Morel|fr|FE|59|634360575652
1q5d|Lenny Dziki|cg|DC|57|682742515244
1qxs|Franck Atoen|cm|EF|57|624153525557
1tog|Marco Decherf|fr|FE|57|624456614755
1u3j|Pape Malick Dieng|sn|LI|57|725749623448
>xdj|HJK Helsinki|fi
42vu|Teemu Pukki|fi|L|69|617061693668
4evb|Alexander Ring|fi|GFEL|69|677167696776
50s6|Lucas Lingman|fi|FE|68|646168705763
1mhe|Ville Tikkanen|fi|B|66|683344556573
1mkv|Pyry Mentu|fi|FE|65|645961675761
5afr|Till Cissokho|fr|B|65|443439406580
5i6m|Leonel Montano|dk|C|65|815561605771
5y7s|Mads Borchers|dk|LIHK|65|656747633270
1ll0|Santeri Haarala|fi|IK|64|776057632050
1q3p|Mihailo Bogićević|rs|B|64|682642516368
1sto|Matej Marković|hr|A|64|636660656362
50sc|Lassi Lappalainen|fi|HICJ|64|835856645157
1j1v|Amara Nallo|gb-eng|B|62|673249546068
1mhf|Jere Kallinen|fi|FHE|62|715555615258
1ro9|Alfie Cicale|gb-eng|JKHI|62|715657633355
5pro|Miska Ylitolva|fi|DI|62|763751595859
5udi|Jesse Öst|fi|A|62|606265626061
5wg3|Liam Möller|fi|KGFI|61|735956623455
5yzj|Jasper Samooja|fi|A|61|626561596260
1msi|Martin Kirilov|fi|GFE|60|665255624152
1myl|Kaius Simojoki|fi|CDB|60|684250575560
5wc0|David Ezeh|fi|ILK|60|765951632656
1lo8|Roni Hudd|fi|LG|58|775650592248
1reu|Antton Nylund|fi|FE|58|645651574856
1tai|Mitja Haapanen|fi|A|58|585659585856
1mu5|Mouhamed Guèye|sn|EF|57|653750515863
1ret|Emil Leveälahti|fi|B|56|552941455558
1myk|Eemil Toivonen|fi|DC|54|714650514753
>xdk|Zagłębie Lubin|pl
4356|Jasmin Burić|ba|A|69|706971687067
5isx|Aleks Ławniczak|pl|B|69|652942486980
1l0v|Marcel Reguła|pl|IGLK|68|715765673458
48ta|Damian Dąbrowski|pl|EF|68|675770676277
5lcd|Michalis Kosidis|gr|L|68|697048622369
5sr2|Filip Kocaba|pl|EFB|68|614960596673
5wxc|Roman Yakuba|ua|BCE|68|502641496779
4h30|Zlatan Alomerović|rs|A|67|656664676566
4jrt|Sebastian Kerk|de|GFJE|67|576970674857
4lt0|Michał Nalepa|pl|B|67|344446476780
5e9g|Damian Michalski|pl|B|67|535354556581
1kbz|Levente Szabó|hu|L|66|566746592775
1nn4|Josip Ćorluka|ba|DCH|66|682759606269
4pq7|Dominik Hładun|pl|A|66|686666666864
5xre|Igor Orlikowski|pl|DBIE|66|722949576570
1kpe|Jakub Kolan|pl|EF|65|634360616363
5ifh|Jakub Sypek|pl|IKH|65|815655674462
5mlv|David Čolina|hr|CHJ|65|754053636054
5moz|Mateusz Grzybek|pl|DICK|65|754660646060
5etq|Filip Szymczak|pl|LIHK|64|716158662168
1ly5|Mateusz Dziewiatowski|pl|FHE|62|705359625560
1slj|Mihael Mlinarić|hr|LGIK|62|646350602258
1upk|Szymon Łyczko|pl|IKGF|62|735460632547
4b84|Arkadiusz Woźniak|pl|LFG|60|545760605558
1or4|Kamil Nowogoński|pl|IGKF|57|754953584347
1sgw|Jakub Ligocki|pl|IKGF|55|705150562842
1kp7|Cyprian Popielec|pl|GF|54|705153573442
1vau|Franciszek Nowak|pl|A|53|535455555352
>xdl|Melbourne City|au
46hl|Mathew Leckie|au|HEJF|69|776765696376
4k7y|Awer Mabil|au|IHKJ|69|856462703463
56md|Nathaniel Atkinson|au|DFE|68|765464726078
4bzh|Aziz Behich|au|CH|67|746266696070
518s|Matheus Rossetto|br|FE|66|726164714759
4jmz|Andrew Nabbout|au|ILHK|64|776561654771
4zr7|Takeshi Kanamori|jp|ILHK|64|905853673071
56pe|Harrison Delbridge|au|BD|62|373340456175
5ml9|Max Caputo|au|L|62|696248572964
5ezf|Macklin Freke|au|A|61|626060616258
5nr5|Alessandro Lopane|au|EFH|61|695257655857
1ku5|Medin Memeti|au|LHIJ|59|696043554254
1m7y|Kavian Rahmani|au|HFJE|57|685653562548
1luv|Lawrence Wong|au|GL|56|624552603151
1r98|Besian Kutleshi|au|DB|56|632741415360
5zfi|Benjamin Mazzeo|au|IK|56|755048573446
5nqx|James Nieuwenhuizen|au|A|55|545553575450
5ymm|Quinn MacNicol|au|GF|55|635149572634
1pe6|Liam Bonetig|au|B|54|593332385562
1r3a|Ryan Kalms|au|B|53|622837445455
1luu|Peter Antoniou|au|D|52|532842534758
1r6p|Beckham Baker|au|HJ|52|715047552743
1kno|Jayden Necovski|au|B|51|592337404966
1rcl|Lachie Charles|au|A|51|474860574746
>xdm|Alemannia Aachen|de3
49t7|Manuel Riemann|de|A|69|666775676670
5j0c|Mika Schroers|de|LGJH|69|757165704057
5sbt|Mehdi Loune|ma|GF|66|685864725251
1l3f|Faton Ademi|xk|FGE|65|715263685867
1p7r|Joel da Silva Kiala|ao|BDE|65|644051546469
542r|Danilo Wiebe|de|EFB|65|535259606469
54yc|Marius Wegmann|de|B|65|562943546665
59pl|Stefan Bajic|fr|A|65|666565656664
5e0g|Lukas Scepanik|de|HGIJ|65|736060645465
1l3o|Meiko Wäschenbach|de|EF|64|664759656257
1os8|Kacper Kościerski|de|DI|64|693752646055
4snb|Gideon Jung|de|B|64|684157576367
5r79|Mika Hanraths|de|B|64|592743476374
5sc9|Petros Bagalianis|gr|B|64|643946536370
1kg8|Matti Wagner|de|CHIJ|63|764154615950
5t24|Fabio Torsiello|de|LGIK|63|736356662456
1vgh|Daniel Starodid|de|L|62|686048563873
4qfl|Valmir Sulejmani|xk|LHGJ|62|636055623965
5nq2|Nathan Bitumazala|fr|DG|61|614257636154
5vyg|Louis Köster|de|LHGJ|61|695558644362
5vq1|Ken Izekor|de|L|60|686044602260
5amq|Tom Hendriks|nl|A|59|595956575958
1n9e|Mika Pobrić|de|FE|55|693755544861
>xdn|Luton Town|en3
4c80|Jordan Clark|gb-eng|FGE|69|676370716468
4dq4|George Saville|gb-nir|EF|69|576367666671
4ty9|Kasey Palmer|jm|GF|69|636670725271
4vx7|Liam Walsh|gb-eng|FEG|69|626370735966
4w8z|Mads Juel Andersen|dk|B|69|373446496780
4urv|Jerry Yates|gb-eng|L|68|756856692969
4ye7|Hakeem Odoffin|gb-eng|BEF|68|685057596775
55w0|George Johnston|gb-sct|BC|68|633653616778
5f9b|Isaiah Jones|gy|DIFK|68|815664696358
5fkp|Teden Mengi|gb-eng|B|68|763954626774
4e7y|Kal Naismith|gb-sct|BC|67|536265626672
55q1|Shandon Baptiste|gd|FE|67|665766716765
5mq4|Lasse Nordås|no|L|67|766449632670
4ce6|Nahki Wells|bm|L|66|666763684362
4f1y|Devante Cole|gb-eng|L|66|846554662661
5iub|Shayden Morris|gb-eng|IK|66|916160672454
5yl1|Callum Marshall|gb-nir|LIK|66|706655644274
1s2q|Emilio Lawrence|gb-sct|HIJK|65|815960663449
569v|Tom Holmes|gb-eng|B|65|392553516474
5kb0|Josh Keeley|ie|A|65|666364666664
5yl2|Gideon Kodua|gb-eng|IHKJ|65|805959663657
5zuj|Sverre Sandal|no|FE|65|665863635570
44xh|James Shea|gb-eng|A|64|646260646464
5vpv|Reuell Walters|gb-eng|DBI|64|673853616266
5ynl|Joe Johnson|gb-eng|CB|64|673655616164
5jp1|Harrison Ashby|gb-sct|DC|63|754456605761
5ym0|Jake Richards|gb-eng|FGIK|63|715661665656
5z73|Jayden Luker|gb-eng|ILK|62|785857634862
1m8v|Benedict Benagr|gb-eng|HJ|54|754647574747
>xdo|Bengaluru FC|in
4e36|Ryan Williams|in|KLHI|69|796763715067
43bv|Sunil Chhetri|in|LJH|68|707057653271
4jl8|Borja|es|HIJ|65|755160683439
4pd0|Manuel de Iriondo|ar|EF|64|665456596179
50y4|Chinglensana Singh|in|BFDG|61|612641495976
4trx|Gurpreet Singh Sandhu|in|A|60|595658615965
5f9k|Suresh Singh Wangjam|in|FHEG|60|823955615673
52p2|Ashique Kuruniyan|in|JCH|58|874851564558
5kqb|Roshan Singh|in|CDHI|58|585055585160
5bli|Nikhil Poojary|in|DBI|56|674949555063
5ob8|Sivasakthi Narayanan|in|LIK|55|755548543146
1lwt|Vinith Venkatesh|in|FKGI|54|595352544856
1o27|Soham Varshneya|in|FE|54|614954525058
5b3q|Lalthuammawia Ralte|in|A|53|525454555253
5zq8|Sahil Poonia|in|A|52|535152525351
1mot|Ricky Meetei|in|B|51|552330315261
1sti|Bungson Singh|in|B|51|572126385355
1njo|Taorem Kelvin Singh|in|L|50|515238453054
5ype|Monirul Molla|in|L|50|615141501748
5z0v|Lalremtluanga Fanai|in|FE|50|574445534558
5zpn|Shivaldo Singh|in|FKE|50|574849504439
>xdp|Leyton Orient|en3
4f1f|Isaac Hayden|jm|EF|69|465761656874
5yq6|Alfie Gilchrist|gb-eng|DBI|68|584260626970
533a|Aaron Connolly|ie|LHGJ|67|756856692765
57rp|Dylan Levitt|gb-wls|FE|67|626368675960
5ac9|Idris El Mizouni|tn|FEG|67|645864656273
516b|Nathan Baxter|gb-eng|A|66|676662676766
533y|Demetri Mitchell|jm|HIGC|66|816062655657
56mg|Joseph Olowu|ng|B|66|733242526575
5rhp|Tony Springett|ie|IHKJ|66|806059695158
5ge2|Will Forrester|gb-eng|B|65|542447566472
5hik|Jaze Kabia|ie|LHJ|65|856455644263
5r76|James Morris|gb-eng|CBE|65|583657626566
5suv|Ollie O'Neill|ie|HIJK|65|805960654959
50ek|Tyreeq Bakinson|gb-eng|EF|64|655559626368
5ttl|Michael Craig|gb-sct|DEF|64|553859616364
1lya|Killian Cahill|ie|A|63|636163636362
500z|Sean Clare|gb-eng|DEFI|63|705057606166
50l3|Rarmani Edmonds-Green|gb-eng|B|63|613153546168
54am|Theo Archibald|gb-sct|HICD|63|766061635461
5b56|Armando Dobra|al|HGJF|63|825858664049
5kfq|Fin Stevens|gb-wls|DI|63|594460635962
1rf0|Yusuf Akhamrich|ma|IGDK|62|785754634754
5io0|Charlie Wellens|gb-eng|GIFK|62|646161625760
5qlc|Zech Obiero|ke|FGH|61|735456645858
1jjq|Phil Chinedu|gb-eng|BC|58|663042395474
1w1j|Tariq Al Sadi|om|LIK|58|745845622052
1lc8|Noah Phillips|gb-eng|A|55|565352575654
1py0|Dan Carter|gb-eng|GF|53|664649574048
1uz6|Alfie Wellens|gb-eng|FE|53|684754574750
>xdq|Wehen Wiesbaden|de3
4h3c|Florian Stritzel|de|A|69|716854707173
4wwj|Philipp Hercher|de|IDK|67|736261666272
5k20|Niklas May|de|CHJ|67|774860676262
5z71|Moritz Flotho|de|L|67|636757622472
5fje|Lukas Schleimer|de|GILF|66|756062684458
5hxj|Jordy Gillekens|be|B|66|602340476766
5x86|Tarik Gözüsirin|de|FEG|66|785966685869
5x8t|Max Brandt|de|FGEB|66|685862705665
1qfb|David Suárez|es|EFB|65|593259506473
5rxc|Nikolas Agrafiotis|rs|L|65|726446612573
5vhx|Justin Janitzek|de|BCE|65|613854506861
4d3a|Florian Hübner|de|B|64|294342406566
50go|Gino Fechner|de|EFB|64|745254606375
5hd9|Simon Stehle|de|KLJI|64|905755633462
5noi|Robin Kalem|de|IHGK|64|805860652756
5x7k|Donny Bogićević|de|GFE|64|635858633861
58c2|Sinan Karweina|de|LIGK|63|746162654164
5e7c|Fabian Greilinger|de|HC|63|814755665461
5mkm|Jakob Lewald|de|B|63|613145516174
5xq9|Noah Brdar|de|A|63|666160656664
1p5v|Ayoub Chaikhoun|ma|FE|61|695058675355
1n96|Tim Neubert|de|B|60|632737345875
5zs9|Ben Nink|de|DBI|60|593853575860
1seh|Ibrahim Ati Allah|de|KGI|58|635556622445
1p5m|Finn Ludwig|de|A|53|495655534956
>xdr|AS Nancy Lorraine|fr2
4hig|Nicolas Saint-Ruf|fr|B|69|703949556779
4k5b|Enzo Basilio|fr|A|69|696768726970
5n0j|Nordine Kandil|ma|HIJK|69|755669734248
5vef|Ilyes Housni|ma|L|67|626758732647
1op0|Zakaria Fdaouch|fr|HGJF|66|766464652844
41qp|Geoffrey Lembet|cf|A|66|666362716665
4yfz|Jérémy Gélin|fr|EF|66|374465646471
54md|Logan Ndenbe|be|CH|66|792958666067
5jtp|Mamadou Fofana|fr|FE|66|855262686374
1ooy|Walid Bouabdeli|fr|GFLE|65|715963673978
5yj6|Nehemiah Fernandez|fr|B|65|563651536473
1oop|Enzo Tacafred|fr|DCIH|64|594551626271
1qf9|Elydjah Mendy|fr|B|64|522543456375
4wa1|Adrian Dabasse|fr|LG|64|506851612871
5n4i|Thierno Baldé|fr|DI|64|724857635963
1l5p|Yannis Nahounou|fr|B|63|652644466173
1op1|Brandon Bokangu|cd|L|63|786157663272
1v7a|Issam Bouaoune|dz|FE|63|664661645666
1rsf|Noam Obougou|fr|LIK|62|756045632662
1p5d|Chafik El Hansar|fr|EBF|61|665356625763
1rv8|Hugo Barbier|fr|EF|60|655157566061
1v75|Kouroufia Kébé|fr|EF|60|673653565865
1q5l|Yanis Delaveau|dz|FE|59|654558605260
1q5m|Zakaria Ztouti|fr|LG|59|615749613260
5os5|Sidi Cissé|fr|IHK|59|825749641945
1ook|Yanis Kouini|ma|A|58|596057605957
1qdn|Kenzo Noël|fr|A|58|585656625853
1l4h|Héliohdino Tavares|fr|DB|57|622842495556
>xds|O'Higgins|sud
4hyc|Bryan Rabello|cl|FGH|69|716969744668
4lc8|Luis Pavez|cl|CH|69|815061666273
5eko|Miguel Brizuela|ar|BCE|69|644455536779
58wp|Bastián Yáñez|cl|HGIJ|68|836062692868
5ejw|Omar Carabalí|cl|A|68|676866666769
510b|Juan Leiva|cl|FGE|67|725967685574
52mt|Arnaldo Castillo|py|L|67|666657663566
1t5a|Felipe Faúndez|cl|D|66|673358556360
1t5b|Felipe Ogaz|cl|EB|66|673255646565
5ffw|Thiago Vecino|uy|L|66|546855583469
5vux|Tomás Avilés|ar|BE|65|594757566467
1t5c|Nicolás Andrés Garrido|cl|B|64|602431366570
55hy|Alan Robledo|ar|B|64|583037426566
5h2f|Leandro Díaz|cl|CHJ|64|743954625857
5hod|Benjamín Rojas|cl|DB|64|693959545962
1t5d|Joaquín Tapia|cl|KI|62|666259612659
5axq|Jorge Peña|cl|A|62|626162606261
1tnh|Rodrigo Godoy|cl|JH|61|696060622356
1tni|Gabriel Pinto|cl|EF|61|643752626062
1tnj|Martín Maturana|cl|GF|61|655855643746
1tnl|Cristian Morales|cl|D|60|672656585755
1w4l|Esteban Moreira|cl|L|58|605939522965
1tpt|José Movillo|cl|B|57|622331405864
1w4n|Joaquín Muñoz|cl|FG|57|664857614663
5n0x|Diego Carreño|cl|A|57|595657565958
>xdt|Sarpsborg 08|no
4l0o|Bjørn Inge Utvik|no|B|69|483950516877
5f82|Aimar Sher|iq|EF|69|624762696468
5j0d|Sander Christiansen|no|EF|69|615466666765
5qci|Daniel Karlsbakk|no|L|69|856754662980
52oe|Sondre Sørli|no|IK|67|915961655360
56uo|Marius Lode|no|B|67|694258656577
4vfm|Sigurd Rosted|no|B|66|354754506576
5v4e|Claus Niyukuri|bi|DBI|66|803554626475
1i52|Victor Emanuel Halvorsen|no|GFE|65|586263645865
3xgr|Jo Inge Berget|no|LG|65|556664645475
4wki|Eirik Wichne|no|DI|65|814561585969
52fy|Jacob Pryts|dk|A|65|646365656464
56rc|Olaus Jair Skarsem|no|FE|65|795661715662
5mm6|Frederik Carstensen|dk|IHKJ|65|676061662650
5yfl|Anders Hiim|no|CH|65|784358605868
5u9y|Andreas Nibe|dk|GLHF|64|685763664153
5ucw|Peter Reinhardsen|no|CDHI|62|684856575867
1ix0|Michael Opoku|dk|HJ|61|865850622259
5s43|Leander Øy|no|A|60|615759636158
5n8x|Camil Mmaee|ma|LKI|59|715739572266
1q15|Bop Guèye|sn|FE|58|765351605253
1kcp|Mathias Svenningsen-Grønn|no|FE|56|675151554948
>xdu|Ind. Petrolero|sud
4mgn|Willie|br|GF|69|766666714550
5fph|Jhohan Gutiérrez|bo|A|68|666763726668
4j2j|Rudy Cardozo|bo|IFHK|67|656468675453
5g9z|Daniel Rojas|bo|EF|67|526362656178
4qrq|Gustavo Cristaldo|py|HGFJ|66|626568664173
44w0|Thomaz|br|HGJF|65|685959665060
5gar|Alán Mercado|bo|CHJ|63|754360585953
1m59|Jhunior Vera|bo|A|62|616060656163
5b9n|Saúl Torres|bo|DC|62|662954525966
5fnp|Diego Navarro|bo|EBF|62|755356635967
1n6j|Leonardo Montenegro|bo|BD|61|612441466265
>xdv|Sydney FC|au
4muv|Marcel Tisserand|cd|B|69|705866666780
4jex|Ben Garuccio|au|CH|68|825463686071
4zax|Takahiro Sekine|jp|HIJ|67|785961683154
5mhu|Harrison Devenish-Meares|au|A|67|686664656867
44c1|Rhyan Grant|au|DBE|66|635459616379
5ajp|Campuzano|es|L|64|796358661869
5et0|Al Hassan Touré|au|HILJ|63|925956633168
5eze|Jordan Courtney-Perkins|au|CBE|63|724454596176
5nra|Alexandar Popović|au|B|63|673248536076
1j5m|Tiago Quintal|au|GIFK|62|795454643857
5k7n|Jake Hollman|au|FGE|61|715860645762
5u8d|Rhys Youlley|au|EF|60|635357645455
1jk8|Abel Walatee|au|HIJK|58|755551613763
5tur|Aaron Gurd|au|B|58|482938415769
5yog|Wataru Kamijo|au|EF|58|663954535538
1p3i|Akol Akon|au|IHLK|57|785348591952
5xgw|Zac De Jesus|au|DI|56|772846545059
1qvg|Tyler Williams|au|B|54|672540415459
5xbi|Mitch Glasson|au|LIGK|54|745144522162
1qve|Nickolas Alfaro|au|FE|53|684651554653
5fsp|Gabriel Popovic|au|L|53|635337532164
5x3v|Gus Hoefsloot|au|A|53|545356545452
1jjn|Marin France|au|HIJK|52|574649523753
1nu9|Mathias Macallister|au|L|52|545343501948
5zna|Joe Lacey|gb-wls|GF|52|724349553453
>xdw|Vicenza|it2
4qgj|Gabriele Moncini|it|L|69|826858693671
55lr|Maxime Leverbe|fr|B|69|615060626873
1umi|Lorenzo Caferri|it|DI|68|886560706165
4y6l|Riccardo Gagno|it|A|68|676765696768
51jz|Claudio Morra|it|L|68|736951662470
52bo|Giuseppe Cuomo|it|B|68|634950596870
52c4|Riccardo Marchizza|it|CH|68|523760636970
5rgs|Thomas Sandon|it|BC|68|845558666675
5ya0|Tommaso Corazza|it|CHFJ|68|665663696661
1up9|Giulio Pellizzari|it|FE|67|786461706475
456d|Nicolò Brighenti|it|B|67|654053556673
4e8x|Mattia Valoti|it|FGE|67|476669725864
4q4o|Filippo Costa|it|CH|67|865764705964
51z3|Loris Zonta|it|FE|67|776066686466
55co|Marco Carraro|it|FE|67|565866656469
5f9r|Frank Tsadjout|it|LG|67|776552643170
5sp5|Nicola Rauti|it|LG|67|766654702468
1upa|Armand Rada|al|FE|66|746065695962
1upb|Raul Talarico|it|IK|66|845258705660
4jxn|Michele Cavion|it|FE|66|696264646766
5wma|Alessandro Pietrelli|it|IK|66|796261654670
5yee|Filippo Alessio|it|LG|64|726157662261
1up8|Matteo Vescovi|it|BC|63|784554596269
4wbm|Samuele Massolo|it|A|62|636060626362
1up7|Mattia Basso|it|A|56|565354565654
>xdx|Qingdao Hainiu|cn
4wv5|Yaw Yeboah|gh|IHKJ|69|906161715761
4mn1|Carlos Strandberg|se|L|68|796951622575
5bj1|Mu Pengfei|cn|A|64|646059666461
56z9|Malcom Edjouma|ma|FEG|63|655957656278
4u6j|Jin Yangyang|cn|B|60|432937395779
53pz|Liu Junshuai|cn|B|60|613747515774
552q|Song Long|cn|CE|59|623754585565
4r6o|Luo Senwen|cn|FE|58|655756585670
4tbe|Lin Chuangyi|cn|FGE|58|665657605763
1kv7|Jin Yonghao|cn|HDCI|57|804750594349
4z7s|Che Shiwei|cn|IHFD|57|684954574360
567e|Wang Qiao|cn|DBE|57|633547555566
1j4k|Li Suda|cn|C|56|742337515154
4rg8|Liu Jiashen|cn|B|55|452426325669
4z7m|Song Wenjie|cn|L|55|445651583265
552r|Li Hailong|cn|D|55|743146554965
1uds|Ngan Cheuk Pan|hk|EF|54|593449505258
4rk8|Sun Zheng'ao|cn|B|54|442841355651
5bj2|Liu Xinyu|cn|LHIJ|53|505148503463
5xd4|Li Sirong|cn|D|53|703645554652
5wk2|Liu Jun|cn|A|52|495451524952
1o4c|Yang Cong|cn|KI|51|604944532651
5rl2|Liu Guobao|cn|L|51|675134471953
1o4b|Zheng Chuanhui|cn|FE|49|613946514258
>xdy|AD Ceuta FC|es2
50hj|Matos|es|CH|69|786164686156
5jhk|Cedric Teguia|es|IHJD|69|836461725376
1k8q|Kenneth Mamah|ng|IDFE|68|816163675970
1otw|Kialy Abdoul Koné|ci|HJ|68|816458694770
1pbq|Mawuli Mensah|gh|FE|68|705765736861
4sib|Guille Vallejo|es|A|68|676864676768
4tan|Yann Bodiger|fr|EF|68|425766616577
4u5f|Anuar|ma|DFE|68|736362686271
1pb7|Marino Illescas|es|FEB|67|726367676167
4q0q|Pedro López|es|A|67|656660666569
4u6i|Kuki Zalazar|es|GFE|67|656867683356
59ar|Jordi Escobar|es|L|67|786755651863
4j8k|Carlos Hernández|es|B|66|324449456580
515g|Salvi Sánchez|es|IHK|66|626164683544
5eim|Lapeña|es|B|66|673449556766
5h78|Ale Meléndez|es|FEB|66|575661686063
5mjm|Petxarroman|es|DF|66|754961616072
56he|Redru|es|CH|65|662954616275
5z9w|Omar Sadik|ma|L|65|686551632869
1pgn|Capa|es|BD|63|503544566660
1q8m|Josema|es|FCE|59|644861625857
>xdz|Lommel SK|be
53k4|Ralf Seuntjens|nl|LG|69|377263604877
5rcx|Sverre Nypan|no|FGL|69|696467725655
4rxo|Nicolas Rommens|be|FE|68|536271666268
4wgr|Dries Wouters|be|BE|68|393758586876
4y6t|Lucas Schoofs|be|FEG|68|516464666873
5iej|Tom Reyners|be|KJGI|68|766661713849
5jgk|Filip Krastev|bg|HGJ|68|776264724557
4ht1|Joey Pelupessy|id|EF|67|565462646668
1ksf|Juho Talvitie|fi|IK|66|785359723148
5ed3|Shawn Adewoye|be|B|66|622446456573
5szc|Mohamed Salah El Boukammiri|be|KI|66|766062682753
5rlj|Zalán Vancsa|hu|JGH|65|716262683148
1mei|Don-Angelo Konadu|nl|L|64|686049622564
1uml|Jhon Banguera|co|B|64|693544486271
5w2c|Stredair Appuah|fr|IK|64|806056682742
5wic|Jason van Duiven|nl|L|64|766649632958
1v1z|Henry Oware|gh|BC|63|712856616267
1vz7|Isaiah Dada-Mascoll|gb-eng|EBF|63|674861616068
5i70|Jesper Tolinsson|se|BD|63|642757516267
1v20|Nikola Ivezic|me|A|62|635953626361
55zk|Timothy Eyoma|gb-eng|BDE|62|713553556171
1umk|Matthias Pieklak|be|A|61|656056606559
5hld|Rik Vercauteren|be|A|60|645559646454
1v1v|Leon Lalić|hr|GFI|59|595862613350
1v1x|Théo Mununga|be|EF|56|714558575159
1v1y|Josias Lama|be|BC|56|662642435658
1v1t|Alexander Reumers|be|L|53|535443472455
>xe0|SV Oberbank Ried|at
53pi|Yusuf Maart|za|EFB|69|735766686554
4dxs|Stefan Schwab|at|FE|68|396772656869
5hy9|Ante Bajić|at|ID|67|846463644968
4e4a|Andreas Leitner|at|A|66|666563676665
56q1|Oliver Steurer|de|B|66|633449476476
5myx|Philipp Pomer|at|HC|66|736262665867
57mx|Lukas Malicsek|at|EBDF|65|674056586567
1kua|Dejan Radonjic|at|B|64|602643466468
1ut5|Samuel Chukwudi|fo|B|64|593748486468
4328|Michael Sollbauer|at|B|64|392844506473
4xbv|Martin Rasner|at|FE|64|576260675965
1osr|Fabian Rossdorfer|at|HC|63|725861625554
1s4t|Evan Eghosa Aisowieren|at|LG|63|816159674151
1vd4|Tobias Lund Jensen|dk|IHGK|63|726160633457
1sdr|Jussef Nasrawe|iq|FG|62|725663655752
1ut6|Jaedin Rhodes|za|GHIF|62|755759653752
1l6o|Oliver Sorg|at|CH|60|673049535953
1m2b|Pape Sissoko|ml|L|60|706046602060
1olm|Tino Kusanovic|hr|L|60|645943562658
1osi|Felix Wimmer|at|A|60|585761615862
1pzc|Joris Boguo|at|LG|59|825851652939
1osj|Dominik Stöger|at|A|57|535657595357
1poo|Conrad Scholl|de|EF|57|664151495762
1pop|Nermin Mešić|de|FE|54|664753565047
>xe1|Fredrikstad FK|no
5418|Ulrik Fredriksen|no|B|69|383153556882
5gzy|Leonard Owusu|gh|EFBG|69|574457666479
1nh4|Oskar Øhlenschlæger|dk|FLIG|68|686262676079
4vu2|Samuel Leach Holm|se|EF|68|636571636370
5ppq|Daniel Eid|no|DIK|68|785658596174
5z27|Martin Børsheim|no|A|67|676361696766
56nv|Sondre Sørløkk|no|LCH|66|806359655480
5ztr|Johannes Hummelvoll-Nuñez|no|LG|66|746759641970
5nwx|Henrik Skogvold|no|LHJ|65|796355673863
5hts|Isak Helstad Amundsen|no|B|64|653749596472
5l3h|Solomon Owusu|no|B|64|744656586368
43xu|Simen Rafn|no|CDBH|63|734859635764
5hu4|Sigurd Kvile|no|B|63|652943556169
1jhp|Jakub Jezierski|pl|EF|62|645661635961
1qze|Salim Laghzaoui|ma|LG|62|656153614258
4bsf|Øystein Øvretveit|no|A|62|626160616263
5ic0|Fredrik Holmé|no|B|62|622944416169
5tft|Benjamin Faraas|no|GF|62|675760644444
1pz9|Fanuel Ghebreyohannes|no|DC|60|624750595653
1i3r|Ole Langbråten|no|A|57|575856555756
1t4f|Max Nilsson|se|EF|57|523351545457
1nh0|Kennedy Okpaleke|se|B|56|482536375656
1t4e|Joachim Nysveen|no|DFIE|54|623046475247
1vcp|Oscar Skari-Hensen|no|FE|53|504050524652
>xe2|Reading|en3
54af|Lewis Wing|gb-eng|FE|69|537070646578
4lss|Jack Marriott|gb-eng|L|68|817053662565
52lm|Jacob Brown|gb-sct|LIK|67|716762684770
5ykx|George Earthy|gb-eng|GIFK|67|676164684456
4k4m|Joel Pereira|pt|A|66|686463686863
4w0a|Paudie O'Connor|ie|B|66|342541486481
4wbp|Andy Rinomhota|zw|EFD|66|795457646580
4yz3|Randell Williams|gb-eng|HIJK|66|845960675857
5jsj|Haydon Roberts|gb-eng|CHB|66|734762646269
5p31|Charlie Savage|gb-wls|FEG|66|566565626372
5qzv|Daniel Kyerewaa|de|HIGJ|66|875560685263
5o78|Paddy Lane|gb-nir|HIJK|65|746261655167
5vqc|Benn Ward|gb-eng|BC|65|733648566375
1i83|Josh Stokes|gb-eng|GHJ|64|746260654156
5783|Liam Fraser|ca|FEB|64|565762616374
5an5|Udoka Godwin-Malifé|gb-eng|BDI|64|813253596176
5hyj|Jeriel Dorsett|ms|CB|64|683255596374
5oz1|Kelvin Abrefa|gh|DC|64|814355655966
5ssx|Kyreece Lisbie|gb-eng|IHKJ|64|915854643756
4tvi|Jack Stevens|gb-eng|A|63|636263636362
1m8t|Ashqar Ahmed|gb-eng|D|59|773550555470
5y0d|Sean Patton|ie|L|59|735848573059
1ldq|Emmanuel Osho|gb-eng|IHDK|56|765049564556
1m4b|Matt Rowley|gb-eng|A|56|595455565953
1r3i|Boyd Beacroft|gb-eng|BD|56|762641465367
>xe3|Plymouth Argyle|en3
54uz|Michael Baidoo|gh|GLF|69|786463705263
4rqo|Pleguezuelo|es|B|67|723557646770
59qn|Harvey White|gb-eng|EF|67|646269666365
5ngm|Alex Mitchell|gb-eng|B|67|513547476679
44br|Joe Edwards|gb-eng|DIE|66|585863656470
4w3l|Wes Harding|jm|BDC|66|683955596474
56tj|Xavier Amaechi|gb-eng|IK|66|766261703455
59p5|Mathias Ross|dk|B|66|403251526676
5evf|Matthew Sorinola|gb-eng|DIC|66|765461666163
5jh7|Jack MacKenzie|gb-sct|CB|66|722655596369
5tct|Bim Pepple|ca|L|66|746647642876
5xrw|Malachi Boateng|gb-eng|FE|66|665963666573
4w0f|Ronan Curtis|ie|ILGK|65|746360654873
55nk|Alex Hartridge|gb-eng|B|65|692851556475
5ihr|Caleb Watts|au|GIHK|65|656360695067
5zdg|Bradley Ibrahim|gb-eng|FE|65|656061656475
1mtb|Owen Oseni|ng|LG|64|766348622870
5r7k|Murphy Cooper|gb-eng|A|64|656561646562
5rtd|Will Evans|gb-wls|LHJ|64|766256605176
5r9a|Freddie Issaka|gb-wls|LHIJ|59|795849612051
5u7r|James Storer|ie|A|59|595757605956
1m4i|Tegan Finn|gb-eng|GHFJ|57|645355614651
5u8h|Caleb Roberts|gb-eng|FGE|56|664253604956
>xe4|Piast Gliwice|pl
574i|František Plach|sk|A|69|676769696767
4lsy|Jakub Czerwiński|pl|B|68|413245476880
58fp|Jorge Félix|es|LGHJ|68|686866732957
5gvq|Juande Rivas|es|B|67|643551546672
4yg3|Jason Lokilo|cd|IK|66|805763673154
587l|Jakub Łabojko|pl|EF|66|714859636669
5af7|Hugo Vallejo|es|HJGF|66|616164703663
5ifd|Leandro Sanca|gw|JHIK|66|775762693054
4yw8|Quentin Boisgard|fr|FHGJ|65|576067675664
57fe|Ema Twumasi|gh|DICF|65|755355656067
5v1u|Samuel Ntamack|fr|L|65|756452672461
5gpl|Domen Gril|si|A|64|646458646465
5lh2|Filip Borowski|pl|DI|64|744559595955
5mlr|Andreas Katsantonis|cy|L|64|646354641960
5sml|Oskar Leśniak|pl|FGIK|64|715564655845
5svv|Jakub Lewicki|pl|CH|64|684256586061
1noa|Elton Fikaj|al|C|63|633449486368
1r2e|Ivan Lima|pt|HJIK|62|705658672942
5ufz|Szczepan Mucha|pl|IHKJ|58|765154591939
1kd2|Marcel Mendes-Dudziński|pl|A|56|555554585555
1lab|Levis Pitan|pl|B|56|583842475662
1slc|Oliwier Maziarz|pl|GIKF|55|634560563850
1slb|Jakub Grelich|pl|A|53|545253545454
>xe5|Gimcheon Sangmu|kr
57js|Park Tae Joon|kr|FELG|69|766266675969
5r1y|Park Cheol Woo|kr|CHJF|69|905357676069
5khv|Byeon Jun Soo|kr|B|68|762948546682
5080|Lee Sang Heon|kr|LJGH|67|806759674371
53gy|Ahn Joon Soo|kr|A|66|666365676665
57fw|Ko Jae Hyeon|kr|IKF|65|846155653668
5h5r|Lee Geon Hee|kr|LKGI|65|696442632174
5lgx|Jeon Byung Kwan|kr|HKIJ|65|766354662157
5v4x|Lee Jung Taek|kr|BDCE|65|852643496374
5xfs|Hong Yun Sang|kr|HJK|65|846356662665
5eya|Baek Jong Beom|kr|A|64|636358656364
5h5a|Hong Won jin|kr|FE|64|625059625973
5kqu|Oh Jae Hyuk|kr|FEH|64|635960664665
5pmp|Park Ji Won|kr|HIJK|64|905853665167
5rmt|Kim Jin Ho|kr|CDE|64|734947665768
5vfq|Kim Ju Chan|kr|JKHI|64|835952652558
5vqh|Park Se Jin|kr|FG|64|665360665855
1nkd|Kim Jun Ha|kr|IK|63|694954653659
56va|Kim Hyun Woo|kr|B|63|683751546369
5bqf|Lee Soo Bin|kr|FE|63|554857635759
5h0h|Kim In Kyun|kr|LCHG|63|856152664761
5l01|Lee Kang Hyeon|kr|EFB|63|635753606075
5b3n|Kim Tae Hwan|kr|DIFK|62|684255595770
5f2i|Lim Dug Keun|kr|FEB|62|605755626375
5kzf|Byun Gyeong Jun|kr|JHK|62|855848632869
1ihz|Yoon Jae Seok|kr|HIKJ|61|655653635063
1j2i|Chung Ma Ho|kr|EF|61|685654605770
5hfg|Heo Yul|kr|LBG|61|745743565675
5pfw|Kang Min Geu|kr|LJK|61|775747592376
4wav|Kim Yi Seok|kr|FEI|60|635158595149
5h5q|Kim Min Gyu|kr|BDE|59|683637515863
5i25|Hong Si Hoo|kr|KLDI|59|765655623059
5lfj|Park Jin Seong|kr|CHJ|59|732846575366
5pmo|Min Gyeong Hyeon|kr|FHCG|59|744658625670
5lh8|Roh Kyung Ho|kr|FGE|58|625955644752
5qcp|Moon Hyun Ho|kr|A|56|605045656050
5pe6|Lee Chan Ouk|kr|B|55|542447425560
5vmy|Jung Jae Min|kr|L|55|425236484767
>xe6|VfL Osnabrück|de2
58cw|Daniel-Kofi Kyereh|gh|GLF|69|656765733147
5fbh|Adrian Beck|de|GFIE|69|637068686976
5lfb|Robin Meißner|de|LJGH|69|756753662372
50ul|Jannik Müller|de|B|68|673648526973
51it|Patrick Kammerbauer|de|IDK|67|685364686171
55fz|Bjarke Jacobsen|dk|EFB|67|445658606678
58aq|David Kopacz|pl|GIFK|67|746166694164
59mo|Niklas Wiemann|de|B|67|703954546575
5mk4|Jonas Krumrey|de|A|67|716466677164
5mz9|Konrad Faber|de|DIK|67|805961666062
1p93|Robin Fabinski|de|B|66|633149506770
54y2|Fridolin Wagner|de|EF|66|645956646475
5n1b|Leonhard Münst|de|FG|66|555867666561
1kff|Ismail Badjie|de|IGKF|65|915855683354
1pi1|Tony Lesueur|fr|GHF|64|725263674048
54sq|Bryan Henning|de|FG|64|685558676370
5w4s|Leon Opitz|de|HLGJ|64|815958633955
5yn5|Luca Raimund|de|GIKF|64|685664674454
1uw3|Lukas Bornschein|de|B|63|592544536172
506i|Joël Abu Hanna|il|BC|63|663355536269
5my7|Niklas Sauter|de|A|63|666257656659
1ulk|Jonathan Wensing|de|GF|62|745459654154
5scn|Theo Janotta|de|B|62|583448546167
1p94|Bernd Riesselmann|de|L|61|625851592862
5wes|Luca Böggemann|de|A|58|586055675852
1w23|Luca Kröger|de|FE|56|665249575264
>xe7|Audax Italiano|sud
58wt|Marco Collao|cl|FE|69|636066705766
5doo|Tomás Ahumada|cl|A|69|716766707167
5l96|Rodrigo Cabral|ar|JHC|69|806064742948
5nc7|Federico Mateos|ar|FE|69|526366665460
1sff|Daniel Piña|cl|BC|68|712340476777
5bk4|Enzo Ferrario|cl|BDI|68|572149546972
55yq|Marcelo Ortíz|ar|BDE|67|613356576772
57q7|Michael Vadulli|cl|JLH|67|806059663058
5vkr|Diego Coelho|uy|L|67|636654633077
1ij1|Giovani Chiaverano|ar|IK|66|746062662959
4lda|Nicolás Orellana|cl|JLFH|66|756460682973
5k6m|Nicolás Aedo|cl|FGIE|66|695059674940
4ztt|Franco Troyansky|ar|L|65|616453643868
5n13|Paolo Guajardo|cl|IK|65|795353672353
1sfg|Martín Jiménez|cl|DI|64|682849585971
1sfi|Mario Sandoval|cl|EF|63|713652615972
5hyn|Oliver Rojas|cl|DF|63|694057596064
5n3t|Pedro Garrido|cl|A|63|636159646362
5ugk|Favian Loyola|cl|GKF|63|654961673948
5wgg|Diego Monreal|cl|B|63|602839516370
1w4q|Vicente Zenteno|cl|FE|62|654958596259
5jtx|Bryan Soto|cl|EF|62|664652585368
1szk|Tomás Leyton|cl|FE|61|584055595064
4wga|Raimundo Rebolledo|cl|D|61|662448545660
5hym|Cristóbal Muñoz|cl|B|59|582233355960
1t2n|Tomás Cayuqueo|cl|C|55|632335475152
>xe8|Clermont Foot 63|fr2
5awk|Andy Pelmard|mg|B|69|813459646877
4sia|Junior Sambia|fr|DIK|68|666669686660
51r5|Yoann Salmier|fr|B|68|314055506777
5pme|Maïdine Douane|dz|HIJK|67|705862692961
4wts|Théo Guivarch|fr|A|66|666568676668
4xhf|Vital Nsimba|cd|CH|66|745662686254
1jdt|Ivan M'Bahia|ci|BD|65|662950546668
5nn4|Massamba N'Diaye|sn|A|65|666061716663
5vrz|Cheick Oumar Konaté|ml|DI|65|602954606459
1kdn|Allan Ackra|fr|EF|64|684354606071
4wif|Kenji-Van Boto|mg|CDHI|64|724954605973
5zn6|Abdellah Baallal|ma|FEB|64|735859665764
1idm|Mohamed-Amine Bouchenna|fr|IHKJ|63|766056662649
1llh|Ousmane Diop|sn|IK|63|765653671749
1ob2|Ibrahim Coulibaly|fr|DI|63|722652615871
4m31|Adrien Hunou|fr|LGF|63|536366645164
1jdv|Jean Grillot|fr|BE|62|532946596464
1pxq|Enzo Cantero|fr|IK|61|834955662836
1w61|Christ Okou|fr|L|61|616245593068
1kpx|Ethan Kena Kabeya|fr|B|60|542647536063
1ml2|El Hadj Koné|fr|CH|60|664554635554
1v1l|Arthur Saintorens|fr|L|60|576344572266
5slg|Yuliwes Bellache|dz|GF|60|715455692033
1pxo|Julien Astic|fr|EF|59|493655535856
1rfh|Marouane Admar|fr|GF|59|735056634642
5yli|Stan Berkani|dz|EF|59|623956625550
1v1k|Jean-William Nyindong|cg|L|58|675939572256
1lnw|Matys Donavin|fr|B|57|612740445764
1v0h|Ilyes Hamdia|ma|B|57|492634355764
1v0i|Noam Strotz|tn|FHE|57|665655624944
>xe9|Dep. Cuenca|sud
5lit|Facundo Ferrero|ar|A|69|686767716869
4pi6|Lucas Mancinelli|ar|ILK|68|626966715563
5pjf|Patricio Boolsen|ar|B|68|523652506871
1ik6|David González|ar|GHF|67|665566684852
1n63|Santiago Postel|ar|B|67|552845476771
59uw|Edison Vega|ec|EF|67|564662626566
5nzu|Mateo Maccari|ar|EF|67|623961626471
5vz3|Yeltzin Erique|ec|CH|67|794059636159
5fgw|Carlos Arboleda|ec|HCJ|66|675964674563
5fht|Andrés López|ec|D|66|703762616167
5gbo|Jorge Ordóñez|ec|IK|66|766060673164
5iy2|Germán Rivero|ar|L|66|626548603271
5jv6|Bryan García|ec|GEF|66|745662665665
1ogi|Melvin Díaz|ec|HIJ|65|786060652859
1je7|Ignacio Mosquera|ec|BD|64|612445536369
56ca|Romario Ibarra|ec|HIJK|64|756059663961
5pdg|Eddie Guevara|ec|B|64|384852566468
1lsq|Matías Klimowicz|ec|L|62|716046602455
1sof|Jeremy Chacón|ec|FE|62|654560615664
5r9g|Mateo Piedra|ec|CB|62|633355546062
1ito|Stalin Morocho|ec|EF|61|663052585961
1soh|Jeremy Mejía|ec|IK|61|725355612349
1i4j|Ethan Minda|ec|A|60|596057595958
5fuo|David Noboa|ec|EF|60|573554535867
1n0k|Josué Méndez|ec|A|59|605755586057
>xea|Boston River|sud
5m6f|Agustín Amado|uy|FGE|69|695664736440
5vkv|Bruno Antúnez|uy|A|69|696471696971
1iyg|Fredy Martínez|uy|CH|68|783652516662
5fwe|Juan Acosta|uy|D|68|574659627069
1nov|Facundo Muñoa|uy|HFJG|67|735857716360
5g1n|Leandro Suhr|uy|JLKH|67|776560683972
1ipc|Francisco Bonfiglio|ar|L|66|686653632352
1nos|Mateo Rivero|uy|B|66|652135446868
4bhg|Gastón Ramírez|uy|GFE|66|616868664661
5kpp|Yair González|ar|HJ|66|796163662444
5m0t|Martín González|uy|B|66|553230347167
5qmt|Andrés Romero|ve|FE|66|715261646271
1tbf|Ignacio Fernández|uy|B|64|722640486657
5vsr|Alexander González|uy|L|64|716651592664
5kc9|Franco Pérez|uy|HCGJ|63|846658615163
5qgg|Jairo O'Neil|uy|CH|63|634850576164
1q5j|Lautaro Vázquez|uy|D|62|655557565655
5qe0|Juan Ignacio González|uy|A|62|615761626165
5u7b|Marco Mancebo|uy|B|62|553342406366
1s40|Agustín Aguirre|ar|B|61|633041406655
1t65|Marcelo Hornos|uy|GF|57|614659594145
1tbg|Facundo Saldaña|uy|L|56|655642591938
1tbk|Andy López|uy|FE|56|644353574646
1t64|José Torres|uy|A|55|625658536251
>xeb|Wisła Kraków|pl
5me6|Ángel Rodado|es|LG|69|736859732763
5xd2|Marcel Łubik|pl|A|68|666867696668
1ujs|Frederico Duarte|pt|HGIJ|67|706565684758
4x3d|Julius Ertlthaler|at|GFHC|67|716265695245
5419|Élie Youan|fr|LHIG|67|876661704564
1og4|Maxence Maisonneuve|fr|B|66|444045456470
4xeb|Julian Lelieveld|nl|DICE|66|644463626370
585y|James Igbekeme|ng|EF|66|725764676372
597m|Jérémy Guillemenot|ch|LG|66|776563663867
5i61|Kacper Duda|pl|FEG|66|715965686166
1ujv|Maciej Kuziemka|pl|IK|65|736261673758
3hn3|Marko Božić|at|HJG|65|716263654864
5t38|Darijo Grujčić|at|B|65|632345576474
5wr6|Raoul Giger|ch|DIK|65|684659646168
1ujw|Jakub Krzyżanowski|pl|CH|64|794456596063
52mu|Marc Carbó|es|EF|64|585760626260
5890|Jordi Sánchez|es|L|64|726245612769
58gu|Wiktor Biedrzycki|pl|BE|64|564553566371
5scw|Ervin Omić|at|EF|64|635162626073
1uju|Patryk Letkiewicz|pl|A|63|626361646263
1ujx|Mariusz Kutwa|pl|BEF|62|693147546067
4gyu|Alan Uryga|pl|BE|61|514353456070
1ujz|Rafał Mikulec|pl|CDHI|60|674958555858
4x9e|Bartosz Jaroch|pl|DI|60|714254535865
>xec|Wolfsberger AC|at
5mwb|Nicolas Wimmer|at|B|69|404751597080
4r7s|Donis Avdijaj|xk|GHLF|68|806864722670
5eou|Raffael Behounek|at|B|68|542744456777
1kf5|Boris Matić|rs|DI|67|694857606461
4sl8|Rene Renner|at|HC|67|776163666268
51h6|Giacomo Vrioni|al|L|67|726754642469
1osk|Fabian Wohlmuth|at|IDB|66|746065606172
5hy1|Lukas Gütlbauer|at|A|66|706159687062
1iol|Cheick Mamadou Diabaté|ci|B|65|682742396469
1jz1|Thorsten Schriebl|at|FIEK|65|685764656262
1nhr|Otar Mamageishvili|ge|FE|65|576264665059
4ieq|Simon Piesinger|at|EBF|65|325259556578
5qlt|Marco Sulzner|at|EF|65|615258566466
454c|Markus Pink|at|L|64|376555612875
1ksq|Emmanuel Agyemang|gh|FGE|63|645660665255
1ut7|Luca Hassler|at|LKI|63|706355613061
5xzc|Aaron Sky Schwarz|at|HGJF|63|716060633063
1ut8|Veljko Vukojevic|rs|JKLH|62|745958643855
1uta|Marco Schabauer|at|GF|61|715559614751
1mi8|Matteo Kitz|at|B|60|693143426064
1so7|David Djurić|rs|C|60|674156585855
5n1d|David Skubl|at|A|60|645854646453
1ihv|Sankara Karamoko|ci|L|58|885738521946
1vlm|Michael Schweiger|at|EF|58|645253525860
>xed|Rot-Weiss Essen|de3
5rrp|Jakob Golz|de|A|69|726460737268
5kre|Lucas Brumme|de|HCJ|67|706461656170
5rsz|José-Enrique Ríos Alonso|de|B|67|714051556772
5ig6|Dickson Abiama|ng|LIHG|66|836349683062
5kxh|Max Geschwill|de|B|66|683149626669
5ukt|Marek Janssen|de|L|66|646548573281
5v8r|Semir Telalović|de|L|66|666652673474
5vut|Jannik Hofmann|de|DIK|66|733959676162
1kgh|Janne Sietan|de|EF|65|615156616276
1mo1|Noah Pesch|hr|KI|65|676460703656
1oj4|Ruben Reisig|de|EFB|65|595859606371
5lso|Marvin Obuz|de|IHKJ|65|776158683360
5nva|Luca Bazzoli|de|EBF|65|554152616774
5s7u|Michael Kostka|pl|DIK|65|834159646160
5y4l|Tony Menzel|de|GHFJ|65|716060665657
1kc7|Ben Hüning|de|BD|64|584244556465
1l3n|Jaka Čuber Potočnik|si|L|63|606450613956
1qb7|Aiman Dardari|lu|HGJ|63|735957673142
58tf|Ekin Celebi|de|CIHK|63|664052596165
5v25|Franci Bouebari|fr|CH|63|673750636164
5p1y|Felix Wienand|de|A|62|615854666160
1j08|Gianluca Swajkowski|de|EF|60|604351586164
1p7c|Malte Brüning|de|A|59|565952585659
1vgg|Romero Gerres|de|A|56|615555636150
1rv0|James Gnagnon|gi|B|55|622734395660
>xee|Marítimo da Madeira|pt
5wos|Gábor Szalai|hu|B|69|624853516776
5y8i|Martín Tejón|es|HIJ|69|766464733847
1kpu|Simo Bouzaidi|es|HJ|68|786661712764
4wdp|Raphael Guzzo|pt|FE|68|646268696165
57yb|Fran Vieites|es|A|68|686669686866
5sve|Yellu Santiago|es|EF|68|434961616863
4jv3|Igor Julião|br|D|67|764759676263
4x2y|Paulo Henrique|pt|CHJ|67|735062626370
4y02|Maxime Dominguez|ch|FIGE|67|746667735961
5eon|Romain Correia|pt|B|67|493440496775
5jyr|Vladan Danilović|ba|EF|67|525460636373
5p1w|Butzke|es|L|66|646646622365
599a|Tomás Tavares|pt|DECB|65|724760695965
5dqb|Enrique Peña Zauner|ve|IHGK|65|745664673453
1ooi|Ibrahim Alani|ng|EF|64|695459665971
1v5m|Gonçalo Tabuaço|pt|A|64|646257656461
5g8n|Nathanael Ogbeta|gb-eng|CH|64|804554655869
5gmn|Bryan Limbombe|be|IHKJ|64|745855683362
5k96|Alfonso Pastor|es|A|64|696363666959
5nxw|Rodrigo Andrade|pt|EF|64|614760646166
5o4f|Samuel Bamba|de|HJK|64|815057692444
1kge|Maurice Boakye|de|LJ|63|756252652661
5tcl|Rafael Fernandes|pt|B|63|453749466365
1w0e|Israel Ayuma|ng|EF|61|584253595966
5n42|Pedro Teixeira|pt|A|61|626159636261
1v54|Kimiss Zavala|mz|A|60|615953606158
>xef|Real Sociedad B|es2
5yjh|Aitor Fraga|es|A|69|676964696769
1ppf|Kazunari Kita|jp|B|68|674158556870
1l60|Jon Balda|es|CHEJ|67|655764666466
1mlc|Mariezkurrena|es|LGF|67|746662703466
1ntk|Luken Beitia|es|B|67|473155506672
1qa7|Gorka Carrera|es|L|67|726759672466
1p3n|Tomy Carbonell|es|FE|65|625063656162
1q8r|Unax Agote|es|C|65|623258636454
1q8s|Gorka Gorosabel|es|FGE|65|636065695658
1qa8|Astiazarán|es|GIFK|65|666363664448
1i7s|Rupérez|es|DI|64|625860636162
1o72|Dani Díaz|es|IK|64|705760682642
1qty|Ibai Aguirre|es|FE|64|555259665654
1ntj|Alex Marchal|es|JH|63|765456652248
5xwr|Alex Lebarbier|fr|FE|63|465256616279
1p3q|Sydney Osazuwa|es|L|62|705948603069
1q8t|Orobengoa|es|LHJ|61|636253602453
1qa6|Theo Folgado|fr|A|61|596058625961
1r0m|Iker Calderon|es|B|61|463842515975
1r0n|Joan Oleaga|es|FE|61|575557625558
1scu|Andrews Adjabeng|gh|JH|61|756056613150
1pgt|Astigarraga|es|B|60|493144506558
1qa0|Jon Eceizabarrena|es|FE|60|605560616046
1qa5|Jon Garro|es|DI|60|704153585749
1rsj|Unax Ayo|es|B|60|554047575964
1s43|Pello Arana|es|C|60|643852595651
>xeg|Degerfors IF|se
1nba|Juhani Pikkarainen|fi|B|68|622346536673
4z26|Daniel Sundgren|se|DBI|67|665059626375
5gh9|Nahom Girmai Netabay|er|FIEK|67|806166676069
5pqz|Dijan Vukojević|se|LJGH|66|836557652173
1naz|Elias Barsoum|se|KHIJ|65|865557684762
5715|Bilal Hussein|se|FG|65|645864706266
5ih0|Arman Taranis|dk|L|65|776456653668
5v3w|Kazper Karlsson|se|FEHJ|65|644961665963
4jph|Sebastian Ohlsson|se|BDIE|64|486056636372
56t5|Matvei Igonen|ee|A|64|636159666363
1nh5|Robin Dzabic|se|FE|63|716361604854
4rep|Sebastian Ohlsson|se|B|63|385362606371
4vss|Erik Lindell|se|DIK|62|773855605563
52z8|Ludvig Fritzson|se|FEL|62|745859636077
1lo4|Nikolai Skuseth|no|B|61|612646495967
5nhx|Nasiru Moro|gh|B|61|552949495774
5r21|Ahmad Faqa|sy|B|61|504841556067
1lxb|Jesús Hernández|es|B|60|543644486258
1nop|Ziyad Salifu|gh|JH|60|825552603241
5am1|Wille Jakobsson|se|A|60|596059595961
1ryf|Yiriyon Gideon|gh|IFK|58|665553583953
1tof|Olle Leonardsson|se|L|58|655743562259
1toe|Alexander Berisson|se|FE|55|464649564655
>xeh|ADO Den Haag|nl
1u1v|Kilian Nikiema|bf|A|68|696765706966
1u21|Juho Kilo|fi|EF|68|623558546364
1i1i|Yannick Eduardo|cz|L|67|606753623269
5x4m|Donát Bárány|hu|L|67|676854622871
1u1x|Matteo Waem|be|B|66|612440446865
1u26|Luka Reischl|at|LG|66|736548631858
4e20|Daryl van Mieghem|nl|IK|66|856262682648
5dw5|Niclas Thiede|de|A|66|656561706564
5jhz|Evan Rottier|nl|LG|66|796455672566
1u1y|Pascal Mulder|nl|B|65|622337406670
599i|Jan Žambůrek|cz|EF|65|525862676069
5nss|Cameron Peupion|au|HIJK|65|715161654152
5sll|Nigel Thomas|cw|IHKJ|65|825958692751
5yy6|Jesse Bal|nl|L|65|756553622163
5zg3|Lasse Wilhelm|de|BDE|65|623150556470
1u27|Milan Hokke|nl|B|64|612537426470
5pib|Sekou Sylla|gn|CH|64|703646616058
1kf7|Mylian Jimenez|nl|EF|63|655158595863
1low|Othniël Raterink|nl|DI|63|785254615765
1u24|Illaijh de Ruijter|nl|HJ|61|765752632042
5i7h|Jalen Hawkins|us|IHKJ|61|814952653043
1u23|Finn de Bruin|nl|GFE|60|665257603151
1u20|Sanyika Bergtop|sr|DI|58|682644535455
1vql|Dani van Loenen|nl|JH|58|646649592845
1u1w|Caleb Kramer|ke|A|56|585556585854
1u28|Sem Eekhout|nl|A|55|595759525953
>xei|Lillestrøm SK|no
414r|Fredrik Gulbrandsen|no|L|68|856658684077
42zf|Ruben Gabrielsen|no|B|68|614854516584
4kya|Thomas Lehne Olsen|no|L|68|706755613878
50df|Pontus Dahlberg|se|A|68|696463706968
57yr|Lars Mogstad Ranger|no|DI|68|835355666175
4y1c|Eric Bugale Kitolano|no|FKGE|67|836362695664
5a45|Ylldren Ibrahimaj|xk|FE|67|746166685871
5xaq|Felix Vá|ao|HLJG|67|925957662762
57hb|Sander Moen Foss|no|B|65|502545486569
5k0c|Sturla Ottesen|no|CDHI|65|774258595970
5los|Espen Bjørnsen Garnås|no|B|65|353350476380
5ybv|Stian Kristiansen|no|B|65|405355536474
50u5|Kevin Martin Krygård|no|EFB|64|615660636272
5vbi|Yaw Paintsil|no|CDHI|64|885454666063
5xne|Camil Jebara|se|KIL|64|765959642361
5s17|Henrik Molvær Melland|no|FE|63|665860665960
5po8|Gustav Kjølstad Nyheim|no|HFLJ|62|885556634555
4yoe|Stefan Hagerup|no|A|61|626156626261
5iid|Frederik Elkær|dk|CHJ|61|824154575356
1miz|Harald Woxen|no|GEF|58|685354584054
>xej|CD Eldense|es2
41ys|Fidel|es|IK|68|596769693851
5o3e|Justin Smith|ca|EF|68|614159606773
5tb0|Floris Smand|nl|B|68|623049556775
1kn5|Ramón Vila|es|A|67|706363707063
1lip|Guirao|es|EF|67|554860666565
5gdn|Manu Nieto|es|LKGI|67|686762672963
5gys|!Javi Martínez|es|FGE|67|646364686274
5z9i|Jordi Martín|es|HFCE|67|725764686156
1pd4|Juanpa|es|A|66|646361676466
1jt4|Pau Cabanes|es|LI|65|626953672548
5x12|Jesús Clemente|es|DIF|64|815659635670
1mge|Julien Yanda|de|CHJ|63|783761645859
1r06|Javier Olaizola|es|BC|59|583445475860
>xek|Mansfield Town|en3
431z|Michael Smith|gb-eng|L|68|417056593078
4j9w|Liam Roberts|gb-eng|A|67|676662676765
5nn2|Liam Thompson|gb-eng|FE|67|585664676562
3viq|David McGoldrick|ie|LGHJ|66|466864663266
4wjz|Tyler Roberts|gb-wls|LGIK|66|716362703767
4dre|Deji Oshilaja|gb-eng|B|65|694853576279
4m23|Baily Cargill|gb-eng|BC|65|653856576278
4rnx|Louis Reed|gb-eng|EF|65|595863655966
572c|Jon Russell|jm|FE|65|546162646476
3q6b|Lucas Akins|gd|DLIK|64|646260626172
4kgn|Rhys Oates|gb-eng|LHGJ|64|836350623869
4uh0|Ryan Sweeney|ie|B|64|493447506377
4xey|Kyle Knoyle|gb-eng|DBI|64|814656625768
5dhi|Frazer Blake-Tracy|gb-eng|CBE|64|693856586175
42sf|Jordan Bowery|kn|BDC|63|845752615977
4bw1|Stephen McLaughlin|ie|CH|63|696060625763
4cys|Elliott Hewitt|gb-wls|DBE|63|714855576067
4soy|George Maris|gb-eng|FG|63|685862636166
4vvv|Regan Hendry|gb-sct|FGHJ|63|665863645563
4ztn|Luke Bolton|gb-eng|IKD|63|815558635464
5nuo|Nathan Moriah-Welsh|gy|IFKE|63|735659645869
5o3d|Owen Dodgson|gb-eng|CH|63|684661595965
4rdc|Harry Lewis|gb-eng|A|60|595861625960
1rv2|Ollie Taylor|gb-eng|FE|56|684857574955
>xel|Brisbane Roar|au
4514|Nam Tae Hee|kr|FLKE|68|746263744968
43ci|Tom Aldred|gb-sct|B|66|323848516284
1p0q|Marko Ilić|de|LIHG|64|726551672061
583t|Tate Russell|au|DIK|64|814857625669
3w0s|Dean Bouzanis|au|A|63|636066636361
59th|Joel King|au|CBDE|63|693355585671
1lwg|Sabit Ngor|au|IHLK|61|796152583174
1p3k|Milorad Stajić|ba|EFG|60|573452565559
5mpu|Hosine Bility|au|B|60|723044495774
1nyc|James Durrington|au|GF|58|565356623952
1q5w|Dimitri Valkanis|au|B|58|652539455665
5znx|Justin Vidić|au|L|58|645643543063
1imt|Jordan Lauton|au|FEG|56|654453584955
1r6m|Noah Maieroni|au|EF|56|634050535357
5vtq|Emin Durakovic|au|FE|56|655155584745
5xm0|Nathan Amanatidis|au|LHIG|55|765244612850
1uvx|George Plusnin|au|A|51|595351515945
>xem|Cheltenham Town|en4
45pd|Andreas Weimann|at|GILF|68|666864684570
4g7y|Pierce Sweeney|ie|B|64|514458576373
4vu1|Shaun McWilliams|gb-eng|FE|64|725861666175
4wf2|Ben Stevenson|gb-eng|EF|64|635762656070
502q|Jordan Shipley|ie|FHEJ|64|636464645867
5fae|Charlie McCann|gb-nir|FE|63|706063655865
5njt|Joe Tomlinson|gb-eng|CH|63|765259645552
5pcz|Jonathan Tomkinson|us|CDB|63|713954566077
4wu6|Robbie Cundy|gb-eng|B|62|552641496172
4yyh|George Miller|gb-eng|L|62|816150613871
3q1y|James Wilson|gb-wls|B|61|423849486076
4cnu|Joe Day|gb-eng|A|61|625758626263
4wsj|Ryan Broom|gb-wls|DFIE|61|825559615363
569h|George Nurse|gb-eng|CB|61|715356595964
1juu|Wyll Stanway|gb-eng|A|60|605658626060
1obr|Jake Evans|gb-eng|IKL|60|725949643160
5mka|Jake Bickerstaff|gb-wls|LHJ|60|735850591863
1v62|Kirsten Otchere|gb-eng|LIHK|58|775645582757
1pf2|Favour Onukwuli|gb-eng|HJ|57|845150602447
5wfv|Freddy Willcox|gb-eng|BCE|57|663546495669
1qcy|Mark Barber|gb-eng|B|53|622632395262
1ktd|Sopuruchukwu Obieri|gb-eng|L|51|765134461757
>xen|Falkirk|sc
499d|Scott Bain|gb-sct|A|68|656767716564
55wh|Brad Spencer|gb-sct|EF|68|655262626665
1osf|Liam Henderson|gb-sct|B|65|484255546668
5658|Ryan Strain|au|DIK|65|724962626072
1pog|Leon McCann|gb-sct|CH|64|713757606069
4lm9|Scott Tanser|gb-eng|CHJ|64|715461645959
584f|Craig Sibbald|gb-sct|FE|64|786060656158
5iut|Lewis Neilson|gb-sct|BDE|64|662748556268
4r82|Coll Donaldson|gb-sct|B|63|492939526273
4utd|Jack McMillan|gb-sct|FIHE|63|675361626072
5iyj|Connor Allan|gb-sct|BDE|63|644754576367
1i6s|Joe Gardner|ie|HLIJ|62|775957633158
1ow5|Finn Yeats|gb-sct|GHFJ|62|695761635360
5f4y|Ethan Ross|gb-sct|HJ|62|755356614753
5gm2|Ross MacIver|gb-sct|L|62|796252613056
1jwo|Ben Krauhaus|gb-eng|FIGK|61|756060626057
1ow4|Alfredo Agyeman|gh|KHIJ|61|696153622246
1poi|Keelan Adams|gb-sct|DI|61|673549575861
1uiv|Paul McGovern|gb-nir|KJLI|61|715954583049
1uk7|Deniss Meļņiks|lv|BEF|61|633143496162
1pov|Nicky Hogarth|gb-sct|A|60|605860586059
4vqo|Aidan Nesbitt|gb-sct|HGJ|60|704954653345
5le3|Ethan Laidlaw|gb-sct|LJH|60|675948612152
5wv8|Ben Parkinson|gb-eng|LK|60|705852603255
1i1p|Jacob Murrell|us|LJH|57|545742552563
1rz6|Aodhan Doherty|gb-nir|IHGK|57|685252603143
1pot|Tom Lang|gb-sct|BD|56|582533415959
>xeo|Wigan Athletic|en3
4au3|Max Power|gb-eng|FE|68|526268656577
4h46|Morgan Fox|gb-wls|BC|67|564256616770
55t4|Fraser Murray|gb-sct|HICD|65|736062645258
5t21|Luke Harris|gb-wls|GHFJ|65|666363675559
1wel|Reggie Walsh|gb-eng|FGE|64|716065695253
59uu|Jensen Weir|gb-eng|FGE|64|676260645861
5bye|Jon Mellish|gb-eng|CBFE|64|715758576076
5dis|Joe Walsh|gb-eng|A|64|626563636262
5gne|Christian Saydee|gb-eng|LG|64|706256644382
5jwz|Connor Barrett|gb-eng|DI|64|845055625670
5px5|Finley Burns|gb-eng|BEF|64|544554576469
1rx7|Charlie Gray|gb-eng|EF|63|645165665658
5nxt|James Carragher|mt|BD|63|683348536270
5ewb|Ronan Darcy|gb-eng|GHIF|62|725660644652
5mll|Ryan Trevitt|gb-eng|FGE|62|596061645461
5pay|Sonny Perkins|gb-eng|ILK|62|686258613157
5t4a|Dara Costelloe|ie|LIGK|61|746055643465
5z7x|Akeel Higgins|gb-eng|HIGJ|61|835553622560
439g|Callum McManaman|gb-eng|IKHJ|60|575958643053
5lom|Jeremiah Chilokoa-Mullen|gb-sct|B|60|582445525768
1rzb|Llyton Chapman|gb-eng|DB|58|703350565356
5p0e|Chris Sze|gb-eng|LG|58|675749582753
1m7c|K'Marni Miller|gb-eng|CH|56|703349564955
1lbu|Tom Watson|gb-eng|A|54|545353565453
>xep|Stevenage|en3
4avv|Carl Piergianni|gb-eng|B|68|343145466786
4edj|Jamie Reid|gb-nir|LHJ|66|736655652573
4kv5|Jordan Houghton|gb-eng|EF|66|545362606375
51x9|Luther James-Wildin|ag|DB|66|804954626074
53or|Dan Kemp|gb-eng|GIFK|66|806463693044
5djb|Daniel Phillips|tt|EFG|66|755659626382
5r8n|Filip Marschall|gb-eng|A|66|646565696465
4fdq|Jordan Roberts|gb-eng|IHCD|65|796061644873
3zya|Josh Magennis|gb-nir|L|64|456455594182
4fdu|Louis Thompson|gb-wls|EFG|64|695261646268
5307|Lewis Freestone|gb-eng|CBH|64|753350586278
556d|Terence Vancooten|gy|B|64|693750566375
585h|Phoenix Patterson|gb-sct|HCJ|64|825462625558
5e4o|Terry Taylor|gb-wls|FE|64|545764636269
4hib|Dan Butler|gb-eng|CH|63|734556625771
5g2p|Chem Campbell|gb-wls|HIJK|63|676160644561
5smg|Saxon Earley|gb-eng|C|63|773457645656
5son|Jasper Pattenden|gb-eng|DI|63|824957625859
5v4j|Michael Mellon|gb-sct|L|63|736249612665
1i37|Olly Sanderson|gb-eng|LGF|62|786145613064
5bxh|Dan Barden|gb-wls|A|60|596058615959
1iwu|Jack Taylor|gb-eng|B|59|542841505868
1nei|Joe Knight|gb-eng|FEG|59|664858605056
5o1p|Jovan Malcolm|gb-eng|LIHK|59|835746572864
5zf3|Max Woodford|gb-eng|A|54|545355515453
>xeq|Sligo Rovers|ie
4e0j|Carl McHugh|ie|EBF|68|415261636778
4cei|Luke Young|gb-eng|FE|63|465862625864
4wdi|Sam Sargeant|gb-eng|A|61|646157626459
5pep|Jad Hakiki|ie|GF|61|675755655457
5tky|James McManus|ie|EFB|61|675056625763
1j2w|Jeannot Esua|cm|DI|60|753952575362
4vje|Kaiyne Woolery|gb-eng|LKI|59|735853602646
5lwt|Ryan O'Kane|ie|IHKJ|59|665353653141
5nb6|Jamie McGonigle|gb-nir|L|59|696053572558
5o8n|Oliver Denham|gb-wls|B|59|492638465968
5y1w|Jack Shorrock|gb-eng|HCJ|59|775254605358
5sme|Seb Quirk|gb-eng|ECFH|58|705256615555
5y5n|Seán Stewart|gb-nir|CH|58|564552575658
1krn|Luke Pearce|ie|L|57|645841572054
1stm|Liam Hughes|gb-nir|A|57|575556585755
5mat|Archie Meekison|gb-sct|FGI|57|685457634847
5qch|Alex Nolan|ie|IHKJ|57|655051593347
5ywf|Gareth McElroy|ie|B|57|513147445759
1uqc|Kevin Zefi|ie|LHJ|56|675248611961
5avf|Cian Kavanagh|ie|L|56|525550552656
5z01|Conor Reynolds|ie|DBE|56|532746505757
5z02|Kyle McDonagh|ie|D|55|684950575047
5z03|Daire Patton|ie|GELF|55|624752575350
1k3x|Conor Cannon|ie|FE|53|514650545154
1k3z|David Jonathan|ie|BF|52|523949505249
2ytb|Richard Brush|gb-eng|A|52|505354475055
>xer|Kristiansund BK|no
4gxx|Zymer Bytyqi|xk|HJ|68|686567723564
1jg1|Wilfred George Igor|ng|EF|65|645858646167
499u|Dan Peter Ulvestad|no|B|65|324450436477
4m1n|Sander Svendsen|no|KFJI|65|786360673863
5zbm|Sander Kilen|no|HJ|65|656060643059
54f2|Jesper Isaksen|no|FE|64|705161636067
5511|Michael Lansing|us|A|64|636561626364
5s56|Adrian Sæther|no|A|64|665960636662
5wki|David Tufekčić|no|IK|64|715861643852
1nh8|Frederik Flex|dk|CH|63|704056595862
1t4b|Júlíus Mar Júlíusson|is|B|63|523047436269
4yfd|Tobias Svendsen|no|HFJ|63|805357645369
50pr|John Kitolano|no|C|63|814453645663
5s59|Leander Næss Alvheim|no|LGF|63|646345572466
5tkr|Heine Gikling Bruseth|no|FGE|63|684759655558
5bbu|Max Williamsen|no|B|62|433647546164
1lt7|Adrian Kurd Rønning|no|GFIE|61|765653624264
1ji3|Haakon Haugen|no|DCI|60|665553575655
1kct|Syver Skeide|no|FE|60|625059615355
5wbm|Anders Børset|no|B|59|643348575756
5s58|Isak Hagen Aalberg|no|B|56|522840445657
>xes|Tranmere Rovers|en4
4h35|Will Vaulks|gb-wls|EF|68|506265626675
4aq1|Tom Ince|gb-eng|FIGK|67|686668695763
4f2y|Jordan Turnbull|gb-eng|B|62|502743466178
4pcu|Patrick Brough|gb-eng|BC|62|665054565974
4rs1|Nathan Smith|gb-eng|B|62|483137406277
5doe|Joel Senior|gb-eng|DI|62|703350595765
5ra1|Charlie Whitaker|gb-eng|GIFK|62|785956643857
4g78|Connor Jennings|gb-eng|LIFG|61|576257614868
4ix3|Joe Ironside|gb-eng|L|61|586150574080
4q8r|Tom Conlon|gb-eng|FE|61|685861645664
585c|Lee O'Connor|ie|BD|61|695057595872
58ba|Sam Finley|gb-eng|FE|61|535760616069
5dxv|Harrison Male|gb-eng|A|61|616060616159
4qfx|Courtney Baker-Richardson|gb-eng|L|60|676043562570
4tw1|Luke McGee|gb-eng|A|60|605959616060
530h|Jordan Davies|gb-wls|FGE|60|736061635354
5px3|Lewis Warrington|gb-eng|EF|60|665156625863
5t7a|James Plant|gb-eng|CDHI|60|723554595548
5ox3|Bobby Faulkner|gb-eng|B|59|662737385866
5tk0|Jacob Slater|ie|CH|59|723852575361
1vmp|Charlie Veevers|gb-eng|HIJK|58|775151602950
1vn4|Jack McEvilly|gb-eng|B|58|652637455768
1j2l|Zane Okoro|us|L|56|735541552853
1vmh|Olly Scott|gb-eng|CH|56|743446515155
>xet|Huddersfield|en3
4ixq|Jack Whatmough|gb-eng|B|68|472649576778
4rxw|Ryan Ledson|gb-eng|FE|68|605867676473
5thz|Derensili Sanches Fernandes|nl|IK|68|876058723863
4gig|Murray Wallace|gb-sct|BC|67|513252566674
4prn|Marcus Harness|ie|ILK|67|856261694965
50ia|David Kasumu|gb-eng|EFHJ|67|765459666578
55nh|Archie Collins|gb-eng|EF|67|695762686374
57rt|Bali Mumba|gb-eng|CH|67|836063686161
5m8k|Radinio Balker|sr|B|67|773053606475
5n4r|Ilias Bronkhorst|nl|D|67|765153646271
5unw|Joe Low|gb-wls|B|67|492944496577
5xhh|Ibane Bowat|gb-sct|B|67|553048576777
4kw3|Ashley Fletcher|gb-eng|L|66|716550623369
4rpc|Lynden Gooch|us|DCIH|66|756162656073
4yl2|Marcus McGuane|gb-eng|EF|66|755063686168
52af|Herbie Kane|gb-eng|FEG|66|585866676171
5s3f|Joe Taylor|gb-wls|L|66|866651673567
4doi|Jak Alnwick|gb-eng|A|65|656463656565
5853|Bojan Radulović|rs|L|65|536654622769
5ip0|Seán Roughan|ie|BCE|65|654159586373
5z9m|Tom Iorpenda|gb-eng|FIHG|65|715964675675
4yos|Antony Evans|gb-eng|FGE|64|596267645863
55tm|Lasse Sørensen|dk|DI|64|695759625961
5jms|Ethan Brierley|gb-eng|FEB|64|675362665861
5zas|Matt Young|gb-eng|A|64|646263646463
1nze|Cameron Ashia|gb-eng|GHFC|60|715554623357
4y7v|Nik Tzanev|nz|A|60|615956616159
1tci|George Sebine|gb-eng|L|58|535746562058
1q7e|Daniel Vost|gb-eng|EFB|56|634753555459
>xeu|Kilmarnock|sc
4t9b|Maksymilian Stryjek|pl|A|68|686763686867
4j80|Mark O'Hara|gb-sct|FEIK|67|696464676574
5xyg|Robbie Deas|gb-sct|BCE|67|524049586762
579y|Tyreece John-Jules|gb-eng|LJGH|66|786656673363
4qfc|Greg Kiltie|gb-sct|KGFI|65|656063674661
57wa|Jonathan Meier|de|DCIK|65|724457625965
4n1h|Aaron Tshibola|cd|FE|64|665762666274
5f8g|George Stanger|nz|BDE|64|553349566265
5r4i|Joe Hugill|gb-eng|L|64|686453612866
1rvk|Michael Schjønning-Larsen|ee|CDHI|63|714054595958
51x7|Tom Lowery|gb-eng|FE|63|735562675749
5jml|Erik Ring|se|HIDJ|63|805456633565
1l7r|Ethan Schilte-Brown|ca|B|62|652551436162
1odv|Djenairo Daniels|sr|L|62|586444602663
548d|Jamie Brandon|gb-sct|DIK|62|784456626156
5xy0|Johnly Yfeko|gb-eng|BC|62|703450565969
4dnm|Rory McKenzie|gb-sct|HGFJ|61|735356645063
5vwm|Jack Thomson|gb-sct|EF|61|663951586065
5xxu|Bailey Rice|gb-sct|EF|61|513957635556
1jf7|Roshaun Mathurin|gb-eng|JKHI|60|695857602850
1pej|Cathal McCarthy|ie|BEF|60|623153585962
55x0|Calum Ferrie|gb-eng|A|60|575864615760
5tlv|Nicky Clescenco|md|HLJ|60|695753632739
1uk8|Ieuan Owen|gb-wls|LKI|57|725746562452
1mp3|Cole Burke|gb-sct|GF|55|604954544143
>xev|Caracas FC|sud
4uor|Michael Covea|ve|JKGH|68|766263716060
5rr7|Frankarlos Benítez|ve|A|68|686762716866
5fug|Christian Larotonda|ve|EF|67|656161636571
5p00|Jesús Yendis|ve|CH|67|725660616261
1pqm|Irving Gudiño|pa|FE|66|705565646160
5fxb|Jeriel De Santis|ve|L|66|646544593374
5khz|Francisco La Mantía|ve|BEF|66|655659526669
5ftt|Jesús Quintero|ve|B|65|523042446377
5fw6|Eduardo Fereira|ve|D|65|755056615850
5giy|Mauricio Márquez|ve|KLI|65|696660662462
1ile|Lucciano Reinoso|ve|L|64|706347642157
1obj|Ángel Figueroa|ve|GFE|64|705461674947
5fwn|Robert Hernández|ve|KJIH|64|716360664164
1ilg|Miguel Vegas|ve|EF|63|634458615851
1jav|Wilfred Correa|ve|GKF|63|705255664247
1tbz|Sebastián González|co|LK|61|806045553278
1q9y|Alejandro Villarreal|co|LJ|60|605947622760
1que|Charly Vegas|ve|KI|60|705150642336
1obi|Aytor Herrera|ve|DC|59|673350555458
1obk|Chris Martínez|ve|KJGI|59|745255592754
1tc0|Juan Camilo Uribe|ve|JH|59|735551683149
1ue2|Rodhier Lezama|ve|KJI|59|715652632449
1o5y|Juan Vegas|ve|A|58|645852576454
1s8x|Luis Maestre|ve|EF|58|694255575359
>xew|Bradford City|en3
4w7i|Macaulay Gillesphey|gb-eng|B|68|534854556975
57hj|Jon McCracken|gb-sct|A|68|696762696967
4ahe|Antoni Šarčević|gb-eng|GFIE|67|496666685770
4e5v|Ibou Touray|gm|CBH|67|845059635872
5eaz|Josh Neufville|gb-eng|DI|67|815759635971
5wxw|Bobby Pointon|gb-eng|GHFJ|67|776665703947
4lne|Joe Wright|gb-wls|BD|66|323548526676
4mub|Kayden Jackson|gb-eng|ILK|66|886358644259
4n9z|Matthew Pennington|gb-eng|B|66|623356526674
4rsu|Jake Beesley|gb-eng|L|66|696450614475
4t0h|Adam Phillips|gb-eng|FGIK|66|726566665967
4wzb|Stephen Humphrys|gb-eng|LGHJ|66|756554663777
4b5x|Nick Powell|gb-eng|FGEL|65|626667675564
4x5x|Callum Connolly|gb-eng|BD|65|545661626374
51a4|Aden Baldwin|gb-eng|B|65|654049536573
5kzd|Tyreik Wright|ie|CH|65|855459635859
4l6w|Cameron Dawson|gb-eng|A|64|656362646564
5ik2|Will Swan|gb-eng|L|64|756348633559
4voi|George Lapslie|gb-eng|GFE|63|636060645665
1mol|Henry Cartwright|gb-eng|EF|62|655357595960
5ra0|Reece Welch|gb-eng|B|59|452633385867
1kw9|Harry Ibbitson|gb-eng|L|53|655430462068
>xex|Preußen Münster|de3
4x8m|Joshua Mees|de|GHLF|68|676665683256
4sng|Marvin Schulz|de|FEBG|67|616364686671
544s|Rico Preißinger|de|EFB|67|525661626477
5fr2|Charalambos Makridis|de|HJC|66|836559684857
5ii8|Oscar Vilhelmsson|se|L|66|706445672967
5n68|Zidan Sertdemir|dk|FGE|66|665666685260
4jhe|Simon Scherder|de|B|65|543947426471
544q|Torge Paetow|de|B|65|523045516573
587p|Morten Behrens|de|A|65|666864666665
59pc|Malik Batmaz|tr|L|65|736653692962
5h0p|Ryan Johansson|ie|HIJK|65|624862665360
5n1e|Luca Bolay|de|CF|65|713863646153
5pl2|Niko Koulis|de|B|65|472639436573
5mt2|Felix Higl|de|LKI|64|616257592771
5od4|Antonio Tikvić|hr|B|64|333150446270
1ol8|Lucas Zeller|de|BDE|63|662236436372
58ek|Matthis Harsman|de|A|63|646463666463
1ulq|Mika Stuhlmacher|de|GF|62|615859614069
1v48|Louis Philip Kolbe|de|DI|62|664053605960
1m85|Wesley Adeh|de|FE|60|544759595961
5zz7|Montell Ndikom|de|LHIG|60|705853643454
1mbs|Leon Tasov|mk|KI|59|735557593246
1n3o|Samuel Althaus|de|FEL|59|605755635375
5vq3|Tim-Justin Dietrich|de|CH|58|653250535563
1r9t|Marvin Schulz|de|L|57|665547611853
1u42|Mikail Demirhan|de|GL|57|625457603850
1l0s|Jakob Korte|de|EF|56|683647515864
1oal|Paul Ervens|de|A|55|595752545953
1sw9|Niklas Varelmann|de|C|55|612847515247
>xey|MSV Duisburg|de3
50vb|Joshua Bitter|de|DBI|68|695161576782
51a9|Max Besuschkow|de|FE|67|616168666472
5bsv|Dominik Kother|de|HIJK|67|846158682454
5h3y|Can Coşkun|tr|CH|67|765963665867
5lw5|Lex-Tyger Lobinger|de|L|67|766650613679
5zoq|Martin Ens|de|B|67|644053606771
55ro|Patrick Sussek|de|HJ|66|866159672757
589s|Tobias Fleckstein|de|B|66|582546566675
5e6m|Aljaž Casar|si|FEB|66|565462646578
5fr1|Conor Noß|ie|IGJK|66|866558673760
5i0q|Christian Viet|de|GFE|66|755465695869
5ice|Rasim Bulić|de|EFB|66|443652546580
5p2b|Maximilian Braune|de|A|66|676264736762
1j8m|Jan-Simon Symalla|de|IHKJ|65|785555703946
1kc1|Ramien Safi|nl|IGLK|65|876353693656
4eih|Alexander Hahn|de|B|65|594052556278
5mnp|Frederik Christensen|dk|HC|65|765559635865
597w|Florian Krüger|de|LGI|64|796356642472
5rzs|Toni Stahl|de|A|64|666262666663
5scr|Jakob Bookjans|de|GHF|64|696059683361
5tg1|Ben Schlicke|de|B|64|612545546374
5s8d|Niklas Jessen|de|DI|63|704859646156
5ib3|Dennis Borkowski|de|LJKG|62|726154653264
1kat|Peter Remmert|de|LG|60|565952553969
5pkz|Jannik Zahmel|de|L|59|775955592352
5zgo|Andy Visser|nl|L|59|675648552065
1s4x|Laurenz Jennissen|de|A|54|555259595552
>xez|Śląsk Wrocław|pl
518j|Grzegorz Tomasiewicz|pl|EFD|68|685962726566
59f1|Piotr Samiec-Talar|pl|GFI|66|846364683161
55be|Karol Niemczycki|pl|A|65|656561666565
5has|Alex Timossi Andersson|se|DIK|65|915860645565
4b4b|Michał Szromnik|pl|A|64|626163696261
58fo|Patryk Sokołowski|pl|EF|64|595062636168
58ur|Mariusz Malec|pl|B|64|693147466373
5n4a|Przemysław Banaszak|pl|L|64|806351611971
5qw4|Eniss Shabani|al|EF|64|575263655864
5s1q|Marc Llinares|es|HC|64|725059635962
5wkx|Jorge Yriarte|ve|EF|64|625659626260
1uk2|Lamine Ba|mr|B|63|653149506271
1uzj|Irodotos Christodoulou|cy|BC|63|664148576365
4zsh|Michał Mokrzycki|pl|FEG|63|645261616168
544j|Malaly Dembélé|fr|LJKH|63|816447612161
5srb|Yegor Matsenko|ua|BDE|63|733949506268
1uk1|Luka Marjanac|ba|LJGH|62|696159643359
3pho|Michał Rosiak|pl|DIE|62|654553596161
5ik9|Damian Warchoł|pl|LG|62|655956613461
5y6t|Dominik Szala|pl|BD|62|672655566263
5lrs|Marko Dijaković|at|BC|60|662941366067
1va8|Adam Ciućka|pl|GF|54|664551583950
1vao|Dorian Markowski|pl|EF|54|623649535256
1l3y|Hubert Śliczniak|pl|A|53|485753554853
>xf0|1. FC Saarbrücken|de3
53cz|Florian Pick|de|HIGJ|68|746663702952
50rr|Calogero Rizzuto|de|DCIH|66|765561675871
538y|Patrick Sontheimer|de|EFB|66|665161686068
56yb|Kai Brünker|de|L|66|626743554380
5e0w|Siemen Voet|be|B|66|534049526673
59gn|Christian Kühlwetter|de|GLF|65|676562675075
4tcm|Maurice Multhaup|de|IKGF|64|865458655155
4u6f|Dominic Baumann|de|L|64|586452612972
544t|Sebastian Vasiliadis|gr|FE|64|656062676264
5ifo|Kaan Caliskaner|de|GFLE|64|776055645172
5ipo|Niko Bretschneider|de|C|64|743655625961
5nlu|Mladen Cvjetinović|ba|B|64|742741496370
545u|Kevin Broll|de|A|63|656246666560
58aw|Patrick Schmidt|de|L|63|536440583071
5n8s|Abdenego Nankishi|de|HIJK|63|825455682956
5nbu|Abdoulaye Kamara|gn|FE|63|674362675865
5nkx|Philip Fahrner|de|DIK|63|704655635965
5r9r|Matteo Bignetti|at|A|63|656360656561
1rwm|Alexander Staff|de|LK|62|676246602755
1m34|Daniel Gleiber|de|FGE|61|595664674856
1pgs|Zac Shuaib|gb-eng|EF|60|624456595957
5zyi|Gökdeniz Gürpüz|tr|FGE|60|725858674150
1kgd|Anton Bäuerle|de|HCJ|59|634158615352
1lob|Kelsey Owusu|de|HILJ|59|835051622838
1v49|Nikola Aracic|de|B|58|652642445762
5v99|Lee Seung Joon|kr|HJ|57|844251572951
1r1q|Nils Krämer|de|EBF|55|643450515354
1ncp|Benjamin Lade|de|A|54|525350595255
>xf1|Sønderjyske|dk
53oj|Rasmus Vinderslev|dk|EF|68|544555636679
58t0|Jacob Christensen|dk|EF|68|655666696566
5bw8|Marcus Bundgaard|dk|A|68|676663686769
5jy2|Lirim Qamili|mk|LIHG|68|806857682969
1kk5|Sefer Emini|mk|FE|67|646364695871
4ury|Daníel Leó Grétarsson|is|BC|67|645160616773
5o3a|Maxime Soulas|fr|B|67|624351556675
4gem|Andreas Oggesen|dk|DFEI|66|795464705566
5p3b|Mathias Olesen|lu|EF|66|614557576371
4iw1|Nicolai Flø|dk|A|65|646656666464
5bns|Teodor Berg Haltvik|no|ILK|65|676062642361
5kfb|Matthew Hoppe|us|L|65|796257632461
5nfu|Brynjar Ingi Bjarnason|is|B|65|692646456379
1jv4|Rúnar Þór Sigurgeirsson|is|C|64|604757616066
1kpp|Mohamed Cherif|gn|EFG|64|644453596275
5bmw|Tobias Klysner|dk|IHDC|64|765656675071
1lud|Ebube Duru|ng|CHJ|63|754052576070
4xdd|Alexander Munksgaard|dk|DIE|63|794354595776
5o8j|Dalton Wilkins|nz|CD|62|735455645564
1j6h|Ismaïl Seydi|fr|JKHI|61|915553612454
1pdy|Pachanga Kristensen|dk|B|60|623342556062
1uuy|Berkant Bayrak|tr|A|59|575958615763
1klx|Gustav Wagner|dk|B|58|604348445661
1mr8|Anders Bergholt|dk|FJE|57|574459585156
1uun|David Boison Frimpong|gh|L|57|765638472564
1qzc|Anders Hoeg|dk|FE|55|584051554455
1uuv|Omran Khatar|dk|JLH|54|655048542545
>xf2|Farul Constanța|ro
54i4|Cristian Ganea|ro|CHFJ|68|706566646171
5bg0|Ionuț Vînă|ro|FE|68|726563696372
4rgt|Alexandru Buzbuchi|ro|A|67|666565666670
5bbv|Ionuț Larie|ro|B|66|304251476669
5ot3|Eduard Radaslavescu|ro|FJGH|66|686466634767
5puw|Victor Dican|ro|FBE|66|695861665977
5qs9|Narek Grigoryan|am|KJGI|66|686567684167
5xjc|Răzvan Tănasă|ro|JH|66|835960674053
1kk4|David Maftei|ro|DI|65|844760625862
48r7|Denis Alibec|ro|LG|65|446864662471
5w7c|Gustavo Marins|br|B|65|713649536377
1kg3|Sofyane Bouzamoucha|fr|B|64|632639476661
1kmo|Ionuț Cercel|ro|DE|64|864355595865
5ag0|Eddy Sylvestre|fr|FIGK|64|676363655564
5qw0|Dan Sîrbu|ro|DE|64|714059595971
5rvo|Valentin Țicu|ro|CHJ|64|825261615967
54rh|Steve Furtado|cv|DI|63|654559615859
55lc|Mattéo Ahlinvi|bj|EIFK|63|605559665868
5jdm|Tony Njiké|fr|EF|63|674355626265
1ple|Rafael Munteanu|ro|A|62|626159626260
5bvr|Nicolas Popescu|ro|FE|62|715457625963
5uap|Ionuț Cojocaru|ro|JH|62|716359622563
4pko|Jakub Vojtuš|sk|LG|61|446250592464
5914|Lucas Pellegrini|fr|CB|61|583354566176
5z90|Albert Iustin Doicaru|ro|KI|60|746154603260
1psp|Cristian Sima|ro|KGIF|59|705156592950
1rvc|Alexandru Goncear|ie|GF|57|624960563855
1v3w|Muhamet Hyseni|xk|L|56|645638541854
5tv9|Luca Banu|ro|EF|56|413949525754
1vbx|João Ferreira|br|B|55|592436365565
1wtc|David Cristian Barbu|ro|A|53|586049505848
1re6|Răzvan Mărincean|ro|JH|51|655243522341
>xf3|IK Start|no
557v|Filip Manojlović|rs|A|68|706763697065
4y44|Erlend Dahl Reitan|no|DBI|66|794756626076
1nle|Jesper Cornelius|dk|LG|65|716449622862
4rfa|John Olav Norheim|no|B|65|324356526480
4wfv|Erlend Segberg|no|EF|65|385462615974
5gm1|Kristoffer Tønnessen|no|CBE|65|744660606068
5ioz|Steve Mvoué|cm|FE|65|625960656072
4eal|Eirik Schulze|no|FGL|64|626461665765
4m7c|Håkon Lorentzen|no|L|64|686346632665
4rq1|Sebastian Griesbeck|de|B|64|494757466370
555f|Jens Berland Husebø|no|B|64|633245536369
57j4|Mikael Ugland|no|FHEJ|64|696061675359
5yfg|Nikola Jojić|rs|IK|64|836358652858
1ped|James Ampofo|gh|LKI|62|896052641858
1rtm|Altin Ujkani|no|CBH|61|712856585865
5tb8|Fredrik Pålerud|no|D|61|694352575666
5ydx|Johan Meyer|dk|B|60|672339475864
1rtw|Ousmane Diallo|no|DI|59|763543585560
1nme|Jasper Silva Torkildsen|no|A|58|585957575856
1rtr|Lukas Gausdal|no|FE|57|635252555362
1rtt|Marius Nordal|no|L|55|675343552046
1rtu|Terry Benjamin|ng|L|55|595642532445
1rtp|Deni Dashaev|no|CHJ|54|613647525052
1t9c|Filip Strømland Lien|no|FE|52|614550543746
>xf4|Dundee FC|sc
55kx|Ethan Hamilton|gb-sct|EF|68|596664666678
4h9j|Drey Wright|gb-eng|DICK|65|785961646065
4vqm|Simon Murray|gb-sct|L|65|776549642272
5ajq|Ryan Astley|gb-wls|BDE|65|483654546664
5hut|Alan Forrest|gb-sct|HJIK|65|806259654554
5suz|Idris Odutayo|gb-eng|CB|65|734356586075
5xl2|Owen Goodman|ca|A|65|656567666563
4pcb|Bradley Halliday|gb-eng|DIK|64|774054605872
5bzd|Finlay Robertson|gb-sct|FCGH|64|696263645948
5ebv|Bradley Fink|ch|L|64|716147613074
1mvm|Ashley Hay|gb-eng|L|62|716147613358
5dji|Imari Samuels|gb-eng|CHJ|62|653454626060
5lc1|Ryan Finnigan|gb-eng|FE|62|695861645667
5tab|Owen Bevan|gb-wls|B|62|583343476262
5ug0|Bobby Wales|gb-sct|LHGJ|62|786049592160
1n6w|Joe Westley|gb-eng|LJIH|61|746247603559
1v14|Zan Besir|si|FGE|61|665661575161
4kvi|Kieran O'Hara|ie|A|61|625858626260
5jtl|Callum Jones|gb-wls|FEG|61|635459635762
5wxp|Charlie Reilly|gb-sct|HILJ|61|806355623251
1ng7|Joe Bevan|gb-sct|LIH|59|755751572458
1vjy|Charley Oosenbrugh|gb-sct|BDF|57|643945495756
5mfq|Harrison Sharp|gb-sct|A|57|575656575757
1q4x|Ethan Crombie|gb-sct|FE|56|644852544560
>xf5|WS Wanderers|au
56ui|Angus Thurgate|au|FGE|68|726166686377
4cyn|Lawrence Thomas|au|A|67|686768666866
4qas|Brandon Borrello|au|LIK|67|736865684376
4w8w|Germán Ferreyra|ar|B|67|714659566674
5ijy|Nicolas Milanović|au|IHKJ|67|856260683671
433o|Hiroshi Ibusuki|jp|L|66|356758613174
4z4y|Steven Ugarković|au|EFIK|65|606161656175
5y50|Anthony Pantazopoulos|au|BCDF|64|633649506177
5z5i|Dylan Scicluna|mt|EDF|64|754862666057
4t2h|Alex Gersbach|au|CH|63|813555615672
5web|Miguel Di Pizio|au|LHIG|61|676055654458
1i5d|Aydan Hammond|au|IHGK|60|845454592246
4ydg|Jordan Holmes|au|A|60|595961605959
5hs4|Jarrod Carluccio|au|DCIH|60|815152625159
1kem|Liam Gillion|nz|HIJK|58|845143652460
5uf8|Panashe Madanha|au|D|58|855052584872
1qvi|Ricky Fransen|au|B|55|582838415369
1lol|Tristan Vidackovic|au|A|54|545553515452
1qvj|Ben Mewett|au|C|54|623042514954
1j7v|Nathan Barrie|au|B|53|522428325564
1npn|Alaat Abdul-Rahman|au|L|52|475442472357
>xf6|Doncaster|en3
57z1|Owen Bailey|gb-eng|FEB|68|606563666481
534k|Alfie May|gb-eng|LG|67|816862693971
4en0|James Husband|gb-eng|BC|65|614959626470
4gi6|Matty Pearson|gb-eng|B|65|465043496474
59qd|Isaac Hutchinson|gb-eng|FE|65|726364665267
4jz5|Hakeeb Adelakun|gb-eng|HLJG|64|786357642363
4w7k|Jamie Sterry|gb-eng|D|64|715057615872
4zev|Glenn Middleton|gb-sct|HJIK|64|835759642757
5ahm|Robbie Gotts|gb-eng|EF|64|765561665867
5xow|Tommy Simkin|gb-eng|A|64|646261646462
1imb|Jordan Thomas|gb-eng|IHKJ|63|825855653761
4xl1|Jack Senior|gb-eng|CB|63|753051585971
4y5t|Brandon Hanlan|gb-eng|L|63|846051633571
5kxf|George Broadbent|gb-eng|EF|63|665356605769
4e2u|Neill Byrne|ie|B|62|422637456273
5iua|Jay McGrath|ie|B|62|632845476174
5n6p|Tom Nixon|gb-eng|D|62|663754595766
1ll7|Francis Okoronkwo|gb-eng|L|61|726048602460
50xt|Harry Clifton|gb-wls|FGE|61|725658625574
5m5g|Seán Grehan|ie|BD|61|532944516066
5ssh|Darren Robinson|gb-nir|EF|59|574553605564
1v26|Josh Clarke|gb-nir|A|58|575655585756
1pel|Leon Ayinde|ie|HGIJ|57|845049582749
1nza|Bayley McCann|gb-nir|C|54|623747515056
5vsf|Jake Oram|gb-eng|A|54|545149555452
>xf7|St. Pats|ie
58f3|Joseph Anang|gh|A|68|686868696866
4chv|Chris Forrester|ie|FE|66|626165685968
54wq|Romal Palmer|gb-eng|FLGE|65|595657656267
56wm|Jamie Lennon|ie|FEB|65|485262626174
59vj|Joe Redmond|ie|B|65|514048536374
5n0a|Kian Leavy|ie|GIF|65|715660695363
4y4f|Zachary Elbouzedi|ie|HIJK|63|885455624054
53jb|Aidan Keena|ie|LG|63|636457633766
5kra|Anthony Olusanya|fi|LJK|63|786252632368
57tv|Ryan Edmondson|gb-eng|L|62|586147593277
5g3e|Max Mata|nz|L|62|706049562473
5llp|James Brown|ie|DIK|62|734956605770
1il4|Luke Turner|ie|BC|61|503550546071
57hk|Simon Power|ie|HIJK|61|905453613048
5dvi|Barry Baggley|gb-nir|FG|61|564961645558
5fxz|Ronan Boyce|ie|DIFK|61|505058585965
4h15|Danny Rogers|ie|A|60|626059606258
4jka|Seán Hoare|ie|B|60|593647455866
5al4|Jason McClelland|ie|CHJ|60|635957615658
4vam|Anto Breslin|ie|CH|59|604150565559
5k7k|Darragh Nugent|ie|FEG|59|305457575765
1svc|Sean McHale|ie|B|57|612442415762
1j5u|Sean Molloy|ie|A|54|565553545653
1nzu|Billy Canny|ie|D|54|582843495355
1uwl|Ryan Sheridan|ie|GF|54|654954564346
>xf8|Blackpool|en3
5ejq|Leighton Clarkson|gb-eng|GFE|68|666669706056
4mvi|George Honeyman|gb-eng|FIGK|67|706468686370
536v|Jordan Williams|gb-eng|DB|67|764759656468
53ht|Josh Bowler|gb-eng|IKGF|67|736362723350
4emo|Michael Ihiekwe|gb-eng|B|66|533643516675
4xzp|Fraser Horsfall|gb-eng|B|66|533844456581
59mp|Albie Morgan|gb-eng|FE|66|705868655768
5auu|Olly Casey|gb-eng|B|66|542745516672
5jt5|Ilmari Niskanen|fi|IHDC|66|785763655971
1jkr|Finley Munroe|gb-eng|CBH|65|714959616073
4ps7|Dion Charles|gb-nir|LG|65|796457634271
4u6e|CJ Hamilton|ie|HDCI|65|855858645664
4wrn|Bailey Peacock-Farrell|gb-nir|A|65|646565676463
4y3b|Hayden Coulson|gb-eng|CH|65|763855656061
50ox|Niall Ennis|gb-eng|L|65|826354674069
5j42|Jordan Brown|gb-eng|EF|65|664357606271
56dj|Andy Lyons|ie|CD|64|715859625961
5lyc|Tom Bloxham|gb-eng|LIK|64|776155632867
5nmq|Zac Ashworth|gb-wls|CH|64|695257616065
5ou4|Dale Taylor|gb-nir|LG|63|726349643259
5y02|Karoy Anderson|jm|FGE|63|715560645869
51cj|Luke Southwood|gb-nir|A|62|635964626360
5n8b|Kylian Kouassi|gb-eng|L|60|755948613468
>xf9|Bohemians|ie
5f12|Dawson Devoy|ie|EGF|68|566066686260
5e0u|Ross Tierney|ie|GF|65|815859685059
5lpo|Harry Vaughan|ie|HGJ|64|815559684145
55zw|Kacper Chorążka|pl|A|63|666257626660
5h8l|Dayle Rooney|ie|IHKJ|63|696161633659
4xj5|Sadou Diallo|gb-eng|FE|62|535060615970
5saq|Douglas James-Taylor|gb-eng|L|62|766149632661
51vc|Sam Todd|ie|B|61|503046456067
5fsw|Darragh Power|ie|DI|61|713248595659
5z68|Senan Mullen|ie|CH|61|674251536071
4vdk|Jordan Flores|gb-eng|CE|60|516262625662
4vof|Adam McDonnell|ie|EF|60|505359585566
57yk|Niall Morahan|ie|DEBF|60|584556595663
5qm0|Colm Whelan|ie|LG|60|666047603458
1iw5|Patrick Hickey|us|B|59|465649525578
1m9z|Markuss Strods|lv|IHK|59|685555603759
42gg|Paddy Madden|ie|L|59|436155593961
5ujx|Cian Byrne|ie|B|59|464148535865
1kbe|Rhys Brennan|ie|HIJ|58|785051593348
5dj3|Connor Parsons|gb-eng|HJ|58|845252614139
5dw3|Ryan Burke|ie|BCH|58|604253515861
1n6y|Zane Myers|gb-eng|IHKJ|56|645353594144
5vml|Paul Walters|us|A|56|585654585857
1mbm|Christopher Conlon|ie|GF|53|714649573939
1t84|Hugh Martin|ie|LG|53|575344522155
1s1h|Curtis Egan|ie|FE|51|614351503654
>xfa|Blooming|sud
5hnc|Auli Oliveros|co|GFHJ|68|816666685963
5f2c|Roberto Hinojoza|co|GIHF|67|726165663557
5fox|Moisés Villarroel|bo|FHEG|67|606563666365
5g0g|José María Carrasco|bo|B|66|663647556574
5g1d|César Menacho|bo|LHGJ|66|746760663665
4uhw|Braulio Uraezaña|bo|A|65|626462656268
5gbv|Marc Enoumba|bo|BD|65|735858596374
5h3b|Mauricio Cabral|bo|DCI|65|765357625855
5kbn|Jeyson Chura|bo|HICJ|65|825760663957
5kyi|Juan Mercado|bo|EDF|65|666159636268
1i68|Julio Vila|ar|B|64|642943566469
1i6g|Gustavo Almada|bo|A|64|636261636364
4j2k|Gabriel Valverde|bo|BE|64|502750586470
4l5d|Bayron Garcés|co|LJH|64|726552652771
5kai|Matías Abisab|uy|FE|64|675365665764
5v1m|Denilson Duran|bo|CH|64|803351595958
1nui|Percy Loza|bo|KIHJ|63|786352663861
4q64|Danny Bejarano|bo|FE|63|684365635370
5lo4|Diago Giménez|ar|BC|63|635459596464
5o49|Miguel Angel Villarroel|bo|IHKJ|63|755259635060
5z5d|Guilmar Centella|bo|IK|62|774357653439
5gpo|Richard Spenhay|bo|FE|60|695060595355
1tpn|Roberto Melgar|bo|HJ|59|765450662639
5o4a|Eduardo Álvarez|bo|B|59|623347475865
5wcf|Saúl Severiche|bo|B|58|612635415962
>xfb|St. Mirren|sc
5lmc|Killian Phillips|ie|FGE|68|486164646580
4n2m|Alex Gogić|cy|BEFG|66|464653536578
52vh|Keanu Baccus|au|FE|66|775763676366
4ivs|Marcus Fraser|gb-sct|B|65|714053596576
5hwa|Jacob Chapman|au|A|65|656268676564
4iys|Declan John|gb-wls|CDHI|64|805461655761
50ap|Jonah Ayunga|ke|LKI|64|776255613774
5c07|Jake Young|gb-eng|LHJ|64|806247622563
1lxq|Ismeal Kabia|nl|DIK|63|905157645461
1phf|Richard King|jm|B|62|643445516167
4mj0|Liam Donnelly|gb-nir|FEB|62|536060616369
5e03|Jayden Richardson|gb-eng|DIK|62|854048635665
1uq2|Samuel Ramos|es|GIFK|61|635463624056
51df|Luke Thomas|gb-eng|IHGK|61|775456643747
5i2x|Chris Mochrie|gb-sct|IHFK|60|645657603447
5hgx|Peter Urminsky|sk|A|59|605958606058
5ial|Ryan Mullen|gb-sct|A|59|595754605955
1l9a|Fraser Taylor|gb-sct|GEF|58|745255594240
5ocr|Malik Dijksteel|nl|HGJF|58|724650624262
5tgq|Ryan Carr|gb-sct|FE|58|655251565058
1n8v|Paul Nsio|gb-eng|EF|57|614448525561
1phd|Eseosa Sule|gb-sct|L|57|765544561955
1psi|Jalmaro Calvin|ag|JKHI|57|705848583041
1rst|Luke Douglas|gb-sct|L|55|665444522552
>xfc|TSV Hartberg|at
5scy|Fabian Wilfinger|at|B|68|693951546968
1kh0|Benjamin Markuš|si|EF|67|634861586470
4d3z|Tobias Kainz|at|EF|67|705865656471
4gon|Lukas Spendlhofer|at|B|67|574956506774
58ly|Youba Diarra|ml|EF|66|695962656373
5jp2|Paul Komposch|at|B|66|652947476575
5odf|Angelo Gattermayer|at|LIGK|65|796159662564
5ub6|Jed Drew|au|LGKI|65|916258654266
1khh|Marco Hoffmann|at|LG|64|666457604154
1po2|Ármin Pécsi|hu|A|64|646263676463
5pde|Lukas Fridrikas|at|LHGJ|64|736461653067
5yeh|Luca Pazourek|at|DI|64|704456606063
1knm|Chilohem Onuoha|de|L|62|656055653555
1pk9|Habib Coulibaly|ci|BC|62|663044456465
1vd3|Agustín Urrutia|ar|L|62|626047562766
5kda|Luka Marić|at|A|61|605756646062
1m96|Konstantin Schopp|at|B|60|592541435969
1ut4|Magnus Dalpiaz|at|DBC|59|653951545961
1nyb|David Korherr|at|L|58|536143552152
1vd5|Florian Gerstl|at|HC|58|725056575458
5xb5|Matthias Postl|at|L|57|685646552554
1pk8|Paul Bratschko|at|IHDC|56|575151592742
1vpi|Nikolaus Feldhofer|at|FEG|56|634957555551
5xb6|Harald Postl|at|A|55|595551565952
1kgz|Jonas Karner|at|GF|53|584651573146
>xfd|FC Petrolul|ro
5sdv|Rodrigo Martins|pt|JKHI|68|806162712761
1p7z|Mark Țuțu|ro|D|66|773858575966
4elu|Lukáš Zima|cz|A|66|646663646468
5gy7|Andres Dumitrescu|ro|CHJ|66|804960646167
4dkj|Paul Papp|ro|B|65|325054516478
5g7l|Tiberiu Căpușă|ro|BDI|65|704056596473
1i46|Alejandro Bran|cr|EF|64|634751626266
1uom|Leo Teixeira|pt|JLH|63|676160643349
1urn|Adam Zaian|nl|BE|63|643335466367
53mt|Sergiu Hanca|ro|IFGD|62|705960625870
583h|Kilian Ludewig|de|IDK|62|775058655355
5g6r|Breston Malula|ch|B|62|613746485782
5ng7|Luciano Vega|ar|FG|62|655164625168
52ch|Dan Nlundulu|gb-eng|L|61|675846642376
5mcz|Robert Jerdea|ro|GLF|61|635862643638
1inj|David Paraschiv|ro|HFJG|60|635055625260
1koo|Alin Botogan|ro|GKF|60|785457632444
1uol|Calal Hüseynov|az|EDB|60|614052555765
5whb|Mario Ioniță|ro|FE|60|645055615760
1vch|Marius Costache|ro|JH|58|755458562754
1k9y|Ștefan Georgescu|ro|A|57|575456605758
5t8w|Ioan Tolea|ro|CIHK|57|634452565556
>xfe|Notts County|en3
5wdo|Ishé Samuels-Smith|gb-eng|CB|68|754360626366
5bw0|Ollie Cooper|gb-wls|GJIF|67|696165705860
4izg|Matt Palmer|gb-eng|FE|65|715665665969
51kx|James Gibbons|gb-eng|BDC|65|755057616373
4vqs|Jodi Jones|mt|CHIJ|64|885763685450
51y8|Jacob Bedeau|gd|B|64|733647556375
5486|Dean Campbell|gb-sct|FE|64|695564645865
55xx|Max Sanders|gb-eng|EF|64|655460635867
4v0m|Callum Roberts|gb-eng|IK|63|676359662852
50r9|Matthew Platt|gb-eng|B|63|562845536278
55zj|Nick Tsaroulla|cy|DCIH|63|825658645559
5iyu|James Belshaw|gb-eng|A|63|636262636363
5ni3|Lewis Macari|gb-sct|B|63|673355576271
4at5|Rod McDonald|gb-eng|B|62|453046486273
4j1f|Kelle Roos|nl|A|62|635856636361
57ai|Jack Evans|gb-eng|EF|62|675054605871
5fyu|Scott Robertson|gb-sct|FE|62|675459645664
5ts4|Matt Baker|gb-wls|B|62|632642396271
5ue8|Lucas Ness|gb-eng|B|62|623244476272
1mzg|Hindolo Mustapha|sl|GF|61|716357644869
1vzj|Luka Smyth|au|L|61|596145572368
5gdc|Conor Grant|ie|HGIJ|61|765558615455
1oi6|Lee Ndlovu|zw|L|60|646039572975
4zvs|Maziar Kouhyar|af|HICD|60|765354604259
5bge|Emile Acquah|gb-eng|L|60|695841572473
5r09|Darius Lipsiuc|ie|GF|59|665856605063
1s3b|Beck-Ray Enoru|cm|HLIJ|58|835548612145
5uka|Luke Browne|ie|B|58|573142465761
5ton|Harry Griffiths|gb-eng|A|54|555352535554
>xff|Salford City|en4
5wgj|Macaulay Langstaff|gb-eng|LG|68|786756673665
5217|Luke Molyneux|gb-eng|IK|66|826261655061
1ohz|Adebola Oluwo|gb-eng|B|65|683045506376
4onk|Will Aimson|gb-eng|B|65|533348506472
4p49|Jorge Grant|gb-eng|FEHJ|65|656267665665
4w1l|Joe Powell|gb-eng|FCGH|65|736466666067
5adf|Brendan Wiredu|gb-eng|BEF|65|785659626276
44e7|Luke Garbutt|gb-eng|BCH|64|685360606274
4jyf|Michael Rose|gb-sct|B|64|623955566367
4s4q|Will Norris|gb-eng|A|64|646363656463
5fi6|Elliot Bonds|gy|EF|64|655358606074
4cv0|Oliver Turton|gb-eng|BD|63|653957636270
4y58|Matt Butcher|gb-eng|FE|63|536061616174
5084|Daniel Udoh|ng|L|63|816153633975
59vy|Ryan Graydon|ie|L|63|825957613370
5non|Kelly Nmai|nl|CLHF|63|905554675247
52ag|Ben Woodburn|gb-wls|GFLE|62|706060664150
5344|Brandon Cooper|gb-wls|B|62|543445456269
5915|Rosaire Longelo|gb-eng|IDCK|62|825256645357
5gsp|Abraham Odoh|gb-eng|HIJK|62|905754644766
5es3|Josh Austerfield|gb-eng|FE|61|675359615760
5rhk|Kallum Cesay|sl|FLE|61|715758625467
5lic|Zach Awe|gb-eng|B|60|542942476063
1wci|Hayden Carson|gb-eng|BC|58|692840465866
5j48|Sam Long|gb-sct|A|58|625559586254
5ev9|Jay Bird|gb-eng|L|57|735545543264
5zgk|Kyrell Malcolm|gb-eng|IHK|53|804445552240
1pze|Ruben Butt|gb-eng|CHJ|51|702738484752
>xfg|US Boulogne|fr2
1i0c|Aurélien Platret|fr|IDKF|67|745561656261
1ps1|Joffrey Bultel|fr|EF|66|555060576469
48mt|Jonas Martin|fr|EFB|66|346070636166
5azx|Julien Boyer|fr|C|66|685458606364
5i3e|Demba Thiam|fr|DBI|66|792551596369
1pcb|Abdel Hbouch|fr|HLIJ|65|745464664854
1pkf|Nolan Binet|fr|FE|65|715860646377
5ifn|Noah Fatar|fr|IHLK|65|796861652847
1pkd|Sonny Duflos|fr|FDGI|64|605562656370
1so4|Zoran Moco|fr|DF|64|694854626070
4358|Ibrahim Koné|gn|A|64|646361636466
5l7s|Adrien Pinot|fr|B|64|432749426475
1pbk|Théo Epailly|fr|HKLJ|63|786658663650
1v6f|Benjamin Bešić|fr|L|63|616539612160
1v6h|Théo Brusco|fr|B|63|532948446466
5ieq|Blondy Nna Noukeu|cm|A|63|656260636561
5wo3|Martin Lécolier|fr|LI|63|725955623064
1pka|Azamat Uriev|fr|A|62|626259636261
1v6b|Aymane Nassiri|fr|IGK|62|765957632943
1myt|Oscar Lenne|fr|C|61|684656555859
1ps0|Louis Siliadin|fr|CB|61|762650535768
1v6g|Antoine Kerriou|fr|BDE|60|613253496261
1pkc|Jonathan Kapenga|fr|B|59|593945465868
4tqm|Xavier Lenogue|fr|A|59|635455586355
1pkg|Sohan Paillard|fr|IFK|58|695355583455
>xfh|Dijon Football Côte d’Or|fr2
1jou|Adel Lembezat|fr|GF|67|625965693246
4d9j|Paul Delecroix|fr|A|66|646561676466
4dle|Michaël Barreto|fr|GFIE|66|656466684960
4h5k|Quentin Bernard|fr|BC|66|545665626472
4kdi|Jordan Marié|fr|EF|66|365365676459
4ile|Júlio Tavares|cv|L|65|526755612973
56m5|Yanis Barka|fr|LH|65|646559632257
1uc6|Waly Diouf|sn|B|64|613245476468
5mtd|Paul Bellon|fr|FE|64|595461646047
1ucb|Hugo Vargas-Ríos|fr|FE|63|594757616259
1ucd|Alexis Ntamack|fr|L|63|716255652447
1ucf|Ben-Chayeel Hamada|km|FGDE|63|656160665549
5hh8|Lenny Lacroix|fr|B|63|563343486563
5l2l|Ismail Bouleghcha|ma|DC|63|734454615965
1jf6|Samy Chouchane|tn|EF|62|634959626159
1v1p|Moussa Faty|fr|CH|62|705152625565
5hsd|Brandon Nsimba Ndezi|fr|EF|62|654859596069
1uce|César Obongo|cg|D|60|683753555759
1vyf|Tyris Dong|fr|L|59|735943632251
1v1n|Axel Bargain|fr|BC|58|442742385862
1vw2|Anass Benyahya|ma|B|58|602739415863
1w5q|Ylann Marie-Rose|fr|A|58|605554646056
1ucg|Florian Rombogouera|fr|JH|57|684852602447
1v1s|Ylan Aka|fr|EF|57|593850575655
>xfi|Västerås SK|se
1kpr|Mikkel Ladefoged|dk|L|67|676649612676
1rhq|Mamadou Diagne|sn|FE|67|756360676471
1i2q|Frédéric Nsabiyumva|bi|B|66|552646526376
5htd|Simon Gefvert|se|ID|66|815260645571
5vdq|Marcus Baggesen|dk|CHJ|66|773659645963
1i2t|Herman Magnusson|se|B|65|693451586473
1rhu|Axel Taonsa|ci|JKHI|65|816458644263
5dow|Ismet Lushaku|xk|FEB|65|684964655562
5ldr|Abdelrahman Boudah|se|JLHG|65|746159684168
1kk8|Karl Gunnarsson|se|FKJG|64|756360645670
4km2|Jonathan Ring|se|FKGI|64|696365655668
1rhm|Elis Jäger|se|A|62|646058626461
1rhn|Philip Bonde|se|B|62|662541486073
4sro|Victor Wernersson|se|BC|62|694656616268
51ig|Anton Fagerström|se|A|62|616359626163
1jjt|Jens Magnusson|se|KGIF|61|675956604059
1nb7|Jonathan Karlsson|se|HIJD|61|705156595661
1rhs|Mattias Hellisdal|fo|FE|61|695356605661
1rhl|André Bernardini|br|A|59|626059606261
1rhv|Moussa Diallo|sn|L|59|725950602055
1rht|Melvin Ljungqvist|se|D|58|744452535256
1tns|Jack Tagesson|se|B|58|652442495861
1rhx|Musab Abdi Mohamud|se|FE|54|675252583952
>xfj|Grazer AK|at
1osp|Mark Grosse|at|GLF|67|646768675263
4msv|Cican Stanković|at|A|67|676662696767
4r94|Peter Michorl|at|FE|67|646472676059
56ds|Jacob Italiano|au|DHIJ|67|766560706363
5alz|Donovan Pines|us|B|67|702239466577
1mvf|Tim Trummer|at|DC|66|745762616466
58et|Leon Klassen|ru|HC|66|774967636064
5am9|Anderson|br|ID|66|805659686478
5zft|Beres Owusu|fr|B|66|654453586674
1jz2|Christian Lichtenberger|at|GKFI|65|746663674655
4n46|Daniel Maderner|at|L|65|616556542881
58vj|Tobias Koch|at|FEB|65|665365646073
1jyu|Jakob Meierhofer|at|A|64|636063646364
1pob|Alexander Hofleitner|at|L|64|466548503580
1uth|Anthony Smits|nl|KJLI|64|825958643360
1kjw|Ludwig Vraa|dk|B|63|562742416362
5lzj|Matthias Gragger|at|CH|63|674956566268
1jyx|Yannick Oberleitner|de|B|62|544349566168
1ruk|Petar Marković|at|B|62|643749516264
1jyv|Christoph Nicht|at|A|61|606257616061
1omw|Ismaël Guerti|ma|GF|58|594857604351
1u0a|Souleyman Mandey|at|GELF|56|545353574864
>xfk|Celta Vigo B|es2
1s7g|Hugo Burcio|es|EFB|67|634860626570
5e41|Joel López|es|C|66|745060646163
5y96|Coke Carrillo|es|A|66|656562656564
1rjb|Ángel Arcos|es|JCH|65|775961673857
1uwp|Anxo Rodríguez|es|B|65|644650546567
1uwv|Óscar Marcos|es|HGJ|65|776160663555
1ux0|Bernard Sarpong Somuah|gh|LH|65|776359663358
1i7k|Jan Oliveras|es|CH|64|714660635960
1szy|Andrés Antañón|es|FGE|64|656263626157
1lte|Hugo Cuenca|py|KGI|61|665462644759
>xfl|FC Corvinul 1921 Hunedoara|ro
1uly|Alexandru Neacșa|ro|FE|67|646168685763
1um0|Nicolae Pîrvulescu|ro|HJ|66|726461695161
5kgr|Renato Espinosa|pe|L|66|646647642159
5rvl|Sérgio Ribeiro|pt|FGIE|66|676367655362
1ulu|Antoniu Manolache|ro|BCE|65|685055606566
5x5v|Andrej Fábry|sk|GLFE|65|736365683961
1lld|Flavius Iacob|ro|DI|64|764760585964
1ulw|Ion Cărăruș|md|EF|64|645461616367
1v8l|Ángel Gillard|ar|LI|64|756357662864
5ixg|Denis Hrezdac|ro|EF|64|674954606267
5ixn|Florin Ilie|ro|B|64|604049486374
5pv6|Mihajlo Ivančević|rs|B|64|493452406274
1oyh|Codruț Sandu|ro|A|63|646160626462
1ri7|Mohammad Abualnadi|jo|BC|63|543256566462
1v6r|Adrian Frănculescu|ro|A|63|646165656462
1ulz|Gideon Goodlad|ng|GF|62|705761655158
5etg|Ronaldo Deaconu|ro|GFE|61|626062625159
5rvr|Mario Bratu|ro|IHKJ|61|785658622844
5sm8|Emmanuel Yeboah|gh|LKI|61|845653613778
1um1|Muhammed Hayatu|ng|JH|59|715253632551
5bvo|Filip Ilie|ro|L|57|725542582152
1ult|Fabio Blaga|ro|A|55|565154575653
1vnd|Denis Mihai Zanc|ro|FG|54|684752574556
1w0a|Emmanuel Okoro|ng|L|53|745239512456
>xfm|FC Vaduz|ch
42ne|Dejan Sorgić|ch|L|67|586962694164
4f55|Nicolas Hasler|li|DFE|66|695262676070
4hma|Denis Simani|al|B|65|465549496377
5iad|Dejan Đokić|ch|LIK|65|676552632159
45fl|Benjamin Büchel|li|A|64|636362666365
5ifz|Julian Stark|de|FBE|64|635762666167
590y|Dominik Schwizer|ch|HJ|63|725859635259
5e7d|Niklas Lang|de|B|63|702340526363
1niw|Juan Cabrera|uy|GHF|62|646460624253
1mba|Mattia Walker|ch|EF|60|654055585762
1ni0|Ranjan Neelakandan|ch|LJ|60|706046592355
1rvd|Lado Akhalaia|md|L|60|665947592364
58ca|Leon Schaffran|de|A|60|626159596256
5eo7|Luca Mack|de|EFB|60|542954496063
5hu9|Stephan Seiler|ch|EFH|59|705056625458
5i2q|Liridon Berisha|ch|BC|59|663655485767
1udj|Marcel Monsberger|at|L|58|635839532864
5j2t|Miloš Ćoćić|de|GIF|58|704956613348
1mdq|Daniel Kasper|de|L|57|665742542759
5nfs|Malik Sawadogo|ch|CH|57|742950625043
5wyx|Mischa Eberhard|ch|FE|57|664454615047
1udo|Mats Hammerich|ch|EF|56|654052485165
1iro|Mischa Beeli|ch|B|55|542534435564
1vgs|Luca Celentano|ch|B|54|553438435455
1o8g|Lutfi Dalipi|ch|GKFI|52|553852524342
1udq|Nico Föllmi|ch|A|52|525651495250
1udn|Oehri Tim-Tiado|li|A|51|505648495046
>xfn|Waterford|ie
45sy|Kevin Long|ie|B|67|333550546771
3xtr|Pádraig Amond|ie|L|63|326652613472
5m2c|Conan Noonan|ie|GIFK|62|625762645044
5mnv|Tommy Lonergan|ie|LG|60|615948602164
5mye|Evan McLaughlin|gb-nir|GFE|60|715058605454
5o31|Benny Couto|pt|CH|59|715058585355
5uf5|Noah Mawene|gb-eng|FEG|59|655456625559
1sey|Jørgen Voilås|no|KI|58|695650602862
5v2u|Stephen McMullan|gb-nir|A|58|605556616056
1iwc|Dean McMenamy|ie|FGE|57|615254585448
53l2|John Mahon|ie|B|57|513345485666
587a|Trae Coyle|gb-eng|HJIC|57|735154582157
5k0y|Hayden Cann|gb-eng|B|57|402449475664
5lap|Luke Heeney|ie|DFE|57|555054575365
5u6p|Sam Glenfield|gb-nir|FE|57|615551605758
1mks|Arlo Doherty|ie|A|55|565755575655
1uq4|Goforth Amedu|ng|B|55|632532435366
1vct|Blair McKenzie|gb-sct|B|54|443436435561
53iv|Jordan Houston|gb-sct|D|54|582643494857
5wjx|Jordan Faria|ca|IDK|54|665249562842
1nvi|Sean Keane|ie|BE|53|512940405361
5zxs|Will Johnson|gb-eng|DI|53|682438405165
1nt1|Noah O'Brien|ie|BD|52|602631315163
1nzw|Bobby Keohan|ie|L|48|704835481744
>xfo|Macarthur FC|au
4kkg|Connor Pain|au|HJ|67|856063655968
56t8|Kosta Grozos|au|EBF|65|685362626375
5kmc|Callum Talbot|au|DCIH|64|814560635569
5y4y|Nathan Paull|au|BC|64|723449536179
4tnh|Liam Rose|au|EFB|63|714756615871
4w2n|Jonathan Aspropotamitis|au|B|62|702947515975
5nrc|Bernardo Oliveira|au|HIJK|62|825554663451
1lw9|Ben Gibson|au|L|59|775348552760
5y3l|Jing Reec|au|L|59|815848583265
5yop|Harry Politidis|au|CHJ|59|734453605162
1iwp|Luke Vickery|au|IHGK|57|715552572854
1lpf|Dean Bosnjak|au|ILHK|57|745549563360
5ls7|Kai Kennedy|gb-sct|HIJK|57|815347662835
5xm5|Alex Robinson|au|A|56|555457575553
1ku3|Oliver Randazzo|au|FE|54|664952564354
1rck|Sebastian Krslovic|au|B|54|582628375469
1r6o|Will McKay|au|D|53|633544514956
1r9b|Zane Helweh|au|HJ|53|675046562350
>xfp|Mumbai City FC|in
4lq8|Jorge Pereyra Díaz|ar|LJGH|67|766463654262
4mvl|Joni Kauko|fi|FGE|67|526362656280
4w5r|Jorge Ortíz|es|LIHG|64|866562663962
5k3w|Akash Mishra|in|CHJ|61|734052565472
5bl6|Brandon Fernandes|in|GFE|58|744560623657
5blx|TP Rehenesh|in|A|58|565856605658
5ken|Vikram Singh|in|IHKJ|56|785349542450
5g24|Hmingthanmawia Ralte|in|DBCE|54|532738365571
5v8t|Gyamar Nikum|in|IFGK|54|605152574648
5xg5|Nathan Rodrigues|in|CJEH|54|592942485161
5bld|Sahil Panwar|in|CBE|53|553742445271
1itx|Amandeep Bhan|in|CB|52|532436495255
1r8u|Dhruv Alva|in|D|52|592332455149
1k5a|Noufal Puthenveettil|in|HJ|50|664745482740
1kdj|Muhammad Ajsal|in|L|49|584940532049
1qrl|Lalnuntluanga Bawitlung|in|FE|49|633750473844
5v8a|Ahan Prakash|in|A|49|464552534651
5xg6|Franklin Nazareth|in|EFG|49|453245484653
1qsj|Zothanpuia Zothanpuia|in|FE|48|614149543639
5y0f|Bijay Chhetri|in|B|48|322128304667
>xfq|SC Austria|at
4mvv|Danilo|br|CHJ|67|615962706766
5nq3|Sacha Delaye|fr|FGE|67|665866695952
4sr6|Domenik Schierl|at|A|66|656665666567
50mm|Albin Gashi|at|HGJF|66|696764655264
5ick|Lenn Jastremski|de|LG|66|636553633065
52cy|Fabian Gmeiner|at|DI|65|714357616260
5qmh|Robin Voisine|fr|B|65|563946486563
5rwn|Pius Grabher|at|EF|65|615459636362
1uia|Seydou Diarra|ml|IK|64|746159653147
4a56|Matthias Maak|at|B|64|363949466375
5r4b|Niklas Pertlwieser|at|B|64|663350476565
5xca|Lukas Ibertsberger|at|CHJ|64|704661596257
1po0|Dominik Weixelbraun|at|HCID|63|805761625055
1ui7|Haris Ismailcebioglu|at|HGJF|62|655761634351
5szj|Dion Kacuri|ch|FE|61|695359654763
1p8r|Emmanuel Chukwu|ng|B|60|562439396066
1p8s|Precious Benjamin|ng|L|60|576047592653
1l5q|Phillip Böhm|de|A|59|615853616157
1uni|Lord Afrifa|gh|GFE|59|695359605254
1sgb|Antonio Verinac|de|L|58|525839522365
1unk|Melih Akbulut|at|LIK|56|715552582549
1ui2|Frederic Flatz|at|A|55|535657575353
1unj|Novak Rajic|at|B|53|673142435355
>xfr|Well. Phoenix|au
4pa8|Alex Rufer|nz|FE|67|656166656377
4ycb|James McGarry|nz|CHJ|64|825758675575
4qfq|Bill Tuiloma|nz|BD|63|585365576167
4qup|Kazuki Nagasawa|jp|FGHE|63|686062645365
54wa|Rafael Durán|mx|HLIJ|62|696155612557
5vgn|Isaac Hughes|nz|B|62|593949516271
1lyg|Corban Piper|nz|LDBF|61|745953505487
5pd3|Henry Gray|nz|A|60|625757606257
5xbh|Lukas Kelly-Heald|nz|BCH|59|614151535772
5zfl|Matt Sheridan|nz|BDFI|58|753753525472
5xzg|Fin Roa Conchie|nz|FG|57|674657575171
1n45|Xuan Loke|nz|DCI|56|764448554856
5zae|Alby Kelly-Heald|nz|A|56|615257546154
1m80|Nathan Walker|nz|HKLJ|55|804747563657
1ohm|Eamonn McCarron|nz|A|54|575368525746
1r99|Anaru Cassidy|nz|EF|53|594249544955
1m83|Jayden Smith|nz|B|52|532436365065
>xfs|Gwangju FC|kr
4r3z|Kim Gyeong Min|kr|A|67|666665676668
4gjj|Ju Se Jong|kr|FEB|66|405470615667
1j27|Moon Min Seo|kr|FHEJ|65|706061645276
4y7w|Adriel Ba Loua|ci|IHK|65|916159652749
4r47|Choi Kyoung Rok|kr|FGL|64|656466674764
4r5z|Shin Chang Moo|kr|ILHK|64|696359674462
5muw|John Iredale|au|L|64|756448632175
1i56|!João Pedro|br|CE|63|672755556264
4gjt|Ahn Young Kyu|kr|B|63|553141566272
4qgq|Hólmbert Aron Friðjónsson|is|L|63|546549553472
4zwq|Kim Jong Seok|kr|FGE|63|706159644759
1j4u|Ri Yong Jik|kp|EFB|62|515153566068
5000|Lee Min Gi|kr|CHEJ|62|773555635763
5437|Ha Seung Un|kr|DJHI|62|715849635566
5w2f|Jung Ji Hoon|kr|HIJK|62|825350652256
1j26|Ahn Hyeok Ju|kr|HIJK|61|574355633565
5pnx|Yu Je Ho|kr|FE|61|544857615161
52xt|Park Won Jae|kr|CDI|60|704145605856
4cma|Min Sang Gi|kr|B|59|584149515865
5h6p|Kwon Seong Yoon|kr|DHCI|59|745051625050
5j1l|Teun van Grunsven|nl|B|59|513342405867
1ss8|Kim Yong Hyeok|kr|BE|58|592429365768
5vfr|Jang Seok Hwan|kr|CB|58|683044575552
1ss9|Kong Bae Hyeon|kr|B|57|612233345567
1nk9|Kang Hui su|kr|FE|55|654450584551
5b4y|Lim Seung Kyum|kr|B|55|452435435657
1ncn|Bae Jin Woo|kr|DC|54|742733514876
1lk7|Kim Yun Ho|kr|L|53|514937442361
1nk8|Kim Dong Hwa|kr|A|52|545048535450
1nkv|Hong Yong Jun|kr|IK|52|674050503548
1toz|Park Sung Hyun|kr|FE|52|614150534249
1ssc|Lee Yoon Sung|kr|A|51|504956595047
1ssa|Jeong Kyu Min|kr|FE|49|634251513742
1ssb|Oh Ha Jong|kr|KDI|49|705141512336
>xft|FC Hansa Rostock|de3
4slc|Marco Schuster|de|EF|67|585861656474
59me|Florian Carstens|de|B|67|522743436678
5a4w|Leon Dajaku|de|IHLK|67|796162682264
5ayf|Luca Unbehaun|de|A|67|656169716568
5dqq|Emil Holten|dk|L|67|586753602574
4jhv|Andreas Voglsammer|de|LG|66|726561664375
586t|Kenan Fatkic|si|FE|66|626365666370
58ct|Maximilian Krauß|de|IKJH|66|836355703061
598k|Ahmet Gürleyen|de|B|66|703743416386
5ui0|Florian Bohnert|lu|DCIH|66|794053596170
5enb|Niklas Kölle|de|HC|65|824756635972
5me1|Jonas Dirkner|de|FE|65|565562666462
5mnf|Franz Pfanne|de|B|65|544748556477
5sf3|Benno Dietze|de|FGE|65|695256696275
5pbx|Lukas Wallner|at|B|64|682947526267
5x7j|Paul Stock|de|GLF|64|636263645471
1pom|Peter Kiedl|at|L|63|596148542867
1p9l|David Hummel|de|L|62|686053642469
1v4j|Ouassim Karada|de|DCK|62|664048616065
1v4l|Yannick Michaelis|de|KJI|62|735459652568
4jg3|Philipp Klewin|de|A|62|616060626163
5vzf|Yannic Stein|de|A|62|636058626362
5wcr|Dario Ndubuisi Gebuhr|de|B|62|612939416469
1v4k|Bernie Lennemann|de|JLH|61|795655632369
5vbx|Leon Reichardt|de|BCE|61|583852556360
5x7u|Milosz Brzozowski|pl|HCJ|59|684557585760
1mls|Fiete Bock|de|KJI|58|704955612736
1v4i|Erik Maurer|de|A|58|595757595958
>xfu|Peterborough|en3
4tpq|Alex Bass|gb-eng|A|67|676565676765
5oa2|Harry Leonard|gb-eng|L|66|746651653662
52cf|Thomas O'Connor|ie|BE|65|665762606372
54sy|Sam Hughes|gb-eng|B|65|504149496476
5h1c|Matthew Garbett|nz|GFIE|65|676162665265
4qqn|Liam Kelly|ie|FE|64|685964675548
5vsa|David Okagbue|ie|B|64|722646526277
5yjc|Ben Woods|gb-eng|FECH|64|686263636168
1jiw|James Dornelly|gb-eng|DI|63|753657595759
5ev7|Rio Adebisi|gb-eng|CH|63|784453625766
5p45|Evan Weir|ie|BCH|63|675361586075
5sf5|Brandon Khela|gb-eng|FE|63|785560636075
1irs|Harley Mills|gb-eng|C|62|685262595567
1j5x|Harrison Jones|gb-eng|GF|62|675660643642
1n33|Ethan Williams|gb-eng|HGJF|62|805756643259
1ofh|Declan Frith|gb-eng|IHKJ|62|796059632243
5dwv|Klaidi Lolos|gr|GLIF|62|695955645169
5hvb|Carl Johnston|gb-nir|CD|62|724855615766
5o85|Chris Conn-Clarke|gb-nir|GHLF|62|726259634059
1jly|Donay O'Brien-Brady|gb-eng|EGF|61|775258625760
5jk3|Owura Edwards|gb-eng|HJ|61|895453624043
5we5|George Nevett|gb-wls|B|61|652747526167
1lmf|Vernon Masara|gb-eng|LHIJ|59|705947592257
1urm|Collin Andeng-Ndi|it|A|59|595656595956
1m3n|David Kamara|gb-eng|LHJ|58|755643561862
1of2|Bolu Shofowoke|gb-eng|LIK|56|895446592039
1of3|Lucca Mendonça|br|BEF|56|603145485564
1sec|Patryk Sykut|ua|GFE|56|685153614149
1ohu|Bastian Smith|gb-eng|A|55|555454555553
>xfv|Chesterfield|en4
507x|Josh Koroma|sl|IHLK|67|816461683961
4uik|Liam Mandeville|gb-eng|IGDK|65|735863625161
3q07|Kyle McFadzean|gb-eng|B|64|313745446471
4y5e|Jack Simpson|gb-eng|BC|64|503751556368
51lf|Tom Pearce|gb-eng|CH|64|665462586166
55n9|Zach Hemming|gb-eng|A|64|646261636463
59gb|Ryan Stirk|gb-wls|EF|64|715058606072
5a31|Dilan Markanday|gb-eng|IK|64|756158682452
1p6c|Lee Bonis|gb-nir|L|63|736247612768
4fd4|Tom Naylor|gb-eng|EF|63|505559556272
55dk|Remeao Hutton|gb-eng|DI|63|844558615471
562w|George McEachran|gb-eng|EF|63|604862655853
57pr|Lewis Gordon|gb-sct|CH|63|814254605556
5dj0|Ruel Sotiriou|cy|LGHF|63|826356662262
45sa|Will Grigg|gb-nir|L|62|506449623260
4ugm|Chey Dunkley|gb-eng|B|62|453640496274
5o6m|Alfie Pond|gb-eng|B|62|642133416270
4ko0|Ryan Boot|gb-eng|A|61|626057616262
5qcb|Dylan Duffy|ie|HJ|60|725253604458
1ne1|Will Dickson|gb-eng|L|59|615945592154
1upq|Junior Eccleston|gb-eng|BDI|59|683446495869
1vbl|Danni Anisjko|lv|HJ|59|785550623154
1o9v|Luke Butterfield|gb-sct|EF|58|644253545661
1q3d|Malik Owolabi-Belewu|ca|CB|58|703547485765
1vu4|James Sissons|mt|A|54|545352555452
1vu2|Alex Whitney|gb-eng|B|53|632434395264
1mu9|Gunner Elliott|mt|L|52|695239502456
1jvz|Connor Cook|gb-eng|FE|50|674050514350
>xfw|TSG Hoffenheim II|de3
546c|Klaus Gjasula|al|EF|67|345655536780
1oj1|Valentin Lässig|de|BE|65|623957536569
1v5b|Yasin Zor|de|GF|64|596162653452
1p1a|Ben Opoku Labes|de|L|63|646446592969
1lgg|Florian Micheler|at|FGE|62|535264684854
1oj2|Diren Dağdeviren|tr|EF|62|684855615959
5znl|Nader Jindaoui|de|KI|62|735258702348
1p18|Denis Donkor|de|KI|60|725352643050
1j05|Tim Müller|de|CH|59|673751635655
1p19|Tiago Poller|de|GFE|59|645357644042
1rmb|Jykese Fields|de|L|59|715836612554
5ar5|Tobias Trautner|de|A|59|605554636060
1ldf|Konstantin Aleksa|at|L|58|865944581946
1n8p|Tim Philipp|de|A|58|585760605856
1smi|Oskar Hencke|de|IK|58|664954603151
1w84|Maximilian Theuer|de|CH|58|644352574957
1lgh|Lars Strobl|de|DB|57|553038446067
1p8l|Alex Honajzer|cz|JKH|57|555153603456
1p8q|Blessing Makanda|ao|KLI|56|615447582661
1s8o|Zain Biazid|de|JH|56|634949602643
1sir|Kryštof Čížek|cz|EF|56|624148525353
1v5c|Timo Hildmann|de|D|56|643042475456
1v5g|Nico Biedermann|ge|A|56|616059536153
1rfa|Maxime Ndong Penda|de|B|55|592740335758
1v5a|Santino Pistrol|at|B|55|572839345662
1v5d|Lion Wagenbach|de|KI|55|655250573046
1v5e|Matthew Moore|ie|EF|55|594148545153
1v5i|Nils Schlosser|de|A|55|595555525950
>xfx|Viktoria Köln|de3
56vb|David Otto|de|GL|67|706760673869
5xkf|Tim Kloss|de|EFB|66|695057596769
5178|Taylan Duman|de|FGE|65|506767695463
54dv|Christoph Greger|de|B|65|532839406574
5kcb|Lucas Wolf|de|FGE|65|745263715942
5mvv|Arne Schulz|de|A|65|645960756460
5t3m|Pascal Fallmann|at|DIK|65|732655626060
5x67|Tobias Eisenhuth|de|EFB|65|574762596571
52mb|Kilian Jakob|de|HCI|64|784760635766
5nzw|Meiko Sponsel|de|BDIE|64|674356566273
1i71|Niklas Castelle|de|LGHJ|63|746348682655
1p7e|Yannick Tonye|de|IHGD|63|834956633660
5krf|Verthomy Schilo Boboy|de|B|63|662641516171
1pzu|Noah Maboulou|cg|L|62|666145573466
1vgi|Jason Amann|de|EF|62|673853576170
5qu8|Eric Gueye|de|HJ|62|735455653841
1sl7|Jakob Sachse|de|L|61|716047584067
1mnz|Niklas Swider|de|EF|60|415558605961
5seh|Alexander Prokopenko|de|HJ|60|665255592446
5ss7|Niklas Jahn|de|EF|60|643957635844
1j9p|Marco Pledl|de|IDGK|59|705255594144
1kea|Raphael Ott|de|LJ|58|735653612248
1mv8|Samuele Carella|de|EF|57|664848535755
1rjo|Felix Albers|de|D|57|692743495353
1mya|Diego Perri|de|KI|56|725151603243
1r1g|David Wyciok|de|A|56|565555625653
1l2x|Oskar Hill|de|A|55|565248605650
>xfy|Sepsi OSK|ro
58o4|Gustavo Cascardo|br|DI|67|824556666260
5bff|David Lazar|ro|A|67|696260696969
5vc0|Funsho Bamgboye|ng|IHKJ|67|866459693569
4s6n|Dimitri Oberlin|ch|LKJG|65|846458673562
5md1|Nicolae Păun|ro|EF|65|634659606267
1opc|Daniel Vîrtej|ro|BE|64|644454566368
1uza|Carl Davordzie|gh|L|64|756458653058
4sca|Bogdan Vătăjelu|ro|CDHI|64|776163675967
4t89|Boris Cmiljanić|me|L|64|626150612860
4z3z|Aboubakar Keita|ci|EF|64|685557646171
52ht|Lindsay Rose|mu|B|64|604153576373
5es2|Moses Mawa|no|L|64|826153643076
5t0x|Doru Andrei|ro|HFJG|64|806361643461
5bbe|Alin Dobrosavlevici|ro|B|63|522739406270
5wvf|Bogdan Oteliță|ro|DCI|63|833051535854
5i51|Setigui Karamoko|fr|B|62|653145526071
5i6a|Victor Daguin|fr|FBE|62|635561606365
5smf|Fábio Vianna|pt|CH|62|705360615756
1k4v|Szilárd Gyenge|ro|A|61|616260606156
5ylb|Robert Silaghi|ro|IHFK|61|735456634162
1mso|Giovani Ghimfuș|ro|GLF|60|735955633254
1opf|Nacho Heras|es|L|60|656049592457
1jru|Hunor Batzula|ro|FHE|59|644858575653
1mky|Raul Cîmpean|ro|FIE|57|685558595257
1w0g|Matyas Bartha|ro|A|54|595450585946
1vdk|Petru Pacurar|ro|B|51|593134385257
5t8n|Ákos Nistor|ro|FE|51|714451544751
>xfz|Sandefjord|no
58x6|Evangelos Patoulidis|be|IK|67|746364683447
5nxl|Vetle Walle Egeli|no|CDHI|67|614862666462
5oc1|Elias Hadaya|sy|A|67|696365646966
5vei|Jakob Maslø Dunsby|no|HIJK|67|805961673064
5hhg|Sander Risan Mørk|no|EF|65|625862636368
5iq2|Fredrik Carson Pedersen|no|DF|65|732958625968
5k5m|Nikolaj Möller|se|L|65|546451603072
1hzh|Marcus Melchior|no|FE|64|525858655965
1oza|Devon Koswal|sr|B|64|603346416472
5vyu|Mathias Sauer|dk|IK|64|725958665958
5w2k|Jakob Vester|dk|FKGI|64|746261645360
5yin|Oscar Forsmo Kapskarmo|no|L|64|656348582870
1lph|Edvard Sundbø Pettersen|no|EF|63|645056595964
55el|Tobias Børkeeiet|no|EBF|63|445057576272
56os|Xander Lambrix|be|B|63|623850566168
5r3l|Filip Loftesnes-Bjune|no|D|62|684356595758
5wkk|Rasmus Holten|no|B|62|543447516067
1j15|Martin Hellan|no|D|61|623352585857
1o88|Bendik Berntsen|no|IHKJ|61|705354623154
5tdl|Sebastian Holm Mathisen|no|LG|60|675952582654
5w6w|Alf Lukas Grønneberg|no|A|58|595656605957
1o89|Jakob Swift|no|GF|56|775250554258
1t7y|Foster Apetorgbor|gh|KI|55|735249542136
1tbs|Gustav Højbjerg|dk|C|55|612833535364
5qkx|Håkon Krogelien|no|B|55|572337515562
5z1n|Daniel Johan Skaarud|no|JKHI|54|685141582449
>xg0|Barnsley|en3
59t0|Luca Connell|ie|EF|67|645767646169
5y5p|Clayton Taylor|au|HGJF|67|836258693664
1ozc|Tyrese Noslin|cw|ID|66|785559666169
5tjc|Reyes Cleary|gb-eng|HJ|66|766263663370
54t5|Josh Earl|gb-eng|BC|65|704556576474
5uam|Patrick Kelly|gb-nir|FGE|65|695463675869
50qq|Corey O'Keeffe|ie|DI|64|785561635674
5o9q|Georgie Gent|gb-eng|CH|64|834858645655
5y4s|Jack Shepherd|gb-eng|BC|64|583342466375
1i9b|Jonathan Bland|gb-wls|EFDI|63|604957616170
4f0p|Cameron McGeehan|gb-nir|GFIE|63|676159645775
54kv|Kelechi Nwakali|ng|FE|63|706063666259
5o79|Cieran Slicker|gb-sct|A|63|646261626463
1iu4|Vimal Yoganathan|gb-wls|EGF|62|685458615766
5oxo|Sam Gale|gb-eng|BD|62|643544466272
5yyy|Makenzie Kirk|gb-nir|LGIK|62|746248612459
1lp3|Amani Richards|gb-eng|ILKG|61|805556612649
5nzj|Kacper Łopata|pl|B|61|572843396170
1qbj|Leo Farrell|gb-eng|L|59|645846553565
5u7y|Fábio Jaló|pt|LIGK|59|765847632554
1uvi|Isaac Smith|gb-eng|B|58|652638435765
5z85|Kieren Flavell|gb-eng|A|58|595756585957
1w99|Arley Kay|gb-eng|DC|57|664448545458
1j8b|Rogan Ravenhill|gb-eng|A|56|535754545357
1oho|Luke Alker|gb-eng|LHJ|55|665448571849
1w97|Calum Hudson|gb-eng|B|54|572336415361
>xg1|FC Sochaux-Montbéliard|fr2
5e93|Saad Agouzoul|ma|B|67|393953516870
5i86|Victor Lobry|fr|FGE|67|746368685468
1pu0|Mathis Clairicia|fr|L|66|686451622976
5758|Benjamin Gomel|fr|HIGJ|66|686161674560
5ui1|Kapit Djoco|fr|LG|66|626457652765
46pd|Mathieu Peybernès|fr|B|65|423549496571
53oo|Julien Masson|fr|EFG|65|645358616272
5kd0|Alexandre Pierre|ht|A|65|666461686664
5prr|Arthur Vitelli|fr|B|64|542643406569
4set|Bendjaloud Youssouf|km|DI|63|715457595768
4yis|Jonathan Mexique|fr|FE|63|654960635865
5sju|Dylan Tavares|cv|CHJ|63|724352625959
4e05|Mehdi Jeannin|dz|A|62|606262616063
5agw|Boubacar Fofana|fr|LHJG|62|816055682956
5nmn|Samy Baghdadi|fr|LG|62|656258602259
5tme|Landry Nomel|fr|HIJ|62|716154632658
1loj|Dalangunypole Gomis|fr|BC|61|593250496262
1uby|Élie N'Gatta|ci|DB|61|713249556064
1uc0|Honoré Bayanginisa|cd|EF|60|644555615656
5tov|Julien Vetro|fr|IKL|60|735554622252
1v4t|Ethan Cortes|fr|IGK|59|755654583048
1wab|Mohamed Touré|gn|BC|58|592842446160
1v51|Matthis Schübler-Lecart|fr|A|57|545659625457
1v52|Victor Monthieu|fr|HILJ|57|805649572939
>xg2|Chennaiyin FC|in
5eig|Saúl Crespo|es|FEBG|67|436367646376
481y|Nuno Reis|pt|BD|65|404558586472
54nw|Madih Talal|fr|GLF|65|555964685163
5tss|Brison Fernandes|in|HFJE|64|635761634159
5bl0|Mohammad Nawaz|in|A|61|605960646059
5y0g|Irfan Yadwad|in|HLIJ|61|405360612059
1r7k|Nikola Stojanović|rs|FEG|56|584959574661
5nze|Pachuau Laldinpuia|in|BCDE|56|353637415766
5sth|Bryce Brian Miranda|in|HJ|56|785050574261
5t43|Ayush Chhetri|in|EF|56|514450555160
1ire|Dippendu Biswas|in|BD|55|483443445551
5bid|Vignesh Dakshinamurthy|in|CHJ|55|663846505154
5blr|Farukh Choudhary|in|HFIJ|55|744651553958
5k42|Glan Martins|in|EF|55|564650535167
5ji4|Samik Mitra|in|A|54|545252545453
5s2v|Jiteshwor Singh|in|EF|54|323748555048
5frw|Kingslee Fernandes|in|FEH|53|564248584749
5kfo|Namgyal Bhutia|in|DICK|53|724548494951
1sgj|Klusner Pereira|in|C|51|592828435549
5bjr|Ankit Mukherjee|in|DCIH|51|683438434761
1kdc|Muhammed Saheef|in|CBDE|50|562733464856
5ows|Devansh Dabas|in|A|50|505052495051
5y5l|Maheson Singh|in|FHIE|50|534045544850
1sw4|Vivek S|in|KLI|48|545138532250
>xg3|AC Horsens|dk
5i30|Kristian Kirkegaard|dk|HFJG|67|736563683860
433k|Victor Pálsson|is|BDE|66|515156576474
5n0d|Kelvin Ehibhatiomhan|gb-eng|LHJ|65|716655643468
1uj3|Adrian Justinussen|fo|LGH|64|666659643760
46qk|Matej Delač|hr|A|64|676463656765
5h3p|Ole Martin Kolskogen|no|B|64|694151566368
1uj5|Karlo Lusavec|hr|EF|63|684854596062
53l6|Sebastian Hausner|dk|B|63|683549586171
554m|Frederik Brandhof|dk|FIEK|63|665960646272
565x|Andreas Bruus|dk|DI|63|775359615765
5i5a|Christian Vestergaard|dk|B|63|603445556270
1uj2|Adam Herdonsson|se|EF|62|654956606062
1uj6|Julius Madsen|dk|GHFJ|62|805658635158
1uj7|Ivan Miličević|ba|CH|62|755558615558
5698|Dennis Smarsch|de|A|62|646265626461
5v1z|Seniko Doua|ci|DI|62|844750635766
1uj8|Abdul Moro|gh|EF|61|664755595961
1uj9|Yamirou Ouorou|bj|IHKJ|61|775853632558
5v4r|Alagie Saine|gm|BC|61|744852595965
5vgy|Jimi Tauriainen|fi|FE|61|675860635562
1uj4|Mikkel Kupijbida|dk|B|60|653847555963
1jkz|Fallou Sene|sn|L|58|545841542365
1uj0|John Batigi|gh|HLJ|57|765450592550
1v6j|Julius Körkkö|fi|L|57|725541552259
5iei|Anders Hoff|dk|A|57|595759575957
1uj1|Abdoulaye Gouba|ml|EF|56|664048555462
1vmy|Oscar Mandrup|dk|L|53|645238492247
>xg4|Aalesunds FK|no
5jcj|Elias Hagen|no|FE|67|655666666163
5w5g|Uba Charles|ng|DICK|66|845059645974
1sfm|Mathias Christensen|dk|FIE|65|635562646067
1sfo|Kristoffer Nessø|no|DCI|65|723956626160
1sfq|Kristian Lonebu|no|LG|65|716456642268
5szu|Aleksander Kjelsen|no|B|64|683448586468
1kmj|Ivan Djantou|cm|L|63|746141592582
4x99|Mathias Kristensen|dk|KI|63|775959644362
51sw|Philip Aukland|no|B|63|542643566366
1sfp|Paul Ngongo|dk|L|62|546343612166
1sfu|Endre Osenbroch|no|HFLJ|61|635658623547
5byd|Jakob Nyland Ørsahl|no|C|61|703250595463
5qoe|Tor Erik Larsen|no|A|61|636162616361
5w5n|Simen Vatne Haram|no|B|61|633145576255
1kaq|Luca Podlech|de|A|60|525852645260
1ry6|Emil Engqvist|se|B|60|552740555870
1sfs|Ólafur Guðmundsson|is|B|60|563237566167
1sfv|Davíð Jóhannsson|is|GFL|60|625759614155
5yek|Håkon Butli Hammer|no|EF|60|614657575861
1sft|Marius Andresen|no|DIK|59|653644535759
1t7v|Marcus Reed|no|L|59|585950592055
5t65|Ulrik Syversen|no|B|59|543846565958
5wkj|Elias Myrlid|no|L|59|665946582660
1sfn|Janus Seehusen|dk|EF|57|534051565657
>xg5|Halmstads BK|se
5ldq|Rocco Ascone|fr|FLE|67|685465706157
5hto|André Boman|se|DIK|66|844957665972
5svy|Omar Faraj|ps|L|66|726348672380
4doc|Joel Allansson|se|FE|65|385068675466
51q4|Rami Kaib|tn|CHJ|65|784664625671
56vs|Tim Rönning|se|A|65|646565656464
5sqv|Ajdin Zeljković|se|JLHG|65|756560653164
1tok|Erko Tõugjas|ee|B|64|503842476473
5qvw|Hussein Carneil|se|HFIJ|64|725559662452
1nb0|Filip Schyberg|se|B|63|523244506169
1nbe|Ludvig Arvidsson|se|KJIH|63|685760642657
4jwh|Pascal Gregor|dk|B|63|463951586272
5kly|Gabriel Wallentin|se|B|63|562542486369
5pc1|Niilo Mäenpää|fi|JFHE|63|725662625669
4dk1|Tom Trybull|de|EF|62|454659596157
5mv3|Aleksander Damnjanovic Nilsson|se|FE|62|655357615562
1o03|Marvin Illary|ci|LIHK|61|826048611762
1op5|Malte Persson|se|L|61|845850582762
5g85|Joel Nilsson|se|DIK|61|675759595863
1omj|Oliver Kapsimalis|se|HICD|60|655456613346
1qp8|Vincent Johansson|se|GF|57|695351554050
>xg6|SG Sonnenhof Großaspach|de3
5p97|Tim Rossmann|de|HJ|67|905956704062
4mn4|Maximilian Reule|de|A|65|676258686761
54y3|Fabian Eisele|de|L|65|656844632761
1uki|Volkan Celiktas|de|EBF|64|626055626171
1uks|Loris Maier|de|KIJ|64|776160642858
1ukm|Marius Kunde|de|FHE|63|665262665760
1ukr|Arbnor Nuraj|de|B|63|622342536070
5a2g|Antonis Aidonis|de|BD|63|553142496366
1ukn|Niklas Pollex|de|IGKF|62|686259633766
1ukp|Luca Molinari|de|CH|62|735056605765
1ukj|Christian Mistl|de|EF|61|664756635860
1ukk|Elias Rahn|de|DI|61|625159625756
1uko|Leon Maier|de|DBC|61|674853575961
1p9f|Marlon Faß|de|L|60|605943532961
1ukq|Benedikt Landwehr|de|CD|60|673949585757
1uku|Lukas Stoppel|de|JGKH|60|695657613547
1ulc|Marius Uhl|de|B|60|642741426257
1ukh|Brooklyn Schwarz|de|B|58|622440415860
1ukt|Tim Schulz|de|A|58|615756616155
1p6h|Deli Hajdini|xk|JKH|57|684849642635
1uu8|Robin Dittrich|de|A|57|585554605856
1ukw|Leon Schürer|de|L|56|575743572045
1uu7|Mark Gashi|xk|C|56|603951545354
1vix|Lorenz Ender|de|IK|56|695148592544
1uu5|Noah Santiago Lorch|de|FE|54|655150574762
>xg7|Exeter City|en4
5tma|Jayden Wareham|gb-eng|L|67|736756644075
4ycj|Jack Fitzwater|gb-eng|B|65|623749526472
4zvf|Reece Cole|gb-eng|GF|65|696565675869
5nml|Ed Turns|gb-wls|BD|64|563145526372
55nf|Jake Doyle-Hayes|ie|FE|63|655863655961
5wzz|Vincent Harper|ke|CH|63|904553645672
58tn|Taylor Perry|gb-eng|FGE|62|685661635463
5o2m|Sonny Cox|gb-eng|LGF|62|765947632763
54sw|Josh Gordon|gb-eng|LIHK|61|775950614675
57x6|Harry Kite|gb-eng|FE|61|685961635655
5jsv|Jack Bycroft|gb-eng|A|61|625858616260
5tfq|Luca Woodhouse|gb-eng|BC|61|674353556069
5u57|Ed James|gb-wls|B|61|532743496166
1npr|Andrew Oluwabori|ng|LG|60|785953592656
1qrd|Lakyle Samuel|gb-eng|D|60|744554605556
4erc|Gwion Edwards|gb-wls|HIJ|60|815555624948
1l84|Charlie Cummins|ie|FE|59|645258595564
1li5|Liam Oakes|gb-eng|FCHE|59|695158615555
5tuj|Pedro Elawar|pt|FIGK|58|745054615368
5zs2|Ethan Sutherland|gb-sct|CHJ|58|744550555361
1pwp|Kieran Wilson|gb-sct|L|56|755239512266
1pwo|George Birch|gb-eng|GIF|55|725353583838
1oht|Frankie Phillips|gb-eng|A|53|535250545350
>xg8|FC Ingolstadt 04|de3
5wri|Fredrik Carlsen|dk|GFE|67|726364675768
570v|Simon Lorenz|de|B|66|664050506583
5a0o|Jonas Scholz|de|B|66|623450456569
5jhv|Lars Lokotsch|de|L|66|706353593684
5m6v|Nishan Velupillay|au|HIJK|66|945855723557
5muu|Vinko Šapina|de|EF|66|504960606180
4xxr|Yannick Deichmann|de|DIFK|65|735961655776
56x9|Mason Toye|us|L|65|706945613062
5koe|Linus Rosenlöcher|de|C|65|764556636172
5nwd|Benjamin Kanuric|at|HFJE|65|605965675772
5wrc|Dennis Kaygin|de|GFHE|65|696565654866
1jtb|Max Plath|de|FED|64|684663625865
1kvu|Georgios Antzoulas|gr|B|64|644654576268
4vvg|Lukas Fröde|de|EFB|64|354856576180
1v6y|Obed Ugondu|ng|LJ|63|726049622757
5nj8|Markus Ponath|de|A|62|635960676358
1j07|Ognjen Drakulić|rs|L|61|606044593362
1pvt|Jasper Maljojoki|us|B|61|652847555965
55zi|Keanan Bennetts|gb-eng|CIHD|61|725660645660
5jht|Joseph Ganda|il|IHLK|61|666357633565
5mw3|Jong-min Seo|kr|GF|61|735256653955
1t7t|Tomislav Bagarić|de|BEF|60|633850495669
5yni|Elias Decker|de|EDBF|60|694155586061
1jnl|Emre Gül|tr|GF|59|715059594453
1q2v|David Klein|de|A|59|595659605958
1v6x|Sejdo Durakov|mk|KI|59|725648632541
1u3t|Noel Lakatos|hu|D|56|653244525156
1vlb|Rafael Eßlinger|de|A|55|605652606048
>xg9|St. Johnstone|sc
1kdr|Danny Schmidt|de|LGF|66|626658653761
4fdv|Jason Holt|gb-sct|FE|64|695960655954
5ie4|Cheick Diabaté|gb-eng|B|64|713042536174
4u4m|Jack Baird|gb-sct|B|63|703046506170
5hqg|Jamie Gullan|gb-sct|LJGH|63|706255612461
1kq0|Ruari Paton|ie|LG|62|735945622772
4s1v|Liam Smith|gb-sct|DBI|62|664553575767
4vta|Matty Foulds|gb-eng|CB|62|683655565770
560r|Božo Mikulić|hr|B|62|453039426072
5dki|Morgan Boyes|gb-wls|BC|62|653753606068
5k6n|Kai Fotheringham|gb-sct|IJKD|62|665957633747
1uix|Josh Fowler|gb-sct|LKJ|61|716146592958
1unn|Unax Álvarez|es|KJHI|61|716152623147
4hik|Sam Stanton|gb-sct|EFG|61|545761645658
5i2k|Logan Chalmers|gb-sct|IHKJ|61|775455622050
5owx|Toby Steward|gb-eng|A|61|606056626059
5ue9|Zach Mitchell|gb-eng|B|61|662848536068
1umx|Matty Todd|gb-sct|IHFK|60|685057583046
5erj|Reece McAlear|gb-sct|FE|60|625659605058
5f0a|Ross Sinclair|gb-sct|A|60|605856606059
5k01|Danny Finlayson|gb-nir|DBIE|60|683550555871
5yyu|Macaulay Tait|gb-sct|FE|60|665260635357
5y89|Taylor Steven|gb-sct|ILD|59|785452602247
1lsp|Craig Hepburn|gb-sct|A|57|585552565854
5lpk|Louis Lloyd|gb-wls|LKJI|57|685643561649
>xga|WSG Tirol|at
1pjw|Marco Boras|hr|B|66|604650516570
4t1r|Thomas Goiginger|at|HIJK|66|706565663559
5577|Nikolai Baden Frederiksen|dk|LGF|66|736861652363
58oa|Murat Satin|at|FE|65|736465694657
5r4d|David Kubatta|de|B|65|583243406471
51fj|Husein Balić|at|HIJK|64|856058653058
58wc|Nemanja Celić|at|EF|64|564762606470
5di4|David Gugganig|at|B|64|393648476569
5e23|Thomas Sabitzer|at|LGF|64|766160672768
5ypa|Ademola Ola-Adebomi|gb-eng|L|64|606349603568
1khl|Quincy Butler|us|IKLD|63|746057653336
4anl|Lukas Hinterseer|at|LG|62|306359624065
1uti|Marc Striednig|at|EF|61|655156546260
1m99|Salko Hamzić|at|A|60|596160615958
5t8l|Michael Olakigbe|gb-eng|IHKJ|60|755951623462
5sjr|David Jaunegg|at|BDE|59|643947575663
5xi0|Drew Murray|us|B|59|632543406060
5y2t|Alexander Eckmayr|at|A|59|586055605856
1pjx|Raphael Gschösser|at|CDHI|58|634355535546
1pk0|Michael Neuner|at|CH|58|582646425759
1ned|Mazou Bambara|bf|GF|56|635152583048
1pk2|David Falkner|at|FE|56|634553565347
1vpg|Felix Libiseller|at|A|55|565454575653
>xgb|Örgryte IS|se
1rmf|Christoffer Styffe|se|B|66|733343586669
43hu|Tobias Sana|se|JHLG|66|686364683559
57ml|Noah Christoffersson|se|L|66|816556632372
4avi|Johan Hammar|se|B|65|333846426469
56ss|Rasmus Alm|se|IKD|65|766161663857
1rmg|Daniel Paulson|se|KI|64|656261633265
1rmi|Owen Parker-Price|nz|FE|64|725861635560
1too|Benjamin Laturnus|ca|FE|64|524957636063
43hx|Mikael Dyrestam|gn|B|64|723757586176
4r8g|Anton Andreasson|se|HC|64|686262605662
5r8k|Hampus Gustafsson|se|A|64|636463666364
4vm9|Adam Andersson|se|DI|63|744558625766
5wo9|Michael Parker|gb-eng|BC|63|763247546075
1n68|William Hofvander|se|KFIG|62|746151632363
1rmh|William Svensson|se|DC|62|694650565862
1sre|Jerome Tibbling Ugwo|se|L|62|606142622164
5p8q|Charlie Vindehall|se|FE|62|665060645563
4io3|Jonathan Azulay|se|B|61|642844546063
5p8s|William Kenndal|se|EF|61|664559605864
5pgy|Sebastian Lagerlund|se|BEF|61|652542485974
1rmj|Alex Rahm|se|A|59|586057595860
1rmk|Hampus Dahlqvist|se|C|59|654651575555
1rmo|Aydarus Abukar|se|EF|59|664249536057
55ci|Mathias Nilsson|se|A|58|586061595854
1rmq|Liam Andersson|se|L|57|685549561955
1ton|Marlon Ebietomere|se|JH|57|745249572746
>xgc|Central Coast|au
49js|Trent Sainsbury|au|B|66|604655566673
3xe4|Andrew Redmayne|au|A|64|626363656263
5ioi|Lucas Mauragis|au|CHJ|64|775058635775
4kfa|Storm Roux|nz|DIEK|62|704556595774
5vap|Ali Auglah|au|IHGK|62|756154663560
5ox9|Harry Steele|au|FE|61|655356615667
5r99|Chris Donnell|au|FE|61|645455625570
1keg|Haine Eames|au|FEH|60|635360595258
5y6b|Dylan Peraić-Cullen|au|A|60|615854616156
1i27|Bailey Brandtman|au|HILJ|59|715753603969
5z6q|Oliver Lavale|au|L|59|755746563559
5fso|Kristian Popović|au|BEF|57|604754565565
5u5f|Diesel Herrington|au|BD|57|693444465568
1lkn|Arthur De Lima|au|LHIJ|55|625449573757
1lay|Jai Ajanovic|au|A|52|564951515648
1r6n|Shumba Mutokoyi|au|B|52|623138415158
>xgd|Port Vale|en4
4bvl|Onel Hernández|cu|HLIJ|66|736361683572
4st7|Cameron Humphreys|gb-eng|BFG|65|613249536572
4z3e|Jordan Gabriel|gb-eng|DIK|65|803855626066
5b6c|Kyle John|gb-eng|DB|65|764355646066
5iyv|Connor Hall|gb-eng|B|65|432743436578
5pd7|George Hall|gb-eng|IFGK|65|885359655666
4kd6|Ryan Croasdale|gb-eng|FE|64|585461656160
4r2h|Kyle Dempsey|gb-eng|FGE|64|716063656070
4thz|George Byers|gb-sct|EF|64|576160656064
5hh6|Ben Garrity|gb-eng|FGE|64|776060636274
5iwg|Liam Gordon|gy|CH|64|814754615670
5rhl|Matthew Craig|gb-sct|EF|64|563656616266
4qxn|Marko Maroši|sk|A|63|646261636462
5bg9|Jackson Smith|gb-eng|A|63|626261646262
5hw9|Jasper Moon|gb-eng|B|63|592642426472
5ijb|Lewis Montsma|nl|B|63|393448566168
4kg7|Aaron McGowan|gb-eng|BD|62|704355595972
59gj|Ben Waine|nz|LHJ|62|776154614468
5jgb|Jaheim Headley|gb-eng|CH|62|845453675367
5w72|Mo Faal|gm|L|62|735944602470
5hno|Tyreece Simpson|kn|L|61|795851584475
57zr|Max Watters|gb-eng|L|60|646050593163
5y1x|Rhys Walters|gb-eng|FE|60|675257635564
1v0f|Mason Terry|gb-eng|A|58|585756575858
1v3h|Oliver Lynch|gb-eng|L|57|705547542459
1tt3|Charlie Bussell|gb-eng|FE|53|684754554553
>xge|Northampton|en4
4cw0|Sam Hoskins|gb-eng|IHLK|66|826360665472
4kfl|Lee Evans|gb-wls|FE|66|516368636276
51j3|Elliott Moore|gb-eng|B|66|323046486580
4gn0|Jon Guthrie|gb-eng|B|65|414051506380
4xaj|Conor McCarthy|ie|B|64|532852516374
5dzw|Tyrese Fornah|sl|FG|64|615762656072
4g4o|Ross Fitzsimons|gb-eng|A|63|636359646362
5eqj|Jack Burroughs|gb-sct|D|63|725256626070
5g8b|Liam Shaw|gb-eng|FE|63|665658645971
5jrr|Max Dyche|gb-eng|B|63|693746506075
4rui|Connor Lemonheigh-Evans|gb-wls|FE|62|746060645662
4wgd|Elliott List|gb-eng|IHLK|62|896052642858
5sws|James Maxwell|gb-sct|C|62|713451605767
1vcx|Matty Warhurst|gb-eng|L|61|775943613061
4hsb|Janoi Donacien|lc|BD|61|623650556062
5u5t|Joe Wormleighton|gb-eng|DIK|61|663554595763
5ujo|Joe O'Brien-Whitmarsh|ie|GFE|61|695760634957
5vp3|Nathan Opoku|gh|L|61|786253612459
1pwz|Jack Perkins|gb-eng|HCB|60|675257615758
5dkh|Zach Jeacock|gb-eng|A|60|615860606160
5vhq|Kamarai Swyer|gb-eng|GHDF|60|675657613656
1peq|Logan Briggs|gb-wls|GFI|59|755458624349
5dvh|Harvey Saunders|gb-eng|LJKH|58|885646592257
5z9o|Neo Dobson|gb-eng|L|55|865336572757
5u7w|James Dadge|gb-eng|A|54|525257555255
>xgf|SV Waldhof|de3
4f9k|Terrence Boyd|us|L|66|556646613377
4x2n|Lukas Klünter|de|BDIE|66|814158636375
505c|Noah Joel Sarenren Bazee|ng|KJIH|66|795962672956
5e0j|Leroy-Jacques Mickels|de|HIGJ|66|866159662156
1ulj|Julian Ulbricht|de|L|65|626454622064
50cd|Thijmen Nijhuis|nl|A|65|685861676862
5mo8|Claudio Kammerknecht|lk|BD|65|623357586276
1pqk|Diego Michel|fr|FGHJ|64|675564685361
50st|Vincent Thill|lu|IGFK|64|725363682948
519o|Adama Diakhaby|fr|GFIE|64|866060654157
57rl|Julian Rieckmann|de|EFB|64|654354576372
5c02|Gonçalo Gregório|pt|L|64|746460632677
5mvi|Tim Sechelmann|de|BCE|64|613351556276
5w6j|Masca|pt|LGIF|64|726459653456
1kgk|Arlind Rexhepi|al|ILGK|63|735657683453
1oiw|Yannis Hör|de|DCFH|63|672449596158
1p9b|Kushtrim Asallari|al|IGK|63|775957653557
1sej|Lovis Bierschenk|de|IHGK|63|755955653358
54sm|Maximilian Thalhammer|de|EFB|63|404956596273
1i19|Jid Okeke|de|DCIH|62|753854625669
1pvd|Owono-Darnell Keumo|de|CH|61|704456625460
1v4g|Moritz Malik Polte|de|B|61|642934506071
5nga|Lucien Hawryluk|de|A|61|606162666059
5ydu|Jascha Brandt|de|GHIF|61|744460653353
1mph|Djayson Mendes|pt|LHI|60|735951663141
1r8i|Nolan Muteba N'Tumba|fr|HGJ|58|734549662642
1v4h|Kian Ramadani|al|LJ|58|635447602168
1rf4|Denis Kryeziu|de|EF|57|553549575660
1p9c|Jan Marco Niemann|de|A|56|555952595556
>xgg|Bromley FC|en3
4l3l|Mitch Pinnock|gb-eng|HC|66|756463635271
4s4d|Omar Sowunmi|gb-eng|B|66|523839416580
1jwp|Michael Cheek|gb-eng|L|65|576649603675
4pn2|Grant Smith|gb-eng|A|65|646563656463
5f4e|Richard Taylor|gb-eng|B|65|593146566468
1kg7|Ethon Archer|gb-eng|HGCF|64|865757655064
4ua3|Victor Adeboyejo|ng|L|64|756451632772
50xj|Ashley Charles|gd|EF|64|744958576172
5357|Nicke Kabamba|cd|L|64|616448613074
55ga|Shamal George|gb-eng|A|64|646060656463
5fk5|Marcus Ifill|gb-eng|D|64|805155625657
5anh|Will Hondermarck|cg|FE|63|785458656067
5xau|Kamil Conteh|sl|FE|63|715258666073
4tum|Ben Thompson|gb-eng|FEG|62|675961645968
5dvd|Corey Whitely|gb-eng|IFKG|62|745658625567
5psl|JJ McKiernan|gb-nir|GFE|62|755959634463
5t7n|Jacob Mendy|gm|CD|62|854253585475
5z9n|Kamarl Grant|gb-eng|BD|62|673545556074
5wng|Chanse Headman|gb-eng|DB|59|643547525766
1pzx|Tobias Brenan|gb-eng|FGE|58|675356595458
1v61|Deon Woodman|ke|B|58|572334415867
5ocz|Owen Mason|ie|A|58|615758586156
1khy|Soul Kader|gb-eng|LJ|55|745340542560
1njx|Josh Tobin|gb-eng|EBF|54|623749535258
1prg|Dillon Addai|gb-eng|A|54|565552495655
>xgh|Inter Kashi|in
4n3s|Mario Barco|es|L|66|646856633360
4me5|Sergio Llamas|es|FILE|65|525069625858
5k1l|Lluis Tarrés|es|A|58|576254615757
5bk8|Nishu Kumar|in|CDBH|57|754849515262
5h1x|David Humanes|es|B|57|602533355767
4w2r|Prabir Das|in|IDCK|56|724250565072
5b2j|Seiminlen Doungel|in|IKH|55|795348543067
5nm6|Deepak Devrani|in|BD|54|642938444976
5b2k|Prasanth Karuthadathkuni|in|IKH|53|804148532654
5bjw|Jayesh Rane|in|FIHG|53|624653565162
1kdu|Mohit Singh Dhami|in|A|52|555746485551
1v13|Ashray Bhardwaj|in|B|52|632428365357
506u|Sumeet Passi|in|LD|52|675037493751
5fre|Wayne Vaz|in|BEF|52|672436355065
1v15|Karthik Panicker|in|FE|51|673750504153
5yo0|Ashish Jha|in|JLH|50|645641522152
1jhv|Aritra Das|in|C|49|592730424949
5fz8|Anil Chawan|in|B|49|592634374663
5frx|Shubham Dhas|in|A|48|484745464847
>xgi|Odisha FC|in
4snk|Amrinder Singh|in|A|66|676464646767
4avr|Carlos Delgado|es|B|63|393649506666
5bm3|Lalthathanga Khawlhring|in|EFGB|58|484457595061
5f8n|Edwin Sydney Vanspaul|in|DFE|57|583751565270
5flt|Rahul Praveen|in|IHKJ|57|905246583752
5fl2|Rahim Ali|in|LHIG|56|725448562460
5jxe|Suhair Vadakkepeedika|in|ILHK|56|655151553268
1qw4|Tankadhar Bag|in|DB|55|583746485360
5bjv|Hitesh Sharma|in|FE|55|694749595263
5bl9|Kamaljit Singh|in|A|55|554952575554
5iam|Moirangthem Thoiba Singh|in|BFE|55|513947505272
1ub0|Manas Dubey|in|A|54|575853525755
5bl2|Saviour Gama|in|CHJ|54|654244534656
1lyn|Vanlalzuidika Chhakchhuak|in|DCBE|53|592834455349
1tc2|Kojam Beyong|in|CD|53|652640454950
1l0z|Saurabh Bhanwala|in|BD|52|552328305462
1to8|Kartik Hantal|in|L|52|525340491853
1tu2|Heikrujam Sanathoi Singh|in|LKJ|51|665145571745
5fr9|Anuj Kumar|in|A|51|515053525150
5xws|Tejas Krishna|in|BCD|51|632736374867
1ihj|Jeremy Zohminghlua|in|CDH|50|552634494746
1lz2|Lalrinfela Khiangte|in|FGE|50|564149514252
1lzn|Narendra Naik|in|FE|50|543848524839
1npm|Subham Bhattacharya|in|CH|50|572434364858
1sox|Raj Kumar Sanyasi|in|B|48|582632354956
5x2n|Ashangbam Singh Singh|in|LKI|48|584736441754
>xgj|AFC Wimbledon|en3
50r6|Steve Seddon|gb-eng|CBH|66|725562626173
5af9|Alistair Smith|gb-eng|EF|66|775960646184
4iz5|Dan Sweeney|gb-eng|B|65|474251546475
4qho|Ryan Johnson|gb-nir|B|65|692444546574
4wf6|James Tilley|gb-eng|CDHI|65|766160655752
4x9f|Mathew Stevens|gb-eng|LKI|65|746450652380
4yky|Marcus Browne|gb-eng|LIGK|65|826561683067
530k|Nathan Bishop|gb-eng|A|64|656260656563
5514|Steven Sessegnon|gb-eng|CBD|64|764657626060
46sj|Jayden Stockley|gb-eng|L|63|516249583381
4gj8|Andy Yiadom|gh|DB|63|755256595968
58iq|Myles Hippolyte|gd|FHGJ|63|826061635570
5nnm|Isaac Ogundere|gb-eng|BD|63|803450616273
5zb6|Zack Nelson|gb-eng|GFHE|63|756160644259
502p|Callum Maycock|gb-eng|FEG|62|675459615972
1q24|Junior Nkeng|es|HCDJ|61|825053664556
5krk|Antwoine Hackford|gb-eng|L|61|905949611853
1ivq|Ollie Harrison|gb-eng|EF|60|604662605558
4spf|Joe McDonnell|gb-eng|A|60|595859635959
5vlg|Aron Sasu|no|HLC|59|805651584765
1pas|Delano McCoy-Splatt|jm|FG|58|775658635055
1mjf|Riley Horan|gb-eng|B|54|633944495360
>xgk|VfB Stuttgart II|de3
55vf|Nicolás Sessa|de|GFE|66|756364704252
1jzd|Maximilian Herwerth|de|B|63|412344446367
50vk|Dominik Nothnagel|de|B|63|694253566371
5sn4|Michael Glück|at|BD|63|602743506366
1p6g|Lauri Penna|de|GIFK|62|664562643750
1uo3|Tim van der Leij|nl|L|62|556043632564
59lj|Alexander Groiß|de|BEF|62|534547506072
5w35|Jordan Majchrzak|pl|LIHG|62|565947582561
5xc9|David Preu|de|HGJL|62|685559663340
1kzw|Oliver Rölke|de|L|61|605943592454
5z33|Tim Köhler|de|B|61|543241456263
1mh2|Eliot Bujupi|xk|L|60|606154582162
1p6d|Jerik von der Felsen|de|A|60|626356626260
1p6f|Julian Lüers|de|EF|60|613654565859
1qzm|Yanik Spalt|at|ECFH|60|654356585750
1siq|Matthaios Tsigkas|gr|L|60|606149582765
1v56|Tuncay Durna|tr|JGH|60|705456643041
5we7|Veit Stange|de|EBF|60|474453585864
1jyi|Dominik Draband|de|A|59|635755606360
1kgo|Julian Bock|de|A|58|585652595857
1krk|Peter Reinhardt|de|BE|58|582846505765
1sip|Antonijo Janjić|hr|DK|58|625057575362
1v44|Collin Schramm|de|CH|58|683652575353
1v59|Neno Zezelj|de|KJI|58|635654622342
1v53|Tom Santos|de|BD|57|613446535755
>xgl|Swindon Town|en4
56y6|Aaron Drinan|ie|LIK|66|826555653271
4aux|Ryan Tafazolli|gb-eng|B|65|392845486474
5924|Joseph Hungbo|gb-eng|HIJK|65|766161673359
45e0|Ollie Clarke|gb-eng|FBE|64|546361636176
4cgi|Connor Ripley|gb-eng|A|64|666365666661
583b|Gavin Kilkenny|ie|FE|64|595462656167
5qva|Stephan Negru|md|B|63|562542486372
1jf9|Fletcher Holman|gb-eng|LIHK|62|866153613257
5249|Harry Smith|gb-eng|L|62|486249524181
55ng|Mitch Clark|gb-wls|DCIH|62|724456605861
5zva|Joel McGregor|gb-eng|DC|62|834152625651
4pem|Ollie Palmer|gb-eng|L|61|396351542875
56sl|Matty Virtue|gb-eng|FG|61|665758635762
5n6k|Joe Snowdon|gb-eng|DI|61|745558625554
5xea|Jaylan Pearman|au|GLF|61|736060604353
1khv|James Debayo|gb-eng|B|60|612748565964
4dev|Tom Nichols|gb-eng|FE|60|635857625570
57xz|James Ball|gb-eng|FBE|60|525758576075
5az7|Paul Glatzel|de|LIGK|60|765959624263
1lcy|Billy Kirkman|gb-eng|CBHE|59|764252575564
1mgm|Ben Middlemas|gb-eng|FE|58|665157605559
4stw|Lewis Ward|gb-eng|A|58|585753595858
5y2m|Kaelan Majekodunmi|au|B|58|642936465768
1m2p|Sam Inwood|gb-eng|B|55|572837425460
>xgm|Cambridge Utd|en3
58hh|Kelland Watts|gb-eng|B|66|604755576577
4y9y|Jake Eastwood|gb-eng|A|65|656462646564
5mpl|Liam Bennett|gb-eng|DI|65|813656665863
5mpm|Mamadou Jobe|gb-eng|B|65|652341486471
1nn3|Isaac Heath|gb-eng|CHJ|64|825459655550
4dsg|Patrick Bauer|de|B|64|303845406469
4ggk|Pelly-Ruddock Mpanzu|cd|FE|64|706261656480
4jyl|Sullay Kaikai|sl|HIJK|64|816158654756
4rlo|Dominic Ball|gb-eng|EF|64|554355586267
5no3|Ben Knight|gb-eng|IGKF|64|796157692845
1oi7|Callum Stead|gb-eng|GHLF|63|766158654067
54em|Shayne Lavery|gb-nir|LHJ|63|776252642457
5bxg|Gassan Ahadme|ma|L|63|646250603068
5i2v|Louis Appéré|gb-sct|L|63|816261654677
5lr4|Gabriel Breeze|gb-eng|A|62|626058636260
1md0|Callum Perry|gb-eng|B|61|634149516069
4zz1|Shane McLoughlin|ie|FDE|61|745760645662
52kj|Ryan Loft|gb-eng|L|60|566048573075
5udm|George Hoddle|gb-eng|FE|59|695155625553
1ino|Zak Bradshaw|gb-eng|CEB|57|672748515464
5pnk|Glenn McConnell|ie|GHFJ|57|724954584449
1pi5|Ben Hughes|gb-wls|A|56|565454555655
1o8r|JJ Briggs|gb-eng|A|52|595050475951
>xgn|Jahn Regensburg|de3
58hk|Adrian Fein|de|EF|66|535766676268
5yet|Leopold Wurm|de|B|66|582146456966
4xer|Sebastian Stolze|de|IDH|65|786058654164
5bhq|Nassim Boujellab|ma|GFE|65|636159705051
5iew|Patrick Hobsch|de|L|65|636749622772
5mrs|Felix Strauss|at|B|65|704052596377
1pvm|John Posselt|de|L|64|656651613260
4i1g|Benedikt Saller|de|FCDE|64|795662655966
517x|Robin Ziegele|de|B|64|672838486376
582i|Malte Karbstein|de|B|64|613648516371
587w|David Philipp|de|GILF|64|686161653957
59mx|Erik Majetschak|de|BEF|64|665362616369
5vg6|Nicolas-Bernd Oliveira|de|DICH|64|763256625861
5x66|Benedikt Bauer|de|HC|64|743858655661
1p7i|Lucas Hermes|de|LG|63|666355612961
54dp|Florian Dietz|de|L|63|736043572572
5emf|Leo Mätzler|at|BEF|63|622944476267
5icb|Oscar Schönfelder|de|CHIJ|63|755558665857
5w6p|Marco Wörner|de|LG|63|696057644359
1ndw|Zétény Jánó|at|GFE|62|676059624154
55cq|Alexander Weidinger|de|A|62|646163626462
1s8p|Sascha Hingerl|de|EBF|60|614557585761
5yp8|Max Schmitt|de|A|60|595761635959
1mqy|Ben Kieffer|de|B|59|672541426057
1p7k|Davis Asante|de|IDHK|58|775353594154
1kr6|Hannes Hermann|de|A|57|575858615759
1q0e|Jakob Seibold|de|GFE|57|594858564354
1ubh|Arian Dizdarevic|de|GF|53|685052503956
>xgo|FK Csíkszereda|ro
5bcw|Eduard Pap|ro|A|66|676360706765
5qi8|Lóránd Pászka|hu|CDE|66|834164646064
1oq3|Raul Palmeș|ro|BDE|65|652856556471
4erk|Márton Eppel|hu|L|65|516751582673
5bby|Răzvan Trif|ro|CHJ|65|764757606168
1oqa|Efraim Bödő|ro|FGE|64|756065665362
1p1x|János Hegedűs|hu|B|64|603151536375
5mpe|Szilárd Vereș|ro|EF|64|625562606070
1p3g|Szabolcs Szalay|hu|HILJ|63|665960622365
1uqm|Zsolt Magyar|hu|GF|63|655264654044
1oq7|Attila Csürös|ro|BEF|62|514954576264
55in|Jozef Dolný|sk|LG|62|616355612567
5edl|Albert Stahl|ro|IHKJ|62|845856614058
5ix4|Soufiane Jebari|es|GLF|62|595862643150
4r7b|Mátyás Tajti|hu|FE|61|785559644570
1oq9|Ervin Bakoș|ro|GF|60|655655593563
5x2r|Alex Szabó|hu|B|60|622838405873
1oqe|Mark Karácsony|ro|A|59|585763645859
1s8k|Darius Bota|ro|GJFH|59|655358633449
1uph|Ádám Czékus|hu|L|57|625840542859
1vdl|Máté Ódor|hu|BD|56|652735395568
1r78|Luca Noveli|ro|IKG|55|684553563347
1s8j|Zsombor Deáky|ro|A|55|575648615749
1r9s|Előd Tóth-Pál|ro|LJH|53|674938552154
1wjl|György Papp|ro|B|53|672936365263
1vdm|Szabolcs Nyitra|ro|GF|52|594055513848
>xgp|Kalmar FF|se
5e4d|Carl Gustafsson|se|FE|66|585461655869
47zg|Lars Sætra|no|B|65|323750476377
1tnr|Marius Söderbäck|fi|HLJ|64|765960644162
4ily|Melker Hallberg|se|FBDG|64|646464656172
4ymy|Robert Gojani|se|FE|64|595363675169
57sr|Samuel Brolin|se|A|64|636361646364
5pdp|Victor Larsson|se|DCBI|64|724554596075
5z3v|Charles Sagoe Jr|gb-eng|HILJ|64|825755672759
1sag|Nassef Chourak|nl|GF|63|685559654867
1tnq|Charlie Rosenqvist|se|ILKG|63|746055622454
5ali|Aboubacar Keita|us|B|63|692748486072
5mau|Sivert Øverby|no|CB|63|664156576067
5p8t|Abdussalam Magashy|ng|GFE|63|786059645879
5pdt|Jakob Kindberg|se|A|63|596461625964
5ivo|Malcolm Stolt|se|L|61|706156603463
5kwr|Noah Shamoun|sy|HFJE|61|705657633847
5ul6|Alexander Almqvist|se|BC|61|612340536064
5pu3|Eskild Dall|dk|LKI|60|696054583164
1jfp|Zakarias Råvik|se|B|58|663547515860
5jgs|Emeka Nnamani|dk|KLIG|58|785548612055
5r48|Casper Andersson|se|A|58|595757605956
1s6q|Sodiq Lawal|ng|C|54|653247544947
1tol|Elion Imeri|se|GLF|54|745545552550
1uzi|Fabian Björklund|se|FE|54|634853534258
>xgq|FC Voluntari|ro
5e5w|Denis Haruț|ro|DBE|66|744160576271
5qw6|Lovro Cvek|hr|EF|66|615663596475
1kn0|Adi Chică-Roșă|ro|L|65|606452622474
1vc8|Remus Guțea|ro|JH|65|826559674462
1vce|Mihael Onisa|ro|EF|65|675061616363
1urs|Metod Jurhar|si|A|64|656166646564
1v9s|Matej Mamić|hr|DI|64|714962645963
5bvn|Florin Haită|ro|KGIF|64|746160652342
5i2g|Darius Ghindovean|ro|FGLE|64|716063685367
5sq1|Daniel Dumbrăvanu|md|B|64|553741526367
1v9r|Alexandru Șuteu|ro|C|63|714659635862
5bag|Ion Gheorghe|ro|HFJG|63|835860634658
5fjy|George Merloi|ro|IGK|63|775559683758
5ts5|Matko Babić|hr|LJ|63|736357621961
1ulr|Eduard Chioveanu|ro|A|62|636061646361
4x47|David Kiki|bj|CDHI|62|705055615770
51kk|Radu Crișan|ro|B|62|593843435979
1vc7|Marvin Schieb|ro|KJIH|61|705459632751
1vcc|Robert Valentin Petculescu|ro|JLH|61|716058632957
4y86|Mihai Roman|ro|L|61|536050553273
5n3e|Daniel Toma|ro|FE|60|644860575457
1vca|Ianis Vencu|ro|L|58|665952592353
1vye|Bogdan Ștefan|ro|A|53|515253505158
1vcd|Mario Ionut Stefan|ro|FE|52|673748504861
>xgr|SC Verl|de3
5egg|Dennis Waidner|de|EFC|66|685360646661
5s87|Joshua Eze|de|EF|66|614557626569
1km2|Mika Clausen|de|IHGK|65|735761675353
4wtz|Niko Kijewski|de|CH|65|634160656362
58bw|Yari Otto|de|FLG|65|706160675866
5pd8|André Leipold|de|KLJI|64|835849672350
5pjs|Antonio Foti|cy|GIHF|64|685960665255
1p7n|Fabian Wessig|de|FGE|63|696264645765
1lf5|Nick Seidel|de|B|62|672841436266
1p7j|Almin Mešanović|ba|FE|62|725962645463
5nhv|Amin Farouk|de|GHF|62|705562653957
5t2t|Timo Schlieck|de|A|62|655966686558
1iqv|Tim Hoffmann|de|B|61|632542456361
1kg5|Tim Heike|de|L|61|666544563464
1p7l|Alem Japaur|ba|L|61|656049563968
1uub|Moritz Kaube|de|IK|61|744755614358
5sqb|Paul Lehmann|de|BD|61|513645466165
1rws|Felix Vogler|de|DCI|60|605450585869
5zct|Bilal Yalçınkaya|de|GKJF|60|695756643248
1oaa|Janne Berner|de|D|59|633853595554
5vsp|Fabian Pekruhl|de|A|59|565861645656
1sei|Julian Fuest|de|A|55|535851595356
1twf|Emmanuel Bamba|de|IK|55|634551572950
5yb6|Raphael Araoye|de|B|55|542529365858
>xgs|TSV Havelse|de3
5fky|Niklas Tauer|de|EFB|66|594657646568
58ak|Semi Belkahia|de|B|65|673742546279
1oz4|Tom Opitz|de|A|64|636561636362
57nw|Johann Berger|de|EF|64|654556596467
5xam|Leon Sommer|de|DIHK|64|713854626065
1p0r|Lorenzo Paldino|de|L|63|536252582461
1vy4|Finn Kiszka|de|LHI|63|656353632262
4l31|Kwasi Okyere Wriedt|gh|L|63|686154613077
5jzu|Jesse Tugbenyo|de|FG|63|734561676071
5mx4|Kevin Schumacher|de|HC|63|826056643366
5wwh|Max Lamby|de|C|63|752951645958
5xal|Robin Velasco|de|IGHK|63|725760673342
1p0m|Jannik Oltrogge|de|EF|62|544054506162
1p7p|Marc Richter|de|GLF|62|765861624961
58oc|Norman Quindt|de|A|62|606356656065
1klz|Dennis Duah|de|B|61|703544535967
5dwi|Omer Hanin|il|A|61|645758626459
5dx7|Eric Voufack|de|DCIH|61|744753595564
1oz6|Timo Friedrich|at|DI|60|644453576047
5mr8|Torben Engelking|de|LJH|60|776054603555
5w4g|Donald Nduka|ng|B|60|603341465770
1kca|Leonardo García Posadas|hn|B|59|652448515962
1t3z|Temilola Awoyale|de|FE|58|714356605259
1vy3|Alexander Guiddir|de|HILJ|58|665552582865
1oz5|Irichad Behrens|de|B|57|602537395859
1q0r|Leon Svitek|de|L|56|555637551649
1vz9|Anton Hanke|de|FE|55|664453564349
1qop|Fynn Wolter|de|A|53|525450565251
1vzb|Joel Darko Ampem|gh|FE|53|634149534559
>xgt|SC Fortuna Köln|de3
5r25|Jasper Löffelsend|de|EFD|66|654162636267
1k5f|Robin Afamefuna|de|CDBH|64|733856616267
1ul1|David Kamm Al-Azzawe|iq|B|64|543145476572
1ul6|Enzo Wirtz|de|L|64|716255594074
5dln|Rafael García|de|HGJF|64|805861652555
1ju5|Bennit Bröger|de|GF|63|664559703744
1ukz|Maximilian Fischer|de|B|63|563137376470
1ul4|Nico Thier|de|FKE|63|715566615873
1ul5|Lennart Winkler|de|A|63|656552646561
54i9|Hamadi Al Ghaddioui|de|L|63|516352563977
5egv|Florian Heister|de|ID|63|825056675463
5ell|Adrian Stanilewicz|pl|FCE|63|664963645461
5lpw|Jonas Michelbrink|de|FGE|63|615162694637
5mqb|Timo Bornemann|de|LG|63|796051624267
5t5e|Tom Geerkens|de|EF|63|604053546568
1k5m|Vleron Statovci|xk|EDF|62|735661665865
5scg|Georg Strauch|de|EDF|62|594458616365
1n20|Neo Telle|de|B|61|612643526261
1p67|Ben Zich|de|A|61|635857666361
1ukx|Kevin Brechmann|de|D|61|674257585854
1ul2|Luca Majetic|de|EF|61|594359525960
5m5x|Dejan Galjen|de|L|61|695945583471
5scf|Seymour Fünger|de|B|61|592846496065
1moq|Romeo Aigbekaen|de|LJ|60|675952573458
1o7s|Kevin Krumme|de|B|60|463047466064
5dyi|Suheyel Najar|de|IFK|60|815453642856
5tre|David Savic|de|D|60|694053565659
1ul3|Lennart Stollenwerk|de|A|57|525859565261
>xgu|Crawley Town|en4
3ujf|Vito Mannone|it|A|65|656463646566
5qhn|Malcolm Ebiowei|gb-eng|KI|64|716159683844
1jwm|Jude Arthurs|gb-eng|FE|63|705861645862
5a03|Jay Williams|kn|EF|63|654253566080
5jo8|Charlie Barker|gb-eng|B|63|653547536172
57gx|Stephen Duke-McKenna|gy|HIJK|62|805558635243
58da|Akin Odimayo|gb-eng|BD|62|743449586072
5dif|Louie Watson|ie|FE|62|665562655859
5l8y|Priestley Farquharson|gb-eng|B|62|613338416174
5xmk|Ade Adeyemo|gb-eng|DCIH|62|785555585565
57po|Dion Pereira|ag|IDK|61|805855644455
5e4m|Lewis Richards|ie|CH|61|754553615665
5msv|Danilo Orsi|gb-eng|L|61|716151602465
4ypr|Kellan Gordon|gb-eng|DI|60|815256595364
1rzn|Jonny Russell|gb-nir|CH|59|663950565458
1v4q|Gianmarco Di Biase|it|L|59|795839603061
1vk6|Klaudio Krasniqi|gb-eng|EF|59|754858625560
1vky|Jackson Izquierdo|gb-eng|A|59|605758596058
5sa3|Ben Radcliffe|gb-eng|B|59|634551545867
1j2m|Ty Ewens-Findlay|gb-eng|BDEF|58|683545475766
1uo8|Pele Arganese-McDermott|es|B|58|622637425767
1irr|Pemi Aderoju|gb-eng|L|57|665644552162
1vob|Omari Mrisho|gb-eng|DBI|57|733542555463
5svl|Justin Ferizaj|ie|FE|57|665055614955
1j4n|Nicholas Michalski|gb-eng|A|56|565455545654
1ldk|Nathan Tinsdale|gb-eng|FE|56|675254604748
5zex|Kai Jennings|gb-eng|FE|56|645557594753
1pzd|Fate Kotey|gb-eng|IK|52|713945552744
1qvf|Jude Robertson|gb-eng|FE|51|674550534253
>xgv|Rotherham Utd|en4
4945|Tom Bradshaw|gb-wls|L|65|656650643066
4i25|Joe Rafferty|ie|DBI|65|613859616371
5eba|Denzel Hall|nl|DIK|65|805055636068
4ltc|Paul Mullin|gb-eng|L|64|666656623963
5e2k|Ossama Ashley|gb-eng|EFG|64|694855616173
5ws3|Kian Spence|gb-eng|FGE|64|695963655970
4stl|Aaron Nemane|fr|DIK|63|875255655352
5nvh|Ar'jany Martha|cw|HCIJ|63|825257665553
5u88|Emmanuel Adegboyega|ie|B|63|623447516271
1lrg|Brandon Cover|jm|DIK|62|764156585670
5dvs|Fábio Tavares|pt|LIK|62|856258643157
5gws|Jamie Jellis|gb-eng|FG|62|695759645573
1kqc|Marvin Kaleta|cd|DI|61|704255615765
5y7h|Hamish Douglas|gb-eng|BEF|61|622546506066
1pie|Lenny Agbaire|gb-sct|B|60|602840465966
5k5g|Kieran Ngwenya|tt|BC|60|703444545969
5nmr|Ted Cann|gb-eng|A|60|615958606158
5yll|Sonny Aljofree|gb-eng|B|60|673649505970
1w1m|Ewan Otoo|gb-sct|BCEF|59|683247505970
5x0g|Jili Buyabu|gb-eng|CH|59|753443575662
1kit|Julian Eyestone|us|A|58|595758585957
1ts7|Cohen Lee|gb-eng|FE|57|654856605356
1ode|James Clarke|gb-eng|GIF|56|675255584852
1nps|Harrison Duncan|gb-eng|B|54|583035415361
1o8q|Kane Richardson|gb-eng|FHE|54|634752574951
>xgw|Shelbourne|ie
4eab|Paddy Barrett|ie|B|65|344445476477
4upp|Ali Coote|gb-sct|GIHF|64|726261663944
5qm3|Evan Caffrey|ie|IEDK|64|656163645665
5g3y|Kerr McInroy|gb-sct|FECB|63|486163636170
1nqx|Milan Mbeng|fr|DBI|62|783852615853
5nkw|Will Jarvis|gb-eng|HCJ|62|756157652455
4cpj|Seán Gannon|ie|BD|61|564858596255
5fjh|Kameron Ledwidge|ie|BC|61|673249545872
5jgz|Mipo Odubeko|ie|L|61|805946592361
5vpy|Jack Henry-Francis|ie|FEB|61|585159615558
4y0y|Seán Boyd|ie|L|60|436047543777
52e3|JJ Lunney|ie|FEB|60|575459595867
57lj|John Martin|ie|LIGK|60|665954584067
5o4x|James Norris|gb-eng|CF|60|633656565555
5yfk|Eddie Beach|gb-wls|A|60|595959635960
1sex|Rodrigo Freitas|pt|GLF|59|575561594268
53sl|Sam Bone|gb-eng|BDEI|59|444850505866
577y|Daniel Kelly|ie|IHKJ|59|755153614147
5xbg|Sean Moore|ie|IK|58|695454622936
5kti|Murray Johnson|gb-sct|A|57|575352605756
5oak|Conor Walsh|ie|A|57|595655575957
1s6n|Odhrán Casey|gb-nir|B|56|543338405562
1jzs|James Roche|ie|B|53|522538375549
1jl1|Daniel Ring|ie|L|50|635038491944
>xgx|Grimsby Town|en4
4jpj|Charles Vernam|gb-eng|HJ|65|836060673046
4u7g|Kieran Green|gb-eng|FGE|65|626062635972
4wrj|Harvey Rodgers|gb-eng|DE|65|734152566176
52gh|Cameron McJannet|gb-eng|B|64|543953576474
44hu|Andy Cook|gb-eng|L|63|406553562783
4fdx|Jamie Walker|gb-sct|FG|63|726163675869
1lxs|Maldini Kacurri|al|B|62|622741476074
1nfx|Géza Dávid Turi|fo|EF|62|684658586064
5eqp|Jayden Sweeney|gb-eng|CF|62|723855615860
5g2y|Harvey Cartwright|gb-eng|A|62|626557646258
5i1s|Reece Staunton|ie|CH|62|694759595868
5t4k|Doug Tharme|gb-eng|B|62|562138426273
5ymb|Iwan Morgan|gb-wls|LGHJ|62|736256622564
1jl0|Cian Doyle|ie|FE|61|685159615964
4fdn|Christy Pym|gb-nir|A|61|566163625661
4wn4|Sam Lavelle|gb-sct|B|60|542838446073
4xhs|Justin Amaluzor|gb-eng|IK|60|905252614066
5tnf|Edon Pruti|al|B|60|523241415972
5i4y|Josh Andrews|gb-eng|L|59|615844533274
5jjq|Joe Foulkes|gb-eng|D|59|743850545464
1kkd|Ryley Reynolds|gb-eng|GF|58|695355604647
5yo5|Cameron Gardner|gb-sct|LH|57|755544562064
1m3q|Sebastian Auton|gb-eng|A|55|565455565653
1o0t|Henry Brown|gb-eng|GF|54|724752573347
1vu8|Elliot Smith|gb-eng|LHJ|53|745242522452
1vu9|Alex Graham|gb-eng|B|53|612433425265
>xgy|Colchester|en4
4n0z|Jack Payne|gb-eng|GF|65|686365695147
4xha|Ellis Iandolo|gb-eng|CH|64|695361605976
56cj|Jack Tucker|gb-eng|B|64|643046506277
5td1|Thimothée Lo-Tutala|fr|A|64|646561666461
4fd3|Paul Digby|gb-eng|EF|63|345256556181
4rhs|Ted Bishop|gb-eng|EF|63|715764665864
4tph|Harry Anderson|gb-eng|HIJK|63|656258625472
53zm|Sean Raggett|gb-eng|B|63|414241436372
4mbu|Rob Hunt|gb-eng|DCE|62|693554635761
4u3d|Kane Vincent-Young|gd|DC|62|795456615764
1nic|Ben Perry|gb-eng|EFG|60|665559615858
1p38|Jaden Williams|gb-eng|LGH|59|835749613354
5m6k|Frankie Terry|gb-eng|BC|59|642445495868
5n6w|Adrian Akande|ng|IHK|59|805252622346
5vzq|Oscar Thorn|gb-eng|ID|59|875251585156
1j62|Leon Chiwome|gb-eng|L|58|785743582554
5nfk|Jake Leake|gb-eng|CB|58|693649565458
5rh2|Bradley Ihionvien|gb-eng|L|58|805542582568
5vc1|Tom Smith|gb-eng|A|58|605558606055
1r08|Sam Kuffour Jr.|gh|BE|57|673246495469
1q61|Moses Sesay|gb-eng|FHCE|56|735055604755
1lg4|Milton Oni|gb-eng|EF|55|804550575164
1mte|Max Jolliffe|gb-eng|EDF|55|593347465463
1o7y|Kien Connolly|gb-eng|L|55|645343563065
1qvs|Ronnie Harvey|gb-eng|EF|55|654052585052
1vki|Kaion Lisbie|gb-eng|IHK|55|904645573448
>xgz|Crewe Alexandra|en4
4sd1|Mickey Demetriou|gb-eng|B|65|394755556476
55t9|Jordan Gibson|gb-eng|HIJK|64|835958645460
5r4j|Charlie McNeill|gb-eng|LGIF|64|666559662260
5r7g|Lewis Billington|gb-eng|DB|64|703751565874
56lg|Luke Offord|gb-eng|B|63|652848546173
57zp|Reece Hutchinson|gb-eng|CH|63|754956595566
59zo|Jack Lankester|gb-eng|GLIF|63|775960644358
5g3b|Joe White|gb-eng|FGE|63|655963635560
5gp9|Josh March|gb-eng|LHJ|63|746252623072
5sam|Matúš Holíček|sk|GFH|62|745561645060
5yi3|Calum Agius|gb-wls|HGJF|62|745654623353
4ax9|Conor Thomas|gb-eng|EF|61|515556595871
4hue|Ian Lawlor|ie|A|61|605859616060
5t1x|Owen Lunt|gb-eng|EGF|61|665257615761
5pca|Joel Tabiner|gb-eng|FG|60|715260644760
5sak|Tom Booth|gb-eng|A|59|595857595957
1m2l|Adrien Thibaut|ie|L|58|765643562562
1nn5|Stan Dancey|gb-wls|DI|55|742843495155
1vu6|Patrick Mlynarski|gb-wls|HIGJ|54|784747573156
1nn6|Luca Moore|gb-eng|FE|53|724651574645
1ptz|Phil Croker|gb-eng|B|53|542634385362
1ngc|Owen Taylor|gb-eng|FG|52|684652554450
>xh0|FC Goa|in
4snn|Sandesh Jhingan|in|B|65|503342406480
4it5|Alex Vallejo|es|EBF|64|374460596265
51i0|Álex Zalaya|es|B|63|602945466465
52eg|Chiki|es|LHJ|62|716158603356
5blf|Mohammed Yasir|in|IK|61|765255613557
5otw|Hrithik Tiwari|in|A|60|606161606059
5bl4|Seriton Fernandes|in|DIK|59|633246505572
506s|Udanta Singh|in|IJDK|58|865249584161
5blc|Nim Dorjee Tamang|in|BD|58|562644475671
52iq|Ishan Pandita|in|L|57|605748542358
5swf|Aakash Sangwan|in|CH|57|553647515857
5969|Jerry Lalrinzuala|in|CH|56|664149535064
5iaq|Isak Vanlalruatfela|in|HJ|54|564954544046
5kqa|Lara Sharma|in|A|54|555454565555
1pm3|Ronney Willson|in|BD|53|632335435453
52g4|Daniel Lalhlimpuia|in|LHG|53|545242552354
5o5z|Muhammed Nemil|in|GLF|53|694151553556
5ypd|Harsh Patre|in|FE|52|524347524958
1lyw|Bob Jackson|in|A|51|504750565049
1tu1|Sitroy Carvalho|in|B|51|572530335257
5ywt|Francisco Feuillassier Ábalo|ar|FE|51|564749544545
1lzm|Malsawmtluanga Lalsangliana|in|FE|48|653546484344
1max|Prachit Gaonkar|in|FE|48|573447494443
5kex|Haobam Singh|in|FGE|47|633844484346
>xh1|Oldham Athletic|en4
4vk9|Mathew Hudson|gb-eng|A|65|656365646564
4np0|Manny Monthé|cm|B|64|754344486283
4vw9|Jamie Robson|gb-sct|CH|64|793656605664
4et6|Ryan Woods|gb-eng|FE|63|505263636063
4f3u|Ollie Norburn|gd|FE|63|515962636074
5a2e|Noah Chilvers|gb-eng|FGE|63|796062655567
1k06|Kane Drummond|gb-eng|ILK|62|825753622760
1ugj|Gus Scott-Morriss|gb-eng|DI|62|754954585769
4hn9|Donervon Daniels|ms|B|62|513545466274
4sri|Tom Pett|gb-eng|FEIK|62|515561625459
5k24|Will Sutton|gb-eng|DBE|62|714050555871
5kyf|Jack Stevens|gb-wls|HJ|62|745955632453
5ljv|Mike Fondop|cm|L|62|656144582076
53fn|Josh Hawkes|gb-eng|HJ|61|706158623558
5lvt|Keenan Appiah-Forson|gb-eng|FE|61|705258645568
5pvw|Calum Kavanagh|ie|L|61|805850621967
4ygk|Ryan Delaney|ie|B|60|392840415974
5n2w|Elliott Nevitt|gb-eng|L|60|665848582778
1lbz|Kai Payne|gb-eng|FGE|59|675257615360
1nvj|Favour Fawunmi|gb-eng|IGKF|59|825353632540
1n9b|Tom Hill|gb-wls|IFK|58|644955585162
1vn2|Zain Tahir|gb-eng|BC|58|672947465868
5nny|Oliver Hammond|gb-wls|FG|57|675153615361
5sfa|Lewis Temple|ie|B|57|362634365859
1ung|Aston Wilson|gb-eng|A|55|555453555554
>xh2|FC Würzburger Kickers|de3
4x8l|Philipp Ochs|de|CH|65|636364696161
4k29|David Kinsombi|de|FEI|64|636461666369
4ws3|Nathan De Medina|be|BDC|64|714055606367
5462|Daniel Hägele|de|EBF|64|615661606270
54od|Luke Hemmerich|de|DIC|64|765660635671
57rx|Franck Evina|cm|LH|64|806256653468
58ch|Tarsis Bonga|de|LIHK|64|735954613277
5uc9|Jermain Nischalke|de|L|64|676250632666
587y|Johann Hipper|de|A|63|656259666565
5ec0|Dominik Meisel|de|FE|63|684761685354
1ulf|Ebrahim Farahnak|ir|B|62|672442476461
4kcl|Eroll Zejnullahu|xk|GFI|62|725762635362
58by|Ivan Franjić|de|GJFH|62|685860652954
5kmo|Dion Berisha|xk|HGJ|62|655857643354
1ij0|Eliot Muteba|de|HJI|61|785255633556
1ulb|Liam Omore|bj|D|61|622949536156
1ulg|Tim Kraus|de|EF|60|654154516155
1v4c|Leo Eberle|de|B|60|632842456257
1v4e|Kristijan Taseki|mk|C|59|694051545359
1v4f|Namrud Embaye|er|EF|59|674654515664
5nyq|Dominic Schmidt|de|B|59|612842465963
1tz8|Xaver Kiefersauer|de|EF|58|615457595464
1v4d|Burak Karakaya|de|BDC|58|672647405958
1pzn|Marko Rajkovačić|ch|A|56|545359605455
1ulh|Batuhan Gögce|de|FE|56|664457554253
1ula|Tiago De Moura|de|L|55|675241512153
1uld|Dorian Deppner|de|FE|55|694155524154
>xh3|Burton Albion|en3
4zy7|Corey Addai|jm|A|65|656365656564
52ac|Toby Sibbick|ug|BDCI|65|733153596471
55j2|Curtis Tilt|jm|B|65|503338506575
5lou|Charlie Webster|gb-eng|FGE|65|675964685964
4j9n|George Evans|gb-eng|EF|64|555860606367
55h1|Tyrese Shade|kn|LHIG|64|876253654669
5abq|Kyran Lofthouse|gb-eng|DI|64|785157615669
5iry|Matthew Dennis|gb-eng|L|64|866145634067
5ple|Tomas Kalinauskas|lt|HIJK|64|706261635058
1lfi|Harvey Araujo|gb-eng|BC|63|663155606267
4wj1|Will Collar|gb-eng|FG|63|666060635973
5dww|Jack Armer|gb-sct|CB|63|664755585973
5lbz|Kegs Chauke|za|FE|63|715860655964
1sjh|Emeka Adiele|gb-eng|HC|62|775655635853
5qvb|Gbemi Arubi|ie|LG|61|735648612670
1qdx|Sulyman Krubally|gb-eng|FE|60|675359625656
1s36|Kain Adom|gb-eng|LIHK|60|715853602858
5ieg|Ciaran Gilligan|ie|FE|60|744857615763
5nwf|Jason Sraha|gb-eng|BC|60|622640475968
5x0c|Finn Delap|gb-eng|B|60|632639465967
1sj2|Millar Matthews-Lewis|gb-eng|L|58|705945572260
1kzq|Kamil Dudek|pl|A|57|575656575756
1rv1|Zach Scutt|gb-eng|L|54|615443551946
>xh4|Fleetwood Town|en4
529d|Denver Hume|gb-eng|CH|65|793759635769
4t49|Andy Cannon|gb-eng|FGE|64|695762666166
5h4i|Mark Helm|gb-eng|FG|64|706162685162
5i9k|Shaun Rooney|gb-sct|BDI|64|675259605981
5spn|Harrison Neal|gb-eng|EF|64|434557566170
3zm7|Ched Evans|gb-wls|L|63|436558603978
4330|Danny Andrew|gb-eng|CBE|63|515462616169
1iy8|Finley Potter|gb-eng|B|62|602539436269
1jwr|Will Davies|gb-eng|L|62|716144612963
4g6u|Jay Lynch|gb-eng|A|62|626258616263
4tst|Ronan Coughlan|ie|L|62|766153612465
5r4t|Rhys Bennett|gb-eng|B|61|593748525970
5w5r|Jake Batty|gb-eng|C|61|723052595657
1qep|Lewis McCann|gb-nir|HCDJ|60|765753614663
5o3j|Adam Murphy|ie|FGE|60|715458635264
5y09|Josh Thomas|gb-wls|L|60|806042622657
1l7y|Kayden Hughes|gb-eng|B|59|662638445967
1rh0|Conor Haughey|gb-nir|B|59|642736435867
1s6p|Aaron Loupalo-Bi|gb-eng|LHJ|59|715948572458
5dw4|Kane Thompson-Sommers|gb-eng|FE|58|694756565564
1soa|Crispin McLean|gb-sct|FG|57|715358594951
5sx1|James Pradic|gb-wls|A|57|595852565955
5vrn|Jesse Dempsey|ie|CHJ|57|634051535258
1o5q|Mikey Lane|gb-eng|L|54|765339542551
1nao|Raffaele Cirino|ms|DI|53|743141485052
1r4e|Oliver Bellizia|gb-eng|A|53|545351535453
1w1l|Sean Costelloe|ie|GHFJ|53|704853553453
>xh5|Barnet|en4
5hwo|Matthew Cox|gb-eng|A|65|676365666765
4cyf|Jake Reeves|gb-eng|EF|64|675563655961
53t9|Nik Tavares|hr|B|64|532843496375
56d1|Taye Ashby-Hammond|gb-eng|A|64|636261646363
5ewk|Adam Senior|gb-eng|DCBI|64|734551585977
4rf1|Danny Collinge|gb-eng|B|63|522943526272
4uea|Kabongo Tshimanga|gb-eng|L|63|796249622673
55g9|Idris Kanu|sl|HCDJ|63|865155625568
55vl|Will Wright|gb-eng|BD|63|695462596079
57j8|Nnamdi Ofoborh|ng|EF|63|705656626073
4sry|Brandon Comley|ms|EF|62|605057585972
55qc|Tom Knowles|gb-eng|DIHK|62|875657625173
5s75|Kane Smith|gb-eng|DCIH|62|774754575764
55mv|Charlie Lakin|gb-eng|FG|61|685861615763
5865|Romoney Crichlow|gb-eng|BCH|61|633642516270
5m7z|Zac Williams|gb-wls|BCH|61|653549526071
4xef|Myles Kenlock|gb-eng|CH|59|653748565766
1uo9|Isiah Noel-Williams|gb-eng|GF|58|705656604772
1upf|Jack Maskell|gb-eng|L|58|675739573173
5obm|Oisin Gallagher|ie|EF|55|594354555161
1oi4|Patrick Matejko|gb-eng|FE|53|664450564659
1oi5|Bright Siaw|gb-eng|HIGJ|53|734446564358
1oi1|Rohat Matyar|gb-eng|B|51|632432375064
>xh6|Walsall|en4
1ll6|Roman Dixon|gb-eng|DI|64|903350645953
4x38|Sven Sprangler|at|EF|64|654960626272
4y3g|Alex Pattison|gb-eng|FE|64|756262675664
56na|Ryan Leak|gb-wls|B|64|523245496471
5pi0|James Connolly|gb-wls|B|63|572847516271
5xqa|Harry Williams|gb-eng|B|63|512438456273
1jeu|Charlie Crew|gb-wls|EF|62|643355615765
1p1k|Harrison Burke|gb-eng|B|62|673940506174
1p2y|Reece Smith|gb-eng|HGCF|62|805556614161
404f|Albert Adomah|gh|ILDK|62|646060655058
5esw|Andy Dallas|gb-sct|L|62|816146602859
5lob|Jed Ward|gb-eng|A|62|646055656462
5nz4|Mason Hancock|gb-eng|CH|62|794956615667
5i4j|Lewis Simper|gb-eng|FIEK|61|695959625462
5l6g|Aaron Pressley|gb-sct|L|61|556045553278
5x9d|Declan Skura|gb-eng|BDI|61|642643506068
1lzh|Rico Browne|kn|BD|60|693047525872
1p01|Courtney Clarke|jm|FHDG|60|795658645165
5t6j|Elicha Ahui|gb-eng|DB|60|652853515967
5xxz|Isaac Moore|gb-eng|FE|59|675257615867
1vb8|Tai Sodje|gb-eng|L|58|815743602657
5sr4|Ronan Maher|ie|GHF|57|755454624345
1tak|Stan Straw|gb-eng|B|55|633036395466
1tzk|Will Etheridge|gb-eng|FE|51|654250524553
1pea|Jenson Kilroy|gb-eng|A|50|504953515048
>xh7|SV Meppen|de3
1pjg|Jannic Ehlers|de|HLGJ|64|696158644864
1uli|Dominique Domröse|de|DI|64|874659655356
56z3|Ersin Zehir|de|FE|64|706364666068
5mrn|Oliver Issa Schmitt|de|HLGJ|64|836059643351
1uul|Kasra Ghawilu|de|GIF|63|675964663257
4gs2|Erik Zenga|de|EF|63|695460636265
54cy|Thorben Deters|de|IHKJ|63|665159665457
5729|Cyrill Akono|de|L|63|716150612868
5lls|Luis Sprekelmeyer|de|B|63|552341476368
5mzw|Jonas Fedl|de|BDE|63|602639486464
5p2h|Julius Pünt|de|A|63|666060666665
5x6s|Florian Bähr|de|CHJ|63|753160625768
5x9r|Richard Meier|de|L|63|646150603472
5e18|Tobias Mißner|de|CH|62|763349565761
5rrn|Simon Engelmann|de|L|62|546458572966
5uom|Luca Prasse|de|HIGJ|62|675459593552
1m42|Jona Borsum|de|EBF|61|645153606069
5dwr|Niclas Nadj|de|GF|61|685358633653
5ifr|Nikell Touglo|de|B|61|734252605862
1ulp|Stefan Rankić|ba|B|60|562339486064
5zgq|Noah Oberbeck|de|A|60|626061636260
1ulm|Niclas Wessels|de|FE|59|665356605356
1vwq|Timo Schmitz|de|A|57|595860585955
1uln|Jonas Goldenstein|de|B|56|602237455850
1v3t|Henrik Wittrock|de|EF|56|574845555556
1ull|Mika Herrmann|de|GF|54|594251573754
>xh8|York City|en4
1u49|Ollie Pearce|gb-eng|LHJ|64|706451623164
52qa|Arthur Read|gb-eng|EF|64|665864655868
4b1c|Ollie Banks|gb-eng|FIGK|63|536363605577
4rpg|Mark Kitching|gb-eng|BC|63|603949536272
55fy|Zech Medley|gb-eng|BC|63|633044516274
5y0o|Josh Stones|gb-eng|L|63|706148603674
4k6m|Hiram Boateng|gb-eng|FG|62|665961625873
4ubm|Mark Shelton|gb-eng|FE|62|665959615873
55fl|Jeff King|gb-eng|DI|62|693753595666
57b6|Alex Hunt|ie|FEG|62|705861665453
5esi|Harry Boyes|gb-eng|CHJ|62|774455605656
5iy7|Alex Newby|gb-eng|CHJ|62|805957645457
45m4|Jack Hunt|gb-eng|DI|61|524158615961
4xep|Dipo Akinyemi|gb-eng|LJH|61|856342602249
5pko|Zak Johnson|gb-eng|B|61|663045516170
1u46|Ben Brookes|gb-eng|CH|59|754253565359
5b7u|Morgan Williams|gb-eng|B|59|653043485869
5lj6|Frankie Maguire|gb-eng|FE|59|715656624851
4bqz|Ash Palmer|gb-eng|B|58|382937405866
4sts|Ryan Fallowfield|gb-eng|DBI|58|684552565562
5b3g|Joe Felix|gb-eng|DI|58|773846585356
5mtf|Joe Grey|gb-eng|IDK|58|775449604554
1u47|Craig Hewitt|gb-eng|HJ|56|845047593747
59cw|George Sykes-Kenworthy|gb-eng|A|56|565554575654
1w0o|Ben Farrar|gb-eng|L|53|725237522457
1w0x|Ethan Stiver|ca|FE|53|664553554754
>xh9|Gillingham|en4
4ivu|Bradley Dack|gb-eng|GFIE|64|596465675257
4xke|James Brophy|gb-eng|CIFD|64|855360635570
4zj0|Liam Gordon|gb-sct|B|64|342842466377
5311|Ashley Maynard-Brewer|au|A|64|666163666660
41yg|Garath McCleary|jm|IHKJ|63|706262644961
484y|Kadeem Harris|gb-eng|HCJ|63|835455665260
4wdd|Armani Little|gb-eng|FE|63|786062665864
50g9|Ronan Hale|gb-nir|LH|63|756557642862
4yk3|Robbie McKenzie|gb-eng|EFBG|62|674756555972
569t|Ethan Coleman|gb-eng|EF|62|664755575974
5hwi|Andy Smith|gb-eng|B|62|623444476170
5rfr|Ollie Wright|gb-eng|A|62|645957636461
469z|Omar Beckles|gd|B|61|463142476169
5ns8|Will Goodwin|gb-eng|L|61|626046592872
51mt|Nick Freeman|gb-eng|FDIE|60|645760645552
5ii5|Cameron Antwi|gb-eng|FE|59|634855605666
5vhh|Conor McManus|ie|CH|59|713746545563
1qsu|Samuel Tabares|gb-eng|BDC|58|703344515767
1ujr|Zane Albarus|gb-eng|FDEI|58|714857595560
1nc4|Sheldon Kendall|gy|IHKJ|57|804849602751
1lif|Harry Waldock|gb-eng|FE|55|664752574854
1mjo|Harry Webster|gb-eng|D|55|693342505256
1twd|Sullivan Booth|gb-eng|HLJ|55|785046592943
1uzq|Lennon MacLorg|gb-eng|A|54|555453545553
5ufk|Taite Holtam|gb-eng|A|54|545352545453
1qrk|Cruz Beszant|gb-eng|FE|53|674554565049
1qva|Damien Theodore|gb-eng|HJ|53|794745562851
1rt1|Louie Dayal|gb-eng|L|52|655242532753
1qv9|Logan Dobbs|gb-eng|B|51|622535385062
1t7r|Michael Luxton|gb-eng|FE|50|614749544649
>xha|Bristol Rovers|en4
4yjo|Ciarán Kelly|ie|B|64|543446486275
59wu|Clinton Mola|gb-eng|EBCF|64|694158626274
5n7v|Tommy Leigh|gb-eng|FGE|64|686263655268
5wj7|Fabrizio Cavegn|ch|L|64|786251642362
4axy|Richard Smallwood|gb-eng|FE|63|415663596071
4rqv|Tom James|gb-wls|DCB|63|595963606064
4ybn|Alfie Kilgour|gb-eng|B|63|604644516175
50mr|Jack Aitchison|gb-sct|GF|63|796059653344
55ni|Jack Sparkes|gb-eng|CH|63|684660615764
5b9u|Bobby Kamwa|cm|HJ|63|836055632866
5r75|Shaqai Forde|gb-eng|IGKF|63|805953664063
5v6k|Kofi Balmer|gb-nir|B|63|653648536270
4cuv|Ellis Harrison|gb-wls|LHJ|62|706153614374
4mjz|Ben Purrington|gb-eng|CB|62|684857596065
56hv|Riley Harbottle|gb-eng|B|62|662945486173
5x7w|Ryan De Havilland|gb-eng|EF|62|565259605970
1w6x|Reiss Russell-Denny|gb-eng|FE|61|705762635860
5mrl|Brad Young|gb-eng|A|61|626057636261
4ssk|Macauley Southam-Hales|gb-wls|DI|60|864453595457
4y5d|Joe Quigley|ie|L|60|566046553373
59w0|Promise Omochere|ie|LJH|60|705753594268
5qv2|Mees Rijks|nl|L|60|685949592271
1q5z|Keenan Gough|gb-eng|BFE|59|583747505861
5m70|Ryan Howley|gb-wls|GF|57|674957605059
1nz8|Ollie Dewsbury|gb-wls|HILJ|56|735350562346
1w55|Charlie Binns|gb-eng|A|56|565554565655
>xhb|Accrington|en4
5g8o|Louie Moulden|gb-eng|A|64|636269656364
4sq4|Farrend Rawson|gb-eng|B|63|493241406377
1ng6|Devon Matthews|gb-eng|B|62|612843526172
1pru|Isaac Sinclair|gb-eng|FG|62|775858644966
3l94|Shaun Whalley|gb-eng|LGIF|62|646460644756
4gd0|Cole Stockton|gb-eng|L|62|616352593273
4kvq|Donald Love|gb-sct|DB|61|693553595573
1kwq|Tyler Walton|gb-eng|LG|60|695852583871
4ssl|David Tutonda|cd|C|60|804049585471
53sf|Charlie Brown|gb-eng|DCIH|60|815557615365
53yi|Liam Coyle|gb-nir|FE|60|615256615767
54l3|Stefan Mols|es|IFKG|60|745156614457
5wf8|Connor O'Brien|ie|D|60|792946565464
1p43|Freddie Sass|gb-eng|BC|59|713343535575
40w6|Séamus Conneely|ie|EF|59|354954565962
4n9y|Conor Grant|gb-eng|FECH|59|655661625762
5nk3|Josh Woods|gb-eng|LG|59|775648573266
5vca|Joe Anderson|gb-eng|B|59|523545465865
5xpw|Alex Henderson|gb-eng|GFE|59|715355614567
1kwo|Josh Smith|gb-eng|B|58|662435425769
1uqn|Tom Moore|gb-eng|B|58|613041455770
56am|Kelsey Mooney|gb-eng|L|58|695742552163
5i74|Charlie Caton|gb-wls|L|58|725548583968
1lls|James Rogerson|gb-eng|A|50|515046525148
>xhc|Shrewsbury|en4
5jji|Luca Hoole|gb-wls|BD|64|723255586273
45lo|Sam Clucas|gb-eng|CFHE|63|585864626065
4c9s|Josh Ruffels|gb-eng|BCFE|63|665860626171
4t0u|William Boyle|gb-eng|B|63|432944446177
534t|Sam Stubbs|gb-eng|B|63|602942516178
1k6h|Arkell Jude-Boyd|lc|DI|62|805252575671
4hgo|Tom Anderson|gb-eng|B|62|343341386177
1qqy|Will Brook|gb-eng|A|61|625958626261
55qj|George Lloyd|gb-eng|L|61|805751623572
570e|Tom Sang|gb-eng|FDE|61|615259616071
5pvv|Isaac Fletcher|gb-eng|FHGJ|61|605859595266
4emp|Jack Price|gb-eng|EF|60|434860585959
5bzj|Kevin Berkoe|gb-eng|C|60|803452555363
5rhq|Jay Turner-Cooke|gb-eng|FGIE|60|695560635055
5gmu|Josh Davison|gb-eng|L|59|645744551978
1oa4|Byron Pendleton|gb-eng|DI|58|753745545459
1sbw|Lee Isaac|kr|B|58|573037475769
5zrm|Sam Proctor|gb-eng|A|58|585758595857
1od7|Isaac England|gb-eng|FE|57|664656604853
5oxp|Joseph Gbodé|gb-eng|LHJ|56|845241542068
1qcz|Will Gray|gb-eng|FE|55|694853594856
5fsz|Ricardo Dinanga|ie|IHK|55|795046581648
1vwl|Jeval Thompson-McKenzie|gb-eng|IK|53|794645562850
>xhd|Drogheda United|ie
5uo3|Conor Keeley|ie|B|64|494545396273
5llw|Luke Dennison|us|A|61|626349636262
1qb6|Edwin Agbaje|ie|D|60|714152555567
52o6|Mark Doyle|ie|L|60|635954583053
5838|Brandon Kavanagh|ie|GF|60|614961654542
5h8s|Shane Farrell|ie|FE|60|635260595451
1kqu|James Bolger|ie|B|59|563843405869
1nqa|Owen Lambe|us|DI|59|703757525656
49ji|Ryan Brennan|ie|EF|59|515559545553
52r1|Conor Kane|ie|CH|59|743152555270
5k2s|Andrew Quinn|ie|B|59|623849446156
5t71|Fynn Talley|gb-eng|A|59|615859606157
5vrs|Warren Davis|ie|LIK|59|755750622654
1slp|Jago Godden|nz|EF|58|465154545668
59yc|Alfie Bates|gb-eng|EF|58|665360615357
1non|Leo Burney|us|B|57|512634385668
1pmu|Ethan O'Brien|ie|FE|57|644759584756
5emz|Thomas Oluwa|ie|LHJ|57|745350562160
5svm|Kieran Cruise|ie|CH|56|674653515057
1s56|Jason Bucknor|us|IK|55|564650554960
1v8m|Keegan Ancelin|us|L|55|655345542058
1t3n|Cian O'Connor|ie|LG|53|635239532055
1ttc|Jamie Brennan|ie|C|53|642438415258
1u3p|Sean McGrath|ie|HJ|53|634450522751
1toh|Daniel Mare|ie|IDK|52|632949524859
1mpq|Theo Hennessy|ie|A|51|525251505250
1l6z|Seán McCarthy|ie|C|50|562342514743
>xhe|Kerala Blasters|in
1sfb|Kévin Yoke|fr|JH|63|886156633172
4yyl|Rowllin Borges|in|EF|58|484150495770
5m74|Hormipam Ruivah|in|BD|58|523543505969
5f8r|Aibanbha Dohling|in|CDBE|56|672941475370
1sit|Ebindas Yesudasan|in|FIE|55|694356584656
5je2|Sandeep Singh|in|DCI|55|553342505466
5vbp|Vibin Mohanan|in|FELG|55|544452565256
1sf9|Marlon Roos Trujillo|de|GEF|54|664855554163
1t3j|Fallou Ndiaye|sn|B|54|572329355658
5ngj|Danish Farooq Bhat|in|FEG|54|565154574559
5ott|Sachin Suresh|in|A|54|585655515854
5kce|Arsh Shaikh|in|A|53|535252525353
5o37|Huidrom Singh|in|CHBJ|53|542837505155
5vbq|Nihal Sudeesh|in|HJK|53|615348553452
5vbs|Bikash Yumnam|in|BDC|53|373439355363
5yjd|Freddy Lallawmawma|in|EFB|53|504046504863
1jhy|Korou Singh|in|ILK|52|735044511935
1sgo|Matías Hernández|es|EFB|50|583146464752
1t3k|Jai Quitongo|gb-sct|LKJ|50|585141562552
1kdh|Renthlei Lalthanmawia|in|HIJ|49|695644524651
1kdi|Sreekuttan MS|in|L|49|565242541750
1sgs|Sumit Sharma|in|B|48|532331335050
1tb0|Taison Singh|in|KIH|48|635342492539
1tb1|Karim Benarif|ma|FIE|48|553549484256
5z89|Yoihenba Meitei|in|EF|48|533947473957
1npk|Salahudheen Koyambravan|in|FE|47|634350503452
>xhf|Rochdale|en4
4lyo|Emmanuel Dieseruvwe|gb-eng|L|63|676248572778
51c6|Jonny Smith|gb-eng|IK|63|845858663741
55s0|Harvey Gilmour|gb-eng|FE|63|675560645863
5l4t|Cian Hayes|ie|IHKJ|63|805356662845
4sct|Laurence Maguire|gb-eng|B|62|603649546271
51b6|Ryan East|gb-eng|FEG|62|655461635664
5839|Sam Sherring|gb-eng|B|62|723145506172
5hw8|Sam Beckwith|gb-eng|B|62|654051506171
5n3f|Baba Adeeko|ie|EF|62|654758635761
4bty|Ethan Ebanks-Landell|gb-eng|B|61|483947476076
1m3v|Nils Ramming|se|A|60|625263636258
1n2x|Zain Silcott-Duberry|gb-eng|HIJK|60|725657613354
1s88|Kane Taylor|gb-eng|FIG|60|715462635661
1u4f|Casey Pettit|gb-eng|EF|60|665160595664
4w2a|Tobi Adebayo-Rowling|gb-eng|DI|60|744956585464
529q|Devante Rodney|gb-eng|LHIJ|60|845952602965
56i7|Edward Francis|gb-eng|FEB|60|645559595868
56w4|Luke Hannant|gb-eng|HICD|60|715455615063
5fzj|Dan Moss|gb-eng|CDHI|60|674251555669
5y3b|Dajaune Brown|jm|L|60|715949611955
1o9u|Kaiden Wilson|gb-eng|B|59|722942485869
2jjq|Ian Henderson|gb-eng|L|59|426255593655
5v27|Bryant Bilongo|gb-eng|CH|59|734651595563
5r9x|Sam Waller|gb-eng|A|56|575555565756
1vnj|Jake Spaven|gb-eng|A|54|555352545553
>xhg|Hyderabad FC|in
51t7|Ousmane Fané|fr|EF|63|574656566078
5bla|Ashutosh Mehta|in|DIB|58|583346515468
1sow|Matija Babović|rs|L|57|566048503060
58s1|Abdul-Halik Hudu|gh|FHE|56|664754625052
5y67|Ramhlunchhunga Ramhlunchhunga|in|HIJK|56|674250583943
1tc1|Julio Rivas|py|LKJ|55|605842551760
5ka1|Ayush Adhikari|in|EF|55|584550555061
1lws|Clarence Savio Fernandes|in|CBE|54|733342524747
5k80|Vishal Yadav|in|A|54|555353555554
5otq|Lalrinliana Hnamte|in|FHEJ|54|534353544365
5z1l|Muhammed Rafi|in|BDCE|54|512534465460
1lz4|Sourav K|in|KLI|53|675145562347
1rih|Gou Hangshing|in|DIE|53|602837455244
1iit|Joseph Sunny|in|LGKF|52|545442561740
4gv5|Karanjit Singh|in|A|52|505050525051
5swn|Manoj Mohammad|in|CBE|52|553038484964
1kw4|Alan Saji|in|LK|51|745035521848
1kw5|Sanatomba Singh|in|CB|51|733039454849
1sg1|Augustine Lalrochana|in|KHI|51|685142552137
5yp3|Mohammed Azhar|in|FCE|50|563847504752
1kcv|Nora Fernandes|in|A|49|475152504752
1sg2|Yohann Victor Britto|in|L|49|655037441857
5yoq|Mohammed Aimen|in|HJK|49|584545502751
1rs1|Akshat Mehra|in|B|48|582226335056
>xhh|Dundalk|ie
5akr|Conor Kearns|ie|A|63|626260636264
4cdj|Daryl Horgan|ie|HIJK|62|745659663051
55jt|Tyreke Wilson|ie|CF|61|645160615658
58ip|Danny Mullen|gb-sct|L|60|665949624460
4yye|Trevor Clarke|ie|HC|59|735455595461
5814|Bobby Burns|gb-nir|CBEH|59|655155575658
5dt6|Tom Grivosti|gb-eng|B|59|443742456154
4cjl|Keith Buckley|ie|EDF|58|345456565858
4kqm|Rob Cornwall|ie|B|58|332846475865
4pp1|Declan McDaid|gb-sct|IHKJ|58|715352644152
56en|John Ross Wilson|ie|DI|58|584253545663
5lm0|Aodh Dervin|ie|EFI|58|604853575465
1s53|Ronan Teahan|ie|GF|57|604854584656
5ntj|Mayowa Animasahun|ie|B|57|502140355665
1s52|Harvey Warren|ie|B|56|582739465562
590k|Enda Minogue|ie|A|56|565556575653
1iw7|Leonardo Gaxha|al|LI|55|715546592646
1kbd|Norman Garbett|nz|IHK|55|744846572442
1mbp|Sean Spaight|ie|CB|55|542642455651
1s54|Harry Groome|ie|EF|55|604556565047
1sln|Shane Tracey|ie|GF|55|644952565055
1mbo|TJ Molloy|ie|LI|54|655344572760
1pwj|Egor Vassenin|ie|B|54|572643475555
4fbd|Conor O'Keeffe|ie|DBE|54|552643435654
1jef|Luke Mulligan|ie|BD|52|502736455449
1iwa|Cian Dillon|ie|L|51|625041472445
3098|Peter Cherrie|gb-sct|A|51|505152495052
>xhi|Newport County|en4
1p42|Lee Jenkins|gb-wls|B|62|662842476171
4z3m|Kyle Cameron|gb-sct|B|62|533846546174
4kgv|Cameron Norman|gb-eng|DBI|61|674756565676
4tl1|Christian Doidge|gb-wls|L|61|496149573572
50j6|Jordan Wright|gb-eng|A|61|616059626160
5eoh|Cameron Evans|gb-wls|EDBF|61|664254555971
1ka3|Joe Thomas|gb-wls|D|60|714548575563
4ztm|Matt Smith|gb-wls|FEG|60|665561645662
52cx|Jake Turner|gb-eng|A|60|606158616059
56xe|Harrison Biggins|gb-eng|FGE|60|545259615664
5g8d|Ciarán Brennan|ie|BEF|60|632444456067
5imz|Kieron Evans|gb-wls|EFG|60|735258625559
5jj1|Ged Garner|gb-eng|L|60|706048592366
5yk9|Tom Davies|gb-wls|C|60|743956585460
1slh|Cole Jarvis|gb-wls|IGK|58|755451603562
5vqa|Dan Sassi|gb-eng|BE|58|583039425669
1s5y|James Crole|gb-wls|L|57|735647553466
1uoa|Shaquille Gwengwe|mw|LK|57|745639562962
1uq9|Yahya Bamba|fr|HIJK|57|795250582856
5suc|Shaun MacDonald|gb-eng|A|57|555756565557
5lr5|Keenan Patten|gb-wls|EF|55|674451525357
1of5|Moses Alexander-Walker|gb-eng|KGI|53|715241541949
1u0q|Harri Pugh|gb-wls|EF|53|674351535159
>xhj|Galway United|ie
4dmx|Anthony O'Connor|ie|B|62|514251506079
1iw4|David Hurley|ie|GEF|61|635858614560
4vuf|Kris Twardek|ca|IHK|61|765455605366
5zox|Frantz Pierrot|ht|L|60|635943532571
4jnu|Dylan Connolly|ie|IK|59|855054603360
5xno|Hugo Cunha|pt|A|59|605759616059
5zog|Leigh Kavanagh|ie|B|59|452843435964
1iw6|Ed McCarthy|ie|HIFC|58|715454584846
1nwr|Connor Barratt|ie|DBE|58|652944475862
1roa|Lee Devitt|ie|C|58|665459605451
4az0|Jimmy Keohane|ie|EDIF|58|545456585369
4w0c|Killian Brouder|ie|B|58|512244415770
52hb|Aaron Bolger|ie|EF|58|564856555656
56hm|Matty Wolfe|gb-eng|EF|58|555054565559
5h10|Gianfranco Facchineri|ca|B|58|532946505863
4ams|Stephen Walsh|ie|L|57|435853564264
5r74|Vincent Angelini|gb-sct|A|57|535551605357
5s1b|Wasiri Williams|gb-eng|BD|57|582843495558
1iw1|Francely Lomboto|ie|LI|56|675348552658
1j2r|Axel Piesold|gb-eng|GF|56|595255565356
1pqp|Dara McGuinness|ie|LIK|56|685542551756
5lat|Al-Amin Kazeem|gb-eng|CH|56|634249565261
1quc|MacDarragh Scanlon|ie|A|53|525352545251
1u3q|James Morahan|ie|B|53|622838445360
>xhk|Punjab FC|in
5fqg|Arshdeep Singh|in|A|59|546061605460
506t|Vinit Rai|in|FE|57|405556545569
5fru|Princeton Rebello|in|EGF|56|524353585060
5jzb|Nikhil Prabhu|in|EFG|55|404449555256
5psw|Ricky Shabong|in|EFG|55|414646555064
5frg|Ninthoi Meetei|in|IKH|54|864247562946
5otu|Bijoy Varghese|in|B|54|562431395366
5tag|Muhammed Uvais|in|CBH|54|513442495566
5ynk|Suresh Meitei|in|BDCE|54|432227345656
5z8d|Manglenthang Kipgen|in|IFKG|54|545052563340
1kdk|Bikash Sagolsem|in|JKGH|53|765140582441
5hrl|Leon Augustine|in|IDF|53|794247522652
5o7q|Gurkirat Singh|in|LJH|52|635641522761
5wpu|Khaimin Lhungdim|in|DIFK|52|554547514857
1kpi|Nishchal Chandan|in|BDC|51|522729425357
1tu3|Aryaman Bengani|in|A|50|475848524745
5ka2|Muheet Shabir|in|A|50|495046514952
1l3l|Muhammad Suhail|in|IHGK|49|584943532047
1nvu|Vishal Yadav|in|HIJ|49|654642522647
1l3k|Singamayum Shami|in|IFK|48|563848494652`;
