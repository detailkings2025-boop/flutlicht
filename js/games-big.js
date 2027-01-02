// ===== Transferauktion =====
// Welche Plätze nimmt ein Spieler, wenn der genaue fehlt? Ein LF darf also auch auf LM, ist dort aber oft schwächer
const VERW={TW:[],ZIV:[],LV:['LAV'],LAV:['LV','LM'],RV:['RAV'],RAV:['RV','RM'],ZDM:['ZM'],ZM:['ZDM','ZOM'],ZOM:['ZM','MS'],LM:['LF','LAV'],LF:['LM'],RM:['RF','RAV'],RF:['RM'],MS:['ST','ZOM'],ST:['MS']};
const POSN={TW:'Torwart',LV:'Linksverteidiger',ZIV:'Innenverteidiger',RV:'Rechtsverteidiger',ZDM:'Defensives Mittelfeld',ZM:'Zentrales Mittelfeld',ZOM:'Offensives Mittelfeld',LM:'Linkes Mittelfeld',RM:'Rechtes Mittelfeld',LAV:'Linker Außenverteidiger',RAV:'Rechter Außenverteidiger',AV:'Außenverteidiger',LF:'Linker Flügel',RF:'Rechter Flügel',FL:'Flügel',MS:'Falsche Neun',ABW:'Abwehr',MIT:'Mittelfeld',ST:'Stürmer'};
const XY={11:[[50,90],[14,70],[37,75],[63,75],[86,70],[32,52],[68,52],[50,38],[15,24],[85,24],[50,12]],5:[[50,89],[37,69],[62,46],[20,26],[56,14]]};
const MODE={100:{f:.15,w:[4,14,34,38,10],st:[1,2,5,10]},500:{f:.35,w:[3,12,32,41,12],st:[1,5,10,25]},1000:{f:.65,w:[3,10,28,46,13],st:[5,10,25,50]}};
const tier=p=>p.l2?0:p.ik||p.leg&&!p.he&&p.r>=86?4:p.r<80?1:p.r<87?2:3;
// Icons und Heroes sollen etwas Besonderes bleiben: meist kommen nur aktuelle Spieler in die Auswahl
const aktiv=(l,q)=>{const a=l.filter(p=>!p.ik&&!p.he);return a.length&&a.length<l.length&&Math.random()>q?a:l};
const short=n=>{if(n==='Vinícius Júnior')return 'Vinícius';const w=n.split(' '),r=w.slice(1).join(' ');return !r?n:r.length<=11?r:w.at(-1)};
G.kader={max:4,name:'Transferauktion',tag:'Bieten, bluffen, Kader bauen',
 rules:['Zuerst wählt jeder eine von fünf ausgelosten Formationen. Dann kommt ein Spieler nach dem anderen unter den Hammer, die Positionen bunt gemischt. Stars starten nicht bei null.','Wer auf der Position keinen Platz mehr frei hat, ist raus. Verwandte Plätze zählen mit: Ein LF kann auch deinen LM-Platz füllen. Ob er das kann, siehst du an der Zahl beim Bieten, denn manche sind dort deutlich schwächer. Solange mindestens zwei noch Platz haben, wird frei geboten. Erst der Letzte mit freiem Platz bekommt Angebote zum Festpreis und sagt Ja oder Nein. Zweimal darf er ablehnen, der dritte Spieler kommt sicher. Es werden nur Spieler angeboten, die er bezahlen kann.','Auch mit 100 Mio kommen Stars. Das Geld reicht aber nicht für alle, also teilt es euch gut ein.','Am Ende hat jeder ein komplettes Team. Rating und Chemie werden aufgedeckt, dann spielt ihr gegeneinander. Das stärkere Team gewinnt meistens, bei kleinem Unterschied ist eine Überraschung drin.'],
 opts:[['b','Budget',[[100,'100 Mio'],[500,'500 Mio'],[1000,'1 Milliarde']],1],['n','Team',[[5,'5 Spieler'],[11,'11 Spieler']],1]],
 start(g,o){g.v=5;g.bud=o.b;g.n=o.n;g.m=PT().map(()=>o.b);g.sq=PT().map(()=>Array(o.n).fill(null));
  g.us=[];g.sk={};g.fs=forms5(o.n);g.fo=PT().map(()=>0);g.ph='form';g.c=mk(LOCAL?120000:45000)},
 F(g,i){return this.fr(g,i).f},
 rest:g=>g.sq.flat().filter(x=>!x).length,
 // Bester freier Platz für die Position: zuerst der genaue, sonst ein verwandter, auf dem der Spieler am stärksten ist
 free(g,i,pos,id){const F=this.F(g,i),l=range(g.n).filter(k=>!g.sq[i][k]),k=l.find(k=>F[k]===pos);if(k!=null)return k;const p=PLAYERS[id],v=l.filter(k=>VERW[pos].includes(F[k]));return v.length?v.sort((a,b)=>p?this.er(g,id,F[b])-this.er(g,id,F[a]):VERW[pos].indexOf(F[a])-VERW[pos].indexOf(F[b]))[0]:-1},
 need(g,i){return range(g.n).filter(k=>!g.sq[i][k]).length},
 max(g,i){return g.m[i]-(this.need(g,i)-1)},
 elig(g,pos){return range(N()).filter(i=>this.free(g,i,pos)>=0)},
 price(g,p){const v=p.leg||!p.v?(p.r>=95?125:p.r>=90?80:p.r>=86?45:18):Math.max(p.v,(p.r-85)*13);let x=v*MODE[g.bud].f*(g.n===5?1.7:1);x=x>=20?Math.round(x/5)*5:Math.round(x);return clamp(x,1,Math.floor(g.bud*.45))},
 pickCard(g,pos,cap=1e9){const w=MODE[g.bud].w;const fit=PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&kann(p,pos)&&this.price(g,p)<=cap);
  for(let k=0;k<12;k++){let r=Math.random()*100,t=0;while(t<4&&(r-=w[t])>0)t++;const c=aktiv(fit.filter(p=>tier(p)===t),.25).map(p=>p.id);if(c.length)return draw('au',c,Math.min(4,c.length))[rnd(Math.min(4,c.length))]}if(fit.length)return fit[rnd(fit.length)].id;
  return PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&kann(p,pos)).sort((a,b)=>a.r-b.r)[0].id},
 // Angebot zum Festpreis für den Letzten ohne Spieler auf der Position
 offer(g,i){const mx=this.max(g,i),pr=x=>Math.max(1,Math.min(mx,this.price(g,PLAYERS[x]))),id=g.on&&g.nx?g.nx[0]:this.pickCard(g,g.pos,mx);g.us.push(id);markSeen('au',id);g.card=id;g.sp=pr(id);g.on++;
  // Das nächste Angebot steht schon fest. Wer vorher zugreift, sieht danach, wer gekommen wäre
  g.nx=null;if(g.on<3){const x=this.pickCard(g,g.pos,mx);g.nx=[x,pr(x)]}g.ff=i;g.hi=null;g.res=null;g.ph='force';g.c=mk(20000);fx(g,'pop')},
 // Wer auf kein Angebot reagiert, bekommt nur einen schwachen Spieler
 no(g){if(g.sl>=3)this.give(g,g.ff,1e9,2);else if(g.on>=3)this.give(g,g.ff,g.sp,1);else this.offer(g,g.ff)},
 deal(g){
  if(!this.rest(g)){g.ph='show';g.r=mk(45000);g.card=null;fx(g,'pop');return}
  // Nächste Position: zufällig aus allen freien Plätzen. Wo noch mehrere bieten können, kommt öfter etwas
  const W=[];range(N()).forEach(i=>this.F(g,i).forEach((p,k)=>{if(!g.sq[i][k]&&!(g.sk[p]&&p===g.pos&&Math.random()<.7))W.push(...Array(this.elig(g,p).length>1?4:1).fill(p))}));if(!W.length)range(N()).forEach(i=>this.F(g,i).forEach((p,k)=>g.sq[i][k]||W.push(p)));
  const pos=W[rnd(W.length)],el0=this.elig(g,pos);
  g.on=0;g.sl=0;g.pos=pos;g.out=range(N()).filter(i=>!el0.includes(i));if(el0.length===1)return this.offer(g,el0[0]);
  // Mindestens einer kann ihn bezahlen. Nach jedem Mal ohne Gebot wird die Position günstiger
  const mx=Math.max(1,...el0.map(i=>this.max(g,i))),id=this.pickCard(g,pos,mx);g.us.push(id);markSeen('au',id);g.card=id;g.pos=pos;g.sp=clamp(Math.round(this.price(g,PLAYERS[id])*.8**(g.sk[pos]||0)),1,mx);g.hi=null;g.out=range(N()).filter(i=>!el0.includes(i));g.res=null;
  g.ph='bid';g.c=mk(15000);fx(g,'pop')},
 act(g,p,t,v){if(t==='skip'){if(g.ph!=='sim')return false;return this.adv(g)}
  if(t==='form'){if(g.ph!=='form'||g.fo[p]||!g.fs.includes(v))return false;g.fo[p]=v;fx(g,'pop');if(g.fo.every(Boolean))this.los(g);return}
  if(t==='again'){if(g.ph!=='table')return false;g.r=null;return this.sim(g)}
  if(g.ph==='force'){if(p!==g.ff||v!==g.on)return false;if(t==='take')return this.give(g,p,g.sp,1);if(t==='no')g.sl=-9;if(t==='no'&&g.on<3)return this.no(g);return false}
  if(g.ph!=='bid'||g.out.includes(p))return false;
  if(t==='bid'){v=Math.floor(+v);const min=g.hi?g.hi[0]+1:g.sp;if(!(v>=min)||v>this.max(g,p)||g.hi?.[1]===p)return false;g.hi=[v,p];g.c=mk(g.bid1?8000:8000);fx(g,'bid');this.chk(g);return}
  if(t==='pass'){if(g.hi?.[1]===p)return false;g.out.push(p);this.chk(g);return}return false},
 los(g){g.fo=g.fo.map(f=>f||g.fs[rnd(g.fs.length)]);this.deal(g)},
 chk(g){const inn=range(N()).filter(i=>!g.out.includes(i)&&g.hi?.[1]!==i&&this.max(g,i)>=(g.hi?g.hi[0]+1:g.sp));if(!inn.length)g.hi?this.give(g,g.hi[1],g.hi[0]):this.none(g)},
 none(g){g.sk[g.pos]=(g.sk[g.pos]||0)+1;
  if(g.sk[g.pos]<=4){g.res=['x'];g.ph='sold';g.c=mk(2600);fx(g,'no');return}
  // Fünfmal ohne Gebot: Es geht trotzdem weiter, einer bekommt einen schwachen Spieler. Die Auswahl aus dreien gibt es nur für den Letzten
  const e=this.elig(g,g.pos);this.give(g,e[rnd(e.length)],1e9,2)},
 // Stehen zwei andersherum besser, tauschen sie die Plätze. Ein Umzug auf einen freien Platz ist nur bei verwandten Positionen möglich
 mid(g,i){const F=this.F(g,i),q=g.sq[i],e=(x,p)=>x?this.er(g,x[0],p):0,ve=(a,b)=>a===b||VERW[a].includes(b)||VERW[b].includes(a);for(let z=0;z<4;z++){let c=0;for(let a=0;a<g.n;a++)for(let b=a+1;b<g.n;b++)if(F[a]!==F[b]&&q[a]&&q[b]&&e(q[b],F[a])+e(q[a],F[b])>e(q[a],F[a])+e(q[b],F[b])){[q[a],q[b]]=[q[b],q[a]];c=1}if(!c)break}},
 give(g,i,pr,forced){let id=g.card;if(pr>this.max(g,i)){const f=PLAYERS.filter(p=>!p.x&&!g.us.includes(p.id)&&!p.leg&&kann(p,g.pos)).sort((a,b)=>a.r-b.r).slice(0,5);const q=f[rnd(f.length)];id=q?q.id:-1;if(q)g.us.push(q.id);pr=1}
  const k=this.free(g,i,g.pos,id);g.m[i]-=pr;g.sq[i][k]=[id,pr];g.res=[i,pr,forced||0,id];g.sk[g.pos]=0;this.mid(g,i);if(forced!==1||g.on>2)g.nx=null;g.ph='sold';g.c=mk(g.nx?5500:3400);fx(g,'hammer')},
 tick(g){if(!g.c||!due(g.c))return false;
  if(g.ph==='form'){this.los(g);return true}
  if(g.ph==='bid'){g.hi?this.give(g,g.hi[1],g.hi[0]):this.none(g);return true}
  if(g.ph==='force'){g.sl++;this.no(g);return true}
  if(g.ph==='sold'){this.deal(g);return true}
  if(g.ph==='sim'){this.adv(g);return true}},
 // Spielzeit auf dem Bildschirm. Im Draft wird zur Halbzeit gewechselt, sonst läuft das Spiel durch.
 span:g=>g.hv?[g.hf*45,g.hf*45+45]:[0,90],
 dur(g){const [a,b]=this.span(g);const X=g.mt[g.mi][4].slice(a/45,b/45);return Math.round((g.fl.length>3?57000:84000)*X.reduce((q,l)=>q+(l.x||Sim.N)/Sim.N,0)/2)+2200},
 kick(g){g.hf=0;this.half(g,0);if(!g.hv)this.half(g,1);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle')},
 adv(g){this.book(g);g.mi++;if(g.mi>=g.mt.length){g.ph='table';g.c=null;g.r=mk(30000)}else this.kick(g)},
 // --- Auswertung ---
 fr:(g,i,f)=>FORM[g.n][f??g.fo?.[i]]||FORM[g.n][g.n===5?'1-1-2':'4-2-3-1'],
 er:(g,id,pos)=>(g.n===5?eff5:effR)(PLAYERS[id],pos),
 // Chemie nach den Regeln von EA FC 27: je Spieler 0 bis 3 Punkte, auf jeder Position, die er spielen kann (höchstens 8 schwächer).
 // Verein ab 2, 4, 7 Leuten, Land ab 2, 5, 8, Liga ab 3, 5, 8. Im 5 gegen 5 sind die Grenzen kleiner.
 // Icons, Heroes und Hall of FUT haben dort immer 3. Ein Icon zählt einmal fürs Land und einmal für jede Liga, die anderen beiden einmal
 // fürs Land und einmal für ihre Liga. Ligen bleiben getrennt, aber Frauen und Männer desselben Vereins zählen zusammen (vkey).
 // The GOATs haben auch immer 3, geben aber nur ganz normal etwas weiter: einmal Verein, Land und Liga wie jeder andere.
 // Trainer: ein Punkt mehr für jeden mit gleichem Land oder gleicher Liga.
 // Ab dem Anpfiff steht die Chemie der Startelf fest, Wechsel ändern daran nichts.
 chemT:g=>g.n===5?[[2,3,4],[2,3,5],[3,4,5]]:[[2,4,7],[2,5,8],[3,5,8]],
 chemZ(g,ids,F){const C={},N={},L={},ad=(o,k)=>{if(k)o[k]=(o[k]||0)+1};let ic=0;const s=ids.map((x,k)=>{const p=PLAYERS[x];return p&&spielbar(p,F[k])?p:null});
  for(const p of s)if(p){ad(N,p.nat);if(p.ik)ic++;else{ad(L,p.he?hliga(p):pliga(p));if(!p.he&&p.ev!=='hf')ad(C,vkey(p))}}if(ic)for(const k in L)L[k]+=ic;return{s,C,N,L}},
 trP:(t,p)=>t&&(p.nat===t.nat||(p.he?hliga(p):pliga(p))===t.lg)?1:0,
 chemR(g,ids,F,i,tr=TRAIN[g.tr?.[i]]){if(stammelf(ids))return ids.map(()=>3);const{s,C,N,L}=this.chemZ(g,ids,F),T=this.chemT(g),z=(v,t)=>t.filter(x=>v>=x).length;
  return s.map(p=>!p?0:p.ik||p.he||p.ev==='hf'||p.ev==='goat'?3:Math.min(3,z(C[vkey(p)],T[0])+z(N[p.nat],T[1])+z(L[pliga(p)],T[2])+this.trP(tr,p)))},
 // Chemie der Anfangself einer laufenden Partie, nach Spielern
 chemA(g,s,ids){const M=g.mt[g.mi],l=M[4][0],r=this.chemR(g,l.i[s],this.fr(g,0,l.f[s]||'-').f,M[s]);return ids.map(x=>{const k=x>=0?l.i[s].indexOf(x):-1;return k<0?0:r[k]})},
 chemP(g,ids,F,i){const M=g.mt?.[g.mi];if(i!=null&&M?.[4]?.[0]&&(g.ph==='sim'||g.ph==='brk'&&g.bk==='h')){const s=M[0]===i?0:M[1]===i?1:-1;if(s>=0)return this.chemA(g,s,ids)}return this.chemR(g,ids,F,i)},
 // Was im Team verbunden ist, mit Stand und nächster Grenze, wie in der Chemie-Ansicht von EA FC
 chemV(g,ids,F){const{C,N,L}=this.chemZ(g,ids,F),T=this.chemT(g),r=(o,t,i)=>Object.entries(o).filter(x=>x[1]>1).map(([k,v])=>({k,v,z:t.filter(x=>v>=x).length,nx:t.find(x=>v<x)||t[2],i})),l=[...r(C,T[0],0),...r(L,T[2],2),...r(N,T[1],1)].sort((a,b)=>b.z-a.z||b.v/b.nx-a.v/a.nx).slice(0,8);
  return l.length?`<div class="chv">${l.map(x=>`<span class="${x.z?'an':''}">${x.i===0?crest(CLUB[x.k]):x.i===1?flag(x.k):`<b>${LIGN[x.k]||x.k}</b>`}<em>${x.v}/${x.nx}</em><i>${'◆'.repeat(x.z)}${'◇'.repeat(3-x.z)}</i></span>`).join('')}</div>`:''},
 // Startelf und ihre Positionen, solange ein Spiel läuft, sonst die jetzige Elf. Die Chemie des Teams hängt allein daran
 elf0(g,i){const M=g.mt?.[g.mi],s=i!=null&&M?.[4]?.[0]&&(g.ph==='sim'||g.ph==='brk'&&g.bk==='h')?M[0]===i?0:M[1]===i?1:-1:-1;return s<0?null:{ids:M[4][0].i[s],F:this.fr(g,0,M[4][0].f[s]||'-').f}},
 // Im laufenden Spiel bleibt die Chemie so, wie sie beim Anpfiff war, egal wer reinkommt
 chem(g,ids,F,i){const o=this.elf0(g,i);return(o?this.chemR(g,o.ids,o.F,i):this.chemP(g,ids,F,i)).reduce((a,b)=>a+b,0)},
 // Rating wie bei FIFA: Durchschnitt aus Startelf und Bank, wer darüber liegt, zieht es zusätzlich hoch. Die Reserve zählt nicht
 // Computergegner wechseln nie. Bei ihnen zählt nur die Startelf, sonst sähen sie schwächer aus, als sie spielen
 rating(g,i){const l=g.sq[i].slice(0,g.n+(g.hv&&!g.ob&&!(g.ph&&TP(i)?.id==='bot')?BANK[g.n][0]:0)).map(x=>x?PLAYERS[x[0]]?.r??55:0),s=l.reduce((a,b)=>a+b,0),m=s/l.length;return Math.floor((s+l.reduce((a,r)=>a+Math.max(0,r-m),0))/l.length+1e-6)},
 ids:(g,i)=>range(g.n).map(k=>g.sq[i][k]?.[0]??-1),
 // avg = Rating, ch = Chemie, all = beides zusammen, f = Stärke der Elf auf dem Platz
 str(g,i){const F=this.fr(g,i).f,ids=this.ids(g,i),avg=this.rating(g,i),ch=this.chem(g,ids,F,i);return{avg,ch,all:avg+ch,f:(ids.reduce((a,x,k)=>a+this.er(g,x,F[k]),0)+ch)/g.n}},
 // Mannschaft für die Berechnung: Stärke auf der Position + eigene Chemiepunkte, frisch Eingewechselte +FRISCH
 line(g,l,s){const o=this.fr(g,0,l.f[s]||'-'),st=g.mt[g.mi][4][0].i[s],ch=this.chemA(g,s,l.i[s]),neu=l.i[s].filter(x=>x>=0&&!st.includes(x)).length;
  // Das Team verliert durch Wechsel keine Chemie: Die Punkte der Ausgewechselten teilen sich alle, die reinkommen
  if(neu){const r=(this.chemA(g,s,st).reduce((a,b)=>a+b,0)-ch.reduce((a,b)=>a+b,0))/neu;l.i[s].forEach((x,k)=>{if(x>=0&&!st.includes(x))ch[k]=r})}
  return{...o,a:l.i[s].map(x=>kraft(PLAYERS[x])),e:l.i[s].map((x,k)=>Math.max(45,this.er(g,x,o.f[k])+ch[k]+(l.fr[s].includes(k)?FRISCH:0)+(l.af?.[s]?.[k]||0)))}},
 half(g,h){const M=g.mt[g.mi],t=[M[0],M[1]],i=t.map(x=>this.ids(g,x)),o=M[4][0];const l=M[4][h]={x:0,i,af:this.af?.(g,i),f:t.map(x=>g.fo?.[x]||0),fr:h&&g.hv?i.map((a,s)=>range(g.n).filter(k=>a[k]>=0&&!o.i[s].includes(a[k]))):[[],[]]};
  const A=this.line(g,l,0),B=this.line(g,l,1),av=L=>L.e.reduce((a,b)=>a+b,0)/g.n,df=av(A)-av(B),weak=df>0?1:0,ev0=M[2];
  // Der klar Schwächere holt keinen Zwei-Tore-Rückstand mehr auf und gewinnt höchstens mit drei Toren Abstand. Gleich Starke trennen höchstens vier
  const okay=ev=>{let x=0,low=0;for(const e of ev){x+=e[1]===weak?1:-1;low=Math.min(low,x)}return ev.length<10&&(Math.abs(df)<.5?Math.abs(x)<5:x<4)&&(Math.abs(df)<.5||!(low<=-2&&x>=0))};
  let z=0,sd,ev;do{sd=rnd(1e9);const H=Sim.half(A,B,sd,h*45,(g.mi+h)%2);l.x=H.n;ev=ev0.concat(H.filter(x=>x.goal!=null).map(x=>[+x.m.toFixed(2),x.s,x.goal,i[x.s][x.goal],x.as>=0?i[x.s][x.as]:-2,x.p,x.kind||'']))}while(!okay(ev)&&++z<12);
  M[3][h]=sd;M[2]=ev},
 sim(g){g.fl=S.zuf?[[0,1]]:N()===2?[[0,1],[1,0]]:N()===3?[[0,1],[1,2],[2,0]]:[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]];
  g.mt=g.fl.map(f=>[...f,[],[],[]]);g.tb||=PT().map(()=>[0,0,0]);g.old||=[];g.mi=0;this.kick(g)},
 book(g){const [a,b,e]=g.mt[g.mi],x=e.filter(v=>!v[1]).length,y=e.length-x,t=g.tb;g.old.push([a,b,x,y]);t[a][1]+=x-y;t[b][1]+=y-x;t[a][2]+=x;t[b][2]+=y;if(x>y)t[a][0]+=3;else if(y>x)t[b][0]+=3;else{t[a][0]++;t[b][0]++}},
 next(g){if(g.ph==='show')return this.sim(g);finish(g)},
 final(g){if(!g.tb)return g.m.map((_,i)=>0);return g.tb.map((t,i)=>+(t[0]*1e4+t[1]*100+t[2]+this.str(g,i).f/1000).toFixed(3))},
 fin:(g,v)=>Math.round(v/1e4)+' Pkt.',
 right:g=>g.ph==='bid'||g.ph==='force'||g.ph==='sold'?`<small>Noch</small>${G.kader.rest(g)} Plätze`:g.ph==='sim'?`Spiel ${g.mi+1} / ${g.mt.length}`:g.bud>=1000?'1 Mrd. €':g.bud+' Mio. €',
 pitch(g,i,rat,up){const O=this.fr(g,i),F=O.f;return `<div class="pitch ${g.n===5?'five':''} ${up?'up':'dn'}">${F.map((p,k)=>{const x=g.sq[i][k],q=x&&(x[0]>=0?PLAYERS[x[0]]:null);const q0=O.xy[k],e=x&&this.er(g,x[0],p),l=up?100-q0[0]:q0[0],t=up?100-q0[1]:q0[1];return `<span style="left:${l}%;top:${t}%" class="${x?'on':''}">${x?karte(q||JUG,'x'):`<i>${p}</i>`}${x?`<b>${esc(q?short(q.n):'Jugend')}</b><small class="pp ${!q||isMain(q,p)?'':e>=q.r-8?'nb':'bad'}">${p}</small>`:''}${rat&&x?`${e!==(q?.r??55)?`<em class="${e>=88?'t':e<75?'l':''}">${e}</em>`:''}${this.nt?this.pill(this.nt(g,i,x[0])):''}`:''}</span>`}).join('')}</div>`},
 // Je zwei Teams teilen sich ein Feld: oben gespiegelt, die Werte beider treffen sich in der Mitte
 duels(g,ids,rat){const nm=i=>{const s=rat&&this.str(g,i);return `<div class="val" style="--c:${pc(i)}"><b>${LOCAL||rat||ids.length>1||MU()<0?pn(i):'Dein Team'}</b>${s?`<span>Rating ${s.avg}</span><span>Chemie ${s.ch}</span><strong>${s.all}</strong>`:`<span>${g.n-this.need(g,i)} / ${g.n}</span>`}</div>`};
  const P=[];for(let k=0;k<ids.length;k+=2)P.push(ids.slice(k,k+2));
  return `<div class="duels">${P.map(([a,b])=>b==null?`<div class="duel one">${nm(a)}${this.pitch(g,a,rat)}</div>`:`<div class="duel">${this.pitch(g,a,rat,1)}<div class="mid">${nm(a)}${nm(b)}</div>${this.pitch(g,b,rat)}</div>`).join('')}</div>`},
 // Wo spielt er bei mir, und wie stark ist er dort?
 wo(g,i,k,p){const q=this.F(g,i)[k],e=this.er(g,p.id,q),d=p.r-e;return k<0?'':`<p class="woh ${d>4?'bad':d>1?'mid':''}">Bei ${LOCAL?esc(PT()[i].n):'dir'} auf <b>${q}</b> Stärke <strong>${e}</strong>${d>4?` statt ${p.r}, das ist nicht seine Position`:''}</p>`},
 view(g){if(g.ph==='form'){const row=tiles(i=>({hl:!!g.fo[i],sub:g.fo[i]?'bereit':'wählt …'})),i=LOCAL?g.fo.findIndex(f=>!f):MU();return `<div class="bdt"><b>Formation</b>${bar(g.c)}<span>${secs(g.c)}</span></div>${i<0||g.fo[i]?'<p class="hint">Warte, bis alle gewählt haben.</p>':`${LOCAL?`<p class="hint">${pn(i)} wählt</p>`:''}${G.draft.forms(g,i)}`}${row}`}
  const row=tiles(i=>({score:g.m[i]+' Mio',hl:g.hi?.[1]===i||g.ff===i&&g.ph==='force',sub:`${g.n-this.need(g,i)} / ${g.n} Spieler`,out:g.ph==='bid'&&g.out.includes(i),tag:g.ph==='bid'&&g.hi?.[1]===i?'Höchstgebot':''}));
  if(['bid','force','sold'].includes(g.ph)){const p=PLAYERS[g.card];markSeen('au',p.id);const h=g.hi,r=g.res;const show=LOCAL?null:Math.max(0,MU());
   const steps=i=>{const b=h?h[0]:g.sp,mx=this.max(g,i);const out=g.out.includes(i);const fk=this.free(g,i,g.pos,g.card),own=fk<0;
     if(own)return `<p class="hint">Position schon besetzt</p>`;if(out)return `<p class="hint">Ausgestiegen</p>`;if(h?.[1]===i)return `<p class="hint lead">Du führst mit ${h[0]} Mio</p>`;
     const o=h?MODE[g.bud].st.map(s=>[b+s,'+'+s]):[[b,'Start '+b],...MODE[g.bud].st.slice(1).map(s=>[b+s,'+'+s])];
     const ok=o.filter(x=>x[0]<=mx);if(!ok.length)return `<p class="hint">Maximal ${Math.max(0,mx)} Mio möglich</p>${btn('Aussteigen','pass',null,'dark',i)}`;
     return `${this.wo(g,i,fk,p)}<div class="bids">${ok.map(([v,t],k)=>`<button class="btn ${k?'line':'gold'}" data-a="bid" data-v="${v}" data-p="${i}">${t}</button>`).join('')}${btn('Raus','pass',null,'dark',i)}</div>`};
   return `<div class="auc"><div class="lot cut ${p.r>=90&&!p.l2?'star':''}" data-k="lot${p.id}"><div class="ph">${karte(p,'s',g.pos)}</div><div class="inf"><span class="pos">${g.pos} · ${POSN[g.pos]}</span><h2>${esc(p.n)}</h2><p>${flag(p.nat)} ${NAT[p.nat]}${p.l2?' · 2. Bundesliga':RANG(p)?` · <b class="rg ${p.ik?'ik':'he'}">${RANG(p)}</b>`:''}</p><p class="ps">${sideList(p).slice(0,4).map(([a,r],k)=>`<s class="${k?'':'h'}">${a} ${r}</s>`).join('')}</p><p class="tgs">${tags(p)}</p><p class="cl">${p.cl.slice(-4).map(c=>crest(CLUB[c])).join('')}</p></div>
     <div class="pr">${g.ph==='sold'?r[0]==='x'?`<small>Keiner will ihn</small><strong>Weg</strong><span>Später kommt ein neuer, etwas günstiger</span>`:`<small>${r[2]?'Geht an':'Verkauft an'}</small><strong style="color:${pc(r[0])}">${pn(r[0])}</strong><span>${r[3]!==g.card?`${r[2]===2?'Keine Antwort.':'Zu teuer.'} Stattdessen kommt ${r[3]<0?'ein Jugendspieler':esc(PLAYERS[r[3]].n)} für ${r[1]} Mio`:`für ${r[1]} Mio. €`}</span>`:g.ph==='force'?`<small>Angebot ${g.on} von 3 für ${pn(g.ff)}</small><strong>${g.sp} Mio</strong><span>${secs(g.c)} Sek.</span>${bar(g.c)}`:`<small>${h?`Höchstgebot: ${pn(h[1])}`:'Startpreis'}</small><strong>${h?h[0]:g.sp} Mio</strong><span>${secs(g.c)} Sek.</span>${bar(g.c)}`}</div></div>
    ${g.ph==='sold'&&g.nx&&r[2]===1?(q=>`<div class="nxt">${xk(q)}<span><small>Als Nächstes wäre gekommen</small><b>${esc(q.n)}</b></span><strong>${g.nx[1]} Mio</strong></div>`)(PLAYERS[g.nx[0]]):''}
    ${g.ph==='force'?LOCAL||MU()===g.ff?`<div class="offer" style="--c:${pc(g.ff)}"><p>${g.on<3?`Willst du ihn? ${g.on===1?'Du kannst noch zweimal ablehnen.':'Danach kommt das letzte Angebot.'}`:'Letztes Angebot. Er kommt in dein Team.'}</p>${this.wo(g,g.ff,this.free(g,g.ff,g.pos,g.card),p)}<div class="bids">${btn(g.on<3?`Ja, für ${g.sp} Mio`:`Nehmen für ${g.sp} Mio`,'take',g.on,'gold',g.ff)}${g.on<3?btn('Nein','no',g.on,'dark',g.ff):''}</div></div>`:`<p class="hint">${pn(g.ff)} überlegt …</p>`:''}
    ${g.ph==='bid'?LOCAL?`<div class="lb">${PT().map((q,i)=>`<div style="--c:${tc(q)}"><b>${esc(q.n)}</b>${steps(i)}</div>`).join('')}</div>`:MU()>=0?steps(MU()):'':''}</div>
    ${row}${this.duels(g,LOCAL?range(N()):[show])}`}
  if(g.ph==='show')return `${this.duels(g,range(N()),1)}<p class="hint">Rating + Chemie = Gesamt. Jeder Chemiepunkt macht seinen Spieler um 1 stärker.</p>${waitRev(g)}`;
  if(g.ph==='sim'){const [a,b,ev]=g.mt[g.mi],tc=i=>g.fo?`<small class="tc">${g.fo[i]} · ${this.fr(g,i).tac.n}</small>`:'';return `<div class="match cut"><div class="sb"><span style="--c:${pc(a)}">${jersey(pc(a),TP(a).num,TP(a).pat)}<b>${pn(a)}</b><small>Rating ${this.str(g,a).avg} · Chemie ${this.str(g,a).ch}</small>${tc(a)}</span><strong id="msc">0:0</strong><span style="--c:${pc(b)}">${jersey(pc(b),TP(b).num,TP(b).pat)}<b>${pn(b)}</b><small>Rating ${this.str(g,b).avg} · Chemie ${this.str(g,b).ch}</small>${tc(b)}</span></div>${g.m==='b'&&!bossK().s?vLp(bossK().lp,null,1):''}<div class="min"><b id="mmin">0’</b>${bar(g.c)}</div><div class="lv">${Live.side(g,0)}<div class="pfw"><canvas id="pf" data-keep data-k="pf"></canvas><div id="tor" data-keep data-k="tor" aria-live="polite"></div><p id="mtk">Gleich geht es los</p>${Live.panel()}</div>${Live.side(g,1)}</div>${g.hv&&g.hf?this.chl(g,[a,b]):''}<ul id="mev">${ev.map(e=>{const t=e[1]?b:a,x=[e[3]];return `<li class="hid ${e[1]?'r':''}" style="--c:${pc(t)}"><i>${(([q,x])=>x?q+'+'+x:q+1)(Sim.mins(e[0],g.mt[g.mi][4].map(l=>l.x),ev))}’</i> Tor: ${esc(x[0]>=0?PLAYERS[x[0]].n:'Jugendspieler')}${e[4]>=0?` <small>(${esc(short(PLAYERS[e[4]].n))})</small>`:''}${e[5]?` <small class="ch">${KIND[e[6]]?KIND[e[6]]+', ':''}${e[5]} % Chance</small>`:''}</li>`}).join('')}</ul></div>${BOSS()?btn('Überspringen','skip',null,'dark'):''}${this.table(g)}`}
  return `<h2 class="ct">Abschlusstabelle</h2>${this.table(g)}<div class="res">${g.old.map(([a,b,x,y])=>`<span>${pn(a)} <b>${x}:${y}</b> ${pn(b)}</span>`).join('')}</div>${BOSS()?`<div class="nextrow">${btn('Spiele wiederholen','again',null,'line',0)}<small>Gleiche Teams, die Punkte zählen dazu</small></div>`:''}${waitRev(g)}`},
 table(g){const o=range(N()).sort((a,b)=>{const x=g.tb[a],y=g.tb[b];return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]||this.str(g,b).f-this.str(g,a).f});return `<table class="tab"><thead><tr><th></th><th>Team</th><th>Tore</th><th>Diff.</th><th>Punkte</th></tr></thead><tbody>${o.map((i,k)=>`<tr style="--c:${pc(i)}"><td>${k+1}</td><td>${pn(i)}</td><td>${g.tb[i][2]}</td><td>${g.tb[i][1]>0?'+':''}${g.tb[i][1]}</td><td><b>${g.tb[i][0]}</b></td></tr>`).join('')}</tbody></table>`},
 // Halbzeit und Abpfiff ertönen genau dann, wenn die Uhr auf dem Feld steht
 frame(g){if(g.ph!=='sim'){this.pk=null;return}const ev=g.mt[g.mi][2],[ta,tb]=this.span(g),mm=ta+(tb-ta)*clamp(el(g.c)/(this.dur(g)-2200),0,1),[m,nz,sec]=Sim.mins(mm,g.mt[g.mi][4].map(l=>l.x),ev);Live.draw(g,mm);{const q=g.mi+'.'+(g.hf||0),z=mm>=tb;if(this.pk===q+'l'&&z)g.hv&&!g.hf||tb<100&&G[g.k].gleich?.(g)?snd.halb():snd.schluss();this.pk=q+(z?'z':'l')}const k=$('#mmin');if(!k)return;k.textContent=nz?`${m}+${nz}`:m+':'+String(sec).padStart(2,'0');k.classList.toggle('nz',!!nz);const on=ev.filter(e=>e[0]<=mm);$('#msc').textContent=on.filter(e=>!e[1]).length+':'+on.filter(e=>e[1]).length;document.querySelectorAll('#mev li').forEach((l,i)=>l.classList.toggle('hid',ev[i]?.[0]>mm));const bl=$('#bli');if(bl){const v=Math.max(0,bossK().lp-on.filter(e=>!e[1]).length*BTOR-bossSch(Live.n||[],mm)*BSCH);if(this.bv!==v||bl.style.getPropertyValue('--v')!==''+v/100){bl.style.setProperty('--v',v/100);bl.style.setProperty('--w',v/100);$('#blz').textContent=v+' %';if(v<this.bv){const p=bl.closest('.lpb');p.classList.remove('tr');void p.offsetWidth;p.classList.add('tr')}this.bv=v}}const key=g.mi+'.'+on.length;if(this.k!==key){if(on.length&&mm-on.at(-1)[0]<2)snd.goal();this.k=key}const X=Live.ev?Live.n.filter(x=>x.goal!=null||x.save||x.miss):[],vor=mm+(tb-ta)/(this.dur(g)-2200)*380,sh=X.filter(x=>x.m<=vor).length;if(sh>(this.sh??1e9))snd.schuss(.6);this.sh=sh;
  const S2=X.filter(x=>x.m<=mm&&x.goal==null),sv=S2.length;if(sv>(this.sv??1e9)){const x=S2.at(-1),gr=x.v>=.3;if(x.miss?.[0]==='P'){snd.pfosten();snd.raun(.8)}else if(x.save){snd.schuss(.3);gr?snd.parade(.75):snd.raun(.3)}else snd.raun(gr?.8:.34)}this.sv=sv;const ab=Live.ev&&Live.n?.filter(x=>x.m<=mm&&x.t==='abs').length;if(ab>(this.ab??1e9))snd.pfiff?.();this.ab=ab}};

// ===== Wo ist das? =====
const km=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(Math.min(1,x))))};
G.wo={rot:g=>g.i,name:'Wo ist das?',tag:'Pin auf die Weltkarte setzen',
 rules:['Setze deinen Pin auf der Karte dorthin, wo der gesuchte Ort liegt.','Ihr tippt gleichzeitig und seht die anderen Pins erst am Ende.','Wer am nächsten dran ist, bekommt die meisten Punkte.'],
 opts:[['n','Orte',[[6,'6 kurz'],[10,'10'],[18,'18 lang']],1]],
 start(g,o){g.d=o.d;g.q=woSet(o.n,o.d);g.i=0;this.go(g)},
 go(g){g.in={};g.pins=null;g.t=mk(LOCAL?150000:40000);g.ph='q';secret.w={}},
 act(g,p,t,v){if(t!=='pin'||g.ph!=='q'||g.in[p]||!Array.isArray(v)||!isFinite(v[0]+v[1]))return false;secret.w[p]=[+(+v[0]).toFixed(2),+(+v[1]).toFixed(2)];g.in[p]=1;fx(g,'pop');if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const w=WOD(g.q[g.i]),z=[w.lo,w.la];g.pins=PT().map((_,i)=>secret.w[i]||null);g.km=g.pins.map(p=>p?km(p,z):null);g.add=g.km.map(k=>k==null?0:N()-g.km.filter(x=>x!=null&&x<k).length);g.add.forEach((a,i)=>g.sc[i]+=a);g.ph='rev';g.r=mk(14000);fx(g,'ok')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||!p.on))){this.rev(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const w=WOD(g.q[g.i]);markSeen('w',w.id);const rev=g.ph==='rev';const ph=w.b&&photo(w.b);
  const row=tiles(i=>({score:g.sc[i],hl:rev?g.add[i]===N():!!g.in[i],sub:rev?(g.km[i]==null?'kein Pin':`+${g.add[i]} · ${g.km[i].toLocaleString('de-DE')} km`):g.in[i]?'fertig':'überlegt …'}));
  const map=(i)=>`<div class="wo"><div class="wq">${ph?`<img src="${ph}" alt="">`:`<div class="noimg">${icon('wo')}</div>`}<div><h2>${esc(rev?w.o:w.f)}</h2>${rev?`<p>${esc(w.f)}</p>${ph?`<p class="credit">${esc(PHOTO[w.b].c)}</p>`:''}`:`<p>${secs(g.t)} Sekunden</p>${bar(g.t)}`}</div></div>
   <div class="map cut" data-k="map"><canvas id="map" data-keep data-k="mapc"></canvas><div class="zoom"><button data-u="zin" aria-label="Hineinzoomen">+</button><button data-u="zout" aria-label="Herauszoomen">−</button></div>
   ${!rev&&i>=0?g.in[i]?'<span class="done">Pin gesetzt. Warte auf die anderen.</span>':`<button class="btn gold pinb" data-u="pin" data-p="${i}" ${UI.pin?'':'disabled'}>${UI.pin?'Pin bestätigen':'Tippe auf die Karte'}</button>`:''}</div></div>`;
  if(rev)return map(-1)+waitRev(g)+row;
  return secretFor(g,'w'+g.i,map)+row},
 frame(g){GeoMap.frame(g)}};
