/* =====================================================================
   LEÇONS À MANIPULER (à la Brilliant) : on bouge d'abord, on lit la règle ensuite.
   Chaque leçon : une situation → une idée par étape, chacune avec un curseur et un défi
   → la carte « À retenir » → 3 questions dont la correction reprend les nombres tirés.
   Accès : bouton « 🎛️ Leçons à manipuler » de l'accueil (openLecons()).
   ===================================================================== */
(function(){
const TXT=v=>String(+(+v).toFixed(3)).replace('.',',').replace('-','−');        // texte : 0,5 ; −2
const TEX=v=>String(+(+v).toFixed(3)).replace('.','{,}');                        // LaTeX : 0{,}5 ; -2
/* ax² + bx + c en LaTeX, sans « 1x », « + −3 » ni « + 0 » */
function poly(a,b,c){
  let s=a===1?'x^2':a===-1?'-x^2':TEX(a)+'x^2';
  if(b)s+=(b>0?'+':'-')+(Math.abs(b)===1?'':TEX(Math.abs(b)))+'x';
  if(c)s+=(c>0?'+':'-')+TEX(Math.abs(c));
  return s;
}
const par=v=>v<0?'('+TXT(v)+')':TXT(v);   // nombre négatif entre parenthèses dans un calcul écrit

/* ---------- le dessin : repère, parabole, sommet, racines, point sur l'axe vertical ---------- */
function parabFig(a,b,c,o={}){
  const W=320,H=o.h||250,x0=-5,x1=5,y0=o.y0??-6,y1=o.y1??6,p=16;
  const X=x=>p+(x-x0)/(x1-x0)*(W-2*p),Y=y=>H-p-(y-y0)/(y1-y0)*(H-2*p);
  let s='';
  for(let x=x0;x<=x1;x++)s+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#eeecf5"/>`;
  for(let y=Math.ceil(y0);y<=y1;y++)s+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#eeecf5"/>`;
  s+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="${INK}" stroke-width="2"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" stroke="${INK}" stroke-width="2"/>`;
  let lab='';const H0='paint-order="stroke" stroke="#fff" stroke-width="3"';
  for(let x=x0+1;x<x1;x++)if(x)lab+=`<text x="${X(x)}" y="${Y(0)+13}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="middle" ${H0}>${TXT(x)}</text>`;
  for(let y=Math.ceil(y0)+1;y<y1;y++)if(y)lab+=`<text x="${X(0)-5}" y="${Y(y)+3.5}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="end" ${H0}>${TXT(y)}</text>`;
  const curve=(A,B,C,col,w,dash)=>{let d='',pen=false;for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=A*x*x+B*x+C;if(y<y0-.3||y>y1+.3){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}
    return d?`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?'stroke-dasharray="7 6"':''}/>`:'';};
  if(o.ghost)s+=curve(...o.ghost,'#a8a3c2',4,true);
  if(o.vline!=null)s+=`<line x1="${X(o.vline)}" y1="${Y(y0)}" x2="${X(o.vline)}" y2="${Y(y1)}" stroke="#f97316" stroke-width="3" stroke-dasharray="7 6"/>`;
  const al=a?-b/(2*a):null,be=a?a*al*al+b*al+c:null,D=b*b-4*a*c;
  if(a&&o.axe&&al>=x0&&al<=x1)s+=`<line x1="${X(al)}" y1="${Y(y0)}" x2="${X(al)}" y2="${Y(y1)}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 4" opacity=".7"/>`;
  s+=curve(a,b,c,o.col||'#7c3aed',4.5)+lab;
  (o.targets||[]).forEach(([x,y])=>s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="none" stroke="#e11d48" stroke-width="3"/>`);
  if(o.cpt&&c>=y0&&c<=y1)s+=`<circle cx="${X(0)}" cy="${Y(c)}" r="6.5" fill="#f97316" stroke="#fff" stroke-width="2"/>`;
  if(a&&o.roots&&D>=0){const r=Math.sqrt(D);[(-b-r)/(2*a),(-b+r)/(2*a)].forEach(x=>{if(x>=x0&&x<=x1)s+=`<circle cx="${X(x)}" cy="${Y(0)}" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>`;});}
  if(a&&o.S&&al>=x0&&al<=x1&&be>=y0&&be<=y1){
    s+=`<circle cx="${X(al)}" cy="${Y(be)}" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2.5"/>`;
    const up=a>0,ty=up?Y(be)+20:Y(be)-11,tx=Math.max(40,Math.min(W-40,X(al)));
    s+=`<text x="${tx}" y="${Math.max(12,Math.min(H-4,ty))}" font-size="13" font-weight="900" fill="#7c3aed" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${o.S===true?'S':o.S}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.parabFig=parabFig;

/* ---------- une question de la leçon (correction pas à pas avec les nombres tirés) ---------- */
function item(q,good,bad,steps,hints,img,input,tip){
  const it=Q(q,good,bad,'','',img);it.hint=null;it.hints=hints;it.steps=steps;it.fullExp=true;it.tip=tip;
  if(input){it.type='input';it.ans=input.ans;}
  return it;
}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=L=>L[Math.floor(Math.random()*L.length)];

/* Q1 : lire le sens (signe de a) et c sur le dessin */
function qSensC(){
  let a,b,c,al,be;
  do{a=pk([1,-1])*pk([.5,1]);al=pk([-2,-1,1,2]);c=pk([-3,-2,2,3]);b=-2*a*al;be=c-a*al*al;}while(Math.abs(be)>4.5||Math.abs(be)<1);
  const s=a>0,E=(sg,cc)=>`$a${sg?'>':'<'}0$ et $c=${cc}$`;
  const it=item(r`Voici la courbe de $y=ax^2+bx+c$. Que peut-on dire de $a$ et de $c$ ?`,E(s,c),[E(!s,c),E(s,-c),E(!s,-c)],
    [['Le sens de la parabole',s?'Elle est ouverte vers le haut, en ∪ : donc a est positif, a > 0.':'Elle est ouverte vers le bas, en ∩ : donc a est négatif, a < 0.'],
     ['Le nombre c',`En x = 0, il reste y = c. La courbe coupe l'axe vertical à la hauteur ${TXT(c)} : donc c = ${TXT(c)}.`],
     ['Sur le dessin',parabFig(a,b,c,{cpt:true,h:200})]],
    ['Regarde d\'abord si la courbe est en ∪ (a > 0) ou en ∩ (a < 0).','c est la hauteur où la courbe coupe l\'axe vertical.'],parabFig(a,b,c,{h:220}),null,
    'Courbe en ∪ : a > 0 ; en ∩ : a < 0. En x = 0, y = c : la courbe coupe l\'axe vertical à la hauteur c.');
  it.bubbles=false;return it;
}
/* Q2 : abscisse du sommet, α = −b ÷ (2a) */
function qSommet(){
  const a=pk([1,1,-1,2]),al=pk([-3,-2,-1,1,2,3]),b=-2*a*al,c=rnd(-4,4),be=a*al*al+b*al+c;
  return item(r`Quelle est l'abscisse du sommet de la parabole $y=${poly(a,b,c)}$ ?`,String(al),[String(-al),String(b),String(2*al)],
    [['La règle','le sommet est en x = −b ÷ (2a)'],['On lit a et b',`a = ${TXT(a)} et b = ${TXT(b)}`],
     ['On calcule',`−${par(b)} ÷ (2 × ${par(a)}) = ${TXT(-b)} ÷ ${par(2*a)} = ${TXT(al)}`],
     ['Sur le dessin',parabFig(a,b,c,{S:`S(${TXT(al)} ; ${TXT(be)})`,axe:true,h:200,y0:Math.min(-6,be-1),y1:Math.max(6,be+1)})]],
    ['Le sommet est à l\'endroit où la courbe fait demi-tour.','Formule : x = −b ÷ (2a). Attention aux signes.'],null,{ans:al},
    'Le sommet de y = ax² + bx + c est en x = −b ÷ (2a). Exemple : y = x² − 6x + 1, sommet en x = 6 ÷ 2 = 3.');
}
/* Q3 : combien de fois la courbe coupe l'axe horizontal (Δ) */
function qDelta(){
  const kind=pk([2,1,0]),a=pk([1,-1]),al=pk([-2,-1,1,2]),be=kind===1?0:(kind===2?-a:a)*rnd(1,3),b=-2*a*al,c=a*al*al+be,D=b*b-4*a*c;
  const L={2:'<b>2 fois</b>',1:'<b>1 fois</b>',0:'<b>jamais</b>'};
  const it=item(r`Combien de fois la parabole $y=${poly(a,b,c)}$ coupe-t-elle l'axe horizontal ?`,L[kind],[0,1,2].filter(k=>k!==kind).map(k=>L[k]),
    [['On calcule Δ = b² − 4ac',`Δ = ${par(b)}² − 4 × ${par(a)} × ${par(c)} = ${TXT(b*b)} − ${par(4*a*c)} = ${TXT(D)}`],
     ['Le signe de Δ',D>0?'Δ > 0 : la courbe coupe l\'axe en 2 points.':D===0?'Δ = 0 : la courbe touche l\'axe en 1 seul point, son sommet.':'Δ < 0 : la courbe ne coupe jamais l\'axe.'],
     ['Sur le dessin',(kind===1?'Le sommet est posé sur l\'axe.':`La courbe est ouverte vers le ${a>0?'haut':'bas'} et son sommet est ${be>0?'au-dessus':'en dessous'} de l'axe : ${kind===2?'elle le traverse deux fois':'elle ne l\'atteint jamais'}.`)+parabFig(a,b,c,{S:true,roots:true,h:200})]],
    ['Calcule Δ = b² − 4ac, puis regarde son signe.','Δ > 0 : 2 fois ; Δ = 0 : 1 fois ; Δ < 0 : jamais.'],null,null,
    'Δ = b² − 4ac. Δ > 0 : la parabole coupe l\'axe 2 fois ; Δ = 0 : 1 fois (elle le touche) ; Δ < 0 : jamais.');
  it.order=[2,1,0].map(k=>it.a.indexOf(L[k]));return it;
}

/* ---------- la leçon « parabole » ---------- */
const LECONS=[
{id:'parab',icon:'🏀',title:'La parabole',lv:'1re · second degré',color:'#7c3aed',
 sum:'Trois curseurs a, b, c : regarde le sommet, l\'ouverture et les racines bouger.',
 build:()=>[
  {kind:'hook',fig:parabFig(-.5,1,3,{h:200,y0:-2,y1:6}),html:`<p>Un ballon lancé monte, ralentit, puis redescend. Sa trajectoire est une <b>parabole</b>.</p><p>Toute parabole s'écrit <b>y = ax² + bx + c</b>. Trois nombres, trois réglages. À quoi sert chacun ? 🎛️</p>`},
  {kind:'play',text:'Étape 1 sur 4 · le réglage $c$. Ici $a=1$ et $b=0$, donc $y=x^2+c$.',mount:mSlider({
    sliders:[{id:'c',label:'c',min:-4,max:4,val:-3,col:'#f97316'}],
    draw:v=>parabFig(1,0,v.c,{cpt:true,targets:[[0,2]]}),
    read:v=>`$y=${poly(1,0,v.c)}$ · la courbe coupe l'axe vertical en <b style="color:#ea580c">${TXT(v.c)}</b>`,
    task:'🎯 Fais passer la courbe par le cercle rouge, en (0 ; 2).',goal:v=>v.c===2,got:'Pile dans le cercle !',
    win:r`<b>c</b> fait monter ou descendre toute la courbe, sans la déformer. En $x=0$ il ne reste que $c$ : c'est la hauteur où la courbe <b>coupe l'axe vertical</b>.`})},
  {kind:'play',text:'Étape 2 sur 4 · le réglage $a$. Ici $b=0$ et $c=1$, donc $y=ax^2+1$.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-3,max:3,step:.5,val:1,col:'#7c3aed'}],
    draw:v=>parabFig(v.a,0,1,{ghost:[-2,0,1]}),
    read:v=>v.a===0?`$a=0$ : plus de $x^2$, ce n'est plus une parabole mais une <b>droite</b> !`:`$y=${poly(v.a,0,1)}$ · ouverte vers le <b>${v.a>0?'haut (∪)':'bas (∩)'}</b>`,
    task:'🎯 Pose ta courbe violette sur le modèle en pointillés gris.',goal:v=>v.a===-2,got:'Superposées !',
    help:'Le modèle est tourné vers le bas : il faut un a négatif. Et il est plus étroit que pour a = −1.',helpAt:8,
    win:r`$a>0$ : la parabole s'ouvre vers le <b>haut</b> (∪). $a<0$ : elle se <b>retourne</b> (∩). Plus $a$ est loin de 0, plus elle est <b>étroite</b>.`})},
  {kind:'play',text:'Étape 3 sur 4 · le réglage $b$. Ici $a=1$ et $c=0$, donc $y=x^2+bx$.',mount:mSlider({
    sliders:[{id:'b',label:'b',min:-6,max:6,val:2,col:'#0284c7'}],
    draw:v=>{const al=-v.b/2;return parabFig(1,v.b,0,{S:`S(${TXT(al)} ; ${TXT(-al*al)})`,vline:2,y0:-9.5,y1:4});},
    read:v=>`$y=${poly(1,v.b,0)}$ · sommet en $x=${TEX(-v.b/2)}$`,
    task:'🎯 Amène le sommet S sur la ligne orange, en x = 2.',goal:v=>v.b===-4,got:'Le sommet est sur la ligne !',
    help:'Pour aller vers la droite, b doit être négatif.',helpAt:8,
    win:r`<b>b</b> fait glisser le sommet sur le côté. Son abscisse : $x=\dfrac{-b}{2a}=\dfrac{4}{2}=2$ ✅`})},
  {kind:'play',text:'Étape 4 sur 4 · les trois réglages ensemble.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-2,max:2,step:.5,val:1,col:'#7c3aed'},{id:'b',label:'b',min:-6,max:6,val:0,col:'#0284c7'},{id:'c',label:'c',min:-6,max:6,val:-1,col:'#f97316'}],
    draw:v=>parabFig(v.a,v.b,v.c,{S:true,roots:true,targets:[[1,0],[3,0]],h:205,y0:-5,y1:5}),
    read:v=>{if(!v.a)return `$a=0$ : ce n'est plus une parabole.`;const D=v.b*v.b-4*v.a*v.c;return `$y=${poly(v.a,v.b,v.c)}$ · $\\Delta=${TEX(D)}$ <b style="color:#16a34a;white-space:nowrap">→ ${D>0?'2 racines':D===0?'1 racine':'aucune racine'}</b>`;},
    task:'🎯 Fais couper l\'axe horizontal dans les deux cercles rouges.',
    goal:v=>v.a!==0&&v.a+v.b+v.c===0&&9*v.a+3*v.b+v.c===0,got:'Les deux racines sont en place !',
    help:'Le sommet doit être au milieu des cercles, en x = 2 : avec a = 1, il faut b = −4. Puis monte ou descends avec c.',helpAt:12,
    win:v=>`Les points verts sont les <b>racines</b> : les $x$ pour lesquels $${poly(v.a,v.b,v.c)}=0$. Le sommet est toujours <b>au milieu</b> des deux. Le nombre $\\Delta=b^2-4ac$ dit combien il y en a : $\\Delta>0$ deux, $\\Delta=0$ une, $\\Delta<0$ aucune.`})},
  {kind:'rule',id:'lec-parab',noAlbum:true,num:'🎛️',title:'y = ax² + bx + c',fig:parabFig(1,-2,-3,{S:true,roots:true,cpt:true,axe:true,h:210}),
   html:r`<div class="legend"><div><b>a</b> : le sens. $a>0$ ∪, $a<0$ ∩ ; loin de 0 = étroite.</div><div><b>c</b> : la courbe coupe l'axe vertical en $c$ (point orange).</div><div><b>Sommet</b> (violet) en $x=\dfrac{-b}{2a}$, sur l'axe de symétrie.</div><div><b>Racines</b> (vertes) : là où $y=0$. $\Delta=b^2-4ac$ : $\Delta>0$ deux, $\Delta=0$ une, $\Delta<0$ aucune.</div></div><p class="muted" style="margin-top:8px">Sur le dessin : $y=x^2-2x-3$, sommet $(1\,;-4)$, racines $-1$ et $3$, $c=-3$.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qSensC()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qSommet()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qDelta()},
 ]},
];
window.LECONS=LECONS;
window.lecItems={qSensC,qSommet,qDelta};

/* =================== TRIGONOMÉTRIE : le cercle à faire tourner =================== */
const gcd=(a,b)=>b?gcd(b,a%b):a;
function radT(d){if(!d)return '0';const g=gcd(d,180),n=d/g,m=180/g;return (n===1?'':n)+'\\pi'+(m===1?'':'/'+m);}          // LaTeX court : 5\pi/6
function radF(d){if(!d)return '0';const g=gcd(d,180),n=d/g,m=180/g;return m===1?(n===1?'\\pi':n+'\\pi'):'\\dfrac{'+(n===1?'':n)+'\\pi}{'+m+'}';}
const REF={0:['0','1'],30:['\\dfrac{1}{2}','\\dfrac{\\sqrt3}{2}'],45:['\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt2}{2}'],60:['\\dfrac{\\sqrt3}{2}','\\dfrac{1}{2}'],90:['1','0']};
/* valeur exacte (LaTeX) de sin (k=0) ou cos (k=1) pour un angle remarquable de 0 à 360°, sinon null */
function exact(d,k){d=((d%360)+360)%360;let ref,ss=1,sc=1;
  if(d<=90)ref=d;else if(d<=180){ref=180-d;sc=-1;}else if(d<=270){ref=d-180;ss=-1;sc=-1;}else{ref=360-d;ss=-1;}
  if(!(ref in REF))return null;const v=REF[ref][k],sg=k?sc:ss;return v==='0'?'0':(sg<0?'-':'')+v;}
const dec=v=>TXT(Math.round(v*100)/100);
function trigFig(deg,o={}){
  const R=88,cx=150,cy=112,X=v=>cx+R*v,Y=v=>cy-R*v;let ex='';
  if(o.h!=null)ex+=`<line x1="${X(-1.15)}" y1="${Y(o.h)}" x2="${X(1.15)}" y2="${Y(o.h)}" stroke="#f97316" stroke-width="3" stroke-dasharray="7 6"/>`;
  if(o.w!=null)ex+=`<line x1="${X(o.w)}" y1="${Y(-1.15)}" x2="${X(o.w)}" y2="${Y(1.15)}" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 6"/>`;
  if(o.diag)ex+=`<line x1="${X(-1.05)}" y1="${Y(-1.05)}" x2="${X(1.05)}" y2="${Y(1.05)}" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 6"/>`;
  if(o.ghost!=null){const t=o.ghost*Math.PI/180;ex+=`<line x1="${cx}" y1="${cy}" x2="${X(Math.cos(t))}" y2="${Y(Math.sin(t))}" stroke="#a8a3c2" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="${X(Math.cos(t))}" cy="${Y(Math.sin(t))}" r="7" fill="#a8a3c2"/>`;}
  if(o.target!=null){const t=o.target*Math.PI/180;ex+=`<circle cx="${X(Math.cos(t))}" cy="${Y(Math.sin(t))}" r="13" fill="none" stroke="#e11d48" stroke-width="3"/>`;}
  const svg=circleFig(deg,{vals:o.vals});return svg.replace('</svg>',ex+'</svg>');}
window.trigFig=trigFig;
function trigRead(d){const T=x=>x.replace(/\\dfrac/g,'\\tfrac'),sv=exact(d,0),cv=exact(d,1),t=d*Math.PI/180;
  return `<div style="font-size:.78em;line-height:1.6">${d}° = $${radT(d)}$<br><b style="color:#2563eb">cos</b> ${cv!=null?'$='+T(cv)+'$':'≈ '+dec(Math.cos(t))} &nbsp;·&nbsp; <b style="color:#f97316">sin</b> ${sv!=null?'$='+T(sv)+'$':'≈ '+dec(Math.sin(t))}</div>`;}
const degShow=(id,v)=>v+'°';

/* Q1 : valeur de sin ou cos d'un angle de référence */
function qTrig(){const d=pk([30,45,60]),k=pk([0,1]),f=k?'cos':'sin',g=exact(d,k),all=['\\dfrac{1}{2}','\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt3}{2}','1'];
  const h=k?'la largeur (le trait bleu)':'la hauteur (le trait orange)';
  return item(`Combien vaut $\\${f}\\left(${radF(d)}\\right)$ ?`,`$${g}$`,all.filter(x=>x!==g).map(x=>`$${x}$`),
    [['Sur le cercle',`$${radF(d)}$ = ${d}°. Le ${f} est ${h} du point.`],
     ['La suite à retenir',`Pour le sinus, de 0° à 90° : $\\dfrac{\\sqrt0}{2},\\dfrac{\\sqrt1}{2},\\dfrac{\\sqrt2}{2},\\dfrac{\\sqrt3}{2},\\dfrac{\\sqrt4}{2}$ pour 0°, 30°, 45°, 60°, 90°. Le cosinus, c'est la même suite à l'envers.`],
     ['Conclusion',`$\\${f}\\left(${radF(d)}\\right)=${g}$ ≈ ${dec(k?Math.cos(d*Math.PI/180):Math.sin(d*Math.PI/180))}`],
     ['Sur le dessin',trigFig(d)]],
    ['Le sinus est la hauteur du point, le cosinus sa largeur.','Retiens √0/2, √1/2, √2/2, √3/2, √4/2 pour 0°, 30°, 45°, 60°, 90°.'],trigFig(d,{vals:false}),null,
    'sin : √0/2, √1/2, √2/2, √3/2, √4/2 pour 0°, 30°, 45°, 60°, 90° ; cos : la même suite à l\'envers.');}
/* Q2 : radians → degrés */
function qRad(){const d=pk([30,45,60,120,135,150,210,240,270,300]),g=gcd(d,180),n=d/g,m=180/g;
  const bad=[...new Set([d+30,d-30>0?d-30:d+60,180-d>0&&180-d!==d?180-d:d+90,n*m,d+45,d+90])].filter(x=>x!==d&&x>0).slice(0,3);
  return item(`À combien de degrés correspond l'angle $${radF(d)}$ ?`,d+'°',bad.map(x=>x+'°'),
    [['La correspondance','π radians = 180° (un demi-tour).'],['On remplace π par 180°',`$${radF(d)}$ = ${n} × 180° ÷ ${m}`],['On calcule',`${n} × 180 = ${n*180}, et ${n*180} ÷ ${m} = ${d}°`],['Sur le dessin',trigFig(d)]],
    ['π, c\'est un demi-tour : 180°.','Remplace π par 180, puis calcule.'],null,{ans:d},'π rad = 180°. Pour convertir, on remplace π par 180° : π/3 = 180° ÷ 3 = 60°.');}
/* Q3 : angle symétrique (π − x, π + x, −x) */
function qSym(){const ref=pk([30,45,60]),kind=pk(['pi-','pi+','-']),d=kind==='pi-'?180-ref:kind==='pi+'?180+ref:360-ref,k=pk([0,1]),f=k?'cos':'sin',g=exact(d,k),r0=exact(ref,k);
  const opp=g.startsWith('-')?g.slice(1):'-'+g,others=['\\dfrac{1}{2}','\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt3}{2}'].filter(x=>x!==r0);
  const nm={'pi-':`π − ${radT(ref).replace('\\pi','π')}`,'pi+':`π + ${radT(ref).replace('\\pi','π')}`,'-':`−${radT(ref).replace('\\pi','π')}`}[kind];
  const why={'pi-':'Symétrique par rapport à l\'axe vertical : même hauteur (sin identique), largeur opposée (cos change de signe).','pi+':'Symétrique par rapport au centre : la hauteur et la largeur changent toutes les deux de signe.','-':'Symétrique par rapport à l\'axe horizontal : même largeur (cos identique), hauteur opposée (sin change de signe).'}[kind];
  const qa=kind==='-'?'-'+radF(ref):radF(d);
  return item(`Combien vaut $\\${f}\\left(${qa}\\right)$ ?`,`$${g}$`,[`$${opp}$`,...others.slice(0,2).map(x=>`$${(g.startsWith('-')?'-':'')+x}$`)],
    [['On repère l\'angle',`C'est ${nm}, l'angle associé à $${radF(ref)}$ (${ref}°).`],['La symétrie',why],
     ['On part de la valeur connue',`$\\${f}\\left(${radF(ref)}\\right)=${r0}$`],['Conclusion',`$${g}$`],['Sur le dessin',trigFig(d,{ghost:ref})]],
    ['Repère l\'angle de référence (π/6, π/4 ou π/3) qui lui est associé.','Regarde par quelle symétrie on passe de l\'un à l\'autre : la hauteur et la largeur gardent-elles leur signe ?'],trigFig(d,{vals:false}),null,
    'π − x : même sin, cos opposé. π + x : sin et cos opposés. −x : même cos, sin opposé.');}

LECONS.push({id:'trig',icon:'🎡',title:'Le cercle trigonométrique',lv:'1re · trigonométrie',color:'#db2777',
 sum:'Fais tourner le point sur le cercle : son cosinus et son sinus changent sous tes yeux.',
 build:()=>[
  {kind:'hook',fig:trigFig(60),html:`<p>Imagine une grande roue de rayon 1, centrée au milieu du repère. Ta nacelle part tout à droite, puis tourne d'un certain angle.</p><p>Sa <b style="color:#2563eb">largeur</b> par rapport au centre (le trait bleu) s'appelle le <b>cosinus</b> de l'angle. Sa <b style="color:#f97316">hauteur</b> (le trait orange) s'appelle le <b>sinus</b>.</p><p>Fais tourner la roue pour trouver toi-même les valeurs à connaître.</p>`},
  {kind:'play',text:'Étape 1 sur 4 · la hauteur, c\'est le sinus.',mount:mSlider({
    sliders:[{id:'d',label:'angle',min:0,max:90,step:15,val:0,col:'#db2777'}],show:degShow,
    draw:v=>trigFig(v.d,{h:.5}),read:v=>trigRead(v.d),
    task:'🎯 Fais monter le point jusqu\'à la ligne orange, à la hauteur 0,5.',goal:v=>v.d===30,got:'Pile sur la ligne !',
    win:`À 30° (soit $\\dfrac{\\pi}{6}$), la hauteur vaut exactement la moitié du rayon : $\\sin\\left(\\dfrac{\\pi}{6}\\right)=\\dfrac{1}{2}$. Sa largeur vaut alors $\\cos\\left(\\dfrac{\\pi}{6}\\right)=\\dfrac{\\sqrt3}{2}\\approx0{,}87$.`})},
  {kind:'play',text:'Étape 2 sur 4 · quand la largeur égale la hauteur.',mount:mSlider({
    sliders:[{id:'d',label:'angle',min:0,max:90,step:15,val:15,col:'#db2777'}],show:degShow,
    draw:v=>trigFig(v.d,{diag:true}),read:v=>trigRead(v.d),
    task:'🎯 Place le point sur la diagonale verte : là, le trait bleu et le trait orange ont la même longueur.',goal:v=>v.d===45,got:'Sur la diagonale !',
    win:`À 45° ($\\dfrac{\\pi}{4}$), largeur = hauteur = $h$. Pythagore dans le triangle rose : $h^2+h^2=1$, donc $h^2=\\dfrac12$ et $h=\\dfrac{\\sqrt2}{2}\\approx0{,}71$. C'est la moitié de la diagonale d'un carré de côté 1.`})},
  {kind:'play',text:'Étape 3 sur 4 · la largeur, c\'est le cosinus.',mount:mSlider({
    sliders:[{id:'d',label:'angle',min:0,max:90,step:15,val:0,col:'#db2777'}],show:degShow,
    draw:v=>trigFig(v.d,{w:.5}),read:v=>trigRead(v.d),
    task:'🎯 Fais tourner le point jusqu\'à ce que sa largeur vaille 0,5 (la ligne bleue).',goal:v=>v.d===60,got:'Sur la ligne bleue !',
    win:`À 60° ($\\dfrac{\\pi}{3}$), c'est le miroir de 30° : $\\cos\\left(\\dfrac{\\pi}{3}\\right)=\\dfrac12$ et $\\sin\\left(\\dfrac{\\pi}{3}\\right)=\\dfrac{\\sqrt3}{2}$. Les valeurs de 30° et de 60° s'échangent.`})},
  {kind:'play',text:'Étape 4 sur 4 · tout le tour, et les symétries.',mount:mSlider({
    sliders:[{id:'d',label:'angle',min:0,max:360,step:15,val:30,col:'#db2777'}],show:degShow,
    draw:v=>trigFig(v.d,{ghost:30,target:150}),read:v=>trigRead(v.d),
    task:'🎯 Le point gris est à 30°. Amène ton point dans le cercle rouge : son reflet de l\'autre côté de l\'axe vertical.',goal:v=>v.d===150,got:'Reflet trouvé !',
    help:'Le reflet est à gauche, à la même hauteur. Il faut dépasser 90°.',helpAt:8,
    win:`150° = $\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}$. Même hauteur : $\\sin\\left(\\dfrac{5\\pi}{6}\\right)=\\dfrac12$. Largeur opposée : $\\cos\\left(\\dfrac{5\\pi}{6}\\right)=-\\dfrac{\\sqrt3}{2}$. Règle : $\\sin(\\pi-x)=\\sin x$ et $\\cos(\\pi-x)=-\\cos x$.`})},
  {kind:'rule',id:'lec-trig',noAlbum:true,num:'🎡',title:'Le cercle trigonométrique',fig:trigFig(45),
   html:`<div class="legend"><div><b style="color:#2563eb">cos</b> = la largeur du point, <b style="color:#f97316">sin</b> = sa hauteur. Toujours entre −1 et 1, et $\\cos^2x+\\sin^2x=1$.</div><div>De 0° à 90°, le sinus suit $\\dfrac{\\sqrt0}{2},\\dfrac{\\sqrt1}{2},\\dfrac{\\sqrt2}{2},\\dfrac{\\sqrt3}{2},\\dfrac{\\sqrt4}{2}$ (0°, 30°, 45°, 60°, 90°) ; le cosinus suit la même suite à l'envers.</div><div>π rad = 180° : $\\dfrac{\\pi}{6}$ = 30°, $\\dfrac{\\pi}{4}$ = 45°, $\\dfrac{\\pi}{3}$ = 60°, $\\dfrac{\\pi}{2}$ = 90°.</div><div>Symétries : $\\pi-x$ garde le sinus, $-x$ garde le cosinus, $\\pi+x$ change les deux signes.</div></div>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qTrig()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qRad()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qSym()},
 ]});
window.lecItems.qTrig=qTrig;window.lecItems.qRad=qRad;window.lecItems.qSym=qSym;

window.startLecon=function(id){
  const L=LECONS.find(x=>x.id===id);if(!L)return;
  try{$('sheetw').classList.remove('open');}catch(e){}
  openSession({mode:'lecon',title:'🎛️ '+L.title,icon:L.icon,color:L.color,queue:L.build(),retry:false,
    onEnd:()=>endScreen({bonus:15,perfect:true,emoji:'🎛️',title:'Leçon terminée !',
      after:()=>{st.lecons=st.lecons||{};st.lecons[L.id]=1;},
      extra:`<p>Tu peux la refaire quand tu veux : les questions changent à chaque fois.</p>`,btn:'Retour à l\'accueil'})});
};
window.openLecons=function(){
  const done=(typeof st!=='undefined'&&st.lecons)||{};
  sheet(`<div class="rcard"><div class="rc-t">🎛️ Leçons à manipuler</div><div style="color:#64748b;font-size:.92em;margin-bottom:10px">On bouge des curseurs, on observe, puis on retient la règle. Environ 5 minutes, 3 questions à la fin.</div>${LECONS.map(L=>`<button class="lecbtn" onclick="startLecon('${L.id}')"><span>${L.icon}</span><div><b>${L.title}${done[L.id]?' ✅':''}</b><small>${L.lv}</small><em>${L.sum}</em></div></button>`).join('')}<p class="muted" style="text-align:center;margin:10px 0 0">D'autres leçons arrivent : dérivée et tangente, loi des grands nombres, aire sous la courbe…</p></div>`);
};
const css=document.createElement('style');css.textContent=`.lecbtn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:0;border-radius:16px;padding:12px 14px;margin:6px 0;background:#f5f3ff;cursor:pointer}
.lecbtn>span{font-size:30px}.lecbtn b{display:block;font-size:1.05em;color:#4c1d95}.lecbtn small{display:block;font-weight:800;color:#7c3aed;font-size:.8em}.lecbtn em{display:block;font-style:normal;color:#475569;font-size:.88em;margin-top:2px}`;
document.head.appendChild(css);
})();
