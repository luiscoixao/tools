/* =====================================================================
   FRACTIONS — séquences d'exercices RÉDIGÉES (pas de tirage au hasard)
   Principes :
   - progression par variation : un seul changement d'un exercice au suivant
   - chaque mauvaise réponse proposée correspond à une erreur fréquente d'élève,
     avec l'explication ciblée de cette erreur
   - nombres simples : on travaille la notion, pas le calcul
   Format d'un exercice : {q, a:bonne réponse, d:[[réponse fausse, explication de l'erreur]...],
                           s:[[étape, détail]...] (correction), h:coup de pouce, t:'input' si saisie}
   ===================================================================== */
const df=(a,b)=>`\\dfrac{${a}}{${b}}`;

/* énoncés télégraphiques (« |−5| ? », « Résous 3x = 6 ») : on les reformule en phrase complète */
function clearQ(q){const m=q.match(/^([\s\S]*?)(<div[\s\S]*|<svg[\s\S]*)?$/),txt=m[1].trim(),tail=m[2]||'';
  const words=txt.replace(/\$[^$]*\$/g,' ').split(/\s+/).filter(x=>/[a-zA-Zéèàùç]{2,}/.test(x)).length;if(words>=4)return q;
  const ineq=/\\leq|\\geq|\\lt|\\gt|[<>≤≥]/;let r=null,mm;
  if((mm=txt.match(/^Résous (\$[^$]+\$)\.?$/)))r=ineq.test(mm[1])?`Résous l'inéquation ${mm[1]} : pour quelles valeurs de x est-elle vraie ?`:`Résous l'équation ${mm[1]} : quelle valeur de x la rend vraie ?`;
  else if((mm=txt.match(/^Solutions de (\$[^$]+\$) \?$/)))r=ineq.test(mm[1])?`Pour quelles valeurs de x a-t-on ${mm[1]} ?`:`Quelles valeurs de x vérifient ${mm[1]} ?`;
  else if((mm=txt.match(/^Simplifie (\$[^$]+\$)\.?$/)))r=`Écris plus simplement ${mm[1]}.`;
  else if((mm=txt.match(/^Dérive (\$[^$]+\$)\.?$/)))r=`Calcule la dérivée de ${mm[1]}.`;
  else if((mm=txt.match(/^Factorise (\$[^$]+\$)\.?$/)))r=`Écris ${mm[1]} sous forme d'un produit (factorise).`;
  else if((mm=txt.match(/^Développe (\$[^$]+\$)\.?$/)))r=`Développe ${mm[1]} (enlève les parenthèses).`;
  else if((mm=txt.match(/^Discriminant de (\$[^$]+\$) \?$/)))r=`Calcule le discriminant Δ = b² − 4ac de ${mm[1]}.`;
  else if((mm=txt.match(/^(\$[^$]+\$) \?$/)))r=/\\vec/.test(mm[1])&&/\\cdot/.test(mm[1])?`Calcule le produit scalaire ${mm[1]}.`:/\\vec/.test(mm[1])?`Quelles sont les coordonnées du vecteur ${mm[1]} ?`:`Combien vaut ${mm[1]} ?`;
  else if((mm=txt.match(/^(\$[^$]+\$) = \?$/)))r=`Combien vaut ${mm[1]} ?`;
  else if(/…$/.test(txt))r=`Complète la phrase : ${txt}`;
  else if((mm=txt.match(/^(.*\.) (P\(([^)]*)\)) \?$/))){const ev=mm[3];const w=ev==='Ā'?'la probabilité que A ne se produise pas':/∪/.test(ev)?'la probabilité que A ou B se produise':/∩/.test(ev)?'la probabilité que A et B se produisent tous les deux':'la probabilité de '+ev;r=`On sait que ${mm[1].replace(/\.$/,'')}. Combien vaut ${mm[2]}, ${w} ?`;}
  else if((mm=txt.match(/^Une primitive de (.+) \?$/)))r=`Donne une primitive de ${mm[1]}, c'est-à-dire une fonction dont la dérivée est ${mm[1]}.`;
  else if((mm=txt.match(/^Calcule (\$\\binom\{(\d+)\}\{(\d+)\}\$)\.?$/)))r=`Calcule ${mm[1]}, le nombre de façons de choisir ${mm[3]} objets parmi ${mm[2]}.`;
  else if((mm=txt.match(/^(.*)\. (Espérance|Variance) (E|V)\(X\) \?$/)))r=`${mm[1]}. Combien vaut ${mm[3]==='E'?'son espérance E(X), la valeur moyenne':'sa variance V(X)'} ?`;
  else if((mm=txt.match(/^(.+) en radians \?$/)))r=`Combien vaut un angle de ${mm[1]} en radians ?`;
  else if((mm=txt.match(/^Solution de (.+) \?$/)))r=`Quelle valeur de x vérifie ${mm[1]} ?`;
  else if((mm=txt.match(/^Dérivée de (.+) \?$/)))r=`Calcule la dérivée de ${mm[1]}.`;
  else if((mm=txt.match(/^Forme canonique de (.+) \?$/)))r=`Écris ${mm[1]} sous forme canonique a(x − α)² + β.`;
  else if((mm=txt.match(/^Coordonnées de (.+) \?$/)))r=`Quelles sont les coordonnées de ${mm[1]} ?`;
  else if((mm=txt.match(/^Signe de (.+) pour (.+) \?$/)))r=`Quel est le signe de ${mm[1]} quand ${mm[2]} ?`;
  else if((mm=txt.match(/^Distance entre (.+) et (.+) \?$/)))r=`Quelle est la distance entre ${mm[1]} et ${mm[2]} sur la droite des nombres ?`;
  else if((mm=txt.match(/^Suite : (.+) Raison \?$/)))r=`Voici le début d'une suite : ${mm[1]} Quelle est sa raison ?`;
  else if((mm=txt.match(/^Suite : (.+) Terme suivant \?$/)))r=`Voici le début d'une suite : ${mm[1]} Quel est le terme suivant ?`;
  else if((mm=txt.match(/^(.*\.) (\$[^$]+\$) \?$/)))r=`${mm[1]} Combien vaut ${mm[2]} ?`;
  else if((mm=txt.match(/^(\$[^$]+\$) avec (.+) \?$/)))r=`Combien vaut ${mm[1]}, avec ${mm[2]} ?`;
  else if((mm=txt.match(/^(Minimum|Maximum) de (.+) \?$/)))r=`Quelle est la ${mm[1]==='Minimum'?'plus petite':'plus grande'} valeur prise par ${mm[2]} ?`;
  else if(/\\begin\{cases\}/.test(txt)&&(mm=txt.match(/^(\$[\s\S]+\$) (Combien vaut .+)$/)))r=`On a les deux équations ${mm[1]}. ${mm[2]}`;
  else if((mm=txt.match(/^(.*[.:]) ([^.?]{1,30}) \?$/))){const D={'__':0,'pente':'Quelle est la pente (le coefficient directeur) de cette droite ?','ordonnée à l\'origine':'Quelle est son ordonnée à l\'origine (là où elle coupe l\'axe vertical) ?','écart interquartile':'Quel est l\'écart interquartile, Q3 − Q1 ?','médiane':'Quelle est la médiane (la valeur du milieu) ?','évolution globale':'Quelle est l\'évolution globale, en pourcentage ?','limite':(/u_n|u_\{n\}|\^n|\^\{n\}/.test(txt)?'Vers quoi tend-elle quand n devient très grand ?':'Vers quoi tend-elle quand x devient très grand ?'),'asymptote verticale':'Quelle droite verticale est asymptote à la courbe ?','asymptote en $+\\infty$':'Quelle droite horizontale la courbe approche-t-elle quand x devient très grand ?','espérance':'Quelle est l\'espérance E(X), la valeur moyenne de X ?','abscisse du maximum':'Pour quelle valeur de x la fonction atteint-elle son maximum ?'},k=mm[2].trim().toLowerCase();if(D[k])r=`${mm[1]} ${D[k]}`;}
  return r?r+(tail?' '+tail:''):q;}
function seqItem(id,i){
  const n=NOT(id).n,d0=n.seq[i],vf=window.VAR&&VAR[id]&&VAR[id][i];
  let d=d0;if(vf){try{d=Object.assign({},d0,{d:null,s:null,h:null},vf());}catch(e){d=d0;}}
  /* « < » ou « > » collé à une lettre dans une formule serait lu comme une balise HTML : on écrit \lt / \gt */
  {const fx=t=>typeof t!=='string'?t:t.replace(/\$([^$]+)\$/g,(m,x)=>'$'+x.replace(/<(?=[a-zA-Z\\\/])/g,'\\lt ').replace(/>(?=[a-zA-Z\\])/g,'\\gt ')+'$');
   const fo=t=>typeof t==='string'&&/^[<>]\s*-?\d/.test(t)?'$'+t+'$':typeof t!=='string'||/^<|^\$/.test(t)?fx(t):t.replace(/<(?=[a-zA-Z\\\/])/g,'\\lt ').replace(/>(?=[a-zA-Z\\])/g,'\\gt ');
   d=Object.assign({},d,{q:fx(d.q),a:fo(d.a),d:(d.d||[]).map(x=>[fo(x[0]),x[1]])});
   /* écritures maladroites produites par les nombres tirés au hasard : « + 0 », « 1x », « −1e^x », « + −1 », « (x − 0)² », « 0 + 2i » */
   const td=t=>{if(typeof t!=='string'||/<svg/.test(t))return t;return t.split(/(<[^>]+>)/).map((u,j)=>j%2?u:u
     .replace(/\((x|y|z)\s?[+−-]\s?0\)/g,'$1')
     .replace(/(^|[\s$(=])0\s?\+\s?(\d*\s?i)\b/g,'$1$2')
     .replace(/\s?[+−-]\s?0(?![\d,.{}\\])(?=\s*(?:\$|\)|=|;|\s\(|\s?$|\s[?:]))/g,'')
     .replace(/\+\s?-\s?/g,'− ').replace(/\+\s?−\s?/g,'− ')
     .replace(/(^|[\s$(=+−-])1(?=[a-z](?![a-z]))(?!e\^\{?i?\\?[a-z]*\d)/g,'$1')
     .replace(/(^|[\s$(=])([-−])1(?=e\^)/g,'$1$2').replace(/(^|[\s$(=])1(?=e\^)/g,'$1')
     .replace(/\^\{-1x\}/g,'^{-x}').replace(/\^\{1x\}/g,'^{x}')).join('');};
   d=Object.assign({},d,{q:td(d.q),a:td(d.a),d:(d.d||[]).map(x=>[td(x[0]),x[1]])});
   /* dans la correction aussi : « 3 = 1x » → « 3 = x », « + −2 » → « − 2 » (règle légère, sans toucher « 1h30 » ou « + 0 ») */
   const ts=t=>typeof t!=='string'||/<svg/.test(t)?t:t.split(/(<[^>]+>)/).map((u,j)=>j%2?u:u.replace(/(^|[\s$(=+−-])1(?=[xyz](?![a-zA-Z0-9]))/g,'$1').replace(/\+\s?[-−]\s?(?=\d)/g,'− ')).join('');
   if(Array.isArray(d.s))d=Object.assign({},d,{s:d.s.map(x=>Array.isArray(x)?x.map(ts):ts(x))});}
  /* raisonnement concret quand l'exercice n'en avait pas */
  if((!d.s||!d.s.length)&&window.STEPS&&STEPS[id]&&STEPS[id][i]){try{const st=STEPS[id][i]({q:d.q,a:[d.a],d:d.d||[]},numsOf(d.q));if(st&&st.length)d=Object.assign({},d,{s:st});}catch(e){}}
  if(window.FIGS&&FIGS[id]&&FIGS[id][i]&&!/<svg/.test(d.q)){try{const f=FIGS[id][i](d.q);if(f)d=Object.assign({},d,{q:d.q+f});}catch(e){}}
  if(typeof d.q==='string')d=Object.assign({},d,{q:nbq(clearQ(d.q))});
  const it=Q(d.q,d.a,(d.d||[]).map(x=>x[0]),d.w||'',d.h||null);
  it.errs=(d.d||[]).map(x=>x[1]);it.steps=d.s||null;
  /* la correction se termine toujours sur la réponse : si ses nombres n'y figurent pas, on ajoute la conclusion */
  if(it.steps&&it.steps.length&&it.steps.every(x=>Array.isArray(x))){const N=t=>String(t).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\\[dt]?frac\{([^}]*)\}\{([^}]*)\}/g,'$1/$2').replace(/\{,\}/g,'.').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)[\s\u00a0](?=\d{3}\b)/g,'$1').replace(/−/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>'^'+'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c));
    const g=String(it.a[0]),ns=(N(g).replace(/[{}\\$ ]/g,'').match(/\d+(?:\.\d+)?/g)||[]),txt=N(it.steps.map(x=>x.join(' ')).join(' ')).replace(/[{}\\$ ]/g,'');
    if(ns.length&&ns.some(x=>!txt.includes(x))&&!/<b>|<span/.test(g))it.steps=it.steps.concat([['Donc','la réponse est '+g]]);}if(d.tr)it.tr=d.tr;it.hints=d.h?[d.h]:undefined;
  if(d.t==='input'){it.type='input';it.ans=numVal(d.a);}else it.type='qcm';
  it.nid=id;it.gen='seq';it.seqIdx=i;it.variant=!!vf;it.tier=i<n.seq.length/3?1:2;
  return it;
}
function seqDrill(id){return function seq(){const n=NOT(id).n,L=n.seq.length;return seqItem(id,ri(Math.floor(L/2),L-1));};}

chapter({key:'frc',label:'Fractions',icon:'🍕',group:G0,c:['#fb923c','#ea580c','#7c2d12'],notions:[

{id:'fr1',title:'Ce que représente une fraction',
 hook:`<p>Que veut dire vraiment <b>3/8</b> ?</p>`,
 rule:r`<div class="legend"><div>$\dfrac{3}{8}$ : on partage l'unité en <b>8 parts égales</b> (le dénominateur, en bas) et on en prend <b>3</b> (le numérateur, en haut).</div><div>Une fraction est aussi une division : $\dfrac{3}{8}=3\div8$.</div><div>Si le numérateur est plus grand que le dénominateur, la fraction dépasse 1 : $\dfrac{7}{4}=1+\dfrac{3}{4}$.</div></div>`,
 seq:[
  {q:'Une tablette a 8 carrés. Tu en manges 3. Quelle fraction de la tablette as-tu mangée ?',a:df(3,8),
   d:[[df(8,3),'C\'est inversé : en bas, le nombre total de parts (8) ; en haut, les parts prises (3).'],[df(3,5),'5, c\'est ce qui reste. Le dénominateur est le total : 8.'],[df(5,8),'5/8, c\'est la part qui reste, pas celle que tu as mangée.']],
   s:[['Total','La tablette est partagée en 8 parts égales → dénominateur 8'],['Pris','Tu en prends 3 → numérateur 3']]},
  {q:r`Dans $\dfrac{7}{4}$, que représente le 4 ?`,a:'<b>En combien de parts on coupe chaque pizza</b>',
   d:[['<b>Le nombre de parts prises</b>','Les parts prises, c\'est le nombre du haut (7). Le 4, en bas, donne la taille des parts : chaque pizza est coupée en 4, ce sont des quarts.'],['<b>Le nombre de pizzas</b>','7/4 ne veut pas dire « 4 pizzas ». Le 4 dit qu\'on coupe chaque pizza en 4 parts égales (des quarts). On prend 7 de ces quarts : une pizza entière (4 quarts) et encore 3 quarts.']],
   s:[['En bas : 4','chaque pizza est coupée en 4 parts égales : des quarts'],['En haut : 7','on prend 7 de ces quarts'],['Donc','7/4 = 7 quarts = 1 pizza entière + 3 quarts']]},
  {q:r`$\dfrac{3}{4}$ d'une pizza : plus ou moins qu'une demi-pizza ?`,a:'<b>Plus</b>',
   d:[['<b>Moins</b>','Une demi-pizza, c\'est 2/4. Et 3/4 > 2/4.'],['<b>Autant</b>','La moitié, c\'est 2 quarts ; ici on en a 3.']],
   s:[['Moitié','1/2 = 2/4'],['Comparer','3/4 > 2/4 : c\'est plus qu\'une demi-pizza']]},
  {q:r`$\dfrac{7}{4}$ est-il plus grand que 1 ?`,a:'<b>Oui</b>',
   d:[['<b>Non</b>','1 = 4/4. Avec 7 quarts, on dépasse : 1 unité et 3 quarts.']],
   s:[['Repère','1 = 4/4'],['Comparer','7/4 > 4/4 = 1']]},
  {q:'Combien de quarts y a-t-il dans 2 unités ?',a:'8',t:'input',
   s:[['Une unité','4 quarts'],['Deux unités','2 × 4 = 8 quarts']],h:'Combien de quarts dans 1 unité ?'},
  {q:r`$\dfrac{9}{3}$ s'écrit plus simplement…`,a:'3',
   d:[['6','9 − 3 ? Non : une fraction est une division. 9/3 = 9 ÷ 3.'],['27','9 × 3 ? Non : la barre de fraction veut dire « divisé par ».']],
   s:[['Sens','9/3 = 9 ÷ 3'],['Calcul','9 ÷ 3 = 3']]},
  {q:r`$\dfrac{2}{7}$ est le résultat de la division…`,a:'2\\div7',
   d:[['7\\div2','C\'est dans l\'autre sens : on lit la fraction de haut en bas, 2 divisé par 7. Image : 2 pizzas partagées entre 7 personnes, chacune a 2/7 de pizza.'],['2\\times7','La barre de fraction veut dire « divisé par », pas « fois ». 2/7, c\'est 2 pizzas partagées entre 7 personnes.']],
   s:[['Règle','la barre de fraction = « divisé par »'],['On lit de haut en bas','2/7 = 2 ÷ 7'],['Image','2 pizzas pour 7 personnes : chacune a 2/7 de pizza']]},
  {q:'Un quart d\'heure, c\'est combien de minutes ?',a:'15',t:'input',
   s:[['Une heure','60 minutes'],['Un quart','60 ÷ 4 = 15']]},
  {q:'Quelle fraction est égale à 1 ?',a:df(6,6),
   d:[[df(1,6),'1/6, c\'est une seule part sur six.'],[df(6,1),'6/1 = 6 ÷ 1 = 6.']],
   s:[['Idée','6 parts sur 6 : on a tout'],['Donc','6/6 = 1']]},
  {q:r`$\dfrac{11}{4}$ = combien d'unités et de quarts ?`,a:`2+${df(3,4)}`,
   d:[[`2+${df(1,4)}`,'2 unités = 8 quarts ; il reste 11 − 8 = 3 quarts.'],[`3+${df(2,4)}`,'3 unités = 12 quarts : c\'est plus que 11.']],
   s:[['Unités','8/4 = 2 unités'],['Reste','11 − 8 = 3, donc 3/4'],['Résultat','11/4 = 2 + 3/4']]},
 ]},

{id:'fr2',title:'Fractions égales et simplification',
 hook:`<p>2/4 et 1/2, c'est la même chose ?</p>`,
 rule:r`<div class="legend"><div>On obtient une fraction égale en <b>multipliant</b> (ou divisant) le haut et le bas <b>par le même nombre</b> : $\dfrac{1}{2}=\dfrac{3}{6}$.</div><div>⚠️ Ajouter le même nombre en haut et en bas ne marche pas : $\dfrac{1}{2}\neq\dfrac{2}{3}$.</div><div><b>Simplifier</b> : diviser haut et bas par un diviseur commun, jusqu'à ne plus pouvoir.</div></div>`,
 seq:[
  {q:r`Laquelle est égale à $\dfrac{1}{2}$ ?`,a:df(3,6),
   d:[[df(2,3),'On a ajouté 1 en haut et en bas : ça ne garde pas la valeur. Il faut multiplier.'],[df(1,4),'1/4, c\'est la moitié d\'une moitié.'],[df(2,1),'2/1 = 2, c\'est l\'inverse.']],
   s:[['Règle','On multiplie haut et bas par le même nombre'],['Ici','1×3 / 2×3 = 3/6']]},
  {q:r`Complète : $\dfrac{2}{3}=\dfrac{?}{12}$`,a:'8',t:'input',h:'Par combien a-t-on multiplié 3 pour obtenir 12 ?',
   s:[['En bas','3 × 4 = 12'],['En haut aussi','2 × 4 = 8']]},
  {q:r`Complète : $\dfrac{5}{7}=\dfrac{15}{?}$`,a:'21',t:'input',h:'5 a été multiplié par 3.',
   s:[['En haut','5 × 3 = 15'],['En bas aussi','7 × 3 = 21']]},
  {q:r`Simplifie $\dfrac{6}{8}$`,a:df(3,4),
   d:[[df(3,8),'On a divisé seulement le haut. Il faut diviser le haut ET le bas par 2.'],[df(1,2),'1/2 = 4/8, pas 6/8.']],
   s:[['Diviseur commun','6 et 8 sont dans la table de 2'],['Diviser','6÷2 / 8÷2 = 3/4']]},
  {q:r`Simplifie au maximum $\dfrac{12}{18}$`,a:df(2,3),
   d:[[df(6,9),'C\'est juste, mais 6 et 9 se divisent encore par 3.'],[df(4,6),'Encore simplifiable par 2.'],[df(3,4),'3/4 n\'est pas égal à 12/18.']],
   s:[['Plus grand diviseur commun','12 et 18 sont dans la table de 6'],['Diviser','12÷6 / 18÷6 = 2/3']]},
  {q:r`$\dfrac{2}{5}$ et $\dfrac{4}{10}$ sont-elles égales ?`,a:'<b>Oui</b>',
   d:[['<b>Non</b>','Elles sont égales. Si on coupe chaque part en 2, on a 2 fois plus de parts (10 au lieu de 5) et on en prend 2 fois plus (4 au lieu de 2) : la quantité de pizza ne change pas.']],
   s:[['Comparer les bas','5 × 2 = 10'],['Comparer les hauts','2 × 2 = 4'],['Conclusion','haut et bas multipliés par 2 : même valeur']]},
  {q:r`$\dfrac{3}{4}$ et $\dfrac{4}{5}$ sont-elles égales ?`,a:'<b>Non</b>',
   d:[['<b>Oui</b>','Passer de 3/4 à 4/5, c\'est ajouter 1 en haut et en bas : ça change la valeur. Regarde ce qui manque pour faire une pizza entière : il manque 1/4 dans un cas, 1/5 dans l\'autre. Ce n\'est pas pareil.']],
   s:[['Ce qui manque','3/4 : il manque 1/4 ; 4/5 : il manque 1/5'],['Comparer','1/4 et 1/5 ne sont pas égaux'],['Donc','3/4 ≠ 4/5']]},
  {q:r`Simplifie $\dfrac{15}{25}$`,a:df(3,5),
   d:[[df(1,5),'On a divisé le haut par 15 mais le bas par 5 : il faut le même nombre.'],[df(5,15),'C\'est retourné.']],
   s:[['Diviseur commun','15 et 25 sont dans la table de 5'],['Diviser','15÷5 / 25÷5 = 3/5']]},
  {q:r`Laquelle n'est PAS égale à $\dfrac{2}{3}$ ?`,a:df(3,4),
   d:[[df(4,6),'4/6 est bien égale à 2/3 : haut et bas ont été multipliés par 2. Il fallait trouver celle qui n\'est PAS égale.'],[df(10,15),'10/15 est bien égale à 2/3 : haut et bas ont été multipliés par 5. Il fallait trouver celle qui n\'est PAS égale.']],
   s:[['Tester 4/6','2×2 / 3×2 → égale'],['Tester 10/15','2×5 / 3×5 → égale'],['Tester 3/4','de 2/3 à 3/4, on a ajouté 1 en haut et en bas, sans multiplier → pas égale']]},
  {q:r`Simplifie au maximum $\dfrac{42}{56}$`,a:df(3,4),
   d:[[df(21,28),'Encore simplifiable par 7.'],[df(6,8),'Encore simplifiable par 2.']],
   s:[['Diviseur commun','42 = 14 × 3 et 56 = 14 × 4'],['Résultat','3/4']]},
 ]},

{id:'fr3',title:'Comparer des fractions',
 hook:`<p>1/3 ou 1/5 : lequel est le plus grand ?</p>`,
 rule:r`<div class="legend"><div><b>Même dénominateur</b> : on compare les numérateurs. $\dfrac{5}{7}>\dfrac{3}{7}$</div><div><b>Même numérateur</b> : plus on partage, plus la part est petite. $\dfrac{1}{3}>\dfrac{1}{5}$</div><div><b>Sinon</b> : on met au même dénominateur. $\dfrac{2}{3}=\dfrac{10}{15}>\dfrac{9}{15}=\dfrac{3}{5}$</div></div>`,
 seq:[
  {q:r`Le plus grand : $\dfrac{3}{7}$ ou $\dfrac{5}{7}$ ?`,a:df(5,7),d:[[df(3,7),'Les deux pizzas sont coupées pareil, en 7 parts. Avec 5 parts, on a plus qu\'avec 3.']],
   s:[['Même taille de parts','des septièmes dans les deux cas'],['On compte les parts','5 parts > 3 parts']]},
  {q:r`Le plus grand : $\dfrac{1}{3}$ ou $\dfrac{1}{5}$ ?`,a:df(1,3),
   d:[[df(1,5),'Piège classique : 5 > 3, mais partager en 5 donne des parts plus PETITES qu\'en 3.']],
   s:[['Idée','Une pizza en 3 parts ou en 5 parts ?'],['Donc','1/3 > 1/5']]},
  {q:r`Range du plus petit au plus grand : $\dfrac{1}{2}$, $\dfrac{1}{3}$, $\dfrac{1}{4}$`,a:`${df(1,4)}<${df(1,3)}<${df(1,2)}`,
   d:[[`${df(1,2)}<${df(1,3)}<${df(1,4)}`,'C\'est l\'inverse : une pizza coupée en 4 donne des parts plus petites qu\'une pizza coupée en 2. Plus on coupe, plus la part est petite.']],
   s:[['1/2','la pizza coupée en 2 : grosse part'],['1/4','la pizza coupée en 4 : petite part'],['Donc','1/4 < 1/3 < 1/2']]},
  {q:r`Le plus grand : $\dfrac{2}{3}$ ou $\dfrac{3}{5}$ ?`,a:df(2,3),
   d:[[df(3,5),'Au même dénominateur : 2/3 = 10/15 et 3/5 = 9/15.']],
   s:[['Même dénominateur','15'],['Convertir','2/3 = 10/15 ; 3/5 = 9/15'],['Comparer','10/15 > 9/15']]},
  {q:r`Le plus grand : $\dfrac{3}{4}$ ou $\dfrac{4}{5}$ ?`,a:df(4,5),
   d:[[df(3,4),'3/4 = 15/20 et 4/5 = 16/20. Autre façon : il manque 1/4 à 3/4 pour faire 1, mais seulement 1/5 à 4/5.']],
   s:[['Même dénominateur','20'],['Convertir','3/4 = 15/20 ; 4/5 = 16/20']]},
  {q:r`$\dfrac{5}{4}$ comparé à 1 ?`,a:'<b>Plus grand</b>',
   d:[['<b>Plus petit</b>','Une pizza entière, c\'est 4 quarts. Ici on a 5 quarts : la pizza entière et un quart en plus.'],['<b>Égal</b>','Il faudrait 4 quarts pour faire exactement une pizza. Avec 5 quarts, on dépasse d\'un quart.']],
   s:[['Une pizza','1 = 4/4'],['Comparer','5/4 = 4/4 + 1/4'],['Donc','5/4 > 1']]},
  {q:r`Le plus proche de 1 : $\dfrac{7}{8}$ ou $\dfrac{8}{9}$ ?`,a:df(8,9),
   d:[[df(7,8),'Il manque 1/8 à 7/8 et seulement 1/9 à 8/9. Or 1/9 < 1/8.']],
   s:[['Ce qui manque','7/8 : il manque 1/8 ; 8/9 : il manque 1/9'],['Comparer','1/9 < 1/8 → 8/9 est plus proche de 1']]},
  {q:r`Le plus grand : $\dfrac{3}{10}$ ou $0{,}4$ ?`,a:'0{,}4',
   d:[[df(3,10),'3/10 se lit « trois dixièmes », c\'est 0,3. Et 0,3 est plus petit que 0,4.']],
   s:[['Écrire en décimal','3/10 = 3 dixièmes = 0,3'],['Comparer','0,3 < 0,4']]},
  {q:r`Quelle fraction est entre $\dfrac{1}{2}$ et 1 ?`,a:df(3,4),
   d:[[df(1,3),'1/3 est moins qu\'une demi-pizza (couper en 3 donne des parts plus petites qu\'en 2).'],[df(5,4),'5/4, c\'est une pizza entière et un quart : ça dépasse 1.'],[df(2,5),'2/5 = 0,4, moins que 0,5 (une demi-pizza).']],
   s:[['Repères','1/2 = 2/4 et 1 = 4/4'],['3/4','3 quarts : plus que 2 quarts, moins que 4 quarts']]},
  {q:r`Le plus grand : $\dfrac{5}{6}$ ou $\dfrac{7}{9}$ ?`,a:df(5,6),
   d:[[df(7,9),'Au même dénominateur 18 : 5/6 = 15/18 et 7/9 = 14/18.']],
   s:[['Même dénominateur','18'],['Convertir','5/6 = 15/18 ; 7/9 = 14/18']]},
 ]},

{id:'fr4',title:'Additionner et soustraire des fractions',
 hook:`<p>1/2 + 1/4, ça fait 2/6 ?</p>`,
 rule:r`<div class="legend"><div>On n'additionne que des parts <b>de même taille</b> : même dénominateur, on additionne les numérateurs. $\dfrac{2}{7}+\dfrac{3}{7}=\dfrac{5}{7}$</div><div>Sinon, on met d'abord au même dénominateur. $\dfrac{1}{2}+\dfrac{1}{4}=\dfrac{2}{4}+\dfrac{1}{4}=\dfrac{3}{4}$</div><div>⚠️ On n'additionne <b>jamais</b> les dénominateurs.</div></div>`,
 seq:[
  {q:r`$\dfrac{1}{5}+\dfrac{2}{5}=\dfrac{?}{5}$`,a:'3',t:'input',s:[['Même taille de parts','des cinquièmes'],['On compte','1 + 2 = 3 cinquièmes']]},
  {q:r`$\dfrac{2}{7}+\dfrac{3}{7}$ ?`,a:df(5,7),
   d:[[df(5,14),'On n\'additionne pas les dénominateurs : des septièmes plus des septièmes, ça reste des septièmes.']],
   s:[['Même dénominateur','on garde 7'],['Numérateurs','2 + 3 = 5']]},
  {q:r`$\dfrac{1}{2}+\dfrac{1}{4}$ ?`,a:df(3,4),
   d:[[df(2,6),'On n\'additionne jamais haut avec haut et bas avec bas. Il faut des parts de même taille.'],[df(2,4),'1/2 = 2/4, donc 2/4 + 1/4 = 3/4.']],
   s:[['Même dénominateur','1/2 = 2/4'],['Additionner','2/4 + 1/4 = 3/4']]},
  {q:r`Termine : $\dfrac{1}{3}+\dfrac{1}{6}=\dfrac{2}{6}+\dfrac{1}{6}=\;?$`,a:df(1,2),
   d:[[df(2,6),'Il reste à additionner : 2/6 + 1/6 = 3/6.'],[df(3,12),'On garde le dénominateur 6 : 3/6, qui se simplifie en 1/2.']],
   s:[['Additionner','2/6 + 1/6 = 3/6'],['Simplifier','3/6 = 1/2']]},
  {q:r`$\dfrac{2}{3}+\dfrac{1}{4}$ ?`,a:df(11,12),
   d:[[df(3,7),'On n\'additionne pas les dénominateurs.'],[df(3,12),'Il faut convertir les DEUX fractions : 2/3 = 8/12 et 1/4 = 3/12.']],
   s:[['Même dénominateur','12'],['Convertir','2/3 = 8/12 ; 1/4 = 3/12'],['Additionner','8/12 + 3/12 = 11/12']]},
  {q:r`$\dfrac{3}{4}-\dfrac{1}{2}$ ?`,a:df(1,4),
   d:[[df(2,2),'On ne soustrait pas les dénominateurs.'],[df(2,4),'1/2 = 2/4, donc 3/4 − 2/4 = 1/4.']],
   s:[['Même dénominateur','1/2 = 2/4'],['Soustraire','3/4 − 2/4 = 1/4']]},
  {q:r`$1-\dfrac{3}{8}$ ?`,a:df(5,8),
   d:[[df(2,8),'1, ce n\'est pas 1/8 : 1 = 8/8.'],[df(3,8),'On enlève 3/8 à 8/8 : il reste 5/8.']],
   s:[['Écrire 1','1 = 8/8'],['Soustraire','8/8 − 3/8 = 5/8']]},
  {q:r`$\dfrac{5}{6}-\dfrac{1}{3}$ ?`,a:df(1,2),
   d:[[df(4,3),'On ne soustrait pas les dénominateurs.'],[df(4,6),'1/3 = 2/6, donc 5/6 − 2/6 = 3/6 = 1/2.']],
   s:[['Même dénominateur','1/3 = 2/6'],['Soustraire','5/6 − 2/6 = 3/6'],['Simplifier','3/6 = 1/2']]},
  {q:r`$2+\dfrac{3}{4}$ ?`,a:df(11,4),
   d:[[df(5,4),'2, ce n\'est pas 2/4 : 2 = 8/4.'],[df(5,6),'On n\'ajoute pas 2 en haut et en bas.']],
   s:[['Écrire 2','2 = 8/4'],['Additionner','8/4 + 3/4 = 11/4']]},
  {q:r`$\dfrac{3}{10}+\dfrac{1}{5}+\dfrac{1}{2}$ ?`,a:'1',
   d:[[df(5,17),'On n\'additionne pas les dénominateurs.'],[df(9,10),'1/5 = 2/10 et 1/2 = 5/10 : 3 + 2 + 5 = 10 dixièmes.']],
   s:[['Dénominateur 10','1/5 = 2/10 ; 1/2 = 5/10'],['Additionner','3/10 + 2/10 + 5/10 = 10/10 = 1']]},
 ]},

{id:'fr5',title:'Multiplier, prendre une fraction de',
 hook:`<p>La moitié d'un tiers, ça fait combien ?</p>`,
 rule:r`<div class="legend"><div>« Une fraction <b>de</b> », c'est une multiplication : les $\dfrac{3}{4}$ de 20 $=\dfrac{3}{4}\times20=15$.</div><div>Multiplier deux fractions : haut × haut, bas × bas. $\dfrac{1}{2}\times\dfrac{1}{3}=\dfrac{1}{6}$</div><div>Pas besoin de même dénominateur pour multiplier.</div></div>`,
 seq:[
  {q:r`La moitié de $\dfrac{1}{3}$ d'une tarte ?`,a:df(1,6),
   d:[[df(2,3),'Prendre la moitié rend plus PETIT, pas plus grand.'],[df(1,5),'On ne fait pas 3 + 2 : on partage chaque tiers en 2, ce qui fait des sixièmes.']],
   s:[['« De » = ×','1/2 × 1/3'],['Haut × haut, bas × bas','1/6']]},
  {q:r`Les $\dfrac{3}{4}$ de 20 € ?`,a:'15',t:'input',h:'Calcule d\'abord un quart de 20.',
   s:[['Un quart','20 ÷ 4 = 5'],['Trois quarts','5 × 3 = 15']]},
  {q:r`Les $\dfrac{2}{5}$ de 30 ?`,a:'12',t:'input',
   s:[['Un cinquième','30 ÷ 5 = 6'],['Deux cinquièmes','6 × 2 = 12']]},
  {q:r`$\dfrac{2}{3}\times\dfrac{4}{5}$ ?`,a:df(8,15),
   d:[[df(10,12),'Ça, c\'est le produit en croix (pour comparer). Pour multiplier : haut × haut, bas × bas.'],[df(6,8),'On a additionné : pour multiplier, on multiplie.']],
   s:[['Haut','2 × 4 = 8'],['Bas','3 × 5 = 15']]},
  {q:r`$4\times\dfrac{2}{9}$ ?`,a:df(8,9),
   d:[[df(8,36),'4 = 4/1 : on ne multiplie que le numérateur par 4.']],
   s:[['Écrire 4','4 = 4/1'],['Multiplier','4×2 / 1×9 = 8/9']]},
  {q:r`$\dfrac{3}{4}\times\dfrac{2}{3}$ (simplifié) ?`,a:df(1,2),
   d:[[df(5,7),'On a additionné. Pour multiplier : 3×2 / 4×3 = 6/12.'],[df(9,8),'Ça, c\'est la division (on a retourné une fraction).']],
   s:[['Multiplier','3×2 / 4×3 = 6/12'],['Simplifier','6/12 = 1/2']]},
  {q:r`Multiplier par $\dfrac{1}{2}$, c'est…`,a:'<b>diviser par 2</b>',
   d:[['<b>multiplier par 2</b>','Multiplier par 1/2, c\'est prendre la moitié : 10 × 1/2 = 5. Le résultat devient deux fois plus petit, pas deux fois plus grand.'],['<b>ajouter 1/2</b>','Multiplier par 1/2, c\'est prendre la moitié : 10 × 1/2 = 5, et non 10,5.']],
   s:[['« × 1/2 » = « la moitié de »','10 × 1/2 = la moitié de 10'],['Résultat','5, c\'est 10 ÷ 2']]},
  {q:r`Un réservoir de 60 L est rempli aux $\dfrac{2}{3}$. Combien de litres ?`,a:'40',t:'input',
   s:[['Un tiers','60 ÷ 3 = 20'],['Deux tiers','20 × 2 = 40']]},
  {q:r`$\dfrac{5}{6}\times\dfrac{3}{10}$ (simplifié) ?`,a:df(1,4),
   d:[[df(15,16),'Haut × haut et bas × bas : 15/60, qui se simplifie.'],[df(8,16),'On a additionné.']],
   s:[['Multiplier','5×3 / 6×10 = 15/60'],['Simplifier','15/60 = 1/4']]},
  {q:r`Le quart des 28 élèves porte des lunettes. Combien d'élèves ?`,a:'7',t:'input',s:[['Un quart','28 ÷ 4 = 7']]},
 ]},

{id:'fr6',title:'Diviser par une fraction',
 hook:`<p>Combien de demi-pizzas dans 3 pizzas ?</p>`,
 rule:r`<div class="legend"><div>Diviser, c'est chercher « combien de fois ça rentre » : dans 3, il y a 6 demis, donc $3\div\dfrac{1}{2}=6$.</div><div>Diviser par une fraction = <b>multiplier par son inverse</b> (on la retourne). $\dfrac{2}{3}\div\dfrac{4}{5}=\dfrac{2}{3}\times\dfrac{5}{4}$</div><div>L'inverse de $\dfrac{a}{b}$ est $\dfrac{b}{a}$.</div></div>`,
 seq:[
  {q:'Combien de demi-pizzas dans 3 pizzas ?',a:'6',
   d:[['1{,}5','Chaque part est plus petite qu\'une pizza : il y en a donc PLUS que 3.'],['3','Une pizza contient 2 moitiés.']],
   s:[['Une pizza','2 moitiés'],['Trois pizzas','3 × 2 = 6 moitiés']]},
  {q:r`L'inverse de $\dfrac{2}{5}$ ?`,a:df(5,2),
   d:[[`-${df(2,5)}`,'Mettre un signe moins donne l\'opposé, pas l\'inverse. L\'inverse, c\'est la fraction retournée : le haut passe en bas et le bas en haut.'],[df(2,5),'C\'est la même fraction. L\'inverse la retourne : le haut passe en bas et le bas en haut.']],
   s:[['Retourner','2 passe en bas, 5 passe en haut'],['Vérifier','2/5 × 5/2 = 10/10 = 1 : un nombre fois son inverse fait 1']]},
  {q:r`Diviser par $\dfrac{1}{4}$, c'est…`,a:'<b>multiplier par 4</b>',
   d:[['<b>diviser par 4</b>','Diviser par 1/4, c\'est demander « combien de quarts dans… ». Dans 1 pizza, il y a 4 quarts : 1 ÷ 1/4 = 4. On obtient 4 fois plus, pas 4 fois moins.']],
   s:[['Question','combien de quarts dans 1 pizza ?'],['Réponse','4, donc 1 ÷ 1/4 = 1 × 4']]},
  {q:r`$6\div\dfrac{1}{3}$ ?`,a:'18',t:'input',h:'Combien de tiers dans 1 ? Et dans 6 ?',
   s:[['Dans 1','3 tiers'],['Dans 6','6 × 3 = 18']]},
  {q:r`$\dfrac{1}{2}\div\dfrac{1}{4}$ ?`,a:'2',
   d:[[df(1,8),'Ça, c\'est la multiplication. Diviser : combien de quarts dans une moitié ?']],
   s:[['Inverse','1/2 × 4/1'],['Résultat','4/2 = 2']]},
  {q:r`$\dfrac{3}{4}\div3$ ?`,a:df(1,4),
   d:[[df(9,4),'Diviser par 3 rend plus PETIT. 3 = 3/1, son inverse est 1/3.']],
   s:[['Inverse de 3','1/3'],['Multiplier','3/4 × 1/3 = 3/12 = 1/4']]},
  {q:r`$\dfrac{2}{3}\div\dfrac{4}{5}$ ?`,a:df(5,6),
   d:[[df(8,15),'Ici on divise : on multiplie par l\'INVERSE de 4/5, c\'est-à-dire 5/4.']],
   s:[['Inverse','2/3 × 5/4'],['Multiplier','10/12'],['Simplifier','10/12 = 5/6']]},
  {q:'Avec 3 L de jus, combien de verres de 1/4 L ?',a:'12',t:'input',
   s:[['Dans 1 L','4 verres'],['Dans 3 L','3 × 4 = 12']]},
  {q:r`$\dfrac{4}{5}\div\dfrac{2}{5}$ ?`,a:'2',
   d:[[df(8,25),'Ça, c\'est la multiplication. Combien de fois 2/5 dans 4/5 ? 2 fois.']],
   s:[['Même dénominateur','4 cinquièmes ÷ 2 cinquièmes'],['Donc','4 ÷ 2 = 2']]},
  {q:r`$\dfrac{5}{6}\div\dfrac{5}{3}$ ?`,a:df(1,2),
   d:[[df(25,18),'On divise : on multiplie par l\'inverse, 3/5.']],
   s:[['Inverse','5/6 × 3/5'],['Multiplier','15/30'],['Simplifier','1/2']]},
 ]},
].map(n=>Object.assign(n,{drill:[seqDrill(n.id)]}))});
