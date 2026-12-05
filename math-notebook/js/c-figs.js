/* Schémas automatiques pour les exercices de géométrie (6e-5e) : chaque schéma reprend les nombres de l'énoncé. */
(function(){
const C='#1e1b4b',H='#7c3aed',O='#ea580c',G='#0f766e';
const W=(g,w,h)=>`<div style="text-align:center;margin:6px 0"><svg viewBox="0 0 ${w||300} ${h||170}" style="width:100%;max-width:300px;height:auto">${g}</svg></div>`;
const T=(x,y,t,c,s)=>`<text x="${x}" y="${y}" font-size="${s||16}" font-weight="800" fill="${c||G}" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif">${t}</text>`;
const L=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||C}" stroke-width="${w||3}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const rad=a=>a*Math.PI/180;
const num=(q,re)=>{const m=q.match(re);return m?m.slice(1).map(Number):null;};
const lab=v=>v==='?'?H:G;
/* arc d'angle centré en (cx,cy), de a1 à a2 degrés (sens trigonométrique, y vers le haut) */
function arc(cx,cy,r,a1,a2,c){const p=a=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))];const [x1,y1]=p(a1),[x2,y2]=p(a2);return `<path d="M${x1} ${y1} A${r} ${r} 0 ${a2-a1>180?1:0} 0 ${x2} ${y2}" fill="none" stroke="${c||O}" stroke-width="3"/>`;}
function angle(x,txt){const cx=70,cy=140,R=170;let g=L(cx,cy,cx+R,cy)+L(cx,cy,cx+R*Math.cos(rad(x)),cy-R*Math.sin(rad(x)));
  g+=x===90?`<rect x="${cx}" y="${cy-18}" width="18" height="18" fill="none" stroke="${O}" stroke-width="2.5"/>`:arc(cx,cy,34,0,x);
  const m=rad(x/2);g+=T(cx+58*Math.cos(m),cy-58*Math.sin(m),txt||x+'°',O);return W(g,300,160);}
function straight(x){const cx=150,cy=130;let g=L(15,cy,285,cy)+L(cx,cy,cx+120*Math.cos(rad(x)),cy-120*Math.sin(rad(x)));
  g+=arc(cx,cy,30,0,x)+arc(cx,cy,42,x,180,H);g+=T(cx+55*Math.cos(rad(x/2)),cy-55*Math.sin(rad(x/2)),x+'°',O)+T(cx+66*Math.cos(rad((x+180)/2)),cy-66*Math.sin(rad((x+180)/2)),'?',H);return W(g,300,150);}
function cross(x,q2){const cx=150,cy=85,R=120;let g=L(cx-R,cy,cx+R,cy)+L(cx-R*Math.cos(rad(x)),cy+R*Math.sin(rad(x)),cx+R*Math.cos(rad(x)),cy-R*Math.sin(rad(x)));
  g+=arc(cx,cy,28,0,x)+T(cx+50*Math.cos(rad(x/2)),cy-50*Math.sin(rad(x/2)),x+'°',O);
  if(q2==='voisin'){g+=arc(cx,cy,36,x,180,H)+T(cx+58*Math.cos(rad((x+180)/2)),cy-58*Math.sin(rad((x+180)/2)),'?',H);}
  if(q2==='oppose'){g+=arc(cx,cy,28,180,180+x,H)+T(cx-50*Math.cos(rad(x/2)),cy+50*Math.sin(rad(x/2)),'?',H);}
  return W(g,300,170);}
function clock(h){const cx=150,cy=85,r=72;let g=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C}" stroke-width="3"/>`;
  for(let i=1;i<=12;i++){const a=rad(90-i*30);g+=T(cx+(r-14)*Math.cos(a),cy-(r-14)*Math.sin(a),i,C,12);}
  const ah=rad(90-h*30);g+=L(cx,cy,cx,cy-r+22,C,3)+L(cx,cy,cx+(r-34)*Math.cos(ah),cy-(r-34)*Math.sin(ah),O,5)+`<circle cx="${cx}" cy="${cy}" r="4" fill="${C}"/>`;
  return W(g,300,170);}
function turn(a){const cx=150,cy=85,r=70;const p=[cx+r,cy],e=[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))];
  return W(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f5f3ff" stroke="${C}" stroke-width="3"/><path d="M${cx} ${cy} L${p} A${r} ${r} 0 ${a>180?1:0} 0 ${e} Z" fill="#c4b5fd" stroke="${H}" stroke-width="2"/>`,300,170);}
function poly(pts,fill){return `<polygon points="${pts.map(p=>p.join(' ')).join(' ')}" fill="${fill||'#f4f2fb'}" stroke="${C}" stroke-width="3" stroke-linejoin="round"/>`;}
function rectF(Lb,lb,grid){const w=200,h=110,x=50,y=20;let g=poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
  if(grid){const [a,b]=grid;for(let i=1;i<a;i++)g+=L(x+i*w/a,y,x+i*w/a,y+h,'#a5b4fc',1.5);for(let j=1;j<b;j++)g+=L(x,y+j*h/b,x+w,y+j*h/b,'#a5b4fc',1.5);}
  return W(g+T(x+w/2,y+h+18,Lb,lab(Lb))+T(x-22,y+h/2,lb,lab(lb)),300,160);}
function squareF(c){const x=90,y=20,s=120;return W(poly([[x,y],[x+s,y],[x+s,y+s],[x,y+s]])+T(x+s/2,y+s+18,c,lab(c))+T(x-22,y+s/2,c,lab(c)),300,170);}
function circleF(r,diam){const cx=150,cy=85,R=65;return W(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#f4f2fb" stroke="${C}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="${C}"/>`+L(cx,cy,cx+R,cy,O,3)+T(cx+R/2,cy-14,r,O),300,170);}
function eqTri(c){const p=[[150,18],[60,150],[240,150]];return W(poly(p)+T(150,166,c,lab(c))+T(88,80,c,lab(c))+T(212,80,c,lab(c)),300,175);}
function squaresRow(n,c){const s=70,x0=150-n*s/2,y=40;let g='';for(let i=0;i<n;i++)g+=poly([[x0+i*s,y],[x0+(i+1)*s,y],[x0+(i+1)*s,y+s],[x0+i*s,y+s]]);
  return W(g+T(x0+s/2,y+s+18,c+' cm')+T(x0-24,y+s/2,c+' cm'),300,140);}
function rightTri(a,b){const A=[60,140],Bp=[60,30],Cp=[250,140];return W(poly([A,Bp,Cp])+`<rect x="60" y="124" width="16" height="16" fill="none" stroke="${C}" stroke-width="2"/>`+T(36,85,a,lab(a))+T(155,158,b,lab(b)),300,170);}
function triBH(b,h){const A=[40,140],Bq=[260,140],Cq=[110,30];return W(poly([A,Bq,Cq])+L(110,30,110,140,O,2.5,'6 5')+`<rect x="110" y="128" width="12" height="12" fill="none" stroke="${O}" stroke-width="2"/>`+T(150,158,b)+T(136,85,h,O),300,170);}
function triAngles(a,b,c,right){const A=[40,145],Bq=[260,145],Cq=right?[40,30]:[150,30];let g=poly([A,Bq,Cq]);
  if(right)g+=`<rect x="40" y="129" width="16" height="16" fill="none" stroke="${O}" stroke-width="2.5"/>`;
  else if(a!=null)g+=T(A[0]+34,A[1]-14,a,lab(a));
  if(b!=null)g+=T(Bq[0]-44,Bq[1]-12,b,lab(b));if(c!=null)g+=T(Cq[0]+(right?16:0),Cq[1]+30,c,lab(c));return W(g,300,165);}
function para(a1,a2,where){const P=[[40,140],[200,140],[260,40],[100,40]];let g=poly(P);
  if(a1!=null)g+=T(72,124,a1,O);if(a2!=null){const pos=where==='voisin'?[178,124]:[232,58];g+=T(pos[0],pos[1],a2,lab(a2));}return W(g,300,165);}
function paraBH(b,h){const P=[[40,140],[210,140],[260,40],[90,40]];return W(poly(P)+L(90,40,90,140,O,2.5,'6 5')+`<rect x="90" y="128" width="12" height="12" fill="none" stroke="${O}" stroke-width="2"/>`+T(125,158,b)+T(106,90,h,O),300,170);}
function box(a,b,c){const x=50,y=60,w=150,h=80,dx=50,dy=35;let g=poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]])+poly([[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],'#ede9fe')+poly([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],'#ddd6fe');
  return W(g+T(x+w/2,y+h+16,a)+T(x+w+dx/2+14,y+h-dy/2+8,b)+T(x-26,y+h/2,c),300,165);}
function cyl(r,h){const cx=150,top=35,bot=135,rx=60,ry=16;return W(`<path d="M${cx-rx} ${top} L${cx-rx} ${bot} A${rx} ${ry} 0 0 0 ${cx+rx} ${bot} L${cx+rx} ${top}" fill="#f4f2fb" stroke="${C}" stroke-width="3"/><ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="#ede9fe" stroke="${C}" stroke-width="3"/>`+L(cx,top,cx+rx,top,O,3)+T(cx+rx/2,top-26,r,O)+T(cx+rx+26,(top+bot)/2,h),300,165);}
function symPt(d){let g=L(150,10,150,150,H,3,'7 5');g+=`<circle cx="${150-80}" cy="80" r="5" fill="${C}"/><circle cx="${150+80}" cy="80" r="5" fill="${C}"/>`+T(70,62,'A',C)+T(230,62,"A'",C)+L(75,80,145,80,O,2,'4 4')+T(110,98,d+' cm',O)+L(70,120,230,120,H,2)+T(150,138,'?',H);return W(g,300,160);}
const shapes={carré:()=>W(poly([[90,20],[210,20],[210,140],[90,140]]),300,160),rectangle:()=>W(poly([[50,30],[250,30],[250,130],[50,130]]),300,160),
  'triangle équilatéral':()=>W(poly([[150,15],[60,150],[240,150]]),300,165),cercle:()=>W(`<circle cx="150" cy="85" r="65" fill="#f4f2fb" stroke="${C}" stroke-width="3"/>`,300,170)};

window.FIGS={
an1:{0:()=>angle(90,'?'),1:q=>{const [x]=num(q,/angle de (\d+)°/)||[];return x?angle(x):'';},2:q=>{const [x]=num(q,/mesure (\d+)°/)||[];return x?straight(x):'';},
  3:q=>{const [h]=num(q,/à (\d+) h/)||[];return h?clock(h):'';},4:q=>{const [h]=num(q,/À (\d+) h/)||[];return h?clock(h):'';},5:()=>cross(60,'oppose'),
  6:q=>{const [x]=num(q,/mesure (\d+)°/)||[];return x?cross(x,'voisin'):'';},7:q=>{const m=q.match(/fait (un [^?]+?) \?/);const a={'un quart de tour':90,'un demi-tour':180,'un tiers de tour':120,'un sixième de tour':60,'un huitième de tour':45}[m&&m[1]];return a?turn(a):'';}},
sy1:{0:()=>shapes.carré(),1:()=>shapes.rectangle(),2:()=>shapes['triangle équilatéral'](),3:()=>shapes.cercle(),5:q=>{const [d]=num(q,/à (\d+) cm/)||[];return d?symPt(d):'';}},
tr1:{1:q=>{const r=num(q,/mesurent (\d+)° et (\d+)°/);return r?triAngles(r[0]+'°',r[1]+'°','?'):'';},2:q=>{const [x]=num(q,/angle de (\d+)°/)||[];return x?triAngles(null,x+'°','?',true):'';},
  3:()=>eqTri('')+'',4:q=>{const [b]=num(q,/mesurent (\d+)°/)||[];return b?triAngles(b+'°',b+'°','?'):'';},5:q=>{const [s]=num(q,/sommet (\d+)°/)||[];return s?triAngles('?','?',s+'°'):'';}},
pa1:{0:()=>para(),1:()=>para()+'',2:q=>{const [x]=num(q,/angle de (\d+)°/)||[];return x?para(x+'°','?','voisin'):'';},3:q=>{const [x]=num(q,/angle de (\d+)°/)||[];return x?para(x+'°','?','oppose'):'';},
  7:q=>{const r=num(q,/base (\d+) cm et de hauteur (\d+) cm/);return r?paraBH(r[0]+' cm',r[1]+' cm'):'';}},
pe1:{0:q=>{const [c]=num(q,/côté (\d+) cm/)||[];return c?squareF(c+' cm'):'';},1:q=>{const r=num(q,/de (\d+) cm sur (\d+) cm/);return r?rectF(r[0]+' cm',r[1]+' cm'):'';},
  2:q=>squareF('?'),3:q=>{const r=num(q,/longueur de (\d+) cm/);return r?rectF(r[0]+' cm','?'):'';},4:q=>{const [r]=num(q,/rayon (\d+) cm/)||[];return r?circleF(r+' cm'):'';},
  5:q=>{const r=num(q,/colle (\d+) carrés de (\d+) cm/);return r?squaresRow(r[0],r[1]):'';},7:()=>eqTri('?')},
ar1:{0:q=>{const r=num(q,/de (\d+) cm sur (\d+) cm/);return r?rectF(r[0]+' cm',r[1]+' cm',r[0]<=10&&r[1]<=10?[r[0],r[1]]:null):'';},1:q=>{const [c]=num(q,/côté (\d+) cm/)||[];return c?squareF(c+' cm'):'';},
  2:q=>{const r=num(q,/mesurent (\d+) cm et (\d+) cm/);return r?rightTri(r[0]+' cm',r[1]+' cm'):'';},3:q=>{const r=num(q,/base (\d+) cm et de hauteur (\d+) cm/);return r?triBH(r[0]+' cm',r[1]+' cm'):'';},
  4:q=>{const r=num(q,/longueur de (\d+) cm/);return r?rectF(r[0]+' cm','?'):'';},5:q=>{const [r]=num(q,/rayon (\d+) cm/)||[];return r?circleF(r+' cm'):'';}},
vo1:{0:q=>{const r=num(q,/(\d+) cm × (\d+) cm × (\d+) cm/);return r?box(r[0]+' cm',r[1]+' cm',r[2]+' cm'):'';},1:q=>{const [c]=num(q,/arête (\d+) cm/)||[];return c?box(c+' cm',c+' cm',c+' cm'):'';},
  4:q=>{const r=num(q,/(\d+) cm × (\d+) cm × (\d+) cm/);return r?box(r[0]+' cm',r[1]+' cm',r[2]+' cm'):'';},6:q=>{const r=num(q,/rayon (\d+) cm et de hauteur (\d+) cm/);return r?cyl(r[0]+' cm',r[1]+' cm'):'';}},
};
})();
