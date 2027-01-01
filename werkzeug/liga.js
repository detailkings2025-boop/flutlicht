// Erzeugt js/data/liga.js: die Startaufstellung aller zehn Divisionen, für jeden Spieler gleich.
// Aufruf: node werkzeug/liga.js (Spiel läuft lokal auf Port 8150). Danach startet die Liga-Welt für neue Spieler mit diesen Teams.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const NAMEN=['FC Nordkurve','Ascheplatz United','SV Flankengott','Real Bolzplatz','Atlético Abseits','Eintracht Eckfahne','Inter Grätsche','Sporting Hackentrick','Borussia Latte','Lok Langholz','Juventus Jogabonito','Olympique Ohnepass','AC Außenrist','Racing Rückpass','FC Tunnelblick','Union Untergrätsche','TSV Traumpass','Vorwärts Volley','Fortuna Fehlpass','Wacker Wadenkrampf','Viktoria Videobeweis','Kickers Kopfball','Concordia Konter','Alemannia Abstauber','Standard Steilpass','Deportivo Doppelpass','Benfica Beinschuss','Sparta Spielmacher','Roter Stern Rabona','AS Abpfiff','Celtic Chancentod','PSV Pfostenschuss','SC Seitfallzieher','Dynamo Dribbling','FC Freistoß','Hertha Hattrick','Rapid Reservebank','Ajax Abwehrriegel','Torpedo Torjubel','Feyenoord Fernschuss'];
(async()=>{const b=await chromium.launch(),p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('PE',e.message));await p.goto('http://127.0.0.1:8150/');await p.waitForTimeout(600);
const r=await p.evaluate(NAMEN=>{const OFF=[1.7,1.1,.5,0,-.5,-1.1,-1.7,.2],frei=klubF().map(x=>[...x]),d=[null],e=[];let nn=0;const inDiv={};
 // Zuerst bekommt jede Division die echten Vereine, die zu ihr passen, der Rest wird mit erfundenen Mannschaften aufgefüllt
 const soll=[];for(let v=10;v;v--)OFF.slice(0,v===10?7:8).forEach(o=>soll.push({v,T:DIVT[v]+o,id:null}));
 const paare=[];soll.forEach((s,i)=>frei.forEach(([k,f])=>{const a=Math.abs(f-s.T);if(a<1.15)paare.push([a,i,k])}));paare.sort((a,b)=>a[0]-b[0]);const weg=new Set();
 for(const [,i,k] of paare)if(!soll[i].id&&!weg.has(k)){soll[i].id=k;weg.add(k)}
 // Unten gibt es keine schwachen Icons: lieber der nächste echte Verein, auch wenn er etwas abweicht
 for(const s of soll)if(!s.id&&s.T<81){const x=frei.filter(x=>!weg.has(x[0])).sort((a,b)=>Math.abs(a[1]-s.T)-Math.abs(b[1]-s.T))[0];if(x&&Math.abs(x[1]-s.T)<3){s.id=x[0];weg.add(x[0])}}
 for(const s of soll)if(!s.id){const da=inDiv[s.v]||=new Map();let best=null;for(let t=0;t<24;t++){const x=G.cup.bau(s.T,[]);if(!x.q||x.c||x.x>.7)continue;const dop=x.q.slice(0,11).reduce((a,y)=>a+(da.get(y[0])||0),0);if(!best||dop<best.dop)best={...x,dop}}
  if(!best)throw Error('keine Elf für '+s.T);best.q.slice(0,11).forEach(y=>da.set(y[0],(da.get(y[0])||0)+1));s.id='#'+e.length;e.push([NAMEN[nn++],best.f,best.q.map(y=>PLAYERS[y[0]].key)])}
 for(let v=1;v<11;v++)d[v]=soll.filter(s=>s.v===v).map(s=>s.id);
 return{d,e,ohne:frei.filter(x=>!weg.has(x[0])).map(x=>CLUB[x[0]]),n:nn,schnitt:d.slice(1).map((l,i)=>l.map(x=>x[0]==='#'?e[+x.slice(1)][0]:CLUB[x]).join(', '))}},NAMEN);
fs.writeFileSync(path.join(__dirname,'../js/data/liga.js'),`// Startaufstellung der Liga, erzeugt mit werkzeug/liga.js. d = Teams je Division (Vereinskürzel oder #Nummer aus e), e = erfundene Mannschaften [Name, Formation, Karten]\nconst LW0=${JSON.stringify({d:r.d,e:r.e})};\n`);
r.schnitt.forEach((x,i)=>console.log(i+1+':',x));console.log('erfunden',r.n,'von',NAMEN.length,'| nicht dabei:',r.ohne.join(', '));process.exit()})().catch(e=>{console.log(e.message.slice(0,400));process.exit(1)})
