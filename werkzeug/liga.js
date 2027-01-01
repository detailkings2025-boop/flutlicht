// Erzeugt js/data/liga.js: die Startaufstellung aller zehn Divisionen, für jeden Spieler gleich.
// Echte Vereine gibt es genau einmal, den Rest füllen All-Stars eines Landes, einer Liga oder eines Erdteils.
// Aufruf: node werkzeug/liga.js (Spiel läuft lokal auf Port 8150). Danach WELTV in js/klub.js um 1 erhöhen, dann startet die Liga bei allen neu.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('PE',e.message));await p.goto('http://127.0.0.1:8150/');await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const OFF=[1.7,1.1,.5,0,-.5,-1.1,-1.7,.2],frei=klubF().map(x=>[...x]),d=[null],rs=seeded(2027);rs();
 const soll=[];for(let v=10;v;v--)OFF.slice(0,v===10?7:8).forEach(o=>soll.push({v,T:DIVT[v]+o,id:null}));
 const paare=[];soll.forEach((s,i)=>frei.forEach(([k,f])=>{const a=Math.abs(f-s.T);if(a<1.15)paare.push([a,i,k])}));paare.sort((a,b)=>a[0]-b[0]);const weg=new Set();
 for(const [,i,k] of paare)if(!soll[i].id&&!weg.has(k)){soll[i].id=k;weg.add(k)}
 for(const s of soll)if(!s.id&&s.T<81){const x=frei.filter(x=>!weg.has(x[0])).sort((a,b)=>Math.abs(a[1]-s.T)-Math.abs(b[1]-s.T))[0];if(x&&Math.abs(x[1]-s.T)<3){s.id=x[0];weg.add(x[0])}}
 const ALL=KARTE.filter(c=>!c.w&&c.ev!=='goat'&&(c.ik||c.he||c.ev||c.r>=78)),star=c=>c.ik||c.he,nat=(...n)=>c=>n.includes(c.nat),lg=l=>c=>c.ik||c.he?c.cl.some(x=>LIGA[x]===l):c.lg===l;
 const LAND=[['de',3],['br',3],['it',3],['es',3],['fr',3],['gb-eng',2],['nl',2],['ar',2],['pt',2],['be',2],['hr',1],['uy',1],['dk',1],['tr',1]].map(([n,z])=>[NAT[n],z,nat(n)]);
 const EU='de,ch,it,be,es,fr,si,hu,pt,gb-eng,nl,at,hr,gb-sct,se,rs,no,dk,pl,cz,ba,gr,gb-wls,bg,ua,ie,sk,fi'.split(',');
 const MIX=[['Welt',1,()=>true],['Europa',1,nat(...EU)],['Südamerika',1,nat('br','ar','uy','cl','co','pe','ec','py')],['Premier League',1,lg('en')],['La Liga',1,lg('es')],['Serie A',1,lg('it')],['Bundesliga',1,lg('de')],['Ligue 1',1,lg('fr')],['Afrika',1,nat('gh','ng','ci','cm','sn','ma','dz','eg','ml','tg','gn')],['Skandinavien',1,nat('se','no','fi','is')]];
 const elf=A=>{let B=null;for(const f of Object.keys(FORM[11])){const F=FORM[11][f].f,us=new Set(),q=[];let s=0,ok=1;const ord=range(11).sort((a,b)=>A.filter(p=>kann(p,F[a])).length-A.filter(p=>kann(p,F[b])).length);
  for(const k of ord){let m=null;for(const c of A)if(!us.has(c.n)){const e=effR(c,F[k])+(star(c)?.6:0);if(!m||e>m.e)m={c,e}}if(!m||!spielbar(m.c,F[k])){ok=0;break}us.add(m.c.n);q[k]=m.c;s+=m.e}if(ok&&(!B||s>B.s))B={s,f,us,q}}return B};
 const voll=(t,q)=>starkF(t.f,[...q,...q.slice(0,7)].map(c=>c.id)),T=[];
 for(const [n,z,f] of [...LAND,...MIX]){const A=ALL.filter(f),us=new Set(),g=[];for(let i=0;i<z;i++){const e=elf(A.filter(c=>!us.has(c.n)));if(!e)break;e.us.forEach(x=>us.add(x));const t={n:'All-Stars '+n+(i?' '+(i+1):''),f:e.f,q:e.q,A,us,cap:0};t.cap=voll(t,t.q);g.push(t);T.push(t)}}
 const off=soll.filter(s=>!s.id).sort((a,b)=>b.T-a.T);T.sort((a,b)=>b.cap-a.cap);const info=[off.length+' Plätze, '+T.length+' Teams'],e=[],inDiv={};if(T.length<off.length)throw Error(info[0]);
 off.forEach((s,i)=>{const t=T[i],F=FORM[11][t.f].f,da=inDiv[s.v]||=new Map();let q=[...t.q],f=voll(t,q),dop=q=>q.reduce((a,c)=>a+(da.get(c.n)||0),0),wert=(f,q)=>Math.abs(f-s.T)*4+dop(q)*1.2-q.filter(star).length*.12,w=wert(f,q);
  for(let n=0;n<1600&&(Math.abs(f-s.T)>.12||dop(q));n++){const k=Math.floor(rs()*11),c=t.A.filter(c=>(isMain(c,F[k])||kann(c,F[k]))&&c!==q[k]&&!q.some((x,j)=>j!==k&&x.n===c.n)&&(c.n===q[k].n||!t.us.has(c.n)));if(!c.length)continue;const q2=[...q];q2[k]=c[Math.floor(rs()*c.length)];const f2=voll(t,q2),w2=wert(f2,q2);if(w2<w){q=q2;f=f2;w=w2}}
  q.forEach(c=>{da.set(c.n,(da.get(c.n)||0)+1);t.us.add(c.n)});const nm=new Set(q.map(c=>c.n)),R=t.A.filter(c=>!nm.has(c.n)&&!c.ev).sort((a,b)=>b.r+(star(b)?2:0)-a.r-(star(a)?2:0)),tw=R.find(c=>c.pos[0]==='TW')||ALL.find(c=>c.pos[0]==='TW'&&!nm.has(c.n)),bk=[tw];for(const c of R)if(bk.length<7&&c.pos[0]!=='TW'&&!bk.some(x=>x.n===c.n)&&!t.us.has(c.n))bk.push(c);for(const c of R)if(bk.length<7&&!bk.some(x=>x.n===c.n)&&c.pos[0]!=='TW')bk.push(c);for(const c of ALL)if(bk.length<7&&!nm.has(c.n)&&!bk.some(x=>x.n===c.n)&&c.pos[0]!=='TW')bk.push(c);
  s.id='#'+e.length;const ids=[...q,...bk].map(c=>c.id);e.push([t.n,t.f,[...q,...bk].map(c=>c.key)]);info.push(`Div ${s.v} ${t.n}: soll ${s.T.toFixed(1)} ist ${starkF(t.f,ids).toFixed(1)} (möglich ${t.cap.toFixed(1)}), Legenden ${q.filter(star).length}, doppelt ${dop(q)-11}: ${q.map(c=>short(c.n)+' '+c.r).join(', ')}`)});
 for(let v=1;v<11;v++)d[v]=soll.filter(s=>s.v===v).map(s=>s.id);
 return{d,e,info,ohne:frei.filter(x=>!weg.has(x[0])).map(x=>CLUB[x[0]]),schnitt:d.slice(1).map(l=>l.map(x=>x[0]==='#'?e[+x.slice(1)][0]:CLUB[x]).join(', '))}});
fs.writeFileSync(path.join(__dirname,'../js/data/liga.js'),`// Startaufstellung der Liga, erzeugt mit werkzeug/liga.js. d = Teams je Division (Vereinskürzel oder #Nummer aus e), e = All-Stars [Name, Formation, Karten]\nconst LW0=${JSON.stringify({d:r.d,e:r.e})};\n`);
r.info.forEach(x=>console.log(x));r.schnitt.forEach((x,i)=>console.log(i+1+':',x));console.log('nicht dabei:',r.ohne.join(', '));process.exit()})().catch(e=>{console.log(e.message.slice(0,500));process.exit(1)})
