// ===== Draft-Bereich: Spiele =====
// Baut auf dem Draft-Modus auf (Aufstellung, Chemie, Halbzeit, Simulation), nur mit Sammelkarten.
// S.solo = ein Spieler gegen Bots. PT()[1] ist der jeweilige Gegner.
const BOTN=['Legenden-Elf','Legenden-Elf 2','Legenden-Elf 3','Legenden-Elf 4','Legenden-Elf 5'];
const RUNDE=['Achtelfinale','Viertelfinale','Halbfinale','Finale'];
// Wie stark sind die Gegner je Runde, im Vergleich zum eigenen Team
const STUFE=[['Leicht',-5.8,-4.4,-3,-1.2],['Mittel',-2.6,-1.5,-.5,.6],['Schwer',-1.2,-.3,.6,1.5],['Profi',-.3,.6,1.5,2.4]];
// Gegner richten sich nach deinem Team, aber nur bis zu einem guten Draft. Was darüber liegt, zieht sie nur zu 40 % mit: Wer besser zieht, hat es also leichter
const MASS=89.5,mass=s=>{const b=s.f+(28-s.ch)/11;return b>MASS?MASS+(b-MASS)*.4:b};
const MUELL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.500h16M9.500 6V3.500h5V6M6 6.500l1 14h10l1-14M10 10.500v6.500M14 10.500v6.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
G.cup={...G.draft,name:'Draft',min:99,solo:1,rules:['Wähle eine von fünf Formationen und zieh für jeden Platz eine von fünf Karten. Was kommt, ist reines Glück. Halte eine Karte gedrückt, dann siehst du dein Team. Zum Schluss suchst du dir einen von fünf zufälligen Trainern aus.','Dann geht es durch vier Runden. Wer verliert, ist raus. Steht es nach 90 Minuten unentschieden, geht es in die Verlängerung und danach ins Elfmeterschießen.','Vor jedem Spiel und in der Halbzeit darfst du umstellen, in der Halbzeit bis zu fünf Wechsel von der Bank.','Die Gegner werden von Runde zu Runde stärker. Ziehst du richtig gut, wachsen sie nur wenig mit. Sie wechseln nie, deshalb zählt bei ihrem Rating nur die Startelf.','Je weiter du kommst, desto bessere Packs gibt es. Vier Siege sind der komplette Sieg.'],
 // m: 'd' Draft, 'l' Liga, 't' Aufstellung der Dream-Teams bearbeiten
 top(g){return g.m==='d'?G.draft.top.call(this,g):g.n+BANK[g.n][0]},
 start(g,o){Object.assign(g,{v:5,hv:1,n:11,m:o.m,bud:1000,fs:forms5(11),fo:[null,null],us:[],jo:[1,0],op:[null,null],rdy:[0,0],cap:[-1,-1],tu:0,rd:0,wn:0,st:o.st??1,mo:o.mo||'',sta:{},old:[],tb:[[0,0,0],[0,0,0]],sq:[Array(23).fill(null),Array(18).fill(null)],ph:'build',c:null});
  if(g.mo==='tag')g.td=tagK();
  if(g.mo==='regel'){g.rw=wocheN();g.re=REGELN.indexOf(regelN());const f=regelN().fo;if(f)g.fs=shuffle(Object.keys(FORM[11]).filter(f)).slice(0,5)}
  if(o.m!=='d'){g.fo[0]=o.f;g.sq[0]=o.q.map(x=>x==null?null:[x,0]);g.cap[0]=1;g.jo=[0,0];g.tr=[o.tr??null]}
  if(o.m==='t')Object.assign(g,{ph:'edit',ti:o.ti,pick:null});
  if(o.m==='b'){const B=bossElf();g.ti=o.ti;g.hc=o.hc;this.foe('Der Boss');S.pl[1].pat=1;g.fo[1]=B.f;g.sq[1]=B.q.map(x=>[x,0]);g.ph='tree'}
  if(o.m==='l'){g.li=o.li;g.ti=o.ti;this.setz(g,o.b);if(o.b.k){const [c,m]=o.b.k;S.pl[1].pat=m;S.pl[1].c=c===S.pl[0].c?(c+4)%8:c}g.ph='tree'}},
 may(g,p){return p===0&&!g.rdy[0]&&(g.ph==='build'||g.ph==='edit'||g.ph==='brk')},
 deal5(g,i,k){const F=this.fr(g,i).f,o=[],nm=new Set([...g.sq[i].filter(Boolean).map(x=>PLAYERS[x[0]]?.n),...g.us.map(x=>PLAYERS[x]?.n)]),R=g.mo==='regel'?REGELN[g.re]:g.mo==='klau'?{f:p=>p.r<85}:g.bossk?{f:p=>p.r>=BKMIN}:{},fr=R.w||K.fr!==0;let wd=0; // höchstens eine Spielerin je Auswahl, sonst bestehen hohe Ratings fast nur aus ihnen
  for(const z of glueck().slice(0,R.k||5)){const mi=R.f&&g.mo==='regel'?68:kMin(),pos=k<g.n?F[k]:k===g.n?'TW':F[1+rnd(g.n-1)],wahl=(m,f)=>kpos(pos).filter(p=>p.r>=m&&!nm.has(p.n)&&(!f||f(p))&&(!p.w||fr&&(!wd||R.w))),l0=wahl(mi,R.f),l1=l0.length?l0:wahl(0,R.f),c=l1.length||o.length?l1:wahl(mi,0);
   if(c.length){const id=mischung(c,z,R.sp).id;o.push(id);nm.add(PLAYERS[id].n);wd|=PLAYERS[id].w?1:0}}
  if(g.bossk?goatJa('boss'):Math.random()<goatCh(g,F,k)){const p=goatFit(g,F,k,R.f);if(p){const d=o.findIndex(x=>PLAYERS[x].n===p.n);o[d<0?0:d]=p.id}}
  o.forEach(id=>markSeen('kn',PLAYERS[id].n));return shuffle(o)},
 // Gegner im Draft: Ziel ist eine bestimmte Stärke auf dem Platz, samt Chemie. Erfundene Mannschaften bestehen nur aus Icons,
 // Heroes und Vereinslosen, damit keiner gleichzeitig bei Real und in der Legenden-Elf spielt. Gibt es davon in der
 // gesuchten Stärke zu wenige, kommt ein echter Verein mit seinen echten Spielern
 // Maßstab ist dein Team mit 28 Chemie: Wer mehr Chemie baut, hat es leichter, wer sie liegen lässt, schwerer
 frei:null,
 opp(g){if(g.mo)return modiOpp(g);this.setz(g,this.bau(clamp(mass(this.str(g,0))+STUFE[g.st][g.rd+1],66,97.5),g.bn||=[]))},
 // Mannschaft mit der Stärke T bauen. bn = Namen und Vereine, die schon dran waren
 bau(T,bn,nurFrei){
  // Zuerst die All-Stars aus der Liga, dann erst eine zusammengewürfelte Legenden-Elf. Für die Auswahl zählt auch, wer schon dran war
  if(!nurFrei&&typeof LW0!=='undefined'){const l=LW0.e.map((e,i)=>[e,teamS('#'+i)-(e[3]||0)]).filter(([e,s])=>Math.abs(s-T)<.9&&!bn.includes(e[0])&&e[2].every(k=>KKEY[k]!=null));
   const v=klubF().filter(x=>Math.abs(x[1]-T)<.9&&!bn.includes(x[0])),n=l.length+v.length,r=n?rnd(n):0;
   if(r<l.length){const [e,s]=l[r],q=e[2].map((k,i)=>{const p=PLAYERS[KKEY[k]];if(aktuell(p))return[p.id,0];const pos=i<11?FORM[11][e[1]].f[i]:p.pos[0];return[([aktuN().m[p.n],...KARTE.filter(x=>x.n===p.n&&!x.ev)].find(x=>x&&spielbar(x,pos))||p).id,0]}),m=this.str({n:11,hv:1,ob:1,fo:[e[1]],sq:[q],tr:[]},0);return{x:Math.abs(s-T),f:e[1],q,n:e[0],avg:m.avg,ch:m.ch}}
   if(n){const [k,s]=v[r-l.length],t=elfVon(k),q=t.q.map(x=>[x,0]),m=this.str({n:11,hv:1,ob:1,fo:[t.f],sq:[q],tr:[]},0);return{x:Math.abs(s-T),f:t.f,q,c:k,avg:m.avg,ch:m.ch}}}
  const K=Object.keys(FORM[11]),A=this.frei||=KARTE.filter(p=>!p.w&&p.ev!=='goat'&&aktuell(p)&&(p.ik||p.he||!p.lg)),z={n:11,hv:1,ob:1,fo:['',''],sq:[[],[]],tr:[]};let best=null;
  const gut=(f,q,c)=>{z.fo[1]=f;z.sq[1]=q;const s=this.str(z,1),x=Math.abs(s.f-T);if(!best||x<best.x)best={x,f,q,c,avg:s.avg,ch:s.ch}};
  for(let v=0;v<16;v++){const f=K[rnd(K.length)],F=FORM[11][f].f,nm=new Set(),q=[],sh=(v%6)-3.5;
   for(let k=0;k<18;k++){const pos=k<11?F[k]:k===11?'TW':F[1+rnd(10)];let c=[];for(let w=1.5;!c.length&&w<60;w+=1.5)c=A.filter(p=>!nm.has(p.n)&&(isMain(p,pos)||w>5&&kann(p,pos)||w>20&&pos!=='TW'&&p.pos[0]!=='TW')&&Math.abs(p.r-Math.min(95,T+sh+(k>10?5:0)))<=w);const p=c[rnd(c.length)];nm.add(p.n);q.push([p.id,0])}
   gut(f,q)}
  if(best.x>1.2){const s=klubs().filter(x=>!bn.includes(x[0])).map(([k,r])=>[k,Math.abs(r-T)+Math.random()*1.5]).sort((a,b)=>a[1]-b[1]).slice(0,10);for(const [k] of s){const t=elfVon(k);gut(t.f,t.q.map(x=>[x,0]),k);if(best.c&&best.x<.6)break}}
  if(!best.c)best.n=shuffle(BOTN.filter(x=>!bn.includes(x)))[0]||shuffle(BOTN)[0];return best},
 setz(g,b){(g.bn||=[]).push(b.c||b.n);if(b.c)this.club(g,b.c);else{this.foe(b.n);g.fo[1]=b.f;g.sq[1]=b.q.map(x=>[...x])}},
 foe(n){const c=range(COL.length).filter(x=>x!==S.pl[0].c);S.pl[1]={id:'bot',n,num:10,pat:rnd(5),c:c[rnd(c.length)],on:1}},
 // Liga: echte Vereine mit ihren aktuellen Spielern
 club(g,key){this.foe(CLUB[key]);const b=PT()[1];b.pat=kitFuer(key,PT()[0]);if(!KIT[key]&&CC[key]){const z=h=>(h.length<5?'#'+[...h.slice(1)].map(x=>x+x).join(''):h).match(/[\da-f]{2}/gi).map(x=>parseInt(x,16)),a=z(CC[key][0]),d=c=>{const x=z(COL[c]);return Math.hypot(a[0]-x[0],a[1]-x[1],a[2]-x[2])};b.c=range(COL.length).filter(c=>c!==PT()[0].c&&/^#.{6}$/.test(COL[c])).sort((x,y)=>d(x)+nahK(COL[x],PT()[0])-d(y)-nahK(COL[y],PT()[0]))[0]}const t=elfVon(key);g.fo[1]=t.f;g.sq[1]=t.q.map(x=>[x,0])},
 act(g,p,t,v){
  if(p)return false;const q=g.sq[0];
  if(t==='los'&&g.ph==='tree'){g.mi=0;g.mt=[[0,1,[],[],[]]];g.fl=[[0,1]];g.pn=null;this.kick(g);if(g.m==='l'&&K.li){g.li.of=K.li.of=Date.now();saveK()}return}
  if(t==='auf'&&g.ph==='tree'){g.mt=null;g.bk='m';g.who=[0];g.rdy=[0,0];g.ph='brk';g.c=null;return}
  if(t==='weiter'&&g.ph==='erg')return this.on(g);
  if(g.ph==='klau'&&t==='klau'){if(v>=0){if(!g.sq[1].some(x=>x&&x[0]===v)||q.some(x=>x&&PLAYERS[x[0]].n===PLAYERS[v].n))return false;klauRein(g,v);fx(g,'bid')}this.opp(g);g.ph='tree';return}
  if(g.ph==='topf'&&t==='risiko'){this.opp(g);g.ph='tree';fx(g,'pop');return}
  if(g.ph==='topf'&&t==='sichern'){g.si=1;this.ende(g);fx(g,'titel');return}
  if(t==='done'){if(!this.full(g,0)||g.op[0])return false;UI.ds=null;if(this.trAn(g,0))return;
   if(g.ph==='build'){this.opp(g);g.ph='tree';fx(g,'pop');return}
   if(g.ph==='brk'){if(g.bk==='m'){g.ph='tree';return}g.hf=1;this.half(g,1);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle');return}return false}
  if(g.ph==='edit'){
   if(t==='form'&&FORM[11][v]){g.fo[0]=v;g.fw=0;return}if(t==='fw'){g.fw=g.fw?0:1;return}
   if(t==='open'){g.pick=v;UI.ds=null;return}if(t==='px'){g.pick=null;return}
   if(t==='wahl'&&g.pick!=null&&K.c[PLAYERS[v]?.key]){const n=PLAYERS[v].n,j=q.findIndex(x=>x&&PLAYERS[x[0]].n===n);if(j>=0)q[j]=null;q[g.pick]=[v,0];g.pick=null;fx(g,'bid');return}
   if(t==='raus'&&q[v]){q[v]=null;UI.ds=null;return}
   if(t==='auto'){const b=besteElf(g.fo[0]);g.sq[0]=b.map(x=>x==null?null:[x,0]);g.tr=[this.trL(g,0).sort((x,y)=>this.trC(g,0,TRAIN[y])-this.trC(g,0,TRAIN[x]))[0]??null];fx(g,'ok');return}}
  return G.draft.act.call(this,g,p,t,v)},
 chk2(){},
 // Zuschlag je Spieler, steht im Spielstand, damit Ergebnis und Live-Bild dieselben Zahlen benutzen.
 // Liga: Die Vereine spielen nach Stufe stärker oder schwächer, und jeder deiner Spieler liegt deinem Team mehr oder weniger (formVon)
 af:(g,i)=>g.li?[i[0].map(x=>formVon(x,g.mt[g.mi][3][0]??g.li.d)),i[1].map(()=>g.li.hc||0)]:g.hc?[i[0].map(()=>0),i[1].map(()=>g.hc)]:undefined,
 gleich:g=>(g.m!=='l'||g.li.rel)&&g.mt[0][2].filter(x=>!x[1]).length*2===g.mt[0][2].length,
 adv(g){if(!g.hf){this.elfMerk(g,[0]);g.bk='h';g.who=[0];g.rdy=[0,0];g.ph='brk';g.c=null;UI.ds=null;fx(g,'halb');return}
  const e=g.mt[0][2],a=e.filter(x=>!x[1]).length,b=e.length-a;g.er2=[a,b];g.pn=null;
  // Unentschieden gibt es im Draft nicht: erst Verlängerung, dann Elfmeterschießen
  if(this.gleich(g)&&g.hf===1){g.er2=null;g.hf=2;this.half(g,2);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle');return}
  g.vl=g.hf===2;
  // Elfmeterschießen: fünf Schützen, danach einer gegen einen. Gute Schützen und Torhüter sind etwas besser
  if(a===b&&(g.m!=='l'||g.li.rel)){const d=(this.str(g,0).f-this.str(g,1).f)*.008,s=[[],[]];let i=0,w=-1;while(w<0){for(const k of [0,1]){s[k].push(Math.random()<.76+(k?-d:d)?1:0);const [x,y]=s.map(l=>l.reduce((m,n)=>m+n,0)),r0=Math.max(0,5-s[0].length),r1=Math.max(0,5-s[1].length);if(i<5?(x>y+r1||y>x+r0):k&&x!==y){w=x>y?0:1;break}}i++;if(i===5&&w<0){const [x,y]=s.map(l=>l.reduce((m,n)=>m+n,0));if(x!==y)w=x>y?0:1}}g.pn=s;g.win=w===0}
  else g.win=a>b;statPlus(g,0,0,g.m==='l'?[K.t[g.ti]?.st,K.li.st]:g.m==='b'?[K.t[g.ti]?.st]:[g.sta??={}],1);if(!S.un)zaehlSpiel(g);if(g.m==='b')bossHau(g);g.ph='erg';g.c=null;fx(g,'schluss')},
 on(g){this.elfZur(g);if(g.m==='l'){ligaZu();g.li.of=0;g.li.rel?ligaRel(g.win):ligaSpiel(g.er2);setTimeout(()=>{zumKlub('liga');render()});return}
  if(g.m==='b'){setTimeout(()=>{zumKlub('boss');render()});return}
  g.old.push([PT()[1].n,...g.er2,g.pn?.map(l=>l.reduce((a,b)=>a+b,0))||null]);
  if(g.win){g.wn++;g.rd++}
  if(g.mo==='tag'&&K.td?.d===g.td){K.td.w=g.wn;K.td.e=g.old.map(([n,a,b,p])=>[n,a,b,p]);saveK()}
  if(!g.win||g.rd>3&&g.mo!=='ueb'){if(g.wn===4)fx(g,'titel');return this.ende(g)}
  if(g.mo==='ueb'){g.ph='topf';return}if(g.mo==='klau'){g.ph='klau';return}
  this.opp(g);g.ph='tree'},
 ende(g){g.ph='ende';if(!g.pk2)g.pk2=draftLohn(g)},
 tick(g){if(g.ph==='sim'&&due(g.c)){this.adv(g);return true}return false},
 right(g){return g.ph==='build'?'Team bauen':g.ph==='edit'?'Dein Team':g.m==='l'?g.li.rel?'Relegation':`Spieltag ${g.li.d+1}`:g.m==='b'?'Boss':g.ph==='ende'?'':rdN(g)},
 // ---- Anzeige ----
 wp(g){if(g.mo==='ueb')return `<ol class="wp wpu">${range(Math.max(5,g.wn+1)).slice(-6).map(k=>`<li class="${k<g.wn?'ok':k===g.rd&&g.ph!=='ende'?'on':k===g.wn&&g.ph==='ende'&&!g.si?'no':''}"><i>${k<g.wn?'✓':k+1}</i>${g.old[k]?`<b>${g.old[k][1]}:${g.old[k][2]}</b>`:''}</li>`).join('')}</ol>`;return `<ol class="wp">${RUNDE.map((r,k)=>`<li class="${k<g.wn?'ok':k===g.rd&&g.ph!=='ende'?'on':k===g.wn&&g.ph==='ende'?'no':''}"><i>${k<g.wn?'✓':k+1}</i><span>${r}</span>${g.old[k]?`<b>${g.old[k][1]}:${g.old[k][2]}</b>`:''}</li>`).join('')}</ol>`},
 view(g){const ph=g.ph+g.rd+(g.hf||0);if(UI.cph!==ph){UI.cph=ph;setTimeout(()=>scrollTo(0,0))}const s=()=>[this.str(g,0),this.str(g,1)];
  if(g.ph==='build'){if(!g.fo[0])return `<p class="hint">Fünf zufällige Formationen. Such dir eine aus.</p>${this.forms(g,0)}`;const f=this.full(g,0);
   return `<div class="bdt"><b>${this.cnt(g,0)} / 23</b><p>${f?'Startelf steht. Gute Leute auf die Bank, das hebt dein Rating.':'Tippe auf einen freien Platz.'}</p></div>${this.board(g,0)}${btn(f?'Draft starten':'Erst die Startelf füllen','done',null,'gold wide',0).replace('<button',f?'<button':'<button disabled')}${this.offer5(g,0)}`}
  if(g.ph==='edit')return this.edit(g);
  if(g.ph==='brk'){const h=g.bk==='h',M=g.mt?.[0];return `${h?vZwi(M):''}<div class="bdt"><b>${h?`Wechsel ${this.subs(g,0)} / ${SUBS}`:'Aufstellung'}</b><p>${h?'Wer von der Bank kommt, ist frisch (+1). Deine Chemie bleibt, wie sie ist.':'Ziehen oder antippen zum Tauschen.'}</p></div>${this.board(g,0)}${btn(h?'Zweite Halbzeit':'Fertig','done',null,'gold wide',0)}`}
  if(g.ph==='tree'){const [a,b]=s(),t=(x,i)=>`<div class="par">${i&&clubKey[pnr(i)]?`<span class="crg">${crest(pnr(i))}</span>`:jersey(pc(i),PT()[i].num,PT()[i].pat)}<b>${pn(i)}</b><strong>${x.avg}</strong><small>Chemie ${x.ch}</small><small>${g.fo[i]}, ${this.fr(g,i).tac.n}</small></div>`;
   return `${g.m==='d'?this.wp(g):''}<div class="geg" data-k="vs${g.rd}"><div class="rei">${t(a,0)}<i>:</i>${t(b,1)}</div>${g.li&&g.li.hc?`<p class="hint">${pn(1)} spielt ${komma(Math.abs(g.li.hc),g.li.hc%1?1:0)} ${Math.abs(g.li.hc)===1?'Punkt':'Punkte'} ${g.li.hc<0?'schwächer':'stärker'} als auf der Karte.</p>`:''}${!g.li&&g.hc?`<p class="hint">${pn(1)} spielt ${komma(Math.abs(g.hc),g.hc%1?1:0)} Punkte ${g.hc<0?'schwächer':'stärker'} als auf der Karte.</p>`:''}${this.einl(g)}<div class="ans">${btn('Anstoß','los',null,'gold wide')}</div>${btn('Aufstellung ändern','auf',null,'line wide')}</div>`}
  if(g.ph==='erg'){const [a,b]=g.er2,p=g.pn;return `<div class="ergb cut ${g.win||g.bs&&!g.bs.n?'sieg':a===b&&!p?'':'aus'}${p?' elf':''}" ${p?`style="--ed:${(p[0].length+p[1].length)*.75+.6}s"`:''} data-k="erg${g.rd}"><small>${g.bs&&!g.bs.n?'Boss besiegt':g.win?'Sieg':a===b&&!p?'Unentschieden':'Niederlage'}${p?' im Elfmeterschießen':g.vl?' nach Verlängerung':''}</small><h2>${pn(0)} <strong>${a}:${b}</strong> ${pn(1)}</h2>${g.mt?.[0]?.[4]?.length?vTore(g.mt[0]):''}${p?`<div class="pens"><h3>Elfmeterschießen</h3>${p.map((l,i)=>`<p><b>${pn(i)}</b><span>${l.map((x,k)=>`<i class="${x?'ok':'no'}" style="animation-delay:${(k*2+i)*.75+.5}s">${x?'●':'×'}</i>`).join('')}</span><strong>${l.reduce((x,y)=>x+y,0)}</strong></p>`).join('')}</div>`:''}${vHau(g)}${g.mz?`<p class="mzl">${muz(g.mz,'pl')}</p>`:''}${btn('Weiter','weiter',null,'gold wide')}</div>${vNoten(g)}`}
  if(g.ph==='topf')return vTopf(g);if(g.ph==='klau')return vKlau(g);
  if(g.ph==='ende'){const a=this.str(g,0);return `<div class="ergb cut ${g.wn===4||g.si?'sieg':''}"><small>${g.mo==='ueb'?g.si?'Packs gesichert':`Aus in Runde ${g.wn+1}`:g.wn===4?'Komplettsieg':`Aus im ${RUNDE[g.wn]}`}</small><h2>${g.mo!=='ueb'&&g.wn===4?'Vier Siege, der Draft gehört dir':`${g.wn} ${g.wn===1?'Sieg':'Siege'}`}</h2>${this.wp(g)}<h3>Deine Belohnung</h3><div class="pks">${g.pk2.map(x=>vPack(x)).join('')}</div><button class="btn gold wide" data-u="kzu" data-v="packs">Packs öffnen</button><button class="btn line wide" data-u="kzu" data-v="draft">${g.mo==='tag'?'Zurück':'Neuer Draft'}</button>${g.mo==='tag'?'<button class="btn line wide" data-u="ktei">Ergebnis teilen</button>':''}</div>${vBeste(g.sta,'Die Besten in diesem Draft')}${mini({f:g.fo[0],q:g.sq[0].map(x=>x&&PLAYERS[x[0]]?.key)})}<p class="hint">Rating ${a.avg}, Chemie ${a.ch}. Das Team findest du unter Draft, Deine letzten Drafts.</p>`}
  return G.kader.view.call(this,g).replace(/<table class="tab">.*?<\/table>/,'')},
 // Der Gegner läuft ein: seine Elf kommt Spieler für Spieler aufs Feld, zuletzt leuchtet der Beste auf. Darunter die Bank
 einl(g){const o=this.fr(g,1),q=g.sq[1],P=k=>PLAYERS[q[k]?.[0]],ord=range(11).sort((a,b)=>o.xy[b][1]-o.xy[a][1]||o.xy[a][0]-o.xy[b][0]),star=range(11).sort((a,b)=>(P(b)?.r??0)-(P(a)?.r??0))[0],bk=range(7).map(k=>P(11+k)).filter(Boolean);
  return `<div class="einl" data-k="ei${g.rd}"><h3>So spielt ${pn(1)}</h3><div class="pitch eip">${o.f.map((pos,k)=>P(k)?`<span class="${k===star?'star':''}" style="left:${o.xy[k][0]}%;top:${o.xy[k][1]}%;--d:${(.35+ord.indexOf(k)*.13).toFixed(2)}s">${karte(P(k),'m',pos)}<small class="po">${pos}</small></span>`:'').join('')}</div>${bk.length?`<div class="eib"><b>Bank</b><div>${bk.map((p,i)=>`<span style="--d:${(1.9+i*.07).toFixed(2)}s">${karte(p,'m')}</span>`).join('')}</div></div>`:''}</div>`},
 edit(g){const q=g.sq[0],a=this.str(g,0),F=this.fr(g,0).f,k=g.pick;let pk='';
  if(k!=null){const pos=k<11?F[k]:k===11?'TW':null,im=new Map(q.filter(Boolean).map(x=>[PLAYERS[x[0]].n,1])),ids=this.ids(g,0),c0=this.chem(g,ids,F,0),me=(p)=>pos?effR(p,pos):p.r;
   const l=meine().filter(p=>!im.has(p.n)&&(pos?effR(p,pos)>=p.r-7:p.pos[0]!=='TW')).sort((a,b)=>me(b)-me(a)||b.r-a.r).slice(0,60);
   pk=`<div class="ov ofr"><div class="panel"><div class="ofh"><div><small>${k<11?'Startelf':'Bank'}</small><h2>${pos?POSN[pos]:'Freie Position'}</h2></div><button class="btn dark" data-a="px" data-v="null">Zu</button></div><div class="kgr">${l.length?l.map(p=>{let up=0;if(k<11){const n=[...ids];n[k]=p.id;up=this.chem(g,n,F,0)-c0}return `<button data-a="wahl" data-v="${p.id}" data-k="w${p.id}">${vKarte(p,pos&&pos!==p.pos[0]?`${pos} ${effR(p,pos)}`:'')}<span class="${up>0?'g':''}">Chemie ${up>0?'+':''}${up}</span>${wknopf(p)}</button>`}).join(''):'<p class="hint">Dafür hast du noch keine Karte. Öffne Packs oder spiel einen Draft.</p>'}</div></div></div>`}
  const d=UI.ds,sel=d!=null&&q[d];
  return `<div class="bdt"><b>${q.filter(Boolean).length} / 18</b><p>Antippen: ersetzen oder rausnehmen. Ziehen: tauschen.</p></div><div class="two">${btn('Formation: '+g.fo[0],'fw',null,'line',0)}${btn('Beste Elf','auto',null,'line',0)}</div>${g.fw?`<div class="fml">${Object.keys(FORM[11]).map(f=>`<button data-a="form" data-v="${f}" data-p="0" class="${g.fo[0]===f?'on':''}">${f}</button>`).join('')}</div>`:''}${this.board(g,0)}<button class="btn gold wide" data-u="tsave">Speichern</button>${UI.dr?`<div class="tbar bin" data-k="bin">${MUELL}<b>Hier loslassen zum Rausnehmen</b></div>`:''}${pk}`}
};
const pnr=i=>PT()[i]?.n||'';
// ===== Online: jeder bringt sein eigenes Team mit =====
ICON.traum='<path d="M14 3l3 7 8 .6-6 5 2 8-7-4.400-7 4.400 2-8-6-5 8-.6z"/><path class="s" d="M5 27h18"/>';
G.traum={...G.draft,name:'Dream-Team-Duell',tag:'Mit dem Team aus deinem Klub gegen Freunde',max:4,opts:null,
 rules:['Jeder bringt ein Team aus seinem Klub mit. Wer noch keins hat, bekommt ein Leihteam.','Danach spielt jeder gegen jeden. Vor den Spielen und in der Halbzeit darfst du umstellen und bis zu fünfmal wechseln.','Jeder bekommt danach ein Pack, der Beste ein besseres.'],
 top:g=>g.n+BANK[g.n][0],
 start(g){const e=v=>PT().map(()=>v);Object.assign(g,{v:5,hv:1,n:11,bud:1000,m:e(0),fo:e(0),sq:PT().map(()=>Array(18).fill(null)),us:[],jo:e(0),op:e(null),rdy:e(0),cap:e(1),ph:'wahl',c:mk(60000)})},
 leih(g,i){const f=forms5(11)[0],F=FORM[11][f].f,nm=new Set();g.fo[i]=f;g.sq[i]=range(18).map(k=>{const pos=k<11?F[k]:k===11?'TW':F[1+rnd(10)],b=KARTE.filter(p=>!p.ev&&!p.w&&!nm.has(p.n)&&p.r>=80&&p.r<=85),h=b.filter(p=>isMain(p,pos)),c=h.length?h:b.filter(p=>kann(p,pos)),p=c[rnd(c.length)];nm.add(p.n);return[p.id,0]});g.rdy[i]=1},
 act(g,p,t,v){if(g.ph==='wahl'){
   if(t==='leih'&&!g.rdy[p])this.leih(g,p);
   else if(t==='team'&&!g.rdy[p]&&v&&FORM[11][v.f]&&Array.isArray(v.q)&&v.q.length===18&&v.q.slice(0,11).every(x=>PLAYERS[x]?.key)&&v.q.every(x=>x==null||PLAYERS[x]?.key)){const n=v.q.filter(x=>x!=null).map(x=>PLAYERS[x].n);if(new Set(n).size<n.length)return false;(g.ti||=[])[p]=clamp(+v.t||0,0,4);g.fo[p]=v.f;g.sq[p]=v.q.map(x=>x==null?null:[x,0]);(g.tr||=[])[p]=TRAIN[v.r]?v.r:null;g.rdy[p]=1}
   else return false;fx(g,'pop');if(g.rdy.every(Boolean))this.los2(g);return}
  return G.draft.act.call(this,g,p,t,v)},
 los2(g){range(N()).forEach(i=>g.rdy[i]||this.leih(g,i));g.ph='show';g.c=null;g.r=mk(45000);fx(g,'pop')},
 tick(g){if(g.ph==='wahl'){if(due(g.c)){this.los2(g);return true}return false}return G.draft.tick.call(this,g)},
 right(g){return g.ph==='wahl'?'Team wählen':G.draft.right.call(this,g)},
 view(g){if(g.ph!=='wahl')return G.draft.view.call(this,g);const i=LOCAL?g.rdy.findIndex(x=>!x):MU();
  return `<div class="bdt"><b>Team wählen</b>${bar(g.c)}<span>${secs(g.c)}</span></div>${i<0||g.rdy[i]?'<p class="hint">Warte auf die anderen.</p>':`${LOCAL?`<p class="hint">${pn(i)} wählt</p>`:''}<div class="tml">${K.t.map((t,k)=>teamVoll(t)?`<button data-a="team" data-p="${i}" data-v="${j({t:k,f:t.f,q:t.q.map(x=>KKEY[x]??null),r:trI(t.tr)}).replace(/"/g,'&quot;')}"><b>${esc(t.n)}</b><span>${t.f} · Rating ${teamWert(t).avg} · Chemie ${teamWert(t).ch}</span></button>`:'').join('')}<button data-a="leih" data-v="null" data-p="${i}"><b>Leihteam</b><span>Zufällige Spieler um 82</span></button></div>`}${tiles(q=>({hl:!!g.rdy[q],sub:g.rdy[q]?'bereit':'wählt …'}))}`}};
