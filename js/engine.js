// Spielleitung. S ist der komplette Spielstand; nur der Gastgeber ändert ihn.
let S=null,HOST=false,LOCAL=false,ME=-1;
const G={};                    // Spiele tragen sich hier ein
const COL=['#ee7b3c','#55a8ea','#5fc47d','#c986dd','#ea5559','#f0d24a','#3fc9c0','#f58ac0'];
const COLN=['Orange','Blau','Grün','Lila','Rot','Gelb','Türkis','Pink'];
const MAXP=8;
const store_me=store.get('me',{n:'',num:10,pat:0});
let MYID=store.sget('id')||(()=>{const i=Math.random().toString(36).slice(2,10);store.sset('id',i);return i})();

// Uhren: {i:Kennung,a:bereits gelaufen,r:läuft,d:Dauer}. Jedes Gerät misst ab dem Moment, in dem es die Uhr sieht.
const T0={};
const mk=(d,a=0)=>({i:S.cid=(S.cid||0)+1,a,r:1,d});
const el=c=>{if(!c)return 0;if(!c.r)return c.a;T0[c.i]??=performance.now();return c.a+performance.now()-T0[c.i]};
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
function speaker(u){const t=S.un?.[u],r=t&&G[S.g.k].rot;if(!r)return -1;const on=t.m.filter(i=>S.pl[i].on||LOCAL),m=on.length?on:t.m;return m[r(S.g)%m.length]}
const MU=()=>{const u=myU();return S.un&&u>=0&&G[S.g?.k]?.rot&&speaker(u)!==ME?-1:u};
const teamsFor=k=>G[k].solo||PL()<3?0:S.tn&&S.tn<PL()?S.tn:G[k].max&&PL()>G[k].max?2:0;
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
function units(k){const n=teamsFor(k);return n?groups(n).map(m=>{const c=S.pl[m[0]];return{m,n:'Team '+COLN[c.c],num:c.num,pat:c.pat,c:c.c,on:m.some(i=>S.pl[i].on)?1:0}}):null}
// Wer fängt an? Wer in diesem Spiel am längsten nicht angefangen hat, danach zählt der ganze Abend. Gelost wird nur beim ersten Mal
const firstP=k=>{const f=store.get('first',{n:0,g:{},a:{}}),key=i=>String(PT()[i].n).toLowerCase(),t=i=>[f.g[k]?.[key(i)]||0,f.a[key(i)]||0],i=shuffle(range(N())).sort((x,y)=>t(x)[0]-t(y)[0]||t(x)[1]-t(y)[1])[0];(f.g[k]??={})[key(i)]=f.a[key(i)]=++f.n;store.set('first',f);return i};
const nextP=(i,ok=()=>true)=>{for(let k=1;k<=N();k++){const j=(i+k)%N();if(ok(j))return j}return -1};

function newState(code){return{v:1,code,ph:'lobby',pl:[],tot:[],hist:[],cid:rnd(9e5),opt:{},g:null}}
let HT=0;  // Startzeit dieses Gastgebers: nach dem Aktualisieren zählt der neuere
function commit(){
  if(!HOST)return;
  const g0=S.g;if(g0&&g0.turn!=null&&g0.turn!==g0.lt){g0.tc=(g0.tc??-1)+1;g0.lt=g0.turn}
  S.un?.forEach(u=>u.on=u.m.some(i=>S.pl[i].on)?1:0);
  store.set('host',{t:Date.now(),S,sq,LOCAL});
  if(!LOCAL)Net.set({t:HT,s:JSON.parse(JSON.stringify(S))});
  render();
}

// ---- Aktionen ----
let sq={},outQ=[],outN=Date.now();
function send(type,val,p){
  if(HOST)return act(LOCAL?(p??ME):0,type,val);
  // schnelle Trikot- und Namensänderungen zu einer zusammenfassen, sonst verdrängen sie andere aus der Schlange
  const l=outQ.at(-1);if(type==='look'&&l?.[1]==='look'){val=range(5).map(i=>val[i]??l[2][i]??null);outQ=outQ.slice(0,-1)}
  outN=Math.max(outN+1,Date.now());outQ=[...outQ,[outN,type,val]].slice(-6);Net.set({a:outQ});
}
function act(p,type,val){
  if(!S||p<0||p>=Math.max(1,PL()))return;
  if(type==='chat')return LOCAL?undefined:say(p,val);
  const host=p===0||LOCAL;
  if(host&&type==='kick'&&(S.ph==='lobby'||(S.ph==='hub'&&PL()>2))&&val>0){S.pl.splice(val,1);S.tot.splice(val,1);leaveTeam();return commit()}
  if(LOCAL&&type==='addp'&&S.ph==='hub'&&PL()<MAXP){const i=PL();S.pl.push({id:'l'+Date.now(),n:'Spieler '+(i+1),num:[9,10,7,11,8,6,4,1][i],pat:i%5,c:range(COL.length).find(c=>!S.pl.some(x=>x.c===c)),on:1});S.tot.push(0);joinTeam(i);return commit()}
  if(type==='look'&&Array.isArray(val)){const c=val[0]==null?-1:+val[0],q=S.pl[p];if(c>=0&&c<COL.length&&!S.pl.some((x,i)=>i!==p&&x.c===c))q.c=c;if(val[1]!=null&&val[1]>=0&&val[1]<5)q.pat=+val[1];if(+val[1]===DK&&dkOk(val[4])&&!S.pl.some((x,i)=>i!==p&&x.pat===DK))q.pat=DK;if(val[2])q.num=clamp(+val[2]||q.num,1,99);if(val[3])q.n=String(val[3]).trim().slice(0,14)||q.n;
    S.un?.forEach(u=>{const k=S.pl[u.m[0]];u.n='Team '+COLN[k.c];u.c=k.c;u.num=k.num;u.pat=k.pat});return commit()}
  if(host&&type==='room'&&!LOCAL){S.ph='lobby';S.un=null;S.g=null;S.res=null;S.wh=null;return commit()}
  if(host&&type==='md'){S.md=val==='wheel'?'wheel':'free';return commit()}
  if(host&&S.ph!=='game'&&S.ph!=='end'){
    if(type==='ts'&&[1,2,3,4].includes(val)){S.ts=UI.ts=val;store.set('ts',val);newTeams();return commit()}
    if(type==='tm'){S.tm=UI.tm=val==='self'?'self':'auto';store.set('tm',S.tm);if(S.tm==='auto')newTeams();return commit()}
    if(type==='mix'&&S.tn&&S.tm!=='self'){newTeams();return commit()}}
  // Selbst einteilen: der Gastgeber jeden, alle anderen nur sich selbst
  if(type==='team'&&S.tn&&S.tm==='self'&&S.pl[val]&&(host||val===p)&&S.ph!=='game'&&S.ph!=='end'){const x=S.pl[val];if(S.pl.filter(q=>q.t===x.t).length>1)x.t=(x.t+1)%S.tn;return commit()}
  if(host&&type==='opt'){S.opt[val[0]]={...S.opt[val[0]],[val[1]]:val[2]};return commit()}
  if(host&&type==='hub'){S.ph='hub';S.un=null;S.g=null;S.res=null;S.wh=null;return commit()}
  if(host&&type==='lobby'){S.tt=null;S.ph='lobby';S.un=null;S.g=null;S.res=null;S.tot=S.pl.map(()=>0);S.hist=[];return commit()}
  if(host&&type==='wheel'&&!S.wh&&S.ph!=='game'){S.ph='hub';S.un=null;S.g=null;S.res=null;const all=Object.keys(G).filter(k=>PL()>=(G[k].min||2)),un=all.filter(k=>!S.hist.includes(k)&&k!==val);const po=un.length?un:all;S.wh={k:po[rnd(po.length)],c:mk(4200)};snd.pop();return commit()}
  if(host&&type==='pick'&&G[val]&&PL()>=(G[val].min||2)){S.ph='intro';S.un=null;S.g={k:val};S.wh=null;return commit()}
  if(host&&type==='begin'&&S.ph==='intro'){const k=S.g.k;S.ph='game';S.un=units(k);S.g={k,sc:PT().map(()=>0)};G[k].start(S.g,{...defaults(k),...S.opt[k]});return commit()}
  if(host&&type==='stop'&&S.ph==='game'){return finish(S.g)}
  if(S.ph==='game'&&S.g){const g=S.g;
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
function say(p,v){const t=String(v??'').replace(/\s+/g,' ').trim().slice(0,140),now=Date.now();if(!t||now-(chT[p]||0)<400)return;chT[p]=now;
  S.chn=(S.chn||0)+1;S.chat=[...(S.chat||[]),[S.chn,p,S.pl[p].n,S.pl[p].c,t]].slice(-8);commit()}
function defaults(k){const o={};for(const [id,,vals,d] of G[k].opts||[])o[id]=vals[d][0];return o}

function finish(g){
  const sc=G[g.k].final?G[g.k].final(g):g.sc;
  const add=sc.map(s=>N()-sc.filter(x=>x>s).length);
  add.forEach((a,i)=>(S.un?S.un[i].m:[i]).forEach(q=>S.tot[q]=(S.tot[q]||0)+a));
  // Teampunkte. Spielt jeder allein (Imposter), zählt der Schnitt der Mitglieder.
  if(S.tn&&(!S.un||S.un.length===S.tn)){let ta=add;if(!S.un){const av=groups(S.tn).map(m=>m.reduce((a,i)=>a+add[i],0)/m.length);ta=av.map(x=>S.tn-av.filter(y=>y>x+1e-9).length)}S.tt||=Array(S.tn).fill(0);ta.forEach((a,i)=>S.tt[i]+=a)}
  S.hist.push(g.k);S.res={k:g.k,sc,add};S.ph='end';S.g=null;snd.whistle();commit();
}

// ---- Auflösen: Alle im Raum müssen zustimmen, an einem Gerät genügt eine Bestätigung ----
const SOLVE=['ttt','liste','hl','quiz','blick','karussell','wer'];
const canSolve=g=>SOLVE.includes(g.k)&&g.ph==='q',solveKey=g=>[g.k,g.ri,g.li,g.i,g.cur].join('.');
const voters=()=>range(S.pl.length).filter(i=>S.pl[i].on);
function solveIt(g){g.so=null;g.c=null;g.b=null;G[g.k].solve?G[g.k].solve(g):G[g.k].reveal(g)}
function solveChk(g){if(!g.so||candT||!canSolve(g)||g.so.k!==solveKey(g))return false;const on=voters();if(!on.length||!on.every(i=>g.so.v.includes(i)))return false;solveIt(g);return true}

// ---- Buzzern und Antworten (gemeinsam für mehrere Spiele) ----
// b: o=offen, w=wer antwortet, out=raus, c=Antwortuhr
let cand=[],candT=null;
function openBuzz(g){g.b={o:1,w:-1,out:[],c:null};cand=[]}
function giveTo(g,p){g.b={o:0,w:p,out:[],c:mk(30000)}}
function buzzAct(g,p,type,val){const b=g.b;
  if(type==='buzz'){
    if(!b.o||b.w>=0||b.out.includes(p)||g.r)return true;
    const lim=el(g.t);cand.push([clamp(+val||0,0,lim+50),p]);
    if(!candT)candT=setTimeout(()=>{candT=null;if(!S?.g?.b||S.g.b!==b||b.w>=0||S.g.r)return;
      cand.sort((x,y)=>x[0]-y[0]);const [t,w]=cand[0];cand=[];b.w=w;b.c=mk(20000);pauseC(g.t,t);snd.buzz();commit()},LOCAL?0:Net.mode==="relay"?750:350);
    return true}
  if(b.w!==p)return ['say','pass'].includes(type);
  if(type==='say'){const t=String(val||'').slice(0,60).trim();if(t)answer(g,match(t,G[g.k].alts(g)),t);return true}
  if(type==='pass'){answer(g,false,'gepasst',true);return true}
  return false}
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
  if(!HOST||!S)return;
  if(S.wh&&!left(S.wh.c)){const k=S.wh.k;S.wh=null;S.ph='intro';S.g={k};return commit()}
  if(S.ph!=='game'||!S.g)return;const g=S.g;
  if(!LOCAL&&solveChk(g))return commit();
  if(g.b&&g.b.w>=0){if(g.b.c&&due(g.b.c)&&!candT)answer(g,false,'keine Antwort');return}
  if(g.r){if(!left(g.r)){g.r=null;G[g.k].next(g);commit()}return}
  if(G[g.k].tick?.(g))commit();
},150);

// ---- Raum ----
let rejoinT;
function onPeers(peers){
  if(HOST){
    let ch=false;const on={};
    for(const p of peers){const d=p.d;if(p.self||!d||!d.id||d.h)continue;on[d.id]=1;
      let i=S.pl.findIndex(x=>x.id===d.id);
      const n=String(d.n||'Gast').slice(0,14);
      if(i<0){const off=S.pl.findIndex((x,j)=>j&&!x.on&&x.n===n);
        if(off>0){S.pl[off].id=d.id;i=off;if(S.pl[i].pat===DK&&!dkOk(d.dk))S.pl[i].pat=0;ch=true}
        else if((S.ph==='lobby'||S.ph==='hub')&&PL()<MAXP){const used=S.pl.map(x=>x.c);S.pl.push({id:d.id,n,num:clamp(+d.num||10,1,99),pat:+d.pat===DK?dkOk(d.dk)&&!S.pl.some(x=>x.pat===DK)?DK:0:(+d.pat||0)%5,c:used.includes(+d.c)||!(d.c>=0&&d.c<COL.length)?range(COL.length).find(c=>!used.includes(c)):+d.c,on:1});S.tot.push(0);i=PL()-1;joinTeam(i);ch=true;snd.pop()}
        else continue}
      const pl=S.pl[i];if(!pl.on){pl.on=1;ch=true}
      if(S.ph==='lobby'){const nn=clamp(+d.num||10,1,99);if(pl.n!==n||pl.num!==nn){pl.n=n;pl.num=nn;ch=true}}
      if(Array.isArray(d.a))for(const x of d.a)if(Array.isArray(x)&&x[0]>(sq[d.id]||0)){sq[d.id]=x[0];if(ch){commit();ch=false}act(i,String(x[1]),x[2])}
    }
    S.pl.forEach((x,i)=>{if(i&&!!x.on!==!!on[x.id]){x.on=on[x.id]?1:0;ch=true}});
    if(ch)commit();
    return}
  const h=peers.filter(p=>p.d?.h&&p.d.s).sort((a,b)=>(b.d.t||0)-(a.d.t||0))[0];
  UI.lost=!h;
  if(h){const old=S;S=h.d.s;ME=S.pl.findIndex(x=>x.id===MYID);if(!old||JSON.stringify(old)!==JSON.stringify(S))sounds(old,S);else return}
  render();
}
// Töne auf den Geräten der Mitspieler aus dem Zustandswechsel ableiten
function sounds(a,b){if(!a||a.ph!==b.ph){if(b.ph==='end')snd.whistle();return}
  const x=a.g,y=b.g;if(!x||!y)return;
  if(y.b&&x.b&&x.b.w<0&&y.b.w>=0)snd.buzz();
  if(y.att&&x.att&&y.att.length>x.att.length)y.att.at(-1)[2]?snd.ok():snd.no();
  if(y.fx&&y.fx!==x.fx)snd[String(y.fx).split('.')[0]]?.()}
const fx=(g,n)=>{g.fx=n+'.'+(S.cid=S.cid+1);snd[n]?.()};
