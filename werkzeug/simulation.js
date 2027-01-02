// Misst, was die Spielberechnung (Sim.half in js/match.js) wirklich liefert: Tore, Unentschieden, Siegquoten, Torschützen und besondere Aufstellungen.
// Vor und nach jeder Änderung an match.js laufen lassen. Die bisherigen Werte stehen in werkzeug/SIMULATION.md.
//
// Vorbereitung:  export NODE_PATH=$(npm root -g)
//                python3 -m http.server 8171 --bind 127.0.0.1     (im Hauptordner des Spiels, in einem zweiten Fenster)
// Aufruf:        node werkzeug/simulation.js [Port] [Teil] [Faktor]
//   Teil     5     = 5 gegen 5: Kennzahlen, Siegquoten, Szenarien a bis g (so voreingestellt)
//            11    = dasselbe für 11 gegen 11
//            form  = jede 5er-Formation gegen jede andere, Punkte je Formation
//   Faktor   mehr Spiele für genauere Zahlen, 2 = doppelt so viele und doppelt so lange (voreingestellt 1, dann jeder Teil unter 60 s)
//
// Gleiche Fassung = gleiche Zahlen, denn auch die Aufstellungen hängen nur an festen Startwerten. Zwei Browser rechnen gleichzeitig.
// "±" ist ein Standardfehler. Erst ab etwa dem Dreifachen ist ein Unterschied echt.
// Quote = Siege + halbe Unentschieden. Gemessen wird ohne Chemie und ohne die Regel "kein Aufholen nach zwei Toren Rückstand" aus games-big.js.
const {chromium}=require('playwright');
const [,,port='8171',teil='5',fak='1']=process.argv;

// Läuft im Browser: ein Auftrag = viele Spiele derselben Paarung, zurück kommen Summen
const messen=({n,A,B,z,seed})=>{
 const r=seeded(seed),W=l=>l[Math.floor(r()*l.length)],alle=window.MK||=KARTE.filter(p=>!p.w&&p.ev!=='goat'),V=/^(TW|ZIV|LV|RV|LAV|RAV|ZDM)$/;
 // Karte mit der Hauptposition nahe an der Stärke. rein: wer Stürmer auch kann, zählt nicht als Flügel
 const karte=(pos,s,rein)=>{for(let w=1;w<12;w++){const l=(window.MC||={})[[pos,s,w,rein]]||=alle.filter(p=>Math.abs(p.r-s)<=w&&(p.pos[0]===pos||/^(MS|LAV|RAV)$/.test(pos)&&kann(p,pos))&&(!rein||pos==='ST'||effR(p,'ST')<p.r-3));if(l.length>3)return W(l)}};
 const stern=s=>{const [nm,x]=s.split(':');return alle.filter(p=>p.n===nm&&!p.ev).sort((a,b)=>Math.abs(a.r-x)-Math.abs(b.r-x))[0]};
 // T: fo Formationen, s Stärke, ab Stärke der Abwehr, vo Hauptpositionen der Leute auf den Sturmplätzen, vs ihre Stärke, na bestimmte Spieler für vorn, mi Stärke im Mittelfeld, fl Stärke der Flügel
 const team=T=>{const K=Object.keys(FORM[n]),f=T.fo?W(T.fo):W(K),F=FORM[n][f],na=T.na?[...T.na].map(stern):null,vorn=/^(ST|MS)$/;
  const P=F.f.map(pos=>V.test(pos)?karte(pos,T.ab||T.s):/^(LF|RF|LM|RM)$/.test(pos)&&T.fl?karte(pos,T.fl):/^(ZM|ZOM|LM|RM)$/.test(pos)&&T.mi?karte(pos,T.mi):vorn.test(pos)&&T.vo?karte(W(T.vo),T.vs,1):karte(pos,T.s));
  // Namen auf die vorderen Plätze, jeder dahin, wo er am stärksten ist. gl: statt ihrer Positionsspieler gleicher Stärke
  if(na){const o=[...F.f.keys()].filter(k=>/^(ST|MS|LF|RF|LM|RM|ZOM)$/.test(F.f[k])).sort((a,b)=>F.xy[a][1]-F.xy[b][1]),m=na.map((p,i)=>[p,r()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
   for(const k of o.slice(0,m.length)){let b=0;m.forEach((p,i)=>{if(effR(p,F.f[k])>effR(m[b],F.f[k]))b=i});const p=m.splice(b,1)[0];P[k]=T.gl?karte(F.f[k],p.r):p}}
  const g={n};return{...F,a:P.map(kraft),e:P.map((p,k)=>Math.max(45,G.kader.er(g,p.id,F.f[k]))),P,fo:f}};
 const o={n:0,a:0,b:0,a2:0,s:0,u:0,v:0,hoch:0,sh:0,sv:0,to:{},pl:{},sp:0,ab:0,art:{},we:[0,0,0,0],wt:[0,0,0,0],pa:0,lang:0,ph:0,st:0,pen:0};
 for(let i=0;i<z;i++){const X=team(A),Y=team(B),c=[0,0];let g0=0;
  for(const h of [0,1]){const H=Sim.half(X,Y,Math.floor(r()*1e9),h*45,(i+h)%2,1);
   for(const e of H){const L=e.s?Y:X;
    if(e.t==='shot'){o.sh++;const w=e.d<8?0:e.d<14?1:e.d<20?2:3;o.we[w]++;if(e.kind==='')o.ab++;if(e.s===0)o.sv++;}
    else if(e.t==='pass')o.pa++;else if(e.t==='pen')o.pen++;
    if(e.goal!=null){c[e.s]++;const p=L.f[e.goal];o.to[p]=(o.to[p]||0)+1;o.art[e.kind||'Schuss']=(o.art[e.kind||'Schuss']||0)+1;if(!e.s&&/^(ST|MS)$/.test(p))g0++}}
   for(const L of [X,Y])for(const p of L.f)o.pl[p]=(o.pl[p]||0)+.5;
   // Ballbesitzphasen: so viele Schritte am Stück hat eine Mannschaft den Ball. Auf dem Bildschirm laufen gut 21 Schritte je Sekunde
   let s=-1,l=0;for(const j of H.cu){if(j<0){l++;continue}const t=j<n?0:1;if(t!==s){if(s>=0){o.ph++;o.lang+=l>430?1:0;o.st+=l}s=t;l=0}l++}}
  o.n++;o.a+=c[0];o.b+=c[1];o.a2+=c[0]*c[0];o.sp+=g0;c[0]>c[1]?o.s++:c[0]<c[1]?o.v++:o.u++;if(c[0]+c[1]>=10)o.hoch++}
 return o};

const BARCA=['Raphinha:91','Lamine Yamal:90'],STARS=['Diego Maradona:95','Pelé:95','Raphinha:91','Lamine Yamal:90'];
const jobs=(n)=>{const f=+fak,z=x=>Math.round(x*f),J=[],fo=n===5?['1-1-2','2-1-1','1-2-1','2-2','1-1-1-1']:['4-3-3','4-4-2','4-2-3-1'],fl=n===5?['1-1-2','1-0-3','1-2-1 Breit','2-2']:['4-3-3','4-2-3-1','4-4-2'];
 const add=(k,A,B,zz)=>J.push({k,n,A,B,z:z(zz),seed:1000+J.length*77});const [g,s]=n===5?[760,500]:[330,170];
 for(const d of [0,2,4,8])add('d'+d,{s:84+d/2},{s:84-d/2},d?g:g*1.5);
 const M={fo,s:84},vs=88;
 for(const [k,vo] of [['a ST',['ST']],['a Flügel',['LF','RF']],['a Zehner',['ZOM']],['a Achter',['ZM']],['f Verteidiger',['ZIV']]])add(k,{...M,vo,vs},M,s);
 const mit={s:82},abw={s:82,ab:91};
 for(const [k,D] of [['b',mit],['c',abw]]){add(k+' Stars',{fo:fl,s:84,na:STARS},D,s);add(k+' gelernt',{fo:fl,s:84,na:STARS,gl:1},D,s)
  if(n===5){add(k+' Barca',{fo:['2-2'],s:84,na:BARCA},D,s);add(k+' Barca gel.',{fo:['2-2'],s:84,na:BARCA,gl:1},D,s)}}
 add('d Mittelfeld',{fo:n===5?['1-2-1','1-1-1-1','1-2-1 Breit']:fo,s:84,mi:91,vo:['ZM','ZOM'],vs:91},mit,s);
 add('d mit ST',{fo:n===5?['1-2-1','1-1-1-1','1-2-1 Breit']:fo,s:84,mi:91,vo:['ST'],vs:91},mit,s);
 add('e Abwehr',{s:80,ab:91},{s:84},s);
 // Stärke außen statt in der Spitze: gleiche Summe, einmal starke Flügel mit schwachem Stürmer, einmal umgekehrt
 const wf=n===5?['1-0-3','1-2-1 Breit','0-3-1']:['4-3-3','4-2-3-1','3-4-3'];add('g Flügel stark',{fo:wf,s:82,fl:92,vo:['ST'],vs:78},mit,s);add('g Spitze stark',{fo:wf,s:82,fl:78,vo:['ST'],vs:92},mit,s);
 return J};

(async()=>{const t0=Date.now(),n=teil==='11'?11:5;let J;
 const auf=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('Fehler im Spiel:',e.message));await p.goto('http://127.0.0.1:'+port+'/#neu');await p.waitForFunction(()=>typeof Sim!=='undefined'&&typeof KARTE!=='undefined'&&KARTE.length>1000);return[b,p]};
 const W=await Promise.all([auf(),auf()]);
 if(teil==='form'){const K=await W[0][1].evaluate(()=>Object.keys(FORM[5]));J=[];K.forEach((a,i)=>K.forEach((b,k)=>{if(i<k)J.push({k:a+'|'+b,n:5,A:{fo:[a],s:84},B:{fo:[b],s:84},z:Math.round(36*fak),seed:5000+J.length*77})}))}
 else J=jobs(n);
 const R={},Q=[...J].sort((a,b)=>b.z-a.z);await Promise.all(W.map(async([b,p])=>{for(let j;j=Q.shift();)R[j.k]=await p.evaluate(messen,j);await b.close()}));
 const pz=(x,y)=>(x/y*100).toFixed(0)+' %',f2=x=>x.toFixed(2),qu=o=>{const q=(o.s+o.u/2)/o.n;return (q*100).toFixed(1)+' % ±'+(Math.sqrt(Math.max(0,(o.s+o.u/4)/o.n-q*q)/o.n)*100).toFixed(1)},tor=o=>f2(o.a/o.n)+' ±'+f2(Math.sqrt((o.a2/o.n-(o.a/o.n)**2)/o.n)),L=(...a)=>console.log(...a);
 if(teil==='form'){const S={};for(const k in R){const [a,b]=k.split('|'),o=R[k];for(const [f,w,t,g] of [[a,o.s,o.a,o.b],[b,o.v,o.b,o.a]]){const x=S[f]||=[0,0,0,0];x[0]+=o.n;x[1]+=w+o.u/2;x[2]+=t;x[3]+=g}}
  L('5er-Formationen, alle gleich stark, jede gegen jede (Quote ±'+(45/Math.sqrt(36*fak*11)).toFixed(1)+')');for(const [f,x] of Object.entries(S).sort((a,b)=>b[1][1]/b[1][0]-a[1][1]/a[1][0]))L(f.padEnd(20),pz(x[1],x[0]).padStart(5),' Tore',f2(x[2]/x[0])+':'+f2(x[3]/x[0]))}
 else{const o=R.d0,ges=Object.values(o.to).reduce((a,b)=>a+b,0);
  L(`== ${n} gegen ${n} ==  gleich starke Teams, zufällige Formationen, ${o.n} Spiele`);
  L('Tore je Spiel',f2((o.a+o.b)/o.n),'| Unentschieden',pz(o.u,o.n),'| 10 und mehr Tore',(o.hoch/o.n*100).toFixed(1)+' %','| Schüsse je Spiel',f2(o.sh/o.n),'| Schuss wird Tor',pz(ges,o.sh),'| Pässe',(o.pa/o.n).toFixed(0),'| Elfmeter',f2(o.pen/o.n));
  L('Schüsse nach Entfernung: unter 8:',pz(o.we[0],o.sh),' 8 bis 14:',pz(o.we[1],o.sh),' 14 bis 20:',pz(o.we[2],o.sh),' weiter:',pz(o.we[3],o.sh));
  L('Torarten:',Object.entries(o.art).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+pz(v,ges)).join(', '));
  L('Ballbesitz: im Schnitt',(o.st/o.ph*.047).toFixed(1),'Sekunden am Stück auf dem Bildschirm, über 20 Sekunden:',(o.lang/o.n).toFixed(2),'mal je Spiel');
  L('Tore nach Position (Anteil | je Mann und Spiel):',Object.keys(o.to).sort((a,b)=>o.to[b]-o.to[a]).map(k=>`${k} ${pz(o.to[k],ges)} | ${f2(o.to[k]/o.pl[k])}`).join(',  '));
  L('\nSiegquote nach Vorsprung in Stärkepunkten');for(const d of [0,2,4,8]){const x=R['d'+d];L(` +${d}: Quote ${qu(x)} | Sieg ${pz(x.s,x.n)}, unentschieden ${pz(x.u,x.n)}, Niederlage ${pz(x.v,x.n)} | Tore ${f2(x.a/x.n)}:${f2(x.b/x.n)}`)}
  L('\nSzenarien (eigene Tore | Tore von den Plätzen ST und MS | Gegentore | Quote)');
  for(const {k} of J){if(k[0]==='d'&&k[1]!==' ')continue;const x=R[k],v=/Barca$/.test(k)?R[k+' gel.']:/Barca/.test(k)?0:R[{'a':'a ST','f':'a ST','b':'b gelernt','c':'c gelernt','d':'d mit ST','g':'g Spitze stark'}[k[0]]];L(` ${k.padEnd(15)} ${tor(x)} | ${f2(x.sp/x.n)} | ${f2(x.b/x.n)} | ${qu(x)}`+(v&&v!==x?`  -> Tore im Vergleich: ${pz(x.a/x.n,v.a/v.n)}, Platz ganz vorn: ${pz(x.sp/x.n,v.sp/v.n)}`:''))}}
 L('\nDauer',((Date.now()-t0)/1000).toFixed(0)+' s');process.exit()})().catch(e=>{console.log(e.message.slice(0,900));process.exit(1)});
