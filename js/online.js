// Gegen Zufallsgegner: Wer sucht, ruft in einen offenen Wartebereich (dieselben Vermittler wie bei den Räumen). Dort stehen nur eine
// Wegwerf-Kennung, die Online-Division und ein öffentlicher Schlüssel, kein Name. Finden sich zwei, errechnet jeder aus dem Schlüssel des
// anderen denselben geheimen Raumcode (12 Buchstaben). Ab da läuft alles wie in einem Raum unter Freunden, mit diesen Unterschieden (S.zuf):
// keine direkte Leitung (sonst sähen Fremde die Internetadresse), nur Emojis, kein Spielmenü, ein Spiel statt zwei, Aufgeben zählt 0:3.
const ZM={t:{n:'Online-Division',k:'traum'},d:{n:'Zufalls-Draft',k:'draft'}},zuC=c=>/^[A-Z]{12}$/.test(c||'');
const zn=()=>store_me.n.trim()||K.vn?.trim().slice(0,14)||'Spieler';
// Was von Fremden kommt, landet in der Anzeige: Zeichen für HTML fliegen raus, übelste Namen auch
const PFUI=/hitler|sieg ?heil|n[i1]gg|neger|hurens|fotze|wichs|kanak|schwuchtel|faggot|vergewalt|auschwitz/i;
const sauber=x=>typeof x==='string'?PFUI.test(x)?'Gegner':x.replace(/[<>"'&`;\\]/g,'').slice(0,300):Array.isArray(x)?x.slice(0,600).map(sauber):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k.replace(/[<>"'&`;\\]/g,''),sauber(v)])):x;

// --- Suche ---
const Suche={an:null,
 async start(m){this.stop();const s=this.an={m,t0:Date.now(),id:Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>(b%36).toString(36)).join(''),o:{},zu:{},w:null,wt:0,neu:0,l:[]};
  try{s.kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);s.k=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('raw',s.kp.publicKey))))}catch(e){console.warn(e);if(this.an===s)this.an=null;UI.err='Die Suche geht auf diesem Gerät nicht.';return render()}
  if(this.an!==s)return;s.l=(window.RELAYS||RELAYS).map(u=>mqtt(u,'flt/suche-1/'+m,()=>{this.ruf(s);render()},b=>this.hoer(s,b)));s.iv=setInterval(()=>this.takt(s),1000)},
 stop(){const s=this.an;this.an=null;if(s)this.zu(s)},
 zu(s){clearInterval(s.iv);for(const l of s.l)l.end();s.l=[]},
 ruf(s){const b=new TextEncoder().encode(JSON.stringify({i:s.id,k:s.k,v:window.V,d:odK().dv,z:Math.round((Date.now()-s.t0)/1000),w:s.w}));for(const l of s.l)l.pub(b)},
 zahl(){const s=this.an;return s?Object.values(s.o).filter(x=>x.v===window.V).length:0},
 takt(s){if(s!==this.an)return;if(document.hidden)return;const n=Date.now(),z=this.zahl();if(n-(s.lt||n)>3000)for(const l of s.l)l.again();s.lt=n;
  for(const i in s.o)if(n-s.o[i].t>5000)delete s.o[i];
  if(s.w&&n-s.wt>4000){s.zu[s.w]=n+8000;s.w=null}
  // Es fragt immer nur die kleinere Kennung, sonst warten zwei aufeinander. Erst gleiche Division, mit der Zeit immer weiter
  if(!s.w){const c=Object.values(s.o).filter(x=>x.i>s.id&&x.v===window.V&&!x.w&&!(s.zu[x.i]>n)).map(x=>({x,a:s.m==='t'?Math.abs(x.d-odK().dv):0,w:Math.max(x.z,(n-s.t0)/1000)})).filter(c=>c.a<=(c.w<5?0:c.w<10?2:9)).sort((a,b)=>a.a-b.a||b.w-a.w)[0];if(c){s.w=c.x.i;s.wt=n}}
  this.ruf(s);if(z!==this.zahl()||!S)render()},
 hoer(s,b){if(s!==this.an||b.length>500)return;let m;try{m=JSON.parse(new TextDecoder().decode(b))}catch{return}
  if(!m||m.i===s.id||!/^[a-z0-9]{10}$/.test(m.i)||!/^[A-Za-z0-9+/]{80,100}=*$/.test(m.k)||!(m.v>0))return;
  if(m.v>window.V)s.neu=1;if(!s.o[m.i]&&Object.keys(s.o).length>300)return;
  s.o[m.i]={i:m.i,k:m.k,v:+m.v,d:clamp(Math.round(+m.d)||10,1,10),z:clamp(+m.z||0,0,999),w:m.w?1:0,t:Date.now()};
  if(m.w!==s.id||m.v!==window.V||document.hidden)return;
  if(s.id<m.i?!s.w||s.w===m.i:!s.w){s.w=m.i;this.paar(s,m,s.id<m.i)}},
 // Gefunden. Die Zusage noch ein paar Mal rufen, falls sie beim anderen nicht ankam
 async paar(s,m,host){this.an=null;clearInterval(s.iv);this.ruf(s);for(const t of [400,1000,2000])setTimeout(()=>this.ruf(s),t);setTimeout(()=>this.zu(s),3000);
  let c;try{const r=Uint8Array.from(atob(m.k),x=>x.charCodeAt(0)),p=await crypto.subtle.importKey('raw',r,{name:'ECDH',namedCurve:'P-256'},false,[]),x=await crypto.subtle.deriveBits({name:'ECDH',public:p},s.kp.privateKey,256);
   c=[...new Uint8Array(await crypto.subtle.digest('SHA-256',x))].slice(0,12).map(b=>String.fromCharCode(65+b%26)).join('')}catch(e){console.warn(e);return zufSuch(s.m)}
  if(S)return;UI.zm=s.m;UI.po||snd.ok();UI.po=null;UI.kg=null;host?zufHost(c,s.m):joinRoom(c)}};
function zufSuch(m){UI.zm=m;UI.home='klub';UI.kt='online';UI.err='';if(K.zof){zufAb();melde('Spiel verlassen','Das letzte Spiel zählt als 0:3')}Suche.start(m);render()}
async function zufHost(c,m){UI.busy=true;UI.err='';begin(c);LOCAL=false;ME=0;Object.assign(S,{zuf:m,ts:1,tm:'auto',md:'free',tn:0,zt:mk(15000),pl:[{id:MYID,n:zn(),num:store_me.num,pat:store_me.pat,c:store_me.c||0,on:1}],tot:[0]});HT=Date.now();secretClear();UI.home='start';render();
 try{await Net.join(c,true,pub(),onPeers)}catch(e){console.warn(e);UI.busy=false;leave();UI.err='Keine Verbindung. Prüf dein Internet und such noch einmal.';return render()}
 UI.busy=false;if(S?.code===c){here('H',c);commit()}}
// Der andere war schon weg, bevor es losging: weitersuchen
function zufNix(){const m=UI.zm;K.zof=null;leave();if(m){zufSuch(m)}else{UI.home='klub';UI.kt='online';UI.err='Das Spiel gibt es nicht mehr. Es zählt nicht.';render()}}

// --- Ablauf beim Gastgeber ---
const zufErg=g=>{const o=S.zuf&&!S.zr&&g.old?.[0];if(!o)return false;S.zr=o[0]?[o[3],o[2]]:[o[2],o[3]];return true};
const ZAB=45000;
function zufTick(){if(!S.zuf)return false;const o=1-ME,on=!!S.pl[o]?.on,g=S.g;
 if(S.ph==='lobby'){if(PL()<2||!on){if(!left(S.zt)){zufNix();return true}return false}
  if(!S.zs){S.zs=1;S.zt=mk(4000);commit();return true}
  if(left(S.zt))return false;const k=ZM[S.zuf].k;S.zt=null;S.ph='game';S.un=null;S.g={k,sc:[0,0]};G[k].start(S.g,defaults(k));commit();return true}
 if(S.ph!=='game')return false;
 if(g.ph==='table'&&!S.zr&&zufErg(g)){g.r=mk(8000);commit();return true}
 // Gegner weg: 45 Sekunden zum Zurückkommen, wer selbst geht, hat sofort verloren. Zählt nur, solange die eigene Verbindung steht
 if(S.zr)return false;const ok=navigator.onLine!==false&&Net.stat().s>0;
 if(on||!ok){if(S.zt){S.zt=null;commit();return true}return false}
 if(!S.zt){S.zt=mk(Net.tsch===S.pl[o].id?3000:ZAB);commit();return true}
 if(!left(S.zt)){S.zr=ME?[0,3]:[3,0];S.zf=o+1;S.zt=null;S.ph='end';S.res={k:g.k,sc:S.zr,add:S.zr.map(x=>x?2:1)};S.g=null;commit();return true}
 return false}

// --- Wertung auf jedem Gerät für sich. K.zof = laufendes Spiel, wer es einfach verlässt, verliert 0:3 ---
// Online-Division: höchstens sechs Spiele je Saison, genug Punkte heißt sofort Aufstieg
const ODN=6,ODA=[0,13,12,12,11,11,10,9,9,8,7],ODB=[0,7,7,6,6,5,5,4,4,3,0];
const odK=()=>K.od||={dv:10,p:0,g:[],b:10,s:0,u:0,n:0,t:0};
function zufBuch(m,a,b,f){const e=a>b?'s':a===b?'u':'n',B={m,a,b,f,lo:[],mu:e==='s'?600:e==='u'?400:f?0:300};
 if(m==='t'){const o=odK(),d=o.dv;o[e]++;o.g.push(e);o.p+=e==='s'?3:e==='u'?1:0;
  const w=o.p>=ODA[d]?1:o.g.length<ODN?null:o.p<ODB[d]?-1:0;
  if(w!=null){B.w=w;B.d=d;B.p=o.p;B.lo=w>0?[...DIVL[d]]:w?['silber']:d<5?['gold','gold']:['gold'];if(w>0&&d===1)o.t++;o.dv=clamp(d-w,1,10);o.b=Math.min(o.b,o.dv);o.p=0;o.g=[]}
  else if(e==='s')B.lo=['gold']}
 else{const z=K.zd||={s:0,u:0,n:0};z[e]++;B.lo=f&&e==='n'?[]:[e==='s'?'premium':'gold']}
 if(B.lo.length)gibPack([...B.lo]);if(B.mu)plusMu(B.mu);if(!(f&&e==='n')){zaehl('runde');if(e==='s')zaehl('msieg')}
 K.zof=null;K.zb=B;saveK();return B}
function zufStand(){if(!S?.zuf||ME<0)return;
 if(S.ph==='game'&&!S.zr&&K.zof?.c!==S.code&&K.zol!==S.code){K.zof={c:S.code,m:S.zuf};K.zol=S.code;saveK()}
 if(S.zr&&K.zof?.c===S.code){const b=zufBuch(S.zuf,S.zr[ME],S.zr[1-ME],S.zf?1:0);b.a>b.b?snd.ok():snd.pop()}}
const zufAb=()=>K.zof&&zufBuch(K.zof.m,0,3,1);

// --- Anzeige ---
const odLeiste=o=>`<div class="odl">${range(ODN).map(i=>`<i class="${o.g[i]||''}">${{s:'S',u:'U',n:'N'}[o.g[i]]||''}</i>`).join('')}</div><p>${o.p} ${o.p===1?'Punkt':'Punkte'}. ${o.dv===1?'Meister':'Aufstieg'} ab ${ODA[o.dv]}${ODB[o.dv]?`, Abstieg unter ${ODB[o.dv]}`:', absteigen kannst du hier nicht'}.</p>`;
const zeitS=t=>{const s=Math.floor(t/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
function vSuche(){const s=Suche.an,t=Date.now()-s.t0,n=Suche.zahl(),up=s.l.some(l=>l.up);
 return `<div class="zsu"><span class="rad">${jersey(tc(store_me),store_me.num,store_me.pat)}</span><h1>Gegner gesucht</h1><b>${zeitS(t)}</b><p>${!up?'Verbinde …':n?`${n===1?'Ein anderer sucht':n+' andere suchen'} gerade auch`:t>15000?'Gerade sucht niemand sonst. Du kannst solange Packs öffnen oder dein Team umbauen, die Suche läuft weiter.':'Suche läuft …'}</p>
 ${s.neu?'<p class="warn">Es gibt eine neue Fassung vom Spiel. Lade die Seite neu, sonst findest du die anderen nicht.</p><button class="btn gold wide" data-u="zlad">Neu laden</button>':''}<button class="btn dark wide" data-u="zstop">Suche abbrechen</button></div>`}
const vSuPille=()=>!Suche.an||S||UI.po||UI.home==='klub'&&UI.kt==='online'?'':`<button class="zpi" data-u="zzur"><i></i>Gegnersuche ${zeitS(Date.now()-Suche.an.t0)}</button>`;
function vKOnline(){if(Suche.an)return vSuche();const o=odK(),z=K.zd,rel=Net.mode==='relay'&&UI.net==='ok';
 return `${UI.err?`<p class="err">${esc(UI.err)}</p>`:''}<h2 class="onh">Gegen Zufallsgegner</h2><div class="kgd"><button class="kti wide odt" data-u="zuf" data-v="t" ${rel?'':'disabled'} style="--a:#7a3ff2;--b:#25105c"><span class="odn"><small>Division</small><b>${o.dv}</b></span><div><h2>Online-Division</h2>${odLeiste(o)}</div></button>
 <button class="kti wide" data-u="zuf" data-v="d" ${rel?'':'disabled'} style="--a:#1f8f4d;--b:#0b3b22"><span class="art dr"></span><div><h2>Zufalls-Draft</h2><p>${z?`${z.s} ${z.s===1?'Sieg':'Siege'}, ${z.u} Unentschieden, ${z.n} ${z.n===1?'Niederlage':'Niederlagen'}`:'Beide bauen drei Minuten, dann ein Spiel'}</p></div></button></div>
 <p class="hint">${rel?'Tippe an und die Suche startet. Der andere sieht nur deinen Namen und dein Trikot. Wer mittendrin geht, verliert 0:3.':'Online geht hier gerade nicht.'}</p>
 <h2 class="onh">Gegen Freunde</h2><div class="kgd"><button class="kti" data-u="konl" data-v="traum" style="--a:#f0562c;--b:#5e1408"><span class="art ol">${jersey(tc(store_me),store_me.num,store_me.pat)}${jersey('#55a8ea',9,1)}</span><div><h2>Team-Duell</h2><p>Jeder mit seinem Team</p></div></button><button class="kti" data-u="konl" data-v="draft" style="--a:#2c62f0;--b:#0c1c5a"><span class="art dr"></span><div><h2>Live-Draft</h2><p>Alle bauen zugleich</p></div></button></div><p class="hint">Du öffnest einen Raum und schickst deinen Freunden den Link. Danach gibt es für jeden ein Pack.</p>`}
function vZufVs(){const p=S.pl,s=i=>p[i]?`<div>${jersey(tc(p[i]),p[i].num,p[i].pat)}<b>${esc(p[i].n)}</b></div>`:'<div class="lee"><b>…</b></div>';return `<section class="zvs"><small>${ZM[S.zuf].n}</small><h1>${p[1]?'Gegner gefunden':'Verbinde …'}</h1><div class="zpr">${s(0)}<em>gegen</em>${s(1)}</div>${S.zs?`<p>Los geht es in <b>${secs(S.zt)}</b></p>`:'<p>Einen Moment</p>'}</section>`}
const vZufWeg=()=>S?.zuf&&S.zt&&S.ph==='game'?`<p class="warn" data-k="zwg">${esc(S.pl[1-ME]?.n||'Dein Gegner')} ist weg. Ohne Rückkehr gewinnst du in ${secs(S.zt)} Sekunden.</p>`:'';
function vZufEnd(){const b=K.zb,o=odK(),ich=Math.max(0,ME),a=S.zr?.[ich]??0,c=S.zr?.[1-ich]??0,p=i=>S.pl[i]?`<div>${jersey(tc(S.pl[i]),S.pl[i].num,S.pl[i].pat)}<b>${esc(S.pl[i].n)}</b></div>`:'<div></div>';
 return `<section class="zvs end"><small>${ZM[S.zuf].n}</small><h1>${a>c?'Gewonnen':a===c?'Unentschieden':'Verloren'}</h1><div class="zpr">${p(ich)}<em class="erg">${a}:${c}</em>${p(1-ich)}</div>${S.zf?`<p>${S.zf-1===ich?'Du warst zu lange weg.':'Dein Gegner hat das Spiel verlassen.'}</p>`:''}
 ${b&&b.w!=null&&b.m==='t'?`<div class="zsa"><h2>${b.w>0?b.d===1?'Meister der ersten Online-Division':`Aufstieg in Division ${b.d-1}`:b.w?`Abstieg in Division ${b.d+1}`:`Du bleibst in Division ${b.d}`}</h2><p>Saison beendet mit ${b.p} Punkten</p></div>`:S.zuf==='t'?`<div class="zsa"><h2>Division ${o.dv}</h2>${odLeiste(o)}</div>`:''}
 ${b?`<div class="zlo">${b.lo.map(t=>vPack(t)).join('')}</div><p>${b.mu?`+${b.mu} Münzen`:''}${b.lo.length?`${b.mu?' und ':''}${b.lo.length===1?'ein Pack':b.lo.length+' Packs'} in deinem Klub`:''}</p>`:''}
 <button class="btn gold wide" data-u="znext">Nächsten Gegner suchen</button><button class="btn dark wide" data-u="zraus">Zum Klub</button></section>`}
Object.assign(KU,{zuf(v){if(ZM[v]&&Net.mode==='relay')zufSuch(v)},zstop(){Suche.stop()},zzur(){UI.home='klub';UI.kt='online';scrollTo(0,0)},zlad(){location.replace(location.pathname+'?n='+Date.now()+'#neu')},
 znext(){const m=S?.zuf;leave();zufSuch(m||'t')},zraus(){leave()}});
