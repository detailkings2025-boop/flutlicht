const CREDITS='<p>'+Object.entries(PHOTO).map(([k,p])=>esc(k.replace('st:',''))+': '+esc(p.c.replace(/^Foto: |, via Wikimedia Commons$/g,''))).join('<br>')+'</p>';
// Bildschirme, Eingaben, Zeichentakt
const ORDER=['kader','draft','duo','raub','bossk','traum','bombe','gebot','flaggen','quiz','ttt','bluff','duell','elfer','blick','karussell','schaetz','hagel','wo','liste','hl','wer','imp'];
const hn=i=>esc(S.pl[i]?.n||'?'),hc=i=>COL[S.pl[i]?.c??0];
const LOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6e3a1"/><stop offset=".5" stop-color="#d4af37"/><stop offset="1" stop-color="#94701f"/></linearGradient></defs><g fill="url(#gd)"><path d="M10 5h28l3 17H7z"/><path d="M21 22h6l3 22H18z"/></g><g fill="#0c0a09"><circle cx="16" cy="10.500" r="2.700"/><circle cx="24" cy="10.500" r="2.700"/><circle cx="32" cy="10.500" r="2.700"/><circle cx="15" cy="17.500" r="2.700"/><circle cx="24" cy="17.500" r="2.700"/><circle cx="33" cy="17.500" r="2.700"/></g></svg>';
const canCtl=()=>BOSS();
UI.loc=store.get('loc',[{n:'',num:9,pat:0},{n:'',num:10,pat:1}]);UI.net='wait';UI.code='';UI.md=store.get('md','free');UI.ts=store.get('ts',1);UI.tm=store.get('tm','auto');
UI.loc.forEach((p,i)=>{if(!(p.c>=0)||UI.loc.some((q,k)=>k<i&&q.c===p.c))p.c=range(COL.length).find(c=>!UI.loc.some(q=>q.c===c))});

const RECHT=Net.mode==='claude'?'':'<p class="rl"><a href="impressum.html" target="_blank" rel="noopener">Impressum</a><a href="datenschutz.html" target="_blank" rel="noopener">Datenschutz</a></p>';
const WASIST=()=>'<footer class="ueb"><h2>Was ist Flutlicht?</h2><p>Flutlicht ist das Fußballspiel von Detail Kings. Es läuft kostenlos im Browser, auf dem Handy und am PC. Du spielst Fußballquiz, Transferauktion und TicTacToe mit 2 bis 8 Freunden oder baust im Draft dein Team, sammelst Karten und steigst in der Liga auf.</p>'+RECHT+'</footer>';
// Nur Minispiele oder alles? Die Wahl kommt beim ersten Start und steht danach im Menü.
// Wer noch nicht gewählt hat (z. B. eingeladene Gäste), sieht nichts vom Klub, es sei denn, er hat schon einen
const KLUBSP=new Set(['draft','duo','raub','bossk','traum']);UI.be=store.get('be','');
const nurMini=()=>UI.be?UI.be==='mini':!Object.keys(K.c).length&&!K.s.d;
// Spiele, die zur Auswahl stehen. In einer Runde zählt, was der Gastgeber eingestellt hat
const spiele=()=>(S?S.mi:nurMini())?ORDER.filter(k=>!KLUBSP.has(k)):ORDER;
function vWahl(){const t=(v,n,d,b)=>`<button data-u="be" data-v="${v}" class="wt ${v}"><span class="wb" aria-hidden="true">${b}</span><b>${n}</b><span>${d}</span></button>`;
  return `<section class="home wahl"><div class="brand">${LOGO}<h1>Flutlicht</h1><p>Was möchtest du spielen?</p></div><div class="wtl">${t('mini','Minispiele','Quiz, TicTacToe, Auktion und mehr. Mit Freunden sofort loslegen.',['quiz','ttt','elfer','bombe'].map(icon).join(''))}${t('voll','Draft und Klub','Karten ziehen, Team bauen, Liga spielen. Die Minispiele sind auch dabei.',KSO().filter(p=>p.ik||p.ev).slice(0,3).map(p=>karte(p,'s')).join(''))}</div><p class="hint">Das kannst du jederzeit im Menü ändern.</p>${WASIST()}</section>`}
function vHome(){
  if(!UI.be&&!UI.pre&&!UI.old)return vWahl();
  const old=UI.old,an=UI.net==='ok'&&!UI.busy?'':'disabled';
  return `<section class="home"><div class="brand">${LOGO}<h1>Flutlicht</h1>${UI.pre?'':'<p>Fußball-Minispiele für 2 bis 8 Spieler</p>'}</div>${UI.pre||nurMini()?'':vArea()}
  <div class="panel me">${UI.pre?`<h2>Du bist eingeladen</h2><p class="hint">Raum ${esc(UI.pre)}. Gib nur noch deinen Namen ein.</p>`:vWant()}
   ${UI.net==='no'?`<p class="err">Online-Räume gehen hier gerade nicht. An einem Gerät könnt ihr trotzdem spielen.</p>`:`${UI.pre?'':'<h3 class="wie">Jeder an seinem Handy</h3>'}<div class="you"><button class="kit" data-u="prof" aria-label="Trikot und Nummer ändern">${jersey(tc(store_me),meNr()||'',store_me.pat)}</button><div class="flds"><label>Dein Name<input id="mn" data-i="n" maxlength="14" value="${esc(store_me.n)}" placeholder="Name eingeben" autocomplete="off"></label></div></div>
   ${UI.err?`<p class="err">${esc(UI.err)}</p>`:''}${UI.pre?`<form data-f="join"><input id="jc" type="hidden" value="${esc(UI.pre)}"><button class="btn gold wide" ${an}>${UI.net==='wait'?'Verbinde …':'Beitreten'}</button></form><button class="link" data-u="prex">Lieber selbst etwas starten</button>`
    :`<button class="btn gold wide" data-u="open" ${an}>${UI.net==='wait'?'Verbinde …':'Raum eröffnen'}</button><form data-f="join" class="jn"><input id="jc" maxlength="4" placeholder="Code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn line" ${an}>Beitreten</button></form>`}`}
   ${UI.pre?'':`<div class="or"><span>oder</span></div><h3 class="wie">Alle an einem Handy</h3><button class="btn ${UI.net==='no'?'gold':'dark'} wide" data-u="local">Spieler eintragen</button>`}
   ${old?`<button class="btn line wide" data-u="resume">Letzten Abend fortsetzen (${old.S.pl.map(p=>esc(p.n)).join(', ')})</button>`:''}</div>
  ${UI.pre?'':`<div class="glist"><h2>Spiel auswählen</h2>${spiele().map(k=>`<button data-u="want" data-v="${k}" class="${UI.want===k?'on':''}" aria-pressed="${UI.want===k}">${icon(k)}<b>${G[k].name}</b><span>${G[k].tag}${G[k].min>2?' · ab 3 Spielern':''}</span></button>`).join('')}</div>${WASIST()}`}</section>`}
// Profil: Name, Nummer und Trikot. Muss niemand öffnen, Farbe und Nummer verteilt sonst der Raum
const meNr=()=>store_me.nu||store_me.num!==10?store_me.num:0;
function vProf(){if(!UI.pf||S)return '';
  return `<div class="ov" data-u="pfx"><div class="panel" data-stop><h2>Dein Profil</h2><div class="you">${jersey(tc(store_me),store_me.num,store_me.pat)}<div class="flds"><label>Name<input id="pn" data-i="n" maxlength="14" value="${esc(store_me.n)}" placeholder="Name eingeben" autocomplete="off"></label><label class="nr">Nr.<input id="mz" data-i="num" inputmode="numeric" maxlength="2" value="${store_me.num}"></label></div></div>${vKit(store_me.c||0,store_me.pat,[])}
  <button class="btn gold wide" data-u="pfx">Fertig</button></div></div>`}
const vBe=()=>S?.zuf||S?.solo?'':`<div class="seg bew" role="group" aria-label="Umfang">${[['mini','Nur Minispiele'],['voll','Mit Draft und Klub']].map(([v,t])=>`<button data-u="be" data-v="${v}" class="${(nurMini()?'mini':'voll')===v?'on':''}" aria-pressed="${(nurMini()?'mini':'voll')===v}">${t}</button>`).join('')}</div>`;

// Trikotfarbe und Muster
const vKit=(c,pat,used)=>`<div class="cols">${COL.map((x,i)=>`<button data-u="col" data-v="${i}" style="--c:${x}" class="${c===i?'on':''}" ${used.includes(i)?'disabled':''} aria-label="Farbe ${COLN[i]}"></button>`).join('')}</div>
   <div class="pats">${PATS.map((p,i)=>`<button data-u="pat" data-v="${i}" class="${pat===i?'on':''}" aria-label="${p}">${jersey(COL[c],'',i)}</button>`).join('')}${[DK,GO].filter(spMine).map(k=>`<button data-u="pat" data-v="${k}" class="${pat===k?'on':''}" aria-label="${k===DK?'Detail Kings':'GOTY'}">${jersey('','',k)}</button>`).join('')}${[...ekMeine(),...vtMeine()].map(k=>`<button data-u="pat" data-v="${k}" class="${pat===k?'on':''}" aria-label="${kitN(k)}">${jersey('','',k)}</button>`).join('')}</div>`;
// Großes Bild nach dem Freischalten
const vDK=()=>UI.kit13?`<div class="ov" data-u="dkx"><div class="panel dkp" data-stop>${jersey('','',UI.kit13)}<h2>${UI.kit13===GO?'GOTY 7':'Detail Kings 13'}</h2><p>Dein eigenes Trikot ist freigeschaltet.</p><button class="btn gold wide" data-u="dkx">Anziehen</button></div></div>`:'';
// Münz-Codes: [Prüfwert, Münzen]. Jeder geht auf einem Handy genau einmal, der Vermerk liegt getrennt vom Verein
const MUC=[['47694269ecb746d691366485d1590538bcfe6b91f49a957c6a0bb6427fad50a7',100000]];
function muCode(c){const h=sha('flutlicht-muenzen:'+String(c).toUpperCase().replace(/[^A-Z0-9]/g,'')),m=MUC.find(x=>x[0]===h);if(!m)return 0;const w=store.get('muc',[])||[];if(w.includes(h)||K.muc?.includes(h))return 2;
 store.set('muc',[...w,h]);(K.muc||=[]).push(h);plusMu(m[1]);snd.muenz?.();toastK(`${zt(m[1])} Münzen sind auf deinem Konto`);return 1}
function unlock(c){const mu=muCode(c);if(mu===1){UI.cd=false;UI.cde=false;UI.menu=false;return true}UI.cd2=mu===2;if(mu)return false;const k=dkCode(c);if(!k)return false;UI.cd=false;UI.cde=false;UI.kit13=k;UI.menu=false;if(S&&!LOCAL)U.pat(k);else{store_me.pat=k;saveMe()}return true}
// Glücksrad oder selbst aussuchen
const vMode=()=>{const m=S?S.md||'free':UI.md,a=S?'data-a':'data-u';return `<div class="mode">${[['free','Selbst aussuchen','Stöbert durch alle Spiele'],['wheel','Glücksrad','Das Rad entscheidet']].map(([v,t,d])=>`<button ${a}="md" data-v="${S?j(v).replace(/"/g,'&quot;'):v}" class="${m===v?'on':''}" ${!S||BOSS()?'':'disabled'} aria-pressed="${m===v}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>`};
// Jeder für sich oder Teams. Der Gastgeber tippt einen Namen an, um ihn ins nächste Team zu schieben.
const TSZ=['','Solo','Duo','Trio','Quartett'];
// Einmal am Anfang: wie groß die Teams sind und wer sie einteilt. Gilt für den ganzen Abend.
function vTeams(){const ed=!S||(BOSS()&&S.ph!=='game'&&S.ph!=='end'),a=S?'data-a':'data-u',z=S?tsize():UI.ts,m=(S?S.tm:UI.tm)||'auto',n=S?S.tn||0:0,P=S?PL():UI.loc.length,G2=n?groups(n):[];
  return `<div class="tms"><h3>Wer spielt zusammen?</h3><div class="seg sz">${[1,2,3,4].map(x=>`<button ${a}="ts" data-v="${x}" class="${z===x?'on':''}" aria-pressed="${z===x}" ${ed?'':'disabled'}><b>${TSZ[x]}</b><span>${x>1?x+'er-Teams':'jeder allein'}</span></button>`).join('')}</div>
  ${z>1?`<div class="seg">${[['auto','Zufällig gemischt'],['self','Selbst einteilen']].map(([v,t])=>`<button ${a}="tm" data-v="${v}" class="${m===v?'on':''}" aria-pressed="${m===v}" ${ed?'':'disabled'}>${t}</button>`).join('')}</div>`:''}
  ${z>1&&P<3?'<p class="hint">Teams gibt es, sobald ihr mindestens zu dritt seid.</p>':z>2&&P<2*z-1?`<p class="hint">Für volle ${TSZ[z]}s braucht ihr ${2*z} Spieler. Bis dahin sind die Teams kleiner.</p>`:''}
  ${n?`<div class="tcs">${G2.map(g=>`<div style="--c:${hc(g[0])}"><b>Team ${COLN[ci(S.pl[g[0]])]}</b>${g.map(i=>`<button data-a="team" data-v="${i}" ${m==='self'&&(ed||(i===ME&&S.ph!=='game'&&S.ph!=='end'))?'':'disabled'}>${jersey(hc(i),S.pl[i].num,S.pl[i].pat)}<span>${hn(i)}</span></button>`).join('')}</div>`).join('')}</div>${m==='self'?`<p class="hint">${BOSS()?'Tippe einen Namen an, dann wechselt er das Team. Jeder kann das auch bei sich selbst machen.':'Tippe deinen Namen an, um das Team zu wechseln.'}</p>`:ed?btn('Nochmal mischen','mix',null,'line wide'):''}`:''}</div>`}
// Im Spiel wird nicht mehr gefragt, nur gezeigt, wer zusammen spielt
function vTline(k){const n=teamsFor(k);if(G[k].koop)return PL()>1?`<p class="hint">${range(PL()).map(hn).join(', ')} spielen zusammen.</p>`:'';if(G[k].solo&&S.tn)return '<p class="hint">Hier spielt jeder allein. Die Punkte zählen trotzdem für euer Team.</p>';if(!n)return '';
  return `<div class="tln">${groups(n).map(g=>`<p style="--c:${hc(g[0])}"><b>Team ${COLN[ci(S.pl[g[0]])]}</b><span>${g.map(hn).join(', ')}</span></p>`).join('')}</div>${S.tn?'':`<p class="hint">Mit ${PL()} Spielern geht das nur in zwei Teams.</p>`}`}

// Vorab ausgewähltes Spiel
const vWant=()=>UI.want?`<p class="want">${icon(UI.want)}<span>Ausgewählt: <b>${G[UI.want].name}</b></span><button class="x" data-u="want" data-v="" aria-label="Auswahl aufheben">×</button></p>`:'';
const fits=k=>!!k&&DA()>=(G[k].min||2);
function vLocal(){return `<section class="home"><div class="panel me"><h2>Wer spielt mit?</h2>${vWant()}${UI.loc.map((p,i)=>`<div class="you" data-k="lp${i}"><button class="kit" data-u="loccol" data-v="${i}" aria-label="Farbe von Spieler ${i+1} ändern">${jersey(tc(p),p.num,p.pat)}</button><div class="flds"><label>Spieler ${i+1}<input id="ln${i}" data-i="loc" data-n="${i}" maxlength="14" value="${esc(p.n)}" placeholder="Name" autocomplete="off"></label>${UI.loc.length>2?`<button class="x" data-u="locdel" data-v="${i}" aria-label="Entfernen">×</button>`:''}</div></div>`).join('')}
  <p class="hint">Tippe auf ein Trikot, um die Farbe zu ändern</p>${UI.loc.length<MAXP?`<button class="btn line wide" data-u="locadd">Spieler hinzufügen</button>`:''}${vTeams()}${UI.want?'':vMode()}<button class="btn gold wide" data-u="locgo">Los geht’s</button><button class="link" data-u="home">Zurück</button></div></section>`}

// Auf wen wartet die Runde?
const nda=()=>LOCAL?[]:S.pl.map((_,i)=>i).filter(i=>!da(i)),wart=()=>nda().length?`Warte auf ${nda().map(hn).join(', ')} …`:'Warte auf Mitspieler …';
const vNda=()=>nda().length?`<p class="warn nda">${nda().map(i=>`${hn(i)} ist ${S.pl[i].kl?'gerade im Draft':wegT(S.pl[i])}`).join(', ')}.${(l=>l.length?` Ein neues Spiel startet ohne ${l.map(hn).join(' und ')}.`:' Der Platz bleibt fünf Minuten frei.')(nda().filter(fort))}</p>`:!LOCAL&&PL()<2?'<p class="warn nda">Gerade ist niemand sonst da. Sobald jemand zurückkommt, geht es weiter.</p>':'';
function vLobby(){if(S.zuf)return vZufVs();return `<section class="lobby"><div class="panel code"><small>Raumcode</small><strong>${esc(S.code)}</strong><p>${UI.busy?'Verbinde mit dem Server …':'Freunde öffnen deinen Link oder geben den Code ein.'}</p><button class="btn ${PL()<2?'gold':'line'} wide" data-u="inv" ${UI.busy?'disabled':''}>Freunde einladen</button></div>
  <div class="stw"><h3>${PL()} von ${MAXP} Spielern</h3><div class="seats">${range(Math.min(MAXP,Math.max(4,PL()+PL()%2+(PL()>3&&PL()%2===0?2:0)))).map(i=>{const p=S.pl[i];return p?`<div class="seat" style="--c:${tc(p)}" data-k="s${p.id}">${jersey(tc(p),p.num,p.pat)}<b>${esc(p.n)}</b><span>${p.kl?'im Draft':p.on?i?'dabei':'Gastgeber':wegT(p)}</span>${BOSS()&&i?`<button class="x" data-a="kick" data-v="${i}" aria-label="Entfernen">×</button>`:''}</div>`:`<div class="seat empty"><b>Frei</b></div>`}).join('')}</div></div>
  ${S.hist.length?`<div>${vStand()}</div>`:''}${vTeams()}${ME>=0?`<div class="panel kitp"><button class="kpb" data-u="pg" data-v="kit">${jersey(tc(S.pl[ME]),S.pl[ME].num,S.pl[ME].pat)}<span><b>${hn(ME)}</b><small>Name, Nummer oder Trikot ändern</small></span>${svg('back')}</button></div>`:''}${BOSS()&&!UI.want?vMode():''}
  ${BOSS()?`${vWant()}<button class="btn gold wide" ${fits(UI.want)?`data-a="pick" data-v="${j(UI.want)}"`:'data-a="hub"'} ${DA()<2?'disabled':''}>${DA()<2?wart():fits(UI.want)?`Weiter zu ${G[UI.want].name}`:S.md==='wheel'?'Weiter zum Glücksrad':'Weiter zum Hauptmenü'}</button>`:`<p class="say">Gleich geht’s los. ${hn(chef())} wählt die Spiele aus.</p>`}</section>`}

function table(){const o=range(PL()).sort((a,b)=>S.tot[b]-S.tot[a]);return `<div class="rank">${o.map(i=>`<div style="--c:${hc(i)}"><i>${1+S.tot.filter(t=>t>S.tot[i]).length}</i>${jersey(hc(i),S.pl[i].num,S.pl[i].pat)}<b>${hn(i)}</b><strong>${S.tot[i]}</strong></div>`).join('')}</div>`}

// ---- Hauptmenü ----
// Teamstand der aktuellen Teams, darunter jeder einzeln
function vStand(){const T=S.tn&&S.tn<PL()?groups(S.tn):null,t=S.tt||[],mx=Math.max(0,...t);
  return `${T?`<div class="tst n${T.length}">${T.map((m,i)=>`<div style="--c:${hc(m[0])}" class="${t[i]&&t[i]===mx?'lead':''}"><b>Team ${COLN[ci(S.pl[m[0]])]}</b><strong>${t[i]||0}</strong><span>${m.map(hn).join(', ')}</span></div>`).join('')}</div>`:table()}`}
const HOME='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 11.500L12 4l8.500 7.500M6 10v10h4.500v-6h3v6H18V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function vPage(){if(!S||!UI.pg)return '';const x='<button class="btn dark wide" data-u="pgx">Fertig</button>';
  if(UI.pg==='teams')return `<div class="ov" data-u="pgx"><div class="panel" data-stop><h2>Teams</h2>${PL()<3?'<p class="hint">Teams gehen ab 3 Spielern.</p>':vTeams()}${BOSS()&&PL()>2?`<p class="hint">${S.ph==='game'||S.ph==='end'?'Teams lassen sich zwischen den Spielen ändern.':S.tn&&S.hist.length?'Neue Größe oder neu mischen: Die Teampunkte starten wieder bei 0.':'Gilt für alle Spiele. Die Punkte sammelt das ganze Team.'}</p>`:!BOSS()?`<p class="hint">Die Teams stellt ${hn(0)} ein.</p>`:''}${x}</div></div>`;
  if(UI.pg==='kit'){const i=LOCAL?clamp(UI.ki||0,0,PL()-1):ME,p=S.pl[i];if(!p)return '';
    return `<div class="ov" data-u="pgx"><div class="panel" data-stop><h2>${LOCAL?'Spieler und Trikots':'Dein Name und Trikot'}</h2>
    ${LOCAL?`<div class="kis">${S.pl.map((q,k)=>`<button data-u="ki" data-v="${k}" class="${k===i?'on':''}">${jersey(tc(q),q.num,q.pat)}<span>${hn(k)}</span></button>`).join('')}${S.ph==='hub'&&PL()<MAXP?'<button data-a="addp" class="plus"><b>+</b><span>Spieler</span></button>':''}</div>`:''}
    <div class="you" data-k="k${i}">${jersey(tc(p),p.num,p.pat)}<div class="flds"><label>Name<input id="kn${i}" data-i="kn" data-n="${i}" maxlength="14" value="${esc(p.n)}" autocomplete="off"></label><label class="nr">Nr.<input id="kz${i}" data-i="kz" data-n="${i}" inputmode="numeric" maxlength="2" value="${p.num}"></label></div></div>
    ${vKit(p.c,p.pat,S.pl.filter((_,k)=>k!==i).map(q=>q.c))}${LOCAL&&i&&S.ph==='hub'&&PL()>2?`<button class="link" data-a="kick" data-v="${i}">${hn(i)} entfernen</button>`:''}${x}</div></div>`}
  return ''}
// Startseite, während die Runde weiterläuft: Code, Stand und die Wahl zwischen Minispielen und Draft
function vRunde(){const g=S.ph==='game'||S.ph==='intro';
  return `<section class="home"><div class="brand">${LOGO}<h1>Flutlicht</h1></div><div class="panel code run">${LOCAL?'<small>Runde an einem Gerät</small>':`<small>Raumcode</small><strong>${esc(S.code)}</strong>`}<p>${S.pl.map((_,i)=>hn(i)).join(', ')}</p><button class="btn gold wide" data-u="rein">${g?`Zurück zu ${G[S.g.k].name}`:'Zurück in die Runde'}</button></div>
  <div class="area ${nurMini()?'eins':''}"><button data-u="mspiel"><b>Minispiele</b><span>${BOSS()?'Nächstes Spiel auswählen':`${hn(chef())} wählt die Spiele aus`}</span></button>${nurMini()?'':`<button data-u="klub"><b>Draft und Klub</b><span>Packs, Team und Liga${K.p.length?` · ${K.p.length} Packs offen`:''}</span></button>`}</div>
  ${S.hist.length?`<div class="panel">${vStand()}</div>`:''}<div class="two">${ME>=0||LOCAL?`<button class="btn line" data-u="pg" data-v="kit">${LOCAL?'Trikots':'Mein Trikot'}</button>`:''}${LOCAL?'':'<button class="btn line" data-u="inv">Einladen</button>'}</div><button class="btn dark wide" data-u="ask" data-v="leave">Runde verlassen</button></section>`}
function vHub(){
  if(S.wh){const O=spiele(),n=O.length,a=360/n;return `<section class="wheelv"><h2>Welches Spiel kommt?</h2><div class="wheel"><svg id="wheel" data-keep viewBox="-100 -100 200 200">${O.map((k,i)=>{const r=Math.PI/180,p=d=>`${98*Math.sin(d*r)} ${-98*Math.cos(d*r)}`;return `<g><path d="M0 0L${p(i*a-a/2)}A98 98 0 0 1 ${p(i*a+a/2)}z" fill="${i%2?'#1c1917':'#2f2919'}" stroke="#d4af37" stroke-width=".8"/><g transform="rotate(${i*a}) translate(-13 -84)"><svg class="ico" width="26" height="26" viewBox="0 0 32 32">${ICON[k]}</svg></g></g>`}).join('')}<circle r="14" fill="#0c0a09" stroke="#d4af37" stroke-width="2"/></svg><span class="ptr"></span></div></section>`}
  const all=spiele().filter(k=>DA()>=(G[k].min||2)).every(k=>S.hist.includes(k));const mx=Math.max(...S.tot),tm=S.tn?groups(S.tn).filter((_,i)=>(S.tt?.[i]||0)===Math.max(...(S.tt||[0]))).map(g=>'Team '+COLN[ci(S.pl[g[0]])]):null,w=tm||range(PL()).filter(i=>S.tot[i]===mx).map(hn);
  return `<section class="hub"><div class="side"><h2>Hauptmenü</h2>${vNda()}${vStand()}${S.hist.length?`<p class="hint">${all?`Alle Spiele gespielt. ${w.join(' & ')} ${w.length>1?'gewinnen':'gewinnt'} den Abend!`:`${S.hist.length} ${S.hist.length===1?'Spiel':'Spiele'} gespielt`}</p>`:`<p class="hint">Pro Spiel gibt es Punkte nach Platzierung</p>`}
   <div class="hm"><button data-u="pg" data-v="teams" ${PL()<3?'disabled':''}><b>Teams</b><span>${PL()<3?'ab 3 Spielern':S.tn?TSZ[tsize()]+', ändern':'Duo, Trio …'}</span></button><button data-u="pg" data-v="kit"><b>${LOCAL?'Trikots':'Name'}</b><span>${LOCAL?'und Spieler':'und Trikot'}</span></button>${LOCAL?'<button data-u="ask" data-v="leave"><b>Zurück</b><span>zur Startseite</span></button>':BOSS()?'<button data-a="room"><b>Zurück</b><span>zum Warteraum</span></button>':'<button data-u="inv"><b>Einladen</b><span>Link schicken</span></button>'}</div>${vMode()}${BOSS()?`${S.md==='wheel'?btn('Glücksrad drehen','wheel',null,'gold wide'):''}${S.hist.length?`<button class="link" data-u="ask" data-v="lobby">Neuer Abend</button>`:''}`:`<p class="say">${hn(0)} wählt das nächste Spiel</p>`}</div>
  <div class="spw ${S.md==='wheel'?'dim':''}"><h2>${S.md==='wheel'?'Diese Spiele sind im Rad':BOSS()?'Spiel auswählen':'Alle Spiele'}</h2>${vTurnHub()}<div class="games">${spiele().map(k=>`<button data-a="pick" data-v="${j(k)}" ${BOSS()&&DA()>=(G[k].min||2)?'':'disabled'} class="${S.hist.includes(k)?'played':''}">${icon(k)}<b>${G[k].name}</b><span>${S.hist.includes(k)?'gespielt':DA()<(G[k].min||2)&&G[k].min>2?'ab 3 Spielern':G[k].tag}</span></button>`).join('')}</div></div></section>`}

function vIntro(){const k=S.g.k,g=G[k],o={...defaults(k),...S.opt[k]};
  return `<section class="intro"><div class="panel"><div class="ttl">${icon(k)}<div><h2>${g.name}</h2><p>${g.tag}</p></div></div><ol>${g.rules.map(r=>`<li>${r}</li>`).join('')}</ol>
  ${S.to?vTurnP():''}${(g.opts||[]).filter(o=>!S.to||o[0]==='d').map(([id,l,vs])=>`<div class="opt"><span>${l}</span><div>${vs.map(([v,t])=>`<button data-a="opt" data-v="${j([k,id,v])}" class="${o[id]===v?'on':''}" ${BOSS()?'':'disabled'}>${t}</button>`).join('')}</div></div>`).join('')}
  ${vTline(k)}
  ${BOSS()?btn('Anpfiff','begin',null,'gold wide')+(S.md==='wheel'&&!S.to?btn('Nochmal drehen','wheel',null,'link'):'')+btn(S.to?'Turnier abbrechen':'Anderes Spiel','hub',null,'link'):`<p class="say">Warte auf den Anpfiff von ${hn(chef())}</p>`}</div></section>`}

function vEnd(){if(S.zuf)return vZufEnd();if(S.res.koop)return vKoopEnd();if(turnEnd())return `<section class="end">${vTurnEnd()}</section>`;const r=S.res,g=G[r.k],f=v=>g.fin?g.fin(null,v):v,o=range(N()).sort((a,b)=>r.sc[b]-r.sc[a]),w=o.filter(i=>r.sc[i]===r.sc[o[0]]);
  return `<section class="end"><small>${g.name}</small><h1>${w.length===N()?'Unentschieden':w.map(pn).join(' & ')+(w.length>1?' gewinnen':' gewinnt')}</h1>
  <div class="pod">${o.slice(0,4).map(i=>{const p=1+r.sc.filter(x=>x>r.sc[i]).length;return `<div class="p${p}" style="--c:${pc(i)}">${jersey(pc(i),S.pl[i].num,S.pl[i].pat)}<b>${pn(i)}</b>${PT()[i].m?`<small>${PT()[i].m.map(k=>esc(S.pl[k].n)).join(', ')}</small>`:''}<div class="bl"><i>${p}</i><span>${f(r.sc[i])}</span><em>+${r.add[i]} Gesamt</em></div></div>`}).join('')}</div>
  ${S.to?vTurnEnd():`${onlineLohn()}<h2>Gesamtwertung</h2>${vStand()}${BOSS()?(S.md==='wheel'?btn('Glücksrad drehen','wheel',null,'gold wide')+btn('Zum Hauptmenü','hub',null,'dark wide'):btn('Zum Hauptmenü','hub',null,'gold wide'))+btn(`${g.name} nochmal`,'pick',r.k,'line wide'):`<p class="say">Gleich geht’s weiter</p>`}`}</section>`}

function vGame(){const g=S.g,rot=S.un&&G[g.k].rot&&g.ph!=='rev';const sp=rot?(g.turn!=null?[g.turn]:g.or?g.or[g.i]:range(N())).map(u=>[u,speaker(u)]):[];
  return `<section class="game g-${g.k}${g.k==='cup'||KMS.includes(g.k)?' g-draft':''}">${sp.length?`<p class="spk">${sp.map(([u,i])=>`<span style="--c:${pc(u)}">${i===ME&&!LOCAL?'<b>Du</b> spielst jetzt für dein Team':`<b>${hn(i)}</b> spielt für ${pn(u)}`}</span>`).join('')}</p>`:''}${G[g.k].view(g)}${vSolve(g)}</section>`}
function vSolve(g){if(!canSolve(g)||(!LOCAL&&ME<0))return '';const k=solveKey(g),t=g.k==='ttt';
  if(LOCAL)return `<div class="slv"><button class="btn line ${UI.sv===k?'on':''}" data-u="solve" data-v="null">${UI.sv===k?(t?'Wirklich werten? Nochmal tippen':'Wirklich auflösen? Nochmal tippen'):t?'Jetzt werten':'Auflösen'}</button></div>`;
  const v=g.so?.k===k?g.so.v.filter(i=>S.pl[i]?.on):[],me=v.includes(ME),n=voters().length,o=v.filter(i=>i!==ME);
  return `<div class="slv">${o.length&&!me?`<p><b>${o.map(hn).join(', ')}</b> ${o.length>1?'wollen':'will'} ${t?'werten':'auflösen'}. Du auch?</p>`:me?`<p>Warte auf ${range(S.pl.length).filter(i=>S.pl[i].on&&!v.includes(i)).map(hn).join(', ')} …</p>`:''}<button class="btn line ${o.length&&!me?'on':''}" data-u="solve" data-v="null">${me?'Doch weiterspielen':t?'Jetzt werten':'Auflösen'}${v.length?` (${v.length} / ${n})`:''}</button></div>`}

// Spielemenü: der Gastgeber kann jederzeit direkt in ein anderes Spiel
function vGames(){if(!UI.gm||!S||!BOSS())return '';
  return `<div class="ov" data-u="gmx"><div class="panel gm" data-stop><h2>Spiel auswählen</h2>${S.ph==='game'?'<p class="hint">Das laufende Spiel wird abgebrochen und zählt nicht.</p>':PL()<2?'<p class="hint">Sobald ein Freund im Raum ist, geht es los.</p>':''}
  <div class="gl">${spiele().map(k=>`<button data-u="go" data-v="${k}" ${fits(k)?'':'disabled'}>${icon(k)}<b>${G[k].name}</b>${!fits(k)&&PL()>1?'<span>ab 3 Spielern</span>':S.hist.includes(k)?'<span>gespielt</span>':''}</button>`).join('')}</div><button class="btn dark wide" data-u="gmx">Schließen</button></div></div>`}
// ---- Chat und Emojis ----
const EMO=['😂','🔥','⚽','👏','😱','😭','😡','🤡','🐐','💪','🤝','👀'];
const CH={code:'',log:[],seen:0,un:0};
const onlyEmo=t=>/^[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f ]{1,12}$/u.test(t);
const CHI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
// Neue Nachrichten einsammeln und kurz einblenden, wenn der Chat zu ist
function chatSync(){if(!S||LOCAL){if(CH.code){CH.code='';CH.log=[];CH.un=0;UI.chat=false}return}
  const first=CH.code!==S.code;if(first){CH.code=S.code;CH.log=[];CH.seen=0;CH.un=0}
  for(const m of S.chat||[]){if(m[0]<=CH.seen)continue;CH.seen=m[0];if(S.zuf&&!onlyEmo(m[4]))continue;CH.log.push(m);if(CH.log.length>100)CH.log.shift();if(first)continue;
    if(!UI.chat&&m[1]!==ME)CH.un++;if(m[1]!==ME)snd.pop();if(!UI.chat||onlyEmo(m[4]))toast(m)}}
function toast(m){let h=$('#toasts');if(!h){h=document.createElement('div');h.id='toasts';document.body.append(h)}
  const e=document.createElement('div'),b=document.createElement('b'),t=document.createElement('span'),em=onlyEmo(m[4]);b.textContent=m[2];t.textContent=m[4];e.style.setProperty('--c',COL[m[3]]||'#d4af37');if(em){e.className='emo';e.style.left=15+Math.random()*70+'%'}e.append(...(em?[t,b]:[b,t]));h.append(e);while(h.children.length>5)h.firstChild.remove();setTimeout(()=>e.remove(),em?2600:4500)}
function vChat(){if(!UI.chat||!S||LOCAL)return '';return `<div class="chat" data-k="chat"><header><b>Chat</b><button class="x" data-u="chat" aria-label="Chat schließen">×</button></header>
  <div class="msgs" id="msgs">${CH.log.length?CH.log.map(m=>`<p data-k="c${m[0]}" class="${m[1]===ME?'my':''} ${onlyEmo(m[4])?'big':''}" style="--c:${COL[m[3]]}">${m[1]===ME?'':`<b>${esc(m[2])}</b>`}<span>${esc(m[4])}</span></p>`).join(''):'<p class="hint">Noch keine Nachrichten</p>'}</div>
  ${ME<0?'<p class="hint">Zuschauer können nur mitlesen.</p>':`<div class="emos">${EMO.map(e=>`<button data-u="emo" data-v="${e}" aria-label="${e} senden">${e}</button>`).join('')}</div>
  ${S.zuf?'':`<form data-f="chat" data-p="0"><input id="chi" maxlength="140" placeholder="Nachricht schreiben" autocomplete="off" enterkeyhint="send"><button class="btn gold">Senden</button></form>`}`}</div>`}
if(window.visualViewport){const f=()=>document.documentElement.style.setProperty('--kb',Math.max(0,Math.round(innerHeight-visualViewport.height-visualViewport.offsetTop))+'px');visualViewport.addEventListener('resize',f);visualViewport.addEventListener('scroll',f)}
function vMenu(){if(UI.kit13)return vDK();if(UI.ask){const t={stop:['Spiel beenden?','Der aktuelle Stand zählt dann für die Gesamtwertung.'],hub:['Spiel abbrechen?','Dieses Spiel zählt dann nicht.'],raus:['Runde verlassen?',LOCAL?'Die Runde ist dann vorbei.':'Dafür musst du aus dem Raum. Mit dem Code kommst du wieder rein.'],dweg:['Draft löschen?','Dein Team ist dann weg. Danach kannst du die Schwierigkeit neu einstellen.'],dend:['Draft beenden?',dEnde()],lobby:['Neuen Abend starten?','Die Gesamtwertung wird gelöscht.'],leave:['Wirklich raus?',S?.zuf?S.ph==='game'&&!S.zr?'Das Spiel zählt dann als 0:3 verloren.':'Dein Ergebnis ist schon gewertet.':S?.solo?(S.g.m==='l'?!S.g.li.of?'Das Spiel ist noch nicht angepfiffen und wartet auf dich.':S.g.ph==='erg'?'Das Ergebnis zählt.':S.g.li.rel?'Das Spiel läuft schon. Gehst du jetzt, ist die Relegation verloren.':'Das Spiel läuft schon. Gehst du jetzt, zählt es als 0:3.':S.g.m==='b'?'Dieser Angriff auf den Boss ist dann verbraucht und macht keinen Schaden.':'Den Draft kannst du später fortsetzen.'):LOCAL?'Die Runde ist dann vorbei.':'Die anderen spielen ohne dich weiter. Mit dem Code kommst du wieder rein.']}[UI.ask];
   return `<div class="ov"><div class="panel"><h2>${t[0]}</h2><p>${t[1]}</p><div class="two"><button class="btn gold" data-u="yes">Ja</button><button class="btn dark" data-u="no">Nein</button></div></div></div>`}
  if(!UI.menu)return '';const g=S?.g&&G[S.g.k];
  return `<div class="ov" data-u="close"><div class="panel" data-stop>${S&&!LOCAL&&!S.zuf?`<p class="hint">Raumcode <b class="cd">${esc(S.code)}</b></p>${vNet()}<button class="btn line wide" data-u="inv">Freunde einladen</button>`:''}${S&&!S.solo&&!S.zuf&&BOSS()?'<button class="btn gold wide" data-u="gm">Spiel auswählen</button>':''}<div class="two"><button class="btn dark" data-u="mus">Musik: ${Ton.mus?'an':'aus'}</button><button class="btn dark" data-u="snd">Effekte: ${snd.on?'an':'aus'}</button></div>${Mus.vMenu()}${UI.be||S?vBe():''}${S?'':'<button class="btn line wide" data-u="prof">Name und Trikot ändern</button>'}${vKonto()}${S||nurMini()?'':'<div class="two"><button class="btn line" data-u="umg">Auf anderes Gerät</button><button class="btn line" data-u="umh">Klub holen</button></div><div class="two"><button class="btn dark" data-u="sichern">Klub sichern</button><button class="btn dark" data-u="laden">Klub laden</button></div>'}${g?`<details><summary>Regeln: ${g.name}</summary><ol>${g.rules.map(r=>`<li>${r}</li>`).join('')}</ol></details>`:''}
  ${S&&!S.solo&&!S.zuf&&BOSS()&&S.ph==='game'?`<button class="btn dark wide" data-u="ask" data-v="stop">Spiel jetzt werten</button><button class="btn dark wide" data-u="ask" data-v="hub">Spiel abbrechen</button>`:''}${S?`<button class="btn dark wide" data-u="ask" data-v="leave">Runde verlassen</button>`:''}${RECHT}<details><summary>Quellen</summary><p>Karte: Natural Earth (gemeinfrei). Flaggen: flag-icons (MIT). Ruhe- und Elfmeterwerte: „FC 26 (FIFA 26) Player Data“ von rovnez (CC BY 4.0), umgerechnet. Stadiontöne: Quistard und jjhouse4 (CC BY 3.0, geschnitten), benfree, _vk und newagesoup (CC0), alle über Freesound und FSD50K. Musik: ${LIEDER.map(l=>`${esc(l[2])}, „${esc(l[1])}“ (${l[3]})`).join('; ')}. Lizenzen: creativecommons.org/licenses/by/3.0, creativecommons.org/licenses/by/4.0 und creativecommons.org/publicdomain/zero/1.0. Die Lieder stammen aus dem Free Music Archive, hier leiser abgemischt und verkleinert. ${Object.keys(PHOTO).length?'Fotos: Wikimedia Commons, verkleinert, Nachweise siehe unten.':''} Marktwerte, Startpreise und Spielerstärken sind Spielwerte, keine amtlichen Zahlen.</p></details><details><summary>Fotonachweise</summary>${CREDITS}</details>${UI.cd?`<form data-f="code" class="jn cdf"><input id="kc" maxlength="24" placeholder="Code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn line" ${UI.cdw?'disabled':''}>${UI.cdw?'Prüfe …':'Einlösen'}</button></form>${UI.cde?`<p class="err">${UI.cdm?UI.cdm:UI.cd2?'Diesen Code hast du schon eingelöst.':'Dieser Code passt nicht.'}</p>`:''}`:''}<button class="btn ${S&&BOSS()?'dark':'gold'} wide" data-u="close">Schließen</button>${UI.cd||nurMini()?'':'<button class="link cdl" data-u="cd">Code einlösen</button>'}</div></div>`}

function render(){if(!S)UI.vor=false;else if(UI.vor){const z=S.ph+(S.g?.k||'');if(UI.vph!==z){if((S.ph==='intro'||S.ph==='game')&&ME>=0&&!UI.po){UI.vor=false;UI.home='start'}UI.vph=z}}
  const kl=!!(S&&!HOST&&!LOCAL&&UI.vor&&UI.home==='klub');if(kl!==!!UI.klx){UI.klx=kl;Net.set({kl:kl?1:null})}
  const R=S&&!UI.vor;document.documentElement.classList.toggle('km',R?!!S.solo||!!S.zuf||S.ph==='game'&&KMS.includes(S.g?.k)||S.ph==='end'&&!!S.res?.koop:UI.home==='klub');
  if(S&&Suche.an)Suche.stop();zufStand();statOnline();zaehlRunde();chatSync();const ml=CH.log.at(-1)?.[0];
  let h='',r='';
  if(!R){h=UI.home==='klub'?vKlub():UI.home==='local'?vLocal():UI.home==='back'?`<section class="home"><div class="panel me"><h2>Zurück in deine Runde …</h2><button class="btn dark wide" data-u="quit">Abbrechen</button></div></section>`:UI.home==='wait'?`<section class="home"><div class="panel me"><h2>${zuC(UI.code)?'Gegner gefunden':`Raum ${esc(UI.code)}`}</h2><p class="hint">${UI.err?esc(UI.err):zuC(UI.code)?'Verbinde …':'Suche den Gastgeber …'}</p><button class="btn dark wide" data-u="home">Zurück</button></div></section>`:S?vRunde():vHome()}
  else{h={lobby:vLobby,hub:vHub,intro:vIntro,game:vGame,end:vEnd}[S.ph]();if(S.ph==='game')r=G[S.g.k].right(S.g)}
  const t=!R?'Flutlicht':S?.solo?(S.g.mo?MODI[S.g.mo].n:{d:'Draft',l:'Liga',t:'Dream-Team',b:'Boss'}[S.g.m]):S?.g?G[S.g.k].name:'Flutlicht';
  document.body.className=(R?S.ph:'start')+(R&&S.zuf?' zuf':'')+(R&&S.g?' k-'+S.g.k:'');
  morph($('#app'),`<header class="top ${S&&!LOCAL?'ch':''}" data-k="top"><div class="l">${R&&S.solo?`<button class="mbtn hmb zub" data-u="zur" aria-label="Zurück">${svg('back')}</button>`:''}${R?`<button class="mbtn hmb" data-u="main" aria-label="Startseite">${HOME}</button>`:LOGO}<b>${t}</b></div><div class="r">${r?`<span class="inf">${r}</span>`:''}${S&&!LOCAL&&!S.zuf&&S.ph!=='game'?`<button class="mbtn shb" data-u="inv" aria-label="Freunde einladen">${SHARE}</button>`:''}${S&&!LOCAL?`<button class="mbtn chb" data-u="chat" aria-label="Chat${CH.un?`, ${CH.un} neu`:''}">${CHI}${CH.un?`<em>${CH.un>9?'9+':CH.un}</em>`:''}</button>`:''}${!S&&UI.home!=='klub'&&(UI.be||UI.pre)?`<button class="mbtn pfb" data-u="prof" aria-label="Dein Profil">${jersey(tc(store_me),'',store_me.pat)}</button>`:''}<button class="mbtn" data-u="menu" aria-label="Menü"><i></i><i></i><i></i></button></div></header>
   ${S&&!HOST&&(UI.lost||ME<0)?`<p class="warn" data-k="warn">${UI.lost?'Verbindung unterbrochen. Gleich geht es weiter …':'Du schaust zu. Mitspielen geht ab der nächsten freien Runde.'}</p>`:''}
   ${R&&S&&!LOCAL&&!S.zuf&&!S.solo&&ME>0&&S.ph!=='game'&&!S.pl[0].on&&!weg0()?`<p class="warn" data-k="gkw">${hn(0)} ist kurz weg und bleibt Gastgeber. Nach fünf Minuten übernimmt jemand anders.</p>`:''}
   ${R?vZufWeg():vSuPille()}<main data-k="m${R?S.ph+(S.g?.k||''):UI.home+(UI.home==='klub'?UI.kt||'':'')}">${h}</main><div data-k="kgo">${vKGross()}</div><div data-k="ov">${vKontoW()||vUmzug()||vProf()||vInvite()||vGames()||vMenu()||vPage()}</div><div data-k="cho">${vChat()}</div>`);
  if(UI.chat){if(UI.cl!==ml){UI.cl=ml;const m=$('#msgs');if(m)m.scrollTop=m.scrollHeight}return}UI.cl=null;
  const a=$('.auto');if(a&&UI.foc!==a.id){UI.foc=a.id;a.value='';a.focus({preventScroll:innerWidth>700})}else if(!a)UI.foc=null;
}

// ---- Einladen ----
const PAGE='https://claude.ai/artifact/ABsSMjG5XMQDkBGM5j6WPx';
const inviteLink=()=>(Net.mode==='claude'?PAGE:location.href.split('#')[0])+'#raum-'+S.code.toLowerCase();
const inviteText=()=>`Fußballabend bei Flutlicht! Raumcode ${S.code}: ${inviteLink()}`;
const SHARE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L7.500 7.500M12 3l4.500 4.500M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let shareCtl=null;
async function initShare(){if(!window.claude?.use)return;try{const ui=await claude.use('ui');if(!ui)return;shareCtl=await ui.share({change(x){UI.sh=x;render()}})}catch(e){console.warn('Teilen',e)}}
function vInvite(){if(!UI.inv||!S||LOCAL)return '';const cl=Net.mode==='claude',own=UI.sh&&UI.sh.action==='share'&&!UI.sh.disabled;
  return `<div class="ov" data-u="invx"><div class="panel inv" data-stop><h2>Freunde einladen</h2>
  ${cl?`<div class="st"><i>1</i><div><b>Freunde freigeben</b><p>${own?'Lade jeden mit der E-Mail seines Claude-Kontos ein. Ein öffentlicher Link allein reicht für den Raum nicht.':'Das macht der Besitzer der Seite über „Teilen“ auf claude.ai.'}</p>${own?'<button class="btn gold wide" data-u="share">Freigabe öffnen</button>':''}</div></div>`:''}
  <div class="st">${cl?'<i>2</i>':''}<div><b>Link schicken</b><p>Komm danach gleich hierher zurück: Dein Freund kommt erst rein, wenn das Spiel bei dir oder einem anderen Mitspieler offen ist. Der Raumcode <b class="cd">${esc(S.code)}</b> steckt schon im Link.</p>
   <input id="il" readonly aria-label="Einladungslink" value="${esc(inviteLink())}">
   <div class="two"><button class="btn ${cl&&own?'line':'gold'}" data-u="copy">${UI.copied===1?'Kopiert':UI.copied===2?'Link markiert':'Kopieren'}</button><a class="btn line" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(inviteText())}">WhatsApp</a></div></div></div>
  <button class="btn dark wide" data-u="invx">Schließen</button></div></div>`}

// Leitungen im Menü anzeigen, damit man bei Problemen sieht, woran es liegt
const vNet=()=>{if(!S||LOCAL||Net.mode!=='relay')return '';const x=Net.stat();return `<p class="hint">Verbindung: ${x.s} von ${x.of} Servern, direkt ${x.d?'ja':'nein'}</p>`};

// ---- Im Raum bleiben ----
const hashCode=()=>(/^#raum-([a-z]{4}|[a-z]{12})$/i.exec(location.hash)||[])[1]?.toUpperCase()||'';
const setHash=c=>{const h=c?'#raum-'+c.toLowerCase():'#start';if(location.hash!==h&&(c||hashCode()))try{location.replace(h)}catch{}};
// Merkt sich, wo dieses Gerät gerade ist: im Tab und zusätzlich im Browser, falls der Tab-Speicher weg ist
function here(role,code){store.sset('here',role?role+code:'');store.set('here',role?{r:role,c:code,id:MYID,t:Date.now()}:null);setHash(role&&role!=='L'?code:'')}
// Nur ein Tab darf eine Kennung benutzen, sonst gäbe es zwei Gastgeber
function claim(id){return new Promise(ok=>{if(!navigator.locks)return ok(true);const a=new AbortController(),t=setTimeout(()=>a.abort(),1500);
  navigator.locks.request('flutlicht-'+id,{signal:a.signal},()=>{clearTimeout(t);ok(true);return new Promise(()=>{})}).catch(e=>ok(e?.name!=='AbortError'))})}
addEventListener('hashchange',()=>{const c=hashCode();if(c&&!S&&UI.net==='ok'&&UI.home!=='wait'&&UI.home!=='back')store_me.n?joinRoom(c):(UI.pre=c,render())});
setInterval(()=>{const h=store.get('here');if(S&&h&&h.id===MYID)store.set('here',{...h,t:Date.now()})},20000);

// ---- Eingaben ----
if(store_me.pat>=DK&&!spMine(store_me.pat))store_me.pat=0;
const saveMe=()=>store.set('me',store_me);
function begin(code){UHR=null;for(const k in T0)delete T0[k];HOST=true;S=newState(code);S.md=UI.md;S.mi=nurMini()?1:0;S.ts=UI.ts;S.tm=UI.tm;sq={};UI.err=''}
async function openRoom(){if(UI.busy)return;if(!store_me.n.trim()){UI.err='Gib zuerst deinen Namen ein.';return render()}
  UI.busy=true;UI.err='';render();const c=[0,0,0,0].map(()=>'ABCDEFGHKLMNPRSTUVWXYZ'[rnd(22)]).join('');
  try{begin(c);LOCAL=false;ME=0;S.pl=[{id:MYID,n:store_me.n.trim(),num:meNr()||1,pat:store_me.pat,c:store_me.c||0,on:1}];S.tot=[0];HT=Date.now();secretClear();await Net.join(c,true,pub(),onPeers)}
  catch(e){console.warn(e);S=null;HOST=false;UI.err='Keine Verbindung zum Server. Prüf dein Internet und versuch es noch einmal.'}UI.busy=false;if(S){UI.pre='';here('H',c);commit()}else render()}
let jt;async function joinRoom(c){c=String(c).toUpperCase().trim();const zu=zuC(c);if(!zu&&!store_me.n.trim()){UI.err='Gib zuerst deinen Namen ein.';return render()}if(!zu&&!/^[A-Z]{4}$/.test(c)){UI.err='Der Code hat vier Buchstaben.';return render()}
  UI.busy=true;UI.err='';UI.code=c;UI.home='wait';render();HOST=LOCAL=false;S=null;HD=null;UI.ht=0;
  clearTimeout(jt);jt=setTimeout(()=>{if(!S){if(zu)return zufNix();UI.err='Noch kein Gastgeber im Raum. Ich suche weiter, du kommst automatisch rein. Der Gastgeber muss das Spiel offen auf dem Bildschirm haben. Stimmt der Code?';render()}},zu?16000:9000);
  try{await Net.join(c,false,{v:window.V,id:MYID,n:zu?zn():store_me.n.trim(),num:zu?store_me.num:meNr(),pat:store_me.pat,dk:zu?undefined:dkp(),c:store_me.c||0},onPeers);here('G',c);UI.pre=''}catch(e){console.warn(e);UI.home='start';UI.err='Keine Verbindung zum Server. Prüf dein Internet und versuch es noch einmal.'}
  UI.busy=false;render()}
function leave(){clearTimeout(jt);const zu=S?.zuf||zuC(UI.code)&&!S;if(S?.zuf&&K.zof?.c===S.code)zufAb();if(S?.solo){const g=S.g;if(g.m==='l'&&g.li.of){if(g.ph==='erg'){ligaZu();g.li.rel?ligaRel(g.win):ligaSpiel(g.er2)}else ligaAb(g)}zumKlub(S.g.m==='l'?'liga':S.g.m==='b'?'boss':S.g.m==='t'?'team':'draft');if(UI.zst)UI.home='start';UI.zst=0;return render()}UI.vor=false;if(HOST)store.set('host',null);HD=null;UI.ht=0;Net.leave();S=null;HOST=LOCAL=false;ME=-1;UI.home='start';UI.err='';UI.old=null;UI.pre='';UI.inv=false;UI.code='';UI.chat=false;if(zu){UI.home='klub';UI.kt='online'}here('');render()}
async function resume(){const o=UI.old;UI.old=null;if(!o)return;HOST=true;LOCAL=o.LOCAL;S=o.S;sq=o.sq||{};ME=LOCAL?0:Math.max(0,S.pl.findIndex(x=>x.id===(o.id||MYID)));secretClear();if(o.x)for(const k in secret)secret[k]=o.x[k]||{};else if(S.g?.in)S.g.in={};HT=o.HT?o.HT+1:Date.now();if(!LOCAL)hold=Date.now()+2e4;UI.home='start';
  if(!LOCAL){S.pl[ME].id=MYID;try{await Net.join(S.code,ME===0,pub(),onPeers);hold=S.pl.length>1?Date.now()+1500:0}catch(e){console.warn(e);S=null;HOST=false;hold=0;UI.old=o;UI.err='Fortsetzen hat nicht geklappt. Versuch es gleich noch einmal.';return render()}}if(HOST){here(LOCAL?'L':'H',S.code);commit()}}
function secretClear(){for(const k in secret)secret[k]={}}

// Trikot, Name, Nummer ändern: vor dem Raum nur hier, danach für alle
function look(x,i=S&&LOCAL&&UI.pg==='kit'?clamp(UI.ki||0,0,PL()-1):ME){
  if(!S||!LOCAL){Object.assign(store_me,x);if(x.num)store_me.nu=1;saveMe()}if(!S)return;send('look',[x.c??null,x.pat??null,x.num??null,x.n??null,x.pat>=DK?spMine(x.pat):null],i);
  if(LOCAL){UI.loc=S.pl.map(q=>({n:q.n,num:q.num,pat:q.pat,c:q.c}));store.set('loc',UI.loc)}else if(!HOST)Net.set({n:store_me.n,num:meNr(),pat:store_me.pat,dk:dkp(),c:store_me.c||0})}
const dkp=()=>!S?.zuf&&store_me.pat>=DK?spMine(store_me.pat):undefined;
const U={
  cd(){UI.cd=true;setTimeout(()=>$('#kc')?.focus(),60)},dkx(){UI.kit13=false},
  solve(){if(LOCAL){const k=solveKey(S.g);if(UI.sv!==k){UI.sv=k;return}UI.sv=null}send('solve',null)},
  // Draft: freien Platz öffnen, Spieler auswählen oder zwei tauschen
  ds(k,b){const g=S.g,i=+b.dataset.n,p=LOCAL?i:undefined,d=UI.ds;if(d===k){UI.ds=null;return}if(d!=null&&g.sq[i][d]){UI.ds=null;send('sw',[d,k],p);return}if(!g.sq[i][k]){UI.ds=null;send('open',k,p);return}UI.ds=k;snd.pop();
    // Das Feld über die aufklappende Liste rücken, damit jeder leuchtende Platz antippbar bleibt
    setTimeout(()=>{const f=$('.pitch.bp'),l=$('.swl'),t=$('.bdt');if(!f||!l||!t)return;const r=f.getBoundingClientRect();if(l.getBoundingClientRect().left>=r.right)return;const top=t.getBoundingClientRect().bottom+14,lim=innerHeight-l.offsetHeight-8;
     // Passt nicht das ganze Feld, zählt der unterste passende Platz
     const low=Math.max(...[...f.querySelectorAll('.sl.cn')].map(e=>e.getBoundingClientRect().bottom),0);let dy=r.bottom>lim||r.top<top?r.top-top:0;if(low-dy>lim)dy=low-lim;if(dy)scrollBy({top:dy,behavior:'smooth'})},30)},
  pat(v){look({pat:v})},col(v){look({c:v})},md(v){UI.md=v;store.set('md',v)},ts(v){UI.ts=v;store.set('ts',v)},tm(v){UI.tm=v;store.set('tm',v)},
  loccol(v){const p=UI.loc[v],u=UI.loc.map(x=>x.c);for(let k=1;k<=COL.length;k++){const c=(p.c+k)%COL.length;if(!u.includes(c)){p.c=c;break}}},open(){openRoom()},home(){if(UI.home==='wait'){leave();return}UI.home='start';UI.err=''},local(){UI.home='local'},resume(){resume()},prof(){UI.pf=1;UI.menu=false},pfx(){UI.pf=0},prex(){UI.pre='';UI.err='';history.replaceState(null,'',location.pathname)},
  be(v){const erst=!UI.be;UI.be=v;store.set('be',v);if(S){if(HOST&&!S.solo&&!S.zuf){S.mi=v==='mini'?1:0;commit()}return}UI.want='';UI.home=v==='voll'&&(erst||UI.home==='klub')?'klub':'start';if(erst)scrollTo(0,0)},
  locadd(){const k=UI.loc.length,u=UI.loc.map(x=>x.c);UI.loc.push({n:'',num:[9,10,7,11,8,6,4,1][k],pat:k%5,c:range(COL.length).find(c=>!u.includes(c))})},locdel(v){UI.loc.splice(v,1);UI.loc.forEach((p,i)=>{const e=$('#ln'+i);if(e)e.value=p.n})},
  locgo(){scrollTo(0,0);store.set('loc',UI.loc);begin('');LOCAL=true;ME=0;S.pl=UI.loc.map((p,i)=>({id:'l'+i,n:p.n.trim()||'Spieler '+(i+1),num:p.num,pat:p.pat,c:p.c,on:1}));S.tot=S.pl.map(()=>0);newTeams();UI.pg=S.tn&&S.tm==='self'?'teams':'';S.ph='hub';here('L','');if(fits(UI.want)){const k=UI.want;UI.want='';act(0,'pick',k)}else commit()},
  want(v){UI.want=UI.want===v?'':v;if(UI.want&&innerWidth<=760)scrollTo({top:0,behavior:'smooth'})},gm(){UI.gm=true;UI.menu=false},gmx(){UI.gm=false},go(k){UI.gm=false;UI.want='';send('pick',k)},
  inv(){UI.inv=true;UI.menu=false;UI.copied=0},invx(){UI.inv=false},quit(){UI.stop=true;UI.home='start';here('')},share(){shareCtl?.set({open:true}).catch(e=>console.warn('Teilen',e))},
  copy(){const t=inviteText(),i=$('#il');const fb=()=>{i.focus();i.select();let ok=false;try{ok=document.execCommand('copy')}catch{}UI.copied=ok?1:2;render()};if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>{UI.copied=1;render()},fb);else fb()},
  // Haus oben links: immer zur Startseite. Eine Runde mit Freunden läuft dabei weiter
  // Zurück aus Draft, Liga und Boss: dahin, wo man das Spiel gestartet hat
  zur(){U.main('zur')},
  main(v){UI.pg='';if(S.zuf){if(S.ph==='game'&&!S.zr)UI.ask='leave';else leave();return}if(S.solo){UI.zst=v==='zur'?0:1;if('lb'.includes(S.g.m)&&S.g.ph!=='ende')UI.ask='leave';else leave();return}UI.vor=true;UI.vph=S.ph+(S.g?.k||'');UI.home='start';UI.gm=false;scrollTo(0,0)},
  rein(){UI.vor=false;UI.home='start';scrollTo(0,0)},mspiel(){UI.vor=false;UI.home='start';if(BOSS()&&S.ph!=='lobby'&&S.ph!=='hub')UI.gm=true;scrollTo(0,0)},pg(v){UI.pg=v},pgx(){UI.pg=''},ki(v){UI.ki=v},quitg(){UI.pg='';send('hub')},
  chat(){UI.chat=!UI.chat;CH.un=0},emo(v){UI.chat=false;send('chat',v)},
  menu(){UI.menu=!UI.menu;if(UI.menu)KU.kovor()},close(){UI.menu=false},mus(){Ton.mus=!Ton.mus;store.set('mus',Ton.mus);Mus.takt(1)},mnext(){if(!Ton.mus)return;Mus.weiter()},mplay(v){Mus.nimm(v)},mweg(v){Mus.weg(v)},snd(){snd.on=!snd.on;store.set('snd',snd.on);snd.ok()},ask(v){UI.ask=v;UI.menu=false;UI.zst=0},no(){UI.ask=null;UI.zst=0;UI.dann=null},
  yes(){const a=UI.ask,d=UI.dann;UI.ask=null;UI.dann=null;if(a==='dweg'||a==='dend'){dWeg(a==='dend');return}if(a==='raus'){leave();U[d[0]](d[1]);return}a==='leave'?leave():a==='lobby'&&LOCAL?(S.tot=S.pl.map(()=>0),S.hist=[],commit()):send(a,null)},
  ready(v){UI.ready=v;UI.pin=null},sel(v){UI.sel=UI.sel===v?null:v;snd.tick()},pin(v,b){send('pin',UI.pin,+b.dataset.p)},zin(){GeoMap.zoom(1.8)},zout(){GeoMap.zoom(1/1.8)}};
// Eigene Spiele aus dem Klub brauchen das Gerät für sich: aus einer laufenden Runde erst nach Rückfrage
for(const k of ['kneu','kweiter','tedit','lsp','zuf']){const f=KU[k];KU[k]=v=>{if(S&&!S.solo){UI.ask='raus';UI.dann=[k,v]}else f(v)}}
Object.assign(U,KU);
// Ein Fenster schließt nur, wenn der Klick auch daneben angefangen hat, nicht beim Ziehen der Bildlaufleiste
let ab=null;document.addEventListener('pointerdown',e=>{const q=e.target;ab=q.classList?.contains('ov')&&e.clientX>q.clientWidth&&q.scrollHeight>q.clientHeight?null:q},true);
document.addEventListener('click',e=>{if(e.target.closest('a[href]'))return;const b=e.target.closest('button,[data-u]'),kc=(!b||b.classList.contains('ov')&&e.target.closest('[data-stop]'))&&e.target.closest('.ka[data-c]');
 // Jede Karte, die nicht selbst ein Knopf ist, zeigt beim Antippen ihre Werte
 if(kc&&!kc.closest('.kgo')){UI.kg=+kc.dataset.c;UI.kk=null;return render()}
 if(!b||b.disabled)return;if(b.classList.contains('ov')&&(e.target!==b||ab!==b))return;
  if(b.dataset.u){U[b.dataset.u](b.dataset.v!=null?tryJ(b.dataset.v):null,b);return render()}
  if(b.dataset.a){const p=b.dataset.p!=null?+b.dataset.p:undefined,a=b.dataset.a;if(a==='buzz')return buzz(p);if(a==='put')UI.sel=null;if(a==='pick')UI.want='';send(a,tryJ(b.dataset.v),p)}});
const tryJ=v=>{try{return JSON.parse(v)}catch{return v}};
function buzz(p){const g=S?.g;if(!g?.b?.o||g.b.w>=0)return;const b=$('.buzz');b?.classList.add('hit');setTimeout(()=>b?.classList.remove('hit'),300);navigator.vibrate?.(30);send('buzz',Math.round(el(g.t)),p)}
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,i=f.querySelector('input'),v=i.value.trim();if(!v)return i.focus();
  if(f.dataset.f==='join')return joinRoom(v);if(f.dataset.f==='umz')return umHolen(v);if(f.dataset.f==='code'){UI.cdm='';if(gsH(v)){if(UI.cdw)return;UI.cdw=1;UI.cde=false;gsEin(v).then(m=>{UI.cdw=0;if(m){UI.cde=true;UI.cdm=m}else{UI.cd=false;UI.menu=false}render()});return render()}if(!unlock(v))UI.cde=true;return render()}const p=+f.dataset.p,t=f.dataset.f;i.value='';send(t,t==='try'?[UI.sel,v]:v,p)});
document.addEventListener('input',e=>{const i=e.target,k=i.dataset.i;if(!k)return;if(k==='ks'||k==='kl'){UI[k]=i.value;UI.km=0;render();return}if(k==='vn'){K.vn=i.value.slice(0,18);saveK();render();return}if(k==='tn'){K.t[+i.dataset.n].n=i.value.trim().slice(0,18)||'Team '+(+i.dataset.n+1);saveK();return}if(k==='kn'||k==='kz'){const v=i.value.trim();if(v)look(k==='kn'?{n:v}:{num:clamp(parseInt(v)||1,1,99)},+i.dataset.n);return}if(k==='loc'){UI.loc[+i.dataset.n].n=i.value;return}if(k==='num'){store_me.num=clamp(parseInt(i.value)||1,1,99);store_me.nu=1}else store_me.n=i.value;UI.err='';saveMe();render()});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!/INPUT|BUTTON/.test(document.activeElement?.tagName)&&!LOCAL&&S?.g?.b?.o){e.preventDefault();buzz()}if(e.key==='Escape'){UI.vk=0;UI.pg='';UI.chat=false;UI.gm=false;UI.inv=false;UI.menu=false;UI.ask=null;render()}});

// ---- Zeichentakt für Uhren, Leinwände, Glücksrad ----
let ls='';
function loop(){requestAnimationFrame(loop);
  const cl=s=>{const [i,a,r,d]=s.split('|').map(Number);return{i,a,r,d}};
  document.querySelectorAll('[data-bar]').forEach(b=>{const c=cl(b.dataset.bar);b.firstChild.style.transform=`scaleX(${left(c)/c.d})`;b.classList.toggle('low',left(c)<5000)});
  document.querySelectorAll('[data-secs]').forEach(b=>{const c=cl(b.dataset.secs),n=Math.ceil(left(c)/1000);if(b.textContent!==String(n))b.textContent=n;b.classList.toggle('low',n<=5);const k=c.i+'.'+n;if(n<=3&&n>0&&c.r&&ls!==k){ls=k;snd.tick()}});
  if(S?.ph==='game'&&S.g)G[S.g.k].frame?.(S.g);
  if(S?.wh){const w=$('#wheel');if(w){const t=clamp(el(S.wh.c)/3600,0,1),e=1-Math.pow(1-t,3.2),O=spiele(),z=-(O.indexOf(S.wh.k)*360/O.length),r=(1800+z)*e;w.style.transform=`rotate(${r}deg)`;const s=Math.floor(r/(360/O.length));if(UI.ws!==s&&t<1){UI.ws=s;snd.tick()}}}
}
window.netFail=c=>{console.warn('Raum',c);UI.lost=true;render()};
(async()=>{
  {const t=/^#trikot-([a-z0-9-]+)$/i.exec(location.hash);if(t){unlock(t[1]);history.replaceState(null,'',location.pathname+'#start')}}
  const o=store.get('host'),hc=hashCode();if(o&&Date.now()-o.t<6*36e5&&o.S?.pl?.length){if(['kader','draft'].includes(o.S.g?.k)&&o.S.ph==='game'&&o.S.g.v!==5)Object.assign(o.S,{ph:'hub',g:null,un:null});UI.old=o}
  // Wo war dieses Gerät zuletzt? Tab-Speicher zuerst, sonst der Browser-Speicher
  let was=store.sget('here'),h=store.get('here');
  // Mit #neu am Ende des Links geht es immer zur Startseite, nie zurück in einen Raum
  if(location.hash==='#neu'){was='';h=null;store.sset('here','');store.set('here',null);history.replaceState(null,'',location.pathname)}
  if(!was&&h&&(hc===h.c&&hc||Date.now()-h.t<15*6e4)){was=h.r+h.c;if(await claim(h.id)){MYID=h.id;store.sset('id',MYID)}else{was='';claim(MYID)}}
  else if(!await claim(MYID)){was='';UI.old=null;MYID=Math.random().toString(36).slice(2,10);store.sset('id',MYID);store.sset('here','');claim(MYID)}
  let role=(was||'')[0],code=(was||'').slice(1);
  if(hc&&role!=='L'&&hc!==code){role='G';code=hc}               // Einladungslink geht vor
  if((role==='H'||role==='L')&&!(UI.old&&(role==='L'?UI.old.LOCAL:UI.old.S.code===code)))role='';
  if(role==='H'&&UI.old?.id&&UI.old.id!==MYID){role='G';UI.old=null}   // Stand eines anderen Tabs: als Gast zurück
  if(role==='G'&&!zuC(code)&&!store_me.n.trim()){UI.pre=code;role=''}
  if(role)UI.home='back';render();loop();GeoMap.load().then(loadAll);initShare();
  if(role==='L')return resume(),Net.init().then(x=>{UI.net=x?'ok':'no';render()},()=>{});
  let ok=false;try{ok=await Net.init()}catch(e){console.warn(e)}UI.net=ok?'ok':'no';
  if(UI.home==='back')UI.home='start';render();
  if(!ok||!role||UI.stop||S)return;
  role==='H'?resume():joinRoom(code)})();
if(/\.(netlify\.app|github\.io|pages\.dev)$/.test(location.hostname))document.documentElement.classList.add('hosted');
