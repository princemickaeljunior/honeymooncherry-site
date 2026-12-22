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
    document.getElementById('q').placeholder = small.matches ? t(['Search', 'Chercher']) : t(['Search for a creator, a member...', 'Rechercher un créateur, un membre...']);
    cb.forEach(function (f) { f(); });
  }
  document.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { L = b.dataset.l; try { localStorage.setItem('hc_lang', L); } catch (e) {} draw(); }; });
  small.addEventListener('change', draw);
  draw();
  return { t: t, onLang: function (f) { cb.push(f); } };
})();
