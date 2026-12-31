/* HoneymoonCherry — contenus : grille, page d'une photo ou d'une vidéo, commentaires, 3 points, signalement, ajout.
   Utilisé par l'espace personnel et par les profils.
   RÈGLE D'OR : changer uniquement ce que Michael demande, exactement comme il le demande, sans toucher au reste.
   RÈGLE OBLIGATOIRE : forcer la mise à jour à chaque livraison (?v= de tous les fichiers modifiés). */
(function () {
  if (HC.contenu) return;
  var t = HC.t, D = document, css = D.createElement('style'); css.textContent = "/* contenus : 3 points, signalement, page d'une photo, commentaires, ajout */\n.cv:not(:has(.bn)){background:radial-gradient(120% 160% at 85% 0,#4b1fb0 0,#1c1240 45%,transparent 75%)}.cv{min-height:0}.cv+#mid>.tb{margin-top:18px}@media(max-width:700px){.cv:not(:has(.bn)){background-size:100% 130px;background-repeat:no-repeat}.cv+#mid>.tb{margin-top:14px}}\n.bio9{white-space:pre-line;overflow-wrap:anywhere}.ro9{color:#c9a6ff}.tx h1 span{overflow-wrap:anywhere;min-width:0}.tx .ck{flex:none}\n.nb{align-self:start}\n.d3b{flex:none;width:36px;height:32px;margin:-6px -8px -6px 2px;border-radius:10px;display:inline-grid;place-items:center;color:#cbc3e0}.d3b.on{background:#2a1d5c;color:#fff}\n.mu3{position:fixed;z-index:60;width:248px;padding:6px;border:1px solid #ffffff1c;border-radius:16px;background:#1a1533f2;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 14px 40px #000b;animation:m9 .16s ease-out}@keyframes m9{from{opacity:0;transform:scale(.96)}}\n.mu3 button{display:flex;align-items:center;gap:11px;width:100%;min-height:46px;padding:0 12px;border-radius:11px;font-size:15.5px;font-weight:550;color:#fff;text-align:left}.mu3 button+button{border-top:1px solid #ffffff12}.mu3 .r{color:#ffb3c4}.mu3 button:active,.mu3 button:focus-visible{background:#ffffff14;outline:0}\n.qm{margin:0 0 12px;padding:10px 13px;border-left:3px solid #8a4bf5;border-radius:8px;background:#1a1338;font-size:14.5px;line-height:20px;color:#e4dcf7;overflow-wrap:anywhere}\n.sh{max-height:calc(100dvh - 24px);overflow:auto;border-color:#ffffff1c;border-radius:22px}.sh textarea{border:0!important;border-radius:15px!important;background:#1c1835!important}.f textarea:focus{outline:0;box-shadow:0 0 0 2px #9a5cff}\n.op9 label{position:relative;display:flex;align-items:center;gap:11px;margin-bottom:8px;padding:12px 14px;border-radius:14px;background:#1c1835;font-size:15px;line-height:19px;cursor:pointer}.op9 i{flex:0 0 20px;height:20px;border-radius:50%;border:1.5px solid #6a4bb5}.op9 input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.op9 label:has(:checked){background:#2c1c63}.op9 label:has(:checked) i{border:6px solid #8a4bf5;background:#fff}.op9 label:focus-within{outline:2px solid #b18cff}.f[hidden]{display:none}\n.dl9{flex:1;display:flex;align-items:flex-start;gap:6px}.dl9 .d3b{margin:-6px -6px -4px auto}.nc9{display:flex;align-items:center;gap:6px;font-size:13.5px;color:#b9b0d2}.ca9{padding:6px 9px;border-radius:9px;background:#3a2a0a;color:#ffd98a;font-size:13px;line-height:17px}\n.ds button span{min-width:0}.gp{min-height:0!important}\n.ce1 .av{flex:none;width:40px;height:40px;color:#fff;text-decoration:none}.av>i{display:grid;place-items:center;width:100%;height:100%;background:linear-gradient(135deg,#3a16a0,#7a2ae8);font-style:normal;font-weight:650;color:#fff}.n9{flex:1;min-width:0}.n9 b{display:block;font-size:16px;font-weight:650;overflow:hidden;text-overflow:ellipsis}.n9 small{font-size:13px;color:#b9b0d2;font-weight:400}.ce1 .d3b{margin:0}\n.cm9{max-width:1180px;margin:0 auto;padding:14px 12px 24px}.pic{display:grid;place-items:center;border-radius:18px;overflow:hidden;background:#0f0c20}.pic :is(img,video){display:block;width:auto;height:auto;max-width:100%;max-height:min(68dvh,720px)}.pic video{width:100%}\n.de9{margin:12px 2px 0;font-size:15.5px;line-height:22px;font-weight:450;white-space:pre-line;overflow-wrap:anywhere}.cc9 h2{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:18px;font-weight:650;margin:18px 0 14px}.no9{margin-bottom:16px;color:#b9b0d2;font-size:15px;font-weight:400}\n.cc9 .ms .av{flex:none;width:36px;height:36px;color:#fff;text-decoration:none;font-size:15px}.cc9 .wh time{margin-left:auto}.cc9 .bb{min-width:170px}.cc9 .wr{margin:0;padding:12px 0 0;border:0}.cc9 .wr input{border:0;background:#1c1835}.wr button:disabled{opacity:.5}\n.sw9{display:flex;align-items:center;gap:9px;padding:4px 0;font-size:14px;font-weight:500;color:#cbc3e0}.sw9 i{position:relative;width:46px;height:28px;border-radius:99px;background:#3a3354;transition:background .2s}.sw9 i:after{content:\"\";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .2s}.sw9[aria-checked=true] i{background:#7a26f0}.sw9[aria-checked=true] i:after{transform:translateX(18px)}\n@media(min-width:900px){.cm9{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(320px,1fr);gap:26px;padding:20px 24px}.cc9 h2{margin-top:2px}.cm9>div:first-child{align-self:start}}\n.ru{margin:14px 0 0;padding:11px 14px;border-radius:14px;background:#1c1835;font-size:14.5px;line-height:21px}.ru p{display:flex;gap:9px;margin:0 0 5px!important;font-size:14.5px!important;line-height:21px!important}.ru p:last-child{margin:0!important}.ru svg{flex:none;margin-top:2px}.ru .a svg{color:#8ff0bf}.ru .x9 svg{color:#ff9db4}.li9{margin:14px 2px 0!important;font-size:14px!important;line-height:20px!important}\n.pk label{border:0;background:#1c1835}.bar9{height:6px;margin-top:14px;border-radius:9px;background:#ffffff1f;overflow:hidden}.bar9 i{display:block;width:0;height:100%;border-radius:9px;background:linear-gradient(90deg,#5319dc,#a02cf0);transition:width .25s}\n.pf9{position:relative;margin:16px 0 42px}.cv9{display:block;position:relative;height:120px;border-radius:16px;overflow:hidden;background:linear-gradient(120deg,#4b1fb0,#1c1240);cursor:pointer}.cv9 span img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pf9 input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.pf9 b{display:flex;align-items:center;justify-content:center;gap:6px;background:#0a0814cc;font-size:13.5px;font-weight:600}.cv9 b{position:absolute;right:10px;top:10px;height:34px;padding:0 13px;border-radius:99px}\n.av9{position:absolute;left:14px;bottom:-32px;width:84px;height:84px;cursor:pointer}.av9 .av{width:84px;height:84px;border:3px solid #120d26;font-size:32px}.av9 b{position:absolute;right:-4px;bottom:-2px;width:32px;height:32px;border-radius:50%;background:#6d28f5;border:2px solid #120d26}\n.bq9{margin-top:18px}.bq9 h3{font-size:14.5px;font-weight:600}.sh .bq9 p{display:flex;align-items:center;justify-content:space-between;margin:8px 0 0;padding:6px 6px 6px 14px;border-radius:13px;background:#1c1835;color:#fff}.bq9 button{height:36px;padding:0 14px;border-radius:99px;background:#ffffff1a;font-size:14px;font-weight:600}\n#to9{position:fixed;z-index:99;left:50%;bottom:22px;width:max-content;max-width:calc(100vw - 24px);padding:13px 19px;border-radius:15px;background:#231a45f5;font-size:15px;line-height:20px;font-weight:550;opacity:0;transform:translate(-50%,16px);pointer-events:none;transition:opacity .25s,transform .25s}#to9.on{opacity:1;transform:translate(-50%,0)}\n@media(max-width:700px){.dl9 .d3b{width:32px}.cc9 .bb{min-width:0;flex:1}.cc9 .wh small{display:inline}.tb.l.ds:has([data-tab=s]:last-child) button{font-size:12px}}\n\n.st.h .rd{display:block}.st.h .rd>i{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#3a16a0,#7a2ae8);font-style:normal;font-size:32px;font-weight:650;color:#fff}.st.h .em{padding:4px 0;font-size:14.5px;line-height:20px}.st.h:has(.em){padding:14px 20px 0}.st.h+#mid>.tb{margin-top:0}.st.h:has(.em)+#mid>.tb{margin-top:14px}\n.vi9{padding:3px 0;color:#c9a6ff;font-size:15px;text-decoration:underline;text-underline-offset:3px}\n.rw .av{flex:none;color:#fff;text-decoration:none}.rw .n span,.rw .n small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rw .n{min-width:0}.pn .em{font-size:15px;line-height:21px}.n5 .bdg{color:#fff}\nmain:has(.fil9){overflow:hidden}main:has(.fil9)>#esp{height:100%}.fil9{display:flex;flex-direction:column;height:100%}.fil9 .lo1{flex:1;min-height:0;overflow-y:auto}.fil9 .ms{max-width:none}.fil9 .bb{max-width:min(620px,84%)}.fil9 .er{padding:0 22px}.fil9 .wr{border-top-color:#ffffff14}.fil9 .wr input{border:0;background:#1c1835}\n@media(max-width:700px){.rw{flex-wrap:wrap}.st.h .rd>i{font-size:24px}.rw .bdg{margin-right:-2px}}\n"; D.head.appendChild(css);
  var S = function (d, w, x) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (x || '') + '>' + d + '</svg>'; };
  var P = { p: '<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M4 17l5-5 4 4 3-3 4 4"/>', v: '<rect x="2" y="5" width="14" height="14" rx="3"/><path d="M16 11l6-4v10l-6-4z"/>', r: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 8.500h18M8 3l3 5.500M14 3l3 5.500M10 12l5 3-5 3z"/>', s: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', g: '<path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18"/>', tv: '<path d="M5 3l15 9-15 9z"/>', plus: '<path d="M12 3v18M3 12h18"/>',
    ed: '<path d="M4 20h4L19.500 8.500a2.800 2.800 0 0 0-4-4L4 16z"/><path d="M13.500 6.500l4 4"/>', rm: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', fl: '<path d="M5 21V4M5 4h12l-2.500 4L17 12H5"/>', ma: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M4 7l8 6 8-6"/>', fo: '<circle cx="9" cy="8" r="4"/><path d="M2 20c.6-3.800 3.200-6 7-6s6.400 2.200 7 6M19 8v6M16 11h6"/>', bl: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>', bk: '<path d="M15 5l-7 7 7 7"/>', se: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>', co: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>' };
  var DOTS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2.200"/><circle cx="12" cy="12" r="2.200"/><circle cx="12" cy="19" r="2.200"/></svg>';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var K = { p: ['Photo', 'Photo'], v: ['Video', 'Vidéo'], r: ['Reel', 'Reel'], s: ['Story', 'Story'] }, CANCEL = ['Cancel', 'Annuler'], DEL = ['Delete', 'Supprimer'];
  var min = function (s) { return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); };
  var when = function (s) { var d = new Date(s * 1000), l = HC.lang() === 'fr' ? 'fr-FR' : 'en-GB'; return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString(l, { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString(l, { day: 'numeric', month: 'short' }); };
  var av = function (q) { return q.photo ? '<img alt="" src="' + esc(q.photo) + '">' : '<i>' + esc((q.nom || '?').charAt(0).toUpperCase()) + '</i>'; };
  var role = function (q) { return q.type === 'creator' ? t(['Creator', 'Créateur']) : t(['Member', 'Membre']); };
  var link = function (n) { return 'profil.html?u=' + encodeURIComponent(n); };
  var E = {
    attente: ['Your account can’t publish yet.', 'Votre compte ne peut pas encore publier.'], mail: ['Confirm your email first.', 'Confirmez d’abord votre e-mail.'], trop: ['Too many tries. Wait a little.', 'Trop d’essais. Attendez un peu.'], parti: ['This is no longer available.', 'Ce n’est plus disponible.'],
    ferme_mp: ['You can no longer write to this person.', 'Vous ne pouvez plus écrire à cette personne.'], ferme: ['Comments are closed here.', 'Les commentaires sont fermés ici.'], vide: ['Write something first.', 'Écrivez d’abord quelque chose.'], lien: ['This link is not valid.', 'Ce lien n’est pas valide.'], image: ['This photo can’t be read. Choose another one.', 'Cette photo est illisible. Choisissez-en une autre.'],
    film: ['This video can’t be used. Choose an MP4 or MOV video.', 'Cette vidéo ne peut pas être utilisée. Choisissez une vidéo MP4 ou MOV.'], long: ['60 seconds maximum for a video.', '60 secondes maximum pour une vidéo.'], gros: ['This file is too large: 10 MB for a photo, 100 MB for a video.', 'Ce fichier est trop lourd\u00a0: 10 Mo pour une photo, 100 Mo pour une vidéo.'], coupe: ['The upload was cut. Try again.', 'L’envoi a été coupé. Réessayez.'], plein: ['You have reached the maximum number of posts.', 'Vous avez atteint le nombre maximum de contenus.'], motif: ['Choose a reason.', 'Choisissez un motif.']
  };
  var err = function (e) { return t(E[e && e.err] || HC.compte.err(e)); };
  /* lecture : avec le compte si la personne est connectée, sinon comme visiteur */
  function read(a, d) {
    if (HC.me()) return HC.compte.api(a, d);
    return fetch('serveur.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ a: a }, d)) }).then(function (r) { return r.json(); }, function () { throw { code: 'unavailable' }; }).then(function (j) { if (!j.ok) throw { err: j.err }; return j; });
  }
  function toast(p) { var z = D.getElementById('to9'); if (!z) { z = D.createElement('div'); z.id = 'to9'; z.setAttribute('role', 'status'); D.body.appendChild(z); } z.textContent = typeof p === 'string' ? p : t(p); z.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(function () { z.className = ''; }, 4500); }
  function dlg(h) {
    var g = D.createElement('dialog'); g.className = 'sh'; g.innerHTML = h; D.body.appendChild(g); g.showModal(); g.scrollTop = 0;
    g.addEventListener('close', function () { g.remove(); }); g.addEventListener('cancel', function (e) { if (g.busy) e.preventDefault(); });
    g.addEventListener('click', function (e) { if (!g.busy && (e.target === g || e.target.closest('.qt'))) g.close(); }); return g;
  }
  var QT = function (p) { return '<button type="button" class="qt">' + t(p || CANCEL) + '</button>'; };

  /* menu des 3 points */
  var open = null;
  function shut(f) { if (!open) return; var o = open; open = null; o.m.remove(); o.b.classList.remove('on'); o.b.setAttribute('aria-expanded', 'false'); if (f) o.b.focus(); }
  function menu(b, l) {
    if (open && open.b === b) { shut(); return; } shut();
    var m = D.createElement('div'); m.className = 'mu3'; m.setAttribute('role', 'menu');
    l.forEach(function (x) { var i = D.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); if (x[3]) i.className = 'r'; i.innerHTML = S(P[x[0]], 20); i.appendChild(D.createTextNode(t(x[1]))); i.onclick = function () { shut(); x[2](); }; m.appendChild(i); });
    D.body.appendChild(m); var r = b.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight;
    m.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px'; m.style.top = (r.bottom + h + 14 > innerHeight && r.top > h + 14 ? r.top - h - 6 : Math.min(r.bottom + 6, innerHeight - h - 8)) + 'px';
    b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); open = { b: b, m: m, x: r.left, y: r.top }; m.querySelector('button').focus({ preventScroll: true });
  }
  D.addEventListener('pointerdown', function (e) { if (open && !open.m.contains(e.target) && !open.b.contains(e.target)) shut(); });
  var moved = function () { if (open) { var r = open.b.getBoundingClientRect(); if (Math.abs(r.top - open.y) > 12 || Math.abs(r.left - open.x) > 12) shut(); } };
  D.addEventListener('scroll', moved, true); addEventListener('resize', moved); addEventListener('popstate', function () { shut(); });
  D.addEventListener('keydown', function (e) { if (!open) return; if (e.key === 'Escape') shut(1); var a = [].slice.call(open ? open.m.children : []), i = a.indexOf(D.activeElement); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[(i + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); } });
  var dots = function (x) { return '<button type="button" class="d3b" ' + x + ' aria-haspopup="menu" aria-expanded="false" aria-label="' + t(['Options', 'Options']) + '">' + DOTS + '</button>'; };

  function needs(rep, w) {
    if (HC.me()) return false;
    var g = dlg('<h2>' + t(['Log in to continue', 'Connectez-vous pour continuer']) + '</h2><p>' + (rep ? t(['You need an account to send a report. Without an account, write to contact@honeymooncherry.com.', 'Il faut un compte pour envoyer un signalement. Sans compte, écrivez à contact@honeymooncherry.com.']) : t(w || ['You need an account to write a comment.', 'Il faut un compte pour écrire un commentaire.'])) + '</p><button type="button" class="go">' + t(['Log in', 'Se connecter']) + '</button>' + QT());
    g.querySelector('.go').onclick = function () { g.close(); HC.go('connexion.html#membre'); }; return true;
  }
  /* signaler */
  var MC = [['nudite', 'Nudity', 'Nudité'], ['acte', 'Sexual act', 'Acte sexuel'], ['mineur', 'Person under 18', 'Personne de moins de 18 ans'], ['accord', 'Shared without the person’s consent', 'Partagé sans l’accord de la personne'], ['violence', 'Violence', 'Violence'], ['pub', 'Spam or advertising', 'Spam ou publicité'], ['autre', 'Other', 'Autre']];
  var MM = [['insulte', 'Insults or harassment', 'Insultes ou harcèlement'], ['menace', 'Threats or blackmail', 'Menaces ou chantage'], ['sexuel', 'Unwanted sexual message', 'Message sexuel non voulu'], ['pub', 'Spam, scam or advertising', 'Spam, arnaque ou publicité'], ['mineur', 'Person under 18', 'Personne de moins de 18 ans'], ['autre', 'Other', 'Autre']];
  function report(ou, ref, nom, what, txt, done) {
    if (needs(1)) return;
    var L = ou === 'commentaire' || ou === 'prive' ? MM : MC, g = dlg('<h2>' + t(what) + '</h2><p>' + t(['Only the HoneymoonCherry team sees your report. {n} will not know it was you.', 'Seule l’équipe HoneymoonCherry voit votre signalement. {n} ne saura pas que c’est vous.']).replace('{n}', esc(nom)) + '</p>' + (txt ? '<div class="qm"><b>' + esc(nom) + '</b><br>' + esc(txt) + '</div>' : '') +
      '<form novalidate><div class="op9">' + L.map(function (m) { return '<label><input type="radio" name="m9" value="' + m[0] + '"><i></i>' + t([m[1], m[2]]) + '</label>'; }).join('') + '</div><label class="f" hidden><span>' + t(['Tell us more', 'Dites-nous en plus']) + '</span><textarea rows="2" maxlength="500"></textarea></label><div class="er" role="alert"></div><button type="submit" class="go">' + t(['Send the report', 'Envoyer le signalement']) + '</button></form>' + QT());
    var z = g.querySelector('.er'), a = g.querySelector('textarea'), v = function () { var r = g.querySelector('input:checked'); return r ? r.value : ''; };
    g.addEventListener('change', function (e) { if (e.target.name !== 'm9') return; z.textContent = ''; a.closest('label').hidden = v() !== 'autre'; });
    g.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); if (g.busy) return; if (!v()) { z.textContent = err({ err: 'motif' }); return; } if (v() === 'autre' && !a.value.trim()) { z.textContent = err({ err: 'vide' }); return; }
      var b = g.querySelector('.go'); g.busy = true; b.disabled = true;
      HC.compte.api('signale', { ou: ou, ref: String(ref), motif: v(), mot: v() === 'autre' ? a.value.trim() : '' }).then(function (r) { g.busy = false; g.close(); toast(r.cache ? ['Thank you. This is hidden while our team checks it.', 'Merci. C’est caché le temps que notre équipe vérifie.'] : ['Thank you. Our team will check it.', 'Merci. Notre équipe va vérifier.']); if (r.cache && done) done(); }, function (x) { g.busy = false; b.disabled = false; z.textContent = err(x); });
    };
  }
  function block(q, done) {
    if (needs()) return;
    var g = dlg('<h2>' + t(['Block {n}?', 'Bloquer {n}\u00a0?']).replace('{n}', esc(q.nom)) + '</h2><p>' + t(['This person can no longer write to you or comment on your posts, and you no longer see their comments. You can undo this in « Edit my profile ».', 'Cette personne ne peut plus vous écrire ni commenter vos contenus, et vous ne voyez plus ses commentaires. Vous pouvez annuler dans «\u00a0Modifier mon profil\u00a0».']) + '</p><div class="er" role="alert"></div><button type="button" class="go rg">' + t(['Block', 'Bloquer']) + '</button>' + QT());
    g.querySelector('.go').onclick = function () { var b = this; b.disabled = true; HC.compte.api('bloque', { uid: q.uid }).then(function () { g.close(); toast(['This person is blocked.', 'Cette personne est bloquée.']); if (done) done(); }, function (x) { b.disabled = false; g.querySelector('.er').textContent = err(x); }); };
  }
  function remove(h, p, a, d, done) {
    var g = dlg('<h2 style="text-align:center">' + t(h) + '</h2>' + (p || '') + '<p style="text-align:center">' + t(['It will be removed for good.', 'Il sera supprimé définitivement.']) + '</p><div class="er" role="alert"></div><button type="button" class="go rg">' + t(DEL) + '</button>' + QT());
    g.querySelector('.go').onclick = function () { var b = this; b.disabled = true; HC.compte.api(a, d).then(function () { g.close(); done(); }, function (x) { b.disabled = false; g.querySelector('.er').textContent = err(x); }); };
  }

  /* une case de la grille */
  var thumb = function (c) { return '<img alt="" loading="lazy" src="' + esc(c.vig) + '"><span class="kd">' + S(P[c.k], 20) + '</span>' + (c.film ? '<span class="pl">' + S(P.tv, 38, ' style="fill:#fff"') + '</span><span class="tm">' + min(c.sec) + '</span>' : ''); };
  function tile(c, mine) {
    return '<div class="pc" data-id="' + c.id + '"><button type="button" class="ph" data-see aria-label="' + t(K[c.k]) + (c.film ? ' ' + min(c.sec) : '') + '">' + thumb(c) + '</button><div class="ac">' + (c.cache ? '<p class="ca9">' + t(['Hidden: our team is checking it', 'Caché\u00a0: notre équipe vérifie']) + '</p>' : '') +
      '<div class="dl9"><p class="ds1' + (c.txt ? '' : ' no') + '">' + (c.txt ? esc(c.txt) : mine ? t(['No description', 'Pas de description']) : '') + '</p>' + (mine ? '' : dots('data-dots')) + '</div>' + (c.com && c.nb ? '<p class="nc9">' + S(P.co, 16) + c.nb + '</p>' : '') +
      (mine ? '<div class="ab"><button type="button" class="ed" data-ed>' + S(P.ed, 16) + '<span>' + t(['Edit', 'Modifier']) + '</span></button><button type="button" class="ed rm" data-rm aria-label="' + t(DEL) + '">' + S(P.rm, 16) + '<span>' + t(DEL) + '</span></button></div>' : '') + '</div></div>';
  }
  /* onglets + grille : o = { qui, liste, mine, tab, page(id), add, redo } */
  function grid(el, o) {
    var cr = o.qui.type === 'creator', T = [['p', cr ? 'p' : 'g', cr ? ['Photos', 'Photos'] : ['Posts', 'Publications']], ['v', 'tv', ['Videos', 'Vidéos']], ['r', 'r', ['Reels', 'Reels']], ['s', 's', ['Stories', 'Stories']]]; if (o.mine) T.push(['m', 'ma', ['Messages', 'Messages']]);
    var nm = o.mine ? o.boite.recues.length + o.boite.fils.reduce(function (n, f) { return n + f.nl; }, 0) : 0;
    o.tab = o.tab || 'p';
    var fit = function (c) { return c.k === o.tab || (!cr && o.tab === 'p'); }, L = o.liste.filter(fit);
    el.innerHTML = '<div class="tb l ds' + (o.mine ? ' n5' : '') + '" id="tabs">' + T.map(function (x) { var on = x[0] === o.tab; return '<button type="button" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-tab="' + x[0] + '">' + S(P[x[1]], 21) + '<span>' + t(x[2]) + '</span>' + (x[0] === 'm' && nm ? '<b class="bdg">' + nm + '</b>' : '') + '</button>'; }).join('') + '</div>' +
      (o.tab === 'm' ? '<div class="pn">' + inbox(o.boite) + '</div>' : L.length || o.mine ? '<div class="gp' + (cr ? '' : ' g3') + '" id="grid">' + (o.mine ? '<button type="button" class="ph pls" data-plus><span>' + S(P.plus, 40) + '</span><b>' + t(['Add content', 'Ajouter un contenu']) + '</b></button>' : '') + L.map(function (c) { return tile(c, o.mine); }).join('') + '</div>' : '<p class="vd">' + t(['Nothing here yet.', 'Rien ici pour l’instant.']) + '</p>');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return; if (b.dataset.tab) { o.tab = b.dataset.tab; grid(el, o); return; } if ('plus' in b.dataset) { o.add(); return; }
      if (b.dataset.open) { o.fil(b.dataset.open); return; }
      if (b.dataset.rep) { b.disabled = true; HC.compte.api('repondre', { id: +b.dataset.rep, ok: b.dataset.ok ? 1 : 0 }).then(function (r) { o.boite = r.boite; if (o.lu) o.lu(r.boite); if (el.isConnected) grid(el, o); }, function (x) { b.disabled = false; toast(err(x)); }); return; }
      var p = b.closest('.pc'), c = p && o.liste.filter(function (x) { return x.id === p.dataset.id; })[0]; if (!c) return;
      var off = function () { o.liste.splice(o.liste.indexOf(c), 1); if (o.redo) o.redo(); else grid(el, o); };
      if ('see' in b.dataset) o.page(c.id); else if ('ed' in b.dataset) edit(c, function () { grid(el, o); });
      else if ('rm' in b.dataset) remove(['Delete this content?', 'Supprimer ce contenu\u00a0?'], '<div class="pv"><div class="ph">' + thumb(c) + '</div></div>', 'retire', { id: c.id }, off);
      else if ('dots' in b.dataset) menu(b, [['fl', ['Report', 'Signaler'], function () { report('contenu', c.id, o.qui.nom, rk(c), '', off); }, 1], ['bl', ['Block this person', 'Bloquer cette personne'], function () { block(o.qui, o.blocked); }]]);
    };
  }
  /* messages privés : invitations et conversations */
  var face = function (q) { return '<a class="av" href="' + link(q.nom) + '" aria-label="' + esc(q.nom) + '">' + av(q) + '</a>'; };
  function inbox(b) {
    var row = function (x, s, r) { return '<div class="rw">' + face(x.qui) + '<div class="n"><span>' + esc(x.qui.nom) + '</span><small>' + s + '</small></div>' + r + '</div>'; }, none = function (p) { return '<p class="em">' + t(p) + '</p>'; };
    return '<h2>' + t(['Invitations received', 'Invitations reçues']) + '</h2>' + (b.recues.length ? b.recues.map(function (x) { return row(x, t(['Wants to write to you', 'Souhaite vous écrire']), '<div class="ar"><button type="button" class="fo" data-rep="' + x.id + '" data-ok="1">' + t(['Accept', 'Accepter']) + '</button><button type="button" class="fo cl" data-rep="' + x.id + '">' + t(['Decline', 'Refuser']) + '</button></div>'); }).join('') : none(['No invitation for now.', 'Aucune invitation pour le moment.'])) +
      (b.envoyees.length ? '<h2>' + t(['Invitations sent', 'Invitations envoyées']) + '</h2>' + b.envoyees.map(function (x) { return row(x, t(['Waiting for a reply', 'En attente de réponse']), ''); }).join('') : '') +
      '<h2>' + t(['Conversations', 'Conversations']) + '</h2>' + (b.fils.length ? b.fils.map(function (x) { return row(x, x.dit ? esc(x.dit) : t(['Invitation accepted', 'Invitation acceptée']), (x.nl ? '<b class="bdg">' + x.nl + '</b>' : '') + '<button type="button" class="fo cl" data-open="' + x.id + '">' + t(['Open', 'Ouvrir']) + '</button>'); }).join('') : none(['No conversation yet.', 'Pas encore de conversation.']));
  }
  /* une conversation */
  function thread(el, id, back) {
    var key = 'f' + id, q = null, M = [], can = true, busy = false, tm = null, alive = function () { return el.isConnected && el.dataset.v === key; }; el.dataset.v = key;
    var top = '<div class="ce1"><button type="button" class="bk" data-back aria-label="' + t(['Back', 'Retour']) + '">' + S(P.bk, 22) + '</button>';
    el.innerHTML = '<div class="fil9">' + top + '</div><p class="vd">' + t(['Loading...', 'Chargement...']) + '</p></div>';
    function one(m) { return m.moi ? '<article class="ms mi"><p class="bb tt">' + esc(m.txt) + '</p></article>' : '<article class="ms"><span class="av">' + av(q) + '</span><div class="bb"><p class="wh"><b>' + esc(q.nom) + '</b><time>' + when(m.le) + '</time>' + dots('data-pd="' + m.n + '"') + '</p><p class="tt">' + esc(m.txt) + '</p></div></article>'; }
    function list() { var l = el.querySelector('.lo1'), low = l.scrollHeight - l.scrollTop - l.clientHeight < 90; l.innerHTML = M.length ? M.map(one).join('') : '<p class="no9">' + t(['Say hello!', 'Dites bonjour\u00a0!']) + '</p>'; if (low) l.scrollTop = l.scrollHeight; }
    function draw() {
      if (!q || !alive()) return; var i = el.querySelector('.wr input'), v = i ? i.value : '', l;
      el.innerHTML = '<div class="fil9">' + top + face(q) + '<div class="n9"><b>' + esc(q.nom) + '</b><small>' + role(q) + (q.la ? ' · ' + t(['online', 'en ligne']) : '') + '</small></div></div><div class="lo1" role="log"></div>' + (can ? '<div class="er" role="alert"></div><form class="wr"><input type="text" maxlength="1000" autocomplete="off" enterkeyhint="send" placeholder="' + t(['Write a message...', 'Écrivez un message...']) + '" aria-label="' + t(['Message', 'Message']) + '"><button type="submit" aria-label="' + t(['Send', 'Envoyer']) + '">' + S(P.se, 21) + '</button></form>' : '<p class="em" style="padding:14px 22px">' + err({ err: 'ferme_mp' }) + '</p>') + '</div>';
      list(); l = el.querySelector('.lo1'); l.scrollTop = l.scrollHeight; if (can) { el.querySelector('.wr input').value = v; el.querySelector('.wr').onsubmit = send; }
    }
    var last = function () { return M.length ? M[M.length - 1].n : 0; }, add = function (a) { var z = last(), n = a.filter(function (m) { return m.n > z; }); if (n.length || !M.length) { M = M.concat(n); if (el.querySelector('.lo1')) list(); } };
    function send(e) { e.preventDefault(); var i = this.querySelector('input'), s = i.value.trim(), z = el.querySelector('.er'), b = this.querySelector('button'); if (!s || busy) return; busy = true; b.disabled = true; z.textContent = ''; HC.compte.api('ecris', { id: id, txt: s, apres: last() }).then(function (r) { busy = false; b.disabled = false; i.value = ''; add(r.ms); var l = el.querySelector('.lo1'); if (l) l.scrollTop = l.scrollHeight; }, function (x) { busy = false; b.disabled = false; z.textContent = err(x); }); }
    function all() { return HC.compte.api('fil', { id: id }).then(function (r) { if (!alive()) return; q = r.qui; M = r.ms; can = r.peut; draw(); }, function (x) { if (!alive()) return; el.innerHTML = top + '</div><p class="vd"></p>'; el.querySelector('.vd').textContent = err(x); throw x; }); }
    function next() { tm = setTimeout(function () { if (!alive()) return; if (D.hidden || busy) { next(); return; } HC.compte.api('fil', { id: id, apres: last() }).then(function (r) { if (!alive()) return; if (r.peut !== can) { can = r.peut; q = r.qui; add(r.ms); draw(); } else add(r.ms); }, function () {}).then(next); }, 4000); }
    el.onclick = function (e) {
      if (!alive()) return; var b = e.target.closest('button'); if (!b) return; if ('back' in b.dataset) { back(); return; }
      if (b.dataset.pd) { var m = M.filter(function (y) { return y.n === +b.dataset.pd; })[0]; menu(b, [['fl', ['Report', 'Signaler'], function () { report('prive', m.n, q.nom, ['Report this message', 'Signaler ce message'], m.txt, all); }, 1], ['bl', ['Block this person', 'Bloquer cette personne'], function () { block(q, back); }]]); }
    };
    all().then(next, function () {}); return draw;
  }
  function invite(q, done) {
    if (needs(0, ['You need an account to write to someone.', 'Il faut un compte pour écrire à quelqu’un.'])) return;
    var g = dlg('<h2>' + t(['Private message to {n}', 'Message privé à {n}']).replace('{n}', esc(q.nom)) + '</h2><p>' + t(['An invitation is sent first. You can write as soon as it is accepted.', 'Une invitation est d’abord envoyée. Vous pourrez écrire dès qu’elle sera acceptée.']) + '</p><div class="er" role="alert"></div><button type="button" class="go">' + t(['Send the invitation', 'Envoyer l’invitation']) + '</button>' + QT());
    g.querySelector('.go').onclick = function () { var b = this; b.disabled = true; HC.compte.api('inviter', { uid: q.uid }).then(function (r) { g.close(); done(r.fil); }, function (x) { b.disabled = false; g.querySelector('.er').textContent = err(x); }); };
  }
  /* les personnes suivies, en haut de l'espace */
  function faces(l) { return '<div class="st h">' + (l.length ? l.map(function (q) { return '<a class="x" href="' + link(q.nom) + '"><span class="rd">' + av(q) + '</span><span class="nm">' + esc(q.nom) + '</span><small>' + role(q) + '</small></a>'; }).join('') : '<p class="em">' + t(['The people you follow appear here.', 'Les personnes que vous suivez apparaissent ici.']) + '</p>') + '</div>'; }
  var rk = function (c) { return c.film ? ['Report this video', 'Signaler cette vidéo'] : ['Report this photo', 'Signaler cette photo']; };
  function edit(c, done) {
    var g = dlg('<h2>' + t(['Edit', 'Modifier']) + '</h2><div class="pv"><div class="ph">' + thumb(c) + '</div></div><form><label class="f"><span>' + t(['Description', 'Description']) + '</span><textarea rows="4" maxlength="500"></textarea></label><div class="er" role="alert"></div><button type="submit" class="go">' + t(['Save', 'Enregistrer']) + '</button></form>' + QT()), a = g.querySelector('textarea'); a.value = c.txt;
    g.querySelector('form').onsubmit = function (e) { e.preventDefault(); var b = g.querySelector('.go'); b.disabled = true; HC.compte.api('decrit', { id: c.id, txt: a.value.trim() }).then(function () { c.txt = a.value.trim(); g.close(); done(); }, function (x) { b.disabled = false; g.querySelector('.er').textContent = err(x); }); };
  }

  /* page d'un contenu : photo ou vidéo, description, commentaires. back() revient à la grille */
  function view(el, id, back) {
    var X = null, draft = '', busy = false, alive = function () { return el.isConnected && el.dataset.v === id; }; el.dataset.v = id; el.onclick = null;
    var top = '<div class="ce1"><button type="button" class="bk" data-back aria-label="' + t(['Back', 'Retour']) + '">' + S(P.bk, 22) + '</button>';
    el.innerHTML = top + '</div><p class="vd">' + t(['Loading...', 'Chargement...']) + '</p>';
    function com(m) { return '<article class="ms' + (m.type === 'creator' ? ' cr' : '') + '" data-n="' + m.n + '"><a class="av" href="' + (HC.me() && HC.me().uid === m.uid ? 'espace.html' : link(m.nom)) + '" aria-label="' + esc(m.nom) + '">' + av(m) + '</a><div class="bb"><p class="wh"><b>' + esc(m.nom) + '</b><small>' + role(m) + '</small><time>' + when(m.le) + '</time>' + dots('data-cd') + '</p><p class="tt">' + esc(m.txt) + '</p></div></article>'; }
    function draw() {
      if (!X || !alive()) return; var c = X.c, me = HC.me(), mine = me && me.uid === X.qui.uid, v = el.querySelector('video'), old = el.querySelector('.wr input'); if (old) draft = old.value;
      var n = X.coms.length;
      if (!el.querySelector('.cm9')) el.innerHTML = top + '<a class="av" href="' + (mine ? 'espace.html' : link(X.qui.nom)) + '" aria-label="' + esc(X.qui.nom) + '">' + av(X.qui) + '</a><div class="n9"><b>' + esc(X.qui.nom) + '</b><small></small></div>' + (mine ? '' : dots('data-md')) + '</div><div class="cm9"><div><div class="pic">' + (c.film ? '<video controls playsinline preload="metadata" controlslist="nodownload" poster="' + esc(c.vig) + '" src="' + esc(c.src) + '"></video>' : '<img alt="" src="' + esc(c.src) + '">') + '</div><p class="de9"></p></div><div class="cc9"></div></div>';
      el.querySelector('.n9 small').textContent = role(X.qui) + ' · ' + when(c.le); el.querySelector('.de9').textContent = c.txt; el.querySelector('.de9').hidden = !c.txt;
      el.querySelector('.cc9').innerHTML = '<h2><span>' + t(['Comments', 'Commentaires']) + ' (' + n + ')</span>' + (mine ? '<button type="button" class="sw9" role="switch" aria-checked="' + !!c.com + '" data-sw>' + (c.com ? t(['Comments on', 'Commentaires ouverts']) : t(['Comments off', 'Commentaires fermés'])) + '<i></i></button>' : '') + '</h2>' + (n ? X.coms.map(com).join('') : '<p class="no9">' + (c.com ? t(['No comment yet.', 'Pas encore de commentaire.']) : t(['Comments are closed.', 'Les commentaires sont fermés.'])) + '</p>') +
        (X.peut ? '<form class="wr"><input type="text" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="' + t(['Write a comment...', 'Écrivez un commentaire...']) + '" aria-label="' + t(['Comment', 'Commentaire']) + '"><button type="submit" aria-label="' + t(['Send', 'Envoyer']) + '">' + S(P.se, 21) + '</button></form><div class="er" role="alert"></div>' : '');
      var f = el.querySelector('.wr'); if (f) { f.querySelector('input').value = draft; f.querySelector('input').onfocus = function () { if (!HC.me()) { this.blur(); needs(); } }; f.onsubmit = send; }
    }
    function send(e) {
      e.preventDefault(); if (busy || needs()) return; var i = this.querySelector('input'), z = el.querySelector('.cc9>.er'), s = i.value.trim(); if (!s) return; busy = true; this.querySelector('button').disabled = true; z.textContent = '';
      HC.compte.api('commente', { id: id, txt: s }).then(function (r) { busy = false; i.value = draft = ''; X.coms = r.coms; draw(); var l = el.querySelectorAll('.ms'); if (l.length) l[l.length - 1].scrollIntoView({ block: 'nearest' }); }, function (x) { busy = false; var b = el.querySelector('.wr button'); if (b) b.disabled = false; z.textContent = err(x); });
    }
    el.onclick = function (e) {
      if (!alive()) return; var b = e.target.closest('button'); if (!b) return; if ('back' in b.dataset) { back(); return; } if (!X) return; var me = HC.me(), mine = me && me.uid === X.qui.uid;
      if ('md' in b.dataset) menu(b, [['fl', ['Report', 'Signaler'], function () { report('contenu', id, X.qui.nom, rk(X.c), '', back); }, 1], ['bl', ['Block this person', 'Bloquer cette personne'], function () { block(X.qui, back); }]]);
      if ('sw' in b.dataset) { b.disabled = true; var on = X.c.com ? 0 : 1; HC.compte.api('com_on', { id: id, on: on }).then(function () { return load(); }, function (x) { b.disabled = false; toast(err(x)); }); }
      if ('cd' in b.dataset) {
        var k = +b.closest('.ms').dataset.n, m = X.coms.filter(function (y) { return y.n === k; })[0], own = me && me.uid === m.uid, l = [];
        if (own || mine) l.push(['rm', ['Delete comment', 'Supprimer le commentaire'], function () { HC.compte.api('com_retire', { n: k }).then(function () { X.coms.splice(X.coms.indexOf(m), 1); draw(); }, function (x) { toast(err(x)); }); }]);
        if (!own) { l.push(['bl', ['Block this person', 'Bloquer cette personne'], function () { block(m, load); }]); l.push(['fl', ['Report', 'Signaler'], function () { report('commentaire', k, m.nom, ['Report this comment', 'Signaler ce commentaire'], m.txt, load); }, 1]); }
        menu(b, l);
      }
    };
    function load() { return read('contenu', { id: id }).then(function (r) { X = r; draw(); }, function (x) { if (!alive()) return; el.innerHTML = top + '</div><p class="vd"></p>'; el.querySelector('.vd').textContent = err(x); }); }
    load(); return draw;
  }

  /* ---------- préparer et envoyer un fichier ---------- */
  var jpg = function (c, q) { return new Promise(function (ok, no) { c.toBlob(function (b) { if (b) ok(b); else no({ err: 'image' }); }, 'image/jpeg', q); }); };
  function cut(s, w, h, max, ratio) { /* ratio : recadrage au centre */
    var c = D.createElement('canvas'), sw = w, sh = h; if (ratio) { if (w / h > ratio) sw = h * ratio; else sh = w / ratio; }
    var k = Math.min(1, max / Math.max(sw, sh)); c.width = Math.max(60, Math.round(sw * k)); c.height = Math.max(60, Math.round(sh * k)); var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(s, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, c.width, c.height); return c;
  }
  var b64 = function (b) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(r.result.split(',')[1]); }; r.onerror = function () { no({ err: 'image' }); }; r.readAsDataURL(b); }); };
  function photo(f, max, ratio) {
    if (f.size > 10 * 1048576) return Promise.reject({ err: 'gros' });
    return new Promise(function (ok, no) { var i = new Image(), u = URL.createObjectURL(f); i.onload = function () { ok(i); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); }; i.onerror = function () { URL.revokeObjectURL(u); no({ err: 'image' }); }; i.src = u; }).then(function (i) {
      var w = i.naturalWidth, h = i.naturalHeight; if (w < 60 || h < 60) throw { err: 'image' }; var big = cut(i, w, h, max, ratio), sm = cut(i, w, h, 640);
      return Promise.all([jpg(big, .87), jpg(sm, .8)]).then(function (r) { return b64(r[1]).then(function (v) { return { blob: r[0], vig: v, film: 0, sec: 0 }; }); });
    });
  }
  function film(f) {
    if (f.size > 100 * 1048576) return Promise.reject({ err: 'gros' });
    if (f.type && !/mp4|quicktime|m4v|3gpp/.test(f.type)) return Promise.reject({ err: 'film' });
    var v = D.createElement('video'), u = URL.createObjectURL(f), tm;
    return new Promise(function (ok, no) {
      tm = setTimeout(function () { no({ err: 'film' }); }, 20000); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = function () { no({ err: 'film' }); };
      v.onloadedmetadata = function () { if (v.duration > 61) no({ err: 'long' }); };
      v.onloadeddata = function () { if (!v.videoWidth || !isFinite(v.duration)) { no({ err: 'film' }); return; } v.onseeked = function () { ok(); }; v.currentTime = Math.min(.6, v.duration / 3); }; v.src = u; v.load();
    }).then(function () { return jpg(cut(v, v.videoWidth, v.videoHeight, 720), .8); }).then(b64).then(function (g) { return { blob: f, vig: g, film: 1, sec: Math.max(1, Math.round(v.duration)) }; }).finally(function () { clearTimeout(tm); v.onerror = null; v.removeAttribute('src'); v.load(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); });
  }
  var jeton = function () { if (HC.compte.jeton) return HC.compte.jeton(); var u = (HC.me().type === 'member' ? firebase.app('memberApp') : firebase.app()).auth().currentUser; if (!u) throw { err: 'session', fin: 1 }; return u.getIdToken(); };
  async function send(k, x, txt, step, stop) {
    var m = HC.me(), r = await HC.compte.api('depot', { k: k, film: x.film, taille: x.blob.size, txt: txt || '' }), p = 0, bad = 0, n = x.blob.size;
    while (p < n) {
      if (stop && stop()) throw { stop: 1 };
      try {
        var tk = await jeton(), a = await fetch('serveur.php?a=morceau&id=' + r.id + '&de=' + p, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'X-HC': tk }, body: x.blob.slice(p, p + r.pas) }), j = await a.json();
        if (!j.ok) throw { err: j.err, fin: 1 }; if (j.recu === p) throw {}; p = j.recu; bad = 0; if (step) step(p / n);
      } catch (e) { if (e && e.fin) throw e; if (++bad > 6) throw { err: 'coupe' }; await new Promise(function (ok) { setTimeout(ok, 700 * bad); }); }
    }
    return HC.compte.api('fini', { id: r.id, vig: x.vig });
  }
  var RU = function () { return '<div class="ru"><p class="a">' + S(P.ok, 18) + '<span><b>' + t(['Allowed:', 'Autorisé\u00a0:']) + '</b> ' + t(['lingerie, dance, twerk', 'lingerie, danse, twerk']) + '</span></p><p class="x9">' + S(P.no, 18) + '<span><b>' + t(['Not allowed:', 'Interdit\u00a0:']) + '</b> ' + t(['nudity, sexual acts, anyone under 18', 'nudité, acte sexuel, personne de moins de 18 ans']) + '</span></p></div>'; };
  function add(done) {
    var F = [['p', 'image/*'], ['v', 'video/*'], ['r', 'video/*'], ['s', 'image/*,video/*']];
    var g = dlg('<h2>' + t(['Add content', 'Ajouter un contenu']) + '</h2><div class="pk">' + F.map(function (x) { return '<label>' + S(P[x[0]], 26) + '<span>' + t(K[x[0]]) + '</span><input type="file" accept="' + x[1] + '" data-add="' + x[0] + '"></label>'; }).join('') + '</div><p class="li9">' + t(['Photo: 10 MB. Video and reel: 60 seconds, 100 MB. A story disappears after 24 hours.', 'Photo\u00a0: 10 Mo. Vidéo et reel\u00a0: 60 secondes, 100 Mo. Une story disparaît après 24 heures.']) + '</p>' + RU() + '<div class="er" role="alert"></div>' + QT());
    g.addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0], k = e.target.dataset.add, z = g.querySelector('.er'); if (!f || g.busy) return; e.target.value = ''; g.busy = true; z.className = 'er ok'; z.textContent = t(['Preparing...', 'Préparation...']);
      var vid = /^video\//.test(f.type) || (!/^image\//.test(f.type) && /\.(mp4|mov|m4v|3gp)$/i.test(f.name)); if (k === 'v' || k === 'r') vid = true; if (k === 'p') vid = false;
      (vid ? film(f) : photo(f, 1800)).then(function (x) { g.busy = false; g.close(); ready(k, x, done); }, function (x) { g.busy = false; z.className = 'er'; z.textContent = err(x); });
    });
  }
  function ready(k, x, done) {
    var halt = false, g = dlg('<h2>' + t({ p: ['New photo', 'Nouvelle photo'], v: ['New video', 'Nouvelle vidéo'], r: ['New reel', 'Nouveau reel'], s: ['New story', 'Nouvelle story'] }[k]) + '</h2><div class="pv"><div class="ph">' + thumb({ k: k, film: x.film, sec: x.sec, vig: 'data:image/jpeg;base64,' + x.vig }) + '</div></div><form><label class="f"><span>' + t(['Description', 'Description']) + '</span><textarea rows="3" maxlength="500" placeholder="' + t(['Optional', 'Facultatif']) + '"></textarea></label>' + RU() + '<div class="bar9" hidden><i></i></div><div class="er" role="alert"></div><button type="submit" class="go">' + t(['Publish', 'Publier']) + '</button></form>' + QT());
    g.querySelector('.qt').addEventListener('click', function () { halt = true; g.busy = false; g.close(); });
    g.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); if (g.busy) return; var b = g.querySelector('.go'), z = g.querySelector('.er'), r = g.querySelector('.bar9'), a = g.querySelector('textarea'), say = function (p) { b.textContent = t(['Sending...', 'Envoi...']) + ' ' + Math.round(p * 100) + '\u00a0%'; r.firstChild.style.width = p * 100 + '%'; };
      g.busy = true; b.disabled = a.disabled = true; r.hidden = false; z.textContent = ''; say(0);
      send(k, x, a.value.trim(), say, function () { return halt; }).then(function (j) { g.busy = false; g.close(); toast(['Your content is online.', 'Votre contenu est en ligne.']); done(j.c); }, function (y) { if (halt) return; g.busy = false; b.disabled = a.disabled = false; r.hidden = true; b.textContent = t(['Publish', 'Publier']); z.textContent = err(y); });
    };
  }
  /* haut d'un profil : bannière, photo, nom, description, chiffres, boutons */
  var MO = [['January', 'janvier'], ['February', 'février'], ['March', 'mars'], ['April', 'avril'], ['May', 'mai'], ['June', 'juin'], ['July', 'juillet'], ['August', 'août'], ['September', 'septembre'], ['October', 'octobre'], ['November', 'novembre'], ['December', 'décembre']];
  HC.tete = function (q, n, bt) {
    var cr = q.type === 'creator', N = function (v, l) { return '<span><b>' + v + '</b><i>' + t(l) + '</i></span>'; }, m = MO[q.mois - 1];
    return '<section class="cv">' + (q.cover ? '<img class="bn" alt="" src="' + esc(q.cover) + '">' : '') + '<div class="pi"><div class="big"><span class="av">' + av(q) + '</span>' + (q.la ? '<i class="dt" role="img" aria-label="' + t(['Online', 'En ligne']) + '"></i>' : '') + '</div><div class="tx"><h1><span>' + esc(q.nom) + '</span>' + (cr && q.uid ? '<svg class="ck" viewBox="0 0 24 24" role="img" aria-label="' + t(['Verified', 'Vérifié']) + '"><path fill="#3d8bf5" d="M12 1l2.700 2.200 3.500-.3 1 3.300 3 1.800-1.100 3.300 1.100 3.400-3 1.800-1 3.300-3.500-.3L12 23l-2.700-3.500-3.500.3-1-3.300-3-1.800 1.100-3.400L1.800 8l3-1.800 1-3.300 3.500.3z"/><path d="M7.500 12l3 3 6-6.500" fill="none" stroke="#fff" stroke-width="2.200"/></svg>' : '') + '</h1><p class="bi"><span class="ro9">' + role(q) + '</span>' + (q.bio ? '<br><span class="bio9">' + esc(q.bio) + '</span>' : q.vide ? '<br><button type="button" class="vi9" data-bio>' + t(['Add a few words about you', 'Ajoutez quelques mots sur vous']) + '</button>' : '') +
      (q.lien ? '<br><a class="ln" href="' + esc(q.lien) + '" target="_blank" rel="noopener noreferrer nofollow ugc">' + S('<path d="M9.500 14.500l5-5M11 6.500l2.500-2.500a4.500 4.500 0 0 1 6.500 6.500L17.500 13M13 17.500L10.500 20A4.500 4.500 0 0 1 4 13.500L6.500 11"/>', 15) + t(['Link to the platform', 'Lien vers la plateforme']) + '</a>' : '') +
      (q.jour && m ? '<br><span class="bd">' + S('<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8C9 8 7 6.500 7 5s3-2.500 5 3c2-5.500 5-4.500 5-3s-2 3-5 3z"/>', 15) + '<span>' + t(['Birthday: ' + q.jour + ' ' + m[0], 'Anniversaire\u00a0: ' + q.jour + ' ' + m[1]]) + '</span></span>' : '') + '</p></div>' +
      '<div class="nb o1">' + N(n, ['Posts', 'Publications']) + (cr ? N(0, ['Live subscribers', 'Abonnés live']) : '') + N(q.suit || 0, ['Following', 'Suivis']) + '</div>' + (bt ? '<div class="bt">' + bt + '</div>' : '') + '</div></section>';
  };
  HC.contenu = { S: S, P: P, esc: esc, av: av, role: role, err: err, read: read, toast: toast, dlg: dlg, QT: QT, menu: menu, dots: dots, report: report, block: block, grid: grid, view: view, thread: thread, invite: invite, faces: faces, needs: needs, photo: photo, send: send, add: add, link: link };
})();
