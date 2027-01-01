// ===== Sammelkarten: Form, Muster und Aufbau =====
// Jede Kartenart hat ein eigenes Muster, hier gezeichnet und als Hintergrundbild abgelegt (--m-…).
// d = Muster, f = Rahmen, t = Schrift, h = Hintergrund der Seite, wenn so eine Karte im Mittelpunkt steht
const DES={
 go:{f:['#fff3c0','#b98a1e','#ffe38a'],t:'#3b2a05',h:['#6b4e0c','#171004']},
 si:{f:['#ffffff','#7d8894','#e9eef3'],t:'#1f262d',h:['#56616d','#0e1216']},
 br:{f:['#f6c9a0','#7a4420','#e0a06c'],t:'#2e1606',h:['#6b3c1c','#140a04']},
 ik:{f:['#fff6d8','#b9923c','#f4dfa0'],t:'#5a4310',h:['#8a7440','#14110a']},
 he:{f:['#7ffcf4','#0d6f78','#36e6dc'],t:'#c9fffb',h:['#0b5a63','#04100f']},
 eis:{f:['#ffeeb0','#a9842f','#f1d27a'],t:'#f4ffe9',h:['#0f8f80','#03191c']},
 riot:{f:['#ffe0a8','#a3551c','#ffc46b'],t:'#fff0d6',h:['#e0231f','#2a0407']},
 blitz:{f:['#ffe08a','#5d430f','#e7b43c'],t:'#ffe9a8',h:['#4a3a7c','#08060f']},
 tw:{f:['#f7dc8c','#6b4f12','#d3a93e'],t:'#f6dc8d',h:['#4b4416','#0b0a05']}};
const Muster={
 svg:(b,d='')=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" preserveAspectRatio="none"><defs>${d}</defs>${b}</svg>`)}")`,
 lg:(id,l,a='x2="0" y2="1"')=>`<linearGradient id="${id}" ${a}>${l.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`,
 // Gold, Silber, Bronze: geschliffene Flächen
 metall(hell,mit,tief){const r=seeded(11);let s='';for(let i=0;i<9;i++){const x=-20+i*16;s+=`<path d="M${x} 0L${x+14} 0L${x-34} 140L${x-48} 140z" fill="#fff" opacity="${(.05+r()*.17).toFixed(2)}"/>`}
  return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${s}<path d="M0 84Q50 70 100 84V140H0z" fill="${tief}" opacity=".16"/><path d="M50 8L96 60L50 112L4 60z" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/><path d="M50 20L84 60L50 100L16 60z" fill="#fff" opacity=".13"/>`,this.lg('a',[[0,hell],[.5,mit],[1,tief]],'x2=".5" y2="1"'))},
 // Eiskristalle, dahinter ein goldenes Dreieck
 eis(w){const r=seeded(5);let s='';for(let i=0;i<34;i++){const x=r()*110-5,b=4+r()*11,h=18+r()*52,y=84+r()*8;s+=`<path d="M${(x-b/2).toFixed(1)} ${y.toFixed(1)}L${(x+r()*6-3).toFixed(1)} ${(y-h).toFixed(1)}L${(x+b/2).toFixed(1)} ${y.toFixed(1)}z" fill="${['#eafff6','#7ff0cf','#1fb89a','#0b6f78','#0a4a6b'][Math.floor(r()*5)]}" opacity="${(.25+r()*.5).toFixed(2)}"/>`}
  let l='';for(let i=-6;i<=6;i++)l+=`<path d="M${50+i*4} 84L${50+i*17} 140" stroke="${w?'#b9923c':'#7dffc0'}" stroke-opacity=".35" stroke-width=".7"/>`;
  return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${s}<path d="M54 10L88 76H20z" fill="none" stroke="#f5d47c" stroke-width="2.6"/><path d="M54 24L77 69H32z" fill="none" stroke="#c9962e" stroke-width="1.2"/><path d="M0 82h100v58H0z" fill="url(#b)"/>${l}`,this.lg('a',w?[[0,'#f6f7f2'],[.6,'#cdeee2'],[1,'#ffffff']]:[[0,'#0c4b8f'],[.45,'#0a8f86'],[1,'#04302c']])+this.lg('b',w?[[0,'#ffffff'],[1,'#efe9d8']]:[[0,'#0b5b4a'],[1,'#04211d']]))},
 // Fließende Bänder in Rot und Orange, dazu Pinselstriche
 riot(w){const c=['#ff8a3c','#c81f2b','#ffd08a','#7a0f2a','#ff5a36','#3b1030','#ffb45e'];let s='';for(let i=0;i<11;i++){const y=-22+i*13;s+=`<path d="M-10 ${y+22}C20 ${y-14} 42 ${y+40} 66 ${y+10}S104 ${y-18} 116 ${y+14}V${y+30}C96 ${y+6} 78 ${y+44} 58 ${y+30}S16 ${y+16} -10 ${y+42}z" fill="${c[i%7]}" opacity="${w?.34:.72}"/>`}
  return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${s}<path d="M-4 120L40 78L36 92L104 30L100 44L50 96L56 84L4 132z" fill="#14030a" opacity="${w?.18:.5}"/><path fill="url(#b)" d="M0 70h100v70H0z"/>`,this.lg('a',w?[[0,'#fffaf0'],[1,'#f1e3cb']]:[[0,'#e5382b'],[.6,'#8d1420'],[1,'#3a0711']])+this.lg('b',w?[[0,'#fff8ea00'],[.5,'#fff8eae6'],[1,'#fff8ea']]:[[0,'#4a071000'],[.6,'#3f0710e0'],[1,'#2a0409']]))},
 // Gewitter mit goldenen Blitzen
 blitz(w){const r=seeded(21),z=(x,y,n,d)=>{let p=`M${x} ${y}`,a=x,b=y;for(let i=0;i<n;i++){a+=(r()-.5)*22+d;b+=9+r()*6;p+=`L${a.toFixed(1)} ${b.toFixed(1)}`}return p},L=[z(76,-4,10,-2),z(18,-4,9,1.5),z(92,20,8,-4),z(50,-4,6,3)];
  return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${[[20,30,40],[80,22,36],[55,60,44]].map(([x,y,q])=>`<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q*.5}" fill="${w?'#d9b65a':'#c98a24'}" opacity=".16"/>`).join('')}${L.map(p=>`<path d="${p}" fill="none" stroke="#ffb52e" stroke-width="4.5" opacity=".28"/><path d="${p}" fill="none" stroke="#ffd35c" stroke-width="1.7"/><path d="${p}" fill="none" stroke="#fffbe0" stroke-width=".6"/>`).join('')}<path fill="url(#b)" d="M0 66h100v74H0z"/>`,this.lg('a',w?[[0,'#fbf8ee'],[1,'#e9e1cb']]:[[0,'#241c46'],[.55,'#100c22'],[1,'#07060d']])+this.lg('b',w?[[0,'#fffdf500'],[.5,'#fffdf5e6'],[1,'#fffdf5']]:[[0,'#0a081600'],[.55,'#0a0816e6'],[1,'#07060d']]))},
 // Schwarz mit goldenen Streifen
 tw(){let s='';for(let i=0;i<8;i++)s+=`<path d="M${-30+i*19} 140L${24+i*19} 0h${[7,2,10,1.5,4,8,2,5][i]}L${-23+i*19} 140z" fill="${i%2?'#e9c24d':'#8a6a14'}" opacity="${[.5,.9,.3,.9,.55,.35,.9,.4][i]}"/>`;return this.svg(`<path fill="#12110a" d="M0 0h100v140H0z"/>${s}<path fill="url(#b)" d="M0 40h100v100H0z"/>`,this.lg('b',[[0,'#12110a00'],[.5,'#12110ae8'],[1,'#0b0a06']]))},
 ik(){let s='';for(let i=0;i<7;i++)s+=`<path d="M${i*18-10} 0C${i*18+30} 46 ${i*18-34} 84 ${i*18+16} 140" fill="none" stroke="#c9a24a" stroke-opacity=".38" stroke-width=".8"/>`;return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/><path d="M0 0L64 0L0 88z" fill="#fff" opacity=".65"/><path d="M100 26L100 110L40 140H0z" fill="#d9bd78" opacity=".2"/>${s}<path d="M50 14L88 70L50 126L12 70z" fill="none" stroke="#b9923c" stroke-opacity=".5"/>`,this.lg('a',[[0,'#fdfaf0'],[.55,'#f0e6cc'],[1,'#fbf6e6']]))},
 he(){let s='';[[-20,30],[8,14],[30,4],[58,22],[86,3]].forEach(([x,b],i)=>s+=`<path d="M${x} 140L${x+62} 0h${b}L${x+b} 140z" fill="${i%2?'#25f2e4':'#0e7f86'}" opacity="${i%2?.75:.5}"/>`);return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${s}<path fill="url(#b)" d="M0 56h100v84H0z"/>`,this.lg('a',[[0,'#0d4a52'],[1,'#051f22']])+this.lg('b',[[0,'#04191b00'],[.5,'#04191be8'],[1,'#031213']]))},
 rasen(){let s='';for(let i=0;i<7;i++)s+=`<path d="M0 ${i*20}h100v10H0z" fill="#fff" opacity=".045"/>`;return this.svg(`<path fill="url(#a)" d="M0 0h100v140H0z"/>${s}<g fill="none" stroke="#fff" stroke-opacity=".38" stroke-width=".6"><path d="M4 3h92v134H4zM4 70h92M27 3v19h46V3M27 137v-19h46v19M39 3v7h22V3M39 137v-7h22v7"/><ellipse cx="50" cy="70" rx="13" ry="12"/></g>`,this.lg('a',[[0,'#1f7a45'],[1,'#0f4a2a']]))}};
{const H=document.documentElement.style,s=(k,v)=>H.setProperty('--m-'+k,v);
 s('go',Muster.metall('#fff0b0','#e3b53c','#a8760f'));s('si',Muster.metall('#ffffff','#c3ccd5','#7f8b97'));s('br',Muster.metall('#f4c49a','#c07a45','#77431f'));
 s('eis',Muster.eis());s('eisw',Muster.eis(1));s('riot',Muster.riot());s('riotw',Muster.riot(1));s('blitz',Muster.blitz());s('blitzw',Muster.blitz(1));s('tw',Muster.tw());s('tww',Muster.ik());s('ik',Muster.ik());s('he',Muster.he());s('rasen',Muster.rasen())}
// Welches Muster hat diese Karte? Icons bekommen in Events die helle Fassung
const kart=p=>p.t||(p.ik?'ik':p.he?'he':p.r>=75?'go':p.r>=65?'si':'br'),kdes=p=>{const e=p.ev&&evOf(p);return e?e.d:kart(p)},kvar=p=>{const d=kdes(p),w=p.ev&&p.ik,D=DES[d];return `--mu1:var(--m-${d}${w?'w':''});--f1:${D.f[0]};--f2:${D.f[1]};--f3:${D.f[2]};--kt:${w?DES.ik.t:D.t};--h1:${D.h[0]};--h2:${D.h[1]}`};
// Die sechs Werte. Ohne echte Werte aus dem Üblichen für die Position und dem Spielerprofil geschätzt, Event-Karten steigen mit
function werte(p){if(p.wt)return p.wt;const Q=!p.key&&KARTE.find(x=>x.key===p.n);if(Q?.st)return p.wt=Q.st.map(x=>clamp(x+Math.round((p.r-Q.r)*.8),25,99));if(p.st){const d=p.sr?p.r-p.sr:0;return p.wt=p.st.map(x=>Math.min(99,x+Math.round(d*.8)))}
 const B=FC_NORM[p.pos[0]]||FC_NORM.ZM,t=traits(p),z=p.pos[0]==='TW'?[0,t[5],t[2],t[1],0,t[4]]:t;return p.wt=B.map(([a,b,s],k)=>clamp(Math.round(a+b*(p.r-70)+z[k]*s/2.6),25,99))}
const WN={f:['TEM','SCH','PAS','DRI','ABW','KÖR'],t:['ABT','FAN','ABS','REF','TEM','STE']};
// Ohne Foto: gezeichnete Figur im Landestrikot, ein paar Frisuren je nach Nummer
const FIG=['M37 30q0-19 14-19t14 19q-3-9-7-10-9 3-14 0-5 2-7 10z','M36 31q-2-21 15-21t15 21q-2-5-4-8-11 1-22 0-3 3-4 8z','M37 27q1-15 14-15t14 15q-14-7-28 0z'],FIGW=['M36 56q-5-44 15-45 20 1 15 45-4 2-6 0 4-26-3-31-9 3-14 0-4 8-2 31-3 2-5 0z','M37 30q0-19 14-19t14 19q-2-7-6-9-10 3-16 0-4 3-6 9zM63 16q12-4 13 10t-5 20q0-16-8-22z'];
const figur=p=>{const c=NCOL[p.nat]||['#2f6fb3','#b3343a','#2c8a57','#d9a62e','#e9e6df','#6b4fb0'][[...p.nat].reduce((a,x)=>a+x.charCodeAt(0),0)%6],F=p.w?FIGW:FIG;return `<svg class="fig" viewBox="0 0 102 100" aria-hidden="true"><path d="M43 46h16v14l-8 7-8-7z" fill="#2b2f3a"/><path d="M12 100q0-27 18-33l13-5q8 8 16 0l13 5q18 6 18 33z" fill="${c}"/><path d="M43 62q8 8 16 0l4 2q-12 13-24 0z" fill="#fff" opacity=".8"/><path d="M62 63l10 4q18 6 18 33H70z" fill="#000" opacity=".16"/><path d="M38 30q0-17 13-17t13 17q0 15-5 20-4 4-8 4t-8-4q-5-5-5-20z" fill="#3a3f4d"/><path d="${F[p.id%F.length]}" fill="#1b1e27"/></svg>`};
const kbild=p=>{const ph=p.fr?'':photo(p.n);return ph?`<img class="kph" src="${ph}" alt="">`:figur(p)};
// art: m = klein auf dem Platz, s = Sammlung, p = Auswahl mit Werten, g = groß. sub = Zeile unter der Karte
function karte(p,art='s',pos,cls=''){const W=art==='p'||art==='g'?werte(p):0,n=WN[p.pos[0]==='TW'?'t':'f'],l=p.cl.at(-1);
 return `<span class="ka k-${art} d-${kdes(p)} ${cls}" style="${kvar(p)}"><span class="kin"><span class="kre"><span class="kra">${p.r}</span><span class="kpo">${pos||p.pos[0]}</span></span>${kbild(p)}${art==='x'?'':`<span class="kna">${esc(short(p.n))}</span>`}${art==='p'||art==='g'?`<span class="kwt">${W.map((w,i)=>`<span><b>${w}</b><i>${n[i]}</i></span>`).join('')}</span>`:''}${art==='m'||art==='x'?'':`<span class="kfu">${flag(p.nat)}${l&&!p.ik?crest(CLUB[l]):''}</span>`}</span></span>`}
// Alte Aufrufe: Karte mit kleiner Zeile darunter
const vKarte=(p,sub='',cls='')=>`<span class="kbx">${karte(p,/big/.test(cls)?'g':'s','',cls)}${sub?`<small>${sub}</small>`:''}</span>`;
// Karte zu einer Spieler-Nummer, Jugendspieler haben eine eigene ohne Foto
const JUG={id:0,n:'Jugend',r:55,pos:['–'],nat:'',cl:[]},zk=(x,art='m',pos)=>karte(PLAYERS[x]||JUG,art,pos),xk=p=>`<span class="kx">${karte(p||JUG,'x')}</span>`;
// ===== Verbindungen für die Chemie =====
// Liga eines Spielers, und der Verein: Frauen- und Männerteam desselben Vereins gelten als einer
const pliga=p=>p.lg||LIGA[p.cl.at(-1)];
let VKEY=null;
const vkey=p=>{const c=p.cl.at(-1);if(!p.w)return c;if(!VKEY){VKEY={};const M={};for(const q of KARTE)if(!q.w&&!q.ik&&!q.he&&q.cl.length)M[CLUB[q.cl.at(-1)]]??=q.cl.at(-1);for(const q of KARTE)if(q.w&&q.cl.length){const k=q.cl.at(-1);VKEY[k]??=M[CLUB[k]?.replace(' (Frauen)','').replace('Charlton Athletic','Charlton Ath')]||k}}return VKEY[c]||c};
