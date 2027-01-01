// Anmelden mit Google: Der Klub liegt dann in einer Datenbank (Firebase Firestore) und ist auf jedem Gerät derselbe.
// FBK ist die öffentliche Web-Konfiguration des Firebase-Projekts, kein Geheimnis. Den Zugriff regelt firebase/firestore.rules:
// Jeder kommt nur an seinen eigenen Klub. Solange FBK leer ist, taucht die Anmeldung nirgends auf.
const FBK=window.FBK||{apiKey:'AIzaSyAhte6KBwuTAj_fNSDc2QBzM5G-RPF4SxE',authDomain:'flutlicht-7cecd.firebaseapp.com',projectId:'flutlicht-7cecd',appId:'1:377055713419:web:5f4e0bcd08c708b7711c8e'};
// Gemerkt wird je Gerät: u = Konto, ut = Fassung in der Datenbank beim letzten Abgleich, h = Prüfwert des Stands von damals
const koF=e=>/ 403$/.test(e.message)?'Die Datenbank lässt das Speichern noch nicht zu':'Gerade kein Abgleich möglich';
const Konto={u:null,fe:'',w:null,lauf:0,neu:0,m:store.get('konto',null),
 an:()=>!!FBK&&Net.mode!=='claude',url:()=>`${FBK.fs||'https://firestore.googleapis.com'}/v1/projects/${FBK.projectId}/databases/(default)/documents/klubs/${Konto.u.uid}`,
 stand(){const d={};for(const k of UMK)d[k]=store.get(k,null);d.muc=store.get('muc',[]);return d},
 hash(d=this.stand()){const t=JSON.stringify(d);let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);a=a<<13|a>>>19;b=b<<11|b>>>21}return (a>>>0).toString(36)+(b>>>0).toString(36)+t.length.toString(36)},
 merk(ut,h){this.m={u:this.u.uid,ut,h};store.set('konto',this.m)},
 // Mitten in einem eigenen Spiel bleibt der Stand hier, sonst läge ein angefangenes Spiel auf zwei Geräten
 frei:()=>!S||!S.solo&&!S.zuf,
 lib(){return this.lb||=(async()=>{for(const f of ['app','auth'])await new Promise((ok,no)=>{const s=document.createElement('script');s.src=`js/vendor/firebase-${f}-compat.js`;s.onload=ok;s.onerror=()=>no(Error('laden'));document.head.append(s)});
   firebase.initializeApp(FBK);const a=firebase.auth();a.languageCode='de';if(FBK.au)a.useEmulator(FBK.au);
   await a.setPersistence(firebase.auth.Auth.Persistence.LOCAL);a.onAuthStateChanged(u=>this.wer(u));return a})().catch(e=>{this.lb=null;throw e})},
 async wer(u){this.u=u;if(u)await this.gleich(1);render()},
 async start(){if(!this.an())return;if(this.m||store.get('kontoan',0)){try{await this.lib()}catch(e){console.warn('Konto',e);this.fe='Keine Verbindung';render()}}},
 // Der Knopf muss das Google-Fenster sofort öffnen, sonst blockt Safari es. Deshalb wird vorher geladen, wenn das Menü aufgeht
 async rein(){this.fe='';try{const a=firebase.auth(),p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await a.signInWithPopup(p);store.set('kontoan',1)}catch(e){console.warn('Konto',e.code||e);
   this.fe={'auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/popup-blocked':'Dein Browser hat das Google-Fenster blockiert. Erlaube Pop-ups für diese Seite.','auth/unauthorized-domain':'Diese Adresse ist bei Firebase noch nicht freigegeben.','auth/operation-not-allowed':'Google ist bei Firebase noch nicht eingeschaltet.','auth/network-request-failed':'Keine Verbindung. Versuch es gleich noch einmal.'}[e.code]??'Anmelden hat nicht geklappt. Versuch es noch einmal.'}render()},
 async raus(){await this.hoch();await firebase.auth().signOut();store.set('kontoan',0);store.set('konto',null);this.m=null;this.w=null;render()},
 async weg(){try{const t=await this.u.getIdToken(),r=await fetch(this.url(),{method:'DELETE',headers:{authorization:'Bearer '+t}});if(!r.ok)throw Error(r.status);try{await this.u.delete()}catch(e){if(e.code!=='auth/requires-recent-login')throw e;await this.u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());await this.u.delete()}
   store.set('kontoan',0);store.set('konto',null);this.m=null;this.u=null;melde('Konto gelöscht','Dein Klub bleibt nur noch auf diesem Gerät')}catch(e){console.warn('Konto',e);this.fe='Löschen hat nicht geklappt. Versuch es noch einmal.'}render()},
 async hol(){const r=await fetch(this.url(),{headers:{authorization:'Bearer '+await this.u.getIdToken()},cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw Error('holen '+r.status);const j=await r.json(),f=j.fields;
  let b=un64(f.d.stringValue);if(+f.z.integerValue)b=await strom(b,DecompressionStream);const d=JSON.parse(new TextDecoder().decode(b));if(!d.klub?.c||!Array.isArray(d.klub.t))throw Error('Inhalt');return{d,ut:j.updateTime,t:+f.t.integerValue}},
 // ut = Fassung, die ersetzt werden darf. Steht dort inzwischen eine andere, lehnt die Datenbank ab und es wird neu verglichen
 async leg(ut){const d=this.stand(),h=this.hash(d);let b=new TextEncoder().encode(JSON.stringify(d)),z=0;if(window.CompressionStream)try{b=await strom(b,CompressionStream);z=1}catch{}
  const U=this.url(),body=JSON.stringify({writes:[{update:{name:U.slice(U.indexOf('/v1/')+4),fields:{d:{stringValue:b64(b)},z:{integerValue:String(z)},t:{integerValue:String(Date.now())}}},currentDocument:ut?{updateTime:ut}:{exists:false}}]}),r=await fetch(U.replace(/\/klubs\/.*/,':commit'),{method:'POST',body,keepalive:body.length<6e4,headers:{authorization:'Bearer '+await this.u.getIdToken(),'content-type':'application/json'}});
  if(r.status===409||r.status===400&&/FAILED_PRECONDITION/.test(await r.clone().text())||r.status===404)return false;if(!r.ok)throw Error('ablegen '+r.status);this.merk((await r.json()).writeResults[0].updateTime,h);this.zl=Date.now();return true},
 // Vergleichen: Nur einer hat sich bewegt, dann gewinnt der. Beide, dann entscheidet der Spieler
 async gleich(anf){if(!this.u||this.lauf||this.w||!this.frei())return;this.lauf=1;this.fe='';try{for(let n=0;n<3;n++){const o=await this.hol(),m=this.m?.u===this.u.uid?this.m:null;if(!o){if(await this.leg(null))break;continue}
   const h=anf&&this.h0!=null?this.h0:this.hash(),hier=!m||h!==m.h,dort=!m||o.ut!==m.ut;anf=0;
   if(!dort){if(this.hash()!==m.h&&!await this.leg(o.ut))continue;break}
   if(this.hash(o.d)===this.hash()){this.merk(o.ut,this.hash());break}
   if(!hier||!m&&this.leer()){if(!this.nimm(o))this.neu=1;break}
   this.w=o;break}}catch(e){console.warn('Konto',e);this.fe=koF(e)}this.h0=null;this.lauf=0;render()},
 leer:()=>Object.keys(K.c).length<1&&!K.s.d&&!K.s.l,
 nimm(o){if(!this.frei()||S||UI.po)return false;const d=o.d,muc=[...new Set([...(store.get('muc',[])||[]),...(d.muc||[])])];for(const k of UMK)if(d[k]!=null)store.set(k,d[k]);else if(k==='krun')store.set(k,null);store.set('muc',muc);store.set('kli',null);
  // Der Prüfwert ist der geholte Stand. Kamen hier Münz-Codes dazu, gilt das als eigene Änderung und geht beim nächsten Mal hoch
  this.merk(o.ut,this.hash(d));this.zu=1;store.sset('kontoneu','1');store.set=()=>{};location.reload();return true},
 async hoch(){if(!this.u||this.w||this.lauf||this.zu||!this.frei()||this.m?.u!==this.u.uid||this.hash()===this.m.h)return;this.lauf=1;let ok=true;try{ok=await this.leg(this.m.ut);this.fe=''}catch(e){console.warn('Konto',e);this.fe=koF(e)}this.lauf=0;if(!ok)await this.gleich()},
 async wahl(hier){const o=this.w;if(!o)return;this.w=null;if(!hier){if(!this.nimm(o)){this.w=o;this.fe='Geh zuerst aus der laufenden Runde.'}return render()}
  this.lauf=1;let ok=true;try{ok=await this.leg(o.ut)}catch(e){console.warn('Konto',e);this.w=o;this.fe='Gerade kein Abgleich möglich'}this.lauf=0;if(!ok)await this.gleich();render()}};
Konto.h0=Konto.m?Konto.hash():null;
// Alle paar Sekunden schauen, ob sich hier etwas getan hat, und jede Minute, ob woanders weitergespielt wurde
let koT=0;setInterval(()=>{if(!Konto.u||document.hidden)return;koT++;if(Konto.neu&&!S&&!UI.po){Konto.neu=0;return Konto.gleich()}koT%15?Date.now()-(Konto.zl||0)>15e3&&Konto.hoch():Konto.gleich()},4000);
document.addEventListener('visibilitychange',()=>{if(!Konto.u)return;document.hidden?Konto.hoch():Konto.gleich()});
if(store.sget('kontoneu')){store.sset('kontoneu','');setTimeout(()=>melde('Klub geladen','Du spielst mit dem neuesten Stand'),600)}
const koZ=(d,t)=>{const k=d.klub;return `<b>${esc(k.vn||'Ohne Namen')}</b><span>${Object.keys(k.c||{}).length} verschiedene Karten, ${zt(k.mu||0)} Münzen, Division ${k.s?.dv||10}</span>${t?`<small>Zuletzt gespielt ${new Date(t).toLocaleString('de-DE',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</small>`:''}`};
function vKontoW(){const o=Konto.w;if(!o)return '';return `<div class="ov"><div class="panel kow"><h2>Welcher Klub soll bleiben?</h2><p>Auf diesem Gerät und in deinem Konto liegen verschiedene Stände. Der andere wird ersetzt.</p>${Konto.fe?`<p class="err">${Konto.fe}</p>`:''}<button data-u="kow" data-v="0"><em>In deinem Konto</em>${koZ(o.d,o.t)}</button><button data-u="kow" data-v="1"><em>Auf diesem Gerät</em>${koZ({klub:K})}</button><button class="link" data-u="koraus">Nicht jetzt, wieder abmelden</button></div></div>`}
// Im Menü
function vKonto(){if(!Konto.an()||S)return '';const u=Konto.u;
 if(!u)return `<div class="kon"><button class="ggl" data-u="koein" ${Konto.bereit?'':'disabled'}><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>Mit Google anmelden</button><p class="hint">Dann ist dein Klub auf jedem Gerät derselbe. Gespeichert werden dein Klub, dein Spielername und die Adresse deines Google-Kontos bei Google Firebase. Löschen kannst du alles hier. Mehr dazu steht im <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutz</a>.</p>${Konto.fe?`<p class="err">${Konto.fe}</p>`:''}</div>`;
 return `<div class="kon"><p><b>Angemeldet</b><span>${esc(u.email||u.displayName||'')}</span><small>${Konto.fe||(Konto.lauf?'Gleiche ab …':Konto.m&&Konto.hash()===Konto.m.h?'Dein Klub ist gesichert':'Wird gleich gesichert')}</small></p>${Konto.lo?`<p class="err">Konto und gespeicherten Klub wirklich löschen? Auf diesem Gerät bleibt er.</p><div class="two"><button class="btn gold" data-u="kolo2">Löschen</button><button class="btn dark" data-u="kolo">Behalten</button></div>`:`<div class="two"><button class="btn dark" data-u="koraus">Abmelden</button><button class="btn dark" data-u="kolo">Konto löschen</button></div>`}</div>`}
Object.assign(KU,{koein(){if(Konto.bereit)Konto.rein()},koraus(){Konto.lo=0;if(Konto.w){Konto.w=null;Konto.m=null}Konto.raus()},kolo(){Konto.lo=!Konto.lo},kolo2(){Konto.lo=0;Konto.weg()},kow(v){Konto.wahl(+v)},
 // Vorlader für den Knopf, aufgerufen sobald das Menü offen ist
 kovor(){if(!Konto.an()||Konto.bereit||Konto.vl)return;Konto.vl=1;Konto.lib().then(()=>{Konto.bereit=1;render()},()=>{Konto.fe='Keine Verbindung';render()}).finally(()=>Konto.vl=0)}});
setTimeout(()=>Konto.start().then(()=>{if(Konto.lb)Konto.bereit=1}),300);
