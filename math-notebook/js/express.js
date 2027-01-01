/* =====================================================================
   SÉANCE EXPRESS : 3 minutes chrono
   - exercices variés de ton niveau : rappels des notions acquises (dus d'abord)
     + quelques exercices de la notion en cours ; le chrono s'arrête pendant les corrections
   - quand le temps est écoulé, on finit la question en cours
   - écran de fin animé : bonnes réponses (pastilles), série de jours 🔥,
     objectif du jour (5 bonnes réponses en express, cumulées sur la journée), record
   Accès : bouton « ⏱️ Séance express » de l'accueil (startExpress()).
   ===================================================================== */
(function(){
const DUR=180,GOALX=5;
const X=()=>window._METH;
const today=()=>new Date().toDateString();
/* mémoire de la séance express (dans la progression du profil) */
function EX(){const p=X().M();p.expr=p.expr||{best:0,n:0,day:'',ok:0};if(p.expr.day!==today()){p.expr.day=today();p.expr.ok=0;p.expr.sess=0;}return p.expr;}

/* un lot de k exercices : rappels (dus d'abord, puis au hasard) mélangés à la notion en cours */
function batch(k){const m=X(),p=m.M(),id=m.current(),last=(S&&S.xSeen)||[];
  const acq=Object.keys(p.acq||{}).filter(x=>NOT(x)&&NOT(x).n.seq&&x!==id&&!(m.noCol()&&m.isCol(x)));
  const due=m.dueReviews(k).filter(x=>acq.includes(x));
  const rest=acq.filter(x=>!due.includes(x)).sort(()=>Math.random()-.5).sort((a,b)=>last.includes(a)-last.includes(b));
  const intro=id&&p.intro&&p.intro[id];
  let nCur=!id?0:intro?Math.floor(k/2):0;
  const rv=[...due,...rest].slice(0,k-nCur);
  if(rv.length<k-nCur&&id)nCur=k-rv.length;
  const revs=rv.map(m.reviewItem),cur=nCur?m.soloBlock(id,nCur):[];
  const q=[];while(revs.length||cur.length){if(cur.length)q.push(cur.shift());if(revs.length)q.push(revs.shift());if(revs.length&&!cur.length)q.push(revs.shift());}
  q.forEach(x=>{x.label=x.label||'';});
  if(S){S.xSeen=(S.xSeen||[]).concat(q.map(x=>x.nid)).slice(-12);}
  return q;}

const mmss=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function drawClock(){if(!S||!S.express)return;const r=S.xRem/1000,c=$('combo'),b=$('lBar');
  if(b)b.style.width=(100-Math.max(0,r)/DUR*100)+'%';
  if(c)c.innerHTML=`<span class="xclk${r<=30?' hot':''}${S.xPause?' pz':''}">⏱️ ${S.timeUp?'Dernière !':mmss(r)}</span>`;}
const _bar=bar;bar=function(){_bar();if(S&&S.express)drawClock();};

window.startExpress=function(){
  const q=batch(12);if(!q.length){if(window.startLesson)startLesson();return;}
  const ex0=EX();checkDay();
  const before={streak:st.streak,doneToday:st.last===dayStr(new Date()),ok:ex0.ok,best:ex0.best};
  openSession({mode:'practice',title:'⏱️ Express',icon:'⏱️',color:'#ea580c',queue:q,onEnd:()=>finish(before)});
  S.express=true;S.adaptive=true;S.lean=true;S.lesson=null;S.remedied=new Proxy({},{get:()=>1});
  S.ids=[...new Set(q.map(x=>x.nid))];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));S.acqNow=[];
  S.xRem=DUR*1000;S.xRes=[];S.timeUp=false;
  S.onItem=(s,ok)=>{try{X().onItemL(s,ok);}catch(e){}
    if(!s.xc){s.xc=1;S.xRes.push(!!ok);}
    if(S.timeUp)S.queue.splice(1);else if(S.queue.length<4)S.queue.push(...batch(6));};
  let t0=Date.now();const me=S;
  clearInterval(window._spd);window._spd=setInterval(()=>{if(S!==me){clearInterval(window._spd);return;}
    const now=Date.now(),dt=now-t0;t0=now;const F=$F();
    S.xPause=document.hidden||(F.classList.contains('show')&&(F.classList.contains('good')||F.classList.contains('bad')));
    if(!S.xPause&&!S.timeUp){S.xRem-=dt;if(S.xRem<=0){S.xRem=0;S.timeUp=true;S.queue.splice(1);}}
    drawClock();},250);
  drawClock();};

/* ---------- écran de fin animé ---------- */
function finish(b){clearInterval(window._spd);
  const res=S.xRes.slice(),ok=res.filter(Boolean).length,n=res.length;
  const ex=EX();ex.n++;ex.sess=(ex.sess||0)+1;ex.ok+=ok;const rec=ok>b.best&&ok>0;if(rec)ex.best=ok;
  endScreen({bonus:0,perfect:false,noProf:true,confetti:false});   // compte la journée (série) et enregistre
  const s1=st.streak,up=s1>b.streak,goalNow=ex.ok>=GOALX,goalNew=goalNow&&b.ok<GOALX;
  const acq=(S&&S.acqNow)||[];
  const R=38,C=2*Math.PI*R,f0=Math.min(1,b.ok/GOALX),f1=Math.min(1,ex.ok/GOALX);
  const dots=res.map((v,i)=>`<i class="xd ${v?'ok':'ko'}" style="animation-delay:${.35+i*.12}s">${v?'✓':'✗'}</i>`).join('');
  $B().innerHTML=`<div class="xend">
    <div class="xbig">⏱️</div>
    <h2>3 minutes, c'est fait !</h2>
    <div class="xcard xsc"><div class="xnum"><b id="xok">0</b><span> bonne${ok>1?'s':''} réponse${ok>1?'s':''}</span></div>
      <div class="xsub">sur ${n} question${n>1?'s':''}</div><div class="xdots">${dots||'<span class="xsub">Aucune question terminée</span>'}</div>
      ${rec&&b.best>0?`<div class="xrec">🏅 Nouveau record ! (avant : ${b.best})</div>`:rec?`<div class="xsub" style="margin-top:6px">🏅 Ton premier record : ${ok} en 3 minutes</div>`:ex.best?`<div class="xsub" style="margin-top:6px">Ton record : ${ex.best} en 3 minutes</div>`:''}</div>
    <div class="xrow">
      <div class="xcard xst"><div class="xfl${up?' up':''}">🔥</div><div class="xnum"><b id="xsk">${up?b.streak:s1}</b></div><div class="xsub">jour${s1>1?'s':''} de suite</div>${up?'<div class="xplus">+1</div>':''}</div>
      <div class="xcard xgl${goalNow?' done':''}"><svg viewBox="0 0 100 100" width="92" height="92"><circle cx="50" cy="50" r="${R}" fill="none" stroke="#fde7d4" stroke-width="11"/>
        <circle id="xring" cx="50" cy="50" r="${R}" fill="none" stroke="${goalNow?'#16a34a':'#f97316'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-f0)}" transform="rotate(-90 50 50)"/>
        <text x="50" y="57" text-anchor="middle" font-size="22" font-weight="900" fill="#1f1b3a">${Math.min(ex.ok,GOALX)+'/'+GOALX}</text></svg>
        <div class="xsub">${goalNow?'<b>🎯 Objectif du jour atteint !</b>':`Objectif du jour : encore <b>${GOALX-ex.ok}</b> bonne${GOALX-ex.ok>1?'s':''} réponse${GOALX-ex.ok>1?'s':''}`}</div></div>
    </div>
    ${acq.length?`<p class="xsub">✅ Acquis : <b>${acq.map(x=>NOT(x).n.title).join(', ')}</b></p>`:''}
    ${up?`<p class="xmsg">Reviens demain pour passer à <b>${s1+1} jours</b> !</p>`:b.doneToday?`<p class="xmsg">Ta série du jour était déjà validée : reviens demain pour la prolonger.</p>`:''}
  </div>`;
  const F=$F();F.className='fb neutral show';F.innerHTML=`<button class="cta xagain">⏱️ Encore 3 minutes</button><button class="cta xquit">Terminer</button>`;
  F.querySelector('.xagain').onclick=()=>{closeSession();startExpress();};F.querySelector('.xquit').onclick=closeSession;
  $('combo').textContent='';$('lBar').style.width='100%';
  /* animations : compteur, série, anneau */
  const calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count=(el,a,z,d,delay)=>{if(!el)return;if(calm||a===z){el.textContent=z;return;}setTimeout(()=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/d);el.textContent=Math.round(a+(z-a)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);},delay);};
  count(document.getElementById('xok'),0,ok,Math.min(1400,300+ok*120),250);
  if(up)count(document.getElementById('xsk'),b.streak,s1,500,900+res.length*120);
  const ring=document.getElementById('xring');if(ring)setTimeout(()=>{ring.style.transition=calm?'none':'stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)';ring.style.strokeDashoffset=C*(1-f1);},calm?0:700);
  if(goalNew||(rec&&b.best>0))setTimeout(()=>{try{confetti();sound(true);}catch(e){}},calm?0:1500);
  save();}

/* ---------- accueil : bouton sous « Ma séance du jour » ---------- */
const _home=home;home=function(){_home();const go=$('go');if(!go)return;let x=$('xgo');
  if(!x){x=document.createElement('button');x.id='xgo';x.className='xgo';x.onclick=()=>startExpress();go.insertAdjacentElement('afterend',x);}
  let ex={ok:0};try{ex=EX();}catch(e){}
  x.innerHTML=`<span class="xi">⏱️</span><span class="xt"><b>Séance express</b><small>3 minutes chrono</small></span><span class="xgoal">${ex.ok>=GOALX?'✅ '+GOALX+'/'+GOALX:'🎯 '+ex.ok+'/'+GOALX}</span>`;};

const css=document.createElement('style');css.textContent=`
.xgo{display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:9px 14px;border:0;border-radius:16px;background:rgba(255,255,255,.2);box-shadow:inset 0 0 0 2px rgba(255,255,255,.55);color:#fff;font:inherit;text-align:left;cursor:pointer}
.xgo:active{transform:scale(.98)}.xgo .xi{font-size:24px}.xgo .xt{flex:1;display:flex;flex-direction:column;line-height:1.15}.xgo .xt b{font-size:17px;font-weight:900}.xgo .xt small{font-size:12.5px;font-weight:700;opacity:.9}
.xgo .xgoal{font-size:13px;font-weight:900;background:rgba(0,0,0,.18);border-radius:999px;padding:4px 9px;white-space:nowrap}
.xclk{display:inline-block;font-variant-numeric:tabular-nums;color:#ea580c;white-space:nowrap}.xclk.hot{color:#dc2626;animation:xpulse 1s ease-in-out infinite}.xclk.pz{opacity:.55;animation:none}
@keyframes xpulse{50%{transform:scale(1.12)}}
.xend{text-align:center;padding:6px 0 150px}.xend h2{font-size:27px;font-weight:900;margin:4px 0 12px}
.xbig{font-size:62px;line-height:1;animation:xdrop .7s cubic-bezier(.3,1.6,.5,1) both}
@keyframes xdrop{0%{transform:translateY(-40px) scale(.4) rotate(-25deg);opacity:0}100%{transform:none;opacity:1}}
.xcard{background:#fff;border-radius:20px;box-shadow:0 4px 16px rgba(30,27,75,.1);padding:14px 12px;animation:xup .5s ease both}
.xsc{animation-delay:.15s}.xst{animation-delay:.5s;position:relative}.xgl.done svg{filter:drop-shadow(0 0 6px rgba(22,163,74,.45))}.xgl{animation-delay:.65s}.xgl svg{display:block;margin:0 auto 4px}
@keyframes xup{0%{transform:translateY(18px);opacity:0}100%{transform:none;opacity:1}}
.xnum b{font-size:46px;font-weight:900;color:#ea580c;font-variant-numeric:tabular-nums}.xnum span{font-size:18px;font-weight:800}
.xsub{font-size:14.5px;color:#6b6785;font-weight:700}
.xdots{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:10px}
.xd{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:900;color:#fff;font-size:15px;animation:xpop .35s cubic-bezier(.3,1.7,.5,1) both}
.xd.ok{background:#16a34a}.xd.ko{background:#e11d48}
@keyframes xpop{0%{transform:scale(0)}100%{transform:scale(1)}}
.xrec{margin-top:10px;display:inline-block;background:#fef3c7;color:#92400e;font-weight:900;border-radius:999px;padding:5px 12px;animation:xpop .5s 1.3s both}
.xrow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.xfl{font-size:46px;line-height:1.1}.xfl.up{animation:xflame 1.2s ease-in-out 1s 2}
@keyframes xflame{0%,100%{transform:scale(1)}30%{transform:scale(1.35) rotate(-6deg)}60%{transform:scale(1.15) rotate(5deg)}}
.xst .xnum b{font-size:38px}
.xplus{position:absolute;top:10px;right:14px;background:#f97316;color:#fff;font-weight:900;border-radius:999px;padding:2px 8px;font-size:14px;animation:xpop .4s 1.1s both}
.xmsg{font-size:16px;font-weight:700;margin:14px 0 0}
.fb .cta.xagain{margin-bottom:8px;background:#ea580c;box-shadow:0 5px 0 #9a3412}.fb .cta.xquit{background:#fff;color:#1f1b3a;box-shadow:0 5px 0 #d6d3e1;border:2px solid #e4e1ee}
@media (prefers-reduced-motion: reduce){.xend *{animation:none!important}}
`;document.head.appendChild(css);

/* ---------- compteur des exercices ratés, actualisé en direct pendant toutes les séances ---------- */
function dBadge(){const t=document.querySelector('.ltop');if(!t||!S)return;let e=$('dcnt');
  if(!e){e=document.createElement('span');e.id='dcnt';e.className='dcnt';t.insertBefore(e,$('combo'));}
  let n=0;try{n=X().M().diff.length;}catch(x){}const prev=e.dataset.n===''||e.dataset.n==null?NaN:+e.dataset.n;e.dataset.n=n;
  e.style.display=n||(!isNaN(prev)&&prev>0)?'':'none';e.innerHTML=n?`🩹 ${n}`:'🩹 0 ✓';
  if(!isNaN(prev)&&n!==prev){e.classList.remove('down','up');void e.offsetWidth;e.classList.add(n<prev?'down':'up');
    const f=document.createElement('i');f.className='dfly '+(n<prev?'dn':'up');f.textContent=(n<prev?'−':'+')+Math.abs(prev-n);e.appendChild(f);setTimeout(()=>f.remove(),1200);}}
const _open=openSession;openSession=function(o){_open(o);const e=$('dcnt');if(e)e.dataset.n='';dBadge();};
const _ans=answered;answered=function(s,ok,gaveUp,info){const r=_ans(s,ok,gaveUp,info);try{dBadge();}catch(x){}return r;};
const css2=document.createElement('style');css2.textContent=`
.dcnt{position:relative;font-weight:900;font-size:15px;color:#b91c1c;background:#fee2e2;border-radius:999px;padding:3px 9px;margin-left:8px;white-space:nowrap;font-variant-numeric:tabular-nums}
.dcnt.down{animation:ddown .9s ease}.dcnt.up{animation:dup .6s ease}
@keyframes ddown{0%{background:#bbf7d0;color:#15803d;transform:scale(1.25)}100%{transform:none}}
@keyframes dup{0%,100%{transform:none}30%{transform:scale(1.2)}}
.dfly{position:absolute;right:calc(100% + 6px);top:50%;font-style:normal;font-weight:900;font-size:16px;white-space:nowrap;pointer-events:none;animation:dfly 1.2s ease-out forwards}
.dfly.dn{color:#16a34a}.dfly.up{color:#dc2626}
@keyframes dfly{0%{opacity:0;transform:translate(8px,-50%)}20%{opacity:1;transform:translate(0,-50%)}100%{opacity:0;transform:translate(-14px,-50%)}}
body:has(.lesson.open) .toast{top:calc(env(safe-area-inset-top) + 64px)}
@media (prefers-reduced-motion: reduce){.dcnt,.dfly{animation:none!important}}`;document.head.appendChild(css2);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!S)try{home();}catch(e){}});
})();
