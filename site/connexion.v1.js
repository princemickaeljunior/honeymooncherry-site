/* HoneymoonCherry — connexion à l'espace modèle ou membre, mot de passe oublié.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, $ = function (i) { return document.getElementById(i); }, lost = false, busy = false, msg = null;
  var kind = function () { return location.hash === '#membre' ? 'member' : 'creator'; };
  function say(p, ok) { msg = p ? [p, ok] : null; $('ler').textContent = p ? t(p) : ''; $('ler').className = 'er' + (ok ? ' ok' : ''); }
  function show() {
    var m = HC.me(), mo; if (m && m.type === kind()) { HC.redir('espace.html'); return; } /* déjà dans cet espace */
    mo = kind() === 'creator';
    $('lgt').textContent = lost ? t(['Forgot password', 'Mot de passe oublié']) : mo ? t(['Model space', 'Espace modèle']) : t(['Community space', 'Espace communauté']);
    $('lhi').textContent = lost ? t(['Get a link by email to choose a new one.', 'Recevez un lien par e-mail pour en choisir un nouveau.']) : m ? t(['You are logged in as {n}. Logging in here closes that session.', 'Vous êtes connecté avec {n}. Se connecter ici ferme cette session.']).replace('{n}', m.name) : t(['Log in to open your space.', 'Connectez-vous pour ouvrir votre espace.']);
    $('lgu').textContent = lost ? t(['Email', 'E-mail']) : t(['Email or username', 'E-mail ou pseudo']);
    $('lpf').hidden = lost; $('lgo').textContent = lost ? t(['Send the link', 'Envoyer le lien']) : t(['Log in', 'Se connecter']);
    $('lfg').textContent = lost ? t(['Back to login', 'Retour à la connexion']) : t(['Forgot password?', 'Mot de passe oublié\u00a0?']);
    $('lgs').textContent = mo ? t(['Become a model', 'Devenir modèle']) : t(['Join the Cherry Community', 'Rejoindre la Communauté Cherry']);
    $('lgs').href = 'inscription.html#' + (mo ? 'creator' : 'member');
    document.querySelectorAll('[data-m]').forEach(function (x) { x.hidden = (x.dataset.m === 'modele') !== mo; });
    if (msg) say(msg[0], msg[1]);
  }
  $('lfg').onclick = function () { if (busy) return; lost = !lost; say(); show(); $('lid').focus(); };
  $('lgn').onsubmit = function (e) {
    e.preventDefault(); if (busy) return;
    var id = $('lid').value.trim(), pw = $('lpw').value, k = kind(); say();
    if (!id || (!lost && !pw)) { say(lost ? ['Enter your email.', 'Écrivez votre e-mail.'] : ['Fill in both fields.', 'Remplissez les deux cases.']); return; }
    if (lost && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id)) { say(['This email is not valid.', 'Cet e-mail n’est pas valide.']); return; }
    busy = true; $('lgo').disabled = true;
    (lost ? HC.compte.forgot(k, id).then(function () { say(['If an account exists with this email, the link has been sent. Check your spam too.', 'Si un compte existe avec cet e-mail, le lien est parti. Regardez aussi dans vos spams.'], true); })
      : HC.compte.login(k, id, pw).then(function () { HC.go('espace.html'); }))
      .catch(function (x) { say(HC.compte.err(x)); }).then(function () { busy = false; var b = $('lgo'); if (b) b.disabled = false; });
  };
  HC.keep(function () { if (busy) return; lost = false; say(); show(); });
  HC.onLang(show); show();
})();
