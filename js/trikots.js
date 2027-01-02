// ===== Vereinstrikots und aktuelle Vereine =====
// Frei gezeichnete Trikots in den Vereinsfarben, ohne Wappen und Werbung. Je Verein Heim und Auswärts:
// [Grundfarbe, Zweitfarbe, Muster, Nummer, Besatz, Schriftfarbe auf dunklem Grund]
// Muster: '' einfarbig, s Längsstreifen, n Nadelstreifen, a andere Ärmel, m Mittelband, q Brustband
const KIT={
 FCB:[['#d7112c','#fff','n','#fff','#fff','#ff6b78'],['#f6f4ef','#d7112c','q','#d7112c','#d7112c','#f6f4ef']],
 BVB:[['#fde100','#15140f','n','#15140f','#15140f','#fde100'],['#15140f','#fde100','q','#fde100','#fde100','#fde100']],
 BAR:[['#a3123f','#173a8c','s','#f7d046','#f7d046','#ff6d94'],['#f2c744','#173a8c','','#173a8c','#a3123f','#f2c744']],
 RMA:[['#fbfaf6','#c8a24a','','#1f2a52','#c8a24a','#fbfaf6'],['#1b2450','#c8a24a','n','#f0d48a','#c8a24a','#9fb0ff']],
 MCI:[['#77b9e6','#fff','','#12284b','#fff','#8fcbf3'],['#15181f','#c9f24b','q','#c9f24b','#c9f24b','#c9f24b']],
 LIV:[['#c5112a','#fff','','#fff','#f3e6c2','#ff6b78'],['#f4f1ea','#c5112a','','#c5112a','#1c5a4a','#f4f1ea']],
 ARS:[['#e1121f','#fff','a','#fff','#fff','#ff6b72'],['#16264e','#e9c65a','','#e9c65a','#e9c65a','#9db4ff']],
 PSG:[['#0d2350','#d7112c','m','#fff','#fff','#8fb0ff'],['#f7f5f0','#d7112c','m','#0d2350','#0d2350','#f7f5f0']],
 RBL:[['#f7f6f2','#d4082f','a','#d4082f','#d4082f','#f7f6f2'],['#14213f','#d4082f','q','#fff','#d4082f','#9db4ff']],
 ACM:[['#d1101f','#131110','s','#fff','#131110','#ff6b72'],['#f6f3ec','#d1101f','m','#131110','#d1101f','#f6f3ec']],
 CHE:[['#123fa0','#fff','','#fff','#f3e6c2','#7fa6ff'],['#f3efe4','#123fa0','','#123fa0','#d7112c','#f3efe4']],
 JUV:[['#f8f7f3','#121211','s','#e9c65a','#121211','#f8f7f3'],['#183a6b','#f2a9c0','','#f2a9c0','#f2a9c0','#f2a9c0']]};
// Erspielte Trikots (pat = 'e:Name'): wie oben, dazu Name und eigenes Muster. Alles eigene Entwürfe
// X(i) zeichnet das Muster, i ist eine eindeutige Kennung für Verläufe
const vGrad=(i,l,o='x1="0" y1="0" x2="0" y2="1"')=>`<linearGradient id="${i}g" ${o}>${l.map(([p,c])=>`<stop offset="${p}" stop-color="${c}"/>`).join('')}</linearGradient>`,vFl=i=>`<path d="M0 0h112v104H0z" fill="url(#${i}g)"/>`;
const EKIT={
 welle:['#0fb5b0','#07576b','q','#fff','#eafffb','#5ff0e6','Brandung',i=>vGrad(i,[[0,'#7ff3e0'],[.45,'#12b3b5'],[1,'#053e57']])+vFl(i)+range(6).map(k=>`<path d="M-4 ${26+k*14}q10 -9 20 0t20 0t20 0t20 0t20 0t20 0v7q-10 -9 -20 0t-20 0t-20 0t-20 0t-20 0t-20 0z" fill="${k%2?'#fff':'#032c42'}" opacity="${k%2?.3:.34}"/>`).join('')],
 karo:['#d3142b','#f7f5f0','s','#fff','#141112','#ff6b78','Schachbrett',()=>range(8).flatMap(x=>range(8).map(y=>(x+y)%2?`<path d="M${x*15-4} ${y*15-2}h15v15h-15z" fill="#f7f5f0"/>`:'')).join('')],
 nacht:['#0b1030','#22e0ff','n','#fff','#ff3fb4','#5fe9ff','Nachtschicht',i=>vGrad(i,[[0,'#090d2b'],[.6,'#23125c'],[1,'#5b1470']])+vFl(i)+'<g fill="none" stroke-width="2.2"><path d="M26 30L56 62L86 30M26 78L56 110L86 78" stroke="#22e0ff"/><path d="M26 42L56 74L86 42M26 90L56 122L86 90" stroke="#ff3fb4"/><path d="M0 46L24 20M112 46L88 20" stroke="#22e0ff"/></g>'],
 eis:['#dff4ff','#7cc4ef','m','#0b3a66','#3d93cf','#dff4ff','Ewiges Eis',()=>'<path d="M0 0h112v104H0z" fill="#d9f1ff"/><path d="M26 0L50 34L26 58zM86 104L60 70L86 40zM26 104L44 74L58 104z" fill="#8fd0f5"/><path d="M50 34L72 12L86 40L60 70zM0 20L22 30L8 60z" fill="#b8e3fb"/><path d="M50 34L60 70L44 74L26 58zM112 14L90 28L104 60z" fill="#5fb0e2"/><path d="M60 70L86 104H58L44 74z" fill="#eefaff"/><path d="M26 58L50 34L60 70L44 74zM50 34L72 12M60 70L86 40M44 74L58 104" fill="none" stroke="#fff" stroke-width="1.4"/>'],
 blitz:['#5b1fc4','#ffe23d','m','#fff','#ffe23d','#b58bff','Gewitter',i=>vGrad(i,[[0,'#8a43ff'],[1,'#2a0a6b']])+vFl(i)+'<path d="M74 -4L34 56h22L38 108L88 42H62L86 -4z" fill="#ffe23d"/><path d="M74 -4L34 56h22L38 108" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>'],
 smaragd:['#0b6b43','#33d08a','a','#eaffd8','#c8f56a','#57e6a2','Smaragd',()=>'<path d="M0 0h112v104H0z" fill="#0a5f3c"/><path d="M56 20L86 44L56 62L26 44z" fill="#35c884"/><path d="M26 44L56 62L26 92zM86 0L86 44L56 20z" fill="#128a58"/><path d="M86 44L56 62L86 92zM26 0L26 44L56 20z" fill="#0e7349"/><path d="M26 92L56 62L86 92L56 110z" fill="#1fa86c"/><path d="M0 16L24 12L16 50zM112 16L88 12L96 50z" fill="#25b878"/>'],
 rosa:['#ff7eb6','#26131f','q','#fff','#26131f','#ff9ecb','Flamingo',i=>vGrad(i,[[0,'#ffb199'],[.5,'#ff6fae'],[1,'#c9368c']])+vFl(i)+range(7).flatMap(y=>range(9).map(x=>`<circle cx="${22+x*8.5+(y%2)*4.2}" cy="${100-y*8}" r="${3.6-y*.5}" fill="#26131f" opacity=".8"/>`)).join('')],
 retro:['#f3e4c3','#d9601f','q','#3a2416','#3a2416','#f3e4c3','Flohmarkt',()=>'<path d="M0 0h112v104H0z" fill="#f3e4c3"/><path d="M0 34h112v8H0z" fill="#8c2f17"/><path d="M0 42h112v8H0z" fill="#d9601f"/><path d="M0 50h112v8H0z" fill="#eda92c"/><path d="M0 58h112v8H0z" fill="#2c7a72"/>'],
 lava:['#15100f','#ff6a1a','q','#fff','#ff8a1f','#ff9350','Vulkan',i=>vGrad(i,[[0,'#ffe14a'],[.5,'#ff7a1a'],[1,'#c2150c']],'x1="0" y1=".35" x2="0" y2="1"')+'<path d="M0 0h112v104H0z" fill="#15100f"/>'+`<path d="M26 104V58c6 8 7 14 8 20c6-10 2-22 8-36c4 12 9 16 8 30c6-8 6-18 12-26c2 12 8 16 6 30c6-6 6-14 10-22c4 8 6 12 8 20v40z" fill="url(#${i}g)"/><path d="M30 104c2-10 8-14 10-24c4 8 6 10 8 16c4-6 6-12 10-18c2 8 6 10 8 16c4-4 6-6 8-12c4 8 6 12 8 22z" fill="#fff2a0" opacity=".75"/><path d="M0 52l24-20l-6 30zM112 52L88 32l6 30z" fill="url(#${i}g)"/>`],
 boss:['#0c0708','#e0142a','n','#fff','#e0142a','#ff5a68','Bossjäger',()=>'<path d="M0 0h112v104H0z" fill="#0f090a"/><g fill="#e0142a"><path d="M30 8C44 40 48 70 42 104L36 104C40 72 38 42 26 16z"/><path d="M50 14C62 44 64 74 58 104L51 104C56 74 55 44 44 14z"/><path d="M70 8C82 40 82 72 75 104L67 104C73 72 73 40 62 12z"/><path d="M14 20L26 44L20 52zM98 20L86 44L92 52z"/></g>'],
 koenig:['#5c0f2b','#d8dce6','n','#fff','#d8dce6','#ff8fae','König der Liga',i=>vGrad(i,[[0,'#8b1740'],[1,'#35061a']])+vFl(i)+range(5).flatMap(y=>range(4).map(x=>`<path transform="translate(${30+x*17+(y%2)*8} ${24+y*17})" d="M-5 4L-6.500 -3L-2.600 0L0 -5L2.600 0L6.500 -3L5 4z" fill="#d8dce6" opacity=".55"/>`)).join('')],
 sammler:['#1a2547','#ffd24a','q','#fff','#ffd24a','#9db4ff','Sammelheft',()=>{const F=['#e5343d','#ffd24a','#2f7de0','#fff','#1f9d57','#7b3fd0','#ff8a2a','#19b5b0'];return '<path d="M0 0h112v104H0z" fill="#1a2547"/>'+range(5).flatMap(y=>range(7).map(x=>`<rect x="${1+x*16}" y="${4+y*21}" width="13" height="18" rx="2" fill="${F[(x*3+y*5)%8]}" opacity="${(x+y)%4?'.95':'.28'}"/>`)).join('')}],
 platin:['#cfd6ee','#9be8ff','m','#1b2038','#fff','#dfe6ff','Platin',i=>vGrad(i,[[0,'#ffd1f3'],[.25,'#b9c9ff'],[.5,'#a8fff0'],[.75,'#fff6b8'],[1,'#ffb9d9']],'x1="0" y1="0" x2="1" y2="1"')+vFl(i)+'<g fill="#fff"><path d="M26 10L60 50L26 70z" opacity=".38"/><path d="M86 20L60 50L86 84z" opacity=".22"/><path d="M26 104L60 50L74 104z" opacity=".3"/></g><path d="M26 10L60 50L26 70M86 20L60 50L86 84M26 104L60 50L74 104" fill="none" stroke="#fff" stroke-width="1.2"/>']};
// Heimtrikots für die Galerie-Belohnung, wo es oben noch keins gibt: Verein|Grundfarbe,Zweitfarbe,Muster,Nummer,Besatz. Übrige Vereine bekommen feste Farben aus ihrem Namen
const KHT=`VFB|fff,e32219,q,1a1a1a,e32219
TSG|1961b5,fff,,fff,fff
LEV|e32221,111,n,fff,111
SCF|c8102e,fff,,fff,111
SGE|15151a,e1000f,n,fff,e1000f
M05|c3141e,fff,,fff,fff
BMG|fff,111,,111,1b8a4a
HSV|fff,0a3f86,,0a3f86,0a3f86
SVW|1d9053,fff,,fff,fff
KOE|fff,ed1c24,q,ed1c24,ed1c24
S04|004d9d,fff,,fff,fff
FCU|eb1923,fff,,fff,fde100
FCA|fff,ba3733,,ba3733,46714d
BSC|005ca9,fff,s,fff,fff
x9k|fff,111,q,111,111
SCP|1a4f9c,111,s,fff,111
MUN|da291c,fff,,fff,111
EVE|14409c,fff,,fff,fff
TOT|fff,132257,,132257,132257
SUN|e3172c,fff,s,fff,111
AVL|670e36,95bfe5,a,fff,95bfe5
x3c|2350b0,fff,,fff,fff
xw|dd1020,fff,,fff,fff
NEW|f7f6f2,15151a,s,fff,15151a
x1c|1b458f,c4122e,s,fff,c4122e
BRE|e30613,fff,s,fff,111
x1m|fff,ffcd00,,1d428a,ffcd00
xh|0057b8,fff,s,fff,0057b8
x1p|c81f2d,111,s,fff,111
x1u|fff,111,,111,111
x2n|f5a12d,111,s,fff,111
WHU|7a263a,1bb1e7,a,fff,1bb1e7
x4r|5cbfeb,fff,,12284b,fff
ATM|cb3524,fff,s,fff,272e61
ATH|ee2523,fff,s,fff,111
RSO|0067b1,fff,s,fff,0067b1
xr|0b9a52,fff,s,fff,0b9a52
x10|ffe14a,005187,,005187,005187
x11|b8142c,0a1f44,a,fff,0a1f44
x1q|1f6fc4,fff,s,fff,1f6fc4
x1i|8ac3ee,fff,,c8102e,c8102e
x1l|fff,e53027,q,111,e53027
x1w|0a55a5,fff,,fff,fff
SEV|fff,d81920,,d81920,d81920
x25|b4053f,004d98,s,fff,004d98
ESP|007fc8,fff,s,fff,007fc8
x2v|fff,00843d,,00843d,00843d
VAL|fff,111,,111,ee7b10
x38|0761af,fff,s,fff,0761af
x4n|fff,05642c,q,05642c,05642c
x4g|79b6e8,fff,s,12284b,12284b
INT|0b3b8c,111,s,fff,111
NAP|12a0d7,fff,,fff,fff
ATA|1e71b8,111,s,fff,111
ROM|8e1f2f,f0bc42,,f0bc42,f0bc42
xm|ffe11a,d8152b,s,fff,1c3f94
xq|1550a8,fff,,fff,fff
FIO|5b2c92,fff,,fff,d4af37
x18|00a752,111,s,fff,111
LAZ|87d8f7,fff,,12336b,12336b
x1d|a21c26,1a2f48,s,fff,1a2f48
x1z|8a1e03,fff,,fff,fff
x21|b01028,002350,a,fff,002350
x3e|ffd900,0055a5,,0055a5,0055a5
x3g|f7f6f2,15151a,s,fff,15151a
x4e|15151a,ff6600,,fff,00843d
x50|a8142a,0b2545,a,fff,0b2545
x53|e3001b,fff,m,fff,fff
x58|fff,111,q,111,ffd200
x15|ffe500,d8152b,s,fff,d8152b
OL|fff,14387f,q,d81920,d81920
x1g|e13327,111,a,fff,111
ASM|e63031,fff,a,fff,d4af37
OM|fff,2faee0,,2faee0,2faee0
LIL|e01e13,20325f,a,fff,20325f
x1f|009fe3,fff,,fff,fff
xg|0c1f4a,58b8e8,q,fff,58b8e8
x3k|5b2e86,fff,,fff,fff
x3o|f58113,111,,111,111
x3v|e2001a,fff,,fff,fff
x45|c8102e,111,s,fff,111
x4m|b5121b,ffcc00,q,fff,ffcc00
x51|f7f6f2,15151a,s,fff,15151a
x5b|fff,1b4d9b,,1b4d9b,1b4d9b
x6f|79bde8,0f2240,a,0f2240,0f2240
x84|0055a4,fff,n,fff,fff`,KHC={};
const hellK=h=>{const z=h.slice(1).match(h.length>5?/../g:/./g).map(x=>parseInt(x.length>1?x:x+x,16)),l=(z[0]*.3+z[1]*.59+z[2]*.11)/255,t=l>.6?0:(.68-l)/(1-l);return '#'+z.map(x=>Math.round(x+(255-x)*t).toString(16).padStart(2,'0')).join('')};
const FAPA=['#c8102e,#fff','#1d4fb0,#fff','#0f8a4a,#fff','#fff,#c8102e','#fff,#1d4fb0','#ffd400,#15151a','#15151a,#ffd400','#f27a1a,#15151a','#6b1f3a,#9fd0ee','#5b2e86,#fff','#7cc4ec,#12284b','#10264f,#e0b94a','#0c6b52,#ffd400','#15151a,#fff'];
const kitH=k=>KHC[k]||=(()=>{if(KIT[k])return KIT[k][0];const t=KHT.split('\n').find(x=>x.startsWith(k+'|')),f=x=>x[0]==='#'?x:'#'+x;if(t){const [a,b,m,z,r]=t.slice(k.length+1).split(',');return[f(a),f(b),m,m==='m'&&z===b?f(a):f(z),f(r),hellK(f(a)),'',0,m==='q'&&z===b?f(a):'']}
 const h=hashS('kit'+k),[a,b]=(CC[k]?CC[k].join():FAPA[h%FAPA.length]).split(','),m=['','n','a','q','m',''][(h>>>8)%6];return[a,b,m,m==='m'?a:b,b,hellK(a),'',0,m==='q'?a:'']})();
// Im Duell dürfen sich zwei Trikots nicht gleichen: Das zweite Team tauscht dann seine Farben, notfalls Weiß oder Schwarz
const nahF=(x,y)=>{const z=h=>h.slice(1).match(h.length>5?/../g:/./g).map(c=>parseInt(c.length>1?c:c+c,16)),A=z(x),B=z(y);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])<100};
const vtDuell=t=>{const b=vtOf(TP(t)),a=t===1&&b&&vtOf(TP(0));if(!a||!nahF(a[0],b[0]))return b;const f=[b[1],'#ffffff','#15151a'].find(x=>!nahF(x,a[0]));return[f,b[0],b[2]==='s'?'':b[2],nahF(f,b[0])?a[0]:b[0],b[0],hellK(f)]};
const ekOk=v=>typeof v==='string'&&v.slice(0,2)==='e:'&&Object.hasOwn(EKIT,v.slice(2));
const vtOf=q=>{if(ekOk(q?.pat))return EKIT[q.pat.slice(2)];const m=/^v:([A-Z]+?)(2?)$/.exec(typeof q?.pat==='string'?q.pat:'');if(m&&KIT[m[1]])return KIT[m[1]][m[2]?1:0];return patOk(q?.pat)?kitH(q.pat.slice(2)):null};
// Darf ein Mitspieler das tragen? Erspielte (e:) oder Vereinstrikots (v:)
const patOk=v=>ekOk(v)||typeof v==='string'&&v.slice(0,2)==='v:'&&Object.hasOwn(CLUB,v.slice(2));
// Aufschlag, wenn eine Farbe dem Trikot von q zu ähnlich ist
const nahK=(h,q)=>{const a=vtOf(q)?.[0];return a&&nahF(a,h)?999:0};
// Heimtrikot, außer es ist dem eigenen zu ähnlich
function kitFuer(key,q){if(!KIT[key])return rnd(5);const z=h=>[1,3,5].map(i=>parseInt(h.length>4?h.slice(i,i+2):h[(i+1)/2].repeat(2),16)),ich=vtOf(q)?vtOf(q)[0]:+q.pat===DK?'#15130f':+q.pat===GO?'#f8f6f0':COL[q.c],d=c=>{const a=z(c),b=z(ich);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])};return 'v:'+key+(d(KIT[key][0][0])<115&&d(KIT[key][1][0])>d(KIT[key][0][0])?'2':'')}
let vid=0;
function vtJersey(k,n,cls=''){const [a,b,m,z,r]=k,i='v'+(++vid%4000),st=w=>range(7).map(x=>`<path d="M${8+x*16} 0h${w}v104h-${w}z"/>`).join('');
 const mu={s:st(8),n:st(2.2),m:'<path d="M46 0h20v104H46z"/>',q:'<path d="M26 42h60v11H26z"/>',a:'<path d="M0 0h32l-6 104H0zM80 0h32v104H86z"/>'}[m]||'';
 return `<svg class="jersey ${cls}" viewBox="0 0 112 104" aria-hidden="true"><defs><clipPath id="${i}"><path d="M38 6c4 9 32 9 36 0l22 9 13 25-17 9-6-9v57H26V40l-6 9-17-9 13-25z"/></clipPath></defs><g clip-path="url(#${i})"><path d="M0 0h112v104H0z" fill="${a}"/>${k[7]?k[7](i):`<g fill="${b}">${mu}</g>`}${m==='m'&&!k[7]?`<path d="M44 0h2v104h-2zM66 0h2v104h-2z" fill="${r}"/>`:''}<path d="M1 36l20 11-3 7L-2 43zM111 36L91 47l3 7 20-11z" fill="${r}"/><path d="M26 92h60v6H26z" fill="${r}" opacity=".85"/><path d="M72 0h40v104H78z" fill="#000" opacity=".13"/><path d="M0 0h32l-6 104H0z" fill="#fff" opacity=".07"/></g><path d="M38 6c4 9 32 9 36 0" fill="none" stroke="${r}" stroke-width="5"/><text x="56" y="76" text-anchor="middle" font-size="38" font-weight="900" fill="${z}" stroke="${k[7]?k[3]==='#fff'||k[3]==='#eaffd8'?'#0d0c0b':'#fff':m==='s'?'#0d0c0b':k[8]||'#0000'}" stroke-width="${k[7]||m==='s'||k[8]?6:0}" paint-order="stroke">${esc(n)}</text></svg>`}
// Spielerkreis in der Simulation mit den Farben des Trikots
function vtKreis(c,k,x,y,R,tw){const [a,b,m]=k;if(tw){c.fillStyle='#57c26b';c.beginPath();c.arc(x,y,R,0,7);c.fill();return'#0d1f10'}c.save();c.beginPath();c.arc(x,y,R,0,7);c.clip();c.fillStyle=a;c.fillRect(x-R,y-R,2*R,2*R);c.fillStyle=b;
 if(m==='s')for(const d of [-.95,-.19,.57])c.fillRect(x+d*R,y-R,R*.38,2*R);else if(m==='n')for(const d of [-.6,0,.6])c.fillRect(x+d*R-.6,y-R,1.2,2*R);else if(m==='m')c.fillRect(x-R*.28,y-R,R*.56,2*R);else if(m==='q')c.fillRect(x-R,y-R*.95,2*R,R*.42);else if(m==='a'){c.fillRect(x-R,y-R,R*.45,2*R);c.fillRect(x+R*.55,y-R,R*.45,2*R)}c.restore();return k[3]}
// --- Aktueller Verein eines Spielers für alle Anzeigen ---
// Die Quizdaten zählen alle Stationen auf. Hier gilt: Karte aus FC 27, sonst die laufende Station, sonst keiner.
let AKM=null;const akv=p=>{if(!p)return null;if(p.akv!==undefined)return p.akv;const V=CLUB[p.cl.at(-1)];if(p.ik)return p.akv=null;
 if(p.lg)return p.akv=V||null;if(!AKM){AKM={};for(const q of KARTE)if(q.lg&&!q.ev&&!q.ik&&!q.he&&!q.w)(AKM[q.n]??=[]).push(q)}
 const v=VBY[p.key?byName[p.n]?.id:p.id];
 if(p.he){const s={};for(const x of v?.st||[])s[x.c]=(s[x.c]||0)+(x.sp||0);const t=Object.entries(s).sort((a,b)=>b[1]-a[1])[0];return p.akv=t?CLUB[t[0]]||t[0]:V||null}
 const f=AKM[p.n]?.find(q=>q.nat===p.nat&&Math.abs(q.r-p.r)<=13);if(f)return p.akv=CLUB[f.cl.at(-1)];
 const n=v?.st.filter(s=>s.now).at(-1);return p.akv=n?CLUB[n.c]||n.c:null};
