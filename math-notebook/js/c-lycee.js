/* =====================================================================
   LYCÉE — Seconde et Première spécialité : séquences RÉDIGÉES avec variantes.
   Chaque notion : 8 exercices de types différents (du simple au subtil), nombres choisis
   pour le calcul de tête, erreurs fréquentes expliquées, schéma si nécessaire.
   ===================================================================== */
(function(){
const rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const gc=(a,b)=>b?gc(b,a%b):Math.abs(a);
const F=(a,b)=>df(a,b);
const FS=(a,b)=>{const g=gc(a,b)||1;const s=(a<0)!==(b<0)?'-':'';a=Math.abs(a)/g;b=Math.abs(b)/g;return b===1?s+a:s+df(a,b);};
const T=x=>String(Math.round(x*1000)/1000).replace('.',',');
const N=x=>String(Math.round(x*1000)/1000).replace('.','{,}');
const P=x=>x<0?`(${x})`:String(x);
const sg=x=>x<0?`-${-x}`:`+${x}`;              // terme signé compact : +3 / -3
const cx=(b,v)=>b===1?'+'+(v||'x'):b===-1?'-'+(v||'x'):sg(b)+(v||'x');
const lin=(a,b,v)=>`${a===1?'':a===-1?'-':a}${v||'x'}${b?sg(b):''}`;   // ax+b
const uniq=(good,arr)=>arr.filter((x,i)=>x[0]!==good&&arr.findIndex(y=>y[0]===x[0])===i);
const I=(q,a,s,h)=>({q,a:typeof a==='number'?String(Math.round(a*1e6)/1e6).replace('.','{,}'):String(a),t:'input',s,h});
const C=(q,a,d,s,h)=>({q,a,d:uniq(a,d),s,h});
const YN=(q,yes,whyNo,whyYes,s)=>({q,a:B(yes?'Oui':'Non'),d:[[B(yes?'Non':'Oui'),yes?whyNo:whyYes]],s});
const V4={},NOTS={};
function mk(id,title,hook,rule,gens){V4[id]={};gens.forEach((g,i)=>{V4[id][i]=g;});NOTS[id]={id,title,hook,rule,seq:gens.map(g=>g())};}

/* ---------- schémas ---------- */
const COL='#1e1b4b',HL='#7c3aed';
const W=(g,w,h)=>`<div style="text-align:center;margin:4px 0 8px"><svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:290px;height:auto">${g}</svg></div>`;
const Tx=(x,y,t,c,s)=>`<text x="${x}" y="${y}" font-size="${s||15}" font-weight="800" fill="${c||'#0f766e'}" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif">${t}</text>`;
/* repère quadrillé de -5 à 5 ; items : {seg:[x1,y1,x2,y2,col,label]}, {pt:[x,y,label]}, {line:[m,p]} */
function grid(items){const u=26,o=145,X=x=>o+x*u,Y=y=>o-y*u;let g='';
  for(let i=-5;i<=5;i++){g+=`<line x1="${X(i)}" y1="${Y(-5)}" x2="${X(i)}" y2="${Y(5)}" stroke="#e5e7eb" stroke-width="1"/><line x1="${X(-5)}" y1="${Y(i)}" x2="${X(5)}" y2="${Y(i)}" stroke="#e5e7eb" stroke-width="1"/>`;}
  g+=`<line x1="${X(-5)}" y1="${o}" x2="${X(5)}" y2="${o}" stroke="${COL}" stroke-width="2"/><line x1="${o}" y1="${Y(-5)}" x2="${o}" y2="${Y(5)}" stroke="${COL}" stroke-width="2"/>`+Tx(X(1),o+12,'1',COL,11)+Tx(o-10,Y(1),'1',COL,11);
  items.forEach(it=>{if(it.line){const [m,p]=it.line;g+=`<line x1="${X(-5)}" y1="${Y(m*-5+p)}" x2="${X(5)}" y2="${Y(m*5+p)}" stroke="${it.c||HL}" stroke-width="3"/>`;}
    if(it.seg){const [a,b,c,d,col,l]=it.seg;g+=`<defs><marker id="ah${col.slice(1)}" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="10" refY="7" orient="auto"><path d="M0,1 L13,7 L0,13 z" fill="${col}"/></marker></defs><line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col}" stroke-width="3.5" marker-end="url(#ah${col.slice(1)})"/>`;if(l){const dx=c-a,dy=d-b,n=Math.hypot(dx,dy)||1;g+=Tx(X(c)+14*dx/n,Y(d)-14*dy/n,l,col);}}
    if(it.ra){const [ux,uy,vx,vy]=it.ra,nu=Math.hypot(ux,uy),nv=Math.hypot(vx,vy),k=.45,P=(x,y)=>X(x).toFixed(1)+','+Y(y).toFixed(1);g+=`<polyline points="${P(k*ux/nu,k*uy/nu)} ${P(k*ux/nu+k*vx/nv,k*uy/nu+k*vy/nv)} ${P(k*vx/nv,k*vy/nv)}" fill="none" stroke="#1e1b4b" stroke-width="2"/>`;}
    if(it.f){const [fn,x0,x1,col,w]=it.f;let d='';for(let x=x0;x<=x1+1e-9;x+=.05){const y=fn(x);if(Math.abs(y)>5.4){d+=' ';continue;}d+=(d&&!d.endsWith(' ')?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);}g+=`<path d="${d}" fill="none" stroke="${col||HL}" stroke-width="${w||3}"/>`;}
    if(it.dash){const [a,b,c,d,col]=it.dash;g+=`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col||'#ea580c'}" stroke-width="2" stroke-dasharray="6 4"/>`;}
    if(it.txt){const [a,b,t,col,sz]=it.txt;g+=Tx(X(a),Y(b),t,col||'#ea580c',sz||13);}
    if(it.pt){const [a,b,l]=it.pt;g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="5" fill="${COL}"/>`+Tx(X(a)+12,Y(b)-12,l,COL,14);}});
  return W(g,290,290);}
function axisLine(marks){/* droite graduée de -6 à 8 avec intervalle colorié */const u=18,o=20,X=x=>o+(x+6)*u;let g=`<line x1="${o}" y1="40" x2="${X(8)}" y2="40" stroke="${COL}" stroke-width="2"/>`;
  for(let i=-6;i<=8;i++)g+=`<line x1="${X(i)}" y1="35" x2="${X(i)}" y2="45" stroke="${COL}" stroke-width="1.5"/>`+(i%2===0?Tx(X(i),58,i,COL,11):'');
  marks.forEach(([a,b,ca,cb])=>{g+=`<line x1="${X(a)}" y1="40" x2="${X(b)}" y2="40" stroke="${HL}" stroke-width="6"/>`+Tx(X(a),22,ca?'[':']',HL,20)+Tx(X(b),22,cb?']':'[',HL,20);});
  return W(g,300,70);}
function curve(f,xs,label){/* tracé d'une fonction sur [-4;4] */const u=26,o=145,X=x=>o+x*u,Y=y=>o-y*u;let g=`<line x1="${X(-5)}" y1="${o}" x2="${X(5)}" y2="${o}" stroke="${COL}" stroke-width="2"/><line x1="${o}" y1="${Y(-5)}" x2="${o}" y2="${Y(5)}" stroke="${COL}" stroke-width="2"/>`;
  for(let i=-5;i<=5;i++)g+=`<line x1="${X(i)}" y1="${o-3}" x2="${X(i)}" y2="${o+3}" stroke="${COL}"/><line x1="${o-3}" y1="${Y(i)}" x2="${o+3}" y2="${Y(i)}" stroke="${COL}"/>`;
  let d='';for(let x=xs[0];x<=xs[1];x+=.05){const y=f(x);if(Math.abs(y)>5.5){d+=' ';continue;}d+=(d&&!d.endsWith(' ')?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);}
  g+=`<path d="${d.replace(/ M/g,' M')}" fill="none" stroke="${HL}" stroke-width="3"/>`+Tx(X(1),o+13,'1',COL,11)+Tx(o-10,Y(1),'1',COL,11)+(label?Tx(250,30,label,HL):'');return W(g,290,290);}
function tree(pA,pBA,pBnA,ask){/* arbre pondéré */let g='';const L=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL}" stroke-width="2.5"/>`;
  g+=L(20,110,110,50)+L(20,110,110,170)+L(130,50,230,20)+L(130,50,230,80)+L(130,170,230,140)+L(130,170,230,200);
  g+=Tx(120,50,'A',COL)+Tx(120,170,'Ā',COL)+Tx(245,20,'B',COL)+Tx(245,80,'B̄',COL)+Tx(245,140,'B',COL)+Tx(245,200,'B̄',COL);
  g+=Tx(52,70,pA)+Tx(52,152,ask==='nA'?'?':T(1-(+String(pA).replace(',','.'))),ask==='nA'?HL:null)+Tx(172,26,pBA)+Tx(172,74,ask==='nBA'?'?':T(1-(+String(pBA).replace(',','.'))),ask==='nBA'?HL:null)+Tx(172,146,pBnA)+Tx(172,196,T(1-(+String(pBnA).replace(',','.'))));
  return W(g,290,220);}
function unitCircle(deg){const o=145,r=105;const a=deg*Math.PI/180;let g=`<circle cx="${o}" cy="${o}" r="${r}" fill="none" stroke="${COL}" stroke-width="2.5"/><line x1="25" y1="${o}" x2="265" y2="${o}" stroke="${COL}" stroke-width="1.5"/><line x1="${o}" y1="25" x2="${o}" y2="265" stroke="${COL}" stroke-width="1.5"/>`;
  g+=`<line x1="${o}" y1="${o}" x2="${o+r*Math.cos(a)}" y2="${o-r*Math.sin(a)}" stroke="${HL}" stroke-width="3"/><circle cx="${o+r*Math.cos(a)}" cy="${o-r*Math.sin(a)}" r="5" fill="${HL}"/>`;
  g+=`<line x1="${o+r*Math.cos(a)}" y1="${o-r*Math.sin(a)}" x2="${o+r*Math.cos(a)}" y2="${o}" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 4"/>`+Tx(o+r+12,o+12,'1',COL,12)+Tx(o-10,o-r-8,'1',COL,12);return W(g,290,290);}

/* ===================== SECONDE ===================== */
mk('s2n1','Les ensembles de nombres',`<p>1/3 est-il un nombre décimal ?</p>`,
 `<div class="legend">${W(['ℝ : tous (√2, π…)','ℚ : fractions (1/3)','𝔻 : décimaux (0,75)','ℤ : entiers relatifs (−3)','ℕ : entiers naturels (5)'].map((t,i)=>`<rect x="${4+i*14}" y="${4+i*26}" width="${282-i*28}" height="${232-i*52}" rx="10" fill="${['#ede9fe','#e0e7ff','#dbeafe','#dcfce7','#fef9c3'][i]}" stroke="#1e1b4b" stroke-width="1.5"/>`+Tx(145,18+i*26,t,'#1e1b4b',13)).join(''),290,240)}<div style="text-align:center;font-size:.9em;margin-bottom:8px">Chaque boîte contient la précédente : un entier est aussi un décimal, une fraction, un réel.</div><div>ℕ entiers naturels (0, 1, 2…) ⊂ ℤ entiers relatifs ⊂ 𝔻 décimaux (écriture finie après la virgule) ⊂ ℚ rationnels (fractions) ⊂ ℝ réels.</div><div>1/3 = 0,333… n'est pas décimal mais rationnel. √2 et π ne sont pas rationnels.</div></div>`,[
 ()=>{const n=-rr(1,9);return C(`Le plus petit ensemble qui contient ${n} ?`,'\\mathbb{Z}',[['\\mathbb{N}',`ℕ ne contient que les entiers positifs ou nuls ; ${n} est négatif.`],['\\mathbb{D}','Il est bien décimal, mais ℤ (entiers relatifs) est plus petit et le contient déjà.']],[['Est-ce un entier ?',`oui : ${n} s'écrit sans virgule`],['Est-il positif ?',`non : ${n} est négatif, il n'est donc pas dans ℕ (0, 1, 2, 3…)`],['Plus petit ensemble',`ℤ, les entiers relatifs (… −2, −1, 0, 1, 2 …)`]]);},
 ()=>{const [f,ok,w]=pk([[F(1,4),true,'1/4 = 0,25'],[F(3,5),true,'3/5 = 0,6'],[F(1,3),false,'1/3 = 0,333… sans fin'],[F(2,7),false,'2/7 a une écriture infinie'],[F(7,20),true,'7/20 = 0,35'],[F(5,6),false,'5/6 = 0,8333… sans fin']]);
  return YN(`$${f}$ est-il un nombre décimal ?`,ok,`${w} : l'écriture s'arrête, c'est un décimal.`,`${w} : l'écriture ne s'arrête pas, ce n'est pas un décimal (mais c'est un rationnel).`,[['Calcul',w]]);},
 ()=>{const [x,a]=pk([['\\sqrt{2}','\\mathbb{R}'],['\\pi','\\mathbb{R}'],['\\sqrt{16}','\\mathbb{N}'],['-\\dfrac{8}{4}','\\mathbb{Z}'],['\\dfrac{2}{3}','\\mathbb{Q}'],['0{,}75','\\mathbb{D}']]);
  const all=['\\mathbb{N}','\\mathbb{Z}','\\mathbb{D}','\\mathbb{Q}','\\mathbb{R}'];return C(`Le plus petit ensemble qui contient $${x}$ ?`,a,all.filter(z=>z!==a).sort(()=>Math.random()-.5).slice(0,2).map(z=>[z,{'\\sqrt{2}':'√2 ne s\'écrit pas comme une fraction : réel seulement.','\\pi':'π ne s\'écrit pas comme une fraction : réel seulement.','\\sqrt{16}':'√16 = 4, un entier naturel.','-\\dfrac{8}{4}':'−8/4 = −2, un entier relatif.','\\dfrac{2}{3}':'2/3 = 0,666… : rationnel mais pas décimal.','0{,}75':'0,75 a une écriture finie : décimal.'}[x]]),[['D\'abord simplifier ou calculer',{'\\sqrt{2}':'√2 ≈ 1,414… ne se simplifie pas','\\pi':'π ≈ 3,14159… ne se simplifie pas','\\sqrt{16}':'√16 = 4','-\\dfrac{8}{4}':'−8/4 = −2','\\dfrac{2}{3}':'2/3 = 0,666… (sans fin)','0{,}75':'0,75 (deux chiffres après la virgule)'}[x]],['Puis classer','ℕ (entiers ≥ 0) ⊂ ℤ (entiers) ⊂ 𝔻 (virgule finie) ⊂ ℚ (fractions) ⊂ ℝ']]);},
 ()=>YN('Tout nombre entier est-il un nombre décimal ?',true,'5 = 5,0 : un entier est un décimal particulier (zéro chiffre après la virgule).','',[['Inclusion','ℤ ⊂ 𝔻']]),
 ()=>{const k=pk([2,3,5,7]);return C(`$\\sqrt{${k*k}}$ appartient à…`,'\\mathbb{N}',[['\\mathbb{R}\\text{ seulement}',`√${k*k} = ${k} : c'est un entier naturel.`]],[['Calcul',`√${k*k} = ${k}`]]);},
 ()=>C('Lequel n\'est PAS un nombre rationnel ?','\\sqrt{3}',[['\\dfrac{22}{7}','22/7 est une fraction : rationnel (ce n\'est qu\'une valeur approchée de π).'],['0{,}\\overline{3}','0,333… = 1/3 : rationnel.'],['-5','−5 = −5/1 : rationnel.']],[['√3','ne s\'écrit pas comme une fraction']]),
 ()=>{const n=rr(2,9);return C(`$\\dfrac{${n*3}}{${n}}$ est…`,B('un entier naturel'),[[B('un décimal non entier'),`${n*3} ÷ ${n} = 3 : c'est un entier.`],[B('un rationnel non décimal'),`Simplifie : ${n*3}/${n} = 3.`]],[['Simplifier',`${n*3}/${n} = 3`]]);},
 ()=>C('Quelle inclusion est juste ?','\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{D}\\subset\\mathbb{Q}\\subset\\mathbb{R}',[['\\mathbb{N}\\subset\\mathbb{D}\\subset\\mathbb{Z}','𝔻 contient 0,5, qui n\'est pas dans ℤ : 𝔻 est plus grand que ℤ.'],['\\mathbb{Q}\\subset\\mathbb{D}','1/3 est rationnel mais pas décimal : ℚ est plus grand que 𝔻.']]),
]);

mk('s2n2','Intervalles et inégalités',`<p>x ∈ [2 ; 5[ : x peut-il valoir 5 ?</p>`,
 `<div class="legend">${axisLine([[2,5,1,0]])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">[2 ; 5[ : crochet tourné vers le nombre = inclus (2) ; tourné vers l'extérieur = exclu (5)</div><div>[a ; b] : a ≤ x ≤ b. Crochet tourné vers l'extérieur (]a ou b[) : la borne est exclue.</div><div>∩ : ce qui est dans les deux ; ∪ : dans l'un ou l'autre.</div><div>On peut ajouter un nombre aux deux membres d'une inégalité ; multiplier par un <b>négatif</b> change le sens.</div><div>Ex. : −2x > 6 → on divise par −2, le sens change → x < −3.</div></div>`,[
 ()=>{const a=rr(-3,3),b=a+rr(3,6);return C(`Quel intervalle correspond à $${a}\\leq x<${b}$ ?${axisLine([[a,b,1,0]])}`,`[${a}\\,;\\,${b}[`,[[`[${a}\\,;\\,${b}]`,`x < ${b} : ${b} est exclu, le crochet est tourné vers l'extérieur.`],[`]${a}\\,;\\,${b}[`,`x ≥ ${a} : ${a} est inclus, crochet fermé.`]],[['≤','borne incluse ['],['<','borne exclue [']]);},
 ()=>{const a=rr(-2,3),b=a+rr(2,5);return YN(`${b} appartient-il à $]${a}\\,;\\,${b}[$ ?`,false,'',`Le crochet est tourné vers l'extérieur en ${b} : la borne est exclue.`,[['Crochet','] … [ : bornes exclues']]);},
 ()=>{const a=rr(-3,1),b=a+rr(4,6),c=a+rr(1,3),d=b+rr(1,3);return C(`$[${a}\\,;\\,${b}]\\cap[${c}\\,;\\,${d}]$ ?${axisLine([[a,b,1,1],[c,d,1,1]])}`,`[${c}\\,;\\,${b}]`,[[`[${a}\\,;\\,${d}]`,'Ça, c\'est la réunion ∪. L\'intersection ∩, c\'est la partie commune.'],[`[${a}\\,;\\,${c}]`,'C\'est la partie qui n\'est que dans le premier.']],[['Commun',`de ${c} à ${b}`]]);},
 ()=>{const a=rr(1,9),b=rr(1,9);return C(`Si $x<${a}$, alors $x+${b}$…`,`<${a+b}`,[[`>${a+b}`,'Ajouter un nombre ne change pas le sens de l\'inégalité.'],[`<${a}`,`On ajoute ${b} des deux côtés : x + ${b} < ${a+b}.`]]);},
 ()=>{const a=rr(1,6),k=rr(2,5);return C(`Si $x>${a}$, alors $-${k}x$…`,`<${-k*a}`,[[`>${-k*a}`,`Multiplier par un nombre négatif (−${k}) CHANGE le sens de l'inégalité.`]],[['× (−'+k+')','change le sens'],['Résultat',`−${k}x < ${-k*a}`]]);},
 ()=>{const k=rr(2,5),b=rr(1,9),x=rr(1,6);return C(`Résous $${k}x+${b}\\leq${k*x+b}$`,`x\\leq${x}`,[[`x\\geq${x}`,`On divise par ${k}, qui est positif : le sens ne change pas.`],[`x\\leq${k*x}`,`Il faut aussi diviser par ${k}.`]],[['Enlever '+b,`${k}x ≤ ${k*x}`],['Diviser par '+k+' (positif)',`x ≤ ${x}`]]);},
 ()=>{const k=rr(2,4),x=rr(1,5);return C(`Résous $-${k}x>${-k*x}$`,`x<${x}`,[[`x>${x}`,`On divise par −${k} (négatif) : le sens s'inverse.`]],[['Diviser par −'+k,'le sens change'],['Résultat',`x < ${x}`]]);},
 ()=>{const a=rr(-3,1),b=a+rr(2,3),c=b+2,d=c+rr(2,3),inside=Math.random()<.5;const x=inside?pk([a+1,c+1]):b+1;return YN(`Le nombre ${x} appartient-il à $[${a}\\,;\\,${b}]\\cup[${c}\\,;\\,${d}]$ ?${axisLine([[a,b,1,1],[c,d,1,1]])}`,inside,`${x} est dans l'un des deux intervalles : il appartient à la réunion.`,`${x} est entre ${b} et ${c}, dans le « trou » : il n'est dans aucun des deux intervalles.`,[['Réunion ∪','dans l\'un OU dans l\'autre']]);},
]);

mk('s2n3','Valeur absolue et distance',`<p>|x − 3| = 2 : quels nombres sont à distance 2 de 3 ?</p>`,
 `<div class="legend">${axisLine([[1,5,1,1]])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">|x − 3| ≤ 2 : les nombres à 2 au plus de 3, donc de 1 à 5</div><div>|a| est la distance entre a et 0 : |−4| = 4, |4| = 4.</div><div>|a − b| est la distance entre a et b sur la droite graduée.</div><div>|x − 3| = 2 ⟺ x = 1 ou x = 5. |x − 3| ≤ 2 ⟺ x ∈ [1 ; 5].</div></div>`,[
 ()=>{const a=rr(2,12);return I(`$|-${a}|$ ?`,a,[['Distance à 0',`−${a} est à ${a} unités de 0`]]);},
 ()=>{const a=rr(-6,2),b=a+rr(2,9);return I(`Distance entre ${a} et ${b} ?`,b-a,[['|a − b|',`|${a} − ${b}| = |${a-b}| = ${b-a}`]]);},
 ()=>{const a=rr(1,6),b=rr(2,9);return I(`$|${a}-${a+b}|$ ?`,b,[['Calcul',`${a} − ${a+b} = −${b}`],['Valeur absolue',`${b}`]]);},
 ()=>{const c=rr(-3,5),r=rr(1,4);const ab=c<0?`|x+${-c}|`:c===0?'|x|':`|x-${c}|`;return C(`Solutions de $${ab}=${r}$ ?`,B(`${c-r} et ${c+r}`),[[B(`${c+r} seulement`),`Il y a deux nombres à distance ${r} de ${c} : un de chaque côté.`],[B(`${-r} et ${r}`),`${ab} mesure la distance à ${c}, pas à 0.`]],[['Distance à '+c,`= ${r}`],['Deux nombres',`${c} − ${r} = ${c-r} et ${c} + ${r} = ${c+r}`]]);},
 ()=>{const c=rr(0,5),r=rr(1,3);return C(`$|x-${c}|\\leq${r}$ équivaut à…`,`x\\in[${c-r}\\,;\\,${c+r}]`,[[`x\\in[-${r}\\,;\\,${r}]`,`C'est la distance à ${c}, pas à 0.`],[`x\\leq${c+r}`,`Il faut aussi x ≥ ${c-r} : à moins de ${r} de ${c}, des deux côtés.`]],[['Distance à '+c,`au plus ${r}`],['Intervalle',`[${c-r} ; ${c+r}]`]]);},
 ()=>{const a=rr(1,9);return YN(`$|x|=-${a}$ a-t-elle des solutions ?`,false,'',`Une distance n'est jamais négative : pas de solution.`,[['|x|','toujours ≥ 0']]);},
 ()=>{const a=rr(2,9);return C(`$|${a}-x|$ est égal à…`,`|x-${a}|`,[[`${a}-x`,`Si x > ${a}, ${a} − x est négatif, alors que la valeur absolue est positive.`],[`x+${a}`,'C\'est la distance entre x et '+a+' : |x − '+a+'|.']]);},
 ()=>{const c=rr(2,6),r=rr(1,3),x=c+r+rr(1,3);return YN(`${x} est-il solution de $|x-${c}|<${r}$ ?`,false,'',`Distance entre ${x} et ${c} : ${x-c}, qui n'est pas inférieure à ${r}.`,[['Distance',`|${x} − ${c}| = ${x-c}`]]);},
]);

mk('s2n4','Racines carrées et puissances',`<p>√12 peut-il s'écrire plus simplement ?</p>`,
 `<div class="legend"><div>$\\sqrt{ab}=\\sqrt a\\sqrt b$ ; $\\sqrt{\\dfrac ab}=\\dfrac{\\sqrt a}{\\sqrt b}$. Simplifier : $\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt3$.</div><div>$\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b$.</div><div>$a^m a^n=a^{m+n}$, $\\dfrac{a^m}{a^n}=a^{m-n}$, $a^{-n}=\\dfrac1{a^n}$.</div></div>`,[
 ()=>{const [k,r]=pk([[4,3],[4,5],[9,2],[4,7],[9,3],[16,2],[25,2],[4,6]]);return C(`Simplifie $\\sqrt{${k*r}}$`,`${Math.sqrt(k)}\\sqrt{${r}}`,[[`${r}\\sqrt{${Math.sqrt(k)}}`,'C\'est inversé : on sort la racine du carré parfait.'],[`${k}\\sqrt{${r}}`,`√${k} = ${Math.sqrt(k)}, pas ${k}.`]],[['Carré parfait',`${k*r} = ${k} × ${r}`],['Sortir la racine',`√${k} × √${r} = ${Math.sqrt(k)}√${r}`]]);},
 ()=>{const a=pk([2,3,5]),b=rr(2,5),c=rr(1,4);return C(`$${b}\\sqrt{${a}}+${c}\\sqrt{${a}}$ ?`,`${b+c}\\sqrt{${a}}`,[[`${b+c}\\sqrt{${2*a}}`,`Comme ${b} pommes + ${c} pommes : on additionne les coefficients, √${a} reste.`]]);},
 ()=>{const a=pk([2,3,5,7]),b=pk([2,3,5,7].filter(x=>x!==a));return C(`$\\sqrt{${a}}\\times\\sqrt{${b}}$ ?`,`\\sqrt{${a*b}}`,[[`\\sqrt{${a+b}}`,'Pour un produit de racines, on multiplie sous la racine.']]);},
 ()=>{const k=rr(2,6);return I(`$\\sqrt{${k*k*2}}\\div\\sqrt{2}$ ?`,k,[['Quotient',`√(${k*k*2} ÷ 2) = √${k*k}`],['Résultat',`${k}`]]);},
 ()=>{const a=rr(2,5),m=rr(2,5),n=rr(1,3);return C(`$\\dfrac{${a}^{${m}}\\times ${a}^{${n}}}{${a}^{${m+n-1}}}$ ?`,String(a),[[`${a}^{${2*(m+n)-1}}`,`Au numérateur ${a}^{${m+n}}, puis on soustrait : ${m+n} − ${m+n-1} = 1.`],['1','L\'exposant restant est 1, pas 0.']],[['Numérateur',`${a}^{${m+n}}`],['Quotient',`${a}^{1} = ${a}`]]);},
 ()=>{const n=rr(1,3),a=pk([2,5,10]);return C(`$${a}^{-${n}}$ ?`,`\\dfrac{1}{${a**n}}`,[[`-${a**n}`,'Un exposant négatif n\'est pas un signe moins : a^{−n} = 1/a^n.'],[`-\\dfrac{1}{${a**n}}`,'Le résultat est positif.']]);},
 ()=>{const [a,b]=pk([[9,16],[36,64],[16,9],[25,144]]);return C(`$\\sqrt{${a}+${b}}$ ?`,String(Math.sqrt(a+b)),[[String(Math.sqrt(a)+Math.sqrt(b)),`On ne sépare pas une somme : on additionne d'abord, √${a+b} = ${Math.sqrt(a+b)}.`]]);},
 ()=>{const k=pk([2,3,5]);return C(`$\\dfrac{${k*2}}{\\sqrt{${k}}}$ (sans racine au dénominateur) ?`,`2\\sqrt{${k}}`,[[`${2*k}\\sqrt{${k}}`,`On multiplie haut et bas par √${k} : ${2*k}√${k} / ${k} = 2√${k}.`]],[['× √'+k+' / √'+k,`${2*k}√${k} / ${k}`],['Simplifier','2√'+k]]);},
]);

mk('s2c1','Équations et inéquations',`<p>−2x > 6 : x > −3 ou x < −3 ?</p>`,
 `<div class="legend">${axisLine([[-6,-3,0,0]])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">−2x > 6 → x < −3 : on a divisé par −2, le sens s'inverse</div><div>On isole x en faisant la même opération des deux côtés.</div><div>Inéquation : multiplier ou diviser par un <b>négatif</b> inverse le sens.</div><div>Équation produit : A × B = 0 ⟺ A = 0 ou B = 0.</div></div>`,[
 ()=>{const k=rr(2,7),x=rr(-6,8),b=rr(-9,9);return I(`Résous $${lin(k,b)}=${k*x+b}$`,x,[['Isoler',`${k}x = ${k*x+b} ${b<0?'+ '+(-b):'− '+b} = ${k*x}`],['Diviser',`x = ${x}`]]);},
 ()=>{const k=rr(2,4),m=k+rr(1,3),x=rr(-4,6),b=rr(-6,6),c=(m-k)*x+b;return I(`Résous $${m}x${sg(b)}=${k}x${sg(c)}$`,x,[['Regrouper',`${m-k===1?'':m-k}x = ${c} ${b<0?'+ '+(-b):'− '+b} = ${(m-k)*x}`],['Diviser',`x = ${(m-k)*x} ÷ ${m-k} = ${x}`]]);},
 ()=>{const k=rr(2,5),x=rr(1,6);return C(`Résous $-${k}x>${-k*x}$`,`x<${x}`,[[`x>${x}`,`On divise par −${k}, négatif : le sens s'inverse.`],[`x>-${x}`,`−${k*x} ÷ (−${k}) = ${x}, et le sens s'inverse.`]]);},
 ()=>{const a=rr(1,6),b=rr(1,6);return C(`Solutions de $(x-${a})(x+${b})=0$ ?`,B(`${a} et −${b}`),[[B(`−${a} et ${b}`),`x − ${a} = 0 donne x = ${a}.`]]);},
 ()=>{const k=rr(2,5),x=rr(1,8);return I(`Résous $\\dfrac{x}{${k}}=${x}$`,k*x,[['Multiplier par '+k,`x = ${k*x}`]]);},
 ()=>{const k=rr(2,4),a=rr(1,5);return C(`Résous $${k}(x-${a})\\geq0$`,`x\\geq${a}`,[[`x\\leq${a}`,`${k} est positif : x − ${a} ≥ 0, donc x ≥ ${a}.`]]);},
 ()=>{const a=rr(2,9);return C(`Solutions de $x^2=${a*a}$ ?`,B(`${a} et −${a}`),[[B(`${a}`),`(−${a})² = ${a*a} aussi.`]]);},
 ()=>{const k=rr(2,5),b=rr(1,9),x=rr(2,9);return I(`Le ${k===2?'double':k===3?'triple':k===4?'quadruple':'quintuple'} d'un nombre, diminué de ${b}, vaut ${k*x-b}. Quel est ce nombre ?`,x,[['Équation',`${k}x − ${b} = ${k*x-b}`],['Résoudre',`${k}x = ${k*x}, x = ${x}`]]);},
]);

mk('s2c2','Évolutions en pourcentage',`<p>+20 % puis −20 % : revient-on au prix de départ ?</p>`,
 `<div class="legend"><div>Augmenter de t % : × (1 + t/100). Baisser de t % : × (1 − t/100). Ce nombre est le <b>coefficient multiplicateur</b>.</div><div>Évolutions successives : on <b>multiplie</b> les coefficients (on n'additionne pas les pourcentages).</div><div>Évolution réciproque : coefficient 1/CM.</div><div>Ex. : +20 % puis −20 % → 1,2 × 0,8 = 0,96 → −4 % au total (et non 0 %).</div></div>`,[
 ()=>{const t=pk([5,10,20,25,30,50]);return C(`Augmenter de ${t} %, c'est multiplier par…`,N(1+t/100),[[N(t/100),`× ${N(t/100)} donnerait seulement les ${t} %, pas le nouveau prix.`],[N(1-t/100),`C'est le coefficient d'une BAISSE de ${t} %.`]],[['Coefficient',`1 + ${t}/100 = ${T(1+t/100)}`]]);},
 ()=>{const t=pk([10,20,25,40]);return C(`Baisser de ${t} %, c'est multiplier par…`,N(1-t/100),[[N(1+t/100),'C\'est une hausse.'],[N(t/100),'Ça donnerait la baisse elle-même, pas le prix final.']]);},
 ()=>{const P0=pk([40,50,80,120,200]),t=pk([10,20,25,50]);return I(`Un prix de ${P0} € augmente de ${t} %. Nouveau prix ?`,P0*(1+t/100),[['Coefficient',T(1+t/100)],['Calcul',`${P0} × ${T(1+t/100)} = ${T(P0*(1+t/100))} €`]]);},
 ()=>{const t=pk([10,20,50]);const r=(1+t/100)*(1-t/100);return C(`+${t} % puis −${t} % : évolution globale ?`,B(`${T(Math.round((r-1)*10000)/100)} %`),[[B('0 %'),`On multiplie : ${T(1+t/100)} × ${T(1-t/100)} = ${T(r)}. On ne revient pas au départ, car la baisse s'applique à un prix plus grand.`]],[['Coefficients',`${T(1+t/100)} × ${T(1-t/100)} = ${T(r)}`],['Évolution',`${T(Math.round((r-1)*10000)/100)} %`]]);},
 ()=>{const [a,b]=pk([[10,10],[20,10],[50,20],[10,20]]);const r=(1+a/100)*(1+b/100);return C(`+${a} % puis +${b} % : évolution globale ?`,B(`+${T(Math.round((r-1)*10000)/100)} %`),[[B(`+${a+b} %`),`On multiplie les coefficients : ${T(1+a/100)} × ${T(1+b/100)} = ${T(r)}.`]]);},
 ()=>{const [P1,t]=pk([[110,10],[120,20],[150,50],[125,25],[60,20]]);return I(`Après une hausse de ${t} %, un prix vaut ${P1} €. Prix avant la hausse ?`,P1/(1+t/100),[['Retour en arrière',`${P1} ÷ ${T(1+t/100)}`],['Prix initial',`${T(P1/(1+t/100))} €`]],`On divise par le coefficient multiplicateur.`);},
 ()=>{const [v1,v2]=pk([[40,50],[80,100],[50,60],[200,250],[60,45]]);const t=Math.round((v2-v1)/v1*1000)/10;return I(`Un prix passe de ${v1} € à ${v2} €. Évolution en % ?`,t,[['Formule','(arrivée − départ) ÷ départ × 100'],['Calcul',`(${v2} − ${v1}) ÷ ${v1} × 100 = ${T(t)} %`]]);},
 ()=>{const t=pk([25,100]);const back=Math.round((1/(1+t/100)-1)*10000)/100;return C(`Après une hausse de ${t} %, quelle baisse ramène au prix de départ ?`,B(`${T(back)} %`),[[B(`−${t} %`),`La baisse s'applique à un prix plus grand : il faut un pourcentage plus petit. Coefficient : 1 ÷ ${T(1+t/100)} = ${T(1/(1+t/100))}.`]]);},
]);

mk('s2f1','Fonctions de référence',`<p>Si 2 < x < 3, que peut-on dire de x² ?</p>`,
 `<div class="legend">${grid([{f:[x=>x*x,-2.3,2.3]},{f:[x=>Math.sqrt(x),0,5,'#0f766e']},{f:[x=>1/x,0.2,5,'#ea580c',2.5]},{f:[x=>1/x,-5,-0.2,'#ea580c',2.5]},{txt:[2.6,4.6,'x²','#7c3aed',15]},{txt:[4.3,2.6,'√x','#0f766e',15]},{txt:[4.2,0.7,'1/x','#ea580c',15]}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">x² : en U, croît à droite de 0 ; √x : monte de plus en plus lentement ; 1/x : décroît, jamais nulle</div><div>Carré : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[. Inverse 1/x : décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[. Racine : croissante sur [0 ; +∞[. Cube : croissante.</div><div>Une fonction croissante conserve l'ordre ; décroissante, l'inverse.</div></div>`,[
 ()=>{const x=rr(2,9);return I(`$f(x)=x^2$. Calcule $f(-${x})$.`,x*x,[['(−'+x+')²',`= ${x*x}, positif`]]);},
 ()=>{const [x,v]=pk([[2,'0{,}5'],[4,'0{,}25'],[5,'0{,}2'],[10,'0{,}1']]);return C(`$f(x)=\\dfrac1x$. $f(${x})$ ?`,v,[[String(-x),'L\'inverse n\'est pas l\'opposé.'],[String(x*x),'1/x, pas x².']]);},
 ()=>{const a=rr(1,4),b=a+1;return C(`Si $${a}<x<${b}$, alors $x^2$…`,`${a*a}<x^2<${b*b}`,[[`${a*2}<x^2<${b*2}`,'x² n\'est pas 2x.'],[`${b*b}<x^2<${a*a}`,'Sur [0 ; +∞[, la fonction carré est croissante : elle garde l\'ordre.']],[['Croissante sur [0 ; +∞[','l\'ordre est conservé'],['Carrés',`${a*a} < x² < ${b*b}`]]);},
 ()=>{const a=rr(2,4),b=a+rr(1,3);return C(`Si $${a}<x<${b}$, alors $\\dfrac1x$…`,`\\dfrac1{${b}}<\\dfrac1x<\\dfrac1{${a}}`,[[`\\dfrac1{${a}}<\\dfrac1x<\\dfrac1{${b}}`,'La fonction inverse est décroissante : elle inverse l\'ordre.'],[`${a}<\\dfrac1x<${b}`,'1/x n\'est pas x.']]);},
 ()=>{const a=rr(2,5);return C(`Si $-${a+2}<x<-${a}$, alors $x^2$…`,`${a*a}<x^2<${(a+2)**2}`,[[`-${(a+2)**2}<x^2<-${a*a}`,'Un carré est toujours positif.'],[`${2*a}<x^2<${2*(a+2)}`,'x² n\'est pas 2x.']]);},
 ()=>{const k=rr(2,9);return C(`$\\sqrt{x}=${k}$ a pour solution…`,String(k*k),[[String(Math.round(Math.sqrt(k)*100)/100).replace('.','{,}'),`√x = ${k} ⟺ x = ${k}² = ${k*k}.`],[`-${k*k}`,'Une racine n\'est définie que pour x ≥ 0.']]);},
 ()=>{const [f,l,ans]=pk([[x=>x*x,'x²',B('la fonction carré')],[x=>1/x,'1/x',B('la fonction inverse')],[x=>Math.sqrt(x),'√x',B('la fonction racine')],[x=>x*x*x/3,'',B('la fonction cube')]]);
  const all=[B('la fonction carré'),B('la fonction inverse'),B('la fonction racine'),B('la fonction cube')];
  return C(`Quelle fonction est représentée ?${curve(f,ans.includes('racine')?[0,5]:[-4.5,4.5])}`,ans,all.filter(x=>x!==ans).slice(0,2).map(x=>[x,'Regarde la forme : parabole (carré), deux branches (inverse), demi-branche qui part de 0 (racine), courbe en S (cube).']));},
 ()=>{const x=rr(2,4);return I(`$f(x)=x^3$. Calcule $f(-${x})$.`,-(x**3),[['(−'+x+')³',`= −${x**3} (3 signes −)`]]);},
]);

mk('s2f2','Variations et signe',`<p>Une droite y = −2x + 6 : où coupe-t-elle l'axe des x ?</p>`,
 `<div class="legend">${grid([{line:[-2,4]},{pt:[2,0,'2']},{txt:[-2.4,2.2,'+ avant 2','#0f766e',14]},{txt:[4,-1.2,'− après 2','#dc2626',14]}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">y = −2x + 4 : a < 0, la droite descend → positive avant 2, négative après</div><div>f(x) = ax + b : croissante si a > 0, décroissante si a < 0 ; s'annule en x = −b/a.</div><div>Signe de ax + b : du signe de a à droite de −b/a.</div><div>Signe d'un produit : règle des signes, avec un tableau.</div><div>Ex. : f(x) = 2x − 6 s'annule en x = 3 (2x = 6) ; a = 2 > 0 → négatif avant 3, positif après.</div></div>`,[
 ()=>{const a=pk([-3,-2,2,3,4]),b=rr(-5,5);return C(`$f(x)=${lin(a,b)}$ est…`,B(a>0?'croissante':'décroissante'),[[B(a>0?'décroissante':'croissante'),`C'est le signe de a = ${a} qui décide.`]]);},
 ()=>{const a=rr(2,5),x=rr(-4,5);return I(`$f(x)=${lin(a,-a*x)}$. Pour quelle valeur de $x$ a-t-on $f(x)=0$ ?`,x,[['Équation',`${lin(a,-a*x)} = 0`],['On isole x',`${a}x = ${a*x}`],['Donc',`x = ${a*x} ÷ ${a} = ${x}`]]);},
 ()=>{const a=rr(2,4),x=rr(1,5);return C(`Signe de $${lin(a,-a*x)}$ pour $x>${x}$ ?`,B('positif'),[[B('négatif'),`a = ${a} > 0 : la fonction est croissante, positive après ${x}.`]],[['Zéro',`x = ${x}`],['a > 0','négatif avant, positif après']]);},
 ()=>{const a=rr(2,4),x=rr(1,5);return C(`Signe de $${lin(-a,a*x)}$ pour $x>${x}$ ?`,B('négatif'),[[B('positif'),`a = −${a} < 0 : décroissante, donc négative après ${x}.`]]);},
 ()=>{const a=rr(1,4),b=rr(1,4);return C(`Solutions de $(x-${a})(x+${b})<0$ ?`,`]-${b}\\,;\\,${a}[`,[[`]-\\infty\\,;\\,-${b}[\\cup]${a}\\,;\\,+\\infty[`,'Ça, c\'est là où le produit est positif. Entre les deux racines, les facteurs ont des signes contraires.'],[`]-${a}\\,;\\,${b}[`,`Les racines sont ${a} et −${b}.`]],[['Racines',`${a} et −${b}`],['Négatif','entre les racines']]);},
 ()=>{const m=rr(-3,3),M=m+rr(2,6),x1=rr(-4,-1),x2=rr(1,4);return I(`f est croissante sur [${x1} ; ${x2}], f(${x1}) = ${m} et f(${x2}) = ${M}. Maximum de f sur cet intervalle ?`,M,[['Croissante','le maximum est atteint à droite'],['Max',`f(${x2}) = ${M}`]]);},
 ()=>{const a=rr(2,5);return C(`Le minimum de $f(x)=(x-${a})^2+1$ est…`,'1',[[String(a),`${a} est l'endroit où le minimum est atteint, pas sa valeur.`],['0','Un carré vaut au moins 0, donc f(x) vaut au moins 1.']],[['(x − '+a+')²','≥ 0'],['Donc','f(x) ≥ 1, atteint en x = '+a]]);},
 ()=>{const a=rr(1,3),b=rr(1,3);return C(`Signe de $\\dfrac{x-${a}}{x+${b}}$ pour $x=0$ ?`,B('négatif'),[[B('positif'),`En 0 : (0 − ${a}) ÷ (0 + ${b}) = −${a}/${b}, négatif.`]]);},
]);

mk('s2g1','Vecteurs',`<p>Si AB→ = DC→, que peut-on dire de ABCD ?</p>`,
 `<div class="legend">${grid([{seg:[1,1,4,3,'#7c3aed','']},{pt:[1,1,'A']},{pt:[4,3,'B']},{dash:[1,1,4,1]},{dash:[4,1,4,3]},{txt:[2.5,0.5,'+3']},{txt:[4.6,2,'+2']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">AB→ = (4 − 1 ; 3 − 1) = (3 ; 2) : 3 pas à droite, 2 vers le haut</div><div>Un vecteur a une direction, un sens et une longueur. Coordonnées de AB→ : (x_B − x_A ; y_B − y_A).</div><div>Somme : on ajoute les coordonnées (relation de Chasles AB→ + BC→ = AC→).</div><div>u→ et v→ colinéaires ⟺ coordonnées proportionnelles (x y' − x' y = 0). AB→ = DC→ ⟺ ABCD parallélogramme.</div><div>Ex. : A(1 ; 2), B(4 ; 6) → AB→(4 − 1 ; 6 − 2) = (3 ; 4), longueur √(3² + 4²) = 5.</div></div>`,[
 ()=>{const xa=rr(-4,1),ya=rr(-4,1),dx=rr(1,4),dy=rr(-2,4);return C(`Coordonnées de $\\vec{AB}$ ?${grid([{pt:[xa,ya,'A']},{pt:[xa+dx,ya+dy,'B']},{seg:[xa,ya,xa+dx,ya+dy,'#7c3aed','']}])}`,`(${dx}\\,;\\,${dy})`,[[`(${dy}\\,;\\,${dx})`,'On commence par l\'abscisse (déplacement horizontal).'],[`(${-dx}\\,;\\,${-dy})`,'C\'est BA→ : arrivée − départ, B − A.']],[['Horizontal',`${xa+dx} − ${P(xa)} = ${dx}`],['Vertical',`${ya+dy} − ${P(ya)} = ${dy}`]]);},
 ()=>{let a,b,c,d;do{a=rr(-3,4);b=rr(-3,4);c=rr(-3,4);d=rr(-3,4);}while(a*c===a+c&&b*d===b+d);return C(`$\\vec u(${a}\\,;\\,${b})+\\vec v(${c}\\,;\\,${d})$ ?`,`(${a+c}\\,;\\,${b+d})`,[[`(${a*c}\\,;\\,${b*d})`,'On additionne les coordonnées, on ne les multiplie pas.']]);},
 ()=>{const k=rr(2,4),a=rr(-3,3)||1,b=rr(-3,3)||2;return C(`$${k}\\vec u$ avec $\\vec u(${a}\\,;\\,${b})$ ?`,`(${k*a}\\,;\\,${k*b})`,[[`(${k*a}\\,;\\,${b})`,'On multiplie les deux coordonnées.']]);},
 ()=>C('$\\vec{AB}+\\vec{BC}$ = ?','\\vec{AC}',[['\\vec{CA}','Relation de Chasles : on va de A à B puis de B à C, donc de A à C.'],['\\vec{BB}','Le point du milieu « disparaît » : A → C.']]),
 ()=>{const a=rr(1,3),b=rr(1,3),k=rr(2,3),ok=Math.random()<.5;const c=k*a,d=ok?k*b:k*b+1;return YN(`$\\vec u(${a}\\,;\\,${b})$ et $\\vec v(${c}\\,;\\,${d})$ sont-ils colinéaires ?`,ok,`${a} × ${d} − ${b} × ${c} = ${a*d-b*c} = 0 : coordonnées proportionnelles (× ${k}).`,`${a} × ${d} − ${b} × ${c} = ${a*d-b*c} ≠ 0 : pas colinéaires.`,[['Test',`x y' − y x' = ${a*d-b*c}`]]);},
 ()=>C('Si $\\vec{AB}=\\vec{DC}$, alors ABCD est…',B('un parallélogramme'),[[B('un rectangle'),'Rien ne dit que les angles sont droits.'],[B('un trapèze quelconque'),'Mêmes direction, sens et longueur pour AB et DC : c\'est un parallélogramme.']]),
 ()=>{const [a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[4,3,5]]);return I(`Longueur (norme) du vecteur $\\vec u(${a}\\,;\\,${b})$ ?`,c,[['Pythagore',`√(${a}² + ${b}²) = √${c*c}`],['Norme',`${c}`]]);},
 ()=>{const xa=rr(-4,2),ya=rr(-4,2),xb=xa+2*rr(1,3),yb=ya+2*rr(-1,3);return C(`Milieu de [AB] avec A(${xa} ; ${ya}) et B(${xb} ; ${yb}) ?`,`(${(xa+xb)/2}\\,;\\,${(ya+yb)/2})`,[[`(${xa+xb}\\,;\\,${ya+yb})`,'Il faut diviser par 2 : moyenne des coordonnées.'],[`(${(xb-xa)/2}\\,;\\,${(yb-ya)/2})`,'On additionne (moyenne), on ne soustrait pas.']]);},
]);

mk('s2g2','Équations de droites',`<p>Une droite passe par (0 ; 2) et (1 ; 5) : quelle est sa pente ?</p>`,
 `<div class="legend">${grid([{line:[2,1]},{pt:[0,1,'p = 1']},{dash:[0,1,1,1]},{dash:[1,1,1,3]},{txt:[0.5,0.5,'+1']},{txt:[1.6,2,'+2']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">y = 2x + 1 : coupe l'axe vertical en 1 ; un pas à droite → monte de 2 (la pente)</div><div>Droite non verticale : y = mx + p. m = <b>pente</b> (coefficient directeur) = (y_B − y_A)/(x_B − x_A) ; p = <b>ordonnée à l'origine</b>.</div><div>Deux droites sont parallèles ⟺ même pente.</div><div>Droite verticale : x = c.</div><div>Ex. : A(1 ; 2), B(3 ; 6) → pente (6 − 2) ÷ (3 − 1) = 2 ; y = 2x + p passe par A : 2 = 2 + p → p = 0.</div></div>`,[
 ()=>{const m=rr(-3,3)||1,p=rr(-3,3);return I(`Droite $y=${lin(m,p)}$. Pente ?${grid([{line:[m,p]}])}`,m,[['Forme y = mx + p',`m = ${m}`]]);},
 ()=>{const m=rr(-3,3)||2,p=rr(-3,3);return I(`Droite $y=${lin(m,p)}$. Ordonnée à l'origine ?`,p,[['y = mx + p',`p = ${p} (point d'abscisse 0)`]]);},
 ()=>{const m=rr(-3,3)||1,xa=rr(-2,1),dx=rr(1,3),p=rr(-2,2);const ya=m*xa+p,yb=m*(xa+dx)+p;return I(`Pente de la droite passant par A(${xa} ; ${ya}) et B(${xa+dx} ; ${yb}) ?${grid([{pt:[xa,ya,'A']},{pt:[xa+dx,yb,'B']},{line:[m,p]}])}`,m,[['Formule','(y_B − y_A) ÷ (x_B − x_A)'],['Calcul',`(${yb} − ${P(ya)}) ÷ (${xa+dx} − ${P(xa)}) = ${yb-ya} ÷ ${dx} = ${m}`]]);},
 ()=>{const m=rr(-2,3)||1,p=rr(-3,3),x=rr(-2,3);const y=m*x+p,ok=Math.random()<.5;const yy=ok?y:y+1;return YN(`Le point (${x} ; ${yy}) est-il sur la droite $y=${lin(m,p)}$ ?`,ok,`${m} × ${P(x)} ${p<0?'− '+(-p):'+ '+p} = ${y} : oui.`,`${m} × ${P(x)} ${p<0?'− '+(-p):'+ '+p} = ${y}, pas ${yy}.`,[['Remplacer x',`y = ${y}`]]);},
 ()=>{const m=rr(-3,3)||2,p=rr(-3,3),q=p+rr(1,3);return C(`Quelle droite est parallèle à $y=${lin(m,p)}$ ?`,`y=${lin(m,q)}`,[[`y=${lin(-m,p)}`,'Pente opposée : pas parallèle (même pente exigée).'],[`y=${lin(m+1,p)}`,'Pente différente.']]);},
 ()=>{const m=rr(1,3);let p=rr(-2,2);if(p===m)p=-p||-1;return C(`Équation de la droite de pente ${m} passant par (0 ; ${p}) ?`,`y=${lin(m,p)}`,[[`y=${lin(p||1,m)}`,'La pente est devant x, l\'ordonnée à l\'origine seule.']]);},
 ()=>{const c=rr(-3,4);return C(`La droite verticale passant par (${c} ; 2) a pour équation…`,`x=${c}`,[[`y=${c}`,'y = '+c+' est horizontale. Verticale : tous les points ont la même abscisse.'],['y=2','Horizontale.']]);},
 ()=>{const m1=rr(1,3),m2=-rr(1,2),p1=rr(-2,2),x=rr(-2,2),p2=(m1-m2)*x+p1;return I(`Abscisse du point d'intersection de $y=${lin(m1,p1)}$ et $y=${lin(m2,p2)}$ ?`,x,[['Égaler',`${lin(m1,p1)} = ${lin(m2,p2)}`],['Résoudre',`${m1-m2}x = ${p2-p1}, x = ${x}`]]);},
]);

mk('s2g3','Systèmes d\'équations',`<p>Un café et deux croissants coûtent 4 €, un café et un croissant 2,80 € : prix d'un croissant ?</p>`,
 `<div class="legend">${grid([{line:[-1,5]},{line:[1,1],c:'#ea580c'},{pt:[2,3,'(2 ; 3)']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">x + y = 5 et y = x + 1 : la solution est le point où les deux droites se croisent</div><div>Système de deux équations à deux inconnues : on cherche le couple (x ; y) qui vérifie les deux.</div><div><b>Combinaison</b> : soustraire les équations pour éliminer une inconnue. <b>Substitution</b> : exprimer une inconnue et remplacer.</div><div>Ex. : x + y = 10 et x − y = 2 → on additionne : 2x = 12, x = 6, puis y = 10 − 6 = 4.</div></div>`,[
 ()=>{const x=rr(1,9),y=rr(1,9);const k=x-y,ks=k<0?`(${k})`:`${k}`;return I(`$\\begin{cases}x+y=${x+y}\\\\x-y=${x-y}\\end{cases}$ Combien vaut $x$ ?`,x,[['On additionne les deux lignes',`(x + y) + (x − y) = ${x+y} + ${ks}`],['Les y s\'annulent',`x + x + y − y = 2x, donc 2x = ${2*x}`],['Donc',`x = ${2*x} ÷ 2 = ${x}`]],'Additionne les deux équations : y disparaît.');},
 ()=>{const x=rr(1,9),y=rr(1,9);const k=x-y,ks=k<0?`(${k})`:`${k}`;return I(`$\\begin{cases}x+y=${x+y}\\\\x-y=${x-y}\\end{cases}$ Combien vaut $y$ ?`,y,[['On soustrait la 2e ligne de la 1re',`(x + y) − (x − y) = ${x+y} − ${ks}`],['Les x s\'annulent',`x − x + y + y = 2y, donc 2y = ${2*y}`],['Donc',`y = ${2*y} ÷ 2 = ${y}`]]);},
 ()=>{const x=rr(1,6),y=rr(1,6),a=rr(2,3);return I(`$\\begin{cases}y=${a}x\\\\x+y=${x+a*x}\\end{cases}$ Combien vaut $x$ ?`,x,[['On remplace y par '+a+'x dans la 2e ligne',`x + ${a}x = ${x+a*x}`],['Regrouper',`${a+1}x = ${x+a*x}`],['Donc',`x = ${x+a*x} ÷ ${a+1} = ${x}`]]);},
 ()=>{const c=pk([1.2,1.5,2]),k=pk([0.8,1,1.3]);return I(`Un café et deux croissants coûtent ${T(c+2*k)} € ; un café et un croissant ${T(c+k)} €. Prix d'un croissant (€) ?`,k,[['Différence','un croissant de plus'],['Prix',`${T(c+2*k)} − ${T(c+k)} = ${T(k)} €`]]);},
 ()=>{const x=rr(1,5),y=rr(1,5);return C(`Le couple (${x} ; ${y}) est-il solution de $\\begin{cases}x+y=${x+y}\\\\2x-y=${2*x-y}\\end{cases}$ ?`,B('Oui'),[[B('Non'),`${x} + ${y} = ${x+y} et 2 × ${x} − ${y} = ${2*x-y} : les deux sont vérifiées.`]]);},
 ()=>{const x=rr(1,6),y=rr(1,6);return I(`$\\begin{cases}2x+y=${2*x+y}\\\\x+y=${x+y}\\end{cases}$ Combien vaut $x$ ?`,x,[['On soustrait la 2e ligne de la 1re','(2x + y) − (x + y) = x'],['Donc',`x = ${2*x+y} − ${x+y} = ${x}`]]);},
 ()=>C('Les droites $y=2x+1$ et $y=2x+3$ : combien de solutions le système a-t-il ?',B('aucune'),[[B('une'),'Même pente 2 : droites parallèles, elles ne se coupent jamais.'],[B('une infinité'),'Ce n\'est pas la même droite (1 ≠ 3).']]),
 ()=>{const a=rr(6,12),b=rr(2,5);const e=a-b;return I(`Dans une ferme, il y a ${a} animaux (poules et lapins) et ${2*a+2*b} pattes. Combien de lapins ?`,b,[['Si tout le monde avait 2 pattes',`${2*a} pattes`],['Pattes en trop',`${2*b}, soit 2 par lapin`],['Lapins',`${b}`]]);},
]);

mk('s2s1','Statistiques',`<p>Si on ajoute 2 points à toutes les notes, que devient la moyenne ?</p>`,
 `<div class="legend"><div>Moyenne (pondérée par les effectifs), médiane, quartiles, étendue.</div><div>Fréquence = effectif ÷ effectif total.</div><div>Ajouter b à toutes les valeurs ajoute b à la moyenne ; les multiplier par a multiplie la moyenne par a.</div><div>Ex. : notes 8, 10, 10, 12 → moyenne 40 ÷ 4 = 10 ; si on ajoute 2 à chaque note, la moyenne devient 12.</div></div>`,[
 ()=>{const n=pk([20,25,40,50]),k=pk([5,10,4,8].filter(x=>x<n));return I(`${k} élèves sur ${n} viennent à vélo. Fréquence en % ?`,k/n*100,[['Fréquence',`${k} ÷ ${n} = ${T(k/n)}`],['En %',`${T(k/n*100)} %`]]);},
 ()=>{const m=rr(9,13),b=rr(1,3);return I(`La moyenne d'une classe est ${m}. On ajoute ${b} point${b>1?'s':''} à chaque note. Nouvelle moyenne ?`,m+b,[['Ajouter '+b+' à tout','la moyenne augmente de '+b]]);},
 ()=>{const m=rr(6,9),a=2;return I(`Moyenne ${m}. On multiplie toutes les valeurs par ${a}. Nouvelle moyenne ?`,m*a,[['Multiplier tout par '+a,'la moyenne est multipliée par '+a]]);},
 ()=>{const v=[rr(8,10),rr(11,13),rr(14,16)],e=[rr(1,3),rr(2,4),1];const s=v.reduce((a,x,i)=>a+x*e[i],0),n=e.reduce((a,b)=>a+b,0);return Number.isInteger(s/n)?I(`Notes ${v.join(', ')} avec effectifs ${e.join(', ')}. Moyenne ?`,s/n,[['Somme pondérée',`${v.map((x,i)=>x+'×'+e[i]).join(' + ')} = ${s}`],['Effectif total',`${n}`],['Moyenne',`${s} ÷ ${n} = ${s/n}`]]):I('Notes 10, 12, 14 avec effectifs 1, 2, 1. Moyenne ?',12,[['Somme','10 + 24 + 14 = 48'],['Moyenne','48 ÷ 4 = 12']]);},
 ()=>C('Qu\'est-ce qui résiste le mieux à une valeur extrême ?',B('la médiane'),[[B('la moyenne'),'Une seule grosse valeur tire la moyenne ; la médiane reste au milieu.'],[B('l\'étendue'),'L\'étendue dépend directement de la plus grande valeur.']]),
 ()=>{const v=Array.from({length:7},()=>rr(2,18)).sort((a,b)=>a-b);return I(`Série rangée : ${v.join(' ; ')}. Médiane ?`,v[3],[['7 valeurs','la 4e'],['Médiane',`${v[3]}`]]);},
 ()=>{const q1=rr(5,9),q3=q1+rr(3,8);return I(`Q1 = ${q1}, Q3 = ${q3}. Écart interquartile ?`,q3-q1,[['Q3 − Q1',`${q3} − ${q1} = ${q3-q1}`]]);},
 ()=>C('Deux classes ont la même moyenne, mais l\'écart-type de A est plus grand. Cela signifie…',B('que les notes de A sont plus dispersées'),[[B('que A a de meilleures notes'),'Même moyenne : l\'écart-type mesure seulement la dispersion autour de la moyenne.']]),
]);

mk('s2p1','Probabilités',`<p>P(A) = 0,5, P(B) = 0,4, P(A et B) = 0,2 : P(A ou B) ?</p>`,
 `<div class="legend">${W((()=>{let g='';for(let i=1;i<=6;i++){g+=Tx(30+i*36,16,i,'#1e1b4b',13)+Tx(16,30+i*30,i,'#1e1b4b',13);for(let j=1;j<=6;j++)g+=`<rect x="${14+j*36}" y="${16+i*30}" width="32" height="26" rx="5" fill="${i===j?'#7c3aed':'#ede9fe'}"/>`;}return g;})(),290,228)}<div style="text-align:center;font-size:.9em;margin-bottom:8px">Deux dés : 6 × 6 = 36 couples ; en violet les 6 doubles → 6/36 = 1/6</div><div>P(Ā) = 1 − P(A).</div><div>P(A ∪ B) = P(A) + P(B) − P(A ∩ B) (on retire ce qui est compté deux fois).</div><div>Issues équiprobables : P = favorables ÷ possibles.</div><div>Deux dés : on distingue le 1er et le 2e dé → 6 × 6 = 36 couples équiprobables, de (1 ; 1) à (6 ; 6). Ex. : un double = 6 couples → 6/36 = 1/6.</div></div>`,[
 ()=>{let p=rr(1,9);if(p===5)p=3;return C(`P(A) = 0,${p}. P(Ā) ?`,`0{,}${10-p}`,[[`0{,}${p}`,`Ā est le contraire de A : 1 − 0,${p}.`]]);},
 ()=>{const a=rr(3,6),b=rr(2,5),c=rr(1,Math.min(a,b)-1);const dd=v=>v===10?'1':v>10?'1{,}'+(v-10):'0{,}'+v;return C(`P(A) = 0,${a}, P(B) = 0,${b}, P(A ∩ B) = 0,${c}. P(A ∪ B) ?`,dd(a+b-c),[[dd(a+b),`On a compté deux fois A ∩ B : il faut retirer 0,${c}.`]],[['Formule','P(A) + P(B) − P(A ∩ B)'],['Calcul',`0,${a} + 0,${b} − 0,${c} = ${dd(a+b-c).replace('{,}',',')}`]]);},
 ()=>{const n=pk([32,52]);const [w,k]=n===32?pk([['un cœur',8],['un as',4],['une figure (roi, dame, valet)',12]]):pk([['un cœur',13],['un as',4],['une carte rouge',26]]);return C(`On tire une carte dans un jeu de ${n}. Probabilité de tirer ${w} ?`,FS(k,n),[[F(1,k),`Il y a ${k} cartes favorables sur ${n}.`]],[['Favorables',`${k}`],['Possibles',`${n}`]]);},
 ()=>{const [ev,k]=pk([['une somme de 7',6],['une somme de 12',1],['un double',6],['une somme de 2',1]]);const L={'une somme de 7':'(1;6) (2;5) (3;4) (4;3) (5;2) (6;1)','une somme de 12':'(6;6)','un double':'(1;1) (2;2) (3;3) (4;4) (5;5) (6;6)','une somme de 2':'(1;1)'};return C(`On lance deux dés. Probabilité d'obtenir ${ev} ?`,FS(k,36),[[F(k,12),'Il y a 6 × 6 = 36 issues, pas 12.'],[F(1,11),'Les sommes 2 à 12 ne sont pas équiprobables : on compte les 36 couples.']],[['Issues possibles','6 × 6 = 36 couples'],['Favorables',`${L[ev]} → ${k}`],['P',`${k}/36${k>1?' = '+(k/gc(k,36))+'/'+(36/gc(k,36)):''}`]]);},
 ()=>{const a=rr(10,20),b=rr(5,15),c=rr(5,12),d=rr(5,12);const n=a+b+c+d;return I(`Tableau : filles qui font du sport ${a}, filles sans sport ${b}, garçons sport ${c}, garçons sans sport ${d}. Combien d'élèves font du sport ?`,a+c,[['Sport',`${a} + ${c} = ${a+c}`]]);},
 ()=>YN('A et B sont incompatibles. Peut-on avoir P(A ∩ B) > 0 ?',false,'','Incompatibles veut dire qu\'ils ne peuvent pas se produire ensemble : P(A ∩ B) = 0.'),
 ()=>{const a=rr(2,5),b=rr(2,4);return C(`A et B incompatibles, P(A) = 0,${a}, P(B) = 0,${b}. P(A ∪ B) ?`,`0{,}${a+b}`,[[`0{,}${String(a*b).padStart(2,'0')}`,'On ne multiplie pas : incompatibles, on additionne simplement (P(A ∩ B) = 0).']]);},
 ()=>C('On lance une pièce 1 000 fois. La fréquence de « pile » sera…',B('proche de 0,5'),[[B('exactement 0,5'),'La fréquence fluctue ; plus on lance, plus elle se rapproche de 0,5 (loi des grands nombres).'],[B('n\'importe quoi'),'Sur beaucoup de lancers, elle se stabilise près de 0,5.']]),
]);

/* ===================== PREMIÈRE ===================== */
mk('p1a','Le second degré',`<p>x² − 5x + 6 = 0 : peut-on trouver les solutions de tête ?</p>`,
 `<div class="legend">${grid([{f:[x=>x*x-2*x-3,-1.9,3.9]},{pt:[-1,0,'−1']},{pt:[3,0,'3']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">x² − 2x − 3 : Δ = 4 + 12 = 16 > 0 → la courbe coupe l'axe 2 fois, en −1 et 3. Δ = 0 : elle le touche une fois ; Δ < 0 : jamais.</div><div>ax² + bx + c = 0 : Δ = b² − 4ac. Δ > 0 : deux solutions $\\dfrac{-b\\pm\\sqrt\\Delta}{2a}$ ; Δ = 0 : une ; Δ < 0 : aucune.</div><div>Si x₁, x₂ sont les racines : x₁ + x₂ = −b/a et x₁x₂ = c/a. Forme factorisée a(x − x₁)(x − x₂).</div><div>De tête, quand a = 1 : x² − Sx + P = 0 → deux nombres de somme S et de produit P. Ex. : x² − 5x + 6 = 0 → 2 + 3 = 5 et 2 × 3 = 6, donc 2 et 3.</div></div>`,[
 ()=>{const a=rr(1,3),b=rr(-6,6),c=rr(-5,5);return I(`Discriminant de $${a===1?'':a}x^2${b?cx(b):''}${c?sg(c):''}$ ?`,b*b-4*a*c,[['Δ = b² − 4ac',`${P(b)}² − 4 × ${a} × ${P(c)} = ${b*b} − ${4*a*c} = ${b*b-4*a*c}`]]);},
 ()=>{let r1,r2;do{r1=rr(-4,4);r2=rr(-4,4);}while(r1===r2||r1===-r2);const fac=r=>r===0?'x':`(x${sg(-r)})`;return C(`Solutions de $${fac(r1)}${fac(r2)}=0$ ?`,B(r1===r2?String(r1):`${Math.min(r1,r2)} et ${Math.max(r1,r2)}`),[[B(`${-r1} et ${-r2}`),'Attention aux signes : x − a = 0 donne x = a.']]);},
 ()=>{const r1=rr(1,5);let r2=rr(1,6);if(r2===r1)r2=r1+1;const s=r1+r2,p=r1*r2;return C(`Solutions de $x^2-${s}x+${p}=0$ ?`,B(`${Math.min(r1,r2)} et ${Math.max(r1,r2)}`),[[B(`−${r1} et −${r2}`),`Somme ${s}, produit ${p} : les racines sont ${r1} et ${r2}, positives.`],[B('aucune'),`Δ = ${s*s} − ${4*p} = ${s*s-4*p} ≥ 0.`]],[['Astuce','deux nombres de somme '+s+' et de produit '+p],['Racines',`${r1} et ${r2}`]],'Cherche deux nombres de somme '+s+' et de produit '+p+'.');},
 ()=>{const ok=pk([1,0,-1]);const [eq,d]=ok===1?['x^2-2x-3','16']:ok===0?['x^2-4x+4','0']:['x^2+x+1','-3'];return C(`Combien de solutions pour $${eq}=0$ ?`,B(ok===1?'deux':ok===0?'une':'aucune'),['deux','une','aucune'].filter(x=>x!==(ok===1?'deux':ok===0?'une':'aucune')).map(x=>[B(x),`Δ = ${d}. Δ > 0 : deux ; Δ = 0 : une ; Δ < 0 : aucune.`]),[['Δ',d]]);},
 ()=>{const a=rr(1,2),r1=rr(-3,0);let r2=rr(1,4);if(r2===-r1)r2=r2%4+1;return C(`Forme factorisée de $${a===1?'':a}x^2${-a*(r1+r2)?cx(-a*(r1+r2)):''}${sg(a*r1*r2)}$ (racines ${r1} et ${r2}) ?`,`${a===1?'':a}(x${sg(-r1)})(x${sg(-r2)})`.replace(/x\+0|x-0/g,'x'),[[`${a===1?'':a}(x${sg(r1)})(x${sg(r2)})`.replace(/x\+0|x-0/g,'x'),'Racine r → facteur (x − r) : le signe s\'inverse.']]);},
 ()=>{const a=rr(1,3),r1=-rr(1,3),r2=rr(1,4),t=pk([0,0,r2+1,r1-1]),A=a===1?'':a,f1=t-r1,f2=t-r2,v=a*f1*f2,neg=v<0;
   const P=n=>n<0?`(${n})`:`${n}`;
   return C(`$f(x)=${A}x^2+bx+c$ s'annule en $x=${r1}$ et en $x=${r2}$, donc $f(x)=${A}(x+${-r1})(x-${r2})$. Signe de $f(${t})$ ?`,B(neg?'négatif':'positif'),
   [[B(neg?'positif':'négatif'),`${a>1?a+' × ':''}${P(f1)} × ${P(f2)} = ${v}.`]],
   [['Remplacer x par '+t,`${a>1?a+' × ':''}(${t} + ${-r1}) × (${t} − ${r2}) = ${a>1?a+' × ':''}${P(f1)} × ${P(f2)}`],['Signe',`= ${v}, donc ${neg?'négatif':'positif'}`]],
   'Remplace x par '+t+' dans la forme factorisée.');},
 ()=>{const r=rr(1,6);return I(`$x^2-${2*r}x+${r*r}=0$ a une seule solution. Laquelle ?`,r,[['On reconnaît l\'identité','a² − 2ab + b² = (a − b)²'],['Ici a = x et b = '+r,`b² = ${r}² = ${r*r} et 2ab = 2 × x × ${r} = ${2*r}x`],['Donc',`x² − ${2*r}x + ${r*r} = (x − ${r})²`],['Un carré est nul seulement si ce qu\'il y a dedans est nul',`x − ${r} = 0, donc x = ${r}`]]);},
 ()=>{const r1=rr(-3,3),r2=r1+2*rr(1,3);return I(`Une parabole coupe l'axe des x en ${r1} et ${r2}. Abscisse de son sommet ?`,(r1+r2)/2,[['Symétrie','le sommet est au milieu des racines'],['Milieu',`(${r1} + ${r2}) ÷ 2 = ${(r1+r2)/2}`]]);},
]);

mk('p1b','Forme canonique et parabole',`<p>f(x) = (x − 2)² + 3 : quel est le minimum ?</p>`,
 `<div class="legend">${grid([{f:[x=>(x-1)*(x-1)-3,-1.6,3.6]},{dash:[1,-5,1,5]},{pt:[1,-3,'S(1 ; −3)']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">y = (x − 1)² − 3 : sommet S(1 ; −3), point le plus bas ; axe de symétrie x = 1. Piège : (x + 2)² donne α = −2, car x + 2 = 0 pour x = −2.</div><div>Forme canonique : f(x) = a(x − α)² + β. Sommet S(α ; β).</div><div>a > 0 : parabole tournée vers le haut, minimum β ; a < 0 : vers le bas, maximum β.</div><div>α = −b/(2a).</div></div>`,[
 ()=>{const al=rr(1,4)*pk([1,-1]),be=rr(-4,4);return C(`Sommet de la parabole $y=(x${sg(-al)})^2${sg(be)}$ ?`.replace(/x\+0|x-0/g,'x').replace(/\+0\$/,'$'),`(${al}\\,;\\,${be})`,[[`(${-al}\\,;\\,${be})`,'Dans (x − α)², α est la valeur qui annule la parenthèse : attention au signe.']]);},
 ()=>{const al=rr(-3,3),be=rr(-3,5);return I(`Minimum de $f(x)=(x${sg(-al)})^2${sg(be)}$ ?`.replace(/x\+0|x-0/g,'x').replace('(x)^2','x^2'),be,[['Carré ≥ 0',`f(x) ≥ ${be}`],['Atteint','en x = '+al]]);},
 ()=>{const a=pk([-1,-2]),be=rr(1,6);return C(`$f(x)=${a===-1?'-':a}(x-1)^2+${be}$ admet…`,B(`un maximum égal à ${be}`),[[B(`un minimum égal à ${be}`),'a < 0 : la parabole est tournée vers le bas, donc un maximum.']]);},
 ()=>{const a=rr(1,2),al=rr(-3,3);const b=-2*a*al;return I(`Abscisse du sommet de $${a===1?'':a}x^2${sg(b)}x+1$ ?`.replace('+0x',''),al,[['α = −b/(2a)',`${b<0?(-b):'−'+b} ÷ ${2*a} = ${al}`]]);},
 ()=>{const al=rr(1,4);return C(`Développe $(x-${al})^2+1$`,`x^2-${2*al}x+${al*al+1}`,[[`x^2+${al*al+1}`,`Il manque le double produit −${2*al}x.`]]);},
 ()=>{const al=rr(1,4),c=rr(1,5);return C(`Forme canonique de $x^2-${2*al}x+${al*al+c}$ ?`,`(x-${al})^2+${c}`,[[`(x-${2*al})^2+${c}`,`(x − ${2*al})² donnerait −${4*al}x. On prend la moitié de ${2*al}.`],[`(x+${al})^2+${c}`,'Le signe dans la parenthèse est celui de −b.']],[['Moitié de '+2*al,`${al}`],['Compléter',`(x − ${al})² = x² − ${2*al}x + ${al*al}, reste ${c}`]]);},
 ()=>{const al=rr(-3,3);return C(`L'axe de symétrie de $y=2(x${sg(-al)})^2-5$ est…`.replace(/x\+0|x-0/g,'x').replace('(x)^2','x^2'),`x=${al}`,[[`y=${al}`,'L\'axe de symétrie d\'une parabole est vertical : x = α.'],[`x=${-al}`,'Attention au signe.']]);},
 ()=>{const be=rr(1,5);return YN(`$f(x)=(x+1)^2+${be}$ peut-elle s'annuler ?`,false,'',`f(x) ≥ ${be} > 0 : jamais nulle.`,[['Minimum',`${be}`]]);},
]);

mk('p1c','Suites arithmétiques',`<p>3, 7, 11, 15… quel est le 10e terme ?</p>`,
 `<div class="legend">${grid([{dash:[0,-3,4,5,'#7c3aed']},{pt:[0,-3,'u₀']},{pt:[1,-1,'']},{pt:[2,1,'']},{pt:[3,3,'']},{pt:[4,5,'u₄']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">u₀ = −3, raison 2 : on ajoute toujours 2, les points sont alignés</div><div>On ajoute toujours la même raison r : u(n+1) = u(n) + r.</div><div>u(n) = u(0) + n r (ou u(1) + (n − 1) r).</div><div>1 + 2 + … + n = n(n + 1)/2. Somme de termes consécutifs : nombre de termes × (premier + dernier)/2.</div><div>Ex. : u(0) = 5, r = 3 → u(10) = 5 + 10 × 3 = 35.</div></div>`,[
 ()=>{const u=rr(-5,10),r=rr(-4,6)||3;return I(`Suite : ${u} ; ${u+r} ; ${u+2*r} ; … Raison ?`,r,[['Différence',`${u+r} − ${P(u)} = ${r}`]]);},
 ()=>{const u=rr(1,9),r=rr(2,5);return I(`Suite : ${u} ; ${u+r} ; ${u+2*r} ; … Terme suivant ?`,u+3*r,[['+ '+r,`${u+2*r} + ${r} = ${u+3*r}`]]);},
 ()=>{const u=rr(1,9),r=rr(2,5),n=pk([10,20,50,100]);return I(`$u_0=${u}$, raison ${r}. Calcule $u_{${n}}$.`,u+n*r,[['Formule','u(n) = u(0) + n r'],['Calcul',`${u} + ${n} × ${r} = ${u+n*r}`]]);},
 ()=>{const u=rr(1,9),r=rr(2,5),n=pk([10,20]);return C(`$u_1=${u}$, raison ${r}. $u_{${n}}$ ?`,String(u+(n-1)*r),[[String(u+n*r),`On part de u₁ : il y a ${n-1} pas jusqu'à u${n}, pas ${n}.`]],[['Formule','u(n) = u(1) + (n − 1) r'],['Calcul',`${u} + ${n-1} × ${r} = ${u+(n-1)*r}`]]);},
 ()=>{const n=pk([10,20,100]);return I(`$1+2+3+\\dots+${n}$ ?`,n*(n+1)/2,[['Formule','n(n + 1)/2'],['Calcul',`${n} × ${n+1} ÷ 2 = ${n*(n+1)/2}`]]);},
 ()=>{const a=rr(1,5),r=rr(2,4),n=pk([5,10]);const last=a+(n-1)*r;return I(`Somme des ${n} premiers termes : ${a} + ${a+r} + … + ${last} ?`,n*(a+last)/2,[['Nombre de termes',`${n}`],['Somme',`${n} × (${a} + ${last}) ÷ 2 = ${n*(a+last)/2}`]]);},
 ()=>{const r=pk([-3,-2,2,3]);return C(`Une suite arithmétique de raison ${r} est…`,B(r>0?'croissante':'décroissante'),[[B(r>0?'décroissante':'croissante'),`On ajoute ${r} à chaque fois.`]]);},
 ()=>{const u=10*rr(20,40),r=pk([10,20,50]),n=rr(2,5);return I(`Un abonnement coûte ${u} € la 1re année et augmente de ${r} € chaque année. Prix la ${n+1}e année (€) ?`,u+n*r,[['Suite arithmétique',`raison ${r}`],['Calcul',`${u} + ${n} × ${r} = ${u+n*r}`]]);},
]);

mk('p1d','Suites géométriques',`<p>Un placement à +10 % par an : combien après 2 ans pour 100 € ?</p>`,
 `<div class="legend">${grid([{f:[x=>0.5*Math.pow(2,x),-0.5,3.3,'#7c3aed',2]},{pt:[0,0.5,'']},{pt:[1,1,'']},{pt:[2,2,'']},{pt:[3,4,'']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">0,5 ; 1 ; 2 ; 4 : on multiplie toujours par 2, ça s'envole</div><div>On multiplie toujours par la même raison q : u(n+1) = q × u(n).</div><div>u(n) = u(0) × qⁿ.</div><div>Augmenter de t % chaque année : suite géométrique de raison 1 + t/100.</div><div>1 + q + … + qⁿ = (1 − q^{n+1})/(1 − q).</div><div>Ex. : u(0) = 2, q = 3 → 2 ; 6 ; 18 ; 54 ; u(3) = 2 × 3³ = 54.</div></div>`,[
 ()=>{const u=rr(1,5),q=rr(2,3);return I(`Suite : ${u} ; ${u*q} ; ${u*q*q} ; … Raison ?`,q,[['Quotient',`${u*q} ÷ ${u} = ${q}`]]);},
 ()=>{const u=rr(1,4),q=rr(2,3);return I(`Suite : ${u} ; ${u*q} ; ${u*q*q} ; … Terme suivant ?`,u*q**3,[['× '+q,`${u*q*q} × ${q} = ${u*q**3}`]]);},
 ()=>{const u=rr(1,3),q=2,n=rr(4,6);return I(`$u_0=${u}$, raison 2. Calcule $u_{${n}}$.`,u*2**n,[['Formule','u(n) = u(0) × qⁿ'],['Calcul',`${u} × 2^${n} = ${u} × ${2**n} = ${u*2**n}`]]);},
 ()=>{const t=pk([5,10,20]);return C(`Un capital augmente de ${t} % par an. Raison de la suite ?`,N(1+t/100),[[N(t/100),'La raison est le coefficient multiplicateur, pas le taux.'],[String(t),'On multiplie par 1 + t/100.']]);},
 ()=>{const t=pk([10,20]);return I(`100 € placés à ${t} % par an. Montant après 2 ans (€) ?`,100*(1+t/100)**2,[['Après 1 an',`${100+t}`],['Après 2 ans',`${100+t} × ${T(1+t/100)} = ${T(100*(1+t/100)**2)}`]]);},
 ()=>{const q=pk(['0{,}5','0{,}9','2','1{,}1']);const inc=['2','1{,}1'].includes(q);return C(`Suite géométrique de premier terme 10 et de raison ${q.replace('{,}',',')} : elle est…`,B(inc?'croissante':'décroissante'),[[B(inc?'décroissante':'croissante'),`q ${inc?'> 1':'entre 0 et 1'} avec un premier terme positif.`]]);},
 ()=>{const n=rr(3,5);return I(`$1+2+4+\\dots+2^{${n}}$ ?`,2**(n+1)-1,[['Formule','(1 − 2^{n+1}) ÷ (1 − 2) = 2^{n+1} − 1'],['Calcul',`${2**(n+1)} − 1 = ${2**(n+1)-1}`]]);},
 ()=>YN('La suite 2 ; 4 ; 6 ; 8 est-elle géométrique ?',false,'','4/2 = 2 mais 6/4 = 1,5 : le quotient change. Elle est arithmétique (+2).'),
]);

mk('p1e','Le nombre dérivé',`<p>Que représente f'(2) sur la courbe ?</p>`,
 `<div class="legend">${grid([{f:[x=>x*x/2,-3,3]},{line:[1,-0.5],c:'#ea580c'},{pt:[1,0.5,'A']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">La tangente (orange) « frôle » la courbe en A ; sa pente est f'(1) = 1</div><div>f'(a) est la <b>pente de la tangente</b> à la courbe au point d'abscisse a.</div><div>Tangente : y = f'(a)(x − a) + f(a).</div><div>f'(a) = limite de [f(a + h) − f(a)]/h quand h tend vers 0.</div><div>Ex. : f(x) = x², en a = 3 : f'(3) = 2 × 3 = 6, f(3) = 9 → tangente y = 6(x − 3) + 9.</div></div>`,[
 ()=>C('Le nombre dérivé $f\'(a)$ représente…',B('la pente de la tangente en a'),[[B('la valeur de f en a'),'f(a) est l\'ordonnée du point ; f\'(a) est la pente de la tangente.'],[B('l\'aire sous la courbe'),'Ça, c\'est une intégrale.']]),
 ()=>{const m=rr(-3,3)||2,p=rr(-3,3);return I(`La tangente en 1 a pour équation $y=${lin(m,p)}$. Que vaut $f'(1)$ ?${grid([{line:[m,p]}])}`,m,[['Pente de la tangente',`${m}`]]);},
 ()=>{const a=rr(1,3),m=rr(2,3);let fa=rr(-2,4);if(fa===m)fa=-fa||1;return C(`f(${a}) = ${fa}, f'(${a}) = ${m}. Équation de la tangente en ${a} ?`,`y=${m}(x-${a})${fa?sg(fa):''}`,[[`y=${fa}(x-${a})${sg(m)}`,'La pente est f\'(a) ; on ajoute f(a).']],[['Formule',"y = f'(a)(x − a) + f(a)"]]);},
 ()=>YN('Si la tangente en a est horizontale, alors $f\'(a)=0$ ?',true,'Une droite horizontale a une pente nulle : f\'(a) = 0.','',[['Horizontale','pente 0']]),
 ()=>{const a=rr(1,4);return I(`$f(x)=x^2$. Pente de la tangente en ${a} ?`,2*a,[["f'(x) = 2x",`f'(${a}) = ${2*a}`]]);},
 ()=>{const a=rr(1,3);return C(`Pour $f(x)=x^2$, $\\dfrac{f(${a}+h)-f(${a})}{h}$ vaut…`,`${2*a}+h`,[[`${2*a}`,`C'est la limite quand h tend vers 0 ; le taux lui-même vaut ${2*a} + h.`],[`h^2`,`(${a} + h)² − ${a*a} = ${2*a}h + h², puis on divise par h.`]]);},
 ()=>{const m=pk([-2,-1,1,2]);return C(`f'(3) = ${m}. Au voisinage de 3, la courbe…`,B(m>0?'monte':'descend'),[[B(m>0?'descend':'monte'),`Pente ${m} : ${m>0?'positive, ça monte':'négative, ça descend'}.`]]);},
 ()=>{const a=rr(2,4),m=rr(1,3);return I(`Tangente en ${a} : $y=${lin(m,-m*a+1)}$. Combien vaut f(${a}) ?`,1,[['La tangente passe par (a ; f(a))',`y = ${m} × ${a} ${(-m*a+1)<0?'− '+(m*a-1):'+ '+(-m*a+1)} = 1`]]);},
]);

mk('p1f','Calculer des dérivées',`<p>Dérivée de x³ + 5x ?</p>`,
 `<div class="legend"><div>(c)' = 0 ; (x)' = 1 ; (xⁿ)' = n xⁿ⁻¹ ; (1/x)' = −1/x² ; (√x)' = 1/(2√x) ; (eˣ)' = eˣ.</div><div>(u + v)' = u' + v' ; (ku)' = k u' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv')/v².</div><div>Ex. : (3x² + 5x − 2)' = 6x + 5.</div></div>`,[
 ()=>{const n=rr(2,6);return C(`Dérivée de $x^${n}$ ?`,`${n}x^{${n-1}}`.replace('^{1}',''),[[`x^{${n-1}}`,`On descend l'exposant devant : ${n}x^{${n-1}}.`],[`${n}x^{${n}}`,'L\'exposant diminue de 1.']]);},
 ()=>{const a=rr(2,6),b=rr(1,9);return C(`Dérivée de $${a}x^2${cx(b)}$ ?`,`${2*a}x${sg(b)}`,[[`${2*a}x`,`La dérivée de ${b}x est ${b}.`],[`${a}x${sg(b)}`,`(${a}x²)' = ${2*a}x.`]]);},
 ()=>{const c=rr(2,20);return C(`Dérivée de $f(x)=${c}$ ?`,'0',[['1','Une constante a une dérivée nulle : elle ne varie pas.'],[String(c),'La dérivée d\'une constante est 0.']]);},
 ()=>{const a=rr(1,4),b=rr(1,4);return I(`$f(x)=x^3${cx(-a,'x^2')}${cx(b)}$. Calcule $f'(1)$.`,3-2*a+b,[["f'(x)",`3x² − ${2*a}x + ${b}`],["f'(1)",`3 − ${2*a} + ${b} = ${3-2*a+b}`]]);},
 ()=>C("Dérivée de $\\dfrac1x$ ?",'-\\dfrac{1}{x^2}',[['\\dfrac{1}{x^2}','Il y a un signe moins : 1/x est décroissante.'],['\\ln x','C\'est une primitive de 1/x, pas sa dérivée.']]),
 ()=>{const k=rr(2,5);return C(`Dérivée de $${k}e^x$ ?`,`${k}e^x`,[[`${k}xe^{x-1}`,'La formule xⁿ ne s\'applique pas : (eˣ)\' = eˣ.'],['e^x','Le coefficient reste.']]);},
 ()=>C("Dérivée de $x\\,e^x$ ?",'(x+1)e^x',[['e^x','C\'est un produit : (uv)\' = u\'v + uv\' = eˣ + x eˣ.'],['xe^x','On n\'oublie pas u\'v.']],[['u = x, v = eˣ',"u' = 1, v' = eˣ"],['Produit','eˣ + x eˣ = (x + 1)eˣ']]),
 ()=>C("Dérivée de $\\sqrt x$ ?",'\\dfrac{1}{2\\sqrt x}',[['\\dfrac{1}{\\sqrt x}','Il y a un 2 au dénominateur : √x = x^{1/2}, dérivée (1/2)x^{−1/2}.'],['2\\sqrt x','C\'est l\'inverse.']]),
]);

mk('p1g','Variations par la dérivée',`<p>Si f'(x) > 0 sur un intervalle, que fait f ?</p>`,
 `<div class="legend">${grid([{f:[x=>x*x-2*x-2,-1.7,3.7]},{pt:[1,-3,'min']},{txt:[-2.4,2.4,"f' < 0 ↘",'#dc2626',14]},{txt:[3.9,-1.2,"f' > 0 ↗",'#0f766e',14]}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">f' négative : la courbe descend ; f' positive : elle monte ; f' s'annule au minimum</div><div>f' > 0 sur I ⟹ f croissante ; f' < 0 ⟹ décroissante.</div><div>Un extremum en a (à l'intérieur) ⟹ f'(a) = 0, avec changement de signe de f'.</div><div>Ex. : f(x) = x² − 4x → f'(x) = 2x − 4, nul en 2, négatif avant, positif après → minimum en 2 : f(2) = −4.</div></div>`,[
 ()=>C("Si $f'(x)<0$ sur [1 ; 4], alors f est…",B('décroissante sur [1 ; 4]'),[[B('négative sur [1 ; 4]'),'Le signe de f\' donne le sens de variation de f, pas le signe de f.']]),
 ()=>{const a=rr(1,4);return I(`$f(x)=x^2-${2*a}x$. Pour quelle valeur de $x$ a-t-on $f'(x)=0$ ?`,a,[["f'(x)",`2x − ${2*a}`],['= 0',`x = ${a}`]]);},
 ()=>{const a=rr(1,3);return C(`$f'(x)=x-${a}$. f est croissante sur…`,`[${a}\\,;\\,+\\infty[`,[[`]-\\infty\\,;\\,${a}]`,`Là, f'(x) < 0 : f décroît.`]]);},
 ()=>{const a=rr(1,3);return C(`f' s'annule en ${a} en passant de − à +. En ${a}, f admet…`,B('un minimum'),[[B('un maximum'),'f décroît puis croît : c\'est un creux, un minimum.']]);},
 ()=>YN("f'(a) = 0 implique-t-il toujours un extremum en a ?",false,'',"Contre-exemple : f(x) = x³, f'(0) = 0 mais f est croissante (pas de changement de signe de f').",[['Il faut','que f\' change de signe']]),
 ()=>{const a=rr(1,3);return I(`$f(x)=-x^2+${2*a}x$. Abscisse du maximum ?`,a,[["f'(x)",`−2x + ${2*a}`],['= 0',`x = ${a}`]]);},
 ()=>C("$f(x)=x^3+x$ est…",B('croissante sur ℝ'),[[B('décroissante sur ]−∞ ; 0]'),"f'(x) = 3x² + 1 > 0 partout."]],[["f'(x)",'3x² + 1, toujours positif']]),
 ()=>{const a=rr(1,3),fa=rr(-4,4);return I(`f croissante sur ]−∞ ; ${a}], décroissante sur [${a} ; +∞[, f(${a}) = ${fa}. Maximum de f ?`,fa,[['Croît puis décroît',`maximum en ${a}`],['Valeur',`${fa}`]]);},
]);

mk('p1h','La fonction exponentielle',`<p>e³ × e⁴ = e⁷ ou e¹² ?</p>`,
 `<div class="legend">${grid([{f:[x=>Math.exp(x),-5,1.65]},{pt:[0,1,'(0 ; 1)']}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">eˣ : toujours positive, vaut 1 en 0, croît de plus en plus vite</div><div>e⁰ = 1, eˣ > 0 pour tout x, (eˣ)' = eˣ, strictement croissante.</div><div>e^{a+b} = eᵃeᵇ ; e^{a−b} = eᵃ/eᵇ ; (eᵃ)ⁿ = e^{na} ; e^{−a} = 1/eᵃ.</div><div>eᵃ = eᵇ ⟺ a = b ; eᵃ < eᵇ ⟺ a < b.</div><div>Ex. : e³ × e² = e⁵ ; e^(2x) = e⁶ ⟺ 2x = 6 ⟺ x = 3.</div></div>`,[
 ()=>{const a=rr(1,6),b=rr(1,6);return C(`$e^{${a}}\\times e^{${b}}$ ?`,`e^{${a+b}}`,[[`e^{${a*b}}`,'On ajoute les exposants.'],[`e^{${a}}+e^{${b}}`,'Un produit n\'est pas une somme.']]);},
 ()=>{const b=rr(1,3);let a=rr(4,9);if(a===2*b||a/b===a-b)a++;return C(`$\\dfrac{e^{${a}}}{e^{${b}}}$ ?`,`e^{${a-b}}`,[[`e^{${T(a/b).replace(',','{,}')}}`,'On soustrait les exposants.']]);},
 ()=>C('$e^0$ ?','1',[['0','e⁰ = 1, comme tout nombre non nul à la puissance 0.'],['e','e¹ = e, mais e⁰ = 1.']]),
 ()=>{const a=rr(2,7);return I(`Résous $e^{x}=e^{${a}}$`,a,[['Exponentielle injective','x = '+a]]);},
 ()=>{const a=rr(1,5),b=rr(1,9);return I(`Résous $e^{2x-${a}}=e^{${b}}$`,(a+b)/2,[['Égaler les exposants',`2x − ${a} = ${b}`],['x',`${T((a+b)/2)}`]]);},
 ()=>YN('$e^x$ peut-il être négatif ?',false,'','eˣ > 0 pour tout réel x.'),
 ()=>{const a=rr(1,5);return C(`$e^{-${a}}$ est égal à…`,`\\dfrac{1}{e^{${a}}}`,[[`-e^{${a}}`,'L\'exposant négatif donne l\'inverse, pas l\'opposé.']]);},
 ()=>{const a=rr(1,4);return C(`Résous $e^x<e^{${a}}$`,`x<${a}`,[[`x>${a}`,'La fonction exponentielle est croissante : elle conserve l\'ordre.']]);},
]);

mk('p1i','Trigonométrie et cercle trigonométrique',`<p>Combien vaut cos(π/3) ?</p>`,
 `<div class="legend">${unitCircle(60)}<div style="text-align:center;font-size:.9em;margin-bottom:8px">Angle de 60° : cos = abscisse du point (1/2), sin = ordonnée (√3/2)</div><div>Cercle de rayon 1 : un point M d'angle x a pour coordonnées (cos x ; sin x).</div><div>π rad = 180°. cos(π/3) = sin(π/6) = 1/2 ; cos(π/4) = sin(π/4) = √2/2 ; cos(π/6) = sin(π/3) = √3/2.</div><div>cos² x + sin² x = 1.</div></div>`,[
 ()=>{const [d,r]=pk([[180,'\\pi'],[90,'\\dfrac{\\pi}{2}'],[60,'\\dfrac{\\pi}{3}'],[45,'\\dfrac{\\pi}{4}'],[30,'\\dfrac{\\pi}{6}'],[360,'2\\pi']]);return C(`${d}° en radians ?`,r,[[d===180?'\\dfrac{\\pi}{2}':'\\pi',`π rad = 180°, donc ${d}° = ${d}/180 × π.`]]);},
 ()=>{const [x,v]=pk([['\\dfrac{\\pi}{3}','\\dfrac12'],['0','1'],['\\dfrac{\\pi}{2}','0'],['\\pi','-1']]);return C(`$\\cos(${x})$ ?${unitCircle({'\\dfrac{\\pi}{3}':60,'0':0,'\\dfrac{\\pi}{2}':90,'\\pi':180}[x])}`,v,[['\\dfrac{\\sqrt3}{2}','√3/2 est cos(π/6), pas cos(π/3).'],[v==='0'?'1':'0','cos est l\'abscisse du point sur le cercle.']]);},
 ()=>{const [x,v]=pk([['\\dfrac{\\pi}{6}','\\dfrac12'],['\\dfrac{\\pi}{2}','1'],['\\dfrac{\\pi}{4}','\\dfrac{\\sqrt2}{2}'],['\\pi','0']]);return C(`$\\sin(${x})$ ?${unitCircle({'\\dfrac{\\pi}{6}':30,'\\dfrac{\\pi}{2}':90,'\\dfrac{\\pi}{4}':45,'\\pi':180}[x])}`,v,[[v==='1'?'0':'1','sin est l\'ordonnée du point sur le cercle.'],['\\dfrac{\\sqrt3}{2}','À ne pas confondre : sin(π/3) = √3/2.']]);},
 ()=>C('$\\cos^2x+\\sin^2x$ = ?','1',[['0','C\'est Pythagore dans le cercle de rayon 1 : la somme vaut 1.'],['2','Le rayon vaut 1 : cos² + sin² = 1² = 1.']]),
 ()=>C('$\\cos(-x)$ = ?','\\cos x',[['-\\cos x','Le cosinus est pair : le point symétrique par rapport à l\'axe des abscisses a la même abscisse.']]),
 ()=>C('$\\sin(-x)$ = ?','-\\sin x',[['\\sin x','Le sinus est impair : l\'ordonnée change de signe.']]),
 ()=>{const k=rr(1,3);return C(`$\\cos(x+2\\pi)$ = ?`,'\\cos x',[['\\cos x+2\\pi','Un tour complet (2π) ramène au même point.']]);},
 ()=>{const s=pk([['\\dfrac{\\pi}{6}','\\dfrac{5\\pi}{6}']]);return C('Solutions de $\\sin x=\\dfrac12$ sur [0 ; π] ?',B('π/6 et 5π/6'),[[B('π/6 seulement'),'Deux points du cercle ont une ordonnée 1/2 : π/6 et π − π/6.'],[B('π/3 et 2π/3'),'Ce sont les solutions de sin x = √3/2.']]);},
]);

mk('p1j','Le produit scalaire',`<p>u→(2 ; 3) et v→(3 ; −2) sont-ils orthogonaux ?</p>`,
 `<div class="legend">${grid([{seg:[0,0,4,2,'#7c3aed','']},{seg:[0,0,-2,4,'#ea580c','']},{ra:[4,2,-2,4]},{txt:[3,2.9,'u→(4 ; 2)','#7c3aed',14]},{txt:[-3,4.6,'v→(−2 ; 4)','#ea580c',14]}])}<div style="text-align:center;font-size:.9em;margin-bottom:8px">u→(4 ; 2), v→(−2 ; 4) : 4 × (−2) + 2 × 4 = −8 + 8 = 0 → angle droit</div><div>Produit scalaire de u→(x ; y) et v→(x' ; y') : on multiplie les abscisses, on multiplie les ordonnées, on additionne : x × x' + y × y'.</div><div>Résultat 0 ⟺ les deux vecteurs forment un angle droit (on dit « orthogonaux »).</div><div>Autre écriture : ‖u‖ × ‖v‖ × cos(angle). Et u→·u→ = ‖u‖², la longueur au carré.</div></div>`,[
 ()=>{const a=rr(-3,4),b=rr(-3,4),c=rr(-3,4),d=rr(-3,4);return I(`$\\vec u(${a}\\,;\\,${b})\\cdot\\vec v(${c}\\,;\\,${d})$ ?`,a*c+b*d,[["xx' + yy'",`${a} × ${P(c)} + ${b} × ${P(d)} = ${a*c+b*d}`]]);},
 ()=>{const a=rr(1,4),b=rr(1,4),k=pk([1,-1]),ok=Math.random()<.5;const c=ok?k*b:k*b+1,d=-k*a;return YN(`$\\vec u(${a}\\,;\\,${b})$ et $\\vec v(${c}\\,;\\,${d})$ sont-ils orthogonaux ?`,a*c+b*d===0,`${a} × ${P(c)} + ${b} × ${P(d)} = ${a*c+b*d} ≠ 0.`,`${a} × ${P(c)} + ${b} × ${P(d)} = 0 : orthogonaux.`,[['Produit scalaire',`${a*c+b*d}`]]);},
 ()=>{const [a,b,c]=pk([[3,4,5],[6,8,10]]);return I(`$\\vec u(${a}\\,;\\,${b})$. Calcule $\\vec u\\cdot\\vec u$.`,c*c,[["x² + y²",`${a*a} + ${b*b} = ${c*c} = ‖u‖²`]]);},
 ()=>{const u=rr(2,5),v=rr(2,5);return I(`‖u‖ = ${u}, ‖v‖ = ${v}, angle 60°. $\\vec u\\cdot\\vec v$ ?`,u*v/2,[['Formule','‖u‖ ‖v‖ cos θ'],['cos 60° = 1/2',`${u} × ${v} × 1/2 = ${T(u*v/2)}`]]);},
 ()=>{const u=rr(2,5),v=rr(2,5);return C(`‖u‖ = ${u}, ‖v‖ = ${v}, angle 90°. $\\vec u\\cdot\\vec v$ ?`,'0',[[String(u*v),'cos 90° = 0 : le produit scalaire est nul.']]);},
 ()=>{const u=rr(2,5),v=rr(2,5);return C(`Vecteurs de même sens et même direction, ‖u‖ = ${u}, ‖v‖ = ${v}. $\\vec u\\cdot\\vec v$ ?`,String(u*v),[['0','cos 0 = 1 : produit des normes.'],[String(-u*v),'Sens contraires donneraient −'+u*v+'.']]);},
 ()=>{const a=rr(1,4);return I(`$\\vec u(${a}\\,;\\,2)$, $\\vec v(2\\,;\\,y)$. Quelle valeur de y les rend orthogonaux ?`,-a,[['Condition',`${a} × 2 + 2y = 0`],['y',`${-a}`]]);},
 ()=>C('Si $\\vec u\\cdot\\vec v<0$, l\'angle entre eux est…',B('obtus'),[[B('aigu'),'cos θ < 0 : l\'angle est entre 90° et 180°.']]),
]);

mk('p1k','Probabilités conditionnelles',`<p>Dans un arbre, comment calcule-t-on P(A ∩ B) ?</p>`,
 `<div class="legend">${tree('0,4','0,5','0,2')}<div style="text-align:center;font-size:.9em;margin-bottom:8px">Suivre un chemin = multiplier : P(A ∩ B) = 0,4 × 0,5 = 0,2. Les branches d'un même nœud font 1.</div><div>P_A(B) = P(A ∩ B)/P(A) : probabilité de B sachant A.</div><div>Arbre : on <b>multiplie</b> le long d'un chemin ; on <b>additionne</b> les chemins qui mènent au même événement (probabilités totales).</div><div>Les branches issues d'un même nœud font 1.</div><div>Ex. : P(A) = 0,4, P_A(B) = 0,5 → P(A ∩ B) = 0,4 × 0,5 = 0,2.</div></div>`,[
 ()=>{const a=rr(2,8),b=rr(2,8);const pa=a/10,pb=b/10;return I(`P(A) = ${T(pa)}, $P_A(B)$ = ${T(pb)}. Calcule P(A ∩ B).${tree(T(pa),T(pb),'0,3')}`,pa*pb,[['Chemin A puis B','on multiplie'],['Calcul',`${T(pa)} × ${T(pb)} = ${T(pa*pb)}`]]);},
 ()=>{const a=rr(2,8);return I(`P(A) = ${T(a/10)}. Probabilité de la branche Ā ?${tree(T(a/10),'0,5','0,4','nA')}`,1-a/10,[['Branches d\'un même nœud','total 1'],['P(Ā)',`1 − ${T(a/10)} = ${T(1-a/10)}`]]);},
 ()=>{const a=pk([2,4,5,6]),b=pk([5,6,8]),c=pk([1,2,3]);const pa=a/10,r=pa*b/10+(1-pa)*c/10;return I(`P(A) = ${T(pa)}, $P_A(B)$ = ${T(b/10)}, $P_{\\bar A}(B)$ = ${T(c/10)}. Calcule P(B).${tree(T(pa),T(b/10),T(c/10))}`,Math.round(r*1000)/1000,[['Deux chemins vers B',`${T(pa)} × ${T(b/10)} + ${T(1-pa)} × ${T(c/10)}`],['P(B)',`${T(pa*b/10)} + ${T(Math.round((1-pa)*c/10*1000)/1000)} = ${T(Math.round(r*1000)/1000)}`]]);},
 ()=>{const ab=pk([0.1,0.2,0.3]),a=pk([0.4,0.5]);return I(`P(A ∩ B) = ${T(ab)}, P(A) = ${T(a)}. Calcule $P_A(B)$.`,ab/a,[['Formule','P(A ∩ B) ÷ P(A)'],['Calcul',`${T(ab)} ÷ ${T(a)} = ${T(ab/a)}`]]);},
 ()=>C('$P_A(B)$ se lit…',B('probabilité de B sachant A'),[[B('probabilité de A et B'),'Ça, c\'est P(A ∩ B).'],[B('probabilité de A sachant B'),'C\'est l\'inverse : P_B(A).']]),
 ()=>YN('A et B indépendants : a-t-on $P(A\\cap B)=P(A)\\times P(B)$ ?',true,'C\'est la définition de l\'indépendance.',''),
 ()=>{const [n,f,g]=pk([[100,40,10],[200,50,20],[150,60,30],[80,20,5]]);return I(`Sur ${n} personnes, ${f} portent des lunettes, dont ${g} sont blondes. Probabilité qu'une personne à lunettes soit blonde (nombre décimal) ?`,g/f,[['On se restreint aux lunettes',`${g} sur ${f}`],['P',`${g} ÷ ${f} = ${T(g/f)}`]]);},
 ()=>{const p=pk([0.9,0.8]),q=pk([0.95,0.9]);return I(`Un test détecte une maladie avec probabilité ${T(p)} ; la maladie touche 1 personne sur 10. Probabilité d'être malade ET détecté ?`,0.1*p,[['Chemin',`0,1 × ${T(p)}`],['Calcul',`${T(0.1*p)}`]]);},
]);

mk('p1l','Variables aléatoires',`<p>Un jeu : gain 10 € avec probabilité 0,1, sinon −2 €. Est-il favorable ?</p>`,
 `<div class="legend"><div>Une variable aléatoire X associe un nombre à chaque issue. Loi : valeurs et probabilités (total 1).</div><div>Espérance E(X) = Σ xᵢ pᵢ : la moyenne à long terme.</div><div>Jeu équitable : E(X) = 0.</div><div>Ex. : gagner 10 € avec p = 0,2, sinon 0 → E(X) = 10 × 0,2 + 0 × 0,8 = 2 € par partie en moyenne.</div></div>`,[
 ()=>{const g=pk([10,20]),p=pk([0.1,0.2]),l=pk([1,2]);const e=g*p-l*(1-p);return I(`Gain ${g} € avec probabilité ${T(p)}, sinon perte de ${l} €. Espérance (€) ?`,Math.round(e*100)/100,[['E(X)',`${g} × ${T(p)} + (−${l}) × ${T(1-p)}`],['Calcul',`${T(g*p)} − ${T(l*(1-p))} = ${T(Math.round(e*100)/100)}`]]);},
 ()=>{const a=rr(1,4),b=rr(1,4);return I(`P(X = 1) = 0,${a}, P(X = 2) = 0,${b}, P(X = 3) = ?`,Math.round((1-a/10-b/10)*10)/10,[['Total 1',`1 − 0,${a} − 0,${b} = ${T(1-a/10-b/10)}`]]);},
 ()=>I('Loi : X = 0 (p = 0,5), X = 2 (p = 0,5). Espérance ?',1,[['E','0 × 0,5 + 2 × 0,5 = 1']]),
 ()=>C('Un jeu est équitable si…',B('E(X) = 0'),[[B('P(gagner) = 0,5'),'On peut gagner une fois sur deux et perdre plus qu\'on ne gagne : c\'est l\'espérance qui compte.']]),
 ()=>{const e=rr(-3,3);return C(`E(X) = ${e} €. Sur un grand nombre de parties, en moyenne on…`,B(e>0?'gagne':e<0?'perd':'ne gagne ni ne perd'),[[B(e>0?'perd':'gagne'),'L\'espérance est le gain moyen par partie à long terme.']]);},
 ()=>{const m=rr(2,5),k=rr(2,3);return I(`E(X) = ${m}. Que vaut E(${k}X + 1) ?`,k*m+1,[['Linéarité',`${k} × ${m} + 1 = ${k*m+1}`]]);},
 ()=>I('On lance un dé ; X = nombre obtenu. Espérance ?',3.5,[['Somme','1 + 2 + … + 6 = 21'],['÷ 6','3,5']]),
 ()=>{const n=pk([10,20]),p=0.5;return I(`On lance ${n} fois une pièce ; X = nombre de « pile ». Espérance ?`,n*p,[['Loi binomiale','E = n p'],['Calcul',`${n} × 0,5 = ${n/2}`]]);},
]);

/* ----- chapitres ----- */
const G1=window.G0||'🌱 Les fondations';
const G=(key,label,icon,c,ids)=>chapter({key,label,icon,group:'🏫 Le lycée',c,notions:ids.map(id=>Object.assign(NOTS[id],{drill:[seqDrill(id)]}))});
G('l2n','Nombres et calculs (2de)','🔢',['#38bdf8','#0284c7','#0c4a6e'],['s2n1','s2n2','s2n3','s2n4','s2c1','s2c2']);
G('l2f','Fonctions (2de)','📈',['#0ea5e9','#0369a1','#0c4a6e'],['s2f1','s2f2']);
G('l2g','Géométrie repérée (2de)','📐',['#06b6d4','#0e7490','#164e63'],['s2g1','s2g2','s2g3']);
G('l2s','Statistiques et probabilités (2de)','🎲',['#22d3ee','#0891b2','#164e63'],['s2s1','s2p1']);
G('l1a','Algèbre (1re)','🧮',['#fb923c','#ea580c','#7c2d12'],['p1a','p1b','p1c','p1d']);
G('l1b','Analyse (1re)','📈',['#f97316','#c2410c','#7c2d12'],['p1e','p1f','p1g','p1h']);
G('l1c','Géométrie et probabilités (1re)','📐',['#fdba74','#ea580c','#7c2d12'],['p1i','p1j','p1k','p1l']);
window.VAR=Object.assign(window.VAR||{},V4);
})();
