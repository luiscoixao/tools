/* =====================================================================
   COURS ÉCRIT POUR CHAQUE EXERCICE (demandé par Luis le 2027-01-02 : « c'est du charabia »)
   Le bouton « Cours » (exercices, Fil, « Je t'explique autrement ») montre d'abord ce cours-ci
   quand il existe ; sinon la partie de la fiche du chapitre (MAP dans js/c-focus.js).

   CEX[id][i] = { t: titre court, x: l'idée en mots simples (pourquoi / comment, une idée par phrase),
                  box: « À retenir » (lignes séparées par « · »), ex: un exemple chiffré résolu
                  AVEC D'AUTRES NOMBRES que ceux que l'exercice peut tirer, fig: dessin (facultatif) }
   i = numéro de l'exercice dans NOT(id).n.seq (0, 1, 2…). Écrire pour ce que la question demande, rien d'autre.
   Avancement : voir ROADMAP.md.
   ===================================================================== */
window.CEX={
 t13:{
  2:{t:"Trouver la solution constante",
     x:"Une fonction constante ne change jamais de valeur : sa dérivée y' vaut donc 0. Pour trouver la solution constante de y' = ay + b, on remplace y' par 0, puis on résout l'équation du premier degré qui reste.",
     box:"Solution constante de y' = ay + b : on résout 0 = ay + b · Elle vaut y = −b/a",
     ex:"y' = 5y − 10. On remplace y' par 0 : 0 = 5y − 10, donc 5y = 10 et y = 2. Vérification : si y = 2, y' = 0 et 5 × 2 − 10 = 0 ✓."}
 }
};
