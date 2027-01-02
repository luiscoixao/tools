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
// niveau bac : plus de collège dans les révisions (seulement s'il y a une vraie difficulté à y travailler)
function isCol(id){const t=(PARC[LV(id)]||{}).t||'';return !/Seconde|Première|Terminale|Licence/.test(t);}
// difficulté mesurée (type Elo) : une note par notion pour toi, une note par exercice ; chaque réponse ajuste les deux
function eloU(id){const e=M().elo||{};return (e.u||{})[id]||0;}
function eloD(id,i){const e=M().elo||{},L=(NOT(id)&&NOT(id).n.seq.length)||8,pri=L>1?(i/(L-1))*2-1:0;const v=(e.d||{})[id+'#'+i];return v==null?pri:v;}
function eloE(id,i){return 1/(1+Math.exp(-(eloU(id)-eloD(id,i))));}
// poids de choix : maximal vers 75 % de chances de réussite (« difficulté désirable »), faible pour ce que tu réussis à coup sûr
function eloW(id,i){const E=eloE(id,i),sd=E>0.75?0.1:0.3;return Math.exp(-Math.pow((E-0.75)/sd,2))+0.05;}
window.eloE=eloE;
// note sur 20 : la part d'exercices que tu réussirais dans les chapitres déjà travaillés (moyenne des chances de réussite × 20)
function eloLvl(ids){if(!ids){const units=[];const P=M(),e=P.elo||{},u=e.u||{},known=x=>u[x]!=null||(P.acq&&P.acq[x])||(P.mast&&Object.keys(P.mast).some(k=>k.startsWith(x+'#')));[...new Set([...Object.keys(u),...Object.keys(P.acq||{})])].filter(x=>known(x)&&NOT(x)&&NOT(x).n.seq).forEach(id=>{const L=NOT(id).n.seq.length;let t=0;for(let i=0;i<L;i++)t+=eloE(id,i);units.push(t/L);});Object.keys(CATN).forEach(c=>{const E=eloCatE(c);if(E!=null)units.push(E);});if(!units.length)return null;return Math.round(units.reduce((a,b)=>a+b,0)/units.length*40)/2;}
  const P=M(),e=P.elo||{},u=e.u||{},known=x=>u[x]!=null||(P.acq&&P.acq[x])||(P.mast&&Object.keys(P.mast).some(k=>k.startsWith(x+'#'))),k=(ids||[...new Set([...Object.keys(u),...Object.keys(P.acq||{})])]).filter(x=>known(x)&&NOT(x)&&NOT(x).n.seq);if(!k.length)return null;let t=0,c=0;k.forEach(id=>{const L=NOT(id).n.seq.length;for(let i=0;i<L;i++){t+=eloE(id,i);c++;}});return Math.round(t/c*20*2)/2;}
const f20=v=>String(v).replace('.',',');
/* Note /20 = moitié niveau (Elo des chapitres et compétences) + moitié taux de réussite récent (tous les exercices),
   moins 0,25 point par difficulté en attente (4 points au plus) : vider ses difficultés fait remonter la note. */
window.noteHit=function(ok){const p=M();const r=p.rr=p.rr||{ok:0,n:0,t:0};r.ok=+(r.ok*0.95+(ok?1:0)).toFixed(4);r.n=+(r.n*0.95+1).toFixed(4);   /* 0,95 : les ~20 dernières réponses comptent le plus (Luis, 2027-01-02 : la note ne bougeait pas) */r.t=(r.t||0)+1;eloSnap();};
function noteRate(){const r=M().rr;return r&&r.n>=1?r.ok/r.n:null;}
function notePen(){return Math.min(4,0.25*((M().diff||[]).length));}
function eloN20(){const L=eloLvl(),T=noteRate();if(L==null&&T==null)return null;const base=L==null?T*20:T==null?L:(L+T*20)/2;return Math.max(0,Math.round((base-notePen())*10)/10);}   /* au dixième près : chaque bonne réponse se voit */
function eloUpd(id,i,clean){const p=M();p.elo=p.elo||{u:{},d:{}};p.elo.u=p.elo.u||{};p.elo.d=p.elo.d||{};const key=id+'#'+i,E=eloE(id,i),r=(clean?1:0)-E;p.elo.u[id]=+(eloU(id)+0.4*r).toFixed(3);p.elo.d[key]=+(eloD(id,i)-0.25*r).toFixed(3);eloSnap();}
window.eloUpd=eloUpd;window.eloN20=eloN20;window.eloLvl=eloLvl;window.noteRate=noteRate;window.notePen=notePen;
/* compétences transversales (cartes du fil hors chapitre, Speed calcul) : calcul, géométrie, logique, culture */
const CATN={calc:'Calcul mental',geo:'Géométrie et courbes',logique:'Logique et pièges',culture:'Culture et repères'};
function eloCatE(c){const u=((M().elo||{}).c||{})[c];return u==null?null:1/(1+Math.exp(-u));}
window.eloCat=function(c,clean,w){const p=M();p.elo=p.elo||{u:{},d:{}};p.elo.c=p.elo.c||{};p.elo.cn=p.elo.cn||{};const u=p.elo.c[c]||0,E=1/(1+Math.exp(-u));p.elo.c[c]=+(u+(w||0.3)*((clean?1:0)-E)).toFixed(3);p.elo.cn[c]=(p.elo.cn[c]||0)+1;eloSnap();};
window.eloCats=()=>Object.keys(CATN).filter(c=>eloCatE(c)!=null).map(c=>[CATN[c],Math.round(eloCatE(c)*40)/2]);
function eloCount(){const e=M().elo||{},d=e.d||{},cn=e.cn||{},r=M().rr||{};return Math.max(r.t||0,Object.keys(d).length+Object.values(cn).reduce((a,b)=>a+b,0));}
function eloSnap(){const p=M(),n=eloN20();if(n==null)return;p.eloH=p.eloH||{};p.eloH[dayStr(new Date())]=n;const ks=Object.keys(p.eloH).sort();if(ks.length>60)delete p.eloH[ks[0]];}
function eloDelta(){const p=M(),n=eloN20(),H=p.eloH||{},ks=Object.keys(H).filter(k=>H[k]<=20).sort();if(n==null||ks.length<2)return null;return Math.round((n-H[ks[Math.max(0,ks.length-8)]])*10)/10;}
window.eloHero=()=>{const n=eloN20(),dl=eloDelta();
  return `<div class="el">MA NOTE</div><div class="ev">${n==null?'—':f20(n)}<small style="font-size:.5em;opacity:.85">/20</small></div>${dl!=null&&dl!==0?`<span class="ed" style="color:${dl>0?'#15803d':'#b91c1c'}">${dl>0?'▲ +':'▼ '}${f20(dl)}</span>`:`<span class="ed" style="color:#6d28d9">${n==null?'à venir':eloCount()<30?'provisoire':'stable'}</span>`}`;};
setTimeout(()=>{const b=document.getElementById('eloB');if(b)b.onclick=()=>{const n=eloN20();sheet(`<div class="rcard"><div class="rc-t">📈 Ma note</div><div style="line-height:1.55"><div style="display:flex;align-items:baseline;gap:10px;margin:4px 0 10px"><span style="font-size:46px;font-weight:900;color:#6d28d9">${n==null?'—':f20(n)}<span style="font-size:.45em">/20</span></span><span style="color:#64748b;font-size:.9em">${n==null?'après tes premières réponses':eloCount()<30?'provisoire : encore peu de réponses':''}</span></div><p>Elle compte <b>toutes tes réponses</b> : leçons, révisions, entraînement, difficultés, test, cartes du Fil continu et Speed calcul.</p><p>Elle se calcule en trois morceaux :</p><p>① <b>Ton niveau</b> (la moitié de la note) : ta note dans chaque chapitre commencé et dans quatre compétences : ${Object.values(CATN).join(', ').toLowerCase()}. Réussir un exercice difficile la fait monter nettement, rater un exercice facile la fait baisser.${window.eloCats&&eloCats().length?'<br>'+eloCats().map(([t,v])=>`${t} : <b>${f20(v)}/20</b>`).join(' · '):''}${eloLvl()!=null?`<br>Niveau : <b>${f20(Math.round(eloLvl()*2)/2)}/20</b>`:''}</p><p>② <b>Ta réussite</b> (l'autre moitié) : la part de bonnes réponses sur tous tes exercices, les plus récents comptant davantage.${noteRate()!=null?` Actuellement : <b>${Math.round(noteRate()*100)} %</b>.`:''}</p><p>③ <b>Tes difficultés en attente</b> : chacune retire 0,25 point, 4 points au plus.${notePen()?` Actuellement : <b>−${f20(notePen())}</b> pour ${(M().diff||[]).length} difficulté${(M().diff||[]).length>1?'s':''}. Vide-les pour récupérer ces points.`:' Tu n\'en as aucune.'}</p><p>Une réponse trouvée avec un coup de pouce compte comme ratée.</p><p>La note de chaque chapitre est dans la barre de niveau (touche Tle, 1re…).</p></div></div>`);};},0);

function noCol(){const p=M();return Object.keys(p.acq||{}).some(id=>NOT(id)&&/Première|Terminale/.test((PARC[LV(id)]||{}).t||''));}
const ORDER=()=>PARC.flatMap(s=>s.units.flatMap(realN)).filter(id=>NOT(id)&&NOT(id).n.seq);   // seulement les notions rédigées
function M(){const p=PP();p.acq=p.acq||{};p.stk=p.stk||{};p.pos=p.pos||{};p.intro=p.intro||{};p.sr=p.sr||{};p.err=p.err||{};p.diff=p.diff||[];p.nSess=p.nSess||0;
  // 2027-01-01 : une réussite « seul » suffit désormais ; les difficultés déjà réussies une fois (ancienne règle) sont effacées
  if(!p.diffV2){p.diffV2=1;const now=Date.now();p.diff.filter(d=>d.ok).forEach(d=>{const r=p.sr[d.id];if(r)r.d=Math.min(r.d||Infinity,now+2*864e5);});p.diff=p.diff.filter(d=>!d.ok);}
  return p;}
const acquired=id=>!!M().acq[id];
/* niveau en cours = le plus haut niveau déjà commencé ; les notions non validées des niveaux en dessous
   (trous laissés par l'ancienne méthode) ne ramènent PAS en arrière : elles passent en rappels. */
const LV=id=>PARC.findIndex(s=>s.units.some(u=>realN(u).includes(id)));
function frontier(){const p=M();let f=0;Object.keys(p.intro).concat(Object.keys(p.acq)).forEach(id=>{if(NOT(id)&&NOT(id).n.seq){const l=LV(id);if(l>f)f=l;}});return f;}
function fillGaps(){const p=M(),f=frontier(),now=Date.now();ORDER().forEach(id=>{if(!p.acq[id]&&LV(id)<f){p.acq[id]=1;p.sr[id]={l:0,d:now};}});}
function current(){fillGaps();const f=frontier(),p=M();p.lessonCnt=p.lessonCnt||{};Object.keys(p.intro||{}).forEach(id=>{if(p.lessonCnt[id]==null&&!acquired(id))p.lessonCnt[id]=2;});const lc=p.lessonCnt,c=ORDER().filter(id=>!acquired(id)&&LV(id)>=f);
  // une notion travaillée 3 séances sans être validée laisse la place à la suivante : elle continue dans l'entraînement « Difficultés », espacée, au lieu d'occuper chaque séance
  const nx=c.find(id=>(lc[id]||0)<3);if(nx){c.filter(id=>(lc[id]||0)>=3).forEach(id=>{if(!p.diff.some(d=>d.id===id)){const L=NOT(id).n.seq.length;p.diff.push({k:id+'#'+Math.floor(L/2),id,i:Math.floor(L/2),q:NOT(id).n.title,n:1,t:Date.now()});}});return nx;}
  return c.sort((a,b)=>(lc[a]||0)-(lc[b]||0))[0];}
function nextOf(id){const o=ORDER(),i=o.indexOf(id);return o.slice(i+1).find(x=>!acquired(x));}
function dueReviews(n){const p=M(),now=Date.now();
  Object.keys(p.acq).forEach(id=>{if(!p.sr[id])p.sr[id]={l:0,d:now};});
  return Object.keys(p.acq).filter(id=>NOT(id)&&p.sr[id]&&p.sr[id].d<=now&&!(noCol()&&isCol(id))).map(id=>[id,Math.floor(p.sr[id].d/DAY)+Math.random()*0.9]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]).slice(0,n);}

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
  // pas d'encadré « Réponse » qui répète la dernière étape : seulement si la réponse n'apparaît nulle part dans les étapes
  const st=it.steps||[],pl=t=>String(t).replace(/<[^>]+>/g,' ').replace(/&nbsp;|\u00a0/g,' ').replace(/\\infty/g,'∞').replace(/\$|\\[a-z]+|[{}]/g,'').replace(/\{,\}/g,',').trim(),last=st.length?pl(st[st.length-1][1]).toLowerCase():'';
  const shown=last&&pl(good).toLowerCase().split(/\s+/).filter(Boolean).every(w=>last.includes(w.replace(/[()]/g,'')));
  return {kind:'ex',label:'Exemple résolu',title:it.q,lines:[...st.map(stepTxt),...(shown?[]:[`<b>Réponse :</b> ${/^\$|^</.test(good)?good:'$'+good+'$'}`])],nid:id};}
function guided(id,i,label){const it=seqItem(id,i);const st=it.steps||[];
  if(st.length>=2){const given=st.slice(0,st.length-1);it.q=it.q+`<div class="given"><div class="gv-h">✍️ Le début est fait, termine :</div>${given.map(s=>`<div>${stepTxt(s)}</div>`).join('')}</div>`;}
  it.guided=true;return {kind:'item',nid:id,label,it};}
/* exercice à moitié résolu (estompage progressif, Renkl) : à partir de la 4e, tant qu'un type d'exercice
   n'a pas été réussi proprement, le début du calcul est donné dans l'énoncé ; ensuite l'aide disparaît */
function scaffold(it){const st=(it.steps||[]).map(x=>[x[0],String(x[1]).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<div[^>]*class="fig[^"]*"[^>]*>\s*<\/div>/g,'')]);if(!st.length)return;let shown;
  // un « à moitié résolu » n'a de sens que pour un calcul ; pour une question de raisonnement (choix, oui/non), le début donnerait la réponse
  if(it.t!=='input')return;
  if(st.length===1){const d=String(st[0][1]),j=d.indexOf(' = ');if(j<1)return;shown=[[st[0][0],d.slice(0,j)+' = …']];}
  else{// un « début » qui ne fait que redire l'énoncé n'aide pas : on donne la première vraie étape du raisonnement
    const re=/^(ce que dit l'énoncé|ce que veut dire|ce qu'on cherche|ce que représente|la règle$)/i,u=st.filter((x,j)=>!re.test(String(x[0]).trim())||j===st.length-1);
    const base=u.length<st.length&&u.length>1?u:st;shown=base.slice(0,Math.max(1,Math.floor(base.length/2)));}
  const plain=t=>String(t).replace(/\$/g,'').replace(/\{,\}/g,',').replace(/\\[a-z]+/g,'').replace(/[{}]/g,'').replace(/<[^>]+>/g,'').trim();
  const ans=plain(Array.isArray(it.a)?it.a[0]:it.a),txt=shown.map(x=>plain(x[1])).join(' ');
  const esc=ans.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const leak=sh=>new RegExp('(^|[^\\d,])'+esc+'($|[^\\d,])').test(sh.map(x=>plain(x[1])).join(' '));
  if(!ans)return;while(shown.length&&leak(shown))shown=shown.slice(0,-1);if(!shown.length)return;
  const fmt=t=>String(t).split('$').map((u,j)=>j%2?u:u.replace(/([0-9x)])([+-])(?=[0-9x(])/g,'$1 $2 ').replace(/(^|[\s(=→:;,])-(?=\s?[\dx(])/g,'$1−').replace(/([+×÷−]) −(\d+(?:,\d+)?)/g,'$1 (−$2)')).join('$');
  it.q+=`<div class="hint" style="text-align:left;font-size:17px;font-weight:600;margin-top:14px">🧩 <b>Début :</b><br>${shown.map(x=>`${fmt(x[0])} : ${fmt(x[1])}`).join('<br>')}<br><span style="color:#6b6b80">À toi de finir.</span></div>`;
  it.scaff=1;}
window.scaffold=scaffold;window.workedEx=workedEx;setTimeout(()=>{window.reviewItem=reviewItem;},0);
function solo(id,i,label){const it=seqItem(id,i),p=M();if(LV(id)>=2&&!(p.mast&&p.mast[id+'#'+i]))scaffold(it);return {kind:'item',nid:id,label,it};}
const SHL={'6e':'6e','5e':'5e','4e':'4e','3e':'3e','Seconde':'2de','Première spécialité':'1re','Terminale spécialité':'Tle','Licence 1':'L1'};
const lvS=id=>{const t=PARC[LV(id)]?PARC[LV(id)].t:'';return SHL[t]||t;};
window.lvS=lvS;
const LVF={'6e':'Sixième','5e':'Cinquième','4e':'Quatrième','3e':'Troisième','Seconde':'Seconde','Première spécialité':'Première','Terminale spécialité':'Terminale','Licence 1':'Licence 1'};
window.lvFull=id=>{const t=PARC[LV(id)]?PARC[LV(id)].t:'';return LVF[t]||t;};
function reviewItem(id){const lvn=PARC[LV(id)]?PARC[LV(id)].t:'';const n=NOT(id).n;const L=n.seq.length,p=M(),now=Date.now(),all=[...Array(L).keys()];p.revH=p.revH||{};const H=p.revH[id]||[];
  // on fait tourner TOUS les exercices de la notion : pas un exercice déjà pris en rappel tant que les autres n'y sont pas passés, ni vu depuis moins de 3 jours
  const Hr=H.slice(-Math.ceil(L/2));let cand=all.filter(i=>!Hr.includes(i)&&!(p.seenT&&p.seenT[id+'#'+i]>now-3*DAY));if(!cand.length)cand=all.filter(i=>!Hr.includes(i));if(!cand.length){H.length=0;cand=all.filter(i=>i!==p.lastRev&&i!==(p.lastRev||{})[id]);}
  const w=cand.map(i=>eloW(id,i)),tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,i=cand[cand.length-1];for(let j=0;j<cand.length;j++){r-=w[j];if(r<0){i=cand[j];break;}}
  H.push(i);p.revH[id]=H.slice(-L);p.lastRev=p.lastRev||{};p.lastRev[id]=i;return {kind:'item',nid:id,label:'🔁 Rappel · '+n.title,it:seqItem(id,i),review:true};}

/* ---------- la séance du jour ---------- */
function startLesson(){
  if(typeof diffDue==='function'&&diffDue())return startDiff(true);
  if(fundDue())return startFund();
  const p=M(),id=current();
  if(!id){ // tout est acquis : séance de révisions espacées (rappels dus d'abord, puis les notions revues il y a le plus longtemps)
    const due=dueReviews(10),rest=Object.keys(p.acq).filter(x=>NOT(x)&&NOT(x).n.seq&&!due.includes(x)&&!(noCol()&&isCol(x))).sort((a,b)=>((p.sr[a]||{}).d||0)-((p.sr[b]||{}).d||0));
    const grp=x=>{const t=PARC[LV(x)].t;return /Terminale/.test(t)?0:/Première/.test(t)?1:/Seconde/.test(t)?2:3;},quota=[4,3,2,1],ids=[...due];
    const pool=rest.sort(()=>Math.random()-.5);[0,1,2,3].forEach(g=>{pool.filter(x=>grp(x)===g).slice(0,Math.max(0,quota[g]-ids.filter(y=>grp(y)===g).length)).forEach(x=>{if(ids.length<10)ids.push(x);});});
    pool.forEach(x=>{if(ids.length<10&&!ids.includes(x))ids.push(x);});
    ids.sort(()=>Math.random()-.5);const q=ids.slice(0,10).map(reviewItem);
    openSession({mode:'practice',title:'Révisions',icon:'🔁',color:'#7c3aed',queue:q,onEnd:()=>{M().nSess++;M().sessDay=new Date().toDateString();save();endScreen({bonus:0,perfect:false,noProf:true,confetti:false});}});
    S.adaptive=true;S.lean=true;S.lesson=null;S.daily2=true;S.remedied=new Proxy({},{get:()=>1});
    S.ids=[...new Set(q.map(x=>x.nid))];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));S.acqNow=[];S.onItem=onItemL;return;}
  /* séance sobre : uniquement des exercices (effet de renversement de l'expertise : pour quelqu'un qui a
     des bases, résoudre avec une correction expliquée vaut mieux que lire des exemples) */
  // pas de matraquage : 5 exercices de la notion la 1re fois, puis 4, puis 3 ; le reste en rappels d'autres chapitres, entrelacés
  const pp=M();pp.lessonCnt=pp.lessonCnt||{};const lc=pp.lessonCnt[id]||0;pp.lessonCnt[id]=lc+1;
  const nNew=lc===0?5:lc<3?4:3,q=[],tag=NOT(id).n.title;let revs=dueReviews(10-nNew).filter(r=>r!==id);
  if(revs.length<10-nNew){const lvW=x=>{const t=PARC[LV(x)].t;return /Terminale/.test(t)?3:/Première/.test(t)?2.2:/Seconde/.test(t)?1.5:0.35;};
    Object.keys(pp.acq).filter(x=>x!==id&&NOT(x)&&NOT(x).n.seq&&!revs.includes(x)&&!(noCol()&&isCol(x))).map(x=>[x,Math.random()*lvW(x)]).sort((a,b)=>b[1]-a[1]).slice(0,10-nNew-revs.length).forEach(x=>revs.push(x[0]));}
  const mine=soloBlock(id,nNew),rv=revs.map(reviewItem);
  // la notion du jour d'abord (2 exercices), puis on alterne avec les rappels
  q.push(...mine.slice(0,2));const a=mine.slice(2);let j=0;while(a.length||j<rv.length){if(j<rv.length)q.push(rv[j++]);if(a.length)q.push(a.shift());if(j<rv.length&&a.length===0)while(j<rv.length)q.push(rv[j++]);}
  openSession({mode:'practice',title:'Séance du jour',icon:'📘',color:'#7c3aed',queue:q,onEnd:()=>{M().nSess++;M().sessDay=new Date().toDateString();M().intro[id]=1;save();endScreen({bonus:0,perfect:false,noProf:true,confetti:false});}});
  S.adaptive=true;S.lesson=id;S.lean=true;S.daily2=true;S.remedied=new Proxy({},{get:()=>1});
  S.ids=[...new Set(q.map(x=>x.nid))];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));
  S.acqNow=[];S.onItem=onItemL;
}
/* exercices d'une notion : à partir de la position atteinte (progression), puis des types différents */
function soloBlock(id,k){const p=M(),n=NOT(id).n,L=n.seq.length,pos=Math.min(p.pos[id]||0,L-1),idx=[];
  // notion déjà travaillée : on choisit d'après tes réponses (exercices à ~75 % de réussite d'abord) au lieu de l'ordre fixe
  if(((p.lessonCnt||{})[id]||0)>1&&p.elo){const sn0=p.seenT||{},c=[...Array(L).keys()].filter(i=>Date.now()-(sn0[id+'#'+i]||0)>12*3600e3);while(idx.length<k&&c.length){const w=c.map(i=>eloW(id,i)),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t,j=0;for(;j<c.length-1;j++){r-=w[j];if(r<0)break;}idx.push(c.splice(j,1)[0]);}}
  for(let j=pos;j<L&&idx.length<k;j++)if(!idx.includes(j))idx.push(j);
  const rest=[];for(let j=0;j<L;j++)if(!idx.includes(j))rest.push(j);rest.sort(()=>Math.random()-.5);
  while(idx.length<k&&rest.length)idx.push(rest.pop());
  // séquence plus courte que la séance : on complète avec des exercices à variantes (autres nombres), jamais deux fois de suite
  const VV=window.VAR&&VAR[id]||{},vi=Object.keys(VV).map(Number).filter(i=>i>=Math.floor(L/3)&&!idx.slice(-3).includes(i)&&[0,1,2].some(()=>seqItem(id,i).q!==seqItem(id,i).q));
  while(idx.length<k&&vi.length){let i;do{i=pick(vi);}while(vi.length>1&&i===idx[idx.length-1]);idx.push(i);}
  // un exercice vu il y a moins de 12 h passe en fin de séance (évite de retomber sur le même type d'exercice)
  const sn=p.seenT||{},recent=i=>Date.now()-(sn[id+'#'+i]||0)<12*3600e3;
  const fresh=idx.filter(i=>!recent(i)),old=idx.filter(recent).sort((x,y)=>(sn[id+'#'+x]||0)-(sn[id+'#'+y]||0));
  const arr=[...fresh,...old];for(let i=1;i<arr.length;i++)if(arr[i]===arr[i-1]){const j=arr.findIndex((v,t)=>t>i&&v!==arr[i]&&arr[t-1]!==arr[i]&&(t+1>=arr.length||arr[t+1]!==arr[i]));if(j>0)[arr[i],arr[j]]=[arr[j],arr[i]];else{const c=[...Array(L).keys()].filter(v=>v!==arr[i-1]&&v!==arr[i+1]);if(c.length)arr[i]=pick(c);}}
  return arr.map(i=>solo(id,i,n.title));}
function onItemL(s,ok){
  if(!s.nid)return;const p=M();PP().last[s.nid]=dayStr(new Date());(PP().lastT=PP().lastT||{})[s.nid]=Date.now();
  if(s.cnt){setTimeout(save,0);return;}s.cnt=1;
  const id=s.nid,clean=ok&&!(s.it&&s.it.penalty),key=id+'#'+(s.it&&s.it.seqIdx!=null?s.it.seqIdx:'g');(p.seenT=p.seenT||{})[key]=Date.now();

  const addDiff=()=>{const d=p.diff.find(d=>d.k===key);if(d){d.n++;d.t=Date.now();}else p.diff.push({k:key,id,i:s.it&&s.it.seqIdx!=null?s.it.seqIdx:null,q:typeof stripQ==='function'?stripQ(s.it&&s.it.q):'',n:1,t:Date.now()});if(p.diff.length>60)p.diff=p.diff.slice(-60);};
  // l'exercice raté est réussi sans aide (séance, rappel, express) : la difficulté est effacée
  const clearDiff=()=>{const n0=p.diff.length;p.diff=p.diff.filter(d=>d.k!==key);if(p.diff.length<n0&&typeof toast==='function')setTimeout(()=>{try{toast('✅ Difficulté effacée : '+NOT(id).n.title);}catch(e){}},50);};
  if(clean)clearDiff();
  if(s.review){const r=p.sr[id]||(p.sr[id]={l:0,d:0});
    if(clean){r.l=Math.min(r.l+1,GAPS.length-1);r.d=Date.now()+GAPS[r.l]*DAY;}else{r.l=0;r.d=Date.now()+DAY;addDiff();}
    setTimeout(save,0);return;}
  if(clean){(p.mast=p.mast||{})[key]=1;p.stk[id]=(p.stk[id]||0)+1;p.pos[id]=Math.max(p.pos[id]||0,(s.it.seqIdx||0)+1);
    if(p.stk[id]>=3&&!p.acq[id]){p.acq[id]=1;p.sr[id]={l:0,d:Date.now()+DAY};st.m[id]=Math.max(st.m[id]??0,.85);S.acqNow.push(id);
      // notion acquise : la suite de la séance passe à la notion suivante (exercices directement)
      const left=S.queue.filter((x,i)=>i>0&&x.nid===id&&!x.review).length;
      S.queue=S.queue.filter((x,i)=>i===0||x.nid!==id||x.review);
      const nx=nextOf(id);
      if(nx&&left){const add=soloBlock(nx,left);const at=S.queue.findIndex((x,i)=>i>0&&x.review);S.queue.splice(at<0?S.queue.length:at,0,...add);S.lesson=nx;M().intro[nx]=1;}}}
  else{p.stk[id]=0;addDiff();}
  setTimeout(save,0);
}
window.startLesson=startLesson;
/* rappel de cours abrégé : la ligne de la règle qui ressemble le plus à la question */
window.shortRule=function(it){try{const n=it&&it.nid&&NOT(it.nid)&&NOT(it.nid).n;if(!n||!n.rule)return '';
  const d=document.createElement('div');d.innerHTML=n.rule;let lines=[...d.querySelectorAll('.legend > div')].map(x=>x.innerHTML);if(!lines.length)lines=[n.rule];
  const words=t=>new Set(String(t).toLowerCase().replace(/<[^>]+>/g,' ').replace(/\\[a-z]+/g,' ').match(/[a-zà-ÿ0-9√²³π%]{2,}/g)||[]);
  const q=words(it.q+' '+(it.steps||[]).map(x=>x.join(' ')).join(' '));let best=lines[0],bs=-1;
  lines.forEach(l=>{let sc=0;words(l).forEach(w=>{if(q.has(w))sc++;});if(sc>bs){bs=sc;best=l;}});
  if(it.steps&&it.steps.length&&bs<2)return '';   // le calcul suffit si aucune règle ne colle vraiment
  // une seule phrase : la plus proche de la question
  const parts=best.split(/(?<=[.;])\s+(?=[A-ZÀ-Ý$⚠<(])/).filter(x=>x.replace(/<[^>]+>/g,'').trim().length>3);
  if(parts.length>1){let b2=parts[0],s2=-1;parts.forEach(l=>{let sc=0;words(l).forEach(w=>{if(q.has(w))sc++;});if(sc>s2){s2=sc;b2=l;}});best=b2;}
  return best.replace(/\s*[;,]\s*$/,'');}catch(e){return '';}};
/* ---------- « Mes difficultés » : chaque difficulté est présentée autrement à chaque passage ----------
   On fait tourner 5 méthodes reconnues : exemple résolu jumeau (Sweller), analyse d'une erreur
   (exemples incorrects, Große & Renkl), étapes guidées (estompage, Renkl), marche intermédiaire plus
   simple (étayage), rappel de la règle avant l'exercice (récupération avec indice). */
const DMETH=['Exemple résolu jumeau','Trouver l\'erreur','Pas à pas guidé','Marche intermédiaire','Rappel de la règle'];
function diffBlock(d){const n=NOT(d.id)&&NOT(d.id).n;if(!n||!n.seq)return [];const L=n.seq.length,i=d.i!=null?Math.min(d.i,L-1):Math.floor(L/2);
  let m=(d.m||0)%DMETH.length;const out=[],lab=k=>'🩹 '+DMETH[k]+' · '+n.title;
  const main=it=>({kind:'item',nid:d.id,label:lab(m),it,dkey:d.k});
  if(m===1){const it=seqItem(d.id,i);if(it.type==='qcm'&&it.a.length>1&&it.errs&&it.errs[0]){const w=String(it.a[1]);
      it.q=`<div class="given"><div class="gv-h">🔎 Un élève a répondu ${/^\$|^</.test(w)?w:'$'+w+'$'} : c'est faux.</div>${it.errs[0]}</div>`+it.q+'<div style="font-size:.85em;color:#5b21b6;margin-top:4px">Quelle est la bonne réponse ?</div>';out.push(main(it));d.m=(d.m||0)+1;return out;}
    m=2;d.m=(d.m||0)+1;}   // pas de mauvaise réponse à analyser : on passe au pas à pas, et la prochaine fois à la méthode suivante
  if(m===0){out.push(workedEx(d.id,i));out.push(main(seqItem(d.id,i)));}
  else if(m===2){const g=guided(d.id,i,lab(2));g.dkey=d.k;out.push(g);}
  else if(m===3){out.push({kind:'item',nid:d.id,label:lab(3)+' (échauffement)',it:seqItem(d.id,Math.max(0,i-2)),warm:true});out.push(main(seqItem(d.id,i)));}
  else{out.push({kind:'ex',label:lab(4),title:n.title,lines:[`<div class="rcard"><div class="rc-b">${(window.focusRule&&focusRule(d.id,i))||n.rule||''}</div></div>`],nid:d.id});out.push(main(seqItem(d.id,i)));}
  d.m=(d.m||0)+1;return out;}
/* ---------- ENTRAÎNEMENT DIFFICULTÉS ----------
   Pour chaque exercice raté, un cycle en 2 temps (même type d'exercice, d'autres nombres à chaque fois) :
   (pas d'exemple résolu à lire : jugé inutile par Luis le 2027-01-01)
   1. 🧩 À moitié résolu : le début est donné, tu termines (estompage, Renkl)
   2. 💪 Seul : sans aide, placé en fin de séance et mélangé avec les autres (récupération espacée et entrelacée)
   Une réussite « seul » (ou la même question réussie sans aide ailleurs) efface la difficulté ; le chapitre revient
   en rappel 2 jours plus tard (s'il est raté, il redevient une difficulté). Jusqu'à 6 difficultés par séance (2027-01-01, Luis :
   « le nombre de difficultés ne diminue pas, toujours les mêmes exercices »). */
const dayK=t=>new Date(t).toDateString();
function trainItems(d,used){used=used||new Set();const n=NOT(d.id)&&NOT(d.id).n;if(!n||!n.seq)return {pre:[],solo:[]};const L=n.seq.length,i=d.i!=null?Math.min(d.i,L-1):Math.floor(L/2),p=M(),now=Date.now();
  // jamais la même question deux fois : on prend les exercices du chapitre vus il y a le plus longtemps, et jamais deux fois le même dans la séance
  const seen=x=>(p.seenT&&p.seenT[d.id+'#'+x])||0,pick=(excl)=>{const c=[...Array(L).keys()].filter(x=>!used.has(d.id+'#'+x)&&!excl.includes(x));const pool=c.length?c:[...Array(L).keys()].filter(x=>!excl.includes(x));pool.sort((x,y)=>seen(x)-seen(y)+(Math.random()-.5)*36e5);const r=pool.length?pool[0]:i;used.add(d.id+'#'+r);return r;};
  const pre=[];
  // seul : l'exercice raté (autres nombres) s'il n'a pas été vu depuis 12 h ; sinon, et pour la 2e réussite, un autre exercice du chapitre
  // (un exercice sans variante reviendrait mot pour mot : on prend alors l'exercice voisin du chapitre, du même niveau, vu il y a le plus longtemps)
  const hasVar=x=>!!(window.VAR&&VAR[d.id]&&VAR[d.id][x]);
  const near=()=>{const c=[...Array(L).keys()].filter(x=>x!==i&&!used.has(d.id+'#'+x));if(!c.length)return pick([i]);c.sort((x,y)=>(Math.abs(x-i)<=2?0:1)-(Math.abs(y-i)<=2?0:1)||seen(x)-seen(y));used.add(d.id+'#'+c[0]);return c[0];};
  const si=(hasVar(i)&&!used.has(d.id+'#'+i)&&now-seen(i)>432e5)?(used.add(d.id+'#'+i),i):near();
  // exemple résolu « Comprendre » : celui montré il y a le plus longtemps (on mémorise chaque affichage), jamais le même deux fois en une semaine
  const wex=()=>{p.wexH=p.wexH||{};const W=x=>p.wexH[d.id+'#'+x]||0;const c=[...Array(L).keys()].filter(x=>x!==si&&!used.has(d.id+'#'+x));const pool=c.length?c:[...Array(L).keys()];pool.sort((x,y)=>W(x)-W(y)+(Math.random()-.5)*36e5);const r=pool[0];p.wexH[d.id+'#'+r]=now;(p.seenT=p.seenT||{})[d.id+'#'+r]=now;used.add(d.id+'#'+r);return r;};
  // plus d'exemple résolu à lire (« 👀 Comprendre ») : Luis l'a jugé inutile (2027-01-01) ; on fait tout de suite, avec de l'aide puis seul
  if(!d.ok&&!d.noPre){
    const h=seqItem(d.id,pick([i,si]));scaffold(h);pre.push({kind:'item',nid:d.id,label:'🧩 À moitié résolu · '+n.title,it:h,warm:true});}
  return {pre,solo:[{kind:'item',nid:d.id,label:'🩹 Exercice raté · '+n.title,it:seqItem(d.id,si),dkey:d.k}]};}
startDiff=function(forced){const p=M();if(!p.diff.length){toast('Aucune difficulté en attente 👍');return;}
  // pédagogie : pratique espacée et entrelacée. Un chapitre travaillé aujourd'hui ne revient pas le même jour (le « matraquage » n'aide pas à retenir) ;
  // une difficulté par chapitre, mélangée à des rappels d'autres chapitres.
  const today=new Date().toDateString();p.diffDay=p.diffDay||{};
  // d'abord les chapitres pas encore travaillés aujourd'hui ; s'il en manque, on complète avec les autres (pour pouvoir vider la liste)
  const fresh=[...p.diff].sort((a,b)=>(p.diffDay[a.id]===today)-(p.diffDay[b.id]===today));
  const srt=[...fresh].sort((a,b)=>((p.diffDay[a.id]===today)-(p.diffDay[b.id]===today))||a.t-b.t),ids=new Set(),list=srt.filter(d=>!ids.has(d.id)&&ids.add(d.id)).slice(0,8),used=new Set();
  list.forEach(d=>{d.noPre=true;});   // (Luis, 2027-01-01 : on attaque directement les exercices ratés, le compteur doit baisser dès la 1re question)
  list.forEach(d=>p.diffDay[d.id]=today);
  const parts=list.map(d=>trainItems(d,used)),diffIds=new Set(p.diff.map(d=>d.id));
  const lvW=x=>{const t=PARC[LV(x)].t;return /Terminale/.test(t)?3:/Première/.test(t)?2.2:/Seconde/.test(t)?1.5:0.35;},others=Object.keys(p.acq).filter(x=>NOT(x)&&NOT(x).n.seq&&!diffIds.has(x)&&!(noCol()&&isCol(x))).map(x=>[x,Math.random()*lvW(x)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const nRev=list.length?Math.max(2,10-parts.reduce((a,x)=>a+x.pre.length+x.solo.length,0)):8,revs=others.slice(0,nRev).map(reviewItem);
  // on entrelace : jamais deux exercices du même chapitre à la suite
  let mix=[...parts.flatMap(x=>x.solo),...revs].sort(()=>Math.random()-.5);for(let t=0;t<20;t++){let bad=false;for(let j=1;j<mix.length;j++)if(mix[j].nid===mix[j-1].nid){const k=(j+1+Math.floor(Math.random()*(mix.length-1)))%mix.length;[mix[j],mix[k]]=[mix[k],mix[j]];bad=true;}if(!bad)break;}
  // les exercices ratés d'abord (un rappel d'un autre chapitre toutes les 2 questions), pour que le compteur baisse tout de suite
  const so=parts.flatMap(x=>x.solo),rq=[...revs];let q=[...parts.flatMap(x=>x.pre)];
  if(so.length){so.forEach((x,k)=>{q.push(x);if(k%2===1&&rq.length)q.push(rq.shift());});q.push(...rq);}else q.push(...mix);
  if(!list.length&&!q.length){toast('Rien à revoir pour l\'instant 👍');return;}
  if(!q.length){p.diff=[];save();return;}
  openSession({mode:'practice',title:list.length?'Difficultés':'Entraînement varié',icon:'🩹',color:'#dc2626',queue:q,
    onEnd:()=>{const P=M();P.sessDay=new Date().toDateString();if(forced)P.diffLock=P.nSess;save();endScreen({bonus:0,perfect:false,noProf:true,confetti:false});}});
  S.adaptive=true;S.lean=true;S.diffMode=true;S.lesson=null;S.remedied=new Proxy({},{get:()=>1});S.acqNow=[];
  S.ids=[...new Set(q.map(x=>x.nid))];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));
  S.onItem=(s,ok)=>{if(s.cnt)return;s.cnt=1;const P=M();if(!s.dkey){setTimeout(save,0);return;}
    const x=P.diff.find(y=>y.k===s.dkey),clean=ok&&!(s.it&&s.it.penalty);if(!x){setTimeout(save,0);return;}
    if(clean){const now=Date.now();P.diff=P.diff.filter(y=>y.k!==s.dkey);toast('✅ Difficulté surmontée : '+NOT(x.id).n.title);
      // une réussite suffit pour l'effacer ; le chapitre revient en rappel dans 2 jours pour vérifier que ça tient
      const r=P.sr[x.id];if(r)r.d=Math.min(r.d||Infinity,now+2*DAY);}
    else{x.ok=0;x.n++;x.t=Date.now();}
    setTimeout(save,0);};};
window.startDiff=startDiff;
/* ---------- révision des fondamentaux : toutes les 10 séances (séances 6, 16, 26…) ----------
   10 exercices sur 10 notions de base différentes, déjà acquises ; à chaque fois d'autres notions
   et d'autres types d'exercices (on évite ceux des révisions précédentes). */
const FUND=['fr2','fr3','fr4','fr5','fr6','pp1','pp2','pc1','re1','pr1','mr1','mu1','ex1','pu1','pu2','pu3','rc1','dv1','fc1','eq1','ep1','py1','th1','tg1','pe1','ar1','vo1','an1','tr1','mo1','md1','pb1','fn1','fa1','vi1',
  's2n2','s2n4','s2c1','s2c2','s2f1','s2g1','s2g2','s2p1','p1a','p1c','p1d','p1f','p1h'];
function fundDue(){const p=M();return p.nSess>0&&p.nSess%10===5;}
function startFund(){const p=M();p.fund=p.fund||{};const now=Date.now();
  let pool=FUND.filter(id=>NOT(id)&&NOT(id).n.seq&&p.acq[id]&&!(noCol()&&isCol(id)));
  if(pool.length<10&&!noCol())pool=pool.concat(FUND.filter(id=>NOT(id)&&NOT(id).n.seq&&!pool.includes(id)&&LV(id)<=frontier()));
  // les notions les moins récemment révisées d'abord, un peu de hasard
  pool.sort((a,b)=>((p.fund[a]&&p.fund[a].t)||0)-((p.fund[b]&&p.fund[b].t)||0)||Math.random()-.5);
  const ids=pool.slice(0,10).sort(()=>Math.random()-.5);
  const q=ids.map(id=>{const n=NOT(id).n,L=n.seq.length,f=p.fund[id]||{u:[]};
    let c=[];for(let i=0;i<L;i++)if(!f.u.includes(i))c.push(i);if(!c.length){f.u=[];c=[...Array(L).keys()];}
    const i=pick(c);f.u.push(i);f.t=now;p.fund[id]=f;
    return {kind:'item',nid:id,label:'🧱 Fondamentaux · '+n.title+' ('+PARC[LV(id)].t+')',it:seqItem(id,i),review:true};});
  openSession({mode:'practice',title:'Révision des fondamentaux',icon:'🧱',color:'#0f766e',queue:q,onEnd:()=>{M().nSess++;M().sessDay=new Date().toDateString();save();endScreen({bonus:0,perfect:false,noProf:true,confetti:false});}});
  S.adaptive=true;S.lean=true;S.fund=true;S.lesson=null;S.daily2=true;S.remedied=new Proxy({},{get:()=>1});
  S.ids=[...new Set(ids)];S.before={};S.ids.forEach(x=>S.before[x]=mastery(x));S.acqNow=[];S.onItem=onItemL;}
const _toastM=toast;toast=function(t){if(S&&S.lean&&!/mémoire|enregistr|Difficulté/i.test(t))return;_toastM(t);};

/* ---------- accueil ---------- */
const _homeM=home;
home=function(){_homeM();const go=$('go');if(!go)return;const p=M(),id=current();
  const due=typeof diffDue==='function'&&diffDue(),revs=dueReviews(3).length;
  if(due){go.onclick=startLesson;return;}
  if(fundDue()){go.innerHTML=`<span class="go-k">🧱 Toutes les 10 séances</span><span class="go-t">Révision des fondamentaux <span class="go-a">→</span></span><span class="go-s">10 exercices sur 10 notions de base différentes</span>`;go.onclick=startLesson;return;}
  const dn=p.sessDay===new Date().toDateString();go.innerHTML=`<span class="go-k">${dn?'✅ Faite · encore une ?':'▶ Ma séance du jour'} · ${id?PARC[LV(id)].t.replace(' spécialité',''):''}</span><span class="go-t">${id?NOT(id).n.title:'Révisions'} <span class="go-a">→</span></span>`;
  go.onclick=startLesson;
  const lb=$('lvbar');if(lb){const SH={'6e':'6e','5e':'5e','4e':'4e','3e':'3e','Seconde':'2de','Première spécialité':'1re','Terminale spécialité':'Tle','Licence 1':'L1'};
    const dif=new Set((p.diff||[]).map(d=>d.id));
    const lv=PARC.map((s,i)=>{const ids=s.units.flatMap(realN).filter(x=>NOT(x)&&NOT(x).n.seq);const a=ids.filter(x=>p.acq[x]);return {i,t:s.t,n:ids.length,a:a.length,r:ids.filter(x=>dif.has(x)).length,ok:a.filter(x=>!dif.has(x)).length};});
    const lvA=lv.filter(x=>x.n),cur=id?LV(id):lvA[lvA.length-1].i,ca=lv[cur];
    let val=null;for(const x of lvA){if(x.ok/x.n>=.8)val=x;else break;}   // niveau validé : tous les niveaux jusque-là maîtrisés à 80 % au moins, sans difficulté
    const tot=lvA.reduce((s,x)=>s+x.n,0),okT=lvA.reduce((s,x)=>s+x.ok,0),rT=lvA.reduce((s,x)=>s+x.r,0);
    const seg=x=>!x.n?`<div style="flex:1;height:12px;border-radius:6px;border:1.5px dashed #c4bfd9;box-sizing:border-box"></div>`:
      `<div onclick="lvInfo(${x.i})" style="flex:1;height:12px;border-radius:6px;background:#e9e5f5;overflow:hidden;display:flex;cursor:pointer;${x.i===cur?'outline:2px solid #7c3aed;outline-offset:1px;':''}"><i style="height:100%;width:${x.ok/x.n*100}%;background:#22c55e"></i><i style="height:100%;width:${x.r/x.n*100}%;background:#ef4444"></i></div>`;
    lb.innerHTML=`<div style="background:#fff;border-radius:16px;padding:10px 12px 8px;margin:6px 0 10px;box-shadow:0 2px 10px rgba(30,27,75,.08)">
     <div style="display:flex;justify-content:space-between;align-items:baseline;font-weight:800"><span>🎯 Niveau validé : <span style="color:#16a34a">${val?val.t.replace(' spécialité',''):'—'}</span></span><span style="color:#16a34a">${Math.round(okT/tot*100)} %</span></div>
     <div style="font-size:13px;font-weight:700;color:#7c3aed;margin-top:2px">En cours : ${ca.t.replace(' spécialité','')} · ${ca.a} / ${ca.n} chapitres</div>
     <div style="display:flex;gap:3px;margin:7px 0 3px">${lv.map(seg).join('')}</div>
     <div style="display:flex;gap:3px;font-size:11px;font-weight:700;color:#8b86a3">${lv.map(x=>`<div style="flex:1;text-align:center;${x.i===cur?'color:#7c3aed':''}">${SH[x.t]||x.t}</div>`).join('')}</div>
     <div style="font-size:12px;color:#64748b;margin-top:4px"><span style="color:#16a34a">■</span> maîtrisé · <span style="color:#ef4444">■</span> en difficulté${rT?` (${rT} chapitre${rT>1?'s':''})`:''} · <span style="color:#a8a3c0">■</span> à faire</div></div>`;}
  window.lvInfo=i=>{const P=M(),s=PARC[i],ids=s.units.flatMap(realN).filter(x=>NOT(x)&&NOT(x).n.seq),D=(P.diff||[]);
    const row=x=>{const d=D.filter(y=>y.id===x);return `<div style="padding:6px 0;border-bottom:1px solid #eee">${d.length?'🟥':P.acq[x]?'🟩':'⬜'} <b>${NOT(x).n.title}</b>${((P.elo||{}).u||{})[x]!=null?` <span style="float:right;color:#6d28d9;font-weight:700">${f20(eloLvl([x]))}/20</span>`:''}${d.length?`<div style="font-size:.85em;color:#b91c1c;margin-left:1.6em">${d.length} exercice${d.length>1?'s':''} raté${d.length>1?'s':''} <a href="#" onclick="event.preventDefault();lvDrop('${x}',${i})" style="color:#64748b;margin-left:6px">retirer (erreur de frappe)</a></div>`:''}</div>`;};
    window.lvDrop=(x,i)=>{const P=M();P.diff=P.diff.filter(y=>y.id!==x);save();home();lvInfo(i);};
    sheet(`<div class="rcard"><div class="rc-t">${s.t}</div><div style="font-size:.9em;color:#64748b;margin-bottom:6px">🟩 maîtrisé · 🟥 en difficulté (raté en séance ou en rappel) · ⬜ à faire</div>${ids.map(row).join('')}${ids.some(x=>D.some(y=>y.id===x))?`<button class="cta" style="margin-top:10px;background:#dc2626" onclick="$('sheetw').classList.remove('open');startDiff()">🩹 S'entraîner sur mes difficultés</button>`:''}<div style="font-size:.85em;color:#64748b;margin-top:8px">Un exercice rouge repasse au vert après 2 réussites sans aide, à deux jours différents.</div></div>`);};
  const pp=$('ppath');if(pp){let lv=id?LV(id):PARC.length-1;if(!id){while(lv>0&&!PARC[lv].units.flatMap(realN).some(x=>NOT(x)&&NOT(x).n.seq))lv--;}
    const tot=ORDER().length,acq=ORDER().filter(x=>p.acq[x]).length;
    const sec=PARC[lv],ids=sec.units.flatMap(realN).filter(x=>NOT(x)&&NOT(x).n.seq),a=ids.filter(x=>p.acq[x]).length;
    pp.innerHTML=`<div class="pcard">
     ${p.diff.length?`<button class="hdiff" style="margin:0 0 12px" onclick="startDiff()">🩹 ${p.diff.length} exercice${p.diff.length>1?'s':''} raté${p.diff.length>1?'s':''} à revoir →</button>`:''}
     <div class="hgrid" style="margin-top:0">
       <button onclick="openLecons()"><span>🎛️</span><b>Leçons à manipuler</b></button>
       <button onclick="openFiches()"><span>📚</span><b>Fiches de cours</b></button>
       <button onclick="openGames()"><span>🎲</span><b>Jeux</b></button>
       <button onclick="openTest()"><span>🧭</span><b>Test de niveau</b></button>
     </div></div>`;}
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
endScreen=function(o){const id=S&&S.lesson,lean=S&&S.lean,acqNow=S&&S.acqNow||[],nq=S?S.nq:0,miss=S?[...S.missed].length:0;const r=_endM(o);
  if(lean){try{const nx=current();$B().innerHTML=`<div class="end" style="padding-top:2em"><h2>${nq-miss} / ${nq}</h2><p class="muted">du premier coup</p>
    ${acqNow.length?`<p>✅ Acquis : <b>${acqNow.map(x=>NOT(x).n.title).join(', ')}</b></p>`:''}
    <p>Prochaine séance : <b>${fundDue()?'révision des fondamentaux':(typeof diffDue==='function'&&diffDue())?'vider tes difficultés':nx?NOT(nx).n.title:'révisions'}</b></p>${M().diff.length?`<p class="muted">🩹 ${M().diff.length} difficulté${M().diff.length>1?'s':''} en attente</p>`:''}</div>`;cta('Retour',closeSession);}catch(e){}return r;}try{document.querySelectorAll('.row .box').forEach(b=>{if(/XP\s*$/.test(b.textContent))b.remove();});document.querySelectorAll('.unlock').forEach(u=>{if(/XP/.test(u.textContent))u.remove();});}catch(e){}
  if(id){try{const p=M(),nx=current(),el=[...document.querySelectorAll('p.muted')].find(x=>/Demain|difficult|séance/i.test(x.textContent));
    const t=acquired(id)?`✅ « ${NOT(id).n.title} » est acquise. Prochaine séance : ${nx?'nouvelle notion « '+NOT(nx).n.title+' »':'révisions'}.`
      :`Prochaine séance : on continue « ${NOT(id).n.title} »${p.err[id]?', avec un nouvel exemple résolu':''}.`;
    if(el)el.textContent=t;}catch(e){}}
  return r;};

/* styles */
const css=document.createElement('style');css.textContent=`.sit{font-size:19px;line-height:1.45}.say{background:#f0fdf4;color:#14532d;border-radius:14px;padding:10px 12px;font-size:17px}
.given{margin-top:10px;background:#f5f3ff;border:2px dashed #c4b5fd;border-radius:14px;padding:10px 12px;font-size:16px;line-height:1.4}.gv-h{font-weight:800;color:#5b21b6;margin-bottom:4px}
.exs .rcard{margin-top:4px}#sXp,#sLvl,.goal,#nxt,.tier,.gl{display:none!important}.fb h3 small{display:none}`;document.head.appendChild(css);
/* pour la séance express (js/express.js) */
window._METH={M,current,dueReviews,reviewItem,soloBlock,onItemL,noCol,isCol};
})();
