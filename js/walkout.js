// ===== Pack öffnen: Aufreißen, Walkout und Effekte je Kartenart =====
// Stufe 0 normal, 1 Gold ab 80, 2 Walkout (Event, Icon oder ab 86), 3 großer Walkout (ab 92 oder Team des Jahres)
const wStufe=p=>p.ev==='goat'?4:p.r>=92?3:p.ev||p.ik||p.r>=86?2:p.r>=80?1:0;
// Wann was kommt, in Sekunden: Flagge, Position, Verein, Karte
const WZ=[[0,0,0,.95],[0,0,0,1.05],[1.05,2,2.95,4],[1.25,2.35,3.45,4.75],[2.9,4.2,5.5,7.3]];
// Events, Icons und Heroes: erst Zeichen und Name, danach Flagge, Position, Verein
const wzt=p=>{const s=wStufe(p),z=WZ[s];return s>1&&s<4&&evName(p)?z.map(x=>x+1.3):z};
const WF={go:['#ffe9a8','#e9b93c'],si:['#fff','#b9c5d1'],br:['#ffd2a8','#c98450'],ik:['#fffbe8','#f0cf7a','#c99a35'],he:['#ffd04a','#ff7a1a','#19c9d6'],eis:['#fff','#cfefff','#8fd4ff','#e9faff'],riot:['#ffd08a','#ff6a3c','#e5212b'],blitz:['#fff27d','#b27bff','#ffd21f'],tw:['#ffeaa0','#e9c24d'],ruhm:['#ffe9a8','#f0cb62','#3fbf85'],otw:['#ffc98a','#ff8a1c','#fff'],zuk:['#7df3ff','#ff5cc0','#fff'],grusel:['#a6ff3a','#d9ff7a','#7a3bb8'],ko:['#fff','#9db4ff','#5a7bff'],hof:['#ffe6d4','#ffc2a0','#d98a72'],pro:['#35e6ff','#b9fbff'],pl:['#3dffa0','#ff2882','#04f5ff'],fest:['#fff','#ff4a5a','#3fbf6a'],goat:['#fffbd8','#ffc63a','#ff5a14','#ffe28a']};
const Walk={t:[],an(p){const s=wStufe(p),z=wzt(p),W=(f,t)=>this.t.push(setTimeout(f,t*1000));this.aus();this.p=p;this.s=s;this.t0=performance.now();this.auf=0;this.P=[];snd.riss();
  if(s>1){snd.tunnel(z[3]-.5);W(()=>snd.schlag(0),z[0]);W(()=>snd.schlag(1),z[1]);W(()=>snd.schlag(2),z[2])}else W(()=>snd.steig(),.1);if(s>3){for(const t of [.9,1.7,2.3])W(()=>{snd.donner();const c=$('#wfx');c&&this.blitz(c.clientWidth,c.clientHeight)},t);W(()=>snd.bumm(),z[3]-.05);W(()=>snd.titel(),z[3]+.7)}
  W(()=>this.zeig(),z[3]);requestAnimationFrame(()=>this.bild())},
 // Karte aufdecken, auch vorzeitig durch Antippen
 zeig(){if(this.auf)return;this.t.forEach(clearTimeout);this.t=[];this.auf=performance.now();snd.stille();snd.pack(this.s);const o=UI.po;if(o){o.f=1;render()}this.knall()},
 aus(){this.t.forEach(clearTimeout);this.t=[];this.P=[]},
 knall(){const c=$('#wfx');if(!c)return;const d=kdes(this.p),F=WF[d],n=[16,34,80,130,260][this.s],w=c.clientWidth,h=c.clientHeight;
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
  if(this.auf&&!ruh){if(this.P.length<190)this.neu(w,h);if(/blitz|goat/.test(kdes(this.p))&&(!this.bz||performance.now()-this.bz>900+Math.random()*900)){this.bz=performance.now();this.blitz(w,h);snd.donner()}}
  if(this.B){const z=this.B.z;x.globalAlpha=z;for(const [q,f] of [[9,'#ffb52e44'],[3.2,'#ffd35c'],[1.2,'#fffbe0']]){x.strokeStyle=f;x.lineWidth=q;x.beginPath();this.B.l.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}if((this.B.z-=.055)<=0)this.B=null}
  for(const p of this.P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.w+=.08;p.l-=p.d;if(p.l<=0)continue;x.globalAlpha=Math.min(1,p.l*1.6);x.fillStyle=p.c;x.beginPath();
   if(p.k==='e'){for(let i=0;i<6;i++){const a=p.w*.3+i*1.047,r=p.r*(i%2?1:1.5);x[i?'lineTo':'moveTo'](p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)}x.fill()}
   else if(p.k==='s'){x.save();x.translate(p.x,p.y);x.rotate(p.w);x.scale(1,Math.cos(p.w*1.7));x.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);x.restore()}
   else if(p.k==='l'){x.strokeStyle=p.c;x.lineWidth=p.r;x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*9,p.y-p.vy*9);x.stroke()}
   else{x.arc(p.x,p.y,p.r,0,7);x.fill();if(p.k==='g'){x.globalAlpha*=.25;x.beginPath();x.arc(p.x,p.y,p.r*3,0,7);x.fill()}}}
  x.globalAlpha=1;this.P=this.P.filter(p=>p.l>0&&p.y<h+30);requestAnimationFrame(()=>this.bild())}};
function vWalk(o){const b=PLAYERS[o.c[0].id],s=wStufe(b),z=wzt(b),l=akv(b),g=s>1;
 const st=(w,i)=>`<span class="wh" style="--w:${w}s;--d:${(i<2?z[i+1]-z[i]:z[3]-z[2])}s">`;
 return `<button class="wlk ${o.f?'fer':''} s${s} d-${kdes(b)}" data-u="kpo" data-k="po1" style="--t:${z[3]}s" aria-label="${o.f?`${esc(b.n)}, ${b.r}`:'Pack öffnet sich'}">${o.f?`<span class="ray"></span><span class="wbl"></span>${g?'<span class="glo"></span>':''}<span class="wka">${karte(b,'g')}<span class="wgl"></span></span><span class="wna"><b>${esc(b.n)}</b>${evName(b)?`<small>${evName(b)}</small>`:''}</span>`
  :`${g&&evName(b)?`<span class="wev" style="--w:${g?(s>3?1.1:.75):0}s;--d:${s>3?1.8:1.5}s">${zei(kdes(b))}<b>${evName(b)}</b></span>`:''}<span class="wri l">${vPack(o.t)}</span><span class="wri r">${vPack(o.t)}</span><span class="wli"></span>${g?`<span class="wtu">${[0,1,2,3].map(i=>`<i style="--i:${i}"></i>`).join('')}</span><span class="wfi">${schatten({...b,nat:b.nat})}</span>${st(z[0],0)}${flag(b.nat)}<b>${NAT[b.nat]}</b></span>${st(z[1],1)}<strong>${b.pos[0]}</strong><b>${POSN[b.pos[0]]||''}</b></span>${st(z[2],2)}${l?`${crest(l)}<b>${l}</b>`:`${LOGO_()}<b>${b.ik?'Icon':'Hero'}</b>`}</span>`:''}`}<canvas id="wfx"></canvas></button>`}
