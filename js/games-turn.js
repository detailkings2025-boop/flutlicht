// ===== Fragenhagel =====
G.hagel={rot:g=>g.i,name:'Fragenhagel',tag:'Alle antworten gleichzeitig',
 rules:['Jede Frage geht an alle gleichzeitig. Tippt geheim eure Antwort.','Dann deckt die App alle Antworten auf und prüft sie.','Jede richtige Antwort zählt 1 Punkt.'],
 opts:[['n','Fragen',[[10,'10 kurz'],[20,'20'],[30,'30 lang']],1]],
 start(g,o){g.q=draw('h',range(HAGEL.length),o.n);g.i=0;this.go(g)},
 go(g){g.in={};g.ans=null;g.t=mk(LOCAL?120000:30000);g.ph='q';secret.h={}},
 act(g,p,t,v){if(t!=='ans'||g.ph!=='q'||g.in[p])return false;const s=String(v||'').slice(0,40).trim();secret.h[p]=s;g.in[p]=1;fx(g,'pop');if(LOCAL&&g.in)g.t=mk(120000);if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const a=HAGEL[g.q[g.i]].a;g.ans=PT().map((_,i)=>secret.h[i]||'');g.ok=g.ans.map(x=>x&&match(x,a)?1:0);g.ok.forEach((o,i)=>g.sc[i]+=o);g.ph='rev';g.r=mk(8000);fx(g,g.ok.some(Boolean)?'ok':'no')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||(!p.on&&i)))){this.rev(g);return true}},
 right:g=>`Frage ${g.i+1} / ${g.q.length}`,
 view(g){const q=HAGEL[g.q[g.i]];markSeen('h',q.id);
  const top=`<div class="dots">${g.q.map((_,i)=>`<i class="${i<g.i?'d':i===g.i?'n':''}"></i>`).join('')}</div>`;
  const row=tiles(i=>({score:g.sc[i],hl:g.ph==='q'?!!g.in[i]:!!g.ok[i],tag:g.ph==='q'&&g.in[i]?'abgegeben':''}));
  if(g.ph==='rev')return top+`<div class="card q"><header><span>Fußball</span></header><h2 class="s">${esc(q.f)}</h2><div class="sol"><small>Lösung</small><strong>${esc(q.a[0])}</strong></div></div>
   <div class="given n${N()}">${g.ans.map((a,i)=>`<div class="${g.ok[i]?'ok':'no'}" style="--c:${pc(i)}"><b>${a?esc(a):'–'}</b><span>${g.ok[i]?'+1':'0'}</span></div>`).join('')}</div>${waitRev(g)}${row}`;
  return top+secretFor(g,'h'+g.t.i%1e6+'.'+g.i,i=>`<div class="card q"><header><span>Fußball</span>${secs(g.t)}</header><h2>${esc(q.f)}</h2>${bar(g.t)}</div>${i<0?'':g.in[i]?`<div class="done">Abgegeben. Warte auf die anderen.</div>`:`<form class="big" data-f="ans" data-p="${i}" data-k="h${g.i}.${i}"><input id="h${g.i}-${i}" class="auto" maxlength="40" placeholder="Deine Antwort" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Abgeben</button></form>`}`)+row}};
// Geheime Antworten bleiben beim Gastgeber, bis aufgedeckt wird
const secret={h:{},w:{},e:{},i:{}};

// ===== Es ist die Liste =====
G.liste={rot:g=>Math.floor((g.tc||0)/N()),name:'Es ist die Liste',tag:'Reihum die Liste füllen',
 rules:['Nennt reihum einen Eintrag der Liste. Jeder Treffer bringt 1 Punkt.','Falsch oder zu langsam kostet ein Herz. Jeder hat zwei.','Wer als Letzter übrig bleibt, bekommt 3 Extrapunkte.'],
 opts:[['n','Listen',[[1,'1 kurz'],[2,'2'],[3,'3 lang']],1]],
 start(g,o){g.L=draw('l',range(LISTS.length),o.n);g.li=0;g.turn=rnd(N());this.go(g)},
 go(g){g.f={};g.lv=PT().map(()=>2);g.last=null;g.ph='q';g.c=mk(30000)},
 act(g,p,t,v){if(g.ph!=='q'||p!==g.turn)return false;if(t==='pass'){this.miss(g,'gepasst');return}
  if(t!=='say')return false;const s=String(v||'').trim().slice(0,40);if(!s)return false;const E=LISTS[g.L[g.li]].e;
  // erst exakte Treffer, dann mit Tippfehler-Toleranz
  let i=E.findIndex((e,k)=>g.f[k]==null&&e.al.some(a=>norm(a)===norm(s)));if(i<0)i=E.findIndex((e,k)=>g.f[k]==null&&match(s,e.al));
  if(i>=0){g.f[i]=p;g.sc[p]++;g.last=[p,E[i].n,1,i];fx(g,'ok');if(Object.keys(g.f).length===E.length)return this.end(g);this.pass(g);return}
  if(E.some(e=>match(s,e.al))){g.last=[p,s,2];fx(g,'tick');g.c=mk(Math.max(8000,left(g.c)));return}
  this.miss(g,s)},
 miss(g,s){const p=g.turn;g.lv[p]--;g.last=[p,s,0];fx(g,'no');const al=PT().map((_,i)=>i).filter(i=>g.lv[i]>0);if(al.length<=1){if(al.length)g.sc[al[0]]+=3;g.sv=al[0]??-1;return this.end(g)}this.pass(g)},
 pass(g){g.turn=nextP(g.turn,i=>g.lv[i]>0);g.c=mk(30000)},
 end(g){g.ph='rev';g.r=mk(25000)},
 next(g){g.li++;if(g.li>=g.L.length)return finish(g);g.turn=(g.turn+1)%N();this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){this.miss(g,'Zeit abgelaufen');return true}},
 right:g=>`Liste ${g.li+1} / ${g.L.length}`,
 view(g){const L=LISTS[g.L[g.li]];markSeen('l',L.id);const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn),n=Object.keys(g.f).length;
  const l=g.last;
  return `<div class="lhead"><div><b class="big">${n}</b><span>/ ${L.e.length} gefunden</span></div><div class="r"><h2>${esc(L.t)}</h2><p>${esc(L.s)}</p></div></div>
   <div class="list ${L.e.length>16?'c2':''}">${L.e.map((e,i)=>{const o=g.f[i],on=o!=null;return `<div class="${on?'on':rev?'mis':''} ${l&&l[3]===i?'new':''}" style="--c:${on?pc(o):'#6b5c3a'}"><i>${i+1}</i><b>${on||rev?esc(e.n):''}</b><em>${(on||rev)&&e.v?esc(e.v):''}</em></div>`}).join('')}</div>
   ${rev?`<p class="say">${g.sv>=0&&g.lv.filter(x=>x>0).length===1?`<b>${pn(g.sv)}</b> bleibt übrig: +3 Punkte`:'Liste beendet'}</p>${waitRev(g)}`:
   `<p class="say" style="--c:${l?pc(l[0]):pc(g.turn)}">${l?(l[2]===1?`<b class="ok">Richtig:</b> ${esc(l[1])}`:l[2]===2?`„${esc(l[1])}“ steht schon da. Nochmal!`:`<b class="no">Falsch:</b> ${esc(l[1])}`):'Los geht’s'}</p>
   <div class="answer" style="--c:${pc(g.turn)}"><div class="who"><b>${pn(g.turn)}</b> ist am Zug ${secs(g.c)}</div>${bar(g.c)}${my?`<form data-f="say" data-p="${g.turn}" data-k="l${g.c.i}"><input id="l${g.c.i}" class="auto" maxlength="40" placeholder="Eintrag nennen" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Nennen</button></form>`:''}</div>`}
   ${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i,lives:Math.max(0,g.lv[i]),out:g.lv[i]<=0}))}`}};

// ===== Higher or Lower =====
G.hl={rot:g=>Math.floor((g.tc||0)/N()),name:'Higher or Lower',tag:'Richtig einsortieren',
 rules:['Wähle eine Karte und setze sie an die richtige Stelle, von niedrig nach hoch.','Richtig bringt 1 Punkt. Falsch kostet ein Herz.','Wer als Letzter übrig bleibt, bekommt 2 Extrapunkte.'],
 opts:[['n','Listen',[[1,'1 kurz'],[2,'2'],[3,'3 lang']],1]],
 start(g,o){g.L=draw('hl',range(HL.length),o.n);g.li=0;g.turn=rnd(N());this.go(g)},
 go(g){const E=HL[g.L[g.li]].e;const ids=shuffle(range(E.length)).slice(0,13);const mid=[...ids].sort((a,b)=>a-b)[6];g.ln=[mid];g.st=mid;g.po=ids.filter(i=>i!==mid);g.lv=PT().map(()=>2);g.last=null;g.ph='q';g.c=mk(35000)},
 act(g,p,t,v){if(t!=='put'||g.ph!=='q'||p!==g.turn||!Array.isArray(v))return false;const [id,at]=v;if(!g.po.includes(id)||at<0||at>g.ln.length)return false;
  const E=HL[g.L[g.li]].e,x=E[id].v,lo=at?E[g.ln[at-1]].v:-1e9,hi=at<g.ln.length?E[g.ln[at]].v:1e9;const ok=x>=lo&&x<=hi;
  g.po=g.po.filter(i=>i!==id);if(ok)g.ln.splice(at,0,id);else{let k=g.ln.findIndex(i=>E[i].v>x);if(k<0)k=g.ln.length;g.ln.splice(k,0,id)}
  g.last=[p,id,ok?1:0];if(ok){g.sc[p]++;fx(g,'ok')}else{g.lv[p]--;fx(g,'no')}this.adv(g)},
 adv(g){const al=range(N()).filter(i=>g.lv[i]>0);if(al.length<=1){if(al.length)g.sc[al[0]]+=2;g.sv=al[0]??-1;g.ph='rev';g.r=mk(20000);return}
  if(!g.po.length){g.sv=-1;g.ph='rev';g.r=mk(20000);return}g.turn=nextP(g.turn,i=>g.lv[i]>0);g.c=mk(35000)},
 next(g){g.li++;if(g.li>=g.L.length)return finish(g);g.turn=(g.turn+1)%N();this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){g.lv[g.turn]--;g.last=[g.turn,-1,0];fx(g,'no');this.adv(g);return true}},
 right:g=>`Liste ${g.li+1} / ${g.L.length}`,
 view(g){const L=HL[g.L[g.li]];markSeen('hl',L.id);const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn);const f=v=>L.u&&v>=10000?v.toLocaleString('de-DE'):num(v);
  if(!g.po.includes(UI.sel))UI.sel=null;const show=rev?[...g.ln,...g.po].sort((a,b)=>L.e[a].v-L.e[b].v):g.ln;
  const card=(i,o='')=>`<span class="hc ${o}">${pic(L.x,L.e[i].n)}<b>${esc(L.e[i].n)}</b>${rev||i===g.st||(g.last&&g.last[1]===i&&!g.last[2])?`<em>${f(L.e[i].v)}</em>`:''}</span>`;
  const gap=k=>my&&UI.sel!=null?`<button class="gap" data-a="put" data-v="${j([UI.sel,k])}" data-p="${g.turn}" aria-label="Hier einfügen">+</button>`:'';
  return `<div class="lhead"><div class="lo">Niedrig</div><div class="mid"><h2>${esc(L.t)}</h2><p>${esc(L.u||'früher → später')}</p></div><div class="hi">Hoch</div></div>
   <div class="line ${my&&UI.sel!=null?'pick':''}">${gap(0)}${show.map((i,k)=>card(i,(i===g.st?'start ':'')+(g.last&&g.last[1]===i?(g.last[2]?'good':'bad'):''))+gap(k+1)).join('')}</div>
   ${rev?`<p class="say">So ist die richtige Reihenfolge${g.sv>=0?`. <b>${pn(g.sv)}</b> bleibt übrig: +2`:''}</p>${waitRev(g)}`:
   `<p class="say" style="--c:${pc(g.turn)}"><b>${pn(g.turn)}</b> ${my?(UI.sel==null?'wählt eine Karte':'tippt auf ein Plus'):'sortiert ein'} ${secs(g.c)}</p>
   <div class="pool">${g.po.map(i=>`<button class="hc ${UI.sel===i?'sel':''}" data-u="sel" data-v="${i}" ${my?'':'disabled'}>${pic(L.x,L.e[i].n)}<b>${esc(L.e[i].n)}</b></button>`).join('')}</div>`}
   ${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i,lives:Math.max(0,g.lv[i]),out:g.lv[i]<=0}))}`}};

// ===== Fußball-TicTacToe =====
const has=(p,c)=>c[0]==='n'?(p.nats?p.nats.includes(c.slice(2)):p.nat===c.slice(2)):p.cl.includes(c.slice(2));
const tp=id=>PLAYERS[id]||MORE[id-1e5];
const eq=(a,b)=>flat(norm(a))===flat(norm(b));
// Welcher Spieler ist gemeint? Genaue Treffer zuerst, Tippfehler nur, wenn es den Namen so nicht gibt.
function tttFind(txt,x,y){const fit=q=>has(q,x)&&has(q,y),ok=PLAYERS.filter(fit),ok2=MORE.filter(fit),ex=q=>q.al.some(a=>eq(a,txt));
  const f=ok.find(ex)||ok2.find(ex);if(f)return f;if(PLAYERS.some(ex))return 0;
  return ok.find(q=>match(txt,q.al))||ok2.find(q=>match(txt,q.al))||(MORE.some(ex)||PLAYERS.some(q=>match(txt,q.al))?0:null)}
const TC=['FCB','BVB','LEV','RBL','S04','SGE','BMG','SVW','HSV','VFB','WOB','RMA','BAR','ATM','MCI','MUN','LIV','CHE','ARS','TOT','JUV','INT','ACM','ROM','NAP','PSG','ASM'].map(c=>'c:'+c),TN=['de','fr','es','br','nl','it','ar','pt','gb-eng','hr'].map(c=>'n:'+c);
G.ttt={max:3,rot:g=>Math.floor((g.tc||0)/N()),name:'Fußball-TicTacToe',tag:'Drei in einer Reihe',
 rules:['Wähle ein Feld und nenne einen Spieler, der zu Zeile und Spalte passt.','Vereine zählen für die ganze Karriere, auch bei Leihen. Jeder Spieler gilt nur einmal. Kennt die App einen Namen nicht, darfst du es nochmal versuchen.','Jeder hat pro Runde einen Tipp. Wer zweimal nichts gefunden hat oder zwei Felder zurückliegt, bekommt einen zweiten. Nach zwei Fehlversuchen verraten die Tipps mehr.','Drei in einer Reihe gewinnen. Ab 4 Spielern spielt ihr in Teams.'],
 opts:[['n','Runden',[[1,'1'],[3,'3'],[5,'5']],1]],
 team:i=>i,teams:()=>N(),
 start(g,o){g.rn=o.n;g.ri=0;g.st=rnd(N());this.go(g)},
 go(g){const n=g.n=N()>=3?4:3;let best=null;
  const cnt={},q=(x,y)=>cnt[x+y]??=PLAYERS.filter(p=>has(p,x)&&has(p,y)).length,ex=x=>seen['tc:'+x]>seenN-8?1:0;
  for(let t=0;t<4000;t++){const a=shuffle(TC),A=a.slice(0,n),b=shuffle([...a.slice(n,n*2-1),TN[rnd(TN.length)]]);
   let mi=99,su=0;for(const x of A)for(const y of b){const k=q(x,y);mi=Math.min(mi,k);su+=Math.min(k,6)}
   const e=A.concat(b).reduce((s,x)=>s+ex(x),0),s=Math.min(mi,5)*100+su-e*30;if(!best||s>best[0])best=[s,A,b];if(mi>=5&&e<2)break}
  g.R=best[1];g.C=best[2];[...g.R,...g.C].forEach(x=>markSeen('tc',x));g.ce=Array(n*n).fill(null);g.turn=(g.st+g.ri)%N();g.last=null;g.ms=0;g.mi=PT().map(()=>0);g.tu=PT().map(()=>0);g.tips={};g.ph='q';g.c=mk(45000)},
 tipsLeft(g,p){const c=t=>g.ce.filter(x=>x&&x[0]===t).length,m=this.team(p),back=Math.max(...range(this.teams()).map(c))-c(m);return 1+(g.mi[p]>=2||back>=2?1:0)-g.tu[p]},
 // Tipp: der bekannteste passende Spieler, der noch frei ist
 tip(g,p,k){const key=p+'.'+k,old=g.tips[key],lv=g.mi[p]>=2||old?2:1;if(!(k>=0&&k<g.ce.length)||g.ce[k]||this.tipsLeft(g,p)<1||old?.[1]===2)return false;
  const x=g.R[Math.floor(k/g.n)],y=g.C[k%g.n],used=g.ce.filter(Boolean).map(c=>norm(tp(c[1]).n)),fit=q=>has(q,x)&&has(q,y)&&!used.includes(norm(q.n));
  const q=old?tp(old[0]):PLAYERS.filter(fit).sort((a,b)=>b.r-a.r)[0]||MORE.find(fit);if(!q)return false;
  const cl=q.cl.filter(c=>'c:'+c!==x&&'c:'+c!==y).slice(0,2).map(c=>CLUB[c]),n=q.nat&&y!=='n:'+q.nat?NAT[q.nat]:'';
  let s=[q.pos?POSN[q.pos[0]]:'',n&&'aus '+n,cl.length?'auch bei '+cl.join(' und '):''].filter(Boolean).join(', ');
  if(lv===2||!s)s+=(s?'. ':'')+'Name: '+q.n.split(' ').map(w=>w[0]+'·'.repeat(w.length-1)).join(' ');
  g.tips[key]=[q.id,lv,s];g.tu[p]++;fx(g,'pop')},
 act(g,p,t,v){if(g.ph!=='q'||p!==g.turn)return false;if(t==='tip')return this.tip(g,p,v);if(t==='pass'){this.miss(g,-1,'gepasst');return}
  if(t!=='try')return false;const [k,s]=v||[];if(!(k>=0&&k<g.ce.length)||g.ce[k])return false;const txt=String(s||'').trim().slice(0,40);if(!txt)return false;
  const x=g.R[Math.floor(k/g.n)],y=g.C[k%g.n],used=g.ce.filter(Boolean).map(c=>norm(tp(c[1]).n));
  const f=tttFind(txt,x,y);
  if(f&&used.includes(norm(f.n))){g.last=[p,f.n,2];fx(g,'tick');return}
  if(f===null){g.last=[p,txt,3];fx(g,'tick');return}
  if(!f)return this.miss(g,k,txt);
  for(const t in g.tips){const [i,c]=t.split('.');if(+c!==k&&norm(tp(g.tips[t][0]).n)===norm(f.n)){delete g.tips[t];if(g.tu[i])g.tu[i]--}} // verratener Spieler ist weg: Tipp zurück
  g.ce[k]=[this.team(p),f.id];g.last=[p,f.n,1];g.ms=0;fx(g,'ok');
  const w=this.won(g);if(w){g.win=w;PT().forEach((_,i)=>{if(this.team(i)===this.team(p))g.sc[i]+=3});return this.end(g,this.team(p))}
  if(g.ce.every(Boolean))return this.full(g);this.adv(g)},
 miss(g,k,s){const nm=c=>c[0]==='n'?NAT[c.slice(2)]:CLUB[c.slice(2)];g.last=[g.turn,s,0,k<0?'':nm(g.R[Math.floor(k/g.n)])+' und '+nm(g.C[k%g.n])];fx(g,'no');g.ms++;g.mi[g.turn]++;if(g.ms>=N()*4)return this.full(g);this.adv(g)},
 adv(g){g.turn=(g.turn+1)%N();g.c=mk(45000)},
 full(g){const c=range(this.teams()).map(t=>g.ce.filter(x=>x&&x[0]===t).length),m=Math.max(...c),w=c.filter(x=>x===m).length===1?c.indexOf(m):-1;PT().forEach((_,i)=>g.sc[i]+=w<0?1:this.team(i)===w?2:0);g.win=null;this.end(g,w)},
 end(g,w){g.wt=w;g.ph='rev';g.r=mk(15000)},
 won(g){const n=g.n,at=(r,c)=>r>=0&&c>=0&&r<n&&c<n?g.ce[r*n+c]:null;for(let r=0;r<n;r++)for(let c=0;c<n;c++)for(const [a,b] of [[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2].map(i=>[r+a*i,c+b*i]);const v=l.map(q=>at(...q));if(v.every(Boolean)&&v[0][0]===v[1][0]&&v[1][0]===v[2][0])return l.map(([x,y])=>x*n+y)}return null},
 next(g){g.ri++;if(g.ri>=g.rn)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){this.miss(g,-1,'Zeit abgelaufen');return true}},
 right:g=>`Runde ${g.ri+1} / ${g.rn}`,
 tipBox(g,p,k){const t=g.tips[p+'.'+k],l=this.tipsLeft(g,p);return `${t?`<p class="tip"><b>Tipp</b> ${esc(t[2])}</p>`:''}${l>0&&t?.[1]!==2?`<button class="btn line tipb" data-a="tip" data-v="${k}" data-p="${p}">${t?'Mehr verraten':'Tipp für dieses Feld'} (${l} übrig)</button>`:!t?'<p class="hint">Kein Tipp mehr übrig</p>':''}`},
 view(g){const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn);const hd=c=>c[0]==='n'?`${flag(c.slice(2))}<span>${NAT[c.slice(2)]}</span>`:`${crest(CLUB[c.slice(2)])}<span>${CLUB[c.slice(2)]}</span>`;
  if(UI.sel!=null&&(g.ce[UI.sel]||!my))UI.sel=null;const tc=t=>t===undefined?'':pc(t),tn=pn;const l=g.last;
  return `<div class="ttt" style="--n:${g.n}"><div class="co">${icon('ttt')}</div>${g.C.map(c=>`<div class="h">${hd(c)}</div>`).join('')}${range(g.n).map(r=>`<div class="h">${hd(g.R[r])}</div>`+range(g.n).map(c=>{const k=r*g.n+c,x=g.ce[k];return x?`<div class="cell on ${g.win?.includes(k)?'w':''}" style="--c:${tc(x[0])}">${face(tp(x[1]).n,'sm')}<b>${esc(tp(x[1]).n)}</b></div>`:`<button class="cell ${UI.sel===k?'sel':''}" data-u="sel" data-v="${k}" ${my?'':'disabled'} aria-label="Feld ${k+1}"></button>`}).join('')).join('')}</div>
   ${rev?`<p class="say">${g.wt<0?'Unentschieden':`<b>${tn(g.wt)}</b> gewinnt die Runde`}</p>${waitRev(g)}`:`${l?`<p class="say">${l[2]===1?`<b class="ok">Passt:</b> ${esc(l[1])}`:l[2]===2?`${esc(l[1])} wurde schon genommen. Nochmal!`:l[2]===3?`Kenne ich nicht: ${esc(l[1])}. Nimm einen anderen!`:l[3]?`<b class="no">Passt nicht:</b> ${esc(l[1])} zu ${esc(l[3])}`:`${pn(l[0])}: ${esc(l[1])}`}</p>`:''}
   <div class="answer" style="--c:${pc(g.turn)}"><div class="who"><b>${pn(g.turn)}</b> ist am Zug ${secs(g.c)}</div>${bar(g.c)}${my?UI.sel==null?'<p class="hint">Tippe auf ein freies Feld</p>':`<form data-f="try" data-p="${g.turn}" data-k="x${g.c.i}.${UI.sel}"><input id="x${g.c.i}-${UI.sel}" class="auto" maxlength="40" placeholder="Spieler für dieses Feld" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Setzen</button></form>${this.tipBox(g,g.turn,UI.sel)}`:''}${my?`<button class="link" data-a="pass" data-v="null" data-p="${g.turn}">Passen</button>`:''}</div>`}
   ${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i}))}`}};
