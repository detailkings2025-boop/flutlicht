// ===== Sammelkarten für den Draft-Bereich =====
// Jede Karte ist ein eigener Spieler-Eintrag mit eigener Nummer ab 10000. Sie liegen hinter PLAYERS (über den Prototyp),
// damit Simulation, Aufstellung und Chemie sie wie normale Spieler finden, das Quiz und die Minispiele sie aber nie sehen.
// Neue Events einfach unten ergänzen: d = Muster (siehe js/karte.js), von, bis, Karten als "Name|Wert|Position".
const FCW={'Kylian Mbappé':91,'Erling Haaland':91,'Rodri':90,'Ousmane Dembélé':90,'Vitinha':90,'Harry Kane':90,'Michael Olise':90,'Pedri':90,'Lamine Yamal':90,'Thibaut Courtois':90};
const EVENTS=[
 {id:'th',d:'blitz',n:'Thunderstruck',c1:'#3b2b8f',c2:'#8fd0ff',von:'2026-11-20',bis:'2026-12-04',k:`George Best|92|RF
Alessandro Nesta|91
Sócrates|91|ZOM
Gabriel Batistuta|90
Lamine Yamal|92
Harry Kane|91
Bruno Fernandes|90
Warren Zaïre-Emery|89|ZM
Nico Schlotterbeck|89
Micky van de Ven|87|ZIV
Christian Pulisic|87
Manuel Neuer|86
Kevin Schade|86|LF`},
 {id:'t15',d:'tw',n:'Team der Woche',c1:'#1c1a17',c2:'#f3dc93',von:'2026-12-16',bis:'2027-01-06',k:`Federico Dimarco|87
Cody Gakpo|86|LF
Marcos Llorente|86|RV
Ben White|86|RV`},
 {id:'ww',d:'eis',n:'Winter Wildcards',c1:'#0f5f6b',c2:'#dffbff',von:'2026-12-18',bis:'2027-01-01',k:`Diego Maradona|96|ZOM
Pelé|96|ST
Paolo Maldini|94|ZIV
Franz Beckenbauer|94|ZIV
Andrés Iniesta|93|ZM
Ruud Gullit|93|ZOM
Eusébio|93|LF
Rodri|92|ZDM
Lilian Thuram|91|ZIV
Jairzinho|91|RF
Abédi Pelé|91|ZOM
Iker Casillas|91|TW
Jamal Musiala|91|ST
Khvicha Kvaratskhelia|91|LF
Wesley Sneijder|90|ZOM
Willian Pacho|90|ZIV
Bradley Barcola|90|ST
Dayot Upamecano|90|ZDM
Franck Ribéry|90|LF
William Saliba|90|ZIV
N'Golo Kanté|90|ZDM
Lautaro Martínez|89|ZOM
Nicolò Barella|89|ZM
Adrien Rabiot|89|ZIV
Blaise Matuidi|89|ZM
Park Ji-sung|89|LM
Enzo Francescoli|89|ZOM
Uli Hoeneß|89|ST
Pablo Aimar|89|ZOM
Ángel Di María|88|RF
Diogo Costa|88|TW
Rúben Dias|88|ZIV
João Pedro|88|ST
Sandro Tonali|88|RV
Antoine Griezmann|88|ST
Nico O'Reilly|88|LV
Dan Burn|88|ST
Theo Hernández|87|ZM
Victor Osimhen|87|ST
José María Gutiérrez|87|ZOM
Kyle Walker|86|RV
Hakim Ziyech|86|RF`},
 {id:'rr',d:'riot',n:'Running Riot',c1:'#7d1420',c2:'#ffb35c',von:'2027-01-01',bis:'2027-01-08',k:`Raphinha|91
Waldemar Anton|90|ZIV
Niclas Füllkrug|90|ST
Pascal Groß|90|ZM
Marquinhos|90|ZIV
Elliot Anderson|89
Joshua Kimmich|89
Donyell Malen|89
Florian Wirtz|89
Julian Brandt|88
Ezri Konsa|88|ZIV
Willi Orbán|88|ZIV
Fermín López|88
Arda Güler|87
João Neves|87
Leandro Trossard|87|LF`},
 // Eigenes Dauer-Event: läuft nie ab, ist aber fast nie zu ziehen (Chancen in GOATC)
 {id:'goat',d:'goat',im:1,n:'The GOATs',c1:'#050505',c2:'#ffd24a',von:'2027-01-01',bis:'2099-12-31',k:`Lionel Messi|99|RF|93,97,99,99,43,76
Cristiano Ronaldo|99|ST|97,99,89,97,46,96`}];
// Karten von Spielern, die es nur im Draft-Bereich gibt: Land, Position, Wert, Vereine, Rang (i Icon, h Hero)
const KARTEN_NEU=`George Best|gb-nir|RF|90|MUN|i
Sócrates|br|ZOM|89||i
Jairzinho|br|RF|90||i
Eusébio|pt|ST|91||i
Enzo Francescoli|uy|ZOM|88||i
Uli Hoeneß|de|ST|88|FCB|i
Warren Zaïre-Emery|fr|ZM|84|PSG|
Kevin Schade|de|LF|78|BRE|
Ben White|gb-eng|RV|82|ARS|
Nico O'Reilly|gb-eng|LV|80|MCI|
Dan Burn|gb-eng|ZIV|80|NEW|
Ezri Konsa|gb-eng|ZIV|83|AVL|`;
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
 for(const z of FC_RAW.split('\n')){const a=z.split('|');if(z[0]==='>'){c=a[0].slice(1);lg=a[2];if(a[1]){still(CLUB,c,a[1]);still(LIGA,c,lg.replace(/^w/,''))}continue}
  const m=a[1][0]==='*',fr=a[1][0]==='!',n=m||fr?a[1].slice(1):a[1],r=+a[4],q=m&&byName[n],id=q?1e4+q.id:1e6+parseInt(a[0],36);
  const p=rein(add(id,{n,nat:a[2],pos:[...a[3]].map(x=>P2[x.charCodeAt(0)-65]),cl:[c],r,lg,st:a[5].match(/../g).map(Number),key:m||NEUN.has(n)?n:'f'+a[0],t:art(r),fr,w:lg[0]==='w'}));if(!fr&&!roh[n]&&!p.w)roh[n]=p}
 // Icons und Heroes. Werte der Minispiele liegen etwas höher als die Kartenwerte, deshalb umgerechnet. Bekannte Werte stehen in FCW
 const fc=p=>FCW[p.n]??(p.ik?Math.round(85+(p.r-86)*.85):p.r>80?Math.round(80+(p.r-80)*.7):p.r);
 for(const p of PLAYERS)if(!p.x&&!tab[1e4+p.id]){const k=add(1e4+p.id,{n:p.n,nat:p.nat,pos:p.pos,cl:p.cl,r:fc(p),ik:p.ik,he:p.he,leg:p.leg,l2:p.l2,key:p.n,t:p.ik?'ik':p.he?'he':art(fc(p))});
  // Wer gerade keinen Verein in EA FC 27 hat, wird nicht mehr gezogen, bleibt aber in der Sammlung
  if(p.ik||p.he||p.leg&&!roh[p.n])rein(k)}
 KARTEN_NEU.split('\n').forEach((l,i)=>{const [n,nat,pos,r,cl,g]=l.split('|');if(KKEY[n]==null)rein(add(18000+i,{n,nat,pos:[pos],cl:cl?cl.split(','):[],r:+r,ik:g==='i',he:g==='h',leg:!!g,key:n,t:g==='i'?'ik':g==='h'?'he':'go'}))});
 EVENTS.forEach((e,j)=>{e.ids=[];e.k.split('\n').forEach((l,i)=>{const [n,r,pos,wt]=l.split('|'),b=KKEY[n]!=null?tab[KKEY[n]].value:roh[n]||byName[n];if(!b)return console.warn('Karte fehlt',n);const id=2e4+j*200+i;e.ids.push(id);
  rein(add(id,{n,nat:b.nat,cl:b.cl,lg:b.lg,st:b.st,sr:b.r,sp:b.pos[0],pos:pos?[pos,...b.pos.filter(x=>x!==pos&&x!=='TW'&&!b.x)]:b.pos,r:+r,ik:b.ik,he:b.he,leg:b.leg,key:n+'|'+e.id,ev:e.id,t:'ev',...(wt?{wt:wt.split(',').map(Number)}:{})}))})});
 Object.setPrototypeOf(PLAYERS,Object.create(Array.prototype,tab))}
const evOf=p=>p.ev&&EVENTS.find(e=>e.id===p.ev);
const evNow=(d=new Date())=>{const t=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);return EVENTS.filter(e=>!e.im&&e.von<=t&&t<=e.bis)};

// The GOATs: Chance je Pack und je Auswahl im Draft, 1 zu n
const GOATC={bronze:20000,silber:12000,gold:5000,premium:2000,spez:700,event:700,legende:250,start:20000,draft:4000};
const goatJa=(w,x=Math.random())=>x<1/(GOATC[w]||1e9),goatP=()=>{const l=EVENTS.find(e=>e.id==='goat').ids;return PLAYERS[l[Math.floor(Math.random()*l.length)]]};
