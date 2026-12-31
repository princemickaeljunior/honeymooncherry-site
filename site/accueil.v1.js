/* HoneymoonCherry — accueil : vrais créateurs, membres et reels, et la recherche.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, C = HC.contenu, M = C.memo, esc = C.esc, S = C.S, P = C.P, main = document.querySelector('main'), T = [].slice.call(main.querySelectorAll('#tabs button')), B = [].slice.call(main.querySelectorAll('[data-p]')), Z = main.querySelector('.co7'), pos = {}, q = document.getElementById('q'), tab = 'createurs', turn = 0, tm = null, word = new URLSearchParams(location.search).get('q') || '', ready = !HC.me() || HC.compte.prete;
  if (!M.home || M.home.pour !== (HC.me() ? HC.me().uid : '')) M.home = { pour: HC.me() ? HC.me().uid : '' }; q.value = word;
  B.forEach(function (b) { b.removeAttribute('data-t'); b.className = 'ho6'; b.innerHTML = ''; });
  var st = document.createElement('div'); st.className = 'st'; st.hidden = true; Z.prepend(st);
  /* reels : ceux des créateurs et ceux des membres, chacun à part */
  if (!M.home.who) M.home.who = 'creator'; var su = document.createElement('div'), SU = [['creator', ['Creators’ reels', 'Reels des créateurs']], ['member', ['Members’ reels', 'Reels des membres']]]; su.className = 'su7'; su.hidden = true; main.querySelector('#tabs').after(su);
  var NONE = { createurs: ['The first creators are coming soon.', 'Les premiers créateurs arrivent bientôt.'], membres: ['The first members are coming soon.', 'Les premiers membres arrivent bientôt.'], creator: ['The first creators’ reels are coming soon.', 'Les premiers reels des créateurs arrivent bientôt.'], member: ['The first members’ reels are coming soon.', 'Les premiers reels des membres arrivent bientôt.'] };
  var CK = '<svg class="ck" viewBox="0 0 24 24" role="img" aria-label="' + t(['Verified', 'Vérifié']) + '"><path fill="#3d8bf5" d="M12 1l2.700 2.200 3.500-.3 1 3.300 3 1.800-1.100 3.300 1.100 3.400-3 1.800-1 3.300-3.500-.3L12 23l-2.700-3.500-3.500.3-1-3.300-3-1.800 1.100-3.400L1.800 8l3-1.800 1-3.300 3.500.3z"/><path d="M7.500 12l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.200"/></svg>';
  var key = function (k) { return (k === 'reels' ? 'reels:' + M.home.who : k) + '|' + word.toLowerCase(); }, href = function (x) { return C.isMe(x.qui) ? 'espace.html' : C.link(x.qui.nom); };
  function card(x, i) {
    var c = x.c, mine = C.isMe(x.qui), re = tab === 'reels', im = c ? '<img alt="" loading="lazy" decoding="async" src="' + esc(c.vig) + '">' : '<span class="em6">' + (x.ferme ? '<span class="lk7">' + S(P.lo, 30) + '</span><b>' + (x.ferme === 'prive' ? t(['Private account', 'Compte privé']) : x.ferme === 'compte' ? t(['Log in to see', 'Connectez-vous pour voir']) : t(['Nothing to see', 'Rien à voir'])) + '</b>' : '<span class="av g7a">' + C.av(x.qui) + '</span>') + '</span>';
    return '<article class="cd' + (re ? ' re' : '') + '" data-i="' + i + '"><div class="hd"><a class="av" href="' + href(x) + '" tabindex="-1" aria-hidden="true">' + C.av(x.qui) + '</a><div class="n"><span>' + esc(x.qui.nom) + (x.qui.type === 'creator' ? CK : '') + '</span><small>' + C.role(x.qui) + '</small></div><div class="b2">' + (mine ? '<a class="fo cl" href="espace.html">' + t(['My space', 'Mon espace']) + '</a>' : '<button type="button" class="fo' + (x.suivi ? ' did' : '') + '" data-fo>' + C.folt(P1(x)) + '</button>') + '</div></div>' +
      '<div class="ph"><a class="go6" href="' + href(x) + '" aria-label="' + esc(x.qui.nom) + '">' + im + (c && c.film ? '<span class="pl">' + S(P.tv, 38, ' style="fill:#fff"') + '</span><span class="tm">' + C.min(c.sec) + '</span>' : '') + '</a>' + (c ? '<div class="ft"><button type="button" data-hc class="' + (c.moi ? 'on' : '') + '" aria-label="' + t(['Like', 'J’aime']) + '">' + S(P.h, 20) + '<i>' + C.num(c.aime) + '</i></button><span>' + S(P.co, 19) + C.num(c.nb) + '</span>' + (mine ? '' : '<button type="button" data-fv class="s' + (c.fav ? ' sv' : '') + '" aria-label="' + t(['Save', 'Garder']) + '">' + S(P.sv, 20) + '</button>') + '</div>' : '') + '</div></article>';
  }
  function P1(x) { x.qui.prive = x.ferme === 'prive' || x.suivi === 2; return x; }
  function pane() { return B.filter(function (b) { return b.dataset.p === tab; })[0]; }
  function draw() {
    if (!main.isConnected) return; T.forEach(function (x) { var o = x.dataset.tab === tab; x.className = o ? 'on' : ''; x.setAttribute('aria-pressed', o); }); var z = pane(), r = M.home[key(tab)]; B.forEach(function (p) { p.hidden = p !== z; if (p !== z) p.innerHTML = ''; }); su.hidden = tab !== 'reels'; su.innerHTML = SU.map(function (x) { var o = x[0] === M.home.who; return '<button type="button" class="' + (o ? 'on' : '') + '" aria-pressed="' + o + '" data-who="' + x[0] + '">' + t(x[1]) + '</button>'; }).join('');
    z.innerHTML = !r ? '<p class="vd">' + (M.home.bad ? esc(M.home.bad) : t(['Loading...', 'Chargement...'])) + '</p>' : r.l.length ? '<div class="gd' + (tab === 'reels' ? ' gr' : '') + '">' + r.l.map(card).join('') + '</div>' + (r.suite ? '<button type="button" class="s1 s2 mr6" data-mr>' + t(['Show more', 'Voir plus']) + '</button>' : '') : '<p class="vd">' + (word ? t(['Nobody found for “{w}”.', 'Personne trouvé pour «\u00a0{w}\u00a0».']).replace('{w}', esc(word)) : t(NONE[tab === 'reels' ? M.home.who : tab])) + '</p>';
    var o = M.home.ronds || []; st.hidden = !o.length || tab !== 'createurs' || !!word; if (o.length && st.dataset.n !== JSON.stringify(o)) { st.dataset.n = JSON.stringify(o); st.innerHTML = o.map(function (y) { return '<a class="x" href="' + href({ qui: y }) + '"><span class="rd">' + C.av(y) + '</span><span class="nm">' + esc(y.nom) + '</span></a>'; }).join(''); }
  }
  function load(de) {
    if (!ready) return; var me = ++turn, k = tab, w = key(k); return C.read('accueil', { tab: k, r: M.home.who, q: word, de: de || 0 }).then(function (r) {
      if (me !== turn || !main.isConnected) return; M.home.bad = ''; var y = Z.scrollTop, old = M.home[w]; if (r.ronds) M.home.ronds = r.ronds; if (r.tab !== k) { tab = r.tab; w = key(tab); old = null; }
      if (de && old) { old.l = old.l.concat(r.l); old.suite = r.suite; } else if (old && old.l.length > r.l.length && JSON.stringify(old.l.slice(0, r.l.length)) === JSON.stringify(r.l)) return; else if (old && JSON.stringify(old.l) === JSON.stringify(r.l)) { old.suite = r.suite; draw0(); return; } else M.home[w] = { l: r.l, suite: r.suite }; draw(); Z.scrollTop = y;
    }, function (e) { if (me !== turn || !main.isConnected || M.home[w]) return; M.home.bad = C.err(e); draw(); });
  }
  function draw0() { if (st.hidden && tab === 'createurs' && !word && (M.home.ronds || []).length) { var y = Z.scrollTop; draw(); Z.scrollTop = y; } }
  function go(k) { tab = T.some(function (x) { return x.dataset.tab === k; }) ? k : 'createurs'; draw(); load(); }
  T.forEach(function (b) { b.onclick = function () { if (b.dataset.tab === tab) return; pos[key(tab)] = Z.scrollTop; history.replaceState(history.state, '', location.pathname + location.search + '#' + b.dataset.tab); go(b.dataset.tab); Z.scrollTop = pos[key(tab)] || 0; }; });
  su.onclick = function (e) { var b = e.target.closest('button'); if (!b || b.dataset.who === M.home.who) return; pos[key(tab)] = Z.scrollTop; M.home.who = b.dataset.who; draw(); Z.scrollTop = pos[key(tab)] || 0; load(); };
  main.addEventListener('click', function (e) {
    var b = e.target.closest('button'), a = e.target.closest('.cd'), r = M.home[key(tab)], x = a && r && r.l[+a.dataset.i]; if (b && 'mr' in b.dataset) { b.disabled = true; load(r.l.length); return; } if (!x) return;
    if (!b) { if (tab === 'reels' && e.target.closest('.go6')) { e.preventDefault(); e.stopPropagation(); history.replaceState({ y: Z.scrollTop }, ''); C.suite(r.l.map(function (y) { return { c: y.c, qui: y.qui, suivi: y.suivi }; }), x.c.id); M.duo = { who: M.home.who }; HC.go(C.link(x.qui.nom) + '&c=' + x.c.id); } return; }
    if ('fo' in b.dataset) C.follow(x, function () { r.l.forEach(function (y, i) { if (y.qui.uid !== x.qui.uid) return; y.suivi = x.suivi; var f = pane().querySelector('[data-i="' + i + '"] [data-fo]'); if (f) { f.textContent = C.folt(P1(y)); f.classList.toggle('did', !!y.suivi); } }); delete M['p' + x.qui.nom.toLowerCase()]; });
    var c = x.c, f = b.closest('.ft'), paint = function () { var h = f.querySelector('[data-hc]'), v = f.querySelector('[data-fv]'); h.classList.toggle('on', !!c.moi); h.querySelector('i').textContent = C.num(c.aime); if (v) v.classList.toggle('sv', !!c.fav); };
    if ('hc' in b.dataset) C.tap(c, 0, 'c', c.id, paint); if ('fv' in b.dataset) C.tap(c, 1, 'c', c.id, paint);
  });
  q.oninput = function () { if (!main.isConnected) { q.oninput = null; return; } clearTimeout(tm); tm = setTimeout(function () { word = q.value.trim(); Z.scrollTop = 0; history.replaceState(history.state, '', location.pathname + (word ? '?q=' + encodeURIComponent(word) : '') + '#' + tab); draw(); load(); }, 300); };
  HC.onLang(function () { delete st.dataset.n; draw(); }); go(location.hash.slice(1));
  if (!ready) HC.compte.check().then(function () { HC.compte.prete = 1; }, function () {}).then(function () { ready = 1; load(); });
})();
/* ménage du serveur (départs arrivés à leur date), une fois par visite */
try { if (!sessionStorage.getItem('hc_m')) { sessionStorage.setItem('hc_m', '1'); fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"a":"menage"}' }).catch(function () {}); } } catch (e) {}
