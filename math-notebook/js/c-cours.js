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
function render(id,c){const ctx=Object.assign({},(window.CTXTS||{})[id]||{},c.use?{use:c.use}:{},c.hist?{hist:c.hist}:{}),w=(window.WGTS||{})[id]||'';
  let h=`<div class="cr-res">🎯 <b>L'essentiel</b><br>${c.res}</div>`;
  c.s.forEach((x,k)=>{h+=`<div class="cr-s"><div class="cr-t"><i>${k+1}</i><span>${x.t}</span></div><div class="cr-x">${x.x}</div>`;
    if(x.fig)h+=`<div class="cr-fig">${x.fig}</div>${x.cap?`<div class="cr-cap">${x.cap}</div>`:''}`;
    if(x.box)h+=`<div class="cr-box">${x.box}</div>`;if(x.ex)h+=`<div class="cr-ex">${x.ex}</div>`;h+=`</div>`;});
  const w2=(c.wg?window[c.wg]||'':'')+w;if(w2)h+=`<div class="cr-h">🎛️ À manipuler</div>${w2}`;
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

/* ======================= PREMIÈRE ======================= */
p1a:{res:"Une fonction du <b>second degré</b> s'écrit f(x) = ax² + bx + c (a ≠ 0). Sa courbe est une <b>parabole</b>. Pour résoudre ax² + bx + c = 0, on calcule le <b>discriminant Δ = b² − 4ac</b> : son signe dit combien il y a de solutions. Le trinôme est du signe de a, sauf entre ses racines.",
 use:"Le second degré décrit la trajectoire d'un ballon ou d'un jet d'eau, la distance de freinage d'une voiture (qui grandit avec le carré de la vitesse), ou le bénéfice d'une entreprise qui atteint un maximum puis redescend quand on augmente trop le prix.",
 hist:"Les scribes babyloniens résolvaient déjà des problèmes du second degré il y a 4 000 ans, sur des tablettes d'argile. Au IXe siècle, le savant de Bagdad al-Khwârizmî en donne une méthode générale ; son nom a donné le mot « algorithme », et son livre le mot « algèbre ».",
 s:[{t:"La forme et la courbe",x:"Le signe de a donne l'allure : a > 0, la parabole est tournée vers le haut (un « U », minimum) ; a < 0, vers le bas (un « ∩ », maximum).",
   fig:plot({x:[-3,5],y:[-3,5],f:[[x=>0.5*(x-1)**2-2,VI],[x=>-0.6*(x-1)**2+4,BL]],tx:[[3.6,4.5,'a > 0',VI],[3.7,0.6,'a < 0',BL]]}),
   box:"f(x) = ax² + bx + c · a > 0 : parabole en U · a < 0 : parabole en ∩"},
  {t:"Le discriminant et les solutions",x:"Δ = b² − 4ac dit si la parabole coupe l'axe des abscisses deux fois, une fois (elle le touche) ou jamais.",
   fig:plot({x:[-4,4],y:[-2,4],f:[[x=>0.5*x*x-1.5,VI],[x=>0.5*(x-0)**2,BL,-2.6,2.6],[x=>0.5*x*x+1.5,GR,-2.2,2.2]],tx:[[3.1,2.2,'Δ > 0',VI],[-2.9,3.2,'Δ = 0',BL],[0,3.9,'Δ < 0',GR]]}),cap:"Deux points de contact, un seul, aucun.",
   box:"Δ > 0 : deux solutions x = (−b − √Δ)/(2a) et x = (−b + √Δ)/(2a)<br>Δ = 0 : une solution x = −b/(2a) · Δ < 0 : aucune solution réelle",
   ex:"x² − 5x + 6 = 0 : Δ = 25 − 24 = 1, solutions (5 − 1)/2 = 2 et (5 + 1)/2 = 3."},
  {t:"Somme et produit des racines, factorisation",x:"Quand il y a deux racines x₁ et x₂, on peut factoriser. Souvent, on les devine de tête grâce à leur somme et leur produit.",
   box:"Si Δ ≥ 0 : ax² + bx + c = a(x − x₁)(x − x₂) · x₁ + x₂ = −b/a · x₁ × x₂ = c/a",
   ex:"x² − 7x + 12 : deux nombres de somme 7 et de produit 12 : 3 et 4. Donc x² − 7x + 12 = (x − 3)(x − 4)."},
  {t:"Le signe du trinôme",x:"Le trinôme a le signe de a « à l'extérieur » des racines, et le signe contraire entre elles. Sur le dessin : là où la parabole est au-dessus de l'axe, c'est positif.",
   fig:plot({x:[-1,6],y:[-2.5,3.5],f:[[x=>0.6*(x-1)*(x-4),VI]],pt:[[1,0,'x₁',NAV,-14,16],[4,0,'x₂',NAV,4,16]],tx:[[0,2.5,'+',GR,18],[2.5,-2.1,'−',RE,18],[5,2.5,'+',GR,18]]}),cap:"a > 0 : positif à l'extérieur des racines, négatif entre elles.",
   box:"Signe de a à l'extérieur des racines, signe de −a entre les racines. Si Δ < 0 : toujours du signe de a."}],
 pg:["Δ = b² − 4ac : avec b négatif, b² reste positif ((−5)² = 25).","Diviser par 2a, pas seulement par 2.","Une équation sans solution réelle (Δ < 0) n'est pas une erreur de calcul."]},

p1b:{res:"Tout trinôme peut s'écrire sous <b>forme canonique</b> f(x) = a(x − α)² + β. Cette écriture donne directement le <b>sommet</b> S(α ; β) de la parabole, son axe de symétrie x = α, et l'extremum β.",
 use:"Trouver le sommet, c'est trouver un maximum ou un minimum : la hauteur maximale d'un ballon, le prix qui rapporte le plus, la forme qui consomme le moins de matière. Les antennes paraboliques et les phares utilisent la propriété de la parabole de renvoyer les rayons vers un même point.",
 hist:"Apollonius de Perge (IIIe siècle av. J.-C.) étudie la parabole comme section d'un cône, et lui donne son nom. Galilée montre en 1638 que la trajectoire d'un projectile est une parabole.",
 s:[{t:"La forme canonique",x:"On part de x² + bx et on fait apparaître un carré : x² + bx = (x + b/2)² − (b/2)².",
   box:"f(x) = a(x − α)² + β avec α = −b/(2a) et β = f(α)",
   ex:"x² − 6x + 5 = (x − 3)² − 9 + 5 = (x − 3)² − 4. Sommet (3 ; −4)."},
  {t:"Sommet et axe de symétrie",x:"Un carré est toujours positif ou nul : (x − α)² vaut 0 seulement en x = α. Donc la parabole atteint son extremum β en α.",
   fig:plot({x:[-1,6],y:[-4.5,3],f:[[x=>(x-3)**2-4,VI,0.6,5.4]],ln:[[3,-4.5,3,3,OR,1]],pt:[[3,-4,'S(3 ; −4)',NAV,8,4]],tx:[[3.9,2.4,'x = 3',OR]]}),cap:"La parabole est symétrique par rapport à la droite verticale passant par le sommet.",
   box:"Sommet S(α ; β) · axe de symétrie x = α · a > 0 : minimum β · a < 0 : maximum β"},
  {t:"Lire la forme canonique",x:"Le signe dans la parenthèse trompe : (x − 3)² donne α = 3, mais (x + 2)² donne α = −2.",
   ex:"f(x) = −2(x + 1)² + 5 : a = −2 < 0, sommet (−1 ; 5), maximum 5."},
  {t:"Les trois écritures",x:"Chaque forme sert à quelque chose.",
   box:"Développée ax² + bx + c : image de 0 (c), calculs · Canonique a(x − α)² + β : sommet, extremum · Factorisée a(x − x₁)(x − x₂) : racines, signe"}],
 pg:["(x + 2)² : α = −2, pas 2.","β n'est pas c : c'est l'image du sommet, β = f(α).","Le sommet est un minimum seulement si a > 0."]},

p1c:{res:"Une suite <b>arithmétique</b> avance par pas constants : on ajoute toujours le même nombre r, la <b>raison</b>. Ses termes s'alignent sur une droite. Terme général uₙ = u₀ + nr ; somme des n premiers entiers 1 + 2 + … + n = n(n + 1)/2.",
 use:"Une épargne où l'on met chaque mois la même somme, un loyer qui augmente de 20 € par an, des places de théâtre dont chaque rang compte deux sièges de plus : ce sont des suites arithmétiques.",
 hist:"On raconte que le jeune Gauss, vers 1786, calcula en quelques secondes la somme 1 + 2 + … + 100 demandée par son instituteur, en associant 1 et 100, 2 et 99, etc. : 50 paires de 101, soit 5 050.",
 s:[{t:"Définition",x:"",fig:plot({x:[0,7],y:[0,12],pt:[0,1,2,3,4,5,6].map(n=>[n,2+1.5*n,'',VI]),ln:[[0,2,6.6,11.9,'#c4b5fd',1]],tx:[[2,9,'+r à chaque pas',OR]]}),cap:"Les points (n ; uₙ) sont alignés.",
   box:"uₙ₊₁ = uₙ + r · uₙ = u₀ + n r · uₙ = uₚ + (n − p) r",ex:"u₀ = 5, r = 3 : u₁₀ = 5 + 10 × 3 = 35."},
  {t:"Reconnaître une suite arithmétique",x:"On calcule uₙ₊₁ − uₙ : si le résultat ne dépend pas de n, la suite est arithmétique et c'est sa raison.",
   ex:"uₙ = 4n − 7 : uₙ₊₁ − uₙ = 4(n + 1) − 7 − (4n − 7) = 4. Arithmétique de raison 4."},
  {t:"Sens de variation",x:"",box:"r > 0 : croissante · r < 0 : décroissante · r = 0 : constante"},
  {t:"Somme de termes",x:"L'astuce de Gauss : on associe le premier et le dernier, le deuxième et l'avant-dernier… chaque paire a la même somme.",
   box:"1 + 2 + … + n = n(n + 1)/2 · Somme de termes consécutifs = nombre de termes × (premier + dernier)/2",
   ex:"3 + 5 + 7 + … + 21 : 10 termes, (3 + 21)/2 = 12, somme 10 × 12 = 120."}],
 pg:["u₁₀ = u₀ + 10r, mais = u₁ + 9r (attention au rang de départ).","De u₀ à uₙ, il y a n + 1 termes.","Une suite arithmétique n'a pas de limite finie si r ≠ 0."]},

p1d:{res:"Une suite <b>géométrique</b> avance en multipliant toujours par le même nombre q, la <b>raison</b>. C'est le modèle des évolutions en pourcentage. Terme général uₙ = u₀ × qⁿ ; somme 1 + q + … + qⁿ = (qⁿ⁺¹ − 1)/(q − 1).",
 use:"Un placement à intérêts composés, une population qui croît de 2 % par an, la dépréciation d'une voiture de 15 % par an, la quantité d'un médicament qui diminue de moitié toutes les 6 heures.",
 hist:"La légende de l'inventeur des échecs demande au roi un grain de riz sur la première case, deux sur la deuxième, quatre sur la troisième… La 64e case seule demanderait 2⁶³ grains, bien plus que toute la production mondiale de riz.",
 s:[{t:"Définition",x:"",fig:plot({x:[0,6],y:[0,10],pt:[0,1,2,3].map(n=>[n,1.2*2**n,'',VI]).concat([0,1,2,3,4,5].map(n=>[n,8*0.6**n,'',BL])),tx:[[2.6,9.4,'q = 2',VI],[4.6,2.2,'q = 0,6',BL]]}),cap:"q > 1 : croissance de plus en plus rapide. 0 < q < 1 : décroissance vers 0.",
   box:"uₙ₊₁ = q × uₙ · uₙ = u₀ × qⁿ · uₙ = uₚ × qⁿ⁻ᵖ",ex:"u₀ = 3, q = 2 : u₅ = 3 × 2⁵ = 96."},
  {t:"Pourcentages et coefficient multiplicateur",x:"Augmenter de t %, c'est multiplier par 1 + t/100. Diminuer de t %, par 1 − t/100.",
   box:"+5 % : q = 1,05 · −20 % : q = 0,8 · +t % puis −t % ne ramène pas au départ",
   ex:"1 000 € placés à 3 % par an : après 2 ans, 1 000 × 1,03² = 1 060,90 €."},
  {t:"Sens de variation (u₀ > 0)",x:"",box:"q > 1 : croissante · 0 < q < 1 : décroissante · q < 0 : les signes alternent"},
  {t:"Somme de termes",x:"",box:"1 + q + q² + … + qⁿ = (qⁿ⁺¹ − 1)/(q − 1) (q ≠ 1)",ex:"1 + 2 + 4 + … + 2⁹ = (2¹⁰ − 1)/(2 − 1) = 1 023."}],
 pg:["+10 % puis −10 % : × 1,1 × 0,9 = × 0,99, soit −1 % au total.","uₙ = u₀ × qⁿ, pas u₀ + qⁿ.","Raison 0,8 pour une baisse de 20 %, pas 0,2."]},

p1e:{res:"Le <b>nombre dérivé</b> f'(a) est la <b>pente de la tangente</b> à la courbe au point d'abscisse a. On l'obtient comme limite des pentes des cordes : f'(a) = lim (f(a + h) − f(a))/h quand h → 0. Équation de la tangente : y = f'(a)(x − a) + f(a).",
 use:"Le nombre dérivé est une vitesse instantanée : le compteur d'une voiture affiche la dérivée de la distance par rapport au temps. On l'utilise pour un coût marginal (combien coûte une pièce de plus), un taux de croissance, la pente d'une route.",
 hist:"Fermat (vers 1636) trouve les tangentes et les maximums avec une méthode proche. Newton et Leibniz fondent le calcul différentiel ; la notation f'(x) vient de Lagrange (1797).",
 s:[{t:"Taux d'accroissement : la pente d'une corde",x:"Entre a et a + h, la pente de la corde vaut (f(a + h) − f(a))/h. Quand h devient très petit, la corde pivote et devient la tangente.",
   fig:plot({x:[-0.5,4],y:[-0.5,6],f:[[x=>0.4*x*x+0.5,VI]],ln:[[-0.3,-0.14,4,3.3,OR,0,2.5],[0,-0.7,3.6,5.06,BL,0,1.8]],pt:[[1,0.9,'A',NAV,-14,-6],[3,4.1,'',BL]],tx:[[3.5,2.5,'tangente',OR],[2.6,5.3,'corde',BL]]}),cap:"La corde (A ; point voisin) se rapproche de la tangente quand le point voisin se rapproche de A.",
   box:"f'(a) = lim (f(a + h) − f(a))/h quand h → 0"},
  {t:"Lire un nombre dérivé sur un graphique",x:"f'(a) est le coefficient directeur de la tangente : « de combien on monte quand on avance de 1 » le long de la tangente.",
   ex:"Une tangente qui monte de 3 quand on avance de 1 : f'(a) = 3. Une tangente horizontale : f'(a) = 0."},
  {t:"Équation de la tangente",x:"",box:"T : y = f'(a)(x − a) + f(a)",ex:"f(x) = x², a = 1 : f(1) = 1, f'(1) = 2. T : y = 2(x − 1) + 1 = 2x − 1."},
  {t:"Calcul par la définition",x:"",ex:"f(x) = x² en a = 3 : (f(3 + h) − f(3))/h = (9 + 6h + h² − 9)/h = 6 + h → 6. Donc f'(3) = 6."}],
 pg:["f'(a) est une pente, pas une ordonnée : ne pas confondre avec f(a).","Dans l'équation de la tangente, c'est (x − a), pas (x + a).","Tangente horizontale ⟺ f'(a) = 0."]},

p1f:{res:"La <b>fonction dérivée</b> f' associe à chaque x le nombre dérivé f'(x). On la calcule avec un petit tableau de dérivées usuelles et quatre règles : somme, produit par un nombre, produit, quotient.",
 use:"Dériver sert à trouver des vitesses, des maximums, des minimums : la vitesse d'une fusée à partir de sa position, le prix qui maximise une recette, la forme d'une boîte qui utilise le moins de carton.",
 hist:"Leibniz publie les règles de dérivation d'une somme, d'un produit et d'un quotient en 1684, dans un article de six pages qui fonde le calcul différentiel.",
 s:[{t:"Les dérivées usuelles",x:"",box:"k → 0 · x → 1 · x² → 2x · x³ → 3x² · xⁿ → n xⁿ⁻¹ · 1/x → −1/x² · √x → 1/(2√x) · eˣ → eˣ",
   fig:plot({x:[-2.5,2.5],y:[-2,4.5],f:[[x=>x*x,VI],[x=>2*x,OR,-1,2.2,2]],tx:[[-1.8,3.9,'x²',VI],[1.6,4.3,'dérivée 2x',OR]]}),cap:"Là où x² descend, sa dérivée 2x est négative ; là où elle monte, positive."},
  {t:"Les règles",x:"",box:"(u + v)' = u' + v' · (ku)' = k u'<br>(uv)' = u'v + uv' · (u/v)' = (u'v − uv')/v² · (1/v)' = −v'/v²<br>(u(ax + b))' = a u'(ax + b)",
   ex:"(3x² − 5x + 2)' = 6x − 5.<br>(x eˣ)' = 1 × eˣ + x eˣ = (x + 1)eˣ.<br>((x + 1)/(x − 2))' = (1 × (x − 2) − (x + 1) × 1)/(x − 2)² = −3/(x − 2)²."},
  {t:"Calculer une image de la dérivée",x:"On dérive d'abord, puis on remplace x.",ex:"f(x) = x³ − 4x : f'(x) = 3x² − 4, f'(2) = 12 − 4 = 8."}],
 pg:["(uv)' ≠ u'v' : il faut u'v + uv'.","La dérivée d'un nombre seul vaut 0 : (x² + 7)' = 2x.","(1/x)' = −1/x², avec le signe moins."]},

p1g:{res:"Le <b>signe de la dérivée</b> donne le <b>sens de variation</b> : f' > 0, f monte ; f' < 0, f descend. Là où f' s'annule en changeant de signe, f a un <b>extremum</b> (maximum ou minimum local). On résume tout dans un <b>tableau de variations</b>.",
 use:"Optimiser : trouver le prix qui maximise le bénéfice, les dimensions d'une boîte qui minimisent le carton, le moment où une concentration de médicament est la plus forte.",
 hist:"Fermat remarque vers 1636 qu'au sommet d'une courbe, la tangente est horizontale. Cette idée simple est encore aujourd'hui la base de toute l'optimisation.",
 s:[{t:"Signe de f' et variations",x:"",fig:plot({x:[-2.5,2.5],y:[-3,3],f:[[x=>x*x*x-3*x,VI]],pt:[[-1,2,'max',GR,6,-6],[1,-2,'min',RE,6,14]],ln:[[-1.8,2,-0.2,2,OR,1],[0.2,-2,1.8,-2,OR,1]]}),cap:"x³ − 3x : tangentes horizontales en −1 et 1, là où f' = 3x² − 3 s'annule.",
   box:"f' > 0 sur I ⟹ f strictement croissante sur I · f' < 0 ⟹ strictement décroissante · f' = 0 ⟹ constante"},
  {t:"Extremums",x:"Un maximum local : f monte puis descend, donc f' passe de + à −. Un minimum : de − à +.",
   box:"f' s'annule en a en changeant de signe ⟹ f(a) est un extremum local"},
  {t:"La méthode du tableau de variations",x:"1) Calculer f'(x). 2) Étudier son signe (factoriser, second degré…). 3) Flèches : ↗ où f' > 0, ↘ où f' < 0. 4) Calculer les valeurs aux extremums.",
   fig:raw(320,110,`<line x1="10" y1="30" x2="310" y2="30" stroke="${NAV}"/><line x1="10" y1="60" x2="310" y2="60" stroke="${NAV}"/><line x1="60" y1="5" x2="60" y2="105" stroke="${NAV}"/>${T(35,22,'x',NAV,13)}${T(35,50,"f'",NAV,13)}${T(35,88,'f',NAV,13)}${T(90,22,'−∞',NAV,12)}${T(155,22,'−1',NAV,12)}${T(230,22,'1',NAV,12)}${T(295,22,'+∞',NAV,12)}${T(120,50,'+',GR,16)}${T(155,50,'0',NAV,12)}${T(192,50,'−',RE,16)}${T(230,50,'0',NAV,12)}${T(265,50,'+',GR,16)}<line x1="80" y1="98" x2="145" y2="72" stroke="${VI}" stroke-width="2"/>${T(155,72,'2',NAV,12)}<line x1="165" y1="72" x2="222" y2="98" stroke="${VI}" stroke-width="2"/>${T(232,102,'−2',NAV,12)}<line x1="245" y1="98" x2="300" y2="72" stroke="${VI}" stroke-width="2"/>`),cap:"Tableau de x³ − 3x."},
  {t:"Optimiser",x:"",ex:"Rectangle de périmètre 20 : côtés x et 10 − x, aire A(x) = x(10 − x) = 10x − x². A'(x) = 10 − 2x, nulle en 5. L'aire est maximale pour un carré de côté 5 (aire 25)."}],
 pg:["f'(a) = 0 ne suffit pas : x³ a une dérivée nulle en 0 mais pas d'extremum (pas de changement de signe).","Les flèches donnent le sens de f, les signes + et − sont ceux de f'.","Un maximum local n'est pas forcément le plus grand de tous."]},

p1h:{res:"La fonction <b>exponentielle</b> est l'unique fonction égale à sa propre dérivée et valant 1 en 0 : exp' = exp, exp(0) = 1. On note exp(x) = eˣ, avec e ≈ 2,718. Elle transforme les sommes en produits : e^(a+b) = eᵃ × eᵇ. Elle est toujours positive et croissante.",
 use:"Elle modélise toute croissance proportionnelle à la quantité présente : intérêts composés en continu, croissance de bactéries, début d'une épidémie, désintégration radioactive (avec un exposant négatif).",
 hist:"Le nombre e apparaît en 1683 chez Jacques Bernoulli, qui étudie des intérêts composés de plus en plus souvent. Euler lui donne son nom, e, en 1728, et montre son lien avec les logarithmes.",
 s:[{t:"Définition et propriétés",x:"",fig:plot({x:[-3,2.5],y:[-0.5,6],f:[[e,VI]],ln:[[-3,-2,2.5,3.5,OR,1,2]],pt:[[0,1,'(0 ; 1)',NAV,8,-6]],tx:[[1.5,5.5,'eˣ',VI],[2,3.9,'y = x + 1',OR]]}),cap:"Toujours au-dessus de l'axe, croissante, et sa tangente en 0 est y = x + 1.",
   box:"(eˣ)' = eˣ · e⁰ = 1 · eˣ > 0 pour tout x · exp est strictement croissante"},
  {t:"Les règles de calcul",x:"Les mêmes que les puissances.",box:"e^(a+b) = eᵃ eᵇ · e^(a−b) = eᵃ/eᵇ · e^(−a) = 1/eᵃ · (eᵃ)ⁿ = e^(na)",ex:"e³ × e⁻¹ = e². (e²)³ = e⁶. e⁵/e² = e³."},
  {t:"Équations et inéquations",x:"exp est strictement croissante : on peut comparer les exposants.",box:"eᵃ = eᵇ ⟺ a = b · eᵃ < eᵇ ⟺ a < b",ex:"e^(2x) = e⁶ ⟺ 2x = 6 ⟺ x = 3."},
  {t:"Dérivée de e^(ax + b)",x:"",box:"(e^(ax+b))' = a e^(ax+b) · (e^(−kt)) décroît vers 0 si k > 0",ex:"(e^(3x))' = 3e^(3x). (e^(−0,5t))' = −0,5 e^(−0,5t)."}],
 pg:["e^(a+b) = eᵃ × eᵇ, pas eᵃ + eᵇ.","eˣ n'est jamais nulle ni négative : eˣ = 0 n'a pas de solution.","(e^(3x))' = 3e^(3x), pas e^(3x)."]},

p1i:{res:"Sur le <b>cercle trigonométrique</b> (centre O, rayon 1), on repère un point par un angle en <b>radians</b> (π rad = 180°). Ses coordonnées sont (<b>cos x</b> ; <b>sin x</b>). Il faut connaître les valeurs remarquables et la relation cos²x + sin²x = 1.",
 wg:'TRIGW',
 use:"Le radian est l'unité naturelle des angles en physique : rotations, ondes, courant alternatif. Le GPS, la navigation et les jeux vidéo utilisent sans cesse cos et sin pour passer d'un angle à des coordonnées.",
 hist:"Hipparque, astronome grec, dresse au IIe siècle av. J.-C. la première table de cordes pour calculer la position des astres. Le radian n'est nommé qu'en 1873, par le physicien James Thomson.",
 s:[{t:"Le radian",x:"Un radian, c'est l'angle qui découpe sur le cercle de rayon 1 un arc de longueur 1. Un tour complet mesure donc 2π radians.",
   box:"π rad = 180° · π/2 = 90° · π/3 = 60° · π/4 = 45° · π/6 = 30°"},
  {t:"Cosinus et sinus d'un angle",x:"On enroule l'axe des réels sur le cercle : au nombre x correspond un point M. cos x est son abscisse, sin x son ordonnée.",
   fig:raw(320,200,(()=>{const cx=150,cy=100,R=80;let g=`<line x1="50" y1="${cy}" x2="250" y2="${cy}" stroke="#94a3b8"/><line x1="${cx}" y1="10" x2="${cx}" y2="190" stroke="#94a3b8"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${NAV}" stroke-width="2"/>`;[[0,'0'],[Math.PI/6,'π/6'],[Math.PI/4,'π/4'],[Math.PI/3,'π/3'],[Math.PI/2,'π/2'],[Math.PI,'π']].forEach(([t,l])=>{const x=cx+R*Math.cos(t),y=cy-R*Math.sin(t);g+=`<circle cx="${x}" cy="${y}" r="4" fill="${VI}"/>`+T(cx+(R+18)*Math.cos(t),cy-(R+12)*Math.sin(t)+4,l,VI,11);});return g;})()),cap:"Les angles remarquables sur le cercle."},
  {t:"Les valeurs à connaître",x:"",box:"cos : 0 → 1 · π/6 → √3/2 · π/4 → √2/2 · π/3 → 1/2 · π/2 → 0 · π → −1<br>sin : 0 → 0 · π/6 → 1/2 · π/4 → √2/2 · π/3 → √3/2 · π/2 → 1 · π → 0"},
  {t:"Les relations",x:"",box:"cos²x + sin²x = 1 · cos(−x) = cos x · sin(−x) = −sin x · cos(π − x) = −cos x · sin(π − x) = sin x · cos(x + 2π) = cos x",
   ex:"sin x = 3/5 avec x entre 0 et π/2 : cos²x = 1 − 9/25 = 16/25, donc cos x = 4/5."}],
 pg:["La calculatrice doit être en radians.","cos se lit à l'horizontale, sin à la verticale.","π/3 a un cosinus de 1/2 (et non √3/2)."]},

p1j:{res:"Le <b>produit scalaire</b> de deux vecteurs est un nombre qui mesure « à quel point ils vont dans la même direction ». Il vaut 0 quand ils sont <b>perpendiculaires</b>. Trois façons de le calculer : avec les coordonnées (xx' + yy'), avec les normes et l'angle (‖u‖‖v‖cos θ), ou avec une projection.",
 use:"En physique, le travail d'une force est un produit scalaire : seule la part de la force dans le sens du déplacement compte. On l'utilise aussi pour calculer l'éclairage dans les jeux vidéo, ou tester si deux directions sont perpendiculaires.",
 hist:"La notion se dégage au XIXe siècle avec les travaux de Grassmann et Hamilton. Gibbs, physicien américain, lui donne vers 1880 sa forme et sa notation actuelles.",
 s:[{t:"Avec les coordonnées",x:"",box:"u→(x ; y), v→(x' ; y') : u→ · v→ = xx' + yy' · ‖u→‖ = √(x² + y²)",ex:"u→(3 ; 1), v→(2 ; −4) : 6 − 4 = 2."},
  {t:"Avec l'angle",x:"",fig:raw(320,140,`<line x1="40" y1="110" x2="270" y2="110" stroke="${BL}" stroke-width="3.5"/><path d="M262 104 L276 110 L262 116Z" fill="${BL}"/><line x1="40" y1="110" x2="180" y2="25" stroke="${VI}" stroke-width="3.5"/><path d="M168 26 L182 24 L174 36Z" fill="${VI}"/><line x1="180" y1="25" x2="180" y2="110" stroke="${OR}" stroke-dasharray="5 4" stroke-width="2"/><path d="M90 110 A50 50 0 0 0 83 84" fill="none" stroke="${NAV}" stroke-width="2"/>${T(100,96,'θ',NAV,14)}${T(255,130,'v→',BL,13)}${T(110,50,'u→',VI,13)}${T(115,128,'projeté de u→',OR,11)}`),cap:"Seule la partie de u→ dans la direction de v→ (le projeté) compte.",
   box:"u→ · v→ = ‖u→‖ × ‖v→‖ × cos θ · u→ ⊥ v→ ⟺ u→ · v→ = 0",ex:"‖u→‖ = 3, ‖v→‖ = 4, θ = 60° : 3 × 4 × 1/2 = 6."},
  {t:"Avec la projection",x:"Si H est le projeté de C sur la droite (AB), AB→ · AC→ = AB × AH, compté positivement si H est du côté de B, négativement sinon."},
  {t:"Propriétés et applications",x:"",box:"u→ · u→ = ‖u→‖² · Développements : ‖u→ + v→‖² = ‖u→‖² + 2u→·v→ + ‖v→‖²<br>Al-Kashi : a² = b² + c² − 2bc cos Â",ex:"Triangle de côtés 5 et 8 avec un angle de 60° entre eux : a² = 25 + 64 − 2 × 5 × 8 × 1/2 = 49, donc a = 7."}],
 pg:["Le produit scalaire est un nombre, pas un vecteur.","Angle obtus ⟹ produit scalaire négatif.","xx' + yy' : on multiplie x avec x, y avec y (pas en croix)."]},

p1k:{res:"La <b>probabilité conditionnelle</b> P_A(B) est la probabilité de B <b>sachant que</b> A est réalisé : on se restreint aux cas où A arrive. On la lit sur un <b>arbre pondéré</b> ; la <b>formule des probabilités totales</b> additionne les chemins, et deux événements sont <b>indépendants</b> si savoir l'un ne change rien à l'autre.",
 use:"Les tests médicaux : un test positif ne veut pas dire « malade à 99 % » quand la maladie est rare. Les filtres anti-spam, les assurances et la justice (fiabilité d'une preuve) raisonnent avec des probabilités conditionnelles.",
 hist:"Thomas Bayes, pasteur anglais, étudie comment mettre à jour une probabilité après une observation ; son texte est publié après sa mort, en 1763. Laplace en fait un outil général quelques années plus tard.",
 s:[{t:"Définition",x:"Parmi les cas où A arrive, quelle part réalise aussi B ?",box:"P_A(B) = P(A ∩ B) / P(A) · P(A ∩ B) = P(A) × P_A(B)",ex:"Dans une classe, 60 % de filles, et 30 % des filles font du latin : P(fille et latin) = 0,6 × 0,3 = 0,18."},
  {t:"L'arbre pondéré",x:"Sur chaque branche, on écrit une probabilité conditionnelle. On multiplie le long d'un chemin ; les branches issues d'un même nœud totalisent 1.",
   fig:raw(320,160,`<circle cx="20" cy="80" r="4" fill="${NAV}"/><line x1="20" y1="80" x2="110" y2="40" stroke="${VI}" stroke-width="2"/><line x1="20" y1="80" x2="110" y2="120" stroke="${BL}" stroke-width="2"/>${T(55,50,'0,6',VI,11)}${T(55,118,'0,4',BL,11)}${T(122,44,'A',VI,13)}${T(122,124,'Ā',BL,13)}<line x1="134" y1="40" x2="220" y2="20" stroke="${GR}" stroke-width="1.6"/><line x1="134" y1="40" x2="220" y2="60" stroke="${RE}" stroke-width="1.6"/><line x1="134" y1="120" x2="220" y2="100" stroke="${GR}" stroke-width="1.6"/><line x1="134" y1="120" x2="220" y2="140" stroke="${RE}" stroke-width="1.6"/>${T(176,24,'0,3',GR,10)}${T(176,64,'0,7',RE,10)}${T(176,104,'0,5',GR,10)}${T(176,144,'0,5',RE,10)}${T(232,24,'B : 0,18',GR,12,'start')}${T(232,64,'B̄',RE,12,'start')}${T(232,104,'B : 0,20',GR,12,'start')}${T(232,144,'B̄',RE,12,'start')}`),cap:"P(B) = 0,6 × 0,3 + 0,4 × 0,5 = 0,18 + 0,20 = 0,38."},
  {t:"Probabilités totales",x:"Pour trouver P(B), on additionne tous les chemins qui mènent à B.",box:"P(B) = P(A) P_A(B) + P(Ā) P_Ā(B)"},
  {t:"Indépendance",x:"",box:"A et B indépendants ⟺ P(A ∩ B) = P(A) × P(B) ⟺ P_A(B) = P(B)",ex:"Deux lancers de dé : obtenir 6 au premier ne change rien au second."}],
 pg:["P_A(B) ≠ P_B(A) : « malade sachant positif » n'est pas « positif sachant malade ».","Incompatibles ne veut pas dire indépendants.","Sur un arbre, on multiplie le long d'un chemin et on additionne entre chemins."]},

p1l:{res:"Une <b>variable aléatoire</b> X associe un nombre à chaque issue d'une expérience (un gain, un nombre de succès…). Sa <b>loi</b> donne la probabilité de chaque valeur. L'<b>espérance</b> E(X) est la valeur moyenne qu'on obtiendrait en répétant l'expérience très souvent ; la <b>variance</b> et l'<b>écart type</b> mesurent la dispersion.",
 use:"Un jeu est équitable si l'espérance du gain est nulle ; les casinos et les loteries ont toujours une espérance négative pour le joueur. Les assureurs calculent des espérances pour fixer le prix des contrats.",
 hist:"Pascal et Fermat, dans leurs lettres de 1654, résolvent le « problème des partis » : comment partager les mises d'un jeu interrompu. Huygens publie en 1657 le premier traité de probabilités, où apparaît l'espérance.",
 s:[{t:"Loi de probabilité",x:"On liste les valeurs possibles et leurs probabilités dans un tableau. La somme des probabilités vaut 1.",
   fig:raw(320,90,`${[['xᵢ','−2','0','5'],['P(X = xᵢ)','0,5','0,3','0,2']].map((r,i)=>r.map((v,j)=>`<rect x="${10+j*76}" y="${12+i*34}" width="76" height="34" fill="${j?'#fff':'#ede9fe'}" stroke="#c4b5fd"/>${T(48+j*76,34+i*34,v,NAV,13)}`).join('')).join('')}`),cap:"Un jeu : on perd 2 € une fois sur deux, on gagne 5 € une fois sur cinq."},
  {t:"Espérance",x:"Moyenne des valeurs, pondérée par leurs probabilités.",box:"E(X) = x₁p₁ + x₂p₂ + … + xₙpₙ",ex:"Le jeu ci-dessus : E(X) = −2 × 0,5 + 0 × 0,3 + 5 × 0,2 = −1 + 0 + 1 = 0 : jeu équitable."},
  {t:"Variance et écart type",x:"La variance est la moyenne des carrés des écarts à l'espérance.",box:"V(X) = Σ pᵢ(xᵢ − E(X))² = E(X²) − E(X)² · σ(X) = √V(X)",ex:"Pour le jeu : E(X²) = 4 × 0,5 + 25 × 0,2 = 7, V = 7 − 0 = 7, σ ≈ 2,65."},
  {t:"Transformation affine",x:"",box:"E(aX + b) = aE(X) + b · V(aX + b) = a²V(X)"}],
 pg:["La somme des probabilités doit faire 1 : sinon le tableau est faux.","L'espérance n'est pas forcément une valeur possible de X.","V(2X) = 4V(X), pas 2V(X)."]},

p1m:{res:"En <b>géométrie repérée</b>, on décrit droites et cercles par des équations. Une droite a une équation <b>ax + by + c = 0</b> ; le vecteur (a ; b) lui est <b>perpendiculaire</b> (vecteur normal) et (−b ; a) la dirige. Le cercle de centre (x₀ ; y₀) et de rayon r a pour équation <b>(x − x₀)² + (y − y₀)² = r²</b>.",
 use:"Les logiciels de dessin, de cartographie et de conception (CAO) manipulent ces équations en permanence ; un GPS calcule votre position comme l'intersection de cercles (ou de sphères) centrés sur les satellites.",
 hist:"Descartes et Fermat inventent, vers 1637, l'idée de traduire la géométrie en équations : c'est la géométrie analytique, qui permet de résoudre des problèmes de figures par le calcul.",
 s:[{t:"Équation cartésienne d'une droite",x:"",fig:plot({x:[-1,5],y:[-1,5],f:[[x=>3-0.5*x,VI]],ln:[[2,2,3,4,OR,0,3],[2,2,4,1,BL,0,3]],pt:[[2,2,'',NAV]],tx:[[3.6,4.3,'n→ (1 ; 2)',OR],[4.4,0.4,'u→ (2 ; −1)',BL]]}),cap:"x + 2y − 6 = 0 : vecteur normal (1 ; 2), vecteur directeur (2 ; −1).",
   box:"ax + by + c = 0 · vecteur normal n→(a ; b) · vecteur directeur u→(−b ; a)"},
  {t:"Trouver l'équation d'une droite",x:"Avec un point A et un vecteur normal n→(a ; b) : on écrit ax + by + c = 0 et on trouve c en remplaçant par les coordonnées de A.",
   ex:"Passant par A(1 ; 3), normal n→(2 ; −1) : 2x − y + c = 0, avec 2 − 3 + c = 0, donc c = 1. Droite 2x − y + 1 = 0."},
  {t:"Équation d'un cercle",x:"Un point M est sur le cercle si sa distance au centre vaut r : c'est Pythagore.",
   fig:plot({x:[-1,6],y:[-1,6],f:[[x=>2+Math.sqrt(Math.max(0,4-(x-3)**2)),VI,1,5],[x=>2-Math.sqrt(Math.max(0,4-(x-3)**2)),VI,1,5]],ln:[[3,2,4.414,3.414,OR,0,2]],pt:[[3,2,'Ω(3 ; 2)',NAV,-30,16]],tx:[[4.2,2.4,'r = 2',OR]]}),cap:"(x − 3)² + (y − 2)² = 4.",
   box:"(x − x₀)² + (y − y₀)² = r²"},
  {t:"Reconnaître un cercle (forme développée)",x:"On complète les carrés en x et en y.",ex:"x² − 6x + y² + 4y = 3 : (x − 3)² − 9 + (y + 2)² − 4 = 3, donc (x − 3)² + (y + 2)² = 16 : centre (3 ; −2), rayon 4."}],
 pg:["Le vecteur normal est (a ; b), le vecteur directeur (−b ; a) : ne pas les confondre.","(y + 2)² correspond à y₀ = −2.","Le second membre vaut r², pas r : r² = 16 donne r = 4."]},

t11:{res:"Le <b>raisonnement par récurrence</b> prouve qu'une propriété est vraie pour tous les entiers, comme une rangée de dominos : le premier tombe (<b>initialisation</b>), et chaque domino qui tombe fait tomber le suivant (<b>hérédité</b>). Il sert surtout pour les suites définies par uₙ₊₁ = f(uₙ).",
 use:"Les suites modélisent tout ce qui évolue par étapes : un capital placé à intérêts, une population d'une année sur l'autre, un médicament qui s'élimine chaque nuit. La récurrence sert aussi en informatique, pour prouver qu'un programme qui boucle donne le bon résultat.",
 hist:"Le principe apparaît chez Pascal (1654), dans son Traité du triangle arithmétique. Le mot « récurrence » et sa formulation moderne viennent de Peano et Dedekind, à la fin du XIXe siècle, qui en font un des fondements des nombres entiers.",
 s:[{t:"Le principe des dominos",x:"On veut montrer qu'une propriété P(n) est vraie pour tout n ≥ n₀. Deux étapes suffisent.",
   fig:raw(320,90,[0,1,2,3,4,5].map(k=>{const x=25+k*50,f=k<3;return `<rect x="${x}" y="${f?30:20}" width="14" height="55" rx="2" fill="${f?VI:'#c4b5fd'}" transform="rotate(${f?28:0} ${x+7} 85)"/>`;}).join('')+T(300,15,'chaque domino fait tomber le suivant',OR,11,'end')),
   box:"<b>Initialisation</b> : P(n₀) est vraie.<br><b>Hérédité</b> : pour tout n ≥ n₀, si P(n) est vraie, alors P(n + 1) est vraie.<br><b>Conclusion</b> : P(n) est vraie pour tout n ≥ n₀.",
   ex:"Montrer que 2ⁿ ≥ n + 1. Initialisation : 2⁰ = 1 ≥ 1. Hérédité : si 2ⁿ ≥ n + 1, alors 2ⁿ⁺¹ = 2 × 2ⁿ ≥ 2n + 2 ≥ n + 2. Donc c'est vrai pour tout n."},
  {t:"Suites arithmétiques et géométriques",x:"Arithmétique : on ajoute toujours le même nombre r. Géométrique : on multiplie toujours par le même nombre q.",
   fig:plot({x:[0,6],y:[0,9],pt:[0,1,2,3,4,5].map(n=>[n,1+1.4*n,'',BL]).concat([0,1,2,3].map(n=>[n,2**n,'',VI])),tx:[[5,7.6,'+1,4 : droite',BL],[2.4,8.5,'×2 : explose',VI]]}),cap:"Arithmétique : points alignés. Géométrique (q > 1) : croissance de plus en plus rapide.",
   box:"Arithmétique : uₙ = u₀ + nr · 1 + 2 + … + n = n(n + 1)/2<br>Géométrique : uₙ = u₀ × qⁿ · 1 + q + … + qⁿ = (qⁿ⁺¹ − 1)/(q − 1) (q ≠ 1)",
   ex:"u₀ = 3, q = 2 : u₅ = 3 × 2⁵ = 96. Somme 1 + 2 + … + 100 = 100 × 101 / 2 = 5 050."},
  {t:"Sens de variation",x:"On compare deux termes consécutifs : on étudie le signe de uₙ₊₁ − uₙ (ou, si tout est positif, on compare uₙ₊₁/uₙ à 1).",
   box:"uₙ₊₁ − uₙ ≥ 0 pour tout n ⟹ (uₙ) croissante · ≤ 0 ⟹ décroissante"},
  {t:"Suites uₙ₊₁ = f(uₙ) et limite",x:"Si une telle suite converge vers ℓ (et f est continue), alors ℓ = f(ℓ) : on trouve la limite en résolvant cette équation. On prouve souvent la convergence par récurrence (bornée + monotone).",
   box:"uₙ → ℓ et uₙ₊₁ = f(uₙ), f continue ⟹ ℓ = f(ℓ)",
   ex:"uₙ₊₁ = 0,5uₙ + 3 : ℓ = 0,5ℓ + 3 donne ℓ = 6."}],
 pg:["Oublier l'initialisation : une hérédité seule ne prouve rien (rien ne fait tomber le premier domino).","Dans l'hérédité, on suppose P(n) pour UN n fixé, pas pour tous.","ℓ = f(ℓ) donne la limite seulement si l'on sait que la suite converge."]},

t12:{res:"Sur le <b>cercle trigonométrique</b> (rayon 1), le point associé à l'angle x a pour coordonnées (<b>cos x</b> ; <b>sin x</b>). En faisant tourner le point et en traçant ses coordonnées, on obtient deux courbes en vagues, de période 2π. cos est paire, sin est impaire, et leurs dérivées s'échangent : (sin x)' = cos x, (cos x)' = −sin x.",
 use:"Tout ce qui oscille se décrit avec sinus et cosinus : le son, la lumière, le courant alternatif (50 oscillations par seconde en France), les marées, le mouvement d'un ressort. Les téléphones et le Wi-Fi découpent les signaux en sommes de sinus.",
 hist:"Les tables de cordes de l'astronome grec Hipparque (IIe siècle av. J.-C.) sont l'ancêtre du sinus. Le mot vient d'une traduction latine d'un mot arabe, lui-même tiré du sanscrit. Euler, au XVIIIe siècle, en fait des fonctions au sens moderne.",
 s:[{t:"Le cercle trigonométrique",x:"cos x se lit sur l'axe horizontal, sin x sur l'axe vertical. Pythagore dans le triangle donne la relation fondamentale.",
   fig:raw(320,200,(()=>{const cx=150,cy=100,R=80,t=0.9,mx=cx+R*Math.cos(t),my=cy-R*Math.sin(t);return `<line x1="50" y1="${cy}" x2="250" y2="${cy}" stroke="#94a3b8"/><line x1="${cx}" y1="10" x2="${cx}" y2="190" stroke="#94a3b8"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${NAV}" stroke-width="2"/><line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="${NAV}" stroke-width="2"/><line x1="${mx}" y1="${my}" x2="${mx}" y2="${cy}" stroke="${RE}" stroke-width="3"/><line x1="${cx}" y1="${cy}" x2="${mx}" y2="${cy}" stroke="${BL}" stroke-width="3"/><circle cx="${mx}" cy="${my}" r="5" fill="${VI}"/>${T(mx+10,my-6,'M',VI,13,'start')}${T((cx+mx)/2,cy+18,'cos x',BL,12)}${T(mx+8,(cy+my)/2+4,'sin x',RE,12,'start')}${T(cx+22,cy-8,'x',OR,12)}`;})()),
   box:"M(cos x ; sin x) · −1 ≤ cos x ≤ 1 · −1 ≤ sin x ≤ 1 · cos²x + sin²x = 1"},
  {t:"Les valeurs à connaître",x:"",box:"<table style=\"border-collapse:collapse;width:100%;font-size:14.5px;text-align:center\"><tr><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">x</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">0</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">π/6</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">π/4</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">π/3</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">π/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">π</td></tr><tr><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">cos</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">1</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">√3/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">√2/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">1/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">0</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">−1</td></tr><tr><td style=\"border:1px solid #bbf7d0;padding:4px 2px;font-weight:800;\">sin</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">0</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">1/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">√2/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">√3/2</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">1</td><td style=\"border:1px solid #bbf7d0;padding:4px 2px;\">0</td></tr></table>"},
  {t:"Les courbes",x:"En déroulant le tour, on obtient deux vagues décalées d'un quart de tour (π/2).",
   fig:plot({x:[-3.3,6.6],y:[-1.6,1.6],h:170,f:[[Math.cos,BL],[Math.sin,RE]],tx:[[-2.3,1.3,'cos',BL],[1.6,1.3,'sin',RE]]}),cap:"Période 2π ≈ 6,28. La courbe de cos est symétrique par rapport à l'axe vertical (paire).",
   box:"cos(x + 2π) = cos x · sin(x + 2π) = sin x<br>cos(−x) = cos x (paire) · sin(−x) = −sin x (impaire)<br>cos(π − x) = −cos x · sin(π − x) = sin x"},
  {t:"Dérivées",x:"",box:"(sin x)' = cos x · (cos x)' = −sin x<br>(sin(ax + b))' = a cos(ax + b) · (cos(ax + b))' = −a sin(ax + b)",
   ex:"f(x) = sin(3x) : f'(x) = 3 cos(3x). Sur [0 ; π/6], cos(3x) ≥ 0, donc f est croissante."}],
 pg:["Les angles se mesurent en radians : π, pas 180.","sin(2x) ≠ 2 sin x.","(cos x)' = −sin x : ne pas oublier le signe moins."]},

t13:{res:"Une <b>équation différentielle</b> relie une fonction inconnue y à sa dérivée y'. La plus importante, <b>y' = ay</b>, dit que la vitesse de variation est proportionnelle à la quantité : ses solutions sont les fonctions <b>y = C e^(ax)</b>. Avec un terme constant, y' = ay + b a pour solutions y = C e^(ax) − b/a. Une condition de départ fixe C.",
 use:"Croissance d'une population ou d'un capital, désintégration radioactive (datation au carbone 14), refroidissement d'un café, charge d'un condensateur, propagation d'une épidémie au début : tous ces phénomènes obéissent à des équations différentielles.",
 hist:"Newton et Leibniz les inventent avec le calcul différentiel, à la fin du XVIIe siècle, pour décrire le mouvement des planètes. Newton formule lui-même la loi du refroidissement. Au XVIIIe siècle, les Bernoulli et Euler apprennent à les résoudre.",
 s:[{t:"Ce qu'est une équation différentielle",x:"L'inconnue n'est pas un nombre mais une fonction. Résoudre, c'est trouver toutes les fonctions qui vérifient l'égalité. Vérifier une solution est facile : on dérive et on remplace.",
   ex:"y = 5e^(2x) est solution de y' = 2y : y' = 10e^(2x) = 2 × 5e^(2x) = 2y ✓."},
  {t:"y' = ay",x:"",fig:plot({x:[0,4],y:[0,5],f:[[x=>e(0.45*x),VI],[x=>2*e(0.45*x),VI,0,4,1.6],[x=>4.5*e(-0.7*x),BL]],tx:[[3.5,4.5,'a > 0 : croissance',VI],[2.8,0.9,'a < 0 : décroissance',BL]]}),cap:"Une famille de courbes : une par valeur de C.",
   box:"y' = ay ⟺ y(x) = C e^(ax), C réel. Avec y(0) = y₀ : y(x) = y₀ e^(ax)."},
  {t:"y' = ay + b",x:"On cherche d'abord la solution constante (y' = 0, donc y = −b/a), puis on ajoute toutes les solutions de y' = ay.",
   fig:plot({x:[0,5],y:[0,6],f:[[x=>2+3.5*e(-0.8*x),VI],[x=>2-1.6*e(-0.8*x),BL]],ln:[[0,2,5,2,OR,1]],tx:[[4,2.45,'y = −b/a',OR]]}),cap:"Si a < 0, toutes les solutions se rapprochent de la solution constante −b/a.",
   box:"y' = ay + b (a ≠ 0) ⟺ y(x) = C e^(ax) − b/a",
   ex:"Café : T' = −0,05(T − 20) = −0,05T + 1. Solution constante 20 ; T(t) = C e^(−0,05t) + 20. Si T(0) = 80, C = 60 : T(t) = 60e^(−0,05t) + 20 → 20 °C."},
  {t:"y' = f(x) : retour aux primitives",x:"Quand y' ne dépend que de x, les solutions sont les primitives de f.",
   box:"y' = f(x) ⟺ y = F(x) + C, F primitive de f"}],
 pg:["y' = −3y : solutions C e^(−3x) (le signe de a passe dans l'exposant).","La constante de y' = ay + b est −b/a, pas b.","Ne pas oublier C : il y a une infinité de solutions, la condition initiale en choisit une."]},

t14:{res:"Additionner des variables aléatoires : l'<b>espérance</b> s'additionne toujours ; la <b>variance</b> s'additionne quand les variables sont <b>indépendantes</b>. Conséquence : la moyenne de n essais indépendants a la même espérance, mais une variance n fois plus petite. C'est pour cela que les moyennes deviennent prévisibles : c'est la <b>loi des grands nombres</b>.",
 use:"C'est la base des sondages (interroger 1 000 personnes suffit pour une marge d'environ 3 %), des assurances (le hasard individuel s'équilibre sur des milliers de contrats) et du contrôle qualité.",
 hist:"Jacques Bernoulli démontre la première loi des grands nombres (Ars Conjectandi, 1713). Bienaymé (1853) et Tchebychev (1867) donnent l'inégalité qui porte leurs noms et permet de la prouver simplement.",
 s:[{t:"Espérance d'une somme",x:"",box:"E(X + Y) = E(X) + E(Y) (toujours) · E(aX + b) = aE(X) + b",ex:"Somme de deux dés : 3,5 + 3,5 = 7."},
  {t:"Variance d'une somme",x:"La variance mesure la dispersion « au carré » : multiplier X par a multiplie la variance par a². Pour une somme, il faut l'indépendance.",
   box:"V(aX + b) = a² V(X) · X, Y indépendantes ⟹ V(X + Y) = V(X) + V(Y)",
   ex:"X ~ B(n ; p) est la somme de n variables de Bernoulli indépendantes (chacune : E = p, V = p(1 − p)), d'où E(X) = np et V(X) = np(1 − p)."},
  {t:"La moyenne de n essais",x:"On répète n fois la même expérience, de façon indépendante, et on fait la moyenne Mₙ. Elle a la même espérance m, mais elle est bien moins dispersée.",
   fig:raw(320,140,(()=>{const g=(s,c,h)=>{let d='';for(let x=-4;x<=4.01;x+=0.1){const X=160+x*35,Y=125-h*Math.exp(-x*x/(2*s*s));d+=(d?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1);}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="3"/>`;};return `<line x1="15" y1="125" x2="305" y2="125" stroke="${NAV}"/>`+g(1.6,BL,35)+g(0.5,VI,105)+T(255,95,'1 essai',BL,12)+T(205,30,'moyenne de 10',VI,12)+T(160,138,'m',NAV,12);})()),cap:"La moyenne de 10 essais (violet) est beaucoup plus resserrée autour de m.",
   box:"E(Mₙ) = m · V(Mₙ) = V/n · σ(Mₙ) = σ/√n"},
  {t:"Bienaymé-Tchebychev et loi des grands nombres",x:"L'inégalité dit qu'il est rare d'être loin de la moyenne quand la variance est petite. Appliquée à Mₙ, dont la variance tend vers 0, elle donne la loi des grands nombres.",
   box:"P(|X − E(X)| ≥ t) ≤ V(X)/t² · Loi des grands nombres : P(|Mₙ − m| ≥ t) → 0 quand n → +∞",
   ex:"Pièce équilibrée : la fréquence de pile se rapproche de 0,5. L'écart en nombre de piles peut grandir, mais la proportion se stabilise."}],
 pg:["V(X + Y) = V(X) + V(Y) seulement si X et Y sont indépendantes.","V(2X) = 4V(X), pas 2V(X).","La loi des grands nombres ne dit pas que le hasard « rattrape » ses écarts : chaque lancer reste indépendant."]},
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
