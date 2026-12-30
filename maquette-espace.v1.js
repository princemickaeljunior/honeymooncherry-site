/* HoneymoonCherry — connexion, espace modèle, espace membre, invitation privée. Maquette : rien n'est envoyé ni enregistré. */
(function () {
  var t = HC.t, D = document, $ = function (i) { return D.getElementById(i); }, all = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  function lang(f) { HC.onLang(f); f(); }
  if (!HC.dlg) { HC.dlg = 1; D.addEventListener('click', function (e) { var b = e.target.closest('[data-close]'); if (b) b.closest('dialog').close(); else if (e.target.nodeName === 'DIALOG') e.target.close(); }); }

  /* connexion */
  if ($('lgn')) {
    var mode = function () {
      var mo = location.hash !== '#membre';
      $('lgt').textContent = t(mo ? ['Model space', 'Espace modèle'] : ['Member space', 'Espace membre']);
      $('lgs').textContent = t(mo ? ['Become a model', 'Devenir modèle'] : ['Become a member', 'Devenir membre']);
      $('lgs').href = 'maquette-inscription.html#' + (mo ? 'creator' : 'member');
      all('[data-m]').forEach(function (x) { x.hidden = (x.dataset.m === 'modele') !== mo; });
    };
    lang(mode);
    $('lgn').onsubmit = function (e) { e.preventDefault(); HC.go(location.hash === '#membre' ? 'maquette-espace-membre.html' : 'maquette-espace-modele.html'); };
  }

  /* page publique : invitation privée */
  if ($('inv')) {
    $('pm').onclick = function () { $('inv').showModal(); };
    $('ivs').onclick = function () { var s = $('pm').querySelector('span'); s.dataset.t = 'ivd'; s.textContent = t(['Invitation sent', 'Invitation envoyée']); $('pm').disabled = true; $('inv').close(); };
  }
  /* live 18+ : rien n'est affiché avant la vérification de l'âge */
  if ($('agb')) {
    $('agb').onclick = function () { $('age').showModal(); };
    $('ageg').onclick = function () { $('lk').hidden = true; $('lko').hidden = false; $('age').close(); };
  }
  if (!D.body.dataset.espace) return;

  /* espaces : onglets */
  var T = all('#tabs button'), G = $('grid');
  function go(k) {
    T.forEach(function (x) { var o = x.dataset.tab === k; x.className = o ? 'on' : ''; x.setAttribute('aria-pressed', o); });
    all('[data-pn]').forEach(function (p) { p.hidden = p.dataset.pn !== k; });
    G.hidden = !!D.querySelector('[data-pn="' + k + '"]');
    all('.pc', G).forEach(function (p) { p.hidden = !(k === 'p' || p.dataset.k === k); });
  }
  T.forEach(function (b) { b.onclick = function () { go(b.dataset.tab); }; });

  /* bouton + : le fichier choisi s'affiche dans la grille, sur ce téléphone seulement */
  all('#plus,[data-plus]').forEach(function (b) { b.onclick = function () { $('add').showModal(); }; });
  /* décrire, modifier, supprimer un contenu */
  var cur = null, neu = false, BAR = D.querySelector('.pc .ac').cloneNode(true);
  function desc(c, s) { var p = c.querySelector('.ds1'); p.className = s ? 'ds1' : 'ds1 no'; if (s) { delete p.dataset.t; p.textContent = s; } else { p.dataset.t = 'nods'; p.textContent = t(['No description', 'Pas de description']); } }
  function view(c, z) { var m = c.querySelector('.ph').cloneNode(true); m.disabled = true; z.replaceChildren(m); }
  function edit(c, n) {
    cur = c; neu = n; var p = c.querySelector('.ds1'); view(c, $('edp')); $('edx').value = p.classList.contains('no') ? '' : p.textContent;
    $('edh').textContent = t(n ? ['Describe your content', 'Décrivez votre contenu'] : ['Edit the description', 'Modifier la description']); $('edg').textContent = t(n ? ['Publish', 'Publier'] : ['Save', 'Enregistrer']);
    $('edx').placeholder = t(['Say a few words about this content...', 'Dites quelques mots sur ce contenu...']); $('edt').showModal();
  }
  G.addEventListener('click', function (e) {
    var c = e.target.closest('.pc'); if (!c) return;
    if (e.target.closest('[data-ed]')) edit(c, false);
    if (e.target.closest('[data-rm]')) { cur = c; view(c, $('rmp')); $('rmd').showModal(); }
  });
  $('edf').onsubmit = function (e) {
    e.preventDefault(); desc(cur, $('edx').value.trim()); $('edt').close();
    if (neu) { $('plus').after(cur); go(cur.dataset.k); cur.scrollIntoView({ block: 'nearest' }); }
  };
  $('rmg').onclick = function () { cur.remove(); $('rmd').close(); };
  all('[data-add]').forEach(function (n) {
    n.onchange = function () {
      var f = n.files[0]; if (!f) return;
      var c = D.createElement('div'), b = D.createElement('div'), m = D.createElement(/^video/.test(f.type) ? 'video' : 'img');
      c.className = 'pc'; c.dataset.k = n.dataset.add; b.className = 'ph'; m.src = URL.createObjectURL(f); if (m.nodeName === 'VIDEO') { m.controls = true; m.playsInline = true; } else m.alt = '';
      b.appendChild(m); c.append(b, BAR.cloneNode(true)); desc(c, ''); n.value = ''; $('add').close(); edit(c, true);
    };
  });

  /* écrire un message */
  lang(function () { all('[data-ph]').forEach(function (i) { i.placeholder = t(['Write a message...', 'Écrire un message...']); }); });
  all('[data-w]').forEach(function (w) {
    w.onsubmit = function (e) {
      e.preventDefault(); var i = w.querySelector('input'), s = i.value.trim(), g = w.previousElementSibling; if (!s) return;
      var m = D.createElement('article'), p = D.createElement('p'); m.className = 'ms mi'; p.className = 'bb tt'; p.textContent = s; m.appendChild(p); g.appendChild(m); i.value = ''; g.scrollTop = g.scrollHeight;
    };
  });

  /* messages privés : accepter, refuser, ouvrir */
  function count() { var n = $('iv').children.length, b = D.querySelector('[data-tab=m] .bdg'); $('noiv').hidden = n > 0; b.textContent = n; b.hidden = !n; }
  $('ml').onclick = function (e) {
    var r = e.target.closest('.rw'), b = e.target.closest('button'); if (!r || !b) return;
    if ('no' in b.dataset) { r.remove(); count(); }
    if ('ok' in b.dataset) {
      var s = r.querySelector('small'); s.dataset.t = 'accd'; s.textContent = t(['Invitation accepted', 'Invitation acceptée']);
      r.querySelector('.ar').remove(); var o = D.createElement('button'); o.type = 'button'; o.className = 'fo cl'; o.dataset.open = ''; o.dataset.t = 'open'; o.textContent = t(['Open', 'Ouvrir']); r.appendChild(o); $('cv2').prepend(r); count();
    }
    if ('open' in b.dataset) { if ($('thn').textContent !== r.dataset.n) $('th').querySelector('.lo1').textContent = ''; $('thn').textContent = r.dataset.n; $('ml').hidden = true; $('th').hidden = false; }
  };
  $('thb').onclick = function () { $('th').hidden = true; $('ml').hidden = false; };

  if (!$('lf')) return;
  /* horaires des lives */
  $('ll').onclick = function (e) { var b = e.target.closest('[data-del]'); if (b) b.closest('.li').remove(); };
  var DEL = $('ll').querySelector('[data-del]').cloneNode(true);
  /* type de live : un live adulte demande une identité confirmée */
  var idok = false;
  function type() {
    var ad = $('lt').value === 'adult'; $('lpw').hidden = ad; $('lxw').hidden = !ad; $('lx').required = ad; $('idb').hidden = !ad; $('idg').hidden = idok; $('idb').classList.toggle('ok', idok);
    $('idb').querySelector('b').textContent = t(idok ? ['Identity confirmed', 'Identité confirmée'] : ['Identity to confirm', 'Identité à confirmer']);
    $('idb').querySelector('small').textContent = t(idok ? ['You can announce adult lives.', 'Vous pouvez annoncer des lives adultes.'] : ['Required before you announce an adult live.', 'Obligatoire avant d’annoncer un live adulte.']);
    $('idg').textContent = t(['Confirm', 'Confirmer']); $('lgo').disabled = ad && !idok;
  }
  $('lt').onchange = type; lang(type);
  $('idg').onclick = function () { $('idd').showModal(); };
  $('iddg').onclick = function () { idok = true; $('idd').close(); type(); };
  $('lf').onsubmit = function (e) {
    e.preventDefault(); var ad = $('lt').value === 'adult'; if (ad && !idok) return;
    var l = D.createElement('div'), d = $('ld'), p, g; l.className = 'li';
    [['span', 'dy', d.options[d.selectedIndex].textContent], ['b', '', $('lh').value], ['span', 'pf', ad ? '' : $('lp').value]].forEach(function (x) { var n = D.createElement(x[0]); n.className = x[1]; n.textContent = x[2]; l.appendChild(n); });
    p = l.lastChild; if (ad) { g = D.createElement('span'); g.dataset.t = 'mplat'; g.textContent = t(['Model platform', 'Plateforme modèle']); p.appendChild(g); }
    g = D.createElement('em'); g.className = 'tg' + (ad ? ' ad' : ''); g.dataset.t = ad ? 'adult' : 'safe'; g.textContent = t(ad ? ['Adult content 18+', 'Contenu adulte 18+'] : ['Non-adult content', 'Contenu non adulte']); p.appendChild(g);
    l.firstChild.dataset.t = d.value; l.appendChild(DEL.cloneNode(true)); $('ll').appendChild(l);
  };
  /* chat live : la modèle se connecte ou se déconnecte */
  var on = false;
  function chat() {
    $('cst').textContent = t(on ? ['You are online', 'Vous êtes en ligne'] : ['You are offline', 'Vous êtes hors ligne']);
    $('csh').textContent = t(on ? ['Your members can talk to you.', 'Vos membres peuvent vous parler.'] : ['Connect to talk to your members.', 'Connectez-vous pour parler à vos membres.']);
    $('csb').textContent = t(on ? ['Leave the chat', 'Quitter le chat'] : ['Connect', 'Se connecter']); $('csb').classList.toggle('cl', on); $('cbox').hidden = !on; D.querySelector('.cs').classList.toggle('ok', on);
  }
  $('csb').onclick = function () { on = !on; chat(); }; lang(chat);
})();
