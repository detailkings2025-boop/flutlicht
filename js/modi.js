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
 tag:{n:'Tages-Gegner',h:'Alle gegen dieselben vier',t:'Jeder bekommt heute dieselben vier Gegner, zieht aber sein eigenes Team. Du hast einen Versuch am Tag.',a:'#2c62f0',b:'#0c1c5a',i:'<rect x="4" y="6" width="20" height="18" rx="3"/><path d="M4 12h20M9 3v5M19 3v5M10 18l3 3 5-6"/>',l:[['gold'],['gold','gold'],['gold','premium'],['premium','premium','event'],['premium','event','legende']]},
 ueb:{n:'Überleben',h:'Wie weit kommst du?',t:'Jeder Gegner ist stärker als der davor. Nach jedem Sieg sicherst du deine Packs oder riskierst alles für das nächste.',a:'#d0342c',b:'#3f0b0d',i:'<path d="M14 24S4 18 4 11a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 7-10 13-10 13z"/><path d="M8 14h3l2-3 2 6 2-3h3"/>'},
 klau:{n:'Klau-Draft',h:'Gewinnen und zugreifen',t:'Du startest höchstens mit 84er-Karten. Nach jedem Sieg nimmst du dem Gegner einen Spieler weg.',a:'#7a3ff2',b:'#25105c',i:'<path d="M4 9h15l-4-4M24 19H9l4 4"/>',l:[['gold'],['gold','gold'],['gold','premium'],['premium','premium','event'],['premium','spez','event','legende']]},
 regel:{n:'Wochenregel',h:'',t:'',a:'#e0831a',b:'#4c2303',i:'<path d="M5 8h5l8 12h6M5 20h5l2.500-4M16 11l2-3h6M21 5l3 3-3 3M21 17l3 3-3 3"/>',l:[['gold'],['gold','gold'],['gold','premium'],['premium','premium','event'],['premium','spez','event','legende']]}};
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
 const me=C.str(g,0);let b=me.f+(28-me.ch)/11;
 // Klau-Draft: Maßstab bleibt dein Team vom Anfang, sonst würde Klauen nichts bringen
 if(g.mo==='klau')b=g.ba??=b;const T=b+MSTU[g.mo](g.rd),X=clamp(T,66,g.mo==='regel'&&REGELN[g.re].n==='Keine Stars'?85.5:96.5);g.hc=T>X?+(T-X).toFixed(1):0;
 const z=C.bau(X,g.bn||=[]);C.setz(g,z)}
// Klauen: auf die Bank, der schwächste Ersatz rückt in die Reserve oder fliegt raus
function klauRein(g,id){const q=g.sq[0],r=k=>q[k]?PLAYERS[q[k][0]].r:-1,tw=PLAYERS[id].pos[0]==='TW';let k=tw&&!q[11]?11:range(6).map(i=>12+i).sort((a,b)=>r(a)-r(b))[0];
 const alt=q[k];q[k]=[id,0];if(alt){const e=range(5).map(i=>18+i).sort((a,b)=>r(a)-r(b))[0];if(r(e)<PLAYERS[alt[0]].r)q[e]=alt}}
// --- Boss: die beste Elf aus allen Sonderkarten, die es gerade gibt. Jeder Versuch und jedes Tor schwächt ihn bis Montag ---
const BVERS=5,BL=['spez','legende'];let BSC=null;
function bossElf(){const w=wocheN(),k=w+'.'+KARTE.length;if(BSC?.k===k)return BSC;
 const t=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),da=new Set(EVENTS.filter(e=>e.von<=t||e.id==='goat').map(e=>e.id)),A=KARTE.filter(p=>p.ev&&da.has(p.ev)&&!p.w);let best=null;
 const C=['4-3-3','4-2-3-1','4-3-3 Offensiv','4-4-2'].filter(f=>FORM[11][f]);
 for(const f of C){const F=FORM[11][f].f,nm=new Set(),q=[];let s=0;const ord=range(11).sort((a,b)=>A.filter(p=>p.r>89&&kann(p,F[a])).length-A.filter(p=>p.r>89&&kann(p,F[b])).length);
  for(const i of ord){const p=A.filter(p=>!nm.has(p.n)&&kann(p,F[i])).sort((a,b)=>effR(b,F[i])-effR(a,F[i])||b.r-a.r)[0];nm.add(p.n);q[i]=p.id;s+=effR(p,F[i])}
  if(!best||s>best.s)best={s,f,q,nm}}
 const R=A.filter(p=>!best.nm.has(p.n)).sort((a,b)=>b.r-a.r),B=[],nimm=p=>{best.nm.add(p.n);B.push(p.id)};nimm(R.find(p=>p.pos[0]==='TW'));for(const p of R)if(B.length<7&&!best.nm.has(p.n)&&p.pos[0]!=='TW')nimm(p);
 return BSC={k,f:best.f,q:[...best.q,...B]}}
function bossK(){const w=wocheN(),h=tagK();if(K.bo?.w!==w)K.bo={w,d:0,s:0,h,n:0};if(K.bo.h!==h){K.bo.h=h;K.bo.n=0}return K.bo}
// Fünf Fragen am Tag, jede richtige Antwort nimmt dem Boss einen Punkt. r = Ergebnisse, gilt sofort, auch wenn man die Seite verlässt
const BFR=5;
function bossF(){const B=bossK(),h=tagK();if(B.f?.h!==h){B.f={h,r:[]};UI.bq=null}if(B.f.v!==window.V||!B.f.q){B.f.v=window.V;B.f.q=duSet(BFR,2);saveK()}return B.f}
const bossFn=()=>{const B=bossK();return B.s?0:BFR-(B.f?.h===tagK()?B.f.r.length:0)};
function vKFrag(){const B=bossK(),f=bossF(),l=UI.bq,i=l?l.i:f.r.length,kr=Math.round((1-B.d/24)*100),pk=`<div class="bfp">${range(BFR).map(k=>`<i class="${f.r[k]===1?'ok':f.r[k]===0?'no':k===i?'on':''}">${f.r[k]===1?'✓':f.r[k]===0?'×':k+1}</i>`).join('')}</div>`,
  kb=`<div class="bok"><small>${kr<100?'So viel Kraft hat der Boss noch':'Der Boss hat noch volle Kraft'}</small><div class="bkr"><b>Kraft</b><div class="bar"><i style="transform:scaleX(${kr/100})"></i></div><b>${kr} %</b></div></div>`;
 if(i>=BFR||B.s&&!l){const n=f.r.filter(Boolean).length;return `<div class="bos"><h1 class="bfh">${n} von ${f.r.length} richtig</h1>${pk}${kb}<p class="hint">${n?`Der Boss ist heute um ${n} ${n===1?'Punkt':'Punkte'} schwächer geworden. `:''}Morgen gibt es fünf neue Fragen.</p><button class="btn gold wide" data-u="kt" data-v="boss">Zum Boss</button></div>`}
 const q=f.q[i],r=l?duR(q):-1;for(const x of [1,2])markSeen(DUM[q[0]]?'da':'fa',q[x]);
 const s=k=>{const p=PLAYERS[q[k+1]];return `<button class="due ${l?r===k?'ja':'nein':''} ${l?.a===k?'wa':''}" data-u="bfa" data-v="${k}" data-k="bf${i}.${k}" ${l?'disabled':''}>${face(p)}<b>${esc(p.n)}</b>${l?`<strong>${duW(q[0],duV(q[0],p.id))}</strong>`:''}</button>`};
 return `<div class="bos">${pk}<h2 class="duq">${duT(q[0]).startsWith('mehr')?'Wer hat ':'Wer ist '}${duT(q[0])}?</h2><div class="dup">${s(0)}<em>oder</em>${s(1)}</div>${l?`<p class="say"><b class="${l.a===r?'ok':'no'}">${l.a===r?'Richtig, der Boss wird schwächer':'Leider falsch'}</b></p><button class="btn gold wide" data-u="bfw">${i<BFR-1?'Nächste Frage':'Ergebnis'}</button>`:''}${kb}</div>`}
const bossSt=()=>{const B=bossElf();return G.cup.str({n:11,hv:1,fo:[B.f],sq:[B.q.map(x=>[x,0])],tr:[]},0)};
// Nach dem Spiel: Schaden zählen, beim Sieg gibt es einmal je Woche die große Belohnung
function bossEnde(g){const B=bossK(),a=g.er2[0],z=1+a;if(g.win&&!B.s){B.s=1;gibPack([...BL]);melde('Boss besiegt','Spezial-Pack und Legenden-Pack für dich',1)}else if(!B.s)B.d=Math.min(24,B.d+z);saveK()}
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
function vKBoss(){const B=bossK(),E=bossElf(),s=bossSt(),t=K.t[K.at||0],ok=teamVoll(t),w=ok&&teamWert(t),kr=Math.round((1-B.d/24)*100),l=BVERS-B.n;
 return `<div class="bos"><div class="bok"><small>Boss der Woche, ${nochT(bisMo())}</small><h1>${B.s?'Besiegt!':'Die beste Elf aller Sonderkarten'}</h1><p>${B.s?'Am Montag kommt er mit voller Kraft zurück.':'Jeder Versuch, jedes Tor und jede richtige Antwort macht ihn schwächer, bis Montag. Schlag ihn einmal, dann gehören die Packs dir.'}</p>${B.s?'':`<div class="bkr"><b>Kraft</b><div class="bar"><i style="transform:scaleX(${kr/100})"></i></div><b>${kr} %</b></div>`}</div>${B.s?'':bossFn()?`<button class="btn line wide" data-u="kt" data-v="bfr">${bossFn()<BFR?`Weiter schwächen, noch ${bossFn()} ${bossFn()===1?'Frage':'Fragen'}`:'Mit 5 Fragen schwächen'}</button>`:'<p class="hint">Die fünf Fragen für heute sind beantwortet.</p>'}${mini({f:E.f,q:E.q.map(x=>PLAYERS[x].key)})}
 <p class="bwt"><span>Boss<b>${s.avg}</b>Chemie ${s.ch}${B.d&&!B.s?`, ${B.d} Punkte schwächer`:''}</span><span>${ok?esc(t.n):'Dein Team'}<b>${ok?w.avg:'–'}</b>${ok?`Chemie ${w.ch}`:'nicht komplett'}</span></p><div class="bol"><span class="pks">${BL.map(x=>vPack(x)).join('')}</span><p>${B.s?'Diese Woche schon geholt':'Einmal je Woche'}</p></div>
 ${ok?l>0||B.s?`<button class="btn gold wide" data-u="bos">${B.s?'Nochmal spielen':`Angreifen, noch ${l} ${l===1?'Versuch':'Versuche'} heute`}</button>`:'<p class="hint">Heute hast du alle Versuche genutzt. Morgen geht es weiter.</p>':'<button class="btn gold wide" data-u="kt" data-v="team">Team aufstellen</button>'}</div>`}
// ===== SBCs: Karten abgeben, Packs bekommen =====
// n = Anzahl, f = gilt für jede Karte, sch = Schnitt mindestens, min = [wie viele, Bedingung, Text], lae = aus so vielen Ländern
// z = wie oft je Tag (t) oder Woche (w). Liga, Land und die Spieler-Karte wechseln jeden Montag
const SLIG=[['de','Bundesliga'],['en','Premier League'],['es','La Liga'],['it','Serie A'],['fr','Ligue 1']],SLAND=['de','es','fr','gb-eng','it','br','nl','pt','ar'];
function sbcs(){const w=wocheN(),L=SLIG[w%5],N=SLAND[w%9],sp=p=>!norm0(p);return [
 {id:'silb',n:'Silber zu Gold',z:['t',3],k:5,f:[[p=>p.r>64&&p.r<75&&norm0(p),'Nur Silber-Karten']],l:['gold']},
 {id:'gold',n:'Gold aufwerten',z:['t',2],k:6,f:[[p=>p.r>74&&norm0(p),'Nur Gold-Karten']],l:['premium']},
 {id:'liga'+L[0],n:L[1],z:['w',2],k:7,f:[[p=>p.lg===L[0],`Alle aus: ${L[1]}`]],sch:78,l:['premium','gold']},
 {id:'land'+N,n:NAT[N],z:['w',2],k:6,f:[[p=>p.nat===N,`Alle aus: ${NAT[N]}`]],sch:78,l:['premium','gold']},
 {id:'welt',n:'Weltreise',z:['w',1],k:8,f:[],sch:79,lae:8,l:['premium','premium']},
 {id:'top',n:'Starke Truppe',z:['w',1],k:8,f:[],sch:82,l:['event']},
 {id:'spez',n:'Sonderkarten tauschen',z:['w',1],k:7,f:[[p=>p.r>77,'Jede Karte ab 78']],min:[2,sp,'Event-Karten, Icons oder Heroes'],l:['spez','premium']},
 {id:'elf',n:'Weltklasse-Elf',z:['w',1],k:11,f:[],sch:84,min:[1,sp,'Event-Karte, Icon oder Hero'],l:['legende','premium']},
 ...(s=>s?[{id:'sp'+s.id,n:short(s.n),z:['w',1],k:9,f:[],sch:83,min:[1,sp,'Event-Karte, Icon oder Hero'],l:[],p:s}]:[])(spielerW(w))]}
// Spieler der Woche: eine Event-Karte von 86 bis 89, für alle dieselbe
function spielerW(w){const t=evNow().filter(e=>e.id!=='goat').flatMap(e=>e.ids).map(i=>PLAYERS[i]).filter(p=>p&&!p.w&&p.r>85&&p.r<90);const a=K.sw2?.w===w&&PLAYERS[KKEY[K.sw2.k]];if(a)return a;if(!t.length)return null;const p=t[hashS('sp'+w)%t.length];K.sw2={w,k:p.key};return p}
const sbKey=s=>s.z[0]==='t'?tagK():'w'+wocheN(),sbN=s=>{const x=K.sb?.[s.id];return x&&x[0]===sbKey(s)?x[1]:0};
// Wie viele Stück einer Karte frei sind: Was in einem gespeicherten Team steht, bleibt dort
const imTeam=()=>new Set(K.t.flatMap(t=>t.q).filter(Boolean)),sbFrei=()=>{const T=imTeam();return Object.keys(K.c).map(k=>({k,p:PLAYERS[KKEY[k]],c:K.c[k],t:T.has(k)})).filter(x=>x.p&&x.p.ev!=='goat'&&(x.c>1||!x.t))};
const sbMit=s=>x=>s.f.every(([f])=>f(x.p));
function sbPruef(s,l){const P=l.map(k=>PLAYERS[KKEY[k]]),m=P.length?P.reduce((a,p)=>a+p.r,0)/P.length:0,o=[[P.length===s.k,`${P.length} von ${s.k} Karten`]];
 for(const [f,t] of s.f)o.push([P.length>0&&P.every(f),t]);
 if(s.sch)o.push([m>=s.sch,`Schnitt mindestens ${s.sch}${P.length?`, jetzt ${komma(Math.floor(m*10+1e-6)/10)}`:''}`]);
 if(s.min){const n=P.filter(s.min[1]).length;o.push([n>=s.min[0],`Mindestens ${s.min[0]} ${s.min[2]}${s.min[0]>1?`, jetzt ${n}`:''}`])}
 if(s.lae){const n=new Set(P.map(p=>p.nat)).size;o.push([n>=s.lae,`${s.lae} verschiedene Länder, jetzt ${n}`])}return o}
// So günstig wie möglich füllen: Doppelte zuerst, dann die schwächsten, die den Schnitt noch schaffen
function sbAuto(s,l=[]){const A=sbFrei().filter(sbMit(s)),o=[],nm=new Set(),la=new Set(),preis=x=>x.p.r-(x.c>1?1.6:0)+(norm0(x.p)?0:6),nimm=x=>{o.push(x.k);nm.add(x.p.n);la.add(x.p.nat)},frei=x=>!nm.has(x.p.n)&&(!s.lae||!la.has(x.p.nat));
 if(s.min)for(const x of A.filter(x=>s.min[1](x.p)).sort((a,b)=>preis(a)-preis(b)))if(o.length<s.min[0]&&frei(x))nimm(x);
 while(o.length<s.k){const sum=o.reduce((a,k)=>a+PLAYERS[KKEY[k]].r,0),z=s.sch?(s.sch*s.k-sum)/(s.k-o.length):0,c=A.filter(frei);if(!c.length)break;const g=c.filter(x=>x.p.r>=z-.001).sort((a,b)=>preis(a)-preis(b))[0];nimm(g||c.sort((a,b)=>b.p.r-a.p.r)[0])}
 return o}
function vKSbc(){const S0=sbcs(),s=S0.find(x=>x.id===UI.sb);if(s)return vSbc(s);const A=sbFrei();
 return `<div class="sbh"><h1>Karten abgeben, Packs holen</h1><p>Was du abgibst, ist weg. Karten aus deinen Teams sind geschützt.</p></div><div class="sbl">${S0.map(s=>{const n=sbN(s),zu=n>=s.z[1],da=Math.min(s.k,new Set(A.filter(sbMit(s)).map(x=>x.p.n)).size);return `<button data-u="sb" data-v="${s.id}" class="${zu?'zu':''}"><span class="sbp">${s.p?karte(s.p,'s'):s.l.map(t=>vPack(t)).join('')}</span><span><b>${esc(s.n)}</b><small>${zu?s.z[0]==='t'?'Morgen wieder':'Montag wieder':sbKurz(s)}</small></span><em>${zu?'✓':`${s.z[1]-n}×`}</em></button>`}).join('')}</div>`}
const sbKurz=s=>[`${s.k} Karten`,s.sch?`Schnitt ${s.sch}`:s.f[0]?.[1].replace(/^(Nur|Jede)/,x=>x.toLowerCase()),s.min?`${s.min[0]} Sonderkarte${s.min[0]>1?'n':''}`:'',s.lae?`${s.lae} Länder`:''].filter(Boolean).join(', ');
function vSbc(s){const l=UI.sl||=[],o=sbPruef(s,l),ok=o.every(x=>x[0])&&sbN(s)<s.z[1];let w='';
 if(UI.sp1!=null){const nm=new Set(l.filter((_,i)=>i!==UI.sp1).map(k=>PLAYERS[KKEY[k]].n)),A=sbFrei().filter(x=>sbMit(s)(x)&&!nm.has(x.p.n)).sort((a,b)=>{const w=x=>s.sch?Math.abs(x.p.r-s.sch-.4):x.p.r;return (b.c>1)-(a.c>1)||w(a)-w(b)});
  w=`<div class="ov ofr"><div class="panel"><div class="ofh"><div><small>${esc(s.n)}</small><h2>Karte wählen</h2></div><button class="btn dark" data-u="sbz">Zu</button></div><div class="kgr">${l[UI.sp1]?`<button data-u="sbw" data-v="" class="sbx"><span class="pl">×</span><span>Platz leeren</span></button>`:''}${A.length?A.slice(0,UI.km||60).map(x=>`<button data-u="sbw" data-v="${esc(x.k)}" data-k="sw${x.p.id}">${vKarte(x.p)}<span class="${x.c>1?'g':''}">${x.c>1?`${x.c}× da`:'Einzige'}</span></button>`).join(''):'<p class="hint">Dafür hast du keine passende Karte. Öffne Packs oder spiel einen Draft.</p>'}</div>${A.length>(UI.km||60)?'<button class="btn line wide" data-u="kmehr">Mehr zeigen</button>':''}</div></div>`}
 return `<div class="sbd"><div class="sbk">${s.p?karte(s.p,'s'):`<span class="pks">${s.l.map(t=>vPack(t)).join('')}</span>`}<div><h1>${esc(s.n)}</h1><p>${s.p?`Du bekommst ${esc(s.p.n)}, ${s.p.pos[0]} ${s.p.r}.`:`Du bekommst: ${s.l.map(t=>PKS[t].n).join(' und ')}.`}</p></div></div>
 <ul class="sbo">${o.map(([a,t])=>`<li class="${a?'ok':''}">${esc(t)}</li>`).join('')}</ul><div class="sbg">${range(s.k).map(i=>{const p=l[i]&&PLAYERS[KKEY[l[i]]];return `<button data-u="sbi" data-v="${i}" aria-label="${p?esc(p.n):'Leerer Platz'}">${p?karte(p,'m'):'<span class="pl">+</span>'}</button>`}).join('')}</div>
 <div class="two"><button class="btn line" data-u="sba">Günstig füllen</button><button class="btn line" data-u="sbr" ${l.length?'':'disabled'}>Leeren</button></div><button class="btn gold wide" data-u="sbab" ${ok?'':'disabled'}>${UI.sbj?'Wirklich abgeben?':'Abgeben'}</button></div>${w}`}
Object.assign(KU,{
 kmo(v){K.mo=v==='x'?'':v;saveK()},
 kneu(){const mo=MODI[K.mo]?K.mo:'';if(mo==='tag'&&K.td?.d===tagK())return;store.set('krun',null);if(S)zumKlub();soloStart({m:'d',st:mo?2:K.lv,mo});if(mo==='tag'){K.td={d:tagK(),w:0,e:[],f:0};saveK()}},
 async ktei(){const t=tagText();try{if(navigator.share)await navigator.share({text:t,url:location.origin+location.pathname+'#neu'});else{await navigator.clipboard.writeText(t+' '+location.origin+location.pathname+'#neu');melde('Kopiert','Füg es einfach in euren Chat ein')}}catch{}},
 bfa(v){const B=bossK(),f=bossF(),i=f.r.length;if(UI.bq||i>=BFR||B.s)return;const ok=+v===duR(f.q[i]);f.r.push(ok?1:0);if(ok)B.d=Math.min(24,B.d+1);UI.bq={i,a:+v};saveK();ok?snd.ok():snd.pop()},
 bfw(){UI.bq=null},
 bos(){const B=bossK(),t=K.t[K.at||0];if(!teamVoll(t)||B.n>=BVERS&&!B.s)return;if(!B.s)B.n++;saveK();soloStart({m:'b',ti:K.at||0,f:t.f,tr:trI(t.tr),q:t.q.map(x=>x&&K.c[x]?KKEY[x]??null:null),hc:B.s||!B.d?0:-B.d})},
 sb(v){UI.sb=v;UI.sl=[];UI.sp1=null;UI.sbj=0;scrollTo(0,0)},sbi(v){UI.sp1=Math.min(+v,UI.sl.length);UI.km=0;UI.sbj=0},sbz(){UI.sp1=null},
 sbw(v){if(v)UI.sl[UI.sp1]=v;else UI.sl.splice(UI.sp1,1);UI.sp1=null;UI.sbj=0;snd.pop()},sbr(){UI.sl=[];UI.sbj=0},
 sba(){const s=sbcs().find(x=>x.id===UI.sb);UI.sl=sbAuto(s);UI.sbj=0;const o=sbPruef(s,UI.sl);if(!o.every(x=>x[0]))melde('Reicht noch nicht','Dir fehlen passende Karten');else snd.ok()},
 sbab(){const s=sbcs().find(x=>x.id===UI.sb),l=UI.sl;if(!s||sbN(s)>=s.z[1]||!sbPruef(s,l).every(x=>x[0]))return;
  // Jede Karte muss noch da sein und darf nicht in einem Team stecken
  const F=new Map(sbFrei().map(x=>[x.k,x]));if(l.some(k=>!F.has(k))||new Set(l).size<l.length){UI.sl=[];return}
  if(!UI.sbj){UI.sbj=1;return}UI.sbj=0;
  for(const k of l){if(--K.c[k]<1){delete K.c[k];delete K.nu[k]}}(K.sb||={})[s.id]=[sbKey(s),sbN(s)+1];UI.sl=[];
  if(s.p){const neu=!K.c[s.p.key];K.c[s.p.key]=(K.c[s.p.key]||0)+1;if(neu)K.nu[s.p.key]=1;saveK();UI.sb=null;UI.po={t:'event',c:[{id:s.p.id,neu}],s:0,ein:1}}
  else{gibPack(s.l);melde('Geschafft',`${s.l.length===1?PKS[s.l[0]].n+' liegt':s.l.length+' Packs liegen'} für dich bereit`,1);if(sbN(s)>=s.z[1])UI.sb=null}
  zaehl('sbc');albPruef();scrollTo(0,0)}});
