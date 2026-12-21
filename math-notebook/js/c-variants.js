/* =====================================================================
   VARIANTES des exercices rédigés : même question, mêmes pièges, même explication,
   mais d'autres nombres à chaque fois (toujours calculables de tête).
   VAR[notion][position] = fonction qui renvoie un exercice complet.
   Les exercices sans variante (questions de cours) restent fixes.
   ===================================================================== */
(function(){
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const gc=(a,b)=>b?gc(b,a%b):Math.abs(a);
const F=(a,b)=>df(a,b);
const FS=(a,b)=>{const g=gc(a,b);return b/g===1?String(a/g):df(a/g,b/g);};      // fraction simplifiée
const E=x=>{const s=(Math.round(x*100)/100).toFixed(2);return (s.endsWith('.00')?s.slice(0,-3):s.replace('.',','))+' €';};
const N=x=>String(Math.round(x*1000)/1000).replace('.',',');
const M=x=>'$'+x+'$';
const PARTS={2:'demis',3:'tiers',4:'quarts',5:'cinquièmes',6:'sixièmes',7:'septièmes',8:'huitièmes',9:'neuvièmes',10:'dixièmes',12:'douzièmes'};
const uniq=(good,arr)=>arr.filter((x,i)=>x[0]!==good&&arr.findIndex(y=>y[0]===x[0])===i);
const I=(q,a,s,h)=>({q,a:typeof a==='number'?String(Math.round(a*1e6)/1e6).replace('.','{,}'):String(a),t:'input',s,h});
const C=(q,a,d,s,h)=>({q,a,d:uniq(a,d),s,h});
const YN=(q,yes,whyNo,whyYes,s)=>({q,a:B(yes?'Oui':'Non'),d:[[B(yes?'Non':'Oui'),yes?whyNo:whyYes]],s});

const V={};

/* ---------------- FRACTIONS ---------------- */
V.fr1={
0(){const n=pk([5,6,7,8,9,10,12]);let k=rr(2,n-2);if(2*k===n)k++;
  return C(`Une tablette a ${n} carrés. Tu en manges ${k}. Quelle fraction de la tablette as-tu mangée ?`,F(k,n),
   [[F(n,k),`C'est inversé : en bas, le nombre total de parts (${n}) ; en haut, les parts prises (${k}).`],[F(k,n-k),`${n-k}, c'est ce qui reste. Le dénominateur est le total : ${n}.`],[F(n-k,n),`${n-k}/${n}, c'est la part qui reste, pas celle que tu as mangée.`]],
   [['Total',`la tablette est partagée en ${n} parts égales → en bas, ${n}`],['Pris',`tu en prends ${k} → en haut, ${k}`]]);},
1(){const q=pk([3,4,5,6,8]),p=rr(q+1,2*q-1),P=PARTS[q];
  return C(`Dans $${F(p,q)}$, que représente le ${q} ?`,B('En combien de parts on coupe chaque pizza'),
   [[B('Le nombre de parts prises'),`Les parts prises, c'est le nombre du haut (${p}). Le ${q}, en bas, donne la taille des parts : chaque pizza est coupée en ${q}, ce sont des ${P}.`],[B('Le nombre de pizzas'),`${p}/${q} ne veut pas dire « ${q} pizzas ». Le ${q} dit qu'on coupe chaque pizza en ${q} parts égales (des ${P}). On prend ${p} de ces parts : une pizza entière (${q} ${P}) et encore ${p-q}.`]],
   [[`En bas : ${q}`,`chaque pizza est coupée en ${q} parts égales : des ${P}`],[`En haut : ${p}`,`on prend ${p} de ces ${P}`],['Donc',`${p}/${q} = 1 pizza entière + ${p-q} ${P}`]]);},
2(){const q=pk([4,6,8,10]);let p=rr(1,q-1);if(2*p===q)p=p+1<q?p+1:p-1;const plus=2*p>q,h=q/2;
  return C(`$${F(p,q)}$ d'une pizza : plus ou moins qu'une demi-pizza ?`,B(plus?'Plus':'Moins'),
   [[B(plus?'Moins':'Plus'),`Une demi-pizza, c'est ${h}/${q}. Et ${p}/${q} est ${plus?'plus grand':'plus petit'} que ${h}/${q}.`],[B('Autant'),`La moitié, c'est ${h} ${PARTS[q]} ; ici on en a ${p}.`]],
   [['Moitié',`1/2 = ${h}/${q}`],['Comparer',`${p}/${q} ${plus?'>':'<'} ${h}/${q}`]]);},
3(){const q=rr(3,8);let p=rr(Math.max(1,q-3),q+4);if(p===q)p++;const y=p>q;
  return YN(`$${F(p,q)}$ est-il plus grand que 1 ?`,y,`1 = ${q}/${q}. Avec ${p} ${PARTS[q]||'parts'}, on dépasse : ${p}/${q} > 1.`,`1 = ${q}/${q}. Avec seulement ${p} ${PARTS[q]||'parts'}, on n'atteint pas une unité.`,
   [['Repère',`1 = ${q}/${q}`],['Comparer',`${p}/${q} ${y?'>':'<'} ${q}/${q} = 1`]]);},
4(){const q=pk([2,3,4,5,10]),n=rr(2,6);return I(`Combien de ${PARTS[q]} y a-t-il dans ${n} unités ?`,n*q,[['Une unité',`${q} ${PARTS[q]}`],[`${n} unités`,`${n} × ${q} = ${n*q}`]],`Combien de ${PARTS[q]} dans 1 unité ?`);},
5(){const q=rr(2,9),k=rr(2,9),p=q*k;
  return C(`$${F(p,q)}$ s'écrit plus simplement…`,String(k),[[String(p-q),`${p} − ${q} ? Non : une fraction est une division. ${p}/${q} = ${p} ÷ ${q}.`],[String(p*q),`${p} × ${q} ? Non : la barre de fraction veut dire « divisé par ».`]],
   [['Sens',`${p}/${q} = ${p} ÷ ${q}`],['Calcul',`${p} ÷ ${q} = ${k}`]]);},
6(){const b=rr(3,12);let a=rr(1,b-1);
  return C(`$${F(a,b)}$ est le résultat de la division…`,`${a}\\div${b}`,
   [[`${b}\\div${a}`,`C'est dans l'autre sens : on lit de haut en bas, ${a} divisé par ${b}. Image : ${a} pizza${a>1?'s':''} partagée${a>1?'s':''} entre ${b} personnes.`],[`${a}\\times${b}`,`La barre de fraction veut dire « divisé par », pas « fois ».`]],
   [['Règle','la barre de fraction = « divisé par »'],['On lit de haut en bas',`${a}/${b} = ${a} ÷ ${b}`]]);},
7(){const [t,m,txt]=pk([['Un quart',15,'60 ÷ 4'],['Un tiers',20,'60 ÷ 3'],['Une demi',30,'60 ÷ 2'],['Trois quarts',45,'3 × 15'],['Deux tiers',40,'2 × 20'],['Un sixième',10,'60 ÷ 6'],['Un douzième',5,'60 ÷ 12']]);
  return I(`${t} d'heure, c'est combien de minutes ?`,m,[['Une heure','60 minutes'],['Calcul',`${txt} = ${m}`]]);},
8(){const n=rr(3,12);return C('Quelle fraction est égale à 1 ?',F(n,n),[[F(1,n),`1/${n}, c'est une seule part sur ${n}.`],[F(n,1),`${n}/1 = ${n} ÷ 1 = ${n}.`]],[['Idée',`${n} parts sur ${n} : on a tout`],['Donc',`${n}/${n} = 1`]]);},
9(){const q=rr(3,6),u=rr(1,3),r=rr(1,q-1),p=u*q+r,r2=r===1?2:r-1;
  return C(`$${F(p,q)}$ = combien d'unités et de ${PARTS[q]} ?`,`${u}+${F(r,q)}`,
   [[`${u}+${F(r2,q)}`,`${u} unité${u>1?'s':''} = ${u*q} ${PARTS[q]} ; il reste ${p} − ${u*q} = ${r}.`],[`${u+1}+${F(r,q)}`,`${u+1} unités = ${(u+1)*q} ${PARTS[q]} : c'est déjà plus que ${p}.`]],
   [['Unités',`${u*q}/${q} = ${u}`],['Reste',`${p} − ${u*q} = ${r}`],['Résultat',`${p}/${q} = ${u} + ${r}/${q}`]]);},
};
const BASE=[[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[1,4]];
V.fr2={
0(){const [a,b]=pk(BASE),k=rr(2,5);
  return C(`Laquelle est égale à $${F(a,b)}$ ?`,F(a*k,b*k),[[F(a+k,b+k),`On a ajouté ${k} en haut et en bas : ça change la valeur. Il faut MULTIPLIER haut et bas par le même nombre.`],[F(a*k,b+k),`Le haut a été multiplié par ${k}, mais pas le bas.`],[F(b,a),'C\'est la fraction retournée : elle n\'a pas la même valeur.']],
   [['Multiplier haut et bas',`${a} × ${k} = ${a*k} et ${b} × ${k} = ${b*k}`],['Donc',`${a}/${b} = ${a*k}/${b*k}`]]);},
1(){const [a,b]=pk(BASE),k=rr(2,6);return I(`Complète : $${F(a,b)}=${F('?',b*k)}$`,a*k,[['En bas',`${b} × ${k} = ${b*k}`],['En haut aussi',`${a} × ${k} = ${a*k}`]],`Par combien a-t-on multiplié ${b} pour obtenir ${b*k} ?`);},
2(){const [a,b]=pk(BASE.filter(x=>x[0]>1).concat([[5,7],[4,9]])),k=rr(2,5);return I(`Complète : $${F(a,b)}=${F(a*k,'?')}$`,b*k,[['En haut',`${a} × ${k} = ${a*k}`],['En bas aussi',`${b} × ${k} = ${b*k}`]],`${a} a été multiplié par ${k}.`);},
3(){const [a,b]=pk([[3,4],[2,3],[3,5],[5,6],[4,5],[5,7]]);
  return C(`Simplifie $${F(2*a,2*b)}$`,F(a,b),[[F(2*a-2,2*b-2),'On a soustrait 2 en haut et en bas : interdit, on doit DIVISER haut et bas par le même nombre.'],[F(b,a),'C\'est la fraction retournée.']],
   [['Diviseur commun',`${2*a} et ${2*b} sont pairs`],['÷ 2',`${2*a}/${2*b} = ${a}/${b}`]]);},
4(){const [a,b]=pk([[2,3],[3,4],[2,5],[3,5],[5,6]]),k=pk([4,6,8,9]),p=k===9?3:2;
  return C(`Simplifie au maximum $${F(a*k,b*k)}$`,F(a,b),[[F(a*k/p,b*k/p),`On a divisé par ${p}, c'est bien, mais on peut encore diviser par ${k/p}.`],[F(a*k-k,b*k-k),'On ne soustrait pas : on divise haut et bas par le même nombre.']],
   [['Plus grand diviseur commun',`${k}`],[`÷ ${k}`,`${a*k}/${b*k} = ${a}/${b}`]]);},
5(){const [a,b]=pk(BASE),k=rr(2,5);return YN(`$${F(a,b)}$ et $${F(a*k,b*k)}$ sont-elles égales ?`,true,`Elles sont égales : haut et bas ont été multipliés par ${k}. On coupe chaque part en ${k} : ${k} fois plus de parts, et on en prend ${k} fois plus.`,'',[['Bas',`${b} × ${k} = ${b*k}`],['Haut',`${a} × ${k} = ${a*k}`],['Conclusion','même valeur']]);},
6(){const [a,b]=pk([[1,2],[2,3],[3,4],[1,3],[3,5],[4,5]]);return YN(`$${F(a,b)}$ et $${F(a+1,b+1)}$ sont-elles égales ?`,false,'',`On a ajouté 1 en haut et en bas : ça change la valeur. Il manque ${b-a}/${b} pour faire une unité dans un cas, ${b-a}/${b+1} dans l'autre : ce n'est pas pareil.`,[['Ajouter ≠ multiplier','on a ajouté 1 en haut et en bas'],['Donc',`${a}/${b} ≠ ${a+1}/${b+1}`]]);},
7(){const [a,b]=pk([[3,5],[2,3],[3,4],[2,5],[4,5]]),k=pk([3,5,7]);
  return C(`Simplifie $${F(a*k,b*k)}$`,F(a,b),[[F(a*k-k,b*k-k),`On a soustrait ${k} : interdit. On divise haut et bas par ${k}.`],[F(b,a),'C\'est la fraction retournée.']],[['Diviseur commun',`${k}`],[`÷ ${k}`,`${a}/${b}`]]);},
8(){const [a,b]=pk([[2,3],[1,2],[3,4],[2,5],[1,3]]),k1=rr(2,3),k2=rr(4,6),w=F(a+1,b+1);
  return C(`Laquelle n'est PAS égale à $${F(a,b)}$ ?`,w,[[F(a*k1,b*k1),`${a*k1}/${b*k1} est bien égale : haut et bas multipliés par ${k1}. Il fallait trouver celle qui n'est PAS égale.`],[F(a*k2,b*k2),`${a*k2}/${b*k2} est bien égale : haut et bas multipliés par ${k2}.`]],
   [[`Tester ${a+1}/${b+1}`,'on a ajouté 1 en haut et en bas, sans multiplier → pas égale']]);},
9(){const [a,b]=pk([[3,4],[2,3],[4,5],[5,6],[3,5]]),k=pk([6,8,9,12]),p=k%2?3:2;
  return C(`Simplifie au maximum $${F(a*k,b*k)}$`,F(a,b),[[F(a*k/p,b*k/p),`On a divisé par ${p}, mais on peut encore diviser par ${k/p}.`],[F(b,a),'C\'est la fraction retournée.']],
   [['Plus grand diviseur commun',`${k}`],[`÷ ${k}`,`${a}/${b}`]]);},
};
V.fr3={
0(){const q=rr(5,12),p1=rr(1,q-1);let p2=rr(1,q-1);if(p2===p1)p2=p1<q-1?p1+1:p1-1;const g=Math.max(p1,p2),l=Math.min(p1,p2);
  return C(`Le plus grand : $${F(p1,q)}$ ou $${F(p2,q)}$ ?`,F(g,q),[[F(l,q),`Les deux pizzas sont coupées pareil, en ${q} parts. Avec ${g} parts, on a plus qu'avec ${l}.`]],[['Même taille de parts',`des ${PARTS[q]||'parts égales'}`],['On compte les parts',`${g} > ${l}`]]);},
1(){const a=rr(2,6);let b=rr(2,9);if(b===a)b++;const s=Math.min(a,b),g=Math.max(a,b);
  return C(`Le plus grand : $${F(1,a)}$ ou $${F(1,b)}$ ?`,F(1,s),[[F(1,g),`Couper en ${g} donne des parts plus petites que couper en ${s}. Plus on coupe, plus la part est petite.`]],[['Image',`1 pizza pour ${s} personnes, ou pour ${g} ?`],['Donc',`1/${s} > 1/${g}`]]);},
2(){const t=[2,3,4,5,6,8,10];const x=pk(t.slice(0,3));let y=pk(t.filter(v=>v>x));let z=pk(t.filter(v=>v>y)||[10]);if(!z)z=10;
  return C(`Range du plus petit au plus grand : $${F(1,y)}$, $${F(1,x)}$, $${F(1,z)}$`,`${F(1,z)}<${F(1,y)}<${F(1,x)}`,[[`${F(1,x)}<${F(1,y)}<${F(1,z)}`,'C\'est l\'inverse : plus on coupe la pizza, plus la part est petite.']],[[`1/${z}`,'la pizza la plus coupée : la plus petite part'],[`1/${x}`,'la moins coupée : la plus grosse part']]);},
3(){const L=[[2,3,3,5],[3,4,2,3],[2,5,1,3],[3,5,1,2],[1,3,2,7],[2,3,3,4],[3,8,1,3]];const [a,b,c,d]=pk(L);const v1=a*d,v2=c*b,G=v1>v2?F(a,b):F(c,d),Lo=v1>v2?F(c,d):F(a,b);
  return C(`Le plus grand : $${F(a,b)}$ ou $${F(c,d)}$ ?`,G,[[Lo,`Avec le même dénominateur ${b*d} : ${a}/${b} = ${v1}/${b*d} et ${c}/${d} = ${v2}/${b*d}.`]],[['Même dénominateur',`${b*d}`],['Comparer',`${v1}/${b*d} et ${v2}/${b*d}`]]);},
4(){const n=rr(2,9);return C(`Le plus grand : $${F(n-1,n)}$ ou $${F(n,n+1)}$ ?`,F(n,n+1),[[F(n-1,n),`Regarde ce qui manque pour faire 1 : 1/${n} dans un cas, 1/${n+1} dans l'autre. Il manque moins à ${n}/${n+1} : il est plus grand.`]],[['Ce qui manque',`1/${n} et 1/${n+1}`],['Comparer',`1/${n+1} < 1/${n}, donc ${n}/${n+1} est plus près de 1`]]);},
5(){const q=rr(3,9);let p=rr(q-2,q+3);if(p<1)p=1;const r=p>q?'Plus grand':p<q?'Plus petit':'Égal';
  return C(`$${F(p,q)}$ comparé à 1 ?`,B(r),['Plus grand','Plus petit','Égal'].filter(x=>x!==r).map(x=>[B(x),`1 = ${q}/${q}. Ici on a ${p} ${PARTS[q]||'parts'} : ${p}/${q} est ${r.toLowerCase()} ${r==='Égal'?'à':'que'} 1.`]),[['Repère',`1 = ${q}/${q}`],['Comparer',`${p} et ${q}`]]);},
6(){const n=rr(3,8),m=rr(n+1,10);return C(`Le plus proche de 1 : $${F(n-1,n)}$ ou $${F(m-1,m)}$ ?`,F(m-1,m),[[F(n-1,n),`Il manque 1/${n} au premier et 1/${m} au second. 1/${m} est plus petit : ${m-1}/${m} est plus près de 1.`]],[['Ce qui manque',`1/${n} et 1/${m}`],['Le plus petit manque',`1/${m}`]]);},
7(){const p=rr(1,9);let x=rr(1,9);if(x===p)x=p<9?p+1:p-1;const G=p>x?F(p,10):`0{,}${x}`,Lo=p>x?`0{,}${x}`:F(p,10);
  return C(`Le plus grand : $${F(p,10)}$ ou $0{,}${x}$ ?`,G,[[Lo,`${p}/10 se lit « ${p} dixièmes », c'est 0,${p}. Et 0,${p} ${p>x?'>':'<'} 0,${x}.`]],[['Écrire en décimal',`${p}/10 = 0,${p}`],['Comparer',`0,${p} et 0,${x}`]]);},
8(){const ok=pk([[3,4],[2,3],[3,5],[5,8],[4,5],[5,6],[7,10]]),lo=pk([[1,3],[2,5],[1,4],[3,8],[2,7]]),hi=pk([[5,4],[3,2],[7,6],[4,3]]);
  return C('Quelle fraction est entre $\\dfrac{1}{2}$ et 1 ?',F(...ok),[[F(...lo),`${lo[0]}/${lo[1]} est moins qu'une demi-pizza (${lo[0]} < moitié de ${lo[1]}).`],[F(...hi),`${hi[0]}/${hi[1]} dépasse 1 (le haut est plus grand que le bas).`]],[['Repères',`plus que la moitié : ${ok[0]} > ${ok[1]}/2 ; moins que 1 : ${ok[0]} < ${ok[1]}`]]);},
9(){const [a,b,c,d]=pk([[5,6,7,9],[3,4,5,7],[4,5,5,7],[2,3,5,8],[5,8,3,5],[7,10,2,3]]);const v1=a*d,v2=c*b,G=v1>v2?F(a,b):F(c,d),Lo=v1>v2?F(c,d):F(a,b);
  return C(`Le plus grand : $${F(a,b)}$ ou $${F(c,d)}$ ?`,G,[[Lo,`Même dénominateur ${b*d} : ${a}/${b} = ${v1}/${b*d} et ${c}/${d} = ${v2}/${b*d}.`]],[['Même dénominateur',`${b*d}`],['Comparer',`${v1} et ${v2}`]]);},
};
V.fr4={
0(){const q=rr(5,12),a=rr(1,q-3),b=rr(1,q-1-a);return I(`$${F(a,q)}+${F(b,q)}=${F('?',q)}$`,a+b,[['Même taille de parts',`des ${PARTS[q]||'parts égales'}`],['On compte',`${a} + ${b} = ${a+b}`]]);},
1(){const q=rr(5,11),a=rr(1,q-3),b=rr(1,q-1-a);return C(`$${F(a,q)}+${F(b,q)}$ ?`,F(a+b,q),[[F(a+b,2*q),`On a additionné les dénominateurs. Mais la taille des parts ne change pas : ce sont toujours des ${PARTS[q]||'parts de 1/'+q}. On additionne seulement les parts.`]],[['Même dénominateur','on garde le bas'],['On additionne les hauts',`${a} + ${b} = ${a+b}`]]);},
2(){const b=pk([2,4,5]);return C(`$${F(1,b)}+${F(1,2*b)}$ ?`,F(3,2*b),[[F(2,3*b),'On a additionné hauts et bas séparément : interdit. On met d\'abord au même dénominateur.']],[['Même dénominateur',`1/${b} = 2/${2*b}`],['Additionner',`2/${2*b} + 1/${2*b} = 3/${2*b}`]]);},
3(){const b=pk([3,4,5,6]);return C(`Termine : $${F(1,b)}+${F(1,2*b)}=${F(2,2*b)}+${F(1,2*b)}=\\;?$`,FS(3,2*b),[[F(2,3*b),'On additionne les hauts, on garde le bas.']],[['Additionner',`2/${2*b} + 1/${2*b} = 3/${2*b}`],['Simplifier',`= ${FS(3,2*b).replace(/\\dfrac\{(\d+)\}\{(\d+)\}/,'$1/$2')}`]]);},
4(){const [a,b,c,d]=pk([[2,3,1,4],[1,2,1,3],[1,3,1,4],[1,2,2,5],[3,4,1,3],[2,5,1,3]]);const n=a*d+c*b,m=b*d;
  return C(`$${F(a,b)}+${F(c,d)}$ ?`,FS(n,m),[[F(a+c,b+d),'On n\'additionne pas les dénominateurs : on met d\'abord les deux fractions sur le même dénominateur.']],[['Même dénominateur',`${a}/${b} = ${a*d}/${m} ; ${c}/${d} = ${c*b}/${m}`],['Additionner',`${a*d}/${m} + ${c*b}/${m} = ${n}/${m}`]]);},
5(){const [a,b,c,d]=pk([[3,4,1,2],[5,6,1,2],[7,8,1,4],[2,3,1,6],[5,8,1,2],[3,4,1,8]]);const m=Math.max(b,d),n=a*(m/b)-c*(m/d);
  return C(`$${F(a,b)}-${F(c,d)}$ ?`,FS(n,m),[[b-d>0?F(a-c,b-d):F(a+c,m),'On ne soustrait pas les dénominateurs : on met au même dénominateur d\'abord.']],[['Même dénominateur',`${a}/${b} = ${a*(m/b)}/${m} ; ${c}/${d} = ${c*(m/d)}/${m}`],['Soustraire',`${a*(m/b)}/${m} − ${c*(m/d)}/${m} = ${n}/${m}`]]);},
6(){const q=rr(3,10),p=rr(1,q-1);return C(`$1-${F(p,q)}$ ?`,F(q-p,q),[[F(p,q),`${p}/${q}, c'est ce qu'on enlève. 1 = ${q}/${q}, il reste ${q-p}/${q}.`],[F(1,q),`1 = ${q}/${q} ; on enlève ${p} parts, il en reste ${q-p}.`]],[['Une unité',`1 = ${q}/${q}`],['Enlever',`${q} − ${p} = ${q-p}`]]);},
7(){const [a,b,c,d]=pk([[5,6,1,3],[7,8,1,2],[3,4,1,4],[5,6,1,2],[9,10,1,5],[2,3,1,3]]);const m=Math.max(b,d),n=a*(m/b)-c*(m/d);
  return C(`$${F(a,b)}-${F(c,d)}$ ?`,FS(n,m),[[b-d>0?F(a-c,b-d):F(a+c,m),'On ne soustrait pas les dénominateurs : même dénominateur d\'abord.']],[['Même dénominateur',`${a}/${b} = ${a*(m/b)}/${m} ; ${c}/${d} = ${c*(m/d)}/${m}`],['Soustraire',`${a*(m/b)}/${m} − ${c*(m/d)}/${m} = ${n}/${m}`]]);},
8(){const n=rr(1,3),q=rr(2,5),p=rr(1,q-1);return C(`$${n}+${F(p,q)}$ ?`,F(n*q+p,q),[[F(n+p,q),`${n} unité${n>1?'s':''}, ce n'est pas ${n}/${q} : c'est ${n*q}/${q}.`]],[['Unités',`${n} = ${n*q}/${q}`],['Total',`${n*q}/${q} + ${p}/${q} = ${n*q+p}/${q}`]]);},
9(){const L=[[[3,10],[1,5],[1,2]],[[1,4],[1,2],[1,4]],[[1,6],[1,3],[1,2]],[[1,8],[3,8],[1,2]],[[1,12],[1,4],[2,3]]];const t=pk(L);
  return C(`$${t.map(x=>F(...x)).join('+')}$ ?`,'1',[[F(t.reduce((s,x)=>s+x[0],0),t.reduce((s,x)=>s+x[1],0)),'On n\'additionne pas les dénominateurs : on met tout au même dénominateur.']],(()=>{const L=t.reduce((m,x)=>{let l=m;while(l%x[1])l+=m;return l;},1);return [['Même dénominateur',t.map(x=>`${x[0]}/${x[1]} = ${x[0]*L/x[1]}/${L}`).join(' ; ')],['Total',`${t.map(x=>x[0]*L/x[1]).join(' + ')} = ${L}, donc ${L}/${L} = 1`]];})());},
};
V.fr5={
0(){const q=rr(2,6),[w,k]=pk([['La moitié',2],['Le tiers',3]]);return C(`${w} de $${F(1,q)}$ d'une tarte ?`,F(1,k*q),[[F(k,q),`On a multiplié par ${k} au lieu de partager : ${w.toLowerCase()} d'une part la rend plus PETITE.`],[F(1,q+k),`Partager chaque ${q==2?'demi':'part'} en ${k} donne ${k*q} parts dans la tarte.`]],[['Image',`chaque part de 1/${q} est coupée en ${k}`],['Résultat',`1/${k*q} de la tarte`]]);},
1(){const q=pk([3,4,5]),m=rr(3,10),p=rr(2,q-1),N=q*m;return I(`Les $${F(p,q)}$ de ${N} € ?`,p*m,[[`1/${q}`,`${N} ÷ ${q} = ${m}`],[`${p}/${q}`,`${p} × ${m} = ${p*m} €`]],`Calcule d'abord 1/${q} de ${N}.`);},
2(){const q=pk([3,4,5,6]),m=rr(3,9),p=rr(2,q-1),N=q*m;return I(`Les $${F(p,q)}$ de ${N} ?`,p*m,[[`1/${q}`,`${N} ÷ ${q} = ${m}`],[`${p}/${q}`,`${p} × ${m} = ${p*m}`]]);},
3(){const [a,b,c,d]=pk([[2,3,4,5],[1,2,3,5],[3,4,1,5],[2,5,2,3],[1,3,2,7],[3,5,1,4]]);return C(`$${F(a,b)}\\times${F(c,d)}$ ?`,F(a*c,b*d),[[F(a+c,b+d),'On a additionné : pour multiplier, on multiplie les hauts entre eux et les bas entre eux.'],[F(a*d,b*c),'On a croisé : pour multiplier, haut × haut et bas × bas.']],[['Hauts',`${a} × ${c} = ${a*c}`],['Bas',`${b} × ${d} = ${b*d}`]]);},
4(){const b=pk([7,9,11]),a=rr(1,2),n=rr(2,4);return C(`$${n}\\times${F(a,b)}$ ?`,F(n*a,b),[[F(n*a,n*b),`On a aussi multiplié le bas : ça redonne la même fraction. ${n} fois ${a}/${b}, c'est ${n} fois plus de parts de la même taille.`]],[['Image',`${n} fois ${a} part${a>1?'s':''} de 1/${b}`],['Résultat',`${n*a}/${b}`]]);},
5(){const [a,b,c,d]=pk([[3,4,2,3],[2,3,3,4],[4,5,5,8],[2,5,5,6],[3,8,4,9],[5,6,3,5]]);return C(`$${F(a,b)}\\times${F(c,d)}$ (simplifié) ?`,FS(a*c,b*d),[[F(a+c,b+d),'Pour multiplier : haut × haut et bas × bas, puis on simplifie.']],[['Produit',`${a*c}/${b*d}`],['Simplifier',`÷ ${gc(a*c,b*d)} : ${a*c}/${b*d} = ${a*c/gc(a*c,b*d)}/${b*d/gc(a*c,b*d)}`]]);},
6(){const k=pk([2,3,4]);const w={2:'diviser par 2',3:'diviser par 3',4:'diviser par 4'}[k];return C(`Multiplier par $${F(1,k)}$, c'est…`,B(w),[[B(`multiplier par ${k}`),`Multiplier par 1/${k}, c'est prendre 1/${k} : le résultat devient ${k} fois plus petit. 12 × 1/${k} = ${12/k}.`],[B(`ajouter 1/${k}`),`Multiplier n'est pas ajouter : 12 × 1/${k} = ${12/k}, pas 12 + 1/${k}.`]],[['Exemple',`12 × 1/${k} = ${12/k} = 12 ÷ ${k}`]]);},
7(){const [p,q]=pk([[2,3],[3,4],[1,3],[3,5],[2,5]]),N=q*pk([10,15,20,30].filter(x=>x*q<=150));return I(`Un réservoir de ${N} L est rempli aux $${F(p,q)}$. Combien de litres ?`,N/q*p,(p===1?[[`1/${q}`,`${N} ÷ ${q} = ${N/q} L`]]:[[`1/${q}`,`${N} ÷ ${q} = ${N/q}`],[`${p}/${q}`,`${p} × ${N/q} = ${N/q*p} L`]]));},
8(){const [a,b,c,d]=pk([[5,6,3,10],[2,3,3,8],[4,9,3,8],[3,4,2,9],[5,8,2,5],[6,7,7,12]]);return C(`$${F(a,b)}\\times${F(c,d)}$ (simplifié) ?`,FS(a*c,b*d),[[F(a*c,b*d),'Juste, mais pas encore simplifié.'],[F(a+c,b+d),'Pour multiplier : haut × haut, bas × bas.']],[['Produit',`${a*c}/${b*d}`],['Simplifier',`÷ ${gc(a*c,b*d)} : ${a*c}/${b*d} = ${a*c/gc(a*c,b*d)}/${b*d/gc(a*c,b*d)}`]]);},
9(){const [w,q]=pk([['Le quart',4],['Le tiers',3],['Le cinquième',5],['La moitié',2]]),m=rr(4,12);return I(`${w} des ${q*m} élèves porte des lunettes. Combien d'élèves ?`,m,[[w,`${q*m} ÷ ${q} = ${m}`]]);},
};
V.fr6={
0(){const q=rr(2,4),n=rr(2,6),P={2:'demi-pizzas',3:'tiers de pizza',4:'quarts de pizza'}[q];return C(`Combien de ${P} dans ${n} pizzas ?`,String(n*q),[[String(n+q),`On n'additionne pas : chaque pizza contient ${q} ${P}, donc ${n} × ${q}.`]],[['Une pizza',`${q} ${P}`],[`${n} pizzas`,`${n} × ${q} = ${n*q}`]]);},
1(){const [a,b]=pk([[2,5],[3,4],[2,7],[5,3],[4,9],[3,8]]);return C(`L'inverse de $${F(a,b)}$ ?`,F(b,a),[[`-${F(a,b)}`,'Le signe moins donne l\'opposé, pas l\'inverse. L\'inverse retourne la fraction.'],[F(a,b),'C\'est la même fraction. L\'inverse la retourne.']],[['Retourner',`${a} passe en bas, ${b} en haut`],['Vérifier',`${a}/${b} × ${b}/${a} = 1`]]);},
2(){const k=pk([2,3,4,5]);return C(`Diviser par $${F(1,k)}$, c'est…`,B(`multiplier par ${k}`),[[B(`diviser par ${k}`),`Diviser par 1/${k}, c'est demander « combien de 1/${k} dans… ». Dans 1, il y en a ${k} : on obtient ${k} fois plus.`]],[['Question',`combien de 1/${k} dans 1 ?`],['Réponse',`${k}, donc ÷ 1/${k} = × ${k}`]]);},
3(){const q=rr(2,5),n=rr(2,9);return I(`$${n}\\div${F(1,q)}$ ?`,n*q,[['Combien de 1/'+q+' dans 1',`${q}`],[`Dans ${n}`,`${n} × ${q} = ${n*q}`]],`Combien de 1/${q} dans 1 ? Et dans ${n} ?`);},
4(){const [a,b]=pk([[2,4],[2,6],[3,6],[2,8],[4,8],[3,9]]);return C(`$${F(1,a)}\\div${F(1,b)}$ ?`,String(b/a),[[F(1,b/a),`Combien de 1/${b} dans 1/${a} ? 1/${a} = ${b/a}/${b} : il y en a ${b/a}.`]],[['Même dénominateur',`1/${a} = ${b/a}/${b}`],['Combien de fois',`${b/a}`]]);},
5(){const [a,b,n]=pk([[3,4,3],[2,5,2],[4,7,2],[6,7,3],[4,9,4],[6,11,2]]);return C(`$${F(a,b)}\\div${n}$ ?`,FS(a/n,b),[[F(a*n,b),`On a multiplié par ${n} au lieu de partager en ${n}.`]],[['Partager en '+n,`${a} parts ÷ ${n} = ${a/n} part${a/n>1?'s':''}`],['Résultat',`${a/n}/${b}`]]);},
6(){const [a,b,c,d]=pk([[2,3,4,5],[1,2,3,4],[3,4,1,2],[2,5,1,3],[3,5,3,4]]);return C(`$${F(a,b)}\\div${F(c,d)}$ ?`,FS(a*d,b*c),[[FS(a*c,b*d),'On a multiplié sans retourner la deuxième fraction. Diviser, c\'est multiplier par l\'inverse.']],[['Inverse',`${c}/${d} → ${d}/${c}`],['Multiplier',`${a}/${b} × ${d}/${c} = ${a*d}/${b*c}${gc(a*d,b*c)>1?' = '+(a*d/gc(a*d,b*c))+'/'+(b*c/gc(a*d,b*c)):''}`]]);},
7(){const q=rr(2,5),n=rr(2,5);return I(`Avec ${n} L de jus, combien de verres de $${F(1,q)}$ L ?`,n*q,[['1 L',`${q} verres`],[`${n} L`,`${n} × ${q} = ${n*q}`]]);},
8(){const [a,b,q]=pk([[4,2,5],[6,3,7],[6,2,7],[8,4,9],[9,3,10]]);return C(`$${F(a,q)}\\div${F(b,q)}$ ?`,String(a/b),[[F(a*b,q*q),'On a multiplié au lieu de diviser.']],[['Même taille de parts',`combien de fois ${b} parts dans ${a} parts ?`],['Réponse',`${a} ÷ ${b} = ${a/b}`]]);},
9(){const [a,b,c,d]=pk([[5,6,5,3],[2,3,4,3],[3,4,3,2],[2,5,4,5],[3,8,3,4],[4,9,2,3]]);return C(`$${F(a,b)}\\div${F(c,d)}$ ?`,FS(a*d,b*c),[[FS(a*c,b*d),'Diviser, c\'est multiplier par l\'inverse de la deuxième fraction.']],[['Inverse',`${d}/${c}`],['Multiplier puis simplifier',`${a*d}/${b*c} = ${FS(a*d,b*c).replace(/\\dfrac\{(\d+)\}\{(\d+)\}/,'$1/$2')}`]]);},
};

/* ---------------- PROPORTIONNALITÉ ---------------- */
V.pp1={
0(){const n=rr(2,5),u=pk([0.6,0.8,0.9,1.2,1.5,1.1]),k=pk([2,3]),p=n*u,obj=pk(['croissants','pains au chocolat','cafés','tickets']);
  return C(`${n} ${obj} coûtent ${E(p)}. Combien coûtent ${k*n} ${obj} ?`,B(E(k*p)),[[B(E(p+(k-1)*n)),`On a ajouté au lieu de multiplier. ${k*n} ${obj}, c'est ${k} fois ${n} : le prix est multiplié par ${k}.`],[B(E(p*(k+1))),`C'est le prix de ${(k+1)*n} ${obj}. Ici, ${k*n} = ${k} × ${n}.`]],[['Quantité',`${k*n} = ${k} × ${n}`],['Prix',`${k} × ${E(p)} = ${E(k*p)}`]]);},
1(){const g=pk([2,3]),c=pk([3,4,5,6,8]),m1=rr(2,3);let m2=rr(3,5);if(m2===m1)m2++;return I(`Un robinet remplit ${c*m1} L en ${g*m1} minutes. Combien de litres en ${g*m2} minutes ?`,c*m2,[[`En ${g} minutes`,`${c*m1} ÷ ${m1} = ${c} L`],[`En ${g*m2} minutes`,`${m2} × ${c} = ${c*m2} L`]],`Combien de litres en ${g} minutes ?`);},
2(){const b=pk([2,3,4,5]),cb=rr(2,5),m=pk([3,5]),obj=pk(['stylos','cahiers','yaourts']);return I(`${2*b} ${obj} coûtent ${2*cb} €. Combien coûtent ${b*m} ${obj} ?`,cb*m,[[`${b} ${obj}`,`la moitié : ${cb} €`],[`${b*m} ${obj}`,`${m} × ${cb} = ${cb*m} €`]],`Combien coûtent ${b} ${obj} ?`);},
3(){const g=pk([100,150,120,200,250,80]),m1=rr(2,3);let m2=rr(3,5);if(m2===m1)m2++;const [ing,u]=pk([['de farine','g'],['de sucre','g'],['de lait','mL']]);return I(`Une recette pour ${2*m1} personnes demande ${g*m1} ${u} ${ing}. Pour ${2*m2} personnes ?`,g*m2,[['Pour 2 personnes',`${g*m1} ÷ ${m1} = ${g} ${u}`],[`Pour ${2*m2}`,`${m2} × ${g} = ${g*m2} ${u}`]],'Pour 2 personnes ?');},
5(){const f=rr(2,5),r=rr(1,3);return YN(`Taxi : ${f} € de prise en charge, puis ${r} € par km. Le prix est-il proportionnel à la distance ?`,false,'',`1 km coûte ${f+r} € ; 2 km coûtent ${f+2*r} €, pas ${2*(f+r)} €. La part fixe casse la proportionnalité.`,[['1 km',`${f+r} €`],['2 km',`${f+2*r} € (et non ${2*(f+r)} €)`],['Conclusion','pas proportionnel']]);},
6(){const x=pk([[2,4,6],[3,6,9],[1,3,5]]),c=rr(2,5),prop=Math.random()<.5,y=x.map(v=>v*c);if(!prop)y[2]+=pk([1,-1]);
  return YN(`Tableau : ${x[0]} → ${y[0]} ; ${x[1]} → ${y[1]} ; ${x[2]} → ${y[2]}. Est-ce proportionnel ?`,prop,`Le coefficient est ${c} partout : ${x[0]} × ${c} = ${y[0]}, ${x[1]} × ${c} = ${y[1]}, ${x[2]} × ${c} = ${y[2]}.`,`Le coefficient est ${c} (${y[0]} ÷ ${x[0]}). Mais ${x[2]} × ${c} = ${x[2]*c}, pas ${y[2]} : la dernière colonne ne suit pas.`,[['Coefficient',`${y[0]} ÷ ${x[0]} = ${c}`],['Vérifier',`${x[2]} × ${c} = ${x[2]*c}`]]);},
7(){const n=rr(2,5),P=n*pk([2,3,4,5]),m=rr(3,5),obj=pk(['kg de pommes','kg de tomates','m de tissu']);return I(`${n} ${obj} coûtent ${P} €. Combien coûtent ${n*m} ${obj} ?`,P*m,[['Quantité',`${n*m} = ${m} × ${n}`],['Prix',`${m} × ${P} = ${P*m} €`]]);},
};
V.pc1={
0(){const X=10*rr(2,30);return I(`10 % de ${X} ?`,X/10,[['10 %','un dixième'],['Calcul',`${X} ÷ 10 = ${X/10}`]]);},
1(){const [p,w,bad]=pk([[25,'un quart',[['un vingt-cinquième','25 % = 25 sur 100 = 1 sur 4, pas 1 sur 25.'],['un tiers','Un tiers, c\'est environ 33 %.']]],[50,'la moitié',[['un cinquantième','50 % = 50 sur 100 = 1 sur 2.'],['un quart','Un quart, c\'est 25 %.']]],[20,'un cinquième',[['un vingtième','20 % = 20 sur 100 = 1 sur 5, pas 1 sur 20.'],['un quart','Un quart, c\'est 25 %.']]],[10,'un dixième',[['un centième','Un centième, c\'est 1 %. 10 % = 10 sur 100 = 1 sur 10.'],['un cinquième','Un cinquième, c\'est 20 %.']]]]);
  return C(`${p} % d'une somme, c'est…`,B(w),bad.map(x=>[B(x[0]),x[1]]),[[`${p} %`,`${p}/100`],['Simplifier',w]]);},
2(){const X=5*rr(3,25);return I(`20 % de ${X} ?`,X/5,[['10 %',N(X/10)],['20 %',`2 × ${N(X/10)} = ${X/5}`]],'Calcule 10 %, puis double.');},
3(){const X=pk([40,60,80,120,140,160,200,300]);return I(`5 % de ${X} ?`,X/20,[['10 %',`${X/10}`],['5 %',`la moitié : ${X/20}`]],'5 %, c\'est la moitié de 10 %.');},
4(){const [r,P]=pk([[25,pk([40,60,80,120,20])],[10,pk([30,50,70,90])],[50,pk([30,46,70,90])],[20,pk([40,60,80,150])]]);const red=P*r/100;return I(`Un article à ${P} € est soldé à −${r} %. Nouveau prix ?`,P-red,[['Réduction',`${r} % de ${P} = ${N(red)} €`],['Nouveau prix',`${P} − ${N(red)} = ${N(P-red)} €`]]);},
5(){const [T,c,p]=pk([[25,5,20],[20,5,25],[50,10,20],[20,4,20],[25,10,40],[40,10,25],[10,3,30],[50,15,30],[20,15,75]]);return I(`Dans un groupe de ${T} personnes, ${c} portent des lunettes. Quel pourcentage ?`,p,[['Fraction',`${c} sur ${T}`],['Sur 100',`× ${100/T} : ${p} sur 100 = ${p} %`]],`${c} sur ${T}, c'est combien sur 100 ?`);},
6(){const P=pk([40,50,60,80,100,120]),t=P/5,X=t+pk([-3,-2,2,3]),pc=X<t;return C(`Article à ${P} €. Le plus avantageux : −20 % ou −${X} € ?`,B(pc?'−20 %':`−${X} €`),[[B(pc?`−${X} €`:'−20 %'),`20 % de ${P} € = ${t} €, ${pc?'plus':'moins'} que ${X} €.`],[B('C\'est pareil'),`20 % de ${P} € = ${t} €, pas ${X} €.`]],[['−20 %',`10 % = ${P/10}, donc 20 % = ${t} €`],['Comparer',`${t} € et ${X} €`]]);},
7(){const P=10*rr(3,20);return I(`Un prix de ${P} € augmente de 10 %. Nouveau prix ?`,P+P/10,[['Hausse',`10 % de ${P} = ${P/10} €`],['Nouveau prix',`${P} + ${P/10} = ${P+P/10} €`]]);},
};
V.pp2={
0(){const [n,u]=pk([[4,2.5],[2,1.5],[4,1.5],[2,3.5],[4,0.5],[5,1.2],[5,2.4]]);const T=n*u;return C(`${n} cahiers coûtent ${E(T)}. Combien coûte 1 cahier ?`,B(E(u)),[[B(E(T*n)),`${E(T*n)}, ce serait ${E(T)} × ${n}. Un seul cahier coûte moins que les ${n} : on divise.`],[B(T-n>0?E(T-n):E(u+1)),`On ne soustrait pas : on partage ${E(T)} entre ${n} cahiers.`]],[['Retour à l\'unité',`${E(T)} ÷ ${n} = ${E(u)}`]]);},
1(){const k=rr(3,6),a=rr(2,4);let c=rr(5,9);return I(`Proportionnalité : ${a} → ${a*k} et ${c} → ?`,c*k,[['Coefficient',`${a*k} ÷ ${a} = ${k}`],['Calcul',`${c} × ${k} = ${c*k}`]]);},
2(){const p10=pk([17,18,19]),l1=pk([10,20]),l2=pk([25,30,40,50].filter(x=>x!==l1*2)),c1=p10*l1/10,f=String(l2/10).replace('.',',');return I(`${l1} L d'essence coûtent ${c1} €. Combien coûtent ${l2} L ?`,p10*l2/10,[...(l1===20?[['On ramène à 10 L',`20 L, c'est 2 fois 10 L : 10 L coûtent ${c1} ÷ 2 = ${p10} €`]]:[]),[`${l2} L, c'est combien de fois 10 L ?`,`${l2} ÷ 10 = ${f} fois`],['On multiplie le prix',`${f} × ${p10} = ${String(p10*l2/10).replace('.',',')} €`]],`Combien coûtent 10 L ?`);},
3(){const c=pk([15,20,25,30,40]),m1=rr(3,5);let m2=pk([2,3,6]);if(m2===m1)m2=6;return I(`Une voiture parcourt ${c*m1} km avec ${2*m1} L. Combien avec ${2*m2} L ?`,c*m2,[['2 L',`${c*m1} ÷ ${m1} = ${c} km`],[`${2*m2} L`,`${m2} × ${c} = ${c*m2} km`]],'Combien de km avec 2 L ?');},
4(){const a=pk([3,4,6,7]),k=rr(2,5);let m=rr(5,12);if(m===a)m++;return I(`Proportionnalité : ${a} → ${a*k} et ? → ${m*k}`,m,[['Coefficient',`${a*k} ÷ ${a} = ${k}`],['Dans l\'autre sens',`${m*k} ÷ ${k} = ${m}`]]);},
5(){const b=pk([1,2,4]),v=pk([3,5,10,25]),m=rr(3,5);return I(`Sur une carte, ${b} cm représente${b>1?'nt':''} ${v} km. Que représentent ${b*m} cm ?`,v*m,[[`× ${m}`,`${b*m} cm = ${m} × ${b} cm`],['Distance',`${m} × ${v} = ${v*m} km`]]);},
6(){const [a1,b1]=pk([[2,3],[3,4],[2,5],[3,5],[4,5]]),m=rr(1,2),n=rr(3,6),a=a1*m,b=b1*m,c=a1*n,x=b1*n;return I(`Produit en croix : $${F(a,b)}=${F(c,'x')}$. Combien vaut $x$ ?`,x,[['Croix',`${a} × x = ${b} × ${c} = ${b*c}`],['Diviser',`x = ${b*c} ÷ ${a} = ${x}`]]);},
7(){const [w,u]=pk([[2.5,2],[2.5,4],[2.5,6],[1.5,2],[1.5,4],[1.5,6]]),k=rr(3,5),fr=pk(['cerises','fraises','noix']);return I(`${N(w)} kg de ${fr} coûtent ${N(w*u)} €. Combien coûtent ${k} kg ?`,k*u,[['1 kg',`${N(w*u)} ÷ ${N(w)} = ${u} €`],[`${k} kg`,`${k} × ${u} = ${k*u} €`]],'Combien coûte 1 kg ?');},
};

/* ---------------- LONGUEURS, AIRES, VOLUMES ---------------- */
V.pe1={
0(){const c=rr(5,15);return I(`Périmètre d'un carré de côté ${c} cm ?`,4*c,[['4 côtés égaux',`4 × ${c} = ${4*c} cm`]]);},
1(){const l=rr(2,6),L=rr(l+2,12);return C(`Périmètre d'un rectangle de ${L} cm sur ${l} cm ?`,B(`${2*(L+l)} cm`),[[B(`${L+l} cm`),`${L} + ${l} = ${L+l}, ce n'est que la moitié du tour. Un rectangle a 4 côtés : ${L} + ${l} + ${L} + ${l}.`],[B(`${L*l} cm`),`${L} × ${l} = ${L*l}, c'est l'aire (la surface), pas le tour.`]],[['Les 4 côtés',`${L} + ${l} + ${L} + ${l}`],['Total',`${2*(L+l)} cm`]]);},
2(){const c=rr(6,15);return I(`Un carré a un périmètre de ${4*c} cm. Combien mesure son côté ?`,c,[['4 côtés égaux',`${4*c} ÷ 4 = ${c} cm`]]);},
3(){const l=rr(2,6),L=rr(l+2,12);return I(`Un rectangle a un périmètre de ${2*(L+l)} cm et une longueur de ${L} cm. Sa largeur ?`,l,[['Demi-tour',`${2*(L+l)} ÷ 2 = ${L+l}`],['Largeur',`${L+l} − ${L} = ${l} cm`]],'Longueur + largeur = la moitié du tour.');},
4(){const r=rr(3,10);return C(`Périmètre d'un cercle de rayon ${r} cm ?`,`$${2*r}\\pi$ cm`,[[`$${r*r}\\pi$ cm`,`π × ${r} × ${r} = ${r*r}π, c'est l'aire du disque. Le tour : 2 × π × ${r} = ${2*r}π.`],[`$${r}\\pi$ cm`,`${r}π serait le tour d'un cercle de DIAMÈTRE ${r}. Ici le rayon vaut ${r}, le diamètre ${2*r}.`]],[['Formule','2 × π × rayon'],['Ici',`2 × π × ${r} = ${2*r}π cm`]]);},
5(){const c=rr(2,6),n=rr(2,3);return I(`On colle ${n} carrés de ${c} cm côte à côte, en ligne. Périmètre de la figure obtenue ?`,2*(n*c+c),[['La figure',`un rectangle de ${n*c} cm sur ${c} cm`],['Périmètre',`${n*c} + ${c} + ${n*c} + ${c} = ${2*(n*c+c)} cm (les côtés collés ne sont plus sur le bord)`]],'Quelle figure obtiens-tu ?');},
6(){const k=pk([2,3]),w={2:'double',3:'triple'}[k];return C(`Si on ${w==='double'?'double':'triple'} le côté d'un carré, son périmètre…`,B(`est multiplié par ${k}`),[[B(`est multiplié par ${k*k}`),`C'est l'AIRE qui est multipliée par ${k*k}. Le périmètre (4 × côté) est multiplié par ${k}.`]],[['Côté 1','périmètre 4'],[`Côté ${k}`,`périmètre ${4*k} = ${k} × 4`]]);},
7(){const c=rr(4,15);return I(`Un triangle équilatéral a un périmètre de ${3*c} cm. Son côté ?`,c,[['3 côtés égaux',`${3*c} ÷ 3 = ${c} cm`]]);},
};
V.ar1={
0(){let L,l;do{L=rr(4,9);l=rr(3,8);}while(L*l===2*(L+l)||L===l);return C(`Aire d'un rectangle de ${L} cm sur ${l} cm ?`,B(`${L*l} cm²`),[[B(`${2*(L+l)} cm²`),`${L} + ${l} + ${L} + ${l} = ${2*(L+l)}, c'est le périmètre (le tour). L'aire compte les carreaux : ${L} rangées de ${l}.`],[B(`${L+l} cm²`),'On n\'additionne pas : aire = longueur × largeur.']],[['Image',`${L} rangées de ${l} carrés de 1 cm²`],['Aire',`${L} × ${l} = ${L*l} cm²`]]);},
1(){const c=rr(4,12);return I(`Aire d'un carré de côté ${c} cm ?`,c*c,[['Côté × côté',`${c} × ${c} = ${c*c} cm²`]]);},
2(){let a,b;do{a=pk([4,6,8,10]);b=rr(3,9);}while(a*b/2===a+b);return C(`Triangle rectangle : les côtés de l'angle droit mesurent ${a} cm et ${b} cm. Son aire ?`,B(`${a*b/2} cm²`),[[B(`${a*b} cm²`),`${a*b} cm², c'est le rectangle ${a} × ${b} entier. Le triangle en est la moitié.`],[B(`${a+b} cm²`),'On n\'additionne pas : aire = base × hauteur ÷ 2.']],[['Rectangle',`${a} × ${b} = ${a*b}`],['Triangle',`la moitié : ${a*b/2} cm²`]]);},
3(){const b=pk([4,6,8,10,12]),h=rr(3,9);return I(`Aire d'un triangle de base ${b} cm et de hauteur ${h} cm ?`,b*h/2,[['Base × hauteur',`${b} × ${h} = ${b*h}`],['÷ 2',`${b*h/2} cm²`]]);},
4(){const l=rr(3,9),L=rr(4,12);return I(`Un rectangle a une aire de ${L*l} cm² et une longueur de ${L} cm. Sa largeur ?`,l,[['Aire = L × ℓ',`${L} × ? = ${L*l}`],['Largeur',`${L*l} ÷ ${L} = ${l} cm`]]);},
5(){const r=rr(3,9);return C(`Aire d'un disque de rayon ${r} cm ?`,`$${r*r}\\pi$ cm²`,[[`$${2*r}\\pi$ cm²`,`2 × π × ${r} = ${2*r}π, c'est le périmètre. L'aire : π × ${r} × ${r}.`],[`$${r}\\pi$ cm²`,`Il faut multiplier le rayon par lui-même : π × ${r} × ${r} = ${r*r}π.`]],[['Formule','π × r × r'],['Ici',`π × ${r} × ${r} = ${r*r}π cm²`]]);},
6(){const [u,v]=pk([['cm²','dm²'],['mm²','cm²'],['dm²','m²']]);return C(`Combien de ${u} dans 1 ${v} ?`,B('100'),[[B('10'),`Un carré de 1 ${v} de côté contient 10 rangées de 10 petits carrés de 1 ${u} : 100.`],[B('1 000'),'1 000, c\'est pour les volumes. Pour une aire : 10 × 10 = 100.']],[['Côté',`1 ${v.slice(0,-1)} = 10 ${u.slice(0,-1)}`],['Aire','10 × 10 = 100']]);},
7(){const k=pk([2,3]);return C(`Si on ${k===2?'double':'triple'} le côté d'un carré, son aire…`,B(`est multipliée par ${k*k}`),[[B(`est multipliée par ${k}`),`Côté 1 : aire 1. Côté ${k} : aire ${k} × ${k} = ${k*k}. L'aire est multipliée par ${k*k}.`]],[['Côté 1','aire 1'],[`Côté ${k}`,`aire ${k*k}`]]);},
};
V.vo1={
0(){const a=rr(2,6),b=rr(2,5),c=rr(2,5);return I(`Volume d'un pavé de ${a} cm × ${b} cm × ${c} cm ?`,a*b*c,[['L × ℓ × h',`${a} × ${b} × ${c} = ${a*b*c} cm³`]]);},
1(){const c=pk([2,4,5,10]);return C(`Volume d'un cube d'arête ${c} cm ?`,B(`${c**3} cm³`),[[B(`${c*c} cm³`),`${c} × ${c} = ${c*c}, c'est l'aire d'une face. Le volume empile ${c} couches : ${c**3} cm³.`],[B(`${6*c} cm³`),'Le volume, c\'est arête × arête × arête.']],[['Une couche',`${c} × ${c} = ${c*c}`],[`${c} couches`,`${c} × ${c*c} = ${c**3} cm³`]]);},
3(){const [u,v]=pk([['cm³','dm³'],['dm³','m³'],['mL','L']]);return C(`Combien de ${u} dans 1 ${v} ?`,B('1 000'),[[B('100'),'100, c\'est pour les aires. Un volume a 3 dimensions : 10 × 10 × 10 = 1 000.'],[B('10'),'10 × 10 × 10 = 1 000.']],[['3 dimensions','10 × 10 × 10 = 1 000']]);},
4(){const a=pk([20,30,40,50,60]),b=pk([10,20,30]),c=pk([20,30,40]);return I(`Combien de litres dans un aquarium de ${a} cm × ${b} cm × ${c} cm ?`,a*b*c/1000,[['En dm',`${a/10} dm × ${b/10} dm × ${c/10} dm`],['Volume',`${a*b*c/1000} dm³ = ${a*b*c/1000} L`]],'Convertis en dm : 1 dm³ = 1 L.');},
5(){const B_=rr(4,12),h=rr(2,9);return I(`Prisme droit : base de ${B_} cm², hauteur ${h} cm. Volume ?`,B_*h,[['Formule','aire de la base × hauteur'],['Ici',`${B_} × ${h} = ${B_*h} cm³`]]);},
6(){const r=rr(2,3),h=rr(2,10);return C(`Cylindre de rayon ${r} cm et de hauteur ${h} cm. Volume ?`,`$${r*r*h}\\pi$ cm³`,[[`$${r*h}\\pi$ cm³`,`On a oublié de mettre le rayon au carré. Base : π × ${r} × ${r} = ${r*r}π ; volume : ${r*r}π × ${h}.`],[`$${r*r*h*h}\\pi$ cm³`,'Seul le rayon est au carré, pas la hauteur.']],[['Base',`π × ${r} × ${r} = ${r*r}π cm²`],['Volume',`${r*r}π × ${h} = ${r*r*h}π cm³`]]);},
7(){const k=pk([2,3]);return C(`Si on ${k===2?'double':'triple'} toutes les dimensions d'un cube, son volume…`,B(`est multiplié par ${k**3}`),[[B(`est multiplié par ${k}`),`Arête 1 : volume 1. Arête ${k} : ${k} × ${k} × ${k} = ${k**3}.`],[B(`est multiplié par ${k*k}`),`× ${k*k}, c'est pour les aires (2 dimensions). Un volume en a 3 : ${k**3}.`]],[['Arête 1','volume 1'],[`Arête ${k}`,`volume ${k**3}`]]);},
};

/* ---------------- ANGLES ET FIGURES ---------------- */
V.an1={
1(){let x=5*rr(3,34);if(x===90)x=95;const ob=x>90;return C(`Un angle de ${x}° est…`,B(ob?'obtus':'aigu'),[[B(ob?'aigu':'obtus'),`Aigu : moins de 90°. Obtus : entre 90° et 180°. ${x}° est ${ob?'plus':'moins'} ouvert qu'un angle droit.`],[B('plat'),'Plat, c\'est exactement 180°.']]);},
2(){const x=5*rr(4,32);return I(`Deux angles forment ensemble un angle plat. L'un mesure ${x}°. L'autre ?`,180-x,[['Angle plat','180°'],['Reste',`180 − ${x} = ${180-x}°`]]);},
3(){const h=rr(2,6);return C(`Les aiguilles d'une horloge à ${h} h forment un angle de…`,B(`${30*h}°`),[[B('30°'),`30°, c'est l'écart entre deux chiffres voisins. De 12 à ${h}, il y a ${h} écarts : ${h} × 30.`],[B(`${15*h}°`),'Le cadran (360°) est partagé en 12 heures : 30° par heure.']],[['Un tour','360° ÷ 12 = 30° par heure'],[`À ${h} h`,`${h} × 30 = ${30*h}°`]]);},
4(){const h=rr(7,11),a=Math.min(30*h,360-30*h);return I(`À ${h} h, quel angle (le plus petit) forment les aiguilles, en degrés ?`,a,[['Par heure','30°'],['Le plus court',`de ${h} à 12, il y a ${12-h} écart${12-h>1?'s':''} : ${12-h} × 30 = ${a}°`]],'30° par heure.');},
6(){const x=5*rr(5,17);return I(`Deux droites se croisent ; un des 4 angles mesure ${x}°. Combien mesure son voisin ?`,180-x,[['Voisins','ils forment un angle plat'],['Calcul',`180 − ${x} = ${180-x}°`]]);},
7(){const [w,a]=pk([['un quart de tour',90],['un demi-tour',180],['un tiers de tour',120],['un sixième de tour',60],['un huitième de tour',45]]);return I(`Combien de degrés fait ${w} ?`,a,[['Un tour','360°'],['Calcul',`360 ÷ ${360/a} = ${a}°`]]);},
};
V.sy1={
4(){const yes=pk(['A','H','M','O','T','U','V','W','X','Y']),no=['F','G','J','L','N','P','R','S','Z'].sort(()=>Math.random()-.5).slice(0,3);return C('Laquelle de ces lettres a un axe de symétrie vertical ?',B(yes),no.map(l=>[B(l),`${l} n'a pas d'axe de symétrie vertical : ses deux moitiés gauche et droite ne se superposent pas.`]),[['Test',`on plie ${yes} selon une ligne verticale : les deux moitiés se superposent`]]);},
5(){const d=rr(2,9);return I(`Le point A est à ${d} cm de l'axe. Quelle distance sépare A de son symétrique ?`,2*d,[['Symétrique',`de l'autre côté de l'axe, aussi à ${d} cm`],['Distance',`${d} + ${d} = ${2*d} cm`]]);},
6(){const x=5*rr(4,30);return C(`Le symétrique d'un angle de ${x}° mesure…`,B(`${x}°`),[[B(`${180-x}°`),'La symétrie conserve les angles : la figure est retournée mais garde ses mesures.'],[B(`${360-x}°`),`Plier une feuille ne change pas un angle : ${x}° reste ${x}°.`]]);},
};
V.tr1={
1(){const x=5*rr(4,16),y=5*rr(4,Math.min(20,31-x/5));return I(`Deux angles d'un triangle mesurent ${x}° et ${y}°. Le troisième (en degrés) ?`,180-x-y,[['Déjà',`${x} + ${y} = ${x+y}°`],['Reste',`180 − ${x+y} = ${180-x-y}°`]]);},
2(){const x=5*rr(4,14);return I(`Triangle rectangle avec un angle de ${x}°. Le troisième angle ?`,90-x,[['Angle droit','90°'],['Reste',`180 − 90 − ${x} = ${90-x}°`]],'N\'oublie pas l\'angle droit.');},
4(){const b=5*rr(10,16);return I(`Triangle isocèle : les deux angles de la base mesurent ${b}°. L'angle au sommet ?`,180-2*b,[['Base',`${b} + ${b} = ${2*b}°`],['Sommet',`180 − ${2*b} = ${180-2*b}°`]]);},
5(){const s=10*rr(2,14);return I(`Triangle isocèle d'angle au sommet ${s}°. Combien mesure chaque angle de la base ?`,(180-s)/2,[['Il reste',`180 − ${s} = ${180-s}°`],['Partagé en 2',`${180-s} ÷ 2 = ${(180-s)/2}°`]]);},
7(){const a=rr(2,6),b=rr(3,8),ok=Math.random()<.5,c=ok?rr(Math.max(a,b),a+b-1):a+b+rr(1,4);const big=Math.max(a,b,c),rest=a+b+c-big;
  return YN(`Peut-on construire un triangle de côtés ${a} cm, ${b} cm et ${c} cm ?`,ok,`Le plus grand côté (${big}) est plus petit que la somme des deux autres (${rest}) : c'est possible.`,`${rest} est moins que ${big} : les deux petits côtés sont trop courts pour se rejoindre.`,[['Règle','le plus grand côté < somme des deux autres'],['Ici',`${big} ${ok?'<':'>'} ${rest}`]]);},
};
V.pa1={
2(){const x=5*rr(8,17);return I(`Un parallélogramme a un angle de ${x}°. Combien mesure l'angle voisin ?`,180-x,[['Angles voisins','180° à eux deux'],['Calcul',`180 − ${x} = ${180-x}°`]]);},
3(){const x=5*rr(8,26);return I(`Un parallélogramme a un angle de ${x}°. Combien mesure l'angle opposé ?`,x,[['Angles opposés','ils sont égaux']]);},
7(){const b=rr(4,12),h=rr(2,9);return I(`Aire d'un parallélogramme de base ${b} cm et de hauteur ${h} cm ?`,b*h,[['Image',`on coupe un triangle et on le recolle : un rectangle ${b} × ${h}`],['Aire',`${b} × ${h} = ${b*h} cm²`]]);},
};

/* ---------------- CALCUL ---------------- */
V.re1={
0(){const a=rr(2,9),r=rr(a+1,15);return C(`Il fait −${a} °C. La température monte de ${r} degrés. Nouvelle température ?`,B(`${r-a} °C`),[[B(`−${a+r} °C`),`La température MONTE : de −${a}, il faut ${a} degrés pour arriver à 0, puis encore ${r-a}.`],[B(`${a+r} °C`),`On part de −${a}, pas de ${a}.`]],[[`De −${a} à 0`,`${a} degrés`],['Il en reste',`${r} − ${a} = ${r-a}`]]);},
1(){const a=rr(2,12);let b=rr(1,12);if(b===a)b++;const s=Math.max(a,b),g=Math.min(a,b);return C(`Le plus petit : −${a} ou −${b} ?`,`-${s}`,[[`-${g}`,`Sur un thermomètre, −${s} °C est plus froid que −${g} °C : −${s} est plus bas, donc plus petit.`]]);},
2(){const a=rr(2,12),b=rr(1,20);return I(`−${a} + ${b} ?`,b-a,[['Image',`on part de −${a} et on monte de ${b}`],['Résultat',`${b-a}`]]);},
3(){const a=rr(1,9),b=rr(a+2,20);return I(`${a} − ${b} ?`,a-b,[['Image',`on part de ${a} et on descend de ${b}`],[`De ${a} à 0`,`${a}`],['Encore',`${b-a} sous zéro : ${a-b}`]]);},
4(){const a=rr(2,9);let b=rr(2,9);if(b===a)b++;return C(`−${a} − ${b} ?`,`-${a+b}`,[[String(b-a),`On descend encore : on part de −${a} et on descend de ${b}. Une dette de ${a} € plus une dette de ${b} € : ${a+b} € de dette.`],[String(a+b),`Le résultat est sous zéro.`],[String(a-b),`On part de −${a} et on descend encore de ${b} : −${a+b}.`]]);},
5(){const a=rr(2,12),b=rr(2,9);return C(`${a} − (−${b}) ?`,String(a+b),[[String(a-b),`Soustraire −${b}, c'est ajouter ${b} : ${a} + ${b}. Effacer une dette t'enrichit.`],[String(-(a+b)),`Soustraire un nombre négatif revient à ajouter : ${a} + ${b} = ${a+b}.`]]);},
6(){const D=10*rr(5,30),r=5*rr(2,D/5-2);return C(`Un sous-marin est à −${D} m. Il remonte de ${r} m. À quelle profondeur est-il ?`,B(`−${D-r} m`),[[B(`−${D+r} m`),`Il REMONTE : il se rapproche de 0, le nombre augmente : −${D} + ${r} = −${D-r}.`],[B(`${D-r} m`),'Il est toujours sous l\'eau : le résultat reste négatif.']]);},
7(){const a=rr(2,12),b=rr(1,15);return I(`Écart de température entre −${a} °C et ${b} °C (en degrés) ?`,a+b,[[`De −${a} à 0`,`${a}`],[`De 0 à ${b}`,`${b}`],['Total',`${a+b}`]]);},
};
V.pr1={
0(){let a,b,c;do{a=rr(2,9);b=rr(2,9);c=rr(2,9);}while((a+b)*c===a+b*c);return C(`$${a}+${b}\\times${c}$ ?`,String(a+b*c),[[String((a+b)*c),`On a fait ${a} + ${b} d'abord. La multiplication passe avant : ${b} × ${c} = ${b*c}, puis ${a} + ${b*c}.`],[String(b*c),`On a oublié le ${a}.`]],[['× d\'abord',`${b} × ${c} = ${b*c}`],['Puis +',`${a} + ${b*c} = ${a+b*c}`]]);},
1(){const a=rr(2,9),b=rr(2,9),c=rr(2,6);return I(`$(${a}+${b})\\times${c}$ ?`,(a+b)*c,[['Parenthèses',`${a} + ${b} = ${a+b}`],['Puis',`${a+b} × ${c} = ${(a+b)*c}`]]);},
2(){const b=rr(2,5),c=rr(2,5),a=b*c+rr(1,20);return I(`$${a}-${b}\\times${c}$ ?`,a-b*c,[['× d\'abord',`${b} × ${c} = ${b*c}`],['Puis',`${a} − ${b*c} = ${a-b*c}`]]);},
3(){const b=rr(2,9),q=rr(2,9),c=rr(1,9);return I(`$${b*q}\\div${b}+${c}$ ?`,q+c,[['÷ d\'abord',`${b*q} ÷ ${b} = ${q}`],['Puis',`${q} + ${c} = ${q+c}`]]);},
4(){const b=rr(1,5),c=rr(1,5),q=rr(2,6);return I(`$${(b+c)*q}\\div(${b}+${c})$ ?`,q,[['Parenthèses',`${b} + ${c} = ${b+c}`],['Puis',`${(b+c)*q} ÷ ${b+c} = ${q}`]]);},
5(){let a,b,c;do{a=rr(8,20);b=rr(2,a-1);c=rr(2,9);}while(a-(b+c)<0||a-(b+c)===a-b+c);return C(`$${a}-${b}+${c}$ ?`,String(a-b+c),[[String(a-(b+c)),`On a fait ${b} + ${c} d'abord. De gauche à droite : ${a} − ${b} = ${a-b}, puis + ${c}.`],[String(a+b+c),`On enlève ${b}, puis on ajoute ${c}.`]],[['De gauche à droite',`${a} − ${b} = ${a-b}`],['Puis',`${a-b} + ${c} = ${a-b+c}`]]);},
6(){const a=rr(1,9),b=rr(2,5);return C(`$${a}+${b}^2$ ?`,String(a+b*b),[[String((a+b)**2),`On a fait ${a} + ${b} d'abord. La puissance passe avant : ${b}² = ${b*b}.`],[String(a+2*b),`${b}² = ${b} × ${b} = ${b*b}, pas ${b} × 2.`]],[['Puissance d\'abord',`${b}² = ${b*b}`],['Puis',`${a} + ${b*b} = ${a+b*b}`]]);},
7(){const a=rr(2,5),c=rr(2,3),d=rr(2,4),e=rr(1,4),b=c*d+e;return I(`$${a}\\times(${b}-${c}\\times${d})$ ?`,a*e,[['Dans la parenthèse, × d\'abord',`${c} × ${d} = ${c*d}`],['Parenthèse',`${b} − ${c*d} = ${e}`],['Puis',`${a} × ${e} = ${a*e}`]]);},
};
V.mu1={
0(){const k=rr(6,9),m=rr(3,9),good=k*m;const bad=[];while(bad.length<3){const x=rr(good-15,good+15);if(x>10&&x%k&&!bad.includes(x))bad.push(x);}
  return C(`Lequel est un multiple de ${k} ?`,String(good),bad.map(x=>[String(x),`${k} × ${Math.floor(x/k)} = ${k*Math.floor(x/k)} et ${k} × ${Math.floor(x/k)+1} = ${k*(Math.floor(x/k)+1)} : ${x} n'est pas dans la table de ${k}.`]),[['Table',`${k} × ${m} = ${good}`]]);},
2(){const k=pk([3,9]);let n,yes=Math.random()<.5;do{n=rr(102,987);}while((n%k===0)!==yes);const s=String(n).split('').reduce((a,c)=>a+ +c,0);
  return YN(`${n} est-il divisible par ${k} ?`,yes,`${String(n).split('').join(' + ')} = ${s}, qui n'est pas divisible par ${k}.`,`${String(n).split('').join(' + ')} = ${s}, divisible par ${k} : ${n} = ${k} × ${n/k}.`,[['Somme des chiffres',`${s}`],['Critère',`divisible par ${k} ? ${yes?'oui':'non'}`]]);},
3(){const [n,L]=pk([[12,'1 × 12, 2 × 6, 3 × 4'],[18,'1 × 18, 2 × 9, 3 × 6'],[20,'1 × 20, 2 × 10, 4 × 5'],[16,'1 × 16, 2 × 8, 4 × 4'],[10,'1 × 10, 2 × 5'],[15,'1 × 15, 3 × 5'],[24,'1 × 24, 2 × 12, 3 × 8, 4 × 6'],[30,'1 × 30, 2 × 15, 3 × 10, 5 × 6']]);let c=0;for(let i=1;i<=n;i++)if(n%i===0)c++;
  return I(`Combien de diviseurs a ${n} ?`,c,[['Par paires',L],['Total',`${c} diviseurs`]],`Cherche les produits égaux à ${n}.`);},
4(){const p=pk([17,19,23,29,31,37,41,43]),comp=[[21,'3 × 7'],[27,'3 × 9'],[33,'3 × 11'],[39,'3 × 13'],[49,'7 × 7'],[51,'3 × 17'],[57,'3 × 19'],[35,'5 × 7']].sort(()=>Math.random()-.5).slice(0,3);
  return C('Lequel est un nombre premier ?',String(p),comp.map(x=>[String(x[0]),`${x[0]} = ${x[1]}.`]));},
6(){const [a,b,m]=pk([[4,6,12],[6,8,24],[4,10,20],[6,9,18],[3,4,12],[8,12,24],[10,15,30],[4,5,20]]);return I(`Plus petit nombre non nul multiple à la fois de ${a} et de ${b} ?`,m,[[`Multiples de ${b}`,`${b}, ${2*b}, ${3*b}…`],[`Le premier divisible par ${a}`,`${m}`]]);},
7(){const n=pk([12,18,20,24,36,45,50,72]);const f=[];let x=n;for(let p=2;x>1;p++)while(x%p===0){f.push(p);x/=p;}
  const cnt={};f.forEach(p=>cnt[p]=(cnt[p]||0)+1);const tex=Object.keys(cnt).map(p=>cnt[p]>1?`${p}^${cnt[p]}`:p).join('\\times');
  const drop=f.slice(1);const cd={};drop.forEach(p=>cd[p]=(cd[p]||0)+1);const tex2=Object.keys(cd).map(p=>cd[p]>1?`${p}^${cd[p]}`:p).join('\\times');
  const pr=[[2,n/2],[3,n/3],[4,n/4],[6,n/6]].filter(x=>Number.isInteger(x[1])&&x[1]>3&&[4,6,8,9,10,12,15,18].includes(x[1]))[0]||[4,n/4];
  return C(`Décomposition de ${n} en produit de facteurs premiers ?`,tex,[[`${pr[0]}\\times${pr[1]}`,`${pr[1]} n'est pas premier${pr[0]===4||pr[0]===6?' (ni '+pr[0]+')':''} : il faut continuer à décomposer.`],[tex2,`Ce produit fait ${n/f[0]}, pas ${n} : il manque un facteur ${f[0]}.`]],[['Diviser par les premiers',f.join(' × ')],['Résultat',`${n} = ${f.join(' × ')}`]]);},
};
V.ex1={
0(){let k,x;do{k=rr(2,9);x=rr(2,9);}while(k*x===k+x);return C(`Si $x=${x}$, combien vaut $${k}x$ ?`,String(k*x),[[`${k}${x}`,`${k}x veut dire ${k} × x, pas « ${k} collé à x » : ${k} × ${x} = ${k*x}.`],[String(k+x),`${k}x, c'est ${k} × x, pas ${k} + x.`]]);},
1(){const a=rr(2,5),x=rr(2,9),b=rr(1,9);return I(`Si $x=${x}$, combien vaut $${a}x+${b}$ ?`,a*x+b,[['Remplacer',`${a} × ${x} + ${b}`],['Calcul',`${a*x} + ${b} = ${a*x+b}`]]);},
2(){const x=rr(3,9);return C(`Si $x=${x}$, combien vaut $x^2$ ?`,String(x*x),[[String(2*x),`x² = x × x = ${x} × ${x}, pas 2 × ${x}.`],[String(x+2),`x² = x × x = ${x*x}.`]]);},
4(){const n=rr(3,5);return C(`$${Array(n).fill('x').join('+')}$ s'écrit plus simplement…`,`${n}x`,[[`x^${n}`,`x^${n} = ${Array(n).fill('x').join(' × ')}. Ici on additionne : ${n} fois x, c'est ${n}x.`]]);},
5(){let a,b;do{a=rr(2,9);b=rr(2,9);}while(a*b===a+b);return C(`Réduis $${a}x+${b}x$`,`${a+b}x`,[[`${a+b}x^2`,`On additionne des « x » : ${a} x plus ${b} x font ${a+b} x, comme ${a} pommes + ${b} pommes. Pas de carré.`],[`${a*b}x`,`On additionne, on ne multiplie pas : ${a} + ${b} = ${a+b}.`]]);},
6(){const p=rr(2,5),a=rr(2,6),b=rr(1,p*a-1);return I(`Si $a=${a}$ et $b=${b}$, combien vaut $${p}a-b$ ?`,p*a-b,[['Remplacer',`${p} × ${a} − ${b}`],['Calcul',`${p*a} − ${b} = ${p*a-b}`]]);},
7(){const p=rr(2,5),v=rr(2,6),q=rr(1,9),ok=Math.random()<.5,r=p*v+q+(ok?0:pk([1,2,-1]));return YN(`L'égalité $${p}x+${q}=${r}$ est-elle vraie pour $x=${v}$ ?`,ok,`${p} × ${v} + ${q} = ${p*v+q}, ce n'est pas ${r}.`,`${p} × ${v} + ${q} = ${p*v} + ${q} = ${r} : elle est vraie.`,[['Remplacer',`${p} × ${v} + ${q}`],['Calcul',`${p*v+q} ${ok?'=':'≠'} ${r}`]]);},
};

/* ---------------- DONNÉES ET HASARD ---------------- */
V.mo1={
0(){const m=rr(6,15),d=rr(1,4);return I(`Moyenne de ${m-d}, ${m} et ${m+d} ?`,m,[['Somme',`${3*m}`],['Partage',`${3*m} ÷ 3 = ${m}`]]);},
1(){let v,m;do{m=rr(10,15);v=[rr(6,19),rr(6,19),rr(6,19)];v.push(4*m-v[0]-v[1]-v[2]);}while(v[3]<5||v[3]>20);return I(`Notes : ${v.join(', ')}. Moyenne ?`,m,[['Somme',`${v.join(' + ')} = ${4*m}`],['Partage',`${4*m} ÷ 4 = ${m}`]]);},
2(){let a,b,c;do{a=rr(1,6);b=rr(2,8);c=rr(12,24);}while((a+b+c)%3);return I(`Moyenne de ${a}, ${b} et ${c} ?`,(a+b+c)/3,[['Somme',`${a} + ${b} + ${c} = ${a+b+c}`],['Partage',`${a+b+c} ÷ 3 = ${(a+b+c)/3}`]]);},
4(){const m=rr(9,15),n=rr(3,5);return I(`Ta moyenne est ${m} sur ${n} notes. Quelle est la somme de tes notes ?`,m*n,[['Moyenne × nombre',`${m} × ${n} = ${m*n}`]]);},
5(){let x,y;do{x=rr(6,18);y=rr(6,18);}while((x+2*y)%3||x===y);return I(`Note ${x} (coefficient 1) et note ${y} (coefficient 2). Moyenne ?`,(x+2*y)/3,[['Somme',`${x} + ${y} + ${y} = ${x+2*y}`],['Nombre de notes','1 + 2 = 3'],['Moyenne',`${x+2*y} ÷ 3 = ${(x+2*y)/3}`]],`Le ${y} compte deux fois.`);},
6(){let m1,m2,t;do{m1=rr(8,14);m2=m1+rr(1,2);t=3*m2-2*m1;}while(t>20);return I(`Moyenne de ${m1} après 2 notes. Quelle 3e note faut-il pour avoir ${m2} de moyenne ?`,t,[['Total visé',`3 × ${m2} = ${3*m2}`],['Déjà',`2 × ${m1} = ${2*m1}`],['Note',`${3*m2} − ${2*m1} = ${t}`]]);},
7(){const s=pk([1000,2000]),B_=s===1000?pk([5000,9000,13000]):pk([6000,10000,14000]);const m=(3*s+B_)/4,fm=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,' ');return I(`Salaires : ${fm(s)}, ${fm(s)}, ${fm(s)} et ${fm(B_)} €. Moyenne (en €) ?`,m,[['Somme',`${fm(3*s)} + ${fm(B_)} = ${fm(3*s+B_)}`],['Moyenne',`${fm(3*s+B_)} ÷ 4 = ${fm(m)} €`],['Remarque','une seule grosse valeur tire la moyenne vers le haut']]);},
};
V.pb1={
0(){const n=pk([6,8,10,12]),k=rr(2,n-1);return C(`On lance un dé à ${n} faces. Probabilité d'obtenir ${k} ?`,F(1,n),[[F(k,n),`On veut seulement la face ${k} : 1 issue favorable sur ${n}.`],[F(1,k),`Le dé a ${n} faces : une seule porte le ${k}.`]]);},
1(){const [ev,c]=pk([['un nombre pair',3],['un multiple de 3',2],['un nombre plus grand que 4',2],['un nombre premier',3],['un nombre plus petit que 3',2],['un nombre impair',3]]);return C(`Probabilité d'obtenir ${ev} avec un dé à 6 faces ?`,FS(c,6),[[F(1,6),`Il y a ${c} faces qui conviennent, pas une seule : ${c} chances sur 6.`],[c===3?F(1,3):F(c,6-c),'On divise par le nombre TOTAL de faces (6), pas par celles qui ne conviennent pas.']],[['Issues favorables',`${c}`],['Probabilité',`${c}/6 = ${c/gc(c,6)}/${6/gc(c,6)}`]]);},
2(){const r=rr(2,6),b=rr(2,8);return C(`Un sac contient ${r} boules rouges et ${b} bleues. Probabilité de tirer une rouge ?`,F(r,r+b),[[F(r,b),`On divise par le nombre TOTAL de boules : ${r} + ${b} = ${r+b}.`],[F(b,r+b),'C\'est la probabilité de tirer une BLEUE.']],[['Total',`${r} + ${b} = ${r+b}`],['Rouges',`${r} sur ${r+b}`]]);},
5(){const p=rr(1,9);return C(`P(gagner) $=0{,}${p}$. P(ne pas gagner) ?`,`0{,}${10-p}`,[[`0{,}${p}`,`L'un des deux arrive forcément : total 1. Donc 1 − 0,${p} = 0,${10-p}.`],[`1{,}${p}`,`Une probabilité ne dépasse jamais 1 : 1 − 0,${p} = 0,${10-p}.`]]);},
7(){const [ev,a,fav]=pk([['deux « pile »',F(1,4),'PP seulement : 1 sur 4'],['un pile et un face',F(1,2),'PF et FP : 2 sur 4'],['au moins un « pile »',F(3,4),'PP, PF, FP : 3 sur 4']]);return C(`On lance deux pièces. Probabilité d'obtenir ${ev} ?`,a,[[F(1,3),'PF et FP sont deux issues différentes : il y a 4 issues en tout.'],...[F(1,4),F(1,2),F(3,4)].filter(x=>x!==a).slice(0,1).map(x=>[x,'Liste les 4 issues : PP, PF, FP, FF, et compte celles qui conviennent.'])],[['Issues','PP, PF, FP, FF'],['Favorables',fav]]);},
};

window.VAR=V;
})();
