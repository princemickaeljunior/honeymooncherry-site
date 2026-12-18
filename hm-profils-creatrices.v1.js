/* HoneymoonCherry — PARTIE 4 — PROFILS DES CRÉATRICES + ACCUEIL (page publique, lounge, chat privé, Explorer)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    ordiV21: { bloque: true, nom: 'v85l : ORDI — ménage Explorer : la page ne saute plus à l’ouverture (le haut descendait puis remontait pendant que les chaînes se construisaient) — mobile inchangé' },
    ordiV22: { bloque: true, nom: 'v85m : ORDI — page d’une créatrice : s’ouvre et se ferme d’un coup, sans fondu (plus de double image accueil + créatrice vue dans la vidéo du 18/12) — mobile inchangé' },
    pageStable26: { bloque: true, nom: 'v85p : ORDI — page d’une créatrice : plus de tremblement/clignotement à l’arrivée (le rafraîchissement silencieux des données ne refait plus le fondu du contenu (cause du clignotement))' },
    visionneuse27: { bloque: true, nom: 'v85p : ORDI — visionneuse d’un média : quand on ouvre les commentaires (icône message), la photo et ses icônes se décalent à gauche et ne sont plus couvertes par le panneau' },
    salonSansDecor30: { bloque: true, nom: 'v85t : MOBILE + ORDI — salon des fans : bouton flèche « Décor de mon salon » en haut à droite retiré (caché, pas supprimé)' },
    diag29: { bloque: true, nom: 'v85q : outil de diagnostic, actif SEULEMENT avec ?diag=1 dans l’adresse : note pendant 12 s tout ce qui bouge sur la page (sans rien changer) et affiche un rapport à copier' },
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85l : ménage ORDI — Explorer reste caché le temps de se construire (plus de saut du haut de page) */
  function ord21Init() {
    if (!on('ordiV21') || document.getElementById('hmx-o21')) return;
    var s = document.createElement('style'); s.id = 'hmx-o21';
    s.textContent = '@keyframes hmx21v{to{visibility:visible}}@media (min-width:1024px){html:not(.hmx-ach) #vitrine-shell main.hmx-ap-g{visibility:hidden !important;animation:hmx21v 0s linear .9s forwards !important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* v85m : ménage ORDI — page d'une créatrice sans fondu (plus de double image) */
  function ord22Init() {
    if (!on('ordiV22') || document.getElementById('hmx-o22')) return;
    var s = document.createElement('style'); s.id = 'hmx-o22';
    s.textContent = '@media (min-width:1024px){html body #vitrine-room,html body #vitrine-room.open{transition:none !important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* v85p : page d'une créatrice — le rafraîchissement silencieux des données ne refait plus le fondu du contenu (cause du clignotement à l'arrivée) */
  function page26Init() {
    if (!on('pageStable26') || window.__hmx26) return; window.__hmx26 = true;
    var H = document.documentElement, tm = 0;
    var st = document.createElement('style'); st.id = 'hmx-o26';
    st.textContent = '@media (min-width:1024px){html.hmx-rf26 #vitrine-room .my-tab-panel,html.hmx-rf26 #vitrine-room .my-tab-panel.active,html.hmx-rf26 #vitrine-room .my-tab-panel *{animation:none !important;transition:none !important}}';
    (document.head || document.documentElement).appendChild(st);
    var o = window.openVitrineRoom; if (typeof o !== 'function') return;
    var w = function (id, bg) {
      if (bg && window.innerWidth >= 1024) { H.classList.add('hmx-rf26'); clearTimeout(tm); tm = setTimeout(function () { H.classList.remove('hmx-rf26'); }, 900); }
      return o.apply(this, arguments);
    };
    for (var k in o) { try { w[k] = o[k]; } catch (e) {} }
    try { window.openVitrineRoom = w; } catch (e) {}
  }
  /* v85p : visionneuse — commentaires ouverts : photo + icônes décalées à gauche du panneau */
  function mv27Init() {
    if (!on('visionneuse27') || window.__hmx27) return; window.__hmx27 = true;
    var P = 360, H = document.documentElement;
    var M = 'html.hmx-85d.hmx-mvc.hmx-mv27 #hmx-mv.fs';
    var s = document.createElement('style'); s.id = 'hmx-o27';
    s.textContent = '@media (min-width:1024px){' +
      M + ' > .ml{right:' + P + 'px !important}' +
      M + ' > .ml > .fr,' + M + ' > .ml > img,' + M + ' > .ml > video,' + M + ' > .ml > .sn{width:var(--fw2) !important;height:var(--fh2) !important}' +
      M + ' > .rp{left:calc((100vw - ' + P + 'px) / 2 - var(--fw2) / 2) !important;width:var(--fw2) !important;bottom:calc((100vh - var(--fh2)) / 2) !important}' +
      '}';
    (document.head || document.documentElement).appendChild(s);
    var fit = function () {
      var o = document.getElementById('hmx-mv'), want = !!(o && window.innerWidth >= 1024 && o.classList.contains('fs') && H.classList.contains('hmx-mvc'));
      if (!want) { if (H.classList.contains('hmx-mv27')) H.classList.remove('hmx-mv27'); return; }
      var m = o.querySelector('.ml img, .ml video'), w0 = m ? (m.naturalWidth || m.videoWidth) : 0, h0 = m ? (m.naturalHeight || m.videoHeight) : 0;
      var r = (w0 && h0) ? w0 / h0 : 9 / 16, Hh = window.innerHeight - 32, Ww = window.innerWidth - P - 220, fh = Hh, fw = Math.round(Hh * r);
      if (fw > Ww) { fw = Ww; fh = Math.round(Ww / r); }
      var a = fw + 'px', b = fh + 'px'; if (o.style.getPropertyValue('--fw2') !== a) o.style.setProperty('--fw2', a); if (o.style.getPropertyValue('--fh2') !== b) o.style.setProperty('--fh2', b);
      if (!H.classList.contains('hmx-mv27')) H.classList.add('hmx-mv27');
    };
    document.addEventListener('click', function () { requestAnimationFrame(fit); setTimeout(fit, 60); }, true);
    window.addEventListener('resize', fit);
    var rq = 0; new MutationObserver(function () { if (rq) return; rq = requestAnimationFrame(function () { rq = 0; fit(); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  /* v85q : détecteur de tremblement — seulement avec ?diag=1 (invisible sinon) */
  function diag29Init() {
    if (!on('diag29') || !/[?&#]diag=1\b/.test(location.search + location.hash) || window.__hmx29) return; window.__hmx29 = true;
    var t0 = performance.now(), L = [], T = function () { return Math.round(performance.now() - t0); };
    var nm = function (n) { if (!n || !n.tagName) return '?'; var s = n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).slice(0, 2).join('.') : ''); var p = n.parentElement; var q = p ? (p.id ? '#' + p.id : (p.className && typeof p.className === 'string' ? '.' + p.className.trim().split(/\s+/)[0] : p.tagName.toLowerCase())) : ''; return q + ' > ' + s; };
    L.push('diag ' + new Date().toISOString() + ' | ' + window.innerWidth + 'x' + window.innerHeight + ' | ' + location.hash + ' | versions ' + [window.hmChantier && hmChantier.version, window.hmProfilsCreatrices && hmProfilsCreatrices.version].join('/'));
    try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.value < 0.001) return; L.push(T() + 'ms BOUGE ' + e.value.toFixed(3) + ' : ' + (e.sources || []).slice(0, 4).map(function (s) { return nm(s.node) + ' y' + Math.round(s.previousRect.y) + '→' + Math.round(s.currentRect.y) + ' h' + Math.round(s.previousRect.height) + '→' + Math.round(s.currentRect.height); }).join(' | ')); }); }).observe({ type: 'layout-shift', buffered: true }); } catch (e) { L.push('layout-shift non disponible'); }
    var o = window.openVitrineRoom; if (typeof o === 'function') { var w = function (id, bg) { L.push(T() + 'ms openVitrineRoom(' + id + (bg ? ', silencieux' : '') + ')'); return o.apply(this, arguments); }; for (var k in o) { try { w[k] = o[k]; } catch (e) {} } window.openVitrineRoom = w; }
    var rq = 0, cnt = 0; new MutationObserver(function (ms) { cnt += ms.length; if (rq) return; rq = setTimeout(function () { rq = 0; if (cnt > 3) L.push(T() + 'ms page modifiée (' + cnt + ' changements)'); cnt = 0; }, 100); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.closest && t.closest('#vitrine-room')) L.push(T() + 'ms image chargée ' + (t.naturalWidth + 'x' + t.naturalHeight) + ' ' + nm(t)); }, true);
    window.addEventListener('error', function (e) { L.push(T() + 'ms ERREUR ' + (e.message || '') + ' ' + (e.filename || '').split('/').pop() + ':' + (e.lineno || '')); });
    var sd = document.createElement('div'); sd.id = 'hmx-diag'; sd.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;padding:8px 14px;border-radius:999px;background:#1e0b3d;border:1px solid rgba(255,255,255,.4);color:#fff;font:600 13px Inter,system-ui,sans-serif';
    sd.textContent = 'Diagnostic en cours… ne touche à rien (12 s)'; document.body.appendChild(sd);
    setTimeout(function () {
      var txt = L.join('\n');
      sd.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;max-height:45vh;z-index:2147483647;padding:12px;border-radius:14px;background:#1e0b3d;border:1px solid rgba(255,255,255,.4);color:#fff;font:12px/1.4 monospace;display:flex;flex-direction:column;gap:8px';
      sd.innerHTML = '<div style="display:flex;gap:8px;align-items:center;font:700 13px Inter,system-ui,sans-serif">Rapport prêt (' + L.length + ' lignes) <button type="button" data-d="c" style="margin-left:auto;height:32px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:transparent;color:#fff;font:600 13px Inter,system-ui,sans-serif;cursor:pointer">Copier</button><button type="button" data-d="x" style="height:32px;width:32px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:transparent;color:#fff;cursor:pointer">✕</button></div><textarea readonly style="flex:1;min-height:160px;background:rgba(0,0,0,.3);color:#fff;border:0;border-radius:8px;padding:8px;font:11px/1.4 monospace"></textarea>';
      sd.querySelector('textarea').value = txt;
      sd.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; if (b.getAttribute('data-d') === 'x') { sd.remove(); return; } var ta = sd.querySelector('textarea'); ta.select(); try { navigator.clipboard.writeText(txt).then(function () { b.textContent = 'Copié ✓'; }, function () { document.execCommand('copy'); b.textContent = 'Copié ✓'; }); } catch (x) { document.execCommand('copy'); b.textContent = 'Copié ✓'; } });
    }, 12000);
  }
  /* v85t : salon sans la flèche du décor en haut à droite */
  function salon30Init() {
    if (!on('salonSansDecor30') || document.getElementById('hmx-o30')) return;
    var s = document.createElement('style'); s.id = 'hmx-o30';
    s.textContent = 'html body #hmx-lounge .lg-dcb{display:none !important}';
    (document.head || document.documentElement).appendChild(s);
  }
  function start() {
    try { salon30Init(); } catch (e) {}
    try { ord21Init(); } catch (e) {}
    try { ord22Init(); } catch (e) {}
    try { diag29Init(); } catch (e) {}
    try { page26Init(); } catch (e) {}
    try { mv27Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsCreatrices = { interrupteurs: SW, estBloque: on, version: '85t' };
})();
