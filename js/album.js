// ===== Münzen, Pack-Laden und Album nach Liga und Verein =====
// Münzen gibt es nur im Spiel, man kann sie nicht mit echtem Geld kaufen.
if(K.mu==null){K.mu=1500;saveK()}
K.alb||={};
PKS.bronze={n:'Bronze-Pack',s:'6 Karten von 50 bis 69',d:'br',z:[[50,64,4],[65,69,2]]};
const PREIS={bronze:150,silber:350,gold:900,premium:2500,spez:7500,event:9000,legende:20000};
const MUE='<svg class="mue" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#b27a12"/><circle cx="12" cy="11.300" r="10.300" fill="#f7cf55"/><circle cx="12" cy="11.300" r="7.600" fill="none" stroke="#b27a12" stroke-width="1.300"/><path d="M8.300 6.500h7.400l.8 4.300H7.500z M10.800 11.500h2.400l.7 5.300h-3.800z" fill="#94630c"/></svg>';
const zt=n=>Math.round(n).toLocaleString('de-DE'),muz=(n,c='')=>`<span class="muz ${c}">${MUE}<b>${zt(n)}</b></span>`;
// KST = Kaufpreis einer Karte nach Rating: Ein Wunschspieler ist ein Ziel, auf das man spart. STU = Grundwert für Verkauf und Album
const KST=[[65,100],[75,300],[78,900],[80,2500],[82,5000],[83,8000],[84,12000],[85,16000],[86,22000],[87,30000],[88,42000],[89,55000],[90,75000],[91,100000],[93,150000],[99,250000]];
const STU=[[65,60],[75,150],[80,400],[83,900],[85,1800],[87,3500],[89,7000],[91,14000],[99,25000]];
const kGrund=(p,T)=>Math.round((T.find(s=>p.r<s[0])||T.at(-1))[1]*(p.ev?1.8:p.ik?2:p.he?1.6:1)/10)*10,kBasis=p=>kGrund(p,STU),kPreis=p=>kGrund(p,KST),kWert=p=>Math.max(10,Math.round(kBasis(p)/11/5)*5);
const kaufbar=p=>p.ev!=='goat'&&!p.ev||evNow().some(e=>e.id===p.ev);
const plusMu=n=>{K.mu=Math.round(K.mu+n);saveK()};
const mehrfach=()=>Object.entries(K.c).flatMap(([k,n])=>{const p=PLAYERS[KKEY[k]];return p&&n>1?[[p,n-1]]:[]}),mfWert=()=>mehrfach().reduce((a,[p,n])=>a+kWert(p)*n,0);
// Lohn nach einem eigenen Spiel: Teilnahme, Ergebnis, Tore, mehr auf höheren Stufen. Ein 2:1 bringt 140, 420, 560 oder 700.
// Zahlen hier oder bei den Packpreisen geändert? Mit werkzeug/muenzen.js nachmessen (werkzeug/MUENZEN.md)
function spielMu(g){const [a,b]=g.er2,st=g.m==='l'?(10-(K.li?.dv??10))/3:g.m==='d'&&!g.mo&&!g.st?-1:g.st??0,w=(50+(g.win?200:a===b?60:0)+Math.min(a,8)*15+(b?0:30))*(1+st*.5);return Math.round(w/10)*10}
// --- Album ---
// Verzeichnis einmal anlegen: Liga → Verein → Karten, nach Stärke
let ALB=null;
function album(){if(ALB)return ALB;const L={};for(const p of KSO()){if(p.ik||p.he||p.ev)continue;const k=pliga(p),v=p.cl.at(-1);if(k&&v)((L[k]??={})[v]??=[]).push(p)}
 const vor=['de','en','es','it','fr'],ks=[...vor,...FC_LIGA.map(x=>x[0]).filter(k=>!vor.includes(k))].filter(k=>L[k]);
 const ev={};for(const p of KSO())if(p.ev&&!p.ik&&!p.he){const v=p.cl.at(-1);(ev[pliga(p)+v]??=[]).push(p)}
 return ALB={L,ks,ev,nat:Object.fromEntries(FC_LIGA.map(x=>[x[0],x[2]])),x:{ik:KSO().filter(p=>p.ik&&!p.ev),he:KSO().filter(p=>p.he&&!p.ev),...Object.fromEntries(EVENTS.map(e=>[e.d==='tw'?'tw':e.id,KSO().filter(p=>p.ev===e.id||e.d==='tw'&&/^t\d/.test(p.ev))]))}}}
const hatZ=l=>l.reduce((a,p)=>a+(K.c[p.key]?1:0),0);
const albK=()=>{const A=album();return[...A.ks,'goat','ik','he',...[...EVENTS].filter(e=>!e.im&&e.d!=='tw').sort((a,b)=>a.von<b.von?1:-1).map(e=>e.id),'tw']},albN=k=>k==='ik'?'Icons':k==='he'?'Heroes':k==='tw'?'Team der Woche':LIGN[k]||EVENTS.find(e=>e.id===k)?.n;
const vereine=k=>Object.keys(album().L[k]||{}).sort((a,b)=>CLUB[a].localeCompare(CLUB[b],'de'));
const fort2=(h,n)=>`<span class="afo"><i style="width:${h?Math.max(3,h/n*100):0}%"></i></span>`;
// Verein komplett? Dann einmalig Münzen und ein Pack, je nachdem, was die Karten wert sind. Der Lohn liegt immer unter dem Kaufpreis
// der Karten, sonst könnte man kleine Vereine kaufen und mit Gewinn in Legenden-Packs tauschen
const albLohn=l=>{const w=l.reduce((a,p)=>a+kBasis(p),0);return[Math.min(3000,Math.round(w*.15/50)*50),w>=27e3?'legende':w>=12e3?'event':w>=4e3?'premium':w>=1600?'gold':'silber']},albTxt=l=>{const [m,t]=albLohn(l);return `${zt(m)} Münzen und ein ${PKS[t].n}`};
function albPruef(){const A=album();for(const k in A.L)for(const v in A.L[k]){const l=A.L[k][v];if(!K.alb[k+v]&&l.length>10&&hatZ(l)===l.length){K.alb[k+v]=1;const [m,t]=albLohn(l);K.p.push(t);plusMu(m);melde(`${CLUB[v]} komplett!`,albTxt(l),1)}}}
const akart=(l,n)=>`<div class="kgr alk">${l.slice(0,n).map(p=>{const c=K.c[p.key]||0;return `<button data-u="kg" data-v="${p.id}" data-k="a${p.id}">${vKarte(p,c>1?c+'×':'',c?'':'feh')}</button>`}).join('')}</div>`;
function vAlbum(){const A=album(),k=UI.al&&(A.L[UI.al]||A.x[UI.al])?UI.al:'de',v=UI.av&&A.L[k]?.[UI.av]?UI.av:null;
 const strip=`<div class="alg" data-keep2>${albK().map(x=>`<button data-u="al" data-v="${x}" id="al-${x}" class="${x===k?'on':''}">${A.nat[x]&&!A.x[x]?flag(A.nat[x]):''}${albN(x)}</button>`).join('')}</div>`;
 if(A.x[k]){const l=A.x[k],h=hatZ(l),n=UI.km||60;return `${strip}<div class="akf"><div><h2>${albN(k)}</h2><p>${h} von ${l.length}</p></div>${fort2(h,l.length)}</div>${akart([...l].sort((a,b)=>!!K.c[b.key]-!!K.c[a.key]),n)}${l.length>n?'<button class="btn line wide" data-u="kmehr">Mehr zeigen</button>':''}`}
 if(v){const l=A.L[k][v],h=hatZ(l),s=A.ev[k+v]||[],vs=vereine(k),i=vs.indexOf(v),nb=(d,t)=>`<button class="rk" data-u="av" data-v="${vs[(i+d+vs.length)%vs.length]}" aria-label="${t}" style="${d>0?'scale:-1 1':''}">${svg('back')}</button>`;
  return `<button class="link zl" data-u="avx">${albN(k)}, alle Vereine</button><div class="akf v">${nb(-1,'Voriger Verein')}${crest(CLUB[v])}<div><h2>${CLUB[v]}</h2><p>${h} von ${l.length}${K.alb[k+v]?', komplett':''}</p></div>${nb(1,'Nächster Verein')}${fort2(h,l.length)}</div>${K.alb[k+v]||l.length<11?'':`<p class="hint">Alle Karten zusammen: ${albTxt(l)}</p>`}${s.length?`<h3 class="zw">Sonderkarten</h3>${akart(s,99)}<h3 class="zw">Kader</h3>`:''}${akart(l,99)}`}
 const vs=vereine(k),al=vs.flatMap(x=>A.L[k][x]),h=hatZ(al);
 return `${strip}<div class="akf"><div><h2>${albN(k)}</h2><p>${zt(h)} von ${zt(al.length)} Karten</p></div>${fort2(h,al.length)}</div><div class="avl">${vs.map(x=>{const l=A.L[k][x],n=hatZ(l),t=l.filter(p=>K.c[p.key]).slice(0,3);return `<button data-u="av" data-v="${x}" class="${n===l.length?'voll':n?'':'nix'}" data-k="v${x}">${crest(CLUB[x])}<span><b>${CLUB[x]}</b><small>${n} von ${l.length}</small></span><span class="amk">${t.map(p=>face(p,'sm')).join('')}</span>${fort2(n,l.length)}</button>`}).join('')}</div>`}
// Sammlung: Meine Karten und Album als zwei Seiten, per Wischen oder oben umschalten
const vSammlung=()=>`<div class="seg sas"><button data-u="sas" data-v="0" class="${UI.sa?'':'on'}">Alle Karten</button><button data-u="sas" data-v="1" class="${UI.sa?'on':''}">Album</button></div><div class="sai ${UI.sr||''}" data-k="sa${UI.sa?'a'+(UI.al||'')+(UI.av||''):'m'}">${UI.sa?vAlbum():vKSamm()}</div>`;
const albHin=(r)=>{UI.sr=r>0?'vr':'vl';UI.km=0;setTimeout(()=>{const e=$('.alg .on');e?.scrollIntoView({inline:'center',block:'nearest'})},30)};
function wisch(d){if(!UI.sa){if(d>0){UI.sa=1;albHin(1)}return}
 if(UI.av){const vs=vereine(UI.al||'de'),i=vs.indexOf(UI.av);UI.av=vs[(i+d+vs.length)%vs.length];albHin(d);scrollTo(0,0);return}
 const l=albK(),i=Math.max(0,l.indexOf(UI.al||'de'))+d;if(i<0){UI.sa=0;UI.sr='vl';UI.km=0;return}if(i<l.length){UI.al=l[i];albHin(d);scrollTo(0,0)}}
let wi=null;addEventListener('touchstart',e=>{const t=e.touches[0];wi=UI.home==='klub'&&UI.kt==='samm'&&UI.kg==null&&!UI.po&&!UI.menu&&e.touches.length===1&&!e.target.closest('.alg,.fml,input,select,.ov')&&t.clientX>24&&t.clientX<innerWidth-24?[t.clientX,t.clientY,Date.now()]:null},{passive:true});
addEventListener('touchend',e=>{if(!wi)return;const t=e.changedTouches[0],dx=t.clientX-wi[0],dy=t.clientY-wi[1];if(Math.abs(dx)>60&&Math.abs(dx)>1.8*Math.abs(dy)&&Date.now()-wi[2]<700){wisch(dx<0?1:-1);snd.tick();render()}wi=null},{passive:true});
// --- Münzen für echtes Geld ---
// Vorbereitet für die App: Nummer, Münzen, Münzen obendrauf, Packs obendrauf, Preis. Bei jedem Paket gibt es etwas extra.
// Bezahlen muss außerhalb dieser Datei passieren: Die App stellt window.FlutlichtKasse bereit. kauf(id) meldet erst nach geprüfter Zahlung true.
// Ohne diese Kasse, also auf der Webseite, ist der Münz-Shop ausgeblendet (siehe IDEEN.md).
const MPAK=[['m1',4500,0,['gold'],'0,99'],['m2',12000,3000,[],'2,49'],['m3',19000,0,['spez'],'3,99'],['m4',24000,0,['walk'],'5,99']];
const Kasse={offen:()=>typeof window.FlutlichtKasse?.kauf==='function',l:0,async kauf(id){const m=MPAK.find(x=>x[0]===id);if(!m||this.l)return;if(!this.offen()){toastK('Münzen kaufen geht erst in der App');return}
  this.l=1;try{if(await window.FlutlichtKasse.kauf(id)===true){plusMu(m[1]+m[2]);gibPack(m[3]);snd.muenz?.();toastK(`${zt(m[1]+m[2])} Münzen${m[3].length?` und ein ${PKS[m[3][0]].n}`:''} für dich`)}else toastK('Nicht gekauft, es wurde nichts abgebucht')}catch{toastK('Das hat nicht geklappt')}this.l=0;render()}};
const MTXT={m1:'Gold-Pack geschenkt',m2:'Ein Legenden-Pack, und es bleibt was übrig',m3:'Spezial-Pack geschenkt',m4:'Zwei Legenden-Packs kaufen, das dritte geschenkt: Icon oder Hero ab 86 sicher'};
const vMuenz=()=>`<div class="mpk"><div class="ldk"><h2>Münzen holen</h2>${Kasse.offen()?'':'<small>Kommt mit der App</small>'}</div><div class="mpg ${Kasse.offen()?'':'zu'}">${MPAK.map(([id,n,x,p,e],i)=>`<button data-u="mkauf" data-v="${id}" data-k="${id}" class="${i===3?'mgr':''}">${i===3?'<q>Bestes Angebot</q>':''}<span class="mst">${p.length?vPack(p[0]):MUE.repeat(3)}</span><span class="mtx"><b>${zt(n+x)}${x?`<s>${zt(n)}</s>`:''}</b><small>${MTXT[id]}</small></span><em>${e} €</em></button>`).join('')}</div></div>`;
// --- Laden ---
function vLaden(){const w=mfWert(),n=mehrfach().reduce((a,x)=>a+x[1],0);
 return `<div class="lad">${vLim()}<div class="ldk"><h2>Immer da</h2></div><div class="ldg">${Object.keys(PREIS).map(t=>{const zu=K.mu<PREIS[t],ev=t==='event';return ev?'':`<button data-u="lkauf" data-v="${t}" class="${zu?'zu':''}" data-k="l${t}">${vPack(t)}<span class="s">${PKS[t].s}</span>${muz(PREIS[t])}</button>`}).join('')}</div>
 <div class="ktu"><div><h2>Doppelte verkaufen</h2><p>${n?`${n} ${n===1?'Karte':'Karten'}, eine von jeder bleibt dir`:'Gerade hast du keine'}</p></div><button class="btn line" data-u="dverk" ${n?'':'disabled'}>${n?muz(w,'pl'):'Verkaufen'}</button></div>${Kasse.offen()?vMuenz():''}</div>`}
// Kaufen und verkaufen auf der großen Karte
function kHandel(p){const c=K.c[p.key]||0;if(c>1)return `<button class="btn line wide" data-u="kverk" data-v="${p.id}">Doppelte verkaufen ${muz(kWert(p),'pl')}</button>`;if(c)return '';
 if(p.ev==='goat')return `<p class="hint">Nicht zu kaufen. Chance im Legenden-Pack 1 zu ${GOATC.legende}, im Spezial-Pack 1 zu ${GOATC.spez}, im Gold-Pack 1 zu ${zt(GOATC.gold)}. Im Draft kommen The GOATs viel öfter, dort kannst du sie ausprobieren.</p>`;if(!kaufbar(p))return '<p class="hint">Gibt es nur, solange das Event läuft, oder im Spezial-Pack.</p>';const q=kPreis(p);return `<button class="btn gold wide" data-u="kkauf" data-v="${p.id}" ${K.mu<q?'disabled':''}>${UI.kk===p.id?'Wirklich kaufen?':'Kaufen'} ${muz(q)}</button>${K.mu<q?`<p class="hint">Dir fehlen ${zt(q-K.mu)} Münzen.</p>`:''}`}
Object.assign(KU,{sas(v){UI.sa=v;albHin(v?1:-1)},al(v){const l=albK();albHin(l.indexOf(v)-l.indexOf(UI.al||'de'));UI.al=v;UI.av=null},av(v){const vs=vereine(UI.al||'de');albHin(UI.av?(vs.indexOf(v)-vs.indexOf(UI.av)):1);UI.av=v;scrollTo(0,0)},avx(){UI.av=null;albHin(-1);scrollTo(0,0)},
 mkauf(id){Kasse.kauf(id)},lkauf(t){if(!PREIS[t])return;if(K.mu<PREIS[t]){toastK(`Dir fehlen ${zt(PREIS[t]-K.mu)} Münzen`);return}K.mu-=PREIS[t];K.p.unshift(t);saveK();snd.muenz?.();KU.kauf(0)},
 dverk(){const w=mfWert();if(!w)return;for(const [p] of mehrfach())K.c[p.key]=1;plusMu(w);snd.muenz?.();toastK(`+${zt(w)} Münzen`)},
 kverk(id){const p=PLAYERS[id];if(!(K.c[p.key]>1))return;K.c[p.key]--;plusMu(kWert(p));snd.muenz?.()},
 kkauf(id){const p=PLAYERS[id],q=kPreis(p);if(K.c[p.key]||K.mu<q||!kaufbar(p))return;if(UI.kk!==id){UI.kk=id;return}UI.kk=null;K.mu-=q;K.c[p.key]=1;K.nu[p.key]=1;saveK();snd.muenz?.();UI.kg=null;UI.po={t:'gold',c:[{id,neu:1}],s:1,ein:1};Walk.an(p);albPruef()}});
function toastK(t){const e=document.createElement('div');e.className='mld kl';e.setAttribute('role','status');e.innerHTML=`<span>${esc(t)}</span>`;document.body.append(e);setTimeout(()=>e.remove(),2600)}
