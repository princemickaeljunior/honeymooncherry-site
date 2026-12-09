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

   interrupteurs-site.v1.js — LES INTERRUPTEURS DU SITE (09/12/2026)
   Chargé APRÈS app.v89.js, live.v24.js et privateshow.v12.js.
   Aucun code d'origine n'est supprimé : ce fichier se place
   « devant » certaines fonctions et, si la partie est bloquée,
   affiche « Premium features in the making » au lieu de les lancer.

   POUR DÉBLOQUER UNE PARTIE : passer son « bloque » de true à false
   ci-dessous, puis mettre ce fichier sur GitHub. C'est tout.

   PLUS TARD : un menu « Interrupteurs » dans le tableau de bord
   directeur écrira ces réglages dans Firestore (document
   config/interrupteurs). Ce fichier les lit déjà s'ils existent ;
   sinon, les réglages ci-dessous s'appliquent.
   ============================================================ */
(function () {
  'use strict';
  if (window.hmSwitches) return;

  /* ---------- LES INTERRUPTEURS (true = bloqué, false = ouvert) ---------- */
  var HM_SWITCHES = {
    paiements: { bloque: true,  nom: 'Paiements (Segpay, achat de tokens)' }   // Partie 1 — 09/12/2026
    // Les parties suivantes seront ajoutées ici, une par une.
  };

  function isBlocked(key) {
    var s = HM_SWITCHES[key];
    return !!(s && s.bloque === true);
  }

  /* ---------- Message « Premium features in the making » ---------- */
  var MSG = 'Premium features in the making';
  var LOCK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D6A94E" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="11" width="15" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';

  function injectStyle() {
    if (document.getElementById('hm-switch-css')) return;
    var st = document.createElement('style');
    st.id = 'hm-switch-css';
    st.textContent =
      '#hm-premium-soon{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(7,3,14,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .25s ease}' +
      '#hm-premium-soon.on{opacity:1}' +
      '#hm-premium-soon .hm-ps-card{position:relative;max-width:340px;width:100%;text-align:center;padding:34px 26px 28px;border-radius:22px;background:linear-gradient(160deg,#140a1c 0%,#07030e 100%);border:1px solid rgba(214,169,78,.35);box-shadow:0 0 0 1px rgba(196,65,90,.12),0 18px 60px rgba(139,26,47,.35);transform:translateY(8px) scale(.98);transition:transform .25s ease}' +
      '#hm-premium-soon.on .hm-ps-card{transform:none}' +
      '#hm-premium-soon .hm-ps-ic{width:52px;height:52px;margin:0 auto 16px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(214,169,78,.45);box-shadow:0 0 22px rgba(196,65,90,.35)}' +
      '#hm-premium-soon .hm-ps-t{font-family:"Fraunces",Georgia,serif;font-size:23px;line-height:1.25;font-weight:600;color:#D6A94E;letter-spacing:.01em;margin:0}' +
      '#hm-premium-soon .hm-ps-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border:0;background:none;color:rgba(255,255,255,.55);font-size:22px;line-height:1;cursor:pointer}';
    document.head.appendChild(st);
  }

  function showPremiumSoon() {
    injectStyle();
    var old = document.getElementById('hm-premium-soon');
    if (old) old.remove();
    var w = document.createElement('div');
    w.id = 'hm-premium-soon';
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-modal', 'true');
    w.innerHTML = '<div class="hm-ps-card"><button type="button" class="hm-ps-x" aria-label="Close">&times;</button>' +
      '<div class="hm-ps-ic">' + LOCK + '</div><p class="hm-ps-t">' + MSG + '</p></div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 250); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    w.addEventListener('click', function (e) { if (e.target === w || e.target.classList.contains('hm-ps-x')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }

  /* ---------- Place l'interrupteur devant une fonction du site ---------- */
  function guard(fnName, key, blockedReturn) {
    var original = window[fnName];
    if (typeof original !== 'function') return;
    window[fnName] = function () {
      if (isBlocked(key)) { showPremiumSoon(); return blockedReturn; }
      return original.apply(this, arguments);
    };
  }

  /* ===== PARTIE 1 — PAIEMENTS =====
     - startSegpayCheckout : tous les paiements du site passent par elle.
     - openTokenPackModal : la fenêtre d'achat des tokens (live, show privé,
       jeux, espace membre). */
  guard('startSegpayCheckout', 'paiements', Promise.resolve(false));
  guard('openTokenPackModal', 'paiements', undefined);

  /* ---------- Lecture des réglages du tableau de bord (plus tard) ---------- */
  function loadFromDashboard() {
    try {
      if (typeof db === 'undefined' || !db || typeof db.collection !== 'function') return;
      db.collection('config').doc('interrupteurs').get().then(function (snap) {
        if (!snap || !snap.exists) return;
        var d = snap.data() || {};
        Object.keys(d).forEach(function (k) {
          if (HM_SWITCHES[k] && typeof d[k] === 'boolean') HM_SWITCHES[k].bloque = d[k];
        });
      }).catch(function () { /* pas encore de réglage : on garde ceux du fichier */ });
    } catch (e) { /* rien : les réglages du fichier s'appliquent */ }
  }
  if (document.readyState === 'complete') setTimeout(loadFromDashboard, 1500);
  else window.addEventListener('load', function () { setTimeout(loadFromDashboard, 1500); });

  window.hmSwitches = { isBlocked: isBlocked, list: HM_SWITCHES, showPremiumSoon: showPremiumSoon };
})();
