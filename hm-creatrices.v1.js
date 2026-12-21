/* RÈGLE OBLIGATOIRE : FORÇAGE DES MISES À JOUR AVANT CHAQUE LIVRAISON — monter version.json, var V, la redirection v, l'iframe v et le ?v= de TOUS les scripts. Aucune livraison sans forçage. */
/* HoneymoonCherry — PARTIE 3 — MENU DES CRÉATRICES (dashboard créatrice, toutes ses pages, connexion)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    ordiV23: { bloque: true, nom: 'v85m : ORDI — dashboard créatrice : l’ancienne page « Hello, … » ne réapparaît plus une fraction de seconde quand le tableau de bord se recharge (vu dans la vidéo du 18/12) — mobile inchangé' },
    dash86: { bloque: true, nom: 'v86p : MOBILE + ORDI (validé par Michael le 20/12, maquette C5) : menu « Mes jours de live / My live days » (planning affiché sur sa page) ; bouton rond LIVE avec croix dans Messages et le salon du tableau de bord ; cadre blanc « règle » retiré ; chaque page s’ouvre tout en haut. Retour arrière : bloque:false' },
    dash86q: { bloque: true, nom: 'v86q : MOBILE + ORDI (validé par Michael le 20/12, maquettes D4 D6 D7) : menu « Messages et salon » ; LIVE sous « Message all my fans » ; invitations PM à accepter ; liste « My private members » ; listes au design réseau social ; « Mes jours de live » en design Apple premium ; boutons Edit my info / Telegram en violet transparent. Retour arrière : bloque:false' },
    barre86s: { bloque: true, nom: 'v86s : MOBILE + ORDI (validé par Michael le 20/12) : barre du haut du tableau de bord créatrice comme celle des membres (boutons ronds Menu, langue, déconnexion). Retour arrière : bloque:false' },
    formCr86: { bloque: true, nom: 'v86z4 : MOBILE + ORDI (validé par Michael le 21/12) : connexion créatrice et formulaire « Devenir modèle » au design Apple des membres, pleine largeur du cadre sur ordi, œil du mot de passe (barré = caché). Textes et conditions inchangés. Retour arrière : bloque:false' },
    pages86: { bloque: true, nom: 'v86z14 : ORDI (demandé par Michael le 21/12) : pages du menu créatrice au modèle « Mes jours de live » (en-tête de page, contenu sur le fond), changement de page instantané. Retour arrière : bloque:false' },
    qcr86: { bloque: true, nom: 'v86z9 : MOBILE + ORDI (validé par Michael le 21/12) : 5 questions avant le formulaire « Devenir modèle » (date de naissance 18+, statut, découverte du site, sites de live, followers) + écran « Ramène ta communauté ici » ; la page Devenir modèle se ferme quand on change de page dans un menu. Retour arrière : bloque:false' },
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85m : ménage ORDI — dashboard créatrice caché le temps d'être habillé (plus de flash de l'ancienne page « Hello ») */
  function ord23Init() {
    if (!on('ordiV23') || window.__hmx23) return; window.__hmx23 = true;
    var s = document.createElement('style'); s.id = 'hmx-o23';
    s.textContent = '@media (min-width:1024px){html.hmx-rp23 #my-profile-body{visibility:hidden !important}}';
    (document.head || document.documentElement).appendChild(s);
    var H = document.documentElement, tk = 0;
    var raw = function () {
      var b = document.getElementById('my-profile-body'); if (!b) return false;
      var h = b.querySelector(':scope > div > h1.display'); if (!h) return false;
      var x = h; while (x && x !== b) { if (getComputedStyle(x).display === 'none') return false; x = x.parentElement; }
      return true;
    };
    var o = window.renderMyProfile; if (typeof o !== 'function') return;
    var w = function () {
      var dk = window.innerWidth >= 1024;
      if (dk) H.classList.add('hmx-rp23');
      var r; try { r = o.apply(this, arguments); } finally {
        if (dk) {
          var t0 = Date.now(), n = 0, my = ++tk;
          var f = function () { if (my !== tk) return; n++; if ((n > 1 && !raw()) || Date.now() - t0 > 700) { H.classList.remove('hmx-rp23'); return; } requestAnimationFrame(f); };
          requestAnimationFrame(f);
        }
      }
      return r;
    };
    for (var k in o) { try { w[k] = o[k]; } catch (e) {} }
    try { window.renderMyProfile = w; } catch (e) {}
  }

  /* v86p : tableau de bord créatrice (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function dash86Init() {
    if (!on('dash86') || document.getElementById('hmx-d86-css')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var G = 'linear-gradient(90deg,#ec4899,#8b5cf6)', SUB = '#c9b8f2';
    var myId = function () { var h = document.querySelector('[id^="popularity-hero-"]'); return h ? h.id.replace('popularity-hero-', '') : ''; };
    var s = document.createElement('style'); s.id = 'hmx-d86-css';
    s.textContent = [
      'html body #my-messages-zone .hmx-mrule{display:none !important}',
      '.hmx-lv86{position:absolute;right:14px;bottom:14px;z-index:5;width:58px;height:58px}',
      '.hmx-lv86 .b{width:58px;height:58px;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle at 35% 30%,#ff8fb0,#c01f3d);color:#fff;font:900 12px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;box-shadow:0 8px 22px rgba(192,31,61,.45)}',
      '.hmx-lv86 .x{position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.45);background:#2a1160;color:#fff;font:700 12px/1 Inter,system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
      '#my-tab-panel-messages.hmx-lvp86, #hmx-lg-dash.hmx-lvp86{position:relative !important;padding-bottom:84px !important}',
      '#hmx-pl86p{position:fixed;inset:0;z-index:2147482000;overflow:auto;background:linear-gradient(170deg,#4c2a9e,#2a1660);color:#fff;font-family:Inter,system-ui,sans-serif}',
      '#hmx-pl86p .hd{position:sticky;top:0;display:flex;align-items:center;gap:12px;height:64px;padding:0 16px;background:#3a1f80;border-bottom:1px solid rgba(255,255,255,.14);z-index:2}',
      '#hmx-pl86p .bk{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;font-size:18px;cursor:pointer}',
      '#hmx-pl86p .bd{max-width:560px;margin:0 auto;padding:18px 16px 40px}',
      '#hmx-pl86p .in{color:' + SUB + ';font-size:14px;line-height:1.55;margin:0 0 14px}',
      '#hmx-pl86p .f{display:grid;grid-template-columns:1fr 1fr;gap:10px;border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:14px;background:rgba(255,255,255,.05)}',
      '#hmx-pl86p .f label{display:grid;gap:6px;font:700 12px Inter,system-ui,sans-serif;color:' + SUB + '} #hmx-pl86p .f .w{grid-column:1 / -1}',
      '#hmx-pl86p input, #hmx-pl86p select{height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:#2a1660;color:#fff;padding:0 12px;font:500 15px Inter,system-ui,sans-serif;min-width:0;width:100%;box-sizing:border-box;color-scheme:dark}',
      '#hmx-pl86p .ck{grid-column:1 / -1;display:flex !important;grid-template-columns:none;align-items:center;gap:10px;font:600 14px Inter,system-ui,sans-serif;color:#fff !important} #hmx-pl86p .ck input{width:20px;height:20px}',
      '#hmx-pl86p .ad{grid-column:1 / -1;height:48px;border:0;border-radius:99px;background:' + G + ';color:#fff;font:800 15px Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-pl86p .k{font:800 11px Inter,system-ui,sans-serif;letter-spacing:.16em;color:#f0a4c8;margin:22px 0 10px}',
      '#hmx-pl86p .r{display:flex;align-items:center;gap:10px;background:#2a1660;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 12px;margin-bottom:8px;font-size:14px}',
      '#hmx-pl86p .r span{flex:1;min-width:0} #hmx-pl86p .r small{color:' + SUB + '} #hmx-pl86p .ok{color:#34d399;font-weight:800;font-size:12px}',
      '#hmx-pl86p .del{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:none;color:#fff;cursor:pointer}',
      '#hmx-pl86p .no{color:' + SUB + ';font-size:14px} #hmx-pl86p .st{min-height:20px;font-size:13px;color:#34d399;margin-top:8px}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var fmtD = function (d) { try { return new Date(d + 'T12:00:00').toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
    var L = null;
    var save = function (pg) {
      var id = myId(), st = pg.querySelector('.st');
      try {
        db.collection('profiles').doc(id).set({ liveSchedule: L }, { merge: true }).then(function () { st.textContent = T('Enregistré ✓', 'Saved ✓'); try { if (window.__hmxPlanCache) delete window.__hmxPlanCache[id]; } catch (e) {} })
          .catch(function () { st.style.color = '#fca5a5'; st.textContent = T('Échec de l’enregistrement.', 'Could not save.'); });
      } catch (e) { st.style.color = '#fca5a5'; st.textContent = T('Échec de l’enregistrement.', 'Could not save.'); }
    };
    var list = function (pg) {
      var now = new Date().toISOString().slice(0, 10), F = (L || []).filter(function (x) { return x && x.d >= now; }).sort(function (a, b) { return (a.d + a.a).localeCompare(b.d + b.a); });
      pg.querySelector('.ls').innerHTML = F.length ? F.map(function (x) { return '<div class="r"><span><b>' + esc(fmtD(x.d)) + '</b> · ' + esc(x.a) + (x.b ? ' – ' + esc(x.b) : '') + '<br><small>' + esc(x.p || '') + '</small> ' + (x.ok ? '<span class="ok">✓ ' + T('Confirmé', 'Confirmed') + '</span>' : '') + '</span><button type="button" class="del" data-i="' + L.indexOf(x) + '" aria-label="' + T('Supprimer', 'Delete') + '">✕</button></div>'; }).join('') : '<div class="no">' + T('Aucun live prévu pour le moment.', 'No live scheduled yet.') + '</div>';
      pg.querySelectorAll('.del').forEach(function (b) { b.onclick = function () { L.splice(+b.getAttribute('data-i'), 1); list(pg); save(pg); }; });
    };
    var openPl = function () {
      if (typeof window.__hmxPl86q === 'function') { try { window.__hmxPl86q(); return; } catch (e) {} }
      var o = document.getElementById('hmx-pl86p'); if (o) o.remove();
      o = document.createElement('div'); o.id = 'hmx-pl86p'; o.setAttribute('role', 'dialog');
      o.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">‹</button><b style="font-size:18px">📅 ' + T('Mes jours de live', 'My live days') + '</b></div><div class="bd">' +
        '<p class="in">' + T('Note ici tes prochains lives. Ils s’affichent sur ta page. Coche « Confirmé » quand tu es sûre d’être en live. En cas d’imprévu, préviens tes fans dans le chat du salon.', 'Write your next lives here. They show on your page. Tick “Confirmed” when you are sure to be live. If anything unexpected comes up, let your fans know in the lounge chat.') + '</p>' +
        '<div class="f"><label class="w">' + T('Date', 'Date') + '<input type="date" data-f="d"></label><label>' + T('De', 'From') + '<input type="time" data-f="a" value="21:00"></label><label>' + T('À', 'To') + '<input type="time" data-f="b" value="23:00"></label>' +
        '<label class="w">' + T('Plateforme', 'Platform') + '<select data-f="p"><option>Stripchat</option><option>BongaCams</option><option value="other">' + T('Autre', 'Other') + '</option></select></label>' +
        '<label class="ck"><input type="checkbox" data-f="ok">' + T('Confirmé', 'Confirmed') + '</label><button type="button" class="ad">' + T('Ajouter ce live', 'Add this live') + '</button></div>' +
        '<div class="st"></div><div class="k">' + T('MES PROCHAINS LIVES', 'MY NEXT LIVES') + '</div><div class="ls"><div class="no">…</div></div></div>';
      document.body.appendChild(o);
      o.querySelector('.bk').onclick = function () { o.remove(); };
      var q = function (f) { return o.querySelector('[data-f="' + f + '"]'); };
      q('d').value = new Date().toISOString().slice(0, 10);
      o.querySelector('.ad').onclick = function () {
        var d = q('d').value, a = q('a').value; if (!d || !a || L === null) return;
        var pv = q('p').value; L.push({ d: d, a: a, b: q('b').value || '', p: pv === 'other' ? T('Autre', 'Other') : pv, ok: !!q('ok').checked });
        list(o); save(o);
      };
      var id = myId();
      try { db.collection('profiles').doc(id).get().then(function (d) { L = ((d && d.exists && (d.data() || {}).liveSchedule) || []).slice(); list(o); }).catch(function () { L = []; list(o); }); } catch (e) { L = []; list(o); }
    };
    var ICO = '<span class="my-tab-icon"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></span>';
    var tick = function () {
      /* menu « Mes jours de live » juste après « Salon des fans » */
      var lgm = document.getElementById('hmx-lg-menu');
      if (lgm) {
        var nb = document.getElementById('hmx-pl86-menu');
        if (!nb) { nb = document.createElement('button'); nb.type = 'button'; nb.className = 'my-tab-btn'; nb.id = 'hmx-pl86-menu'; nb.onclick = function (e) { e.preventDefault(); openPl(); }; }
        if (nb.previousElementSibling !== lgm) lgm.after(nb);
        var k = FR() ? 'fr' : 'en'; if (nb.getAttribute('data-k') !== k) { nb.setAttribute('data-k', k); nb.innerHTML = ICO + T('Mes jours de live', 'My live days'); }
      }
      /* bouton rond LIVE + croix : Messages et salon du tableau de bord */
      var hide = false; try { hide = sessionStorage.getItem('hmx_lv86') === '1'; } catch (e) {}
      ['my-tab-panel-messages', 'hmx-lg-dash'].forEach(function (pid) {
        var p = document.getElementById(pid); if (!p) return;
        var w = p.querySelector(':scope > .hmx-lv86');
        if (hide) { if (w) w.remove(); if (p.classList.contains('hmx-lvp86')) p.classList.remove('hmx-lvp86'); return; }
        if (!p.classList.contains('hmx-lvp86')) p.classList.add('hmx-lvp86');
        if (!w) {
          w = document.createElement('div'); w.className = 'hmx-lv86';
          w.innerHTML = '<button type="button" class="b">LIVE</button><button type="button" class="x" aria-label="' + T('Fermer', 'Close') + '">✕</button>';
          w.querySelector('.x').onclick = function (e) { e.stopPropagation(); try { sessionStorage.setItem('hmx_lv86', '1'); } catch (er) {} go(); };
          w.querySelector('.b').onclick = function (e) { e.stopPropagation(); var id = myId(); try { if (id && typeof openVitrine === 'function') { openVitrine(id); setTimeout(function () { var t = document.querySelector('#vitrine-room-body [data-ig="lounge"]'); if (t) t.click(); }, 400); } } catch (er) {} };
          p.appendChild(w);
        }
        var bt = w.querySelector('.b'), tt = T('Ouvrir mon salon', 'Open my lounge'); if (bt.title !== tt) bt.title = tt;
      });
    };
    var tk = 0, go = function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); };
    new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
    /* chaque page du tableau de bord s'ouvre tout en haut ; le planning se ferme si on change de page */
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('.my-tab-btn'); if (!b) return;
      if (b.id !== 'hmx-pl86-menu') { ['hmx-pl86p', 'hmx-plq'].forEach(function (x) { var o = document.getElementById(x); if (o) o.remove(); }); }
      [0, 60, 160].forEach(function (d) { setTimeout(function () { try { window.scrollTo(0, 0); ['hm-cr-scroller', 'my-profile-shell', 'my-profile-body'].forEach(function (x) { var el = document.getElementById(x); if (el && el.scrollTop) el.scrollTop = 0; }); } catch (er) {} }, d); });
    }, true);
    go();
  }

  /* v86q : Messages et salon, invitations PM, planning premium, boutons violets (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function dash86qInit() {
    if (!on('dash86q') || document.getElementById('hmx-dq-css')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var BG = 'radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%)', G = 'linear-gradient(135deg,#f472b6,#a855f7 60%,#6366f1)', SUB = '#c9b8f2', GL = 'rgba(255,255,255,.08)', BR = '1px solid rgba(255,255,255,.14)';
    var myId = function () { var h = document.querySelector('[id^="popularity-hero-"]'); return h ? h.id.replace('popularity-hero-', '') : ''; };
    var Z = 'html body #my-messages-zone#my-messages-zone';
    var s = document.createElement('style'); s.id = 'hmx-dq-css';
    s.textContent = [
      /* boutons violets transparents */
      'html body #my-profile-body .hmx-dh-row > .hmx-dh-t.hmx-gld{background:rgba(139,92,246,.3) !important;border:1px solid rgba(196,167,255,.45) !important;color:#fff !important;box-shadow:none !important;text-shadow:none !important}',
      'html body #my-profile-body .hmx-dh-row > .hmx-dh-t.hmx-gld *{color:#fff !important}',
      /* Messages et salon */
      'html body #my-tab-panel-messages > .hmx-lv86{display:none !important}',
      'html body #my-tab-panel-messages.hmx-lvp86{padding-bottom:0 !important}',
      Z + '{display:flex !important;flex-direction:column !important}',
      Z + ' > .hmx-mbc{order:1 !important;border-radius:99px !important;background:' + G + ' !important}',
      Z + ' > .hmx-lvq{order:2;display:flex;justify-content:center;margin:12px 0 2px}',
      Z + ' > .hmx-ivq{order:3} ' + Z + ' > .hmx-pvh{order:4} ' + Z + ' > .hmx-pvl{order:5}',
      Z + ' > .hmx-msec{order:6 !important} ' + Z + ' > .conv-list-row.hmx-fanrow{order:7 !important} ' + Z + ' > .hmx-msec.o{order:8 !important} ' + Z + ' > .conv-list-row{order:9 !important}',
      Z + ' > .conv-list-row.hmx-pvr{display:none !important}',
      Z + ' > .gallery-empty{order:10}',
      '.hmx-lvq .w{position:relative;width:62px;height:62px}',
      '.hmx-lvq .b{width:62px;height:62px;border-radius:50%;border:0;background:radial-gradient(circle at 35% 30%,#ff8fb0,#d1214a);box-shadow:0 0 0 3px #fff,0 10px 26px rgba(209,33,74,.5);color:#fff;font:900 12px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer}',
      Z + ' .hmx-msec, ' + Z + ' > .hmx-pvh, .hmx-ivq .h{color:' + SUB + ' !important;font:600 13px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.06em !important;padding:18px 4px 8px !important;display:flex;justify-content:space-between}',
      '.hmx-ivq .c, ' + Z + ' > .hmx-pvl{background:' + GL + ';border:' + BR + ';border-radius:22px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);overflow:hidden}',
      '.hmx-ivq .r{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1)}',
      '.hmx-ivq .r:last-child{border:0}',
      '.hmx-ivq .t{flex:1;min-width:0;font-size:14px;color:#fff} .hmx-ivq .t small{display:block;color:' + SUB + ';font-size:12px}',
      '.hmx-ivq .ok{border:0;border-radius:99px;padding:9px 14px;background:#fff;color:#2a1660;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}',
      '.hmx-ivq .no{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;flex:none}',
      '.hmx-avq{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#3b1f86;border:2.5px solid #22104d;box-shadow:0 0 0 2.5px #f472b6;color:#fff;font:800 17px -apple-system,Inter,system-ui,sans-serif}',
      Z + ' > .hmx-pvl .pr{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:0;border-bottom:1px solid rgba(255,255,255,.1);background:none;color:#fff;text-align:left;cursor:pointer;font-family:inherit}',
      Z + ' > .hmx-pvl .pr:last-child{border:0}',
      Z + ' > .hmx-pvl .pr > span:not(.hmx-avq){flex:1;min-width:0} ' + Z + ' > .hmx-pvl .pr b{display:block;font-size:15px} ' + Z + ' > .hmx-pvl .pr small{display:block;color:' + SUB + ';font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      Z + ' > .hmx-pvl .pr em{font-style:normal;color:' + SUB + ';font-size:12px} ' + Z + ' > .hmx-pvl .pr i{display:block;width:9px;height:9px;border-radius:50%;background:#f472b6;margin:6px 0 0 auto}',
      Z + ' > .conv-list-row{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:18px !important;margin:0 0 6px !important;padding:12px 14px !important;box-shadow:none !important}',
      Z + ' > .conv-list-row .conv-list-avatar{box-shadow:0 0 0 2.5px #22104d,0 0 0 5px rgba(255,255,255,.25) !important}',
      Z + ' > .conv-list-row.hmx-fanrow .conv-list-avatar{box-shadow:0 0 0 2.5px #22104d,0 0 0 5px #f472b6 !important}',
      /* Mes jours de live : design premium */
      '#hmx-plq{position:fixed;inset:0;z-index:2147482000;overflow:auto;background:' + BG + ';color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      '#hmx-plq .w{max-width:520px;margin:0 auto;padding:14px 20px 40px}',
      '#hmx-plq .bk{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer}',
      '#hmx-plq .ey{color:' + SUB + ';font-size:13px;font-weight:600;margin-top:16px} #hmx-plq h1{margin:2px 0 6px;font:800 34px/1.1 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em}',
      '#hmx-plq .in{color:' + SUB + ';font-size:15px;margin:0 0 18px;line-height:1.45}',
      '#hmx-plq .g{background:' + GL + ';border:' + BR + ';border-radius:22px;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);overflow:hidden}',
      '#hmx-plq .ln{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}',
      '#hmx-plq .ln:last-child{border:0} #hmx-plq .ln.bl{display:block}',
      '#hmx-plq input[type=date], #hmx-plq input[type=time]{background:transparent;border:0;color:#fff;font:700 16px -apple-system,Inter,system-ui,sans-serif;text-align:right;color-scheme:dark;min-width:0}',
      '#hmx-plq input.lk{display:block;width:100%;box-sizing:border-box;margin-top:10px;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.25);color:#fff;padding:0 14px;font:500 15px -apple-system,Inter,system-ui,sans-serif}',
      '#hmx-plq input.lk::placeholder{color:' + SUB + '}',
      '#hmx-plq .seg{display:flex;background:rgba(0,0,0,.25);border-radius:12px;padding:3px;margin-top:10px}',
      '#hmx-plq .seg button{flex:1;border:0;background:none;color:#fff;padding:9px 0;border-radius:10px;font:700 14px -apple-system,Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-plq .seg button.on{background:rgba(255,255,255,.92);color:#2a1660}',
      '#hmx-plq .sw{position:relative;width:52px;height:32px;border-radius:99px;border:0;background:rgba(255,255,255,.2);cursor:pointer;flex:none;transition:background .2s}',
      '#hmx-plq .sw i{position:absolute;left:2px;top:2px;width:28px;height:28px;border-radius:50%;background:#fff;transition:left .2s}',
      '#hmx-plq .sw.on{background:#34c759} #hmx-plq .sw.on i{left:22px}',
      '#hmx-plq .ad{width:100%;margin-top:16px;border:0;border-radius:99px;padding:14px;background:#fff;color:#2a1660;font:700 16px -apple-system,Inter,system-ui,sans-serif;cursor:pointer}',
      '#hmx-plq .st{min-height:18px;font-size:13px;color:#34d399;margin-top:8px;text-align:center}',
      '#hmx-plq .cap{color:' + SUB + ';font-size:13px;font-weight:600;margin:22px 0 8px}',
      '#hmx-plq .ln small{display:block;color:' + SUB + ';font-size:13px;font-weight:500}',
      '#hmx-plq .ok{color:#34d399;font-size:13px;font-weight:700;white-space:nowrap} #hmx-plq .pn{color:' + SUB + ';font-size:13px;font-weight:700;white-space:nowrap}',
      '#hmx-plq .del{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;cursor:pointer}',
      '#hmx-plq .em{padding:16px;color:' + SUB + ';font-size:15px}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);

    /* --- Mes jours de live (design premium) --- */
    var fmtD = function (d) { try { return new Date(d + 'T12:00:00').toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
    window.__hmxPl86q = function () {
      var L = null, o = document.getElementById('hmx-plq'); if (o) o.remove();
      var old = document.getElementById('hmx-pl86p'); if (old) old.remove();
      o = document.createElement('div'); o.id = 'hmx-plq'; o.setAttribute('role', 'dialog');
      var okv = false;
      o.innerHTML = '<div class="w"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">‹</button><div class="ey">' + T('ESPACE CRÉATRICE', 'CREATOR SPACE') + '</div><h1>' + T('Mes jours de live', 'My live days') + '</h1><p class="in">' + T('Tes fans voient ce planning sur ta page. En cas d’imprévu, préviens-les dans le chat du salon.', 'Your fans see this schedule on your page. If anything unexpected comes up, let them know in the lounge chat.') + '</p>' +
        '<div class="g"><label class="ln"><span>' + T('Date', 'Date') + '</span><input type="date" data-f="d"></label><label class="ln"><span>' + T('De', 'From') + '</span><input type="time" data-f="a" value="21:00"></label><label class="ln"><span>' + T('À', 'To') + '</span><input type="time" data-f="b" value="23:00"></label>' +
        '<div class="ln bl"><div>' + T('Lien de mon live', 'Link to my live') + '</div><input type="url" inputmode="url" data-f="u" maxlength="300" placeholder="https://…" class="lk"><small style="margin-top:6px">' + T('TikTok, Instagram, YouTube, Stripchat, BongaCams ou autre.', 'TikTok, Instagram, YouTube, Stripchat, BongaCams or other.') + '</small></div>' +
        '<div class="ln"><span>' + T('Confirmé', 'Confirmed') + '</span><button type="button" class="sw" aria-label="' + T('Confirmé', 'Confirmed') + '"><i></i></button></div></div>' +
        '<button type="button" class="ad">' + T('Ajouter ce live', 'Add this live') + '</button><div class="st"></div><div class="cap">' + T('À VENIR', 'UPCOMING') + '</div><div class="g ls"><div class="em">…</div></div></div>';
      document.body.appendChild(o);
      var q = function (f) { return o.querySelector('[data-f="' + f + '"]'); };
      q('d').value = new Date().toISOString().slice(0, 10);
      o.querySelector('.bk').onclick = function () { o.remove(); };
      var sw = o.querySelector('.sw'); sw.onclick = function () { okv = !okv; sw.classList.toggle('on', okv); };
      var st = o.querySelector('.st');
      var save = function () {
        var id = myId();
        try { db.collection('profiles').doc(id).set({ liveSchedule: L }, { merge: true }).then(function () { st.style.color = '#34d399'; st.textContent = T('Enregistré ✓', 'Saved ✓'); try { if (window.__hmxPlanCache) delete window.__hmxPlanCache[id]; } catch (e) {} }).catch(function () { st.style.color = '#fca5a5'; st.textContent = T('Échec de l’enregistrement.', 'Could not save.'); }); } catch (e) { st.style.color = '#fca5a5'; st.textContent = T('Échec de l’enregistrement.', 'Could not save.'); }
      };
      var list = function () {
        var now = new Date().toISOString().slice(0, 10), F = (L || []).filter(function (x) { return x && x.d >= now; }).sort(function (a, b) { return (a.d + a.a).localeCompare(b.d + b.a); });
        var box = o.querySelector('.ls');
        box.innerHTML = F.length ? F.map(function (x) { return '<div class="ln"><div style="flex:1;min-width:0"><b>' + esc(fmtD(x.d)) + ' · ' + esc(x.a) + (x.b ? '–' + esc(x.b) : '') + '</b><small>' + esc(x.p || '') + (x.u ? ' · ' + esc(String(x.u).replace(/^https:\/\//i, '').slice(0, 40)) : '') + '</small></div>' + (x.ok ? '<span class="ok">✓ ' + T('Confirmé', 'Confirmed') + '</span>' : '<span class="pn">' + T('Prévu', 'Planned') + '</span>') + '<button type="button" class="del" data-i="' + L.indexOf(x) + '" aria-label="' + T('Supprimer', 'Delete') + '">✕</button></div>'; }).join('') : '<div class="em">' + T('Aucun live prévu pour le moment.', 'No live scheduled yet.') + '</div>';
        box.querySelectorAll('.del').forEach(function (b) { b.onclick = function () { L.splice(+b.getAttribute('data-i'), 1); list(); save(); }; });
      };
      o.querySelector('.ad').onclick = function () {
        var d = q('d').value, a = q('a').value; if (!d || !a || L === null) return;
        var u = String(q('u').value || '').trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; u = u.replace(/^http:\/\//i, 'https://');
        if (!/^https:\/\/[^\s<>"'`]{4,300}$/i.test(u)) { st.style.color = '#fca5a5'; st.textContent = T('Mets le lien de ton live (https://…).', 'Add the link to your live (https://…).'); q('u').focus(); return; }
        var hn = ''; try { hn = new URL(u).hostname.replace(/^www\./i, '').toLowerCase(); } catch (e) { hn = ''; }
        var NM = [['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['youtu.be', 'YouTube'], ['stripchat', 'Stripchat'], ['bongacams', 'BongaCams']];
        var pn = ''; NM.forEach(function (n) { if (!pn && hn.indexOf(n[0]) >= 0) pn = n[1]; }); if (!pn) pn = hn || T('Autre', 'Other');
        L.push({ d: d, a: a, b: q('b').value || '', u: u, p: pn, ok: okv }); q('u').value = '';
        list(); save();
      };
      try { db.collection('profiles').doc(myId()).get().then(function (d) { L = ((d && d.exists && (d.data() || {}).liveSchedule) || []).slice(); list(); }).catch(function () { L = []; list(); }); } catch (e) { L = []; list(); }
    };

    /* --- invitations PM (lues avec la connexion créatrice) --- */
    var INV = [], ACC = {}, wId = '', un = null;
    var watch = function () {
      var id = myId(); if (!id || id === wId) return; wId = id; if (un) { try { un(); } catch (e) {} un = null; }
      try {
        un = db.collection('pmInvites').where('creatorId', '==', id).onSnapshot(function (q) {
          INV = []; ACC = {};
          (q && q.docs || []).forEach(function (d) { var x = d.data() || {}; x._id = d.id; if (x.status === 'pending') INV.push(x); else if (x.status === 'accepted') ACC[x.memberUid] = x; });
          go(true);
        }, function () {});
      } catch (e) {}
    };
    var setInv = function (x, stv) { try { db.collection('pmInvites').doc(x._id).update({ status: stv, answeredAt: firebase.firestore.FieldValue.serverTimestamp() }).catch(function () { try { toast(T('Action impossible pour le moment.', 'Not possible right now.')); } catch (e) {} }); } catch (e) {} };
    var openPv = function (uid, nm) {
      var id = myId(), m = (typeof roster !== 'undefined' && roster || []).find(function (r) { return r && r.id === id; }) || {};
      try { openChat({ profileId: id, viewerType: 'creator', memberUid: uid, memberUsername: nm || '', creatorName: m.name || '', otherName: nm || '' }); } catch (e) {}
    };
    var lastK = '';
    var tick = function (force) {
      /* nom du menu : Messages et salon */
      var mb = document.getElementById('my-tab-btn-messages');
      if (mb) {
        var lbl = T('Messages et salon', 'Messages & lounge');
        var sp = mb.querySelector(':scope > .hmx-lbl86');
        Array.prototype.forEach.call(mb.childNodes, function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) n.nodeValue = ''; });
        if (!sp) { sp = document.createElement('span'); sp.className = 'hmx-lbl86'; var bd = mb.querySelector('.creator-msg-badge'); mb.insertBefore(sp, bd || null); }
        if (sp.textContent !== lbl) sp.textContent = lbl;
      }
      var ph = document.querySelector('#my-tab-panel-messages h2.display');
      if (ph) { var pt = T('Messages et salon', 'Messages & lounge'); if (ph.textContent !== pt) ph.textContent = pt; }
      var z = document.getElementById('my-messages-zone'); if (!z) return;
      watch();
      /* LIVE sous « Message all my fans » — v86z19 : croix retirée (demande de Prince), le LIVE reste toujours affiché */
      var lv = z.querySelector(':scope > .hmx-lvq');
      if (!lv) {
        lv = document.createElement('div'); lv.className = 'hmx-lvq';
        lv.innerHTML = '<div class="w"><button type="button" class="b">LIVE</button></div>';
        lv.querySelector('.b').onclick = function (e) { e.stopPropagation(); var id = myId(); try { if (id && typeof openVitrine === 'function') { openVitrine(id); setTimeout(function () { var t = document.querySelector('#vitrine-room-body [data-ig="lounge"]'); if (t) t.click(); }, 400); } } catch (er) {} };
        z.appendChild(lv);
      }
      /* invitations + mes membres privés */
      var rows = z.querySelectorAll(':scope > .conv-list-row');
      var key = FR() + '|' + INV.map(function (x) { return x._id; }).join(',') + '|' + Object.keys(ACC).join(',') + '|' + rows.length;
      var iv = z.querySelector(':scope > .hmx-ivq'), pvh = z.querySelector(':scope > .hmx-pvh'), pvl = z.querySelector(':scope > .hmx-pvl');
      if (!force && key === lastK && (iv || !INV.length) && (pvl || !Object.keys(ACC).length)) return;
      lastK = key;
      if (iv) iv.remove(); if (pvh) pvh.remove(); if (pvl) pvl.remove();
      if (INV.length) {
        iv = document.createElement('div'); iv.className = 'hmx-ivq';
        iv.innerHTML = '<div class="h">' + T('INVITATIONS', 'INVITATIONS') + '<small>' + INV.length + '</small></div><div class="c">' + INV.map(function (x, i) { var n = esc(x.memberName || T('Membre', 'Member')); return '<div class="r"><span class="hmx-avq">' + esc(String(x.memberName || '?').charAt(0).toUpperCase()) + '</span><div class="t">' + (FR() ? '<b>' + n + '</b> veut te parler en privé' : '<b>' + n + '</b> wants to talk to you in private') + '</div><button type="button" class="ok" data-i="' + i + '">' + T('Accepter', 'Accept') + '</button><button type="button" class="no" data-n="' + i + '" aria-label="' + T('Refuser', 'Decline') + '">✕</button></div>'; }).join('') + '</div>';
        iv.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { setInv(INV[+b.getAttribute('data-i')], 'accepted'); }; });
        iv.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { setInv(INV[+b.getAttribute('data-n')], 'declined'); }; });
        z.appendChild(iv);
      }
      var uids = Object.keys(ACC);
      Array.prototype.forEach.call(rows, function (r) { var on1 = !!ACC[r.getAttribute('data-uid')]; if (r.classList.contains('hmx-pvr') !== on1) r.classList.toggle('hmx-pvr', on1); });
      if (uids.length) {
        pvh = document.createElement('div'); pvh.className = 'hmx-pvh'; pvh.innerHTML = T('MES MEMBRES PRIVÉS', 'MY PRIVATE MEMBERS') + '<small>' + uids.length + '</small>';
        pvl = document.createElement('div'); pvl.className = 'hmx-pvl';
        pvl.innerHTML = uids.map(function (u) {
          var r = z.querySelector(':scope > .conv-list-row[data-uid="' + u + '"]'), x = ACC[u];
          var nm = x.memberName || (r && r.querySelector('.conv-list-name') ? r.querySelector('.conv-list-name').firstChild.textContent.trim() : '') || T('Membre', 'Member');
          var last = r ? (r.querySelector('.conv-list-preview, .conv-list-last, .conv-list-body > span:last-child') || {}).textContent || '' : T('Invitation acceptée · écris-lui', 'Invitation accepted · write to them');
          var unr = r && r.querySelector('.conv-list-unread, .conv-unread-badge');
          return '<button type="button" class="pr" data-u="' + esc(u) + '" data-nm="' + esc(nm) + '"><span class="hmx-avq">' + esc(String(nm).charAt(0).toUpperCase()) + '</span><span><b>' + esc(nm) + '</b><small>' + esc(String(last).trim().slice(0, 90)) + '</small></span>' + (unr ? '<i></i>' : '') + '</button>';
        }).join('');
        pvl.querySelectorAll('.pr').forEach(function (b) { b.onclick = function () { var u = b.getAttribute('data-u'), r = z.querySelector(':scope > .conv-list-row[data-uid="' + u + '"]'); if (r) r.click(); else openPv(u, b.getAttribute('data-nm')); }; });
        z.appendChild(pvh); z.appendChild(pvl);
      }
    };
    var tk = 0, fz = false, go = function (f) { if (f) fz = true; if (tk) return; tk = requestAnimationFrame(function () { tk = 0; var ff = fz; fz = false; try { tick(ff); } catch (e) {} }); };
    new MutationObserver(function () { go(false); }).observe(document.documentElement, { childList: true, subtree: true });
    go(true);
  }

  /* v86s : barre du haut créatrice comme celle des membres (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function barre86sInit() {
    if (!on('barre86s') || document.getElementById('hmx-b86s')) return;
    var B = 'html body #my-profile-shell#my-profile-shell .topbar';
    var GL = 'background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important;border-radius:999px !important';
    var LO = "url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4%27/%3E%3Cpath d=%27M10 16l-4-4 4-4M6 12h9%27/%3E%3C/svg%3E\")";
    var s = document.createElement('style'); s.id = 'hmx-b86s';
    s.textContent = [
      B + '{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:flex-start !important;gap:8px !important}',
      B + ' > .hmx-cb{flex:0 0 100% !important}',
      B + ' #hm-cmenu-open{width:40px !important;min-width:40px !important;height:40px !important;padding:0 !important;flex:none !important;justify-content:center !important;' + GL + '}',
      B + ' #hm-cmenu-open .hm-smenu-word, ' + B + ' #hm-cmenu-open .hm-smenu-cur{display:none !important}',
      B + ' .hm-lang-pill{height:36px !important;padding:0 9px !important;font-size:12.5px !important;' + GL + '}',
      B + ' .hm-lang-pill .hm-lang-chev{display:none !important}',
      B + ' .lang-group, ' + B + ' .right{margin:0 !important;flex:none !important}',
      B + ' > *, ' + B + ' .right > *{margin-left:0 !important;margin-right:0 !important;flex-grow:0 !important}',
      B + ' .right{display:flex !important;align-items:center !important;gap:8px !important;margin-left:0 !important;justify-content:flex-start !important;width:auto !important}',
      B + ' #creator-logout{width:36px !important;min-width:36px !important;height:36px !important;padding:0 !important;font-size:0 !important;' + GL + ';background-image:' + LO + ' !important;background-repeat:no-repeat !important;background-position:center !important;background-size:18px 18px !important}',
      B + ' #creator-logout *{display:none !important}',
      /* v86u : menu « Salon des fans / Fan lounge » retiré (caché, pas supprimé) — ordi + mobile */
      'html body #hmx-lg-menu#hmx-lg-menu{display:none !important}',
      /* v86w : sans la liste des plateformes sous le lien */
      'html body #hmx-plq .ln.bl > small{display:none !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }

  /* v86z4 : connexion créatrice + formulaire Devenir modèle, design Apple comme les membres (validé le 21/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function formCr86Init() {
    if (!on('formCr86') || document.getElementById('hmx-fc86')) return;
    var BG = 'radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%)', SUB = '#c9b8f2', GL = 'rgba(255,255,255,.08)', BR = '1px solid rgba(255,255,255,.14)';
    var CK = "url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%273%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12.5l4.5 4.5L19 7.5%27/%3E%3C/svg%3E\")";
    var GB = 'background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important;color:#fff !important;box-shadow:none !important';
    var INP = 'background-color:rgba(0,0,0,.22) !important;border:1px solid rgba(255,255,255,.16) !important;border-radius:14px !important;color:#fff !important;box-shadow:none !important;font:500 16px -apple-system,Inter,system-ui,sans-serif !important';
    var CG = 'html body #creator-gate#creator-gate', AP = 'html body #apply-modal#apply-modal';
    var s = document.createElement('style'); s.id = 'hmx-fc86';
    s.textContent = [
      /* connexion créatrice */
      CG + ', ' + CG + ' #creator-login-view{background:' + BG + ' !important;color:#fff !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      CG + ' #creator-login-view{max-width:none !important;width:100% !important;box-sizing:border-box !important;border:0 !important;border-radius:0 !important;box-shadow:none !important}',
      CG + ' .hmx-cxtop, ' + CG + ' .hmx-cxhd{background:transparent !important;border:0 !important;box-shadow:none !important}',
      CG + ' .hmx-cxbk .b, ' + CG + ' .hmx-cxpb{' + GB + '}',
      CG + ' .hmx-cxhero .av{background:url(/hmx-salon-bonshommes.webp) center/contain no-repeat !important;border:0 !important;box-shadow:none !important;border-radius:0 !important}',
      CG + ' .hmx-cxhero .av > *{display:none !important}',
      CG + ' .hmx-cxhero .eb{color:' + SUB + ' !important;font:600 13px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.02em !important}',
      CG + ' .hmx-cxhero .h2{font:800 28px/1.1 -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:-.02em !important;color:#fff !important}',
      CG + ' .hmx-cxchip{background:none !important;border:0 !important;padding:0 !important;color:' + SUB + ' !important;justify-content:flex-start !important;font:600 14px Inter,system-ui,sans-serif !important}',
      CG + ' .hmx-cxcard{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;box-shadow:none !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      CG + ' .hmx-cxlb{color:' + SUB + ' !important;font:600 12px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.02em !important;text-transform:none !important}',
      CG + ' input::placeholder{color:#8f7fb8 !important}',
      CG + ' .hmx-cpb{' + GB + ';border-radius:99px !important}',
      CG + ' .hmx-cxnote{color:' + SUB + ' !important}',
      CG + ' #creator-submit#creator-submit#creator-submit{background:#fff !important;background-image:none !important;color:#2a1660 !important;border:0 !important;border-radius:99px !important;height:52px !important;box-shadow:none !important;font:700 16px -apple-system,Inter,system-ui,sans-serif !important}',
      CG + ' #creator-submit *{color:#2a1660 !important}',
      CG + ' #creator-forgot-link, ' + CG + ' #creator-forgot-link *{color:#fff !important}',
      CG + ' #show-creator-signup, ' + CG + ' #show-creator-signup *{color:#fff !important} ' + CG + ' .hmx-cxpre{color:' + SUB + ' !important}',
      CG + ' .hmx-csec{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;box-shadow:none !important}',
      /* formulaire Devenir modèle */
      AP + '{background:' + BG + ' !important;color:#fff !important;max-width:none !important;width:100% !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      AP + ' .hmx-qhd{background:transparent !important;border:0 !important;box-shadow:none !important}',
      AP + ' #apply-back-btn, ' + AP + ' #apply-back-btn *{color:#fff !important} ' + AP + ' #apply-back-btn .hmx-bk{' + GB + '}',
      AP + ' .hmx-qhero .hmx-qav{background:url(/hmx-salon-bonshommes.webp) center/contain no-repeat !important;border:0 !important;box-shadow:none !important;border-radius:0 !important}',
      AP + ' .hmx-qhero .hmx-qav > *{display:none !important}',
      AP + ' .hmx-qeb{color:' + SUB + ' !important;font:600 13px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.02em !important}',
      AP + ' .hmx-qh2{font:800 23px/1.15 -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:-.02em !important;color:#fff !important}',
      AP + ' #apply-modal-body{max-width:none !important;width:100% !important;box-sizing:border-box !important}',
      AP + ' #apply-modal-body p, ' + AP + ' #apply-modal-body p *{color:' + SUB + ' !important}',
      AP + ' #apply-modal-body > p:first-child, ' + AP + ' #apply-modal-body > p:first-child *{color:#fff !important}',
      AP + ' .hmx-qfc{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;box-shadow:none !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      AP + ' label{color:' + SUB + ' !important;font:600 12px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.02em !important;text-transform:none !important}',
      AP + ' input:not([type=checkbox]), ' + AP + ' textarea{' + INP + '}',
      AP + ' input::placeholder, ' + AP + ' textarea::placeholder{color:#8f7fb8 !important}',
      AP + ' .apply-toggle-row button{' + GB + ';border-radius:99px !important;background-image:none !important}',
      AP + ' .apply-toggle-row button.active{background:#fff !important;color:#2a1660 !important;border-color:#fff !important}',
      AP + ' .apply-legal-box{background:' + GL + ' !important;border:' + BR + ' !important;border-radius:22px !important;box-shadow:none !important;color:#fff !important}',
      AP + ' .apply-legal-box *{color:#fff !important}',
      AP + ' .member-check-row, ' + AP + ' .member-check-row *{color:#fff !important}',
      AP + ' input[type=checkbox]{-webkit-appearance:none !important;appearance:none !important;width:22px !important;height:22px !important;border:1.5px solid rgba(255,255,255,.6) !important;background-color:transparent !important;background-image:none !important;border-radius:7px !important;cursor:pointer !important}',
      AP + ' input[type=checkbox]:checked{background-color:#a855f7 !important;border-color:#a855f7 !important;background-image:' + CK + ' !important;background-position:center !important;background-repeat:no-repeat !important;background-size:16px 16px !important}',
      AP + ' button[role=checkbox]{border:1.5px solid rgba(255,255,255,.6) !important;border-radius:7px !important;background:transparent !important;color:#fff !important}',
      AP + ' button[role=checkbox][aria-checked=true]{background:#a855f7 !important;border-color:#a855f7 !important;color:#fff !important}',
      AP + ' #apply-cancel{' + GB + ';border-radius:99px !important;background-image:none !important}',
      AP + ' #apply-send#apply-send#apply-send{background:#fff !important;background-image:none !important;color:#2a1660 !important;border:0 !important;border-radius:99px !important;box-shadow:none !important;font:700 16px -apple-system,Inter,system-ui,sans-serif !important}',
      AP + ' #apply-send *{color:#2a1660 !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var SV = function (d) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var EYE_O = SV('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');
    var EYE_X = SV('<path d="M2 12s3.5-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.5 7-10 7c-2 0-3.8-.7-5.2-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>');
    var tick = function () {
      /* œil : barré = mot de passe caché, ouvert = visible */
      var inp = document.getElementById('creator-pass');
      if (inp) {
        var w = inp.closest('.member-pass-wrap') || inp.parentNode;
        w.querySelectorAll('.member-eye-toggle').forEach(function (b) {
          if (getComputedStyle(b).display === 'none') return;
          var st = inp.type === 'password' ? 'x' : 'o';
          if (b.getAttribute('data-e86') !== st) { b.setAttribute('data-e86', st); b.innerHTML = st === 'x' ? EYE_X : EYE_O; }
          if (!b.__hmxE86) { b.__hmxE86 = 1; b.addEventListener('click', function () { setTimeout(function () { b.removeAttribute('data-e86'); tick(); }, 0); }); }
        });
      }
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true });
    tick();
  }
  /* v86z9 : 5 questions avant le formulaire « Devenir modèle » + écran « Ramène ta communauté ici » ; la page Devenir modèle se ferme quand on change de page dans un menu — validé par Michael le 21/12 */
  function qcr86Init() {
    if (!on('qcr86') || document.getElementById('hmx-qc86css')) return;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var SV = function (d, c, w) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var BG = 'radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%)', SUB = '#c9b8f2', GL = 'rgba(255,255,255,.08)', BR = '1px solid rgba(255,255,255,.14)', X = '#hmx-qc86';
    var s = document.createElement('style'); s.id = 'hmx-qc86css';
    s.textContent = [
      X + '{position:fixed;inset:0;z-index:2147482500;overflow:auto;background:' + BG + ';color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      X + ' .w{max-width:560px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;padding:14px 22px 22px;box-sizing:border-box}',
      X + ' .tp{display:flex;align-items:center;gap:12px}',
      X + ' .bk{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}',
      X + ' .pg{flex:1;display:flex;gap:6px} ' + X + ' .pg i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.2)} ' + X + ' .pg i.on{background:#fff}',
      X + ' .nb{color:' + SUB + ';font-size:13px;font-weight:600}',
      X + ' .ey{color:' + SUB + ';font-size:13px;font-weight:600;margin-top:22px} ' + X + ' h1{margin:2px 0 6px;font:800 28px/1.12 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em}',
      X + ' .sb{color:' + SUB + ';font-size:15px;margin:0 0 18px;line-height:1.45}',
      X + ' .g{background:' + GL + ';border:' + BR + ';border-radius:22px;overflow:hidden}',
      X + ' .ln{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}',
      X + ' .ln:last-child{border:0} ' + X + ' .ln > span{width:70px;color:' + SUB + '}',
      X + ' select{flex:1;background:transparent;border:0;color:#fff;font:700 16px -apple-system,Inter,system-ui,sans-serif;color-scheme:dark;min-width:0}',
      X + ' .ag{margin-top:14px;padding:14px 16px;display:flex;gap:12px;align-items:center;font-size:14px} ' + X + ' .ag.no{color:#fca5a5}',
      X + ' .ch{display:flex;flex-wrap:wrap;gap:10px} ' + X + ' .ch.col{flex-direction:column}',
      X + ' .ch button{display:inline-flex;align-items:center;gap:8px;border-radius:99px;padding:11px 16px;font:600 15px -apple-system,Inter,system-ui,sans-serif;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;cursor:pointer;text-align:left}',
      X + ' .ch button.on{background:#fff;color:#2a1660;border-color:#fff}',
      X + ' .ot{margin-top:12px;padding:10px 16px} ' + X + ' .ot small{display:block;color:' + SUB + ';font-size:13px}',
      X + ' .ot input{width:100%;box-sizing:border-box;margin-top:4px;background:transparent;border:0;outline:0;color:#fff;font:500 15px -apple-system,Inter,system-ui,sans-serif}',
      X + ' .ot input::placeholder{color:#8f7fb8}',
      X + ' .gp{margin-bottom:10px;padding:12px 14px} ' + X + ' .gp > button{width:100%;display:flex;align-items:center;background:none;border:0;color:#fff;cursor:pointer;padding:0;font:700 16px -apple-system,Inter,system-ui,sans-serif;text-align:left}',
      X + ' .gp > button span{flex:1} ' + X + ' .gp > button i{font-style:normal;color:' + SUB + '} ' + X + ' .gp .ch{margin-top:12px}',
      X + ' .ft{margin-top:auto;padding-top:24px}',
      X + ' .go{width:100%;border:0;border-radius:99px;padding:15px;background:#fff;color:#2a1660;font:700 16px -apple-system,Inter,system-ui,sans-serif;cursor:pointer} ' + X + ' .go:disabled{opacity:.45;cursor:default}',
      X + ' .sk{display:block;margin:12px auto 0;background:none;border:0;color:' + SUB + ';font:600 15px Inter,system-ui,sans-serif;cursor:pointer}',
      X + ' .fin{text-align:center;padding-top:26px} ' + X + ' .fin img{height:56px} ' + X + ' .fin p{font-size:15.5px;line-height:1.55;margin:12px 0 0;opacity:.92}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var A = {}; try { A = JSON.parse(sessionStorage.getItem('hmx_qc86') || '{}') || {}; } catch (e) { A = {}; }
    var keep = function () { try { sessionStorage.setItem('hmx_qc86', JSON.stringify(A)); } catch (e) {} };
    var CAKE = '<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 12V8"/>';
    var STAT = [['creator', 'Créatrice', 'Creator'], ['influencer', 'Influenceuse', 'Influencer'], ['model', 'Mannequin', 'Model'], ['humorist', 'Humoriste', 'Humorist'], ['artist', 'Artiste', 'Artist'], ['media', 'Média', 'Media'], ['other', 'Autre', 'Other']];
    var HEARD = [['tiktok', 'TikTok', 'TikTok'], ['instagram', 'Instagram', 'Instagram'], ['snapchat', 'Snapchat', 'Snapchat'], ['x', 'X (Twitter)', 'X (Twitter)'], ['youtube', 'YouTube', 'YouTube'], ['facebook', 'Facebook', 'Facebook'], ['entourage', 'Entourage', 'People around me'], ['friends', 'Ami(e)s', 'Friends'], ['other', 'Autre', 'Other']];
    var GRP = [['social', 'Réseaux sociaux', 'Social networks', ['TikTok', 'Instagram', 'YouTube', 'Facebook', 'Snapchat', 'X']],
      ['cam', 'Sites cam', 'Cam sites', ['Stripchat', 'BongaCams', 'Chaturbate', 'CamSoda', 'LiveJasmin', 'MyFreeCams', 'Cam4']],
      ['stream', 'Plateformes de streaming', 'Streaming platforms', ['Twitch', 'Kick', 'YouTube Live']]];
    var FOL = [['lt1k', 'Moins de 1 000', 'Under 1,000'], ['1k-10k', '1 000 – 10 000', '1,000 – 10,000'], ['10k-50k', '10 000 – 50 000', '10,000 – 50,000'], ['50k-100k', '50 000 – 100 000', '50,000 – 100,000'], ['100k-500k', '100 000 – 500 000', '100,000 – 500,000'], ['gt500k', 'Plus de 500 000', 'Over 500,000'], ['unknown', 'Je ne sais pas', 'I don’t know']];
    var MOIS = function (i) { try { return new Date(2000, i, 1).toLocaleDateString(FR() ? 'fr-FR' : 'en-GB', { month: 'long' }); } catch (e) { return String(i + 1); } };
    var age = function () { if (!A.d || !A.m || !A.y) return null; var n = new Date(), a = n.getFullYear() - A.y; if (n.getMonth() + 1 < A.m || (n.getMonth() + 1 === +A.m && n.getDate() < A.d)) a--; return a; };
    var tog = function (k, v) { var L = A[k] || [], i = L.indexOf(v); if (i >= 0) L.splice(i, 1); else L.push(v); A[k] = L; };
    var chips = function (list, sel, attr) { return list.map(function (x) { var o = sel(x[0]); return '<button type="button" ' + attr + '="' + esc(x[0]) + '" class="' + (o ? 'on' : '') + '">' + esc(T(x[1], x[2])) + '</button>'; }).join(''); };
    var otherBox = function (k, ph) { return '<div class="g ot"><small>' + T('Autre — précise', 'Other — tell us') + '</small><input type="text" maxlength="80" data-o="' + k + '" value="' + esc(A[k] || '') + '" placeholder="' + esc(ph) + '"></div>'; };
    var step = 1, Q = null, open = {};
    var draw = function () {
      var h = '', ok = true, skip = step > 1 && step < 6;
      if (step === 1) {
        var ys = '', cy = new Date().getFullYear(); for (var y = cy - 18; y >= cy - 100; y--) ys += '<option value="' + y + '"' + (+A.y === y ? ' selected' : '') + '>' + y + '</option>';
        var ds = ''; for (var d = 1; d <= 31; d++) ds += '<option value="' + d + '"' + (+A.d === d ? ' selected' : '') + '>' + d + '</option>';
        var ms = ''; for (var m = 0; m < 12; m++) ms += '<option value="' + (m + 1) + '"' + (+A.m === m + 1 ? ' selected' : '') + '>' + esc(MOIS(m)) + '</option>';
        var ag = age(); ok = ag !== null && ag >= 18;
        h = '<h1>' + T('Quelle est ta date de naissance ?', 'What is your date of birth?') + '</h1><p class="sb">' + T('Tu dois avoir 18 ans ou plus. Le jour de ton anniversaire, une petite surprise t’attend dans ton espace.', 'You must be 18 or older. On your birthday, a little surprise waits in your space.') + '</p>' +
          '<div class="g"><label class="ln"><span>' + T('Jour', 'Day') + '</span><select data-q="d"><option value="">—</option>' + ds + '</select></label><label class="ln"><span>' + T('Mois', 'Month') + '</span><select data-q="m"><option value="">—</option>' + ms + '</select></label><label class="ln"><span>' + T('Année', 'Year') + '</span><select data-q="y"><option value="">—</option>' + ys + '</select></label></div>' +
          (ag === null ? '' : '<div class="g ag' + (ok ? '' : ' no') + '">' + SV(CAKE, ok ? '#f472b6' : '#fca5a5', 22) + '<div>' + (ok ? T(ag + ' ans · ✓ 18+', ag + ' years old · ✓ 18+') : T('Tu dois avoir 18 ans ou plus pour postuler.', 'You must be 18 or older to apply.')) + '</div></div>');
      } else if (step === 2) {
        h = '<h1>' + T('Quel est ton statut ?', 'What is your status?') + '</h1><p class="sb">' + T('Choisis ce qui te décrit le mieux.', 'Pick what describes you best.') + '</p><div class="ch">' + chips(STAT, function (k) { return (A.status || []).indexOf(k) >= 0; }, 'data-s') + '</div>' +
          ((A.status || []).indexOf('other') >= 0 ? otherBox('statusOther', T('Ex. : coach, danseuse…', 'E.g. coach, dancer…')) : '');
      } else if (step === 3) {
        h = '<h1>' + T('Comment as-tu découvert HoneymoonCherry ?', 'How did you discover HoneymoonCherry?') + '</h1><p class="sb">' + T('Une seule réponse.', 'One answer.') + '</p><div class="ch">' + chips(HEARD, function (k) { return A.heard === k; }, 'data-h') + '</div>' +
          (A.heard === 'other' ? otherBox('heardOther', T('Dis-nous où', 'Tell us where')) : '');
      } else if (step === 4) {
        var L = A.lives || [];
        h = '<h1>' + T('Sur quels sites fais-tu tes lives ?', 'Where do you do your lives?') + '</h1><p class="sb">' + T('Plusieurs choix possibles. Ouvre une catégorie.', 'Several choices possible. Open a category.') + '</p>' +
          GRP.map(function (g) {
            var o = !!open[g[0]], items = g[3].map(function (n) { return [g[0] + ':' + n, n, n]; }).concat([[g[0] + ':other', 'Autre', 'Other']]);
            var cnt = L.filter(function (v) { return v.indexOf(g[0] + ':') === 0; }).length;
            return '<div class="g gp"><button type="button" data-g="' + g[0] + '"><span>' + esc(T(g[1], g[2])) + (cnt ? ' · ' + cnt : '') + '</span><i>' + (o ? '⌃' : '⌄') + '</i></button>' + (o ? '<div class="ch">' + chips(items, function (k) { return L.indexOf(k) >= 0; }, 'data-v') + '</div>' + (L.indexOf(g[0] + ':other') >= 0 ? otherBox('livesOther_' + g[0], T('Nom du site', 'Site name')) : '') : '') + '</div>';
          }).join('') +
          '<div class="g ot"><small>' + T('Aucun site de la liste ? Écris-le.', 'Not in the lists? Write it.') + '</small><input type="text" maxlength="80" data-o="livesOther" value="' + esc(A.livesOther || '') + '" placeholder="' + T('Autre', 'Other') + '"></div>';
      } else if (step === 5) {
        h = '<h1>' + T('Combien de followers as-tu ?', 'How many followers do you have?') + '</h1><p class="sb">' + T('Toutes plateformes confondues, à peu près.', 'All platforms together, roughly.') + '</p><div class="ch col">' + chips(FOL, function (k) { return A.fol === k; }, 'data-f') + '</div>';
      }
      var head = '<div class="tp"><button type="button" class="bk" aria-label="' + T('Retour', 'Back') + '">' + SV('<path d="M15 5l-7 7 7 7"/>', '#fff', 18) + '</button><div class="pg">' + [1, 2, 3, 4, 5].map(function (k) { return '<i class="' + (k <= step ? 'on' : '') + '"></i>'; }).join('') + '</div><span class="nb">' + (step > 5 ? '✓' : step + '/5') + '</span></div>';
      if (step === 6) {
        Q.innerHTML = '<div class="w">' + head + '<div class="fin"><img src="/hmx-salon-bonshommes.webp" alt="HoneymoonCherry"><h1 style="margin-top:16px">' + T('Ramène ta communauté ici', 'Bring your community here') + '</h1>' +
          '<p>' + T('HoneymoonCherry est la plateforme pour promouvoir tes lives et ton contenu auprès de ta communauté.', 'HoneymoonCherry is the platform to promote your lives and your content to your community.') + '</p>' +
          '<p>' + T('Invite tes fans et tes followers, de ta plateforme et de tes réseaux sociaux : ici, ils voient tes horaires de live et ne ratent plus rien.', 'Invite your fans and followers, from your platform and your social networks: here, they see your live times and never miss a thing.') + '</p>' +
          '<p>' + T('Petite ou grande communauté, plus ils sont nombreux à te suivre ici, plus ta communauté grandit.', 'Small or big community, the more of them follow you here, the more your community grows.') + '</p></div>' +
          '<div class="ft"><button type="button" class="go">' + T('Remplir ma candidature', 'Fill in my application') + '</button></div></div>';
      } else {
        Q.innerHTML = '<div class="w">' + head + '<div class="ey">QUESTION ' + step + '</div>' + h + '<div class="ft"><button type="button" class="go"' + (ok ? '' : ' disabled') + '>' + T('Continuer', 'Continue') + '</button>' + (skip ? '<button type="button" class="sk">' + T('Passer', 'Skip') + '</button>' : '') + '</div></div>';
      }
      Q.querySelectorAll('select[data-q]').forEach(function (x) { x.onchange = function () { A[x.getAttribute('data-q')] = x.value ? +x.value : null; keep(); draw(); }; });
      Q.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { tog('status', b.getAttribute('data-s')); keep(); draw(); }; });
      Q.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { A.heard = b.getAttribute('data-h'); keep(); draw(); }; });
      Q.querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { tog('lives', b.getAttribute('data-v')); keep(); draw(); }; });
      Q.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-g'); open[k] = !open[k]; draw(); }; });
      Q.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { A.fol = b.getAttribute('data-f'); keep(); draw(); }; });
      Q.querySelectorAll('input[data-o]').forEach(function (x) { x.oninput = function () { A[x.getAttribute('data-o')] = x.value.slice(0, 80); keep(); }; });
      Q.querySelector('.bk').onclick = function () { if (step > 1) { step--; draw(); } else { closeQ(); try { if (typeof closeApplyModal === 'function') closeApplyModal(); } catch (e) {} } };
      var nx = function () { if (step === 1 && !(age() >= 18)) return; if (step < 6) { step++; draw(); } else { A.done = 1; keep(); closeQ(); } };
      Q.querySelector('.go').onclick = nx;
      var sk = Q.querySelector('.sk'); if (sk) sk.onclick = nx;
      Q.scrollTop = 0;
    };
    var closeQ = function () { if (Q) { Q.remove(); Q = null; } };
    var openQ = function () { if (Q) return; Q = document.createElement('div'); Q.id = 'hmx-qc86'; Q.setAttribute('role', 'dialog'); document.body.appendChild(Q); step = 1; open = {}; draw(); };
    var isOpen = function () { var m = document.getElementById('apply-modal'); return !!(m && m.classList.contains('open')); };
    /* les réponses partent avec la candidature (si la base les refuse, la candidature part sans elles) */
    var wrapDb = function () {
      if (typeof db === 'undefined' || !db || db.__hmxQc86) return; db.__hmxQc86 = 1;
      var oc = db.collection;
      db.collection = function (name) {
        var ref = oc.apply(db, arguments);
        if (name !== 'model_applications' || !A.done) return ref;
        var oa = ref.add;
        ref.add = function (data) {
          var m2 = function (x) { return (x < 10 ? '0' : '') + x; }, ob = {};
          ['status', 'statusOther', 'heard', 'heardOther', 'lives', 'livesOther', 'fol'].forEach(function (k) { if (A[k] !== undefined) ob[k] = A[k]; });
          Object.keys(A).forEach(function (k) { if (k.indexOf('livesOther_') === 0) ob[k] = A[k]; });
          var x = {}; for (var k in data) x[k] = data[k];
          x.onboarding = ob; if (A.y && A.m && A.d) x.birthDate = A.y + '-' + m2(+A.m) + '-' + m2(+A.d);
          return oa.call(ref, x).then(function (r) { try { sessionStorage.removeItem('hmx_qc86'); } catch (e) {} A = {}; return r; }, function () { return oa.call(ref, data); });
        };
        return ref;
      };
    };
    /* bug ordi : un clic dans un menu ferme la page Devenir modèle (sinon elle reste par-dessus) */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest && e.target.closest('.member-tab, .my-tab-btn, #burger-panel .bs-row, #burger-panel .bs-home, #hm-mmenu-open, #hm-cmenu-open, #burger-menu-btn, #hmx-b86 button');
      if (!t) return;
      var k = t.getAttribute('data-bs') || t.id || '';
      if (k === 'hmx-apply86' || k === 'burger-apply-model') return;
      closeQ(); if (isOpen()) { try { closeApplyModal(); } catch (er) {} }
    }, true);
    var was = false;
    var tick = function () {
      wrapDb();
      var o = isOpen(), form = !!document.getElementById('apply-send');
      if (o && !was) { if (form && !A.done) openQ(); }
      if (!o && Q) closeQ();
      was = o && (form || was);
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    tick();
  }

  /* v86z14 : ORDI — toutes les pages du menu créatrice au modèle « Mes jours de live » (validé par Michael le 21/12) :
     en-tête de page (retour, ESPACE CRÉATRICE, grand titre, phrase), contenu posé sur le fond, sans cadre autour.
     Le changement de page se fait au clic, dans la même image : seule la page demandée est affichée (rien n’est redessiné). */
  function pages86Init() {
    if (!on('pages86') || window.__hmxPg86) return;
    var ORDI = (function () { try { return window.top !== window && !!window.top.document.getElementById('hm-right'); } catch (e) { return false; } })();
    if (!ORDI) return; window.__hmxPg86 = 1;
    var H = document.documentElement;
    var FR = function () { return !(typeof LANG !== 'undefined' && LANG === 'en'); }, T = function (f, e) { return FR() ? f : e; };
    var PG = {
      home: [['Accueil et profil', 'Home & profile'], ['Tes infos, ton tableau de bord et ton niveau.', 'Your info, your dashboard and your level.']],
      content: [['Médias', 'Media'], ['Ta couverture, ton reel principal, ton catalogue et tes teasers. Tes fans les voient sur ta page.', 'Your cover, main reel, catalogue and teasers. Fans see them on your page.']],
      messages: [['Messages et salon', 'Messages & lounge'], ['Discute en direct avec les membres qui t’écrivent.', 'Chat live with the members who message you.']],
      ideas: [['HoneymoonCherry Business & Conseils', 'HoneymoonCherry Business & Advices'], ['Des idées et des conseils pour faire grandir ta communauté.', 'Ideas and tips to grow your community.']],
      legal: [['Cadre légal', 'Legal framework'], ['Les règles et les lois qui s’appliquent à tes contenus.', 'The rules and laws that apply to your content.']]
    };
    var S = '#my-profile-shell#my-profile-shell';
    var css = [
      'html.hmx-pg86 ' + S + ' #my-profile-body > #hmx-tb, html.hmx-pg86 ' + S + ' .my-tab-panel.active > h2.display, html.hmx-pg86 ' + S + ' #my-tab-panel-messages > h2.display + p{display:none !important}',
      'html.hmx-pg86 ' + S + ' .my-tab-panel{background:transparent !important;border:0 !important;box-shadow:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;padding-left:0 !important;padding-right:0 !important}',
      'html.hmx-pg86 ' + S + ' .my-tab-panel, html.hmx-pg86 ' + S + ' .my-tab-panel *{animation:none !important}',
      '#hmx-pg86h{display:none;padding:6px 2px 14px;color:#fff;font-family:-apple-system,Inter,system-ui,sans-serif}',
      'html.hmx-pg86 ' + S + ' #hmx-pg86h{display:block}',
      '#hmx-pg86h .bk{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);display:grid;place-items:center;padding:0;cursor:pointer;margin-bottom:14px}',
      'html.hmx-pg86 ' + S + ' .my-tab-panel.active{padding-top:0 !important;margin-top:0 !important}',
      '#hmx-pg86h small{display:block;font:700 12px Inter,system-ui,sans-serif;letter-spacing:.06em;color:#c9b8f2}',
      '#hmx-pg86h b{display:block;margin:2px 0 6px;font:800 32px/1.1 -apple-system,Inter,system-ui,sans-serif;letter-spacing:-.02em}',
      '#hmx-pg86h p{margin:0;color:#d9ccf7;font-size:15px;line-height:1.45}',
      /* v86z17 (option 1 validée) : page pleine comme Mes jours de live — barre du haut retirée, en-tête fixe, seul le contenu défile dessous */
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' > .topbar{display:none !important}',
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' #hmx-pg86h{position:fixed !important;top:0;left:0;right:0;z-index:50;margin:0 !important;padding:14px 20px 14px !important;box-sizing:border-box}',
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' #hm-cr-scroller{top:var(--hmx-pgh,170px) !important;left:0 !important;right:0 !important;bottom:0 !important;margin:0 !important;padding:0 !important;border-radius:0 !important;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}',
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' #hm-cr-scroller > main{padding-top:4px !important;margin-top:0 !important}',
      /* v86z18 : contenu collé sous le titre (plus de grand vide) + aucune transition dans les pages (rien ne clignote au changement) */
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' #my-profile-body{padding-top:0 !important;margin-top:0 !important}',
      'html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' .my-tab-panel.active > :first-child, html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' .my-tab-panel.active > h2.display + *, html.hmx-pg86:not([data-hmx-pg="home"]) ' + S + ' #my-tab-panel-messages > h2.display + p + *{margin-top:0 !important}',
      'html.hmx-pg86 ' + S + ' .my-tab-panel, html.hmx-pg86 ' + S + ' .my-tab-panel *, html.hmx-pg86 ' + S + ' #hmx-pg86h, html.hmx-pg86 ' + S + ' #hmx-pg86h *, html.hmx-pg86 ' + S + ' .my-tab-btn{transition:none !important}',
      /* pas de grand cadre autour de la page : le contenu est posé sur le fond, comme Mes jours de live */
      'html.hmx-pg86 ' + S + ' #hm-cr-scroller{background:transparent !important;border:0 !important;box-shadow:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}'
    ];
    /* v86z19 : les pages cachées restent prêtes hors écran (images et vidéos déjà affichées) : au clic, la page apparaît entière, sans clignotement */
    var OFF = '{display:block !important;position:fixed !important;left:-300vw !important;top:0 !important;width:480px !important;visibility:hidden !important;opacity:0 !important;pointer-events:none !important}';
    css.push('html.hmx-pg86 ' + S + ' #hm-cr-scroller{overflow-x:hidden !important}');
    Object.keys(PG).forEach(function (k) {
      if (k === 'home') css.push('html.hmx-pg86[data-hmx-pg="home"] ' + S + ' #my-profile-body > .my-tab-panel' + OFF);
      else css.push('html.hmx-pg86[data-hmx-pg="' + k + '"] ' + S + ' #my-profile-body > :not(.my-tab-panel){display:none !important}',
        'html.hmx-pg86[data-hmx-pg="' + k + '"] ' + S + ' #my-profile-body > .my-tab-panel:not(#my-tab-panel-' + k + ')' + OFF,
        'html.hmx-pg86[data-hmx-pg="' + k + '"] ' + S + ' #my-profile-body > #my-tab-panel-' + k + '{display:block !important}');
    });
    var s = document.createElement('style'); s.id = 'hmx-pg86css'; s.textContent = css.join(''); (document.head || H).appendChild(s);
    var head = function () {
      var b = document.getElementById('my-profile-body'); if (!b || !b.parentNode) return null;
      var h = document.getElementById('hmx-pg86h');
      if (!h || h.nextSibling !== b) { if (h) h.remove(); h = document.createElement('div'); h.id = 'hmx-pg86h'; h.innerHTML = '<button type="button" class="bk" aria-label="Retour"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><small></small><b></b><p></p>'; h.firstChild.onclick = function () { var hb = document.getElementById('my-tab-btn-home'); if (hb) hb.click(); }; b.parentNode.insertBefore(h, b); h.__k = ''; }
      return h;
    };
    var set = function (k) {
      if (!PG[k]) { H.classList.remove('hmx-pg86'); H.removeAttribute('data-hmx-pg'); return; }
      if (H.getAttribute('data-hmx-pg') !== k) H.setAttribute('data-hmx-pg', k);
      if (!H.classList.contains('hmx-pg86')) H.classList.add('hmx-pg86');
      /* le haut de la page suit tout de suite la barre du haut (pas de saut) */
      try { var tb = document.querySelector('#my-profile-shell > .topbar'); if (tb) { var hv = Math.round(tb.getBoundingClientRect().bottom) + 'px'; if (H.style.getPropertyValue('--hm-cr-top') !== hv) H.style.setProperty('--hm-cr-top', hv); } } catch (e) {}
      var h = head(); if (!h) return;
      var sig = k + '|' + (FR() ? 'fr' : 'en'); if (h.__k === sig) return;
      var changed = (h.__k || '').split('|')[0] !== k; h.__k = sig;
      h.firstChild.style.display = k === 'home' ? 'none' : ''; h.children[1].textContent = T('ESPACE CRÉATRICE', 'CREATOR SPACE'); h.children[2].textContent = T(PG[k][0][0], PG[k][0][1]); h.children[3].textContent = T(PG[k][1][0], PG[k][1][1]);
      /* hauteur de l’en-tête fixe : la zone qui défile commence juste dessous (même image, pas de saut) ; nouvelle page = haut de page */
      if (k !== 'home') { var hh = h.offsetHeight + 'px'; if (H.style.getPropertyValue('--hmx-pgh') !== hh) H.style.setProperty('--hmx-pgh', hh); }
      if (changed) { var scx = document.getElementById('hm-cr-scroller'); if (scx) scx.scrollTop = 0; }
    };
    /* au clic : la page change tout de suite */
    var lockT = 0;
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest && e.target.closest('#my-profile-shell .my-tab-btn, .my-tab-btn');
      if (!t || !t.id) return;
      var k = t.id.indexOf('my-tab-btn-') === 0 ? t.id.slice(11) : '';
      lockT = Date.now();
      if (PG[k]) set(k);
      else if (k) { H.classList.remove('hmx-pg86'); H.removeAttribute('data-hmx-pg'); }
    }, true);
    /* sinon on suit la page affichée par le site (ouverture de l’espace, retour…) */
    var tk = 0;
    var sync = function () {
      var sh = document.getElementById('my-profile-shell'), vis = sh && sh.style.display !== 'none' && getComputedStyle(sh).display !== 'none';
      if (!vis) return;
      var b = document.getElementById('my-profile-body'); if (!b) return;
      var a = b.querySelector(':scope > .my-tab-panel.active'), k = a ? a.id.replace('my-tab-panel-', '') : '';
      if (k === 'empty' || b.classList.contains('hm-cview-home')) k = 'home';
      var cur = H.getAttribute('data-hmx-pg');
      if (!cur || (cur !== k && Date.now() - lockT > 1000)) set(PG[k] ? k : '');
      else set(cur);
    };
    /* v86z19 : images des pages chargées tout de suite et affichées sans attente (pas d’image vide au changement de page) */
    var imgs = function () { var b = document.getElementById('my-profile-body'); if (!b) return; Array.prototype.forEach.call(b.querySelectorAll('img[loading="lazy"], img[decoding="async"]'), function (im) { im.loading = 'eager'; im.decoding = 'sync'; }); };
    new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { sync(); } catch (e) {} try { imgs(); } catch (e) {} }); }).observe(H, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    sync(); imgs();
  }

  function start() {
    try { ord23Init(); } catch (e) {}
    try { dash86Init(); } catch (e) {}
    try { dash86qInit(); } catch (e) {}
    try { barre86sInit(); } catch (e) {}
    try { formCr86Init(); } catch (e) {}
    try { qcr86Init(); } catch (e) {}
    try { pages86Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmCreatrices = { interrupteurs: SW, estBloque: on, version: '86z19' };
})();
