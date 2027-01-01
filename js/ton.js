// ===== Ton: Stadion und Effekte =====
// Kleine Effekte entstehen hier im Gerät. Publikum, Schuss und Pfosten in toene/ sind echte Aufnahmen mit freier Lizenz (Nachweis im Menü unter Quellen), die Pfiffe sind selbst erzeugt.
const Ton={c:null,mus:store.get('mus',true),
 // Auf iPhones darf Ton erst nach dem ersten Antippen starten. "ambient": Telefonat und eigene Musik laufen weiter, die Stummtaste gilt
 auf(ge){if(!snd.on)return null;try{if(this.neu&&ge)this.frisch();if(!this.c){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}this.bau(new (window.AudioContext||webkitAudioContext)())}if(this.c.state!=='running'&&!document.hidden)this.c.resume?.().catch?.(()=>{})}catch{return null}return this.c},
 // Nach einem Wechsel in eine andere App oder einem Anruf bleibt der Ton auf iPhones oft stumm, obwohl er angeblich läuft.
 // Deshalb wird er beim nächsten Antippen komplett neu aufgebaut. Andere Geräte nur, wenn die Uhr des Tons wirklich steht
 neu:0,ios:/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,
 frisch(){this.neu=0;const a=this.c;this.c=null;this.tu=null;this.steh=0;if(a){a.onstatechange=null;try{a.close?.()?.catch?.(()=>{})}catch{}}},
 wach(){const c=this.c;if(!c||document.hidden||!snd.on)return;if(c.currentTime===this.uhr){if(++this.steh>4)this.neu=1}else this.steh=0;this.uhr=c.currentTime},
 bau(c){this.c=c;c.onstatechange=()=>{if(c.state==='interrupted'&&this.ios)this.neu=1};const k=this.k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.connect(c.destination);const G=v=>{const g=c.createGain();g.gain.value=v;g.connect(k);return g};this.fx=G(2.3);this.st=G(0);
  // Rauschen für Becken, Publikum und Papier, dazu ein kurzer Raumklang
  const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0),r=seeded(4);for(let i=0;i<d.length;i++)d[i]=r()*2-1;this.nz=n;
  const e=c.createDelay(1),f=c.createGain(),l=c.createBiquadFilter();e.delayTime.value=.29;f.gain.value=.34;l.type='lowpass';l.frequency.value=2400;e.connect(l).connect(f).connect(e);l.connect(k);this.ech=e;
  this.lad()},
 // Fertige Klänge laden
 B:{},stad(b){const x=this.c.createBufferSource();x.buffer=b;x.loop=true;x.loopStart=.05;x.loopEnd=b.duration-.06;x.connect(this.st);x.start()},
 lad(){if(this.B.stadion)this.stad(this.B.stadion);for(const n of ['anpfiff','halbzeit','abpfiff','pfiff','tor','raun1','raun2','raun3','parade','schuss','pfosten','stadion'])if(!this.B[n])fetch(`toene/${n}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((j,n)=>this.c.decodeAudioData(b,j,n))).then(b=>{this.B[n]=b;if(n==='stadion')this.stad(b)}).catch(()=>{})},
 spiel(n,v=1,w=0){const b=this.B[n];if(!b)return false;const c=this.c,x=c.createBufferSource(),g=c.createGain();x.buffer=b;g.gain.value=v;x.connect(g).connect(this.k);x.start(c.currentTime+w);return true},
 // Ein Ton: Frequenz, Start, Länge, Klangfarbe, Lautstärke. o: an = Anstieg, lp = Filter, zu = Zielfrequenz, ech = Anteil Hall, in = Ziel
 t(f,w=0,d=.2,ty='sine',v=.1,o={}){const c=this.c,s=(o.ab??c.currentTime)+w,x=c.createOscillator(),g=c.createGain();x.type=ty;x.frequency.setValueAtTime(f,s);if(o.zu)x.frequency.exponentialRampToValueAtTime(o.zu,s+d);if(o.de)x.detune.value=o.de;g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+(o.an||.005));g.gain.exponentialRampToValueAtTime(.0001,s+d);let y=x;if(o.lp){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;x.connect(l);y=l}y.connect(g).connect(o.in||this.fx);if(o.ech){const q=c.createGain();q.gain.value=o.ech;g.connect(q).connect(this.ech)}x.start(s);x.stop(s+d+.05)},
 // Rauschen: von Filterfrequenz a nach b
 n(a,b,w=0,d=.2,v=.1,o={}){const c=this.c,s=(o.ab??c.currentTime)+w,x=c.createBufferSource(),g=c.createGain(),l=c.createBiquadFilter();x.buffer=this.nz;x.loop=true;l.type=o.ty||'bandpass';l.Q.value=o.q??.9;l.frequency.setValueAtTime(a,s);l.frequency.exponentialRampToValueAtTime(b,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+(o.an||.006));g.gain.exponentialRampToValueAtTime(.0001,s+d);x.connect(l).connect(g).connect(o.in||this.fx);x.start(s,(s*7.3)%1.5);x.stop(s+d+.05)},
 // Stadionrauschen läuft nur, solange auf dem Platz gespielt wird. Die Musik macht musik.js
 lauf(){const c=this.c;if(!c||c.state!=='running')return;this.st.gain.setTargetAtTime(snd.on&&(S?.g?.ph==='sim'&&S.ph==='game'||Walk.st)?.4:0,c.currentTime,.7)},
 // --- Effekte ---
 jubel(v=1){const n=this.c.currentTime;this.st.gain.setTargetAtTime(.6,n,.1);if(!this.spiel('tor',.95*v)){this.n(500,1150,0,3.2,.3*v,{an:.25,q:.5});this.n(900,1500,.1,2.4,.16*v,{an:.4,q:.7})}}};
const fxs=f=>function(...a){if(!snd.on||!Ton.auf())return;try{f.apply(Ton,a)}catch{}};
Object.assign(snd,{
 klick:fxs(function(){this.t(1500,0,.03,'sine',.035,{zu:900});this.n(3200,2000,0,.018,.03)}),
 tick:fxs(function(){this.t(1250,0,.045,'triangle',.05,{zu:950})}),
 pop:fxs(function(){this.t(420,0,.09,'sine',.1,{zu:760});this.n(2600,1400,0,.03,.03)}),
 bid:fxs(function(){this.t(190,0,.13,'sine',.26,{zu:80});this.n(1500,500,0,.06,.11);this.t(880,.04,.22,'sine',.045,{ech:.3})}),
 hammer:fxs(function(){for(const w of [0,.14]){this.t(150,w,.14,'sine',.3,{zu:70});this.n(1400,400,w,.05,.14)}}),
 ok:fxs(function(){[659,880,1319].forEach((f,i)=>this.t(f,i*.07,.34,'triangle',.085,{ech:.35}))}),
 no:fxs(function(){this.t(233,0,.2,'triangle',.13,{zu:196,lp:900});this.t(185,.14,.34,'triangle',.13,{zu:147,lp:800})}),
 buzz:fxs(function(){this.t(523,0,.12,'square',.05,{lp:1600});this.t(784,.09,.25,'square',.05,{lp:2000,ech:.3})}),
 // Trillerpfeife
 whistle:fxs(function(){this.spiel('anpfiff',.6)}),
 // Halbzeit kurz, Spielende zweimal kurz und einmal lang. Kommt der Pfiff schon vom Spielfeld, folgt kein zweiter
 halb:fxs(function(){const n=performance.now();if(n-(this.pz||-9e9)<3500)return;this.pz=n;this.spiel('halbzeit',.55)}),
 schluss:fxs(function(){const n=performance.now();if(n-(this.pz||-9e9)<3500)return;this.pz=n;this.spiel('abpfiff',.6)}),
 goal:fxs(function(){this.jubel()}),
 // Karten werden ausgeteilt
 karten:fxs(function(){for(let i=0;i<5;i++){this.n(900+i*120,3600,i*.06,.1,.07);this.t(260+i*50,i*.06+.07,.05,'sine',.06,{zu:150})}}),
 // Schuss daneben oder gehalten: echtes Raunen, bei Großchancen laut, sonst leise. Nie zweimal dieselbe Aufnahme hintereinander
 raun:fxs(function(v=.5){this.rn=((this.rn??rnd(3))+1+rnd(2))%3;this.spiel('raun'+(this.rn+1),v)}),
 parade:fxs(function(v=.6){this.spiel('parade',v)}),schuss:fxs(function(v=.5){this.spiel('schuss',v)}),pfosten:fxs(function(){this.spiel('pfosten',.7)}),
 // Pack: aufreißen, Spannung, im Tunnel Herzschlag und je Hinweis ein Schlag, dann je nach Karte ein kleiner oder großer Moment
 pfiff:fxs(function(){this.spiel('pfiff',.4)}),
 muenz:fxs(function(){for(let i=0;i<4;i++)this.t([1568,2093,2637,3136][i],i*.055,.22,'sine',.05,{ech:.3})}),
 // Bombe: Tick und Tack im Wechsel, höher je heißer. Ist sie rot, piept sie dazu wie ein Alarm
 zeit:fxs(function(h,b){const r=h===1,f=(b?760:1020)*(1+.35*h);this.t(f,0,.06,'triangle',.16+.1*h,{zu:f*.7});this.n(3600,2200,0,.025,.16+.08*h);if(r){this.t(b?988:1319,0,.1,'square',.07,{lp:3200});this.t(210,0,.12,'sine',.25,{zu:110})}}),
 tack:fxs(function(){this.t(1900,0,.03,'square',.03,{zu:1200,lp:3000});this.n(4200,3000,0,.02,.05)}),
 bumm:fxs(function(){this.t(110,0,1.1,'sine',.5,{zu:28});this.t(70,.02,.8,'triangle',.3,{zu:30});this.n(2600,120,0,.9,.5,{q:.4});this.n(5000,500,0,.12,.3,{q:.5});this.n(300,70,.1,1.6,.25,{an:.05,q:.4})}),
 titel2:fxs(function(){[523,659,784,1047].forEach((f,i)=>this.t(f,i*.08,i===3?.8:.22,'triangle',.1,{ech:.4}))}),
 riss:fxs(function(){for(let i=0;i<8;i++)this.n(1700+i*350,4200+i*320,i*.03,.05,.17);this.t(120,.24,.3,'sine',.22,{zu:45})}),
 steig:fxs(function(){this.n(300,5200,.05,.8,.09,{an:.7,q:1.4});for(let i=0;i<9;i++)this.t(220*2**(i/7),i*.083,.1,'triangle',.022+i*.005,{ech:.2})}),
 tunnel:fxs(function(d){const c=this.c,g=this.tu=c.createGain();g.connect(this.fx);this.n(160,520,.3,d+.4,.34,{an:d*.8,q:.5,in:g});this.n(700,5200,d-.8,1.2,.12,{an:1,q:1.2,in:g});for(let w=.5;w<d;w+=.72){this.t(62,w,.16,'sine',.3,{zu:40,in:g});this.t(58,w+.17,.16,'sine',.2,{zu:38,in:g})}for(const f of [110,164.8])this.t(f,.4,d+.3,'sawtooth',.03,{an:d*.9,lp:600,in:g})}),
 // Die verdeckte Karte lädt sich auf: Rauschen und Ton steigen, das Herz schlägt immer schneller
 ladung:fxs(function(d){const c=this.c,g=this.tu=c.createGain();g.connect(this.fx);this.n(180,6500,0,d+.25,.3,{an:d*.95,q:.8,in:g});for(const [f,v] of [[55,.16],[82.4,.07],[110,.05]])this.t(f,0,d+.3,'sawtooth',v*.6,{an:d*.95,lp:900,zu:f*2,in:g});for(let w=.05,s=.56;w<d;w+=s,s=Math.max(.13,s*.8))this.t(66,w,.15,'sine',.42,{zu:38,in:g});for(let i=0;i<14;i++)this.t(740*2**([0,2,4,7,9,12,14][i%7]/12),d*(.3+.7*Math.sqrt(i/14)),.2,'sine',.018+i*.0022,{ech:.5,in:g})}),
 // Walkout: Lampen im Tunnel, Jubel beim Rauslaufen, Flammen, Trommeln der Kurve
 lampe:fxs(function(i){this.n(2400,900,0,.07,.42,{q:1.2});this.t(95+i*6,0,.16,'sine',.36,{zu:48});this.t(1760,.01,.35,'sine',.012,{ech:.5})}),
 raus:fxs(function(){this.n(400,5200,0,.5,.18,{an:.06,q:.5});if(!this.spiel('tor',.7))this.jubel(.7)}),
 flamme:fxs(function(){this.n(240,1500,0,.75,.62,{an:.07,q:.4});this.n(90,60,0,.6,.6,{an:.03,q:.5})}),
 trommel:fxs(function(d){const c=this.c,g=this.tu=c.createGain();g.connect(this.fx);for(let b=0;b*.44<d;b++){const w=b*.44,k=b%4;if(k<2||k===2&&b%8>3){this.t(98,w,.3,'sine',.4,{zu:44,in:g});this.n(300,90,w,.12,.14,{in:g})}if(k===3)for(const e of [0,.012,.026])this.n(1500,2600,w+e,.09,.14,{q:.8,in:g})}for(const [i,f] of [98,98,116.5,130.8].entries())for(const m of [1,1.5,2])this.t(f*m,i*d/4,d/4+.1,'sawtooth',.016+i*.004,{an:.1,lp:700+i*350,in:g})}),
 riss2:fxs(function(i){this.n(5200,1500,0,.16,.26+.06*i,{q:.6});for(let k=0;k<5;k++)this.n(3000+k*900,6500,k*.022,.03,.16);this.t(150-i*18,0,.35,'sine',.3+.06*i,{zu:42});this.t([523,659,880][i],.02,.9,'triangle',.06,{ech:.6})}),
 stille:fxs(function(){this.tu?.gain.setTargetAtTime(0,this.c.currentTime,.04);this.tu=null}),
 schlag:fxs(function(i){this.t(85,0,.55,'sine',.36,{zu:36});this.n(900,300,0,.22,.14);this.t([220,261.6,329.6][i],0,.9,'triangle',.07,{ech:.5})}),
 donner:fxs(function(){this.n(2600,300,0,.16,.08);this.n(240,90,.05,1,.12,{an:.05,q:.5})}),
 pack:fxs(function(r){const A=r>2?[261.6,329.6,392,523.3,659.3,784]:r>1?[261.6,329.6,392,523.3]:r?[329.6,415.3,493.9]:[329.6,392];this.t(r>1?90:130,0,r>1?.6:.25,'sine',r>1?.34:.2,{zu:42});A.forEach((f,i)=>this.t(f,i*.02,r>1?1.7:.8,'triangle',.07,{ech:.5,an:.02}));
  if(r)for(let i=0;i<r*5;i++)this.t(1568*2**([0,2,4,7,9,12][i%6]/12),.12+i*.06,.32,'sine',.035,{ech:.6});if(r>1)this.n(6000,9000,0,1.1,.06,{ty:'highpass'});if(r>2)this.jubel(.7)}),
 // Übersicht: jede neue Karte ein heller Ton
 reihe:fxs(function(l){l.forEach((neu,i)=>{this.n(1200,3000,i*.07,.06,.04);if(neu)this.t(880*2**([0,2,4,7,9][i%5]/12),i*.07+.03,.25,'sine',.05,{ech:.3})})}),
 titel:fxs(function(){this.jubel(1);[[0,392],[.16,392],[.32,392],[.48,523],[.8,466],[1.04,523],[1.2,659]].forEach(([w,f])=>{for(const m of [1,1.25])this.t(f*m,w,f===659?1.4:.3,'sawtooth',.035,{lp:1900,ech:.3})})})});
// Erste Berührung schaltet den Ton frei, jede Schaltfläche klickt leise
for(const e of ['pointerup','touchend','keydown'])addEventListener(e,()=>{Ton.auf(1);setTimeout(()=>Ton.lauf(),60)},{capture:true,passive:true});
addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled)snd.klick()},{capture:true});
document.addEventListener('visibilitychange',()=>{const c=Ton.c;if(!c)return;if(document.hidden){if(Ton.ios)Ton.neu=1;c.suspend?.()?.catch?.(()=>{})}else Ton.auf()});
addEventListener('pageshow',e=>{if(e.persisted&&Ton.c)Ton.neu=1});
setInterval(()=>{try{Ton.wach();Ton.lauf()}catch{}},300);
