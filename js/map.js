// Weltkarte auf Canvas (Natural Earth über world-atlas), Mercator, ziehen + zoomen mit Maus und Fingern
const GeoMap={land:null,x:.53,y:.36,z:1,key:'',
 async load(){try{const t=await (await fetch('data/countries-50m.json')).json();
   this.polys=topojson.feature(t,t.objects.countries).features.filter(f=>f.id!=='010').flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(p=>{const r=p.map(ring=>{let l=null;return ring.map(c=>{let x=c[0];if(l!=null){if(x-l>180)x-=360;else if(l-x>180)x+=360}l=x;return this.pr([x,c[1]])})});let a=9,b=9,c=-9,d=-9;r[0].forEach(q=>{a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])});return{r,b:[a,b,c,d]}});this.dirty=1}catch(e){console.warn('Karte',e)}},
 pr:([lo,la])=>[lo/360+.5,.5-Math.log(Math.tan(Math.PI/4+clamp(la,-84,84)*Math.PI/360))/(2*Math.PI)],
 inv:(x,y)=>[(x-.5)*360,(Math.atan(Math.exp((.5-y)*2*Math.PI))*360/Math.PI)-90],
 S(){return Math.max(this.w,this.h*1.15)*this.z},
 to([x,y]){const s=this.S();return[(x-this.x)*s+this.w/2,(y-this.y)*s+this.h/2]},
 zoom(f,px=this.w/2,py=this.h/2){const s=this.S(),wx=this.x+(px-this.w/2)/s,wy=this.y+(py-this.h/2)/s;this.z=clamp(this.z*f,1,90);const n=this.S();this.x=wx-(px-this.w/2)/n;this.y=wy-(py-this.h/2)/n;this.fit()},
 fit(){this.x=clamp(this.x,0,1);this.y=clamp(this.y,.06,.8);this.dirty=1},
 bind(cv){if(cv.dataset.xb)return;cv.dataset.xb=1;const P=new Map();let mv=0,pd=0;const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,at(e));if(P.size===1)mv=0;else mv=99;pd=0});
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),n=at(e);P.set(e.pointerId,n);if(P.size===1){mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(mv>6){const s=this.S();this.x-=(n[0]-o[0])/s;this.y-=(n[1]-o[1])/s;this.fit()}}
   else if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)this.zoom(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d}});
  const up=e=>{if(P.has(e.pointerId)&&P.size===1&&mv<=6&&e.type==='pointerup'){const [x,y]=at(e),s=this.S();this.tap(this.inv(this.x+(x-this.w/2)/s,this.y+(y-this.h/2)/s))}P.delete(e.pointerId);pd=0};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(-e.deltaY*.0016),...at(e))},{passive:false})},
 tap(ll){const g=S?.g;if(!g||g.k!=='wo'||g.ph!=='q')return;const i=LOCAL?S.pl.findIndex((_,k)=>!g.in[k]):ME;if(i<0||g.in[i])return;UI.pin=ll;snd.tick();this.dirty=1;render()},
 frame(g){const cv=$('#map');if(!cv)return;this.bind(cv);const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;
  if(this.w!==w||this.h!==h||cv.width!==Math.round(w*d)){this.w=w;this.h=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d);this.dirty=1}
  const who=LOCAL&&g.ph==='q'?S.pl.findIndex((_,k)=>!g.in[k]):'';const key=g.i+g.ph+who;
  if(this.key!==key){const q=this.q!==g.i+'.'+who;this.key=key;if(g.ph==='q'&&q){this.q=g.i+'.'+who;UI.pin=null;this.z=1.25;this.x=.53;this.y=.37;setTimeout(render)}else if(g.ph==='rev')this.show(g);this.dirty=1}
  if(!this.dirty)return;this.dirty=0;this.draw(cv,g,d)},
 show(g){const w=WOD(g.q[g.i]),pts=[[w.lo,w.la],...g.pins.filter(Boolean)].map(this.pr);const a=[0,1].map(k=>Math.min(...pts.map(p=>p[k]))),b=[0,1].map(k=>Math.max(...pts.map(p=>p[k])));this.x=(a[0]+b[0])/2;this.y=(a[1]+b[1])/2;const s=Math.min(this.w*.6/Math.max(b[0]-a[0],.012),this.h*.55/Math.max(b[1]-a[1],.012));this.z=clamp(s/Math.max(this.w,this.h*1.15),1,26);this.fit()},
 draw(cv,g,d){const c=cv.getContext('2d'),s=this.S();c.setTransform(d,0,0,d,0,0);c.fillStyle='#0b0a0a';c.fillRect(0,0,this.w,this.h);if(!this.polys)return;
  const x0=this.x-this.w/2/s,x1=this.x+this.w/2/s,y0=this.y-this.h/2/s,y1=this.y+this.h/2/s,ox=this.w/2-this.x*s,oy=this.h/2-this.y*s;
  c.fillStyle='#2b2620';c.strokeStyle='#a98a3a';c.lineWidth=.7;c.lineJoin='round';c.beginPath();
  for(const p of this.polys){if(p.b[2]<x0||p.b[0]>x1||p.b[3]<y0||p.b[1]>y1)continue;if((p.b[2]-p.b[0])*s<1.2&&(p.b[3]-p.b[1])*s<1.2)continue;
   for(const r of p.r){let lx=-99,ly=-99;for(let i=0;i<r.length;i++){const x=r[i][0]*s+ox,y=r[i][1]*s+oy;if(!i)c.moveTo(x,y);else if(Math.abs(x-lx)+Math.abs(y-ly)>.9||i===r.length-1)c.lineTo(x,y);else continue;lx=x;ly=y}}}
  c.fill('evenodd');c.stroke();
  const pin=(ll,col,t,big,up)=>{const [x,y]=this.to(this.pr(ll)),r=big?10:7;c.fillStyle=col;c.strokeStyle='#0b0a0a';c.lineWidth=2;c.beginPath();c.arc(x,y-r*1.7,r,Math.PI*.85,Math.PI*.15);c.lineTo(x,y);c.closePath();c.fill();c.stroke();c.fillStyle='#0b0a0a';c.beginPath();c.arc(x,y-r*1.7,r*.36,0,7);c.fill();
   if(t){c.font='700 '+(big?16:14)+'px "Barlow Condensed",sans-serif';const w=c.measureText(t).width+12,bx=clamp(x-w/2,4,this.w-w-4),by=clamp(up?y-r*3-20:y+5,2,this.h-24);c.fillStyle='rgba(11,10,10,.88)';c.fillRect(bx,by,w,20);c.fillStyle=col;c.fillText(t,bx+6,by+15)}};
  if(g.ph==='rev'){const w=WOD(g.q[g.i]),z=[w.lo,w.la],Z=this.to(this.pr(z));c.setLineDash([5,5]);g.pins.forEach((p,i)=>{if(!p)return;const a=this.to(this.pr(p));c.strokeStyle=pc(i);c.lineWidth=1.6;c.beginPath();c.moveTo(...a);c.lineTo(...Z);c.stroke()});c.setLineDash([]);
   g.pins.forEach((p,i)=>p&&pin(p,pc(i),`${S.pl[i].n} · ${g.km[i].toLocaleString('de-DE')} km`));pin(z,'#f3d98a',w.o,1,1)}
  else if(UI.pin)pin(UI.pin,LOCAL?pc(S.pl.findIndex((_,k)=>!g.in[k])):pc(ME))}
};
