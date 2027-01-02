/* Fil continu : banque d'exercices du programme, de la 6e à la Terminale.
   Chaque générateur tire de nouveaux nombres à chaque fois.
   g() renvoie [énoncé, bonne réponse, [mauvaises réponses], explication].
   h = rappel de cours condensé (coup de pouce). Chargé avant fil.js. */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const fr=x=>{x=Math.round(x*10000)/10000;let s=String(Math.abs(x)).replace('.',',');const [i,d]=s.split(',');const ii=i.length>4?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'):i;return (x<0?'−':'')+ii+(d?','+d:'');};
const par=x=>x<0?'('+fr(x)+')':fr(x);
const SU={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','−':'⁻','x':'ˣ','n':'ⁿ'};
const sup=s=>String(s).split('').map(c=>SU[c]||c).join('');
const fq=(n,d)=>{if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?fr(n):(n<0?'−':'')+Math.abs(n)+'/'+d;};
// a x + b  ->  "3x + 2"
const term=(a,v,first)=>{if(a===0)return '';const s=a<0?(first?'−':' − '):(first?'':' + ');const m=Math.abs(a);return s+(v?(m===1?'':fr(m))+v:fr(m));};
const poly=(cs)=>{let out='',f=true;for(const [a,v] of cs){const t=term(a,v,f);if(t){out+=t;f=false;}}return out||'0';};
const lin=(a,b)=>poly([[a,'x'],[b,'']]);
const uniq=(good,bads,fb)=>{const g=String(good),o=[];for(const b of bads){const s=String(b);if(s!==g&&!o.includes(s)&&s!=='NaN'&&s!=='undefined')o.push(s);}let k=1;while(o.length<3&&fb&&k<40){const s=String(fb(k++));if(s!==g&&!o.includes(s))o.push(s);}return o.slice(0,3);};
const G=[];
const add=(lv,th,cat,h,g)=>G.push({lv,th,cat,h,g});

/* ===================== 6e ===================== */
add('6e','Fractions','calc','Prendre a/b d\'un nombre : on le divise par b, puis on multiplie le résultat par a.',()=>{
  const b=P([3,4,5,6,8,10]),a=R(1,b-1),k=R(3,15),n=b*k;
  return [`Combien font ${a}/${b} de ${n} ?`,fr(a*k),uniq(a*k,[k,n*a,n-a*k,a*k+k],i=>a*k+i),`${n} ÷ ${b} = ${k}, puis ${k} × ${a} = ${a*k}.`];});
add('6e','Nombres décimaux','logique','Comparer deux décimaux : on compare d\'abord la partie entière, puis les dixièmes, puis les centièmes… Le nombre de chiffres après la virgule ne compte pas.',()=>{
  const k=R(0,9),d=R(2,8),e=R(5,9),f=R(1,9);
  const vals=[k+d/10,k+(d-1)/10+e/100,k+(d-1)/10+e/100+f/1000,k+d/100];
  return ['Quel est le plus grand nombre ?',fr(vals[0]),vals.slice(1).map(fr),`On compare les dixièmes : ${fr(vals[0])} a ${d} dixièmes, les autres en ont moins.`];});
add('6e','Aires et périmètres','geo','Rectangle : aire = longueur × largeur ; périmètre = 2 × (longueur + largeur).',()=>{
  const L=R(4,15),l=R(2,L-1);
  if(Math.random()<.5)return [`Un rectangle mesure ${L} cm sur ${l} cm. Quelle est son aire ?`,`${L*l} cm²`,uniq(`${L*l} cm²`,[`${2*(L+l)} cm²`,`${L+l} cm²`,`${2*L*l} cm²`]),`Aire = ${L} × ${l} = ${L*l} cm².`,'Aire d\'un rectangle = longueur × largeur (on compte les carreaux de 1 cm² qu\'il contient). Exemple : 5 cm sur 3 cm donnent 15 cm².'];
  return [`Un rectangle mesure ${L} cm sur ${l} cm. Quel est son périmètre ?`,`${2*(L+l)} cm`,uniq(`${2*(L+l)} cm`,[`${L*l} cm`,`${L+l} cm`,`${2*L+l} cm`]),`Périmètre = 2 × (${L} + ${l}) = ${2*(L+l)} cm.`,'Périmètre d\'un rectangle = le tour complet = 2 × (longueur + largeur). Exemple : 5 cm sur 3 cm donnent 2 × 8 = 16 cm.'];});
add('6e','Conversions','calc','km → hm → dam → m → dm → cm → mm : chaque cran vaut 10. Vers une unité plus petite on multiplie, vers une plus grande on divise. Même chose pour g et L.',()=>{
  const c=P([['km','m',1000],['m','cm',100],['kg','g',1000],['L','cL',100],['m','mm',1000],['cm','mm',10]]);
  const x=P([R(2,9)+R(1,9)/10,R(1,9)/10+R(1,9)/100,R(2,30)]);const r=Math.round(x*c[2]*1000)/1000;
  return [`${fr(x)} ${c[0]} = … ${c[1]}`,`${fr(r)} ${c[1]}`,uniq(`${fr(r)} ${c[1]}`,[r/10,r*10,x/c[2]].map(v=>`${fr(v)} ${c[1]}`)),`1 ${c[0]} = ${fr(c[2])} ${c[1]}, donc on multiplie par ${fr(c[2])}.`];});
add('6e','Angles','geo','Dans tout triangle, la somme des trois angles vaut 180°.',()=>{
  const a=R(25,80),b=R(25,150-a),c=180-a-b;
  return [`Un triangle a deux angles de ${a}° et ${b}°. Combien mesure le troisième ?`,`${c}°`,uniq(`${c}°`,[`${360-a-b}°`,`${a+b}°`,`${c+10}°`,`${90-Math.min(a,b)}°`]),`180 − ${a} − ${b} = ${c}°.`];});
add('6e','Division euclidienne','calc','Division euclidienne : a = b × q + r, avec un reste r plus petit que b.',()=>{
  const b=R(6,15),q=R(8,30),r=R(1,b-1),a=b*q+r;
  if(Math.random()<.5)return [`Quel est le reste de la division de ${a} par ${b} ?`,fr(r),uniq(r,[q,r+1,b-r,0],i=>r+i+1),`${b} × ${q} = ${b*q} et ${a} − ${b*q} = ${r}.`];
  return [`Quel est le quotient de la division de ${a} par ${b} ?`,fr(q),uniq(q,[q+1,q-1,r,q+r]),`${b} × ${q} = ${b*q} ≤ ${a} < ${b*(q+1)} = ${b} × ${q+1}.`];});
add('6e','Divisibilité','logique','Divisible par 2 : finit par 0, 2, 4, 6, 8. Par 5 : finit par 0 ou 5. Par 3 : somme des chiffres divisible par 3. Par 9 : somme des chiffres divisible par 9.',()=>{
  const d=P([3,9]);const ok=()=>{let n;do{n=R(102,989);}while(n%d);return n;};const no=()=>{let n;do{n=R(102,989);}while(n%d===0||(d===9&&n%3===0&&Math.random()<.4&&false));return n;};
  const g=ok();let bs=[];while(bs.length<3){const n=no();if(!bs.includes(n))bs.push(n);}
  const s=String(g).split('').reduce((a,c)=>a+ +c,0);
  return [`Lequel est divisible par ${d} ?`,fr(g),bs.map(fr),`${String(g).split('').join(' + ')} = ${s}, qui est divisible par ${d}.`];});
add('6e','Proportionnalité','calc','Proportionnalité : on passe par l\'unité (le prix d\'un seul), ou on multiplie les deux grandeurs par le même nombre.',()=>{
  const n=R(2,6),u=P([1.5,2,2.5,3,4,1.2]),m=n*R(2,4)+(Math.random()<.5?0:1);const o=P(['cahiers','stylos','croissants','tickets']);
  const r=Math.round(u*m*100)/100;
  return [`${n} ${o} coûtent ${fr(n*u)} €. Combien coûtent ${m} ${o} ?`,`${fr(r)} €`,uniq(`${fr(r)} €`,[n*u+m-n,u*(m+1),u*m*2,n*u*m].map(v=>`${fr(Math.round(v*100)/100)} €`)),`Un seul coûte ${fr(n*u)} ÷ ${n} = ${fr(u)} €, donc ${m} × ${fr(u)} = ${fr(r)} €.`];});
add('6e','Cercle','geo','Périmètre du cercle = 2 × π × rayon (= π × diamètre). On prend π ≈ 3,14.',()=>{
  const r=R(2,10),p=Math.round(2*3.14*r*100)/100;
  return [`Périmètre d'un cercle de rayon ${r} cm (avec π ≈ 3,14) ?`,`${fr(p)} cm`,uniq(`${fr(p)} cm`,[3.14*r,3.14*r*r,4*3.14*r].map(v=>`${fr(Math.round(v*100)/100)} cm`)),`2 × 3,14 × ${r} = ${fr(p)} cm.`];});
add('6e','Calcul posé','calc','Multiplier par 10, 100, 1 000 : la virgule se décale de 1, 2, 3 rangs vers la droite. Diviser : vers la gauche.',()=>{
  const x=R(11,999)/P([10,100]),k=P([10,100,1000]),m=Math.random()<.5;const r=m?x*k:x/k;
  return [`${fr(x)} ${m?'×':'÷'} ${fr(k)} = ?`,fr(r),uniq(fr(r),[m?x/k:x*k,m?r*10:r/10,m?r/10:r*10].map(fr)),`On décale la virgule de ${String(k).length-1} rang${k>10?'s':''} vers la ${m?'droite':'gauche'}.`];});

/* ===================== 5e ===================== */
add('5e','Nombres relatifs','calc','Même signe : on additionne les distances à zéro et on garde le signe. Signes différents : on soustrait et on garde le signe du plus éloigné de zéro.',()=>{
  let a=R(-15,15)||-7,b=R(-15,15)||4;if(a*b>0&&Math.random()<.6)b=-b;const r=a+b;
  return [`${par(a)} + ${par(b)} = ?`,fr(r),uniq(fr(r),[-r,Math.abs(a)+Math.abs(b),a-b].map(fr),i=>fr(r+i)),`${par(a)} + ${par(b)} = ${fr(r)}.`];});
add('5e','Nombres relatifs','calc','Soustraire un nombre, c\'est ajouter son opposé : a − (−b) = a + b et a − (+b) = a + (−b).',()=>{
  const a=R(-12,12)||5,b=R(-12,12)||-3,r=a-b;
  return [`${par(a)} − ${par(b)} = ?`,fr(r),uniq(fr(r),[a+b,-r,b-a-2].map(fr),i=>fr(r+i)),`${par(a)} − ${par(b)} = ${par(a)} + ${par(-b)} = ${fr(r)}.`];});
add('5e','Priorités','calc','Priorités : d\'abord les parenthèses, puis × et ÷, puis + et − de gauche à droite.',()=>{
  const a=R(2,20),b=R(2,9),c=R(2,9),d=R(1,9),t=R(0,1);
  if(t)return [`${a} + ${b} × ${c} − ${d} = ?`,fr(a+b*c-d),uniq(fr(a+b*c-d),[(a+b)*c-d,a+b*(c-d),(a+b)*(c-d)].map(fr),i=>fr(a+b*c-d+i)),`On fait d'abord ${b} × ${c} = ${b*c}, puis ${a} + ${b*c} − ${d} = ${a+b*c-d}.`];
  return [`${a} − ${b} × (${c} + ${d}) = ?`,fr(a-b*(c+d)),uniq(fr(a-b*(c+d)),[(a-b)*(c+d),a-b*c+d,a-b+c+d].map(fr)),`Parenthèses : ${c} + ${d} = ${c+d} ; puis ${b} × ${c+d} = ${b*(c+d)} ; enfin ${a} − ${b*(c+d)} = ${fr(a-b*(c+d))}.`];});
add('5e','Fractions','calc','Additionner des fractions : on les met au même dénominateur, puis on additionne les numérateurs (le dénominateur ne change pas).',()=>{
  const d=P([2,3,4,5]),k=P([2,3]),D=d*k,a=R(1,d-1);let b;do{b=R(1,D-1);}while(gcd(b,D)>1);   // b/D déjà irréductible : pas de « 2/6 » qui serait 1/3
  const S=a*k+b,g=gcd(S,D),NM={2:'demi',3:'tiers',4:'quart',5:'cinquième',6:'sixième',8:'huitième',9:'neuvième',10:'dixième',12:'douzième',15:'quinzième'},pl=(x,m)=>m==='tiers'?m:m+(x>1?'s':'');
  /* barres de D cases : violet = a/d recoupé, orange = b/D ; traits épais = les ${d} parts d'origine */
  const bars=Math.ceil(S/D),cw=Math.min(24,280/D),W=cw*D+16;let sv=`<rect x="0" y="0" width="${W}" height="${bars*34+8}" rx="10" fill="#fff"/>`;
  for(let r=0;r<bars;r++)for(let i=0;i<D;i++){const j=r*D+i,x=8+i*cw,y=8+r*34;sv+=`<rect x="${x}" y="${y}" width="${cw}" height="26" fill="${j<a*k?'#8b5cf6':j<S?'#f97316':'#f1f5f9'}" stroke="#94a3b8" stroke-width="1"/>`;}
  for(let r=0;r<bars;r++)for(let i=0;i<=d;i++){const x=8+i*k*cw,y=8+r*34;sv+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+26}" stroke="#1e1b4b" stroke-width="2.5"/>`;}
  const fig=`<svg viewBox="0 0 ${W} ${bars*34+8}" style="display:block;width:100%;max-width:300px;margin:8px auto 4px">${sv}</svg>`;
  const why=`On ne peut ajouter que des parts de même taille : des ${NM[d]==='tiers'?'tiers':NM[d]+'s'} et des ${NM[D]}s, ce n'est pas pareil.<br>`+
    `<b>1.</b> On met au même dénominateur, ${D} : on multiplie le haut et le bas de ${a}/${d} par ${k}, donc <span style="white-space:nowrap">${a}/${d} = ${a*k}/${D}</span>.<br>`+
    `<b>2.</b> On ajoute les numérateurs, le dénominateur ne change pas : <span style="white-space:nowrap">${a*k}/${D} + ${b}/${D} = ${S}/${D}</span>.`+(g>1?`<br><b>3.</b> On simplifie par ${g} : <span style="white-space:nowrap">${S}/${D} = ${fq(S,D)}</span>.`:'')+
    `<div style="font-size:14px;opacity:.85;margin-top:6px">${2*D} ou ${3*D} marchent aussi comme dénominateur commun ; ${D} est simplement le plus petit, donc le plus rapide.</div>`+fig+
    `<div style="font-size:13px;opacity:.85;text-align:center">violet : ${a} ${pl(a,NM[d])} · orange : ${b} ${pl(b,NM[D])}</div>`;
  return [`${a}/${d} + ${b}/${D} = ?`,fq(S,D),uniq(fq(S,D),[`${a+b}/${d+D}`,fq(a+b,D),fq(S,D*2)]),why];});
add('5e','Calcul littéral','calc','On remplace la lettre par sa valeur, puis on calcule : le carré d\'abord (2x² = 2 × x²), puis les multiplications, puis + et −. Exemple : pour x = 3, 2x² − x = 2 × 9 − 3 = 15.',()=>{
  const x=R(2,6),a=R(2,4),b=R(1,9);const r=a*x*x-b*x;
  return [`Pour x = ${x}, combien vaut ${a}x² − ${b}x ?`,fr(r),uniq(fr(r),[(a*x)**2-b*x,a*2*x-b*x,a*x*x+b*x].map(fr),i=>fr(r+i)),`${a} × ${x}² − ${b} × ${x} = ${a} × ${x*x} − ${b*x} = ${fr(a*x*x)} − ${b*x} = ${fr(r)}.`];});
add('5e','Pourcentages','calc','p % d\'un nombre = p ÷ 100 × ce nombre. Repères : 10 % = diviser par 10 ; 50 % = la moitié ; 25 % = le quart.',()=>{
  const p=P([5,10,15,20,25,30,40,75]),n=P([40,60,80,120,200,240,360]);const r=p*n/100;
  return [`Combien font ${p} % de ${n} ?`,fr(r),uniq(fr(r),[n/p,p*n/10,n-r].map(fr),i=>fr(r+i*2)),`${n} ÷ 100 × ${p} = ${fr(r)}.`];});
add('5e','Aire du triangle','geo','Aire d\'un triangle = base × hauteur ÷ 2 (la hauteur est perpendiculaire à la base).',()=>{
  const b=R(3,14),h=2*R(2,7);
  return [`Un triangle a une base de ${b} cm et une hauteur de ${h} cm. Son aire ?`,`${fr(b*h/2)} cm²`,uniq(`${fr(b*h/2)} cm²`,[b*h,b+h,b*h/4].map(v=>`${fr(v)} cm²`)),`${b} × ${h} ÷ 2 = ${fr(b*h/2)} cm².`];});
add('5e','Moyenne','calc','Moyenne = somme de toutes les valeurs ÷ nombre de valeurs.',()=>{
  let v,s;do{v=[R(6,19),R(6,19),R(6,19),R(6,19)];s=v.reduce((a,b)=>a+b,0);}while(s%4);
  return [`Notes : ${v.join(' ; ')}. Quelle est la moyenne ?`,fr(s/4),uniq(fr(s/4),[s/4+1,s/4-1,(Math.max(...v)+Math.min(...v))/2].map(fr)),`(${v.join(' + ')}) ÷ 4 = ${s} ÷ 4 = ${fr(s/4)}.`];});
add('5e','Volumes','geo','Volume du pavé droit = longueur × largeur × hauteur ; volume du cube = côté × côté × côté.',()=>{
  const a=R(2,9),b=R(2,6),c=R(2,5);
  return [`Volume d'un pavé de ${a} cm × ${b} cm × ${c} cm ?`,`${a*b*c} cm³`,uniq(`${a*b*c} cm³`,[`${a+b+c} cm³`,`${2*(a*b+b*c+a*c)} cm³`,`${a*b*c*2} cm³`,`${a*b} cm³`]),`${a} × ${b} × ${c} = ${a*b*c} cm³.`];});
add('5e','Ratios','calc','Partager selon un ratio a : b : on fait a + b parts égales, puis on en donne a d\'un côté et b de l\'autre.',()=>{
  const a=R(1,4),b=R(a+1,6),u=R(3,12),t=(a+b)*u;
  return [`On partage ${t} € entre Léa et Tom selon le ratio ${a} : ${b}. Combien reçoit Tom ?`,`${b*u} €`,uniq(`${b*u} €`,[`${a*u} €`,`${fr(t/2)} €`,`${t-b} €`,`${b*u+u} €`]),`${a} + ${b} = ${a+b} parts ; une part = ${t} ÷ ${a+b} = ${u} € ; Tom : ${b} × ${u} = ${b*u} €.`];});

/* ===================== 4e ===================== */
const TR=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29]];
add('4e','Théorème de Pythagore','geo','Dans un triangle rectangle : hypoténuse² = côté₁² + côté₂² (l\'hypoténuse est le côté opposé à l\'angle droit).',()=>{
  const [a,b,c]=P(TR);
  if(Math.random()<.5)return [`Triangle rectangle : les côtés de l'angle droit mesurent ${a} et ${b}. L'hypoténuse ?`,fr(c),uniq(c,[a+b,c+1,Math.round(Math.sqrt(b*b-a*a)*10)/10||c-2].map(fr)),`${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c} = ${c}².`];
  return [`Triangle rectangle d'hypoténuse ${c}, un côté de l'angle droit mesure ${a}. L'autre ?`,fr(b),uniq(b,[c-a,c+a,b+1].map(fr)),`${c}² − ${a}² = ${c*c} − ${a*a} = ${b*b} = ${b}².`];});
add('4e','Réciproque de Pythagore','geo','Si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle ; sinon il ne l\'est pas.',()=>{
  let [a,b,c]=P(TR);const yes=Math.random()<.5;if(!yes)c+=P([1,-1]);
  return [`Un triangle a des côtés de ${a}, ${b} et ${c}. Est-il rectangle ?`,yes?'Oui':'Non',[yes?'Non':'Oui','On ne peut pas savoir'],`${a}² + ${b}² = ${a*a+b*b} et ${c}² = ${c*c} : ${yes?'égaux, donc rectangle':'différents, donc pas rectangle'}.`];});
add('4e','Puissances','calc','aⁿ × aᵖ = aⁿ⁺ᵖ ; aⁿ ÷ aᵖ = aⁿ⁻ᵖ ; (aⁿ)ᵖ = aⁿˣᵖ (on multiplie les exposants).',()=>{
  const a=P([2,3,10,5]),n=R(2,7),p=R(2,6),t=R(0,2);
  if(t===0)return [`${a}${sup(n)} × ${a}${sup(p)} = ?`,`${a}${sup(n+p)}`,uniq(`${a}${sup(n+p)}`,[`${a}${sup(n*p)}`,`${a*a}${sup(n+p)}`,`${a}${sup(Math.abs(n-p)||1)}`]),`On ajoute les exposants : ${n} + ${p} = ${n+p}.`];
  if(t===1){const m=n+p;return [`${a}${sup(m)} ÷ ${a}${sup(p)} = ?`,`${a}${sup(n)}`,uniq(`${a}${sup(n)}`,[`${a}${sup(m*p)}`,`1${sup(n)}`,`${a}${sup(m+p)}`]),`On soustrait les exposants : ${m} − ${p} = ${n}.`];}
  return [`(${a}${sup(n)})${sup(p)} = ?`,`${a}${sup(n*p)}`,uniq(`${a}${sup(n*p)}`,[`${a}${sup(n+p)}`,`${a}${sup(n**p>99?n+p+1:n**p)}`,`${a*p}${sup(n)}`]),`On multiplie les exposants : ${n} × ${p} = ${n*p}.`];});
add('4e','Notation scientifique','calc','Notation scientifique : a × 10ⁿ avec 1 ≤ a < 10. Virgule déplacée vers la gauche : n positif ; vers la droite : n négatif.',()=>{
  const m=R(11,99)/10,e=P([-5,-4,-3,3,4,5,6]);const v=m*10**e;const txt=e<0?v.toFixed(-e+1).replace('.',','):fr(v);
  const S=k=>`${fr(m)} × 10${sup(k<0?'−'+(-k):k)}`;
  return [`Écriture scientifique de ${txt} ?`,S(e),uniq(S(e),[S(-e),S(e+1),`${fr(m*10)} × 10${sup(e-1<0?'−'+(1-e):e-1)}`]),`On place la virgule après le premier chiffre non nul : ${fr(m)}. Pour passer de ${txt} à ${fr(m)}, la virgule se décale de ${Math.abs(e)} rangs vers la ${e<0?'droite : l\'exposant est négatif, −'+(-e):'gauche : l\'exposant est positif, '+e}. Vérification : ${fr(m)} ${e<0?'÷':'×'} ${fr(10**Math.abs(e))} = ${txt}.`];});
add('4e','Équations','calc','Résoudre ax + b = c : on enlève b des deux côtés, puis on divise les deux côtés par a.',()=>{
  const a=R(2,9),x=R(-6,9),b=R(-12,12)||5,c=a*x+b;
  return [`Résous ${lin(a,b)} = ${fr(c)}. x = ?`,fr(x),uniq(fr(x),[(c+b)/a,c/a-b,c-b-a].map(v=>fr(Math.round(v*100)/100)),i=>fr(x+i)),`${a}x = ${fr(c)} ${b<0?'+ '+(-b):'− '+b} = ${fr(c-b)}, donc x = ${fr(c-b)} ÷ ${a} = ${fr(x)}.`];});
add('4e','Distributivité','calc','Distributivité : k(a + b) = ka + kb. Attention aux signes : −(a − b) = −a + b.',()=>{
  const k=P([-5,-4,-3,-2,2,3,4,5,6]),a=R(2,7),b=R(-9,9)||3;
  return [`Développe ${k<0?'−'+(-k):k}(${lin(a,b)})`,lin(k*a,k*b),uniq(lin(k*a,k*b),[lin(k*a,b),lin(k+a,k*b),lin(k*a,-k*b)]),`${fr(k)} × ${a}x = ${fr(k*a)}x et ${fr(k)} × ${par(b)} = ${fr(k*b)}.`];});
add('4e','Fractions','calc','a/b × c/d = (a × c)/(b × d). Diviser par une fraction, c\'est multiplier par son inverse : a/b ÷ c/d = a/b × d/c.',()=>{
  const a=R(1,7),b=R(2,9),c=R(1,7),div=Math.random()<.5;let d=R(2,9);if(d===c)d=c+1;
  const r=div?fq(a*d,b*c):fq(a*c,b*d);
  return [`${a}/${b} ${div?'÷':'×'} ${c}/${d} = ?`,r,uniq(r,[div?fq(a*c,b*d):fq(a*d,b*c),`${a+c}/${b+d}`,fq(a*c,b+d)]),div?`${a}/${b} × ${d}/${c} = ${a*d}/${b*c}${gcd(a*d,b*c)>1?' = '+r:''}.`:`(${a} × ${c})/(${b} × ${d}) = ${a*c}/${b*d}${gcd(a*c,b*d)>1?' = '+r:''}.`];});
add('4e','Trigonométrie','geo','Triangle rectangle, angle aigu : cos = côté adjacent / hypoténuse ; sin = côté opposé / hypoténuse ; tan = opposé / adjacent (CAH SOH TOA).',()=>{
  const L=P([['A','B','C'],['E','F','G'],['R','S','T'],['M','N','P']]);const [A,B,C]=L;// rectangle en B, angle en A
  const f=P(['cos','sin','tan']);const adj=A+B,opp=B+C,hyp=A+C;
  const good={cos:`${adj}/${hyp}`,sin:`${opp}/${hyp}`,tan:`${opp}/${adj}`}[f];
  return [`Le triangle ${A}${B}${C} est rectangle en ${B}. ${f} de l'angle ${A} = ?`,good,uniq(good,[`${adj}/${hyp}`,`${opp}/${hyp}`,`${opp}/${adj}`,`${adj}/${opp}`,`${hyp}/${adj}`]),`Pour l'angle ${A} : côté adjacent ${adj}, côté opposé ${opp}, hypoténuse ${hyp}.`];});
add('4e','Vitesse','calc','Vitesse = distance ÷ durée ; distance = vitesse × durée. Attention : 1 h 30 = 1,5 h et 15 min = 0,25 h.',()=>{
  const v=P([40,60,80,90,100,120]),t=P([[1.5,'1 h 30'],[2.5,'2 h 30'],[0.5,'30 min'],[0.25,'15 min'],[0.75,'45 min'],[2,'2 h']]);const d=v*t[0];
  return [`Une voiture roule à ${v} km/h pendant ${t[1]}. Quelle distance parcourt-elle ?`,`${fr(d)} km`,uniq(`${fr(d)} km`,[v*parseFloat(t[1]),v/t[0],v*t[0]*2,v+t[0]*10].map(x=>`${fr(Math.round(x*10)/10)} km`)),`${t[1]==='2 h'?'':t[1]+' = '+fr(t[0])+' h, donc '}${v} × ${fr(t[0])} = ${fr(d)} km.`.replace(/^./,c=>c.toUpperCase())];});
add('4e','Évolutions en %','calc','Augmenter de p % : multiplier par (1 + p/100). Baisser de p % : multiplier par (1 − p/100).',()=>{
  const n=P([40,50,80,120,150,200,250]),p=P([10,20,25,30,40,50]),up=Math.random()<.5;const r=n*(up?1+p/100:1-p/100);
  return [`Un article à ${n} € ${up?'augmente':'baisse'} de ${p} %. Nouveau prix ?`,`${fr(r)} €`,uniq(`${fr(r)} €`,[up?n+p:n-p,n*p/100,up?n*(1-p/100):n*(1+p/100)].map(v=>`${fr(v)} €`)),`${n} × ${fr(up?1+p/100:1-p/100)} = ${fr(r)} €.`];});

/* ===================== 3e ===================== */
add('3e','Théorème de Thalès','geo','Thalès (M sur [AB], N sur [AC], (MN) parallèle à (BC)) : AM/AB = AN/AC = MN/BC.',()=>{
  const k=P([2,3,4]),am=R(2,6),mn=R(2,7);const ab=am*k,bc=mn*k;
  return [`(MN) ∥ (BC), AM = ${am}, AB = ${ab}, BC = ${bc}. Combien vaut MN ?`,fr(mn),uniq(mn,[bc-am,bc*k,ab-am,mn+1].map(fr)),`AM/AB = ${am}/${ab} = 1/${k}, donc MN = ${bc} ÷ ${k} = ${mn}.`];});
add('3e','Identités remarquables','calc','(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².',()=>{
  const a=R(1,9),t=R(0,2);
  if(t===0)return [`Développe (x + ${a})²`,poly([[1,'x²'],[2*a,'x'],[a*a,'']]),uniq(poly([[1,'x²'],[2*a,'x'],[a*a,'']]),[poly([[1,'x²'],[a*a,'']]),poly([[1,'x²'],[a,'x'],[a*a,'']]),poly([[1,'x²'],[2*a,'x'],[2*a,'']])]),`x² + 2 × x × ${a} + ${a}² = x² + ${2*a}x + ${a*a}.`,'(a + b)² = a² + 2ab + b² : le carré du premier, plus le double produit, plus le carré du second. Exemple : (x + 3)² = x² + 6x + 9.'];
  if(t===1)return [`Développe (x − ${a})²`,poly([[1,'x²'],[-2*a,'x'],[a*a,'']]),uniq(poly([[1,'x²'],[-2*a,'x'],[a*a,'']]),[poly([[1,'x²'],[-a*a,'']]),poly([[1,'x²'],[2*a,'x'],[a*a,'']]),poly([[1,'x²'],[-2*a,'x'],[-a*a,'']])]),`x² − 2 × x × ${a} + ${a}² = x² − ${2*a}x + ${a*a}.`,'(a − b)² = a² − 2ab + b² : le carré du premier, moins le double produit, plus le carré du second. Exemple : (x − 3)² = x² − 6x + 9.'];
  return [`Développe (x + ${a})(x − ${a})`,poly([[1,'x²'],[-a*a,'']]),uniq(poly([[1,'x²'],[-a*a,'']]),[poly([[1,'x²'],[a*a,'']]),poly([[1,'x²'],[-2*a,'x'],[-a*a,'']]),poly([[1,'x²'],[-2*a,'']])]),`(a + b)(a − b) = a² − b², ici x² − ${a}² = x² − ${a*a}.`,'(a + b)(a − b) = a² − b² : les termes en x s\'annulent. Exemple : (x + 3)(x − 3) = x² − 9.'];});
add('3e','Factorisation','calc','Factoriser x² − a² : c\'est (x − a)(x + a). Factoriser ka + kb : c\'est k(a + b).',()=>{
  const a=R(2,9);if(Math.random()<.5)return [`Factorise x² − ${a*a}`,`(x − ${a})(x + ${a})`,[`(x − ${a})²`,`(x − ${a*a})(x + 1)`,`(x + ${a})²`],`${a*a} = ${a}², donc x² − ${a}² = (x − ${a})(x + ${a}).`];
  const k=R(2,7),b=R(2,9);return [`Factorise ${k}x + ${k*b}`,`${k}(x + ${b})`,uniq(`${k}(x + ${b})`,[`${k}(x + ${k*b})`,`${k}x(1 + ${b})`,`x(${k} + ${k*b})`]),`${k*b} = ${k} × ${b} : le facteur commun est ${k}.`];});
add('3e','Fonctions affines','calc','Fonction affine f(x) = ax + b : a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁) ; b = f(0), l\'ordonnée à l\'origine.',()=>{
  const a=R(-5,6)||2,b=R(-9,9),x1=R(-3,2),x2=x1+R(1,4);
  if(Math.random()<.5){const x=R(-4,5);return [`f(x) = ${lin(a,b)}. Combien vaut f(${fr(x)}) ?`,fr(a*x+b),uniq(fr(a*x+b),[a+x+b,a*x-b,a*(x+b)].map(fr),i=>fr(a*x+b+i)),`f(${fr(x)}) = ${fr(a)} × ${par(x)}${b===0?'':b<0?' − '+(-b):' + '+b} = ${fr(a*x+b)}.`,'Calculer f(nombre) : on remplace x par ce nombre dans l\'expression, puis on calcule (multiplication d\'abord). Exemple : f(x) = 2x + 1, f(3) = 2 × 3 + 1 = 7.'];}
  const y1=a*x1+b,y2=a*x2+b;return [`f est affine, f(${fr(x1)}) = ${fr(y1)} et f(${fr(x2)}) = ${fr(y2)}. Coefficient a ?`,fr(a),uniq(fr(a),[y2-y1,(x2-x1)/(y2-y1||1),-a].map(v=>fr(Math.round(v*100)/100)),i=>fr(a+i)),`a = (${fr(y2)} − ${par(y1)}) ÷ (${fr(x2)} − ${par(x1)}) = ${fr(y2-y1)} ÷ ${x2-x1} = ${fr(a)}.`,'Coefficient a d\'une fonction affine : a = (écart entre les deux images) ÷ (écart entre les deux x), dans le même ordre. Exemple : f(1) = 5 et f(3) = 9 : a = (9 − 5) ÷ (3 − 1) = 4 ÷ 2 = 2.'];});
add('3e','Probabilités','logique','Si toutes les issues ont la même chance : probabilité = nombre de cas favorables ÷ nombre de cas possibles.',()=>{
  const r=R(2,8),b=R(2,8),v=R(1,6),t=r+b+v;
  return [`Un sac contient ${r} boules rouges, ${b} bleues et ${v} vertes. P(tirer une rouge) ?`,fq(r,t),uniq(fq(r,t),[`${r}/${b+v}`,fq(b,t),`1/${r}`,fq(r+1,t)]),`${r} rouges sur ${t} boules : ${r}/${t}${gcd(r,t)>1?' = '+fq(r,t):''}.`];});
add('3e','Fractions irréductibles','calc','Une fraction est irréductible quand on divise le numérateur et le dénominateur par leur PGCD (plus grand diviseur commun).',()=>{
  let a,b;do{a=R(2,9);b=R(2,9);}while(a===b||gcd(a,b)>1);const k=R(4,18);
  return [`Simplifie ${a*k}/${b*k}`,`${a}/${b}`,uniq(`${a}/${b}`,[`${a*2}/${b*2}`,(()=>{const p=[2,3,5,7].find(q=>k%q===0&&q<k);return p?`${a*k/p}/${b*k/p}`:`${a*k}/${b*k+1}`;})(),`${b}/${a}`,`${a+1}/${b}`]),`PGCD(${a*k} ; ${b*k}) = ${k} : ${a*k} ÷ ${k} = ${a} et ${b*k} ÷ ${k} = ${b}.`];});
add('3e','Équation produit nul','calc','Un produit est nul si et seulement si l\'un de ses facteurs est nul : A × B = 0 ⇔ A = 0 ou B = 0.',()=>{
  const a=R(1,9),b=R(1,9);
  return [`Solutions de (x − ${a})(x + ${b}) = 0 ?`,`${a} et −${b}`,uniq(`${a} et −${b}`,[`−${a} et ${b}`,`${a} et ${b}`,`−${a} et −${b}`]),`x − ${a} = 0 donne x = ${a} ; x + ${b} = 0 donne x = −${b}.`];});
add('3e','Volumes','geo','Cylindre : π × r² × h. Cône : π × r² × h ÷ 3. Boule : 4/3 × π × r³.',()=>{
  const r=R(2,6),h=3*R(1,4);const t=R(0,1);
  if(t===0)return [`Volume exact d'un cylindre de rayon ${r} et de hauteur ${h} ?`,`${r*r*h}π`,uniq(`${r*r*h}π`,[`${2*r*h}π`,`${r*r*h/3}π`,`${r*h}π`]),`π × ${r}² × ${h} = ${r*r*h}π.`];
  return [`Volume exact d'un cône de rayon ${r} et de hauteur ${h} ?`,`${r*r*h/3}π`,uniq(`${r*r*h/3}π`,[`${r*r*h}π`,`${2*r*h/3}π`,`${r*h}π`]),`π × ${r}² × ${h} ÷ 3 = ${r*r*h/3}π.`];});
add('3e','Trigonométrie','geo','Triangle rectangle : sin = opposé / hypoténuse, donc opposé = hypoténuse × sin ; cos = adjacent / hypoténuse, donc adjacent = hypoténuse × cos.',()=>{
  const h=P([10,20,5,50]),s=P([0.6,0.8,0.5]),f=P(['sin','cos']);const r=h*s;
  return [`Triangle rectangle d'hypoténuse ${h}. Pour un angle, ${f} = ${fr(s)}. Le côté ${f==='sin'?'opposé':'adjacent'} mesure ?`,fr(r),uniq(fr(r),[h/s,h-s*10,s*10].map(v=>fr(Math.round(v*100)/100)),i=>fr(r+i)),`${f==='sin'?'opposé':'adjacent'} = ${h} × ${fr(s)} = ${fr(r)}.`];});
add('3e','Arithmétique','logique','Un nombre premier a exactement deux diviseurs : 1 et lui-même. Tout entier ≥ 2 se décompose en produit de nombres premiers.',()=>{
  const ps=[2,3,5,7];const a=P(ps),b=P(ps),c=P([3,5,7,11]);const n=a*b*c;const fs=[a,b,c].sort((x,y)=>x-y).join(' × ');
  return [`Décomposition de ${n} en facteurs premiers ?`,fs,uniq(fs,[`${a*b} × ${c}`,`${a} × ${b*c}`,...(n%2===0?[`2 × ${n/2}`]:[`${c} × ${a*b}`])].filter(x=>x!==fs)),`${n} = ${fs}, et ${[...new Set([a,b,c])].join(', ')} sont premiers.`];});

/* ===================== Seconde ===================== */
add('2de','Intervalles','logique','[a ; b] : a et b inclus. ]a ; b[ : a et b exclus. Crochet tourné vers l\'extérieur = borne exclue.',()=>{
  const a=R(-6,0),b=R(2,8);const L=Math.random()<.5;const I=L?`[${fr(a)} ; ${fr(b)}[`:`]${fr(a)} ; ${fr(b)}]`;
  const good=L?fr(a):fr(b);const bads=L?[fr(b),fr(a-1),fr(b+1)]:[fr(a),fr(a-1),fr(b+1)];
  return [`Lequel de ces nombres appartient à ${I} ?`,good,bads,`${good} est une borne ${L?'incluse (crochet [ tourné vers l\'intérieur)':'incluse (crochet ] tourné vers l\'intérieur)'}.`];});
add('2de','Valeur absolue','logique','|x − a| ≤ r veut dire : la distance entre x et a est au plus r, donc x ∈ [a − r ; a + r].',()=>{
  const a=R(1,6)*P([1,-1]),r=R(1,5);const g=`[${fr(a-r)} ; ${fr(a+r)}]`;
  return [`|x ${a<0?'+ '+(-a):'− '+a}| ≤ ${r} équivaut à x ∈ ?`,g,uniq(g,[`[${fr(-a-r)} ; ${fr(-a+r)}]`,`[${fr(a)} ; ${fr(a+r)}]`,`[${fr(-r)} ; ${fr(r)}]`]),`x est à une distance d'au plus ${r} de ${fr(a)}.`];});
add('2de','Racines carrées','calc','√(a × b) = √a × √b (a, b ≥ 0). On sort les carrés parfaits : √(9 × 2) = 3√2. Attention : √(a + b) ≠ √a + √b.',()=>{
  const k=R(2,7),m=P([2,3,5,6,7]);
  return [`Simplifie √${k*k*m}`,`${k}√${m}`,uniq(`${k}√${m}`,[`${m}√${k}`,`${k*k}√${m}`,`${k}√${m*2}`]),`${k*k*m} = ${k*k} × ${m} et √${k*k} = ${k}.`];});
add('2de','Droites','calc','Coefficient directeur de (AB) : m = (yB − yA) ÷ (xB − xA).',()=>{
  const m=R(-4,4)||3,xa=R(-4,3),dx=R(1,4),ya=R(-5,5);const xb=xa+dx,yb=ya+m*dx;
  return [`A(${fr(xa)} ; ${fr(ya)}) et B(${fr(xb)} ; ${fr(yb)}). Coefficient directeur de (AB) ?`,fr(m),uniq(fr(m),[-m,dx/(m*dx),m*dx].map(v=>fr(Math.round(v*100)/100)),i=>fr(m+i)),`(${fr(yb)} − ${par(ya)}) ÷ (${fr(xb)} − ${par(xa)}) = ${fr(m*dx)} ÷ ${dx} = ${fr(m)}.`];});
add('2de','Repère','geo','Milieu de [AB] : ((xA + xB) ÷ 2 ; (yA + yB) ÷ 2).',()=>{
  const xa=R(-6,6),ya=R(-6,6),xb=R(-6,6),yb=R(-6,6);const g=`(${fr((xa+xb)/2)} ; ${fr((ya+yb)/2)})`;
  return [`Milieu de [AB] avec A(${fr(xa)} ; ${fr(ya)}) et B(${fr(xb)} ; ${fr(yb)}) ?`,g,uniq(g,[`(${fr(xa+xb)} ; ${fr(ya+yb)})`,`(${fr((xb-xa)/2)} ; ${fr((yb-ya)/2)})`,`(${fr((ya+yb)/2)} ; ${fr((xa+xb)/2)})`]),`((${fr(xa)} + ${par(xb)}) ÷ 2 ; (${fr(ya)} + ${par(yb)}) ÷ 2) = ${g}.`];});
add('2de','Repère','geo','Distance AB : on calcule l\'écart horizontal (xB − xA) et l\'écart vertical (yB − yA), puis Pythagore : AB = √(écart horizontal² + écart vertical²). Exemple : A(1 ; 1) et B(4 ; 5) : écarts 3 et 4, AB = √(9 + 16) = √25 = 5.',()=>{
  const [a,b,c]=P(TR.slice(0,5));const xa=R(-4,4),ya=R(-4,4);const xb=xa+a,yb=ya+(Math.random()<.5?b:-b);
  return [`A(${fr(xa)} ; ${fr(ya)}) et B(${fr(xb)} ; ${fr(yb)}). Distance AB ?`,fr(c),uniq(fr(c),[a+b,c*c,Math.abs(yb-ya)].map(fr),i=>fr(c+i)),`Écart horizontal : ${fr(xb)} − ${par(xa)} = ${a}. Écart vertical : ${fr(yb)} − ${par(ya)} = ${fr(yb-ya)}. AB = √(${a}² + ${Math.abs(yb-ya)}²) = √${c*c} = ${c}.`];});
add('2de','Vecteurs','geo','Coordonnées du vecteur AB : « arrivée moins départ » pour chaque coordonnée, (xB − xA ; yB − yA). Exemple : A(1 ; 2) et B(4 ; 6) donnent AB→ = (4 − 1 ; 6 − 2) = (3 ; 4).',()=>{
  const xa=R(-5,5),ya=R(-5,5),xb=xa+(R(1,6)*P([1,-1])),yb=ya+R(-6,6);const g=`(${fr(xb-xa)} ; ${fr(yb-ya)})`;
  return [`A(${fr(xa)} ; ${fr(ya)}), B(${fr(xb)} ; ${fr(yb)}). Coordonnées du vecteur AB ?`,g,uniq(g,[`(${fr(xa-xb)} ; ${fr(ya-yb)})`,`(${fr(xa+xb)} ; ${fr(ya+yb)})`,`(${fr(yb-ya)} ; ${fr(xb-xa)})`]),`(${fr(xb)} − ${par(xa)} ; ${fr(yb)} − ${par(ya)}) = ${g}.`];});
add('2de','Inéquations','calc','On peut ajouter un même nombre aux deux côtés. Multiplier ou diviser par un nombre négatif change le sens de l\'inégalité.',()=>{
  const a=-R(2,6),s=R(1,5)*P([1,-1]),b=-a*s;
  return [`Résous ${lin(a,b)} > 0`,`x < ${fr(s)}`,uniq(`x < ${fr(s)}`,[`x > ${fr(s)}`,`x < ${fr(-s)}`,`x > ${fr(-s)}`]),`${fr(a)}x > ${fr(-b)} ; on divise par ${fr(a)} (négatif), le sens change : x < ${fr(s)}.`];});
add('2de','Évolutions successives','calc','Évolutions successives : on multiplie les coefficients multiplicateurs (1 + t₁) × (1 + t₂). Les pourcentages ne s\'additionnent pas.',()=>{
  const p=P([10,20,25,30,50]);const c=(1+p/100)*(1-p/100);const t=Math.round((c-1)*10000)/100;
  return [`Un prix augmente de ${p} %, puis baisse de ${p} %. Évolution totale ?`,`${fr(t)} %`,uniq(`${fr(t)} %`,['0 %',`−${p} %`,`+${p*2} %`,`${fr(t/2)} %`]),`${fr(1+p/100)} × ${fr(1-p/100)} = ${fr(c)}, soit ${fr(t)} %.`];});
add('2de','Statistiques','calc','Médiane : on range les valeurs dans l\'ordre ; c\'est la valeur du milieu (ou la moyenne des deux du milieu si l\'effectif est pair).',()=>{
  const n=P([5,7]);let v=[];while(v.length<n){const x=R(1,30);if(!v.includes(x))v.push(x);}const s=[...v].sort((a,b)=>a-b),m=s[(n-1)/2];const mean=Math.round(v.reduce((a,b)=>a+b,0)/n*10)/10;
  return [`Valeurs : ${v.join(' ; ')}. Quelle est la médiane ?`,fr(m),uniq(fr(m),[v[(n-1)/2],mean,s[(n-1)/2+1]].map(fr),i=>fr(m+i)),`Rangées : ${s.join(' ; ')} ; la valeur du milieu (rang ${(n+1)/2}) est ${m}.`];});
add('2de','Systèmes','calc','Système x + y = S et x − y = D : en additionnant les deux lignes, 2x = S + D ; en les soustrayant, 2y = S − D.',()=>{
  const x=R(2,12),y=R(1,x-1);
  return [`x + y = ${x+y} et x − y = ${x-y}. Combien vaut x ?`,fr(x),uniq(x,[y,x+y,(x+y)/2,x-y].map(fr),i=>fr(x+i)),`On additionne : 2x = ${x+y} + ${x-y} = ${2*x}, donc x = ${x}.`];});
add('2de','Fonctions de référence','logique','Fonction carré : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[. Fonction inverse : décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[.',()=>{
  const a=R(2,9),b=R(a+1,12);const t=R(0,1);
  if(t)return [`Compare (−${a})² et (−${b})²`,`(−${a})² < (−${b})²`,[`(−${a})² > (−${b})²`,`(−${a})² = (−${b})²`],`(−${a})² = ${a*a} et (−${b})² = ${b*b}.`];
  return [`Compare 1/${a} et 1/${b}`,`1/${a} > 1/${b}`,[`1/${a} < 1/${b}`,`1/${a} = 1/${b}`],`La fonction inverse est décroissante sur ]0 ; +∞[ : ${a} < ${b} donne 1/${a} > 1/${b}.`];});

/* ===================== Première ===================== */
add('1re','Second degré','calc','ax² + bx + c : Δ = b² − 4ac. Δ > 0 : deux solutions (−b ± √Δ) ÷ 2a. Δ = 0 : une solution −b ÷ 2a. Δ < 0 : aucune solution réelle.',()=>{
  const r1=R(-6,5),r2=R(-5,6);const b=-(r1+r2),c=r1*r2,D=b*b-4*c;const t=R(0,1);const eq=`${poly([[1,'x²'],[b,'x'],[c,'']])} = 0`;
  if(t||r1===r2)return [`Discriminant de ${poly([[1,'x²'],[b,'x'],[c,'']])} ?`,fr(D),uniq(fr(D),[b*b+4*c,b-4*c,b*b-2*c].map(fr),i=>fr(D+i)),`Δ = b² − 4ac avec a = 1, b = ${fr(b)}, c = ${fr(c)} :<br>Δ = ${par(b)}² − 4 × 1 × ${par(c)} = ${b*b}${c===0?'':-4*c<0?' − '+(4*c):' + '+(-4*c)} = ${D}.`];
  const lo=Math.min(r1,r2),hi=Math.max(r1,r2);const g=`${fr(lo)} et ${fr(hi)}`;
  return [`Solutions de ${eq} ?`,g,uniq(g,[`${fr(-hi)} et ${fr(-lo)}`,`${fr(lo)} et ${fr(-hi)}`,'Aucune solution']),`Δ = ${D} = ${Math.sqrt(D)}², x = (${fr(-b)} ± ${Math.sqrt(D)}) ÷ 2, soit ${g}.`];});
add('1re','Dérivées','calc','(xⁿ)\' = n xⁿ⁻¹ ; (k)\' = 0 ; (k u)\' = k u\' ; (u + v)\' = u\' + v\'.',()=>{
  const a=R(1,5)*P([1,-1]),b=R(-6,6),c=R(-9,9),d=R(-9,9);
  const f=poly([[a,'x³'],[b,'x²'],[c,'x'],[d,'']]),g=poly([[3*a,'x²'],[2*b,'x'],[c,'']]);
  return [`f(x) = ${f}. f'(x) = ?`,g,uniq(g,[poly([[3*a,'x²'],[2*b,'x'],[c,''],[d,'']]),poly([[a,'x²'],[b,'x'],[c,'']]),poly([[3*a,'x³'],[2*b,'x²'],[c,'x']])]),'On dérive terme à terme : '+[[a,'x³',3*a,'x²'],[b,'x²',2*b,'x'],[c,'x',c,'']].filter(t=>t[0]).map(t=>`${poly([[t[0],t[1]]])} → ${poly([[t[2],t[3]]])}`).join(', ')+(d?', et la constante disparaît.':'.')];});
add('1re','Nombre dérivé','calc','Le nombre dérivé f\'(a) est la pente de la tangente en a. Tangente : y = f\'(a)(x − a) + f(a).',()=>{
  let k=R(-6,6);if(k===0)k=3;const a=R(-3,4);const v=2*a+k;
  return [`f(x) = ${poly([[1,'x²'],[k,'x']])}. Pente de la tangente en x = ${fr(a)} ?`,fr(v),uniq(fr(v),[a*a+k*a,2*a,a+k].map(fr),i=>fr(v+i)),`f'(x) = 2x ${k<0?'− '+(-k):'+ '+k}, donc f'(${fr(a)}) = ${fr(2*a)} ${k<0?'− '+(-k):'+ '+k} = ${fr(v)}.`];});
add('1re','Dérivée d\'un produit','calc','(u × v)\' = u\'v + uv\'. Avec u = x et v = eˣ : (x eˣ)\' = eˣ + x eˣ.',()=>{
  const a=R(2,6);const t=R(0,1);
  if(t)return [`f(x) = x eˣ. f'(x) = ?`,'(x + 1)eˣ',['eˣ','x eˣ','(x − 1)eˣ'],'u = x, v = eˣ : 1 × eˣ + x × eˣ = (x + 1)eˣ.'];
  const b=-R(1,6),g=poly([[2,'x'],[a+b,'']]);
  return [`f(x) = (${lin(1,a)})(${lin(1,b)}). f'(x) = ?`,g,uniq(g,[poly([[1,'x'],[a+b,'']]),'1',poly([[2,'x'],[a*b,'']])]),`u = ${lin(1,a)} et v = ${lin(1,b)}, donc u' = 1 et v' = 1.<br>u'v + uv' = 1 × (${lin(1,b)}) + (${lin(1,a)}) × 1 = ${g}.`,'(u × v)\' = u\'v + uv\' : on dérive le premier facteur en gardant le second, plus le premier facteur gardé fois la dérivée du second. Exemple : (x + 1)(x + 2) : 1 × (x + 2) + (x + 1) × 1 = 2x + 3.'];});
add('1re','Suites arithmétiques','calc','Suite arithmétique de raison r : uₙ = u₀ + n × r (on ajoute r à chaque étape).',()=>{
  const u0=R(-10,20),r=R(-5,7)||3,n=R(5,20);const v=u0+n*r;
  return [`(uₙ) arithmétique : u₀ = ${fr(u0)} et r = ${fr(r)}. u${sup(n).replace(/./g,c=>({'⁰':'₀','¹':'₁','²':'₂','³':'₃','⁴':'₄','⁵':'₅','⁶':'₆','⁷':'₇','⁸':'₈','⁹':'₉'})[c]||c)} = ?`,fr(v),uniq(fr(v),[u0+(n-1)*r,u0*r*n,u0+(n+1)*r].map(fr),i=>fr(v+i)),`u₀ + ${n} × ${par(r)} = ${fr(u0)} ${n*r<0?'− '+(-n*r):'+ '+n*r} = ${fr(v)}.`];});
add('1re','Suites géométriques','calc','Suite géométrique de raison q : uₙ = u₀ × qⁿ (on multiplie par q à chaque étape).',()=>{
  const u0=R(1,5),q=P([2,3,-2]),n=R(3,6);const v=u0*q**n;const ss=s=>String(s).replace(/./g,c=>({'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'})[c]||c);
  return [`(uₙ) géométrique : u₀ = ${u0} et q = ${fr(q)}. u${ss(n)} = ?`,fr(v),uniq(fr(v),[u0*q**(n-1),u0+n*q,u0*q*n,-v].map(fr)),`${u0} × ${par(q)}${sup(n)} = ${u0} × ${fr(q**n)} = ${fr(v)}.`];});
add('1re','Produit scalaire','geo','<b>Produit scalaire en coordonnées</b> : on multiplie les abscisses entre elles, puis les ordonnées entre elles, et on additionne les deux résultats : u→(x ; y) · v→(x\' ; y\') = x × x\' + y × y\'. Exemple : u→(2 ; 3) et v→(4 ; 1) donnent 2 × 4 + 3 × 1 = 8 + 3 = 11.',()=>{
  const nz=()=>{let x;do{x=R(-5,5);}while(x===0);return x;},a=nz(),b=nz(),c=nz(),d=nz();const v=a*c+b*d;
  return [`u→(${fr(a)} ; ${fr(b)}) et v→(${fr(c)} ; ${fr(d)}). Combien vaut u→ · v→ ?`,fr(v),uniq(fr(v),[-v,a*c-b*d,a*b+c*d,(a+c)*(b+d)].map(fr),i=>fr(v+i)),`On multiplie les abscisses : ${par(a)} × ${par(c)} = ${fr(a*c)}.<br>On multiplie les ordonnées : ${par(b)} × ${par(d)} = ${fr(b*d)}.<br>On additionne : ${fr(a*c)} ${b*d<0?'− '+(-b*d):'+ '+b*d} = ${fr(v)}.`];});
add('1re','Probabilités conditionnelles','logique','Probabilité de A sachant B : P_B(A) = P(A ∩ B) ÷ P(B).',()=>{
  const pb=P([0.4,0.5,0.6,0.8]),r=P([0.25,0.5,0.75]);const pab=Math.round(pb*r*100)/100;
  return [`P(B) = ${fr(pb)} et P(A ∩ B) = ${fr(pab)}. P_B(A) = ?`,fr(r),uniq(fr(r),[pab*pb,pb-pab,pab+pb].map(v=>fr(Math.round(v*1000)/1000)),i=>fr(r+i/10)),`${fr(pab)} ÷ ${fr(pb)} = ${fr(r)}.`];});
add('1re','Exponentielle','calc','eᵃ × eᵇ = eᵃ⁺ᵇ ; eᵃ ÷ eᵇ = eᵃ⁻ᵇ ; (eᵃ)ⁿ = eⁿᵃ ; e⁰ = 1 ; eˣ > 0 pour tout x.',()=>{
  const a=R(2,7),t=R(0,2);let b=R(2,6);if(a===2&&b===2)b=3;
  if(t===0)return [`e${sup(a)} × e${sup(b)} = ?`,`e${sup(a+b)}`,uniq(`e${sup(a+b)}`,[`e${sup(a*b)}`,`e${sup(a)} + e${sup(b)}`,`2e${sup(a+b)}`]),`On ajoute les exposants : ${a} + ${b} = ${a+b}.`];
  if(t===1)return [`(e${sup(a)})${sup(b)} = ?`,`e${sup(a*b)}`,uniq(`e${sup(a*b)}`,[`e${sup(a+b)}`,`e${sup(a**b>99?a+b+1:a**b)}`,`${b}e${sup(a)}`]),`On multiplie les exposants : ${a} × ${b} = ${a*b}.`];
  return [`e${sup(a+b)} ÷ e${sup(b)} = ?`,`e${sup(a)}`,uniq(`e${sup(a)}`,[`e${sup(a+2*b)}`,`e${sup((a+b)*b)}`,`e`]),`On soustrait les exposants : ${a+b} − ${b} = ${a}.`];});
add('1re','Trigonométrie','calc','À connaître : cos 0 = 1 ; cos(π/6) = √3/2 ; cos(π/4) = √2/2 ; cos(π/3) = 1/2 ; cos(π/2) = 0. Le sinus prend les mêmes valeurs dans l\'ordre inverse.',()=>{
  const T=[['π/6','√3/2','1/2'],['π/4','√2/2','√2/2'],['π/3','1/2','√3/2'],['π/2','0','1'],['0','1','0']];const r=P(T),f=P(['cos','sin']);const g=f==='cos'?r[1]:r[2];
  return [`${f}(${r[0]}) = ?`,g,uniq(g,['1/2','√2/2','√3/2','0','1','−1/2']),`Sur le cercle trigonométrique, l'angle ${r[0]} a pour coordonnées (${r[1]} ; ${r[2]}).`];});
add('1re','Variable aléatoire','logique','Espérance : E(X) = somme des xᵢ × P(X = xᵢ). C\'est la moyenne des gains sur un grand nombre de parties.',()=>{
  const g1=P([10,20,4,6]),p1=P([0.1,0.2,0.25,0.5]),g2=-P([1,2]),p2=1-p1;const e=Math.round((g1*p1+g2*p2)*100)/100;
  return [`On gagne ${g1} € avec probabilité ${fr(p1)} et on perd ${-g2} € sinon. E(X) = ?`,`${fr(e)} €`,uniq(`${fr(e)} €`,[g1*p1,g1+g2,(g1+g2)/2,g1*p1-g2*p2].map(v=>`${fr(Math.round(v*100)/100)} €`)),`${g1} × ${fr(p1)} + ${par(g2)} × ${fr(p2)} = ${fr(g1*p1)} ${g2*p2<0?'− '+fr(-g2*p2):'+ '+fr(g2*p2)} = ${fr(e)} €.`];});

/* ===================== Terminale ===================== */
add('Tle','Logarithme','calc','ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a ; ln(eˣ) = x ; eˣ = k ⇔ x = ln k (k > 0).',()=>{
  const t=R(0,3),a=R(2,9),n=R(2,5);
  if(t===0)return [`ln(e${sup(n)}) = ?`,fr(n),uniq(fr(n),[`e${sup(n)}`,`${n}e`,'1'],i=>fr(n+i)),`ln et exp se défont : ln(eˣ) = x.`];
  if(t===1)return [`Résous eˣ = ${a}`,`x = ln ${a}`,[`x = e${sup(a)}`,`x = ${a}/e`,`x = ln ${a} − 1`],`On applique ln des deux côtés : x = ln ${a}.`];
  if(t===2)return [`ln ${a} + ln ${n} = ?`,`ln ${a*n}`,uniq(`ln ${a*n}`,[`ln ${a+n}`,`ln ${a} × ln ${n}`,`${a+n} ln 2`]),`ln a + ln b = ln(ab) : ln(${a} × ${n}) = ln ${a*n}.`];
  return [`ln(${a}${sup(n)}) = ?`,`${n} ln ${a}`,uniq(`${n} ln ${a}`,[`ln ${a*n}`,`(ln ${a})${sup(n)}`,`${a} ln ${n}`]),`ln(aⁿ) = n ln a.`];});
add('Tle','Limites','calc','En +∞ ou −∞, un quotient de polynômes se comporte comme le quotient de ses termes de plus haut degré.',()=>{
  const a=R(1,7),b=R(1,5),c=R(1,9)*P([1,-1]),d=R(1,9)*P([1,-1]);const t=R(0,1);
  if(t)return [`Limite en +∞ de (${a}x² ${c<0?'− '+(-c):'+ '+c}) ÷ (${b}x² ${d<0?'− '+(-d):'+ '+d}) ?`,fq(a,b),uniq(fq(a,b),['+∞','0',fq(c,d||1),fq(b,a)]),`On garde les termes de plus haut degré : ${a}x² ÷ ${b}x² = ${fq(a,b)}.`];
  return [`Limite en +∞ de (${a}x ${c<0?'− '+(-c):'+ '+c}) ÷ (${b}x² ${d<0?'− '+(-d):'+ '+d}) ?`,'0',uniq('0',['+∞',fq(a,b),'1']),`${a}x ÷ ${b}x² = ${a}/(${b}x), qui tend vers 0.`];});
add('Tle','Primitives','calc','Une primitive de xⁿ est xⁿ⁺¹ ÷ (n + 1). Une primitive de eˣ est eˣ, de 1/x (x > 0) est ln x.',()=>{
  const a=3*R(1,3),b=2*R(1,4);const F=poly([[a/3,'x³'],[b/2,'x²']]);
  return [`Une primitive de f(x) = ${poly([[a,'x²'],[b,'x']])} ?`,F,uniq(F,[poly([[2*a,'x'],[b,'']]),poly([[a,'x³'],[b,'x²']]),poly([[a/3,'x³'],[b,'x²']])]),`${a}x² → ${a} × x³/3 = ${fr(a/3)}x³ et ${b}x → ${b} × x²/2 = ${fr(b/2)}x².`];});
add('Tle','Intégrales','calc','∫ de a à b de f(x) dx = F(b) − F(a), où F est une primitive de f.',()=>{
  const k=R(1,4),m=R(1,3),c=R(0,5);const v=m*k*k+c*k;// f=2m x + c on [0,k]
  return [`∫ de 0 à ${k} de (${lin(2*m,c)}) dx = ?`,fr(v),uniq(fr(v),[2*m*k+c,2*m*k*k+c*k,m*k*k].map(fr),i=>fr(v+i)),`F(x) = ${poly([[m,'x²'],[c,'x']])} ; F(${k}) − F(0) = ${fr(v)}.`];});
add('Tle','Loi binomiale','logique','X suit B(n ; p) : P(X = k) = C(n ; k) × pᵏ × (1 − p)ⁿ⁻ᵏ. Espérance E(X) = n × p.',()=>{
  const t=R(0,1);
  if(t){const n=P([10,20,50,100]),p=P([0.1,0.2,0.3,0.5]);return [`X suit B(${n} ; ${fr(p)}). E(X) = ?`,fr(n*p),uniq(fr(n*p),[n*p*(1-p),n+p,n*(1-p)].map(v=>fr(Math.round(v*100)/100))),`E(X) = n × p = ${n} × ${fr(p)} = ${fr(n*p)}.`,'Si X suit la loi binomiale B(n ; p) (n essais, probabilité p de succès), le nombre moyen de succès est E(X) = n × p. Exemple : 20 lancers d\'un dé, p = 1/6 : E(X) = 20/6 ≈ 3,3.'];}
  const n=3,k=R(0,3);const C=[1,3,3,1][k];return [`On lance 3 fois une pièce. P(obtenir exactement ${k} pile${k>1?'s':''}) ?`,fq(C,8),uniq(fq(C,8),['1/2','1/3',fq(C+1,8),'1/8','3/8']),`${C} façon${C>1?'s':''} d\'obtenir exactement ${k} pile${k>1?'s':''} sur 8 résultats possibles (chacun de probabilité (1/2)³ = 1/8) : ${C}/8.`,'Avec une pièce lancée 3 fois, il y a 2 × 2 × 2 = 8 résultats, tous de même probabilité 1/8. On compte ceux qui conviennent. Exemple : exactement 1 pile → PFF, FPF, FFP : 3/8.'];});
add('Tle','Dénombrement','logique','Nombre de façons de choisir k objets parmi n (sans ordre) : C(n ; k). En particulier C(n ; 2) = n(n − 1) ÷ 2. Avec ordre : n × (n − 1) × …',()=>{
  const n=R(5,12),t=R(0,1);
  if(t)return [`Combien de façons de choisir 2 délégués parmi ${n} élèves ?`,fr(n*(n-1)/2),uniq(fr(n*(n-1)/2),[n*(n-1),2*n,n*n].map(fr)),`C(${n} ; 2) = ${n} × ${n-1} ÷ 2 = ${n*(n-1)/2}.`];
  return [`Combien de podiums (1er, 2e, 3e) possibles avec ${n} coureurs ?`,fr(n*(n-1)*(n-2)),uniq(fr(n*(n-1)*(n-2)),[n*(n-1)*(n-2)/6,n**3,3*n].map(fr)),`${n} choix pour le 1er, ${n-1} pour le 2e, ${n-2} pour le 3e : ${n} × ${n-1} × ${n-2} = ${n*(n-1)*(n-2)}.`];});
add('Tle','Dérivées composées','calc','(eᵘ)\' = u\' eᵘ ; (ln u)\' = u\' ÷ u ; (uⁿ)\' = n u\' uⁿ⁻¹.',()=>{
  const a=R(2,6),b=R(1,9),t=R(0,1);
  if(t)return [`f(x) = e${sup(a+'x')}. f'(x) = ?`,`${a}e${sup(a+'x')}`,[`e${sup(a+'x')}`,`${a}x e${sup(a+'x')}`,`e${sup(a)}`],`u = ${a}x, u' = ${a} : f'(x) = ${a}e${sup(a+'x')}.`];
  return [`f(x) = ln(${a}x + ${b}), x > 0. f'(x) = ?`,`${a}/(${a}x + ${b})`,[`1/(${a}x + ${b})`,`${a}x + ${b}`,`ln ${a}`],`u = ${a}x + ${b}, u' = ${a} : f'(x) = ${a}/(${a}x + ${b}).`];});
add('Tle','Limites de suites','logique','qⁿ tend vers 0 si −1 < q < 1 ; vers +∞ si q > 1 ; reste égal à 1 si q = 1.',()=>{
  const q=P([0.5,0.9,0.2,1.1,2,1.5,0.99]);const g=q<1?'0':'+∞';
  return [`Limite de ${fr(q)}${sup('n')} quand n → +∞ ?`,g,uniq(g,['0','+∞','1',fr(q)]),q<1?`${fr(q)} est entre −1 et 1 : les puissances deviennent de plus en plus petites.`:`${fr(q)} > 1 : les puissances grandissent sans limite.`];});
add('Tle','Convexité','logique','f est convexe là où f\'\' ≥ 0 (courbe au-dessus de ses tangentes) et concave là où f\'\' ≤ 0. Un point d\'inflexion est un point où f\'\' change de signe.',()=>{
  let b=R(-6,6);if(b===0)b=-3;const a=R(1,4);// f''(x)=6a x + 2b -> root -b/(3a)
  const r=fq(-b,3*a);
  return [`f(x) = ${poly([[a,'x³'],[b,'x²']])}. Abscisse du point d'inflexion ?`,r,uniq(r,[fq(b,3*a),fq(-b,a),'0',fq(-2*b,3*a)]),`f''(x) = ${poly([[6*a,'x'],[2*b,'']])}, qui s'annule et change de signe en x = ${r}.`];});

window.FILPROG=G;
})();
