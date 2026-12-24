/* =====================================================================
   JEUX MATHÉMATIQUES — pour se détendre, toujours en lien avec le programme.
   Chaque jeu : 6 manches tirées au hasard, correction expliquée, aucune note.
   ===================================================================== */
(function(){
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pick=(a,n)=>sh(a).slice(0,n);
const item=(q,good,bad,why,steps)=>{const it=Q(q,good,bad,why,null);it.type='qcm';it.bubbles=false;it.a=[good,...bad].map(x=>/^\$|^</.test(x)?x:x);it.steps=steps||null;it.gen='jeu';return it;};

/* 1. Le plus grand */
const BIG=[
 [['2¹⁰','10³','3⁶'],0,'2¹⁰ = 1 024, 10³ = 1 000, 3⁶ = 729. Les puissances de 2 démarrent lentement mais rattrapent tout le monde.'],
 [['√50','7','6,9'],0,'7² = 49 < 50, donc √50 est un peu plus que 7 (≈ 7,07).'],
 [['ln 100','5','e^1,5'],1,'ln 100 = 2 ln 10 ≈ 4,6 ; e^1,5 ≈ 4,48 ; 5 gagne. Le logarithme grandit très lentement.'],
 [['0,9¹⁰','0,5','1/3'],1,'0,9¹⁰ ≈ 0,35 : perdre 10 % dix fois de suite, c\'est perdre près des deux tiers.'],
 [['1,01³⁶⁵','30','e'],0,'1,01³⁶⁵ ≈ 37,8 : progresser de 1 % par jour pendant un an, c\'est être 38 fois meilleur !'],
 [['100!','2¹⁰⁰','100¹⁰'],0,'100! a 158 chiffres, 2¹⁰⁰ en a 31, 100¹⁰ en a 21. La factorielle écrase tout.'],
 [['π²','10','3²'],1,'π² ≈ 9,87 : juste en dessous de 10. (Les anciens prenaient parfois √10 pour π.)'],
 [['sin 1','cos 1','1/2'],0,'1 radian ≈ 57° : sin 1 ≈ 0,84 et cos 1 ≈ 0,54. Au-delà de 45°, le sinus dépasse le cosinus.'],
 [['e^π','π^e','20'],0,'e^π ≈ 23,1 et π^e ≈ 22,5 : très proches, mais e^π gagne.'],
 [['1/7','0,14','14 %'],0,'1/7 = 0,142857… : un peu plus que 0,14 = 14 %.'],
];
function gBig(){return pick(BIG,6).map(([o,k,why])=>{const good=o[k];return item('🏆 Lequel est le plus grand ?',good,o.filter(x=>x!==good),why,[['Comment le voir de tête',why]]);});}

/* 2. L'intrus */
const INTRUS=[
 [['2⁶','4³','8²'],'6²','2⁶ = 4³ = 8² = 64, mais 6² = 36.'],
 [['ln 8','3 ln 2','ln 2 + ln 4'],'ln 6','ln 8 = 3 ln 2 = ln 2 + ln 4 = ln(2 × 4). Mais ln 6 = ln 2 + ln 3.'],
 [['0,5','1/2','50 %'],'0,05','0,05 = 5 %, dix fois moins que la moitié.'],
 [['e⁰','sin(π/2)','cos 0'],'sin 0','e⁰ = sin(π/2) = cos 0 = 1, mais sin 0 = 0.'],
 [['√16','2²','16/4'],'16/2','√16 = 2² = 16/4 = 4, mais 16/2 = 8.'],
 [['(a+b)²','a² + 2ab + b²','(a+b)(a+b)'],'a² + b²','(a + b)² = a² + 2ab + b² : on n\'oublie pas le double produit 2ab.'],
 [['3/4','0,75','6/8'],'7/8','3/4 = 6/8 = 0,75, mais 7/8 = 0,875.'],
 [['i²','−1','e^(iπ)'],'i⁴','i² = e^(iπ) = −1, mais i⁴ = 1.'],
 [['C(5,2)','10','5 × 4 / 2'],'5 × 2','Choisir 2 parmi 5 : 5 × 4 / 2 = 10. 5 × 2 ne compte pas les bonnes paires… et donne pourtant 10 aussi ! L\'intrus est le raisonnement faux.'],
 [['π/2 rad','90°','un quart de tour'],'π rad','π radians = 180°, un demi-tour.'],
];
function gIntrus(){return pick(INTRUS.filter((_,k)=>k!==8),6).map(([same,odd,why])=>item('🕵️ Trois sont égaux, un est l\'intrus. Lequel ?',odd,sh(same),why,[['Ce qui les relie',why]]));}

/* 3. Devine la courbe */
const CUR=[['x²',x=>x*x,'parabole en U, symétrique, minimum en 0'],['−x²',x=>-x*x,'parabole en ∩, maximum en 0'],['x³',x=>x*x*x,'monte tout le temps, à plat en 0, négatif à gauche'],['1/x',x=>1/x,'deux branches, interdite en 0, colle aux axes'],['eˣ',Math.exp,'toujours positive, vaut 1 en 0, explose vers la droite, s\'écrase à gauche'],['e⁻ˣ',x=>Math.exp(-x),'le miroir de eˣ : explose vers la gauche'],['ln x',x=>Math.log(x),'n\'existe que pour x > 0, vaut 0 en 1, monte très lentement'],['√x',Math.sqrt,'démarre en 0, monte de moins en moins vite'],['sin x',Math.sin,'vague entre −1 et 1, vaut 0 en 0'],['cos x',Math.cos,'vague entre −1 et 1, vaut 1 en 0'],['|x|',Math.abs,'un V, pointe en 0']];
function gCourbe(){return pick(CUR,6).map(c=>{const others=pick(CUR.filter(x=>x!==c),3).map(x=>`$${x[0].replace('ˣ','^x').replace('e⁻^x','e^{-x}').replace('e^x','e^x').replace('√x','\\sqrt x').replace('ln x','\\ln x').replace('sin x','\\sin x').replace('cos x','\\cos x').replace('−','-').replace('²','^2').replace('³','^3')}$`),L=s=>`$${s.replace('ˣ','^x').replace('e⁻^x','e^{-x}').replace('√x','\\sqrt x').replace('ln x','\\ln x').replace('sin x','\\sin x').replace('cos x','\\cos x').replace('−','-').replace('²','^2').replace('³','^3')}$`;
  const fig=window.crPlot?`<div style="max-width:300px;margin:6px auto">${crPlot({x:[-4,4],y:[-3,4],f:[[c[1],'#7c3aed',c[0]==='ln x'||c[0]==='√x'?0.02:-4,4]]})}</div>`:'';
  return item('📈 Quelle fonction a cette courbe ?'+fig,L(c[0]),others,`${c[0]} : ${c[2]}.`,[['Les indices',`${c[2]}`]]);});}

/* 4. Paradoxes et énigmes */
const ENIG=[
 ['🎂 Dans une classe de 23 personnes, quelle est la probabilité que deux aient le même anniversaire ?','environ 50 %',['environ 6 %','environ 23 %','moins de 1 %'],'On calcule le contraire : tous différents = 365/365 × 364/365 × … × 343/365 ≈ 0,49. Donc au moins deux pareils ≈ 51 %. Le nombre de paires possibles (253) explique la surprise.'],
 ['🚪 Jeu télévisé : 3 portes, une voiture. Tu en choisis une ; l\'animateur, qui sait tout, ouvre une autre porte vide et te propose de changer. Faut-il changer ?','oui : on gagne 2 fois sur 3',['non : on gagne 1 fois sur 2 dans les deux cas','ça ne change rien'],'Ton premier choix est bon 1 fois sur 3. Dans les 2 autres cas, la voiture est derrière la seule porte restante : changer gagne 2 fois sur 3 (problème de Monty Hall).'],
 ['📄 On plie une feuille de 0,1 mm d\'épaisseur 42 fois sur elle-même (si c\'était possible). Quelle épaisseur ?','plus que la distance Terre-Lune',['environ 4 m','environ la tour Eiffel','environ 1 km'],'Chaque pliage double : 0,1 mm × 2⁴² ≈ 0,1 mm × 4 400 milliards ≈ 440 000 km. La Lune est à 384 000 km. Voilà la croissance exponentielle.'],
 ['🚗 Aller à 60 km/h, retour à 40 km/h sur la même route. Vitesse moyenne ?','48 km/h',['50 km/h','45 km/h'],'Pour 120 km aller-retour : 2 h + 3 h = 5 h. 240 km ÷ 5 h = 48 km/h. On passe plus de temps à la vitesse lente, donc la moyenne est sous 50.'],
 ['🎲 Le chevalier de Méré pariait sur « au moins un 6 en 4 lancers de dé ». Avait-il plus d\'une chance sur deux ?','oui, environ 52 %',['non, environ 33 %','exactement 50 %'],'Contraire : aucun 6 = (5/6)⁴ ≈ 0,48. Donc au moins un 6 ≈ 52 %. Ce problème a lancé les probabilités (Pascal et Fermat, 1654).'],
 ['💶 1 € placé à 100 % par an, avec intérêts composés à chaque instant. Combien au bout d\'un an ?','environ 2,72 € (le nombre e)',['2 €','une somme infinie'],'Composé n fois : (1 + 1/n)ⁿ, qui se rapproche de e ≈ 2,718 quand n devient très grand. C\'est ainsi que Bernoulli a découvert e.'],
 ['🧮 0,999… (une infinité de 9) est :','égal à 1',['un tout petit peu moins que 1','impossible à écrire'],'0,999… = 9/10 + 9/100 + … = 0,9/(1 − 0,1) = 1. Ou : 1/3 = 0,333…, donc 3 × 1/3 = 0,999… = 1.'],
 ['🌾 Échiquier : 1 grain de riz sur la 1re case, 2 sur la 2e, 4 sur la 3e… Sur les 64 cases au total ?','plus que toute la production mondiale de riz pendant des siècles',['environ un sac de riz','environ un camion'],'1 + 2 + … + 2⁶³ = 2⁶⁴ − 1 ≈ 18 milliards de milliards de grains, soit des centaines de milliards de tonnes.'],
 ['🐢 Achille court 10 fois plus vite que la tortue, qui part 100 m devant. Le rattrape-t-il ?','oui, après 111,1 m',['non, jamais','oui, après 110 m'],'Il faut sommer 100 + 10 + 1 + 0,1 + … = 100/(1 − 0,1) ≈ 111,1 m. Une infinité d\'étapes peut avoir une somme finie (paradoxe de Zénon).'],
 ['📏 On entoure la Terre d\'une corde, puis on l\'allonge de 1 m et on l\'écarte uniformément. De combien se soulève-t-elle ?','d\'environ 16 cm',['d\'un millième de millimètre','d\'environ 1 m'],'Périmètre 2πr : ajouter 1 m augmente le rayon de 1/(2π) ≈ 0,16 m, quelle que soit la taille de la Terre !'],
];
function gEnig(){return pick(ENIG,6).map(([q,g,b,why])=>item(q,g,b,why,[['L\'explication',why]]));}

/* 5. Ordres de grandeur */
const ODG=[
 ['⚡ 2²⁰ vaut à peu près :','un million',['mille','un milliard'],'2¹⁰ ≈ 1 000, donc 2²⁰ ≈ 1 000 × 1 000 = un million (exactement 1 048 576).'],
 ['⏱️ Un milliard de secondes, c\'est environ :','32 ans',['3 ans','300 ans'],'Une année ≈ 31,5 millions de secondes. 1 000 000 000 ÷ 31 500 000 ≈ 32 ans.'],
 ['📅 Combien de secondes dans une année ?','environ 31 millions',['environ 500 000','environ 1 milliard'],'365 × 24 × 3 600 = 31 536 000. Astuce : une année ≈ π × 10⁷ secondes.'],
 ['❤️ Combien de battements de cœur dans une vie de 80 ans ?','environ 3 milliards',['environ 30 millions','environ 300 milliards'],'70 par minute × 60 × 24 × 365 × 80 ≈ 2,9 milliards.'],
 ['🧪 Combien de chiffres a 2¹⁰⁰ ?','31',['100','11'],'2¹⁰ ≈ 10³, donc 2¹⁰⁰ ≈ (10³)¹⁰ = 10³⁰ : un nombre à 31 chiffres.'],
 ['🌍 Si 8 milliards de personnes se serraient la main deux à deux, combien de poignées ?','environ 32 milliards de milliards',['8 milliards','16 milliards'],'C(n,2) = n(n − 1)/2 ≈ (8 × 10⁹)²/2 = 3,2 × 10¹⁹.'],
 ['💧 Une population double tous les 10 ans. En 100 ans, elle est multipliée par :','environ 1 000',['20','100'],'10 doublements : 2¹⁰ = 1 024.'],
 ['📈 Un placement rapporte 7 % par an. En combien d\'années double-t-il à peu près ?','10 ans',['7 ans','14 ans'],'Règle de 70 : 70 ÷ 7 = 10 ans (car ln 2 ≈ 0,69). Vérification : 1,07¹⁰ ≈ 1,97.'],
];
function gOdg(){return pick(ODG,6).map(([q,g,b,why])=>item(q,g,b,why,[['Le calcul de tête',why]]));}

const GAMES=[
 {k:'big',e:'🏆',t:'Le plus grand',d:'Puissances, racines, logarithmes : lequel gagne ?',g:gBig,c:'#f59e0b'},
 {k:'intrus',e:'🕵️',t:'L\'intrus',d:'Trois écritures égales, une imposture',g:gIntrus,c:'#10b981'},
 {k:'courbe',e:'📈',t:'Devine la courbe',d:'Reconnaître une fonction à son allure',g:gCourbe,c:'#7c3aed'},
 {k:'enig',e:'🤯',t:'Paradoxes et énigmes',d:'Anniversaires, Monty Hall, la feuille pliée…',g:gEnig,c:'#ec4899'},
 {k:'odg',e:'⚡',t:'Ordres de grandeur',d:'Un milliard de secondes, c\'est combien ?',g:gOdg,c:'#0ea5e9'},
];
window.startGame=k=>{const G=GAMES.find(x=>x.k===k);if(!G)return;const sheetw=document.getElementById('sheetw');if(sheetw)sheetw.classList.remove('open');
  openSession({mode:'practice',title:'Jeux',icon:G.e,color:G.c,game:1,queue:G.g().map(it=>({kind:'item',nid:null,label:G.e+' '+G.t,it})),onEnd:()=>{}});};
window.openGames=()=>sheet(`<div class="rcard"><div class="rc-t">🎲 Jeux mathématiques</div><div style="color:#64748b;font-size:.92em;margin-bottom:10px">Pour se détendre : 6 manches, pas de note, une explication à chaque fois.</div>${GAMES.map(G=>`<button onclick="startGame('${G.k}')" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:16px;padding:12px 14px;margin:0 0 10px;background:linear-gradient(135deg,${G.c}22,${G.c}11);font:inherit;cursor:pointer"><span style="font-size:30px">${G.e}</span><span><b style="color:#1e1b4b;font-size:1.05em">${G.t}</b><br><span style="color:#64748b;font-size:.88em">${G.d}</span></span></button>`).join('')}</div>`);
})();

/* =====================================================================
   VRAIS JEUX — interactifs, avec l'idée mathématique dévoilée à la fin
   ===================================================================== */
(function(){
const box=h=>`<div class="rcard" style="text-align:center">${h}</div>`;
const btn=(t,f,c,ex)=>`<button onclick="${f}" style="border:0;border-radius:14px;padding:12px 16px;margin:4px;font:inherit;font-weight:800;font-size:1.05em;background:${c||'#7c3aed'};color:#fff;cursor:pointer;${ex||''}">${t}</button>`;
const big=t=>`<div style="font-size:42px;font-weight:900;color:#1e1b4b;margin:10px 0">${t}</div>`;
const note=t=>`<div style="background:#f5f3ff;border-radius:14px;padding:10px 12px;margin-top:12px;text-align:left;font-size:.95em;line-height:1.5">💡 ${t}</div>`;
const set=h=>{if(!/⚡ Calcul éclair|Temps écoulé/.test(h))clearInterval(window.__ecl);const el=document.querySelector('#sheet .rcard');if(el)el.outerHTML=box(h);else sheet(box(h));};

/* ---------- 1. Devine le nombre ---------- */
let D={};
window.gDev=()=>{D={x:Math.floor(Math.random()*101),n:0,lo:0,hi:100,v:'',log:[]};gDevDraw();};
window.gDevKey=k=>{if(k==='⌫')D.v=D.v.slice(0,-1);else if(k==='OK'){const g=+D.v;if(D.v===''||g>100)return;D.n++;D.v='';if(g===D.x){gDevWin();return;}D.log.unshift(`${g} → ${g<D.x?'plus grand ⬆️':'plus petit ⬇️'}`);if(g<D.x)D.lo=Math.max(D.lo,g+1);else D.hi=Math.min(D.hi,g-1);}else if(D.v.length<3)D.v+=k;gDevDraw();};
function gDevDraw(){const keys=['7','8','9','4','5','6','1','2','3','⌫','0','OK'];
  set(`<div class="rc-t">🔢 Devine le nombre</div><div style="color:#64748b">J'ai choisi un nombre entier entre 0 et 100.</div>
  <div style="margin:10px auto;height:14px;max-width:300px;background:#e5e7eb;border-radius:8px;position:relative;overflow:hidden"><i style="position:absolute;left:${D.lo}%;width:${Math.max(1,D.hi-D.lo+1)}%;top:0;bottom:0;background:#a78bfa;border-radius:8px"></i></div>
  <div style="font-size:.85em;color:#6d28d9">il reste ${D.lo} à ${D.hi}</div>${big(D.v||'?')}
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:260px;margin:0 auto">${keys.map(k=>`<button onclick="gDevKey('${k}')" style="border:0;border-radius:12px;padding:12px;font:inherit;font-weight:800;font-size:1.2em;background:${k==='OK'?'#7c3aed':'#f1f5f9'};color:${k==='OK'?'#fff':'#1e1b4b'}">${k}</button>`).join('')}</div>
  <div style="margin-top:10px;font-size:.95em;color:#334155;min-height:60px">${D.log.slice(0,4).join('<br>')}</div><div style="color:#64748b;font-size:.85em">Essais : ${D.n}</div>`);}
function gDevWin(){set(`<div class="rc-t">🎉 Trouvé : ${D.x} !</div>${big(D.n+' essai'+(D.n>1?'s':''))}${D.n<=7?'<div style="color:#15803d;font-weight:800">Stratégie parfaite !</div>':''}
  ${note(`<b>L'idée mathématique : la dichotomie.</b> En proposant toujours le milieu de ce qui reste (50, puis 25 ou 75…), on coupe les possibilités en deux à chaque essai. 101 nombres → 50 → 25 → 12 → 6 → 3 → 1 : <b>7 essais suffisent toujours</b>, car 2⁷ = 128 dépasse 101. Pour 1 000 nombres, 10 essais ; pour un million, 20. C'est la méthode qu'on utilise en Terminale pour encadrer une solution, et celle des ordinateurs pour chercher dans une liste triée.`)}
  <div style="margin-top:10px">${btn('Rejouer','gDev()')}${btn('L’appli devine le tien','gDevRev()','#0ea5e9')}</div>`);}
/* l'appli devine ton nombre */
let R={};
window.gDevRev=()=>{R={lo:0,hi:100,n:1};R.g=50;gRevDraw();};
window.gRevAns=a=>{if(a==='='){set(`<div class="rc-t">😎 Trouvé en ${R.n} essai${R.n>1?'s':''}</div>${big(R.g)}${note('J\'ai toujours proposé le milieu de l\'intervalle restant : la dichotomie garantit de trouver en 7 essais au plus entre 0 et 100.')}<div style="margin-top:10px">${btn('Encore','gDevRev()','#0ea5e9')}${btn('À toi de deviner','gDev()')}</div>`);return;}
  if(a==='+')R.lo=R.g+1;else R.hi=R.g-1;if(R.lo>R.hi){set(`<div class="rc-t">🤔 Tu as dû te tromper quelque part</div>${btn('Recommencer','gDevRev()','#0ea5e9')}`);return;}R.n++;R.g=Math.floor((R.lo+R.hi)/2);gRevDraw();};
function gRevDraw(){set(`<div class="rc-t">🧠 Pense à un nombre entre 0 et 100</div><div style="color:#64748b">Je le trouve en 7 essais maximum.</div><div style="font-size:.9em;margin-top:8px">Essai n° ${R.n} : est-ce</div>${big(R.g)}${btn('C\'est plus ⬆️',"gRevAns('+')",'#16a34a')}${btn('C\'est moins ⬇️',"gRevAns('-')",'#dc2626')}<br>${btn('Trouvé ! 🎯',"gRevAns('=')",'#7c3aed')}<div style="font-size:.85em;color:#6d28d9;margin-top:6px">il reste ${R.lo} à ${R.hi}</div>`);}

/* ---------- 2. Le jeu des allumettes (Nim) ---------- */
let N={};
window.gNim=()=>{N={m:21,turn:'toi',log:''};gNimDraw();};
window.gNimTake=k=>{if(N.m<=1||k>N.m)return;N.m-=k;N.log=`Tu prends ${k}.`;if(N.m===1){gNimEnd('user');return;}if(N.m===0){gNimEnd('app');return;}
  let a=(N.m-1)%4;if(a===0)a=1+Math.floor(Math.random()*Math.min(3,N.m-1));N.m-=a;N.log+=` J'en prends ${a}.`;if(N.m===1){gNimEnd('app');return;}gNimDraw();};
function gNimDraw(){set(`<div class="rc-t">🔥 Le jeu des allumettes</div><div style="color:#64748b;font-size:.92em">Chacun son tour, on prend 1, 2 ou 3 allumettes. <b>Celui qui prend la dernière a perdu.</b></div>
  <div style="font-size:26px;letter-spacing:2px;margin:14px 0;line-height:1.3">${'🧨'.repeat(0)}${'<span style="display:inline-block;width:8px;height:44px;margin:3px;border-radius:3px;background:linear-gradient(#ef4444 0 18%,#f5d0a9 18%)"></span>'.repeat(N.m)}</div>
  <div style="font-weight:800">${N.m} allumette${N.m>1?'s':''}</div><div style="color:#334155;min-height:22px;margin:4px 0">${N.log}</div>
  ${[1,2,3].filter(k=>k<=N.m).map(k=>btn('Prendre '+k,`gNimTake(${k})`)).join('')}`);}
function gNimEnd(w){set(`<div class="rc-t">${w==='user'?'🎉 Bravo, tu as gagné !':'😈 J\'ai gagné…'}</div><div style="color:#334155">${N.log}${w==='user'?' Il me reste la dernière allumette : j\'ai perdu.':' La dernière allumette est pour toi.'}</div>
  ${note('<b>L\'idée mathématique : les restes de la division par 4.</b> Pour gagner, il faut laisser à l\'adversaire 1, 5, 9, 13, 17 ou 21 allumettes, c\'est-à-dire un nombre de la forme 4k + 1. Quoi qu\'il prenne (1, 2 ou 3), tu complètes à 4 et tu retombes sur cette forme. Au départ il y en a 21 = 4 × 5 + 1 : celui qui commence est donc en mauvaise posture… sauf si l\'autre se trompe. C\'est un raisonnement par récurrence et d\'arithmétique modulaire.')}
  <div style="margin-top:10px">${btn('Revanche','gNim()')}</div>`);}

/* ---------- 3. Le compte est bon : faire 24 ---------- */
let V={};const SOLV=[[1,2,3,4],[2,3,4,6],[1,5,5,5],[3,3,8,8],[4,4,6,6],[2,2,6,6],[1,3,4,6],[2,4,6,8],[1,2,7,7],[3,4,5,6],[2,3,5,12],[1,1,4,6],[2,5,5,10],[1,6,6,8],[3,3,3,3],[4,5,6,7]];
window.g24=()=>{const c=SOLV[Math.floor(Math.random()*SOLV.length)];V={start:c.slice(),c:c.map(v=>({v,used:false})),sel:null,op:null,hist:[]};g24Draw();};
window.g24Num=i=>{const c=V.c[i];if(c.used)return;if(V.sel===null||V.op===null){V.sel=i;g24Draw();return;}if(i===V.sel)return;const a=V.c[V.sel].v,b=c.v;let r;
  if(V.op==='+')r=a+b;else if(V.op==='−')r=a-b;else if(V.op==='×')r=a*b;else{if(b===0)return;r=a/b;}
  V.hist.push(`${fmt(a)} ${V.op} ${fmt(b)} = ${fmt(r)}`);V.c[V.sel].used=true;c.v=r;V.sel=i;V.op=null;
  const left=V.c.filter(x=>!x.used);if(left.length===1){if(Math.abs(left[0].v-24)<1e-9){set(`<div class="rc-t">🎉 24 !</div><div style="line-height:1.7">${V.hist.join('<br>')}</div>${note('<b>L\'idée mathématique : les priorités et l\'ordre des opérations.</b> Le même calcul peut s\'écrire en une ligne avec des parenthèses, par exemple ' + V.hist.length + ' étapes ici. Chercher une combinaison, c\'est explorer un arbre de possibilités : avec 4 nombres, il y a plus de 9 000 façons de combiner, d\'où l\'intérêt de raisonner (viser 4 × 6, 3 × 8, 2 × 12…).')}<div style="margin-top:10px">${btn('Nouvelle donne','g24()')}</div>`);return;}else{V.msg='Raté : il reste '+fmt(left[0].v)+'. Recommence ou change de donne.';}}
  g24Draw();};
window.g24Op=o=>{if(V.sel===null)return;V.op=o;g24Draw();};
window.g24Reset=()=>{V.c=V.start.map(v=>({v,used:false}));V.sel=null;V.op=null;V.hist=[];V.msg='';g24Draw();};
const fmt=v=>Number.isInteger(v)?String(v):String(Math.round(v*100)/100).replace('.',',');
function g24Draw(){set(`<div class="rc-t">🃏 Le compte est bon : fais 24</div><div style="color:#64748b;font-size:.92em">Utilise les 4 nombres, chacun une fois, avec + − × ÷. Touche un nombre, une opération, puis un autre nombre.</div>
  <div style="display:flex;justify-content:center;gap:10px;margin:16px 0;flex-wrap:wrap">${V.c.map((c,i)=>c.used?'':`<button onclick="g24Num(${i})" style="width:64px;height:84px;border-radius:14px;border:3px solid ${V.sel===i?'#7c3aed':'#e5e7eb'};background:#fff;font:inherit;font-size:26px;font-weight:900;color:#1e1b4b;box-shadow:0 4px 0 #e5e7eb">${fmt(c.v)}</button>`).join('')}</div>
  <div>${['+','−','×','÷'].map(o=>`<button onclick="g24Op('${o}')" style="width:56px;height:52px;margin:4px;border-radius:12px;border:0;font:inherit;font-size:24px;font-weight:900;background:${V.op===o?'#7c3aed':'#ede9fe'};color:${V.op===o?'#fff':'#5b21b6'}">${o}</button>`).join('')}</div>
  <div style="min-height:40px;margin-top:8px;color:#334155;font-size:.95em">${V.hist.join(' · ')}${V.msg?`<div style="color:#b91c1c">${V.msg}</div>`:''}</div>
  ${btn('↺ Recommencer','g24Reset()','#64748b')}${btn('Autre donne','g24()','#0ea5e9')}`);}

/* ---------- 4. Calcul éclair : 60 secondes ---------- */
let E={};
const eq=()=>{const t=Math.floor(Math.random()*6);let a,b,q,r;
  if(t===0){a=10+Math.floor(Math.random()*40);b=10+Math.floor(Math.random()*40);q=`${a} + ${b}`;r=a+b;}
  else if(t===1){a=2+Math.floor(Math.random()*11);b=2+Math.floor(Math.random()*11);q=`${a} × ${b}`;r=a*b;}
  else if(t===2){b=2+Math.floor(Math.random()*9);r=2+Math.floor(Math.random()*11);a=b*r;q=`${a} ÷ ${b}`;}
  else if(t===3){a=2+Math.floor(Math.random()*4);b=2+Math.floor(Math.random()*4);q=`${a}<sup>${b}</sup>`;r=a**b;}
  else if(t===4){r=Math.floor(Math.random()*12)+2;q=`√${r*r}`;}
  else{a=[10,20,25,50][Math.floor(Math.random()*4)];b=[20,40,60,80,100,200][Math.floor(Math.random()*6)];q=`${a} % de ${b}`;r=a*b/100;}
  return {q,r};};
window.gEcl=()=>{clearInterval(E.t);E={s:0,n:0,end:Date.now()+60000,v:'',e:eq()};window.__ecl=E.t=setInterval(()=>{if(!document.querySelector('#sheetw.open')){clearInterval(E.t);return;}if(Date.now()>=E.end){clearInterval(E.t);gEclEnd();}else gEclDraw();},250);gEclDraw();};
window.gEclKey=k=>{if(Date.now()>=E.end)return;if(k==='⌫')E.v=E.v.slice(0,-1);else if(k==='OK'){if(E.v==='')return;if(+E.v.replace(',','.')===E.e.r){E.s++;E.flash='#dcfce7';}else E.flash='#fee2e2';E.n++;E.v='';E.e=eq();}else if(E.v.length<5)E.v+=k;gEclDraw();};
function gEclDraw(){const left=Math.max(0,Math.ceil((E.end-Date.now())/1000)),keys=['7','8','9','4','5','6','1','2','3',',','0','⌫'];
  set(`<div class="rc-t" style="display:flex;justify-content:space-between"><span>⚡ Calcul éclair</span><span style="color:${left<10?'#dc2626':'#6d28d9'}">⏱ ${left} s</span></div><div style="font-weight:800;color:#15803d">${E.s} bonne${E.s>1?'s':''} réponse${E.s>1?'s':''}</div>
  <div style="background:${E.flash||'#fff'};border-radius:14px;transition:background .3s">${big(E.e.q)}</div><div style="font-size:30px;font-weight:900;color:#7c3aed;min-height:40px">${E.v||'…'}</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:260px;margin:0 auto">${keys.map(k=>`<button onclick="gEclKey('${k}')" style="border:0;border-radius:12px;padding:11px;font:inherit;font-weight:800;font-size:1.2em;background:#f1f5f9;color:#1e1b4b">${k}</button>`).join('')}</div>${btn('Valider','gEclKey(\'OK\')','#7c3aed','width:260px;margin-top:8px')}`);E.flash='';}
function gEclEnd(){const p=PP();p.eclBest=Math.max(p.eclBest||0,E.s);save&&save();
  set(`<div class="rc-t">⏱ Temps écoulé !</div>${big(E.s+' / '+E.n)}<div>Record : <b>${p.eclBest}</b></div>${note('<b>Pourquoi s\'entraîner au calcul de tête ?</b> En maths, la difficulté vient rarement du calcul lui-même, mais il occupe la mémoire de travail : quand 7 × 8 ou 25 % de 80 sont automatiques, l\'esprit reste libre pour le raisonnement. C\'est ce que montrent les recherches sur la charge cognitive.')}<div style="margin-top:10px">${btn('Rejouer','gEcl()')}</div>`);}

/* ---------- menu ---------- */
const REAL=[['gDev()','🔢','Devine le nombre','Entre 0 et 100, en le moins d\'essais possible — ou laisse l\'appli deviner le tien','#7c3aed'],['gNim()','🔥','Le jeu des allumettes','Bats l\'appli… si tu trouves sa stratégie','#ef4444'],['g24()','🃏','Le compte est bon','Fais 24 avec 4 nombres et + − × ÷','#0ea5e9'],['gEcl()','⚡','Calcul éclair','Un maximum de calculs en 60 secondes','#f59e0b']];
const old=window.openGames;
window.openGames=()=>{clearInterval(window.__ecl);sheet(`<div class="rcard"><div class="rc-t">🎲 Jeux mathématiques</div><div style="color:#64748b;font-size:.92em;margin-bottom:10px">Pour se détendre. Chaque jeu cache une idée du programme, dévoilée à la fin.</div>
  ${REAL.map(([f,e,t,d,c])=>`<button onclick="${f}" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:16px;padding:12px 14px;margin:0 0 10px;background:linear-gradient(135deg,${c}26,${c}10);font:inherit;cursor:pointer"><span style="font-size:32px">${e}</span><span><b style="color:#1e1b4b;font-size:1.05em">${t}</b><br><span style="color:#64748b;font-size:.88em">${d}</span></span></button>`).join('')}
  <button onclick="oldGames()" style="width:100%;border:0;border-radius:14px;padding:10px;background:#f1f5f9;font:inherit;font-weight:700;color:#475569">🧩 Quiz : énigmes, intrus, courbes, ordres de grandeur →</button></div>`);};
window.oldGames=old;
})();
