/* Fil : figures géométriques générées (infinies) + histoire des mathématiques. Chargé avant fil.js. */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const SV=(inner,h)=>`<svg viewBox="0 0 300 ${h||200}" xmlns="http://www.w3.org/2000/svg" style="background:#fff;border-radius:12px;width:100%;max-width:330px;display:block;margin:10px auto;font-family:sans-serif">${inner}</svg>`;
const T=(x,y,t,c,sz)=>`<text x="${x}" y="${y}" font-size="${sz||15}" font-weight="800" fill="${c||'#1e1b4b'}" text-anchor="middle">${t}</text>`;
const L=(a,b,c,w,d)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c||'#1e1b4b'}" stroke-width="${w||3}" ${d?'stroke-dasharray="6 5"':''} stroke-linecap="round"/>`;
const P=(pts,f)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${f||'#ede9fe'}" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/>`;
const sq=(p,dx,dy)=>`<path d="M${p[0]+dx} ${p[1]} L${p[0]+dx} ${p[1]+dy} L${p[0]} ${p[1]+dy}" fill="none" stroke="#1e1b4b" stroke-width="2"/>`;
const near=(v,ds)=>{const s=new Set([v]);let k=0;while(s.size<4&&k++<50){const x=v+pk(ds);if(x>0)s.add(x);}return [...s].slice(1);};
const fm=v=>String(Math.round(v*100)/100).replace('.',',');
const G=[
/* somme des angles d'un triangle */
()=>{const a=R(35,85),b=R(30,95-Math.max(0,a-60)),c=180-a-b;const A=[40,170],B=[260,170],C=[40+(220*b/(a+b))|0,40];
 return {q:`Dans ce triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`+SV(P([A,B,C])+T(A[0]+28,A[1]-10,a+'°','#7c3aed')+T(B[0]-28,B[1]-10,b+'°','#7c3aed')+T(C[0],C[1]+30,'?','#dc2626',20)),
  good:c+'°',bad:near(c,[10,-10,20,-20,5]).map(x=>x+'°'),why:`La somme des trois angles d’un triangle vaut toujours 180°. Donc 180 − ${a} − ${b} = ${c}°.`};},
/* Pythagore : hypoténuse */
()=>{const [x,y,z]=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[15,20,25],[10,24,26],[18,24,30],[20,21,29],[21,28,35],[12,35,37],[9,40,41]]);const A=[50,170],B=[250,170],C=[50,40];
 return {q:`Triangle rectangle : les côtés de l’angle droit mesurent ${x} et ${y}. Combien mesure le grand côté (l’hypoténuse) ?`+SV(P([A,B,C])+sq(A,14,-14)+T(30,110,x)+T(150,192,y)+T(165,95,'?','#dc2626',20)),
  good:String(z),bad:[String(x+y),String(z+1),String(z+2)],why:`Pythagore : hypoténuse² = ${x}² + ${y}² = ${x*x} + ${y*y} = ${z*z}. Donc hypoténuse = √${z*z} = ${z}.`};},
/* Pythagore : un côté */
()=>{const [x,y,z]=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[10,24,26],[18,24,30],[20,21,29],[15,36,39],[21,28,35]]);const A=[50,170],B=[250,170],C=[50,40];
 return {q:`Triangle rectangle : l’hypoténuse mesure ${z} et un côté de l’angle droit mesure ${y}. Combien mesure l’autre côté ?`+SV(P([A,B,C])+sq(A,14,-14)+T(30,110,'?','#dc2626',20)+T(150,192,y)+T(165,95,z)),
  good:String(x),bad:[String(z-y),String(x+1),String(x+2)].filter(v=>v!==String(x)).slice(0,3),why:`Pythagore : ${z}² = ? ² + ${y}², donc ?² = ${z*z} − ${y*y} = ${x*x}, et ? = ${x}.`};},
/* aire d'un triangle */
()=>{const b=R(3,12)*2,h=R(3,10);const A=[30,170],B=[270,170],C=[110,40],H=[110,170];
 return {q:`Base ${b} cm, hauteur ${h} cm. Quelle est l’aire de ce triangle ?`+SV(P([A,B,C])+L(C,H,'#dc2626',2,1)+sq(H,12,-12)+T(150,192,b+' cm')+T(128,110,h+' cm','#dc2626',13)),
  good:b*h/2+' cm²',bad:[b*h+' cm²',(b+h)+' cm²',(b*h/2+b)+' cm²'],why:`Aire d’un triangle = base × hauteur ÷ 2 = ${b} × ${h} ÷ 2 = ${b*h/2} cm². C’est la moitié du rectangle ${b} × ${h}.`};},
/* angle inscrit */
()=>{const a=pk([20,25,30,35,40,45,50,55,60,65,70]);const O=[150,105],r=80,ang=d=>[O[0]+r*Math.cos(d*Math.PI/180),O[1]-r*Math.sin(d*Math.PI/180)];
 const A=ang(-90+a),B=ang(-90-a),M=ang(90);
 return {q:`L’angle au centre AOB mesure ${2*a}°. Combien mesure l’angle inscrit AMB, qui intercepte le même arc ?`+SV(`<circle cx="150" cy="105" r="80" fill="#f5f3ff" stroke="#1e1b4b" stroke-width="3"/>`+L(O,A,'#7c3aed',2)+L(O,B,'#7c3aed',2)+L(M,A)+L(M,B)+T(O[0],O[1]-8,'O','#7c3aed',13)+T(A[0]+12,A[1]+14,'A')+T(B[0]-12,B[1]+14,'B')+T(M[0],M[1]-8,'M')+T(O[0],O[1]+30,2*a+'°','#7c3aed',13)+T(M[0],M[1]+34,'?','#dc2626',18),215),
  good:a+'°',bad:[2*a+'°',(180-2*a)+'°',(a+10)+'°'],why:`Un angle inscrit vaut la moitié de l’angle au centre qui intercepte le même arc : ${2*a}° ÷ 2 = ${a}°.`};},
/* Thalès */
()=>{const k=pk([2,3,4]),am=R(2,5),an=R(2,6);const A=[40,30],B=[260,180],C=[60,180],M=[40+(220/k),30+150/k],N=[40+20/k,30+150/k];
 return {q:`(MN) est parallèle à (BC). AM = ${am}, AB = ${am*k} et AN = ${an}. Combien mesure AC ?`+SV(P([A,B,C],'#f5f3ff')+L(M,N,'#7c3aed',3)+T(A[0]-12,A[1]+4,'A')+T(B[0]+12,B[1]+4,'B')+T(C[0]-12,C[1]+8,'C')+T(M[0]+12,M[1],'M','#7c3aed')+T(N[0]-14,N[1]+4,'N','#7c3aed'),200),
  good:String(an*k),bad:[String(an+am*k-am),String(an*k+k),String(am*k)].filter(v=>v!==String(an*k)),why:`Thalès : AM/AB = AN/AC. Ici AM/AB = ${am}/${am*k} = 1/${k} : le petit triangle est ${k} fois plus petit. Donc AC = ${k} × ${an} = ${an*k}.`};},
/* aire du disque */
()=>{const r=R(2,9);return {q:`Un disque a un rayon de ${r} cm. Quelle est son aire exacte ?`+SV(`<circle cx="150" cy="100" r="75" fill="#ede9fe" stroke="#1e1b4b" stroke-width="3"/>`+L([150,100],[225,100],'#dc2626',3)+T(188,92,r+' cm','#dc2626',14)+`<circle cx="150" cy="100" r="4" fill="#1e1b4b"/>`),
  good:`${r*r}π cm²`,bad:[`${2*r}π cm²`,`${r}π cm²`,`${2*r*r}π cm²`,`${r*r+1}π cm²`].filter(v=>v!==`${r*r}π cm²`),why:`Aire du disque = π × r² = π × ${r}² = ${r*r}π cm² (environ ${fm(Math.PI*r*r)} cm²). Attention : 2πr, c’est le périmètre.`};},
/* périmètre du cercle */
()=>{const r=R(2,9);return {q:`Un cercle a un rayon de ${r} cm. Quelle est sa longueur (son périmètre) exacte ?`+SV(`<circle cx="150" cy="100" r="75" fill="none" stroke="#7c3aed" stroke-width="5"/>`+L([150,100],[225,100],'#dc2626',3)+T(188,92,r+' cm','#dc2626',14)),
  good:`${2*r}π cm`,bad:[`${r*r}π cm`,`${r}π cm`,`${4*r}π cm`,`${3*r}π cm`].filter(v=>v!==`${2*r}π cm`),why:`Périmètre du cercle = 2 × π × r = 2 × π × ${r} = ${2*r}π cm (environ ${fm(2*Math.PI*r)} cm).`};},
/* polygone : somme des angles */
()=>{const n=R(5,10),pts=[];for(let i=0;i<n;i++){const t=-Math.PI/2+i*2*Math.PI/n;pts.push([150+80*Math.cos(t),105+80*Math.sin(t)]);}
 return {q:`Quelle est la somme des angles intérieurs de ce polygone à ${n} côtés ?`+SV(P(pts)+pts.slice(1,n-1).map(p=>L(pts[0],p,'#a78bfa',2,1)).join(''),210),
  good:(n-2)*180+'°',bad:[n*180+'°',(n-1)*180+'°',360+'°'].filter(v=>v!==(n-2)*180+'°'),why:`Depuis un sommet, les diagonales découpent le polygone en ${n} − 2 = ${n-2} triangles (en pointillés). Chacun apporte 180° : ${n-2} × 180° = ${(n-2)*180}°.`};},
/* parallèles et sécante */
()=>{const a=R(40,80),same=Math.random()<.5;const P1=[[20,70],[280,70]],P2=[[20,150],[280,150]],S=[[110,20],[190,200]];
 const lab=same?'?':'?';
 return {q:`Les deux droites horizontales sont parallèles. L’angle marqué en haut mesure ${a}°. Combien mesure l’angle marqué « ? » en bas ?`+SV(L(...P1)+L(...P2)+L(...S,'#7c3aed')+T(160,90,a+'°','#7c3aed',14)+T(same?140:190,same?142:142,lab,'#dc2626',18),210),
  good:(same?a:180-a)+'°',bad:same?[(180-a)+'°',(90-a>0?90-a:a+20)+'°',(a+10)+'°']:[a+'°',(a+20)+'°',(90)+'°'],why:same?`Ces deux angles sont alternes-internes (de part et d’autre de la sécante, entre les parallèles) : ils sont égaux, ${a}°.`:`Cet angle est du même côté de la sécante, entre les parallèles : il est supplémentaire du premier. 180° − ${a}° = ${180-a}°.`};},
/* diagonale du rectangle */
()=>{const [x,y,z]=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[3,4,5],[10,24,26],[18,24,30],[20,21,29],[15,20,25],[21,28,35],[7,24,25]]);
 return {q:`Un rectangle mesure ${y} sur ${x}. Combien mesure sa diagonale ?`+SV(`<rect x="40" y="40" width="220" height="130" fill="#ede9fe" stroke="#1e1b4b" stroke-width="3"/>`+L([40,170],[260,40],'#dc2626',3)+T(150,192,y)+T(24,110,x)+T(160,96,'?','#dc2626',20)),
  good:String(z),bad:[String(x+y),String(z+1),String(z-1)],why:`La diagonale coupe le rectangle en deux triangles rectangles. Pythagore : d² = ${y}² + ${x}² = ${y*y+x*x}, donc d = ${z}.`};},
/* volume */
()=>{const a=R(2,6),b=R(2,6),c=R(2,6);
 return {q:`Quel est le volume de ce pavé droit de ${a} cm × ${b} cm × ${c} cm ?`+SV(P([[60,90],[200,90],[200,180],[60,180]])+P([[60,90],[110,45],[250,45],[200,90]],'#ddd6fe')+P([[200,90],[250,45],[250,135],[200,180]],'#c4b5fd')+T(130,198,a+' cm')+T(240,168,b+' cm')+T(275,95,c+' cm'),205),
  good:a*b*c+' cm³',bad:[(a+b+c)+' cm³',2*(a*b+b*c+a*c)+' cm³',(a*b*c+a)+' cm³'].filter(v=>v!==a*b*c+' cm³'),why:`Volume = longueur × largeur × hauteur = ${a} × ${b} × ${c} = ${a*b*c} cm³.`};}
];
const GH=['La somme des trois angles d\'un triangle vaut toujours 180°.','Pythagore : hypoténuse² = (côté 1)² + (côté 2)².','Pythagore : hypoténuse² = (côté 1)² + (côté 2)². On retrouve un côté par soustraction.','Aire d\'un triangle = base × hauteur ÷ 2.','Un angle inscrit vaut la moitié de l\'angle au centre qui intercepte le même arc.','Thalès : le petit triangle et le grand ont des côtés proportionnels (AM/AB = AN/AC).','Aire du disque = π × r².','Périmètre du cercle = 2 × π × r.','Somme des angles d\'un polygone à n côtés = (n − 2) × 180°.','Entre deux parallèles, les angles alternes-internes sont égaux ; ceux du même côté de la sécante font 180° à eux deux.','La diagonale coupe le rectangle en deux triangles rectangles : pense à Pythagore.','Volume d\'un pavé = longueur × largeur × hauteur.'];
let lastG=[];window.FILGEO=()=>{let gi;do{gi=R(0,G.length-1);}while(lastG.includes(gi));lastG.push(gi);if(lastG.length>5)lastG.shift();const g=G[gi]();const opts=[g.good,...g.bad.filter((v,i,a)=>v!==g.good&&a.indexOf(v)===i)].slice(0,4);
  return {kind:'geo',hint:GH[gi],tag:'📐 Figure',q:g.q,good:g.good,opts:opts.sort(()=>Math.random()-.5),why:g.why};};

window.FILHIST=[
['Qui a écrit les « Éléments », le livre de géométrie de référence pendant plus de 2 000 ans ?','Euclide',['Pythagore','Archimède','Thalès'],'Euclide, vers 300 av. J.-C., à Alexandrie. Ses 13 livres partent de quelques axiomes et démontrent tout le reste pas à pas.'],
['Qui a inventé les logarithmes, publiés en 1614 ?','John Napier (Neper)',['Leonhard Euler','Isaac Newton','René Descartes'],'L’Écossais John Napier voulait simplifier les calculs des astronomes : avec les logarithmes, une multiplication devient une addition.'],
['Quel mathématicien a popularisé les notations e, i, π et f(x) ?','Leonhard Euler',['Carl Friedrich Gauss','Blaise Pascal','Joseph Fourier'],'Le Suisse Leonhard Euler (1707-1783), l’un des plus prolifiques de l’histoire : ses œuvres complètes dépassent 70 volumes.'],
['Qui a inventé le calcul différentiel et intégral, indépendamment l’un de l’autre, à la fin du XVIIᵉ siècle ?','Newton et Leibniz',['Pascal et Fermat','Descartes et Galilée','Euler et Gauss'],'Isaac Newton en Angleterre et Gottfried Leibniz en Allemagne. Leurs partisans se sont disputés pendant des années la paternité de la découverte. Nos notations dx et ∫ viennent de Leibniz.'],
['Le calcul des probabilités est né en 1654 d’une correspondance sur un problème de jeu de hasard. Entre qui ?','Pascal et Fermat',['Newton et Leibniz','Euler et Bernoulli','Descartes et Mersenne'],'Blaise Pascal et Pierre de Fermat se demandaient comment partager équitablement les mises d’une partie interrompue.'],
['Quel mathématicien a montré, à 18 ans, qu’on peut construire à la règle et au compas un polygone régulier à 17 côtés ?','Carl Friedrich Gauss',['Évariste Galois','Isaac Newton','Euclide'],'Gauss, en 1796. Il en était si fier qu’il aurait voulu qu’on grave ce polygone sur sa tombe. On l’a surnommé le « prince des mathématiciens ».'],
['Quel jeune mathématicien français est mort en duel à 20 ans, en 1832, après avoir révolutionné l’algèbre ?','Évariste Galois',['Sophie Germain','Augustin Cauchy','Henri Poincaré'],'Évariste Galois a expliqué pourquoi il n’existe pas de formule générale pour résoudre les équations de degré 5 ou plus. Ses idées ont fondé la théorie des groupes.'],
['Qui a créé la théorie des ensembles et montré qu’il existe des infinis de tailles différentes ?','Georg Cantor',['David Hilbert','Kurt Gödel','Bernhard Riemann'],'Georg Cantor, à la fin du XIXᵉ siècle. Ses idées ont d’abord été violemment rejetées, avant de devenir la base des mathématiques modernes.'],
['Qui a publié en 1637 la méthode pour décrire les courbes par des équations, avec un repère ?','René Descartes',['Blaise Pascal','Galilée','Isaac Newton'],'Dans « La Géométrie », annexe de son « Discours de la méthode ». Fermat avait eu des idées semblables de son côté.'],
['Le théorème de Pythagore était-il connu avant Pythagore ?','Oui, des Babyloniens, plus de 1 000 ans avant',['Non, c’est lui qui l’a découvert','Oui, mais seulement des Romains','On ne le sait pas'],'La tablette babylonienne Plimpton 322 (vers 1800 av. J.-C.) contient une liste de triplets « de Pythagore », comme 119, 120 et 169 (119² + 120² = 169²). Pythagore a vécu au VIᵉ siècle av. J.-C.'],
['Dans quelle ville al-Khwârizmî, « père de l’algèbre », travaillait-il au IXᵉ siècle ?','Bagdad',['Alexandrie','Athènes','Cordoue'],'Il travaillait à la Maison de la sagesse de Bagdad, centre de traduction et de recherche du califat abbasside.'],
['Comment s’appelle le livre de 1202 qui a fait connaître en Europe les chiffres indo-arabes ?','Le Liber abaci, de Fibonacci',['Les Éléments, d’Euclide','Les Principia, de Newton','La Géométrie, de Descartes'],'Léonard de Pise, dit Fibonacci, l’a écrit après avoir découvert ces chiffres en Afrique du Nord, où son père était marchand. La célèbre suite y apparaît dans un problème de lapins.'],
['Qui a démontré le dernier théorème de Fermat, plus de 350 ans après son énoncé ?','Andrew Wiles',['Grigori Perelman','Alan Turing','Terence Tao'],'Le Britannique Andrew Wiles, après 7 ans de travail presque en secret. Sa preuve, annoncée en 1993, contenait une erreur qu’il a corrigée en 1994.'],
['Qui a démontré la conjecture de Poincaré, puis refusé la médaille Fields ?','Grigori Perelman',['Andrew Wiles','Alexandre Grothendieck','Cédric Villani'],'Le Russe Grigori Perelman, en 2003. Il a aussi refusé le prix d’un million de dollars de l’Institut Clay.'],
['Quel mathématicien britannique a défini en 1936 ce qu’une machine peut calculer, et a aidé à casser le code Enigma ?','Alan Turing',['John von Neumann','Charles Babbage','George Boole'],'Alan Turing. Sa « machine de Turing » est le modèle théorique de tous nos ordinateurs.'],
['Qui a écrit en 1843 ce qu’on considère comme le premier programme informatique ?','Ada Lovelace',['Alan Turing','Grace Hopper','Charles Babbage'],'Ada Lovelace, pour la machine analytique de Charles Babbage, qui n’a jamais été construite.'],
['Qui est la première femme à avoir reçu la médaille Fields, en 2014 ?','Maryam Mirzakhani',['Emmy Noether','Sophie Germain','Karen Uhlenbeck'],'L’Iranienne Maryam Mirzakhani, pour ses travaux sur les surfaces courbes. Elle est morte en 2017, à 40 ans.'],
['La médaille Fields, souvent appelée le « Nobel des mathématiques », est attribuée…','tous les 4 ans, à des mathématiciens de moins de 40 ans',['chaque année, sans limite d’âge','tous les 10 ans','uniquement à des Européens'],'Il n’existe pas de prix Nobel de mathématiques. La médaille Fields est remise tous les 4 ans, lors du Congrès international des mathématiciens.'],
['Qui a inventé le signe = ?','Robert Recorde, en 1557',['René Descartes, en 1637','Euclide, vers 300 av. J.-C.','Leibniz, en 1684'],'Le Gallois Robert Recorde a choisi deux traits parallèles, « car rien ne peut être plus égal ».'],
['Qui a introduit le signe × pour la multiplication ?','William Oughtred, en 1631',['Euler, en 1750','Fibonacci, en 1202','Pascal, en 1654'],'L’Anglais William Oughtred, également inventeur de la règle à calcul.'],
['Quel mathématicien indien a donné, en 628, les premières règles de calcul avec le zéro ?','Brahmagupta',['Aryabhata','Ramanujan','al-Khwârizmî'],'Brahmagupta explique par exemple qu’un nombre moins lui-même donne zéro, et qu’un nombre multiplié par zéro donne zéro.'],
['Où et comment Archimède est-il mort ?','Tué par un soldat romain lors du siège de Syracuse',['Noyé dans son bain','Empoisonné à Athènes','De vieillesse à Alexandrie'],'En 212 av. J.-C. Selon la tradition, il était absorbé par des figures tracées dans le sable et aurait dit au soldat : « Ne dérange pas mes cercles ».'],
['Quel était le métier de Pierre de Fermat ?','Magistrat à Toulouse',['Professeur à la Sorbonne','Médecin du roi','Moine'],'Fermat était conseiller au parlement de Toulouse : il faisait des mathématiques en amateur, surtout par lettres.'],
['Quelle mathématicienne allemande a démontré en 1918 que chaque symétrie de la nature correspond à une loi de conservation ?','Emmy Noether',['Sophie Germain','Hypatie','Ada Lovelace'],'Le théorème de Noether est fondamental en physique. Einstein l’admirait beaucoup.'],
['Quel instrument de mesure le Portugais Pedro Nunes a-t-il inventé au XVIᵉ siècle ?','Le nónio, pour lire des fractions de degré',['Le sextant','La boussole','Le télescope'],'Pedro Nunes, cosmographe du roi du Portugal, voulait améliorer la précision des instruments de navigation. Le vernier, plus tard, s’en est inspiré.'],
['D’où vient le mot « sinus » ?','D’une erreur de traduction de l’arabe vers le latin',['Du nom d’un mathématicien grec','Du mot latin pour « angle »','D’une ville d’Italie'],'Le mot sanskrit pour « corde » est devenu « jiba » en arabe, mal lu « jaib » (pli, poche), traduit en latin par « sinus », qui veut dire pli.'],
['Quelle machine Blaise Pascal a-t-il construite à 19 ans ?','Une machine à calculer, la Pascaline',['Une horloge astronomique','Un télescope','Une presse à imprimer'],'Il l’a conçue en 1642 pour aider son père, qui calculait les impôts. Elle faisait des additions et des soustractions.'],
['Qui a étudié dès 1703 le système binaire, avec seulement 0 et 1, base de nos ordinateurs ?','Gottfried Leibniz',['Alan Turing','George Boole','Blaise Pascal'],'Leibniz a publié en 1703 un article sur l’arithmétique binaire, plus de deux siècles avant les premiers ordinateurs.'],
['Qui a présenté en 1900, à Paris, une liste de 23 grands problèmes qui ont guidé les mathématiques du XXᵉ siècle ?','David Hilbert',['Henri Poincaré','Georg Cantor','Albert Einstein'],'David Hilbert, au Congrès international des mathématiciens. Certains de ces problèmes ne sont toujours pas résolus.'],
['Qui était Nicolas Bourbaki ?','Un mathématicien imaginaire, nom d’un groupe de Français',['Un général de Napoléon','Un mathématicien russe','Un professeur suisse'],'Fondé en 1935 par de jeunes mathématiciens français, dont André Weil, le groupe a publié sous ce faux nom une grande série de traités.'],
['Lequel de ces Français n’a PAS reçu la médaille Fields ?','Henri Poincaré',['Cédric Villani','Alain Connes','Laurent Schwartz'],'Poincaré est mort en 1912, avant la création de la médaille en 1936. Laurent Schwartz (1950), Alain Connes (1982) et Cédric Villani (2010) l’ont reçue.'],
['Quel Indien autodidacte a envoyé en 1913 des pages de formules au mathématicien Hardy, à Cambridge ?','Srinivasa Ramanujan',['Brahmagupta','Aryabhata','Harish-Chandra'],'Hardy a tout de suite reconnu un génie et l’a fait venir en Angleterre. Ramanujan est mort à 32 ans, en laissant des carnets encore étudiés aujourd’hui.'],
['Thalès de Milet a vécu…','au VIᵉ siècle av. J.-C., en Grèce d’Asie Mineure',['au IIIᵉ siècle av. J.-C., à Rome','au Moyen Âge, en France','au Iᵉʳ siècle, à Alexandrie'],'Milet se trouvait sur la côte de l’actuelle Turquie. Thalès est considéré comme l’un des premiers à avoir démontré des résultats de géométrie.'],
['Pourquoi les chiffres romains rendaient-ils les calculs difficiles ?','Ils n’avaient ni zéro ni écriture par position',['Ils n’existaient que jusqu’à 100','Ils s’écrivaient de droite à gauche','Ils n’avaient pas de symbole pour 1'],'Dans 307, chaque chiffre vaut selon sa place, et le zéro marque la place vide. CCCVII ne permet pas de poser une addition en colonnes.']
];
})();
