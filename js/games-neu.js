// ===== Neue Partyspiele: Die Bombe, Ich kann mehr, Flaggen-Elf, Bluffer, Kopf an Kopf, Schätz mal =====
Object.assign(ICON,{
 bombe:'<circle cx="14" cy="19" r="10"/><path class="s" d="M20 11l3-4c2-2 4 0 6-2"/><path class="f" d="M9 15a6 6 0 0 1 5-3v2.500a4 4 0 0 0-3 2z"/>',
 gebot:'<path d="M5 29V19h6v10zM13 29V12h6v17zM21 29V5h6v24z"/><path class="s" d="M4 13l8-8M7 4.500h5.500V10"/>',
 flaggen:'<path class="s" d="M6 30V3"/><path d="M8 4h20l-5 6.500 5 6.500H8z"/><circle class="f" cx="14" cy="10.500" r="3"/>',
 bluff:'<path d="M5 3h13v19H5z"/><path d="M15 8l12 3-5 18-12-3z" opacity=".65"/><path class="f" d="M11.500 8c3 3 4 4 2 6h-4c-2-2-1-3 2-6z"/>',
 duell:'<path d="M3 6h11v20H3zM18 6h11v20H18z" opacity=".55"/><path class="s" d="M16 2v28M6.500 18l2-3 2 3M21.500 14l2 3 2-3"/>',
 schaetz:'<path class="s" d="M3 22h26M6 22v-5M11 22v-3M16 22v-5M21 22v-3M26 22v-5"/><path d="M16 14l-5-8h10z"/>'});
// --- Kategorien: Jede ist mit dem Datenstand von FC 27 vollständig, deshalb kann die App gerecht prüfen ---
// n Land, c aktueller Kader, b Anfangsbuchstabe, l Liga, x Land in Liga, p Position in Liga
const T5=['de','en','es','it','fr'],LIN={de:'der Bundesliga',en:'der Premier League',es:'La Liga',it:'der Serie A',fr:'der Ligue 1'},PSN={TW:'Torhüter',ZIV:'Innenverteidiger',ST:'Stürmer'};
const akt=p=>!!p.lg&&!p.w&&T5.includes(p.lg);
const nachn=p=>{const w=norm(p.n).split(' ');return w.length>1?w.slice(1):w};
const katOk=(k,p)=>{const [a,v,z]=k.split(':');return a==='n'?(p.nats?p.nats.includes(v):p.nat===v):a==='c'?akt(p)&&p.cl.at(-1)===v:a==='b'?nachn(p).some(w=>w[0]===v.toLowerCase()):a==='l'?akt(p)&&p.lg===v:a==='x'?akt(p)&&p.nat===v&&p.lg===z:akt(p)&&p.pos[0]===v&&p.lg===z};
const katT=k=>{const [a,v,z]=k.split(':');return a==='n'?[`Spieler aus ${NAT[v]}`,'Egal welcher Verein. Auch wer aufgehört hat oder nicht mehr im Nationalteam spielt, zählt']:a==='c'?[`Kader: ${CLUB[v]}`,'Wer heute dort spielt']:a==='b'?[`Nachname mit ${v}`,'Jeder Fußballer zählt']:a==='l'?[`Spieler in ${LIN[v]}`,'Wer heute dort spielt']:a==='x'?[`Aus ${NAT[v]}, in ${LIN[z]}`,'Wer heute dort spielt']:[`${PSN[v]} in ${LIN[z]}`,'Wer heute dort spielt']};
let KPO=null;
function katPool(){if(KPO)return KPO;const pl=KARTE.filter(p=>!p.ev&&akt(p)),z={},ve={};for(const p of pl){(ve[p.cl.at(-1)]??=[]).push(p.r);if(p.r>=72){z['x:'+p.nat+':'+p.lg]=(z['x:'+p.nat+':'+p.lg]||0)+1}}
 const vs=Object.entries(ve).filter(([,l])=>l.length>17).map(([c,l])=>[c,l.sort((a,b)=>b-a).slice(0,11).reduce((a,b)=>a+b,0)/11]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),bl=vs.filter(c=>LIGA[c]==='de'||pl.find(p=>p.cl.at(-1)===c).lg==='de');
 const n=s=>s.split(' ').map(x=>'n:'+x),b=s=>[...s].map(x=>'b:'+x),c=l=>l.map(x=>'c:'+x),x=Object.keys(z).filter(k=>z[k]>=10&&!/^x:(de:de|gb-eng:en|es:es|it:it|fr:fr)$/.test(k)),p=Object.keys(PSN).flatMap(a=>T5.map(l=>`p:${a}:${l}`));
 const L1=[...n('de fr es br gb-eng ar it nl pt'),...b('BMSKRLGH'),...T5.map(l=>'l:'+l),...c([...new Set([...vs.slice(0,10),...bl.slice(0,5)])])],L2=[...n('be hr dk ch at tr uy pl sn no us'),...b('ADCFPTW'),...c([...new Set([...vs.slice(10,26),...bl.slice(5)])]),...p.filter(k=>/:de$|:en$/.test(k))],L3=[...n('ma ci ng jp se rs cm gh co kr'),...b('ENJVZ'),...c(vs.slice(26,55)),...x,...p];
 const d=a=>[...new Set(a)];return KPO=[L1,d([...L2,...L1.filter((_,i)=>i%3===0)]),d([...L3,...L2.filter((_,i)=>i%3===0)]),d([...L3,...c(vs.slice(55))])]}
// Art der Kategorie in einer Runde mischen
function katSet(n,d){const l=draw('kt',katPool()[d-1],60),o=[],z={};for(const k of l){if(o.length>=n)break;const a=k[0];if((z[a]||0)>=Math.ceil(n/3))continue;z[a]=(z[a]||0)+1;o.push(k)}for(const k of l)if(o.length<n&&!o.includes(k))o.push(k);return o}
// Alle bekannten Spieler: die der Minispiele und dazu jede Karte. Nur die Karten wissen, wer heute wo spielt
let NIX=null;
const engN=s=>flat(norm(s)).replace(/ /g,'').replace(/(.)\1+/g,'$1');   // ohne Lücken und doppelte Buchstaben, für Tippfehler
const nix=()=>{if(NIX)return NIX;const m=new Map(),L=[],add=(k,p,a)=>{k=flat(norm(k));if(!k)return;const o=m.get(k);o?o.includes(p)||o.push(p):m.set(k,[p]);const e=engN(k);if(e.length>3)a.add(e)};
 const alle=[...PLAYERS,...KARTE.filter(p=>!p.ev&&!p.w)],da=new Set(alle.map(p=>p&&engN(p.n)));
 for(const k in KENNER)for(const n of KENNER[k].split(','))if(!da.has(engN(n)))alle.push({n,nat:k,r:75,pos:[],cl:[]});
 for(const p of alle){if(!p)continue;const w=p.n.split(' '),a=new Set();add(p.n,p,a);
  if(w.length>1){add(w.at(-1),p,a);add(w.slice(1).join(' '),p,a);add(w.at(-1)+' '+w[0],p,a);if(w.length>2)add(w[0]+' '+w.at(-1),p,a);if(['br','pt','es'].includes(p.nat))add(w[0],p,a)}
  (p.al?.length?p.al:byName[p.n]?.al)?.forEach(x=>add(x,p,a));L.push([p,[...a]])}
 return NIX={m,L}};
const bekN=p=>p.r>=74||!!VBY[p.id];
// Nächste Namen trotz Tippfehler, nur unter Spielern, für die ok gilt
function nahN(txt,ok){const t=engN(txt);if(t.length<4)return[];let be=9,c=[];for(const [p,a] of nix().L){if(!ok(p))continue;for(const q of a){const e=lev(t,q);if(e<=tol(Math.min(t.length,q.length))&&e<=be){if(e<be){be=e;c=[]}c.push(p)}}}return c}
// Liefert den passenden, noch freien Spieler. dup: gibt es, wurde aber schon genannt. da: bekannt, passt nur nicht
function katFind(k,txt,used){const t=flat(norm(txt));if(t.length<2)return{};const sch=new Set(used.map(x=>flat(norm(x)))),by=(a,b)=>(b.r||0)-(a.r||0),all=nix().m.get(t)||[];let c=all.filter(p=>katOk(k,p)).sort(by);
 // Wer einen bekannten Spieler richtig schreibt, meint ihn auch: Mané wird nicht zu Kane
 if(!c.length&&!all.some(bekN))c=nahN(txt,p=>katOk(k,p)).sort(by);
 const f=c.find(p=>!sch.has(flat(norm(p.n))));if(f)return{p:f};if(c.length)return{dup:1};
 const v=k.split(':')[1],war=p=>k[0]==='c'&&p.cl?.includes(v)?1:0,d=(all.length?[...all]:nahN(txt,bekN)).sort((a,b)=>war(b)-war(a)||!!b.lg-!!a.lg||by(a,b))[0];return{da:d?katWo(k,d):0}}
// Warum ein bekannter Spieler nicht passt
function katWo(k,p){if(!/^[clxp]/.test(k))return p.n;const h=p.lg?p:KARTE.find(x=>!x.ev&&!x.w&&x.lg&&x.n===p.n),v=h&&CLUB[h.cl.at(-1)];return p.n+(v?'|'+v:'|')}
const katBsp=(k,used,n=6)=>{const s=new Set(used.map(x=>norm(x))),o=[];for(const p of [...KSO()].filter(p=>!p.ev&&!p.w&&katOk(k,p))){const q=norm(p.n);if(s.has(q))continue;s.add(q);o.push(p);if(o.length>=n)break}return o};
const katKopf=k=>{const [a,b]=katT(k),t=k[0],v=k.split(':');return `<div class="ktk">${t==='n'||t==='x'?flag(v[1]):t==='c'?crest(CLUB[v[1]]):''}<div><h2>${a}</h2><p>${b}</p></div></div>`};
const katEin=(g,p,ph)=>`<form data-f="say" data-p="${p}" data-k="kn${g.nr}"><input id="kn${g.nr}" name="antwort" class="auto" maxlength="40" placeholder="${ph}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="btn gold">Nennen</button></form>`;
const katNein=s=>{const [n,v]=s.split('|');return `<b class="no">${esc(n)}</b> ${v?`passt nicht, heute bei: ${esc(v)}`:v===''?'spielt heute in keiner unserer Ligen':'passt hier nicht'}`};
const katLast=l=>l?`<p class="say" style="--c:${pc(l[0])}">${l[2]===1?`<b class="ok">Passt:</b> ${esc(l[1])}`:l[2]===2?`${esc(l[1])} war schon`:l[2]===3?katNein(l[1]):`<b class="no">${esc(l[1])}</b> kennt die App nicht`}</p>`:'';
const katRest=(k,u)=>`<div class="kbs"><h3>Diese hätten auch gepasst</h3><div>${katBsp(k,u).map(p=>`<span>${face(p,'sm')}${esc(p.n)}</span>`).join('')}</div></div>`;

// ===== Die Bombe =====
G.bombe={rot:g=>Math.floor((g.tc||0)/N()),name:'Die Bombe',tag:'Namen nennen, weitergeben, nicht hochgehen',
 rules:['Wer die Bombe hat, nennt einen passenden Spieler. Dann geht sie weiter.','Falsche und doppelte Namen zählen nicht, die Bombe bleibt bei dir.','Jede Bombe brennt anders lang, mal nur ein paar Sekunden, mal fast eine Minute. Ist die Lunte abgebrannt, glüht sie rot. Dann kann sie sofort hochgehen oder noch eine Weile halten. Wen es trifft, der geht leer aus, alle anderen bekommen 2 Punkte.'],
 opts:[['n','Runden',[[5,'5 kurz'],[8,'8'],[12,'12 lang']],1]],
 start(g,o){g.d=o.d;g.q=katSet(o.n,o.d);g.i=0;g.nr=0;g.turn=startP(g,firstP('bombe'));this.go(g)},
 go(g){g.u=[];g.last=null;g.ph='vor';g.c=mk(4500)},
 act(g,p,t,v){if(t!=='say'||g.ph!=='q'||p!==g.turn)return false;const s=String(v||'').trim().slice(0,40);if(!s)return false;const k=g.q[g.i],r=katFind(k,s,g.u);g.nr++;
  if(r.p){g.u=[r.p.n,...g.u].slice(0,60);g.last=[p,r.p.n,1];fx(g,'ok');g.turn=nextP(g.turn,i=>PT()[i].on||LOCAL);const z=3000+rnd(3000);if(left(g.c)<z){g.c=mk(z);g.ro=1e9}}
  else{g.last=[p,r.da||s,r.dup?2:r.da?3:0];fx(g,'no')}},
 tick(g){if(!due(g.c))return false;if(g.ph==='vor'){g.ph='q';this.zuend(g);fx(g,'pop');return true}
  if(g.ph==='q'){g.sc.forEach((_,i)=>i!==g.turn&&(g.sc[i]+=2));g.ph='rev';g.c=null;g.r=mk(9000);fx(g,'bumm');return true}return false},
 // Brenndauer: kurz, mittel oder lang, nie vorhersehbar. ro = so lange vor dem Knall wird sie rot, ebenfalls jedes Mal anders
 zuend(g){const w=Math.random(),[a,b]=w<.28?[8,7]:w<.72?[15,13]:[28,20],d=(a+Math.random()*b+Math.max(0,N()-2)*2)*1000;g.c=mk(Math.round(d));g.ro=Math.round(Math.min(d*.5,3000+Math.random()*9000))},
 // 0 = gerade angezündet, 1 = Lunte ab, rot. Wird nie wieder weniger, auch nicht nach dem Weitergeben
 hitze:g=>left(g.c)<=g.ro?1:clamp(el(g.c)/(g.c.d-g.ro),0,.999),
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);g.turn=neuP(g,g.turn);this.go(g)},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const k=g.q[g.i];markSeen('kt',k);const rev=g.ph==='rev',my=g.ph==='q'&&(LOCAL||MU()===g.turn);
  return `${katKopf(k)}<i class="bmr ${g.ph}" id="bmr" data-keep data-k="bmr${g.i}${rev}"></i><div class="bmb ${g.ph}" id="bmb">${rev?`<span class="knl">${range(14).map(i=>`<i style="--a:${i*25.7}deg;--w:${90+i*37%70}px"></i>`).join('')}</span>`:''}<svg data-keep data-k="bm${g.i}${g.ph}" viewBox="0 0 120 120" aria-hidden="true"><path class="ls" d="M74 34c6-16 18-6 26-20" /><path d="M62 30l12-5 7 13-12 6z" fill="#4b4336"/><circle cx="54" cy="70" r="40" fill="#15130f" stroke="#d4af37" stroke-width="3"/><circle class="gl" cx="54" cy="70" r="40"/><path d="M28 56c4-11 12-17 22-18" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/><g class="sf"><path class="st" d="M0-14l3 7 7-3-3 7 7 3-7 3 3 7-7-3-3 7-3-7-7 3 3-7-7-3 7-3-3-7 7 3z"/></g></svg><h2 style="color:${pc(g.turn)}">${g.ph==='vor'?`${pn(g.turn)} fängt an`:rev?`${pn(g.turn)} fliegt raus`:pn(g.turn)}</h2></div>
  ${katLast(g.last)}${my?`<div class="answer" style="--c:${pc(g.turn)}">${katEin(g,g.turn,'Wer fällt dir ein?')}</div>`:''}${g.u.length?`<div class="kus">${g.u.slice(0,rev?40:10).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${rev?katRest(k,g.u)+waitRev(g):''}
  ${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i,out:rev&&g.turn===i,win:rev&&g.turn!==i}))}`},
 // Zünder: Jeder Schlag ist Ticken und Zucken zugleich. Erst immer schneller, rot dann gleichbleibend hektisch bis zum Knall
 frame(g){if(g.ph!=='q'){this.v=null;return}const b=$('#bmb'),n=performance.now();if(!b)return;const h=this.hitze(g),rot=h===1;
  if(this.v?.i!==g.i)this.v={i:g.i,t:n,p:.99};const v=this.v,q=Math.floor(v.p);v.p+=Math.min(.25,(n-v.t)/1000)*(rot?5:1.1+2.3*h*h);v.t=n;if(Math.floor(v.p)>q)snd.zeit(h,Math.floor(v.p)%2);
  const s=Math.exp(-(v.p%1)*3.2),ru=this.ru??=matchMedia('(prefers-reduced-motion:reduce)').matches,z=ru?0:rot?4:h*h*1.6,w=()=>(Math.random()*2-1)*z,V=b.querySelector('svg'),l=V.querySelector('.ls'),f=V.querySelector('.sf');
  V.style.transform=`translate(${w().toFixed(1)}px,${w().toFixed(1)}px) scale(${(1+(ru?0:s*(.035+.065*h))+(rot?.05:0)).toFixed(3)})`;
  const L=this.L||=l.getTotalLength(),x=Math.max(.001,L*(1-h)),P=l.getPointAtLength(x);l.style.strokeDasharray=x+' '+L*2;f.setAttribute('transform',`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)}) scale(${(rot?1.25:.85)+(ru?0:Math.random()*.35)}) rotate(${ru?0:rnd(90)})`);
  V.querySelector('.gl').style.opacity=rot?.55+.45*s:h*h*.28;$('#bmr').style.opacity=rot?.4+.6*s:0;b.classList.toggle('rot',rot)}};

// ===== Ich kann mehr =====
G.gebot={rot:g=>Math.floor((g.tc||0)/N()),name:'Ich kann mehr',tag:'Überbieten, dann liefern',
 rules:['Zu einem Thema bietet ihr reihum, wie viele Spieler ihr nennen könnt. Wer nicht mitgeht, steigt aus.','Der Letzte muss liefern, und zwar gegen die Uhr.','Geschafft bringt 3 Punkte und ab 8 Namen noch 1 dazu. Gescheitert: 2 Punkte für alle anderen.'],
 opts:[['n','Runden',[[4,'4 kurz'],[6,'6'],[10,'10 lang']],1]],
 start(g,o){g.d=o.d;g.q=katSet(o.n,o.d);g.i=0;g.nr=0;g.an=firstP('gebot');this.go(g)},
 go(g){g.u=[];g.last=null;g.b0=0;g.bp=-1;g.ra=PT().map(()=>0);g.turn=g.an;g.ph='bid';g.c=mk(25000)},
 act(g,p,t,v){if(p!==g.turn)return false;
  if(g.ph==='bid'){if(t==='mehr'){v=+v;if(!(v>g.b0&&v<=Math.max(15,g.b0+1)&&v<=20&&v===Math.floor(v)))return false;g.b0=v;g.bp=p;fx(g,'bid');if(v>=20)return this.los(g);return this.wei(g)}
   if(t==='raus'&&g.bp>=0){g.ra[p]=1;fx(g,'tick');return this.wei(g)}return false}
  if(g.ph!=='q'||t!=='say')return false;const s=String(v||'').trim().slice(0,40);if(!s)return false;const r=katFind(g.q[g.i],s,g.u);g.nr++;
  if(r.p){g.u=[r.p.n,...g.u];g.last=[p,r.p.n,1];fx(g,'ok');if(g.u.length>=g.b0)this.end(g,1)}else{g.last=[p,r.da||s,r.dup?2:r.da?3:0];fx(g,'no')}},
 wei(g){const f=range(N()).filter(i=>!g.ra[i]&&i!==g.bp);if(!f.length)return this.los(g);g.turn=nextP(g.turn,i=>!g.ra[i]&&i!==g.bp);g.c=mk(20000)},
 los(g){g.turn=g.bp;g.ph='q';g.c=mk(12000+g.b0*(g.d>2?7000:8000));fx(g,'whistle')},
 end(g,ok){g.ok=ok;if(ok)g.sc[g.bp]+=3+(g.b0>=8?1:0);else g.sc.forEach((_,i)=>i!==g.bp&&(g.sc[i]+=2));g.ph='rev';g.c=null;g.r=mk(10000);fx(g,ok?'titel2':'no')},
 tick(g){if(!due(g.c))return false;if(g.ph==='bid'){if(g.bp<0){g.b0=3;g.bp=g.turn}else g.ra[g.turn]=1;this.wei(g);return true}if(g.ph==='q'){this.end(g,0);return true}return false},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);g.an=(g.an+1)%N();this.go(g)},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const k=g.q[g.i];markSeen('kt',k);const my=LOCAL||MU()===g.turn,rev=g.ph==='rev',ab=g.b0?g.b0+1:3;
  const mitte=g.ph==='bid'?`<div class="gbz"><strong data-k="g${g.b0}">${g.b0||'?'}</strong><p>${g.bp<0?`<b style="color:${pc(g.turn)}">${pn(g.turn)}</b> macht das erste Gebot ${secs(g.c)}`:`<b style="color:${pc(g.bp)}">${pn(g.bp)}</b> kann ${g.b0}. <b style="color:${pc(g.turn)}">${pn(g.turn)}</b>, gehst du mit? ${secs(g.c)}`}</p></div>${my?`<div class="gbb">${[ab,ab+1,ab+2,ab+4].filter(x=>x<=15||x===ab).map(x=>btn(`Ich kann ${x}`,'mehr',x,'gold',g.turn)).join('')}${g.bp<0?'':btn('Ich bin raus','raus',null,'dark',g.turn)}</div>`:''}`:
   `<div class="gbz ${rev?g.ok?'gut':'nix':''}"><strong>${g.u.length}<small>/${g.b0}</small></strong><p>${rev?g.ok?`<b style="color:${pc(g.bp)}">${pn(g.bp)}</b> hat geliefert: +${3+(g.b0>=8?1:0)}`:`<b style="color:${pc(g.bp)}">${pn(g.bp)}</b> hat zu hoch gepokert. Alle anderen: +2`:`<b style="color:${pc(g.bp)}">${pn(g.bp)}</b> muss liefern ${secs(g.c)}`}</p>${rev?'':bar(g.c)}</div>${katLast(rev?null:g.last)}${!rev&&my?`<div class="answer" style="--c:${pc(g.turn)}">${katEin(g,g.turn,'Wer fällt dir ein?')}</div>`:''}${g.u.length?`<div class="kus">${g.u.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${rev?katRest(k,g.u)+waitRev(g):''}`;
  return `${katKopf(k)}${mitte}${tiles(i=>({score:g.sc[i],hl:!rev&&g.turn===i,out:g.ph==='bid'&&!!g.ra[i],tag:g.ph==='bid'&&g.bp===i?g.b0+'':''}))}`}};

// ===== Flaggen-Elf =====
const FES=[['ST',50,14],['LF',17,22],['RF',83,22],['ZM',27,45],['ZDM',50,53],['ZM',73,45],['LV',12,71],['ZIV',37,77],['ZIV',63,77],['RV',88,71],['TW',50,93]];
let FEP=null;
const feVer=()=>FEP??=(()=>{const c={};for(const p of KARTE)if(!p.ev&&akt(p))(c[p.cl.at(-1)]??=[]).push(p);return Object.entries(c).filter(([,l])=>l.length>17).map(([k,l])=>[k,l.sort((a,b)=>b.r-a.r).slice(0,11).reduce((a,p)=>a+p.r,0)/11+(l[0].lg==='de'?3:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])})();
// Stärkste Elf des Kaders, jeder auf seiner Position
function feElf(c){const l=KARTE.filter(p=>!p.ev&&akt(p)&&p.cl.at(-1)===c).sort((a,b)=>b.r-a.r||a.id-b.id),u=new Set(),o=Array(11),nah={LF:['LM','LF'],RF:['RM','RF'],ZM:['ZM','ZOM','ZDM'],ZDM:['ZDM','ZM'],LV:['LV','LAV'],RV:['RV','RAV'],ST:['ST','MS'],ZIV:['ZIV'],TW:['TW']};
 for(const s of [0,1,2])FES.forEach(([ps],i)=>{if(o[i])return;const p=l.find(p=>!u.has(p)&&(s===0?p.pos[0]===ps:s===1?p.pos.some(x=>x===ps||nah[ps]?.includes(x)):(ps==='TW')===(p.pos[0]==='TW')));if(p){u.add(p);o[i]=p}});return o}
// Reihenfolge der Auflösung: erst die Unbekannteren, der Star zuletzt
const feOrd=e=>range(11).sort((a,b)=>frOf(byName[e[b].n])-frOf(byName[e[a].n])||e[a].r-e[b].r),FEM=g=>[4200,5000,5800,6400][g.d-1];
G.flaggen={name:'Flaggen-Elf',tag:'Welcher Verein steht hier auf dem Platz?',
 rules:['Ihr seht die stärkste Elf eines Vereins, aber nur die Flaggen.','Nach und nach kommen Namen dazu, die Stars zuletzt. Je früher du buzzerst, desto mehr Punkte: von 6 runter bis 1.','Falsch kostet 1 Punkt, und du bist für diese Elf raus.'],
 opts:[['n','Vereine',[[5,'5 kurz'],[8,'8'],[14,'14 lang']],1]],
 start(g,o){g.d=o.d;const v=feVer();g.q=draw('fe',v.slice(...[[0,26],[0,50],[10,80],[20,200]][o.d-1]),o.n);g.i=0;this.go(g)},
 go(g){g.att=[];openBuzz(g);g.t=mk(FEM(g)*11+12000);g.ph='q'},
 shown:g=>clamp(Math.floor(el(g.t)/FEM(g)),0,10),worth(g){return[Math.max(1,6-Math.ceil(this.shown(g)/2)),1]},
 alts:g=>ca(g.q[g.i]),act:()=>false,reveal(g){g.b=null;pauseC(g.t);g.ph='rev';g.r=mk(9000)},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.t)&&!candT){this.reveal(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const c=g.q[g.i];markSeen('fe',c);const e=feElf(c),o=feOrd(e),rev=g.ph==='rev',w=g.att.find(a=>a[2]);
  return `${rev?`<div class="ktk">${crest(CLUB[c])}<div><h2>${CLUB[c]}</h2><p>${w?`${pn(w[0])} hatte es`:'Das wusste keiner'}</p></div></div>`:'<div class="ktk"><div><h2>Welcher Verein ist das?</h2><p class="worth">Jetzt wert: <b id="kw"></b></p></div></div>'}
  <div class="fep" id="fep"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 2h96v96H2zM2 50h96M28 98V84h44v14M28 2v14h44V2"/></svg><i></i>${e.map((p,i)=>`<span data-n="${o.indexOf(i)}" class="${rev?'':'zu'}" style="left:${FES[i][1]}%;top:${FES[i][2]}%">${flag(p.nat)}<b>${esc(p.n.split(' ').at(-1))}</b></span>`).join('')}</div>${attempts(g)}${buzzer(g)}${waitRev(g)}
  ${tiles(i=>({score:g.sc[i],hl:g.b?.w===i,win:w&&w[0]===i,out:g.b?.out.includes(i),tag:g.b?.w===i?'dran':''}))}`},
 frame(g){if(g.ph!=='q')return;const n=this.shown(g);document.querySelectorAll('#fep span').forEach(s=>s.classList.toggle('zu',+s.dataset.n>=n));const k=$('#kw');if(k){const p=this.worth(g)[0];k.textContent=p+(p===1?' Punkt':' Punkte')}}};

// --- Fakten mit Zahlen für Bluffer, Kopf an Kopf und Schätz mal. Stand Januar 2027 ---
const ligaSu=(v,k)=>v.st.length&&v.st.every(s=>s[k]!=null)?v.st.reduce((a,s)=>a+s[k],0):null;
const FAK={cap:{f:n=>`Wie viele Länderspiele hat ${n}?`,w:'Länderspiele',d:'mehr Länderspiele',v:v=>v.cap>9?v.cap:null,s:.3},
 lt:{f:n=>`Wie viele Länderspieltore hat ${n}?`,w:'Länderspieltore',d:'mehr Länderspieltore',v:v=>v.go>4?v.go:null,s:.4},
 to:{f:n=>`Wie viele Ligatore hat ${n} in der Karriere?`,w:'Ligatore',d:'mehr Ligatore in der Karriere',v:v=>{const t=ligaSu(v,'t');return t>19?t:null},s:.35},
 sp:{f:n=>`Wie viele Ligaspiele hat ${n} in der Karriere?`,w:'Ligaspiele',d:'mehr Ligaspiele in der Karriere',v:v=>{const t=ligaSu(v,'sp');return t>49?t:null},s:.25},
 gr:{f:n=>`Wie groß ist ${n} in Zentimetern?`,w:'cm',d:'größer',v:v=>v.h>150?v.h:null,s:0},
 ja:{f:n=>`In welchem Jahr wurde ${n} geboren?`,w:'',d:'älter',v:v=>v.by>1920?v.by:null,s:0}};
const fakV=q=>FAK[q[0]].v(VBY[q[1]]),fakW=(k,x)=>k==='ja'?''+x:x.toLocaleString('de-DE')+(FAK[k].w?' '+FAK[k].w:''),fakPool=d=>VI.filter(v=>jung(v,d)&&v.fr<[.06,.14,.28,.5][d-1]&&!v.p.l2);
function fakSet(n,d,ks){const o=[],z=new Set();for(const id of draw('fa',fakPool(d).map(v=>v.p.id),n*6)){const l=shuffle(ks).filter(k=>FAK[k].v(VBY[id])!=null).sort((a,b)=>o.filter(x=>x[0]===a).length-o.filter(x=>x[0]===b).length);if(!l.length||z.has(id))continue;z.add(id);o.push([l[0],id]);if(o.length>=n)break}return o}
const fakKarte=(q,t='')=>{const p=PLAYERS[q[1]];return `<div class="fka">${face(p)}<div>${t}<h2>${esc(FAK[q[0]].f(p.n))}</h2></div></div>`};
const zahlForm=(g,p,ph,f='ans')=>`<form class="big zf" data-f="${f}" data-p="${p}" data-k="z${g.i}.${p}"><input id="z${g.i}-${p}" class="auto" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="${ph}" autocomplete="off" enterkeyhint="send"><button class="btn gold">${f==='luege'?'So sagen':'Abgeben'}</button></form>`;
const zahlOk=v=>{const s=String(v??'').trim();return /^\d{1,4}$/.test(s)?+s:null};

// ===== Schätz mal =====
G.schaetz={rot:g=>g.i,name:'Schätz mal',tag:'Wer liegt am nächsten dran?',
 rules:['Alle schätzen geheim dieselbe Zahl.','Wer am nächsten dran ist, bekommt 3 Punkte, der Zweite 1.','Genau getroffen bringt 5.'],
 opts:[['n','Fragen',[[6,'6 kurz'],[10,'10'],[16,'16 lang']],1]],
 start(g,o){g.d=o.d;g.q=fakSet(o.n,o.d,Object.keys(FAK));g.i=0;this.go(g)},
 go(g){g.in={};g.ans=null;g.t=mk(LOCAL?180000:30000);g.ph='q';secret.s={}},
 act(g,p,t,v){if(t!=='ans'||g.ph!=='q'||g.in[p])return false;const z=zahlOk(v);if(z==null)return false;secret.s[p]=z;g.in[p]=1;fx(g,'pop');if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const w=fakV(g.q[g.i]);g.ans=PT().map((_,i)=>secret.s[i]??null);const ab=g.ans.map(x=>x==null?1e9:Math.abs(x-w)),s=[...new Set(ab)].sort((a,b)=>a-b);g.pk=ab.map(a=>a===1e9?0:a===0?5:a===s[0]?3:N()>2&&a===s[1]?1:0);g.pk.forEach((x,i)=>g.sc[i]+=x);g.ph='rev';g.r=mk(9000);fx(g,g.pk.includes(5)?'titel2':'ok')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||!p.on))){this.rev(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const q=g.q[g.i];markSeen('fa',q[1]);const row=tiles(i=>({score:g.sc[i],hl:g.ph==='q'?!!g.in[i]:g.pk[i]>0,tag:g.ph==='q'&&g.in[i]?'fertig':''}));
  if(g.ph==='rev'){const w=fakV(q),l=g.ans.filter(x=>x!=null),sp=Math.max(4,...l.map(x=>Math.abs(x-w)))*1.15,o=range(N()).filter(i=>g.ans[i]!=null).sort((a,b)=>Math.abs(g.ans[a]-w)-Math.abs(g.ans[b]-w));
   return `${fakKarte(q)}<div class="zst"><strong>${fakW(q[0],w)}</strong><div class="zsl"><i></i>${o.map(i=>`<u style="left:${50+(g.ans[i]-w)/sp*46}%;--c:${pc(i)}"></u>`).join('')}</div><ol>${o.map(i=>`<li style="--c:${pc(i)}"><b>${pn(i)}</b><span>${g.ans[i]}</span><small>${g.ans[i]===w?'genau':(g.ans[i]>w?'+':'−')+Math.abs(g.ans[i]-w)}</small><em>${g.pk[i]?'+'+g.pk[i]:''}</em></li>`).join('')}</ol></div>${waitRev(g)}${row}`}
  return secretFor(g,'z'+g.i+'.'+g.t.i%1e6,i=>`${fakKarte(q)}<div class="gbz">${bar(g.t)}</div>${i<0?'':g.in[i]?'<div class="done">Abgegeben. Warte auf die anderen.</div>':zahlForm(g,i,'Deine Zahl')}`)+row}};

// ===== Bluffer =====
G.bluff={name:'Bluffer',tag:'Eine Zahl, eine Ansage: echt oder gelogen?',
 rules:['Einer sieht die richtige Zahl und sagt sie den anderen an, ehrlich oder gelogen.','Alle anderen tippen: stimmt oder gelogen.','Richtig getippt bringt 1 Punkt. Der Bluffer bekommt 1 Punkt für jeden, der danebenliegt.'],
 opts:[['n','Durchgänge',[[1,'1 kurz'],[2,'2'],[3,'3 lang']],1]],
 start(g,o){g.d=o.d;g.q=fakSet(Math.max(4,o.n*N()),o.d,['cap','lt','to','sp','gr']);g.i=0;g.bl=firstP('bluff');this.go(g)},
 go(g){g.in={[g.bl]:1};g.an=null;g.vo=null;g.ph='an';g.c=mk(45000);secret.b={}},
 act(g,p,t,v){if(g.ph==='an'){if(p!==g.bl)return false;const w=fakV(g.q[g.i]);if(t==='wahr')v=w;else if(t!=='luege')return false;v=zahlOk(v);if(v==null)return false;return this.sag(g,v)}
  if(g.ph!=='q'||t!=='tipp'||g.in[p])return false;secret.b[p]=v?1:0;g.in[p]=1;fx(g,'pop');if(Object.keys(g.in).length>=N())this.rev(g)},
 sag(g,v){g.an=v;g.ph='q';g.c=mk(LOCAL?180000:30000);fx(g,'bid')},
 rev(g){const ec=g.an===fakV(g.q[g.i])?1:0;g.vo=PT().map((_,i)=>i===g.bl?null:secret.b[i]??null);g.pk=g.vo.map(x=>x==null?0:x===ec?1:0);g.pk[g.bl]=g.vo.filter((x,i)=>i!==g.bl&&x!=null&&x!==ec).length;g.pk.forEach((x,i)=>g.sc[i]+=x);g.ph='rev';g.c=null;g.r=mk(9000);fx(g,ec?'ok':'hammer')},
 tick(g){if(g.ph==='an'&&(due(g.c)||!PT()[g.bl].on&&el(g.c)>6000)){this.sag(g,fakV(g.q[g.i]));return true}if(g.ph==='q'&&(due(g.c)||PT().every((p,i)=>g.in[i]||!p.on))){this.rev(g);return true}},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);g.bl=(g.bl+1)%N();this.go(g)},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const q=g.q[g.i],b=g.bl,w=fakV(q);markSeen('fa',q[1]);const ich=LOCAL||MU()===b,row=tiles(i=>({score:g.sc[i],hl:g.ph==='rev'?g.pk[i]>0:g.ph==='an'?i===b:!!g.in[i]&&i!==b,tag:i===b?'Bluffer':g.ph==='q'&&g.in[i]?'fertig':''}));
  if(g.ph==='an'){if(LOCAL&&UI.ready!=='bl'+g.i+'.'+g.c.i)return `<div class="cover cut" style="--c:${pc(b)}">${jersey(pc(b),PT()[b].num,PT()[b].pat)}<h2>${pn(b)} blufft</h2><p>Gebt das Gerät weiter. Die anderen gucken weg.</p><button class="btn gold" data-u="ready" data-v="${j('bl'+g.i+'.'+g.c.i)}">Ich bin bereit</button></div>${row}`;
   return `${fakKarte(q)}${ich?`<div class="blz"><small>Nur du siehst das</small><strong>${fakW(q[0],w)}</strong>${bar(g.c)}</div>${btn('Die Wahrheit sagen','wahr',null,'line wide',b)}<p class="say">oder eine falsche Zahl ansagen</p>${zahlForm(g,b,'Deine Lüge','luege')}`:`<p class="say"><b style="color:${pc(b)}">${pn(b)}</b> kennt die Zahl und überlegt ${secs(g.c)}</p>`}${row}`}
  const an=`${fakKarte(q)}<div class="blz"><small><b style="color:${pc(b)}">${pn(b)}</b> sagt</small><strong>${fakW(q[0],g.an)}</strong>${g.ph==='q'?bar(g.c):''}</div>`;
  if(g.ph==='rev'){const ec=g.an===w;return `${an}<div class="ble ${ec?'ok':'no'}"><h2>${ec?'Stimmt':'Gelogen'}</h2>${ec?'':`<p>Richtig: ${fakW(q[0],w)}</p>`}</div><div class="kus">${g.vo.map((x,i)=>x==null?'':`<span class="${g.pk[i]?'ok':'no'}"><b style="color:${pc(i)}">${pn(i)}</b> ${x?'stimmt':'gelogen'}</span>`).join('')}</div>${waitRev(g)}${row}`}
  return secretFor(g,'b'+g.i+'.'+g.c.i,i=>`${an}${i<0||i===b?i===b?'<p class="say">Pokerface! Die anderen tippen.</p>':'':g.in[i]?'<div class="done">Getippt. Warte auf die anderen.</div>':`<div class="gbb z2">${btn('Stimmt','tipp',1,'gold',i)}${btn('Gelogen','tipp',0,'dark',i)}</div>`}`)+row}};

// ===== Kopf an Kopf =====
// Fragen: [Merkmal, Spieler A, Spieler B]. te und ra kommen von den aktuellen Karten
const DUM={te:['schneller in FC 27',p=>p.st?.[0]??werte(p)[0],'Tempo'],ra:['stärker in FC 27',p=>p.r,'Gesamt']};
const duV=(k,id)=>DUM[k]?DUM[k][1](PLAYERS[id]):FAK[k].v(VBY[id]),duT=k=>DUM[k]?DUM[k][0]:FAK[k].d,duW=(k,x)=>DUM[k]?x+' '+DUM[k][2]:k==='ja'?'Jahrgang '+x:fakW(k,x);
function duSet(n,d){const o=[],KK=['cap','to','gr','ja','te','ra','lt','sp'],ak=KSO().filter(p=>!p.ev&&akt(p)&&p.pos[0]!=='TW').slice(0,[45,90,160,260][d-1]).map(p=>p.id),vi=fakPool(d).map(v=>v.p.id),sch=new Set();let off=rnd(8),vs=0;
 const ok=(k,a,b)=>{const x=duV(k,a),y=duV(k,b);if(x==null||y==null||x===y)return false;const ab=Math.abs(x-y),m=Math.max(x,y),f=ab/m;return k==='gr'?ab>=[9,6,4,2][d-1]:k==='ja'?ab>=[5,3,2,1][d-1]&&ab<25:k==='te'?ab>=[14,9,5,2][d-1]:k==='ra'?ab>=[3,2,1,1][d-1]&&ab<9:f>=[.4,.25,.13,.05][d-1]&&f<.85};
 const pa=draw('da',ak,ak.length),pv=draw('fa',vi,vi.length);
 while(o.length<n&&vs++<900){const k=KK[(o.length+off)%8],L=(DUM[k]?pa:pv),l=L.filter(x=>!sch.has(x)).slice(0,40);if(l.length<2){sch.clear();continue}const a=l[rnd(Math.min(8,l.length))],b=shuffle(l.slice(0,30)).find(b=>b!==a&&ok(k,a,b));if(b==null){off++;continue}sch.add(a);sch.add(b);o.push([k,a,b])}return o}
const duR=q=>{const a=duV(q[0],q[1]),b=duV(q[0],q[2]);return(q[0]==='ja'?a<b:a>b)?0:1};
G.duell={name:'Kopf an Kopf',tag:'Zwei Spieler, eine Frage, sofort entscheiden',
 rules:['Zwei Spieler, ein Vergleich: Wer ist größer, schneller, hat mehr Tore?','Online tippen alle gleichzeitig, an einem Gerät reihum.','Richtig bringt 1 Punkt. Ab dem dritten Treffer in Folge zählt jeder 2.'],
 opts:[['n','Fragen',[[10,'10 kurz'],[16,'16'],[24,'24 lang']],1]],
 start(g,o){g.d=o.d;g.q=duSet(LOCAL?Math.ceil(o.n/N())*N():o.n,o.d);g.i=0;g.se=PT().map(()=>0);g.an=firstP('duell');this.go(g)},
 go(g){g.in={};if(LOCAL)PT().forEach((_,i)=>i!==(g.an+g.i)%N()&&(g.in[i]=1));g.vo=null;g.t=mk(LOCAL?15000:12000);g.ph='q';secret.d={}},
 act(g,p,t,v){if(t!=='wahl'||g.ph!=='q'||g.in[p]||v!==0&&v!==1)return false;secret.d[p]=v;g.in[p]=1;fx(g,'tick');if(Object.keys(g.in).length>=N())this.rev(g)},
 rev(g){const r=duR(g.q[g.i]);g.vo=PT().map((_,i)=>secret.d[i]??null);g.pk=g.vo.map((x,i)=>{if(LOCAL&&i!==(g.an+g.i)%N())return 0;if(x!==r){g.se[i]=0;return 0}return ++g.se[i]>2?2:1});g.pk.forEach((x,i)=>g.sc[i]+=x);g.ph='rev';g.r=mk(4500);fx(g,g.pk.some(Boolean)?'ok':'no')},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&(due(g.t)||PT().every((p,i)=>g.in[i]||!p.on))){this.rev(g);return true}},
 right:g=>`${DN[g.d-1]} · ${g.i+1} / ${g.q.length}`,
 view(g){const q=g.q[g.i],rev=g.ph==='rev',r=rev?duR(q):-1,dr=LOCAL?(g.an+g.i)%N():MU(),my=!rev&&dr>=0&&!g.in[dr];for(const x of [1,2])markSeen(DUM[q[0]]?'da':'fa',q[x]);if(UI.du?.[0]!==g.i+'.'+g.t?.i)UI.du=null;
  const s=(id,k)=>{const p=PLAYERS[id];return `<button class="due ${rev?r===k?'ja':'nein':''} ${!rev&&UI.du?.[1]===k?'wa':''}" data-u="du" data-v="${k}" data-k="d${g.i}.${k}" ${my?'':'disabled'}>${face(p)}<b>${esc(p.n)}</b>${rev?`<strong>${duW(q[0],duV(q[0],id))}</strong>`:''}${rev?`<span>${g.vo.map((x,i)=>x===k?`<i style="background:${pc(i)}" title="${pn(i)}"></i>`:'').join('')}</span>`:''}</button>`};
  return `<h2 class="duq">${duT(q[0]).startsWith('mehr')?'Wer hat ':'Wer ist '}${duT(q[0])}?</h2><div class="gbz">${rev?'':bar(g.t)}</div><div class="dup">${s(q[1],0)}<em>oder</em>${s(q[2],1)}</div>${LOCAL?`<p class="say"><b style="color:${pc(dr)}">${pn(dr)}</b> ist dran</p>`:''}${waitRev(g)}${tiles(i=>({score:g.sc[i],hl:rev?g.pk[i]>0:!LOCAL?!!g.in[i]:i===dr,tag:g.se[i]>1?g.se[i]+' in Folge':''}))}`}};

const DUU={du:v=>{const g=S?.g;if(g?.k!=='duell'||g.ph!=='q')return;UI.du=[g.i+'.'+g.t.i,+v];send('wahl',+v,LOCAL?(g.an+g.i)%N():undefined)}};
for(const k of ['bombe','gebot','flaggen','bluff','duell','schaetz'])G[k].opts.push([LVL[0],LVL[1],LVL[2],0]);
