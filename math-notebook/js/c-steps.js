/* Calculs / raisonnements concrets pour les exercices qui n'en avaient pas.
   STEPS[notion][position](it, nums) → [[étape, détail], …] ; nums = nombres lus dans l'énoncé. */
(function(){
const one=(a,b)=>[[a,b]];
/* cos ou sin d'un angle remarquable : la correction reprend l'angle et la valeur de l'exercice */
function trigSt(it,f){const m=String(it.q).match(/\\(?:cos|sin)\((.+?)\)\$/),x=m?m[1]:'',v=String(it.a[0]).replace(/\$/g,''),D={'0':0,'\\dfrac{\\pi}{6}':30,'\\dfrac{\\pi}{4}':45,'\\dfrac{\\pi}{3}':60,'\\dfrac{\\pi}{2}':90,'\\pi':180};
  return [['Le point sur le cercle',x in D?`$${x}$ correspond à ${D[x]}°.`:'On place le point sur le cercle de rayon 1.'],
    ['Où lire',f==='cos'?'Le cosinus se lit sur l\'axe horizontal : c\'est l\'abscisse du point.':'Le sinus se lit sur l\'axe vertical : c\'est l\'ordonnée du point.'],
    ['Conclusion',`$\\${f}(${x})=${v}$`]];}
const S={
an1:{0:()=>one('Angle droit','le coin d\'une feuille : 90°'),1:(it,n)=>one('Comparer à 90°',`${n[0]}° ${n[0]>90?'>':'<'} 90° → ${n[0]>90?'obtus':'aigu'}`),5:()=>one('Demi-tour de la figure','chaque angle vient sur celui d\'en face : ils sont égaux')},
sy1:{0:()=>one('Plis possibles','2 médianes + 2 diagonales = 4'),1:()=>one('Plis possibles','2 médianes ; les diagonales ne marchent pas'),2:()=>one('Plis possibles','un par sommet : 3'),3:()=>one('Plis possibles','toute droite par le centre : une infinité'),6:(it,n)=>one('La symétrie conserve les angles',`${n[0]}° → ${n[0]}°`),7:()=>one('La symétrie conserve','longueurs, angles et aires')},
re1:{1:(it,n)=>one('Thermomètre',`−${Math.max(-n[0],-n[1])} est plus bas que −${Math.min(-n[0],-n[1])}`),4:(it,n)=>one('On descend encore',`−${Math.abs(n[0])} − ${Math.abs(n[1])} = −${Math.abs(n[0])+Math.abs(n[1])}`),5:(it,n)=>one('− (−b) = + b',`${n[0]} + ${Math.abs(n[1])} = ${n[0]+Math.abs(n[1])}`),6:(it,n)=>one('Remonter = ajouter',`−${Math.abs(n[0])} + ${n[1]} = −${Math.abs(n[0])-n[1]}`)},
mu1:{1:()=>one('Exemple','51 : 5 + 1 = 6, divisible par 3 → 51 = 3 × 17'),4:it=>{const g=String(it.a[0]).replace(/\$/g,'');return [['Le nombre premier',`${g} n'est divisible que par 1 et par lui-même.`],['Les autres se décomposent',(it.d||[]).map(x=>x[1]).join(' ')||'chacun a un diviseur autre que 1 et lui-même']];},5:()=>one('Premier','exactement 2 diviseurs ; 1 n\'en a qu\'un')},
ex1:{0:(it,n)=>one(`${n[1]}x = ${n[1]} × x`,`${n[1]} × ${n[0]} = ${n[1]*n[0]}`),2:(it,n)=>one('x² = x × x',`${n[0]} × ${n[0]} = ${n[0]*n[0]}`),3:()=>one('4 côtés égaux','c + c + c + c = 4c'),4:(it)=>{const k=(it.q.match(/x/g)||[]).length;return one('Additionner des x',`${k} fois x = ${k}x`);},5:(it,n)=>one('Comme des pommes',`${n[0]}x + ${n[1]}x = ${n[0]+n[1]}x`)},
tr1:{0:()=>one('Règle','les 3 angles d\'un triangle font 180°'),6:()=>one('Deux angles droits','90 + 90 = 180 : plus rien pour le 3e angle')},
pa1:{0:()=>one('Parallélogramme','côtés opposés parallèles et égaux'),1:()=>one('Parallélogramme','diagonales qui se coupent en leur milieu'),4:()=>one('Un angle droit','→ rectangle'),5:()=>one('Diagonales perpendiculaires','→ losange'),6:()=>one('Carré','côtés opposés parallèles : c\'est un parallélogramme')},
mo1:{3:()=>one('Exemple','moyenne de 1 et 2 = 1,5, pas une des valeurs')},
pb1:{0:(it,n)=>one('1 face favorable',`sur ${n[0]} faces : 1/${n[0]}`),4:()=>one('Une probabilité','est toujours entre 0 et 1'),5:(it)=>{const m=it.q.match(/0\{,\}(\d)/);return one('Contraire',`1 − 0,${m?m[1]:''} = 0,${m?10-m[1]:''}`);},6:()=>one('Pas de mémoire','chaque lancer : 1 chance sur 2')},
pu1:{7:(it,n)=>one('a¹ = a',`${n[0]}¹ = ${n[0]}`)},
eq1:{5:(it,n)=>one(`${n[0]}x = ${n[0]} × x`,`on divise par ${n[0]} : x = ${n[1]} ÷ ${n[0]} = ${n[1]/n[0]}`)},
py1:{5:()=>one('Hypoténuse en face de l\'angle droit (A)','BC² = AB² + AC²')},
md1:{5:(it,n)=>one('Médiane',`la moitié des valeurs sont ≤ ${n[0]}`),3:()=>one('Moyenne tirée par 9 000','(1 500 + 1 600 + 1 700 + 9 000) ÷ 4 = 3 450 ; médiane = 1 650')},
md1b:{},
ep1:{6:(it,n)=>one('Un carré nul',`x + ${Math.abs(n[0])} = 0 → x = −${Math.abs(n[0])}`)},
tg1:{6:()=>one('SOH','Sinus = Opposé / Hypoténuse')},
fn1:{2:(it,n)=>one('f(nombre de départ) = image',`f(${n[0]}) = ${n[1]} : ${n[1]} est l'image de ${n[0]}`)},
fa1:{7:()=>one('Linéaire : f(x) = ax','f(0) = 0 → passe par (0 ; 0)')},
qu1:{0:()=>one('Q1','au moins un quart des valeurs ≤ Q1'),4:()=>one('Q2','la moitié des valeurs en dessous : la médiane'),6:()=>one('Boîte','Q1 à Q3 ; moustaches : du minimum au maximum')},
s2n1:{7:()=>one('Du plus petit au plus grand','ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ')},
s2n2:{3:(it,n)=>one(`Ajouter ${n[1]} des deux côtés`,`x + ${n[1]} < ${n[0]+n[1]}`)},
s2n3:{6:()=>one('Distance','|a − b| = |b − a|')},
s2n4:{1:(it,n)=>one('Coefficients',`${n[0]} + ${n[2]} = ${n[0]+n[2]} → ${n[0]+n[2]}√${n[1]}`),2:(it,n)=>one('√a × √b = √(ab)',`√${n[0]} × √${n[1]} = √${n[0]*n[1]}`),5:(it,n)=>one('a⁻ⁿ = 1/aⁿ',`${n[0]}^−${Math.abs(n[1])} = 1/${n[0]**Math.abs(n[1])}`),6:(it,n)=>one('D\'abord la somme',`√(${n[0]} + ${n[1]}) = √${n[0]+n[1]} = ${Math.sqrt(n[0]+n[1])}`)},
s2c1:{2:(it,n)=>one(`Diviser par ${n[0]} (négatif) : le sens change`,`x < ${n[1]/n[0]}`),3:(it)=>one('Chaque facteur nul',String(it.a[0]).replace(/<[^>]+>/g,'')),5:(it,n)=>one(`${n[0]} > 0`,`x − ${Math.abs(n[1])} ≥ 0 → x ≥ ${Math.abs(n[1])}`),6:(it,n)=>one('Deux nombres',`${Math.sqrt(n[1])}² = (−${Math.sqrt(n[1])})² = ${n[1]}`)},
s2c2:{1:(it,n)=>one('Baisse',`1 − ${n[0]}/100 = ${String(1-n[0]/100).replace('.',',')}`),4:(it,n)=>{const r=(1+n[0]/100)*(1+n[1]/100);return one('Multiplier les coefficients',`${String(1+n[0]/100).replace('.',',')} × ${String(1+n[1]/100).replace('.',',')} = ${String(Math.round(r*10000)/10000).replace('.',',')}`);},7:(it,n)=>{const k=1+n[0]/100,c=1/k;return [['Coefficient inverse',`1 ÷ ${String(k).replace('.',',')} = ${String(c).replace('.',',')}`],['Baisse',`1 − ${String(c).replace('.',',')} = ${String(Math.round((1-c)*100)/100).replace('.',',')} → −${Math.round((1-c)*100)} %`]];}},
s2f1:{1:(it,n)=>one('Inverse',`1 ÷ ${n[1]}`),3:(it,n)=>one('Inverse décroissante : l\'ordre s\'inverse',`1/${n[1]} < 1/x < 1/${n[0]}`),4:(it,n)=>{const a=Math.abs(n[0]),b=Math.abs(n[1]);return [['Carrés des bornes',`(−${a})² = ${a*a} ; (−${b})² = ${b*b}`],['Pour des négatifs, l\'ordre s\'inverse',`${Math.min(a,b)**2} < x² < ${Math.max(a,b)**2}`]];},5:(it,n)=>one('√x = k ⟺ x = k²',`x = ${n[0]}² = ${n[0]*n[0]}`),6:()=>one('Formes','parabole : carré ; deux branches : inverse ; demi-branche depuis 0 : racine ; S : cube')},
s2f2:{0:(it,n)=>one('Signe de a',`a = ${n[0]} → ${n[0]>0?'croissante':'décroissante'}`),3:(it,n)=>one('a < 0 : décroissante, zéro en '+n[2],`pour x > ${n[2]} : négatif`),7:(it,n)=>one('En x = 0',`(0 − ${Math.abs(n[0])}) ÷ (0 + ${Math.abs(n[1])}) = −${Math.abs(n[0])}/${Math.abs(n[1])} < 0`)},
s2g1:{1:(it,n)=>one('On additionne les coordonnées',`(${n[0]} + ${n[2]} ; ${n[1]} + ${n[3]}) = (${n[0]+n[2]} ; ${n[1]+n[3]})`),2:(it,n)=>one(`× ${n[0]}`,`(${n[0]} × ${n[1]} ; ${n[0]} × ${n[2]}) = (${n[0]*n[1]} ; ${n[0]*n[2]})`),3:()=>one('Chasles','A → B → C : A → C'),5:()=>one('AB→ = DC→','même direction, sens, longueur : parallélogramme'),7:(it,n)=>one('Moyenne des coordonnées',`((${n[0]} + ${n[2]}) ÷ 2 ; (${n[1]} + ${n[3]}) ÷ 2) = (${(n[0]+n[2])/2} ; ${(n[1]+n[3])/2})`)},
s2g2:{4:()=>one('Parallèles','même pente (coefficient devant x)'),5:(it,n)=>one('y = mx + p',`m = ${n[0]}, p = ${n[2]}`),6:(it,n)=>one('Verticale','tous les points ont la même abscisse : x = '+n[0])},
s2g3:{4:(it,n)=>one('Vérifier',`${n[0]} + ${n[1]} = ${n[0]+n[1]} ; 2 × ${n[0]} − ${n[1]} = ${2*n[0]-n[1]}`),6:()=>one('Même pente 2','droites parallèles : aucun point commun')},
s2s1:{4:()=>one('La médiane','reste au milieu, même avec une valeur extrême'),7:()=>one('Écart-type','mesure la dispersion autour de la moyenne')},
s2p1:{0:(it)=>{const m=it.q.match(/0,(\d)/);return one('Contraire',`1 − 0,${m?m[1]:''} = 0,${m?10-m[1]:''}`);},5:()=>one('Incompatibles','jamais ensemble : P(A ∩ B) = 0'),6:(it,n)=>one('Incompatibles : on additionne',`${String(n[0]).replace('.',',')} + ${String(n[1]).replace('.',',')} = ${String(Math.round((n[0]+n[1])*10)/10).replace('.',',')}`),7:()=>one('Loi des grands nombres','la fréquence se rapproche de 0,5')},
p1a:{1:(it)=>{const r=(it.a[0].match(/-?\d+/g)||[]);return one('Chaque facteur nul',`x = ${r.join(' ou x = ')}`);},4:(it)=>one('Racine r → facteur (x − r)','deux racines → deux facteurs'),5:()=>one('a > 0','positif à l\'extérieur des racines, négatif entre elles ; 0 est entre')},
p1b:{0:(it,n)=>one('(x − α)² + β','sommet (α ; β)'),2:()=>one('a < 0','parabole vers le bas : maximum β'),4:(it,n)=>{const a=Math.abs(n[0]);return one('(x − a)² = x² − 2ax + a²',`x² − ${2*a}x + ${a*a} + 1`);},6:()=>one('Axe','vertical, passe par le sommet : x = α')},
p1c:{6:(it,n)=>one('On ajoute la raison',`${n[0]} ${n[0]<0?'< 0 : décroissante':'> 0 : croissante'}`)},
p1d:{3:(it,n)=>one('Raison = coefficient',`1 + ${n[0]}/100 = ${String(1+n[0]/100).replace('.',',')}`),5:()=>one('Premier terme positif','q > 1 : croissante ; 0 < q < 1 : décroissante'),7:()=>one('Quotients','4/2 = 2 mais 6/4 = 1,5 : pas constant')},
p1e:{0:()=>one('f\'(a)','pente de la tangente au point d\'abscisse a'),5:(it,n)=>{const a=n[1];return one('Taux',`(${a} + h)² − ${a*a} = ${2*a}h + h² ; ÷ h → ${2*a} + h`);},6:(it,n)=>one('Pente',`${n[1]} ${n[1]<0?'< 0 : descend':'> 0 : monte'}`)},
p1f:{0:(it,n)=>one('(xⁿ)\' = n xⁿ⁻¹',`${n[0]}x^${n[0]-1}`),1:(it,n)=>{const c=n[2]===undefined?1:n[2];return one('Terme à terme',`(${n[0]}x²)' = ${2*n[0]}x ; (${c===1?'':c}x)' = ${c}`);},2:()=>one('Constante','dérivée 0'),4:()=>one('(1/x)\'','= −1/x²'),5:()=>one('(eˣ)\' = eˣ','le coefficient reste'),7:()=>one('(√x)\'','= 1/(2√x)')},
p1g:{0:()=>one('Signe de f\'','négatif → f décroissante'),2:(it,n)=>{const a=Math.abs(n[n.length-1]);return one('f\'(x) ≥ 0',`x − ${a} ≥ 0 → x ≥ ${a}`);},3:()=>one('f\' : − puis +','f descend puis monte : minimum')},
p1h:{0:(it,n)=>one('On ajoute les exposants',`${n[0]} + ${n[1]} = ${n[0]+n[1]}`),1:(it,n)=>{const b=n[1]??1;return one('On soustrait les exposants',(n[1]==null?'e = e¹, donc ':'')+`${n[0]} − ${b} = ${n[0]-b}`);},2:()=>one('a⁰ = 1','e⁰ = 1'),5:()=>one('eˣ','toujours > 0'),6:(it,n)=>{const a=Math.abs(n[0])||1;return one('Exposant négatif → inverse',`e⁻ᵃ = 1/eᵃ, donc $e^{-${a}}=${a===1?'\\dfrac{1}{e}':'\\dfrac{1}{e^{'+a+'}}'}$`);},7:()=>one('exp croissante','eˣ < eᵃ ⟺ x < a')},
p1i:{0:(it,n)=>one('180° = π',`${n[0]}° = ${n[0]}/180 × π`),1:it=>trigSt(it,'cos'),2:it=>trigSt(it,'sin'),3:()=>one('Pythagore dans le cercle de rayon 1','cos² + sin² = 1'),4:()=>one('Symétrie / axe des abscisses','même abscisse : cos(−x) = cos x'),5:()=>one('Symétrie / axe des abscisses','ordonnée opposée : sin(−x) = −sin x'),6:()=>one('2π = un tour','on revient au même point'),7:()=>one('Deux points d\'ordonnée 1/2','π/6 et π − π/6 = 5π/6')},
p1j:{4:()=>one('cos 90° = 0','produit scalaire nul'),5:(it,n)=>one('cos 0 = 1',`${n[0]} × ${n[1]} = ${n[0]*n[1]}`),7:()=>one('cos θ < 0','θ entre 90° et 180° : obtus')},
p1k:{4:()=>one('P_A(B)','probabilité de B quand on sait que A est réalisé'),5:()=>one('Indépendants','P(A ∩ B) = P(A) × P(B)')},
p1l:{3:()=>one('Équitable','gain moyen nul : E(X) = 0'),4:()=>one('E(X)','gain moyen par partie à long terme')},
};
window.STEPS=S;
window.numsOf=q=>(String(q).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\{,\}/g,'.').replace(/−/g,'-').replace(/\\[a-zA-Z]+/g,' ').match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>Number(x.replace(',','.')));
})();
