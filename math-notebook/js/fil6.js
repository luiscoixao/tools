/* Fil continu : contenus et générateurs supplémentaires (faits vérifiés). Chargé avant fil.js. */
(function(){
const X=window.FILX=window.FILX||{};
/* curiosités expliquées pas à pas, avec question de vérification */
(X.curio=X.curio||[]).push(
['🧒','La somme de 1 à 100 en dix secondes','Selon une anecdote célèbre, le jeune Gauss aurait calculé de tête 1 + 2 + 3 + … + 100 en quelques secondes : 5 050.',[
 '<b>On range les nombres par paires.</b> On associe le premier et le dernier : 1 + 100 = 101. Puis 2 + 99 = 101, 3 + 98 = 101…',
 '<b>Toutes les paires valent 101.</b> Chaque fois qu\'on avance de 1 au début, on recule de 1 à la fin : la somme ne change pas.',
 '<b>On compte les paires.</b> 100 nombres font 50 paires. Total : 50 × 101 = 5 050.',
 '<b>La formule.</b> Pour 1 + 2 + … + n : n × (n + 1) ÷ 2. Avec n = 100 : 100 × 101 ÷ 2 = 5 050.'],
 ['À vérifier : combien vaut 1 + 2 + … + 20 ?','210',['200','220','190'],'20 × 21 ÷ 2 = 210 (10 paires valant 21).']],
['🔺','Le triangle de Pascal','Dans ce triangle de nombres, chaque case est la somme des deux cases juste au-dessus. Il cache les coefficients des identités remarquables.',[
 '<b>La construction.</b> On écrit 1 en haut, puis chaque ligne commence et finit par 1. Les lignes donnent : 1 ; 1 1 ; 1 2 1 ; 1 3 3 1 ; 1 4 6 4 1…',
 '<b>La règle.</b> Chaque nombre est la somme des deux du dessus : le 6 de la ligne « 1 4 6 4 1 » vient de 3 + 3.',
 '<b>Le lien avec l\'algèbre.</b> (a + b)² = a² + 2ab + b² : coefficients 1, 2, 1. (a + b)³ = a³ + 3a²b + 3ab² + b³ : coefficients 1, 3, 3, 1.',
 '<b>Une autre propriété.</b> La somme d\'une ligne double à chaque fois : 1, 2, 4, 8, 16… La ligne n a pour somme 2ⁿ.'],
 ['À vérifier : quelle est la somme des nombres de la ligne « 1 5 10 10 5 1 » ?','32',['31','25','30'],'1 + 5 + 10 + 10 + 5 + 1 = 32 = 2⁵ : c\'est la ligne numéro 5.']],
['🚫','Pourquoi on ne divise pas par zéro','Aucune calculatrice ne donne 6 ÷ 0. Ce n\'est pas une convention arbitraire : un tel nombre ne peut pas exister.',[
 '<b>Diviser, c\'est défaire une multiplication.</b> 6 ÷ 2 = 3 parce que 3 × 2 = 6.',
 '<b>Essayons 6 ÷ 0.</b> Il faudrait un nombre x tel que x × 0 = 6. Or tout nombre multiplié par 0 donne 0 : aucun x ne convient.',
 '<b>Et 0 ÷ 0 ?</b> Il faudrait x × 0 = 0 : cette fois, tous les nombres conviennent. Impossible de choisir une seule réponse.',
 '<b>Conclusion.</b> Diviser par zéro n\'a pas de sens : dans un cas il n\'y a aucune réponse, dans l\'autre il y en a une infinité.'],
 ['À vérifier : combien vaut 0 ÷ 5 ?','0',['Impossible','5','1'],'0 ÷ 5 = 0, car 0 × 5 = 0. C\'est diviser PAR zéro qui est impossible, pas diviser zéro.']],
['🧮','La preuve par 9','Pour vérifier une multiplication sans calculatrice, nos grands-parents utilisaient la « preuve par 9 ».',[
 '<b>Le principe.</b> On remplace chaque nombre par le reste de sa division par 9, qu\'on obtient en additionnant ses chiffres. Par exemple 47 → 4 + 7 = 11 → 1 + 1 = 2.',
 '<b>La vérification.</b> Pour 47 × 23 = 1 081 : 47 → 2 et 23 → 5, donc 2 × 5 = 10 → 1. Et 1 081 → 1 + 0 + 8 + 1 = 10 → 1. Les deux restes sont égaux : le calcul est plausible.',
 '<b>Pourquoi ça marche.</b> 10 = 9 + 1 : chaque chiffre « compte pour lui-même » quand on divise par 9. Le reste d\'un produit est le produit des restes.',
 '<b>La limite.</b> Elle ne voit pas toutes les erreurs : si on écrit 1 801 au lieu de 1 081 (deux chiffres échangés), la somme des chiffres reste la même.'],
 ['À vérifier : quel est le reste de 12 345 dans la division par 9 ?','6',['5','3','0'],'1 + 2 + 3 + 4 + 5 = 15, puis 1 + 5 = 6.']],
['➖','Pourquoi moins par moins fait plus','(−1) × (−1) = 1 : ce n\'est pas une règle à apprendre par cœur, elle découle de la distributivité.',[
 '<b>On part d\'une évidence.</b> 1 + (−1) = 0.',
 '<b>On multiplie par −1.</b> (−1) × [1 + (−1)] = (−1) × 0 = 0.',
 '<b>On développe.</b> (−1) × 1 + (−1) × (−1) = 0, soit −1 + (−1) × (−1) = 0.',
 '<b>Conclusion.</b> (−1) × (−1) est le nombre qui, ajouté à −1, donne 0 : c\'est 1. Si on voulait que ce soit −1, la distributivité ne marcherait plus.'],
 ['À vérifier : combien vaut (−3) × (−4) ?','12',['−12','−7','7'],'Moins par moins fait plus : 3 × 4 = 12, donc (−3) × (−4) = 12.']],
['📏','Le nombre e et les intérêts','Le nombre e ≈ 2,718 est apparu avec une question d\'argent : que se passe-t-il si on calcule des intérêts de plus en plus souvent ?',[
 '<b>Le placement.</b> 1 € à 100 % d\'intérêt par an. Versé en une fois : 1 × 2 = 2 € au bout d\'un an.',
 '<b>Deux fois par an.</b> 50 % tous les 6 mois : 1 × 1,5 × 1,5 = 2,25 €.',
 '<b>Plus souvent encore.</b> Chaque mois : (1 + 1/12)¹² ≈ 2,613 €. Chaque jour : (1 + 1/365)³⁶⁵ ≈ 2,715 €.',
 '<b>La limite.</b> En découpant à l\'infini, on ne dépasse jamais e ≈ 2,718 € : (1 + 1/n)ⁿ tend vers e. C\'est Jacques Bernoulli qui a étudié ce problème, à la fin du XVIIᵉ siècle.'],
 ['À vérifier : avec des intérêts de 100 % versés en deux fois (50 % + 50 %), combien rapporte 1 € en un an ?','2,25 €',['2 €','2,50 €','3 €'],'1 × 1,5 = 1,5 € après 6 mois, puis 1,5 × 1,5 = 2,25 €.']],
['❗','Pourquoi 0! vaut 1','La factorielle n! = n × (n − 1) × … × 1 compte les façons de ranger n objets. Mais 0! = 1 surprend.',[
 '<b>La règle de passage.</b> n! = n × (n − 1)! Par exemple 4! = 4 × 3! = 4 × 6 = 24.',
 '<b>On l\'applique à n = 1.</b> 1! = 1 × 0!. Or 1! = 1. Donc 0! doit valoir 1.',
 '<b>Le sens concret.</b> Combien de façons de ranger zéro objet ? Une seule : ne rien faire.',
 '<b>Pourquoi c\'est utile.</b> Les formules de combinaisons, comme n! ÷ (k! (n − k)!), restent justes même quand k = 0 ou k = n.'],
 ['À vérifier : combien vaut 4! ?','24',['16','10','12'],'4! = 4 × 3 × 2 × 1 = 24.']],
['🔷','Les diagonales d\'un polygone','Un pentagone a 5 diagonales, un hexagone 9, un octogone 20. Une seule formule les donne toutes.',[
 '<b>Depuis un sommet.</b> On peut le relier à tous les autres sommets, sauf lui-même et ses deux voisins : n − 3 diagonales.',
 '<b>Pour tous les sommets.</b> n sommets × (n − 3) diagonales.',
 '<b>Chaque diagonale est comptée deux fois</b>, une fois par chacune de ses extrémités : on divise par 2.',
 '<b>La formule.</b> Nombre de diagonales = n × (n − 3) ÷ 2. Pentagone : 5 × 2 ÷ 2 = 5.'],
 ['À vérifier : combien un octogone (8 côtés) a-t-il de diagonales ?','20',['16','24','40'],'8 × 5 ÷ 2 = 20.']],
['5️⃣','Le carré des nombres finissant par 5','35² = 1 225, 65² = 4 225 : on multiplie le chiffre des dizaines par son suivant, et on écrit 25 derrière. Pourquoi ?',[
 '<b>On écrit le nombre.</b> Un nombre qui finit par 5 s\'écrit 10a + 5 (pour 35, a = 3).',
 '<b>On développe.</b> (10a + 5)² = 100a² + 2 × 10a × 5 + 25 = 100a² + 100a + 25.',
 '<b>On factorise.</b> 100a² + 100a = 100 × a(a + 1) : c\'est a × (a + 1), suivi de deux zéros.',
 '<b>Conclusion.</b> On obtient a × (a + 1) suivi de 25. Pour 35 : 3 × 4 = 12, puis 25 : 1 225.'],
 ['À vérifier : combien vaut 65² ?','4 225',['3 625','4 025','4 625'],'6 × 7 = 42, puis 25 derrière : 4 225.']],
['🔍','Le crible d\'Ératosthène','Pour trouver tous les nombres premiers jusqu\'à 100, Ératosthène barrait simplement les multiples.',[
 '<b>On écrit les nombres de 2 à 100.</b> 2 est premier : on barre tous ses multiples (4, 6, 8…).',
 '<b>On recommence avec le premier non barré.</b> 3 est premier : on barre 9, 15, 21… (les autres multiples de 3 sont déjà barrés). Puis 5, puis 7.',
 '<b>On peut s\'arrêter à 7.</b> Un nombre jusqu\'à 100 qui n\'est pas premier a forcément un diviseur inférieur ou égal à √100 = 10.',
 '<b>Le résultat.</b> Il reste les 25 nombres premiers inférieurs à 100 : 2, 3, 5, 7, 11, 13… jusqu\'à 97.'],
 ['À vérifier : quel est le seul nombre premier entre 90 et 100 ?','97',['91','93','99'],'91 = 7 × 13, 93 = 3 × 31, 99 = 9 × 11 ; 97 n\'a aucun diviseur entre 2 et 9 (√97 < 10).']]
);
(X.enig=X.enig||[]).push(
['Je multiplie mon âge par 3 et j\'ajoute 5 : j\'obtiens 50. Quel âge ai-je ?','15 ans',['18 ans','12 ans','16 ans'],'On défait dans l\'ordre inverse : 50 − 5 = 45, puis 45 ÷ 3 = 15.'],
['Combien de fois peut-on soustraire 5 de 25 ?','Une seule fois',['5 fois','4 fois','25 fois'],'Après la première soustraction, on ne soustrait plus 5 de 25 mais de 20 !'],
['Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?','9',['8','17','0'],'« Tous sauf 9 » : il en reste 9. Le piège est de calculer 17 − 9.'],
['Les deux pages visibles d\'un livre ouvert ont des numéros dont la somme est 101. Quels sont ces numéros ?','50 et 51',['49 et 52','100 et 1','45 et 56'],'Deux pages face à face se suivent : n + (n + 1) = 101, donc n = 50.'],
['Sur 10 km, tu cours les 5 premiers km à 10 km/h et les 5 derniers à 5 km/h. Combien de temps mets-tu ?','1 h 30',['1 h 15','1 h','2 h'],'5 km à 10 km/h : 30 min. 5 km à 5 km/h : 1 h. Total : 1 h 30 (ta vitesse moyenne n\'est que de 6,7 km/h).'],
['Le produit de trois nombres entiers qui se suivent vaut 120. Lesquels ?','4, 5 et 6',['3, 4 et 10','2, 6 et 10','5, 6 et 7'],'4 × 5 × 6 = 120. On cherche autour de la racine cubique de 120, un peu moins de 5.'],
['Combien de rectangles de toutes tailles (carrés compris) voit-on dans un quadrillage de 2 cases sur 2 ?','9',['4','5','8'],'4 petits carrés, 2 rectangles horizontaux, 2 verticaux et le grand carré : 4 + 2 + 2 + 1 = 9.'],
['Un nombre, plus son double, plus son triple, fait 48. Quel est ce nombre ?','8',['6','12','16'],'x + 2x + 3x = 6x = 48, donc x = 8.'],
['Combien y a-t-il de minutes dans une semaine ?','10 080',['1 440','10 800','8 760'],'60 × 24 = 1 440 minutes par jour, × 7 = 10 080.'],
['Nous sommes lundi. Quel jour serons-nous dans 100 jours ?','Mercredi',['Lundi','Mardi','Jeudi'],'Tous les 7 jours, on revient au lundi. 100 = 14 × 7 + 2 : il reste 2 jours, donc mercredi.'],
['Avec seulement des pièces de 2 € et de 5 €, quel est le plus grand montant entier qu\'on ne peut PAS payer exactement ?','3 €',['1 €','7 €','9 €'],'1 € et 3 € sont impossibles. 4 = 2 + 2, 5, 6 = 2 + 2 + 2, 7 = 5 + 2… et ensuite tout marche en ajoutant des 2.'],
['Un rectangle a une aire de 36 m² et un périmètre de 26 m. Quelles sont ses dimensions ?','4 m et 9 m',['6 m et 6 m','3 m et 12 m','2 m et 18 m'],'Demi-périmètre : 13. On cherche deux nombres de somme 13 et de produit 36 : 4 et 9.'],
['Trois personnes se partagent équitablement 2 pizzas. Quelle part de pizza reçoit chacune ?','2/3 de pizza',['1/3 de pizza','3/2 de pizza','1/2 pizza'],'2 pizzas ÷ 3 personnes = 2/3 de pizza par personne.'],
['Une bactérie se divise en deux toutes les minutes. Un bocal est plein en 60 minutes en partant d\'une bactérie. En partant de deux bactéries, en combien de temps est-il plein ?','59 minutes',['30 minutes','58 minutes','60 minutes'],'Partir de 2 bactéries, c\'est avoir une minute d\'avance sur le départ avec 1 bactérie.'],
['Combien de carrés de 1 cm de côté faut-il pour recouvrir un carré de 1 m de côté ?','10 000',['100','1 000','1 000 000'],'1 m = 100 cm : il faut 100 rangées de 100 carrés, soit 10 000. (1 m² = 10 000 cm².)']
);
(window.FILHIST=window.FILHIST||[]).push(
['Qui a démontré, en 1761, que π n\'est pas une fraction ?','Johann Heinrich Lambert',['Leonhard Euler','Archimède','Gottfried Leibniz'],'Le Suisse Johann Heinrich Lambert a démontré l\'irrationalité de π en 1761.'],
['En 1882, la démonstration que π est « transcendant » a prouvé qu\'un vieux problème était impossible. Lequel ?','La quadrature du cercle',['La trisection de l\'angle','Le dernier théorème de Fermat','Le problème des 7 ponts'],'Ferdinand von Lindemann a prouvé qu\'on ne peut pas construire, à la règle et au compas, un carré de même aire qu\'un cercle donné.'],
['Quel logicien a démontré en 1931 que certaines vérités mathématiques ne peuvent pas être démontrées ?','Kurt Gödel',['Alan Turing','Bertrand Russell','David Hilbert'],'Les théorèmes d\'incomplétude de Kurt Gödel montrent qu\'un système logique assez riche contient des énoncés vrais mais indémontrables dans ce système.'],
['Quel mathématicien français a décomposé les signaux en sommes de sinus et de cosinus, pour étudier la chaleur ?','Joseph Fourier',['Augustin Cauchy','Pierre-Simon Laplace','Joseph-Louis Lagrange'],'Joseph Fourier, dans sa « Théorie analytique de la chaleur » (1822). Les séries de Fourier servent aujourd\'hui au son, à l\'image et aux télécommunications.'],
['Quel célèbre problème non résolu Bernhard Riemann a-t-il posé en 1859 ?','L\'hypothèse de Riemann, sur les nombres premiers',['La conjecture de Poincaré','Le théorème des quatre couleurs','La conjecture de Goldbach'],'L\'hypothèse de Riemann porte sur une fonction liée à la répartition des nombres premiers. Elle fait partie des problèmes du millénaire.'],
['Qui a publié en 1545 la formule pour résoudre les équations du troisième degré ?','Jérôme Cardan',['François Viète','René Descartes','Fibonacci'],'Gerolamo Cardano (Jérôme Cardan) l\'a publiée dans l\'« Ars Magna », en reconnaissant qu\'il la tenait de Tartaglia, qui lui reprocha de l\'avoir divulguée.'],
['Quel savant persan, aussi célèbre poète, a résolu géométriquement des équations du troisième degré au XIᵉ siècle ?','Omar Khayyam',['al-Khwârizmî','Avicenne','al-Kashi'],'Omar Khayyam, auteur des « Rubaïyat », utilisait des intersections de coniques pour résoudre ces équations.'],
['Quel mathématicien de Samarcande a calculé, en 1424, 2π avec 16 décimales exactes ?','al-Kashi',['Omar Khayyam','Brahmagupta','Ptolémée'],'Jamshîd al-Kashi. En France, on donne aussi son nom au théorème qui généralise Pythagore à tous les triangles.'],
['Quel astronome grec est considéré comme l\'auteur des premières tables trigonométriques, au IIᵉ siècle av. J.-C. ?','Hipparque',['Euclide','Pythagore','Aristote'],'Hipparque de Nicée a calculé des tables de cordes pour prévoir la position des astres.'],
['Qui a donné le nom de « fractales » aux formes qui se répètent à toutes les échelles ?','Benoît Mandelbrot',['Helge von Koch','Henri Poincaré','Gaston Julia'],'Benoît Mandelbrot a créé le mot en 1975. L\'ensemble qui porte son nom est l\'une des images mathématiques les plus célèbres.'],
['Quel Français a publié en 1812 un grand traité sur les probabilités et imaginé un « démon » capable de prévoir l\'avenir ?','Pierre-Simon Laplace',['Blaise Pascal','Henri Poincaré','Abraham de Moivre'],'Pierre-Simon Laplace, « Théorie analytique des probabilités ». Le « démon de Laplace » illustre l\'idée d\'un univers entièrement déterminé.'],
['Quel mathématicien hongrois-américain a fondé la théorie des jeux, utilisée en économie ?','John von Neumann',['John Nash','Paul Erdős','Alan Turing'],'John von Neumann a démontré en 1928 un théorème central de la théorie des jeux, puis a écrit en 1944 un livre fondateur avec l\'économiste Oskar Morgenstern.']
);
(window.FILREP=window.FILREP||[]).push(
['100 km/h, cela fait environ combien de mètres par seconde ?','27,8 m/s',['100 m/s','36 m/s','10 m/s'],'1 km/h = 1 000 m en 3 600 s : on divise par 3,6. 100 ÷ 3,6 ≈ 27,8 m/s.'],
['Il fait 20 °C. Combien cela fait-il en degrés Fahrenheit ?','68 °F',['52 °F','36 °F','80 °F'],'°F = °C × 1,8 + 32 = 20 × 1,8 + 32 = 68. Repères : l\'eau gèle à 32 °F et bout à 212 °F.'],
['Une année-lumière, c\'est…','une distance d\'environ 9 460 milliards de km',['une durée d\'un an','une distance de 300 000 km','une vitesse'],'C\'est la distance parcourue par la lumière en un an : 300 000 km/s × 31,5 millions de secondes ≈ 9,46 × 10¹² km.'],
['Combien de bits dans un octet ?','8',['10','16','2'],'Un octet regroupe 8 bits (0 ou 1), soit 2⁸ = 256 valeurs possibles.'],
['Combien de secondes dans une journée ?','86 400',['3 600','24 000','8 640'],'24 heures × 3 600 secondes = 86 400 secondes.'],
['Quelle est la profondeur moyenne des océans ?','environ 3 700 m',['environ 370 m','environ 11 000 m','environ 1 000 m'],'Environ 3 700 m. Le point le plus profond (fosse des Mariannes) dépasse 10 900 m.'],
['Un carat, unité de masse des diamants, vaut…','0,2 g',['1 g','2 g','0,02 g'],'1 carat = 0,2 g. Un diamant de 5 carats pèse donc 1 g.'],
['Quel est le plus long fleuve de la péninsule Ibérique ?','Le Tage, environ 1 000 km',['Le Douro, environ 900 km','L\'Èbre, environ 900 km','Le Guadiana, environ 800 km'],'Le Tage mesure environ 1 000 km, de l\'Espagne à Lisbonne. Le Douro fait près de 900 km.'],
['À vol d\'oiseau, Lisbonne et Porto sont séparées d\'environ…','275 km',['150 km','450 km','600 km'],'Environ 275 km en ligne droite ; par l\'autoroute A1, le trajet fait un peu plus de 310 km.'],
['La tour Eiffel mesure, antennes comprises, environ…','330 m',['200 m','450 m','100 m'],'Environ 330 m depuis l\'ajout d\'une nouvelle antenne en 2022 ; 300 m à son inauguration en 1889.'],
['Une pente de 100 %, c\'est un angle de…','45°',['90°','100°','60°'],'100 % : on monte de 100 m pour 100 m à l\'horizontale. Les deux côtés sont égaux : l\'angle vaut 45°.'],
['Combien de litres dans un hectolitre ?','100',['10','1 000','50'],'Hecto = 100 : 1 hL = 100 L. On parle d\'hectolitres pour le vin ou le lait.'],
['La calorie (petite calorie) est l\'énergie qu\'il faut pour…','chauffer 1 g d\'eau de 1 °C',['chauffer 1 L d\'eau de 1 °C','faire 1 pas','faire bouillir 1 L d\'eau'],'Les « calories » des étiquettes sont en fait des kilocalories : 1 kcal chauffe 1 litre d\'eau de 1 °C.'],
['Un tour complet, c\'est 360°. Combien en radians ?','2π, soit environ 6,28',['π, soit environ 3,14','360','100'],'Le radian mesure l\'angle par la longueur d\'arc sur un cercle de rayon 1 : le périmètre vaut 2π.']
);

/* ---------- nouveaux générateurs ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const fm=v=>String(Math.round(v*100)/100).replace('.',','),uniq=(g,b)=>[String(g),...[...new Set(b.map(String))].filter(x=>x!==String(g))].slice(0,4);
const HINT={suite:'Suite arithmétique : on ajoute toujours le même nombre. Suite géométrique : on multiplie toujours par le même nombre. Suite de Fibonacci : chaque terme est la somme des deux précédents.',proba:'Probabilité = nombre de cas favorables ÷ nombre de cas possibles. Pour des épreuves indépendantes, on multiplie les probabilités.'};
const card=(kind,tag,q,good,bad,why,hint)=>({kind,tag,q,good:String(good),opts:sh(uniq(good,bad)),why,hint:hint||HINT[kind]});
/* suite logique */
window.FILSUITE=()=>{const t=R(0,6);let L,n,why;
  if(t===0){const a=R(1,20),r=R(2,9);L=[0,1,2,3,4].map(k=>a+k*r);n=a+5*r;why=`On ajoute ${r} à chaque fois (suite arithmétique de raison ${r}).`;}
  else if(t===1){const a=R(1,5),q=R(2,3);L=[0,1,2,3].map(k=>a*q**k);n=a*q**4;why=`On multiplie par ${q} à chaque fois (suite géométrique de raison ${q}).`;}
  else if(t===2){const a=R(1,6);L=[0,1,2,3,4].map(k=>(a+k)**2);n=(a+5)**2;why=`Ce sont les carrés : ${a}², ${a+1}², ${a+2}²… le suivant est ${a+5}² = ${n}.`;}
  else if(t===3){const a=R(1,5),b=R(1,5);L=[a,b];for(let k=0;k<4;k++)L.push(L[L.length-1]+L[L.length-2]);n=L[4]+L[5];why='Chaque nombre est la somme des deux précédents, comme dans la suite de Fibonacci.';}
  else if(t===4){const a=R(1,10),d=R(1,3);L=[a];for(let k=1;k<5;k++)L.push(L[k-1]+d*k);n=L[4]+d*5;why=`Les écarts augmentent de ${d} à chaque fois : +${d}, +${2*d}, +${3*d}, +${4*d}, donc ensuite +${5*d}.`;}
  else if(t===5){const p=[2,3,5,7,11,13,17,19,23,29,31,37],i=R(0,5);L=p.slice(i,i+5);n=p[i+5];why='Ce sont les nombres premiers, dans l\'ordre.';}
  else{const a=R(40,70),r=R(3,7),q=R(2,4);L=[a];for(let k=1;k<6;k++)L.push(k%2?L[k-1]+r:L[k-1]-q);n=L[5]-q;L=L.slice(0,5);n=L[4]+r;why=`On alterne : +${r}, puis −${q}.`;}
  const ec=L.slice(1).map((v,k)=>{const d=v-L[k];return (d>=0?'+':'−')+Math.abs(d);}).join(' ; ');
  const aide=t===1?`Divise chaque nombre par le précédent : ${L[1]} ÷ ${L[0]} = ?, ${L[2]} ÷ ${L[1]} = ?… Que remarques-tu ?`:t===2?`Ces nombres te disent-ils quelque chose ? Essaie 1 × 1, 2 × 2, 3 × 3, 4 × 4…`:t===3?`Compare chaque nombre avec la somme des deux nombres juste avant lui : ${L[0]} + ${L[1]} = ?`:t===5?`Cherche les diviseurs de ces nombres : qu'ont-ils tous en commun ?`:`Calcule l'écart entre deux nombres voisins : ${ec}. Que remarques-tu ?`;
  const cc=card('suite','🔢 Suite logique',`Quel nombre vient ensuite ?<div style="font-size:1.35em;margin-top:10px">${L.join(' ; ')} ; <span style="color:#fde68a">?</span></div>`,n,[n+1,n-1,n+2,n*2,n+10].filter(x=>x>0),why);cc.aide=aide;return cc;};
/* probabilité express */
window.FILPROBA=()=>{const t=R(0,6);
  if(t===0)return card('proba','🎲 Probabilité express','On lance un dé à 6 faces. Quelle est la probabilité d\'obtenir un nombre pair ?','1/2',['1/3','1/6','2/3'],'3 faces paires (2, 4, 6) sur 6 : 3/6 = 1/2.');
  if(t===1){const k=R(3,5);return card('proba','🎲 Probabilité express',`On lance un dé à 6 faces. Quelle est la probabilité d'obtenir au moins ${k} ?`,['','','','2/3','1/2','1/3'][k],['1/6','1/2','2/3','1/3','5/6'],`Les faces ${[...Array(7-k).keys()].map(i=>i+k).join(', ')} : ${7-k} faces sur 6, soit ${7-k}/6${7-k===4?' = 2/3':7-k===3?' = 1/2':7-k===2?' = 1/3':''}.`);}
  if(t===2)return card('proba','🎲 Probabilité express','On lance deux dés. Quelle est la probabilité que la somme fasse 7 ?','1/6',['1/12','7/36','1/7'],'36 couples possibles, dont 6 donnent 7 : (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6. C\'est la somme la plus fréquente.');
  if(t===3){const n=R(2,4);return card('proba','🎲 Probabilité express',`On lance une pièce ${n} fois. Quelle est la probabilité d'obtenir « pile » à chaque fois ?`,`1/${2**n}`,[`1/${n}`,`1/${2*n}`,`1/${2**n*2}`,'1/2'],`Chaque lancer a 1 chance sur 2, et les lancers sont indépendants : (1/2)^${n} = 1/${2**n}.`);}
  if(t===4)return card('proba','🎲 Probabilité express','On tire une carte au hasard dans un jeu de 52 cartes. Quelle est la probabilité de tirer un as ?','1/13',['1/52','1/4','4/13'],'4 as sur 52 cartes : 4/52 = 1/13.');
  if(t===5){const r=R(2,6),b=R(2,6);const g=r+b,d=(x,y)=>{const k=(function f(a,c){return c?f(c,a%c):a;})(x,y);return `${x/k}/${y/k}`;};return card('proba','🎲 Probabilité express',`Un sac contient ${r} billes rouges et ${b} bleues. On en tire une au hasard. Probabilité qu'elle soit rouge ?`,d(r,g),[d(b,g),`${r}/${b}`,d(1,g),'1/2'].filter(x=>x!==d(r,g)),`${r} billes rouges sur ${g} billes : ${r}/${g}${d(r,g)!==r+'/'+g?' = '+d(r,g):''}.`);}
  return card('proba','🎲 Probabilité express','Une famille a deux enfants. On sait que l\'aîné est une fille. Probabilité que le cadet soit aussi une fille (une chance sur deux à chaque naissance) ?','1/2',['1/3','1/4','2/3'],'L\'aîné ne change rien pour le cadet : 1/2. (Si on savait seulement qu\'« au moins un » enfant est une fille, la réponse serait 1/3.)');};
/* pourcentages du quotidien */
window.FILPCT=()=>{const t=R(0,4);
  if(t===0){const P=pk([40,60,80,120,150,200]),p=pk([10,20,25,30,50]),f=P*(1-p/100);return card('pct','🛍️ Pourcentages du quotidien',`Un article à ${P} € est soldé à −${p} %. Quel est son nouveau prix ?`,fm(f)+' €',[fm(P-p)+' €',fm(P*p/100)+' €',fm(f+P/10)+' €'],`−${p} %, c'est payer ${100-p} % du prix : ${P} × ${fm(1-p/100)} = ${fm(f)} €.`,'−p % : on paie (100 − p) % du prix. Par exemple −20 % : prix × 0,8.');}
  if(t===1){const a=pk([50,80,100,200,40]),b=a*pk([1.1,1.2,1.25,1.5,0.8,0.75,0.9]),e=Math.round((b/a-1)*100);return card('pct','🛍️ Pourcentages du quotidien',`Un prix passe de ${a} € à ${fm(b)} €. Quelle est l'évolution en pourcentage ?`,(e>0?'+':'−')+Math.abs(e)+' %',[(e>0?'+':'−')+Math.abs(Math.round((b-a)))+' %',(e>0?'−':'+')+Math.abs(e)+' %',(e>0?'+':'−')+Math.abs(e+5)+' %'],`Évolution = (nouveau − ancien) ÷ ancien = (${fm(b)} − ${a}) ÷ ${a} = ${fm(b/a-1)}, soit ${(e>0?'+':'−')+Math.abs(e)} %.`,'Évolution = (nouveau − ancien) ÷ ancien, puis × 100.');}
  if(t===2){const p=pk([10,20,50]);const f=(1+p/100)*(1-p/100);return card('pct','🛍️ Pourcentages du quotidien',`Un prix augmente de ${p} %, puis baisse de ${p} %. Au total, il a…`,`baissé de ${fm(100-f*100)} %`,['retrouvé son prix de départ',`augmenté de ${fm(100-f*100)} %`,`baissé de ${p} %`],`On multiplie les coefficients : ${fm(1+p/100)} × ${fm(1-p/100)} = ${fm(f)}. Il reste ${fm(f*100)} % du prix : baisse de ${fm(100-f*100)} %.`,'Les pourcentages successifs se multiplient : +p % = × (1 + p/100), −p % = × (1 − p/100).');}
  if(t===3){const HT=pk([50,80,100,150,250]),ttc=HT*1.2;return card('pct','🛍️ Pourcentages du quotidien',`Un objet coûte ${fm(ttc)} € TTC, avec 20 % de TVA. Quel est son prix hors taxe ?`,fm(HT)+' €',[fm(ttc*0.8)+' €',fm(ttc-20)+' €',fm(HT+10)+' €'],`TTC = HT × 1,2, donc HT = ${fm(ttc)} ÷ 1,2 = ${fm(HT)} €. Retirer 20 % du prix TTC serait faux.`,'Prix TTC = prix HT × 1,2. Pour revenir au HT, on divise par 1,2.');}
  const s=pk([1500,1800,2000,2500]),p=pk([2,3,5]);return card('pct','🛍️ Pourcentages du quotidien',`Un salaire de ${s} € augmente de ${p} %. De combien d'euros augmente-t-il ?`,fm(s*p/100)+' €',[p+' €',fm(s*p/10)+' €',fm(s*p/100+10)+' €'],`${p} % de ${s} = ${s} × ${p} ÷ 100 = ${fm(s*p/100)} €.`,'p % d\'un nombre = ce nombre × p ÷ 100. Commence par 1 % (on divise par 100).');};
/* estimation */
window.FILESTIM=()=>{const t=R(0,3);
  if(t===0){let n;do{n=R(5,99);}while(Number.isInteger(Math.sqrt(n)));const a=Math.floor(Math.sqrt(n));return card('estim','🎯 Estimation éclair',`Entre quels entiers se trouve √${n} ?`,`entre ${a} et ${a+1}`,[`entre ${a-1} et ${a}`,`entre ${a+1} et ${a+2}`,`entre ${Math.floor(n/2)} et ${Math.floor(n/2)+1}`],`${a}² = ${a*a} et ${a+1}² = ${(a+1)**2}. Comme ${a*a} < ${n} < ${(a+1)**2}, on a ${a} < √${n} < ${a+1}.`,'Cherche les deux carrés parfaits qui encadrent le nombre : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.');}
  if(t===1){const [f,v]=pk([['1/3','0,33'],['1/4','0,25'],['1/8','0,125'],['3/4','0,75'],['2/3','0,67'],['1/5','0,2'],['1/7','0,14']]);const all=['0,33','0,25','0,125','0,75','0,67','0,2','0,14','0,5'];return card('estim','🎯 Estimation éclair',`${['1/3','2/3','1/7'].includes(f)?'Quelle est la valeur décimale arrondie au centième de':'Quelle est la valeur décimale de'} ${f} ?`,v,sh(all.filter(x=>x!==v)).slice(0,3),`${f} = ${f.split('/')[0]} ÷ ${f.split('/')[1]} ${['1/3','2/3','1/7'].includes(f)?'≈':'='} ${v}.`,'Divise le haut par le bas. Repères : 1/2 = 0,5 ; 1/4 = 0,25 ; 1/8 = 0,125 ; 1/3 ≈ 0,33.');}
  if(t===2){const a=R(31,69),b=R(31,69),A=Math.round(a/10)*10,B=Math.round(b/10)*10,e=A*B,F=v=>v.toLocaleString('fr-FR');return card('estim','🎯 Estimation éclair',`Sans poser le calcul : ${a} × ${b} vaut environ…`,F(e),[F(e/10),F(e*10),F(a+b)],`On arrondit à la dizaine : ${A} × ${B} = ${F(e)}. Le résultat exact est ${F(a*b)}, assez proche.`,'Arrondis chaque nombre à la dizaine la plus proche, puis multiplie.');}
  const n=R(10,40);return card('estim','🎯 Estimation éclair',`2^${n} vaut environ…`,`${fm(2**(n%10))} × 10^${3*Math.floor(n/10)}`.replace(/^1 × /,''),[`10^${n}`,`${2**(n%10)*10} × 10^${3*Math.floor(n/10)}`.replace(/^10 × /,''),`${2*n}`],`2¹⁰ = 1 024 ≈ 10³. Donc 2^${n} = 2^${n%10} × (2¹⁰)^${Math.floor(n/10)} ≈ ${2**(n%10)} × 10^${3*Math.floor(n/10)}.`,'À retenir : 2¹⁰ = 1 024 ≈ 1 000 = 10³. Découpe l\'exposant en paquets de 10 : chaque paquet vaut environ 10³.');};
})();
