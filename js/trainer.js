// ===== Trainer: im Draft Pflicht am Ende, im Klub gekauft auf dem Trainermarkt =====
// K.trn = Namen der eigenen Trainer. Einer reicht für alle Teams. Der erste ist gratis.
const TRPR={en:2400,es:2200,de:2000,it:1900,fr:1600,nl:1000,pt:1000},TRMARKT=8;
// Wer vor dem Trainermarkt schon einen im Team hatte, behält ihn
const meineTr=()=>K.trn||=[...new Set(K.t.map(t=>t.tr).filter(n=>trI(n)!=null))];
const trPreis=t=>Math.round((TRPR[t.lg]||1000)*(.85+hashS('tr'+t.n)%31/100)/50)*50,trWert=t=>Math.round(trPreis(t)*.75/50)*50;
const trFrei=()=>!meineTr().length&&!K.trf;
// Jeden Tag acht andere, für alle dieselben
const trMarkt=()=>fest('trainer'+heute(),()=>shuffle(range(TRAIN.length)).slice(0,TRMARKT));
const trZeile=(t,c)=>`${flag(t.nat)}<b>${esc(t.n)}</b><span>${LIGN[t.lg]}</span>${c==null?'':`<em class="${c?'g':''}">${c?'+'+c:'0'}</em>`}`;
function trChem(k){const t=K.t[K.at||0];return teamVoll(t)?G.cup.trC(teamG(t),0,TRAIN[k]):null}
function vMarkt(c=trChem){const m=meineTr(),fr=trFrei();return trMarkt().map(k=>{const t=TRAIN[k],da=m.includes(t.n),zu=!fr&&K.mu<trPreis(t);return `<button data-u="trkauf" data-v="${k}" data-k="tm${k}" class="${da?'da':zu?'zu':''}" ${da?'disabled':''}>${trZeile(t,c(k))}<i class="trp">${da?'Im Klub':fr?'Gratis':muz(trPreis(t))}</i></button>`}).join('')}
function vKTrainer(){const m=meineTr(),v=teamVoll(K.t[K.at||0]),at=K.t[K.at||0];
 return `<p class="hint">Ein Trainer bringt jedem aus seiner Liga oder seinem Land einen Chemiepunkt.${v?` Die Zahl zeigt, wie viel er ${esc(at.n)} bringt.`:''}</p>
 <div class="ldk"><div><h2>Trainermarkt</h2><p>${trFrei()?'Dein erster Trainer ist gratis':'Morgen kommen acht andere'}</p></div></div><div class="trl trm">${vMarkt()}</div>
 <div class="ldk"><div><h2>Deine Trainer</h2><p>${m.length?'Gelten für alle deine Teams':'Noch keiner im Klub'}</p></div></div>${m.length?`<div class="trl trm">${m.map(n=>{const k=trI(n),t=TRAIN[k];if(!t)return '';return `<div data-k="te${k}">${trZeile(t,trChem(k))}<button class="btn line" data-u="trverk" data-v="${k}">${UI.trv===k?'Sicher?':`Verkaufen ${muz(trWert(t))}`}</button></div>`}).join('')}</div>`:''}`}
Object.assign(KU,{
 trkauf(k){const t=TRAIN[k],m=meineTr();if(!t||m.includes(t.n)||!trMarkt().includes(k))return;const p=trFrei()?0:trPreis(t);if(K.mu<p){toastK(`Dir fehlen ${zt(p-K.mu)} Münzen`);return}
  K.trf=1;m.push(t.n);K.mu-=p;saveK();snd.muenz?.();toastK(`${t.n} ist jetzt in deinem Klub`);
  // Beim Aufstellen gekauft: gleich einsetzen
  if(S?.g?.ph==='edit')send('tr',k,0)},
 // Zweimal tippen, damit niemand aus Versehen verkauft
 trverk(k){if(UI.trv!==k){UI.trv=k;return}UI.trv=null;const t=TRAIN[k],m=meineTr(),i=m.indexOf(t.n);if(i<0)return;K.trf=1;m.splice(i,1);for(const x of K.t)if(x.tr===t.n)delete x.tr;plusMu(trWert(t));snd.muenz?.();toastK(`+${zt(trWert(t))} Münzen`)}});
