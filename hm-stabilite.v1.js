/* HoneymoonCherry — STABILITÉ (18/12/2026, v85r)
   Chargé EN PREMIER. Empêche les réécritures inutiles (même classe, même texte, même attribut) :
   elles ne changent rien à l'écran mais réveillaient en boucle tous les surveillants de page
   (des milliers de fois par seconde) = page qui tremble et ordinateur lent.
   Rien d'autre n'est modifié : une vraie modification passe toujours. Interrupteur : window.HM_STABILITE = false avant ce fichier pour couper. */
(function () {
  'use strict';
  if (window.HM_STABILITE === false || window.__hmStab) return; window.__hmStab = true;
  var D = DOMTokenList.prototype, oAdd = D.add, oRem = D.remove;
  D.add = function () { for (var i = 0; i < arguments.length; i++) if (!this.contains(arguments[i])) return oAdd.apply(this, arguments); };
  D.remove = function () { for (var i = 0; i < arguments.length; i++) if (this.contains(arguments[i])) return oRem.apply(this, arguments); };
  var E = Element.prototype, oSet = E.setAttribute, SKIP = { src: 1, href: 1, srcset: 1, value: 1, action: 1, data: 1, poster: 1 };
  E.setAttribute = function (n, v) { var k = String(n).toLowerCase(); if (!SKIP[k] && this.getAttribute(n) === String(v)) return; return oSet.call(this, n, v); };
  var guard = function (P, prop, same) { var d = Object.getOwnPropertyDescriptor(P, prop); if (!d || !d.set || !d.get) return; Object.defineProperty(P, prop, { configurable: true, enumerable: d.enumerable, get: d.get, set: function (v) { if (same(this, v, d)) return; d.set.call(this, v); } }); };
  guard(Element.prototype, 'className', function (el, v, d) { return typeof el.className === 'string' && d.get.call(el) === String(v); });
  guard(HTMLElement.prototype, 'title', function (el, v, d) { return d.get.call(el) === String(v); });
  guard(Node.prototype, 'textContent', function (el, v, d) { var c = el.childNodes; return v != null && c.length === 1 && c[0].nodeType === 3 && c[0].data === String(v); });
})();
