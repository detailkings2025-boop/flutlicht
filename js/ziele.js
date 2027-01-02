// ===== Tagesziele, Gratis-Pack und Level =====
// Nichts verfällt und nichts kostet Geld: Wer einen Tag auslässt, macht beim nächsten Mal an derselben Stelle weiter.
const ZIELE=[['sieg',1,'Gewinn ein Spiel','silber'],['sieg',2,'Gewinn zwei Spiele','gold'],['tor',4,'Schieß vier Tore','silber'],['tor',7,'Schieß sieben Tore','gold'],['spiel',3,'Mach drei Spiele','silber'],['zu',1,'Bleib einmal ohne Gegentor','gold'],['halb',1,'Komm im Draft ins Halbfinale','gold'],['liga',2,'Spiel zwei Spieltage in der Liga','silber'],['pack',3,'Öffne drei Packs','silber'],['chemie',1,'Gewinn mit 20 Chemie oder mehr','gold'],['dreier',1,'Schieß in einem Spiel drei Tore','gold'],['runde',1,'Spiel ein Minispiel mit Freunden','gold']];
const heute=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},GRATIS=['gold','gold','silber','premium','gold','gold','legende'];
function tag(){const h=heute();if(K.tg?.d!==h){const l=shuffle(ZIELE.map((z,i)=>i)),w=[];for(const i of l)if(w.length<3&&!w.some(x=>ZIELE[x][0]===ZIELE[i][0]))w.push(i);K.tg={d:h,z:w.map(i=>[i,0]),p:0,a:0};saveK()}return K.tg}
// Erfahrung: Level n braucht 120 + 45 je Level, höchstens 1800
const xpZiel=l=>Math.min(2400,300+60*l),lvLohn=l=>l%20===0?'legende':l%10===0?'spez':l%5===0?'premium':l%2?'silber':'gold';
function plusXp(n){K.xp=(K.xp||0)+n;K.lvl||=1;while(K.xp>=xpZiel(K.lvl)){K.xp-=xpZiel(K.lvl);K.lvl++;const p=lvLohn(K.lvl);K.p.push(p);melde(`Level ${K.lvl}`,`${PKS[p].n} für dich`,1)}}
const XP={sbc:35,spiel:25,sieg:40,tor:8,pack:5,runde:60,halb:30,zu:15,liga:10,dreier:20,chemie:10};
// Münzen für ein Tagesziel und für alle drei. Lieber hier als beim Lohn je Spiel erhöhen: Das hilft allen, die wenig Zeit haben
const ZMU=[250,1000];
function zaehl(e,n=1){if(!n)return;K.zz[e]=(K.zz[e]||0)+n;const t=tag();for(const z of t.z){const Z=ZIELE[z[0]];if(Z[0]!==e||z[1]>=Z[1])continue;z[1]=Math.min(Z[1],z[1]+n);if(z[1]>=Z[1]){K.p.push(Z[3]);K.mu+=ZMU[0];melde('Tagesziel geschafft',`${PKS[Z[3]].n} und ${ZMU[0]} Münzen`)}}
 if(!t.a&&t.z.every(z=>z[1]>=ZIELE[z[0]][1])){t.a=1;K.p.push('premium');K.mu+=ZMU[1];melde('Alle drei Ziele',`${PKS.premium.n} und ${zt(ZMU[1])} Münzen`,1)}plusXp((XP[e]||0)*n);saveK()}
// Nach einem eigenen Spiel
function zaehlSpiel(g){g.mz=spielMu(g);plusMu(g.mz);const [a,b]=g.er2;zaehl('spiel');zaehl('tor',a);if(a>=3)zaehl('dreier');if(!b)zaehl('zu');if(g.win){zaehl('sieg');if(G.cup.str(g,0).ch>=20)zaehl('chemie')}if(g.m==='l')zaehl('liga');else if(g.win&&g.rd===1)zaehl('halb')}
// Minispiel in der Runde beendet, jedes nur einmal. Wer nach weniger als einer Minute abbricht, bekommt nichts, ab dem elften am Tag wird es weniger
const RUMU=[200,50];let rundeZ='',rundeAb=0;function zaehlRunde(){if(!S||S.solo||S.zuf)return;if(S.ph==='game'){rundeAb||=Date.now();return}if(S.ph!=='end'){rundeAb=0;return}if(!LOCAL&&ME<0)return;const id=[S.code||'L',S.hist.length,S.res?.k].join('.');if(rundeZ===id||K.rz===id)return;rundeZ=K.rz=id;const kurz=rundeAb&&Date.now()-rundeAb<6e4;rundeAb=0;if(kurz)return;const tr=tag();tr.r=(tr.r||0)+1;plusMu(RUMU[tr.r>10?1:0]);const k=S.res?.k,u=S.un?S.un.findIndex(t=>t.m.includes(ME)):ME;if(!LOCAL&&!S.res?.koop&&S.res?.add?.[u]===Math.max(...S.res?.add||[0])&&S.res.add.filter(x=>x===S.res.add[u]).length===1){zaehl('msieg');if(k==='ttt'&&PL()>2)zaehl('ttt3')}zaehl('runde')}
// Kurze Meldung oben, mehrere nacheinander
const ML=[];let mlT=0;function melde(a,b,gross){if(nurMini())return;ML.push([a,b,gross]);if(!mlT)naechste()}
function naechste(){const x=ML.shift();if(!x){mlT=0;return}const e=document.createElement('div');e.className='mld'+(x[2]?' gr':'');e.setAttribute('role','status');e.innerHTML=`<b>${esc(x[0])}</b><span>${esc(x[1])}</span>`;document.body.append(e);x[2]?snd.pack(1):snd.ok();mlT=setTimeout(()=>{e.remove();naechste()},2600)}
function vHeute(){const t=tag(),n=(K.gr||0)%7,l=K.lvl||1,x=K.xp||0;
 return `<div class="heu"><button class="grp ${t.p?'weg':''}" data-u="tagb"><span class="grv">${vPack(GRATIS[t.p?(n+6)%7:n])}</span><span><b>${t.p?'Morgen wieder':'Abholen'}</b><span class="wo7">${GRATIS.map((g,i)=>`<i class="${i<(t.p?(n||7):n)?'v':''} ${g==='legende'?'l':''}"></i>`).join('')}</span></span></button>
 <div class="zle">${t.z.map(([i,v])=>{const Z=ZIELE[i],f=v>=Z[1];return `<div class="${f?'f':''}"><i style="--p:${v/Z[1]*100}%">${f?'✓':`${v}/${Z[1]}`}</i><span>${Z[2]}</span><em>${f?'':PKS[Z[3]].n.replace('-Pack','')}</em></div>`}).join('')}</div></div>`}
const vLevel=()=>{const l=K.lvl||1,x=K.xp||0;return `<span class="lvb" aria-label="Level ${l}, ${x} von ${xpZiel(l)}"><b>${l}</b><i><u style="width:${Math.round(x/xpZiel(l)*100)}%"></u></i></span>`};
Object.assign(KU,{gratis(){const t=tag();if(t.p)return;t.p=1;UI.tb=0;const p=GRATIS[(K.gr||0)%7];plusMu(TAGM[(K.gr||0)%7]);zaehl('tag');K.gr=(K.gr||0)+1;K.p.unshift(p);saveK();UI.kt='packs';packOff(0);snd.pop()},
 // Spielstand als Datei sichern und wieder laden, zum Beispiel beim Umzug auf ein neues Handy oder in die App
 async sichern(){const d=JSON.stringify({flutlicht:1,klub:K,krun:store.get('krun',null)}),f=new File([d],'flutlicht-spielstand.json',{type:'application/json'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
 laden(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const d=JSON.parse(await i.files[0].text());if(d.flutlicht!==1||!d.klub?.c||!Array.isArray(d.klub.t))throw 0;if(!confirm('Dein jetziger Klub wird durch den gesicherten ersetzt. Weiter?'))return;store.set('klub',d.klub);store.set('krun',d.krun||null);location.reload()}catch{melde('Das hat nicht geklappt','Die Datei ist kein Flutlicht-Spielstand')}};i.click()}});
// ===== App =====
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch?.(()=>{});
