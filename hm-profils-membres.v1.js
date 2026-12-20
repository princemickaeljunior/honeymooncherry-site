/* HoneymoonCherry — PARTIE 2 — PROFILS DES MEMBRES (Spot public, visionneuse, commentaires, partage)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    spotSansReport31: { bloque: true, nom: 'v85t : MOBILE + ORDI — bouton Report retiré du Spot public d’un membre (caché, pas supprimé)' },
    spot86: { bloque: true, nom: 'v86q : MOBILE + ORDI (validé par Michael le 20/12, maquette D1) : profil public d’un membre sans Reels, design premium réseau social ; v86s : sans Beginner, Fan club ni Share, visionneuse sans l’icône commentaires. Retour arrière : bloque:false' },

  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85t : Spot public sans le bouton Report */
  function spot31Init() {
    if (!on('spotSansReport31') || document.getElementById('hmx-o31')) return;
    var s = document.createElement('style'); s.id = 'hmx-o31';
    s.textContent = 'html body #hmx-pspot [data-ps="rep"]{display:none !important}html body #hmx-pspot [data-ps="share"]{grid-column:1 / -1 !important;flex:1 1 100% !important}';
    (document.head || document.documentElement).appendChild(s);
  }

  /* v86q : profil public d'un membre — Reels retiré + design premium (validé le 20/12/2026). RÈGLE D'OR : changer uniquement ce que Prince demande, exactement comme il le demande. */
  function spot86Init() {
    if (!on('spot86') || document.getElementById('hmx-sp86q')) return;
    var P = 'html body #hmx-pspot#hmx-pspot', SUB = '#c9b8f2';
    var s = document.createElement('style'); s.id = 'hmx-sp86q';
    s.textContent = [
      P + '{background:radial-gradient(120% 60% at 50% 0%,#5b33b5,#22104d 70%) !important;color:#fff !important;font-family:-apple-system,Inter,system-ui,sans-serif !important}',
      P + ' .sec.hmx-rl86{display:none !important}',
      P + ' .cd{background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.14) !important;border-radius:22px !important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}',
      P + ' .hd .av{box-shadow:0 0 0 3px #22104d,0 0 0 6px #f472b6,0 0 0 7px #a855f7 !important}',
      P + ' .bk{background:rgba(255,255,255,.1) !important;border:1px solid rgba(255,255,255,.18) !important}',
      P + ' .st{border-top:1px solid rgba(255,255,255,.1) !important}',
      P + ' .st span{color:' + SUB + ' !important;opacity:1 !important}',
      P + ' .bt button{border-radius:99px !important;height:44px !important;background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.18) !important;font-weight:700 !important}',
      P + ' .bt button.f{background:#fff !important;color:#2a1660 !important;border:0 !important}',
      P + ' .bt button.f.on{background:rgba(255,255,255,.14) !important;color:#fff !important;border:1px solid rgba(255,255,255,.3) !important}',
      P + ' .bt button.lk{flex:0 0 48px !important}',
      P + ' .bt2 button{border-radius:99px !important;height:40px !important;background:rgba(255,255,255,.06) !important;border:1px solid rgba(255,255,255,.14) !important;color:#fff !important}',
      P + ' h3{font:600 13px -apple-system,Inter,system-ui,sans-serif !important;letter-spacing:.06em !important;text-transform:uppercase !important;color:' + SUB + ' !important;margin:0 0 10px !important}',
      P + ' .bio{color:#fff !important}',
      P + ' .chips span{background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.18) !important;font-weight:600 !important}',
      P + ' .ph{gap:4px !important;border-radius:18px !important;overflow:hidden !important}',
      P + ' .ph div{border-radius:0 !important}',
      /* v86s : sans Beginner, Fan club ni Share ; visionneuse sans l’icône commentaires */
      P + ' .hd .lv{display:none !important}',
      P + ' .bt2{display:none !important}',
      'html body #hmx-mv#hmx-mv [data-mv="cm"]{display:none !important}',
      /* v86v : barre de commentaires retirée de la page d’une photo */
      'html body #hmx-mv#hmx-mv#hmx-mv .cl, html body #hmx-mv#hmx-mv#hmx-mv .ck, html body #hmx-mv#hmx-mv#hmx-mv form.hmx-e2f{display:none !important}',
      /* v86x : plus de messages privés entre membres (on reste centré sur les créatrices) — bouton Message retiré des Spots des membres */
      P + ' [data-ps="msg"]{display:none !important}',
      'html body .hmx-vxb[data-vx-k="m"] [data-vx="msg"]{display:none !important}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
    var tick = function () {
      var o = document.getElementById('hmx-pspot'); if (!o) return;
      o.querySelectorAll('.sec:not(.hmx-rl86)').forEach(function (x) { var h = x.querySelector(':scope > h3'); if (h && /^\s*reels\s*$/i.test(h.textContent)) x.classList.add('hmx-rl86'); });
    };
    var tk = 0; new MutationObserver(function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; try { tick(); } catch (e) {} }); }).observe(document.body || document.documentElement, { childList: true, subtree: true });
    tick();
  }
  function start() {
    try { spot31Init(); } catch (e) {}
    try { spot86Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmProfilsMembres = { interrupteurs: SW, estBloque: on, version: '86x' };
})();
