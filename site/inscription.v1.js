/* HoneymoonCherry — inscription : 5 questions l'une après l'autre, puis le formulaire, puis la création du compte.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  var t = HC.t, box = document.getElementById('ins');
  var OT = ['Other', 'Autre'], NO = ['None', 'Aucun'], PM = ['Yes, I use one', 'Oui, j’en utilise une'];
  var ONE = ['Choose one answer.', 'Choisissez une réponse.'], MANY = ['You can choose several answers.', 'Vous pouvez choisir plusieurs réponses.'];
  /* listes : one = une seule réponse */
  var BIRTH = { id: 'birth', q: ['When is your birthday?', 'Quelle est votre date d’anniversaire\u00a0?'], h: ['Your profile shows the day and month, never the year. A reminder goes out on the day.', 'Votre profil affiche le jour et le mois, jamais l’année. Un rappel part le jour J.'], birth: 1 };
  var SRC = { id: 'src', q: ['How did you hear about HoneymoonCherry?', 'Comment avez-vous connu HoneymoonCherry\u00a0?'], h: ONE, l: [{ one: 1, o: [['A creator', 'Un créateur'], ['A friend', 'Un ami'], 'Instagram', 'TikTok', 'Snapchat', 'X', 'Google', OT] }] };
  var Q = {
    member: [BIRTH, SRC,
      { id: 'why', q: ['What brings you here?', 'Que venez-vous faire ici\u00a0?'], h: MANY, l: [{ o: [['Follow my creators', 'Suivre mes créateurs'], ['Discover creators', 'Découvrir des créateurs'], ['See announced lives', 'Voir les lives annoncés'], ['Chat with other fans', 'Discuter avec d’autres fans'], ['Share my photos', 'Partager mes photos'], OT] }] },
      { id: 'like', q: ['What content do you like?', 'Quels contenus aimez-vous\u00a0?'], h: MANY, l: [{ o: [['Fashion', 'Mode'], ['Beauty', 'Beauté'], 'Fitness', ['Humour', 'Humour'], ['Music', 'Musique'], ['Dance', 'Danse'], ['Travel', 'Voyage'], 'Gaming', 'Lifestyle', OT] }] },
      { id: 'where', q: ['Where do you already follow your creators?', 'Où suivez-vous déjà vos créateurs\u00a0?'], h: MANY, l: [{ o: ['Instagram', 'TikTok', 'Snapchat', 'X', 'YouTube', 'Twitch', 'OnlyFans', 'MYM', OT, ['Nowhere yet', 'Nulle part encore']] }] }],
    creator: [BIRTH, SRC,
      { id: 'type', q: ['What type of creator are you?', 'Quel type de créateur êtes-vous\u00a0?'], h: MANY, l: [{ o: [['Model', 'Modèle'], ['Influencer', 'Influenceur'], ['Content creator', 'Créateur de contenu'], ['Comedian', 'Humoriste'], ['Media', 'Média'], ['Artist', 'Artiste'], 'Coach', 'Streamer', OT] }] },
      { id: 'plat', q: ['Which platforms do you use?', 'Quelles plateformes utilisez-vous\u00a0?'], h: MANY, l: [
        { n: ['Social networks', 'Réseaux sociaux'], o: ['Instagram', 'TikTok', 'Snapchat', 'X', 'YouTube', 'Facebook', 'Threads', 'Telegram', OT, NO] },
                { n: ['Fan sites', 'Sites pour fans'], o: ['OnlyFans', 'MYM', 'Fansly', 'Fanvue', 'LoyalFans', 'Patreon', OT, NO] },
        { n: ['Model platform', 'Plateforme modèle'], o: [PM, NO], ph: ['Platform name (kept private)', 'Nom de la plateforme (gardé privé)'] }] },
      { id: 'size', q: ['How big is your community?', 'Quelle est la taille de votre communauté\u00a0?'], h: ['One answer per list.', 'Une réponse par liste.'], l: [
        { one: 1, n: ['Followers on your social networks', 'Followers sur vos réseaux'], o: [['Under 1,000', 'Moins de 1 000'], ['1,000 to 5,000', '1 000 à 5 000'], ['5,000 to 10,000', '5 000 à 10 000'], ['10,000 to 50,000', '10 000 à 50 000'], ['50,000 to 100,000', '50 000 à 100 000'], ['Over 100,000', 'Plus de 100 000']] },
        { one: 1, n: ['Subscribers on your fan sites', 'Abonnés sur vos sites pour fans'], o: [NO, ['Under 100', 'Moins de 100'], ['100 to 500', '100 à 500'], ['500 to 1,000', '500 à 1 000'], ['1,000 to 5,000', '1 000 à 5 000'], ['Over 5,000', 'Plus de 5 000']] }] }]
  };
  var MO = [['January', 'Janvier'], ['February', 'Février'], ['March', 'Mars'], ['April', 'Avril'], ['May', 'Mai'], ['June', 'Juin'], ['July', 'Juillet'], ['August', 'Août'], ['September', 'Septembre'], ['October', 'Octobre'], ['November', 'Novembre'], ['December', 'Décembre']];
  var C1 = ['I am 18 or older and I accept the {a}terms{/} and the {b}privacy policy{/}.', 'J’ai 18 ans ou plus et j’accepte les {a}CGU{/} et la {b}politique de confidentialité{/}.'];
  var C2 = ['I agree that my answers are used to create my profile. I can change or delete them at any time.', 'J’accepte que mes réponses servent à créer mon profil. Je peux les modifier ou les supprimer à tout moment.'];
  var busy = false, kind, step, A; /* A = réponses, gardées quand on revient en arrière ou change de langue */
  var tx = function (x) { return typeof x === 'string' ? x : t(x); };
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function select(id, label, opts) {
    return '<label class="f"><span>' + label + '</span><select data-a="' + id + '"><option value="">' + label + '</option>' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(A[id]) === String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
  }
  function input(id, label, ph, type, auto) {
    return '<label class="f"><span>' + label + '</span><input data-a="' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="' + auto + '" value="' + esc(A[id]) + '"></label>';
  }
  function range(a, b) { var r = []; for (var i = a; a < b ? i <= b : i >= b; i += a < b ? 1 : -1) r.push([i, i]); return r; }
  function question(q) {
    if (q.birth) {
      var y = new Date().getFullYear();
      return '<div class="d3">' + select('bd', t(['Day', 'Jour']), range(1, 31)) + select('bm', t(['Month', 'Mois']), MO.map(function (m, i) { return [i + 1, t(m)]; })) + select('by', t(['Year', 'Année']), range(y, y - 100)) + '</div>';
    }
    return q.l.map(function (l, i) {
      var k = q.id + i, v = A[k] || [];
      return (l.n ? '<h3 id="h' + k + '">' + t(l.n) + '</h3>' : '') + '<div class="ch" role="group" aria-label="' + t(l.n || q.q) + '">' + l.o.map(function (o, j) {
        return '<label><input type="' + (l.one ? 'radio' : 'checkbox') + '" name="' + k + '" value="' + j + '"' + (v.indexOf(j) >= 0 ? ' checked' : '') + '><span>' + tx(o) + '</span></label>';
      }).join('') + '</div><label class="f ot"' + (other(l, v) ? '' : ' hidden') + '><input data-a="' + k + 'x" type="text" value="' + esc(A[k + 'x']) + '" placeholder="' + t(l.ph || ['Tell us more', 'Précisez']) + '" aria-label="' + t(l.ph || ['Tell us more', 'Précisez']) + '"></label>';
    }).join('');
  }
  function other(l, v) { return v.some(function (j) { return l.o[j] === OT || l.o[j] === PM; }); }
  function form() {
    var cr = kind === 'creator';
    return '<div class="g2">' + input('name', cr ? t(['Creator name', 'Nom de créateur']) : t(['Username', 'Pseudo']), cr ? t(['Your public name', 'Votre nom public']) : t(['3 to 20 characters', '3 à 20 caractères']), 'text', 'username') + input('mail', t(['Email', 'E-mail']), t(['Your email', 'Votre e-mail']), 'email', 'email') +
      (cr ? input('land', t(['Country', 'Pays']), t(['Your country', 'Votre pays']), 'text', 'country-name') + input('tel', t(['Phone (optional)', 'Téléphone (facultatif)']), t(['Your number', 'Votre numéro']), 'tel', 'tel') : '') +
      input('pw', t(['Password', 'Mot de passe']), t(['12 characters minimum', '12 caractères minimum']), 'password', 'new-password') + input('pw2', t(['Confirm password', 'Confirmez le mot de passe']), t(['Same password', 'Le même mot de passe']), 'password', 'new-password') + '</div>' +
      '<label class="ck2"><input type="checkbox" id="c1"><span>' + t(C1).replace('{a}', '<a href="../index.html?es=0#legal-cgu" target="_blank" rel="noopener">').replace('{b}', '<a href="../index.html?es=0#legal-privacy" target="_blank" rel="noopener">').replace(/\{\/\}/g, '</a>') + '</span></label>' +
      '<label class="ck2"><input type="checkbox" id="c2"><span>' + t(C2) + '</span></label>';
  }
  function draw(dir) {
    var cr = kind === 'creator', last = step === 5, q = Q[kind][step];
    box.innerHTML = '<div class="wz"><div class="k">' + (cr ? t(['Creator sign-up', 'Inscription créateur']) : t(['Member sign-up', 'Inscription membre'])) + ' · ' + (last ? t(['Your account', 'Votre compte']) : t(['Question ', 'Question ']) + (step + 1) + ' / 5') + '</div>' +
      '<div class="pr" aria-hidden="true">' + bar() + '</div>' +
      '<div class="sl' + (dir < 0 ? ' b' : '') + '"' + (dir ? '' : ' style="animation:none"') + '><h1 tabindex="-1">' + (last ? (kind === 'creator' ? t(['Create your account', 'Créez votre compte']) : t(['Last step: create your account', 'Dernière étape\u00a0: créez votre compte'])) : t(q.q)) + '</h1><p class="hi">' + (last ? t(['It’s free.', 'C’est gratuit.']) : t(q.h)) + '</p>' + (last ? form() : question(q)) + '<div class="er" role="alert"></div></div>' +
      '<div class="nx">' + (step ? '<button type="button" class="p">' + t(['Back', 'Retour']) + '</button>' : '') + '<button type="button" class="n">' + (last ? t(['Create my account', 'Créer mon compte']) : t(['Next', 'Suivant'])) + '</button></div>' +
      (last ? '<p class="lo">' + t(['Already registered?', 'Déjà inscrit\u00a0?']) + ' <button type="button">' + t(['Log in', 'Se connecter']) + '</button></p>' : '') + '</div>';
    document.querySelectorAll('.co .j').forEach(function (a) { if (a.hash === '#' + kind) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (dir) { box.scrollTop = 0; box.querySelector('h1').focus({ preventScroll: true }); }
  }
  /* créateur : dernière étape, la pièce d'identité et le selfie */
  var redraw = null;
  function ident() {
    step = 6;
    box.innerHTML = '<div class="wz"><div class="k">' + t(['Creator sign-up · Your identity', 'Inscription créateur · Votre identité']) + '</div><div class="pr" aria-hidden="true">' + bar() + '</div><div class="sl"></div></div>';
    redraw = HC.identite(box.querySelector('.sl'), function () { HC.go('espace.html'); }); box.scrollTop = 0;
  }
  function bar() { return (kind === 'creator' ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5]).map(function (i) { return '<i' + (i <= step ? ' class="d"' : '') + '></i>'; }).join(''); }
  function say(p) { var z = box.querySelector('.er'); if (z) z.textContent = p ? t(p) : ''; }
  function check() {
    if (step === 5) {
      if (!A.name || !A.mail || !A.pw || !A.pw2 || (kind === 'creator' && !A.land)) return ['Fill in all the fields.', 'Remplissez toutes les cases.'];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(A.mail)) return ['This email is not valid.', 'Cet e-mail n’est pas valide.'];
      if (A.pw.length < 12) return ['The password needs at least 12 characters.', 'Le mot de passe doit faire 12 caractères minimum.'];
      if (A.pw !== A.pw2) return ['The two passwords do not match.', 'Les deux mots de passe ne sont pas identiques.'];
      if (!box.querySelector('#c1').checked || !box.querySelector('#c2').checked) return ['Tick both boxes to continue.', 'Cochez les deux cases pour continuer.'];
      if (!/^[a-zA-Z0-9._-]{3,20}$/.test(A.name.trim())) return ['The name must be 3 to 20 characters: letters without accents, numbers, dot, dash. No spaces.', 'Le nom doit faire 3 à 20 caractères\u00a0: lettres sans accent, chiffres, point, tiret. Sans espace.'];
      return null;
    }
    var q = Q[kind][step];
    if (q.birth) {
      if (!A.bd || !A.bm || !A.by) return ['Choose the day, month and year.', 'Choisissez le jour, le mois et l’année.'];
      var d = new Date(+A.by, A.bm - 1, +A.bd), n = new Date();
      if (d.getMonth() !== A.bm - 1) return ['This date does not exist.', 'Cette date n’existe pas.'];
      if (new Date(+A.by + 18, A.bm - 1, +A.bd) > n) return ['Sorry, HoneymoonCherry is for adults only (18+).', 'Désolé, HoneymoonCherry est réservé aux adultes (18 ans et plus).'];
      return null;
    }
    return q.l.every(function (l, i) { return (A[q.id + i] || []).length; }) ? null : q.l.length > 1 ? ['Choose at least one answer in each list.', 'Choisissez au moins une réponse dans chaque liste.'] : ['Choose an answer.', 'Choisissez une réponse.'];
  }
  box.addEventListener('input', function (e) {
    var x = e.target; if (step === 6) return; say();
    if (x.dataset.a) { A[x.dataset.a] = x.value; return; }
    if (!x.name) return;
    var q = Q[kind][step], i = +x.name.slice(q.id.length), l = q.l[i], j = +x.value, g = [].slice.call(box.querySelectorAll('[name="' + x.name + '"]'));
    /* « Aucun » décoche le reste, et l'inverse */
    var none = function (k) { return l.o[k] === NO || (l.o[k][0] === 'Nowhere yet'); };
    if (x.type === 'checkbox' && x.checked) g.forEach(function (y) { if (y !== x && (none(j) || none(+y.value))) y.checked = false; });
    A[x.name] = g.filter(function (y) { return y.checked; }).map(function (y) { return +y.value; });
    x.closest('.ch').nextElementSibling.hidden = !other(l, A[x.name]);
  });
  /* réponses enregistrées en texte (anglais), pour rester lisibles même si une liste change */
  function answers() {
    var o = {};
    Q[kind].forEach(function (q) { (q.l || []).forEach(function (l, i) {
      var k = q.id + i; o[k] = (A[k] || []).map(function (j) { return typeof l.o[j] === 'string' ? l.o[j] : l.o[j][0]; });
      if (other(l, A[k] || []) && (A[k + 'x'] || '').trim()) o[k + 'x'] = A[k + 'x'].trim().slice(0, 120);
    }); });
    return o;
  }
  function create() {
    var b = box.querySelector('.nx .n'), p = box.querySelector('.nx .p'); busy = true; b.disabled = p.disabled = true; b.textContent = t(['Creating your account...', 'Création du compte...']); say();
    HC.compte.create(kind, { name: A.name.trim(), mail: A.mail.trim(), pw: A.pw, land: (A.land || '').trim().slice(0, 60), tel: (A.tel || '').trim().slice(0, 30), birth: { d: +A.bd, m: +A.bm, y: +A.by }, answers: answers(), texts: [t(C1).replace(/\{[^}]*\}/g, ''), t(C2)] })
      .then(function () { A = {}; busy = false; if (kind === 'creator') ident(); else HC.go('espace.html'); }, function (e) { busy = false; b.disabled = p.disabled = false; b.textContent = t(['Create my account', 'Créer mon compte']); say(HC.compte.err(e)); });
  }
  function next() { if (busy) return; var e = check(); if (e) { say(e); return; } if (step === 5) { create(); return; } step++; draw(1); }
  box.addEventListener('click', function (e) { if (busy || step === 6) return; if (e.target.closest('.lo button')) { HC.go('connexion.html#' + (kind === 'creator' ? 'modele' : 'membre')); return; } var b = e.target.closest('.nx button'); if (!b) return; if (b.className === 'p') { step--; draw(-1); } else next(); });
  box.addEventListener('keydown', function (e) { if (step !== 6 && e.key === 'Enter' && e.target.matches('input:not([type=checkbox])')) { e.preventDefault(); next(); } });
  function start() { kind = location.hash === '#creator' ? 'creator' : 'member'; step = 0; A = {}; draw(0); }
  HC.onLang(function () { if (step === 6) { if (redraw) redraw(); } else if (!busy) draw(0); });
  start();
})();
