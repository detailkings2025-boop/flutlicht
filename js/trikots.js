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
const vtOf=q=>{const m=/^v:([A-Z]+?)(2?)$/.exec(typeof q?.pat==='string'?q.pat:'');return m&&KIT[m[1]]?KIT[m[1]][m[2]?1:0]:null};
// Heimtrikot, außer es ist dem eigenen zu ähnlich
function kitFuer(key,q){if(!KIT[key])return rnd(5);const z=h=>[1,3,5].map(i=>parseInt(h.length>4?h.slice(i,i+2):h[(i+1)/2].repeat(2),16)),ich=vtOf(q)?vtOf(q)[0]:+q.pat===DK?'#15130f':+q.pat===GO?'#f8f6f0':COL[q.c],d=c=>{const a=z(c),b=z(ich);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])};return 'v:'+key+(d(KIT[key][0][0])<115&&d(KIT[key][1][0])>d(KIT[key][0][0])?'2':'')}
let vid=0;
function vtJersey(k,n,cls=''){const [a,b,m,z,r]=k,i='v'+(++vid%4000),st=w=>range(7).map(x=>`<path d="M${8+x*16} 0h${w}v104h-${w}z"/>`).join('');
 const mu={s:st(8),n:st(2.2),m:'<path d="M46 0h20v104H46z"/>',q:'<path d="M26 42h60v11H26z"/>',a:'<path d="M0 0h32l-6 104H0zM80 0h32v104H86z"/>'}[m]||'';
 return `<svg class="jersey ${cls}" viewBox="0 0 112 104" aria-hidden="true"><defs><clipPath id="${i}"><path d="M38 6c4 9 32 9 36 0l22 9 13 25-17 9-6-9v57H26V40l-6 9-17-9 13-25z"/></clipPath></defs><g clip-path="url(#${i})"><path d="M0 0h112v104H0z" fill="${a}"/><g fill="${b}">${mu}</g>${m==='m'?`<path d="M44 0h2v104h-2zM66 0h2v104h-2z" fill="${r}"/>`:''}<path d="M1 36l20 11-3 7L-2 43zM111 36L91 47l3 7 20-11z" fill="${r}"/><path d="M26 92h60v6H26z" fill="${r}" opacity=".85"/><path d="M72 0h40v104H78z" fill="#000" opacity=".13"/><path d="M0 0h32l-6 104H0z" fill="#fff" opacity=".07"/></g><path d="M38 6c4 9 32 9 36 0" fill="none" stroke="${r}" stroke-width="5"/><text x="56" y="76" text-anchor="middle" font-size="38" font-weight="900" fill="${z}" stroke="${m==='s'?'#0d0c0b':'#0000'}" stroke-width="${m==='s'?6:0}" paint-order="stroke">${esc(n)}</text></svg>`}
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
