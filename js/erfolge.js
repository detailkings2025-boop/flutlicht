// ===== Trophäen, erspielte Trikots und die Tagesbelohnung =====
// Alles liegt im Spielstand K auf diesem Gerät: K.zz = Zähler über alle Spiele, K.er[id] = [erreichte Stufe, abgeholte Stufe], K.ek = freigeschaltete Trikots
if(!K.zz){const b=Object.values(K.bil||{}),st=K.t.flatMap(t=>Object.values(t.st||{}));
 // Was vor den Trophäen schon gespielt wurde, zählt mit, soweit es gespeichert ist
 K.zz={sieg:(K.s.w||0)+b.reduce((a,x)=>a+x[0],0),tor:st.reduce((a,x)=>a+x[1],0)};K.s.pf??=K.dr.filter(d=>!d.mo&&d.st===3&&d.w===4).length;K.s.bo??=K.bo?.s?1:0}
K.ek||={};
const TAGM=[400,500,600,700,800,1000,2000];
const ESTU=[['Bronze',500,['gold'],['#f0b27a','#a85f2a','#6b3612']],['Silber',1500,['premium'],['#ffffff','#aebbd0','#66738c']],['Gold',4000,['legende'],['#fff3b0','#f2bd2c','#9a6608']]];
const legN=()=>{let n=0;for(const k in K.c){const p=PLAYERS[KKEY[k]];if(p&&(p.ik||p.he))n++}return n},zzv=k=>()=>K.zz[k]||0;
// [Kennung, Name, Text (% = Zahl), Stufen, Stand, {Stufe: Trikot}]
const ERF=[
 ['treu','Stammgast','Hol % Tagesbelohnungen ab',[7,30,100],()=>K.gr||0,{0:'welle',1:'retro'}],
 ['sieg','Seriensieger','Gewinn % Spiele',[10,50,200],zzv('sieg'),{1:'nacht'}],
 ['tor','Torfabrik','Schieß % Tore',[50,250,1000],zzv('tor'),{1:'blitz'}],
 ['zu','Betonmischer','Bleib % Mal ohne Gegentor',[5,25,100],zzv('zu'),{1:'eis'}],
 ['drei','Torhunger','Schieß in % Spielen mindestens drei Tore',[5,30,120],zzv('dreier')],
 ['draft','Draft-König','Gewinn % Drafts komplett',[1,5,20],()=>K.s.k||0,{0:'karo'}],
 ['profi','Eiskalt','Gewinn % Drafts auf Profi',[1,3,10],()=>K.s.pf||0,{0:'lava'}],
 ['ueb','Überlebenskünstler','Schaff im Überleben % Siege am Stück',[3,6,9],()=>K.s.u||0],
 ['auf','Durchmarsch','Erreiche Division %',[7,5,1],()=>K.s.db||10,{1:'smaragd'}],
 ['titel','Meistermacher','Werde % Mal Meister in deiner Division',[1,3,10],()=>K.s.t||0,{1:'koenig'}],
 ['boss','Endgegner','Besieg % Bosse der Woche',[1,3,10],()=>K.s.bo||0,{0:'boss'}],
 ['samm','Sammler','Sammle % verschiedene Karten',[250,1000,2500],()=>galN()],
 ['leg','Ruhmeshalle','Besitz % Icons und Heroes',[5,30,100],legN],
 ['alb','Kleber','Mach in der Galerie % Vereine komplett',[1,5,20],()=>Object.keys(K.alb||{}).length],
 ['sbc','Tauschbörse','Schließ % SBCs ab',[5,25,100],zzv('sbc')],
 ['mini','Partylöwe','Spiel % Minispiele mit Freunden',[10,50,200],zzv('runde'),{0:'rosa'}],
 ['msieg','Besserwisser','Gewinn online % Minispiele',[5,25,100],zzv('msieg')],
 ['ttt','Drei gewinnt','Gewinn online % Mal TicTacToe zu dritt oder mehr',[3,10,25],zzv('ttt3')]];
const PLATN=27,erfAb=(e,z)=>e[0]==='auf'?e[4]()<=z:e[4]()>=z,erfSt=e=>{let n=0;while(n<3&&erfAb(e,e[3][n]))n++;return n};
const erfTx=(e,z)=>e[2].replace('%',zt(z)).replace(/^(.*) 1 (Drafts komplett|Drafts auf Profi|Mal Meister|Bosse der Woche|Vereine komplett)/,(_,a,b)=>`${a} ${{'Drafts komplett':'einen Draft komplett','Drafts auf Profi':'einen Draft auf Profi','Mal Meister':'einmal Meister','Bosse der Woche':'einen Boss der Woche','Vereine komplett':'einen Verein komplett'}[b]}`);
const erfN=()=>Object.values(K.er||{}).reduce((a,x)=>a+x[0],0),erfOff=()=>Object.values(K.er||{}).reduce((a,x)=>a+x[0]-x[1],0);
// Neue Stufen merken und melden. Während ein Pack aufgeht, wird gewartet, sonst verrät die Meldung den Inhalt
function erfPruef(){if(UI.po){clearTimeout(erfT);erfT=setTimeout(erfPruef,1500);return}const neu=!K.er,l=[];K.er||={};
 for(const e of ERF){const x=K.er[e[0]]||=[0,0],n=Math.max(x[0],erfSt(e));if(n>x[0]){x[0]=n;l.push([e,n])}}
 if(erfN()>=PLATN&&!K.ek.platin){K.ek.platin=1;UI.nk='platin';l.push(0)}
 if(!l.length&&!neu)return;store.set('klub',K);
 const t=l.filter(Boolean);if(t.length>2)melde(`${t.length} Trophäen erreicht`,'Deine Belohnungen warten im Klub',1);else for(const [e,n] of t)melde(`Trophäe: ${e[1]}`,`${ESTU[n-1][0]}, die Belohnung wartet im Klub`,1);
 if(l.length&&UI.home==='klub'&&!S)render()}
function erfHol(e){const x=K.er?.[e[0]];if(!x)return 0;let m=0;while(x[1]<x[0]){const s=ESTU[x[1]],k=e[5]?.[x[1]];m+=s[1];K.p.push(...s[2]);if(k&&!K.ek[k]){K.ek[k]=1;UI.nk=k}x[1]++}return m}
const ekMeine=()=>Object.keys(EKIT).filter(k=>K.ek[k]).map(k=>'e:'+k);
// --- Anzeige ---
let pkz=0;function pokalSvg(st,z=''){const [a,b,c]=st<0?['#33415f','#1f2a45','#141c30']:ESTU[st][3],i='pz'+(++pkz%4000);
 return `<svg class="pkl" viewBox="0 0 64 72" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" x2="1" y2=".25"><stop stop-color="${c}"/><stop offset=".28" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><path d="M15 12H5c0 14 5 20 14 22M49 12h10c0 14-5 20-14 22" fill="none" stroke="url(#${i})" stroke-width="4.500"/><path d="M13 6h38v16c0 15-8 23-19 23S13 37 13 22z" fill="url(#${i})"/><path d="M13 6h38v4H13z" fill="${a}" opacity=".75"/><path d="M29 44h6v10h-6z" fill="${b}"/><path d="M21 54h22l3 6H18z" fill="url(#${i})"/><path d="M14 60h36v9H14z" fill="${st<0?'#10172a':'#1a120b'}"/><path d="M14 60h36v2H14z" fill="${b}"/>${z?`<text x="32" y="32" text-anchor="middle" font-size="17" font-weight="900" fill="${st<0?'#50608a':c}">${z}</text>`:''}</svg>`}
function vErfKachel(){const n=erfN(),o=erfOff(),l=ekMeine().concat(Object.keys(EKIT).map(k=>'e:'+k)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);
 return `<button class="kti wide erk" data-u="kt" data-v="erf" style="--a:#b8791a;--b:#2b1606"><span class="art">${pokalSvg(2)}${l.map(k=>jersey('',store_me.num,k)).join('')}</span>${o?`<i>${o}</i>`:''}<div><h2>Trophäen</h2><p>${o?'Belohnung abholen':`${n} von ${ERF.length*3} und eigene Trikots`}</p></div></button>`}
function vKErf(){const p=UI.ep?1:0,n=erfN(),o=erfOff();
 return `<div class="seg sas"><button data-u="ep" data-v="0" class="${p?'':'on'}">Trophäen</button><button data-u="ep" data-v="1" class="${p?'on':''}">Trikots</button></div>${p?vKits():`<div class="erh"><div><h2>${n} <small>von ${ERF.length*3}</small></h2><p>${K.ek.platin?'Platin-Trikot freigeschaltet':`Mit ${PLATN} gibt es das Platin-Trikot`}</p></div>${jersey('',store_me.num,'e:platin',K.ek.platin?'':'zu')}${fort2(Math.min(n,PLATN),PLATN)}${o>1?`<button class="btn gold wide" data-u="eall">Alle ${o} Belohnungen abholen</button>`:''}</div>
 <div class="erl">${ERF.map((e,i)=>[e,i,K.er?.[e[0]]||[0,0]]).sort((a,b)=>(b[2][0]>b[2][1])-(a[2][0]>a[2][1])||a[1]-b[1]).map(([e,,x])=>{const off=x[0]>x[1],s=off?x[1]:Math.min(x[0],2),z=e[3][s],v=e[4](),k=e[5]?.[s],fertig=x[1]>2,T=ESTU[s],pr=e[0]==='auf'?(10-v)/(10-z):v/z;
  return `<div class="${off?'hol':fertig?'fer':''}" data-k="er${e[0]}">${pokalSvg(off?s:x[0]-1)}<div><b>${e[1]}</b><p>${erfTx(e,z)}</p>${fertig?'<small>Alle Stufen geschafft</small>':off?'':`<span class="erf2"><i style="width:${clamp(pr*100,0,100)}%"></i></span><small>${e[0]==='auf'?`Beste: Division ${v}`:`${zt(v)} von ${zt(z)}`}, dann ${T[0]}</small>`}</div>${fertig?'':`<span class="erb">${k?jersey('',store_me.num,'e:'+k):vPack(T[2][0])}${off?`<button class="btn gold" data-u="ehol" data-v="${e[0]}">Abholen</button>`:`<small>${zt(T[1])}</small>`}</span>`}</div>`}).join('')}</div>`}`}
// Wofür gibt es das Trikot?
const ekWo=k=>{if(k==='platin')return `${PLATN} Trophäen`;if(k==='sammler')return '2.000 Karten in der Galerie';if(k.slice(0,2)==='v:')return `${CLUB[k.slice(2)]} ist komplett`;for(const e of ERF)for(const s in e[5]||{})if(e[5][s]===k)return erfTx(e,e[3][s]);return ''};
function vKits(){const m=ekMeine();return `<div class="ekh"><h2>${m.length} von ${Object.keys(EKIT).length}</h2><p>Erspielte Trikots trägst du in allen Spielen, auch online.</p></div><div class="ekg">${Object.keys(EKIT).map(k=>{const h=K.ek[k],an=store_me.pat==='e:'+k;return `<button data-u="${h?'ekan':'ekno'}" data-v="${k}" class="${h?'':'zu'} ${an?'on':''}" data-k="ek${k}">${jersey('',store_me.num,'e:'+k)}<b>${EKIT[k][6]}</b><small>${an?'Trägst du gerade':h?'Anziehen':ekWo(k)}</small></button>`}).join('')}</div>${vVKits()}`}
const vNeuKit=()=>UI.nk&&!UI.po?`<div class="ov" data-u="nkx" data-k="nk"><div class="panel dkp nkp" data-stop>${jersey('',store_me.num,UI.nk[1]===':'?UI.nk:'e:'+UI.nk)}<small>Neues Trikot</small><h2>${UI.nk[1]===':'?CLUB[UI.nk.slice(2)]:EKIT[UI.nk][6]}</h2><p>${ekWo(UI.nk)}</p><div class="two"><button class="btn gold" data-u="ekan" data-v="${UI.nk}">Anziehen</button><button class="btn dark" data-u="nkx">Später</button></div></div></div>`:'';
// Tagesbelohnung: geht beim ersten Besuch am Tag von allein auf. Ein ausgelassener Tag kostet nichts
function vTagB(){const t=tag();if(UI.po||UI.nk||UI.vk)return '';if(UI.tbd!==t.d){UI.tbd=t.d;UI.tb=null}if(UI.tb==null)UI.tb=!t.p&&(UI.kt||'heim')==='heim'&&!K.p.includes('start')?1:0;if(!UI.tb)return '';const n=(K.gr||0)%7,f=t.p?(n||7):n;
 return `<div class="ov" data-u="tbx" data-k="tgb"><div class="panel tgb" data-stop><h2>${t.p?'Morgen wieder':'Schön, dass du da bist'}</h2><p>${t.p?'Die Belohnung für heute hast du schon.':'Für jeden Tag, an dem du vorbeischaust, gibt es Münzen und ein Pack.'}</p><ol>${GRATIS.map((g,i)=>`<li class="${i<f?'v':i===n&&!t.p?'on':''} ${i===6?'gr':''}"><small>${i===n&&!t.p?'Heute':`Tag ${i+1}`}</small>${vPack(g)}${muz(TAGM[i])}${i<f?'<em>✓</em>':''}</li>`).join('')}</ol>${t.p?'<button class="btn dark wide" data-u="tbx">Schließen</button>':'<button class="btn gold wide" data-u="gratis">Abholen</button><button class="link" data-u="tbx">Später</button>'}</div></div>`}
Object.assign(KU,{tagb(){UI.tb=1},tbx(){UI.tb=0},ep(v){UI.ep=v;scrollTo(0,0)},
 ehol(v){const e=ERF.find(x=>x[0]===v),m=e&&erfHol(e);if(!m)return;plusMu(m);snd.muenz?.();toastK(`+${zt(m)} Münzen, Packs liegen bereit`)},
 eall(){let m=0;for(const e of ERF)m+=erfHol(e);if(!m)return;plusMu(m);snd.muenz?.();toastK(`+${zt(m)} Münzen, Packs liegen bereit`)},
 ekan(k){const v=k[1]===':';if(v?!K.vt?.[k.slice(2)]:!K.ek[k])return;UI.nk=null;store_me.pat=v?k:'e:'+k;saveMe();snd.ok();toastK(`${v?CLUB[k.slice(2)]:EKIT[k][6]} angezogen`)},ekno(k){toastK(ekWo(k))},nkx(){UI.nk=null}});
// Trikot aus einem anderen Spielstand, das hier nicht freigeschaltet ist
if(typeof store_me.pat==='string'&&!(patOk(store_me.pat)&&(store_me.pat[0]==='v'?K.vt:K.ek)?.[store_me.pat.slice(2)])){store_me.pat=0;store.set('me',store_me)}
setTimeout(()=>erfPruef(),2500);
