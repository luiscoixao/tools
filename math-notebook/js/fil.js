/* =====================================================================
   LE FIL — des cartes plein écran qu'on fait défiler du doigt, comme un
   réseau social : défis éclair tirés des chapitres travaillés, calcul de
   tête, énigmes, curiosités vérifiées, carte dorée rare, série, et une
   pause proposée toutes les 15 cartes (on peut s'arrêter sans rien perdre).
   ===================================================================== */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sv=()=>{try{save&&save();}catch(e){}};

/* ---------- curiosités (faits établis) ---------- */
const CURIO=[
['🎂','Le paradoxe des anniversaires','Dans un groupe de seulement <b>23 personnes</b>, il y a plus d\'une chance sur deux que deux d\'entre elles aient le même jour d\'anniversaire.','Ce n\'est pas 23 contre 365 : on compare toutes les <b>paires</b> possibles, et 23 personnes forment déjà 253 paires.'],
['📄','Plier une feuille 42 fois','Une feuille de 0,1 mm d\'épaisseur, pliée en deux 42 fois (si c\'était possible), dépasserait la distance de la Terre à la Lune.','Chaque pli double l\'épaisseur : 0,1 mm × 2⁴² ≈ 440 000 km, alors que la Lune est à environ 384 000 km. C\'est la force des suites géométriques.'],
['♾️','0,999… = 1','Le nombre 0,9999… (avec une infinité de 9) est exactement égal à 1.','Si x = 0,999…, alors 10x = 9,999…, donc 10x − x = 9 : 9x = 9, x = 1.'],
['🔢','Les nombres premiers ne s\'arrêtent jamais','Il existe une infinité de nombres premiers. Euclide l\'a démontré il y a environ 2 300 ans.','S\'il y en avait un nombre fini, on les multiplierait tous et on ajouterait 1 : ce nouveau nombre ne serait divisible par aucun d\'eux. Contradiction.'],
['🐚','Le nombre d\'or caché dans Fibonacci','Dans la suite 1, 1, 2, 3, 5, 8, 13, 21…, le quotient de deux termes voisins se rapproche de 1,618…, le nombre d\'or.','21 ÷ 13 ≈ 1,615 ; 34 ÷ 21 ≈ 1,619 ; et ainsi de suite vers (1 + √5)/2.'],
['🚪','Le problème de Monty Hall','Trois portes, une voiture derrière l\'une. Tu en choisis une ; l\'animateur ouvre une porte perdante. <b>Changer de porte</b> te fait gagner 2 fois sur 3.','Ta première porte n\'avait qu\'1 chance sur 3. Les 2 chances sur 3 restantes se reportent sur l\'autre porte fermée.'],
['🌾','Les grains de riz de l\'échiquier','1 grain sur la première case, 2 sur la deuxième, 4, 8… sur 64 cases : au total environ 18 milliards de milliards de grains.','Le total vaut 2⁶⁴ − 1 ≈ 1,8 × 10¹⁹, bien plus que toute la production mondiale de riz.'],
['📜','D\'où vient le mot « algorithme » ?','Il vient du nom d\'al-Khwârizmî, savant de Bagdad du IXᵉ siècle. Le mot « algèbre » vient du titre de son livre (al-jabr).','Son traité expliquait comment résoudre les équations pas à pas : la méthode, avant tout.'],
['🟰','Qui a inventé le signe = ?','Le Gallois Robert Recorde, en 1557. Il disait que rien n\'est plus égal que deux traits parallèles.','Avant lui, on écrivait « est égal à » en toutes lettres.'],
['🏨','L\'hôtel infini','Il y a autant de nombres pairs que de nombres entiers : on peut les associer un à un (1↔2, 2↔4, 3↔6…).','Avec l\'infini, une partie peut être « aussi grande » que le tout. En revanche, Cantor a montré qu\'il y a strictement plus de nombres réels que d\'entiers.'],
['🧩','Le dernier théorème de Fermat','Fermat avait écrit en 1637 avoir une preuve « merveilleuse » qui ne tenait pas dans la marge. Il a fallu attendre Andrew Wiles, en 1994.','L\'énoncé : aⁿ + bⁿ = cⁿ n\'a aucune solution en entiers positifs dès que n vaut 3 ou plus.'],
['🐝','Pourquoi des hexagones chez les abeilles ?','Parmi les façons de découper un plan en cases de même aire, l\'hexagone est celle qui utilise le moins de bord, donc le moins de cire.','C\'était une conjecture très ancienne ; Thomas Hales l\'a démontrée en 1999.'],
['🚕','1729, le nombre du taxi','1729 est le plus petit nombre qui s\'écrit de deux façons comme somme de deux cubes : 1³ + 12³ et 9³ + 10³.','Ramanujan l\'avait remarqué de tête, à propos du numéro d\'un taxi, lors d\'une visite de son collègue Hardy.'],
['🔺','Un triangle à trois angles droits','Sur une sphère, un triangle peut avoir trois angles droits : la somme de ses angles fait alors 270°.','Pars du pôle Nord, descends jusqu\'à l\'équateur, longe-le d\'un quart de tour, puis remonte au pôle. Le « 180° » ne vaut que sur une surface plane.'],
['🎗️','Le ruban à une seule face','Prends une bande de papier, fais-lui un demi-tour et colle les bouts : tu obtiens un ruban de Möbius, qui n\'a qu\'une face et qu\'un bord.','Trace une ligne au milieu sans lever le crayon : tu reviens au départ après être passé « des deux côtés ».'],
['✨','Les nombres parfaits','6 = 1 + 2 + 3 : il est égal à la somme de ses diviseurs (sauf lui-même). 28 = 1 + 2 + 4 + 7 + 14 aussi.','On ne connaît qu\'une cinquantaine de nombres parfaits, et on ne sait toujours pas s\'il en existe un impair.'],
['🪞','Un carré qui fait un palindrome','111 111 111 × 111 111 111 = 12 345 678 987 654 321.','On le voit en posant la multiplication : les retenues n\'apparaissent jamais, chaque colonne ajoute 1 de plus jusqu\'au milieu.'],
['🃏','Mélanger un jeu de cartes','Il y a environ 8 × 10⁶⁷ façons d\'ordonner un jeu de 52 cartes. Un vrai mélange donne presque sûrement un ordre jamais vu dans l\'histoire.','Ce nombre, c\'est 52! = 52 × 51 × 50 × … × 1.'],
['1️⃣','La loi de Benford','Dans beaucoup de données réelles (populations, factures, longueurs de fleuves), environ 30 % des nombres commencent par le chiffre 1.','On s\'en sert pour repérer des chiffres inventés dans des comptes : un faussaire met trop souvent des 5 ou des 7.'],
['💶','La règle de 72','Pour savoir en combien d\'années un placement double, divise 72 par le taux : à 6 % par an, environ 12 ans.','C\'est une approximation du calcul exact avec le logarithme : ln 2 ≈ 0,69.'],
['🗺️','Quatre couleurs suffisent','N\'importe quelle carte de pays peut être coloriée avec 4 couleurs, sans que deux pays voisins aient la même.','Démontré en 1976 par Appel et Haken : la première grande preuve vérifiée par ordinateur.'],
['🔍','Google vient d\'un nombre','Un « googol » est 10¹⁰⁰ : un 1 suivi de cent zéros. Le nom de Google en est inspiré.','C\'est plus que le nombre d\'atomes estimé dans l\'univers observable (environ 10⁸⁰).'],
['🥧','π n\'en finit pas','On connaît aujourd\'hui plus de 100 000 milliards de décimales de π, et elles ne se répètent jamais.','Lambert a démontré en 1761 que π est irrationnel. Pour la NASA, une quinzaine de décimales suffisent largement.'],
['🏅','Le prix refusé','Grigori Perelman a résolu la conjecture de Poincaré en 2003, puis a refusé la médaille Fields en 2006 et un prix d\'un million de dollars.','Il a déclaré que sa contribution n\'était pas plus grande que celle d\'autres mathématiciens.'],
['🌟','Maryam Mirzakhani','En 2014, l\'Iranienne Maryam Mirzakhani est devenue la première femme à recevoir la médaille Fields, la plus haute récompense en mathématiques.','Elle étudiait la géométrie des surfaces courbes.'],
['🏃','Achille et la tortue','1/2 + 1/4 + 1/8 + 1/16 + … : on additionne une infinité de nombres, et pourtant le total vaut exactement 1.','Chaque terme comble la moitié de ce qui manque pour arriver à 1. C\'est une série géométrique.'],
['⚓','Pedro Nunes, mathématicien portugais','Pedro Nunes (1502-1578), cosmographe du roi du Portugal, a inventé le « nónio », un système pour lire des fractions de degré sur les instruments de navigation.','Il a aussi étudié la loxodromie, la route à cap constant suivie par les navires sur le globe.'],
['🔟','Les chiffres « arabes » viennent d\'Inde','Nos chiffres de 0 à 9 et l\'écriture par position sont nés en Inde, transmis par le monde arabe, puis popularisés en Europe par Fibonacci en 1202.','Avant, en Europe, on calculait en chiffres romains, sans zéro : essaie de poser XLVII × XIII !'],
['🧮','e^{iπ} + 1 = 0','La formule d\'Euler relie en une ligne les cinq nombres les plus célèbres : 0, 1, π, e et i.','On la voit en Terminale avec la forme exponentielle des nombres complexes.'],
['📐','La diagonale du carré','La diagonale d\'un carré de côté 1 mesure √2 ≈ 1,414…, un nombre qui ne s\'écrit pas comme une fraction.','Cette découverte des Grecs anciens a montré qu\'il existe des longueurs « incommensurables ».']
];

/* ---------- énigmes (réponse vérifiée) ---------- */
const ENIG=[
['Une batte et une balle coûtent 1,10 € en tout. La batte coûte 1 € de plus que la balle. Combien coûte la balle ?','0,05 €',['0,10 €','0,01 €','0,15 €'],'Si la balle coûte 0,10 €, la batte coûte 1,10 € et le total ferait 1,20 €. Avec 0,05 € : batte 1,05 €, total 1,10 €.'],
['5 machines fabriquent 5 objets en 5 minutes. Combien de temps faut-il à 100 machines pour fabriquer 100 objets ?','5 minutes',['100 minutes','20 minutes','1 minute'],'Chaque machine fait 1 objet en 5 minutes. 100 machines font donc 100 objets en 5 minutes.'],
['Des nénuphars doublent leur surface chaque jour et couvrent tout le lac en 48 jours. En combien de jours couvrent-ils la moitié du lac ?','47 jours',['24 jours','36 jours','46 jours'],'Ils doublent chaque jour : la veille du jour où le lac est plein, il est à moitié couvert.'],
['Un escargot au fond d\'un puits de 10 m monte de 3 m le jour et glisse de 2 m la nuit. En combien de jours sort-il ?','8 jours',['10 jours','7 jours','9 jours'],'Il gagne 1 m par jour complet. Après 7 jours il est à 7 m ; le 8ᵉ jour il monte de 3 m et atteint 10 m : il sort avant de glisser.'],
['10 personnes se serrent toutes la main une fois. Combien de poignées de main ?','45',['100','90','50'],'Chacune serre 9 mains : 10 × 9 = 90, mais chaque poignée est comptée deux fois : 90 ÷ 2 = 45.'],
['Un père a 4 fois l\'âge de son fils. Dans 20 ans, il aura le double. Quel âge a le fils ?','10 ans',['5 ans','15 ans','20 ans'],'Fils f, père 4f. Dans 20 ans : 4f + 20 = 2(f + 20), donc 2f = 20 et f = 10. Vérif : 40 + 20 = 60 = 2 × 30.'],
['En 12 heures, combien de fois les aiguilles des heures et des minutes se superposent-elles ?','11 fois',['12 fois','24 fois','10 fois'],'La grande aiguille rattrape la petite toutes les 12/11 h ≈ 1 h 05. En 12 h, cela arrive 11 fois (midi et minuit comptent pour une).'],
['Combien y a-t-il de carrés, de toutes tailles, sur un échiquier 8 × 8 ?','204',['64','128','100'],'64 carrés 1×1, 49 de 2×2, 36 de 3×3… jusqu\'à 1 de 8×8 : 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.'],
['3 chats attrapent 3 souris en 3 minutes. Combien de chats faut-il pour attraper 100 souris en 100 minutes ?','3 chats',['100 chats','33 chats','10 chats'],'3 chats attrapent 1 souris par minute à eux trois. En 100 minutes, ils en attrapent 100.'],
['Pendant une course, tu dépasses le deuxième. Quelle est ta place ?','Deuxième',['Premier','Troisième','On ne peut pas savoir'],'Tu prends la place de celui que tu dépasses : la deuxième.'],
['Tu fais un trajet à l\'aller à 30 km/h et au retour à 60 km/h. Quelle est ta vitesse moyenne ?','40 km/h',['45 km/h','50 km/h','35 km/h'],'Pour 60 km : aller 2 h, retour 1 h. 120 km en 3 h = 40 km/h. On passe plus de temps à la vitesse lente.'],
['Une brique pèse 1 kg plus une demi-brique. Combien pèse la brique ?','2 kg',['1,5 kg','1 kg','3 kg'],'Si la brique pèse b : b = 1 + b/2, donc b/2 = 1 et b = 2 kg.'],
['Combien vaut la moitié des deux tiers des trois quarts des quatre cinquièmes de 100 ?','20',['25','10','40'],'100 × 4/5 = 80, × 3/4 = 60, × 2/3 = 40, × 1/2 = 20. Ou d\'un coup : les fractions se simplifient en 1/5.'],
['Quel est le plus petit nombre divisible par tous les entiers de 1 à 10 ?','2520',['3628800','1260','5040'],'Il faut 2³ (pour 8), 3² (pour 9), 5 et 7 : 8 × 9 × 5 × 7 = 2520.'],
['Combien un hexagone (6 côtés) a-t-il de diagonales ?','9',['6','12','15'],'Chaque sommet se relie à 3 sommets non voisins : 6 × 3 = 18, compté deux fois : 9.'],
['On lance une pièce 3 fois. Quelle est la probabilité d\'avoir au moins un pile ?','7/8',['3/4','1/2','2/3'],'Le seul cas sans pile est « face, face, face » : 1/8. Donc 1 − 1/8 = 7/8.'],
['Un nombre à deux chiffres : la somme de ses chiffres est 7, et en inversant ses chiffres on ajoute 27. Quel est ce nombre ?','25',['16','34','52'],'25 → 52 : 52 − 25 = 27, et 2 + 5 = 7.'],
['Combien de zéros se trouvent à la fin de 100! (1 × 2 × … × 100) ?','24',['20','10','11'],'Chaque zéro vient d\'un 5 × 2. On compte les 5 : 20 multiples de 5, plus 4 de plus pour 25, 50, 75, 100 : 24.'],
['Une feuille A4 coupée en deux donne deux A5 de même forme. Le rapport longueur / largeur d\'une feuille A est donc…','√2 ≈ 1,41',['2','1,5','Le nombre d\'or'],'Si L/l = l/(L/2), alors L² = 2l², donc L/l = √2. C\'est pour ça que l\'A4 mesure 29,7 × 21 cm.'],
['Dans un tiroir : 10 chaussettes noires et 10 blanches, dans le noir. Combien en prendre au minimum pour être sûr d\'avoir une paire ?','3',['2','11','21'],'Avec 3 chaussettes et seulement 2 couleurs, deux sont forcément de la même couleur (principe des tiroirs).'],
['Un article baisse de 50 %, puis remonte de 50 %. Par rapport au prix de départ, il est…','25 % moins cher',['Au même prix','50 % moins cher','25 % plus cher'],'100 € → 50 € → 50 × 1,5 = 75 €. Les pourcentages ne se compensent pas : ils s\'appliquent à des bases différentes.'],
['Si 1 = 5, 2 = 25, 3 = 125, 4 = 625, alors 5 = ?','1',['3125','3025','5'],'L\'énoncé commence par « 1 = 5 » : donc 5 = 1. (Le piège : on cherche la suite des puissances de 5.)'],
['Un nombre multiplié par lui-même donne 2 fois lui-même. Il n\'est pas nul. Quel est-il ?','2',['1','4','√2'],'x × x = 2x et x ≠ 0 : on divise par x, x = 2.'],
['Combien de fois le chiffre 9 apparaît-il quand on écrit tous les nombres de 1 à 100 ?','20',['10','11','19'],'10 fois en chiffre des unités (9, 19, …, 99) et 10 fois en chiffre des dizaines (90 à 99) : 20.']
];

/* ---------- calcul de tête ---------- */
function calc(){const t=R(0,13),fm=v=>String(Math.round(v*100)/100).replace('.',',');let q,a,why,tm=9;const C=window.CM;
  if(t===0){const x=R(12,79),y=pk([R(12,79),R(1,7)*10+9,R(1,7)*10+8]);q=`${x} + ${y}`;a=x+y;why=C.add(x,y);}
  else if(t===1){const y=R(12,69),x=y+R(8,60);q=`${x} − ${y}`;a=x-y;why=C.sub(x,y);}
  else if(t===2){const x=R(12,29),y=R(3,9);q=`${x} × ${y}`;a=x*y;why=C.mul(x,y);}
  else if(t===3){const x=R(12,68);q=`${x} × 5`;a=x*5;why=C.mul(x,5);}
  else if(t===4){const x=R(3,16);q=`${x} × 25`;a=x*25;why=C.mul(x,25);}
  else if(t===5){const x=R(12,19),k=pk([9,11]);q=`${x} × ${k}`;a=x*k;why=C.mul(x,k);}
  else if(t===6){const x=pk([15,25,35,45,R(11,24)]);q=`${x}²`;a=x*x;why=C.sq(x);}
  else if(t===7){const p=pk([10,15,20,25,30,40,50,75,5]),b=pk([40,60,80,120,200,240,360]);q=`${p} % de ${b}`;a=p*b/100;why=C.pct(p,b);}
  else if(t===8){const y=pk([4,5,6,7,8,9,12,15]),k=pk([R(6,15),R(11,19)]),x=y*k;q=`${x} ÷ ${y}`;a=k;why=C.div(x,y);}
  else if(t===9){const x=R(101,499),y=pk([R(101,399),R(1,3)*100+99,R(1,3)*100+98]);q=`${x} + ${y}`;a=x+y;why=C.add(x,y);tm=14;}
  else if(t===10){const x=R(301,900),y=R(102,299);q=`${x} − ${y}`;a=x-y;why=C.sub(x,y);tm=14;}
  else if(t===11){const y=R(180,480),x=y+R(6,28);q=`${x} − ${y}`;a=x-y;why=C.sub(x,y);tm=12;}
  else if(t===12){const x=pk([0.5,0.25,0.2,0.1]),b=pk([36,48,60,84,120]);q=`${fm(x)} × ${b}`;a=x*b;why=C.dec(x,b);}
  else{const x=pk([2,3,5]),n=x===2?R(5,10):x===3?R(3,5):R(2,4);q=`${x}^${n}`;a=x**n;why=C.pow(x,n);}
  const opts=new Set([a]);const d=[1,-1,10,-10,2,a>50?a*0.1|0:3];while(opts.size<4){const v=a+pk(d)*(Math.random()<.5?1:-1);if(v>0&&v!==a)opts.add(v);}
  const nm=(why.match(/<b>([^<]*)\.<\/b>/)||[])[1]||'';const GEN={'Décomposer':'ajoute ou retire d\'abord les centaines ou les dizaines, puis le reste.','Compenser':'arrondis le nombre qui finit par 8 ou 9 à la dizaine, calcule, puis corrige.','Conserver l\'écart':'ajoute le même nombre aux deux termes pour rendre le second rond : la différence ne change pas.','Compléter (compter en avant)':'pars du plus petit nombre et compte ce qui manque pour atteindre le plus grand.','Distributivité':'coupe le grand nombre en dizaines + unités, multiplie chaque morceau, puis additionne.','Distributivité (par le haut)':'arrondis à la dizaine du dessus, multiplie, puis retire ce que tu as compté en trop.','Les zéros à part':'calcule sans les zéros, puis remets-les à la fin.','Les carrés qui finissent par 5':'multiplie le chiffre des dizaines par son suivant, puis écris 25 derrière.','Identité (a + b)²':'(a + b)² = a² + 2ab + b², avec a un nombre rond.','Identité (a − b)²':'(a − b)² = a² − 2ab + b², avec a un nombre rond.','Penser à la multiplication':'cherche le nombre qui, multiplié par le diviseur, redonne le nombre de départ.','De proche en proche':'multiplie par le même nombre à chaque étape, sans sauter d\'étape.'};
  return {kind:'calc',tag:'⚡ Calcul éclair',q:`Combien font <b style="font-size:1.5em">${q}</b> ?`,good:fm(a),opts:shuf([...opts].map(fm)),why,timer:tm,hint:nm?`<b>${nm}</b>${GEN[nm]?' : '+GEN[nm]:''}`:''};}

/* ---------- défi tiré des chapitres ---------- */
/* tout le programme de la 6e à la Terminale (et la Licence si l'élève y travaille) : ~2 000 modèles d'exercices */
let _ids=null;function myIds(){if(_ids)return _ids;const p=PP(),u=(p.elo&&p.elo.u)||{},uni=Object.keys(u).some(x=>/^u/.test(x));
  _ids=[];CH.forEach(c=>c.notions.forEach(n=>{if(!n.seq||!n.seq.length)return;if(/^u/.test(n.id)&&!uni)return;for(let k=0;k<Math.min(4,Math.ceil(n.seq.length/4));k++)_ids.push(n.id);}));return _ids;}
const sstrip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\$/g,'');
function twinH(id,i,it){const q0=sstrip(it.q),a0=String(it.a[0]);for(let k=0;k<12;k++){let t;try{t=seqItem(id,i);}catch(e){return '';}if(!t||!t.steps||!t.steps.length)return '';
    if(sstrip(t.q)!==q0&&String(t.a[0])!==a0){const st=t.steps.map((x,j)=>Array.isArray(x)?`<div style="margin-top:6px"><b>${j+1}. ${x[0]}</b> : ${x[1]}</div>`:`<div style="margin-top:6px"><b>${j+1}.</b> ${x}</div>`).join('');
      return `<b>Même question avec d'autres nombres :</b><div style="margin-top:6px;font-style:italic">${t.q}</div>${st}<div style="margin-top:6px"><b>Réponse :</b> ${t.a[0]}</div><div style="margin-top:8px;opacity:.8">À toi, avec tes nombres.</div>`;}}return '';}
function essH(n){const m=String(n.rule||'').match(/<div class="cr-res">([\s\S]*?)<\/div>/);return m?m[1].replace(/🎯\s*<b>L'essentiel<\/b><br>/,'<b>Rappel de cours :</b> '):'';}
function prog(){const L=window.FILPROG||[];if(!L.length)return calc();const g=L[nohist('filPg',L.length)];let r;try{r=g.g();}catch(e){return calc();}
  const cl=t=>String(t).replace(/(^|[^\d,])1(?=x)/g,'$1');let [q,good,bads,why,hc]=r;q=cl(q);good=cl(good);why=cl(why);
  let b=[...new Set(bads.map(cl))].filter(x=>x&&x!==good);const m=good.match(/^(−?)(\d+)$/);
  if(m){const v=(m[1]?-1:1)*+m[2];for(const d of [1,-1,2,-2,10,-10]){if(b.length>=3)break;const s=(v+d<0?'−':'')+Math.abs(v+d);if(s!==good&&!b.includes(s))b.push(s);}}
  b=b.slice(0,3);const opts=shuf([good,...b]);
  return {kind:'prog',cat:g.cat,hint:hc||g.h,   /* 5e élément : cours propre à cette forme de question */tag:`📘 ${g.lv} · ${g.th}`,q,good,opts,why,row:opts.length<=3&&opts.every(o=>o.length<12)?1:0};}
function defi(force){const ids=myIds(),p0=PP(),seen=p0.filSeen=p0.filSeen||[];for(let k=0;k<40;k++){const id=force?force.id:pk(ids),n=NOT(id).n,i=force?Math.min(force.i!=null?force.i:Math.floor(n.seq.length/2),n.seq.length-1):R(0,n.seq.length-1);if(!force&&seen.includes(id+'#'+i)&&k<35)continue;let it;try{it=seqItem(id,i);}catch(e){continue;}
    if(!it||!it.a||it.a.length<2)continue;const len=sstrip(it.q).length;if(len>230)continue;
    const good=it.a[0];const st=it.steps&&it.steps.length?it.steps[it.steps.length-1]:null;
    const f1=x=>Array.isArray(x)?`<b>${x[0]}</b> : ${x[1]}`:x;let why=st?f1(st):(it.why||'');
    /* correction pas à pas : toutes les étapes quand elles tiennent (sinon les deux dernières) */
    if(it.steps&&it.steps.length>1){const all=it.steps.map(f1),len=sstrip(all.join(' ')).length;why=(len<=320||it.steps.length<=2?all:all.slice(-2)).join('<br>');}
    const errs={};(it.src||[]).forEach((s,j)=>{if(s>0&&it.errs&&it.errs[s-1])errs[it.a[j]]=it.errs[s-1];});
    seen.push(id+'#'+i);if(seen.length>300)seen.splice(0,60);sv();const f0=it.steps&&it.steps.length?it.steps[0]:null,mo=it.steps&&it.steps.length>1,aide=(it.hints&&it.hints[0])||(f0&&Array.isArray(f0)?`Commence par : <b>${f0[0]}</b>`+(mo&&String(f0[1]).length<90?` — ${f0[1]}`:''):f0&&mo?'Commence par : '+f0:'');
    return {kind:'defi',aide,hint:(window.focusMini&&focusMini(id,i))||essH(n)||String(n.rule||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<div class="(lfig|cr-fig)"[\s\S]*?<\/div>/g,'').replace(/<\/div>\s*<div[^>]*>/g,'<br>').replace(/<\/?(div|p)[^>]*>/g,' ').trim().slice(0,600),tag:(force?'🩹 Exercice raté · ':'🎯 ')+(n.title||'Défi'),dk:force?force.k:null,q:it.q,good,opts:shuf(it.a.slice(0,4)),why,errs,nid:id,seqIdx:i};}
  return calc();}
function enig(){const p=PP(),H=p.filE=p.filE||[];let i,k=0;do{i=R(0,ENIG.length-1);}while(H.includes(i)&&k++<40);H.push(i);if(H.length>ENIG.length-4)H.shift();
  const e=ENIG[i];return {kind:'enig',hint:(window.FILHINT||[])[i],tag:'🧠 Énigme',q:e[0],good:e[1],opts:shuf([e[1],...e[2]]),why:e[3]};}
function curioCard(c){const st=(window.FILSTEPS||{})[c[1]];return {kind:'curio',tag:'🤯 Le saviez-vous ?',icon:c[0],title:c[1],txt:c[2],why:st?st[0]:c[3],quiz:st?st[1]:c[4]};}
function curio(){const p=PP(),H=p.filC=p.filC||[];let i,k=0;do{i=R(0,CURIO.length-1);}while(H.includes(i)&&k++<40);H.push(i);if(H.length>CURIO.length-4)H.shift();
  return curioCard(CURIO[i]);}

const X=window.FILX||{};if(X.curio)CURIO.push(...X.curio);if(X.enig)ENIG.push(...X.enig);
function nohist(key,L){const p=PP(),H=p[key]=p[key]||[];let i,k=0;do{i=R(0,L-1);}while(H.includes(i)&&k++<60);H.push(i);while(H.length>Math.max(1,L-4))H.shift();return i;}
function vf(){const L=X.vf||[];if(!L.length)return calc();const vi=nohist('filV',L.length),e=L[vi];return {kind:'vf',hint:(window.FILHVF||[])[vi]||'',tag:'✔️ Vrai ou faux ?',q:e[0],good:e[1]?'Vrai':'Faux',opts:['Vrai','Faux'],why:e[2],row:1};}
function ordre(){const L=X.ordre||[];if(!L.length)return calc();const e=L[nohist('filO',L.length)];return {kind:'ordre',hint:'Repères : 1 jour = 86 400 s ≈ 10⁵ s ; 1 an ≈ 3 × 10⁷ s ; tour de la Terre ≈ 40 000 km ; 1 km² = 100 ha = 1 000 000 m².',tag:'📏 Ordre de grandeur',q:e[0],good:e[1],opts:shuf([e[1],...e[2]]),why:e[3]};}
function erreur(){const L=X.erreur||[];if(!L.length)return calc();const ei=nohist('filR',L.length),e=L[ei];
  const line=e[0].replace(/\[\[(.+?)\]\]/,'<span style="color:#fecaca;text-decoration:underline wavy #f87171;text-underline-offset:5px">$1</span>');
  const fixed=e[0].replace(/\[\[(.+?)\]\]/,`<span style="color:#bbf7d0;text-decoration:underline #4ade80;text-underline-offset:5px">${e[1]}</span>`);
  return {kind:'erreur',hint:(window.FILHERR||[])[ei]||'',tag:'🕵️ Erreur cachée',q:`La partie soulignée en rouge est fausse :<div style="margin:12px 0;padding:14px;border-radius:12px;background:rgba(0,0,0,.25);font-size:1.15em">${line}</div>Par quoi faut-il la remplacer ?`,good:e[1],opts:shuf([e[1],...e[2]]),why:`<div style="margin-bottom:8px;font-weight:800">${fixed}</div>${e[3]}`};}
function cmp(){const L=X.cmp||[];if(!L.length)return calc();const e=L[nohist('filP',L.length)];const [a,va,b,vb]=Math.random()<.5?e:[e[2],e[3],e[0],e[1]];
  const f=v=>Math.abs(v)>=1000?Math.round(v).toLocaleString('fr-FR'):String(Math.round(v*1000)/1000).replace('.',',');
  return {kind:'cmp',hint:'Donne une valeur approchée de chacun. Repères : π ≈ 3,14 ; e ≈ 2,72 ; √2 ≈ 1,41 ; √3 ≈ 1,73 ; 2¹⁰ ≈ 1 000.',tag:'⚖️ Le plus grand ?',q:'Lequel est le plus grand ?',good:va>vb?a:b,opts:[a,b],row:1,big:1,why:`${a} ≈ ${f(va)} et ${b} ≈ ${f(vb)}.`};}
const FN=[['x²',x=>x*x],['−x²',x=>-x*x],['x³',x=>x**3],['√x',x=>x<0?NaN:Math.sqrt(x)],['1/x',x=>Math.abs(x)<.08?NaN:1/x],['eˣ',x=>Math.exp(x)],['ln x',x=>x<=0.02?NaN:Math.log(x)],['|x|',x=>Math.abs(x)],['2x + 1',x=>2*x+1],['−x + 2',x=>-x+2],['sin x',x=>Math.sin(x*1.5)],['3 (constante)',x=>3]];
const FWHY={'x²':'une courbe en forme de U, posée sur le croisement des axes ; elle monte des deux côtés.',
 '−x²':'un U à l\'envers (∩), dont le sommet touche le croisement des axes ; elle descend des deux côtés.',
 'x³':'elle monte tout le temps : en bas à gauche, en haut à droite, avec un petit palier au croisement des axes.',
 '√x':'elle n\'existe qu\'à droite de l\'axe vertical, part du croisement des axes et monte de moins en moins vite (hauteur 1 au trait « 1 »).',
 '1/x':'deux morceaux séparés : un en haut à droite, un en bas à gauche ; elle ne touche jamais les axes.',
 'eˣ':'toujours au-dessus de l\'axe horizontal ; elle coupe l\'axe vertical au trait « 1 », puis monte de plus en plus vite.',
 'ln x':'elle n\'existe qu\'à droite de l\'axe vertical ; tout près de lui elle plonge très bas, puis elle traverse l\'axe horizontal au trait « 1 » et monte lentement.',
 '|x|':'un V dont la pointe est au croisement des axes.',
 '2x + 1':'une droite qui monte et coupe l\'axe vertical au trait « 1 ».',
 '−x + 2':'une droite qui descend et coupe l\'axe vertical au trait « 2 ».',
 'sin x':'une vague qui monte et descend sans fin, entre les traits « −1 » et « 1 ».',
 '3 (constante)':'une droite horizontale, à la hauteur 3 : la valeur ne change jamais.'};
function mini(f){let d='',pen=false;const N=240;for(let i=0;i<=N;i++){const x=-3+i*6/N,y=f(x);if(!isFinite(y)||Math.abs(y)>4.8){pen=false;continue;}const X=50+x*15,Y=45-y*8.5;d+=(pen?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1);pen=true;}
  let t='';[-2,-1,1,2].forEach(k=>{t+=`<line x1="${50+k*15}" y1="42.5" x2="${50+k*15}" y2="47.5" stroke="#64748b" stroke-width="1.2"/><line x1="47.5" y1="${45-k*8.5}" x2="52.5" y2="${45-k*8.5}" stroke="#64748b" stroke-width="1.2"/>`;});
  t+=`<text x="65" y="56" font-size="8" font-weight="700" fill="#475569" text-anchor="middle">1</text><text x="44" y="39.5" font-size="8" font-weight="700" fill="#475569" text-anchor="end">1</text>`;
  return `<svg viewBox="0 0 100 90" width="100%" height="96" style="display:block"><line x1="0" y1="45" x2="100" y2="45" stroke="#94a3b8" stroke-width="1"/><line x1="50" y1="0" x2="50" y2="90" stroke="#94a3b8" stroke-width="1"/>${t}<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/></svg>`;}
function graph(){const idx=shuf(FN.map((_,i)=>i)).slice(0,3),g=FN[idx[0]];const H={};idx.forEach(i=>H[FN[i][0]]=mini(FN[i][1]));
  return {kind:'graph',hint:'Calcule f(0) et f(1), puis regarde si la courbe peut aller à gauche de l\'axe vertical (x négatif) et si elle monte ou descend.',tag:'📈 Quelle courbe ?',q:`Quelle courbe représente <b style="white-space:nowrap">f(x) = ${g[0]}</b> ?`,good:g[0],opts:shuf(idx.map(i=>FN[i][0])),optH:H,why:`Comment reconnaître <b>${g[0]}</b> : ${FWHY[g[0]]}`,errs:Object.fromEntries(idx.slice(1).map(i=>[FN[i][0],`La courbe que tu as choisie, c'est <b>${FN[i][0]}</b> : ${FWHY[FN[i][0]]}`]))};}
function geo(){return window.FILGEO?FILGEO():calc();}
function rep(){const L=window.FILREP||[];if(!L.length)return curio();const e=L[nohist('filQ',L.length)];return {kind:'rep',tag:'🌍 Repères et maths du quotidien',q:e[0],good:e[1],opts:shuf([e[1],...e[2]]),why:e[3]};}
function speedc(){return {kind:'speed'};}
const G6=f=>()=>window[f]?window[f]():calc();const suite=G6('FILSUITE'),proba=G6('FILPROBA'),pct=G6('FILPCT'),estim=G6('FILESTIM');
function hist(){const L=window.FILHIST||[];if(!L.length)return curio();const e=L[nohist('filH',L.length)];return {kind:'hist',tag:'📜 Histoire des maths',q:e[0],good:e[1],opts:shuf([e[1],...e[2]]),why:e[3]};}
/* ---------- les deux boutons de chaque carte : 📖 Cours (rappel condensé) et 💡 Aide (méthode, ou une réponse fausse barrée) ---------- */
const KCOURS={
 calc:'Calcul mental : décompose (47 + 38 = 47 + 30 + 8), compense (× 99 = × 100 − 1 fois), × 5 = ÷ 2 puis × 10, × 25 = ÷ 4 puis × 100, × 11 : ajoute le nombre à dix fois lui-même.',
 suite:'Arithmétique : on ajoute toujours le même nombre. Géométrique : on multiplie toujours par le même nombre. Sinon, regarde les écarts entre termes, puis les écarts des écarts (carrés), ou des suites connues : nombres premiers, Fibonacci (chaque terme = somme des deux précédents).',
 proba:'Probabilité = nombre de cas favorables ÷ nombre de cas possibles (si tout est équiprobable). Événements indépendants : on multiplie. « Au moins un » = 1 − P(aucun). Un dé : 6 issues ; deux dés : 36 ; une pièce : 2.',
 pct:'Hausse de t % : × (1 + t/100). Baisse de t % : × (1 − t/100). Évolutions successives : on multiplie les coefficients. 10 % = diviser par 10 ; 25 % = un quart ; 50 % = la moitié.',
 estim:'Ordre de grandeur : arrondis chaque nombre à un chiffre significatif, calcule, garde la puissance de 10. Repères : 2¹⁰ ≈ 10³ ; π ≈ 3 ; 1 an ≈ 3 × 10⁷ s ; 1 jour ≈ 10⁵ s.',
 graph:'x² : parabole ∪ de sommet (0 ; 0). −x² : parabole ∩. x³ : monte toujours, passe par (0 ; 0). √x et ln x : seulement à droite de l\'axe vertical (ln passe par (1 ; 0)). 1/x : deux branches. eˣ : toujours au-dessus de l\'axe, passe par (0 ; 1). ax + b : une droite.'};
const KAIDE={geo:'Repère sur la figure ce qui est connu et ce qu\'on cherche, puis choisis la règle qui les relie (Pythagore, Thalès, somme des angles, aire…).',vf:'Teste la phrase sur des exemples simples (0, 1, −1, 2, 1/2…). Un seul contre-exemple suffit à la rendre fausse.',cmp:'Donne une valeur approchée de chacun des deux nombres, puis compare-les.'};
/* la classe, affichée sur chaque carte */
const SHL={'6e':'6e','5e':'5e','4e':'4e','3e':'3e','Seconde':'2de','Première spécialité':'1re','Terminale spécialité':'Tle','Licence 1':'L1'};
function lvlOf(id){try{const i=PARC.findIndex(s=>s.units.some(u=>u.n.includes(id)));if(i>=0)return SHL[PARC[i].t]||PARC[i].t;}catch(e){}
  const c=CH.find(c=>c.notions.some(n=>n.id===id));if(!c)return '';const g=c.group||'';return /Licence/.test(g)?'L1':/Terminale/.test(g)?'Tle':/Première/.test(g)?'1re':/Seconde/.test(g)?'2de':'Collège';}
const GEOLV=[[/hypoténuse|diagonale|angle droit/i,'4e'],[/parallèle à \(BC\)|\(MN\)/i,'3e'],[/angle au centre|inscrit/i,'3e'],[/polygone/i,'4e'],[/deux droites horizontales sont parallèles|alternes|correspondants/i,'5e'],[/deux angles mesurent|triangle.*angles/i,'5e'],[/disque|aire exacte/i,'5e'],[/cercle a un rayon|longueur/i,'6e'],[/pavé|volume/i,'6e'],[/aire de ce triangle|base .* hauteur/i,'5e']];
const KLV={calc:'6e',pct:'4e',proba:'3e',estim:'4e',graph:'Lycée'};
function classe(c){if(c.kind==='defi'&&c.nid)return lvlOf(c.nid);if(c.kind==='prog')return '';if(c.kind==='geo'){const t=String(c.q).replace(/<svg[\s\S]*?<\/svg>/g,'');const m=GEOLV.find(x=>x[0].test(t));return m?m[1]:'Collège';}return KLV[c.kind]||'Tous niveaux';}
function prep(c){if(['pause','speed'].includes(c.kind))return;{const L=classe(c);if(L&&c.tag&&!/^\S+\s*(6e|5e|4e|3e|2de|1re|Tle|L1)\b/.test(c.tag))c.tag=c.tag.replace(/^(\S+)\s*/,`$1 ${L} · `);}
  if(c.kind==='curio')return;
  if(c.kind==='graph'){c.aide=c.hint;c.cours=KCOURS.graph;return;}
  if(c.kind==='calc'&&String(c.hint||'').replace(/<[^>]+>/g,'').length<45){const q=String(c.q),h0=c.hint?c.hint+'<br>':'';c.hint=h0+/÷/.test(q)?'Diviser, c\'est chercher combien de fois le diviseur tient : 70 ÷ 5 → 5 × 14 = 70. Astuce : ÷ 5 = × 2 puis ÷ 10.':/×/.test(q)?'Décompose : 9 × 25 = 9 × 100 ÷ 4 ; 14 × 6 = 10 × 6 + 4 × 6. × 5 = × 10 puis ÷ 2 ; × 9 = × 10 moins une fois ; × 11 = × 10 plus une fois.':/−/.test(q)?'Soustraire : enlève d\'abord les dizaines, puis les unités (83 − 27 = 83 − 20 − 7), ou compense (83 − 29 = 83 − 30 + 1).':'Additionner : ajoute d\'abord les dizaines, puis les unités (47 + 38 = 47 + 30 + 8), ou compense (47 + 39 = 47 + 40 − 1).';}
  c.cours=String(c.hint||KCOURS[c.kind]||'').replace(/^Donne une valeur approchée de chacun\. /,'');
  if(!c.aide)c.aide=KAIDE[c.kind]||aideFrom(c)||aideGen(c)||((c.opts||[]).length>=3?'elim':'');}
/* coup de pouce de méthode quand la correction ne permet pas d'en tirer un */
function aideGen(c){const q=String(c.q||'').replace(/<[^>]+>/g,' '),g=String(c.good||'').replace(/<[^>]+>/g,'').replace(/\$/g,'').trim();
  if(c.kind==='enig')return 'Essaie avec de petits nombres, ou fais un petit dessin. Si besoin, appelle x le nombre cherché et traduis chaque phrase de l\'énoncé en calcul, puis vérifie ta réponse avec l\'énoncé.';
  if(c.kind==='erreur')return 'Refais toi-même le calcul de la partie soulignée, étape par étape (développe, ou remplace x par un nombre simple comme 1 ou 2), puis compare avec ce qui est écrit.';
  if(c.kind==='estim'&&/√/.test(q))return 'Cherche les deux carrés parfaits qui encadrent le nombre sous la racine : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144…';
  if(c.kind==='estim')return 'Arrondis chaque nombre à une valeur simple (dizaine, centaine), puis fais le calcul avec ces valeurs.';
  if(c.kind==='calc')return /−/.test(q)?'Enlève d\'abord les centaines, puis les dizaines, puis les unités, une étape à la fois.':/×/.test(q)?'Décompose un des deux nombres (par exemple 14 = 10 + 4), multiplie chaque morceau, puis additionne.':'Ajoute d\'abord les centaines, puis les dizaines, puis les unités.';
  {const m=q.match(/\d\s*([a-zA-Zμ²³]+)\s*=\s*…\s*([a-zA-Zμ²³]+)/);if(m)return `Combien de ${m[2]} dans 1 ${m[1]} ? Écris-le, puis multiplie (vers une unité plus petite) ou divise (vers une plus grande).`;}
  if(/^\s*Factorise/i.test(q))return 'Cherche ce qui est commun à tous les termes (un nombre qui les divise tous, ou x), puis mets-le devant une parenthèse.';
  if(/médiane/i.test(q))return 'Range d\'abord les valeurs dans l\'ordre croissant, puis cherche celle qui est au milieu.';
  if(/quotient|reste/i.test(q))return 'Cherche le plus grand multiple du diviseur qui ne dépasse pas le nombre (table de multiplication).';
  if((c.kind==='hist'||c.kind==='rep')&&g&&!/^\d/.test(g)){const L=(c.opts||[]).map(o=>String(o).replace(/<[^>]+>/g,'').trim()[0]);if(L.filter(x=>x===g[0]).length===1)return `La bonne réponse commence par « ${g[0]} ».`;}
  return '';}
/* coup de pouce tiré de la correction (Luis, 2027-01-02 : « une réponse barrée ne sert à rien ») :
   la première étape du raisonnement, sans son résultat, et sans jamais la réponse */
function aideFrom(c){try{const good=String(c.good||'').replace(/<[^>]+>/g,'').replace(/\$/g,'').trim();if(!c.why)return '';
  let t=String(c.why).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<div[\s\S]*$/,'').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/\$/g,'').trim();
  const P=t.split(/\n|(?<=[.!])\s+(?=[A-ZÀ-Ý])|\s;\s/);let first=P[0],k=1;const br=x=>(x.match(/[\[\]]/g)||[]).length%2;while(br(first)&&k<P.length)first+=' ; '+P[k++];   /* ne pas couper « ]0 ; +∞[ » */
  first=first.trim().replace(/[.;:]\s*$/,'');
  if(c.kind==='enig'&&!/=/.test(first))return '';   /* dans une énigme, la 1re phrase de la solution est souvent la réponse elle-même */
  const mask=x=>{let y=x;if(good.length>=1){const esc=good.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');y=y.replace(new RegExp(esc,'g'),'…');good.split(/[^A-Za-zÀ-ÿ'-]+/).filter(w=>w.length>3&&!/^(les|des|une|est|pour|avec|dans|environ|fois|plus|moins|sans|entre|vers|tous|toutes)$/i.test(w)).forEach(w=>{y=y.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&'),'g'),'…');});}return y;};
  if(/=/.test(first)){const i=first.lastIndexOf('=');first=first.slice(0,i+1)+' …';}
  first=mask(first);
  /* nombres proches de la réponse masqués (384 400 km pour « 384 000 km ») et unités écrites en toutes lettres */
  const num=x=>parseFloat(String(x).replace(/[\s\u202f\u00a0]/g,'').replace(',','.'));const gv=num((good.match(/[\d][\d\s\u202f\u00a0]*(?:,\d+)?/)||[''])[0]);
  if(isFinite(gv)&&gv!==0)first=first.replace(/\d[\d\s\u202f\u00a0]*(?:,\d+)?/g,m=>{const v=num(m);return isFinite(v)&&Math.abs(v-gv)<=Math.abs(gv)*.05?'… ':m;});
  if(/^\d+$/.test(good)){const sp=good.replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);first=first.split(sp).join('…');}   /* « soit 2⁸ » ne doit pas trahir 8 */
  const U={kg:'kilogramme',km:'kilomètre',g:'gramme',L:'litre',t:'tonne',h:'heure'};const gu=(good.match(/\s(kg|km|g|L|t|h)\b/)||[])[1];if(gu)first=first.replace(new RegExp('(un |une )?'+U[gu]+'s?','gi'),'…');
  if(first.replace(/[…\s.,;:]/g,'').length<5)return '';
  if(['hist','rep','ordre'].includes(c.kind)&&!/=/.test(first)&&(first.match(/[a-zà-ÿ]/gi)||[]).length<25)return '';   /* indice trop maigre : on prend un coup de pouce de méthode */
  return /^(On |Commence|Regarde|Compte|Calcule)/.test(first)?first+'.':'Commence par : '+first+'.';}catch(e){return '';}}

/* ---------- état ---------- */
let F=null;
function today(){return new Date().toISOString().slice(0,10);}
/* anti-répétition, gardée d'une séance à l'autre : pas deux fois le même modèle de carte parmi les 60 dernières,
   et un même thème (Pythagore, Thalès, fractions…) au plus une fois toutes les 8 cartes */
const THEMES=[['pyth',/pythagore|hypoténuse|diagonale|angle droit|triangle rectangle|longueur \(norme\)|distance ab/i],['thales',/thalès|parallèle à \(BC\)|\(MN\)/i],['frac',/\d\/\d|fraction/i],['pct',/ ?%/],['proba',/probabilit/i],['angle',/angle|°/i],['aire',/aire|périmètre|volume/i],['suite',/suite|vient ensuite/i],['deriv',/dérivée|f'/i],['eq',/équation|résous/i]];
const sigOf=c=>(c.kind+'|'+(c.tag||'')+'|'+String(c.q||c.title||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/[\d,.]+/g,'#').replace(/\s+/g,' ').slice(0,60));
const themeOf=c=>{if(['pause','speed','curio','hist','rep'].includes(c.kind))return '';const t=String(c.tag||'')+' '+String(c.q||'').replace(/<svg[\s\S]*?<\/svg>/g,'');const m=THEMES.find(x=>x[1].test(t));return m?m[0]:'';};
const EXK=['defi','prog','calc','pct','estim','geo','graph','suite','proba','cmp','ordre'];
const chapOfCard=c=>{try{if(c.kind==='defi'&&c.nid){const o=NOT(c.nid);return o?'ch:'+o.c.key:'';}if(c.kind==='prog')return 'pg:'+String(c.tag||'').replace(/^.*·\s*/,'');}catch(e){}return '';};
function next(){const p=PP();p.filSig=p.filSig||[];F.th=p.filTh=p.filTh||[];   /* thèmes mémorisés d'une séance à l'autre (Luis, 2027-01-02 : Pythagore dès la 1re carte) */F.fam=F.fam||[];F.chp=F.chp||[];let c=null;
  for(let k=0;k<10;k++){const sv0=[F.n,F.last];c=next0();if(c.kind==='pause'||c.kind==='speed')break;const sg=sigOf(c),th=themeOf(c);
    const qx=String(c.q||c.title||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').slice(0,90);p.filQ=p.filQ||[];
    /* variété (Luis, 2027-01-02) : jamais plus de 2 exercices « du programme » de suite, et pas deux fois le même chapitre sur 12 cartes */
    const fam=EXK.includes(c.kind)?'ex':'autre',chp=chapOfCard(c),runEx=F.fam.slice(-2).every(x=>x==='ex')&&F.fam.length>=2;
    if(k<9&&!c.diffCard&&(p.filSig.includes(sg)||p.filQ.includes(qx)||(th&&F.th.slice(th==='pyth'?-25:-12).includes(th))||(fam==='ex'&&runEx)||(chp&&F.chp.slice(-12).includes(chp)))){F.n=sv0[0];F.last=sv0[1];continue;}
    F.fam.push(fam);if(chp)F.chp.push(chp);if(c.diffCard)(F.dseen=F.dseen||[]).push(c.dk);
    p.filSig.push(sg);if(p.filSig.length>60)p.filSig.splice(0,p.filSig.length-60);p.filQ.push(qx);if(p.filQ.length>400)p.filQ.splice(0,p.filQ.length-400);F.th.push(th);if(F.th.length>40)F.th.splice(0,F.th.length-40);break;}
  return c;}
function next0(){const n=F.n;F.n++;
  if(n>0&&n%15===0)return {kind:'pause'};
  /* les exercices ratés reviennent dans le Fil (Luis, 2027-01-02 : « le fil ne permet pas de valider les classes qui ont du rouge ») :
     environ 1 carte sur 4, avec d'autres nombres ; réussie sans aide, elle efface la difficulté */
  {const D=(PP().diff||[]).filter(d=>NOT(d.id)&&NOT(d.id).n.seq&&!(F.dseen||[]).includes(d.k));if(n>1&&D.length&&F.last!=='defi'&&Math.random()<.25){const d=D[Math.floor(Math.random()*Math.min(D.length,8))];try{const c=defi(d);if(c){F.last=c.kind;prep(c);c.diffCard=true;return c;}}catch(e){}}}
  const gold=n>3&&Math.random()<0.07;
  let c,last=F.last;const w=[['defi',6],['calc',1.2],['enig',2.2],['curio',2],['vf',1.6],['ordre',.6],['erreur',.6],['cmp',.8],['graph',.7],['geo',1.5],['hist',1.6],['rep',1.1],['speed',.4],['suite',1],['proba',1.1],['pct',.9],['estim',.8],['prog',3.5]]   /* 2027-01-02, Luis : « le fil est obsessionnel » : moins d'exercices du programme, plus d'énigmes, curiosités, vrai/faux, erreurs, histoire */.filter(x=>x[0]!==last);
  const tot=w.reduce((a,x)=>a+x[1],0);let r=Math.random()*tot,kind='defi';for(const x of w){if((r-=x[1])<0){kind=x[0];break;}}
  c=({defi,calc,enig,curio,vf,ordre,erreur,cmp,graph,geo,hist,rep,speed:speedc,suite,proba,pct,estim,prog})[kind]();F.last=c.kind;prep(c);
  if(gold&&c.kind!=='curio'&&c.kind!=='speed')c.gold=true;return c;}

/* ---------- rendu ---------- */
const CSS=`#fil{position:fixed;inset:0;z-index:9000;background:#0f0a1f;overflow-y:scroll;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#fil .fc{height:100dvh;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:safe center;overflow:hidden;padding:84px 22px 56px;box-sizing:border-box;color:#fff;position:relative}
#fil .fc.defi{background:linear-gradient(160deg,#4c1d95,#1e1b4b)}#fil .fc.calc{background:linear-gradient(160deg,#0e7490,#082f49)}
#fil .fc.enig{background:linear-gradient(160deg,#9d174d,#3b0764)}#fil .fc.curio{background:linear-gradient(160deg,#c2410c,#451a03)}
#fil .fc.vf{background:linear-gradient(160deg,#1d4ed8,#172554)}#fil .fc.ordre{background:linear-gradient(160deg,#0f766e,#042f2e)}#fil .fc.erreur{background:linear-gradient(160deg,#b91c1c,#450a0a)}#fil .fc.cmp{background:linear-gradient(160deg,#6d28d9,#831843)}#fil .fc.graph{background:linear-gradient(160deg,#4338ca,#0c4a6e)}
#fil .frow{display:flex;gap:10px}#fil .frow .fo{text-align:center;flex:1 1 0;min-width:0}#fil .fgrid .fo{min-width:0}#fil .fo.gr{background:#fff;padding:6px}#fil .fo.gr.ok{background:#bbf7d0;border:4px solid #16a34a}#fil .fo.gr.ko{background:#fecaca;border:4px solid #dc2626}#fil .fgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
#fil .fc.stp{justify-content:flex-start}#fil .fc.ovf{overflow-y:auto}#fil .fin{width:100%}#fil .fc.stp .fi,#fil .fc.stp .ftx{display:none}#fil .fc.stp .ft{font-size:20px;margin:0 0 6px}#fil .fhi svg:not(.katex svg),#fil .fw svg{max-height:250px;max-width:100%;height:auto;background:#fff;border-radius:12px;padding:4px;box-sizing:border-box;margin:8px auto 4px;display:block}
#fil .fc.geo{background:linear-gradient(160deg,#0369a1,#1e1b4b)}#fil .fc.hist{background:linear-gradient(160deg,#92400e,#1c1917)}
#fil .fc.rep{background:linear-gradient(160deg,#047857,#022c22)}#fil .fc.speed{background:linear-gradient(160deg,#9a3412,#1e1b4b)}
#fil .fc.suite{background:linear-gradient(160deg,#4f46e5,#1e1b4b)}#fil .fc.proba{background:linear-gradient(160deg,#be123c,#4c0519)}#fil .fc.pct{background:linear-gradient(160deg,#0d9488,#134e4a)}#fil .fc.estim{background:linear-gradient(160deg,#a16207,#422006)}
#fil .fhr{display:flex;gap:8px;justify-content:center;margin:6px 0 4px}#fil .fhr button{min-height:32px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:transparent;color:rgba(255,255,255,.8);font:inherit;font-size:13px;font-weight:700;padding:4px 14px}#fil .fhr button.used{opacity:.4}#fil .fo.fx{opacity:.35!important;position:relative}#fil .fo.fx::after{content:'';position:absolute;left:10px;right:10px;top:50%;border-top:3px solid #fff;transform:rotate(-4deg)}#fil .fhi{display:none;margin:6px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(253,230,138,.16);font-size:15px;line-height:1.45;text-align:left}.fhi .rc-b,.fhi .rc-b *{color:inherit!important;background:none!important;box-shadow:none!important;border:0!important}.fhi .rc-b{padding:6px 0 0!important;margin:0!important;font-size:14px}#fil .fhi.on{display:block;animation:fup .3s}
#fil .fc.prog{background:linear-gradient(160deg,#1e40af,#0f172a)}#fil .fc.pause{background:linear-gradient(160deg,#15803d,#052e16)}#fil .fc.gold{background:linear-gradient(160deg,#b45309,#facc15 140%)}
#fil .ftag{font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.85;margin-bottom:14px}
#fil .fq{font-size:21px;font-weight:800;line-height:1.4;margin-bottom:22px}#fil .fc>*{flex-shrink:0}#fil .fq svg{max-height:250px}#fil .katex-display{overflow-x:auto;overflow-y:hidden;margin:.4em 0}#fil .fq svg{max-width:100%;height:auto;background:#fff;border-radius:12px;margin-top:8px}#fil .katex svg{padding:0!important;max-width:none!important;max-height:none!important;height:inherit!important;background:none!important;border-radius:0!important;margin:0!important;display:block}
#fil .fo{flex-shrink:0;display:block;width:100%;margin:8px 0;padding:14px;border-radius:16px;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:18px;font-weight:800;text-align:left;overflow-wrap:anywhere}
#fil .fo.ok{background:#16a34a;border-color:#16a34a}#fil .fo.ko{background:#dc2626;border-color:#dc2626}#fil .fo:disabled{opacity:1}
#fil .fw{flex-shrink:0;margin-top:14px;background:rgba(255,255,255,.14);border-radius:14px;padding:12px 14px;font-size:16px;line-height:1.45;display:none}
#fil .fw.on{display:block;animation:fup .3s}#fil .fsw{margin-top:14px;text-align:center;opacity:.7;font-size:14px;display:none}#fil .fsw.on{display:block;animation:bob 1.4s infinite}
#fil .fi{font-size:64px;text-align:center}#fil .ft{font-size:24px;font-weight:900;text-align:center;margin:8px 0 12px}#fil .ftx{font-size:18px;line-height:1.5}
#filbar{position:fixed;top:0;left:0;right:0;z-index:9001;display:flex;align-items:center;gap:10px;padding:max(12px,env(safe-area-inset-top)) 14px 10px;background:linear-gradient(#0f0a1fcc,transparent);color:#fff;font-weight:800}
#filbar button{border:0;background:rgba(255,255,255,.18);color:#fff;font:inherit;font-size:20px;width:40px;height:40px;border-radius:50%}
#filbar .fs{background:rgba(255,255,255,.16);border-radius:20px;padding:6px 10px;font-size:15px;white-space:nowrap;flex-shrink:0}#filbar .fs.hot{background:#f97316;animation:pop .3s}
#fil .ftm{height:6px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden;margin:-8px 0 16px}#fil .ftm i{display:block;height:100%;background:#facc15;width:100%}
#filtoast{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);z-index:9002;font-size:30px;font-weight:900;color:#fff;text-shadow:0 4px 20px #000;pointer-events:none;animation:toast 1.2s forwards}
#fil .fbig{display:block;width:100%;margin:10px 0;padding:15px;border:0;border-radius:16px;font:inherit;font-size:18px;font-weight:900}
@keyframes fup{from{opacity:0;transform:translateY(8px)}to{opacity:1}}@keyframes bob{50%{transform:translateY(-6px)}}@keyframes pop{50%{transform:scale(1.2)}}
@keyframes toast{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%)}}`;
function pill(t){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 70px);transform:translateX(-50%);z-index:9003;background:#15803d;color:#fff;font-weight:800;font-size:15px;padding:8px 16px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.35);max-width:calc(100vw - 32px);text-align:center;pointer-events:none;transition:opacity .4s';d.textContent=t;document.body.appendChild(d);setTimeout(()=>{d.style.opacity='0';setTimeout(()=>d.remove(),450);},2600);}
function toast(t){const d=document.createElement('div');d.id='filtoast';d.innerHTML=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1250);}
function bar(){const b=document.getElementById('filbar');if(!b)return;const p=PP();
  b.innerHTML=`<button onclick="closeFil()" aria-label="Fermer">✕</button><span class="fs">⭐ ${p.filStars||0}</span><span class="fs ${F.combo>=3?'hot':''}">🔥 ${F.combo}</span><span style="flex:1"></span>${(()=>{try{const n=window.eloN20&&eloN20();if(n==null)return '';if(F.n0==null)F.n0=n;const d=Math.round((n-F.n0)*10)/10,f=x=>String(x).replace('.',',');return `<span class="fs" title="Ma note">📈 ${f(n)}${d?`<b style="color:${d>0?'#86efac':'#fca5a5'};margin-left:4px">${d>0?'+':'−'}${f(Math.abs(d))}</b>`:''}</span>`;}catch(e){return '';}})()}<span class="fs">🃏 ${F.done}</span>`;}
function esc(t){return String(t).replace(/"/g,'&quot;');}
/* fractions écrites a/b → vraies fractions (hors formules et hors balises) */
function frx(t){return t;}   /* les fractions a/b sont dessinées par math() (fracTxt dans engine.js), pour toute l'appli */
function cardEl(c,idx){const d=cardEl0(c,idx),w=document.createElement('div');w.className='fin';while(d.firstChild)w.appendChild(d.firstChild);d.appendChild(w);return d;}
function cardEl0(c,idx){const d=document.createElement('section');d.className='fc '+c.kind+(c.gold?' gold':'');d.dataset.i=idx;
  if(c.kind==='pause'){d.innerHTML=`<div class="fi">🌿</div><div class="ft">${F.done} carte${F.done>1?'s':''} · ${F.ok} juste${F.ok>1?'s':''}</div><div class="ftx" style="text-align:center">Meilleure série : ${F.best} 🔥</div><button class="fbig" style="background:#fff;color:#15803d;margin-top:22px" onclick="closeFil()">✋ M'arrêter là</button><div class="fsw on">↑ continuer</div>`;return d;}
  if(c.kind==='speed'){const p=PP();d.innerHTML=`<div class="ftag">⚡ Défi speed</div><div class="fi">⚡</div><div class="ft">60 secondes de calcul de tête</div><div class="ftx" style="text-align:center">${p.spdBest?`Ton record : <b>${p.spdBest}</b>. Tu le bats ?`:'Combien de calculs justes en une minute ?'}</div><button class="fbig" style="background:linear-gradient(90deg,#facc15,#f97316);color:#1e1b4b;margin-top:22px" onclick="filSpeed(this)">▶ Lancer le défi</button><div class="fsw on">↑</div>`;return d;}
  if(c.kind==='curio'){d.innerHTML=`<div class="ftag">${c.tag}</div><div class="fi">${c.icon}</div><div class="ft">${c.title}</div><div class="ftx">${c.txt}</div>
    <button class="fo" style="text-align:center;margin-top:22px" data-c="1">🤔 Pourquoi ?</button><div class="fw">${Array.isArray(c.why)?'':c.why}</div><div class="fsw">↑</div>`;
    const w=d.querySelector('.fw'),sw=d.querySelector('.fsw'),fin=()=>{sw.classList.add('on');F.done++;add(1,false);bar();fitV(d);};
    if(Array.isArray(c.why)){let k=0;const show=()=>{d.classList.add('stp');d.scrollTop=0;w.innerHTML=`<div style="opacity:.75;font-size:13px;font-weight:800">Étape ${k+1} sur ${c.why.length}</div>`+c.why[k]+(k<c.why.length-1?`<button class="fo" style="text-align:center;margin-top:12px" id="nx">Étape suivante ›</button>`:(c.quiz?`<button class="fo" style="text-align:center;margin-top:12px" id="nx">🎯 Vérifier que j’ai compris</button>`:''));w.classList.add('on');if(window.math)try{math(w);}catch(e){}fitV(d);
        const nx=w.querySelector('#nx');if(nx)nx.onclick=()=>{if(k<c.why.length-1){k++;show();}else quiz();};if(k===c.why.length-1&&!c.quiz)fin();};
      const quiz=()=>{const q=c.quiz,op=shuf([q[1],...q[2]]);w.innerHTML=`<div style="font-weight:800;margin-bottom:8px">${q[0]}</div>`+op.map(o=>`<button class="fo" data-v="${esc(o)}">${o}</button>`).join('')+'<div class="fq2"></div>';fitV(d);
        w.querySelectorAll('.fo').forEach(b=>b.onclick=()=>{if(w.dataset.q)return;w.dataset.q=1;const ok=b.dataset.v===q[1];try{window.eloCat&&eloCat('culture',ok);window.noteHit&&noteHit(ok);}catch(e){}w.querySelectorAll('.fo').forEach(x=>{if(x.dataset.v===q[1])x.classList.add('ok');});if(!ok)b.classList.add('ko');else{F.combo++;add(2,false);}
          w.querySelector('.fq2').innerHTML=`<div style="margin-top:10px">${ok?'✅ ':'❌ '}${q[3]}</div>`;fin();});};
      d.querySelector('.fo').onclick=e=>{e.target.style.display='none';show();};return d;}
    d.querySelector('.fo').onclick=e=>{e.target.style.display='none';w.classList.add('on');if(window.math)try{math(w);}catch(e){}fin();};return d;}
  d.innerHTML=`<div class="ftag">${c.gold?'🌟 Carte dorée · ×3 étoiles · ':''}${c.tag}</div>${c.timer?'<div class="ftm"><i></i></div>':''}<div class="fq">${nbq(frx(qBreak(c.q)))}</div>
    ${c.optH?`<div class="fgrid">${c.opts.map(o=>`<button class="fo gr" data-v="${esc(o)}">${c.optH[o]}</button>`).join('')}</div>`:c.row?`<div class="frow">${c.opts.map(o=>`<button class="fo" style="${c.big?'font-size:24px;padding:22px 8px':''}" data-v="${esc(o)}">${frx(o)}</button>`).join('')}</div>`:c.opts.map(o=>`<button class="fo" data-v="${esc(o)}">${frx(o)}</button>`).join('')}${c.cours||c.aide?`<div class="fhr">${c.cours?'<button class="fhc">📖 Cours</button>':''}${c.aide?'<button class="fha">💡 Aide</button>':''}${c.kind!=='hist'?'<button class="fhd">✏️ Brouillon</button>':''}${!['hist','calc','speed','pause'].includes(c.kind)?'<button class="fhk" aria-label="Calculatrice">🧮</button>':''}</div><div class="fhi"></div>`:''}<div class="fw"></div><div class="fsw">↑</div>`;
  d.querySelectorAll('.fo').forEach(b=>b.onclick=()=>answer(c,d,b));
  const h=d.querySelector('.fhi'),show=(b,html)=>{if(d.dataset.done)return;c.hinted=true;b.disabled=true;b.classList.add('used');if(html){h.insertAdjacentHTML('beforeend',`<div>${html}</div>`);h.classList.add('on');if(window.math)try{math(h);}catch(e){}}fitV(d);};
  const bc=d.querySelector('.fhc'),ba=d.querySelector('.fha');
  const bk=d.querySelector('.fhk');if(bk)bk.onclick=()=>{if(window.calcSheet)calcSheet(false);};
  const bd=d.querySelector('.fhd');if(bd)bd.onclick=()=>{if(window.openBrouillon)openBrouillon(`<div>${nbq(c.q)}</div>`,'fil:'+idx+':'+String(c.q).slice(0,120));};
  if(bc)bc.onclick=()=>show(bc,'<b>📖 Cours</b><br>'+frx(c.cours));
  if(ba)ba.onclick=()=>{if(c.aide==='elim'){const w=[...d.querySelectorAll('.fo[data-v]')].filter(x=>x.dataset.v!==String(c.good)&&!x.disabled);const x=w[Math.floor(Math.random()*w.length)];if(x){x.disabled=true;x.classList.add('fx');}show(ba,'<b>💡 Aide</b> : une réponse fausse est barrée.');}else show(ba,'<b>💡 Coup de pouce</b><br>'+frx(c.aide));};
  return d;}
function add(n,gold){const p=PP();p.filStars=(p.filStars||0)+(gold?n*3:n);const t=today();if(p.filDay!==t){p.filDay=t;p.filN=0;}p.filN=(p.filN||0)+1;sv();}
function answer(c,d,b){if(d.dataset.done)return;d.dataset.done=1;const v=b.dataset.v,ok=v===String(c.good);
  d.querySelectorAll('.fo').forEach(x=>{x.disabled=true;if(x.dataset.v===String(c.good))x.classList.add('ok');});if(!ok)b.classList.add('ko');
  F.done++;const fast=c.t0&&Date.now()-c.t0<4000;
  if(ok){F.ok++;F.combo++;F.best=Math.max(F.best,F.combo);add(c.hinted?1:1+(F.combo>=3?1:0)+(fast&&c.kind==='calc'?1:0),c.gold);
    if(F.combo===5||F.combo===10||F.combo%20===0)toast(`🔥 Série de ${F.combo} !`);else if(c.gold)toast('🌟 ×3 !');else if(fast&&c.kind==='calc')toast('⚡ Rapide !');}
  else{F.combo=0;}
  const w=d.querySelector('.fw');w.innerHTML=(ok?'✅ ':'❌ ')+(!ok&&c.errs&&c.errs[v]?frx(c.errs[v])+'<br><br>':'')+frx(c.why||'');w.classList.add('on');d.querySelector('.fsw').classList.add('on');
  const hi=d.querySelector('.fhi');if(hi)hi.style.display='none';const hr=d.querySelector('.fhr');if(hr)hr.remove();
  d.querySelectorAll('.fin>.fo').forEach(x=>{if(!x.classList.contains('ok')&&!x.classList.contains('ko'))x.style.display='none';});
  if(window.math)math(w);fit(d);fitV(d);bar();
  try{window.noteHit&&noteHit(ok&&!c.hinted);}catch(e){}
  try{if(c.kind==='defi'&&c.nid&&c.seqIdx!=null&&window.eloUpd)eloUpd(c.nid,c.seqIdx,ok&&!c.hinted);else{const cat=c.cat||{calc:'calc',geo:'geo',graph:'geo',enig:'logique',erreur:'logique',vf:'logique',cmp:'logique',ordre:'logique',hist:'culture',rep:'culture',suite:'logique',proba:'logique',pct:'calc',estim:'calc'}[c.kind];if(cat&&window.eloCat)eloCat(cat,ok&&!c.hinted);}}catch(e){}
  if(c.kind==='defi'&&c.nid){const p=PP(),key=c.nid+'#'+c.seqIdx,clean=ok&&!c.hinted;p.stk=p.stk||{};p.acq=p.acq||{};p.sr=p.sr||{};
    if(clean){const n0=(p.diff||[]).length;p.diff=(p.diff||[]).filter(x=>x.k!==key&&x.k!==c.dk);if(p.diff.length<n0)pill('✅ Difficulté effacée : '+NOT(c.nid).n.title);
      p.stk[c.nid]=(p.stk[c.nid]||0)+1;if(p.stk[c.nid]>=3&&!p.acq[c.nid]&&!p.diff.some(x=>x.id===c.nid)){p.acq[c.nid]=1;p.sr[c.nid]={l:0,d:Date.now()+864e5};try{st.m[c.nid]=Math.max(st.m[c.nid]??0,.85);}catch(e){}setTimeout(()=>pill('✅ Chapitre acquis : '+NOT(c.nid).n.title),1200);}}
    else if(!ok)p.stk[c.nid]=0;
    if(!ok){p.diff=p.diff||[];{const x=p.diff.find(x=>x.k===key||x.k===c.dk);if(x){x.n=(x.n||1)+1;x.t=Date.now();}else p.diff.push({k:key,id:c.nid,i:c.seqIdx,n:1,t:Date.now()});}}sv();}
  bar();}   /* la note du bandeau, une fois la réponse comptée */
function fitV(d){const f=d.querySelector('.fin');if(!f)return;d.classList.remove('ovf');let z=1;f.style.zoom=1;d.scrollTop=0;while(d.scrollHeight>d.clientHeight+1&&z>0.6){z=Math.round((z-0.05)*100)/100;f.style.zoom=z;}if(d.scrollHeight>d.clientHeight+1)d.classList.add('ovf');}
function fit(el){el.querySelectorAll('.fq,.fo,.fw').forEach(x=>{let f=parseFloat(getComputedStyle(x).fontSize),k=0;while(x.scrollWidth>x.clientWidth+1&&f>13&&k++<12){f-=1.5;x.style.fontSize=f+'px';}});}
function more(k){const box=document.getElementById('fil');for(let j=0;j<k;j++){const c=next();F.cards.push(c);const el=cardEl(c,F.cards.length-1);box.appendChild(el);if(window.math)try{math(el);}catch(e){}obs.observe(el);requestAnimationFrame(()=>{fit(el);fitV(el);});}}
let obs;
function onShow(el){const i=+el.dataset.i,c=F.cards[i];if(!c)return;if(!el.dataset.done)try{fit(el);fitV(el);}catch(e){}   /* on réajuste au moment où la carte s'affiche : polices et formules sont alors chargées */if(i>=F.cards.length-3)more(4);
  if(c.timer&&!c.t0&&!el.dataset.done){c.t0=Date.now();const bar=el.querySelector('.ftm i');if(bar){bar.style.transition=`width ${c.timer}s linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width='0%'));}}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{document.querySelectorAll('#fil .fc:not([data-done])').forEach(el=>{try{fit(el);fitV(el);}catch(e){}});});
window._filCards=()=>F&&F.cards;   /* pour les tests automatiques */
window.openFil=function(){if(!document.getElementById('filcss')){const s=document.createElement('style');s.id='filcss';s.textContent=CSS;document.head.appendChild(s);}
  F={n:0,cards:[],done:0,ok:0,combo:0,best:0,last:null};
  const box=document.createElement('div');box.id='fil';document.body.appendChild(box);const b=document.createElement('div');b.id='filbar';document.body.appendChild(b);
  obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6)onShow(e.target);}),{root:box,threshold:[.6]});
  document.body.style.overflow='hidden';if(window.__filFirst){const i=CURIO.findIndex(c=>c[1]===window.__filFirst);if(i>=0){const cc=curioCard(CURIO[i]);F.cards.push(cc);const el=cardEl(cc,0);box.appendChild(el);obs.observe(el);}}more(5);bar();};
window.filSpeed=function(btn){const card=btn.closest('.fc'),box=document.getElementById('fil');F.spRet={i:+card.dataset.i,top:box.scrollTop};if(!card.dataset.done){card.dataset.done=1;F.done++;bar();}box.style.visibility='hidden';openSpeed();spdCount();};
window.filBack=function(){const box=document.getElementById('fil');if(!box||!F||!F.spRet)return false;box.style.visibility='';const r=F.spRet;F.spRet=null;box.scrollTop=r.top;const nx=document.querySelectorAll('#fil .fc')[r.i+1];if(nx)setTimeout(()=>nx.scrollIntoView({behavior:'smooth'}),60);return true;};
window.closeFil=function(){const a=document.getElementById('fil'),b=document.getElementById('filbar');if(a)a.remove();if(b)b.remove();if(obs)obs.disconnect();document.body.style.overflow='';
  try{typeof home==='function'&&home();}catch(e){}};
})();
