// Wiederkehrende Bausteine der Oberfläche. Alle Funktionen liefern HTML-Text.
const UI={sel:null,ready:null,lost:false,menu:false,home:'start',err:'',pin:null,busy:false};
const j=v=>esc(JSON.stringify(v));
const btn=(t,a,v,cls='',p)=>`<button class="btn ${cls}" data-a="${a}" data-v="${j(v??null)}"${p!=null?` data-p="${p}"`:''}>${t}</button>`;
const bar=(c,cls='')=>c?`<div class="bar ${cls}" data-bar="${c.i}|${c.a}|${c.r}|${c.d}"><i></i></div>`:'';
const secs=c=>c?`<b class="secs" data-secs="${c.i}|${c.a}|${c.r}|${c.d}">${Math.ceil(left(c)/1000)}</b>`:'';
const FLAGS={};
fetch('packs/flags.json').then(r=>r.json()).then(a=>{for(const [k,v] of a)FLAGS[k]=URL.createObjectURL(new Blob([v],{type:'image/svg+xml'}));window.render?.()}).catch(e=>console.warn('Flaggen',e));
const flag=(n,cls='')=>`<img class="flag ${cls}" ${FLAGS[n]?`src="${FLAGS[n]}"`:''} alt="${esc(NAT[n]||'')}">`;
const natKey=Object.fromEntries(Object.entries(NAT).map(([k,v])=>[v,k]));natKey['Sowjetunion']='ru';
const clubKey=Object.fromEntries(Object.entries(CLUB).map(([k,v])=>[v,k]));
Object.assign(clubKey,{'Mönchengladbach':'BMG','Borussia Dortmund':'BVB','Schalke 04':'S04','FC Augsburg':'FCA','VfL Wolfsburg':'WOB','FC St. Pauli':'STP','VfL Bochum':'BOC','VfB Stuttgart':'VFB','Hoffenheim':'TSG','OSC Lille':'LIL','AS Monaco':'ASM','1. FC Nürnberg':'FCN','Karlsruher SC':'KSC'});
function crest(name,cls=''){const k=clubKey[name],c=CC[k]||['#3a342e','#e9d9a8'];const s=k&&CLUB[k]?({FCB:'FCB',KOE:'FC',RMA:'RM',BAR:'FCB',MCI:'MC',MUN:'MU',JUV:'J',INT:'IM',ACM:'ACM'}[k]||k):name.replace(/[^A-ZÄÖÜ0-9]/g,'').slice(0,3)||name.slice(0,2).toUpperCase();
  return `<svg class="crest ${cls}" viewBox="0 0 40 46" aria-hidden="true"><path d="M3 3h34v22c0 10-9 15-17 18C12 40 3 35 3 25z" fill="${c[0]}" stroke="#d4af37" stroke-width="2"/><path d="M3 3h17v40C12 40 3 35 3 25z" fill="#fff" opacity=".1"/><text x="20" y="25" text-anchor="middle" font-size="${s.length>2?13:16}" font-weight="800" fill="${c[1]}">${esc(s)}</text></svg>`}
// Trikot als Avatar
const PATS=['Einfarbig','Längsstreifen','Querstreifen','Schärpe','Halbiert'];
let jid=0;
// Persönliches Trikot: gibt es nur mit dem geheimen Code. Hier liegt nur ein Prüfwert, daraus lässt sich der Code nicht zurückrechnen.
const DK=13,DKH='f4843727038b55e46ca6ae8dfdb8938b8c607ecdbb393b8d6648bcf7ca59ff6a';
function sha(s){const r=(x,n)=>x>>>n|x<<32-n,K=[],H=[];for(let n=2;K.length<64;n++){let p=1;for(let i=2;i*i<=n;i++)if(n%i===0){p=0;break}if(p){const f=x=>(x-Math.floor(x))*4294967296|0;if(H.length<8)H.push(f(Math.sqrt(n)));K.push(f(Math.cbrt(n)))}}
  const b=[...new TextEncoder().encode(s)],l=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);b.push(0,0,0,0,l>>>24,l>>>16&255,l>>>8&255,l&255);
  for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<64;i++){if(i<16)w[i]=b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3];else{const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(r(x,7)^r(x,18)^x>>>3)+w[i-7]+(r(y,17)^r(y,19)^y>>>10)|0}}
    let [A,B,C,D,E,F,G,I]=H;for(let i=0;i<64;i++){const t=I+(r(E,6)^r(E,11)^r(E,25))+(E&F^~E&G)+K[i]+w[i]|0,u=(r(A,2)^r(A,13)^r(A,22))+(A&B^A&C^B&C)|0;I=G;G=F;F=E;E=D+t|0;D=C;C=B;B=A;A=t+u|0}
    [A,B,C,D,E,F,G,I].forEach((v,i)=>H[i]=H[i]+v|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const dkOk=p=>typeof p==='string'&&p.length===64&&sha(p)===DKH;
const dkMine=()=>{const p=store.get('dk');return dkOk(p)?p:null};
function dkCode(c){const p=sha('flutlicht-trikot:'+String(c).toUpperCase().replace(/[^A-Z0-9]/g,''));if(!dkOk(p))return false;store.set('dk',p);return true}
function jerseyDK(cls){const i='k'+(++jid%4000),g=`url(#${i}g)`;
  return `<svg class="jersey dk ${cls}" viewBox="0 0 112 104" aria-hidden="true"><defs><clipPath id="${i}"><path d="M38 6c4 9 32 9 36 0l22 9 13 25-17 9-6-9v57H26V40l-6 9-17-9 13-25z"/></clipPath><linearGradient id="${i}g" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#fbeeb8"/><stop offset=".45" stop-color="#d9b23c"/><stop offset="1" stop-color="#9a741d"/></linearGradient></defs>
  <g clip-path="url(#${i})"><path d="M0 0h112v104H0z" fill="#0d0b09"/><g fill="${g}">${[8,18,29,38.2,47.4,56.600,65.800,75,84,93,102].map(x=>`<path d="M${x-1.3} 0h2.600v104h-2.600z"/>`).join('')}</g><path d="M26 92h60v5H26z" fill="${g}"/><path d="M3 40l17 9 2-3.500L5 36.500zM109 40 92 49l-2-3.500 17-9z" fill="${g}"/><path d="M86 0h26v104H86z" fill="#000" opacity=".16"/></g>
  <path d="M38 6c4 9 32 9 36 0" fill="none" stroke="${g}" stroke-width="4"/><g fill="${g}" text-anchor="middle" font-weight="900" stroke="#0d0b09" stroke-width="5.5" stroke-linejoin="round" paint-order="stroke"><text x="56" y="42" font-size="12.500" textLength="50" lengthAdjust="spacingAndGlyphs">DETAIL</text><text x="56" y="53.500" font-size="12.500" textLength="50" lengthAdjust="spacingAndGlyphs">KINGS</text><text x="56" y="89" font-size="42">13</text></g></svg>`}
function jersey(c,n,pat=0,cls='',col2='#14110d'){if(+pat===DK)return jerseyDK(cls);const id='j'+(++jid%4000);
  const p={1:'<path d="M34 10h9v82h-9zM52 10h9v82h-9zM70 10h9v82h-9z"/>',2:'<path d="M20 34h72v11H20zM20 58h72v11H20zM20 82h72v11H20z"/>',3:'<path d="M26 12 40 6l52 78v16H84z"/>',4:'<path d="M56 0h50v100H56z"/>'}[pat]||'';
  return `<svg class="jersey ${cls}" viewBox="0 0 112 104" aria-hidden="true"><defs><clipPath id="${id}"><path d="M38 6c4 9 32 9 36 0l22 9 13 25-17 9-6-9v57H26V40l-6 9-17-9 13-25z"/></clipPath></defs><g clip-path="url(#${id})"><path d="M0 0h112v104H0z" fill="${c}"/><g fill="${col2}" opacity=".55">${p}</g><path d="M72 0h40v104H78z" fill="#000" opacity=".17"/><path d="M0 0h32l-6 104H0z" fill="#fff" opacity=".09"/></g><path d="M38 6c4 9 32 9 36 0" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4"/><text x="56" y="72" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" stroke="#000" stroke-opacity=".35" stroke-width="5" paint-order="stroke">${esc(n)}</text></svg>`}
// Spielerbild: Foto, sonst Trikot in Landesfarbe
const NCOL={de:'#e9e6df',br:'#e8c531',ar:'#86bfe8',fr:'#2b3f8f',es:'#b3202c',it:'#2666b8','gb-eng':'#e9e6df',nl:'#e8792b',pt:'#a81f2e',be:'#c0242e',hr:'#d43a3a',pl:'#e9e6df',at:'#c8202f',ch:'#d02030',tr:'#c81f2c',us:'#e9e6df',no:'#b82233',dk:'#c0202e',se:'#e8c531',co:'#e8c531',uy:'#6fb0e0',ma:'#a8202c',jp:'#1f3f94',kr:'#c8303a'};
function face(name,cls=''){const ph=photo(name),p=byName[name];
  if(ph)return `<span class="face ${cls}"><img src="${ph}" alt=""></span>`;
  return `<span class="face ${cls} nf">${p?flag(p.nat):''}${jersey(NCOL[p?.nat]||'#8a7440',p?.pos?.[0]||'','0')}</span>`}
function pic(x,name){if(x==='p')return face(name,'sm');if(x==='n'&&natKey[name])return `<span class="face sm fl">${flag(natKey[name])}</span>`;if(x==='c')return `<span class="face sm cr">${crest(name)}</span>`;return ''}

const pn=i=>esc(PT()[i]?.n||'?');
const pc=i=>COL[PT()[i]?.c??0];
const heart=on=>`<svg class="heart ${on?'on':''}" viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.5A5.6 5.6 0 0 1 12 4a5.6 5.6 0 0 1 11 2.5C23 11 19 15 12 21z"/></svg>`;
function tiles(f){return `<div class="tiles n${N()} ${N()>4?'many':''}">${PT().map((p,i)=>{const o=f(i)||{};
  return `<div class="tile ${o.hl?'hl':''} ${o.out?'out':''} ${o.win?'win':''}" style="--c:${COL[p.c]}" data-k="t${i}">
   <div class="pic">${jersey(COL[p.c],p.num,p.pat)}${o.tag?`<span class="tag">${o.tag}</span>`:''}${o.card?'<span class="red"></span>':''}${o.lives!=null?`<span class="lives">${range(o.max||2).map(k=>heart(k<o.lives)).join('')}</span>`:''}${!p.on&&i?'<span class="off">offline</span>':''}</div>
   <div class="nm"><span>${esc(p.n)}${i===myU()&&!LOCAL?' <small>du</small>':''}</span>${o.score!=null?`<b>${o.score}</b>`:''}</div>${p.m?`<div class="mem">${p.m.map(k=>esc(S.pl[k]?.n||'?')).join(', ')}</div>`:''}${o.sub?`<div class="sub">${o.sub}</div>`:''}</div>`}).join('')}</div>`}
const waitRev=g=>g.r?`<div class="nextrow">${btn('Weiter','next',g.r.i,'gold')}${bar(g.r)}</div>`:'';

// Buzzer-Bereich
function buzzer(g){const b=g.b;if(!b||g.r)return '';
  if(b.w>=0){const mine=LOCAL||b.w===MU();
    return `<div class="answer" style="--c:${pc(b.w)}"><div class="who"><b>${pn(b.w)}</b> antwortet ${secs(b.c)}</div>${bar(b.c)}${mine?`<form data-f="say" data-p="${b.w}" data-k="f${b.c.i}"><input id="ans${b.c.i}" class="auto" maxlength="60" placeholder="Antwort eintippen" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Antworten</button></form><button class="link" data-a="pass" data-v="null" data-p="${b.w}">Passen</button>`:''}</div>`}
  if(!b.o)return '';
  if(LOCAL)return `<div class="buzzers">${PT().map((p,i)=>`<button class="buzz mini" style="--b:${COL[p.c]}" data-a="buzz" data-p="${i}" ${b.out.includes(i)?'disabled':''}>${esc(p.n)}</button>`).join('')}</div>`;
  const no=MU()<0||b.out.includes(MU());
  return `<div class="buzzers"><button class="buzz" data-a="buzz" ${no?'disabled':''}>${no?'Raus':'Buzz'}</button><span class="hint">${no?'Du bist bei dieser Frage raus':matchMedia('(hover:hover)').matches?'Klicken oder Leertaste':''}</span></div>`}
const attempts=g=>g.att?.length?`<div class="atts">${g.att.map(a=>`<span class="${a[2]?'ok':'no'}" style="--c:${pc(a[0])}"><b>${pn(a[0])}</b> ${esc(a[1])} <i>${a[2]?'+'+a[3]:a[4]?'−'+a[4]:'0'}</i></span>`).join('')}</div>`:'';
// Geheime Runden am gemeinsamen Gerät: erst weiterreichen
function secretFor(g,key,view){
  if(!LOCAL)return view(MU());
  const i=PT().findIndex((_,k)=>!g.in[k]);if(i<0)return '';
  const k=key+':'+i;if(UI.ready!==k)return `<div class="cover cut" style="--c:${pc(i)}">${jersey(pc(i),PT()[i].num,PT()[i].pat)}<h2>${pn(i)} ist dran</h2><p>Gebt das Gerät weiter. Die anderen gucken weg.</p><button class="btn gold" data-u="ready" data-v="${j(k)}">Ich bin bereit</button></div>`;
  return view(i)}
