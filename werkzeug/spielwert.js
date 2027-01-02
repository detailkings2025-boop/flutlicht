// Welche Eigenschaften machen eine Karte auf ihrer Position in der Simulation wirklich besser? 11 gegen 11, alle Ratings gleich, nur die Eigenschaften echter Karten sind verschieden.
// Aus vielen Spielen wird gerechnet: Tordifferenz je Punkt Eigenschaft und Position. Ergebnis steht als MSW in js/markt.js. Nach Änderungen an match.js neu messen.
// Aufruf: node werkzeug/spielwert.js [Port] [Sekunden] [Browser]
const {chromium}=require('playwright');const [,,port='8171',sek='50',br='3']=process.argv;
const GR={TW:'TW',LV:'AV',RV:'AV',LAV:'AV',RAV:'AV',ZIV:'IV',ZDM:'DM',ZM:'ZM',ZOM:'OM',LM:'FL',RM:'FL',LF:'FL',RF:'FL',ST:'ST',MS:'ST'},G=['TW','AV','IV','DM','ZM','OM','FL','ST'];
const lauf=({ms,seed,GR,G})=>{const r=seeded(seed),t0=Date.now(),fo=['4-3-3','4-4-2','4-2-3-1'],D=G.length*6+G.length,P={},W=l=>l[Math.floor(r()*l.length)];
 KARTE.filter(p=>!p.w&&p.ev!=='goat'&&p.r>=83&&p.r<=93).forEach(p=>(P[GR[p.pos[0]]]||=[]).push(p));
 const XX=Array.from({length:D+1},()=>new Float64Array(D+2));let n=0;
 const team=()=>{const F=FORM[11][W(fo)],g=F.f.map(x=>GR[x]),p=g.map(x=>W(P[x]));
  // Rating schwankt zufällig und unabhängig von den Eigenschaften: so lässt sich alles in "Ratingpunkte" umrechnen
  const e=p.map(()=>88+Math.floor(r()*9)-4),a=p.map(kraft),v=new Float64Array(D);g.forEach((x,i)=>{const k=G.indexOf(x);for(let q=0;q<6;q++)v[k*6+q]+=a[i][q];v[G.length*6+k]+=e[i]-88});return{L:{...F,a,e},v}};
 while(Date.now()-t0<ms){const A=team(),B=team();let d=0;for(const h of [0,1])for(const e of Sim.half(A.L,B.L,Math.floor(r()*1e9),h*45,(n+h)%2))if(e.goal!=null)d+=e.s?-1:1;n++;
  const v=[...A.v.map((x,i)=>x-B.v[i]),1];for(let i=0;i<=D;i++){for(let j=0;j<=D;j++)XX[i][j]+=v[i]*v[j];XX[i][D+1]+=v[i]*d}}
 return{n,XX:XX.map(x=>[...x])}};
(async()=>{const R=await Promise.all(Array.from({length:+br},async(_,i)=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('Fehler',e.message));await p.goto('http://127.0.0.1:'+port+'/#neu');await p.waitForFunction(()=>typeof Sim!=='undefined'&&KARTE.length>1000);const x=await p.evaluate(lauf,{ms:sek*1000,seed:(Date.now()%1e6)*10+i,GR,G});await b.close();return x}));
 const D=R[0].XX.length,M=R[0].XX.map((z,i)=>z.map((_,j)=>R.reduce((a,x)=>a+x.XX[i][j],0))),n=R.reduce((a,x)=>a+x.n,0);
 require('fs').writeFileSync(process.env.AUS||'/dev/null',JSON.stringify({n,M}));
 const I=M.map((z,i)=>[...z.slice(0,D).map((x,j)=>x+(i===j?1:0)),...M.map((_,j)=>i===j?1:0)]);
 for(let c=0;c<D;c++){let b=c;for(let k=c;k<D;k++)if(Math.abs(I[k][c])>Math.abs(I[b][c]))b=k;[I[c],I[b]]=[I[b],I[c]];const q=I[c][c];for(let j=c;j<2*D;j++)I[c][j]/=q;for(let k=0;k<D;k++)if(k!==c){const f=I[k][c];if(f)for(let j=c;j<2*D;j++)I[k][j]-=f*I[c][j]}}
 const be=M.map((_,i)=>M.reduce((a,z,j)=>a+I[i][D+j]*z[D],0)),se=i=>Math.sqrt(I[i][D+i]*3);
 console.log('Spiele',n,'  Tordifferenz je Punkt (Standardfehler)');G.forEach((g,k)=>console.log(g,[0,1,2,3,4,5].map(q=>be[k*6+q].toFixed(4)+'('+se(k*6+q).toFixed(3).slice(1)+')').join('  '),' | Rating',be[G.length*6+k].toFixed(4)+'('+se(G.length*6+k).toFixed(3).slice(1)+')'))})()
