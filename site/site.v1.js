/* HoneymoonCherry — base du site : langue (anglais d'abord, puis français), menu, navigation.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
var HC = (function () {
  var W = {
    bcm: ['Become a model', 'Devenir modèle'],
    bm: ['Cherry Community', 'Communauté Cherry'],
    creator: ['Creator', 'Créateur'],
    creators: ['Creators', 'Créateurs'],
    discover: ['Discover', 'Découvrir'],
    eme: ['Community space', 'Espace communauté'],
    emo: ['Model space', 'Espace modèle'],
    fgt: ['Forgot password?', 'Mot de passe oublié\u00a0?'],
    avb: ['Soon', 'À venir'],
    gcr: ['Go creator', 'Passez créateur'],
    gfa: ['Join the fans', 'Rejoindre les fans'],
    following: ['Following', 'Suivis'],
    h1a: ['Bring your <em>followers</em>', 'Amenez vos <em>followers</em>'],
    h1b: ['Meet them live and chat in the live chat.', 'Retrouvez-les en live et sur le chat live.'],
    home: ['Home', 'Accueil'],
    join: ['Join our community!', 'Rejoignez notre communauté\u00a0!'],
    lgh: ['Log in to open your space.', 'Connectez-vous pour ouvrir votre espace.'],
    lgp: ['Password', 'Mot de passe'],
    lgu: ['Email or username', 'E-mail ou pseudo'],
    login: ['Log in', 'Se connecter'],
    logoff: ['Log off', 'Déconnexion'],
    lsubs: ['Live subscribers', 'Abonnés live'],
    lt1: ['Terms', 'Conditions'],
    lt2: ['Privacy', 'Confidentialité'],
    lt3: ['Legal notice', 'Mentions légales'],
    member: ['Cherry member', 'Membre Cherry'],
    members: ['Cherry Community', 'Communauté Cherry'],
    mysp: ['My space', 'Mon espace'],
    noacc: ['No account yet?', 'Pas encore de compte\u00a0?'],
    posts: ['Posts', 'Publications'],
    rcr: ['Creators’ reels', 'Reels créateurs'],
    reels: ['Reels', 'Reels'],
    rme: ['Community reels', 'Reels de la communauté'],
    slg: ['Be more than a follower', 'Soyez plus qu’un follower'],
    slogan: ['Bring your followers. Meet them live.', 'Amenez vos followers. Retrouvez-les en live.'],
    v_createurs: ['The first creators are coming soon.', 'Les premiers créateurs arrivent bientôt.'],
    v_membres: ['The first Cherry members are coming soon.', 'Les premiers membres Cherry arrivent bientôt.'],
    v_reels: ['The first reels are coming soon.', 'Les premiers reels arrivent bientôt.'],
    vls: ['Live or stream', 'Live ou stream'],
    vpl: ['See more', 'Voir plus'],
    vre: ['Your platforms', 'Vos plateformes']
  };
  var L = 'en', cb = [], small = matchMedia('(max-width:700px)');
  try { if (localStorage.getItem('hc_lang') === 'fr') L = 'fr'; } catch (e) {}
  function t(p) { return p[L === 'fr' ? 1 : 0]; }
  function draw() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.innerHTML = t(W[e.dataset.t]); });
    document.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === L); });
    document.getElementById('q').placeholder = t(['Search a name, #hashtag, title...', 'Chercher un nom, #hashtag, titre...']);
    cb.forEach(function (f) { f(); });
    document.documentElement.className = '';
  }
  document.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { L = b.dataset.l; try { localStorage.setItem('hc_lang', L); } catch (e) {} draw(); }; });
  /* mobile : menu burger */
  var sd = document.getElementById('sd'), bg = document.getElementById('bg'), ov = document.getElementById('ov');
  function menu(o) { sd.classList.toggle('open', o); ov.hidden = !o; bg.setAttribute('aria-expanded', o); if (o) document.getElementById('xx').focus(); else if (sd.contains(document.activeElement)) bg.focus(); }
  bg.onclick = function () { menu(true); };
  ov.onclick = document.getElementById('xx').onclick = function () { menu(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) menu(false); });
  addEventListener('pageshow', function () { menu(false); });

  /* navigation : le menu et le haut de page restent en place, seul le contenu change */
  var pages = {}, file = function (u) { return u.pathname.split('/').pop() || 'index.html'; };
  function load(n) { return pages[n] = pages[n] || fetch(n).then(function (r) { if (!r.ok) throw 0; return r.text(); }).catch(function () { delete pages[n]; throw 0; }); }
  function mark() {
    var f = file(location), h = location.hash, k = /profil|chat|legal/.test(f) ? '' : /espace\./.test(f) ? (me ? 'mysp' : 'emo') : /connexion/.test(f) ? (h === '#membre' ? 'eme' : 'emo') : /inscription/.test(f) ? (h === '#creator' ? 'bcm' : 'bm') : /[?&]d=1/.test(location.search) ? 'discover' : 'home';
    document.querySelectorAll('nav a').forEach(function (a) { var o = a.querySelector('[data-t]').dataset.t === k; a.classList.toggle('on', o); if (o) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  /* fichiers d'une page (data-js), avec le numéro de version de version.js */
  var fichiers = function (l) { return (l || '').split(' ').filter(function (x) { return x && x !== 'comptes'; }).map(function (x) { return x + '.v1.js?v=' + HCV; }); };
  var turn = 0;
  var keep = null, cur = file(location); /* keep : la page déjà ouverte change toute seule (espace modèle / espace membre), sans être refaite */
  function go(href, back) {
    var u = new URL(href, location.href), me = ++turn;
    if (keep && file(u) === cur) { if (!back) history.pushState(null, '', u.href); mark(); menu(false); keep(); seen(); return Promise.resolve(); }
    return load(file(u)).then(function (x) {
      var d = new DOMParser().parseFromString(x, 'text/html'), js = fichiers(d.body.dataset.js);
      return Promise.all(js.map(load)).then(function (code) {
        if (me !== turn) return;
        if (!back) { history.replaceState({ y: (document.querySelector('main .co7') || document.querySelector('main')).scrollTop }, ''); history.pushState(null, '', u.href); }
        cb = []; keep = null; cur = file(u);
        document.querySelectorAll('dialog').forEach(function (e) { e.remove(); });
        var defs = 'body>svg[width="0"]', o = document.querySelector(defs), n = d.querySelector(defs), was = document.body.dataset.espace || '', now = d.body.dataset.espace || '';
        if (o) o.remove(); if (n) document.body.prepend(n);
        document.querySelector('main').replaceWith(d.querySelector('main'));
        d.querySelectorAll('dialog').forEach(function (e) { document.body.appendChild(e); });
        if (now) document.body.dataset.espace = now; else delete document.body.dataset.espace;
        mark(); menu(false); draw();
        code.forEach(function (c) { var s = document.createElement('script'); s.textContent = c; document.body.appendChild(s); s.remove(); });
        (document.querySelector('main .co7') || document.querySelector('main')).scrollTop = back && back.y || 0; seen();
      });
    }).catch(function () { location.href = u.href; });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var u = new URL(a.href); if (u.origin !== location.origin || (u.pathname.replace(/[^\/]*$/, '') !== location.pathname.replace(/[^\/]*$/, '') || !/^(index|inscription|connexion|espace|profil|chat|legal)?(\.html)?$/.test(u.pathname.split('/').pop()))) return;
    e.preventDefault(); go(a.href);
  });
  /* œil : voir ou cacher le mot de passe */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.eye'); if (!b) return; var i = b.parentNode.querySelector('input'), o = i.type === 'password'; i.type = o ? 'text' : 'password'; b.setAttribute('aria-pressed', o); b.setAttribute('aria-label', t(o ? ['Hide password', 'Cacher le mot de passe'] : ['Show password', 'Voir le mot de passe']));
  });
  addEventListener('popstate', function (e) { go(location.href, e.state || {}); });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  /* toutes les pages sont préparées en avance : ouverture immédiate */
  addEventListener('load', function () { setTimeout(function () {
    ['index', 'inscription', 'connexion', 'espace', 'profil', 'chat', 'legal'].forEach(function (n) { load(n + '.html').then(function (x) { fichiers((/data-js="([^"]*)/.exec(x) || [])[1]).forEach(function (s) { load(s).catch(function () {}); }); }).catch(function () {}); });
  }, 150); });
  /* compte connecté : le menu et la bulle en haut ouvrent directement l'espace */
  /* lien d'invitation (?i=NOM) : ouvre la page de la personne et retient qui a invité */
  try { var par = new URLSearchParams(location.search).get('i'); if (par && /^[a-zA-Z0-9._-]{3,20}$/.test(par)) { localStorage.setItem('hc_par', par); location.replace('profil.html?u=' + encodeURIComponent(par)); } } catch (e) {}
  var me = null;
  try { me = JSON.parse(sessionStorage.getItem('hc_me')); } catch (e) {}
  function acc() {
    var mo = me && me.type === 'creator', m = document.querySelector('.me'), n = function (i, h) { document.getElementById(i).closest('a').href = h; };
    n('n-mo', mo ? 'espace.html' : 'connexion.html#modele'); n('n-me', me && !mo ? 'espace.html' : 'connexion.html#membre');
    /* connecté : son espace s'appelle « Mon espace » ; l'autre espace reste ouvert pour s'inscrire ou se connecter */
    [['n-mo', 'emo', me && mo], ['n-me', 'eme', me && !mo]].forEach(function (x) { var s = document.getElementById(x[0]), k = x[2] ? 'mysp' : x[1]; if (s.dataset.t !== k) { s.dataset.t = k; s.textContent = t(W[k]); } });
    if (!m.dataset.o) m.dataset.o = m.querySelector('.av').innerHTML;
    if (me) { var i = document.createElement(me.photo ? 'img' : 'i'); if (me.photo) { i.alt = ''; i.src = me.photo; } else i.textContent = (me.name || '?').charAt(0).toUpperCase(); m.querySelector('.av').replaceChildren(i); } else m.querySelector('.av').innerHTML = m.dataset.o;
    m.onclick = function () { go(me ? 'espace.html' : 'connexion.html#membre'); };
  }
  function setMe(x) { if (x && me && x.uid === me.uid && x.photo === undefined) x.photo = me.photo; me = x; try { if (x) sessionStorage.setItem('hc_me', JSON.stringify(x)); else sessionStorage.removeItem('hc_me'); } catch (e) {} acc(); mark(); }
  /* visiteurs : une page ouverte = un simple comptage anonyme (sauf l'appareil du directeur) */
  function seen() {
    var f = file(location), h = location.hash, p = /profil/.test(f) ? 'profile' : /chat/.test(f) ? 'chat' : /espace\./.test(f) ? 'space' : /connexion/.test(f) ? 'login' : /inscription/.test(f) ? (h === '#creator' ? 'creator-signup' : 'member-signup') : /[?&]d=1/.test(location.search) ? 'discover' : 'home';
    try { if (localStorage.getItem('hc_dir')) return; } catch (e) {}
    fetch('serveur.php', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: 'visite', p: p }) }).catch(function () {});
  }
  acc(); mark(); seen();
  /* Publier : choisir photo, vidéo, reel ou story, puis la même fenêtre que dans Mon espace */
  function publier(k) {
    var C = HC.contenu; if (!C || C.needs(0, ['You need an account to publish.', 'Il faut un compte pour publier.'])) return; if (me.status !== 'ok' || me.bye || me.mail === false) { go('espace.html'); return; }
    var A = [['p', 'p', ['Photo', 'Photo']], ['v', 'tv', ['Video', 'Vidéo']], ['r', 'r', ['Reel', 'Reel']], ['s', 's', ['Story (24 hours)', 'Story (24 heures)']]].filter(function (x) { return !k || x[0] === k; });
    var g = C.dlg('<h2 style="margin-bottom:14px">' + t(['Publish', 'Publier']) + '</h2>' + A.map(function (x) { return '<label class="vrw" style="position:relative">' + C.S(C.P[x[1]], 22) + '<span>' + t(x[2]) + '</span><input type="file" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer" accept="' + (x[0] === 'p' ? 'image/*' : x[0] === 's' ? 'image/*,video/*' : 'video/*') + '" data-k="' + x[0] + '"></label>'; }).join('') + (k ? '' : '<button type="button" class="vrw" data-tx>' + C.S(C.P.ed, 22) + '<span>' + t(['Text', 'Texte']) + '</span></button>') + (k || me.type !== 'creator' ? '' : '<button type="button" class="vrw" data-lv50 style="border-color:#ff2d55">' + C.S(C.P.li, 22) + '<span>' + t(['Announce my live', 'Annoncer mon live']) + ' \u203a</span></button>') + C.QT()), fini = function () { delete C.memo.moi; C.memo.home = C.memo.une = null; if (HC.publie) HC.publie(); C.toast(['Published.', 'Publié.']); if (cur === 'espace.html' && keep) keep(); };
    var b5 = g.querySelector('[data-lv50]'); if (b5) b5.onclick = function () { g.close(); C.memo.lv50 = 1; go('espace.html?t=l'); }; /* v50 (m221) : Annoncer mon live → l'onglet Lives de Mon espace, la fenêtre « Je suis en live » s'ouvre */
    var b = g.querySelector('[data-tx]'); if (b) b.onclick = function () {
      g.close(); var d = C.dlg('<h2>' + t(['New post', 'Nouvelle publication']) + '</h2><form><label class="f" style="margin-top:16px"><textarea rows="5" maxlength="500" placeholder="' + t(['What do you want to say?', 'Que voulez-vous dire ?']) + '" aria-label="' + t(['Your text', 'Votre texte']) + '"></textarea></label><div class="er" role="alert"></div><button type="submit" class="go" style="margin-top:14px">' + t(['Publish', 'Publier']) + '</button></form>' + C.QT()), a = d.querySelector('textarea'); a.focus();
      d.querySelector('form').onsubmit = function (e) { e.preventDefault(); var o = d.querySelector('.go'), x = a.value.trim(); if (!x) { d.querySelector('.er').textContent = t(['Write something first.', 'Écrivez d’abord quelque chose.']); return; } o.disabled = true; HC.compte.api('texte', { txt: x }).then(function () { d.close(); fini(); }, function (z) { o.disabled = false; d.querySelector('.er').textContent = C.err(z); }); };
    };
    g.addEventListener('change', function (e) { var f = e.target.files && e.target.files[0], z = e.target.dataset.k; if (!f) return; g.close(); C.compose(z, f, fini); });
  }
  small.addEventListener('change', function () { menu(false); });
  small.addEventListener('change', draw);
  draw();
  return { mark: function () { mark(); }, publier: function (k) { publier(k); }, keep: function (f) { keep = f; }, t: t, onLang: function (f) { cb.push(f); }, go: go, redir: function (h) { history.replaceState({}, '', h); return go(h, {}); }, lang: function () { return L; }, me: function () { return me; }, setMe: setMe }; /* HC.go : ouvrir une page */
})();
