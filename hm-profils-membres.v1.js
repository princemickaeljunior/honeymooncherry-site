/* HoneymoonCherry — PARTIE 2 — PROFILS DES MEMBRES (Spot public, visionneuse, commentaires, partage)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    spotSansReport31: { bloque: true, nom: 'v85t : MOBILE + ORDI — bouton Report retiré du Spot public d’un membre (caché, pas supprimé)' },

  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85t : Spot public sans le bouton Report */
  function spot31Init() {
    if (!on('spotSansReport31') || document.getElementById('hmx-o31')) return;
    var s = document.createElement('style'); s.id = 'hmx-o31';
    s.textContent = 'html body #hmx-pspot [data-ps="rep"]{display:none !important}html body #hmx-pspot [data-ps="share"]{grid-column:1 / -1 !important;flex:1 1 100% !important}';
    (document.head || document.documentElement).appendChild(s);
  }
  function start() {
    try { spot31Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsMembres = { interrupteurs: SW, estBloque: on, version: '85t' };
})();
