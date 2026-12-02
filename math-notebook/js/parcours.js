/* =====================================================================
   PARCOURS façon Duolingo : sections → unités → leçons de 5 minutes,
   des bases du collège jusqu'à la Terminale (puis la Licence).
   La progression s'appuie sur st.nodes (les notions déjà faites restent faites).
   Une notion préfixée par « ~ » est annoncée mais pas encore écrite.
   ===================================================================== */
Object.assign(TILE,{rel:{tex:'-3+8',alt:'−3+8'},fra:{tex:'\\tfrac{1}{4}+\\tfrac{1}{3}',alt:'¼+⅓'},prp:{tex:'\\tfrac{a}{b}=\\tfrac{c}{x}',alt:'a/b = c/x'},lit:{tex:'k(a+b)',alt:'k(a+b)'},tha:{tex:'\\cos\\alpha',alt:'cos α'}});

const PARC=[
 {t:'Les fondations',sub:'Niveau collège',ic:'🌱',c:['#4ade80','#16a34a','#14532d'],units:[
  {t:'Nombres relatifs',n:['rel1','rel2','rel3']},
  {t:'Fractions',n:['fra1','fra2','fra3']},
  {t:'Proportions et pourcentages',n:['prp1','prp2','prp3','pct1']},
  {t:'Puissances',n:['pui1','pui2','pui3']},
  {t:'Calcul littéral',n:['lit1','lit2','lit3']},
  {t:'Équations',n:['alg1','alg2','alg3']},
  {t:'Géométrie',n:['geo1','tha1','tha2','geo2','tha3','geo3']},
  {t:'Racines et statistiques',n:['rac1','sta1','sta2']},
 ]},
 {t:'Seconde',sub:'Les outils du lycée',ic:'🏝️',c:['#38bdf8','#0284c7','#0c4a6e'],units:[
  {t:'Les ensembles de nombres',n:['ens1','ens2','ens3']},
  {t:'Racines et évolutions',n:['rac2','rac3','pct2','pct3']},
  {t:'Fonctions',n:['fon1','fon2','~Les fonctions de référence','~Les inéquations']},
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
const uidOf=(si,ui)=>'s'+si+'u'+ui;
function ckDone(si,ui){st.uck=st.uck||{};return !!st.uck[uidOf(si,ui)];}
/* toutes les étapes du parcours, dans l'ordre */
function parcList(){const L=[];PARC.forEach((s,si)=>s.units.forEach((u,ui)=>{u.n.forEach(id=>L.push({k:soon(id)?'soon':'n',id,si,ui}));if(realN(u).length)L.push({k:'ck',si,ui});}));return L;}
/* prochaine leçon : d'abord les notions jamais faites, puis les contrôles d'unité */
function pathNext(skip){const L=parcList();
  const n=L.find(x=>x.k==='n'&&x.id!==skip&&!nodeDone(x.id));if(n)return n;
  return L.find(x=>x.k==='ck'&&!ckDone(x.si,x.ui))||null;}
function stepLabel(x){if(!x)return '';if(x.k==='ck')return '👑 Contrôle · '+PARC[x.si].units[x.ui].t;const o=NOT(x.id);return o.c.icon+' '+o.n.title;}
function parcStats(){let d=0,t=0;PARC.forEach(s=>s.units.forEach(u=>u.n.forEach(id=>{t++;if(!soon(id)&&nodeDone(id))d++;})));return {d,t,pc:Math.round(d/t*100)};}
function startStep(x){
  if(!x)return;
  if(x.k==='ck')return startUnitCheck(x.si,x.ui);
  const o=NOT(x.id);startNotion(o.c,o.c.notions.indexOf(o.n));if(S)S.parc=x.id;
}

/* ---------- contrôle d'unité (sert aussi à « sauter » une unité déjà maîtrisée) ---------- */
function startUnitCheck(si,ui){
  const s=PARC[si],u=s.units[ui],ids=shuffle(realN(u));if(!ids.length)return;
  const q=[];for(let k=0;k<8;k++){const id=ids[k%ids.length];q.push({kind:'item',label:'👑 Contrôle',nid:id,gen:{fmts:['qcm','input','tf']}});}
  openSession({mode:'boss',title:u.t+' · Contrôle',icon:s.ic,color:s.c[1],chap:NOT(ids[0]).c.key,queue:q,lives:3,
    onEnd:()=>{
      if(S.lives<=0){endScreen({title:'Pas encore cette fois !',emoji:'💪',noStars:true,noCount:true,confetti:false,
        extra:'<p>Fais les leçons de l\'unité une par une : le contrôle sera plus facile ensuite.</p>',btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});return;}
      const skipped=realN(u).filter(id=>!nodeDone(id));
      endScreen({title:'Unité validée !',emoji:'👑',bonus:40,
        after:()=>{st.uck=st.uck||{};st.uck[uidOf(si,ui)]=1;skipped.forEach(id=>{st.nodes[id]=Math.max(st.nodes[id]||0,1);if(st.m[id]==null)st.m[id]=.6;});},
        extra:skipped.length?`<div class="unlock lvup">⏩ ${skipped.length} leçon${skipped.length>1?'s':''} validée${skipped.length>1?'s':''} d'un coup : tu les maîtrisais déjà !</div>`:`<div class="unlock lvup">👑 Unité « ${u.t} » terminée</div>`,
        btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});}});
}

/* ---------- fins de séance : on revient à l'accueil (onglet Apprendre) ---------- */
const _endScreenP=endScreen;
endScreen=function(o){
  if(S&&S.parc&&S.mode==='notion'){
    const nx=pathNext(S.parc);st.pday=dayStr(new Date());
    o=Object.assign({},o,{extra:`<div class="unlock">✅ <b>Séance du jour terminée !</b>${nx?`<br>Prochaine leçon : <b>${stepLabel(nx)}</b>`:''}</div>`,
      btn:'🏠 Retour à l\'accueil',btnFn:()=>{closeSession();showTab('learn');}});
  }else if(S&&S.daily&&S.mode==='review'){
    const nx=pathNext();
    if(nx)o=Object.assign({},o,{btn:'▶ Continuer : '+stepLabel(nx),btnFn:()=>{closeSession();startStep(nx);}});
  }
  return _endScreenP(o);
};

/* ---------- la séance du jour : les révisions dues, puis la prochaine leçon ---------- */
function startDaily(){
  const due=srsDue().length,nx=pathNext();
  if(due){startReview();if(S)S.daily=true;}
  else if(nx)startStep(nx);
  else startPractice(pick(CH));
}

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
  const nx=pathNext(),due=srsDue().length,done0=st.pday===dayStr(new Date()),go=$('go'),go2=$('go2');
  go2.style.display='none';
  const lab=nx?stepLabel(nx):'♾️ Entraînement libre';
  const parts=[];if(due)parts.push(`🧠 ${Math.min(due,8)} révision${due>1?'s':''}`);if(nx)parts.push(nx.k==='ck'?'👑 contrôle':'📘 1 leçon');
  go.innerHTML=`<span class="go-k">${done0?'✅ Séance du jour faite · encore une ?':'▶ Séance du jour'}</span><span class="go-t">${lab} <span class="go-a">→</span></span><span class="go-s">≈ 5 min · ${parts.join(' + ')||'à toi de jouer'}</span>`;
  go.onclick=startDaily;
  $('ppath').innerHTML=parcHTML();bindPath($('ppath'));
  const rs=$('revSub');if(rs)rs.textContent=due?`${due} question${due>1?'s':''} à revoir`:'Rien à revoir pour l\'instant : bravo !';
  const ms=$('meStats');if(ms){const p=parcStats();ms.innerHTML=`<div class="mestat"><div><b>🔥 ${st.streak}</b><small>jour${st.streak>1?'s':''} de suite</small></div><div><b>${p.pc} %</b><small>du parcours</small></div><div><b>${globalMastery()} %</b><small>maîtrise</small></div></div>`+progressHTML();
    const tg=ms.querySelector('#testgo');if(tg)tg.onclick=startTest;}
};

/* ---------- le chemin (affiché sur l'accueil) ---------- */
function parcHTML(){
  const nx=pathNext(),p=parcStats();let html=`<div class="parc"><div class="ph"><b>🗺️ Ton parcours</b><small>${p.d} leçons sur ${p.t} · ${p.pc} % · de la 5ᵉ à la Licence</small><div class="pbar"><i style="width:${p.pc}%"></i></div></div>`;
  let k=0;
  PARC.forEach((s,si)=>{
    const ns=s.units.flatMap(u=>u.n),dn=ns.filter(id=>!soon(id)&&nodeDone(id)).length;
    html+=`<div class="psec" style="--t1:${s.c[0]};--t2:${s.c[1]};--t3:${s.c[2]}"><div class="psh"><span class="psi">${s.ic}</span><div><small>Section ${si+1} · ${s.sub}</small><b>${s.t}</b></div><em>${dn}/${ns.length}</em></div>`;
    s.units.forEach((u,ui)=>{
      const rn=realN(u),ud=rn.filter(nodeDone).length,ck=ckDone(si,ui);
      html+=`<div class="pun"><div class="puh"><div><small>Unité ${ui+1}</small><b>${u.t}</b></div>`+
        (rn.length?(ck?`<span class="pok">👑 validée</span>`:`<button class="pck" data-si="${si}" data-ui="${ui}">${ud<rn.length?'⏩ Je connais : tester':'👑 Contrôle'}</button>`):`<span class="psoon">bientôt</span>`)+`</div><div class="path">`;
      u.n.forEach(id=>{
        const f=[.5,.78,.95,.78,.5,.22,.05,.22][k++%8];
        let cls='node',ic='',lab='';
        if(soon(id)){cls+=' soon';ic='🔒';lab=`${id.replace(/^~/,'')}<small class="mgt">bientôt</small>`;}
        else{const o=NOT(id),d=nodeDone(id),cur=nx&&nx.k==='n'&&nx.id===id;cls+=d?' done':cur?' cur':' lock';
          ic=d?'★'.repeat(st.nodes[id]):cur?'▶':'🔒';const mm=mastery(id);
          lab=o.n.title+(mm!=null&&d?`<span class="mg"><i style="width:${Math.round(mm*100)}%;background:${mm<.35?'#e11d48':mm<.7?'#f59e0b':'#16a34a'}"></i></span>`:'');}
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
    if(b.classList.contains('soon')){toast('🔒 Cette leçon arrive dans une prochaine mise à jour');return;}
    if(b.classList.contains('lock')){toast('🔒 Termine d\'abord la leçon en cours, ou passe le contrôle de l\'unité');return;}
    startStep(parcList().find(x=>x.id===id));
  });
  W.querySelectorAll('.pck').forEach(b=>b.onclick=()=>startUnitCheck(+b.dataset.si,+b.dataset.ui));
}

/* ---------- « Je t'explique autrement » pour les nouvelles notions ---------- */
Object.assign(ALT,{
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
