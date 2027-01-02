// Spielleitung. S ist der komplette Spielstand; nur der Gastgeber ändert ihn.
let S=null,HOST=false,LOCAL=false,ME=-1;
let WER=-1;                    // wer gerade getippt hat, auch wenn er für sein Team spielt
const G={};                    // Spiele tragen sich hier ein
const COL=['#ee7b3c','#55a8ea','#5fc47d','#c986dd','#ea5559','#f0d24a','#3fc9c0','#f58ac0'];
const COLN=['Orange','Blau','Grün','Lila','Rot','Gelb','Türkis','Pink'];
const MAXP=8;
const store_me=store.get('me',{n:'',num:10,pat:0});
let MYID=store.sget('id')||(()=>{const i=Math.random().toString(36).slice(2,10);store.sset('id',i);return i})();

// Uhren: {i:Kennung,a:bereits gelaufen,r:läuft,d:Dauer}. Jedes Gerät misst ab dem Moment, in dem es die Uhr sieht.
const T0={};
const mk=(d,a=0)=>({i:S.cid=(S.cid||0)+1,a,r:1,d});
// Nach dem Neuladen laufen Uhren dort weiter, wo sie standen. Online zählt auch die Zeit dazwischen, sonst war Pause.
let UHR=store.sget('uhr')||store.get('uhr',null);if(typeof UHR==='string')try{UHR=JSON.parse(UHR)}catch{UHR=null}
function uhrAlt(k){if(!UHR||!S||UHR.c!==(S.code||'')||UHR.e[k]==null)return 0;const weg=Date.now()-UHR.t;return UHR.e[k]+(LOCAL||HOST&&weg>6e4?0:weg)}
function uhrMerk(){const g=S?.ph==='game'&&S.g;if(!g)return;const e={};for(const c of [g.c,g.t,g.r,g.b?.c])if(c?.r&&T0[tk(c)]!=null)e[tk(c)]=Math.round(performance.now()-T0[tk(c)]);const o={c:S.code||'',t:Date.now(),e};store.sset('uhr',JSON.stringify(o));store.set('uhr',o)}
setInterval(uhrMerk,1000);addEventListener('pagehide',uhrMerk);
// s = Abgleich: Kommt jemand aus einer anderen App zurück, bekommen alle die Uhr noch einmal mit dem echten Stand
const tk=c=>c.s||c.i,el=c=>{if(!c)return 0;if(!c.r)return c.a;const k=tk(c);T0[k]??=performance.now()-uhrAlt(k);return c.a+performance.now()-T0[k]};
const sync=()=>{const g=S?.g;if(g)for(const c of [g.c,g.t,g.r,g.b?.c])if(c?.r&&c.d){c.a=Math.round(el(c));c.s=S.cid=(S.cid||0)+1}};
// Spiel verlassen: Stand der Uhren festhalten, sonst laufen sie im Hintergrund weiter und die Partie ist beim Zurückkommen vorbei
const uhrHalt=()=>{sync();for(const k in T0)delete T0[k]};
const left=c=>c?Math.max(0,c.d-el(c)):0;
// Frist wirklich vorbei? Übers Netz etwas Nachlauf, damit Klicks der anderen nicht zu spät ankommen.
const due=c=>!c||el(c)>=c.d+(LOCAL?0:700);
const pauseC=(c,at)=>{c.a=Math.round(at??el(c));c.r=0;c.i=S.cid=S.cid+1};
const runC=c=>{c.r=1;c.i=S.cid=S.cid+1};

// Partei = ein Spieler oder ein Team. Läuft ein Teamspiel, stehen die Teams in S.un (m = Spieler darin).
const PT=()=>S.un||S.pl;
const N=()=>PT().length;
const PL=()=>S.pl.length;
const unitOf=p=>S.un?S.un.findIndex(u=>u.m.includes(p)):p;
const myU=()=>unitOf(ME);
// Spiele mit Reihenfolge: im Team ist immer einer dran, das wechselt durch
function speaker(u){const t=S.un?.[u],r=t&&G[S.g.k].rot;if(!r)return -1;const on=t.m.filter(i=>S.pl[i].on||LOCAL),m=on.length?on:t.m;return m[r(S.g,u)%m.length]}
const MU=()=>{const u=myU();return S.un&&u>=0&&G[S.g?.k]?.rot&&speaker(u)!==ME?-1:u};
const teamsFor=k=>G[k].solo||G[k].koop||PL()<3?0:S.tn&&S.tn<PL()?S.tn:G[k].max&&PL()>G[k].max?2:0;
// Teams: S.ts = Größe (1 Solo … 4), S.tm = 'auto' (gemischt) oder 'self', S.tn = Anzahl der Teams, S.tt = Teampunkte
const tsize=()=>S.ts||(S.tn?clamp(Math.ceil(PL()/S.tn),2,4):1);
const tcount=()=>{const n=PL(),s=tsize();return s<2||n<3?0:Math.min(4,n-1,Math.max(2,Math.ceil(n/s)))};
function newTeams(){S.tt=null;S.tn=tcount();S.pl.forEach(x=>delete x.t);if(S.tn)(S.tm==='self'?range(PL()):shuffle(range(PL()))).forEach((i,k)=>S.pl[i].t=k%S.tn)}
// Neuer Spieler: vor dem ersten Spiel wird neu gemischt, danach bleiben Teams und Punkte bestehen
function joinTeam(i){const n=tcount();if(!S.tn||(S.tm!=='self'&&!S.hist.length))return newTeams();
  if(n>S.tn){S.pl[i].t=S.tn++;S.tt?.push(0);return}const c=range(S.tn).map(t=>S.pl.filter((x,k)=>k!==i&&x.t===t).length);S.pl[i].t=c.indexOf(Math.min(...c))}
function leaveTeam(){if(!S.tn||PL()<3||(S.tm!=='self'&&!S.hist.length))return newTeams();
  for(let t=S.tn-1;t>=0;t--)if(!S.pl.some(x=>x.t===t)){S.pl.forEach(x=>{if(x.t>t)x.t--});S.tt?.splice(t,1);S.tn--}if(S.tn<2||S.tn>=PL())newTeams()}
function groups(n){const l=range(n).map(t=>S.pl.map((p,i)=>i).filter(i=>(S.pl[i].t??i%n)===t));
  if(l.every(x=>x.length))return l;return range(n).map(t=>S.pl.map((_,i)=>i).filter(i=>i%n===t))}
function units(k){const n=teamsFor(k);return n?groups(n).map(m=>{const c=S.pl[m[0]];return{m,n:'Team '+COLN[ci(c)],num:c.num,pat:c.pat,c:c.c,on:m.some(i=>S.pl[i].on)?1:0}}):null}
// Wer fängt an? Wer in diesem Spiel am längsten nicht angefangen hat, danach zählt der ganze Abend. Gelost wird nur beim ersten Mal
const firstP=k=>{const f=store.get('first',{n:0,g:{},a:{}}),key=i=>String(PT()[i].n).toLowerCase(),t=i=>[f.g[k]?.[key(i)]||0,f.a[key(i)]||0],i=shuffle(range(N())).sort((x,y)=>t(x)[0]-t(y)[0]||t(x)[1]-t(y)[1])[0];(f.g[k]??={})[key(i)]=f.a[key(i)]=++f.n;store.set('first',f);return i};
const nextP=(i,ok=()=>true)=>{for(let k=1;k<=N();k++){const j=(i+k)%N();if(ok(j))return j}return -1};

// Wer eröffnet die nächste Runde im selben Spiel? Jeder gleich oft, der Reihe nach, und wenn es geht nicht der, der gerade verloren hat
const startP=(g,p)=>{(g.af||=PT().map(()=>0))[p]++;g.al=p;return p};
function neuP(g,verl=-1){const n=N(),l=range(n).map(k=>((g.al??-1)+1+k)%n),d=l.filter(i=>LOCAL||PT()[i].on),af=g.af||=PT().map(()=>0);return startP(g,(d.length?d:l).map((i,k)=>[af[i],i===verl?1:0,k,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])[0][3])}

function newState(code){return{v:1,code,ph:'lobby',pl:[],tot:[],hist:[],cid:rnd(9e5),opt:{},g:null}}
let HT=0;  // Stand der Spielleitung: Wer die höhere Zahl hat, führt das Spiel
// ---- Übergabe der Spielleitung ----
// Handys halten eine Seite an, sobald man in eine andere App geht. Damit das Spiel weiterläuft, übernimmt dann sofort
// das nächste offene Gerät. Der Spielstand samt verdeckter Antworten liegt dafür (verschlüsselt) bei allen bereit.
// Davon merkt keiner etwas: Gastgeber bleibt, wer vorn steht, auch wenn er kurz weg ist. Erst nach fünf Minuten (WEG) oder wenn er
// die Runde verlässt, gilt er als offline (w=1) und das führende Gerät darf bestimmen. ab = seit wann jemand weg ist.
// BOSS = darf Spiele auswählen
const WEG=window.WEG||3e5,weg0=()=>!LOCAL&&!!S?.pl[0]?.w,BOSS=()=>HOST&&(LOCAL||!S||weg0())||(!LOCAL&&ME===0);
const chef=()=>weg0()?Math.max(0,S.pl.findIndex(x=>x.id===(HOST?MYID:HD?.id))):0;
let hold=0,lastTick=Date.now(),lostAt=0,HD=null,frz=0,hq=[];  // hq = Eingaben, während noch geklärt wird, wer führt
const pub=()=>({v:window.V,h:1,t:HT,id:MYID,s:JSON.parse(JSON.stringify(S)),q:{...sq},x:JSON.parse(JSON.stringify(secret))});
// Meine Angaben als Mitspieler
const mine=()=>{const p=S?.pl[ME];return{v:window.V,id:MYID,n:p?.n||store_me.n.trim(),num:p?.num||store_me.num,pat:p?p.pat:store_me.pat,dk:dkp(),c:p?.c??(store_me.c||0)}};
// Ein anderes Gerät führt schon: einreihen und dessen Spielstand nehmen
function yieldTo(){HOST=false;store.set('host',null);outQ=[];cand=[];clearTimeout(candT);candT=null;Net.set({h:null,t:null,s:null,q:null,x:null,a:null,...mine()});here('G',S.code);hold=0;const w=hq;hq=[];for(const x of w)send(...x)}
// Führung übernehmen
function takeOver(d){HT=Math.max(Date.now(),(d.t||0)+1);sq={...(d.q||{})};for(const k of Object.keys(secret))secret[k]={...(d.x?.[k]||{})};
  const old=d.id,rest=outQ.filter(x=>x[0]>(sq[MYID]||0));outQ=[];HOST=true;hold=0;UI.lost=false;cand=[];
  const i=S.pl.findIndex(x=>x.id===old);if(i>=0&&i!==ME)S.pl[i].on=0;if(S.pl[ME]){S.pl[ME].on=1;S.pl[ME].kl=0}
  Net.set({a:null,n:null,num:null,pat:null,dk:null,c:null});here('H',S.code);commit();for(const x of rest)act(ME,String(x[1]),x[2])}
// Wer ist dran? Der Erste in der Reihenfolge, der da ist und die Seite offen hat
function deputy(){const ok={};for(const p of Net.peers)if(!p.self&&p.d?.id&&!p.d.aw&&!p.d.h&&Net.age(p.id)<5000)ok[p.d.id]=1;return S.pl.findIndex(x=>x.id===MYID||ok[x.id])===ME}
function watch(){const now=Date.now();
  if(HOST||LOCAL||!S||ME<0||document.hidden||!HD||now-Net.woke<5000)return;
  const p=Net.peers.find(p=>p.d?.h&&p.d.t===HD.t),gone=!p||Net.age(p.id)>5000;
  if(!gone)lostAt=0;else lostAt||=now;
  if((p?.d.aw||(gone&&now-lostAt>(p?0:2500)))&&deputy())takeOver(HD)}
// Beim Verlassen der App Bescheid geben, bei der Rückkehr wieder melden
document.addEventListener('visibilitychange',()=>{if(!S||LOCAL)return;if(document.hidden){Net.set({aw:1});if(HOST)commit();Net.push?.()}else{Net.set({aw:null});if(HOST&&S.pl.some((x,i)=>i!==ME&&x.on))hold=Date.now()+3000}});
function commit(){
  if(!HOST)return;
  const g0=S.g;if(g0&&g0.turn!=null&&g0.turn!==g0.lt){g0.tc=(g0.tc??-1)+1;g0.lt=g0.turn}
  S.un?.forEach(u=>u.on=!u.m.length||u.m.some(i=>S.pl[i]?.on)?1:0);
  store.set('host',{t:Date.now(),S,sq,LOCAL,HT,x:secret,id:MYID});
  if(S.solo&&S.g?.m==='l'&&S.g.li.of)store.set('kli',S);
  if(!LOCAL)Net.set(pub());
  render();
}

// ---- Aktionen ----
// Wer ist wirklich da? Offline oder gerade im Draft zählt nicht, mit denen startet keine Runde.
const da=i=>LOCAL||!!S.pl[i]?.on&&!S.pl[i].kl,DA=()=>S.pl.filter((_,i)=>da(i)).length;
// Plätze räumen. Punkte und Teams bleiben gemerkt, wer zurückkommt, macht damit weiter.
function raeum(f){let ch=false;for(let i=PL()-1;i>=0;i--){if(i===ME||!f(i))continue;const x=S.pl[i];
   if(S.tn&&!S.tw)S.tw={tn:S.tn,tt:S.tt?[...S.tt]:null,m:Object.fromEntries(S.pl.map(p=>[p.id,p.t]))};
   (S.weg??={})[x.id]={tot:S.tot[i],n:x.n};S.pl.splice(i,1);S.tot.splice(i,1);S.chat?.forEach(m=>{m[1]=m[1]===i?-1:m[1]>i?m[1]-1:m[1]});ch=true;if(i<ME)ME--}
  if(ch){ME=S.pl.findIndex(x=>x.id===MYID);leaveTeam()}return ch}
function zurueck(i){const x=S.pl[i],w=S.weg?.[x.id];if(w){S.tot[i]=w.tot;delete S.weg[x.id]}const t=S.tw;if(t&&PL()===Object.keys(t.m).length&&S.pl.every(p=>t.m[p.id]!=null)){S.tn=t.tn;S.tt=t.tt;S.pl.forEach(p=>p.t=t.m[p.id]);S.tw=null}}
// Kurz weg heißt: bleibt dabei, auch wenn gerade ein neues Spiel anfängt
const fort=i=>!!S.pl[i].kl||!S.pl[i].on&&!!S.pl[i].w;
let sq={},outQ=[],outN=Date.now();
function send(type,val,p){
  if(HOST)return hold>Date.now()&&!LOCAL?void hq.push([type,val]):act(LOCAL?(p??ME):ME,type,val);
  // schnelle Trikot- und Namensänderungen zu einer zusammenfassen, sonst verdrängen sie andere aus der Schlange
  const l=outQ.at(-1);if(type==='look'&&l?.[1]==='look'){val=range(5).map(i=>val[i]??l[2][i]??null);outQ=outQ.slice(0,-1)}
  outN=Math.max(outN+1,Date.now());outQ=[...outQ,[outN,type,val]].slice(-6);Net.set({a:outQ});
}
function act(p,type,val){
  if(!S||p<0||p>=Math.max(1,PL()))return;
  if(type==='chat')return LOCAL?undefined:say(p,val);
  if(S.zuf&&['kick','room','md','ts','tm','mix','team','opt','hub','lobby','wheel','turn','pick','begin','stop','again','skip','solve'].includes(type))return;
  const host=p===0||LOCAL||(HOST&&p===ME&&weg0());
  if(host&&type==='kick'&&(S.ph==='lobby'||(S.ph==='hub'&&PL()>2))&&val>0&&val!==ME){S.pl.splice(val,1);S.tot.splice(val,1);ME=LOCAL?ME:S.pl.findIndex(x=>x.id===MYID);leaveTeam();return commit()}
  if(LOCAL&&type==='addp'&&S.ph==='hub'&&PL()<MAXP){const i=PL();S.pl.push({id:'l'+Date.now(),n:'Spieler '+(i+1),num:[9,10,7,11,8,6,4,1][i],pat:i%5,c:range(COL.length).find(c=>!S.pl.some(x=>x.c===c)),on:1});S.tot.push(0);joinTeam(i);return commit()}
  if(type==='look'&&Array.isArray(val)){const c=val[0]==null?-1:+val[0],q=S.pl[p];if(c>=0&&c<COL.length&&!S.pl.some((x,i)=>i!==p&&x.c===c))q.c=c;if(val[1]!=null&&val[1]>=0&&val[1]<5)q.pat=+val[1];if(patOk(val[1]))q.pat=val[1];if((+val[1]===DK||+val[1]===GO)&&spOk(+val[1],val[4])&&!S.pl.some((x,i)=>i!==p&&x.pat===+val[1]))q.pat=+val[1];if(val[2])q.num=clamp(+val[2]||q.num,1,99);if(val[3])q.n=String(val[3]).trim().slice(0,14)||q.n;
    S.un?.forEach(u=>{const k=S.pl[u.m[0]];if(!k)return;u.n=G[S.g?.k||S.res?.k]?.koop?wirN():'Team '+COLN[ci(k)];u.c=k.c;u.num=k.num;u.pat=k.pat});return commit()}
  if(host&&type==='room'&&!LOCAL){S.ph='lobby';S.to=null;S.un=null;S.g=null;S.res=null;S.wh=null;return commit()}
  if(host&&type==='md'){S.md=val==='wheel'?'wheel':'free';return commit()}
  if(host&&S.ph!=='game'&&S.ph!=='end'){
    if(type==='ts'&&[1,2,3,4].includes(val)){S.ts=UI.ts=val;store.set('ts',val);newTeams();return commit()}
    if(type==='tm'){S.tm=UI.tm=val==='self'?'self':'auto';store.set('tm',S.tm);if(S.tm==='auto')newTeams();return commit()}
    if(type==='mix'&&S.tn&&S.tm!=='self'){newTeams();return commit()}}
  // Selbst einteilen: der Gastgeber jeden, alle anderen nur sich selbst
  if(type==='team'&&S.tn&&S.tm==='self'&&S.pl[val]&&(host||val===p)&&S.ph!=='game'&&S.ph!=='end'){const x=S.pl[val];if(S.pl.filter(q=>q.t===x.t).length>1)x.t=(x.t+1)%S.tn;return commit()}
  if(host&&type==='opt'){S.opt[val[0]]={...S.opt[val[0]],[val[1]]:val[2]};return commit()}
  if(host&&type==='hub'){S.to=null;S.ph='hub';S.un=null;S.g=null;S.res=null;S.wh=null;return commit()}
  if(host&&type==='lobby'){S.to=null;S.tt=null;S.ph='lobby';S.un=null;S.g=null;S.res=null;S.tot=S.pl.map(()=>0);S.hist=[];S.weg={};S.tw=null;return commit()}
  if(host&&type==='wheel'&&!S.wh&&S.ph!=='game'){S.to=null;S.ph='hub';S.un=null;S.g=null;S.res=null;const all=spiele().filter(k=>DA()>=(G[k].min||2)),un=all.filter(k=>!S.hist.includes(k)&&k!==val);const po=un.length?un:all;if(!po.length)return commit();S.wh={k:po[rnd(po.length)],c:mk(4200)};snd.pop();return commit()}
  if(host&&type==='turn'&&S.ph!=='game'&&DA()>1){S.to=turnNeu(val);return act(p,'pick',S.to.l[0])}
  if(host&&type==='pick'&&G[val]&&DA()>=(G[val].min||2)){if(!LOCAL)raeum(fort);if(S.to&&S.to.l[S.to.i]!==val)S.to=null;S.ph='intro';S.un=null;S.g={k:val};S.wh=null;return commit()}
  if(host&&type==='begin'&&S.ph==='intro'){const k=S.g.k;if(!LOCAL&&raeum(fort)&&PL()<(G[k].min||2)){S.ph='hub';S.g=null;return commit()}S.ph='game';S.un=units(k);S.g={k,sc:PT().map(()=>0)};G[k].start(S.g,{...defaults(k),...S.opt[k],...turnOpt(k)});return commit()}
  if(host&&type==='stop'&&S.ph==='game'){return finish(S.g)}
  if(S.ph==='game'&&S.g){const g=S.g;WER=p;
    if(type==='solve'){if(!canSolve(g)||candT)return;if(LOCAL)solveIt(g);else{if(!S.pl[p])return;const k=solveKey(g),v=g.so?.k===k?g.so.v:[];g.so={k,v:v.includes(p)?v.filter(x=>x!==p):[...v,p]};snd.pop();solveChk(g)}return commit()}
    if(type==='again'||type==='skip'){if(!host)return;p=0}
    else if(S.un&&!LOCAL&&type!=='next'){const u=unitOf(p);if(u<0||(G[g.k].rot&&speaker(u)!==p))return;p=u}
    if(type==='next'){if(g.r&&val===g.r.i){g.r=null;G[g.k].next(g);commit()}return}
    if(g.b&&buzzAct(g,p,type,val))return;
    if(G[g.k].act(g,p,type,val)!==false)commit();
  }
}
// Chat: im Spielstand stehen nur die letzten Nachrichten, jedes Gerät sammelt selbst weiter
const chT={};
function say(p,v){const t=String(v??'').replace(/\s+/g,' ').trim().slice(0,140),now=Date.now();if(!t||now-(chT[p]||0)<400||S.zuf&&!onlyEmo(t))return;chT[p]=now;
  S.chn=(S.chn||0)+1;S.chat=[...(S.chat||[]),[S.chn,p,S.pl[p].n,ci(S.pl[p]),t]].slice(-8);commit()}
function defaults(k){const o={};for(const [id,,vals,d] of G[k].opts||[])o[id]=vals[d][0];return o}

function finish(g){S.tw=null;zufErg(g);
  // Zusammen gespielt: alle bekommen dieselben Punkte
  if(G[g.k].koop){const r=G[g.k].erg(g);S.tot=S.tot.map(x=>x+r.w);if(S.tn&&S.tt)S.tt=S.tt.map(x=>x+r.w);S.hist.push(g.k);S.un=null;S.res={k:g.k,koop:1,...r};S.ph='end';S.g=null;r.z?snd.ok():snd.pop();return commit()}
  const sc=G[g.k].final?G[g.k].final(g):g.sc;
  const add=sc.map(s=>N()-sc.filter(x=>x>s).length);
  add.forEach((a,i)=>(S.un?S.un[i].m:[i]).forEach(q=>S.tot[q]=(S.tot[q]||0)+a));
  // Teampunkte. Spielt jeder allein (Imposter), zählt der Schnitt der Mitglieder.
  if(S.tn&&(!S.un||S.un.length===S.tn)){let ta=add;if(!S.un){const av=groups(S.tn).map(m=>m.reduce((a,i)=>a+add[i],0)/m.length);ta=av.map(x=>S.tn-av.filter(y=>y>x+1e-9).length)}S.tt||=Array(S.tn).fill(0);ta.forEach((a,i)=>S.tt[i]+=a)}
  turnPlus(add);S.hist.push(g.k);S.res={k:g.k,sc,add};S.ph='end';S.g=null;snd.ok();commit();
}

// ---- Auflösen: Alle im Raum müssen zustimmen, an einem Gerät genügt eine Bestätigung ----
const SOLVE=['ttt','liste','hl','quiz','blick','karussell','wer','flaggen'];
const canSolve=g=>SOLVE.includes(g.k)&&(g.ph==='q'||g.k==='ttt'&&g.ph==='rev'&&g.wt===-3),solveKey=g=>[g.k,g.ri,g.li,g.i,g.cur,g.bo||0].join('.');
const voters=()=>range(S.pl.length).filter(i=>S.pl[i].on);
function solveIt(g){g.so=null;g.c=null;g.b=null;G[g.k].solve?G[g.k].solve(g):G[g.k].reveal(g)}
function solveChk(g){if(!g.so||candT||!canSolve(g)||g.so.k!==solveKey(g))return false;const on=voters();if(!on.length||!on.every(i=>g.so.v.includes(i)))return false;solveIt(g);return true}

// ---- Buzzern und Antworten (gemeinsam für mehrere Spiele) ----
// b: o=offen, w=wer antwortet, out=raus, c=Antwortuhr
let cand=[],candT=null,da1=new Set(),bkS=0,bkT=null;
function openBuzz(g){g.b={o:1,w:-1,out:[],c:null};cand=[]}
function giveTo(g,p){g.b={o:0,w:p,out:[],c:mk(30000)}}
function buzzAct(g,p,type,val){const b=g.b;
  if(type==='buzz'){
    if(!b.o||b.w>=0||b.out.includes(p)||g.r)return true;
    const lim=el(g.t);const t=clamp(+val||0,0,lim+50);cand.push([t,p]);da1.add(WER);
    if(!candT){da1=new Set([WER]);candT=setTimeout(buzzFix,LOCAL?0:2500,g,b);if(!LOCAL){b.q=[S.cid=S.cid+1,t];commit()}}
    if(!LOCAL)buzzAlle(g,b);return true}
  // Rückmeldung eines Handys: Bis zur fraglichen Zeit wurde dort nicht gedrückt
  if(type==='bk'){if(candT&&b.q&&val===b.q[0]){da1.add(WER);buzzAlle(g,b)}return true}
  if(b.w!==p)return ['say','pass'].includes(type);
  if(type==='say'){const t=String(val||'').slice(0,60).trim();if(t)answer(g,match(t,G[g.k].alts(g)),t);return true}
  if(type==='pass'){answer(g,false,'gepasst',true);return true}
  return false}
// Gerecht über jede Leitung: Jedes Handy misst die Reaktion selbst, ab dem Moment, in dem es die Frage zeigt. Drückt einer, wartet
// der Gastgeber, bis alle anderen Handys dieselbe Zeit hinter sich und sich gemeldet haben. Erst dann gewinnt die kleinste Zeit
function buzzAlle(g,b){if(candT&&range(PL()).every(i=>i===ME||da1.has(i)||!S.pl[i].on||unitOf(i)<0||b.out.includes(unitOf(i)))){clearTimeout(candT);buzzFix(g,b)}}
function buzzFix(g,b){candT=null;const l=cand;cand=[];delete b.q;if(!S?.g?.b||S.g.b!==b||b.w>=0||S.g.r||!l.length)return;
  const m=Math.min(...l.map(x=>x[0])),e=l.filter(x=>x[0]===m),[t,w]=e[rnd(e.length)];b.w=w;b.c=mk(20000);pauseC(g.t,t);snd.buzz();commit()}
function buzzMeld(){clearTimeout(bkT);const g=S?.g,b=g?.b;if(HOST||LOCAL||ME<0||!b?.q||b.w>=0||bkS===b.q[0]+S.code)return;const r=b.q[1]-el(g.t);if(r>0){bkT=setTimeout(buzzMeld,r+8);return}bkS=b.q[0]+S.code;send('bk',b.q[0])}
function answer(g,ok,txt,free){
  const b=g.b,p=b.w,[plus,minus]=G[g.k].worth(g);
  const m=free?0:minus;g.att.push([p,txt,ok?1:0,plus,m]);g.sc[p]+=ok?plus:-m;
  b.w=-1;b.c=null;ok?snd.ok():snd.no();
  if(ok)G[g.k].reveal(g);
  else{b.out.push(p);
    if(b.out.length>=N())G[g.k].reveal(g);
    else{if(!b.o){b.o=1;g.t=mk(G[g.k].again||10000)}else runC(g.t)}}
  commit()}

// ---- Takt des Gastgebers ----
setInterval(()=>{
  const now=Date.now(),gap=now-lastTick;lastTick=now;
  // Das Gerät war angehalten: Uhren nicht weiterlaufen lassen und erst hören, ob inzwischen jemand anders führt
  if(gap>2500&&S){frz||=now-gap;if(HOST&&!LOCAL&&S.pl.some((x,i)=>i!==ME&&x.on))hold=now+3000;Net.woke=now}
  watch();
  if(!HOST||!S){frz=0;return}if(hold>now)return;if(hq.length){const w=hq;hq=[];for(const x of w)send(...x)}if(frz){for(const k in T0)T0[k]+=now-frz;frz=0;sync();return commit()}
  if(S.wh&&!left(S.wh.c)){const k=S.wh.k;S.wh=null;if(!LOCAL&&DA()>=(G[k].min||2))raeum(fort);if(LOCAL||DA()>=(G[k].min||2)){S.ph='intro';S.g={k}}return commit()}
  if(zufTick())return;if(!S)return;
  // Wer lange weg ist, gilt als offline. Im Warteraum und im Hauptmenü macht er dann auch seinen Platz frei
  if(!LOCAL){let ch=false;S.pl.forEach((x,i)=>{if(x.on||i===ME){if(x.ab||x.w){delete x.ab;delete x.w;ch=true}return}x.ab||=now;if(!x.w&&(now-x.ab>WEG||Net.tsch===x.id)){x.w=1;ch=true}});
   if(!S.zuf&&(S.ph==='lobby'||S.ph==='hub')&&!S.wh&&raeum(i=>!S.pl[i].on&&!!S.pl[i].w))ch=true;if(ch)return commit()}
  if(S.ph!=='game'||!S.g)return;const g=S.g;
  if(!LOCAL&&solveChk(g))return commit();
  if(g.b&&g.b.w>=0){if(g.b.c&&due(g.b.c)&&!candT)answer(g,false,'keine Antwort');return}
  if(g.r){if(!left(g.r)){g.r=null;G[g.k].next(g);commit()}return}
  if(G[g.k].tick?.(g))commit();
},150);

// ---- Raum ----
let rejoinT;
// Jemand im Raum hat eine neuere Fassung: zwischen zwei Spielen einmal neu laden, danach geht es am selben Platz weiter
function frisch(peers){const n=Math.max(0,...peers.map(p=>p.self?0:+p.d?.v||0));if(!S||LOCAL||!(n>window.V)||(S.ph!=='lobby'&&S.ph!=='hub')||UI.po||UI.vor||store.sget('frisch')===String(n))return;
  store.sset('frisch',String(n));location.replace(location.pathname+'?n='+n+location.hash)}
function onPeers(peers){setTimeout(frisch,400,peers);
  if(HOST){
    if(peers.some(p=>!p.self&&p.d?.h&&p.d.s&&(p.d.t>HT||(p.d.t===HT&&p.d.id!==MYID&&p.d.id<MYID))))yieldTo();
  }
  if(HOST){
    let ch=false;const on={};
    for(const p of peers){const d=p.d;if(p.self||!d||!d.id||d.id===MYID)continue;if(!d.aw)on[d.id]=1;if(d.h)continue;
      let i=S.pl.findIndex(x=>x.id===d.id);
      const n=String(d.n||'Gast').slice(0,14);
      if(i<0){const off=S.pl.findIndex((x,j)=>j!==ME&&!x.on&&x.n===n);
        if(off>=0){S.pl[off].id=d.id;i=off;if(S.pl[i].pat>=DK&&!spOk(S.pl[i].pat,d.dk))S.pl[i].pat=0;ch=true}
        else if((S.ph==='lobby'||S.ph==='hub')&&PL()<(S.zuf?2:MAXP)){const used=S.pl.map(x=>x.c);S.pl.push({id:d.id,n,num:+d.num?clamp(+d.num,1,99):range(99).map(x=>x+1).find(x=>!S.pl.some(q=>q.num===x)),pat:+d.pat>=DK?spOk(+d.pat,d.dk)&&!S.pl.some(x=>x.pat===+d.pat)?+d.pat:0:patOk(d.pat)?d.pat:(+d.pat||0)%5,c:used.includes(+d.c)||!(d.c>=0&&d.c<COL.length)?range(COL.length).find(c=>!used.includes(c)):+d.c,on:1});S.tot.push(0);i=PL()-1;joinTeam(i);zurueck(i);ch=true;snd.pop()}
        else continue}
      const pl=S.pl[i];if(!pl.on&&!d.aw){pl.on=1;ch=true;sync()}
      if(!!pl.kl!==!!d.kl){pl.kl=d.kl?1:0;ch=true}
      if(S.ph==='lobby'){const nn=+d.num?clamp(+d.num,1,99):pl.num;if(pl.n!==n||pl.num!==nn){pl.n=n;pl.num=nn;ch=true}}
      if(Array.isArray(d.a))for(const x of d.a)if(Array.isArray(x)&&x[0]>(sq[d.id]||0)){sq[d.id]=x[0];if(ch){commit();ch=false}act(i,String(x[1]),x[2])}
    }
    S.pl.forEach((x,i)=>{if(i!==ME&&!!x.on!==!!on[x.id]){x.on=on[x.id]?1:0;ch=true;if(x.on)sync()}});
    if(ch)commit();
    return}
  const h=peers.filter(p=>p.d?.h&&p.d.s).sort((a,b)=>(b.d.t||0)-(a.d.t||0))[0];
  UI.lost=!h;
  if(h){const old=S;if(old&&h.d.t<(UI.ht||0))return;HD=h.d;UI.ht=HD.t;S=h.d.s;ME=S.pl.findIndex(x=>x.id===MYID);if(!old||JSON.stringify(old)!==JSON.stringify(S))sounds(old,S);else return}
  render();buzzMeld();
}
// Töne auf den Geräten der Mitspieler aus dem Zustandswechsel ableiten
function sounds(a,b){if(!a||a.ph!==b.ph){if(b.ph==='end')snd.ok();return}
  const x=a.g,y=b.g;if(!x||!y)return;
  if(y.b&&x.b&&x.b.w<0&&y.b.w>=0)snd.buzz();
  if(y.att&&x.att&&y.att.length>x.att.length)y.att.at(-1)[2]?snd.ok():snd.no();
  if(y.fx&&y.fx!==x.fx)snd[String(y.fx).split('.')[0]]?.()}
const fx=(g,n)=>{g.fx=n+'.'+(S.cid=S.cid+1);snd[n]?.()};
