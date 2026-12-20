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
    profil86: { bloque: true, nom: 'v86p : MOBILE + ORDI (validé par Michael le 20/12, maquettes C1 à C4) : page de la créatrice sans « Talk to her », « Her subscription » ni Reels ; Follow + Like sous le texte ; planning de ses lives dessous ; salon : titres en blanc, bouton « PM her » + page d’attente, accueil du salon aux couleurs du site, bande du lien et décor retirés pour les visiteurs, entrée sans clignotement. Retour arrière : bloque:false' },
    salonChat86: { bloque: true, nom: 'v86q : MOBILE + ORDI (validé par Michael le 20/12, maquettes D2 D3 D5) : chat privé et salon aux couleurs du site (design premium réseau social, bouton d’ambiance retiré) ; « PM her » envoie une vraie invitation à la créatrice et attend qu’elle accepte. Retour arrière : bloque:false' },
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

  /* v86p : page de la créatrice + salon (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function profil86Init() {
    if (!on('profil86') || document.getElementById('hmx-p86-css')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var G = 'linear-gradient(90deg,#ec4899,#8b5cf6)', SUB = '#c9b8f2', BRD = 'rgba(233,213,255,.18)';
    var s = document.createElement('style'); s.id = 'hmx-p86-css';
    s.textContent = [
      /* page de la créatrice */
      '#vitrine-room-body .hmx-ig{display:flex !important;flex-direction:column !important}',
      '#vitrine-room-body .hmx-ig > .hmx-ig-hd{order:1} #vitrine-room-body .hmx-ig > .hmx-ig-bio{order:2} #vitrine-room-body .hmx-ig > .hmx-ig-bn{order:3} #vitrine-room-body .hmx-ig > .hmx-pl86{order:4} #vitrine-room-body .hmx-ig > .hmx-ig-hl{order:5} #vitrine-room-body .hmx-ig > .hmx-ig-ch{order:6}',
      '#vitrine-room-body .hmx-ig [data-ig="sub"], #vitrine-room-body .hmx-ig [data-ig="chat"], #vitrine-room-body .hmx-ig [data-ig="reels"]{display:none !important}',
      'html body #vitrine-room #vitrine-room-body .hmx-ig .hmx-ig-ch button[data-ig="sub"], html body #vitrine-room #vitrine-room-body .hmx-ig .hmx-ig-bn button[data-ig="chat"]{display:none !important}',
      'html body #vitrine-room #vitrine-room-body .hmx-ig > .hmx-ig-bn > button.f{background:' + G + ' !important;border:0 !important;color:#fff !important}',
      '#vitrine-room-body .hmx-ly-act [data-go="sub"], #vitrine-room-body .hmx-ly-act [data-go="chat"]{display:none !important} #vitrine-room-body .hmx-ly-act:not(:has(> :not([data-go="sub"]):not([data-go="chat"]))){display:none !important}',
      '#vitrine-room-body .hmx-ig .hmx-ig-ch:not(:has(> button:not([data-ig="sub"]):not([hidden]))){display:none !important}',
      '#vitrine-room-body .hmx-ig > .hmx-ig-bn{display:grid !important;grid-template-columns:minmax(0,1fr) 52px !important;gap:10px !important;align-items:stretch}',
      '#vitrine-room-body .hmx-ig > .hmx-ig-bn > .lk{width:52px !important;min-width:52px !important}',
      '.hmx-pl86{margin:16px 0 0;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid ' + BRD + ';padding:16px;color:#fff;font-family:Inter,system-ui,sans-serif}',
      '.hmx-pl86 .k{font:800 11px/1 Inter,system-ui,sans-serif;letter-spacing:.16em;color:#f0a4c8}',
      '.hmx-pl86 .ls{display:grid;gap:8px;margin-top:12px}',
      '.hmx-pl86 .r{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#2a1660;border-radius:12px;padding:10px 12px;font-size:14px}',
      '.hmx-pl86 .r .pk{color:#fff;font-weight:700;font-size:13px;text-decoration:none;border:1px solid rgba(255,255,255,.3);border-radius:99px;padding:3px 9px;white-space:nowrap}',
      '.hmx-pl86 .r small{color:' + SUB + ';white-space:nowrap} .hmx-pl86 .ok{font-size:11px;font-weight:800;color:#34d399;border:1px solid #34d399;border-radius:99px;padding:3px 8px;white-space:nowrap}',
      '.hmx-pl86 .no{font-size:14px;color:' + SUB + ';margin-top:10px} .hmx-pl86 .nt{margin:12px 0 0;font-size:13px;line-height:1.5;color:' + SUB + ';text-align:justify;hyphens:auto}',
      /* salon : titres blancs, PM, accueil aux couleurs du site */
      '#hmx-lounge .lg-rph em, #hmx-lounge .lg-lbl{color:#fff !important}',
      '#hmx-lounge{animation:hmxLg86 .26s ease .1s both} @keyframes hmxLg86{from{opacity:0}to{opacity:1}}',
      '#hmx-lounge:not(:has(.lg-pin-ed)) .lg-pin.hmx-pin2{display:none !important}',
      '#hmx-lounge:not(:has(.lg-pin-ed))::before{display:none !important}',
      '.hmx-pm86b{flex:none;margin-left:auto;border:0;border-radius:99px;padding:9px 16px;background:' + G + ';color:#fff;font:800 13px/1 Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}',
      '#hmx-pm86{position:fixed;inset:0;z-index:2147483000;background:linear-gradient(170deg,#2a1260,#160a33);color:#fff;font-family:Inter,system-ui,sans-serif;overflow:auto}',
      '#hmx-pm86 .hd{display:flex;align-items:center;gap:12px;height:64px;padding:0 16px;background:#24124f;border-bottom:1px solid rgba(255,255,255,.12)}',
      '#hmx-pm86 .bk{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;font-size:18px;cursor:pointer}',
      '#hmx-pm86 .bd{max-width:420px;margin:90px auto 0;padding:0 24px;text-align:center}',
      '#hmx-pm86 .av{width:84px;height:84px;border-radius:50%;border:3px solid #f472b6;display:inline-flex;align-items:center;justify-content:center;font:900 32px Georgia,serif;background:#5b2f9e}',
      '#hmx-pm86 h2{font:900 24px/1.2 Georgia,"Times New Roman",serif;margin:18px 0 8px} #hmx-pm86 p{color:' + SUB + ';line-height:1.6;font-size:15px}',
      '#hmx-pm86 .ba{margin-top:22px;width:100%;border:1px solid rgba(233,213,255,.35);border-radius:99px;padding:13px;background:none;color:#fff;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}',
      '#room-tab-panel-chat .lg-hero{background:linear-gradient(160deg,rgba(124,58,237,.45),rgba(236,72,153,.12) 60%,rgba(255,255,255,.03)) !important;border:1px solid rgba(233,213,255,.16) !important;color:#fff !important;box-shadow:none !important}',
      '#room-tab-panel-chat .lg-hero h3, #room-tab-panel-chat .lg-hero li, #room-tab-panel-chat .lg-hero li span{color:#fff !important}',
      '#room-tab-panel-chat .lg-hero .lg-hs, #room-tab-panel-chat .lg-hero .lg-hrt, #room-tab-panel-chat .lg-hero .lg-hpm{color:' + SUB + ' !important}',
      '#room-tab-panel-chat .lg-hero .lg-hbadge{background:rgba(255,255,255,.05) !important;border:1px solid ' + BRD + ' !important;color:' + SUB + ' !important}',
      '#room-tab-panel-chat .lg-hero .lg-enter{background:' + G + ' !important;color:#fff !important;border:0 !important;box-shadow:0 8px 20px rgba(236,72,153,.25) !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var fmtD = function (d) { try { var x = new Date(d + 'T12:00:00'); return x.toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
    var cache = {};
    var planH = function (m, L) {
      var nm = esc(m.name || ''), now = new Date().toISOString().slice(0, 10);
      var F = (L || []).filter(function (x) { return x && x.d && x.d >= now; }).sort(function (a, b) { return (a.d + a.a).localeCompare(b.d + b.a); }).slice(0, 8);
      var dd = function (d) { try { var x = new Date(d + 'T12:00:00'); return [x.toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { weekday: 'short' }).replace('.', '').toUpperCase(), x.getDate()]; } catch (e) { return ['', d]; } };
      /* v86v : carte « Mes jours de live » en design Apple */
      return '<div class="k">' + T('MES JOURS DE LIVE', 'MY LIVE DAYS') + '</div>' +
        (F.length ? '<div class="ls">' + F.map(function (x) { var q = dd(x.d); return '<div class="r"><span class="dt"><small>' + esc(q[0]) + '</small><b>' + esc(q[1]) + '</b></span><span class="tx"><b>' + esc(x.a || '') + (x.b ? ' – ' + esc(x.b) : '') + '</b>' + (x.u && /^https:\/\//i.test(x.u) ? '<a class="pk" href="' + esc(x.u) + '" target="_blank" rel="noopener nofollow">' + esc(x.p || '') + ' ↗</a>' : '<small>' + esc(x.p || '') + '</small>') + '</span>' + (x.ok ? '<span class="ok">✓ ' + T('Confirmé', 'Confirmed') + '</span>' : '<span class="pl">' + T('Prévu', 'Planned') + '</span>') + '</div>'; }).join('') + '</div>'
          : '<div class="ls"><div class="no">' + T('Aucun live prévu pour le moment.', 'No live scheduled yet.') + '</div></div>') +
        '<p class="nt">' + (FR() ? 'Ceci est un planning. En cas d’imprévu, ' + nm + ' vous préviendra dans le chat du salon.' : 'This is a schedule. If anything unexpected comes up, ' + nm + ' will let you know in the lounge chat.') + '</p>';
    };
    var load = function (id, cb) {
      if (cache[id] && Date.now() - cache[id].t < 60000) return cb(cache[id].L);
      try { db.collection('profiles').doc(id).get().then(function (d) { var L = (d && d.exists && (d.data() || {}).liveSchedule) || []; cache[id] = { t: Date.now(), L: L }; cb(L); }).catch(function () { cb([]); }); } catch (e) { cb([]); }
    };
    window.__hmxPlanCache = cache;
    var pmOpen = function (m) {
      if (typeof window.__hmxPm86 === 'function') { try { window.__hmxPm86(m); return; } catch (e) {} }
      var o = document.getElementById('hmx-pm86'); if (o) o.remove();
      o = document.createElement('div'); o.id = 'hmx-pm86'; o.setAttribute('role', 'dialog');
      var nm = esc(m.name || '');
      o.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">‹</button><b>PM · ' + nm + '</b></div><div class="bd"><span class="av">' + esc(String(m.name || '?').charAt(0).toUpperCase()) + '</span>' +
        '<h2>' + (FR() ? 'En attente de l’autorisation de ' + nm : 'Waiting for ' + nm + '’s permission') + '</h2>' +
        '<p>' + T('Attends l’autorisation de la modèle pour lui parler en privé. Tu seras prévenu dès qu’elle accepte.', 'Please wait for the model’s permission to talk to her in private. You will be notified as soon as she accepts.') + '</p>' +
        '<button type="button" class="ba">' + T('Retour au salon', 'Back to the lounge') + '</button></div>';
      var cl = function () { o.remove(); };
      o.querySelector('.bk').onclick = cl; o.querySelector('.ba').onclick = cl;
      document.body.appendChild(o);
    };
    var tick = function () {
      /* page de la créatrice : planning sous Follow + Like */
      var ig = document.querySelector('#vitrine-room-body .hmx-ig');
      if (ig) {
        var id = String(ig.getAttribute('data-k') || '').split('|')[0], m = (typeof roster !== 'undefined' && roster || []).find(function (x) { return x && x.id === id; }) || {};
        var pl = ig.querySelector(':scope > .hmx-pl86');
        if (!pl) { pl = document.createElement('div'); pl.className = 'hmx-pl86'; ig.appendChild(pl); }
        var key = id + '|' + FR() + '|' + (cache[id] ? cache[id].t : 0);
        if (pl.getAttribute('data-k') !== key) { pl.setAttribute('data-k', key); pl.innerHTML = planH(m, cache[id] ? cache[id].L : []); if (!cache[id] && id) load(id, function () { go(); }); }
      }
      /* PM her dans la barre du salon (visiteurs et membres) */
      var lg = document.getElementById('hmx-lounge');
      if (lg && !lg.querySelector('.lg-pin-ed')) {
        var bar = lg.querySelector('.lg-bar');
        if (bar && !bar.querySelector('.hmx-pm86b')) { var b = document.createElement('button'); b.type = 'button'; b.className = 'hmx-pm86b'; b.textContent = '✉ ' + T('PM', 'PM her'); bar.appendChild(b);
          b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); var fav = document.querySelector('#vitrine-room-body .room-fav-btn'), pid = fav && fav.getAttribute('data-id'); var mm = (typeof roster !== 'undefined' && roster || []).find(function (x) { return x && x.id === pid; }) || { id: pid, name: (lg.querySelector('.lg-tt') || {}).textContent || '' }; pmOpen(mm); }; }
        var pb = bar && bar.querySelector('.hmx-pm86b'); if (pb) { var pt = '✉ ' + T('PM', 'PM her'); if (pb.textContent !== pt) pb.textContent = pt; }
      }
      /* accueil du salon : « PM » au lieu de « Talk to her » */
      var hp = document.querySelector('#room-tab-panel-chat .lg-hero .lg-hpm');
      if (hp) { var ht = T('Envie d’un moment rien qu’à vous ? « PM » dans le salon : elle te répond en privé.', 'Want a moment just between you two? “PM her” in the lounge: she replies in private.'); if (hp.textContent !== ht) hp.textContent = ht; }
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    go();
  }

  /* v86q : chat privé + salon aux couleurs du site, invitation PM (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function salonChat86Init() {
    if (!on('salonChat86') || document.getElementById('hmx-sc86-css')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var BG = 'radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%)', G = 'linear-gradient(135deg,#f472b6,#a855f7 60%,#6366f1)', SUB = '#c9b8f2', GL = 'rgba(255,255,255,.08)', BR = '1px solid rgba(255,255,255,.14)';
    var C = 'html body #chat-modal#chat-modal#chat-modal', L = 'html body #hmx-lounge#hmx-lounge';
    var s = document.createElement('style'); s.id = 'hmx-sc86-css';
    s.textContent = [
      /* chat privé */
      C + '{background:' + BG + ' !important;color:#fff !important}',
      C + ' #hmx-chat-th{display:none !important}',
      C + ' .chat-header{background:rgba(34,16,77,.75) !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-bottom:' + BR + ' !important;box-shadow:none !important}',
      C + ' .chat-header *{color:#fff}',
      C + ' #chat-header-status, ' + C + ' .chat-header-status{color:' + SUB + ' !important}',
      C + ' .chat-back-btn, ' + C + ' .chat-header button{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important}',
      C + ' .chat-header-avatar{box-shadow:0 0 0 2.5px #22104d,0 0 0 5px #f472b6 !important}',
      C + ' .chat-body-wrap, ' + C + ' .chat-messages{background:transparent !important}',
      C + ' .dm-sender-name, ' + C + ' .dm-bubble-time, ' + C + ' .chat-empty-note{color:' + SUB + ' !important}',
      C + ' .dm-bubble-row .dm-bubble{background:#fff !important;border:0 !important;color:#1e1238 !important;box-shadow:0 4px 14px rgba(0,0,0,.18) !important}',
      C + ' .dm-bubble-row.theirs .dm-bubble{border-radius:20px 20px 20px 6px !important}',
      C + ' .dm-bubble-row.mine .dm-bubble{border-radius:20px 20px 6px 20px !important}',
      C + ' .dm-bubble-row .dm-bubble *{color:#1e1238 !important}',
      C + ' .dm-sender-name{color:#fff !important;font-weight:700 !important;display:inline-flex !important;align-items:center !important;gap:6px !important}',
      C + ' .dm-sender-name::before{content:"";flex:none;width:18px;height:18px;border-radius:50%;background:center/contain no-repeat}',
      C + '.hmcn-v-creator .dm-bubble-row.mine .dm-sender-name::before, ' + C + ':not(.hmcn-v-creator) .dm-bubble-row.theirs .dm-sender-name::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cdefs%3E%3ClinearGradient id=%27g%27 x1=%270%27 y1=%270%27 x2=%271%27 y2=%271%27%3E%3Cstop offset=%270%27 stop-color=%27%23f472b6%27/%3E%3Cstop offset=%271%27 stop-color=%27%236366f1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=%2712%27 cy=%2712%27 r=%2712%27 fill=%27url(%23g)%27/%3E%3Cpath d=%27M6.5 15.5h11l1-7-3.6 2.6L12 6.5l-2.9 4.6L5.5 8.5z%27 fill=%27%23fff%27/%3E%3C/svg%3E")}',
      C + '.hmcn-v-creator .dm-bubble-row.theirs .dm-sender-name::before, ' + C + ':not(.hmcn-v-creator) .dm-bubble-row.mine .dm-sender-name::before{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Ccircle cx=%2712%27 cy=%2712%27 r=%2711.5%27 fill=%27%23ffffff%27 fill-opacity=%27.16%27 stroke=%27%23ffffff%27 stroke-opacity=%27.45%27/%3E%3Ccircle cx=%2712%27 cy=%279.5%27 r=%273.2%27 fill=%27%23fff%27/%3E%3Cpath d=%27M6.3 17.6c1.2-2.4 3.3-3.6 5.7-3.6s4.5 1.2 5.7 3.6%27 fill=%27%23fff%27/%3E%3C/svg%3E")}',
      C + ' #chat-header-name, ' + C + ' #chat-header-name *{color:#fff !important}',
      C + ' .chat-header-status, ' + C + ' .chat-header-status *{color:' + SUB + ' !important}',
      C + ' #chat-back-btn, ' + C + ' .chat-emoji-btn{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important}',
      C + ' #chat-back-btn svg, ' + C + ' #chat-back-btn svg path{stroke:#fff !important;color:#fff !important}',
      C + ' .dm-menu-btn, ' + C + ' .dm-like-btn{color:' + SUB + ' !important;background:none !important}',
      C + ' .chat-tabs-row, ' + C + ' .chat-quick-actions-row, ' + C + ' .chat-topics-row{background:transparent !important}',
      C + ' .chat-tab-btn{background:rgba(255,255,255,.08) !important;color:#fff !important;border:1px solid rgba(255,255,255,.14) !important}',
      C + ' .chat-tab-btn.active{background:rgba(255,255,255,.92) !important;color:#2a1660 !important}',
      C + ' .chat-input-row{background:rgba(34,16,77,.8) !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-top:' + BR + ' !important;box-shadow:none !important}',
      C + ' #chat-input{background:#fff !important;border:0 !important;color:#1e1238 !important;border-radius:99px !important;box-shadow:0 4px 14px rgba(0,0,0,.18) !important}',
      C + ' #chat-input::placeholder{color:#7a6a9c !important}',
      C + ' .hmx-who-name, ' + C + ' .chat-header > div{background:transparent !important;box-shadow:none !important;border:0 !important}',
      C + ' .chat-emoji-btn{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important}',
      C + ' .chat-send-btn{background:' + G + ' !important;color:#fff !important;border:0 !important}',
      /* salon */
      L + ', ' + L + ' .lg-col{background:' + BG + ' !important;color:#fff !important}',
      L + '::before{display:none !important}',
      L + ' .lg-top{background:transparent !important}',
      L + ' .lg-bar{border-bottom:0 !important}',
      L + ' .lg-bar .lg-rb[data-th]{display:none !important}',
      L + ' .lg-bar .lg-rb, ' + L + ' .lg-bar .lg-rb[data-x]{background-color:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important}',
      L + ' .lg-av{box-shadow:0 0 0 2.5px #22104d,0 0 0 5px #f472b6 !important}',
      L + ' .lg-tt, ' + L + ' .lg-tt *{color:#fff !important} ' + L + ' .lg-tt small{color:' + SUB + ' !important}',
      L + ' .hmx-pm86b{background:#fff !important;color:#2a1660 !important}',
      L + ' .lg-sw{display:flex !important;gap:0 !important;margin:4px 16px 0 !important;padding:3px !important;background:rgba(0,0,0,.25) !important;border-radius:12px !important;border:0 !important}',
      L + ' .lg-sw button{flex:1 !important;border-radius:10px !important;border:0 !important;background:transparent !important;color:#fff !important;box-shadow:none !important}',
      L + ' .lg-sw button *{color:inherit !important}',
      L + ' .lg-sw button.on{background:rgba(255,255,255,.92) !important;color:#2a1660 !important}',
      L + ' .lg-sw button::after, ' + L + ' .lg-sw button.on::after{display:none !important}',
      L + ' .lg-rph{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;color:#fff !important;box-shadow:none !important}',
      L + ' .lg-rph *{color:#fff !important}',
      L + ' .lg-rph small{color:' + SUB + ' !important}',
      L + ' .lg-sec, ' + L + ' .lg-lbl{color:' + SUB + ' !important}',
      L + ' .lg-none{color:' + SUB + ' !important}',
      L + ' .lg-first{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;color:#fff !important;box-shadow:none !important}',
      L + ' .lg-first span{color:' + SUB + ' !important}',
      L + ' .lg-who{color:#fff !important} ' + L + ' .lg-who s{color:' + SUB + ' !important}',
      L + ' .lg-row.them .lg-bub{background:rgba(255,255,255,.1) !important;border:' + BR + ' !important;color:#fff !important;border-radius:20px 20px 20px 6px !important;box-shadow:none !important}',
      L + ' .lg-row.me .lg-bub, ' + L + ' .lg-row.cr .lg-bub{background:' + G + ' !important;border:0 !important;color:#fff !important;box-shadow:none !important}',
      L + ' .lg-row.me .lg-bub{border-radius:20px 20px 6px 20px !important}',
      L + ' .lg-rules{color:' + SUB + ' !important}',
      L + ' .lg-lock{color:' + SUB + ' !important}',
      L + ' .lg-lock button{background:#fff !important;color:#2a1660 !important;border:0 !important;border-radius:99px !important}',
      L + ' .lg-in input, ' + L + ' .lg-in textarea{background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;border-radius:99px !important}',
      /* page d'invitation PM (membre) */
      '#hmx-pm86{background:' + BG + ' !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      '#hmx-pm86 .hd{background:transparent !important;border:0 !important}',
      '#hmx-pm86 .bk{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important}',
      '#hmx-pm86 .bd{margin-top:30px !important}',
      '#hmx-pm86 .av{border:2.5px solid #22104d !important;box-shadow:0 0 0 3px #f472b6 !important;width:96px !important;height:96px !important;background:#3b1f86 !important}',
      '#hmx-pm86 .pl{display:inline-flex;gap:6px;align-items:center;margin-top:14px;border-radius:99px;padding:7px 14px;font-weight:700;font-size:13px;background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.6);color:#34d399}',
      '#hmx-pm86 .pl.wt{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25);color:#fff}',
      '#hmx-pm86 h2{font:800 28px/1.15 -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:-.02em;margin:14px 0 6px !important}',
      '#hmx-pm86 .stp{margin-top:22px;text-align:left;background:' + GL + ';border:' + BR + ';border-radius:22px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      '#hmx-pm86 .stp div{display:flex;align-items:center;gap:12px;padding:13px 16px;border-bottom:1px solid rgba(255,255,255,.1);font-size:15px}',
      '#hmx-pm86 .stp div:last-child{border:0}',
      '#hmx-pm86 .stp i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:700 13px Inter,system-ui,sans-serif;font-style:normal;background:rgba(255,255,255,.15)}',
      '#hmx-pm86 .stp i.ok{background:#34c759}',
      '#hmx-pm86 .ba{border:0 !important;background:#fff !important;color:#2a1660 !important;margin-top:20px !important}',
      /* v86v : carte Mes jours de live (design Apple) */
      '#vitrine-room-body .hmx-ig > .hmx-pl86.hmx-pl86{background:none !important;border:0 !important;padding:0 !important;margin:18px 0 0 !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      '.hmx-pl86.hmx-pl86 .k{font:600 13px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.04em !important;color:#c9b8f2 !important;margin:0 4px 8px !important}',
      '.hmx-pl86.hmx-pl86 .ls{display:block !important;margin:0 !important;background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.14) !important;border-radius:22px !important;overflow:hidden !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      '.hmx-pl86.hmx-pl86 .r{display:flex !important;align-items:center !important;gap:12px !important;background:none !important;border-radius:0 !important;padding:12px 16px !important;border-bottom:1px solid rgba(255,255,255,.1) !important}',
      '.hmx-pl86.hmx-pl86 .r:last-child{border-bottom:0 !important}',
      '.hmx-pl86.hmx-pl86 .dt{flex:none;width:44px;text-align:center} .hmx-pl86.hmx-pl86 .dt small{display:block;font:700 11px Inter,system-ui,sans-serif;color:#f472b6} .hmx-pl86.hmx-pl86 .dt b{display:block;font:800 22px/1 -apple-system,Inter,system-ui,sans-serif;color:#fff}',
      '.hmx-pl86.hmx-pl86 .tx{flex:1;min-width:0} .hmx-pl86.hmx-pl86 .tx b{display:block;font-size:16px;color:#fff} .hmx-pl86.hmx-pl86 .tx small{color:#c9b8f2;font-size:13px}',
      '.hmx-pl86.hmx-pl86 .pk{display:inline-block;margin-top:2px;border:0 !important;padding:0 !important;color:#c9b8f2 !important;font:500 13px Inter,system-ui,sans-serif !important}',
      '.hmx-pl86.hmx-pl86 .ok{border:0 !important;padding:0 !important;color:#34d399 !important;font:700 12px Inter,system-ui,sans-serif !important} .hmx-pl86.hmx-pl86 .pl{color:#c9b8f2;font:700 12px Inter,system-ui,sans-serif;white-space:nowrap}',
      '.hmx-pl86.hmx-pl86 .no{padding:16px !important;margin:0 !important;color:#c9b8f2 !important;font-size:15px !important}',
      '.hmx-pl86.hmx-pl86 .nt{margin:10px 4px 0 !important;text-align:left !important;font-size:13px !important;line-height:1.5 !important;color:#c9b8f2 !important}',
      '#hmx-pm86 .pl.er{background:rgba(248,113,113,.14);border-color:rgba(248,113,113,.6);color:#fca5a5}',
      /* v86v : badge membre privé dans le salon */
      '#hmx-lounge .hmx-tg86{color:#f472b6;font-weight:800}',
      '#hmx-lounge .lg-row.me .hmx-tg86, #hmx-lounge .lg-row.cr .hmx-tg86{color:#fff;text-decoration:underline}',
      '#hmx-lounge .hmx-tgp86{display:flex;align-items:center;gap:10px;margin:8px 16px;padding:10px 14px;border-radius:16px;background:rgba(244,114,182,.18);border:1px solid rgba(244,114,182,.5);color:#fff;font:600 14px Inter,system-ui,sans-serif}',
      '#hmx-lounge .hmx-tgp86 span{flex:1} #hmx-lounge .hmx-tgp86 button{width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;cursor:pointer}',
      '#hmx-lounge .lg-who .hmx-pvb86{display:inline-flex;vertical-align:middle;margin:0 4px 0 6px} #hmx-lounge .lg-who .hmx-pvb86 svg{width:20px;height:20px;display:block}',
      '#hmx-pm86 .ba2{margin-top:10px;width:100%;border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:13px;background:rgba(255,255,255,.1);color:#fff;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    /* v86v : badge membre privé à côté du nom des membres acceptés, dans le salon de la créatrice */
    var ROS86 = '<svg class="hmx-ros" width="55" height="55" viewBox="0 0 100 100" role="img" aria-label="Priority fan"><title>Priority fan</title><path d="M30 68 L20 98 L31 92 L37 100 L46 72 Z" fill="url(#hmxRr)" stroke="#ecd29a" stroke-opacity=".8" stroke-width="1.2"></path><path d="M70 68 L80 98 L69 92 L63 100 L54 72 Z" fill="url(#hmxRr)" stroke="#ecd29a" stroke-opacity=".8" stroke-width="1.2"></path><polygon points="92.0,42.0 87.3,49.4 88.8,58.1 81.6,63.1 79.7,71.7 71.1,73.6 66.1,80.8 57.4,79.3 50.0,84.0 42.6,79.3 33.9,80.8 28.9,73.6 20.3,71.7 18.4,63.1 11.2,58.1 12.7,49.4 8.0,42.0 12.7,34.6 11.2,25.9 18.4,20.9 20.3,12.3 28.9,10.4 33.9,3.2 42.6,4.7 50.0,0.0 57.4,4.7 66.1,3.2 71.1,10.4 79.7,12.3 81.6,20.9 88.8,25.9 87.3,34.6" fill="url(#hmxRa)"></polygon><circle cx="50" cy="42" r="33" fill="url(#hmxRv)" stroke="#c9a35c" stroke-opacity=".6" stroke-width="1"></circle><g transform="translate(9 -12) scale(.82)" stroke="#7a5a2a" stroke-opacity=".35" stroke-width="1.1"><g fill="url(#hmxRk)"><circle cx="30" cy="44" r="7"></circle><path d="M17 68c0-9 6-14 13-14s13 5 13 14z"></path><circle cx="70" cy="44" r="7"></circle><path d="M57 68c0-9 6-14 13-14s13 5 13 14z"></path></g><g fill="url(#hmxRm)" stroke="#7c2d3a" stroke-opacity=".5" stroke-width="1.4"><circle cx="50" cy="37" r="9.5"></circle><path d="M33 70c0-12 7.5-18 17-18s17 6 17 18z"></path></g></g><ellipse cx="50" cy="26" rx="26" ry="14" fill="url(#hmxRl)"></ellipse></svg>';
    var BG = { id: '', names: {}, un: null };
    var lgTick = function () {
      var lg = document.getElementById('hmx-lounge');
      if (!lg) { if (BG.un) { try { BG.un(); } catch (e) {} BG.un = null; BG.id = ''; } return; }
      var fav = document.querySelector('#vitrine-room-body .room-fav-btn'), cid = (fav && fav.getAttribute('data-id')) || '';
      if (cid && cid !== BG.id) {
        if (BG.un) { try { BG.un(); } catch (e) {} } BG.id = cid; BG.names = {};
        try { BG.un = db.collection('pmInvites').where('creatorId', '==', cid).where('status', '==', 'accepted').onSnapshot(function (q) { BG.names = {}; (q && q.docs || []).forEach(function (d) { var n = String((d.data() || {}).memberName || '').trim().toLowerCase(); if (n) BG.names[n] = 1; }); lgGo(); }, function () {}); } catch (e) {}
      }
      /* v86z : tag @pseudo dans le salon */
      var me = ''; try { var mu = (typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous) ? memberAuth.currentUser : null; me = mu ? String(mu.displayName || '').trim().toLowerCase() : ''; } catch (e) {}
      var tagged = false;
      lg.querySelectorAll('.lg-bub').forEach(function (bu) {
        var raw = bu.getAttribute('data-tg86');
        if (raw === null) {
          var txt = bu.textContent || '';
          bu.setAttribute('data-tg86', '1');
          if (/@[A-Za-z0-9_.\-]{2,30}/.test(txt) && !bu.querySelector('*')) {
            bu.innerHTML = esc(txt).replace(/@([A-Za-z0-9_.\-]{2,30})/g, '<span class="hmx-tg86">@$1</span>');
          }
        }
        if (me && bu.closest('.lg-row.them')) bu.querySelectorAll('.hmx-tg86').forEach(function (t) { if (t.textContent.slice(1).toLowerCase() === me) tagged = true; });
      });
      var ch = lg.querySelector('.lg-chat'), pill = lg.querySelector('.hmx-tgp86');
      if (tagged && ch && !pill && !lg.__hmxTgX) {
        pill = document.createElement('div'); pill.className = 'hmx-tgp86';
        pill.innerHTML = '<span>🔔 ' + T('Tu as été tagué dans le salon', 'You were tagged in the lounge') + '</span><button type="button" aria-label="' + T('Fermer', 'Close') + '">✕</button>';
        pill.querySelector('button').onclick = function () { lg.__hmxTgX = 1; pill.remove(); };
        var lb = ch.querySelector('.lg-lbl'); if (lb) lb.after(pill); else ch.insertBefore(pill, ch.firstChild);
      }
      lg.querySelectorAll('.lg-row:not(.cr) .lg-who').forEach(function (w) {
        var t = w.firstChild && w.firstChild.nodeType === 3 ? w.firstChild.nodeValue.trim().toLowerCase() : '';
        var has = w.querySelector('.hmx-pvb86'), want = !!(t && BG.names[t]);
        if (want && !has) { var b = document.createElement('span'); b.className = 'hmx-pvb86'; b.title = T('Membre privé', 'Private member'); b.innerHTML = ROS86; w.insertBefore(b, w.firstChild.nextSibling); }
        else if (!want && has) has.remove();
      });
    };
    var lgK = 0, lgGo = function () { if (lgK) return; lgK = requestAnimationFrame(function () { lgK = 0; try { lgTick(); } catch (e) {} }); };
    new MutationObserver(lgGo).observe(document.documentElement, { childList: true, subtree: true });
    var unsub = null;
    window.__hmxPm86 = function (m) {
      var o = document.getElementById('hmx-pm86'); if (o) o.remove(); if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
      var fav = document.querySelector('#vitrine-room-body .room-fav-btn');
      var cid = (m && m.id) || (fav && fav.getAttribute('data-id')) || '';
      var nm = esc((m && m.name) || ''), u = null;
      try { u = (typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous) ? memberAuth.currentUser : null; } catch (e) { u = null; }
      o = document.createElement('div'); o.id = 'hmx-pm86'; o.setAttribute('role', 'dialog');
      document.body.appendChild(o);
      var close = function () { if (unsub) { try { unsub(); } catch (e) {} unsub = null; } o.remove(); };
      var draw = function (st) {
        /* st : 'login' | 'send' | 'pending' | 'accepted' | 'err' */
        var ok = st === 'pending' || st === 'accepted', ac = st === 'accepted';
        if (st === 'err') {
          o.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">‹</button></div><div class="bd"><span class="av">' + esc(String((m && m.name) || '?').charAt(0).toUpperCase()) + '</span><div><span class="pl er">! ' + T('Non envoyée', 'Not sent') + '</span></div><h2>' + T('Invitation non envoyée', 'Invitation not sent') + '</h2><p>' + T('Ton invitation à ' + nm + ' n’a pas pu être envoyée. Vérifie ta connexion et réessaie.', 'Your invitation to ' + nm + ' could not be sent. Check your connection and try again.') + '</p><button type="button" class="ba" data-a="again">' + T('Renvoyer l’invitation', 'Send the invitation again') + '</button><button type="button" class="ba2" data-a="back">' + T('Retour au salon', 'Back to the lounge') + '</button></div>';
          o.querySelector('.bk').onclick = close;
          o.querySelector('[data-a="back"]').onclick = close;
          o.querySelector('[data-a="again"]').onclick = function () { close(); window.__hmxPm86(m); };
          return;
        }
        var pill = st === 'login' ? '' : (ac ? '<span class="pl">✓ ' + T('Invitation acceptée', 'Invitation accepted') + '</span>' : ok ? '<span class="pl">✓ ' + T('Invitation envoyée', 'Invitation sent') + '</span>' : '<span class="pl wt">… ' + T('Envoi de l’invitation', 'Sending the invitation') + '</span>');
        var h = ac ? T(nm + ' a accepté', nm + ' accepted') : st === 'login' ? T('Parler en privé avec ' + nm, 'Talk in private with ' + nm) : T('En attente de ' + nm, 'Waiting for ' + nm);
        var p = st === 'login' ? T('Connecte-toi ou crée ton compte gratuit pour envoyer une invitation en privé à ' + nm + '.', 'Log in or create your free account to send a PM invitation to ' + nm + '.')
          : st === 'err' ? T('L’invitation n’a pas pu être envoyée. Réessaie dans un instant.', 'The invitation could not be sent. Please try again in a moment.')
          : ac ? T('Ton chat privé avec ' + nm + ' est ouvert.', 'Your private chat with ' + nm + ' is open.')
          : T('Ton invitation en privé a été envoyée à ' + nm + '. Attends qu’elle l’accepte. Tu seras prévenu dès qu’elle accepte.', 'Your PM invitation was sent to ' + nm + '. Please wait for her to accept it. You will be notified as soon as she accepts.');
        o.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">‹</button></div><div class="bd"><span class="av">' + esc(String((m && m.name) || '?').charAt(0).toUpperCase()) + '</span><div>' + pill + '</div>' +
          '<h2>' + h + '</h2><p>' + p + '</p>' +
          (st === 'login' ? '' : '<div class="stp"><div><i class="' + (ok ? 'ok' : '') + '">' + (ok ? '✓' : '1') + '</i>' + T('Invitation envoyée à ', 'Invitation sent to ') + nm + '</div><div><i class="' + (ac ? 'ok' : '') + '">' + (ac ? '✓' : '2') + '</i>' + T('Elle accepte ton invitation', 'She accepts your invitation') + '</div><div><i class="' + (ac ? 'ok' : '') + '">' + (ac ? '✓' : '3') + '</i>' + T('Ton chat privé s’ouvre', 'Your private chat opens') + '</div></div>') +
          (st === 'login' ? '<button type="button" class="ba" data-a="join">' + T('Rejoindre le salon', 'Join the lounge') + '</button>' : ac ? '<button type="button" class="ba" data-a="chat">' + T('Ouvrir le chat privé', 'Open the private chat') + '</button>' : '') +
          '<button type="button" class="' + (st === 'login' || ac ? 'ba2' : 'ba') + '" data-a="back">' + T('Retour au salon', 'Back to the lounge') + '</button></div>';
        o.querySelector('.bk').onclick = close;
        o.querySelectorAll('[data-a]').forEach(function (b) {
          b.onclick = function () {
            var a = b.getAttribute('data-a'); close();
            if (a === 'join') { var j = document.querySelector('#hmx-lounge .lg-lock button'); if (j) j.click(); }
            if (a === 'chat') { var c = document.querySelector('#vitrine-room-body [data-ig="chat"]') || document.querySelector('#vitrine-room-body .hmx-ly-act [data-go="chat"]'); if (c) c.click(); }
          };
        });
      };
      if (!u || !cid) { draw('login'); return; }
      draw('send');
      var ref = null;
      try { ref = memberDb.collection('pmInvites').doc(cid + '_' + u.uid); } catch (e) { draw('err'); return; }
      ref.get().then(function (d) {
        var cur = d && d.exists ? (d.data() || {}).status : '';
        var watch = function () { unsub = ref.onSnapshot(function (x) { var st = x && x.exists ? (x.data() || {}).status : ''; if (document.body.contains(o)) draw(st === 'accepted' ? 'accepted' : 'pending'); }, function () {}); };
        if (cur === 'pending' || cur === 'accepted') { draw(cur); watch(); return; }
        return memberDb.collection('members').doc(u.uid).get().catch(function () { return null; }).then(function (md) {
          var un = (md && md.exists && (md.data() || {}).username) || u.displayName || '';
          return ref.set({ creatorId: cid, memberUid: u.uid, memberName: String(un).slice(0, 60), status: 'pending', createdAt: firebase.firestore.FieldValue.serverTimestamp() }).then(function () { draw('pending'); watch(); });
        });
      }).catch(function () { draw('err'); });
    };
  }
  function start() {
    try { salon30Init(); } catch (e) {}
    try { ord21Init(); } catch (e) {}
    try { ord22Init(); } catch (e) {}
    try { diag29Init(); } catch (e) {}
    try { page26Init(); } catch (e) {}
    try { mv27Init(); } catch (e) {}
    try { profil86Init(); } catch (e) {}
    try { salonChat86Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsCreatrices = { interrupteurs: SW, estBloque: on, version: '86z' };
})();
