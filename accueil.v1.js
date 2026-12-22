/* Site simple HoneymoonCherry — accueil.v1.js (v86z23), validé par Michael le 22/12/2026.
   RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande.
   RÈGLE : toutes les pages se ressemblent — en-tête fixe, contenu qui défile, mêmes boutons, même navigation. Mobile et ordinateur.
   RÈGLE OBLIGATOIRE : FORÇAGE DES MISES À JOUR AVANT CHAQUE LIVRAISON (version.json, V, ?v= de tous les fichiers).
   Étape 1 : accueil (flux Créateurs, Fans, Reels) + page créatrice. Étapes suivantes : page fan, messages privés, room chat, fan club, inscriptions. */
var LANG = (function () { try { var l = localStorage.getItem('hm_lang'); if (l === 'fr' || l === 'en') return l; } catch (e) {} return /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; })();
(function () {
  'use strict';
  var V = '86z24', H = document.documentElement;
  var T = function (f, e) { return LANG === 'fr' ? f : e; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var OLD = 'index.html?v=' + V + '&es=0';

  var CFG = { apiKey: 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY', authDomain: 'honeymoonproject2026.firebaseapp.com', projectId: 'honeymoonproject2026', storageBucket: 'honeymoonproject2026.firebasestorage.app', messagingSenderId: '529825855432', appId: '1:529825855432:web:20f97cb88e0ce2d35cf2fd' };
  var auth, db, mAuth, mDb;
  try {
    firebase.initializeApp(CFG); var mApp = firebase.initializeApp(CFG, 'memberApp');
    auth = firebase.auth(); db = firebase.firestore(); mAuth = mApp.auth(); mDb = mApp.firestore();
    auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {});
    mAuth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {});
  } catch (e) { return; }

  /* ---------- badges (Followers / Abonnés) ---------- */
  var BADGES = [[100, 'Beginner', 'Débutant'], [500, 'Medium', 'Intermédiaire'], [1000, 'Top', 'Top'], [5000, 'Rockstar', 'Rockstar'], [10000, 'Legend', 'Légende'], [Infinity, 'Monument', 'Monument']];
  var badge = function (n) { n = n || 0; for (var i = 0; i < BADGES.length; i++) if (n < BADGES[i][0]) return LANG === 'fr' ? BADGES[i][2] : BADGES[i][1]; return ''; };
  var nFol = function (n) { n = n || 0; return n + ' ' + T(n > 1 ? 'abonnés' : 'abonné', n === 1 ? 'follower' : 'followers'); };

  /* ---------- icônes ---------- */
  var SV = function (d, s) { return '<svg width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    room: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    mp: '<path d="M4 4h16v12H5.2L4 17.2z"/><path d="M8 9h8M8 12h5"/>',
    live: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    fc: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    dc: '<path d="M12 3l2.5 5.8 6.3.6-4.7 4.2 1.4 6.1L12 16.8 6.5 19.7l1.4-6.1L3.2 9.4l6.3-.6z"/>',
    dm: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };

  /* ---------- menu ---------- */
  var MENU = [
    { k: 'home', ic: 'home', t: ['Accueil', 'Home'], p: ['Les créateurs, les fans et les reels.', 'Creators, fans and reels.'] },
    { k: 'room', ic: 'room', t: ['Room chat', 'Room chat'], p: ['Les créateurs annoncent ici leurs lives.', 'Creators announce their lives here.'] },
    { k: 'mp', ic: 'mp', t: ['Messages privés', 'Private messages'], p: ['Tes invitations et tes conversations.', 'Your invitations and conversations.'] },
    { k: 'live', ic: 'live', t: ['Prochainement en live', 'Coming up live'], p: ['Les prochains lives des créateurs.', 'The creators’ next lives.'] },
    { k: 'fc', ic: 'fc', t: ['Fan club', 'Fan club'], p: ['Les abonnés qui te suivent sur HoneymoonCherry.', 'The followers who follow you on HoneymoonCherry.'], sep: 1 },
    { k: 'dc', ic: 'dc', t: ['Devenir créateur', 'Become a creator'], href: OLD },
    { k: 'dm', ic: 'dm', t: ['Devenir membre', 'Become a member'], href: OLD }
  ];
  var CRPG = { k: 'cr', t: ['', ''], p: ['', ''] };
  var L2 = function (a) { return LANG === 'fr' ? a[0] : a[1]; };
  var CUR = '';

  function pageHtml(x) {
    var home = x.k === 'home';
    return '<section class="pg" id="pg-' + x.k + '"><div class="hd"><div class="tb">' + (home ? '<span></span>' : '<button type="button" class="rb bk" aria-label="' + T('Retour', 'Back') + '">' + SV(IC.back) + '</button>') +
      '<button type="button" class="rb bg" aria-label="Menu">' + SV(IC.menu) + '</button></div>' +
      '<div class="ey">HONEYMOONCHERRY</div><h1>' + esc(home ? 'HoneymoonCherry' : L2(x.t)) + '</h1><p class="in">' + esc(L2(x.p)) + '</p><div class="hx"></div></div><div class="sc"></div></section>';
  }
  function menuHtml() {
    return MENU.map(function (x) { var ic = '<i>' + SV(IC[x.ic], 16) + '</i><span>' + esc(L2(x.t)) + '</span>'; return (x.sep ? '<div class="sep"></div>' : '') + (x.href ? '<a class="it" href="' + esc(x.href) + '">' + ic + '</a>' : '<button type="button" class="it" data-k="' + x.k + '">' + ic + '</button>'); }).join('');
  }
  function build() {
    var mid = document.getElementById('es-mid');
    mid.innerHTML = MENU.filter(function (x) { return !x.href; }).concat([CRPG]).map(pageHtml).join('');
    Array.prototype.forEach.call(mid.querySelectorAll('.pg'), function (pg) { var hd = pg.querySelector('.hd'), sc = pg.querySelector('.sc'); var fit = function () { sc.style.top = hd.offsetHeight + 'px'; }; fit(); try { new ResizeObserver(fit).observe(hd); } catch (e) {} });
    ['#es-side', '#es-bm'].forEach(function (s) { document.querySelector(s + ' .mn').innerHTML = menuHtml(); document.querySelector(s + ' .ft').innerHTML = '<a href="' + OLD + '#legal">' + T('Mentions légales', 'Legal notice') + '</a> ' + T('et', '&') + ' <a href="' + OLD + '#legal-cgu">' + T('CGU', 'terms') + '</a><span class="yr">HONEYMOONCHERRY 2026</span>'; });
    document.querySelector('#es-side .cap').textContent = 'MENU'; document.querySelector('#es-bm .hd b').textContent = 'MENU';
    document.addEventListener('click', function (e) {
      var it = e.target.closest('.mn .it[data-k]'); if (it) { closeMenu(); go(it.getAttribute('data-k')); return; }
      if (e.target.closest('.pg .bk')) { history.length > 1 && CUR === 'cr' ? history.back() : go('home'); return; }
      if (e.target.closest('.pg .bg')) { openMenu(); return; }
      if (e.target.closest('#es-bm .x') || e.target.id === 'es-bm') closeMenu();
    });
    window.addEventListener('hashchange', route);
  }
  function openMenu() { document.getElementById('es-bm').hidden = false; }
  function closeMenu() { document.getElementById('es-bm').hidden = true; }
  function go(k) { var h = k === 'home' ? '' : '#p=' + k; if (location.hash === h || (!h && !location.hash)) { route(); return; } location.hash = h; }
  function route() {
    var h = location.hash || '', m;
    if ((m = /^#c=([a-zA-Z0-9_-]+)/.exec(h))) { openCreator(m[1]); return; }
    m = /^#p=([a-z]+)/.exec(h); show(m && document.getElementById('pg-' + m[1]) ? m[1] : 'home');
  }
  function show(k) {
    var pg = document.getElementById('pg-' + k); if (CUR === k && k !== 'cr') return; CUR = k;
    Array.prototype.forEach.call(document.querySelectorAll('.pg'), function (p) { p.classList.toggle('on', p === pg); });
    Array.prototype.forEach.call(document.querySelectorAll('.mn .it[data-k]'), function (b) { b.classList.toggle('on', b.getAttribute('data-k') === (k === 'cr' ? 'home' : k)); });
    var sc = pg.querySelector('.sc'); if (sc) sc.scrollTop = 0;
  }
  var $sc = function (k) { return document.querySelector('#pg-' + k + ' .sc'); };
  var $hx = function (k) { return document.querySelector('#pg-' + k + ' .hx'); };
  var media = function (u, vid) { return vid ? '<video src="' + esc(u) + '" muted playsinline loop autoplay preload="metadata"></video>' : '<img src="' + esc(u) + '" alt="">'; };
  var tabs = function (k, list) {
    $hx(k).innerHTML = '<div class="tabs">' + list.map(function (x, i) { return '<button type="button" data-t="' + x[0] + '"' + (i ? '' : ' class="on"') + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    $sc(k).innerHTML = list.map(function (x, i) { return '<div class="tp' + (i ? '' : ' on') + '" data-tp="' + x[0] + '"><div class="em">…</div></div>'; }).join('');
    $hx(k).querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { var t = b.getAttribute('data-t'); $hx(k).querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x === b); }); $sc(k).querySelectorAll('.tp').forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-tp') === t); }); $sc(k).scrollTop = 0; }; });
  };
  var tp = function (k, t) { return document.querySelector('#pg-' + k + ' [data-tp="' + t + '"]'); };
  var EMPTY = function (f, e) { return '<div class="em">' + T(f, e) + '</div>'; };

  /* ---------- données ---------- */
  var CR = [], CRM = {};
  function loadCreators() {
    return db.collection('profiles').get().then(function (sn) {
      CR = sn.docs.map(function (d) { var x = d.data() || {}; x.id = d.id; return x; }).filter(function (x) { return x.filled && x.name && !x.banned; });
      CR.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.followersCount || 0) - (a.followersCount || 0); });
      CR.forEach(function (x) { CRM[x.id] = x; });
    }).catch(function () { CR = []; });
  }
  var MED = {};
  function mediaOf(id) {
    if (MED[id]) return MED[id];
    MED[id] = db.collection('profiles').doc(id).collection('media').orderBy('createdAt', 'desc').limit(30).get().then(function (sn) { return sn.docs.map(function (d) { return d.data() || {}; }).filter(function (x) { return x.url; }); }).catch(function () { return []; });
    return MED[id];
  }
  var crCard = function (c) {
    var pic = c.photo ? media(c.photo, c.photoType === 'video') : '';
    return '<button type="button" class="fc" data-c="' + esc(c.id) + '"><span class="im">' + pic + '</span><span class="ft2"><span class="av2">' + esc(String(c.name).charAt(0).toUpperCase()) + '</span><span><b>' + esc(c.name) + '<span class="bd2">' + esc(badge(c.followersCount)) + '</span></b><small>' + esc(T('Créateur', 'Creator') + (c.country ? ' · ' + c.country : '')) + ' · ' + esc(nFol(c.followersCount)) + '</small></span></span></button>';
  };
  function fillHome() {
    tabs('home', [['c', T('Créateurs', 'Creators')], ['f', T('Fans', 'Fans')], ['r', 'Reels']]);
    var c = tp('home', 'c');
    c.innerHTML = CR.length ? CR.map(crCard).join('') : EMPTY('Les créateurs arrivent bientôt.', 'Creators are coming soon.');
    c.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { location.hash = 'c=' + b.getAttribute('data-c'); }; });
    /* flux Fans : les Spots publics */
    var f = tp('home', 'f');
    mDb.collection('spots').where('show', '==', true).limit(40).get().then(function (sn) {
      var S = sn.docs.map(function (d) { var x = d.data() || {}; x.uid = d.id; return x; }).filter(function (x) { return x.username; });
      f.innerHTML = S.length ? S.map(function (s) { var pic = (s.photos && s.photos[0]) || s.photoURL || ''; return '<a class="fc" href="' + OLD + '#membre/' + encodeURIComponent(s.usernameLower || s.username) + '"><span class="im">' + (pic ? '<img src="' + esc(pic) + '" alt="">' : '') + '</span><span class="ft2"><span class="av2">' + (s.photoURL ? '<img src="' + esc(s.photoURL) + '" alt="">' : esc(String(s.username).charAt(0).toUpperCase())) + '</span><span><b>' + esc(s.username) + '</b><small>' + esc(T('Fan', 'Fan') + (s.location ? ' · ' + s.location : '')) + '</small></span></span></a>'; }).join('') : EMPTY('Les Spots des fans arrivent bientôt.', 'Fans’ Spots are coming soon.');
    }).catch(function () { f.innerHTML = EMPTY('Les Spots des fans arrivent bientôt.', 'Fans’ Spots are coming soon.'); });
    /* flux Reels : vidéos des créateurs */
    var r = tp('home', 'r');
    Promise.all(CR.slice(0, 20).map(function (x) { return mediaOf(x.id).then(function (L) { return L.filter(function (y) { return y.kind === 'video'; }).slice(0, 3).map(function (y) { return { c: x, u: y.url }; }); }); })).then(function (A) {
      var R = [].concat.apply([], A);
      r.innerHTML = R.length ? R.map(function (x) { return '<button type="button" class="fc" data-c="' + esc(x.c.id) + '"><span class="im r">' + media(x.u, true) + '</span><span class="ft2"><span class="av2">' + esc(String(x.c.name).charAt(0).toUpperCase()) + '</span><span><b>' + esc(x.c.name) + '</b><small>Reel</small></span></span></button>'; }).join('') : EMPTY('Les reels arrivent bientôt.', 'Reels are coming soon.');
      r.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { location.hash = 'c=' + b.getAttribute('data-c'); }; });
    });
  }

  /* ---------- page créatrice : Photos, Reels, Room chat + Suivre / Message privé ---------- */
  var fmtD = function (d) { try { return new Date(d + 'T12:00:00').toLocaleDateString(LANG === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch (e) { return d; } };
  function openCreator(id) {
    var c = CRM[id]; if (!c) { go('home'); return; }
    var pg = document.getElementById('pg-cr');
    pg.querySelector('h1').textContent = c.name;
    pg.querySelector('.in').innerHTML = esc(T('Créateur', 'Creator')) + ' · <span class="bd2" style="margin-left:0">' + esc(badge(c.followersCount)) + '</span> · ' + esc(nFol(c.followersCount));
    tabs('cr', [['p', T('Photos', 'Photos')], ['r', 'Reels'], ['c', 'Room chat']]);
    var act = document.createElement('div'); act.className = 'row2';
    act.innerHTML = '<button type="button" class="btn" data-a="fo">' + T('Suivre', 'Follow') + '</button><a class="btn gh" href="' + OLD + '#vitrine/' + esc(id) + '">' + T('Message privé', 'Private message') + '</a>';
    $sc('cr').insertBefore(act, $sc('cr').firstChild);
    follow(c, act.querySelector('[data-a="fo"]'));
    show('cr');
    mediaOf(id).then(function (L) {
      var P = L.filter(function (x) { return x.kind !== 'video'; }), R = L.filter(function (x) { return x.kind === 'video'; });
      var grid = function (A, vid) { return A.length ? '<div class="gr2">' + A.map(function (x) { return '<div class="ti">' + media(x.url, vid) + '</div>'; }).join('') + '</div>' : ''; };
      tp('cr', 'p').innerHTML = grid(P, false) || EMPTY('Pas encore de photo.', 'No photo yet.');
      tp('cr', 'r').innerHTML = grid(R, true) || EMPTY('Pas encore de reel.', 'No reel yet.');
    });
    var now = new Date().toISOString().slice(0, 10), LS = (c.liveSchedule || []).filter(function (x) { return x && x.d >= now; }).sort(function (a, b) { return (a.d + a.a).localeCompare(b.d + b.a); });
    tp('cr', 'c').innerHTML = LS.length ? '<div class="g">' + LS.map(function (x) { return '<div class="ln"><div style="flex:1;min-width:0"><b>' + esc(fmtD(x.d)) + ' · ' + esc(x.a) + (x.b ? '–' + esc(x.b) : '') + '</b><small>' + esc(x.p || '') + '</small></div>' + (x.u ? '<a class="btn" style="width:auto;margin:0;padding:9px 14px;font-size:14px" href="' + esc(x.u) + '" target="_blank" rel="noopener">' + T('Rejoindre', 'Join') + '</a>' : '') + '</div>'; }).join('') + '</div>' : EMPTY('Pas encore de live annoncé.', 'No live announced yet.');
  }
  function follow(c, btn) {
    var u = mAuth.currentUser, isF = false;
    var paint = function () { btn.textContent = isF ? T('Abonné ✓', 'Following ✓') : T('Suivre', 'Follow'); btn.classList.toggle('gh', isF); };
    if (u && !u.isAnonymous) mDb.collection('members').doc(u.uid).get().then(function (d) { isF = ((d.exists && d.data().followingCreators) || []).indexOf(c.id) >= 0; paint(); }).catch(function () {});
    btn.onclick = function () {
      u = mAuth.currentUser; if (!u || u.isAnonymous) { location.href = OLD; return; }
      btn.disabled = true; var FV = firebase.firestore.FieldValue, mr = mDb.collection('members').doc(u.uid), cr = db.collection('profiles').doc(c.id), fr = mDb.collection('profiles').doc(c.id).collection('followers').doc(u.uid);
      var p = isF ? mr.set({ followingCreators: FV.arrayRemove(c.id) }, { merge: true }).then(function () { return cr.set({ followersCount: FV.increment(-1) }, { merge: true }); }).then(function () { return fr.delete().catch(function () {}); }).then(function () { c.followersCount = Math.max(0, (c.followersCount || 0) - 1); })
        : mr.get().then(function (s) { var md = s.exists ? s.data() : {}; return mr.set({ followingCreators: FV.arrayUnion(c.id) }, { merge: true }).then(function () { return cr.set({ followersCount: FV.increment(1) }, { merge: true }); }).then(function () { return fr.set({ username: md.username || '', photoURL: md.photoURL || '', followedAt: FV.serverTimestamp() }).catch(function () {}); }); }).then(function () { c.followersCount = (c.followersCount || 0) + 1; });
      p.then(function () { isF = !isF; paint(); document.querySelector('#pg-cr .in').innerHTML = esc(T('Créateur', 'Creator')) + ' · <span class="bd2" style="margin-left:0">' + esc(badge(c.followersCount)) + '</span> · ' + esc(nFol(c.followersCount)); }).catch(function () {}).then(function () { btn.disabled = false; });
    };
  }

  /* ---------- pages des étapes suivantes ---------- */
  function fillSoon() { ['room', 'mp', 'live', 'fc'].forEach(function (k) { $sc(k).innerHTML = EMPTY('Cette page arrive très bientôt.', 'This page is coming very soon.'); }); }

  /* ---------- colonne de droite (ordinateur) : prochains lives ---------- */
  function right() {
    var now = new Date().toISOString().slice(0, 10), A = [];
    CR.forEach(function (c) { (c.liveSchedule || []).forEach(function (x) { if (x && x.d >= now) A.push({ c: c, x: x }); }); });
    A.sort(function (a, b) { return (a.x.d + a.x.a).localeCompare(b.x.d + b.x.a); });
    document.querySelector('#es-right .tz').innerHTML = '<div class="k">' + T('PROCHAINEMENT EN LIVE', 'COMING UP LIVE') + '</div>' + (A.length ? '<div class="g">' + A.slice(0, 8).map(function (y) { return '<a class="go" href="#c=' + esc(y.c.id) + '"><span style="color:#fff"><b style="display:block">' + esc(y.c.name) + ' · ' + esc(fmtD(y.x.d)) + ' ' + esc(y.x.a) + '</b><small style="color:#c9b8f2">' + esc(y.x.p || '') + '</small></span><span>›</span></a>'; }).join('') + '</div>' : '<div class="no">' + T('Pas encore de live annoncé.', 'No live announced yet.') + '</div>');
  }

  /* ---------- démarrage ---------- */
  var started = false;
  function start() {
    if (started) return; started = true; H.lang = LANG;
    var anon = auth.currentUser ? Promise.resolve() : auth.signInAnonymously().catch(function () {});
    anon.then(loadCreators).then(function () { build(); fillHome(); fillSoon(); right(); route(); H.classList.add('es-ok'); });
  }
  auth.onAuthStateChanged(function () { start(); });
  setTimeout(start, 2500);
})();
