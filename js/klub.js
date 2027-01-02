// ===== Draft-Bereich: Klub, Packs, Sammlung, Dream-Teams, Liga =====
// Alles liegt nur auf diesem Gerät im Browser-Speicher (fl_klub). Karten stehen dort mit ihrem festen Schlüssel.
NAT['gb-nir']='Nordirland';
const K=Object.assign({v:1,c:{},p:[],t:range(5).map(i=>({n:'Team '+(i+1),f:'4-3-3',q:Array(18).fill(null)})),li:null,dr:[],s:{d:0,w:0,k:0,b:0,l:0,t:0},lv:0,nu:{},on:[]},store.get('klub',null)||{p:['start','gold','gold','spez']});
for(const t of K.t)if(FALT[t.f])t.f=FALT[t.f];
// Drei Running-Riot-Karten aus der Vorab-Liste gab es am Ende nicht: Wer sie schon hat, bekommt die richtigen
for(const [a,b] of [['Willi Orbán|rr','Gift Orban|rr'],['João Neves|rr','Rúben Neves|rr'],['Leandro Trossard|rr','Florian Thauvin|rr']])if(K.c[a]){K.c[b]=(K.c[b]||0)+K.c[a];delete K.c[a];for(const t of K.t)t.q=t.q.map(x=>x===a?t.q.includes(b)?null:b:x)}
let erfT=0;const saveK=()=>{window.galAlt?.();store.set('klub',K);clearTimeout(erfT);erfT=setTimeout(()=>window.erfPruef?.(),500)};
// Letzte Karte weg: In der Galerie bleibt sie (K.gx). Karten immer hierüber aus K.c löschen
const kWeg=k=>{delete K.c[k];delete K.nu[k];(K.gx||={})[k]=1},kHat=k=>!!(K.c[k]||K.gx?.[k]);
const meine=()=>Object.keys(K.c).map(k=>PLAYERS[KKEY[k]]).filter(Boolean);
const teamVoll=t=>t.q.slice(0,11).every(x=>x&&KKEY[x]&&K.c[x]);
// Trainer wird mit Namen gespeichert, damit neue Trainer die Reihenfolge ändern dürfen
const trI=n=>{const k=TRAIN.findIndex(t=>t.n===n);return k<0?null:k};
const teamG=t=>({tr:[trI(t.tr)],n:11,hv:1,fo:[t.f],sq:[t.q.map(x=>x&&KKEY[x]!=null?[KKEY[x],0]:null)]});
const teamWert=t=>G.cup.str(teamG(t),0);
// --- Packs ---
// z = was drin ist: [von, bis, Anzahl] oder ein Sonderplatz. ev = laufendes Event, sp = irgendeine Event-Karte, le = Icon oder Hero
const PKS={
 start:{n:'Starter-Pack',s:'18 Karten, eine komplette Elf samt Bank',d:'he'},
 silber:{n:'Silber-Pack',s:'5 Karten von 65 bis 76',d:'si',z:[[65,72,4],[72,76,1]]},
 gold:{n:'Gold-Pack',s:'5 Karten ab 72, eine ab 77',d:'go',z:[[72,77,4],[77,89,1]],b:.04},
 premium:{n:'Premium-Gold-Pack',s:'6 Karten, zwei ab 80',d:'tw',z:[[74,80,4],[80,91,2]],b:.12},
 spez:{n:'Spezial-Pack',s:'4 Karten, eine Event-Karte sicher',d:'blitz',z:[[77,88,3],['sp']]},
 // Heißt und sieht aus wie das laufende Event und wechselt mit ihm
 event:{get n(){const e=evHaupt();return e?e.n.replace(/ /g,'-')+'-Pack':'Event-Pack'},get s(){const e=evHaupt();return e?`3 Karten, eine ${e.n} sicher`:'3 Karten, eine Event-Karte sicher'},get d(){return evHaupt()?.d||'riot'},z:[[79,89,2],['eh']]},
 legende:{n:'Legenden-Pack',s:'3 Karten, ein Icon oder Hero sicher',d:'ik',z:[[81,90,2],['le']]},
 // Gibt es nur als Geschenk zum größten Münz-Paket
 walk:{n:'Walkout-Legenden-Pack',s:'3 Karten, ein Icon oder Hero ab 86 sicher',d:'ik',z:[[82,89,2],['le',86]]}};
// Wie schnell hohe Ratings in Packs seltener werden: je kleiner, desto steiler. Bestimmt zusammen mit STU (album.js), wie schnell ein Team wächst. Nachmessen: werkzeug/aufstieg.js
const PST=1.7,evGew=p=>Math.exp(-Math.max(0,p.r-82)/2)*(p.r<80?.04:p.r<82?.5:1);
const zieh=(l,w)=>{const s=l.map(w),t=s.reduce((a,b)=>a+b,0);let x=Math.random()*t;for(let i=0;i<l.length;i++)if((x-=s[i])<=0)return l[i];return l.at(-1)};
function packInhalt(t){const P=PKS[t],o=[],nm=new Set(),frei=p=>!nm.has(p.n),nimm=p=>{if(p){o.push(p);nm.add(p.n)}},now=evNow().map(e=>e.id),F=P.f||(()=>true),std=p=>F(p)&&p.lg&&!p.ev&&!p.ik&&!p.he&&(!p.w||K.fr!==0&&Math.random()<.5);
 const sel=(a,b)=>{let l=[],u=a;while(!l.length&&u>49){l=KARTE.filter(p=>std(p)&&frei(p)&&p.r>=u&&p.r<=b);u-=3}return l.length?zieh(l,p=>Math.exp(-(p.r-a)/PST)):null},
  sp=a=>{let l=KARTE.filter(p=>p.ev&&p.ev!=='goat'&&F(p)&&frei(p)&&(typeof a==='string'?p.ev===a:a===2?!now.includes(p.ev):a?now.includes(p.ev):1));if(!l.length)l=KARTE.filter(p=>p.ev&&p.ev!=='goat'&&F(p)&&frei(p));return zieh(l,p=>evGew(p)*evFrisch(p))},
  le=(m=0,k=0)=>zieh(KARTE.filter(p=>!p.ev&&(k?p[k]:p.ik||p.he)&&F(p)&&p.r>=m&&frei(p)),p=>Math.exp(-(p.r-80)/2)*(p.ik?1:1.3));
 if(t==='start'){for(const pos of ['TW','LV','ZIV','ZIV','RV','ZDM','ZM','ZM','LF','ST','RF','TW','ZIV','RV','LV','ZOM','ST','ZM']){const l=KARTE.filter(p=>std(p)&&frei(p)&&isMain(p,pos)&&p.r>=68&&p.r<=79);nimm(zieh(l,p=>Math.exp(-Math.abs(p.r-74)/2.5)))}return o}
 for(const [a,b,n] of P.z){if(a==='sp')nimm(sp(0));else if(a==='ev')nimm(sp(1));else if(a==='eh')nimm(sp(evHaupt()?.id||1));else if(a==='tdw')nimm(sp(evTdw()?.id||1));else if(a==='le')nimm(le(b));else if(a==='ik'||a==='he')nimm(le(0,a));else if(a==='alt')nimm(sp(2));
  // Wundertüte: das Rating wird zuerst gewürfelt, hohe sind seltener. Startelf: jede Position einmal
  else if(a==='w')for(let i=0;i<P.z[0][3];i++){const r=Math.round(b+(n-b)*Math.random()**4.5);nimm(sel(r,r+1))}
  else if(a==='elf')for(const pos of ['TW','LV','ZIV','ZIV','RV','ZDM','ZM','ZOM','LF','ST','RF']){const l=KARTE.filter(p=>std(p)&&frei(p)&&isMain(p,pos)&&p.r>=b&&p.r<=n);nimm(zieh(l,p=>Math.exp(-(p.r-b)/3.1)))}
  else for(let i=0;i<n;i++)nimm(Math.random()<(P.b||0)/n&&(Math.random()<.5?sp(1):le())||sel(a,b))}
 const gp=goatJa(t)&&goatP();if(gp&&F(gp)){const p=gp;o.splice(Math.max(0,o.findIndex(x=>x.n===p.n)),1,p)}
 return o}
const packOff=i=>{const t=K.p[i];if(!PKS[t])return;const c=packInhalt(t);K.p.splice(i,1);const neu=c.map(p=>{const x=!kHat(p.key);K.c[p.key]=(K.c[p.key]||0)+1;if(x)K.nu[p.key]=1;return x});saveK();
 const o=c.map((p,k)=>({id:p.id,neu:neu[k]})).sort((a,b)=>wRang(PLAYERS[b.id])-wRang(PLAYERS[a.id]));UI.po={t,c:o,s:0}};
// Reihenfolge beim Weiteröffnen: erst alle derselben Sorte, danach vom schlechtesten zum besten (PKS ist so sortiert)
const pkWert=t=>t==='start'?0:t==='walk'?21000:PREIS[t]||PKS[t].p||0,pkSort=()=>Object.keys(PKS).sort((a,b)=>pkWert(a)-pkWert(b));
const packN=t=>{const i=K.p.indexOf(t);if(i>=0)return i;const n=pkSort().find(k=>K.p.includes(k));return n?K.p.indexOf(n):-1};
const packZ=t=>K.p.filter(x=>x===t).length,packW=(t,n)=>PKS[t].n+(n===1?'':/Pack$/.test(PKS[t].n)?'s':' (Packs)');
const gibPack=l=>{K.p.push(...l);saveK()};
// Doppelte: fünf normale Doppelte gegen ein Premium-Pack
const doppelt=()=>Object.entries(K.c).flatMap(([k,n])=>{const p=PLAYERS[KKEY[k]];return p&&n>1&&!p.ev?Array(n-1).fill(p):[]}).sort((a,b)=>a.r-b.r);
// Belohnung im Draft je Stufe und Zahl der Siege (0 bis 4). Leicht ist zum Üben da und bringt fast nichts, Schwer und Profi lohnen sich
const DLOHN=[
 [['bronze'],['bronze'],['silber'],['silber'],['silber','silber']],
 [['bronze'],['silber'],['silber','silber'],['silber','gold'],['gold','gold']],
 [['silber'],['silber','silber'],['gold'],['gold','premium'],['premium','premium','spez']],
 [['silber'],['gold'],['gold','gold'],['premium','premium'],['premium','spez','event','legende']]];
function draftLohn(g){const w=g.wn,l=modiLohn(g);if(g.mo==='ueb')K.s.u=Math.max(K.s.u||0,w);if(g.mo==='tag'&&K.td?.d===g.td){K.td.w=w;K.td.f=1}
 const a=G.cup.str(g,0);K.s.d++;K.s.w+=w;if(g.mo!=='ueb'&&w===4)K.s.k++;if(!g.mo&&g.st===3&&w===4)K.s.pf=(K.s.pf||0)+1;K.s.b=Math.max(K.s.b,a.all);K.dr.unshift({d:Date.now(),w,st:g.st,mo:g.mo||'',f:g.fo[0],avg:a.avg,ch:a.ch,q:g.sq[0].map(x=>x&&PLAYERS[x[0]]?.key||null)});K.dr=K.dr.slice(0,15);gibPack(l);return l}
// --- Liga ---
// Zehn Divisionen. DIVT = Stärke der Gegner auf dem Platz (samt Chemie), für jeden gleich. Wer hoch will, braucht also ein besseres Team
// Wie in Deutschland: Platz 1 und 2 steigen direkt auf, Platz 3 spielt Relegation, die letzten beiden steigen ab
// Ein frisches Team aus den Startpacks hat etwa 81. Drei Punkte Vorsprung sind rund 68 % Siege, drei Punkte Rückstand nur 14 %
const DIVT=[0,95,93.5,92,90.5,89,87,85,83,80.5,78];
const DIVL=[0,['legende','legende','event','spez','premium'],['legende','event','spez'],['legende','spez','premium'],['event','spez'],['spez','premium','premium'],['spez','premium'],['premium','premium'],['premium','gold','gold'],['premium','gold'],['gold','gold','silber']];
const divLohn=(d,pl)=>pl===1?DIVL[d]:pl===2?DIVL[d].slice(0,-1):pl===3?DIVL[d].slice(0,1):pl>6?['silber']:d>7?['silber','silber']:d>4?['gold']:d>1?['gold','gold']:['premium','gold'];
const divi=()=>K.s.dv||10;
const EV={};
function elfVon(key){if(EV[key])return EV[key];const A=KARTE.filter(p=>!p.ev&&!p.ik&&!p.he&&!p.w&&p.lg&&p.cl.at(-1)===key);let best=null;
 for(const f of Object.keys(FORM[11])){const F=FORM[11][f].f,us=new Set(),q=[];let s=0;const ord=range(11).sort((a,b)=>A.filter(p=>kann(p,F[a])).length-A.filter(p=>kann(p,F[b])).length);
  for(const k of ord){let b=null;for(const p of A)if(!us.has(p.n)){const e=effR(p,F[k]);if(!b||e>b.e)b={p,e}}
   us.add(b.p.n);q[k]=b.p.id;s+=b.e}
  if(!best||s>best.s)best={s,f,q,us}}
 const bk=A.filter(p=>!best.us.has(p.n)),tw=bk.find(p=>p.pos[0]==='TW')||KARTE.find(p=>p.n!==PLAYERS[best.q[0]].n&&p.pos[0]==='TW'&&p.r<=80&&!p.ev),r=bk.filter(p=>p!==tw&&p.pos[0]!=='TW').slice(0,6);
 return EV[key]={f:best.f,q:[...best.q,tw.id,...r.map(p=>p.id)],s:best.s/11}}
// Spielt hier genau die Stammelf eines echten Vereins? Die ist eingespielt und hat immer volle Chemie
const stammelf=ids=>{const k=PLAYERS[ids[0]]?.cl?.at(-1);return !!k&&ids.length===11&&ids.every(x=>PLAYERS[x]?.cl?.at(-1)===k)&&klubs().some(x=>x[0]===k)&&elfVon(k).q.every((x,i)=>i>10||x===ids[i])};
// Alle Vereine mit vollem Kader und ihrer ungefähren Stärke
let KLR=null;const klubs=()=>KLR||=Object.keys(CLUB).map(k=>{const l=KARTE.filter(p=>!p.ev&&!p.ik&&!p.he&&!p.w&&p.lg&&p.cl.at(-1)===k).sort((a,b)=>b.r-a.r);return [k,l.length>17&&l.some(p=>p.pos[0]==='TW')?l.slice(0,14).reduce((a,p)=>a+p.r,0)/14:0]}).filter(x=>x[1]);
const starkF=(f,q)=>G.cup.str({n:11,hv:1,fo:[f],sq:[q.map(x=>[x,0])],tr:[]},0).f;
let KLF=null;const klubF=()=>KLF||=klubs().map(([k])=>{const t=elfVon(k);return[k,starkF(t.f,t.q)]});
// Gegner mit der Stärke T: echter Verein, wenn einer passt, sonst eine erfundene Mannschaft aus Icons, Heroes und Vereinslosen
function divGeg(T,bn){const l=klubF().filter(x=>!bn.includes(x[0])),n=l.filter(x=>Math.abs(x[1]-T)<1.3),w=n.length?n[rnd(n.length)]:T<78?l.sort((a,b)=>Math.abs(a[1]-T)-Math.abs(b[1]-T))[rnd(2)]:null;
 if(w){bn.push(w[0]);return{c:w[0],s:+w[1].toFixed(1)}}
 const b=G.cup.bau(T,bn);bn.push(b.c||b.n);return b.c?{c:b.c,s:+T.toFixed(1)}:{n:b.n,f:b.f,q:b.q.map(x=>PLAYERS[x[0]].key),s:+T.toFixed(1)}}
// Gegner fürs Spiel aufbereiten. Fehlt nach einem Update eine Karte, kommt eine gleich starke Mannschaft unter demselben Namen
function gegAuf(x){if(x.c)return{c:x.c};const q=x.q.map(k=>KKEY[k]);if(FORM[11][x.f]&&q.every(i=>i!=null))return{n:x.n,f:x.f,k:x.k,q:q.map(i=>[i,0])};let b;do b=G.cup.bau(x.s,[],1);while(b.c);return{...b,n:x.n,k:x.k}}
// --- Liga-Welt: alle zehn Divisionen mit 79 festen Gegnern (echte Vereine und All-Stars, jeden gibt es nur einmal), die selbst auf- und absteigen ---
// K.w = {s: Saison, d: Teams je Division, m: wer zuletzt auf- (1) oder abgestiegen (-1) ist}. 'ich' ist der eigene Verein.
// Start (LW0) und alle fremden Ergebnisse kommen aus festen Zahlen, deshalb erlebt jeder am Anfang dieselbe Liga
// WELTV zählt hoch, wenn js/data/liga.js neu erzeugt wird. Dann startet die Welt neu, eine laufende Saison wird noch mit den alten Gegnern beendet
const WELTV=3;
if(K.w&&K.w.v!==WELTV){K.w=null;if(K.li?.v===3)K.li.v=2}
// Ab Division 3 gibt es Hin- und Rückspiele
const nSp=v=>v<4?14:7;
const weltOk=w=>w&&w.v===WELTV&&w.d?.length===11&&w.d.slice(1).every(l=>l.length===8&&l.every(x=>x==='ich'||(x[0]==='#'?LW0.e[+x.slice(1)]:CLUB[x]&&klubs().some(y=>y[0]===x))));
function welt(){if(weltOk(K.w)&&K.w.d[divi()].includes('ich'))return K.w;
 const d=LW0.d.map(l=>l?[...l]:null),me=divi();let x='ich';
 for(let v=me;v<11;v++){if(v===10){d[v].push(x);break}const l=[...d[v]].sort((a,b)=>teamS(a)-teamS(b))[0];d[v][d[v].indexOf(l)]=x;x=l}
 K.w={v:WELTV,s:1,d,m:{}};saveK();return K.w}
const LWS={};function teamS(id){return LWS[id]??=id==='ich'?0:id[0]==='#'?(e=>{const q=e[2].map(k=>KKEY[k]);return q.every(x=>x!=null)?starkF(e[1],q)+(e[3]||0):DIVT[LW0.d.findIndex(l=>l?.includes(id))]})(LW0.e[+id.slice(1)]):klubF().find(x=>x[0]===id)[1]}
// Gegner für den Spielplan. k = festes Trikot [Farbe, Muster] der erfundenen Mannschaften
const teamE=id=>{const s=+teamS(id).toFixed(1);if(id[0]!=='#')return{id,c:id,s};const n=+id.slice(1),e=LW0.e[n];return{id,n:e[0],f:e[1],q:e[2],s,h:e[3]||0,k:[n*3%8,n%5]}};
const teamN=id=>id==='ich'?verein():id[0]==='#'?LW0.e[+id.slice(1)][0]:CLUB[id],teamL=id=>{const n=id[0]==='#'&&LW0.e[+id.slice(1)][0].replace(/^All-Stars | \d$/g,'');return n&&Object.keys(NAT).find(k=>NAT[k]===n)},teamW=id=>id==='ich'?jersey(tc(store_me),store_me.num,store_me.pat):teamL(id)?flag(teamL(id),'tfl'):id[0]==='#'?jersey(COL[id.slice(1)*3%8],10,id.slice(1)%5):crest(CLUB[id]);
const ligaR=(...a)=>{const r=seeded(a.reduce((h,x)=>Math.imul(h^x+1,16777619)>>>0,2166136261));r();return r};
// Ergebnis zweier fremder Teams, hängt nur an Saison, Division, Spieltag und Paarung
const fremdSp=(s,v,t,i,a,b)=>{const r=ligaR(s,v,t,i),d=(a-b)*.12;return[pois(1.5*Math.exp(d),r),pois(1.4*Math.exp(-d),r)]};
const tabSort=(tb,l)=>l.sort((a,b)=>{const x=tb[a],y=tb[b];return y[0]-x[0]||(y[2]-y[3])-(x[2]-x[3])||y[2]-x[2]||a-b}),tabPlus=(t,a,b)=>{t[1]++;t[2]+=a;t[3]+=b;t[0]+=a>b?3:a===b?1:0};
// Tabelle einer fremden Division nach t Spieltagen: [[Team, Punkte, Spiele, Tore, Gegentore], …]
function divTab(v,t,w=welt()){const l=w.d[v],S=l.map(teamS),tb=l.map(()=>[0,0,0,0]);for(let k=0;k<t;k++)plan(k).forEach(([a,b],i)=>{const[x,y]=fremdSp(w.s,v,k,i,S[a],S[b]);tabPlus(tb[a],x,y);tabPlus(tb[b],y,x)});return tabSort(tb,range(8)).map(i=>[l[i],...tb[i]])}
// Saisonende: überall steigen zwei auf und zwei ab, dazu Relegation Dritter gegen Sechsten von oben. Ich bin nach meiner echten Tabelle dabei
function weltEnde(win){const w=K.w,L=K.li,E=range(11).map(v=>!v?null:v===L.dv?ligaTab().map(i=>i?L.g[i-1].id:'ich'):divTab(v,nSp(v),w).map(x=>x[0])),d=E.map(l=>l&&[...l]),m={},tausch=(v,a,b)=>{d[v][d[v].indexOf(a)]=b;d[v-1][d[v-1].indexOf(b)]=a;m[a]=1;m[b]=-1};
 for(let v=2;v<11;v++){tausch(v,E[v][0],E[v-1][7]);tausch(v,E[v][1],E[v-1][6]);const a=E[v][2],b=E[v-1][5];if(a==='ich'?win:b!=='ich'&&ligaR(w.s,v,99)()<1/(1+Math.exp((teamS(b)-teamS(a))*.35)))tausch(v,a,b)}
 // Ganz unten kommen zwei neue Vereine von außen dazu, dafür gehen die letzten beiden
 const da=new Set(d.slice(1).flat()),r=ligaR(w.s,10,77),neu=klubs().map(x=>x[0]).filter(k=>!da.has(k));for(const a of [E[10][7],E[10][6]])if(a!=='ich'&&d[10].includes(a)&&neu.length){const n=neu.splice(Math.floor(r()*neu.length),1)[0];d[10][d[10].indexOf(a)]=n;m[n]=2}
 K.w={v:WELTV,s:w.s+1,d,m}}
function ligaNeu(){const dv=divi();K.li={dv,v:3,n:nSp(dv),d:0,g:welt().d[dv].filter(x=>x!=='ich').map(teamE),tb:range(8).map(()=>[0,0,0,0]),r:[],st:{}};saveK()}
if(K.li&&(!K.li.g||!K.li.d&&K.li.v!==3))K.li=null;  // Saison aus einer älteren Fassung der Liga
// Saison abrechnen: w = 1 Aufstieg (immer nur eine Division), 0 bleibt, -1 Abstieg
function ligaAus(w){const L=K.li;if(L.v===3)weltEnde(w>0);else K.w=null;L.w=w;L.nd=clamp(L.dv-w,1,10);K.s.dv=L.nd;K.s.db=Math.min(K.s.db||10,L.nd);L.lo=[...divLohn(L.dv,L.pl)];K.s.l++;if(L.pl===1)K.s.t++;gibPack(L.lo);L.rl=0;saveK()}
function ligaRel(win){const L=K.li;if(!L?.rl)return;L.rw=win?1:0;bilPlus(L.rg,win?1:0,win?0:1);ligaAus(win?1:0)}
// Spielplan: jeder gegen jeden, Platz 0 bin ich
const plan=d=>{if(d>6)return plan(d-7).map(([a,b])=>a?[b,a]:[a,b]);const r=range(7).map(i=>(i+d)%7+1),o=[[0,r[0]]];for(let i=1;i<4;i++)o.push([r[i],r[7-i]]);return o};
const pois=(m,r=Math.random)=>{let L=Math.exp(-m),k=0,p=1;do{k++;p*=r()}while(p>L);return Math.min(6,k-1)};
// Bilanz gegen jeden Gegner über alle Saisons: [Siege, Unentschieden, Niederlagen]
const bilN=x=>x.c?CLUB[x.c]:x.n,bilPlus=(x,a,b)=>{const z=(K.bil||={})[bilN(x)]||=[0,0,0];z[a>b?0:a===b?1:2]++};
const bilT=x=>{const z=K.bil?.[bilN(x)];if(!z)return '';const [s,u,n]=z;return `<p>Bilanz: ${s} ${s===1?'Sieg':'Siege'}, ${u} Unentschieden, ${n} ${n===1?'Niederlage':'Niederlagen'}${n>1&&n>=s+2?'. <b class="agg">Dein Angstgegner</b>':''}</p>`};
function ligaSpiel(er){const L=K.li;if(!L||L.d>=(L.n||7))return;const ta=(i,a,b)=>tabPlus(L.tb[i],a,b),e=[],s=L.v===3?K.w.s:rnd(1e9);
 plan(L.d).forEach(([a,b],i)=>{const[x,y]=a?fremdSp(s,L.dv,L.d,i,L.g[a-1].s,L.g[b-1].s):er;ta(a,x,y);ta(b,y,x);e.push([a,b,x,y]);if(!a){if(L.d<7)(L.hr||={})[b]=[x,y];bilPlus(L.g[b-1],x,y)}});L.r=e;L.d++;
 if(L.d===(L.n||7)){const pl=L.pl=ligaTab().findIndex(x=>!x)+1,o=L.dv>1;
  if(pl===3&&o){L.rl=1;L.rg=L.v===3?teamE(divTab(L.dv-1,nSp(L.dv-1))[5][0]):divGeg(DIVT[L.dv-1]-1.2,L.g.map(x=>x.c||x.n))}else ligaAus(pl<3&&o?1:pl>6&&L.dv<10?-1:0)}saveK()}
// --- Angepfiffenes Ligaspiel ---
// L.of = Kennung des laufenden Spiels ab dem Anstoß, der Stand liegt unter 'kli'. Wer selbst geht, verliert 0:3, bei höherem Rückstand zählt der.
// Stürzt das Handy ab oder lädt die Seite neu, geht es an derselben Stelle weiter
const ligaKli=()=>{const r=store.get('kli',null);return r&&K.li?.of&&r.g?.li?.of===K.li.of?r:null};
function ligaOffen(){if(!K.li?.of)return false;if(ligaKli())return true;ligaZu();saveK();return false}
function ligaWeiter(){const r=ligaKli();if(!r)return;begin('');S=r;S.pl[0].n=verein();HOST=LOCAL=true;ME=0;UI.ds=null;here('L','');scrollTo(0,0);commit()}
function ligaZu(){if(K.li)delete K.li.of;store.set('kli',null)}
function ligaAb(g){const L=K.li;ligaZu();if(!L)return;let er=[0,3];
 if(g?.mt){const h=g.hf||0,m=g.ph==='sim'?h*45+clamp(el(g.c)/(g.c?.d||1),0,1)*45:999,e=g.mt[0][2].filter(x=>x[0]<=m),a=e.filter(x=>!x[1]).length,b=e.length-a;if(b-a>3)er=[a,b]}
 if(L.rl){ligaRel(false);melde('Spiel abgebrochen','Die Relegation zählt als verloren')}else{ligaSpiel(er);melde('Spiel abgebrochen',`Gewertet mit ${er[0]}:${er[1]}`)}saveK()}
// ===== Statistik: nur für Spiele mit dem eigenen Team =====
// Je Karte: Spiele, Tore, Vorlagen, angekommene Pässe, Pässe, Summe der Noten, Summe der Quadrate (für die Konstanz)
K.t.forEach(t=>t.st||={});if(K.li)K.li.st||={};K.sd||=rnd(1e9);K.stk||=[];
// Wie gut ein Spieler zu deinem Klub passt, ist bei jedem anders: fester Zuschlag von -1,5 bis +1,5 und dazu Schwankung von Spiel zu Spiel
function formVon(x,tag){const k=PLAYERS[x]?.key;if(!k)return 0;const h=[...k].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,(2166136261^K.sd)>>>0),r=seeded(h),fest=(r()+r()-1)*1.5,schw=r()*2.6,t=seeded((h^Math.imul(tag+7,2654435761))>>>0);t();return +(fest+(t()-.5)*2*schw).toFixed(2)}
// Werte eines gespielten Spiels: s = Seite, mi = Nummer des Spiels
function spielWerte(g,s,mi){const G1=Object.assign(Object.create(g),{mi}),L=Object.create(Live);L.key=null;L.ready(G1);const o={},M=g.mt[mi][4],id=(q,m)=>PLAYERS[L.L(G1,m).i[s][q]]?.key,zu=(k,i,v=1)=>{if(k)(o[k]||=[1,0,0,0,0,0])[i]+=v};
 for(const h of [0,1])range(g.n).forEach(q=>{const k=id(q,h?46:1);if(!k)return;zu(k,5,0);const raus=!h&&M[1]&&M[1].i[s][q]!==M[0].i[s][q]&&!M[1].i[s].includes(M[0].i[s][q]);if(h||raus)o[k][5]=L.note(s,q,h?45*M.length:44.99)});
 for(const x of L.n){if(x.s!==s)continue;if(x.goal!=null){zu(id(x.goal,x.m),1);if(x.as>=0)zu(id(x.as,x.m),2)}else if(x.t==='pass')zu(id(x.q,x.m),4);else if(x.t==='rcv'&&x.from!=null)zu(id(x.from,x.m),3)}
 for(const k in o){o[k][3]=Math.min(o[k][3],o[k][4]);if(!o[k][5])o[k][5]=6}return o}
function statPlus(g,s,mi,ziele,merk){const w=spielWerte(g,s,mi);if(merk)g.sw=w;for(const z of ziele)if(z)for(const k in w){const a=w[k],b=z[k]||=[0,0,0,0,0,0,0];for(let i=0;i<5;i++)b[i]+=a[i];b[5]=+(b[5]+a[5]).toFixed(2);b[6]=+(b[6]+a[5]*a[5]).toFixed(2)}saveK()}
// Online mit dem eigenen Team: Jedes Handy schreibt seine Spiele selbst mit, jedes Spiel genau einmal
function statOnline(){const g=S?.g;if(!g||S.solo||LOCAL||g.k!=='traum'||!g.mt||!g.old)return;const u=MU();if(u<0||g.ti?.[u]==null)return;
 g.old.forEach((_,mi)=>{const M=g.mt[mi];if(!M?.[4]?.[0]||M[0]!==u&&M[1]!==u)return;const id=S.code+'.'+M[3].join('.');if(K.stk.includes(id))return;K.stk=[...K.stk,id].slice(-60);statPlus(g,M[0]===u?0:1,mi,[K.t[g.ti[u]]?.st])})}
const stZeile=(k,a)=>({k,p:PLAYERS[KKEY[k]],sp:a[0],to:a[1],vo:a[2],no:a[5]/a[0],sw:Math.sqrt(Math.max(0,a[6]/a[0]-(a[5]/a[0])**2))}),komma=(x,n=1)=>x.toFixed(n).replace('.',',');
const stListe=st=>Object.entries(st||{}).map(([k,a])=>stZeile(k,a)).filter(x=>x.p);
// Wer selten spielt, soll keine Bestenliste anführen: mindestens halb so viele Spiele wie der Dauerbrenner
function vBeste(st,ti,mehr){const l=stListe(st);if(!l.length)return '';const mn=Math.ceil(Math.max(...l.map(x=>x.sp))/2),o=l.filter(x=>x.sp>=mn),top=(f,z=o)=>[...z].sort((a,b)=>f(b)-f(a)||b.no-a.no)[0],T=top(x=>x.to,l),V=top(x=>x.vo,l),N1=top(x=>x.no);
 const b=(x,n,w)=>x?`<div>${karte(x.p,'m')}<strong>${w}</strong><span>${n}</span></div>`:'';
 return `<div class="sbe"><h3>${ti}</h3><div>${T.to?b(T,T.to===1?'Tor':'Tore',T.to):''}${V.vo?b(V,V.vo===1?'Vorlage':'Vorlagen',V.vo):''}${b(N1,'Ø Note',komma(N1.no))}</div>${mehr?`<button class="btn line wide" data-u="kt" data-v="stat">Alle Statistiken</button>`:''}</div>`}
const STSP=[['sp','Sp.'],['to','Tore'],['vo','Vorl.'],['no','Note']];
function vKStat(){const t=K.t[K.at||0],s=UI.sts||'no',liga=UI.stl&&K.li,l=stListe(liga?K.li.st:t.st).sort((a,b)=>(b[s]??-1)-(a[s]??-1)||b.no-a.no);
 return `<div class="tkf"><b style="flex:1;font-size:24px">${esc(liga?'Diese Saison':t.n)}</b>${K.li?`<button class="btn line" data-u="stl">${liga?'Alle Spiele':'Nur diese Saison'}</button>`:''}</div>${l.length?`<table class="tab stb"><thead><tr><th>Spieler</th>${STSP.map(([k,n])=>`<th><button data-u="sts" data-v="${k}" class="${s===k?'on':''}">${n}</button></th>`).join('')}</tr></thead><tbody>${l.map(x=>`<tr data-k="st${esc(x.k)}"><td><button data-u="kg" data-v="${x.p.id}">${xk(x.p)}<span>${esc(short(x.p.n))}${x.sp>4?`<small class="${x.sw<.75?'ok':x.sw>1.15?'no':''}">${x.sw<.75?'konstant':x.sw>1.15?'schwankt':'solide'}</small>`:''}</span></button></td><td>${x.sp}</td><td>${x.to}</td><td>${x.vo}</td><td><b>${komma(x.no)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="hint">Noch kein Spiel. Gezählt werden Liga und Team-Duelle gegen Freunde.</p>'}`}
// Noten nach dem Abpfiff
function vNoten(g){const l=Object.entries(g.sw||{}).map(([k,a])=>({p:PLAYERS[KKEY[k]],to:a[1],vo:a[2],no:a[5]})).filter(x=>x.p).sort((a,b)=>b.no-a.no);return l.length?`<table class="tab stb"><thead><tr><th>Dein Team</th><th>Tore</th><th>Vorl.</th><th>Note</th></tr></thead><tbody>${l.map(x=>`<tr><td><span>${esc(short(x.p.n))}</span></td><td>${x.to||''}</td><td>${x.vo||''}</td><td><b>${komma(x.no)}</b></td></tr>`).join('')}</tbody></table>`:''}
// Bilanz einer Karte über alle deine Teams
function stKarte(k){const a=[0,0,0,0,0,0,0];K.t.forEach(t=>t.st[k]?.forEach((v,i)=>a[i]+=v));if(!a[0])return '';const x=stZeile(k,a);return `<p class="stk"><span><b>${x.sp}</b>Spiele</span><span><b>${x.to}</b>Tore</span><span><b>${x.vo}</b>Vorlagen</span><span><b>${komma(x.no)}</b>Note</span></p>`}
const ligaTab=()=>tabSort(K.li.tb,range(8));
// --- Dream-Team: beste Elf aus der Sammlung, zuerst nach Stärke, dann Chemie nachgebessert ---
// Formation wechseln: dieselbe Elf bleibt auf dem Platz, jeder rückt dahin, wo er am stärksten ist
function neuForm(t,f){const F=FORM[11][f].f,P=t.q.slice(0,11),w=(k,i)=>{const p=PLAYERS[KKEY[P[k]]];return p?effR(p,F[i]):0},z=range(11);let gut=1;
 while(gut){gut=0;for(let a=0;a<11;a++)for(let b=a+1;b<11;b++)if(w(z[a],b)+w(z[b],a)>w(z[a],a)+w(z[b],b)){[z[a],z[b]]=[z[b],z[a]];gut=1}
  if(!gut)for(let a=0;a<11&&!gut;a++)for(let b=0;b<11&&!gut;b++)for(let c=0;c<11;c++)if(a!==b&&b!==c&&a!==c&&w(z[a],b)+w(z[b],c)+w(z[c],a)>w(z[a],a)+w(z[b],b)+w(z[c],c)){[z[a],z[b],z[c]]=[z[c],z[a],z[b]];gut=1;break}}
 t.f=f;t.q=[...z.map(k=>P[k]),...t.q.slice(11)]}
function besteElf(f){const F=FORM[11][f].f,M=meine(),q=Array(18).fill(null),us=new Set(),g={n:11,hv:0},ord=range(11).sort((a,b)=>M.filter(p=>kann(p,F[a])).length-M.filter(p=>kann(p,F[b])).length);
 const C=F.map(pos=>M.filter(p=>effR(p,pos)>=60&&(pos==='TW')===(p.pos[0]==='TW')).sort((a,b)=>effR(b,pos)-effR(a,pos)).slice(0,22));
 for(const k of ord){const p=C[k].find(p=>!us.has(p.n));if(p){q[k]=p.id;us.add(p.n)}}
 const w=l=>l.slice(0,11).reduce((a,x,k)=>a+(x==null?0:effR(PLAYERS[x],F[k])),0)+G.kader.chem(g,l.slice(0,11).map(x=>x??-1),F);let b=w(q);
 for(let z=0;z<3;z++)for(let k=0;k<11;k++)for(const p of C[k]){if(us.has(p.n)&&PLAYERS[q[k]]?.n!==p.n)continue;const o=q[k];if(o===p.id)continue;q[k]=p.id;const x=w(q);if(x>b){b=x;if(o!=null)us.delete(PLAYERS[o].n);us.add(p.n)}else q[k]=o}
 const R=M.filter(p=>!us.has(p.n)).sort((a,b)=>b.r-a.r),tw=R.find(p=>p.pos[0]==='TW');let k=11;if(tw){q[11]=tw.id;us.add(tw.n)}k=12;for(const p of R)if(k<18&&!us.has(p.n)&&p.pos[0]!=='TW'){q[k++]=p.id;us.add(p.n)}return q}
// --- Spiel starten und verlassen ---
// Vereinsname im Draft-Bereich. Der eigene Name gilt nur für die Minispiele mit Freunden
const verein=()=>K.vn?.trim()||'Mein Verein',STIFT='<svg class="stf" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z"/></svg>';
const vVerein=()=>UI.vk?`<div class="ov" data-u="vkx" data-k="vvo"><div class="panel" data-stop><h2>Dein Verein</h2><div class="you">${jersey(tc(store_me),store_me.num,store_me.pat)}<div class="flds"><label>Vereinsname<input id="vn" data-i="vn" maxlength="18" value="${esc(K.vn||'')}" placeholder="z. B. FC Flutlicht" autocomplete="off"></label><label class="nr">Nr.<input id="vz" data-i="num" inputmode="numeric" maxlength="2" value="${store_me.num}"></label></div></div>${vKit(store_me.c||0,store_me.pat,[])}<button class="btn gold wide" data-u="vkx">Fertig</button></div></div>`:'';
const vVnFrag=()=>K.vn?.trim()&&UI.vk!==2?'':`<button class="vfr" data-k="vfr" data-u="vk">${jersey(tc(store_me),store_me.num,store_me.pat)}<span><b>Wie heißt dein Verein?</b><small>So heißt du dann im Draft und in der Liga</small></span>${STIFT}</button>`;
function soloStart(o){begin('');LOCAL=true;ME=0;S.solo=1;S.pl=[{id:'ich',n:verein(),num:store_me.num,pat:store_me.pat,c:store_me.c||0,on:1},{id:'bot',n:'Gegner',num:10,pat:1,c:((store_me.c||0)+3)%COL.length,on:1}];S.tot=[0,0];S.ph='game';S.g={k:'cup',sc:[0,0]};G.cup.start(S.g,o);UI.ds=null;here('L','');scrollTo(0,0);commit()}
function soloWeiter(){const r=store.get('krun',null);if(!r)return;store.set('krun',null);begin('');S=r;S.pl[0].n=verein();HOST=LOCAL=true;ME=0;UI.ds=null;here('L','');commit()}
// Angefangener Draft: vor dem ersten Spiel einfach löschen, danach beenden und die Packs für die bisherigen Siege mitnehmen
const dLauf=()=>S?.solo&&S.g?.m==='d'?S:store.get('krun',null),dAn=r=>!!r&&(r.g.mo==='tag'||r.g.old?.length>0||!['form','build','tree'].includes(r.g.ph));
const dEnde=()=>{const r=dLauf();if(!r)return '';const w=r.g.wn+(r.g.ph==='erg'&&r.g.win?1:0);if(r.g.mo==='ueb'&&!(r.g.ph==='topf'||r.g.ph==='erg'&&r.g.win))return 'Du hast auf die nächste Runde gesetzt. Wenn du jetzt aufhörst, bleibt nur ein Silber-Pack.';return `${['sim','brk'].includes(r.g.ph)?'Das laufende Spiel zählt als verloren. ':''}${r.g.mo==='tag'?'Das war dann dein Versuch für heute. ':''}Du bekommst die Packs für ${w} ${w===1?'Sieg':'Siege'}.`};
function dWeg(lohn){const r=dLauf();if(r&&lohn){begin('');S=r;LOCAL=true;ME=0;const g=S.g;if(g.ph==='erg'&&g.win)g.wn++;if(g.mo==='ueb'&&(g.ph==='topf'||g.ph==='erg'&&g.win))g.si=1;G.cup.elfZur(g);const l=draftLohn(g);g.ph='ende';toastK(l.length+' Packs liegen bereit')}else if(r&&S===r)S.g.ph='ende';if(S)zumKlub('draft');store.set('krun',null);saveK();UI.kt='draft'}
function zumKlub(t){if(S?.solo&&S.g?.m==='d'&&S.g.ph!=='ende'&&S.g.fo[0]){uhrHalt();store.set('krun',S)}
 // Tages-Gegner gleich wieder verlassen, ohne eine Formation zu wählen: Der Versuch bleibt erhalten
 else if(S?.solo&&S.g?.mo==='tag'&&S.g.ph!=='ende'&&K.td?.d===S.g.td&&!K.td.f&&!K.td.e.length){K.td=null;saveK()}HOST=false;store.set('host',null);S=null;LOCAL=false;ME=-1;UI.ds=null;UI.old=null;UI.menu=false;UI.home='klub';UI.kt=t||'heim';here('');setTimeout(()=>scrollTo(0,0))}
// Online gespielt? Dann gibt es am Ende auch ein Pack, einmal je Spiel
function onlineLohn(){if(!S||nurMini()||LOCAL||S.ph!=='end'||ME<0||S.to||!['draft','traum','kader','raub'].includes(S.res?.k))return '';const id=[S.code,S.hist.length,S.res.k].join('.');let x=K.on.find(o=>o[0]===id);
 if(!x){const u=S.un?S.un.findIndex(t=>t.m.includes(ME)):ME,top=S.res.add[u]===Math.max(...S.res.add);x=[id,top?'premium':'gold'];K.on=[...K.on,x].slice(-30);gibPack([x[1]])}
 return `<div class="onl">${vPack(x[1])}<p>Ein ${PKS[x[1]].n} liegt in deinem Klub bereit.</p></div>`}

// ===== Anzeige =====
const PKZ={bronze:'br',silber:'si',gold:'go',start:'he',premium:'tw',spez:'blitz',legende:'ik',walk:'ik'},PKN={spez:['Spezial','Event-Karte sicher'],event:['Event','Laufendes Event'],legende:['Legenden','Icon oder Hero'],walk:['Legenden','86 oder besser'],premium:['Premium','Zwei ab 80'],start:['Starter','Deine erste Elf'],bronze:['Bronze',''],silber:['Silber',''],gold:['Gold','']};
// Event-Pack: trägt Farben und Zeichen des Events, das gerade am längsten läuft
const pkD=t=>PKS[t].d,pkArt=t=>['bronze','silber','gold'].includes(t)?1:t==='premium'||t==='start'?2:3;
const vPack=(t,n)=>{if(PKS[t].lim)return vLimP(t,n);const d=pkD(t),D=DES[d],hell=['go','si','ik','br'].includes(d),e=t==='event'&&evNow().find(e=>e.d===d),A=pkArt(t);return `<span class="pw a${A}" style="--pg:${D.f[2]}"><span class="pk p-${d}" style="--pm:var(--m-${d});--b:${D.f[2]};--b2:${D.f[1]};--pt:${hell?D.t:'#fff'};--ps:${hell?'0 1px 0 #fff8':'0 2px 6px #000'}"><span class="pfo"></span><span class="pme">${A>2?'<span class="pst"></span>':''}${zei(d)}</span><b>${e?EVK[e.id]||e.n:PKN[t][0]}</b>${PKN[t][1]?`<em>${PKN[t][1]}</em>`:''}<span class="psh"></span></span>${n>1?`<i>${n}</i>`:''}</span>`};
const LOGO_=()=>LOGO.replaceAll('gd"','gp"').replaceAll('#gd','#gp');
const poK=(p,pos)=>isMain(p,pos)?'':effR(p,pos)>=p.r-8?'nb':'bad';
const mini=(t)=>{const o=FORM[11][t.f];return `<div class="pitch kf">${o.f.map((pos,k)=>{const p=PLAYERS[KKEY[t.q[k]]];return `<span style="left:${o.xy[k][0]}%;top:${o.xy[k][1]}%">${p?karte(p,'m',pos)+`<small class="po ${poK(p,pos)}">${pos}</small>`:`<span class="pl">+</span><b>${pos}</b>`}</span>`}).join('')}</div>`};
const vArea=()=>`<div class="area"><button data-u="home" class="on"><b>Minispiele</b><span>Quiz, Auktion, TicTacToe und mehr</span></button><button data-u="klub"><b>Draft und Klub</b><span>Karten ziehen, Team bauen, Titel holen${K.p.length?` · ${K.p.length} Packs offen`:''}</span></button></div>`;
// Menü wie bei den großen Vorbildern: Startseite aus Kacheln, unten eine feste Leiste
const SYM={heim:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',draft:'<path d="M12 2l8 3v10c0 4-4 6-8 7-4-1-8-3-8-7V5z"/><path d="M12 8v7M8.500 11.500h7"/>',packs:'<path d="M5 3l2 2 2-2 3 2 3-2 2 2 2-2v18l-2-2-2 2-3-2-3 2-2-2-2 2z"/><path d="M12 8.500l1.200 2.500 2.800.3-2 1.900.5 2.800-2.500-1.400L9.500 16l.5-2.800-2-1.900 2.800-.3z"/>',team:'<path d="M4 3h16v18H4zM4 12h16M9 3v3h6V3M9 21v-3h6v3"/><circle cx="12" cy="12" r="2.500"/>',samm:'<rect x="3" y="3" width="7.500" height="8" rx="1.500"/><rect x="13.500" y="3" width="7.500" height="8" rx="1.500"/><rect x="3" y="13.500" width="7.500" height="8" rx="1.500"/><rect x="13.500" y="13.500" width="7.500" height="8" rx="1.500"/>',back:'<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'};
SYM.erf='<path d="M7 3h10v7a5 5 0 0 1-10 0zM10 16h4v3h-4zM7 19h10v2H7z"/>';
const KTAB=[['heim','Start'],['draft','Draft'],['packs','Packs'],['team','Team'],['samm','Karten']],KTI={markt:'Markt',trainer:'Trainer',erf:'Trophäen',boss:'Boss der Woche',sbc:'SBCs',draft:'Draft',packs:'Packs',team:'Dein Team',samm:'Karten',liga:'Liga',dr:'Deine Drafts',online:'Online',stat:'Statistik'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${SYM[k]}</svg>`;
function vKlub(){if(gruend())return vGruend();const t=UI.kt||'heim',V={heim:vKHeim,draft:vKDraft,packs:vKPacks,team:vKTeam,samm:vSammlung,liga:vKLiga,dr:vKDrafts,online:vKOnline,stat:vKStat,trainer:vKTrainer,markt:vKMarkt,boss:vKBoss,sbc:vKSbc,erf:vKErf}[t],w=meine().length,up={erf:'heim',liga:'heim',boss:'heim',sbc:'heim',dr:'draft',online:'heim',stat:'team',trainer:'team',markt:'heim'}[t];
 return `<section class="klub k-${t}">${t==='heim'?`<div class="khd"><button class="rk" data-u="home" aria-label="Zurück zu den Minispielen">${svg('back')}</button><button class="vbt" data-u="vk" aria-label="Verein bearbeiten">${jersey(tc(store_me),store_me.num,store_me.pat)}<span><b class="${(K.vn?.trim()||'Verein benennen').length>9?'lg':''}"><i>${K.vn?.trim()?esc(verein()):'Verein benennen'}</i>${STIFT}</b><small>${muz(K.mu)}</small></span></button>${vLevel()}</div>`:`<div class="khd"><button class="rk" data-u="${t==='sbc'&&UI.sb?'sb':'kt'}" data-v="${t==='sbc'&&UI.sb?'':up||'heim'}" aria-label="Zurück">${svg('back')}</button><div><b>${KTI[t]}</b></div>${t==='packs'||t==='samm'||t==='trainer'||t==='markt'?muz(K.mu):''}</div>`}${t==='draft'||t==='liga'?vVnFrag():''}${vTipp(t)}${V()}${vPackAuf()}${vVerein()}${vTagB()}${vNeuKit()}</section>${UI.po||UI.kg!=null?'':`<nav class="ktb">${KTAB.map(([k,n])=>`<button data-u="kt" data-v="${k}" class="${(up||t)===k?'on':''}">${svg(k)}${n}${k==='packs'&&K.p.length?`<i>${K.p.length}</i>`:k==='samm'&&galOff().length?`<i>${galOff().length}</i>`:''}</button>`).join('')}</nav>`}`}
// Die drei besten Karten einer Liste, aufgefächert
const faecher=l=>`<span class="kfa">${[l[1],l[2],l[0]].filter(Boolean).map(p=>karte(p,'s')).join('')}</span>`;
const noch=b=>{const d=Math.round((new Date(b+'T12:00')-new Date(new Date().toDateString()+' 12:00'))/864e5);return d<1?'endet heute':d===1?'endet morgen':`noch ${d} Tage`};
function vKHeim(){const r=store.get('krun',null),L=K.li,ev0=evNow().slice().sort((a,b)=>b.von<a.von?-1:1),ev=[...ev0.slice(0,1),EVENTS.find(e=>e.id==='goat'),...ev0.slice(1)],t=K.t[K.at||0],v=teamVoll(t),s=K.s,best=meine().sort((a,b)=>b.r-a.r),dk=(best.length>4?best:KSO()).slice(0,5);
 return `${vSchritte()}${ev.length&&K.neu!==1?`<div class="kban">${ev.map(e=>{const l=e.ids.map(i=>PLAYERS[i]).sort((a,b)=>b.r-a.r),D=DES[e.d];return `<button data-u="kev" data-v="${e.id}" style="--mu1:var(--m-${e.d});--h1:${D.h[0]};--h2:${D.h[1]}"><div><h2>${e.n}</h2><small>${e.im?'Das Event von Flutlicht, immer da':noch(e.bis)}</small></div>${faecher(l)}</button>`}).join('')}</div>`:''}${K.neu===1?'':vHeute()}
 <div class="kgd"><button class="kti wide" data-u="kt" data-v="draft" style="--a:#1f8f4d;--b:#0b3b22"><span class="art dr">${dk.map((p,i)=>karte(p,'s').replace('style="',`style="rotate:${(i-2)*13}deg;z-index:${3-Math.abs(i-2)};`)).join('')}</span><div><h2>Draft</h2><p>${r?`${r.g.mo?MODI[r.g.mo].n+': ':'Weiter: '}${rdN(r.g)}`:K.td?.d!==tagK()?'Neue Tages-Gegner warten':'Klassisch, Überleben, Klau-Draft und mehr'}</p></div></button>
 <button class="kti" data-u="kt" data-v="packs" style="--a:#7a3ff2;--b:#25105c"><span class="art">${vPack(K.p[0]||'gold')}${vPack(K.p.at(-1)||'legende')}</span>${K.p.length?`<i>${K.p.length}</i>`:''}<div><h2>Packs</h2><p>${K.p.length?'Jetzt öffnen':`${limNeu().length} neue im Laden`}</p></div></button>
 <button class="kti" data-u="kt" data-v="liga" style="--a:#2c62f0;--b:#0c1c5a"><span class="art"><svg viewBox="0 0 170 156" aria-hidden="true"><path d="M58 20h54v26c0 24-12 37-27 37S58 70 58 46z" fill="#ffd34d"/><path d="M58 20h15v60C63 76 58 64 58 46z" fill="#fff" opacity=".35"/><path d="M58 28H40c0 20 6 30 20 32M112 28h18c0 20-6 30-20 32" fill="none" stroke="#e0a81c" stroke-width="6"/><path d="M80 82h10v14H80zM66 96h38v9H66z" fill="#c98f12"/></svg></span><div><h2>Liga</h2><p>Division ${divi()}${L?.rl?', Relegation':L&&L.d<(L.n||7)?`, Platz ${ligaTab().indexOf(0)+1}`:''}</p></div></button>
 ${(()=>{const B=bossK(),E=bossElf(),l=6-sbTagDa();return `<button class="kti" data-u="kt" data-v="boss" style="--a:#3a0d12;--b:#050203"><span class="art bo">${[...E.q].map(x=>PLAYERS[x]).sort((a,b)=>b.r-a.r).slice(0,2).map(p=>karte(p,'s')).join('')}</span><div><h2>Boss</h2><p>${B.s?'Besiegt':`Noch ${B.lp} % Leben`}</p></div></button>
 <button class="kti" data-u="kt" data-v="sbc" style="--a:#e0831a;--b:#4c2303"><span class="art"><svg viewBox="0 0 170 156" aria-hidden="true"><g fill="#fff" fill-opacity=".9"><rect x="32" y="22" width="34" height="48" rx="5" transform="rotate(-12 49 46)"/><rect x="52" y="26" width="34" height="48" rx="5" fill-opacity=".55"/></g><path d="M92 50h22m-8-9 9 9-9 9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M124 24h26v50h-26z" fill="#ffd34d"/><path d="M137 38l3 7 7 .6-5 5 2 7-7-4-7 4 2-7-5-5 7-.6z" fill="#8a5a06"/></svg></span>${l?`<i>${l}</i>`:''}<div><h2>SBCs</h2><p>${l?'Jeden Tag sechs neue':'Morgen kommen neue'}</p></div></button>`})()}
 <button class="kti" data-u="kt" data-v="markt" style="--a:#14a38b;--b:#07413c"><span class="art mkt"><svg viewBox="0 0 170 156" aria-hidden="true"><path d="M34 46h84l-16-16M136 82H52l16 16" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/></svg></span><div><h2>Markt</h2><p>${K.ml?.length?`${K.ml.length} ${K.ml.length===1?'Karte':'Karten'} im Verkauf`:'Karten kaufen und verkaufen'}</p></div></button>
 <button class="kti" data-u="kt" data-v="online" style="--a:#f0562c;--b:#5e1408"><span class="art ol">${jersey(tc(store_me),store_me.num,store_me.pat)}${jersey('#55a8ea',9,1)}</span><div><h2>Online</h2><p>${K.od?`Online-Division ${K.od.dv}`:'Zufallsgegner oder Freunde'}</p></div></button>${vErfKachel()}</div>
 <div class="ksm"><div><b>${s.d}</b><span>Drafts</span></div><div><b>${s.w}</b><span>Siege</span></div><div><b>${s.k}</b><span>Komplett</span></div><div><b>${s.t}</b><span>Titel</span></div></div>`}
const KSO=()=>KSORT??=[...KARTE].sort((a,b)=>b.r-a.r||a.id-b.id);
function vKPacks(){const c={};K.p.forEach((t,i)=>(c[t]||=[]).push(i));const d=doppelt().length;
 return `${K.p.length?`<div class="kpg">${pkSort().filter(t=>c[t]).reverse().map(t=>`<button data-u="kauf" data-v="${c[t][0]}" data-k="p${t}">${vPack(t,c[t].length)}<span class="s">${PKS[t].s}</span></button>`).join('')}</div>`:'<div class="kds"><h1>Alle Packs offen</h1><p>Neue gewinnst du im Draft, in der Liga und gegen Freunde. Oder du kaufst dir welche.</p><button class="btn gold wide" data-u="kt" data-v="draft">Zum Draft</button></div>'}
 ${vLaden()}`}
function vPackAuf(){const o=UI.po;if(!o)return '';const b=PLAYERS[o.c[0].id],gr=b.ev||b.ik||b.r>=86;
 return `<div class="ov pov ${gr?'gr':''}" style="${o.s>1||o.f?kvar(b):`--h1:${DES[pkD(o.t)].h[0]}`}">${o.s===0?`<button class="pop" data-u="kpo" data-k="po0">${o.vt?`<h2 class="pnx"><small>Jetzt zu den nächsten</small>${packW(o.t,packZ(o.t)+1)}</h2>`:''}${vPack(o.t)}<p>Tippen zum Öffnen</p>${packZ(o.t)?`<p class="pnr">Danach noch ${packZ(o.t)} davon</p>`:''}</button>`:o.s===1?vWalk(o):`<div class="panel" data-stop data-k="po2"><h2>${PKS[o.t].n}</h2><div class="kgr">${o.c.map((x,i)=>`<span style="animation-delay:${i*.07}s">${vKarte(PLAYERS[x.id],x.neu?'<span class="neu">Neu</span>':'Doppelt')}</span>`).join('')}</div>${K.p.length?(n=>n===o.t?`<button class="btn gold wide" data-u="kauf" data-v="${packN(o.t)}">Nächstes ${PKS[n].n} (noch ${packZ(n)})</button>`:`<p class="hint">Das ${o.t==='start'?'war das Starter-Pack':`waren alle ${packW(o.t,2)}`}. Jetzt zu den nächsten Packs.</p><button class="btn gold wide" data-u="kauf" data-v="${packN(o.t)}" data-n="${o.t}">${packZ(n)} ${packW(n,packZ(n))} öffnen</button>`)(K.p[packN(o.t)]):''}<button class="btn dark wide" data-u="kpox">Fertig</button></div>`}</div>`}
function vKTeam(){const i=K.at||0,t=K.t[i],v=teamVoll(t),w=teamWert(t);return `<div class="tsl">${K.t.map((x,k)=>`<button data-u="takt" data-v="${k}" class="${k===i?'on':''}" aria-label="${esc(x.n)}">${k+1}<small>${teamVoll(x)?teamWert(x).avg:'leer'}</small></button>`).join('')}</div>
 <div class="tkf"><input data-i="tn" data-n="${i}" id="tn${i}" data-k="tn${i}" maxlength="18" value="${esc(t.n)}" aria-label="Name des Teams">${v?`<span class="wsh"><b>${w.avg}</b><span>Rating</span></span><span class="wsh"><b>${w.ch}</b><span>Chemie</span></span>`:''}</div><button class="kzl" data-u="tfw" aria-expanded="${!!UI.tfw}">Formation: ${t.f}<span>${UI.tfw?'Schließen':'Ändern'}</span></button>${UI.tfw?`<div class="fml tff">${Object.keys(FORM[11]).map(f=>`<button data-u="tfo" data-v="${f}" class="${f===t.f?'on':''}">${f}</button>`).join('')}</div>`:''}${mini(t)}<button class="btn gold wide" data-u="tedit" data-v="${i}">${v?'Team bearbeiten':'Team aufstellen'}</button><button class="kzl" data-u="kt" data-v="trainer">Trainer${t.tr?`: ${esc(t.tr)}`:''}<span>${trFrei()?'Erster gratis':meineTr().length+' im Klub'}</span></button>${v?`<button class="kzl" data-u="msw">Schwächste Position<span>${mSchwach()} verbessern</span></button>`:''}${vBeste(t.st,'Beste Spieler in diesem Team',1)}`}
const KFIL=[['alle','Alle'],['goat','The GOATs'],['ev','Events'],['ik','Icons'],['he','Heroes'],['go','Gold'],['si','Silber'],['br','Bronze']];
// Name ohne Akzente, damit die Suche auch ohne Sonderzeichen trifft
const platt=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/gi,'o').replace(/ł/gi,'l').replace(/ı/g,'i').toLowerCase();
let KSORT=null;
function vKSamm(){const f=UI.kf||'alle',lg=UI.kl||'',su=platt((UI.ks||'').trim()),all=KSO().filter(p=>(f==='alle'||p.t===f||p.ev===f)&&(!lg||p.lg===lg&&!p.ev)&&(!su||(p.pn??=platt(p.n)).includes(su)||p.lg&&platt(CLUB[p.cl[0]]).includes(su))),hab=all.filter(p=>K.c[p.key]),l=UI.kn?hab:[...hab,...all.filter(p=>!K.c[p.key])],ha=hab.length,n=UI.km||48,z=x=>x.toLocaleString('de-DE');
 return `<div class="ksu"><input data-i="ks" id="ksu" type="search" placeholder="Name oder Verein" value="${esc(UI.ks||'')}" aria-label="Spieler oder Verein suchen"><select data-i="kl" id="ksl" aria-label="Liga"><option value="">Alle Ligen</option>${FC_LIGA.map(([k,nm])=>`<option value="${k}" ${k===lg?'selected':''}>${nm}</option>`).join('')}</select></div><div class="fml kfi">${KFIL.concat(EVENTS.map(e=>[e.id,e.n])).map(([k,t])=>`<button data-u="kf" data-v="${k}" class="${f===k?'on':''}">${t}</button>`).join('')}</div>${EVW[f]?`<p class="evw">${EVW[f]}</p>`:''}<div class="kpr"><b>${z(ha)} / ${z(all.length)}</b><div class="bar"><i style="transform:scaleX(${ha/Math.max(1,all.length)})"></i></div><button class="btn dark" data-u="knur">${UI.kn?'Alle zeigen':'Nur meine'}</button></div>
 <div class="kgr">${l.slice(0,n).map(p=>{const c=K.c[p.key];return `<button data-u="kg" data-v="${p.id}" data-k="k${p.id}" class="${c?'':'feh'}">${vKarte(p,c>1?`${c}× vorhanden`:'')}</button>`}).join('')}</div>${l.length?'':`<p class="hint">${UI.kn?'Hier hast du noch keine Karte.':'Dazu gibt es keine Karte.'}</p>`}${l.length>n?`<button class="btn line wide" data-u="kmehr">Mehr zeigen (${z(l.length-n)})</button>`:''}`}
// Eine Karte ganz genau: Werte, Positionen, Extras und was sie bringen. Geht überall auf, nicht nur in der Sammlung
function vKGross(){const p=PLAYERS[UI.kg];if(!p)return '';const k=!!p.key,c=k?K.c[p.key]||0:1,W=stile(p);
 return `<div class="ov kgo" data-u="kgx"><div class="panel kgp" data-stop style="${kvar(p)}">${vKarte(p,'','big'+(c||UI.klub===0||k&&(mAng(p.key)||kHat(p.key))?'':' feh'))}<h2>${esc(p.n)}</h2><p>${NAT[p.nat]} · ${p.cl.map(x=>CLUB[x]).join(', ')||'Andere Vereine'}${p.lg?` · ${LIGN[p.lg]}`:''}</p><p class="ps">${sideList(p).map(([a,r],k)=>`<s class="${k?'':'h'}">${a} ${r}</s>`).join('')}</p>${p.pos[0]!=='TW'&&p.r>=72?`<p class="ruh"><span>Ruhe</span><i><b style="width:${ruheW(p)}%"></b></i><em>${ruheW(p)}</em><span>${ruheW(p)>=88?'Eiskalt':ruheW(p)>=78?'Abgeklärt':ruheW(p)>=68?'Normal':'Nervös'}</span></p>`:''}${k?`<p>${c?`${c}× in deinem Klub`:kHat(p.key)?'Hattest du schon, zählt in der Galerie':'Noch nicht in deinem Klub'}</p>${UI.home==='klub'&&!S?kHandel(p):''}`:''}${W.length?`<div class="stl"><h3>Extras</h3>${W.map(([t,pl])=>`<p class="${pl?'pl':''}"><b>${t[0]}${pl?'+':''}</b><span>${t[2]}</span></p>`).join('')}</div>`:tags(p)?`<p class="tgs">${tags(p)}</p>`:''}${k?stKarte(p.key):''}<button class="btn dark wide" data-u="kgx">Schließen</button></div></div>`}
const divLeiter=()=>{const d=divi();return `<ol class="dvl">${range(10).map(i=>10-i).map(n=>`<li class="${n===d?'on':n>d?'ok':''}"><b>${n}</b></li>`).join('')}</ol>`};
function vKLiga(){const L=K.li,t=K.t[K.at||0],ok=teamVoll(t),G7=i=>L.g[i-1],nm=i=>i?G7(i).c?CLUB[G7(i).c]:G7(i).n:verein(),lg=i=>i?G7(i).id?teamW(G7(i).id):G7(i).c?crest(CLUB[G7(i).c]):jersey(COL[i%8],10,i%5):jersey(tc(store_me),store_me.num,store_me.pat),dv=divi();
 const regel=`<p>${dv>1?'Platz 1 und 2 steigen auf, Platz 3 spielt Relegation.':'Ganz oben geht es um die Meisterschaft.'}${dv<10?' Die letzten zwei steigen ab.':''}</p>`,
  neu=`<div class="lgh"><small>${L?'Nächste Saison':'Acht Teams, '+(nSp(dv)>7?'Hin- und Rückspiele':'sieben Spieltage')}</small><h2>Division ${dv}</h2>${divLeiter()}${regel}<p>Gegner mit einer Stärke um ${Math.round((l=>l.reduce((a,x)=>a+teamS(x),0)/l.length)(welt().d[dv].filter(x=>x!=='ich')))}. ${ok?`Dein Team hat ${Math.round(starkF2(t))}.`:''}</p><div class="dvp"><span>Meister</span><div class="pks">${DIVL[dv].map(x=>vPack(x)).join('')}</div></div><button class="btn gold wide" data-u="lneu">Saison starten</button></div>`;
 if(!L)return neu+vWelt();const T=ligaTab(),n=L.n||7,e=L.d>=n,rk=L.d>6&&!e?L.hr?.[plan(L.d)[0][1]]:null,los=(x,n,tx,kn)=>`<div class="lsp">${lg(0)}<b>gegen</b>${x}</div><h2>${n}</h2><p>${ok?`Du spielst mit ${esc(t.n)}, Rating ${teamWert(t).avg}, Chemie ${teamWert(t).ch}.`:'Stell zuerst ein komplettes Team auf.'}</p>${tx}${bilT(L.rl?L.rg:G7(plan(L.d)[0][1]))}<button class="btn gold wide" data-u="${ok?'lsp':'kt'}" data-v="${ok?0:'team'}">${L.of&&ligaKli()?'Spiel fortsetzen':ok?kn:'Team aufstellen'}</button>`;
 const kopf=!e?`<div class="lgh"><small>Division ${L.dv} · Spieltag ${L.d+1} von ${n}${n>7?L.d>6?' · Rückspiel':' · Hinspiel':''}</small>${los(lg(plan(L.d)[0][1]),esc(nm(plan(L.d)[0][1])),rk?`<p>Hinspiel: ${rk[0]}:${rk[1]}${rk[0]<rk[1]?', Zeit für die Revanche':''}</p>`:L.d?'':regel,'Zum Spiel')}</div>`
  :L.rl?`<div class="lgh rel"><small>Platz 3 in Division ${L.dv}</small><h1>Relegation</h1>${los(L.rg.id?teamW(L.rg.id):L.rg.c?crest(CLUB[L.rg.c]):jersey(COL[3],10,1),esc(L.rg.c?CLUB[L.rg.c]:L.rg.n),`<p>Ein Spiel um Division ${L.dv-1}. Bei Unentschieden gibt es Verlängerung und Elfmeterschießen.</p>`,'Zur Relegation')}</div>`
  :`<div class="lgh ende"><small>Division ${L.dv}, Saison beendet</small><h2>${L.pl===1?'Meister!':`Platz ${L.pl}`}</h2><p class="dvt ${L.w>0?'auf':L.w<0?'ab':''}">${L.w>0?`${L.rw?'Relegation gewonnen. ':''}Aufstieg in Division ${L.nd}!`:L.w<0?`Abstieg in Division ${L.nd}.`:L.rw===0?`Relegation verloren, du bleibst in Division ${L.nd}.`:L.dv===1&&L.pl===1?'Du bist ganz oben. Mehr geht nicht.':`Du bleibst in Division ${L.nd}.`}</p><div class="pks">${L.lo.map(x=>vPack(x)).join('')}</div><button class="btn gold wide" data-u="kt" data-v="packs">Packs öffnen</button></div>${neu}`;
 return `${kopf}<table class="tab dvb"><thead><tr><th></th><th>Team</th><th>Sp.</th><th>Tore</th><th>Punkte</th></tr></thead><tbody>${T.map((i,k)=>`<tr class="${i?'':'me'} ${L.dv>1?k<2?'auf':k===2?'rel':'':''} ${k>5&&L.dv<10?'ab':''}" style="--c:${i?'#4a3f28':tc(store_me)}"><td>${k+1}</td><td><span class="tl">${lg(i)}${esc(nm(i))}</span></td><td>${L.tb[i][1]}</td><td>${L.tb[i][2]}:${L.tb[i][3]}</td><td><b>${L.tb[i][0]}</b></td></tr>`).join('')}</tbody></table>${vBeste(L.st,'Deine Besten der Saison')}${L.r.length?`<div class="res">${L.r.map(([a,b,x,y])=>`<span>${esc(nm(a))} <b>${x}:${y}</b> ${esc(nm(b))}</span>`).join('')}</div>`:''}${vWelt()}`}
// Blick in alle Divisionen. Während der Saison sind alle gleich weit wie ich
function vWelt(){const L=K.li;const n=L?.n||7;if(L&&L.v!==3&&L.d<n)return '';const w=welt(),lauf=L&&L.v===3&&(L.d<n||L.rl),me=lauf?L.dv:divi(),v=UI.ld||(me>1?me-1:2),t=lauf?Math.round(L.d/n*nSp(v)):0,
  T=v===me&&lauf?ligaTab().map(i=>[i?L.g[i-1].id:'ich',...L.tb[i]]):divTab(v,t,w);
 return `<div class="wlt" data-k="wlt"><h3>Alle Divisionen <small>Saison ${w.s}${lauf?t?`, nach Spieltag ${t}`:', vor dem ersten Spieltag':''}</small></h3><div class="dvl dvk">${range(10).map(i=>10-i).map(n=>`<button data-u="ldv" data-v="${n}" class="${n===v?'on':''} ${n===me?'ich':''}" aria-label="Division ${n}">${n}</button>`).join('')}</div>
 <table class="tab dvb"><thead><tr><th></th><th>Division ${v}</th><th>Sp.</th><th>Tore</th><th>Punkte</th></tr></thead><tbody>${T.map(([id,p,sp,a,b],k)=>`<tr class="${id==='ich'?'me':''} ${v>1?k<2?'auf':k===2?'rel':'':''} ${k>5&&v<10?'ab':''}" style="--c:${id==='ich'?tc(store_me):'#4a3f28'}" data-k="w${id}"><td>${k+1}</td><td><span class="tl">${teamW(id)}<span>${esc(teamN(id))}${w.m[id]?`<small class="${w.m[id]>0?'ok':'no'}">${{1:'Aufsteiger','-1':'Absteiger',2:'Neu dabei'}[w.m[id]]}</small>`:''}</span></span></td><td>${sp}</td><td>${a}:${b}</td><td><b>${p}</b></td></tr>`).join('')}</tbody></table></div>`}
const starkF2=t=>G.cup.str(teamG(t),0).f;
function vKDrafts(){const k=UI.kd??0,d=K.dr[k];if(!d)return '';return `<div class="fml">${K.dr.map((x,i)=>`<button data-u="kdr" data-v="${i}" class="${i===k?'on':''}">${new Date(x.d).toLocaleDateString('de-DE',{day:'numeric',month:'numeric'})} · ${x.w} ${x.w===1?'Sieg':'Siege'}</button>`).join('')}</div><div class="tkf"><b style="flex:1;font-size:24px">${d.w===4&&d.mo!=='ueb'?'Komplettsieg':`${d.w} ${d.w===1?'Sieg':'Siege'}`}<br><small style="color:var(--mu);font-size:16px">${d.mo?MODI[d.mo].n:STUFE[d.st][0]}, ${d.f}</small></b><span class="wsh"><b>${d.avg}</b><span>Rating</span></span><span class="wsh"><b>${d.ch}</b><span>Chemie</span></span></div>${mini(d)}`}
const KU={
 vk(){UI.vk=K.vn?.trim()?1:2},vkx(){UI.vk=0},klub(){UI.vk=0;UI.home='klub';UI.err='';scrollTo(0,0)},kt(v){tippWeg(UI.kt);if(v==='samm'&&UI.kt!=='samm'&&galOff().length){UI.sa=1;UI.av=null}UI.kt=v;UI.sb=null;UI.sp1=null;UI.kg=null;UI.km=0;scrollTo(0,0)},kzu(v){zumKlub(v)},klv(v){K.lv=v;saveK()},
 kweiter(){soloWeiter()},
 konl(v){if(S&&!S.solo){UI.vor=false;UI.home='start';if(BOSS()&&fits(v))U.go(v);return}UI.want=v;UI.home='start';scrollTo(0,0)},
 kauf(v,b){packOff(+v);if(b?.dataset?.n&&UI.po)UI.po.vt=b.dataset.n;zaehl('pack');albPruef();snd.pop()},kpo(){const o=UI.po;if(!o||o.s>1)return;if(!o.s){o.s=1;Walk.an(PLAYERS[o.c[0].id])}else if(!o.f){const n=performance.now();if(n-Walk.t0>600){if(Walk.s<2||n-(o.sk||0)<2600)Walk.zeig();else{o.sk=n;toastK('Nochmal tippen zum Überspringen')}}}else if(performance.now()-Walk.auf<900)return;else{if(o.ein){Walk.aus();UI.po=null;return}o.s=2;Walk.aus();snd.reihe(o.c.map(x=>x.neu))}},kpox(){UI.po=null},
 sts(v){UI.sts=v},stl(){UI.stl=!UI.stl},kdr(v){UI.kd=v},kev(v){UI.kt='samm';UI.kf=v;UI.ks=UI.kl='';UI.kn=false;UI.km=0;scrollTo(0,0)},kfr(){K.fr=K.fr===0?1:0;saveK()},kf(v){UI.kf=v;UI.km=0},kmehr(){UI.km=(UI.km||48)+48},knur(){UI.kn=!UI.kn;UI.km=0},kg(v){UI.kg=v;UI.kk=UI.mv=null},kgx(){UI.kg=UI.mv=null},
 takt(v){K.at=v;UI.tfw=0;saveK()},tfw(){UI.tfw=UI.tfw?0:1},tfo(v){const t=K.t[K.at||0];if(!FORM[11][v]||t.f===v)return;neuForm(t,v);UI.tfw=0;K.mk&&(K.mk.o={});saveK();snd.tick?.();toastK('Formation: '+v)},tedit(v){const t=K.t[v];soloStart({m:'t',ti:v,f:t.f,tr:trI(t.tr),q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null)})},
 tsave(){const g=S.g;K.t[g.ti]={...K.t[g.ti],f:g.fo[0],q:g.sq[0].map(x=>x?PLAYERS[x[0]].key:null),tr:TRAIN[g.tr?.[0]]?.n};if(!teamVoll(K.t[K.at||0]))K.at=g.ti;saveK();snd.ok();zumKlub('team')},
 ldv(v){UI.ld=v},lneu(){UI.ld=0;ligaNeu();scrollTo(0,0)},lsp(){const t=K.t[K.at||0],L=K.li;if(ligaOffen()){ligaWeiter();return}if(!teamVoll(t)||!L||L.d>=(L.n||7)&&!L.rl)return;const x=L.rl?L.rg:L.g[plan(L.d)[0][1]-1];soloStart({m:'l',ti:K.at||0,f:t.f,tr:trI(t.tr),q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null),b:gegAuf(x),li:{d:L.d,rel:L.rl?1:0,hc:x.h||0}})}};
Object.assign(KU,DUU);
