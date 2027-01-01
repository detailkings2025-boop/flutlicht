// ===== Draft-Bereich: Klub, Packs, Sammlung, Dream-Teams, Liga =====
// Alles liegt nur auf diesem Gerät im Browser-Speicher (fl_klub). Karten stehen dort mit ihrem festen Schlüssel.
NAT['gb-nir']='Nordirland';
const K=Object.assign({v:1,c:{},p:[],t:range(5).map(i=>({n:'Team '+(i+1),f:'4-3-3',q:Array(18).fill(null)})),li:null,dr:[],s:{d:0,w:0,k:0,b:0,l:0,t:0},lv:0,nu:{},on:[]},store.get('klub',null)||{p:['start','gold','gold','spez']});
const saveK=()=>store.set('klub',K);
const meine=()=>Object.keys(K.c).map(k=>PLAYERS[KKEY[k]]).filter(Boolean);
const teamVoll=t=>t.q.slice(0,11).every(x=>x&&KKEY[x]&&K.c[x]);
const teamG=t=>({n:11,hv:1,fo:[t.f],sq:[t.q.map(x=>x&&KKEY[x]!=null?[KKEY[x],0]:null)]});
const teamWert=t=>G.cup.str(teamG(t),0);
// --- Packs ---
// z = was drin ist: [von, bis, Anzahl] oder ein Sonderplatz. ev = laufendes Event, sp = irgendeine Event-Karte, le = Icon oder Hero
const PKS={
 start:{n:'Starter-Pack',s:'18 Karten, eine komplette Elf samt Bank',c:['#2b2620','#d4af37']},
 silber:{n:'Silber-Pack',s:'5 Karten von 65 bis 78',c:['#4b5158','#dfe5ea'],z:[[65,74,4],[74,78,1]]},
 gold:{n:'Gold-Pack',s:'5 Karten ab 75, eine ab 80',c:['#7a5a17','#f3dc93'],z:[[75,79,4],[80,89,1]],b:.04},
 premium:{n:'Premium-Gold-Pack',s:'6 Karten, zwei ab 83',c:['#a97e22','#fff0bd'],z:[[75,82,4],[83,91,2]],b:.16},
 spez:{n:'Spezial-Pack',s:'4 Karten, eine Event-Karte sicher',c:['#3b2b8f','#8fd0ff'],z:[[80,88,3],['sp']]},
 event:{n:'Event-Pack',s:'3 Karten, eine aus einem laufenden Event',c:['#7d1420','#ffb35c'],z:[[82,89,2],['ev']]},
 legende:{n:'Legenden-Pack',s:'3 Karten, ein Icon oder Hero sicher',c:['#8d7336','#fff6dc'],z:[[82,89,2],['le']]}};
const zieh=(l,w)=>{const s=l.map(w),t=s.reduce((a,b)=>a+b,0);let x=Math.random()*t;for(let i=0;i<l.length;i++)if((x-=s[i])<=0)return l[i];return l.at(-1)};
function packInhalt(t){const P=PKS[t],o=[],nm=new Set(),frei=p=>!nm.has(p.n),nimm=p=>{if(p){o.push(p);nm.add(p.n)}},now=evNow().map(e=>e.id),std=p=>!p.ev&&!p.ik&&!p.he;
 const sel=(a,b)=>{const l=KARTE.filter(p=>std(p)&&frei(p)&&p.r>=a&&p.r<=b);return l.length?zieh(l,p=>Math.exp(-(p.r-a)/2.6)):null},
  sp=a=>{let l=KARTE.filter(p=>p.ev&&frei(p)&&(a?now.includes(p.ev):1));if(!l.length)l=KARTE.filter(p=>p.ev&&frei(p));return zieh(l,p=>Math.exp(-(p.r-86)/2.4)*(now.includes(p.ev)?3:1))},
  le=()=>zieh(KARTE.filter(p=>!p.ev&&(p.ik||p.he)&&frei(p)),p=>Math.exp(-(p.r-80)/4)*(p.ik?1:1.3));
 if(t==='start'){for(const pos of ['TW','LV','ZIV','ZIV','RV','ZDM','ZM','ZM','LF','ST','RF','TW','ZIV','RV','LV','ZOM','ST','ZM']){const l=KARTE.filter(p=>std(p)&&frei(p)&&isMain(p,pos)&&p.r>=72&&p.r<=83);nimm(zieh(l,p=>Math.exp(-Math.abs(p.r-78)/3)))}return o}
 for(const [a,b,n] of P.z){if(a==='sp')nimm(sp(0));else if(a==='ev')nimm(sp(1));else if(a==='le')nimm(le());else for(let i=0;i<n;i++)nimm(Math.random()<(P.b||0)/n?(Math.random()<.5?sp(1):le()):sel(a,b))}
 return o}
const packOff=i=>{const t=K.p[i];if(!PKS[t])return;const c=packInhalt(t);K.p.splice(i,1);const neu=c.map(p=>{const x=!K.c[p.key];K.c[p.key]=(K.c[p.key]||0)+1;if(x)K.nu[p.key]=1;return x});saveK();
 const o=c.map((p,k)=>({id:p.id,neu:neu[k]})).sort((a,b)=>PLAYERS[b.id].r-PLAYERS[a.id].r);UI.po={t,c:o,s:0}};
const gibPack=l=>{K.p.push(...l);saveK()};
// Doppelte: fünf normale Doppelte gegen ein Premium-Pack
const doppelt=()=>Object.entries(K.c).flatMap(([k,n])=>{const p=PLAYERS[KKEY[k]];return p&&n>1&&!p.ev?Array(n-1).fill(p):[]}).sort((a,b)=>a.r-b.r);
function draftLohn(g){const w=g.wn,l=[['silber','gold','gold'],['gold','gold','gold'],['gold','gold','premium'],['premium','premium','spez'],['premium','spez','event','legende']][w].concat(g.st>=3?['premium']:g.st===2?['gold']:[]);
 const a=G.cup.str(g,0);K.s.d++;K.s.w+=w;if(w===4)K.s.k++;K.s.b=Math.max(K.s.b,a.all);K.dr.unshift({d:Date.now(),w,st:g.st,f:g.fo[0],avg:a.avg,ch:a.ch,q:g.sq[0].map(x=>x&&PLAYERS[x[0]]?.key||null)});K.dr=K.dr.slice(0,15);gibPack(l);return l}
// --- Liga ---
const LIGEN=['FCB','BVB','BAR','RMA','MCI','LIV','ARS','PSG','RBL','ACM','CHE','JUV'],LHC=[-9,-5,-1,2];
const EV={};
function elfVon(key){if(EV[key])return EV[key];const A=KARTE.filter(p=>!p.ev&&!p.leg&&p.cl.at(-1)===key),L=KARTE.filter(p=>!p.ev&&p.leg&&p.cl.includes(key));let best=null;
 for(const f of Object.keys(FORM[11])){const F=FORM[11][f].f,us=new Set(),q=[];let s=0;const ord=range(11).sort((a,b)=>A.filter(p=>kann(p,F[a])).length-A.filter(p=>kann(p,F[b])).length);
  for(const k of ord){let b=null;for(const p of A)if(!us.has(p.n)){const e=effR(p,F[k]);if(!b||e>b.e)b={p,e}}
   if(!b||b.e<72)for(const p of L)if(!us.has(p.n)){const e=effR(p,F[k])-6;if(!b||e>b.e)b={p,e}}
   us.add(b.p.n);q[k]=b.p.id;s+=b.e}
  if(!best||s>best.s)best={s,f,q,us}}
 const bk=[...A,...L].filter(p=>!best.us.has(p.n)),tw=bk.find(p=>p.pos[0]==='TW')||KARTE.find(p=>p.n!==PLAYERS[best.q[0]].n&&p.pos[0]==='TW'&&p.r<=80&&!p.ev),r=bk.filter(p=>p!==tw&&p.pos[0]!=='TW').slice(0,6);
 return EV[key]={f:best.f,q:[...best.q,tw.id,...r.map(p=>p.id)],s:best.s/11}}
function ligaNeu(lv){K.li={lv,d:0,c:shuffle(LIGEN).slice(0,7),tb:range(8).map(()=>[0,0,0,0]),r:[]};saveK()}
// Spielplan: jeder gegen jeden, Platz 0 bin ich
const plan=d=>{const r=range(7).map(i=>(i+d)%7+1),o=[[0,r[0]]];for(let i=1;i<4;i++)o.push([r[i],r[7-i]]);return o};
const pois=m=>{let L=Math.exp(-m),k=0,p=1;do{k++;p*=Math.random()}while(p>L);return Math.min(6,k-1)};
function ligaSpiel(er){const L=K.li;if(!L||L.d>6)return;const ta=(i,a,b)=>{const t=L.tb[i];t[1]++;t[2]+=a;t[3]+=b;t[0]+=a>b?3:a===b?1:0},e=[];
 plan(L.d).forEach(([a,b])=>{let x,y;if(!a){[x,y]=er}else{const d=(elfVon(L.c[a-1]).s-elfVon(L.c[b-1]).s)*.09;x=pois(1.5*Math.exp(d));y=pois(1.4*Math.exp(-d))}ta(a,x,y);ta(b,y,x);e.push([a,b,x,y])});L.r=e;L.d++;
 if(L.d===7){const pl=ligaTab().findIndex(x=>!x);const l=[['legende','event','premium'],['spez','premium'],['premium','premium'],['gold','gold','gold'],['gold','gold','gold'],['silber','gold'],['silber','gold'],['silber','gold']][pl].concat(L.lv>1&&pl<3?[L.lv===3?'legende':'spez']:[]);L.lo=l;L.pl=pl+1;K.s.l++;if(!pl)K.s.t++;gibPack(l)}saveK()}
const ligaTab=()=>range(8).sort((a,b)=>{const x=K.li.tb[a],y=K.li.tb[b];return y[0]-x[0]||(y[2]-y[3])-(x[2]-x[3])||y[2]-x[2]||a-b});
// --- Dream-Team: beste Elf aus der Sammlung, zuerst nach Stärke, dann Chemie nachgebessert ---
function besteElf(f){const F=FORM[11][f].f,M=meine(),q=Array(18).fill(null),us=new Set(),g={n:11,hv:0},ord=range(11).sort((a,b)=>M.filter(p=>kann(p,F[a])).length-M.filter(p=>kann(p,F[b])).length);
 const C=F.map(pos=>M.filter(p=>effR(p,pos)>=60&&(pos==='TW')===(p.pos[0]==='TW')).sort((a,b)=>effR(b,pos)-effR(a,pos)).slice(0,22));
 for(const k of ord){const p=C[k].find(p=>!us.has(p.n));if(p){q[k]=p.id;us.add(p.n)}}
 const w=l=>l.slice(0,11).reduce((a,x,k)=>a+(x==null?0:effR(PLAYERS[x],F[k])),0)+G.kader.chem(g,l.slice(0,11).map(x=>x??-1),F);let b=w(q);
 for(let z=0;z<3;z++)for(let k=0;k<11;k++)for(const p of C[k]){if(us.has(p.n)&&PLAYERS[q[k]]?.n!==p.n)continue;const o=q[k];if(o===p.id)continue;q[k]=p.id;const x=w(q);if(x>b){b=x;if(o!=null)us.delete(PLAYERS[o].n);us.add(p.n)}else q[k]=o}
 const R=M.filter(p=>!us.has(p.n)).sort((a,b)=>b.r-a.r),tw=R.find(p=>p.pos[0]==='TW');let k=11;if(tw){q[11]=tw.id;us.add(tw.n)}k=12;for(const p of R)if(k<18&&!us.has(p.n)&&p.pos[0]!=='TW'){q[k++]=p.id;us.add(p.n)}return q}
// --- Spiel starten und verlassen ---
function soloStart(o){begin('');LOCAL=true;ME=0;S.solo=1;S.pl=[{id:'ich',n:store_me.n.trim()||'Mein Team',num:store_me.num,pat:store_me.pat,c:store_me.c||0,on:1},{id:'bot',n:'Gegner',num:10,pat:1,c:((store_me.c||0)+3)%COL.length,on:1}];S.tot=[0,0];S.ph='game';S.g={k:'cup',sc:[0,0]};G.cup.start(S.g,o);UI.ds=null;here('L','');scrollTo(0,0);commit()}
function soloWeiter(){const r=store.get('krun',null);if(!r)return;store.set('krun',null);begin('');S=r;HOST=LOCAL=true;ME=0;UI.ds=null;here('L','');commit()}
function zumKlub(t){if(S?.solo&&S.g?.m==='d'&&S.g.ph!=='ende'&&S.g.fo[0])store.set('krun',S);HOST=false;store.set('host',null);S=null;LOCAL=false;ME=-1;UI.ds=null;UI.old=null;UI.menu=false;UI.home='klub';UI.kt=t||'heim';here('');setTimeout(()=>scrollTo(0,0))}
// Online gespielt? Dann gibt es am Ende auch ein Pack, einmal je Spiel
function onlineLohn(){if(!S||LOCAL||S.ph!=='end'||ME<0||!['draft','traum','kader'].includes(S.res?.k))return '';const id=[S.code,S.hist.length,S.res.k].join('.');let x=K.on.find(o=>o[0]===id);
 if(!x){const u=S.un?S.un.findIndex(t=>t.m.includes(ME)):ME,top=S.res.add[u]===Math.max(...S.res.add);x=[id,top?'premium':'gold'];K.on=[...K.on,x].slice(-30);gibPack([x[1]])}
 return `<div class="onl">${vPack(x[1])}<p>Ein ${PKS[x[1]].n} liegt in deinem Klub bereit.</p></div>`}

// ===== Anzeige =====
const KART={ik:'Icon',he:'Hero',go:'',si:'',br:''};
function vKarte(p,sub='',cls=''){const e=evOf(p),l=p.cl.at(-1);return `<span class="kt ${p.t} ${cls}" ${e?`style="--k1:${e.c1};--k2:${e.c2}"`:''}><span class="kh"><strong>${p.r}</strong><b>${p.pos[0]}</b></span>${face(p.n,'kf')}<em>${esc(short(p.n))}</em><span class="kr">${flag(p.nat)}${l&&!p.ik?crest(CLUB[l]):''}</span>${sub?`<small>${sub}</small>`:`<small>${e?e.n:KART[p.t]||''}</small>`}</span>`}
const vPack=(t,n)=>`<span class="pk p-${t}" style="--a:${PKS[t].c[0]};--b:${PKS[t].c[1]}">${LOGO_()}<b>${PKS[t].n}</b>${n>1?`<i>${n}×</i>`:''}</span>`;
const LOGO_=()=>LOGO.replaceAll('gd"','gp"').replaceAll('#gd','#gp');
const mini=(t)=>{const o=FORM[11][t.f];return `<div class="pitch mn">${o.f.map((pos,k)=>{const p=PLAYERS[KKEY[t.q[k]]];return `<span class="${p?'on':''}" style="left:${o.xy[k][0]}%;top:${o.xy[k][1]}%">${p?`${face(p.n,'xs')}<b>${esc(short(p.n))}</b>`:`<i>${pos}</i>`}</span>`}).join('')}</div>`};
const vArea=a=>`<div class="area"><button data-u="home" class="${a?'':'on'}"><b>Minispiele</b><span>Quiz, Auktion, TicTacToe und mehr</span></button><button data-u="klub" class="${a?'on':''}"><b>Draft und Klub</b><span>Packs, Dream-Team, Liga${K.p.length?` · ${K.p.length} Packs offen`:''}</span></button></div>`;
const KTAB=[['heim','Spielen'],['packs','Packs'],['team','Teams'],['samm','Sammlung']];
function vKlub(){const t=UI.kt||'heim',V={heim:vKHeim,packs:vKPacks,team:vKTeam,samm:vKSamm,liga:vKLiga,dr:vKDrafts}[t];
 return `<section class="klub k-${t}">${vArea(1)}<nav class="ktab">${KTAB.map(([k,n])=>`<button data-u="kt" data-v="${k}" class="${t===k||k==='heim'&&['liga','dr'].includes(t)?'on':''}">${n}${k==='packs'&&K.p.length?`<i>${K.p.length}</i>`:''}</button>`).join('')}</nav>${V()}${vPackAuf()}${vKGross()}</section>`}
function vKHeim(){const r=store.get('krun',null),L=K.li,ev=evNow(),s=K.s;
 return `<div class="kc hero"><small>Draft</small><h2>Vier Runden, vier Siege</h2><p>Zieh deine Elf aus je fünf Karten und spiel dich bis ins Finale.</p><div class="seg">${STUFE.map((x,i)=>`<button data-u="klv" data-v="${i}" class="${K.lv===i?'on':''}">${x[0]}</button>`).join('')}</div>${r?`<button class="btn gold wide" data-u="kweiter">Draft fortsetzen (${RUNDE[r.g.rd]})</button><button class="btn line wide" data-u="kneu">Neuen Draft beginnen</button>`:'<button class="btn gold wide" data-u="kneu">Draft beginnen</button>'}</div>
 <div class="kc"><small>Liga</small><h2>${L&&L.d<7?`Spieltag ${L.d+1} von 7`:'Acht Teams, eine Saison'}</h2><p>Mit deinem Dream-Team gegen Vereine wie Barcelona oder Liverpool.</p><button class="btn line wide" data-u="kt" data-v="liga">${L&&L.d<7?'Zur Tabelle':'Zur Liga'}</button></div>
 <div class="kc"><small>Online</small><h2>Gegen Freunde</h2><p>Öffnet einen Raum. Im Dream-Team-Duell bringt jeder sein Team mit, im Draft-Modus baut ihr live. Danach gibt es für alle ein Pack.</p><div class="two"><button class="btn line" data-u="konl" data-v="traum">Dream-Team-Duell</button><button class="btn line" data-u="konl" data-v="draft">Draft-Modus</button></div></div>
 ${ev.length?`<div class="kc"><small>Gerade in Packs und Drafts</small>${ev.map(e=>`<div class="evr" style="--k1:${e.c1};--k2:${e.c2}"><b>${e.n}</b><span>bis ${e.bis.slice(8)}.${e.bis.slice(5,7)}.</span></div>`).join('')}</div>`:''}
 <div class="kst"><div><b>${s.d}</b><span>Drafts</span></div><div><b>${s.w}</b><span>Siege</span></div><div><b>${s.k}</b><span>Komplettsiege</span></div><div><b>${s.t}</b><span>Meistertitel</span></div><div><b>${s.b}</b><span>Bester Draft</span></div></div>${K.dr.length?'<button class="btn dark wide" data-u="kt" data-v="dr">Gespeicherte Drafts ansehen</button>':''}`}
function vKPacks(){const c={};K.p.forEach((t,i)=>(c[t]||=[]).push(i));const d=doppelt().length;
 return `${K.p.length?`<div class="pkl">${Object.keys(PKS).filter(t=>c[t]).map(t=>`<button data-u="kauf" data-v="${c[t][0]}" data-k="p${t}">${vPack(t,c[t].length)}<span>${PKS[t].s}</span></button>`).join('')}</div>`:'<div class="kc"><h2>Keine Packs offen</h2><p>Neue gibt es für jeden Draft, jede Ligasaison und jede Online-Runde.</p><button class="btn gold wide" data-u="kneu">Draft beginnen</button></div>'}
 <div class="kc"><small>Doppelte eintauschen</small><h2>5 Doppelte = 1 Premium-Gold-Pack</h2><p>Du hast ${d} normale Doppelte. Es gehen immer die schwächsten weg, Event-Karten bleiben.</p><button class="btn line wide" data-u="ktau" ${d<5?'disabled':''}>Eintauschen</button></div>`}
function vPackAuf(){const o=UI.po;if(!o)return '';const b=PLAYERS[o.c[0].id],e=evOf(b),gr=b.ev||b.ik||b.r>=86;
 return `<div class="ov pov ${gr?'gr':''}" ${e?`style="--k1:${e.c1};--k2:${e.c2}"`:''}>${o.s===0?`<button class="pop" data-u="kpo" data-k="po0">${vPack(o.t)}<p>Tippen zum Öffnen</p></button>`:o.s===1?`<button class="pop rv" data-u="kpo" data-k="po1"><span class="ray"></span><span class="hint1">${flag(b.nat)}<b>${b.pos[0]}</b></span>${vKarte(b,'','big')}<p>${esc(b.n)}</p></button>`:`<div class="panel" data-stop data-k="po2"><h2>${PKS[o.t].n}</h2><div class="kgr">${o.c.map((x,i)=>`<span style="animation-delay:${i*.07}s">${vKarte(PLAYERS[x.id],x.neu?'NEU':'Doppelt')}</span>`).join('')}</div>${K.p.length?`<button class="btn gold wide" data-u="kauf" data-v="0">Nächstes Pack (${PKS[K.p[0]].n})</button>`:''}<button class="btn dark wide" data-u="kpox">Fertig</button></div>`}</div>`}
function vKTeam(){return `<p class="hint">Fünf Teams kannst du speichern. Mit dem markierten spielst du die Liga.</p>${K.t.map((t,i)=>{const v=teamVoll(t),w=teamWert(t);return `<div class="kc tmc ${(K.at||0)===i?'on':''}">${mini(t)}<div><label><input data-i="tn" data-n="${i}" id="tn${i}" maxlength="18" value="${esc(t.n)}" aria-label="Name von Team ${i+1}"></label><p>${t.f}</p>${v?`<p><strong>${w.avg}</strong> Rating · Chemie ${w.ch}</p>`:`<p>${t.q.slice(0,11).filter(Boolean).length} von 11 besetzt</p>`}<button class="btn ${v?'line':'gold'} wide" data-u="tedit" data-v="${i}">Bearbeiten</button>${v&&(K.at||0)!==i?`<button class="btn dark wide" data-u="takt" data-v="${i}">Auswählen</button>`:''}</div></div>`}).join('')}`}
const KFIL=[['alle','Alle'],['ev','Events'],['ik','Icons'],['he','Heroes'],['de','Bundesliga'],['es','La Liga'],['en','Premier League'],['it','Serie A'],['fr','Ligue 1']];
function vKSamm(){const f=UI.kf||'alle',all=KARTE.filter(p=>f==='alle'||p.t===f||!p.ev&&!p.leg&&LIGA[p.cl.at(-1)]===f).sort((a,b)=>!!K.c[b.key]-!!K.c[a.key]||b.r-a.r||a.id-b.id),ha=all.filter(p=>K.c[p.key]).length,l=(UI.kn?all.filter(p=>K.c[p.key]):all),n=UI.km||48;
 return `<div class="fml kfi">${KFIL.map(([k,t])=>`<button data-u="kf" data-v="${k}" class="${f===k?'on':''}">${t}</button>`).join('')}</div><div class="kpr"><b>${ha} / ${all.length}</b><div class="bar"><i style="transform:scaleX(${ha/Math.max(1,all.length)})"></i></div><button class="btn dark" data-u="knur">${UI.kn?'Alle zeigen':'Nur meine'}</button></div>
 <div class="kgr">${l.slice(0,n).map(p=>{const c=K.c[p.key];return `<button data-u="kg" data-v="${p.id}" data-k="k${p.id}" class="${c?'':'feh'}">${vKarte(p,c>1?`${c}× vorhanden`:'')}</button>`}).join('')}</div>${l.length?'':'<p class="hint">Hier hast du noch keine Karte.</p>'}${l.length>n?`<button class="btn line wide" data-u="kmehr">Mehr zeigen (${l.length-n})</button>`:''}`}
function vKGross(){const p=PLAYERS[UI.kg];if(!p?.key)return '';const c=K.c[p.key]||0;return `<div class="ov" data-u="kgx"><div class="panel kgp" data-stop>${vKarte(p,'','big'+(c?'':' feh'))}<h2>${esc(p.n)}</h2><p>${NAT[p.nat]} · ${p.cl.map(x=>CLUB[x]).join(', ')||'Andere Vereine'}</p><p class="ps">${sideList(p).map(([a,r],k)=>`<s class="${k?'':'h'}">${a} ${r}</s>`).join('')}</p><p class="tgs">${tags(p)}</p><p>${c?`${c}× in deinem Klub`:'Noch nicht gezogen'}</p><button class="btn dark wide" data-u="kgx">Schließen</button></div></div>`}
function vKLiga(){const L=K.li,t=K.t[K.at||0],ok=teamVoll(t),nm=i=>i?CLUB[L.c[i-1]]:store_me.n.trim()||'Mein Team',lg=i=>i?crest(CLUB[L.c[i-1]]):jersey(COL[store_me.c||0],store_me.num,store_me.pat);
 const neu=`<div class="kc"><small>Neue Saison</small><h2>Wie stark sollen die Gegner sein?</h2><div class="seg">${STUFE.map((x,i)=>`<button data-u="llv" data-v="${i}" class="${(UI.llv??0)===i?'on':''}">${x[0]}</button>`).join('')}</div><p>Sieben zufällige Topvereine, jeder gegen jeden. ${['Alle Gegner spielen 9 Punkte schwächer als auf dem Papier.','Alle Gegner spielen 5 Punkte schwächer als auf dem Papier.','Die Gegner spielen fast in voller Stärke. Dafür bessere Packs.','Die Gegner spielen über ihrer Stärke. Dafür die besten Packs.'][UI.llv??0]}</p><button class="btn gold wide" data-u="lneu">Saison starten</button></div>`;
 if(!L)return neu;const T=ligaTab(),e=L.d>6;
 return `${e?`<div class="kc hero"><small>Saison beendet</small><h2>${L.pl===1?'Meister!':`Platz ${L.pl}`}</h2><div class="pks">${L.lo.map(x=>vPack(x)).join('')}</div><button class="btn gold wide" data-u="kt" data-v="packs">Packs öffnen</button></div>`:`<div class="kc hero"><small>Spieltag ${L.d+1} von 7 · ${STUFE[L.lv][0]}</small><div class="lsp">${lg(0)}<b>gegen</b>${lg(plan(L.d)[0][1])}</div><h2>${nm(plan(L.d)[0][1])}</h2><p>${ok?`Du spielst mit ${esc(t.n)}, Rating ${teamWert(t).avg}, Chemie ${teamWert(t).ch}.`:'Stell zuerst ein komplettes Team auf.'}</p><button class="btn gold wide" data-u="${ok?'lsp':'kt'}" data-v="${ok?0:'team'}">${ok?'Zum Spiel':'Team aufstellen'}</button></div>`}
 <table class="tab"><thead><tr><th></th><th>Team</th><th>Sp.</th><th>Tore</th><th>Punkte</th></tr></thead><tbody>${T.map((i,k)=>`<tr class="${i?'':'me'}" style="--c:${i?'#4a3f28':COL[store_me.c||0]}"><td>${k+1}</td><td><span class="tl">${lg(i)}${esc(nm(i))}</span></td><td>${L.tb[i][1]}</td><td>${L.tb[i][2]}:${L.tb[i][3]}</td><td><b>${L.tb[i][0]}</b></td></tr>`).join('')}</tbody></table>${L.r.length?`<div class="res">${L.r.map(([a,b,x,y])=>`<span>${esc(nm(a))} <b>${x}:${y}</b> ${esc(nm(b))}</span>`).join('')}</div>`:''}${e?neu:''}`}
function vKDrafts(){return `<p class="hint">Hier stehen deine letzten 15 Drafts.</p>${K.dr.map(d=>`<div class="kc tmc">${mini(d)}<div><h2>${d.w===4?'Komplettsieg':`${d.w} ${d.w===1?'Sieg':'Siege'}`}</h2><p>${new Date(d.d).toLocaleDateString('de-DE')} · ${STUFE[d.st][0]}</p><p>${d.f}</p><p><strong>${d.avg}</strong> Rating · Chemie ${d.ch}</p></div></div>`).join('')}`}
const KU={
 klub(){UI.home='klub';UI.err='';scrollTo(0,0)},kt(v){UI.kt=v;UI.kg=null;UI.km=0;scrollTo(0,0)},kzu(v){zumKlub(v)},klv(v){K.lv=v;saveK()},llv(v){UI.llv=v},
 kneu(){store.set('krun',null);if(S)zumKlub();soloStart({m:'d',st:K.lv})},kweiter(){soloWeiter()},
 konl(v){UI.want=v;UI.home='start';scrollTo(0,0)},
 kauf(v){packOff(+v);snd.pop()},kpo(){const o=UI.po;if(!o||o.s>1)return;o.s++;o.s===1?(PLAYERS[o.c[0].id].r>=86?snd.goal():snd.ok()):snd.pop()},kpox(){UI.po=null},
 ktau(){const d=doppelt().slice(0,5);if(d.length<5)return;for(const p of d)K.c[p.key]--;gibPack(['premium']);snd.ok()},
 kf(v){UI.kf=v;UI.km=0},kmehr(){UI.km=(UI.km||48)+48},knur(){UI.kn=!UI.kn;UI.km=0},kg(v){UI.kg=v},kgx(){UI.kg=null},
 takt(v){K.at=v;saveK()},tedit(v){const t=K.t[v];soloStart({m:'t',ti:v,f:t.f,q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null)})},
 tsave(){const g=S.g;K.t[g.ti]={...K.t[g.ti],f:g.fo[0],q:g.sq[0].map(x=>x?PLAYERS[x[0]].key:null)};if(!teamVoll(K.t[K.at||0]))K.at=g.ti;saveK();snd.ok();zumKlub('team')},
 lneu(){ligaNeu(UI.llv??0)},lsp(){const t=K.t[K.at||0],L=K.li;if(!teamVoll(t)||!L||L.d>6)return;soloStart({m:'l',f:t.f,q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null),li:{c:L.c[plan(L.d)[0][1]-1],d:L.d,hc:LHC[L.lv]}})}};
