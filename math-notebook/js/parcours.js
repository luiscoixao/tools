/* =====================================================================
   PARCOURS façon Duolingo / Khan Academy :
   sections → unités → leçons, du début du collège jusqu'à la Terminale.
   - progression propre au parcours (st.pp), indépendante des îles
   - test de placement au départ
   - une leçon ne s'ouvre que si la précédente est MAÎTRISÉE (4/5 sans aide)
   - chaque séance mélange la notion du jour et des rappels des notions passées
   Une notion préfixée par « ~ » est annoncée mais pas encore écrite.
   ===================================================================== */
Object.assign(TILE,{nbr:{tex:'3{,}9>3{,}15',alt:'3,9 > 3,15'},rel:{tex:'-3+8',alt:'−3+8'},fra:{tex:'\\tfrac{1}{4}+\\tfrac{1}{3}',alt:'¼+⅓'},prp:{tex:'\\tfrac{a}{b}=\\tfrac{c}{x}',alt:'a/b = c/x'},lit:{tex:'k(a+b)',alt:'k(a+b)'},tha:{tex:'\\cos\\alpha',alt:'cos α'}});

const PARC=[
 {t:'6e',sub:'Collège · début de cycle',ic:'🌱',c:['#4ade80','#16a34a','#14532d'],units:[
  {t:'Sens des fractions',n:['fr1','fr2']},
  {t:'Proportionnalité et pourcentages',n:['pp1','pc1']},
  {t:'Périmètres et aires',n:['pe1','ar1']},
  {t:'Angles et symétrie',n:['an1','sy1']},
 ]},
 {t:'5e',sub:'Collège',ic:'🌿',c:['#34d399','#059669','#064e3b'],units:[
  {t:'Nombres relatifs',n:['re1']},
  {t:'Priorités de calcul',n:['pr1']},
  {t:'Comparer et additionner des fractions',n:['fr3','fr4']},
  {t:'Multiples et diviseurs',n:['mu1']},
  {t:'Premières expressions littérales',n:['ex1']},
  {t:'Quatrième proportionnelle',n:['pp2']},
  {t:'Triangles et parallélogrammes',n:['tr1','pa1']},
  {t:'Volumes',n:['vo1']},
  {t:'Moyenne',n:['mo1']},
  {t:'Probabilités',n:['pb1']},
 ]},
 {t:'4e',sub:'Collège',ic:'🌳',c:['#2dd4bf','#0d9488','#134e4a'],units:[
  {t:'Multiplier et diviser des relatifs',n:['rel2']},
  {t:'Multiplier et diviser des fractions',n:['fr5','fr6']},
  {t:'Puissances',n:['pui1','pui2','pui3']},
  {t:'Racine carrée',n:['rac1']},
  {t:'Développer',n:['lit2']},
  {t:'Équations du premier degré',n:['alg1']},
  {t:'Pythagore',n:['geo1']},
  {t:'Vitesses et échelles',n:['prp3']},
  {t:'Médiane et étendue',n:['sta2']},
 ]},
 {t:'3e',sub:'Collège · brevet',ic:'🏞️',c:['#22d3ee','#0891b2','#164e63'],units:[
  {t:'Factoriser',n:['lit3','alg2']},
  {t:'Équations produit',n:['alg3']},
  {t:'Thalès',n:['tha1']},
  {t:'Trigonométrie',n:['tha2']},
  {t:'Fonctions linéaires et affines',n:['fon1','fon2']},
  {t:'Quartiles',n:['~Quartiles et boîtes à moustaches']},
 ]},
 {t:'Seconde',sub:'Les outils du lycée',ic:'🏝️',c:['#38bdf8','#0284c7','#0c4a6e'],units:[
  {t:'Les ensembles de nombres',n:['ens1','ens2','ens3']},
  {t:'Racines et évolutions',n:['rac2','rac3','pct2','pct3']},
  {t:'Fonctions',n:['~Les fonctions de référence','~Les inéquations']},
  {t:'Vecteurs et droites',n:['mat1','mat2','~Équations de droites','~Systèmes d\'équations']},
  {t:'Statistiques et probabilités',n:['sta3','pro1','~Échantillonnage']},
 ]},
 {t:'Première spécialité',sub:'Le cœur du programme',ic:'🌋',c:['#fb923c','#ea580c','#7c2d12'],units:[
  {t:'Second degré',n:['fon3','~La forme canonique']},
  {t:'Suites',n:['sui1','sui2','sui3']},
  {t:'Dérivation',n:['ana1','ana2','ana3']},
  {t:'Exponentielle',n:['exp1','exp2']},
  {t:'Trigonométrie',n:['tri1','tri2','tri3']},
  {t:'Produit scalaire et probabilités',n:['mat3','pro2','pro3']},
 ]},
 {t:'Terminale spécialité',sub:'Objectif bac',ic:'🏔️',c:['#c084fc','#9333ea','#581c87'],units:[
  {t:'Logarithme',n:['exp3','~Équations et inéquations avec ln']},
  {t:'Intégrales',n:['int1','int2','int3']},
  {t:'Limites et continuité',n:['~Limites de fonctions','~Continuité','~Convexité']},
  {t:'Suites et récurrence',n:['~Le raisonnement par récurrence','~Limites de suites']},
  {t:'Dénombrement et lois',n:['~Dénombrement','~La loi des grands nombres']},
  {t:'Espace et équations différentielles',n:['~Géométrie dans l\'espace','~Équations différentielles']},
 ]},
 {t:'Licence 1',sub:'Pour aller plus loin',ic:'🎓',c:['#f472b6','#db2777','#831843'],units:[
  {t:'Logique et ensembles',n:['~Logique et quantificateurs','~Ensembles et applications']},
  {t:'Nombres complexes',n:['~La forme algébrique','~La forme exponentielle']},
  {t:'Algèbre linéaire',n:['~Systèmes et matrices','~Espaces vectoriels']},
  {t:'Analyse',n:['~Suites réelles','~Développements limités','~Séries']},
 ]},
];
const soon=id=>id[0]==='~'||!NOT(id);
const realN=u=>u.n.filter(id=>!soon(id));
const LV=['Nouvelle','Découverte','En cours','Maîtrisée'];
function PP(){st.pp=st.pp||{};st.pp.m=st.pp.m||{};st.pp.last=st.pp.last||{};return st.pp;}
const lvl=id=>PP().m[id]||0;
const mastered=id=>lvl(id)>=3;
const pStarted=()=>true;
function pathOrder(){return PARC.flatMap((s,si)=>s.units.flatMap((u,ui)=>realN(u).map(id=>({id,si,ui}))));}
function pathNext(){const o=pathOrder().find(x=>!mastered(x.id));return o?{...o,lvl:lvl(o.id)}:null;}
function stepLabel(x){return x?(x.lvl?'🎯 ':'📘 ')+NOT(x.id).n.title:'';}
function parcStats(){let d=0,t=0;PARC.forEach(s=>s.units.forEach(u=>u.n.forEach(id=>{t++;if(!soon(id)&&(mastery(id)??0)>=.8)d++;})));return {d,t,pc:Math.round(d/t*100)};}
const lvBar=v=>`<span class="plv">${[1,2,3].map(k=>`<i class="${k<=v?'on':''}"></i>`).join('')}</span>`;

/* ---------- rappels mélangés : notions déjà vues, les moins récemment travaillées d'abord ---------- */
function mixPool(id,n){const ord=pathOrder().map(x=>x.id),i=ord.indexOf(id);
  const prev=ord.slice(0,i<0?ord.length:i).filter(x=>lvl(x)>=1),L=PP().last;
  return shuffle(prev).sort((a,b)=>(L[a]||'').localeCompare(L[b]||'')).slice(0,n);}
const mixItem=id=>({kind:'item',nid:id,mix:1,label:'🔀 Rappel · '+NOT(id).n.title,gen:{fmts:['qcm','input','tf']}});
/* on compte les réponses justes du premier coup, sans indice, sur la notion visée */
function track(target){S.track={id:target,n:0,ok:0};
  S.onItem=(s,ok)=>{if(s.nid)PP().last[s.nid]=dayStr(new Date());if(s.nid!==target||s.mix||s.cnt)return;s.cnt=1;S.track.n++;if(ok&&!(s.it&&s.it.penalty))S.track.ok++;};}

function startStep(x){if(!x)return;x.lvl?startMastery(x.id):startPathLesson(x.id);}
/* 1re fois : la leçon complète (accroche, règle, exemple guidé, exercices) + 2 rappels */
function startPathLesson(id){
  const o=NOT(id);startNotion(o.c,o.c.notions.indexOf(o.n));if(!S)return;
  S.parc=id;S.ptype='lesson';track(id);
  const mx=mixPool(id,3).map(mixItem);
  mx.forEach((m,j)=>{const idx=S.queue.map((x,i)=>x.kind==='item'&&x.nid===id?i:-1).filter(i=>i>=0);if(idx.length)S.queue.splice(idx[Math.min(idx.length-1,1+j*2)]+1,0,m);});
  S.nq=S.queue.filter(x=>x.kind==='item').length;
}
/* ensuite : séance « objectif maîtrise » = 5 questions sur la notion + 3 rappels mélangés */
function startMastery(id){
  const o=NOT(id),mx=mixPool(id,4).map(mixItem);
  const T=k=>({kind:'item',nid:id,label:'🎯 Objectif maîtrise',gen:{fmts:k<2?['qcm','input']:['input','qcm','tf'],boost:k>=3?1:0}});
  const q=[];for(let k=0;k<5;k++){q.push(T(k));if(mx[k])q.push(mx[k]);}
  openSession({mode:'practice',title:o.n.title,icon:o.c.icon,color:o.c.c[1],chap:o.c.key,queue:q,
    onEnd:()=>endScreen({bonus:15,perfect:true})});
  S.parc=id;S.ptype='mastery';track(id);
}
function remedyHTML(id){
  const o=NOT(id),e=o.n.ex?(typeof o.n.ex==='function'?o.n.ex():o.n.ex):null,tips=topMis(id).slice(0,2);
  return `<div class="prof"><div class="prof-h">🧑‍🏫 Je t'explique autrement</div>${ALT[id]||o.n.rule}</div>`+
   (e?`<div class="prof"><div class="prof-h">👣 Un exemple corrigé</div><p><b>${e.title}</b></p>${e.lines.map(l=>`<div class="exs on">${l}</div>`).join('')}</div>`:'')+
   (tips.length?`<div class="prof"><div class="prof-h">⚠️ Ton erreur la plus fréquente</div>${tips.map(t=>`<p>${t.msg||t}</p>`).join('')}</div>`:'');
}

/* ---------- fins de séance ---------- */
const _endScreenP=endScreen;
endScreen=function(o){
  let bind=null;
  if(S&&S.parc&&S.track&&(S.ptype==='lesson'||S.ptype==='mastery')){
    const id=S.parc,t=S.track,r=t.n?t.ok/t.n:0,before=lvl(id);
    let nl=S.ptype==='lesson'?Math.max(before,(r>=1&&t.n>=4)?3:r>=.6?2:1):(r>=.8?3:r>=.6?Math.max(before,2):1);
    if(before>=3)nl=3;
    const up=nl>=3&&before<3,a0=o.after;
    const nx0=pathOrder().find(x=>x.id!==id&&!mastered(x.id));
    o=Object.assign({},o,{after:s=>{if(a0)a0(s);PP().m[id]=nl;PP().pl=1;st.pday=dayStr(new Date());if(up)srsAdd(genFor(id,['qcm']),today()+1);},
      btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});
    const score=`<p class="muted">Notion « ${NOT(id).n.title} » : <b>${t.ok}/${t.n}</b> du premier coup, sans indice.</p>`;
    if(nl>=3){
      o.title=up?'Notion maîtrisée !':o.title;o.emoji=up?'🏅':o.emoji;
      o.extra=score+`<div class="unlock lvup">${lvBar(3)} <b>Maîtrisée</b>${up&&nx0?`<br>🔓 Leçon suivante débloquée : <b>${NOT(nx0.id).n.title}</b>`:''}</div>`;
    }else{
      o.title=nl===2?'Presque acquis !':'Pas encore acquis';o.emoji=nl===2?'💪':'🧑‍🏫';o.confetti=false;o.noStars=true;
      o.extra=score+`<div class="unlock">${lvBar(nl)} <b>${LV[nl]}</b><br>Pour passer à la suite, il faut <b>4 bonnes réponses sur 5</b>, sans indice. On n'avance que sur du solide !</div>`+
        remedyHTML(id)+`<button class="prow" id="pRetry">🎯 Réessayer maintenant</button><button class="prow" id="pLesson">📘 Revoir la leçon complète</button><p class="muted">Ou reviens demain : la nuit aide à fixer ce qu'on vient d'apprendre.</p>`;
      bind=()=>{const a=$('pRetry'),b=$('pLesson');if(a)a.onclick=()=>{closeSession();startMastery(id);};if(b)b.onclick=()=>{closeSession();startPathLesson(id);};};
    }
  }else if(S&&S.daily&&S.mode==='review'){
    const nx=pathNext();
    if(nx)o=Object.assign({},o,{btn:'▶ Continuer : '+stepLabel(nx),btnFn:()=>{closeSession();startStep(nx);}});
  }
  if(S&&S.adaptive){
    const ids=S.ids,bef=S.before,aft={};ids.forEach(id=>aft[id]=mastery(id));
    const t=id=>NOT(id).n.title,pct=v=>v==null?'–':Math.round(v*100)+' %';
    const newM=ids.filter(id=>(bef[id]??0)<.8&&(aft[id]??0)>=.8),up=ids.filter(id=>!newM.includes(id)&&(aft[id]??0)>(bef[id]??.35)+.001),down=ids.filter(id=>(aft[id]??0)<(bef[id]??.35)-.001);
    const nx=dailyPlan(),a1=o.after;
    o=Object.assign({},o,{title:'Séance terminée !',
      after:s=>{if(a1)a1(s);st.pday=dayStr(new Date());},
      extra:`<div class="prof"><div class="prof-h">📊 Ce que l'appli a appris sur toi aujourd'hui</div>`+
        (newM.length?`<p>🏅 <b>Maîtrisé :</b> ${newM.map(t).join(', ')}</p>`:'')+
        (up.length?`<p>📈 <b>En progrès :</b> ${up.map(id=>`${t(id)} (${pct(bef[id])} → ${pct(aft[id])})`).join(', ')}</p>`:'')+
        (down.length?`<p>⚠️ <b>À retravailler :</b> ${down.map(t).join(', ')} : ces notions reviendront demain, expliquées autrement.</p>`:'')+
        `</div><p class="muted">Demain : ${planText(nx).join(' · ')||'révisions'}</p>`,
      btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});
  }
  const r=_endScreenP(o);
  try{math($B());}catch(e){}
  if(bind)bind();
  return r;
};

/* ---------- test de placement (section collège : 2 questions par unité) ---------- */
function startPlacement(){
  const q=[];PARC[0].units.forEach((u,ui)=>{const a=shuffle(realN(u));if(!a.length)return;[a[0],a[1%a.length]].forEach(id=>q.push({kind:'item',nid:id,unit:ui,label:'🎯 Placement · '+u.t,gen:{fmts:['qcm','input']}}));});
  openSession({mode:'test',title:'🎯 Test de placement',icon:'🎯',color:'#16a34a',queue:q,onEnd:()=>{
    const res=PARC[0].units.map((u,ui)=>({u,ui,p:S.pl[ui]||{n:0,ok:0}}));
    const ok=res.filter(x=>x.p.n&&x.p.ok===x.p.n);
    endScreen({title:'Test de placement terminé',emoji:'🎯',noStars:true,bonus:20,
      after:()=>{PP().pl=1;ok.forEach(x=>realN(x.u).forEach(id=>{PP().m[id]=3;}));},
      extra:`<div class="prof"><div class="prof-h">Ton bilan</div>${res.map(x=>`<p>${x.p.n&&x.p.ok===x.p.n?'✅':'📘'} ${x.u.t} <small>(${x.p.ok}/${x.p.n})</small></p>`).join('')}</div><p class="muted">Les unités réussies sans faute sont validées. Tu commences à la première unité à travailler.</p>`,
      btn:'🏠 Voir mon parcours',btnFn:()=>{closeSession();showTab('learn');}});}});
  S.pl={};S.onItem=(s,ok)=>{if(s.unit==null||s.cnt)return;s.cnt=1;const p=S.pl[s.unit]=S.pl[s.unit]||{n:0,ok:0};p.n++;if(ok&&!(s.it&&s.it.penalty))p.ok++;};
}

/* ---------- « Je connais : tester » : contrôle d'unité pour la valider d'un coup ---------- */
function startUnitCheck(si,ui){
  const s=PARC[si],u=s.units[ui],ids=shuffle(realN(u));if(!ids.length)return;
  const q=[];for(let k=0;k<8;k++){const id=ids[k%ids.length];q.push({kind:'item',label:'👑 Contrôle · '+u.t,nid:id,gen:{fmts:['qcm','input','tf'],boost:1}});}
  openSession({mode:'boss',title:u.t+' · Contrôle',icon:s.ic,color:s.c[1],chap:NOT(ids[0]).c.key,queue:q,lives:2,
    onEnd:()=>{
      if(S.lives<=0){endScreen({title:'Pas encore cette fois !',emoji:'💪',noStars:true,noCount:true,confetti:false,
        extra:'<p>Pour valider une unité d\'un coup, il faut au plus 1 erreur sur 8. Fais plutôt les leçons une par une : tu avanceras sur du solide.</p>',btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});return;}
      const sk=realN(u).filter(id=>!mastered(id));
      endScreen({title:'Unité validée !',emoji:'👑',bonus:40,
        after:()=>{PP().pl=1;realN(u).forEach(id=>{PP().m[id]=3;});},
        extra:sk.length?`<div class="unlock lvup">⏩ ${sk.length} leçon${sk.length>1?'s':''} validée${sk.length>1?'s':''} d'un coup : tu les maîtrisais déjà !</div>`:`<div class="unlock lvup">👑 Unité « ${u.t} » maîtrisée</div>`,
        btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});}});
}

/* ---------- la séance du jour : révisions dues, puis la leçon (ou l'objectif maîtrise) ---------- */
/* révisions du parcours : uniquement les notions déjà vues dans le parcours (jamais au-delà) */
const pathDue=()=>srsDue().filter(e=>e.it&&e.it.nid&&!soon(e.it.nid)&&lvl(e.it.nid)>=1);
function startPathReview(){
  const due=shuffle(pathDue()).slice(0,6);if(!due.length)return false;
  openSession({mode:'review',title:'🧠 Révisions',color:'#e11d48',queue:due.map(e=>({kind:'item',srs:e,nid:e.it.nid,label:'🧠 Rappel · '+NOT(e.it.nid).n.title,it:vary({...e.it})})),
    onEnd:()=>endScreen({title:'Révisions terminées',emoji:'🧠',bonus:10})});
  S.daily=true;return true;
}
/* =====================================================================
   MOTEUR ADAPTATIF : une seule séance quotidienne de ~5 min (10 questions).
   En coulisses, l'appli estime la maîtrise de chaque notion (st.m, mise à jour
   à chaque réponse) et compose la séance :
   - 1 à 2 notions « en cours » (vues, pas encore maîtrisées), dans l'ordre du programme
   - 1 notion nouvelle quand les notions en cours avancent bien (avec sa règle et un exemple)
   - des rappels des notions maîtrisées, les plus anciennes d'abord (mémoire espacée)
   Les questions sont mélangées et leur difficulté suit la maîtrise de chaque notion.
   ===================================================================== */
const seqPos=id=>((PP().pos||{})[id]||0);
/* maîtrisée = maîtrise estimée ≥ 80 % ET, pour une séquence rédigée, au moins 70 % de la séquence réussie */
const isM=id=>{if(st.pp&&st.pp.acq&&st.pp.acq[id])return true;if((mastery(id)??0)<.8)return false;const n=NOT(id)&&NOT(id).n;return !n||!n.seq||seqPos(id)>=Math.ceil(.7*n.seq.length);};
const seenN=id=>mastery(id)!=null;
/* La séance pioche dans 5 domaines à la fois : les 5 premières unités du programme
   pas encore maîtrisées (nombres, relatifs, fractions, proportions, puissances…),
   une notion par domaine. Jamais une séance sur un seul thème. */
function dailyPlan(){
  const Lst=PP().last,units=[];
  // niveau en cours : le premier niveau (6e, 5e…) qui contient une notion non acquise ; on travaille TOUT ce niveau
  const lvl=PARC.find(s=>s.units.some(u=>realN(u).some(id=>!isM(id))))||PARC[PARC.length-1];
  lvl.units.forEach(u=>{const r=realN(u);if(r.length)units.push(r);});
  // une notion dont presque tous les exercices ont déjà été vus aujourd'hui laisse la place à une autre
  // (séances illimitées : on avance dans le domaine, puis dans les autres domaines, puis au niveau suivant)
  const tired=id=>{const n=NOT(id).n;if(!n.seq)return false;const VV=window.VAR&&VAR[id]||{},sh=shownToday().ids[id]||[];
    return n.seq.filter((_,i)=>VV[i]||!sh.includes(i)).length<2;};
  const lt=id=>(PP().lastT||{})[id]||0;
  const firstOk=r=>r.filter(id=>!isM(id)).find(id=>!tired(id));
  let front=units.map(firstOk).filter(Boolean);
  for(let li=PARC.indexOf(lvl)+1;front.length<5&&li<PARC.length;li++)
    PARC[li].units.forEach(u=>{const id=firstOk(realN(u));if(id&&front.length<5)front.push(id);});
  const old=id=>Lst[id]||'';
  const all=PARC.flatMap(s=>s.units.flatMap(realN));
  // rappels espacés : au plus 2, seulement des notions acquises qui n'ont pas été vues depuis au moins 20 h
  const rev=all.filter(id=>isM(id)&&!tired(id)&&Date.now()-lt(id)>20*3600e3).sort((x,y)=>lt(x)-lt(y)||(mastery(x)-mastery(y))).slice(0,2);
  // 10 questions : 4 ou 5 notions du niveau (2 questions chacune) + rappels
  const maxCore=rev.length?4:5;
  // notions déjà vues : les moins récemment travaillées d'abord (rotation sur tout le niveau)
  const work=front.filter(seenN).sort((x,y)=>lt(x)-lt(y)||mastery(x)-mastery(y)).slice(0,maxCore-1);
  const struggling=work.some(id=>mastery(id)<.45);
  const fresh=front.filter(id=>!seenN(id)).slice(0,Math.max(1,Math.min(struggling?1:3,maxCore-work.length)));
  return {work,fresh,rev};
}
function planText(p){const t=id=>NOT(id).n.title;const a=[];
  if(p.fresh.length)a.push('🆕 '+p.fresh.map(t).join(', '));if(p.work.length)a.push('📈 '+p.work.map(t).join(', '));if(p.rev.length)a.push('🔁 rappels');return a;}

/* exercices rédigés déjà proposés aujourd'hui (pour ne pas reproposer les mêmes si on refait une séance) */
function shownToday(){const d=dayStr(new Date());const p=PP();if(!p.shown||p.shown.d!==d)p.shown={d,ids:{}};return p.shown;}
/* choisit le prochain exercice d'une séquence : à partir de la position atteinte, en sautant ceux déjà vus
   aujourd'hui ou déjà pris dans la séance ; en rappel, un exercice au hasard dans la seconde moitié */
function pickSeq(id,used,review){
  const L=NOT(id).n.seq.length,seen=(shownToday().ids[id]||[]),u=used[id]=used[id]||[];
  const VV=window.VAR&&VAR[id]||{};
  // un exercice à variantes peut revenir (avec d'autres nombres) ; un exercice fixe, une fois par jour
  const free=i=>!u.includes(i)&&(VV[i]||!seen.includes(i));
  let c=[];
  if(!review)for(let i=seqPos(id);i<L;i++)if(free(i)){c=[i];break;}
  if(!c.length){c=[];for(let i=Math.floor(L/2);i<L;i++)if(free(i))c.push(i);}
  if(!c.length){for(let i=0;i<L;i++)if(!u.includes(i))c.push(i);}
  if(!c.length)c=[ri(0,L-1)];
  const i=review||c.length>1?pick(c):c[0];u.push(i);return i;
}
function startDaily(){
  const p=dailyPlan(),groups=[];
  const core=p.fresh.length+p.work.length;
  // 10 questions : 2 à 4 par notion du jour selon leur nombre, le reste en rappels (1 par notion)
  let per=core?Math.max(2,Math.min(3,Math.ceil((10-Math.min(p.rev.length,3))/core))):0;
  const rv=p.rev.slice(0,Math.max(0,10-per*core));
  if(rv.length+per*core<10&&core)per=Math.min(4,Math.ceil((10-rv.length)/core));
  p.fresh.forEach((id,i)=>groups.push({id,tag:'🆕',n:per,fresh:1,first:i===0}));
  p.work.forEach(id=>groups.push({id,tag:'📈',n:per}));
  rv.forEach(id=>groups.push({id,tag:'🔁',n:1}));
  if(!groups.length)return startPractice(pick(CH));
  // jamais plus de 10 questions
  for(let tot=groups.reduce((a,g)=>a+g.n,0);tot>10;tot--){const g=groups.filter(g=>g.n>1).sort((x,y)=>y.n-x.n)[0];if(!g)break;g.n--;}
  const q=[],left=groups.map(g=>({...g,k:0}));let last=null,guard=0;const used={};
  // ordre de départ varié
  left.sort(()=>Math.random()-.5);
  while(left.some(g=>g.k<g.n)&&guard++<80){
    const cand=left.filter(g=>g.k<g.n).sort((x,y)=>(x.id===last)-(y.id===last)||(y.n-y.k)-(x.n-x.k)||Math.random()-.5);
    const g=cand[0],o=NOT(g.id);
    if(o.n.seq){const idx=pickSeq(g.id,used,g.tag==='🔁');
      q.push({kind:'item',nid:g.id,label:g.tag+' '+o.n.title,it:seqItem(g.id,idx)});}
    else q.push({kind:'item',nid:g.id,label:g.tag+' '+o.n.title,gen:{fmts:g.fresh&&g.k<1?['qcm']:['qcm','input','tf']}});
    g.k++;last=g.id;
  }
  const ids=[...new Set(groups.map(g=>g.id))];
  openSession({mode:'practice',title:'Séance du jour',icon:'📅',color:'#7c3aed',queue:q,onEnd:()=>endScreen({bonus:20,perfect:true})});
  S.adaptive=true;S.remedied=new Proxy({},{get:()=>1});S.ids=ids;S.before={};ids.forEach(id=>S.before[id]=mastery(id));
  /* « déjà acquis » : 2 bonnes réponses du premier coup, sans aide, sur une notion pas encore maîtrisée
     → elle est validée et ses questions restantes passent à la notion suivante du même domaine */
  S.fast={};S.usedQ=used;
  S.onItem=(s,ok)=>{
    if(!s.nid)return;PP().last[s.nid]=dayStr(new Date());(PP().lastT=PP().lastT||{})[s.nid]=Date.now();
    if(s.it&&s.it.seqIdx!=null){const sh=shownToday();(sh.ids[s.nid]=sh.ids[s.nid]||[]).includes(s.it.seqIdx)||sh.ids[s.nid].push(s.it.seqIdx);}
    setTimeout(save,0);
    if(s.cnt)return;s.cnt=1;
    const clean=ok&&!(s.it&&s.it.penalty);
    if(s.it&&s.it.seqIdx!=null){const pp=PP();pp.pos=pp.pos||{};pp.stk=pp.stk||{};pp.acq=pp.acq||{};pp.miss=pp.miss||{};
      const id=s.nid,L=NOT(id).n.seq.length,was=!!pp.acq[id];
      // série de réussites conservée d'une séance à l'autre
      pp.stk[id]=clean?(pp.stk[id]||0)+1:0;
      if(!clean){ if(was){pp.miss[id]=(pp.miss[id]||0)+1;if(pp.miss[id]>=2){delete pp.acq[id];pp.miss[id]=0;st.m[id]=Math.min(st.m[id]??.5,.6);}} return;}
      pp.miss[id]=0;
      // réussite : on avance ; dès la 2e réussite d'affilée on saute un exercice
      pp.pos[id]=Math.max(seqPos(id),s.it.seqIdx+1+(pp.stk[id]>=2?1:0));
      // 3 réussites d'affilée (même sur plusieurs séances) ou fin des exercices : notion acquise, on passe à la suite
      if(!was&&(pp.stk[id]>=3||seqPos(id)>=L)){
        pp.acq[id]=1;pp.pos[id]=Math.max(seqPos(id),Math.ceil(.7*L));st.m[id]=Math.max(st.m[id]??0,.85);
        const nx=nextAfter(id);
        if(nx){S.queue.forEach((x,i)=>{if(i>0&&x.kind==='item'&&x.nid===id){x.nid=nx;x.label='🆕 '+NOT(nx).n.title;
            const nn=NOT(nx).n;if(nn.seq){x.it=seqItem(nx,pickSeq(nx,S.usedQ));}else{delete x.it;x.gen={fmts:['qcm','input']};}}});
          if(!S.ids.includes(nx)){S.ids.push(nx);S.before[nx]=mastery(nx);}}
        toast('✅ Acquis : '+NOT(id).n.title);return;}
      S.queue.forEach((x,i)=>{if(i>0&&x.kind==='item'&&x.nid===id&&x.it&&x.it.seqIdx!=null)x.it=seqItem(id,pickSeq(id,S.usedQ));});
      return;}
    const f=S.fast[s.nid]=S.fast[s.nid]||{n:0,ok:0};f.n++;if(clean)f.ok++;
    if(f.n===2&&f.ok===2&&(S.before[s.nid]??0)<.8){
      st.m[s.nid]=Math.max(st.m[s.nid]??0,.85);
      const nx=nextAfter(s.nid);
      if(nx){S.queue.forEach((x,i)=>{if(i>0&&x.kind==='item'&&x.nid===s.nid&&!x.it){x.nid=nx;x.label='🆕 '+NOT(nx).n.title;}});
        if(!S.ids.includes(nx)){S.ids.push(nx);S.before[nx]=mastery(nx);}}
      toast('⚡ Déjà acquis : '+NOT(s.nid).n.title);
    }
  };
}
/* notion suivante : la prochaine non maîtrisée du même domaine, sinon la prochaine du programme */
function nextAfter(id){
  for(const sct of PARC)for(const u of sct.units){const r=realN(u);const i=r.indexOf(id);
    if(i>=0){const n=r.slice(i+1).find(x=>!isM(x));if(n)return n;}}
  const ord=pathOrder().map(x=>x.id);return ord.slice(ord.indexOf(id)+1).find(x=>!isM(x))||null;
}

/* ---------- jamais d'exercice qui demande une calculatrice ---------- */
const CALC_OK=new Set(['nb1','pui2','pui3','prp3','tha3']);   // puissances de 10, échelles, conversions : on décale la virgule   // décaler la virgule (×10, ÷1000…) se fait de tête
function hardCalc(it){
  if(!it||CALC_OK.has(it.nid))return false;
  const strip=x=>String(x||'').replace(/<[^>]+>/g,' ').replace(/\\,/g,'').replace(/\{,\}/g,',');
  const ans=(it.a||[]).map(strip).join(' '),q=strip(it.q);
  if(/\d[.,]\d{3,}/.test(ans))return true;      // résultats à 3 décimales ou plus
  if(/\d[.,]\d{4,}/.test(q))return true;
  if(/\d{6,}/.test(ans+' '+q))return true;      // nombres à 6 chiffres
  return false;
}
const _genForP=genFor;
genFor=function(...args){
  // séance du jour : la difficulté suit uniquement la maîtrise de la notion (une notion nouvelle = niveau facile, jamais « Défi »)
  if(S&&S.adaptive&&!args[3]){const m=mastery(args[0]);args[3]=m==null||m<.4?1:m<.75?2:3;}
  let it;for(let k=0;k<15;k++){it=_genForP(...args);if(it&&it.nid==null)it.nid=args[0];if(!hardCalc(it))return it;}return it;};

/* ---------- onglets ---------- */
let TAB='learn';
function showTab(t){TAB=t;['learn','train','me'].forEach(x=>{const e=$('tab-'+x);if(e)e.hidden=x!==t;});
  document.querySelectorAll('#tabbar button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  window.scrollTo(0,0);if(t==='train')renderTiles();
  if(t==='learn')setTimeout(()=>{const c=document.querySelector('#ppath .node.cur');if(c)c.scrollIntoView({block:'center',behavior:'smooth'});},250);}
document.querySelectorAll('#tabbar button').forEach(b=>b.onclick=()=>showTab(b.dataset.t));
function openParcours(){showTab('learn');}

/* ---------- accueil ---------- */
const _homeP=home;
home=function(){
  _homeP();
  const go=$('go'),go2=$('go2'),p=dailyPlan(),done0=st.pday===dayStr(new Date());
  go2.style.display='none';
  go.innerHTML=`<span class="go-k">${done0?'✅ Faite aujourd\'hui · encore une ?':'▶ 5 minutes'}</span><span class="go-t">Séance du jour <span class="go-a">→</span></span><span class="go-s">10 questions mélangées, choisies pour toi</span>`;
  go.onclick=startDaily;
  $('ppath').innerHTML=progHTML();
  const det=$('meMap');if(det){det.innerHTML=parcHTML();bindPath(det);}
  const due=srsDue().length,rs=$('revSub');if(rs)rs.textContent=due?`${due} question${due>1?'s':''} à revoir`:'Rien à revoir pour l\'instant : bravo !';
  const ms=$('meStats');if(ms){const q=parcStats();ms.innerHTML=`<div class="mestat"><div><b>🔥 ${st.streak}</b><small>jour${st.streak>1?'s':''} de suite</small></div><div><b>${q.d}</b><small>notions maîtrisées</small></div><div><b>${q.pc} %</b><small>du programme</small></div></div>`+progressHTML();
    const tg=ms.querySelector('#testgo');if(tg)tg.onclick=startTest;}
};

/* ---------- ta progression dans le programme (lecture seule : c'est l'appli qui choisit) ---------- */
/* progression sur l'accueil : simple, sans chapitres */
function progHTML(){
  const ids=pathOrder().map(x=>x.id),avg=ids.reduce((a,id)=>a+Math.min(1,mastery(id)??0),0)/ids.length;
  const pc=Math.max(0,Math.round(avg*1000)/10),seen=ids.filter(seenN);
  const strong=seen.filter(id=>mastery(id)>=.7).sort((a,b)=>mastery(b)-mastery(a)).slice(0,3);
  const weak=seen.filter(id=>mastery(id)<.6).sort((a,b)=>mastery(a)-mastery(b)).slice(0,3);
  const fr=ids.find(id=>!isM(id)),sec=fr?PARC[pathOrder().find(x=>x.id===fr).si]:PARC[PARC.length-1];
  const t=id=>NOT(id).n.title;
  return `<div class="pcard"><div class="pct"><b>📈 Ta progression</b><span>${String(pc).replace(".",",")} %</span></div><div class="pbar"><i style="width:${Math.max(pc,1)}%"></i></div>
    <p class="pniv">Niveau travaillé : <b>${sec.ic} ${sec.sub.toLowerCase()==='niveau collège'?'collège':sec.t}</b> · ${seen.length} notion${seen.length>1?'s':''} déjà rencontrée${seen.length>1?'s':''} sur ${ids.length}</p>
    ${strong.length?`<p>💪 <b>Points forts :</b> ${strong.map(t).join(', ')}</p>`:''}
    ${weak.length?`<p>🎯 <b>À consolider :</b> ${weak.map(t).join(', ')}</p>`:''}
    ${!seen.length?'<p>Fais ta première séance : l\'appli commencera à repérer ce que tu sais.</p>':''}</div>`;
}
function parcHTML(){
  const q=parcStats();let html=`<div class="parc"><div class="ph"><b>🗺️ Ta progression</b><small>${q.d} notions maîtrisées sur ${q.t} · de la 6ᵉ à la Terminale</small><div class="pbar"><i style="width:${q.pc}%"></i></div></div>`;
  let k=0;
  PARC.forEach((s,si)=>{
    const ns=s.units.flatMap(u=>u.n),dn=ns.filter(id=>!soon(id)&&isM(id)).length;
    html+=`<div class="psec" style="--t1:${s.c[0]};--t2:${s.c[1]};--t3:${s.c[2]}"><div class="psh"><span class="psi">${s.ic}</span><div><small>${s.sub}</small><b>${s.t}</b></div><em>${dn}/${ns.length}</em></div>`;
    s.units.forEach(u=>{
      const rn=realN(u),ud=rn.filter(isM).length;
      html+=`<div class="pun"><div class="puh"><div><b>${u.t}</b></div><span class="${rn.length&&ud===rn.length?'pok':'psoon'}">${rn.length?(ud===rn.length?'👑 maîtrisé':`${ud}/${rn.length}`):'bientôt'}</span></div><div class="path">`;
      u.n.forEach(id=>{
        const f=[.5,.78,.95,.78,.5,.22,.05,.22][k++%8];
        let cls='node',ic='',lab='';
        if(soon(id)){cls+=' soon';ic='🔒';lab=`${id.replace(/^~/,'')}<small class="mgt">bientôt</small>`;}
        else{const m=mastery(id);cls+=isM(id)?' done':m!=null?' seen':' lock';ic=isM(id)?'★':m!=null?Math.round(m*100)+'%':'○';
          lab=NOT(id).n.title+(m!=null?`<span class="mg"><i style="width:${Math.round(m*100)}%;background:${m<.45?'#e11d48':m<.8?'#f59e0b':'#16a34a'}"></i></span>`:'');}
        html+=`<div class="nrow${f>.5?' rev':''}" style="${f>.5?`padding-right:calc((100% - 68px)*${(1-f).toFixed(2)})`:`padding-left:calc((100% - 68px)*${f})`}"><button class="${cls}" data-id="${id}"><span>${ic}</span></button><span class="nlab">${lab}</span></div>`;
      });
      html+='</div></div>';
    });
    html+='</div>';
  });
  return html+'</div>';
}
function bindPath(W){
  W.querySelectorAll('.node').forEach(b=>b.onclick=()=>{
    const id=b.dataset.id;
    if(soon(id)){toast('🔒 Cette notion arrive dans une prochaine mise à jour');return;}
    const m=mastery(id);
    toast(m==null?'○ Pas encore vue : la séance du jour l\'amènera au bon moment':isM(id)?`★ Maîtrisée (${Math.round(m*100)} %) : elle reviendra en rappel`:`📈 En cours : ${Math.round(m*100)} % de maîtrise`);
  });
}

/* ---------- « Je t'explique autrement » pour les nouvelles notions ---------- */
Object.assign(ALT,{
 nb1:r`<p>Pense à l'argent : $3{,}9$ €, c'est 3 € et 90 centimes ; $3{,}15$ €, c'est 3 € et 15 centimes. 90 centimes, c'est plus que 15 !</p><p>Astuce : écris les deux nombres avec autant de chiffres après la virgule ($3{,}90$ et $3{,}15$), puis compare comme des nombres entiers.</p>`,
 nb2:r`<p>Diviser 137 par 30, c'est faire des paquets de 30 : on en fait 4 (soit 120), et il reste 17.</p><p>Le reste est ce qui « dépasse » : il est toujours plus petit que la taille d'un paquet.</p>`,
 nb3:r`<p>Un diviseur, c'est une façon de ranger en rangées égales : 24 chocolats se rangent en 2×12, 3×8, 4×6… 23 chocolats, seulement en 1×23 : 23 est <b>premier</b>.</p>`,
 rel1:r`<p>Imagine un ascenseur : les étages positifs au-dessus du sol, les négatifs dans les sous-sols.</p><p>Tu es au sous-sol $-3$ et tu montes de $8$ étages : tu arrives au $5$ᵉ. Donc $-3+8=5$.</p><p>Ajouter un négatif, c'est descendre : $2+(-6)=-4$.</p>`,
 rel2:r`<p>Le signe « − » veut dire « l'inverse de ». L'inverse de l'inverse, c'est revenir au départ : voilà pourquoi $-\times-=+$.</p><p>Astuce : compte les signes moins. Pair → résultat positif, impair → négatif.</p>`,
 rel3:r`<p>Retiens la phrase : « <b>P</b>arenthèses, <b>P</b>uissances, puis <b>×÷</b>, puis <b>+−</b> ».</p><p>La multiplication « colle » plus fort que l'addition : dans $2+3\times4$, le $3$ et le $4$ sont collés ensemble.</p>`,
 fra1:r`<p>$\dfrac{2}{4}$ et $\dfrac{1}{2}$, c'est la même quantité de pizza : on a juste coupé en parts deux fois plus petites.</p><p>Simplifier, c'est recoller les parts : on divise le haut et le bas par le même nombre.</p>`,
 fra2:r`<p>On ne peut pas additionner des quarts et des tiers, comme on n'additionne pas des euros et des dollars.</p><p>On convertit d'abord dans la même « monnaie » (le même dénominateur), puis on additionne les numérateurs.</p>`,
 fra3:r`<p>« De » veut dire « fois » : la moitié <b>d'</b>un tiers $=\dfrac{1}{2}\times\dfrac{1}{3}=\dfrac{1}{6}$.</p><p>Diviser par $\dfrac{1}{4}$, c'est chercher combien de quarts il y a : dans 1 entier, il y en a 4. D'où « on multiplie par l'inverse ».</p>`,
 prp1:r`<p>Proportionnel = « si je double l'un, l'autre double aussi ».</p><p>Le réflexe : calculer le prix (ou la valeur) d'<b>une seule unité</b>, puis multiplier.</p>`,
 prp2:r`<p>Le produit en croix n'est qu'un raccourci du « retour à l'unité ».</p><p>300 g pour 4 personnes → $300\div4=75$ g pour 1 personne → $75\times6=450$ g pour 6. Même résultat que $\dfrac{300\times6}{4}$.</p>`,
 prp3:r`<p>« km/h » se lit « km <b>par</b> heure » : c'est une division, kilomètres ÷ heures.</p><p>Le piège n°1 : les minutes. 30 min ce n'est pas 0,30 h mais 0,5 h (la moitié d'une heure).</p>`,
 lit1:r`<p>Les lettres sont des étiquettes : $3x$, c'est « 3 boîtes de $x$ ».</p><p>On ne regroupe que les mêmes étiquettes : les boîtes avec les boîtes, les nombres seuls avec les nombres seuls.</p>`,
 lit2:r`<p>Développer, c'est distribuer : le nombre devant la parenthèse « serre la main » à chaque terme à l'intérieur.</p><p>Pour deux parenthèses, chaque terme de la première serre la main à chaque terme de la seconde : 4 poignées de main.</p>`,
 lit3:r`<p>Factoriser, c'est faire l'inverse : repérer ce qui est commun à tous les termes et le mettre en facteur devant.</p><p>Vérifie toujours en redéveloppant : tu dois retomber sur l'expression de départ.</p>`,
 tha1:r`<p>Thalès, c'est un zoom : le petit triangle est une réduction du grand.</p><p>Si un côté est 3 fois plus petit, <b>tous</b> les côtés sont 3 fois plus petits.</p>`,
 tha2:r`<p>Repère d'abord l'hypoténuse (le plus long côté, en face de l'angle droit). Puis, par rapport à ton angle : le côté qui le touche est l'adjacent, celui d'en face est l'opposé.</p><p>Ensuite CAH SOH TOA dit quelle formule choisir.</p>`,
 tha3:r`<p>Un volume, c'est combien de petits cubes de 1 cm de côté on peut ranger dedans.</p><p>Pour un pavé : une couche de $L\times l$ cubes, empilée $h$ fois.</p>`,
});

/* ---------- séance du jour fluide : que des exercices.
   Bonne réponse → bref « Bravo » et on enchaîne tout seul.
   Mauvaise réponse → l'explication complète (comme avant). Cours et coup de pouce restent sous la question. ---------- */
const _answeredP=answered;
answered=function(s,ok,gaveUp,info){
  _answeredP(s,ok,gaveUp,info);
  if(!(S&&S.adaptive&&ok))return;
  const F=$F(),h=F.querySelector('h3'),b=F.querySelector('.cta');
  F.querySelectorAll(':scope > :not(h3):not(.cta)').forEach(e=>e.remove());
  const cur=S.queue[0];
  setTimeout(()=>{if(S&&S.queue[0]===cur&&b&&document.body.contains(b))b.click();},900);
};

/* Pas de test de niveau : l'appli estime le niveau en silence pendant les séances */
askTest=function(){};
testNag=function(){const n=$('testNag');if(n)n.style.display='none';};
(function(){const s=document.createElement('style');s.textContent='#ptest,#testgo,#testNag{display:none!important}';document.head.appendChild(s);})();

/* ---------- Enregistrement fiable ----------
   Les applis de luiscoixao.github.io partagent la même mémoire du navigateur (≈ 5 Mo sur iPhone).
   Si elle est pleine, l'enregistrement échouait sans rien dire : chaque séance repartait de zéro.
   Désormais : on libère la place prise par Math Notebook (copies, banque re-téléchargeable, historiques),
   on réessaie, et sinon on prévient clairement. */
function lsSize(){let t=0,me=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k)||'';t+=k.length+v.length;if(k.startsWith('mathnb'))me+=k.length+v.length;}}catch(e){}return {t:Math.round(t*2/1024),me:Math.round(me*2/1024)};}
function freeSpace(){
  try{['mathnb-backups','mathnb-bank',KEY+'-avant-remise-a-zero'].forEach(k=>localStorage.removeItem(k));
    for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&/^mathnb.*(backup|avant|copie)/i.test(k))localStorage.removeItem(k);}}catch(e){}
  try{if(st.seen)for(const k in st.seen)if(Array.isArray(st.seen[k])&&st.seen[k].length>30)st.seen[k]=st.seen[k].slice(-30);
    if(Array.isArray(st.srs)&&st.srs.length>300)st.srs=st.srs.slice(-300);
    if(st.pp&&st.pp.shown&&st.pp.shown.d!==dayStr(new Date()))delete st.pp.shown;}catch(e){}
}
let _saveWarned=false;
save=function(){
  let s;try{s=JSON.stringify(st);}catch(e){return;}
  try{localStorage.setItem(KEY,s);window._saveOK=true;}
  catch(e){freeSpace();try{s=JSON.stringify(st);localStorage.setItem(KEY,s);window._saveOK=true;}
    catch(e2){window._saveOK=false;if(!_saveWarned){_saveWarned=true;toast('⚠️ Ta progression ne peut pas être enregistrée : la mémoire du navigateur est pleine. Va dans Moi → Enregistrement.');}return;}}
  try{if(window.autoBackup&&lsSize().t<3500)autoBackup(KEY,s);}catch(e){}
};
/* test au démarrage */
setTimeout(()=>{try{localStorage.setItem('mathnb-test','x'.repeat(2000));localStorage.removeItem('mathnb-test');}catch(e){freeSpace();}save();if(typeof home==='function'&&!S)home();},300);
/* indicateur dans l'onglet Moi */
const _homeSave=home;
home=function(){_homeSave();const ms=$('meStats');if(!ms)return;const z=lsSize(),ok=window._saveOK!==false;
  let d=document.getElementById('saveDiag');if(!d){d=document.createElement('div');d.id='saveDiag';ms.appendChild(d);}
  d.style.cssText='margin:.8em 0;padding:.7em 1em;border-radius:14px;font-size:.92em;'+(ok?'background:#ecfdf5;color:#065f46':'background:#fef2f2;color:#991b1b');
  d.innerHTML=ok?`✅ <b>Enregistrement</b> : ta progression est bien enregistrée.<br><small>Mémoire utilisée : ${z.me} Ko par Math Notebook, ${z.t} Ko au total pour tes applis (sur ≈ 5 000 Ko). · version ${typeof APP_V!=='undefined'?APP_V:''}</small>`
   :`⚠️ <b>Enregistrement impossible</b> : la mémoire du navigateur est pleine (${z.t} Ko utilisés par tes applis, dont ${z.me} Ko par Math Notebook). Ce qui prend le plus de place : ${bigKeys()}.`;};
function bigKeys(){const G={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),g=k.split(/[-_:.]/)[0];G[g]=(G[g]||0)+(localStorage.getItem(k)||'').length*2/1024;}}catch(e){}const L=Object.entries(G);return L.sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>`« ${x[0]} » (${Math.round(x[1])} Ko)`).join(', ');}

/* =====================================================================
   NOUVELLE MÉTHODE (décembre 2026, demande de Luis)
   1. Séance du jour : 10 notions différentes tirées AU HASARD dans tout le niveau (collège = 6e→3e),
      difficulté de l'exercice selon la maîtrise de la notion, variantes = nouveaux nombres.
   2. Chaque exercice raté va dans « Mes difficultés » (onglet Moi).
   3. Toutes les 10 séances : séance obligatoire pour vider les difficultés.
   ===================================================================== */
const STAGES=[['6e','5e','4e','3e'],['Seconde'],['Première spécialité'],['Terminale spécialité'],['Licence 1']];
const STAGE_NAME=['Collège','Seconde','Première','Terminale','Licence'];
function stageOf(i){return PARC.filter(s=>STAGES[i].includes(s.t)).flatMap(s=>s.units.flatMap(realN));}
function curStage(){for(let i=0;i<STAGES.length;i++){const ids=stageOf(i);if(!ids.length)continue;const a=ids.filter(isM).length;if(a<.85*ids.length)return i;}return STAGES.length-1;}
function DF(){const p=PP();p.diff=p.diff||[];p.nSess=p.nSess||0;p.rec=p.rec||{};return p;}
const EVERY=10;
function diffDue(){const p=DF();return p.diff.length>0&&p.nSess>0&&p.nSess%EVERY===0&&p.diffLock!==p.nSess;}
function stripQ(q){return String(q||'').replace(/<[^>]+>/g,' ').replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g,'$1/$2').replace(/\\(times|div)/g,m=>m==='\\times'?'×':'÷').replace(/[$\\{}]/g,'').replace(/\s+/g,' ').trim().slice(0,90);}

/* choix d'un exercice dans une notion : bande de difficulté selon la maîtrise, en évitant les derniers vus */
function randSeq(id){const n=NOT(id).n,L=n.seq.length,m=mastery(id)??.35,p=DF(),rec=p.rec[id]||[];
  const VV=window.VAR&&VAR[id]||{},sh=shownToday().ids[id]||[];
  const lo=m<.5?0:m<.75?Math.floor(L/3):Math.floor(2*L/3),hi=m<.5?Math.ceil(L/3):m<.75?Math.ceil(2*L/3):L;
  let c=[];for(let i=lo;i<hi;i++)if(!rec.includes(i)&&(VV[i]||!sh.includes(i)))c.push(i);
  if(!c.length)for(let i=0;i<L;i++)if(!rec.includes(i)&&(VV[i]||!sh.includes(i)))c.push(i);
  if(!c.length)c=[ri(0,L-1)];return pick(c);}

function startDaily(){
  if(diffDue())return startDiff(true);
  const si=curStage(),ids=stageOf(si);if(!ids.length)return startPractice(pick(CH));
  // tirage pondéré : notions non acquises 3 fois plus probables ; jamais une notion vue dans la séance précédente si on peut l'éviter
  const p=DF(),prev=p.lastSess||[];
  const pool=ids.map(id=>({id,w:(isM(id)?1:3)*(prev.includes(id)?.25:1)*(Math.random()+.5)}));
  pool.sort((a,b)=>b.w-a.w);
  const chosen=pool.slice(0,Math.min(10,pool.length)).map(x=>x.id);
  while(chosen.length<10)chosen.push(chosen[chosen.length%Math.max(1,ids.length)]);
  shuffle(chosen);
  const q=chosen.map(id=>{const o=NOT(id);const lab='🎲 '+o.n.title;
    return o.n.seq?{kind:'item',nid:id,label:lab,it:seqItem(id,randSeq(id))}:{kind:'item',nid:id,label:lab,gen:{fmts:['qcm','input']}};});
  p.lastSess=[...new Set(chosen)];
  openSession({mode:'practice',title:'Séance du jour · '+STAGE_NAME[si],icon:'🎲',color:'#7c3aed',queue:q,onEnd:()=>{DF().nSess++;save();endScreen({bonus:20,perfect:true});}});
  S.adaptive=true;S.daily2=true;S.remedied=new Proxy({},{get:()=>1});S.ids=[...new Set(chosen)];S.before={};S.ids.forEach(id=>S.before[id]=mastery(id));S.fast={};S.usedQ={};
  S.onItem=onItem2;
}
function onItem2(s,ok){
  if(!s.nid)return;const p=DF();PP().last[s.nid]=dayStr(new Date());(PP().lastT=PP().lastT||{})[s.nid]=Date.now();
  if(s.it&&s.it.seqIdx!=null){const sh=shownToday();(sh.ids[s.nid]=sh.ids[s.nid]||[]).includes(s.it.seqIdx)||sh.ids[s.nid].push(s.it.seqIdx);
    const r=p.rec[s.nid]=p.rec[s.nid]||[];r.push(s.it.seqIdx);while(r.length>3)r.shift();}
  if(s.cnt){setTimeout(save,0);return;}s.cnt=1;
  const clean=ok&&!(s.it&&s.it.penalty),id=s.nid,pp=PP();pp.stk=pp.stk||{};pp.acq=pp.acq||{};
  const key=id+'#'+(s.it&&s.it.seqIdx!=null?s.it.seqIdx:'g');
  if(S.diffMode){ if(clean){p.diff=p.diff.filter(d=>d.k!==key);} else {const d=p.diff.find(d=>d.k===key);if(d)d.n++;} setTimeout(save,0);return;}
  if(clean){pp.stk[id]=(pp.stk[id]||0)+1;if(pp.stk[id]>=3&&!pp.acq[id]){pp.acq[id]=1;st.m[id]=Math.max(st.m[id]??0,.85);toast('✅ Acquis : '+NOT(id).n.title);}}
  else{pp.stk[id]=0;
    // exercice raté → « Mes difficultés »
    const d=p.diff.find(d=>d.k===key);
    if(d){d.n++;d.t=Date.now();}else p.diff.push({k:key,id,i:s.it&&s.it.seqIdx!=null?s.it.seqIdx:null,q:stripQ(s.it&&s.it.q),n:1,t:Date.now()});
    if(p.diff.length>60)p.diff=p.diff.slice(-60);}
  setTimeout(save,0);
}
/* séance « difficultés » : les exercices ratés, avec d'autres nombres */
function startDiff(forced){
  const p=DF();if(!p.diff.length){toast('🎉 Aucune difficulté en attente');return;}
  const list=[...p.diff].sort((a,b)=>a.t-b.t).slice(0,10);
  const q=list.map(d=>{const o=NOT(d.id);if(!o)return null;const lab='🩹 Difficulté · '+o.n.title;
    return d.i!=null&&o.n.seq?{kind:'item',nid:d.id,label:lab,it:seqItem(d.id,Math.min(d.i,o.n.seq.length-1))}:{kind:'item',nid:d.id,label:lab,gen:{fmts:['qcm','input']}};}).filter(Boolean);
  // remettre la clé exacte (pour retirer l'exercice de la liste quand il est réussi)
  q.forEach((x,j)=>{if(!x.it){x.dkey=list[j].k;}});
  openSession({mode:'practice',title:forced?'Séance obligatoire · Mes difficultés':'Mes difficultés',icon:'🩹',color:'#dc2626',queue:q,
    onEnd:()=>{const P=DF();if(forced&&!P.diff.length)P.diffLock=P.nSess;save();endScreen({bonus:20,perfect:true});}});
  S.adaptive=true;S.diffMode=true;S.remedied=new Proxy({},{get:()=>1});S.ids=[...new Set(q.map(x=>x.nid))];S.before={};S.ids.forEach(id=>S.before[id]=mastery(id));
  S.onItem=(s,ok)=>{if(s.dkey&&!s.cnt){s.cnt=1;const clean=ok&&!(s.it&&s.it.penalty);const P=DF();if(clean)P.diff=P.diff.filter(d=>d.k!==s.dkey);setTimeout(save,0);return;}onItem2(s,ok);};
}
/* fin de séance : texte adapté */
const _endScreen2=endScreen;
endScreen=function(o){const wasD=S&&(S.daily2||S.diffMode);const r=_endScreen2(o);
  if(wasD){try{const p=DF(),el=[...document.querySelectorAll('p.muted')].find(x=>/Demain/.test(x.textContent));
    const left=p.diff.length?EVERY-(p.nSess%EVERY||EVERY):0;
    const txt=p.diff.length?(diffDue()?`🩹 Prochaine séance : obligatoire, pour vider tes ${p.diff.length} difficulté${p.diff.length>1?'s':''}.`:`🩹 ${p.diff.length} difficulté${p.diff.length>1?'s':''} en attente · séance obligatoire dans ${left} séance${left>1?'s':''} (ou dès maintenant dans Moi).`):'🎉 Aucune difficulté en attente.';
    if(el)el.textContent=txt;}catch(e){}}
  return r;};
/* accueil + onglet Moi */
const _home3=home;
home=function(){_home3();const go=$('go'),p=DF();
  if(go){const due=diffDue(),left=EVERY-(p.nSess%EVERY);
    go.innerHTML=due?`<span class="go-k">🩹 Séance obligatoire</span><span class="go-t">Vider mes difficultés <span class="go-a">→</span></span><span class="go-s">${p.diff.length} exercice${p.diff.length>1?'s':''} raté${p.diff.length>1?'s':''} à refaire, avec d'autres nombres</span>`
      :`<span class="go-k">▶ Séance ${p.nSess+1} · ${STAGE_NAME[curStage()]}</span><span class="go-t">Séance du jour <span class="go-a">→</span></span><span class="go-s">10 exercices tirés au hasard dans tout le ${STAGE_NAME[curStage()].toLowerCase()}${p.diff.length?` · difficultés obligatoires dans ${left} séance${left>1?'s':''}`:''}</span>`;
    go.onclick=startDaily;}
  const ms=$('meStats');if(!ms)return;let d=document.getElementById('diffBox');if(!d){d=document.createElement('div');d.id='diffBox';ms.insertBefore(d,ms.firstChild.nextSibling);}
  const L=[...p.diff].sort((a,b)=>b.n-a.n||b.t-a.t);
  d.style.cssText='margin:.8em 0;padding:.8em 1em;border-radius:16px;background:#fff7ed;border:2px solid #fdba74';
  d.innerHTML=`<div style="font-weight:800;font-size:1.05em">🩹 Mes difficultés (${L.length})</div>`+
    (L.length?`<div style="font-size:.88em;margin:.4em 0;max-height:16em;overflow:auto">${L.slice(0,25).map(x=>`<div style="padding:.3em 0;border-bottom:1px solid #fed7aa"><b>${NOT(x.id)?NOT(x.id).n.title:x.id}</b>${x.n>1?` · ${x.n} fois`:''}<br><span style="color:#7c2d12">${x.q||''}</span></div>`).join('')}</div>
      <button class="cta" id="diffGo" style="margin-top:.4em;background:#ea580c">Vider mes difficultés maintenant</button>
      <div style="font-size:.8em;color:#9a3412;margin-top:.3em">Un exercice quitte la liste quand tu le réussis (avec d'autres nombres). Séance obligatoire toutes les ${EVERY} séances.</div>`
     :`<div style="font-size:.9em;margin-top:.3em">Aucune pour l'instant. Chaque exercice raté viendra ici.</div>`);
  const b=document.getElementById('diffGo');if(b)b.onclick=()=>startDiff(false);
};
