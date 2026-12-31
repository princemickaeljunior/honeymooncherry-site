/* HoneymoonCherry — accueil : onglets Créateurs, Membres, Reels. Les vrais profils arrivent à l'étape 3.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function(){var T=document.querySelectorAll('#tabs button'),P=document.querySelectorAll('[data-p]');
function go(k){if(!document.querySelector('[data-tab="'+k+'"]'))k='createurs';T.forEach(function(x){var o=x.dataset.tab===k;x.className=o?'on':'';x.setAttribute('aria-pressed',o)});P.forEach(function(p){p.hidden=p.dataset.p!==k})}
T.forEach(function(b){b.onclick=function(){go(b.dataset.tab);history.replaceState(null,'','#'+b.dataset.tab)}});
go(location.hash.slice(1))})();

/* ménage du serveur (départs arrivés à leur date), une fois par visite */
try { if (!sessionStorage.getItem('hc_m')) { sessionStorage.setItem('hc_m', '1'); fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"a":"menage"}' }).catch(function () {}); } } catch (e) {}
