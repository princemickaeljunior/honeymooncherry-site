/* =====================================================================
   HISTORIQUE DES TIPS — tableau de bord de la créatrice.
   Lit profiles/{creatorId}/tipLog (écrit uniquement par la caisse serveur) :
   membre, date, heure, nombre de tokens et lieu (live / chat / show privé).
   Tous les tokens sont TOUJOURS affichés et comptés ici (ce que la créatrice
   gagne), même si le membre a choisi de cacher son montant en public.
   ===================================================================== */
const HM_TH_WHERE = {
  live: { fr: 'Live', en: 'Live', color: '#E0338A' },
  chat: { fr: 'Chat', en: 'Chat', color: '#2E8BC0' },
  private: { fr: 'Show privé', en: 'Private show', color: '#7B3FF2' },
  wheel: { fr: '🎡 Roue', en: '🎡 Wheel', color: '#C9974B' },
  dice: { fr: '🎲 Dé', en: '🎲 Dice', color: '#B24FDE' }
};
function hmThEnsureStyle(){
  if(document.getElementById('hm-th-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-th-style';
  st.textContent = `
    #hm-th-overlay{position:fixed;inset:0;z-index:12000;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;}
    #hm-th-box{width:100%;max-width:560px;max-height:88vh;background:var(--bg-elev,#1b1720);color:var(--text,#fff);border-radius:20px 20px 0 0;display:flex;flex-direction:column;box-sizing:border-box;}
    @media(min-width:700px){#hm-th-overlay{align-items:center;}#hm-th-box{border-radius:20px;}}
    .hm-th-head{display:flex;align-items:center;gap:10px;padding:16px 18px 10px;}
    .hm-th-title{flex:1;font-weight:800;font-size:16px;}
    .hm-th-close{background:none;border:none;color:inherit;font-size:20px;cursor:pointer;}
    .hm-th-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 18px 10px;}
    .hm-th-stat{background:var(--bg-elev-2,#241f2b);border:1px solid var(--border,#3a3340);border-radius:14px;padding:10px;text-align:center;}
    .hm-th-stat b{display:block;font-size:18px;color:var(--honey,#E6B35A);}
    .hm-th-stat span{font-size:10.5px;color:var(--text-muted,#aaa);text-transform:uppercase;letter-spacing:.04em;}
    .hm-th-chips{display:flex;gap:8px;padding:0 18px 10px;flex-wrap:wrap;}
    .hm-th-chip{background:none;border:1px solid var(--border,#3a3340);color:var(--text-muted,#aaa);border-radius:999px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;}
    .hm-th-chip.active{background:var(--honey,#E6B35A);border-color:var(--honey,#E6B35A);color:#1a1206;}
    .hm-th-list{flex:1;overflow-y:auto;padding:0 18px 18px;}
    .hm-th-day{font-size:11px;font-weight:700;color:var(--text-muted,#aaa);text-transform:uppercase;letter-spacing:.05em;margin:12px 0 6px;}
    .hm-th-row{display:flex;align-items:center;gap:10px;background:var(--bg-elev-2,#241f2b);border:1px solid var(--border,#3a3340);border-radius:14px;padding:10px 12px;margin-bottom:8px;}
    .hm-th-av{width:34px;height:34px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:800;background:rgba(230,179,90,.15);color:var(--honey,#E6B35A);}
    .hm-th-mid{flex:1;min-width:0;}
    .hm-th-name{font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .hm-th-meta{font-size:11.5px;color:var(--text-muted,#aaa);display:flex;gap:8px;align-items:center;margin-top:2px;}
    .hm-th-tag{font-size:10px;font-weight:800;border-radius:6px;padding:1px 6px;color:#fff;}
    .hm-th-amt{font-weight:800;font-size:15px;color:var(--honey,#E6B35A);white-space:nowrap;}
    .hm-th-amt.hidden{font-size:11px;font-weight:600;color:var(--text-muted,#aaa);}
    .hm-th-empty{text-align:center;color:var(--text-muted,#aaa);font-size:13px;padding:30px 10px;}
  `;
  document.head.appendChild(st);
}
async function hmOpenTipHistory(creatorId){
  if(!creatorId) return;
  hmThEnsureStyle();
  document.getElementById('hm-th-overlay')?.remove();
  const ov = document.createElement('div');
  ov.id = 'hm-th-overlay';
  ov.innerHTML = `
    <div id="hm-th-box">
      <div class="hm-th-head">
        <span class="hm-th-title">🪙 ${tr('Historique des tips', 'Tip history')}</span>
        <button type="button" class="hm-th-close" aria-label="close">✕</button>
      </div>
      <div class="hm-th-stats" id="hm-th-stats"></div>
      <div class="hm-th-chips" id="hm-th-chips"></div>
      <div class="hm-th-list" id="hm-th-list"><p class="hm-th-empty">${tr('Chargement…', 'Loading…')}</p></div>
    </div>`;
  document.body.appendChild(ov);
  ov.querySelector('.hm-th-close').onclick = () => ov.remove();
  ov.addEventListener('click', (e) => { if(e.target === ov) ov.remove(); });

  let rows = [];
  try{
    const snap = await db.collection('profiles').doc(creatorId).collection('tipLog')
      .orderBy('createdAt', 'desc').limit(300).get();
    rows = snap.docs.map(d => d.data() || {});
  }catch(e){
    console.error('tip history load error', e);
    document.getElementById('hm-th-list').innerHTML = `<p class="hm-th-empty">${tr('Impossible de charger l’historique.', 'Could not load the history.')}</p>`;
    return;
  }
  const lang = (typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr' : 'en';
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
  const toDate = (ts) => ts && typeof ts.toDate === 'function' ? ts.toDate() : (ts ? new Date(ts) : null);
  let filter = 'all';

  const render = () => {
    const list = rows.filter(r => filter === 'all' || (r.where || 'live') === filter || (filter === 'games' && (r.where === 'wheel' || r.where === 'dice')));
    // Total = TOUS les tokens reçus (le choix "cacher le montant" ne concerne que l'affichage public).
    const total = list.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const people = new Set(list.map(r => r.memberUid || r.name)).size;
    document.getElementById('hm-th-stats').innerHTML = `
      <div class="hm-th-stat"><b>${total}</b><span>${tr('Tokens', 'Tokens')}</span></div>
      <div class="hm-th-stat"><b>${list.length}</b><span>${tr('Tips', 'Tips')}</span></div>
      <div class="hm-th-stat"><b>${people}</b><span>${tr('Membres', 'Members')}</span></div>`;
    const listEl = document.getElementById('hm-th-list');
    if(!list.length){ listEl.innerHTML = `<p class="hm-th-empty">${tr('Aucun tip pour le moment.', 'No tips yet.')}</p>`; return; }
    let html = '', lastDay = '';
    list.forEach(r => {
      const d = toDate(r.createdAt);
      const day = d ? d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—';
      if(day !== lastDay){ html += `<div class="hm-th-day">${escText(day)}</div>`; lastDay = day; }
      const time = d ? d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }) : '';
      const w = HM_TH_WHERE[r.where] || HM_TH_WHERE.live;
      const name = r.name || tr('Membre', 'Member');
      html += `
        <div class="hm-th-row">
          <span class="hm-th-av">${escText((name.trim()[0] || '?').toUpperCase())}</span>
          <span class="hm-th-mid">
            <span class="hm-th-name">${escText(name)}</span>
            <span class="hm-th-meta">🕒 ${escText(time)} <span class="hm-th-tag" style="background:${w.color};">${w[lang]}</span>${r.action ? ` <b>${escText(typeof hmGameAction === 'function' ? hmGameAction(r.action).e + ' ' + hmGameAction(r.action).label : r.action)}</b>` : ''}${r.hideAmount ? `<span title="${escAttr(tr('Montant caché en public par le membre', 'Amount hidden in public by the member'))}">🙈</span>` : ''}</span>
          </span>
          <span class="hm-th-amt">${Number(r.amount) || 0} 🪙</span>
        </div>`;
    });
    listEl.innerHTML = html;
  };
  const chips = [['all', tr('Tous', 'All')], ['live', HM_TH_WHERE.live[lang]], ['chat', HM_TH_WHERE.chat[lang]], ['private', HM_TH_WHERE.private[lang]], ['games', tr('🎮 Jeux', '🎮 Games')]];
  const chipsEl = document.getElementById('hm-th-chips');
  chipsEl.innerHTML = chips.map(([k, l]) => `<button type="button" class="hm-th-chip ${k === filter ? 'active' : ''}" data-k="${k}">${escText(l)}</button>`).join('');
  chipsEl.querySelectorAll('.hm-th-chip').forEach(b => {
    b.onclick = () => {
      filter = b.dataset.k;
      chipsEl.querySelectorAll('.hm-th-chip').forEach(x => x.classList.toggle('active', x === b));
      render();
    };
  });
  render();
}
