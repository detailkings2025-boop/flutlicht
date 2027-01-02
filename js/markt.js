// ===== Transfermarkt: Karten haben einen Wert, man stellt sie ein und das System kauft. Kaufen geht aus persönlichen, wechselnden Angeboten =====
// K.mk = {w: Fenster, o: {Position: [[Karte, Preis, verkauft], …]}, l: Wunschtreffer, s: Star der Woche}, K.ml = eingestellte Karten, K.wl = Wunschliste (3)
// Zahlen geändert? Mit werkzeug/aufstieg.js nachmessen, sonst wächst das Team wieder in einem Abend
const MW=[[65,20],[72,30],[75,50],[78,80],[79,130],[80,200],[81,350],[82,600],[83,1000],[84,1700],[85,3000],[86,5000],[87,8500],[88,15000],[89,26000],[90,45000],[91,80000],[92,130000],[93,200000],[94,280000],[95,380000],[96,520000],[99,700000]];
const MGEB=.05,MPL=5,MSTD=12,GWERT={TW:1200000,RF:1600000,ST:1500000};
const mRund=n=>{const s=n<1000?10:n<1e4?50:n<1e5?500:n<5e5?1000:5000;return Math.max(10,Math.round(n/s)*s)};
// Was eine Karte wert ist: Rating, Art, Position, Tempo und ein kleiner eigener Anteil, damit nicht alle 86er gleich viel kosten
const MWC={};function mWert(p){return MWC[p.key]??=p.ev==='goat'?GWERT[p.pos[0]]||1e6:(()=>{const g=(MW.find(s=>p.r<s[0])||MW.at(-1))[1],po=p.pos[0],t=po==='TW'?0:werte(p)[0];
 return Math.min(1e6,mRund(g*(p.ev?p.r>90?1.3:1.05:p.ik?1.25:p.he?1.1:1)*(po==='TW'?.75:/^(ST|MS|LF|RF)$/.test(po)?1.2:1)*(t>=92?1.2:t>=86?1.08:t&&t<60?.88:1)*(.9+hashS('mw'+p.key)%21/100)))})()}
// Preisspanne je Karte. Gefragte Karten dürfen höher eingestellt werden
const mSp=p=>{const w=mWert(p),h=w<5e3?1.25:w<5e4?1.35:1.5;return[mRund(w*.7),mRund(w*h)]};
// Klappt der Verkauf, und wann? Günstig geht in Minuten, am oberen Ende fast nie. [Chance, von Minuten, bis Minuten, Text]
const mAus=(p,q)=>{const w=mWert(p),r=q/w,o=(r-1)/(mSp(p)[1]/w-1);return r<=.86?[1,3,12,'Geht in ein paar Minuten weg']:r<=1.005?[1,30,120,'Geht in ein bis zwei Stunden weg']:o<=.45?[.7,120,600,'Kann dauern, klappt aber meistens']:o<=.8?[.35,180,700,'Nur mit etwas Glück']:[.1,240,710,'Sehr teuer, klappt fast nie']};
const mlFrei=()=>MPL-(K.ml||[]).length;
// Darf diese Karte verkauft werden? Nicht, wenn es die einzige ist und sie in einem Team steht
const mDarf=p=>{const n=K.c[p.key]||0;return n>1||n===1&&!imTeam().has(p.key)};
// Abrechnen: verkaufte Karten gutschreiben, abgelaufene warten auf den Spieler. Läuft beim Start und jede halbe Minute
function mlPruef(){if(!K.ml?.length)return;const t=Date.now(),l=[];let m=0;K.ml=K.ml.filter(x=>{if(x.t&&x.t<=t){const g=Math.round(x.q*(1-MGEB));m+=g;l.push(PLAYERS[KKEY[x.k]]?.n||'Karte');K.zz.markt=(K.zz.markt||0)+1;return false}return true});
 if(!l.length)return;plusMu(m);snd.muenz?.();melde(l.length>1?`${l.length} Karten verkauft`:`${l[0]} ist verkauft`,`+${zt(m)} Münzen`,m>=5e4);if(UI.home==='klub'&&!S)render()}
setInterval(()=>{if(!S)mlPruef()},30000);setTimeout(mlPruef,1500);
// --- Angebote ---
// Was der Markt verlangt. Bei einfachen Karten liegt der Preis deutlich über dem, was man selbst bekommt, bei Stars nah am Wert. Sonst kauft man sich am ersten Abend ein 85er-Team
const mKauf=(p,f=1)=>{const w=mWert(p);return mRund(w*(1+2.6*Math.exp(-w/9000))*f)};
const mFen=()=>{const d=new Date();return Math.floor((Date.now()-d.getTimezoneOffset()*6e4)/(MSTD*36e5))},mRest=()=>{const d=new Date(),x=(mFen()+1)*MSTD*36e5-(Date.now()-d.getTimezoneOffset()*6e4),h=Math.ceil(x/36e5);return h>1?`in ${h} Stunden`:'in einer Stunde'};
const mPos=()=>[...new Set(FORM[11][(K.t[K.at||0]||{}).f||'4-3-3'].f)];
// Der schwächste eigene Mann auf einer Position im aktuellen Team
const mBasis=pos=>{const t=K.t[K.at||0],F=FORM[11][t.f].f;let b=null;F.forEach((x,k)=>{if(x!==pos)return;const p=PLAYERS[KKEY[t.q[k]]],r=p?effR(p,pos):0;if(!b||r<b.r)b={r,p}});return b?.r?b:{r:73,p:null}};
const mSchwach=()=>{const P=mPos();return P.map(x=>[x,mBasis(x).r]).sort((a,b)=>a[1]-b[1])[0][0]};
function mWahl(pos,a,b,nm,f){const T=new Set(evNow().map(e=>e.id)),l=KARTE.filter(p=>isMain(p,pos)&&p.ev!=='goat'&&p.r>=a&&p.r<=b&&!K.c[p.key]&&!nm.has(p.n)&&(p.ev||p.ik||p.he||p.lg)&&(!p.w||K.fr!==0)&&(!f||f(p)));if(!l.length)return null;
 const so=Math.random()<(b>=85?.5:.2),g=l.filter(p=>so===!norm0(p)),L=g.length?g:l;return zieh(L,p=>Math.exp(-(p.r-a)/3)*(p.ev&&!T.has(p.ev)?.25:1)*(p.w?.5:1)*(p.r>94?.1:p.r>92?.25:p.r>90?.6:1))}
function mBau(pos){const r=mBasis(pos).r,nm=new Set(),o=[],t=K.t[K.at||0],z={};for(const k of t.q.slice(0,11)){const p=PLAYERS[KKEY[k]];if(p?.cl?.length)z['c'+p.cl.at(-1)]=(z['c'+p.cl.at(-1)]||0)+1.5;if(p){z['n'+p.nat]=(z['n'+p.nat]||0)+1;if(p.lg)z['l'+p.lg]=(z['l'+p.lg]||0)+.6}}
 const top=Object.keys(z).sort((a,b)=>z[b]-z[a]).slice(0,3),pas=p=>top.includes('c'+p.cl?.at(-1))||top.includes('n'+p.nat)||top.includes('l'+p.lg);
 for(const [a,b,f] of [[1,2],[1,3],[2,4],[4,7],[0,4,pas]]){const p=mWahl(pos,r+a,r+b,nm,f)||mWahl(pos,r+1,r+4,nm)||mWahl(pos,r-1,r+1,nm);if(p){nm.add(p.n);o.push([p.key,mKauf(p,1.02+Math.random()*.2),0])}}
 return o.sort((a,b)=>PLAYERS[KKEY[a[0]]].r-PLAYERS[KKEY[b[0]]].r)}
// Jeder Klub hat seinen eigenen Star der Woche. The GOATs sind nur ganz selten dabei
function mStar(){const w=wocheN();if(K.ms?.w===w&&KKEY[K.ms.k]!=null)return K.ms;const g=Math.random()<.02,l=KARTE.filter(p=>!K.c[p.key]&&(g?p.ev==='goat':p.r>90&&p.ev!=='goat'&&!norm0(p)&&(!p.w||K.fr!==0)&&K.ms?.k!==p.key));if(!l.length)return null;const p=zieh(l,p=>p.r>95?.35:p.r>93?.6:1);K.ms={w,k:p.key,q:mKauf(p,1.1),v:0};saveK();return K.ms}
function markt(){const w=mFen();if(K.mk?.w!==w){K.mk={w,o:{},l:[]};for(const k of K.wl||[]){const p=PLAYERS[KKEY[k]];if(p&&!K.c[k]&&Math.random()<(p.r<86?.25:p.r<90?.15:p.r<93?.07:.03))K.mk.l.push([k,mKauf(p,1.1),0])}if(K.mk.l.length)toastK('Jemand von deiner Wunschliste ist da');saveK()}return K.mk}
function mOff(pos){const m=markt();if(!m.o[pos]){m.o[pos]=mBau(pos);saveK()}return m.o[pos]}
// Steht diese Karte gerade zum Verkauf?
function mAng(key){if(K.ms?.w===wocheN()&&K.ms.k===key&&!K.ms.v)return{q:K.ms.q,ok(){K.ms.v=1}};const m=K.mk;if(m?.w!==mFen())return null;for(const l of [m.l,...Object.values(m.o)])for(const x of l)if(x[0]===key&&!x[2])return{q:x[1],ok(){x[2]=1}};return null}
// --- Anzeige ---
const mKn=(x,pos)=>{const p=PLAYERS[KKEY[x[0]]];if(!p)return '';const d=pos?effR(p,pos)-mBasis(pos).r:0;return `<button data-u="kg" data-v="${p.id}" data-k="mo${p.id}" class="${x[2]?'weg':K.mu<x[1]?'zu':''}" ${x[2]?'disabled':''}>${vKarte(p)}${pos?`<em class="${d>0?'g':''}">${d>0?'+'+d:d||'±0'}</em>`:''}${x[2]?'<i class="trp">Gekauft</i>':muz(x[1])}</button>`};
function vKMarkt(){const v=UI.mt==='v',n=(K.ml||[]).length;return `<div class="seg mse" role="group" aria-label="Kaufen oder verkaufen"><button data-u="mtab" data-v="k" class="${v?'':'on'}" aria-pressed="${!v}">Kaufen</button><button data-u="mtab" data-v="v" class="${v?'on':''}" aria-pressed="${v}">Verkaufen${n?` ${n}/${MPL}`:''}</button></div>${v?vMVerk():vMKauf()}`}
function vMKauf(){const P=mPos(),s=mSchwach(),pos=P.includes(UI.mp)?UI.mp:s,b=mBasis(pos),st=mStar(),sp=st&&PLAYERS[KKEY[st.k]],m=markt(),l=mOff(pos);
 return `${sp?`<button class="mst1 ${st.v?'weg':''}" data-u="kg" data-v="${sp.id}" ${st.v?'disabled':''} style="${kvar(sp)}">${karte(sp,'s')}<span><small>Dein Star der Woche</small><b>${esc(sp.n)}</b><i>${st.v?'Gehört jetzt dir':'Nur bis Sonntag, jeder Klub hat einen anderen'}</i>${st.v?'':muz(st.q)}</span></button>`:''}
 ${m.l.length?`<div class="ldk"><div><h2>Von deiner Wunschliste</h2></div></div><div class="mgr2">${m.l.map(x=>mKn(x)).join('')}</div>`:''}
 <div class="ldk"><div><h2>Für dein Team</h2><p>Neue Karten ${mRest()}</p></div></div><div class="mpo">${P.map(x=>`<button data-u="mpos" data-v="${x}" class="${x===pos?'on':''} ${x===s?'sw':''}" aria-pressed="${x===pos}">${x}<small>${mBasis(x).p?mBasis(x).r:'–'}</small></button>`).join('')}</div>
 <p class="hint">${b.p?`${pos===s?'Deine schwächste Position. ':''}Du hast dort ${esc(b.p.n)} (${b.r}).`:`Auf ${pos} hast du noch niemanden aufgestellt.`}</p><div class="mgr2">${l.map(x=>mKn(x,pos)).join('')}</div>${l.length?'':'<p class="hint">Dort findet der Markt gerade niemand Besseren. Schau später wieder rein.</p>'}
 ${(K.wl||[]).length?`<div class="ldk"><div><h2>Wunschliste</h2><p>Diese Karten tauchen öfter bei dir auf</p></div></div><div class="mgr2">${K.wl.map(k=>PLAYERS[KKEY[k]]).filter(Boolean).map(p=>`<button data-u="kg" data-v="${p.id}" data-k="mw${p.id}">${vKarte(p)}${muz(mWert(p))}</button>`).join('')}</div>`:'<p class="hint">Du suchst jemand Bestimmtes? Öffne ihn unter Karten und setz ihn auf die Wunschliste.</p>'}`}
function vMVerk(){const L=K.ml||[],t=Date.now(),d=mehrfach().sort((a,b)=>mWert(b[0])-mWert(a[0])).slice(0,12);
 return `<p class="hint">Stell bis zu ${MPL} Karten ein. Verkauft wird auch, wenn du nicht spielst. Der Markt behält 5 %.</p>${L.length?`<div class="mli">${L.map((x,i)=>{const p=PLAYERS[KKEY[x.k]];if(!p)return '';const ab=x.e<=t;return `<div data-k="ml${x.k}${x.e}">${karte(p,'s')}<span><b>${esc(p.n)}</b>${muz(x.q)}<small>${ab?'Nicht verkauft. Versuch es günstiger':`Noch ${Math.max(1,Math.ceil((x.e-t)/36e5))} Std. auf dem Markt`}</small></span><button class="btn line" data-u="mlweg" data-v="${i}">Zurückholen</button></div>`}).join('')}</div>`:''}
 <div class="ldk"><div><h2>Deine Doppelten</h2><p>${d.length?'Die wertvollsten zuerst. Tipp eine an':'Gerade hast du keine'}</p></div></div><div class="mgr2">${d.map(([p,n])=>`<button data-u="kg" data-v="${p.id}" data-k="md${p.id}">${vKarte(p)}${n>1?`<em>${n}×</em>`:''}${muz(mWert(p))}</button>`).join('')}</div><p class="hint">Auch einzelne Karten kannst du verkaufen. Öffne sie dafür unter Karten.</p>`}
// Auf der großen Karte: kaufen, einstellen oder wünschen
function kHandel(p){const c=K.c[p.key]||0,w=mWert(p),[lo,hi]=mSp(p);
 if(!c){const a=mAng(p.key);if(a)return `<button class="btn gold wide" data-u="mkauf1" data-v="${p.id}" ${K.mu<a.q?'disabled':''}>${UI.kk===p.id?'Wirklich kaufen?':'Kaufen'} ${muz(a.q)}</button>${K.mu<a.q?`<p class="hint">Dir fehlen ${zt(a.q-K.mu)} Münzen.</p>`:''}`;
  const wl=(K.wl||[]).includes(p.key);return `<p class="mwe"><span>Wert</span>${muz(w)}</p>${p.ev==='goat'?`<p class="hint">Chance im Legenden-Pack 1 zu ${GOATC.legende}, im Spezial-Pack 1 zu ${GOATC.spez}. Ganz selten ist er ein Star der Woche.</p>`:`<button class="btn line wide" data-u="mwl" data-v="${p.id}">${wl?'Von der Wunschliste nehmen':'Auf die Wunschliste'}</button><p class="hint">${wl?'Taucht jetzt öfter auf deinem Markt auf.':'Gerade nicht auf dem Markt.'}</p>`}`}
 if(UI.mv===p.id){const q=clamp(UI.mq||w,lo,hi),A=mAus(p,q);return `<div class="mve"><div class="mvs"><button data-u="mq" data-v="-1" ${q<=lo?'disabled':''} aria-label="Billiger">−</button>${muz(q)}<button data-u="mq" data-v="1" ${q>=hi?'disabled':''} aria-label="Teurer">+</button></div><div class="mvb"><i style="left:${(q-lo)/(hi-lo)*100}%"></i></div><p class="mvg"><span>${zt(lo)}</span><span>${zt(hi)}</span></p><p class="hint">${A[3]}. Du bekommst ${zt(Math.round(q*(1-MGEB)))}.</p><button class="btn gold wide" data-u="mein" data-v="${p.id}">Einstellen</button></div>`}
 const d=mDarf(p);return `<p class="mwe"><span>Wert</span>${muz(w)}</p>${d?mlFrei()>0?`<button class="btn line wide" data-u="mvauf" data-v="${p.id}">Auf dem Markt verkaufen</button>`:`<p class="hint">Alle ${MPL} Plätze auf dem Markt sind belegt.</p>`:'<p class="hint">Steht in deinem Team und ist die einzige. Deshalb nicht zu verkaufen.</p>'}${c>1&&w<2e4?`<button class="link" data-u="kverk" data-v="${p.id}">Sofort verkaufen für ${zt(kWert(p))}</button>`:''}`}
Object.assign(KU,{msw(){UI.mt='k';UI.mp=null;KU.kt('markt')},mtab(v){UI.mt=v;scrollTo(0,0)},mpos(v){UI.mp=v},mvauf(id){UI.mv=id;UI.mq=mWert(PLAYERS[id])},
 mq(v){const p=PLAYERS[UI.mv];if(!p)return;const [lo,hi]=mSp(p);UI.mq=clamp(mRund((UI.mq||mWert(p))+v*(hi-lo)/12),lo,hi);snd.tick?.()},
 mein(id){const p=PLAYERS[id];if(!p?.key||!mDarf(p)||mlFrei()<1)return;const [lo,hi]=mSp(p),q=clamp(UI.mq||mWert(p),lo,hi),[ch,a,b]=mAus(p,q),t=Date.now();K.c[p.key]--;if(!K.c[p.key]){delete K.c[p.key];delete K.nu[p.key]}
  (K.ml||=[]).push({k:p.key,q,e:t+MSTD*36e5,t:Math.random()<ch?t+(a+Math.random()*(b-a))*6e4:0});UI.mv=UI.kg=null;saveK();snd.pop?.();toastK(`${p.n} steht auf dem Markt`)},
 mlweg(i){mlPruef();const x=K.ml?.[i];if(!x)return;K.ml.splice(i,1);K.c[x.k]=(K.c[x.k]||0)+1;saveK();toastK('Die Karte ist wieder bei dir')},
 mkauf1(id){const p=PLAYERS[id],a=p?.key&&mAng(p.key);if(!a||K.c[p.key]||K.mu<a.q)return;if(UI.kk!==id){UI.kk=id;return}UI.kk=null;a.ok();K.mu-=a.q;K.c[p.key]=1;K.nu[p.key]=1;K.wl=(K.wl||[]).filter(k=>k!==p.key);saveK();snd.muenz?.();UI.kg=null;UI.po={t:'gold',c:[{id,neu:1}],s:1,ein:1};Walk.an(p);albPruef()},
 mwl(id){const k=PLAYERS[id].key,l=K.wl||=[];if(l.includes(k))K.wl=l.filter(x=>x!==k);else if(l.length>2){toastK('Deine Wunschliste hat nur drei Plätze');return}else l.push(k);saveK();snd.tick?.()}});
