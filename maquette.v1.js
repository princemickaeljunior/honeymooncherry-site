/* HoneymoonCherry — langue : anglais d'abord, puis français (le choix est gardé). */
var HC = (function () {
  var W = {
    home: ['Home', 'Accueil'], members: ['Members', 'Membres'], discover: ['Discover', 'Découvrir'], messages: ['Messages', 'Messages'], settings: ['Settings', 'Paramètres'],
    join: ['Join our community!', 'Rejoignez notre communauté\u00a0!'],
    slogan: ['Your favourite creators announce their lives here. Come and join them for the next one!', 'Vos créateurs préférés vous annoncent leurs lives. Venez les rejoindre pour le prochain\u00a0!'],
    bm: ['Become a member', 'Devenir membre'], bc: ['Become a creator', 'Devenir créateur'],
    creators: ['Creators', 'Créateurs'], creator: ['Creator', 'Créateur'], follow: ['Follow', 'Suivre'], cc: ['Content creator', 'Créatrice de contenu'], bio: ['Travel &amp; Lifestyle · Join my community', 'Voyage et lifestyle · Rejoignez ma communauté'], plat: ['Link to her platform', 'Lien vers sa plateforme'],
    posts: ['Posts', 'Publications'], followers: ['Followers', 'Abonnés'], following: ['Following', 'Abonnements'],
    houston: ['Houston', 'Houston'], travel: ['Travel', 'Voyage'], me_: ['Me', 'Moi'], plan: ['Live planning', 'Planning live'], videos: ['Videos', 'Vidéos'], fans: ['Fans', 'Fans'],
    photos: ['Photos', 'Photos'], reels: ['Reels', 'Reels'], lives: ['Upcoming lives', 'Lives à venir'], remind: ['Remind me', 'Me le rappeler'],
    fri: ['Friday', 'Vendredi'], sun: ['Sunday', 'Dimanche'], tue: ['Tuesday', 'Mardi'],
    mood: ['Always positive', 'Toujours positive'], mbio: ['Loves travel, music and meeting people', 'Aime le voyage, la musique et les belles rencontres'],
    bdm: ['Birthday: 14 February', 'Anniversaire\u00a0: 14 février'], bdc: ['Birthday: 8 June', 'Anniversaire\u00a0: 8 juin'], message: ['Message', 'Message'], stories: ['Stories', 'Stories'],
    trips: ['Travel', 'Voyages'], life: ['My life', 'Ma vie'], sea: ['Beach', 'Plage'], music: ['Music', 'Musique'], friends: ['Friends', 'Amis'],
    bcm: ['Become a model', 'Devenir modèle'], emo: ['Model space', 'Espace modèle'], eme: ['Member space', 'Espace membre'], logoff: ['Log off', 'Déconnexion'], add: ['Add', 'Ajouter'], addc: ['Add content', 'Ajouter un contenu'], cancel: ['Cancel', 'Annuler'],
    photo: ['Photo', 'Photo'], video: ['Video', 'Vidéo'], reel: ['Reel', 'Reel'], sto: ['Story', 'Story'], myls: ['My lives', 'Mes lives'], myl: ['My live schedule', 'Mes horaires de live'], newl: ['Add a live', 'Ajouter un live'], day: ['Day', 'Jour'], hour: ['Time', 'Heure'], where: ['Platform', 'Plateforme'], savel: ['Add this live', 'Ajouter ce live'],
    mon: ['Monday', 'Lundi'], wed: ['Wednesday', 'Mercredi'], thu: ['Thursday', 'Jeudi'], sat: ['Saturday', 'Samedi'],
    invs: ['Invitations received', 'Invitations reçues'], sent: ['Invitations sent', 'Invitations envoyées'], convs: ['Conversations', 'Conversations'], wants: ['Wants to write to you', 'Souhaite vous écrire'], pend: ['Waiting for a reply', 'En attente de réponse'], accd: ['Invitation accepted', 'Invitation acceptée'], accept: ['Accept', 'Accepter'], refuse: ['Decline', 'Refuser'], open: ['Open', 'Ouvrir'], noiv: ['No invitation for now.', 'Aucune invitation pour le moment.'],
    d1: ['Hello AngeLove! Is the live on Friday?', 'Coucou AngeLove\u00a0! Le live est bien vendredi\u00a0?'], d2: ['I will be there!', 'Je serai là\u00a0!'],
    pm: ['Private message', 'Message privé'], ivt: ['Private message to', 'Message privé à'], ivh: ['An invitation is sent first. You can write as soon as it is accepted.', 'Une invitation est d’abord envoyée. Vous pourrez écrire dès qu’elle sera acceptée.'], ivs: ['Send the invitation', 'Envoyer l’invitation'], ivd: ['Invitation sent', 'Invitation envoyée'],
    lgh: ['Log in to open your space.', 'Connectez-vous pour ouvrir votre espace.'], lgu: ['Email or username', 'E-mail ou pseudo'], lgp: ['Password', 'Mot de passe'], fgt: ['Forgot password?', 'Mot de passe oublié\u00a0?'], login: ['Log in', 'Se connecter'], noacc: ['No account yet?', 'Pas encore de compte\u00a0?'],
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
  }
  document.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { L = b.dataset.l; try { localStorage.setItem('hc_lang', L); } catch (e) {} draw(); }; });
  /* mobile : menu burger */
  var sd = document.getElementById('sd'), bg = document.getElementById('bg'), ov = document.getElementById('ov');
  function menu(o) { sd.classList.toggle('open', o); ov.hidden = !o; bg.setAttribute('aria-expanded', o); if (o) document.getElementById('xx').focus(); else if (sd.contains(document.activeElement)) bg.focus(); }
  bg.onclick = function () { menu(true); };
  ov.onclick = document.getElementById('xx').onclick = function () { menu(false); };
  sd.addEventListener('click', function (e) { if (e.target.closest('nav a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ov.hidden) menu(false); });
  addEventListener('pageshow', function () { menu(false); });
  small.addEventListener('change', function () { menu(false); });
  small.addEventListener('change', draw);
  draw();
  return { t: t, onLang: function (f) { cb.push(f); } };
})();
