/* HoneymoonCherry — PARTIE 3 — MENU DES CRÉATRICES (dashboard créatrice, toutes ses pages, connexion)
   Fichier séparé (18/12/2026) : toutes les corrections de cette partie vont ICI et seulement ici.
   Chargé juste après chantier-premium.v1.js. Chaque correction a son interrupteur : bloque:false = coupée. */
(function () {
  'use strict';
  var SW = {
    ordiV23: { bloque: true, nom: 'v85m : ORDI — dashboard créatrice : l’ancienne page « Hello, … » ne réapparaît plus une fraction de seconde quand le tableau de bord se recharge (vu dans la vidéo du 18/12) — mobile inchangé' },
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }
  /* v85m : ménage ORDI — dashboard créatrice caché le temps d'être habillé (plus de flash de l'ancienne page « Hello ») */
  function ord23Init() {
    if (!on('ordiV23') || window.__hmx23) return; window.__hmx23 = true;
    var s = document.createElement('style'); s.id = 'hmx-o23';
    s.textContent = '@media (min-width:1024px){html.hmx-rp23 #my-profile-body{visibility:hidden !important}}';
    (document.head || document.documentElement).appendChild(s);
    var H = document.documentElement, tk = 0;
    var raw = function () {
      var b = document.getElementById('my-profile-body'); if (!b) return false;
      var h = b.querySelector(':scope > div > h1.display'); if (!h) return false;
      var x = h; while (x && x !== b) { if (getComputedStyle(x).display === 'none') return false; x = x.parentElement; }
      return true;
    };
    var o = window.renderMyProfile; if (typeof o !== 'function') return;
    var w = function () {
      var dk = window.innerWidth >= 1024;
      if (dk) H.classList.add('hmx-rp23');
      var r; try { r = o.apply(this, arguments); } finally {
        if (dk) {
          var t0 = Date.now(), n = 0, my = ++tk;
          var f = function () { if (my !== tk) return; n++; if ((n > 1 && !raw()) || Date.now() - t0 > 700) { H.classList.remove('hmx-rp23'); return; } requestAnimationFrame(f); };
          requestAnimationFrame(f);
        }
      }
      return r;
    };
    for (var k in o) { try { w[k] = o[k]; } catch (e) {} }
    try { window.renderMyProfile = w; } catch (e) {}
  }
  function start() {
    try { ord23Init(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.hmCreatrices = { interrupteurs: SW, estBloque: on, version: '85o' };
})();
