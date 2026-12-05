/* Situations concrètes d'introduction (concret → image → abstrait), une par notion. */
(function(){
const S=(w,h,g)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:300px;height:auto">${g}</svg>`;
const T=(x,y,t,c,s)=>`<text x="${x}" y="${y}" font-size="${s||16}" font-weight="800" fill="${c||'#1e1b4b'}" text-anchor="middle" dominant-baseline="middle" font-family="Nunito,system-ui,sans-serif">${t}</text>`;
function pizza(n,k,cx,cy,r){let g='';for(let i=0;i<n;i++){const a1=i/n*2*Math.PI-Math.PI/2,a2=(i+1)/n*2*Math.PI-Math.PI/2;
  g+=`<path d="M${cx} ${cy} L${cx+r*Math.cos(a1)} ${cy+r*Math.sin(a1)} A${r} ${r} 0 0 1 ${cx+r*Math.cos(a2)} ${cy+r*Math.sin(a2)} Z" fill="${i<k?'#f59e0b':'#fef3c7'}" stroke="#92400e" stroke-width="2"/>`;}return g;}
function bar(x,y,w,h,n,k,col){let g='';for(let i=0;i<n;i++)g+=`<rect x="${x+i*w/n}" y="${y}" width="${w/n}" height="${h}" fill="${i<k?col:'#f5f3ff'}" stroke="#4c1d95" stroke-width="2"/>`;return g;}
window.INTRO={
fr1:{t:'Une pizza coupée en 8',sit:'On coupe une pizza en <b>8 parts égales</b>. Tu en manges <b>3</b>.',fig:S(300,150,pizza(8,3,75,75,65)+T(220,55,'3 parts mangées','#b45309')+T(220,85,'sur 8 parts','#92400e')+T(220,118,'→ 3/8','#1e1b4b',22)),
 say:'On écrit 3/8 : en bas, en combien de parts on a coupé (8) ; en haut, combien on en prend (3).'},
fr2:{t:'Deux façons de dire la même quantité',sit:'Une barre de chocolat coupée en 2, et la même coupée en 4 : prendre <b>1 morceau sur 2</b> ou <b>2 morceaux sur 4</b>, c\'est la même quantité.',
 fig:S(300,120,bar(20,15,260,36,2,1,'#a78bfa')+T(150,62,'1/2','#5b21b6',15)+bar(20,72,260,36,4,2,'#a78bfa')+T(150,116,'2/4 : la même longueur','#5b21b6',15)),
 say:'Couper chaque part en deux double le nombre de parts ET le nombre de parts prises : la fraction garde sa valeur.'},
pp1:{t:'Le prix des croissants',sit:'Un croissant coûte 0,80 €. Regarde ce qui se passe quand on en achète 2, 3, 6…',
 fig:S(300,110,`<rect x="10" y="10" width="280" height="90" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>`+T(60,35,'Croissants')+[1,2,3,6].map((n,i)=>T(130+i*45,35,n))+T(60,75,'Prix (€)')+['0,80','1,60','2,40','4,80'].map((v,i)=>T(130+i*45,75,v,'#b45309',14))),
 say:'2 fois plus de croissants → 2 fois plus cher ; 3 fois plus → 3 fois plus cher. C\'est la proportionnalité.'},
pc1:{t:'25 cases sur 100',sit:'Un carré de 100 cases ; on en colorie 25. « Pour cent » veut dire « sur 100 » : c\'est <b>25 %</b>.',
 fig:S(300,130,(()=>{let g='';for(let i=0;i<100;i++){const x=i%10,y=Math.floor(i/10);g+=`<rect x="${20+x*11}" y="${10+y*11}" width="10" height="10" fill="${(y<5&&x<5)?'#f43f5e':'#ffe4e6'}"/>`;}return g;})()+T(225,50,'25 sur 100','#be123c')+T(225,80,'= 25 %','#1e1b4b',20)+T(225,108,'= un quart','#9f1239',14)),
 say:'25 % = 25/100 = 1/4. Prendre 25 % d\'une somme, c\'est en prendre le quart.'},
pe1:{t:'Faire le tour d\'un jardin',sit:'On veut poser une clôture autour d\'un jardin rectangulaire de 8 m sur 3 m. Quelle longueur de clôture ?',
 fig:S(300,150,`<rect x="40" y="25" width="220" height="85" fill="#dcfce7" stroke="#16a34a" stroke-width="5" stroke-dasharray="10 6"/>`+T(150,128,'8 m')+T(22,68,'3 m')+T(150,68,'le tour = 8 + 3 + 8 + 3 = 22 m','#15803d',14)),
 say:'Le périmètre, c\'est la longueur du tour : on additionne tous les côtés.'},
ar1:{t:'Paver une terrasse',sit:'Combien de dalles carrées de 1 m de côté faut-il pour couvrir une terrasse de 4 m sur 3 m ?',
 fig:S(300,140,(()=>{let g='';for(let x=0;x<4;x++)for(let y=0;y<3;y++)g+=`<rect x="${40+x*40}" y="${15+y*35}" width="40" height="35" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`;return g;})()+T(120,130,'4 m')+T(25,67,'3 m')+T(245,55,'3 rangées','#1d4ed8',14)+T(245,78,'de 4 dalles','#1d4ed8',14)+T(245,105,'= 12 m²','#1e1b4b',20)),
 say:'L\'aire mesure la surface : on compte les carrés. Pour un rectangle, rangées × colonnes = longueur × largeur.'},
an1:{t:'Les angles autour de nous',sit:'Le coin d\'une feuille : un <b>angle droit</b> (90°). Plus fermé : <b>aigu</b>. Plus ouvert : <b>obtus</b>. Une ligne droite : <b>angle plat</b> (180°).',
 fig:S(300,110,`<path d="M15 90 L65 90 M15 90 L15 40" stroke="#1e1b4b" stroke-width="4" fill="none"/><rect x="15" y="78" width="12" height="12" fill="none" stroke="#7c3aed" stroke-width="2"/>`+T(40,104,'droit',null,13)+
  `<path d="M90 90 L140 90 M90 90 L125 55" stroke="#1e1b4b" stroke-width="4" fill="none"/>`+T(115,104,'aigu',null,13)+`<path d="M165 90 L215 90 M165 90 L140 55" stroke="#1e1b4b" stroke-width="4" fill="none"/>`+T(185,104,'obtus',null,13)+
  `<path d="M235 90 L295 90" stroke="#1e1b4b" stroke-width="4"/><circle cx="265" cy="90" r="4" fill="#7c3aed"/>`+T(265,104,'plat',null,13)),
 say:'Un tour complet fait 360° ; un demi-tour (angle plat) 180° ; un quart de tour (angle droit) 90°.'},
sy1:{t:'Le pliage',sit:'Plie une feuille en deux, découpe une forme : en dépliant, les deux moitiés se superposent exactement. Le pli est l\'<b>axe de symétrie</b>.',
 fig:S(300,130,`<line x1="150" y1="5" x2="150" y2="125" stroke="#7c3aed" stroke-width="3" stroke-dasharray="7 5"/><path d="M150 20 C110 20 80 50 95 80 C105 100 130 110 150 120" fill="#fde68a" stroke="#b45309" stroke-width="3"/><path d="M150 20 C190 20 220 50 205 80 C195 100 170 110 150 120" fill="#fde68a" stroke="#b45309" stroke-width="3"/>`+T(250,20,'axe','#7c3aed',14)),
 say:'Un point et son symétrique sont à la même distance de l\'axe. La symétrie conserve longueurs, angles et aires.'},
};
})();
