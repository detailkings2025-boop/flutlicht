// ===== Galerie: Wer einmal im Klub war, bleibt für immer drin. Dazu Belohnungen fürs Sammeln =====
// K.c = Karten im Klub, K.gx = Karten, die es mal waren (kWeg in klub.js), K.gb = abgeholte Stufen je Ziel (Bitmaske),
// K.vt = Vereinstrikots, K.gs = Verein, den der Markt für mich sucht, K.alb = komplette Vereine (Trophäe)
// Ziele: 'v|Liga|Verein', 'x|Gruppe' (Icons, Heroes, Events) und 'sam' (alle Karten zusammen). Stufe = [Anzahl, Münzen, Packs, Trikot]
const SAM=[[100,300,['gold']],[250,500,['premium']],[500,1000,['premium','premium']],[1000,2000,['spez']],[1500,2500,['event']],[2000,3000,['spez','spez'],'e:sammler'],[3000,5000,['legende','legende']],[4500,7500,['event','legende']],[6500,10000,['legende','event']],[9000,15000,['walk']],[12000,20000,['walk','legende']],[16000,30000,['walk','walk']]];
const galL=key=>{const [a,b,c]=key.split('|'),A=album();return a==='v'?A.L[b]?.[c]||[]:a==='x'?A.x[b]||[]:null};
// Der Lohn bleibt immer unter dem, was die Karten wirklich kosten: Kaufpreis minus das, was man beim Weiterverkaufen zurückbekommt.
// GPW = Marktwert je Pack, gemessen mit werkzeug/aufstieg.js. Ohne Event-Pack, dessen Wert hängt am laufenden Event
const GPW=[['walk',45000],['legende',11000],['spez',8000],['premium',2600],['gold',900],['silber',150],['bronze',70]],GZC={};
function galZ(key){return GZC[key]||=(()=>{if(key==='sam')return SAM;const l=galL(key),n=l.length,[a,b,c]=key.split('|');if(a==='v'&&n<11)return [];if(b==='goat')return [[n,20000,['walk']]];
 const k=l.map(p=>mKauf(p)-.95*mWert(p)).sort((x,y)=>x-y),bis=m=>k.slice(0,m).reduce((x,y)=>x+y,0),mz=x=>{const s=x<500?50:x<3000?100:500;return Math.floor(x/s)*s};let aus=0;
 const st=(m,an,mx,pa,tr)=>{const r=Math.max(0,bis(m)*.75-aus),g=clamp(mz(r*an),0,mx),p=pa?GPW.slice(pa-1).find(x=>x[1]<=r-g)?.[0]:0;aus+=(g||(p?0:50))+(p?GPW.find(x=>x[0]===p)[1]:0);return[m,g||(p?0:50),p?[p]:[],...(tr?[tr]:[])]};
 return a==='x'?[.1,.25,.5,1].map((q,i)=>st(Math.ceil(n*q),.3,[500,1500,4000,15000][i],[4,3,2,1][i])):[st(Math.ceil(n/3),.4,500),st(Math.ceil(n*2/3),0,0,4),st(n,.35,5000,1,'v:'+c)].map((z,i)=>{
 // In den fünf großen Ligen gibt es für einen ganzen Verein mindestens 1.000 Münzen und ein Gold-Pack. Der Markt zeigt nur sechs Karten je Fenster, deshalb lohnt sich das nicht zum Abfarmen
 if(i===2&&vor5.includes(b)){z[1]=Math.max(1000,z[1]);if(['silber','bronze',undefined].includes(z[2][0]))z[2]=['gold']}return z})})()}
const galN=()=>new Set([...Object.keys(K.c),...Object.keys(K.gx||{})].filter(k=>KKEY[k]!=null)).size;
const galH=key=>key==='sam'?galN():hatZ(galL(key)),galHat=(key,i)=>(K.gb?.[key]||0)>>i&1;
const galNm=key=>{const [a,b,c]=key.split('|');return a==='v'?CLUB[c]:a==='x'?albN(b):'Deine Galerie'};
// Beim ersten Mal: Was sich noch nachweisen lässt, kommt in die Galerie. Komplette Vereine von früher haben ihr Pack schon, das Trikot gibt es nachträglich
function galInit(){if(K.gb)return;K.gb={};K.vt||={};K.gx||={};for(const k of [...(K.ml||[]).map(x=>x.k),...Object.keys(K.mb||{})])if(!K.c[k]&&KKEY[k]!=null)K.gx[k]=1;
 const A=album();for(const k in A.L)for(const v in A.L[k])if(K.alb[k+v]){K.gb[`v|${k}|${v}`]=4;K.vt[v]=1}saveK()}
// Alle Stufen, die gerade abgeholt werden können. Wird nur neu gerechnet, wenn sich etwas geändert hat (saveK setzt GALC zurück)
let GALC=null,GALM=null;window.galAlt=()=>{GALC=null};
function galOff(){if(GALC)return GALC;galInit();const A=album(),o=[],seh=key=>{const Z=galZ(key);if(!Z.length)return;const h=galH(key);Z.forEach((z,i)=>{if(h>=z[0]&&!galHat(key,i))o.push([key,i])})};seh('sam');for(const k in A.L)for(const v in A.L[k])seh(`v|${k}|${v}`);for(const k in A.x)seh('x|'+k);return GALC=o}
function albPruef(){GALC=null;const A=album();let neu=0;for(const k in A.L)for(const v in A.L[k]){const l=A.L[k][v];if(!K.alb[k+v]&&l.length>10&&hatZ(l)===l.length){K.alb[k+v]=1;neu=1}}if(neu)saveK();
 const o=galOff(),s=new Set(o.map(x=>x.join()));if(GALM){const n=o.filter(x=>!GALM.has(x.join()));if(n.length===1){const [key,i]=n[0],z=galZ(key)[i];melde(key==='sam'?`${zt(z[0])} Karten gesammelt`:i===galZ(key).length-1?`${galNm(key)} komplett!`:`${galNm(key)}: ${z[0]} Karten`,'Belohnung wartet in der Galerie',i===galZ(key).length-1)}else if(n.length)melde(`${n.length} Belohnungen`,'Sie warten in der Galerie',1)}GALM=s}
// Abholen. Gibt die Münzen zurück
function galHol(key,i){const z=galZ(key)[i];if(!z||galHat(key,i)||galH(key)<z[0])return 0;K.gb[key]=(K.gb[key]||0)|1<<i;K.p.push(...z[2]);
 if(z[3]){const [a,b]=[z[3].slice(0,1),z[3].slice(2)],T=a==='v'?K.vt||={}:K.ek;if(!T[b]){T[b]=1;UI.nk=a==='v'?z[3]:b}}return z[1]}
// --- Trikots ---
const vtMeine=()=>Object.keys(K.vt||{}).filter(v=>CLUB[v]).map(v=>'v:'+v),kitN=p=>p.slice(0,2)==='e:'?EKIT[p.slice(2)][6]:`Trikot ${CLUB[p.slice(2)]}`;
// --- Anzeige ---
const galLohn=z=>[z[1]?muz(z[1]):'',...z[2].map(t=>vPack(t)),z[3]?jersey('',store_me.num,z[3]):''].join('');
const galTx=z=>[z[1]?`${zt(z[1])} Münzen`:'',...z[2].map(t=>PKS[t].n),z[3]?kitN(z[3]):''].filter(Boolean).join(', ');
function vGalStuf(key){galInit();const Z=galZ(key),h=galH(key);if(!Z.length)return '';return `<div class="gst">${Z.map((z,i)=>{const w=galHat(key,i),ok=!w&&h>=z[0];return `<div class="${w?'da':ok?'hol':''}" data-k="gs${i}" aria-label="${z[0]} Karten: ${esc(galTx(z))}"><small>${i===Z.length-1?'Alle':z[0]} ${i===Z.length-1?z[0]:'Karten'}</small><span>${galLohn(z)}</span>${w?'<em>Abgeholt</em>':ok?`<button class="btn gold" data-u="ghol" data-v="${key}" data-n="${i}">Abholen</button>`:`<em>Noch ${zt(z[0]-h)}</em>`}</div>`}).join('')}</div>`}
function vGalKopf(){galInit();const n=galN(),o=galOff(),i=SAM.findIndex((z,i)=>!galHat('sam',i)),z=SAM[i],v=i>0?SAM[i-1][0]:0;
 return `<div class="gko"><div><h2>${zt(n)} <small>Karten gesammelt</small></h2><p>Wer einmal da war, bleibt hier, auch nach dem Verkauf oder einer SBC.</p></div>${z?`<div class="gkn"><span>${galLohn(z)}</span><div>${fort2(Math.min(n,z[0])-v,z[0]-v)}<small>${n>=z[0]?'Belohnung bereit':`Noch ${zt(z[0]-n)} bis zur nächsten Belohnung`}</small></div></div>`:''}${o.length?`<button class="btn gold wide" data-u="gall">${o.length>1?`Alle ${o.length} Belohnungen abholen`:'Belohnung abholen'}</button>`:''}</div>`}
// Vereine, bei denen am wenigsten fehlt
function galNah(n){const A=album(),o=[];for(const k in A.L){if(K.fr===0&&k[0]==='w')continue;for(const v in A.L[k]){const l=A.L[k][v],h=hatZ(l);if(l.length>10&&h<l.length)o.push([h/l.length+(vor5.includes(k)?.04:0),k,v,h,l.length])}}return o.sort((a,b)=>b[0]-a[0]).slice(0,n)}
const vor5=['de','en','es','it','fr'];
function vVKits(){const m=vtMeine();return `<div class="ekh"><h2>Vereinstrikots</h2><p>Mach in der Galerie einen Verein komplett, dann gehört dir sein Trikot.</p></div><div class="ekg">${m.map(p=>{const an=store_me.pat===p;return `<button data-u="ekan" data-v="${p}" class="${an?'on':''}" data-k="vk${p.slice(2)}">${jersey('',store_me.num,p)}<b>${CLUB[p.slice(2)]}</b><small>${an?'Trägst du gerade':'Anziehen'}</small></button>`}).join('')}${galNah(6).map(([,k,v,h,n])=>K.vt?.[v]?'':`<button data-u="gzu" data-v="${k}|${v}" class="zu" data-k="vz${k}${v}">${jersey('',store_me.num,'v:'+v)}<b>${CLUB[v]}</b><small>${h} von ${n} Karten</small></button>`).join('')}</div>`}
// --- Markt für die Galerie: bis zu sechs Karten, die bei einem Verein noch fehlen. Den Verein sucht man sich aus, sonst der, bei dem am wenigsten fehlt ---
function galBau(m){const s=K.gs?.split('|'),fehl=(k,v)=>(album().L[k]?.[v]||[]).filter(p=>!kHat(p.key)),z=s&&fehl(...s).length?s:galNah(1)[0]?.slice(1,3);if(!z)return m.g={v:'',l:[]};const l=fehl(...z),o=[];
 while(o.length<6&&l.length){const p=zieh(l,p=>Math.exp(-Math.max(0,p.r-72)/5));l.splice(l.indexOf(p),1);o.push([p.key,mKauf(p,1+Math.random()*.15),0])}return m.g={v:z.join('|'),l:o}}
function mGal(){const m=markt();if(!m.g){galBau(m);saveK()}return m.g}
function vMGal(){const g=mGal(),[k,v]=g.v.split('|');if(!v)return '';const l=album().L[k]?.[v];if(!l)return '';const h=hatZ(l),nx=K.gs&&K.gs!==g.v?K.gs.split('|')[1]:'';
 return `<div class="ldk gmk"><button data-u="gzu" data-v="${g.v}" aria-label="${CLUB[v]} in der Galerie öffnen">${crest(CLUB[v])}</button><div><h2>Für deine Galerie</h2><p>${CLUB[v]}, ${h} von ${l.length}. ${nx?`Danach kommt ${CLUB[nx]}`:'Anderen Verein suchst du in der Galerie aus'}</p></div></div><div class="mgr2">${g.l.map(x=>mKn(x)).join('')}</div>`}
const galSuch=key=>{const g=K.mk?.w===mFen()&&K.mk.g;return g&&g.v===key?2:K.gs===key?1:0};
Object.assign(KU,{ghol(v,b){const m=galHol(v,+b.dataset.n);GALC=null;plusMu(m);snd.muenz?.();toastK(`${galTx(galZ(v)[+b.dataset.n])}${m?'':' liegt bereit'}`)},
 gall(){let m=0,p=K.p.length;for(const [key,i] of [...galOff()])m+=galHol(key,i);GALC=null;plusMu(m);snd.muenz?.();p=K.p.length-p;toastK(`+${zt(m)} Münzen${p?`, ${p} ${p>1?'Packs liegen':'Pack liegt'} bereit`:''}`)},
 gzu(v){const [k,c]=v.split('|');KU.kt('samm');UI.sa=1;UI.al=k;UI.av=c;albHin(1);scrollTo(0,0)},
 // Einmal je Fenster darf sofort gewechselt werden, danach gilt die Wahl ab den nächsten Angeboten. Sonst könnte man sich alle Vereine durchklicken
 gsu(v){K.gs=v;const m=markt();if(!m.g||!m.gw&&!m.g.l.some(x=>x[2])){m.gw=1;galBau(m);saveK();KU.kt('markt');UI.mt='k';toastK('Der Markt hat Karten für dich');return}saveK();toastK(`Gemerkt. Neue Karten gibt es ${mRest()}`)}});
setTimeout(()=>albPruef(),1800);
