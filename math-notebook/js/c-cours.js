/* =====================================================================
   COURS COMPLETS — une fiche claire par chapitre : l'essentiel, puis chaque
   notion avec son explication en mots, la formule à retenir, un exemple
   résolu et un schéma ; les pièges ; à quoi ça sert ; un peu d'histoire.
   Remplace la fiche précédente du chapitre quand elle existe ici.
   ===================================================================== */
(function(){
const st=document.createElement('style');st.textContent=`
.cr-res{background:#eef2ff;border-radius:14px;padding:12px 14px;margin:10px 0 16px;font-size:16px;line-height:1.5}
.cr-res b{color:#3730a3}
.cr-s{border:1.5px solid #e5e7eb;border-radius:16px;padding:12px 14px 10px;margin:0 0 14px;background:#fff}
.cr-t{font-weight:800;font-size:17px;color:#1e1b4b;margin-bottom:6px;display:flex;gap:8px;align-items:baseline}
.cr-t i{font-style:normal;background:#7c3aed;color:#fff;border-radius:999px;min-width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;flex:none}
.cr-x{font-size:16px;line-height:1.55;color:#1f2937}
.cr-box{border-left:5px solid #16a34a;background:#f0fdf4;border-radius:10px;padding:8px 12px;margin:10px 0;font-size:16px;line-height:1.55}
.cr-box:before{content:'À retenir';display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#15803d;margin-bottom:2px}
.cr-ex{background:#fffbeb;border-radius:10px;padding:8px 12px;margin:8px 0;font-size:15.5px;line-height:1.55}
.cr-ex:before{content:'Exemple';display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#b45309;margin-bottom:2px}
.cr-fig{margin:8px auto 2px;text-align:center}
.cr-fig svg{width:100%;max-width:330px;height:auto}
.cr-cap{font-size:13px;color:#64748b;text-align:center;margin-top:2px}
.cr-pg{background:#fef2f2;border-radius:14px;padding:10px 14px;margin:0 0 14px;font-size:15.5px;line-height:1.5}
.cr-pg ul{margin:6px 0 0;padding-left:20px}.cr-pg li{margin:4px 0}
.cr-h{font-weight:800;font-size:16px;margin:16px 0 6px;color:#1e1b4b}
.cr-p{font-size:15.5px;line-height:1.55;color:#374151}`;document.head.appendChild(st);

/* ---------- petit traceur : fenêtre au choix, courbes, aires, points, segments, textes ---------- */
const NAV='#1e1b4b',VI='#7c3aed',OR='#ea580c',GR='#16a34a',RE='#dc2626',BL='#2563eb';
function plot(o){const W=320,H=o.h||220,[x0,x1]=o.x,[y0,y1]=o.y,pad=18,X=x=>pad+(x-x0)/(x1-x0)*(W-2*pad),Y=y=>H-pad-(y-y0)/(y1-y0)*(H-2*pad);let g='';
  if(o.grid!==false){for(let i=Math.ceil(x0);i<=x1;i++)g+=`<line x1="${X(i)}" y1="${Y(y0)}" x2="${X(i)}" y2="${Y(y1)}" stroke="#f1f5f9"/>`;for(let j=Math.ceil(y0);j<=y1;j++)g+=`<line x1="${X(x0)}" y1="${Y(j)}" x2="${X(x1)}" y2="${Y(j)}" stroke="#f1f5f9"/>`;}
  if(y0<=0&&y1>=0)g+=`<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" stroke="${NAV}" stroke-width="1.6"/>`;
  if(x0<=0&&x1>=0)g+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" stroke="${NAV}" stroke-width="1.6"/>`;
  (o.area||[]).forEach(([f,a,b,c])=>{let d=`M${X(a)} ${Y(0)}`;for(let x=a;x<=b+1e-9;x+=(b-a)/60)d+=`L${X(x).toFixed(1)} ${Y(Math.max(y0,Math.min(y1,f(x)))).toFixed(1)}`;d+=`L${X(b)} ${Y(0)}Z`;g+=`<path d="${d}" fill="${c||VI}" opacity=".22"/>`;});
  (o.ln||[]).forEach(([a,b,c,d,col,dash,w])=>g+=`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col||OR}" stroke-width="${w||2}" ${dash?'stroke-dasharray="6 4"':''}/>`);
  (o.f||[]).forEach(([f,col,a,b,w])=>{a=a==null?x0:a;b=b==null?x1:b;let d='',pen=false;for(let x=a;x<=b+1e-9;x+=(b-a)/240){const y=f(x);if(!isFinite(y)||y<y0-0.5||y>y1+0.5){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}g+=`<path d="${d}" fill="none" stroke="${col||VI}" stroke-width="${w||3}" stroke-linecap="round"/>`;});
  (o.pt||[]).forEach(([x,y,l,col,dx,dy])=>{g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="${col||NAV}"/>`;if(l)g+=`<text x="${X(x)+(dx==null?8:dx)}" y="${Y(y)+(dy==null?-8:dy)}" font-size="12.5" font-weight="700" fill="${col||NAV}">${l}</text>`;});
  (o.tx||[]).forEach(([x,y,t,col,sz,anc])=>g+=`<text x="${X(x)}" y="${Y(y)}" font-size="${sz||12.5}" font-weight="700" fill="${col||OR}" text-anchor="${anc||'middle'}">${t}</text>`);
  return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`;}
/* schéma libre (SVG brut) */
const raw=(w,h,g)=>`<svg viewBox="0 0 ${w} ${h}">${g}</svg>`;
const T=(x,y,t,c,s,a)=>`<text x="${x}" y="${y}" font-size="${s||13}" font-weight="700" fill="${c||NAV}" text-anchor="${a||'middle'}">${t}</text>`;

/* ---------- rendu d'une fiche ---------- */
function render(id,c){const ctx=(window.CTXTS||{})[id]||{},w=(window.WGTS||{})[id]||'';
  let h=`<div class="cr-res">🎯 <b>L'essentiel</b><br>${c.res}</div>`;
  c.s.forEach((x,k)=>{h+=`<div class="cr-s"><div class="cr-t"><i>${k+1}</i><span>${x.t}</span></div><div class="cr-x">${x.x}</div>`;
    if(x.fig)h+=`<div class="cr-fig">${x.fig}</div>${x.cap?`<div class="cr-cap">${x.cap}</div>`:''}`;
    if(x.box)h+=`<div class="cr-box">${x.box}</div>`;if(x.ex)h+=`<div class="cr-ex">${x.ex}</div>`;h+=`</div>`;});
  if(w)h+=`<div class="cr-h">🎛️ À manipuler</div>${w}`;
  if(c.pg)h+=`<div class="cr-pg">⚠️ <b>Les pièges classiques</b><ul>${c.pg.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  if(ctx.use)h+=`<div class="cr-h">🌍 À quoi ça sert ?</div><div class="cr-p">${ctx.use}</div>`;
  if(ctx.hist)h+=`<div class="cr-h">📜 Un peu d'histoire</div><div class="cr-p">${ctx.hist}</div>`;
  h+=`<div class="legend" style="display:none">${c.s.map(x=>`<div>${x.t} : ${(x.box||'').replace(/<[^>]+>/g,'')}</div>`).join('')}</div>`;
  return h;}

const e=Math.exp,ln=Math.log;
const C={
/* ======================= TERMINALE ======================= */
t1:{res:"Une suite a pour <b>limite ℓ</b> quand ses termes finissent par rester aussi près de ℓ qu'on veut. Elle peut aussi tendre vers <b>+∞</b> (dépasser tout nombre), vers <b>−∞</b>, ou n'avoir <b>aucune limite</b>. Pour trouver la limite : on essaie un grand n, on repère le terme qui « gagne », et on s'appuie sur les théorèmes (opérations, comparaison, gendarmes, suites monotones).",
 s:[{t:"Ce que veut dire « uₙ tend vers ℓ »",x:"On calcule les termes pour n de plus en plus grand. S'ils viennent se coller à un nombre ℓ et y restent, ℓ est la limite. Exemple : uₙ = 2 + 1/n donne 3 ; 2,5 ; 2,33 ; … ; 2,01 (n = 100) ; 2,001 (n = 1 000).",
   fig:plot({x:[0,12],y:[0,3.4],ln:[[0,2,12,2,OR,1]],pt:[...Array(11)].map((_,k)=>[k+1,2+1/(k+1),'',VI]),tx:[[11,2.35,'ℓ = 2',OR]]}),cap:"Les points (n ; uₙ) se rapprochent de la droite y = 2 sans la dépasser.",
   box:"lim uₙ = ℓ : à partir d'un certain rang, tous les termes sont dans n'importe quelle « bande » autour de ℓ, aussi fine soit-elle."},
  {t:"Les limites de référence",x:"Presque tous les calculs se ramènent à quelques suites simples.",
   box:"1/n → 0 · 1/n² → 0 · 1/√n → 0<br>n → +∞ · n² → +∞ · √n → +∞<br>qⁿ → 0 si −1 < q < 1 · qⁿ → +∞ si q > 1 · qⁿ n'a pas de limite si q ≤ −1",
   ex:"0,9ⁿ : 0,9 ; 0,81 ; 0,729 ; … ; 0,9¹⁰⁰ ≈ 0,00003 → 0.<br>1,1ⁿ : 1,1¹⁰⁰ ≈ 13 781 → +∞."},
  {t:"Opérations et formes indéterminées",x:"On combine les limites connues : somme, produit, quotient. Ça marche presque toujours… sauf dans 4 cas où le résultat dépend de la situation : ce sont les <b>formes indéterminées</b>. Il faut alors transformer l'écriture, en général en <b>mettant en facteur le terme le plus fort</b>.",
   box:"Formes indéterminées : ∞ − ∞ · 0 × ∞ · ∞/∞ · 0/0",
   ex:"uₙ = n² − 5n : forme ∞ − ∞. On factorise : n²(1 − 5/n). Or n² → +∞ et 1 − 5/n → 1, donc uₙ → +∞.<br>vₙ = (3n + 1)/(n + 2) : on factorise n en haut et en bas : (3 + 1/n)/(1 + 2/n) → 3/1 = 3."},
  {t:"Comparaison et gendarmes",x:"Quand on ne sait pas calculer directement, on <b>coince</b> la suite.",
   fig:plot({x:[0,12],y:[0,4],f:[[n=>2+1/n,BL,1,12,2],[n=>2-1/n,BL,1,12,2]],pt:[...Array(11)].map((_,k)=>{const n=k+1;return [n,2+Math.sin(n*1.7)/n,'',VI];}),ln:[[0,2,12,2,OR,1]],tx:[[6,3.3,'2 + 1/n',BL],[6,0.9,'2 − 1/n',BL]]}),cap:"La suite (points violets) est coincée entre deux suites qui tendent vers 2 : elle tend vers 2.",
   box:"Gendarmes : si vₙ ≤ uₙ ≤ wₙ et si vₙ et wₙ tendent vers la même limite ℓ, alors uₙ → ℓ.<br>Comparaison : si uₙ ≥ vₙ et vₙ → +∞, alors uₙ → +∞.",
   ex:"uₙ = 3 + (−1)ⁿ/n : on a 3 − 1/n ≤ uₙ ≤ 3 + 1/n, les deux bornes tendent vers 3, donc uₙ → 3."},
  {t:"Suites monotones",x:"Une suite qui <b>monte</b> et qui reste <b>sous un plafond</b> ne peut que s'approcher d'une limite (pas forcément du plafond). Une suite qui monte sans plafond tend vers +∞.",
   box:"Croissante et majorée ⟹ converge. Décroissante et minorée ⟹ converge.<br>Croissante et non majorée ⟹ tend vers +∞.",
   ex:"uₙ = 1 − 1/n monte (0 ; 0,5 ; 0,67…) et reste sous 1 : elle converge (vers 1)."}],
 pg:["Une suite croissante ne tend pas forcément vers +∞ : 1 − 1/n monte mais tend vers 1.","« ∞ − ∞ » ne vaut pas 0 : n² − n → +∞, alors que n − n² → −∞.","qⁿ avec q négatif : (−1)ⁿ saute entre −1 et 1, pas de limite ; (−0,5)ⁿ → 0 quand même."]},

t2:{res:"Même idée que pour les suites, mais x peut aussi s'approcher d'un nombre a. On cherche vers quoi va f(x) quand x devient très grand (+∞), très négatif (−∞), ou se rapproche d'une valeur interdite. Une limite finie à l'infini donne une <b>asymptote horizontale</b> ; une limite infinie en a donne une <b>asymptote verticale</b>.",
 s:[{t:"Limite en +∞ ou −∞, asymptote horizontale",x:"f(x) = 2 + 1/x : pour x = 10 on trouve 2,1 ; x = 100 : 2,01 ; x = 1 000 : 2,001. f(x) se rapproche de 2 : la courbe vient se coller à la droite y = 2.",
   fig:plot({x:[-1,8],y:[-1,5],f:[[x=>2+1/x,VI,0.25,8]],ln:[[-1,2,8,2,OR,1]],tx:[[6.5,2.45,'y = 2',OR]]}),cap:"La courbe se rapproche de la droite y = 2 : asymptote horizontale.",
   box:"Si lim f(x) = c quand x → +∞ (ou −∞), la droite y = c est asymptote horizontale."},
  {t:"Limite en a, asymptote verticale",x:"f(x) = 1/(x − 3) : près de x = 3, on divise par presque 0. Pour x = 3,1 : 10 ; x = 3,01 : 100 ; x = 3,001 : 1 000. Ça explose : la courbe longe la droite verticale x = 3.",
   fig:plot({x:[0,6],y:[-5,5],f:[[x=>1/(x-3),VI,0,2.9],[x=>1/(x-3),VI,3.1,6]],ln:[[3,-5,3,5,GR,1]],tx:[[3.9,4.3,'x = 3',GR]]}),cap:"À droite de 3 la courbe monte vers +∞, à gauche elle descend vers −∞.",
   box:"Si f(x) → +∞ ou −∞ quand x → a, la droite x = a est asymptote verticale. On cherche a là où le dénominateur s'annule."},
  {t:"Les limites de référence",x:"",box:"En +∞ : 1/x → 0 · x² → +∞ · √x → +∞ · eˣ → +∞ · ln x → +∞<br>En −∞ : eˣ → 0 · x² → +∞ · x³ → −∞<br>En 0 (x > 0) : 1/x → +∞ · ln x → −∞",
   fig:plot({x:[-4,4],y:[-3,5],f:[[e,VI],[x=>ln(x),BL,0.02,4]],tx:[[1.9,4.6,'eˣ',VI],[3.5,1.7,'ln x',BL]]}),cap:"eˣ s'écrase sur l'axe à gauche ; ln x plonge vers −∞ près de 0."},
  {t:"Fractions rationnelles en ±∞",x:"Pour un quotient de polynômes, en +∞ ou −∞, seuls les <b>termes de plus haut degré</b> comptent (on factorise, comme pour les suites).",
   box:"lim (a xⁿ + …)/(b xᵐ + …) = lim (a xⁿ)/(b xᵐ)",
   ex:"(2x² + 3)/(x² + 1) → 2x²/x² = 2.<br>(x + 5)/(x² − 1) → x/x² = 1/x → 0.<br>(x³ − x)/(4x + 1) → x³/(4x) = x²/4 → +∞."},
  {t:"Croissances comparées et composition",x:"Quand deux fonctions « explosent », c'est la plus rapide qui gagne : l'exponentielle bat toutes les puissances, qui battent le logarithme. Pour une fonction composée f(g(x)), on cherche d'abord où va g(x), puis où va f quand on s'approche de ce point.",
   box:"eˣ/x → +∞ · x eˣ → 0 (en −∞) · ln x / x → 0 · x ln x → 0 (en 0)<br>Composition : si g(x) → b et f(X) → c quand X → b, alors f(g(x)) → c.",
   ex:"e^(−x²) en +∞ : −x² → −∞ et eˣ → 0 en −∞, donc e^(−x²) → 0."}],
 pg:["1/(x + 2) : le dénominateur s'annule en x = −2, pas en 2.","eˣ n'est jamais négative : en −∞ elle tend vers 0, pas vers −∞.","Pour 1/x en 0, il faut préciser le côté : +∞ à droite, −∞ à gauche."]},

t3:{res:"Une fonction est <b>continue</b> sur un intervalle si sa courbe se trace sans lever le crayon. Conséquence majeure, le <b>théorème des valeurs intermédiaires</b> : une fonction continue qui va de f(a) à f(b) passe par toutes les valeurs entre les deux. C'est l'outil pour prouver qu'une équation f(x) = k a une solution, et pour l'encadrer.",
 s:[{t:"Continuité",x:"Continue = pas de saut, pas de trou. Toutes les fonctions usuelles (polynômes, eˣ, ln, √, quotients là où le dénominateur ne s'annule pas) sont continues sur leur ensemble de définition. Une fonction dérivable est continue ; l'inverse est faux (|x| fait une pointe en 0).",
   fig:raw(320,120,`<path d="M10 95 C60 90 90 30 150 40" fill="none" stroke="${VI}" stroke-width="3"/>${T(80,112,'continue',GR)}<path d="M180 95 L240 95" stroke="${VI}" stroke-width="3"/><circle cx="240" cy="95" r="4" fill="#fff" stroke="${VI}" stroke-width="2"/><path d="M240 45 L310 45" stroke="${VI}" stroke-width="3"/><circle cx="240" cy="45" r="4" fill="${VI}"/>${T(250,112,'saut : pas continue',RE)}`),
   box:"f continue en a : f(x) → f(a) quand x → a. Dérivable ⟹ continue."},
  {t:"Le théorème des valeurs intermédiaires (TVI)",x:"Si f est continue sur [a ; b], elle prend toutes les valeurs entre f(a) et f(b). En particulier, si f(a) et f(b) sont de signes contraires, f s'annule au moins une fois entre a et b.",
   fig:plot({x:[-0.5,5],y:[-3,4],f:[[x=>-2+5*(x/4)*(x/4)*(3-2*(x/4))-0.6*Math.sin(2*x),VI,0,4]],pt:[[0,-2,'f(a) < 0',RE,6,14],[4,3,'f(b) > 0',GR,-60,-6]],ln:[[-0.5,0,5,0,NAV,0,1]],tx:[[2.3,0.9,'elle coupe l\'axe',OR]]}),cap:"Pour passer de sous l'axe à au-dessus sans lever le crayon, la courbe doit couper l'axe.",
   box:"f continue sur [a ; b] et k entre f(a) et f(b) ⟹ il existe au moins un c dans [a ; b] avec f(c) = k."},
  {t:"Une seule solution : ajouter la stricte monotonie",x:"Le TVI dit « au moins une ». Si en plus f est <b>strictement croissante</b> (ou décroissante), elle ne peut pas repasser par la même valeur : la solution est <b>unique</b>.",
   box:"f continue et strictement monotone sur [a ; b], k entre f(a) et f(b) ⟹ f(x) = k a exactement une solution.",
   ex:"f(x) = x³ + x − 1 sur [0 ; 1] : f(0) = −1, f(1) = 1, et f est strictement croissante (f'(x) = 3x² + 1 > 0). Une seule solution, entre 0 et 1."},
  {t:"Encadrer la solution : la dichotomie",x:"On coupe l'intervalle en deux, on calcule f au milieu, et on garde la moitié où le signe change. À chaque étape, l'encadrement est deux fois plus fin.",
   fig:raw(320,90,`<line x1="20" y1="50" x2="300" y2="50" stroke="${NAV}" stroke-width="2.5"/><rect x="160" y="40" width="130" height="20" rx="6" fill="#fed7aa"/>${[[30,'0','−',RE],[160,'0,5','−',RE],[290,'1','+',GR]].map(([x,l,s,c])=>`<line x1="${x}" y1="42" x2="${x}" y2="58" stroke="${NAV}" stroke-width="2.5"/>${T(x,78,l,NAV,14)}<circle cx="${x}" cy="20" r="13" fill="${c===RE?'#fee2e2':'#dcfce7'}"/>${T(x,26,s,c,18)}`).join('')}`),cap:"Le signe change entre 0,5 et 1 : on garde [0,5 ; 1].",
   ex:"x³ + x − 1 : f(0,5) = 0,125 + 0,5 − 1 = −0,375 < 0, f(1) = 1 > 0 : la solution est dans [0,5 ; 1]."}],
 pg:["Même signe aux bornes ne veut pas dire « pas de solution » : x² − 1 sur [−2 ; 2].","Sans continuité, rien : un solde bancaire qui saute de −50 € à +200 € n'est jamais passé par 0.","Le TVI dit qu'une solution existe, pas où exactement."]},

t4:{res:"La <b>dérivée</b> f' donne la pente de la courbe ; la <b>dérivée seconde</b> f'' dit comment cette pente évolue. Si la pente augmente (f'' ≥ 0), la courbe est <b>convexe</b>, en forme de bol ; si elle diminue (f'' ≤ 0), elle est <b>concave</b>, en dôme. Le point où la courbe change de forme est un <b>point d'inflexion</b>. Au programme aussi : la dérivée d'une fonction composée.",
 s:[{t:"Dérivée d'une fonction composée",x:"Pour dériver f(u(x)), on dérive « l'extérieur » en gardant l'intérieur, puis on multiplie par la dérivée de l'intérieur.",
   box:"(f(u))' = u' × f'(u)<br>(eᵘ)' = u' eᵘ · (uⁿ)' = n u' uⁿ⁻¹ · (√u)' = u'/(2√u) · (ln u)' = u'/u",
   ex:"(e^(3x))' = 3 e^(3x).<br>((2x + 1)⁵)' = 5 × 2 × (2x + 1)⁴ = 10(2x + 1)⁴."},
  {t:"Convexe, concave",x:"Convexe : la courbe est en bol, elle est <b>au-dessus de ses tangentes</b>, et les pentes augmentent. Concave : en dôme, sous ses tangentes, pentes qui diminuent.",
   fig:plot({x:[-3,3],y:[-0.5,4],f:[[x=>0.8*(x+1.5)**2+0.3,VI,-2.9,-0.1],[x=>3.2-0.8*(x-1.5)**2,BL,0.1,2.9]],ln:[[-2.6,0.3,-0.4,0.3,OR,1],[0.4,3.2,2.6,3.2,OR,1]],tx:[[-1.5,3.7,'convexe (bol)',VI],[1.5,1.2,'concave (dôme)',BL]]}),cap:"Le bol est au-dessus de sa tangente (pointillés), le dôme en dessous.",
   box:"f'' ≥ 0 sur I ⟺ f convexe sur I ⟺ f' croissante sur I.<br>f'' ≤ 0 sur I ⟺ f concave sur I ⟺ f' décroissante sur I."},
  {t:"Point d'inflexion",x:"C'est l'endroit où la courbe passe de bol à dôme (ou l'inverse) : f'' s'y annule <b>en changeant de signe</b>. La courbe y traverse sa tangente.",
   fig:plot({x:[-2.5,2.5],y:[-3,3],f:[[x=>0.4*x*x*x,VI]],ln:[[-2.5,0,2.5,0,OR,1,2]],pt:[[0,0,'inflexion',OR,6,-10]],tx:[[-1.6,-2.4,'concave',BL],[1.6,2.4,'convexe',VI]]}),cap:"x³ : dôme à gauche, bol à droite ; la tangente en 0 est traversée.",
   ex:"f(x) = x³ − 3x² : f'(x) = 3x² − 6x, f''(x) = 6x − 6. f'' s'annule en 1 et change de signe : point d'inflexion en x = 1."},
  {t:"Utiliser la convexité",x:"Une fonction convexe est au-dessus de ses tangentes : ça donne des inégalités sans calcul.",
   box:"eˣ ≥ 1 + x pour tout x (eˣ est convexe, y = 1 + x est sa tangente en 0).<br>ln x ≤ x − 1 pour x > 0 (ln est concave, y = x − 1 est sa tangente en 1).",
   fig:plot({x:[-3,3],y:[-2,5],f:[[e,VI],[x=>1+x,OR,-3,3,2]],tx:[[1.8,4.6,'eˣ',VI],[2.4,2.6,'1 + x',OR]]})}],
 pg:["f'' qui s'annule sans changer de signe (x⁴ en 0) : pas de point d'inflexion.","Ne pas confondre : le signe de f' donne le sens de variation, le signe de f'' donne la forme.","(e^(3x))' n'est pas e^(3x) : il faut multiplier par la dérivée de 3x, soit 3."]},

t5:{res:"<b>ln x</b> est l'exposant qu'il faut mettre sur e pour obtenir x : ln x = a ⟺ x = eᵃ. Le logarithme <b>transforme les produits en sommes</b> et fait « descendre » les exposants. Il n'existe que pour x > 0, il est croissant, vaut 0 en 1, et grandit très lentement.",
 s:[{t:"Définition",x:"ln et exp se défont l'un l'autre. ln 1 = 0 car e⁰ = 1 ; ln e = 1 ; ln(e³) = 3.",
   fig:plot({x:[-3,5],y:[-3,5],f:[[e,VI],[x=>ln(x),BL,0.02,5],[x=>x,'#94a3b8',-3,5,1.5]],tx:[[1.9,4.6,'eˣ',VI],[4.2,1.9,'ln x',BL],[4.2,4.6,'y = x','#94a3b8']]}),cap:"Les courbes de exp et ln sont symétriques par rapport à la droite y = x.",
   box:"Pour x > 0 : ln x = a ⟺ x = eᵃ · e^(ln x) = x · ln(eᵃ) = a · ln 1 = 0 · ln e = 1"},
  {t:"Les règles de calcul",x:"",box:"ln(ab) = ln a + ln b · ln(a/b) = ln a − ln b · ln(1/a) = −ln a · ln(aⁿ) = n ln a · ln √a = ½ ln a",
   ex:"ln 12 = ln(4 × 3) = ln 4 + ln 3 = 2 ln 2 + ln 3.<br>ln 8 = ln(2³) = 3 ln 2 ≈ 3 × 0,69 ≈ 2,08."},
  {t:"Équations et inéquations",x:"ln est strictement croissante : elle garde l'ordre. On peut donc « appliquer exp » ou « appliquer ln » des deux côtés, à condition de vérifier que tout est positif.",
   box:"ln a = ln b ⟺ a = b · ln a < ln b ⟺ a < b (a, b > 0)<br>eˣ = k ⟺ x = ln k (k > 0) · ln x < 0 ⟺ 0 < x < 1",
   ex:"2ˣ = 10 ⟺ x ln 2 = ln 10 ⟺ x = ln 10 / ln 2 ≈ 3,32 (on sait combien de doublements donnent ×10)."},
  {t:"Dérivée, limites",x:"",box:"(ln x)' = 1/x · (ln u)' = u'/u<br>ln x → +∞ en +∞ (très lentement) · ln x → −∞ en 0⁺ · ln x / x → 0 en +∞",
   ex:"f(x) = ln(x² + 1) : f'(x) = 2x/(x² + 1)."}],
 pg:["ln(a + b) ≠ ln a + ln b : la règle marche pour un produit, pas pour une somme.","ln x n'existe pas pour x ≤ 0 : toujours vérifier le domaine avant de résoudre.","ln x < 0 ne veut pas dire x < 0 : ça veut dire 0 < x < 1."]},

t6:{res:"Une <b>primitive</b> de f est une fonction F dont la dérivée est f : c'est la dérivation à l'envers. Une fonction a une infinité de primitives, qui diffèrent d'une constante. Une <b>équation différentielle</b> est une équation dont l'inconnue est une fonction : y' = ay a pour solutions y = C e^(ax).",
 s:[{t:"Définition",x:"Chercher une primitive de 2x, c'est chercher une fonction dont la dérivée est 2x : x² convient, mais aussi x² + 5, x² − 3… On écrit F(x) = x² + C.",
   fig:plot({x:[-2.5,2.5],y:[-2,5],f:[[x=>x*x,VI],[x=>x*x+1.5,BL],[x=>x*x-1.5,'#94a3b8']],tx:[[1.9,4.6,'x²',VI],[0,1.9,'x² + 1,5',BL],[0,-1.1,'x² − 1,5','#94a3b8']]}),cap:"Les primitives de 2x : la même courbe décalée verticalement.",
   box:"F' = f. Si F est une primitive de f, toutes les primitives sont F + C (C constante)."},
  {t:"Le tableau des primitives",x:"On le lit à l'envers du tableau des dérivées.",
   box:"k → kx · x → x²/2 · xⁿ → xⁿ⁺¹/(n + 1) · 1/x → ln x (x > 0) · eˣ → eˣ · 1/x² → −1/x<br>u' eᵘ → eᵘ · u'/u → ln u (u > 0) · u' uⁿ → uⁿ⁺¹/(n + 1)",
   ex:"x² → x³/3 (vérif : (x³/3)' = x²).<br>3x² + 2x → x³ + x².<br>2x e^(x²) → e^(x²) (forme u' eᵘ avec u = x²)."},
  {t:"Trouver LA primitive qui passe par un point",x:"On écrit toutes les primitives avec la constante C, puis on utilise la condition donnée.",
   ex:"F' = 2x et F(0) = 3 : F(x) = x² + C, F(0) = C = 3, donc F(x) = x² + 3."},
  {t:"Équations différentielles y' = ay et y' = ay + b",x:"y' = ay dit « la vitesse de variation est proportionnelle à la quantité » : croissance d'une population, désintégration radioactive, refroidissement…",
   fig:plot({x:[0,4],y:[0,5],f:[[x=>e(0.4*x),VI],[x=>4*e(-0.6*x),BL]],tx:[[3.4,4.4,'a > 0',VI],[3.2,0.9,'a < 0',BL]]}),cap:"y = e^(ax) : croissance si a > 0, décroissance vers 0 si a < 0.",
   box:"y' = ay ⟺ y(x) = C e^(ax).<br>y' = ay + b (a ≠ 0) ⟺ y(x) = C e^(ax) − b/a.",
   ex:"y' = 2y avec y(0) = 5 : y = C e^(2x), y(0) = C = 5, donc y = 5 e^(2x)."}],
 pg:["Oublier la constante : x² n'est pas LA primitive de 2x, c'est une primitive parmi x² + C.","Primitive de x² : x³/3, pas x³ (on vérifie toujours en dérivant).","y' = −3y a pour solutions C e^(−3x), pas C e^(3x)."]},

t7:{res:"L'<b>intégrale</b> de a à b de f, notée ∫ₐᵇ f(x) dx, est l'<b>aire</b> sous la courbe entre x = a et x = b (quand f ≥ 0). Elle se calcule avec une primitive : ∫ₐᵇ f(x) dx = F(b) − F(a). Elle sert à calculer des aires, des valeurs moyennes, des distances parcourues…",
 s:[{t:"L'intégrale comme une aire",x:"Pour f positive, l'intégrale est l'aire coloriée entre la courbe, l'axe et les deux verticales. Si f est négative, l'aire compte en négatif.",
   fig:plot({x:[-0.5,4.5],y:[-0.5,5],area:[[x=>0.25*x*x+1,1,4]],f:[[x=>0.25*x*x+1,VI]],ln:[[1,0,1,1.25,NAV,1],[4,0,4,5,NAV,1]],tx:[[1,-0.35,'a',NAV],[4,-0.35,'b',NAV],[2.6,1.2,'∫ f',VI,15]]}),
   box:"∫ₐᵇ f(x) dx = aire sous la courbe de a à b (f ≥ 0)."},
  {t:"Calcul avec une primitive",x:"On cherche une primitive F, puis on fait « valeur en haut moins valeur en bas ».",
   box:"∫ₐᵇ f(x) dx = F(b) − F(a), noté [F(x)]ₐᵇ",
   ex:"∫₀³ 2x dx = [x²]₀³ = 9 − 0 = 9.<br>∫₁² 3x² dx = [x³]₁² = 8 − 1 = 7.<br>Vérif géométrique : ∫₀⁴ 3 dx = rectangle 4 × 3 = 12."},
  {t:"Les propriétés",x:"",fig:plot({x:[-0.5,5.5],y:[-0.5,4],area:[[x=>1+0.5*x,0,2,VI],[x=>1+0.5*x,2,5,BL]],f:[[x=>1+0.5*x,NAV,-0.5,5.5,2]],tx:[[1,0.6,'∫₀²',VI],[3.5,0.9,'∫₂⁵',BL]]}),cap:"Chasles : de 0 à 2, puis de 2 à 5, c'est de 0 à 5.",
   box:"Chasles : ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ · Linéarité : ∫(f + g) = ∫f + ∫g, ∫kf = k∫f<br>Positivité : f ≥ 0 ⟹ ∫ₐᵇ f ≥ 0 (a ≤ b) · ∫ₐᵃ f = 0"},
  {t:"Valeur moyenne, aire entre deux courbes, IPP",x:"La valeur moyenne est la hauteur du rectangle de même aire. L'aire entre deux courbes est l'intégrale de « celle du haut moins celle du bas ». L'intégration par parties sert pour un produit (x eˣ…).",
   box:"Valeur moyenne : m = (1/(b − a)) ∫ₐᵇ f(x) dx<br>Aire entre f ≥ g : ∫ₐᵇ (f − g)<br>IPP : ∫ₐᵇ u v' = [uv]ₐᵇ − ∫ₐᵇ u' v",
   ex:"Valeur moyenne de 2x sur [0 ; 3] : 9/3 = 3."}],
 pg:["F(b) − F(a), pas F(a) − F(b).","Si f est négative, l'intégrale est négative : pour une aire, on prend la valeur absolue morceau par morceau.","Pas besoin de constante C dans une intégrale : elle s'annule dans F(b) − F(a)."]},

t8:{res:"Le <b>dénombrement</b>, c'est compter sans tout écrire. Trois outils : le <b>principe multiplicatif</b> (choix successifs : on multiplie), les <b>permutations</b> (n! façons de ranger n objets), et les <b>combinaisons</b> (choisir k objets parmi n sans ordre, noté (n k)).",
 s:[{t:"Principe multiplicatif et arbre",x:"Quand on fait plusieurs choix à la suite, on multiplie les nombres de possibilités.",
   fig:raw(320,140,(()=>{let g=`<circle cx="20" cy="70" r="5" fill="${NAV}"/>`;[30,70,110].forEach((y,i)=>{g+=`<line x1="20" y1="70" x2="120" y2="${y}" stroke="${VI}" stroke-width="2"/>${T(132,y+4,'E'+(i+1),VI,12)}`;[-12,0,12].forEach((d,j)=>{g+=`<line x1="146" y1="${y}" x2="240" y2="${y+d}" stroke="${BL}" stroke-width="1.6"/>${T(256,y+d+4,'P'+(j+1),BL,10)}`;});});return g+T(300,138,'3 × 3 = 9 menus',OR,12,'end');})()),
   box:"Choix successifs indépendants : n₁ × n₂ × … · Avec répétition, k choix parmi n : nᵏ",
   ex:"Code à 4 chiffres : 10 × 10 × 10 × 10 = 10 000 codes."},
  {t:"Permutations et arrangements (l'ordre compte)",x:"Ranger n objets : n choix pour la 1re place, n − 1 pour la 2e, etc.",
   box:"n! = n × (n − 1) × … × 2 × 1 (0! = 1)<br>k premiers parmi n, ordonnés : n × (n − 1) × … × (n − k + 1)",
   ex:"5 livres sur une étagère : 5! = 120. Podium de 3 parmi 8 coureurs : 8 × 7 × 6 = 336."},
  {t:"Combinaisons (l'ordre ne compte pas)",x:"Choisir un groupe : Ana-Léo-Tom et Tom-Ana-Léo, c'est le même groupe. On compte les rangements puis on divise par le nombre d'ordres possibles du groupe.",
   box:"(n k) = n! / (k! (n − k)!) · (n 2) = n(n − 1)/2 · (n k) = (n n−k)",
   ex:"Poignées de main entre 6 personnes : (6 2) = 6 × 5 / 2 = 15.<br>Délégués : 3 parmi 20 : (20 3) = 20 × 19 × 18 / 6 = 1 140."},
  {t:"Triangle de Pascal",x:"Chaque nombre est la somme des deux au-dessus : (n k) = (n−1 k−1) + (n−1 k). La somme d'une ligne vaut 2ⁿ (nombre de sous-ensembles).",
   fig:raw(320,130,[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]].map((r,i)=>r.map((v,j)=>T(160+(j-(r.length-1)/2)*42,22+i*25,v,i===4&&j===2?OR:NAV,15)).join('')).join('')),cap:"Ligne 4 : (4 2) = 6 = 3 + 3."}],
 pg:["Se demander toujours : l'ordre compte-t-il ? Podium : oui (arrangement). Groupe : non (combinaison).","Avec ou sans répétition : un code peut répéter un chiffre, un podium ne peut pas répéter un coureur.","(n 2) n'est pas n × 2 : c'est n(n − 1)/2."]},

t9:{res:"La <b>loi binomiale</b> B(n ; p) compte le nombre X de succès quand on répète n fois, de façon indépendante, une même épreuve qui réussit avec la probabilité p. P(X = k) = (n k) pᵏ (1 − p)ⁿ⁻ᵏ. En moyenne, on obtient E(X) = np succès.",
 s:[{t:"Quand l'utiliser ?",x:"Il faut quatre conditions : une même épreuve, deux issues (succès / échec), répétée n fois, de façon indépendante (même probabilité p à chaque fois). Tirages avec remise : oui. Sans remise : non (p change).",
   box:"X ~ B(n ; p) : X = nombre de succès sur n essais indépendants de probabilité p."},
  {t:"La formule",x:"Pour avoir exactement k succès, on choisit les places des k succès parmi n — (n k) façons — et chaque chemin a la probabilité pᵏ(1 − p)ⁿ⁻ᵏ.",
   fig:raw(320,150,(()=>{let g=`<circle cx="20" cy="75" r="4" fill="${NAV}"/>`;const lab={SS:'p²','SÉ':'p(1−p)','ÉS':'(1−p)p','ÉÉ':'(1−p)²'};[40,110].forEach((y,i)=>{g+=`<line x1="20" y1="75" x2="110" y2="${y}" stroke="${i?RE:GR}" stroke-width="2"/>${T(62,i?104:48,i?'1−p':'p',i?RE:GR,11)}${T(120,y+4,i?'É':'S',i?RE:GR,13)}`;[[y-18,0],[y+18,1]].forEach(([y2,k])=>{const w=(i?'É':'S')+(k?'É':'S');g+=`<line x1="130" y1="${y}" x2="210" y2="${y2}" stroke="${k?RE:GR}" stroke-width="1.6"/>${T(218,y2+4,w+' : '+lab[w],w==='SÉ'||w==='ÉS'?OR:NAV,12,'start')}`;});});return g;})()),cap:"Deux essais : « exactement 1 succès » regroupe 2 chemins (SÉ et ÉS).",
   box:"P(X = k) = (n k) × pᵏ × (1 − p)ⁿ⁻ᵏ · P(X = 0) = (1 − p)ⁿ · P(X ≥ 1) = 1 − (1 − p)ⁿ",
   ex:"3 lancers de pièce, P(exactement 2 piles) = (3 2) × 0,5² × 0,5 = 3 × 0,125 = 0,375."},
  {t:"Espérance, variance, écart type",x:"",box:"E(X) = np · V(X) = np(1 − p) · σ(X) = √(np(1 − p))",
   ex:"100 tirs à 30 % de réussite : en moyenne 30 tirs réussis, V = 100 × 0,3 × 0,7 = 21, σ ≈ 4,6."},
  {t:"La forme de la loi",x:"Le diagramme en bâtons est en cloche, centré autour de np.",
   fig:raw(320,140,(()=>{const n=10,p=0.4,C=(n,k)=>{let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r;};let g=`<line x1="15" y1="115" x2="305" y2="115" stroke="${NAV}"/>`;for(let k=0;k<=n;k++){const v=C(n,k)*p**k*(1-p)**(n-k),h=v*380,x=25+k*26;g+=`<rect x="${x-8}" y="${115-h}" width="16" height="${h}" fill="${k===4?OR:VI}" rx="2"/>${T(x,130,k,NAV,10)}`;}return g+T(305,20,'B(10 ; 0,4) : pic en np = 4',OR,11,'end');})())}],
 pg:["Sans remise, ce n'est pas une loi binomiale (la probabilité change à chaque tirage).","« Au moins un » : passer par le contraire, 1 − P(X = 0).","Ne pas oublier le coefficient (n k) : il y a plusieurs façons d'avoir k succès."]},

t10:{res:"Dans l'espace, un point a trois coordonnées (x ; y ; z). On y retrouve les vecteurs, le produit scalaire et les distances du plan, avec une coordonnée de plus. Une <b>droite</b> se décrit par un point et un vecteur directeur ; un <b>plan</b> par un point et un vecteur normal (perpendiculaire), ce qui donne l'équation ax + by + cz + d = 0.",
 s:[{t:"Repère, coordonnées, vecteurs",x:"",fig:raw(320,170,`<line x1="120" y1="120" x2="290" y2="120" stroke="${NAV}" stroke-width="2"/><line x1="120" y1="120" x2="120" y2="15" stroke="${NAV}" stroke-width="2"/><line x1="120" y1="120" x2="45" y2="165" stroke="${NAV}" stroke-width="2"/>${T(296,124,'y',NAV,13,'start')}${T(126,16,'z',NAV,13,'start')}${T(38,166,'x',NAV,13)}<path d="M120 120 L80 144 L200 144 L240 120" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="200" y1="144" x2="200" y2="70" stroke="#94a3b8" stroke-dasharray="4 3"/><circle cx="200" cy="70" r="5" fill="${VI}"/>${T(212,66,'M(2 ; 3 ; 2)',VI,12,'start')}`),
   box:"AB→ = (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub> ; z<sub>B</sub> − z<sub>A</sub>) · Milieu : moyenne de chaque coordonnée<br>Longueur : ‖u→‖ = √(x² + y² + z²) · AB = √((x<sub>B</sub>−x<sub>A</sub>)² + (y<sub>B</sub>−y<sub>A</sub>)² + (z<sub>B</sub>−z<sub>A</sub>)²)",
   ex:"A(1 ; 2 ; 0), B(3 ; −1 ; 6) : AB→ = (2 ; −3 ; 6), AB = √(4 + 9 + 36) = √49 = 7."},
  {t:"Produit scalaire et orthogonalité",x:"",box:"u→ · v→ = xx' + yy' + zz' · u→ ⊥ v→ ⟺ u→ · v→ = 0",
   ex:"u→(1 ; 2 ; 3) et v→(2 ; −1 ; 0) : 2 − 2 + 0 = 0, ils sont orthogonaux."},
  {t:"Droites de l'espace",x:"Une droite passe par un point A et suit un vecteur directeur u→ : tout point M de la droite vérifie AM→ = t u→.",
   box:"Représentation paramétrique : x = x<sub>A</sub> + t a ; y = y<sub>A</sub> + t b ; z = z<sub>A</sub> + t c (t réel)<br>Deux droites : sécantes, parallèles, ou <b>non coplanaires</b> (ni l'un ni l'autre)."},
  {t:"Plans de l'espace",x:"Un plan est déterminé par un point et un vecteur normal n→(a ; b ; c), perpendiculaire à tout le plan.",
   fig:raw(320,150,`<path d="M40 110 L200 130 L280 80 L120 60 Z" fill="#ede9fe" stroke="${VI}" stroke-width="2"/><line x1="160" y1="95" x2="160" y2="20" stroke="${OR}" stroke-width="3"/><path d="M154 30 L160 16 L166 30 Z" fill="${OR}"/>${T(172,30,'n→ (a ; b ; c)',OR,12,'start')}<circle cx="160" cy="95" r="4" fill="${NAV}"/>${T(60,140,'plan ax + by + cz + d = 0',VI,12,'start')}`),
   box:"Plan de vecteur normal n→(a ; b ; c) : ax + by + cz + d = 0.<br>Un point est sur le plan si ses coordonnées vérifient l'équation.",
   ex:"Plan 2x − y + 3z − 4 = 0 : vecteur normal (2 ; −1 ; 3). Le point (1 ; 1 ; 1) : 2 − 1 + 3 − 4 = 0, il est sur le plan."}],
 pg:["Vecteur AB→ : arrivée moins départ (B − A), pas l'inverse.","Le vecteur normal se lit devant x, y, z ; le nombre d n'en fait pas partie.","Deux droites qui ne se coupent pas ne sont pas forcément parallèles : dans l'espace, elles peuvent être non coplanaires."]}
};
window.COURS=C;window.crPlot=plot;
Object.keys(C).forEach(id=>{try{const n=NOT(id)&&NOT(id).n;if(n){n.rule=render(id,C[id]);n._lz=1;n._fiche=1;n._cours=1;n.ruleFig='';}}catch(err){console.error(id,err);}});
})();
