/* =====================================================================
   BROUILLON : une page quadrillée pour poser les calculs avec le doigt.
   openBrouillon(html) : la question est rappelée en haut ; le dessin est
   gardé pour cette question tant que l'appli est ouverte (on peut fermer,
   relire les réponses, rouvrir). Outils : stylo (2 couleurs), gomme,
   annuler, tout effacer.
   ===================================================================== */
(function(){
const PAGES={};let cur=null;
const CSS=`#brz{position:fixed;inset:0;z-index:9600;background:#fff;display:flex;flex-direction:column;touch-action:none}
#brz .brh{flex:0 0 auto;padding:calc(env(safe-area-inset-top) + 8px) 12px 6px;background:#f8fafc;border-bottom:1px solid #e2e8f0;box-shadow:0 2px 6px rgba(15,23,42,.06)}
#brz .brt{display:flex;gap:6px;align-items:center}
#brz .brt button{border:1.5px solid #e2e8f0;background:#fff;color:#334155;border-radius:999px;height:38px;min-width:38px;padding:0 11px;font:inherit;font-size:15px;font-weight:800;cursor:pointer}
#brz .brt button.on{background:#ede9fe;border-color:#7c3aed;color:#5b21b6}
#brz .brt .sp{flex:1}
#brz .brq{margin-top:6px;max-height:26vh;overflow:auto;font-size:15px;font-weight:700;color:#1e1b4b;line-height:1.4}
#brz .brq svg{max-height:120px;width:auto;max-width:100%;display:block;margin:4px auto 0}
#brz .brq .katex{font-size:1.05em}
#brz .brc{flex:1 1 auto;position:relative;background-color:#fff;background-image:linear-gradient(#dbeafe 1px,transparent 1px),linear-gradient(90deg,#dbeafe 1px,transparent 1px);background-size:24px 24px}
#brz canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#brz .brn{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 8px);text-align:center;color:#94a3b8;font-size:13px;pointer-events:none}`;
function ui(){let z=document.getElementById('brz');if(z)return z;
  if(!document.getElementById('brcss')){const s=document.createElement('style');s.id='brcss';s.textContent=CSS;document.head.appendChild(s);}
  z=document.createElement('div');z.id='brz';
  z.innerHTML=`<div class="brh"><div class="brt"><button data-a="close" aria-label="Fermer le brouillon">✕</button><button data-a="pen" class="on" aria-label="Stylo bleu">✏️</button><button data-a="red" aria-label="Stylo rouge">🔴</button><button data-a="erase" aria-label="Gomme">🧽</button><span class="sp"></span><button data-a="undo" aria-label="Annuler">↶</button><button data-a="clear">Tout effacer</button></div><div class="brq"></div></div><div class="brc"><canvas></canvas><div class="brn">Écris avec le doigt ✍️</div></div>`;
  document.body.appendChild(z);
  const cv=z.querySelector('canvas'),cx=cv.getContext('2d');let mode='pen',st=null;
  const fit=()=>{const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cx.setTransform(d,0,0,d,0,0);redraw();};
  function seg(s){if(!s.p.length)return;cx.save();cx.lineCap='round';cx.lineJoin='round';
    if(s.m==='erase'){cx.globalCompositeOperation='destination-out';cx.lineWidth=26;}else{cx.strokeStyle=s.m==='red'?'#dc2626':'#1e3a8a';cx.lineWidth=3;}
    cx.beginPath();cx.moveTo(s.p[0][0],s.p[0][1]);if(s.p.length===1)cx.lineTo(s.p[0][0]+.1,s.p[0][1]+.1);
    for(let i=1;i<s.p.length-1;i++){const [x0,y0]=s.p[i],[x1,y1]=s.p[i+1];cx.quadraticCurveTo(x0,y0,(x0+x1)/2,(y0+y1)/2);}
    if(s.p.length>1){const L=s.p[s.p.length-1];cx.lineTo(L[0],L[1]);}cx.stroke();cx.restore();}
  function redraw(){const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);(PAGES[cur]||[]).forEach(seg);
    z.querySelector('.brn').style.display=(PAGES[cur]||[]).length?'none':'';}
  z._redraw=redraw;z._fit=fit;
  const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);st={m:mode,p:[pos(e)]};(PAGES[cur]=PAGES[cur]||[]).push(st);redraw();});
  cv.addEventListener('pointermove',e=>{if(!st)return;e.preventDefault();const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];ev.forEach(x=>st.p.push(pos(x)));redraw();});
  const up=()=>{st=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  z.querySelectorAll('.brt button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==='close'){z.style.display='none';return;}
    if(a==='undo'){(PAGES[cur]||[]).pop();redraw();return;}
    if(a==='clear'){PAGES[cur]=[];redraw();return;}
    mode=a;z.querySelectorAll('[data-a="pen"],[data-a="red"],[data-a="erase"]').forEach(x=>x.classList.toggle('on',x===b));});
  window.addEventListener('resize',()=>{if(z.style.display!=='none')fit();});
  return z;}
/* html : l'énoncé à rappeler ; key : identifiant de la question (même question = même page) */
window.openBrouillon=function(html,key){const z=ui();cur=key||String(html||'').replace(/<[^>]+>/g,'').slice(0,200);
  const q=z.querySelector('.brq');q.innerHTML=html||'';q.querySelectorAll('button,.hrow,.hints').forEach(x=>x.remove());
  z.style.display='flex';if(window.math)try{math(q);}catch(e){}requestAnimationFrame(()=>z._fit());};
})();
