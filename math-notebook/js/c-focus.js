/* =====================================================================
   COURS CIBLÉ — le bouton « Cours » d'un exercice montre seulement la partie
   de la fiche qui sert à cette question ; la fiche complète reste à un clic.
   Toutes les fiches sont aussi rangées par niveau (bouton « Fiches de cours »).
   MAP : pour chaque chapitre, un chiffre par exercice (dans l'ordre de n.seq)
   = numéro de la partie de COURS[id].s à montrer. Si on ajoute un exercice ou
   qu'on change l'ordre des parties, mettre la ligne à jour.
   ===================================================================== */
(function(){
const MAP={"s2n1": "12323311",
 "s2n2": "11233332",
 "s2n3": "12132123",
 "s2n4": "33331133",
 "s2c1": "11321321",
 "s2c2": "11122313",
 "s2f1": "12121341",
 "s2f2": "13333113",
 "s2g1": "12223141",
 "s2g2": "11213213",
 "s2g3": "22321213",
 "s2s1": "11111123",
 "s2p1": "22133221",
 "p1a": "23323421",
 "p1b": "33324133",
 "p1c": "11114431",
 "p1d": "11122341",
 "p1e": "23324423",
 "p1f": "12131221",
 "p1g": "13122312",
 "p1h": "22133123",
 "p1i": "12244443",
 "p1j": "11422212",
 "p1m": "1123335416",
 "p1k": "12311413",
 "p1l": "21222422",
 "t11": "2211223441",
 "t1": "22335242",
 "t2": "3422435124354555",
 "t3": "2321243222143422",
 "t4": "23222233",
 "t5": "11213234",
 "t12": "2314431132",
 "t6": "12222321",
 "t7": "11223334",
 "t13": "2231233242",
 "t8": "12312343",
 "t9": "32122322",
 "t14": "1122134423",
 "t10": "12144312",
 "u1": "13332142",
 "u2": "11122213",
 "u3": "23112244",
 "u4": "12312234",
 "u5": "32231234",
 "u6": "22344133",
 "u7": "12323412",
 "u8": "23322241",
 "u9": "23333322",
 "u10": "1133224342",
 "u11": "1222224323",
 "u12": "2211114423",
 "u13": "1123222314"};
const css=document.createElement('style');css.textContent=`
.fo-ex{background:#f0fdf4;border:2px solid #bbf7d0;border-radius:14px;padding:10px 12px;margin:14px 0 4px;text-align:left}.fo-ext{font-weight:800;color:#15803d;font-size:14px}.fo-st{margin:6px 0;font-size:15px;line-height:1.45;color:#1e293b}.fo-ex .fo-q{background:#fff}.fo-q{background:#f5f3ff;border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:15px;line-height:1.45;color:#3b0764}
.fo-row{display:flex;gap:8px}.fo-row .fo-btn{flex:1 1 0;font-size:15px;padding:10px 8px}.fo-btn{display:block;width:100%;border:2px solid #ddd6fe;background:#fff;color:#5b21b6;border-radius:14px;padding:12px;margin-top:10px;font:inherit;font-weight:800;cursor:pointer;min-height:48px}
.fo-lv{border:1.5px solid #e5e7eb;border-radius:16px;margin:0 0 10px;background:#fff;overflow:hidden}
.fo-lv summary{padding:14px;font-weight:800;font-size:17px;color:#1e1b4b;cursor:pointer}
.fo-lv summary small{font-weight:600;color:#64748b;margin-left:6px}
.fo-n{display:block;width:100%;text-align:left;border:0;border-top:1px solid #eee;background:#fff;color:#1e1b4b;padding:12px 14px;font:inherit;font-weight:700;cursor:pointer;min-height:46px}`;document.head.appendChild(css);

/* la partie du cours utile à l'exercice i du chapitre id (null si la fiche est déjà courte ou l'exercice inconnu) */
function part(id,i){const cx=window.CEX&&CEX[id]&&i!=null&&CEX[id][i];if(cx)return typeof cx==='function'?cx():cx;   /* cours écrit pour CET exercice (js/c-coursex.js) */
  const c=window.COURS&&COURS[id],m=MAP[id];if(!c||!m||i==null)return null;return c.s[+m[i]-1]||null;}
function partHTML(x){return `${x.x?`<div class="cr-x">${x.x}</div>`:''}${x.fig?`<div class="cr-fig">${x.fig}</div>${x.cap?`<div class="cr-cap">${x.cap}</div>`:''}`:''}${x.box?`<div class="cr-box">${String(x.box).split(/<br>|\s·\s/).map(t=>t.trim()).filter(Boolean).map(t=>`<div style="padding:3px 0;border-bottom:1px dashed #d1fae5">${t}</div>`).join('')}</div>`:''}${x.ex?`<div class="cr-ex">${x.ex}</div>`:''}`;}

/* ne garder que les lignes du cours qui servent vraiment à la question (ex. « 2eˣ » → la dérivée de eˣ et la règle (ku)' = ku') */
const NRM=t=>String(t).replace(/<[^>]+>/g,' ').replace(/\$/g,'').replace(/\\dfrac\{?1\}?\{?x\}?|\\frac\{?1\}?\{?x\}?/g,'1/x').replace(/\\sqrt\s*\{?x\}?/g,'√x').replace(/e\^\{?x\}?/g,'eˣ').replace(/\\ln/g,'ln').replace(/\\sin/g,'sin').replace(/\\cos/g,'cos').replace(/x\^\{?2\}?/g,'x²').replace(/x\^\{?3\}?/g,'x³').replace(/x\^\{?([4-9])\}?/g,'xⁿ').replace(/\\,|\\;/g,' ');
const TOK=['eˣ','ln','√x','1/x','x²','x³','xⁿ','sin','cos'];
function trimLim(c,x,q){q=String(q).replace(/\{,\}/g,',').replace(/\\times/g,'×');const m=String(q).replace(/\s/g,'').match(/(?:^|[^\d,])\(?(-|−)?(\d+(?:[.,]\d+)?)\)?\^\{?n\}?/);if(!m)return trimTok(c,x,q);const qv=(m[1]?-1:1)*parseFloat(m[2].replace(',','.'));
  const pieces=[];c.s.forEach(sc=>String(sc.box||'').split(/<br>|\s·\s/).forEach(pc=>{const t=pc.trim();if(t)pieces.push(t);}));
  const want=qv<=-1?/q ≤ −1/:qv>1?/q > 1/:qv===1?null:/−1 < q < 1/;const keep=want?pieces.filter(p=>p.includes('qⁿ')&&want.test(p)):[];if(!keep.length)return null;
  const exl=String(x.ex||'').split('<br>').filter(l=>{const b=parseFloat((l.match(/^(\d+(?:,\d+)?)ⁿ/)||[])[1]?.replace(',','.'));return !isNaN(b)&&((qv>1&&b>1)||(Math.abs(qv)<1&&b<1));});
  return {t:x.t,box:keep.join('<br>')+(qv<=-1?'<br>(−1)ⁿ vaut −1, 1, −1, 1… : la suite saute sans fin entre deux valeurs.':''),ex:exl.join('<br>')};}
function trimTok(c,x,q){const t=[];if(/\\dfrac\{?\d+\}?\{?n\}?|\/n\b/.test(q))t.push('1/n');if(/n\^\{?2\}?/.test(q))t.push('n²');if(/\\sqrt\{?n/.test(q))t.push('√n');if(!t.length)return null;
  const pieces=[];c.s.forEach(sc=>String(sc.box||'').split(/<br>|\s·\s/).forEach(pc=>{const v=pc.trim();if(v)pieces.push(v);}));
  const lines=[];c.s.forEach(sc=>String(sc.box||'').split('<br>').forEach(v=>lines.push(v.trim())));const fi=/n\^\{?2\}?\s*-/.test(q),fq=/\\dfrac\{\d*n/.test(q);let keep=pieces.filter(p=>t.some(k=>p.startsWith(k+' →')));if(fi||fq)keep=keep.concat(lines.filter(p=>/indéterminées/.test(p)));
  if(!keep.length)return null;const exl=String(x.ex||'').split('<br>').filter(l=>fq?/\/\(/.test(l):fi?/n² −|∞ − ∞/.test(l):t.some(k=>l.includes(k.replace('1/n','/n'))));return {t:x.t,box:[...new Set(keep)].join('<br>'),ex:exl.join('<br>')};}
function trim(id,x,q){const c=window.COURS&&COURS[id];if(!c)return x;const Q=NRM(q);if(/tend|limite|vers quoi/i.test(Q)){const r=trimLim(c,x,q);if(r)return r;}if(!/dérivée|f'|f''/.test(Q))return x;
  const tk=TOK.filter(t=>Q.includes(t)),body=Q.replace(/^.*?(de|:)\s*/,''),coef=/(^|[^\d,.^])\d+\s*(eˣ|x|√x|ln|sin|cos)/.test(body),prod=/x\s*eˣ|x\s*ln|x\s*sin|x\s*cos/.test(Q),quot=/\\dfrac\{[^}]*x/.test(q),cst=/=\s*-?\d+\s*\.?\s*$/.test(Q.trim()),lin=/\d+x(?![²³ⁿ])/.test(Q)&&!/x[²³ⁿ]?\s*$/.test('');
  const pieces=[];c.s.forEach(sc=>String(sc.box||'').split(/<br>|\s·\s/).forEach(pc=>{const t=pc.trim();if(t)pieces.push(t);}));
  const esc=t=>t.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
  const cmp=/(sin|cos|e|ln)\s*\(?\s*\d+x/.test(Q.replace(/eˣ/g,'e^x'))||/e\^\{?\d+x/.test(q);
  const want=pc=>{const n=NRM(pc).trim();if(/ en [+−-]?∞| en 0/.test(n))return false;if(cmp&&/\(ax ?\+ ?b\)\)'|\(e\^\(ax/.test(n)&&tk.some(t=>n.includes(t)))return true;return tk.some(t=>new RegExp('^\\(?'+esc(t)+'( |\\)|→)').test(n)&&/→|'/.test(n))||(coef&&/^\(ku\)'/.test(n))||(prod&&/^\(uv\)'/.test(n))||(quot&&/^\(u\/v\)'/.test(n))||(cst&&/^k → 0/.test(n))||(lin&&/^x → 1/.test(n));};
  const keep=[...new Set(pieces.filter(want))].slice(0,4);if(!keep.length)return x;
  const exl=String(x.ex||'').split('<br>').filter(l=>(prod||!/x e/.test(l))&&tk.some(t=>NRM(l).includes(t)));
  return {t:x.t,box:keep.join('<br>'),ex:exl.join('<br>')};}
window.focusMini=(id,i)=>{const x0=part(id,i);if(!x0)return '';const x=x0;const bx=String(x.box||'').split(/<br>|\s·\s/).map(t=>t.trim()).filter(Boolean);
  return `<b>${x.t}</b>`+(x.x?`<br>${x.x}`:'')+   /* l'explication en mots d'abord, toujours (Luis : « c'est du charabia » quand il n'y avait que la formule) */
    (bx.length?'<br>'+bx.map(t=>'• '+t).join('<br>'):'')+(x.ex?`<br><i>Exemple :</i> ${x.ex}`:'');};
window.focusRule=(id,i)=>{const x=part(id,i);return x?`<div class="cr-t"><span>${x.t}</span></div>${partHTML(x)}`:'';};

const card=(o,top,title,body)=>`<div class="rcard" style="--k:${o.c.c[1]}"><div class="rc-top">${top} · ${o.c.label}</div><div class="rc-t">${title}</div>${body}</div>`;
const full=o=>`${o.n.ruleFig?`<div class="lfig">${o.n.ruleFig}</div>`:''}<div class="rc-b">${o.n.rule}</div>`;
const top0=()=>{const e=$('sheet');if(e)e.scrollTop=0;};

/* bouton « Cours » d'un exercice : la règle utile + un exemple résolu du même type, avec d'autres nombres */
const strip=t=>String(t||'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<table[\s\S]*?<\/table>/g,'');
function twin(s){if(s.seqIdx==null||typeof seqItem!=='function')return null;const q0=strip(s.q).replace(/\s+/g,' ').trim();
  for(let k=0;k<12;k++){let it;try{it=seqItem(s.nid,s.seqIdx);}catch(e){return null;}
    if(!it||!it.steps||!it.steps.length)return null;const q1=strip(it.q).replace(/\s+/g,' ').trim();
    const a0=String((s.a&&s.a[0])||''),a1=String(it.a&&it.a[0]||'');if(q1!==q0&&a1!==a0)return it;}
  return null;}
function twinHTML(it){const st=it.steps.map((x,i)=>Array.isArray(x)?`<div class="fo-st"><b>${i+1}. ${x[0]}</b><br>${x[1]}</div>`:`<div class="fo-st"><b>${i+1}.</b> ${x}</div>`).join('');
  return `<div class="fo-ex"><div class="fo-ext">🧪 La même question, avec d'autres nombres, résolue pas à pas</div><div class="fo-q" style="margin:6px 0">${it.q}</div>${st}<div class="fo-st" style="color:#15803d"><b>Réponse :</b> ${it.a[0]}</div></div>`;}
function keyHTML(s){const st=(s.steps||[]).slice(0,-1);if(!st.length)return '';return `<div class="fo-ex" style="background:#fffbeb;border-color:#fde68a"><div class="fo-ext" style="color:#b45309">🔑 Ce qu'il faut savoir pour répondre</div>${st.map(x=>Array.isArray(x)?`<div class="fo-st"><b>${x[0]}</b><br>${x[1]}</div>`:`<div class="fo-st">${x}</div>`).join('')}</div>`;}
/* bouton « Cours » : un cours EXPRESS (la partie utile, courte) ; l'exemple résolu et la fiche complète restent à un clic */
const resOf=id=>{const c=window.COURS&&COURS[id];return c&&c.res?`<div class="cr-x">🎯 ${c.res}</div>`:'';};
window.coursFor=function(s){const o=NOT(s.nid),x0=part(s.nid,s.seqIdx),x=x0&&!(window.CEX&&CEX[s.nid]&&CEX[s.nid][s.seqIdx])?trim(s.nid,x0,s.q||''):x0;let tw=null;
  const body=x?`<div class="rc-b">${partHTML(x)}</div>`:(resOf(s.nid)||full(o));
  const express=()=>{sheet(card(o,'📖 Cours express',x?x.t:o.n.title,body)+
      `<div class="fo-row"><button class="fo-btn" id="foEx">🧪 Un exemple résolu</button><button class="fo-btn" id="foAll">📄 Fiche complète</button></div>`);
    top0();
    $('foEx').onclick=()=>{tw=tw||twin(s);const h=tw?twinHTML(tw):keyHTML(s);if(!h){$('foEx').remove();return;}
      sheet(card(o,'🧪 Exemple résolu',o.n.title,h)+'<button class="fo-btn" id="foBack">← Revenir au cours express</button>');top0();$('foBack').onclick=express;};
    $('foAll').onclick=()=>{sheet(card(o,'📄 Fiche complète',o.n.title,full(o))+'<button class="fo-btn" id="foBack">← Revenir au cours express</button>');top0();$('foBack').onclick=express;};};
  express();};

/* toutes les fiches, par niveau : aucune n'est verrouillée */
window.openFiches=function(open){const p=PP(),lv=PARC.map((s,i)=>({i,s,ids:s.units.flatMap(u=>u.n).filter(id=>!soon(id)&&NOT(id)&&NOT(id).n.seq)})).filter(x=>x.ids.length);
  if(open==null){const c=lv.find(x=>x.ids.some(id=>!(p.acq||{})[id]))||lv[lv.length-1];open=c.i;}
  sheet(`<div class="sh-h">📚 Fiches de cours</div>${lv.map(x=>`<details class="fo-lv" ${x.i===open?'open':''}><summary>${x.s.ic} ${x.s.t}<small>${x.ids.length} fiches</small></summary>${x.ids.map(id=>`<button class="fo-n" data-id="${id}" data-l="${x.i}">${NOT(id).n.title}</button>`).join('')}</details>`).join('')}`);
  document.querySelectorAll('#sheet .fo-n').forEach(b=>b.onclick=()=>{const o=NOT(b.dataset.id);
    sheet(card(o,'📚 Fiche',o.n.title,full(o))+'<button class="fo-btn" id="foList">← Toutes les fiches</button>');top0();$('foList').onclick=()=>openFiches(+b.dataset.l);});};
const _album=openAlbum;openAlbum=function(k){return k?_album(k):openFiches();};
})();
