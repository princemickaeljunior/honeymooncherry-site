/* =========================================================
   HONEYMOONCHERRY — premium-messages.v1.js   (10/11/2026)
   2e tableau de bord de l'administrateur : « Messages Premium ».
   - Reçoit UNIQUEMENT les messages envoyés depuis la page vitrine
     honeymooncherry.com/premium (collection Firebase premiumMessages).
   - Bouton placé juste à côté de « Tableau de bord directeur »,
     avec une pastille rouge = nombre de messages non lus.
   - Visible et utilisable uniquement par l'administrateur connecté.
   Fichier à part : ne modifie rien d'autre dans le site.
   Chargé APRÈS app.v89.js.
   ========================================================= */
(function(){
  const COL = 'premiumMessages';
  const BTN_ID = 'hm-pm-btn';
  const PROFILE = {
    client:    ['Client', 'Client'],
    creatrice: ['Créatrice / modèle', 'Creator / model'],
    agence:    ['Agence', 'Agency'],
    autre:     ['Autre', 'Other']
  };
  const L = (fr, en) => (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en;
  const adminOn = () => { try { return typeof isAdmin === 'function' && isAdmin(); } catch (e) { return false; } };
  const getDb = () => { try { return (typeof db !== 'undefined' && db) ? db : null; } catch (e) { return null; } };
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- styles ---------- */
  const st = document.createElement('style');
  st.textContent = `
    .hm-pm-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;margin-left:6px;border-radius:999px;background:#e0566b;color:#fff;font:700 11px/1 system-ui,sans-serif;}
    .hm-pm-badge[hidden]{display:none;}
    #hm-pm-panel{position:fixed;inset:0;z-index:10050;background:rgba(7,3,14,.88);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:16px;}
    #hm-pm-panel .pm-box{width:100%;max-width:760px;margin:20px auto;background:var(--bg-elev,#1c1620);border:1px solid rgba(214,169,78,.45);border-radius:18px;padding:20px;color:var(--text,#eee);}
    #hm-pm-panel .pm-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;}
    #hm-pm-panel h3{margin:0;font-size:19px;color:#D6A94E;}
    #hm-pm-panel .pm-sub{margin:0 0 14px;font-size:13px;color:var(--text-muted,#cfc6d6);}
    #hm-pm-panel .pm-filters{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;}
    #hm-pm-panel .pm-f{border:1px solid rgba(214,169,78,.45);background:none;color:var(--text,#eee);border-radius:999px;padding:6px 12px;font-size:12.5px;cursor:pointer;}
    #hm-pm-panel .pm-f.on{background:#D6A94E;color:#1a1206;font-weight:700;}
    #hm-pm-panel .pm-x{border:none;background:none;color:var(--text,#eee);font-size:22px;cursor:pointer;line-height:1;padding:4px 8px;}
    #hm-pm-panel .pm-item{border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:14px;margin-bottom:10px;background:rgba(255,255,255,.03);}
    #hm-pm-panel .pm-item.unread{border-color:#e0566b;box-shadow:0 0 0 1px rgba(224,86,107,.35) inset;}
    #hm-pm-panel .pm-meta{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12.5px;color:var(--text-muted,#cfc6d6);margin-bottom:8px;}
    #hm-pm-panel .pm-meta b{color:var(--text,#eee);font-size:14px;}
    #hm-pm-panel .pm-tag{border:1px solid rgba(214,169,78,.45);border-radius:999px;padding:1px 8px;color:#D6A94E;}
    #hm-pm-panel .pm-new{background:#e0566b;color:#fff;border-radius:999px;padding:1px 8px;font-weight:700;}
    #hm-pm-panel .pm-msg{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.55;margin:0 0 10px;}
    #hm-pm-panel .pm-acts{display:flex;flex-wrap:wrap;gap:6px;}
    #hm-pm-panel .pm-acts button,#hm-pm-panel .pm-acts a{border:1px solid rgba(214,169,78,.45);background:none;color:var(--text,#eee);border-radius:999px;padding:7px 12px;font-size:12.5px;cursor:pointer;text-decoration:none;}
    #hm-pm-panel .pm-acts .pm-reply{background:#D6A94E;color:#1a1206;font-weight:700;border-color:#D6A94E;}
    #hm-pm-panel .pm-acts .pm-del.confirm{background:#e0566b;color:#fff;border-color:#e0566b;}
    #hm-pm-panel .pm-empty{text-align:center;color:var(--text-muted,#cfc6d6);padding:24px 0;font-size:14px;}
  `;
  document.head.appendChild(st);

  /* ---------- pastille : nombre de messages non lus (temps réel) ---------- */
  let unread = 0, unsubCount = null;
  function startCount(){
    const d = getDb();
    if (unsubCount || !d) return;
    unsubCount = d.collection(COL).where('read', '==', false).onSnapshot(
      snap => { unread = snap.size; paintBadges(); },
      () => { stopCount(); }   // pas d'accès (règle Firebase pas encore ajoutée, ou déconnecté)
    );
  }
  function stopCount(){ if (unsubCount) { try { unsubCount(); } catch (e) {} } unsubCount = null; unread = 0; paintBadges(); }
  function paintBadges(){
    const txt = unread > 99 ? '99+' : String(unread);
    document.querySelectorAll('.hm-pm-badge').forEach(b => {
      if (b.textContent !== txt) b.textContent = txt;   // n'écrire que si ça change (évite une boucle avec l'observateur)
      if (b.hidden !== (unread === 0)) b.hidden = unread === 0;
    });
  }

  /* ---------- bouton à côté de « Tableau de bord directeur » ---------- */
  function makeBtn(id){
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pill-link'; b.id = id;
    b.style.cssText = 'border-color:#D6A94E;color:#f3e9d2;margin-bottom:16px;margin-right:8px;';
    b.innerHTML = `<span class="hm-pm-label"></span><span class="hm-pm-badge" hidden></span>`;
    b.onclick = () => { if (typeof requireAdmin === 'function') requireAdmin(openPanel); else if (adminOn()) openPanel(); };
    return b;
  }
  function placeButtons(){
    const on = adminOn();
    // 1) Page / barre admin : à côté de #admin-tickets-btn
    const a = document.getElementById('admin-tickets-btn');
    if (a) {
      let b = document.getElementById(BTN_ID);
      if (!b) { b = makeBtn(BTN_ID); a.insertAdjacentElement('afterend', b); }
      b.style.display = (on && a.style.display !== 'none') ? 'inline-flex' : 'none';
    }
    // 2) Fenêtre d'édition (admin) : à côté de #ed-tickets-btn
    const e = document.getElementById('ed-tickets-btn');
    if (e && !document.getElementById(BTN_ID + '-ed')) {
      const b2 = makeBtn(BTN_ID + '-ed');
      b2.style.marginBottom = '0'; b2.style.marginRight = '0';
      e.insertAdjacentElement('afterend', b2);
    }
    const lbl = L('Messages Premium', 'Premium messages');
    document.querySelectorAll('.hm-pm-label').forEach(s => { if (s.textContent !== lbl) s.textContent = lbl; });
    if (on) startCount(); else if (unsubCount) stopCount();
    paintBadges();
  }

  /* ---------- tableau de bord des messages ---------- */
  let unsubList = null, filter = 'all', items = [];
  function fmtDate(ts){
    try {
      const d = ts && ts.toDate ? ts.toDate() : null;
      if (!d) return '…';
      return d.toLocaleString(L('fr-FR', 'en-GB'), { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return ''; }
  }
  function render(){
    const box = document.getElementById('hm-pm-list');
    if (!box) return;
    const list = items.filter(it => filter === 'all' || (filter === 'unread' ? !it.read : it.profile === filter));
    if (!list.length) { box.innerHTML = `<p class="pm-empty">${L('Aucun message pour le moment.', 'No messages yet.')}</p>`; return; }
    box.innerHTML = list.map(it => {
      const prof = PROFILE[it.profile] || PROFILE.autre;
      const subj = encodeURIComponent('HoneymoonCherry — ' + L('Réponse à votre message', 'Reply to your message'));
      return `<div class="pm-item ${it.read ? '' : 'unread'}" data-id="${esc(it.id)}">
        <div class="pm-meta">
          ${it.read ? '' : `<span class="pm-new">${L('Nouveau', 'New')}</span>`}
          <b>${esc(it.name)}</b>
          <span class="pm-tag">${esc(L(prof[0], prof[1]))}</span>
          <span>${esc(it.email)}</span>
          <span>${esc(fmtDate(it.createdAt))}</span>
          <span>${esc(String(it.lang || '').toUpperCase())}</span>
        </div>
        <p class="pm-msg">${esc(it.message)}</p>
        <div class="pm-acts">
          <a class="pm-reply" href="mailto:${esc(it.email)}?subject=${subj}">${L('Répondre', 'Reply')}</a>
          <button type="button" data-act="read">${it.read ? L('Marquer non lu', 'Mark unread') : L('Marquer comme lu', 'Mark as read')}</button>
          <button type="button" class="pm-del" data-act="del">${L('Supprimer', 'Delete')}</button>
        </div>
      </div>`;
    }).join('');
  }
  function closePanel(){
    if (unsubList) { try { unsubList(); } catch (e) {} unsubList = null; }
    document.getElementById('hm-pm-panel')?.remove();
  }
  function openPanel(){
    const d = getDb();
    if (!adminOn() || !d) return;
    closePanel();
    const p = document.createElement('div');
    p.id = 'hm-pm-panel';
    const F = [['all', L('Tous', 'All')], ['unread', L('Non lus', 'Unread')], ['client', L('Clients', 'Clients')],
               ['creatrice', L('Créatrices', 'Creators')], ['agence', L('Agences', 'Agencies')], ['autre', L('Autres', 'Other')]];
    p.innerHTML = `<div class="pm-box" role="dialog" aria-modal="true" aria-labelledby="hm-pm-title">
      <div class="pm-head"><h3 id="hm-pm-title">${L('Messages Premium', 'Premium messages')}</h3>
        <button type="button" class="pm-x" aria-label="${L('Fermer', 'Close')}">×</button></div>
      <p class="pm-sub">${L('Messages reçus depuis la page vitrine honeymooncherry.com/premium. « Répondre » ouvre ta messagerie.', 'Messages received from the showcase page honeymooncherry.com/premium. “Reply” opens your email app.')}</p>
      <div class="pm-filters">${F.map(f => `<button type="button" class="pm-f ${f[0] === filter ? 'on' : ''}" data-f="${f[0]}">${f[1]}</button>`).join('')}</div>
      <div id="hm-pm-list"><p class="pm-empty">${L('Chargement…', 'Loading…')}</p></div>
    </div>`;
    document.body.appendChild(p);
    p.querySelector('.pm-x').onclick = closePanel;
    p.addEventListener('click', ev => { if (ev.target === p) closePanel(); });
    p.querySelectorAll('.pm-f').forEach(b => b.onclick = () => {
      filter = b.dataset.f;
      p.querySelectorAll('.pm-f').forEach(x => x.classList.toggle('on', x === b));
      render();
    });
    // Actions sur un message (lu / non lu, suppression en 2 temps, sans fenêtre bloquante)
    p.querySelector('#hm-pm-list').addEventListener('click', ev => {
      const btn = ev.target.closest('button[data-act]');
      if (!btn) return;
      const card = btn.closest('.pm-item');
      const id = card && card.dataset.id;
      const it = items.find(x => x.id === id);
      if (!it) return;
      if (btn.dataset.act === 'read') {
        d.collection(COL).doc(id).update({ read: !it.read }).catch(() => {});
      } else if (btn.dataset.act === 'del') {
        if (!btn.classList.contains('confirm')) {
          btn.classList.add('confirm');
          btn.textContent = L('Confirmer la suppression', 'Confirm delete');
          setTimeout(() => { if (btn.isConnected) { btn.classList.remove('confirm'); btn.textContent = L('Supprimer', 'Delete'); } }, 4000);
          return;
        }
        d.collection(COL).doc(id).delete().catch(() => {});
      }
    });
    unsubList = d.collection(COL).orderBy('createdAt', 'desc').limit(300).onSnapshot(snap => {
      items = snap.docs.map(doc => Object.assign({ id: doc.id }, doc.data()));
      render();
    }, () => {
      const box = document.getElementById('hm-pm-list');
      if (box) box.innerHTML = `<p class="pm-empty">${L('Accès refusé : ajoute la règle Firebase « premiumMessages », puis reconnecte-toi en administrateur.', 'Access denied: add the “premiumMessages” Firebase rule, then sign in again as administrator.')}</p>`;
    });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('hm-pm-panel')) closePanel(); });

  // Le bouton d'origine est créé / caché par le site : on se cale dessus régulièrement
  setInterval(() => { placeButtons(); if (!adminOn() && document.getElementById('hm-pm-panel')) closePanel(); }, 1500);
  if (window.MutationObserver) {
    let sched = false;
    new MutationObserver(() => {
      if (sched) return;
      sched = true;
      requestAnimationFrame(() => { sched = false; placeButtons(); });
    }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeButtons); else placeButtons();
})();
