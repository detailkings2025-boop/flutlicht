// ===== Quizduell =====
const ICON={
 quiz:'<path d="M4 5h24v17H16l-7 6v-6H4z"/><path class="k" d="M12 11c0-5 8-5 8 0 0 3-4 3-4 6M16 19.5v1"/>',
 blick:'<path d="M2 16C8 7 24 7 30 16 24 25 8 25 2 16z"/><path class="f" d="M12 12h3.5v3.5H12zM16.500 12H20v3.500h-3.500zM12 16.500h3.500V20H12z"/>',
 karussell:'<circle cx="16" cy="16" r="6"/><path class="s" d="M4 14A12 12 0 0 1 25 8M28 18A12 12 0 0 1 7 24M25 3v5h-5M7 29v-5h5"/>',
 hagel:'<path d="M8 19a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1 0 10z"/><path class="s" d="M10 23v4M16 23v6M22 23v4"/>',
 liste:'<path class="s" d="M12 8h16M12 16h16M12 24h16M4 8l2 2 3-4M4 16l2 2 3-4M4 24h4"/>',
 hl:'<path d="M10 3l7 9h-4v10H7V12H3zM22 29l-7-9h4V10h6v10h4z"/>',
 ttt:'<path class="s" d="M12 4v24M20 4v24M4 12h24M4 20h24"/><circle class="s" cx="8" cy="8" r="2"/><path class="s" d="M14 14l4 4M18 14l-4 4"/>',
 kader:'<path d="M17 3l9 9-4 4-9-9z"/><path class="s" d="M15 11L4 24l3 3 13-11M14 28h15"/>',
 wo:'<path d="M16 2a10 10 0 0 1 10 10c0 7-10 18-10 18S6 19 6 12A10 10 0 0 1 16 2z"/><circle class="f" cx="16" cy="12" r="4"/>'};
const icon=k=>`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${ICON[k]}</svg>`;

G.quiz={name:'Quizduell',tag:'Kategorie wählen, Punkte abräumen',
 rules:['Wer dran ist, sucht ein Feld aus und antwortet zuerst.','Liegt er falsch, dürfen die anderen buzzern.','Richtig bringt die Punkte, falsch kostet die Hälfte davon.','Nach jeder falschen Antwort ist die Frage nur noch halb so viel wert: Bei 500 kostet der erste Fehler 250. Der Nächste kann 250 holen oder 125 verlieren. Passen ist gratis.'],
 opts:[['c','Kategorien',[[3,'3 kurz'],[4,'4'],[5,'5 lang']],1]],
 start(g,o){const cs=draw('qc',range(QUIZ.length),o.c);cs.forEach(c=>markSeen('qc',c));
  g.cats=cs;g.q=cs.map(c=>range(5).map(l=>draw('q',QUIZ[c].q.filter(q=>q.lv===l).map(q=>q.id),1)[0]));
  g.done=cs.map(()=>[0,0,0,0,0]);g.turn=firstP('quiz');g.ph='board';g.c=mk(30000)},
 act(g,p,t,v){if(t!=='tile'||g.ph!=='board'||p!==g.turn||!g.done[v[0]]||g.done[v[0]][v[1]]!==0)return false;this.open(g,v)},
 open(g,v){g.cur=v;g.done[v[0]][v[1]]=1;g.ph='q';g.att=[];g.t=null;g.c=null;giveTo(g,g.turn);fx(g,'pop')},
 worth(g){const f=g.att.filter(a=>!a[2]&&a[4]).length,r=x=>Math.max(5,Math.round(x/5)*5),w=(g.cur[1]+1)*100/2**f;return[r(w),r(w/2)]},   // jeder Fehler halbiert den Wert
 alts:g=>QBY[g.q[g.cur[0]][g.cur[1]]].a,again:9000,
 reveal(g){g.ph='rev';g.b=null;g.t=null;g.r=mk(9000)},
 next(g){if(g.done.flat().every(Boolean))return finish(g);g.turn=(g.turn+1)%N();g.ph='board';g.c=mk(30000)},
 tick(g){if(g.ph==='board'&&due(g.c)){const f=[];g.done.forEach((r,c)=>r.forEach((x,l)=>x||f.push([c,l])));this.open(g,f[rnd(f.length)]);return true}
  if(g.ph==='q'&&g.t&&due(g.t)&&!candT){this.reveal(g);return true}},
 right:g=>g.ph==='board'?`<small>Am Zug</small>${pn(g.turn)}`:`${g.done.flat().filter(Boolean).length} / ${g.done.length*5}`,
 view(g){
  const my=LOCAL||MU()===g.turn;
  if(g.ph==='board')return `<div class="board" style="--n:${g.cats.length}">${g.cats.map((c,i)=>`<div class="col"><h3>${esc(QUIZ[c].n)}</h3>${range(5).map(l=>`<button data-a="tile" data-v="${j([i,l])}" data-p="${g.turn}" ${g.done[i][l]||!my?'disabled':''} class="${g.done[i][l]?'gone':''}">${(l+1)*100}</button>`).join('')}</div>`).join('')}</div>
   <p class="say" style="--c:${pc(g.turn)}"><b>${pn(g.turn)}</b> wählt ein Feld ${secs(g.c)}</p>${this.row(g)}`;
  const q=QBY[g.q[g.cur[0]][g.cur[1]]];markSeen('q',q.id);
  return `<div class="card q"><header><span>${esc(QUIZ[g.cats[g.cur[0]]].n)}</span><b>${g.ph==='rev'?(g.cur[1]+1)*100:this.worth(g)[0]}</b></header><h2>${esc(q.f)}</h2>${g.ph==='rev'?`<div class="sol"><small>Die richtige Antwort</small><strong>${esc(q.a[0])}</strong><span>${g.att.some(a=>a[2])?`${pn(g.att.find(a=>a[2])[0])} holt die Punkte`:'Diese Runde geht an niemanden'}</span></div>`:g.t&&g.b?.w<0?`<div class="open">Frage ist frei: +${this.worth(g)[0]} oder −${this.worth(g)[1]} ${secs(g.t)}</div>${bar(g.t)}`:''}</div>${attempts(g)}${buzzer(g)}${waitRev(g)}${this.row(g)}`},
 row:g=>tiles(i=>({score:g.sc[i],hl:g.ph==='board'?g.turn===i:g.b?.w===i,out:g.b?.out.includes(i),tag:g.b?.w===i?'dran':''}))};

// ===== Durchblick =====
const ST=5,STMS=7000;
G.blick={name:'Durchblick',tag:'Verdeckte Bilder erkennen',
 rules:['Ein Bild wird langsam klarer: verpixelt, herangezoomt oder hinter Kacheln.','Früh buzzern bringt bis zu 500 Punkte, am Ende sind es noch 100.','Jeder hat pro Bild einen Versuch. Falsch kostet die Hälfte.'],
 opts:[['n','Bilder',[[8,'8 kurz'],[15,'15'],[25,'25 lang']],1]],
 start(g,o){g.q=draw('b',range(PICS.length),Math.min(o.n,PICS.length));g.i=0;this.go(g)},
 go(g){g.att=[];g.m=rnd(3);g.sd=rnd(9999);openBuzz(g);g.t=mk(ST*STMS);g.ph='q'},
 stage:g=>Math.min(ST-1,Math.floor(el(g.t)/STMS)),
 worth(g){const p=500-100*this.stage(g);return[p,p/2]},
 alts:g=>PICS[g.q[g.i]].al,act:()=>false,
 reveal(g){g.b=null;pauseC(g.t);g.ph='rev';g.r=mk(8000)},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.t)&&!candT){this.reveal(g);return true}},
 right:g=>`Bild ${g.i+1} / ${g.q.length}`,
 view(g){const x=PICS[g.q[g.i]];markSeen('b',x.id);const w=g.att.find(a=>a[2]);
  return `<div class="screen cut" data-k="scr"><canvas id="cv" data-keep data-k="cv"></canvas>${g.ph==='rev'?`<div class="lbl"><strong>${esc(x.n)}</strong>${w?`<span>${pn(w[0])} +${w[3]}</span>`:'<span>Den hatte keiner</span>'}</div>`:g.b.w>=0?`<div class="lbl sm"><span>${pn(g.b.w)} ist dran · ${this.worth(g)[0]} Punkte</span></div>`:''}</div>
   <div class="stages" id="stages">${range(ST).map(i=>`<span>${500-i*100}<i></i></span>`).join('')}</div>${g.ph==='rev'&&x.c?`<p class="credit">${esc(x.c)}</p>`:''}${attempts(g)}${buzzer(g)}${waitRev(g)}
   ${tiles(i=>({score:g.sc[i],hl:g.b?.w===i,win:w&&w[0]===i,out:g.b?.out.includes(i),tag:g.b?.w===i?'dran':''}))}`},
 frame(g){const cv=$('#cv');if(!cv)return;const x=PICS[g.q[g.i]];const im=getImg(x.ph?photo(x.ph):FLAGS[x.fl]);if(!im)return;
  const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  const c=cv.getContext('2d');c.fillStyle='#14110d';c.fillRect(0,0,cv.width,cv.height);
  const e=g.ph==='rev'?1e9:el(g.t),p=clamp(e/(ST*STMS),0,1);
  document.querySelectorAll('#stages span').forEach((s,i)=>{const q=clamp(e/STMS-i,0,1);s.className=g.ph==='rev'?'':q>=1&&i<ST-1?'past':q>0||(!i&&e===0)?'now':'';s.lastChild.style.width=(g.ph==='rev'?0:q*100)+'%'});
  if(!im.complete||!im.naturalWidth)return;
  const W=cv.width,H=cv.height,s=Math.min(W/im.naturalWidth,H/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s,ix=(W-iw)/2,iy=(H-ih)/2;
  if(g.ph==='rev'||p>=1){c.drawImage(im,ix,iy,iw,ih);return}
  if(g.m===0){const st=[9,14,22,34,54][Math.min(4,Math.floor(p*5))];const bw=st,bh=Math.max(4,Math.round(st*ih/iw));
   const o=getImg.o||=document.createElement('canvas');o.width=bw;o.height=bh;const oc=o.getContext('2d');oc.imageSmoothingEnabled=true;oc.drawImage(im,0,0,bw,bh);c.imageSmoothingEnabled=false;c.drawImage(o,ix,iy,iw,ih);c.imageSmoothingEnabled=true}
  else if(g.m===1){const r=seeded(g.sd),z=1+7*Math.pow(1-p,1.7),fx=.32+r()*.36,fy=.22+r()*.36;c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.translate(W/2,H/2);c.scale(z,z);c.translate(-(ix+iw*(fx+(0.5-fx)*p)),-(iy+ih*(fy+(.5-fy)*p)));c.drawImage(im,ix,iy,iw,ih);c.restore()}
  else{c.drawImage(im,ix,iy,iw,ih);const nx=11,ny=9,r=seeded(g.sd),ord=range(nx*ny).map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);const n=Math.floor(4+p*nx*ny*.8);
   ord.slice(n).forEach(k=>{const a=k%nx,b=Math.floor(k/nx);c.fillStyle='#2a2116';c.fillRect(ix+a*iw/nx,iy+b*ih/ny,iw/nx+1,ih/ny+1);c.strokeStyle='#5d4a22';c.lineWidth=dpr;c.strokeRect(ix+a*iw/nx,iy+b*ih/ny,iw/nx,ih/ny)})}
 }};
const imgC={};function getImg(s){if(!s)return null;if(!imgC[s]){imgC[s]=new Image();imgC[s].src=s}return imgC[s]}

// ===== Transferkarussell =====
const SMS=6000;
G.karussell={name:'Transferkarussell',tag:'Den Spieler an seinen Wechseln erkennen',
 rules:['Die Stationen eines Spielers erscheinen nacheinander.','Je früher du buzzerst, desto mehr Punkte: von 5 runter bis 1.','Falsch heißt Rote Karte: 1 Punkt weg und raus aus der Runde.'],
 opts:[['n','Spieler',[[6,'6 kurz'],[12,'12'],[20,'20 lang']],1]],
 start(g,o){g.q=draw('k',range(CAR.length),o.n);g.i=0;this.go(g)},
 go(g){g.att=[];openBuzz(g);g.t=mk(CAR[g.q[g.i]].st.length*SMS+14000);g.ph='q'},
 shown(g){return Math.min(CAR[g.q[g.i]].st.length,1+Math.floor(el(g.t)/SMS))},
 worth(g){const n=CAR[g.q[g.i]].st.length,s=this.shown(g);return[n<2?5:Math.max(1,5-Math.floor(4*(s-1)/(n-1))),1]},
 alts:g=>CAR[g.q[g.i]].al,act:()=>false,
 reveal(g){g.b=null;pauseC(g.t);g.ph='rev';g.r=mk(9000)},
 next(g){g.i++;if(g.i>=g.q.length)return finish(g);this.go(g)},
 tick(g){if(g.ph==='q'&&due(g.t)&&!candT){this.reveal(g);return true}},
 right:g=>`Fußballer ${g.i+1} / ${g.q.length}`,
 view(g){const x=CAR[g.q[g.i]];markSeen('k',x.id);const rev=g.ph==='rev',w=g.att.find(a=>a[2]);
  const fee=f=>f==='L'?'Leihe':f==='R'?'Leih-Ende':f==='-'?'ablösefrei':f?f+' Mio. €':'';
  return `<div class="kar ${rev?'rev':''}">${rev?`<div class="hero">${face(x.n)}<div><small>${w?pn(w[0])+' hatte ihn':'Den hatte keiner'}</small><h2>${esc(x.n)}</h2></div></div>`:''}
   <ol id="kst" class="${x.st.length>7?'tight':''}">${x.st.map((s,i)=>`<li data-n="${i}" class="${rev?'':'hid'}"><span class="y">20${s.y}/${String((+s.y+1)%100).padStart(2,'0')}</span>${crest(s.c)}<b>${esc(s.c)}</b><em>${fee(s.f)}</em></li>`.replace(/20(9\d)\//,'19$1/')).join('')}</ol>
   ${rev?'':`<p class="worth">Jetzt wert: <b id="kw"></b></p>`}</div>${attempts(g)}${buzzer(g)}${waitRev(g)}
   ${tiles(i=>({score:g.sc[i],hl:g.b?.w===i,win:w&&w[0]===i,card:g.att.some(a=>a[0]===i&&!a[2]),tag:g.b?.w===i?'dran':''}))}`},
 frame(g){if(g.ph!=='q')return;const n=this.shown(g);document.querySelectorAll('#kst li').forEach((l,i)=>l.classList.toggle('hid',i>=n));const k=$('#kw');if(k){const p=this.worth(g)[0];k.textContent=p+(p===1?' Punkt':' Punkte')}
  if(this.ls!==n+'.'+g.i){this.ls=n+'.'+g.i;snd.tick()}}};
