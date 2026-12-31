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
  const curve=(A,B,C,col,w,dash)=>{let d='',pen=false;for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=A*x*x+B*x+C;if(!isFinite(y)||y<y0-.3||y>y1+.3){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}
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

/* =================== DÉRIVÉE ET TANGENTE : le point qu'on fait glisser =================== */
/* dessin : courbe f, droites [pente, x du point, y du point, couleur, pointillés], points, cercles cibles, marche « 1 pas → monte de m » */
function tanFig(f,o={}){
  const W=320,H=o.h||250,p=16,x0=o.x0??-3,x1=o.x1??3,y0=o.y0??-3,y1=o.y1??6;
  const X=x=>p+(x-x0)/(x1-x0)*(W-2*p),Y=y=>H-p-(y-y0)/(y1-y0)*(H-2*p),ys=(y1-y0)>10.5?2:1;
  let s='';const H0='paint-order="stroke" stroke="#fff" stroke-width="3"';
  for(let x=Math.ceil(x0);x<=x1;x++)s+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#eeecf5"/>`;
  for(let y=Math.ceil(y0);y<=y1;y++)s+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#eeecf5"/>`;
  let lab='';
  if(y0<=0&&y1>=0){s+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="${INK}" stroke-width="2"/>`;
    for(let x=Math.ceil(x0)+1;x<x1;x++)if(x)lab+=`<text x="${X(x)}" y="${Y(0)+13}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="middle" ${H0}>${TXT(x)}</text>`;}
  if(x0<=0&&x1>=0){s+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" stroke="${INK}" stroke-width="2"/>`;
    for(let y=Math.ceil(y0/ys)*ys;y<y1;y+=ys)if(y&&y>y0)lab+=`<text x="${X(0)-5}" y="${Y(y)+3.5}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="end" ${H0}>${TXT(y)}</text>`;}
  let d='',pen=false;for(let i=0;i<=300;i++){const x=x0+(x1-x0)*i/300,y=f(x);if(!isFinite(y)||y<y0-.3||y>y1+.3){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}
  if(d)s+=`<path d="${d}" fill="none" stroke="${o.col||'#0891b2'}" stroke-width="4.5" stroke-linecap="round"/>`;
  (o.lines||[]).forEach(([m,px,py,col,dash])=>{let xl=x0,xr=x1;if(m){const xa=px+(y0-py)/m,xb=px+(y1-py)/m;xl=Math.max(xl,Math.min(xa,xb));xr=Math.min(xr,Math.max(xa,xb));}
    if(xl<xr)s+=`<line x1="${X(xl)}" y1="${Y(py+m*(xl-px))}" x2="${X(xr)}" y2="${Y(py+m*(xr-px))}" stroke="${col}" stroke-width="${dash?4:3.5}" stroke-linecap="round" ${dash?'stroke-dasharray="7 6"':''}/>`;});
  if(o.step){const [px,py,m]=o.step,c='#e11d48';
    s+=`<line x1="${X(px)}" y1="${Y(py)}" x2="${X(px+1)}" y2="${Y(py)}" stroke="${c}" stroke-width="3"/><line x1="${X(px+1)}" y1="${Y(py)}" x2="${X(px+1)}" y2="${Y(py+m)}" stroke="${c}" stroke-width="3"/>`;
    lab+=`<text x="${X(px+.5)}" y="${Y(py)+(m>0?15:-7)}" font-size="12" font-weight="900" fill="${c}" text-anchor="middle" ${H0}>1</text>`;
    if(m)lab+=`<text x="${X(px+1)+6}" y="${Y(py+m/2)+4}" font-size="12" font-weight="900" fill="${c}" ${H0}>${m>0?'+':''}${TXT(m)}</text>`;}
  s+=lab;
  (o.targets||[]).forEach(([x,y])=>s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="none" stroke="#e11d48" stroke-width="3"/>`);
  (o.pts||[]).forEach(([x,y,col,l,dx=-12,dy=-10])=>{if(x<x0||x>x1||y<y0||y>y1)return;s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${col}" stroke="#fff" stroke-width="2.5"/>`;
    if(l)s+=`<text x="${Math.max(12,Math.min(W-12,X(x)+dx))}" y="${Math.max(12,Math.min(H-4,Y(y)+dy))}" font-size="13" font-weight="900" fill="${col}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${l}</text>`;});
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.tanFig=tanFig;
const sq=x=>x*x,cub=x=>x*x*x-3*x;
/* mx + p en LaTeX (dérivée d'un polynôme du second degré) */
function lin(m,q){let s=m===0?'':m===1?'x':m===-1?'-x':TEX(m)+'x';if(q)s+=(s?(q>0?'+':'-')+TEX(Math.abs(q)):TEX(q));return s||'0';}
const sens=m=>m>0?'monte':m<0?'descend':'est à plat';

/* Q1 : lire la pente de la tangente sur le dessin */
function qLire(){
  const a=pk([-2,-1,1,2]),c=a*a===4?pk([-2,-1,0]):pk([-1,0,1,2]),fa=a*a+c,m=2*a,f=x=>x*x+c;
  const fig=st=>tanFig(f,{lines:[[m,a,fa,'#e11d48']],pts:[[a,fa,'#7c3aed','A']],step:st?[a,fa,m]:null,x0:-4,x1:4,y0:-4,y1:7,h:230});
  return item(`Voici la courbe de $f(x)=${poly(1,0,c)}$ et sa tangente au point A, en rouge. Combien vaut $f'(${a})$, la pente de cette tangente ?`,String(m),[String(-m),String(fa),String(a)],
    [['On part de A',`A est le point d'abscisse ${TXT(a)}, à la hauteur ${TXT(fa)}.`],
     ['Un pas vers la droite',`En x = ${TXT(a+1)}, la droite rouge est à la hauteur ${TXT(fa+m)} : pour 1 pas vers la droite, elle ${m>0?'monte':'descend'} de ${Math.abs(m)}.`],
     ['Conclusion',`La pente de la tangente est ${TXT(m)}, donc $f'(${a})=${m}$.`],
     ['Vérification par le calcul',`$f'(x)=2x$, donc $f'(${a})=2\\times${a<0?'('+a+')':a}=${m}$ ✅`],
     ['Sur le dessin',fig(true)]],
    ['Pars de A et avance d\'un carreau vers la droite.','De combien la droite rouge monte-t-elle (ou descend-elle) pendant ce pas ?'],fig(false),{ans:m},
    'f\'(a) est la pente de la tangente en a : pour 1 pas vers la droite, la tangente monte de f\'(a) (ou descend si f\'(a) < 0).');
}
/* Q2 : calculer f'(x0) pour un polynôme du second degré */
function qCalc(){
  const a=pk([1,2,3,-1]),b=pk([-5,-4,-3,-2,2,3,4,5]),c=rnd(-5,5),x0=pk([-2,-1,1,2,3]),m=2*a*x0+b,fx=a*x0*x0+b*x0+c;
  const t1=a===1?'(x^2)\'=2x':a===-1?'(-x^2)\'=-2x':`(${TEX(a)}x^2)'=${TEX(2*a)}x`,t2=`(${TEX(b)}x)'=${TEX(b)}`;
  return item(`Soit $f(x)=${poly(a,b,c)}$. Combien vaut $f'(${x0})$ ?`,String(m),[String(fx),String(2*a*x0),String(a*x0+b)],
    [['On dérive terme à terme',`$${t1}$, $\\;${t2}$${c?`, et la constante ${TXT(c)} disparaît`:''}.`],
     ['La dérivée',`$f'(x)=${lin(2*a,b)}$`],
     ['On remplace x par '+TXT(x0),`${TXT(2*a)} × ${par(x0)} ${b>0?'+':'−'} ${Math.abs(b)} = ${TXT(2*a*x0)} ${b>0?'+':'−'} ${Math.abs(b)} = ${TXT(m)}`],
     ['Ce que ça veut dire',`En x = ${TXT(x0)}, la tangente a une pente de ${TXT(m)} : la courbe ${sens(m)}.`+tanFig(x=>a*x*x+b*x+c,{lines:[[m,x0,fx,'#e11d48']],pts:[[x0,fx,'#7c3aed','']],x0:x0-3,x1:x0+3,y0:fx-6,y1:fx+6,h:200})]],
    ['Dérive chaque morceau : (ax²)\' = 2ax, (bx)\' = b, et une constante donne 0.','Ensuite, remplace x par '+TXT(x0)+'.'],null,{ans:m},
    '(ax² + bx + c)\' = 2ax + b. On dérive d\'abord, puis on remplace x par la valeur demandée.');
}
/* Q3 : le signe de f'(x0) dit si la courbe monte ou descend */
function qSens(){
  const kind=pk(['+','-','0']);let b,x0;
  do{b=rnd(-4,4);x0=rnd(-2,2);}while(kind==='+'?2*x0+b<=0:kind==='-'?2*x0+b>=0:2*x0+b!==0);
  const c=rnd(-2,2),m=2*x0+b,fx=x0*x0+b*x0+c,L={'+':'<span>Elle <b>monte</b></span>','-':'<span>Elle <b>descend</b></span>','0':'<span>Sa tangente est <b>horizontale</b></span>'};
  const it=item(`Soit $f(x)=${poly(1,b,c)}$. Au point d'abscisse ${TXT(x0)}, que fait la courbe ?`,L[kind],['+','-','0'].filter(k=>k!==kind).map(k=>L[k]),
    [['La dérivée',`$f'(x)=${lin(2,b)}$`],
     ['On remplace x par '+TXT(x0),`$f'(${x0})=2\\times${x0<0?'('+x0+')':x0}${b?(b>0?'+':'-')+Math.abs(b):''}=${m}$`],
     ['Le signe',m>0?`${TXT(m)} > 0 : la tangente monte, donc la courbe monte.`:m<0?`${TXT(m)} < 0 : la tangente descend, donc la courbe descend.`:`f'(${TXT(x0)}) = 0 : la tangente est horizontale. Ici, c'est le creux de la parabole.`],
     ['Sur le dessin',tanFig(x=>x*x+b*x+c,{lines:[[m,x0,fx,'#e11d48']],pts:[[x0,fx,'#7c3aed','']],x0:x0-3,x1:x0+3,y0:fx-3,y1:fx+7,h:200})]],
    ['Calcule f\'(x), puis remplace x par '+TXT(x0)+'.','f\' > 0 : ça monte ; f\' < 0 : ça descend ; f\' = 0 : tangente horizontale.'],null,null,
    'f\'(a) > 0 : la courbe monte en a ; f\'(a) < 0 : elle descend ; f\'(a) = 0 : tangente horizontale (souvent un sommet ou un creux).');
  it.order=['+','-','0'].map(k=>it.a.indexOf(L[k]));return it;
}

LECONS.push({id:'deriv',icon:'⛰️',title:'Dérivée et tangente',lv:'1re · dérivation',color:'#0891b2',
 sum:'Fais glisser un point sur la courbe : la pente de la tangente s\'affiche en direct.',
 build:()=>[
  {kind:'hook',fig:tanFig(cub,{lines:[[0,-1,2,'#e11d48'],[-3,0,0,'#e11d48']],pts:[[-1,2,'#7c3aed',''],[0,0,'#7c3aed','']],x0:-2.5,x1:2.5,y0:-3,y1:3.5,h:200}),
   html:`<p>Sur une route de montagne, la pente change sans arrêt : ça grimpe, puis ça redescend, avec un instant tout à plat au sommet.</p><p>En maths, la pente d'une courbe <b>en un point précis</b> s'appelle le <b>nombre dérivé</b>. On le lit sur la <b style="color:#e11d48">tangente</b> : la droite qui frôle la courbe en ce point. Allons la trouver. ⛰️</p>`},
  {kind:'play',text:'Étape 1 sur 4 · la pente d\'une droite. La droite part du point (0 ; −1).',mount:mSlider({
    sliders:[{id:'m',label:'pente',min:-2,max:4,step:.5,val:.5,col:'#e11d48'}],
    draw:v=>tanFig(()=>NaN,{lines:[[v.m,0,-1,'#e11d48']],pts:[[0,-1,'#7c3aed','']],step:[0,-1,v.m],targets:[[2,3]],x0:-3,x1:4,y0:-3,y1:5}),
    read:v=>`pente $${TEX(v.m)}$ : pour 1 pas vers la droite, la droite <b>${v.m>0?'monte de '+TXT(v.m):v.m<0?'descend de '+TXT(-v.m):'reste à plat'}</b>`,
    task:'🎯 Fais passer la droite par le cercle rouge, en (2 ; 3).',goal:v=>v.m===2,got:'En plein dans le cercle !',
    help:'Du point violet au cercle : 2 pas vers la droite pour monter de 4. Combien par pas ?',helpAt:8,
    win:`La <b>pente</b> d'une droite, c'est de combien elle monte quand on avance d'un pas. De (0 ; −1) à (2 ; 3) : elle monte de 4 en 2 pas, donc pente $=\\dfrac{4}{2}=2$.`})},
  {kind:'play',text:'Étape 2 sur 4 · de la sécante à la tangente. Ici $f(x)=x^2$. A est le point d\'abscisse 1, B le point d\'abscisse $1+h$.',mount:mSlider({
    sliders:[{id:'h',label:'h',min:.1,max:2,step:.1,val:2,col:'#f97316'}],
    draw:v=>{const xb=1+v.h;return tanFig(sq,{lines:[[2,1,1,'#a8a3c2',true],[2+v.h,1,1,'#f97316']],pts:[[1,1,'#7c3aed','A'],[xb,xb*xb,'#f97316','B',14,20]],x0:-1.5,x1:3.5,y0:-1.5,y1:9.5,h:240});},
    read:v=>`pente de la droite (AB) : <b style="color:#ea580c">${TXT(2+v.h)}</b>`,
    task:'🎯 Rapproche B de A au maximum : la droite orange vient se coucher sur la tangente en pointillés.',goal:v=>v.h<.15,got:'B est collé à A !',
    win:`La pente de (AB) vaut $\\dfrac{(1+h)^2-1}{h}$, c'est-à-dire $2+h$. Quand $h$ devient minuscule, elle se rapproche de <b>2</b> : c'est la pente de la <b>tangente</b> en A. On l'écrit $f'(1)=2$, le <b>nombre dérivé</b> en 1.`})},
  {kind:'play',text:'Étape 3 sur 4 · le point glisse. Toujours $f(x)=x^2$ : déplace le point A sur la courbe.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-2,max:2,step:.5,val:-1.5,col:'#7c3aed'}],
    draw:v=>tanFig(sq,{lines:[[2*v.a,v.a,v.a*v.a,'#e11d48']],pts:[[v.a,v.a*v.a,'#7c3aed','A']],step:[v.a,v.a*v.a,2*v.a],x0:-3,x1:3,y0:-3,y1:8}),
    read:v=>`$f'(${TEX(v.a)})$ = pente de la tangente = <b style="color:#e11d48">${TXT(2*v.a)}</b>`,
    task:'🎯 Trouve le point où la tangente monte de 3 pour 1 pas vers la droite (pente 3).',goal:v=>v.a===1.5,got:'Pente 3 trouvée !',
    help:'La pente vaut toujours le double de a. Quel a donne 3 ?',helpAt:8,
    win:`La pente de la tangente vaut toujours <b>le double de a</b> : $f'(1{,}5)=3$, $f'(-1)=-2$, $f'(0)=0$… Cette « machine à pentes » est la <b>fonction dérivée</b> : pour $f(x)=x^2$, $f'(x)=2x$.`})},
  {kind:'play',text:'Étape 4 sur 4 · le signe de la dérivée. Ici $f(x)=x^3-3x$, et sa dérivée est $f\'(x)=3x^2-3$.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-2,max:2,step:.5,val:-2,col:'#7c3aed'}],
    draw:v=>{const m=3*v.a*v.a-3,col=m>0?'#16a34a':m<0?'#e11d48':'#7c3aed';return tanFig(cub,{lines:[[m,v.a,cub(v.a),col]],pts:[[v.a,cub(v.a),'#7c3aed','A']],x0:-2.5,x1:2.5,y0:-3.5,y1:3.5,h:220});},
    read:v=>{const m=3*v.a*v.a-3;return `$f'(${TEX(v.a)})=${TEX(m)}$ <b style="color:${m>0?'#16a34a':m<0?'#e11d48':'#7c3aed'}">→ ${m>0?'la courbe monte':m<0?'la courbe descend':v.a<0?'à plat : le sommet de la bosse':'à plat : le fond du creux'}</b>`;},
    task:'🎯 Place A au sommet de la bosse, là où la tangente est horizontale.',goal:v=>v.a===-1,got:'Au sommet !',
    help:'La bosse est à gauche de l\'axe vertical.',helpAt:8,
    win:`$f'(-1)=3-3=0$ : au sommet, la tangente est <b>horizontale</b>. Avant, $f'>0$ (tangente verte) et la courbe <b>monte</b> ; juste après, $f'<0$ (tangente rouge) et elle <b>descend</b>. Le signe de la dérivée dit tout du sens de la courbe.`})},
  {kind:'rule',id:'lec-deriv',noAlbum:true,num:'⛰️',title:'Dérivée et tangente',fig:tanFig(sq,{lines:[[2,1,1,'#e11d48']],pts:[[1,1,'#7c3aed','A']],step:[1,1,2],x0:-3,x1:3,y0:-2,y1:6,h:200}),
   html:`<div class="legend"><div><b>f'(a)</b> = la pente de la <b style="color:#e11d48">tangente</b> en a : pour 1 pas vers la droite, elle monte de f'(a).</div><div>C'est la limite de la pente de la sécante : $f'(a)=\\lim\\limits_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$.</div><div>Dérivées : $(x^2)'=2x$, $(x^3)'=3x^2$, $(ax^2+bx+c)'=2ax+b$, une constante donne 0.</div><div>$f'>0$ : la courbe monte ; $f'<0$ : elle descend ; $f'=0$ : tangente horizontale.</div></div><p class="muted" style="margin-top:8px">Sur le dessin : $f(x)=x^2$, en A(1 ; 1) la tangente a une pente $f'(1)=2$.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qLire()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qCalc()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qSens()},
 ]});
window.lecItems.qLire=qLire;window.lecItems.qCalc=qCalc;window.lecItems.qSens=qSens;

/* =================== LOI DES GRANDS NOMBRES : lancer des pièces par milliers =================== */
/* montage « boutons à lancer » : chaque bouton fait une action sur l'état S, puis on redessine */
function mThrow(cfg){
  return function(box,done){
    const S=cfg.init();let won=false,clicks=0;
    box.innerHTML=`<div class="mfig"></div><div class="eq mread" style="font-size:20px"></div><div class="tapz">${cfg.btns.map((t,i)=>`<button class="bigbtn tap" data-i="${i}">${t.label}</button>`).join('')}</div><div class="hint mtask">${cfg.task||''}</div>`;
    const draw=()=>{box.querySelector('.mfig').innerHTML=cfg.draw(S);const rd=box.querySelector('.mread');rd.innerHTML=cfg.read(S);math(rd);
      if(!won&&clicks>0&&cfg.goal(S)){won=true;box.querySelector('.mtask').innerHTML='🎉 '+(cfg.got||'Bien joué !');done(typeof cfg.win==='function'?cfg.win(S):cfg.win);}};
    box.querySelectorAll('.tap').forEach(b=>b.onclick=()=>{clicks++;cfg.btns[+b.dataset.i].act(S);draw();});
    draw();math(box.querySelector('.mtask'));
  };
}
const F2=v=>TXT(Math.round(v*100)/100),F3=v=>TXT(Math.round(v*1000)/1000),N0=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
/* 10 pièces : P (doré) ou F (gris) */
function coinsFig(L){
  let s='';L.forEach((c,i)=>{const x=22+(i%5)*64,y=i<5?40:112;
    s+=`<circle cx="${x+16}" cy="${y}" r="26" fill="${c?'#facc15':'#cbd5e1'}" stroke="${c?'#ca8a04':'#64748b'}" stroke-width="4"/><text x="${x+16}" y="${y+9}" font-size="26" font-weight="900" text-anchor="middle" fill="${c?'#854d0e':'#334155'}">${c?'P':'F'}</text>`;});
  if(!L.length)s+=`<text x="160" y="85" font-size="18" font-weight="800" text-anchor="middle" fill="#8b86a3">Touche le bouton pour lancer</text>`;
  return `<svg viewBox="0 0 320 ${L.length&&L.length<=5?76:150}" class="fig">${s}</svg>`;
}
/* barres : fréquence de Pile de chaque série de 10 */
function seriesFig(F){
  const W=320,H=150,p=26,Y=v=>H-18-v*(H-40);let s='';
  [0,.5,1].forEach(v=>s+=`<line x1="${p}" y1="${Y(v)}" x2="${W-6}" y2="${Y(v)}" stroke="${v===.5?'#16a34a':'#eeecf5'}" stroke-width="${v===.5?2.5:1}" ${v===.5?'stroke-dasharray="7 6"':''}/><text x="${p-4}" y="${Y(v)+4}" font-size="11" font-weight="800" fill="${v===.5?'#16a34a':'#8b86a3'}" text-anchor="end">${TXT(v)}</text>`);
  const L=F.slice(-8),w=(W-p-10)/8;
  L.forEach((f,i)=>{const x=p+4+i*w;s+=`<rect x="${x}" y="${Y(f)}" width="${w-8}" height="${Y(0)-Y(f)}" rx="4" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><text x="${x+(w-8)/2}" y="${Y(0)+13}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="middle">${F.length-L.length+i+1}</text>`;});
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
/* courbe de la fréquence en fonction du nombre de lancers (échelle 1, 10, 100, 1 000…) */
function lgnFig(P,o={}){
  const W=320,H=o.h||220,pl=34,pr=10,pt=12,pb=30,nmax=Math.max(1000,P.length?P[P.length-1][0]:1),lm=Math.log10(nmax);
  const X=n=>pl+Math.log10(n)/lm*(W-pl-pr),Y=v=>pt+(1-v)*(H-pt-pb);let s='';
  [0,.25,.5,.75,1].forEach(v=>s+=`<line x1="${pl}" y1="${Y(v)}" x2="${W-pr}" y2="${Y(v)}" stroke="#eeecf5"/><text x="${pl-5}" y="${Y(v)+4}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="end">${TXT(v)}</text>`);
  for(let k=0;k<=lm+1e-9;k++){const n=Math.pow(10,k);s+=`<line x1="${X(n)}" y1="${Y(1)}" x2="${X(n)}" y2="${Y(0)}" stroke="#eeecf5"/><text x="${X(n)}" y="${H-14}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="${X(n)>W-30?'end':'middle'}">${N0(n)}</text>`;}
  s+=`<text x="${(pl+W)/2}" y="${H-1}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="middle">nombre de lancers</text>`;
  s+=`<line x1="${pl}" y1="${Y(o.p)}" x2="${W-pr}" y2="${Y(o.p)}" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="7 6"/>`;
  if(P.length){s+=`<path d="${P.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('')}" fill="none" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>`;
    const q=P[P.length-1];s+=`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="6" fill="#d97706" stroke="#fff" stroke-width="2"/>`;}
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
/* histogramme des 6 faces d'un dé */
function diceFig(C,n){
  const W=320,H=190,pl=34,Y=v=>14+(1-v/.4)*(H-46);let s='';
  [0,.1,.2,.3,.4].forEach(v=>s+=`<line x1="${pl}" y1="${Y(v)}" x2="${W-8}" y2="${Y(v)}" stroke="#eeecf5"/><text x="${pl-5}" y="${Y(v)+4}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="end">${TXT(v)}</text>`);
  const w=(W-pl-12)/6;C.forEach((c,i)=>{const f=n?Math.min(.4,c/n):0,x=pl+6+i*w;s+=`<rect x="${x}" y="${Y(f)}" width="${w-10}" height="${Y(0)-Y(f)}" rx="4" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/><text x="${x+(w-10)/2}" y="${H-14}" font-size="15" font-weight="900" fill="#1e3a8a" text-anchor="middle">${i+1}</text>`;});
  s+=`<line x1="${pl}" y1="${Y(1/6)}" x2="${W-8}" y2="${Y(1/6)}" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="7 6"/><text x="${W-10}" y="${Y(1/6)-5}" font-size="11" font-weight="900" fill="#16a34a" text-anchor="end" paint-order="stroke" stroke="#fff" stroke-width="4">1/6 ≈ 0,17</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
/* 20 échantillons de taille n : un point par échantillon, bande p ± 1/√n */
const SIZES=[10,25,100,400,1600];
function sampleFig(n,o={}){
  const W=320,H=o.h||200,pl=40,pt=10,pb=14,e=1/Math.sqrt(n),lo=o.zoom?.5-2.5*e:0,hi=o.zoom?.5+2.5*e:1,Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);let s='';
  s+=`<rect x="${pl}" y="${Y(Math.min(1,.5+e))}" width="${W-pl-8}" height="${Y(Math.max(0,.5-e))-Y(Math.min(1,.5+e))}" fill="#fed7aa" opacity=".75"/>`;
  (o.zoom?[.5-2*e,.5-e,.5,.5+e,.5+2*e]:[0,.25,.5,.75,1]).forEach(v=>s+=`<line x1="${pl}" y1="${Y(v)}" x2="${W-8}" y2="${Y(v)}" stroke="#e7e5ef"/><text x="${pl-5}" y="${Y(v)+4}" font-size="11" font-weight="800" fill="#8b86a3" text-anchor="end">${F3(v)}</text>`);
  if(o.target)[.45,.55].forEach(v=>s+=`<line x1="${pl}" y1="${Y(v)}" x2="${W-8}" y2="${Y(v)}" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="7 6"/>`);
  const pts=o.pts||Array.from({length:20},()=>{let k=0;for(let j=0;j<n;j++)k+=Math.random()<.5;return k/n;});
  pts.forEach((f,i)=>{const out=Math.abs(f-.5)>e+1e-9;s+=`<circle cx="${pl+12+i*(W-pl-28)/19}" cy="${Y(Math.max(lo,Math.min(hi,f)))}" r="6" fill="${out?'#e11d48':'#d97706'}" stroke="#fff" stroke-width="2"/>`;});
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
const throwCoins=(S,k)=>{for(let j=0;j<k;j++){S.n++;S.k+=Math.random()<.5;if(S.n<=100||S.n%10===0)S.P.push([S.n,S.k/S.n]);}};

/* Q1 : calculer une fréquence */
function qFreq(){
  const C=pk([
    [n=>`Léa s'entraîne aux lancers francs. Sur ${n} tirs, elle en réussit `,'tirs réussis','tirs'],
    [n=>`On lance une pièce ${n} fois. Elle tombe sur Pile `,'Pile','lancers'],
    [n=>`Une usine contrôle ${n} ampoules. Parmi elles, le nombre d'ampoules défectueuses est `,'ampoules défectueuses','ampoules']]);
  const n=pk([20,25,40,50,200,250,500]);let k;do{k=rnd(1,n-1);}while(Math.round(k/n*100)!==k/n*100||k/n===.5);
  const f=k/n,txt=C[0](n)+(C[1]==='Pile'?k+' fois.':k+'.');
  const bar=`<svg viewBox="0 0 320 60" class="fig"><rect x="10" y="14" width="300" height="26" rx="8" fill="#eeecf5"/><rect x="10" y="14" width="${300*f}" height="26" rx="8" fill="#d97706"/><text x="${10+Math.max(18,Math.min(282,300*f/2))}" y="33" font-size="14" font-weight="900" fill="#fff" text-anchor="middle" paint-order="stroke" stroke="#92400e" stroke-width="3">${k}</text><text x="310" y="56" font-size="12" font-weight="800" fill="#8b86a3" text-anchor="end">${n} en tout</text></svg>`;
  return item(`${txt} Quelle est la fréquence des ${C[1]} ?`,F2(f),[F2(1-f),TXT(k/100),F2(n/k>9?k/n*10:n/k)].filter(x=>x!==F2(f)),
    [['La règle','fréquence = nombre de fois où ça arrive ÷ nombre total d\'essais'],
     ['On remplace',`${k} ÷ ${n} = ${F2(f)}`],
     ['En pourcentage',`${F2(f)} = ${TXT(Math.round(f*100))} % : ${C[1]==='Pile'?'Pile est sortie':'cela arrive'} environ ${TXT(Math.round(f*100))} fois sur 100.`],
     ['Sur le dessin',`La barre orange occupe ${TXT(Math.round(f*100))} % de la barre entière.`+bar]],
    ['Une fréquence est une part du total : un nombre entre 0 et 1.','Divise le nombre de fois où ça arrive par le nombre total.'],null,null,
    'Fréquence = nombre de fois où l\'événement arrive ÷ nombre d\'essais. C\'est toujours un nombre entre 0 et 1.');
}
/* Q2 : prévoir à peu près le nombre de succès sur beaucoup d'essais */
function qPrev(){
  const E=pk([['un 6',[6]],['un nombre pair',[2,4,6]],['un 5 ou un 6',[5,6]],['un nombre plus petit que 5',[1,2,3,4]]]),N=pk([600,1200,3000,6000]),k=E[1].length,g=N*k/6;
  const fig=`<svg viewBox="0 0 320 64" class="fig">${[1,2,3,4,5,6].map(d=>{const on=E[1].includes(d),x=12+(d-1)*51;return `<rect x="${x}" y="8" width="44" height="44" rx="10" fill="${on?'#16a34a':'#f1f5f9'}" stroke="${on?'#15803d':'#94a3b8'}" stroke-width="3"/><text x="${x+22}" y="39" font-size="22" font-weight="900" fill="${on?'#fff':'#475569'}" text-anchor="middle">${d}</text>`;}).join('')}</svg>`;
  const it=item(`On lance un dé équilibré ${N0(N)} fois. Environ combien de fois obtiendra-t-on ${E[0]} ?`,'<span>environ '+N0(g)+'</span>',[N/6,N/2,N*k/10,N/3,N*2/3].filter(x=>x!==g&&Number.isInteger(x)).slice(0,3).map(x=>'<span>environ '+N0(x)+'</span>'),
    [['Les faces qui conviennent',`${E[1].join(', ')} : ${k} face${k>1?'s':''} sur 6.`+fig],
     ['La probabilité',`p = ${k} ÷ 6${k>1?' = '+(k===3?'1/2':k===2?'1/3':'2/3'):''}`],
     ['Sur beaucoup de lancers',`La fréquence se rapproche de la probabilité. Donc on attend environ ${N0(N)} × ${k}/6.`],
     ['On calcule',`${N0(N)} ÷ 6 = ${N0(N/6)}${k>1?`, puis × ${k} = ${N0(g)}`:''}. Environ ${N0(g)} fois, mais presque jamais exactement.`]],
    ['Combien de faces sur 6 conviennent ?','Sur beaucoup de lancers, la fréquence est proche de la probabilité : nombre de lancers × probabilité.'],null,null,
    'Sur un grand nombre d\'essais, on obtient environ « nombre d\'essais × probabilité » succès : 600 lancers de dé donnent environ 100 fois le 6.');
  it.bubbles=false;return it;
}
/* Q3 : la fourchette de fluctuation, ou la pièce « sans mémoire » */
function qFluct(){
  if(Math.random()<.4){const m=rnd(4,7),sd=pk(['Pile','Face']),o=sd==='Pile'?'Face':'Pile';
    const L={g:`<span>Toujours <b>1 chance sur 2</b></span>`,a:`<span>Plus de chances d'avoir <b>${o}</b></span>`,b:`<span>Plus de chances d'avoir <b>${sd}</b></span>`};
    const it=item(`Une pièce équilibrée vient de tomber ${m} fois de suite sur ${sd}. Au lancer suivant, quelles sont les chances d'obtenir ${o} ?`,L.g,[L.a,L.b],
      [['La pièce n\'a pas de mémoire','Chaque lancer est indépendant des précédents : la pièce ne « sait » pas ce qui est sorti avant.'],
       ['Donc','Au lancer suivant, Pile et Face ont toujours chacun 1 chance sur 2.'],
       ['Et la loi des grands nombres ?',`Elle ne « corrige » pas une série. ${m} ${sd} de suite pèsent de moins en moins dans la fréquence, simplement parce qu'ils sont noyés dans des milliers de lancers.`]],
      ['La pièce se souvient-elle des lancers d\'avant ?','Chaque lancer recommence à zéro.'],coinsFig(Array(m).fill(sd==='Pile'?1:0)),null,
      'Les lancers sont indépendants : après une série, les chances restent les mêmes (erreur classique : croire que « ça doit compenser »).');
    it.bubbles=false;return it;}
  const n=pk([25,100,400,2500,10000]),r=Math.sqrt(n),e=1/r,I=(a,b)=>`<span>entre ${F2(a)} et ${F2(b)}</span>`;
  const bad=[...new Set([1/n,2*e,e/2,.1,.05,.2,.02].filter(d=>d>=.0099&&d<=.4&&Math.abs(d-e)>1e-9&&Math.round(d*100)===d*100||d===2*e&&d<=.4).map(d=>I(.5-d,.5+d)))].filter(x=>x!==I(.5-e,.5+e)).slice(0,3);
  const it=item(`On lance une pièce équilibrée ${N0(n)} fois et on calcule la fréquence de Pile. Dans au moins 95 % des cas environ, entre quelles valeurs tombe-t-elle ?`,I(.5-e,.5+e),bad,
    [['La règle',`Pour un échantillon de taille $n$, la fréquence est presque toujours (≈ 95 % des cas ou plus) entre $p-\\tfrac{1}{\\sqrt n}$ et $p+\\tfrac{1}{\\sqrt n}$.`],
     ['On remplace',`$p=0{,}5$ et $n=${n}$, donc $\\sqrt{${n}}=${r}$ et $\\tfrac{1}{\\sqrt n}=1\\div${r}=${TEX(e)}$.`],
     ['La fourchette',`0,5 − ${F2(e)} = ${F2(.5-e)} et 0,5 + ${F2(e)} = ${F2(.5+e)}.`],
     ['Sur le dessin',`Chaque point est un échantillon de ${N0(n)} lancers. On a zoomé autour de 0,5 : presque tous les points tombent dans la bande orange, de ${F2(.5-e)} à ${F2(.5+e)}.`+sampleFig(n,{h:170,zoom:true})]],
    ['Calcule d\'abord √n, puis 1 ÷ √n.','La fourchette est 0,5 − 1/√n … 0,5 + 1/√n.'],null,null,
    'Fourchette de fluctuation : pour n lancers, la fréquence est presque toujours entre p − 1/√n et p + 1/√n. Plus n est grand, plus elle est étroite.');
  it.bubbles=false;return it;
}

LECONS.push({id:'lgn',icon:'🪙',title:'La loi des grands nombres',lv:'2de · probabilités',color:'#d97706',
 sum:'Lance 10, 100, puis 1 000 pièces : la fréquence de Pile finit par se stabiliser.',
 build:()=>[
  {kind:'hook',fig:coinsFig([1,0,0,1,1,1,0,1,1,0]),html:`<p>Une pièce équilibrée tombe sur Pile une fois sur deux : sa <b>probabilité</b> vaut 0,5.</p><p>Alors, sur 10 lancers, a-t-on toujours 5 Pile ? Et sur 1 000 lancers ? Lance les pièces toi-même pour le découvrir. 🪙</p>`},
  {kind:'play',text:'Étape 1 sur 4 · des séries de 10 lancers.',mount:mThrow({
    init:()=>({L:[],F:[]}),btns:[{label:'🪙 Lancer 10 pièces',act:S=>{S.L=Array.from({length:10},()=>Math.random()<.5?1:0);S.F.push(S.L.reduce((a,b)=>a+b,0)/10);}}],
    draw:S=>coinsFig(S.L)+(S.F.length?seriesFig(S.F):''),
    read:S=>S.F.length?`Série ${S.F.length} : <b style="color:#ca8a04">${S.L.reduce((a,b)=>a+b,0)} Pile</b> sur 10, fréquence <b style="color:#ca8a04">${TXT(S.F[S.F.length-1])}</b>`:'Pas encore de lancer',
    task:'🎯 Lance 5 séries de 10 pièces et compare les fréquences de Pile.',goal:S=>S.F.length>=5,got:'5 séries lancées !',
    win:S=>`Tes fréquences : ${S.F.map(TXT).join(' ; ')}. Sur seulement 10 lancers, la fréquence <b>saute</b> d'une série à l'autre : elle ne tombe pile sur 0,5 qu'environ une fois sur quatre. C'est la <b>fluctuation</b>. Rien d'anormal, la pièce n'est pas truquée.`})},
  {kind:'play',text:'Étape 2 sur 4 · beaucoup de lancers. La courbe montre la fréquence de Pile depuis le début.',mount:mThrow({
    init:()=>({n:0,k:0,P:[]}),btns:[{label:'+10',act:S=>throwCoins(S,10)},{label:'+100',act:S=>throwCoins(S,100)},{label:'+1 000',act:S=>throwCoins(S,1000)}],
    draw:S=>lgnFig(S.P,{p:.5}),
    read:S=>S.n?`${N0(S.n)} lancers · ${N0(S.k)} Pile · fréquence <b style="color:#d97706">${F3(S.k/S.n)}</b>`:'0 lancer',
    task:'🎯 Dépasse 2 000 lancers et regarde où se pose la courbe orange.',goal:S=>S.n>=2000,got:'Plus de 2 000 lancers !',
    win:S=>`Après ${N0(S.n)} lancers, la fréquence vaut ${F3(S.k/S.n)} : tout près de 0,5 (la ligne verte). Au début, la courbe zigzague ; plus on lance, plus elle se <b>stabilise</b> autour de la probabilité. C'est la <b>loi des grands nombres</b>.`})},
  {kind:'play',text:'Étape 3 sur 4 · avec un dé. Chaque face a une probabilité de $\\dfrac16\\approx0{,}17$.',mount:mThrow({
    init:()=>({n:0,C:[0,0,0,0,0,0]}),btns:[{label:'🎲 +10',act:S=>{for(let j=0;j<10;j++){S.C[Math.floor(Math.random()*6)]++;S.n++;}}},{label:'🎲 +100',act:S=>{for(let j=0;j<100;j++){S.C[Math.floor(Math.random()*6)]++;S.n++;}}},{label:'🎲 +1 000',act:S=>{for(let j=0;j<1000;j++){S.C[Math.floor(Math.random()*6)]++;S.n++;}}}],
    draw:S=>diceFig(S.C,S.n),
    read:S=>S.n?`${N0(S.n)} lancers · le 6 est sorti ${N0(S.C[5])} fois, fréquence <b style="color:#2563eb">${F3(S.C[5]/S.n)}</b>`:'0 lancer',
    task:'🎯 Lance assez de dés pour que les 6 barres soient presque à la même hauteur (au moins 3 000 lancers).',goal:S=>S.n>=3000,got:'Les barres se sont égalisées !',
    win:S=>`Avec ${N0(S.n)} lancers, chaque face sort environ une fois sur six : les fréquences vont de ${F2(Math.min(...S.C)/S.n)} à ${F2(Math.max(...S.C)/S.n)}, autour de $\\dfrac16\\approx0{,}17$. Avec 10 lancers seulement, les barres étaient très inégales.`})},
  {kind:'play',text:'Étape 4 sur 4 · la fourchette. Chaque point = un échantillon de $n$ lancers. Bande orange : de $0{,}5-\\tfrac{1}{\\sqrt n}$ à $0{,}5+\\tfrac{1}{\\sqrt n}$.',mount:mSlider({
    sliders:[{id:'i',label:'n',min:0,max:4,val:0,col:'#d97706'}],show:(id,v)=>N0(SIZES[v]),
    draw:v=>sampleFig(SIZES[v.i],{target:true,h:170}),
    read:v=>{const n=SIZES[v.i],r=Math.sqrt(n),ok=Number.isInteger(r);return `$n=${n}$ · $\\tfrac{1}{\\sqrt n}${ok?'=\\tfrac{1}{'+r+'}=':'\\approx'}${TEX(1/r)}$<br>bande de <b style="color:#d97706">${F3(.5-1/r)}</b> à <b style="color:#d97706">${F3(.5+1/r)}</b>`;},
    task:'🎯 Quel est le plus petit n pour que la bande orange tienne entre les lignes vertes (0,45 et 0,55) ?',goal:v=>v.i===3,got:'n = 400 : la bande est pile entre les lignes !',
    help:'Il faut 1/√n = 0,05, donc √n = 20. Quel n a pour racine carrée 20 ?',helpAt:6,
    win:`Pour $n=400$ : $\\sqrt{400}=20$ et $\\dfrac{1}{20}=0{,}05$. La fréquence tombe presque toujours entre $0{,}45$ et $0{,}55$. Pour diviser la largeur de la bande par 2, il faut <b>4 fois plus</b> de lancers.`})},
  {kind:'rule',id:'lec-lgn',noAlbum:true,num:'🪙',title:'La loi des grands nombres',fig:lgnFig((()=>{const S={n:0,k:0,P:[]};throwCoins(S,3000);return S.P;})(),{p:.5,h:190}),
   html:`<div class="legend"><div><b>Fréquence</b> = nombre de fois où l'événement arrive ÷ nombre d'essais.</div><div>Sur <b>peu</b> d'essais, la fréquence fluctue beaucoup. Sur <b>beaucoup</b> d'essais, elle se rapproche de la <b>probabilité</b> : c'est la loi des grands nombres.</div><div><b>Fourchette</b> : pour $n$ essais, la fréquence est presque toujours (≈ 95 % des cas ou plus) entre $p-\\dfrac{1}{\\sqrt n}$ et $p+\\dfrac{1}{\\sqrt n}$.</div><div>Les essais sont indépendants : une série de Pile ne rend pas Face « plus probable » ensuite.</div></div><p class="muted" style="margin-top:8px">Jacques Bernoulli l'a démontrée dans <i>Ars Conjectandi</i>, livre publié en 1713, après sa mort.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qFreq()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qPrev()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qFluct()},
 ]});
window.lecItems.qFreq=qFreq;window.lecItems.qPrev=qPrev;window.lecItems.qFluct=qFluct;

/* =================== AIRE SOUS LA COURBE : des rectangles de plus en plus fins =================== */
/* dessin : courbe f, zone colorée entre a et b (vert au-dessus de l'axe, rouge en dessous), rectangles [x, largeur, hauteur, couleur, contour seul], étiquettes */
function aireFig(f,o={}){
  const W=320,H=o.h||240,p=16,x0=o.x0??-.5,x1=o.x1??3.5,y0=o.y0??-1,y1=o.y1??9;
  const X=x=>p+(x-x0)/(x1-x0)*(W-2*p),Y=y=>H-p-(y-y0)/(y1-y0)*(H-2*p),ys=o.ys||((y1-y0)>10.5?2:1),xs=o.xs||1;
  let s='';const H0='paint-order="stroke" stroke="#fff" stroke-width="3"';
  for(let x=Math.ceil(x0/xs)*xs;x<=x1;x+=xs)s+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="#eeecf5"/>`;
  for(let y=Math.ceil(y0/ys)*ys;y<=y1;y+=ys)s+=`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="#eeecf5"/>`;
  if(o.zone){const [a,b]=o.zone,N=120;
    for(const sg of [1,-1]){let d=`M${X(a).toFixed(1)} ${Y(0).toFixed(1)}`;for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=f(x);d+=`L${X(x).toFixed(1)} ${Y(sg>0?Math.max(0,y):Math.min(0,y)).toFixed(1)}`;}d+=`L${X(b).toFixed(1)} ${Y(0).toFixed(1)}Z`;
      s+=`<path d="${d}" fill="${sg>0?'#16a34a':'#e11d48'}" fill-opacity=".28" stroke="none"/>`;}}
  (o.rects||[]).forEach(([x,w,h,col,line])=>{const ya=Y(Math.max(0,h)),yb=Y(Math.min(0,h));
    s+=`<rect x="${X(x).toFixed(1)}" y="${ya.toFixed(1)}" width="${(X(x+w)-X(x)).toFixed(1)}" height="${Math.max(0,yb-ya).toFixed(1)}" fill="${line?'none':col}" fill-opacity="${line?0:.55}" stroke="${col}" stroke-width="${line?2:1.2}"/>`;});
  let lab='';
  if(y0<=0&&y1>=0){s+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="${INK}" stroke-width="2"/>`;
    for(let x=Math.ceil(x0/xs)*xs;x<x1;x+=xs)if(x&&x>x0)lab+=`<text x="${X(x)}" y="${Y(0)+13}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="middle" ${H0}>${TXT(x)}</text>`;}
  if(x0<=0&&x1>=0){s+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" stroke="${INK}" stroke-width="2"/>`;
    for(let y=Math.ceil(y0/ys)*ys;y<y1;y+=ys)if(y&&y>y0)lab+=`<text x="${X(0)-5}" y="${Y(y)+3.5}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="end" ${H0}>${TXT(y)}</text>`;}
  let d='',pen=false;for(let i=0;i<=300;i++){const x=x0+(x1-x0)*i/300,y=f(x);if(!isFinite(y)||y<y0-.3||y>y1+.3){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}
  s+=`<path d="${d}" fill="none" stroke="${o.col||'#059669'}" stroke-width="4" stroke-linecap="round"/>`;
  (o.vl||[]).forEach(([x,col])=>s+=`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="${col}" stroke-width="2.5" stroke-dasharray="6 5"/>`);
  s+=lab;
  (o.labs||[]).forEach(([x,y,t,col])=>s+=`<text x="${Math.max(14,Math.min(W-14,X(x)))}" y="${Y(y)+4}" font-size="12.5" font-weight="900" fill="${col||INK}" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">${t}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.aireFig=aireFig;
/* rectangles « gauche » (hauteur prise au bord gauche) et « droite » sur [a ; b] découpé en n */
const rectsOf=(f,a,b,n,side,col,line)=>{const w=(b-a)/n,R=[];for(let k=0;k<n;k++){const x=a+k*w;R.push([x,w,f(side==='d'?x+w:x),col,line]);}return R;};
const sumOf=(f,a,b,n,side)=>{const w=(b-a)/n;let t=0;for(let k=0;k<n;k++)t+=w*f(a+k*w+(side==='d'?w:0));return t;};
const R2=v=>TXT(Math.round(v*100)/100);

/* Q1 : additionner des rectangles de largeur 1 */
function qRect(){
  const m=pk([1,2]),c=rnd(0,2),n=pk([3,4]),f=x=>m*x+c,H=[...Array(n)].map((_,k)=>f(k)),tot=H.reduce((u,v)=>u+v,0);
  const fx=m===1?'x':m+'x',fs=fx+(c?' + '+c:'');
  const fig=lb=>aireFig(f,{rects:rectsOf(f,0,n,n,'g','#16a34a'),labs:lb?H.map((h,k)=>[k+.5,Math.max(h,0)/2+.15,TXT(h),'#166534']):[],x0:-.5,x1:n+.5,y0:-1,y1:f(n)+1,h:220});
  const it=item(`Sous la courbe de $f(x)=${fs.replace(' + ','+')}$, on place ${n} rectangles de largeur 1 entre 0 et ${n}. Chaque rectangle a pour hauteur la valeur de $f$ à son bord gauche. Quelle est l'aire totale des rectangles ?`,String(tot),[String(tot+f(n)-f(0)),String(n*f(n))],
    [['Les hauteurs',H.map((h,k)=>`f(${k}) = ${m===1?'':m+' × '}${k}${c?' + '+c:''} = ${h}`).join('<br>')],
     ['Aire d\'un rectangle','largeur × hauteur, et la largeur vaut 1 : l\'aire de chaque rectangle est sa hauteur.'],
     ['On additionne',`${H.join(' + ')} = ${tot}`],
     ['Sur le dessin',`Les rectangles restent sous la courbe : ${tot} est un peu moins que l'aire exacte.`+fig(true)]],
    ['Commence par calculer les hauteurs f(0), f(1), …','Avec une largeur 1, l\'aire d\'un rectangle égale sa hauteur.'],fig(false),{ans:tot},
    'Aire d\'un rectangle = largeur × hauteur. Pour approcher l\'aire sous une courbe, on additionne les aires des rectangles.');
  it.errs=['Ça, ce sont les rectangles pris au bord droit : ils dépassent de la courbe. Ici la hauteur se lit au bord gauche.','Ça, c\'est comme si tous les rectangles avaient la hauteur du plus grand, f('+n+').'];return it;
}
/* Q2 : l'aire exacte avec une primitive */
function qPrim(){
  const T=pk(['2x','3x2','x2','2x+1']);let a,b,F,fT,FT,fun;
  if(T==='2x'){a=rnd(0,2);b=a+rnd(1,3);F=x=>x*x;fT='2x';FT='x^2';fun=x=>2*x;}
  else if(T==='3x2'){a=pk([0,0,1]);b=a+pk([1,2]);F=x=>x**3;fT='3x^2';FT='x^3';fun=x=>3*x*x;}
  else if(T==='x2'){a=0;b=3;F=x=>x**3/3;fT='x^2';FT='\\dfrac{x^3}{3}';fun=x=>x*x;}
  else {a=0;b=rnd(1,3);F=x=>x*x+x;fT='2x+1';FT='x^2+x';fun=x=>2*x+1;}
  const v=F(b)-F(a),Fs=x=>T==='2x'?`${x}^2`:T==='3x2'?`${x}^3`:T==='x2'?`\\dfrac{${x}^3}{3}`:`(${x}^2+${x})`;
  const top=fun(b)+1;
  return item(`Calcule l'aire exacte sous la courbe de $f(x)=${fT}$ entre $x=${a}$ et $x=${b}$, c'est-à-dire $\\displaystyle\\int_{${a}}^{${b}}${fT}\\,dx$.`,String(v),[String(F(b)),String(fun(b)-fun(a))],
    [['Une primitive',`On cherche F avec F' = f : $F(x)=${FT}$ convient, car $F'(x)=${fT}$.`],
     ['La règle','aire = F(b) − F(a) : la valeur en haut moins la valeur en bas.'],
     ['On calcule',`$F(${b})-F(${a})=${Fs(b)}-${Fs(a)}=${F(b)}-${F(a)}=${v}$`],
     ['Sur le dessin',aireFig(fun,{zone:[a,b],labs:[[(a+b)/2,fun((a+b)/2)/2.6,'aire = '+v,'#166534']],x0:-.5,x1:b+1,y0:-1,y1:top,ys:top>12?(top>24?5:2):1,h:210})]],
    ['Trouve une fonction F dont la dérivée est f.','Puis calcule F('+b+') − F('+a+').'],null,{ans:v},
    'L\'aire sous f ≥ 0 entre a et b vaut F(b) − F(a), où F est une primitive de f. Exemple : ∫₀² 2x dx = 2² − 0² = 4.');
}
/* Q3 : intégrale d'une droite qui passe sous l'axe : vert − rouge */
function qSigne(){
  const cc=pk([1,2,3]),bb=cc+pk([1,2,3]),f=x=>x-cc;            // f(x) = x − cc sur [0 ; bb]
  const rouge=cc*cc/2,vert=(bb-cc)*(bb-cc)/2,v=vert-rouge,S=t=>TXT(t);
  const it=item(`Combien vaut $\\displaystyle\\int_{0}^{${bb}}(x-${cc})\\,dx$ ? Aide-toi du dessin : la partie sous l'axe compte en négatif.`,S(v),[S(vert+rouge),S(rouge-vert),S(vert)],
    [['Sous l\'axe (en rouge)',`De 0 à ${cc}, la droite est sous l'axe : un triangle de base ${cc} et de hauteur ${cc}. Aire = ${cc} × ${cc} ÷ 2 = ${S(rouge)}, comptée en négatif.`],
     ['Au-dessus (en vert)',`De ${cc} à ${bb}, un triangle de base ${bb-cc} et de hauteur ${bb-cc}. Aire = ${bb-cc} × ${bb-cc} ÷ 2 = ${S(vert)}.`],
     ['On fait le bilan',`vert − rouge = ${S(vert)} − ${S(rouge)} = ${S(v)}`+(v<0?' : il y a plus de rouge que de vert, l\'intégrale est négative.':v===0?' : les deux parties se compensent exactement.':'.')],
     ['Vérification par une primitive',`$F(x)=\\dfrac{x^2}{2}-${cc===1?'':cc}x$ : $F(${bb})-F(0)=${S(bb*bb/2).replace(',','{,}')}-${cc*bb}=${S(v).replace(',','{,}').replace('−','-')}$ ✅`]],
    ['Repère où la droite coupe l\'axe : en x = '+cc+'.','Calcule l\'aire de chaque triangle, puis fais vert − rouge.'],
    aireFig(f,{zone:[0,bb],x0:-.5,x1:bb+.5,y0:-cc-.6,y1:Math.max(bb-cc,1)+.6,h:200}),null,
    '∫ compte l\'aire au-dessus de l\'axe en positif et l\'aire sous l\'axe en négatif : intégrale = aire verte − aire rouge.');
  it.errs=['Tu as additionné les deux aires : la partie rouge, sous l\'axe, compte en négatif.','Signe inversé : c\'est vert − rouge, pas rouge − vert.','Tu as oublié la partie rouge, sous l\'axe : elle compte en négatif.'];return it;
}

LECONS.push({id:'aire',icon:'🧱',title:'L\'aire sous la courbe',lv:'Tle · intégrales',color:'#059669',
 sum:'Des rectangles de plus en plus fins se glissent sous la courbe : leur total devient l\'intégrale.',
 build:()=>[
  {kind:'hook',fig:aireFig(sq,{rects:rectsOf(sq,0,2,4,'g','#16a34a'),x0:-.4,x1:2.6,y0:-.6,y1:4.6,h:190}),
   html:`<p>L'aire d'un rectangle, c'est facile : largeur × hauteur. Mais l'aire d'une forme <b>courbe</b> ?</p><p>L'idée : remplir la forme avec des rectangles, puis les rendre <b>de plus en plus fins</b>. Leur total se rapproche de l'aire exacte, qu'on appelle l'<b>intégrale</b>. Essaie. 🧱</p>`},
  {kind:'play',text:'Étape 1 sur 4 · des rectangles sous la courbe de $f(x)=x^2$, entre 0 et 2.',mount:mSlider({
    sliders:[{id:'n',label:'rectangles',min:1,max:12,val:2,col:'#16a34a'}],
    draw:v=>aireFig(sq,{rects:rectsOf(sq,0,2,v.n,'g','#16a34a'),x0:-.4,x1:2.6,y0:-.6,y1:4.6,h:220}),
    read:v=>`${v.n} rectangle${v.n>1?'s':''} de largeur ${R2(2/v.n)} · aire totale <b style="color:#16a34a">${R2(sumOf(sq,0,2,v.n,'g'))}</b>`,
    task:'🎯 Coupe plus fin, jusqu\'à ce que le total dépasse 2,3.',goal:v=>sumOf(sq,0,2,v.n,'g')>2.3,got:'Plus de 2,3 !',
    help:'Pousse le curseur presque au maximum.',helpAt:8,
    win:`Plus les rectangles sont <b>fins</b>, moins il reste de blanc sous la courbe : leur total grandit et se rapproche de l'aire exacte, sans jamais la dépasser.`})},
  {kind:'play',text:'Étape 2 sur 4 · coincer l\'aire. En vert, les rectangles sous la courbe ; en orange, ceux qui la dépassent.',mount:mSlider({
    sliders:[{id:'n',label:'rectangles',min:1,max:40,val:2,col:'#f97316'}],
    draw:v=>aireFig(sq,{rects:rectsOf(sq,0,2,v.n,'d','#f97316',true).concat(rectsOf(sq,0,2,v.n,'g','#16a34a')),x0:-.4,x1:2.6,y0:-.6,y1:4.6,h:220}),
    read:v=>`<b style="color:#16a34a">${R2(sumOf(sq,0,2,v.n,'g'))}</b> ≤ aire ≤ <b style="color:#ea580c">${R2(sumOf(sq,0,2,v.n,'d'))}</b> <br><small>écart entre les deux : ${R2(8/v.n)}</small>`,
    task:'🎯 Coince l\'aire dans une fourchette d\'écart inférieur à 0,5.',goal:v=>8/v.n<.5,got:'L\'aire est coincée !',
    help:'L\'écart vaut 8 ÷ (nombre de rectangles). Il en faut plus de 16.',helpAt:8,
    win:`Les deux totaux se rapprochent du même nombre : $\\dfrac83\\approx2{,}67$. C'est l'aire exacte, l'<b>intégrale</b> de $x^2$ entre 0 et 2. On l'écrit $\\displaystyle\\int_0^2x^2\\,dx=\\dfrac83$.`})},
  {kind:'play',text:'Étape 3 sur 4 · le raccourci. Toujours $f(x)=x^2$, de 0 jusqu\'à $b$. Sa primitive est $F(x)=\\dfrac{x^3}{3}$ (car $F\'(x)=x^2$).',mount:mSlider({
    sliders:[{id:'b',label:'b',min:.5,max:3,step:.5,val:1,col:'#059669'}],
    draw:v=>aireFig(sq,{zone:[0,v.b],vl:[[v.b,'#059669']],x0:-.4,x1:3.4,y0:-1,y1:9.5,h:230}),
    read:v=>`aire $=F(${TEX(v.b)})-F(0)=$ <b style="color:#059669">${R2(v.b**3/3)}</b>`,
    task:'🎯 Trouve b pour que l\'aire verte vaille exactement 9.',goal:v=>v.b===3,got:'Aire = 9 !',
    help:'Il faut b³ ÷ 3 = 9, donc b³ = 27.',helpAt:6,
    win:`$\\dfrac{3^3}{3}=\\dfrac{27}{3}=9$ ✅ Plus besoin de rectangles : l'aire entre $a$ et $b$ vaut <b>F(b) − F(a)</b>, avec $F$ une primitive de $f$.`})},
  {kind:'play',text:'Étape 4 sur 4 · sous l\'axe. Ici $f(x)=x-1$, de 0 jusqu\'à $b$. Le vert compte en plus, le rouge en moins.',mount:mSlider({
    sliders:[{id:'b',label:'b',min:.5,max:3,step:.5,val:.5,col:'#e11d48'}],
    draw:v=>aireFig(x=>x-1,{zone:[0,v.b],vl:[[v.b,'#7c3aed']],x0:-.4,x1:3.4,y0:-1.6,y1:2.6,h:210}),
    read:v=>{const r=Math.min(v.b,1)*(1+(1-Math.min(v.b,1)))/2,g=v.b>1?(v.b-1)**2/2:0;return `vert ${R2(g)} − rouge ${R2(r)} = <b style="color:#7c3aed">${R2(g-r)}</b>`;},
    task:'🎯 Trouve b pour que l\'intégrale vaille 0 : autant de vert que de rouge.',goal:v=>v.b===2,got:'Les deux se compensent !',
    help:'Le triangle rouge a une aire de 0,5. Il faut un triangle vert de la même taille.',helpAt:6,
    win:`$\\displaystyle\\int_0^2(x-1)\\,dx=0$ : le triangle vert (0,5) compense le triangle rouge (0,5). Quand la courbe passe <b>sous l'axe</b>, l'intégrale compte cette aire <b>en négatif</b>.`})},
  {kind:'rule',id:'lec-aire',noAlbum:true,num:'🧱',title:'L\'intégrale',fig:aireFig(sq,{zone:[0,2],rects:rectsOf(sq,0,2,8,'g','#16a34a'),x0:-.4,x1:2.6,y0:-.6,y1:4.6,h:190}),
   html:`<div class="legend"><div>$\\displaystyle\\int_a^b f(x)\\,dx$ = l'aire sous la courbe entre $a$ et $b$ <span style="white-space:nowrap">(quand $f\\ge0$).</span></div><div>C'est la limite des sommes de rectangles, quand leur largeur tend vers 0.</div><div>Calcul exact : $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$, avec $F'=f$.</div><div>Sous l'axe, l'aire compte <b>en négatif</b>.</div></div><p class="muted" style="margin-top:8px">Le signe ∫ est un S allongé, celui de « somme » : Leibniz l'a choisi en 1675, car il voyait l'intégrale comme une somme d'une infinité de rectangles minuscules.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qRect()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qPrim()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qSigne()},
 ]});
window.lecItems.qRect=qRect;window.lecItems.qPrim=qPrim;window.lecItems.qSigne=qSigne;

/* =================== SUITE GÉOMÉTRIQUE : on multiplie à chaque pas =================== */
/* dessin : une barre par terme u0…uN, courbe exponentielle en pointillés, ligne cible, étiquettes */
const NB=v=>{const r=Math.round(v*100)/100;return Math.abs(r)>=1e4?TXT(Math.round(r)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'):TXT(r);};
function geomFig(u0,q,o={}){
  const N=o.N??8,W=320,H=o.h||230,pl=30,pr=10,pt=14,pb=24,T=[...Array(N+1)].map((_,n)=>u0*q**n);
  const top=o.ymax||Math.max(...T,o.target||0)*1.12||1,bw=(W-pl-pr)/(N+1);
  const X=n=>pl+bw*n+bw/2,Y=y=>H-pb-Math.min(y,top)/top*(H-pt-pb);
  let s='';const H0='paint-order="stroke" stroke="#fff" stroke-width="3"';
  for(let k=1;k<=4;k++){const y=top*k/4;s+=`<line x1="${pl}" y1="${Y(y)}" x2="${W-pr}" y2="${Y(y)}" stroke="#eeecf5"/>`;}
  T.forEach((v,n)=>{const hl=o.hl!=null&&o.hl===n,col=hl?'#f97316':(o.col||'#c026d3');
    s+=`<rect x="${(X(n)-bw*.36).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(bw*.72).toFixed(1)}" height="${Math.max(0,H-pb-Y(v)).toFixed(1)}" rx="3" fill="${col}" fill-opacity="${hl?.95:.75}"/>`;
    if(v>top)s+=`<text x="${X(n)}" y="${pt+2}" font-size="11" font-weight="900" fill="${col}" text-anchor="middle">↑</text>`;
    if(o.vals&&(N<=8||n%2===0||hl))s+=`<text x="${X(n)}" y="${Math.max(pt+8,Y(v)-5)}" font-size="${N>10?9:10.5}" font-weight="800" fill="${hl?'#c2410c':'#701a75'}" text-anchor="middle" ${H0}>${NB(v)}</text>`;
    if(N<=10||n%2===0)s+=`<text x="${X(n)}" y="${H-pb+15}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="middle">${o.lab?o.lab(n):'u'+String(n).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[c]).join('')}</text>`;});
  if(o.curve){let d='';for(let i=0;i<=120;i++){const x=N*i/120,y=u0*q**x;if(y>top)break;d+=(i?'L':'M')+(pl+bw*x+bw/2).toFixed(1)+' '+Y(y).toFixed(1);}s+=`<path d="${d}" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="5 4"/>`;}
  if(o.target!=null){s+=`<line x1="${pl}" y1="${Y(o.target)}" x2="${W-pr}" y2="${Y(o.target)}" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${pl+2}" y="${Y(o.target)-5}" font-size="11" font-weight="900" fill="#16a34a" ${H0}>${o.tlab||NB(o.target)}</text>`;}
  s+=`<line x1="${pl}" y1="${H-pb}" x2="${W-pr}" y2="${H-pb}" stroke="${INK}" stroke-width="2"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.geomFig=geomFig;
const premiers=(u0,q,k)=>[...Array(k)].map((_,n)=>NB(u0*q**n)).join(' ; ');

/* Q1 : calculer un terme en multipliant */
function qTerme(){
  const q=pk([2,2,3]),u0=pk([1,2,3,5]),n=q===2?rnd(3,5):rnd(2,3),v=u0*q**n,L=[...Array(n+1)].map((_,k)=>u0*q**k);
  const it=item(`Une suite géométrique commence à $u_0=${u0}$, et on multiplie par ${q} à chaque étape. Combien vaut $u_${n}$ ?`,String(v),[String(u0+q*n),String(u0*q*n),String(u0*q**(n-1))],
    [['On multiplie par '+q+' à chaque pas',L.map((x,k)=>k?`× ${q} → ${x}`:`u₀ = ${x}`).join('<br>')],
     ['Avec la formule',`$u_n=u_0\\times q^n$, donc $u_${n}=${u0}\\times${q}^${n}=${u0}\\times${q**n}=${v}$`],
     ['Sur le dessin',geomFig(u0,q,{N:n,vals:true,hl:n,h:190})]],
    ['Écris les termes un par un : u₁ = u₀ × '+q+', u₂ = u₁ × '+q+'…','Formule : uₙ = u₀ × qⁿ.'],null,{ans:v},
    'Suite géométrique : on multiplie par la raison q à chaque pas. uₙ = u₀ × qⁿ.');
  it.errs=[`Ça, c'est une suite arithmétique : on a ajouté ${q} à chaque pas au lieu de multiplier.`,`On n'a pas multiplié par ${q}×${n}, mais ${n} fois de suite par ${q} : c'est ${q} puissance ${n}.`,`Il manque une multiplication : de u₀ à u${'₀₁₂₃₄₅₆₇₈₉'[n]}, il y a ${n} pas.`];return it;
}
/* Q2 : retrouver la raison à partir de deux termes qui se suivent */
function qRaison(){
  const [a,q]=pk([[3,2],[5,3],[4,2.5],[200,.9],[50,1.2],[80,.5],[64,.75],[1000,1.05]]),b=+(a*q).toFixed(4),n=rnd(2,6);
  const it=item(`Dans une suite géométrique, $u_${n}=${TEX(a)}$ et $u_${n+1}=${TEX(b)}$. Quelle est sa raison $q$ ?`,TXT(q),[TXT(+(b-a).toFixed(4)),TXT(+(a/b).toFixed(4)),TXT(+(q+1).toFixed(4))].filter((x,i,A)=>x!==TXT(q)),
    [['La raison, c\'est le multiplicateur',`on passe d'un terme au suivant en multipliant par q : u${'₀₁₂₃₄₅₆₇₈₉'[n+1]} = u${'₀₁₂₃₄₅₆₇₈₉'[n]} × q`],
     ['Donc on divise',`q = ${NB(b)} ÷ ${NB(a)} = ${TXT(q)}`],
     ['Vérification',`${NB(a)} × ${TXT(q)} = ${NB(b)} ✅`+(q<1?` · q < 1 : chaque terme est plus petit que le précédent.`:'')]],
    ['Par quel nombre faut-il multiplier '+NB(a)+' pour obtenir '+NB(b)+' ?','q = terme suivant ÷ terme.'],null,null,
    'Raison d\'une suite géométrique : q = uₙ₊₁ ÷ uₙ (on divise, on ne soustrait pas).');
  it.errs=['Ça, c\'est la différence : elle sert pour une suite arithmétique. Ici on cherche le multiplicateur.','Division à l\'envers : c\'est le terme suivant divisé par le terme d\'avant.','Vérifie : '+NB(a)+' × '+TXT(+(q+1).toFixed(4))+' ne donne pas '+NB(b)+'.'];return it;
}
/* Q3 : augmente ou diminue ? (pourcentages) */
function qSensG(){
  const t=pk([5,10,20,25,50]),up=pk([true,false]),q=+(up?1+t/100:1-t/100).toFixed(2),u0=pk([100,1000,500]);
  const L={u:'<span>Elle <b>augmente</b></span>',d:'<span>Elle <b>diminue</b> vers 0</span>',c:'<span>Elle <b>reste constante</b></span>'};
  const ctx=up?`Un placement de ${NB(u0)} € rapporte ${t} % par an.`:`Une voiture qui vaut ${NB(u0*20)} € perd ${t} % de sa valeur chaque année.`,u=up?u0:u0*20;
  const it=item(`${ctx} Sa valeur année après année forme une suite géométrique. Que fait cette suite ?`,up?L.u:L.d,up?[L.d,L.c]:[L.u,L.c],
    [['La raison',up?`+ ${t} % revient à multiplier par 1 + ${t}/100 = ${TXT(q)}`:`− ${t} % revient à multiplier par 1 − ${t}/100 = ${TXT(q)}`],
     ['On compare q à 1',up?`${TXT(q)} > 1 : chaque année, la valeur grandit.`:`${TXT(q)} est entre 0 et 1 : chaque année, la valeur rétrécit, sans jamais devenir négative.`],
     ['Les premiers termes',premiers(u,q,4)+' …'],
     ['Sur le dessin',geomFig(u,q,{N:8,vals:false,h:180})]],
    ['Transforme le pourcentage en multiplicateur q.','q > 1 : ça augmente ; 0 < q < 1 : ça diminue.'],null,null,
    'Augmenter de t % : × (1 + t/100). Baisser de t % : × (1 − t/100). Si q > 1 la suite augmente, si 0 < q < 1 elle diminue vers 0 (avec u₀ > 0).');
  it.errs=up?['Une hausse de '+t+' % donne q = '+TXT(q)+', plus grand que 1 : la suite monte.','Elle serait constante seulement si q = 1.']:['Une baisse de '+t+' % donne q = '+TXT(q)+', plus petit que 1 : la suite descend.','Elle serait constante seulement si q = 1.'];
  it.order=[L.u,L.d,L.c].map(k=>it.a.indexOf(k));return it;
}

LECONS.push({id:'geom',icon:'🦠',title:'Suite géométrique et exponentielle',lv:'1re · suites',color:'#c026d3',
 sum:'Un curseur pour la raison : la suite explose, s\'éteint ou reste sage.',
 build:()=>[
  {kind:'hook',fig:geomFig(1,2,{N:8,vals:true,h:190}),
   html:`<p>Une bactérie se divise en deux toutes les 20 minutes. Au départ : 1. Puis 2, 4, 8, 16…</p><p>On ne <b>rajoute</b> pas toujours la même quantité : on <b>multiplie</b> toujours par le même nombre. C'est une <b>suite géométrique</b>, et elle peut grandir à une vitesse folle. 🦠</p>`},
  {kind:'play',text:'Étape 1 sur 4 · la raison $q$. On part de $u_0=1$ et on multiplie par $q$ à chaque pas.',mount:mSlider({
    sliders:[{id:'q',label:'q',min:.5,max:3,step:.5,val:1.5,col:'#c026d3'}],
    draw:v=>geomFig(1,v.q,{N:5,vals:true,target:32,tlab:'32',ymax:Math.max(36,v.q**5*1.1)}),
    read:v=>`$u_{n+1}=${TEX(v.q)}\\times u_n$ · ${premiers(1,v.q,6)}`,
    task:'🎯 Fais arriver $u_5$, la dernière barre, pile sur la ligne verte (32).',goal:v=>v.q===2,got:'u₅ = 32 !',
    help:'On multiplie 5 fois par q. Essaie un nombre entier.',helpAt:6,
    win:`Avec $q=2$ : $1\\times2\\times2\\times2\\times2\\times2=2^5=32$. On multiplie $n$ fois par $q$, donc $u_n=q^n$ quand on part de 1.`})},
  {kind:'play',text:'Étape 2 sur 4 · le point de départ $u_0$. La raison reste $q=2$.',mount:mSlider({
    sliders:[{id:'u',label:'u₀',min:1,max:5,val:1,col:'#f97316'}],
    draw:v=>geomFig(v.u,2,{N:3,vals:true,hl:3,target:24,ymax:44,h:210}),
    read:v=>`$u_3=${v.u}\\times2^3=${v.u}\\times8=$ <b style="color:#ea580c">${v.u*8}</b>`,
    task:'🎯 Choisis $u_0$ pour que $u_3$ (la barre orange) vaille 24.',goal:v=>v.u===3,got:'u₃ = 24 !',
    help:'u₃ = u₀ × 8. Quel nombre fois 8 donne 24 ?',helpAt:4,
    win:`La formule générale : $u_n=u_0\\times q^n$. Ici $u_3=3\\times2^3=24$ ✅ Le départ $u_0$ fixe l'échelle, la raison $q$ fixe le rythme.`})},
  {kind:'play',text:'Étape 3 sur 4 · quand $q$ est plus petit que 1. On part de $u_0=8$.',mount:mSlider({
    sliders:[{id:'q',label:'q',min:.25,max:1.75,step:.25,val:1.25,col:'#0284c7'}],
    draw:v=>geomFig(8,v.q,{N:6,vals:true,hl:3,target:1,tlab:'1',ymax:Math.max(9.5,8*v.q**6*1.05),h:220}),
    read:v=>`${premiers(8,v.q,5)} … <b style="color:#0284c7">${v.q>1?'elle augmente':v.q<1?'elle diminue':'elle est constante'}</b>`,
    task:'🎯 Fais descendre $u_3$ (la barre orange) jusqu\'à 1.',goal:v=>v.q===.5,got:'u₃ = 1 !',
    help:'Il faut diviser par 2 à chaque pas, donc multiplier par…',helpAt:6,
    win:`$q=0{,}5$ : on divise par 2 à chaque pas, $8\\to4\\to2\\to1$. Avec $u_0>0$ : si $q>1$ la suite <b>augmente</b>, si $0\\lt q\\lt 1$ elle <b>diminue</b> et se rapproche de 0, si $q=1$ elle ne bouge pas.`})},
  {kind:'play',text:'Étape 4 sur 4 · un vrai placement. 1 000 € rapportent 10 % par an : chaque année, on multiplie par 1,1.',mount:mSlider({
    sliders:[{id:'n',label:'années',min:0,max:12,val:3,col:'#16a34a'}],
    draw:v=>geomFig(1000,1.1,{N:12,hl:v.n,curve:true,target:2000,tlab:'2 000 €',ymax:3300,lab:n=>String(n),h:220}),
    read:v=>`après ${v.n} an${v.n>1?'s':''} : $1000\\times1{,}1^{${v.n}}\\approx$ <b style="color:#16a34a;white-space:nowrap">${NB(Math.round(1000*1.1**v.n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')} €</b>`,
    task:'🎯 Au bout de combien d\'années la somme dépasse-t-elle 2 000 € ?',goal:v=>v.n===8,got:'Doublé en 8 ans !',
    help:'Regarde quand la barre orange passe au-dessus de la ligne verte.',helpAt:6,
    win:`Après 7 ans : environ 1 949 € ; après 8 ans : environ 2 144 €. Les barres suivent la courbe en pointillés de $x\\mapsto1000\\times1{,}1^x$ : une croissance <b>exponentielle</b>. Chaque année rapporte un peu plus que la précédente, car les intérêts rapportent eux aussi.`})},
  {kind:'rule',id:'lec-geom',noAlbum:true,num:'🦠',title:'Suite géométrique',fig:geomFig(1,2,{N:6,vals:true,curve:true,h:180}),
   html:`<div class="legend"><div>On multiplie par la <b>raison</b> $q$ : $u_{n+1}=q\\times u_n$.</div><div>Formule directe : $u_n=u_0\\times q^n$.</div><div>Raison : $q=\\dfrac{u_{n+1}}{u_n}$ (on divise deux termes qui se suivent).</div><div>Avec $u_0>0$ : $q>1$ elle augmente, $0\\lt q\\lt 1$ elle diminue vers 0.</div><div>+ t % par an : $q=1+\\tfrac{t}{100}$.<br>− t % par an : $q=1-\\tfrac{t}{100}$.</div></div><p class="muted" style="margin-top:8px">Sur le dessin : $u_0=1$, $q=2$ : 1 ; 2 ; 4 ; 8 ; 16 ; 32 ; 64. Les barres suivent la courbe de $x\\mapsto2^x$.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qTerme()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qRaison()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qSensG()},
 ]});
window.lecItems.qTerme=qTerme;window.lecItems.qRaison=qRaison;window.lecItems.qSensG=qSensG;

/* =================== LOI BINOMIALE : compter les chemins, voir l'histogramme bouger =================== */
const Cnk=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);};
const bpk=(n,p,k)=>Cnk(n,k)*p**k*(1-p)**(n-k);
/* histogramme de B(n ; p) : barres k = 0…n, barres « hl » en orange */
function binFig(n,p,o={}){
  const W=320,H=o.h||210,pl=12,pr=12,pt=16,pb=22,P=[...Array(n+1)].map((_,k)=>bpk(n,p,k)),top=(o.ymax||Math.max(...P))*1.12,bw=(W-pl-pr)/(n+1);
  const X=k=>pl+bw*k+bw/2,Y=y=>H-pb-y/top*(H-pt-pb),hl=o.hl||[];let s='';
  P.forEach((v,k)=>{const on=hl.includes(k);s+=`<rect x="${(X(k)-bw*.4).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(bw*.8).toFixed(1)}" height="${Math.max(0,H-pb-Y(v)).toFixed(1)}" rx="2" fill="${on?'#f97316':(o.col||'#2563eb')}" fill-opacity="${on?.95:.7}"/>`;
    if(n<=12&&o.vals)s+=`<text x="${X(k)}" y="${Math.max(pt,Y(v)-4)}" font-size="9.5" font-weight="800" fill="${on?'#c2410c':'#1e3a8a'}" text-anchor="middle">${TXT(Math.round(v*1000)/1000)}</text>`;
    if(n<=20||k%5===0)s+=`<text x="${X(k)}" y="${H-pb+14}" font-size="${n>20?9:10}" font-weight="700" fill="#8b86a3" text-anchor="middle">${k}</text>`;});
  if(o.mean){const m=n*p;s+=`<line x1="${X(m)}" y1="${pt-4}" x2="${X(m)}" y2="${H-pb}" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${Math.min(W-30,Math.max(30,X(m)))}" y="${pt+4}" font-size="11" font-weight="900" fill="#16a34a" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">E = ${TXT(Math.round(m*100)/100)}</text>`;}
  s+=`<line x1="${pl}" y1="${H-pb}" x2="${W-pr}" y2="${H-pb}" stroke="${INK}" stroke-width="2"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.binFig=binFig;
/* les 2ⁿ résultats possibles (P = succès), ceux qui ont k succès en orange */
function cheminsFig(n,k){const L=[];for(let m=0;m<2**n;m++){const t=[...Array(n)].map((_,i)=>m>>(n-1-i)&1?'P':'F').join('');L.push(t);}
  const cols=n<=3?4:4,W=320,cw=W/cols,rh=34,H=Math.ceil(L.length/cols)*rh+6;let s='';
  L.forEach((t,i)=>{const on=t.split('').filter(c=>c==='P').length===k,x=(i%cols)*cw+6,y=Math.floor(i/cols)*rh+4;
    s+=`<rect x="${x}" y="${y}" width="${cw-12}" height="${rh-8}" rx="8" fill="${on?'#ffedd5':'#f1f5f9'}" stroke="${on?'#f97316':'#cbd5e1'}" stroke-width="${on?2.5:1}"/><text x="${x+(cw-12)/2}" y="${y+18}" font-size="14" font-weight="900" fill="${on?'#c2410c':'#94a3b8'}" text-anchor="middle" letter-spacing="2">${t}</text>`;});
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;}
const FR=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x,d=g(a,b);return b/d===1?String(a/d):`\\dfrac{${a/d}}{${b/d}}`;};

/* Q1 : l'espérance n × p */
function qEsp(){
  const [n,p,ctx]=pk([[20,.5,'On lance 20 fois une pièce équilibrée. X compte les Pile.'],[60,1/6,'On lance 60 fois un dé. X compte les 6.'],[50,.2,'Un tireur touche la cible 1 fois sur 5. Il tire 50 fois ; X compte les tirs réussis.'],[200,.1,'10 % des graines ne germent pas. On en sème 200 ; X compte celles qui ne germent pas.'],[30,.3,'Un QCM : 30 questions ; un élève a 30 % de chances de répondre juste à chacune. X compte ses bonnes réponses.']]),E=Math.round(n*p);
  const ps=p===1/6?'1/6':TXT(p);
  const it=item(`${ctx} Combien de succès obtient-on en moyenne, c'est-à-dire combien vaut l'espérance $E(X)$ ?`,String(E),[String(Math.round(n*(1-p))),String(Math.round(n*p*(1-p)*100)/100).replace('.',','),String(n)],
    [['La loi',`n = ${n} essais indépendants, succès de probabilité p = ${ps} : X suit la loi binomiale B(${n} ; ${ps})`],
     ['La formule','E(X) = n × p'],['On calcule',`${n} × ${ps} = ${E}`],
     ['Sur le dessin',`les barres se regroupent autour de ${E}.`+binFig(n,p,{mean:true,h:170})]],
    ['Multiplie le nombre d\'essais par la probabilité de succès.','E(X) = n × p.'],null,{ans:E},
    'Si X suit B(n ; p), alors E(X) = n × p : en moyenne, la proportion p des n essais réussit.');
  it.errs=['Ça, c\'est le nombre moyen d\'échecs : n × (1 − p).','Ça, c\'est la variance n × p × (1 − p), pas l\'espérance.','On ne réussit pas tous les essais : il faut multiplier par p.'];return it;
}
/* Q2 : P(X = k) en comptant les chemins (pièce équilibrée) */
function qProbaK(){
  const n=pk([3,4]),k=rnd(1,n-1),c=Cnk(n,k),T=2**n;
  const it=item(`On lance ${n} fois une pièce équilibrée. Quelle est la probabilité d'obtenir exactement ${k} Pile ?`,FR(c,T),[FR(1,T),FR(k,n),FR(c,n)],
    [['Tous les résultats',`${n} lancers à 2 issues : 2${'⁰¹²³⁴'[n]} = ${T} résultats, tous de probabilité 1/${T}`],
     ['Ceux qui ont '+k+' Pile',`il y en a C(${n} ; ${k}) = ${c} (en orange)`+cheminsFig(n,k)],
     ['Donc',`$P(X=${k})=${c}\\times\\dfrac{1}{${T}}=${FR(c,T)}$`]],
    ['Écris tous les résultats possibles (PPF, PFP…) et compte ceux qui ont '+k+' Pile.','Chaque résultat a la même probabilité 1/'+T+'.'],null,null,
    'P(X = k) = C(n ; k) × pᵏ × (1 − p)ⁿ⁻ᵏ : nombre de chemins avec k succès × probabilité d\'un chemin.');
  it.errs=['Ça, c\'est la probabilité d\'UN seul chemin. Il y en a '+c+' qui donnent '+k+' Pile.','La proportion '+k+'/'+n+' n\'est pas une probabilité de la loi binomiale.','Il faut diviser par le nombre total de résultats, '+T+', pas par '+n+'.'];return it;
}
/* Q3 : au moins un succès = 1 − aucun */
function qAuMoins(){
  const [p,n]=pk([[.1,2],[.1,3],[.5,3],[.2,2],[.5,2],[.3,2]]),q=1-p,v=Math.round((1-q**n)*1000)/1000;
  const it=item(`Un ticket à gratter est gagnant avec une probabilité de ${TXT(p)}. On en achète ${n}. Quelle est la probabilité d'avoir au moins un ticket gagnant ?`,TXT(v),[TXT(Math.round(n*p*1000)/1000),TXT(Math.round(p**n*1000)/1000),TXT(Math.round(q**n*1000)/1000)],
    [['Le contraire de « au moins un »','c\'est « aucun » : tous les tickets perdants'],
     ['Aucun gagnant',`chaque ticket perd avec la probabilité 1 − ${TXT(p)} = ${TXT(q)}, et les tickets sont indépendants : ${TXT(q)}${'⁰¹²³'[n]} = ${TXT(Math.round(q**n*1000)/1000)}`],
     ['Donc',`P(au moins un) = 1 − ${TXT(Math.round(q**n*1000)/1000)} = ${TXT(v)}`]],
    ['Calcule plutôt la probabilité qu\'aucun ticket ne gagne.','Au moins un = 1 − aucun.'],null,null,
    'P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)ⁿ.');
  it.errs=['On n\'additionne pas : avec beaucoup de tickets, n × p dépasserait 1. On passe par « aucun ».','Ça, c\'est la probabilité que TOUS les tickets gagnent.','Ça, c\'est la probabilité qu\'aucun ne gagne : il faut faire 1 moins ce nombre.'];return it;
}

LECONS.push({id:'binom',icon:'🎯',title:'La loi binomiale',lv:'Tle · probabilités',color:'#2563eb',
 sum:'Compte les chemins, puis bouge n et p : l\'histogramme se déplace et s\'étale.',
 build:()=>[
  {kind:'hook',fig:binFig(10,.5,{h:170}),html:`<p>On répète la même expérience plusieurs fois, sans qu'un essai influence les autres : 10 lancers de pièce, 50 tirs au but, 200 graines semées…</p><p>Chaque essai est un <b>succès</b> ou un <b>échec</b>. Combien de succès va-t-on obtenir ? Le nombre de succès X suit une <b>loi binomiale</b>. Voyons sa forme. 🎯</p>`},
  {kind:'play',text:'Étape 1 sur 4 · compter les chemins. 3 lancers de pièce : P = Pile, F = Face. Les 8 résultats ont la même probabilité, $\\dfrac18$.',mount:mSlider({
    sliders:[{id:'k',label:'Pile',min:0,max:3,val:0,col:'#f97316'}],
    draw:v=>cheminsFig(3,v.k),
    read:v=>`${v.k} Pile : ${Cnk(3,v.k)} chemin${Cnk(3,v.k)>1?'s':''} sur 8<br>$P(X=${v.k})=\\dfrac{${Cnk(3,v.k)}}{8}$`,
    task:'🎯 Trouve un nombre de Pile qui a le plus de chemins.',goal:v=>v.k===1||v.k===2,got:'3 chemins sur 8 !',
    help:'Fais défiler 0, 1, 2, 3 et compte les cases orange.',helpAt:5,
    win:`1 Pile ou 2 Pile : 3 chemins chacun, donc probabilité $\\dfrac38$. Le nombre de chemins avec $k$ succès parmi $n$ essais s'appelle le <b>coefficient binomial</b> $\\binom{n}{k}$ : ici $\\binom31=\\binom32=3$.`})},
  {kind:'play',text:'Étape 2 sur 4 · la probabilité de succès $p$. On fait $n=10$ essais. Chaque barre donne $P(X=k)$.',mount:mSlider({
    sliders:[{id:'p',label:'p',min:.1,max:.9,step:.1,val:.3,col:'#2563eb'}],
    draw:v=>{const P=[...Array(11)].map((_,k)=>bpk(10,v.p,k)),m=P.indexOf(Math.max(...P));return binFig(10,v.p,{hl:[m],vals:false,ymax:.4,h:200});},
    read:v=>`$p=${TEX(v.p)}$ · barre la plus haute : <b style="color:#ea580c">k = ${(()=>{const P=[...Array(11)].map((_,k)=>bpk(10,v.p,k));return P.indexOf(Math.max(...P));})()}</b>`,
    task:'🎯 Amène la plus haute barre (orange) sur k = 8.',goal:v=>Math.abs(v.p-.8)<1e-9,got:'Le sommet est sur 8 !',
    help:'Pour réussir environ 8 essais sur 10, il faut réussir environ 8 fois sur 10 : p = …',helpAt:6,
    win:`Avec $p=0{,}8$, on réussit en moyenne $10\\times0{,}8=8$ essais : c'est l'<b>espérance</b> $E(X)=np$. Quand $p$ grandit, tout l'histogramme glisse vers la droite.`})},
  {kind:'play',text:'Étape 3 sur 4 · le nombre d\'essais $n$. La pièce est équilibrée : $p=0{,}5$.',mount:mSlider({
    sliders:[{id:'n',label:'n',min:5,max:40,step:5,val:5,col:'#16a34a'}],
    draw:v=>binFig(v.n,.5,{mean:true,h:200}),
    read:v=>`$E(X)=${v.n}\\times0{,}5=${TEX(v.n/2)}$ · écart type $\\sqrt{np(1-p)}\\approx${TEX(Math.round(Math.sqrt(v.n/4)*100)/100)}$`,
    task:'🎯 Règle n pour que l\'espérance (la ligne verte) vaille 15.',goal:v=>v.n===30,got:'E = 15 !',
    help:'E = n × 0,5 : il faut n = 2 × 15.',helpAt:5,
    win:`$30\\times0{,}5=15$ ✅ Plus $n$ est grand, plus l'histogramme s'élargit et prend une forme de <b>cloche</b>, centrée sur $np$. Son étalement se mesure avec l'écart type $\\sqrt{np(1-p)}$.`})},
  {kind:'play',text:'Étape 4 sur 4 · « au moins un ». Un ticket est gagnant avec la probabilité 0,2. On achète $n$ tickets.',mount:mSlider({
    sliders:[{id:'n',label:'tickets',min:1,max:10,val:1,col:'#f97316'}],
    draw:v=>binFig(v.n,.2,{hl:[...Array(v.n)].map((_,i)=>i+1),vals:v.n<=6,ymax:.82,h:200}),
    read:v=>`P(au moins un gagnant) $=1-0{,}8^{${v.n}}\\approx$ <b style="color:#ea580c">${TXT(Math.round((1-.8**v.n)*1000)/1000)}</b>`,
    task:'🎯 Combien de tickets faut-il pour avoir plus d\'une chance sur deux de gagner au moins une fois ?',goal:v=>v.n>=4,got:'Plus de 0,5 !',
    help:'Regarde quand le nombre orange dépasse 0,5.',helpAt:6,
    win:`Avec 3 tickets : $1-0{,}8^3=0{,}488$, pas encore. Avec <b>4</b> : $1-0{,}8^4\\approx0{,}59$. Le calcul passe par le contraire : « au moins un » = 1 − « aucun », et $P(X=0)=0{,}8^n$ (la barre bleue de gauche).`})},
  {kind:'rule',id:'lec-binom',noAlbum:true,num:'🎯',title:'La loi binomiale B(n ; p)',fig:binFig(10,.3,{mean:true,h:170}),
   html:`<div class="legend"><div>$n$ essais indépendants, chacun réussi avec la probabilité $p$ : le nombre de succès $X$ suit $\\mathcal B(n\\,;p)$.</div><div>$P(X=k)=\\binom{n}{k}\\,p^k(1-p)^{n-k}$ : nombre de chemins × probabilité d'un chemin.</div><div>$E(X)=np$ ; écart type $\\sqrt{np(1-p)}$.</div><div>Au moins un succès : $1-(1-p)^n$.</div></div><p class="muted" style="margin-top:8px">Un essai à deux issues s'appelle une épreuve de Bernoulli, du nom de Jacques Bernoulli (Ars Conjectandi, 1713). Sur le dessin : $\\mathcal B(10\\,;0{,}3)$, d'espérance 3.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qEsp()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qProbaK()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qAuMoins()},
 ]});
window.lecItems.qEsp=qEsp;window.lecItems.qProbaK=qProbaK;window.lecItems.qAuMoins=qAuMoins;

/* =================== NOMBRES COMPLEXES : un point dans le plan, sa distance, sa direction =================== */
const cS=v=>{const r=Math.round(v*1000)/1000;return String(r).replace('.',',').replace('-','−');};
/* a + bi écrit proprement : « 3 + 2i », « −i », « 2 », « 1 − i » (texte) ou en LaTeX */
function cTxt(a,b){if(!b)return cS(a);const bi=(Math.abs(b)===1?'':cS(Math.abs(b)))+'i';if(!a)return (b<0?'−':'')+bi;return cS(a)+(b<0?' − ':' + ')+bi;}
function cTex(a,b){return cTxt(a,b).replace(/−/g,'-').replace(/ /g,'').replace(/(\d),(\d)/g,'$1{,}$2');}
const argDeg=(a,b)=>Math.round(Math.atan2(b,a)*180/Math.PI*10)/10;
function argRad(d){if(!d)return '0';const n=Math.abs(d);return (d<0?'-':'')+(n%15===0?radF(n):'');}
const modTex=(a,b)=>{const s=a*a+b*b,r=Math.sqrt(s);if(Number.isInteger(r))return String(r);for(let k=Math.floor(Math.sqrt(s));k>1;k--)if(s%(k*k)===0)return k+'\\sqrt{'+s/(k*k)+'}';return '\\sqrt{'+s+'}';};
/* le plan complexe : axes réel / imaginaire, point M, options pour le module, l'angle, d'autres points */
function cplxFig(a,b,o={}){
  const R=o.R||5,W=320,H=o.h||215,p=18,u=(W-2*p)/(2*R),cx=W/2,cy=H/2,ry=(H/2-p)/u;
  const X=x=>cx+x*u,Y=y=>cy-y*u,st=R>6?2:1;let s='';const H0='paint-order="stroke" stroke="#fff" stroke-width="3"';
  for(let x=-Math.floor(R);x<=R;x++)if(x%st===0)s+=`<line x1="${X(x)}" y1="${Y(ry)}" x2="${X(x)}" y2="${Y(-ry)}" stroke="#eeecf5"/>`;
  for(let y=-Math.floor(ry);y<=ry;y++)if(y%st===0)s+=`<line x1="${X(-R)}" y1="${Y(y)}" x2="${X(R)}" y2="${Y(y)}" stroke="#eeecf5"/>`;
  s+=`<line x1="${X(-R)}" y1="${cy}" x2="${X(R)}" y2="${cy}" stroke="${INK}" stroke-width="2"/><line x1="${cx}" y1="${Y(ry)}" x2="${cx}" y2="${Y(-ry)}" stroke="${INK}" stroke-width="2"/>`;
  let lab='';for(let x=-Math.floor(R)+1;x<R;x++)if(x&&x%st===0)lab+=`<text x="${X(x)}" y="${cy+13}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="middle" ${H0}>${cS(x)}</text>`;
  for(let y=-Math.floor(ry)+1;y<ry;y++)if(y&&y%st===0)lab+=`<text x="${cx-5}" y="${Y(y)+3.5}" font-size="10" font-weight="700" fill="#8b86a3" text-anchor="end" ${H0}>${y===1?'i':y===-1?'−i':cS(y)+'i'}</text>`;
  lab+=`<text x="${W-4}" y="${cy-6}" font-size="10" font-weight="800" fill="${INK}" text-anchor="end" ${H0}>réels</text><text x="${cx+6}" y="${p-4}" font-size="10" font-weight="800" fill="${INK}" ${H0}>imaginaires</text>`;
  s+=lab;
  (o.targets||[]).forEach(([x,y])=>s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="none" stroke="#e11d48" stroke-width="3"/>`);
  if(o.ray!=null){const t=o.ray*Math.PI/180;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(t)*R*u*1.6}" y2="${cy-Math.sin(t)*R*u*1.6}" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="7 5"/>`;}
  const on=a||b;
  if(o.proj&&on){s+=`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(a)}" y2="${cy}" stroke="#0284c7" stroke-width="${o.tri?3:2}" stroke-dasharray="${o.tri?'':'5 4'}"/><line x1="${X(a)}" y1="${Y(b)}" x2="${cx}" y2="${Y(b)}" stroke="#f97316" stroke-width="2" stroke-dasharray="5 4"/>`;
    if(o.tri){s+=`<line x1="${cx}" y1="${cy}" x2="${X(a)}" y2="${cy}" stroke="#f97316" stroke-width="3"/>`;if(a&&b){const sx=a>0?-1:1,sy=b>0?1:-1;s+=`<path d="M${X(a)+sx*8} ${cy} L${X(a)+sx*8} ${cy-sy*8} L${X(a)} ${cy-sy*8}" fill="none" stroke="${INK}" stroke-width="1.3"/>`;}
      if(a)s+=`<text x="${(cx+X(a))/2}" y="${cy+(b>=0?26:-7)}" font-size="12" font-weight="900" fill="#ea580c" text-anchor="middle" ${H0}>${cS(Math.abs(a))}</text>`;
      if(b)s+=`<text x="${X(a)+(a>=0?6:-6)}" y="${(cy+Y(b))/2+4}" font-size="12" font-weight="900" fill="#0284c7" text-anchor="${a>=0?'start':'end'}" ${H0}>${cS(Math.abs(b))}</text>`;}}
  if(o.arc&&on){const d=argDeg(a,b),t=d*Math.PI/180,r0=Math.min(34,Math.hypot(a,b)*u*.6+10),x2=cx+r0*Math.cos(t),y2=cy-r0*Math.sin(t),large=Math.abs(d)>180?1:0,sw=d>=0?0:1;
    s+=Math.abs(d)>=179.9?`<path d="M${cx+r0} ${cy} A${r0} ${r0} 0 0 0 ${cx-r0} ${cy}" fill="none" stroke="#16a34a" stroke-width="3"/>`:`<path d="M${cx+r0} ${cy} A${r0} ${r0} 0 ${large} ${sw} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#16a34a" stroke-width="3"/>`;
    const tm=t/2,lr=r0+13;s+=`<text x="${(cx+lr*Math.cos(tm)).toFixed(1)}" y="${(cy-lr*Math.sin(tm)+4).toFixed(1)}" font-size="12" font-weight="900" fill="#16a34a" text-anchor="middle" ${H0}>θ</text>`;}
  if(o.seg!==false&&on&&(o.mod||o.arc||o.seg))s+=`<line x1="${cx}" y1="${cy}" x2="${X(a)}" y2="${Y(b)}" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round"/>`;
  if(o.mod&&on){const mx=(cx+X(a))/2,my=(cy+Y(b))/2,nx=-b,ny=-a,nn=Math.hypot(nx,ny)||1;s+=`<text x="${(mx+nx/nn*14).toFixed(1)}" y="${(my+ny/nn*14+4).toFixed(1)}" font-size="12" font-weight="900" fill="#7c3aed" text-anchor="middle" ${H0}>${o.mod===true?'|z|':o.mod}</text>`;}
  (o.pts||[]).forEach(([x,y,col,l])=>{s+=`<line x1="${cx}" y1="${cy}" x2="${X(x)}" y2="${Y(y)}" stroke="${col}" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/><circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${col}" stroke="#fff" stroke-width="2"/>`;
    if(l)s+=`<text x="${X(x)+(x>=0?9:-9)}" y="${Y(y)+(y>=0?-8:16)}" font-size="12" font-weight="900" fill="${col}" text-anchor="${x>=0?'start':'end'}" ${H0}>${l}</text>`;});
  if(o.M!==false){s+=`<circle cx="${X(a)}" cy="${Y(b)}" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2.5"/>`;
    const L=o.lab===undefined?'M':o.lab,lw=String(L).length*7.6;if(L)s+=`<text x="${a>=0?Math.min(W-4-lw,X(a)+10):Math.max(4+lw,X(a)-10)}" y="${Math.max(12,Math.min(H-4,Y(b)+(b>=0?-9:18)))}" font-size="13" font-weight="900" fill="#7c3aed" text-anchor="${a>=0?'start':'end'}" ${H0}>${L}</text>`;}
  return `<svg viewBox="0 0 ${W} ${H}" class="fig">${s}</svg>`;
}
window.cplxFig=cplxFig;

/* Q1 : lire le point sur le dessin */
function qPoint(){
  let a,b;do{a=pk([-4,-3,-2,-1,1,2,3,4]);b=pk([-3,-2,-1,1,2,3]);}while(Math.abs(a)===Math.abs(b));
  const T=(x,y)=>'$'+cTex(x,y)+'$',side=a>0?'à droite':'à gauche',up=b>0?'au-dessus':'au-dessous';
  const it=item('Quel nombre complexe correspond au point M du dessin ?',T(a,b),[T(b,a),T(a,-b),T(-a,b)],
    [['Horizontalement',`M est ${side} de O, à ${cS(a)} sur l'axe des réels : partie réelle a = ${cS(a)}`],
     ['Verticalement',`M est ${up} de l'axe des réels, à la hauteur ${cS(b)} : partie imaginaire b = ${cS(b)}`],
     ['Donc',`z = a + bi = $${cTex(a,b)}$`+cplxFig(a,b,{proj:true,lab:'M',h:245})]],
    ['Lis d\'abord l\'abscisse (de gauche à droite), puis l\'ordonnée (de bas en haut).','z = a + bi : a se lit sur l\'axe horizontal, b sur l\'axe vertical.'],
    cplxFig(a,b,{lab:'M',h:245}),null,
    'Le point M(a ; b) représente z = a + bi : abscisse = partie réelle, ordonnée = partie imaginaire.');
  it.errs=['Tu as inversé : la partie réelle se lit sur l\'axe horizontal, la partie imaginaire sur l\'axe vertical.',`M est ${up} de l'axe des réels : la partie imaginaire est ${b>0?'positive':'négative'}.`,`M est ${side} de l'axe vertical : la partie réelle est ${a>0?'positive':'négative'}.`];return it;
}
/* Q2 : le module (triangle rectangle et Pythagore) */
function qModule(){
  const [p,q]=pk([[3,4],[4,3],[6,8],[8,6]]),a=p*pk([1,-1]),b=q*pk([1,-1]),m=Math.hypot(a,b);
  const fits=Math.abs(a)<=4&&Math.abs(b)<=4,fig=cplxFig(a,b,{proj:true,tri:true,mod:'|z| = '+m,lab:'M',R:fits?5:10,h:fits?220:250});
  const steps=a&&b?[['Le dessin',`le point M(${cS(a)} ; ${cS(b)}), O et le pied de M sur l'axe réel forment un triangle rectangle de côtés ${cS(Math.abs(a))} et ${cS(Math.abs(b))}`+fig],
     ['Pythagore',`$|z|=\\sqrt{a^2+b^2}=\\sqrt{${a<0?'('+a+')':a}^2+${b<0?'('+b+')':b}^2}=\\sqrt{${a*a}+${b*b}}=\\sqrt{${a*a+b*b}}$`],
     ['Donc',`|z| = ${m} : M est à ${m} unités de O`]]
    :[['Sur un axe',`le point M est sur l'axe des ${a?'réels':'imaginaires'}, à ${m} de O`+fig],['Donc',`|z| = ${m} (une distance n'est jamais négative)`]];
  const it=item(`Quel est le module de $z=${cTex(a,b)}$, c'est-à-dire la distance entre O et le point M ?`,String(m),[String(Math.abs(a)+Math.abs(b)),String(a*a+b*b),String(Math.abs(a-b)||m+1)],steps,
    ['Place M(a ; b) et trace le triangle rectangle sous OM.','|z| = √(a² + b²).'],null,{ans:m},
    'Module de z = a + bi : |z| = √(a² + b²), la distance OM. Les signes de a et b ne changent rien, car on les met au carré.');
  return it;
}
/* Q3 : l'argument (l'angle entre l'axe des réels et OM) */
const ARGS=[['1',1,0,0],['i',0,1,90],['-1',-1,0,180],['-i',0,-1,-90],['2i',0,2,90],['-3',-3,0,180],
 ['1+i',1,1,45,'\\sqrt2','\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt2}{2}'],['-1+i',-1,1,135,'\\sqrt2','-\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt2}{2}'],
 ['-1-i',-1,-1,-135,'\\sqrt2','-\\dfrac{\\sqrt2}{2}','-\\dfrac{\\sqrt2}{2}'],['1-i',1,-1,-45,'\\sqrt2','\\dfrac{\\sqrt2}{2}','-\\dfrac{\\sqrt2}{2}'],
 ['2+2i',2,2,45,'2\\sqrt2','\\dfrac{2}{2\\sqrt2}=\\dfrac{\\sqrt2}{2}','\\dfrac{\\sqrt2}{2}'],['-3+3i',-3,3,135,'3\\sqrt2','\\dfrac{-3}{3\\sqrt2}=-\\dfrac{\\sqrt2}{2}','\\dfrac{3}{3\\sqrt2}=\\dfrac{\\sqrt2}{2}'],
 ['\\sqrt3+i',Math.sqrt(3),1,30,'2','\\dfrac{\\sqrt3}{2}','\\dfrac12'],['1+\\sqrt3\\,i',1,Math.sqrt(3),60,'2','\\dfrac12','\\dfrac{\\sqrt3}{2}'],['-\\sqrt3+i',-Math.sqrt(3),1,150,'2','-\\dfrac{\\sqrt3}{2}','\\dfrac12']];
const norm=d=>{d=((d%360)+360)%360;return d>180?d-360:d;};
function qArg(){
  const [z,a,b,d,r,c,s]=pk(ARGS),R=x=>'$'+argRad(x)+'$';
  const cand=[[norm(-d),'Ça, c\'est l\'argument du conjugué : le point symétrique par rapport à l\'axe des réels. Regarde le signe de la partie imaginaire.'],
    [norm(180-d),'Ça, c\'est l\'argument du point symétrique par rapport à l\'axe vertical. Regarde le signe de la partie réelle.'],
    [norm(90-d),'Tu as échangé partie réelle et partie imaginaire : l\'angle se mesure à partir de l\'axe des réels (horizontal).'],
    [norm(d+90),'C\'est un quart de tour de trop.'],[norm(d+180),'Ça, c\'est l\'argument de −z, le point opposé.']];
  const seen=new Set([R(d)]),bad=[],errs=[];cand.forEach(([x,e])=>{const k=R(x);if(!seen.has(k)&&bad.length<3){seen.add(k);bad.push(k);errs.push(e);}});
  const fig=cplxFig(a,b,{arc:true,seg:true,lab:'M',R:Math.max(3,Math.abs(a),Math.abs(b))+1.4,h:240});
  const dir=d===0?'vers la droite, sur l\'axe des réels : on ne tourne pas':d===180?'vers la gauche, sur l\'axe des réels : un demi-tour':d===90?'vers le haut, sur l\'axe des imaginaires : un quart de tour dans le sens inverse des aiguilles d\'une montre':'vers le bas, sur l\'axe des imaginaires : un quart de tour dans le sens des aiguilles d\'une montre, donc négatif';
  const steps=r?[['On place le point',`$z=${z}$ donne M(a ; b) ${b>0?'au-dessus':'au-dessous'} de l'axe des réels, ${a>0?'à droite':'à gauche'} de O`+fig],
     ['Le module',`$|z|=${r}$`],['Cosinus et sinus',`$\\cos\\theta=\\dfrac{a}{|z|}=${c}$ et $\\sin\\theta=\\dfrac{b}{|z|}=${s}$`],
     ['L\'angle',`c'est l'angle ${Math.abs(d)}° du cercle trigonométrique${d<0?', compté vers le bas, donc négatif':''} : $\\theta=${argRad(d)}$`]]
    :[['On place le point',`$z=${z}$ : M est ${dir}`+fig],['Donc',`$\\theta=${argRad(d)}$ (soit ${cS(d)}°)`]];
  const it=item(`Quel est l'argument de $z=${z}$ (l'angle entre l'axe des réels et la demi-droite [OM), pris entre $-\\pi$ et $\\pi$) ?`,R(d),bad,steps,
    ['Place le point M et regarde dans quelle direction il est, vu depuis O.','cos θ = a / |z| et sin θ = b / |z|.'],null,null,
    'Argument de z : l\'angle θ de l\'axe des réels vers [OM), compté positif dans le sens inverse des aiguilles d\'une montre. cos θ = a/|z|, sin θ = b/|z|.');
  it.errs=errs;return it;
}

LECONS.push({id:'cplx',icon:'🧭',title:'Les nombres complexes dans le plan',lv:'Tle · nombres complexes',color:'#0d9488',
 sum:'Un nombre devient un point : on mesure sa distance à O et sa direction.',
 build:()=>[
  {kind:'hook',fig:cplxFig(3,2,{proj:true,lab:'3 + 2i',h:210}),
   html:`<p>Sur une règle, chaque nombre réel est un point d'une droite. Mais le nombre $i$, avec $i^2=-1$, n'est nulle part sur cette droite…</p><p>L'idée : ajouter une deuxième direction, vers le haut. Le nombre $z=3+2i$ devient le point qu'on atteint en faisant 3 pas à droite puis 2 pas vers le haut. Chaque nombre complexe est un <b>point du plan</b>. 🧭</p>`},
  {kind:'play',text:'Étape 1 sur 4 · un nombre = un point. $z=a+bi$ : $a$ pas à droite, $b$ pas vers le haut.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-4,max:4,val:1,col:'#f97316'},{id:'b',label:'b',min:-4,max:4,val:-1,col:'#0284c7'}],
    draw:v=>cplxFig(v.a,v.b,{proj:true,lab:cTxt(v.a,v.b),targets:[[-2,3]]}),
    read:v=>`$z=${cTex(v.a,v.b)}$ · point M(${cS(v.a)} ; ${cS(v.b)})`,
    task:'🎯 Place le point du nombre $z=-2+3i$ dans le cercle rouge.',goal:v=>v.a===-2&&v.b===3,got:'z = −2 + 3i !',
    help:'a = −2 (2 pas vers la gauche), b = 3 (3 pas vers le haut).',helpAt:6,
    win:`$-2+3i$, c'est le point M(−2 ; 3). La <b>partie réelle</b> $a$ se lit sur l'axe horizontal (l'axe des réels), la <b>partie imaginaire</b> $b$ sur l'axe vertical. Les réels sont sur l'axe horizontal, les nombres comme $3i$ sur l'axe vertical.`})},
  {kind:'play',text:'Étape 2 sur 4 · le module $|z|$ : la distance entre O et M.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-4,max:4,val:1,col:'#f97316'},{id:'b',label:'b',min:-4,max:4,val:1,col:'#0284c7'}],
    draw:v=>cplxFig(v.a,v.b,{proj:true,tri:true,mod:true,lab:cTxt(v.a,v.b)}),
    read:v=>`$|z|=\\sqrt{${v.a<0?'('+v.a+')':v.a}^2+${v.b<0?'('+v.b+')':v.b}^2}=${modTex(v.a,v.b)}$`+(Number.isInteger(Math.hypot(v.a,v.b))?'':` $\\approx${TEX(Math.round(Math.hypot(v.a,v.b)*100)/100)}$`),
    task:'🎯 Trouve un point hors des axes qui soit pile à 5 de O : $|z|=5$.',goal:v=>v.a&&v.b&&v.a*v.a+v.b*v.b===25,got:'|z| = 5 !',
    help:'Le triangle rectangle 3, 4, 5 : 3² + 4² = 25.',helpAt:8,
    win:v=>`$${cTex(v.a,v.b)}$ : $\\sqrt{${v.a*v.a}+${v.b*v.b}}=\\sqrt{25}=5$ ✅ Le module se calcule avec Pythagore : $|z|=\\sqrt{a^2+b^2}$. Les signes ne comptent pas, car on met au carré : $3+4i$, $-3+4i$, $4-3i$… sont tous à 5 de O, sur un même cercle.`})},
  {kind:'play',text:'Étape 3 sur 4 · l\'argument $\\theta$ : l\'angle entre l\'axe des réels et [OM), la direction de M.',mount:mSlider({
    sliders:[{id:'a',label:'a',min:-4,max:4,val:2,col:'#f97316'},{id:'b',label:'b',min:-4,max:4,val:1,col:'#0284c7'}],
    draw:v=>cplxFig(v.a,v.b,{arc:true,seg:true,lab:cTxt(v.a,v.b),ray:135}),
    read:v=>{if(!v.a&&!v.b)return 'z = 0 : pas de direction, pas d\'argument';const d=argDeg(v.a,v.b),rr=argRad(Math.round(d));return `$\\theta${Number.isInteger(d)?'=':'\\approx'}${TEX(Math.round(d))}^\\circ$`+(Number.isInteger(d)&&rr?` $=${rr}$`:'');},
    task:'🎯 Amène M sur la demi-droite rouge : argument 135°.',goal:v=>v.a<0&&v.b===-v.a,got:'θ = 135° = 3π/4 !',
    help:'En haut à gauche, pile entre les deux axes : il faut b = −a, avec a négatif.',helpAt:8,
    win:v=>`$${cTex(v.a,v.b)}$ a pour argument $135^\\circ=\\dfrac{3\\pi}{4}$. Essaie d'autres points sur la demi-droite : $-1+i$, $-3+3i$… même argument ! L'argument ne dépend que de la <b>direction</b>, le module que de la <b>distance</b>. Sous l'axe des réels, on compte l'angle en négatif : $1-i$ a pour argument $-\\dfrac{\\pi}{4}$.`})},
  {kind:'play',text:'Étape 4 sur 4 · multiplier par $i$. On part de $z=2+i$.',mount:mSlider({
    sliders:[{id:'k',label:'× i',min:0,max:4,val:0,col:'#0d9488'}],
    draw:v=>{const P=[[2,1]];for(let k=1;k<=v.k;k++){const [x,y]=P[k-1];P.push([-y,x]);}const N=['z','iz','i²z','i³z','i⁴z'];
      return cplxFig(P[v.k][0],P[v.k][1],{seg:true,lab:N[v.k],pts:P.slice(0,v.k).map((q,k)=>[q[0],q[1],'#94a3b8',k?N[k]:'z']),R:4,h:200});},
    read:v=>{const P=[[2,1]];for(let k=1;k<=v.k;k++){const [x,y]=P[k-1];P.push([-y,x]);}const [x,y]=P[v.k];return v.k?`${v.k} fois × i : $${cTex(x,y)}$ · module toujours $\\sqrt5$`:`$z=2+i$ · module $\\sqrt5$`;},
    task:'🎯 Combien de fois faut-il multiplier par $i$ pour arriver au point opposé de z, $-2-i$ ?',goal:v=>v.k===2,got:'Un demi-tour !',
    help:'Regarde à chaque fois de combien le point tourne autour de O.',helpAt:4,
    win:`$i\\times(2+i)=2i+i^2=-1+2i$ : le point a tourné d'un quart de tour (90°) autour de O. Deux fois : $i^2z=-z$, un demi-tour. Quatre fois : $i^4=1$, on est revenu au départ. Multiplier par $i$ ajoute $\\dfrac{\\pi}{2}$ à l'argument et ne change pas le module.`})},
  {kind:'rule',id:'lec-cplx',noAlbum:true,num:'🧭',title:'Le plan complexe',fig:cplxFig(2,2,{proj:true,arc:true,mod:'r = |z|',lab:'z = a + bi',R:4,h:200}),
   html:`<div class="legend"><div>$z=a+bi$ est représenté par le point M($a$ ; $b$) : abscisse = partie réelle, ordonnée = partie imaginaire.</div><div>Module : $|z|=OM=\\sqrt{a^2+b^2}$.</div><div>Argument $\\theta$ : l'angle de l'axe des réels vers [OM), avec $\\cos\\theta=\\dfrac{a}{|z|}$ et $\\sin\\theta=\\dfrac{b}{|z|}$ (défini à $2\\pi$ près).</div><div>Forme trigonométrique : $z=|z|(\\cos\\theta+i\\sin\\theta)$.</div><div>Multiplier par $i$ : un quart de tour autour de O.</div></div><p class="muted" style="margin-top:8px">Cette façon de dessiner les nombres complexes a été présentée par le Danois Caspar Wessel en 1797 (publiée en 1799), puis par le Suisse Jean-Robert Argand en 1806. Sur le dessin : $z=2+2i$, $|z|=2\\sqrt2$, $\\theta=\\dfrac{\\pi}{4}$.</p>`},
  {kind:'item',label:'✅ Question 1 sur 3',it:qPoint()},
  {kind:'item',label:'✅ Question 2 sur 3',it:qModule()},
  {kind:'item',label:'✅ Question 3 sur 3',it:qArg()},
 ]});
window.lecItems.qPoint=qPoint;window.lecItems.qModule=qModule;window.lecItems.qArg=qArg;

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
  sheet(`<div class="rcard"><div class="rc-t">🎛️ Leçons à manipuler</div>${LECONS.map(L=>`<button class="lecbtn" onclick="startLecon('${L.id}')"><span>${L.icon}</span><div><b>${L.title}${done[L.id]?' ✅':''}</b><small>${L.lv}</small></div></button>`).join('')}</div>`);
};
const css=document.createElement('style');css.textContent=`.lecbtn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:0;border-radius:16px;padding:12px 14px;margin:6px 0;background:#f5f3ff;cursor:pointer}
.lecbtn>span{font-size:30px}.lecbtn b{display:block;font-size:1.05em;color:#4c1d95}.lecbtn small{display:block;font-weight:800;color:#7c3aed;font-size:.8em}.lecbtn em{display:block;font-style:normal;color:#475569;font-size:.88em;margin-top:2px}`;
document.head.appendChild(css);
})();
