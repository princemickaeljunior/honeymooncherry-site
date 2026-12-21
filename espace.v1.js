/* Page saine HoneymoonCherry — espace.v1.js (v86z20), validée par Michael le 21/12/2026.
   RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande.
   RÈGLE : toutes les pages se ressemblent — en-tête fixe, contenu qui défile, mêmes boutons, même navigation (solidité de « Mes jours de live »).
   RÈGLE OBLIGATOIRE : FORÇAGE DES MISES À JOUR AVANT CHAQUE LIVRAISON (version.json, V, ?v= de tous les fichiers).
   Étape 1 : espace créateur. Étape 2 : espace membre. */
var LANG = (function () { try { var l = localStorage.getItem('hm_lang'); if (l === 'fr' || l === 'en') return l; } catch (e) {} return /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; })();
(function () {
  'use strict';
  var V = '86z20';
  var H = document.documentElement;
  var T = function (f, e) { return LANG === 'fr' ? f : e; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SITE = 'index.html?v=' + V;

  /* ---------- Firebase : mêmes réglages que le site (sessions partagées dans l’onglet) ---------- */
  var CFG = {
    apiKey: 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY',
    authDomain: 'honeymoonproject2026.firebaseapp.com',
    projectId: 'honeymoonproject2026',
    storageBucket: 'honeymoonproject2026.firebasestorage.app',
    messagingSenderId: '529825855432',
    appId: '1:529825855432:web:20f97cb88e0ce2d35cf2fd'
  };
  var auth, db, memberAuth;
  try {
    firebase.initializeApp(CFG);
    var mApp = firebase.initializeApp(CFG, 'memberApp');
    auth = firebase.auth(); db = firebase.firestore(); memberAuth = mApp.auth();
    auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {});
    memberAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {});
  } catch (e) { location.replace(SITE); return; }

  /* ---------- icônes ---------- */
  var SV = function (d, s) { return '<svg width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    media: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M15 15l5 3-5 3z"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    live: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    ideas: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    legal: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'
  };

  /* ---------- pages de l’espace créateur (accueil + 5 pages) ---------- */
  var CR = [
    { k: 'home', ic: 'home', t: ['Accueil et profil', 'Home & profile'], p: ['Tes infos et tes pages.', 'Your info and your pages.'] },
    { k: 'content', ic: 'media', t: ['Médias', 'Media'], p: ['Ta couverture, ton reel principal, ton catalogue et tes teasers. Tes fans les voient sur ta page.', 'Your cover, main reel, catalogue and teasers. Fans see them on your page.'] },
    { k: 'messages', ic: 'msg', t: ['Messages et salon', 'Messages & lounge'], p: ['Discute en direct avec les membres qui t’écrivent.', 'Chat live with the members who message you.'] },
    { k: 'live', ic: 'live', t: ['Mes jours de live', 'My live days'], p: ['Tes fans voient ce planning sur ta page. En cas d’imprévu, préviens-les dans le chat du salon.', 'Your fans see this schedule on your page. If anything unexpected comes up, let them know in the lounge chat.'] },
    { k: 'ideas', ic: 'ideas', t: ['HoneymoonCherry Business & Conseils', 'HoneymoonCherry Business & Advices'], p: ['Des idées et des conseils pour faire grandir ta communauté.', 'Ideas and tips to grow your community.'] },
    { k: 'legal', ic: 'legal', t: ['Cadre légal', 'Legal framework'], p: ['Les règles et les lois qui s’appliquent à tes contenus.', 'The rules and laws that apply to your content.'] }
  ];
  var L2 = function (a) { return LANG === 'fr' ? a[0] : a[1]; };
  var ME = null; /* { id, data } du profil créateur */
  var CUR = '';

  /* ---------- construction : toutes les pages sont prêtes dès le départ (pas de chargement au clic) ---------- */
  function pageHtml(x, cap) {
    var home = x.k === 'home';
    return '<section class="pg" id="pg-' + x.k + '" data-k="' + x.k + '"><div class="hd"><div class="tb">' +
      '<button type="button" class="rb bk" aria-label="' + T('Retour', 'Back') + '"' + (home ? ' hidden' : '') + '>' + SV(IC.back) + '</button>' + (home ? '<span></span>' : '') +
      '<button type="button" class="rb bg" aria-label="Menu">' + SV(IC.menu) + '</button></div>' +
      '<div class="ey">' + esc(cap) + '</div><h1>' + esc(L2(x.t)) + '</h1><p class="in">' + esc(L2(x.p)) + '</p></div><div class="sc"></div></section>';
  }
  function menuHtml(list) {
    return list.map(function (x, i) { return (i === 1 ? '<div class="sep"></div>' : '') + '<button type="button" class="it" data-k="' + x.k + '"><i>' + SV(IC[x.ic], 16) + '</i><span>' + esc(L2(x.t)) + '</span></button>'; }).join('');
  }
  function footHtml() {
    return '<a href="' + SITE + '">' + T('Mentions légales et CGU', 'Legal notice & terms') + '</a><span class="yr">HONEYMOONCHERRY 2026</span>';
  }
  function build(list, cap) {
    var mid = document.getElementById('es-mid');
    mid.innerHTML = list.map(function (x) { return pageHtml(x, cap); }).join('');
    /* chaque contenu qui défile commence juste sous son en-tête fixe */
    Array.prototype.forEach.call(mid.querySelectorAll('.pg'), function (pg) { var hd = pg.querySelector('.hd'), sc = pg.querySelector('.sc'); var fit = function () { sc.style.top = hd.offsetHeight + 'px'; }; fit(); try { new ResizeObserver(fit).observe(hd); } catch (e) {} });
    document.querySelector('#es-side .cap').textContent = cap;
    document.querySelector('#es-bm .hd b').textContent = cap;
    document.querySelector('#es-side .mn').innerHTML = menuHtml(list);
    document.querySelector('#es-bm .mn').innerHTML = menuHtml(list);
    document.querySelector('#es-side .ft').innerHTML = footHtml();
    document.querySelector('#es-bm .ft').innerHTML = footHtml();
    /* navigation : la même partout */
    document.addEventListener('click', function (e) {
      var it = e.target.closest('.mn .it'); if (it) { closeMenu(); go(it.getAttribute('data-k')); return; }
      if (e.target.closest('.pg .bk')) { go('home'); return; }
      if (e.target.closest('.pg .bg')) { openMenu(); return; }
      if (e.target.closest('#es-bm .x') || e.target.id === 'es-bm') closeMenu();
    });
    window.addEventListener('hashchange', function () { show(fromHash()); });
  }
  function openMenu() { document.getElementById('es-bm').hidden = false; }
  function closeMenu() { document.getElementById('es-bm').hidden = true; }
  function fromHash() { var m = /^#p=([a-z]+)/.exec(location.hash || ''); return m ? m[1] : 'home'; }
  function go(k) { if (('#p=' + k) === location.hash || (k === 'home' && !location.hash)) { show(k); return; } location.hash = 'p=' + k; }
  function show(k) {
    var pg = document.getElementById('pg-' + k); if (!pg) { k = 'home'; pg = document.getElementById('pg-home'); }
    if (CUR === k) return; CUR = k;
    Array.prototype.forEach.call(document.querySelectorAll('.pg'), function (p) { p.classList.toggle('on', p === pg); });
    Array.prototype.forEach.call(document.querySelectorAll('.mn .it'), function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
    var sc = pg.querySelector('.sc'); if (sc) sc.scrollTop = 0;
  }
  var sc = function (k) { return document.querySelector('#pg-' + k + ' .sc'); };

  /* ---------- Accueil et profil ---------- */
  function fillHome() {
    var d = ME.data || {}, nm = d.name || '', ph = d.photo && d.photoType !== 'video' ? d.photo : '';
    var fol = d.followersCount || 0;
    sc('home').innerHTML = '<div class="g"><div class="pf"><span class="av"><span>' + (ph ? '<img src="' + esc(ph) + '" alt="">' : esc(String(nm).charAt(0).toUpperCase() || '·')) + '</span></span><div><b>' + esc(nm) + '</b><small>' + fol + ' ' + T(fol > 1 ? 'abonnés' : 'abonné', fol === 1 ? 'follower' : 'followers') + '</small></div></div></div>' +
      '<div class="g">' + CR.slice(1).map(function (x) { return '<button type="button" class="go" data-to="' + x.k + '">' + esc(L2(x.t)) + '<span>›</span></button>'; }).join('') + '</div>' +
      '<div class="g"><div class="ln"><span>' + T('Langue', 'Language') + '</span><div class="lgsw"><button type="button" data-l="fr"' + (LANG === 'fr' ? ' class="on"' : '') + '>FR</button><button type="button" data-l="en"' + (LANG === 'en' ? ' class="on"' : '') + '>EN</button></div></div></div>' +
      '<a class="btn gh" href="' + SITE + '">' + T('Ouvrir le site', 'Open the site') + '</a>' +
      '<button type="button" class="btn" data-out="1">' + T('Se déconnecter', 'Log out') + '</button>';
    var box = sc('home');
    box.querySelectorAll('.go').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-to')); }; });
    box.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { var l = b.getAttribute('data-l'); if (l === LANG) return; try { localStorage.setItem('hm_lang', l); } catch (e) {} location.reload(); }; });
    box.querySelector('[data-out]').onclick = function () { auth.signOut().catch(function () {}).then(function () { location.replace(SITE); }); };
  }

  /* ---------- pages pas encore passées sur la page saine (étape suivante) : on les ouvre dans l’espace actuel ---------- */
  function fillLater(k) {
    sc(k).innerHTML = '<div class="g"><div class="ln bl"><b>' + esc(L2(CR.filter(function (x) { return x.k === k; })[0].t)) + '</b><p>' + T('Cette page arrive dans la nouvelle version à la prochaine étape. En attendant, elle s’ouvre dans ton espace actuel.', 'This page comes to the new version in the next step. Meanwhile, it opens in your current space.') + '</p></div></div>' +
      '<a class="btn" href="' + SITE + '">' + T('Ouvrir dans mon espace actuel', 'Open in my current space') + '</a>';
  }

  /* ---------- Mes jours de live (même code que la page validée) ---------- */
  function fillLive() {
    var o = sc('live'), L = null, okv = false, id = ME.id;
    var fmtD = function (d) { try { return new Date(d + 'T12:00:00').toLocaleDateString(LANG === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
    o.innerHTML = '<div class="g"><label class="ln"><span>' + T('Date', 'Date') + '</span><input type="date" data-f="d"></label><label class="ln"><span>' + T('De', 'From') + '</span><input type="time" data-f="a" value="21:00"></label><label class="ln"><span>' + T('À', 'To') + '</span><input type="time" data-f="b" value="23:00"></label>' +
      '<div class="ln bl"><div>' + T('Lien de mon live', 'Link to my live') + '</div><input type="url" inputmode="url" data-f="u" maxlength="300" placeholder="https://…" class="lk"><small style="margin-top:6px">' + T('TikTok, Instagram, YouTube, Stripchat, BongaCams ou autre.', 'TikTok, Instagram, YouTube, Stripchat, BongaCams or other.') + '</small></div>' +
      '<div class="ln"><span>' + T('Confirmé', 'Confirmed') + '</span><button type="button" class="sw" aria-label="' + T('Confirmé', 'Confirmed') + '"><i></i></button></div></div>' +
      '<button type="button" class="btn ad">' + T('Ajouter ce live', 'Add this live') + '</button><div class="st"></div><div class="cp">' + T('À VENIR', 'UPCOMING') + '</div><div class="g ls"><div class="em">…</div></div>';
    var q = function (f) { return o.querySelector('[data-f="' + f + '"]'); };
    q('d').value = new Date().toISOString().slice(0, 10);
    var sw = o.querySelector('.sw'); sw.onclick = function () { okv = !okv; sw.classList.toggle('on', okv); };
    var st = o.querySelector('.st');
    var save = function () {
      db.collection('profiles').doc(id).set({ liveSchedule: L }, { merge: true }).then(function () { st.style.color = '#34d399'; st.textContent = T('Enregistré ✓', 'Saved ✓'); }).catch(function () { st.style.color = '#fca5a5'; st.textContent = T('Échec de l’enregistrement.', 'Could not save.'); });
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
    L = ((ME.data || {}).liveSchedule || []).slice(); list();
  }

  /* ---------- HoneymoonCherry Business & Conseils (mêmes textes que le site) ---------- */
  function fillIdeas() {
    sc('ideas').innerHTML =
      '<div class="g"><div class="ln bl"><b>' + T('Bienvenue dans ton espace pro', 'Welcome to your pro space') + '</b><p>' + esc(T('En rejoignant HoneymoonCherry, tu lances ta propre activité : tu es une créatrice de contenu adulte indépendante. C’est ton business : à toi de le mener avec sérieux et professionnalisme auprès de tes abonnés, pour qu’ils reviennent et continuent de te soutenir. Ces idées viennent de la direction et de l’équipe HoneymoonCherry, pour t’aider à en tirer le meilleur.', "By joining HoneymoonCherry, you're launching your own business: you're an independent, self-employed adult content creator. This is your business — it's up to you to run it seriously and professionally with your followers, so they keep coming back and supporting you. These ideas come from HoneymoonCherry's leadership and team, to help you get the most out of it.")) + '</p></div></div>' +
      '<div class="g"><div class="ln bl"><b>' + T('Paliers de popularité', 'Popularity milestones') + '</b><p>' + esc(T('À chaque nouveau palier (bronze, argent, or…), tu recevras un petit rappel dans ton onglet Popularité te suggérant de publier un contenu exclusif pour remercier tes abonnés de t’y avoir menée.', "Every time you reach a new tier (bronze, silver, gold…), you'll get a small reminder in your Popularity tab suggesting you post exclusive content to thank your followers for helping you get there.")) + '</p></div></div>' +
      '<div class="g"><div class="ln bl"><b>' + T('Astuces pour garder ta communauté active', 'Tips to keep your community engaged') + '</b><small style="margin-top:4px">' + T('Ce sont des suggestions, pas des obligations : prends ce qui te correspond.', 'These are suggestions, not obligations — take what fits you.') + '</small><ul>' +
      [T('Réponds régulièrement à tes messages : la réactivité fidélise plus que la quantité de contenus.', 'Reply to your messages regularly: responsiveness builds loyalty more than content volume.'),
       T('Garde un rythme de publication régulier plutôt que de longs silences suivis de rafales.', 'Keep a steady posting rhythm rather than long silences followed by bursts.'),
       T('Garde quelque chose de spécial (une photo, une vidéo ou un message vocal) pour tes abonnés les plus fidèles.', 'Save something special (a photo, video, or voice note) for your most loyal followers.'),
       T('Reste toi-même : une personnalité reconnaissable fidélise mieux qu’un contenu générique.', 'Stay yourself: a recognizable personality builds loyalty better than generic content.'),
       T('Pose tes limites clairement dès le départ : ça évite les malentendus et inspire le respect.', 'Set your boundaries clearly from the start — it avoids misunderstandings and builds respect.')].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
  }

  /* ---------- Cadre légal (texte inchangé, legal.v5.js) ---------- */
  function fillLegal() {
    var box = sc('legal');
    try { if (typeof hmRenderLegalFramework === 'function') hmRenderLegalFramework(box, 'creator'); } catch (e) {}
    /* le sommaire fait défiler la zone de la page (pas toute la fenêtre) */
    box.querySelectorAll('.lg-toc button').forEach(function (b) { b.onclick = function () { var d = document.getElementById(b.getAttribute('data-target')); if (!d) return; d.open = true; box.scrollTop = d.offsetTop - 8; }; });
  }

  /* ---------- colonne de droite (ordinateur) : phrase + teasers ---------- */
  function right() {
    document.querySelector('#es-right h2').innerHTML = T('Venez suivre le live de vos <em>créateurs et créatrices préférés</em>.', 'Come and follow the live shows of your <em>favourite creators</em>.');
    var box = document.querySelector('#es-right .tz');
    box.innerHTML = '<div class="k">' + T('TEASERS DES CRÉATEURS', 'CREATORS’ TEASERS') + '</div><div class="no">' + T('Les teasers des créateurs arrivent bientôt.', 'Creators’ teasers are coming soon.') + '</div>';
    db.collection('profiles').where('teaserVisible', '==', true).limit(24).get().then(function (sn) {
      var R = sn.docs.map(function (d) { var x = d.data() || {}; x.id = d.id; return x; }).filter(function (m) { return m.teaserUrl; });
      if (!R.length) return;
      box.innerHTML = '<div class="k">' + T('TEASERS DES CRÉATEURS', 'CREATORS’ TEASERS') + '</div><div class="gr">' + R.map(function (m) { var u = esc(m.teaserUrl); return '<a class="c" href="index.html?v=' + V + '#vitrine/' + esc(m.id) + '">' + (m.teaserType === 'photo' ? '<img src="' + u + '" alt="">' : '<video src="' + u + '" muted playsinline loop autoplay preload="metadata"></video>') + '<b>' + esc(m.name || '') + '</b></a>'; }).join('') + '</div>';
    }).catch(function () {});
  }

  /* ---------- démarrage : qui est connecté ? ---------- */
  var seenA = false, seenM = false, uA = null, uM = null, done = false;
  function decide() {
    if (done || !seenA || !seenM) return;
    if (uA && !uA.isAnonymous && uA.email) {
      done = true;
      db.collection('profiles').where('ownerEmail', '==', uA.email).limit(1).get().then(function (snap) {
        if (snap.empty) { location.replace(SITE); return; }
        ME = { id: snap.docs[0].id, data: snap.docs[0].data() || {} };
        H.lang = LANG;
        build(CR, T('ESPACE CRÉATEUR', 'CREATOR SPACE'));
        fillHome(); fillLater('content'); fillLater('messages'); fillLive(); fillIdeas(); fillLegal(); right();
        show(fromHash());
        H.classList.add('es-ok');
      }).catch(function () { location.replace(SITE); });
      return;
    }
    /* espace membre : étape 2 — en attendant, le site actuel */
    done = true; location.replace(SITE);
  }
  auth.onAuthStateChanged(function (u) { uA = u; seenA = true; decide(); });
  memberAuth.onAuthStateChanged(function (u) { uM = u; seenM = true; decide(); });
})();
