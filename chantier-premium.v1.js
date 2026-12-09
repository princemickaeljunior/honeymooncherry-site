/* ============================================================
   CHANTIER NON NUDE — HoneymoonCherry
   1. Partie par partie : on bloque le contenu payant et le nude
      une partie à la fois.
   2. Bloquer, pas supprimer : blocage temporaire, le temps de
      construire une bonne communauté.
   3. Débloquer plus tard : quand le site aura du trafic, on
      débloque. Code prévu pour se débloquer facilement.
   4. Ne rien casser : travail propre et professionnel.
   RÈGLE D'OR : changer uniquement ce qui est demandé, sans
   toucher à aucun autre élément.
   ============================================================

   chantier-premium.v1.js — 10/12/2026 (maquettes v4 validées)
   Chargé APRÈS app.v89.js (et les autres modules). Aucun code
   d'origine n'est modifié ni supprimé : ce fichier pose un bandeau
   « Crafted for our first members » (casque de chantier doré) sur
   les fonctionnalités en préparation, et empêche de les ouvrir.

   POUR DÉBLOQUER : passer le « bloque » de la partie à false
   ci-dessous, puis mettre ce fichier sur GitHub. C'est tout.
   PLUS TARD : le menu « Interrupteurs » du tableau de bord directeur
   écrira ces réglages dans Firestore (config/interrupteurs) ; ce
   fichier les lit déjà s'ils existent.
   ============================================================ */
(function () {
  'use strict';
  if (window.hmChantier) return;

  /* ---------- LES INTERRUPTEURS (true = bloqué, false = ouvert) ---------- */
  var SW = {
    live:          { bloque: true, nom: 'Live (Watch the live, Start my live)' },
    tips:          { bloque: true, nom: 'Tip history + montants (€, tokens, Segpay)' },
    tipMenu:       { bloque: true, nom: 'Tip Menu' },
    jeux:          { bloque: true, nom: 'Games' },
    showPrive:     { bloque: true, nom: 'Private show' },
    galeriePayante:{ bloque: true, nom: 'Paid gallery (Content)' },
    revenus:       { bloque: true, nom: 'Revenue & Sales' },
    coach:         { bloque: true, nom: 'Coach HoneymoonCherry (créatrice + membre)' },
    paiementsMembre:{ bloque: true, nom: 'Payment history + tokens du membre' },
    regles:        { bloque: true, nom: 'Rules + Legal framework (Legal update in progress)' },
    abonnement:    { bloque: true, nom: 'Subscription offer → honeymooncherry.com/premium' },
    ageInscription:{ bloque: true, nom: "Vérification d'âge à la création de compte (retirée)" }
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }

  var PREMIUM_URL = 'https://honeymooncherry.com/premium';
  var HELMET = 'casque-chantier-or.png?v=1';
  var LOCK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="11" width="15" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';

  /* ---------- Quoi bloquer, et où ---------- */
  // Boutons/onglets : bandeau + clic bloqué. blur = titre flouté (vu par membres/visiteurs).
  var ITEMS = [
    { id: 'room-watch-live-btn',     k: 'live',      kind: 'btn',  blur: true },
    { id: 'my-start-live-btn',       k: 'live',      kind: 'btn' },
    { id: 'my-tip-history-btn',      k: 'tips',      kind: 'btn' },
    { id: 'my-tab-btn-tipmenu',      k: 'tipMenu',   kind: 'row' },
    { id: 'my-tab-btn-games',        k: 'jeux',      kind: 'row' },
    { id: 'my-tab-btn-privateshow',  k: 'showPrive', kind: 'row' },
    { id: 'my-tab-btn-ca',           k: 'revenus',   kind: 'row' },
    { id: 'my-tab-btn-coach',        k: 'coach',     kind: 'row' },
    { id: 'member-tab-tools',        k: 'coach',     kind: 'row' },
    { id: 'my-tab-btn-rules',        k: 'regles',    kind: 'row', legal: true },
    { id: 'my-tab-btn-legal',        k: 'regles',    kind: 'row', legal: true },
    { id: 'member-tab-legal',        k: 'regles',    kind: 'row', legal: true }
  ];

  /* ---------- Styles ---------- */
  function css() {
    if (document.getElementById('hmcn-css')) return;
    var s = document.createElement('style');
    s.id = 'hmcn-css';
    s.textContent = [
      '.hmcn-badge{display:inline-flex !important;align-items:center;gap:8px;max-width:100%;box-sizing:border-box;padding:5px 12px 5px 8px;border-radius:14px;background:rgba(7,3,14,.82);border:1px solid rgba(214,169,78,.45);box-shadow:0 0 14px rgba(196,65,90,.2);text-align:left;line-height:1.2;pointer-events:none;flex-shrink:1;min-width:0}',
      '.hmcn-badge img{flex:0 0 auto;width:26px !important;height:auto !important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5)) !important;-webkit-filter:drop-shadow(0 1px 3px rgba(0,0,0,.5)) !important}',
      '.hmcn-badge .hmcn-tx{display:flex;flex-direction:column;min-width:0}',
      '.hmcn-badge b{font:600 11.5px/1.25 Inter,system-ui,sans-serif !important;letter-spacing:.02em;color:#ecd39a !important;white-space:normal;text-transform:none !important}',
      '.hmcn-badge i{font:italic 500 10px/1.2 Fraunces,Georgia,serif !important;color:#b9a27a !important}',
      '.hmcn-badge.hmcn-legal{gap:6px;padding:4px 11px;color:#e9e1d4 !important;border-color:rgba(233,225,212,.35)}',
      '.hmcn-badge.hmcn-legal b{font:600 10.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.06em;text-transform:uppercase !important;color:#e9e1d4 !important}',
      /* boutons (live, tip history) : texte au-dessus, bandeau dessous, dans le bouton */
      '.hmcn-btn{display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:6px !important;height:auto !important;overflow:hidden}',
      '.btn-primary .hmcn-badge{background:rgba(26,18,8,.86)}',
      '.hmcn-blur{filter:blur(5px);-webkit-filter:blur(5px);opacity:.7;user-select:none}',
      /* lignes du menu : bandeau sous le titre, ligne légèrement grisée */
      'html body .hmcn-row, html body .hm-smenu .my-tab-btn.hmcn-row, html body .hm-smenu .member-tab.hmcn-row{flex-wrap:wrap !important;align-content:flex-start !important;row-gap:2px !important;padding-bottom:10px !important}',
      'html body .hmcn-row .hmcn-break{flex:0 0 100%;height:0;order:9}',
      'html body .hmcn-row > .hmcn-badge{order:10;margin-left:48px;max-width:calc(100% - 48px)}',
      'html body .hmcn-off{color:#9a93a2 !important}',
      'html body .hmcn-off .my-tab-icon, html body .hmcn-off .hm-tab-ico{opacity:.45}',
      'html body .hmcn-off::after{opacity:.35 !important}',
      /* zones floutées (montants, galerie payante, historique des paiements) */
      '.hmcn-amount{filter:blur(6px);-webkit-filter:blur(6px);user-select:none;pointer-events:none}',
      '.hmcn-zone{position:relative}',
      '.hmcn-zone > :not(.hmcn-ov):not(h2){filter:blur(7px);-webkit-filter:blur(7px);opacity:.6;pointer-events:none;user-select:none}',
      '.hmcn-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:8px;z-index:2}',
      '.hmcn-center{display:flex;justify-content:center;margin:10px auto 0}',
      '.hmcn-hide{display:none !important}',
      /* tokens du membre retirés du haut */
      '#topbar-token-pill{display:none !important}',
      /* fenêtre au clic */
      '#hmcn-pop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(7,3,14,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .25s ease}',
      '#hmcn-pop.on{opacity:1}',
      '#hmcn-pop .hmcn-card{position:relative;max-width:340px;width:100%;text-align:center;padding:30px 24px 26px;border-radius:22px;background:linear-gradient(160deg,#140a1c,#07030e);border:1px solid rgba(214,169,78,.35);box-shadow:0 18px 60px rgba(139,26,47,.35);transform:translateY(8px);transition:transform .25s ease}',
      '#hmcn-pop.on .hmcn-card{transform:none}',
      '#hmcn-pop .hmcn-card img{width:74px;height:auto;margin:0 auto 14px;display:block}',
      '#hmcn-pop .hmcn-card .hmcn-lk{width:48px;height:48px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(233,225,212,.35);color:#e9e1d4}',
      '#hmcn-pop .hmcn-t{font:600 21px/1.25 Fraunces,Georgia,serif;color:#D6A94E;margin:0}',
      '#hmcn-pop .hmcn-s{font:italic 500 13px/1.3 Fraunces,Georgia,serif;color:#b9a27a;margin-top:6px}',
      '#hmcn-pop .hmcn-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border:0;background:none;color:rgba(255,255,255,.55);font-size:22px;line-height:1;cursor:pointer}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function badge(legal) {
    var b = document.createElement('span');
    b.className = 'hmcn-badge' + (legal ? ' hmcn-legal' : '');
    b.setAttribute('data-hm-noblur', '');
    b.innerHTML = legal
      ? LOCK + '<span class="hmcn-tx"><b>Legal update in progress</b></span>'
      : '<img src="' + HELMET + '" alt=""><span class="hmcn-tx"><b>Crafted for our first members</b><i>HoneymoonCherry team</i></span>';
    return b;
  }

  function pop(legal) {
    css();
    var old = document.getElementById('hmcn-pop'); if (old) old.remove();
    var w = document.createElement('div');
    w.id = 'hmcn-pop'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('data-hm-noblur', '');
    w.innerHTML = '<div class="hmcn-card"><button type="button" class="hmcn-x" aria-label="Close">&times;</button>' +
      (legal ? '<div class="hmcn-lk">' + LOCK.replace('width="13" height="13"', 'width="20" height="20"') + '</div><p class="hmcn-t">Legal update in progress</p>'
             : '<img src="' + HELMET + '" alt=""><p class="hmcn-t">Crafted for our first members</p><p class="hmcn-s">HoneymoonCherry team</p>') + '</div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 250); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') close(); }
    w.addEventListener('click', function (e) { if (e.target === w || e.target.classList.contains('hmcn-x')) close(); });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }

  /* ---------- Pose les bandeaux (relancé à chaque changement de page) ---------- */
  function decorate() {
    ITEMS.forEach(function (it) {
      var el = document.getElementById(it.id);
      if (!el || el.getAttribute('data-hmcn') === '1' || !on(it.k)) return;
      el.setAttribute('data-hmcn', '1');
      if (it.kind === 'btn') {
        el.classList.add('hmcn-btn');
        if (it.blur) {
          var sp = document.createElement('span'); sp.className = 'hmcn-blur';
          while (el.firstChild) sp.appendChild(el.firstChild);
          el.appendChild(sp);
        }
        el.appendChild(badge(false));
      } else {
        el.classList.add('hmcn-row', 'hmcn-off');
        var br = document.createElement('span'); br.className = 'hmcn-break';
        el.appendChild(br);
        el.appendChild(badge(!!it.legal));
      }
    });

    // Montants de la créatrice (€, tokens, Segpay) : floutés + bandeau
    if (on('tips')) {
      var ca = document.getElementById('my-ca-month-stat');
      if (ca && !ca.classList.contains('hmcn-amount')) ca.classList.add('hmcn-amount');
      document.querySelectorAll('.hm-token-stat').forEach(function (x) { x.classList.add('hmcn-amount'); });
      document.querySelectorAll('.hm-earn-note').forEach(function (n) {
        if (n.getAttribute('data-hmcn') === '1') return;
        n.setAttribute('data-hmcn', '1');
        n.classList.add('hmcn-amount');
        var c = document.createElement('div'); c.className = 'hmcn-center'; c.appendChild(badge(false));
        n.insertAdjacentElement('afterend', c);
      });
    }

    // Galerie payante (Content) : floutée + bandeau, la partie gratuite reste ouverte
    if (on('galeriePayante')) {
      var z = document.getElementById('my-paid-content-zone');
      var box = z && z.parentElement;
      if (box && !box.classList.contains('hmcn-zone')) {
        box.classList.add('hmcn-zone');
        var ov = document.createElement('div'); ov.className = 'hmcn-ov'; ov.appendChild(badge(false));
        box.appendChild(ov);
      }
    }

    // Membre : « Payment history » (le reste de l'onglet Achats ne change pas)
    if (on('paiementsMembre')) {
      var tb = document.getElementById('member-tab-body');
      if (tb) {
        var want = '';
        try { want = (typeof t === 'function') ? String(t('memberPurchaseHistoryTitle')).trim() : ''; } catch (e) {}
        tb.querySelectorAll('.member-section-title').forEach(function (h) {
          if (h.getAttribute('data-hmcn') === '1') return;
          var txt = (h.textContent || '').trim();
          if (!(txt === want || txt === 'Payment history' || txt === 'Historique des paiements')) return;
          h.setAttribute('data-hmcn', '1');
          var n = h.nextElementSibling;
          while (n && !n.classList.contains('member-section-title')) { n.classList.add('hmcn-hide'); n = n.nextElementSibling; }
          var c = document.createElement('div'); c.style.margin = '8px 0 4px'; c.appendChild(badge(false));
          h.insertAdjacentElement('afterend', c);
        });
      }
    }
  }

  var queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; try { decorate(); } catch (e) { console.error('chantier decorate', e); } }); }

  /* ---------- Clics : bloqués avant que le site ne les reçoive ---------- */
  document.addEventListener('click', function (e) {
    var t0 = e.target && e.target.closest ? e.target : null;
    if (!t0) return;
    if (on('abonnement') && t0.closest('#my-subscription-btn')) {
      e.preventDefault(); e.stopImmediatePropagation();
      window.open(PREMIUM_URL, '_blank', 'noopener');
      return;
    }
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      if (on(it.k) && t0.closest('#' + it.id)) {
        e.preventDefault(); e.stopImmediatePropagation();
        pop(!!it.legal);
        return;
      }
    }
  }, true);

  /* ---------- Création de compte membre : plus de vérification d'âge ----------
     La fenêtre « Verify your age to create your account » ne s'ouvre plus :
     le membre arrive directement sur l'inscription. (Le live garde sa mention +18.) */
  function unlockSignup() {
    var orig = window.renderMemberSignup;
    if (typeof orig !== 'function' || orig.__hmcn) return;
    var wrapped = function () {
      if (!on('ageInscription')) return orig.apply(this, arguments);
      var keep = window.hmAgeLocked;
      window.hmAgeLocked = function () { return false; };
      try { return orig.apply(this, arguments); }
      finally { window.hmAgeLocked = keep; }
    };
    wrapped.__hmcn = true;
    window.renderMemberSignup = wrapped;
  }

  /* ---------- Réglages du tableau de bord (plus tard) ---------- */
  function loadDashboard() {
    try {
      if (typeof db === 'undefined' || !db || typeof db.collection !== 'function') return;
      db.collection('config').doc('interrupteurs').get().then(function (snap) {
        if (!snap || !snap.exists) return;
        var d = snap.data() || {};
        Object.keys(d).forEach(function (k) { if (SW[k] && typeof d[k] === 'boolean') SW[k].bloque = d[k]; });
      }).catch(function () {});
    } catch (e) {}
  }

  function start() {
    css();
    unlockSignup();
    decorate();
    if (window.MutationObserver) new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    setTimeout(loadDashboard, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.hmChantier = { interrupteurs: SW, estBloque: on };
})();
