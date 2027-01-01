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
 fertig(g){g.ok=[];g.c=null;return G.cup.act.call(this,g,0,'done')},
 act(g,p,t,v){if(p)return false;const wer=LOCAL?dran(g):WER;
  if(t==='done'&&(g.ph==='build'||g.ph==='brk')){if(!this.full(g,0)||g.op[0]||g.ph==='build'&&this.cnt(g,0)<this.zu)return false;if(LOCAL)return this.fertig(g);
   g.ok=g.ok.includes(wer)?g.ok.filter(x=>x!==wer):[...g.ok,wer];fx(g,'pop');if(this.alle(g))this.fertig(g);return}
  if(g.ph==='build'){
   if(t==='take'&&g.op[0]&&wer!==dran(g)){if(!g.op[0].o.includes(v))return false;g.tp[wer]=v;fx(g,'pop');return}
   if(['form','open','take','joker'].includes(t)){if(wer!==dran(g))return false;const r=G.cup.act.call(this,g,p,t,v);if(r!==false&&(t==='form'||t==='take'))this.zug(g);if(t==='joker')g.tp={};return r}}
  const r=G.cup.act.call(this,g,p,t,v);if(r!==false&&t==='auf'){g.ok=[];if(!LOCAL)g.c=mk(90000)}return r},
 // Zeit um: Es geht von allein weiter, sonst hängt die Runde an einem, der kurz weg ist
 auto(g){if(!g.fo[0]){g.fo[0]=g.fs[0];return this.zug(g)}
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
  if(g.ph==='brk'){const h=g.bk==='h',M=g.mt?.[0];return `${h?`<div class="hts"><b style="color:${pc(0)}">${pn(0)}</b><strong>${M[2].filter(e=>!e[1]).length}:${M[2].filter(e=>e[1]).length}</strong><b style="color:${pc(1)}">${pn(1)}</b></div>`:''}<div class="bdt"><b>${h?`Wechsel ${this.subs(g,0)} / ${SUBS}`:'Aufstellung'}</b>${uhr}</div><p class="hint">${h?'Ihr wechselt gemeinsam. Wer von der Bank kommt, ist frisch (+3), hat aber keine Chemie.':'Ihr stellt gemeinsam um.'}</p>${this.board(g,0)}${this.knopf(g,h?'Zweite Halbzeit':'Fertig',true)}`}
  return G.cup.view.call(this,g)}};

// ===== Boss zusammen: Jede richtige Antwort schwächt ihn, dann zieht ihr elf Spieler und greift an =====
// Kraft des Bosses: bei null Treffern fast unschlagbar, bei allen Treffern ein Spiel auf Augenhöhe
const BKR=[8,-3],BKL=['premium','spez'];
G.bossk={...G.duo,name:'Boss zusammen',tag:'Erst schwächen, dann besiegen',zu:11,
 rules:['Der Boss ist die beste Elf aller Sonderkarten, mit Messi und Ronaldo auf 99.','Zuerst zehn schnelle Fragen: Jede richtige Antwort von euch macht ihn schwächer.','Dann zieht ihr abwechselnd eure Startelf, die Bank kommt zufällig dazu. Ein Spiel entscheidet.'],
 opts:[[LVL[0],'Fragen',LVL[2],0]],
 start(g,o){g.d=o.d;g.q=duSet(LOCAL?Math.ceil(10/PL())*PL():10,o.d);g.i=0;g.se=PT().map(()=>0);g.an=firstP('duell');g.hit=[0,0];G.duell.go.call(this,g)},
 quote:g=>g.hit[1]?g.hit[0]/g.hit[1]:0,
 rev(g){G.duell.rev.call(this,g);const r=duR(g.q[g.i]);range(PL()).forEach(i=>{if(LOCAL?i!==(g.an+g.i)%PL():!S.pl[i].on&&g.vo[i]==null)return;g.hit[1]++;if(g.vo[i]===r)g.hit[0]++})},
 next(g){if(g.ph!=='rev')return;if(++g.i<g.q.length)return G.duell.go.call(this,g);g.r=null;this.anf(g,2);g.bossk=1},
 act(g,p,t,v){if(!S.un)return G.duell.act.call(this,g,p,t,v);return G.duo.act.call(this,g,p,t,v)},
 zug(g){G.duo.zug.call(this,g);if(g.ph==='build'&&this.cnt(g,0)===11)for(let k=11;k<18;k++){const o=this.deal5(g,0,k);g.sq[0][k]=[o[rnd(o.length)],0]}},
 opp(g){const B=bossElf();this.foe('Der Boss');PT()[1].pat=1;g.fo[1]=B.f;g.sq[1]=B.q.map(x=>[x,0]);g.hc=0;const b=this.str(g,1).f,q=this.quote(g);
  // Zur Hälfte zählt euer Team, zur Hälfte ein fester Maßstab: Gut gezogen lohnt sich also
  g.hc=Math.round(((this.str(g,0).f+BMASS)/2+BKR[0]+(BKR[1]-BKR[0])*q-b)*2)/2},
 tick(g){return S.un?G.duo.tick.call(this,g):G.duell.tick.call(this,g)},
 wp(g){const k=Math.round(100-this.quote(g)*60);return `<div class="bkr"><b>Kraft</b><div class="bar"><i style="transform:scaleX(${k/100})"></i></div><b>${k} %</b></div>`},
 on(g){g.old.push([PT()[1].n,...g.er2,g.pn?.map(l=>l.reduce((a,b)=>a+b,0))||null]);g.wn=g.win?1:0;finish(g)},
 erg(g){const e=G.duo.erg.call(this,g);return{...e,w:g.wn?4:g.old?.length?1:0,z:!!g.wn,boss:1,hit:g.hit,l:g.old?.length?g.wn?BKL:['gold']:[]}},
 right:g=>S.un?'Boss':`${g.i+1} / ${g.q.length}`,
 view(g){if(!S.un)return `<p class="say">Getroffen: <b class="ok">${g.hit[0]}</b> von ${g.hit[1]}. Je mehr, desto schwächer der Boss.</p>${G.duell.view.call(this,g)}`;
  const h=G.duo.view.call(this,g);return h}};
const BMASS=88;

// ===== Klau-Draft gegeneinander =====
G.raub={...G.draft,name:'Klau-Draft',tag:'Wer gewinnt, klaut dem Gegner einen Spieler',max:2,
 rules:['Jeder baut Startelf und Bank aus Fünfer-Auswahlen. Der erste Spieler, den du setzt, ist dein Kapitän.','Ihr spielt, bis einer zwei Siege hat, höchstens drei Spiele. Nach jedem Sieg klaut der Sieger einen Spieler vom Gegner und gibt ihm dafür seinen schwächsten Bankspieler.','Der Kapitän ist sicher, ihn kann niemand klauen. Nach einem Unentschieden wird nicht geklaut.'],
 opts:[['z','Zeit',[[120,'2 Minuten'],[180,'3 Minuten'],[300,'5 Minuten']],1]],
 tot:()=>18,top:g=>g.n+BANK[g.n][0],
 start(g,o){G.draft.start.call(this,g,{n:11,z:o.z});g.kl=[];g.si=[0,0]},
 sim(g){g.fl=[[0,1],[1,0],[0,1]];g.mt=g.fl.map(f=>[...f,[],[],[]]);g.tb=PT().map(()=>[0,0,0]);g.old=[];g.mi=0;this.kick(g)},
 adv(g){const w=[...g.mt[g.mi].slice(0,2)];if(!g.hf)return this.brk(g,'h',w);this.book(g);const [a,b,x,y]=g.old.at(-1),s=x>y?a:y>x?b:-1;if(s>=0)g.si[s]++;g.mi++;
  if(g.mi>2||Math.max(...g.si)>1){g.mt=g.mt.slice(0,g.mi);g.fl=g.fl.slice(0,g.mi);g.ph='table';g.c=null;g.r=mk(30000);return}
  if(s<0)return this.brk(g,'m',[0,1]);g.kw=s;g.ph='klau';g.c=mk(LOCAL?120000:40000);fx(g,'titel2')},
 // Diese Spieler darf der Sieger nehmen: nicht den Kapitän, niemanden, den er selbst hat, und nicht den einzigen Torwart
 beute(g){const w=g.kw,l=1-w,im=new Set(g.sq[w].filter(Boolean).map(x=>PLAYERS[x[0]]?.n)),q=g.sq[l].filter(x=>x&&x[0]>=0).map(x=>PLAYERS[x[0]]),tw=q.filter(p=>p.pos[0]==='TW').length;
  return q.filter(p=>p.id!==g.cap[l]&&!im.has(p.n)&&(p.pos[0]!=='TW'||tw>1)).sort((a,b)=>b.r-a.r)},
 klaue(g,id){const w=g.kw,l=1-w,A=g.sq[w],B=g.sq[l],r=k=>A[k]?PLAYERS[A[k][0]]?.r??55:-1,tw=PLAYERS[id].pos[0]==='TW',
   fr=range(7).map(i=>11+i).filter(k=>tw||PLAYERS[A[k]?.[0]]?.pos[0]!=='TW'||!A[k]),k=(fr.length?fr:[17]).sort((a,b)=>r(a)-r(b))[0],j=B.findIndex(x=>x&&x[0]===id),d=A[k];
  A[k]=[id,0];const weg=d&&d[0]>=0&&!B.some(x=>x&&PLAYERS[x[0]]?.n===PLAYERS[d[0]].n)?d:null;B[j]=null;
  if(j<11){const pos=this.fr(g,l).f[j];let b=-1;for(let n=11;n<18;n++)if(B[n]&&this.er(g,B[n][0],pos)>=60&&(b<0||this.er(g,B[n][0],pos)>this.er(g,B[b][0],pos)))b=n;if(b>=0){B[j]=B[b];B[b]=weg}else B[j]=weg||[-1,0]}else B[j]=weg;
  g.kl.push([w,id,weg?.[0]??-1])},
 act(g,p,t,v){if(t==='again')return false;
  if(g.ph==='klau'){if(t!=='klau'||p!==g.kw||!this.beute(g).some(x=>x.id===v))return false;this.klaue(g,v);fx(g,'bid');this.brk(g,'m',[0,1]);return}
  return G.draft.act.call(this,g,p,t,v)},
 tick(g){if(g.ph==='klau'){if(!due(g.c)&&PT()[g.kw].on)return false;const b=this.beute(g)[0];if(b)this.klaue(g,b.id);this.brk(g,'m',[0,1]);return true}return G.draft.tick.call(this,g)},
 right:g=>g.ph==='klau'?'Klauen':G.draft.right.call(G.raub,g),
 view(g){const st=g.old?.length?`<p class="kst"><b style="color:${pc(0)}">${pn(0)}</b><strong>${g.si[0]} : ${g.si[1]}</strong><b style="color:${pc(1)}">${pn(1)}</b></p>`:'';
  if(g.ph==='klau'){const w=g.kw,ich=LOCAL||MU()===w;return `${st}<div class="bdt"><b>${ich&&!LOCAL?'Greif zu':`${pn(w)} klaut`}</b>${bar(g.c)}<span>${secs(g.c)}</span></div><p class="hint">${ich?`Nimm ${pn(1-w)} einen Spieler weg. Er kommt auf deine Bank.`:`${pn(w)} nimmt dir gleich einen Spieler weg. Dein Kapitän ist sicher.`}</p><div class="kgr klg">${this.beute(g).map(p=>`<button data-a="klau" data-v="${p.id}" data-p="${w}" data-k="kl${p.id}" ${ich?'':'disabled'}>${karte(p,'p')}<span>${p.pos.slice(0,3).join(', ')}</span></button>`).join('')}</div>`}
  const k=g.ph==='brk'&&g.bk==='m'&&g.kl.at(-1),neu=k&&g.old.at(-1)&&g.kl.length===g.si[0]+g.si[1]&&g.old.at(-1)[2]!==g.old.at(-1)[3],x=neu?`<p class="kln"><b>${pn(k[0])}</b> hat ${esc(PLAYERS[k[1]].n)} geklaut${k[2]>=0?`, dafür kommt ${esc(PLAYERS[k[2]].n)} zu ${pn(1-k[0])}`:''}.</p>`:'';
  return (g.ph==='brk'&&g.bk==='m'?st+x:'')+G.draft.view.call(this,g).replace(/<div class="nextrow"><button[^>]*data-a="again".*?<\/div>/,'')}};

// ===== Turnier: mehrere Spiele am Stück, das letzte zählt doppelt =====
// S.to = {l: Spiele, i: welches gerade, p: Punkte je Gerät, f: Punkte im Finale}. Bei Gleichstand entscheidet das Finale
const TKURZ=['quiz','flaggen','bombe','gebot','blick','karussell','schaetz','hagel','hl','wer','duell','bluff','ttt'],TLEN={k:'Kurz',l:'Lang'};
const TOPT={bombe:{n:3},gebot:{n:3},draft:{n:5,z:120},elfer:{n:3}};
function turnNeu(v){const a=TKURZ.filter(k=>DA()>=(G[k].min||2)),n=a.filter(k=>!S.hist.includes(k)),l=shuffle(n.length>2?n:a);return{l:v==='l'?[l[0],l[1],'elfer',l[2],'draft']:[l[0],l[1],'elfer'],i:0,p:{}}}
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
 ${r.boss&&r.hit?`<p class="say">${r.hit[0]} von ${r.hit[1]} Antworten waren richtig.</p>`:''}${r.old.length?`<ul class="koo">${r.old.map(([n,a,b,p],i)=>`<li><span>${r.boss?'Angriff':RUNDE[i]}</span><b>${esc(n)}</b><strong>${a}:${b}${p?`<small>${p[0]}:${p[1]} i. E.</small>`:''}</strong></li>`).join('')}</ul>`:''}${l}
 ${r.f&&r.q?.slice(0,11).every(Boolean)?`${mini({f:r.f,q:r.q})}<p class="hint">Rating ${r.r}, Chemie ${r.ch}</p>`:''}
 ${r.w?`<p class="say">Jeder von euch bekommt ${r.w} ${r.w===1?'Punkt':'Punkte'} für die Gesamtwertung.</p>`:''}${BOSS()?btn('Nochmal','pick',r.k,'gold wide')+btn('Zum Hauptmenü','hub',null,'line wide'):'<p class="say">Gleich geht’s weiter</p>'}</section>`}
