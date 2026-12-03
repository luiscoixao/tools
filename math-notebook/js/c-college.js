/* =====================================================================
   ÎLES « LES FONDATIONS » (niveau collège) : Relatifs, Fractions,
   Proportionnalité, Calcul littéral, Géométrie du collège
   ===================================================================== */
const G0='🌱 Les fondations';
const gcdC=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;};
/* fraction simplifiée en LaTeX */
const frC=(n,d)=>{if(d<0){n=-n;d=-d;}const g=gcdC(n,d);n/=g;d/=g;if(d===1)return String(n);return (n<0?'-':'')+`\\dfrac{${Math.abs(n)}}{${d}}`;};
const frV=(n,d)=>n/d;
/* nombre entre parenthèses s'il est négatif */
const parC=n=>n<0?`(${n})`:String(n);
/* polynôme a·x² + b·x + c en LaTeX */
function polyC(a2,a1,a0,v){v=v||'x';const t=[];
  const term=(c,p)=>{if(!c)return;const s=c<0?'-':'+';const k=Math.abs(c);const co=(k===1&&p)?'':String(k);t.push([s,co+(p===2?v+'^2':p===1?v:'')]);};
  term(a2,2);term(a1,1);term(a0,0);
  if(!t.length)return '0';
  return t.map((x,i)=>i===0?(x[0]==='-'?'-':'')+x[1]:x[0]+x[1]).join('');}
const nz=(a,b)=>{let v;do{v=ri(a,b);}while(v===0);return v;};

/* --------------------------- NOMBRES ET CALCULS --------------------------- */
const decS=x=>String(+x.toFixed(6)).replace('.',',');
chapter({key:'nbr',label:'Nombres',icon:'🔢',group:G0,c:['#fbbf24','#d97706','#78350f'],notions:[
{id:'nb1',title:'Les nombres décimaux',
 hook:`<p>Qui est le plus grand : <b>3,9</b> ou <b>3,15</b> ?</p><p>Beaucoup répondent 3,15 « parce que 15 est plus grand que 9 »… Et toi ? 🤔</p>`,
 rule:r`<p>Dans un nombre décimal, chaque chiffre a une <b>valeur</b> selon sa place :</p><div class="legend"><div>$47{,}385$ : $4$ dizaines, $7$ unités, $3$ dixièmes, $8$ centièmes, $5$ millièmes</div><div><b>Comparer</b> : on compare la partie entière, puis les dixièmes, puis les centièmes… $3{,}9=3{,}90>3{,}15$</div><div>$\times10$, $\times100$ : la virgule se décale vers la <b>droite</b> ; $\div10$, $\div100$ : vers la <b>gauche</b></div></div>`,
 ex:()=>{const a=ri(1,9),b=ri(1,9),c=ri(10,99);return {title:r`Comparer $${a},${b}$ et $${a},${c}$`,lines:[r`Même partie entière : $${a}$`,r`On écrit avec autant de chiffres : $${a},${b}0$ et $${a},${c}$`,r`On compare $${b}0$ et $${c}$ : ${b*10>c?`$${a},${b}$ est le plus grand`:b*10<c?`$${a},${c}$ est le plus grand`:'ils sont égaux'} ✅`]};},
 drill:[
  function cmp(){const e=ri(0,9),d=ri(1,9);let c;do{c=ri(10,99);}while(c%10===0||Math.floor(c/10)===d);const A=`${e},${d}`,B=`${e},${c}`,big=d*10>c?A:B,sm=big===A?B:A;return QQ(r`Le plus grand : $${A}$ ou $${B}$ ?`,big,[sm],r`$${e},${d}=${e},${d}0$ : on compare $${d}0$ et $${c}$ centièmes.`,['Écris les deux nombres avec le même nombre de chiffres après la virgule.',`${A} = ${e},${d}0`]);},
  function mul(){const x=ri(11,999)/100,k=pick([10,100,1000]);return QQ(r`$${decS(x)}\times${nb(k)}$ ?`,decS(x*k),[decS(x*k/10),decS(x*k*10),decS(x+k)],r`$\times${nb(k)}$ : la virgule avance de ${String(k).length-1} rang${k>10?'s':''} vers la droite.`,['Multiplier par 10, 100, 1000 : la virgule va vers la droite.']);},
  function div(){const x=ri(12,9999)/10,k=pick([10,100,1000]);return QQ(r`$${decS(x)}\div${nb(k)}$ ?`,decS(x/k),[decS(x/k*10),decS(x/k/10),decS(x*k)],r`$\div${nb(k)}$ : la virgule recule de ${String(k).length-1} rang${k>10?'s':''} vers la gauche.`,['Diviser par 10, 100, 1000 : la virgule va vers la gauche.']);},
  function place(){const d=[ri(1,9),ri(0,9),ri(1,9),ri(0,9),ri(1,9)],x=`${d[0]}${d[1]},${d[2]}${d[3]}${d[4]}`,R=[['dizaines',0],['unités',1],['dixièmes',2],['centièmes',3],['millièmes',4]];const [nm,k]=pick(R.slice(1));const opts=[...new Set(d.map(String))].filter(v=>v!==String(d[k]));return QQ(r`Dans $${x}$, quel est le chiffre des <b>${nm}</b> ?`,String(d[k]),opts.slice(0,3),r`$${x}$ : ${R.map(([n,i])=>d[i]+' '+n).join(', ')}.`,['Les dixièmes sont juste après la virgule.']);},
 ]},
{id:'nb2',title:'La division euclidienne',
 hook:`<p><b>137 élèves</b> partent en sortie. Chaque car a <b>30 places</b>.</p><p>Combien de cars faut-il réserver ? 🚌</p>`,
 rule:r`<p>Diviser $a$ par $b$, c'est trouver combien de fois $b$ « rentre » dans $a$ :</p><div class="legend"><div>$a=b\times q+r$ avec $0\le r<b$</div><div>$q$ est le <b>quotient</b>, $r$ le <b>reste</b></div><div>$137=30\times4+17$ : 4 cars pleins, et il reste 17 élèves → il faut <b>5 cars</b></div></div>`,
 ex:()=>{const b=ri(3,9),q=ri(6,15),r0=ri(1,b-1),a=b*q+r0;return {title:r`Diviser $${a}$ par $${b}$`,lines:[r`Dans la table de $${b}$ : $${b}\times${q}=${b*q}$ et $${b}\times${q+1}=${b*(q+1)}$`,r`$${b*q}\le${a}<${b*(q+1)}$, donc le quotient est $${q}$`,r`Reste : $${a}-${b*q}=${r0}$. Donc $${a}=${b}\times${q}+${r0}$ ✅`]};},
 drill:[
  function quo(){const b=ri(3,9),q=ri(6,15),r0=ri(0,b-1),a=b*q+r0;return QQ(r`Quotient de la division de $${a}$ par $${b}$ ?`,String(q),[String(q+1),String(r0||q-1),String(q-1)],r`$${a}=${b}\times${q}+${r0}$.`,[`Cherche le plus grand multiple de ${b} qui ne dépasse pas ${a}.`]);},
  function rest(){const b=ri(3,9),q=ri(6,15),r0=ri(1,b-1),a=b*q+r0;return QQ(r`Reste de la division de $${a}$ par $${b}$ ?`,String(r0),[String(q),String(b-r0),String(r0+1)],r`$${b}\times${q}=${b*q}$, et $${a}-${b*q}=${r0}$.`,['Le reste est toujours plus petit que le diviseur.']);},
  function bus(){const c=pick([25,30,40,50]),n=c*ri(2,6)+ri(1,c-1);return QQ(r`$${n}$ personnes, des minibus de $${c}$ places. Combien de minibus ?`,String(Math.ceil(n/c)),[String(Math.floor(n/c)),String(Math.ceil(n/c)+1),String(n%c)],r`$${n}=${c}\times${Math.floor(n/c)}+${n%c}$ : il reste $${n%c}$ personnes, il faut un minibus de plus.`,['Que fait-on des personnes qui restent ?']);},
  function dec(){const [a,b]=pick([[7,4],[9,4],[3,4],[5,2],[7,5],[9,2],[6,5],[13,4],[3,2],[9,5]]);return QQ(r`$${a}\div${b}$ en nombre décimal ?`,decS(a/b),[decS(Math.floor(a/b)+(a%b)/10),String(Math.floor(a/b)),decS(a/b+1)],r`On continue la division après la virgule : $${a}\div${b}=${decS(a/b)}$.`,['On peut continuer la division en ajoutant des zéros après la virgule.']);},
 ]},
{id:'nb3',title:'Multiples, diviseurs, nombres premiers',
 hook:`<p>Peux-tu ranger <b>24 chocolats</b> en rangées égales de plusieurs façons ? Et <b>23 chocolats</b> ? 🍫</p>`,
 rule:r`<div class="legend"><div>$24=4\times6$ : $24$ est un <b>multiple</b> de $4$, et $4$ est un <b>diviseur</b> de $24$</div><div>Divisible par $2$ : dernier chiffre pair · par $5$ : finit par $0$ ou $5$ · par $3$ (ou $9$) : la somme des chiffres est dans la table de $3$ (ou $9$)</div><div>Un nombre <b>premier</b> a exactement deux diviseurs : $1$ et lui-même. $2,3,5,7,11,13,17,19,23\dots$</div><div>Tout nombre se décompose en facteurs premiers : $60=2^2\times3\times5$</div></div>`,
 ex:()=>{const n=pick([84,90,126,150,72]);const f=[];let m=n;for(let p=2;m>1;p++)while(m%p===0){f.push(p);m/=p;}return {title:r`Décomposer $${n}$ en facteurs premiers`,lines:[r`On divise par $2$, puis $3$, puis $5$… tant que c'est possible`,r`$${n}=${f.join('\\times')}$`,r`Avec des puissances : $${[...new Set(f)].map(p=>{const k=f.filter(x=>x===p).length;return k>1?p+'^'+k:p;}).join('\\times')}$ ✅`]};},
 drill:[
  function by3(){const n=ri(100,999),ok=n%3===0;return QQ(r`$${n}$ est-il divisible par $3$ ?`,ok?'<b>Oui</b>':'<b>Non</b>',[ok?'<b>Non</b>':'<b>Oui</b>'],r`Somme des chiffres : $${String(n).split('').join('+')}=${String(n).split('').reduce((a,c)=>a+ +c,0)}$, ${ok?'':'pas '}dans la table de 3.`,['Additionne les chiffres.']);},
  function prime(){const P=[11,13,17,19,23,29,31,37,41,43,47],C=[21,27,33,39,49,51,57,63,77,91];const p=pick(P),cs=shuffle(C).slice(0,3);return QQ(r`Lequel est un nombre <b>premier</b> ?`,String(p),cs.map(String),r`$${p}$ n'a que deux diviseurs : $1$ et $${p}$. ${cs.map(c=>{for(let d=3;d<c;d++)if(c%d===0)return `$${c}=${d}\\times${c/d}$`;}).join(', ')}.`,['Un nombre premier n\'est dans aucune table, sauf la sienne et celle de 1.','Teste 3, 7…']);},
  function divs(){const n=pick([12,18,20,28,30,36]);const D=[];for(let d=1;d<=n;d++)if(n%d===0)D.push(d);return QQ(r`Combien $${n}$ a-t-il de diviseurs ?`,String(D.length),[String(D.length-2),String(D.length+1),String(D.length-1)],r`Diviseurs de $${n}$ : $${D.join(' ; ')}$.`,['Cherche-les par paires : 1 et '+n+', 2 et '+n/2+'…']);},
  function dec(){const [n,g,b1,b2]=pick([[60,'2^2\\times3\\times5','2\\times3\\times10','4\\times15'],[72,'2^3\\times3^2','8\\times9','2^2\\times3\\times6'],[90,'2\\times3^2\\times5','9\\times10','2\\times5\\times9'],[84,'2^2\\times3\\times7','4\\times21','2\\times6\\times7']]);return QQ(r`Décomposition de $${n}$ en facteurs <b>premiers</b> ?`,g,[b1,b2],r`$${n}=${g}$ : tous les facteurs sont des nombres premiers.`,['Les facteurs doivent tous être des nombres premiers (2, 3, 5, 7…).']);},
 ]},
]});

/* --------------------------- NOMBRES RELATIFS --------------------------- */
chapter({key:'rel',label:'Relatifs',icon:'➕',group:G0,c:['#38bdf8','#0284c7','#0c4a6e'],notions:[
{id:'rel1',title:'Additionner des relatifs',
 hook:`<p>À 7 h, il fait <b>−3 °C</b>. À midi, la température a gagné <b>8 degrés</b>.</p><p>Quelle température fait-il à midi ? 🌡️</p>`,
 rule:r`<p>Pense à un thermomètre ou à un compte en banque.</p><div class="legend"><div><b>Même signe</b> : on ajoute les distances à zéro et on garde le signe. $-3+(-4)=-7$</div><div><b>Signes contraires</b> : on fait la différence des distances à zéro, et on prend le signe du plus « fort ». $-3+8=5$</div><div><b>Soustraire</b>, c'est ajouter l'opposé : $5-(-2)=5+2=7$</div></div>`,
 ex:()=>{const a=-ri(3,9),b=ri(2,12);return {title:r`Calculer $${a}+${b}$`,lines:[r`Signes contraires : on compare les distances à zéro, $${-a}$ et $${b}$.`,r`Différence : $${Math.max(-a,b)}-${Math.min(-a,b)}=${Math.abs(a+b)}$`,r`Le plus « fort » est $${-a>b?a:b}$ : le résultat est ${a+b<0?'négatif':'positif'} → $${a+b}$ ✅`]};},
 drill:[
  function add(){const a=ri(1,9)*5*pick([-1,1]),b=(Math.random()<.5?ri(1,9)*5:ri(2,9))*(a>0?-1:pick([-1,1]));return QQ(r`$${a}+${parC(b)}$ ?`,String(a+b),[String(a-b),String(-(a+b)),String(Math.abs(a)+Math.abs(b))],r`$${a}+${parC(b)}=${a+b}$.`,['Même signe ou signes contraires ?','Pense à un thermomètre : on monte ou on descend.']);},
  function sub(){const a=ri(1,8)*5*pick([-1,1]),b=-(Math.random()<.5?ri(1,6)*5:ri(2,9));return QQ(r`$${a}-${parC(b)}$ ?`,String(a-b),[String(a+b),String(-(a-b)),String(b-a)],r`Soustraire $${b}$, c'est ajouter $${-b}$ : $${a}+${-b}=${a-b}$.`,['Soustraire un nombre, c\'est ajouter son opposé.',`L'opposé de ${b} est ${-b}.`]);},
  function sum3(){const a=ri(1,6)*5*pick([-1,1]),b=-ri(1,6)*5,c=ri(2,9)*pick([-1,1]);return QQ(r`$${a}+${parC(b)}+${parC(c)}$ ?`,String(a+b+c),[String(a-b+c),String(-(a+b+c)),String(a+b-c)],r`De gauche à droite : $${a}+${parC(b)}=${a+b}$, puis $${a+b}+${parC(c)}=${a+b+c}$.`,['Calcule de gauche à droite, deux nombres à la fois.','Ou regroupe les positifs d\'un côté, les négatifs de l\'autre.']);},
  function temp(){const t0=-ri(2,9),d=ri(3,12);return QQ(r`Il fait $${t0}$ °C. La température monte de $${d}$ degrés. Nouvelle température ?`,String(t0+d),[String(t0-d),String(-(t0+d)),String(d)],r`$${t0}+${d}=${t0+d}$ °C.`,['Monter, c\'est ajouter.']);},
  function bank(){const s=ri(2,9)*10,p=s+ri(1,6)*10;return QQ(r`Tu as $${s}$ € sur ton compte et tu paies $${p}$ €. Ton solde ?`,String(s-p),[String(p-s),String(s+p),String(-s-p)],r`$${s}-${p}=${s-p}$ € : le compte est à découvert.`,['Le paiement est plus grand que ce que tu as : le solde sera négatif.']);},
 ]},
{id:'rel2',title:'Multiplier des relatifs',
 hook:`<p>Tu perds <b>5 €</b> par jour. Il y a <b>3 jours</b>, avais-tu plus ou moins d'argent qu'aujourd'hui ? 🤔</p><p>Le calcul cache une règle surprenante : moins par moins…</p>`,
 rule:r`<p>On multiplie les distances à zéro, puis on cherche le signe :</p><div class="legend"><div>$+\times+=+$ et $-\times-=+$ <small>(mêmes signes → positif)</small></div><div>$+\times-=-$ et $-\times+=-$ <small>(signes contraires → négatif)</small></div><div>Plusieurs facteurs : un nombre <b>pair</b> de négatifs → positif</div><div>Même règle pour la <b>division</b>.</div></div>`,
 ex:()=>{const a=-ri(2,9),b=-ri(2,9);return {title:r`Calculer $${a}\times${parC(b)}$`,lines:[r`On multiplie les distances à zéro : $${-a}\times${-b}=${a*b}$`,r`Deux signes moins : signes identiques → positif`,r`Résultat : $${a*b}$ ✅`]};},
 drill:[
  function mul(){const a=ri(3,12)*pick([1,-1]),b=ri(3,12)*pick([1,-1]);return QQ(r`$${a}\times${parC(b)}$ ?`,String(a*b),[String(-a*b),String(a+b),String(a-b)],r`$${Math.abs(a)}\times${Math.abs(b)}=${Math.abs(a*b)}$, signe ${a*b>0?'+ (mêmes signes)':'− (signes contraires)'}.`,['Multiplie d\'abord sans les signes.','Mêmes signes → +, signes contraires → −.']);},
  function div(){const b=ri(3,12)*pick([1,-1]),q=ri(3,12)*pick([1,-1]),a=b*q;return QQ(r`$${a}\div${parC(b)}$ ?`,String(q),[String(-q),String(a-b),String(a*b)],r`$${Math.abs(a)}\div${Math.abs(b)}=${Math.abs(q)}$, signe ${q>0?'+':'−'}.`,['Même règle des signes que pour la multiplication.']);},
  function sign3(){const a=nz(-6,6),b=nz(-6,6),c=nz(-6,6);const p=a*b*c;return QQ(r`Signe de $${parC(a)}\times${parC(b)}\times${parC(c)}$ ?`,p>0?'<b>positif</b>':'<b>négatif</b>',[p>0?'<b>négatif</b>':'<b>positif</b>','<b>nul</b>'],r`Il y a ${[a,b,c].filter(x=>x<0).length} facteur(s) négatif(s) : ${[a,b,c].filter(x=>x<0).length%2?'nombre impair → négatif':'nombre pair → positif'}.`,['Compte les facteurs négatifs.','Pair → positif, impair → négatif.']);},
 ]},
{id:'rel3',title:'Les priorités de calcul',
 hook:`<p>Pour $2+3\\times4$, ta calculatrice affiche <b>14</b>. Ton voisin trouve <b>20</b>.</p><p>Qui a raison ? 🧮</p>`,
 rule:r`<p>On calcule dans cet ordre :</p><div class="legend"><div>1️⃣ les <b>parenthèses</b></div><div>2️⃣ les <b>puissances</b></div><div>3️⃣ les <b>×</b> et <b>÷</b>, de gauche à droite</div><div>4️⃣ les <b>+</b> et <b>−</b>, de gauche à droite</div></div><p>Donc $2+3\times4=2+12=14$ : la calculatrice a raison.</p>`,
 ex:()=>{const a=ri(2,9),b=ri(2,6),c=ri(5,9),d=ri(1,4);return {title:r`Calculer $${a}+${b}\times(${c}-${d})$`,lines:[r`D'abord la parenthèse : $${c}-${d}=${c-d}$`,r`Puis la multiplication : $${b}\times${c-d}=${b*(c-d)}$`,r`Enfin l'addition : $${a}+${b*(c-d)}=${a+b*(c-d)}$ ✅`]};},
 drill:[
  function p1(){const a=ri(6,25),b=ri(3,9),c=ri(4,9);return QQ(r`$${a}+${b}\times${c}$ ?`,String(a+b*c),[String((a+b)*c),String(a*b+c),String(a+b+c)],r`La multiplication d'abord : $${b}\times${c}=${b*c}$, puis $${a}+${b*c}=${a+b*c}$.`,['× passe avant +.']);},
  function p2(){const a=ri(2,9),b=ri(2,9),c=ri(2,6);return QQ(r`$(${a}+${b})\times${c}$ ?`,String((a+b)*c),[String(a+b*c),String(a*c+b),String(a+b+c)],r`La parenthèse d'abord : $${a+b}\times${c}=${(a+b)*c}$.`,['Les parenthèses passent avant tout.']);},
  function p3(){const a=ri(5,20),b=ri(3,7),c=ri(4,9);return QQ(r`$${a}-${b}\times${c}$ ?`,String(a-b*c),[String((a-b)*c),String(b*c-a),String(a-b-c)],r`$${b}\times${c}=${b*c}$, puis $${a}-${b*c}=${a-b*c}$.`,['× avant −.','Le résultat peut être négatif.']);},
  function p4(){const a=ri(1,9),b=ri(2,5);return QQ(r`$${a}+${b}^2$ ?`,String(a+b*b),[String((a+b)**2),String(a+2*b),String(a*b*b)],r`La puissance d'abord : $${b}^2=${b*b}$, puis $${a}+${b*b}=${a+b*b}$.`,['La puissance passe avant l\'addition.']);},
  function p5(){const a=ri(2,6),b=ri(2,6),c=ri(2,6),d=ri(2,6);return QQ(r`$${a}\times${b}+${c}\times${d}$ ?`,String(a*b+c*d),[String(a*(b+c)*d),String((a*b+c)*d),String(a+b+c+d)],r`Les deux produits d'abord : $${a*b}+${c*d}=${a*b+c*d}$.`,['Calcule chaque produit séparément.']);},
 ]},
]});

/* ------------------------------ FRACTIONS ------------------------------ */
const FR_IRR=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[3,7],[3,8],[5,8]];
chapter({key:'fra',label:'Fractions',icon:'🍕',group:G0,c:['#fb923c','#ea580c','#7c2d12'],notions:[
{id:'fra1',title:'Simplifier et comparer',
 hook:`<p>Tu manges <b>2 parts sur 4</b> d'une pizza. Ton ami mange <b>3 parts sur 6</b> d'une pizza identique.</p><p>Qui a mangé le plus ? 🍕</p>`,
 rule:r`<p>Une fraction ne change pas si on multiplie ou divise le haut et le bas <b>par le même nombre</b> : $\dfrac{2}{4}=\dfrac{3}{6}=\dfrac{1}{2}$.</p><div class="legend"><div><b>Simplifier</b> : diviser haut et bas par un diviseur commun</div><div><b>Comparer</b> : mettre au même dénominateur, puis comparer les numérateurs</div></div>`,
 ex:()=>{const [p,q]=pick(FR_IRR.slice(2)),k=ri(2,6);return {title:r`Simplifier $\dfrac{${p*k}}{${q*k}}$`,lines:[r`$${p*k}$ et $${q*k}$ sont tous les deux dans la table de $${k}$.`,r`On divise en haut et en bas par $${k}$ : $\dfrac{${p*k}\div${k}}{${q*k}\div${k}}$`,r`Résultat : $\dfrac{${p}}{${q}}$, on ne peut plus simplifier ✅`]};},
 drill:[
  function simp(){const [p,q]=pick(FR_IRR),k=ri(2,7);return QQ(r`Simplifie $\dfrac{${p*k}}{${q*k}}$`,`\\dfrac{${p}}{${q}}`,[`\\dfrac{${p}}{${q*k}}`,`\\dfrac{${p*k}}{${q}}`,`\\dfrac{${q}}{${p}}`],r`On divise haut et bas par $${k}$.`,['Cherche un nombre qui divise le haut ET le bas.',`Essaie la table de ${k}.`]);},
  function miss(){const [p,q]=pick(FR_IRR),k=ri(2,6);return QQ(r`Complète : $\dfrac{${p}}{${q}}=\dfrac{?}{${q*k}}$`,String(p*k),[String(p+k),String(q*k-p),String(p*(k+1))],r`Le bas a été multiplié par $${k}$, donc le haut aussi : $${p}\times${k}=${p*k}$.`,[`Par combien a-t-on multiplié ${q} pour obtenir ${q*k} ?`]);},
  function cmp(){let a,b;do{a=pick(FR_IRR);b=pick(FR_IRR);}while(a[0]*b[1]===b[0]*a[1]);const A=`\\dfrac{${a[0]}}{${a[1]}}`,B=`\\dfrac{${b[0]}}{${b[1]}}`,big=a[0]/a[1]>b[0]/b[1]?A:B,sm=big===A?B:A,d=a[1]*b[1]/gcdC(a[1],b[1]);return QQ(r`Laquelle est la plus grande : $${A}$ ou $${B}$ ?`,big,[sm],r`Au même dénominateur $${d}$ : $\dfrac{${a[0]*d/a[1]}}{${d}}$ et $\dfrac{${b[0]*d/b[1]}}{${d}}$.`,['Mets les deux fractions sur le même dénominateur.']);},
 ]},
{id:'fra2',title:'Additionner des fractions',
 hook:`<p>Tu bois <b>un quart</b> de la bouteille le matin et <b>un tiers</b> l'après-midi.</p><p>Quelle part de la bouteille as-tu bue ? 🥤</p>`,
 rule:r`<p>On n'additionne que des parts <b>de même taille</b> :</p><div class="legend"><div>1️⃣ même dénominateur : $\dfrac{1}{4}+\dfrac{1}{3}=\dfrac{3}{12}+\dfrac{4}{12}$</div><div>2️⃣ on additionne les numérateurs : $\dfrac{7}{12}$</div><div>⚠️ on n'additionne <b>jamais</b> les dénominateurs</div></div>`,
 ex:()=>{const [n,m]=pick([[2,3],[3,4],[2,5],[4,6],[3,5]]),a=ri(1,n-1)||1,b=ri(1,m-1)||1,d=n*m/gcdC(n,m);return {title:r`Calculer $\dfrac{${a}}{${n}}+\dfrac{${b}}{${m}}$`,lines:[r`Dénominateur commun : $${d}$`,r`$\dfrac{${a}}{${n}}=\dfrac{${a*d/n}}{${d}}$ et $\dfrac{${b}}{${m}}=\dfrac{${b*d/m}}{${d}}$`,r`On additionne les numérateurs : $\dfrac{${a*d/n+b*d/m}}{${d}}${gcdC(a*d/n+b*d/m,d)>1?'='+frC(a*d/n+b*d/m,d):''}$ ✅`]};},
 drill:[
  function add(){const [n,m]=pick([[2,3],[3,4],[2,5],[4,6],[3,6],[2,4],[5,10],[6,8],[3,5]]),a=ri(1,n-1),b=ri(1,m-1),d=n*m/gcdC(n,m),N=a*d/n+b*d/m;const good=frC(N,d),v=N/d;const bad=[[a+b,n+m],[a+b,n*m],[a*b,n*m]].filter(([x,y])=>Math.abs(x/y-v)>1e-9).map(([x,y])=>`\\dfrac{${x}}{${y}}`);return QQ(r`$\dfrac{${a}}{${n}}+\dfrac{${b}}{${m}}$ ?`,good,bad,r`Au dénominateur $${d}$ : $\dfrac{${a*d/n}}{${d}}+\dfrac{${b*d/m}}{${d}}=\dfrac{${N}}{${d}}${gcdC(N,d)>1?'='+good:''}$.`,['Mets d\'abord les deux fractions sur le même dénominateur.','On n\'additionne jamais les dénominateurs.']);},
  function sub(){const [n,m]=pick([[2,3],[3,4],[2,5],[4,6],[3,6],[2,4],[6,8],[3,5]]),d=n*m/gcdC(n,m);let a,b;do{a=ri(1,n-1);b=ri(1,m-1);}while(a*d/n<=b*d/m);const N=a*d/n-b*d/m,good=frC(N,d),v=N/d;const bad=[[a-b,n-m],[a-b,d],[a+b,d],[N+1,d],[a*d/n+b*d/m,d],[N,d*2]].filter(([x,y])=>y>0&&x>0&&Math.abs(x/y-v)>1e-9).map(([x,y])=>frC(x,y)).filter((x,i,A)=>A.indexOf(x)===i);return QQ(r`$\dfrac{${a}}{${n}}-\dfrac{${b}}{${m}}$ ?`,good,bad,r`$\dfrac{${a*d/n}}{${d}}-\dfrac{${b*d/m}}{${d}}=\dfrac{${N}}{${d}}${gcdC(N,d)>1?'='+good:''}$.`,['Même dénominateur d\'abord, puis on soustrait les numérateurs.']);},
  function whole(){const [p,q]=pick(FR_IRR),w=ri(1,3);return QQ(r`$${w}+\dfrac{${p}}{${q}}$ ?`,frC(w*q+p,q),[`\\dfrac{${w+p}}{${q}}`,`\\dfrac{${w+p}}{${q+1}}`,frC(w*p,q)],r`$${w}=\dfrac{${w*q}}{${q}}$, donc $\dfrac{${w*q}}{${q}}+\dfrac{${p}}{${q}}=\dfrac{${w*q+p}}{${q}}$.`,[`Écris ${w} comme une fraction de dénominateur ${q}.`]);},
 ]},
{id:'fra3',title:'Multiplier et diviser des fractions',
 hook:`<p>Il reste <b>la moitié</b> d'un gâteau. Tu en manges <b>un tiers</b>.</p><p>Quelle part du gâteau entier as-tu mangée ? 🎂</p>`,
 rule:r`<div class="legend"><div><b>Multiplier</b> : haut × haut, bas × bas. $\dfrac{1}{2}\times\dfrac{1}{3}=\dfrac{1}{6}$</div><div><b>Diviser</b> : on multiplie par l'inverse (on retourne la 2ᵉ fraction). $\dfrac{1}{2}\div\dfrac{1}{4}=\dfrac{1}{2}\times\dfrac{4}{1}=2$</div><div>« Les $\dfrac{3}{4}$ de 20 » $=\dfrac{3}{4}\times20=15$</div></div>`,
 ex:()=>{const [a,b]=pick(FR_IRR),[c,d]=pick(FR_IRR);return {title:r`Calculer $\dfrac{${a}}{${b}}\div\dfrac{${c}}{${d}}$`,lines:[r`Diviser, c'est multiplier par l'inverse : $\dfrac{${a}}{${b}}\times\dfrac{${d}}{${c}}$`,r`Haut × haut, bas × bas : $\dfrac{${a*d}}{${b*c}}$`,r`On simplifie : $${frC(a*d,b*c)}$ ✅`]};},
 drill:[
  function mul(){const [a,b]=pick(FR_IRR),[c,d]=pick(FR_IRR);const v=a*c/(b*d);const bad=[[a+c,b+d],[a*d,b*c]].filter(([x,y])=>Math.abs(x/y-v)>1e-9).map(([x,y])=>frC(x,y));return QQ(r`$\dfrac{${a}}{${b}}\times\dfrac{${c}}{${d}}$ ?`,frC(a*c,b*d),bad,r`$\dfrac{${a}\times${c}}{${b}\times${d}}=\dfrac{${a*c}}{${b*d}}${gcdC(a*c,b*d)>1?'='+frC(a*c,b*d):''}$.`,['Haut avec haut, bas avec bas.']);},
  function div(){const [a,b]=pick(FR_IRR),[c,d]=pick(FR_IRR);const v=a*d/(b*c);const bad=[[a*c,b*d],[b*c,a*d]].filter(([x,y])=>Math.abs(x/y-v)>1e-9).map(([x,y])=>frC(x,y));return QQ(r`$\dfrac{${a}}{${b}}\div\dfrac{${c}}{${d}}$ ?`,frC(a*d,b*c),bad,r`On multiplie par l'inverse : $\dfrac{${a}}{${b}}\times\dfrac{${d}}{${c}}=${frC(a*d,b*c)}$.`,['Retourne la deuxième fraction, puis multiplie.']);},
  function of(){const [p,q]=pick(FR_IRR),N=q*ri(2,12);return QQ(r`Combien font les $\dfrac{${p}}{${q}}$ de $${N}$ ?`,String(N/q*p),[String(N/q),String(N*p),String(N-p)],r`$${N}\div${q}=${N/q}$, puis $${N/q}\times${p}=${N/q*p}$.`,[`Divise d'abord ${N} par ${q}.`]);},
 ]},
]});

/* --------------------------- PROPORTIONNALITÉ --------------------------- */
chapter({key:'prp',label:'Proportions',icon:'⚖️',group:G0,c:['#4ade80','#16a34a','#14532d'],notions:[
{id:'prp1',title:'Reconnaître la proportionnalité',
 hook:`<p>3 croissants coûtent <b>3,60 €</b>. Combien coûtent <b>5 croissants</b> ?</p><p>Et si le boulanger fait « 4 croissants pour 4 € », est-ce encore proportionnel ? 🥐</p>`,
 rule:r`<p>Deux grandeurs sont <b>proportionnelles</b> quand on passe de l'une à l'autre en multipliant toujours par le <b>même nombre</b> (le coefficient).</p><div class="legend"><div>Prix d'un croissant : $3{,}60\div3=1{,}20$ €</div><div>5 croissants : $5\times1{,}20=6$ €</div><div>Graphique : une droite qui passe par l'origine</div></div>`,
 ex:()=>{const u=ri(2,9),a=ri(2,5),b=ri(6,12);return {title:r`$${a}$ kg de pommes coûtent $${a*u}$ €. Prix de $${b}$ kg ?`,lines:[r`Prix d'un kilo : $${a*u}\div${a}=${u}$ €`,r`Pour $${b}$ kg : $${b}\times${u}$`,r`$${b*u}$ € ✅`]};},
 drill:[
  function coef(){const k=ri(2,9),a=ri(2,6),b=ri(7,12);return QQ(r`Tableau de proportionnalité : $${a}\to${a*k}$ et $${b}\to${b*k}$. Coefficient ?`,String(k),[String(k+1),String(b*k-a*k),String(a*k)],r`$${a*k}\div${a}=${k}$ et $${b*k}\div${b}=${k}$.`,['Divise le nombre du bas par celui du haut.']);},
  function isp(){const k=ri(2,6),a=ri(2,5),b=ri(6,10),ok=Math.random()<.5,y=ok?b*k:b*k+pick([-1,1,2]);return QQ(r`$${a}\to${a*k}$ et $${b}\to${y}$ : est-ce proportionnel ?`,ok?'<b>Oui</b>':'<b>Non</b>',[ok?'<b>Non</b>':'<b>Oui</b>'],ok?r`Les deux rapports valent $${k}$.`:r`$${a*k}\div${a}=${k}$ mais $${y}\div${b}\neq${k}$.`,['Calcule les deux rapports : sont-ils égaux ?']);},
  function price(){const u=pick([1.5,2,2.5,3,4,1.2]),a=ri(2,4),b=ri(5,9);return QQ(r`$${a}$ cahiers coûtent $${fmt(a*u)}$ €. Prix de $${b}$ cahiers ?`,fmt(b*u),[fmt(b*u+u),fmt(a*u+b),fmt(b*a*u)],r`Un cahier : $${fmt(a*u)}\div${a}=${fmt(u)}$ €, donc $${b}\times${fmt(u)}=${fmt(b*u)}$ €.`,['Calcule d\'abord le prix d\'un cahier.']);},
 ]},
{id:'prp2',title:'Le produit en croix',
 hook:`<p>Une recette pour <b>4 personnes</b> demande <b>300 g</b> de farine.</p><p>Combien en faut-il pour <b>6 personnes</b> ? 🧁</p>`,
 rule:r`<p>Dans un tableau de proportionnalité à 4 cases, si une valeur manque :</p><div class="legend"><div>$\dfrac{a}{b}=\dfrac{c}{x}$ donne $x=\dfrac{b\times c}{a}$</div><div>On multiplie en diagonale, puis on divise par le nombre restant.</div></div><p>Farine : $x=\dfrac{300\times6}{4}=450$ g.</p>`,
 ex:()=>{const a=pick([2,4,5,8]),k=ri(2,6),c=a+ri(1,6);const b=a*k;return {title:r`$${a}$ personnes → $${b}$ g. Combien pour $${c}$ personnes ?`,lines:[r`Produit en croix : $x=\dfrac{${b}\times${c}}{${a}}$`,r`$${b}\times${c}=${b*c}$`,r`$${b*c}\div${a}=${b*c/a}$ g ✅`]};},
 drill:[
  function cross(){const a=pick([2,3,4,5,6,8]),k=ri(2,9),c=ri(2,12);const b=a*k;return QQ(r`Si $${a}\to${b}$, alors $${c}\to\;?$`,String(b*c/a),[String(b+c-a),String(b*c),fmt(b*c/a+k)],r`$x=\dfrac{${b}\times${c}}{${a}}=${b*c/a}$.`,['Multiplie en diagonale, puis divise.']);},
  function recipe(){const p=pick([2,4,6]),g=p*ri(20,80),q=p+pick([1,2,4,6]);const x=g*q/p;return QQ(r`Recette pour $${p}$ personnes : $${g}$ g de sucre. Pour $${q}$ personnes ?`,fmt(x)+r`\text{ g}`,[fmt(g+q-p)+r`\text{ g}`,fmt(g*q)+r`\text{ g}`,fmt(g/p)+r`\text{ g}`],r`$\dfrac{${g}\times${q}}{${p}}=${fmt(x)}$ g.`,['C\'est un produit en croix.',`Combien pour 1 personne ? ${g}÷${p}`]);},
  function fuel(){const l=pick([5,6,7,8]),d=100,D=pick([50,150,200,250,300]);return QQ(r`Une voiture consomme $${l}$ L pour $100$ km. Combien pour $${D}$ km ?`,fmt(l*D/d),[fmt(l+D/100),fmt(l*D),fmt(l*D/10)],r`$\dfrac{${l}\times${D}}{100}=${fmt(l*D/d)}$ L.`,['Combien de fois 100 km dans '+D+' km ?']);},
 ]},
{id:'prp3',title:'Vitesse et échelle',
 hook:`<p>Tu fais <b>150 km</b> en <b>1 h 30</b>. Ton compteur affichait-il plutôt 100, 120 ou 150 km/h en moyenne ? 🚗</p>`,
 rule:r`<div class="legend"><div>$v=\dfrac{d}{t}$, $d=v\times t$, $t=\dfrac{d}{v}$</div><div>⚠️ $1$ h $30$ $=1{,}5$ h et $15$ min $=0{,}25$ h</div><div>Échelle $\dfrac{1}{n}$ : distance réelle $=$ distance sur le plan $\times n$</div></div><p>$150\div1{,}5=100$ km/h.</p>`,
 ex:()=>{const v=pick([60,80,90,100,120]),t=pick([.5,1.5,2,2.5]);return {title:r`On roule à $${v}$ km/h pendant $${fmt(t)}$ h. Distance ?`,lines:[r`$d=v\times t$`,r`$d=${v}\times${fmt(t)}$`,r`$d=${fmt(v*t)}$ km ✅`]};},
 drill:[
  function vit(){const v=pick([40,50,60,80,90,100,120]),t=pick([2,3,4,1.5,.5]);return QQ(r`$${fmt(v*t)}$ km en $${fmt(t)}$ h : vitesse moyenne ?`,v+r`\text{ km/h}`,[fmt(v*t*t)+r`\text{ km/h}`,fmt(v*t+t)+r`\text{ km/h}`,fmt(v/2)+r`\text{ km/h}`],r`$v=\dfrac{${fmt(v*t)}}{${fmt(t)}}=${v}$ km/h.`,['Vitesse = distance ÷ temps.']);},
  function dist(){const v=pick([4,5,60,80,90]),m=pick([30,15,45,90]);const t=m/60;return QQ(r`À $${v}$ km/h, quelle distance en $${m}$ min ?`,fmt(v*t)+r`\text{ km}`,[fmt(v*m)+r`\text{ km}`,fmt(v*m/100)+r`\text{ km}`,fmt(v+m)+r`\text{ km}`],r`$${m}$ min $=${fmt(t)}$ h, donc $${v}\times${fmt(t)}=${fmt(v*t)}$ km.`,['Convertis d\'abord les minutes en heures.',`${m} min = ${m}÷60 h`]);},
  function ech(){const n=pick([10000,25000,50000,100000]),c=ri(2,8);const km=c*n/100000;return QQ(r`Carte à l'échelle $\dfrac{1}{${n}}$ : $${c}$ cm sur la carte, c'est combien en réalité ?`,fmt(km)+r`\text{ km}`,[fmt(km*10)+r`\text{ km}`,fmt(km/10)+r`\text{ km}`,fmt(c*n)+r`\text{ km}`],r`$${c}\times${n}=${c*n}$ cm $=${fmt(km)}$ km (1 km = 100 000 cm).`,['Multiplie par '+n+', puis convertis les cm en km.','1 km = 100 000 cm']);},
 ]},
]});

/* ---------------------------- CALCUL LITTÉRAL ---------------------------- */
chapter({key:'lit',label:'Calcul littéral',icon:'🔤',group:G0,c:['#c084fc','#9333ea','#581c87'],notions:[
{id:'lit1',title:'Réduire une expression',
 hook:`<p>Dans ton panier : <b>3 pommes</b>, <b>2 poires</b>, puis encore <b>5 pommes</b>.</p><p>Comment l'écrire le plus simplement possible ? 🍎🍐</p>`,
 rule:r`<p>On regroupe les termes <b>de la même famille</b> :</p><div class="legend"><div>$3x+5x=8x$ (comme 3 pommes + 5 pommes)</div><div>$3x+2+5x-7=8x-5$</div><div>⚠️ $x^2$ et $x$ ne sont pas de la même famille : $x^2+x$ reste tel quel</div><div>$3x\times2x=6x^2$</div></div>`,
 ex:()=>{const a=ri(2,7),b=ri(1,9),c=nz(-6,6),d=nz(-9,9);return {title:r`Réduire $${polyC(0,a,b)}${c<0?'':'+'}${polyC(0,c,d)}$`,lines:[r`Les termes en $x$ : $${a}x${c<0?'':'+'}${c}x=${a+c}x$`,r`Les nombres : $${b}${d<0?'':'+'}${d}=${b+d}$`,r`Résultat : $${polyC(0,a+c,b+d)}$ ✅`]};},
 drill:[
  function red(){const a=ri(1,8),b=nz(-9,9),c=nz(-6,6),d=nz(-9,9);if(a+c===0)return red();const e=`${polyC(0,a,b)}${c<0?'':'+'}${polyC(0,c,d)}`;return QQ(r`Réduis $${e}$`,polyC(0,a+c,b+d),[polyC(0,a+c+b+d,0),polyC(0,a-c,b-d),polyC(0,a+c,b-d)],r`$x$ avec $x$ : $${a+c}x$ ; nombres avec nombres : $${b+d}$.`,['Regroupe les x ensemble et les nombres ensemble.']);},
  function prod(){const a=ri(2,6),b=ri(2,6);return QQ(r`$${a}x\times${b}x$ ?`,`${a*b}x^2`,[`${a*b}x`,`${a+b}x^2`,`${a+b}x`],r`$${a}\times${b}=${a*b}$ et $x\times x=x^2$.`,['Multiplie les nombres entre eux, puis les x entre eux.']);},
  function mix(){const a=ri(2,5),b=ri(1,6),c=ri(1,6);return QQ(r`Réduis $${a}x^2+${b}x+${c}x$`,polyC(a,b+c,0),[polyC(0,a+b+c,0),`${a+b+c}x^2`,polyC(a+b,c,0)],r`$x^2$ reste à part ; $${b}x+${c}x=${b+c}x$.`,['x² et x ne s\'additionnent pas.']);},
 ]},
{id:'lit2',title:'Développer',
 hook:`<p>Un rectangle mesure <b>5</b> de large et <b>x + 3</b> de long.</p><p>Comment écrire son aire sans parenthèses ? 📐</p>`,
 rule:r`<div class="legend"><div>$k(a+b)=ka+kb$ <small>(on distribue $k$ à chaque terme)</small></div><div>$(a+b)(c+d)=ac+ad+bc+bd$ <small>(chaque terme avec chaque terme)</small></div><div>Aire : $5(x+3)=5x+15$</div></div>`,
 ex:()=>{const a=nz(-6,6),b=nz(-6,6);return {title:r`Développer $(x${a<0?'':'+'}${a})(x${b<0?'':'+'}${b})$`,lines:[r`$x\times x=x^2$`,r`$x\times${parC(b)}+${parC(a)}\times x=${a+b}x$`,r`$${parC(a)}\times${parC(b)}=${a*b}$`,r`Résultat : $${polyC(1,a+b,a*b)}$ ✅`]};},
 drill:[
  function k1(){const k=nz(-7,7),b=nz(-9,9);return QQ(r`Développe $${k}(x${b<0?'':'+'}${b})$`,polyC(0,k,k*b),[polyC(0,k,b),polyC(0,k,k+b),polyC(0,k,-k*b)],r`$${k}\times x=${k}x$ et $${k}\times${parC(b)}=${k*b}$.`,['Multiplie le nombre devant par CHAQUE terme de la parenthèse.']);},
  function dbl(){const a=nz(-6,6),b=nz(-6,6);return QQ(r`Développe $(x${a<0?'':'+'}${a})(x${b<0?'':'+'}${b})$`,polyC(1,a+b,a*b),[polyC(1,0,a*b),polyC(1,a*b,a+b),polyC(1,a+b,a+b)],r`$x^2+${parC(b)}x+${parC(a)}x+${parC(a)}\times${parC(b)}=${polyC(1,a+b,a*b)}$.`,['Chaque terme de la 1ʳᵉ parenthèse avec chaque terme de la 2ᵉ.','Il y a 4 produits.']);},
  function neg(){const a=ri(1,9),b=ri(1,9);return QQ(r`Développe $-(${polyC(0,a,-b)})$`,polyC(0,-a,b),[polyC(0,-a,-b),polyC(0,a,b),polyC(0,a,-b)],r`Le signe moins devant change tous les signes.`,['Un « − » devant une parenthèse change le signe de chaque terme.']);},
 ]},
{id:'lit3',title:'Factoriser',
 hook:`<p>$6x+15$ : peux-tu l'écrire comme un <b>produit</b>, c'est-à-dire « quelque chose × quelque chose » ? 🔍</p>`,
 rule:r`<p>Factoriser, c'est l'inverse de développer : on cherche un <b>facteur commun</b> et on le sort devant.</p><div class="legend"><div>$ka+kb=k(a+b)$</div><div>$6x+15=3\times2x+3\times5=3(2x+5)$</div><div>$x^2+4x=x(x+4)$</div></div>`,
 ex:()=>{const k=ri(2,7),a=ri(1,5),b=ri(1,9);if(gcdC(a,b)>1)return {title:r`Factoriser $${k*2}x+${k*3}$`,lines:[r`Facteur commun : $${k}$`,r`$${k*2}x+${k*3}=${k}\times2x+${k}\times3$`,r`$=${k}(2x+3)$ ✅`]};return {title:r`Factoriser $${polyC(0,k*a,k*b)}$`,lines:[r`Facteur commun : $${k}$`,r`$${k*a}x+${k*b}=${k}\times${a===1?'':a}x+${k}\times${b}$`,r`$=${k}(${polyC(0,a,b)})$ ✅`]};},
 drill:[
  function f1(){const k=ri(2,9),a=ri(1,5),b=nz(-9,9);if(gcdC(a,b)>1)return f1();return QQ(r`Factorise $${polyC(0,k*a,k*b)}$`,`${k}(${polyC(0,a,b)})`,[`${k}(${polyC(0,k*a,b)})`,`${k*a}(x${b<0?'':'+'}${b})`,`${k}(${polyC(0,a,-b)})`],r`Facteur commun $${k}$ : on vérifie en redéveloppant.`,['Quel nombre divise les deux termes ?','Vérifie en développant ta réponse.']);},
  function f2(){const a=nz(-9,9);return QQ(r`Factorise $${polyC(1,a,0)}$`,`x(x${a<0?'':'+'}${a})`,[`x^2(${a<0?'':'+'}${a})`,`${a}(x+1)`,`x(x${a<0?'+':'-'}${Math.abs(a)})`],r`Les deux termes contiennent $x$ : $x\times x+x\times${parC(a)}$.`,['Les deux termes contiennent x.']);},
  function chk(){const k=ri(2,6),a=ri(2,5),b=ri(1,9);return QQ(r`Lequel est égal à $${polyC(0,k*a,k*b)}$ ?`,`${k}(${polyC(0,a,b)})`,[`${k}(${polyC(0,a,k*b)})`,`${k*a}(x+${b})`,`${k}x(${a}+${b})`],r`On développe : $${k}(${polyC(0,a,b)})=${polyC(0,k*a,k*b)}$ ✓.`,['Développe chaque proposition pour vérifier.']);},
 ]},
]});

/* ------------------------- GÉOMÉTRIE DU COLLÈGE ------------------------- */
chapter({key:'tha',label:'Thalès & trigo',icon:'📐',group:G0,c:['#f472b6','#db2777','#831843'],notions:[
{id:'tha1',title:'Le théorème de Thalès',
 hook:`<p>Un bâton de <b>1 m</b> fait une ombre de <b>2 m</b>. Au même moment, l'ombre d'un arbre mesure <b>16 m</b>.</p><p>Quelle est la hauteur de l'arbre ? 🌳</p>`,
 rule:r`<p>Deux droites parallèles coupent deux droites qui se croisent en $A$ : les longueurs sont <b>proportionnelles</b>.</p><div class="legend"><div>$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$</div><div>C'est un agrandissement / réduction.</div></div><p>Arbre : $\dfrac{h}{1}=\dfrac{16}{2}$, donc $h=8$ m.</p>`,
 ex:()=>{const AM=ri(2,5),k=pick([2,3]),BC=ri(3,9)*k;return {title:r`$(MN)\parallel(BC)$, $AM=${AM}$, $AB=${AM*k}$, $BC=${BC}$. Calculer $MN$.`,lines:[r`Thalès : $\dfrac{AM}{AB}=\dfrac{MN}{BC}$`,r`$\dfrac{${AM}}{${AM*k}}=\dfrac{MN}{${BC}}$`,r`$MN=\dfrac{${AM}\times${BC}}{${AM*k}}=${fmt(AM*BC/(AM*k))}$ ✅`]};},
 drill:[
  function mn(){const AM=ri(2,6),k=pick([2,3,4]),BC=ri(2,8)*k;return QQ(r`$(MN)\parallel(BC)$, $AM=${AM}$, $AB=${AM*k}$, $BC=${BC}$. $MN=\;?$`,fmt(BC/k),[fmt(BC*k),fmt(BC-AM),fmt(AM*k)],r`$MN=BC\times\dfrac{AM}{AB}=${BC}\times\dfrac{${AM}}{${AM*k}}=${fmt(BC/k)}$.`,['Les longueurs sont proportionnelles.','Le petit triangle est '+k+' fois plus petit.']);},
  function ab(){const AM=ri(2,6),k=pick([2,3]),MN=ri(2,7);return QQ(r`$(MN)\parallel(BC)$, $AM=${AM}$, $MN=${MN}$, $BC=${MN*k}$. $AB=\;?$`,String(AM*k),[String(AM+k),String(MN*k),String(AM*MN)],r`$\dfrac{AB}{AM}=\dfrac{BC}{MN}=${k}$, donc $AB=${AM}\times${k}=${AM*k}$.`,['BC est combien de fois plus grand que MN ?']);},
  function shadow(){const b=pick([1,2]),s=b*pick([2,3]),S=s*ri(3,8);return QQ(r`Un bâton de $${b}$ m a une ombre de $${s}$ m. L'ombre d'un poteau mesure $${S}$ m. Sa hauteur ?`,fmt(S*b/s)+r`\text{ m}`,[fmt(S*s/b)+r`\text{ m}`,fmt(S-s+b)+r`\text{ m}`,fmt(S/b)+r`\text{ m}`],r`$h=\dfrac{${S}\times${b}}{${s}}=${fmt(S*b/s)}$ m.`,['C\'est une situation de proportionnalité (Thalès).']);},
 ]},
{id:'tha2',title:'La trigonométrie du triangle rectangle',
 hook:`<p>Une échelle de <b>5 m</b> fait un angle de <b>60°</b> avec le sol.</p><p>À quelle distance du mur est son pied ? 🪜</p>`,
 rule:r`<p>Dans un triangle <b>rectangle</b>, pour un angle aigu :</p><div class="legend"><div>$\cos=\dfrac{\text{adjacent}}{\text{hypoténuse}}$</div><div>$\sin=\dfrac{\text{opposé}}{\text{hypoténuse}}$</div><div>$\tan=\dfrac{\text{opposé}}{\text{adjacent}}$</div><div>Moyen mnémotechnique : <b>CAH SOH TOA</b></div></div><p>Échelle : $5\times\cos60°=5\times0{,}5=2{,}5$ m.</p>`,
 ex:()=>{const h=pick([4,6,8,10,12]);return {title:r`Hypoténuse $${h}$ cm, angle $30°$. Côté opposé ?`,lines:[r`$\sin30°=\dfrac{\text{opposé}}{\text{hypoténuse}}$`,r`$\text{opposé}=${h}\times\sin30°=${h}\times0{,}5$`,r`$=${fmt(h/2)}$ cm ✅`]};},
 drill:[
  function which(){const f=pick(['cos','sin','tan']);const G={cos:r`\dfrac{\text{adjacent}}{\text{hypoténuse}}`,sin:r`\dfrac{\text{opposé}}{\text{hypoténuse}}`,tan:r`\dfrac{\text{opposé}}{\text{adjacent}}`};return QQ('Dans un triangle rectangle, $\\'+f+'$ d\'un angle $=\\;?$',G[f],Object.keys(G).filter(k=>k!==f).map(k=>G[k]).concat([r`\dfrac{\text{hypoténuse}}{\text{opposé}}`]),r`CAH SOH TOA : ${f==='cos'?'Cos = Adjacent / Hypoténuse':f==='sin'?'Sin = Opposé / Hypoténuse':'Tan = Opposé / Adjacent'}.`,['Pense à CAH SOH TOA.']);},
  function adj(){const h=pick([2,4,6,8,10,20]);return QQ(r`Hypoténuse $${h}$, angle $60°$ ($\cos60°=0{,}5$). Côté adjacent ?`,fmt(h/2),[fmt(h*2),fmt(h-60/10),fmt(h*.6)],r`$\text{adjacent}=${h}\times\cos60°=${h}\times0{,}5=${fmt(h/2)}$.`,['Adjacent et hypoténuse : c\'est le cosinus.']);},
  function cosv(){const h=pick([5,10,15,20,25,30]),c=pick([.6,.8]);return QQ(r`Triangle rectangle : hypoténuse $${h}$ et $\cos\widehat{A}=${fmt(c)}$. Côté adjacent à $\widehat{A}$ ?`,fmt(h*c),[fmt(h/c),fmt(h*(1-c)),fmt(h+c)],r`$\text{adjacent}=\text{hypoténuse}\times\cos\widehat{A}=${h}\times${fmt(c)}=${fmt(h*c)}$.`,['cos = adjacent ÷ hypoténuse','Donc adjacent = hypoténuse × cos']);},
  function hyp(){const o=pick([3,4,5,6,7]);return QQ(r`Côté opposé $${o}$, angle $30°$ ($\sin30°=0{,}5$). Hypoténuse ?`,String(o*2),[fmt(o/2),String(o+30),String(o*3)],r`$\sin30°=\dfrac{${o}}{h}$, donc $h=\dfrac{${o}}{0{,}5}=${o*2}$.`,['Opposé et hypoténuse : c\'est le sinus.','h = opposé ÷ sin']);},
 ]},
{id:'tha3',title:'Les volumes',
 hook:`<p>Un aquarium mesure <b>50 cm × 30 cm × 40 cm</b>.</p><p>Combien de litres d'eau peut-il contenir ? 🐠</p>`,
 rule:r`<div class="legend"><div>Pavé : $V=L\times l\times h$</div><div>Cube : $V=c^3$</div><div>Cylindre : $V=\pi r^2h$</div><div>Pyramide, cône : $V=\dfrac{\text{aire de base}\times h}{3}$</div><div>$1$ L $=1$ dm³ $=1000$ cm³</div></div><p>Aquarium : $50\times30\times40=60\,000$ cm³ $=60$ L.</p>`,
 ex:()=>{const r0=ri(2,5),h=ri(3,10);return {title:r`Cylindre de rayon $${r0}$ cm et de hauteur $${h}$ cm. Volume ?`,lines:[r`$V=\pi r^2h$`,r`$V=\pi\times${r0}^2\times${h}=\pi\times${r0*r0}\times${h}$`,r`$V=${r0*r0*h}\pi\approx${fmt(Math.round(r0*r0*h*Math.PI*10)/10)}$ cm³ ✅`]};},
 drill:[
  function pave(){const L=ri(2,9),l=ri(2,6),h=ri(2,5);return QQ(r`Pavé de $${L}\times${l}\times${h}$ cm. Volume ?`,`${L*l*h}\\text{ cm}^3`,[`${L+l+h}\\text{ cm}^3`,`${2*(L*l+l*h+L*h)}\\text{ cm}^3`,`${L*l}\\text{ cm}^3`],r`$${L}\times${l}\times${h}=${L*l*h}$ cm³.`,['Longueur × largeur × hauteur.']);},
  function cube(){const c=ri(3,9);return QQ(r`Cube d'arête $${c}$ cm. Volume ?`,`${c**3}\\text{ cm}^3`,[`${3*c}\\text{ cm}^3`,`${c*c}\\text{ cm}^3`,`${6*c*c}\\text{ cm}^3`],r`$${c}^3=${c}\times${c}\times${c}=${c**3}$ cm³.`,['Arête × arête × arête.']);},
  function cyl(){const r0=ri(1,5),h=ri(2,10);return QQ(r`Cylindre : rayon $${r0}$, hauteur $${h}$. Volume exact ?`,`${r0*r0*h}\\pi`,[`${2*r0*h}\\pi`,`${r0*h}\\pi`,`${r0*r0+h}\\pi`],r`$\pi\times${r0}^2\times${h}=${r0*r0*h}\pi$.`,['V = π × r² × h','Attention : r au carré.']);},
  function litre(){const v=pick([1000,2000,5000,500,250,60000]);return QQ(r`$${nb(v)}$ cm³, c'est combien de litres ?`,fmt(v/1000)+r`\text{ L}`,[fmt(v/100)+r`\text{ L}`,fmt(v/10)+r`\text{ L}`,fmt(v)+r`\text{ L}`],r`$1$ L $=1000$ cm³, donc $${nb(v)}\div1000=${fmt(v/1000)}$ L.`,['1 L = 1 000 cm³']);},
 ]},
]});
