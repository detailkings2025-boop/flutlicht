// Aufstiegs-Messlatte: Wie stark ist das eigene Team nach 1, 2, 3, 5, 10, … Spielstunden, und in welcher Division steht es?
// Aufruf: node werkzeug/aufstieg.js <Port> [Sekunden] [Tage]. Zielwerte: werkzeug/MUENZEN.md, Abschnitt „Aufstieg“
// Packs, Löhne, Ziele, Level, Trophäen, Liga, SBCs und Verkäufe laufen über die echten Funktionen. Spielergebnisse werden gewürfelt:
// im Draft nach der Draft-Messung, in der Liga nach dem Stärke-Unterschied (Sim-Messung: +2 / +4 / +8 = 64 / 79 / 94 %).
const QUOTE=[[.92,.87,.8,.7],[.8,.7,.6,.53],[.64,.6,.5,.47],[.61,.5,.45,.39]];
// h = Stunden am Tag, st = Draft-Stufe, kauf: packs = alle Münzen in Legenden-Packs, markt = verkauft Überzähliges auf dem Transfermarkt (5 Plätze je Stunde) und kauft dort Verbesserungen
const TYPEN=[{n:'Normal, 1 h am Tag, Schwer, nutzt den Markt',h:1,st:2,kauf:'markt'},{n:'Viel, 3 h am Tag, Schwer, nutzt den Markt',h:3,st:2,kauf:'markt'},{n:'Viel, 3 h am Tag, Profi, nutzt den Markt',h:3,st:3,kauf:'markt'}];
const {chromium}=require('playwright'),PORT=process.argv[2]||8150,SEK=+process.argv[3]||45,TAGE=+process.argv[4]||14;
const lauf=async(b,T)=>{const p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('Seitenfehler',e.stack.slice(0,300)));await p.goto(`http://127.0.0.1:${PORT}/#neu`);await p.waitForTimeout(900);
return p.evaluate(({QUOTE,T,SEK,TAGE})=>{
 U.be('voll');window.render=()=>{};window.melde=()=>{};window.toastK=()=>{};store.set=()=>{};snd.muenz=snd.ok=snd.pop=()=>{};
 const RD=Date;let off=0;window.Date=class extends RD{constructor(...a){a.length?super(...a):super(RD.now()+off)}static now(){return RD.now()+off}};
 const NEU=JSON.stringify(K),elf=elfVon('FCB'),G0=o=>({k:'cup',m:'d',mo:'',n:11,hv:1,tr:[null],fo:[elf.f],sq:[elf.q.map(x=>[x,0])],wn:0,rd:0,...o});
 const tore=(win,re)=>{if(re){const x=pois(1.1);return[x,x]}let a,b;do{a=pois(1.7);b=pois(1.3)}while(win?a<=b:a>=b);return[a,b]},spiel=(g,win,re=Math.random()<.2)=>{g.win=win;g.er2=tore(win,re);zaehlSpiel(g)};
 const t0=performance.now(),OUT=[];
 do{for(const k in K)delete K[k];Object.assign(K,JSON.parse(NEU));off=0;const L=[];let TM=null,nA=0,VK=0,KA=0,AN=0,BE=0;
  const messe=()=>{let B=null;for(const f of ['4-3-3','4-2-3-1','4-4-2']){const q=besteElf(f);if(q.slice(0,11).some(x=>x==null))continue;const g={n:11,hv:0,fo:[f],sq:[q.map(x=>[x,0])],tr:[]},s=G.cup.str(g,0);if(!B||s.f>B.f)B={...s,q,fm:f}}TM=B;return B};
  const auf=()=>{while(K.p.length){packOff(0);UI.po=null;nA++;zaehl('pack')}};
  const kaufe=()=>{KU.dverk();if(T.kauf==='packs'){while(K.mu>=PREIS.legende){K.mu-=PREIS.legende;K.p.push('legende');auf()}return}
   // Verkaufen: je Stunde die fünf wertvollsten Karten, die nicht im Team stehen, zum Wert abzüglich Gebühr
   messe();if(!TM)return;const im=new Set(TM.q.map(x=>PLAYERS[x].key));let v=0;const ge=Object.keys(K.c).map(k=>[PLAYERS[KKEY[k]],K.c[k]]).filter(([p,n])=>p&&(n>1||!im.has(p.key))).sort((a,b)=>mWert(b[0])-mWert(a[0])).slice(0,5);
   for(const [p] of ge){v+=mWert(p)*(1-MGEB);if(!--K.c[p.key])kWeg(p.key)}K.mu+=v;VK+=v;
   K.t[0].f=TM.fm;K.t[0].q=TM.q.map(x=>x==null?null:PLAYERS[x].key);
   for(let i=0;i<8;i++){let B=null;const P=mPos();AN+=P.length;for(const pos of P){const b=mBasis(pos).r,l=mOff(pos);if(l.some(x=>effR(PLAYERS[KKEY[x[0]]],pos)>b))BE++;for(const x of l){const p=PLAYERS[KKEY[x[0]]],d=effR(p,pos)-b;if(!x[2]&&d>0&&x[1]<=K.mu&&!TM.q.slice(0,11).some(y=>PLAYERS[y].n===p.n)){const w=d**1.3/(x[1]+800);if(!B||w>B.w)B={w,x,p}}}}
    if(!B)break;B.x[2]=1;K.mu-=B.x[1];K.c[B.p.key]=(K.c[B.p.key]||0)+1;KA++;messe();K.t[0].f=TM.fm;K.t[0].q=TM.q.map(x=>x==null?null:PLAYERS[x].key)}};
  auf();messe();const mk=h=>L.push({h,r:TM.avg,c:TM.ch,f:TM.f,d:divi(),n:nA,vk:Math.round(VK),ka:KA,be:BE/Math.max(1,AN)*100,mu:Math.round(K.mu),sp:TM.q.slice(0,11).filter(x=>{const p=PLAYERS[x];return p.ev||p.ik||p.he}).length});mk(0);
  for(let d=1,H=0;d<=TAGE;d++){off=(d-1)*864e5;const t=tag();t.p=1;plusMu(TAGM[(K.gr||0)%7]);zaehl('tag');K.p.push(GRATIS[(K.gr||0)%7]);K.gr=(K.gr||0)+1;
   for(let s=0;s<T.h;s++){let z=60;auf();
    for(let i=0;i<7;i++){if(!K.li||K.li.d>=(K.li.n||7)&&!K.li.rl)ligaNeu();z-=2;const Li=K.li,x=Li.rl?Li.rg:Li.g[plan(Li.d)[0][1]-1],q=1/(1+Math.exp(-.33*(TM.f-teamS(x.id)))),u=.24*4*q*(1-q),w=Math.random(),win=w<q-u/2,g=G0({m:'l',li:Li});if(Li.rl){const y=Math.random()<q;spiel(g,y);ligaRel(y)}else{spiel(g,win,w>=q-u/2&&w<q+u/2);ligaSpiel(g.er2)}}
    while(z>7){const g=G0({mo:'',st:T.st});z-=2.5;while(g.wn<4){z-=2;const w=Math.random()<QUOTE[T.st][g.rd];spiel(g,w);if(!w)break;g.wn++;g.rd++}draftLohn(g)}
    if(s===T.h-1){let n=0;for(const q of sbcs())while(n<(T.h>1?8:3)&&sbN(q)<q.z[1]&&!q.p){const l=sbAuto(q);if(!sbPruef(q,l).every(x=>x[0])||l.filter(k=>K.c[k]<2).length>3)break;UI.sb=q.id;UI.sl=l;UI.sbj=1;KU.sbab();n++}
     K.er||={};for(const e of ERF){const x=K.er[e[0]]||=[0,0];x[0]=Math.max(x[0],erfSt(e));plusMu(erfHol(e))}albPruef();let gm=0;for(const [key,i] of [...galOff()])gm+=galHol(key,i);plusMu(gm);UI.nk=null}
    auf();kaufe();auf();messe();mk(++H)}}
  OUT.push(L)}while(performance.now()-t0<SEK*1e3);
 // Was in den Packs steckt: bestes Rating je Pack
 const PK={};const WE={};for(const t of ['silber','gold','premium','spez','event','legende']){const r=[];for(let i=0;i<150;i++)r.push(...packInhalt(t).map(p=>p.r));const n=r.length/150;WE[t]=0;for(let i=0;i<150;i++)WE[t]+=packInhalt(t).reduce((a,p)=>a+mWert(p),0)/150;PK[t]=[80,83,85,87,89].map(x=>+(r.filter(y=>y>=x).length/150).toFixed(2))}
 return{OUT,PK,WE}},{QUOTE,T,SEK,TAGE})};
(async()=>{const b=await chromium.launch(),R=await Promise.all(TYPEN.map(T=>lauf(b,T)));await b.close();
TYPEN.forEach((T,i)=>{const O=R[i].OUT,N=O[0].length,hs=[0,1,2,3,5,7,10,14,21,30,42,60,90].filter(h=>h<N);if(hs.at(-1)!==N-1)hs.push(N-1);console.log(`\n${T.n} (${O.length} Läufe)\nStunde   Tag  Rating  Chemie  Stärke  Division  Packs  Sonderkarten  Münzen  Erlös Markt  gekauft  Markt hat Bessere %`);
 for(const h of hs){const m=k=>O.reduce((a,l)=>a+l[h][k],0)/O.length;console.log([h,Math.ceil(h/T.h)||1,m('r').toFixed(1),m('c').toFixed(0),m('f').toFixed(1),m('d').toFixed(1),m('n').toFixed(0),m('sp').toFixed(1),Math.round(m('mu')),Math.round(m('vk')),m('ka').toFixed(0),m('be').toFixed(0)].map((x,j)=>String(x).padStart([6,6,8,8,8,10,7,14,9,12,9,15][j])).join(''))}});
console.log('\nKarten je Pack ab 80 / 83 / 85 / 87 / 89:');for(const t in R[0].PK)console.log(t.padEnd(9)+R[0].PK[t].join(' / ')+'   Marktwert '+Math.round(R[0].WE[t]))})().catch(e=>{console.log(e.message.slice(0,700));process.exit(1)});
