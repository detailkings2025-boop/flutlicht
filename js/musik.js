// ===== Musik: eine Playlist wie im Stadionradio =====
// Richtige Lieder mit freier Lizenz (lieder/, Nachweis im Menü). Zufällige Reihenfolge, keins kommt doppelt, bevor alle dran waren.
// Die Dateien sind leise abgemischt, weil iPhones die Lautstärke nicht von der Seite regeln lassen.
const Mus={a:null,nun:store.get('mnun',null),l:store.get('mliste',[]),aus:new Set(store.get('maus',[])),feh:0,darf:0,
 // Wann läuft Musik? Nicht im Spiel auf dem Platz (dort hört man das Stadion) und nicht, solange die Bombe tickt
 soll:()=>Ton.mus&&!document.hidden&&!(UI.po?.s===1&&Walk.s>1)&&!(S?.ph==='game'&&(S.g?.ph==='sim'||S.g?.k==='bombe'&&S.g.ph==='q')),
 lied(){return LIEDER.find(x=>x[0]===this.nun)},
 // Nächstes Lied: aus dem gemischten Stapel, sonst neu mischen, aber nie zweimal dasselbe hintereinander
 naechst(){const ok=x=>LIEDER.some(l=>l[0]===x)&&!this.aus.has(x);this.l=this.l.filter(ok);if(!this.l.length){this.l=shuffle(LIEDER.map(x=>x[0]).filter(ok));if(this.l.length>1&&this.l[0]===this.nun)this.l.push(this.l.shift())}
  this.nun=this.l.shift();store.set('mliste',this.l);store.set('mnun',this.nun);this.zeit=0;store.set('mzeit',0)},
 // Muss beim Antippen laufen, sonst sperrt das iPhone den Ton
 los(){if(!this.a){const a=this.a=new Audio();a.preload='auto';a.addEventListener('ended',()=>this.weiter());a.addEventListener('error',()=>{if(a.src&&++this.feh<4)this.weiter()});a.addEventListener('playing',()=>{this.feh=0;this.zeig()})}
  if(!this.lied()||this.aus.has(this.nun))this.naechst();if(!this.nun)return;const a=this.a,u=`lieder/${this.nun}.mp3`;
  if(this.src!==u){this.src=u;a.src=u;const z=store.get('mzeit',0);if(z>3)a.currentTime=z;this.neu=1}
  clearInterval(this.bl);a.volume=1;const p=a.play();this.darf=1;p?.catch?.(e=>{if(e?.name==='NotAllowedError')this.darf=0})},
 weiter(){this.naechst();this.src='';if(this.soll())this.los();if(UI.menu)render()},
 nimm(x){this.l=this.l.filter(y=>y!==x);this.aus.delete(x);store.set('maus',[...this.aus]);this.nun=x;store.set('mnun',x);store.set('mzeit',0);this.src='';if(!Ton.mus){Ton.mus=true;store.set('mus',true)}this.los();render()},
 // Ein Lied, das nervt, kommt nicht mehr. Mindestens eins bleibt
 weg(x){if(this.aus.has(x))this.aus.delete(x);else if(LIEDER.length-this.aus.size>1)this.aus.add(x);store.set('maus',[...this.aus]);if(x===this.nun&&this.aus.has(x))this.weiter();render()},
 still(){const a=this.a;if(!a||a.paused||this.bl)return;let v=1;this.bl=setInterval(()=>{v-=.1;try{a.volume=Math.max(0,v)}catch{}if(v<=0){clearInterval(this.bl);this.bl=0;a.pause();a.volume=1}},45)},
 takt(g){const a=this.a;if(!this.soll()){if(document.hidden||!Ton.mus)a?.pause();else this.still();return}if(this.bl){clearInterval(this.bl);this.bl=0;a.volume=1}
  if(g||a&&a.paused&&this.darf&&!a.ended){if(!a||a.paused)this.los()}
  if(a&&!a.paused&&Math.abs(a.currentTime-(this.zeit||0))>5){this.zeit=a.currentTime;store.set('mzeit',Math.floor(a.currentTime))}},
 zeig(){const l=this.lied();if(!l||!this.neu)return;this.neu=0;try{if(navigator.mediaSession){navigator.mediaSession.metadata=new MediaMetadata({title:l[1],artist:l[2],album:'Flutlicht'});navigator.mediaSession.setActionHandler('nexttrack',()=>this.weiter())}}catch{}
  if(S?.ph==='game'||UI.menu||UI.po)return;$('#lied')?.remove();const e=document.createElement('div');e.id='lied';e.innerHTML=`<i><s></s><s></s><s></s></i><span><b>${esc(l[1])}</b>${esc(l[2])}</span>`;document.body.append(e);setTimeout(()=>e.remove(),4600)},
 vMenu(){const l=this.lied();return `<div class="mus">${Ton.mus&&l?`<p><small>Es läuft</small><b>${esc(l[1])}</b><span>${esc(l[2])}</span></p><button class="btn gold" data-u="mnext">Nächstes Lied</button>`:''}<details ${UI.mo?'open':''}><summary>Playlist, ${LIEDER.length-this.aus.size} Lieder</summary><p class="hint">Antippen spielt das Lied. Mit dem Schalter nimmst du eins raus.</p><ul>${LIEDER.map(([k,t,i])=>`<li class="${k===this.nun?'an':''} ${this.aus.has(k)?'aus':''}"><button data-u="mplay" data-v="${k}"><b>${esc(t)}</b><span>${esc(i)}</span></button><button class="sw" role="switch" aria-checked="${!this.aus.has(k)}" aria-label="${esc(t)} in der Playlist" data-u="mweg" data-v="${k}"></button></li>`).join('')}</ul></details></div>`}};
for(const e of ['pointerup','touchend','click','keydown'])addEventListener(e,()=>Mus.takt(1),{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>Mus.takt());
// Liste bleibt beim Antippen offen
document.addEventListener('toggle',e=>{if(e.target.closest?.('.mus'))UI.mo=e.target.open},true);
setInterval(()=>{try{Mus.takt()}catch{}},400);
