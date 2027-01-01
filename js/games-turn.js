// ===== Fragenhagel =====
G.hagel={rot:g=>g.i,name:'Fragenhagel',tag:'Alle antworten gleichzeitig',
 rules:['Jede Frage geht an alle gleichzeitig. Tippt geheim eure Antwort.','Dann deckt die App alle Antworten auf und prüft sie.','Jede richtige Antwort zählt 1 Punkt.'],
 opts:[['n','Fragen',[[10,'10 kurz'],[20,'20'],[30,'30 lang']],1]],
 start(g,o){g.d=o.d;g.q=hagelSet(o.n,o.d);g.i=0;this.go(g)},
 go(g){g.in={};g.ans=null;g.t=mk(LOCAL?120000:30000);g.ph='q';secret.h={}},
 act(g,p,t,v){if(t!=='ans'||g.ph!=='q'||g.in[p])return false;const s=String(v||'').slice(0,40).trim();secret.h[p]=s;g.in[p]=1;fx(g,'pop');if(LOCAL&&g.in)g.t=mk(120000);if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const a=qGet(g.q[g.i]).a;g.ans=PT().map((_,i)=>secret.h[i]||'');g.ok=g.ans.map(x=>x&&match(x,a)?1:0);g.ok.forEach((o,i)=>g.sc[i]+=o);g.ph='rev';g.r=mk(8000);fx(g,g.ok.some(Boolean)?'ok':'no')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||!p.on))){this.rev(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const qk=g.q[g.i],q=qGet(qk);qk[0]==='h'&&q.id!=null?markSeen('h',q.id):markSeen('q',qk);
  const top=`<div class="dots">${g.q.map((_,i)=>`<i class="${i<g.i?'d':i===g.i?'n':''}"></i>`).join('')}</div>`;
  const row=tiles(i=>({score:g.sc[i],hl:g.ph==='q'?!!g.in[i]:!!g.ok[i],tag:g.ph==='q'&&g.in[i]?'abgegeben':''}));
  if(g.ph==='rev')return top+`<div class="card q"><header><span>Fußball</span></header><h2 class="s">${esc(q.f)}</h2><div class="sol"><small>Lösung</small><strong>${esc(qSol(q))}</strong></div></div>
   <div class="given n${N()}">${g.ans.map((a,i)=>`<div class="${g.ok[i]?'ok':'no'}" style="--c:${pc(i)}"><b>${a?esc(a):'–'}</b><span>${g.ok[i]?'+1':'0'}</span></div>`).join('')}</div>${waitRev(g)}${row}`;
  return top+secretFor(g,'h'+g.t.i%1e6+'.'+g.i,i=>`<div class="card q"><header><span>Fußball</span>${secs(g.t)}</header><h2>${esc(q.f)}</h2>${bar(g.t)}</div>${i<0?'':g.in[i]?`<div class="done">Abgegeben. Warte auf die anderen.</div>`:`<form class="big" data-f="ans" data-p="${i}" data-k="h${g.i}.${i}"><input id="h${g.i}-${i}" class="auto" maxlength="40" placeholder="Deine Antwort" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Abgeben</button></form>`}`)+row}};
// Geheime Antworten bleiben beim Gastgeber, bis aufgedeckt wird
const secret={h:{},w:{},e:{},i:{}};

// ===== Es ist die Liste =====
G.liste={rot:g=>Math.floor((g.tc||0)/N()),name:'Es ist die Liste',tag:'Reihum die Liste füllen',
 rules:['Nennt reihum einen Eintrag der Liste. Jeder Treffer bringt 1 Punkt.','Falsch oder zu langsam kostet ein Herz. Jeder hat zwei.','Wer als Letzter übrig bleibt, bekommt 3 Extrapunkte.'],
 opts:[['n','Listen',[[1,'1 kurz'],[2,'2'],[3,'3 lang']],1]],
 start(g,o){g.d=o.d;g.L=listSet(o.n,o.d);g.li=0;g.turn=startP(g,firstP('liste'));this.go(g)},
 go(g){g.f={};g.lv=PT().map(()=>2);g.last=null;g.ph='q';g.c=mk(30000)},
 act(g,p,t,v){if(g.ph!=='q'||p!==g.turn)return false;if(t==='pass'){this.miss(g,'gepasst');return}
  if(t!=='say')return false;const s=String(v||'').trim().slice(0,40);if(!s)return false;const E=LST(g.L[g.li]).e;
  // erst exakte Treffer, dann mit Tippfehler-Toleranz
  let i=E.findIndex((e,k)=>g.f[k]==null&&e.al.some(a=>norm(a)===norm(s)));if(i<0)i=E.findIndex((e,k)=>g.f[k]==null&&match(s,e.al));
  if(i>=0){g.f[i]=p;g.sc[p]++;g.last=[p,E[i].n,1,i];fx(g,'ok');if(Object.keys(g.f).length===E.length)return this.end(g);this.pass(g);return}
  if(E.some(e=>match(s,e.al))){g.last=[p,s,2];fx(g,'tick');g.c=mk(Math.max(8000,left(g.c)));return}
  this.miss(g,s)},
 miss(g,s){const p=g.turn;g.lv[p]--;g.last=[p,s,0];fx(g,'no');const al=PT().map((_,i)=>i).filter(i=>g.lv[i]>0);if(al.length<=1){if(al.length)g.sc[al[0]]+=3;g.sv=al[0]??-1;return this.end(g)}this.pass(g)},
 pass(g){g.turn=nextP(g.turn,i=>g.lv[i]>0);g.c=mk(30000)},
 end(g){g.ph='rev';g.r=mk(25000)},solve(g){g.sv=-1;this.end(g)},
 next(g){g.li++;if(g.li>=g.L.length)return finish(g);g.turn=neuP(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){this.miss(g,'Zeit abgelaufen');return true}},
 right:g=>`${DN[g.d-1]} · ${g.li+1} / ${g.L.length}`,
 view(g){const L=LST(g.L[g.li]);markSeen('l',L.id);const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn),n=Object.keys(g.f).length;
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
 start(g,o){g.d=o.d;g.L=hlSet(o.n,o.d);g.li=0;g.turn=startP(g,firstP('hl'));this.go(g)},
 go(g){const E=HLG(g.L[g.li]).e;const ids=shuffle(range(E.length)).slice(0,13);const mid=[...ids].sort((a,b)=>a-b)[6];g.ln=[mid];g.st=mid;g.po=ids.filter(i=>i!==mid);g.lv=PT().map(()=>2);g.last=null;g.ph='q';g.c=mk(35000)},
 act(g,p,t,v){if(t!=='put'||g.ph!=='q'||p!==g.turn||!Array.isArray(v))return false;const [id,at]=v;if(!g.po.includes(id)||at<0||at>g.ln.length)return false;
  const E=HLG(g.L[g.li]).e,x=E[id].v,lo=at?E[g.ln[at-1]].v:-1e9,hi=at<g.ln.length?E[g.ln[at]].v:1e9;const ok=x>=lo&&x<=hi;
  g.po=g.po.filter(i=>i!==id);if(ok)g.ln.splice(at,0,id);else{let k=g.ln.findIndex(i=>E[i].v>x);if(k<0)k=g.ln.length;g.ln.splice(k,0,id)}
  g.last=[p,id,ok?1:0];if(ok){g.sc[p]++;fx(g,'ok')}else{g.lv[p]--;fx(g,'no')}this.adv(g)},
 adv(g){const al=range(N()).filter(i=>g.lv[i]>0);if(al.length<=1){if(al.length)g.sc[al[0]]+=2;g.sv=al[0]??-1;g.ph='rev';g.r=mk(20000);return}
  if(!g.po.length){g.sv=-1;g.ph='rev';g.r=mk(20000);return}g.turn=nextP(g.turn,i=>g.lv[i]>0);g.c=mk(35000)},
 solve(g){g.sv=-1;g.last=null;g.ph='rev';g.r=mk(20000)},
 next(g){g.li++;if(g.li>=g.L.length)return finish(g);g.turn=neuP(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){g.lv[g.turn]--;g.last=[g.turn,-1,0];fx(g,'no');this.adv(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.li+1} / ${g.L.length}`,
 view(g){const L=HLG(g.L[g.li]);markSeen('hl',L.id);const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn);const f=v=>L.u&&v>=10000?v.toLocaleString('de-DE'):num(v);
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
// Passt die Person zum Feld? n Land, c Verein (als Spieler oder Trainer), p Titel (als Spieler oder Trainer)
const has=(p,c)=>{const k=c.slice(2);return c[0]==='n'?(p.nats?p.nats.includes(k):p.nat===k):c[0]==='p'?!!p.po?.includes(k):p.cl.includes(k)||!!p.tr?.includes(k)};
// Beim Prüfen zählt auch die Jugend (Kimmich und Stuttgart). Für Spielfeld und Tipps zählen nur Stationen im Profikader.
const hasJ=(p,c)=>has(p,c)||(c[0]==='c'&&!!p.ju?.includes(c.slice(2)));
const POK={WM:['Weltmeister','#f3cf5a'],EM:['Europameister','#dfe4ea'],CL:['Champions League','#cfd6e0'],DFB:['DFB-Pokal','#e0b64a']};
const tttName=c=>c[0]==='n'?NAT[c.slice(2)]:c[0]==='p'?POK[c.slice(2)][0]:CLUB[c.slice(2)];
// Gehört die Person nur als Trainer in dieses Feld?
const asTr=(p,...cs)=>cs.some(c=>c[0]==='c'&&!p.cl.includes(c.slice(2))&&p.tr?.includes(c.slice(2)));
const cup=k=>{const c=POK[k][1];return `<svg class="cup" viewBox="0 0 40 44" aria-hidden="true">${k==='WM'?`<circle cx="20" cy="12" r="9" fill="${c}"/><path d="M12 15c0 8 5 10 5 17h6c0-7 5-9 5-17" fill="${c}"/><path d="M14 9c4 3 8 3 12 0M13 14c5 3 9 3 14 0" stroke="#a8811f" stroke-width="1.5" fill="none"/>`:`<path d="M11 5h18v9c0 8-4 13-9 13s-9-5-9-13z" fill="${c}"/><path d="M11 8H4c0 8 3 12 9 12M29 8h7c0 8-3 12-9 12" stroke="${c}" stroke-width="2.6" fill="none"/><path d="M18 26h4v7h-4z" fill="${c}"/>`}<path d="M11 33h18v6H11z" fill="#6d5522"/></svg>`};
// Spieler als Karte, reine Trainer haben keine Werte und bleiben beim Foto
const tk1=p=>p.r&&p.pos?xk(p):face(p.n,'sm');
const tp=id=>PLAYERS[id]||MORE[id-1e5];
const eq=(a,b)=>flat(norm(a))===flat(norm(b));
// Welcher Spieler ist gemeint? Genaue Treffer zuerst, Tippfehler nur, wenn es den Namen so nicht gibt.
// Passen mehrere (Ronaldo), zählt zuerst der volle Name, dann wer noch frei ist.
function tttFind(txt,x,y,used=[]){const fr=q=>!used.includes(norm(q.n)),fit=q=>hasJ(q,x)&&hasJ(q,y),ok=PLAYERS.filter(fit),ok2=MORE.filter(fit),ex=q=>q.al.some(a=>eq(a,txt));
  const e1=[...ok,...ok2].filter(ex),f=e1.find(q=>eq(q.n,txt)&&fr(q))||e1.find(fr)||e1[0];if(f)return f;if(PLAYERS.some(ex))return 0;
  return ok.find(q=>fr(q)&&match(txt,q.al))||ok2.find(q=>fr(q)&&match(txt,q.al))||ok.find(q=>match(txt,q.al))||ok2.find(q=>match(txt,q.al))||(MORE.some(ex)||PLAYERS.some(q=>match(txt,q.al))?0:null)}
const TC=['FCB','BVB','LEV','RBL','S04','SGE','BMG','SVW','HSV','VFB','WOB','RMA','BAR','ATM','MCI','MUN','LIV','CHE','ARS','TOT','JUV','INT','ACM','ROM','NAP','PSG','ASM'].map(c=>'c:'+c),TN=['de','fr','es','br','nl','it','ar','pt','gb-eng','hr','be','tr','pl','uy'].map(c=>'n:'+c);
// Vereine mit genug bekannten Spielern, um in Leicht und Mittel eine Zeile zu tragen
let bigC;const BIG=x=>(bigC??=TC.filter(c=>PLAYERS.filter(p=>p.r>=84&&has(p,c)).length>=12)).includes(x);
const TBR=3; // so viele Bretter ohne Reihe, dann wird ausgezählt
G.ttt={max:3,rot:g=>Math.floor((g.tc||0)/N()),name:'Fußball-TicTacToe',tag:'Drei in einer Reihe',
 rules:['Wähle ein Feld und nenne einen Spieler oder Trainer, der zu Zeile und Spalte passt. Beispiel: Spanien und Manchester City, da geht Pep Guardiola.','Vereine zählen für die ganze Karriere, auch bei Leihen, in der Jugend und als Trainer. Bei Titeln zählt, wer ihn als Spieler oder Trainer gewonnen hat, egal mit welchem Team. Jeder Spieler gilt nur einmal. Kennt die App einen Namen nicht, darfst du es nochmal versuchen.','Leicht: große Vereine, viele bekannte Lösungen, zwei Tipps. Mittel: ein Tipp. Schwer: auch knifflige Felder, ein Tipp. Profi: kein Tipp, 35 Sekunden.','Der zweite Tipp für ein Feld zeigt dir vier Namen, einer davon passt. Liegst du zwei Felder zurück oder findet reihum keiner etwas, gibt es einmal einen Tipp mehr. Deine Tipps bleiben stehen, bis das Feld belegt ist, und nur du siehst sie.','Drei in einer Reihe gewinnen die Runde, das bringt 3 Punkte. Ist das Brett voll und keiner hat drei in einer Reihe, kommt ein neues TicTacToe. Hat nach dreien immer noch keiner eine Reihe, wird ausgezählt: Wer über alle drei die meisten Felder hat, bekommt 2 Punkte. Früher auszählen geht auch, wenn alle auf „Jetzt werten“ tippen. Ab 4 Spielern spielt ihr in Teams.'],
 opts:[['n','Runden',[[1,'1'],[3,'3'],[5,'5']],1],['d','Schwierigkeit',[[1,'Leicht'],[2,'Mittel'],[3,'Schwer'],[4,'Profi']],0]],
 // Je Stufe: bekannte Spieler je Kästchen, ab welcher Stärke sie zählen, Länder-Spalten von/bis, Tipps, Bedenkzeit
 lv:g=>({1:{k:g.n===4?2:3,r:84,a:2,b:g.n,t:2,c:75000},2:{k:g.n===4?1:2,r:84,a:1,b:2,t:1,c:60000},3:{k:1,r:80,a:0,b:1,t:1,c:45000},4:{k:1,r:77,a:0,b:1,t:0,c:35000}})[g.d||1],
 team:i=>i,teams:()=>N(),
 start(g,o){g.rn=o.n;g.d=o.d||1;g.ri=0;g.st=firstP('ttt');this.go(g)},
 go(g){const n=g.n=N()>=3?4:3;let best=null;
  // Jedes Kästchen braucht bekannte Spieler (ab Stärke 84 oder Legende), nicht irgendwen, der mal ausgeliehen war
  const TP=Object.keys(POK).map(k=>'p:'+k).filter(x=>PLAYERS.some(p=>has(p,x))),V=this.lv(g),cnt={},q=(x,y)=>cnt[x+y]??=PLAYERS.filter(p=>p.r>=V.r&&has(p,x)&&has(p,y)).length;
  // Gesperrt: was in der letzten Runde dran war, Vereine auch aus der vorletzten. Gilt auch über Spiele hinweg
  // Was in den letzten zehn Runden oft kam, macht anderen Platz
  const old=store.get('tcl',[]),b1=old[0]||[],b2=old[1]||[],oft={};old.flat().forEach(x=>oft[x]=(oft[x]||0)+1);const hit=x=>b1.includes(x)?x[0]==='c'?9:2:b2.includes(x)&&x[0]==='c'?3:0;
  let got=0;for(let t=0;t<4500;t++){
   // Vereine der letzten Runde sind tabu. Findet sich nichts, lieber etwas weniger Lösungen als eine Wiederholung
   const st=Math.floor(t/900),kk=[V.k,Math.max(1,V.k-1),1,1,0][st],no=x=>x[0]==='c'&&st<4&&hit(x)>3;if(best&&t%900===0)break;
   // Länder mal oben, mal links. Links nur zusammen mit Vereinen und Titeln oben, denn Land und Land passt nie
   const side=rnd(3)===0,cs=shuffle(TC.filter(x=>!no(x)&&(g.d>=3||n===4||BIG(x)))),A=shuffle(side?[...shuffle(TN).slice(0,1+rnd(2)),...cs].slice(0,n):cs.slice(0,n)),fit=m=>[...TC,...TP,...(side?[]:TN)].filter(y=>!A.includes(y)&&!no(y)&&A.every(x=>q(x,y)>=m));
   let f=fit(kk);if(f.length<n)continue;f=shuffle(f).sort((x,y)=>hit(x)+(oft[x]||0)-hit(y)-(oft[y]||0));const nn=side?0:V.a+rnd(V.b-V.a+1),na=f.filter(y=>y[0]==='n'),pp=f.filter(y=>y[0]==='p').slice(0,rnd(4)?side&&n===4?2:1:0),b=shuffle([...pp,...na.slice(0,Math.min(nn,n-pp.length)),...f.filter(y=>y[0]==='c'),...na.slice(nn)].slice(0,n));if(b.length<n||new Set(b).size<n)continue;
   let mi=99,su=0;for(const x of A)for(const y of b){const k=q(x,y);mi=Math.min(mi,k);su+=Math.min(k,5)}
   const s=Math.min(mi,V.k)*100+(g.d>=3?0:Math.min(su/n/n,3.5)*25)-A.concat(b).reduce((z,x)=>z+hit(x)*8+(oft[x]||0)*(x[0]==='c'?14:6),0)+rnd(110);if(!best||s>best[0])best=[s,A,b];if(++got>24)break}
  g.R=best[1];g.C=best[2];store.set('tcl',[[...g.R,...g.C],...old].slice(0,10));g.ce=Array(n*n).fill(null);g.turn=(g.st+g.ri+(g.bo||0))%N();g.last=null;g.ms=0;g.mi=PT().map(()=>0);g.tu=PT().map(()=>0);g.tips={};g.tx={};g.ph='q';g.c=mk(this.lv(g).c)},
 tipsLeft(g,p){const c=t=>g.ce.filter(x=>x&&x[0]===t).length,m=this.team(p),back=Math.max(...range(this.teams()).map(c))-c(m);
  // Tipps je nach Stufe, dazu höchstens einer: bei Rückstand oder wenn reihum keiner etwas gefunden hat
  if(back>=2||g.ms>=N())(g.tx||={})[p]=1;return this.lv(g).t+(g.tx?.[p]||0)-g.tu[p]},
 // Tipp: der bekannteste passende Spieler, der noch frei ist
 tip(g,p,k){const key=p+'.'+k,old=g.tips[key],lv=g.mi[p]>=2||old?2:1;if(!(k>=0&&k<g.ce.length)||g.ce[k]||this.tipsLeft(g,p)<1||old?.[1]===2||!this.mkTip(g,p,k,lv,old))return false;g.tu[p]++;fx(g,'pop')},
 mkTip(g,p,k,lv,old){
  const x=g.R[Math.floor(k/g.n)],y=g.C[k%g.n],used=g.ce.filter(Boolean).map(c=>norm(tp(c[1]).n)),fit=q=>has(q,x)&&has(q,y)&&!used.includes(norm(q.n));
  const q=old?tp(old[0]):PLAYERS.filter(fit).sort((a,b)=>b.r-a.r)[0]||MORE.find(fit);if(!q)return false;
  const tr=asTr(q,x,y),cl=q.cl.filter(c=>'c:'+c!==x&&'c:'+c!==y).slice(0,2).map(c=>CLUB[c]),n=q.nat&&y!=='n:'+q.nat?NAT[q.nat]:'';
  let s=[tr?'Trainer':q.pos?POSN[q.pos[0]]:'',n&&'aus '+n,cl.length?'auch bei '+cl.join(' und '):''].filter(Boolean).join(', ');
  // Zweite Stufe: vier Namen zur Auswahl, die falschen passen nur zu einer der beiden Seiten
  let o=null;if(lv===2||!s){const z=shuffle(PLAYERS.filter(p=>p.r>=84&&p.id!==q.id&&has(p,x)!==has(p,y)&&!used.includes(norm(p.n))));o=shuffle([q.n,...z.slice(0,3).map(p=>p.n)])}
  g.tips[p+'.'+k]=[q.id,o?2:1,s,o];return true},
 act(g,p,t,v){if(g.ph!=='q'||p!==g.turn)return false;if(t==='tip')return this.tip(g,p,v);if(t==='pass'){this.miss(g,-1,'gepasst');return}
  if(t!=='try')return false;const [k,s]=v||[];if(!(k>=0&&k<g.ce.length)||g.ce[k])return false;const txt=String(s||'').trim().slice(0,40);if(!txt)return false;
  const x=g.R[Math.floor(k/g.n)],y=g.C[k%g.n],used=g.ce.filter(Boolean).map(c=>norm(tp(c[1]).n));
  const f=tttFind(txt,x,y,used);
  if(f&&used.includes(norm(f.n))){g.last=[p,f.n,2];fx(g,'tick');return}
  if(f===null){g.last=[p,txt,3];fx(g,'tick');return}
  if(!f)return this.miss(g,k,txt);
  g.ce[k]=[this.team(p),f.id];
  // Verratener Spieler ist jetzt woanders vergeben: Der Tipp wird kostenlos durch einen neuen ersetzt
  for(const t in g.tips){const [i,c]=t.split('.').map(Number);if(c===k)delete g.tips[t];else if(norm(tp(g.tips[t][0]).n)===norm(f.n)){const l=g.tips[t][1];delete g.tips[t];if(!this.mkTip(g,i,c,l)&&g.tu[i])g.tu[i]--}}
  g.last=[p,f.n,1];g.ms=0;fx(g,'ok');
  const w=this.won(g);if(w){g.win=w;PT().forEach((_,i)=>{if(this.team(i)===this.team(p))g.sc[i]+=3});return this.end(g,this.team(p))}
  if(g.ce.every(Boolean))return this.full(g);this.adv(g)},
 miss(g,k,s){const nm=tttName;g.last=[g.turn,s,0,k<0?'':nm(g.R[Math.floor(k/g.n)])+' und '+nm(g.C[k%g.n])];fx(g,'no');g.ms++;g.mi[g.turn]++;if(g.ms>=N()*4)return this.full(g);this.adv(g)},
 adv(g){g.turn=(g.turn+1)%N();g.c=mk(this.lv(g).c)},
 // Keiner hat drei in einer Reihe: Die Felder werden gemerkt und es kommt ein neues TicTacToe, höchstens dreimal. Danach, oder wenn alle werten wollen, wird ausgezählt
 zahl:(g,t)=>g.ce.filter(x=>x&&x[0]===t).length,
 merk(g){(g.hb||=[]).push([g.R,g.C,g.ce.map(x=>x&&[...x])]);g.zf=range(this.teams()).map(t=>(g.zf?.[t]||0)+this.zahl(g,t))},
 full(g){this.merk(g);g.win=null;g.ph='rev';if(g.hb.length>=TBR)return this.solve(g);this.end(g,-3)},
 // Werten: Wer über alle Bretter dieser Runde mehr Felder hat, gewinnt sie
 solve(g){if(g.ph==='q')this.merk(g);const c=g.zf,m=Math.max(...c),w=c.filter(x=>x===m).length===1?c.indexOf(m):-1;PT().forEach((_,i)=>g.sc[i]+=w<0?1:this.team(i)===w?2:0);g.win=null;g.we=1;this.end(g,w);g.r=mk(this.zd(g)+14000)},
 // Auszählung: Feld für Feld geht an, auf allen Geräten nach derselben Uhr. zt = wann welches Feld dran ist
 zt(g){let t=1100;return g.hb.map(([,,ce])=>{const o=ce.map(x=>x?(t+=Math.max(190,390-t/60)):null);t+=550;return o})},
 zd(g){return Math.max(1100,...this.zt(g).flat().map(x=>x||0))+900},
 frame(g){if(g.ph!=='rev'||!g.we)return;const w=$('#zhl');if(!w)return;const e=el(g.r),Z=this.zt(g).flat(),F=g.hb.flatMap(h=>h[2]),c=g.zf.map(()=>0);let n=0;
  const f=w.querySelectorAll('.zb i');Z.forEach((t,k)=>{const an=t!=null&&e>=t;if(an){c[F[k][0]]++;n++}f[k]?.classList.toggle('an',an)});
  const M=Math.max(1,...g.zf);w.querySelectorAll('.zhr>div').forEach((d,t)=>{const s=d.querySelector('strong');if(s.textContent!==String(c[t]))s.textContent=c[t];d.querySelector('u').style.transform=`scaleX(${c[t]/M})`});
  const fe=e>=this.zd(g);w.classList.toggle('fe',fe);const id=g.r.i;if(this.zk===id){if(n>this.zn)snd.pop();if(fe&&!this.zf2){g.wt<0?snd.ok():snd.titel2?.()}}this.zk=id;this.zn=n;this.zf2=fe},
 end(g,w){g.wt=w;g.ph='rev';g.c=null;g.r=mk(g.ce.every(Boolean)?15000:30000)},
 // Auflösung: für jedes leere Feld der bekannteste Spieler, der noch nicht vorkam
 sols(g){const u=g.ce.filter(Boolean).map(c=>norm(tp(c[1]).n)),L=range(g.ce.length).filter(k=>!g.ce[k]).map(k=>{const x=g.R[Math.floor(k/g.n)],y=g.C[k%g.n],f=q=>has(q,x)&&has(q,y)&&!u.includes(norm(q.n));return[k,[...PLAYERS.filter(f).sort((a,b)=>b.r-a.r).slice(0,20),...MORE.filter(f).slice(0,9)]]}),o={};
  for(const [k,l] of L.sort((a,b)=>a[1].length-b[1].length)){const q=l.find(q=>!u.includes(norm(q.n)));if(q){o[k]=q;u.push(norm(q.n))}}return o},
 won(g){const n=g.n,at=(r,c)=>r>=0&&c>=0&&r<n&&c<n?g.ce[r*n+c]:null;for(let r=0;r<n;r++)for(let c=0;c<n;c++)for(const [a,b] of [[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2].map(i=>[r+a*i,c+b*i]);const v=l.map(q=>at(...q));if(v.every(Boolean)&&v[0][0]===v[1][0]&&v[1][0]===v[2][0])return l.map(([x,y])=>x*n+y)}return null},
 next(g){if(g.wt===-3){g.bo=(g.bo||0)+1;return this.go(g)}g.ri++;g.zf=null;g.hb=null;g.we=0;g.bo=0;if(g.ri>=g.rn)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.c)){this.miss(g,-1,'Zeit abgelaufen');return true}},
 right:g=>`${DN[(g.d||1)-1]} · ${g.ri+1} / ${g.rn}`,
 // Knopf für einen neuen Tipp zum gewählten Feld
 tipBtn(g,p,k){const t=g.tips[p+'.'+k],l=this.tipsLeft(g,p);return l>0&&t?.[1]!==2?`<button class="btn line tipb" data-a="tip" data-v="${k}" data-p="${p}">${t?'Vier Namen zeigen':'Tipp für dieses Feld'} (${l} übrig)</button>`:!t?'<p class="hint">Kein Tipp mehr übrig</p>':''},
 // Alle freigeschalteten Tipps eines Spielers. Sie stehen dauerhaft da, aber nur auf seinem eigenen Gerät
 tipList(g,p,my){const nm=k=>tttName(g.R[Math.floor(k/g.n)])+' und '+tttName(g.C[k%g.n]),L=Object.keys(g.tips).filter(t=>t.split('.')[0]==p).map(t=>+t.split('.')[1]).filter(k=>!g.ce[k]).sort((a,b)=>(b===UI.sel)-(a===UI.sel)||a-b);
  return L.length?`<div class="tips"><h3>${LOCAL?'Tipps für '+pn(p):'Deine Tipps'}</h3>${L.map(k=>{const t=g.tips[p+'.'+k];return `<div class="${UI.sel===k?'on':''}"><b>${nm(k)}</b>${t[2]?`<p class="tip">${esc(t[2])}</p>`:''}${t[3]?`<div class="t4">${t[3].map(n=>`<button class="btn line" data-a="try" data-v="${j([k,n])}" data-p="${p}" ${my?'':'disabled'}>${esc(n)}</button>`).join('')}</div>`:''}</div>`}).join('')}</div>`:''},
 // Bretter der Runde klein nebeneinander, darüber die Balken, die beim Zählen wachsen
 zaehl(g){const k=c=>c[0]==='p'?cup(c.slice(2)):c[0]==='n'?flag(c.slice(2)):crest(CLUB[c.slice(2)]);
  return `<div id="zhl" data-k="zhl${g.ri}"><h2 class="ct">Auszählung</h2><div class="zhr">${g.zf.map((_,t)=>`<div class="${t===g.wt?'w':''}" style="--c:${pc(t)}"><b>${pn(t)}</b><span><u></u></span><strong>0</strong></div>`).join('')}</div><div class="zb n${g.hb.length}">${g.hb.map(([R,C,ce],q)=>`<section><h3>TicTacToe ${q+1}</h3><div style="--n:${R.length}"><em></em>${C.map(c=>`<em>${k(c)}</em>`).join('')}${R.map((r,y)=>`<em>${k(r)}</em>${C.map((_,x)=>{const z=ce[y*R.length+x];return `<i class="${z?'':'le'}" style="--c:${z?pc(z[0]):'#444'}">${z?esc(short(tp(z[1]).n)):''}</i>`}).join('')}`).join('')}</div></section>`).join('')}</div><div class="zn"><p class="say">${g.wt<0?'Gleich viele Felder, jeder bekommt einen Punkt':`<b>${pn(g.wt)}</b> hat die meisten Felder und gewinnt die Runde`}</p>${waitRev(g)}${tiles(i=>({score:g.sc[i]}))}</div></div>`},
 view(g){if(g.ph==='rev'&&g.we)return this.zaehl(g);const rev=g.ph==='rev',my=!rev&&(LOCAL||MU()===g.turn);const hd=c=>c[0]==='p'?`${cup(c.slice(2))}<span>${tttName(c)}</span>`:c[0]==='n'?`${flag(c.slice(2))}<span>${NAT[c.slice(2)]}</span>`:`${crest(CLUB[c.slice(2)])}<span>${CLUB[c.slice(2)]}</span>`;
  const so=rev?this.sols(g):{};if(UI.sel!=null&&(g.ce[UI.sel]||!my))UI.sel=null;const tc=t=>t===undefined?'':pc(t),tn=pn;const l=g.last,tm=LOCAL?g.turn:myU();
  return `<div class="ttt" style="--n:${g.n}"><div class="co">${icon('ttt')}</div>${g.C.map(c=>`<div class="h">${hd(c)}</div>`).join('')}${range(g.n).map(r=>`<div class="h">${hd(g.R[r])}</div>`+range(g.n).map(c=>{const k=r*g.n+c,x=g.ce[k];return x?`<div class="cell on ${g.win?.includes(k)?'w':''}" style="--c:${tc(x[0])}">${tk1(tp(x[1]))}<b>${esc(tp(x[1]).n)}</b>${asTr(tp(x[1]),g.R[r],g.C[c])?'<small>Trainer</small>':''}</div>`:rev?`<div class="cell so">${so[k]?`${tk1(so[k])}<b>${esc(so[k].n)}</b>${asTr(so[k],g.R[r],g.C[c])?'<small>Trainer</small>':''}`:''}</div>`:`<button class="cell ${UI.sel===k?'sel':''} ${g.tips[tm+'.'+k]?'tp':''}" data-u="sel" data-v="${k}" ${my?'':'disabled'} aria-label="Feld ${k+1}"></button>`}).join('')).join('')}</div>
   ${rev?`<p class="say">${g.wt===-3?`Keiner hat drei in einer Reihe. ${TBR-g.hb.length>1?'Weiter mit einem neuen TicTacToe':'Jetzt kommt das letzte, danach wird ausgezählt'}`:`<b>${tn(g.wt)}</b> gewinnt die Runde`}</p>${g.wt===-3?`<p class="hint">Felder bisher: ${g.zf.map((x,t)=>`${tn(t)} ${x}`).join(', ')}</p>`:''}${g.ce.every(Boolean)?'':'<p class="hint">Blass: Das hätte zum Beispiel gepasst.</p>'}${g.wt===-3?waitRev(g).replace('>Weiter<','>Neues TicTacToe<'):waitRev(g)}`:`${l?`<p class="say">${l[2]===1?`<b class="ok">Passt:</b> ${esc(l[1])}`:l[2]===2?`${esc(l[1])} wurde schon genommen. Nochmal!`:l[2]===3?`Kenne ich nicht: ${esc(l[1])}. Nimm einen anderen!`:l[3]?`<b class="no">Passt nicht:</b> ${esc(l[1])} zu ${esc(l[3])}`:`${pn(l[0])}: ${esc(l[1])}`}</p>`:''}
   <div class="answer" style="--c:${pc(g.turn)}"><div class="who"><b>${pn(g.turn)}</b> ist am Zug ${secs(g.c)}</div>${bar(g.c)}${my?UI.sel==null?'<p class="hint">Tippe auf ein freies Feld</p>':`<form data-f="try" data-p="${g.turn}" data-k="x${g.c.i}.${UI.sel}"><input id="x${g.c.i}-${UI.sel}" class="auto" maxlength="40" placeholder="Spieler oder Trainer" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Setzen</button></form>${this.tipBtn(g,g.turn,UI.sel)}`:''}${my?`<button class="link" data-a="pass" data-v="null" data-p="${g.turn}">Passen</button>`:''}</div>${(p=>p>=0?this.tipList(g,p,my):'')(LOCAL?g.turn:myU())}`}
   ${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i}))}`}};
