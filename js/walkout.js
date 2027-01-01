// ===== Pack öffnen: Aufreißen, Walkout und Effekte je Kartenart =====
// Stufe 0 normal, 1 Gold ab 80 und Sonderkarten unter 86 (die laden sich kurz auf und drehen sich um), 2 Walkout (ab 86), 3 großer Walkout (ab 92), 4 The GOATs
const sonder=p=>!!(p.ev||p.ik||p.he),wStufe=p=>p.ev==='goat'?4:p.r>=92?3:p.r>=86?2:sonder(p)||p.r>=80?1:0;
// Reihenfolge im Pack: Sonderkarten immer vor normalen, auch mit kleinerem Rating. Darunter zählt das Rating
const wRang=p=>(p.ev==='goat'?2e3:sonder(p)?1e3:0)+p.r;
// Wann was kommt, in Sekunden: Flagge (da geht es aus dem Tunnel ins Stadion), Position, Verein, Karte
const WZ=[[0,0,0,.95],[0,0,0,1.05],[2.4,4.2,5.7,7.2],[2.6,4.6,6.3,8],[4.2,6.4,8.3,10.2]];
// Events, Icons und Heroes: erst Zeichen und Name, danach Flagge, Position, Verein
const wzt=p=>{const s=wStufe(p),z=WZ[s];return s>1&&s<4&&evName(p)?z.map(x=>x+.8):z};
// Danach steht die Karte verdeckt da und lädt sich auf: so lange dauert es, bis sie aufspringt
const wLad=p=>{const s=wStufe(p);return s>3?3:s>1?sonder(p)||s>2?2.6:1.8:sonder(p)?1.7:0},wKn=[.3,.56,.78];
const WF={go:['#ffe9a8','#e9b93c'],si:['#fff','#b9c5d1'],br:['#ffd2a8','#c98450'],ik:['#fffbe8','#f0cf7a','#c99a35'],he:['#ffd04a','#ff7a1a','#19c9d6'],eis:['#fff','#cfefff','#8fd4ff','#e9faff'],riot:['#ffd08a','#ff6a3c','#e5212b'],blitz:['#fff27d','#b27bff','#ffd21f'],tw:['#ffeaa0','#e9c24d'],ruhm:['#ffe9a8','#f0cb62','#3fbf85'],otw:['#ffc98a','#ff8a1c','#fff'],zuk:['#7df3ff','#ff5cc0','#fff'],grusel:['#a6ff3a','#d9ff7a','#7a3bb8'],ko:['#fff','#9db4ff','#5a7bff'],hof:['#ffe6d4','#ffc2a0','#d98a72'],pro:['#35e6ff','#b9fbff'],pl:['#3dffa0','#ff2882','#04f5ff'],fest:['#fff','#ff4a5a','#3fbf6a'],goat:['#fffbd8','#ffc63a','#ff5a14','#ffe28a']};
const Walk={t:[],an(p){const s=wStufe(p),z=wzt(p),ld=wLad(p),W=(f,t)=>this.t.push(setTimeout(f,t*1000));this.aus();this.p=p;this.s=s;this.t0=performance.now();this.auf=0;this.P=[];this.Q=[];this.B=null;this.la=[z[3],ld];this.ev0=s>1&&evName(p)?(s>3?1.2:1):0;Szene.an(p,z,ld,s);snd.riss();
  if(s>1){snd.tunnel(z[0]);for(let i=0;i<8;i++)W(()=>snd.lampe(i),.95+i*.13);W(()=>{snd.stille();snd.raus();snd.trommel(z[3]-z[0]-.2);this.st=1;Ton.lauf()},z[0]);for(const i of [0,1,2])W(()=>snd.flamme(),z[i]+.1);W(()=>{this.st=0;Ton.lauf()},z[3]);for(const i of [0,1,2])W(()=>{snd.schlag(i);this.ring(.55)},z[i]);if(this.ev0)W(()=>{snd.donner();snd.schlag(0);this.ring(1);this.ring(.6,9)},this.ev0+.25)}
  if(ld){
   // Aufladen: drei Risse, dann ein Moment Stille, dann der Knall
   W(()=>{snd.stille();snd.ladung(ld-.34)},z[3]);wKn.forEach((k,i)=>W(()=>{snd.riss2(i);this.ring(.35+.2*i);if(/blitz|goat|riot/.test(kdes(p))){const c=$('#wfx');c&&this.blitz(c.clientWidth,c.clientHeight)}},z[3]+ld*k))}else W(()=>snd.steig(),.1);if(s>3){for(const t of [.9,1.7,2.3])W(()=>{snd.donner();const c=$('#wfx');c&&this.blitz(c.clientWidth,c.clientHeight)},t);}
  W(()=>this.zeig(),z[3]+ld);requestAnimationFrame(()=>this.bild())},
 // Karte aufdecken, auch vorzeitig durch Antippen
 zeig(){if(this.auf)return;this.t.forEach(clearTimeout);this.t=[];this.auf=performance.now();this.st=this.s>1?1:0;Ton.lauf();snd.stille();if(this.la[1])snd.bumm();if(this.s>1){snd.flamme();snd.raus()}snd.pack(this.s);if(this.s>3)this.t.push(setTimeout(()=>snd.titel(),900));const o=UI.po;if(o){o.f=1;render()}this.B=null;this.knall();if(this.s>1){this.ring(1.5);this.ring(1.1,7);this.ring(.8,15);
   // Zweite Welle, wenn die Karte aufspringt
   this.t.push(setTimeout(()=>{this.ring(1);this.knall(.6)},420))}},
 aus(){this.st=0;Ton.lauf();this.t.forEach(clearTimeout);this.t=[];this.P=[];this.Q=[]},
 // Druckwelle. st = Stärke, w = Bilder Verzögerung
 ring(st=1,w=0){(this.Q||=[]).push({r:20,st,w,l:1})},
 knall(m=1){const c=$('#wfx');if(!c)return;const d=kdes(this.p),F=WF[d],n=Math.round([16,34,sonder(this.p)?120:80,160,260][this.s]*m),w=c.clientWidth,h=c.clientHeight;
  for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(1.5+Math.random()*5.5)*(this.s>1?1.35:1);this.P.push({x:w/2,y:h*.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.1-1,g:.045,l:1,d:.008+Math.random()*.01,r:1.5+Math.random()*3.2,c:F[i%F.length],k:d==='eis'||d==='fest'?'e':i%3?'p':'s',w:Math.random()*6})}},
 // Dauerhafte Teilchen, solange die Karte steht
 neu(w,h){const d=kdes(this.p),F=WF[d],c=F[rnd(F.length)],q=this.s>1,o={l:1,c,w:Math.random()*6,g:0};if(!q&&Math.random()<.75)return;
  if(d==='goat')for(let i=0;i<2;i++)this.P.push({...o,c:F[rnd(4)],x:Math.random()*w,y:h+6,vx:-.8+Math.random()*1.6,vy:-2-Math.random()*4,d:.006,r:1+Math.random()*3.2,k:Math.random()<.7?'g':'s'});
  else if(d==='eis'||d==='fest')this.P.push({...o,x:Math.random()*w,y:-8,vx:-.4+Math.random()*.8,vy:.7+Math.random()*1.5,d:.0035,r:1.5+Math.random()*4,k:'e'});
  else if(d==='riot'||d==='grusel')this.P.push({...o,x:Math.random()*w,y:h+6,vx:-.6+Math.random()*1.2,vy:-1.6-Math.random()*2.6,d:.008,r:1+Math.random()*2.6,k:'g'});
  else if(/^(ik|tw|ruhm|hof|zuk|ko|pl)$/.test(d)||this.s>2)this.P.push({...o,x:Math.random()*w,y:-8,vx:-.5+Math.random(),vy:1+Math.random()*1.6,d:.004,r:2+Math.random()*3,k:'s'});
  else if(d==='he')this.P.push({...o,x:Math.random()*w,y:h+10,vx:1.1,vy:-5-Math.random()*4,d:.012,r:1.4,k:'l'});
  else if(Math.random()<.4)this.P.push({...o,x:w/2+(Math.random()-.5)*300,y:h*.45+(Math.random()-.5)*400,vx:0,vy:-.3,d:.018,r:1.5+Math.random()*2,k:'p'})},
 blitz(w,h){const x=Math.random()<.5?w*(.02+Math.random()*.18):w*(.8+Math.random()*.18),l=[[x,-5]];let a=x,b=-5;while(b<h*.95){a+=(Math.random()-.5)*46;b+=16+Math.random()*26;l.push([a,b])}this.B={l,z:1}},
 bild(){const c=$('#wfx'),o=UI.po;if(!c||!o||o.s!==1){this.P=[];return}const dpr=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);const ruh=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const sek=(performance.now()-this.t0)/1000,_=Szene.bild(sek,this.auf?(this.auf-this.t0)/1000:0,ruh),q=this.auf||!this.la[1]?0:clamp((sek-this.la[0])/this.la[1],0,1),cy=h*.455,F=WF[kdes(this.p)];
  // Event-Wetter läuft schon, sobald das Zeichen da ist
  if(!this.auf&&!ruh&&this.ev0&&sek>this.ev0&&q<.86&&this.P.length<50)this.neu(w,h);
  // Die verdeckte Karte saugt Licht ein und es bricht aus den Rissen
  if(q>.03&&q<.86&&!ruh){for(let i=0;i<1+q*4;i++){const a=Math.random()*6.283,r=Math.max(w,h)*(.38+Math.random()*.25),v=7+q*10;this.P.push({x:w/2+Math.cos(a)*r,y:cy+Math.sin(a)*r,vx:-Math.cos(a)*v,vy:-Math.sin(a)*v,g:0,l:1,d:v/r*1.12,r:1+Math.random()*1.6,c:F[rnd(F.length)],k:'l',w:0})}
   const n=Math.floor(q*13);x.save();x.translate(w/2,cy);x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=i*2.4+sek*.35*(i%2?1:-1),L=h*(.22+.5*q)*(.75+.25*Math.sin(sek*9+i*2)),b=.035+.05*q,g=x.createLinearGradient(0,0,Math.cos(a)*L,Math.sin(a)*L);g.addColorStop(0,F[i%F.length]);g.addColorStop(1,F[i%F.length]+'00'.slice(0,F[i%F.length].length>4?2:1));x.globalAlpha=.16+.34*q;x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-b)*L,Math.sin(a-b)*L);x.lineTo(Math.cos(a+b)*L,Math.sin(a+b)*L);x.fill()}x.restore()}
  for(const r of this.Q||[]){if(r.w-->0)continue;r.r+=(Math.max(w,h)*.95-r.r)*.055+2;r.l-=.026;if(r.l<=0)continue;x.globalAlpha=Math.min(1,r.l*1.2)*Math.min(1,r.st);x.strokeStyle=F[0];x.lineWidth=Math.max(.5,22*r.st*r.l*r.l);x.beginPath();x.arc(w/2,cy,r.r,0,7);x.stroke()}this.Q=(this.Q||[]).filter(r=>r.l>0);x.globalAlpha=1;
  if(this.auf&&!ruh){if(this.P.length<190)this.neu(w,h);if(/blitz|goat/.test(kdes(this.p))&&(!this.bz||performance.now()-this.bz>900+Math.random()*900)){this.bz=performance.now();this.blitz(w,h);snd.donner()}}
  if(this.B){const z=this.B.z;x.globalAlpha=z;for(const [q,f] of [[9,'#ffb52e44'],[3.2,'#ffd35c'],[1.2,'#fffbe0']]){x.strokeStyle=f;x.lineWidth=q;x.beginPath();this.B.l.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}if((this.B.z-=.055)<=0)this.B=null}
  for(const p of this.P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.w+=.08;p.l-=p.d;if(p.l<=0)continue;x.globalAlpha=Math.min(1,p.l*1.6);x.fillStyle=p.c;x.beginPath();
   if(p.k==='e'){for(let i=0;i<6;i++){const a=p.w*.3+i*1.047,r=p.r*(i%2?1:1.5);x[i?'lineTo':'moveTo'](p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)}x.fill()}
   else if(p.k==='s'){x.save();x.translate(p.x,p.y);x.rotate(p.w);x.scale(1,Math.cos(p.w*1.7));x.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);x.restore()}
   else if(p.k==='l'){x.strokeStyle=p.c;x.lineWidth=p.r;x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*9,p.y-p.vy*9);x.stroke()}
   else{x.arc(p.x,p.y,p.r,0,7);x.fill();if(p.k==='g'){x.globalAlpha*=.25;x.beginPath();x.arc(p.x,p.y,p.r*3,0,7);x.fill()}}}
  x.globalAlpha=1;this.P=this.P.filter(p=>p.l>0&&p.y<h+30);requestAnimationFrame(()=>this.bild())}};
// Rückseite: trägt die Form und Farben ihrer Art, verrät also schon etwas. Die Risse wachsen in drei Schüben
const wRuck=(p,ri)=>`<span class="wrk d-${kdes(p)}" style="${kvar(p)}"><i></i>${zei(kdes(p))}${ri?`<svg class="wrs" viewBox="0 0 100 140" aria-hidden="true">${['M50 70L41 58L45 46L33 31L36 18L28 4','M50 70L62 77L60 91L74 103L71 118L80 137','M50 70L38 79L29 77L18 90L3 92','M50 70L60 57L73 59L80 44L97 38','M50 70L47 86L54 99L45 114L49 139','M50 70L54 52L48 37L57 22L53 2'].map((d,i)=>`<path d="${d}" pathLength="1" style="--n:${wKn[i>>1]}"/>`).join('')}</svg>`:''}</span>`;
function vWalk(o){const b=PLAYERS[o.c[0].id],s=wStufe(b),z=wzt(b),l=akv(b),g=s>1,ld=wLad(b);
 const st=(w,i)=>`<span class="wh" style="--w:${w}s;--d:${(i<2?z[i+1]-z[i]:z[3]-z[2])}s">`;
 return `<button class="wlk ${o.f?'fer':''} s${s} d-${kdes(b)}" data-u="kpo" data-k="po1" style="--t:${z[3]}s;--ld:${ld}s" aria-label="${o.f?`${esc(b.n)}, ${b.r}`:'Pack öffnet sich'}">${o.f?`<span class="ray"></span><span class="wbl"></span>${g?'<span class="glo"></span><span class="wsl"></span>':''}<span class="wka">${wRuck(b)}<span class="wvo"><span class="wsw">${karte(b,'g')}<span class="wgl"></span></span></span></span><span class="wna"><b>${esc(b.n)}</b>${evName(b)?`<small>${evName(b)}</small>`:''}</span>`
  :`${g&&evName(b)?`<span class="wev" style="--w:${g?(s>3?1.2:1):0}s;--d:${s>3?1.8:1.5}s">${zei(kdes(b))}<b>${evName(b)}</b></span>`:''}<span class="wri l">${vPack(o.t)}</span><span class="wri r">${vPack(o.t)}</span><span class="wli"></span>${ld?`<span class="wla"><span class="wlg"></span>${wRuck(b,1)}</span><span class="wdk"></span>`:''}${g?`${st(z[0],0)}<b class="wld">${NAT[b.nat]}</b></span>${st(z[1],1)}<strong>${b.pos[0]}</strong><b>${POSN[b.pos[0]]||''}</b></span>${st(z[2],2)}${l?`${crest(l)}<b>${l}</b>`:`<strong>${b.r/10|0}<em>?</em></strong><b>Rating</b>`}</span><span class="wsm"><i style="--w:${z[1]}s">${flag(b.nat)}</i><i style="--w:${z[2]}s"><b>${b.pos[0]}</b></i><i style="--w:${z[3]}s">${l?crest(l):`<b>${b.r/10|0}?</b>`}</i></span>`:''}`}${g?'<canvas id="wsz" data-k="wsz"></canvas>':''}<canvas id="wfx" data-k="wfx"></canvas></button>`}
