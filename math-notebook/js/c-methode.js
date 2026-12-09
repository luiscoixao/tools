/* =====================================================================
   MÉTHODE D'APPRENTISSAGE (décembre 2026)
   Fondée sur : enseignement explicite par petites étapes (Rosenshine), exemples résolus puis
   exercices guidés dont l'aide s'efface (charge cognitive, Sweller/Renkl), concret → image → abstrait
   (« manipuler, verbaliser, abstraire », rapport Villani-Torossian), pratique mélangée seulement sur
   des notions apprises (Rohrer), rappels espacés (Dunlosky et al. 2013), correction qui explique.

   Séance du jour (≈ 5 min) :
     1. UNE notion à apprendre, dans l'ordre du programme :
        - 1re fois : situation concrète + schéma + règle, exemple résolu pas à pas,
          exercice guidé (premières étapes faites), puis exercices seul ;
        - les fois suivantes : exercices seul (exemple résolu remontré si erreurs la fois d'avant).
        Notion acquise après 3 réussites d'affilée → la suivante s'ouvre.
     2. Jusqu'à 5 rappels mélangés sur les notions DÉJÀ acquises, à intervalles croissants
        (1, 3, 7, 21, 60 jours).
     3. Exercices ratés → « Mes difficultés » ; séance obligatoire toutes les 10 séances.
   ===================================================================== */
(function(){
const DAY=864e5,GAPS=[1,3,7,21,60];
const ORDER=()=>PARC.flatMap(s=>s.units.flatMap(realN)).filter(id=>NOT(id)&&NOT(id).n.seq);   // seulement les notions rédigées
function M(){const p=PP();p.acq=p.acq||{};p.stk=p.stk||{};p.pos=p.pos||{};p.intro=p.intro||{};p.sr=p.sr||{};p.err=p.err||{};p.diff=p.diff||[];p.nSess=p.nSess||0;return p;}
const acquired=id=>!!M().acq[id];
/* niveau en cours = le plus haut niveau déjà commencé ; les notions non validées des niveaux en dessous
   (trous laissés par l'ancienne méthode) ne ramènent PAS en arrière : elles passent en rappels. */
const LV=id=>PARC.findIndex(s=>s.units.some(u=>realN(u).includes(id)));
function frontier(){const p=M();let f=0;Object.keys(p.intro).concat(Object.keys(p.acq)).forEach(id=>{if(NOT(id)&&NOT(id).n.seq){const l=LV(id);if(l>f)f=l;}});return f;}
function fillGaps(){const p=M(),f=frontier(),now=Date.now();ORDER().forEach(id=>{if(!p.acq[id]&&LV(id)<f){p.acq[id]=1;p.sr[id]={l:0,d:now};}});}
function current(){fillGaps();const f=frontier();return ORDER().find(id=>!acquired(id)&&LV(id)>=f);}
function nextOf(id){const o=ORDER(),i=o.indexOf(id);return o.slice(i+1).find(x=>!acquired(x));}
function dueReviews(n){const p=M(),now=Date.now();
  Object.keys(p.acq).forEach(id=>{if(!p.sr[id])p.sr[id]={l:0,d:now};});
  return Object.keys(p.acq).filter(id=>NOT(id)&&p.sr[id]&&p.sr[id].d<=now).sort((a,b)=>p.sr[a].d-p.sr[b].d).slice(0,n);}

/* ---------- briques de séance ---------- */
const stepTxt=st=>`<b>${st[0]}</b> : ${st[1]}`;
function firstWithSteps(id,from){const L=NOT(id).n.seq.length;for(let k=0;k<L;k++){const i=(from+k)%L;const it=seqItem(id,i);if(it.steps&&it.steps.length>=2)return i;}return from%L;}
function introCard(id){const n=NOT(id).n,I=window.INTRO&&INTRO[id];
  const lines=[];
  if(I){lines.push(`<div class="sit">${I.sit}</div>${I.fig?`<div class="lfig">${I.fig}</div>`:''}`);if(I.say)lines.push(`<div class="say">💬 ${I.say}</div>`);}
  else lines.push(`<div class="sit">${n.hook||''}</div>`);
  lines.push(`<div class="rcard" style="--k:#7c3aed"><div class="rc-t">💡 À retenir</div><div class="rc-b">${n.rule||''}</div></div>`);
  return {kind:'ex',label:'Nouvelle notion · '+n.title,title:I&&I.t?I.t:n.title,lines,nid:id};}
function workedEx(id,i){const it=seqItem(id,i);const good=String(it.a[0]);
  return {kind:'ex',label:'Exemple résolu',title:it.q,lines:[...(it.steps||[]).map(stepTxt),`<b>Réponse :</b> ${/^\$|^</.test(good)?good:'$'+good+'$'}`],nid:id};}
function guided(id,i,label){const it=seqItem(id,i);const st=it.steps||[];
  if(st.length>=2){const given=st.slice(0,st.length-1);it.q=it.q+`<div class="given"><div class="gv-h">✍️ Le début est fait, termine :</div>${given.map(s=>`<div>${stepTxt(s)}</div>`).join('')}</div>`;}
  it.guided=true;return {kind:'item',nid:id,label,it};}
function solo(id,i,label){return {kind:'item',nid:id,label,it:seqItem(id,i)};}
function reviewItem(id){const lvn=PARC[LV(id)]?PARC[LV(id)].t:'';const n=NOT(id).n;const L=n.seq.length,p=M();p.lastRev=p.lastRev||{};let i;do{i=ri(Math.floor(L/3),L-1);}while(L>3&&i===p.lastRev[id]);p.lastRev[id]=i;return {kind:'item',nid:id,label:'🔁 Rappel ('+lvn+') · '+n.title,it:seqItem(id,i),review:true};}

/* ---------- la séance du jour ---------- */
function startLesson(){
  if(typeof diffDue==='function'&&diffDue())return startDiff(true);
  const p=M(),id=current();
  if(!id)return toast('🎉 Tout le programme est acquis !');
  const n=NOT(id).n,L=n.seq.length,pos=Math.min(p.pos[id]||0,L-1),q=[];
  const revs=dueReviews(3);
  const tag='📘 '+n.title;
  if(!p.intro[id]){
    // 1re rencontre : concret → règle → exemple résolu → guidé → seul
    q.push(introCard(id));
    const i0=firstWithSteps(id,pos);
    q.push(workedEx(id,i0));
    q.push(guided(id,i0,'✍️ À toi, guidé · '+n.title));
    [i0,i0+1,i0+2].slice(0,revs.length<3?3:2).map(i=>i%L).forEach(i=>q.push(solo(id,i,tag)));
  }else{
    // après une erreur : UN exemple résolu, sur le type d'exercice raté (autres nombres), puis on n'y revient plus
    if(p.err[id]){const fi=Math.min(Math.max((+p.err[id]||1)-1,0),L-1);const st0=seqItem(id,fi).steps||[];const ei=st0.length>=2?fi:firstWithSteps(id,fi);
      q.push(workedEx(id,ei));q.push(guided(id,fi,'✍️ À toi, guidé · '+n.title));delete p.err[id];}
    const k=revs.length>=4?3:5,idx=[];for(let j=pos;j<L&&idx.length<k;j++)idx.push(j);
    const rest=[];for(let j=0;j<L;j++)if(!idx.includes(j))rest.push(j);rest.sort(()=>Math.random()-.5);
    while(idx.length<k&&rest.length)idx.push(rest.pop());
    idx.sort(()=>Math.random()-.5).forEach(i=>q.push(solo(id,i,tag)));   // ordre varié d'une séance à l'autre
  }
  revs.forEach(r=>q.push(reviewItem(r)));
  const items=q.filter(x=>x.kind==='item');
  openSession({mode:'practice',title:'Séance du jour',icon:'📘',color:'#7c3aed',queue:q,onEnd:()=>{M().nSess++;M().intro[id]=1;if(S.introNext)M().intro[S.introNext]=1;save();endScreen({bonus:20,perfect:true});}});
  S.adaptive=true;S.lesson=id;S.daily2=true;S.remedied=new Proxy({},{get:()=>1});
  S.ids=[...new Set(items.map(x=>x.nid))];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));
  S.errHere=0;
  S.onItem=onItemL;
}
function onItemL(s,ok){
  if(!s.nid)return;const p=M();PP().last[s.nid]=dayStr(new Date());(PP().lastT=PP().lastT||{})[s.nid]=Date.now();
  if(s.cnt){setTimeout(save,0);return;}s.cnt=1;
  const id=s.nid,clean=ok&&!(s.it&&s.it.penalty),key=id+'#'+(s.it&&s.it.seqIdx!=null?s.it.seqIdx:'g');
  const addDiff=()=>{const d=p.diff.find(d=>d.k===key);if(d){d.n++;d.t=Date.now();}else p.diff.push({k:key,id,i:s.it&&s.it.seqIdx!=null?s.it.seqIdx:null,q:typeof stripQ==='function'?stripQ(s.it&&s.it.q):'',n:1,t:Date.now()});if(p.diff.length>60)p.diff=p.diff.slice(-60);};
  if(s.review){const r=p.sr[id]||(p.sr[id]={l:0,d:0});
    if(clean){r.l=Math.min(r.l+1,GAPS.length-1);r.d=Date.now()+GAPS[r.l]*DAY;}
    else{r.l=0;r.d=Date.now()+DAY;addDiff();r.miss=(r.miss||0)+1;/* reste acquise : l'exercice raté va dans « Mes difficultés » */}
    if(clean)r.miss=0;setTimeout(save,0);return;}
  if(id!==S.lesson){setTimeout(save,0);return;}
  if(s.it&&s.it.guided){if(!clean)S.errHere++;setTimeout(save,0);return;}   // l'exercice guidé n'est pas noté
  const L=NOT(id).n.seq.length;
  if(clean){p.stk[id]=(p.stk[id]||0)+1;p.pos[id]=Math.max(p.pos[id]||0,(s.it.seqIdx||0)+1);
    if(p.stk[id]>=3&&!p.acq[id]){p.acq[id]=1;p.sr[id]={l:0,d:Date.now()+DAY};st.m[id]=Math.max(st.m[id]??0,.85);delete p.err[id];
      toast('✅ Acquis : '+NOT(id).n.title+(nextOf(id)?' · prochaine notion : '+NOT(nextOf(id)).n.title:''));
      // notion acquise : on enchaîne sur la découverte de la notion suivante (situation, exemple résolu, exercice guidé)
      S.queue=S.queue.filter((x,i)=>i===0||x.nid!==id||x.review);
      const nx=nextOf(id);
      if(nx&&!p.intro[nx]&&NOT(nx).n.seq){const i0=firstWithSteps(nx,0);const ins=[introCard(nx),workedEx(nx,i0),guided(nx,i0,'✍️ À toi, guidé · '+NOT(nx).n.title)];
        const at=S.queue.findIndex((x,i)=>i>0&&x.review);S.queue.splice(at<0?S.queue.length:at,0,...ins);S.introNext=nx;}}}
  else{p.stk[id]=0;p.err[id]=(s.it&&s.it.seqIdx!=null?s.it.seqIdx:0)+1;S.errHere++;addDiff();}
  setTimeout(save,0);
}
window.startLesson=startLesson;

/* ---------- accueil ---------- */
const _homeM=home;
home=function(){_homeM();const go=$('go');if(!go)return;const p=M(),id=current();
  const due=typeof diffDue==='function'&&diffDue(),revs=dueReviews(3).length;
  if(due){go.onclick=startLesson;return;}
  const fresh=id&&!p.intro[id];
  go.innerHTML=`<span class="go-k">▶ Séance ${p.nSess+1} · ${id?PARC[LV(id)].t:''} · 5 minutes</span><span class="go-t">${id?(fresh?'Nouvelle notion : ':'On continue : ')+NOT(id).n.title:'Révisions'} <span class="go-a">→</span></span><span class="go-s">${fresh?'Explication, exemple résolu, exercices guidés':'Exercices sur cette notion'}${revs?` · ${revs} rappel${revs>1?'s':''}`:''}</span>`;
  go.onclick=startLesson;
  const pp=$('ppath');if(pp){const lv=id?LV(id):PARC.length-1;
    const tot=ORDER().length,acq=ORDER().filter(x=>p.acq[x]).length;
    const sec=PARC[lv],ids=sec.units.flatMap(realN).filter(x=>NOT(x)&&NOT(x).n.seq),a=ids.filter(x=>p.acq[x]).length;
    pp.innerHTML=`<div class="pcard"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:1.15em">📍 Où tu en es</b><b style="color:#16a34a;font-size:1.3em">${acq} / ${tot}</b></div>
     <div style="font-size:.85em;color:#64748b">notions acquises sur tout le programme rédigé</div>
     <div style="margin:.6em 0 .2em"><b>${sec.t}</b> : ${a} / ${ids.length} notions</div>
     <div style="height:10px;background:#e5e7eb;border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${ids.length?Math.round(a/ids.length*100):0}%;background:linear-gradient(90deg,#22c55e,#0ea5e9)"></i></div>
     ${id?`<div style="margin-top:.6em">Notion en cours : <b>${NOT(id).n.title}</b></div>`:''}
     ${p.diff.length?`<div style="margin-top:.3em">🩹 ${p.diff.length} difficulté${p.diff.length>1?'s':''} à revoir (onglet Moi)</div>`:''}</div>`;}
};
window.startDaily=startLesson;
const _homeW=home;
home=function(){_homeW();const ms=$('meStats');if(!ms)return;const p=M(),id=current();
  let d=document.getElementById('whereBox');if(!d){d=document.createElement('div');d.id='whereBox';ms.insertBefore(d,ms.firstChild);}
  const rows=PARC.map(sec=>{const ids=sec.units.flatMap(realN).filter(x=>NOT(x)&&NOT(x).n.seq);if(!ids.length)return '';const a=ids.filter(x=>p.acq[x]).length;
    return `<div style="display:flex;justify-content:space-between;padding:2px 0"><span>${sec.t}</span><b>${a} / ${ids.length}</b></div>`;}).join('');
  [...ms.children].forEach(c=>{if(c!==d&&/notions\s*maîtrisées|premiers tests/.test(c.innerText||''))c.style.display='none';});
  d.style.cssText='margin:.8em 0;padding:.8em 1em;border-radius:16px;background:#f5f3ff;border:2px solid #c4b5fd';
  d.innerHTML=`<div style="font-weight:800;font-size:1.05em">📍 Où j'en suis</div><div style="margin:.3em 0 .5em">${id?`Notion en cours : <b>${NOT(id).n.title}</b> (${PARC[LV(id)].t})`:'Tout le programme rédigé est acquis'}</div><div style="font-size:.9em">${rows}</div><div style="font-size:.8em;color:#5b21b6;margin-top:.4em">Notions acquises par niveau. Les rappels « 🔁 » reviennent sur des notions déjà vues, pour ne pas les oublier.</div>`;};

/* fin de séance : ce qui vient ensuite */
const _endM=endScreen;
endScreen=function(o){const id=S&&S.lesson;const r=_endM(o);try{document.querySelectorAll('.row .box').forEach(b=>{if(/XP\s*$/.test(b.textContent))b.remove();});document.querySelectorAll('.unlock').forEach(u=>{if(/XP/.test(u.textContent))u.remove();});}catch(e){}
  if(id){try{const p=M(),nx=current(),el=[...document.querySelectorAll('p.muted')].find(x=>/Demain|difficult|séance/i.test(x.textContent));
    const t=acquired(id)?`✅ « ${NOT(id).n.title} » est acquise. Prochaine séance : ${nx?'nouvelle notion « '+NOT(nx).n.title+' »':'révisions'}.`
      :`Prochaine séance : on continue « ${NOT(id).n.title} »${p.err[id]?', avec un nouvel exemple résolu':''}.`;
    if(el)el.textContent=t;}catch(e){}}
  return r;};

/* styles */
const css=document.createElement('style');css.textContent=`.sit{font-size:19px;line-height:1.45}.say{background:#f0fdf4;color:#14532d;border-radius:14px;padding:10px 12px;font-size:17px}
.given{margin-top:10px;background:#f5f3ff;border:2px dashed #c4b5fd;border-radius:14px;padding:10px 12px;font-size:16px;line-height:1.4}.gv-h{font-weight:800;color:#5b21b6;margin-bottom:4px}
.exs .rcard{margin-top:4px}#sXp,#sLvl,.goal,#nxt{display:none!important}.fb h3 small{display:none}`;document.head.appendChild(css);
})();
