/* =====================================================================
   TEST DE POSITIONNEMENT — 20 questions à taper, de la 6e à la Terminale,
   sans aide ni correction pendant le test ; à la fin : niveau estimé,
   chapitres fragiles (ajoutés aux difficultés) et correction pas à pas.
   Refaisable : les questions déjà posées sont évitées.
   ===================================================================== */
(function(){
const PLAN=[['6e',2],['5e',3],['4e',3],['3e',3],['Seconde',3],['Première',3],['Terminale',3]];
const lvOf=t=>/^6e/.test(t)?'6e':/^5e/.test(t)?'5e':/^4e/.test(t)?'4e':/^3e/.test(t)?'3e':/Seconde/.test(t)?'Seconde':/Première/.test(t)?'Première':/Terminale/.test(t)?'Terminale':null;
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);

function build(){const p=PP(),used=p.testUsed||{},out=[];
  PLAN.forEach(([lv,k])=>{const ids=sh(PARC.filter(s=>lvOf(s.t)===lv).flatMap(s=>s.units.flatMap(realN)).filter(id=>NOT(id)&&NOT(id).n.seq));
    for(const id of ids){if(out.filter(x=>x.lv===lv).length>=k)break;const L=NOT(id).n.seq.length,idx=sh([...Array(L).keys()].filter(i=>i>=Math.floor(L/3)&&!used[id+'#'+i]));
      for(const i of idx){let it;try{it=seqItem(id,i);}catch(e){continue;}if(it&&it.type==='input'){out.push({lv,id,i,it});break;}}}});
  return out;}

window.startTest=()=>{const q=build();if(q.length<10){toast&&toast('Pas assez de questions disponibles');return;}const sw=document.getElementById('sheetw');if(sw)sw.classList.remove('open');
  openSession({mode:'test',noFb:true,title:'Test de positionnement',icon:'🧭',color:'#0f766e',
    queue:q.map((x,n)=>({kind:'item',nid:x.id,label:`Question ${n+1} / ${q.length}`,it:x.it,_t:x})),
    onEnd:()=>{const res=(S.res||[]).map(r=>Object.assign({},r.s._t,{ok:r.ok,v:r.v}));document.body.classList.remove('noaid');showResult(res);}});};

function showResult(res){const p=PP();p.testUsed=p.testUsed||{};res.forEach(r=>p.testUsed[r.id+'#'+r.i]=1);
  const by={};PLAN.forEach(([lv])=>by[lv]={n:0,ok:0});res.forEach(r=>{by[r.lv].n++;if(r.ok)by[r.lv].ok++;});
  // niveau estimé : dernier niveau atteint en continu, en tolérant une erreur par niveau
  let est='avant la 6e';for(const [lv] of PLAN){const b=by[lv];if(!b.n)continue;if(b.ok>=b.n-1&&b.ok>=1)est=lv;else break;}
  const total=res.filter(r=>r.ok).length;
  // chapitres fragiles -> difficultés
  const frag=res.filter(r=>!r.ok);p.diff=p.diff||[];frag.forEach(r=>{if(!p.diff.some(d=>d.k===r.id+'#'+r.i))p.diff.push({k:r.id+'#'+r.i,id:r.id,i:r.i,q:NOT(r.id).n.title,n:1,t:Date.now()});});
  p.testLast={d:new Date().toISOString().slice(0,10),est,total,n:res.length};save&&save();
  const bar=PLAN.map(([lv])=>{const b=by[lv];const c=!b.n?'#e5e7eb':b.ok===b.n?'#22c55e':b.ok>=b.n-1?'#facc15':'#ef4444';return `<div style="flex:1;text-align:center"><div style="height:14px;border-radius:7px;background:${c}"></div><div style="font-size:11px;font-weight:700;color:#475569;margin-top:3px">${lv.replace('Seconde','2de').replace('Première','1re').replace('Terminale','Tle')}</div><div style="font-size:11px;color:#64748b">${b.ok}/${b.n}</div></div>`;}).join('');
  const corr=res.map((r,n)=>{const st=(r.it.steps||[]).map(x=>`<div style="margin:3px 0"><b>${x[0]}</b>${x[1]?' : '+String(x[1]).replace(/<svg[\s\S]*?<\/svg>/g,''):''}</div>`).join('');const good=String(r.it.a[0]);
    return `<details style="border:1.5px solid ${r.ok?'#bbf7d0':'#fecaca'};border-radius:14px;padding:8px 12px;margin:0 0 8px;background:${r.ok?'#f0fdf4':'#fef2f2'}"><summary style="cursor:pointer;font-weight:700;list-style:none">${r.ok?'✅':'❌'} ${n+1}. ${r.lv} · ${NOT(r.id).n.title}</summary><div style="margin-top:6px;line-height:1.5"><div>${String(r.it.q).replace(/<svg[\s\S]*?<\/svg>/g,'')}</div><div style="margin:6px 0">Ta réponse : <b>${r.v||'—'}</b> · Bonne réponse : <b>${/^\$/.test(good)?good:'$'+good+'$'}</b></div>${st}</div></details>`;}).join('');
  sheet(`<div class="rcard"><div class="rc-t">🧭 Résultat du test</div>
    <div style="text-align:center;margin:8px 0 12px"><div style="font-size:13px;color:#64748b;font-weight:700;letter-spacing:.06em">NIVEAU ESTIMÉ</div><div style="font-size:34px;font-weight:900;color:#0f766e">${est}</div><div style="color:#334155">${total} bonnes réponses sur ${res.length}</div></div>
    <div style="display:flex;gap:6px;margin:6px 0 12px">${bar}</div>
    <div style="font-size:.9em;color:#475569;margin-bottom:10px">🟩 tout juste · 🟨 une erreur · 🟥 plusieurs erreurs. Le niveau estimé est le dernier niveau réussi sans interruption depuis la 6e (une erreur tolérée par niveau).</div>
    ${frag.length?`<div style="background:#fef2f2;border-radius:12px;padding:10px 12px;margin-bottom:12px"><b>🩹 ${frag.length} chapitre${frag.length>1?'s':''} fragile${frag.length>1?'s':''}</b>, ajouté${frag.length>1?'s':''} à ton entraînement « Difficultés » :<br>${[...new Set(frag.map(r=>NOT(r.id).n.title+' ('+r.lv+')'))].join(' · ')}</div>`:'<div style="background:#f0fdf4;border-radius:12px;padding:10px 12px;margin-bottom:12px">🎉 Aucun chapitre fragile détecté.</div>'}
    <div style="font-weight:800;margin:6px 0">📝 Correction pas à pas (touche une question)</div>${corr}
    <button onclick="startTest()" style="width:100%;border:0;border-radius:14px;padding:12px;margin-top:6px;background:#0f766e;color:#fff;font:inherit;font-weight:800">Refaire un test (autres questions)</button></div>`);
  if(window.renderHome)renderHome();}
window.openTest=()=>{const p=PP(),L=p.testLast;sheet(`<div class="rcard"><div class="rc-t">🧭 Test de positionnement</div><div style="line-height:1.55">
  <p><b>20 questions</b> à taper, de la 6e à la Terminale, de plus en plus difficiles. Tout se fait de tête.</p>
  <p><b>Aucune aide pendant le test</b> : pas de cours, pas d'indice, pas de correction. Tout est corrigé pas à pas à la fin.</p>
  <p>Tu obtiens ton <b>niveau estimé</b>, et les chapitres où tu t'es trompé rejoignent ton entraînement « Difficultés ». Tu peux le refaire : les questions changent.</p>
  ${L?`<p style="color:#0f766e">Dernier test (${L.d.split('-').reverse().join('/')}) : <b>${L.est}</b>, ${L.total}/${L.n}.</p>`:''}</div>
  <button onclick="startTest()" style="width:100%;border:0;border-radius:14px;padding:13px;background:#0f766e;color:#fff;font:inherit;font-weight:800;font-size:1.05em">Commencer le test →</button></div>`);};
})();
