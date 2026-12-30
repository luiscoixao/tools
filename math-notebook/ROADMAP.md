# Math Notebook — feuille de route de l'optimisation quotidienne

La tâche quotidienne prend le premier point non coché, le réalise entièrement, le coche ici (avec la date) et ajoute une ligne au journal en bas.

## Principes (demandés par Luis)
- Ce n'est pas à Luis de débugger : tout est testé avant d'être envoyé, avec le vrai rendu des formules (KaTeX) et des captures relues une par une.
- Faisable de tête sur téléphone, ludique mais exigeant, jamais répétitif, schémas partout où c'est possible.
- Énoncés en phrases claires ; corrections expliquées pas à pas, adaptées aux nombres de l'exercice, sans bla-bla ni XP.
- Explications rigoureuses mais progressives : une idée par étape, du concret vers l'abstrait, question de vérification à la fin.
- Inspirations : Brilliant (manipuler avant de lire la règle), Duolingo (séances courtes, fin de séance gratifiante, série), SmartyMe (leçon qui raconte : situation → notion → à retenir).
- Seules des informations vérifiées (dates, faits historiques, chiffres).

## À faire (dans l'ordre)
- [x] Leçon à manipuler : la parabole (curseurs a, b, c ; on voit sommet, ouverture, racines bouger) puis 3 questions — fait le 2026-12-27 (js/lecons.js, bouton « 🎛️ Leçons à manipuler » de l'accueil ; les leçons suivantes s'ajoutent dans le tableau LECONS du même fichier)
- [x] Leçon à manipuler : dérivée et tangente (point à déplacer sur la courbe, pente affichée en direct) — fait le 2026-12-28 (js/lecons.js, id 'deriv')
- [x] Leçon à manipuler : loi des grands nombres (lancer 10, 100, 1 000 pièces ; fréquence qui se stabilise) — fait le 2026-12-29 (js/lecons.js, id 'lgn' ; montage mThrow réutilisable pour les leçons à boutons)
- [x] Leçon à manipuler : aire sous la courbe (rectangles de plus en plus fins → intégrale) — fait le 2026-12-30 (js/lecons.js, id 'aire' ; dessin aireFig réutilisable : zone verte/rouge, rectangles)
- [x] Leçon à manipuler : cercle trigonométrique (angle à faire tourner, cos et sin qui bougent) — fait le 2026-12-27 à la demande de Luis (js/lecons.js, id 'trig')
- [x] Leçon à manipuler : suite géométrique et exponentielle (curseur de raison, croissance / décroissance) — fait le 2026-12-30 à la demande de Luis (js/lecons.js, id 'geom' ; dessin en barres geomFig)
- [x] Leçon à manipuler : loi binomiale (curseurs n et p, histogramme en direct) — fait le 2026-12-30 à la demande de Luis (js/lecons.js, id 'binom' ; dessins binFig et cheminsFig)
- [ ] Leçon à manipuler : nombres complexes (point dans le plan, module et argument)
- [ ] Séance express de 3 minutes + écran de fin animé (série du jour, objectif atteint), accessible depuis l'accueil
- [ ] Accueil simplifié : deux grands boutons (« Ma séance du jour », « Le fil »), le reste dans un menu
- [ ] Fil : schémas étape par étape pour Monty Hall, Königsberg, Thalès, Achille, flocon de Koch, triangle sur la sphère
- [ ] Fil : +10 curiosités expliquées pas à pas (avec schéma et question de vérification)
- [ ] Fil : +12 énigmes et +10 cartes d'histoire des maths (faits vérifiés)
- [ ] Fil : 6 nouveaux générateurs de figures (Thalès réciproque, trigonométrie dans le triangle rectangle, vecteurs, symétries, agrandissement/aires, cône/cylindre)
- [ ] Relecture complète Terminale : chaque exercice (énoncé, réponses, correction, schéma), un chapitre par passage si nécessaire
- [ ] Relecture complète Première
- [ ] Relecture complète Seconde
- [ ] Relecture complète Licence 1
- [ ] Leçons de Terminale à 16 exercices chacune (avec schémas et pièges) pour les chapitres qui en ont moins
- [ ] Collège refait avec des contextes adultes (en dernier)

## Journal
- 2026-12-26 : feuille de route créée.
- 2026-12-27 : leçon à manipuler « La parabole » (4 étapes à curseurs c, a, b puis les trois, carte À retenir, 3 questions tirées au hasard avec correction et dessin) ; contrôle qualité : titres d'étapes plus en majuscules (x restait X), bouton Continuer toujours visible dans les longues corrections, équation cartésienne sans « + 0 » ni « 1x », « 3 + i » au lieu de « 3 + 1i », matrices et coefficients binomiaux en vraie notation, produit d'exponentielles complexes lisible, DL (1 + x)^0,5 corrigé, règle du dôme reformulée.
- 2026-12-27 : (session avec Luis) repères et maths du quotidien dans le fil (40 cartes), mode « Speed calcul » (décompte, 60 s, niveaux, record), racine carrée du fil réparée.
- 2026-12-27 : (session avec Luis) leçon à manipuler « Le cercle trigonométrique » (4 étapes + règle + 3 questions : valeurs remarquables, radians → degrés, angles associés).
- 2026-12-27 : (session avec Luis) « Le fil » renommé « Fil continu » ; +10 curiosités pas à pas, +15 énigmes, +12 histoire, +14 repères ; 4 générateurs (suite logique, probabilité express, pourcentages du quotidien, estimation éclair).
- 2026-12-28 : leçon à manipuler « Dérivée et tangente » (pente d'une droite, sécante qui devient tangente, point qui glisse sur x², signe de la dérivée sur x³ − 3x, carte À retenir, 3 questions : lire la pente sur le dessin, calculer f'(a), monte ou descend) ; contrôle qualité : corrections de cos/sin des angles remarquables (1re et Tle) qui donnent maintenant l'angle et la valeur, « 1√2 » supprimé (s2n4), argument de 1, i, −1, −i avec une vraie conclusion (L1), le « ? » ou la parenthèse ne partent plus seuls à la ligne après une formule (exercices et fil).
- 2026-12-28 : (session avec Luis) calcul mental : corrections fondées sur les procédures enseignées (décomposer, compenser, conserver l'écart, compléter, distributivité, ×5, ×25, ×9, ×11, pourcentages par 10 %) — js/calcmeth.js, utilisé par le calcul éclair et Speed calcul.
- 2026-12-29 : leçon à manipuler « La loi des grands nombres » (séries de 10 pièces qui fluctuent, courbe de la fréquence jusqu'à 2 000 lancers et plus, histogramme d'un dé sur 3 000 lancers, fourchette 0,5 ± 1/√n avec curseur sur la taille d'échantillon, carte À retenir avec Bernoulli et Ars Conjectandi 1713, 3 questions : calculer une fréquence, prévoir un nombre de succès, fourchette ou pièce « sans mémoire ») ; contrôle qualité : le produit scalaire de Tle n'est plus présenté comme « coordonnées du vecteur », guillemets et ? / ! / : ne partent plus seuls à la ligne (espace insécable partout), « valeur décimale (arrondie) » de 1/4 corrigé (valeur exacte quand elle l'est).
- 29/12 : bouton « 💡 Coup de pouce » sur toutes les cartes du Fil (énigmes : méthode propre à chacune ; défis : même question résolue avec d'autres nombres ; sinon 50/50).
- 29/12 : coup de pouce en icône 💡 en haut à droite ; chaque carte du Fil tient dans l'écran (réduction automatique, réponses non choisies masquées après réponse) ; plus de défilement imbriqué.
- 30/12 : Fil — 72 générateurs d'exercices du programme 6e → Terminale (js/fil8.js, carte « 📘 niveau · thème ») ; coups de pouce = rappels de cours condensés uniquement (défis : L'essentiel du chapitre ; énigmes, vrai/faux, erreurs : règle propre à chaque carte ; plus de 50/50, pas de bouton sur histoire/repères).
- 30/12 : note /20 = ½ niveau (Elo chapitres + compétences) + ½ taux de réussite récent sur TOUS les exercices (séances, entraînement, difficultés, test, Fil, Speed) − 0,25 par difficulté en attente (max 4).
- 2026-12-30 : leçon à manipuler « L'aire sous la courbe » (rectangles sous x² de plus en plus fins, aire coincée entre rectangles du dessous et du dessus jusqu'à 8/3, raccourci F(b) − F(a) avec curseur sur b, partie sous l'axe comptée en négatif avec x − 1, carte À retenir avec le ∫ de Leibniz (1675), 3 questions : somme de rectangles, intégrale par primitive, vert − rouge) ; contrôle qualité : « e¹ » remplacé par « e » (exponentielle 1re), correction de e⁻ᵃ avec les nombres de l'exercice, explication fausse « √3/2 est cos(π/6), pas cos(π/3) » adaptée à chaque angle, plus de faux « erreur de calcul » sur cos/sin (vrais pièges ajoutés), grands nombres (1 000 000) qui ne se coupent plus en fin de ligne.
- 2026-12-30 : (session avec Luis, « reprends le tout ») relecture automatique étendue au collège (2 195 modèles d'exercices) et à toutes les fiches « Cours » (264) ; chaque correction se termine maintenant sur la réponse (conclusion ajoutée quand elle manquait) ; « nombre premier » : la correction parlait de 21, 33, 49 au lieu des nombres de l'exercice ; (√a)² et conjugué avec les nombres de l'exercice. Leçon à manipuler « Suite géométrique et exponentielle » (raison, départ u₀, q < 1, placement à 10 % qui double en 8 ans, À retenir, 3 questions : calculer uₙ, trouver la raison, augmente ou diminue avec un pourcentage).
- 2026-12-30 : (session avec Luis) deux boutons partout, juste sous l'énoncé : « 📖 Cours » (cours express : la partie utile de la fiche, avec « Un exemple résolu » et « Fiche complète » à un clic) et « 💡 Aide » (indice, puis méthode, puis Solution) ; dans le Fil, Cours = rappel condensé et Aide = méthode ou une réponse fausse barrée (histoire et repères : Aide seule) ; exercices ajustés pour tenir dans l'écran (dessins et pavé numérique réduits si besoin). Licence complétée : 4 chapitres de 10 exercices avec fiche de cours (u10 Arithmétique : PGCD et congruences, u11 Polynômes, u12 Intégration : IPP et changement de variable, u13 Équations différentielles linéaires) ; figure de ∫₀ᵃ k dx corrigée (k = 6 était coupé).
- 2026-12-30 : (session avec Luis) boutons Cours et Aide déplacés sous les réponses et rendus discrets (petits, gris sur les exercices, transparents dans le Fil) ; l'exercice tient toujours dans l'écran avec eux.
- 2026-12-30 : (session avec Luis, « regarde ce que tu peux encore améliorer ») leçon à manipuler « La loi binomiale » (chemins PPF…, curseur p, curseur n, « au moins un » avec des tickets, À retenir, 3 questions : espérance, P(X = k) en comptant les chemins, au moins un = 1 − aucun) ; accueil : la carte indique « ✅ Faite · encore une ? » une fois la séance finie ; le défi éclair du jour d'un débutant porte sur son niveau (et non plus sur la Licence) ; « Détail du programme » va jusqu'à la Licence 1.
- 2026-12-30 : (session avec Luis) Fil : les fractions a/b sont dessinées en vraies fractions partout (énoncé, réponses, correction, cours, aide) ; carte « 5e · Fractions » : correction pas à pas (même dénominateur, numérateurs, simplification, « 12 ou 18 marchent aussi »), barre en parts colorées, et la 2e fraction est toujours irréductible.
- 2026-12-30 : (session avec Luis) fractions a/b dessinées en vraies fractions dans TOUTE l'appli (exercices, corrections, aides, cours, leçons, Fil) : fracTxt() dans math() (engine.js), y compris les chaînes « 2/3 = 4/6 » et les décimaux « 0,9/0,9 » ; les petites formules ne se coupent plus en fin de ligne.
- 2026-12-30 : (session avec Luis, « exercices du fil toujours les mêmes ») anti-répétition mémorisée d'une séance à l'autre : un même modèle de carte jamais deux fois sur 60 cartes, un même thème (Pythagore, Thalès, fractions, pourcentages, probabilités, angles, aires…) au plus une fois sur 8 ; Pythagore et diagonale du rectangle : 11 à 14 triplets au lieu de 6 à 8.
