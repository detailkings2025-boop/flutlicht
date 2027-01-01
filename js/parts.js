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
function jersey(c,n,pat=0,cls='',col2='#14110d'){const id='j'+(++jid%4000);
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
