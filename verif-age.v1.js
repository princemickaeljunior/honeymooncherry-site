/* =========================================================
   HONEYMOONCHERRY — verif-age.v1.js
   Floutage des contenus tant que l'âge du visiteur n'est pas vérifié
   (loi SREN + référentiel Arcom : aucun contenu adulte affiché avant vérification).

   - Toutes les photos / vidéos du site sont floutées pour les visiteurs.
   - Les textes, menus, prix et boutons restent lisibles.
   - Pas de floutage : tableau de bord admin, page agence, espace de la créatrice,
     vérification d'identité des créatrices.
   - Go.cam (plus tard) appellera window.hmAgeVerified() quand il répond « majeur ».
     La vérification vaut pour la visite : elle disparaît quand le navigateur est
     fermé, ou après 1 heure sans activité (règle Arcom).
   Chargé APRÈS app.v89.js.
   ========================================================= */
(function(){
  const KEY = 'hm_age_verified_at';          // date de la vérification (session uniquement)
  const ACT = 'hm_age_last_activity';        // dernière activité
  const IDLE_MS = 60 * 60 * 1000;            // 1 heure sans activité → nouvelle vérification
  // Go.cam (08/11/2026) : identifiants dans index.html / agence.html (window.HM_GOCAM).
  // Tant que TON_ID / TA_CLE ne sont pas remplacés, le bouton reste « bientôt disponible ».
  function gocamCfg(){
    const c = window.HM_GOCAM || {};
    const id = String(c.id || '').trim(), key = String(c.key || '').trim();
    if(!id || !key || id === 'TON_ID' || key === 'TA_CLE') return null;
    return { id, key };
  }
  const gocamReady = () => !!gocamCfg();
  const T = (fr, en) => (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en;

  // Zones jamais floutées (admin, agence, créatrice dans son espace, vérification créatrice)
  // + 10/11/2026 : logo du site (barre du haut, menu, écran d'âge) et jeux des visiteurs (Guest Universe).
  const EXEMPT = '#hm-director, #app-shell, #my-profile-shell, .kyc-wrap, #hm-invite-box, #hm-age-modal, '
    + '.logo, .burger-panel-logo, .gate-card, #age-gate, '
    + '#guestuniverse-modal, [id*="guestgame"], [id*="guest-game"], [class*="guestgame"], [class*="guest-game"], [data-hm-noblur]';

  function isAgencyPage(){ try{ return typeof HM_AGENCY_PAGE !== 'undefined' && HM_AGENCY_PAGE; }catch(e){ return false; } }
  function ss(get, k, v){ try{ if(get) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); }catch(e){ return null; } }
  function ssDel(k){ try{ sessionStorage.removeItem(k); }catch(e){} }

  function isVerified(){
    const at = parseInt(ss(true, KEY) || '0', 10);
    if(!at) return false;
    const last = parseInt(ss(true, ACT) || '0', 10) || at;
    if(Date.now() - last > IDLE_MS){ ssDel(KEY); ssDel(ACT); return false; }
    return true;
  }
  function locked(){ return !isAgencyPage() && !isVerified(); }

  /* ---------- styles ---------- */
  const st = document.createElement('style');
  st.textContent = `
    html.hm-age-locked img:not(:is(${EXEMPT}) img):not([src*="logo-honeymooncherry"]),
    html.hm-age-locked video:not(:is(${EXEMPT}) video),
    html.hm-age-locked iframe:not(:is(${EXEMPT}) iframe),
    html.hm-age-locked [style*="background-image"]:not(:is(${EXEMPT}) [style*="background-image"]):not(:is(${EXEMPT})){
      filter: blur(26px) saturate(.7) !important;
      -webkit-filter: blur(26px) saturate(.7) !important;
      cursor: pointer;
    }
    html.hm-age-locked iframe:not(:is(${EXEMPT}) iframe){ pointer-events: none !important; }
    /* Bandeau réduit (02/11/2026) : petit, en bas à GAUCHE, une seule ligne ; dès que le visiteur
       touche le site (clic, défilement, toucher, clavier), il ne reste que la pastille 🔞.
       Survol = texte complet ; clic = fenêtre d'explication. */
    #hm-age-bar{position:fixed;left:14px;bottom:14px;z-index:9000;width:max-content;max-width:min(400px,calc(100vw - 28px));
      background:rgba(7,3,14,.72);border:1px solid rgba(214,169,78,.45);color:#f3e9d2;border-radius:999px;padding:5px 10px;
      font-size:11px;line-height:1.3;display:none;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(0,0,0,.3);
      -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:pointer;white-space:nowrap;overflow:hidden;
      transition:max-width .45s ease, padding .35s ease, opacity .3s ease;}
    #hm-age-bar span{transition:opacity .25s ease;}
    #hm-age-bar.hm-mini{max-width:30px;padding:5px 6px;opacity:.85;box-sizing:border-box;}
    #hm-age-bar.hm-mini span{opacity:0;}
    #hm-age-bar.hm-mini:hover{max-width:min(400px,calc(100vw - 28px));padding:5px 10px;opacity:1;}
    #hm-age-bar.hm-mini:hover span{opacity:1;}
    html.hm-age-locked #hm-age-bar{display:flex;}
    html.hm-age-locked #hm-age-bar.hm-age-hide{display:none;}
    #hm-age-bar b{color:#D6A94E;}
    #hm-age-modal{position:fixed;inset:0;z-index:10095;background:rgba(7,3,14,.82);display:flex;align-items:center;justify-content:center;padding:16px;}
    #hm-age-modal .box{max-width:420px;width:100%;background:var(--bg-elev,#1c1620);border:1px solid rgba(214,169,78,.45);border-radius:18px;padding:22px 20px;color:var(--text,#eee);text-align:center;}
    #hm-age-modal h3{margin:0 0 8px;font-size:18px;}
    #hm-age-modal p{margin:0 0 14px;font-size:13.5px;line-height:1.55;color:var(--text-muted,#cfc6d6);}
    #hm-age-modal button{border:none;border-radius:999px;padding:11px 18px;font-weight:700;font-size:14px;cursor:pointer;width:100%;}
    #hm-age-modal .gold{background:#D6A94E;color:#1a1206;margin-bottom:8px;}
    #hm-age-modal .ghost{background:none;border:1px solid rgba(214,169,78,.45);color:var(--text,#eee);}
    #hm-age-modal .gold:disabled{opacity:.55;cursor:default;}
  `;
  document.head.appendChild(st);

  /* ---------- bandeau + fenêtre d'explication ---------- */
  function barText(){
    return gocamReady()
      ? `🔞 <span>${T('Contenus floutés, réservés aux adultes.', 'Blurred content, adults only.')} <b>${T('Vérifier mon âge', 'Verify my age')}</b></span>`
      : `🔞 <span>${T('Contenus floutés, réservés aux adultes.', 'Blurred content, adults only.')} <b>${T('Vérification de l’âge bientôt disponible', 'Age verification coming soon')}</b></span>`;
  }
  function ensureBar(){
    let bar = document.getElementById('hm-age-bar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'hm-age-bar';
      bar.setAttribute('role', 'button');
      bar.onclick = openModal;
      document.body.appendChild(bar);
    }
    if(miniDone) bar.classList.add('hm-mini');
    bar.title = T('Contenus floutés, réservés aux adultes', 'Blurred content, adults only');
    bar.innerHTML = barText();
    placeBar();
  }
  // Dès que le visiteur touche le site : le bandeau se réduit à la pastille 🔞
  let miniDone = false;
  function goMini(){
    if(miniDone) return;
    miniDone = true;
    const bar = document.getElementById('hm-age-bar');
    if(bar) bar.classList.add('hm-mini');
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => window.removeEventListener(ev, goMini, true));
  }
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, goMini, { passive: true, capture: true }));
  // Ne jamais cacher de bouton : au-dessus de la barre du bas (téléphone), et caché
  // pendant les fenêtres qui ont des boutons tout en bas (chat, formulaires, contrat…).
  const HIDE_WHEN_OPEN = '#chat-modal.open, #apply-modal.open, #custom-order-modal.open, #order-delivery-modal.open, #report-modal.open, #paid-modal.open, #sign-modal.open';
  function placeBar(){
    try{
      const bar = document.getElementById('hm-age-bar');
      if(!bar) return;
      let bottom = 14;
      const nav = document.getElementById('bottom-nav');
      if(nav && getComputedStyle(nav).display !== 'none'){
        const r = nav.getBoundingClientRect();
        if(r.height > 0) bottom = Math.round(window.innerHeight - r.top) + 8;
      }
      bar.style.bottom = bottom + 'px';
      bar.classList.toggle('hm-age-hide', !!document.querySelector(HIDE_WHEN_OPEN));
    }catch(e){}
  }
  window.addEventListener('resize', placeBar);
  setInterval(placeBar, 800);
  function openModal(){
    document.getElementById('hm-age-modal')?.remove();
    const m = document.createElement('div');
    m.id = 'hm-age-modal';
    m.innerHTML = `<div class="box">
      <h3>🔞 ${T('Contenu réservé aux adultes', 'Adults-only content')}</h3>
      <p>${T('Conformément à la loi française, les photos et vidéos restent floutées tant que ton âge n’a pas été vérifié. La vérification est anonyme : le site reçoit seulement la réponse « majeur », jamais ton identité.', 'Under French law, photos and videos stay blurred until your age has been verified. The check is anonymous: the site only receives the answer “adult”, never your identity.')}</p>
      ${gocamReady()
        ? `<button type="button" class="gold" data-act="verify">${T('Vérifier mon âge', 'Verify my age')}</button>`
        : `<button type="button" class="gold" disabled>${T('Vérification bientôt disponible', 'Verification coming soon')}</button>`}
      <button type="button" class="ghost" data-act="close">${T('Fermer', 'Close')}</button>
    </div>`;
    document.body.appendChild(m);
    m.onclick = (e) => { if(e.target === m) m.remove(); };
    m.querySelector('[data-act=close]').onclick = () => m.remove();
    const v = m.querySelector('[data-act=verify]');
    if(v) v.onclick = () => { m.remove(); if(typeof window.hmStartGoCam === 'function') window.hmStartGoCam(); };
  }

  /* ---------- état ---------- */
  function apply(){
    const on = locked();
    document.documentElement.classList.toggle('hm-age-locked', on);
    if(on){ ensureBar(); pauseLockedVideos(); }
  }
  function isExempt(el){ try{ return !!(el && el.closest && el.closest(EXEMPT)); }catch(e){ return false; } }
  function pauseLockedVideos(){
    document.querySelectorAll('video').forEach(v => {
      if(isExempt(v)) return;
      try{ if(!v.paused) v.pause(); v.muted = true; }catch(e){}
    });
  }
  // Une vidéo floutée ne doit ni jouer ni faire de son
  document.addEventListener('play', (e) => {
    if(!locked()) return;
    const v = e.target;
    if(v && v.tagName === 'VIDEO' && !isExempt(v)){ try{ v.pause(); v.muted = true; }catch(err){} }
  }, true);
  // Un clic sur un contenu flouté n'ouvre rien : il explique pourquoi
  document.addEventListener('click', (e) => {
    if(!locked()) return;
    const t = e.target;
    if(!t || isExempt(t) || (t.closest && t.closest('#hm-age-bar, #hm-age-modal'))) return;
    const media = t.closest && t.closest('img, video, [style*="background-image"]');
    if(media && media.tagName === 'IMG' && /logo-honeymooncherry/.test(media.getAttribute('src') || '')) return;
    if(media && !isExempt(media)){
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openModal();
    }
  }, true);

  // Activité du visiteur (pour l'expiration après 1 heure)
  let lastWrite = 0;
  ['click', 'keydown', 'scroll', 'touchstart', 'mousemove'].forEach(ev => window.addEventListener(ev, () => {
    if(!ss(true, KEY)) return;
    const now = Date.now();
    if(now - lastWrite > 30000){ lastWrite = now; ss(false, ACT, String(now)); }
  }, { passive: true, capture: true }));

  /* ---------- Go.cam (mode Hosted contrôlé) ---------- */
  let gocamLoading = null, gocamWired = false;
  function loadGoCam(){
    if(window.AvsGoCamHosted) return Promise.resolve();
    if(gocamLoading) return gocamLoading;
    const c = gocamCfg();
    if(!c) return Promise.reject(new Error('gocam-not-configured'));
    gocamLoading = new Promise((ok, ko) => {
      const sc = document.createElement('script');
      sc.src = 'https://go.cam/static/js/app/avsHosted.js?p=' + encodeURIComponent(c.id)
        + '&key=' + encodeURIComponent(c.key) + '&language=' + T('fr', 'en');
      sc.async = true;
      sc.onload = () => { let n = 0; const w = setInterval(() => {
        if(window.AvsGoCamHosted){ clearInterval(w); ok(); }
        else if(++n > 50){ clearInterval(w); gocamLoading = null; ko(new Error('gocam-missing')); }
      }, 100); };
      sc.onerror = () => { gocamLoading = null; sc.remove(); ko(new Error('gocam-load')); };
      document.head.appendChild(sc);
    });
    return gocamLoading;
  }
  function gocamFail(){
    // Échec ou refus : tout reste flouté, on l'explique simplement
    document.getElementById('hm-age-modal')?.remove();
    const m = document.createElement('div');
    m.id = 'hm-age-modal';
    m.innerHTML = `<div class="box">
      <h3>🔞 ${T('Vérification non terminée', 'Verification not completed')}</h3>
      <p>${T('Ton âge n’a pas pu être vérifié. Les photos et vidéos restent floutées. Tu peux réessayer quand tu veux.', 'Your age could not be verified. Photos and videos stay blurred. You can try again anytime.')}</p>
      <button type="button" class="gold" data-act="retry">${T('Réessayer', 'Try again')}</button>
      <button type="button" class="ghost" data-act="close">${T('Fermer', 'Close')}</button>
    </div>`;
    document.body.appendChild(m);
    m.onclick = (e) => { if(e.target === m) m.remove(); };
    m.querySelector('[data-act=close]').onclick = () => m.remove();
    m.querySelector('[data-act=retry]').onclick = () => { m.remove(); window.hmStartGoCam(); };
  }
  window.hmStartGoCam = function(){
    if(!gocamReady()) return;
    loadGoCam().then(() => {
      const G = window.AvsGoCamHosted;
      if(!gocamWired && G.event && typeof G.event.on === 'function'){
        gocamWired = true;
        G.event.on('success', () => { window.hmAgeVerified(); });
        G.event.on('error', () => { apply(); gocamFail(); });
      }
      // La vérification vaut pour la visite (règle du site), même si Go.cam garde son propre cookie
      if(typeof G.showOverlay === 'function') G.showOverlay();
      else if(typeof G.start === 'function') G.start();
    }).catch(() => { apply(); gocamFail(); });
  };

  // Appelé par Go.cam quand la réponse est « majeur »
  window.hmAgeVerified = function(){
    const now = String(Date.now());
    ss(false, KEY, now);
    ss(false, ACT, now);
    apply();
    // 11/11/2026 : après une vérification réussie → fenêtre Membre / Visiteur (app.v89.js)
    try{ if(typeof window.hmAfterAgeVerified === 'function') setTimeout(window.hmAfterAgeVerified, 250); }catch(e){}
  };
  window.hmAgeLocked = locked;
  window.hmGoCamReady = gocamReady;

  // Nouveaux contenus chargés, changement de langue, expiration : on revérifie régulièrement
  if(window.MutationObserver){
    let sched = false;
    new MutationObserver(() => {
      if(sched) return;
      sched = true;
      requestAnimationFrame(() => { sched = false; if(locked()) pauseLockedVideos(); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  setInterval(() => { apply(); const bar = document.getElementById('hm-age-bar'); if(bar) bar.innerHTML = barText(); }, 15000);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
