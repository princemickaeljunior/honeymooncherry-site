/* HoneymoonCherry — profil d'un créateur ou d'un membre, vu par les autres.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, C = HC.contenu, box = document.getElementById('pro'), M = C.memo, X = null, bad = null, tab = 'p', now = '', vue = null, turn = 0;
  var par = function (k) { return new URLSearchParams(location.search).get(k) || ''; };
  function draw() {
    if (!box.isConnected) return; var c = par('c'); if (c) { if (vue && box.dataset.v === c) vue(); return; }
    if (bad) { box.innerHTML = '<p class="vd"></p>'; box.firstChild.textContent = bad === 'parti' ? t(['This profile does not exist or is not available.', 'Ce profil n’existe pas ou n’est pas disponible.']) : t(['The profile can’t be loaded. Try again.', 'Le profil ne s’ouvre pas. Réessayez.']); return; }
    if (!X) { box.innerHTML = '<p class="vd">' + t(['Loading...', 'Chargement...']) + '</p>'; return; }
    var q = X.qui, me = HC.me(), mine = me && me.uid === q.uid; delete box.dataset.v; box.onclick = null;
    box.onchange = null; box.innerHTML = HC.tete(q, X.ferme ? X.nb : X.liste.length, mine ? '<button type="button" class="s1 s2" id="edi">' + C.S(C.P.ed, 18) + '<span>' + t(['Edit my profile', 'Modifier mon profil']) + '</span></button>' : '<button type="button" class="s1' + (X.suivi ? ' did' : '') + '" id="pf" aria-pressed="' + !!X.suivi + '">' + C.S(X.suivi === 1 ? C.P.ok : X.suivi ? C.P.lo : C.P.fo, 19) + '<span>' + (X.suivi === 1 ? t(['Following', 'Suivi']) : X.suivi ? t(['Request sent', 'Demande envoyée']) : q.prive ? t(['Ask for access', 'Demander l’accès']) : t(['Follow', 'Suivre'])) + '</span></button><button type="button" class="s1 s2" id="pm"' + (X.fil && X.fil.etat === 'attente' ? ' disabled' : '') + '>' + C.S(C.P.ma, 19) + '<span>' + (X.fil && X.fil.etat === 'attente' ? t(['Invitation sent', 'Invitation envoyée']) : t(['Private message', 'Message privé'])) + '</span></button><button type="button" class="dd" id="pd" aria-haspopup="menu" aria-label="' + t(['Options', 'Options']) + '">' + C.dots('').match(/<svg.*<\/svg>/)[0] + '</button>', X.suivis) + '<div id="mid" class="mi7"></div>'; var s7 = box.querySelector('[data-su7]'); if (s7) s7.onclick = function () { C.faces(X.suivis); };
    if (mine) document.getElementById('edi').onclick = function () { C.modif(Object.assign({}, q, M.moi && M.moi.qui), function (n) { if (M.moi) M.moi.qui = n; M.home = null; load(); }); };
    if (!mine) {
      document.getElementById('pf').onclick = function () { if (C.needs(0, ['You need an account to follow someone.', 'Il faut un compte pour suivre quelqu’un.'])) return; var b = this, on = X.suivi ? 0 : 1; b.disabled = true; HC.compte.api('suivre', { uid: q.uid, on: on }).then(function (r) { X.suivi = r.suivi; delete M.moi; M.home = null; if (r.suivi === 2) C.toast(['Request sent.', 'Demande envoyée.']); draw(); if (q.prive && !on) load(); }, function (e) { b.disabled = false; C.toast(C.err(e)); }); };
      document.getElementById('pm').onclick = function () { if (X.fil && X.fil.etat === 'ok') HC.go('espace.html?m=' + X.fil.id); else C.invite(q, function (f) { X.fil = f; if (f.etat === 'ok') HC.go('espace.html?m=' + f.id); else { draw(); C.toast(['Invitation sent.', 'Invitation envoyée.']); } }); };
    }
    if (!mine) document.getElementById('pd').onclick = function () { C.menu(this, [['fl', ['Report', 'Signaler'], function () { C.report('profil', q.uid, q.nom, ['Report this profile', 'Signaler ce profil'], '', load); }, 1], X.bloque ? ['ok', ['Unblock', 'Débloquer'], function () { HC.compte.api('debloque', { uid: q.uid }).then(function () { X.bloque = false; C.toast(['This person is unblocked.', 'Cette personne est débloquée.']); }, function (e) { C.toast(C.err(e)); }); }] : ['bl', ['Block this person', 'Bloquer cette personne'], function () { C.block(q, function () { X.bloque = true; X.suivi = false; draw(); }); }]]); };
    var o = { on: function (k) { tab = k; X.tab = k; }, qui: q, liste: X.liste, suivi: mine ? null : X.suivi, mine: false, tab: tab, page: function (id) { X.y = C.sc().scrollTop; HC.go('profil.html?u=' + encodeURIComponent(q.nom) + '&c=' + id); } };
    if (X.ferme) {
      document.getElementById('mid').innerHTML = '<div class="wt"><span class="lgi">' + C.S(C.P.lo, 30) + '</span><h2>' + (X.ferme === 'prive' ? t(['This account is private', 'Ce compte est privé']) : X.ferme === 'compte' ? t(['For people with an account', 'Réservé aux personnes avec un compte']) : t(['Nothing to see here', 'Rien à voir ici'])) + '</h2><p>' + (X.ferme === 'prive' ? (X.suivi ? t(['Your request is sent. You will see the photos and videos if it is accepted.', 'Votre demande est envoyée. Vous verrez les photos et vidéos si elle est acceptée.']) : t(['Ask for access to see the photos and videos.', 'Demandez l’accès pour voir les photos et vidéos.'])) : X.ferme === 'compte' ? t(['Log in to see the photos and videos.', 'Connectez-vous pour voir les photos et vidéos.']) : t(['This person keeps their photos and videos to themselves.', 'Cette personne garde ses photos et vidéos pour elle.'])) + '</p>' + (X.ferme === 'compte' ? '<button type="button" class="s1" id="li">' + t(['Log in', 'Se connecter']) + '</button>' : '') + '</div>';
      if (X.ferme === 'compte') document.getElementById('li').onclick = function () { HC.go('connexion.html#membre'); }; return;
    }
    C.grid(document.getElementById('mid'), o); if (X.y) { C.sc().scrollTop = X.y; X.y = 0; }
  }
  function load() { var u = par('u'), me = ++turn; return C.read('profil', { u: u }).then(function (r) { if (me !== turn) return; var old = X; bad = null; if (old && JSON.stringify([old.qui, old.liste, old.ferme, old.suivi, old.fil, old.suivis, old.bloque]) === JSON.stringify([r.qui, r.liste, r.ferme, r.suivi, r.fil, r.suivis, r.bloque])) return; r.tab = tab; r.y = old ? C.sc().scrollTop : 0; X = M['p' + u.toLowerCase()] = r; draw(); }, function (e) { if (me !== turn) return; X = null; bad = e && e.err || 'x'; draw(); }); }
  function show() {
    if (!box.isConnected) return; var u = par('u'), c = par('c');
    if (c) { vue = C.view(box, c, function () { HC.go('profil.html?u=' + encodeURIComponent(u)); }); return; }
    vue = null; if (u !== now) { now = u; X = M['p' + u.toLowerCase()] || null; tab = X && X.tab || 'p'; } bad = null; if (!X || !X.y) C.sc().scrollTop = 0; draw(); load();
  }
  HC.keep(show); HC.onLang(draw);
  var go = function () { if (box.isConnected) show(); };
  if (!HC.me()) show(); else if (HC.compte.prete) show(); else HC.compte.check().then(function () { HC.compte.prete = 1; go(); }, go);
})();
