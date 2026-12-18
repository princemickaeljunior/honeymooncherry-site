/* HoneymoonCherry — PARTIE 4 — PROFILS DES CRÉATRICES + ACCUEIL (page publique, lounge, chat privé, Explorer)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    ordiV21: { bloque: true, nom: 'v85l : ORDI — ménage Explorer : la page ne saute plus à l’ouverture (le haut descendait puis remontait pendant que les chaînes se construisaient) — mobile inchangé' },
    ordiV22: { bloque: true, nom: 'v85m : ORDI — page d’une créatrice : s’ouvre et se ferme d’un coup, sans fondu (plus de double image accueil + créatrice vue dans la vidéo du 18/12) — mobile inchangé' },
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85l : ménage ORDI — Explorer reste caché le temps de se construire (plus de saut du haut de page) */
  function ord21Init() {
    if (!on('ordiV21') || document.getElementById('hmx-o21')) return;
    var s = document.createElement('style'); s.id = 'hmx-o21';
    s.textContent = '@keyframes hmx21v{to{visibility:visible}}@media (min-width:1024px){html:not(.hmx-ach) #vitrine-shell main.hmx-ap-g{visibility:hidden !important;animation:hmx21v 0s linear .9s forwards !important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* v85m : ménage ORDI — page d'une créatrice sans fondu (plus de double image) */
  function ord22Init() {
    if (!on('ordiV22') || document.getElementById('hmx-o22')) return;
    var s = document.createElement('style'); s.id = 'hmx-o22';
    s.textContent = '@media (min-width:1024px){html body #vitrine-room,html body #vitrine-room.open{transition:none !important}}';
    (document.head || document.documentElement).appendChild(s);
  }
  function start() {
    try { ord21Init(); } catch (e) {}
    try { ord22Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsCreatrices = { interrupteurs: SW, estBloque: on, version: '85o' };
})();
