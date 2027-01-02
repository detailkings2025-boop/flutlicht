// ===== Formationen, Nebenpositionen und Spielberechnung =====
// Jede Formation: Position und Platz auf dem Feld in Prozent (oben = Angriff)
const FORM={11:{
 '4-3-3':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,56 ZM26,49 ZM74,49 LF16,22 RF84,22 ST50,12',
 '4-2-3-1':'TW50,90 LV14,70 ZIV37,75 ZIV63,75 RV86,70 ZDM32,55 ZM68,52 ZOM50,36 LF15,26 RF85,26 ST50,12',
 '4-4-2':'TW50,90 LV13,70 ZIV37,75 ZIV63,75 RV87,70 LM13,42 ZM38,50 ZM62,50 RM87,42 ST35,14 ST65,14',
 '4-1-2-1-2':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,57 ZM24,46 ZM76,46 ZOM50,34 ST33,13 ST67,13',
 '3-5-2':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM11,49 ZDM36,56 ZM64,53 RM89,49 ZOM50,35 ST33,13 ST67,13',
 '3-4-3':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM12,51 ZM37,52 ZM63,52 RM88,51 LF17,23 RF83,23 ST50,12',
 '5-3-2':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZDM50,51 ZM25,46 ZM75,46 ST34,14 ST66,14',
 '4-1-4-1':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,58 LM13,37 ZM37,43 ZM63,43 RM87,37 ST50,13',
 '4-4-1-1':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 LM13,44 ZM38,52 ZM62,52 RM87,44 ZOM50,31 ST50,12',
 '4-3-2-1':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,57 ZM25,50 ZM75,50 ZOM32,29 ZOM68,29 ST50,11',
 '4-2-4':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZM36,50 ZM64,50 LF13,25 RF87,25 ST36,13 ST64,13',
 '4-2-2-2':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM35,56 ZDM65,56 ZOM22,34 ZOM78,34 ST36,13 ST64,13',
 '3-4-1-2':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM11,49 ZM37,54 ZM63,54 RM89,49 ZOM50,34 ST33,13 ST67,13',
 '3-4-2-1':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM11,49 ZM37,53 ZM63,53 RM89,49 ZOM29,28 ZOM71,28 ST50,11',
 '5-4-1':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 LM14,40 ZM38,49 ZM62,49 RM86,40 ST50,13',
 '5-2-3':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZM36,48 ZM64,48 LF17,24 RF83,24 ST50,12',
 '4-3-3 Flach':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZM24,49 ZM50,54 ZM76,49 LF16,22 RF84,22 ST50,12',
 '4-3-3 Defensiv':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM35,57 ZDM65,57 ZM50,46 LF16,22 RF84,22 ST50,12',
 '4-3-3 Offensiv':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZM33,53 ZM67,53 ZOM50,37 LF16,22 RF84,22 ST50,12',
 '4-3-3 Falsche Neun':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,57 ZM26,49 ZM74,49 LF16,20 RF84,20 MS50,21',
 '4-2-1-3':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM35,57 ZDM65,57 ZOM50,38 LF16,22 RF84,22 ST50,12',
 '4-2-3-1 Eng':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM35,57 ZDM65,57 ZOM24,36 ZOM50,33 ZOM76,36 ST50,12',
 '4-2-3-1 Breit':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM35,57 ZDM65,57 LM13,37 ZOM50,34 RM87,37 ST50,12',
 '4-1-2-1-2 Breit':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,57 LM14,45 RM86,45 ZOM50,34 ST34,13 ST66,13',
 '4-1-3-2':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM50,58 LM13,42 ZM50,45 RM87,42 ST34,13 ST66,13',
 '4-3-1-2':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZM24,50 ZM50,54 ZM76,50 ZOM50,34 ST34,13 ST66,13',
 '4-4-2 Halten':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 LM13,43 ZDM37,55 ZDM63,55 RM87,43 ST34,13 ST66,13',
 '4-5-1':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 LM12,42 ZOM33,36 ZM50,52 ZOM67,36 RM88,42 ST50,13',
 '4-5-1 Flach':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 LM12,43 ZM30,49 ZM50,54 ZM70,49 RM88,43 ST50,13',
 '4-6-0':'TW50,90 LV13,69 ZIV37,75 ZIV63,75 RV87,69 ZDM36,57 ZDM64,57 LM13,39 ZOM50,37 RM87,39 MS50,21',
 '3-1-4-2':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 ZDM50,58 LM11,46 ZM36,47 ZM64,47 RM89,46 ST34,13 ST66,13',
 '3-5-1-1':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM11,47 ZDM50,57 ZM30,50 ZM70,50 RM89,47 ZOM50,31 ST50,12',
 '3-4-3 Raute':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 ZDM50,58 LM12,46 RM88,46 ZOM50,37 LF16,22 RF84,22 ST50,12',
 '3-3-4':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 ZDM50,57 ZM25,51 ZM75,51 LF13,24 RF87,24 ST36,13 ST64,13',
 '3-6-1':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LM11,45 ZDM36,57 ZDM64,57 RM89,45 ZOM31,34 ZOM69,34 ST50,12',
 '3-3-3-1':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LAV12,56 ZDM50,57 RAV88,56 LF15,30 ZOM50,34 RF85,30 ST50,12',
 '3-3-1-3':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 LAV12,55 ZDM50,57 RAV88,55 ZOM50,37 LF16,22 RF84,22 ST50,12',
 '3-2-4-1':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 ZDM36,58 ZDM64,58 LM11,38 ZOM34,35 ZOM66,35 RM89,38 ST50,12',
 '3-2-2-3':'TW50,90 ZIV24,74 ZIV50,71 ZIV76,74 ZDM35,58 ZDM65,58 ZOM33,36 ZOM67,36 LF16,22 RF84,22 ST50,12',
 '2-3-5':'TW50,90 ZIV36,75 ZIV64,75 LAV13,57 ZDM50,58 RAV87,57 LF13,23 ZOM32,30 ZOM68,30 RF87,23 ST50,12',
 '5-2-1-2':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZM36,50 ZM64,50 ZOM50,35 ST34,13 ST66,13',
 '5-2-2-1':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZDM36,52 ZDM64,52 ZOM29,31 ZOM71,31 ST50,12',
 '5-3-1-1':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZDM50,53 ZM25,47 ZM75,47 ZOM50,31 ST50,13',
 '5-4-1 Raute':'TW50,90 LAV11,63 ZIV30,75 ZIV50,70 ZIV70,75 RAV89,63 ZDM50,54 ZM25,45 ZM75,45 ZOM50,34 ST50,13',
 '6-3-1':'TW50,90 LAV9,62 ZIV25,74 ZIV42,71 ZIV58,71 ZIV75,74 RAV91,62 ZDM50,51 ZM27,46 ZM73,46 ST50,13'},
 5:{'1-1-2':'TW50,89 ZIV37,69 ZM62,46 LF20,26 ST56,14','2-1-1':'TW50,89 ZIV28,68 ZIV72,68 ZM50,42 ST50,14','1-2-1':'TW50,89 ZIV50,69 ZM26,44 ZM74,44 ST50,14','1-0-3':'TW50,89 ZIV50,66 LF18,30 RF82,30 ST50,14',
 '2-2':'TW50,89 ZIV28,66 ZIV72,66 ST32,18 ST68,18',
 '3-0-1':'TW50,89 LM18,62 ZIV50,70 RM82,62 ST50,16',
 '1-1-1-1':'TW50,89 ZIV50,71 ZDM50,53 ZOM50,34 ST50,14',
 '0-3-1':'TW50,89 ZDM50,62 LM19,38 RM81,38 ST50,14',
 '2-1-1 Falsche Neun':'TW50,89 ZIV28,68 ZIV72,68 ZM50,44 MS50,20',
 '1-2-1 Breit':'TW50,89 ZIV50,69 LM18,42 RM82,42 ST50,14',
 '2-0-1-1':'TW50,89 ZIV28,67 ZIV72,67 ZOM50,34 ST50,14',
 '1-1-2 Spitzen':'TW50,89 ZIV50,70 ZDM50,52 ST33,17 ST67,17'}};
for(const n in FORM)for(const k in FORM[n]){const a=FORM[n][k].split(' ').map(s=>[s.match(/^[A-Z]+/)[0],s.replace(/^[A-Z]+/,'').split(',').map(Number)]);const us=new Set(),no={TW:[1],RV:[2],RAV:[2],LV:[3],LAV:[3],ZIV:[4,5,15,12],ZDM:[6,16],ZM:a.some(x=>x[0]==='ZDM')?[8,14]:[6,8,14],ZOM:[10,20,18],LF:[11],LM:[11,17],RF:[7],RM:[7,21],MS:[9],ST:[9,19]},nr=p=>{const z=[...no[p],...Array(23).keys()].find(v=>v&&!us.has(v));us.add(z);return z};FORM[n][k]={f:a.map(x=>x[0]),xy:a.map(x=>x[1]),no:a.map(x=>nr(x[0]))}}
// Echte Nebenpositionen bekannter Spieler. Alle anderen bekommen die üblichen Nachbarpositionen.
const SIDE={LV:'Alessandro Bastoni,David Alaba,Javier Zanetti,João Cancelo,Konrad Laimer,Thomas Vermaelen',RV:'Federico Valverde,Éder Militão,Carles Puyol,Sergio Ramos,Jérôme Boateng,Javier Zanetti,Benedikt Höwedes,Emre Can,Ibrahima Konaté,Ronald Araújo',
 ZIV:'Riccardo Calafiori,Jules Koundé,Jurriën Timber,Franz Beckenbauer,Aurélien Tchouaméni,Emre Can,Frank Rijkaard,Casemiro,Lothar Matthäus,Javi Martínez,Benjamin Pavard',
 ZDM:'Philipp Lahm,Javier Mascherano,Konrad Laimer,Franz Beckenbauer,Federico Valverde,Marcel Sabitzer,Michael Ballack,David Alaba',
 ZM:'David Alaba,Reece James,Javier Zanetti,Philipp Lahm,Trent Alexander-Arnold,Javier Mascherano,Konrad Laimer,Kevin De Bruyne,Bruno Fernandes,Martin Ødegaard,Arda Güler,Ruud Gullit,Can Uzun,Morgan Rogers,Zinédine Zidane',
 ZOM:'Pedri,Jude Bellingham,Kai Havertz,Thomas Müller,Lionel Messi,Francesco Totti,Paulo Dybala,Frank Lampard,Andrés Iniesta,Michael Ballack,Désiré Doué,Christopher Nkunku,Wayne Rooney,Julián Álvarez,Michael Olise,Mario Götze',
 LF:'Kylian Mbappé,Neymar,Thierry Henry,Marcus Thuram,Alphonso Davies,Rodrygo,Florian Wirtz,Jamal Musiala,Andrés Iniesta,Phil Foden,Cristiano Ronaldo,Eberechi Eze,Serge Gnabry,Leroy Sané,David Villa,Ferran Torres,Noni Madueke',
 RF:'Raphinha,Phil Foden,Bernardo Silva,Achraf Hakimi,Jeremie Frimpong,Thomas Müller,Bradley Barcola,Antoine Griezmann,Dani Alves,Dani Olmo,Arda Güler,Federico Valverde,Cole Palmer',
 ST:'Raphinha,Marcus Rashford,Lionel Messi,Heung-min Son,Mohamed Salah,Ousmane Dembélé,Sadio Mané,Kai Havertz,Lukas Podolski,Francesco Totti,Alessandro Del Piero,Johan Cruyff,Bryan Mbeumo,Diego Maradona,André Schürrle,Karim Adeyemi,Omar Marmoush',
 // Außen im Mittelfeld: nur wer das im Profifußball wirklich gespielt hat
 LM:'Franck Ribéry,Gareth Bale,Heung-min Son,Sadio Mané,Ivan Perišić,Ángel Di María,Kingsley Coman,Alphonso Davies,Florian Wirtz,Jamal Musiala,Andrés Iniesta,Marcel Sabitzer,Javier Zanetti,David Alaba,Nuno Mendes,Theo Hernández,Federico Dimarco,Alejandro Grimaldo,Jordi Alba,Marcelo,Paulo Sousa,Zinédine Zidane,Deco,Bernardo Silva,Fabian Reese,Luis Díaz,Nico Williams,Maximilian Mittelstädt,Roberto Carlos,Gianluca Zambrotta,Christian Ziege,Filip Kostić,Rafael Guerreiro,Raphaël Guerreiro,Kai Havertz,Alex Baena,Tim Borowski,Zé Roberto,Michael Ballack,Saúl Ñíguez,Joe Cole,Andreas Brehme,Mehmet Scholl,Said El Mala',
 RM:'Federico Valverde,Bernardo Silva,Thomas Müller,Bukayo Saka,Ángel Di María,Ritsu Doan,Serge Gnabry,Konrad Laimer,Joshua Kimmich,Dani Alves,Achraf Hakimi,Jeremie Frimpong,Philipp Lahm,Kevin De Bruyne,Cafu,Javier Zanetti,Trent Alexander-Arnold,Phil Foden,Cole Palmer,James Rodríguez,Leroy Sané,Gareth Bale,Bastian Schweinsteiger,Arjen Robben,Denzel Dumfries,Jesús Navas,Luis Enrique,Marcos Llorente,Jadon Sancho,Dominik Szoboszlai,Ruud Gullit,Steven Gerrard,Juan Cuadrado,Emil Forsberg,Ridle Baku,Kevin Kampl,Michael Ballack,Jonas Hofmann',
 LAV:'Alphonso Davies,Federico Dimarco,Alejandro Grimaldo,Nuno Mendes,Theo Hernández,Jordi Alba,Marcelo,Roberto Carlos,Ivan Perišić,Filip Kostić,David Raum,Robin Gosens,Andreas Brehme,Christian Ziege,Ashley Cole,David Alaba,Raphaël Guerreiro,Maximilian Mittelstädt,Destiny Udogie,Marc Cucurella,Gianluca Zambrotta,Milos Kerkez,Andrew Robertson,Kingsley Coman',
 RAV:'Achraf Hakimi,Jeremie Frimpong,Denzel Dumfries,Dani Alves,Cafu,Trent Alexander-Arnold,Reece James,Joshua Kimmich,Philipp Lahm,Konrad Laimer,Javier Zanetti,Jules Koundé,João Cancelo,Ridle Baku,Federico Valverde,Dani Carvajal,Pedro Porro,Kyle Walker,Josip Stanišić,Gianluca Zambrotta,Ansgar Knauff,Ritsu Doan',
 // Falsche Neun: lässt sich fallen und spielt mit
 MS:'Lionel Messi,Francesco Totti,Roberto Firmino,Karim Benzema,Harry Kane,Johan Cruyff,Cesc Fàbregas,Mario Götze,Thomas Müller,Kai Havertz,Antoine Griezmann,Paulo Dybala,Alessandro Del Piero,Ousmane Dembélé,Cole Palmer,Florian Wirtz,Jamal Musiala,Phil Foden,Dennis Bergkamp,Ronaldinho,Roberto Baggio,Zlatan Ibrahimović,Wayne Rooney,Dani Olmo,Christopher Nkunku,Michael Laudrup,Diego Maradona,Pelé,Julián Álvarez,Kenan Yıldız,Lars Stindl,Gonçalo Ramos,Nick Woltemade,Mikel Oyarzabal,Alfredo Di Stéfano'};
const SIDEOF={};for(const p in SIDE)for(const n of SIDE[p].split(','))(SIDEOF[n]??=[]).push(p);for(const n in WIDE)for(const p of WIDE[n])(SIDEOF[n]??=[]).includes(p)||SIDEOF[n].push(p);
// Abzug, wenn jemand auf einer fremden Position spielt. Flügelstürmer verlieren auf der Außenbahn im Mittelfeld deutlich
const NEAR={TW:{},LV:{LAV:2,LM:7,ZIV:6,RV:6,RAV:7,LF:10},RV:{RAV:2,RM:7,ZIV:6,LV:6,LAV:7,RF:10},ZIV:{RV:7,LV:7,ZDM:7,ZM:10,LAV:10,RAV:10},LAV:{LV:2,LM:3,LF:7,RAV:6},RAV:{RV:2,RM:3,RF:7,LAV:6},ZDM:{ZM:4,ZIV:6},ZM:{ZDM:4,ZOM:4,ZIV:10,LM:7,RM:7},
 ZOM:{ZM:4,MS:4,LF:6,RF:6,LM:7,RM:7,ST:7},LM:{LF:3,LAV:5,RM:4,ZM:6,ZOM:5,LV:9,RF:6},RM:{RF:3,RAV:5,LM:4,ZM:6,ZOM:5,RV:9,LF:6},LF:{RF:4,LM:7,ZOM:6,ST:5,MS:6,RM:9,LAV:11},RF:{LF:4,RM:7,ZOM:6,ST:5,MS:6,LM:9,RAV:11},MS:{ST:3,ZOM:3,LF:5,RF:5},ST:{MS:4,LF:7,RF:7,ZOM:8}};
// Zwei gleichwertige Hauptpositionen
const MAIN2={'Joshua Kimmich':'ZDM','Pavel Nedvěd':'LM','Ryan Giggs':'LM','David Beckham':'RM','Luís Figo':'RM','Jakub Błaszczykowski':'RM','Jeremie Frimpong':'RAV','Alejandro Grimaldo':'LAV','Federico Dimarco':'LAV','Achraf Hakimi':'RAV','Roberto Firmino':'MS','Ansgar Knauff':'RM'},isMain=(p,pos)=>p.pos[0]===pos||MAIN2[p.n]===pos;
// Stärke eines Spielers auf einer Position
function effR(p,pos){if(!p)return 55;if(isMain(p,pos))return p.r;if(p.pos.includes(pos))return p.key?p.r:p.r-2;if(SIDEOF[p.n]?.includes(pos))return p.r-3;const d=NEAR[p.pos[0]][pos];return d?p.r-d:pos==='TW'||p.pos[0]==='TW'?35:Math.max(50,p.r-16)}
// 5 gegen 5: Wer sonst am Flügel oder hinter der Spitze spielt, kommt auf dem kleinen Feld auch ganz vorn zurecht. Ein Verteidiger nicht.
// Ganz vorn in der Mitte gilt das nur für die, die Stürmer auch können (Raphinha, Luis Díaz, Gnabry). Olise oder Yamal verlieren dort 7 Punkte
const V5={LF:2,RF:2,ZOM:2,LM:3,RM:3,ST:4,ZM:6},eff5=(p,pos)=>p&&V5[p.pos[0]]&&/^(ST|MS|LF|RF)$/.test(pos)?Math.max(effR(p,pos),p.r-(/^(ST|MS)$/.test(pos)&&p.pos[0]!=='ST'&&!kann(p,pos)?7:V5[p.pos[0]])):effR(p,pos);
// Wer darf für eine Position angeboten werden? Hauptposition oder dort wirklich zu Hause
// Kann er dort spielen (grün oder gelb)? Dann zählt er voll für die Chemie, nur sein Rating sinkt
const spielbar=(p,pos)=>kann(p,pos)||pos!=='TW'&&p.pos[0]!=='TW'&&effR(p,pos)>=p.r-8;
const kann=(p,pos)=>effR(p,pos)>=p.r-3&&pos!=='TW'||p.pos[0]===pos;
// Karten nach Position, einmal sortiert
const kpos=pos=>{const t=aktuN().t;if(KPOS.t!==t){for(const k in KPOS)delete KPOS[k];KPOS.t=t}return KPOS[pos]??=KARTE.filter(p=>p.ev!=='goat'&&aktuell(p)&&kann(p,pos))};
const sideList=(p,e=effR)=>[p.pos[0],...['LV','LAV','ZIV','RAV','RV','ZDM','ZM','ZOM','LM','RM','LF','RF','MS','ST'].filter(x=>x!==p.pos[0]&&e(p,x)>p.r-7).sort((a,b)=>e(p,b)-e(p,a)).slice(0,4)].map(x=>[x,e(p,x)]);

// ===== Taktik je Formation =====
// n Name, d Beschreibung. Werte steuern nur das Verhalten auf dem Feld:
// line Höhe der Abwehr, ph bis wohin gepresst wird, p2 zweiter Mann presst, w Breite, dir Zug nach vorn, cnt Konter, ov Außenverteidiger rücken auf, comp Kompaktheit, safe Sicherheit im Pass, b Ausgleich, damit keine Formation im Schnitt besser ist
const TAC={11:{
 '4-3-3':{n:'Pressing',d:'Früh draufgehen, schnell über die Flügel',line:4,ph:70,p2:1,w:1.05,dir:.5,cnt:.3,ov:8,comp:1,safe:.5,b:0.4},
 '4-2-3-1':{n:'Ballbesitz',d:'Ruhig aufbauen, der Zehner sucht die Lücke',line:2,ph:60,p2:0,w:1,dir:.35,cnt:.3,ov:7,comp:1,safe:.8,b:0.45},
 '4-4-2':{n:'Flügelspiel',d:'Zwei kompakte Reihen, Flanken auf zwei Stürmer',line:0,ph:55,p2:0,w:1.12,dir:.65,cnt:.5,ov:5,comp:.9,safe:.5,b:0},
 '4-1-2-1-2':{n:'Kurzpass',d:'Eng durchs Zentrum, außen offen',line:2,ph:62,p2:0,w:.8,dir:.45,cnt:.3,ov:12,comp:.92,safe:.7,b:0.1},
 '3-5-2':{n:'Überzahl',d:'Fünf Mann im Mittelfeld, Platz hinter den Außen',line:1,ph:62,p2:0,w:1.1,dir:.5,cnt:.4,ov:16,comp:.95,safe:.6,b:0.31},
 '3-4-3':{n:'Volle Offensive',d:'Viele Leute vorn, hinten anfällig für Konter',line:6,ph:72,p2:1,w:1.1,dir:.65,cnt:.3,ov:15,comp:1.05,safe:.4,b:0.6},
 '5-3-2':{n:'Konter',d:'Tief stehen, Ball gewinnen, sofort nach vorn',line:-3,ph:48,p2:0,w:1,dir:.75,cnt:1,ov:12,comp:.88,safe:.45,b:0.08},
 '4-1-4-1':{n:'Kontrolle',d:'Ein Abräumer, davor vier Mann im Mittelfeld',line:1,ph:58,p2:0,w:1.05,dir:0.4,cnt:0.35,ov:6,comp:0.95,safe:0.7,b:-0.22},
 '4-4-1-1':{n:'Absichern',d:'Zwei dichte Reihen, der Zehner hängt hinter der Spitze',line:-1,ph:54,p2:0,w:1.05,dir:0.55,cnt:0.6,ov:5,comp:0.9,safe:0.6,b:0},
 '4-3-2-1':{n:'Tannenbaum',d:'Zwei Zehner spielen eng hinter dem Stürmer',line:1,ph:58,p2:0,w:0.85,dir:0.45,cnt:0.4,ov:11,comp:0.92,safe:0.65,b:-0.06},
 '4-2-4':{n:'Brechstange',d:'Vier Angreifer, das Mittelfeld ist dünn besetzt',line:4,ph:68,p2:1,w:1.1,dir:0.75,cnt:0.4,ov:7,comp:1.05,safe:0.35,b:.12},
 '4-2-2-2':{n:'Umschalten',d:'Zwei Sechser sichern, vorne wird gewirbelt',line:3,ph:68,p2:1,w:0.95,dir:0.65,cnt:0.6,ov:9,comp:1,safe:0.5,b:0},
 '3-4-1-2':{n:'Spielmacher',d:'Alles läuft über den Zehner, zwei Spitzen warten',line:2,ph:62,p2:0,w:1.05,dir:0.55,cnt:0.4,ov:14,comp:0.95,safe:0.55,b:0},
 '3-4-2-1':{n:'Dominanz',d:'Viel Ballbesitz und zwei Freigeister zwischen den Reihen',line:4,ph:66,p2:1,w:1.08,dir:0.45,cnt:0.3,ov:14,comp:1,safe:0.7,b:0},
 '5-4-1':{n:'Mauern',d:'Neun Mann hinter dem Ball, vorne hofft einer',line:-4,ph:44,p2:0,w:1,dir:0.65,cnt:0.9,ov:7,comp:0.86,safe:0.5,b:0},
 '5-2-3':{n:'Blitzangriff',d:'Hinten zu fünft, vorne drei schnelle Leute',line:-2,ph:50,p2:0,w:1.1,dir:0.8,cnt:0.9,ov:8,comp:0.92,safe:0.4,b:0.25}},
5:{
 '1-1-2':{n:'Offensive',d:'Zwei Leute vorn, viel Druck',line:4,ph:75,p2:0,w:1.05,dir:.6,cnt:.3,ov:5,comp:1,safe:.5,b:0.3},
 '2-1-1':{n:'Konter',d:'Hinten sicher stehen, dann schnell umschalten',line:-4,ph:45,p2:0,w:1,dir:.7,cnt:1,ov:8,comp:.9,safe:.5,b:0.6},
 '1-2-1':{n:'Kurzpass',d:'Raute mit vielen Anspielstationen',line:1,ph:60,p2:0,w:1,dir:.4,cnt:.4,ov:4,comp:.95,safe:.75,b:-0.6},
 '1-0-3':{n:'Alles nach vorn',d:'Drei Stürmer, hinten fast offen',line:6,ph:85,p2:1,w:1.1,dir:.7,cnt:.3,ov:4,comp:1.05,safe:.35,b:0},
 '2-2':{n:'Lange Bälle',d:'Hinten zwei, vorne zwei, das Mittelfeld wird überspielt',line:0,ph:60,p2:0,w:1,dir:0.75,cnt:0.6,ov:4,comp:1,safe:0.45,b:0.3},
 '3-0-1':{n:'Bollwerk',d:'Drei Verteidiger und einer, der vorne lauert',line:-5,ph:42,p2:0,w:1,dir:0.75,cnt:1,ov:12,comp:0.88,safe:0.5,b:-0.35},
 '1-1-1-1':{n:'Achse',d:'Alle durch die Mitte, kurze Wege',line:1,ph:62,p2:0,w:0.9,dir:0.5,cnt:0.4,ov:4,comp:0.95,safe:0.65,b:0},
 '0-3-1':{n:'Alles oder nichts',d:'Ohne Verteidiger, dafür immer Druck',line:5,ph:80,p2:1,w:1.1,dir:0.65,cnt:0.4,ov:4,comp:1.02,safe:0.45,b:0}}};
// Weitere Formationen: übernehmen das Verhalten einer verwandten und ändern nur, was sie ausmacht
const TACX={11:{'4-3-3 Flach':['4-3-3','Gleichgewicht','Drei Achter teilen sich die Arbeit',{}],
 '4-3-3 Defensiv':['4-3-3','Doppelsechs','Zwei Abräumer halten den Flügeln den Rücken frei',{line:1,ph:60,p2:0,cnt:0.5}],
 '4-3-3 Offensiv':['4-3-3','Sturmlauf','Ein Zehner hinter drei Angreifern',{line:5,dir:0.6}],
 '4-3-3 Falsche Neun':['4-2-3-1','Falsche Neun','Die Spitze lässt sich fallen, die Flügel stoßen hinein',{line:3,safe:0.8}],
 '4-2-1-3':['4-2-3-1','Direktspiel','Zwei sichern ab, der Zehner füttert drei Spitzen',{dir:0.6,cnt:0.5}],
 '4-2-3-1 Eng':['4-2-3-1','Zehnerraum','Drei Spielmacher auf engem Raum',{w:0.85,ov:11}],
 '4-2-3-1 Breit':['4-2-3-1','Breite','Außen viel Platz, Doppelsechs in der Mitte',{w:1.1,line:1}],
 '4-1-2-1-2 Breit':['4-1-2-1-2','Breite Raute','Raute mit echten Außenspielern',{w:1.08,ov:6,safe:0.6}],
 '4-1-3-2':['4-4-2','Sturmduo','Ein Abräumer sichert, fünf greifen an',{line:3,ph:64}],
 '4-3-1-2':['4-1-2-1-2','Zentrum','Drei Achter und ein Zehner machen die Mitte dicht',{line:1}],
 '4-4-2 Halten':['4-4-2','Riegel','Doppelsechs vor der Abwehr, vorne zwei Spitzen',{line:-2,ph:50,cnt:0.7}],
 '4-5-1':['4-1-4-1','Fünferreihe','Viel Betrieb hinter der einzigen Spitze',{safe:0.65}],
 '4-5-1 Flach':['4-1-4-1','Abwarten','Fünf im Mittelfeld machen die Räume zu',{line:-1,ph:52,cnt:0.6}],
 '4-6-0':['4-1-4-1','Ohne Stürmer','Ballbesitz pur, jeder kann in die Spitze',{safe:0.85,line:3}],
 '3-1-4-2':['3-5-2','Anker','Einer sichert, vier kurbeln an',{line:2}],
 '3-5-1-1':['3-5-2','Mittelfeldmacht','Fünf im Mittelfeld, der Zehner bedient die Spitze',{safe:0.7}],
 '3-4-3 Raute':['3-4-3','Totaler Fußball','Raute in der Mitte und drei Spitzen',{safe:0.6,line:5}],
 '3-3-4':['3-4-3','Alles nach vorn','Vier Angreifer, hinten wird gezittert',{dir:0.75}],
 '3-6-1':['3-4-2-1','Ballkontrolle','Sechs im Mittelfeld lassen den Ball laufen',{safe:0.85,ph:62,p2:0}],
 '3-3-3-1':['3-4-3','Mannjagd','Hohes Pressing über den ganzen Platz',{line:5,ph:78}],
 '3-3-1-3':['3-4-3','Dauerdruck','Drei Spitzen und ein Zehner belagern den Strafraum',{line:6,ph:75}],
 '3-2-4-1':['3-4-2-1','Kastenaufbau','Zwei Sechser, zwei Zehner, außen breit',{safe:0.8}],
 '3-2-2-3':['3-4-3','WM-System','Der Klassiker: drei hinten, zwei und zwei, drei vorne',{ph:60,p2:0,line:2}],
 '2-3-5':['3-4-3','Pyramide','Uralt und wild: fünf Angreifer',{ph:66,line:4}],
 '5-2-1-2':['5-3-2','Gegenstoß','Fünf hinten, der Zehner schickt zwei Spitzen',{}],
 '5-2-2-1':['5-4-1','Lauern','Zwei Zehner warten auf den Fehler',{line:-3,ph:48}],
 '5-3-1-1':['5-3-2','Abwehrblock','Acht verteidigen, zwei stechen zu',{line:-4,ph:46}],
 '5-4-1 Raute':['5-4-1','Dichte Mitte','Raute vor der Fünferkette',{w:0.9}],
 '6-3-1':['5-4-1','Bus parken','Sechs in der letzten Reihe, vorne hilft nur Glück',{line:-5,ph:40,dir:0.75,cnt:1}]},
 5:{'2-1-1 Falsche Neun':['1-1-1-1','Falsche Neun','Zwei sichern, vorne lässt sich einer fallen',{line:-1}],'1-2-1 Breit':['1-2-1','Flügelraute','Zwei über außen, einer vorne',{w:1.1,safe:0.6}],'2-0-1-1':['2-2','Doppelspitze versetzt','Zwei hinten, der Zehner bedient die Spitze',{safe:0.55}],'1-1-2 Spitzen':['1-1-2','Zwei Spitzen','Hintereinander sichern, vorne zu zweit',{line:1,ph:62}]}};
// Ausgleich je Formation, aus tausenden Testspielen
const BAL={11:{'4-3-3':-0.1,'4-2-3-1':-0.08,'4-4-2':-0.47,'4-1-2-1-2':-0.39,'3-5-2':-0.83,'3-4-3':0.03,'5-3-2':-0.77,'4-1-4-1':-0.05,'4-4-1-1':0.02,'4-3-2-1':0.5,'4-2-4':-0.38,'4-2-2-2':-0.26,'3-4-1-2':-0.67,'3-4-2-1':0.42,'5-4-1':0.17,'5-2-3':0.29,'4-3-3 Flach':-0.1,'4-3-3 Defensiv':0.07,'4-3-3 Offensiv':-0.34,'4-3-3 Falsche Neun':-0.06,'4-2-1-3':-0.1,'4-2-3-1 Eng':0.14,'4-2-3-1 Breit':0.72,'4-1-2-1-2 Breit':-0.35,'4-1-3-2':-0.95,'4-3-1-2':-0.22,'4-4-2 Halten':-0.21,'4-5-1':-0.09,'4-5-1 Flach':0.72,'4-6-0':-0.08,'3-1-4-2':-0.54,'3-5-1-1':-0.05,'3-4-3 Raute':-0.05,'3-3-4':0.25,'3-6-1':0.09,'3-3-3-1':0.49,'3-3-1-3':0.47,'3-2-4-1':-0.02,'3-2-2-3':-0.22,'2-3-5':-0.52,'5-2-1-2':0.13,'5-2-2-1':0.35,'5-3-1-1':0.76,'5-4-1 Raute':1.17,'6-3-1':0.91},
 5:{'1-1-2':-1.03,'2-1-1':0.66,'1-2-1':-1.68,'1-0-3':0.37,'2-2':-1.86,'3-0-1':1.77,'1-1-1-1':0.96,'0-3-1':1.74,'2-1-1 Falsche Neun':1.93,'1-2-1 Breit':-1.39,'2-0-1-1':1.44,'1-1-2 Spitzen':-2.88}};
for(const n in TACX)for(const k in TACX[n]){const [v,nm,d,o]=TACX[n][k];TAC[n][k]={...TAC[n][v],n:nm,d,...o}}
for(const n in TAC)for(const k in TAC[n]){FORM[n][k].tac=TAC[n][k];if(BAL[n][k]!=null)TAC[n][k].b=BAL[n][k]}
// Spielt heute keiner mehr: taucht nirgends zur Auswahl auf. Nur schon laufende Spiele kennen sie noch
const FALT={'4-6-0':'4-3-3 Falsche Neun','3-4-3 Raute':'3-4-3','3-3-4':'3-4-3','3-6-1':'3-4-2-1','3-3-3-1':'3-4-2-1','3-3-1-3':'3-4-3','3-2-2-3':'3-4-3','2-3-5':'3-4-3','6-3-1':'5-4-1'};
for(const k in FALT)Object.defineProperty(FORM[11],k,{enumerable:false});
// Fünf zufällige Formationen zur Auswahl. Ganz ohne Gedächtnis, auch dieselbe kann mehrmals hintereinander kommen
// Fünf Formationen zur Auswahl. Zuletzt gezeigte setzen aus, bis die anderen dran waren. Im 11 gegen 11 sind immer mindestens zwei mit Zehner dabei und höchstens zwei mit derselben Abwehr und demselben Sturm
const forms5=n=>{const A=Object.keys(FORM[n]),key='fzu'+n,mg=Math.min(25,A.length-7),zu=store.get(key,[]).filter(f=>A.includes(f)).slice(-Math.max(0,mg)),L=shuffle(A.filter(f=>!zu.includes(f))),o=[],zehn=f=>FORM[n][f].f.includes('ZOM'),art=f=>{const F=FORM[n][f].f;return F.filter(x=>/[ILR]V$/.test(x)).length+'-'+F.filter(x=>/^(ST|MS|LF|RF)$/.test(x)).length};
 const nimm=(l,m,streng)=>{for(const f of l)if(o.length<m&&!o.includes(f)&&(!streng||o.filter(x=>art(x)===art(f)).length<2))o.push(f)};
 if(n===11)nimm(L.filter(zehn),2,1);nimm(L,5,n===11);nimm(L,5);nimm(shuffle(A),5);store.set(key,[...zu,...o]);return shuffle(o)};

// Alle Spieler und der Ball bewegen sich in kleinen Schritten über das Feld (65 breit, 100 lang). Pässe gehen durch freie Räume,
// abgefangen wird nur, wer wirklich in der Nähe steht, und ein Schuss ist so gut wie Entfernung, Winkel, Gegner und Torwart es hergeben.
// Gleicher Startwert = gleiches Spiel auf jedem Gerät, deshalb nur Grundrechenarten und Wurzel.
// Mannschaft L = {f:Positionen, xy:Plätze, e:Stärken, a:Merkmale (Tempo, Abschluss, Pass, Technik, Abwehr, Körper), tac:Taktik}. Partei 0 greift Richtung y=0 an.
// Nach N Schritten (45 Minuten) läuft der letzte Angriff zu Ende: Abpfiff erst bei Ball im Aus, Ballverlust, nach dem Tor oder wenn der Ball ungefährlich hinten ist. MAX begrenzt die Nachspielzeit.
// Rolle auf dem Feld: LM und RM rücken auf wie Flügel, LAV und RAV verteidigen außen
const ROLE={ZIV:'IV',ZOM:'OM',LF:'LA',RF:'RA',LM:'LA',RM:'RA',LAV:'LV',RAV:'RV',MS:'ST'};
const F5D={l:.35,o:5,r:.43,st:44,r2:.38,l2:.55,o2:7};
// Wie viel Schütze (s) und Torwart (g) an der Chance ändern, dazu Abschluss (a), Reflexe (t) und Strafraum (u)
const KP={s:.03,g:.016,a:.055,t:.012,u:.006};
const SQ={x:6,see:.9,p:.62,e:1.2,need:1,hi:26,tap:18,v:1,far:.65,b5:.54,b11:.37};
// Torgefahr: z0 bis z1 zieht einer am Flügel nach innen, ego = so viel besser muss der Mitspieler stehen, mut = so früh schießt er selbst
// Allein vor dem Tor: hast = Anteil, der überhastet abschließt, nah = bis wohin er sonst geht, eig = so gut muss ein Querpass mindestens sein, r = was ein Punkt Ruhe bringt, f = Chance allgemein. kn, ks, kt: Über kn zählt jede Chance nur noch zu ks (Querpass kt), damit auch gegen Weltstars der Torwart etwas hält
const DU={hast:.12,nah:6.5,eig:.57,r:.06,f:.97,kn:.35,ks:.45,kt:.7};
const TG={ego:.05,egoA:.022,inn:.035,lauf:.05,mut:.006,nah:.3,dr:.01,st:.34,wg:1.35,wa:.06,dia:0,eng:.05,fq:1.18,fa:.14,sa:.05,bx:.55,bxA:-.015,mv:.1,mvA:0};
// Nur 5 gegen 5. Platztausch vorn: wf, wo, wz = wie oft Flügel, Zehner und Achter in die Spitze gehen (ein Stürmer hat 1), we und wa = Stärke und Abschluss zählen mit.
// tq = Torwart gegen Querpass, ab = gute Verteidiger laufen schneller zurück
const F5T={wf:.6,wo:.6,wz:.3,we:.08,wa:.06,tq:.015,ab:.03};
// Abseits: wie oft einer zu früh startet und wie gern er dann angespielt wird
const ABS={w:.2,w5:.1,pass:.3};
// Ein Spiel besteht aus Abschnitten zu je 45 Einheiten: erste, zweite Halbzeit und im Draft bei Gleichstand die Verlängerung (30 Minuten am Stück)
const hz=(m,n)=>m>=90&&n>2?2:m>=45&&n>1?1:0;
const Sim={N:900,NV:600,MAX:170,
 half(A,B,seed,t0,kick,rec){
  const r=seeded(seed),N=t0>=90?this.NV:this.N,NX=N+this.MAX,T=[A,B],n=A.f.length,M=2*n,ev=[],W=65,C=32.5,five=n<8;
  const sd=j=>j<n?0:1,ix=j=>j<n?j:j-n,GK=j=>j===0||j===n,all=[...A.e,...B.e],mean=all.reduce((a,b)=>a+b,0)/M,tm=T.map(L=>L.e.reduce((a,b)=>a+b,0)/n);
  const Z=[0,0,0,0,0,0],at=[],pos=[],q=[],ro=[],hx=[],px=[],py=[],vx=[],vy=[],st=[],ox=[],oy=[];
  for(let j=0;j<M;j++){const L=T[sd(j)],[a,b]=L.xy[ix(j)];pos[j]=ROLE[L.f[ix(j)]]||L.f[ix(j)];at[j]=L.a?.[ix(j)]||Z;q[j]=clamp((L.e[ix(j)]*.5+tm[sd(j)]*.5+L.tac.b-mean)*2.6,-55,28);ro[j]=clamp((75-b)/63,0,1);hx[j]=(sd(j)?100-a:a)*W/100;vx[j]=vy[j]=st[j]=ox[j]=oy[j]=0}
  // Ein Mittelfeldspieler je Mannschaft geht mit nach vorn, der torgefährlichste
  const b2b=[0,1].map(s=>{let b=-1;for(let j=s*n+1;j<s*n+n;j++)if(pos[j]==='ZM'&&(b<0||at[j][1]>at[b][1]))b=j;return b});
  // 5 gegen 5: Die Angreifer tauschen die Plätze. Bei jedem Ballgewinn geht einer in die Spitze, die Gefährlichsten am häufigsten
  const hx0=[...hx],ro0=[...ro],spitze=[0,1].map(s=>pos.findIndex((p,j)=>p==='ST'&&sd(j)===s));
  const tausch=s=>{const b=spitze[s],w=[];if(!five||b<0)return;let g=0;for(let j=s*n+1;j<s*n+n;j++){hx[j]=hx0[j];ro[j]=ro0[j];const z=j===b?1:/LA|RA/.test(pos[j])?F5T.wf:pos[j]==='OM'?F5T.wo:pos[j]==='ZM'?F5T.wz:0;g+=w[j]=z*clamp(1+(all[j]-all[b])*F5T.we+(at[j][1]-at[b][1])*F5T.wa,.15,4)}
   let z=r()*g;for(let j=s*n+1;j<s*n+n;j++)if((z-=w[j])<0){hx[b]=hx0[j];ro[b]=ro0[j];hx[j]=hx0[b];ro[j]=ro0[b];return}};
  const U=(s,y)=>s?y:100-y,Y=(s,u)=>s?u:100-u; // Abstand zum eigenen Tor
  const D=(ax,ay,bx,by)=>Math.sqrt((ax-bx)*(ax-bx)+(ay-by)*(ay-by));
  let es=null,bx=C,by=50,bh=0,own=-1,poss=kick,mode='dead',dead=null,fl=null,hd=0,last=-1,since=0,cnt=0,run=0,drib=null,assist=-1,held=0,go1=-1,lim=0,rd=null,sv=[-99,-99];
  const cross=(F,x)=>{const t=clamp((py[F.g]-F.y0)/(F.ty-F.y0||1),0,1),c=F.x0+(F.tx-F.x0)*t;return F.side>0?Math.min(x+.9,c-2.5):Math.max(x-.9,c+2.5)};
  const kickx=j=>{const s=sd(j),u=GK(j)?5:Math.min(48,16+ro[j]*36);return[hx[j],Y(s,u)]};
  const anker=[0,1].map(s=>{let b=s*n+1;for(let j=s*n+2;j<s*n+n;j++)if(ro[j]<ro[b])b=j;return b});
  const front=s=>{let b=-1;for(let j=s*n+1;j<s*n+n;j++)if(b<0||ro[j]>ro[b]+.01||(Math.abs(ro[j]-ro[b])<.02&&Math.abs(hx[j]-C)<Math.abs(hx[b]-C)))b=j;return b};
  for(let j=0;j<M;j++)[px[j],py[j]]=kickx(j);
  const setKick=(s,w)=>{dead={t:w,k:'kick',s};own=-1;mode='dead';poss=s;run=0};
  setKick(kick,8);px[front(kick)]=C;py[front(kick)]=50;
  const fr=rec?new Float32Array(NX*(M*2+3)):null,cu=rec?new Int8Array(NX):null;let att=-1,len=NX;
  const E=(k,o)=>ev.push({m:k,...o});
  const near=(x,y,s,skip)=>{let b=-1,d=1e9;for(let j=s*n;j<s*n+n;j++){if(j===skip||GK(j))continue;const e=D(px[j],py[j],x,y);if(e<d){d=e;b=j}}return[b,d]};
  // Torchance von einem Punkt aus: Entfernung, Winkel, Gegner im Weg, Gegner am Mann, Schütze gegen Torwart
  const xg=(j,x,y,free)=>{const s=sd(j),gy=s?100:0,o=1-s,d=D(x,y,C,gy),a=Math.abs(x-C)/Math.max(d,1);if(d>27)return 0;let v=.815/(1+(d/11)*(d/11))*(1-.75*a*a),bl=0,nd=99;
   for(let i=o*n+1;i<o*n+n;i++){const e=D(px[i],py[i],x,y);if(e<nd)nd=e;const t=((px[i]-x)*(C-x)+(py[i]-y)*(gy-y))/(d*d);if(t>.05&&t<.95){const z=D(px[i],py[i],x+(C-x)*t,y+(gy-y)*t);if(z<1.5+t*1.2)bl++}}
   if(!free){v*=bl?bl>1?.42:.62:1.3;v*=nd<1.6?.62+at[j][5]*.012:nd<3?.85:1.12}
   const g=o*n,off=D(px[g],py[g],C,gy);if(off>14&&d<30)v*=1.2;if(five&&d>17)v*=SQ.far;
   v*=clamp(1+q[j]*KP.s-q[g]*KP.g,.3,1.6)*(pos[j]==='ST'?1.06+Math.max(0,at[j][1])*TG.sa:wing.test(pos[j])?(pos[j]==='OM'?1:TG.fq)+Math.max(0,at[j][1])*TG.fa:/IV|[LR]V/.test(pos[j])?.8:1);return clamp(v,.01,.86)};
  // Abschluss des Schützen gegen Reflexe des Torwarts: gleiche Chance, anderes Ergebnis
  const sk=(j,g)=>clamp(1+at[j][1]*KP.a-at[g][1]*KP.t-at[g][4]*KP.u,.55,1.75),wing=/LA|RA|OM/,BASE=five?SQ.b5:SQ.b11;
  const give=(k,j,o)=>{const s=sd(j);rd=null;if(s!==poss){tausch(s);run=0;assist=-1;since=0;const u=U(s,by);cnt=(r()<T[s].tac.cnt*.9+.1&&u<62)?70+T[s].tac.cnt*70:0;if(cnt)E(k,{t:'cnt',s,q:ix(j)})}
   own=j;poss=s;mode='own';bh=0;fl=null;held=0;hd=GK(j)?14:cnt||clear(j)?1:2+Math.floor(r()*5);drib=null;last=j;if(o)E(k,{s,q:ix(j),...o})};
  const loose=()=>{rd=null;mode='loose';own=-1;fl=null;bh=0};
  // Erfolgsaussicht eines Passes: Kommt ein Gegner vor dem Ball an die Linie?
  const lane=(x,y,tx,ty,s,lob,bs)=>{const o=1-s,l=D(x,y,tx,ty);let p=1,nd=99;for(let i=o*n;i<o*n+n;i++){const e=D(px[i],py[i],tx,ty);if(e<nd)nd=e;if(lob||l<1)continue;const t=((px[i]-x)*(tx-x)+(py[i]-y)*(ty-y))/(l*l);if(t<.04||t>1.02)continue;const z=D(px[i],py[i],x+(tx-x)*t,y+(ty-y)*t)-1.1-t*l/bs*.2;if(z<0)p*=.22;else if(z<2.2)p*=.62+z*.17}
   const m=nd-(l/bs)*.1;if(lob)p*=clamp(.3+Math.max(0,nd-(l/bs)*.13)*.1,.3,.9);else if(m<3)p*=.62+Math.max(0,m)*.126;return[p,nd]};
  const shoot=(k,j,o={})=>{const s=sd(j),g=(1-s)*n,gy=s?100:0,v=o.v??xg(j,bx,by)*(o.f||1),z=r(),dst=D(bx,by,C,gy),up=s?1:-1,p0=Math.min(v*(o.pen||o.open?1:sk(j,g)),o.ty==='tap'?.96:.93),p=!o.pen&&p0>DU.kn?DU.kn+(p0-DU.kn)*(o.ty==='rd'?.85:o.open?DU.kt:DU.ks):p0,ty0=o.ty||(k-sv[s]<34?'reb':''),thr=!o.pen&&clear(j);rd=null;
   // Warum ist die Chance so gut oder schlecht? (für die Anzeige)
   const why=o.pen?'pen':o.ty==='rd'?'leer':dst>19?'weit':Math.abs(bx-C)>dst*.72?'eck':thr?'frei':near(bx,by,1-s)[1]<2?'eng':'';let tx,ty=gy+up*1.6,res,sx=0;
   const side=px[g]>C+.4?-1:px[g]<C-.4?1:r()<.5?-1:1;let blk=-1;
   if(z<p){res='goal';tx=C+side*(4.1+r()*1.1)}
   else{const w=r();if(!o.pen&&w<.24){for(let i=(1-s)*n+1;i<(1-s)*n+n;i++){const t=((px[i]-bx)*(C-bx)+(py[i]-by)*(gy-by))/(dst*dst);if(t>.05&&t<.9&&D(px[i],py[i],bx+(C-bx)*t,by+(gy-by)*t)<2.4){blk=i;break}}}
    if(blk>=0){res='block';tx=px[blk];ty=py[blk]}
    else if(w<.72){res='save';sx=clamp(px[g]+(r()-.5)*7,C-5,C+5);tx=sx;ty=py[g]}
    else if(w<.79){res='post';tx=C+(r()<.5?-1:1)*5.9;ty=gy}
    else{res='miss';tx=C+(r()<.5?-1:1)*(7.2+r()*5)}}
   const l=D(bx,by,tx,ty),n2=Math.max(3,Math.ceil(l/2.3));fl={k:'shot',x0:bx,y0:by,tx,ty,n:n2,i:0,res,j,g,v,p,kind:ty0,lob:o.ty==='chip'?1:0,side,blk,as:assist};mode='fly';own=-1;last=j;bh=0;E(k,{t:'shot',s,q:ix(j),v,d:dst,th:thr?1:0,p:Math.round(p*100),kind:ty0,why,big:v>=.3?1:0,as:assist>=0?ix(assist):-1})};
  const pass=(k,j,to,tx,ty,lob,dp)=>{const l=D(bx,by,tx,ty),bs=lob?1.55:1.75+l*.01,er=l*clamp(.022-q[j]*.0022-at[j][2]*.0025,.002,.08)*(lob?1.3:1)+(at[j][2]<0&&r()<-at[j][2]*.01?4.5:0);tx=clamp(tx+(r()-.5)*2*er,1.5,W-1.5);ty=clamp(ty+(r()-.5)*2*er,2,98);
   // Abseits? Es zählt der Moment des Abspiels: näher am Tor als Ball und vorletzter Gegner
   const s0=sd(j),ab=Math.max(osl2(s0),U(s0,by),50),ab1=mode!=='dead'&&U(s0,py[to])>ab+.5?Y(s0,ab):null;
   fl={k:'pass',x0:bx,y0:by,tx,ty,n:Math.max(4,Math.ceil(l/bs)),i:0,j,to,lob,tr:{},ab:ab1};mode='fly';own=-1;last=j;E(k,{t:'pass',s:sd(j),q:ix(j),to:ix(to),lob,run:dp&&U(sd(j),ty)>60?1:0})};
  const corner=(k,s,x)=>{const c=x<C?.8:W-.8;let b=-1,d=1e9;for(let j=s*n+1;j<s*n+n;j++){if(pos[j]==='ST'||pos[j]==='IV')continue;const e=D(px[j],py[j],c,s?99:1);if(e<d){d=e;b=j}}if(b<0)b=s*n+n-1;dead={t:46,k:'corner',s,j:b,x:c,y:s?99.2:.8};mode='dead';own=-1;poss=s;run=0;assist=-1;cnt=0;E(k,{t:'corner',s,q:ix(b)})};
  // Ist der Ballführende durch? Kein Feldspieler kann den Weg zum Tor noch rechtzeitig zustellen
  let dauer=0;const ruh=j=>(at[j][6]||0)*(t0>=45&&dauer>N*.78?1.6:1);
  // Ist der Ballführende durch? Schnelle Stürmer laufen auch Gegnern davon, die noch fast auf gleicher Höhe sind
  const clear=j=>{const s=sd(j),o=1-s,gy=s?100:0,u=U(s,by),d=D(bx,by,C,gy);if(GK(j)||u<50)return 0;for(let i=o*n+1;i<o*n+n;i++){if(U(s,py[i])<u+.5)continue;const t=clamp(((px[i]-bx)*(C-bx)+(py[i]-by)*(gy-by))/(d*d+.01),0,1);if(D(px[i],py[i],bx+(C-bx)*t,by+(gy-by)*t)<t*d*(.72+clamp((at[i][0]-at[j][0])*.02,-.2,.12))+1.3)return 0}return d};
  // Querpass vor das Tor: Wer besser steht als der Ballführende und frei anspielbar ist, bekommt den Ball. Kluge Passgeber übersehen selten einen
  const square=(k,j,v,u,frei0)=>{if(sqk===k||r()>SQ.see+at[j][2]*.02)return 0;const s=sd(j),o=(1-s)*n;const A=Math.max(0,at[j][1]),eig=Math.max(v*BASE*sk(j,o)*(1+A*.02),frei0?DU.eig:0);if(eig>TG.nah+.3-A*.02)return 0;
   let b=-1,bv=eig*SQ.need+TG.ego+(wing.test(pos[j])?0:A*TG.egoA),X=0,Z=0;const frei=SQ.p+A*.012;
   for(let i=s*n+1;i<s*n+n;i++){if(i===j)continue;const l=D(bx,by,px[i],py[i]),ui=U(s,py[i]);if(l<5||l>30||ui>Math.max(u+.3,osl2(s))||ui<72)continue;const ft=l/1.95;let dg=0;const tx=clamp(px[i]+vx[i]*ft,4,W-4),ty=clamp(py[i]+vy[i]*ft,4,96),[p]=lane(bx,by,tx,ty,s,0,1.95);dg=D(tx,ty,C,s?100:0);const fz=near(tx,ty,1-s)[1],w=frei0&&fz<3.2?0:fz>2.6?SQ.v-.05-Math.max(0,dg-7)*.022:xg(i,tx,ty)*BASE*1.3;if(dg<SQ.tap-1&&p>frei&&w*p>bv){bv=w*p;b=i;X=tx;Z=ty}}
   if(b<0)return 0;pass(k,j,b,X,Z,0);fl.sq=1;ev[ev.length-1].sq=1;return 1};
  // Die zwei Nächsten zum Ball laufen mit (1: gegenüber, 2: auf derselben Seite)
  const mitl=(j,i)=>{const s=sd(j);let b=-1,c=-1,d1=40,d2=40;for(let q0=s*n+1;q0<s*n+n;q0++){if(q0===j||ro[q0]<=.3)continue;const e=D(px[q0],py[q0],bx,by);if(e<d1){d2=d1;c=b;d1=e;b=q0}else if(e<d2){d2=e;c=q0}}return i===b?1:i===c?2:0};
  const osl2=s=>{let a=0,b=0;for(let i=(1-s)*n;i<(1-s)*n+n;i++){const e=U(s,py[i]);if(e>a){b=a;a=e}else if(e>b)b=e}return b};
  const decide=k=>{const L=this.log,j0=own,u0=U(sd(own),by),m0=mode;decid2(k);if(L)L(k,j0,u0,{pos,px,py,bx,by,n,U,sd,fl,drib,mode,own,go1,clear:mode==='own'?clear(j0):0,at})};
  const decid2=k=>{const j=own,s=sd(j),o=1-s,t=T[s].tac,u=U(s,by),gy=s?100:0,[pn1,pd]=near(bx,by,o),v=xg(j,bx,by),u2=[];
   // Durchgebrochen: bis vor den Torwart ziehen, früher schießt nur, wer eingeholt wird
   const th=clear(j);if(th){if(go1!==j)lim=r()<DU.hast-ruh(j)*.035?12+r()*7:DU.nah+r()*4.5;
    // Querpass, wenn ein Mitspieler auf gleicher Höhe klar besser steht
    if(th<SQ.tap+2&&th>4&&square(k,j,v,u,1))return;
    if(th>lim&&!(pd<1.5&&th<13+r()*4)){const z=6/th;drib=[bx+(C+(bx-C)*.25-bx)*z,by+(gy-by)*z];hd=2;go1=j;return}if(v>.2){const g=o*n,off=D(px[g],py[g],C,gy);
     // Vor dem Torwart: umspielen, lupfen oder schießen, je nach Technik und Abschluss
     if(off>2.2&&th>5&&th<13&&Math.abs(bx-C)<11&&pd>2&&r()<.17+at[j][3]*.04){rd={j,g,side:bx>px[g]?1:-1,ok:r()<clamp(.5+at[j][3]*.05+(q[j]-q[g])*.012-at[g][4]*.03,.2,.85),t:0};hd=2;return}
     if(off>2.8&&th>7&&r()<.19+at[j][3]*.015+at[j][1]*.01)return shoot(k,j,{f:BASE*1.05,ty:'chip'});
     return shoot(k,j,{f:BASE*DU.f*clamp(1+ruh(j)*DU.r,.6,1.4)})}
    // Noch zu weit weg oder zu spitz: weiter zum Tor, nicht abdrehen
    if(th>6&&held<90){const z=6/th;drib=[bx+(C+(bx-C)*.2-bx)*z,by+(gy-by)*z];hd=2;go1=j;return}}go1=-1;
   // Abseitslinie
   let l1=0,l2=0;for(let i=o*n;i<o*n+n;i++){const e=U(s,py[i]);if(e>l1){l2=l1;l1=e}else if(e>l2)l2=e}const off=Math.max(l2,u,50)+.4;
   const val=(x,y,m)=>{const uu=U(s,y);return uu*.0042+(m>=0?xg(m,x,y)*(pos[m]==='ST'?TG.st:wing.test(pos[m])?TG.wg+Math.max(0,at[m][1])*TG.wa:.95):0)+(uu>70?.05:0)};
   const here=val(bx,by,-1)+v*.95,bs=1.95;let best=null,bestX=0;
   for(let i=s*n;i<s*n+n;i++){if(i===j)continue;const ui=U(s,py[i]),fr9=es&&es.j===i;if(ui>off&&!fr9)continue;const run1=ro[i]>.5||cnt;
    for(let m=0;m<(run1&&!GK(i)?2:1);m++){let tx=px[i],ty=py[i];const l0=D(bx,by,tx,ty);if(l0<4||l0>62)continue;const ft=l0/bs;tx+=vx[i]*ft*.8;ty+=vy[i]*ft*.8;
     if(m){const uu=Math.min(94,ui+Math.min(3+ft*.36,13));if(uu<52)continue;ty=Y(s,uu);tx+=clamp((C-tx)*(wing.test(pos[i])?.18+Math.max(0,at[i][1])*TG.dia:.18),-9,9)}
     tx=clamp(tx,2.5,W-2.5);ty=clamp(ty,3,97);const l=D(bx,by,tx,ty);
     for(const lob of l>24&&!GK(i)?[0,1]:[0]){let [p,nd]=lane(bx,by,tx,ty,s,lob,lob?1.55:bs);p*=clamp(1-l*.0035,.7,1);if(m)p*=.92;if(GK(i)&&u>45)continue;
      const g=val(tx,ty,i),risk=.16+(u<35?.14:0)+t.safe*.12,x=p*(g+Math.min(nd,9)*.006)-(1-p)*risk+(cnt?(U(s,ty)-u)*.004:(U(s,ty)-u)*.0014*t.dir)-(i===last2?.035:0)+at[i][2]*(u<68?.003:.001)+(/Z/.test(pos[i])?u<62?.018:U(s,ty)>71&&nd>2.5?.1+at[i][1]*.012:0:0)-(l>30?.045*(1.2-t.dir):0)-(lob?.05:0)-(GK(i)?.06:0)+(fr9&&ui>off?ABS.pass:0)+(r()-.5)*clamp(.045-q[j]*.002-at[j][2]*.003,.008,.1);
      bestX=Math.max(bestX,p*xg(i,tx,ty));if(!best||x>best.x)best={x,p,i,tx,ty,lob,m}}}}
   // Schuss: freie Schützen vor dem Tor schießen immer, sonst nur wenn kein Mitspieler klar besser steht
   const A1=Math.max(0,at[j][1]),w8=wing.test(pos[j]),need=(cnt||run>2||w8?.15:.24)-A1*TG.mut;if(u>74&&v>.05&&square(k,j,v*1.1,u))return;if(v>.42||(v>(w8?TG.mv-A1*TG.mvA:need)&&v>bestX*(w8?TG.bx-A1*TG.bxA:.92-A1*.02))||(v>.1&&held>26)||(v>.05&&r()<.018)||(/Z|OM/.test(pos[j])&&v>.04&&pd>1.8&&r()<.3+at[j][1]*.04))return shoot(k,j);
   // Dribbling in freien Raum
   const dir=s?1:-1,ax=bx+clamp((u>62?(C-bx)*(w8?.6+A1*TG.inn:.35):(hx[j]-bx)*.1),-6,6),ay=clamp(by+dir*7,4,96),[,sp]=near(ax,ay,o);
   const dr=!GK(j)&&sp>4.2&&pd>1.8?here+.02+(at[j][3]+Math.max(at[j][0],0))*.002+Math.min(sp,10)*.004+(cnt?.05:0)+(u>65?.04+(w8?A1*TG.dr:0):0):-1;
   if(dr>(best?best.x:-9)&&held<26+(cnt?16:0)){drib=[ax,ay];hd=6;return}
   if(best&&(best.p>.42||pd<2.6||held>14||GK(j)))return pass(k,j,best.i,best.tx,best.ty,best.lob,best.m);
   // Ball halten und vom Gegner wegdrehen
   const e=Math.max(pd,.5);drib=[clamp(bx+(bx-px[pn1])/e*4,2,W-2),clamp(by+(by-py[pn1])/e*3,4,96)];hd=4};
  let last2=-1,sqk=-1;const cel=[];
  for(let k=0;k<NX;k++){dauer=k;
   if(k>=N){
    // Abpfiff möglich? Elfmeter, Schuss und Torjubel werden immer noch zu Ende gespielt
    const free=mode==='dead'?dead.k==='goal'?dead.t<=40:dead.k!=='pen':k>=NX-60&&fl?.k!=='shot';
    if(free||(att>=0&&poss!==att&&mode==='own')||(mode==='own'&&!rd&&U(poss,by)<(att<0?cnt?30:48:40))){len=k;break}
    if(att<0){att=poss;cnt=Math.max(cnt,40);E(k,{t:'last',s:poss,q:-1})}}
   let off_=0;since++;if(cnt>0)cnt--;const o=1-poss,ub=U(poss,by),ta=T[poss].tac,td=T[o].tac;
   // ---- Laufwege ----
   let o1=0,o2=0;for(let i=o*n;i<o*n+n;i++){const e=U(poss,py[i]);if(e>o1){o2=o1;o1=e}else if(e>o2)o2=e}const osl=Math.max(o2,ub,50)-.3;
   // Ab und zu startet ein Stürmer zu früh. Spielt ihn dann jemand an, ist es Abseits
   if(es&&(--es.t<0||poss!==sd(es.j)||es.j===own||mode==='dead'||mode==='loose'))es=null;
   if(!es&&mode==='own'&&ub>34&&ub<78&&!cnt&&r()<(five?ABS.w5:ABS.w)){let b=-1,d=14;for(let i=poss*n+1;i<poss*n+n;i++)if(i!==own&&ro[i]>.72){const e=Math.abs(U(poss,py[i])-osl)+r()*3;if(e<d){d=e;b=i}}if(b>=0)es={j:b,t:40}}
   const back=clamp(ub-(five?34:30)+ta.line*.4,20,54),fro=clamp(ub+(cnt?34:27),54,95);
   const dfb=100-ub,dl=five?clamp(dfb*F5D.l-F5D.o+td.line*.7,6,38+td.line):clamp(dfb*F5D.l2-F5D.o2+td.line,6.5,44+td.line),dc=(five?36:31)*td.comp;
   const taken={};let pr1=-1,pr2=-1;
   if(mode!=='dead'){let [a,d]=near(bx,by,o);for(let i=o*n+1;i<o*n+n;i++)if(at[i][4]>2){const e=D(px[i],py[i],bx,by)-at[i][4]*.45;if(e<d){d=e;a=i}}if(dfb<td.ph||d<5)pr1=a;if((td.p2&&dfb<td.ph)||dfb<24)pr2=near(bx,by,o,a)[0]}
   let ch=[-1,-1];if(mode==='loose')ch=[near(bx,by,0)[0]-0,near(bx,by,1)[0]];
   for(let j=0;j<M;j++){const s=sd(j);let tx,ty,sp=.27,go=0;
    if(st[j]>0)st[j]--;
    if(mode==='dead'&&(dead.k==='goal'||dead.k==='kick')){if(dead.k==='goal'&&dead.t>34){if(s===dead.w&&!GK(j)){tx=dead.x+((j*7)%5-2)*1.8;ty=dead.y+((j*3)%5-2)*1.8;sp=.36}else{tx=px[j];ty=py[j]}}
      else{[tx,ty]=kickx(j);if(j===front(dead.s)){tx=C;ty=50}sp=dead.k==='goal'?1.05:.5}}
    else if(mode==='dead'&&dead.k==='pen'){const c=dead.s?100:0,dir=dead.s?-1:1;if(j===dead.j){tx=C;ty=c+dir*13;sp=.6}else if(j===(1-dead.s)*n){tx=C;ty=c+dir*1.2;sp=.6}else if(GK(j)){tx=C;ty=Y(s,8)}else{tx=clamp(hx[j],8,57);ty=c+dir*(21+(j*5)%9);sp=.7}}
    else if(mode==='dead'&&dead.k==='corner'){const gy=dead.s?100:0,dir=dead.s?-1:1;sp=.62;if(j===dead.j){tx=dead.x;ty=dead.y;sp=1.3}else if(GK(j)){tx=C;ty=s===dead.s?Y(s,22):gy+dir*2}
      else if(s===dead.s){if(/ST|OM|IV|LA|RA/.test(pos[j])&&!(pos[j]==='IV'&&ix(j)===(five?1:2))){tx=C+((ix(j)*37)%19-9);ty=gy+dir*(6+(ix(j)*5)%9)}else{tx=clamp(hx[j],14,51);ty=gy+dir*(26+(ix(j)*7)%24)}}
      else if(ro[j]>.9){tx=C;ty=gy+dir*40}else{tx=C+((ix(j)*29)%19-9);ty=gy+dir*(4.5+(ix(j)*5)%9)}}
    else if(mode==='dead'&&dead.k==='fk'&&j===dead.j){tx=dead.x;ty=dead.y;sp=.45}
    else if(GK(j)){const d=s===poss?100:100-ub,u=s===poss?clamp(ub*.22,4,16):clamp(1.5+(d-14)*.1,1.8,9);tx=C+(bx-C)*(s===poss?.12:clamp(.3-d*.002,.08,.26));ty=Y(s,u);sp=.3;
      if(fl?.k==='shot'&&fl.g===j){if(fl.res==='save'){tx=fl.tx;ty=fl.ty;sp=1.2}else if(fl.res==='goal'){tx=fl.gx0??=cross(fl,px[j]);ty=py[j];sp=1.5;go=1}else{tx=clamp(fl.tx,C-4.5,C+4.5);ty=py[j];sp=.4}}
      // Torwart kommt nur heraus, wenn er allein gegen den Stürmer steht
      else if(s!==poss&&own>=0&&d<22&&d>7){const [,e]=near(bx,by,s);if(e>4){tx=bx+(C-bx)*.45;ty=Y(s,d*.38);sp=.3}}}
    else if(s===poss){const w9=ub>64&&wing.test(pos[j]),m9=ub>26&&j===b2b[s];let u=back+(w9?Math.max(ro[j],.97):m9?Math.max(ro[j],.8+at[j][1]*.012):ro[j])*(fro-back);if(/[LR]V/.test(pos[j]))u+=ta.ov*(ub>45?1:.4);if(k%36===(j*11)%36){oy[j]=(r()-.4)*(ro[j]>.5?13:7);ox[j]=(r()-.5)*11}
      u+=oy[j];if(cnt&&ro[j]>.35)u=Math.max(u,Math.min(ub+14+ro[j]*22,95));if(five&&j===anker[s])u=Math.min(u,F5D.st);if(es&&es.j===j)u=Math.min(osl+3.4,94);else u=Math.min(u,osl,94);const we=ub>66&&ro[j]>.55?(w9?.26:.5):1;tx=C+(hx[j]-C)*ta.w*(Math.abs(hx[j]-C)>18&&(bx-C)*(hx[j]-C)>0?w9?1-Math.max(0,at[j][1])*TG.lauf:1:we)*(ub>40&&!w9&&wing.test(pos[j])?1-Math.max(0,at[j][1])*TG.eng:1)+(bx-C)*.14+ox[j]*(ub>66?1:.7);ty=Y(s,u);
      sp=cnt&&ro[j]>.35?.37:m9||es&&es.j===j?.36:.29;
      // Mitspieler ist durch: Zwei sprinten mit und bieten sich links und rechts für den Querpass an
      const mit=go1>=0&&go1===own&&own!==j&&s===sd(own)&&ro[j]>.3&&mitl(own,j);
      if(fl?.k==='pass'&&fl.to===j){tx=fl.tx;ty=fl.ty;sp=.42;go=1}
      else if(mit){tx=C+(mit>1?-1:1)*(bx<C?1:-1)*SQ.x;ty=Y(s,Math.min(ub-.6,91));sp=.43}
      else if(j!==own){for(let i=s*n+1;i<s*n+n;i++)if(i!==j){const w=i===own?9:6,d=D(tx,ty,px[i],py[i]);if(d<w){const e=Math.max(d,.5),z=(w-d)*.6/e;tx+=(tx-px[i])*z;ty+=(ty-py[i])*z}}ty=Y(s,Math.min(U(s,ty),es&&es.j===j?osl+3.4:osl));const [a,d]=near(tx,ty,1-s);if(d<4.5){const e=Math.max(d,.4);tx+=(tx-px[a])/e*3.2;ty+=(ty-py[a])/e*1.6}}
      if(j===own){if(drib){[tx,ty]=drib;sp=go1===j?.33:cnt?.33:.27}else{tx=px[j];ty=py[j]}}}
    else{let u=dl+ro[j]*dc;if(td.cnt>.8&&ro[j]>.9)u=Math.max(u,Math.min(dfb+4,46));tx=C+(hx[j]-C)*.72+(bx-C)*.42;ty=Y(s,u);sp=.285;
      // Wer hinter dem Ball fehlt, sprintet zurück
      if(U(s,py[j])>u+4&&ro[j]<(five?.97:.8))sp=five?F5D.r:F5D.r2;
      if(j===pr1||j===pr2){const gy=Y(s,0),d=Math.max(1,D(bx,by,C,gy)),lead=own>=0?1.1:.2;tx=bx+(C-bx)/d*lead;ty=by+(gy-by)/d*lead;sp=j===pr1?.33:.31}
      else if(ro[j]<.75){let a=-1,d=dfb<32?17:11;for(let i=poss*n+1;i<poss*n+n;i++){if(taken[i]||i===own)continue;const e=D(px[i],py[i],tx,ty)-(U(s,py[i])<26?4:0);if(e<d){d=e;a=i}}
       if(a>=0){taken[a]=1;const gy=Y(s,0),e=Math.max(1,D(px[a],py[a],C,gy)),w=dfb<36?.85:.55,gx=px[a]+(C-px[a])/e*1.9+(bx-px[a])*.06,g2=py[a]+(gy-py[a])/e*1.9;tx+=(gx-tx)*w;ty+=(g2-ty)*w;if(dfb<36)sp=.32}}
      if(fl?.k==='pass'&&!fl.lob&&j===fl.cut){tx=fl.cx;ty=fl.cy;sp=.36}}
    if(mode==='loose'&&(j===ch[0]||j===ch[1])){tx=bx;ty=by;sp=.38}
    if(five&&s!==poss&&ro[j]<.5&&!GK(j))sp*=1+Math.max(0,at[j][4])*F5T.ab;
    if(st[j]>0)sp*=.25;sp*=1.3*(1+clamp(q[j],-12,10)*.007+at[j][0]*(GK(j)?0:.012));
    if(!GK(j)||mode==='dead'){tx=clamp(tx,1.5,W-1.5);ty=clamp(ty,1,99)}
    const dx=tx-px[j],dy=ty-py[j],d=Math.sqrt(dx*dx+dy*dy),v=d>.01?Math.min(sp,d*(go?.5:.22))/d:0,a=GK(j)&&fl?.k==='shot'?.85:go?.4:.2;vx[j]+=(dx*v-vx[j])*a;vy[j]+=(dy*v-vy[j])*a;px[j]+=vx[j];py[j]+=vy[j]}
   // Niemand steht ineinander
   for(let a=0;a<M;a++)for(let b=a+1;b<M;b++){const dx=px[a]-px[b],dy=py[a]-py[b],d=dx*dx+dy*dy;if(d<3.6&&d>.0001&&!GK(a)&&!GK(b)){const e=Math.sqrt(d),z=(1.9-e)*.25/e;px[a]+=dx*z;py[a]+=dy*z;px[b]-=dx*z;py[b]-=dy*z}}
   // ---- Ball ----
   if(mode==='dead'){dead.t--;
    if(dead.k==='goal'){if(dead.t<34){bx=C;by=50}if(dead.t<=0)setKick(dead.s,6)}
    else if(dead.k==='kick'){bx=C;by=50;if(dead.t<=0){const j=front(dead.s);last2=-1;run=0;assist=-1;cnt=0;own=j;poss=dead.s;mode='own';hd=1;held=0;px[j]=C;py[j]=50+(dead.s?-1:1)*.9;let b=-1,d=1e9;for(let i=poss*n+1;i<poss*n+n;i++){const e=D(px[i],py[i],C,50);if(i!==j&&e<d&&U(poss,py[i])<49){d=e;b=i}}E(k,{t:'kick',s:poss,q:ix(j),kick:1});pass(k,j,b,px[b],py[b],0)}}
    else if(dead.k==='gk'){if(dead.t<8){bx+=(px[dead.j]-bx)*.4;by+=(py[dead.j]-by)*.4}if(dead.t<=0){poss=1-sd(dead.j);give(k,dead.j);cnt=0}}
    else if(dead.k==='fk'){bx+=(dead.x-bx)*.3;by+=(dead.y-by)*.3;if(dead.t<=0){give(k,dead.j);cnt=0}}
    else if(dead.k==='pen'){const j=dead.j;bx=C;by=(dead.s?100:0)+(dead.s?-1:1)*11;if(dead.t<=0){own=j;shoot(k,j,{v:clamp(.78+(q[j]-q[(1-dead.s)*n])*.008+(at[j][7]??at[j][1]*.8)*.014+ruh(j)*.01,.5,.94),pen:1})}}
    else if(dead.k==='corner'){bx=dead.x;by=dead.y;if(dead.t<=0){const j=dead.j,gy=dead.s?100:0;let b=-1,z=-9;for(let i=dead.s*n+1;i<dead.s*n+n;i++){if(i===j||D(px[i],py[i],C,gy)>17)continue;const [,d]=near(px[i],py[i],1-dead.s),v=d+q[i]*.2+at[i][5]*.5+r()*5;if(v>z){z=v;b=i}}if(b<0)b=near(C,gy+(dead.s?-20:20),dead.s,j)[0];
      poss=dead.s;pass(k,j,b,px[b],py[b],1);fl.head=1}}}
   else if(mode==='own'){const j=own;
    // Torwart umspielen: seitlich vorbei, dann ins leere Tor, oder der Torwart ist schneller am Ball
    if(rd&&rd.j===j){const g=rd.g,s=sd(j),past=U(s,by)>U(s,py[g])-.6;if(rd.ok)st[g]=3;go1=j;hd=9;drib=[clamp(px[g]+rd.side*(rd.ok?4.6:1.5),3,W-3),Y(s,Math.min(U(s,py[g])+1.5,98))];
     if(!rd.ok&&D(bx,by,px[g],py[g])<2.8){give(k,g,{win:1,from:ix(j),t:'gkw'});off_=1}
     else if(rd.ok&&(past||D(bx,by,drib[0],drib[1])<1.3)){E(k,{t:'gkr',s,q:ix(j)});shoot(k,j,{v:.88,open:1,ty:'rd'});off_=1}
     else if(++rd.t>34){shoot(k,j,{f:BASE});off_=1}}
    if(!off_){const d=Math.sqrt(vx[j]*vx[j]+vy[j]*vy[j]),dir=sd(j)?1:-1,gx=d>.05?vx[j]/d:0,g2=d>.05?vy[j]/d:dir;bx+=(px[j]+gx*1.15-bx)*.45;by+=(py[j]+g2*1.15-by)*.45;held++;
    // Zweikampf
    let hit=0;if(!GK(j)||held>20)for(const i of [pr1,pr2,near(px[j],py[j],1-sd(j))[0]]){if(hit||i<0||st[i]>0||sd(i)===sd(j))continue;const e=D(px[i],py[i],bx,by);if(e<1.9){const z=r(),w=clamp(.085+(q[i]-q[j])*.005+at[i][4]*.012-at[j][3]*.007+(at[i][5]-at[j][5])*.006,.015,.28);if(z<w){hit=1;st[j]=14;const u=U(sd(j),by);if(u>84&&bx>13&&bx<52&&r()<.045){dead={t:52,k:'pen',s:sd(j),j:front(sd(j))};mode='dead';own=-1;E(k,{t:'pen',s:sd(j),q:ix(j)})}else give(k,i,{win:1,from:ix(j),t:'tac'})}else if(z<w+.035+Math.max(0,(q[j]-q[i])*.003+at[j][3]*.006)){st[i]=16;E(k,{t:'dri',s:sd(j),q:ix(j)})}}}
    if(!hit&&mode==='own'){hd--;const [,pd]=near(bx,by,1-sd(j));if(!rd&&(hd<=0||(pd<2.4&&hd<5)||(U(sd(j),by)>80&&hd<9)))decide(k)}}}
   else if(mode==='loose'){let b=-1,d=1.5;for(let j=0;j<M;j++){if(st[j]>0)continue;const e=D(px[j],py[j],bx,by)-q[j]*.02;if(e<d){d=e;b=j}}if(b>=0){const s=sd(b);if(s!==poss)give(k,b,{win:1,t:'rec'});else{const rn=run,as=assist;give(k,b);run=rn;assist=as}hd=2}}
   else{fl.i++;const f=fl.i/fl.n,e=fl.k==='pass'?f*(1.35-.35*f):f;bx=fl.x0+(fl.tx-fl.x0)*e;by=fl.y0+(fl.ty-fl.y0)*e;bh=fl.lob?4*f*(1-f):0;
    if(fl.k==='pass'){const s=sd(fl.j),op=1-s;
     // Wer die Passlinie erreichen kann, geht hin
     if(!fl.lob&&fl.cut==null){let c=-1,cd=1e9;const l=D(fl.x0,fl.y0,fl.tx,fl.ty);for(let i=op*n+1;i<op*n+n;i++){const t=((px[i]-fl.x0)*(fl.tx-fl.x0)+(py[i]-fl.y0)*(fl.ty-fl.y0))/(l*l+.01);if(t<.15||t>1)continue;const X=fl.x0+(fl.tx-fl.x0)*t,Z=fl.y0+(fl.ty-fl.y0)*t,z=D(px[i],py[i],X,Z);if(z<3.4+at[i][4]*.2&&z<cd){cd=z;c=i;fl.cx=X;fl.cy=Z}}fl.cut=c}
     let got=-1;if(!fl.lob&&fl.i>2)for(let i=op*n;i<op*n+n;i++){if(fl.tr[i]||st[i]>0)continue;if(D(px[i],py[i],bx,by)<1.6+at[i][4]*.05){fl.tr[i]=1;if(r()<clamp(.6+(q[i]-q[fl.j])*.02+at[i][4]*.03-at[fl.j][2]*.03,.12,.95)){got=i;break}}}
     if(got>=0)give(k,got,{win:1,from:ix(fl.j),t:'int'});
     else{const to=fl.to,e=D(px[to],py[to],bx,by);const land=fl.i>=fl.n;
      if(fl.ab!=null&&(e<1.7&&f>.3||land&&e<6)){const x=clamp(px[to],6,W-6),y=clamp(py[to],8,92);let b=near(x,y,op)[0];if(U(op,y)<14)b=op*n;E(k,{t:'abs',s,q:ix(to),y:fl.ab});es=null;fl=null;own=-1;poss=op;run=0;assist=-1;since=0;cnt=0;go1=-1;rd=null;dead={t:30,k:'fk',s:op,j:b,x,y};mode='dead'}
      else       if(fl.head&&land&&r()<.06+at[op*n][5]*.025)give(k,op*n,{win:1,t:'fang'});
      else if((e<1.7&&(!fl.lob&&f>.3))||(land&&e<3)){
       if(fl.lob){const [a,d]=near(bx,by,op);if(d<2.7&&r()<clamp((fl.head?.44:.46)+(q[a]-q[to])*.02+(at[a][5]-at[to][5])*.025,.12,.85)){const s2=sd(a);if(fl.head){E(k,{s:s2,q:ix(a),win:1,t:'air'});poss=s2;run=0;cnt=0;assist=-1;const dir=s2?1:-1;fl=null;bx=px[a];by=py[a];own=-1;last=a;fl={k:'clr',x0:bx,y0:by,tx:clamp(bx+(r()-.5)*36,4,61),ty:clamp(by+dir*(20+r()*16),4,96),n:20,i:0,lob:1};mode='fly'}else give(k,a,{win:1,from:ix(fl.j),t:'air'});}
        else{const hdr=fl.head,j0=fl.j;last2=j0;run++;assist=j0;E(k,{t:'rcv',s,q:ix(to),from:ix(j0)});give(k,to);if(hdr&&D(bx,by,C,s?100:0)<17)shoot(k,to,{f:.62+at[to][5]*.03,ty:'head'})}}
       else{const j0=fl.j,sq=fl.sq;last2=j0;run++;assist=j0;E(k,{t:'rcv',s,q:ix(to),from:ix(j0)});give(k,to);if(sq&&D(bx,by,C,s?100:0)<22){const d=D(bx,by,C,s?100:0),e=near(bx,by,op)[1];
         // Der Torwart war beim Passgeber: Aus kurzer Entfernung und ungestört ist das Tor so gut wie leer
         shoot(k,to,d<SQ.tap&&e>SQ.e?{v:clamp(SQ.v-Math.max(0,d-7)*.022+(q[to]-q[op*n])*(five?F5T.tq:.006)+at[to][1]*.012,.5,.96),open:1,ty:'tap'}:{f:clear(to)?BASE*1.5:1.15,ty:'tap'})}}}
      else if(land)loose()}}
    else if(fl.k==='clr'){if(fl.i>=fl.n)loose()}
    else if(fl.i>=fl.n){const s=sd(fl.j),g=fl.g,F=fl,gy=s?100:0,dir=s?-1:1;fl=null;own=-1;
     if(F.res==='goal'){E(k,{s,q:-1,goal:ix(F.j),p:Math.round(F.p*100),kind:F.kind,as:F.as>=0?ix(F.as):-1,v:F.v,run,cn:since});dead={t:84,k:'goal',s:1-s,w:s,x:clamp(px[F.j]+(px[F.j]<C?-10:10),6,59),y:gy+dir*9};mode='dead';cnt=0}
     else if(F.res==='save'){px[g]=bx;const h=r();sv[s]=k;E(k,{s:1-s,q:0,save:1,v:F.v,by:ix(F.j)});if(h<.54){poss=s;give(k,g);cnt=cnt&&T[1-s].tac.cnt>.8?cnt:0}else if(h<.72)corner(k,s,bx+(r()-.5)*8);else{fl={k:'clr',x0:bx,y0:by,tx:clamp(bx+(r()-.5)*26,8,57),ty:gy+dir*(9+r()*7),n:8,i:0};mode='fly'}}
     else if(F.res==='post'){E(k,{s,q:-1,miss:'Pfosten!',v:F.v,by:ix(F.j)});fl={k:'clr',x0:bx,y0:by,tx:clamp(C+(bx-C)*2.2+(r()-.5)*12,6,59),ty:gy+dir*(8+r()*10),n:9,i:0};mode='fly'}
     else if(F.res==='block'){E(k,{s:1-s,q:ix(F.blk),win:1,t:'blk'});if(r()<.25)corner(k,s,bx);else if(r()<.55){poss=s;give(k,F.blk)}else loose()}
     else{E(k,{s,q:-1,miss:'Vorbei!',v:F.v,by:ix(F.j)});dead={t:24,k:'gk',j:g};mode='dead';poss=1-s}}}
   if(rec){const z=k*(M*2+3);for(let j=0;j<M;j++){fr[z+j*2]=px[j]/W*100;fr[z+j*2+1]=py[j]}fr[z+M*2]=bx/W*100;fr[z+M*2+1]=by;fr[z+M*2+2]=bh;cu[k]=own>=0?own:fl?.k==='pass'?fl.j:fl?.k==='shot'?fl.j:-1}}
  // Die ganze Halbzeit samt Nachspielzeit liegt gleichmäßig auf 45 Einheiten, mins() macht daraus die Spielminute
  for(const e of ev)e.m=t0+(e.m+.5)*45/len;ev.n=len;
  if(rec){ev.fr=fr;ev.cu=cu.subarray(0,len);ev.M=M}
  return ev},
 // Spielminute für die Anzeige: [Minute, Nachspielzeit oder 0, Sekunden]
 // Vom Tor bis zum Anstoß steht die Uhr, dafür läuft sie im Rest des Abschnitts eine Spur schneller. ev = Tore mit Zeitpunkt
 JUBEL:90,
 mins(m,X,ev=[]){const h=hz(m,X.length);{const n=X[h]||(h>1?this.NV:this.N),G=ev.filter(e=>hz(e[0],X.length)===h).map(e=>(e[0]-h*45)/45*n),steh=s=>G.reduce((a,g)=>a+clamp(s-g,0,this.JUBEL),0),s=(m-h*45)/45*n;if(G.length)m=h*45+(s-steh(s))/Math.max(1,n-steh(n))*45}
  if(h>1){const z=(X[2]||this.NV)/this.NV,t=clamp((m-90)*z,0,45*z-.01)/1.5,a=Math.floor(t);return[90+Math.min(a,30),t>=30?a-29:0,Math.floor(t%1*60)]}const z=(X[h]||this.N)/this.N,t=clamp((m-h*45)*z,0,45*z-.01),a=Math.floor(t);return[h*45+Math.min(a,45),t>=45?a-44:0,Math.floor(t%1*60)]}};
