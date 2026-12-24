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
