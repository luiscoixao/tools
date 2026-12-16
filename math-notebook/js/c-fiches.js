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
[...new Set([...Object.keys(F),...Object.keys(WGT)])].forEach(id=>{try{const n=NOT(id)&&NOT(id).n;if(n&&!n._fiche){n.rule=(n.rule||'')+`<div class="fiche">${WGT[id]||''}${F[id]||''}</div>`;n._fiche=1;}}catch(e){}});
window.FICHES=F;
})();
