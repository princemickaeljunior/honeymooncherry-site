/* HoneymoonCherry — PARTIE 1 — MENU DES MEMBRES (espace membre : Mon Spot, Studio, Médias, Créatrices, Membres, My Vibe, Score, Messages, Coach, barre du haut)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    mediasMembres36: { bloque: true, nom: 'v85z : MOBILE — partie B Médias membres (maquette 258, validée le 18/12) : « Médias » revient dans le menu Mon espace ; « Mes créatrices » reste caché. Retour arrière : bloque:false' },
    mediasActif36: { bloque: true, nom: 'v85z : maquette 258 (validée le 18/12) : sur la page Médias, c’est « Médias » qui est allumé dans le menu (mobile et menu de gauche ordi), plus « Studio ». Retour arrière : bloque:false' },
    menuV19: { bloque: true, nom: 'v85i : MOBILE — maquette 243 (validée le 17/12) : menu Mon espace sans « Mes créatrices » ni « Médias » (doublons ; cachés, pas supprimés ; Médias reste dans Studio) — ordi inchangé' },
    ordiV20: { bloque: true, nom: 'v85k : ORDI — ménage (validé le 17/12) : l’espace membre déjà ouvert n’est plus redessiné quand la connexion se recharge (plus de retour sur Mon Spot ni de grand chargement) ; en revenant d’une créatrice on retrouve sa dernière page — mobile inchangé' },
    membresOrdi24: { bloque: true, nom: 'v85n : PARTIE 1 — MENU DES MEMBRES (ORDI) : (1) un membre qui ouvre une créatrice depuis son espace revient sur SA page avec Retour (plus sur l’accueil visiteur) ; (2) message privé fermé = vraiment caché et inactif (plus de morceau du chat qui reste) ; (3) page remise droite en sortant du chat ; (4) maquette 244 : bouton « Mon espace » en haut à droite d’Explorer pour un membre connecté (retour sur sa dernière page) — mobile inchangé' },
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85i : maquette 243 — MOBILE : menu Mon espace sans les doublons « Mes créatrices » et « Médias » (cachés, pas supprimés) */
  function menu19Init() {
    if (!on('menuV19') || document.getElementById('hmx-menu19')) return;
    var s = document.createElement('style'); s.id = 'hmx-menu19';
    /* RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande, sans toucher à aucun autre élément. */
    s.textContent = on('mediasMembres36') ? '@media (max-width:1023px){html body #hm-mmenu #hmx-mt-fcr{display:none !important}}' : '@media (max-width:1023px){html body #hm-mmenu #hmx-mt-fcr,html body #hm-mmenu #hmx-mt-medias{display:none !important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* v85z : maquette 258 — sur la page Médias, « Médias » allumé dans le menu au lieu de « Studio »
     RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande, sans toucher à aucun autre élément. */
  function actif36Init() {
    if (!on('mediasActif36') || window.__hmx36a || !window.MutationObserver) return; window.__hmx36a = true;
    var q = 0;
    function cl(e, c, v) { if (e && e.classList.contains(c) !== v) e.classList.toggle(c, v); }
    function tick() {
      q = 0;
      try {
        var md = document.getElementById('hmx-mt-medias'), st = document.getElementById('hmx-mt-studio'); if (!md || !st) return;
        var p = document.getElementById('hmx-mpt'), med = !!(p && p.classList.contains('hmx-stu') && p.querySelector('.hmx-mtabs') && getComputedStyle(p).display !== 'none');
        cl(md, 'active', med); if (med) cl(st, 'active', false);
      } catch (e) {}
    }
    new MutationObserver(function () { if (!q) q = requestAnimationFrame(tick); }).observe(document.body, { childList: true, subtree: true });
    tick();
  }
  /* v85k : ménage ORDI — espace membre stable (pas de re-dessin ni de retour sur Mon Spot quand la connexion se recharge ; dernière page retrouvée) */
  function ord20Init() {
    if (!on('ordiV20') || window.__hmx20) return; window.__hmx20 = true;
    var DK = function () { return window.innerWidth >= 1024; };
    var MH = { uid: null, n: 0 }, lastNav = 0;
    var rmh = window.renderMemberHome;
    if (typeof rmh === 'function') {
      var w = function (u) { var r = rmh.apply(this, arguments); try { if (u && u.uid) { MH.uid = u.uid; MH.n++; } } catch (e) {} return r; };
      for (var k in rmh) { try { w[k] = rmh[k]; } catch (e) {} }
      try { window.renderMemberHome = w; } catch (e) {}
    }
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('.hmx-dn'); if (!b) return;
      var all = document.querySelectorAll('.hmx-dn'); lastNav = Array.prototype.indexOf.call(all, b);
    }, true);
    var st = document.createElement('style'); st.id = 'hmx-o20';
    st.textContent = '@media (min-width:1024px){html.hmx-rst20 #member-shell{visibility:hidden !important}}';
    (document.head || document.documentElement).appendChild(st);
    var om = window.openMemberModal;
    if (typeof om !== 'function') return;
    var nw = function (tab) {
      if (!DK()) return om.apply(this, arguments);
      var u = null; try { u = memberAuth && memberAuth.currentUser; } catch (e) {}
      var same = !!(u && !u.isAnonymous && MH.uid === u.uid);
      var sh = document.getElementById('member-shell');
      var vis = !!(sh && sh.style.display !== 'none' && sh.getClientRects().length);
      if (!tab && same && vis && document.getElementById('member-tab-body')) return; /* déjà sur son espace : on ne redessine rien */
      var back = (!tab && same && lastNav > 0) ? lastNav : 0;
      var q = window.hmQuiet; if (same && !tab) window.hmQuiet = true;
      var H = document.documentElement, n0 = MH.n, t0 = Date.now();
      if (back) H.classList.add('hmx-rst20');
      var r;
      try { r = om.apply(this, arguments); } finally { if (same && !tab) setTimeout(function () { window.hmQuiet = q; }, 900); }
      if (back) {
        var tick = function () {
          var dn = document.querySelectorAll('.hmx-dn');
          if (MH.n > n0 && dn.length > back && document.getElementById('member-tab-body')) {
            try { var qq = window.hmQuiet; window.hmQuiet = true; dn[back].click(); window.hmQuiet = qq; } catch (e) {}
            var t1 = Date.now(), un = function () { var d2 = document.querySelectorAll('.hmx-dn'); if ((d2[back] && d2[back].classList.contains('on') && document.querySelectorAll('.hmx-dn.on').length === 1) || Date.now() - t1 > 800) { requestAnimationFrame(function () { H.classList.remove('hmx-rst20'); }); return; } requestAnimationFrame(un); };
            requestAnimationFrame(un);
            return;
          }
          if (Date.now() - t0 > 3000) { H.classList.remove('hmx-rst20'); return; }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
      return r;
    };
    for (var k2 in om) { try { nw[k2] = om[k2]; } catch (e) {} }
    try { window.openMemberModal = nw; } catch (e) {}
  }
  /* v85n : PARTIE 1 — menu des membres (ORDI) */
  function membres24Init() {
    if (!on('membresOrdi24') || window.__hmx24) return; window.__hmx24 = true;
    var DK = function () { return window.innerWidth >= 1024; };
    var H = document.documentElement;
    var st = document.createElement('style'); st.id = 'hmx-m24';
    st.textContent = '@media (min-width:1024px){html body #chat-modal:not(.open){visibility:hidden !important;pointer-events:none !important}html.hmx-bk24 #vitrine-shell,html.hmx-bk24 #vitrine-room{visibility:hidden !important}}';
    (document.head || document.documentElement).appendChild(st);
    var vis = function (id) { var e = document.getElementById(id); return !!(e && e.style.display !== 'none' && e.getClientRects().length); };
    var memberOk = function () { var u = null; try { u = memberAuth && memberAuth.currentUser; } catch (e) {} return !!(u && !u.isAnonymous && document.getElementById('member-tab-body')); };
    /* (1) créatrice ouverte depuis l'espace membre : Retour => on revient sur sa page */
    var from = null, last = null;
    var snap = function () { var on1 = document.querySelector('.hmx-dn.on'), all = document.querySelectorAll('.hmx-dn'); return { nav: on1 ? Array.prototype.indexOf.call(all, on1) : 0, hash: location.hash, t: Date.now() }; };
    document.addEventListener('click', function () { try { last = (DK() && vis('member-shell') && memberOk()) ? snap() : null; } catch (e) {} }, true);
    var ovr = window.openVitrineRoom;
    if (typeof ovr === 'function') {
      var w = function () {
        try { if (DK() && vis('member-shell') && memberOk()) from = snap(); else if (last && Date.now() - last.t < 2000) from = last; else if (!(arguments[1])) from = null; } catch (e) {}
        return ovr.apply(this, arguments);
      };
      for (var k in ovr) { try { w[k] = ovr[k]; } catch (e) {} }
      try { window.openVitrineRoom = w; } catch (e) {}
    }
    var restore = function () {
      var f = from; from = null; if (!f || !DK() || !memberOk()) return;
      H.classList.add('hmx-bk24');
      var t0 = Date.now();
      var go = function () {
        try {
          var r = document.getElementById('vitrine-room'); if (r && r.classList.contains('open')) { if (Date.now() - t0 < 1500) return requestAnimationFrame(go); H.classList.remove('hmx-bk24'); return; }
          var q = window.hmQuiet; window.hmQuiet = true;
          if (typeof hideAllShells === 'function') hideAllShells();
          var sh = document.getElementById('member-shell'); if (sh) sh.style.display = 'block';
          try { history.replaceState(null, '', location.pathname + location.search + (f.hash && !/^#vitrine/.test(f.hash) ? f.hash : '')); } catch (e) {}
          var dn = document.querySelectorAll('.hmx-dn'); if (dn[f.nav]) dn[f.nav].click();
          window.hmQuiet = q;
        } catch (e) {}
        if (Date.now() - t0 < 700) { if (vis('vitrine-shell')) { return requestAnimationFrame(go); } requestAnimationFrame(go2); } else H.classList.remove('hmx-bk24');
      };
      var n2 = 0, go2 = function () { if (vis('vitrine-shell') && Date.now() - t0 < 700) return go(); if (++n2 < 20) return requestAnimationFrame(go2); H.classList.remove('hmx-bk24'); };
      requestAnimationFrame(go);
    };
    document.addEventListener('click', function (e) { if (from && e.target && e.target.closest && e.target.closest('#vitrine-room-close')) setTimeout(restore, 0); }, true);
    window.addEventListener('popstate', function () { if (from && DK()) setTimeout(function () { var r = document.getElementById('vitrine-room'); if (!r || !r.classList.contains('open')) restore(); }, 0); });
    /* (4) maquette 244 : bouton « Mon espace » sur Explorer (membre connecté, ordi) */
    var lastNav = 0;
    document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('.hmx-dn'); if (!b) return; var i = Array.prototype.indexOf.call(document.querySelectorAll('.hmx-dn'), b); if (i !== 1 && i >= 0) lastNav = i; }, true);
    var ME = null;
    var meTick = function () {
      try {
        var r = document.getElementById('vitrine-room'), up = document.getElementById('hmx-e1u');
        var show = DK() && memberOk() && vis('vitrine-shell') && !(r && r.classList.contains('open')) && up && up.getClientRects().length;
        if (!show) { if (ME && ME.style.display !== 'none') ME.style.display = 'none'; return; }
        if (!ME) {
          ME = document.createElement('button'); ME.id = 'hmx-me25'; ME.type = 'button';
          ME.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span></span>';
          ME.style.cssText = 'position:fixed;z-index:60;width:128px;height:38px;display:none;align-items:center;justify-content:center;gap:8px;border-radius:999px;background:transparent;border:1px solid rgba(255,255,255,.45);color:#fff;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;padding:0;margin:0;box-shadow:none';
          ME.addEventListener('click', function (e) {
            e.preventDefault(); e.stopPropagation(); ME.style.display = 'none';
            var q = window.hmQuiet; window.hmQuiet = true;
            try {
              if (document.getElementById('member-tab-body')) {
                if (typeof hideAllShells === 'function') hideAllShells();
                var sh = document.getElementById('member-shell'); if (sh) sh.style.display = 'block';
                try { history.replaceState(null, '', location.pathname + location.search); } catch (x) {}
                var dn = document.querySelectorAll('.hmx-dn'); if (dn[lastNav]) dn[lastNav].click();
              } else if (typeof openMemberModal === 'function') openMemberModal();
            } catch (x) {}
            setTimeout(function () { window.hmQuiet = q; }, 600);
          });
          document.body.appendChild(ME);
        }
        var lb = ME.querySelector('span'), tx = (typeof LANG !== 'undefined' && LANG === 'en') ? 'My space' : 'Mon espace'; if (lb.textContent !== tx) lb.textContent = tx;
        var b = up.getBoundingClientRect(), top = Math.round(b.top + (b.height - 38) / 2) + 'px', left = Math.round(b.left - 12 - 128) + 'px';
        if (ME.style.top !== top) ME.style.top = top; if (ME.style.left !== left) ME.style.left = left;
        if (ME.style.display !== 'flex') ME.style.display = 'flex';
      } catch (e) {}
    };
    setInterval(meTick, 400); window.addEventListener('resize', meTick); document.addEventListener('click', function () { setTimeout(meTick, 30); setTimeout(meTick, 300); });
    /* (3) en sortant du chat : page remise droite */
    document.addEventListener('click', function (e) {
      if (!DK() || !e.target || !e.target.closest || !e.target.closest('#chat-back-btn')) return;
      setTimeout(function () { try { if (window.scrollX) window.scrollTo(0, window.scrollY); var se = document.scrollingElement; if (se && se.scrollLeft) se.scrollLeft = 0; if (document.body.scrollLeft) document.body.scrollLeft = 0; ['hmx-mpt', 'member-shell', 'hm-mem-scroller'].forEach(function (id) { var x = document.getElementById(id); if (x && x.scrollLeft) x.scrollLeft = 0; }); } catch (x) {} }, 60);
    }, true);
  }
  function start() {
    try { menu19Init(); } catch (e) {}
    try { actif36Init(); } catch (e) {}
    try { ord20Init(); } catch (e) {}
    try { membres24Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmMembres = { interrupteurs: SW, estBloque: on, version: '85z' };
})();
