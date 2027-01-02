/* =====================================================================
   ACCUEIL SIMPLIFIÉ (2027-01-02)
   Deux grands boutons seulement : « Ma séance du jour » (#go) et « Fil continu » (#filgo).
   Tout le reste (exercices ratés, séance express, Speed calcul, leçons à manipuler,
   fiches de cours, jeux, test de niveau, plus d'entraînement) est rangé dans le menu
   « ☰ Autres activités » (openMenuAcc()).
   Chargé en dernier : il passe après toutes les autres versions de home().
   ===================================================================== */
(function(){
const N=()=>{try{return ((typeof DF==='function'?DF():M()).diff||[]).length;}catch(e){return 0;}};
const XG=()=>{try{const t=$('xgo')&&$('xgo').querySelector('.xgoal');return t?t.textContent.trim():'';}catch(e){return '';}};
const close=()=>{const w=$('sheetw');if(w)w.classList.remove('open');};
const go=f=>{close();setTimeout(f,60);};

window.openMenuAcc=function(){const n=N(),xg=XG();
  const R=(ic,t,s,k,cls)=>`<button class="macc${cls?' '+cls:''}" data-k="${k}"><span class="acI">${ic}</span><span class="acT"><b>${t}</b><small>${s}</small></span><span class="acA">›</span></button>`;
  sheet(`<div class="sh-h">☰ Autres activités</div>
   ${n?R('🩹',`Mes exercices ratés (${n})`,'Les refaire avec d\'autres nombres','diff','mred'):''}
   ${R('⏱️','Séance express','3 minutes chrono'+(xg?' · '+xg.replace(/^[^\d]*/,'').replace('/','\u00a0sur\u00a0')+'\u00a0aujourd\'hui':''),'xp')}
   ${R('⚡','Speed calcul','60 secondes de calcul mental','spd')}
   ${R('🎛️','Leçons à manipuler','Bouger des curseurs pour comprendre','lec')}
   ${R('📚','Fiches de cours','Tout le programme, niveau par niveau','fic')}
   ${R('🎲','Jeux','Des jeux de logique et de calcul','jeu')}
   ${R('🧭','Test de niveau','Savoir où tu en es','tst')}
   ${R('💪','Plus d\'entraînement','Révisions, gym maths, problèmes, pièges, par thème','trn')}`);
  const A={diff:()=>go(()=>startDiff(false)),xp:()=>go(()=>startExpress()),spd:()=>go(()=>openSpeed()),
    lec:()=>openLecons(),fic:()=>openFiches(),jeu:()=>openGames(),tst:()=>openTest(),trn:()=>{close();showTab('train');}};
  $('sheetw').querySelectorAll('.macc').forEach(b=>b.onclick=()=>{const f=A[b.dataset.k];if(f)f();});
};

const _homeA=home;
home=function(){_homeA();
  const fg=$('filgo');if(fg){fg.classList.add('hbig');fg.innerHTML=`<span class="acI">📱</span><span class="acT"><b>Fil continu</b><small>Des cartes à faire défiler : exercices, énigmes, histoire</small></span><span class="go-a">→</span>`;}
  const pp=$('ppath');if(pp){const n=N();
    pp.innerHTML=`<button class="menuacc" id="menuAcc" onclick="openMenuAcc()"><span>☰</span><b>Autres activités</b>${n?`<i class="mbadge" title="exercices ratés">🩹 ${n}</i>`:''}<small>Express, Speed, leçons, fiches, jeux…</small></button>`;}
};

const css=document.createElement('style');css.textContent=`
#xgo,#spdgo,#go2{display:none!important}
.hero .duo{display:block;margin-top:12px}
.hero .duo .hq.hbig{display:flex;flex-direction:row;align-items:center;gap:12px;width:100%;padding:16px 14px;border-radius:18px;background:rgba(255,255,255,.2);box-shadow:inset 0 0 0 2px rgba(255,255,255,.6);color:#fff;cursor:pointer}
.hero .duo .hq.hbig .acI{font-size:30px}.hero .duo .hq.hbig .acT{flex:1;display:flex;flex-direction:column;line-height:1.2}
.hero .duo .hq.hbig .acT b{font-size:22px;font-weight:900}.hero .duo .hq.hbig .acT small{font-size:13px;font-weight:700;opacity:.92}
.hero .duo .hq.hbig .go-a{font-size:22px;font-weight:900}
.menuacc{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto;column-gap:12px;align-items:center;width:100%;margin-top:14px;padding:14px 16px;border:0;border-radius:18px;background:#fff;color:#3b0764;font:inherit;text-align:left;box-shadow:0 4px 0 #e4e2ee;cursor:pointer}
.menuacc>span{grid-row:1/3;font-size:24px;font-weight:900;color:#7c3aed}.menuacc b{font-size:18px;font-weight:900}
.menuacc small{grid-column:2/4;font-size:13px;color:#6b6785;font-weight:700}
.menuacc .mbadge{font-style:normal;font-size:13px;font-weight:900;background:#fee2e2;color:#b91c1c;border-radius:999px;padding:3px 9px;white-space:nowrap}
.menuacc:active{transform:translateY(2px);box-shadow:0 2px 0 #e4e2ee}
.macc{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 8px;padding:12px 14px;border:0;border-radius:16px;background:#f5f3ff;color:#3b0764;font:inherit;text-align:left;cursor:pointer}
.macc .acI{font-size:26px;width:34px;text-align:center}.macc .acT{flex:1;display:flex;flex-direction:column;line-height:1.2}
.macc .acT b{font-size:17px;font-weight:900}.macc .acT small{font-size:13px;color:#6b6785;font-weight:700}
.macc .acA{font-size:24px;color:#a78bfa;font-weight:900}.macc.mred{background:#fee2e2;color:#991b1b}.macc.mred .acA{color:#ef4444}
.macc:active{transform:scale(.98)}`;document.head.appendChild(css);
})();
