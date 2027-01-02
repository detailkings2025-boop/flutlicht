// Münz-Messlatte: Was verdient und öffnet ein Spieler an Tag 1, 2, 7 und 30?
// Aufruf: node werkzeug/muenzen.js <Port> [Sekunden] [tdw]. Das Spiel muss auf 127.0.0.1:<Port> laufen. Auswertung und Zielwerte: werkzeug/MUENZEN.md
// Packs, Löhne, Ziele, Level, Trophäen, Liga, SBCs und Verkäufe laufen über die echten Funktionen des Spiels. Nur die Spielergebnisse werden gewürfelt.
// ===== Annahmen =====
const ANN={
 // Minuten. Ein Spiel läuft laut dur() 84 s + 2 × 2,2 s = 1,5 min, dazu Halbzeit, Gegner ansehen, Verlängerung und Weiter-Tippen
 spiel:2,bau:2.5,pack:.13,sbc:.6,mini:5,
 // Siegquote je Runde im Draft (Leicht geschätzt, der Rest aus der Draft-Messung)
 quote:[[.92,.87,.8,.7],[.8,.7,.6,.53],[.64,.6,.5,.47],[.61,.5,.45,.39]],
 // Tages-Gegner hat feste Stärke, ungefähr wie Schwer
 tagQuote:[.62,.55,.46,.38],
 // Liga: Siegquote in Division 10, je Aufstieg weniger. Unentschieden immer 22 %
 liga:[.66,.045,.25],
 // Boss: Leben, das ein Angriff im Schnitt kostet, ohne ihn zu besiegen
 boss:18,
 // Chance auf eine Sonderkarte in Gold und Premium: mindestens so hoch rechnen (Anhebung im Januar 2027)
 b:{gold:.04,premium:.12},
 // Team-der-Woche-Pack, nur mit dem Zusatz „tdw“: Preis und Stück je Woche, solange es nicht in LPK steht
 tdw:[10000,2]};
// min = Minuten am Tag, st = Stufe (0 bis 3), liga = Spieltage, boss = Angriffe, sbc = höchstens so viele Aufgaben, mi = nur Minispiele
const TYPEN=[
 {n:'Gelegenheit',t:'20 min, Mittel',min:20,st:1},
 {n:'Normal',t:'60 min, Schwer, Tages-Gegner, 2 Ligaspiele, 1 Boss-Angriff, 3 SBCs',min:60,st:2,tag:1,liga:2,boss:1,sbc:3},
 {n:'Vielspieler',t:'180 min, Profi, Tages-Gegner, 6 Ligaspiele, 3 Boss-Angriffe, 10 SBCs',min:180,st:3,tag:1,liga:6,boss:3,sbc:10},
 {n:'Könner',t:'180 min, nur Profi-Drafts, gewinnt 85/80/75/70 % je Runde',min:180,st:3,q:[.85,.8,.75,.7]},
 {n:'Nur Minispiele',t:'45 min, 9 Spiele mit Freunden',min:45,mi:9}];
const {chromium}=require('playwright'),PORT=process.argv[2]||8150,SEK=+process.argv[3]||35,TDW=process.argv[4]==='tdw';
(async()=>{const b=await chromium.launch(),p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('Seitenfehler',e.stack.slice(0,300)));
await p.goto(`http://127.0.0.1:${PORT}/#neu`);await p.waitForTimeout(1000);
const R=await p.evaluate(({ANN,TYPEN,SEK,TDW})=>{
 U.be('voll');window.render=()=>{};window.melde=()=>{};window.toastK=()=>{};store.set=()=>{};snd.muenz=snd.ok=snd.pop=()=>{};
 for(const t in ANN.b)PKS[t].b=Math.max(PKS[t].b||0,ANN.b[t]);
 // Zeitreise, damit Tagesziele, Angebote, Boss und SBCs wechseln
 const RD=Date;let off=0;window.Date=class extends RD{constructor(...a){a.length?super(...a):super(RD.now()+off)}static now(){return RD.now()+off}};
 // Schneller ziehen: Ab dem Gold-Pack kommen nie normale Karten unter 74 vor, sie müssen nicht durchsucht werden. Das Ergebnis bleibt gleich
 const ALLE=[...KARTE],OBEN=ALLE.filter(p=>p.r>73||p.ev||p.ik||p.he),klein=new Set(['bronze','silber','start','wun']);let eng=0;KARTE.filter=f=>(eng?OBEN:ALLE).filter(f);
 const NEU=JSON.stringify(K),wert=l=>l.reduce((a,t)=>a+pkWert(t),0),leg=l=>l.filter(t=>t==='legende').length,t0=performance.now();
 const elf=elfVon('FCB'),G0=o=>({k:'cup',m:'d',mo:'',n:11,hv:1,tr:[null],fo:[elf.f],sq:[elf.q.map(x=>[x,0])],wn:0,rd:0,...o});
 const tore=(win,remis)=>{if(remis){const x=pois(1.1);return[x,x]}let a,b;do{a=pois(1.7);b=pois(1.3)}while(win?a<=b:a>=b);return[a,b]};
 const spiel=(g,win,remis=Math.random()<.2)=>{g.win=win;g.er2=tore(win,remis);zaehlSpiel(g)};
 function lauf(T,tage){for(const k in K)delete K[k];Object.assign(K,JSON.parse(NEU));off=0;const LOG=[];
  for(let d=1;d<=tage;d++){off=(d-1)*864e5;let z=T.min;const D={q:{},dop:0,l:0,lk:0,n:0,w:0,pk:{}};
   const auf=()=>{while(K.p.length){const t=K.p[0];eng=klein.has(t)?0:1;packOff(0);UI.po=null;D.n++;D.pk[t]=(D.pk[t]||0)+1;z-=ANN.pack;zaehl('pack')}eng=0};
   // Quelle messen: Münzen und Packs, die sie bringt
   const q=(n,f)=>{const m=K.mu,k=K.p.length;f();const neu=K.p.slice(k),x=D.q[n]||=[0,0,0];x[0]+=K.mu-m;x[1]+=wert(neu);x[2]+=leg(neu);D.w+=wert(neu);D.l+=leg(neu)};
   // Ziele und Level laufen in zaehl() mit und stecken sonst im Spiel-Lohn, deshalb getrennt
   const zi=zaehl,zq=(e,n)=>q('Ziele und Level',()=>zi(e,n));window.zaehl=zq;
   const netto=(n,f)=>{const v=D.q['Ziele und Level']?.slice()||[0,0,0],w0=D.w,l0=D.l,m=K.mu,k=K.p.length;f();const y=D.q['Ziele und Level']||[0,0,0],neu=wert(K.p.slice(k)),nl=leg(K.p.slice(k)),x=D.q[n]||=[0,0,0];x[0]+=K.mu-m-(y[0]-v[0]);x[1]+=neu-(y[1]-v[1]);x[2]+=nl-(y[2]-v[2]);D.w=w0+neu;D.l=l0+nl};
   netto('Tagesbelohnung',()=>{const t=tag();t.p=1;plusMu(TAGM[(K.gr||0)%7]);zaehl('tag');K.p.push(GRATIS[(K.gr||0)%7]);K.gr=(K.gr||0)+1});
   const draft=(mo,st,Q)=>{const g=G0({mo,st,td:tagK()});if(mo==='tag')K.td={d:tagK(),w:0,e:[],f:0};z-=ANN.bau;netto(mo==='tag'?'Tages-Gegner':'Drafts',()=>{while(g.wn<4){z-=ANN.spiel;const w=Math.random()<Q[g.rd];spiel(g,w);if(!w)break;g.wn++;g.rd++}draftLohn(g)})};
   if(T.mi)for(let i=0;i<T.mi;i++)netto('Minispiele',()=>{S={ph:'end',pl:[{on:1},{on:1}],hist:Array(d*50+i).fill('quiz'),res:{k:'quiz',add:[1,2]},code:'M'+d};LOCAL=true;ME=0;if(typeof rundeAb!=='undefined')rundeAb=Date.now()-3e5;zaehlRunde();S=null});
   auf();
   if(T.tag)draft('tag',2,ANN.tagQuote);
   if(T.boss&&!bossK().s)netto('Boss',()=>{for(let i=0;i<T.boss&&!bossK().s;i++){const B=bossK(),v=B.lp,w=Math.random()<.12;z-=ANN.spiel;B.lp=w?0:Math.max(0,v-ANN.boss*(.5+Math.random()));spiel(G0({m:'b',st:undefined}),w);if(v>50&&B.lp<=50)gibPack(['spez']);if(!B.lp){B.s=1;K.s.bo=(K.s.bo||0)+1;gibPack([...BL])}}});
   if(T.liga)netto('Liga',()=>{for(let i=0;i<T.liga;i++){if(!K.li||K.li.d>=(K.li.n||7)&&!K.li.rl)ligaNeu();z-=ANN.spiel;const L=K.li,w=Math.max(ANN.liga[2],ANN.liga[0]-ANN.liga[1]*(10-L.dv)),x=Math.random(),win=x<w,g=G0({m:'l',li:L});if(L.rl){spiel(g,win);ligaRel(win)}else{spiel(g,win,x>=w&&x<w+.22);ligaSpiel(g.er2)}}});
   auf();if(T.min&&!T.mi)while(z>ANN.bau+ANN.spiel){draft('',T.st,T.q||ANN.quote[T.st]);auf()}
   // SBCs: nur aus Doppelten und höchstens drei einzelnen Karten
   if(T.sbc)netto('SBCs',()=>{let n=0;for(const s of sbcs()){while(n<T.sbc&&sbN(s)<s.z[1]&&!s.p){const l=sbAuto(s);if(!sbPruef(s,l).every(x=>x[0])||l.filter(k=>K.c[k]<2).length>3)break;UI.sb=s.id;UI.sl=l;UI.sbj=1;KU.sbab();n++}}});
   auf();netto('Album',()=>albPruef());netto('Trophäen',()=>{K.er||={};for(const e of ERF){const x=K.er[e[0]]||=[0,0];x[0]=Math.max(x[0],erfSt(e));plusMu(erfHol(e))}});auf();
   const m=K.mu;D.dop=mfWert();KU.dverk();
   // Gekauft wird nur das Legenden-Pack, auf Wunsch vorher das Team-der-Woche-Pack (Inhalt wie ein Event-Pack gerechnet)
   if(TDW&&T.min>45){const [p,s]=LPK.tdw?[LPK.tdw.p,LPK.tdw.m]:ANN.tdw;if(d%7===1)K.tdwN=0;while(K.mu>=p&&K.tdwN<s){K.mu-=p;K.tdwN++;K.p.push(LPK.tdw?'tdw':'event');auf()}}
   while(K.mu>=PREIS.legende){K.mu-=PREIS.legende;K.p.push('legende');D.lk++;auf()}
   window.zaehl=zi;D.mu=Object.values(D.q).reduce((a,x)=>a+x[0],0);D.sa=Object.keys(K.c).length/ALLE.length*100;const S8=lauf.s8||=ALLE.filter(p=>p.r>79);D.s8=S8.filter(p=>K.c[p.key]).length/S8.length*100;LOG.push(D)}
  return LOG}
 const E=TYPEN.map(()=>[]);let run=0;do{TYPEN.forEach((T,i)=>{const kurz=T.n==='Könner';if(performance.now()-t0<SEK*1e3||!run)E[i].push(lauf(T,kurz?7:30))});run++}while(performance.now()-t0<SEK*1e3);
 // Kreisläufe: Pack kaufen und alles verkaufen, ganze Vereine kaufen und Album-Lohn holen, Trainer
 const ew={};for(const t of Object.keys(PKS)){if(t==='start'||t==='walk')continue;K.c={};eng=klein.has(t)?0:1;const n=t==='elf'?25:120;let s=0;for(let i=0;i<n;i++)for(const c of packInhalt(t))s+=kWert(c);ew[t]=[PKS[t].n,pkWert(t),s/n]}eng=0;
 const A=album(),ver=[];for(const k in A.L)for(const v in A.L[k]){const l=A.L[k][v];if(l.length<11)continue;const kost=l.reduce((a,p)=>a+kPreis(p),0),[m,pk]=typeof albLohn==='function'?albLohn(l):[ALOHN,'legende'];ver.push([CLUB[v],kost,m+(ew[pk]?.[2]||0),m+pkWert(pk),pk])}
 const tr=TRAIN.map(t=>[trPreis(t),trWert(t)]);
 const lohn=[0,1,2,3].map(st=>[1,2].map(a=>spielMu({m:'d',mo:'',st,win:true,er2:[a+1,1]}))[0]);
 const dw=DLOHN.map((L,st)=>{const Q=ANN.quote[st];let p=1,s=0;L.forEach((l,w)=>{const v=w<4?1-Q[w]:1;s+=p*v*wert(l);p*=Q[w]||0});return Math.round(s)});
 return{E,ew,ver,tr,lohn,dw,preis:PREIS,sek:(performance.now()-t0)/1e3}},{ANN,TYPEN,SEK,TDW});
await b.close();
const z=n=>Math.round(n).toLocaleString('de-DE'),k=(n,d=1)=>n.toFixed(d).replace('.',','),mi=(l,f)=>l.reduce((a,x)=>a+f(x),0)/l.length;
console.log('Preise: '+Object.entries(R.preis).map(([t,x])=>t+' '+z(x)).join(', '));
console.log('Münzen für ein 2:1 (Leicht, Mittel, Schwer, Profi): '+R.lohn.map(z).join(' / ')+'. Erwarteter Pack-Gegenwert je Draft: '+R.dw.map(z).join(' / '));
TYPEN.forEach((T,i)=>{const L=R.E[i];console.log(`\n${T.n} (${T.t}; ${L.length} Läufe)`);
 console.log('Tag'.padEnd(10)+['Münzen','Gratis-Packs','Doppelte','Packs auf','Leg. gewonnen','Leg. gekauft','Karten %','ab 80 %'].map(x=>x.padStart(15)).join(''));
 const zl=(n,a,b)=>{const T=L.map(l=>l.slice(a,b)).flat();if(!T.length)return null;console.log(n.padEnd(10)+[z(mi(T,x=>x.mu)),z(mi(T,x=>x.w)),z(mi(T,x=>x.dop)),k(mi(T,x=>x.n)),k(mi(T,x=>x.l),2),k(mi(T,x=>x.lk),2),k(mi(T,x=>x.sa)),k(mi(T,x=>x.s8))].map(x=>x.padStart(15)).join(''));return T};
 zl('1',0,1);zl('2',1,2);zl('7',6,7);if(L[0].length>29)zl('30',29,30);const a=zl('Ø 3 bis 7',2,7),e=L[0].length>29?zl('Ø 8 bis 30',7,30):a;
 const mue=mi(e,x=>x.mu+x.dop),leg=mi(e,x=>x.l+x.lk);console.log(`  Kaufkraft am Tag (eins davon): ${Object.entries(R.preis).map(([t,x])=>k(mue/x)+' '+t).join(', ')}`);
 console.log(`  Legenden-Packs am Tag: ${k(leg,2)}, also alle ${k(1/leg)} Tage oder ${k(T.min/60/leg)} Stunden Spielzeit. Nur mit Münzen: alle ${k(R.preis.legende/mue)} Tage`);
 const Q={};for(const x of e)for(const n in x.q){const y=Q[n]||=[0,0,0];x.q[n].forEach((v,i)=>y[i]+=v/e.length)}console.log('  Quellen (Münzen + Pack-Gegenwert, Legenden-Packs): '+Object.entries(Q).map(([n,x])=>`${n} ${z(x[0])} + ${z(x[1])}${x[2]?`, ${k(x[2],2)}`:''}`).join('; '))});
console.log('\nPack kaufen und alles verkaufen (Preis, Verkaufswert bei voller Sammlung, Anteil):');
console.log(Object.entries(R.ew).sort((a,b)=>b[1][2]/b[1][1]-a[1][2]/a[1][1]).map(([t,[n,p,w]])=>`${n} ${z(p)} → ${z(w)} (${Math.round(w/p*100)} %)${w>p*.75?' ZU HOCH':''}`).join('\n'));
const bar=R.ver.filter(x=>x[2]>=x[1]),pk=R.ver.filter(x=>x[3]>=x[1]);console.log(`\nVereine im Album: ${R.ver.length}. Ganz kaufen lohnt sich in Münzen bei ${bar.length}, samt Pack zum Ladenpreis bei ${pk.length}${pk.length?' KREISLAUF, z. B. '+pk.sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>`${x[0]}: kostet ${z(x[1])}, bringt ${z(x[3])}`).join('; '):''}`);
const LZ={};for(const x of R.ver)LZ[x[4]]=(LZ[x[4]]||0)+1;console.log('  Album-Lohn nach Pack: '+JSON.stringify(LZ));
console.log(`Trainer: ${z(Math.min(...R.tr.map(x=>x[0])))} bis ${z(Math.max(...R.tr.map(x=>x[0])))}, Verkauf höchstens ${Math.round(Math.max(...R.tr.map(x=>x[1]/x[0]))*100)} % davon`);
console.log(`\nDauer ${k(R.sek)} s`)})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1)});
