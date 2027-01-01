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
    return (H[id] ? '<div class="fw">' : '') + '<label class="f"><span>' + label + '</span>' + (type === 'password' ? '<span class="in9">' : '') + '<input data-a="' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="' + auto + '" value="' + esc(A[id]) + '"' + (H[id] ? ' aria-describedby="h-' + id + '" autocapitalize="none" spellcheck="false"' : '') + '>' + (type === 'password' ? EYE + '</span>' : '') + '</label>' + (H[id] ? '<div class="hl" id="h-' + id + '" aria-live="polite"></div></div>' : '');
  }
  /* vérifications en direct : pseudo, e-mail, mot de passe */
  var H = { name: 1, mail: 1, pw: 1, pw2: 1 }, T = {}, S = {}, tm = {}, EYE = '<button type="button" class="eye" aria-label="Show password" aria-pressed="false"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="sl9" d="M4 4l16 16"/></svg></button>', NAME = /^[a-zA-Z0-9._-]{3,20}$/, MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var BADN = ['3 to 20 characters: letters without accents, numbers, dot, dash. No spaces.', '3 à 20 caractères\u00a0: lettres sans accent, chiffres, point, tiret. Sans espace.'];
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var OKI = ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), NOI = ic('<path d="M6 6l12 12M18 6L6 18"/>'), DOT = ic('<circle cx="12" cy="12" r="8" stroke-width="2.200"/>');
  var msg = function (c, i, s) { return '<div class="ms9 ' + c + '">' + i + '<span>' + s + '</span></div>'; };
  var val = function (k) { return (A[k] || '').trim().toLowerCase(); };
  /* réponse du serveur pour la valeur écrite : true libre, false déjà pris, null pas encore su */
  function is(k) { return S[k] && S[k].v === val(k) ? S[k].libre : null; }
  async function ask(k) {
    var v = val(k); if (!v || is(k) !== null || !(k === 'name' ? NAME : MAIL).test(v)) return;
    try { var r = await fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: 'libre', q: k, v: k === 'name' ? A.name.trim() : v }) }), j = await r.json(); if (j.ok) S[k] = { v: v, libre: j.libre, idees: j.idees || [] }; } catch (e) {}
    if (step === 5) live(k);
  }
  /* mot de passe : [nom, vrai ou faux] pour chaque règle */
  function rules() { var p = A.pw || ''; return [[['12 characters', '12 caractères'], p.length >= 12], [['Letters A and a', 'Lettres A et a'], /[a-z]/.test(p) && /[A-Z]/.test(p)], [['Number', 'Chiffre'], /[0-9]/.test(p)], [['Symbol (! ? # @)', 'Symbole (! ? # @)'], /[\^$*.\[\]{}()?"!@#%&\/\\,><':;|_~]/.test(p)]]; }
  function easy() {
    var p = (A.pw || '').toLowerCase(), n = val('name'), m = val('mail').split('@')[0];
    if ((n.length > 2 && p.indexOf(n) >= 0) || (m.length > 3 && p.indexOf(m) >= 0)) return ['The password must not contain your username or email.', 'Le mot de passe ne doit pas contenir votre pseudo ou votre e-mail.'];
    if (/(.)\1{3}|1234|abcd|azerty|qwerty|password|motdepasse|honeymoon|iloveyou|letmein|bonjour|welcome/.test(p.replace(/[\s._-]/g, ''))) return ['This password is too easy to guess.', 'Ce mot de passe est trop facile à deviner.'];
    if (S.vole === A.pw && A.pw) return ['This password has already leaked on the internet. Choose another one.', 'Ce mot de passe a déjà été volé sur internet. Choisissez-en un autre.'];
    return null;
  }
  function weak() { return rules().every(function (r) { return r[1]; }) ? easy() : ['The password is too weak: 12 characters, capital and small letters, a number and a symbol.', 'Le mot de passe est trop faible\u00a0: 12 caractères, majuscule, minuscule, chiffre et symbole.']; }
  /* mots de passe volés : seuls les 5 premiers signes de l'empreinte partent, jamais le mot de passe */
  async function stolen() {
    var p = A.pw || ''; if (p.length < 12 || S.vu === p || !window.crypto || !crypto.subtle) return;
    try {
      var h = [].map.call(new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(p))), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('').toUpperCase(), c = new AbortController(), z = setTimeout(function () { c.abort(); }, 3000);
      var r = await fetch('https://api.pwnedpasswords.com/range/' + h.slice(0, 5), { headers: { 'Add-Padding': 'true' }, signal: c.signal, referrerPolicy: 'no-referrer' }), x = await r.text(); clearTimeout(z); if (!r.ok) return;
      S.vu = p; if (x.split('\n').some(function (l) { var y = l.trim().split(':'); return y[0] === h.slice(5) && +y[1] > 0; })) S.vole = p;
    } catch (e) {}
  }
  function live(k) {
    var z = document.getElementById('h-' + k), f = z && z.previousElementSibling, v = A[k] || '', s = is(k), o = '', c = ''; if (!z) return;
    if (k === 'name') {
      if (!v) o = msg('', '', t(['Tip: letters and numbers, for example Lucas75', 'Conseil\u00a0: des lettres et des chiffres, par exemple Lucas75']));
      else if (!NAME.test(v.trim())) { if (T.name || /[^a-zA-Z0-9._-]/.test(v.trim())) { c = 'bad'; o = msg('n9', NOI, t(BADN)); } }
      else if (s === false) { c = 'bad'; o = msg('n9', NOI, t(S.name.idees.length ? ['This username is already taken. Try:', 'Ce pseudo est déjà pris. Essayez\u00a0:'] : ['This username is already taken.', 'Ce pseudo est déjà pris.'])) + '<div class="sg9">' + S.name.idees.map(function (x) { return '<button type="button" data-idee>' + esc(x) + '</button>'; }).join('') + '</div>'; }
      else if (s) { c = 'good'; o = msg('k', OKI, esc(v.trim()) + t([' is free', ' est libre'])); }
    } else if (k === 'mail') {
      if (v && !MAIL.test(v.trim())) { if (T.mail) { c = 'bad'; o = msg('n9', NOI, t(['This email is not valid.', 'Cet e-mail n’est pas valide.'])); } }
      else if (s === false) { c = 'bad'; o = '<div class="lo l9">' + msg('n9', NOI, t(['An account already exists with this email.', 'Un compte existe déjà avec cet e-mail.']) + ' <button type="button">' + t(['Log in', 'Se connecter']) + '</button>') + '</div>'; }
      else if (s) { c = 'good'; o = msg('k', OKI, t(['This email is available', 'Cet e-mail est disponible'])); }
    } else if (k === 'pw') {
      if (v) {
        var R = rules(), n = R.filter(function (r) { return r[1]; }).length, e = easy(), l = n < 3 ? 1 : n < 4 ? 2 : e ? 1 : v.length < 16 ? 3 : 4, L = [0, ['Too weak', 'Trop faible'], ['Weak', 'Faible'], ['Good', 'Bon'], ['Strong', 'Très bon']][l], q = [0, '#ff6b8a', '#ffb45c', '#8fdc7a', '#5fe0a5'][l];
        c = l > 2 ? 'good' : T.pw ? 'bad' : ''; o = '<div class="ga9">' + [1, 2, 3, 4].map(function (i) { return '<i' + (i <= l ? ' style="background:' + q + '"' : '') + '></i>'; }).join('') + '<b style="color:' + q + '">' + t(L) + '</b></div><div class="ru9">' + R.map(function (r) { return msg(r[1] ? 'k' : '', r[1] ? OKI : DOT, t(r[0])); }).join('') + '</div>' + (n === 4 && e ? msg('n9', NOI, t(e)) : '');
      } else o = msg('', '', t(['12 characters, capital, number and symbol', '12 caractères, majuscule, chiffre et symbole']));
    } else if (v) {
      if (v === A.pw) { c = 'good'; o = msg('k', OKI, t(['The passwords match', 'Les mots de passe sont identiques'])); }
      else if (T.pw2 || v.length >= (A.pw || '').length) { c = 'bad'; o = msg('n9', NOI, t(['The two passwords do not match.', 'Les deux mots de passe ne sont pas identiques.'])); }
    }
    f.classList.remove('bad', 'good'); if (c) f.classList.add(c); if (z.innerHTML !== o) z.innerHTML = o;
  }
  function typed(k) {
    live(k); if (k === 'pw') live('pw2'); if ((k === 'name' || k === 'mail') && A.pw) live('pw');
    if (k === 'name' || k === 'mail') { clearTimeout(tm[k]); tm[k] = setTimeout(function () { ask(k); }, k === 'name' ? 450 : 900); }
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
    return '<div class="g2">' + input('name', cr ? t(['Creator name', 'Nom de créateur']) : t(['Username', 'Pseudo']), cr ? t(['Your public name', 'Votre nom public']) : t(['Lucas75', 'Lucas75']), 'text', 'username') + input('mail', t(['Email', 'E-mail']), t(['Your email', 'Votre e-mail']), 'email', 'email') +
      (cr ? input('land', t(['Country', 'Pays']), t(['Your country', 'Votre pays']), 'text', 'country-name') + input('tel', t(['Phone (optional)', 'Téléphone (facultatif)']), t(['Your number', 'Votre numéro']), 'tel', 'tel') : '') +
      input('pw', t(['Password', 'Mot de passe']), t(['12 characters minimum', '12 caractères minimum']), 'password', 'new-password') + input('pw2', t(['Confirm password', 'Confirmez le mot de passe']), t(['Same password', 'Le même mot de passe']), 'password', 'new-password') + '</div>' +
      '<div class="hp9" aria-hidden="true"><label>Website<input type="text" id="site9" tabindex="-1" autocomplete="off"></label></div><label class="ck2"><input type="checkbox" id="c1"' + (A.c1 ? ' checked' : '') + '><span>' + t(C1).replace('{a}', '<a href="legal.html#terms" target="_blank" rel="noopener">').replace('{b}', '<a href="legal.html#privacy" target="_blank" rel="noopener">').replace(/\{\/\}/g, '</a>') + '</span></label>' +
      '<label class="ck2"><input type="checkbox" id="c2"' + (A.c2 ? ' checked' : '') + '><span>' + t(C2) + '</span></label>';
  }
  function draw(dir) {
    var cr = kind === 'creator', last = step === 5, q = Q[kind][step];
    box.innerHTML = '<div class="wz"><div class="k">' + (cr ? t(['Creator sign-up', 'Inscription créateur']) : t(['Cherry Community sign-up', 'Inscription Communauté Cherry'])) + ' · ' + (last ? t(['Your account', 'Votre compte']) : t(['Question ', 'Question ']) + (step + 1) + ' / 5') + '</div>' +
      '<div class="pr" aria-hidden="true">' + bar() + '</div>' +
      '<div class="sl' + (dir < 0 ? ' b' : '') + '"' + (dir ? '' : ' style="animation:none"') + '><h1 tabindex="-1">' + (last ? (kind === 'creator' ? t(['Create your account', 'Créez votre compte']) : t(['Last step: create your account', 'Dernière étape\u00a0: créez votre compte'])) : t(q.q)) + '</h1><p class="hi">' + (last ? t(['It’s free.', 'C’est gratuit.']) : t(q.h)) + '</p>' + (last ? form() : question(q)) + '<div class="er" role="alert"></div></div>' +
      '<div class="nx">' + (step ? '<button type="button" class="p">' + t(['Back', 'Retour']) + '</button>' : '') + '<button type="button" class="n">' + (last ? t(['Create my account', 'Créer mon compte']) : t(['Next', 'Suivant'])) + '</button></div>' +
      (last ? '<p class="lo">' + t(['Already registered?', 'Déjà inscrit\u00a0?']) + ' <button type="button">' + t(['Log in', 'Se connecter']) + '</button></p>' : '') + '</div>';
    document.querySelectorAll('.co .j').forEach(function (a) { if (a.hash === '#' + kind) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (last) ['name', 'mail', 'pw', 'pw2'].forEach(live);
    if (dir) { box.scrollTop = 0; box.querySelector('h1').focus({ preventScroll: true }); }
  }
  /* créateur : dernière étape, la pièce d'identité et le selfie */
  var redraw = null;
  function ident() {
    step = 6;
    box.innerHTML = '<div class="wz"><div class="k">' + t(['Creator sign-up · Your identity', 'Inscription créateur · Votre identité']) + '</div><div class="pr" aria-hidden="true">' + bar() + '</div><div class="sl"></div></div>';
    redraw = HC.identite(box.querySelector('.sl'), function () { HC.go('espace.html'); }); box.scrollTop = 0; HC.contenu.choix18();
  }
  function bar() { return (kind === 'creator' ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5]).map(function (i) { return '<i' + (i <= step ? ' class="d"' : '') + '></i>'; }).join(''); }
  function say(p) { var z = box.querySelector('.er'); if (z && p) setTimeout(function () { z.scrollIntoView({ block: 'nearest' }); }, 0); if (z) z.textContent = p ? t(p) : ''; }
  function check() {
    if (step === 5) {
      if (!A.name || !A.mail || !A.pw || !A.pw2 || (kind === 'creator' && !A.land)) return ['Fill in all the fields.', 'Remplissez toutes les cases.'];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(A.mail)) return ['This email is not valid.', 'Cet e-mail n’est pas valide.'];
      if (!NAME.test(A.name.trim())) { T.name = 1; live('name'); return BADN; }
      if (is('name') === false) return ['This username is already taken. Choose another one.', 'Ce pseudo est déjà pris. Choisissez-en un autre.'];
      if (is('mail') === false) return ['An account already exists with this email.', 'Un compte existe déjà avec cet e-mail.'];
      var w = weak(); if (w) return w;
      if (A.pw !== A.pw2) return ['The two passwords do not match.', 'Les deux mots de passe ne sont pas identiques.'];
      if (!box.querySelector('#c1').checked || !box.querySelector('#c2').checked) return ['Tick both boxes to continue.', 'Cochez les deux cases pour continuer.'];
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
    var x = e.target; if (step > 5) return; if (x.id === 'c1' || x.id === 'c2') A[x.id] = x.checked; say();
    if (x.dataset.a) { A[x.dataset.a] = x.value; if (H[x.dataset.a]) typed(x.dataset.a); return; }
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
    return HC.compte.create(kind, { preuve: A.preuve, name: A.name.trim(), mail: A.mail.trim(), pw: A.pw, land: (A.land || '').trim().slice(0, 60), tel: (A.tel || '').trim().slice(0, 30), birth: { d: +A.bd, m: +A.bm, y: +A.by }, answers: answers(), texts: [t(C1).replace(/\{[^}]*\}/g, ''), t(C2)] })
      .then(function () { A = {}; busy = false; if (kind === 'creator') ident(); else HC.go('espace.html'); }, function (e) { busy = false; b.disabled = p.disabled = false; b.textContent = t(['Create my account', 'Créer mon compte']); say(HC.compte.err(e)); });
  }
  function next() { if (busy) return; var e = check(); if (e) { say(e); return; } if (step === 5) { last(); return; } step++; draw(1); }
  /* dernière vérification avant de créer le compte */
  async function last() {
    if (document.getElementById('site9').value) { say(['Something went wrong. Try again.', 'Une erreur est survenue. Réessayez.']); return; }
    var b = box.querySelector('.nx .n'), w = b.textContent; busy = true; b.disabled = true; b.textContent = t(['Checking...', 'Vérification...']);
    await Promise.all([ask('name'), ask('mail'), stolen()]); busy = false; b.disabled = false; b.textContent = w;
    var e = check(); if (e) { say(e); ['name', 'mail', 'pw'].forEach(live); return; }
    if (A.preuve && A.pour === val('mail')) { create(); return; } verify();
  }
  /* l'e-mail est vérifié d'abord ; le compte est créé seulement si le code est bon */
  function verify() {
    step = 5.5; box.innerHTML = '<div class="wz"><div class="k">' + (kind === 'creator' ? t(['Creator sign-up', 'Inscription créateur']) : t(['Cherry Community sign-up', 'Inscription Communauté Cherry'])) + '</div><div class="pr" aria-hidden="true">' + bar() + '</div><div class="sl"></div></div>'; box.scrollTop = 0;
    redraw = HC.code(box.querySelector('.sl'), { mail: A.mail.trim(), nom: A.name.trim() }, function (p) { A.preuve = p; A.pour = val('mail'); step = 5; draw(0); return create(); }, function () { step = 5; draw(-1); });
  }
  box.addEventListener('focusout', function (e) { var k = e.target.dataset && e.target.dataset.a; if (step === 5 && H[k] && A[k]) { T[k] = 1; live(k); if (k === 'pw') stolen().then(function () { live('pw'); }); } });
  box.addEventListener('click', function (e) { if (busy || step > 5) return; var d = e.target.closest('[data-idee]'); if (d) { e.preventDefault(); A.name = d.textContent; box.querySelector('[data-a=name]').value = A.name; typed('name'); return; } if (e.target.closest('.lo button')) { HC.go('connexion.html#' + (kind === 'creator' ? 'modele' : 'membre')); return; } var b = e.target.closest('.nx button'); if (!b) return; if (b.className === 'p') { step--; draw(-1); } else next(); });
  box.addEventListener('keydown', function (e) { if (step < 6 && step !== 5.5 && e.key === 'Enter' && e.target.matches('input:not([type=checkbox])')) { e.preventDefault(); next(); } });
  function start() { if (busy) return; redraw = null; T = {}; S = {}; kind = location.hash === '#creator' ? 'creator' : 'member'; step = 0; A = {}; draw(0); }
  HC.onLang(function () { if (step > 5) { if (redraw) redraw(); } else if (!busy) draw(0); });
  HC.keep(start); start();
  /* dates sur ordinateur : même liste, mais fluide ; sur téléphone, la roulette du téléphone reste */
  (function () {
    var L = null, C = null;
    function close() { if (L) { L.remove(); L = C = null; } }
    function mark() { if (!L) return; [].forEach.call(L.children, function (d) { var o = d.dataset.v === C.value; d.classList.toggle('on', o); d.setAttribute('aria-selected', o); }); var on = L.querySelector('.on'); if (on) L.scrollTop = on.offsetTop - L.clientHeight / 2 + on.offsetHeight / 2; }
    function open(s) {
      close(); C = s; L = document.createElement('div'); L.className = 'ls9'; L.setAttribute('role', 'listbox');
      [].forEach.call(s.options, function (o) { if (!o.value) return; var d = document.createElement('div'); d.setAttribute('role', 'option'); d.dataset.v = o.value; d.textContent = o.textContent; L.appendChild(d); });
      L.addEventListener('mousedown', function (e) { e.preventDefault(); });
      L.addEventListener('click', function (e) { var d = e.target.closest('[data-v]'); e.preventDefault(); if (!d) return; s.value = d.dataset.v; s.dispatchEvent(new Event('input', { bubbles: true })); close(); });
      s.parentNode.appendChild(L); /* s'ouvre là où il y a de la place, jamais plus grande que l'écran */
      var r = s.getBoundingClientRect(), m = (s.closest('.sl') || document.querySelector('main')).getBoundingClientRect(), bas = m.bottom - r.bottom - 16, haut = r.top - m.top - 16;
      if (bas < 252 && haut > bas) { L.style.top = 'auto'; L.style.bottom = (r.height + 8) + 'px'; bas = haut; }
      L.style.maxHeight = Math.max(130, Math.min(252, bas)) + 'px'; mark();
    }
    var fine = function (e) { return e.target.matches && e.target.matches('.d3 select') && matchMedia('(hover:hover) and (pointer:fine)').matches; };
    box.addEventListener('mousedown', function (e) { if (!fine(e)) return; e.preventDefault(); e.target.focus(); if (C === e.target) close(); else open(e.target); });
    box.addEventListener('keydown', function (e) { if (!fine(e)) return; if (e.key === 'Escape' || (e.key === 'Enter' && L)) { if (L) e.preventDefault(); close(); } else if (e.key === ' ' || e.key === 'Enter' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); open(e.target); } });
    box.addEventListener('input', function (e) { if (e.target === C) mark(); });
    box.addEventListener('focusout', function (e) { if (e.target === C) close(); });
  })();
})();
