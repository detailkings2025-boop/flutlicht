// Verbindung. Jeder Teilnehmer hat genau einen Zustand (kleines JSON), den alle anderen sehen.
// Der Gastgeber führt das Spiel und legt den Spielstand in seinen Zustand.
//  - auf claude.ai: "room"-Fähigkeit der Seite
//  - auf eigenem Webspace: über öffentliche MQTT-Vermittler, mehrere gleichzeitig, und parallel dazu
//    direkt von Gerät zu Gerät (PeerJS). Es zählt, was zuerst ankommt. Das klappt auch bei getrennten Netzen,
//    auch WLAN gegen Mobilfunk. Inhalte sind mit einem Schlüssel aus dem Raumcode verschlüsselt.
const Net={woke:0,age(id){const o=this.others[id];return o&&this.mode==='relay'?Date.now()-o.t:0},room:null,mine:{},peers:[],cb:()=>{},mode:null,
  async init(){
    if(window.claude?.use){this.mode='claude';this.lobby=await claude.use('room');return !!this.lobby}
    this.mode='relay';return !!(window.WebSocket&&window.crypto?.subtle);
  },
  async join(code,host,first,cb){
    await this.leave();this.cb=cb;this.mine={...first};this.code=code;this.host=host;
    if(this.mode==='claude'){
      let r;for(let k=0;;k++)try{r=await this.lobby.join('flutlicht-'+code.toLowerCase());break}catch(e){if(k>2||e?.code==='not_permitted')throw e;await new Promise(z=>setTimeout(z,800*(k+1)))}
      this.room=r;
      await r.presence(this.mine);
      r.onPeers(c=>{this.peers=c.peers.map(p=>({id:p.peer,self:p.sameTab,d:p.presence||{}}));cb(this.peers)},e=>window.netFail?.(e.code));
      return;
    }
    return this.rjoin(code,host);
  },
  set(p){for(const k in p)if(p[k]===null)delete this.mine[k];else this.mine[k]=p[k];
    if(this.mode==='claude'){this.room?.presence(p).catch(e=>console.warn('presence',e?.code||e));return}
    clearTimeout(this.pt);this.pt=setTimeout(()=>this.push(),30)},
  async leave(){clearInterval(this.beat);clearTimeout(this.pt);
    try{await this.room?.leave?.()}catch{}
    if(this.links){try{await this.push(true)}catch{}for(const l of this.links)l.end();this.links=null}
    this.room=null;this.peers=[];this.mine={}},
  // --- Vermittler: jeder schickt seinen Zustand an alle, doppelte und alte Nachrichten fallen weg ---
  links:null,others:{},
  async rjoin(code,host){this.fremd=code.length>4;this.tsch=null;
    const enc=new TextEncoder(),raw=await crypto.subtle.importKey('raw',enc.encode('flutlicht:'+code),'PBKDF2',false,['deriveBits']);
    const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('flutlicht-abend-2'),iterations:60000},raw,384));
    this.key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
    this.topic='flt/'+[...bits.slice(32)].map(b=>b.toString(16).padStart(2,'0')).join('');
    this.cid=Math.random().toString(36).slice(2,12);this.n=0;this.others={};this.last=Date.now();
    await new Promise((ok,no)=>{const w=setTimeout(()=>{for(const l of this.links||[])l.end();this.links=null;no({code:'timeout'})},15000);
      const up=()=>{clearTimeout(w);ok();this.push();window.render?.()},got=b=>this.recv(b);
      this.links=[...(window.RELAYS||RELAYS).map(u=>mqtt(u,this.topic,up,got)),...(this.fremd?[]:[direct(this.topic.slice(4),host,up,got)])]});
    clearInterval(this.beat);this.beat=setInterval(()=>this.pulse(),1500);this.show()},
  stat(){const L=this.links||[];return{s:L.filter(l=>!l.direct&&l.up).length,of:L.filter(l=>!l.direct).length,d:L.some(l=>l.direct&&l.up)}},
  show(){this.peers=[{id:this.cid,self:true,d:this.mine},...Object.entries(this.others).map(([id,o])=>({id,self:false,d:o.d}))];this.cb(this.peers)},
  async push(bye){const L=this.links;if(!L)return;
    const m=JSON.stringify({i:this.cid,n:++this.n,d:bye?null:this.mine}),iv=crypto.getRandomValues(new Uint8Array(12));
    const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,new TextEncoder().encode(m))),o=new Uint8Array(12+c.length);
    o.set(iv);o.set(c,12);for(const l of L)l.pub(o)},
  async recv(b){let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},this.key,b.slice(12))))}catch{return}
    if(!this.links||!m?.i||m.i===this.cid)return;if(this.fremd)m.d=sauber(m.d);const o=this.others[m.i];if(o&&m.n<=o.n)return;
    if(!m.d){if(o){if(!o.d)return;this.tsch=o.d.id;delete this.others[m.i];this.show()}return}
    if(this.tsch&&m.d.id===this.tsch)this.tsch=null;
    const same=o&&JSON.stringify(o.d)===JSON.stringify(m.d);this.others[m.i]={n:m.n,d:m.d,t:Date.now()};
    if(!o)this.push();                       // Neuling sofort begrüßen
    if(!same)this.show()},
  pulse(){const now=Date.now();
    if(now-this.last>5000)this.wake();       // Handy war gesperrt oder in einer anderen App
    this.last=now;let ch=false;for(const k in this.others)if(now-this.others[k].t>9000){delete this.others[k];ch=true}
    this.push();if(ch)this.show()},
  wake(){if(!this.links)return;this.last=this.woke=Date.now();for(const k in this.others)this.others[k].t=Date.now();for(const l of this.links)l.again();this.push()}
};
const RELAYS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
// Kleiner MQTT-3.1.1-Anschluss: ein Thema abonnieren, dorthin senden, bei Abbruch neu verbinden
function mqtt(url,topic,ready,msg){
  let ws,up=false,dead=false,buf=new Uint8Array(0),ping,re,to,wait=800,seen=0;
  const te=new TextEncoder(),str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
  const pack=(h,body)=>{let n=body.length;const len=[];do{let d=n%128;n=n>>7;if(n)d|=128;len.push(d)}while(n);const o=new Uint8Array(1+len.length+body.length);o[0]=h;o.set(len,1);o.set(body,1+len.length);return o};
  const tx=p=>{try{if(ws?.readyState===1)ws.send(p)}catch{}};
  const drop=()=>{up=false;clearInterval(ping);clearTimeout(to);const w=ws;ws=null;if(w){w.onopen=w.onmessage=w.onclose=w.onerror=null;try{w.close()}catch{}}};
  const retry=()=>{drop();if(dead)return;clearTimeout(re);re=setTimeout(open,wait);wait=Math.min(wait*1.7,8000)};
  function open(){if(dead)return;clearTimeout(re);drop();buf=new Uint8Array(0);
    try{ws=new WebSocket(url,'mqtt')}catch{return retry()}
    ws.binaryType='arraybuffer';to=setTimeout(retry,9000);ws.onclose=ws.onerror=retry;
    ws.onopen=()=>tx(pack(0x10,[...str('MQTT'),4,2,0,30,...str('flt'+Math.random().toString(36).slice(2,14))]));
    ws.onmessage=e=>{seen=Date.now();const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
      for(;;){let i=1,n=0,m=1,b;if(buf.length<2)return;do{if(i>=buf.length)return;b=buf[i++];n+=(b&127)*m;m*=128}while(b&128&&i<5);if(buf.length<i+n)return;
        const t=buf[0]>>4,body=buf.slice(i,i+n);buf=buf.slice(i+n);
        if(t===2){if(body[1])return retry();tx(pack(0x82,[0,1,...str(topic),0]))}
        else if(t===9){if(body[2]===128)return retry();up=true;wait=800;clearTimeout(to);clearInterval(ping);ping=setInterval(()=>{if(Date.now()-seen>25000)return retry();tx(new Uint8Array([0xc0,0]))},10000);ready()}
        else if(t===3)msg(body.slice(2+(body[0]<<8|body[1])))}}}
  open();
  return{pub(d){if(!up)return;const h=str(topic),b=new Uint8Array(h.length+d.length);b.set(h);b.set(d,h.length);tx(pack(0x30,b))},
    again(){wait=800;open()},end(){dead=true;clearTimeout(re);if(up)tx(new Uint8Array([0xe0,0]));drop()},get up(){return up}}}
// Direkte Leitung über WebRTC: der Gastgeber reicht Nachrichten zwischen den Gästen weiter
function direct(id,host,ready,msg){
  let p,hc,cs=new Set(),dead=false,re,t=0;const pid='flutlicht-'+id;
  const later=(f,ms)=>{clearTimeout(re);if(!dead)re=setTimeout(f,ms)};
  const bytes=d=>d instanceof Uint8Array?d:new Uint8Array(d);
  const lib=()=>window.Peer?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/vendor/peerjs.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
  async function open(){if(dead)return;try{p?.destroy()}catch{}cs.clear();hc=null;try{await lib()}catch{return later(open,8000)}if(dead)return;
    if(!window.RTCPeerConnection)return;let q;try{q=p=host?new Peer(pid,window.PEER_OPT||{}):new Peer(window.PEER_OPT||{})}catch{return}
    q.on('error',e=>{if(q===p)e.type==='peer-unavailable'?later(dial,3000):later(open,4000)});
    q.on('disconnected',()=>{if(q===p&&!q.destroyed)setTimeout(()=>{try{if(q===p&&q.disconnected&&!q.destroyed)q.reconnect()}catch{}},2000)});
    q.on('open',()=>{if(q!==p)return;if(!host)return dial();
      ready();if(!q.on1){q.on1=1;q.on('connection',c=>{c.on('open',()=>{cs.add(c);ready()});c.on('close',()=>cs.delete(c));c.on('data',d=>{d=bytes(d);for(const x of cs)if(x!==c&&x.open)x.send(d);msg(d)})})}})}
  function dial(){if(dead||host||!p||p.destroyed)return;if(p.disconnected)return later(dial,3000);
    const c=hc=p.connect(pid,{reliable:true});if(!c)return later(dial,4000);t=Date.now();later(()=>{if(hc===c&&!c.open){try{c.close()}catch{}dial()}},12000);
    c.on('open',()=>{if(hc===c){clearTimeout(re);t=Date.now();ready()}});c.on('data',d=>{if(hc===c){t=Date.now();msg(bytes(d))}});c.on('close',()=>{if(hc===c){hc=null;later(dial,2000)}})}
  open();
  return{direct:true,pub(d){if(host){for(const c of cs)if(c.open)c.send(d)}else if(hc?.open){if(Date.now()-t>12000){t=Date.now();const c=hc;hc=null;try{c.close()}catch{}later(dial,500)}else hc.send(d)}},
    again(){if(!p||p.destroyed||p.disconnected)later(open,300);else if(!host&&!hc?.open)later(dial,300)},
    end(){dead=true;clearTimeout(re);setTimeout(()=>{try{p?.destroy()}catch{}},200)},get up(){return host?[...cs].some(c=>c.open):!!hc?.open}}}
// Zurück aus einer anderen App: Leitungen sofort neu aufbauen statt auf den Takt zu warten
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>2500&&Net.mode==='relay')Net.wake()});
addEventListener('online',()=>{if(Net.mode==='relay')Net.wake()});
