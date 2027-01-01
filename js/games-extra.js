Object.assign(ICON,{
 wer:'<circle class="s" cx="16" cy="10" r="6"/><path class="s" d="M4 29c0-8 5-11 12-11s12 3 12 11"/><path class="s" d="M16 22v3M16 28v.5"/>',
 elfer:'<path class="s" d="M4 26V6h24v20M4 12h24M4 18h24M10 6v14M16 6v14M22 6v14"/><circle cx="16" cy="26" r="4"/>',
 imp:'<path d="M3 11c5-3 8-1 13 1 5-2 8-4 13-1 0 8-3 13-8 13-2 0-4-2-5-4-1 2-3 4-5 4-5 0-8-5-8-13z"/><path class="f" d="M7 14l6 2-3 3zM25 14l-6 2 3 3z"/>'});
// ===== Wer bin ich? =====
const POSL={TW:'Torwart',LV:'Linksverteidiger',ZIV:'Innenverteidiger',RV:'Rechtsverteidiger',ZDM:'defensiver Mittelfeldspieler',ZM:'zentraler Mittelfeldspieler',ZOM:'offensiver Mittelfeldspieler',LF:'linker Flügelstürmer',RF:'rechter Flügelstürmer',FL:'Flügelspieler',LM:'Mittelfeldspieler auf links',RM:'Mittelfeldspieler auf rechts',LAV:'linker Außenverteidiger',RAV:'rechter Außenverteidiger',AV:'Außenverteidiger',MS:'Stürmer',ABW:'Abwehrspieler',MIT:'Mittelfeldspieler',ST:'Stürmer'};
G.wer={name:'Wer bin ich?',tag:'Fünf Hinweise, ein Fußballer',
 rules:['Nach und nach erscheinen fünf Hinweise zu einem Fußballer.','Wer früh buzzert, holt bis zu 5 Punkte. Nach dem letzten Hinweis gibt es noch 1.','Falsch kostet 1 Punkt, und du bist für diesen Spieler raus.'],
 opts:[['n','Spieler',[[6,'6 kurz'],[10,'10'],[16,'16 lang']],1]],
 start(g,o){g.d=o.d;g.q=whoSet(o.n,o.d);g.i=0;this.go(g)},
 go(g){g.att=[];openBuzz(g);g.hs=rnd(1e6);g.t=mk(48000);g.ph='q'},
 shown:g=>Math.min(5,1+Math.floor(el(g.t)/8000)),worth(g){return[6-this.shown(g),1]},
 alts:g=>PLAYERS[g.q[g.i]].al,act:()=>false,
 reveal(g){g.b=null;pauseC(g.t);g.ph='rev';g.r=mk(8000)},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.t)&&!candT){this.reveal(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const p=PLAYERS[g.q[g.i]];markSeen('wer',p.id);const rev=g.ph==='rev',w=g.att.find(a=>a[2]);
  return `<div class="kar ${rev?'rev':''}">${rev?`<div class="hero"><span class="kh1">${karte(p,'s')}</span><div><small>${w?pn(w[0])+' hatte es':'Das wusste keiner'}</small><h2>${esc(p.n)}</h2></div></div>`:'<h2 class="ct">Wer bin ich?</h2>'}
  <ol id="kst" class="hints">${whoHints(p,g.hs,g.d).map(([a,b],i)=>`<li class="${rev?'':'hid'}"><span class="y">${a}</span><b>${esc(b)}</b><em>${5-i}</em></li>`).join('')}</ol>${rev?'':'<p class="worth">Jetzt wert: <b id="kw"></b></p>'}</div>${attempts(g)}${buzzer(g)}${waitRev(g)}
  ${tiles(i=>({score:g.sc[i],hl:g.b?.w===i,win:w&&w[0]===i,out:g.b?.out.includes(i),tag:g.b?.w===i?'dran':''}))}`},
 frame(g){G.karussell.frame.call(this,g)}};

// ===== Elfmeterschießen =====
const ZN=['oben links','oben Mitte','oben rechts','unten links','unten Mitte','unten rechts'];
G.elfer={rot:(g,u)=>{const o=g.or[g.i];return(u===o[0]?o[2]:u===o[1]?o[3]:0)||0},name:'Elfmeterschießen',tag:'Schütze gegen Torwart',
 rules:['Der Schütze wählt geheim eine von sechs Ecken, der Torwart gleichzeitig seine Sprungrichtung.','Der Torwart hält nur, wenn er genau das richtige Feld wählt. Unten in der Mitte hält er also nur, wenn er stehen bleibt.','Kein Schuss geht daneben: Entweder Tor oder gehalten.','Jedes Tor zählt 1 Punkt für den Schützen, jede Parade 1 Punkt für den Torwart.','Wer seinen Schuss verpasst, holt ihn am Ende einmal nach.'],
 opts:[['n','Schüsse',[[3,'3 je Spieler'],[5,'5'],[8,'8']],1]],
 // In Teams schießt und hält reihum jeder gleich oft: [Schütze, Torwart, der wievielte Schuss, die wievielte Parade, nachgeholt]
 start(g,o){const n=N(),f=firstP('elfer'),R=o.n*(S.un?Math.max(...S.un.map(u=>u.m.length)):1),z=range(n).map(()=>[0,0]);g.or=[];
  for(let r=0;r<R;r++)for(let i=0;i<n;i++){const s=(i+f)%n,k=(i+f+1+r%(n-1))%n;g.or.push([s,k,z[s][0]++,z[k][1]++])}g.i=0;this.go(g)},
 // Zeit um, ohne dass der Schütze gewählt hat: einmal kommt der Schuss am Ende noch dran, danach entscheidet der Zufall
 spaet(g){const o=g.or[g.i];if(g.in[o[0]]||o[4]||!LOCAL&&!PT()[o[0]].on&&wegT(PT()[o[0]])==='offline')return false;const wer=this.sch(g,o[0]);g.or.splice(g.i,1);g.or.push([o[0],o[1],o[2],o[3],1]);this.go(g);g.vs=wer;return true},
 sch:(g,u)=>S.un?speaker(u):u,
 go(g){g.in={};g.vs=null;g.au=null;g.ph='q';secret.e={};g.t=mk(LOCAL?90000:20000)},
 act(g,p,t,v){const [s,k]=g.or[g.i];if(t!=='zone'||g.ph!=='q'||g.in[p]||(p!==s&&p!==k)||!(v>=0&&v<6))return false;secret.e[p]=+v;g.in[p]=1;fx(g,'pop');if(g.in[s]&&g.in[k])this.shoot(g)},
 shoot(g){const [s,k]=g.or[g.i],a=secret.e[s]??rnd(6),b=secret.e[k]??rnd(6);const hit=a===b;g.au=g.in[s]?null:this.sch(g,s);
  g.o=[a,b,hit?'h':'t'];g.sc[hit?k:s]++;g.ph='rev';g.r=mk(4500);fx(g,g.o[2]==='t'?'goal':'no')},
 next(g){g.i++;if(g.i>=g.or.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.t)){this.spaet(g)||this.shoot(g);return true}},
 right:g=>`Schuss ${g.i+1} / ${g.or.length}`,
 view(g){const [s,k]=g.or[g.i],rev=g.ph==='rev';const who=LOCAL?(g.in[s]?k:s):MU();
  const goal=p=>`<div class="goal" data-k="goal">${range(6).map(z=>`<button data-a="zone" data-v="${z}" data-p="${p}" ${p<0||rev||g.in[p]?'disabled':''} aria-label="${ZN[z]}"></button>`).join('')}${rev?`<span class="gk z${g.o[1]}">${jersey(pc(k),PT()[k].num,PT()[k].pat)}</span><span class="ball b${g.o[0]} ${g.o[2]}"></span>`:`<span class="gk z4 idle">${jersey(pc(k),PT()[k].num,PT()[k].pat)}</span><span class="ball spot"></span>`}</div>`;
  const zl=(i,n)=>g.or.slice(0,n).filter(x=>x[0]===i).length;
  const row=tiles(i=>({sub:`${zl(i,g.i+(rev?1:0))}/${zl(i)} Schüsse`,score:g.sc[i],hl:i===s||i===k,tag:i===s?'Schütze':i===k?'Torwart':''}));
  if(rev)return `<h2 class="ct ${g.o[2]==='t'?'ok':'no'}">${{t:`Tor für ${pn(s)}!`,h:`${pn(k)} hält!`}[g.o[2]]}</h2>${goal(-1)}${g.au!=null?`<p class="hint">${hn(g.au)} hat nicht gewählt. Der Schuss war Zufall.</p>`:''}${waitRev(g)}${row}`;
  const v=i=>{const a=i===s||i===k;return `<h2 class="ct">${a?g.in[i]?'Bereit. Warte auf den anderen':i===s?'Du schießt: Wähle eine Ecke':'Du hältst: Springen oder stehen bleiben?':`${pn(s)} schießt, ${pn(k)} hält`} ${secs(g.t)}</h2>${goal(a?i:-1)}${i===k&&!g.in[i]?'<p class="hint">Unten in der Mitte heißt stehen bleiben.</p>':''}`};
  const vs=g.vs!=null?`<p class="warn" data-k="vs">${hn(g.vs)} hat die Zeit verpasst und schießt am Ende noch einmal.</p>`:'';if(!LOCAL)return vs+v(who)+row;const key='e'+g.i+'.'+who;
  return (UI.ready!==key?`<div class="cover" style="--c:${pc(who)}">${jersey(pc(who),PT()[who].num,PT()[who].pat)}<h2>${pn(who)} ${who===s?'schießt':'hält'}</h2><p>Gebt das Gerät weiter. Die anderen gucken weg.</p><button class="btn gold" data-u="ready" data-v="${j(key)}">Ich bin bereit</button></div>`:vs+v(who))+row}};

// ===== Imposter =====
const IMP=PLAYERS.filter(p=>p.r>=88&&!p.x&&!p.l2).map(p=>p.id);
G.imp={solo:1,name:'Imposter',tag:'Einer kennt den Spieler nicht',min:3,
 rules:['Alle sehen denselben Fußballer, nur der Imposter nicht. Er kennt nur die Position.','Sagt reihum laut ein Wort zum Spieler, zwei Runden lang. Dann stimmt ihr geheim ab.','Enttarnt: 1 Punkt für alle anderen, aber der Imposter darf noch raten und so 2 Punkte holen. Nicht enttarnt: 3 Punkte für den Imposter.'],
 opts:[['n','Runden',[[3,'3 kurz'],[5,'5'],[8,'8 lang']],1]],
 start(g,o){g.q=draw('imp',IMP,o.n);g.i=0;this.go(g)},
 // Wer Imposter ist, steht erst nach der Abstimmung im gemeinsamen Spielstand sichtbar auf dem Schirm
 go(g){g.in={};g.ph='see';g.w=rnd(N());g.t=mk(LOCAL?300000:30000);g.fi=rnd(N());g.v=null;g.gs=null;g.cau=0},
 act(g,p,t,v){
  if(g.ph==='see'&&t==='ok'&&!g.in[p]){g.in[p]=1;if(Object.keys(g.in).length>=N())this.talk(g);return}
  if(g.ph==='talk'&&t==='vote0'&&(p===0||LOCAL)){this.vote(g);return}
  if(g.ph==='vote'&&t==='vote'&&!g.in[p]&&v>=0&&v<N()&&v!==p){secret.i[p]=v;g.in[p]=1;fx(g,'pop');if(Object.keys(g.in).length>=N())this.count(g);return}
  if(g.ph==='guess'&&t==='say'&&p===g.w){const s=String(v).slice(0,40);this.done(g,match(s,PLAYERS[g.q[g.i]].al)?1:0,s);return}return false},
 talk(g){g.ph='talk';g.in={};g.t=mk(N()*25000+30000);fx(g,'whistle')},vote(g){g.ph='vote';g.in={};secret.i={};g.t=mk(LOCAL?300000:40000);fx(g,'pop')},
 count(g){g.v=PT().map((_,i)=>secret.i[i]??-1);const c=PT().map((_,i)=>g.v.filter(x=>x===i).length),m=Math.max(...c);g.cau=m>0&&c[g.w]===m&&c.filter(x=>x===m).length===1?1:0;
  if(g.cau){PT().forEach((_,i)=>{if(i!==g.w)g.sc[i]++});g.ph='guess';g.t=mk(30000);fx(g,'ok')}else{g.sc[g.w]+=3;g.ph='rev';g.r=mk(12000);fx(g,'no')}},
 done(g,ok,s){g.gs=[s,ok];if(ok)g.sc[g.w]+=2;g.ph='rev';g.r=mk(12000);fx(g,ok?'ok':'no')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(!g.t||left(g.t)>0||g.ph==='rev')return;({see:()=>this.talk(g),talk:()=>this.vote(g),vote:()=>this.count(g),guess:()=>this.done(g,0,'keine Antwort')})[g.ph]();return true},
 right:g=>`Runde ${g.i+1} / ${g.q.length}`,
 view(g){const p=PLAYERS[g.q[g.i]];markSeen('imp',p.id);
  const row=tiles(i=>({score:g.sc[i],hl:(g.ph==='see'||g.ph==='vote')?!!g.in[i]:g.ph==='talk'?g.fi===i:i===g.w,tag:g.ph==='talk'&&g.fi===i?'fängt an':(g.ph==='rev'||g.ph==='guess')&&i===g.w?'Imposter':'',sub:g.v?`${(n=>n+(n===1?' Stimme':' Stimmen'))(g.v.filter(x=>x===i).length)}`:''}));
  if(g.ph==='see')return secretFor(g,'is'+g.i,i=>`<div class="card q">${i<0?'<h2>Die anderen schauen sich den Spieler an</h2>':g.in[i]?'<h2>Merk es dir. Warte auf die anderen.</h2>':i===g.w?`<div class="sol"><small>Du bist der</small><strong class="no">Imposter</strong><span>Gesucht ist ein ${POSL[p.pos[0]]}. Lass dir nichts anmerken.</span></div>${btn('Verstanden','ok',null,'gold',i)}`:`<div class="hero"><span class="kh1">${karte(p,'s')}</span><div><small>Der Fußballer ist</small><h2>${esc(p.n)}</h2></div></div>${btn('Gemerkt','ok',null,'gold',i)}`}</div>`)+row;
  if(g.ph==='talk')return `<div class="card q"><h2>Sagt reihum ein Wort zum Spieler</h2><p class="say" style="--c:${pc(g.fi)}"><b>${pn(g.fi)}</b> fängt an. Zwei Runden, dann abstimmen. ${secs(g.t)}</p>${bar(g.t)}${BOSS()?btn('Zur Abstimmung','vote0',null,'gold'):''}</div>${row}`;
  if(g.ph==='vote')return secretFor(g,'iv'+g.i,i=>`<div class="card q"><h2>${i>=0&&!g.in[i]?'Wer ist der Imposter?':'Die Abstimmung läuft'}</h2>${i>=0&&!g.in[i]?`<div class="votes">${PT().map((q,k)=>k===i?'':`<button class="btn dark" style="border-color:${tc(q)}" data-a="vote" data-v="${k}" data-p="${i}">${esc(q.n)}</button>`).join('')}</div>`:'<p class="hint">Warte auf die anderen</p>'}</div>`)+row;
  if(g.ph==='guess'){const my=LOCAL||MU()===g.w;return `<div class="card q"><h2><span style="color:${pc(g.w)}">${pn(g.w)}</span> ist enttarnt!</h2><p class="hint">Letzte Chance: Welcher Fußballer war gesucht?</p></div><div class="answer" style="--c:${pc(g.w)}"><div class="who"><b>${pn(g.w)}</b> rät ${secs(g.t)}</div>${bar(g.t)}${my?`<form data-f="say" data-p="${g.w}" data-k="ig${g.i}"><input id="ig${g.i}" class="auto" maxlength="40" placeholder="Fußballer" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Raten</button></form>`:''}</div>${row}`}
  return `<div class="card q"><div class="hero"><span class="kh1">${karte(p,'s')}</span><div><small>Gesucht war</small><h2>${esc(p.n)}</h2></div></div><p class="say" style="--c:${pc(g.w)}"><b>${pn(g.w)}</b> war der Imposter ${g.cau?g.gs?.[1]?'und hat den Spieler erraten: +2':'und wurde enttarnt':'und kommt davon: +3'}</p></div>${waitRev(g)}${row}`}};
