/* HoneymoonCherry — tableau de bord du directeur : créateurs, identités, membres, e-mails.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, main = $('main'), DIR = 'moudilouprincerungis@outlook.com', auth, L = [], M = [], ready = false, F = { cr: 'wait', me: 'all' };
  var P = { tb: '<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z"/>', cr: '<path d="M4 18h16M4.500 14.500L3 6l5.500 4L12 4l3.500 6L21 6l-1.500 8.500z"/>', me: '<circle cx="12" cy="8.500" r="4"/><path d="M4.500 21c.7-4.300 3.500-6.500 7.500-6.500s6.800 2.200 7.500 6.500"/>', ma: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M4 7l8 6 8-6"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>', go: '<path d="M9 5l7 7-7 7"/>', bk: '<path d="M15 5l-7 7 7 7"/>', bi: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', ou: '<path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10"/>', ke: '<circle cx="8" cy="14" r="4.500"/><path d="M11.500 11L20 3M16 7l3 3"/>' };
  var I = function (k, w) { return '<svg width="' + (w || 22) + '" height="' + (w || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg>'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var day = function (s, h) { if (!s) return '—'; var d = new Date(typeof s === 'number' ? s * 1000 : s), n = new Date(), y = new Date(n - 864e5), k = d.toDateString() === n.toDateString() ? 'aujourd’hui' : d.toDateString() === y.toDateString() ? 'hier' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric' }); return k + (h === false ? '' : ' à ' + d.getHours() + '\u00a0h\u00a0' + ('0' + d.getMinutes()).slice(-2)); };
  var by = function (u) { return L.filter(function (x) { return x.uid === u; })[0]; };
  var RE = {"Other": "Autre", "None": "Aucun", "Yes, I use one": "Oui, j’en utilise une", "Choose one answer.": "Choisissez une réponse.", "A creator": "Un créateur", "A friend": "Un ami", "Follow my creators": "Suivre mes créateurs", "Discover creators": "Découvrir des créateurs", "See announced lives": "Voir les lives annoncés", "Chat with other fans": "Discuter avec d’autres fans", "Share my photos": "Partager mes photos", "Fashion": "Mode", "Beauty": "Beauté", "Humour": "Humour", "Music": "Musique", "Dance": "Danse", "Travel": "Voyage", "Nowhere yet": "Nulle part encore", "Model": "Modèle", "Influencer": "Influenceur", "Content creator": "Créateur de contenu", "Comedian": "Humoriste", "Media": "Média", "Artist": "Artiste", "Social networks": "Réseaux sociaux", "Fan sites": "Sites pour fans", "Model platform": "Plateforme modèle", "One answer per list.": "Une réponse par liste.", "Under 1,000": "Moins de 1 000", "1,000 to 5,000": "1 000 à 5 000", "5,000 to 10,000": "5 000 à 10 000", "10,000 to 50,000": "10 000 à 50 000", "50,000 to 100,000": "50 000 à 100 000", "Over 100,000": "Plus de 100 000", "Under 100": "Moins de 100", "100 to 500": "100 à 500", "500 to 1,000": "500 à 1 000", "Over 5,000": "Plus de 5 000"}; /* réponses de l'inscription, en français */
  var full = function (x) { return x.photos.piece && x.photos.selfie; };

  /* motifs : [français, anglais, texte français, texte anglais] ; l'e-mail part dans la langue de la personne */
  var MOT = {
    ecrire: [['Une question sur votre profil', 'A question about your profile', 'Nous avons une question sur votre profil\u00a0: ', 'We have a question about your profile: '],
      ['Une information sur votre compte', 'Information about your account', 'Voici une information sur votre compte\u00a0: ', 'Here is some information about your account: '],
      ['Rappel des règles du site', 'A reminder of the site rules', 'Merci de respecter les règles du site. Nous avons remarqué que ', 'Please respect the site rules. We noticed that '],
      ['À propos d’un de vos contenus', 'About one of your posts', 'Nous vous écrivons au sujet d’un de vos contenus\u00a0: ', 'We are writing about one of your posts: '],
      ['Réponse à votre problème technique', 'Answer to your technical problem', 'Merci de nous avoir prévenus. ', 'Thank you for letting us know. '], ['Autre', 'Other', '', '']],
    renvoi: [['La photo est floue ou illisible', 'The photo is blurry or unreadable'], ['La pièce n’est pas entière', 'The document is not fully visible'], ['Le visage n’est pas visible sur le selfie', 'The face is not visible on the selfie'], ['La pièce n’est plus valable', 'The document has expired'], ['Autre', 'Other']],
    refus: [['Les informations ne correspondent pas à la pièce', 'The information does not match the document'], ['La personne n’a pas 18 ans', 'The person is under 18'], ['Le profil ne correspond pas au site', 'The profile does not suit the site'], ['Autre', 'Other']],
    suspendre: [['Insultes ou harcèlement', 'Insults or harassment'], ['Contenu interdit', 'Forbidden content'], ['Publicité ou spam', 'Advertising or spam'], ['Vérification en cours', 'Check in progress'], ['Autre', 'Other']],
    supprimer: [['Faux profil ou usurpation d’identité', 'Fake profile or identity theft'], ['La personne n’a pas 18 ans', 'The person is under 18'], ['Contenu interdit', 'Forbidden content'], ['Insultes ou harcèlement', 'Insults or harassment'], ['Publicité ou spam', 'Advertising or spam'], ['Compte inactif', 'Inactive account'], ['À la demande de la personne', 'At the person’s request'], ['Autre', 'Other']]
  };
  var ERR = { session: 'Ta connexion a expiré. Reconnecte-toi.', interdit: 'Ce compte n’est pas celui du directeur.', cle: 'La clé Firebase n’est pas encore installée.', cle_mauvaise: 'Ce fichier n’est pas la bonne clé. Refais-en une dans Firebase et choisis le fichier .json.', reseau: 'Google ne répond pas. Réessaie dans un instant.', google: 'Firebase a refusé. Réessaie, et si ça continue, envoie-moi une photo.', dossier: 'Le serveur ne peut pas créer son dossier privé.', photos: 'Les deux photos ne sont pas là.', points: 'Coche les 4 points.', motif: 'Choisis un motif.', vide: 'Remplis toutes les cases.', compte: 'Ce compte n’existe plus.', fiche: 'Ce compte vient de l’ancien site : tu peux seulement lui écrire ou le supprimer.', equipe: 'Ce compte est protégé.', trop: 'Trop d’essais. Attends un peu.', mail_boite: 'L’e-mail n’est pas parti : la boîte contact@ n’est pas réglée.', mail_connexion: 'L’e-mail n’est pas parti : la boîte ne répond pas.', mail_refus: 'L’e-mail n’est pas parti : l’adresse a été refusée.' };
  var why = function (e) { return ERR[e && e.err] || (e && e.net ? 'Pas de connexion. Vérifie ton internet.' : 'Une erreur est survenue' + (e && e.err ? ' (' + e.err + ')' : '') + '.'); };
  async function api(a, d) {
    var u = auth.currentUser, r, j; if (!u) throw { err: 'session' };
    var b = Object.assign({ a: a, t: await u.getIdToken() }, d);
    try { r = await fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }); j = await r.json(); } catch (e) { throw { net: 1 }; }
    if (!j.ok) throw { err: j.err }; return j;
  }
  function toast(s, ko) { var z = $('toast'); z.textContent = s; z.className = ko ? 'ko' : ''; z.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { z.hidden = true; }, 6000); }
  function said(r, s) { toast(r.mail ? s + ' E-mail envoyé.' : s + ' Mais ' + (ERR['mail_' + r.mailErr] || 'l’e-mail n’est pas parti.').replace(/^L’/, 'l’'), !r.mail); }
  async function reload() { var r = await api('liste'); ready = r.cle; L = (r.comptes || []).sort(function (a, b) { return b.le - a.le; }); draw(); }

  /* ---------- morceaux d'écran ---------- */
  var B = function (c, k, s, x) { return '<button type="button" class="bt2 ' + c + '" ' + x + '>' + (k ? I(k, 17) : '') + s + '</button>'; };
  var Z = function (c, s) { return '<span class="zp ' + c + '">' + s + '</span>'; };
  function etat(x) {
    if (x.bye) return Z('ko', 'Part le ' + new Date(x.bye.due * (typeof x.bye.due === 'number' ? 1000 : 1) || x.bye.due).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })); if (x.status === 'pause') return Z('ko', 'Suspendu'); if (x.type === 'ancien' || !x.fiche) return Z('g', 'Ancien site');
    if (x.status === 'no') return Z('ko', 'Refusé'); if (x.status === 'wait') return full(x) ? Z('w', 'À vérifier') : Z('g', 'Incomplet'); return Z('o', x.type === 'creator' ? 'Accepté' : 'Actif');
  }
  function act(x, all) {
    var u = 'data-u="' + x.uid + '" data-do=';
    return '<div class="ac2">' + (x.type === 'creator' && !all ? B(x.status === 'wait' && full(x) ? 'v' : '', '', x.status === 'wait' && full(x) ? 'Vérifier' : 'Voir', u + '"fiche"') : '') + B('', 'ma', 'Écrire', u + '"ecrire"') +
      (x.type === 'creator' && !all ? '' : x.fiche ? (x.status === 'pause' ? B('v', '', 'Réactiver', u + '"reactiver"') : B('', '', 'Suspendre', u + '"suspendre"')) : '') + B('r', 'bi', 'Supprimer', u + '"supprimer"') + '</div>';
  }
  function row(x) { return '<div class="zr"><span class="a">' + esc((x.name || x.email).charAt(0).toUpperCase()) + '</span><div class="t"><b>' + esc(x.name || 'Sans nom') + '</b><span class="em">' + esc(x.email) + '</span><span>' + (x.type === 'creator' ? 'Créateur' : x.type === 'member' ? 'Membre' : 'Ancien compte') + ' · ' + day(x.le, false) + '</span></div>' + etat(x) + act(x) + '</div>'; }
  function list(a, s) { return '<div class="zx">' + (a.length ? a.map(row).join('') : '<p class="vd">' + s + '</p>') + '</div>'; }
  function tabs(k, o) { return '<div class="fl">' + o.map(function (x) { return '<button type="button" data-f="' + k + '" data-v="' + x[0] + '" class="' + (F[k] === x[0] ? 'on' : '') + '" aria-pressed="' + (F[k] === x[0]) + '">' + x[1] + (x[2] ? ' (' + x[2] + ')' : '') + '</button>'; }).join('') + '</div>'; }
  var dl = function (o) { return '<div class="zx"><dl>' + o.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1] || '—') + '</dd></div>'; }).join('') + '</dl></div>'; };

  function setup() {
    return '<h1>Dernier réglage</h1><div class="nt" style="margin:0 0 16px"><b>Il manque la clé Firebase.</b><br>Elle permet au serveur de lire la liste des comptes et de les supprimer vraiment. Tu l’installes une seule fois.</div><div class="zx st1"><ol><li>Ouvre <a href="https://console.firebase.google.com/project/honeymoonproject2026/settings/serviceaccounts/adminsdk" target="_blank" rel="noopener">cette page de Firebase</a>.</li><li>Appuie sur « Générer une nouvelle clé privée » (Generate new private key), puis confirme. Un fichier <b>.json</b> se télécharge.</li><li>Choisis ce fichier ici.</li></ol><label class="bt2 v fi1">' + I('ke', 18) + 'Choisir le fichier<input type="file" id="cle" accept=".json,application/json"></label><p class="er" id="cler" role="alert"></p></div><div class="nt"><b>Cette clé est secrète.</b> Ne l’envoie à personne, ne la mets ni sur GitHub ni dans une conversation. Quand elle est installée ici, supprime le fichier de ton téléphone.</div>';
  }
  function home() {
    var c = L.filter(function (x) { return x.type === 'creator'; }), m = L.filter(function (x) { return x.type === 'member'; }), v = c.filter(function (x) { return x.status === 'wait' && full(x); }), b = L.filter(function (x) { return x.bye; });
    var todo = [[v.length, 'cr', v.length > 1 ? v.length + ' identités à vérifier' : '1 identité à vérifier', 'Ces créateurs attendent ta réponse', '#createurs'], [b.length, 'ou', b.length > 1 ? b.length + ' départs demandés' : '1 départ demandé', 'Lis leur motif avant la date', '#createurs-bye']].filter(function (x) { return x[0]; });
    return '<h1>Tableau de bord</h1><div class="kp">' + [[c.length, 'Créateurs'], [m.length, 'Membres'], [v.length, 'À vérifier'], [b.length, 'Départs']].map(function (x) { return '<div class="zx"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div><h2>À faire</h2><div class="zx">' +
      (todo.length ? todo.map(function (x) { return '<a class="zr" href="' + x[4] + '"><span class="a i">' + I(x[1]) + '</span><div class="t"><b>' + x[2] + '</b><span>' + x[3] + '</span></div><span class="nx3">' + I('go', 20) + '</span></a>'; }).join('') : '<p class="vd">Rien à faire pour l’instant.</p>') + '</div><h2>Dernières inscriptions</h2>' + list(L.slice(0, 5), 'Aucune inscription.');
  }
  function creators() {
    var c = L.filter(function (x) { return x.type === 'creator'; }), S = { wait: function (x) { return x.status === 'wait' && !x.bye; }, ok: function (x) { return x.status === 'ok' && !x.bye; }, no: function (x) { return x.status === 'no'; }, pause: function (x) { return x.status === 'pause'; }, bye: function (x) { return x.bye; } }, n = function (k) { return c.filter(S[k]).length; };
    return '<h1>Créateurs</h1>' + tabs('cr', [['wait', 'En attente', n('wait')], ['ok', 'Acceptés', n('ok')], ['no', 'Refusés', n('no')], ['pause', 'Suspendus', n('pause')], ['bye', 'Départs', n('bye')]]) + list(c.filter(S[F.cr]).sort(function (a, b) { return full(b) - full(a); }), 'Personne ici.');
  }
  function members() {
    var c = L.filter(function (x) { return x.type !== 'creator'; }), S = { all: function (x) { return x.type === 'member'; }, pause: function (x) { return x.status === 'pause'; }, old: function (x) { return x.type === 'ancien' || !x.fiche; } }, n = function (k) { return c.filter(S[k]).length; };
    return '<h1>Membres</h1>' + tabs('me', [['all', 'Tous', n('all')], ['pause', 'Suspendus', n('pause')], ['old', 'Ancien site', n('old')]]) + list(c.filter(S[F.me]), 'Personne ici.');
  }
  function sheet(u) {
    var x = by(u); if (!x) return '<h1>Compte introuvable</h1>';
    var a = x.answers || {}, j = function (k) { return (a[k] || []).map(function (y) { return RE[y] || y; }).join(', ') + (a[k + 'x'] ? ' (' + a[k + 'x'] + ')' : ''); }, b = x.birth, age = b ? Math.floor((Date.now() - new Date(b.y, b.m - 1, b.d)) / 31557600000) : 0;
    var h = '<a class="zb" href="#createurs">' + I('bk', 18) + 'Créateurs</a><div class="hd2"><span class="a">' + esc((x.name || '?').charAt(0).toUpperCase()) + '</span><div><h1>' + esc(x.name) + '</h1><p>' + esc(x.email) + '</p>' + etat(x) + '</div></div>';
    if (x.bye) h += '<div class="nt av1"><b>Il demande à partir le ' + day(x.bye.due, false) + '.</b><br>Motif : ' + esc(x.bye.why) + (x.bye.text ? '<br>« ' + esc(x.bye.text) + ' »' : '') + '<br>Tu peux lui écrire. Sans changement de sa part, son compte sera supprimé tout seul à cette date.</div>';
    if (x.status === 'pause') h += '<div class="nt av1"><b>Suspendu jusqu’au ' + day(x.until, false) + '.</b> Motif : ' + esc(x.why) + '</div>';
    h += '<div class="fi">' + dl([['E-mail', x.email], ['E-mail confirmé', x.mailOk ? 'Oui' : 'Pas encore'], ['Pays', x.land], ['Téléphone', x.tel], ['Date de naissance', b ? new Date(b.y, b.m - 1, b.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + ' (' + age + ' ans)' : ''], ['Inscription', day(x.le)], ['Langue', x.lang === 'fr' ? 'Français' : 'Anglais']]) +
      dl([['Type', j('type0')], ['Réseaux', j('plat0')], ['Sites de fans', j('plat1')], ['Plateforme modèle', j('plat2')], ['Abonnés réseaux', j('size0')], ['Abonnés sites', j('size1')], ['Nous a connus par', j('src0')]]) + '</div>';
    if (x.status === 'wait') {
      h += '<h2>Identité</h2>' + (full(x) ? '<div class="idg"><button type="button" class="zx im" data-q="piece"><span>Chargement...</span></button><button type="button" class="zx im" data-q="selfie"><span>Chargement...</span></button><div class="zx ckl">' + ['La personne a 18 ans ou plus', 'Le nom et la date de naissance vont ensemble', 'C’est la même personne sur les deux photos', 'La pièce est lisible et valable'].map(function (s) { return '<label><input type="checkbox"><i>' + I('ok', 16) + '</i>' + s + '</label>'; }).join('') + '</div></div><p class="nt">Regarde seulement ce qu’il faut pour vérifier, et ne fais pas de capture d’écran. Les photos sont supprimées dès que tu réponds.</p><div class="dc">' + B('v', 'ok', 'Accepter', 'data-u="' + u + '" data-do="accepte" disabled') + B('', '', 'À refaire', 'data-u="' + u + '" data-do="renvoi"') + B('r', 'no', 'Refuser', 'data-u="' + u + '" data-do="refus"') + '</div>'
        : '<div class="nt" style="margin:0 0 14px">' + (x.photos.piece || x.photos.selfie ? 'Il manque encore une photo.' : 'La pièce d’identité et le selfie ne sont pas encore arrivés.') + '</div><div class="dc">' + B('r', 'no', 'Refuser', 'data-u="' + u + '" data-do="refus"') + '</div>');
    } else if (x.verif) h += '<h2>Identité</h2><div class="nt" style="margin:0"><b>Vérifiée ' + day(x.verif.at, false) + '.</b> Les photos ont été supprimées.</div>';
    return h + '<h2>Son compte</h2>' + act(x, 1);
  }
  function mails() { return '<h1>E-mails</h1><p class="nt" style="margin:0 0 16px">Ils partent tout seuls depuis contact@honeymooncherry.com, dans la langue de la personne.</p><div class="zx">' + M.map(function (m) { return '<div class="zr"><span class="a i">' + I('ma') + '</span><div class="t"><b>' + esc(m.nom) + '</b><span>' + esc(m.quand) + '</span></div><div class="ac2">' + B('', '', 'Voir', 'data-k="' + m.k + '" data-do="voir"') + B('', '', 'Modifier', 'data-k="' + m.k + '" data-do="modele"') + '</div></div>'; }).join('') + '</div>'; }

  function draw() {
    if (!auth.currentUser) return;
    var h = location.hash.slice(1), s = $('q').value.trim().toLowerCase(), k = /^fiche/.test(h) || /^createurs/.test(h) ? 'cr' : h === 'membres' ? 'me' : h === 'emails' ? 'ma' : 'tb';
    if (h === 'createurs-bye') { F.cr = 'bye'; history.replaceState(null, '', '#createurs'); }
    document.querySelectorAll('.sd nav a').forEach(function (a) { var o = a.dataset.k === k; a.classList.toggle('on', o); if (o) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var w = L.filter(function (x) { return x.type === 'creator' && x.status === 'wait' && full(x); }).length; $('ncr').hidden = !w; $('ncr').textContent = w; $('nbl').hidden = !w; $('nbl').textContent = w;
    main.innerHTML = '<div class="ad">' + (!ready ? setup() : s ? '<h1>Recherche</h1>' + list(L.filter(function (x) { return (x.name + ' ' + x.email).toLowerCase().indexOf(s) >= 0; }), 'Aucun compte trouvé.') : k === 'ma' ? mails() : /^fiche-/.test(h) ? sheet(h.slice(6)) : k === 'cr' ? creators() : k === 'me' ? members() : home()) + '</div>';
    if (!ready) $('cle').onchange = function () { var f = this.files[0]; if (!f) return; $('cler').textContent = 'Installation...'; f.text().then(function (c) { return api('cle', { cle: c }); }).then(function () { toast('La clé est installée.'); return reload(); }).catch(function (e) { $('cler').textContent = why(e); $('cle').value = ''; }); };
    else if (/^fiche-/.test(h) && !s) pics(h.slice(6));
  }
  function pics(u) {
    main.querySelectorAll('.im').forEach(function (b) {
      api('image', { uid: u, q: b.dataset.q }).then(function (r) { var i = new Image(); i.alt = b.dataset.q === 'piece' ? 'Pièce d’identité' : 'Selfie avec la pièce'; i.src = 'data:image/jpeg;base64,' + r.img; b.replaceChildren(i); var p = document.createElement('span'); p.textContent = i.alt; b.appendChild(p); b.onclick = function () { var g = dlg('<img class="bigi" alt="" src="' + i.src + '"><button type="button" class="qt2" data-x>Fermer</button>'); g.classList.add('lg2'); }; }, function (e) { b.textContent = why(e); });
    });
    var c = main.querySelectorAll('.ckl input'), a = main.querySelector('[data-do=accepte]');
    c.forEach(function (n) { n.onchange = function () { a.disabled = ![].every.call(c, function (y) { return y.checked; }); }; });
  }

  /* ---------- fenêtres ---------- */
  function dlg(h) { var g = document.createElement('dialog'); g.className = 'dg'; g.innerHTML = h; document.body.appendChild(g); g.showModal(); g.scrollTop = 0; g.addEventListener('close', function () { g.remove(); }); g.addEventListener('click', function (e) { if (e.target.closest('[data-x]')) g.close(); }); return g; }
  function show(html) { var g = dlg('<h2></h2><iframe title="Aperçu de l’e-mail" sandbox=""></iframe><button type="button" class="qt2" data-x>Fermer</button>'); g.classList.add('mv'); g.querySelector('h2').textContent = html.objet; g.querySelector('iframe').srcdoc = html.html; }
  var CFG = {
    ecrire: ['Écrire à ', 'L’e-mail part tout de suite, au style du site.', 'Envoyer', 'v'], renvoi: ['Photos à refaire : ', 'Ses photos sont supprimées et il reçoit un e-mail pour en renvoyer.', 'Envoyer', 'v'], refus: ['Refuser ', 'Ses photos sont supprimées et il reçoit le motif par e-mail.', 'Refuser', 'r'],
    suspendre: ['Suspendre ', 'La personne ne peut plus se connecter pendant ce temps. Elle reçoit le motif par e-mail.', 'Suspendre', 'r'], supprimer: ['Supprimer ', 'Le compte, le pseudo et les informations sont effacés pour de vrai. C’est définitif. La personne reçoit le motif par e-mail.', 'Supprimer définitivement', 'r']
  };
  function ask(q, x) {
    var c = CFG[q], lang = x.lang === 'fr' ? 'fr' : 'en', sel = -1, own = false, busy = false;
    var g = dlg('<h2>' + c[0] + esc(x.name || x.email) + '</h2><p class="to">' + esc(x.email) + '</p><p>' + c[1] + '</p><div class="lg3"><span>Langue de l’e-mail</span><button type="button" data-l="fr">Français</button><button type="button" data-l="en">Anglais</button></div>' + (q === 'suspendre' ? '<div class="lg3"><span>Durée</span><button type="button" data-j="7" class="on">7 jours</button><button type="button" data-j="30">30 jours</button><button type="button" data-j="90">90 jours</button></div>' : '') + '<h3>Motif</h3><div class="op">' + MOT[q].map(function (m, i) { return '<label><input type="radio" name="m" value="' + i + '"><i></i>' + m[0] + '</label>'; }).join('') + '</div><input type="text" class="ot2" maxlength="120" hidden aria-label="Motif"><h3>' + (q === 'ecrire' ? 'Message' : 'Ajouter un mot (facultatif)') + '</h3><textarea rows="' + (q === 'ecrire' ? 6 : 3) + '" maxlength="4000"></textarea><p class="er" role="alert"></p><div class="dc">' + B('', '', 'Aperçu', 'data-p') + B(c[3], '', c[2], 'data-ok') + '</div><button type="button" class="qt2" data-x>Annuler</button>');
    var T = g.querySelector('textarea'), O = g.querySelector('.ot2'), er = g.querySelector('.er'), days = 7;
    function look() { var m = MOT[q][sel], o = m && m[0] === 'Autre'; O.hidden = !o; O.placeholder = lang === 'fr' ? 'Écris le motif' : 'Écris le motif en anglais'; T.placeholder = lang === 'fr' ? 'Écris ici...' : 'Écris ici, en anglais...'; if (q === 'ecrire' && m && !own) T.value = m[lang === 'fr' ? 2 : 3]; g.querySelectorAll('[data-l]').forEach(function (b) { b.className = b.dataset.l === lang ? 'on' : ''; }); }
    function data() { var m = MOT[q][sel]; if (!m) { er.textContent = 'Choisis un motif.'; return null; } var s = m[0] === 'Autre' ? O.value.trim() : m[lang === 'fr' ? 0 : 1]; if (!s) { er.textContent = 'Écris le motif.'; return null; } if (q === 'ecrire' && !T.value.trim()) { er.textContent = 'Écris ton message.'; return null; } er.textContent = ''; return { uid: x.uid, lang: lang, motif: s, mot: T.value.trim() }; }
    look(); T.oninput = function () { own = T.value.trim() !== ''; };
    g.addEventListener('change', function (e) { if (e.target.name === 'm') { sel = +e.target.value; look(); er.textContent = ''; if (!O.hidden) O.focus(); } });
    g.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); });
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || busy) return;
      if (b.dataset.l) { lang = b.dataset.l; look(); } if (b.dataset.j) { days = +b.dataset.j; g.querySelectorAll('[data-j]').forEach(function (y) { y.className = y === b ? 'on' : ''; }); }
      if ('p' in b.dataset) { var d = data(); if (d) api('apercu', { k: { ecrire: 'message', suspendre: 'suspendu', supprimer: 'supprime' }[q] || q, lang: lang, nom: x.name, motif: d.motif, mot: d.mot }).then(show, function (z) { er.textContent = why(z); }); }
      if ('ok' in b.dataset) {
        var f = data(); if (!f) return; busy = true; b.disabled = true;
        (q === 'refus' || q === 'renvoi' ? api('decision', Object.assign(f, { q: q })) : api(q, q === 'suspendre' ? Object.assign(f, { jours: days }) : f)).then(function (r) {
          busy = false; g.close(); said(r, { ecrire: 'C’est fait.', renvoi: 'Photos demandées à nouveau.', refus: 'Demande refusée.', suspendre: 'Compte suspendu.', supprimer: 'Compte supprimé.' }[q]); if (q === 'supprimer' && /^#fiche/.test(location.hash)) location.hash = '#createurs'; if (q !== 'ecrire') return reload();
        }).catch(function (z) { busy = false; b.disabled = false; if (g.open) er.textContent = why(z); else toast(why(z), 1); });
      }
    });
  }
  function model(k) {
    var m = M.filter(function (y) { return y.k === k; })[0], lang = 'fr', E = { fr: m.fr.slice(), en: m.en.slice() }, busy = false;
    var g = dlg('<h2>' + esc(m.nom) + '</h2><p>Laisse les mots entre accolades, ils se remplissent tout seuls : {nom} {motif} {mot} {date}. Une ligne vide sépare deux paragraphes.</p><div class="lg3"><span>Langue</span><button type="button" data-l="fr">Français</button><button type="button" data-l="en">Anglais</button></div>' + ['Objet', 'Titre', 'Texte', 'Bouton'].map(function (s, i) { return '<label class="f"><span>' + s + '</span>' + (i === 2 ? '<textarea rows="8" data-i="2" maxlength="4000"></textarea>' : '<input type="text" data-i="' + i + '" maxlength="150">') + '</label>'; }).join('') + '<p class="er" role="alert"></p><div class="dc">' + B('', '', 'Aperçu', 'data-p') + B('v', '', 'Enregistrer', 'data-ok') + '</div><button type="button" class="qt2" data-x>Fermer</button>');
    function look() { g.querySelectorAll('[data-i]').forEach(function (n) { n.value = E[lang][+n.dataset.i]; if (n.dataset.i === '3') n.closest('label').hidden = !m[lang][3]; }); g.querySelectorAll('[data-l]').forEach(function (b) { b.className = b.dataset.l === lang ? 'on' : ''; }); }
    look(); g.addEventListener('input', function (e) { if (e.target.dataset.i) E[lang][+e.target.dataset.i] = e.target.value; });
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'), er = g.querySelector('.er'); if (!b || busy) return; if (b.dataset.l) { lang = b.dataset.l; look(); }
      if ('p' in b.dataset) api('apercu', { k: k, lang: lang, m: E[lang] }).then(show, function (z) { er.textContent = why(z); });
      if ('ok' in b.dataset) { busy = true; b.disabled = true; Promise.all([0]).then(function () { return api('modele', { k: k, lang: 'fr', m: E.fr }); }).then(function () { return api('modele', { k: k, lang: 'en', m: E.en }); }).then(function () { m.fr = E.fr; m.en = E.en; busy = false; g.close(); toast('Le modèle est enregistré.'); }, function (z) { busy = false; b.disabled = false; er.textContent = why(z); }); }
    });
  }
  main.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; if (b.dataset.f) { F[b.dataset.f] = b.dataset.v; draw(); return; }
    var q = b.dataset.do, x = b.dataset.u && by(b.dataset.u); if (!q) return;
    if (q === 'fiche') { $('q').value = ''; location.hash = '#fiche-' + x.uid; } else if (q === 'voir') { var m = M.filter(function (y) { return y.k === b.dataset.k; })[0]; api('apercu', { k: m.k, lang: 'fr' }).then(show, function (z) { toast(why(z), 1); }); } else if (q === 'modele') model(b.dataset.k);
    else if (q === 'reactiver') { b.disabled = true; api('reactiver', { uid: x.uid }).then(function (r) { said(r, 'Compte réactivé.'); return reload(); }).catch(function (z) { b.disabled = false; toast(why(z), 1); }); }
    else if (q === 'accepte') { b.disabled = true; api('decision', { uid: x.uid, q: 'accepte', points: 4 }).then(function (r) { said(r, 'Compte accepté.'); return reload(); }).catch(function (z) { b.disabled = false; toast(why(z), 1); }); }
    else ask(q, x);
  });

  /* ---------- connexion, menu ---------- */
  function login(m) {
    document.body.classList.add('off'); main.innerHTML = '<form class="lgn" id="lgn" novalidate><span class="lgi">' + I('ke', 32) + '</span><h1>Tableau de bord</h1><p class="hi">Réservé au directeur.</p><label class="f"><span>E-mail</span><input type="email" id="lm" autocomplete="username"></label><label class="f"><span>Mot de passe</span><input type="password" id="lp" autocomplete="current-password"></label><label class="f" id="l2" hidden><span>Code de ton application de sécurité</span><input type="text" id="lc" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label><div class="er" id="le" role="alert"></div><button type="submit" class="go">Se connecter</button></form>';
    var res = null, busy = false, say = function (s) { $('le').textContent = s || ''; }; say(m);
    $('lgn').onsubmit = function (e) {
      e.preventDefault(); if (busy) return; var b = this.querySelector('.go'), z = $('lm').value.trim().toLowerCase(), p = $('lp').value; say();
      if (!z || !p || (res && !$('lc').value.trim())) { say('Remplis toutes les cases.'); return; } if (z !== DIR) { say('E-mail ou mot de passe incorrect.'); return; }
      busy = true; b.disabled = true;
      (res ? window.TotpBridge && window.TotpBridge.ready ? res.resolveSignIn(window.TotpBridge.assertionForSignIn((res.hints.filter(function (h) { return h.factorId === window.TotpBridge.FACTOR_ID; })[0] || res.hints[0]).uid, $('lc').value.trim())) : Promise.reject({ code: 'totp' }) : auth.signInWithEmailAndPassword(z, p)).then(open).catch(function (x) {
        busy = false; b.disabled = false; console.error(x);
        if (x && x.code === 'auth/multi-factor-auth-required') { res = x.resolver; $('l2').hidden = false; $('lc').focus(); say('Écris le code à 6 chiffres.'); return; }
        say(x && (x.err || x.net) ? why(x) : /invalid-verification|totp/.test(x && x.code) ? 'Code incorrect.' : /too-many/.test(x && x.code) ? 'Trop d’essais. Attends quelques minutes.' : /network/.test(x && x.code) ? 'Pas de connexion. Vérifie ton internet.' : 'E-mail ou mot de passe incorrect.');
      });
    };
  }
  async function open() {
    if (auth.currentUser.email !== DIR) { await auth.signOut(); throw { err: 'interdit' }; }
    document.body.classList.remove('off'); main.innerHTML = '<p class="vd">Chargement...</p>';
    try { await reload(); if (ready) { M = (await api('modeles')).modeles; if (location.hash === '#emails') draw(); } } catch (e) { main.innerHTML = '<div class="ad"><p class="vd">' + why(e) + '</p>' + B('v', '', 'Réessayer', 'id="re"') + '</div>'; $('re').onclick = open; }
  }
  var sd = $('sd'), ov = $('ov'), menu = function (o) { sd.classList.toggle('open', o); ov.hidden = !o; };
  $('bg').onclick = function () { menu(true); }; ov.onclick = $('xx').onclick = function () { menu(false); }; sd.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  $('sout').onclick = function (e) { e.preventDefault(); auth.signOut().then(function () { L = []; M = []; ready = false; login(); }); };
  addEventListener('hashchange', function () { $('q').value = ''; if (ready && !M.length && location.hash === '#emails') api('modeles').then(function (r) { M = r.modeles; draw(); }); draw(); main.scrollTop = 0; });
  $('q').oninput = function () { if (ready) draw(); };
  $('blb').onclick = function () { location.hash = '#createurs'; };
  if (!window.firebase) { login('Pas de connexion. Recharge la page.'); return; }
  auth = firebase.initializeApp({ apiKey: 'AIzaSyDjeKf3_JL4FxxZQq_d6gdXdmc2Z5RxbaY', authDomain: 'honeymoonproject2026.firebaseapp.com', projectId: 'honeymoonproject2026', appId: '1:529825855432:web:20f97cb88e0ce2d35cf2fd' }, 'adminApp').auth(); auth.languageCode = 'fr';
  auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(function () {});
  var off = auth.onAuthStateChanged(function (u) { off(); if (u && u.email === DIR) open(); else login(); });
})();
