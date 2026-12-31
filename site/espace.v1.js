/* HoneymoonCherry — espace modèle et espace membre : profil, vérification d'identité, déconnexion, suppression du compte.
   Les contenus (photos, vidéos, reels, stories, commentaires) viennent de contenu.v1.js.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, C = HC.contenu, box = document.getElementById('esp'), ph = null, cod = null, X = C.memo.moi && HC.me() && C.memo.moi.qui.uid === HC.me().uid ? C.memo.moi : null, bad = '', tab = C.memo.tab || 'p', vue = null, O = null;
  var TXT = {
    wait: [['Your account is being checked', 'Votre compte est en cours de vérification'], ['Our team checks your identity and answers you by email.', 'Notre équipe vérifie votre identité et vous répond par e-mail.']],
    no: [['Your request was not accepted', 'Votre demande n’a pas été acceptée'], ['We have sent you the reason by email.', 'Nous vous avons envoyé la raison par e-mail.']]
  };
  var WHY = [['I no longer use it', 'Je ne m’en sers plus'], ['I use another site', 'J’utilise un autre site'], ['I had a problem with someone', 'J’ai eu un problème avec quelqu’un'], ['For my private life', 'Pour ma vie privée'], ['The site does not suit me', 'Le site ne me convient pas'], ['Other', 'Autre']];
  function date(ms) { return new Date(ms).toLocaleDateString(HC.lang() === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }

  function draw() {
    var m = HC.me(); if (!m || !box.isConnected) return;
    var cr = m.type === 'creator', x = TXT[m.status] || TXT.wait, on = m.status === 'ok' && !m.bye && m.mail !== false, c = on && new URLSearchParams(location.search).get('c'), f = on && new URLSearchParams(location.search).get('m');
    var pg = on && new URLSearchParams(location.search).get('p'), t9 = on && new URLSearchParams(location.search).get('t');
    if (pg === 'saved') { if (vue && box.dataset.v === 'saved') vue(); else { vue = C.saved(box); } return; }
    if (pg) { if (vue && box.dataset.v === 'reglages') vue(); else { vue = HC.reglages(box, pg, leave); } return; }
    if (t9) { tab = C.memo.tab = t9; C.memo.y = 0; history.replaceState(history.state, '', 'espace.html'); }
    if (f) { if (vue && box.dataset.v === 'f' + f) vue(); else vue = C.thread(box, +f, function () { tab = C.memo.tab = 'm'; HC.go('espace.html'); }); return; }
    if (c) { if (vue && box.dataset.v === c) vue(); else vue = C.view(box, c, function () { HC.go('espace.html'); }); return; }
    vue = null; delete box.dataset.v; box.onclick = box.onchange = null;
    box.innerHTML = HC.tete(X ? Object.assign({ vide: 1 }, X.qui) : { nom: m.name, type: m.type, jour: m.birth && m.birth.d, mois: m.birth && m.birth.m, photo: m.photo }, X ? X.liste.length : 0,
      on ? '<button type="button" class="s1 s2" id="edi">' + C.S(C.P.ed, 18) + '<span>' + t(['Edit my profile', 'Modifier mon profil']) + '</span></button>' : '<button type="button" class="s1 s2" id="out">' + C.S('<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>', 19) + '<span>' + t(['Log off', 'Déconnexion']) + '</span></button>', X ? X.suivis : []) + (on ? '<div id="mid" class="mi7"></div>' : '<div class="mi7"><div id="mid"></div>') +
      (m.bye || on ? '' : '<button type="button" class="qc" id="bye">' + t(['Delete my account', 'Supprimer mon compte']) + '</button>') + (on ? '' : '</div>');
    var s7 = box.querySelector('[data-su7]'); if (s7) s7.onclick = function () { C.faces(X ? X.suivis : []); };
    if (on) { document.getElementById('edi').onclick = edit; var v9 = box.querySelector('[data-bio]'); if (v9) v9.onclick = edit; }
    if (!on) document.getElementById('out').onclick = function () { this.disabled = true; HC.compte.logout().then(function () { HC.go('index.html'); }); };
    if (!m.bye && !on) document.getElementById('bye').onclick = leave;
    var mid = document.getElementById('mid');
    if (m.mail === false) {
      if (!cod) cod = {}; if (cod.el && cod.el.isConnected) return;
      var w = cod.el = document.createElement('div'); mid.appendChild(w);
      cod.draw = HC.code(w, { mail: m.email, nom: m.name, deja: 1, auto: !cod.sent }, function (p) { return HC.compte.prove(m.type, p).then(function () { draw(); mine(); }); }); cod.sent = 1;
    } else if (m.bye) {
      mid.innerHTML = '<div class="wt"><h2>' + t(['Your account will be deleted on ' + date(m.bye), 'Votre compte sera supprimé le ' + date(m.bye)]) + '</h2><p>' + t(['Your profile is hidden until then. Changed your mind? You can cancel.', 'Votre profil est caché jusque-là. Vous avez changé d’avis\u00a0? Vous pouvez annuler.']) + '</p><button type="button" class="s1" id="stay">' + t(['Keep my account', 'Garder mon compte']) + '</button><div class="er" role="alert"></div></div>';
      document.getElementById('stay').onclick = function () { var b = this; b.disabled = true; HC.compte.api('rester').then(function () { m.bye = 0; HC.setMe(m); draw(); mine(); }, function (e) { b.disabled = false; mid.querySelector('.er').textContent = t(HC.compte.err(e)); }); };
    } else if (cr && m.status === 'wait' && ph && !(ph.piece && ph.selfie)) HC.identite(mid, function () { ph = { piece: true, selfie: true }; draw(); }, ph);
    else if (on) { if (X) { O = C.grid(mid, G()); if (C.memo.y) { C.sc().scrollTop = C.memo.y; C.memo.y = 0; } } else mid.innerHTML = '<p class="vd">' + (bad || t(['Loading...', 'Chargement...'])) + '</p>'; }
    else if (!(cr && m.status === 'wait' && !ph)) mid.innerHTML = '<div class="wt"><h2>' + t(x[0]) + '</h2><p>' + t(x[1]) + '</p></div>';
  }

  /* mes contenus */
  function G() {
    var keep = function (h) { C.memo.y = C.sc().scrollTop; HC.go(h); };
    return { on: function (k) { tab = C.memo.tab = k; }, boite: X.boite, lu: function (b) { X.boite = b; }, fil: function (id) { keep('espace.html?m=' + id); }, qui: X.qui, liste: X.liste, mine: true, tab: tab, page: function (id) { keep('espace.html?c=' + id); }, add: function (c) { X.liste.unshift(c); tab = C.memo.tab = c.k; C.memo.y = C.sc().scrollTop; draw(); } };
  }
  /* affiché tout de suite avec ce qui est déjà connu, puis mis à jour seulement si quelque chose a changé */
  function mine() {
    var m = HC.me(); if (!m || m.status !== 'ok' || m.bye || m.mail === false) return;
    return HC.compte.api('moi').then(function (r) {
      var same = X && JSON.stringify([X.qui, X.liste, X.suivis, X.boite]) === JSON.stringify([r.qui, r.liste, r.suivis, r.boite]); bad = ''; m = HC.me(); if (m && m.photo !== r.qui.photo) { m.photo = r.qui.photo; HC.setMe(m); } if (same) return;
      X = C.memo.moi = r; if (box.isConnected && !vue) { C.memo.y = C.memo.y || C.sc().scrollTop; draw(); }
    }, function (e) { if (X) return; bad = C.esc(C.err(e)); draw(); });
  }
  /* nouveaux messages et invitations : regardés toutes les 20 secondes, sans refaire la page */
  function watch() { setTimeout(function () { if (!box.isConnected) return; if (!X || vue || document.hidden) { watch(); return; } HC.compte.api('boite').then(function (r) { if (!X || JSON.stringify(r.boite) === JSON.stringify(X.boite)) return; X.boite = r.boite; if (O && !vue && document.getElementById('tabs')) O.refresh(r.boite); }, function () {}).then(watch); }, 20000); }
  watch();
  /* modifier mon profil : photo, bannière, description, lien (créateur) */
  function edit() {
    if (!X) return; var q = X.qui, cr = q.type === 'creator', N = {}, g = C.dlg('<h2>' + t(['Edit my profile', 'Modifier mon profil']) + '</h2><div class="pf9"><label class="cv9"><span></span><b>' + C.S(C.P.p, 18) + t(['Banner', 'Bannière']) + '</b><input type="file" accept="image/*" data-n="c"></label><label class="av9"><span class="av"></span><b>' + C.S(C.P.p, 17) + '</b><input type="file" accept="image/*" data-n="a" aria-label="' + t(['Profile photo', 'Photo de profil']) + '"></label></div><form novalidate><label class="f"><span>' + t(['About me', 'À propos de moi']) + '</span><textarea rows="3" maxlength="200"></textarea></label>' +
      (cr ? '<label class="f"><span>' + t(['Link to your platform (optional)', 'Lien vers votre plateforme (facultatif)']) + '</span><input type="url" inputmode="url" maxlength="200" autocapitalize="none" placeholder="https://" data-url></label>' : '') + '<div class="er" role="alert"></div><button type="submit" class="go">' + t(['Save', 'Enregistrer']) + '</button></form>' + C.QT());
    var $ = function (z) { return g.querySelector(z); }, er = $('.er'), l = $('[data-url]');
    var pic = function () { $('.av9 .av').innerHTML = N.a ? '<img alt="" src="data:image/jpeg;base64,' + N.a.vig + '">' : C.av(q); $('.cv9 span').innerHTML = N.c ? '<img alt="" src="data:image/jpeg;base64,' + N.c.vig + '">' : q.cover ? '<img alt="" src="' + C.esc(q.cover) + '">' : ''; };
    pic(); $('textarea').value = q.bio || ''; if (l) l.value = q.lien || '';
    g.addEventListener('change', function (e) { var f = e.target.files && e.target.files[0], k = e.target.dataset.n; if (!f || g.busy) return; e.target.value = ''; er.textContent = ''; C.photo(f, k === 'a' ? 640 : 1800, k === 'a' ? 1 : 0).then(function (x) { N[k] = x; pic(); }, function (x) { er.textContent = C.err(x); }); });
    $('form').onsubmit = async function (e) {
      e.preventDefault(); if (g.busy) return; var b = $('.go'); g.busy = true; b.disabled = true; b.textContent = t(['Saving...', 'Enregistrement...']); er.textContent = '';
      try { X.qui = (await HC.compte.api('presente', { bio: $('textarea').value.trim(), lien: l ? l.value.trim() : '' })).qui; for (var k of ['c', 'a']) if (N[k]) { X.qui = (await C.send(k, N[k])).qui; delete N[k]; } g.busy = false; g.close(); var m = HC.me(); m.photo = X.qui.photo; HC.setMe(m); C.memo.y = C.sc().scrollTop; draw(); C.toast(['Your profile is saved.', 'Votre profil est enregistré.']); }
      catch (x) { g.busy = false; b.disabled = false; b.textContent = t(['Save', 'Enregistrer']); er.textContent = C.err(x); }
    };
  }

  /* supprimer son compte : membre tout de suite, créateur après 7 jours */
  function leave() {
    var m = HC.me(), cr = m.type === 'creator', g = document.createElement('dialog'), busy = false; g.className = 'sh';
    g.innerHTML = '<h2>' + t(['Delete my account?', 'Supprimer mon compte\u00a0?']) + '</h2><p>' + (cr ? t(['Your profile is hidden right away. Your account is deleted after 7 days. You can cancel until then.', 'Votre profil est caché tout de suite. Votre compte est supprimé après 7 jours. Vous pouvez annuler jusque-là.']) : t(['Your account and your information are deleted right away. This can’t be undone.', 'Votre compte et vos informations sont supprimés tout de suite. C’est définitif.'])) + '</p><form novalidate>' +
      '<label class="f"><span>' + (cr ? t(['Reason', 'Motif']) : t(['Reason (optional)', 'Motif (facultatif)'])) + '</span><select><option value="">' + t(['Choose', 'Choisir']) + '</option>' + WHY.map(function (w) { return '<option value="' + w[1] + '">' + t(w) + '</option>'; }).join('') + '</select></label>' +
      (cr ? '<label class="f"><span>' + t(['Tell us more (optional)', 'Dites-nous en plus (facultatif)']) + '</span><textarea rows="2" maxlength="600"></textarea></label>' : '') +
      '<label class="f"><span>' + t(['Your password', 'Votre mot de passe']) + '</span><input type="password" autocomplete="current-password"></label><div class="er" role="alert"></div><button type="submit" class="go rg">' + t(['Delete my account', 'Supprimer mon compte']) + '</button></form><button type="button" class="qt">' + t(['Cancel', 'Annuler']) + '</button>';
    document.body.appendChild(g); g.showModal(); g.addEventListener('close', function () { g.remove(); }); g.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); });
    g.querySelector('.qt').onclick = function () { if (!busy) g.close(); };
    g.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); if (busy) return;
      var y = g.querySelector('.er'), w = g.querySelector('select').value, a = g.querySelector('textarea'), p = g.querySelector('input').value, b = g.querySelector('.go');
      if (cr && !w) { y.textContent = t(['Choose a reason.', 'Choisissez un motif.']); return; }
      if (!p) { y.textContent = t(['Enter your password.', 'Écrivez votre mot de passe.']); return; }
      busy = true; b.disabled = true; y.textContent = '';
      HC.compte.leave(p, w, a ? a.value.trim() : '').then(function (j) { busy = false; g.close(); if (j.fini) HC.go('index.html'); else draw(); }, function (x) {
        busy = false; b.disabled = false; y.textContent = t(x && x.err === 'cle' ? ['Deletion is not available yet. Write to contact@honeymooncherry.com.', 'La suppression n’est pas encore ouverte. Écrivez à contact@honeymooncherry.com.'] : x && /wrong-password|invalid-credential|invalid-login/.test(x.code) ? ['Wrong password.', 'Mot de passe incorrect.'] : HC.compte.err(x));
      });
    };
  }

  HC.keep(function () { if (!C.memo.y) C.sc().scrollTop = 0; draw(); if (!vue) mine(); }); HC.onLang(draw); draw();
  var k = (HC.me() ? HC.me().type === 'member' : location.hash === '#membre') ? '#membre' : '#modele'; /* le lien des e-mails dit quel espace ouvrir */
  HC.compte.check().then(function (m) {
    if (!box.isConnected) return; if (!m) { HC.redir('connexion.html' + k); return; }
    if (m.type !== 'creator' || m.status !== 'wait') { draw(); return mine(); }
    return HC.compte.api('etat').then(function (r) { ph = r; }, function () { ph = { piece: true, selfie: true }; }).then(draw);
  }, function (e) {
    if (!box.isConnected) return;
    if (e && e.hc && window.firebase) { HC.compte.logout().then(function () { HC.redir('connexion.html' + k); }); return; }
    if (HC.me() && !X) { bad = C.esc(C.err(e)); draw(); }
    if (!HC.me()) { var p = document.createElement('p'); p.className = 'vd'; p.textContent = t(HC.compte.err(e)); box.replaceChildren(p); }
  });
})();
