// ===== Mit Freunden: Duo-Draft, Boss zusammen, Klau-Draft und Turnier =====
// Zusammen heißt: S.un hat genau zwei Parteien, alle Spieler im Raum und den Gegner (m leer).
const KMS=['traum','duo','raub','bossk']; // laufen im Aussehen des Draft-Bereichs
ICON.duo='<path d="M3 7l10-2 4 18-10 2z" opacity=".55"/><path d="M15 5l11 2-4 19-9-2z"/><path class="f" d="M18 11l4 .8-.8 4-4-.8z"/>';
ICON.raub='<path d="M5 6h12v20H5z" opacity=".55"/><path class="s" d="M14 16h14M22 10l6 6-6 6"/>';
ICON.bossk='<path d="M4 9l6 5 6-9 6 9 6-5-3 15H7z"/><path class="s" d="M7 28h18"/>';
ICON.pokal='<path d="M9 4h14v8a7 7 0 0 1-14 0z"/><path class="s" d="M9 7H4c0 5 2 7 5.500 7M23 7h5c0 5-2 7-5.500 7M16 19v5M10 27h12"/>';
const wirN=()=>PL()<3?S.pl.map(p=>p.n).join(' & '):'Ihr';
const koopUn=()=>{const p=S.pl[0];return[{m:range(PL()),n:wirN(),num:p.num,pat:p.pat,c:p.c,on:1},{m:[],n:'Gegner',num:10,pat:1,c:(p.c+3)%COL.length,on:1}]};
// Wer zieht die nächste Karte? Reihum, Handys ohne Verbindung werden übersprungen
const dran=g=>{const a=range(PL()).filter(i=>LOCAL||S.pl[i].on),l=a.length?a:range(PL());return l[(g.zg||0)%l.length]};
const ZUG=35000;
G.duo={...G.cup,name:'Duo-Draft',tag:'Zusammen ziehen, zusammen spielen',min:2,max:null,solo:0,koop:1,
 rules:['Ihr baut ein Team zusammen und zieht abwechselnd: einer nimmt eine von fünf Karten, dann ist der Nächste dran. Wer nicht dran ist, kann eine Karte als Tipp antippen.','Danach geht es durch vier Runden. Aufstellung und Wechsel macht ihr gemeinsam. Weiter geht es erst, wenn alle fertig sind.','Gewonnen wird zusammen, verloren auch. Je weiter ihr kommt, desto bessere Packs bekommt jeder.'],
 opts:[['st','Gegner',[[0,'Leicht'],[1,'Mittel'],[2,'Schwer'],[3,'Profi']],1]],
 top:g=>g.n+BANK[g.n][0],tot:()=>18,zu:18,
 anf(g,st){S.un=koopUn();G.cup.start.call(this,g,{m:'d',st,mo:''});g.sq[0]=Array(18).fill(null);Object.assign(g,{zg:0,ok:[],tp:{},c:LOCAL?null:mk(ZUG)})},
 start(g,o){this.anf(g,o.st)},
 foe(n){const c=range(COL.length).filter(x=>x!==PT()[0].c);PT()[1]={m:[],n,num:10,pat:rnd(5),c:c[rnd(c.length)],on:1}},
 may:(g,p)=>p===0&&(g.ph==='build'||g.ph==='brk'),
 alle:g=>range(PL()).every(i=>g.ok.includes(i)||!LOCAL&&!S.pl[i].on),
 zug(g){g.zg++;g.tp={};if(!LOCAL)g.c=mk(g.ph==='build'&&this.cnt(g,0)>=this.zu?90000:ZUG)},
 fertig(g){g.ok=[];g.c=null;const r=G.cup.act.call(this,g,0,'done');if(g.tw?.[0]&&!LOCAL)g.c=mk(45000);return r},
 act(g,p,t,v){if(p)return false;const wer=LOCAL?dran(g):WER;
  if(t==='done'&&(g.ph==='build'||g.ph==='brk')){if(g.tw?.[0]||!this.full(g,0)||g.op[0]||g.ph==='build'&&this.cnt(g,0)<this.zu)return false;if(LOCAL)return this.fertig(g);
   g.ok=g.ok.includes(wer)?g.ok.filter(x=>x!==wer):[...g.ok,wer];fx(g,'pop');if(this.alle(g))this.fertig(g);return}
  if(g.ph==='build'){
   if(t==='take'&&g.op[0]&&wer!==dran(g)){if(!g.op[0].o.includes(v))return false;g.tp[wer]=v;fx(g,'pop');return}
   if(['form','open','take','joker'].includes(t)){if(wer!==dran(g))return false;const r=G.cup.act.call(this,g,p,t,v);if(r!==false&&(t==='form'||t==='take'))this.zug(g);if(t==='joker')g.tp={};return r}}
  const r=G.cup.act.call(this,g,p,t,v);if(r!==false&&t==='auf'){g.ok=[];if(!LOCAL)g.c=mk(90000)}return r},
 // Zeit um: Es geht von allein weiter, sonst hängt die Runde an einem, der kurz weg ist
 auto(g){if(g.tw?.[0]){G.cup.act.call(this,g,0,'tr',g.to[0][rnd(5)]);return}if(!g.fo[0]){g.fo[0]=g.fs[0];return this.zug(g)}
  if(!g.op[0]){const k=g.sq[0].findIndex(x=>!x);if(k<0)return this.fertig(g);g.op[0]={k,o:this.deal5(g,0,k)}}
  const b=[...g.op[0].o].sort((a,b)=>PLAYERS[b].r-PLAYERS[a].r)[0];G.cup.act.call(this,g,0,'take',b);this.zug(g)},
 adv(g){G.cup.adv.call(this,g);if(g.ph==='brk'){g.ok=[];g.c=LOCAL?null:mk(90000)}},
 tick(g){if(!LOCAL&&g.ph==='build'&&g.c&&due(g.c)){this.auto(g);return true}
  if(!LOCAL&&g.ph==='brk'&&g.c&&(due(g.c)||g.ok.length&&this.alle(g))){if(g.op[0])g.op[0]=null;this.fertig(g);return true}
  return G.cup.tick.call(this,g)},
 ende(g){finish(g)},
 // Was am Ende angezeigt wird. l = Packs für jeden
 erg(g){const s=g.fo?.[0]&&g.sq?.[0]?this.str(g,0):null;return{w:g.wn||0,z:g.wn===4,old:g.old||[],l:g.old?.length?[...DLOHN[g.st][Math.min(4,g.wn)]]:[],f:g.fo?.[0],q:g.sq?.[0]?.map(x=>x&&PLAYERS[x[0]]?.key),r:s?.avg,ch:s?.ch}},
 wart(g){const l=range(PL()).filter(i=>!g.ok.includes(i)&&S.pl[i].on);return `Warte auf ${l.map(hn).join(', ')}`},
 knopf(g,t,an){const me=!LOCAL&&g.ok.includes(ME);return `<button class="btn ${me?'line':'gold'} wide" data-a="done" data-v="null" data-p="0" ${an?'':'disabled'}>${me?'Doch noch ändern':t}</button>${me?`<p class="hint">${this.wart(g)}</p>`:!LOCAL&&g.ok.length?`<p class="hint">${g.ok.map(hn).join(', ')} ${g.ok.length>1?'sind':'ist'} fertig.</p>`:''}`},
 offer5(g,i){const ich=LOCAL||dran(g)===ME,h=G.draft.offer5.call(this,g,i);if(!h)return '';const t=Object.entries(g.tp).map(([k,id])=>`<b style="color:${hc(+k)}">${hn(+k)}</b> würde ${esc(PLAYERS[id].n)} nehmen`).join('<br>');
  const x=ich?h:h.replace(/<button[^>]*data-a="joker".*?<\/button>/,'');return x.replace('<p class="pkh">',`<p class="pkt">${ich?LOCAL?`${hn(dran(g))} wählt`:'Du wählst':`${hn(dran(g))} wählt. Tippe eine Karte an, um sie zu empfehlen.`}${t?'<br>'+t:''}</p><p class="pkh">`)},
 view(g){const d=dran(g),ich=LOCAL||d===ME,sp=h=>ich?h:h.replace(/<button (data-a="form")/g,'<button disabled $1').replace(/<button class="sl  /g,'<button disabled class="sl  ');
  const wer=`<b style="color:${hc(d)}">${ich&&!LOCAL?'Du bist':hn(d)+' ist'} dran</b>`,uhr=g.c?`${bar(g.c)}<span>${secs(g.c)}</span>`:'';
  if(g.ph==='build'){const n=this.cnt(g,0),f=this.full(g,0)&&n>=this.zu;if(!g.fo[0])return `<div class="bdt">${wer}${uhr}</div>${sp(this.forms(g,0))}`;
   return `<div class="bdt">${f?'<b>Team steht</b>':wer}${uhr||`<span>${n} / ${this.zu}</span>`}</div><p class="hint">${f?'Jetzt noch umstellen, wenn ihr wollt.':`${n} von ${this.zu} Karten. ${ich?'Tippe auf einen freien Platz.':'Umstellen kannst du jederzeit.'}`}</p>${sp(this.board(g,0))}${f?this.knopf(g,'Team ist fertig',!g.op[0]):''}${this.offer5(g,0)}`}
  if(g.ph==='brk'){const h=g.bk==='h',M=g.mt?.[0];return `${h?vZwi(M):''}<div class="bdt"><b>${h?`Wechsel ${this.subs(g,0)} / ${SUBS}`:'Aufstellung'}</b>${uhr}</div><p class="hint">${h?'Ihr wechselt gemeinsam. Wer von der Bank kommt, ist frisch (+1). Eure Chemie bleibt, wie sie ist.':'Ihr stellt gemeinsam um.'}</p>${this.board(g,0)}${this.knopf(g,h?'Zweite Halbzeit':'Fertig',true)}`}
  return G.cup.view.call(this,g)}};

// ===== Boss zusammen: gemeinsam aus starken Karten ziehen, dann ein Spiel gegen den Boss in voller Stärke =====
const BKL=['legende','spez'],BKMIN=85;
G.bossk={...G.duo,name:'Boss zusammen',tag:'Ein Spiel, volle Kraft, keine Hilfe',
 rules:['Der Boss ist die beste Elf aller Sonderkarten, mit Messi, Ronaldo und Neuer auf 99. Er spielt noch einen Punkt stärker als auf seinen Karten.',`Ihr zieht abwechselnd euer Team. Dafür kommen nur Karten ab ${BKMIN}.`,'Ein Spiel entscheidet. Steht es unentschieden, geht es in die Verlängerung und ins Elfmeterschießen.'],
 opts:null,
 start(g){this.anf(g,2);g.bossk=1;g.hc=BHC},
 opp(g){const B=bossElf();this.foe('Der Boss');PT()[1].pat=1;g.fo[1]=B.f;g.sq[1]=B.q.map(x=>[x,0])},
 wp:()=>'',
 on(g){this.elfZur(g);g.old.push([PT()[1].n,...g.er2,g.pn?.map(l=>l.reduce((a,b)=>a+b,0))||null]);g.wn=g.win?1:0;finish(g)},
 erg(g){const e=G.duo.erg.call(this,g);return{...e,w:g.wn?4:g.old?.length?1:0,z:!!g.wn,boss:1,l:g.old?.length?g.wn?BKL:['gold']:[]}},
 right:()=>'Boss'};

// ===== Klau-Draft: jeder spielt gegen eigene Gegner, wer am höchsten gewinnt, klaut einem Mitspieler einen Spieler =====
// Parteien 0..N-1 sind die Spieler, N..2N-1 ihre Gegner (g.bt). g.mt enthält nur die laufende Runde, Spiel i gehört Spieler i.
// Online laufen alle Spiele gleichzeitig, und jedes Handy zeigt seins (li). An einem Gerät laufen sie nacheinander (g.mi).
const RRU=4;
G.raub={...G.draft,name:'Klau-Draft',tag:'Jeder gegen eigene Gegner. Wer am höchsten gewinnt, klaut',max:4,
 rules:['Jeder baut Startelf und Bank aus Fünfer-Auswahlen. Der erste Spieler, den du setzt, ist dein Kapitän. Ihn kann niemand klauen.','Dann spielt jeder vier Runden gegen eigene Gegner, alle gleichzeitig. Die Gegner sind für alle gleich stark und werden von Runde zu Runde besser.','Wer mit der höchsten Tordifferenz gewinnt, klaut einem Mitspieler einen Spieler und hat ihn sofort im Team. Bei gleicher Differenz zählen die Tore.','Der Beklaute zieht Ersatz aus drei verdeckten Karten. Eine ist ein Glücksgriff und meist besser als der Geklaute, eine ist schwächer, eine ist Pech.','Ein Sieg bringt 3 Punkte, ein Unentschieden 1. Die letzte Runde zählt doppelt.'],
 opts:[['st','Gegner',[[0,'Leicht'],[1,'Mittel'],[2,'Schwer'],[3,'Profi']],1],['z','Zeit',[[120,'2 Minuten'],[180,'3 Minuten'],[300,'5 Minuten']],1]],
 tot:()=>18,top:g=>g.n+BANK[g.n][0],
 li(g,i){return LOCAL||!(i>=0)||!g.mt?g:new Proxy(g,{get:(o,k)=>k==='mi'?i%N():o[k]})},
 ich(g){return LOCAL?g:this.li(g,Math.max(0,MU()))},
 start(g,o){G.draft.start.call(this,g,{n:11,z:o.z});Object.assign(g,{st:o.st,rd:0,kl:[],vs:[],bn:[],bt:[]})},
 next(g){if(g.ph==='show'){g.ba=range(N()).reduce((a,i)=>{return a+mass(this.str(g,i))},0)/N();g.tb=range(2*N()).map(()=>[0,0,0]);return this.naechst(g)}
  if(g.ph==='erg'){if(g.rd>=RRU-1)return finish(g);if(g.kw>=0){g.ph='klau';g.r=null;g.c=mk(LOCAL?120000:45000);fx(g,'titel2');return}g.rd++;return this.naechst(g)}
  if(g.ph==='zz'){g.rd++;return this.naechst(g)}finish(g)},
 // Gegner dieser Runde: gleiche Stärke für alle, gemessen am Schnitt eurer Teams zu Beginn. Wer klaut, hat es also wirklich leichter
 naechst(g){const n=N(),T=clamp(g.ba+STUFE[g.st][g.rd+1],66,96.5);g.fo.length=g.sq.length=n;g.bt=[];
  for(let i=0;i<n;i++){const u=S.un,z={fo:[],sq:[],bn:g.bn};S.un=[PT()[i],{}];try{G.duo.setz.call(G.duo,z,G.cup.bau(T,g.bn));g.bt.push({...S.un[1],m:undefined})}finally{S.un=u}g.fo.push(z.fo[1]);g.sq.push(z.sq[1])}
  g.mi=0;g.fl=[0];g.mt=range(n).map(i=>[i,n+i,[],[],[]]);g.r=null;this.brk(g,'m',range(n))},
 go(g){if(g.bk==='m'){g.mi=0;return this.kick(g)}g.hf=1;this.hz2(g,1);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle')},
 hz2(g,h){for(const i of LOCAL?[g.mi]:range(N()))this.half(this.li(g,i),h)},
 kick(g){g.hf=0;this.hz2(g,0);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle')},
 // Gemeinsame Uhr: Das Spiel mit der längsten Nachspielzeit gibt den Takt vor
 dur(g){return LOCAL?G.kader.dur.call(this,g):Math.max(...range(N()).map(i=>G.kader.dur.call(this,this.li(g,i))))},
 tore:M=>{const x=M[2].filter(e=>!e[1]).length;return[x,M[2].length-x]},
 adv(g){if(!g.hf)return this.brk(g,'h',LOCAL?[g.mi]:range(N()));if(LOCAL&&g.mi<N()-1){g.mi++;return this.kick(g)}this.elfZur(g);
  const w=g.rd===RRU-1?2:1;g.vs.push(g.mt.map((M,i)=>{const [x,y]=this.tore(M),t=g.tb[i];t[0]+=(x>y?3:x===y?1:0)*w;t[1]+=x-y;t[2]+=x;return[g.bt[i].n,x,y]}));
  const l=g.vs.at(-1).map((v,i)=>[v[1]-v[2],v[1],i]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  g.kw=w>1||l[0][0]<1?-1:l[1]&&l[1][0]===l[0][0]&&l[1][1]===l[0][1]?-2:l[0][2];g.ph='erg';g.c=null;g.r=mk(18000);fx(g,'schluss')},
 // Klauen darf der Sieger jeden, außer den Kapitänen und wen er selbst schon hat
 beute(g,o){const im=new Set(g.sq[g.kw].filter(Boolean).map(x=>PLAYERS[x[0]]?.n));return g.sq[o].filter(x=>x&&x[0]>=0&&x[0]!==g.cap[o]).map(x=>PLAYERS[x[0]]).filter(p=>!im.has(p.n)).sort((a,b)=>b.r-a.r)},
 // Was bringt er mir? Bester Platz in der Startelf, an dem er stärker ist als der Mann dort. Mein Kapitän bleibt
 platz(g,i,p){const F=this.fr(g,i).f,A=g.sq[i];return range(11).filter(k=>A[k]?.[0]!==g.cap[i]&&(kann(p,F[k])||p.pos[0]==='TW'&&F[k]==='TW')).map(k=>[this.er(g,p.id,F[k])-this.er(g,A[k]?.[0]??-1,F[k]),k]).sort((a,b)=>b[0]-a[0])[0]||[0,-1]},
 klaue(g,o,id){const w=g.kw,A=g.sq[w],B=g.sq[o],r=k=>A[k]?PLAYERS[A[k][0]]?.r??55:-1,tw=id=>PLAYERS[id]?.pos[0]==='TW',[pl,k]=this.platz(g,w,PLAYERS[id]),
   bank=x=>{const j=tw(x[0])?11:range(6).map(i=>12+i).sort((a,b)=>r(a)-r(b))[0];if(r(j)<(PLAYERS[x[0]]?.r??55))A[j]=x};
  const d=pl>0?A[k]:null;if(pl>0){A[k]=[id,0];if(d)bank(d)}else{const j=tw(id)?11:range(6).map(i=>12+i).sort((a,b)=>r(a)-r(b))[0];A[j]=[id,0]}
  const j=B.findIndex(x=>x&&x[0]===id);B[j]=[-1,0];g.kv=o;g.kj=j;g.ka=id;g.zi=this.ziehe(g,o,j,PLAYERS[id]);g.zw=null;g.kl.push([g.rd,w,o,id])},
 // Drei verdeckte Karten: Glücksgriff (gern eine Sonderkarte), etwas schwächer, deutlich schwächer
 ziehe(g,o,j,p){const pos=j<11?this.fr(g,o).f[j]:p.pos[0],nm=new Set(g.sq.slice(0,N()).flat().filter(x=>x?.[0]>=0).map(x=>PLAYERS[x[0]].n));nm.add(p.n);
  const nimm=(l,f,z)=>{const a=l.filter(q=>!nm.has(q.n)&&(pos==='TW'?q.pos[0]==='TW':isMain(q,pos)||q.pos[0]!=='TW'&&effR(q,pos)>=q.r-3)),b=a.filter(f),c=nahe(b.length?b:a,z),q=c[rnd(c.length)];nm.add(q.n);return q.id};
  const K1=KARTE.filter(q=>!q.w&&q.ev!=='goat'),P=PLAYERS.filter(q=>!q.x);
  // Hat er keinen besseren auf genau dieser Position, darf es auch eine Nebenposition sein
  const G1=K1.filter(q=>q.r>p.r&&!nm.has(q.n)&&(pos==='TW'?q.pos[0]==='TW':kann(q,pos)&&effR(q,pos)>p.r));let gl;if(G1.length){const c=nahe(G1,p.r+1+rnd(4));gl=c[rnd(c.length)];nm.add(gl.n);gl=gl.id}else gl=nimm(K1,q=>q.r>=p.r-2,p.r);
  return shuffle([gl,nimm(P,q=>q.r<p.r,p.r-3-rnd(3)),nimm(P,q=>q.r<p.r-5,p.r-9-rnd(5))])},
 zieh(g,k){g.zw=k;g.sq[g.kv][g.kj]=[g.zi[k],0];g.ph='zz';g.c=null;g.r=mk(14000);fx(g,g.zi.every(x=>PLAYERS[x].r<=PLAYERS[g.zi[k]].r)?'titel2':'no')},
 act(g,p,t,v){if(t==='again')return false;
  if(g.ph==='klau'){if(t!=='klau'||p!==g.kw||!Array.isArray(v)||v[0]===p||!(v[0]>=0&&v[0]<N())||!this.beute(g,v[0]).some(x=>x.id===v[1]))return false;this.klaue(g,...v);g.ph='zieh';g.c=mk(LOCAL?120000:30000);fx(g,'bid');return}
  if(g.ph==='zieh'){if(t!=='zieh'||p!==g.kv||![0,1,2].includes(v))return false;return this.zieh(g,v)}
  return G.draft.act.call(this,g,p,t,v)},
 tick(g){if(g.ph==='klau'){if(!due(g.c)&&(LOCAL||PT()[g.kw].on))return false;const l=range(N()).filter(o=>o!==g.kw).flatMap(o=>this.beute(g,o).map(p=>[o,p])).sort((a,b)=>this.platz(g,g.kw,b[1])[0]-this.platz(g,g.kw,a[1])[0])[0];this.klaue(g,l[0],l[1].id);g.ph='zieh';g.c=mk(LOCAL?120000:30000);return true}
  if(g.ph==='zieh'){if(!due(g.c)&&(LOCAL||PT()[g.kv].on))return false;this.zieh(g,rnd(3));return true}
  return G.draft.tick.call(this,g)},
 final(g){return range(N()).map(i=>g.tb?.[i]?+(g.tb[i][0]*1e4+g.tb[i][1]*100+g.tb[i][2]+this.str(g,i).f/1000).toFixed(3):0)},
 right:g=>g.ph==='build'||!g.mt?'Team bauen':`Runde ${g.rd+1} / ${RRU}`,
 // --- Anzeige ---
 // Verlauf: je Spieler eine Zeile mit seinen Ergebnissen und Punkten
 lauf(g){return `<div class="rbl">${range(N()).sort((a,b)=>g.tb[b][0]-g.tb[a][0]||g.tb[b][1]-g.tb[a][1]||g.tb[b][2]-g.tb[a][2]).map(i=>`<div style="--c:${pc(i)}"><b>${pn(i)}</b>${range(RRU).map(r=>{const v=g.vs[r]?.[i],k=g.kl.find(x=>x[0]===r);return `<i class="${v?v[1]>v[2]?'s':v[1]<v[2]?'n':'u':r===g.rd?'on':''}">${v?v[1]+':'+v[2]:r===RRU-1?'×2':r+1}${k&&k[1]===i?'<u class="g">▲</u>':k&&k[2]===i?'<u class="r">▼</u>':''}</i>`}).join('')}<strong>${g.tb[i][0]}</strong></div>`).join('')}</div>`},
 view(g){const me=LOCAL?-1:MU();
  if(g.ph==='erg'){const w=g.kw,V=g.vs[g.rd],e=g.rd===RRU-1;return `<h2 class="ct">${e?'Endstand':`Runde ${g.rd+1}`}</h2><div class="rbe">${V.map((v,i)=>`<div class="${i===w?'w':''}" style="--c:${pc(i)}"><b>${pn(i)}</b><strong>${v[1]}:${v[2]}</strong><span>${esc(v[0])}</span><em>${v[1]-v[2]>0?'+':''}${v[1]-v[2]}</em></div>`).join('')}</div><p class="kln">${e?'Die letzte Runde zählte doppelt.':w>=0?`Höchster Sieg der Runde. <b>${w===me?'Du':pn(w)}</b> ${w===me?'darfst':'darf'} klauen.`:w===-2?'Gleich hoch gewonnen. Niemand klaut.':'Keiner hat gewonnen. Niemand klaut.'}</p>${this.lauf(g)}${waitRev(g)}`}
  if(g.ph==='klau'){const w=g.kw,ich=LOCAL||me===w,os=range(N()).filter(o=>o!==w);return `<div class="bdt"><b>${ich&&!LOCAL?'Greif zu':`${pn(w)} klaut`}</b>${bar(g.c)}<span>${secs(g.c)}</span></div><p class="hint">${ich?'Er spielt ab sofort für dich. Die grüne Zahl zeigt, wie viel stärker er einen Platz in deiner Startelf macht.':me>=0?`${pn(w)} sucht sich einen Spieler aus. Dein Kapitän ist sicher.`:`${pn(w)} sucht sich einen Spieler aus.`}</p>${os.map(o=>`<h3 class="rbo" style="--c:${pc(o)}">${o===me?'Dein Team':`Team ${pn(o)}`}</h3><div class="kgr klg">${this.beute(g,o).map(p=>{const [x,k]=this.platz(g,w,p);return `<button data-a="klau" data-v="[${o},${p.id}]" data-p="${w}" data-k="kl${o}.${p.id}" ${ich?'':'disabled'}>${karte(p,'p')}<span>${p.pos.slice(0,3).join(', ')}</span>${x>0?`<em>+${x} ${this.fr(g,w).f[k]}</em>`:'<em class="b">Bank</em>'}</button>`}).join('')}</div>`).join('')}`}
  if(g.ph==='zieh'||g.ph==='zz'){const o=g.kv,ich=LOCAL||me===o,a=PLAYERS[g.ka],z=g.ph==='zz',n=z&&PLAYERS[g.zi[g.zw]],d=z?n.r-a.r:0;
   return `<div class="bdt"><b>${z?g.zi.every(x=>PLAYERS[x].r<=n.r)?'Glücksgriff!':d>-7?'Geht so':'Pech gehabt':ich&&!LOCAL?'Zieh deinen Ersatz':`${pn(o)} zieht Ersatz`}</b>${z?'':`${bar(g.c)}<span>${secs(g.c)}</span>`}</div><div class="rbk">${karte(a,'m')}<p><b>${pn(g.kw)}</b> hat ${o===me?'dir':pn(o)} <b>${esc(a.n)}</b> geklaut.${z?` Dafür kommt <b>${esc(n.n)}</b>.`:g.zi.some(x=>PLAYERS[x].r>a.r)?' Eine Karte ist besser als er, eine schwächer, eine deutlich schwächer.':' Besser als er ist auf dieser Position kaum einer. Eine Karte ist stark, eine ordentlich, eine schwach.'}</p></div>
   <div class="rbz ${z?'auf':''}">${g.zi.map((id,k)=>`<button data-a="zieh" data-v="${k}" data-p="${o}" data-k="zi${g.rd}.${k}" class="${z&&k===g.zw?'w':''}" aria-label="Karte ${k+1}" ${ich&&!z?'':'disabled'}>${z?karte(PLAYERS[id],'p'):`<i class="vdk"><b>${k+1}</b></i>`}</button>`).join('')}</div>${z?`${this.lauf(g)}${waitRev(g)}`:''}`}
  if(g.ph==='brk'||g.ph==='sim'){const L=this.ich(g),i=LOCAL?g.ph==='sim'||g.bk==='h'?g.mi:g.who.find(x=>!g.rdy[x])??0:Math.max(0,me),b=N()+i,sb=g.ph==='brk'&&g.bk==='m'&&this.str(g,b);
   const kopf=sb?`${this.lauf(g)}<div class="rbg"><small>${g.rd===RRU-1?'Letzte Runde, zählt doppelt':`Runde ${g.rd+1}`}, Gegner${LOCAL?' von '+pn(i):''}</small>${clubKey[TP(b).n]?`<span class="crg">${crest(TP(b).n)}</span>`:jersey(pc(b),TP(b).num,TP(b).pat)}<b>${pn(b)}</b><span>Rating ${sb.avg} · Chemie ${sb.ch}</span></div>`:'';
   return kopf+(g.ph==='sim'&&!LOCAL?'<div id="rlv" data-keep data-k="rlv"></div>':'')+G.draft.view.call(this,L)}
  return G.draft.view.call(this,g)},
 // Während des eigenen Spiels stehen oben die Zwischenstände der anderen
 frame(g){const L=this.ich(g);G.draft.frame.call(this,L);const e=g.ph==='sim'&&$('#rlv');if(!e)return;const [ta,tb]=this.span(g),mm=ta+(tb-ta)*clamp(el(g.c)/(this.dur(g)-2200),0,1);
  const t=range(N()).map(i=>{const l=g.mt[i][2].filter(v=>v[0]<=mm),x=l.filter(v=>!v[1]).length,y=l.length-x;return{i,x,y}}),m=Math.max(...t.map(a=>(a.x-a.y)*100+a.x)),f=t.filter(a=>(a.x-a.y)*100+a.x===m),h=t.map(a=>`<span class="${f.length===1&&f[0].i===a.i&&a.x>a.y?'w':''}" style="--c:${pc(a.i)}">${a.i===MU()?'Du':pn(a.i)} <b>${a.x}:${a.y}</b></span>`).join('');if(this.rk!==h||!e.firstChild){this.rk=h;e.innerHTML=h}}};
// Werte aus der laufenden Partie kommen immer aus dem Spiel dieses Spielers
for(const k of ['subs','nt','chg','swap','vor','opts2','tgt','sheet','slot','board'])G.raub[k]=function(g,i,...a){return G.draft[k].call(this,this.li(g,i),i,...a)};
G.raub.chemP=function(g,ids,F,i){return G.draft.chemP.call(this,i==null?g:this.li(g,i),ids,F,i)};

// ===== Turnier: mehrere Spiele am Stück, das letzte zählt doppelt =====
// S.to = {l: Spiele, i: welches gerade, p: Punkte je Gerät, f: Punkte im Finale}. Bei Gleichstand entscheidet das Finale
const TKURZ=['quiz','flaggen','bombe','gebot','blick','karussell','schaetz','hagel','hl','wer','duell','bluff','ttt'],TLEN={k:'Kurz',l:'Lang'};
const TOPT={bombe:{n:3},gebot:{n:3},draft:{n:5,z:120},elfer:{n:3}};
function turnNeu(v){const a=TKURZ.filter(k=>DA()>=(G[k].min||2)),n=a.filter(k=>!S.hist.includes(k)),l=shuffle(n.length>2?n:a);return{l:v==='l'?S.mi?[l[0],l[1],l[2],l[3]||'quiz','elfer']:[l[0],l[1],'elfer',l[2],'draft']:[l[0],l[1],'elfer'],i:0,p:{}}}
// Kürzeste Fassung jedes Spiels, damit ein Turnier nicht den ganzen Abend dauert
const turnOpt=k=>{if(!S.to)return {};const n=(G[k].opts||[]).find(o=>o[0]==='n');return TOPT[k]||(n?{n:n[2][0][0]}:{})};
const turnEnd=()=>!!S.to&&S.to.i>=S.to.l.length;
function turnPlus(add){const t=S.to;if(!t)return;const x=t.i===t.l.length-1?2:1;add.forEach((a,i)=>(S.un?S.un[i].m:[i]).forEach(q=>{const id=S.pl[q].id;t.p[id]=(t.p[id]||0)+a*x;if(x>1)(t.f??={})[id]=a}));t.i++}
const turnP=i=>S.to.p[S.pl[i]?.id]||0,turnSieg=()=>{const m=Math.max(...range(PL()).map(turnP));const l=range(PL()).filter(i=>turnP(i)===m),f=i=>S.to.f?.[S.pl[i]?.id]||0,h=Math.max(...l.map(f));return l.filter(i=>f(i)===h)};
const vTurnP=()=>`<ol class="tuw">${S.to.l.map((k,i)=>`<li class="${i<S.to.i?'ok':i===S.to.i?'on':''}">${icon(k)}<span>${G[k].name}${i===S.to.l.length-1?' ×2':''}</span></li>`).join('')}</ol>`;
const turnR=i=>turnP(i)+(turnEnd()?(S.to.f?.[S.pl[i]?.id]||0)/100:0);
const vTurnT=()=>`<div class="rank">${range(PL()).sort((a,b)=>turnR(b)-turnR(a)).map(i=>`<div style="--c:${hc(i)}"><i>${1+range(PL()).filter(k=>turnR(k)>turnR(i)).length}</i>${jersey(hc(i),S.pl[i].num,S.pl[i].pat)}<b>${hn(i)}</b><strong>${turnP(i)}</strong></div>`).join('')}</div>`;
const POKS='<svg class="pok" viewBox="0 0 120 130" aria-hidden="true"><defs><linearGradient id="pkg" x1="0" x2="1"><stop stop-color="#8a671b"/><stop offset=".35" stop-color="#fbe9ae"/><stop offset=".6" stop-color="#d4af37"/><stop offset="1" stop-color="#7c5b15"/></linearGradient></defs><path d="M34 18H12c0 26 9 38 28 40M86 18h22c0 26-9 38-28 40" fill="none" stroke="url(#pkg)" stroke-width="7" stroke-linecap="round"/><path d="M30 8h60v32c0 24-13 38-30 38S30 64 30 40z" fill="url(#pkg)"/><path d="M54 76h12l3 20H51z" fill="url(#pkg)"/><path d="M36 96h48v10H36z" fill="url(#pkg)"/><path d="M30 106h60v16H30z" fill="#17130d" stroke="#d4af37" stroke-width="2"/><path d="M40 16c0 24 3 36 10 46" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/></svg>';
const vTurnEnd=()=>{const t=S.to,w=turnSieg();if(turnEnd())return `<div class="tup"><small>Turniersieg</small>${POKS}<h1>${w.map(hn).join(' & ')}</h1></div>${turnLohn()}${vTurnT()}${BOSS()?btn('Neues Turnier','turn',t.l.length>3?'l':'k','gold wide')+btn('Zum Hauptmenü','hub',null,'line wide'):'<p class="say">Gleich geht’s weiter</p>'}`;
 return `<h2>Turnierstand</h2>${vTurnT()}${vTurnP()}${BOSS()?btn(`Weiter: ${G[t.l[t.i]].name}`,'pick',t.l[t.i],'gold wide'):'<p class="say">Gleich geht’s weiter</p>'}`};
const vTurnHub=()=>{const a=BOSS()&&DA()>1?'':'disabled';return `<div class="tuh"><span>${icon('pokal')}</span><div><b>Turnier</b><p>Mehrere Spiele am Stück, das Finale zählt doppelt. Am Ende gibt es den Pokal.</p></div><div class="two"><button class="btn gold" data-a="turn" data-v="${j('k')}" ${a}>3 Spiele</button><button class="btn line" data-a="turn" data-v="${j('l')}" ${a}>5 Spiele</button></div></div>`};
// ---- Belohnung im eigenen Klub, einmal je Spiel ----
function lohnEin(id,l){let x=K.on.find(o=>o[0]===id);if(!x){x=[id,l];K.on=[...K.on,x].slice(-30);gibPack([...l])}return x[1]}
const vLohnL=l=>l.length?`<div class="onl onm"><div class="pks">${l.map(x=>vPack(x)).join('')}</div><p>${l.length>1?`${l.length} Packs liegen`:'Ein Pack liegt'} in deinem Klub bereit.</p></div>`:'';
const turnLohn=()=>LOCAL||ME<0?'':vLohnL(lohnEin([S.code,S.hist.length,'to'].join('.'),turnSieg().includes(ME)?['spez','gold']:['gold']));
function vKoopEnd(){const r=S.res,l=LOCAL||ME<0||!r.l.length?'':vLohnL(lohnEin([S.code,S.hist.length,r.k].join('.'),r.l));
 return `<section class="end koe"><small>${G[r.k].name}</small><h1>${r.boss?r.z?'Boss besiegt!':r.old.length?'Der Boss war stärker':'Abgebrochen':r.z?'Der Draft gehört euch':r.old.length?`Aus im ${RUNDE[r.w]||'Finale'}`:'Abgebrochen'}</h1>
 ${r.old.length?`<ul class="koo">${r.old.map(([n,a,b,p],i)=>`<li><span>${r.boss?'Ergebnis':RUNDE[i]}</span><b>${esc(n)}</b><strong>${a}:${b}${p?`<small>${p[0]}:${p[1]} i. E.</small>`:''}</strong></li>`).join('')}</ul>`:''}${l}
 ${r.f&&r.q?.slice(0,11).every(Boolean)?`${mini({f:r.f,q:r.q})}<p class="hint">Rating ${r.r}, Chemie ${r.ch}</p>`:''}
 ${r.w?`<p class="say">Jeder von euch bekommt ${r.w} ${r.w===1?'Punkt':'Punkte'} für die Gesamtwertung.</p>`:''}${BOSS()?btn('Nochmal','pick',r.k,'gold wide')+btn('Zum Hauptmenü','hub',null,'line wide'):'<p class="say">Gleich geht’s weiter</p>'}</section>`}
