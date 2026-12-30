/* HoneymoonCherry — langue : anglais d'abord, puis français (le choix est gardé). */
var HC = (function () {
  var W = {
    home: ['Home', 'Accueil'], members: ['Members', 'Membres'], discover: ['Discover', 'Découvrir'], messages: ['Messages', 'Messages'], settings: ['Settings', 'Paramètres'],
    join: ['Join our community!', 'Rejoignez notre communauté\u00a0!'],
    slogan: ['Your favourite creators announce their lives here. Come and join them for the next one!', 'Vos créateurs préférés vous annoncent leurs lives. Venez les rejoindre pour le prochain\u00a0!'],
    bm: ['Become a member', 'Devenir membre'], bc: ['Become a creator', 'Devenir créateur'],
    creators: ['Creators', 'Créateurs'], creator: ['Creator', 'Créateur'], follow: ['Follow', 'Suivre'], cc: ['Content creator', 'Créatrice de contenu'], bio: ['Travel &amp; Lifestyle · Join my community', 'Voyage et lifestyle · Rejoignez ma communauté'], plat: ['Link to her platform', 'Lien vers sa plateforme'],
    posts: ['Posts', 'Publications'], following: ['Following', 'Suivis'], followed: ['Following', 'Suivi'], lsubs: ['Live subscribers', 'Abonnés live'], lsub: ['Live subscription', 'Abonnement live'], lsubd: ['Live subscriber', 'Abonné live'],
    houston: ['Houston', 'Houston'], travel: ['Travel', 'Voyage'], me_: ['Me', 'Moi'], plan: ['Live planning', 'Planning live'], videos: ['Videos', 'Vidéos'], fans: ['Fans', 'Fans'],
    photos: ['Photos', 'Photos'], reels: ['Reels', 'Reels'], lives: ['Upcoming lives', 'Lives à venir'], remind: ['Remind me', 'Me le rappeler'],
    fri: ['Friday', 'Vendredi'], sun: ['Sunday', 'Dimanche'], tue: ['Tuesday', 'Mardi'],
    mood: ['Always positive', 'Toujours positive'], mbio: ['Loves travel, music and meeting people', 'Aime le voyage, la musique et les belles rencontres'],
    bdm: ['Birthday: 14 February', 'Anniversaire\u00a0: 14 février'], bdc: ['Birthday: 8 June', 'Anniversaire\u00a0: 8 juin'], message: ['Message', 'Message'], stories: ['Stories', 'Stories'],
    trips: ['Travel', 'Voyages'], life: ['My life', 'Ma vie'], sea: ['Beach', 'Plage'], music: ['Music', 'Musique'], friends: ['Friends', 'Amis'],
    safe: ['Non-adult content', 'Contenu non adulte'], adult: ['Adult content 18+', 'Contenu adulte 18+'], ltype: ['Type of live', 'Type de live'], mplat: ['Model platform', 'Plateforme modèle'], mpn: ['Model platform (name kept private)', 'Plateforme modèle (nom gardé privé)'],
    lkt: ['18+ live, for verified adults only', 'Live 18+, réservé aux adultes vérifiés'], agb: ['Verify my age', 'Vérifier mon âge'], agt: ['Verify your age', 'Vérifiez votre âge'], agh: ['A specialised service confirms that you are 18 or older. HoneymoonCherry only receives yes or no, never your documents.', 'Un service spécialisé confirme que vous avez 18 ans ou plus. HoneymoonCherry reçoit seulement oui ou non, jamais vos documents.'], agg: ['Continue to the check', 'Continuer vers la vérification'],
    idn: ['Identity to confirm', 'Identité à confirmer'], ids: ['Required before you announce an adult live.', 'Obligatoire avant d’annoncer un live adulte.'], idg: ['Continue to the check', 'Continuer vers la vérification'], idt: ['Confirm your identity', 'Confirmez votre identité'], idh: ['A specialised service checks your ID and your face. This confirms that you are 18 or older and that the account is really yours.', 'Un service spécialisé vérifie votre pièce d’identité et votre visage. Cela confirme que vous avez 18 ans ou plus et que le compte est bien le vôtre.'], mq: ['Mockup: this check is simulated.', 'Maquette\u00a0: cette vérification est simulée.'],
    bcm: ['Become a model', 'Devenir modèle'], emo: ['Model space', 'Espace modèle'], eme: ['Member space', 'Espace membre'], logoff: ['Log off', 'Déconnexion'], add: ['Add', 'Ajouter'], addc: ['Add content', 'Ajouter un contenu'], cancel: ['Cancel', 'Annuler'],
    photo: ['Photo', 'Photo'], video: ['Video', 'Vidéo'], reel: ['Reel', 'Reel'], sto: ['Story', 'Story'], myls: ['My lives', 'Mes lives'], myl: ['My live schedule', 'Mes horaires de live'], newl: ['Add a live', 'Ajouter un live'], day: ['Day', 'Jour'], hour: ['Time', 'Heure'], where: ['Platform', 'Plateforme'], savel: ['Add this live', 'Ajouter ce live'],
    mon: ['Monday', 'Lundi'], wed: ['Wednesday', 'Mercredi'], thu: ['Thursday', 'Jeudi'], sat: ['Saturday', 'Samedi'],
    invs: ['Invitations received', 'Invitations reçues'], sent: ['Invitations sent', 'Invitations envoyées'], convs: ['Conversations', 'Conversations'], wants: ['Wants to write to you', 'Souhaite vous écrire'], pend: ['Waiting for a reply', 'En attente de réponse'], accd: ['Invitation accepted', 'Invitation acceptée'], accept: ['Accept', 'Accepter'], refuse: ['Decline', 'Refuser'], open: ['Open', 'Ouvrir'], noiv: ['No invitation for now.', 'Aucune invitation pour le moment.'],
    d1: ['Hello AngeLove! Is the live on Friday?', 'Coucou AngeLove\u00a0! Le live est bien vendredi\u00a0?'], d2: ['I will be there!', 'Je serai là\u00a0!'],
    pm: ['Private message', 'Message privé'], ivt: ['Private message to', 'Message privé à'], ivh: ['An invitation is sent first. You can write as soon as it is accepted.', 'Une invitation est d’abord envoyée. Vous pourrez écrire dès qu’elle sera acceptée.'], ivs: ['Send the invitation', 'Envoyer l’invitation'], ivd: ['Invitation sent', 'Invitation envoyée'],
    lgh: ['Log in to open your space.', 'Connectez-vous pour ouvrir votre espace.'], lgu: ['Email or username', 'E-mail ou pseudo'], lgp: ['Password', 'Mot de passe'], fgt: ['Forgot password?', 'Mot de passe oublié\u00a0?'], login: ['Log in', 'Se connecter'], noacc: ['No account yet?', 'Pas encore de compte\u00a0?'],
    edit: ['Edit', 'Modifier'], del: ['Delete', 'Supprimer'], descr: ['Description', 'Description'], nods: ['No description', 'Pas de description'], delq: ['Delete this content?', 'Supprimer ce contenu\u00a0?'], delh: ['It will be removed for good.', 'Il sera supprimé définitivement.'],
    x1: ['Neon evening at the studio', 'Soirée néon au studio'], x2: ['A quick hello before the live', 'Un petit bonjour avant le live'], x3: ['By the pool, enjoying the sun', 'Au bord de la piscine, je profite du soleil'], x4: ['Getting ready for Friday', 'Préparation pour vendredi'], x5: ['A day at the beach', 'Une journée à la plage'], x6: ['My morning routine', 'Ma routine du matin'], x7: ['Behind the scenes', 'Dans les coulisses'], x8: ['Good morning everyone!', 'Bonjour tout le monde\u00a0!'],
    y1: ['Holidays by the sea', 'Vacances au bord de la mer'], y2: ['My little walk today', 'Ma petite balade du jour'], y3: ['Quiet evening at home', 'Soirée tranquille à la maison'], y4: ['Dancing with friends', 'On danse entre amis'], y5: ['Have a nice day!', 'Bonne journée\u00a0!'],
    member: ['Member', 'Membre'], chat: ['Live chat', 'Chat live'], chath: ['Creators announce their next lives here.', 'Les créateurs annoncent ici leurs prochains lives.'], reminded: ['Reminder on', 'Rappel activé'],
    c1: ['Hi everyone! My next live is on Friday, come and join me!', 'Coucou tout le monde\u00a0! Mon prochain live est vendredi, venez me rejoindre\u00a0!'], c2: ['Great, I will be there!', 'Super, je serai là\u00a0!'],
    c3: ['See you on Sunday for my live!', 'Rendez-vous dimanche pour mon live\u00a0!'], c4: ['I can’t wait!', 'J’ai hâte\u00a0!'],
    c5: ['I am going live on Tuesday evening. Set your reminder!', 'Je suis en live mardi soir. Activez votre rappel\u00a0!']
  };
  var L = 'en', cb = [], small = matchMedia('(max-width:700px)');
  try { if (localStorage.getItem('hc_lang') === 'fr') L = 'fr'; } catch (e) {}
  function t(p) { return p[L === 'fr' ? 1 : 0]; }
  function draw() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.innerHTML = t(W[e.dataset.t]); });
    document.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === L); });
    document.getElementById('q').placeholder = t(['Search for a creator, a member...', 'Rechercher un créateur, un membre...']);
    cb.forEach(function (f) { f(); });
    document.documentElement.className = '';
  }
  document.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { L = b.dataset.l; try { localStorage.setItem('hc_lang', L); } catch (e) {} draw(); }; });
  /* suivre : créateurs et membres peuvent suivre des créateurs et des membres ; abonnement live : créateurs seulement */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'), s = b && (b.dataset.t ? b : b.querySelector('[data-t]')); if (!s) return;
    var n = { follow: 'followed', followed: 'follow', lsub: 'lsubd', lsubd: 'lsub' }[s.dataset.t]; if (!n) return;
    s.dataset.t = n; s.innerHTML = t(W[n]); b.classList.toggle('did', /d$/.test(n)); b.setAttribute('aria-pressed', /d$/.test(n));
  });
  /* mobile : menu burger */
  var sd = document.getElementById('sd'), bg = document.getElementById('bg'), ov = document.getElementById('ov');
  function menu(o) { sd.classList.toggle('open', o); ov.hidden = !o; bg.setAttribute('aria-expanded', o); if (o) document.getElementById('xx').focus(); else if (sd.contains(document.activeElement)) bg.focus(); }
  bg.onclick = function () { menu(true); };
  ov.onclick = document.getElementById('xx').onclick = function () { menu(false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) menu(false); });
  addEventListener('pageshow', function () { menu(false); });

  /* navigation : le menu et le haut de page restent en place, seul le contenu change */
  var pages = {}, file = function (u) { return u.pathname.split('/').pop(); };
  function load(n) { return pages[n] = pages[n] || fetch(n).then(function (r) { if (!r.ok) throw 0; return r.text(); }).catch(function () { delete pages[n]; throw 0; }); }
  function mark() {
    var f = file(location), h = location.hash, k = /espace-modele/.test(f) ? 'emo' : /espace-membre/.test(f) ? 'eme' : /espace\./.test(f) ? (h === '#membre' ? 'eme' : 'emo') : /inscription/.test(f) ? (h === '#creator' ? 'bcm' : 'bm') : /[?&]d=1/.test(location.search) ? 'discover' : 'home';
    document.querySelectorAll('nav a').forEach(function (a) { var o = a.querySelector('[data-t]').dataset.t === k; a.classList.toggle('on', o); if (o) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  var turn = 0;
  function go(href, back) {
    var u = new URL(href, location.href), me = ++turn;
    return load(file(u)).then(function (x) {
      var d = new DOMParser().parseFromString(x, 'text/html'), js = [].slice.call(d.querySelectorAll('body script')).filter(function (s) { return !/maquette\.v1\.js/.test(s.getAttribute('src') || ''); });
      return Promise.all(js.map(function (s) { return s.src ? load(s.getAttribute('src')) : s.textContent; })).then(function (code) {
        if (me !== turn) return;
        if (!back) { history.replaceState({ y: document.querySelector('main').scrollTop }, ''); history.pushState(null, '', u.href); }
        cb = [];
        document.querySelectorAll('dialog').forEach(function (e) { e.remove(); });
        var defs = 'body>svg[width="0"]', o = document.querySelector(defs), n = d.querySelector(defs), was = document.body.dataset.espace || '', now = d.body.dataset.espace || '';
        if (o) o.remove(); if (n) document.body.prepend(n);
        document.querySelector('main').replaceWith(d.querySelector('main'));
        d.querySelectorAll('dialog').forEach(function (e) { document.body.appendChild(e); });
        if (now) document.body.dataset.espace = now; else delete document.body.dataset.espace;
        if (was !== now) ['.bl', '.me'].forEach(function (c) { document.querySelector(c).replaceWith(d.querySelector(c)); });
        mark(); menu(false); draw();
        code.forEach(function (c) { var s = document.createElement('script'); s.textContent = c; document.body.appendChild(s); s.remove(); });
        document.querySelector('main').scrollTop = back && back.y || 0;
      });
    }).catch(function () { location.href = u.href; });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var u = new URL(a.href); if (u.origin !== location.origin || !/^maquette[a-z-]*\.html$/.test(file(u))) return;
    e.preventDefault(); go(a.href);
  });
  addEventListener('popstate', function (e) { go(location.href, e.state || {}); });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  /* toutes les pages sont préparées en avance : ouverture immédiate */
  addEventListener('load', function () { setTimeout(function () {
    ['accueil', 'espace', 'inscription', 'createur', 'membre', 'chat', 'espace-modele', 'espace-membre'].forEach(function (n) {
      load('maquette-' + n + '.html').then(function (x) { (x.match(/maquette-[a-z]+\.v1\.js\?v=\d+/g) || []).forEach(function (s) { load(s).catch(function () {}); }); }).catch(function () {});
    });
  }, 150); });
  mark();
  small.addEventListener('change', function () { menu(false); });
  small.addEventListener('change', draw);
  draw();
  return { t: t, onLang: function (f) { cb.push(f); }, go: go }; /* HC.go : ouvrir une page */
})();
