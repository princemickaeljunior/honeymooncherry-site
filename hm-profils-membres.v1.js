/* HoneymoonCherry — PARTIE 2 — PROFILS DES MEMBRES (Spot public, visionneuse, commentaires, partage)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {

  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  function start() {
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsMembres = { interrupteurs: SW, estBloque: on, version: '85o' };
})();
