/* HoneymoonCherry — comptes : inscription, connexion, mot de passe oublié, déconnexion.
   Mêmes réglages que l'ancien site : les comptes déjà créés restent valables.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  if (HC.compte) return;
  var LOG = 'https://hm-connexions.honeymoon-official.workers.dev';
  var EQUIPE = ['moudilouprincerungis@outlook.com', 'princeprojet@outlook.com']; /* comptes de l'équipe : jamais utilisés comme membre ou créateur */
  var NET = ['Can’t connect. Check your internet connection and try again.', 'Connexion impossible. Vérifiez votre connexion internet et réessayez.'];
  var BAD = ['Wrong email, username or password.', 'E-mail, pseudo ou mot de passe incorrect.'];
  var ctx = null;
  /* deux connexions séparées, comme l'ancien site : membres d'un côté, créateurs de l'autre */
  function init() {
    if (ctx) return ctx;
    if (!window.firebase) throw { hc: NET };
    var C = { apiKey: 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY', authDomain: 'honeymoonproject2026.firebaseapp.com', projectId: 'honeymoonproject2026', storageBucket: 'honeymoonproject2026.firebasestorage.app', messagingSenderId: '529825855432', appId: '1:529825855432:web:20f97cb88e0ce2d35cf2fd' };
    var a = firebase.initializeApp(C), b = firebase.initializeApp(C, 'memberApp');
    ctx = { creator: { auth: a.auth(), db: a.firestore() }, member: { auth: b.auth(), db: b.firestore() } };
    ['creator', 'member'].forEach(function (k) { ctx[k].auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {}); });
    return ctx;
  }
  function side(k) { var s = init()[k]; s.auth.languageCode = HC.lang(); return s; }
  function real(u) { return u && !u.isAnonymous ? u : null; }
  function first(auth) { return new Promise(function (ok) { var off = auth.onAuthStateChanged(function (u) { off(); ok(real(u)); }, function () { ok(null); }); }); }
  function err(e) {
    if (e && e.hc) return e.hc;
    console.error(e);
    switch (e && e.code) {
      case 'auth/invalid-email': return ['This email is not valid.', 'Cet e-mail n’est pas valide.'];
      case 'auth/user-not-found': case 'auth/wrong-password': case 'auth/invalid-credential': case 'auth/invalid-login-credentials': return BAD;
      case 'auth/too-many-requests': return ['Too many attempts. Try again in a few minutes.', 'Trop d’essais. Réessayez dans quelques minutes.'];
      case 'auth/email-already-in-use': return ['An account already exists with this email.', 'Un compte existe déjà avec cet e-mail.'];
      case 'auth/weak-password': case 'auth/password-does-not-meet-requirements': return ['Choose a stronger password: uppercase, lowercase, number and symbol.', 'Choisissez un mot de passe plus solide\u00a0: majuscule, minuscule, chiffre et symbole.'];
      case 'auth/user-disabled': return ['This account is closed.', 'Ce compte est fermé.'];
      case 'auth/network-request-failed': case 'unavailable': return NET;
    }
    var c = e && e.code ? ' (' + e.code + ')' : '';
    return ['Something went wrong. Try again.' + c, 'Une erreur est survenue. Réessayez.' + c];
  }

  /* qui est connecté : { type, uid, name, status, birth } ; refuse un compte qui n'est pas du bon côté */
  function ficheOf(k, u) { return side(k).db.collection('hc_comptes').doc(u.uid).get().then(function (d) { return d.exists ? d.data() : null; }, function (e) { if (e.code === 'permission-denied') return null; throw e; }); }
  async function who(k, u) {
    var db = side(k).db, f = await ficheOf(k, u), o = null;
    if (f && f.type !== k) throw { hc: k === 'member' ? ['This is a creator account. Use the model space.', 'Ce compte est un compte créateur. Passez par l’espace modèle.'] : ['This is a Cherry Community account. Use the community space.', 'Ce compte est un compte Communauté Cherry. Passez par l’espace communauté.'] };
    if (k === 'member') {
      var m = await db.collection('members').doc(u.uid).get(); m = m.exists ? m.data() : null;
      if (!m && !f) throw { hc: ['No Cherry Community account with this login.', 'Aucun compte Communauté Cherry avec cet identifiant.'] };
      var end = m && m.suspendedUntil && m.suspendedUntil.toDate ? m.suspendedUntil.toDate() : null;
      if (m && m.banned) throw { hc: ['Your account was closed.', 'Votre compte a été fermé.'] };
      if (end && end > new Date()) throw { hc: ['Your account is suspended until ' + end.toLocaleDateString('en-GB') + '.', 'Votre compte est suspendu jusqu’au ' + end.toLocaleDateString('fr-FR') + '.'] };
      o = { name: m && m.username || f && f.name || u.displayName || '', status: f && f.status || 'ok' };
    } else if (f) o = { name: f.name, status: f.status };
    else {
      /* créateurs de l'ancien site */
      var p = await db.collection('profiles').where('ownerEmail', '==', u.email).limit(1).get();
      if (p.empty) throw { hc: ['No creator account with this login.', 'Aucun compte créateur avec cet identifiant.'] };
      o = { name: p.docs[0].data().name || '', status: 'ok' };
    }
    if (o.status === 'closed') throw { hc: ['Your account was closed.', 'Votre compte a été fermé.'] };
    var due = o.status === 'pause' && f.until && f.until.toDate ? f.until.toDate() : null;
    if (due && due > new Date()) throw { hc: ['Your account is suspended until ' + due.toLocaleDateString('en-GB') + '. Reason: ' + (f.why || '-') + '.', 'Votre compte est suspendu jusqu’au ' + due.toLocaleDateString('fr-FR') + '. Motif\u00a0: ' + (f.why || '-') + '.'] };
    if (o.status === 'pause') o.status = f.before || 'ok';
    return { mail: !f || !!u.emailVerified, email: u.email, bye: f && f.bye && f.bye.due && f.bye.due.toDate ? f.bye.due.toDate().getTime() : 0, type: k, uid: u.uid, name: o.name, status: o.status, birth: f && f.birth ? { d: f.birth.d, m: f.birth.m } : null };
  }
  /* journal de connexion : même enregistrement que l'ancien site, une fois par session */
  function journal(k, u) {
    var n = 'hm_cx_logged_' + u.uid; try { if (sessionStorage.getItem(n)) return; } catch (e) {}
    u.getIdToken().then(function (tk) { return fetch(LOG + '/log', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify({ accountType: k }) }); }).then(function (r) { if (r.ok) sessionStorage.setItem(n, '1'); }).catch(function (e) { console.warn('journal', e); });
  }
  async function enter(k, u) {
    var x;
    try { x = await who(k, u); } catch (e) { await side(k).auth.signOut().catch(function () {}); throw e; }
    await side(k === 'member' ? 'creator' : 'member').auth.signOut().catch(function () {});
    journal(k, u); HC.setMe(x); return x;
  }

  async function login(k, id, pw) {
    var s = side(k), cred;
    if (id.indexOf('@') < 0) {
      /* pseudo : vérifié par le serveur de connexion, l'e-mail n'arrive jamais ici */
      var r, j = {};
      try { r = await fetch(LOG + '/login-username', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: id, password: pw }) }); j = await r.json().catch(function () { return {}; }); } catch (e) { throw { hc: ['Username login is not responding. Use your email.', 'La connexion par pseudo ne répond pas. Utilisez votre e-mail.'] }; }
      if (r.status === 429) throw { hc: ['Too many attempts. Try again in 15 minutes.', 'Trop d’essais. Réessayez dans 15 minutes.'] };
      if (r.status === 401 || r.status === 404) throw { hc: BAD };
      if (!r.ok || !j.customToken) throw { hc: ['Username login is not responding. Use your email.', 'La connexion par pseudo ne répond pas. Utilisez votre e-mail.'] };
      cred = await s.auth.signInWithCustomToken(j.customToken);
    } else {
      cred = await s.auth.signInWithEmailAndPassword(id, pw);
    }
    if (EQUIPE.indexOf(String(cred.user.email).toLowerCase()) >= 0) { /* bon mot de passe, mais compte de l'équipe */
      await s.auth.signOut().catch(function () {}); throw { hc: ['This is a team account. Open the dashboard, or sign up with another email.', 'C’est un compte de l’équipe. Ouvrez le tableau de bord, ou inscrivez-vous avec un autre e-mail.'] };
    }
    return enter(k, cred.user);
  }

  async function create(k, a) {
    var s = side(k), F = firebase.firestore.FieldValue, low = a.name.toLowerCase(), now = F.serverTimestamp(), u = (await s.auth.createUserWithEmailAndPassword(a.mail, a.pw)).user;
    try {
      if ((await s.db.collection('usernames').doc(low).get()).exists) throw { hc: ['This name is already taken. Choose another one.', 'Ce nom est déjà pris. Choisissez-en un autre.'] };
      /* tout est enregistré en une seule fois : soit le compte est complet, soit rien n'est gardé */
      var b = s.db.batch(), f = { type: k, name: a.name, status: k === 'creator' ? 'wait' : 'ok', birth: a.birth, answers: a.answers, lang: HC.lang(), createdAt: now };
      if (k === 'creator') { f.mail = u.email; f.land = a.land; f.tel = a.tel; }
      b.set(s.db.collection('hc_comptes').doc(u.uid), f);
      b.set(s.db.collection('usernames').doc(low), { uid: u.uid });
      b.set(s.db.collection('username_emails').doc(low), { uid: u.uid, email: u.email });
      if (k === 'member') b.set(s.db.collection('members').doc(u.uid), { username: a.name, usernameLower: low, photoURL: '', location: '', bio: '', bioVisibleToCreator: false, createdAt: now });
      [['terms', ['terms', 'privacy']], ['answers', ['privacy']]].forEach(function (c, i) {
        b.set(s.db.collection('consents').doc(), { uid: u.uid, accountType: k, type: 'signup_terms', part: c[0], accepted: true, lang: HC.lang(), ua: navigator.userAgent.slice(0, 300), at: now, docKeys: c[1], text: a.texts[i] });
      });
      await b.commit();
    } catch (e) { await u.delete().catch(function (x) { console.error('annulation', x); }); throw e; }
    u.updateProfile({ displayName: a.name }).catch(function () {});
    var x = await enter(k, u);
    await prove(k, a.preuve).catch(function (e) { console.error('e-mail', e); });
    /* venu avec le lien d'une personne : on le dit une fois au serveur */
    try { var par = localStorage.getItem('hc_par'); if (par) { localStorage.removeItem('hc_par'); await api('par', { qui: par }).catch(function () {}); } } catch (e) {}
    if (k === 'member') api('bienvenue').catch(function (e) { console.warn('e-mail', e); });
    return x;
  }

  /* appel au serveur du site, avec la connexion de la personne */
  async function api(a, d) {
    var m = HC.me(), u = m && side(m.type).auth.currentUser, r, j;
    if (!u) throw { hc: ['Log in again.', 'Reconnectez-vous.'] };
    var b = Object.assign({ a: a, t: await u.getIdToken(a === 'partir'), lang: HC.lang(), nom: m.name }, d);
    try { r = await fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); j = await r.json(); } catch (e) { throw { hc: NET }; }
    if (!j.ok) { console.warn('serveur', a, j.err); throw { err: j.err, code: j.err }; }
    return j;
  }
  function jeton() { var m = HC.me(), u = m && side(m.type).auth.currentUser; if (!u) throw { hc: ['Log in again.', 'Reconnectez-vous.'], fin: 1 }; return u.getIdToken(); }
  /* le code reçu par e-mail était bon : l'e-mail du compte est confirmé */
  async function prove(k, p) {
    await api('prouve', { preuve: p }); var u = side(k).auth.currentUser, m = HC.me(); m.mail = true; HC.setMe(m);
    await u.reload(); await u.getIdToken(true);
  }
  /* page « Vérifiez votre e-mail » : o = { mail, nom, deja } ; done(preuve) quand le code est bon */
  HC.code = function (el, o, done, back) {
    var t = HC.t, v = '', busy = false, left = 0, tm = null, msg = null, $ = function (q) { return el.querySelector(q); };
    var E = { code_faux: ['Wrong code. Check the email and try again.', 'Code incorrect. Regardez l’e-mail et réessayez.'], code_fini: ['This code has expired. Ask for a new one.', 'Ce code n’est plus valable. Demandez-en un nouveau.'], code_trop: ['Too many attempts. Ask for a new code.', 'Trop d’essais. Demandez un nouveau code.'], trop: ['Too many requests. Try again in one hour.', 'Trop de demandes. Réessayez dans une heure.'], pris: ['An account already exists with this email.', 'Un compte existe déjà avec cet e-mail.'] };
    var say = function (p, ok) { msg = p ? [p, ok] : null; var z = $('.er'); if (z) { z.textContent = p ? t(p) : ''; z.className = 'er' + (ok ? ' ok' : ''); } };
    var call = function (d) { return fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ mail: o.mail, nom: o.nom, deja: o.deja ? 1 : 0, lang: HC.lang() }, d)) }).then(function (r) { return r.json(); }, function () { throw { m: NET }; }).then(function (j) { if (!j.ok) throw { m: E[j.err] || ['The email could not be sent. Try again in a few minutes.', 'L’e-mail n’a pas pu partir. Réessayez dans quelques minutes.'] }; return j; }); };
    function tick() { var b = $('[data-re]'); if (!b) { clearInterval(tm); return; } b.disabled = left > 0; b.textContent = t(['Send a new code', 'Renvoyer un code']) + (left > 0 ? ' (' + left + ')' : ''); if (left <= 0) clearInterval(tm); left--; }
    function send(first) { if (busy) return; busy = true; say(first ? ['Sending the code...', 'Envoi du code...'] : null, true); left = 45; clearInterval(tm); tm = setInterval(tick, 1000); tick(); call({ a: 'code' }).then(function () { busy = false; say(first ? null : ['A new code has been sent.', 'Un nouveau code est parti.'], true); }, function (e) { busy = false; left = 0; tick(); say(e.m); }); }
    function ok() {
      if (busy) return; v = $('input').value.replace(/\D/g, ''); if (v.length !== 6) { say(['Enter the 6 digits.', 'Écrivez les 6 chiffres.']); return; }
      busy = true; $('.go').disabled = true; say(['Checking...', 'Vérification...'], true);
      call({ a: 'codeok', code: v }).then(function (j) { return Promise.resolve(done(j.preuve)).catch(function (x) { throw { m: HC.compte.err(x) }; }); }).then(function () { busy = false; clearInterval(tm); }, function (e) { busy = false; if ($('.go')) { $('.go').disabled = false; $('input').value = v = ''; $('input').focus(); } say(e.m); });
    }
    function draw() {
      el.innerHTML = '<div class="vf" style="width:100%"><h1 tabindex="-1">' + t(['Check your email', 'Vérifiez votre e-mail']) + '</h1><p>' + t(['We sent a 6-digit code to', 'Nous avons envoyé un code à 6 chiffres à']) + ' <b style="color:#fff;overflow-wrap:anywhere"></b>. ' + t(['Look in your spam folder too.', 'Regardez aussi dans vos spams.']) + '</p><form novalidate><label class="f"><span>' + t(['Your code', 'Votre code']) + '</span><input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" style="height:64px;text-align:center;font-size:30px;font-weight:650;letter-spacing:.32em"></label><div class="er" role="alert" style="text-align:center"></div><button type="submit" class="go">' + t(['Confirm', 'Confirmer']) + '</button></form><p class="lo" style="margin:18px 0 0"><button type="button" data-re></button>' + (back ? ' · <button type="button" data-bk>' + t(['Change my email', 'Changer mon e-mail']) + '</button>' : '') + '</p></div>';
      $('p b').textContent = o.mail; $('input').value = v; if (msg) say(msg[0], msg[1]); tick();
      $('input').oninput = function () { v = this.value = this.value.replace(/\D/g, '').slice(0, 6); if (msg && !msg[1]) say(); if (v.length === 6) ok(); };
      $('form').onsubmit = function (e) { e.preventDefault(); ok(); };
      $('[data-re]').onclick = function () { send(); }; if (back) $('[data-bk]').onclick = function (e) { e.stopPropagation(); if (!busy) { clearInterval(tm); back(); } };
    }
    draw(); if (o.auto !== false) send(true); $('input').focus({ preventScroll: true });
    return draw;
  };

  /* supprimer son compte : le mot de passe est redemandé */
  async function leave(pw, why, text) {
    var m = HC.me(), u = side(m.type).auth.currentUser;
    await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pw));
    var j = await api('partir', { motif: why, mot: text });
    if (j.fini) await HC.compte.logout(); else { m.bye = j.due * 1000; HC.setMe(m); }
    return j;
  }

  HC.compte = {
    api: api, jeton: jeton, leave: leave, prove: prove,
    err: err, login: login, create: create,
    forgot: function (k, m) { return fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: 'oubli', mail: m, lang: HC.lang() }) }).then(function (r) { return r.json(); }).then(function (r) { if (r.ok && r.mail) return; if (r.err === 'trop') throw { code: 'auth/too-many-requests' }; throw {}; }).catch(function (e) { if (e && e.code === 'auth/too-many-requests') throw e; return side(k).auth.sendPasswordResetEmail(m); }).catch(function (e) { if (e.code !== 'auth/user-not-found') throw e; }); },
    logout: function () { HC.setMe(null); return Promise.resolve().then(function () { var c = init(); return Promise.all([c.creator.auth.signOut(), c.member.auth.signOut()]); }).catch(function (e) { console.error(e); }); },
    /* au chargement : vérifie la session gardée */
    check: async function () {
      var c = init(), m = await first(c.member.auth), u = m || await first(c.creator.auth);
      if (!u || EQUIPE.indexOf(u.email) >= 0) { HC.setMe(null); return null; }
      var x = await who(m ? 'member' : 'creator', u); HC.setMe(x); return x;
    }
  };
})();
