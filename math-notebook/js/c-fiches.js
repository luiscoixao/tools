/* =====================================================================
   FICHES COMPLÈTES PAR CHAPITRE (Première) — ajoutées sous l'essentiel du cours.
   Structure : vocabulaire · méthodes pas à pas · pièges · à retenir.
   ===================================================================== */
(function(){
const H=(t)=>`<div class="fi-h">${t}</div>`;
const L=a=>`<ul class="fi-l">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const M=(titre,etapes)=>`<div class="fi-m"><b>${titre}</b><ol>${etapes.map(x=>`<li>${x}</li>`).join('')}</ol></div>`;
const R=t=>`<div class="fi-r">${t}</div>`;

/* cercle trigonométrique animé : un curseur fait tourner le point M ; cos et sin se lisent sur le cercle et se tracent en courbes */
const EX={0:['1','0'],30:['√3/2','1/2'],45:['√2/2','√2/2'],60:['1/2','√3/2'],90:['0','1'],120:['−1/2','√3/2'],135:['−√2/2','√2/2'],150:['−√3/2','1/2'],180:['−1','0'],210:['−√3/2','−1/2'],225:['−√2/2','−√2/2'],240:['−1/2','−√3/2'],270:['0','−1'],300:['1/2','−√3/2'],315:['√2/2','−√2/2'],330:['√3/2','−1/2'],360:['1','0']};
const RAD={0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π',210:'7π/6',225:'5π/4',240:'4π/3',270:'3π/2',300:'5π/3',315:'7π/4',330:'11π/6',360:'2π'};
function trigSVG(deg){deg=+deg;const t=deg*Math.PI/180,c=Math.cos(t),s=Math.sin(t),cx=150,cy=105,R=82,mx=cx+R*c,my=cy-R*s;
  const gx=th=>32+th/(2*Math.PI)*256,y0=300,A=58,gy=v=>y0-A*v,fmt=v=>(Math.abs(v)<1e-9?0:v).toFixed(2).replace('.',',').replace('-','−');
  const path=(f,to)=>{let d='';for(let k=0;k<=to+1e-9;k+=Math.PI/60)d+=(d?'L':'M')+gx(k).toFixed(1)+' '+gy(f(k)).toFixed(1);return d;};
  const ex=EX[deg],cosT=ex?ex[0]:fmt(c),sinT=ex?ex[1]:fmt(s);
  let g=`<svg viewBox="0 0 300 380" style="width:100%;max-width:340px;display:block;margin:0 auto">`;
  g+=`<line x1="40" y1="${cy}" x2="262" y2="${cy}" stroke="#94a3b8"/><line x1="${cx}" y1="12" x2="${cx}" y2="198" stroke="#94a3b8"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#1e1b4b" stroke-width="2"/>`;
  [0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330].forEach(a=>{const r=a*Math.PI/180;g+=`<circle cx="${cx+R*Math.cos(r)}" cy="${cy-R*Math.sin(r)}" r="2.2" fill="#94a3b8"/>`;});
  g+=`<path d="M${cx+22} ${cy} A22 22 0 ${deg>180?1:0} 0 ${cx+22*c} ${cy-22*s}" fill="none" stroke="#ea580c" stroke-width="2"/>`;
  g+=`<line x1="${mx}" y1="${my}" x2="${mx}" y2="${cy}" stroke="#2563eb" stroke-dasharray="4 3"/><line x1="${mx}" y1="${my}" x2="${cx}" y2="${my}" stroke="#ea580c" stroke-dasharray="4 3"/>`;
  g+=`<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${cy}" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${my}" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>`;
  g+=`<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#1e1b4b" stroke-width="2.5"/><circle cx="${mx}" cy="${my}" r="6" fill="#fff" stroke="#1e1b4b" stroke-width="3"/>`;
  g+=`<text x="${mx+(c>=0?10:-10)}" y="${my-(s>=0?8:-16)}" text-anchor="${c>=0?'start':'end'}" font-size="14" font-weight="800" fill="#1e1b4b">M</text>`;
  g+=`<text x="270" y="${cy+4}" font-size="12" fill="#64748b">0</text><text x="${cx+5}" y="16" font-size="12" fill="#64748b">π/2</text><text x="20" y="${cy+4}" font-size="12" fill="#64748b">π</text><text x="${cx+5}" y="200" font-size="12" fill="#64748b">3π/2</text>`;
  g+=`<line x1="28" y1="${y0}" x2="294" y2="${y0}" stroke="#94a3b8"/><line x1="32" y1="${y0-A-8}" x2="32" y2="${y0+A+8}" stroke="#94a3b8"/>`;
  [[Math.PI/2,'π/2'],[Math.PI,'π'],[3*Math.PI/2,'3π/2'],[2*Math.PI,'2π']].forEach(([v,l])=>{g+=`<line x1="${gx(v)}" y1="${y0-3}" x2="${gx(v)}" y2="${y0+3}" stroke="#64748b"/><text x="${gx(v)}" y="${y0+16}" text-anchor="middle" font-size="11" fill="#64748b">${l}</text>`;});
  g+=`<text x="26" y="${gy(1)+4}" text-anchor="end" font-size="11" fill="#64748b">1</text><text x="26" y="${gy(-1)+4}" text-anchor="end" font-size="11" fill="#64748b">−1</text>`;
  g+=`<path d="${path(Math.cos,2*Math.PI)}" fill="none" stroke="#2563eb" stroke-opacity=".18" stroke-width="2"/><path d="${path(Math.sin,2*Math.PI)}" fill="none" stroke="#ea580c" stroke-opacity=".18" stroke-width="2"/>`;
  if(t>0){g+=`<path d="${path(Math.cos,t)}" fill="none" stroke="#2563eb" stroke-width="3"/><path d="${path(Math.sin,t)}" fill="none" stroke="#ea580c" stroke-width="3"/>`;}
  g+=`<line x1="${gx(t)}" y1="${gy(c)}" x2="${gx(t)}" y2="${gy(s)}" stroke="#94a3b8" stroke-dasharray="3 3"/><circle cx="${gx(t)}" cy="${gy(c)}" r="5" fill="#2563eb"/><circle cx="${gx(t)}" cy="${gy(s)}" r="5" fill="#ea580c"/>`;
  g+=`</svg>`;
  g+=`<div style="display:flex;gap:6px;justify-content:center;margin:6px 0;font-weight:800;font-size:.95em;text-align:center"><div style="flex:1;background:#fef9c3;border-radius:10px;padding:6px">angle<br>${deg}° · ${RAD[deg]||(deg+'°')}</div><div style="flex:1;background:#dbeafe;border-radius:10px;padding:6px;color:#1d4ed8">cos = abscisse<br>${cosT}</div><div style="flex:1;background:#ffedd5;border-radius:10px;padding:6px;color:#c2410c">sin = ordonnée<br>${sinT}</div></div>`;
  return g;}
window.trigUpd=v=>{document.querySelectorAll('.trigw').forEach(e=>e.innerHTML=trigSVG(v));};
const TRIGW=`<div style="margin:6px 0 10px"><div style="font-weight:900;text-align:center;margin-bottom:4px">🎛️ Fais tourner le point M</div><div class="trigw">${trigSVG(60)}</div><input type="range" min="0" max="360" step="15" value="60" oninput="trigUpd(this.value)" style="width:100%;accent-color:#7c3aed"><div style="font-size:.88em;color:#64748b;text-align:center">Le trait bleu (cos) et le trait orange (sin) du cercle deviennent les deux courbes du dessous.</div></div>`;
/* ---------- animations à curseurs (dans l'esprit des vidéos « Astuce Math ») ---------- */
const WG={};
const fv=v=>{v=Math.round(v*100)/100;return String(v).replace('.',',').replace('-','−');};
function widget(key,title,sliders,draw,caption){WG[key]=draw;const v={};sliders.forEach(s=>v[s.k]=s.v);
  return `<div class="wg" data-k="${key}"><div class="wg-t">🎛️ ${title}</div><div class="wg-o">${draw(v)}</div>${sliders.map(s=>`<label class="wg-s"><span>${s.l} = <b>${fv(s.v)}</b></span><input type="range" data-p="${s.k}" min="${s.min}" max="${s.max}" step="${s.st}" value="${s.v}" oninput="wUpd(this)"></label>`).join('')}<div class="wg-c">${caption}</div></div>`;}
window.wUpd=el=>{const w=el.closest('.wg'),v={};w.querySelectorAll('input[data-p]').forEach(i=>{v[i.dataset.p]=+i.value;i.parentNode.querySelector('b').textContent=fv(i.value);});w.querySelector('.wg-o').innerHTML=WG[w.dataset.k](v);};
// repère : x de x0 à x1, y de y0 à y1
function plot(x0,x1,y0,y1,body,H){const W=300;H=H||230;const X=x=>(x-x0)/(x1-x0)*W,Y=y=>H-(y-y0)/(y1-y0)*H;
  let g=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:340px;display:block;margin:0 auto;background:#fff">`;
  for(let x=Math.ceil(x0);x<=x1;x++)g+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#eef0f5"/>`;
  for(let y=Math.ceil(y0);y<=y1;y++)g+=`<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#eef0f5"/>`;
  g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="#1e1b4b" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="#1e1b4b" stroke-width="1.5"/>`;
  const api={X,Y,
    f:(fn,col,w,a,b)=>{let d='',on=false;for(let x=(a??x0);x<=(b??x1)+1e-9;x+=(x1-x0)/240){const y=fn(x);if(y<y0-2||y>y1+2){on=false;continue;}d+=(on?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);on=true;}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w||3}"/>`;},
    pt:(x,y,col,l,dx,dy)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="${col}" stroke="#fff" stroke-width="2"/>${l?`<text x="${X(x)+(dx??8)}" y="${Y(y)+(dy??-8)}" font-size="13" font-weight="800" fill="${col}">${l}</text>`:''}`,
    seg:(a,b,c,d,col,w,dash)=>`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col}" stroke-width="${w||2}" ${dash?'stroke-dasharray="5 4"':''}/>`,
    tx:(x,y,t,col,sz,anc)=>`<text x="${X(x)}" y="${Y(y)}" font-size="${sz||12}" font-weight="700" fill="${col||'#64748b'}" text-anchor="${anc||'middle'}">${t}</text>`};
  return g+body(api)+'</svg>';}
const box=(t,bg,c)=>`<div style="background:${bg||'#f5f3ff'};color:${c||'#1e1b4b'};border-radius:10px;padding:7px 10px;margin:6px 0;font-weight:700;text-align:center">${t}</div>`;
const sgn=(v,u)=>v<0?`− ${fv(-v)}${u||''}`:`+ ${fv(v)}${u||''}`;
const WGT={
p1b:widget('parab','Déplace la parabole',[{k:'a',l:'a',min:-2,max:2,st:.5,v:1},{k:'al',l:'α',min:-3,max:3,st:1,v:1},{k:'be',l:'β',min:-3,max:3,st:1,v:-2}],
 v=>{const a=v.a||.5;return plot(-5,5,-5,5,p=>p.seg(v.al,-5,v.al,5,'#94a3b8',1.5,1)+p.f(x=>a*(x-v.al)**2+v.be,'#7c3aed')+p.pt(v.al,v.be,'#ea580c',`S(${fv(v.al)} ; ${fv(v.be)})`))
  +box(`y = ${a===1?'':a===-1?'−':fv(a)}(x ${sgn(-v.al)})² ${sgn(v.be)}`.replace(' + 0)',')').replace('(x − 0)','x').replace('(x)','x').replace(' + 0`','`'))+box(a>0?`a > 0 : U, minimum ${fv(v.be)}`:`a < 0 : ∩, maximum ${fv(v.be)}`,a>0?'#dcfce7':'#fee2e2');},
 'α décale à gauche ou à droite (attention : x − α), β monte ou descend, a ouvre, ferme ou retourne la parabole.'),
p1a:widget('disc','Fais monter la parabole y = x² − 2x + c',[{k:'c',l:'c',min:-3,max:4,st:1,v:-3}],
 v=>{const d=4-4*v.c,r=d>=0?[(2-Math.sqrt(d))/2,(2+Math.sqrt(d))/2]:[];return plot(-3,5,-5,6,p=>p.f(x=>x*x-2*x+v.c,'#7c3aed')+(d>0?p.pt(r[0],0,'#ea580c',fv(r[0]),-14,18)+p.pt(r[1],0,'#ea580c',fv(r[1]),4,18):d===0?p.pt(1,0,'#ea580c','1',4,18):''))
  +box(`Δ = b² − 4ac = (−2)² − 4 × 1 × ${v.c<0?'('+fv(v.c)+')':fv(v.c)} = ${fv(d)}`)+box(d>0?'Δ > 0 : la courbe coupe l\'axe 2 fois → 2 solutions':d===0?'Δ = 0 : elle touche l\'axe une fois → 1 solution':'Δ < 0 : elle ne touche pas l\'axe → aucune solution',d>0?'#dcfce7':d===0?'#fef9c3':'#fee2e2');},
 'Les solutions de x² − 2x + c = 0 sont les points où la courbe touche l\'axe horizontal.'),
p1e:widget('tang','Promène la tangente sur y = x²/2',[{k:'a',l:'a',min:-3,max:3,st:.5,v:1}],
 v=>{const a=v.a,col=a>0?'#16a34a':a<0?'#dc2626':'#64748b';return plot(-4,4,-1.5,6,p=>p.f(x=>x*x/2,'#7c3aed')+p.f(x=>a*(x-a)+a*a/2,col,2.5)+p.seg(a,a*a/2,a+1,a*a/2,'#64748b',1.5,1)+p.seg(a+1,a*a/2,a+1,a*a/2+a,col,1.5,1)+p.tx(a+1.35,a*a/2+a/2,(a>=0?'+':'')+fv(a),col,12,'start')+p.pt(a,a*a/2,'#1e1b4b','A'))
  +box(`pente de la tangente en ${fv(a)} : f'(${fv(a)}) = ${fv(a)}`,'#f5f3ff')+box(a>0?'pente > 0 : la courbe monte':a<0?'pente < 0 : la courbe descend':'pente 0 : tangente horizontale, c\'est le creux',a>0?'#dcfce7':a<0?'#fee2e2':'#fef9c3');},
 'Le petit escalier : on avance de 1, la tangente monte (ou descend) de f\'(a).'),
p1g:widget('vari','Suis le signe de f\' sur f(x) = x³/3 − x',[{k:'a',l:'x',min:-2.5,max:2.5,st:.25,v:-2}],
 v=>{const a=v.a,f=x=>x**3/3-x,d=a*a-1,col=d>0?'#16a34a':d<0?'#dc2626':'#64748b';return plot(-3,3,-3,3,p=>p.f(f,'#7c3aed')+p.f(x=>d*(x-a)+f(a),col,2.5,a-1,a+1)+p.pt(-1,f(-1),'#ea580c','max',-12,-10)+p.pt(1,f(1),'#ea580c','min',4,20)+p.pt(a,f(a),'#1e1b4b',''))
  +box(`f'(${fv(a)}) = ${fv(a)}² − 1 = ${fv(d)}`)+box(d>0?'f\' > 0 : f est croissante ici ↗':d<0?'f\' < 0 : f est décroissante ici ↘':'f\' = 0 : sommet ou creux',d>0?'#dcfce7':d<0?'#fee2e2':'#fef9c3');},
 'f\'(x) = x² − 1 change de signe en −1 (maximum) et en 1 (minimum).'),
p1c:widget('arith','Construis une suite arithmétique',[{k:'u',l:'u₀',min:0,max:4,st:1,v:1},{k:'r',l:'raison r',min:-1,max:2,st:.5,v:1}],
 v=>{const t=[...Array(8)].map((_,n)=>v.u+n*v.r);return plot(-.5,8,-4,18,p=>t.map((y,n)=>p.seg(n,0,n,y,'#c4b5fd',10)+p.pt(n,y,'#7c3aed','')).join('')+p.tx(7,t[7]+1.3,'u₇ = '+fv(t[7]),'#7c3aed',12,'end'))
  +box(`${t.slice(0,5).map(fv).join(' ; ')} … : on ajoute ${fv(v.r)} à chaque pas`)+box(`u(n) = ${fv(v.u)} ${sgn(v.r)} × n`,'#fef9c3');},
 'Les sommets des barres sont alignés : une suite arithmétique pousse en ligne droite.'),
p1d:widget('geom','Construis une suite géométrique',[{k:'u',l:'u₀',min:1,max:3,st:1,v:1},{k:'q',l:'raison q',min:.5,max:2,st:.5,v:2}],
 v=>{const t=[...Array(7)].map((_,n)=>v.u*v.q**n);const top=Math.max(8,Math.min(70,Math.max(...t)));return plot(-.5,7,-top/12,top*1.1,p=>t.map((y,n)=>p.seg(n,0,n,Math.min(y,top*1.1),'#fdba74',10)+p.pt(n,Math.min(y,top*1.1),'#ea580c','')).join(''))
  +box(`${t.slice(0,5).map(fv).join(' ; ')} … : on multiplie par ${fv(v.q)} à chaque pas`)+box(v.q>1?'q > 1 : ça s\'envole de plus en plus vite':v.q<1?'q < 1 : ça fond vers 0':'q = 1 : constante','#fef9c3');},
 'Comparer avec la suite arithmétique : ici les barres ne sont plus alignées, elles accélèrent.'),
p1j:widget('scal','Ouvre l\'angle entre u→ et v→',[{k:'t',l:'angle (°)',min:0,max:180,st:15,v:60}],
 v=>{const t=v.t*Math.PI/180,ps=3*2*Math.cos(t),c=Math.abs(ps)<1e-9?0:ps,col=c>0?'#16a34a':c<0?'#dc2626':'#ea580c';return plot(-3.5,3.5,-1,3.2,p=>p.seg(0,0,3,0,'#7c3aed',4)+p.seg(0,0,2*Math.cos(t),2*Math.sin(t),'#ea580c',4)+p.tx(3,.25,'u (3)','#7c3aed',13,'end')+p.tx(2*Math.cos(t),2*Math.sin(t)+.3,'v (2)','#ea580c',13)+(Math.abs(c)<1e-9?`<polyline points="${p.X(.35)},${p.Y(0)} ${p.X(.35)},${p.Y(.35)} ${p.X(0)},${p.Y(.35)}" fill="none" stroke="#1e1b4b" stroke-width="2"/>`:''),190)
  +box(`u→·v→ = 3 × 2 × cos ${v.t}° = ${fv(c)}`)+box(c>0?'angle aigu : produit scalaire positif':c<0?'angle obtus : produit scalaire négatif':'angle droit : produit scalaire nul',c>0?'#dcfce7':c<0?'#fee2e2':'#fef9c3');},
 'Le produit scalaire mesure « à quel point » les deux vecteurs vont dans le même sens.'),
s2g2:widget('droite','Règle la droite y = mx + p',[{k:'m',l:'pente m',min:-3,max:3,st:.5,v:2},{k:'p',l:'p',min:-3,max:3,st:1,v:1}],
 v=>plot(-5,5,-5,5,p=>p.f(x=>v.m*x+v.p,'#7c3aed')+p.seg(0,v.p,1,v.p,'#64748b',1.5,1)+p.seg(1,v.p,1,v.p+v.m,'#ea580c',2,1)+p.tx(1.3,v.p+v.m/2,(v.m>=0?'+':'')+fv(v.m),'#ea580c',12,'start')+p.pt(0,v.p,'#ea580c','p = '+fv(v.p),-52,-6))
  +box(`y = ${fv(v.m)}x ${sgn(v.p)}`)+box(v.m>0?'m > 0 : la droite monte':v.m<0?'m < 0 : elle descend':'m = 0 : horizontale','#fef9c3'),
 'p : là où la droite coupe l\'axe vertical. m : de combien elle monte quand on avance de 1.'),
};
const F={
p1a:H('📚 Vocabulaire')+L([
 '<b>Trinôme</b> : une expression ax² + bx + c (a ≠ 0). Ex. : 2x² − 3x + 1 (a = 2, b = −3, c = 1).',
 '<b>Racine</b> (ou solution) : une valeur de x qui rend le trinôme égal à 0. Sur le dessin, c\'est là où la courbe coupe l\'axe horizontal.',
 '<b>Discriminant</b> Δ = b² − 4ac : un nombre qui dit combien il y a de racines.'])
+H('🛠️ Méthodes')
+M('Résoudre ax² + bx + c = 0 avec Δ',['Repérer a, b, c (avec leurs signes).','Calculer Δ = b² − 4ac.','Δ > 0 : deux racines x = (−b − √Δ) ÷ (2a) et x = (−b + √Δ) ÷ (2a). Δ = 0 : une racine −b ÷ (2a). Δ < 0 : aucune.','Ex. : x² − 2x − 3 : Δ = 4 + 12 = 16, √16 = 4 → x = (2 − 4) ÷ 2 = −1 et x = (2 + 4) ÷ 2 = 3.'])
+M('De tête, quand a = 1 : somme et produit',['x² − Sx + P = 0 : chercher deux nombres dont la somme vaut S et le produit P.','Ex. : x² − 7x + 12 = 0 → 3 + 4 = 7 et 3 × 4 = 12 → solutions 3 et 4.'])
+M('Un produit égal à 0',['(x − 3)(x + 5) = 0 ⟺ x − 3 = 0 ou x + 5 = 0.','Donc x = 3 ou x = −5 (le signe s\'inverse).'])
+M('Signe du trinôme',['Il a le signe de a à l\'extérieur des racines, le signe contraire entre les racines.','Ex. : 2(x + 1)(x − 3) : a = 2 > 0, donc négatif entre −1 et 3, positif ailleurs.'])
+H('⚠️ Pièges')+L(['(−5)² = 25, pas −25 : toujours des parenthèses autour de b négatif.','− 4ac avec c négatif devient une addition : 4 × 1 × (−3) = −12, et − (−12) = + 12.','(x + 3) = 0 donne x = −3, pas 3.'])
+R('<b>À retenir</b> : Δ = b² − 4ac décide du nombre de solutions ; avec a = 1, essaie d\'abord somme et produit.'),

p1b:H('📚 Vocabulaire')+L([
 '<b>Parabole</b> : la courbe d\'un trinôme, en forme de U (a > 0) ou de ∩ (a < 0).',
 '<b>Sommet</b> : le point le plus bas (U) ou le plus haut (∩).',
 '<b>Forme canonique</b> : a(x − α)² + β, qui fait apparaître le sommet S(α ; β).'])
+H('🛠️ Méthodes')
+M('Lire le sommet sur a(x − α)² + β',['α = la valeur qui annule la parenthèse.','β = le nombre ajouté à la fin.','Ex. : (x + 2)² − 1 : x + 2 = 0 pour x = −2, donc S(−2 ; −1).'])
+M('Trouver le sommet à partir de ax² + bx + c',['α = −b ÷ (2a).','β = f(α) : on remplace x par α.','Ex. : x² + 6x + 1 : α = −6 ÷ 2 = −3 ; f(−3) = 9 − 18 + 1 = −8 → S(−3 ; −8).'])
+M('Passer à la forme canonique (a = 1)',['Prendre la moitié du coefficient de x : pour x² − 4x, c\'est 2.','Écrire (x − 2)² = x² − 4x + 4, puis corriger la constante.','Ex. : x² − 4x + 9 = (x − 2)² − 4 + 9 = (x − 2)² + 5.'])
+H('⚠️ Pièges')+L(['(x + 2)² : α = −2, pas 2.','Minimum ou maximum ? Regarder le signe de a : a > 0 → minimum β ; a < 0 → maximum β.','L\'axe de symétrie est vertical : x = α (pas y = α).'])
+R('<b>À retenir</b> : a(x − α)² + β → sommet (α ; β) ; a donne le sens de la parabole.'),

p1c:H('📚 Vocabulaire')+L([
 '<b>Suite</b> : une liste de nombres numérotés u₀, u₁, u₂… (u₀ se lit « u indice 0 »).',
 '<b>Arithmétique</b> : on ajoute toujours le même nombre r, la <b>raison</b>. Ex. : 3 ; 7 ; 11 ; 15 (r = 4).'])
+H('🛠️ Méthodes')
+M('Trouver la raison',['Faire la différence de deux termes consécutifs : 7 − 3 = 4.','Vérifier sur le couple suivant : 11 − 7 = 4.'])
+M('Calculer un terme lointain',['Depuis u₀ : u(n) = u(0) + n × r. Ex. : u₀ = 3, r = 4 → u(10) = 3 + 40 = 43.','Depuis u₁ : u(n) = u(1) + (n − 1) × r (un pas de moins).'])
+M('Somme de termes',['Somme = nombre de termes × (premier + dernier) ÷ 2.','Ex. : 1 + 2 + … + 100 = 100 × 101 ÷ 2 = 5 050.'])
+H('⚠️ Pièges')+L(['Partir de u₁ et non de u₀ : il y a n − 1 pas, pas n.','Raison négative → la suite décroît.'])
+R('<b>À retenir</b> : arithmétique = « + r » à chaque pas ; u(n) = u(0) + n r.'),

p1d:H('📚 Vocabulaire')+L([
 '<b>Géométrique</b> : on multiplie toujours par le même nombre q, la <b>raison</b>. Ex. : 2 ; 6 ; 18 ; 54 (q = 3).',
 'Une hausse de t % chaque année donne une suite géométrique de raison 1 + t/100.'])
+H('🛠️ Méthodes')
+M('Trouver la raison',['Diviser un terme par le précédent : 6 ÷ 2 = 3.','Vérifier : 18 ÷ 6 = 3.'])
+M('Calculer un terme',['u(n) = u(0) × qⁿ.','Ex. : u₀ = 5, q = 2 → u(3) = 5 × 8 = 40.'])
+M('Placement à t %',['Coefficient : 1 + t/100 (10 % → 1,1).','Chaque année on multiplie : 100 € à 10 % → 110 € → 121 €.'])
+H('⚠️ Pièges')+L(['La raison est 1,1 et non 10 ni 0,1 pour + 10 %.','2 ; 4 ; 6 n\'est pas géométrique : 4 ÷ 2 = 2 mais 6 ÷ 4 = 1,5.'])
+R('<b>À retenir</b> : géométrique = « × q » à chaque pas ; u(n) = u(0) × qⁿ.'),

p1e:H('📚 Vocabulaire')+L([
 '<b>Tangente</b> : la droite qui « frôle » la courbe en un point, en suivant sa direction.',
 '<b>Nombre dérivé f\'(a)</b> : la pente de cette tangente au point d\'abscisse a.',
 '<b>Pente</b> : de combien on monte quand on avance de 1 vers la droite.'])
+H('🛠️ Méthodes')
+M('Lire f\'(a) sur une tangente',['La tangente s\'écrit y = mx + p.','f\'(a) = m, le nombre devant x.'])
+M('Équation de la tangente en a',['y = f\'(a)(x − a) + f(a).','Ex. : f(1) = 3, f\'(1) = 2 → y = 2(x − 1) + 3 = 2x + 1.'])
+M('Calculer f\'(a) avec le taux de variation',['Calculer [f(a + h) − f(a)] ÷ h.','Faire tendre h vers 0. Ex. : f(x) = x², a = 3 : (6h + h²) ÷ h = 6 + h → f\'(3) = 6.'])
+H('⚠️ Pièges')+L(['f(a) est la hauteur du point ; f\'(a) est la pente. Ne pas confondre.','Tangente horizontale ⟺ f\'(a) = 0.'])
+R('<b>À retenir</b> : f\'(a) > 0 → la courbe monte en a ; f\'(a) < 0 → elle descend.'),

p1f:H('📚 Vocabulaire')+L(['<b>Fonction dérivée f\'</b> : la fonction qui donne la pente de la tangente en chaque point.'])
+H('🛠️ Tableau des dérivées')+L(['constante k → 0','x → 1 ; xⁿ → n xⁿ⁻¹ (ex. : x⁴ → 4x³)','1/x → −1/x² ; √x → 1/(2√x)','eˣ → eˣ'])
+H('🛠️ Méthodes')
+M('Dériver une somme',['On dérive chaque terme séparément, on garde les coefficients.','Ex. : 3x² + 5x − 7 → 6x + 5 − 0 = 6x + 5.'])
+M('Dériver un produit u × v',['(uv)\' = u\'v + uv\'.','Ex. : x eˣ : u = x, v = eˣ → 1 × eˣ + x × eˣ = (x + 1)eˣ.'])
+H('⚠️ Pièges')+L(['La dérivée d\'un nombre seul est 0.','(xⁿ)\' : l\'exposant baisse de 1, il ne reste pas le même.','eˣ ne suit pas la règle de xⁿ : sa dérivée est eˣ.'])
+R('<b>À retenir</b> : on descend l\'exposant et on lui enlève 1 ; on dérive terme à terme.'),

p1g:H('📚 Vocabulaire')+L(['<b>Croissante</b> : la courbe monte quand on va vers la droite. <b>Décroissante</b> : elle descend.','<b>Extremum</b> : un maximum (sommet) ou un minimum (creux).'])
+H('🛠️ Méthode : étudier les variations')
+M('En 4 étapes',['Calculer f\'(x).','Trouver où f\'(x) = 0.','Étudier le signe de f\' de part et d\'autre.','f\' > 0 → f croît ; f\' < 0 → f décroît. Si f\' passe de − à +, c\'est un minimum ; de + à −, un maximum.'])
+M('Exemple',['f(x) = x² − 4x → f\'(x) = 2x − 4.','2x − 4 = 0 pour x = 2.','f\' < 0 avant 2, > 0 après → minimum en 2 : f(2) = 4 − 8 = −4.'])
+H('⚠️ Pièges')+L(['Le signe de f\' donne le sens de variation de f, pas le signe de f.','f\'(a) = 0 ne suffit pas : il faut que f\' change de signe (contre-exemple : x³ en 0).'])
+R('<b>À retenir</b> : signe de f\' → sens de f ; changement de signe de f\' → extremum.'),

p1h:H('📚 Vocabulaire')+L(['<b>e</b> ≈ 2,718 : un nombre spécial, comme π.','<b>Exponentielle</b> x ↦ eˣ : la seule fonction égale à sa dérivée, avec e⁰ = 1.'])
+H('🛠️ Règles de calcul (comme les puissances)')+L(['eᵃ × eᵇ = eᵃ⁺ᵇ (ex. : e² × e³ = e⁵)','eᵃ ÷ eᵇ = eᵃ⁻ᵇ','e⁻ᵃ = 1 ÷ eᵃ ; e⁰ = 1','eˣ > 0 toujours ; la fonction est croissante'])
+H('🛠️ Méthodes')
+M('Résoudre eᴬ = eᴮ',['Mêmes puissances de e ⟹ mêmes exposants : A = B.','Ex. : e²ˣ⁻¹ = e⁵ → 2x − 1 = 5 → x = 3.'])
+M('Résoudre eᴬ < eᴮ',['La fonction est croissante : A < B.'])
+H('⚠️ Pièges')+L(['e² × e³ = e⁵, pas e⁶.','e⁻² est positif (= 1/e²), pas négatif.'])
+R('<b>À retenir</b> : on calcule avec les exposants ; eˣ est toujours positive et croissante.'),

p1i:TRIGW+H('📚 Vocabulaire')+L(['<b>Cercle trigonométrique</b> : cercle de centre O et de rayon 1.','<b>Radian</b> : unité d\'angle ; π rad = 180°.','<b>cos x</b> = abscisse du point du cercle ; <b>sin x</b> = son ordonnée.'])
+H('🛠️ Valeurs à connaître')+L(['0 → cos 1, sin 0','π/6 (30°) → cos √3/2, sin 1/2','π/4 (45°) → cos √2/2, sin √2/2','π/3 (60°) → cos 1/2, sin √3/2','π/2 (90°) → cos 0, sin 1 ; π (180°) → cos −1, sin 0'])
+H('🛠️ Méthodes')
+M('Degrés → radians',['Multiplier par π/180.','Ex. : 60° = 60/180 × π = π/3.'])
+M('Résoudre sin x = 1/2 sur [0 ; π]',['Deux points du cercle ont une ordonnée 1/2.','x = π/6 et x = π − π/6 = 5π/6.'])
+H('⚠️ Pièges')+L(['cos(π/3) = 1/2 mais cos(π/6) = √3/2 : ne pas inverser.','cos(−x) = cos x mais sin(−x) = −sin x.'])
+R('<b>À retenir</b> : cos = abscisse, sin = ordonnée ; cos² + sin² = 1.'),

p1j:H('📚 Vocabulaire')+L(['<b>Produit scalaire</b> u→·v→ : un nombre (pas un vecteur) calculé à partir de deux vecteurs.','<b>Orthogonaux</b> : qui forment un angle droit.','<b>Norme</b> ‖u‖ : la longueur du vecteur.'])
+H('🛠️ Méthodes')
+M('Avec les coordonnées',['u→(x ; y), v→(x\' ; y\') : u→·v→ = x × x\' + y × y\'.','Ex. : (2 ; 3)·(4 ; −1) = 8 − 3 = 5.'])
+M('Avec les longueurs et l\'angle',['u→·v→ = ‖u‖ × ‖v‖ × cos(angle).','Ex. : 3 × 4 × cos 60° = 12 × 1/2 = 6.'])
+M('Tester un angle droit',['Calculer le produit scalaire.','= 0 ⟺ angle droit.'])
+H('⚠️ Pièges')+L(['Le résultat est un nombre, pas des coordonnées.','Produit scalaire négatif → angle obtus (plus de 90°).'])
+R('<b>À retenir</b> : xx\' + yy\' ; 0 ⟺ angle droit.'),

p1k:H('📚 Vocabulaire')+L(['<b>P_A(B)</b> : probabilité de B <b>sachant que</b> A est réalisé.','<b>Arbre pondéré</b> : chaque branche porte une probabilité.','<b>Indépendants</b> : savoir A ne change rien pour B.'])
+H('🛠️ Méthodes')
+M('Lire un arbre',['Les branches qui partent d\'un même point totalisent 1.','Probabilité d\'un chemin = produit des branches. Ex. : P(A ∩ B) = P(A) × P_A(B).'])
+M('Probabilité totale',['Additionner tous les chemins qui mènent à B.','Ex. : P(B) = 0,4 × 0,5 + 0,6 × 0,2 = 0,2 + 0,12 = 0,32.'])
+M('Calculer P_A(B)',['P_A(B) = P(A ∩ B) ÷ P(A).','Ex. : 0,1 ÷ 0,4 = 0,25.'])
+H('⚠️ Pièges')+L(['P_A(B) n\'est pas P_B(A).','Ne pas oublier un des chemins vers B.'])
+R('<b>À retenir</b> : on multiplie le long d\'un chemin, on additionne les chemins.'),

p1l:H('📚 Vocabulaire')+L(['<b>Variable aléatoire X</b> : un nombre qui dépend du hasard (un gain, un résultat de dé…).','<b>Loi de X</b> : la liste des valeurs possibles avec leurs probabilités (total 1).','<b>Espérance E(X)</b> : la moyenne de X sur un très grand nombre d\'essais.'])
+H('🛠️ Méthodes')
+M('Calculer E(X)',['Multiplier chaque valeur par sa probabilité.','Additionner.','Ex. : gagner 10 € avec p = 0,2, sinon 0 € → E = 10 × 0,2 + 0 × 0,8 = 2 €.'])
+M('Compléter une loi',['La probabilité manquante = 1 − la somme des autres.'])
+M('Transformer X',['E(aX + b) = a × E(X) + b. Ex. : E(X) = 2 → E(3X + 1) = 7.'])
+H('⚠️ Pièges')+L(['Une perte compte en négatif dans le calcul.','Jeu équitable ⟺ E(X) = 0 (pas « une chance sur deux »).'])
+R('<b>À retenir</b> : E(X) = somme des valeur × probabilité ; c\'est le gain moyen.'),
};
const css=`.fi-h{font-weight:900;margin:16px 0 6px;font-size:1.02em}.fi-l{margin:0 0 4px 1.1em;padding:0}.fi-l li{margin:4px 0}.fi-m{background:#f5f3ff;border-radius:12px;padding:8px 12px;margin:8px 0}.fi-m ol{margin:4px 0 0 1.2em;padding:0}.fi-m li{margin:3px 0}  .wg{border:2px solid #ede9fe;border-radius:14px;padding:8px;margin:10px 0}.wg-t{font-weight:900;text-align:center;margin-bottom:4px}.wg-s{display:block;margin:6px 2px}.wg-s span{display:block;font-size:.92em}.wg-s input{width:100%;accent-color:#7c3aed}.wg-c{font-size:.86em;color:#64748b;text-align:center;margin-top:4px}.fi-r{background:#fef3c7;border-radius:12px;padding:8px 12px;margin:14px 0 4px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* ---------- SECONDE : fiches complètes ---------- */
Object.assign(F,{
s2n1:H('📚 Vocabulaire')+L(['<b>ℕ</b> (entiers naturels) : 0, 1, 2, 3…','<b>ℤ</b> (entiers relatifs) : les entiers positifs et négatifs : −3, 0, 5…','<b>𝔻</b> (décimaux) : les nombres qui s\'écrivent avec un nombre fini de chiffres après la virgule : 0,75 ; −2,1.','<b>ℚ</b> (rationnels) : les fractions : 1/3, −7/4…','<b>ℝ</b> (réels) : tous les nombres de la droite graduée, y compris √2 et π.'])
+H('🛠️ Méthode : trouver le plus petit ensemble')+M('Se poser les questions dans l\'ordre',['Est-ce un entier positif ? → ℕ.','Un entier négatif ? → ℤ.','Une écriture à virgule qui s\'arrête ? → 𝔻.','Une fraction ? → ℚ.','Sinon (√2, π) → ℝ.','Ex. : √16 = 4 → ℕ ; −8/4 = −2 → ℤ ; 3/5 = 0,6 → 𝔻 ; 1/3 = 0,333… → ℚ.'])
+H('⚠️ Pièges')+L(['Simplifier d\'abord : 12/4 = 3 est un entier.','1/3 n\'est pas décimal : 0,333… ne s\'arrête jamais.','22/7 est rationnel ; ce n\'est qu\'une valeur approchée de π.'])
+R('<b>À retenir</b> : ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ, chaque boîte est dans la suivante.'),
s2n2:H('📚 Vocabulaire')+L(['<b>Intervalle</b> : tous les nombres entre deux bornes. [2 ; 5] = les x avec 2 ≤ x ≤ 5.','<b>Crochet tourné vers le nombre</b> [2 : borne incluse. <b>Tourné vers l\'extérieur</b> 5[ : exclue.','<b>∩ (intersection)</b> : ce qui est commun. <b>∪ (réunion)</b> : tout ce qui est dans l\'un ou l\'autre.'])
+H('🛠️ Méthodes')+M('Inégalité → intervalle',['≤ ou ≥ → crochet fermé ; < ou > → crochet ouvert.','Ex. : −1 ≤ x < 4 → [−1 ; 4[.'])+M('Résoudre une inéquation',['On isole x comme dans une équation.','Si on multiplie ou divise par un nombre négatif, on inverse le sens.','Ex. : −2x > 6 → x < −3.'])
+H('⚠️ Pièges')+L(['+∞ et −∞ ont toujours un crochet ouvert.','Oublier d\'inverser le sens avec un négatif.'])+R('<b>À retenir</b> : crochet vers le nombre = inclus ; ×(−1) inverse le sens.'),
s2n3:H('📚 Vocabulaire')+L(['<b>Valeur absolue</b> |x| : la distance de x à 0, toujours positive. |−7| = 7.','<b>|x − c|</b> : la distance entre x et c.'])
+H('🛠️ Méthodes')+M('Distance entre deux nombres',['Le plus grand moins le plus petit.','Ex. : entre −3 et 5 : 5 − (−3) = 8.'])+M('Résoudre |x − c| = r',['Deux nombres à distance r de c : c − r et c + r.','Ex. : |x − 2| = 3 → x = −1 ou x = 5.'])+M('Résoudre |x − c| ≤ r',['Les nombres à r au plus de c : [c − r ; c + r].','Ex. : |x − 2| ≤ 3 → [−1 ; 5].'])
+H('⚠️ Pièges')+L(['|x + 3| = distance à −3 (pas à 3).','|x| = −2 n\'a pas de solution.'])+R('<b>À retenir</b> : valeur absolue = distance ; |x − c| = distance de x à c.'),
s2n4:H('📚 Vocabulaire')+L(['<b>√a</b> : le nombre positif dont le carré vaut a. √49 = 7.','<b>aⁿ</b> : a multiplié n fois par lui-même. 2³ = 8.'])
+H('🛠️ Règles')+L(['√a × √b = √(a × b) ; √a ÷ √b = √(a ÷ b)','aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ ; a⁻ⁿ = 1/aⁿ ; a⁰ = 1'])
+H('🛠️ Méthodes')+M('Simplifier √12',['Chercher un carré parfait caché : 12 = 4 × 3.','√12 = √4 × √3 = 2√3.'])+M('Additionner des racines',['Seulement avec la même racine : 3√2 + 5√2 = 8√2 (comme 3 pommes + 5 pommes).'])
+H('⚠️ Pièges')+L(['√(9 + 16) = √25 = 5, et non 3 + 4 = 7.','2⁻³ = 1/8, pas −8.'])+R('<b>À retenir</b> : produits et quotients passent sous la racine, jamais les sommes.'),
s2c1:H('📚 Vocabulaire')+L(['<b>Équation</b> : une égalité avec une inconnue x. <b>Résoudre</b> : trouver la ou les valeurs de x qui la rendent vraie.'])
+H('🛠️ Méthodes')+M('Équation du premier degré',['Rassembler les x d\'un côté, les nombres de l\'autre (en changeant de côté, + devient −).','Diviser par le nombre devant x.','Ex. : 5x − 2 = 3x + 8 → 2x = 10 → x = 5.'])+M('Équation produit nul',['(x − 3)(x + 4) = 0 ⟺ x − 3 = 0 ou x + 4 = 0.','Solutions 3 et −4.'])+M('Mettre un problème en équation',['Appeler x ce qu\'on cherche.','Traduire la phrase : « le triple diminué de 5 » → 3x − 5.'])
+H('⚠️ Pièges')+L(['x² = 25 a deux solutions : 5 et −5.','Vérifier en remplaçant x dans l\'équation de départ.'])+R('<b>À retenir</b> : on fait la même opération des deux côtés.'),
s2c2:H('📚 Vocabulaire')+L(['<b>Coefficient multiplicateur</b> : le nombre par lequel on multiplie pour appliquer une évolution.','Hausse de t % → × (1 + t/100). Baisse de t % → × (1 − t/100).'])
+H('🛠️ Méthodes')+M('Appliquer une évolution',['+20 % → × 1,2 ; −15 % → × 0,85.','Ex. : 50 € + 20 % = 50 × 1,2 = 60 €.'])+M('Évolutions successives',['On multiplie les coefficients.','Ex. : +10 % puis +10 % → 1,1 × 1,1 = 1,21 → +21 % (et non +20 %).'])+M('Retrouver le prix de départ',['On divise par le coefficient.','Ex. : 120 € après +20 % → 120 ÷ 1,2 = 100 €.'])
+H('⚠️ Pièges')+L(['+20 % puis −20 % ne ramène pas au départ : 1,2 × 0,8 = 0,96, soit −4 %.','Les pourcentages successifs ne s\'additionnent pas.'])+R('<b>À retenir</b> : pourcentages → coefficients multiplicateurs, et on multiplie.'),
s2f1:H('📚 Vocabulaire')+L(['<b>Fonction carré</b> x², <b>inverse</b> 1/x, <b>racine</b> √x, <b>cube</b> x³ : les fonctions de référence.','<b>Croissante</b> : garde l\'ordre. <b>Décroissante</b> : l\'inverse.'])
+H('🛠️ Ce qu\'il faut savoir')+L(['x² : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[, toujours ≥ 0.','1/x : décroissante sur chaque morceau, jamais nulle, pas définie en 0.','√x : définie pour x ≥ 0, croissante.','x³ : croissante partout, même signe que x.'])
+H('🛠️ Méthode : comparer des images')+M('Exemple',['Si 2 < x < 3 et x positif : x² garde l\'ordre → 4 < x² < 9.','1/x inverse l\'ordre → 1/3 < 1/x < 1/2.'])
+H('⚠️ Pièges')+L(['Pour des négatifs, le carré inverse l\'ordre : −3 < −2 mais 9 > 4.','1/x n\'est pas −x : l\'inverse de 4 est 0,25.'])+R('<b>À retenir</b> : connaître la forme des 4 courbes suffit à répondre.'),
s2f2:H('📚 Vocabulaire')+L(['<b>Fonction affine</b> f(x) = ax + b : sa courbe est une droite.','<b>Tableau de signes</b> : où f(x) est positive, négative ou nulle.'])
+H('🛠️ Méthodes')+M('Signe de ax + b',['Trouver où elle s\'annule : ax + b = 0 → x = −b/a.','Si a > 0 : − avant, + après. Si a < 0 : + avant, − après.','Ex. : 2x − 6 s\'annule en 3 ; a = 2 > 0 → négative avant 3, positive après.'])+M('Signe d\'un produit',['Faire le signe de chaque facteur, puis la règle des signes.','(x − 1)(x + 2) est négatif entre −2 et 1.'])
+H('⚠️ Pièges')+L(['Le zéro de 2x − 6 est 3, pas −6.','Un maximum est une valeur de f(x), pas une valeur de x.'])+R('<b>À retenir</b> : le signe de a donne le sens ; le zéro sépare les signes.'),
s2g1:H('📚 Vocabulaire')+L(['<b>Vecteur</b> AB→ : un déplacement, de A vers B (direction, sens, longueur).','<b>Coordonnées</b> (x ; y) : x pas vers la droite, y pas vers le haut.','<b>Colinéaires</b> : même direction (coordonnées proportionnelles).'])
+H('🛠️ Méthodes')+M('Coordonnées de AB→',['Arrivée moins départ : (x_B − x_A ; y_B − y_A).','Ex. : A(1 ; 2), B(4 ; 6) → (3 ; 4).'])+M('Calculs',['Somme : on additionne les coordonnées. k × u→ : on multiplie chaque coordonnée.','Longueur : √(x² + y²). Ex. : (3 ; 4) → √25 = 5.','Milieu : moyenne des coordonnées.'])+M('Colinéarité',['x × y\' − y × x\' = 0 ⟺ colinéaires.'])
+H('⚠️ Pièges')+L(['AB→ = B − A, pas A − B.','Chasles : AB→ + BC→ = AC→.'])+R('<b>À retenir</b> : un vecteur = un déplacement « tant à droite, tant en haut ».'),
s2g2:H('📚 Vocabulaire')+L(['<b>Équation réduite</b> y = mx + p.','<b>m (pente)</b> : de combien on monte quand on avance de 1. <b>p (ordonnée à l\'origine)</b> : la hauteur en x = 0.'])
+H('🛠️ Méthodes')+M('Pente à partir de deux points',['m = (y_B − y_A) ÷ (x_B − x_A).','Ex. : A(1 ; 3), B(3 ; 7) → (7 − 3) ÷ (3 − 1) = 2.'])+M('Trouver p',['On remplace par un point : 3 = 2 × 1 + p → p = 1.'])+M('Un point est-il sur la droite ?',['On remplace x, on compare le y obtenu.'])
+H('⚠️ Pièges')+L(['Droites parallèles = même pente.','Droite verticale : x = c (pas de y = …).'])+R('<b>À retenir</b> : y = mx + p ; m = pente, p = départ sur l\'axe vertical.'),
s2g3:H('📚 Vocabulaire')+L(['<b>Système</b> : deux équations à deux inconnues, à vérifier en même temps.','Graphiquement : le point où deux droites se croisent.'])
+H('🛠️ Méthodes')+M('Par combinaison',['Additionner ou soustraire les lignes pour faire disparaître une lettre.','Ex. : x + y = 10 et x − y = 2 → on additionne : 2x = 12 → x = 6, puis y = 4.'])+M('Par substitution',['Si une ligne donne y = …, on remplace y dans l\'autre.','Ex. : y = 2x et x + y = 9 → 3x = 9 → x = 3, y = 6.'])+M('Vérifier',['Remplacer le couple trouvé dans les DEUX lignes.'])
+H('⚠️ Pièges')+L(['Même pente : droites parallèles, aucune solution.','Trouver x ne suffit pas : il faut aussi y.'])+R('<b>À retenir</b> : on fait disparaître une lettre, puis on remonte.'),
s2s1:H('📚 Vocabulaire')+L(['<b>Moyenne</b> : somme ÷ nombre de valeurs.','<b>Médiane</b> : la valeur du milieu de la série rangée.','<b>Quartiles Q1, Q3</b> : les valeurs qui laissent un quart des données en dessous (Q1) ou au-dessus (Q3).','<b>Écart-type</b> : mesure la dispersion autour de la moyenne.'])
+H('🛠️ Méthodes')+M('Moyenne pondérée',['Multiplier chaque valeur par son effectif, additionner, diviser par l\'effectif total.','Ex. : 10 (×1), 12 (×2), 14 (×1) → 48 ÷ 4 = 12.'])+M('Médiane',['Ranger. Nombre impair n : la valeur de rang (n + 1)/2. Pair : moyenne des deux du milieu.'])
+H('⚠️ Pièges')+L(['Une valeur extrême tire la moyenne, pas la médiane.','+2 à chaque valeur → moyenne +2 ; ×2 → moyenne ×2.'])+R('<b>À retenir</b> : moyenne = équilibre, médiane = milieu, écart-type = dispersion.'),
s2p1:H('📚 Vocabulaire')+L(['<b>Issue</b> : un résultat possible. <b>Événement</b> : un ensemble d\'issues.','<b>Ā</b> : le contraire de A. <b>A ∩ B</b> : A et B. <b>A ∪ B</b> : A ou B.','<b>Incompatibles</b> : ne peuvent pas arriver ensemble.'])
+H('🛠️ Méthodes')+M('Issues équiprobables',['P = nombre de cas favorables ÷ nombre de cas possibles.','Ex. : un as dans 32 cartes : 4/32 = 1/8.'])+M('Formules',['P(Ā) = 1 − P(A).','P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'])+M('Deux dés',['36 couples (6 × 6). Somme 7 : 6 couples → 6/36 = 1/6.'])
+H('⚠️ Pièges')+L(['Les sommes de 2 à 12 n\'ont pas toutes la même chance.','Ne pas compter deux fois A ∩ B.'])+R('<b>À retenir</b> : favorables ÷ possibles ; contraire = 1 − P.'),
});
/* ---------- SECONDE : animations ---------- */
Object.assign(WGT,{
s2n3:widget('absv','Règle |x − c| ≤ r',[{k:'c',l:'centre c',min:-3,max:3,st:1,v:1},{k:'r',l:'distance r',min:1,max:4,st:1,v:2}],
 v=>plot(-6,6,-1.2,1.2,p=>p.seg(v.c-v.r,0,v.c+v.r,0,'#7c3aed',8)+p.pt(v.c,0,'#ea580c','c = '+fv(v.c),-18,-10)+p.pt(v.c-v.r,0,'#7c3aed',fv(v.c-v.r),-8,24)+p.pt(v.c+v.r,0,'#7c3aed',fv(v.c+v.r),-8,24)+p.tx(v.c-v.r/2,.85,'← '+fv(v.r),'#ea580c',12)+p.tx(v.c+v.r/2,.85,fv(v.r)+' →','#ea580c',12),130)
  +box(`|x − ${fv(v.c)}| ≤ ${fv(v.r)} ⟺ x ∈ [${fv(v.c-v.r)} ; ${fv(v.c+v.r)}]`),'Tous les nombres à moins de r du centre c, des deux côtés.'),
s2g1:widget('vect','Déplace B : coordonnées de AB→',[{k:'dx',l:'pas vers la droite',min:-4,max:4,st:1,v:3},{k:'dy',l:'pas vers le haut',min:-3,max:3,st:1,v:2}],
 v=>plot(-5,5,-4,4,p=>p.seg(-1,-1,-1+v.dx,-1,'#94a3b8',1.5,1)+p.seg(-1+v.dx,-1,-1+v.dx,-1+v.dy,'#94a3b8',1.5,1)+p.seg(-1,-1,-1+v.dx,-1+v.dy,'#7c3aed',4)+p.pt(-1,-1,'#1e1b4b','A(−1 ; −1)',-30,18)+p.pt(-1+v.dx,-1+v.dy,'#ea580c',`B(${fv(-1+v.dx)} ; ${fv(-1+v.dy)})`))
  +box(`AB→ = (${fv(-1+v.dx)} − (−1) ; ${fv(-1+v.dy)} − (−1)) = (${fv(v.dx)} ; ${fv(v.dy)})`)+box(`longueur = √(${fv(v.dx)}² + ${fv(v.dy)}²) = ${fv(Math.round(Math.hypot(v.dx,v.dy)*100)/100)}`,'#fef9c3'),'Les coordonnées du vecteur = le nombre de pas à droite, puis vers le haut (négatif = à gauche ou vers le bas).'),
s2c2:widget('pct','Hausse puis baisse du même pourcentage',[{k:'t',l:'t (%)',min:10,max:50,st:10,v:20}],
 v=>{const a=100,b=a*(1+v.t/100),c=b*(1-v.t/100);return plot(-.6,3,-24,160,p=>[[a,'départ'],[b,'+'+v.t+' %'],[c,'−'+v.t+' %']].map(([h,l],i)=>p.seg(i+.2,0,i+.2,h,['#c4b5fd','#86efac','#fca5a5'][i],34)+p.tx(i+.2,h+6,fv(h)+' €','#1e1b4b',13)+p.tx(i+.2,-19,l,'#64748b',12)).join(''),200)
  +box(`100 × ${fv(1+v.t/100)} × ${fv(1-v.t/100)} = ${fv(c)} €`)+box(`On ne revient pas à 100 : bilan ${fv(c-100)} %, car la baisse porte sur un prix plus grand`,'#fee2e2');},'Les pourcentages successifs se multiplient, ils ne s\'annulent pas.'),
s2f1:widget('ref','Compare x², √x et 1/x',[{k:'x',l:'x',min:.5,max:3,st:.25,v:2}],
 v=>plot(0,4,0,5,p=>p.f(x=>x*x,'#7c3aed',2.5)+p.f(x=>Math.sqrt(x),'#0f766e',2.5)+p.f(x=>1/x,'#ea580c',2.5,.2,4)+p.seg(v.x,0,v.x,5,'#94a3b8',1.5,1)+(v.x*v.x<=5?p.pt(v.x,v.x*v.x,'#7c3aed','x²'):'')+p.pt(v.x,Math.sqrt(v.x),'#0f766e','√x',8,14)+p.pt(v.x,1/v.x,'#ea580c','1/x',8,14))
  +box(`x = ${fv(v.x)} : x² = ${fv(Math.round(v.x*v.x*100)/100)} ; √x ≈ ${fv(Math.round(Math.sqrt(v.x)*100)/100)} ; 1/x ≈ ${fv(Math.round(100/v.x)/100)}`)+box(v.x<1?'x < 1 : x² < √x et 1/x > 1':v.x===1?'x = 1 : les trois valent 1':'x > 1 : x² > √x et 1/x < 1','#fef9c3'),'Les trois courbes se croisent au point (1 ; 1).'),
s2g3:widget('sys','Fais pivoter la 2e droite : où se croisent-elles ?',[{k:'m',l:'pente de la 2e droite',min:-2,max:3,st:.5,v:1}],
 v=>{const m1=-1,p1=5,m=v.m,p2=1;const par=m===m1,x=par?null:(p2-p1)/(m1-m),y=par?null:m1*x+p1;return plot(-2,6,-2,7,p=>p.f(x=>m1*x+p1,'#7c3aed')+p.f(x=>m*x+p2,'#ea580c')+(par?'':p.pt(x,y,'#1e1b4b',`(${fv(Math.round(x*100)/100)} ; ${fv(Math.round(y*100)/100)})`)))
  +box(`y = −x + 5 et y = ${fv(m)}x + 1`)+box(par?'Même pente : droites parallèles → aucune solution':`Solution du système : le point de croisement`,par?'#fee2e2':'#dcfce7');},'Résoudre un système, c\'est trouver le point commun aux deux droites.'),
});
/* ---------- TERMINALE : fiches complètes ---------- */
Object.assign(F,{
t1:H('📚 Vocabulaire')+L(['<b>Limite</b> : le nombre dont uₙ se rapproche autant qu\'on veut quand n devient très grand.','<b>Converge</b> : a une limite finie. <b>Diverge</b> : tend vers ±∞ ou n\'a pas de limite.'])
+H('🛠️ Méthodes')+M('Somme',['On calcule la limite de chaque morceau : 4 + 8/n → 4 + 0 = 4.'])+M('Forme « ∞ − ∞ » : factoriser le plus fort',['n² − 6n = n²(1 − 6/n) → +∞ × 1 = +∞.'])+M('Quotient : garder les termes dominants',['(5n + 6)/(n + 1) → 5n/n = 5.'])+M('Théorème des gendarmes',['Si vₙ ≤ uₙ ≤ wₙ et vₙ, wₙ → ℓ, alors uₙ → ℓ.'])
+H('⚠️ Pièges')+L(['Croissante ne veut pas dire « tend vers +∞ » (1 − 1/n → 1).','qⁿ avec q = 1 reste égal à 1.'])+R('<b>À retenir</b> : 1/n → 0 ; qⁿ → 0 si q < 1 ; le terme le plus fort décide.'),
t2:H('📚 Vocabulaire')+L(['<b>Asymptote horizontale</b> y = c : la courbe s\'en approche en ±∞.','<b>Asymptote verticale</b> x = a : la courbe s\'envole près de a.'])
+H('🛠️ Méthodes')+M('Limite en +∞ d\'un quotient',['On garde les termes de plus haut degré : (2x² + 3)/(x² + 1) → 2.'])+M('Chercher une asymptote verticale',['Valeur qui annule le dénominateur : 1/(x + 2) → x = −2.'])+M('Croissances comparées',['eˣ l\'emporte sur toute puissance de x : eˣ/x → +∞, x/eˣ → 0.'])
+H('⚠️ Pièges')+L(['1/(x + 2) : x = −2, pas 2.','eˣ → 0 en −∞, jamais négative.'])+R('<b>À retenir</b> : limite finie → asymptote horizontale ; dénominateur nul → verticale.'),
t3:H('📚 Vocabulaire')+L(['<b>Continue</b> : courbe tracée sans lever le crayon.','<b>Théorème des valeurs intermédiaires (TVI)</b> : une fonction continue ne « saute » aucune valeur.'])
+H('🛠️ Méthodes')+M('Montrer que f(x) = 0 a une solution',['Calculer f aux bornes.','Si les signes sont contraires et f continue : au moins une solution.','Si f est en plus strictement monotone : exactement une.'])+M('Dichotomie',['Couper l\'intervalle en deux, garder la moitié où le signe change.','Ex. : f(1) < 0, f(2) > 0, f(1,5) < 0 → [1,5 ; 2].'])
+H('⚠️ Pièges')+L(['Même signe aux bornes ne prouve pas qu\'il n\'y a pas de solution.','Le TVI dit qu\'une solution existe, pas où exactement.'])+R('<b>À retenir</b> : changement de signe + continuité → solution.'),
t4:H('📚 Vocabulaire')+L(['<b>Convexe</b> : en bol ∪, au-dessus de ses tangentes.','<b>Concave</b> : en dôme ∩, en dessous.','<b>Point d\'inflexion</b> : la courbe change de forme et traverse sa tangente.'])
+H('🛠️ Méthode')+M('Étudier la convexité',['Calculer f\'\' (dériver deux fois).','f\'\' > 0 → convexe ; f\'\' < 0 → concave.','f\'\' change de signe → point d\'inflexion.','Ex. : x³ − 6x² → f\'\'(x) = 6x − 12 → inflexion en 2.'])
+H('⚠️ Pièges')+L(['Le signe de f\' donne les variations ; celui de f\'\' la forme.','f\'\'(a) = 0 sans changement de signe : pas d\'inflexion (x⁴ en 0).'])+R('<b>À retenir</b> : f\'\' > 0 = bol, f\'\' < 0 = dôme.'),
t5:H('📚 Vocabulaire')+L(['<b>ln x</b> : l\'exposant qu\'il faut mettre sur e pour obtenir x. ln 10 ≈ 2,3 car e²·³ ≈ 10.','Défini seulement pour x > 0.'])
+H('🛠️ Règles')+L(['ln 1 = 0 ; ln e = 1','ln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a','ln(eˣ) = x ; e^(ln x) = x ; (ln x)\' = 1/x'])
+H('🛠️ Méthodes')+M('Résoudre ln x = k',['On applique exp : x = eᵏ.'])+M('Résoudre eˣ = k (k > 0)',['On applique ln : x = ln k.'])
+H('⚠️ Pièges')+L(['ln(a + b) ≠ ln a + ln b.','ln x < 0 pour 0 < x < 1.'])+R('<b>À retenir</b> : ln et exp s\'annulent ; ln change les produits en sommes.'),
t6:H('📚 Vocabulaire')+L(['<b>Primitive</b> F de f : F\' = f. C\'est le chemin inverse de la dérivation.'])
+H('🛠️ Tableau')+L(['k → kx','xⁿ → xⁿ⁺¹/(n + 1)','eˣ → eˣ','1/x → ln x (x > 0)'])
+H('🛠️ Méthodes')+M('Trouver une primitive',['Terme à terme, en montant l\'exposant de 1 et en divisant par le nouvel exposant.','Ex. : 3x² + 2x → x³ + x².','Vérifier en dérivant.'])+M('Primitive avec une condition',['F(x) = x² + C ; F(0) = 6 → C = 6.'])
+H('⚠️ Pièges')+L(['Ne pas dériver au lieu de primitiver.','Ne pas oublier la constante C.'])+R('<b>À retenir</b> : on monte l\'exposant, on divise ; on vérifie en dérivant.'),
t7:H('📚 Vocabulaire')+L(['<b>∫ₐᵇ f(x) dx</b> : l\'aire sous la courbe entre a et b (pour f positive).'])
+H('🛠️ Méthodes')+M('Par la géométrie',['Rectangle : ∫₀⁴ 5 dx = 4 × 5 = 20.','Triangle : ∫₀² x dx = 2 × 2 ÷ 2 = 2.'])+M('Par une primitive',['∫ₐᵇ f = F(b) − F(a).','Ex. : ∫₀² 3x² dx = [x³]₀² = 8 − 0 = 8.'])+M('Propriétés',['Chasles : ∫₀² + ∫₂⁵ = ∫₀⁵.','Linéarité : ∫(f + g) = ∫f + ∫g.','Valeur moyenne : ∫ₐᵇ f ÷ (b − a).'])
+H('⚠️ Pièges')+L(['F(b) − F(a), dans cet ordre.','Une aire sous l\'axe compte négativement.'])+R('<b>À retenir</b> : intégrale = aire = F(b) − F(a).'),
t8:H('📚 Vocabulaire')+L(['<b>Liste ordonnée</b> : l\'ordre compte (podium). <b>Combinaison</b> : on choisit un groupe, l\'ordre ne compte pas.','<b>n!</b> (factorielle) : 1 × 2 × … × n.'])
+H('🛠️ Méthodes')+M('Se poser deux questions',['L\'ordre compte-t-il ?','Peut-on répéter ?','Avec ordre et répétition : nᵏ (codes). Avec ordre sans répétition : n × (n − 1) × … (podium). Sans ordre : $\\binom{n}{k}$.'])+M('Calculer $\\binom{n}{2}$',['n(n − 1)/2. Ex. : $\\binom{6}{2}$ = 15.'])
+H('⚠️ Pièges')+L(['Poignées de main : chaque poignée compte une seule fois, d\'où le ÷ 2.','$\\binom{n}{k}$ = (n n−k).'])+R('<b>À retenir</b> : ordre ? répétition ? → la bonne formule.'),
t9:H('📚 Vocabulaire')+L(['<b>Épreuve de Bernoulli</b> : succès ou échec.','<b>Loi binomiale B(n ; p)</b> : nombre de succès en n répétitions identiques et indépendantes.'])
+H('🛠️ Méthodes')+M('Reconnaître une loi binomiale',['Deux issues, n répétitions, indépendantes (tirages avec remise), même p.'])+M('Calculer',['P(X = k) = $\\binom{n}{k}$ pᵏ(1 − p)ⁿ⁻ᵏ.','E(X) = np, V(X) = np(1 − p).','P(X ≥ 1) = 1 − (1 − p)ⁿ.'])
+H('⚠️ Pièges')+L(['Sans remise : ce n\'est plus une loi binomiale.','« Au moins un » : passer par le contraire.'])+R('<b>À retenir</b> : E(X) = np ; au moins un → 1 − P(X = 0).'),
t10:H('📚 Vocabulaire')+L(['<b>Repère de l\'espace</b> : trois axes, trois coordonnées (x ; y ; z).','<b>Vecteur normal</b> à un plan : perpendiculaire au plan.','<b>Coplanaires</b> : dans un même plan.'])
+H('🛠️ Méthodes')+M('Comme dans le plan, avec une coordonnée de plus',['AB→ : arrivée − départ. Milieu : moyennes.','Longueur : √(x² + y² + z²).','Produit scalaire : xx\' + yy\' + zz\'.'])+M('Un point est-il dans le plan ax + by + cz + d = 0 ?',['On remplace x, y, z et on vérifie l\'égalité.'])
+H('⚠️ Pièges')+L(['Deux droites peuvent ne pas se couper sans être parallèles.','Le vecteur normal ne contient pas d.'])+R('<b>À retenir</b> : mêmes formules que dans le plan, avec z en plus.'),
});
/* ---------- TERMINALE : animations ---------- */
Object.assign(WGT,{
t1:widget('lims','Fais grandir n : uₙ = 2 + 3/n',[{k:'n',l:'n',min:1,max:40,st:1,v:3}],
 v=>plot(0,41,0,5.5,p=>p.seg(0,2,41,2,'#ea580c',2,1)+[...Array(v.n)].map((_,i)=>p.pt(i+1,2+3/(i+1),i+1===v.n?'#7c3aed':'#c4b5fd','')).join('')+p.tx(38,2.35,'y = 2','#ea580c',12),180)
  +box(`u(${v.n}) = 2 + 3/${v.n} = ${fv(Math.round((2+3/v.n)*1000)/1000)}`)+box(`écart avec 2 : ${fv(Math.round(3/v.n*1000)/1000)} → de plus en plus petit : limite 2`,'#dcfce7'),'Les points se rapprochent de la droite y = 2 autant qu\'on veut.'),
t7:widget('aire','Fais glisser la borne b : ∫₀ᵇ x dx',[{k:'b',l:'b',min:1,max:4,st:.5,v:2}],
 v=>plot(-.5,5,-.5,5,p=>`<polygon points="${p.X(0)},${p.Y(0)} ${p.X(v.b)},${p.Y(0)} ${p.X(v.b)},${p.Y(v.b)}" fill="#ddd6fe"/>`+p.f(x=>x,'#7c3aed',3,0,5)+p.pt(v.b,v.b,'#ea580c',''))
  +box(`aire du triangle = b × b ÷ 2 = ${fv(v.b)} × ${fv(v.b)} ÷ 2 = ${fv(v.b*v.b/2)}`)+box(`avec une primitive : [x²/2]₀ᵇ = ${fv(v.b*v.b/2)} − 0`,'#fef9c3'),'L\'intégrale est l\'aire violette : la géométrie et la primitive donnent le même résultat.'),
t9:widget('bino','Règle n et p : loi binomiale B(n ; p)',[{k:'n',l:'n',min:2,max:10,st:1,v:4},{k:'p',l:'p',min:.1,max:.9,st:.1,v:.5}],
 v=>{const n=v.n,p0=v.p,C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r;},P=[...Array(n+1)].map((_,k)=>C(n,k)*p0**k*(1-p0)**(n-k)),mx=Math.max(...P);
  return plot(-.7,n+.7,-mx*.18,mx*1.2,q=>P.map((y,k)=>q.seg(k,0,k,y,'#a78bfa',Math.max(6,180/(n+1)))+q.tx(k,-mx*.1,k,'#64748b',11)).join('')+q.seg(n*p0,0,n*p0,mx*1.15,'#ea580c',2,1)+q.tx(n*p0,mx*1.13,'E = '+fv(Math.round(n*p0*10)/10),'#ea580c',12),190)
  +box(`P(X = ${Math.round(n*p0)}) ≈ ${fv(Math.round(P[Math.round(n*p0)]*1000)/1000)} ; E(X) = n × p = ${fv(Math.round(n*p0*10)/10)}`);},'Chaque barre = la probabilité d\'avoir k succès ; le pic est autour de n × p.'),
t4:widget('conv','Promène le point sur f(x) = x³ − 3x',[{k:'a',l:'x',min:-2,max:2,st:.25,v:-1.5}],
 v=>{const a=v.a,f=x=>x**3-3*x,d=3*a*a-3,s2=6*a,col=s2>0?'#16a34a':s2<0?'#ea580c':'#64748b';return plot(-2.6,2.6,-4,4,p=>p.f(f,'#7c3aed')+p.f(x=>d*(x-a)+f(a),col,2,a-1.2,a+1.2)+p.pt(0,0,'#1e1b4b','inflexion',6,-8)+p.pt(a,f(a),col,''))
  +box(`f''(${fv(a)}) = 6 × ${fv(a)} = ${fv(s2)}`)+box(s2>0?'f\'\' > 0 : convexe, la courbe est au-dessus de sa tangente':s2<0?'f\'\' < 0 : concave, la courbe est en dessous de sa tangente':'f\'\' = 0 et change de signe : point d\'inflexion, la courbe traverse sa tangente',s2>0?'#dcfce7':s2<0?'#ffedd5':'#fef9c3');},'À gauche de 0 la courbe est en dôme, à droite en bol.'),
});
/* ---------- TERMINALE : leçons en langage clair (remplacent l'ancienne fiche) ---------- */
const LZ={
t1:{idee:`On regarde une suite de nombres u₁, u₂, u₃… et on se demande : <b>quand on va très loin dans la liste, de quel nombre se rapproche-t-on ?</b> Ce nombre s'appelle la <b>limite</b>.<br>Exemple : uₙ = 2 + 3/n donne 5 ; 3,5 ; 3 ; 2,75 ; … ; u₁₀₀ = 2,03 ; u₁₀₀₀ = 2,003. On se rapproche de 2 autant qu'on veut : la limite est 2. On l'écrit <i>lim uₙ = 2</i> (« lim » veut dire « limite »).`,
cap:`Les points se rapprochent de la droite y = 2 sans jamais la toucher.`,
how:[['Un nombre divisé par n','Quand n devient énorme, 3/n devient minuscule (3/1000 = 0,003). On dit qu\'il « tend vers 0 ». Donc 2 + 3/n se rapproche de 2 + 0 = 2.'],
['Un nombre multiplié par lui-même : qⁿ','Avec q plus petit que 1 (comme 0,5), chaque fois qu\'on multiplie, ça rétrécit : 0,5 ; 0,25 ; 0,125… → limite 0. Avec q plus grand que 1 (comme 2), ça grandit sans fin : 2 ; 4 ; 8 ; 16… → on dit que la limite est « plus l\'infini », noté +∞.'],
['Deux termes qui grandissent : on cherche le plus fort','n² − 5n : pour n = 1000, n² = 1 000 000 et 5n = 5 000 ; n² écrase 5n. La limite est +∞.'],
['Une fraction : on ne garde que les termes en n','(3n + 1)/(n + 2) : pour n très grand, le +1 et le +2 ne comptent plus ; il reste 3n/n = 3. Limite 3.'],
['Coincée entre deux suites','Si uₙ est toujours entre 2 − 1/n et 2 + 1/n, et que les deux vont vers 2, uₙ est obligée d\'aller vers 2 aussi (« théorème des gendarmes »).']],
mots:[['Limite','le nombre dont on se rapproche autant qu\'on veut'],['+∞ (plus l\'infini)','pas un nombre : ça veut dire « grandit sans jamais s\'arrêter »'],['Converge','a une limite qui est un nombre'],['Diverge','n\'a pas de limite qui soit un nombre (+∞, ou elle oscille)']],
att:['Une suite qui monte tout le temps ne va pas forcément vers +∞ : 1 − 1/n monte mais reste sous 1.','(−1)ⁿ vaut −1, 1, −1, 1… : elle ne se rapproche de rien, pas de limite.'],
une:`La limite, c'est là où la suite « finit par aller » quand on va très loin.`},
t2:{idee:`Même idée que pour les suites, mais avec une fonction f(x) : <b>quand x devient très grand (ou s'approche d'une valeur), vers quoi va f(x) ?</b><br>Exemple : f(x) = 2 + 1/x. Pour x = 10 : 2,1 ; x = 100 : 2,01 ; x = 1000 : 2,001. f(x) se rapproche de 2. Sur le dessin, la courbe se colle à la droite y = 2 sans la toucher : cette droite s'appelle une <b>asymptote</b>.`,
cap:`En orange, l'asymptote horizontale y = 2 (la courbe s'en approche quand x devient très grand). En vert, l'asymptote verticale x = 0 (près de 0, la courbe s'envole).`,
how:[['Quand x devient très grand','1/x devient minuscule → 0 ; x² devient énorme → +∞ ; eˣ devient énorme → +∞.'],
['Quand x devient très négatif (−10, −100…)','eˣ devient minuscule (e⁻¹⁰ ≈ 0,00005) → 0.'],
['Quand x s\'approche de 0 en restant positif','1/x devient énorme : 1/0,1 = 10, 1/0,01 = 100, 1/0,001 = 1 000 → +∞.'],
['Une fraction quand x est très grand','On ne garde que les termes les plus forts : (2x² + 3)/(x² + 1) → 2x²/x² = 2.'],
['Trouver une asymptote verticale','On cherche la valeur qui rend le dénominateur nul : 1/(x − 3) → x = 3. Près de 3, on divise par presque 0, ça explose.'],
['eˣ contre x','eˣ grandit beaucoup plus vite que x : e¹⁰ ≈ 22 000 alors que 10… reste 10. Donc eˣ/x → +∞.']],
mots:[['Asymptote','une droite dont la courbe se rapproche de plus en plus'],['Horizontale (y = c)','quand f(x) se rapproche du nombre c pour x très grand'],['Verticale (x = a)','quand f(x) explose près de a']],
att:['1/(x + 2) : le dénominateur s\'annule en x = −2, pas en 2.','eˣ n\'est jamais négative : en −∞ elle va vers 0, pas vers −∞.'],
une:`On remplace x par des valeurs de plus en plus grandes (ou proches) et on regarde où va f(x).`},
t3:{idee:`Une fonction <b>continue</b>, c'est une courbe qu'on peut tracer d'un seul trait, sans lever le crayon.<br>Conséquence simple : <b>si la courbe part sous l'axe et finit au-dessus, elle traverse forcément l'axe</b>. Autrement dit, l'équation f(x) = 0 a une solution entre les deux. C'est le théorème des valeurs intermédiaires.`,
cap:`La courbe passe de négatif à positif sans être coupée : elle traverse l'axe au moins une fois.`,
how:[['Montrer qu\'une équation f(x) = 0 a une solution','1) On calcule f aux deux bouts. 2) Si un résultat est négatif et l\'autre positif, et que f est continue : il y a au moins une solution entre les deux.'],
['Savoir s\'il y en a une seule','Si en plus la courbe ne fait que monter (ou que descendre), elle ne peut traverser l\'axe qu\'une fois : exactement une solution.'],
['Exemple','x³ + x − 1 : en 0 on trouve −1, en 1 on trouve 1. Changement de signe : une solution entre 0 et 1.'],
['Approcher la solution (dichotomie)','On coupe l\'intervalle en deux et on garde la moitié où le signe change : [0 ; 1] → on teste 0,5 → et ainsi de suite.']],
mots:[['Continue','sans saut, d\'un seul trait'],['Strictement croissante','qui monte tout le temps'],['Valeur intermédiaire','une valeur comprise entre f(a) et f(b)']],
att:['Si les deux bouts ont le même signe, on ne peut rien conclure : la courbe peut traverser l\'axe deux fois (ou zéro).','Le théorème dit qu\'une solution existe, pas où elle est exactement.'],
une:`Pas de saut + changement de signe = la courbe coupe l'axe.`},
t4:{idee:`La <b>convexité</b> décrit la forme de la courbe :<br>• <b>convexe</b> = en forme de bol ∪ (elle « tient l'eau ») ;<br>• <b>concave</b> = en forme de dôme ∩.<br>Pour le savoir, on dérive deux fois : f'' (« f seconde »). Si f'' est positive, bol ; si f'' est négative, dôme.`,
cap:`En violet, une courbe convexe (bol) ; en orange, une courbe concave (dôme).`,
how:[['Étudier la forme','1) Calculer f\'. 2) Dériver encore : f\'\'. 3) Regarder le signe de f\'\'.'],
['Exemple','f(x) = x² : f\'(x) = 2x, f\'\'(x) = 2, toujours positif → bol partout.'],
['Trouver un point d\'inflexion','C\'est l\'endroit où la courbe passe du dôme au bol (ou l\'inverse) : là où f\'\' change de signe. Ex. : x³ → f\'\'(x) = 6x, change de signe en 0.'],
['Lien avec les tangentes','Un bol reste au-dessus de ses tangentes ; un dôme reste en dessous. Au point d\'inflexion, la courbe traverse sa tangente.']],
mots:[['f\'\' (dérivée seconde)','la dérivée de la dérivée'],['Convexe','en bol ∪'],['Concave','en dôme ∩'],['Point d\'inflexion','là où la forme change']],
att:['f\' dit si la courbe monte ou descend ; f\'\' dit si elle est en bol ou en dôme. Ce n\'est pas la même chose.'],
une:`f'' > 0 : bol ; f'' < 0 : dôme ; f'' change de signe : inflexion.`},
t5:{idee:`Le <b>logarithme népérien</b>, noté ln, répond à la question : <b>« à quelle puissance faut-il mettre e pour obtenir ce nombre ? »</b> (e ≈ 2,718).<br>Exemples : e⁰ = 1 donc ln 1 = 0 ; e¹ = e donc ln e = 1 ; e³ ≈ 20 donc ln 20 ≈ 3.<br>C'est l'opération qui <b>défait</b> l'exponentielle, comme la soustraction défait l'addition.`,
cap:`La courbe de ln (orange) est le reflet de celle de eˣ (violet) dans le miroir y = x.`,
how:[['ln et exp s\'annulent','ln(e⁵) = 5 et e^(ln 7) = 7.'],
['Un produit devient une somme','ln(2 × 3) = ln 2 + ln 3. C\'est ce qui rendait les logarithmes si utiles pour calculer avant les calculatrices.'],
['Une puissance devient une multiplication','ln(2³) = 3 × ln 2. Donc ln 8 = 3 ln 2.'],
['Résoudre ln x = 4','On applique exp des deux côtés : x = e⁴.'],
['Résoudre eˣ = 5','On applique ln des deux côtés : x = ln 5.']],
mots:[['ln x','l\'exposant qu\'il faut mettre sur e pour obtenir x'],['Défini pour x > 0','on ne peut pas obtenir 0 ou un négatif avec une puissance de e']],
att:['ln(a + b) n\'est PAS ln a + ln b (c\'est pour les produits).','ln x est négatif quand x est entre 0 et 1 (ln 0,5 ≈ −0,7).'],
une:`ln est l'exposant de e ; il transforme les produits en sommes.`},
t6:{idee:`Dériver, c'est passer de f à f'. <b>Chercher une primitive, c'est faire le chemin inverse</b> : on connaît la dérivée, on cherche la fonction de départ.<br>Exemple : quelle fonction a pour dérivée 2x ? Réponse : x², car (x²)' = 2x.`,
cap:``,
how:[['Règle principale','Pour xⁿ : on augmente l\'exposant de 1, puis on divise par ce nouvel exposant. x² → x³/3 ; x³ → x⁴/4.'],
['Un nombre seul','La primitive de 5 est 5x (car (5x)\' = 5).'],
['Cas particuliers','eˣ → eˣ (elle est sa propre dérivée) ; 1/x → ln x.'],
['Terme par terme','3x² + 4 → x³ + 4x.'],
['Toujours vérifier','On dérive le résultat : on doit retrouver la fonction de départ.'],
['La constante','x² et x² + 5 ont la même dérivée 2x : on peut toujours ajouter un nombre. Si on impose F(0) = 6, alors F(x) = x² + 6.']],
mots:[['Primitive F de f','une fonction dont la dérivée est f']],
att:['Ne pas dériver au lieu de remonter : la primitive de 2x est x², pas 2.'],
une:`Primitive = dérivée à l'envers ; on vérifie en dérivant.`},
t7:{idee:`L'<b>intégrale</b> de f entre a et b, notée ∫ₐᵇ f(x) dx, c'est <b>l'aire de la surface sous la courbe</b>, entre x = a et x = b.<br>Exemple : sous la droite y = x, de 0 à 4, on a un triangle de base 4 et de hauteur 4 : aire 4 × 4 ÷ 2 = 8. Donc ∫₀⁴ x dx = 8.`,
cap:`L'aire sous la droite y = x entre 0 et 4 : un triangle d'aire 8.`,
how:[['Par la géométrie','Si la surface est un rectangle ou un triangle, on calcule son aire directement.'],
['Avec une primitive','On prend une primitive F et on calcule F(b) − F(a). Ex. : ∫₀² 3x² dx : F(x) = x³, donc 2³ − 0³ = 8.'],
['Recoller des morceaux (Chasles)','L\'aire de 0 à 5 = l\'aire de 0 à 2 + l\'aire de 2 à 5.'],
['Additionner deux fonctions','∫(f + g) = ∫f + ∫g.'],
['Valeur moyenne','La hauteur moyenne de la courbe = l\'intégrale ÷ la largeur. Si ∫₀⁴ f = 12, la moyenne est 12 ÷ 4 = 3.']],
mots:[['∫ₐᵇ f(x) dx','« intégrale de a à b de f » : l\'aire sous la courbe'],['dx','rappelle qu\'on découpe en bandes très fines le long de x']],
att:['C\'est F(b) − F(a), dans cet ordre.','Si la courbe est sous l\'axe, l\'aire compte en négatif.'],
une:`Intégrale = aire sous la courbe = F(b) − F(a).`},
t8:{idee:`Dénombrer, c'est <b>compter le nombre de possibilités sans les écrire toutes</b>.<br>Exemple : 3 entrées et 4 plats. Pour chaque entrée, il y a 4 plats possibles : 3 × 4 = 12 menus.`,
cap:``,
how:[['Plusieurs choix à la suite : on multiplie','3 entrées × 4 plats = 12 menus. Un code à 3 chiffres : 10 × 10 × 10 = 1 000.'],
['Ranger des objets','4 livres : 4 choix pour la 1re place, puis 3, puis 2, puis 1 : 4 × 3 × 2 × 1 = 24. On l\'écrit 4! (« factorielle 4 »).'],
['Un podium (l\'ordre compte)','5 coureurs, 3 places : 5 × 4 × 3 = 60.'],
['Un groupe (l\'ordre ne compte pas)','Choisir 2 personnes parmi 5 : 5 × 4 = 20 si l\'ordre comptait, mais (Ana, Léo) = (Léo, Ana), donc on divise par 2 : 10. C\'est le nombre de poignées de main entre 5 personnes.'],
['La question à se poser','L\'ordre compte-t-il ? Peut-on répéter ? La réponse indique quelle méthode utiliser.']],
mots:[['n!','n × (n − 1) × … × 1'],['Combinaison','un groupe où l\'ordre ne compte pas']],
att:['Poignées de main : chaque poignée est comptée deux fois si on ne divise pas par 2.'],
une:`Choix successifs : on multiplie ; si l'ordre ne compte pas, on divise.`},
t9:{idee:`On répète plusieurs fois la même expérience à deux issues, <b>succès</b> ou <b>échec</b>, toujours dans les mêmes conditions (comme lancer une pièce 10 fois). On compte le nombre de succès : c'est X.<br>X suit une <b>loi binomiale</b> B(n ; p), avec n le nombre d'essais et p la chance de succès à chaque fois.`,
cap:``,
how:[['Le nombre moyen de succès','E(X) = n × p. Lancer une pièce 10 fois : 10 × 0,5 = 5 piles en moyenne.'],
['Aucun succès','Il faut un échec à chaque essai : (1 − p) × (1 − p) × … (n fois). Deux lancers sans pile : 0,5 × 0,5 = 0,25.'],
['Au moins un succès','On passe par le contraire : 1 − P(aucun succès). Deux lancers : 1 − 0,25 = 0,75.'],
['Exactement k succès','On compte les chemins de l\'arbre qui ont k succès, puis on multiplie par la probabilité d\'un chemin.'],
['Reconnaître la situation','Deux issues, essais identiques et indépendants (tirage avec remise).']],
mots:[['Épreuve de Bernoulli','une expérience à deux issues'],['E(X)','l\'espérance : la moyenne sur beaucoup de répétitions']],
att:['Sans remise, les essais ne sont plus identiques : ce n\'est plus une loi binomiale.','« Au moins un » : passer par le contraire, c\'est beaucoup plus simple.'],
une:`E(X) = n × p ; « au moins un » = 1 − « aucun ».`},
t10:{idee:`Dans l'espace, on ajoute une <b>troisième coordonnée z, la hauteur</b>. Un point s'écrit (x ; y ; z).<br>Bonne nouvelle : <b>presque toutes les formules du plan restent vraies</b>, il suffit d'ajouter le z.`,
cap:``,
how:[['Coordonnées d\'un vecteur AB→','Arrivée moins départ, pour chacune des 3 coordonnées.'],
['Milieu','La moyenne des coordonnées : ((x_A + x_B) ÷ 2 ; …).'],
['Longueur','√(x² + y² + z²). Ex. : (1 ; 2 ; 2) → √(1 + 4 + 4) = √9 = 3.'],
['Produit scalaire et angle droit','xx\' + yy\' + zz\'. S\'il vaut 0, les vecteurs forment un angle droit.'],
['Un point est-il sur un plan ?','Un plan a une équation du type ax + by + cz + d = 0. On remplace x, y, z et on regarde si l\'égalité est vraie.']],
mots:[['Vecteur normal','un vecteur perpendiculaire au plan : (a ; b ; c) dans ax + by + cz + d = 0'],['Coplanaires','dans un même plan']],
att:['Dans l\'espace, deux droites peuvent ne jamais se croiser sans être parallèles (un pont au-dessus d\'une route, en biais).'],
une:`Comme dans le plan, avec une hauteur z en plus.`},
};
const CTXT={"t1": {"use": "Les limites décrivent ce qui se passe « à la longue ». Exemple : on prend chaque jour le même médicament ; une partie est éliminée chaque nuit. La quantité dans le sang finit par se stabiliser autour d'une valeur : c'est une limite. On s'en sert aussi pour l'épargne, l'évolution d'une population, ou pour savoir si un calcul répété par un ordinateur finit par se stabiliser.", "hist": "Vers 450 av. J.-C., Zénon d'Élée pose un paradoxe : Achille ne rattraperait jamais la tortue, car il doit d'abord atteindre l'endroit où elle était, puis le suivant, et ainsi de suite à l'infini. La réponse est une limite : une infinité d'étapes de plus en plus courtes peut durer un temps fini. Archimède (IIIe siècle av. J.-C.) utilise déjà cette idée pour calculer des aires. La définition rigoureuse arrive au XIXe siècle avec Augustin-Louis Cauchy (Cours d'analyse, 1821), puis Karl Weierstrass."}, "t2": {"use": "Les limites de fonctions servent à décrire une tendance : la vitesse d'un parachutiste en chute libre ne dépasse pas une « vitesse limite », environ 200 km/h, même s'il tombe longtemps. Elles sont aussi la base de la dérivée : la vitesse à un instant précis est la limite de la vitesse moyenne sur des durées de plus en plus courtes.", "hist": "À la fin du XVIIe siècle, Isaac Newton et Gottfried Wilhelm Leibniz inventent, chacun de leur côté, le calcul différentiel pour étudier le mouvement des planètes et des objets ; ils utilisent les limites sans encore les définir précisément. Cauchy, puis Weierstrass au XIXe siècle, leur donnent une définition exacte."}, "t3": {"use": "Le théorème des valeurs intermédiaires garantit qu'une solution existe sans avoir à la calculer. Exemple : si la température était de 15 °C à 8 h et de 25 °C à midi, il y a eu un moment où il faisait exactement 20 °C. Les calculatrices et les ordinateurs s'en servent pour trouver des solutions d'équations par approximations successives (dichotomie).", "hist": "Le mathématicien tchèque Bernard Bolzano en donne une démonstration en 1817 ; Cauchy y travaille aussi à la même époque. Avant eux, ce résultat paraissait « évident » sur un dessin, mais personne ne l'avait prouvé."}, "t4": {"use": "La convexité dit si une croissance accélère ou ralentit. Pendant une épidémie, le point d'inflexion de la courbe des cas est le moment où l'augmentation commence à ralentir : c'est ce qu'on surveillait en 2020. En économie, elle décrit les rendements décroissants (chaque euro investi rapporte de moins en moins) ; en optimisation, une fonction convexe a un seul minimum, facile à trouver.", "hist": "L'étude systématique des fonctions convexes se développe au début du XXe siècle ; le Danois Johan Jensen publie en 1906 l'inégalité qui porte son nom, encore utilisée en probabilités et en économie."}, "t5": {"use": "Le logarithme transforme des multiplications en additions et rend lisibles des grandeurs qui varient énormément. Il est derrière l'échelle de magnitude des séismes, les décibels du son, le pH en chimie, ou la datation au carbone 14.", "hist": "L'Écossais John Napier (Neper) publie les premières tables de logarithmes en 1614. Pendant plus de trois siècles, astronomes, navigateurs et ingénieurs les ont utilisées pour calculer vite : une multiplication difficile devenait une addition dans une table. La règle à calcul, utilisée jusqu'aux années 1970, repose sur ce principe. Le nom « népérien » vient de Neper."}, "t6": {"use": "Chercher une primitive, c'est retrouver une quantité à partir de sa vitesse de variation. Si on connaît la vitesse d'une voiture à chaque instant, une primitive donne la distance parcourue ; si on connaît un débit d'eau, elle donne le volume rempli.", "hist": "Newton et Leibniz découvrent à la fin du XVIIe siècle que dériver et chercher une primitive sont deux opérations inverses : c'est le « théorème fondamental de l'analyse », qui relie le calcul des vitesses et le calcul des aires."}, "t7": {"use": "L'intégrale calcule une quantité totale qui s'accumule : la distance parcourue à partir de la vitesse, l'aire d'une forme courbe, le volume d'un réservoir, l'énergie consommée sur une journée, ou une moyenne sur une période.", "hist": "Archimède calcule déjà l'aire sous un arc de parabole au IIIe siècle av. J.-C., en découpant la surface en morceaux de plus en plus fins. Leibniz invente en 1675 le symbole ∫, un S allongé pour « somme ». Bernhard Riemann en donne une définition rigoureuse en 1854."}, "t8": {"use": "Le dénombrement permet de calculer des chances sans tout énumérer. Au Loto français, choisir 5 numéros parmi 49 donne 1 906 884 grilles possibles ; avec le numéro chance (1 parmi 10), on arrive à 19 068 840 combinaisons. Il sert aussi à mesurer la solidité d'un mot de passe ou à organiser des tournois.", "hist": "Blaise Pascal étudie au XVIIe siècle le « triangle arithmétique », qui donne directement les nombres de combinaisons ; ce triangle était déjà connu en Chine (Yang Hui, XIIIe siècle) et en Perse. Les questions de jeux de hasard posées à Pascal sont à l'origine du calcul des probabilités."}, "t9": {"use": "La loi binomiale sert dès qu'on répète une expérience à deux issues : contrôle qualité dans une usine (combien de pièces défectueuses sur 100 ?), sondages, essais de médicaments, ou fiabilité d'un réseau.", "hist": "Le Suisse Jacques Bernoulli l'étudie dans son livre Ars Conjectandi (« l'art de conjecturer »), publié en 1713 après sa mort. Il y démontre aussi que, sur un grand nombre d'essais, la fréquence observée se rapproche de la probabilité (loi des grands nombres)."}, "t10": {"use": "Repérer un point dans l'espace avec trois nombres est la base des GPS (latitude, longitude, altitude), des jeux vidéo et des films en 3D, de l'architecture et de la robotique.", "hist": "René Descartes popularise en 1637, dans La Géométrie, l'idée de repérer les points par des coordonnées : c'est l'origine du « repère cartésien ». L'extension à l'espace à trois dimensions se développe ensuite, notamment au XVIIIe siècle."}};
const lessonHTML=(id,old)=>{const z=LZ[id],fig=(old.match(/<svg[\s\S]*?<\/svg>/)||[''])[0];
  const cx=CTXT[id];
  return `<div class="lz">${cx?`<div class="fi-h">🌍 À quoi ça sert ?</div><div>${cx.use}</div><div class="fi-h">📜 Un peu d'histoire</div><div>${cx.hist}</div>`:''}<div class="fi-h">💡 L'idée</div><div>${z.idee}</div>${fig?`<div style="margin:10px 0 2px">${fig}</div><div style="text-align:center;font-size:.9em;color:#475569">${z.cap}</div>`:''}
  ${WGT[id]||''}
  <div class="fi-h">🛠️ Comment on fait</div>${z.how.map((h,k)=>`<div class="fi-m"><b>${k+1}. ${h[0]}</b><div>${h[1]}</div></div>`).join('')}
  <div class="fi-h">📚 Les mots à connaître</div>${z.mots.map(m=>`<div style="margin:4px 0"><b>${m[0]}</b> : ${m[1]}</div>`).join('')}
  <div class="fi-h">⚠️ Attention</div>${L(z.att)}
  ${R('<b>En une phrase</b> : '+z.une)}
  <div class="legend" style="display:none">${z.how.map(h=>`<div>${h[0]} : ${h[1]}</div>`).join('')}</div></div>`;};
Object.keys(LZ).forEach(id=>{const n=NOT(id)&&NOT(id).n;if(n&&!n._lz){n.rule=lessonHTML(id,n.rule||'');n._lz=1;n._fiche=1;}});
[...new Set([...Object.keys(F),...Object.keys(WGT)])].forEach(id=>{try{const n=NOT(id)&&NOT(id).n;if(n&&!n._fiche){n.rule=(n.rule||'')+`<div class="fiche">${WGT[id]||''}${F[id]||''}</div>`;n._fiche=1;}}catch(e){}});
window.TRIGW=TRIGW;window.FICHES=F;window.CTXTS=CTXT;window.WGTS=WGT;window.FICHE_F=F;
})();
