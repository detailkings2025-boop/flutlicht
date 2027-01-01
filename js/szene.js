// ===== Walkout-Szene: Spielertunnel, volles Stadion, Riesenfahne, Flammen, Feuerwerk =====
// Alles wird live gezeichnet. Teure Teile (Ränge, Rasen, Lichtflecken) liegen fertig in eigenen Bildern.
const Szene={
 an(p,z,ld,s){const d=kdes(p);this.z=z;this.ld=ld;this.s=s;this.F=WF[d];this.fl=[];this.fw=[];this.bl=[];this.um=0;this.lz=0;this.lg=0;this.q=1.5;
  this.flg=null;if(s>1&&FLAGS[p.nat]){const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=640;c.height=440;c.getContext('2d').drawImage(i,0,0,640,440);this.flg=c};i.src=FLAGS[p.nat]}this.txt=`${(NAT[p.nat]||'').toUpperCase()}   •   `},
 // Weicher Lichtfleck in einer Farbe
 G:{},glow(c){if(this.G[c])return this.G[c];const e=document.createElement('canvas');e.width=e.height=96;const x=e.getContext('2d'),g=x.createRadialGradient(48,48,0,48,48,48),h=c.length<5?'#'+[...c.slice(1)].map(a=>a+a).join(''):c;g.addColorStop(0,h);g.addColorStop(.25,h+'99');g.addColorStop(.6,h+'22');g.addColorStop(1,h+'00');x.fillStyle=g;x.fillRect(0,0,96,96);return this.G[c]=e},
 fleck(x,c,X,Y,r,a=1,ry=r){if(a<=.01)return;x.globalAlpha=Math.min(1,a);x.drawImage(this.glow(c),X-r,Y-ry,r*2,ry*2)},
 // Ränge, Dach und Rasen einmal vorzeichnen
 bau(w,h){if(this.B?.w===w&&this.B.h===h)return this.B;const r=seeded(7),neu=()=>{const e=document.createElement('canvas');e.width=w*1.5;e.height=h*1.5;const x=e.getContext('2d');x.scale(1.5,1.5);return[e,x]},bow=(x,k)=>-k*h*(2*x/w-1)**2;
  const [a,x]=neu(),[f1,x1]=neu(),[f2,x2]=neu();let g=x.createLinearGradient(0,0,0,h*.3);g.addColorStop(0,'#030611');g.addColorStop(1,'#14224a');x.fillStyle=g;x.fillRect(0,0,w,h);
  const band=(y0,y1,k,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,y0*h+bow(0,k));for(let i=0;i<=20;i++)x.lineTo(i/20*w,y0*h+bow(i/20*w,k));for(let i=20;i>=0;i--)x.lineTo(i/20*w,y1*h+bow(i/20*w,k*.35));x.fill()};
  band(.2,.6,.1,'#0d1428');band(.155,.2,.1,'#05080f');band(.395,.415,.06,'#1c2744');
  const C=['#8fa3d8','#c9d4f2','#5b6ea8','#dfc27a','#a85a5a','#7f8db5','#e9eefc','#44558a',...this.F];
  for(let t=0;t<2;t++)for(let k=0;k<(t?12:13);k++){const y=(t?.425:.212)+k*.0143,kk=t?.055-k*.003:.1-k*.003,st=w/(t?46:54);for(let i=-1;i<w/st+1;i++){const X=i*st+(k%2)*st/2+r()*1.6,Y=y*h+bow(X,kk)+r()*1.5,q=(i+k)%2?x1:x2,R=(t?2.5:2)*Math.max(1,w/600);q.globalAlpha=.35+r()*.5;q.fillStyle=C[Math.floor(r()*C.length)];q.beginPath();q.arc(X,Y-R*1.5,R*.72,0,7);q.fill();q.fillRect(X-R,Y-R*.8,R*2,R*2.1)}}
  g=x.createLinearGradient(0,h*.6,0,h);g.addColorStop(0,'#1d6b35');g.addColorStop(1,'#0a2c17');x.fillStyle=g;x.fillRect(0,h*.6,w,h*.4);
  for(let i=-7;i<7;i+=2){x.fillStyle='#ffffff0e';x.beginPath();x.moveTo(w/2+i*w*.09,h*.6);x.lineTo(w/2+(i+1)*w*.09,h*.6);x.lineTo(w/2+(i+1)*w*.3,h);x.lineTo(w/2+i*w*.3,h);x.fill()}
  x.strokeStyle='#ffffff66';x.lineWidth=2;x.beginPath();x.moveTo(0,h*.655);x.lineTo(w,h*.655);x.stroke();x.beginPath();x.ellipse(w/2,h*.83,w*.44,h*.065,0,0,7);x.stroke();
  return this.B={w,h,a,f1,f2}},
 // Spieler von hinten. ph = Schritt, arm = Arme hoch (0 bis 1)
 figur(x,X,Y,H,ph,arm,rim,al=1){const P=(a,b)=>[X+a*H,Y-b*H],li=(l,d,e)=>{x.lineWidth=d*H+e;x.beginPath();l.forEach((p,i)=>i?x.lineTo(...P(...p)):x.moveTo(...P(...p)));x.stroke()},gl=(l,e)=>{for(let i=1;i<l.length;i++)for(let k=0;k<5;k++){const a=l[i-1],b=l[i],p=n=>{const t=n*n*(3-2*n);return[a[0]+(b[0]-a[0])*n,a[1]+(b[1]-a[1])*n,a[2]+(b[2]-a[2])*t]},u=p(k/5),v=p((k+1)/5);li([u,v],(u[2]+v[2])/2,e)}},bo=Math.abs(Math.sin(ph))*.012,sw=Math.sin(ph)*.012;
  x.save();x.globalAlpha=al;x.lineCap=x.lineJoin='round';
  for(const [c,e] of [[rim,Math.max(3,H*.016)],['#07090f',0]]){x.strokeStyle=x.fillStyle=c;
   for(const s of [-1,1]){const q=Math.max(0,Math.sin(ph+(s>0?Math.PI:0))),hu=q*.13,g=-Math.sin(ph+(s>0?Math.PI:0))*.035*(1-arm),m=(a,b)=>a+(b-a)*arm;
    gl([[s*.05+sw,.5+bo,.098],[s*.06,.37+hu*.2,.084],[s*.064,.28+hu*.26,.06],[s*.065,.21+hu*.5,.064],[s*.061,.13+hu*.75,.05],[s*.058,.05+hu,.038]],e);gl([[s*.057,.03+hu,.044],[s*.074,.022+hu*.85,.042]],e);li([[s*.05,.5+bo],[s*.059,.385+hu*.2]],.1,e);
    gl([[s*.108+sw,.785+bo,.07],[s*m(.142,.168),m(.7,.828)+bo,.062],[s*m(.158,.2),m(.63,.87)+g*.4+bo,.042],[s*m(.167,.196),m(.55,.95)+g*.7+bo,.041],[s*m(.168,.19),m(.495,1.01)+g+bo,.031],[s*m(.165,.187),m(.468,1.04)+g+bo,.037]],e)}
   x.lineWidth=e;x.beginPath();[[-.085,.832],[-.136,.805],[-.108,.67],[-.094,.52],[-.1,.45],[0,.46],[.1,.45],[.094,.52],[.108,.67],[.136,.805],[.085,.832],[.03,.858],[-.03,.858]].forEach((p,i)=>{const q=P(p[0]+sw,p[1]+bo);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fill();if(e)x.stroke();
   li([[sw,.84+bo],[sw,.9+bo]],.05,e);x.beginPath();x.ellipse(...P(sw,.938+bo),.046*H+e/2,.061*H+e/2,0,0,7);x.fill()}
  x.fillStyle=this.F[0];x.font=`900 ${H*.19}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.globalAlpha=al*(.75+.25*Math.sin(ph*.7));x.fillText('?',...P(sw,.68+bo));x.restore()},
 // Lange dunkle Gasse, Lampen gehen nacheinander an, am Ende wartet das Stadion
 tunnel(x,w,h,t){const z0=this.z[0],k=clamp((t-.75)/(z0-.75),0,1),F=this.F,vx=w/2+Math.sin(t*2.6)*w*.006,vy=h*.43+Math.abs(Math.sin(t*5.2))*h*.005,f=Math.max(w*.62,h*.34),off=k*k*9.2+k*1.6,pr=(X,Y,z)=>[vx+X*f/z,vy-Y*f*1.35/z],quad=(c,a,...p)=>{x.globalAlpha=a;x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...pr(...q)):x.moveTo(...pr(...q)));x.fill()};
  x.globalAlpha=1;x.fillStyle='#020307';x.fillRect(0,0,w,h);const ez=Math.max(.35,11.4-off);
  for(let i=13;i>=0;i--){const a=i-off%1+.12,b=Math.min(a+1,ez),A=Math.max(.3,a);if(b<=A)continue;const nr=i+Math.floor(off),an=clamp((t-(.95+(nr-1)*.13))*7,0,1)*(t<1.15+nr*.13&&Math.sin(t*70+nr)>.1?.45:1),n=Math.min(1,2.2/A),hell=.1+.9*an;
   for(const s of [-1,1]){quad('#1b2336',hell*n,[s,-.9,A],[s,-.9,b],[s,1,b],[s,1,A]);quad('#2a3550',hell*n*.8,[s,-.9,A],[s,-.9,Math.min(b,A+.1)],[s,1,Math.min(b,A+.1)],[s,1,A]);quad(F[1]||F[0],an*n,[s*.99,-.28,A],[s*.99,-.28,b],[s*.99,-.2,b],[s*.99,-.2,A])}
   quad('#10151f',hell*n,[-1,-.9,A],[1,-.9,A],[1,-.9,b],[-1,-.9,b]);quad('#0c1019',hell*n,[-1,1,A],[1,1,A],[1,1,b],[-1,1,b]);quad('#fff',an*n*.16,[-.3,-.9,A],[.3,-.9,A],[.3,-.9,b],[-.3,-.9,b]);
   if(a>.3){const m1=A+.25,m2=Math.min(b,A+.72);if(m2>m1){quad('#f4f8ff',an,[-.34,.99,m1],[.34,.99,m1],[.34,.99,m2],[-.34,.99,m2]);x.globalCompositeOperation='lighter';const q=pr(0,.98,A+.5);this.fleck(x,'#cfe0ff',q[0],q[1],f*.9/(A+.5),an*.5,f*.4/(A+.5));x.globalCompositeOperation='source-over'}}}
  // Ausgang
  const [l,o]=pr(-.74,.62,ez),[r,u]=pr(.74,-.9,ez);x.globalAlpha=1;const g=x.createLinearGradient(0,o,0,u);g.addColorStop(0,'#eaf3ff');g.addColorStop(.62,'#9fc4ff');g.addColorStop(.72,'#3f9a58');g.addColorStop(1,'#8fe0a2');x.fillStyle=g;x.fillRect(l,o,r-l,u-o);
  x.globalCompositeOperation='lighter';const R=(r-l)*(1.5+.1*Math.sin(t*7));this.fleck(x,'#dbe9ff',vx,(o+u)/2,R,.55+.4*k,R*1.05);this.fleck(x,F[0],vx,u,R*1.3,.5,R*.4);
  for(let i=0;i<7;i++)this.fleck(x,'#8ea6d8',((i*.37+t*.05*(i%2?1:-1))%1.4+1.4)%1.4*w-w*.2,h*(.8+.05*(i%3)),w*.42,.11,h*.09);x.globalCompositeOperation='source-over';
  const H=h*(.46-.05*k);x.globalAlpha=.5;x.fillStyle='#000';x.beginPath();x.ellipse(w/2,h*.885,H*.2,H*.022,0,0,7);x.fill();this.figur(x,w/2,h*.89,H,t*5.2,0,'#e8f1ff',clamp((t-.8)*2.5,0,1))},
 fahne(x,w,h,t){const a=this.z[0]+.15,e=this.z[1]-.1;if(!this.flg||t<a||t>e+.35)return;const au=1-(1-clamp((t-a)/.6,0,1))**3,zu=clamp((t-e)/.35,0,1),W=Math.min(w*.9,h*.52),H=W*.66,X=(w-W)/2,Y=h*.17+H*zu,n=48,i=this.flg,iw=640,ih=440;
  for(let k=0;k<n;k++){const u=k/n,s=Math.sin(u*8-t*5.5),d=s*H*.035*(.4+u),hh=H*au*(1-zu);if(hh<1)break;x.globalAlpha=1;x.drawImage(i,u*iw,0,iw/n,ih,X+u*W,Y+d,W/n+.7,hh);x.globalAlpha=.2*Math.abs(Math.cos(u*8-t*5.5));x.fillStyle=Math.cos(u*8-t*5.5)>0?'#000':'#fff';x.fillRect(X+u*W,Y+d,W/n+.7,hh)}},
 jet(x,w,h,an,dt){const J=this.s>2?[.08,.25,.75,.92]:[.1,.9],C=this.s>3?['#ffdf80','#ffb52e','#ff5a14']:['#ffd478','#ffab38','#ff5f1c'];
  if(an)for(const j of J)for(let i=0;i<2;i++)if(this.fl.length<240)this.fl.push({x:j*w+(Math.random()-.5)*w*.02,y:h*.735,vx:(Math.random()-.5)*w*.12,vy:-h*(.55+Math.random()*.4),l:1});
  x.globalCompositeOperation='lighter';for(const p of this.fl){p.l-=dt*1.75;if(p.l<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy*=1-1.6*dt;const q=1-p.l;x.globalCompositeOperation=q<.4?'source-over':'lighter';this.fleck(x,C[q<.25?0:q<.6?1:2],p.x,p.y,w*(.028+.075*q),p.l*.75)}this.fl=this.fl.filter(p=>p.l>0);x.globalCompositeOperation='source-over'},
 werk(x,w,h,t,dt){if(t>this.lz){this.lz=t+(this.s>2?.34:.55)+Math.random()*.3;const X=w*(.1+Math.random()*.8),Y=h*(.05+Math.random()*.2),c=this.F[rnd(this.F.length)],n=this.s>2?34:24;if(this.fw.length<260)for(let i=0;i<n;i++){const a=i/n*6.283,v=w*(.5+Math.random()*.35);this.fw.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}this.bl.push([X,Y,w*.3,1,c])}
  x.globalCompositeOperation='lighter';x.lineCap='round';x.lineWidth=2.6;for(const p of this.fw){p.l-=dt*.8;if(p.l<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-1.5*dt;p.vy=p.vy*(1-1.5*dt)+h*.09*dt;x.globalAlpha=Math.min(1,p.l*1.5);x.strokeStyle=p.c;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*.15,p.y-p.vy*.15);x.stroke()}this.fw=this.fw.filter(p=>p.l>0);x.globalCompositeOperation='source-over'},
 stadion(x,w,h,t,auf,dt){const B=this.bau(w,h),z=this.z,F=this.F,s=t-z[0],lad=auf?0:clamp((t-z[3])/this.ld,0,1),dun=!auf&&t>z[3]?clamp((t-z[3])*3,0,1):0,L=auf?1:clamp(s*1.5,0,1)*(1-.72*dun),ju=auf?1:z.slice(0,3).some(b=>t>b&&t<b+1)?1:.35,
   zoom=1+(auf?.02:.05*clamp(s/(z[3]-z[0]),0,1)+.09*lad)+.006*Math.sin(t*1.3);
  x.save();x.translate(w/2,h*.5);x.scale(zoom,zoom);x.translate(-w/2+Math.sin(t*.7)*w*.008,-h*.5);x.globalAlpha=1;x.drawImage(B.a,0,0,w,h);
  x.drawImage(B.f1,0,-Math.abs(Math.sin(t*7))*5*ju,w,h);x.drawImage(B.f2,0,-Math.abs(Math.cos(t*7))*5*ju,w,h);
  // Laufende Bande
  const by=h*.577,bh=h*.027;x.globalAlpha=1;x.fillStyle='#04060c';x.fillRect(-w*.05,by,w*1.1,bh);x.fillStyle=F[1]||F[0];x.font=`800 ${bh*.82}px "Barlow Condensed",sans-serif`;x.textBaseline='middle';x.textAlign='left';const tx=t<z[0]+.3?'FLUTLICHT   •   ':this.txt,tw=Math.max(40,x.measureText(tx).width);for(let X=-(t*w*.16%tw)-tw;X<w*1.1;X+=tw)x.fillText(tx,X,by+bh*.54);
  // Abgedunkelt, solange das Flutlicht aus ist
  x.globalAlpha=.86*(1-L);x.fillStyle='#01020a';x.fillRect(-w*.1,-h*.1,w*1.2,h*1.2);
  x.globalCompositeOperation='lighter';
  // Handylichter
  for(let i=0;i<(dun?5:ju>.5?3:1);i++)this.bl.push([Math.random()*w,h*(.16+Math.random()*.39),w*.035,.6,'#fff']);for(const b of this.bl){this.fleck(x,b[4],b[0],b[1],b[2],b[3]);b[3]-=dt*(b[2]>w*.1?2.5:4)}this.bl=this.bl.filter(b=>b[3]>0).slice(-60);
  // Flutlichtmasten und schwenkende Strahlen
  [[.09,.085],[.36,.135],[.64,.135],[.91,.085]].forEach(([a,b],i)=>{const o=auf?1:clamp((s-.12*i)*9,0,1)*(s<.35+.12*i&&Math.sin(t*80+i)>0?.4:1)*(1-.8*dun),X=a*w,Y=b*h,q=w*.017;for(let k=0;k<8;k++){x.globalAlpha=.15+.85*o;x.fillStyle=o>.5?'#fff':'#55617d';x.beginPath();x.arc(X+(k%4-1.5)*q*1.5,Y+(k>>2)*q*1.5,q*.58,0,7);x.fill()}this.fleck(x,'#dfeaff',X,Y,w*.26,o*.8);
   const an=(i<1.5?1:-1)*(.25+.2*i%.3)+Math.sin(t*(.9+.2*i)+i*2)*.42,le=h*.75,c=i%2?F[0]:'#cfe0ff';const g=x.createLinearGradient(X,Y,X+Math.sin(an)*le,Y+Math.cos(an)*le);const hx=c.length<5?'#'+[...c.slice(1)].map(v=>v+v).join(''):c;g.addColorStop(0,hx+'88');g.addColorStop(1,hx+'00');x.globalAlpha=o*.5;x.fillStyle=g;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.sin(an-.09)*le,Y+Math.cos(an-.09)*le);x.lineTo(X+Math.sin(an+.09)*le,Y+Math.cos(an+.09)*le);x.fill()});
  x.globalCompositeOperation='source-over';this.fahne(x,w,h,t);
  if(!auf){// Spieler auf dem Rasen, zum Schluss im Lichtkegel
   const geh=clamp(s/1.1,0,1),arm=Math.max(...[1,2].map(i=>clamp((t-z[i])*4,0,1)*clamp((z[i]+1.15-t)*4,0,1)),clamp((t-z[3]+.2)*3,0,1)),H=h*(.43-.1*geh),Y=h*(.92-.045*geh),weg=clamp((t-z[3]-.15)/.55,0,1),c=Math.max(dun,.25);
   x.globalCompositeOperation='lighter';x.globalAlpha=.34*c;const g=x.createLinearGradient(0,0,0,Y);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff22');x.fillStyle=g;x.beginPath();x.moveTo(w*.47,-h*.05);x.lineTo(w*.53,-h*.05);x.lineTo(w*.5+H*.34,Y);x.lineTo(w*.5-H*.34,Y);x.fill();this.fleck(x,'#fff',w/2,Y,H*.5,.5*c,H*.08);this.fleck(x,F[0],w/2,Y-H*.5,H*.75*(1+weg),.35+.65*Math.sin(weg*Math.PI));x.globalCompositeOperation='source-over';
   if(weg<1){x.globalAlpha=.45*(1-weg);x.fillStyle='#000';x.beginPath();x.ellipse(w/2,Y,H*.19,H*.02,0,0,7);x.fill();this.figur(x,w/2,Y-weg*H*.3,H,t*5.2*(1-geh)+geh*Math.PI*Math.round(z[0]+1),arm,'#f2f7ff',1-weg)}}
  this.jet(x,w,h,auf?t-auf<1.1||this.s>2&&(t-auf)%2.6<.5:[0,1,2].some(i=>t>z[i]+.1&&t<z[i]+.75),dt);
  // Nebel über dem Rasen
  x.globalCompositeOperation='lighter';for(let i=0;i<6;i++)this.fleck(x,'#9fb6e8',(((i*.31+t*.035*(i%2?1:-1))%1.5+1.5)%1.5-.25)*w,h*(.66+.07*(i%4)),w*.5,.1,h*.07);if(auf)this.fleck(x,F[0],w/2,h*.45,w*.95,.34);x.globalCompositeOperation='source-over';
  if(auf)this.werk(x,w,h,t,dt);x.restore();
  // Ruhiger Grund für Karte und Name
  x.globalAlpha=1;const g=x.createLinearGradient(0,h*.55,0,h);g.addColorStop(0,'#01030a00');g.addColorStop(1,auf?'#01030add':'#01030a88');x.fillStyle=g;x.fillRect(0,h*.55,w,h*.45)},
 bild(t,auf,ruh){const c=$('#wsz');if(!c||this.s<2)return;const n=performance.now(),dt=Math.min(.05,(n-(this.lg||n))/1000);
  // Wird das Gerät zu langsam, sinkt nur die Auflösung
  if(this.lg){this.um=this.um*.92+(n-this.lg)*.08;if(this.um>27&&t>1.5)this.q=1}this.lg=n;
  const q=Math.min(this.q,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==Math.round(w*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}const x=c.getContext('2d');x.setTransform(q,0,0,q,0,0);x.globalAlpha=1;
  if(!auf&&t<.7){x.clearRect(0,0,w,h);return}if(!auf&&t<this.z[0])this.tunnel(x,w,h,t);else this.stadion(x,w,h,t,auf,dt);
  const bl=!auf&&!ruh?t<this.z[0]?clamp((t-this.z[0]+.28)/.28,0,1):clamp(1-(t-this.z[0])/.55,0,1):0;if(bl){x.globalAlpha=bl;x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.globalAlpha=1}};
