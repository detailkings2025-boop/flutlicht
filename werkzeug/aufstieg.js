// Aufstiegs-Messlatte: Wie stark ist das eigene Team nach 1, 2, 3, 5, 10, … Spielstunden, und in welcher Division steht es?
// Aufruf: node werkzeug/aufstieg.js <Port> [Sekunden] [Tage]. Zielwerte: werkzeug/MUENZEN.md, Abschnitt „Aufstieg“
// Packs, Löhne, Ziele, Level, Trophäen, Liga, SBCs und Verkäufe laufen über die echten Funktionen. Spielergebnisse werden gewürfelt:
// im Draft nach der Draft-Messung, in der Liga nach dem Stärke-Unterschied (Sim-Messung: +2 / +4 / +8 = 64 / 79 / 94 %).
const QUOTE=[[.92,.87,.8,.7],[.8,.7,.6,.53],[.64,.6,.5,.47],[.61,.5,.45,.39]];
// h = Stunden am Tag, st = Draft-Stufe, kauf: packs = alle Münzen in Legenden-Packs, karten = gezielt einzelne Karten fürs Team
const TYPEN=[{n:'Normal, 1 h am Tag, Schwer, kauft Packs',h:1,st:2,kauf:'packs'},{n:'Viel, 3 h am Tag, Schwer, kauft Packs',h:3,st:2,kauf:'packs'},{n:'Viel, 3 h am Tag, Profi, kauft gezielt Karten',h:3,st:3,kauf:'karten'}];
const {chromium}=require('playwright'),PORT=process.argv[2]||8150,SEK=+process.argv[3]||45,TAGE=+process.argv[4]||14;
const lauf=async(b,T)=>{const p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('Seitenfehler',e.stack.slice(0,300)));await p.goto(`http://127.0.0.1:${PORT}/#neu`);await p.waitForTimeout(900);
return p.evaluate(({QUOTE,T,SEK,TAGE})=>{
 U.be('voll');window.render=()=>{};window.melde=()=>{};window.toastK=()=>{};store.set=()=>{};snd.muenz=snd.ok=snd.pop=()=>{};
 const RD=Date;let off=0;window.Date=class extends RD{constructor(...a){a.length?super(...a):super(RD.now()+off)}static now(){return RD.now()+off}};
 const NEU=JSON.stringify(K),elf=elfVon('FCB'),G0=o=>({k:'cup',m:'d',mo:'',n:11,hv:1,tr:[null],fo:[elf.f],sq:[elf.q.map(x=>[x,0])],wn:0,rd:0,...o});
 const tore=(win,re)=>{if(re){const x=pois(1.1);return[x,x]}let a,b;do{a=pois(1.7);b=pois(1.3)}while(win?a<=b:a>=b);return[a,b]},spiel=(g,win,re=Math.random()<.2)=>{g.win=win;g.er2=tore(win,re);zaehlSpiel(g)};
 const t0=performance.now(),OUT=[];
 do{for(const k in K)delete K[k];Object.assign(K,JSON.parse(NEU));off=0;const L=[];let TM=null,nA=0;
  const messe=()=>{let B=null;for(const f of ['4-3-3','4-2-3-1','4-4-2']){const q=besteElf(f);if(q.slice(0,11).some(x=>x==null))continue;const g={n:11,hv:0,fo:[f],sq:[q.map(x=>[x,0])],tr:[]},s=G.cup.str(g,0);if(!B||s.f>B.f)B={...s,q,fm:f}}TM=B;return B};
  const auf=()=>{while(K.p.length){packOff(0);UI.po=null;nA++;zaehl('pack')}};
  const kaufe=()=>{KU.dverk();if(T.kauf==='packs'){while(K.mu>=PREIS.legende){K.mu-=PREIS.legende;K.p.push('legende');auf()}return}
   // Die schwächste Stelle verbessern: beste bezahlbare Karte für den Platz, mindestens zwei Punkte besser
   for(let i=0;i<12&&K.mu>900;i++){messe();if(!TM)break;const F=FORM[11][TM.fm].f,o=range(11).sort((a,b)=>effR(PLAYERS[TM.q[a]],F[a])-effR(PLAYERS[TM.q[b]],F[b]));let ok=0;
    for(const k of o.slice(0,4)){const alt=effR(PLAYERS[TM.q[k]],F[k]),nm=new Set(TM.q.slice(0,11).filter((_,j)=>j!==k).map(x=>PLAYERS[x].n)),p=KARTE.filter(p=>!K.c[p.key]&&kaufbar(p)&&!nm.has(p.n)&&isMain(p,F[k])&&p.r>=alt+2&&kPreis(p)<=K.mu).sort((a,b)=>b.r-a.r||kPreis(a)-kPreis(b))[0];if(p){K.mu-=kPreis(p);K.c[p.key]=1;ok=1;break}}
    if(!ok)break}};
  auf();messe();const mk=h=>L.push({h,r:TM.avg,c:TM.ch,f:TM.f,d:divi(),n:nA,mu:Math.round(K.mu),sp:TM.q.slice(0,11).filter(x=>{const p=PLAYERS[x];return p.ev||p.ik||p.he}).length});mk(0);
  for(let d=1,H=0;d<=TAGE;d++){off=(d-1)*864e5;const t=tag();t.p=1;plusMu(TAGM[(K.gr||0)%7]);zaehl('tag');K.p.push(GRATIS[(K.gr||0)%7]);K.gr=(K.gr||0)+1;
   for(let s=0;s<T.h;s++){let z=60;auf();
    for(let i=0;i<7;i++){if(!K.li||K.li.d>=(K.li.n||7)&&!K.li.rl)ligaNeu();z-=2;const Li=K.li,x=Li.rl?Li.rg:Li.g[plan(Li.d)[0][1]-1],q=1/(1+Math.exp(-.33*(TM.f-teamS(x.id)))),u=.24*4*q*(1-q),w=Math.random(),win=w<q-u/2,g=G0({m:'l',li:Li});if(Li.rl){const y=Math.random()<q;spiel(g,y);ligaRel(y)}else{spiel(g,win,w>=q-u/2&&w<q+u/2);ligaSpiel(g.er2)}}
    while(z>7){const g=G0({mo:'',st:T.st});z-=2.5;while(g.wn<4){z-=2;const w=Math.random()<QUOTE[T.st][g.rd];spiel(g,w);if(!w)break;g.wn++;g.rd++}draftLohn(g)}
    if(s===T.h-1){let n=0;for(const q of sbcs())while(n<(T.h>1?8:3)&&sbN(q)<q.z[1]&&!q.p){const l=sbAuto(q);if(!sbPruef(q,l).every(x=>x[0])||l.filter(k=>K.c[k]<2).length>3)break;UI.sb=q.id;UI.sl=l;UI.sbj=1;KU.sbab();n++}
     K.er||={};for(const e of ERF){const x=K.er[e[0]]||=[0,0];x[0]=Math.max(x[0],erfSt(e));plusMu(erfHol(e))}albPruef()}
    auf();kaufe();auf();messe();mk(++H)}}
  OUT.push(L)}while(performance.now()-t0<SEK*1e3);
 // Was in den Packs steckt: bestes Rating je Pack
 const PK={};for(const t of ['silber','gold','premium','spez','event','legende']){const r=[];for(let i=0;i<150;i++)r.push(...packInhalt(t).map(p=>p.r));const n=r.length/150;PK[t]=[80,83,85,87,89].map(x=>+(r.filter(y=>y>=x).length/150).toFixed(2))}
 return{OUT,PK}},{QUOTE,T,SEK,TAGE})};
(async()=>{const b=await chromium.launch(),R=await Promise.all(TYPEN.map(T=>lauf(b,T)));await b.close();
TYPEN.forEach((T,i)=>{const O=R[i].OUT,N=O[0].length,hs=[0,1,2,3,5,7,10,14,21,30,42,60,90].filter(h=>h<N);if(hs.at(-1)!==N-1)hs.push(N-1);console.log(`\n${T.n} (${O.length} Läufe)\nStunde   Tag  Rating  Chemie  Stärke  Division  Packs  Sonderkarten`);
 for(const h of hs){const m=k=>O.reduce((a,l)=>a+l[h][k],0)/O.length;console.log([h,Math.ceil(h/T.h)||1,m('r').toFixed(1),m('c').toFixed(0),m('f').toFixed(1),m('d').toFixed(1),m('n').toFixed(0),m('sp').toFixed(1)].map((x,j)=>String(x).padStart([6,6,8,8,8,10,7,14][j])).join(''))}});
console.log('\nKarten je Pack ab 80 / 83 / 85 / 87 / 89:');for(const t in R[0].PK)console.log(t.padEnd(9)+R[0].PK[t].join(' / '))})().catch(e=>{console.log(e.message.slice(0,700));process.exit(1)});
