/* HoneymoonCherry — profil d'un créateur ou d'un membre, vu par les autres.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, C = HC.contenu, box = document.getElementById('pro'), X = null, bad = null, tab = 'p', now = '', vue = null, turn = 0;
  var par = function (k) { return new URLSearchParams(location.search).get(k) || ''; };
  function draw() {
    if (!box.isConnected) return; var c = par('c'); if (c) { if (vue && box.dataset.v === c) vue(); return; }
    if (bad) { box.innerHTML = '<p class="vd"></p>'; box.firstChild.textContent = bad === 'parti' ? t(['This profile does not exist or is not available.', 'Ce profil n’existe pas ou n’est pas disponible.']) : t(['The profile can’t be loaded. Try again.', 'Le profil ne s’ouvre pas. Réessayez.']); return; }
    if (!X) { box.innerHTML = '<p class="vd">' + t(['Loading...', 'Chargement...']) + '</p>'; return; }
    var q = X.qui, me = HC.me(), mine = me && me.uid === q.uid; delete box.dataset.v; box.onclick = null;
    box.innerHTML = HC.tete(q, X.liste.length, mine ? '' : '<button type="button" class="s1' + (X.suivi ? ' did' : '') + '" id="pf" aria-pressed="' + !!X.suivi + '">' + C.S(X.suivi ? C.P.ok : C.P.fo, 19) + '<span>' + (X.suivi ? t(['Following', 'Suivi']) : t(['Follow', 'Suivre'])) + '</span></button><button type="button" class="s1 s2" id="pm"' + (X.fil && X.fil.etat === 'attente' ? ' disabled' : '') + '>' + C.S(C.P.ma, 19) + '<span>' + (X.fil && X.fil.etat === 'attente' ? t(['Invitation sent', 'Invitation envoyée']) : t(['Private message', 'Message privé'])) + '</span></button><button type="button" class="dd" id="pd" aria-haspopup="menu" aria-label="' + t(['Options', 'Options']) + '">' + C.dots('').match(/<svg.*<\/svg>/)[0] + '</button>') + '<div id="mid"></div>';
    if (!mine) {
      document.getElementById('pf').onclick = function () { if (C.needs(0, ['You need an account to follow someone.', 'Il faut un compte pour suivre quelqu’un.'])) return; var b = this, on = X.suivi ? 0 : 1; b.disabled = true; HC.compte.api('suivre', { uid: q.uid, on: on }).then(function () { X.suivi = !!on; draw(); }, function (e) { b.disabled = false; C.toast(C.err(e)); }); };
      document.getElementById('pm').onclick = function () { if (X.fil && X.fil.etat === 'ok') HC.go('espace.html?m=' + X.fil.id); else C.invite(q, function (f) { X.fil = f; if (f.etat === 'ok') HC.go('espace.html?m=' + f.id); else { draw(); C.toast(['Invitation sent.', 'Invitation envoyée.']); } }); };
    }
    if (!mine) document.getElementById('pd').onclick = function () { C.menu(this, [['fl', ['Report', 'Signaler'], function () { C.report('profil', q.uid, q.nom, ['Report this profile', 'Signaler ce profil'], '', load); }, 1], X.bloque ? ['ok', ['Unblock', 'Débloquer'], function () { HC.compte.api('debloque', { uid: q.uid }).then(function () { X.bloque = false; C.toast(['This person is unblocked.', 'Cette personne est débloquée.']); }, function (e) { C.toast(C.err(e)); }); }] : ['bl', ['Block this person', 'Bloquer cette personne'], function () { C.block(q, function () { X.bloque = true; X.suivi = false; draw(); }); }]]); };
    var o = { qui: q, liste: X.liste, mine: false, tab: tab, page: function (id) { tab = o.tab; HC.go('profil.html?u=' + encodeURIComponent(q.nom) + '&c=' + id); }, blocked: function () { X.bloque = true; }, redo: draw }; C.grid(document.getElementById('mid'), o);
  }
  function load() { var u = par('u'), me = ++turn; return C.read('profil', { u: u }).then(function (r) { if (me !== turn) return; X = r; bad = null; draw(); }, function (e) { if (me !== turn) return; X = null; bad = e && e.err || 'x'; draw(); }); }
  function show() {
    if (!box.isConnected) return; var u = par('u'), c = par('c');
    if (c) { vue = C.view(box, c, function () { HC.go('profil.html?u=' + encodeURIComponent(u)); }); box.closest('main').scrollTop = 0; return; }
    vue = null; if (u !== now) { now = u; X = null; tab = 'p'; } draw(); load();
  }
  HC.keep(show); HC.onLang(draw);
  var go = function () { if (box.isConnected) show(); };
  if (HC.me()) HC.compte.check().then(go, go); else show();
})();
