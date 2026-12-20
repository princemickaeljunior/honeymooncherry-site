/* HoneymoonCherry — PARTIE 3 — MENU DES CRÉATRICES (dashboard créatrice, toutes ses pages, connexion)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    ordiV23: { bloque: true, nom: 'v85m : ORDI — dashboard créatrice : l’ancienne page « Hello, … » ne réapparaît plus une fraction de seconde quand le tableau de bord se recharge (vu dans la vidéo du 18/12) — mobile inchangé' },
    dash86: { bloque: true, nom: 'v86p : MOBILE + ORDI (validé par Michael le 20/12, maquette C5) : menu « Mes jours de live / My live days » (planning affiché sur sa page) ; bouton rond LIVE avec croix dans Messages et le salon du tableau de bord ; cadre blanc « règle » retiré ; chaque page s’ouvre tout en haut. Retour arrière : bloque:false' }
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
      if (b.id !== 'hmx-pl86-menu') { var o = document.getElementById('hmx-pl86p'); if (o) o.remove(); }
      [0, 60, 160].forEach(function (d) { setTimeout(function () { try { window.scrollTo(0, 0); ['hm-cr-scroller', 'my-profile-shell', 'my-profile-body'].forEach(function (x) { var el = document.getElementById(x); if (el && el.scrollTop) el.scrollTop = 0; }); } catch (er) {} }, d); });
    }, true);
    go();
  }
  function start() {
    try { ord23Init(); } catch (e) {}
    try { dash86Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmCreatrices = { interrupteurs: SW, estBloque: on, version: '86p' };
})();
