// ===== Transferauktion =====
const F11=['TW','LV','IV','IV','RV','ZDM','ZM','OM','LA','RA','ST'],F5=['TW','IV','ZM','LA','ST'];
const POSN={TW:'Torwart',LV:'Linksverteidiger',IV:'Innenverteidiger',RV:'Rechtsverteidiger',ZDM:'Defensives Mittelfeld',ZM:'Zentrales Mittelfeld',OM:'Offensives Mittelfeld',LA:'Linksaußen',RA:'Rechtsaußen',ST:'Stürmer'};
const XY={11:[[50,90],[14,70],[37,75],[63,75],[86,70],[32,52],[68,52],[50,38],[15,24],[85,24],[50,12]],5:[[50,89],[37,69],[62,46],[20,26],[56,14]]};
const MODE={100:{f:.15,w:[4,14,34,38,10],st:[1,2,5,10]},500:{f:.35,w:[3,12,32,41,12],st:[1,5,10,25]},1000:{f:.65,w:[3,10,28,46,13],st:[5,10,25,50]}};
const tier=p=>p.l2?0:p.leg?4:p.r<80?1:p.r<87?2:3;
const short=n=>{const w=n.split(' '),r=w.slice(1).join(' ');return !r?n:r.length<=11?r:w.at(-1)};
G.kader={max:4,name:'Transferauktion',tag:'Bieten, bluffen, Kader bauen',
 rules:['Ein Spieler nach dem anderen kommt unter den Hammer, die Positionen bunt gemischt. Stars starten nicht bei null.','Wer auf der Position keinen Platz mehr frei hat, ist raus. Doppelte Plätze wie IV oder ZDM und ZM zählen zusammen. Solange mindestens zwei noch Platz haben, wird frei geboten. Erst der Letzte mit freiem Platz bekommt Angebote zum Festpreis und sagt Ja oder Nein. Zweimal darf er ablehnen, der dritte Spieler kommt sicher. Es werden nur Spieler angeboten, die er bezahlen kann.','Auch mit 100 Mio kommen Stars. Das Geld reicht aber nicht für alle, also teilt es euch gut ein.','Am Ende hat jeder ein komplettes Team. Stärke und Chemie werden aufgedeckt, dann spielt ihr gegeneinander. Das stärkere Team gewinnt meistens, bei kleinem Unterschied ist eine Überraschung drin.'],
 opts:[['b','Budget',[[100,'100 Mio'],[500,'500 Mio'],[1000,'1 Milliarde']],1],['n','Team',[[5,'5 Spieler'],[11,'11 Spieler']],1]],
 start(g,o){g.v=4;g.bud=o.b;g.n=o.n;g.m=PT().map(()=>o.b);g.sq=PT().map(()=>Array(o.n).fill(null));
  g.dk=shuffle((o.n===11?F11:F5).flatMap(p=>PT().map(()=>p)));g.us=[];g.sk={};this.deal(g)},
 F:g=>g.n===11?F11:F5,
 // Freier Platz für die Position. Die zwei Plätze im zentralen Mittelfeld (ZDM und ZM) gelten füreinander mit
 free(g,i,pos){const f=q=>this.F(g).findIndex((p,k)=>p===q&&!g.sq[i][k]),k=f(pos);return k<0&&(pos==='ZM'||pos==='ZDM')?f(pos==='ZM'?'ZDM':'ZM'):k},
 need(g,i){return range(g.n).filter(k=>!g.sq[i][k]).length},
 max(g,i){return g.m[i]-(this.need(g,i)-1)},
 elig(g,pos){return range(N()).filter(i=>this.free(g,i,pos)>=0)},
 price(g,p){const v=p.leg||!p.v?(p.r>=95?125:p.r>=90?80:p.r>=86?45:18):Math.max(p.v,(p.r-85)*13);let x=v*MODE[g.bud].f*(g.n===5?1.7:1);x=x>=20?Math.round(x/5)*5:Math.round(x);return clamp(x,1,Math.floor(g.bud*.45))},
 pickCard(g,pos,cap=1e9){const w=MODE[g.bud].w;const fit=PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&(p.pos.includes(pos)||(g.n===5&&pos==='LA'&&p.pos.includes('RA'))||(g.n===5&&pos==='ZM'&&(p.pos.includes('OM')||p.pos.includes('ZDM'))))&&this.price(g,p)<=cap);
  for(let k=0;k<12;k++){let r=Math.random()*100,t=0;while(t<4&&(r-=w[t])>0)t++;const c=fit.filter(p=>tier(p)===t).map(p=>p.id);if(c.length)return draw('au',c,Math.min(4,c.length))[rnd(Math.min(4,c.length))]}if(fit.length)return fit[rnd(fit.length)].id;
  return PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&p.pos.includes(pos)).sort((a,b)=>a.r-b.r)[0].id},
 // Angebot zum Festpreis für den Letzten ohne Spieler auf der Position
 offer(g,i){const mx=this.max(g,i),pr=x=>Math.max(1,Math.min(mx,this.price(g,PLAYERS[x]))),id=g.on&&g.nx?g.nx[0]:this.pickCard(g,g.pos,mx);g.us.push(id);markSeen('au',id);g.card=id;g.sp=pr(id);g.on++;
  // Das nächste Angebot steht schon fest. Wer vorher zugreift, sieht danach, wer gekommen wäre
  g.nx=null;if(g.on<3){const x=this.pickCard(g,g.pos,mx);g.nx=[x,pr(x)]}g.fo=i;g.hi=null;g.res=null;g.ph='force';g.c=mk(20000);fx(g,'pop')},
 // Wer auf kein Angebot reagiert, bekommt nur einen schwachen Spieler
 no(g){if(g.sl>=3)this.give(g,g.fo,1e9,2);else if(g.on>=3)this.give(g,g.fo,g.sp,1);else this.offer(g,g.fo)},
 deal(g){
  if(!g.dk.length){g.ph='show';g.r=mk(45000);g.card=null;fx(g,'whistle');return}
  const pos=g.dk.shift(),el0=this.elig(g,pos);if(!el0.length)return this.deal(g);
  g.on=0;g.sl=0;g.pos=pos;g.out=range(N()).filter(i=>!el0.includes(i));if(el0.length===1)return this.offer(g,el0[0]);
  // Mindestens einer kann ihn bezahlen. Nach jedem Mal ohne Gebot wird die Position günstiger
  const mx=Math.max(1,...el0.map(i=>this.max(g,i))),id=this.pickCard(g,pos,mx);g.us.push(id);markSeen('au',id);g.card=id;g.pos=pos;g.sp=clamp(Math.round(this.price(g,PLAYERS[id])*.8**(g.sk[pos]||0)),1,mx);g.hi=null;g.out=range(N()).filter(i=>!el0.includes(i));g.res=null;
  g.ph='bid';g.c=mk(15000);fx(g,'pop')},
 act(g,p,t,v){if(t==='skip'){if(g.ph!=='sim')return false;return this.adv(g)}
  if(t==='again'){if(g.ph!=='table')return false;g.r=null;return this.sim(g)}
  if(g.ph==='force'){if(p!==g.fo||v!==g.on)return false;if(t==='take')return this.give(g,p,g.sp,1);if(t==='no')g.sl=-9;if(t==='no'&&g.on<3)return this.no(g);return false}
  if(g.ph!=='bid'||g.out.includes(p))return false;
  if(t==='bid'){v=Math.floor(+v);const min=g.hi?g.hi[0]+1:g.sp;if(!(v>=min)||v>this.max(g,p)||g.hi?.[1]===p)return false;g.hi=[v,p];g.c=mk(g.bid1?8000:8000);fx(g,'bid');this.chk(g);return}
  if(t==='pass'){if(g.hi?.[1]===p)return false;g.out.push(p);this.chk(g);return}return false},
 chk(g){const inn=range(N()).filter(i=>!g.out.includes(i)&&g.hi?.[1]!==i&&this.max(g,i)>=(g.hi?g.hi[0]+1:g.sp));if(!inn.length)g.hi?this.give(g,g.hi[1],g.hi[0]):this.none(g)},
 none(g){g.sk[g.pos]=(g.sk[g.pos]||0)+1;
  if(g.sk[g.pos]<=4){g.dk.splice(rnd(g.dk.length+1),0,g.pos);g.res=['x'];g.ph='sold';g.c=mk(2600);fx(g,'no');return}
  // Fünfmal ohne Gebot: Es geht trotzdem weiter, einer bekommt einen schwachen Spieler. Die Auswahl aus dreien gibt es nur für den Letzten
  const e=this.elig(g,g.pos);this.give(g,e[rnd(e.length)],1e9,2)},
 // Stehen die zwei im zentralen Mittelfeld andersherum besser, tauschen sie die Plätze
 mid(g,i){const F=this.F(g),a=F.indexOf('ZDM'),b=F.indexOf('ZM'),q=g.sq[i];if(a<0||!q[a]||!q[b])return;const e=(x,p)=>effR(PLAYERS[x[0]],p);if(e(q[b],'ZDM')+e(q[a],'ZM')>e(q[a],'ZDM')+e(q[b],'ZM'))[q[a],q[b]]=[q[b],q[a]]},
 give(g,i,pr,forced){const k=this.free(g,i,g.pos);let id=g.card;if(pr>this.max(g,i)){const f=PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&!p.leg&&p.pos.includes(g.pos)).sort((a,b)=>a.r-b.r).slice(0,5);const q=f[rnd(f.length)];id=q?q.id:-1;if(q)g.us.push(q.id);pr=1}
  g.m[i]-=pr;g.sq[i][k]=[id,pr];g.res=[i,pr,forced||0,id];g.sk[g.pos]=0;this.mid(g,i);if(forced!==1||g.on>2)g.nx=null;g.ph='sold';g.c=mk(g.nx?5500:3400);fx(g,'hammer')},
 tick(g){if(!g.c||!due(g.c))return false;
  if(g.ph==='bid'){g.hi?this.give(g,g.hi[1],g.hi[0]):this.none(g);return true}
  if(g.ph==='force'){g.sl++;this.no(g);return true}
  if(g.ph==='sold'){this.deal(g);return true}
  if(g.ph==='sim'){this.adv(g);return true}},
 // Spielzeit auf dem Bildschirm. Im Draft wird zur Halbzeit gewechselt, sonst läuft das Spiel durch.
 span:g=>g.hv?[g.hf*45,g.hf*45+45]:[0,90],
 dur(g){const [a,b]=this.span(g);const X=g.mt[g.mi][4].slice(a/45,b/45);return Math.round((g.fl.length>3?42000:62000)*X.reduce((q,l)=>q+(l.x||Sim.N)/Sim.N,0)/2)+2200},
 kick(g){g.hf=0;this.half(g,0);if(!g.hv)this.half(g,1);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle')},
 adv(g){this.book(g);g.mi++;if(g.mi>=g.mt.length){g.ph='table';g.c=null;g.r=mk(30000)}else this.kick(g)},
 // --- Auswertung ---
 fr:(g,i,f)=>FORM[g.n][f??g.fo?.[i]]||FORM[g.n][g.n===5?'1-1-2':'4-2-3-1'],
 er:(g,id,pos)=>g.hv?effR(PLAYERS[id],pos):PLAYERS[id]?.r??55,
 chem(g,ids){const s=ids.map(x=>PLAYERS[x]).filter(Boolean);let l=0;for(let a=0;a<s.length;a++)for(let b=a+1;b<s.length;b++){if(s[a].cl.some(c=>s[b].cl.includes(c)))l++;if(s[a].nat===s[b].nat)l+=.6}return Math.min(6,l*(g.n===5?1:.28))},
 ids:(g,i)=>range(g.n).map(k=>g.sq[i][k]?.[0]??-1),
 str(g,i){const F=this.fr(g,i).f,ids=this.ids(g,i),avg=ids.reduce((a,x,k)=>a+this.er(g,x,F[k]),0)/g.n,ch=this.chem(g,ids);return{avg,ch,all:avg+ch}},
 // Mannschaft für die Berechnung: Stärke auf der Position + Chemie, frisch Eingewechselte +2
 line(g,l,s){const o=this.fr(g,0,l.f[s]||'-'),ch=this.chem(g,l.i[s]);return{...o,a:l.i[s].map(x=>traits(PLAYERS[x])),e:l.i[s].map((x,k)=>this.er(g,x,o.f[k])+ch+(l.fr[s].includes(k)?2:0))}},
 half(g,h){const M=g.mt[g.mi],t=[M[0],M[1]],i=t.map(x=>this.ids(g,x)),o=M[4][0];const l=M[4][h]={x:0,i,f:t.map(x=>g.fo?.[x]||0),fr:h&&g.hv?i.map((a,s)=>range(g.n).filter(k=>a[k]>=0&&!o.i[s].includes(a[k]))):[[],[]]};
  const A=this.line(g,l,0),B=this.line(g,l,1),av=L=>L.e.reduce((a,b)=>a+b,0)/g.n,df=av(A)-av(B),weak=df>0?1:0,ev0=M[2];
  // Der klar Schwächere holt keinen Zwei-Tore-Rückstand mehr auf
  const okay=ev=>{let x=0,low=0;for(const e of ev){x+=e[1]===weak?1:-1;low=Math.min(low,x)}return ev.length<10&&(Math.abs(df)<.5||!(low<=-2&&x>=0))};
  let z=0,sd,ev;do{sd=rnd(1e9);const H=Sim.half(A,B,sd,h*45,(g.mi+h)%2);l.x=H.n;ev=ev0.concat(H.filter(x=>x.goal!=null).map(x=>[+x.m.toFixed(2),x.s,x.goal,i[x.s][x.goal],x.as>=0?i[x.s][x.as]:-2,x.p,x.kind||'']))}while(!okay(ev)&&++z<12);
  M[3][h]=sd;M[2]=ev},
 sim(g){g.fl=N()===2?[[0,1],[1,0]]:N()===3?[[0,1],[1,2],[2,0]]:[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]];
  g.mt=g.fl.map(f=>[...f,[],[],[]]);g.tb||=PT().map(()=>[0,0,0]);g.old||=[];g.mi=0;this.kick(g)},
 book(g){const [a,b,e]=g.mt[g.mi],x=e.filter(v=>!v[1]).length,y=e.length-x,t=g.tb;g.old.push([a,b,x,y]);t[a][1]+=x-y;t[b][1]+=y-x;t[a][2]+=x;t[b][2]+=y;if(x>y)t[a][0]+=3;else if(y>x)t[b][0]+=3;else{t[a][0]++;t[b][0]++}},
 next(g){if(g.ph==='show')return this.sim(g);finish(g)},
 final(g){if(!g.tb)return g.m.map((_,i)=>0);return g.tb.map((t,i)=>+(t[0]*1e4+t[1]*100+t[2]+this.str(g,i).all/1000).toFixed(3))},
 fin:(g,v)=>Math.round(v/1e4)+' Pkt.',
 right:g=>g.ph==='bid'||g.ph==='force'||g.ph==='sold'?`<small>Noch</small>${g.dk.length} Karten`:g.ph==='sim'?`Spiel ${g.mi+1} / ${g.mt.length}`:g.bud>=1000?'1 Mrd. €':g.bud+' Mio. €',
 pitch(g,i,rat,up){const O=this.fr(g,i),F=O.f;return `<div class="pitch ${g.n===5?'five':''} ${up?'up':'dn'}">${F.map((p,k)=>{const x=g.sq[i][k],q=x&&(x[0]>=0?PLAYERS[x[0]]:null);const q0=O.xy[k],e=x&&this.er(g,x[0],p),l=up?100-q0[0]:q0[0],t=up?100-q0[1]:q0[1];return `<span style="left:${l}%;top:${t}%" class="${x?'on':''}">${x?q?face(q.n,'xs'):`<span class="face xs nf">${jersey('#7a6a4a','?')}</span>`:`<i>${p}</i>`}${x?`<b>${esc(q?short(q.n):'Jugend')}</b>`:''}${rat&&x?`<em class="${e>=88?'t':e<75?'l':''}">${e}</em>${this.nt?this.pill(this.nt(g,i,x[0])):''}`:''}</span>`}).join('')}</div>`},
 // Je zwei Teams teilen sich ein Feld: oben gespiegelt, die Werte beider treffen sich in der Mitte
 duels(g,ids,rat){const nm=i=>{const s=rat&&this.str(g,i);return `<div class="val" style="--c:${pc(i)}"><b>${LOCAL||rat||ids.length>1||MU()<0?pn(i):'Dein Team'}</b>${s?`<span>💪 ${num(s.avg.toFixed(1))}</span><span>🤝 ${num(s.ch.toFixed(1))}</span><strong>${num(s.all.toFixed(1))}</strong>`:`<span>${g.n-this.need(g,i)} / ${g.n}</span>`}</div>`};
  const P=[];for(let k=0;k<ids.length;k+=2)P.push(ids.slice(k,k+2));
  return `<div class="duels">${P.map(([a,b])=>b==null?`<div class="duel one">${nm(a)}${this.pitch(g,a,rat)}</div>`:`<div class="duel">${this.pitch(g,a,rat,1)}<div class="mid">${nm(a)}${nm(b)}</div>${this.pitch(g,b,rat)}</div>`).join('')}</div>`},
 view(g){const row=tiles(i=>({score:g.m[i]+' Mio',hl:g.hi?.[1]===i||g.fo===i&&g.ph==='force',sub:`${g.n-this.need(g,i)} / ${g.n} Spieler`,out:g.ph==='bid'&&g.out.includes(i),tag:g.ph==='bid'&&g.hi?.[1]===i?'Höchstgebot':''}));
  if(['bid','force','sold'].includes(g.ph)){const p=PLAYERS[g.card];markSeen('au',p.id);const h=g.hi,r=g.res;const show=LOCAL?null:Math.max(0,MU());
   const steps=i=>{const b=h?h[0]:g.sp,mx=this.max(g,i);const out=g.out.includes(i);const fk=this.free(g,i,g.pos),own=fk<0;
     if(own)return `<p class="hint">Position schon besetzt</p>`;if(out)return `<p class="hint">Ausgestiegen</p>`;if(h?.[1]===i)return `<p class="hint lead">Du führst mit ${h[0]} Mio</p>`;
     const o=h?MODE[g.bud].st.map(s=>[b+s,'+'+s]):[[b,'Start '+b],...MODE[g.bud].st.slice(1).map(s=>[b+s,'+'+s])];
     const ok=o.filter(x=>x[0]<=mx);if(!ok.length)return `<p class="hint">Maximal ${Math.max(0,mx)} Mio möglich</p>${btn('Aussteigen','pass',null,'dark',i)}`;
     return `${this.F(g)[fk]!==g.pos?`<p class="hint">Spielt bei dir auf dem freien ${this.F(g)[fk]}-Platz</p>`:''}<div class="bids">${ok.map(([v,t],k)=>`<button class="btn ${k?'line':'gold'}" data-a="bid" data-v="${v}" data-p="${i}">${t}</button>`).join('')}${btn('Raus','pass',null,'dark',i)}</div>`};
   return `<div class="auc"><div class="lot cut ${p.r>=90&&!p.l2?'star':''}" data-k="lot${p.id}"><div class="ph">${face(p.n)}</div><div class="inf"><span class="pos">${POSN[g.pos]}</span><h2>${esc(p.n)}</h2><p>${flag(p.nat)} ${NAT[p.nat]}${p.l2?' · 2. Bundesliga':p.leg?' · Legende':''}</p><p class="tgs">${tags(p)}</p><p class="cl">${p.cl.slice(-4).map(c=>crest(CLUB[c])).join('')}</p></div>
     <div class="pr">${g.ph==='sold'?r[0]==='x'?`<small>Keiner will ihn</small><strong>Weg</strong><span>Später kommt ein neuer, etwas günstiger</span>`:`<small>${r[2]?'Geht an':'Verkauft an'}</small><strong style="color:${pc(r[0])}">${pn(r[0])}</strong><span>${r[3]!==g.card?`${r[2]===2?'Keine Antwort.':'Zu teuer.'} Stattdessen kommt ${r[3]<0?'ein Jugendspieler':esc(PLAYERS[r[3]].n)} für ${r[1]} Mio`:`für ${r[1]} Mio. €`}</span>`:g.ph==='force'?`<small>Angebot ${g.on} von 3 für ${pn(g.fo)}</small><strong>${g.sp} Mio</strong><span>${secs(g.c)} Sek.</span>${bar(g.c)}`:`<small>${h?`Höchstgebot: ${pn(h[1])}`:'Startpreis'}</small><strong>${h?h[0]:g.sp} Mio</strong><span>${secs(g.c)} Sek.</span>${bar(g.c)}`}</div></div>
    ${g.ph==='sold'&&g.nx&&r[2]===1?(q=>`<div class="nxt">${face(q.n,'sm')}<span><small>Als Nächstes wäre gekommen</small><b>${esc(q.n)}</b></span><strong>${g.nx[1]} Mio</strong></div>`)(PLAYERS[g.nx[0]]):''}
    ${g.ph==='force'?LOCAL||MU()===g.fo?`<div class="offer" style="--c:${pc(g.fo)}"><p>${g.on<3?`Willst du ihn? ${g.on===1?'Du kannst noch zweimal ablehnen.':'Danach kommt das letzte Angebot.'}`:'Letztes Angebot. Er kommt in dein Team.'}</p><div class="bids">${btn(g.on<3?`Ja, für ${g.sp} Mio`:`Nehmen für ${g.sp} Mio`,'take',g.on,'gold',g.fo)}${g.on<3?btn('Nein','no',g.on,'dark',g.fo):''}</div></div>`:`<p class="hint">${pn(g.fo)} überlegt …</p>`:''}
    ${g.ph==='bid'?LOCAL?`<div class="lb">${PT().map((q,i)=>`<div style="--c:${COL[q.c]}"><b>${esc(q.n)}</b>${steps(i)}</div>`).join('')}</div>`:MU()>=0?steps(MU()):'':''}</div>
    ${row}${this.duels(g,LOCAL?range(N()):[show])}`}
  if(g.ph==='show')return `${this.duels(g,range(N()),1)}<p class="hint">💪 Stärke + 🤝 Chemie = Gesamt</p>${waitRev(g)}`;
  if(g.ph==='sim'){const [a,b,ev]=g.mt[g.mi],tc=i=>g.fo?`<small class="tc">${g.fo[i]} · ${this.fr(g,i).tac.n}</small>`:'';return `<div class="match cut"><div class="sb"><span style="--c:${pc(a)}">${jersey(pc(a),PT()[a].num,PT()[a].pat)}<b>${pn(a)}</b><small>Stärke ${num(this.str(g,a).all.toFixed(1))}</small>${tc(a)}</span><strong id="msc">0:0</strong><span style="--c:${pc(b)}">${jersey(pc(b),PT()[b].num,PT()[b].pat)}<b>${pn(b)}</b><small>Stärke ${num(this.str(g,b).all.toFixed(1))}</small>${tc(b)}</span></div><div class="min"><b id="mmin">0’</b>${bar(g.c)}</div><div class="lv">${Live.side(g,0)}<div class="pfw"><canvas id="pf" data-keep data-k="pf"></canvas><p id="mtk">Gleich geht es los</p>${Live.panel()}</div>${Live.side(g,1)}</div>${g.hv&&g.hf?this.chl(g,[a,b]):''}<ul id="mev">${ev.map(e=>{const t=e[1]?b:a,x=[e[3]];return `<li class="hid ${e[1]?'r':''}" style="--c:${pc(t)}"><i>${(([q,x])=>x?q+'+'+x:q+1)(Sim.mins(e[0],g.mt[g.mi][4].map(l=>l.x)))}’</i> Tor: ${esc(x[0]>=0?PLAYERS[x[0]].n:'Jugendspieler')}${e[4]>=0?` <small>(${esc(short(PLAYERS[e[4]].n))})</small>`:''}${e[5]?` <small class="ch">${KIND[e[6]]?KIND[e[6]]+', ':''}${e[5]} % Chance</small>`:''}</li>`}).join('')}</ul></div>${HOST||LOCAL?btn('Überspringen','skip',null,'dark'):''}${this.table(g)}`}
  return `<h2 class="ct">Abschlusstabelle</h2>${this.table(g)}<div class="res">${g.old.map(([a,b,x,y])=>`<span>${pn(a)} <b>${x}:${y}</b> ${pn(b)}</span>`).join('')}</div>${HOST||LOCAL?`<div class="nextrow">${btn('Spiele wiederholen','again',null,'line',0)}<small>Gleiche Teams, die Punkte zählen dazu</small></div>`:''}${waitRev(g)}`},
 table(g){const o=range(N()).sort((a,b)=>{const x=g.tb[a],y=g.tb[b];return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]||this.str(g,b).all-this.str(g,a).all});return `<table class="tab"><thead><tr><th></th><th>Team</th><th>Tore</th><th>Diff.</th><th>Punkte</th></tr></thead><tbody>${o.map((i,k)=>`<tr style="--c:${pc(i)}"><td>${k+1}</td><td>${pn(i)}</td><td>${g.tb[i][2]}</td><td>${g.tb[i][1]>0?'+':''}${g.tb[i][1]}</td><td><b>${g.tb[i][0]}</b></td></tr>`).join('')}</tbody></table>`},
 frame(g){if(g.ph!=='sim')return;const ev=g.mt[g.mi][2],[ta,tb]=this.span(g),mm=ta+(tb-ta)*clamp(el(g.c)/(this.dur(g)-2200),0,1),[m,nz,sec]=Sim.mins(mm,g.mt[g.mi][4].map(l=>l.x));Live.draw(g,mm);const k=$('#mmin');if(!k)return;k.textContent=nz?`${m}+${nz}`:m+':'+String(sec).padStart(2,'0');k.classList.toggle('nz',!!nz);const on=ev.filter(e=>e[0]<=mm);$('#msc').textContent=on.filter(e=>!e[1]).length+':'+on.filter(e=>e[1]).length;document.querySelectorAll('#mev li').forEach((l,i)=>l.classList.toggle('hid',ev[i]?.[0]>mm));const key=g.mi+'.'+on.length;if(this.k!==key){if(on.length&&mm-on.at(-1)[0]<2)snd.goal();this.k=key}}};

// ===== Wo ist das? =====
const km=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(Math.min(1,x))))};
G.wo={rot:g=>g.i,name:'Wo ist das?',tag:'Pin auf die Weltkarte setzen',
 rules:['Setze deinen Pin auf der Karte dorthin, wo der gesuchte Ort liegt.','Ihr tippt gleichzeitig und seht die anderen Pins erst am Ende.','Wer am nächsten dran ist, bekommt die meisten Punkte.'],
 opts:[['n','Orte',[[6,'6 kurz'],[10,'10'],[18,'18 lang']],1]],
 start(g,o){g.q=draw('w',range(WO.length),o.n);g.i=0;this.go(g)},
 go(g){g.in={};g.pins=null;g.t=mk(LOCAL?150000:40000);g.ph='q';secret.w={}},
 act(g,p,t,v){if(t!=='pin'||g.ph!=='q'||g.in[p]||!Array.isArray(v)||!isFinite(v[0]+v[1]))return false;secret.w[p]=[+(+v[0]).toFixed(2),+(+v[1]).toFixed(2)];g.in[p]=1;fx(g,'pop');if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const w=WO[g.q[g.i]],z=[w.lo,w.la];g.pins=PT().map((_,i)=>secret.w[i]||null);g.km=g.pins.map(p=>p?km(p,z):null);g.add=g.km.map(k=>k==null?0:N()-g.km.filter(x=>x!=null&&x<k).length);g.add.forEach((a,i)=>g.sc[i]+=a);g.ph='rev';g.r=mk(14000);fx(g,'ok')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||(!p.on&&i)))){this.rev(g);return true}},
 right:g=>`Ort ${g.i+1} / ${g.q.length}`,
 view(g){const w=WO[g.q[g.i]];markSeen('w',w.id);const rev=g.ph==='rev';const ph=w.b&&photo(w.b);
  const row=tiles(i=>({score:g.sc[i],hl:rev?g.add[i]===N():!!g.in[i],sub:rev?(g.km[i]==null?'kein Pin':`+${g.add[i]} · ${g.km[i].toLocaleString('de-DE')} km`):g.in[i]?'fertig':'überlegt …'}));
  const map=(i)=>`<div class="wo"><div class="wq">${ph?`<img src="${ph}" alt="">`:`<div class="noimg">${icon('wo')}</div>`}<div><h2>${esc(rev?w.o:w.f)}</h2>${rev?`<p>${esc(w.f)}</p>${ph?`<p class="credit">${esc(PHOTO[w.b].c)}</p>`:''}`:`<p>${secs(g.t)} Sekunden</p>${bar(g.t)}`}</div></div>
   <div class="map cut" data-k="map"><canvas id="map" data-keep data-k="mapc"></canvas><div class="zoom"><button data-u="zin" aria-label="Hineinzoomen">+</button><button data-u="zout" aria-label="Herauszoomen">−</button></div>
   ${!rev&&i>=0?g.in[i]?'<span class="done">Pin gesetzt. Warte auf die anderen.</span>':`<button class="btn gold pinb" data-u="pin" data-p="${i}" ${UI.pin?'':'disabled'}>${UI.pin?'Pin bestätigen':'Tippe auf die Karte'}</button>`:''}</div></div>`;
  if(rev)return map(-1)+waitRev(g)+row;
  return secretFor(g,'w'+g.i,map)+row},
 frame(g){GeoMap.frame(g)}};
