/* =====================================================================
   « JE T'EXPLIQUE AUTREMENT » quand une difficulté revient (2027-01-02, demande de Luis :
   « s'il y en a qui sont récurrentes il faut présenter les choses différemment,
     une explication claire vaut mieux que 10 exercices ratés »)

   Quand tu rates un exercice d'un chapitre où tu t'es déjà trompé (au moins 2 erreurs
   en tout sur ce chapitre), la séance ne t'envoie pas un exercice de plus. Elle insère :
     1. 🧑‍🏫 une explication claire : la partie du cours qui sert à CETTE question (avec son
        dessin), ce qui s'est passé dans ta réponse, et ton erreur habituelle ;
     2. ✍️ le même exercice avec d'autres nombres, le début fait : tu termines ;
     3. 💪 le même exercice seul (d'autres nombres) : c'est lui qui efface la difficulté.
   Au plus une fois par chapitre et par séance, et pas deux jours de suite pour le même chapitre
   (ensuite, si ça bloque encore, l'explication revient).
   Marche dans les séances à exercices (séance du jour, difficultés, rappels) ;
   pas dans la séance express chronométrée, Speed calcul, le test de niveau ni les boss.
   ===================================================================== */
(function(){
const MM=()=>{try{return window._METH&&_METH.M?_METH.M():(typeof DF==='function'?DF():null);}catch(e){return null;}};
const fails=id=>{const p=MM();if(!p||!p.diff)return 0;return p.diff.filter(d=>d.id===id).reduce((a,d)=>a+(d.n||1),0);};
const lastMsg=id=>{try{const L=(S&&S.mis||[]).filter(x=>x.nid===id);return L.length?L[L.length-1].msg:'';}catch(e){return '';}};
window.explNeeded=function(id){
  if(!id||!NOT(id)||!NOT(id).n.seq)return false;
  if(fails(id)<2)return false;
  st.expl=st.expl||{};const t=st.expl[id]||0;if(Date.now()-t<20*3600e3)return false;   // déjà expliqué depuis moins de 20 h
  return true;};

/* après une mauvaise réponse : on insère l'explication, l'exercice guidé, puis l'exercice seul */
const _adapt=adaptAfter;
adaptAfter=function(s,ok){_adapt(s,ok);
  try{if(ok||!S||['speed','test','boss'].includes(S.mode)||S.noFb||S.express)return;   // pas dans la séance express chronométrée : l'explication viendra à la séance suivante
    const it=s.it||{},id=s.nid||it.nid;if(s.expl||s.warm)return;
    S.explD=S.explD||{};if(S.explD[id]||!explNeeded(id))return;
    S.explD[id]=1;st.expl[id]=Date.now();
    const n=NOT(id).n,L=n.seq.length,i=it.seqIdx!=null?Math.min(it.seqIdx,L-1):Math.floor(L/2);
    /* d'autres nombres que l'exercice raté, et encore d'autres pour l'exercice seul */
    const pq=t=>String(t||'').replace(/<[^>]+>/g,''),seen=new Set([pq(it.q)]),draw=()=>{let x;for(let k=0;k<12;k++){x=seqItem(id,i);if(!seen.has(pq(x.q)))break;}seen.add(pq(x.q));return x;};
    const g=draw(),st0=g.steps||[];
    if(st0.length>=2){const stx=x=>`<b>${x[0]}</b> : ${x[1]}`;g.q=g.q+`<div class="given"><div class="gv-h">✍️ Le début est fait, termine :</div>${st0.slice(0,-1).map(x=>`<div>${stx(x)}</div>`).join('')}</div>`;}
    g.penalty=1;g.guided=true;   // exercice aidé : il ne compte pas comme une réussite seule
    const solo={kind:'item',nid:id,label:'💪 À toi, seul · '+n.title,it:draw(),expl:true};if(s.dkey)solo.dkey=s.dkey;
    S.queue.splice(1,0,{kind:'expl',nid:id,i,msg:lastMsg(id),n:fails(id)},{kind:'item',nid:id,label:'✍️ Avec de l\'aide · '+n.title,it:g,warm:true,expl:true},solo);
    S.lvlMsg='🧑‍🏫 Cette erreur revient : je t\'explique autrement.';
    if(S.nq!=null)S.nq+=2;
  }catch(e){}};

/* l'écran d'explication */
const _step=step;
step=function(){const s=S&&S.queue&&S.queue[0];if(!s||s.kind!=='expl')return _step();
  bar();$F().className='fb';const B=$B();B.scrollTop=0;
  const n=NOT(s.nid).n,tips=(typeof topMis==='function'?topMis(s.nid):[]).filter(t=>t.msg&&t.msg!==s.msg).slice(0,1);
  const cours=(window.focusRule&&focusRule(s.nid,s.i))||`<div class="cr-t"><span>${n.title}</span></div><div>${n.rule||''}</div>`;
  B.innerHTML=clsB(s)+kicker('🧑‍🏫 Je t\'explique autrement')+
    `<div class="xpl-h">Cette difficulté revient (${s.n} erreurs sur « ${n.title} »). Plutôt qu'un exercice de plus, on reprend l'idée.</div>
     ${s.msg?`<div class="xpl-b xpl-w"><div class="xpl-t">🔎 Ce qui s'est passé</div>${s.msg}</div>`:''}
     <div class="xpl-b xpl-c"><div class="xpl-t">📖 L'idée à comprendre</div><div class="xpl-cr">${cours}</div></div>
     ${tips.length?`<div class="xpl-b xpl-w"><div class="xpl-t">⚠️ Ton erreur habituelle</div>${tips[0].msg}</div>`:''}
     <div class="xpl-n">Ensuite : le même exercice avec d'autres nombres, le début fait, puis seul.</div>`;
  math(B);cta('Essayer avec de l\'aide →',()=>next());};

const css=document.createElement('style');css.textContent=`
.xpl-h{font-size:17px;font-weight:800;line-height:1.4;color:#1e1b4b;margin:4px 0 12px}
.xpl-b{border-radius:16px;padding:12px 14px;margin:0 0 12px;font-size:16px;line-height:1.5}
.xpl-t{font-weight:900;font-size:14px;letter-spacing:.3px;margin-bottom:4px}
.xpl-w{background:#fff7ed;border:2px solid #fdba74;color:#7c2d12}
.xpl-c{background:#f5f3ff;border:2px solid #c4b5fd;color:#1e1b4b}.xpl-c .xpl-t{color:#5b21b6}
.xpl-cr .cr-t{font-weight:900;font-size:17px;margin-bottom:6px}.xpl-cr svg{max-width:100%;height:auto}
.xpl-n{font-size:14px;color:#6b6785;font-weight:700;margin:4px 0 140px}`;document.head.appendChild(css);
})();
