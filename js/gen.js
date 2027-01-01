// ===== Fragen-Werkstatt =====
// Baut Fragen, Listen und Vergleiche aus den echten Lebensläufen der Spieler, damit sich nichts wiederholt.
// Jede Frage hat einen festen Schlüssel: Im Spielstand steht nur der Schlüssel, jedes Gerät baut daraus dieselbe Frage.
const LVL=['d','Schwierigkeit',[[1,'Leicht'],[2,'Mittel'],[3,'Schwer'],[4,'Profi']],0];
const DN=['Leicht','Mittel','Schwer','Profi'];
// VI: Lebenslauf je Spieler. fr = Bekanntheit von 0 (kennt jeder) bis 1
const VI=(()=>{const l=VITA_RAW.split('\n').map(x=>{const [n,by,h,o,cap,go,f,st,ju,tr]=x.split('|'),p=byName[n];if(!p)return null;
   return{p,n,by:+by||0,h:+h||0,o,cap:+cap||0,go:+go||0,f:+f||(p.r-60)*2.5,st:st?st.split(';').map(s=>{const [y,c,sp,t,L]=s.split(','),[a,b]=y.split('-');return{a:+a,b:+b||2027,c,sp:sp===''?null:+sp,t:t===''?null:+t,L:!!L,now:!b}}):[],ju:ju?ju.split(';'):[],tr:tr?tr.split(';'):[]}}).filter(Boolean);
  // Bekanntheit: Sprachen in Wikipedia, dazu die Stärke im Spiel. Zweite Liga und Randfiguren nach hinten
  // Wer vor 2014 aufgehört hat, rückt nach hinten: Die Spieler hier sind jung. L = letztes Jahr auf dem Platz
  l.forEach(v=>v.L=Math.min(Math.max(0,...v.st.map(s=>s.now?2027:s.b)),v.by?v.by+38:2027));const alt=v=>v.L<2014?Math.min(60,12+(2014-v.L)*2.5):v.L>2025?-15:0;
  const sc=v=>v.f+(v.p.r-75)*2.2-(v.p.l2?45:0)-(v.p.x?25:0)-alt(v);l.sort((a,b)=>sc(b)-sc(a)||a.p.id-b.p.id);l.forEach((v,i)=>v.fr=i/l.length);return l})();
const VBY={};VI.forEach(v=>VBY[v.p.id]=v);
const frOf=p=>VBY[p?.id]?.fr??(p?clamp((92-p.r)/22,.15,1):.9);
const cn=c=>CLUB[c]||c;
// Verhältniswort passend zum Vereinsnamen: „vom FC Barcelona“, aber „von Dortmund“
const ART=/^(?:FC|AC|SC|SV|VfB|VfL|HSV|SSC|FK|SK|CF|CA|CD|CR|OSC|RC|RCD|CSD|TSV|KV|KRC|KAA|PSV|\d+\.? FC|\d+\. FSV|FSV|Karlsruher SC|Hamburger SV)\b/;
const vr=(w,c)=>(ART.test(cn(c))?{von:'vom',zu:'zum',bei:'beim','für':'für den'}[w]:w)+' '+cn(c),fuer=l=>l.slice(0,-1).map(c=>vr('für',c)).join(', ')+' und '+vr('für',l.at(-1));
const CAL={FCB:'Bayern;Bayern München;FC Bayern München;FCB',BVB:'BVB;Borussia Dortmund',LEV:'Bayer Leverkusen;Bayer 04',RBL:'Leipzig;RBL',SGE:'Eintracht Frankfurt;Eintracht',S04:'FC Schalke 04;Schalke 04',BMG:'Gladbach;Borussia Mönchengladbach;Mönchengladbach',SVW:'Werder;Bremen;SV Werder Bremen',HSV:'Hamburger SV;Hamburg',VFB:'VfB Stuttgart;VfB',WOB:'VfL Wolfsburg',TSG:'TSG Hoffenheim;TSG',SCF:'SC Freiburg',KOE:'Köln;FC Köln;Effzeh',BSC:'Hertha;Berlin',M05:'Mainz;FSV Mainz',FCA:'FC Augsburg',FCU:'Union;Union Berlin',RMA:'Real',BAR:'Barcelona;Barca;FC Barcelona',ATM:'Atletico;Atletico Madrid',SEV:'Sevilla',VAL:'Valencia',RSO:'San Sebastian;Real Sociedad San Sebastian',ATH:'Bilbao;Athletic',ESP:'Espanyol Barcelona',MCI:'ManCity;Man City;City;Manchester City',MUN:'ManU;Man United;United;Man U',LIV:'Liverpool;LFC',CHE:'Chelsea',ARS:'Arsenal;Arsenal London',TOT:'Tottenham Hotspur;Spurs',NEW:'Newcastle United',AVL:'Villa',EVE:'Everton',LEI:'Leicester City',WHU:'West Ham United',BRE:'FC Brentford',SUN:'AFC Sunderland',JUV:'Juventus Turin;Juve;Turin',INT:'Inter;Inter Milan',ACM:'Milan;AC Milan',NAP:'Neapel;Napoli',ROM:'Rom;Roma;AS Roma',LAZ:'Lazio',FIO:'AC Florenz;Fiorentina',ATA:'Atalanta Bergamo;Bergamo',PSG:'PSG;Paris;Paris Saint-Germain',OM:'Olympique Marseille;OM',OL:'Olympique Lyon;OL',ASM:'AS Monaco',LIL:'OSC Lille',BOC:'VfL Bochum',STP:'St. Pauli;FC St. Pauli;Pauli'};
const GW=new Set('fc sc ac as ss ssc cf cd ca sv vfl vfb tsv fk sk ud rc rcd cr se ec 1 stade real deportivo atletico olympique racing sporting united city club athletic'.split(' '));
const caC={},ca=c=>caC[c]??=(()=>{const n=cn(c),a=[n,...(CAL[c]?CAL[c].split(';'):[])];if(!CLUB[c]){const w=n.split(' ');if(w.length>1){const r=w.filter(x=>!GW.has(norm(x))&&!/^\d+\.?$/.test(x));if(r.length)a.push(r.join(' '));const z=r.filter(x=>x.length>4);if(z.length===1)a.push(z[0])}}return[...new Set(a)]})();
const NALT={'gb-eng':['England','Großbritannien'],nl:['Niederlande','Holland'],us:['USA','Amerika','Vereinigte Staaten'],ba:['Bosnien','Bosnien-Herzegowina','Bosnien und Herzegowina'],kr:['Südkorea','Korea'],cz:['Tschechien','Tschechoslowakei'],sk:['Slowakei','Tschechoslowakei'],rs:['Serbien','Jugoslawien','Serbien und Montenegro'],me:['Montenegro','Jugoslawien','Serbien und Montenegro'],mk:['Nordmazedonien','Mazedonien','Jugoslawien'],si:['Slowenien','Jugoslawien'],hr:['Kroatien','Jugoslawien'],ua:['Ukraine','Sowjetunion'],ru:['Russland','UdSSR','Sowjetunion'],ci:['Elfenbeinküste','Cote d Ivoire']};
const ADJ={de:'deutschen',fr:'französischen',es:'spanischen',br:'brasilianischen',nl:'niederländischen',it:'italienischen',ar:'argentinischen',pt:'portugiesischen','gb-eng':'englischen',hr:'kroatischen',be:'belgischen',tr:'türkischen',pl:'polnischen',uy:'uruguayischen'};
const LEUT={de:'Deutsche',fr:'Franzosen',es:'Spanier',br:'Brasilianer',nl:'Niederländer',it:'Italiener',ar:'Argentinier',pt:'Portugiesen','gb-eng':'Engländer',hr:'Kroaten',be:'Belgier',tr:'Türken',pl:'Polen',uy:'Uruguayer'};
const bis=s=>s.now?'heute':s.b,YR=2027;

// Alle Fragen: {k Schlüssel, f Frage, a Antworten, s Schwierigkeit 0–1, t Art, c Vereine, n Land, p Positionsgruppe, y Jahr, v Spieler}
// Drei Zahlen zur Auswahl. Die richtige ist gleich oft die kleinste, mittlere und größte und steht an jeder Stelle gleich oft.
// Aus der Nummer des Spielers berechnet, damit alle Geräte dieselbe Frage zeigen
function dreiZ(z,id){const r=seeded(id*7919+z);for(let i=0;i<5;i++)r();const o=z>150?1+Math.floor(r()*2):Math.floor(r()*3),f=()=>z>150?.1+r()*.05:.2+r()*.1,l=[z];let u=z,h=z;
  for(let i=0;i<o;i++)l.push(u=Math.round(u*(1-f())));for(let i=o;i<2;i++)l.push(h=Math.round(h*(1+f())));
  for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
let AQ=null,QK={};
// Grundwert je Frageart: Nationalmannschaft weiß fast jeder, Geburtsjahre fast keiner
const QB={land:0,wech:.12,kam:.16,weg:.16,alt:.12,gr:.14,lt:.24,cap:.28,trn:.28,tore:.3,treu:.3,erst:.32,leih:.34,jug:.38,sp:.44,ort:.5,jahr:.56};
function allQ(){if(AQ)return AQ;const Q=[],has1=(v,l)=>l.every(c=>v.st.some(s=>s.c===c)||v.p.cl.includes(c));
  // s = Schwierigkeit: Art der Frage, Bekanntheit des Spielers und wie lange es her ist. old = spielt vor 2014
  const add=(v,t,i,f,a,b,o={})=>{const y=o.y||0,q={k:`${t}${v.p.id}${i===''?'':'.'+i}`,f,a:[...new Set(a)],s:clamp(QB[t]+(b||0)+v.fr*.8+(y&&y<2014?Math.min(.45,.12+(2014-y)*.025):y&&y<2018?.07:0)+(v.L<2022?.05:0),0,1),t,v:v.p.id,n:v.p.nat,p:v.p.pos[0]==='TW'?0:/V$|ABW/.test(v.p.pos[0])?1:/M$|MIT/.test(v.p.pos[0])?2:3,c:o.c||[],y,old:y&&y<2014||v.L<2014?1:0};Q.push(q);QK[q.k]=q};
  // „von Juventus Next Gen zu …?“ beantwortet sich selbst: Solche Wechsel im gleichen Klub kommen nicht vor
  const wt=c=>norm(cn(c)).split(' ').filter(w=>w.length>3&&!GW.has(w)),selb=(a,b)=>!(CLUB[a]&&CLUB[b])&&wt(a).some(w=>wt(b).includes(w)),fern=c=>CLUB[c]?0:.12;
  const hard=c=>CLUB[c]?0:.3;
  for(const v of VI){const n=v.n,S=v.st,own=S.filter(s=>!s.L);
    for(let i=1;i<own.length;i++){const x=own[i-1],y=own[i];if(y.a<1985||x.c===y.c||selb(x.c,y.c)||Math.abs(y.a-x.b)>1||!(CLUB[x.c]||CLUB[y.c]))continue;
      if(own.filter(s=>s.a===y.a).length===1){add(v,'wech',i,`Zu welchem Verein wechselte ${n} im Jahr ${y.a} ${vr('von',x.c)}?`,ca(y.c),hard(y.c)+fern(x.c),{c:[x.c,y.c],y:y.a});add(v,'kam',i,`Von welchem Verein kam ${n} im Jahr ${y.a} ${vr('zu',y.c)}?`,ca(x.c),hard(x.c)+fern(y.c),{c:[x.c,y.c],y:y.a})}}
    if(own.length>1&&own[0].a>1950)add(v,'erst','',`Bei welchem Verein begann ${n} seine Profikarriere?`,ca(own[0].c),hard(own[0].c),{c:[own[0].c],y:own[0].a});
    const L=S.filter(s=>s.L);L.forEach((s,i)=>{const same=L.filter(z=>Math.abs(z.a-s.a)<2);add(v,'leih',i,`An welchen Verein war ${n} ab ${s.a} ausgeliehen?`,same.flatMap(z=>ca(z.c)),hard(s.c),{c:[s.c],y:s.a})});
    S.forEach((s,i)=>{if(!CLUB[s.c]&&(s.sp||0)<150)return;const sum=x=>x;if(s.t>=35)add(v,'tore',i,`Wer erzielte von ${s.a} bis ${bis(s)} genau ${s.t} Ligatore ${vr('für',s.c)}?`,v.p.al,-Math.min(.14,s.t/1400),{c:[s.c],y:s.b});
      else if(s.sp>=180&&!s.now)add(v,'sp',i,`Wer machte von ${s.a} bis ${bis(s)} ${s.sp} Ligaspiele ${vr('für',s.c)}?`,v.p.al,-Math.min(.14,s.sp/3500),{c:[s.c],y:s.b});
      if(s.b-s.a>=9&&CLUB[s.c]){const w=VI.filter(z=>z.st.some(q=>q.c===s.c&&q.a<=s.a&&q.b>=s.b)).sort((a,b)=>(b===v)-(a===v));add(v,'treu',i,`Wer stand von ${s.a} bis ${bis(s)} durchgehend ${vr('bei',s.c)} unter Vertrag?`,w.flatMap(z=>z.p.al),0,{c:[s.c],y:s.b})}});
    const U=[...new Set(S.map(s=>s.c))],big=U.filter(c=>CLUB[c]);
    if(U.length>=3&&big.length>=2){const l=(big.length>=3?big:[...big,...U.filter(c=>!CLUB[c])]).slice(0,4),w=VI.filter(z=>has1(z,l)).sort((a,b)=>(b===v)-(a===v));let al=w.flatMap(z=>z.p.al);if(l.every(c=>CLUB[c]))al=al.concat(MORE.filter(m=>l.every(c=>m.cl.includes(c))).flatMap(m=>m.al));
      add(v,'weg','',`Wer spielte in seiner Karriere ${fuer(l)}?`,al,0,{c:l,y:S.at(-1).b})}
    if(v.cap>=3)add(v,'land','',`Für welche Nationalmannschaft spielt${v.st.some(s=>s.now)?'':'e'} ${n}?`,NALT[v.p.nat]||[NAT[v.p.nat]],0,{y:S.at(-1)?.b});
    if(v.o)add(v,'ort','',`In welcher Stadt wurde ${n} geboren?`,[v.o],0,{});
    if(v.by&&v.fr<.5)add(v,'jahr','',`In welchem Jahr wurde ${n} geboren?`,[String(v.by)],0,{});
    const J=v.ju.filter(c=>CLUB[c]);if(J.length){add(v,'jug','',`Bei welchem Profiklub spielte ${n} in der Jugend?`,v.ju.flatMap(ca).sort((a,b)=>(b===cn(J.at(-1)))-(a===cn(J.at(-1)))),0,{c:J})}
    const T=v.tr.filter(c=>CLUB[c]);if(T.length)add(v,'trn','',`Welchen großen Klub trainierte ${n} nach seiner Zeit als Spieler?`,[...new Set([...T,...v.tr,...(v.p.tr||[])])].flatMap(ca),0,{c:T});
    if(v.cap>=50)add(v,'cap','',`Wie viele Länderspiele machte ${n}: eher ${(([a,b,c])=>`${a}, ${b} oder ${c}`)(dreiZ(v.cap,v.p.id))}?`,[String(v.cap)],0,{});
    if(v.go>=15)add(v,'lt','',`Wer schoss ${v.go} Tore in ${v.cap} Länderspielen für ${NAT[v.p.nat]}?`,VI.filter(z=>z.p.nat===v.p.nat&&z.go===v.go&&z.cap===v.cap).sort((a,b)=>(b===v)-(a===v)).flatMap(z=>z.p.al),-Math.min(.14,v.go/700),{})}
  // Vergleiche: immer zwei etwa gleich Bekannte
  const r=seeded(4711);VI.forEach((v,i)=>{for(const t of ['alt','gr']){const w=VI[i+1+Math.floor(r()*40)];if(!w)continue;const d=t==='alt'?w.by-v.by:v.h-w.h;if(!v.by||!w.by||!v.h||!w.h||Math.abs(d)<(t==='alt'?2:6)||Math.abs(d)>(t==='alt'?9:40))continue;const a=d>0?v:w,o=r()<.5?[v,w]:[w,v];add(v,t,'',`Wer ist ${t==='alt'?'älter':'größer'}: ${o[0].n} oder ${o[1].n}?`,a.p.al,Math.max(0,w.fr-v.fr)*.8,{});if(w.L<2014)QK[t+v.p.id].old=1}});
  // „Nenne einen …“: Jede passende Antwort zählt
  const KT=Object.keys(POK).map(k=>'p:'+k),X=[...TC,...TN,...KT],nm=(x,y)=>{const pl=x[0]==='p'?({WM:'Weltmeister',EM:'Europameister',CL:'Champions-League-Sieger',DFB:'DFB-Pokalsieger'})[x.slice(2)]:'';const A=c=>vr('für',c.slice(2));
     if(x[0]==='c'&&y[0]==='c')return`Nenne einen Spieler, der ${A(x)} und ${A(y)} gespielt hat.`;if(x[0]==='c'&&y[0]==='n')return`Nenne einen ${ADJ[y.slice(2)]} Spieler, der ${A(x)} gespielt hat.`;if(y[0]==='p'&&x[0]==='c')return`Nenne einen ${({WM:'Weltmeister',EM:'Europameister',CL:'Champions-League-Sieger',DFB:'DFB-Pokalsieger'})[y.slice(2)]}, der ${A(x)} gespielt hat.`;if(x[0]==='n'&&y[0]==='p'&&y.slice(2)!=='WM'&&y.slice(2)!=='EM')return`Nenne einen ${ADJ[x.slice(2)]} ${({CL:'Champions-League-Sieger',DFB:'DFB-Pokalsieger'})[y.slice(2)]}.`;return''};
  const H={};for(const x of X)H[x]=PLAYERS.filter(p=>has(p,x));
  X.forEach((x,i)=>X.slice(i+1).forEach(y=>{const f=nm(x,y);if(!f)return;const g=H[x].filter(p=>has(p,y));if(g.length<1)return;g.sort((a,b)=>frOf(a)-frOf(b));const top=g.slice(0,4).map(frOf),s=clamp(top.reduce((a,b)=>a+b,0)/top.length*.8+.62/Math.sqrt(g.length)+(g.length<3?.16:0)-.12,.02,1);
    const q={k:`nn${x}+${y}`,f,s,t:x[0]==='c'&&y[0]==='c'?'paar':y[0]==='p'?'tit':'nen',c:[x,y].filter(z=>z[0]==='c').map(z=>z.slice(2)),n:y[0]==='n'?y.slice(2):'',p:-1,y:0,v:-i*100-X.indexOf(y),z:g.slice(0,3).map(p=>p.n),
      get a(){const o=[...g,...MORE.filter(m=>has(m,x)&&has(m,y)),...PLAYERS.concat(MORE).filter(m=>hasJ(m,x)&&hasJ(m,y))].flatMap(p=>p.al);Object.defineProperty(this,'a',{value:o});return o}};Q.push(q);QK[q.k]=q}));
  return AQ=Q}
const qGet=k=>typeof k==='number'?QBY[k]:k[0]==='h'&&+k.slice(1)>=0?HAGEL[+k.slice(1)]:(allQ(),QK[k]);
// Was als Lösung gezeigt wird
const qSol=q=>q.z?'z. B. '+q.z.slice(0,2).join(' oder '):q.a[0];
// Aus einer Menge die n Fragen ziehen, die am nächsten an der gewünschten Schwierigkeit liegen und am längsten nicht dran waren
function pickQ(pool,t,no=new Set(),w=16){const c=pool.filter(q=>!no.has(q.v)),o=c.map(q=>[Math.abs(q.s-t),q]).sort((a,b)=>a[0]-b[0]);
  // erst das Fenster, und wenn darin alles schon dran war, ein größeres
  for(let m=w;;m*=2){const l=o.slice(0,m).map(x=>x[1]),f=l.filter(q=>!seen['q:'+q.k]);if(f.length)return f[rnd(f.length)];if(m>=o.length||m>w*6)return l.length?QK[draw('q',l.map(q=>q.k),1)[0]]:null}}
const LT=[[.04,.24],[.1,.4],[.28,.62],[.45,.85]];  // Spanne je Stufe, vom ersten bis zum letzten Feld

// ---- Kategorien fürs Quizduell ----
const VTH=[['wech','Transferziele'],['kam','Woher kam er?'],['weg','Karriereweg'],['tore','Torjäger gesucht'],['treu','Vereinstreue'],['erst','Erster Profiklub'],['leih','Ausgeliehen'],['ort','Geburtsorte'],['jug','Talentschmieden'],['trn','Vom Spieler zum Trainer'],['alt,gr','Wer ist älter, wer ist größer?'],['paar','Doppelpass: zwei Vereine'],['nen','Land und Verein'],['tit','Titelträger'],['cap,lt','Länderspiele'],['jahr,alt','Jahrgänge'],['sp,treu','Dauerbrenner']];
const KATS=(()=>{const o=[];QUIZ.forEach((c,i)=>o.push({k:'h'+i,n:c.n,g:'hand',h:i}));VTH.forEach(([t,n])=>{const s=t.split(',');o.push({k:'t:'+t,n,g:'art',f:q=>s.includes(q.t)})});
  for(const c in CLUB)o.push({k:'c:'+c,n:'Alles über '+(ART.test(CLUB[c])?'den ':'')+CLUB[c],g:'klub',f:q=>q.c.includes(c)&&(q.z||!q.a.some(a=>ca(c).includes(a)))}); // Fragen, deren Antwort schon in der Überschrift steht, fallen raus
  for(const n in ADJ)o.push({k:'n:'+n,n:NAT[n],g:'land',f:q=>q.n===n&&q.t!=='land'});
  ['Torhüter','Abwehrspieler','Mittelfeldspieler','Stürmer'].forEach((n,i)=>o.push({k:'p:'+i,n,g:'pos',f:q=>q.p===i}));
  [[1985,1999,'Die 80er und 90er'],[2000,2009,'Die 2000er'],[2010,2019,'Die 2010er'],[2020,2030,'Die letzten Jahre']].forEach(([a,b,n])=>o.push({k:'y:'+a,n,g:'zeit',f:q=>q.y>=a&&q.y<=b}));return o})();
const KBY={};KATS.forEach(c=>KBY[c.k]=c);
// Zieht n Kategorien samt Fragen: möglichst lange nicht gespielte, jede Gruppe höchstens zweimal
// Handgeschriebene Fragen: 1 weiß jeder, 9 kaum einer, 0 kommt nie. Aus Sicht von Leuten, die Fußball erst seit etwa 2014 schauen
const QZ=['2332334543','6533564687','1134234563','1113454434','2133255235','1111343447','1153226365','1132255475','2211212457','1333332352','1622526338','1113123235','1113222342','1121324443','2475668743','1111222337'];
const HZ=(()=>{const o=Array(HAGEL.length).fill(3),z={0:[162],1:[3,8,9,11,14,17,18,23,30,31,44,45,47,49,53,74,83,106,107,108,116,121,129,132,134,136,137,138,146,147,148,151,153,168,180,188,191,196,200],2:[2,10,12,15,16,19,20,32,34,37,38,39,40,41,42,54,55,57,60,63,73,85,86,88,89,90,92,99,111,122,127,131,133,135,139,145,150,152,156,159,160,164,167,172,174,177,179,182,184,187,192,193,194,195,197,198,199],4:[5,6,13,22,24,26,36,51,66,68,69,70,76,80,81,82,95,98,101,102,103,105,109,110,112,113,117,124,125,126,128,140,142,143,155,161,178,181],5:[21,25,27,28,29,46,48,50,52,58,59,61,62,65,72,75,77,79,93,94,96,97,104,114,115,118,120,130,144,169,170,171,173,185,186],6:[64,67,84,87],7:[157]};for(const k in z)z[k].forEach(i=>o[i]=+k);return o})();
QUIZ.forEach((c,i)=>c.q.forEach((q,k)=>q.s=(+QZ[i][k]-.5)/10));
// Fragen von vor 2014: bei Leicht keine, bei Mittel höchstens eine je Reihe, bei Schwer zwei
const ALTM=[0,1,2,9];
function quizSet(n,d){const Q=allQ(),used=new Set(),C=[],gr={},F=[],[lo,hi]=LT[d-1],hx=QUIZ.every(c=>c.q.filter(q=>!seen['q:'+q.id]).length<4); // Handgeschriebene erst wieder, wenn alle durch sind
  for(const k of draw('kat',KATS.map(c=>c.k),KATS.length)){if(C.length>=n)break;const c=KBY[k],mx=c.g==='hand'?(d===1?2:d<4?1:0):c.g==='art'?2:1;if((gr[c.g]||0)>=mx||c.g==='zeit'&&+k.slice(2)<2010&&d<3)continue;
    const T=range(5).map(l=>lo+(hi-lo)*l/4);let row,sw=x=>qGet(x).s;
    if(c.g==='hand'){const L=[...QUIZ[c.h].q];row=T.map(t=>{const w=q=>Math.abs(q.s-t)+(seen['q:'+q.id]?.06:0),q=L.sort((a,b)=>w(a)-w(b))[0];if(Math.abs(q.s-t)>.13)return null;L.shift();return q.id});if(row.filter(x=>x!=null&&seen['q:'+x]).length>1&&!hx)continue}
    else{const pool=Q.filter(q=>(!q.old||d>1)&&c.f(q));if(pool.length<40)continue;const mine=new Set(used),ty={};let al=0;row=T.map(t=>{const p2=pool.filter(q=>(c.g==='art'||(ty[q.t]||0)<2)&&(!q.old||al<ALTM[d-1])&&Math.abs(q.s-t)<.09),fr=p2.filter(q=>!seen['q:'+q.k]&&!mine.has(q.v)),q=pickQ(fr.length?fr:p2,t,mine);if(!q)return null;mine.add(q.v);al+=q.old||0;ty[q.t]=(ty[q.t]||0)+1;return q.k});if(!row.includes(null))mine.forEach(x=>used.add(x))}
    if(row.includes(null))continue;row.sort((a,b)=>sw(a)-sw(b));gr[c.g]=(gr[c.g]||0)+1;C.push(k);F.push(row)}
  return[C,F]}
// Gemischte Einzelfragen (Fragenhagel)
function hagelSet(n,d){const Q=allQ(),[lo,hi]=LT[d-1],o=[],no=new Set(),own=[.5,.35,.15,.05][d-1],ty={};let al=0;
  const H=draw('h',range(HAGEL.length).filter(i=>HZ[i]>=[1,2,4,5][d-1]&&HZ[i]<=[3,5,7,9][d-1]),n).filter(i=>!seen['h:'+i]);
  for(let i=0;i<n;i++){if(H.length&&Math.random()<own){o.push('h'+H.pop());continue}const t=lo+(hi-lo)*Math.random(),pool=Q.filter(q=>(ty[q.t]||0)<Math.ceil(n/7)&&(!q.old||al<Math.ceil(n/10)*ALTM[d-1])),nah=pool.filter(q=>Math.abs(q.s-t)<.1),neu=nah.filter(q=>!seen['q:'+q.k]&&!no.has(q.v)),q=pickQ(neu.length?neu:nah,t,no,40);if(!q){if(H.length)o.push('h'+H.pop());continue}no.add(q.v);al+=q.old||0;ty[q.t]=(ty[q.t]||0)+1;o.push(q.k)}
  return shuffle(o)}

// ---- Listen ----
// Streng: nur die Nation, für die jemand aufläuft, und nur als Spieler
const hasL=(p,x)=>x[0]==='n'?(p.nats?p.nats[0]:p.nat)===x.slice(2):p.cl.includes(x.slice(2));
const LC={};let LP=null;
const moreI={};MORE.forEach((m,i)=>moreI[norm(m.n)]??=i);
const fam=p=>{const i=moreI[norm(p.n)];return i!=null?Math.min(1,i/3500):frOf(p)};
function listPool(){if(LP)return LP;const o=LISTS.map(l=>({k:l.id,s:[.12,.3,.4,.3,.35,.2,.15,.05,.3,.5,.4,.25,.3,.25,.5,.55,.3,.15,.3,.2,.22,.22,.25][l.id]??.3}));
  for(const v of VI){const U=new Set(v.st.map(s=>s.c));if(U.size>=6&&U.size<=14)o.push({k:'v:'+v.p.id,s:v.fr*1.1+.16+(U.size>9?.08:0)+(v.L<2022?.15:0)})}
  const by={};const all=[...PLAYERS,...MORE.filter(m=>!byName[m.n])];for(const x of [...TC,...TN])by[x]=all.filter(p=>hasL(p,x));
  TC.forEach((x,i)=>[...TN,...TC.slice(i+1)].forEach(y=>{const b=new Set(by[y]),l=by[x].filter(p=>b.has(p)),n=new Set(l.map(p=>norm(p.n))).size;if(n<7||n>20)return;const f=l.map(fam).sort((a,b)=>a-b),h=f.slice(0,Math.ceil(n*.6));o.push({k:`s:${x}+${y}`,s:clamp(h.reduce((a,b)=>a+b,0)/h.length*1.15,0,1),g:x})}));
  return LP=o}
function LST(k){if(typeof k==='number')return LISTS[k];if(LC[k])return LC[k];let r;
  if(k[0]==='v'){const v=VBY[+k.slice(2)],m=new Map();for(const s of v.st)m.set(s.c,[...(m.get(s.c)||[]),s.a+(s.now?' bis heute':s.b>s.a?'–'+s.b:'')]);r={id:k,t:'Vereine von '+v.n,s:'Alle Profistationen, auch Leihen',e:[...m].map(([c,y])=>({n:cn(c),v:y.join(', '),al:ca(c)}))}}
  else{const [x,y]=k.slice(2).split('+'),sn=new Set(),l=[...PLAYERS,...MORE].filter(p=>hasL(p,x)&&hasL(p,y)&&!sn.has(norm(p.n))&&sn.add(norm(p.n))).sort((a,b)=>fam(a)-fam(b)),A=CLUB[x.slice(2)];
    r={id:k,t:y[0]==='n'?`${LEUT[y.slice(2)]}: ${A}`:`${A} und ${CLUB[y.slice(2)]}`,s:y[0]==='n'?'Alle, die für die erste Mannschaft gespielt haben':'Spieler, die für beide Vereine gespielt haben',e:l.map(p=>({n:p.n,v:'',al:p.al}))}}
  return LC[k]=r}
function listSet(n,d){const P=listPool(),t=[.16,.32,.5,.72][d-1],o=[];for(let i=0;i<n;i++){const c=P.filter(x=>!o.includes(x.k)&&!(o.length&&x.g&&o.some(k=>String(k).includes(x.g)))&&(i%2||typeof x.k!=='number'||d<3)).sort((a,b)=>Math.abs(a.s-t)-Math.abs(b.s-t)).slice(0,60).map(x=>x.k);o.push(draw('l',c,1)[0])}return o}

// ---- Higher or Lower ----
const HC={},HT2={by:['Geburtsjahr','',v=>v.by],h:['Körpergröße','cm',v=>v.h],cap:['Länderspiele','Spiele',v=>v.cap],go:['Länderspieltore','Tore',v=>v.go],n:['Anzahl der Profivereine','Vereine',v=>new Set(v.st.map(s=>s.c)).size],sum:['Ligaspiele in der ganzen Karriere','Spiele',v=>v.st.every(s=>s.sp!=null)?v.st.reduce((a,s)=>a+s.sp,0):0],tor:['Ligatore in der ganzen Karriere','Tore',v=>v.st.every(s=>s.t!=null)?v.st.reduce((a,s)=>a+s.t,0):0]};
const hlClub=(c,k)=>v=>v.st.filter(s=>s.c===c).reduce((a,s)=>a+(s[k]||0),0);
function hlDef(t){if(HT2[t])return HT2[t];const [k,c]=t.split('-');return[`${k==='t'?'Ligatore':'Ligaspiele'} ${vr('für',c)}`,k==='t'?'Tore':'Spiele',hlClub(c,k==='t'?'t':'sp')]}
const hlPool=(t,d)=>{const f=hlDef(t)[2],m=t.includes('-')?[.25,.45,.8,1][d-1]:[.06,.16,.35,.6][d-1],lo=t.includes('-')?0:[0,0,.05,.15][d-1];return VI.filter(v=>jung(v,d)&&v.fr<=m&&v.fr>=lo&&f(v)>0)};
const hlTypes=d=>[...Object.keys(HT2),...Object.keys(CLUB).flatMap(c=>['s-'+c,'t-'+c])].filter(t=>new Set(hlPool(t,d).map(hlDef(t)[2])).size>=14);
// Schlüssel: Art|Stufe|Zufallszahl
function HLG(k){if(typeof k==='number')return HL[k];if(HC[k])return HC[k];const [t,d,sd]=k.split('|'),[ti,u,f]=hlDef(t),r=seeded(+sd),P=hlPool(t,+d).map(v=>[r(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),g=[],ct={};for(const v of P){const z=f(v);if((ct[z]||0)>=(t==='n'||t==='h'?2:1))continue;ct[z]=(ct[z]||0)+1;g.push(v);if(g.length>=(+d>2?22:14))break}
  let e=g.map(v=>({n:v.n,v:f(v)})).sort((a,b)=>a.v-b.v);if(+d>2&&e.length>14){const s=Math.floor(r()*(e.length-13));e=e.slice(s,s+14)} // ab Schwer liegen die Werte eng beieinander
  return HC[k]={id:k,t:ti,u,x:'p',note:'Stand Januar 2027',e}}
function hlSet(n,d){const T=hlTypes(d),pool=[...T,...(d<3?HL.map(h=>h.id):[])],keys=draw('hlt',pool,n);keys.forEach(k=>markSeen('hlt',k));return keys.map(k=>typeof k==='number'?k:`${k}|${d}|${1+rnd(9999)}`)}

// ---- Transferkarussell, Wer bin ich, Durchblick: Spieler nach Bekanntheit ----
const BAND=[[0,.13],[.05,.3],[.2,.58],[.42,1]];
// Bei Leicht niemand, der vor 2014 aufgehört hat, bei Mittel niemand von vor 2008
const jung=(v,d)=>v.L>=[2014,2008,0,0][d-1],inBand=(v,d)=>jung(v,d)&&v.fr>=BAND[d-1][0]&&v.fr<=BAND[d-1][1];
const CARN=new Set(CAR.map(c=>c.n)),CG={};
const CARD=k=>typeof k==='number'?CAR[k]:CG[k]??=(v=>({id:k,n:v.n,al:v.p.al,st:v.st.map(s=>({y:String(s.a).slice(2),c:cn(s.c),f:s.L?'L':''}))}))(VBY[+k.slice(1)]);
function carSet(n,d){const a=VI.filter(v=>v.st.length>=3&&v.st.length<=12&&v.st[0].a>=1990&&!CARN.has(v.n)&&inBand(v,d)).map(v=>'v'+v.p.id),b=CAR.filter(c=>{const v=VBY[byName[c.n]?.id];return v?inBand(v,d):d<3}).map(c=>c.id);return draw('k',[...a,...b],n)}
function whoSet(n,d){return draw('wer',VI.filter(v=>inBand(v,d)&&v.st.length).map(v=>v.p.id),n)}
function picSet(n,d){const o=PICS.filter(q=>{const v=VBY[byName[q.n]?.id];return v?inBand(v,d):d>1||!q.ph?.startsWith('st:')}).map(q=>q.id);return draw('b',o,Math.min(n,o.length))}
// Wo ist das?: eigene Orte und dazu die Geburtsorte der Spieler
const GEO={};GEO_RAW.split('\n').forEach(l=>{const [n,o,la,lo]=l.split('|'),p=byName[n];if(p)GEO['g'+p.id]={id:'g'+p.id,f:`Wo wurde ${n} geboren?`,o,la:+la,lo:+lo,b:n,v:VBY[p.id]}});
const WOD=k=>typeof k==='number'?WO[k]:GEO[k];
function woSet(n,d){const own=draw('w',WO.map(w=>w.id),WO.length),g=draw('w',Object.values(GEO).filter(w=>w.v&&inBand(w.v,d)).map(w=>w.id),200),o=[],c=new Set(),no=Math.round(n*[.6,.5,.35,.2][d-1]);const put=(k,m)=>{const w=WOD(k),z=w.o.split(/[,(]/)[0].trim();if(o.length<m&&!c.has(z)){c.add(z);o.push(k)}};own.forEach(k=>put(k,no));g.forEach(k=>put(k,n));own.forEach(k=>o.includes(k)||put(k,n));return shuffle(o)}
// Hinweise für „Wer bin ich?“: jedes Mal andere, vom schwersten zum leichtesten
function whoHints(p,sd,d){const v=VBY[p.id],r=seeded(sd),S=v.st,U=[...new Set(S.map(s=>s.c))],last=S.at(-1),T=p.po?.length?p.po.map(x=>POK[x][0]).join(', '):'',pick=(a,n)=>a.filter(Boolean).map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
  const big=S.filter(s=>CLUB[s.c]).sort((a,b)=>(b.sp||0)-(a.sp||0))[0];
  const h=[v.by&&['Jahrgang',`Ich bin Jahrgang ${v.by}.`],v.h&&['Größe',`Ich bin ${num((v.h/100).toFixed(2))} Meter groß.`],v.o&&['Geburtsort',`Geboren wurde ich in ${v.o}.`],v.ju.length&&['Jugend',`In der Jugend spielte ich ${vr('bei',v.ju.at(-1))}.`],['Position',`Ich bin ${POSL[p.pos[0]]}.`],['Vereine',`Ich spielte bisher für ${U.length} Profiverein${U.length>1?'e':''}.`]];
  const m=[['Nation',`Nationalität: ${NAT[p.nat]}`],v.cap>9&&['Länderspiele',`Ich habe ${v.cap} Länderspiele und ${v.go} Tore.`],['Anfang',`Mein erster Profiklub: ${cn(S[0].c)}`],T&&['Titel',`Gewonnen habe ich: ${T}`],U.length>2&&['Station',`Ich trug auch das Trikot ${vr('von',U[1+Math.floor(r()*(U.length-2))])}.`]];
  const e=[big&&['Größte Zeit',`Von ${big.a} bis ${bis(big)} spielte ich ${vr('für',big.c)}.`],last&&['Zuletzt',`Meine letzte Station: ${cn(last.c)}`],U.length>1&&['Stationen',`Meine Vereine: ${U.slice(0,6).map(cn).join(', ')}`]];
  return[...pick(h,2),...pick(m,1),...pick(e,1),d>3?['Länge',`Mein Nachname hat ${p.n.split(' ').at(-1).length} Buchstaben.`]:['Initialen',p.n.split(' ').map(w=>w[0]+'.').join(' ')]]}
for(const k of ['quiz','hagel','liste','hl','blick','karussell','wer','wo'])G[k].opts.push([LVL[0],LVL[1],LVL[2],1]);
// Einmal in Ruhe vorbereiten, damit später nichts ruckelt
setTimeout(()=>{allQ();listPool()},2500);
