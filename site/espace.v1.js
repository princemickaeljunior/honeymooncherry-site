/* HoneymoonCherry — espace modèle et espace membre. Étape 1 : le vrai profil et la déconnexion. Les contenus arrivent à l'étape 2.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, box = document.getElementById('esp');
  var MO = [['January', 'janvier'], ['February', 'février'], ['March', 'mars'], ['April', 'avril'], ['May', 'mai'], ['June', 'juin'], ['July', 'juillet'], ['August', 'août'], ['September', 'septembre'], ['October', 'octobre'], ['November', 'novembre'], ['December', 'décembre']];
  var IC = function (d, w) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var TXT = {
    ok: [['Your account is ready', 'Votre compte est prêt'], ['Adding your photos, videos, reels and stories is coming soon.', 'L’ajout de vos photos, vidéos, reels et stories arrive bientôt.']],
    wait: [['Your account is being checked', 'Votre compte est en cours de vérification'], ['We check every creator before the profile is visible on the site. Come back here to see the answer.', 'Nous vérifions chaque créateur avant de rendre son profil visible sur le site. Revenez ici pour voir la réponse.']],
    no: [['Your request was not accepted', 'Votre demande n’a pas été acceptée'], ['Your profile will not be visible on the site.', 'Votre profil ne sera pas visible sur le site.']]
  };
  function draw() {
    var m = HC.me(); if (!m || !box.isConnected) return;
    var cr = m.type === 'creator', x = TXT[m.status] || TXT.wait, n = function (v, l) { return '<span><b>' + v + '</b><i>' + t(l) + '</i></span>'; };
    box.innerHTML = '<section class="cv"><div class="pi"><div class="big"><span class="av"><i></i></span></div><div class="tx"><h1></h1><p class="bi">' + (cr ? t(['Creator', 'Créateur']) : t(['Member', 'Membre'])) +
      (m.birth ? '<br><span class="bd">' + IC('<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8C9 8 7 6.5 7 5s3-2.5 5 3c2-5.5 5-4.5 5-3s-2 3-5 3z"/>', 15) + '<span>' + t(['Birthday: ' + m.birth.d + ' ' + MO[m.birth.m - 1][0], 'Anniversaire\u00a0: ' + m.birth.d + ' ' + MO[m.birth.m - 1][1]]) + '</span></span>' : '') + '</p></div>' +
      '<div class="nb o1">' + n(0, ['Posts', 'Publications']) + (cr ? n(0, ['Live subscribers', 'Abonnés live']) : '') + n(0, ['Following', 'Suivis']) + '</div>' +
      '<div class="bt"><button type="button" class="s1 s2" id="out">' + IC('<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>', 19) + '<span>' + t(['Log off', 'Déconnexion']) + '</span></button></div></div></section>' +
      '<div class="wt"><h2>' + t(x[0]) + '</h2><p>' + t(x[1]) + '</p></div>';
    box.querySelector('h1').textContent = m.name; box.querySelector('.av i').textContent = (m.name || '?').charAt(0).toUpperCase();
    document.getElementById('out').onclick = function () { this.disabled = true; HC.compte.logout().then(function () { HC.go('index.html'); }); };
  }
  HC.onLang(draw); draw();
  var k = HC.me() && HC.me().type === 'member' ? '#membre' : '#modele';
  HC.compte.check().then(function (m) { if (!box.isConnected) return; if (m) draw(); else HC.redir('connexion.html' + k); }, function (e) {
    if (!box.isConnected) return;
    if (e && e.hc && window.firebase) { HC.compte.logout().then(function () { HC.redir('connexion.html' + k); }); return; }
    if (!HC.me()) { var p = document.createElement('p'); p.className = 'vd'; p.textContent = t(HC.compte.err(e)); box.replaceChildren(p); }
  });
})();
