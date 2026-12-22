/* HoneymoonCherry — nouveau site : accueil, connexion membre, connexion créateur.
   Les comptes sont ceux déjà créés (mêmes réglages Firebase, même serveur de connexion). */
(function () {
  'use strict';
  var LANG = (function () { try { var l = localStorage.getItem('hm_lang'); if (l === 'fr' || l === 'en') return l; } catch (e) {} return /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; })();
  var T = function (f, e) { return LANG === 'fr' ? f : e; };
  var $ = function (id) { return document.getElementById(id); };
  var LOGIN_URL = 'https://hm-connexions.honeymoon-official.workers.dev';
  document.documentElement.lang = LANG;

  var cAuth = null, cDb = null, mAuth = null, mDb = null;
  try {
    var CFG = {
      apiKey: 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY',
      authDomain: 'honeymoonproject2026.firebaseapp.com',
      projectId: 'honeymoonproject2026',
      storageBucket: 'honeymoonproject2026.firebasestorage.app',
      messagingSenderId: '529825855432',
      appId: '1:529825855432:web:20f97cb88e0ce2d35cf2fd'
    };
    firebase.initializeApp(CFG);
    var mApp = firebase.initializeApp(CFG, 'memberApp');
    cAuth = firebase.auth(); cDb = firebase.firestore(); mAuth = mApp.auth(); mDb = mApp.firestore();
    [cAuth, mAuth].forEach(function (a) { a.languageCode = LANG; a.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {}); });
  } catch (e) { console.error('firebase init', e); }

  /* ---------- textes et règles ---------- */
  var NOCNX = T('Connexion impossible. Vérifie ta connexion internet et réessaie.', 'Can’t connect. Check your internet connection and try again.');
  var BADLOGIN = T('Identifiant ou mot de passe incorrect.', 'Wrong login or password.');
  var okMail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
  var okName = function (v) { return /^[a-zA-Z0-9._-]{3,20}$/.test(v); };
  var okPass = function (p) { return p.length >= 12 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p); };
  function errText(e) {
    switch (e && e.code) {
      case 'auth/invalid-email': return T('Cette adresse e-mail n’est pas valide.', 'This email address is not valid.');
      case 'auth/user-not-found': case 'auth/wrong-password': case 'auth/invalid-credential': case 'auth/invalid-login-credentials': return BADLOGIN;
      case 'auth/too-many-requests': return T('Trop d’essais. Réessaie dans quelques minutes.', 'Too many attempts. Try again in a few minutes.');
      case 'auth/email-already-in-use': return T('Un compte existe déjà avec cet e-mail.', 'An account already exists with this email.');
      case 'auth/user-disabled': return T('Ce compte est fermé.', 'This account is closed.');
      case 'auth/network-request-failed': return NOCNX;
    }
    return T('Une erreur est survenue. Réessaie.', 'Something went wrong. Try again.') + (e && e.code ? ' (' + e.code + ')' : '');
  }

  /* ---------- morceaux de page (les mêmes partout) ---------- */
  var EYE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  function field(id, label, ph, type, auto) {
    var pw = type === 'password';
    return '<div><label class="lb" for="' + id + '">' + label + '</label><div class="fd' + (pw ? ' pw' : '') + '"><input id="' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="' + auto + '" autocapitalize="none" spellcheck="false">' +
      (pw ? '<button type="button" class="eye" aria-pressed="false" aria-label="' + T('Afficher le mot de passe', 'Show password') + '">' + EYE + '</button>' : '') + '</div></div>';
  }
  var ERR = '<div class="er" id="er" role="alert"></div>';
  function page(title, line, body) {
    return '<section class="pg"><div><h1 tabindex="-1">' + title + '</h1><p class="p">' + line + '</p></div><div>' + body + '</div></section>';
  }
  var MAIL = T('E-mail', 'Email'), PASS = T('Mot de passe', 'Password'), PHP = T('Ton mot de passe', 'Your password'), PHM = T('Ton e-mail', 'Your email');
  var LOGIN = T('Se connecter', 'Log in'), FORGOT = T('Mot de passe oublié ?', 'Forgot password?'), ENTER = T('Entre dans ton espace.', 'Enter your space.');

  /* textes des cases : identiques à ceux déjà enregistrés pour les comptes existants */
  var C1 = T('J\'ai 18 ans ou plus. J\'ai lu et j\'accepte les {CGU}, les conditions de vente et la politique de confidentialité.', 'I am 18 or older. I have read and accept the {CGU}, the terms of sale and the privacy policy.');
  var C2 = T('J\'accepte expressément que HoneymoonCherry traite les données de mon compte sur un site pour adultes, qui peuvent révéler des informations sur ma vie sexuelle (données sensibles, article 9 du RGPD), pour faire fonctionner mon compte. Je peux retirer ce consentement en supprimant mon compte.', 'I expressly agree that HoneymoonCherry processes my account data on an adult website, which may reveal information about my sex life (sensitive data, GDPR article 9), to run my account. I can withdraw this consent by deleting my account.');
  var CGU = T('CGU', 'terms');

  var VIEWS = {
    '': { html: function () { return page('HoneymoonCherry', T('Retrouve tes créateurs préférés.', 'Find your favourite creators.'),
      '<a class="b" href="#membre">' + T('Connexion membre', 'Member login') + '</a><a class="b g" href="#createur">' + T('Connexion créateur', 'Creator login') + '</a>'); } },
    'membre': { back: '', go: memberLogin, html: function () { return page(T('Connexion membre', 'Member login'), ENTER, '<form novalidate>' +
      field('id', T('Pseudo ou e-mail', 'Username or email'), T('Ton pseudo ou ton e-mail', 'Your username or email'), 'text', 'username') + field('pw', PASS, PHP, 'password', 'current-password') + ERR +
      '<button class="b" type="submit">' + LOGIN + '</button><a class="b g" href="#inscription">' + T('Créer un compte', 'Create an account') + '</a><a class="lk" href="#oubli-membre">' + FORGOT + '</a></form>'); } },
    'createur': { back: '', go: creatorLogin, html: function () { return page(T('Connexion créateur', 'Creator login'), ENTER, '<form novalidate>' +
      field('id', MAIL, PHM, 'email', 'username') + field('pw', PASS, PHP, 'password', 'current-password') + ERR +
      '<button class="b" type="submit">' + LOGIN + '</button><a class="lk" href="#oubli-createur">' + FORGOT + '</a></form>'); } },
    'inscription': { back: 'membre', go: signup, html: function () { return page(T('Créer un compte', 'Create an account'), T('C’est gratuit.', 'It’s free.'), '<form novalidate><div class="two">' +
      field('un', T('Pseudo', 'Username'), T('3 à 20 caractères', '3 to 20 characters'), 'text', 'username') + field('id', MAIL, PHM, 'email', 'email') +
      field('pw', PASS, PHP, 'password', 'new-password') + field('pw2', T('Confirme le mot de passe', 'Confirm password'), PHP, 'password', 'new-password') + '</div>' +
      '<p class="hint">' + T('12 caractères minimum, avec une majuscule, une minuscule, un chiffre et un symbole.', 'At least 12 characters, with an uppercase letter, a lowercase letter, a number and a symbol.') + '</p>' +
      '<label class="ck"><input type="checkbox" id="c1"><span>' + C1.replace('{CGU}', '<a href="index.html?es=0#legal-cgu" target="_blank" rel="noopener">' + CGU + '</a>') + '</span></label>' +
      '<label class="ck"><input type="checkbox" id="c2"><span>' + C2 + '</span></label>' + ERR + '<button class="b" type="submit">' + T('Créer mon compte', 'Create my account') + '</button></form>'); } },
    'oubli-membre': { back: 'membre', go: function () { return forgot(mAuth); }, html: forgotHtml },
    'oubli-createur': { back: 'createur', go: function () { return forgot(cAuth); }, html: forgotHtml }
  };
  function forgotHtml() {
    return page(T('Mot de passe oublié', 'Forgot password'), T('Reçois un lien pour en choisir un nouveau.', 'Get a link to choose a new one.'), '<form novalidate>' + field('id', MAIL, PHM, 'email', 'email') + ERR + '<button class="b" type="submit">' + T('Envoyer le lien', 'Send the link') + '</button></form>');
  }

  /* ---------- affichage ---------- */
  var ME = null, busy = false, shown = null; /* ME = { type, name } */
  function route() { var k = location.hash.slice(1); return VIEWS[k] ? k : ''; }
  function say(txt, ok) { var e = $('er'); if (e) { e.textContent = txt || ''; e.className = 'er' + (ok ? ' ok' : ''); } }
  function draw() {
    var first = shown === null, k = ME ? '@' : route();
    if (k === shown) return;
    shown = k;
    var app = $('app'), v = VIEWS[k];
    $('back').hidden = !(v && v.back !== undefined);
    if (ME) {
      app.innerHTML = page('', T('Tu es connecté. La suite du site arrive bientôt.', 'You are logged in. The rest of the site is coming soon.'), '<button type="button" class="b" id="out">' + T('Se déconnecter', 'Log out') + '</button>');
      app.querySelector('h1').textContent = T('Bonjour ', 'Hello ') + ME.name;
      $('out').onclick = logout;
    } else {
      app.innerHTML = v.html();
      var f = app.querySelector('form');
      if (f) f.onsubmit = function (e) {
        e.preventDefault(); if (busy) return;
        say('');
        if (!mAuth || !cAuth) { say(NOCNX); return; }
        var b = f.querySelector('[type=submit]'); busy = true; b.disabled = true;
        Promise.resolve().then(v.go).catch(function (x) { console.error(k, x); say(errText(x)); }).then(function () { busy = false; b.disabled = false; });
      };
      app.querySelectorAll('.eye').forEach(function (b) { b.onclick = function () {
        var i = b.previousElementSibling, on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.setAttribute('aria-pressed', on);
      }; });
    }
    app.scrollTop = 0;
    if (!first) app.querySelector('h1').focus({ preventScroll: true });
  }
  $('back').setAttribute('aria-label', T('Retour', 'Back'));
  $('back').onclick = function () { location.hash = VIEWS[route()].back; };
  addEventListener('hashchange', draw);

  function enter(type, name) {
    ME = { type: type, name: name || '' };
    history.replaceState(null, '', location.pathname + location.search);
    draw();
  }
  function logout() {
    $('out').disabled = true;
    Promise.all([mAuth.signOut(), cAuth.signOut()]).catch(function () {}).then(function () {
      try { sessionStorage.removeItem('hm_creator_slot'); } catch (e) {}
      ME = null; draw();
    });
  }

  /* journal de connexion : même enregistrement que l'ancien site (une fois par session) */
  function logCnx(user, type) {
    var k = 'hm_cx_logged_' + user.uid;
    try { if (sessionStorage.getItem(k)) return; } catch (e) {}
    user.getIdToken().then(function (tk) {
      return fetch(LOGIN_URL + '/log', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tk }, body: JSON.stringify({ accountType: type }) });
    }).then(function (r) { if (r.ok) sessionStorage.setItem(k, '1'); }).catch(function (e) { console.warn('log', e); });
  }

  /* ---------- membre ---------- */
  async function openMember(user) {
    var d = {};
    try { var s = await mDb.collection('members').doc(user.uid).get(); if (s.exists) d = s.data(); } catch (e) { console.error('member doc', e); }
    var until = d.suspendedUntil && d.suspendedUntil.toDate ? d.suspendedUntil.toDate() : null;
    if (d.banned || (until && until > new Date())) {
      await mAuth.signOut();
      return d.banned ? T('Ton compte a été fermé.', 'Your account was closed.') : T('Ton compte est suspendu jusqu’au ', 'Your account is suspended until ') + until.toLocaleDateString(LANG === 'fr' ? 'fr-FR' : 'en-GB') + '.';
    }
    logCnx(user, 'member');
    enter('member', d.username || user.displayName);
    return '';
  }
  async function memberLogin() {
    var id = $('id').value.trim(), pw = $('pw').value, cred = null, mail = id;
    if (!id || !pw) { say(T('Remplis les deux cases.', 'Fill in both fields.')); return; }
    if (id.indexOf('@') < 0) {
      /* pseudo : vérifié par le serveur de connexion, l'e-mail n'arrive jamais ici */
      var r = null, j = {};
      try {
        r = await fetch(LOGIN_URL + '/login-username', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: id, password: pw }) });
        j = await r.json().catch(function () { return {}; });
      } catch (e) { r = null; }
      if (r && r.status === 429) { say(T('Trop d’essais. Réessaie dans 15 minutes.', 'Too many attempts. Try again in 15 minutes.')); return; }
      if (r && r.status === 401) { say(BADLOGIN); return; }
      if (r && r.ok && j.customToken) cred = await mAuth.signInWithCustomToken(j.customToken);
      else {
        /* secours : anciens comptes dont l'e-mail est encore rangé avec le pseudo */
        if (!mAuth.currentUser) await mAuth.signInAnonymously().catch(function () {});
        var d = await mDb.collection('usernames').doc(id.toLowerCase()).get().catch(function () { return null; });
        mail = d && d.exists && d.data().email;
        if (!mail) { say(T('La connexion par pseudo ne répond pas. Utilise ton e-mail.', 'Username login is not responding. Use your email.')); return; }
      }
    }
    if (!cred) cred = await mAuth.signInWithEmailAndPassword(mail, pw);
    await cAuth.signOut().catch(function () {});
    say(await openMember(cred.user));
  }

  /* ---------- créateur ---------- */
  async function openCreator(user, typed) {
    var q = function (m) { return cDb.collection('profiles').where('ownerEmail', '==', m).limit(1).get(); };
    var s = await q(user.email);
    if (s.empty && typed && typed !== user.email) s = await q(typed);
    if (s.empty) { await cAuth.signOut(); return T('Ton profil créateur n’est pas encore actif.', 'Your creator profile is not active yet.'); }
    logCnx(user, 'creator');
    enter('creator', s.docs[0].data().name);
    return '';
  }
  async function creatorLogin() {
    var id = $('id').value.trim(), pw = $('pw').value.trim();
    if (!id || !pw) { say(T('Remplis les deux cases.', 'Fill in both fields.')); return; }
    var cred = await cAuth.signInWithEmailAndPassword(id, pw);
    var no = await openCreator(cred.user, id);
    if (!no) await mAuth.signOut().catch(function () {});
    say(no);
  }

  /* ---------- création de compte membre ---------- */
  async function signup() {
    var un = $('un').value.trim(), id = $('id').value.trim(), pw = $('pw').value, low = un.toLowerCase();
    if (!un || !id || !pw || !$('pw2').value) { say(T('Remplis toutes les cases.', 'Fill in all fields.')); return; }
    if (!okName(un)) { say(T('Le pseudo doit faire 3 à 20 caractères : lettres, chiffres, points et tirets.', 'Username must be 3 to 20 characters: letters, numbers, dots and dashes.')); return; }
    if (!okMail(id)) { say(errText({ code: 'auth/invalid-email' })); return; }
    if (!okPass(pw)) { say(T('Ce mot de passe est trop simple : regarde la règle sous les cases.', 'This password is too simple: see the rule under the fields.')); return; }
    if (pw !== $('pw2').value) { say(T('Les deux mots de passe ne sont pas identiques.', 'The two passwords do not match.')); return; }
    if (!$('c1').checked || !$('c2').checked) { say(T('Coche les deux cases pour créer ton compte.', 'Tick both boxes to create your account.')); return; }
    var u = (await mAuth.createUserWithEmailAndPassword(id, pw)).user;
    var now = firebase.firestore.FieldValue.serverTimestamp;
    try {
      if ((await mDb.collection('usernames').doc(low).get()).exists) { await u.delete(); say(T('Ce pseudo est déjà pris.', 'This username is taken.')); return; }
      await mDb.collection('usernames').doc(low).set({ uid: u.uid });
      await mDb.collection('username_emails').doc(low).set({ uid: u.uid, email: id });
      await mDb.collection('members').doc(u.uid).set({ username: un, usernameLower: low, photoURL: '', location: '', bio: '', bioVisibleToCreator: false, createdAt: now() });
    } catch (e) { await u.delete().catch(function () {}); throw e; }
    var base = { uid: u.uid, accountType: 'member', accepted: true, lang: LANG, ua: (navigator.userAgent || '').slice(0, 300) };
    await Promise.all([
      mDb.collection('consents').add(Object.assign({ at: now(), type: 'signup_terms', docKeys: ['terms', 'privacy', 'pricing'], versions: { terms: '1.1', privacy: '1.1', pricing: '1.1' }, text: C1.replace('{CGU}', CGU) }, base)),
      mDb.collection('consents').add(Object.assign({ at: now(), type: 'sensitive_data', docKeys: ['privacy'], versions: { privacy: '1.1' }, text: C2 }, base))
    ]).catch(function (e) { console.error('consent', e); });
    await u.updateProfile({ displayName: un }).catch(function () {});
    await u.sendEmailVerification().catch(function (e) { console.error('verif mail', e); });
    await cAuth.signOut().catch(function () {});
    say(await openMember(u));
  }

  /* ---------- mot de passe oublié ---------- */
  async function forgot(a) {
    var id = $('id').value.trim();
    if (!okMail(id)) { say(errText({ code: 'auth/invalid-email' })); return; }
    try { await a.sendPasswordResetEmail(id); }
    catch (e) { if (e.code === 'auth/network-request-failed' || e.code === 'auth/too-many-requests') throw e; }
    say(T('Si un compte existe avec cet e-mail, le lien vient d’être envoyé. Regarde aussi dans les spams.', 'If an account exists with this email, the link has just been sent. Check your spam folder too.'), true);
  }

  /* ---------- démarrage : une session déjà ouverte est reprise, sans afficher l'accueil avant ---------- */
  function current(a) { return new Promise(function (k) { if (!a) return k(null); var off = a.onAuthStateChanged(function (u) { setTimeout(function () { off(); }, 0); k(u && !u.isAnonymous ? u : null); }, function () { k(null); }); setTimeout(function () { k(null); }, 4000); }); }
  Promise.all([current(cAuth), current(mAuth)]).then(async function (r) {
    if (r[0]) await openCreator(r[0]);
    if (!ME && r[1]) await openMember(r[1]);
  }).catch(function (e) { console.error('session', e); }).then(draw);
})();
