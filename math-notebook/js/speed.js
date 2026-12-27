/* ⚡ SPEED CALCUL — décompte 3-2-1, 60 secondes, difficulté qui monte, validation automatique, record. */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const sv=()=>{try{save&&save();}catch(e){}};
/* niveau selon le score en cours */
function gen(lv){let q,a,tip;const t=R(0,lv<1?2:lv<2?4:lv<3?6:8);
  if(t===0){const x=R(lv<1?2:11,lv<1?20:89),y=R(2,lv<1?20:89);q=`${x} + ${y}`;a=x+y;tip=`${x} + ${y} : dizaines puis unités.`;}
  else if(t===1){const y=R(2,lv<1?9:49),x=y+R(1,lv<1?15:60);q=`${x} − ${y}`;a=x-y;tip=`${x} − ${y} : retire d'abord les dizaines, puis les unités.`;}
  else if(t===2){const x=R(2,9),y=R(2,9);q=`${x} × ${y}`;a=x*y;tip=`Table de ${Math.max(x,y)}.`;}
  else if(t===3){const y=R(2,9),k=R(2,9);q=`${y*k} ÷ ${y}`;a=k;tip=`${y} × ${k} = ${y*k}.`;}
  else if(t===4){const x=R(12,25),y=R(2,9),d=Math.floor(x/10)*10;q=`${x} × ${y}`;a=x*y;tip=`${d} × ${y} + ${x-d} × ${y} = ${d*y} + ${(x-d)*y}.`;}
  else if(t===5){const x=R(11,19);q=`${x} × 11`;a=x*11;tip=`×11 = ×10 + le nombre : ${x*10} + ${x}.`;}
  else if(t===6){const x=R(11,20);q=`${x}²`;a=x*x;tip=`${x}² = ${x} × ${x}.`;}
  else if(t===7){const p=pk([10,20,25,50,75]),b=pk([40,60,80,120,200,240,360]);q=`${p} % de ${b}`;a=p*b/100;tip=p===25?`le quart de ${b}`:p===50?`la moitié de ${b}`:p===75?`les trois quarts de ${b}`:`10 % de ${b} = ${b/10}`;}
  else{const x=R(101,499),y=R(101,399);q=`${x} + ${y}`;a=x+y;tip=`Centaines, puis dizaines, puis unités.`;}
  return {q,a,tip};}
let Z=null;
const CSS=`#spd{position:fixed;inset:0;z-index:9500;background:linear-gradient(160deg,#0f172a,#312e81 60%,#7c2d12);color:#fff;display:flex;flex-direction:column;align-items:center;padding:max(16px,env(safe-area-inset-top)) 18px 18px;box-sizing:border-box;font-family:inherit;user-select:none;-webkit-user-select:none}
#spd .sx{position:absolute;left:14px;top:max(14px,env(safe-area-inset-top));border:0;background:rgba(255,255,255,.15);color:#fff;width:42px;height:42px;border-radius:50%;font:inherit;font-size:20px}
#spd .big{font-size:120px;font-weight:900;margin:auto;animation:sp .9s ease-out}
@keyframes sp{0%{transform:scale(2.2);opacity:0}30%{opacity:1}100%{transform:scale(.9);opacity:.9}}
#spd .top{width:100%;display:flex;justify-content:space-between;align-items:center;margin:50px 0 8px;font-weight:900;font-size:20px}
#spd .bar{width:100%;height:10px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden}#spd .bar i{display:block;height:100%;background:linear-gradient(90deg,#facc15,#f97316);transition:width .2s linear}
#spd .hot{color:#f87171;animation:pu .5s infinite alternate}@keyframes pu{to{transform:scale(1.15)}}
#spd .q{font-size:56px;font-weight:900;margin:auto 0 6px;text-align:center;letter-spacing:1px}
#spd .ans{font-size:44px;font-weight:900;min-height:56px;color:#fde68a;margin-bottom:auto}
#spd .ok{animation:fl .35s}#spd .ko{animation:sh .35s}@keyframes fl{0%{color:#4ade80;transform:scale(1.15)}}@keyframes sh{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
#spd .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:340px}
#spd .kp button{border:0;border-radius:16px;padding:16px 0;font:inherit;font-size:28px;font-weight:900;background:rgba(255,255,255,.14);color:#fff}
#spd .kp button:active{background:rgba(255,255,255,.35)}
#spd .go{border:0;border-radius:18px;padding:18px 26px;font:inherit;font-size:22px;font-weight:900;background:linear-gradient(90deg,#facc15,#f97316);color:#1e1b4b;width:100%;max-width:340px;margin-top:12px}
#spd .sec{border:0;border-radius:16px;padding:14px;font:inherit;font-size:17px;font-weight:800;background:rgba(255,255,255,.15);color:#fff;width:100%;max-width:340px;margin-top:10px}
#spd .card{background:rgba(255,255,255,.1);border-radius:18px;padding:14px 16px;width:100%;max-width:360px;margin-top:12px;font-size:16px;line-height:1.45}
#spd .cmb{font-size:16px;font-weight:900;color:#fde68a;min-height:22px}`;
function el(){let d=document.getElementById('spd');if(!d){if(!document.getElementById('spdcss')){const s=document.createElement('style');s.id='spdcss';s.textContent=CSS;document.head.appendChild(s);}d=document.createElement('div');d.id='spd';document.body.appendChild(d);}return d;}
function stop(){if(Z){clearInterval(Z.t);clearTimeout(Z.c);}}
window.closeSpeed=function(){stop();const d=document.getElementById('spd');if(d)d.remove();try{typeof home==='function'&&home();}catch(e){}};
window.openSpeed=function(){stop();const p=PP(),d=el(),best=p.spdBest||0;
  d.innerHTML=`<button class="sx" onclick="closeSpeed()">✕</button><div style="margin:auto 0 0;text-align:center"><div style="font-size:64px">⚡</div><div style="font-size:34px;font-weight:900">Speed calcul</div>
   <div style="opacity:.85;margin-top:8px;font-size:17px;line-height:1.5">60 secondes pour enchaîner un maximum de calculs de tête.<br>Pas besoin de valider : la réponse est vérifiée dès que tu as tapé le bon nombre de chiffres.<br>Plus tu réussis, plus ça monte en difficulté.</div>
   <div class="card" style="text-align:center;margin-left:auto;margin-right:auto">🏆 Ton record : <b>${best}</b>${p.spdN?` · ${p.spdN} partie${p.spdN>1?'s':''}`:''}</div></div>
   <button class="go" style="margin-bottom:auto" onclick="spdCount()">▶ C'est parti</button>`;};
window.spdCount=function(){const d=el();let n=3;const show=()=>{d.innerHTML=`<button class="sx" onclick="closeSpeed()">✕</button><div class="big">${n||'GO'}</div>`;};show();
  Z={c:null,t:null};const step=()=>{n--;if(n>=0){show();Z.c=setTimeout(step,800);}else start();};Z.c=setTimeout(step,800);};
function lvl(){return Z.s<5?0:Z.s<12?1:Z.s<20?2:3;}
function next(){const pq=Z.e&&Z.e.q;let k=0;do{Z.e=gen(lvl());}while(Z.e.q===pq&&k++<20);Z.v='';Z.t0=Date.now();}
function start(){Z={...Z,s:0,n:0,combo:0,best:0,miss:[],end:Date.now()+60000,times:[]};next();draw();Z.t=setInterval(()=>{if(Date.now()>=Z.end){stop();end();}else tick();},200);}
function tick(){const left=Math.max(0,(Z.end-Date.now())/1000),b=document.querySelector('#spd .bar i'),s=document.querySelector('#spd .sec-left');if(b)b.style.width=(left/60*100)+'%';if(s){s.textContent=Math.ceil(left)+' s';s.className='sec-left'+(left<10?' hot':'');}}
function draw(fx){const d=el(),left=Math.max(0,(Z.end-Date.now())/1000),lvN=['Échauffement','Niveau 2','Niveau 3','Expert'][lvl()];
  d.innerHTML=`<button class="sx" onclick="closeSpeed()">✕</button><div class="top"><span>✅ ${Z.s}</span><span style="font-size:14px;opacity:.8">${lvN}</span><span class="sec-left${left<10?' hot':''}">${Math.ceil(left)} s</span></div>
   <div class="bar"><i style="width:${left/60*100}%"></i></div><div class="cmb">${Z.combo>=3?'🔥 Série de '+Z.combo:(Z.last?`<span style="color:#fca5a5">${Z.last}</span>`:'')}</div>
   <div class="q ${fx||''}">${Z.e.q}</div><div class="ans">${Z.v||'&nbsp;'}</div>
   <div class="kp">${['7','8','9','4','5','6','1','2','3','⌫','0','↻'].map(k=>`<button onclick="spdKey('${k}')">${k}</button>`).join('')}</div>`;}
window.spdKey=function(k){if(!Z||!Z.e||Date.now()>=Z.end)return;const A=String(Z.e.a);
  if(k==='⌫'){Z.v=Z.v.slice(0,-1);draw();return;}
  if(k==='↻'){try{window.eloCat&&eloCat('calc',false,0.08);}catch(e){}Z.miss.push(Z.e);Z.n++;Z.combo=0;Z.last=`↻ ${Z.e.q} = ${Z.e.a}`;next();draw('ko');return;}  // passer
  Z.v+=k;if(Z.v.length<A.length){draw();return;}
  Z.n++;try{window.eloCat&&eloCat('calc',Z.v===A,0.08);}catch(e){}if(Z.v===A){Z.last='';Z.s++;Z.combo++;Z.best=Math.max(Z.best,Z.combo);Z.times.push(Date.now()-Z.t0);next();draw('ok');}
  else{Z.combo=0;Z.miss.push({...Z.e,v:Z.v});Z.last=`✗ ${Z.e.q} = ${Z.e.a}`;next();draw('ko');}};
function end(){const p=PP(),rec=Z.s>(p.spdBest||0);p.spdBest=Math.max(p.spdBest||0,Z.s);p.spdN=(p.spdN||0)+1;(p.spdH=p.spdH||[]).push({d:Date.now(),s:Z.s});if(p.spdH.length>60)p.spdH.shift();sv();
  const avg=Z.times.length?(Z.times.reduce((a,b)=>a+b,0)/Z.times.length/1000).toFixed(1).replace('.',','):'–',acc=Z.n?Math.round(Z.s/Z.n*100):0;
  const last=p.spdH.slice(-8,-1).map(x=>x.s),prev=last.length?Math.round(last.reduce((a,b)=>a+b,0)/last.length):null;
  const d=el();d.style.overflowY='auto';
  d.innerHTML=`<button class="sx" onclick="closeSpeed()">✕</button><div style="margin-top:56px;text-align:center"><div style="font-size:${rec?64:48}px">${rec?'🏆':'⏱'}</div><div style="font-size:28px;font-weight:900">${rec?'Nouveau record !':'Temps écoulé'}</div>
   <div style="font-size:72px;font-weight:900;color:#fde68a;line-height:1.1">${Z.s}</div><div style="opacity:.85">bonne${Z.s>1?'s':''} réponse${Z.s>1?'s':''} en 60 secondes</div></div>
   <div class="card">🎯 Précision : <b>${acc} %</b> · ⚡ ${avg} s par calcul · 🔥 meilleure série : <b>${Z.best}</b><br>🏆 Record : <b>${p.spdBest}</b>${prev!=null?` · ta moyenne récente : ${prev}`:''}</div>
   ${Z.miss.length?`<div class="card"><b>À revoir</b>${Z.miss.slice(0,6).map(m=>`<div style="margin-top:6px">${m.q} = <b style="color:#4ade80">${m.a}</b>${m.v?` <span style="opacity:.7">(tu as tapé ${m.v})</span>`:''}<br><span style="opacity:.8;font-size:14px">💡 ${m.tip}</span></div>`).join('')}</div>`:''}
   <button class="go" onclick="spdCount()">↻ Rejouer</button><button class="sec" onclick="closeSpeed()">Terminer</button><div style="height:20px"></div>`;}
})();
