/* Explications pas à pas des curiosités du fil (une idée par étape, puis une question de vérification). */
window.FILSTEPS={
"Le paradoxe des anniversaires": [
[
"<b>On calcule le contraire.</b> Il est plus simple de chercher la probabilité qu’<b>aucune</b> des 23 personnes ne partage son anniversaire avec une autre. On fera « 1 moins ce résultat » à la fin.",
"<b>Personne par personne.</b> La 2ᵉ personne doit éviter le jour de la 1ʳᵉ : 364 chances sur 365. La 3ᵉ doit éviter 2 jours : 363/365. … La 23ᵉ doit éviter 22 jours : 343/365.",
"<b>On multiplie.</b> Toutes ces conditions doivent être vraies à la fois : 364/365 × 363/365 × … × 343/365 ≈ 0,493. C’est la probabilité que tous les anniversaires soient différents.",
"<b>Conclusion.</b> Probabilité d’au moins un anniversaire commun : 1 − 0,493 ≈ 0,507, plus d’une chance sur deux. L’intuition se trompe car on pense « moi contre 364 jours », alors que 23 personnes forment 23 × 22 ÷ 2 = 253 paires."
],
[
"À vérifier : avec seulement 2 personnes, quelle est la probabilité qu’elles aient le même anniversaire ?",
"1/365",
[
"2/365",
"1/2",
"1/730"
],
"La 1ʳᵉ a un jour quelconque ; la 2ᵉ doit tomber sur ce jour-là : 1 chance sur 365."
]
],
"Plier une feuille 42 fois": [
[
"<b>Chaque pli double l’épaisseur.</b> Après n plis : 0,1 mm × 2ⁿ. C’est une suite géométrique de raison 2.",
"<b>Estimer 2⁴².</b> 2¹⁰ = 1 024 ≈ 10³. Donc 2⁴⁰ = (2¹⁰)⁴ ≈ 10¹², et 2⁴² = 4 × 2⁴⁰ ≈ 4,4 × 10¹².",
"<b>Convertir.</b> 0,1 mm × 4,4 × 10¹² = 4,4 × 10¹¹ mm. Un kilomètre fait 10⁶ mm : cela donne 4,4 × 10⁵ km, soit environ 440 000 km.",
"<b>Comparer.</b> La Lune est à environ 384 000 km : avec 42 plis, on la dépasse. Avec 41 plis, on n’aurait que 220 000 km : chaque pli double tout."
],
[
"À vérifier : combien de plis supplémentaires faut-il pour doubler l’épaisseur obtenue ?",
"1",
[
"2",
"42",
"10"
],
"Un seul pli suffit : chaque pli multiplie l’épaisseur par 2."
]
],
"0,999… = 1": [
[
"<b>On donne un nom au nombre.</b> Pose x = 0,999… (une infinité de 9).",
"<b>On décale la virgule.</b> 10x = 9,999… Il y a toujours une infinité de 9 après la virgule.",
"<b>On soustrait.</b> 10x − x = 9,999… − 0,999… = 9. Donc 9x = 9, et x = 1.",
"<b>Une autre façon de le voir.</b> 1/3 = 0,333…, et 3 × 1/3 = 1, tandis que 3 × 0,333… = 0,999… Ce sont deux écritures du même nombre, comme 1/2 et 2/4."
],
[
"À vérifier : avec la même méthode, combien vaut 0,111… ?",
"1/9",
[
"1/10",
"1/11",
"0,1"
],
"x = 0,111… ; 10x = 1,111… ; 10x − x = 1, donc 9x = 1 et x = 1/9."
]
],
"Les nombres premiers ne s'arrêtent jamais": [
[
"<b>Raisonnement par l’absurde.</b> Suppose qu’il n’y ait qu’un nombre fini de nombres premiers : p₁, p₂, …, pₙ.",
"<b>On fabrique un nombre.</b> N = p₁ × p₂ × … × pₙ + 1.",
"<b>On le divise.</b> Le produit est divisible par chaque pᵢ, donc N divisé par n’importe quel pᵢ laisse un reste de 1 : aucun pᵢ ne divise N.",
"<b>La contradiction.</b> Tout nombre plus grand que 1 a au moins un diviseur premier. Celui de N n’est pas dans la liste, qui était censée être complète. Il y a donc une infinité de nombres premiers."
],
[
"À vérifier : avec les premiers 2, 3 et 5, combien vaut N = 2 × 3 × 5 + 1 ?",
"31",
[
"30",
"11",
"16"
],
"2 × 3 × 5 = 30, donc N = 31 : il n’est divisible ni par 2, ni par 3, ni par 5 (et il est lui-même premier)."
]
],
"Le nombre d'or caché dans Fibonacci": [
[
"<b>La règle.</b> Chaque terme est la somme des deux précédents : uₙ₊₂ = uₙ₊₁ + uₙ.",
"<b>On divise par uₙ₊₁.</b> uₙ₊₂ / uₙ₊₁ = 1 + uₙ / uₙ₊₁. Si le rapport de deux termes voisins se stabilise vers un nombre φ, cette égalité devient φ = 1 + 1/φ.",
"<b>On obtient une équation.</b> En multipliant par φ : φ² = φ + 1, soit φ² − φ − 1 = 0.",
"<b>On la résout.</b> Discriminant Δ = 1 + 4 = 5. La solution positive est φ = (1 + √5)/2 ≈ 1,618 : le nombre d’or."
],
[
"À vérifier : d’après l’équation trouvée, combien vaut φ² ?",
"φ + 1 ≈ 2,618",
[
"2φ ≈ 3,236",
"φ − 1 ≈ 0,618",
"1/φ ≈ 0,618"
],
"L’équation dit exactement φ² = φ + 1, donc environ 2,618."
]
],
"Le problème de Monty Hall": [
[
"<b>Au départ.</b> Ta porte a 1 chance sur 3 de cacher la voiture. Les deux autres portes, ensemble, ont 2 chances sur 3.",
"<b>Ce que fait l’animateur.</b> Il sait où est la voiture, et il ouvre toujours une porte perdante parmi les deux autres. Cela ne change rien pour ta porte : elle reste à 1/3.",
"<b>Où vont les 2/3 ?</b> Les 2 chances sur 3 des deux autres portes se reportent sur la seule qui reste fermée.",
"<b>On vérifie avec tous les cas.</b> Tu choisis la porte 1. Si la voiture est en 1, rester gagne. Si elle est en 2 ou en 3, l’animateur ouvre l’autre, et changer gagne. Rester gagne 1 fois sur 3, changer 2 fois sur 3."
],
[
"À vérifier : avec 100 portes, tu en choisis une, l’animateur ouvre 98 portes perdantes. Si tu changes, quelle est ta probabilité de gagner ?",
"99/100",
[
"1/2",
"1/100",
"98/100"
],
"Ta porte garde 1/100. Les 99/100 des autres se concentrent sur la seule porte restante."
]
],
"Les grains de riz de l'échiquier": [
[
"<b>Le total à calculer.</b> La case n porte 2ⁿ⁻¹ grains. Total : S = 1 + 2 + 4 + … + 2⁶³.",
"<b>L’astuce.</b> 2S = 2 + 4 + … + 2⁶³ + 2⁶⁴. Presque tous les termes sont les mêmes que dans S.",
"<b>On soustrait.</b> 2S − S = 2⁶⁴ − 1 : tout le reste s’annule. Donc S = 2⁶⁴ − 1.",
"<b>L’ordre de grandeur.</b> 2⁶⁴ = 2⁴ × (2¹⁰)⁶ ≈ 16 × 10¹⁸, plus précisément 1,8 × 10¹⁹ : environ 18 milliards de milliards de grains."
],
[
"À vérifier : avec la même astuce, combien vaut 1 + 2 + 4 + 8 + 16 ?",
"31",
[
"32",
"30",
"63"
],
"C’est 2⁵ − 1 = 32 − 1 = 31."
]
],
"L'hôtel infini": [
[
"<b>Ce que veut dire « autant ».</b> Deux ensembles ont autant d’éléments si on peut associer chaque élément de l’un à un seul élément de l’autre, sans en oublier (une bijection).",
"<b>L’association.</b> On associe chaque entier n au nombre pair 2n : 1↔2, 2↔4, 3↔6, … Chaque entier a son pair, et chaque pair vient d’un seul entier.",
"<b>La surprise.</b> Il y a donc autant de nombres pairs que d’entiers, alors que les pairs ne sont qu’une partie des entiers. C’est une propriété des ensembles infinis.",
"<b>Mais pas tous les infinis.</b> Cantor a montré qu’aucune association de ce genre n’est possible entre les entiers et les nombres réels : il y a strictement plus de réels."
],
[
"À vérifier : quelle association montre qu’il y a autant d’entiers que de multiples de 3 ?",
"n ↦ 3n",
[
"n ↦ n + 3",
"n ↦ n/3",
"n ↦ n²"
],
"1↔3, 2↔6, 3↔9 : chaque entier correspond à un seul multiple de 3, et inversement."
]
],
"Un triangle à trois angles droits": [
[
"<b>Les « droites » d’une sphère.</b> Sur une sphère, le plus court chemin suit un grand cercle, comme l’équateur ou un méridien. Ce sont les côtés du triangle.",
"<b>Premier angle.</b> On part du pôle Nord et on descend un méridien jusqu’à l’équateur. Un méridien coupe l’équateur à angle droit.",
"<b>Les deux autres.</b> On longe l’équateur d’un quart de tour, puis on remonte un autre méridien : nouvel angle droit à l’équateur. Au pôle, deux méridiens écartés d’un quart de tour font aussi 90°.",
"<b>Conclusion.</b> Somme : 3 × 90° = 270°. Sur une sphère, la somme des angles d’un triangle dépasse toujours 180°, d’autant plus que le triangle est grand."
],
[
"À vérifier : pour un tout petit triangle dessiné sur une sphère géante (un jardin sur la Terre), la somme de ses angles est proche de…",
"180°",
[
"270°",
"360°",
"90°"
],
"À petite échelle, la sphère paraît plate : on retrouve presque la géométrie du plan."
]
],
"Achille et la tortue": [
[
"<b>La somme.</b> S = 1/2 + 1/4 + 1/8 + 1/16 + …",
"<b>Ce qu’il manque.</b> Après 1 terme, il manque 1/2 pour arriver à 1. Après 2 termes (3/4), il manque 1/4. Après 3 termes (7/8), il manque 1/8. Après n termes, il manque 1/2ⁿ.",
"<b>À l’infini.</b> 1/2ⁿ devient aussi petit qu’on veut quand n grandit. Les sommes se rapprochent de 1 autant qu’on veut : la somme infinie vaut 1.",
"<b>La formule générale.</b> Pour une série géométrique de raison q entre −1 et 1 : somme = premier terme ÷ (1 − q). Ici : (1/2) ÷ (1 − 1/2) = 1."
],
[
"À vérifier : combien vaut 1/3 + 1/9 + 1/27 + … ?",
"1/2",
[
"1",
"1/3",
"2/3"
],
"Premier terme 1/3, raison 1/3 : (1/3) ÷ (1 − 1/3) = (1/3) ÷ (2/3) = 1/2."
]
],
"La règle de 72": [
[
"<b>Le placement.</b> À t % par an, le capital est multiplié par (1 + t/100) chaque année. Il double après n années si (1 + t/100)ⁿ = 2.",
"<b>On prend le logarithme.</b> n × ln(1 + t/100) = ln 2 ≈ 0,693.",
"<b>Une approximation.</b> Pour un petit nombre x, ln(1 + x) ≈ x. Donc n ≈ 0,693 ÷ (t/100) = 69,3 ÷ t.",
"<b>Pourquoi 72 ?</b> 72 est proche de 69,3, se divise facilement (par 2, 3, 4, 6, 8, 9, 12), et compense l’approximation pour des taux de 5 à 10 %. À 6 % : 72 ÷ 6 = 12 ans (calcul exact : 11,9 ans)."
],
[
"À vérifier : à 8 % par an, en combien d’années environ un placement double-t-il ?",
"9 ans",
[
"8 ans",
"12 ans",
"6 ans"
],
"72 ÷ 8 = 9 ans (calcul exact : environ 9,0 ans)."
]
],
"La diagonale du carré": [
[
"<b>Pythagore.</b> La diagonale d d’un carré de côté 1 vérifie d² = 1² + 1² = 2, donc d = √2.",
"<b>Par l’absurde.</b> Suppose √2 = p/q, une fraction simplifiée au maximum. Alors p² = 2q² : p² est pair, donc p est pair. On écrit p = 2k.",
"<b>On remplace.</b> (2k)² = 2q², soit 4k² = 2q², donc q² = 2k² : q² est pair, donc q est pair aussi.",
"<b>La contradiction.</b> p et q seraient tous les deux pairs : la fraction n’était pas simplifiée au maximum. Donc √2 ne peut pas s’écrire comme une fraction."
],
[
"À vérifier : combien mesure la diagonale d’un carré de côté 3 ?",
"3√2 ≈ 4,24",
[
"√3 ≈ 1,73",
"6",
"9"
],
"d² = 3² + 3² = 18, donc d = √18 = 3√2."
]
],
"Gagner au Loto": [
[
"<b>Choisir 5 numéros parmi 49.</b> L’ordre ne compte pas : c’est le nombre de combinaisons C(49, 5) = (49 × 48 × 47 × 46 × 45) ÷ (5 × 4 × 3 × 2 × 1).",
"<b>Le calcul.</b> 49 × 48 × 47 × 46 × 45 = 228 826 080, et 5 × 4 × 3 × 2 × 1 = 120. Donc C(49, 5) = 1 906 884 grilles.",
"<b>Le numéro chance.</b> Il est choisi parmi 10 : on multiplie par 10, soit 19 068 840 grilles possibles.",
"<b>La probabilité.</b> Une seule grille gagne : 1 chance sur 19 068 840, environ 0,000005 %."
],
[
"À vérifier : de combien de façons peut-on choisir 2 numéros parmi 5 ?",
"10",
[
"20",
"25",
"5"
],
"(5 × 4) ÷ (2 × 1) = 10. On divise par 2 car l’ordre ne compte pas."
]
],
"Mélanger un jeu de cartes": [
[
"<b>Compter les ordres.</b> Pour la 1ʳᵉ place : 52 cartes possibles. Pour la 2ᵉ : 51. Pour la 3ᵉ : 50… Total : 52 × 51 × … × 1 = 52! (« factorielle 52 »).",
"<b>Sa taille.</b> 52! ≈ 8 × 10⁶⁷, un nombre à 68 chiffres.",
"<b>Une comparaison.</b> Si 8 milliards de personnes mélangeaient un jeu chaque seconde depuis le Big Bang (environ 4 × 10¹⁷ secondes), cela ferait environ 3 × 10²⁷ mélanges : rien du tout à côté de 10⁶⁷.",
"<b>Conclusion.</b> Un mélange bien fait donne, presque à coup sûr, un ordre qui n’est jamais apparu dans toute l’histoire."
],
[
"À vérifier : de combien de façons peut-on ordonner 3 cartes ?",
"6",
[
"3",
"9",
"27"
],
"3 × 2 × 1 = 6."
]
],
"Les sept ponts de Königsberg": [
[
"<b>On simplifie le dessin.</b> Chaque quartier devient un point, chaque pont un trait qui relie deux points. C’est un graphe.",
"<b>Ce qui se passe à chaque passage.</b> Quand on traverse un quartier, on y entre par un pont et on en ressort par un autre : les ponts s’y utilisent par paires.",
"<b>La règle.</b> Un quartier qui n’est ni le départ ni l’arrivée doit donc avoir un nombre pair de ponts. Il peut y avoir au plus deux quartiers avec un nombre impair : le départ et l’arrivée.",
"<b>À Königsberg.</b> Les 4 quartiers avaient 5, 3, 3 et 3 ponts : quatre quartiers impairs. La promenade est impossible."
],
[
"À vérifier : dans une promenade qui passe une seule fois par chaque pont, un quartier relié par 3 ponts doit être…",
"le départ ou l’arrivée",
[
"un quartier de passage",
"impossible à visiter",
"visité deux fois"
],
"3 est impair : on ne peut pas y entrer et en sortir à chaque fois, il faut y commencer ou y finir."
]
],
"Les années bissextiles": [
[
"<b>Le problème.</b> La Terre fait le tour du Soleil en environ 365,2422 jours. Un calendrier de 365 jours prend donc 0,2422 jour de retard par an.",
"<b>Première correction.</b> Un jour de plus tous les 4 ans donne en moyenne 365,25 jours : c’est un peu trop, de 0,0078 jour par an.",
"<b>Deuxième correction.</b> On retire 3 années bissextiles sur 400 ans : les siècles non divisibles par 400. Moyenne : 365 + 97/400 = 365,2425 jours.",
"<b>Le résultat.</b> Il reste un écart de 0,0003 jour par an, soit 1 jour en environ 3 000 ans."
],
[
"À vérifier : l’année 2100 sera-t-elle bissextile ?",
"Non",
[
"Oui",
"Seulement en février",
"On ne sait pas encore"
],
"2100 est un siècle, et 2100 n’est pas divisible par 400 : ce ne sera pas une année bissextile."
]
],
"Thalès et la pyramide": [
[
"<b>Au même instant.</b> Les rayons du Soleil ont la même inclinaison partout. Le bâton et son ombre, comme la pyramide et son ombre, forment deux triangles rectangles avec les mêmes angles.",
"<b>Triangles semblables.</b> Deux triangles qui ont les mêmes angles ont des côtés proportionnels : hauteur ÷ ombre est le même rapport pour le bâton et pour la pyramide.",
"<b>Le moment choisi.</b> Quand l’ombre du bâton est égale à sa hauteur, le rapport vaut 1 : la hauteur de la pyramide est égale à son ombre (mesurée depuis le centre de la base).",
"<b>À tout autre moment.</b> On fait un produit en croix : hauteur de la pyramide = hauteur du bâton × ombre de la pyramide ÷ ombre du bâton."
],
[
"À vérifier : un bâton de 2 m a une ombre de 3 m. Au même moment, l’ombre de la pyramide mesure 210 m. Quelle est sa hauteur ?",
"140 m",
[
"315 m",
"105 m",
"210 m"
],
"Hauteur = 2 × 210 ÷ 3 = 140 m."
]
],
"Un périmètre infini dans une aire finie": [
[
"<b>La construction.</b> À chaque étape, chaque segment est remplacé par 4 segments 3 fois plus courts : le périmètre est multiplié par 4/3.",
"<b>Le périmètre.</b> Après n étapes : P₀ × (4/3)ⁿ. Comme 4/3 > 1, cette suite géométrique tend vers l’infini.",
"<b>L’aire.</b> À chaque étape, on ajoute de petits triangles. Leur surface totale diminue d’une étape à l’autre selon une suite géométrique de raison 4/9, plus petite que 1 : la somme de ces ajouts est finie.",
"<b>Le résultat.</b> L’aire finale vaut exactement 8/5 de celle du triangle de départ, alors que le contour est infiniment long."
],
[
"À vérifier : par combien le périmètre est-il multiplié à chaque étape ?",
"4/3",
[
"4",
"3",
"3/4"
],
"Chaque segment devient 4 segments de longueur 1/3 : 4 × 1/3 = 4/3."
]
]
};
