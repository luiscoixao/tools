/* =====================================================================
   FICHES COMPLÈTES PAR CHAPITRE (Première) — ajoutées sous l'essentiel du cours.
   Structure : vocabulaire · méthodes pas à pas · pièges · à retenir.
   ===================================================================== */
(function(){
const H=(t)=>`<div class="fi-h">${t}</div>`;
const L=a=>`<ul class="fi-l">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const M=(titre,etapes)=>`<div class="fi-m"><b>${titre}</b><ol>${etapes.map(x=>`<li>${x}</li>`).join('')}</ol></div>`;
const R=t=>`<div class="fi-r">${t}</div>`;
const F={
p1a:H('📚 Vocabulaire')+L([
 '<b>Trinôme</b> : une expression ax² + bx + c (a ≠ 0). Ex. : 2x² − 3x + 1 (a = 2, b = −3, c = 1).',
 '<b>Racine</b> (ou solution) : une valeur de x qui rend le trinôme égal à 0. Sur le dessin, c\'est là où la courbe coupe l\'axe horizontal.',
 '<b>Discriminant</b> Δ = b² − 4ac : un nombre qui dit combien il y a de racines.'])
+H('🛠️ Méthodes')
+M('Résoudre ax² + bx + c = 0 avec Δ',['Repérer a, b, c (avec leurs signes).','Calculer Δ = b² − 4ac.','Δ > 0 : deux racines x = (−b − √Δ) ÷ (2a) et x = (−b + √Δ) ÷ (2a). Δ = 0 : une racine −b ÷ (2a). Δ < 0 : aucune.','Ex. : x² − 2x − 3 : Δ = 4 + 12 = 16, √16 = 4 → x = (2 − 4) ÷ 2 = −1 et x = (2 + 4) ÷ 2 = 3.'])
+M('De tête, quand a = 1 : somme et produit',['x² − Sx + P = 0 : chercher deux nombres dont la somme vaut S et le produit P.','Ex. : x² − 7x + 12 = 0 → 3 + 4 = 7 et 3 × 4 = 12 → solutions 3 et 4.'])
+M('Un produit égal à 0',['(x − 3)(x + 5) = 0 ⟺ x − 3 = 0 ou x + 5 = 0.','Donc x = 3 ou x = −5 (le signe s\'inverse).'])
+M('Signe du trinôme',['Il a le signe de a à l\'extérieur des racines, le signe contraire entre les racines.','Ex. : 2(x + 1)(x − 3) : a = 2 > 0, donc négatif entre −1 et 3, positif ailleurs.'])
+H('⚠️ Pièges')+L(['(−5)² = 25, pas −25 : toujours des parenthèses autour de b négatif.','− 4ac avec c négatif devient une addition : 4 × 1 × (−3) = −12, et − (−12) = + 12.','(x + 3) = 0 donne x = −3, pas 3.'])
+R('<b>À retenir</b> : Δ = b² − 4ac décide du nombre de solutions ; avec a = 1, essaie d\'abord somme et produit.'),

p1b:H('📚 Vocabulaire')+L([
 '<b>Parabole</b> : la courbe d\'un trinôme, en forme de U (a > 0) ou de ∩ (a < 0).',
 '<b>Sommet</b> : le point le plus bas (U) ou le plus haut (∩).',
 '<b>Forme canonique</b> : a(x − α)² + β, qui fait apparaître le sommet S(α ; β).'])
+H('🛠️ Méthodes')
+M('Lire le sommet sur a(x − α)² + β',['α = la valeur qui annule la parenthèse.','β = le nombre ajouté à la fin.','Ex. : (x + 2)² − 1 : x + 2 = 0 pour x = −2, donc S(−2 ; −1).'])
+M('Trouver le sommet à partir de ax² + bx + c',['α = −b ÷ (2a).','β = f(α) : on remplace x par α.','Ex. : x² + 6x + 1 : α = −6 ÷ 2 = −3 ; f(−3) = 9 − 18 + 1 = −8 → S(−3 ; −8).'])
+M('Passer à la forme canonique (a = 1)',['Prendre la moitié du coefficient de x : pour x² − 4x, c\'est 2.','Écrire (x − 2)² = x² − 4x + 4, puis corriger la constante.','Ex. : x² − 4x + 9 = (x − 2)² − 4 + 9 = (x − 2)² + 5.'])
+H('⚠️ Pièges')+L(['(x + 2)² : α = −2, pas 2.','Minimum ou maximum ? Regarder le signe de a : a > 0 → minimum β ; a < 0 → maximum β.','L\'axe de symétrie est vertical : x = α (pas y = α).'])
+R('<b>À retenir</b> : a(x − α)² + β → sommet (α ; β) ; a donne le sens de la parabole.'),

p1c:H('📚 Vocabulaire')+L([
 '<b>Suite</b> : une liste de nombres numérotés u₀, u₁, u₂… (u₀ se lit « u indice 0 »).',
 '<b>Arithmétique</b> : on ajoute toujours le même nombre r, la <b>raison</b>. Ex. : 3 ; 7 ; 11 ; 15 (r = 4).'])
+H('🛠️ Méthodes')
+M('Trouver la raison',['Faire la différence de deux termes consécutifs : 7 − 3 = 4.','Vérifier sur le couple suivant : 11 − 7 = 4.'])
+M('Calculer un terme lointain',['Depuis u₀ : u(n) = u(0) + n × r. Ex. : u₀ = 3, r = 4 → u(10) = 3 + 40 = 43.','Depuis u₁ : u(n) = u(1) + (n − 1) × r (un pas de moins).'])
+M('Somme de termes',['Somme = nombre de termes × (premier + dernier) ÷ 2.','Ex. : 1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5 050.'])
+H('⚠️ Pièges')+L(['Partir de u₁ et non de u₀ : il y a n − 1 pas, pas n.','Raison négative → la suite décroît.'])
+R('<b>À retenir</b> : arithmétique = « + r » à chaque pas ; u(n) = u(0) + n r.'),

p1d:H('📚 Vocabulaire')+L([
 '<b>Géométrique</b> : on multiplie toujours par le même nombre q, la <b>raison</b>. Ex. : 2 ; 6 ; 18 ; 54 (q = 3).',
 'Une hausse de t % chaque année donne une suite géométrique de raison 1 + t/100.'])
+H('🛠️ Méthodes')
+M('Trouver la raison',['Diviser un terme par le précédent : 6 ÷ 2 = 3.','Vérifier : 18 ÷ 6 = 3.'])
+M('Calculer un terme',['u(n) = u(0) × qⁿ.','Ex. : u₀ = 5, q = 2 → u(3) = 5 × 8 = 40.'])
+M('Placement à t %',['Coefficient : 1 + t/100 (10 % → 1,1).','Chaque année on multiplie : 100 € à 10 % → 110 € → 121 €.'])
+H('⚠️ Pièges')+L(['La raison est 1,1 et non 10 ni 0,1 pour + 10 %.','2 ; 4 ; 6 n\'est pas géométrique : 4 ÷ 2 = 2 mais 6 ÷ 4 = 1,5.'])
+R('<b>À retenir</b> : géométrique = « × q » à chaque pas ; u(n) = u(0) × qⁿ.'),

p1e:H('📚 Vocabulaire')+L([
 '<b>Tangente</b> : la droite qui « frôle » la courbe en un point, en suivant sa direction.',
 '<b>Nombre dérivé f\'(a)</b> : la pente de cette tangente au point d\'abscisse a.',
 '<b>Pente</b> : de combien on monte quand on avance de 1 vers la droite.'])
+H('🛠️ Méthodes')
+M('Lire f\'(a) sur une tangente',['La tangente s\'écrit y = mx + p.','f\'(a) = m, le nombre devant x.'])
+M('Équation de la tangente en a',['y = f\'(a)(x − a) + f(a).','Ex. : f(1) = 3, f\'(1) = 2 → y = 2(x − 1) + 3 = 2x + 1.'])
+M('Calculer f\'(a) avec le taux de variation',['Calculer [f(a + h) − f(a)] ÷ h.','Faire tendre h vers 0. Ex. : f(x) = x², a = 3 : (6h + h²) ÷ h = 6 + h → f\'(3) = 6.'])
+H('⚠️ Pièges')+L(['f(a) est la hauteur du point ; f\'(a) est la pente. Ne pas confondre.','Tangente horizontale ⟺ f\'(a) = 0.'])
+R('<b>À retenir</b> : f\'(a) > 0 → la courbe monte en a ; f\'(a) < 0 → elle descend.'),

p1f:H('📚 Vocabulaire')+L(['<b>Fonction dérivée f\'</b> : la fonction qui donne la pente de la tangente en chaque point.'])
+H('🛠️ Tableau des dérivées')+L(['constante k → 0','x → 1 ; xⁿ → n xⁿ⁻¹ (ex. : x⁴ → 4x³)','1/x → −1/x² ; √x → 1/(2√x)','eˣ → eˣ'])
+H('🛠️ Méthodes')
+M('Dériver une somme',['On dérive chaque terme séparément, on garde les coefficients.','Ex. : 3x² + 5x − 7 → 6x + 5 − 0 = 6x + 5.'])
+M('Dériver un produit u × v',['(uv)\' = u\'v + uv\'.','Ex. : x eˣ : u = x, v = eˣ → 1 × eˣ + x × eˣ = (x + 1)eˣ.'])
+H('⚠️ Pièges')+L(['La dérivée d\'un nombre seul est 0.','(xⁿ)\' : l\'exposant baisse de 1, il ne reste pas le même.','eˣ ne suit pas la règle de xⁿ : sa dérivée est eˣ.'])
+R('<b>À retenir</b> : on descend l\'exposant et on lui enlève 1 ; on dérive terme à terme.'),

p1g:H('📚 Vocabulaire')+L(['<b>Croissante</b> : la courbe monte quand on va vers la droite. <b>Décroissante</b> : elle descend.','<b>Extremum</b> : un maximum (sommet) ou un minimum (creux).'])
+H('🛠️ Méthode : étudier les variations')
+M('En 4 étapes',['Calculer f\'(x).','Trouver où f\'(x) = 0.','Étudier le signe de f\' de part et d\'autre.','f\' > 0 → f croît ; f\' < 0 → f décroît. Si f\' passe de − à +, c\'est un minimum ; de + à −, un maximum.'])
+M('Exemple',['f(x) = x² − 4x → f\'(x) = 2x − 4.','2x − 4 = 0 pour x = 2.','f\' < 0 avant 2, > 0 après → minimum en 2 : f(2) = 4 − 8 = −4.'])
+H('⚠️ Pièges')+L(['Le signe de f\' donne le sens de variation de f, pas le signe de f.','f\'(a) = 0 ne suffit pas : il faut que f\' change de signe (contre-exemple : x³ en 0).'])
+R('<b>À retenir</b> : signe de f\' → sens de f ; changement de signe de f\' → extremum.'),

p1h:H('📚 Vocabulaire')+L(['<b>e</b> ≈ 2,718 : un nombre spécial, comme π.','<b>Exponentielle</b> x ↦ eˣ : la seule fonction égale à sa dérivée, avec e⁰ = 1.'])
+H('🛠️ Règles de calcul (comme les puissances)')+L(['eᵃ × eᵇ = eᵃ⁺ᵇ (ex. : e² × e³ = e⁵)','eᵃ ÷ eᵇ = eᵃ⁻ᵇ','e⁻ᵃ = 1 ÷ eᵃ ; e⁰ = 1','eˣ > 0 toujours ; la fonction est croissante'])
+H('🛠️ Méthodes')
+M('Résoudre eᴬ = eᴮ',['Mêmes puissances de e ⟹ mêmes exposants : A = B.','Ex. : e²ˣ⁻¹ = e⁵ → 2x − 1 = 5 → x = 3.'])
+M('Résoudre eᴬ < eᴮ',['La fonction est croissante : A < B.'])
+H('⚠️ Pièges')+L(['e² × e³ = e⁵, pas e⁶.','e⁻² est positif (= 1/e²), pas négatif.'])
+R('<b>À retenir</b> : on calcule avec les exposants ; eˣ est toujours positive et croissante.'),

p1i:H('📚 Vocabulaire')+L(['<b>Cercle trigonométrique</b> : cercle de centre O et de rayon 1.','<b>Radian</b> : unité d\'angle ; π rad = 180°.','<b>cos x</b> = abscisse du point du cercle ; <b>sin x</b> = son ordonnée.'])
+H('🛠️ Valeurs à connaître')+L(['0 → cos 1, sin 0','π/6 (30°) → cos √3/2, sin 1/2','π/4 (45°) → cos √2/2, sin √2/2','π/3 (60°) → cos 1/2, sin √3/2','π/2 (90°) → cos 0, sin 1 ; π (180°) → cos −1, sin 0'])
+H('🛠️ Méthodes')
+M('Degrés → radians',['Multiplier par π/180.','Ex. : 60° = 60/180 × π = π/3.'])
+M('Résoudre sin x = 1/2 sur [0 ; π]',['Deux points du cercle ont une ordonnée 1/2.','x = π/6 et x = π − π/6 = 5π/6.'])
+H('⚠️ Pièges')+L(['cos(π/3) = 1/2 mais cos(π/6) = √3/2 : ne pas inverser.','cos(−x) = cos x mais sin(−x) = −sin x.'])
+R('<b>À retenir</b> : cos = abscisse, sin = ordonnée ; cos² + sin² = 1.'),

p1j:H('📚 Vocabulaire')+L(['<b>Produit scalaire</b> u→·v→ : un nombre (pas un vecteur) calculé à partir de deux vecteurs.','<b>Orthogonaux</b> : qui forment un angle droit.','<b>Norme</b> ‖u‖ : la longueur du vecteur.'])
+H('🛠️ Méthodes')
+M('Avec les coordonnées',['u→(x ; y), v→(x\' ; y\') : u→·v→ = x × x\' + y × y\'.','Ex. : (2 ; 3)·(4 ; −1) = 8 − 3 = 5.'])
+M('Avec les longueurs et l\'angle',['u→·v→ = ‖u‖ × ‖v‖ × cos(angle).','Ex. : 3 × 4 × cos 60° = 12 × 1/2 = 6.'])
+M('Tester un angle droit',['Calculer le produit scalaire.','= 0 ⟺ angle droit.'])
+H('⚠️ Pièges')+L(['Le résultat est un nombre, pas des coordonnées.','Produit scalaire négatif → angle obtus (plus de 90°).'])
+R('<b>À retenir</b> : xx\' + yy\' ; 0 ⟺ angle droit.'),

p1k:H('📚 Vocabulaire')+L(['<b>P_A(B)</b> : probabilité de B <b>sachant que</b> A est réalisé.','<b>Arbre pondéré</b> : chaque branche porte une probabilité.','<b>Indépendants</b> : savoir A ne change rien pour B.'])
+H('🛠️ Méthodes')
+M('Lire un arbre',['Les branches qui partent d\'un même point totalisent 1.','Probabilité d\'un chemin = produit des branches. Ex. : P(A ∩ B) = P(A) × P_A(B).'])
+M('Probabilité totale',['Additionner tous les chemins qui mènent à B.','Ex. : P(B) = 0,4 × 0,5 + 0,6 × 0,2 = 0,2 + 0,12 = 0,32.'])
+M('Calculer P_A(B)',['P_A(B) = P(A ∩ B) ÷ P(A).','Ex. : 0,1 ÷ 0,4 = 0,25.'])
+H('⚠️ Pièges')+L(['P_A(B) n\'est pas P_B(A).','Ne pas oublier un des chemins vers B.'])
+R('<b>À retenir</b> : on multiplie le long d\'un chemin, on additionne les chemins.'),

p1l:H('📚 Vocabulaire')+L(['<b>Variable aléatoire X</b> : un nombre qui dépend du hasard (un gain, un résultat de dé…).','<b>Loi de X</b> : la liste des valeurs possibles avec leurs probabilités (total 1).','<b>Espérance E(X)</b> : la moyenne de X sur un très grand nombre d\'essais.'])
+H('🛠️ Méthodes')
+M('Calculer E(X)',['Multiplier chaque valeur par sa probabilité.','Additionner.','Ex. : gagner 10 € avec p = 0,2, sinon 0 € → E = 10 × 0,2 + 0 × 0,8 = 2 €.'])
+M('Compléter une loi',['La probabilité manquante = 1 − la somme des autres.'])
+M('Transformer X',['E(aX + b) = a × E(X) + b. Ex. : E(X) = 2 → E(3X + 1) = 7.'])
+H('⚠️ Pièges')+L(['Une perte compte en négatif dans le calcul.','Jeu équitable ⟺ E(X) = 0 (pas « une chance sur deux »).'])
+R('<b>À retenir</b> : E(X) = somme des valeur × probabilité ; c\'est le gain moyen.'),
};
const css=`.fi-h{font-weight:900;margin:16px 0 6px;font-size:1.02em}.fi-l{margin:0 0 4px 1.1em;padding:0}.fi-l li{margin:4px 0}.fi-m{background:#f5f3ff;border-radius:12px;padding:8px 12px;margin:8px 0}.fi-m ol{margin:4px 0 0 1.2em;padding:0}.fi-m li{margin:3px 0}.fi-r{background:#fef3c7;border-radius:12px;padding:8px 12px;margin:14px 0 4px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
Object.keys(F).forEach(id=>{try{const n=NOT(id)&&NOT(id).n;if(n&&!n._fiche){n.rule=(n.rule||'')+`<div class="fiche">${F[id]}</div>`;n._fiche=1;}}catch(e){}});
window.FICHES=F;
})();
