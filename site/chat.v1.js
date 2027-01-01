/* HoneymoonCherry — chat live : un seul chat ; les créateurs annoncent leurs lives et partagent leurs photos et vidéos.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, C = HC.contenu, D = document, box = D.getElementById('cht'), M = C.memo, S = C.S, P = C.P, esc = C.esc, ms = null, v = '', mut = 0, busy = false, turn = 0, tm = null;
  var IC = '<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/>';
  var me = function () { return HC.me(); }, cr = function () { return me() && me().type === 'creator'; }, back = function () { var n = new URLSearchParams(location.search).get('de'); HC.go(n && !(me() && me().name === n) ? C.link(n) : cr() ? 'espace.html' : 'index.html'); };
  function time(m) { return esc(C.when(m.le)); }
  function one(m) {
    if (m.muet) { var d = m.muet >= 60 ? m.muet / 60 + ' h' : m.muet + ' min'; return '<p class="zsy9">' + t(['{n} can’t write for ' + d, '{n} ne peut plus écrire pendant ' + d]).replace('{n}', esc(m.nom)) + '</p>'; }
    var l = /^#live:(.{1,20})$/.exec(m.txt), s = l ? esc(t(['I am live now on ' + l[1] + '!', 'Je suis en live sur ' + l[1] + '\u00a0!'])) : esc(m.txt), a = C.link(m.nom), x = m.m;
    return '<article class="zm9 ' + (m.type === 'creator' ? 'zcr' : '') + '"><a class="av" href="' + a + '" aria-label="' + esc(m.nom) + '">' + C.av(m) + '</a><div class="zbu9"><div class="ztp9"><b>' + esc(m.nom) + '</b><em>' + C.role(m) + '</em><small>' + time(m) + '</small>' + C.dots('data-d9="' + m.n + '"') + '</div>' + (s ? '<p>' + s + '</p>' : '') + (l ? '<a class="zgo9" href="' + a + '&t=l">' + t(['Open the live', 'Ouvrir le live']) + '</a>' : '') +
      (x ? '<button type="button" class="hcp9" data-see="' + m.n + '">' + S(x.film ? VC : P.p, 14) + (x.film ? t(['posted a video ↑', 'a publié une vidéo ↑']) : t(['posted a photo ↑', 'a publié une photo ↑'])) + '</button>' : '') + '</div></article>';
  }
  function list(low) { var z = box.querySelector('.co7'); if (!z) return; var b = low || z.scrollHeight - z.scrollTop - z.clientHeight < 120, y = z.scrollTop; z.innerHTML = '<div class="zms9">' + (ms.length ? ms.map(one).join('') : '<p class="zsy9">' + t(['No message yet. Say hello!', 'Pas encore de message. Dites bonjour\u00a0!']) + '</p>') + '</div>'; gal(); z.scrollTop = b ? z.scrollHeight : y; }
  /* une seule ligne en haut : les lives annoncés puis les photos, reels et vidéos */
  function row() { var c = box.querySelector('.co7'), r = box.querySelector('.hcrow'); if (!r && c) { r = D.createElement('div'); r.className = 'hcrow'; c.before(r); var stop = function () { hold = 1; clearTimeout(r.tm); }, go = function () { clearTimeout(r.tm); r.tm = setTimeout(function () { hold = 0; }, 2500); }; r.addEventListener('pointerenter', stop); r.addEventListener('pointerdown', stop); r.addEventListener('pointerleave', go); r.addEventListener('pointerup', go); r.addEventListener('touchend', go, { passive: true }); } return r; }
  function rowShow() { var r = box.querySelector('.hcrow'); if (r) r.hidden = [].every.call(r.children, function (x) { return x.hidden; }); }
  /* la bande du haut défile toute seule (pause quand on la touche ou la survole) */
  var AUTO = null, hold = 0;
  function roll() { clearInterval(AUTO); AUTO = setInterval(function () { var r = box.querySelector('.hcrow'); if (!box.isConnected) { clearInterval(AUTO); return; } if (!r || hold || D.hidden || r.scrollWidth <= r.clientWidth + 2) return; if (r.scrollLeft + r.clientWidth >= r.scrollWidth - 1) r.scrollLeft = 0; else r.scrollLeft += 1; }, 35); }
  /* photos, reels et vidéos des créateurs : colonne à droite sur ordinateur, bande en haut sur mobile */
  function gal() {
    var c = box.querySelector('.co7'); if (!c || !ms) return; var z = box.querySelector('.hcg8'); if (!z) { z = D.createElement('div'); z.className = 'hcg8'; row().appendChild(z); }
    var l = ms.filter(function (m) { return m.m; }).reverse(); z.hidden = !l.length; rowShow(); if (!l.length) return;
    z.innerHTML = '<div class="hcgl">' + l.map(function (m) { var x = m.m; return '<button type="button" class="hcg9' + (x.src ? '' : ' flou') + '" data-see="' + m.n + '">' + (x.src ? '<img alt="" src="' + esc(x.vig) + '" loading="lazy">' : '<span class="lk9">' + S(P.lo, 20) + '</span>') + (x.film ? '<span class="pl9">' + S(P.tv, 22) + '</span><span class="du9">' + C.min(x.sec) + '</span>' : '') + '<b>' + esc(m.nom) + '</b></button>'; }).join('') + '</div>';
    if (!AUTO) roll();
  }
  function foot() {
    var f = box.querySelector('.zft9'), i = f.querySelector('input'), val = i ? i.value : '', foc = i && D.activeElement === i; if (!me()) { f.innerHTML = '<button type="button" class="go" data-in>' + t(['Log in to write', 'Connectez-vous pour écrire']) + '</button>'; return; }
    if (mut) { f.innerHTML = '<p class="zsy9">' + t(['You can write again at ', 'Vous pourrez écrire à nouveau à ']) + new Date(mut * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + '.</p>'; return; }
    f.innerHTML = '<div class="er" role="alert"></div>' + (cr() ? '<div class="zqb9">' + [['p', 'p', ['Photo', 'Photo']], ['r', 'r', ['Reel', 'Reel']], ['v', '', ['Video', 'Vidéo']]].map(function (x) { return '<button type="button" data-med="' + x[0] + '">' + S(x[1] ? P[x[1]] : VC, 19) + t(x[2]) + '</button>'; }).join('') + '</div>' : '') + '<form class="zcb9"><input type="text" maxlength="500" autocomplete="off" enterkeyhint="send" aria-label="Message" placeholder="' + t(['Write a message...', 'Écrire un message...']) + '"><button type="submit" aria-label="' + t(['Send', 'Envoyer']) + '">' + S(P.se, 20) + '</button></form>';
    i = f.querySelector('input'); i.value = val; if (foc) i.focus(); f.querySelector('form').onsubmit = send;
  }
  function frame() {
    box.innerHTML = '<div class="fx zch9"><button type="button" class="zbk9" data-back aria-label="' + t(['Back', 'Retour']) + '">' + S(P.bk, 22) + '</button><div><h1>' + t(['Live chat', 'Chat live']) + '</h1><p>' + t(['Creators announce their lives here. Chat with your community here.', 'Les créateurs annoncent leurs lives ici. Discutez avec votre communauté ici.']) + '</p></div></div><div class="co7" role="log" tabindex="-1"><p class="vd">' + t(['Loading...', 'Chargement...']) + '</p></div><div class="zft9"></div>';
    foot(); lives(); if (ms) list(1);
  }
  /* à l'entrée du chat : les lives annoncés par les créateurs (en live maintenant, ou prochain live) */
  var LV = null;
  function lives() {
    var d = box.querySelector('.zch9'); if (!d) return; var z = box.querySelector('.hcl8'); if (!z) { var rw = row(); if (!rw) return; z = D.createElement('div'); z.className = 'hcl8'; rw.prepend(z); }
    var quand = function (at) { var c = C.court(at); return HC.lang() === 'fr' ? c.slice(0, 3).toLowerCase() + '.' + c.slice(3) : c; };
    var paint = function () { var l = (LV || []).filter(function (y) { return y.live && (y.live.on || y.live.at); }).sort(function (a, b) { return (b.live.on - a.live.on) || (a.live.at - b.live.at); });
      var c7 = box.querySelector('.co7'), low = c7 && c7.scrollHeight - c7.scrollTop - c7.clientHeight < 40; z.hidden = !l.length; z.innerHTML = l.map(function (y) { var on = y.live.on, h = C.link(y.nom); return '<a class="hcl9' + (on ? ' on' : '') + '" href="' + (on ? h + '&t=l' : h) + '"><span class="av">' + C.av(y) + '</span><span><b>' + esc(y.nom) + '</b><small>' + (on ? t(['Live now · Join', 'En live · Rejoindre']) : 'Live ' + quand(y.live.at)) + '</small></span></a>'; }).join(''); rowShow(); if (low && c7) c7.scrollTop = c7.scrollHeight; };
    paint(); C.read('accueil', { tab: 'une' }).then(function (r) { LV = r.ronds || []; if (box.isConnected) paint(); }, function () {});
  }
  function take(r, low) { if (r.pareil) return; var old = mut, f = !ms; ms = r.ms; v = r.v; mut = r.muet; M.chat = { ms: ms, v: v, mut: mut, qui: me() && me().uid }; if (!box.isConnected || !box.querySelector('.co7')) return; list(low || f); if (old !== mut) foot(); }
  function load(w) { var k = ++turn; return C.read('chat', { v: v }).then(function (r) { if (k === turn && !busy) take(r); }, function (e) { if (w && !ms && box.isConnected) box.querySelector('.vd').textContent = C.err(e); }); }
  function next() { clearTimeout(tm); tm = setTimeout(function () { if (!box.isConnected) return; if (D.hidden || busy) { next(); return; } load().then(next); }, 4000); }
  function call(a, d, low) { busy = true; turn++; return HC.compte.api(a, d).then(function (r) { busy = false; take(r, low); }, function (e) { busy = false; if (e && e.err === 'muet') load(); throw e; }); }
  function send(e) { e.preventDefault(); var i = this.querySelector('input'), s = i.value.trim(), z = box.querySelector('.zft9 .er'), b = this.querySelector('[type=submit]'); if (!s || busy) return; b.disabled = true; z.textContent = ''; call('chat_ecris', { txt: s }, 1).then(function () { b.disabled = false; i.value = ''; }, function (x) { b.disabled = false; z.textContent = C.err(x); }); }
  /* envoyer une photo, un reel ou une vidéo : depuis l'appareil (seulement dans le chat) ou depuis son profil */
  var TI = { p: ['Send a photo', 'Envoyer une photo'], r: ['Send a reel', 'Envoyer un reel'], v: ['Send a video', 'Envoyer une vidéo'] }, VC = '<rect x="2.500" y="6" width="13" height="12" rx="3"/><path d="M15.500 10.500l6-3v9l-6-3"/>', UP = '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>';
  var RU = function () { return '<div class="zru9"><p>' + S(P.ok, 15) + '<span><b>' + t(['Allowed:', 'Accepté\u00a0:']) + '</b> ' + t(['lingerie, dance, twerk', 'lingerie, danse, twerk']) + '</span></p><p>' + S(P.no, 15) + '<span><b>' + t(['Not allowed:', 'Interdit\u00a0:']) + '</b> ' + t(['nudity, sexual acts, anyone under 18', 'nudité, actes sexuels, moins de 18 ans']) + '</span></p></div>'; };
  function media(K) {
    var g = C.dlg('<h2>' + t(TI[K]) + '</h2><p>' + t(['Everybody in the live chat will see it.', 'Tout le monde le verra dans le chat live.']) + '</p><label class="zqs9">' + S(UP, 21) + '<span>' + t(['From my phone or computer', 'Depuis mon téléphone ou ordinateur']) + '<small>' + t(['Only in the chat, for 30 days', 'Seulement dans le chat, pendant 30 jours']) + '</small></span><input type="file" accept="' + (K === 'p' ? 'image/*' : 'video/*') + '" data-h9="' + K + '"></label><button type="button" class="zqs9" data-prof>' + S(K === 'v' ? VC : P[K], 21) + '<span>' + t(['From my profile', 'Depuis mon profil']) + '<small>' + t(['Choose one already online', 'Choisir un contenu déjà en ligne']) + '</small></span></button>' + RU() + C.QT());
    g.classList.add('zsh9'); if (D.activeElement) D.activeElement.blur(); g.querySelector('[data-prof]').onclick = function () { g.close(); share(K); };
    g.querySelector('input').onchange = function () { var f = this.files[0]; if (!f) return; g.close(); C.compose(K, f, function (r) { turn++; take(r, 1); C.toast(['Sent in the chat.', 'Envoyé dans le chat.']); }, 1); };
  }
  /* partager une photo, une vidéo ou un reel de son profil */
  function share(K) {
    var id = '', L = M.moi && M.moi.liste || null, g = C.dlg('<h2>' + t(TI[K]) + '</h2><p>' + t({ p: ['Choose a photo from your profile.', 'Choisissez une photo de votre profil.'], v: ['Choose a video from your profile.', 'Choisissez une vidéo de votre profil.'], r: ['Choose a reel from your profile.', 'Choisissez un reel de votre profil.'] }[K]) + '</p>' + '<div class="zpk9"></div><form novalidate><input type="text" maxlength="500" autocomplete="off" placeholder="' + t(['Say something (optional)', 'Ajouter un mot (facultatif)']) + '" aria-label="' + t(['Say something (optional)', 'Ajouter un mot (facultatif)']) + '">' + RU() + '<div class="er" role="alert"></div><button type="submit" class="go">' + t(['Send', 'Envoyer']) + '</button></form>' + C.QT()), p = g.querySelector('.zpk9'), z = g.querySelector('.er');
    g.classList.add('zsh9'); function show() { if (!L) { p.innerHTML = '<p class="zsy9">' + t(['Loading...', 'Chargement...']) + '</p>'; return; } var l = L.filter(function (c) { return c.k === K && !c.cache; }); p.innerHTML = l.length ? l.map(function (c) { return '<button type="button" data-id="' + c.id + '" class="' + (c.id === id ? 'on' : '') + '" aria-pressed="' + (c.id === id) + '" aria-label="' + esc(c.txt || 'Photo') + '"><img alt="" src="' + esc(c.vig) + '" loading="lazy">' + (c.film ? '<span class="pl9">' + S(P.tv, 24) + '</span>' : '') + '<i>' + S(P.ok, 15) + '</i></button>'; }).join('') : '<p class="zsy9">' + t(K === 'p' ? ['No photo on your profile yet.', 'Pas encore de photo sur votre profil.'] : K === 'v' ? ['No video on your profile yet.', 'Pas encore de vidéo sur votre profil.'] : ['No reel on your profile yet.', 'Pas encore de reel sur votre profil.']) + '</p>'; }
    show(); HC.compte.api('moi').then(function (r) { M.moi = r; var a = JSON.stringify(L), n = JSON.stringify(r.liste); L = r.liste; if (g.isConnected && a !== n) show(); }, function (e) { if (!L) { L = []; p.textContent = C.err(e); } });
    g.addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (b) { id = b.dataset.id; z.textContent = ''; p.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); } });
    g.querySelector('form').onsubmit = function (e) { e.preventDefault(); if (g.busy) return; if (!id) { z.textContent = t({ p: ['Choose a photo first.', 'Choisissez d’abord une photo.'], v: ['Choose a video first.', 'Choisissez d’abord une vidéo.'], r: ['Choose a reel first.', 'Choisissez d’abord un reel.'] }[K]); return; } var b = g.querySelector('.go'); g.busy = true; b.disabled = true; call('chat_ecris', { cid: id, txt: g.querySelector('input').value.trim() }, 1).then(function () { g.busy = false; g.close(); }, function (x) { g.busy = false; b.disabled = false; z.textContent = C.err(x); }); };
  }
  function mute(m) {
    var n = '10', g = C.dlg('<h2>' + t(['Mute {n}', 'Couper la parole à {n}']).replace('{n}', esc(m.nom)) + '</h2><p>' + t(['This person can read the chat but can’t write.', 'Cette personne peut lire le chat mais ne peut plus écrire.']) + '</p>' + C.picks([['10', '10 min'], ['60', '1 h'], ['1440', '24 h']], n) + '<div class="er" role="alert"></div><button type="button" class="go">' + t(['Mute', 'Couper la parole']) + '</button>' + C.QT());
    g.addEventListener('click', function (e) { n = C.pick(g, e) || n; }); g.querySelector('.go').onclick = function () { var b = this; b.disabled = true; call('chat_muet', { uid: m.uid, min: +n }, 1).then(function () { g.close(); }, function (x) { b.disabled = false; g.querySelector('.er').textContent = C.err(x); }); };
  }
  /* les 3 points */
  function options(m) {
    var own = me() && m.uid === me().uid, mem = m.type === 'member', L = [], g, o = function (k, i, p, r) { L.push('<button type="button" class="zmo9' + (r ? ' rg' : '') + '" data-k="' + k + '">' + (i === 'mu' ? S(IC, 21) : S(P[i], 21)) + '<span>' + t(p).replace('{n}', esc(m.nom)) + '</span></button>'); };
    if (own || (cr() && mem)) o('del', 'rm', ['Delete message', 'Supprimer le message'], 1); if (!own && cr() && mem) { if (m.coupe) o('un', 'mu', ['Let {n} write again', 'Redonner la parole à {n}']); else o('mute', 'mu', ['Mute {n}', 'Couper la parole à {n}']); }
    if (!own) { o('rep', 'fl', ['Report', 'Signaler']); if (!cr()) o('blk', 'bl', ['Block {n}', 'Bloquer {n}']); }
    g = C.dlg('<h2>' + (own ? t(['My message', 'Mon message']) : esc(m.nom)) + '</h2>' + L.join('') + C.QT());
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'), k = b && b.dataset.k, bad = function (x) { C.toast(C.err(x)); }; if (!k) return; g.close();
      if (k === 'del') call('chat_retire', { n: m.n }).then(function () { C.toast(['Message deleted.', 'Message supprimé.']); }, bad); else if (k === 'un') call('chat_muet', { uid: m.uid, min: 0 }).catch(bad); else if (k === 'mute') mute(m);
      else if (k === 'blk') C.block(m, function () { v = ''; load(); }); else C.report('live', m.n, m.nom, ['Report this message', 'Signaler ce message'], m.txt.indexOf('#live:') ? m.txt : '', function () { v = ''; load(); });
    });
  }
  function see(m) {
    if (!m.m.src) { C.needs(0, ['You need an account to see the photos and videos of the chat.', 'Il faut un compte pour voir les photos et vidéos du chat.']); return; }
    var g = D.createElement('dialog'); g.className = 'zvu9'; g.innerHTML = (m.m.film ? '<video controls autoplay playsinline src="' + esc(m.m.src) + '" poster="' + esc(m.m.vig) + '"></video>' : '<img alt="" src="' + esc(m.m.src) + '">') + '<button type="button" aria-label="' + t(['Close', 'Fermer']) + '">' + S(P.no, 22) + '</button>'; D.body.appendChild(g); g.showModal();
    g.addEventListener('click', function (e) { if (e.target === g || e.target.closest('button')) g.close(); }); g.addEventListener('close', function () { g.remove(); });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset, m = ms && ms.filter(function (x) { return x.n === +(d.d9 || d.see); })[0];
    if ('back' in d) back(); else if ('in' in d) HC.go('connexion.html#membre'); else if (d.med) media(d.med); else if (m && d.d9) options(m); else if (m) see(m);
  });
  function show() { if (!box.isConnected) return; var k = M.chat, u = me() && me().uid; if (k && k.qui === u) { ms = k.ms; v = k.v; mut = k.mut; } else { ms = null; v = ''; mut = 0; } frame(); load(1); next(); }
  HC.keep(show); HC.onLang(function () { if (box.isConnected) frame(); });
  if (!me() || HC.compte.prete) show(); else HC.compte.check().then(function () { HC.compte.prete = 1; show(); }, show);
})();
