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
    simple86: { bloque: true, nom: 'v86i : MOBILE + ORDI — app simplifiée (validé par Michael le 20/12) : accueil sans publicités ni encarts Créatrices / Membres ; Score et Coach HoneymoonCherry retirés (pages + menu) ; plus de points (chiffre Points, badge de niveau, pastilles +N) ; Media sans Main reel ni Reels ; « Rules & rights » + « Legal framework » réunis en une seule page « Règles du site » façon recueil de lois. Tout est caché, rien n’est supprimé. Retour arrière : bloque:false' },
    simple86b: { bloque: true, nom: 'v86j : MOBILE + ORDI — suite (validé par Michael le 20/12) : accueil sans la phrase des points ni « The first reels will appear here » ; plus de mot « reels » dans Studio et dans l’article 4 ; « My members » retiré du menu ; Popularity, Favorites, Purchases, Tickets et Amicable retirés côté membre. My Vibe, « Show my fan clubs » et la carte « Media coming soon » gardés. Retour arrière : bloque:false' },
    barre86: { bloque: true, nom: 'v86k : MOBILE + ORDI — barre du haut façon Instagram (validé par Michael le 20/12) : menu à gauche, icônes Créatrices et Membres au milieu, langue à droite ; l’accueil garde seulement la barre et le flux (recherche, carte HoneymoonCherry, Latest reels et titre Channels cachés). Retour arrière : bloque:false' },
    connexion86: { bloque: true, nom: 'v86o : MOBILE + ORDI — pages de connexion Créatrice et Membre aux couleurs du site (violet nuit) et sur toute la largeur (plus de bandes noires sur ordinateur). Retour arrière : bloque:false' },
    lot86o: { bloque: true, nom: 'v86o : MOBILE + ORDI — header réduit (56 px) avec le logo des 3 bonshommes ; croix pour fermer l’annonce du salon ; casque retiré de « Crafted for our first members » ; Coach HoneymoonCherry retiré du menu créatrice ; sur ordinateur, liens du bas (CGU…) déplacés sous le téléphone. Retour arrière : bloque:false' },
    lot86s: { bloque: true, nom: 'v86s : MOBILE + ORDI (validé par Michael le 20/12) : style Crème retiré (Violet seul, bouton Crème/Violet caché) ; sur l’accueil, les infos et boutons sous chaque vignette sont dans le cadre de la vignette ; Médias > Photo de profil : petit guide pour ajouter une photo et sa légende. Retour arrière : bloque:false' },
    lot86v: { bloque: true, nom: 'v86v : (validé par Michael le 20/12) MOBILE : logo des 3 bonshommes déplacé du header vers le hero de l’accueil ; ORDI + MOBILE : flèche du bouton Join agrandie ; page Messages du membre : nouvelle règle « badge membre privé » (même badge) et la liste ne saute plus à l’ouverture. Retour arrière : bloque:false' },
    lot86w: { bloque: true, nom: 'v86w : MOBILE + ORDI (validé par Michael le 20/12) : fenêtre de déconnexion (créatrices et membres) avec le logo des 3 bonshommes ; page d’une photo sans la flèche de partage. Retour arrière : bloque:false' },
    inscription86: { bloque: true, nom: 'v86z : MOBILE + ORDI (validé par Michael le 20/12, maquettes S1 S2 Q1–Q5) : inscription membre en design Apple (pleine largeur sur ordi), « Créer un compte membre » dans le menu, 5 questions avant le formulaire (anniversaire 18+, créatrices aimées, comment il a connu le site, ce qu’il cherche, rappels de live), rappel d’anniversaire dans son compte. Retour arrière : bloque:false' },
    pagesM86: { bloque: true, nom: 'v86z14 : ORDI (demandé par Michael le 21/12) : pages de l’espace membre au modèle « Mes jours de live » (en-tête de page à la place du petit profil). Retour arrière : bloque:false' },
    nav86: { bloque: true, nom: 'v86z10 : MOBILE + ORDI (demandé par Michael le 21/12) : les boutons retour des pages du menu ramènent au menu principal sans page de chargement (mobile : menu burger ; ordi : menu de gauche) ; changement de page du menu net, sans écran de chargement (v86z11 : fondu retiré). Retour arrière : bloque:false' },
    teasers86: { bloque: true, nom: 'v86z6 : MOBILE (validé par Michael le 21/12) : teasers des créatrices en colonne verticale à droite, alignés sur le haut du hero ; bouton de langue à sa place d’origine dans le header. Sur ordi, les teasers sont dans la colonne de droite. Retour arrière : bloque:false' },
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

  /* v86i : app simplifiée (maquette validée le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande, sans toucher à aucun autre élément. */
  function simple86Init() {
    if (!on('simple86') || document.getElementById('hmx-s86')) return;
    var M = 'html body #hmx-mpt';
    var s = document.createElement('style'); s.id = 'hmx-s86';
    s.textContent = [
      /* accueil : publicités, partenaires, encarts Créatrices / Membres */
      'html body #hmx-ach2#hmx-ach2#hmx-ach2#hmx-ach2, html body #hmx-ach#hmx-ach#hmx-ach#hmx-ach .gr > .cd:has(> .th.dr), html body .hmx-ap-ad, html body #hmx-vx-par, html body .hmx-e5s{display:none !important}',
      /* v86z24 : mobile — « Entrer dans le salon » ne déborde plus de son bouton */
      '@media (max-width:1023px){html body #hmx-ach .ac > button[data-ach="lc"]{flex:1.55 1 0 !important;padding-left:6px !important;padding-right:6px !important;white-space:nowrap !important}}',
      /* menu : Score, Coach, Legal framework (réuni dans Règles du site) ; catégorie BOOST vide */
      'html body #hmx-mt-score, html body #member-tab-tools, html body #member-tab-legal, html body .hmx-cat:has(> .hmx-cat-g > #member-tab-tools){display:none !important}',
      /* points : chiffre Points, badge de niveau, pastilles +N */
      M + ' .hd .tc, ' + M + ' .hd .ss > div:has(> .hmx-pv), ' + M + ' .ptg, ' + M + ' .s2h .vb, ' + M + ' .s2st > div:nth-child(3){display:none !important}',
      /* Media : sans Main reel ni Reels ; « Mes publications » : photos seulement */
      M + ' .hmx-mtabs [data-hmx-st2="mr"], ' + M + ' .hmx-mtabs [data-hmx-st2="rl"], ' + M + ' .cnt3 > div:nth-child(n+2){display:none !important}',
      M + ' .cnt3{grid-template-columns:1fr !important}',
      'html body #hmx-mpt#hmx-mpt#hmx-mpt .ttabs.hmx-mtabs.hmx-mtabs{grid-template-columns:repeat(2,minmax(0,1fr)) !important}',
      M + ' .hd .ss{justify-content:space-around !important}',
      /* Spot public : sans Reels ni Main reel */
      M + ' [data-hmx-s2="rl"], ' + M + ' [data-hmx-s2p="pro"] > .s2lb, ' + M + ' [data-hmx-s2p="pro"] > .s2main{display:none !important}',
      /* Règles du site : recueil de lois */
      'html body #hmx-mt-rules.hmx-l86 > .hm-tab-lbl, html body #hmx-mt-rules.hmx-l86 .hm-tab-lbl{display:none !important} html body #hmx-mt-rules .hmx-lbl86{flex:1 1 auto;min-width:0;text-align:left}',
      M + ' .hmx-lc86 .ti{font-size:.72rem;letter-spacing:.14em;font-weight:800;color:#f0a4c8;margin:18px 2px 8px}',
      M + ' .hmx-lc86 .ar{border:1px solid rgba(233,213,255,.16);background:rgba(255,255,255,.06);border-radius:16px;padding:12px 14px;margin:0 0 10px}',
      M + ' .hmx-lc86 .ar b{display:block;font-size:.95rem;margin:0 0 4px} ' + M + ' .hmx-lc86 .ar p{margin:0;line-height:1.55;text-align:justify;hyphens:auto;opacity:.9}',
      M + ' .hmx-lc86 .lg2{opacity:.75;font-size:.82rem;margin:2px 2px 12px} ' + M + ' .hmx-lc86 .lgd{margin-top:14px;line-height:1.8} ' + M + ' .hmx-lc86 .lgd button{background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;padding:0 2px;font:inherit}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); };
    var T = function (f, e) { return FR() ? f : e; };
    /* textes repris tels quels de « Rules & rights » et « Legal framework » (sans la partie points) */
    var code = function () {
      var A = FR() ? [
        ['Les règles du site', '18 ans minimum. Pas de nudité dans tes publications, pas de numéro, pas de lien, pas d’insulte.'],
        ['Tes droits', 'Voir, corriger ou supprimer tes données. Choisir qui voit tes photos. Supprimer ton compte quand tu veux.'],
        ['Si ça se passe mal', 'Signale une publication ou un message. Réponse sous 7 jours.']
      ] : [
        ['Site rules', '18+ only. No nudity in your posts, no numbers, no links, no insults.'],
        ['Your rights', 'See, correct or delete your data. Choose who sees your photos. Delete your account whenever you want.'],
        ['If something goes wrong', 'Report a post or a message. Answer within 7 days.']
      ];
      var B = FR() ? [
        ['Ce qui est permis — et ce qui ne l’est pas', 'Tu peux publier des photos et des réponses sans nudité. Interdit : nudité, contenu sexuel, violence, haine, harcèlement, contenu impliquant une personne de moins de 18 ans, publicité, liens, numéros et e-mails.'],
        ['Tes données et ta vie privée', 'Tes données sont protégées par le RGPD. Tu peux les voir, les corriger ou les supprimer à tout moment, et choisir qui voit tes photos. Ne publie jamais de données personnelles (adresse, téléphone) ni celles des autres.'],
        ['Respect des créatrices et des membres', 'Pas d’insulte, de menace, de chantage ni d’insistance. Ne publie jamais la photo de quelqu’un sans son accord : le droit à l’image s’applique à tous.'],
        ['Signaler un abus', 'Signale toute publication ou tout message qui te semble interdit. L’équipe répond sous 7 jours. En cas de danger, contacte aussi les autorités.'],
        ['Ce que risque une infraction', 'Suppression du contenu, suspension ou fermeture du compte. Les faits graves (harcèlement, menace, contenu illégal) peuvent être signalés à la police et entraîner des poursuites.']
      ] : [
        ['What is allowed — and what is not', 'You can post photos and answers without nudity. Forbidden: nudity, sexual content, violence, hate, harassment, any content involving a person under 18, advertising, links, numbers and e-mails.'],
        ['Your data and privacy', 'Your data is protected under the GDPR. You can see, correct or delete it at any time and choose who sees your photos. Never post personal details (address, phone), yours or others’.'],
        ['Respect for creators and members', 'No insults, threats, blackmail or pestering. Never post someone’s photo without their consent: image rights apply to everyone.'],
        ['Report abuse', 'Report any post or message that seems forbidden. The team answers within 7 days. If someone is in danger, also contact the authorities.'],
        ['What a breach can lead to', 'Content removal, account suspension or closure. Serious acts (harassment, threats, illegal content) may be reported to the police and prosecuted.']
      ];
      var D = [['terms', T('Conditions d’utilisation', 'Terms of use')], ['privacy', T('Confidentialité', 'Privacy')], ['cookies', 'Cookies'], ['imprint', T('Mentions légales', 'Legal notice')], ['removal', T('Retrait de contenu', 'Content removal')]];
      var n = 0, art = function (x) { n++; return '<div class="ar"><b>' + T('Article ', 'Article ') + n + ' · ' + x[0] + '</b><p>' + x[1] + '</p></div>'; };
      return '<div class="hmx-lc86"><div class="h1"><span class="ic">⚖</span>' + T('Règles du site', 'Site rules') + '</div>' +
        '<div class="lg2">' + T('Lois françaises, européennes et internationales applicables aux membres · v2026-12-15', 'French, European and international laws applicable to members · v2026-12-15') + '</div>' +
        '<div class="ti">' + T('TITRE I · RÈGLES ET DROITS', 'TITLE I · RULES AND RIGHTS') + '</div>' + A.map(art).join('') +
        '<div class="ti">' + T('TITRE II · CADRE LÉGAL ET PRATIQUES INTERDITES', 'TITLE II · LEGAL FRAMEWORK AND PROHIBITED PRACTICES') + '</div>' + B.map(art).join('') +
        '<div class="lgd">' + T('Textes officiels', 'Official texts') + ' : ' + D.map(function (x) { return '<button type="button" data-hmx-doc86="' + x[0] + '">' + x[1] + '</button>'; }).join(' · ') + '</div></div>';
    };
    /* v86p : le libellé d'origine n'est plus réécrit (il était remis par un autre script → boucle sans fin = pages qui tremblent) ; un libellé à part est affiché à sa place */
    var lbl = function () { var b = document.getElementById('hmx-mt-rules'); if (!b) return; var o = b.querySelector('.hm-tab-lbl'); if (!o) return; var n = b.querySelector('.hmx-lbl86');
      if (!n) { n = document.createElement('span'); n.className = 'hmx-lbl86'; o.parentNode.insertBefore(n, o.nextSibling); } var t = T('Règles du site', 'Site rules'); if (n.textContent !== t) n.textContent = t; if (!b.classList.contains('hmx-l86')) b.classList.add('hmx-l86'); };
    var swap = function () {
      lbl();
      var el = document.getElementById('hmx-mpt'); if (!el) return;
      var sc = el.querySelector('.fr > .sc'); if (!sc || sc.querySelector('.hmx-lc86')) return;
      var h = sc.querySelector(':scope > .h1'); if (!h) return;
      var t = (h.textContent || '').trim();
      if (!/^(⚖|)\s*(Règles & droits|Rules & rights)$/.test(t.replace(/^\S+\s/, '').trim()) && !/Règles & droits|Rules & rights/.test(t)) return;
      sc.innerHTML = code();
      sc.querySelectorAll('[data-hmx-doc86]').forEach(function (b) { b.onclick = function () { try { openLegalDoc(b.getAttribute('data-hmx-doc86'), false); } catch (x) {} }; });
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { swap(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    go();
  }

  /* v86j : suite de l'app simplifiée (validé le 20/12/2026) — textes et éléments cachés, rien de supprimé */
  function simple86bInit() {
    if (!on('simple86b') || document.getElementById('hmx-s86b')) return;
    var s = document.createElement('style'); s.id = 'hmx-s86b';
    s.textContent = 'html body #hmx-ach#hmx-ach#hmx-ach .emp, html body #hmx-mt-fmb, html body .hmx-cat:has(> .hmx-cat-g > #hmx-mt-fmb), html body #member-tab-popularity, html body #member-tab-favorites, html body #member-tab-purchases, html body #member-tab-tickets, html body #member-tab-tickets-badge, html body #member-tab-amicable, html body #member-tab-amicable-badge{display:none !important}';   /* point 7 : Popularity, Favorites, Purchases, Tickets, Amicable retirés côté membre (fichiers gardés : l\'administration s\'en sert) */
    (document.head || document.documentElement).appendChild(s);
    var TX = [
      ['Ta photo de profil, tes reels et tes photos sont maintenant dans « Médias ».', 'Ta photo de profil et tes photos sont maintenant dans « Médias ».'],
      ['Your profile photo, reels and photos are now in “Media”.', 'Your profile photo and photos are now in “Media”.'],
      ['photo, pseudo, bio et reels visibles', 'photo, pseudo et bio visibles'],
      ['photo, username, bio and reels visible', 'photo, username and bio visible']
    ];
    var fix = function () {
      /* accueil : seulement « Be more than a follower. » (la phrase des points est retirée) */
      document.querySelectorAll('p.hmx-ph').forEach(function (p) { [].slice.call(p.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.data.trim()) n.remove(); }); });
      var el = document.getElementById('hmx-mpt'); if (!el) return;
      el.querySelectorAll('.hmx-s1n, .hmx-sft .tx span').forEach(function (z) {
        [].forEach.call(z.childNodes, function (n) { if (n.nodeType !== 3) return; var v = n.data; TX.forEach(function (t) { if (v.indexOf(t[0]) > -1) v = v.split(t[0]).join(t[1]); }); if (v !== n.data) n.data = v; });
      });
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { fix(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    go();
  }

  /* v86k : barre du haut façon Instagram + flux Créatrices / Membres (validé le 20/12/2026) */
  function barre86Init() {
    if (!on('barre86') || document.getElementById('hmx-b86-css')) return;
    var H = document.documentElement, TB = 'html body #vitrine-shell#vitrine-shell > .topbar', G = 'html body #vitrine-shell#vitrine-shell #hmx-ach#hmx-ach#hmx-ach#hmx-ach';
    var s = document.createElement('style'); s.id = 'hmx-b86-css';
    s.textContent = [
      TB + '{display:flex !important;align-items:center !important;gap:10px !important}',
      TB + ' > .hmx-hlogo, ' + TB + ' > .topbar-left{display:none !important}',
      TB + ' > .right{display:contents !important}',
      TB + ' .burger-btn{order:-1 !important;margin:0 !important}',
      TB + ' > #hmx-b86{order:0;flex:1 1 auto;display:flex;justify-content:center;gap:6px;min-width:0}',
      TB + ' .hm-lang, ' + TB + ' .topbar-member-badge, ' + TB + ' .topbar-msg-btn{order:1}',
      '#hmx-b86 button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 14px 0;color:rgba(233,213,255,.7);font:700 11px/1.1 Inter,system-ui,sans-serif}',
      '#hmx-b86 button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-b86 button i{display:block;width:100%;height:3px;border-radius:2px;margin-top:4px;background:transparent}',
      '#hmx-b86 button.on{color:#fff} #hmx-b86 button.on i{background:linear-gradient(90deg,#ec4899,#a855f7)}',
      /* accueil : seulement la barre et le flux */
      'html body #vitrine-shell#vitrine-shell #hmx-achs#hmx-achs#hmx-achs#hmx-achs, html:not(.hmx-b86t) body #vitrine-shell#vitrine-shell#vitrine-shell #hm-vit-scroller#hm-vit-scroller main.hmx-ap-g.hmx-ap-g > .hero.hero, ' + G + ' > .h2, ' + G + ' > .emp, ' + G + ' > .rl, ' + G + ' > .lg{display:none !important}',
      /* flux : une seule famille à la fois */
      'html.hmx-b86c body #vitrine-shell#vitrine-shell #hmx-ach#hmx-ach#hmx-ach#hmx-ach .gr > .cd:has(> .th:not(.cr)), html.hmx-b86m body #vitrine-shell#vitrine-shell #hmx-ach#hmx-ach#hmx-ach#hmx-ach .gr > .cd:has(> .th.cr){display:none !important}',
      'html.hmx-b86t body #vitrine-shell#vitrine-shell #hm-vit-scroller main.hmx-ap-g > .hero{margin-top:14px !important;height:auto !important;min-height:0 !important}html.hmx-b86t body #vitrine-shell#vitrine-shell#vitrine-shell #hm-vit-scroller#hm-vit-scroller main.hmx-ap-g.hmx-ap-g > .hero.hero > .hmx-b86s.hmx-b86s{display:block !important}.hmx-b86s{margin:0 18px 18px;text-align:center;font:900 20px/1.2 Georgia,"Times New Roman",serif;color:#fff}.hmx-b86s em{font-style:normal;color:#f0a4c8}',
      '#hmx-b86e{grid-column:1 / -1;text-align:center;padding:28px 12px;color:rgba(233,213,255,.75);font:600 13px/1.4 Inter,system-ui,sans-serif}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); };
    var IC = { c: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></svg>', m: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.2c2 .8 3.2 2.9 3.5 5.8"/></svg>' };
    var cur = 'c'; try { cur = sessionStorage.getItem('hmx_b86') === 'm' ? 'm' : 'c'; } catch (e) {}
    var setCls = function () { if (cur === 'm') { H.classList.add('hmx-b86m'); H.classList.remove('hmx-b86c'); } else { H.classList.add('hmx-b86c'); H.classList.remove('hmx-b86m'); } };
    setCls();
    var lab = function (k) { return k === 'c' ? (FR() ? 'Créatrices' : 'Creators') : (FR() ? 'Membres' : 'Members'); };
    var tick = function () {
      var tb = document.querySelector('#vitrine-shell > .topbar'); if (!tb) return;
      var b = document.getElementById('hmx-b86');
      if (!b || b.parentNode !== tb) {
        if (b) b.remove(); b = document.createElement('div'); b.id = 'hmx-b86'; b.setAttribute('role', 'tablist');
        ['c', 'm'].forEach(function (k) { var x = document.createElement('button'); x.type = 'button'; x.setAttribute('role', 'tab'); x.setAttribute('data-b86', k); x.innerHTML = IC[k] + '<span></span><i></i>';
          x.onclick = function () { cur = k; try { sessionStorage.setItem('hmx_b86', k); } catch (e) {} setCls(); tick(); var sc = document.getElementById('hm-vit-scroller'); if (sc) sc.scrollTop = 0; }; b.appendChild(x); });
        tb.insertBefore(b, tb.querySelector(':scope > .right'));
      }
      [].forEach.call(b.children, function (x) { var k = x.getAttribute('data-b86'), on = k === cur; x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); var sp = x.querySelector('span'), t = lab(k); if (sp.textContent !== t) sp.textContent = t; });
      /* v86m : sur mobile (pas dans le cadre de l'ordinateur), la grande phrase dans un hero au-dessus du flux */
      /* v86n : sur mobile, le hero d'origine (avec le téléphone) revient en haut, avec le slogan en plus */
      if (window.top === window) { H.classList.add('hmx-b86t');
        var hw = document.querySelector('#hm-vit-scroller main.hmx-ap-g > .hero > .hmx-ah-w');
        if (hw) { var sg = hw.parentNode.querySelector(':scope > .hmx-b86s'); if (!sg) { sg = document.createElement('span'); sg.className = 'hmx-b86s'; hw.after(sg); }
          var ht = FR() ? 'Venez suivre le live de vos <em>créatrices préférées</em>.' : 'Come and follow the live shows of your <em>favourite creators</em>.'; if (sg.innerHTML !== ht) sg.innerHTML = ht; } }
      /* message si la famille choisie est vide */
      var gr = document.querySelector('#hmx-ach .gr'); if (!gr) return;
      var n = gr.querySelectorAll(cur === 'm' ? ':scope > .cd:has(> .th:not(.cr))' : ':scope > .cd:has(> .th.cr)').length, e = document.getElementById('hmx-b86e');
      if (n) { if (e) e.remove(); return; }
      if (!e || e.parentNode !== gr) { if (e) e.remove(); e = document.createElement('div'); e.id = 'hmx-b86e'; gr.appendChild(e); }
      var et = cur === 'm' ? (FR() ? 'Aucun membre dans le flux pour le moment.' : 'No members in the feed yet.') : (FR() ? 'Aucune créatrice pour le moment.' : 'No creators yet.');
      if (e.textContent !== et) e.textContent = et;
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    go();
  }

  /* v86o : connexion Créatrice et Membre aux couleurs du site (validé le 20/12/2026) */
  function connexion86Init() {
    if (!on('connexion86') || document.getElementById('hmx-c86-css')) return;
    document.documentElement.classList.add('hmx-c86');
    var C = 'html.hmx-c86 body #creator-gate#creator-gate.hmx-cxg', M = 'html.hmx-c86 body #member-shell#member-shell.hmx-ql', Q = 'html.hmx-c86 body #hmx-qm#hmx-qm';
    var BG = 'linear-gradient(170deg,#2a1260 0%,#1c0d44 45%,#12062e 100%)', TX = '#fff', SUB = '#c9b8f2', BOX = 'rgba(255,255,255,.05)', BRD = 'rgba(233,213,255,.18)', INP = '#2a1660', LNK = '#f0a4c8';
    var s = document.createElement('style'); s.id = 'hmx-c86-css';
    s.textContent = [
      /* fonds : toute la largeur, couleurs du site */
      C + '{background:' + BG + ' !important}',
      C + ' #creator-login-view{width:100% !important;max-width:none !important;background:transparent !important;color:' + TX + ' !important}',
      C + ' .hmx-cxtop{left:0 !important;transform:none !important;width:100% !important;background:#1c0d44 !important;border-bottom:1px solid rgba(255,255,255,.12) !important;box-shadow:none !important}',
      C + ' .hmx-cxhd, ' + Q + ' > .hmx-qhd{background:#24124f !important;border-bottom:1px solid rgba(255,255,255,.12) !important;box-shadow:none !important}',
      M + ', ' + M + ' #hm-mem-scroller{background:' + BG + ' !important}',
      M + ' #hm-mem-scroller > main{background:transparent !important;color:' + TX + ' !important;max-width:none !important;width:100% !important}',
      Q + ' > .hmx-qhd{background:linear-gradient(180deg,#24124f 0,#24124f 64px,#1c0d44 64px) !important;left:0 !important;right:0 !important;transform:none !important;width:100% !important;max-width:none !important}',
      /* en-tête : retour, langue, titre */
      C + ' .hmx-cxbk, ' + Q + ' .hmx-qbk{color:' + TX + ' !important}',
      C + ' .hmx-cxbk .b, ' + Q + ' .hmx-qbk .hmx-bk{background:rgba(255,255,255,.08) !important;color:' + TX + ' !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2) !important}',
      'html.hmx-c86 .hmx-cxpill .hmx-cxpb{background:rgba(0,0,0,.25) !important;color:' + TX + ' !important;border-color:rgba(255,255,255,.3) !important}',
      C + ' .hmx-cxhero .eb, ' + Q + ' .hmx-cxeb, ' + Q + ' .hmx-qeb{color:' + SUB + ' !important}',
      C + ' .hmx-cxhero .h2, ' + Q + ' .hmx-cxh2{color:' + TX + ' !important}',
      /* puce, carte, champs */
      C + ' .hmx-cxchip, ' + M + ' #member-modal-body .member-badge{background:' + BOX + ' !important;border:1px solid ' + BRD + ' !important;color:' + LNK + ' !important}',
      C + ' .hmx-cxcard, ' + M + ' #member-modal-body .hmx-qfc{background:' + BOX + ' !important;border:1px solid ' + BRD + ' !important;box-shadow:none !important}',
      C + ' .hmx-cxlb, ' + M + ' #member-modal-body .hmx-qfc label:not([for]){color:' + SUB + ' !important}',
      C + ' #creator-email, ' + C + ' #creator-pass, ' + M + ' #member-modal-body #member-login-id, ' + M + ' #member-modal-body #member-login-pass{background-color:' + INP + ' !important;color:' + TX + ' !important;border-color:' + BRD + ' !important}',
      C + ' .hmx-cxcard ::placeholder, ' + M + ' #member-modal-body .hmx-qfc ::placeholder{color:rgba(233,213,255,.55) !important}',
      C + ' .hmx-cxcard button:not(.hmx-cxbk), ' + M + ' #member-modal-body .member-eye-toggle{color:#e9d5ff !important}',
      C + ' .hmx-cxcard button.hmx-cpb.hmx-cpb, ' + M + ' #member-modal-body button.hmx-cpb.hmx-cpb{background:transparent !important;color:#e9d5ff !important;border:1px solid rgba(233,213,255,.3) !important;box-shadow:none !important}',
      C + ' .hmx-cxnote, ' + M + ' #member-modal-body .hmx-qfc .member-note{color:' + SUB + ' !important}',
      /* bouton et liens */
      C + ' #creator-submit, ' + M + ' #member-modal-body .modal-actions #member-login-submit{background:linear-gradient(90deg,#ec4899,#8b5cf6) !important;color:#fff !important;border:0 !important;box-shadow:0 8px 20px rgba(236,72,153,.25) !important}',
      C + ' #creator-forgot-link, ' + M + ' #member-modal-body .member-forgot-link{color:#e9d5ff !important}',
      C + ' #show-creator-signup, ' + C + ' #show-creator-signup .hmx-cxpre, ' + M + ' #member-modal-body .member-switch-row{color:' + SUB + ' !important}',
      C + ' #show-creator-signup u, ' + M + ' #member-modal-body .member-switch-row button{color:' + LNK + ' !important}',
      /* cadre « Par mesure de sécurité » */
      'html.hmx-c86 .hmx-csec{background:' + BOX + ' !important;border-color:' + BRD + ' !important;color:' + SUB + ' !important}',
      'html.hmx-c86 .hmx-csec b{color:' + TX + ' !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }

  /* v86o : lot validé le 20/12/2026 (maquettes taille réelle) */
  function lot86oInit() {
    if (!on('lot86o') || document.getElementById('hmx-o86-css')) return;
    var H = document.documentElement, TB = 'html body #vitrine-shell#vitrine-shell > .topbar';
    var ORDI = (function () { try { return window.top !== window && !!window.top.document.getElementById('hm-right'); } catch (e) { return false; } })();
    if (ORDI) H.classList.add('hmx-o86d');
    var s = document.createElement('style'); s.id = 'hmx-o86-css';
    s.textContent = [
      TB + '{height:56px !important;min-height:56px !important;padding-top:0 !important;padding-bottom:0 !important;box-sizing:border-box !important}',
      TB + ' .burger-btn{order:-2 !important;width:40px !important;height:40px !important}',
      TB + ' > .hmx-o86l{order:-1;height:30px;width:auto;display:block;flex:none}',
      /* annonce du salon : croix pour fermer */
      '.lg-pin{position:relative !important} .lg-pin > em{padding-right:44px !important;box-sizing:border-box}',
      '.lg-pin > .hmx-o86x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:0;background:#3a2405;color:#f3d79a;display:flex;align-items:center;justify-content:center;font:800 15px/1 Inter,system-ui,sans-serif;cursor:pointer;z-index:2}',
      'html.hmx-o86px .lg-pin{display:none !important}',
      /* casque retiré du tiroir « Crafted for our first members » ; Coach retiré du menu créatrice */
      '.hmcn-dh > img{display:none !important}',
      'html body #my-tab-btn-coach{display:none !important}',
      /* ordinateur : liens du bas affichés sous le téléphone (colonne de droite) */
      'html.hmx-o86d .vitrine-legal-row{display:none !important}',
      /* v86z7 : ORDI — fond fondu avec les côtés, header fondu, sans burger, onglets plus grands et écartés */
      'html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z4),html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z4) body,html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z4) body #vitrine-shell#vitrine-shell,html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z4) body #hm-vit-scroller#hm-vit-scroller,html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z4) body #vitrine-shell#vitrine-shell > .topbar{background:transparent !important;background-image:none !important;border-bottom:0 !important;box-shadow:none !important}',
      'html.hmx-o86d:not(#z1):not(#z2):not(#z3):not(#z5){background:radial-gradient(70% 45% at 50% 22%,rgba(124,58,237,.30),rgba(124,58,237,0) 72%),linear-gradient(180deg,#3b1e8a 0%,#211056 45%,#120634 75%,#08021c 100%) !important;background-attachment:fixed !important;min-height:100%}',
      'html.hmx-o86d body #vitrine-shell#vitrine-shell::before{display:none !important}',
      'html.hmx-o86d body #vitrine-shell#vitrine-shell > .topbar{-webkit-backdrop-filter:none !important;backdrop-filter:none !important}',
      'html.hmx-o86d body #vitrine-shell#vitrine-shell > .topbar .burger-btn{display:none !important}',
      'html.hmx-o86d body #hmx-b86#hmx-b86{gap:44px !important}',
      'html.hmx-o86d body #hmx-b86#hmx-b86 > button{font-size:14px !important;padding:0 6px !important}',
      'html.hmx-o86d body #hmx-b86#hmx-b86 > button svg{width:26px !important;height:26px !important}',
      'html.hmx-o86d body #hmx-b86#hmx-b86 > button span{font-size:14px !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var pinKey = function () { var p = document.querySelector('.lg-pin'); return p ? 'hmx_pinx_' + String(p.textContent || '').slice(0, 120) : ''; };
    var tick = function () {
      var tb = document.querySelector('#vitrine-shell > .topbar');
      if (tb && !tb.querySelector(':scope > .hmx-o86l')) { var im = document.createElement('img'); im.className = 'hmx-o86l'; im.src = '/hmx-salon-bonshommes.webp'; im.alt = 'HoneymoonCherry'; tb.insertBefore(im, tb.firstChild); }
      var pin = document.querySelector('.lg-pin');
      if (pin) {
        var k = pinKey(), hid = false; try { hid = sessionStorage.getItem(k) === '1'; } catch (e) {}
        if (hid) H.classList.add('hmx-o86px'); else H.classList.remove('hmx-o86px');
        if (!pin.querySelector(':scope > .hmx-o86x')) { var x = document.createElement('button'); x.type = 'button'; x.className = 'hmx-o86x'; x.setAttribute('aria-label', 'Close'); x.textContent = '✕';
          x.onclick = function (e) { e.stopPropagation(); try { sessionStorage.setItem(pinKey(), '1'); } catch (z) {} H.classList.add('hmx-o86px'); }; pin.appendChild(x); }
      }
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    go();
  }

  /* v86s : Crème retiré, vignettes encadrées, guide photo (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function lot86sInit() {
    if (!on('lot86s') || document.getElementById('hmx-l86s')) return;
    try { if (localStorage.getItem('hmx_pg_theme') === 'c') localStorage.setItem('hmx_pg_theme', 'v'); } catch (e) {}
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var A = 'html body #hmx-ach#hmx-ach .gr > .cd';
    var s = document.createElement('style'); s.id = 'hmx-l86s';
    s.textContent = [
      'html body #hmx-tog#hmx-tog{display:none !important}',
      /* vignettes : nom + boutons dans le cadre */
      A + ':not(:has(> .th.dr)){background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.16) !important;border-radius:22px !important;overflow:hidden !important;padding:0 0 14px !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 10px 30px rgba(0,0,0,.25) !important}',
      A + ':not(:has(> .th.dr)) > .th{border-radius:0 !important;margin:0 !important;border:0 !important;width:100% !important}',
      A + ':not(:has(> .th.dr)) > .me{padding:12px 14px 0 !important;margin:0 !important}',
      A + ':not(:has(> .th.dr)) > .ac{padding:12px 14px 0 !important;margin:0 !important}',
      A + ':not(:has(> .th.dr)) > .ac > button:first-child{background:#fff !important;color:#2a1660 !important;border-color:#fff !important}',
      A + ':not(:has(> .th.dr)) > .ac > button:first-child.on{background:rgba(255,255,255,.14) !important;color:#fff !important;border-color:rgba(255,255,255,.3) !important}',
      /* guide photo de profil */
      '.hmx-gd86{margin:0 0 14px;border-radius:22px;padding:18px;background:linear-gradient(135deg,rgba(244,114,182,.28),rgba(99,102,241,.22));border:1px solid rgba(255,255,255,.18);color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      '.hmx-gd86 b.t{display:block;font:800 20px/1.2 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.01em}',
      '.hmx-gd86 ol{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}',
      '.hmx-gd86 li{display:flex;align-items:center;gap:10px;font-size:14.5px;line-height:1.35}',
      '.hmx-gd86 li i{flex:none;width:26px;height:26px;border-radius:50%;background:#fff;color:#2a1660;display:grid;place-items:center;font:800 13px Inter,system-ui,sans-serif;font-style:normal}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var tick = function () {
      var pp = document.querySelector('#hmx-mpt [data-hmx-st2p="pp"]'); if (!pp) return;
      var k = FR() ? 'fr' : 'en', g = pp.querySelector(':scope > .hmx-gd86');
      if (g && g.getAttribute('data-k') === k) return;
      if (!g) { g = document.createElement('div'); g.className = 'hmx-gd86'; pp.insertBefore(g, pp.firstChild); }
      g.setAttribute('data-k', k);
      g.innerHTML = '<b class="t">' + T('Ta photo de profil en 2 gestes', 'Your profile photo in 2 steps') + '</b><ol>' +
        '<li><i>1</i>' + T('Appuie sur « Ajouter » et choisis ta photo.', 'Tap “Add” and choose your photo.') + '</li>' +
        '<li><i>2</i>' + T('Appuie sur « ＋ Ajouter une légende » et écris quelques mots.', 'Tap “＋ Add a caption” and write a few words.') + '</li>' +
        '<li><i>✓</i>' + T('C’est tout : elle s’affiche sur ton Spot.', 'That’s it: it shows on your Spot.') + '</li></ol>';
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true });
    tick();
  }

  /* v86v : logo dans le hero, flèche Join, règle badge membre privé, liste sans saut (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function lot86vInit() {
    if (!on('lot86v') || document.getElementById('hmx-l86v')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var s = document.createElement('style'); s.id = 'hmx-l86v';
    s.textContent = [
      '@media (max-width:1023px){html body #vitrine-shell .topbar img.hmx-o86l{display:none !important}}',
      '.hmx-hlg86{display:none}',
      '@media (max-width:1023px){html body #vitrine-shell .hmx-ah-tx .hmx-hlg86{display:block;height:40px;width:auto;margin:0 0 8px}}',
      'html body.hmx-v45 .hmx-ah-st .vitrine-hero-cta::after, html body .hmx-ah-st .vitrine-hero-cta.vitrine-hero-cta::after{width:22px !important;height:22px !important}',
      'html body #hmx-mpt.hmx-m7w .m7r{opacity:0 !important}',
      'html body #hmx-mpt .m7r{transition:opacity .25s ease}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var tick = function () {
      /* logo dans le hero (affiché sur mobile seulement) */
      var tx = document.querySelector('#vitrine-shell .hmx-ah-tx');
      if (tx && !tx.querySelector(':scope > .hmx-hlg86')) { var im = document.createElement('img'); im.className = 'hmx-hlg86'; im.src = '/hmx-salon-bonshommes.webp'; im.alt = 'HoneymoonCherry'; im.decoding = 'async'; tx.insertBefore(im, tx.firstChild); }
      /* page Messages du membre : règle du badge membre privé (le badge reste le même) */
      var mpt = document.getElementById('hmx-mpt'), ri = mpt && mpt.querySelector('.m7i');
      if (ri) {
        var sp = ri.querySelector(':scope > span');
        var html = '<b>' + T('Badge membre privé.', 'Private member badge.') + '</b> ' + T('Quand une créatrice accepte ton invitation au chat privé, tu reçois ce badge. Il s’affiche à côté de ton nom dans son salon.', 'When a creator accepts your private chat invitation, you get this badge. It shows next to your name in her lounge.');
        if (sp && sp.getAttribute('data-k86') !== (FR() ? 'fr' : 'en')) { sp.innerHTML = html; sp.setAttribute('data-k86', FR() ? 'fr' : 'en'); }
        if (!ri.__hmx86v) { ri.__hmx86v = 1; mpt.classList.add('hmx-m7w'); setTimeout(function () { mpt.classList.remove('hmx-m7w'); }, 450); }
      }
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true });
    tick();
  }

  /* v86w : logo des 3 bonshommes dans la fenêtre de déconnexion ; page photo sans flèche de partage (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function lot86wInit() {
    if (!on('lot86w') || document.getElementById('hmx-l86w')) return;
    var s = document.createElement('style'); s.id = 'hmx-l86w';
    s.textContent = 'html body #hm-dialog .hm-dialog-logo.hmx-lo86{height:64px !important;width:auto !important;max-width:none !important}html body #hmx-mv#hmx-mv#hmx-mv [data-mv="share"]{display:none !important}';
    (document.head || document.documentElement).appendChild(s);
    var LOGO = '/hmx-salon-bonshommes.webp';
    var tick = function () {
      var dg = document.getElementById('hm-dialog'); if (!dg) return;
      var lg = dg.querySelector('.hm-dialog-logo'); if (!lg) return;
      var out = /log out|d\u00e9connecter|deconnecter/i.test(dg.textContent || '');
      if (out) { if (lg.getAttribute('src') !== LOGO) lg.setAttribute('src', LOGO); if (!lg.classList.contains('hmx-lo86')) lg.classList.add('hmx-lo86'); }
      else if (lg.classList.contains('hmx-lo86')) lg.classList.remove('hmx-lo86');
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    tick();
  }

  /* v86z : inscription membre (design Apple + 5 questions) — validé le 20/12/2026. RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function inscription86Init() {
    if (!on('inscription86') || document.getElementById('hmx-i86')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var SV = function (d, c, w) { return '<svg width="' + (w || 20) + '" height="' + (w || 20) + '" viewBox="0 0 24 24" fill="none" stroke="' + (c || 'currentColor') + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var BG = 'radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%)', SUB = '#c9b8f2', GL = 'rgba(255,255,255,.08)', BR = '1px solid rgba(255,255,255,.14)';
    var M = 'html body #member-shell #member-modal-body#member-modal-body:has(#member-su-username)';
    var s = document.createElement('style'); s.id = 'hmx-i86';
    s.textContent = [
      /* formulaire : design Apple, pleine largeur */
      'html body #member-shell:has(#member-su-username){background:' + BG + ' !important}',
      M + '{max-width:none !important;width:100% !important;box-sizing:border-box !important;padding:14px 20px 34px !important;background:transparent !important;color:#fff !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      M + ' .hmx-cdl, ' + M + ' .hmx-cdh, ' + M + ' .member-note{display:none !important}',
      'html body:has(#member-su-username) #hmx-qm{background:' + BG + ' !important}',
      'html body:has(#member-su-username) #hmx-qm .hmx-qhero{display:none !important}',
      'html body:has(#member-su-username) #hmx-qm .hmx-qhd{background:transparent !important;border:0 !important;box-shadow:none !important}',
      'html body:has(#member-su-username) #hmx-qm .hmx-qbk{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important}',
      'html body:has(#member-su-username) #hmx-qm .hmx-cxpb{background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important}',
      M + ' h3{display:block !important}',
      'html body:has(#member-su-username) #hmx-qm .hmx-qbk *{border-color:rgba(255,255,255,.25) !important;background:transparent !important;box-shadow:none !important;color:#fff !important}',
      M + ' input[type=checkbox]{-webkit-appearance:none !important;appearance:none !important;border:1.5px solid rgba(255,255,255,.6) !important;background-color:transparent !important;background-image:none !important;border-radius:7px !important;cursor:pointer !important}',
      M + ' input[type=checkbox]:checked{background-color:#a855f7 !important;border-color:#a855f7 !important;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%273%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12.5l4.5 4.5L19 7.5%27/%3E%3C/svg%3E") !important;background-position:center !important;background-repeat:no-repeat !important;background-size:16px 16px !important}',
      M + ' .hm-consent-row, ' + M + ' .hm-consent-row *{color:#fff !important}',
      M + ' #member-signup-back{width:38px !important;height:38px !important;padding:0 !important;border-radius:50% !important;background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;font-size:0 !important;justify-content:center !important}',
      M + ' #member-signup-back svg{width:18px !important;height:18px !important}',
      M + ' .hmx-i86l{display:block;height:44px;width:auto;margin:14px 0 8px}',
      M + ' h3{font:800 32px/1.1 -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:-.02em !important;color:#fff !important;margin:0 0 6px !important;text-align:left !important}',
      M + ' .member-badge{display:inline-block !important;margin:0 0 6px !important;background:none !important;border:0 !important;padding:0 !important;color:' + SUB + ' !important;font:600 14px Inter,system-ui,sans-serif !important}',
      M + ' .member-welcome-line{color:' + SUB + ' !important;font-size:15px !important;margin:0 0 14px !important;text-align:left !important}',
      M + ' .hmx-qfc{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;padding:12px 16px 14px !important;box-shadow:none !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      M + ' label{color:' + SUB + ' !important;font:600 12px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.02em !important;text-transform:none !important;margin:10px 2px 6px !important}',
      M + ' input[type=text], ' + M + ' input:not([type]), ' + M + ' input[type=email], ' + M + ' input[type=password]{background:rgba(0,0,0,.22) !important;border:1px solid rgba(255,255,255,.16) !important;border-radius:14px !important;color:#fff !important;height:48px !important;box-shadow:none !important;font:500 16px -apple-system,Inter,system-ui,sans-serif !important;padding-left:14px !important;background-image:none !important}',
      M + ' input::placeholder{color:#8f7fb8 !important}',
      M + ' .member-eye-toggle{color:#fff !important;background:none !important;border:0 !important}',
      M + ' .btn.btn-ghost{width:100% !important;border-radius:99px !important;background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important;justify-content:center !important;height:48px !important}',
      M + ' .hm-consent-box{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;padding:6px 16px !important;margin-top:12px !important;box-shadow:none !important}',
      M + ' .hm-consent-row{padding:10px 0 !important;color:#fff !important;font-size:14px !important;line-height:1.45 !important;border-bottom:1px solid rgba(255,255,255,.1) !important}',
      M + ' .hm-consent-row:last-child{border-bottom:0 !important}',
      M + ' .hm-consent-row a{color:#fff !important}',
      M + ' #member-su-submit{background:#fff !important;color:#2a1660 !important;border:0 !important;border-radius:99px !important;height:52px !important;font:700 16px -apple-system,Inter,system-ui,sans-serif !important;box-shadow:none !important;background-image:none !important}',
      M + ' #member-su-submit *{color:#2a1660 !important}',
      M + ' .member-switch-row{color:' + SUB + ' !important;justify-content:center !important} ' + M + ' .member-switch-row button{color:#fff !important;font-weight:700 !important}',
      /* les 5 questions */
      '#hmx-q86{position:fixed;inset:0;z-index:2147482500;overflow:auto;background:' + BG + ';color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      '#hmx-q86 .w{max-width:560px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;padding:14px 22px 22px;box-sizing:border-box}',
      '#hmx-q86 .tp{display:flex;align-items:center;gap:12px}',
      '#hmx-q86 .bk{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}',
      '#hmx-q86 .pg{flex:1;display:flex;gap:6px} #hmx-q86 .pg i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.2)} #hmx-q86 .pg i.on{background:#fff}',
      '#hmx-q86 .nb{color:' + SUB + ';font-size:13px;font-weight:600}',
      '#hmx-q86 .ey{color:' + SUB + ';font-size:13px;font-weight:600;margin-top:22px} #hmx-q86 h1{margin:2px 0 6px;font:800 30px/1.12 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em}',
      '#hmx-q86 .sb{color:' + SUB + ';font-size:15px;margin:0 0 20px;line-height:1.45}',
      '#hmx-q86 .g{background:' + GL + ';border:' + BR + ';border-radius:22px;overflow:hidden;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      '#hmx-q86 .ln{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}',
      '#hmx-q86 .ln:last-child{border:0} #hmx-q86 .ln > span{width:70px;color:' + SUB + '}',
      '#hmx-q86 select{flex:1;background:transparent;border:0;color:#fff;font:700 16px -apple-system,Inter,system-ui,sans-serif;color-scheme:dark;min-width:0}',
      '#hmx-q86 .ag{margin-top:14px;padding:14px 16px;display:flex;gap:12px;align-items:center;font-size:14px}',
      '#hmx-q86 .ag.no{color:#fca5a5}',
      '#hmx-q86 .nt{color:' + SUB + ';font-size:12.5px;margin-top:10px}',
      '#hmx-q86 .ch{display:flex;flex-wrap:wrap;gap:10px}',
      '#hmx-q86 .ch button{display:inline-flex;align-items:center;gap:8px;border-radius:99px;padding:11px 16px;font:600 15px -apple-system,Inter,system-ui,sans-serif;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;cursor:pointer}',
      '#hmx-q86 .ch button.on{background:#fff;color:#2a1660;border-color:#fff}',
      '#hmx-q86 .rd{width:100%;background:none;border:0;color:#fff;cursor:pointer;text-align:left;font:700 16px -apple-system,Inter,system-ui,sans-serif}',
      '#hmx-q86 .rd i{margin-left:auto;flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);display:grid;place-items:center;font-style:normal;font-size:13px}',
      '#hmx-q86 .rd.on i{background:#fff;border-color:#fff;color:#2a1660}',
      '#hmx-q86 .sw{margin-left:auto;position:relative;width:52px;height:32px;border-radius:99px;border:0;background:rgba(255,255,255,.2);cursor:pointer;flex:none}',
      '#hmx-q86 .sw i{position:absolute;left:2px;top:2px;width:28px;height:28px;border-radius:50%;background:#fff;transition:left .2s}',
      '#hmx-q86 .sw.on{background:#34c759} #hmx-q86 .sw.on i{left:22px}',
      '#hmx-q86 .ft{margin-top:auto;padding-top:24px}',
      '#hmx-q86 .go{width:100%;border:0;border-radius:99px;padding:15px;background:#fff;color:#2a1660;font:700 16px -apple-system,Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-q86 .go:disabled{opacity:.45;cursor:default}',
      '#hmx-q86 .sk{display:block;margin:12px auto 0;background:none;border:0;color:' + SUB + ';font:600 15px Inter,system-ui,sans-serif;cursor:pointer}',
      /* rappel d’anniversaire */
      '.hmx-bd86{margin:0 0 14px;border-radius:22px;padding:16px 18px;background:linear-gradient(135deg,rgba(244,114,182,.35),rgba(99,102,241,.3));border:1px solid rgba(255,255,255,.2);color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif;display:flex;gap:12px;align-items:center}',
      '.hmx-bd86 b{display:block;font-size:17px} .hmx-bd86 span{font-size:14px;color:#f3e8ff}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);

    /* ---------- 5 questions ---------- */
    var A = {}; try { A = JSON.parse(sessionStorage.getItem('hmx_q86') || '{}') || {}; } catch (e) { A = {}; }
    var keep = function () { try { sessionStorage.setItem('hmx_q86', JSON.stringify(A)); } catch (e) {} };
    var I = {
      cake: '<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 12V8"/>',
      bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/>',
      back: '<path d="M15 5l-7 7 7 7"/>',
      mo: '<circle cx="12" cy="7" r="3.5"/><path d="M6 21l2-8h8l2 8"/>', inf: '<path d="M4 11v2a1 1 0 0 0 1 1h2l5 4V6L7 10H5a1 1 0 0 0-1 1z"/><path d="M16 9a3 3 0 0 1 0 6"/>',
      fa: '<path d="M9 3l3 3 3-3M7 6l5 3 5-3-1 15H8z"/>', mu: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
      sp: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', ot: '<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>'
    };
    var LIKES = [['models', 'Modèles', 'Models', 'mo'], ['influencers', 'Influenceuses', 'Influencers', 'inf'], ['fashion', 'Mannequins', 'Fashion models', 'fa'], ['music', 'Musique', 'Music', 'mu'], ['sport', 'Sport', 'Sport', 'sp'], ['other', 'Autres', 'Other', 'ot']];
    var HEARD = [['creator', 'Une créatrice', 'A creator'], ['tiktok', 'TikTok', 'TikTok'], ['instagram', 'Instagram', 'Instagram'], ['friend', 'Un ami', 'A friend'], ['search', 'Moteur de recherche', 'Search engine'], ['other', 'Autre', 'Other']];
    var LOOK = [['lives', 'Suivre ses lives', 'Follow her lives'], ['lounges', 'Discuter dans les salons', 'Chat in the lounges'], ['pm', 'Chat privé avec les créatrices', 'Private chat with creators'], ['discover', 'Découvrir de nouvelles créatrices', 'Discover new creators']];
    var MOIS = function (i) { try { return new Date(2000, i, 1).toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { month: 'long' }); } catch (e) { return String(i + 1); } };
    var age = function () { if (!A.d || !A.m || !A.y) return null; var n = new Date(), a = n.getFullYear() - A.y; if (n.getMonth() + 1 < A.m || (n.getMonth() + 1 === +A.m && n.getDate() < A.d)) a--; return a; };
    var step = 1, Q = null;
    var draw = function () {
      var h = '', ok = true, skip = step > 1;
      if (step === 1) {
        var ys = '', cy = new Date().getFullYear(); for (var y = cy - 18; y >= cy - 100; y--) ys += '<option value="' + y + '"' + (+A.y === y ? ' selected' : '') + '>' + y + '</option>';
        var ds = ''; for (var d = 1; d <= 31; d++) ds += '<option value="' + d + '"' + (+A.d === d ? ' selected' : '') + '>' + d + '</option>';
        var ms = ''; for (var m = 0; m < 12; m++) ms += '<option value="' + (m + 1) + '"' + (+A.m === m + 1 ? ' selected' : '') + '>' + esc(MOIS(m)) + '</option>';
        var ag = age();
        ok = ag !== null && ag >= 18;
        h = '<h1>' + T('Quelle est ta date d’anniversaire ?', 'When is your birthday?') + '</h1><p class="sb">' + T('Tu dois avoir 18 ans ou plus. Le jour de ton anniversaire, une petite surprise t’attend dans ton compte.', 'You must be 18 or older. On your birthday, a little surprise waits in your account.') + '</p>' +
          '<div class="g"><label class="ln"><span>' + T('Jour', 'Day') + '</span><select data-q="d"><option value="">—</option>' + ds + '</select></label><label class="ln"><span>' + T('Mois', 'Month') + '</span><select data-q="m"><option value="">—</option>' + ms + '</select></label><label class="ln"><span>' + T('Année', 'Year') + '</span><select data-q="y"><option value="">—</option>' + ys + '</select></label></div>' +
          (ag === null ? '' : '<div class="g ag' + (ok ? '' : ' no') + '">' + SV(I.cake, ok ? '#f472b6' : '#fca5a5', 22) + '<div>' + (ok ? T(ag + ' ans · ✓ 18+', ag + ' years old · ✓ 18+') : T('Tu dois avoir 18 ans ou plus pour t’inscrire.', 'You must be 18 or older to sign up.')) + '</div></div>') +
          '<p class="nt">' + T('Ta date d’anniversaire n’est jamais affichée sur ton Spot public.', 'Your birthday is never shown on your public Spot.') + '</p>';
      } else if (step === 2) {
        var L = A.likes || [];
        h = '<h1>' + T('Quelles créatrices aimes-tu suivre ?', 'Which creators do you like to follow?') + '</h1><p class="sb">' + T('Choisis-en autant que tu veux.', 'Pick as many as you want.') + '</p><div class="ch">' + LIKES.map(function (x) { var o = L.indexOf(x[0]) >= 0; return '<button type="button" data-l="' + x[0] + '" class="' + (o ? 'on' : '') + '">' + SV(I[x[3]], o ? '#2a1660' : '#fff', 18) + T(x[1], x[2]) + '</button>'; }).join('') + '</div>';
      } else if (step === 3) {
        h = '<h1>' + T('Comment as-tu connu le site ?', 'How did you hear about us?') + '</h1><p class="sb">' + T('Une seule réponse suffit.', 'One answer is enough.') + '</p><div class="g">' + HEARD.map(function (x) { var o = A.heard === x[0]; return '<button type="button" class="ln rd' + (o ? ' on' : '') + '" data-h="' + x[0] + '">' + T(x[1], x[2]) + '<i>' + (o ? '✓' : '') + '</i></button>'; }).join('') + '</div>';
      } else if (step === 4) {
        var K = A.look || [];
        h = '<h1>' + T('Que recherches-tu ?', 'What are you looking for?') + '</h1><p class="sb">' + T('Choisis-en autant que tu veux.', 'Pick as many as you want.') + '</p><div class="ch">' + LOOK.map(function (x) { return '<button type="button" data-k="' + x[0] + '" class="' + (K.indexOf(x[0]) >= 0 ? 'on' : '') + '">' + T(x[1], x[2]) + '</button>'; }).join('') + '</div>';
      } else {
        if (A.rem === undefined) A.rem = true;
        h = '<h1>' + T('Être prévenu quand elle passe en live ?', 'Be told when she goes live?') + '</h1><p class="sb">' + T('On te prévient quand les créatrices que tu suis prévoient un live.', 'We let you know when the creators you follow plan a live.') + '</p><div class="g"><div class="ln">' + SV(I.bell, '#f472b6', 24) + '<div style="flex:1"><b>' + T('Rappels de live', 'Live reminders') + '</b><div style="color:' + SUB + ';font-size:13px">' + T('Des créatrices que tu suis', 'From the creators you follow') + '</div></div><button type="button" class="sw' + (A.rem ? ' on' : '') + '" aria-label="' + T('Rappels de live', 'Live reminders') + '"><i></i></button></div></div>';
      }
      Q.innerHTML = '<div class="w"><div class="tp"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">' + SV(I.back, '#fff', 18) + '</button><div class="pg">' + [1, 2, 3, 4, 5].map(function (k) { return '<i class="' + (k <= step ? 'on' : '') + '"></i>'; }).join('') + '</div><span class="nb">' + step + '/5</span></div>' +
        '<div class="ey">' + T('QUESTION ', 'QUESTION ') + step + '</div>' + h +
        '<div class="ft"><button type="button" class="go"' + (ok ? '' : ' disabled') + '>' + (step === 5 ? T('Continuer vers l’inscription', 'Continue to sign up') : T('Continuer', 'Continue')) + '</button>' + (skip ? '<button type="button" class="sk">' + T('Passer', 'Skip') + '</button>' : '') + '</div></div>';
      Q.querySelectorAll('select[data-q]').forEach(function (x) { x.onchange = function () { A[x.getAttribute('data-q')] = x.value ? +x.value : null; keep(); draw(); }; });
      Q.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { var L = A.likes || [], k = b.getAttribute('data-l'), i = L.indexOf(k); if (i >= 0) L.splice(i, 1); else L.push(k); A.likes = L; keep(); draw(); }; });
      Q.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { A.heard = b.getAttribute('data-h'); keep(); draw(); }; });
      Q.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { var K = A.look || [], k = b.getAttribute('data-k'), i = K.indexOf(k); if (i >= 0) K.splice(i, 1); else K.push(k); A.look = K; keep(); draw(); }; });
      var sw = Q.querySelector('.sw'); if (sw) sw.onclick = function () { A.rem = !A.rem; keep(); draw(); };
      Q.querySelector('.bk').onclick = function () { if (step > 1) { step--; draw(); } else { closeQ(); var b = document.getElementById('member-signup-back'); if (b) b.click(); } };
      Q.querySelector('.go').onclick = function () { if (step === 1 && !(age() >= 18)) return; if (step < 5) { step++; draw(); } else { A.done = 1; keep(); closeQ(); } };
      var sk = Q.querySelector('.sk'); if (sk) sk.onclick = function () { if (step < 5) { step++; draw(); } else { A.done = 1; keep(); closeQ(); } };
      Q.scrollTop = 0;
    };
    var closeQ = function () { if (Q) { Q.remove(); Q = null; } };
    var openQ = function () { if (Q) return; Q = document.createElement('div'); Q.id = 'hmx-q86'; Q.setAttribute('role', 'dialog'); document.body.appendChild(Q); step = 1; draw(); };

    /* ---------- après la création du compte : on garde les réponses ---------- */
    var saved = false;
    var saveA = function (u) {
      if (saved || !A.done || !u) return; saved = true;
      var m2 = function (x) { return (x < 10 ? '0' : '') + x; };
      var o = { onboarding: { likes: A.likes || [], heard: A.heard || '', lookingFor: A.look || [], liveReminders: !!A.rem, at: firebase.firestore.FieldValue.serverTimestamp() } };
      if (A.y && A.m && A.d) { o.birthDate = A.y + '-' + m2(+A.m) + '-' + m2(+A.d); o.birthYear = +A.y; }
      try { memberDb.collection('members').doc(u.uid).set(o, { merge: true }).then(function () { try { sessionStorage.removeItem('hmx_q86'); } catch (e) {} A = {}; }).catch(function () { saved = false; }); } catch (e) { saved = false; }
    };

    /* ---------- rappel d’anniversaire dans le compte ---------- */
    var bdChecked = '', bdIs = false, bdName = '';
    var bdTick = function (u) {
      var sc = document.querySelector('#hmx-mpt .fr > .sc'); if (!sc || !u) return;
      var key = u.uid + '|' + new Date().toDateString();
      if (bdChecked !== key) {
        bdChecked = key; bdIs = false;
        try { memberDb.collection('members').doc(u.uid).get().then(function (d) { var x = (d && d.exists && d.data()) || {}; var bd = String(x.birthDate || ''); var n = new Date(); bdName = x.username || u.displayName || ''; bdIs = bd.length === 10 && +bd.slice(5, 7) === n.getMonth() + 1 && +bd.slice(8, 10) === n.getDate(); go(); }).catch(function () {}); } catch (e) {}
      }
      var b = sc.querySelector(':scope > .hmx-bd86');
      if (!bdIs) { if (b) b.remove(); return; }
      var k = FR() ? 'fr' : 'en';
      if (b && b.getAttribute('data-k') === k) return;
      if (!b) { b = document.createElement('div'); b.className = 'hmx-bd86'; sc.insertBefore(b, sc.firstChild); }
      b.setAttribute('data-k', k);
      b.innerHTML = SV(I.cake, '#fff', 30) + '<div><b>' + T('Joyeux anniversaire', 'Happy birthday') + (bdName ? ', ' + esc(bdName) : '') + ' !</b><span>' + T('Toute l’équipe HoneymoonCherry te souhaite une très belle journée.', 'The whole HoneymoonCherry team wishes you a wonderful day.') + '</span></div>';
    };

    /* ---------- menu : Créer un compte membre ---------- */
    var menuTick = function () {
      var rows = document.querySelector('#burger-panel .bs-rows'), join = rows && rows.querySelector('[data-bs="burger-become-member"]');
      if (!rows || !join) return;
      var r = rows.querySelector('[data-bs="hmx-signup86"]');
      var logged = false; try { logged = !!(typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous); } catch (e) {}
      if (!r) {
        r = join.cloneNode(true); r.setAttribute('data-bs', 'hmx-signup86'); r.removeAttribute('id');
        var st = r.querySelector('.bs-st'); if (st) { st.style.background = 'linear-gradient(145deg,#a78bfa,#6366f1)'; st.innerHTML = SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/><path d="M19 3v4M17 5h4"/>', '#fff', 20); }
        r.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          try { if (typeof closeBurgerMenu === 'function') closeBurgerMenu(); } catch (er) {}
          try { openMemberModal(); } catch (er) {}
          /* v86z13 : l’inscription s’affiche tout de suite (avant : la page de connexion passait d’abord) */
          try { if (typeof renderMemberSignup === 'function' && document.getElementById('member-modal-body')) renderMemberSignup(); } catch (er) {}
        }, true);
        join.after(r);
      }
      var want = logged ? 'none' : '';
      if (r.style.display !== want) r.style.display = want;
      /* v86z5 : « Devenir modèle » réapparaît dans le menu */
      var ra = rows.querySelector('[data-bs="hmx-apply86"]');
      if (!ra) {
        ra = join.cloneNode(true); ra.setAttribute('data-bs', 'hmx-apply86'); ra.removeAttribute('id'); ra.style.display = '';
        var st2 = ra.querySelector('.bs-st'); if (st2) { st2.style.background = 'linear-gradient(145deg,#f8c96a,#d28a22)'; st2.innerHTML = SV('<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>', '#fff', 20); }
        ra.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); try { if (typeof closeBurgerMenu === 'function') closeBurgerMenu(); } catch (er) {} var o = document.getElementById('burger-apply-model'); if (o) o.click(); else { try { openApplyModal(); } catch (er) {} } }, true);
        r.after(ra);
      }
      if (ra.style.display !== want) ra.style.display = want;
      var ab = ra.querySelector('.bs-tx b'), as = ra.querySelector('.bs-tx span');
      var a1 = T('Devenir modèle', 'Apply to become a model'), a2 = T('Postuler pour rejoindre les créatrices', 'Apply to join the creators');
      if (ab && ab.textContent !== a1) ab.textContent = a1;
      if (as && as.textContent !== a2) as.textContent = a2;
      var b = r.querySelector('.bs-tx b'), sp = r.querySelector('.bs-tx span');
      var t1 = T('Créer un compte membre', 'Create a member account'), t2 = T('Gratuit, en 1 minute', 'Free, in 1 minute');
      if (b && b.textContent !== t1) b.textContent = t1;
      if (sp && sp.textContent !== t2) sp.textContent = t2;
    };

    /* v86z2 : un clic dans un menu ferme les pages posées par-dessus (sinon la nouvelle page s’ouvre derrière) */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest && e.target.closest('.member-tab, .my-tab-btn, #burger-panel .bs-row, #burger-panel .bs-home, #hm-mmenu-open, #hm-cmenu-open, #burger-menu-btn');
      if (!t || t.getAttribute('data-bs') === 'hmx-signup86') return;
      closeQ(); ['hmx-pm86', 'hmx-plq', 'hmx-pl86p'].forEach(function (x) { var o = document.getElementById(x); if (o) o.remove(); });
    }, true);
    /* v86z2 : œil du mot de passe — œil ouvert = mot de passe visible, œil barré = caché */
    var EYE_O = SV('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 'currentColor', 18);
    var EYE_X = SV('<path d="M2 12s3.5-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.5 7-10 7c-2 0-3.8-.7-5.2-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>', 'currentColor', 18);
    var eyes = function () {
      document.querySelectorAll('#member-modal-body .member-pass-wrap').forEach(function (w) {
        var inp = w.querySelector('input'), b = w.querySelector('.member-eye-toggle'); if (!inp || !b) return;
        var st = inp.type === 'password' ? 'x' : 'o';
        if (b.getAttribute('data-e86') !== st) { b.setAttribute('data-e86', st); b.innerHTML = st === 'x' ? EYE_X : EYE_O; }
        if (!b.__hmxE86) { b.__hmxE86 = 1; b.addEventListener('click', function () { setTimeout(function () { b.removeAttribute('data-e86'); eyes(); }, 0); }); }
      });
    };
    /* v86z3 : vérification de l’e-mail (page après inscription, bandeau dans le compte, bandeau « confirmé ») — validé le 21/12/2026 */
    var es = document.createElement('style'); es.id = 'hmx-ev86';
    es.textContent = [
      '#hmx-evp{position:fixed;inset:0;z-index:2147482600;overflow:auto;background:' + BG + ';color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      '#hmx-evp .w{max-width:520px;margin:0 auto;padding:60px 24px 30px;text-align:center}',
      '#hmx-evp .ic{width:96px;height:96px;margin:0 auto;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);display:grid;place-items:center}',
      '#hmx-evp h1{font:800 28px/1.15 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em;margin:18px 0 8px}',
      '#hmx-evp p{color:' + SUB + ';font-size:15px;line-height:1.55;margin:0} #hmx-evp p b{color:#fff}',
      '#hmx-evp .g{text-align:left;margin-top:18px;background:' + GL + ';border:' + BR + ';border-radius:22px;overflow:hidden}',
      '#hmx-evp .g div{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.1);font-size:15px} #hmx-evp .g div:last-child{border:0}',
      '#hmx-evp .g i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:700 13px Inter,system-ui,sans-serif;font-style:normal;background:rgba(255,255,255,.15)} #hmx-evp .g i.ok{background:#34c759}',
      '#hmx-evp .b1{width:100%;margin-top:20px;border:0;border-radius:99px;padding:14px;background:#fff;color:#2a1660;font:700 16px -apple-system,Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-evp .b2{width:100%;margin-top:10px;border:1px solid rgba(255,255,255,.18);border-radius:99px;padding:13px;background:rgba(255,255,255,.12);color:#fff;font:700 15px -apple-system,Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-evp .ms{min-height:20px;margin-top:12px;font-size:14px;color:#fde68a} #hmx-evp .sp{font-size:12.5px;margin-top:6px}',
      '.hmx-evb{margin:0 0 12px;border-radius:20px;padding:14px 16px;display:flex;gap:12px;align-items:center;font-family:-apple-system,Inter,system-ui,sans-serif;color:#fff}',
      '.hmx-evb.wt{background:rgba(251,191,36,.14);border:1px solid rgba(251,191,36,.55)} .hmx-evb.wt small{color:#fde68a}',
      '.hmx-evb.ok{background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.55)} .hmx-evb.ok small{color:#a7f3d0}',
      '.hmx-evb > div{flex:1;min-width:0} .hmx-evb b{display:block;font-size:15px} .hmx-evb small{display:block;font-size:13px;overflow-wrap:anywhere}',
      '.hmx-evb button{flex:none;border:0;border-radius:99px;padding:8px 12px;background:#fff;color:#2a1660;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}',
      'html body .hmx-evb.hmx-evb > button:not(.x){color:#2a1660 !important;background:#fff !important;-webkit-text-fill-color:#2a1660 !important}',
      /* plus de messages privés entre membres : bouton Message retiré aussi de l’aperçu de son Spot */
      'html body #hmx-mpt .s2btn > div[role="button"]:not(:first-child):not(:last-child){display:none !important}',
      '.hmx-evb button.x{width:30px;height:30px;padding:0;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff}'
    ].join('');
    (document.head || document.documentElement).appendChild(es);
    var EM = '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>', OKI = '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>';
    var ssg = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, sss = function (k, v) { try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} };
    var lsg = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, lss = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
    document.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('#member-su-submit')) sss('hmx_su86', '1'); }, true);
    var lastSend = 0;
    var resend = function (u, out) {
      if (Date.now() - lastSend < 60000) { if (out) out.textContent = T('Patiente une minute avant de renvoyer l’e-mail.', 'Please wait a minute before resending the email.'); return; }
      lastSend = Date.now();
      try { u.sendEmailVerification().then(function () { var m = T('E-mail renvoyé. Regarde ta boîte de réception.', 'Email sent again. Check your inbox.'); if (out) out.textContent = m; else try { toast(m); } catch (e) {} }).catch(function () { var m = T('Envoi impossible pour le moment, réessaie plus tard.', 'Could not send right now, try again later.'); if (out) out.textContent = m; else try { toast(m); } catch (e) {} }); } catch (e) {}
    };
    var evOpen = function (u) {
      if (document.getElementById('hmx-evp')) return;
      var o = document.createElement('div'); o.id = 'hmx-evp'; o.setAttribute('role', 'dialog');
      o.innerHTML = '<div class="w"><div class="ic">' + SV(EM, '#f472b6', 44) + '</div><h1>' + T('Confirme ton e-mail', 'Confirm your email') + '</h1><p>' + T('Nous avons envoyé un lien de confirmation à', 'We sent a confirmation link to') + '<br><b>' + esc(u.email || '') + '</b><br>' + T('Ouvre l’e-mail et appuie sur le lien pour activer ton compte.', 'Open the email and tap the link to activate your account.') + '</p>' +
        '<div class="g"><div><i class="ok">✓</i>' + T('Compte créé', 'Account created') + '</div><div><i>2</i>' + T('Ouvre l’e-mail de HoneymoonCherry', 'Open the email from HoneymoonCherry') + '</div><div><i>3</i>' + T('Appuie sur le lien : ton e-mail est confirmé', 'Tap the link — your email is confirmed') + '</div></div>' +
        '<button type="button" class="b1">' + T('J’ai confirmé mon e-mail', 'I have confirmed my email') + '</button><button type="button" class="b2">' + T('Renvoyer l’e-mail', 'Resend the email') + '</button><div class="ms"></div><p class="sp">' + T('Pas dans ta boîte de réception ? Regarde dans les spams.', 'Not in your inbox? Check your spam folder.') + '</p></div>';
      document.body.appendChild(o);
      var ms = o.querySelector('.ms');
      o.querySelector('.b2').onclick = function () { resend(u, ms); };
      o.querySelector('.b1').onclick = function () {
        ms.textContent = '…';
        try { u.reload().then(function () { var cu = memberAuth.currentUser || u; if (cu.emailVerified) { o.remove(); sss('hmx_su86', null); go(); } else ms.textContent = T('Pas encore confirmé : appuie sur le lien dans l’e-mail, puis réessaie.', 'Not confirmed yet: tap the link in the email, then try again.'); }).catch(function () { ms.textContent = T('Vérification impossible, réessaie.', 'Could not check, try again.'); }); } catch (e) {}
      };
    };
    var reloaded = '';
    var evTick = function (u) {
      var k = 'hmx_evp_' + u.uid, kd = 'hmx_evok_' + u.uid;
      if (!u.emailVerified) {
        lss(k, '1');
        if (ssg('hmx_su86')) evOpen(u);
        if (reloaded !== u.uid) { reloaded = u.uid; try { u.reload().then(function () { go(); }).catch(function () {}); } catch (e) {} }
      } else { var p0 = document.getElementById('hmx-evp'); if (p0) p0.remove(); sss('hmx_su86', null); }
      var sc = document.querySelector('#hmx-mpt .fr > .sc'); if (!sc) return;
      var b = sc.querySelector(':scope > .hmx-evb'), want = !u.emailVerified ? 'wt' : (lsg(k) && !lsg(kd) ? 'ok' : '');
      var key = want + '|' + (FR() ? 'fr' : 'en');
      if (!want) { if (b) b.remove(); return; }
      if (b && b.getAttribute('data-k') === key) return;
      if (!b) { b = document.createElement('div'); sc.insertBefore(b, sc.firstChild); }
      b.className = 'hmx-evb ' + want; b.setAttribute('data-k', key);
      if (want === 'wt') {
        b.innerHTML = SV(EM, '#fbbf24', 26) + '<div><b>' + T('Confirme ton e-mail', 'Confirm your email') + '</b><small>' + T('Appuie sur le lien envoyé à ', 'Tap the link we sent to ') + esc(u.email || '') + '</small></div><button type="button">' + T('Renvoyer', 'Resend') + '</button>';
        b.querySelector('button').onclick = function () { resend(u, null); };
      } else {
        b.innerHTML = SV(OKI, '#34d399', 26) + '<div><b>' + T('E-mail confirmé', 'Email confirmed') + '</b><small>' + T('Ton compte est actif. Bienvenue !', 'Your account is active. Welcome!') + '</small></div><button type="button" class="x" aria-label="' + T('Fermer', 'Close') + '">✕</button>';
        b.querySelector('button').onclick = function () { lss(kd, '1'); b.remove(); };
      }
    };
    var tick = function () {
      menuTick();
      eyes();
      if (Q && !document.getElementById('member-su-username')) closeQ();
      var su = document.getElementById('member-su-username');
      if (su) {
        var body = document.getElementById('member-modal-body');
        if (body && !body.querySelector('.hmx-i86l')) { var h3 = body.querySelector('h3'); if (h3) { var im = document.createElement('img'); im.className = 'hmx-i86l'; im.src = '/hmx-salon-bonshommes.webp'; im.alt = 'HoneymoonCherry'; h3.parentNode.insertBefore(im, h3); } }
        if (!A.done && !Q && !su.__hmxQ86) { su.__hmxQ86 = 1; openQ(); }
      }
      var u = null; try { u = (typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous) ? memberAuth.currentUser : null; } catch (e) {}
      if (u) { saveA(u); bdTick(u); evTick(u); }
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    go();
  }

  /* v86z5 : teasers des créatrices (mobile) + langue dans le hero — validé le 21/12/2026. RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function teasers86Init() {
    if (!on('teasers86') || document.getElementById('hmx-tz86css')) return;
    var desk = false; try { desk = window.parent !== window && !!window.parent.document.getElementById('hm-right'); } catch (e) {}
    if (desk) return; /* sur ordi : teasers dans la colonne de droite (desktop.html) */
    /* v86z6 : MOBILE — teasers en colonne verticale à droite, alignés sur le haut du hero ; plus de bouton Teasers dans le header ; bouton de langue à sa place d'origine */
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var s = document.createElement('style'); s.id = 'hmx-tz86css';
    s.textContent = [
      '@media (max-width:1023px){',
      'html.hmx-tzr86 body #vitrine-shell#vitrine-shell#vitrine-shell main.hmx-ap-g.hmx-ap-g{position:relative !important;padding-right:106px !important}',
      'html body #vitrine-shell#vitrine-shell#vitrine-shell main.hmx-ap-g.hmx-ap-g > #hmx-tzc86#hmx-tzc86{display:flex !important;position:absolute !important;left:auto !important;right:14px !important;width:80px !important;margin:0 !important;grid-column:auto !important}',
      '#hmx-tzc86{position:absolute;right:14px;width:80px;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:8px;z-index:3}',
      '#hmx-tzc86::-webkit-scrollbar{display:none}',
      '.hmx-tzc{position:relative;flex:none;width:80px;border-radius:14px;overflow:hidden;aspect-ratio:9/16;background:#2a1660;border:1px solid rgba(255,255,255,.16);cursor:pointer;padding:0}',
      '.hmx-tzc video, .hmx-tzc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-tzc b{position:absolute;left:5px;right:5px;bottom:5px;font:700 10px Inter,system-ui,sans-serif;color:#fff;text-align:left;text-shadow:0 1px 6px rgba(0,0,0,.7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-tzc i{position:absolute;right:5px;top:5px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,.4);display:grid;place-items:center;font-style:normal;color:#fff;font-size:9px}',
      '.hmx-tzc.hmx-tze{cursor:default;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03));display:flex;align-items:center;justify-content:center;padding:6px}',
      '.hmx-tzc.hmx-tze span{font:600 10px/1.3 Inter,system-ui,sans-serif;color:#d8c8ff;text-align:center}',
      '}',
      '@media (min-width:1024px){#hmx-tzc86{display:none !important}}',
      /* v86z7 : MOBILE — CGU et liens dans le pied du menu ; retirés du bas de la page */
      'html body #vitrine-shell#vitrine-shell .vitrine-legal-row{display:none !important}',
      '#burger-panel .bs-bar.hmx-bl{flex-direction:column !important;align-items:center !important;gap:8px !important;height:auto !important;padding-bottom:16px !important}',
      '#burger-panel .hmx-bl86{text-align:center;line-height:2;padding:0 16px;font:500 12.5px Inter,system-ui,sans-serif;color:#c9b8f2}',
      '#burger-panel .hmx-bl86 button{background:none;border:0;padding:0 3px;color:#c9b8f2;font:inherit;cursor:pointer}',
      '#burger-panel .hmx-bl86 i{font-style:normal;opacity:.6}',
      '#burger-panel .hmx-bl86 .yr{display:block;margin-top:4px;font:800 11px Inter,system-ui,sans-serif;letter-spacing:.18em;color:#fff}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var list = function () { return (typeof roster !== 'undefined' && roster || []).filter(function (m) { return m && m.teaserUrl && m.teaserVisible; }); };
    var sig = '', lkSig = '';
    var legal = function () {
      var bar = document.querySelector('#burger-panel .bs-bar'), row = document.querySelector('#vitrine-shell .vitrine-legal-row'); if (!bar || !row) return;
      if (!bar.classList.contains('hmx-bl')) bar.classList.add('hmx-bl');
      var L = [].slice.call(row.querySelectorAll('.vitrine-legal-link'));
      var k = (FR() ? 'fr' : 'en') + '|' + L.map(function (b) { return (b.textContent || '').trim(); }).join('|');
      var box = bar.querySelector('.hmx-bl86');
      if (box && k === lkSig) return; lkSig = k;
      if (!box) { box = document.createElement('div'); box.className = 'hmx-bl86'; bar.appendChild(box); }
      box.textContent = '';
      L.forEach(function (b, i) { var t = (b.textContent || '').trim(); if (!t) return; if (box.childNodes.length) { var d = document.createElement('i'); d.textContent = ' · '; box.appendChild(d); } var x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.addEventListener('click', function () { try { if (typeof closeBurgerMenu === 'function') closeBurgerMenu(); } catch (e) {} try { b.click(); } catch (e) {} }); box.appendChild(x); });
      var yr = document.createElement('span'); yr.className = 'yr'; yr.textContent = 'HONEYMOONCHERRY 2026'; box.appendChild(yr);
    };
    var tick = function () {
      try { legal(); } catch (e) {}
      var main = document.querySelector('#vitrine-shell main.hmx-ap-g'), hero = main && main.querySelector(':scope > .hero.hmx-ah-h');
      var col = document.getElementById('hmx-tzc86');
      var MOB = window.innerWidth < 1024, L = MOB ? list() : [];
      if (!main || !hero || !MOB) { if (col) col.remove(); if (document.documentElement.classList.contains('hmx-tzr86')) { document.documentElement.classList.remove('hmx-tzr86'); try { window.dispatchEvent(new Event('resize')); } catch (e) {} } sig = ''; return; }
      if (!document.documentElement.classList.contains('hmx-tzr86')) { document.documentElement.classList.add('hmx-tzr86'); setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 50); }
      if (!col || col.parentNode !== main) { if (col) col.remove(); col = document.createElement('div'); col.id = 'hmx-tzc86'; col.setAttribute('aria-label', T('Teasers des créatrices', 'Creators’ teasers')); main.appendChild(col); sig = ''; }
      var k = (L.length ? L.map(function (m) { return m.id + ':' + m.teaserUrl; }).join(',') : 'vide') + '|' + (FR() ? 'fr' : 'en');
      if (k !== sig) {
        sig = k;
        col.innerHTML = !L.length ? ('<div class="hmx-tzc hmx-tze"><span>' + esc(T('Les teasers des créatrices arrivent bientôt', 'Creators’ teasers are coming soon')) + '</span></div><div class="hmx-tzc hmx-tze"></div><div class="hmx-tzc hmx-tze"></div>') : L.map(function (m) { var u = esc(m.teaserUrl); return '<button type="button" class="hmx-tzc" data-tz="' + esc(m.id) + '">' + (m.teaserType === 'photo' ? '<img src="' + u + '" alt="" loading="lazy">' : '<video src="' + u + '" muted playsinline loop autoplay preload="metadata"></video>') + '<i>▶</i><b>' + esc(m.name || '') + '</b></button>'; }).join('');
        col.querySelectorAll('.hmx-tzc').forEach(function (c) { c.onclick = function () { try { if (typeof openVitrine === 'function') openVitrine(c.getAttribute('data-tz')); } catch (e) {} }; });
      }
      var top = hero.offsetTop + 'px'; if (col.style.top !== top) col.style.top = top;
      var mh = Math.max(200, main.scrollHeight - hero.offsetTop - 70) + 'px'; if (col.style.maxHeight !== mh) col.style.maxHeight = mh;
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('resize', function () { try { tick(); } catch (e) {} });
    setInterval(function () { try { tick(); } catch (e) {} }, 2000);
    tick();
  }

  /* v86z10 : retours et changements de page fluides (validé par Michael le 21/12) */
  function nav86Init() {
    if (!on('nav86') || window.__hmxNav86) return; window.__hmxNav86 = 1;
    var H = document.documentElement;
    var ORDI = (function () { try { return window.top !== window && !!window.top.document.getElementById('hm-right'); } catch (e) { return false; } })();
    var s = document.createElement('style'); s.id = 'hmx-nav86css';
    s.textContent = 'html.hmx-nq86 #hm-loader{display:none !important}' +
      /* v86z13 : changement de page net — l’ancienne page ne s’efface plus en fondu par-dessus la nouvelle */
      /* v86z13 : la barre du haut de l’espace membre disparaît en même temps que l’espace (avant : elle restait sur l’accueil un instant) */
      'body:has(> #member-shell[style*="display: none"]) > #hm-mmenu-bar{display:none !important}' +
      /* v86z13 : pages nettes — plus de fondu ni de glissement à l’arrivée d’une page ou d’un onglet (ordi + mobile) */
      'html body .my-tab-panel.active, html body .tab-fade-in, html body #member-shell .tab-fade-in, html body #member-subtab-body.hm-sub-in, html body .hm-zone-in, html body #vitrine-room .my-tab-panel.active, html body #my-profile-body.hm-cview-section > .my-tab-panel.active, html body #vitrine-room.hm-portal-enter #vitrine-room-body > *, html body .hm-luxe-done > :not(.hm-luxe-ld), html body #vitrine-shell .hero > *{animation:none !important}' +
      'html.hmx-nt86 .modal-box, html.hmx-nt86 .modal-backdrop, html.hmx-nt86 .fullpage-modal, html.hmx-nt86 #creator-gate, html.hmx-nt86 #member-shell, html.hmx-nt86 #vitrine-shell, html.hmx-nt86 #my-profile-shell{transition:none !important;animation:none !important}';
    (document.head || H).appendChild(s);
    var qT = 0;
    /* pas d’écran de chargement pendant un retour ou un changement de menu */
    var quiet = function () { window.hmQuiet = true; H.classList.add('hmx-nq86'); H.classList.add('hmx-nt86'); clearTimeout(qT); qT = setTimeout(function () { window.hmQuiet = false; H.classList.remove('hmx-nq86'); H.classList.remove('hmx-nt86'); }, 1400); };
    var BACK = '.hmx-qbk, #member-login-back, #member-signup-back, #member-forgot-back-site, .hmx-cxbk, #show-agency-gate, #apply-back-btn, #faq-back-btn, #legal-back-btn';
    var MENU = '#burger-panel .bs-row, #burger-panel .bs-home, .member-tab, .my-tab-btn, #hmx-b86 button';
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest; if (!t) return;
      if (e.target.closest(BACK)) {
        quiet();
        /* mobile : retour au menu principal ; ordi : le menu est déjà à gauche */
        if (!ORDI) setTimeout(function () { try { if (typeof openBurgerMenu === 'function' && !document.getElementById('burger-panel').classList.contains('open')) openBurgerMenu(); } catch (er) {} }, 30);
        return;
      }
      if (e.target.closest(MENU)) { quiet(); }
    }, true);
    /* ordi : pas de menu burger dans le cadre (le menu est à gauche) */
    if (ORDI) {
      var ob = window.openBurgerMenu;
      if (typeof ob === 'function') window.openBurgerMenu = function () { try { if (typeof closeBurgerMenu === 'function') closeBurgerMenu(); } catch (e) {} };
    }
  }

  /* v86z14 : ORDI — pages de l’espace membre au modèle « Mes jours de live » (demandé par Michael le 21/12) :
     en-tête de page (retour, MON ESPACE, grand titre, phrase) à la place du petit profil en haut. Public Spot reste la page du profil. */
  function pagesM86Init() {
    if (!on('pagesM86') || window.__hmxPm86i) return;
    var ORDI = (function () { try { return window.top !== window && !!window.top.document.getElementById('hm-right'); } catch (e) { return false; } })();
    if (!ORDI) return; window.__hmxPm86i = 1;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var SUB = {
      'hmx-mt-studio': ['Les réglages de ton Spot, ta bio et tes infos.', 'Your Spot settings, your bio and your info.'],
      'hmx-mt-medias': ['Ta photo de profil, tes photos et tes reels.', 'Your profile photo, your photos and your reels.'],
      'member-tab-seducer': ['Ce que tu aimes, pour que les créatrices te connaissent.', 'What you like, so creators get to know you.'],
      'member-tab-messages': ['Tes conversations avec les créatrices.', 'Your conversations with the creators.'],
      'hmx-mt-rules': ['Les règles du site et tes droits.', 'The site rules and your rights.']
    };
    var M = 'html.hmx-o86d body #hmx-mpt#hmx-mpt.hmx-hf';
    var s = document.createElement('style'); s.id = 'hmx-pm86css';
    s.textContent = [
      M + ' > .hd{display:none !important}',
      M + ' > .fr{top:70px !important}',
      M + ' .fr .sc > .h1{font-size:0 !important;min-height:0 !important;justify-content:flex-end !important;margin-top:-6px !important}',
      M + ' .fr .sc > .h1 > .ic{display:none !important}',
      M + ' .fr .sc > .h1 > :not(.ic){font-size:14px !important}',
      M + ' .fr .sc > .h1:not(:has(> :not(.ic))){display:none !important}',
      '.hmx-pgm86{padding:8px 2px 14px;color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      '.hmx-pgm86 .bk{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);display:grid;place-items:center;padding:0;cursor:pointer;margin-bottom:14px}',
      '.hmx-pgm86 small{display:block;font:700 12px Inter,system-ui,sans-serif;letter-spacing:.06em;color:#c9b8f2}',
      '.hmx-pgm86 b{display:block;margin:2px 0 6px;font:800 32px/1.1 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em}',
      '.hmx-pgm86 p{margin:0;color:#d9ccf7;font-size:15px;line-height:1.45}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    /* pages d’information (FAQ, règles, textes légaux) : même modèle — fond violet, rond retour, titre en grand, cartes en verre (plus d’or) */
    var X = ['html.hmx-o86d body #faq-modal#faq-modal', 'html.hmx-o86d body #legal-modal#legal-modal'];
    var all = function (suf) { return X.map(function (x) { return x + suf; }).join(','); };
    var s2 = document.createElement('style'); s2.id = 'hmx-pi86css';
    s2.textContent = [
      all('') + '{background:linear-gradient(170deg,#3a1a86 0%,#27115f 48%,#160a38 100%) !important;color:#fff !important}',
      all(' .hmx-qhd') + '{background:transparent !important;border:0 !important;box-shadow:none !important}',
      all(' .modal-back-btn') + ',' + all(' .hmx-qbk') + '{font-size:0 !important;color:#fff !important;gap:0 !important}',
      all(' .modal-back-btn > span:not(.hmx-bk)') + ',' + all(' .hmx-qbk > span:not(.hmx-bk)') + '{display:none !important}',
      all(' .hmx-bk') + '{width:38px !important;height:38px !important;border-radius:50% !important;border:1px solid rgba(255,255,255,.22) !important;background:rgba(255,255,255,.1) !important;color:#fff !important;box-shadow:none !important}',
      all(' .hmx-qav') + '{display:none !important}',
      /* v86z24 : « Retour au site » visible sur les textes légaux (avant : bouton invisible sur ordinateur) */
      'html.hmx-o86d body #legal-modal#legal-modal #hmx-legal-site-btn#hmx-legal-site-btn{font-size:15px !important}',
      all(' .hmx-qeb') + '{color:#c9b8f2 !important;font:700 12px Inter,system-ui,sans-serif !important;letter-spacing:.06em !important;text-transform:uppercase !important}',
      all(' .hmx-qh2') + ',' + all(' #legal-modal-title') + '{color:#fff !important;font:800 32px/1.1 -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:-.02em !important}',
      all(' .faq-item') + ',' + all(' .hm-doc-rich li') + '{background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.14) !important;border-radius:20px !important;box-shadow:none !important}',
      all(' .faq-question') + ',' + all(' .hm-doc-rich h4') + '{color:#fff !important}',
      all(' .faq-answer') + ',' + all(' .hm-doc-rich') + ',' + all(' .hm-doc-rich p') + ',' + all(' .hm-doc-rich li') + ',' + all(' .hm-doc-version') + '{color:#d9ccf7 !important}',
      all(' .hm-doc-rich li::before') + '{background:rgba(255,255,255,.14) !important;color:#fff !important;border-color:rgba(255,255,255,.22) !important;box-shadow:none !important}',
      all(' .btn.btn-ghost') + '{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;border-radius:99px !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s2);
    var tick = function () {
      var m = document.getElementById('hmx-mpt'); if (!m || !m.classList.contains('hmx-hf')) return;
      var sc = m.querySelector('.fr .sc'); if (!sc) return;
      var act = document.querySelector('#hm-mmenu .member-tab.active, #hm-mmenu .member-tab.on'), id = act ? act.id : '';
      var h1 = sc.querySelector(':scope > .h1'), ttl = h1 ? [].filter.call(h1.childNodes, function (c) { return c.nodeType === 3; }).map(function (c) { return c.textContent; }).join(' ').trim() : (act ? (act.querySelector('.hmx-lbl86') || act).textContent.trim() : '');
      var sub = SUB[id] ? T(SUB[id][0], SUB[id][1]) : '';
      var h = sc.querySelector(':scope > .hmx-pgm86');
      var sig = id + '|' + ttl + '|' + sub + '|' + (FR() ? 'f' : 'e');
      if (h && h.__s === sig && h === sc.firstElementChild) return;
      if (!h) { h = document.createElement('div'); h.className = 'hmx-pgm86'; h.innerHTML = '<button type="button" class="bk"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><small></small><b></b><p></p>'; h.firstChild.onclick = function () { var sp = document.getElementById('hmx-mt-spot'); if (sp) sp.click(); }; }
      if (h !== sc.firstElementChild) sc.insertBefore(h, sc.firstChild);
      h.__s = sig; h.firstChild.setAttribute('aria-label', T('Retour', 'Back'));
      h.children[1].textContent = T('MON ESPACE', 'MY SPACE'); h.children[2].textContent = ttl; h.children[3].textContent = sub; h.children[3].style.display = sub ? '' : 'none';
    };
    /* posé dans la même image que la page (pas d’apparition en deux temps) */
    new MutationObserver(function () { try { tick(); } catch (e) {} }).observe(document.body, { childList: true, subtree: true });
    tick();
  }

  function start() {
    try { menu19Init(); } catch (e) {}
    try { actif36Init(); } catch (e) {}
    try { ord20Init(); } catch (e) {}
    try { membres24Init(); } catch (e) {}
    try { simple86Init(); } catch (e) {}
    try { simple86bInit(); } catch (e) {}
    try { barre86Init(); } catch (e) {}
    try { connexion86Init(); } catch (e) {}
    try { lot86oInit(); } catch (e) {}
    try { lot86sInit(); } catch (e) {}
    try { lot86vInit(); } catch (e) {}
    try { lot86wInit(); } catch (e) {}
    try { inscription86Init(); } catch (e) {}
    try { teasers86Init(); } catch (e) {}
    try { nav86Init(); } catch (e) {}
    try { pagesM86Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmMembres = { interrupteurs: SW, estBloque: on, version: '86z14' };
})();
