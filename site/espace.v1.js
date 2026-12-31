/* HoneymoonCherry — espace modèle et espace membre : profil, vérification d'identité, déconnexion, suppression du compte.
   Les contenus arrivent à l'étape 2.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, box = document.getElementById('esp'), ph = null, cod = null;
  var MO = [['January', 'janvier'], ['February', 'février'], ['March', 'mars'], ['April', 'avril'], ['May', 'mai'], ['June', 'juin'], ['July', 'juillet'], ['August', 'août'], ['September', 'septembre'], ['October', 'octobre'], ['November', 'novembre'], ['December', 'décembre']];
  var IC = function (d, w) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var TXT = {
    ok: [['Your account is ready', 'Votre compte est prêt'], ['Adding your photos, videos, reels and stories is coming soon.', 'L’ajout de vos photos, vidéos, reels et stories arrive bientôt.']],
    wait: [['Your account is being checked', 'Votre compte est en cours de vérification'], ['Our team checks your identity and answers you by email.', 'Notre équipe vérifie votre identité et vous répond par e-mail.']],
    no: [['Your request was not accepted', 'Votre demande n’a pas été acceptée'], ['We have sent you the reason by email.', 'Nous vous avons envoyé la raison par e-mail.']]
  };
  var WHY = [['I no longer use it', 'Je ne m’en sers plus'], ['I use another site', 'J’utilise un autre site'], ['I had a problem with someone', 'J’ai eu un problème avec quelqu’un'], ['For my private life', 'Pour ma vie privée'], ['The site does not suit me', 'Le site ne me convient pas'], ['Other', 'Autre']];
  function date(ms) { return new Date(ms).toLocaleDateString(HC.lang() === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }

  function draw() {
    var m = HC.me(); if (!m || !box.isConnected) return;
    var cr = m.type === 'creator', x = TXT[m.status] || TXT.wait, n = function (v, l) { return '<span><b>' + v + '</b><i>' + t(l) + '</i></span>'; };
    box.innerHTML = '<section class="cv"><div class="pi"><div class="big"><span class="av"><i></i></span></div><div class="tx"><h1></h1><p class="bi">' + (cr ? t(['Creator', 'Créateur']) : t(['Member', 'Membre'])) +
      (m.birth ? '<br><span class="bd">' + IC('<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8C9 8 7 6.5 7 5s3-2.5 5 3c2-5.5 5-4.5 5-3s-2 3-5 3z"/>', 15) + '<span>' + t(['Birthday: ' + m.birth.d + ' ' + MO[m.birth.m - 1][0], 'Anniversaire\u00a0: ' + m.birth.d + ' ' + MO[m.birth.m - 1][1]]) + '</span></span>' : '') + '</p></div>' +
      '<div class="nb o1">' + n(0, ['Posts', 'Publications']) + (cr ? n(0, ['Live subscribers', 'Abonnés live']) : '') + n(0, ['Following', 'Suivis']) + '</div>' +
      '<div class="bt"><button type="button" class="s1 s2" id="out">' + IC('<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>', 19) + '<span>' + t(['Log off', 'Déconnexion']) + '</span></button></div></div></section><div id="mid"></div>' +
      (m.bye ? '' : '<button type="button" class="qc" id="bye">' + t(['Delete my account', 'Supprimer mon compte']) + '</button>');
    box.querySelector('h1').textContent = m.name; box.querySelector('.av i').textContent = (m.name || '?').charAt(0).toUpperCase();
    document.getElementById('out').onclick = function () { this.disabled = true; HC.compte.logout().then(function () { HC.go('index.html'); }); };
    if (!m.bye) document.getElementById('bye').onclick = leave;
    var mid = document.getElementById('mid');
    if (m.mail === false) {
      if (!cod) cod = {}; if (cod.el && cod.el.isConnected) return;
      var w = cod.el = document.createElement('div'); mid.appendChild(w);
      cod.draw = HC.code(w, { mail: m.email, nom: m.name, deja: 1, auto: !cod.sent }, function (p) { return HC.compte.prove(m.type, p).then(function () { draw(); }); }); cod.sent = 1;
    } else if (m.bye) {
      mid.innerHTML = '<div class="wt"><h2>' + t(['Your account will be deleted on ' + date(m.bye), 'Votre compte sera supprimé le ' + date(m.bye)]) + '</h2><p>' + t(['Your profile is hidden until then. Changed your mind? You can cancel.', 'Votre profil est caché jusque-là. Vous avez changé d’avis\u00a0? Vous pouvez annuler.']) + '</p><button type="button" class="s1" id="stay">' + t(['Keep my account', 'Garder mon compte']) + '</button><div class="er" role="alert"></div></div>';
      document.getElementById('stay').onclick = function () { var b = this; b.disabled = true; HC.compte.api('rester').then(function () { m.bye = 0; HC.setMe(m); draw(); }, function (e) { b.disabled = false; mid.querySelector('.er').textContent = t(HC.compte.err(e)); }); };
    } else if (cr && m.status === 'wait' && ph && !(ph.piece && ph.selfie)) HC.identite(mid, function () { ph = { piece: true, selfie: true }; draw(); }, ph);
    else if (!(cr && m.status === 'wait' && !ph)) mid.innerHTML = '<div class="wt"><h2>' + t(x[0]) + '</h2><p>' + t(x[1]) + '</p></div>';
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

  HC.onLang(draw); draw();
  var k = (HC.me() ? HC.me().type === 'member' : location.hash === '#membre') ? '#membre' : '#modele'; /* le lien des e-mails dit quel espace ouvrir */
  HC.compte.check().then(function (m) {
    if (!box.isConnected) return; if (!m) { HC.redir('connexion.html' + k); return; }
    if (m.type !== 'creator' || m.status !== 'wait') { draw(); return; }
    return HC.compte.api('etat').then(function (r) { ph = r; }, function () { ph = { piece: true, selfie: true }; }).then(draw);
  }, function (e) {
    if (!box.isConnected) return;
    if (e && e.hc && window.firebase) { HC.compte.logout().then(function () { HC.redir('connexion.html' + k); }); return; }
    if (!HC.me()) { var p = document.createElement('p'); p.className = 'vd'; p.textContent = t(HC.compte.err(e)); box.replaceChildren(p); }
  });
})();
