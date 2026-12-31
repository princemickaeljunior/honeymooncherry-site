/* HoneymoonCherry — comptes : inscription, connexion, mot de passe oublié, déconnexion.
   Mêmes réglages que l'ancien site : les comptes déjà créés restent valables.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  if (HC.compte) return;
  var LOG = 'https://hm-connexions.honeymoon-official.workers.dev';
  var EQUIPE = ['jellyjolly@outlook.com', 'princeprojet@outlook.com']; /* comptes de l'équipe : jamais utilisés comme membre ou créateur */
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
    if (f && f.type !== k) throw { hc: k === 'member' ? ['This is a creator account. Use the model space.', 'Ce compte est un compte créateur. Passez par l’espace modèle.'] : ['This is a member account. Use the member space.', 'Ce compte est un compte membre. Passez par l’espace membre.'] };
    if (k === 'member') {
      var m = await db.collection('members').doc(u.uid).get(); m = m.exists ? m.data() : null;
      if (!m && !f) throw { hc: ['No member account with this login.', 'Aucun compte membre avec cet identifiant.'] };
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
    return { bye: f && f.bye && f.bye.due && f.bye.due.toDate ? f.bye.due.toDate().getTime() : 0, type: k, uid: u.uid, name: o.name, status: o.status, birth: f && f.birth ? { d: f.birth.d, m: f.birth.m } : null };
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
      if (EQUIPE.indexOf(id.toLowerCase()) >= 0) throw { hc: BAD };
      cred = await s.auth.signInWithEmailAndPassword(id, pw);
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
    /* e-mail de confirmation au style du site ; si le serveur ne répond pas, celui de Firebase part à la place */
    api('confirmer').then(function (r) { if (!r.mail) throw { code: r.mailErr }; }).catch(function (e) { console.warn('e-mail', e); u.sendEmailVerification().catch(function (z) { console.error('e-mail', z); }); });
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
  /* supprimer son compte : le mot de passe est redemandé */
  async function leave(pw, why, text) {
    var m = HC.me(), u = side(m.type).auth.currentUser;
    await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pw));
    var j = await api('partir', { motif: why, mot: text });
    if (j.fini) await HC.compte.logout(); else { m.bye = j.due * 1000; HC.setMe(m); }
    return j;
  }

  HC.compte = {
    api: api, leave: leave,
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
