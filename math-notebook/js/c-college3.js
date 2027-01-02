/* =====================================================================
   COLLÈGE 4e-3e — séquences RÉDIGÉES avec variantes (nouveaux nombres à chaque fois),
   nombres choisis pour le calcul de tête, schéma dès qu'une figure est nécessaire.
   ===================================================================== */
(function(){
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const gc=(a,b)=>b?gc(b,a%b):Math.abs(a);
const F=(a,b)=>df(a,b);
const FS=(a,b)=>{const g=gc(a,b);const s=(a<0)!==(b<0)?'-':'';a=Math.abs(a)/g;b=Math.abs(b)/g;return b===1?s+a:s+df(a,b);};
const N=x=>String(Math.round(x*1000)/1000).replace('.','{,}');
const T=x=>String(Math.round(x*1000)/1000).replace('.',',');
const P=x=>x<0?`(${x})`:String(x);
const sg=x=>x<0?`- ${-x}`:`+ ${x}`;
const uniq=(good,arr)=>arr.filter((x,i)=>x[0]!==good&&arr.findIndex(y=>y[0]===x[0])===i);
const I=(q,a,s,h)=>({q,a:typeof a==='number'?String(Math.round(a*1e6)/1e6).replace('.','{,}'):String(a),t:'input',s,h});
const C=(q,a,d,s,h)=>({q,a,d:uniq(a,d),s,h});
const YN=(q,yes,whyNo,whyYes,s)=>({q,a:B(yes?'Oui':'Non'),d:[[B(yes?'Non':'Oui'),yes?whyNo:whyYes]],s});
const TRIPLES=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,6,10],[4,3,5],[30,40,50]];

/* ---------- schémas SVG ---------- */
const COL='#1e1b4b',HL='#7c3aed';
function lab(x,y,t,c){return `<text x="${x}" y="${y}" font-size="17" font-weight="800" fill="${c||'#0f766e'}" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif">${t}</text>`;}
function wrap(inner,w,h){return `<div style="text-align:center;margin:4px 0 8px"><svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:300px;height:auto">${inner}</svg></div>`;}
/* triangle rectangle en A (A en bas à gauche, B en haut, C à droite) ; s = {AB,AC,BC} libellés ; ang = 'B'|'C' pour marquer un angle */
function rt(s,ang,angLab){const A=[50,175],Bp=[50,35],Cp=[250,175];
  let g=`<polygon points="${A} ${Bp} ${Cp}" fill="#f4f2fb" stroke="${COL}" stroke-width="3" stroke-linejoin="round"/><rect x="50" y="159" width="16" height="16" fill="none" stroke="${COL}" stroke-width="2"/>`;
  g+=lab(36,188,'A',COL)+lab(36,26,'B',COL)+lab(264,188,'C',COL);
  if(s.AB!=null)g+=lab(26,105,s.AB,s.AB==='?'?HL:null);
  if(s.AC!=null)g+=lab(150,196,s.AC,s.AC==='?'?HL:null);
  if(s.BC!=null)g+=lab(165,92,s.BC,s.BC==='?'?HL:null);
  if(ang==='B')g+=`<path d="M50 63 A28 28 0 0 0 72 50" fill="none" stroke="#ea580c" stroke-width="3"/>`+lab(80,72,angLab||'',  '#ea580c');
  if(ang==='C')g+=`<path d="M214 175 A36 36 0 0 0 220 155" fill="none" stroke="#ea580c" stroke-width="3"/>`+lab(196,160,angLab||'','#ea580c');
  return wrap(g,290,210);}
/* configuration de Thalès : A en haut, M sur [AB], N sur [AC], (MN) // (BC) ; s = libellés de AM, MB, AN, NC, MN, BC */
function th(s){const A=[150,20],Bq=[30,190],Cq=[270,190],t=.45,M=[A[0]+t*(Bq[0]-A[0]),A[1]+t*(Bq[1]-A[1])],Nn=[A[0]+t*(Cq[0]-A[0]),A[1]+t*(Cq[1]-A[1])];
  let g=`<polygon points="${A} ${Bq} ${Cq}" fill="#f4f2fb" stroke="${COL}" stroke-width="3" stroke-linejoin="round"/><line x1="${M[0]}" y1="${M[1]}" x2="${Nn[0]}" y2="${Nn[1]}" stroke="${COL}" stroke-width="3"/>`;
  g+=lab(150,8,'A',COL)+lab(18,200,'B',COL)+lab(282,200,'C',COL)+lab(M[0]-14,M[1]-2,'M',COL)+lab(Nn[0]+14,Nn[1]-2,'N',COL);
  const c=v=>v==='?'?HL:null;
  if(s.AM!=null)g+=lab((A[0]+M[0])/2-18,(A[1]+M[1])/2-4,s.AM,c(s.AM));
  if(s.MB!=null)g+=lab((M[0]+Bq[0])/2-18,(M[1]+Bq[1])/2-4,s.MB,c(s.MB));
  if(s.AN!=null)g+=lab((A[0]+Nn[0])/2+18,(A[1]+Nn[1])/2-4,s.AN,c(s.AN));
  if(s.NC!=null)g+=lab((Nn[0]+Cq[0])/2+18,(Nn[1]+Cq[1])/2-4,s.NC,c(s.NC));
  if(s.MN!=null)g+=lab(150,M[1]+16,s.MN,c(s.MN));
  if(s.BC!=null)g+=lab(150,208,s.BC,c(s.BC));
  return wrap(g,300,222);}
function rect(L,l,d){let g=`<rect x="40" y="40" width="210" height="120" fill="#f4f2fb" stroke="${COL}" stroke-width="3"/><line x1="40" y1="160" x2="250" y2="40" stroke="${COL}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  g+=lab(145,178,L)+lab(24,100,l)+lab(150,88,d,d==='?'?HL:null);return wrap(g,290,190);}

const V3={},NOTS={};
function mk(id,title,hook,rule,gens){V3[id]={};gens.forEach((g,i)=>{if(g)V3[id][i]=g;});NOTS[id]={id,title,hook,rule,seq:gens.map(g=>g())};}

/* ===== 4e ===== */
mk('mr1','Multiplier et diviser des relatifs',`<p>(−3) × (−4) : positif ou négatif ?</p>`,
 `<div class="legend"><div>Règle des signes : deux signes <b>identiques</b> → résultat <b>positif</b> ; deux signes <b>différents</b> → <b>négatif</b>.</div><div>Avec plusieurs facteurs : un nombre <b>pair</b> de signes − → positif, <b>impair</b> → négatif.</div><div>(−3)² = 9 mais −3² = −9.</div></div>`,[
 ()=>{const a=rr(2,9),b=rr(2,9);return C(`$(-${a})\\times${b}$ ?`,`-${a*b}`,[[String(a*b),`Signes différents (− et +) : le résultat est négatif.`],[`-${a+b}`,`On multiplie, on n'additionne pas : ${a} × ${b} = ${a*b}.`]],[['Signes','− × + → −'],['Nombres',`${a} × ${b} = ${a*b}`]]);},
 ()=>{const a=rr(2,9),b=rr(2,9);return I(`$(-${a})\\times(-${b})$ ?`,a*b,[['Signes','− × − → +'],['Nombres',`${a} × ${b} = ${a*b}`]]);},
 ()=>{const a=rr(2,9),b=rr(2,9),s1=pk([1,-1]),s2=s1===1?-1:pk([1,-1]);const x=s1*a*b,y=s2*b;return I(`$${P(x)}\\div${P(y)}$ ?`,x/y,[['Signes',`${x<0?'−':'+'} ÷ ${y<0?'−':'+'} → ${x/y<0?'−':'+'}`],['Nombres',`${a*b} ÷ ${b} = ${a}`]]);},
 ()=>{const n=pk([3,4]),f=Array.from({length:n},()=>rr(1,3));const v=f.reduce((p,x)=>p*x,1)*(n%2?-1:1);return C(`$${f.map(x=>`(-${x})`).join('\\times')}$ ?`,String(v),[[String(-v),`${n} signes − : un nombre ${n%2?'impair':'pair'} de signes −, donc le résultat est ${n%2?'négatif':'positif'}.`]],[['Compter les −',`${n} → ${n%2?'négatif':'positif'}`],['Nombres',`${f.join(' × ')} = ${Math.abs(v)}`]]);},
 ()=>{const a=rr(2,6),b=rr(2,6),c=rr(1,9);return I(`$(-${a})\\times${b}+${c}$ ?`,-a*b+c,[['× d\'abord',`(−${a}) × ${b} = −${a*b}`],['Puis',`−${a*b} + ${c} = ${c-a*b}`]]);},
 ()=>{const a=rr(2,9);return C(`$(-${a})^2$ ?`,String(a*a),[[`-${a*a}`,`(−${a})² = (−${a}) × (−${a}) : deux signes −, le résultat est positif. Attention : −${a}², sans parenthèses, vaut −${a*a}.`],[String(2*a),`Le carré, c'est multiplier par lui-même, pas par 2.`]],[['Carré',`(−${a}) × (−${a})`],['Signes','− × − → +']]);},
 ()=>{const a=rr(1,4),b=rr(2,4),c=rr(2,3);return I(`$(-${a})\\times(-${b})\\times(-${c})$ ?`,-a*b*c,[['3 signes −','impair → négatif'],['Nombres',`${a} × ${b} × ${c} = ${a*b*c}`]]);},
 ()=>{const b=rr(2,4),c=rr(2,4),a=b*rr(2,4);return I(`$(-${a})\\div(-${b})\\times(-${c})$ ?`,-(a/b)*c,[['De gauche à droite',`(−${a}) ÷ (−${b}) = ${a/b}`],['Puis',`${a/b} × (−${c}) = ${-(a/b)*c}`]]);},
]);

mk('pu1','Le sens des puissances',`<p>2⁵ ou 5² : lequel est le plus grand ?</p>`,
 `<div class="legend"><div>$a^n = a\\times a\\times\\dots\\times a$ ($n$ facteurs). $2^3=2\\times2\\times2=8$ (et non 2 × 3).</div><div>$a^1=a$, $a^0=1$. $10^n$ = 1 suivi de $n$ zéros ; $10^{-n}$ = 0,0…01 ($n$ chiffres après la virgule).</div><div>$(-2)^3=-8$, $(-2)^4=16$.</div></div>`,[
 ()=>{const [a,n]=pk([[2,3],[3,2],[2,4],[5,2],[4,2],[3,3]]);return C(`$${a}^${n}$ ?`,String(a**n),[[String(a*n),`${a}^${n} n'est pas ${a} × ${n} : c'est ${Array(n).fill(a).join(' × ')}.`],[String(n**a),`C'est ${n}^${a}, dans l'autre sens.`]],[['Sens',Array(n).fill(a).join(' × ')],['Calcul',`${a**n}`]]);},
 ()=>{const [a,n]=pk([[2,5],[2,6],[3,4],[4,3],[5,3],[10,4],[3,3],[6,2],[7,2],[9,2]]);return I(`$${a}^${n}$ ?`,a**n,[['Sens',Array(n).fill(a).join(' × ')],['Calcul',`${a**n}`]]);},
 ()=>{const n=rr(3,6);return C(`$10^${n}$ ?`,String(10**n).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'),[[String(10*n),`Ce n'est pas 10 × ${n} : c'est 1 suivi de ${n} zéros.`],[String(10**(n-1)).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'),`Il faut ${n} zéros, pas ${n-1}.`]],[['Règle',`1 suivi de ${n} zéros`]]);},
 ()=>{const a=rr(2,12);return C(`$${a}^0$ ?`,'1',[['0','Tout nombre (non nul) à la puissance 0 vaut 1 : par exemple 5³ ÷ 5³ = 5⁰ = 1.'],[String(a),`${a}^1 = ${a}, mais ${a}^0 = 1.`]],[['Règle','a⁰ = 1']]);},
 ()=>{const n=rr(2,5);const v=(-2)**n;return I(`$(-2)^${n}$ ?`,v,[['Sens',Array(n).fill('(−2)').join(' × ')],['Signe',`${n} signes − : ${n%2?'impair → négatif':'pair → positif'}`],['Résultat',`${v}`]]);},
 ()=>{const n=rr(1,3);const v='0{,}'+'0'.repeat(n-1)+'1';return C(`$10^{-${n}}$ ?`,v,[[`-${10**n}`,`Un exposant négatif ne rend pas le nombre négatif : 10^{−${n}} = 1 ÷ 10^${n}.`],['0{,}'+'0'.repeat(n)+'1',`Il faut ${n} chiffre${n>1?'s':''} après la virgule.`]],[['Sens',`1 ÷ ${10**n}`],['Résultat',v.replace('{,}',',')]]);},
 ()=>{const [x,y]=pk([[[2,5],[5,2]],[[3,2],[2,3]],[[3,3],[5,2]],[[2,6],[6,2]],[[10,2],[2,6]]]);const v1=x[0]**x[1],v2=y[0]**y[1],G=v1>v2?x:y,L=v1>v2?y:x;return C(`Le plus grand : $${x[0]}^${x[1]}$ ou $${y[0]}^${y[1]}$ ?`,`${G[0]}^${G[1]}`,[[`${L[0]}^${L[1]}`,`${x[0]}^${x[1]} = ${v1} et ${y[0]}^${y[1]} = ${v2}.`]],[['Calculer',`${v1} et ${v2}`]]);},
 ()=>{const a=rr(2,9);return C(`$${a}^1$ ?`,String(a),[['1',`a¹ = a : un seul facteur. C'est a⁰ qui vaut 1.`],['0','a¹ = a.']]);},
]);

mk('pu2','Calculer avec les puissances',`<p>2³ × 2⁴ = 2⁷ ou 2¹² ?</p>`,
 `<div class="legend"><div>$a^m\\times a^n=a^{m+n}$ (on <b>ajoute</b> les exposants).</div><div>$a^m\\div a^n=a^{m-n}$. $(a^m)^n=a^{m\\times n}$.</div><div>$a^n\\times b^n=(a\\times b)^n$ : $2^3\\times5^3=10^3$.</div></div>`,[
 ()=>{const a=rr(2,7),m=rr(2,5),n=rr(2,5);return C(`$${a}^${m}\\times${a}^${n}$ ?`,`${a}^{${m+n}}`,[[`${a}^{${m*n}}`,`On a multiplié les exposants. ${a}^${m} × ${a}^${n}, c'est ${m} facteurs ${a} puis ${n} autres : ${m+n} en tout.`],[`${a*a}^{${m+n}}`,'La base reste la même : on n\'a pas multiplié les bases.']],[['Compter les facteurs',`${m} + ${n} = ${m+n}`]]);},
 ()=>{const a=rr(2,7),n=rr(2,3),m=n+rr(2,4);return C(`$${a}^${m}\\div${a}^${n}$ ?`,`${a}^{${m-n}}`,[[`${a}^{${m+n}}`,`On n'ajoute pas les exposants : pour une division, on les soustrait. ${m} facteurs en haut, ${n} en bas : il en reste ${m-n}.`],[`1^{${m-n}}`,'La base reste la même.']],[['Simplifier',`${m} − ${n} = ${m-n}`]]);},
 ()=>{const a=rr(2,5),m=rr(2,4),n=rr(3,5);return C(`$(${a}^${m})^${n}$ ?`,`${a}^{${m*n}}`,[[`${a}^{${m+n}}`,`(${a}^${m})^${n} = ${Array(n).fill(a+'^'+m).join(' × ')} : ${n} fois ${m} facteurs, soit ${m*n}.`]],[['Règle',`${m} × ${n} = ${m*n}`]]);},
 ()=>{const a=rr(2,8),b=rr(2,8);return I(`$10^${a}\\times10^${b}=10^{?}$`,a+b,[['On ajoute les exposants',`${a} + ${b} = ${a+b}`]]);},
 ()=>{const a=rr(2,6),b=rr(1,8);return I(`$10^${a}\\div10^${b}=10^{?}$`,a-b,[['On soustrait les exposants',`${a} − ${b} = ${a-b}`]]);},
 ()=>{const [x,y]=pk([[2,5],[4,25],[5,20],[2,50]]),n=rr(2,4);return C(`$${x}^${n}\\times${y}^${n}$ ?`,`${x*y}^${n}`,[[`${x*y}^{${2*n}}`,`Même exposant : on multiplie les bases, l'exposant ne change pas.`],[`${x+y}^${n}`,'On multiplie les bases, on ne les additionne pas.']],[['Règle',`(${x} × ${y})^${n} = ${x*y}^${n}`]]);},
 ()=>{const a=rr(2,5),b=rr(2,4),c=rr(1,3);return I(`$x^${a}\\times x^${b}\\div x^${c}=x^{?}$`,a+b-c,[['Produit',`${a} + ${b} = ${a+b}`],['Quotient',`${a+b} − ${c} = ${a+b-c}`]]);},
 ()=>{const n=pk([2,3,4,5]);return C(`$2^{${3*n}}$ s'écrit aussi…`,`8^${n}`,[[`6^${n}`,`8 = 2³, donc 8^${n} = (2³)^${n} = 2^{${3*n}}.`],[`2^${n}\\times3`,'(2³)^n = 2^{3n} : l\'exposant se multiplie.']],[['8 = 2³',`(2³)^${n} = 2^{${3*n}}`]]);},
]);

mk('pu3','Puissances de 10 et écriture scientifique',`<p>Comment écrire 0,005 en écriture scientifique ?</p>`,
 `<div class="legend"><div>× 10ⁿ : la virgule se déplace de $n$ rangs vers la droite ; ÷ 10ⁿ : vers la gauche.</div><div>Écriture scientifique : $a\\times10^n$ avec <b>1 ≤ a &lt; 10</b>. 3 000 = 3 × 10³ ; 0,005 = 5 × 10⁻³.</div></div>`,[
 ()=>{const d=rr(11,99)/10,n=rr(1,3);return I(`$${N(d)}\\times10^${n}$ ?`,d*10**n,[['Virgule',`décalée de ${n} rang${n>1?'s':''} vers la droite`],['Résultat',T(d*10**n)]]);},
 ()=>{const v=rr(12,98)*100,n=pk([1,2]);return I(`$${String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,')}\\div10^${n}$ ?`,v/10**n,[['Virgule',`décalée de ${n} rang${n>1?'s':''} vers la gauche`],['Résultat',T(v/10**n)]]);},
 ()=>{const a=rr(2,9),n=rr(3,6);const v=String(a*10**n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');return C(`Écriture scientifique de ${v} ?`,`${a}\\times10^${n}`,[[`${a*10}\\times10^${n-1}`,`C'est égal, mais pas scientifique : le premier nombre doit être entre 1 et 10.`],[`${a}\\times10^${n+1}`,`Compte les zéros : ${n}.`]],[['Premier nombre',`${a} (entre 1 et 10)`],['Exposant',`${n} zéros → 10^${n}`]]);},
 ()=>{const a=rr(2,9),n=rr(2,4);const v='0,'+'0'.repeat(n-1)+a;return C(`Écriture scientifique de ${v} ?`,`${a}\\times10^{-${n}}`,[[`${a}\\times10^{${n}}`,`Le nombre est plus petit que 1 : l'exposant est négatif.`],[`${a}\\times10^{-${n-1}}`,`Il faut décaler la virgule de ${n} rangs pour obtenir ${a}.`]],[['Décaler la virgule',`${n} rangs vers la droite → ${a}`],['Exposant',`−${n}`]]);},
 ()=>{const a=rr(11,99)/10,n=rr(3,5);const v=Math.round(a*10**n);const f=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');return C(`$${N(a)}\\times10^${n}$ ?`,f(v),[[f(v/10),`Il faut décaler la virgule de ${n} rangs, pas ${n-1}.`],[f(v*10),`Décalage de ${n} rangs, pas ${n+1}.`]],[['Virgule',`${n} rangs vers la droite`]]);},
 ()=>{const a=pk([1,3,4]),b=rr(2,2),m=rr(2,5),n=rr(3,5);return C(`$(${a}\\times10^${m})\\times(${b}\\times10^${n})$ ?`,`${a*b}\\times10^{${m+n}}`,[[`${a*b}\\times10^{${m*n}}`,'Les exposants s\'ajoutent : 10^m × 10^n = 10^{m+n}.'],[`${a+b}\\times10^{${m+n}}`,'On multiplie les nombres devant, on ne les additionne pas.']],[['Nombres',`${a} × ${b} = ${a*b}`],['Puissances',`10^{${m}+${n}} = 10^{${m+n}}`]]);},
 ()=>{const a=rr(11,99),n=rr(3,5);return C('Lequel est en écriture scientifique ?',`${N(a/10)}\\times10^${n}`,[[`${a}\\times10^{${n-1}}`,`${a} n'est pas entre 1 et 10.`],[`${N(a/100)}\\times10^{${n+1}}`,`${T(a/100)} est plus petit que 1.`]],[['Règle','1 ≤ premier nombre < 10']]);},
 ()=>{const a=rr(2,9),b=rr(2,9),n=rr(3,6);return C(`Le plus grand : $${a}\\times10^${n}$ ou $${b}\\times10^{${n-1}}$ ?`,`${a}\\times10^${n}`,[[`${b}\\times10^{${n-1}}`,`On compare d'abord les exposants : 10^${n} est 10 fois plus grand que 10^${n-1}.`]],[['Comparer les exposants',`${n} > ${n-1}`]]);},
]);

mk('rc1','La racine carrée',`<p>√(9 + 16) = 7 ?</p>`,
 `<div class="legend"><div>$\\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : $\\sqrt{49}=7$.</div><div>$(\\sqrt{a})^2=a$ ; $\\sqrt{a\\times b}=\\sqrt a\\times\\sqrt b$.</div><div>⚠️ $\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b$ : $\\sqrt{9+16}=\\sqrt{25}=5$.</div></div>`,[
 ()=>{const a=rr(2,12);return I(`$\\sqrt{${a*a}}$ ?`,a,[['Quel nombre au carré donne '+a*a+' ?',`${a} × ${a} = ${a*a}`]]);},
 ()=>{const [a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13]]);return C(`$\\sqrt{${a*a}+${b*b}}$ ?`,String(c),[[String(a+b),`On n'a pas le droit de séparer : √(${a*a} + ${b*b}) ≠ √${a*a} + √${b*b}. On additionne d'abord : ${a*a+b*b}.`]],[['Sous la racine',`${a*a} + ${b*b} = ${c*c}`],['Racine',`√${c*c} = ${c}`]]);},
 ()=>{let n;do{n=rr(10,99);}while(Number.isInteger(Math.sqrt(n)));const k=Math.floor(Math.sqrt(n));return C(`$\\sqrt{${n}}$ est compris entre…`,`${B(k+' et '+(k+1))}`,[[B((k-1)+' et '+k),`${k}² = ${k*k} ≤ ${n}.`],[B((k+1)+' et '+(k+2)),`${k+1}² = ${(k+1)**2} > ${n}.`]],[['Carrés voisins',`${k}² = ${k*k} et ${k+1}² = ${(k+1)**2}`],['Donc',`${k} < √${n} < ${k+1}`]]);},
 ()=>{const a=pk([2,3,5,6,7,10,11]);return I(`$\\sqrt{${a}}\\times\\sqrt{${a}}$ ?`,a,[['Définition',`√${a} est le nombre dont le carré vaut ${a}`]]);},
 ()=>{const a=rr(2,12);return C(`Solutions de $x^2=${a*a}$ ?`,`${B(a+' et −'+a)}`,[[B(a+' seulement'),`(−${a})² = ${a*a} aussi : deux solutions.`],[B(String(a*a/2)),`On cherche le nombre dont le carré vaut ${a*a}.`]],[['Deux nombres',`${a}² = (−${a})² = ${a*a}`]]);},
 ()=>{const [a,b]=pk([[4,25],[4,9],[9,16],[25,36],[4,49],[16,25]]);return I(`$\\sqrt{${a}\\times${b}}$ ?`,Math.sqrt(a*b),[['Séparer le produit',`√${a} × √${b}`],['Calcul',`${Math.sqrt(a)} × ${Math.sqrt(b)} = ${Math.sqrt(a*b)}`]]);},
 ()=>{const a=rr(1,9);return C(`$\\sqrt{0{,}${String(a*a).padStart(2,'0')}}$ ?`,`0{,}${a}`,[[`0{,}0${a}`,`0,0${a} × 0,0${a} = 0,00${a*a}… trop petit. 0,${a} × 0,${a} = 0,${String(a*a).padStart(2,'0')}.`],[`0{,}${String(a*a).padStart(2,'0')}`,'C\'est le nombre sous la racine.']],[['Vérifier',`0,${a} × 0,${a} = 0,${String(a*a).padStart(2,'0')}`]]);},
 ()=>{const a=pk([2,3,5,7]);return C(`$(\\sqrt{${a}})^2$ ?`,String(a),[[String(a*a),'Le carré annule la racine : (√a)² = a.'],[String(2*a),'Le carré n\'est pas « fois 2 » : (√'+a+')² = √'+a+' × √'+a+' = '+a+'.']],[['Règle','(√a)² = a : le carré annule la racine'],['Ici',`(√${a})² = √${a} × √${a} = ${a}`]]);},
]);

mk('dv1','Développer',`<p>3(x + 5) = 3x + 5 ?</p>`,
 `<div class="legend"><div>$k(a+b)=ka+kb$ : on multiplie <b>chaque</b> terme.</div><div>$(a+b)(c+d)=ac+ad+bc+bd$.</div><div>$(a+b)^2=a^2+2ab+b^2$ ; $(a-b)^2=a^2-2ab+b^2$ ; $(a+b)(a-b)=a^2-b^2$.</div></div>`,[
 ()=>{const k=rr(2,9),a=rr(1,9);return C(`Développe $${k}(x+${a})$`,`${k}x+${k*a}`,[[`${k}x+${a}`,`Le ${k} multiplie aussi le ${a} : ${k} × ${a} = ${k*a}.`],[`${k+a}x`,'On ne mélange pas les x et les nombres.']],[['Distribuer',`${k} × x + ${k} × ${a}`],['Résultat',`${k}x + ${k*a}`]]);},
 ()=>{const k=rr(2,6),a=rr(1,9);return C(`Développe $-${k}(x-${a})$`,`-${k}x+${k*a}`,[[`-${k}x-${k*a}`,`(−${k}) × (−${a}) = +${k*a} : deux signes − donnent +.`],[`-${k}x-${a}`,`Le −${k} multiplie aussi le −${a}.`]],[['Distribuer',`(−${k}) × x + (−${k}) × (−${a})`],['Signes','− × − = +']]);},
 ()=>{const a=rr(1,7),b=rr(1,7);return C(`Développe $(x+${a})(x+${b})$`,`x^2+${a+b}x+${a*b}`,[[`x^2+${a*b}`,`Il manque les termes du milieu : x × ${b} et ${a} × x.`],[`x^2+${a+b}x+${a+b}`,`Le dernier terme est ${a} × ${b} = ${a*b}.`]],[['4 produits',`x², ${b}x, ${a}x, ${a*b}`],['Réduire',`x² + ${a+b}x + ${a*b}`]]);},
 ()=>{const k=rr(2,6),m=rr(2,5),a=rr(1,9),ask=pk(['x','c']);return I(`On développe $${k}(${m}x+${a})$. ${ask==='x'?'Quel est le coefficient de $x$ ?':'Quel est le nombre seul (constante) ?'}`,ask==='x'?k*m:k*a,[['Distribuer',`${k} × ${m}x + ${k} × ${a}`],['Résultat',`${k*m}x + ${k*a}`]]);},
 ()=>{const a=rr(1,9);return C(`Développe $(x+${a})^2$`,`x^2+${2*a}x+${a*a}`,[[`x^2+${a*a}`,`(x + ${a})² = (x + ${a})(x + ${a}) : il manque le double produit 2 × x × ${a} = ${2*a}x.`],[`x^2+${a}x+${a*a}`,`Le double produit vaut 2 × ${a} = ${2*a}.`]],[['Identité','(a + b)² = a² + 2ab + b²'],['Ici',`x² + ${2*a}x + ${a*a}`]]);},
 ()=>{const a=rr(1,9);return C(`Développe $(x-${a})^2$`,`x^2-${2*a}x+${a*a}`,[[`x^2-${a*a}`,`Il manque le double produit, et le dernier terme est +${a*a} (le carré est positif).`],[`x^2-${2*a}x-${a*a}`,`(−${a})² = +${a*a}.`]],[['Identité','(a − b)² = a² − 2ab + b²'],['Ici',`x² − ${2*a}x + ${a*a}`]]);},
 ()=>{const a=rr(1,9);return C(`Développe $(x+${a})(x-${a})$`,`x^2-${a*a}`,[[`x^2+${a*a}`,`${a} × (−${a}) = −${a*a}.`],[`x^2-${2*a}x-${a*a}`,`Les termes du milieu s'annulent : −${a}x + ${a}x = 0.`]],[['Identité','(a + b)(a − b) = a² − b²'],['Ici',`x² − ${a*a}`]]);},
 ()=>{const a=rr(2,4),b=rr(1,5),c=rr(2,4),d=rr(1,5);return C(`Développe et réduis $${a}(x+${b})+${c}(x-${d})$`,`${a+c}x${sg(a*b-c*d)}`.replace('+ ','+').replace('- ','-'),[[`${a+c}x${sg(a*b+c*d)}`.replace('+ ','+').replace('- ','-'),`${c} × (−${d}) = −${c*d}, pas +${c*d}.`],[`${a+c}x${sg(b-d)}`.replace('+ ','+').replace('- ','-'),'Il faut multiplier les nombres aussi.']],[['Développer',`${a}x + ${a*b} + ${c}x − ${c*d}`],['Réduire',`${a+c}x ${sg(a*b-c*d)}`]]);},
]);

mk('eq1','Équations du premier degré',`<p>Pour résoudre 3x = 12, on soustrait 3 ?</p>`,
 `<div class="legend"><div>On fait <b>la même opération des deux côtés</b> pour isoler $x$.</div><div>$x+5=12$ → on enlève 5. $3x=12$ → on divise par 3.</div><div>Vérifier : remplacer $x$ par la solution.</div></div>`,[
 ()=>{const a=rr(2,15),x=rr(-5,15);return I(`Résous $x+${a}=${x+a}$`,x,[['Enlever '+a+' des deux côtés',`x = ${x+a} − ${a} = ${x}`]]);},
 ()=>{const k=rr(2,9),x=rr(-6,12);return I(`Résous $${k}x=${k*x}$`,x,[['Diviser par '+k,`x = ${k*x} ÷ ${k} = ${x}`]]);},
 ()=>{const k=rr(2,6),a=rr(1,9),x=rr(1,9);return I(`Résous $${k}x+${a}=${k*x+a}$`,x,[['Enlever '+a,`${k}x = ${k*x}`],['Diviser par '+k,`x = ${x}`]]);},
 ()=>{const m=rr(1,4),k=m+rr(1,4),x=rr(1,8),a=rr(1,9),b=(k-m)*x-a;return I(`Résous $${k}x-${a}=${m===1?'':m}x${sg(b)}$`.replace(/\+ /g,'+').replace(/- /g,'-'),x,[['Regrouper les x',`${k}x − ${m}x = ${k-m}x`],['Regrouper les nombres',`${k-m}x = ${b} + ${a} = ${b+a}`],['Diviser',`x = ${x}`]]);},
 ()=>{const k=rr(2,5),a=rr(1,6),x=rr(1,8);return I(`Résous $${k}(x+${a})=${k*(x+a)}$`,x,[['Diviser par '+k,`x + ${a} = ${x+a}`],['Enlever '+a,`x = ${x}`]]);},
 ()=>{const k=rr(2,9);return C(`Pour résoudre $${k}x=${k*rr(2,9)}$, on…`,B(`divise les deux côtés par ${k}`),[[B(`soustrait ${k} des deux côtés`),`${k}x veut dire ${k} × x : pour défaire une multiplication, on divise.`],[B(`multiplie par ${k}`),'On défait la multiplication : on divise.']]);},
 ()=>{const k=pk([2,3,4,5]),x=rr(2,9),a=(k-1)*x;return I(`Un nombre augmenté de ${a} est égal à ${k} fois ce nombre. Quel est ce nombre ?`,x,[['Équation',`x + ${a} = ${k}x`],['Regrouper',`${a} = ${k-1}x`],['Diviser',`x = ${x}`]]);},
 ()=>{const k=rr(2,6),a=rr(5,20),x=-rr(1,5);return I(`Résous $${k}x+${a}=${k*x+a}$`,x,[['Enlever '+a,`${k}x = ${k*x}`],['Diviser par '+k,`x = ${x}`]]);},
]);

mk('py1','Le théorème de Pythagore',`<p>Une échelle de 5 m, posée à 3 m du mur : à quelle hauteur touche-t-elle le mur ?</p>`,
 `<div class="legend"><div>Dans un triangle <b>rectangle</b>, le carré de l'<b>hypoténuse</b> (côté opposé à l'angle droit, le plus long) est égal à la somme des carrés des deux autres côtés.</div><div>Rectangle en A : $BC^2=AB^2+AC^2$.</div><div>Réciproque : si $BC^2=AB^2+AC^2$, le triangle est rectangle en A.</div></div>`,[
 ()=>C(`Triangle rectangle en A : quelle est l'hypoténuse ?${rt({})}`,'[BC]',[['[AB]','L\'hypoténuse est en face de l\'angle droit : l\'angle droit est en A, donc c\'est [BC].'],['[AC]','L\'hypoténuse est le côté opposé à l\'angle droit (en A) : [BC], le plus long.']],[['Angle droit','en A'],['Côté opposé','[BC]']]),
 ()=>{const a=rr(1,6),b=rr(1,6);return I(`Calcule $BC^2$.${rt({AB:a,AC:b,BC:'?'})}`,a*a+b*b,[['Pythagore','BC² = AB² + AC²'],['Ici',`${a}² + ${b}² = ${a*a} + ${b*b} = ${a*a+b*b}`]]);},
 ()=>{const [a,b,c]=pk(TRIPLES.slice(0,6));return I(`Combien mesure l'hypoténuse BC ?${rt({AB:a,AC:b,BC:'?'})}`,c,[['Pythagore',`BC² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}`],['Racine',`BC = √${c*c} = ${c}`]],'Calcule BC², puis cherche le nombre dont le carré donne ce résultat.');},
 ()=>{const [a,b,c]=pk(TRIPLES.slice(0,6));return I(`Combien mesure AC ?${rt({AB:a,AC:'?',BC:c})}`,b,[['Pythagore',`AC² = BC² − AB² = ${c*c} − ${a*a} = ${b*b}`],['Racine',`AC = √${b*b} = ${b}`]],'L\'hypoténuse est BC : AC² = BC² − AB².');},
 ()=>{const ok=Math.random()<.5;let s;if(ok){s=pk(TRIPLES.slice(0,5));}else s=pk([[4,5,6],[5,6,8],[6,7,9],[3,5,6],[7,8,10]]);const [a,b,c]=s;
  return YN(`Un triangle a des côtés de ${a}, ${b} et ${c} cm. Est-il rectangle ?`,ok,`${c}² = ${c*c} et ${a}² + ${b}² = ${a*a+b*b} : égaux, il est rectangle (réciproque de Pythagore).`,`${c}² = ${c*c} mais ${a}² + ${b}² = ${a*a+b*b} : ce n'est pas égal, il n'est pas rectangle.`,[['Le plus grand côté',`${c}² = ${c*c}`],['Les deux autres',`${a}² + ${b}² = ${a*a+b*b}`]]);},
 ()=>C(`Triangle rectangle en A. Quelle égalité est vraie ?${rt({})}`,'BC^2=AB^2+AC^2',[['AB^2=BC^2+AC^2','C\'est le carré de l\'HYPOTÉNUSE (BC, en face de l\'angle droit) qui est égal à la somme des deux autres.'],['BC=AB+AC','Ce sont les CARRÉS qui s\'additionnent, pas les longueurs.']]),
 ()=>{const [a,b,c]=pk([[6,8,10],[3,4,5],[9,12,15],[12,16,20],[5,12,13]]);return I(`Longueur de la diagonale d'un rectangle de ${b} cm sur ${a} cm ?${rect(b,a,'?')}`,c,[['Triangle rectangle',`la diagonale est l'hypoténuse`],['Pythagore',`${a}² + ${b}² = ${c*c}, donc ${c} cm`]]);},
 ()=>{const [a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return I(`Une échelle de ${c} m est posée contre un mur, son pied à ${a} m du mur. À quelle hauteur (en m) touche-t-elle le mur ?`,b,[['Triangle rectangle','l\'échelle est l\'hypoténuse'],['Pythagore',`h² = ${c}² − ${a}² = ${c*c} − ${a*a} = ${b*b}`],['Hauteur',`${b} m`]]);},
]);

mk('vi1','Vitesses et échelles',`<p>30 minutes à 80 km/h : combien de kilomètres ?</p>`,
 `<div class="legend"><div>Vitesse = distance ÷ durée ; distance = vitesse × durée ; durée = distance ÷ vitesse.</div><div>30 min = 0,5 h ; 15 min = 0,25 h ; 20 min = 1/3 h ; 1 h 30 = 1,5 h.</div><div>Échelle 1/100 000 : 1 cm sur la carte = 100 000 cm = 1 km en vrai.</div></div>`,[
 ()=>{const v=pk([40,50,60,70,80,90]),t=rr(2,4);return I(`Une voiture parcourt ${v*t} km en ${t} h. Vitesse moyenne (km/h) ?`,v,[['Vitesse = distance ÷ durée',`${v*t} ÷ ${t} = ${v} km/h`]]);},
 ()=>{const v=pk([50,60,80,90,110,130]),t=rr(2,3);return I(`À ${v} km/h pendant ${t} h, combien de km ?`,v*t,[['Distance = vitesse × durée',`${v} × ${t} = ${v*t} km`]]);},
 ()=>{const v=pk([40,60,80,100,120]);const [m,f]=pk([[30,'0,5'],[15,'0,25']]);return I(`${m} minutes à ${v} km/h : combien de km ?`,v*m/60,[[`${m} min`,`${f} h`],['Distance',`${v} × ${f} = ${v*m/60} km`]],`${m} minutes, c'est quelle fraction d'heure ?`);},
 ()=>{const v=pk([30,40,50,60]),t=rr(2,5);return I(`${v*t} km à ${v} km/h : combien d'heures ?`,t,[['Durée = distance ÷ vitesse',`${v*t} ÷ ${v} = ${t} h`]]);},
 ()=>{const [h,m,d]=pk([[1,30,'1{,}5'],[2,15,'2{,}25'],[1,45,'1{,}75'],[3,30,'3{,}5']]);return C(`${h} h ${m} min, c'est…`,`${d}\\text{ h}`,[[`${h}{,}${m}\\text{ h}`,`${m} minutes ne font pas 0,${m} h : une heure a 60 minutes. ${m} min = ${m}/60 h = 0,${d.split('{,}')[1]} h.`]],[[`${m} min`,`${m} ÷ 60 = 0,${d.split('{,}')[1]} h`]]);},
 ()=>{const c=rr(2,9),[e,u,k]=pk([[100000,'1 km',1],[25000,'250 m',.25],[50000,'500 m',.5]]);return I(`Sur une carte à l'échelle 1/${String(e).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}, ${c} cm représentent combien de km ?`,c*k,[['1 cm représente',u],[`${c} cm`,`${T(c*k)} km`]]);},
 ()=>{const v=pk([60,90,120]);return I(`20 minutes à ${v} km/h : combien de km ?`,v/3,[['20 min','1/3 h'],['Distance',`${v} ÷ 3 = ${v/3} km`]]);},
 ()=>{const d=pk([20,30,40,45,50]);return I(`${d} km en 30 minutes : vitesse moyenne (km/h) ?`,2*d,[['En 1 heure','deux fois plus : '+2*d+' km'],['Vitesse',`${2*d} km/h`]]);},
]);

mk('md1','Médiane et étendue',`<p>Salaires : 1 500, 1 600, 1 700, 9 000 €. Moyenne ou médiane : laquelle représente mieux le groupe ?</p>`,
 `<div class="legend"><div><b>Étendue</b> = plus grande valeur − plus petite.</div><div><b>Médiane</b> : on range les valeurs ; c'est celle du milieu (ou la moyenne des deux du milieu si leur nombre est pair). La moitié des valeurs est en dessous.</div><div>La médiane n'est pas tirée par les valeurs extrêmes.</div></div>`,[
 ()=>{const v=Array.from({length:6},()=>rr(4,20));return I(`Étendue de : ${v.join(' ; ')} ?`,Math.max(...v)-Math.min(...v),[['Plus grande − plus petite',`${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v)-Math.min(...v)}`]]);},
 ()=>{const v=Array.from({length:5},()=>rr(2,20));const s=[...v].sort((a,b)=>a-b);return I(`Médiane de : ${v.join(' ; ')} ?`,s[2],[['Ranger',s.join(' ; ')],['Milieu (3e valeur)',`${s[2]}`]],'Range d\'abord les valeurs.');},
 ()=>{let v,s;do{v=Array.from({length:4},()=>rr(2,20));s=[...v].sort((a,b)=>a-b);}while((s[1]+s[2])%2);return I(`Médiane de : ${v.join(' ; ')} ?`,(s[1]+s[2])/2,[['Ranger',s.join(' ; ')],['Deux valeurs du milieu',`(${s[1]} + ${s[2]}) ÷ 2 = ${(s[1]+s[2])/2}`]],'4 valeurs : la médiane est entre les deux du milieu.');},
 ()=>C('Salaires : 1 500, 1 600, 1 700, 9 000 €. Qu\'est-ce qui représente le mieux un salaire « typique » ?',B('la médiane'),[[B('la moyenne'),'La moyenne (3 450 €) est tirée vers le haut par un seul gros salaire. La médiane (1 650 €) n\'est pas influencée par cette valeur extrême.']]),
 ()=>{const v=Array.from({length:7},()=>rr(1,20));const s=[...v].sort((a,b)=>a-b);return I(`Médiane de : ${v.join(' ; ')} ?`,s[3],[['Ranger',s.join(' ; ')],['Milieu (4e valeur sur 7)',`${s[3]}`]]);},
 ()=>{const m=rr(8,14);return C(`La médiane des notes d'une classe est ${m}. Cela veut dire que…`,B(`au moins la moitié des élèves a ${m} ou moins`),[[B(`la moyenne vaut ${m}`),'La médiane n\'est pas la moyenne : c\'est la valeur du milieu.'],[B(`la plupart des élèves ont ${m}`),'Ça, ce serait la valeur la plus fréquente, pas la médiane.']]);},
 ()=>{const a=rr(2,9),b=rr(3,12);return I(`Températures relevées : −${a} °C, 0 °C, ${b} °C, ${b-1} °C. Étendue (en degrés) ?`,a+b,[['Plus grande − plus petite',`${b} − (−${a}) = ${b} + ${a} = ${a+b}`]]);},
 ()=>{const a=rr(5,8),b=a+2*rr(1,3),c=b+2*rr(1,2),d=c+rr(3,6);return I(`Notes : ${a}, ${b}, ${c}. On ajoute la note ${d}. Nouvelle médiane ?`,(b+c)/2,[['Ranger',`${a} ; ${b} ; ${c} ; ${d}`],['Milieu',`(${b} + ${c}) ÷ 2 = ${(b+c)/2}`]]);},
]);

/* ===== 3e ===== */
mk('fc1','Factoriser',`<p>x² − 9 : peut-on l'écrire comme un produit ?</p>`,
 `<div class="legend"><div>Factoriser = écrire comme un <b>produit</b> : $ka+kb=k(a+b)$.</div><div>$a^2-b^2=(a-b)(a+b)$ ; $a^2+2ab+b^2=(a+b)^2$.</div><div>Astuce de calcul : $99\\times101=(100-1)(100+1)=9\\,999$.</div></div>`,[
 ()=>{const k=rr(2,9),a=rr(2,9);return C(`Factorise $${k}x+${k*a}$`,`${k}(x+${a})`,[[`${k}(x+${k*a})`,`Si on redéveloppe : ${k} × ${k*a} = ${k*k*a}, pas ${k*a}. Il faut diviser ${k*a} par ${k}.`],[`${k}x(1+${a})`,`Le ${k*a} ne contient pas de x.`]],[['On cherche un nombre qui divise les deux termes',`${k}x = ${k} × x et ${k*a} = ${k} × ${a} : ${k} est commun`],['On le sort devant',`${k}x + ${k*a} = ${k}(x + ${a}). Vérification : ${k} × ${a} = ${k*a} ✓`]]);},
 ()=>{const a=rr(2,9);return C(`Factorise $x^2+${a}x$`,`x(x+${a})`,[[`x^2(1+${a})`,'Redéveloppe : x² + '+a+'x², ce n\'est pas l\'expression.'],[`${a}x(x+1)`,`Redéveloppe : ${a}x² + ${a}x, ce n'est pas l'expression.`]],[['On cherche ce qui est commun',`x² = x × x et ${a}x = ${a} × x : x est dans les deux`],['On le sort devant',`x² + ${a}x = x(x + ${a}). Vérification : x × x + x × ${a} ✓`]]);},
 ()=>{const a=rr(2,9);return C(`Factorise $x^2-${a*a}$`,`(x-${a})(x+${a})`,[[`(x-${a})^2`,`(x − ${a})² = x² − ${2*a}x + ${a*a}. Ici, x² − ${a*a} = x² − ${a}² : c'est une différence de deux carrés.`],[`(x-${a*a})(x+1)`,'Reconnaître a² − b².']],[['On reconnaît deux carrés',`x² est le carré de x, et ${a*a} est le carré de ${a} : x² − ${a*a} = x² − ${a}²`],['On applique a² − b² = (a − b)(a + b)',`ici a = x et b = ${a} : (x − ${a})(x + ${a})`]]);},
 ()=>{const a=rr(2,7);return C(`Factorise $x^2+${2*a}x+${a*a}$`,`(x+${a})^2`,[[`(x+${2*a})^2`,`(x + ${2*a})² donnerait ${4*a*a} à la fin. ${a*a} = ${a}², donc (x + ${a})².`],[`(x+${a*a})^2`,`Le dernier terme est le carré de ${a}.`]],[['On reconnaît un carré parfait',`${a*a} = ${a}², et ${2*a}x = 2 × ${a} × x : c'est la forme a² + 2ab + b² avec a = x et b = ${a}`],['On applique a² + 2ab + b² = (a + b)²',`(x + ${a})²`]]);},
 ()=>{const a=rr(1,5),b=rr(1,5),c=rr(2,6);return C(`Factorise $(x+${a})(x+${b})+${c}(x+${a})$`,`(x+${a})(x+${b+c})`,[[`(x+${a})(x+${b*c})`,`On met (x + ${a}) en facteur : il reste (x + ${b}) + ${c} = x + ${b+c}.`],[`(x+${a})(${c}x+${b})`,`Il reste (x + ${b}) + ${c}, pas ${c}x.`]],[['On repère ce qui revient deux fois',`(x + ${a}) apparaît dans les deux morceaux : (x + ${a}) × (x + ${b}) et ${c} × (x + ${a})`],['On le sort devant',`il reste, d'un côté, (x + ${b}), et de l'autre, ${c}. On les additionne : (x + ${b}) + ${c} = x + ${b+c}`],['On vérifie en redéveloppant',`(x + ${a})(x + ${b+c}) = (x + ${a})(x + ${b}) + (x + ${a}) × ${c} ✓`]]);},
 ()=>{const k=rr(3,9),a=rr(11,19),b=20-a;return I(`Calcule astucieusement $${k}\\times${a}+${k}\\times${b}$`,k*20,[['Facteur commun',`${k} × (${a} + ${b})`],['Calcul',`${k} × 20 = ${k*20}`]]);},
 ()=>{const a=rr(2,5);let b=rr(1,7);while(gc(a,b)>1)b++;return C(`Factorise $${a*a}x^2-${b*b}$`,`(${a}x-${b})(${a}x+${b})`,[[`(${a}x-${b})^2`,`C'est une différence de deux carrés : (${a}x)² − ${b}².`],[`(${a*a}x-${b*b})(x+1)`,'Reconnaître a² − b².']],[['On reconnaît deux carrés',`${a*a}x² = (${a}x)² et ${b*b} = ${b}²`],['On applique a² − b² = (a − b)(a + b)',`ici a = ${a}x et b = ${b} : (${a}x − ${b})(${a}x + ${b})`]]);},
 ()=>{const a=rr(1,5),n=pk([10,100]);return I(`Calcule de tête $${n-a}\\times${n+a}$`,n*n-a*a,[['Identité',`(${n} − ${a})(${n} + ${a}) = ${n}² − ${a}²`],['Calcul',`${n*n} − ${a*a} = ${n*n-a*a}`]]);},
]);

mk('ep1','Équations produit',`<p>x² = 5x : x = 5 est-il la seule solution ?</p>`,
 `<div class="legend"><div>Un produit est nul si et seulement si <b>l'un des facteurs est nul</b>.</div><div>$(x-3)(x+2)=0$ ⟺ $x=3$ ou $x=-2$.</div><div>$x^2=a$ : deux solutions $\\sqrt a$ et $-\\sqrt a$ si $a>0$, aucune si $a<0$.</div></div>`,[
 ()=>{const a=rr(1,9),b=rr(1,9);return C(`Solutions de $(x-${a})(x+${b})=0$ ?`,`${B('x = '+a+' ou x = −'+b)}`,[[B('x = −'+a+' ou x = '+b),`x − ${a} = 0 donne x = ${a} ; x + ${b} = 0 donne x = −${b}.`],[B('x = '+a+' seulement'),'Chaque facteur peut s\'annuler : deux solutions.']],[['Facteur 1',`x − ${a} = 0 → x = ${a}`],['Facteur 2',`x + ${b} = 0 → x = −${b}`]]);},
 ()=>{const a=rr(2,9);return C(`Solutions de $x(x-${a})=0$ ?`,B('x = 0 ou x = '+a),[[B('x = '+a+' seulement'),'Le premier facteur, x, peut aussi être nul : x = 0 est une solution.']],[['Facteur 1','x = 0'],['Facteur 2',`x = ${a}`]]);},
 ()=>{const k=rr(2,4),a=rr(1,5),b=rr(1,6);return C(`Solutions de $(${k}x-${k*a})(x+${b})=0$ ?`,B('x = '+a+' ou x = −'+b),[[B('x = '+k*a+' ou x = −'+b),`${k}x − ${k*a} = 0 donne ${k}x = ${k*a}, donc x = ${a}.`]],[['Facteur 1',`${k}x = ${k*a} → x = ${a}`],['Facteur 2',`x = −${b}`]]);},
 ()=>{const a=rr(2,10);return C(`Solutions de $x^2=${a*a}$ ?`,B('x = '+a+' ou x = −'+a),[[B('x = '+a+' seulement'),`(−${a})² = ${a*a} aussi.`]],[['Deux nombres',`${a}² = (−${a})² = ${a*a}`]]);},
 ()=>{const a=rr(1,9);return C(`Solutions de $x^2=-${a*a}$ ?`,B('aucune'),[[B('x = '+a+' ou x = −'+a),`Un carré est toujours positif (ou nul) : il ne peut pas valoir −${a*a}.`]],[['Un carré','est toujours ≥ 0'],['Donc','pas de solution']]);},
 ()=>{const a=rr(2,9);return C(`Solutions de $x^2-${a*a}=0$ ?`,B('x = '+a+' ou x = −'+a),[[B('x = '+a+' seulement'),`x² − ${a*a} = (x − ${a})(x + ${a}) : deux facteurs, deux solutions.`]],[['Factoriser',`(x − ${a})(x + ${a}) = 0`],['Solutions',`${a} et −${a}`]]);},
 ()=>{const a=rr(1,9);return C(`Solutions de $(x+${a})^2=0$ ?`,B('x = −'+a),[[B('x = '+a),`x + ${a} = 0 donne x = −${a}.`],[B('x = '+a+' ou x = −'+a),'(x + '+a+')² = (x + '+a+')(x + '+a+') : les deux facteurs sont identiques, une seule solution.']]);},
 ()=>{const a=rr(2,9);return C(`Solutions de $x^2=${a}x$ ?`,B('x = 0 ou x = '+a),[[B('x = '+a+' seulement'),`Diviser par x fait perdre la solution x = 0. On écrit x² − ${a}x = 0, soit x(x − ${a}) = 0.`]],[['Tout à gauche',`x² − ${a}x = 0`],['Factoriser',`x(x − ${a}) = 0`],['Solutions',`0 et ${a}`]]);},
]);

mk('th1','Le théorème de Thalès',`<p>Un bâton de 1 m a une ombre de 2 m. L'ombre d'un poteau mesure 10 m : quelle est sa hauteur ?</p>`,
 `<div class="legend"><div>Si M est sur [AB], N sur [AC] et (MN) // (BC), alors $\\dfrac{AM}{AB}=\\dfrac{AN}{AC}=\\dfrac{MN}{BC}$.</div><div>Le petit triangle AMN est une <b>réduction</b> du grand ABC.</div><div>⚠️ On utilise AB (le côté entier), pas MB.</div></div>`,[
 ()=>C(`(MN) // (BC). Quelle égalité est vraie ?${th({})}`,'\\dfrac{AM}{AB}=\\dfrac{MN}{BC}',[['\\dfrac{AM}{MB}=\\dfrac{MN}{BC}','On compare le petit triangle AMN au grand ABC : AM avec AB (côté entier), pas avec MB.'],['\\dfrac{AB}{AM}=\\dfrac{MN}{BC}','Les rapports doivent être dans le même ordre : petit/grand des deux côtés.']],[['Petit triangle','AMN'],['Grand triangle','ABC'],['Rapports',"AM/AB = AN/AC = MN/BC"]]),
 ()=>{const k=rr(2,4),a=rr(1,5),m=rr(2,7);return I(`(MN) // (BC), AM = ${a}, AB = ${k*a}, MN = ${m}. Combien mesure BC ?${th({AM:a,MN:m,BC:'?'})}`,k*m,[['Rapport',`AB ÷ AM = ${k*a} ÷ ${a} = ${k} : le grand triangle est ${k} fois plus grand`],['BC',`${k} × ${m} = ${k*m}`]],`Combien de fois AB est-il plus grand que AM ?`);},
 ()=>{const k=rr(2,4),a=rr(1,5),m=rr(2,7);return I(`(MN) // (BC), AM = ${a}, AB = ${k*a}, BC = ${k*m}. Combien mesure MN ?${th({AM:a,MN:'?',BC:k*m})}`,m,[['Rapport',`AB ÷ AM = ${k}`],['MN',`${k*m} ÷ ${k} = ${m}`]]);},
 ()=>{const k=rr(2,4),a=rr(1,5),b=rr(1,5);return I(`(MN) // (BC), AN = ${b}, AC = ${k*b}, AM = ${a}. Combien mesure AB ?${th({AM:a,AN:b})}`,k*a,[['Rapport',`AC ÷ AN = ${k*b} ÷ ${b} = ${k}`],['AB',`${k} × ${a} = ${k*a}`]]);},
 ()=>{const a=rr(1,4),b=a*rr(1,3),m=rr(2,6),k=(a+b)/a;return I(`(MN) // (BC), AM = ${a}, MB = ${b}, MN = ${m}. Combien mesure BC ?${th({AM:a,MB:b,MN:m,BC:'?'})}`,k*m,[['Côté entier',`AB = AM + MB = ${a} + ${b} = ${a+b}`],['Rapport',`AB ÷ AM = ${a+b} ÷ ${a} = ${k}`],['BC',`${k} × ${m} = ${k*m}`]],'Attention : il faut AB en entier, pas MB.');},
 ()=>{const ok=Math.random()<.5,a=rr(2,4),k=rr(2,3),b=rr(2,5);const AC=ok?k*b:k*b+1;return YN(`AM = ${a}, AB = ${k*a}, AN = ${b}, AC = ${AC}. Les droites (MN) et (BC) sont-elles parallèles ?${th({AM:a,AN:b})}`,ok,`AM/AB = ${a}/${k*a} = 1/${k} et AN/AC = ${b}/${AC} = 1/${k} : rapports égaux, donc parallèles (réciproque de Thalès).`,`AM/AB = 1/${k} mais AN/AC = ${b}/${AC}, ce qui ne vaut pas 1/${k} : pas parallèles.`,[['AM/AB',`${a}/${k*a} = 1/${k}`],['AN/AC',`${b}/${AC}`]]);},
 ()=>{const [s,o]=pk([[1,2],[2,3],[1,3],[2,5]]),k=pk([4,5,6]);return I(`Un bâton de ${s} m a une ombre de ${o} m. Au même moment, l'ombre d'un arbre mesure ${o*k} m. Hauteur de l'arbre (m) ?`,s*k,[['Proportionnalité (Thalès)',`ombre ${k} fois plus longue`],['Hauteur',`${k} × ${s} = ${s*k} m`]]);},
 ()=>{const k=rr(2,4),a=rr(1,5),m=rr(2,6);return I(`(MN) // (BC), MN = ${m}, BC = ${k*m}, AB = ${k*a}. Combien mesure AM ?${th({MN:m,BC:k*m})}`,a,[['Rapport',`BC ÷ MN = ${k}`],['AM',`${k*a} ÷ ${k} = ${a}`]]);},
]);

mk('tg1','La trigonométrie',`<p>Dans un triangle rectangle, avec l'hypoténuse et un angle de 60°, trouve le côté adjacent.</p>`,
 `<div class="legend"><div>Triangle rectangle, angle aigu marqué : <b>cos</b> = adjacent / hypoténuse ; <b>sin</b> = opposé / hypoténuse ; <b>tan</b> = opposé / adjacent (« CAH SOH TOA »).</div><div>Valeurs à connaître : cos 60° = sin 30° = 1/2 ; tan 45° = 1.</div></div>`,[
 ()=>C(`Triangle rectangle en A. Que vaut $\\cos\\widehat{B}$ ?${rt({},'B')}`,'\\dfrac{AB}{BC}',[['\\dfrac{AC}{BC}','AC est le côté OPPOSÉ à l\'angle B : c\'est le sinus. Le cosinus utilise le côté ADJACENT, AB.'],['\\dfrac{AC}{AB}','C\'est opposé / adjacent : la tangente.']],[['Hypoténuse','BC'],['Adjacent à B','AB'],['cos','adjacent / hypoténuse = AB/BC']]),
 ()=>C(`Triangle rectangle en A. Que vaut $\\sin\\widehat{B}$ ?${rt({},'B')}`,'\\dfrac{AC}{BC}',[['\\dfrac{AB}{BC}','AB est adjacent à B : c\'est le cosinus. Le sinus utilise le côté opposé, AC.'],['\\dfrac{AC}{AB}','Opposé / adjacent : c\'est la tangente.']],[['Opposé à B','AC'],['sin','opposé / hypoténuse = AC/BC']]),
 ()=>C(`Triangle rectangle en A. Que vaut $\\tan\\widehat{C}$ ?${rt({},'C')}`,'\\dfrac{AB}{AC}',[['\\dfrac{AC}{AB}','Pour l\'angle C, le côté opposé est AB et le côté adjacent AC : tan = AB/AC.'],['\\dfrac{AB}{BC}','C\'est opposé / hypoténuse : le sinus.']],[['Opposé à C','AB'],['Adjacent à C','AC'],['tan','opposé / adjacent']]),
 ()=>{const [a,b,c]=pk(TRIPLES.slice(0,5));return C(`Que vaut $\\cos\\widehat{B}$ ?${rt({AB:a,AC:b,BC:c},'B')}`,FS(a,c),[[FS(b,c),`${b}/${c} utilise AC, le côté opposé à B : c'est le sinus.`],[FS(a,b),'Le cosinus se calcule avec l\'hypoténuse (BC) au dénominateur.']],[['cos B','AB / BC'],['Ici',`${a}/${c}${gc(a,c)>1?' = '+(a/gc(a,c))+'/'+(c/gc(a,c)):''}`]]);},
 ()=>{const h=2*rr(2,9);return I(`$\\widehat{B}=60°$, $BC=${h}$. Combien mesure AB ?${rt({AB:'?',BC:h},'B','60°')}`,h/2,[['Côté adjacent à B','AB'],['cos 60° = 1/2',`AB = BC × cos 60° = ${h} × 1/2 = ${h/2}`]],'cos 60° = 1/2.');},
 ()=>{const h=2*rr(2,9);return I(`$\\widehat{B}=30°$, $BC=${h}$. Combien mesure AC ?${rt({AC:'?',BC:h},'B','30°')}`,h/2,[['Côté opposé à B','AC'],['sin 30° = 1/2',`AC = BC × sin 30° = ${h} × 1/2 = ${h/2}`]],'sin 30° = 1/2.');},
 ()=>C('On connaît l\'hypoténuse et l\'angle, on cherche le côté opposé. On utilise…',B('le sinus'),[[B('le cosinus'),'Le cosinus relie l\'adjacent et l\'hypoténuse. Opposé + hypoténuse : sinus (SOH).'],[B('la tangente'),'La tangente relie opposé et adjacent, sans l\'hypoténuse.']]),
 ()=>{const a=rr(3,12);return I(`$\\widehat{B}=45°$, $AB=${a}$. Combien mesure AC ?${rt({AB:a,AC:'?'},'B','45°')}`,a,[['tan 45° = 1','opposé = adjacent'],['Donc',`AC = AB = ${a}`]],'tan 45° = 1.');},
]);

mk('fn1','Image et antécédent',`<p>f(x) = x² : quels sont les antécédents de 9 ?</p>`,
 `<div class="legend"><div>$f(3)=7$ : 7 est l'<b>image</b> de 3 ; 3 est <b>un antécédent</b> de 7.</div><div>Image : on remplace $x$ par le nombre. Antécédent : on résout $f(x)=$ le nombre.</div></div>`,[
 ()=>{const a=rr(2,5),b=rr(1,9),x=rr(1,6);return I(`$f(x)=${a}x+${b}$. Calcule $f(${x})$.`,a*x+b,[['Remplacer x',`${a} × ${x} + ${b}`],['Calcul',`${a*x+b}`]]);},
 ()=>{const x=rr(2,9);return C(`$f(x)=x^2$. Calcule $f(-${x})$.`,String(x*x),[[`-${x*x}`,`(−${x})² = (−${x}) × (−${x}) = +${x*x}.`],[`-${2*x}`,'Le carré, c\'est multiplier par lui-même.']],[['Remplacer',`(−${x})²`],['Signe','− × − = +']]);},
 ()=>{const a=rr(1,9),b=rr(1,20);return C(`$f(${a})=${b}$. Le nombre ${b} est…`,B(`l'image de ${a}`),[[B(`un antécédent de ${a}`),`On part de ${a}, on arrive à ${b} : ${b} est l'image de ${a}, et ${a} un antécédent de ${b}.`]]);},
 ()=>{const a=rr(2,6),x=rr(2,9);return I(`$f(x)=${a}x$. Antécédent de ${a*x} ?`,x,[['Résoudre',`${a}x = ${a*x}`],['Diviser',`x = ${x}`]]);},
 ()=>{const x=rr(2,9),b=rr(1,5);return I(`$f(x)=x^2-${b}$. Calcule $f(${x})$.`,x*x-b,[['Remplacer',`${x}² − ${b}`],['Calcul',`${x*x} − ${b} = ${x*x-b}`]]);},
 ()=>{const c=rr(8,20),y=rr(1,c-1);return I(`$f(x)=${c}-x$. Antécédent de ${y} ?`,c-y,[['Résoudre',`${c} − x = ${y}`],['Donc',`x = ${c} − ${y} = ${c-y}`]]);},
 ()=>{const x=rr(2,9);return C(`$f(x)=x^2$. Antécédents de ${x*x} ?`,B(`${x} et −${x}`),[[B(`${x} seulement`),`f(−${x}) = ${x*x} aussi : deux antécédents.`],[B(String(x**4)),`${x**4} est l'image de ${x*x}, pas son antécédent.`]],[['Résoudre',`x² = ${x*x}`],['Solutions',`${x} et −${x}`]]);},
 ()=>{const a=rr(2,5),b=rr(1,9),x=rr(1,5);return I(`$f(x)=-${a}x+${b}$. Calcule $f(-${x})$.`,a*x+b,[['Remplacer',`−${a} × (−${x}) + ${b}`],['Signes',`−${a} × (−${x}) = +${a*x}`],['Résultat',`${a*x+b}`]]);},
]);

mk('fa1','Fonctions linéaires et affines',`<p>f(x) = 3x − 2 : la droite monte-t-elle ou descend-elle ?</p>`,
 `<div class="legend"><div>Affine : $f(x)=ax+b$ ; linéaire : $f(x)=ax$ (droite qui passe par l'origine).</div><div>$a$ = coefficient directeur (pente) ; $b$ = ordonnée à l'origine.</div><div>$a>0$ : croissante ; $a<0$ : décroissante. $a=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.</div></div>`,[
 ()=>{const a=rr(2,9);const good=pk([`${a}x`,`${a}x+1`,`-${a}x+3`]);return C('Laquelle est une fonction affine ?',`f(x)=${good}`,[[`f(x)=x^2+${a}`,'x² n\'est pas de la forme ax + b.'],[`f(x)=\\dfrac{${a}}{x}`,'x au dénominateur : ce n\'est pas affine.']],[['Forme','ax + b']]);},
 ()=>{const a=rr(-9,9)||2,b=rr(-9,9);return I(`$f(x)=${a}x${b<0?b:'+'+b}$. Coefficient directeur ?`,a,[['Forme ax + b',`a = ${a}`]]);},
 ()=>{const a=rr(2,9),b=rr(-9,9)||3;return I(`$f(x)=${a}x${b<0?b:'+'+b}$. Ordonnée à l'origine ?`,b,[['Forme ax + b',`b = ${b} (c'est f(0))`]]);},
 ()=>{const a=rr(-4,5)||2,b=rr(-5,5),x1=rr(0,3),x2=x1+rr(1,3);return I(`f est affine, $f(${x1})=${a*x1+b}$ et $f(${x2})=${a*x2+b}$. Coefficient directeur ?`,a,[['Formule','(f(x₂) − f(x₁)) ÷ (x₂ − x₁)'],['Ici',`(${a*x2+b} − ${P(a*x1+b)}) ÷ (${x2} − ${x1}) = ${a*(x2-x1)} ÷ ${x2-x1} = ${a}`]]);},
 ()=>{const a=pk([-5,-3,-2,2,3,4]),b=rr(-5,5);return C(`$f(x)=${a}x${b<0?b:'+'+b}$ est…`,B(a>0?'croissante':'décroissante'),[[B(a>0?'décroissante':'croissante'),`C'est le signe de a (${a}) qui décide : ${a>0?'positif → croissante':'négatif → décroissante'}.`]],[['Signe de a',a>0?'positif':'négatif']]);},
 ()=>{const a=rr(2,6),x=rr(2,4),y=rr(5,9);return I(`f est linéaire et $f(${x})=${a*x}$. Calcule $f(${y})$.`,a*y,[['Coefficient',`a = ${a*x} ÷ ${x} = ${a}`],['f('+y+')',`${a} × ${y} = ${a*y}`]]);},
 ()=>{const a=rr(2,5),x=rr(1,6);return I(`$f(x)=${a}x-${a*x}$. Pour quelle valeur de $x$ a-t-on $f(x)=0$ ?`,x,[['Résoudre',`${a}x − ${a*x} = 0`],['Donc',`x = ${a*x} ÷ ${a} = ${x}`]]);},
 ()=>C('La droite qui représente une fonction linéaire…',B('passe par l\'origine'),[[B('est horizontale'),'Horizontale, c\'est une fonction constante. Linéaire : f(x) = ax, donc f(0) = 0.'],[B('passe par (0 ; 1)'),'f(0) = a × 0 = 0 : elle passe par (0 ; 0).']]),
]);

mk('qu1','Quartiles et boîte à moustaches',`<p>Sur 40 valeurs rangées, quel est le rang du premier quartile ?</p>`,
 `<div class="legend"><div>On range les valeurs. <b>Q1</b> : au moins 25 % des valeurs lui sont inférieures ou égales (rang = n/4 arrondi au-dessus). <b>Q3</b> : 75 % (rang = 3n/4 arrondi au-dessus).</div><div>Médiane = au milieu. Écart interquartile = Q3 − Q1.</div><div>Boîte à moustaches : min, Q1, médiane, Q3, max.</div></div>`,[
 ()=>C('Le premier quartile Q1 est la plus petite valeur telle que…',B('au moins 25 % des valeurs lui sont inférieures ou égales'),[[B('25 % des valeurs lui sont supérieures'),'Ça, c\'est le troisième quartile : 75 % en dessous, 25 % au-dessus.'],[B('elle vaut le quart de la plus grande'),'Q1 est une valeur de la série, pas un quart de valeur.']]),
 ()=>{const v=Array.from({length:8},()=>rr(2,20)).sort((a,b)=>a-b);return I(`Voici 8 valeurs rangées : ${v.join(' ; ')}.<br>Le 1er quartile Q1 est la valeur sous laquelle se trouve au moins un quart des valeurs. Combien vaut Q1 ?`,v[1],[['Un quart de 8 valeurs','8 ÷ 4 = 2 : il faut au moins 2 valeurs'],['On compte 2 valeurs dans la liste rangée',`${v[0]} ; <b>${v[1]}</b> → Q1 = ${v[1]}`]],'Combien font un quart de 8 valeurs ?');},
 ()=>{const v=Array.from({length:8},()=>rr(2,20)).sort((a,b)=>a-b);return I(`Voici 8 valeurs rangées : ${v.join(' ; ')}.<br>Le 3e quartile Q3 est la valeur sous laquelle se trouvent au moins les trois quarts des valeurs. Combien vaut Q3 ?`,v[5],[['Trois quarts de 8 valeurs','8 ÷ 4 = 2, puis × 3 = 6 : il faut au moins 6 valeurs'],['On compte 6 valeurs dans la liste rangée',`${v.slice(0,5).join(' ; ')} ; <b>${v[5]}</b> → Q3 = ${v[5]}`],['Attention','Q3 est une valeur de la liste : on ne fait pas de moyenne entre deux valeurs (contrairement à la médiane)']],'Combien font les trois quarts de 8 valeurs ?');},
 ()=>{const q1=rr(5,10),q3=q1+rr(3,9);return I(`Q1 = ${q1} et Q3 = ${q3}. Écart interquartile ?`,q3-q1,[['Q3 − Q1',`${q3} − ${q1} = ${q3-q1}`]]);},
 ()=>C('Le deuxième quartile, c\'est…',B('la médiane'),[[B('la moyenne'),'La moitié des valeurs sous Q2 : c\'est la médiane.'],[B('l\'étendue'),'L\'étendue est max − min.']]),
 ()=>{const v=Array.from({length:12},()=>rr(1,20)).sort((a,b)=>a-b);return I(`Voici 12 valeurs rangées : ${v.join(' ; ')}. Combien vaut le 1er quartile Q1 ?`,v[2],[['Un quart de 12 valeurs','12 ÷ 4 = 3 : il faut au moins 3 valeurs'],['On compte 3 valeurs',`${v[0]} ; ${v[1]} ; <b>${v[2]}</b> → Q1 = ${v[2]}`]],'Combien font un quart de 12 ?');},
 ()=>C('Dans une boîte à moustaches, les extrémités des « moustaches » sont…',B('le minimum et le maximum'),[[B('Q1 et Q3'),'Q1 et Q3 sont les bords de la BOÎTE.'],[B('la moyenne et la médiane'),'La médiane est le trait dans la boîte ; la moyenne n\'y figure pas.']]),
 ()=>{const n=pk([20,40,60,100,24,36]);return I(`Sur ${n} valeurs rangées, quel est le rang de Q1 ?`,Math.ceil(n/4),[['Rang',`${n} ÷ 4 = ${n/4}${Number.isInteger(n/4)?'':' → arrondi au-dessus : '+Math.ceil(n/4)}`]]);},
]);

/* ----- enregistrement des chapitres ----- */
const G=(key,label,icon,c,ids)=>chapter({key,label,icon,group:G0,c,notions:ids.map(id=>Object.assign(NOTS[id],{drill:[seqDrill(id)]}))});
G('c4n','Calcul (4e)','🔢',['#2dd4bf','#0d9488','#134e4a'],['mr1','pu1','pu2','pu3','rc1','dv1','eq1']);
G('c4g','Géométrie et données (4e)','📐',['#14b8a6','#0f766e','#134e4a'],['py1','vi1','md1']);
G('c3n','Algèbre (3e)','🧮',['#22d3ee','#0891b2','#164e63'],['fc1','ep1','fn1','fa1']);
G('c3g','Géométrie et données (3e)','📏',['#06b6d4','#0e7490','#164e63'],['th1','tg1','qu1']);
window.VAR=Object.assign(window.VAR||{},V3);
})();
