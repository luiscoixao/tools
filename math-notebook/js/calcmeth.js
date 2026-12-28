/* Méthodes de calcul mental (procédures enseignées, cf. ressources Eduscol) :
   décomposer, compenser, conserver les écarts, compléter (compter en avant), distributivité,
   doubles et moitiés, ×5 = ×10 ÷ 2, ×25 = ×100 ÷ 4, ×9 = ×10 − ×1, ×11 = ×10 + ×1, pourcentages par 10 % et 1 %.
   Chaque fonction renvoie la procédure la plus économique pour les nombres donnés, avec son nom. */
(function(){
const F=v=>Number(v).toLocaleString('fr-FR'),D=v=>String(Math.round(v*1000)/1000).replace('.',',');
const M=(nom,txt)=>`<b>${nom}.</b> ${txt}`;
const add=(a,b)=>{if((a%10===9||a%10===8)&&!(b%10===9||b%10===8)&&a>=10)[a,b]=[b,a];else if(!(b%10===9||b%10===8)&&b<a)[a,b]=[b,a];const u=b%10;
  if(b>=10&&(u===9||u===8)){const r=b+(10-u);return M('Compenser',`${b} est presque ${r} : ${F(a)} + ${r} = ${F(a+r)}, puis on retire ${10-u===1?'le 1 ajouté':`les ${10-u} ajoutés`} en trop : ${F(a+r)} − ${10-u} = ${F(a+b)}.`);}
  if(b>=100){const h=Math.floor(b/100)*100,r=b-h;return M('Décomposer',`On ajoute d'abord les centaines, puis le reste : ${F(a)} + ${h} = ${F(a+h)}, puis ${F(a+h)} + ${r} = ${F(a+b)}.`);}
  const d=Math.floor(b/10)*10;return M('Décomposer',`On ajoute d'abord les dizaines, puis les unités : ${a} + ${d} = ${a+d}, puis ${a+d} + ${u} = ${a+b}.`);};
const sub=(a,b)=>{const r=a-b,u=b%10;
  if(r<=30&&a>=100){const up=Math.ceil(b/10)*10===b?b+10:Math.ceil(b/10)*10;const up2=Math.ceil(b/100)*100;const s=up2>b&&up2<=a?up2:up;return M('Compléter (compter en avant)',`Les deux nombres sont proches : on part de ${b} et on avance jusqu'à ${a}. ${b} → ${s} (+${s-b}), puis ${s} → ${a} (+${a-s}). Écart : ${s-b} + ${a-s} = ${r}.`);}
  if(u===0)return b>=100?M('Décomposer',`On retire les centaines, puis les dizaines : ${a} − ${Math.floor(b/100)*100} = ${a-Math.floor(b/100)*100}, puis − ${b%100} = ${r}.`):M('Décomposer',`On retire ${b/10} dizaine${b>10?'s':''} : ${a} − ${b} = ${r}.`);
  if(u>=7||u>a%10){const k=10-u;const B=b+k,A=a+k,h=Math.floor(B/100)*100;return M('Conserver l\'écart',`On ajoute ${k} aux deux nombres : l'écart ne change pas, et ${b} devient rond. ${a} − ${b} = ${A} − ${B}${B>=100&&B%100?` : ${A} − ${h} = ${A-h}, puis − ${B-h} = ${r}`:` = ${r}`}.`);}
  const h=b>=100?Math.floor(b/100)*100:Math.floor(b/10)*10;return M('Décomposer',`On retire en deux fois : ${a} − ${h} = ${a-h}, puis ${a-h} − ${b-h} = ${r}.`);};
const mul=(a,b)=>{const SP=[25,5,9,11,4];const ra=SP.indexOf(a),rb=SP.indexOf(b);if(ra>=0&&(rb<0||ra<rb))[a,b]=[b,a];else if(rb<0&&b>a)[a,b]=[b,a];const p=a*b;
  if(b===5)return M('×5 = ×10 ÷ 2',`${a} × 10 = ${a*10}, et la moitié : ${F(p)}.`);
  if(b===25)return M('×25 = ×100 ÷ 4',`${a} × 100 = ${F(a*100)}, puis on divise par 4 (moitié de la moitié) : ${F(a*50)} puis ${F(p)}.`);
  if(b===4)return M('×4 = doubler deux fois',`Double de ${a} : ${2*a}, puis double de ${2*a} : ${p}.`);
  if(b===9)return M('×9 = ×10 − ×1',`${a} × 10 = ${a*10}, moins ${a} : ${a*10} − ${a} = ${p}.`);
  if(b===11)return M('×11 = ×10 + ×1',`${a} × 10 = ${a*10}, plus ${a} : ${a*10} + ${a} = ${p}.`);
  if(a===11)return M('×11 = ×10 + ×1',`${b} × 10 = ${b*10}, plus ${b} : ${p}.`);
  if(a%10===0&&b%10===0)return M('Les zéros à part',`${a/10} × ${b/10} = ${a*b/100}, puis on ajoute les deux zéros : ${F(p)}.`);
  if(a>=12&&a<=99&&b<10){const u=a%10,d=a-u;if(u>=8){const r=d+10,k=10-u;return M('Distributivité (par le haut)',`${a} = ${r} − ${k} : ${r} × ${b} = ${r*b}, moins ${k} × ${b} = ${k*b}. ${r*b} − ${k*b} = ${p}.`);}
    return M('Distributivité',`${a} = ${d} + ${u} : ${d} × ${b} = ${d*b}, plus ${u} × ${b} = ${u*b}. ${d*b} + ${u*b} = ${p}.`);}
  if(b<10&&a<10)return M('Table de '+a,`${b} × ${a} = ${p}${a%2===0?` (c'est le double de ${b} × ${a/2} = ${b*a/2})`:''}.`);
  return M('Distributivité',`${a} × ${b} = ${a} × ${b-b%10} + ${a} × ${b%10} = ${F(a*(b-b%10))} + ${a*(b%10)} = ${F(p)}.`);};
const div=(a,b)=>{const q=a/b;
  if(b===5)return M('÷5 = ×2 ÷ 10',`${a} × 2 = ${2*a}, puis ÷ 10 = ${D(q)}.`);
  if(b===4)return M('÷4 = moitié de la moitié',`Moitié de ${a} : ${a/2}, puis moitié de ${a/2} : ${D(q)}.`);
  if(b===2)return M('Moitié',`La moitié de ${a} est ${D(q)}.`);
  return M('Penser à la multiplication',`Combien de fois ${b} dans ${a} ? ${q>10?`${b} × 10 = ${b*10}, il reste ${a-b*10} = ${b} × ${D(q-10)}, donc `:`${b} × ${D(q)} = ${a}, donc `}${a} ÷ ${b} = ${D(q)}.`);};
const pct=(p,b)=>{const r=p*b/100;
  if(p===50)return M('50 % = la moitié',`${b} ÷ 2 = ${D(r)}.`);
  if(p===25)return M('25 % = le quart',`moitié de ${b} : ${b/2}, puis encore la moitié : ${D(r)}.`);
  if(p===75)return M('75 % = les trois quarts',`le quart de ${b} est ${D(b/4)}, donc 3 quarts : ${D(r)}.`);
  if(p===10)return M('10 % = diviser par 10',`${b} ÷ 10 = ${D(r)}.`);
  if(p===1)return M('1 % = diviser par 100',`${b} ÷ 100 = ${D(r)}.`);
  if(p%10===0)return M('Passer par 10 %',`10 % de ${b} = ${D(b/10)}, donc ${p} % = ${p/10} × ${D(b/10)} = ${D(r)}.`);
  if(p===15)return M('15 % = 10 % + 5 %',`10 % de ${b} = ${D(b/10)}, 5 % en est la moitié : ${D(b/20)}. Total : ${D(r)}.`);
  if(p===5)return M('5 % = la moitié de 10 %',`10 % de ${b} = ${D(b/10)}, la moitié : ${D(r)}.`);
  return M('Passer par 1 %',`1 % de ${b} = ${D(b/100)}, donc ${p} % = ${p} × ${D(b/100)} = ${D(r)}.`);};
const sq=a=>{const p=a*a;
  if(a%10===5){const k=(a-5)/10;return M('Les carrés qui finissent par 5',`${k} × ${k+1} = ${k*(k+1)}, puis on écrit 25 derrière : ${F(p)}.`);}
  const r=Math.round(a/10)*10,e=a-r;if(e===0)return M('Les zéros à part',`${r/10}² = ${(r/10)**2}, puis deux zéros : ${F(p)}.`);
  return M(e>0?'Identité (a + b)²':'Identité (a − b)²',`${a} = ${r} ${e>0?'+':'−'} ${Math.abs(e)} : ${r}² ${e>0?'+':'−'} 2 × ${r} × ${Math.abs(e)} + ${Math.abs(e)}² = ${F(r*r)} ${e>0?'+':'−'} ${Math.abs(2*r*e)} + ${e*e} = ${F(p)}.`);};
const dec=(x,b)=>{const r=x*b;
  if(x===0.5)return M('× 0,5 = la moitié',`${b} ÷ 2 = ${D(r)}.`);
  if(x===0.25)return M('× 0,25 = le quart',`moitié de ${b} : ${b/2}, puis encore la moitié : ${D(r)}.`);
  if(x===0.2)return M('× 0,2 = × 2 ÷ 10',`${b} × 2 = ${2*b}, puis ÷ 10 = ${D(r)}.`);
  return M('× 0,1 = ÷ 10',`${b} ÷ 10 = ${D(r)}.`);};
const pow=(x,n)=>{const L=[];for(let i=1;i<=n;i++)L.push(F(x**i));return M('De proche en proche',`${x}^${n}, c'est ${n} facteurs ${x}. On multiplie par ${x} à chaque fois : ${L.join(' → ')}.`);};
window.CM={add,sub,mul,div,pct,sq,dec,pow};
})();
