// Kleine Helfer: Text, Zufall, Antwortprüfung, Gedächtnis, Ton, DOM-Abgleich
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const seeded=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const range=n=>[...Array(n).keys()];
const num=x=>String(x).replace('.',',');

const store={
  get(k,d=null){try{const v=localStorage.getItem('fl_'+k);return v==null?d:JSON.parse(v)}catch{return d}},
  set(k,v){try{localStorage.setItem('fl_'+k,JSON.stringify(v))}catch{}},
  sget(k){try{return sessionStorage.getItem('fl_'+k)}catch{return null}},
  sset(k,v){try{sessionStorage.setItem('fl_'+k,v)}catch{}}
};

// Gedächtnis: Jede gezeigte Frage bekommt eine laufende Nummer. Gezogen wird immer zuerst,
// was noch nie dran war, danach das, was am längsten her ist.
const seen=store.get('seen',{});let seenN=store.get('seenN',1);
function markSeen(pool,id){const k=pool+':'+id;if(markSeen.last===k)return;markSeen.last=k;seen[k]=++seenN;store.set('seen',seen);store.set('seenN',seenN)}
function draw(pool,ids,n){return shuffle(ids).sort((a,b)=>(seen[pool+':'+a]||0)-(seen[pool+':'+b]||0)).slice(0,n)}

// Antwortprüfung mit Tippfehler-Toleranz
const WORDS={null:0,ein:1,eins:1,eine:1,einmal:1,zwei:2,zweimal:2,drei:3,dreimal:3,vier:4,viermal:4,fuenf:5,fuenfmal:5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,zwoelf:12};
const norm=s=>String(s||'').toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ø/g,'o').replace(/ł/g,'l').replace(/đ/g,'d').replace(/ı/g,'i').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
// zweite Schreibweise ohne Umlaut-e: "Muller" zählt wie "Müller"
const flat=s=>s.replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u');
function lev(a,b){if(Math.abs(a.length-b.length)>3)return 9;let p=range(b.length+1);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const tol=n=>n<=3?0:n<=6?1:n<=11?2:3;
const STOP=new Set('der die das den dem des ein eine einen in im am an auf fc sv vfb vfl sc 1 von zu nach bei mit gegen es war ist'.split(' '));
function same(a,b){a=norm(a);b=norm(b);if(!a||!b)return false;
  const da=a.match(/\d+/g),db=b.match(/\d+/g);
  const na=da?.[0]??(WORDS[a.split(' ')[0]]??null);
  if(db&&/^\d+( [a-z]+)?$/.test(b))return na!=null&&+na===+db[0]&&(!da||da.length===1);
  if(db&&da&&db.join()!==da.join())return false;
  if(a===b)return true;
  const x=flat(a),y=flat(b);if(lev(x,y)<=tol(Math.min(x.length,y.length)))return true;
  const strip=s=>s.split(' ').filter(w=>!STOP.has(w));const xs=strip(x),ys=strip(y);
  if(!xs.length||!ys.length)return false;
  if(lev(xs.join(' '),ys.join(' '))<=tol(ys.join(' ').length))return true;
  if(ys.join('').length>3)for(let i=0;i+ys.length<=xs.length;i++){const w=xs.slice(i,i+ys.length).join(' ');if(lev(w,ys.join(' '))<=Math.min(2,tol(w.length)))return true}
  return false}
// Vereine: Wer einen anderen Verein nennt, liegt falsch, auch wenn ein Wort passt ("Inter Mailand" ist nicht "Milan", "Real Sociedad" nicht "Real")
let VAL=null;const VGEN=new Set('real city united union inter hertha berlin paris tsg vfb eintracht werder athletic villa om ol lfc fcb'.split(' '));
function fremd(txt,alts){if(!VAL){VAL=new Map();for(const c in CLUB)for(const a of ca(c)){const k=flat(norm(a));VAL.set(k,(VAL.get(k)||new Set()).add(c))}}
  const A=alts.map(a=>flat(norm(a))),me=new Set(A.flatMap(a=>[...(VAL.get(a)||[])]));if(!me.size)return false;
  const t=flat(norm(txt)),own=Math.min(...A.map(a=>lev(t,a)));if(!own)return false;
  for(const [k,s] of VAL){const d=lev(t,k);if(d<own&&d<=tol(Math.min(t.length,k.length))&&![...s].some(c=>me.has(c)))return true}
  return t.includes(' ')&&!alts.some(a=>!VGEN.has(norm(a))&&same(txt,a))}
const match=(txt,alts)=>alts.some(a=>same(txt,a))&&!fremd(txt,alts);
// Namen: ganzer Name oder Nachname oder hinterlegte Spitznamen
function nameAlts(n){const p=n.split(' ');const r=[n];if(p.length>1){r.push(p.slice(1).join(' '));r.push(p[p.length-1])}return r}

// Töne (WebAudio, keine Dateien)
const snd={on:store.get('snd',true),ctx:null,
  beep(f,d=.12,t='sine',v=.12,w=0){if(!this.on)return;try{const c=this.ctx||=new (window.AudioContext||webkitAudioContext)();if(c.state==='suspended')c.resume();const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d)}catch{}},
  buzz(){this.beep(190,.32,'sawtooth',.13);this.beep(380,.3,'square',.05)},
  ok(){[523,659,784,1047].forEach((f,i)=>this.beep(f,.2,'triangle',.14,i*.08))},
  no(){this.beep(180,.28,'sawtooth',.1);this.beep(130,.42,'sawtooth',.1,.16)},
  tick(){this.beep(920,.04,'square',.035)},
  pop(){this.beep(620,.07,'triangle',.09)},
  bid(){this.beep(740,.08,'triangle',.12);this.beep(988,.1,'triangle',.1,.06)},
  hammer(){this.beep(150,.12,'square',.2);this.beep(95,.22,'square',.2,.13)},
  whistle(){[0,.2,.4].forEach((w,i)=>{this.beep(2350,i==2?.5:.13,'square',.035,w);this.beep(2420,i==2?.5:.13,'sine',.06,w)})},
  goal(){[392,523,659,784].forEach((f,i)=>this.beep(f,.35,'sawtooth',.05,i*.05));this.beep(70,.5,'sine',.2)}};

// DOM-Abgleich: neue Ansicht einspielen, ohne Eingaben, Animationen oder Leinwände zu verlieren
function morph(el,html){const t=document.createElement(el.tagName);t.innerHTML=html;kids(el,t)}
function kids(a,b){
  const keyed={};for(const c of a.children)if(c.dataset?.k)keyed[c.dataset.k]=c;
  let cur=a.firstChild;
  for(const n of [...b.childNodes]){
    const k=n.dataset?.k;let o=null;
    if(k&&keyed[k]){o=keyed[k];delete keyed[k]}
    else if(!k&&cur&&!cur.dataset?.k&&cur.nodeName===n.nodeName)o=cur;
    if(o){if(o!==cur)a.insertBefore(o,cur);else cur=cur.nextSibling;one(o,n)}
    else a.insertBefore(n,cur);
  }
  while(cur){const x=cur.nextSibling;a.removeChild(cur);cur=x}
}
function one(o,n){
  if(o.nodeType!==1){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
  for(const x of [...o.attributes])if(!n.hasAttribute(x.name)&&!x.name.startsWith('data-x'))o.removeAttribute(x.name);
  for(const x of n.attributes)if(o.getAttribute(x.name)!==x.value)o.setAttribute(x.name,x.value);
  if(o.dataset.keep!==undefined||o.nodeName==='INPUT')return;
  kids(o,n);
}
