/* HoneymoonCherry — accueil : vrais créateurs, membres et reels, et la recherche.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  /* clic sur un reel : juste le reel, en plein écran par-dessus l'accueil ; ✕ ou Échap = retour au même endroit */
  function lecteur(c) {
    if (!c || !c.src || document.getElementById('hc-lr')) return;
    var d = document.createElement('div'), v = document.createElement('video'), x = document.createElement('button'), b = document.createElement('span'), i = document.createElement('i');
    d.id = 'hc-lr'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center';
    v.src = c.src; if (c.vig) v.poster = c.vig; v.playsInline = true; v.setAttribute('playsinline', ''); v.loop = true; v.setAttribute('controlslist', 'nodownload'); v.oncontextmenu = function () { return false; };
    v.style.cssText = 'max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;display:block';
    x.type = 'button'; x.setAttribute('aria-label', HC.t(['Close', 'Fermer'])); x.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    x.style.cssText = 'position:absolute;top:max(16px,env(safe-area-inset-top));right:16px;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid #ffffffb3;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:1';
    b.style.cssText = 'position:absolute;left:16px;right:16px;bottom:max(22px,env(safe-area-inset-bottom));height:3px;border-radius:2px;background:#ffffff40;overflow:hidden';
    i.style.cssText = 'display:block;height:100%;width:0;background:#fff'; b.appendChild(i);
    d.appendChild(v); d.appendChild(x); d.appendChild(b); document.body.appendChild(d);
    var ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    var joue = function () { var p = v.play(); if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); }); };
    v.ontimeupdate = function () { if (v.duration) i.style.width = (v.currentTime / v.duration * 100) + '%'; };
    v.onclick = function () { if (v.paused) joue(); else v.pause(); };
    function ferme() { document.removeEventListener('keydown', k); v.pause(); v.removeAttribute('src'); v.load(); d.remove(); document.documentElement.style.overflow = ov; }
    function k(e) { if (e.key === 'Escape') ferme(); }
    x.onclick = ferme; document.addEventListener('keydown', k); joue(); x.focus();
  }
  var D0 = /[?&](d=1|q=)/.test(location.search) || /^#(createurs|membres|reels)$/.test(location.hash), M0 = document.querySelector('main');
  M0.dataset.v = D0 ? 'd' : 'a'; M0.querySelectorAll(D0 ? '.hv' : '.dv').forEach(function (x) { x.remove(); }); if (!D0) { une(M0); return; }
  var t = HC.t, C = HC.contenu, M = C.memo, esc = C.esc, S = C.S, P = C.P, main = document.querySelector('main'), T = [].slice.call(main.querySelectorAll('#tabs button')), B = [].slice.call(main.querySelectorAll('[data-p]')), Z = main.querySelector('.co7'), pos = {}, q = document.getElementById('q'), tab = 'createurs', turn = 0, tm = null, word = new URLSearchParams(location.search).get('q') || '', ready = !HC.me() || HC.compte.prete;
  if (!M.home || M.home.pour !== (HC.me() ? HC.me().uid : '')) M.home = { pour: HC.me() ? HC.me().uid : '' }; q.value = word;
  B.forEach(function (b) { b.removeAttribute('data-t'); b.className = 'ho6'; b.innerHTML = ''; });
  var st = document.createElement('div'); st.className = 'st'; st.hidden = true; Z.prepend(st);
  /* reels : ceux des créateurs et ceux des membres, chacun à part */
  if (!M.home.who) M.home.who = 'creator'; var su = document.createElement('div'), SU = [['creator', ['Creators’ reels', 'Reels des créateurs']], ['member', ['Community reels', 'Reels de la communauté']]]; su.className = 'su7'; su.hidden = true; main.querySelector('#tabs').after(su);
  var NONE = { createurs: ['The first creators are coming soon.', 'Les premiers créateurs arrivent bientôt.'], membres: ['The first Cherry members are coming soon.', 'Les premiers membres Cherry arrivent bientôt.'], creator: ['The first creators’ reels are coming soon.', 'Les premiers reels des créateurs arrivent bientôt.'], member: ['The first Cherry Community reels are coming soon.', 'Les premiers reels de la Communauté Cherry arrivent bientôt.'] };
  var CK = '<svg class="ck" viewBox="0 0 24 24" role="img" aria-label="' + t(['Verified', 'Vérifié']) + '"><path fill="#3d8bf5" d="M12 1l2.700 2.200 3.500-.3 1 3.300 3 1.800-1.100 3.300 1.100 3.400-3 1.800-1 3.300-3.500-.3L12 23l-2.700-3.500-3.500.3-1-3.300-3-1.800 1.100-3.400L1.800 8l3-1.800 1-3.300 3.500.3z"/><path d="M7.500 12l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.200"/></svg>';
  var key = function (k) { return (k === 'reels' ? 'reels:' + M.home.who : k) + '|' + word.toLowerCase(); }, href = function (x) { return C.link(x.qui.nom); };
  function card(x, i) {
    var c = x.c, mine = C.isMe(x.qui), re = tab === 'reels', im = c ? '<img alt="" loading="lazy" decoding="async" src="' + esc(c.vig) + '">' : '<span class="em6">' + (x.ferme ? '<span class="lk7">' + S(P.lo, 30) + '</span><b>' + (x.ferme === 'age' ? t(['Adults only', 'Réservé aux adultes']) + '<small>' + t(['Tap to open', 'Touchez pour ouvrir']) + '</small>' : x.ferme === 'prive' ? t(['Private account', 'Compte privé']) : x.ferme === 'compte' ? t(['Log in to see', 'Connectez-vous pour voir']) : t(['Nothing to see', 'Rien à voir'])) + '</b>' : '<span class="av g7a">' + C.av(x.qui) + '</span>') + '</span>';
    return '<article class="cd' + (re ? ' re' : '') + '" data-i="' + i + '"><div class="hd"><a class="av" href="' + href(x) + '" tabindex="-1" aria-hidden="true">' + C.av(x.qui) + '</a><div class="n"><span>' + esc(x.qui.nom) + (x.qui.type === 'creator' ? CK : '') + (x.qui.x18 ? '<i class="w18">18+</i>' : '') + '</span><small>' + C.role(x.qui) + '</small></div><div class="b2">' + (mine ? '<a class="fo cl" href="espace.html">' + t(['My space', 'Mon espace']) + '</a>' : '<button type="button" class="fo' + (x.suivi ? ' did' : '') + '" data-fo>' + C.folt(P1(x)) + '</button>') + '</div></div>' +
      '<div class="ph"><a class="go6" href="' + href(x) + '" aria-label="' + esc(x.qui.nom) + '">' + im + (c && c.film ? '<span class="pl">' + S(P.tv, 38, ' style="fill:#fff"') + '</span><span class="tm">' + C.min(c.sec) + '</span>' : '') + '</a>' + (c ? '<div class="ft"><button type="button" data-hc class="' + (c.moi ? 'on' : '') + '" aria-label="' + t(['Like', 'J’aime']) + '">' + S(P.h, 20) + '<i>' + C.num(c.aime) + '</i></button><span>' + S(P.co, 19) + C.num(c.nb) + '</span>' + (mine ? '' : '<button type="button" data-fv class="s' + (c.fav ? ' sv' : '') + '" aria-label="' + t(['Save', 'Garder']) + '">' + S(P.sv, 20) + '</button>') + '</div>' : '') + '</div>' + bar(x) + '</article>';
  }
  /* sous la photo des créateurs : en direct, ou le prochain live */
  var LI = function (w) { return S('<circle cx="12" cy="12" r="1.600" fill="currentColor"/><path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8"/>', w); };
  function bar(x) { var l = x.qui.live; return l && tab === 'createurs' ? '<a class="zlb9' + (l.on ? ' on' : '') + '" href="' + href(x) + '&t=l">' + LI(17) + '<b>' + (l.on ? 'LIVE' : 'Live') + '</b><span>' + (l.on ? t(['Watch', 'Regarder']) : l.at ? C.court(l.at) : t(['None yet', 'Aucun prévu'])) + '</span></a>' : ''; }
  function P1(x) { x.qui.prive = x.ferme === 'prive' || x.suivi === 2; return x; }
  function pane() { return B.filter(function (b) { return b.dataset.p === tab; })[0]; }
  /* m202 : résultats de la recherche — #hashtags, créateurs, membres, publications */
  var RS = document.createElement('div'); RS.className = 'sr9'; RS.hidden = true; Z.prepend(RS); var tb9 = main.querySelector('#tabs');
  function res() {
    var r = M.home['s|' + word.toLowerCase()], row = function (x) { return '<a class="sr9r" href="' + href(x) + '"><span class="av">' + C.av(x.qui) + '</span><span><b>' + esc(x.qui.nom) + (x.qui.type === 'creator' ? CK : '') + '</b><small>' + C.role(x.qui) + (x.qui.live && x.qui.live.on ? ' · ' + t(['live now', 'en live']) : '') + '</small></span></a>'; }, H = function (k) { return '<h3>' + t(k) + '</h3>'; };
    if (!r) { RS.innerHTML = '<p class="vd">' + (M.home.bad ? esc(M.home.bad) : t(['Loading...', 'Chargement...'])) + '</p>'; return; }
    var none = !r.tags.length && !r.createurs.length && !r.membres.length && !r.pubs.length;
    RS.innerHTML = none ? '<p class="vd">' + t(['Nothing found for “{w}”.', 'Rien trouvé pour «\u00a0{w}\u00a0».']).replace('{w}', esc(word)) + '</p>' :
      (r.tags.length ? H(['#Hashtags', '#Hashtags']) + r.tags.map(function (x) { return '<button type="button" class="sr9r" data-q9="#' + esc(x.t) + '"><span class="sr9h">#</span><span><b>#' + esc(x.t) + '</b><small>' + x.n + ' ' + (x.n > 1 ? t(['posts', 'publications']) : t(['post', 'publication'])) + '</small></span></button>'; }).join('') : '') +
      (r.createurs.length ? H(['Creators', 'Créateurs']) + r.createurs.map(row).join('') : '') + (r.membres.length ? H(['Cherry Community', 'Communauté Cherry']) + r.membres.map(row).join('') : '') +
      (r.pubs.length ? H(['Posts', 'Publications']) + '<div class="igg">' + r.pubs.map(function (x) { return C.cell9(x.c).replace('data-see=', 'data-pub9=' + '"' + x.c.id + '" data-x9='); }).join('') + '</div>' : '');
  }
  function draw() {
    if (!main.isConnected) return; RS.hidden = !word; tb9.hidden = !!word; if (word) { B.forEach(function (p) { p.hidden = true; p.innerHTML = ''; }); su.hidden = st.hidden = true; Z.classList.remove('ci8'); res(); return; } RS.innerHTML = ''; T.forEach(function (x) { var o = x.dataset.tab === tab; x.className = o ? 'on' : ''; x.setAttribute('aria-pressed', o); }); var z = pane(), r = M.home[key(tab)]; B.forEach(function (p) { p.hidden = p !== z; if (p !== z) p.innerHTML = ''; }); su.hidden = tab !== 'reels'; su.innerHTML = SU.map(function (x) { var o = x[0] === M.home.who; return '<button type="button" class="' + (o ? 'on' : '') + '" aria-pressed="' + o + '" data-who="' + x[0] + '">' + t(x[1]) + '</button>'; }).join('');
    z.innerHTML = !r ? '<p class="vd">' + (M.home.bad ? esc(M.home.bad) : t(['Loading...', 'Chargement...'])) + '</p>' : r.l.length ? '<div class="gd' + (tab === 'reels' ? ' gr' : '') + '">' + r.l.map(card).join('') + '</div>' + (r.suite ? '<button type="button" class="s1 s2 mr6" data-mr>' + t(['Show more', 'Voir plus']) + '</button>' : '') : '<p class="vd">' + (word ? t(['Nobody found for “{w}”.', 'Personne trouvé pour «\u00a0{w}\u00a0».']).replace('{w}', esc(word)) : t(NONE[tab === 'reels' ? M.home.who : tab])) + '</p>';
    var o = M.home.ronds || []; st.hidden = !o.length || tab !== 'createurs' || !!word; Z.classList.toggle('ci8', !st.hidden); if (o.length && st.dataset.n !== JSON.stringify(o)) { st.dataset.n = JSON.stringify(o); st.innerHTML = o.map(function (y) { return '<a class="x" href="' + href({ qui: y }) + '"><span class="zrd9"><span class="rd">' + C.av(y) + '</span>' + (y.live ? '<i class="zri9' + (y.live.on ? ' on' : '') + '" role="img" aria-label="' + (y.live.on ? t(['Live now', 'En live']) : 'Live') + '">' + LI(14) + '</i>' : '') + '</span><span class="nm">' + esc(y.nom) + '</span></a>'; }).join(''); }
  }
  function load(de) {
    if (!ready) return; if (word) { var me9 = ++turn, w9 = word; C.read('cherche', { q: w9 }).then(function (r) { if (me9 !== turn || !main.isConnected) return; M.home.bad = ''; M.home['s|' + w9.toLowerCase()] = r; draw(); }, function (e) { if (me9 !== turn || !main.isConnected) return; M.home.bad = C.err(e); draw(); }); return; }
    var me = ++turn, k = tab, w = key(k); return C.read('accueil', { tab: k, r: M.home.who, q: word, de: de || 0 }).then(function (r) {
      if (me !== turn || !main.isConnected) return; M.home.bad = ''; var y = Z.scrollTop, old = M.home[w]; if (r.ronds) M.home.ronds = r.ronds; if (r.tab !== k) { tab = r.tab; w = key(tab); old = null; }
      if (de && old) { old.l = old.l.concat(r.l); old.suite = r.suite; } else if (old && old.l.length > r.l.length && JSON.stringify(old.l.slice(0, r.l.length)) === JSON.stringify(r.l)) return; else if (old && JSON.stringify(old.l) === JSON.stringify(r.l)) { old.suite = r.suite; draw0(); return; } else M.home[w] = { l: r.l, suite: r.suite }; draw(); Z.scrollTop = y;
    }, function (e) { if (me !== turn || !main.isConnected || M.home[w]) return; M.home.bad = C.err(e); draw(); });
  }
  function draw0() { if (st.hidden && tab === 'createurs' && !word && (M.home.ronds || []).length) { var y = Z.scrollTop; draw(); Z.scrollTop = y; } }
  function go(k) { setTimeout(HC.mark, 0); tab = T.some(function (x) { return x.dataset.tab === k; }) ? k : 'createurs'; draw(); load(); }
  T.forEach(function (b) { b.onclick = function () { if (b.dataset.tab === tab) return; pos[key(tab)] = Z.scrollTop; history.replaceState(history.state, '', location.pathname + location.search + '#' + b.dataset.tab); go(b.dataset.tab); Z.scrollTop = pos[key(tab)] || 0; }; });
  su.onclick = function (e) { var b = e.target.closest('button'); if (!b || b.dataset.who === M.home.who) return; pos[key(tab)] = Z.scrollTop; M.home.who = b.dataset.who; draw(); Z.scrollTop = pos[key(tab)] || 0; load(); };
  main.addEventListener('click', function (e) {
    var b9 = e.target.closest('[data-q9],[data-pub9]'); if (b9 && RS.contains(b9)) { if (b9.dataset.q9) { q.value = b9.dataset.q9; q.oninput(); return; } var r9 = M.home['s|' + word.toLowerCase()], x9 = r9 && r9.pubs.filter(function (y) { return y.c.id === b9.dataset.pub9; })[0]; if (!x9) return; C.suite(x9.c.k === 't' ? [x9] : r9.pubs.filter(function (y) { return y.c.k !== 't'; }), x9.c.id); HC.go('profil.html?u=' + encodeURIComponent(x9.qui.nom) + '&c=' + x9.c.id); return; }
    var b = e.target.closest('button'), a = e.target.closest('.cd'), r = M.home[key(tab)], x = a && r && r.l[+a.dataset.i]; if (b && 'mr' in b.dataset) { b.disabled = true; load(r.l.length); return; } if (!x) return;
    if (!b) { if (tab === 'reels' && e.target.closest('.go6')) { e.preventDefault(); e.stopPropagation(); history.replaceState({ y: Z.scrollTop }, ''); lecteur(x.c); } return; }
    if ('fo' in b.dataset) C.follow(x, function () { r.l.forEach(function (y, i) { if (y.qui.uid !== x.qui.uid) return; y.suivi = x.suivi; var f = pane().querySelector('[data-i="' + i + '"] [data-fo]'); if (f) { f.textContent = C.folt(P1(y)); f.classList.toggle('did', !!y.suivi); } }); delete M['p' + x.qui.nom.toLowerCase()]; });
    var c = x.c, f = b.closest('.ft'), paint = function () { var h = f.querySelector('[data-hc]'), v = f.querySelector('[data-fv]'); h.classList.toggle('on', !!c.moi); h.querySelector('i').textContent = C.num(c.aime); if (v) v.classList.toggle('sv', !!c.fav); };
    if ('hc' in b.dataset) C.tap(c, 0, 'c', c.id, paint); if ('fv' in b.dataset) C.tap(c, 1, 'c', c.id, paint);
  });
  q.oninput = function () { if (!main.isConnected) { q.oninput = null; return; } clearTimeout(tm); tm = setTimeout(function () { word = q.value.trim(); Z.scrollTop = 0; history.replaceState(history.state, '', location.pathname + '?d=1' + (word ? '&q=' + encodeURIComponent(word) : '') + '#' + tab); draw(); load(); }, 300); };
  HC.onLang(function () { delete st.dataset.n; draw(); }); go(location.hash.slice(1));
  /* ---------- page Accueil ---------- */
  function une(main) {
    var t = HC.t, C = HC.contenu, M = C.memo, S = C.S, esc = C.esc, Z = main.querySelector('.zqma'), $ = function (s) { return Z.querySelector(s); }, q = document.getElementById('q'), R = null, ready = !HC.me() || HC.compte.prete, tm = null, old = '';
    var LI = '<circle cx="12" cy="12" r="1.600" fill="currentColor"/><path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8"/>', PLUS = '<path d="M12 5v14M5 12h14"/>';
    var CK = function () { return '<svg class="ac-ck" viewBox="0 0 24 24" role="img" aria-label="' + t(['Verified', 'Vérifié']) + '"><path fill="#3d8bf5" d="M12 1l2.700 2.200 3.500-.3 1 3.300 3 1.800-1.100 3.300 1.100 3.400-3 1.800-1 3.300-3.500-.3L12 23l-2.700-3.500-3.500.3-1-3.300-3-1.800 1.100-3.400L1.800 8l3-1.800 1-3.300 3.500.3z"/><path d="M7.500 12l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.200"/></svg>'; };
    var moi = function () { return HC.me() || {}; };
    if (q.value) q.value = ''; M.une = M.une && M.une.pour === (moi().uid || '') ? M.une : null; if (M.une) R = M.une.r; if (!M.cote) M.cote = 'creator';
    function heure(s) { var m = Math.max(1, Math.floor((Date.now() / 1000 - s) / 60)), j = Math.floor(m / 1440); return m < 60 ? m + ' min' : j ? t([j + ' d', j + ' j']) : Math.floor(m / 60) + ' h'; }
    var vides = function (n, f) { return new Array(n + 1).join(f); }; /* pendant le chargement */
    /* ronds = les reels du côté choisi (Creators ou Members), à l'horizontale.
       créatrice : en live → LIVE + « Join the live » (clic = son live) ; sinon son prochain live ; clic = son dernier reel ; pas de reel → sa page.
       membre : clic = son reel en plein écran. */
    var RO = [], FI = function () { return $('.ac-fi'); };
    function rond(x, i) {
      var y = x.qui, c = x.c, l = y.live, on = !!(l && l.on), h = C.link(y.nom), cr = y.type === 'creator';
      var sub = cr ? (on ? t(['Join the live', 'Rejoindre le live']) : l && l.at ? 'Live ' + quand(l.at) : '') : c ? '▶ ' + C.min(c.sec).replace(/^0/, '') : '';
      return '<a class="ac-o' + (on ? ' ac-ol' : c ? '' : ' ac-og') + '" href="' + (on ? h + '&t=l' : c ? h + '&c=' + c.id : h) + '"' + (c && !on ? ' data-o="' + i + '"' : '') + '><span>' + C.av(y) + (on ? '<em class="ac-lb">LIVE</em>' : '') + '</span><b><span>' + esc(y.nom) + '</span>' + (cr ? CK() : '') + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</a>';
    }
    function ronds() {
      var k = M.cote, vu = {}, rd = $('.ac-rd');
      if (!R) RO = []; else if (k === 'creator') RO = R.ronds.map(function (y) { var r = null; R.reels.creator.some(function (x) { if (x.qui.uid === y.uid) { r = x.c; return true; } }); return { qui: y, c: r }; });
      else RO = R.reels.member.filter(function (x) { if (vu[x.qui.uid]) return false; vu[x.qui.uid] = 1; return true; }).map(function (x) { return { qui: x.qui, c: x.c }; });
      rd.innerHTML = RO.length ? RO.map(rond).join('') : '<p class="ac-rv">' + (k === 'creator' ? t(['The first creators are coming soon.', 'Les premières créatrices arrivent bientôt.']) : t(['The first Cherry Community reels are coming soon.', 'Les premiers reels de la Communauté Cherry arrivent bientôt.'])) + '</p>';
      $('.ac-ro').hidden = !R; rd.scrollLeft = 0; $('.ac-nx').hidden = rd.scrollWidth <= rd.clientWidth + 2;
    }
    function reels(k) {
      var l = R && R.reels[k], x0 = $('[data-rl=' + k + ']'); x0.parentNode.classList.toggle('vi', !!R && !l.length); /* rien encore : seulement la barre, avec « À venir » */
      x0.innerHTML = !R ? vides(4, '<span class="ac-r"></span>') : l.map(function (x, i) { return '<a class="ac-r" data-r="' + k + '" data-i="' + i + '" href="' + C.link(x.qui.nom) + '&c=' + x.c.id + '"><img alt="" loading="lazy" decoding="async" src="' + esc(x.c.vig) + '"><span><b>@' + esc(x.qui.nom) + '</b><em>' + S(C.P.h, 11, ' style="fill:currentColor"') + C.num(x.c.aime) + '</em></span><small>' + C.min(x.c.sec).replace(/^0/, '') + '</small><i></i></a>'; }).join('');
    }
    /* publications : toutes au même format ; la photo ouvre la page de la personne */
    var POUCE = '<path fill="#fff" stroke="none" d="M1 10h5v12H1zM8 21V10l5-9c2 0 3 1.500 2.600 3.500L15 8h6c1.500 0 2.300 1.300 2 2.700l-2 8.300c-.3 1.200-1.300 2-2.500 2z"/>';
    var MONDE = '<circle cx="12" cy="12" r="9.500"/><path d="M2.500 12h19M12 2.500c3 3 3.500 6 3.500 9.500s-.5 6.500-3.500 9.500c-3-3-3.500-6-3.500-9.500s.5-6.500 3.500-9.500z"/>';
    var quand = function (at) { var c = C.court(at); return HC.lang() === 'fr' ? c.slice(0, 3).toLowerCase() + '.' + c.slice(3) : c; };
    /* cartes des profils (m193) : l'image en haut, séparée du texte ; en bas le nom, le live des créatrices, les chiffres et Follow */
    function pub(x, i) {
      var c = x.c, h = C.link(x.qui.nom), n = esc(x.qui.nom), l = x.qui.live, z = x.ferme, me = C.isMe(x.qui);
      var im = c && c.k === 't' ? '<p><span>' + esc(c.txt) + '</span></p>' : c ? '<img alt="" loading="lazy" decoding="async" src="' + esc(c.film ? c.vig : c.src) + '">' + (c.film ? '<span class="ac-pl">' + S(C.P.tv, 26, ' style="fill:#fff"') + '</span><span class="ac-du">' + C.min(c.sec) + '</span>' : '') : '<span class="ac-pa">' + C.av(x.qui) + '</span><em>' + (z === 'prive' ? t(['Private account', 'Compte privé']) : z === 'compte' ? t(['Log in to see', 'Connectez-vous pour voir']) : z === 'age' ? t(['Adults only', 'Réservé aux adultes']) : z ? t(['Nothing to see', 'Rien à voir']) : t(['No post yet', 'Pas encore de publication'])) + '</em>';
      return '<article class="ac-c ac-c2" data-i="' + i + '"><a class="ac-im' + (c ? '' : ' ac-im0') + '" href="' + h + '" aria-label="' + n + '">' + im + '</a><div class="ac-in">' +
        '<div class="ac-q"><a href="' + h + '" aria-hidden="true" tabindex="-1">' + C.av(x.qui) + '</a><div><b><span>@' + n + '</span>' + (x.qui.type === 'creator' ? CK() : '') + '</b><small>' + C.role(x.qui) + (c ? ' · ' + heure(c.le) : '') + '</small></div></div>' +
        (l ? '<a class="ac-l' + (l.on ? ' on' : l.at ? '' : ' no') + '" href="' + h + '&t=l">' + S(LI, 15) + (l.on ? t(['Live now', 'En live']) : l.at ? 'Live ' + quand(l.at) : t(['No live yet', 'Pas de live'])) + '</a>' : '') +
        '<div class="ac-a"><button type="button" data-hc class="' + (c && c.moi ? 'on' : '') + '" aria-pressed="' + !!(c && c.moi) + '" aria-label="' + t(['Like', 'J’aime']) + '"><i>' + S(POUCE, 15) + '</i><span>' + C.num(c ? c.aime : 0) + '</span></button>' +
        (c ? '<a href="' + h + '&c=' + c.id + '" aria-label="' + t(['Comments', 'Commentaires']) + '"><i>' + S(C.P.ch, 15) + '</i><span>' + C.num(c.nb) + '</span></a>' : '<button type="button" data-nc aria-label="' + t(['Comments', 'Commentaires']) + '"><i>' + S(C.P.ch, 15) + '</i><span>0</span></button>') +
        '<button type="button" data-fv class="' + (c && c.fav ? 'sv' : '') + '" aria-pressed="' + !!(c && c.fav) + '" aria-label="' + t(['Save', 'Garder']) + '"><i>' + S(C.P.sv, 15) + '</i><span>' + C.num(c ? c.fvn || 0 : 0) + '</span></button>' +
        '<button type="button" data-pa aria-label="' + t(['Share', 'Partager']) + '"><i>' + S('<path d="M14 5l7 6.500-7 6.500v-4c-5 0-8.500 1.200-11 5 .6-6 4-9.700 11-10z"/>', 15) + '</i></button></div>' +
        (me ? '<a class="ac-s did" href="espace.html">' + t(['My space', 'Mon espace']) + '</a>' : '<button type="button" class="ac-s' + (x.suivi ? ' did' : '') + '" data-fo>' + C.folt(x) + '</button>') + '</div><i></i></article>';
    }
    function fil() {
      var k = M.cote, f = R && R.fil[k]; Z.querySelectorAll('[data-w]').forEach(function (b) { var o = b.dataset.w === k; b.className = o ? 'on' : ''; b.setAttribute('aria-pressed', o); });
      $('.ac-fi').innerHTML = !f ? (M.uneb ? '<p class="ac-vd">' + esc(M.uneb) + '</p>' : '<div class="ac-gr">' + vides(4, '<span class="ac-c"></span>') + '</div>') : f.l.length ? '<div class="ac-gr">' + f.l.map(pub).join('') + '</div>' + (f.suite ? '<button type="button" class="ac-mr" data-mr>' + t(['See more', 'Voir plus']) + '</button>' : '') : '<p class="ac-vn">' + (k === 'creator' || moi().uid ? t(['Coming soon', 'À venir']) : t(['Log in to see the Cherry Community posts.', 'Connectez-vous pour voir les publications de la Communauté Cherry.'])) + '</p>';
    }
    function draw() { if (!main.isConnected) return; Z.dataset.me = moi().uid ? 1 : 0; ronds(); fil(); }
    function load() { if (!ready) return; return C.read('accueil', { tab: 'une' }).then(function (r) { M.uneb = ''; var n = JSON.stringify([r.ronds, r.fil, r.reels]), same = n === old; old = n; M.une = { pour: moi().uid || '', r: r }; if (same && R) { M.une.r = R; return; } R = r; var y = FI().scrollTop, x = $('.ac-rd').scrollLeft; draw(); if (Z.isConnected) { FI().scrollTop = y; $('.ac-rd').scrollLeft = x; } }, function (e) { if (R) return; M.uneb = C.err(e); draw(); }); }
    function publi(po, b) {
      var x = R.fil[M.cote].l[+po.dataset.i], c = x.c, h = po.querySelector('[data-hc]'), v = po.querySelector('[data-fv]'), txt = c ? c.txt : '';
      if (c && c.f0 == null) c.f0 = !!c.fav; var paint = function () { h.classList.toggle('on', !!c.moi); h.setAttribute('aria-pressed', !!c.moi); h.querySelector('span').textContent = C.num(c.aime); if (!!c.fav !== c.f0) { c.fvn = Math.max(0, (c.fvn || 0) + (c.fav ? 1 : -1)); c.f0 = !!c.fav; } v.classList.toggle('sv', !!c.fav); v.setAttribute('aria-pressed', !!c.fav); v.querySelector('span').textContent = C.num(c.fvn || 0); var p = po.querySelector('.ac-ph p span'); if (p && c.txt !== txt) p.textContent = txt = c.txt; };
      if ((b === h || b === v || 'nc' in b.dataset) && !c) { C.toast(['No post yet.', 'Pas encore de publication.']); return; }
      if ('ms' in b.dataset) { C.invite(x.qui, function (f) { if (f && f.etat === 'ok') HC.go('espace.html?m=' + f.id); else C.toast(['Invitation sent.', 'Invitation envoyée.']); }); return; }
      if (b === h) C.tap(c, 0, 'c', c.id, paint); else if (b === v) C.tap(c, 1, 'c', c.id, paint); else if ('pa' in b.dataset) C.partager(x.qui.nom);
      else if ('fo' in b.dataset) C.follow(x, function () { ['creator', 'member'].forEach(function (z) { R.fil[z].l.forEach(function (y, i) { if (y.qui.uid !== x.qui.uid) return; y.suivi = x.suivi; var f = z === M.cote && Z.querySelector('.ac-c[data-i="' + i + '"] [data-fo]'); if (f) { f.textContent = C.folt(y); f.classList.toggle('did', !!y.suivi); } }); }); delete M['p' + x.qui.nom.toLowerCase()]; M.home = null; });
      else if ('op' in b.dataset) C.options(b, x, { paint: paint, load: load, back: function () { old = ''; load(); } });
    }
    Z.addEventListener('click', function (e) {
      var b = e.target.closest('[data-w],[data-mr],[data-vr],.ac-nx,a.ac-r,a.ac-o[data-o],.ac-c button'); if (!b) return; var stop = function () { e.preventDefault(); e.stopPropagation(); history.replaceState({ y: Z.scrollTop }, ''); };
      if (b.dataset.w) { if (b.dataset.w === M.cote) return; M.cote = b.dataset.w; ronds(); fil(); FI().scrollTop = 0; return; }
      if (b.dataset.o) { stop(); lecteur(RO[+b.dataset.o].c); return; }
      if (b.dataset.vr) { var p0 = moi().uid || ''; if (!M.home || M.home.pour !== p0) M.home = { pour: p0 }; M.home.who = b.dataset.vr; return; }
      if ('mr' in b.dataset) { var kk = M.cote, f = R.fil[kk]; b.disabled = true; C.read('accueil', { tab: 'fil', r: kk, de: f.suite }).then(function (r) { f.l = f.l.concat(r.l); f.suite = r.suite; old = ''; if (kk !== M.cote || !main.isConnected) return; var y = FI().scrollTop; fil(); FI().scrollTop = y; }, function (x) { b.disabled = false; C.toast(C.err(x)); }); return; }
      var po = b.closest('.ac-c'); if (po) { publi(po, b); return; }
      if (b.classList.contains('ac-nx')) { $('.ac-rd').scrollBy({ left: 240, behavior: 'smooth' }); return; }
      if (b.dataset.r) { stop(); lecteur(R.reels[b.dataset.r][+b.dataset.i].c); }
    });
    /* icônes Creators / Members : traits fins, style réseau social */
    var IC = { creator: '<path d="M12 3.200l2.600 5.500 6 .7-4.400 4.100 1.200 5.900L12 16.500l-5.400 2.900 1.200-5.900L3.400 9.400l6-.7z"/>', member: '<circle cx="9" cy="8" r="3.300"/><path d="M3 19.500c.4-3.600 2.800-5.600 6-5.600s5.600 2 6 5.600"/><path d="M15.500 4.900a3.200 3.200 0 0 1 0 6.200M17.500 13.900c2.100.5 3.300 2.400 3.500 5.600"/>' };
    Z.querySelectorAll('[data-w]').forEach(function (b) { var v = b.querySelector('svg'); if (v) v.outerHTML = '<svg class="ac-ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[b.dataset.w] + '</svg>'; });
    HC.publie = function () { if (main.isConnected) load(); };
    /* molette sur les ronds : ils défilent à l'horizontale */
    $('.ac-rd').addEventListener('wheel', function (e) { var r = this, d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0; if (!d || r.scrollWidth <= r.clientWidth + 2) return; e.preventDefault(); r.scrollLeft += d; }, { passive: false });
    $('.ac-rd').addEventListener('scroll', function () { var r = this; $('.ac-nx').hidden = r.scrollLeft + r.clientWidth >= r.scrollWidth - 2; }, { passive: true });
    window.addEventListener('resize', function () { if (!main.isConnected) return; var r = $('.ac-rd'); $('.ac-nx').hidden = r.scrollLeft + r.clientWidth >= r.scrollWidth - 2; });
    q.oninput = function () { if (!main.isConnected) { q.oninput = null; return; } clearTimeout(tm); tm = setTimeout(function () { var w = q.value.trim(); if (w) HC.go('index.html?d=1&q=' + encodeURIComponent(w)); }, 300); };
    HC.onLang(draw); draw(); load(); if (!ready) HC.compte.check().then(function () { HC.compte.prete = 1; }, function () {}).then(function () { ready = 1; draw(); load(); });
  }
})();
/* ménage du serveur (départs arrivés à leur date), une fois par visite */
try { if (!sessionStorage.getItem('hc_m')) { sessionStorage.setItem('hc_m', '1'); fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"a":"menage"}' }).catch(function () {}); } } catch (e) {}
