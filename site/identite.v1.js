/* HoneymoonCherry — vérification d'identité du créateur : pièce d'identité + selfie, envoyés au serveur privé du site.
   Utilisé à la fin de l'inscription, et dans l'espace si les photos manquent.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  if (HC.identite) return;
  var t = HC.t, IC = function (d) { return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var OK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>', CARD = '<rect x="3" y="5" width="18" height="14" rx="2.500"/><circle cx="8.500" cy="11" r="2"/><path d="M5.500 16c.5-1.800 1.600-2.500 3-2.500s2.500.7 3 2.500M14.500 10h4M14.500 13.500h4"/>', CAM = '<path d="M4 8h4l2-3h4l2 3h4v12H4z"/><circle cx="12" cy="13.500" r="3.500"/>';
  var ERR = {
    image: ['This photo can’t be read. Take another one.', 'Cette photo est illisible. Prenez-en une autre.'],
    trop: ['Too many tries. Try again in one hour.', 'Trop d’essais. Réessayez dans une heure.'],
    photos: ['Add the two photos first.', 'Ajoutez d’abord les deux photos.']
  };
  /* réduit la photo avant l'envoi : plus rapide, et les infos cachées (lieu, téléphone) disparaissent */
  function small(f) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(f), i = new Image();
      i.onload = function () {
        var k = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
        c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .88));
      };
      i.onerror = function () { URL.revokeObjectURL(u); no({ code: 'image' }); }; i.src = u;
    });
  }
  /* box : où dessiner ; done : après l'envoi */
  HC.identite = function (box, done, seen, age) { /* age : membre qui veut ouvrir les pages 18+ */
    var P = seen || {}, pic = {}, busy = '', msg = null;
    function row(q, ic, n, h, add, on) {
      return '<label class="up' + (P[q] ? ' d' : '') + '"><input type="file" accept="image/*" data-q="' + q + '"' + (busy ? ' disabled' : '') + '>' + (pic[q] ? '<img class="th" alt="" src="' + pic[q] + '">' : '<i class="a">' + IC(P[q] ? OK : ic) + '</i>') + '<div><b>' + t(n) + '</b><span>' + (busy === q ? t(['Sending...', 'Envoi en cours...']) : P[q] ? t(on) : t(h)) + '</span></div><em>' + (P[q] ? t(['Change', 'Changer']) : t(add)) + '</em></label>';
    }
    function draw() {
      if (!box.isConnected) return;
      box.innerHTML = '<div class="vf"><h1 tabindex="-1">' + t(age ? ['Verify your age', 'Vérifiez votre âge'] : ['Verify your identity', 'Vérifiez votre identité']) + '</h1><p>' + t(age ? ['One time only. Our team checks it, then every 18+ page opens.', 'Une seule fois. Notre équipe vérifie, puis toutes les pages 18+ s’ouvrent.'] : ['HoneymoonCherry is for adults only. We check every creator before the profile is visible.', 'HoneymoonCherry est réservé aux adultes. Nous vérifions chaque créateur avant de rendre son profil visible.']) + '</p>' +
        row('piece', CARD, ['Identity document', 'Pièce d’identité'], ['Identity card or passport, photo side', 'Carte d’identité ou passeport, côté photo'], ['Add', 'Ajouter'], ['Photo received', 'Photo bien reçue']) +
        row('selfie', CAM, ['Selfie with the document', 'Selfie avec la pièce'], ['Your face and the document clearly visible', 'Votre visage et la pièce bien visibles'], ['Add', 'Ajouter'], ['Photo received', 'Photo bien reçue']) +
        '<div class="er" role="alert">' + (msg ? t(msg) : '') + '</div><button type="button" class="go"' + (busy ? ' disabled' : '') + '>' + (busy === 'go' ? t(['Sending...', 'Envoi en cours...']) : t(['Send', 'Envoyer'])) + '</button>' +
        '<div class="nt"><b>' + t(['Your photos are protected', 'Vos photos sont protégées']) + '</b><ul>' +
        [['They are only used to check your identity and your age (18+).', 'Elles servent seulement à vérifier votre identité et votre âge (18 ans et plus).'],
         ['Only the HoneymoonCherry team sees them. No facial recognition is used.', 'Seule l’équipe HoneymoonCherry les voit. Aucune reconnaissance faciale n’est utilisée.'],
         ['They are deleted as soon as we answer, and after 30 days at the latest.', 'Elles sont supprimées dès notre réponse, et au plus tard après 30 jours.'],
         ['You can hide the document number and the address. Leave your photo, name, date of birth and expiry date visible.', 'Vous pouvez cacher le numéro de la pièce et l’adresse. Laissez visibles votre photo, votre nom, votre date de naissance et la date de validité.'],
         ['To see or delete your data: contact@honeymooncherry.com. You can also contact the CNIL.', 'Pour voir ou supprimer vos données\u00a0: contact@honeymooncherry.com. Vous pouvez aussi vous adresser à la CNIL.']].map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + '</ul></div></div>';
      box.querySelectorAll('input').forEach(function (n) { n.onchange = function () { if (n.files[0]) send(n.dataset.q, n.files[0]); }; });
      box.querySelector('.go').onclick = finish;
    }
    function bad(e) { busy = ''; msg = ERR[e && (e.code || e.err)] || HC.compte.err(e); draw(); }
    function send(q, f) {
      busy = q; msg = null; draw();
      small(f).then(function (d) { return HC.compte.api('photo', { q: q, img: d.split(',')[1] }).then(function (r) { P.piece = r.piece; P.selfie = r.selfie; pic[q] = d; busy = ''; draw(); }); }).catch(bad);
    }
    function finish() {
      if (busy) return; if (!P.piece || !P.selfie) { msg = ERR.photos; draw(); return; }
      busy = 'go'; msg = null; draw(); HC.compte.api(age ? 'age_envoi' : 'envoi').then(done, bad);
    }
    draw(); return draw;
  };
})();
