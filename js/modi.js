// ===== Spielmodi im Draft-Bereich: Tages-Gegner, Überleben, Klau-Draft, Wochenregel, Boss und SBCs =====
// g.mo = Modus eines Drafts, leer ist der klassische Draft. Der Ablauf selbst steht in cup.js
const hashS=s=>[...s].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);
// Zufall mit festem Startwert: Alle Handys würfeln dann dasselbe
const fest=(s,f)=>{const o=Math.random;Math.random=seeded(hashS(s));try{return f()}finally{Math.random=o}};
const tagK=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
// Nummer der Woche, sie beginnt am Montag
const wocheN=(d=new Date())=>Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+3)/7),bisMo=(d=new Date())=>7-(d.getDay()+6)%7;
const nochT=n=>n<2?'endet heute':`noch ${n} Tage`;
// --- Wochenregeln: f = welche Karten erlaubt sind, sp = Sonderkarten ohne Bremse, k = Karten je Auswahl, fo = erlaubte Formationen ---
const SUEDA=new Set('br ar uy co cl ec py pe ve bo'.split(' ')),AFRI=new Set('sn ma ng eg ci gh cm dz ml tn gn bf ga tg cd za gm ao cv mz gw bj cg zm sl km mr'.split(' ')),norm0=p=>!p.ev&&!p.ik&&!p.he;
const stuermer=f=>FORM[11][f].f.filter(x=>/^(ST|MS|LF|RF)$/.test(x)).length;
const REGELN=[
 {n:'Nur Bundesliga',t:'Alle Karten kommen aus der Bundesliga und der 2. Bundesliga.',f:p=>p.lg==='de'||p.lg==='de2'},
 {n:'Nur Legenden',t:'Es kommen nur Icons und Heroes.',f:p=>p.ik||p.he,sp:1},
 {n:'Nur zwei Karten',t:'Statt fünf Karten siehst du jedes Mal nur zwei.',k:2},
 {n:'Nur Südamerika',t:'Alle Spieler kommen aus Südamerika.',f:p=>SUEDA.has(p.nat)},
 {n:'Volle Offensive',t:'Nur Formationen mit mindestens drei Spielern ganz vorn.',fo:f=>stuermer(f)>2},
 {n:'Nur Premier League',t:'Alle Karten kommen aus der Premier League.',f:p=>p.lg==='en'},
 {n:'Keine Stars',t:'Keine Karte ist besser als 82. Der Gegner hat auch keine.',f:p=>p.r<83},
 {n:'Nur Sonderkarten',t:'Jede Karte ist eine Event-Karte, ein Icon oder ein Hero.',f:p=>!norm0(p),sp:1},
 {n:'Nur Frauen',t:'Alle Karten kommen aus den Frauen-Ligen.',f:p=>p.w,w:1},
 {n:'Nur Afrika',t:'Alle Spieler kommen aus Afrika.',f:p=>AFRI.has(p.nat)},
 {n:'Nur Spanien und Italien',t:'Alle Karten kommen aus La Liga und der Serie A.',f:p=>p.lg==='es'||p.lg==='it'}];
const regelN=(w=wocheN())=>REGELN[((w%REGELN.length)+REGELN.length)%REGELN.length];
// --- Die Modi. l = Belohnung nach Siegen (0 bis 4) ---
const MODI={
 '':{n:'Klassisch',h:'Vier Spiele bis zum Titel',t:'Für jeden Platz ziehst du fünf Karten und behältst eine. Wer verliert, ist raus.',a:'#1f8f4d',b:'#0b3b22',i:'<path d="M8 4h12v7a6 6 0 0 1-12 0zM14 17v5M9 24h10"/><path d="M8 6H4c0 4 1 6 4 6M20 6h4c0 4-1 6-4 6"/>'},
 tag:{n:'Tages-Gegner',h:'Alle gegen dieselben vier',t:'Jeder bekommt heute dieselben vier Gegner, zieht aber sein eigenes Team. Du hast einen Versuch am Tag.',a:'#2c62f0',b:'#0c1c5a',i:'<rect x="4" y="6" width="20" height="18" rx="3"/><path d="M4 12h20M9 3v5M19 3v5M10 18l3 3 5-6"/>',l:[['silber'],['silber','silber'],['gold','gold'],['gold','premium'],['premium','premium','event']]},
 ueb:{n:'Überleben',h:'Wie weit kommst du?',t:'Jeder Gegner ist stärker als der davor. Nach jedem Sieg sicherst du deine Packs oder riskierst alles für das nächste.',a:'#d0342c',b:'#3f0b0d',i:'<path d="M14 24S4 18 4 11a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 13-10 13z"/><path d="M8 14h3l2-3 2 6 2-3h3"/>'},
 klau:{n:'Klau-Draft',h:'Gewinnen und zugreifen',t:'Du startest höchstens mit 84er-Karten. Nach jedem Sieg nimmst du dem Gegner einen Spieler weg.',a:'#7a3ff2',b:'#25105c',i:'<path d="M4 9h15l-4-4M24 19H9l4 4"/>',l:[['silber'],['silber','silber'],['gold','gold'],['gold','premium'],['premium','premium','spez']]},
 regel:{n:'Wochenregel',h:'',t:'',a:'#e0831a',b:'#4c2303',i:'<path d="M5 8h5l8 12h6M5 20h5l2.500-4M16 11l2-3h6M21 5l3 3-3 3M21 17l3 3-3 3"/>',l:[['silber'],['silber','silber'],['gold','gold'],['gold','premium'],['premium','premium','spez']]}};
// Überleben: was jeder weitere Sieg in den Topf legt
const TOPF=['silber','gold','gold','premium','gold','event','premium','spez','legende'],topfZu=k=>TOPF[k]||(k%2?'legende':'spez'),topf=w=>range(w).map(topfZu);
const rdN=g=>g.mo==='ueb'?`Runde ${g.rd+1}`:RUNDE[g.rd];
function modiLohn(g){const w=g.wn;return g.mo==='ueb'?g.si?topf(w):['silber']:[...(MODI[g.mo||''].l||DLOHN[g.st])[Math.min(4,w)]]}
// --- Gegner ---
// Tages-Gegner: feste Stärke auf dem Platz, für alle gleich
const TAGT=[88.3,89.9,91.5,93],TGC={};
const tagGegner=(d=tagK())=>TGC[d]||=fest('tag'+d,()=>{const bn=[];return (d==='2027-1-1'?[87.5,89,90.5,92]:TAGT).map(T=>{const b=G.cup.bau(T,bn);bn.push(b.c||b.n);return b})});
const MSTU={ueb:r=>-3.4+.85*r,klau:r=>[-2.9,-1.1,.7,1.7][r],regel:r=>[-1.9,-.5,.6,1.6][r]};
function modiOpp(g){const C=G.cup;if(g.mo==='tag'){C.setz(g,tagGegner(g.td)[g.rd]);return}
 let b=mass(C.str(g,0));
 // Klau-Draft: Maßstab bleibt dein Team vom Anfang, sonst würde Klauen nichts bringen
 if(g.mo==='klau')b=g.ba??=b;const T=b+MSTU[g.mo](g.rd),X=clamp(T,66,g.mo==='regel'&&REGELN[g.re].n==='Keine Stars'?85.5:96.5);g.hc=T>X?+(T-X).toFixed(1):0;
 const z=C.bau(X,g.bn||=[]);C.setz(g,z)}
// Klauen: auf die Bank, der schwächste Ersatz rückt in die Reserve oder fliegt raus
function klauRein(g,id){const q=g.sq[0],r=k=>q[k]?PLAYERS[q[k][0]].r:-1,tw=PLAYERS[id].pos[0]==='TW';let k=tw&&!q[11]?11:range(6).map(i=>12+i).sort((a,b)=>r(a)-r(b))[0];
 const alt=q[k];q[k]=[id,0];if(alt){const e=range(5).map(i=>18+i).sort((a,b)=>r(a)-r(b))[0];if(r(e)<PLAYERS[alt[0]].r)q[e]=alt}}
// --- Boss: die beste Elf aus allen Sonderkarten, die es gerade gibt. Er hat bis Montag 100 % Leben, drei Angriffe am Tag ---
// Jedes Tor und jeder gehaltene Schuss kostet ihn Leben, ein Sieg wirft ihn sofort um. Der Schaden bleibt die ganze Woche.
// BHC = so viel stärker als auf der Karte spielt er am Anfang. Angeschlagen verliert er das wieder
const BVERS=3,BHC=1,BTOR=10,BSCH=2,bossHc=lp=>lp>60?BHC:lp>30?.5:0,BL=['legende','spez','spez'];let BSC=null;
function bossElf(){const w=wocheN(),k=w+'.'+KARTE.length;if(BSC?.k===k)return BSC;
 const t=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),da=new Set(EVENTS.filter(e=>e.von<=t||e.id==='goat').map(e=>e.id)),A=KARTE.filter(p=>p.ev&&da.has(p.ev)&&!p.w);let best=null;
 const C=['4-3-3','4-2-3-1','4-3-3 Offensiv','4-4-2'].filter(f=>FORM[11][f]);
 for(const f of C){const F=FORM[11][f].f,nm=new Set(),q=[];let s=0;const ord=range(11).sort((a,b)=>A.filter(p=>p.r>89&&kann(p,F[a])).length-A.filter(p=>p.r>89&&kann(p,F[b])).length);
  for(const i of ord){const p=A.filter(p=>!nm.has(p.n)&&kann(p,F[i])).sort((a,b)=>effR(b,F[i])-effR(a,F[i])||b.r-a.r)[0];nm.add(p.n);q[i]=p.id;s+=effR(p,F[i])}
  if(!best||s>best.s)best={s,f,q,nm}}
 const R=A.filter(p=>!best.nm.has(p.n)).sort((a,b)=>b.r-a.r),B=[],nimm=p=>{best.nm.add(p.n);B.push(p.id)};nimm(R.find(p=>p.pos[0]==='TW'));for(const p of R)if(B.length<7&&!best.nm.has(p.n)&&p.pos[0]!=='TW')nimm(p);
 return BSC={k,f:best.f,q:[...best.q,...B]}}
function bossK(){const w=wocheN(),h=tagK();if(K.bo?.w!==w||'d' in K.bo)K.bo={w,s:0,h,n:0,lp:100};K.bo.lp??=K.bo.s?0:100;if(K.bo.h!==h){K.bo.h=h;K.bo.n=0}return K.bo}
const bossSt=()=>{const B=bossElf();return G.cup.str({n:11,hv:1,ob:1,fo:[B.f],sq:[B.q.map(x=>[x,0])],tr:[]},0)};
// Eigene Schüsse, die der Boss halten musste, bis zur Minute m
const bossSch=(L,m=999)=>L.filter(x=>x.save&&x.s===1&&x.m<=m).length;
// Nach dem Spiel: Schaden abziehen. Bei der Hälfte gibt es ein Pack, bei null die große Belohnung
function bossHau(g){const B=bossK(),G1=Object.assign(Object.create(g),{mi:0}),L=Object.create(Live);L.key=null;L.ready(G1);const t=g.er2[0],s=bossSch(L.n),v=B.lp;if(B.s)return;
 B.lp=g.win?0:Math.max(0,v-t*BTOR-s*BSCH);g.bs={v,n:B.lp,t,s};
 if(v>50&&B.lp<=50){gibPack(['spez']);melde('Boss angeschlagen','Ein Spezial-Pack für dich',1)}
 if(!B.lp){B.s=1;K.s.bo=(K.s.bo||0)+1;gibPack([...BL]);melde('Boss besiegt','Ein Legenden-Pack und zwei Spezial-Packs für dich',1)}saveK()}
const vLp=(v,von,id='')=>`<div class="lpb ${v<=30?'rot':''}" role="img" aria-label="Boss hat noch ${v} Prozent Leben"><span><b>Boss</b><strong ${id?'id="blz"':''}>${v} %</strong></span><div><i ${id?'id="bli"':''} style="--v:${v/100};--w:${(von??v)/100}"></i><u></u></div></div>`;
const vHau=g=>g.bs?`<div class="hau">${vLp(g.bs.n,g.bs.v)}<p>${g.win?'Sieg: Der Boss geht sofort zu Boden.':g.bs.v===g.bs.n?'Kein Treffer. Sein Leben bleibt gleich.':[g.bs.t?`${g.bs.t} ${g.bs.t===1?'Tor':'Tore'} −${g.bs.t*BTOR} %`:'',g.bs.s?`${g.bs.s} ${g.bs.s===1?'gehaltener Schuss':'gehaltene Schüsse'} −${g.bs.s*BSCH} %`:''].filter(Boolean).join(', ')}</p></div>`:'';
// ===== Anzeige =====
const mSvg=i=>`<svg viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`;
const wReihe=(l)=>`<ol class="kwg">${l.map(([i,n,p,x])=>`<li><i>${i}</i>${n}<span class="pks">${p.map(t=>vPack(t)).join('')}</span>${x||''}</li>`).join('')}</ol>`;
function tagText(){const t=K.td;return `Flutlicht, Tages-Gegner ${new Date().toLocaleDateString('de-DE',{day:'numeric',month:'numeric'})}: ${t.w} von 4 Siegen. ${t.e.map(([n,a,b,p])=>`${a}:${b}${p?` (${p[0]}:${p[1]} i. E.)`:''} gegen ${n}`).join(', ')}. Schaffst du mehr?`}
function vKDraft(){const r=store.get('krun',null),lc=['#5fe07a','#4fb4ff','#ff9f2e','#ff4f5e'],mo=r?r.g.mo||'':MODI[K.mo]?K.mo:'',M=MODI[mo],R=regelN(r?.g.rw),st=r?r.g.st:K.lv??1,ht=mo==='tag'&&!r&&K.td?.d===tagK();
 const wahl=r?'':`<div class="mol">${Object.entries(MODI).map(([k,m])=>`<button data-u="kmo" data-v="${k||'x'}" class="${k===mo?'on':''}" style="--a:${m.a};--b:${m.b}">${mSvg(m.i)}<b>${m.n}</b>${k==='tag'&&K.td?.d!==tagK()?'<em>Neu</em>':''}</button>`).join('')}</div>`;
 const lauf=r?`<p class="dst"><b>${rdN(r.g)}</b>${r.g.ph==='erg'?(r.g.win?'gewonnen':'gespielt'):r.g.ph==='build'||r.g.ph==='form'?'Team im Aufbau':r.g.ph==='sim'||r.g.ph==='brk'?'Spiel läuft':r.g.ph==='klau'?'Beute aussuchen':r.g.ph==='topf'?'Sichern oder weiter?':'steht an'}<span>${mo?M.n:STUFE[st][0]}</span></p><button class="btn gold wide" data-u="kweiter">${r.g.ph==='build'||r.g.ph==='form'?'Weiterbauen':`Weiter: ${rdN(r.g)}`}</button><button class="btn line wide" data-u="ask" data-v="${dAn(r)?'dend':'dweg'}">${dAn(r)?'Draft beenden':'Draft löschen'}</button>`:'';
 const stufen=mo||r?'':`<div class="lst">${STUFE.map((x,i)=>`<button data-u="klv" data-v="${i}" class="${K.lv===i?'on':''}" style="--lc:${lc[i]}"><i>${range(4).map(k=>`<u class="${k<=i?'v':''}"></u>`).join('')}</i>${x[0]}</button>`).join('')}</div>`;
 const start=r?lauf:ht?`<p class="dst"><b>${K.td.w} ${K.td.w===1?'Sieg':'Siege'}</b>${K.td.f?'Morgen kommen neue Gegner':'Dein Versuch für heute ist weg'}</p>${K.td.f?`<button class="btn gold wide" data-u="ktei">Ergebnis teilen</button>`:''}`:`${stufen}<button class="btn gold wide" data-u="kneu">Draft starten</button>`;
 let lohn;if(mo==='tag'){const G4=tagGegner(r?.g.td),e=r?r.g.old:ht?K.td.e:[];lohn=`<h3 class="zw">Die Gegner ${r&&r.g.td!==tagK()?'deines Drafts':'heute'}</h3>${wReihe(G4.map((b,i)=>[i+1,`<b class="geb">${b.c?crest(CLUB[b.c]):''}<span>${esc(b.c?CLUB[b.c]:b.n)}<small>Rating ${b.avg}${e[i]?` · ${e[i][1]}:${e[i][2]}`:''}</small></span></b>`,M.l[i+1]]))}`}
 else if(mo==='ueb')lohn=`<h3 class="zw">Das kommt in den Topf</h3>${wReihe(range(9).map(i=>[i+1,`<b>${PKS[topfZu(i)].n}</b>`,[topfZu(i)]]))}<p class="hint">Verlierst du, bleibt nur ein Silber-Pack.${K.s.u?` Dein Rekord: ${K.s.u} ${K.s.u===1?'Sieg':'Siege'}.`:''}</p>`;
 else lohn=`<h3 class="zw kwh" style="--lc:${mo?M.a:lc[st]}">Belohnung${mo?'':` auf <b>${STUFE[st][0]}</b>`}</h3>${wReihe(['1 Sieg','2 Siege','3 Siege','Alle 4 Siege'].map((n,i)=>[i+1,`<b>${n}</b>`,(M.l||DLOHN[st])[i+1]]))}`;
 return `${wahl}<div class="kds ${mo?'mok':''}" style="--a:${M.a};--b:${M.b}"><h1>${mo==='regel'?R.n:M.h}</h1><p>${mo==='regel'?`${R.t}${r?'':` Die Regel wechselt jeden Montag, ${nochT(bisMo())}.`}`:M.t}</p>${start}</div>
 ${lohn}<div>${K.dr.length?`<button class="kzl" data-u="kt" data-v="dr">Deine letzten Drafts<span>${K.dr.length}</span></button>`:''}<button class="kzl" data-u="kfr" aria-pressed="${K.fr!==0}">Frauen-Ligen dabei<i class="sw ${K.fr===0?'':'an'}"></i></button></div>`}
// Zwischenschritte im Draft
function vTopf(g){const w=g.wn,n=topfZu(w);return `<div class="ergb cut sieg"><small>${w} ${w===1?'Sieg':'Siege'} am Stück</small><h2>Sichern oder riskieren?</h2><h3>In deinem Topf</h3><div class="pks">${topf(w).map(x=>vPack(x)).join('')}</div><p class="tpf">Gewinnst du Runde ${w+1}, kommt ein ${PKS[n].n} dazu. Verlierst du, bleibt nur ein Silber-Pack.</p>${btn('Weiter riskieren','risiko',null,'gold wide')}${btn(`${w} ${w===1?'Pack':'Packs'} sichern`,'sichern',null,'line wide')}</div>`}
function vKlau(g){const im=new Set(g.sq[0].filter(Boolean).map(x=>PLAYERS[x[0]].n)),l=g.sq[1].filter(Boolean).map(x=>PLAYERS[x[0]]).filter(p=>p&&!im.has(p.n)).sort((a,b)=>b.r-a.r);
 return `<div class="bdt"><b>Greif zu</b><p>Nimm dir einen Spieler von ${pn(1)}. Er kommt auf deine Bank.</p></div><div class="kgr klg">${l.map(p=>`<button data-a="klau" data-v="${p.id}" data-k="kl${p.id}">${vKarte(p)}<span>${p.pos.slice(0,3).join(', ')}</span>${wknopf(p)}</button>`).join('')}</div>${btn('Keinen nehmen','klau',-1,'line wide')}`}
function vKBoss(){const B=bossK(),E=bossElf(),s=bossSt(),t=K.t[K.at||0],ok=teamVoll(t),w=ok&&teamWert(t),l=Math.max(0,BVERS-B.n);
 return `<div class="bos"><div class="bok"><small>Boss der Woche, ${nochT(bisMo())}</small><h1>${B.s?'Besiegt!':'Die beste Elf aller Sonderkarten'}</h1>${vLp(B.lp)}<p>${B.s?'Das schaffen nur wenige. Am Montag kommt der nächste Boss mit vollem Leben.':`Jedes Tor kostet ihn ${BTOR} %, jeder gehaltene Schuss ${BSCH} %. Der Schaden bleibt bis Montag. Ein Sieg wirft ihn sofort um.`}</p>${B.s?'':`<p class="bhc">${bossHc(B.lp)?`Er spielt gerade ${bossHc(B.lp)} ${bossHc(B.lp)===1?'Punkt':'Punkte'} stärker als auf seinen Karten. Ab ${B.lp>60?60:30} % Leben wird er schwächer.`:'Er ist angeschlagen und hat keinen Bonus mehr.'}</p>`}</div>
 ${ok?l>0||B.s?`<button class="btn gold wide" data-u="bos">${B.s?'Nochmal spielen':`Angreifen (heute noch ${l})`}</button>`:'<p class="hint">Für heute sind alle drei Angriffe weg. Morgen darfst du wieder ran.</p>':'<button class="btn gold wide" data-u="kt" data-v="team">Team aufstellen</button>'}${mini({f:E.f,q:E.q.map(x=>PLAYERS[x].key)})}
 <p class="bwt"><span>Boss<b>${s.avg}</b>Chemie ${s.ch}</span><span>${ok?esc(t.n):'Dein Team'}<b>${ok?w.avg:'–'}</b>${ok?`Chemie ${w.ch}`:'nicht komplett'}</span></p><div class="bol"><span class="pks">${BL.map(x=>vPack(x)).join('')}</span><p>${B.s?'Diese Woche schon geholt':'Wenn er bei 0 % ist'}</p></div>${B.s?'':`<div class="bol"><span class="pks">${vPack('spez')}</span><p>${B.lp>50?'Schon bei 50 % Leben':'Für die Hälfte schon geholt'}</p></div>`}</div>`}
// ===== SBCs: Karten abgeben, Packs bekommen =====
// k = Anzahl, f = gilt für jede Karte, sch = Schnitt mindestens, q = [[wie viele, Bedingung, Text], …], lae = aus so vielen Ländern
// z = wie oft je Tag (t) oder Woche (w). Liga, Land und die Spieler-Karte wechseln jeden Montag
const SLIG=[['de','Bundesliga'],['en','Premier League'],['es','La Liga'],['it','Serie A'],['fr','Ligue 1']],SLAND=['de','es','fr','gb-eng','it','br','nl','pt','ar'];
const ABWP=new Set(['LV','RV','ZIV','LAV','RAV']),MITP=new Set(['ZM','ZDM','ZOM','LM','RM']),STP=new Set(['ST','MS','LF','RF']),AUSP=new Set(['LF','RF','LM','RM','LV','RV','LAV','RAV']);
const NORD=new Set(['dk','se','no','fi','is']),ALPEN=new Set(['de','at','ch']),OSTEN=new Set(['hr','rs','si','ba','me','mk','pl','cz','sk','ua','hu','ro','bg','al','xk','ge','gr','tr']),ASIEN=new Set(['jp','kr','cn','au','ir','sa','uz','iq','qa','ae','us','ca','mx']);
const SBBU='MSBCADGKLR',sbName=p=>platt(p.n.split(' ').at(-1))[0]?.toUpperCase(),wert=(p,i)=>werte(p)[i],besT='Event-Karte, Icon oder Hero',besM='Event-Karten, Icons oder Heroes';
// Die wechselnden Aufgaben des Tages: je zwei leichte, mittlere und schwere, für alle dieselben. Jeden Tag rückt die Liste um zwei weiter,
// die Längen sind ungerade, deshalb kommt nichts an zwei Tagen hintereinander. d = Tag, wählt Liga, Land und Buchstabe
const SBT=[d=>{const B=SBBU[d%10];return [
 {id:'abw',n:'Abwehrkette',k:7,f:[[p=>ABWP.has(p.pos[0]),'Nur Verteidiger']],sch:74},
 {id:'bu',n:`Alles mit ${B}`,k:6,f:[[p=>sbName(p)===B,`Nachname beginnt mit ${B}`]]},
 {id:'sued',n:'Südamerika',k:7,f:[[p=>SUEDA.has(p.nat),'Nur Südamerikaner']]},
 {id:'halb',n:'Halb und halb',k:8,f:[],q:[[4,p=>p.r<75&&norm0(p),'Silber-Karten'],[4,p=>p.r>74,'Gold-Karten oder besser']]},
 {id:'mit',n:'Mittelfeldmotor',k:7,f:[[p=>MITP.has(p.pos[0]),'Nur Mittelfeldspieler']],sch:75},
 {id:'afr',n:'Afrika',k:6,f:[[p=>AFRI.has(p.nat),'Nur Afrikaner']]},
 {id:'tw',n:'Handschuhe voll',k:4,f:[[p=>p.pos[0]==='TW','Nur Torhüter']]},
 {id:'temp',n:'Vollgas',k:7,f:[[p=>p.pos[0]!=='TW'&&wert(p,0)>83,'Tempo mindestens 84']]},
 {id:'ost',n:'Ab in den Osten',k:6,f:[[p=>OSTEN.has(p.nat),'Nur aus Osteuropa, Türkei und Griechenland']]},
 {id:'aus',n:'Außenbahn',k:8,f:[[p=>AUSP.has(p.pos[0]),'Nur Außenspieler']],sch:74},
 {id:'asi',n:'Jetlag',k:5,f:[[p=>ASIEN.has(p.nat),'Nur aus Asien, Nordamerika oder Australien']]}].map(x=>({...x,l:['gold']}))},
d=>{const A=SLIG[d%5],B=SLIG[(d+1+d%4)%5],M=SLAND[d%9],N=SLAND[(d+1+d%8)%9];return [
 {id:'duell',n:'Liga-Duell',k:10,f:[],q:[[5,p=>p.lg===A[0],`aus: ${A[1]}`],[5,p=>p.lg===B[0],`aus: ${B[1]}`]],sch:77},
 {id:'pas',n:'Passmaschinen',k:8,f:[[p=>p.pos[0]!=='TW'&&wert(p,2)>79,'Passen mindestens 80']]},
 {id:'elf11',n:'Eine ganze Elf',k:11,f:[],q:[[1,p=>p.pos[0]==='TW','Torhüter'],[4,p=>ABWP.has(p.pos[0]),'Verteidiger'],[3,p=>MITP.has(p.pos[0]),'Mittelfeldspieler'],[3,p=>STP.has(p.pos[0]),'Angreifer']],sch:77},
 {id:'laender',n:'Länderspiel',k:8,f:[],q:[[4,p=>p.nat===M,`aus: ${NAT[M]}`],[4,p=>p.nat===N,`aus: ${NAT[N]}`]],sch:77},
 {id:'kra',n:'Kraftpakete',k:8,f:[[p=>p.pos[0]!=='TW'&&wert(p,5)>81,'Physis mindestens 82']]},
 {id:'fuenf',n:'Fünf Topligen',k:10,f:[],q:SLIG.map(x=>[2,p=>p.lg===x[0],`aus: ${x[1]}`]),sch:77},
 {id:'nord',n:'Nordlichter',k:7,f:[[p=>NORD.has(p.nat),'Nur Skandinavier, Finnen und Isländer']],sch:76},
 {id:'abwv',n:'Betonmauer',k:8,f:[[p=>p.pos[0]!=='TW'&&wert(p,4)>79,'Verteidigung mindestens 80']]},
 {id:'acht',n:'Zehn Länder',k:10,f:[],lae:10,sch:78},
 {id:'dri',n:'Straßenfußballer',k:8,f:[[p=>p.pos[0]!=='TW'&&wert(p,3)>81,'Dribbling mindestens 82']]},
 {id:'alp',n:'Alpengipfel',k:9,f:[[p=>ALPEN.has(p.nat),'Nur Deutsche, Österreicher und Schweizer']],sch:76}].map(x=>({...x,l:['premium']}))},
d=>{const A=SLIG[(d+2)%5],B=SLIG[(d+3+d%3)%5],L=[0,2,5].map(i=>SLAND[(d+i)%9]),sp=p=>!norm0(p);return [
 {id:'g1',n:'Goldene Elf',k:11,f:[],sch:82,l:['premium','premium']},
 {id:'sp1',n:'Einer sticht raus',k:9,f:[],sch:82,q:[[1,sp,besT]],l:['spez']},
 {id:'welt11',n:'Weltauswahl',k:11,f:[],sch:81,lae:11,l:['premium','premium']},
 {id:'drei86',n:'Zwei Stars',k:8,f:[],sch:83,q:[[2,p=>p.r>84,'Karten ab 85']],l:['spez','premium']},
 {id:'derby',n:'Topspiel',k:10,f:[],sch:81,q:[[5,p=>p.lg===A[0],`aus: ${A[1]}`],[5,p=>p.lg===B[0],`aus: ${B[1]}`]],l:['premium','premium']},
 {id:'leg2',n:'Legendentausch',k:8,f:[],sch:83,q:[[1,p=>p.ik||p.he,'Icon oder Hero']],l:['legende']},
 {id:'dreil',n:'Dreiländereck',k:9,f:[],sch:81,q:L.map(x=>[3,p=>p.nat===x,`aus: ${NAT[x]}`]),l:['premium','premium']},
 {id:'tore',n:'Torjäger',k:10,f:[[p=>p.pos[0]!=='TW'&&wert(p,1)>81,'Schießen mindestens 82']],sch:82,l:['premium','premium']},
 {id:'hint',n:'Hinten dicht',k:10,f:[],sch:82,q:[[2,p=>p.pos[0]==='TW','Torhüter'],[6,p=>ABWP.has(p.pos[0]),'Verteidiger']],l:['premium','premium']}]}];
const sbTag=(d=tagN())=>SBT.flatMap((F,i)=>{const l=F(d),n=l.length;return [l[2*d%n],l[(2*d+1)%n]].map(s=>({...s,id:'t_'+s.id,z:['t',1],tg:i+1}))});
const sbTagDa=()=>sbTag().filter(s=>sbN(s)).length;
const neuIn=()=>{const d=new Date(),m=1440-d.getHours()*60-d.getMinutes();return m>90?`${Math.round(m/60)} Stunden`:m===1?'einer Minute':`${m} Minuten`};
function sbcs(){const w=wocheN(),L=SLIG[w%5],N=SLAND[w%9],sp=p=>!norm0(p);return [...sbTag(),
 {id:'silb',n:'Silber zu Gold',z:['t',3],k:5,f:[[p=>p.r>64&&p.r<75&&norm0(p),'Nur Silber-Karten']],l:['gold']},
 {id:'gold',n:'Gold aufwerten',z:['t',2],k:6,f:[[p=>p.r>74&&norm0(p),'Nur Gold-Karten']],l:['premium']},
 {id:'liga'+L[0],n:L[1],z:['w',2],k:7,f:[[p=>p.lg===L[0],`Alle aus: ${L[1]}`]],sch:78,l:['premium','gold']},
 {id:'land'+N,n:NAT[N],z:['w',2],k:6,f:[[p=>p.nat===N,`Alle aus: ${NAT[N]}`]],sch:78,l:['premium','gold']},
 {id:'welt',n:'Weltreise',z:['w',1],k:8,f:[],sch:79,lae:8,l:['premium','premium']},
 {id:'top',n:'Starke Truppe',z:['w',1],k:8,f:[],sch:82,l:['event']},
 {id:'spez',n:'Sonderkarten tauschen',z:['w',1],k:7,f:[[p=>p.r>77,'Jede Karte ab 78']],q:[[2,sp,besM]],l:['spez','premium']},
 {id:'elf',n:'Weltklasse-Elf',z:['w',1],k:11,f:[],sch:84,q:[[1,sp,besT]],l:['legende','premium']},
 ...(s=>s?[{id:'sp'+s.id,n:short(s.n),z:['w',1],k:9,f:[],sch:83,q:[[1,sp,besT]],l:[],p:s}]:[])(spielerW(w)),
 ...(s=>s?[{id:'ik'+s.id,n:short(s.n),z:['w',1],k:11,f:[],sch:85,q:[[3,sp,besM]],l:[],p:s}]:[])(legendeW(w))]}
// Legende der Woche: ein Icon oder Hero von 87 bis 89, für alle dieselbe Karte
const legendeW=w=>{const l=KARTE.filter(p=>(p.ik||p.he)&&!p.ev&&!p.w&&p.r>86&&p.r<90);return l[hashS('le'+w)%l.length]};
// Spieler der Woche: eine Event-Karte von 86 bis 89, für alle dieselbe
function spielerW(w){const t=evNow().filter(e=>e.id!=='goat').flatMap(e=>e.ids).map(i=>PLAYERS[i]).filter(p=>p&&!p.w&&p.r>85&&p.r<90);const a=K.sw2?.w===w&&PLAYERS[KKEY[K.sw2.k]];if(a)return a;if(!t.length)return null;const p=t[hashS('sp'+w)%t.length];K.sw2={w,k:p.key};return p}
const sbKey=s=>s.z[0]==='t'?tagK():'w'+wocheN(),sbN=s=>{const x=K.sb?.[s.id];return x&&x[0]===sbKey(s)?x[1]:0};
// Wie viele Stück einer Karte frei sind: Was in einem gespeicherten Team steht, bleibt dort
const imTeam=()=>new Set(K.t.flatMap(t=>t.q).filter(Boolean)),sbFrei=()=>{const T=imTeam();return Object.keys(K.c).map(k=>({k,p:PLAYERS[KKEY[k]],c:K.c[k],t:T.has(k)})).filter(x=>x.p&&x.p.ev!=='goat'&&(x.c>1||!x.t))};
const sbMit=s=>x=>s.f.every(([f])=>f(x.p));
function sbPruef(s,l){const P=l.map(k=>PLAYERS[KKEY[k]]),m=P.length?P.reduce((a,p)=>a+p.r,0)/P.length:0,o=[[P.length===s.k,`${P.length} von ${s.k} Karten`]];
 for(const [f,t] of s.f)o.push([P.length>0&&P.every(f),t]);
 if(s.sch)o.push([m>=s.sch,`Schnitt mindestens ${s.sch}${P.length?`, jetzt ${komma(Math.floor(m*10+1e-6)/10)}`:''}`]);
 for(const [a,f,t] of s.q||[]){const n=P.filter(f).length;o.push([n>=a,`Mindestens ${a} ${t}${a>1?`, jetzt ${n}`:''}`])}
 if(s.lae){const n=new Set(P.map(p=>p.nat)).size;o.push([n>=s.lae,`${s.lae} verschiedene Länder, jetzt ${n}`])}return o}
// So günstig wie möglich füllen: gerechnet wird mit dem Marktwert (mWert), nicht mit dem Rating. Doppelte zählen etwas weniger, einzelne etwas mehr.
// Der Schnitt kostet: Mit einem Preis je Ratingpunkt (L) wird gesucht, welche Mischung am billigsten reicht, danach wird einzeln und paarweise getauscht
const sbKost=x=>mWert(x.p)*(x.c>1?.85:1.15)+(x.c>1?0:15);
function sbAuto(s){const Q=s.q||[],k=s.k,need=(s.sch||0)*k,gr={};for(const x of sbFrei().filter(sbMit(s))){const q=Q.map(q=>q[1](x.p)?1:0),g=q.join('')+x.p.r+(s.lae?x.p.nat:'');(gr[g]||=[]).push({k:x.k,n:x.p.n,na:x.p.nat,r:x.p.r,q,w:sbKost(x)})}
 // Von jeder Sorte reichen die billigsten
 const A=Object.values(gr).flatMap(l=>l.sort((a,b)=>a.w-b.w).slice(0,s.lae?3:k+2)),sum=(o,f)=>o.reduce((a,x)=>a+x[f],0);
 const greif=L=>{const B=[...A].sort((a,b)=>a.w-L*a.r-b.w+L*b.r),o=[],nm=new Set(),la=new Set(),nimm=(f,n)=>{for(const x of B){if(n()<=0||o.length>=k)break;if(!f(x)||nm.has(x.n)||s.lae&&la.has(x.na))continue;o.push(x);nm.add(x.n);la.add(x.na)}};Q.forEach(([n],i)=>nimm(x=>x.q[i],()=>n-sum(o.map(x=>({z:x.q[i]})),'z')));nimm(()=>1,()=>k-o.length);return o};
 const gut=o=>o.length===k&&sum(o,'r')>=need&&Q.every(([n],i)=>o.filter(x=>x.q[i]).length>=n);
 let o=greif(0),lo=0,hi=1;if(!gut(o)){while(hi<1e7&&!gut(greif(hi)))hi*=4;o=greif(hi);if(!gut(o))return o.map(x=>x.k);for(let i=0;i<24;i++){const m=(lo+hi)/2,t=greif(m);if(gut(t)){hi=m;if(sum(t,'w')<=sum(o,'w'))o=t}else lo=m}}
 // Nachbessern, bis kein Tausch mehr spart
 const passt=(o,i,x,j=-1)=>!o.some((y,z)=>z!==i&&z!==j&&(y.n===x.n||s.lae&&y.na===x.na)),C=[...A].sort((a,b)=>a.w-b.w);
 for(let n=0;n<40;n++){let b=0,T=null;const R=sum(o,'r')-need;
  for(let i=0;i<k;i++)for(const x of C){const d=o[i].w-x.w;if(d<=b)break;if(x.r-o[i].r+R<0||!passt(o,i,x))continue;const t=[...o];t[i]=x;if(gut(t)){b=d;T=t;break}}
  if(!T)for(let i=0;i<k;i++)for(const x of C){if(x.r<=o[i].r||x.w-o[i].w>sum(o,'w')||!passt(o,i,x))continue;const r=R+x.r-o[i].r,z=x.w-o[i].w;for(let j=0;j<k;j++)if(j!==i)for(const y of C){const d=o[j].w-y.w-z;if(d<=b)break;if(y.r-o[j].r+r<0||y.n===x.n||s.lae&&y.na===x.na||!passt(o,j,y,i)||!passt(o,i,x,j))continue;const t=[...o];t[i]=x;t[j]=y;if(gut(t)){b=d;T=t;break}}}
  if(!T)break;o=T}
 return o.map(x=>x.k)}
function vKSbc(){const S0=sbcs(),s=S0.find(x=>x.id===UI.sb);if(s)return vSbc(s);
 const zeile=s=>{const n=sbN(s),zu=n>=s.z[1];return `<button data-u="sb" data-v="${s.id}" class="${zu?'zu':''}"><span class="sbp">${s.p?karte(s.p,'s'):s.l.map(t=>vPack(t)).join('')}</span><span><b>${esc(s.n)}</b><small>${zu?s.tg?'Erledigt':s.z[0]==='t'?'Morgen wieder':'Montag wieder':sbKurz(s)}</small></span><em>${zu?'✓':`${s.z[1]-n}×`}</em></button>`},da=sbTagDa();
 return `<div class="sbh"><h1>Karten abgeben, Packs holen</h1><p>Was du abgibst, ist weg, bleibt aber in deiner Galerie. Karten aus deinen Teams sind geschützt.</p></div>
 <div class="sbt"><div><h2>Nur heute</h2><p>Sechs neue in ${neuIn()}</p></div><span>${vPack('premium')}</span><div class="sbf">${range(6).map(i=>`<i class="${i<da?'v':''}"></i>`).join('')}</div><p>${da<6?`Alle sechs geschafft: ein ${PKS.premium.n} extra. Du hast ${da}.`:'Alle sechs geschafft, das Extra-Pack liegt in deinem Klub.'}</p></div>
 <div class="sbl">${S0.filter(s=>s.tg).map(zeile).join('')}</div><h2 class="sbz">Jeden Tag</h2><div class="sbl">${S0.filter(s=>!s.tg&&s.z[0]==='t').map(zeile).join('')}</div><h2 class="sbz">Diese Woche</h2><div class="sbl">${S0.filter(s=>s.z[0]==='w').map(zeile).join('')}</div>`}
const sbKurz=s=>[`${s.k} Karten`,s.sch&&`Schnitt ${s.sch}`,(s.tg||!s.sch)&&s.f[0]?.[1].replace(/^(Nur|Jede)/,x=>x.toLowerCase()),...(s.q||[]).map(q=>q[2].startsWith('Event')?`${q[0]} Sonderkarte${q[0]>1?'n':''}`:`${q[0]} ${q[2].replace('aus: ','')}`),s.lae?`${s.lae} Länder`:''].filter(Boolean).join(', ');
function vSbc(s){const l=UI.sl||=[],o=sbPruef(s,l),ok=o.every(x=>x[0])&&sbN(s)<s.z[1];let w='';
 if(UI.sp1!=null){const nm=new Set(l.filter((_,i)=>i!==UI.sp1).map(k=>PLAYERS[KKEY[k]].n)),A=sbFrei().filter(x=>sbMit(s)(x)&&!nm.has(x.p.n)).sort((a,b)=>{const w=x=>s.sch?Math.abs(x.p.r-s.sch-.4):x.p.r;return (b.c>1)-(a.c>1)||w(a)-w(b)});
  w=`<div class="ov ofr"><div class="panel"><div class="ofh"><div><small>${esc(s.n)}</small><h2>Karte wählen</h2></div><button class="btn dark" data-u="sbz">Zu</button></div><div class="kgr">${l[UI.sp1]?`<button data-u="sbw" data-v="" class="sbx"><span class="pl">×</span><span>Platz leeren</span></button>`:''}${A.length?A.slice(0,UI.km||60).map(x=>`<button data-u="sbw" data-v="${esc(x.k)}" data-k="sw${x.p.id}">${vKarte(x.p)}<span class="${x.c>1?'g':''}">${x.c>1?`${x.c}× da`:'Einzige'}, Wert ${zt(mWert(x.p))}</span></button>`).join(''):'<p class="hint">Dafür hast du keine passende Karte. Öffne Packs oder spiel einen Draft.</p>'}</div>${A.length>(UI.km||60)?'<button class="btn line wide" data-u="kmehr">Mehr zeigen</button>':''}</div></div>`}
 return `<div class="sbd"><div class="sbk">${s.p?karte(s.p,'s'):`<span class="pks">${s.l.map(t=>vPack(t)).join('')}</span>`}<div><h1>${esc(s.n)}</h1><p>${s.p?`Du bekommst ${esc(s.p.n)}, ${s.p.pos[0]} ${s.p.r}.`:`Du bekommst: ${s.l.map(t=>PKS[t].n).join(' und ')}.`}</p></div></div>
 <ul class="sbo">${o.map(([a,t])=>`<li class="${a?'ok':''}">${esc(t)}</li>`).join('')}</ul><div class="sbg">${range(s.k).map(i=>{const p=l[i]&&PLAYERS[KKEY[l[i]]];return `<button data-u="sbi" data-v="${i}" aria-label="${p?esc(p.n):'Leerer Platz'}">${p?karte(p,'m'):'<span class="pl">+</span>'}</button>`}).join('')}</div>
 ${l.length?`<p class="mwe"><span>Wert deiner ${l.length} Karten</span>${muz(l.reduce((a,k)=>a+mWert(PLAYERS[KKEY[k]]),0))}</p>`:''}<div class="two"><button class="btn line" data-u="sba">Günstig füllen</button><button class="btn line" data-u="sbr" ${l.length?'':'disabled'}>Leeren</button></div><button class="btn gold wide" data-u="sbab" ${ok?'':'disabled'}>${UI.sbj?'Wirklich abgeben?':'Abgeben'}</button></div>${w}`}
Object.assign(KU,{
 kmo(v){K.mo=v==='x'?'':v;saveK()},
 kneu(){const mo=MODI[K.mo]?K.mo:'';if(mo==='tag'&&K.td?.d===tagK())return;store.set('krun',null);if(S)zumKlub();soloStart({m:'d',st:mo?2:K.lv,mo});if(mo==='tag'){K.td={d:tagK(),w:0,e:[],f:0};saveK()}},
 async ktei(){const t=tagText();try{if(navigator.share)await navigator.share({text:t,url:location.origin+location.pathname+'#neu'});else{await navigator.clipboard.writeText(t+' '+location.origin+location.pathname+'#neu');melde('Kopiert','Füg es einfach in euren Chat ein')}}catch{}},
 bos(){const B=bossK(),t=K.t[K.at||0];if(!teamVoll(t)||B.n>=BVERS&&!B.s)return;if(!B.s)B.n++;saveK();soloStart({m:'b',ti:K.at||0,f:t.f,tr:trI(t.tr),q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null),hc:bossHc(B.lp)})},
 sb(v){UI.sb=v;UI.sl=[];UI.sp1=null;UI.sbj=0;scrollTo(0,0)},sbi(v){UI.sp1=Math.min(+v,UI.sl.length);UI.km=0;UI.sbj=0},sbz(){UI.sp1=null},
 sbw(v){if(v)UI.sl[UI.sp1]=v;else UI.sl.splice(UI.sp1,1);UI.sp1=null;UI.sbj=0;snd.pop()},sbr(){UI.sl=[];UI.sbj=0},
 sba(){const s=sbcs().find(x=>x.id===UI.sb);UI.sl=sbAuto(s);UI.sbj=0;const o=sbPruef(s,UI.sl);if(!o.every(x=>x[0]))melde('Reicht noch nicht','Dir fehlen passende Karten');else snd.ok()},
 sbab(){const s=sbcs().find(x=>x.id===UI.sb),l=UI.sl;if(!s||sbN(s)>=s.z[1]||!sbPruef(s,l).every(x=>x[0]))return;
  // Jede Karte muss noch da sein und darf nicht in einem Team stecken
  const F=new Map(sbFrei().map(x=>[x.k,x]));if(l.some(k=>!F.has(k))||new Set(l).size<l.length){UI.sl=[];return}
  if(!UI.sbj){UI.sbj=1;return}UI.sbj=0;
  for(const k of l){if(--K.c[k]<1)kWeg(k)}(K.sb||={})[s.id]=[sbKey(s),sbN(s)+1];UI.sl=[];
  if(s.p){const neu=!kHat(s.p.key);K.c[s.p.key]=(K.c[s.p.key]||0)+1;if(neu)K.nu[s.p.key]=1;saveK();UI.sb=null;UI.po={t:'event',c:[{id:s.p.id,neu}],s:0,ein:1}}
  else{gibPack(s.l);melde('Geschafft',`${s.l.length===1?PKS[s.l[0]].n+' liegt':s.l.length+' Packs liegen'} für dich bereit`,1);if(sbN(s)>=s.z[1])UI.sb=null}
  if(s.tg&&sbTagDa()===6&&K.sbt!==tagK()){K.sbt=tagK();gibPack(['premium']);melde('Alle sechs geschafft',`Ein ${PKS.premium.n} extra`,1)}
  zaehl('sbc');albPruef();scrollTo(0,0)}});
