// ===== Spielfeld: zeigt das Ergebnis der Auktion oder des Drafts als kleines Spiel mit Kreisen =====
// Alles folgt aus Toren + Zufallszahl im Spielstand, deshalb sehen alle Geräte denselben Ablauf.
// Art des Abschlusses und Güte der Torchance, so wie die Berechnung sie sieht
const KIND={chip:'Lupfer',rd:'Torwart umspielt',tap:'Querpass',reb:'Abstauber',head:'Kopfball'},WHY={pen:'vom Punkt',leer:'das Tor ist leer',weit:'aus der Distanz',eck:'spitzer Winkel',frei:'frei vor dem Tor',eng:'eng gedeckt'},
 chance=p=>p>=50?['Riesenchance','#8fdc98']:p>=25?['Gute Chance','#f3df9a']:p>=12?['Halbe Chance','#efe4c8']:['Schwierig','#c9bda0'];
// Glück beim Ziehen: fünf Zielwerte ohne Muster. Mal sind alle stark, mal alle schwach, mal ragen ein, zwei Karten heraus, mal keine.
// Hängt von nichts ab: nicht vom wievielten Zug, nicht von der Position, nicht davon, was vorher kam.
const gau=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
// Wie weit das EA-FC-Jahr ist: 0 beim Erscheinen Ende September, 1 ab Mitte Dezember. Am Anfang kommen im Draft noch
// Silberkarten, später nicht mehr, und die schwachen Auswahlen werden etwas besser. Bronze kommt nie
var fcZeit=(d=new Date())=>{let y=d.getFullYear();if(d<new Date(y,8,20))y--;return clamp((d-new Date(y,8,20))/(85*864e5),0,1)};
const kMin=(t=fcZeit())=>Math.random()<.5*(1-t)**1.4?65:75;
function glueck(){const t=fcZeit(),w=Math.random(),top=()=>87+Math.abs(gau())*3.6;let l;
 if(w<.1)l=range(5).map(top);                                          // alles stark
 else if(w<.24-.1*t)l=range(5).map(()=>71+8*t+gau()*2.8);                       // alles schwach
 else{const m=79.5+2.7*t+gau()*3.4,s=.8+Math.random()*4.2;l=range(5).map(()=>m+gau()*s);
  if(Math.random()<.42+.1*t){const n=[1,1,1,2,2,3][rnd(6)];for(let i=0;i<n;i++)l[i]=top()}}
 return shuffle(l.map(x=>clamp(Math.round(x),t<1?66:76,98)))}
// Aus den passenden Spielern die, die dem Zielwert am nächsten liegen
// Abwechslung: Erst wird ausgelost, ob aktiver Spieler, Icon/Hero oder Event-Karte, dann eine Karte nahe am Rating z. Der Kreis ist so weit,
// dass immer genug zur Wahl stehen, und es kommt jemand aus dem Drittel, dessen Name am längsten nicht zu sehen war. sp: nur Sonderkarten. Nachmessen: werkzeug/abwechslung.js
const kreis=(l,z)=>{const s=z>84?24:10;for(let w=1;w<40;w++){const c=l.filter(p=>Math.abs(p.r-z)<=w);if(c.length>=s||c.length>2&&w>3||c.length&&w>4)return c}return l};
const mischung=(l,z,sp)=>{const G=[[],[],[]];for(const p of l)G[p.ev?2:p.ik||p.he?1:0].push(p);const w=(sp?[0,.55,.45]:z>=84?[.42,.37,.21]:z>=79?[.7,.18,.12]:[.92,.05,.03]).map((x,i)=>G[i].length?x:0),s=w[0]+w[1]+w[2];if(!s)return l[rnd(l.length)];
 let x=Math.random()*s,i=0;while(i<2&&(x-=w[i])>0)i++;if(!G[i].length)i=w.findIndex(Boolean);let g=G[i];if(i===2&&Math.random()<.35){const n=new Set(evNow().map(e=>e.id)),j=g.filter(p=>n.has(p.ev)&&Math.abs(p.r-z)<4);if(j.length>3)g=j}
 const c=kreis(g,z),t=p=>seen['kn:'+p.n]||0,o=shuffle(c).sort((a,b)=>t(a)-t(b)).slice(0,Math.max(3,Math.ceil(c.length/3)));return o[rnd(o.length)]};
const nahe=(l,z)=>{for(let w=1;w<40;w++){const c=l.filter(p=>Math.abs(p.r-z)<=w);if(c.length>2||c.length&&w>3)return c}return l};
// Torschützen beider Teams mit Minute und Vorlage
const vTore=M=>{const ev=M[2],X=M[4].map(l=>l.x);return ev.length?`<div class="htt">${[0,1].map(s=>`<ul>${ev.filter(e=>!!e[1]===!!s).map(e=>{const [q,x]=Sim.mins(e[0],X,ev),p=PLAYERS[e[3]],v=PLAYERS[e[4]];return `<li><i>${x?q+'+'+x:q+1}.</i><span><b>${esc(p?short(p.n):'Jugend')}</b>${v?`<small>👟 ${esc(short(v.n))}</small>`:''}</span></li>`}).join('')}</ul>`).join('')}</div>`:''};
const vZwi=M=>`<div class="hts"><b style="color:${pc(M[0])}">${pn(M[0])}</b><strong>${M[2].filter(e=>!e[1]).length}:${M[2].filter(e=>e[1]).length}</strong><b style="color:${pc(M[1])}">${pn(M[1])}</b></div>${vTore(M)}`;
const Live={key:'',n:[],
 // Aufstellung der laufenden Halbzeit
 L(g,m){const l=g.mt[g.mi][4];return l[hz(m,l.length)]},
 // Rückennummern nach Position. Messi trägt immer die 10, Ronaldo immer die 7, wer sie sonst hätte, bekommt dafür ihre
 nos(no,ids){let r=no;for(const [n,z] of NRF){const q=ids.findIndex(x=>PLAYERS[x]?.n===n);if(q<0||r[q]===z)continue;r=[...r];const k=r.indexOf(z);if(k>=0)r[k]=r[q];r[q]=z}return r},
 nm(g,s,q,m){const p=PLAYERS[this.L(g,m).i[s][q]];return p?short(p.n):'Jugend'},
 build(g){const M=g.mt[g.mi];this.T=M[4].map(l=>[0,1].map(s=>G.kader.line(g,l,s)));
  this.H=M[4].map((l,h)=>Sim.half(this.T[h][0],this.T[h][1],M[3][h],h*45,(g.mi+h)%2,1));this.n=this.H.flatMap(q=>[...q]);
  // Ballbesitz je Schritt, Statistik, Noten und Kommentar entstehen alle aus demselben Ablauf
  this.po=[];const c=[0,0];this.H.forEach(q=>q.cu.forEach(j=>{if(j>=0)c[j<g.n?0:1]++;this.po.push([c[0],c[1]])}));
  const e=this.ev=[],r=seeded(M[3][0]),tk=[],say=(x,s,t,p)=>{const l=tk.at(-1);if(l&&x.m-l[0]<(l[3]>p?2.6:.9)&&l[3]>=p)return;tk.push([x.m,s,t,p])};
  this.n.forEach(x=>{const s=x.s,o=1-s,F=this.T[hz(x.m,this.T.length)][o].f,N=(s,q)=>this.nm(g,s,q,x.m),T=s=>TP(M[s]).n;
   if(x.goal!=null){e.push([x.m,s,x.goal,1.2],[x.m,o,0,-.4]);F.forEach((p,q)=>/[ILR]V/.test(p)&&e.push([x.m,o,q,-.25]));if(x.as>=0)e.push([x.m,s,x.as,.7]);const cold=kraft(PLAYERS[this.L(g,x.m).i[s][x.goal]])[1]>=6;say(x,s,`Tor für ${T(s)}! ${N(s,x.goal)}${({chip:' lupft ihn rein',rd:' schiebt ins leere Tor',tap:' drückt den Querpass rein',reb:' staubt ab',head:' köpft ein'})[x.kind]||(cold?' bleibt eiskalt':'')}${x.as>=0?`, Vorlage ${N(s,x.as)}`:''}`,9)}
   else if(x.save){e.push([x.m,s,0,.25+x.v],[x.m,o,x.by,.1]);say(x,s,x.v>=.3?`Glanzparade! ${N(s,0)} hält gegen ${N(o,x.by)}`:`${N(s,0)} hält den Schuss von ${N(o,x.by)}`,x.v>=.3?6:4)}
   else if(x.miss){e.push([x.m,s,x.by,x.v>=.3?-.35:-.05]);say(x,s,x.miss[0]==='P'?`Pfosten! Pech für ${N(s,x.by)}`:x.v>=.3?`Riesenchance! ${N(s,x.by)} schießt vorbei`:`${N(s,x.by)} zielt daneben`,x.v>=.3||x.miss[0]==='P'?6:4)}
   else if(x.win){e.push([x.m,s,x.q,.17]);if(x.from!=null)e.push([x.m,o,x.from,-.14]);if(x.t!=='rec'&&!(x.t==='air'&&x.from==null))say(x,s,{int:`${N(s,x.q)} fängt den Pass ab`,gkw:`${N(s,x.q)} wirft sich dazwischen und hat den Ball`,fang:`${N(s,x.q)} pflückt die Flanke herunter`,tac:`${N(s,x.q)} gewinnt den Zweikampf`,air:`${N(s,x.q)} gewinnt das Kopfballduell`,blk:`${N(s,x.q)} wirft sich in den Schuss`}[x.t],x.t==='blk'||x.t==='gkw'?5:2)}
   else if(x.t==='rcv')e.push([x.m,s,x.from,.035],[x.m,s,x.q,.02]);
   else if(x.t==='pass'&&x.sq)say(x,s,`${N(s,x.q)} legt quer auf ${N(s,x.to)}`,4);
   else if(x.t==='gkr')say(x,s,`${N(s,x.q)} umkurvt den Torwart`,5);
   else if(x.t==='pass'&&x.lob)say(x,s,`Langer Ball von ${N(s,x.q)} auf ${N(s,x.to)}`,1);
   else if(x.t==='pass'&&x.run)say(x,s,`${N(s,x.q)} schickt ${N(s,x.to)} in die Tiefe`,1);
   else if(x.t==='dri'){e.push([x.m,s,x.q,.15]);say(x,s,`${N(s,x.q)} lässt seinen Gegner stehen`,2)}
   else if(x.t==='cnt')say(x,s,`Konter! ${N(s,x.q)} ${x.q?'treibt den Ball nach vorn':'wirft schnell ab'}`,5);
   else if(x.t==='corner')say(x,s,`Ecke für ${T(s)}, ${N(s,x.q)} bringt sie rein`,4);
   else if(x.t==='pen')say(x,s,`Elfmeter für ${T(s)}! ${N(s,x.q)} wurde gefoult`,8);
   else if(x.t==='abs'){e.push([x.m,s,x.q,-.06]);say(x,s,`Abseits! ${N(s,x.q)} ist zu früh gestartet`,5)}
   else if(x.t==='last')say(x,s,`Nachspielzeit! Letzter Angriff für ${T(s)}`,7);
   else if(x.kick&&!tk.length)say(x,s,'Anpfiff!',3)});
  this.tk=tk;
  // Noten zählen im Vergleich zu allen auf dem Platz. Wer hinten steht, bekommt für jede Viertelstunde ohne Gegentor etwas gut
  const ga=this.n.filter(x=>x.goal!=null);this.rt=this.T.map((T,h)=>{const al=[...T[0].e,...T[1].e],mw=al.reduce((a,b)=>a+b,0)/al.length;return T.map((L,s)=>L.e.map((z,q)=>range(h>1?6:9).map(k=>{const t=h*45+k*(h>1?7.5:5)+2,hi=L.f[q]==='TW'||/[ILR]V|AV/.test(L.f[q]),ru=k%3===2&&!ga.some(x=>x.s!==s&&x.m<=t&&x.m>t-15);return [t,(r()-.5)*.22+clamp(z-mw,-12,12)*.007+.006+(hi&&ru?.13:0)]})))});this.t2=this.T[1]?[0,1].map(s=>M[4][1].i[s].map((x,k)=>x!==M[4][0].i[s][k])):null},
 // Ablauf des laufenden Spiels berechnen, falls dieses Gerät ihn noch nicht hat
 ready(g){const k=g.mt[g.mi][3].join()+'.'+g.mi;if(this.key!==k){this.key=k;this.build(g)}},
 note(s,q,m){let v=6;const h=m>=45&&this.t2?1:0,a=h&&this.t2[s][q]?45:0;for(const [t,x,b,d] of this.ev)if(t<=m&&t>=a&&x===s&&b===q)v+=d;this.rt.forEach((R,k)=>{if(k*45>=a)for(const [t,d] of R[s][q])if(t<=m)v+=d});return clamp(v,3.5,10)},
 stats(m){const sh=[0,0],h=hz(m,this.H.length),t=this.po[clamp(this.H.slice(0,h).reduce((a,q)=>a+q.n,0)+Math.floor((m-h*45)/45*this.H[h].n),0,this.po.length-1)];for(const x of this.n){if(x.m>m)break;if(x.t==='shot')sh[x.s]++}const p=Math.round((t[0]+60)/(t[0]+t[1]+120)*100);return[[p,100-p],sh]},
 // Aufstellung einer Seite und Statistikzeile
 side(g,s){this.lt=0;const t=g.mt[g.mi][s],m=(g.hf||0)*45,l=this.L(g,m),o=G.kader.fr(g,0,l.f[s]||'-'),no=this.nos(o.no,l.i[s]);return `<ol class="lu ${s?'r':''}" style="--c:${pc(t)}">${range(g.n).map(q=>`<li data-s="${s}" data-q="${q}"><i>${no[q]}</i><b>${l.fr[s].includes(q)?'<s>▲</s>':''}${esc(this.nm(g,s,q,m))}</b><u></u><em>6,0</em></li>`).join('')}</ol>`},
 panel(){return `<div class="stt">${['Ballbesitz','Schüsse'].map((x,i)=>`<div><b data-t="${i}.0">0</b><span>${x}</span><b data-t="${i}.1">0</b></div>`).join('')}</div>`},
 dom(g,m,cur){const now=performance.now();if(now-(this.lt||0)<250)return;this.lt=now;const ids=this.L(g,m).i,da=g.mt[g.mi][2].filter(e=>e[0]<=m);
  document.querySelectorAll('.lu li').forEach(l=>{const s=+l.dataset.s,q=+l.dataset.q,v=this.note(s,q,m),e=l.lastChild;e.textContent=num(v.toFixed(1));e.className=v>=7.5?'ng':v>=5.7?'ny':'nx';l.classList.toggle('on',cur.s===s&&cur.q===q);const id=ids[s][q],to=da.filter(z=>z[1]===s&&(id>=0?z[3]===id:!(z[3]>=0)&&z[2]===q)).length,vo=id>=0?da.filter(z=>z[1]===s&&z[4]===id).length:0,ic=(n,x)=>n>(to&&vo?1:3)?n+'×'+x:x.repeat(n);l.children[2].textContent=ic(to,'⚽')+(to&&vo?' ':'')+ic(vo,'👟')});
  const tk=this.tk.filter(x=>x[0]<=m).at(-1),te=$('#mtk');if(te&&tk){te.textContent=tk[2];te.style.setProperty('--c',pc(g.mt[g.mi][tk[1]]));te.className=tk[3]>5?'hot':''}const st=this.stats(m);document.querySelectorAll('[data-t]').forEach(e=>{const [a,b]=e.dataset.t.split('.');e.textContent=st[a][b]+(a==='0'?'%':'')})},
 // Plätze aller Spieler und des Balls zur Spielminute m, zwischen zwei Schritten fließend
 pos(m,back=0){const h=hz(m,this.H.length),q=this.H[h],S=q.M*2+3,t=clamp((m-h*45)/45*q.n-.5-back,0,q.n-1),k=Math.min(Math.floor(t),q.n-2),f=t-k,a=k*S,F=q.fr,n=q.M/2,v=i=>F[a+i]+(F[a+S+i]-F[a+i])*f;
  return{P:[0,1].map(s=>range(n).map(i=>[v((s*n+i)*2),v((s*n+i)*2+1)])),b:[v(S-3),v(S-2),v(S-1)],j:q.cu[Math.round(t)]}},
 // Einblendung nach einem Tor: Karte, Name und Minute, bis sich alle zum Anstoß aufstellen
 jubel(g,m,L,ho){const e=$('#tor');if(!e)return;const M=g.mt[g.mi],X=M[4].map(l=>l.x),h=L?hz(L.m,X.length):0,st=L?(m-L.m)/45*(X[h]||Sim.N):1e9,an=st<Sim.JUBEL-14,k=an?g.mi+'.'+L.m.toFixed(2):'';
  if(e.dataset.v===k)return;e.dataset.v=k;if(!an){e.className=e.innerHTML?'weg':'';return}
  const c=pc(M[L.s]),p=PLAYERS[this.L(g,L.m).i[L.s][L.goal]],[q,x]=Sim.mins(L.m,X,M[2]),bis=M[2].filter(z=>z[0]<=L.m+.006),vp=PLAYERS[bis.at(-1)?.[4]];
  e.style.setProperty('--c',c);e.style.height=ho+'px';e.innerHTML=`<i class="tb"></i><span class="tk">${karte(p||JUG,'s')}</span><div><b>${esc(p?short(p.n):'Jugend')}</b><p><em>Tor</em> ${x?q+'+'+x:q+1}. Min.</p>${vp?`<small>Vorlage ${esc(short(vp.n))}</small>`:''}</div><strong>${bis.filter(z=>!z[1]).length}:${bis.filter(z=>z[1]).length}</strong>`;
  e.className='';void e.offsetWidth;e.className='an'},
 draw(g,m){const cv=$('#pf');if(!cv)return;this.ready(g);
  const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);const P=11,X=x=>P+x*(w-2*P)/100,Y=y=>P+y*(h-2*P)/100;
  const km=document.documentElement.classList.contains('km'),bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,km?'#1f7a45':'#1d1810');bg.addColorStop(1,km?'#0f4a2a':'#0e0c0a');c.fillStyle=bg;c.fillRect(0,0,w,h);for(let i=0;i<14;i+=2){c.fillStyle='#ffffff07';c.fillRect(X(i*100/14),Y(0),(w-2*P)/14,h-2*P)}
  c.strokeStyle=km?'#ffffff8c':'#d4af37a0';c.lineWidth=1.3;c.strokeRect(X(0),Y(0),X(100)-X(0),Y(100)-Y(0));c.beginPath();c.moveTo(X(50),Y(0));c.lineTo(X(50),Y(100));c.stroke();c.beginPath();c.arc(X(50),Y(50),h*.15,0,7);c.stroke();
  for(const t of [0,1]){c.strokeRect(X(t?84:0),Y(20),X(16)-X(0),Y(80)-Y(20));c.strokeRect(X(t?94:0),Y(36),X(6)-X(0),Y(64)-Y(36));c.fillStyle=km?'#ffffff55':'#d4af3755';c.fillRect(t?X(100):X(0)-7,Y(41),7,Y(59)-Y(41));c.fillStyle=km?'#fff':'#d4af37';c.beginPath();c.arc(X(t?89:11),Y(50),1.6,0,7);c.fill()}
  const now=this.pos(m),P2=now.P,[bx,by,bh]=now.b,[a,b]=g.mt[g.mi],R=clamp(w*.024,8,14),j=now.j,cur=j>=0?{s:j<g.n?0:1,q:j%g.n}:{s:-1,q:-1},T=this.T[hz(m,this.T.length)],NO=[0,1].map(s=>this.nos(T[s].no,this.L(g,m).i[s]));
  c.textAlign='center';c.textBaseline='middle';
  let tag=null;for(const s of [0,1]){const t=s?b:a;range(g.n).forEach(q=>{const [x,y]=P2[s][q];const px=X(100-y),py=Y(x),has=cur.s===s&&cur.q===q;
    c.fillStyle='#0006';c.beginPath();c.ellipse(px,py+R*.75,R*.95,R*.45,0,0,7);c.fill();const dk=+TP(t).pat===DK,go=+TP(t).pat===GO,vt=vtOf(TP(t));let zf='';if(vt)zf=vtKreis(c,vt,px,py,R,!q);else{c.fillStyle=dk?'#0b0907':go?'#fbf9f3':pc(t);c.beginPath();c.arc(px,py,R,0,7);c.fill()}c.strokeStyle=has?'#fff':dk||go?q?DKC:'#fff3c4':q?'#14110d':'#f3df9a';c.lineWidth=has?2.5:dk?2.2:q?1.5:2.5;c.stroke();
    c.fillStyle=zf||(dk?'#f3d77c':go?'#8f6a12':'#14110d');c.font=`800 ${R*1.05}px "Barlow Condensed",sans-serif`;if(vt&&q&&/[sm]/.test(vt[2])){c.strokeStyle='#0d0c0bcc';c.lineWidth=2.6;c.lineJoin='round';c.strokeText(NO[s][q],px,py+.5)}c.fillText(NO[s][q],px,py+.5);if(has)tag=[px,py,s,q]})}
  if(tag){const s=this.nm(g,tag[2],tag[3],m);c.font='700 13px "Barlow Condensed",sans-serif';const tw=c.measureText(s).width+10,ty=tag[1]>h-40?tag[1]-R-12:tag[1]+R+11,tx=clamp(tag[0],tw/2+2,w-tw/2-2);c.fillStyle='#0c0a08cc';c.fillRect(tx-tw/2,ty-9,tw,18);c.fillStyle='#fff';c.fillText(s,tx,ty)}
  for(let i=5;i>0;i--){const [x,y,z]=this.pos(m,i*.8).b,d=Math.abs(x-bx)+Math.abs(y-by);if(d>1.5&&d<16){c.fillStyle=`rgba(255,255,255,${.22-i*.035})`;c.beginPath();c.arc(X(100-y),Y(x)-z*R*1.1,R*.36,0,7);c.fill()}}
  const by2=Y(bx),bx2=X(100-by);if(bh>.05){c.fillStyle='#0007';c.beginPath();c.ellipse(bx2,by2+2,R*.4,R*.22,0,0,7);c.fill()}c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=1.5;c.beginPath();c.arc(bx2,by2-bh*R*1.1,R*(.42+bh*.16),0,7);c.fill();c.stroke();
  this.dom(g,m,cur);
  // Torchance zum Zeitpunkt des Schusses
  {let q=null;for(const x of this.n){if(x.m>m)break;if(x.t==='shot')q=x}if(q&&m-q.m<1.7&&q.p!=null){const [t,col]=chance(q.p),s1=`${t} · ${q.p} %`,s2=[this.nm(g,q.s,q.q,m),KIND[q.kind],WHY[q.why]].filter(Boolean).join(' · ');c.font='600 14px "Barlow Condensed",sans-serif';const w2=c.measureText(s2).width;c.font='800 18px "Barlow Condensed",sans-serif';const bw=Math.min(w-16,Math.max(c.measureText(s1).width,w2)+26);c.fillStyle='#0c0a08e0';c.fillRect(w/2-bw/2,h-50,bw,44);c.fillStyle=pc(q.s?b:a);c.fillRect(w/2-bw/2,h-50,4,44);c.fillStyle=col;c.fillText(s1,w/2,h-36);c.fillStyle='#efe4c8';c.font='600 14px "Barlow Condensed",sans-serif';c.fillText(s2,w/2,h-17,bw-14)}}
  // Jubel und Parade
  const big=(t,col,sub)=>{c.fillStyle='#0c0a08b8';c.fillRect(0,h/2-36,w,72);c.fillStyle=col;c.font='900 38px "Barlow Condensed",sans-serif';c.fillText(t,w/2,h/2-8);c.fillStyle='#fff';c.font='700 17px "Barlow Condensed",sans-serif';c.fillText(sub,w/2,h/2+21)};
  let L=null;for(const x of this.n){if(x.m>m)break;if(x.goal!=null||x.save||x.miss||x.t==='pen'||x.t==='abs')L=x}const d=L?m-L.m:99;
  this.jubel(g,m,L?.goal!=null?L:null,h);
  if(L?.t==='pen'&&d<1.6)big('Elfmeter!',pc(L.s?b:a),this.nm(g,L.s,L.q,m)+' wurde gefoult')
  // Abseitslinie im Moment des Abspiels
  else if(L?.t==='abs'&&d<1.5){const x=X(100-L.y);c.strokeStyle='#ffe14d';c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.moveTo(x,Y(0));c.lineTo(x,Y(100));c.stroke();c.setLineDash([]);c.font='800 17px "Barlow Condensed",sans-serif';const tx=clamp(x,48,w-48);c.fillStyle='#0c0a08d0';c.fillRect(tx-40,Y(0)+5,80,25);c.fillStyle='#ffe14d';c.fillText('Abseits',tx,Y(0)+18)}
  else if(g.hv&&!g.hf&&m>=45)big('Halbzeit','#f3df9a','Gleich könnt ihr wechseln')
  else if(m>=90&&g.hf===1&&G[g.k]?.gleich?.(g))big('Unentschieden','#f3df9a','Es geht in die Verlängerung')
  else if(m>=45*this.H.length&&m>=90)big('Abpfiff','#f3df9a',TP(a).n+' gegen '+TP(b).n)
  else if(L&&(L.save||L.miss)&&d<1.1){const lf=L.save?!L.s:!!L.s;c.fillStyle='#fff';c.font='800 16px "Barlow Condensed",sans-serif';c.fillText(L.miss||(L.v>=.3?'Glanzparade!':'Gehalten!'),X(lf?14:86),Y(12))}}};

// ===== Draft: wie beim bekannten Draft-Modus aus fünf Karten eine nehmen =====
ICON.draft='<path d="M4 8l10-3 5 19-10 3z"/><path class="s" d="M17 5h10v19h-6"/><path class="f" d="M9 12l4-1 1 4-4 1z"/>';
const BANK={11:[7,5],5:[3,2]},SUBS=5;
// The GOATs zum Ausprobieren: So oft steckt in einer Auswahl einer von ihnen, wenn er auf den Platz passt. In Packs bleiben sie selten (GOATC)
// Chance je Auswahl. Ein Torwart hat nur zwei Plätze, Angreifer viele. Deshalb ist sie im Tor höher, sonst sieht man Neuer fast nie
const GOATD=1/19,goatCh=(g,F,k)=>k===g.n||F[k]==='TW'?1/8:GOATD,goatFit=(g,F,k,f)=>{const da=new Set([...g.sq.flat().filter(Boolean).map(x=>PLAYERS[x[0]]?.n),...g.us.map(x=>PLAYERS[x]?.n)]),l=EVENTS.find(e=>e.id==='goat').ids.map(i=>PLAYERS[i]).filter(p=>!da.has(p.n)&&(!f||f(p))&&(k<g.n?kann(p,F[k]):(p.pos[0]==='TW')===(k===g.n)));return l[rnd(l.length)]};
G.draft={...G.kader,name:'Draft-Modus',tag:'Aufstellung, Bank und Reserve selbst bauen',max:4,
 rules:['Aus über 35 Formationen werden jedes Mal fünf ausgelost. Such dir eine aus. Jede hat ihre eigene Taktik, zum Beispiel Pressing oder Konter. Tippe dann auf den Platz, den du besetzen willst. Es kommen fünf Karten, eine nimmst du. Was kommt, ist reines Glück: mal fünf Stars, mal keiner. Halte eine Karte gedrückt, dann siehst du dein Team und deine Bank.','Ihr baut alle gleichzeitig Startelf, Bank und Reserve, bis die Zeit um ist. Plätze, die leer bleiben, füllt deine Bank oder ein schwacher Jugendspieler.','Tippe zwei Spieler an, um sie zu tauschen. Auf der Hauptposition ist jeder am stärksten, auf Nebenpositionen etwas schwächer, woanders deutlich.','Chemie wie in EA FC 27: Jeder in der Startelf bekommt 0 bis 3 Punkte, aber nur auf einer Position, die er wirklich kann. Gleicher Verein zählt ab 2, 4 und 7 Spielern, gleiches Land ab 2, 5 und 8, gleiche Liga ab 3, 5 und 8. Icons und Heroes haben dort immer volle Chemie. Ein Icon zählt zusätzlich für jede Liga mit, ein Hero für seine. The GOATs haben auch immer volle Chemie, zählen für die anderen aber wie normale Spieler. Jeder Punkt macht den Spieler um 1 stärker. Das Rating ist der Durchschnitt aus Startelf und Bank. Die Reserve zählt nicht, gute Leute gehören also auf die Bank. In der Halbzeit darfst du bis zu fünfmal wechseln, aber nur von der Bank. Die Reserve kannst du beim Aufstellen hochziehen. Frische Spieler sind um 1 stärker, und die Chemie deiner Startelf bleibt das ganze Spiel. Ein Trainer aus fünf bringt jedem mit gleicher Liga oder gleichem Land einen Punkt dazu. Ab dem Anpfiff steht die Chemie fest.'],
 opts:[['n','Team',[[5,'5 Spieler'],[11,'11 Spieler']],1],['z','Zeit',[[120,'2 Minuten'],[180,'3 Minuten'],[300,'5 Minuten']],1]],
 tot:g=>g.n+BANK[g.n][0]+BANK[g.n][1],
 start(g,o){g.v=5;g.hv=1;g.n=o.n;g.fs=forms5(o.n);g.bud=1000;g.z=o.z*1000;const e=v=>PT().map(()=>v);g.m=e(0);g.fo=e(0);g.sq=PT().map(()=>Array(this.tot(g)).fill(null));g.us=[];g.jo=e(1);g.op=e(null);g.rdy=e(0);g.cap=e(-1);g.ph='build';g.tu=0;g.c=LOCAL?null:mk(g.z)},
 deal5(g,i,k){const F=this.fr(g,i).f,o=[];
  for(const z of glueck()){const pos=k<g.n?F[k]:k===g.n?'TW':F[1+rnd(g.n-1)],mi=kMin(),c=PLAYERS.filter(p=>!p.x&&p.ev!=='goat'&&aktuell(p)&&p.r>=mi&&!g.us.includes(p.id)&&!o.some(x=>PLAYERS[x].n===p.n)&&kann(p,pos));
   if(c.length){const id=mischung(c,z).id;o.push(id);g.us.push(id)}}
  if(Math.random()<goatCh(g,F,k)){const p=goatFit(g,F,k);if(p){const d=o.findIndex(x=>PLAYERS[x].n===p.n);o[d<0?0:d]=p.id;g.us.push(p.id)}}
  o.forEach(id=>markSeen('kn',PLAYERS[id].n));return shuffle(o)},
 cnt:(g,i)=>g.sq[i].filter(Boolean).length,
 full(g,i){return !this.need(g,i)},
 // Aufstellung einer Partei darf gerade bearbeitet werden?
 may(g,p){return !g.rdy[p]&&(g.ph==='build'?!!g.c&&(!LOCAL||p===g.tu):g.ph==='brk'&&g.who.includes(p))},
 // Bis zu welchem Platz darf gerade gewechselt werden? In der Halbzeit ohne Reserve
 top:g=>g.n+BANK[g.n][0]+(g.ph==='brk'&&g.bk==='h'?0:BANK[g.n][1]),
 subs(g,p){if(g.ph!=='brk'||g.bk!=='h')return 0;const M=g.mt[g.mi],o=M[4][0].i[M[0]===p?0:1];return this.ids(g,p).filter(x=>x>=0&&!o.includes(x)).length},
 // Note aus der ersten Halbzeit, null für alle, die nicht gespielt haben
 nt(g,i,id){const M=g.mt?.[g.mi];if(!M?.[4][0]||!(g.ph==='sim'&&g.hf||g.ph==='brk'&&g.bk==='h')||!(id>=0))return null;const s=M[0]===i?0:M[1]===i?1:-1,q=s<0?-1:M[4][0].i[s].indexOf(id);if(q<0)return null;Live.ready(g);return Live.note(s,q,44.99)},
 pill:(v,t='')=>v==null?'':`<q class="${v>=7.5?'ng':v>=5.7?'ny':'nx'}">${t}${num(v.toFixed(1))}</q>`,
 // Wer kam für wen? Zuerst Tausch auf demselben Platz, der Rest der Reihe nach
 chg(g,i){const M=g.mt[g.mi],s=M[0]===i?0:1,o=M[4][0].i[s],w=g.hf?M[4][1].i[s]:this.ids(g,i),F=this.fr(g,i).f,left=[...o],inn=[];
  w.forEach((x,k)=>{const j=left.indexOf(x);if(j>=0)left.splice(j,1);else inn.push({k,x})});
  for(const c of inn){const j=left.indexOf(o[c.k]);if(j>=0)c.y=left.splice(j,1)[0]}for(const c of inn)c.y??=left.shift();
  return inn.map(c=>({...c,pos:F[c.k]}))},
 chl(g,ids){return `<div class="chs">${ids.map(i=>{const l=this.chg(g,i);const pl=(x,up,r)=>{const p=PLAYERS[x],v=this.nt(g,i,x);return `<span class="${up?'in':'ou'}">${xk(p)}<b><s>${up?'▲':'▼'}</s>${esc(p?short(p.n):'Jugend')}<small>Stärke ${r}${v!=null?' · '+this.pill(v,'Note '):''}</small></b></span>`};
  return `<div style="--c:${pc(i)}" data-k="ch${i}"><h3><b>${pn(i)}</b><span>${g.hf?`${l.length} Wechsel`:`${g.rdy[i]?'fertig · ':''}Wechsel ${l.length} / ${SUBS}`}</span></h3>${l.length?`<ul>${l.map(c=>`<li data-k="c${c.x}"><i>${c.pos}</i>${pl(c.x,1,this.er(g,c.x,c.pos))}${pl(c.y,0,PLAYERS[c.y]?.r??55)}</li>`).join('')}</ul>`:`<p>${g.hf||g.rdy[i]?'Keine Wechsel':'Noch kein Wechsel'}</p>`}</div>`}).join('')}</div>`},
 act(g,p,t,v){
  if(t==='skip')return g.ph==='sim'?this.adv(g):false;
  if(t==='again'){if(g.ph!=='table')return false;g.r=null;return this.brk(g,'a',range(N()))}
  if(t==='go'&&LOCAL&&g.ph==='build'&&!g.c){g.c=mk(g.z);return}
  if(t==='undo'&&g.rdy[p]&&!LOCAL&&['build','brk'].includes(g.ph)){g.rdy[p]=0;return}
  if(!this.may(g,p))return false;const q=g.sq[p],o=g.op[p],ok=k=>Number.isInteger(k)&&k>=0&&k<q.length;
  if(t==='done'){if(!this.full(g,p)||o)return false;if(this.trAn(g,p))return;g.rdy[p]=1;fx(g,'pop');return this.chk2(g)}
  if(t==='tr'){const w=g.tw||=[];
   // Dream-Team: frei wählbar aus den eigenen Trainern
   if(g.ph==='edit'){if(v==null){w[p]=w[p]?0:1;return}if(!this.trL(g,p).includes(v))return false;(g.tr||=[])[p]=v;w[p]=0;fx(g,'bid');return}
   // Draft: einer von fünf ist Pflicht, danach geht es sofort weiter
   if(!w[p]||!g.to?.[p]?.includes(v))return false;(g.tr||=[])[p]=v;w[p]=0;fx(g,'bid');return this.koop?this.fertig(g):this.act(g,p,'done')}
  if(t==='sw'&&Array.isArray(v)&&ok(v[0])&&ok(v[1])&&v[0]!==v[1]&&!o){const [a,b]=v;if(!q[a]&&!q[b])return false;
   // Halbzeit: nur die Bank darf rein, die Reserve ist gesperrt
   if(Math.max(a,b)>=this.top(g))return false;
   // In der Pause muss die Elf voll bleiben, Bank und Reserve dürfen frei umziehen
   if(g.ph==='brk'&&(!q[a]||!q[b])&&(a<g.n||b<g.n))return false;
   [q[a],q[b]]=[q[b],q[a]];if(this.subs(g,p)>SUBS){[q[a],q[b]]=[q[b],q[a]];fx(g,'no');return}fx(g,'pop');return}
  if(g.ph!=='build')return false;
  if(t==='form'&&!g.fo[p]&&g.fs.includes(v)){g.fo[p]=v;fx(g,'pop');return}
  if(t==='open'&&g.fo[p]&&!o&&ok(v)&&!q[v]&&(g.cap[p]>=0||v<g.n)){g.op[p]={k:v,o:this.deal5(g,p,v)};fx(g,'karten');return}
  if(t==='take'&&o?.o.includes(v)){q[o.k]=[v,0];if(g.cap[p]<0)g.cap[p]=v;this.drop(g,p,v);fx(g,'bid');return}
  if(t==='joker'&&o&&g.jo[p]){g.jo[p]=0;const k=o.k;const n=this.deal5(g,p,k);this.drop(g,p,-1);g.op[p]={k,o:n};fx(g,'karten');return}
  return false},
 // nicht gewählte Karten sind wieder für alle frei
 drop(g,p,v){const o=g.op[p]?.o||[];g.us=g.us.filter(x=>x===v||!o.includes(x));g.op[p]=null},
 // An einem Gerät wird nacheinander gebaut: jeder zieht aus dem vollen Stapel, sonst wäre der Letzte im Nachteil
 chk2(g){const w=g.ph==='build'?range(N()):g.who;
  if(g.ph==='build'&&LOCAL){if(g.rdy[g.tu]){this.close(g,g.tu);if(++g.tu<N()){g.c=null;g.us=[]}else this.reveal(g)}return}
  if(w.every(i=>g.rdy[i]||(!PT()[i].on&&g.ph==='brk')))g.ph==='build'?this.reveal(g):this.go(g)},
 // Zeit um: Lücken füllt der beste passende Bankspieler, sonst ein Jugendspieler
 close(g,i){if(!TRAIN[g.tr?.[i]]){const l=g.to?.[i]||shuffle(range(TRAIN.length));(g.tr||=[])[i]=l[rnd(l.length)]}if(g.tw)g.tw[i]=0;this.drop(g,i,-1);g.fo[i]||=g.fs[rnd(g.fs.length)];const q=g.sq[i],F=this.fr(g,i).f;
  for(let k=0;k<g.n;k++)if(!q[k]){let b=-1;for(let j=g.n;j<q.length;j++)if(q[j]&&this.er(g,q[j][0],F[k])>=60&&(b<0||this.er(g,q[j][0],F[k])>this.er(g,q[b][0],F[k])))b=j;if(b>=0){q[k]=q[b];q[b]=null}else q[k]=[-1,0]}},
 reveal(g){range(N()).forEach(i=>this.close(g,i));g.ph='show';g.c=null;g.r=mk(45000);fx(g,'pop')},
 // Wechsel in der Halbzeit gelten nur für dieses Spiel: Startelf merken und danach wieder herstellen
 elfMerk(g,who){g.s0||={};for(const i of who)g.s0[i]||=g.sq[i].map(x=>x&&[...x])},
 elfZur(g){for(const i in g.s0||{})g.sq[i]=g.s0[i];g.s0=null},
 brk(g,b,who){if(b==='h')this.elfMerk(g,who);g.bk=b;g.who=who;g.rdy=PT().map(()=>0);g.ph='brk';g.c=mk(LOCAL?90000:60000);fx(g,b==='h'?'halb':'pop')},
 go(g){if(g.bk==='a')return this.sim(g);if(g.bk==='m')return this.kick(g);g.hf=1;this.half(g,1);g.ph='sim';g.c=mk(this.dur(g));fx(g,'whistle')},
 adv(g){const w=[...g.mt[g.mi].slice(0,2)];if(!g.hf)return this.brk(g,'h',w);this.book(g);this.elfZur(g);g.mi++;if(g.mi>=g.mt.length){g.ph='table';g.c=null;g.r=mk(30000)}else if(N()===2)this.brk(g,'m',w);else this.kick(g)},
 tick(g){if(g.ph==='brk'&&!LOCAL&&g.who.every(i=>g.rdy[i]||!PT()[i].on)){this.go(g);return true}
  if(!g.c||!due(g.c))return false;
  if(g.ph==='build'){if(LOCAL){g.rdy[g.tu]=1;this.chk2(g)}else this.reveal(g);return true}
  if(g.ph==='brk'){this.go(g);return true}
  if(g.ph==='sim'){this.adv(g);return true}return false},
 right(g){return g.ph==='build'?'Team bauen':g.ph==='brk'?(g.bk==='h'?'Halbzeit':'Aufstellung'):g.ph==='sim'?`Spiel ${g.mi+1} / ${g.mt.length}`:''},
 // Was bringt ein Tausch von Platz a und b? c = Chemie, t = Team gesamt, v -> w = Stärke auf dem Platz f vorher und nachher
 swap(g,i,a,b){const n=g.n,F=this.fr(g,i).f,id=k=>g.sq[i][k]?.[0]??-1,x=this.ids(g,i),y=[...x];if(a<n)y[a]=id(b);if(b<n)y[b]=id(a);const c=this.chem(g,y,F,i)-this.chem(g,x,F,i),o=g.ph==='brk'&&g.bk==='h'?g.mt[g.mi][4][0].i[g.mt[g.mi][0]===i?0:1]:null,e=(v,k)=>this.er(g,v,F[k])+(o&&v>=0&&!o.includes(v)?FRISCH:0),A=z=>z.reduce((q,v,k)=>q+e(v,k),0),f=a<n?a:b;
  return{c,t:A(y)-A(x)+c,v:e(id(f),f),w:e(y[f],f),f}},
 // Vorschau beim Ziehen: beide Spieler mit Stärke und Chemie vor und nach dem Tausch, dazu das ganze Team
 vor(g,i,a,b){const n=g.n,F=this.fr(g,i).f,q=g.sq[i],x=this.ids(g,i),y=[...x],id=k=>q[k]?.[0]??-1;if(a<n)y[a]=id(b);if(b<n)y[b]=id(a);
  const el=this.elf0(g,i)?.ids,fest=!!el,c=z=>this.chem(g,z,F,i),p0=this.chemR(g,x,F,i),p1=this.chemR(g,y,F,i),c0=c(x),c1=c(y),r0=this.rating(g,i),t=q[a];let r1;q[a]=q[b];q[b]=t;try{r1=this.rating(g,i)}finally{q[b]=q[a];q[a]=t}
  const ra=k=>'◆'.repeat(k)+'◇'.repeat(3-k),bn=n+BANK[n][0],wo=k=>k<n?F[k]:k<bn?'Bank':'Reserve',pl=(k,z)=>{const v=id(k),P=PLAYERS[v];if(v===-1)return '';const e=m=>m<n?this.er(g,v,F[m])+(el&&v>=0&&!el.includes(v)?FRISCH:0):P?.r??55,ch=m=>fest||m>=n?'':`<i>${ra((m===k?p0:p1)[m])}</i>`,cl=z<n&&P?poK(P,F[z]):'';
   return `<div>${xk(P)}<b>${esc(P?short(P.n):'Jugend')}</b><span>${wo(k)} ${e(k)} ${ch(k)}</span><u>→</u><span class="nw ${cl}">${wo(z)} <strong>${e(z)}</strong> ${ch(z)}</span></div>`};
  const tm=(t,u,v,m='')=>`<span><small>${t}</small><b>${u===v?v+m:`${u} → <strong class="${v>u?'g':'r'}">${v}${m}</strong>`}</b>${u===v?'':`<em class="${v>u?'g':'r'}">${v>u?'+':'−'}${Math.abs(v-u)}</em>`}</span>`;
  return `${pl(a,b)}${pl(b,a)}<p>${tm('Team-Chemie',c0,c1)}${tm('Rating',r0,r1)}${tm('Gesamt',r0+c0,r1+c1)}</p>${fest&&(a<n)!==(b<n)?'<small class="fs">Im laufenden Spiel bleibt die Team-Chemie gleich</small>':''}`},
 // Alle Tauschpartner für den angetippten Spieler: passende zuerst (sub), dann Plätze auf dem Feld (pos), zuletzt alle übrigen (no)
 opts2(g,i){const d=UI.ds,q=g.sq[i];if(d==null||!q[d]||!this.may(g,i)||g.op[i])return null;
  const l=range(this.top(g)).filter(k=>k!==d&&q[k]&&(k<g.n||d<g.n)).map(k=>({k,...this.swap(g,i,d,k)})).sort((a,b)=>b.t-a.t),fit=o=>o.w>=60&&o.w>=o.v-12;
  const no=l.filter(o=>(d>=g.n||o.k>=g.n)&&!fit(o));
  return d<g.n?{sub:l.filter(o=>o.k>=g.n&&fit(o)),pos:l.filter(o=>o.k<g.n&&o.t>-4),no}:{sub:l.filter(fit),pos:[],no}},
 // j = wie stark der Platz jetzt besetzt ist, damit man sofort sieht, ob sich der Wechsel lohnt
 // Was wäre, wenn der gewählte Spieler d auf Platz k geht? Position, Stärke dort und wie gut das passt (2 stark, 1 geht, 0 kaum)
 tgt(g,i,d,k){const q=g.sq[i],n=g.n,F=this.fr(g,i).f;if(d>=n&&k>=n)return{z:1};const a=k<n?d:k,f=k<n?k:d;if(!q[a])return{z:g.ph==='brk'?0:1};
  const id=q[a][0],o=g.ph==='brk'&&g.bk==='h'?g.mt[g.mi][4][0].i[g.mt[g.mi][0]===i?0:1]:null,b=o&&id>=0&&!o.includes(id)?FRISCH:0,v=this.er(g,id,F[f])+b,r=(PLAYERS[id]?.r??55)+b;const h=k<n?q[k]:q[d],jz=h?this.er(g,h[0],F[f])+(o&&h[0]>=0&&!o.includes(h[0])?FRISCH:0):null;return{pos:F[f],v,j:jz,z:v>=r-3?2:v>=60&&v>=r-12?1:0}},
 sheet(g,i){const o=UI.dr?null:this.opts2(g,i);if(!o)return '';const d=UI.ds,q=g.sq[i],F=this.fr(g,i).f,p=PLAYERS[q[d][0]],nm=p?short(p.n):'Jugend',me=this.nt(g,i,q[d][0]),z=v=>v,dl=v=>`<u class="${z(v)>0?'g':z(v)<0?'r':''}">${z(v)>0?'+':z(v)<0?'−':'±'}${Math.abs(v)}</u>`;
  const row=o=>{const P=PLAYERS[q[o.k][0]];return `<button data-u="ds" data-v="${o.k}" data-n="${i}" data-k="sw${o.k}">${xk(P)}<b>${esc(P?short(P.n):'Jugend')}<small>${o.k<g.n?F[o.k]:P?.pos[0]||''} ${P?.r??55} · ${(v=>v!=null?this.pill(v,'Note '):o.k<g.n?'Feld':o.k<g.n+BANK[g.n][0]?'Bank':'Reserve')(this.nt(g,i,q[o.k][0]))}</small></b><span>${o.v} <i>→</i> <strong class="${o.w>o.v?'g':o.w<o.v?'r':''}">${o.w}</strong></span>${dl(o.c)}${dl(o.t)}</button>`};
  // Umzug zwischen Bank und Reserve, auch auf freie Plätze. Die Liste verdeckt am Handy die Bank, deshalb stehen die Plätze hier
  const bn=g.n+BANK[g.n][0],toB=d>=bn,mv=d>=g.n&&this.top(g)>bn?`<h4>${toB?'Auf die Bank setzen':'In die Reserve schieben'}</h4><div class="swb">${range(q.length).filter(k=>k>=g.n&&(k<bn)===toB).sort((a,b)=>!!q[a]-!!q[b]||a-b).map(k=>{const P=q[k]&&PLAYERS[q[k][0]];return `<button data-u="ds" data-v="${k}" data-n="${i}" data-k="mv${k}">${q[k]?`${xk(P)}<b>${esc(P?short(P.n):'Jugend')}</b><small>${P?.pos[0]||''} ${P?.r??55}</small>`:'<span class="pl">+</span><b>Frei</b><small>Platz</small>'}</button>`}).join('')}</div>`:'';
  return `<div class="swl" data-k="swl"><div class="swh"><h3>${d<g.n?`Wer soll für <em>${esc(nm)}</em> spielen?`:`Für wen soll <em>${esc(nm)}</em> rein?`}<small>${p?p.pos[0]:''} ${p?.r??55}${me!=null?' · '+this.pill(me,'Halbzeitnote '):''}</small></h3><button data-u="ds" data-v="${d}" data-n="${i}">Schließen</button></div>${g.ph==='edit'&&p?`<div class="twr"><button class="btn line" data-a="open" data-v="${d}" data-p="0">Andere Karte</button><button class="btn rot" data-a="raus" data-v="${d}" data-p="0">${MUELL}Rausnehmen</button></div>`:''}
   ${mv}<div class="swt"><span>${d<g.n?'Ersatz':'Raus geht'}</span><span>Stärke</span><span>Chemie</span><span>Gesamt</span></div><div class="swr">${o.sub.length?o.sub.map(row).join(''):`<p>${d<g.n?'Auf der Bank passt keiner richtig auf diese Position.':'Auf seiner Position ist gerade kein Platz für ihn.'}</p>`}${o.pos.length?`<h4>Oder Plätze auf dem Feld tauschen</h4>${o.pos.map(row).join('')}`:''}${o.no.length?`<h4>${d<g.n?'Andere Position, dort deutlich schwächer':'Hier wäre er deutlich schwächer'}</h4>${o.no.map(row).join('')}`:''}</div></div>`},
 // --- Anzeige ---
 slot(g,i,k,pos,st,cp){const x=g.sq[i][k],p=x&&PLAYERS[x[0]],ds=UI.ds,sel=ds!=null&&ds!==k&&g.sq[i][ds],may=this.may(g,i),brk=g.ph==='brk',lock=!may||g.op[i]||(brk&&!x&&!(sel&&ds>=g.n&&k>=g.n))||(!x&&!sel&&g.cap[i]<0&&k>=g.n);
  const e=x?pos?this.er(g,x[0],pos):p?.r??55:0,off=pos&&p&&!isMain(p,pos),c=sel&&may&&!g.op[i]?this.tgt(g,i,ds,k):null;
  return `<button class="sl ${x?'on':''} ${x?'cr':''} ${ds===k&&x?'ds':''} ${lock?'lk':''} ${c?['dm','cn','cn bst'][c.z]:''} ${c?.pos?'tg':''}" ${st?`style="${st}"`:''} data-u="ds" data-v="${k}" data-n="${i}" ${lock?'disabled':''} data-k="s${k}">${x?zk(x[0],'m',pos):'<span class="pl">+</span>'}${c?.pos?`<span class="tv ${c.j==null?'':c.v>c.j?'up':c.v<c.j?'dw':'eq'}">${c.j==null?c.pos:c.j+' →'} <strong>${c.v}</strong></span>`:x&&e!==(p?.r??55)?`<em class="${e>=88?'t':e<75?'l':''}">${e}</em>`:''}${x?this.pill(this.nt(g,i,x[0])):''}<b>${x?esc(p?short(p.n):'Jugend'):pos||(k===g.n?'TW':'Frei')}</b>${x?`<i class="${off?this.er(g,p.id,pos)>=p.r-8?'nb':'bad':''}">${pos?`<span class="po">${pos}</span>${brk&&g.bk==='h'&&this.nt(g,i,x[0])==null?'':`<span class="cx">${'◆'.repeat(cp[k])}${'◇'.repeat(3-cp[k])}</span>`}`:''}</i>`:''}</button>`},
 // Trainer: im Draft einer aus fünf, im Dream-Team jeder. Gleiche Liga oder gleiches Land bringt einen Chemiepunkt je Spieler
 trL:(g,i)=>g.ph==='edit'?meineTr().map(trI).filter(k=>k!=null):g.to?.[i]||[],
 // Team fertig gezogen, aber noch kein Trainer: fünf zufällige zur Wahl. Zurück geht es nicht, die fünf bleiben
 trAn(g,p){if(g.ph!=='build'||TRAIN[g.tr?.[p]])return false;(g.to||=[])[p]||=shuffle(range(TRAIN.length)).slice(0,5);(g.tw||=[])[p]=1;fx(g,'karten');return true},
 trC(g,i,t){const e=this.elf0(g,i),ids=e?e.ids:this.ids(g,i),F=e?e.F:this.fr(g,i).f,s=x=>this.chemR(g,ids,F,i,x).reduce((a,b)=>a+b,0);return s(t)-s(null)},
 trF:g=>g.ph!=='edit',
 trZ(g,i){const t=TRAIN[g.tr?.[i]],c=t?this.trC(g,i,t):0;if(!t&&this.trF(g))return '';
  return `<button class="trn ${t?'an':''}" data-a="tr" data-v="null" data-p="${i}" ${this.trF(g)||!this.may(g,i)?'disabled':''}><i>Trainer</i>${t?`${flag(t.nat)}<b>${esc(t.n)}</b><span>${LIGN[t.lg]}</span><em>${c?'+'+c:'0'} Chemie</em>`:'<b>Auswählen</b><span>bringt Chemie</span>'}</button>`},
 trW(g,i){if(!g.tw?.[i])return '';const ed=g.ph==='edit',l=this.trL(g,i).map(k=>[k,TRAIN[k],this.trC(g,i,TRAIN[k])]).sort((a,b)=>b[2]-a[2]);
  return `<div class="ov ofr"><div class="panel"><div class="ofh"><div><small>Bringt allen aus seiner Liga oder seinem Land einen Chemiepunkt</small><h2>${ed?'Deine Trainer':'Such dir deinen Trainer aus'}</h2></div>${ed?`<button class="btn dark" data-a="tr" data-v="null" data-p="${i}">Zu</button>`:g.c?secs(g.c):''}</div><div class="trl ${ed?'':'trd'}">${l.map(([k,t,c])=>`<button data-a="tr" data-v="${k}" data-p="${i}" class="${g.tr?.[i]===k?'on':''}">${flag(t.nat)}<b>${esc(t.n)}</b><span>${LIGN[t.lg]}</span><em class="${c?'g':''}">${c?'+'+c:'0'}</em></button>`).join('')}</div>${ed?`${l.length?'':'<p class="hint">Du hast noch keinen Trainer. Hol dir einen vom Markt.</p>'}<h3>Heute auf dem Trainermarkt</h3><div class="trl trm">${vMarkt(k=>this.trC(g,i,TRAIN[k]))}</div>${muz(K.mu)}`:'<p class="hint">Danach geht es los.</p>'}</div></div>`},
 board(g,i){const o=this.fr(g,i),cp=this.chemP(g,this.ids(g,i),o.f,i),[bn,rs]=BANK[g.n],s=this.str(g,i),d=UI.ds!=null&&g.sq[i][UI.ds],p=d&&PLAYERS[d[0]],op=this.opts2(g,i);
  return `<div class="bd ${op?'sel':''}" style="--c:${pc(i)}"><div class="bdi">${p?`<b>${esc(p.n)}</b>${p.key||p.st?wknopf(p):''}${sideList(p,g.n===5?eff5:effR).map(([a,r],k)=>`<span class="${k?'':'h'}">${a} ${r}</span>`).join('')}<small class="tgs">${op?UI.ds<g.n?'Feld: so stark wäre er dort. Bank: so stark wäre der Ersatz.':'Die Zahlen zeigen, wie stark er dort wäre.':tags(p)||'Ausgeglichener Spieler'}</small>`:`<b>${pn(i)}</b><span>${g.fo[i]} · ${o.tac.n}</span><span>Rating ${s.avg}</span><span>Chemie ${s.ch} / ${g.n*3}</span><strong>${s.all}</strong>`}</div>${this.trZ(g,i)}${(e=>this.chemV(g,e?e.ids:this.ids(g,i),e?e.F:o.f))(this.elf0(g,i))}${g.ph==='brk'&&g.bk==='h'?'<p class="lgd"><em>85</em> Stärke <q class="ny">6,4</q> Note 1. Halbzeit</p>':''}
   <div class="pitch bp ${g.n===5?'five':''}">${o.f.map((q,k)=>this.slot(g,i,k,q,`left:${o.xy[k][0]}%;top:${o.xy[k][1]}%`,cp)).join('')}</div>
   <h3>Bank</h3><div class="bk">${range(bn).map(k=>this.slot(g,i,g.n+k)).join('')}</div>${this.top(g)>g.n+bn?`<h3>Reserve <small>zählt nicht zum Rating</small></h3><div class="bk">${range(rs).map(k=>this.slot(g,i,g.n+bn+k)).join('')}</div>`:g.sq[i].length>g.n+bn?'<p class="hint">Die Reserve darf in der Halbzeit nicht rein.</p>':''}</div>${this.sheet(g,i)}${this.trW(g,i)}`},
 // Fünf Karten zur Auswahl, groß wie im echten Spiel. Der Hintergrund nimmt die Farbe der besten Karte an
 offer5(g,i){const o=g.op[i];if(!o)return '';const F=this.fr(g,i).f,st=o.k<g.n,pos=st?F[o.k]:null,ids=this.ids(g,i),c0=this.chem(g,ids,F,i),l=o.o.map(x=>PLAYERS[x]),b=[...l].sort((a,b)=>b.r-a.r)[0];
  return `<div class="ov ofr wah" style="${kvar(b)}"><div data-k="of${o.o.join('.')}"><header><div><small>${g.cap[i]<0?'Dein Kapitän':st?'Startelf':o.k<g.n+BANK[g.n][0]?'Bank':'Reserve'}</small><h2>${pos?POSN[pos]:o.k===g.n?'Torwart':'Freie Position'}</h2></div>${secs(g.c)}</header><div class="fu">${l.map((p,q)=>{const n=[...ids];if(st)n[o.k]=p.id;const up=st?this.chem(g,n,F,i)-c0:0,sl=sideList(p).filter(x=>x[0]!==(pos||p.pos[0])).slice(0,3),t=topStil(p);
   return `<button data-a="take" data-v="${p.id}" data-p="${i}" data-k="d${p.id}" style="animation-delay:${q*.06}s" aria-label="${esc(p.n)}, ${p.r}"><span class="sch">${karte(p,'p',st&&this.er(g,p.id,pos)<p.r?'':pos||'')}</span><span class="np">${st&&this.er(g,p.id,pos)<p.r?`<b class="tg">${pos} ${this.er(g,p.id,pos)}</b>`:sl.map(x=>x[0]).join(', ')}</span>${t?`<span class="tg">${t}</span>`:''}${wknopf(p)}${st?`<span class="ch ${up>0?'':'o'}">${up>0?'Chemie +'+up:'Chemie '+up}</span>`:''}</button>`}).join('')}</div><p class="pkh">Gedrückt halten zeigt dein Team</p>${g.jo[i]?btn('Fünf neue Karten (einmal)','joker',null,'line',i):''}</div></div>`},
 // Fünf Formationen zur Auswahl, für alle dieselben
 forms(g,i){const b=([k,o])=>`<button data-a="form" data-v="${k}" data-p="${i}"><svg viewBox="0 0 100 100" aria-hidden="true">${o.xy.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="6.500" fill="${j?pc(i):'#f3df9a'}"/>`).join('')}</svg><b>${k}</b><strong>${o.tac.n}</strong><span>${o.tac.d}</span></button>`;
  return `<div class="dh"><h2>Wähle deine Formation</h2></div><div class="fms">${g.fs.map(k=>b([k,FORM[g.n][k]])).join('')}</div>`},
 view(g){if(g.ph!=='build'&&g.ph!=='brk')return G.kader.view.call(this,g);
  const T=this.tot(g),b=g.ph==='build',w=b?range(N()):g.who,i=LOCAL?(b?g.tu:g.who.find(x=>!g.rdy[x])??-1):MU();
  const row=tiles(q=>({hl:!!g.rdy[q],sub:b?`${this.cnt(g,q)} / ${T} Spieler`:w.includes(q)?g.rdy[q]?'bereit':'stellt auf …':'schaut zu',tag:g.rdy[q]?'fertig':''}));
  if(LOCAL&&b&&!g.c)return `<div class="cover cut" style="--c:${pc(i)}">${jersey(pc(i),PT()[i].num,PT()[i].pat)}<h2>${pn(i)} baut sein Team</h2><p>Die Zeit läuft ab deinem Tippen.</p>${btn('Los','go',null,'gold')}</div>`;
  const M=g.mt?.[g.mi],sc=M&&!b&&g.bk==='h'?vZwi(M):'';
  const top=`${sc}<div class="bdt">${b?`<b>${i>=0?this.cnt(g,i):0} / ${T}</b>`:`<b>${g.bk==='h'?i>=0&&w.includes(i)?`Wechsel ${this.subs(g,i)} / ${SUBS}`:'Halbzeit':'Aufstellung'}</b>`}${bar(g.c)}<span class="clk" data-clk="${g.c.i}|${g.c.a}|${g.c.r}|${g.c.d}">${clk(left(g.c))}</span></div>`;
  // Zuschauer sehen beide Teams live, in der Halbzeit samt Wechseln
  if(i<0||!w.includes(i)){const h=!b&&g.bk==='h';return `${top}<p class="hint">${h?'Du siehst live, wer wie wechselt.':'Die anderen stellen gerade auf.'}</p>${h?this.chl(g,w):''}${b?'':`<div class="zs">${h?'<p class="lgd"><em>85</em> Stärke <q class="ny">6,4</q> Note 1. Halbzeit</p>':''}${this.duels(g,w,1)}</div>`}${row}`}
  if(b&&!g.fo[i])return top+this.forms(g,i)+row;
  if(UI.dk!==g.ph+i){UI.dk=g.ph+i;UI.ds=null}
  const hint=g.rdy[i]?'Abgegeben. Warte auf die anderen.':b?g.cap[i]<0?'Tippe auf einen Platz auf dem Feld. Der erste wird dein Kapitän.':this.full(g,i)?'Startelf steht. Fülle noch Bank und Reserve oder gib ab.':'Tippe auf einen freien Platz. Zum Tauschen Spieler kurz halten und ziehen.':g.bk==='h'?this.subs(g,i)>=SUBS?'Alle fünf Wechsel sind verbraucht. Umstellen und zurücktauschen geht noch.':'Spieler kurz halten und ziehen oder antippen. Wer von der Bank kommt, ist frisch und um 1 stärker. Deine Chemie bleibt, wie sie ist.':'Spieler kurz halten und auf den neuen Platz ziehen oder antippen.';
  return `${top}<p class="hint">${hint}</p>${this.board(g,i)}${g.rdy[i]?LOCAL?'':btn('Doch noch ändern','undo',null,'line',i):`<button class="btn gold" data-a="done" data-v="null" data-p="${i}" ${this.full(g,i)&&!g.op[i]?'':'disabled'}>${b?'Team abgeben':g.bk==='h'?'Weiter in die 2. Halbzeit':'Anpfiff'}</button>`}${row}${this.offer5(g,i)}`},
 frame(g){const c=$('[data-clk]');if(c){const [i,a,r,d]=c.dataset.clk.split('|').map(Number),l=left({i,a,r,d});c.textContent=clk(l);c.classList.toggle('low',l<20000)}G.kader.frame.call(this,g)}};
const clk=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// ===== Spieler ziehen und ablegen =====
// Maus und Finger: auf dem Spieler losziehen, er folgt sofort. Gescrollt wird neben den Spielern, am Rand scrollt die Seite beim Ziehen mit.
{let d=null,drop=-1e4;const HOLD=180,LIFT=30;
 const slotAt=(x,y)=>{let b=null,bd=58;document.querySelectorAll('.sl').forEach(e=>{const r=e.getBoundingClientRect(),q=Math.hypot(r.x+r.width/2-x,r.y+r.height/2-y);if(q<bd){bd=q;b=e}});return b};
 const live=()=>d&&S?.g&&S.g.sq?.[d.i]?.[d.k]?.[0]===d.id&&G[S.g.k].may?.(S.g,d.i)&&!S.g.op[d.i];
 const aim=()=>{const e=slotAt(d.x,d.y-(d.m?0:LIFT)),k=e&&+e.dataset.n===d.i&&!e.disabled?+e.dataset.v:-1;document.querySelectorAll('.sl.hv').forEach(x=>x!==e&&x.classList.remove('hv'));d.to=k>=0&&k!==d.k?k:-1;if(d.to>=0)e.classList.add('hv');
  if(d.vz!==d.to){d.vz=d.to;const o=d.to>=0&&(d.k<S.g.n||d.to<S.g.n);d.vo.innerHTML=o?G[S.g.k].vor(S.g,d.i,d.k,d.to):`<p class="hw">Zieh ${esc(d.nm)} auf einen anderen Spieler, dann siehst du hier Stärke und Chemie</p>`;d.vo.classList.toggle('an',o)}
  // Die Vorschau weicht nach unten aus, wenn der Finger oben im Bild ist
  {const u=d.un?d.y<330:d.y<250;if(u!==!!d.un){d.un=u;d.vo.style.cssText=u?`top:auto;bottom:${($('.bin')?.offsetHeight||0)+10}px`:''}}
  const g=S.g,t=d.to>=0?G[g.k].tgt(g,d.i,d.k,d.to):null,own=t?.pos&&d.to<g.n;d.gh.style.translate=`${d.x}px ${d.y}px`;d.gh.className='gh'+(own?t.j==null?[' z0',' z1',' z2'][t.z]:t.v>t.j?' z2':t.v<t.j?' z0':' z1':'');d.gh.lastChild.textContent=own?t.j==null?`${t.pos} ${t.v}`:`${t.v} statt ${t.j}`:d.to>=g.n?(d.to<g.n+BANK[g.n][0]?'Bank':'Reserve'):d.nm};
 const loop=()=>{if(!d?.on)return;if(!live())return end(0);// Liegt schon ein Platz unter dem Spieler, bleibt die Seite stehen, sonst liefe er beim Zielen weg,
  // oder zieht nur ganz langsam weiter. Je näher am Rand, desto schneller. Nach unten läuft sie auch über dem Papierkorb weiter
  const jz=performance.now(),dt=Math.min(40,jz-(d.lt||jz)),h=innerHeight-($('.bin')?.offsetHeight||0),auf=d.to>=0,mo=auf?64:90,mu=auf?70:130,q=d.y<mo?-Math.min(1,(mo-d.y)/mo):d.y>h-mu?Math.min(1,(d.y-h+mu)/mu):0;d.lt=jz;
  if(q){d.sr=(d.sr||0)+Math.sign(q)*(50+950*q*q)*dt/1000;const g=Math.trunc(d.sr);if(g){d.sr-=g;scrollBy(0,g)}}else d.sr=0;aim();$('.bin')?.classList.toggle('hv',inBin2(d));d.raf=requestAnimationFrame(loop)};
 const start=()=>{if(!d||d.on)return;if(!live()){d=null;return}d.on=1;UI.ds=d.k;UI.dr=1;const gh=document.createElement('div');gh.append(d.el.querySelector('.face,.ka').cloneNode(true),document.createElement('span'));const vo=document.createElement('div');vo.className='vor';document.body.append(gh,vo);d.gh=gh;d.vo=vo;document.documentElement.classList.add('drg');snd.pop();render();loop()};
 const inBin2=q=>{const b=$('.bin');return !!b&&q.y>=b.getBoundingClientRect().top};
 const end=ok=>{if(!d)return;clearTimeout(d.t);const q=d;if(q.on){cancelAnimationFrame(q.raf);if(ok&&live())aim();const weg=ok&&live()&&inBin2(q),to=ok&&live()&&!weg?q.to:-1;d=null;q.gh.remove();q.vo.remove();document.documentElement.classList.remove('drg');document.querySelectorAll('.sl.hv').forEach(x=>x.classList.remove('hv'));UI.ds=null;UI.dr=0;drop=performance.now();if(weg){snd.tap?.();send('raus',q.k,LOCAL?q.i:undefined)}else if(to>=0)send('sw',[q.k,to],LOCAL?q.i:undefined);render()}else d=null};
 document.addEventListener('pointerdown',e=>{if(d){if(e.pointerId!==d.pid)end(0);return}if(e.button||S?.ph!=='game'||!['draft','cup',...KMS].includes(S.g?.k))return;const el=e.target.closest?.('.sl.on');if(!el||el.disabled)return;const i=+el.dataset.n,k=+el.dataset.v,c=S.g.sq?.[i]?.[k];if(!c)return;
  d={el,i,k,id:c[0],nm:el.querySelector('b').textContent,pid:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,to:-1,m:e.pointerType==='mouse'};if(!d.m)d.t=setTimeout(start,HOLD)});
 document.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.pid)return;d.x=e.clientX;d.y=e.clientY;if(!d.on&&Math.hypot(d.x-d.x0,d.y-d.y0)>6){clearTimeout(d.t);start()}});
 document.addEventListener('pointerup',e=>{if(!d||e.pointerId!==d.pid)return;d.x=e.clientX;d.y=e.clientY;
  // Nur gehalten, nicht bewegt: zählt als Antippen
  const tap=d.on&&Math.hypot(d.x-d.x0,d.y-d.y0)<8,q=d;end(!tap);if(tap){UI.ds=q.k;render()}});
 document.addEventListener('pointercancel',e=>{if(d&&e.pointerId===d.pid)end(0)});
 document.addEventListener('touchmove',e=>{if(d?.on&&e.cancelable)e.preventDefault()},{passive:false});
 document.addEventListener('click',e=>{if(performance.now()-drop<350){drop=-1e4;e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.sl'))e.preventDefault()});
 document.addEventListener('dragstart',e=>{if(e.target.closest?.('.sl'))e.preventDefault()});
 addEventListener('blur',()=>end(0))}
// ===== Karte gedrückt halten: Die Auswahl verschwindet, darunter sieht man Team und Bank. Loslassen holt sie zurück =====
{let t=0,on=0,x=0,y=0,sy=0,bis=-1e4;const H=document.documentElement;
 // Am PC: Wer die Bildlaufleiste zieht, hält keine Karte
 const leiste=e=>{const q=e.target,r=q.getBoundingClientRect();return q.matches('.kgr')||e.clientX>r.left+q.clientLeft+q.clientWidth&&q.scrollHeight>q.clientHeight};
 const zeig=()=>{const b=$('.bd');if(!b||!$('.ofr'))return;on=1;sy=scrollY;H.classList.add('peek');const r=b.getBoundingClientRect(),z=Math.min(1,(innerHeight-16)/r.height);
  b.style.transformOrigin='50% 0';b.style.transform=`translateY(${8-r.top}px) scale(${z})`;navigator.vibrate?.(12)};
 const weg=()=>{clearTimeout(t);t=0;if(!on)return;on=0;bis=performance.now();H.classList.remove('peek');const b=$('.bd');if(b){b.style.transform='';b.style.transformOrigin=''}scrollTo(0,sy)};
 document.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button||!e.target.closest('.ofr')||e.target.closest('[data-a="joker"],[data-a="px"]')||leiste(e))return;x=e.clientX;y=e.clientY;clearTimeout(t);t=setTimeout(zeig,230)});
 document.addEventListener('pointermove',e=>{if(t&&!on&&Math.hypot(e.clientX-x,e.clientY-y)>9){clearTimeout(t);t=0}});
 for(const n of ['pointerup','pointercancel','blur'])(n==='blur'?window:document).addEventListener(n,weg);
 // Nach dem Halten zählt das Loslassen nicht als Tippen, und die Seite scrollt währenddessen nicht weg
 document.addEventListener('click',e=>{if(performance.now()-bis<350&&e.target.closest('.ofr')){e.stopImmediatePropagation();e.preventDefault()}},true);
 document.addEventListener('touchmove',e=>{if(on)e.preventDefault()},{passive:false});
 document.addEventListener('contextmenu',e=>{if(e.target.closest('.ofr'))e.preventDefault()})}
