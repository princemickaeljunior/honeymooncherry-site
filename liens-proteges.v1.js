/* =========================================================
   HONEYMOONCHERRY — liens-proteges.v1.js
   Chargé APRÈS app.v89.js. Protège les fichiers sensibles :
   - contenus payants (photos, vidéos, audios),
   - contrats des créatrices,
   - pièces jointes des signalements,
   - livraisons des commandes perso.

   Comment ça marche :
   1. À l'envoi, le Worker range ces fichiers dans le stockage PRIVÉ et
      renvoie une référence « hmpriv:… » (jamais une adresse lisible).
   2. Quand la page affiche une de ces références, ce module demande au
      Worker un lien temporaire (15 min). Le Worker ne le donne qu'à
      l'acheteur (commande payée), à la créatrice, ou à l'admin.
   3. Sinon, la vignette reste verrouillée (dégradé, jamais le vrai fichier).
   ========================================================= */
(function(){
  const PREFIX = 'hmpriv:';
  const ATTRS = ['src', 'href', 'poster', 'data-full', 'data-href'];
  const SELECTOR = ATTRS.map(a => `[${a}^="${PREFIX}"]`).join(',');
  const WORKER = (typeof R2_UPLOAD_URL === 'string' && R2_UPLOAD_URL) ? R2_UPLOAD_URL.replace(/\/$/, '') : 'https://honeymoon-uploads.honeymoon-official.workers.dev';
  const TRANSPARENT = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  const cache = new Map();        // ref -> { url, expiresAt } | { denied:true, until }
  const urlToRef = new Map();     // lien signé -> ref (pour renouveler un lien expiré)
  let queue = new Set();
  let timer = null;

  /* ---------- style de la vignette verrouillée ---------- */
  try{
    const st = document.createElement('style');
    st.textContent = `
      .hm-locked-placeholder{display:block;width:100%;height:100%;min-height:120px;
        background:radial-gradient(120% 90% at 30% 20%, rgba(196,65,90,.55), transparent 60%),
                   radial-gradient(120% 90% at 80% 90%, rgba(109,40,217,.45), transparent 60%),
                   linear-gradient(160deg,#1a0b17,#07030e);
        filter:none!important;}
      img.hm-locked-placeholder{object-fit:cover;}`;
    document.head.appendChild(st);
  }catch(e){}

  /* ---------- jetons de connexion (membre d'abord, puis créatrice/admin) ---------- */
  async function tokens(){
    const out = [];
    const tryUser = async (a) => {
      try{
        const u = a && a.currentUser;
        if(u && !u.isAnonymous) out.push(await u.getIdToken());
      }catch(e){}
    };
    if(typeof memberAuth !== 'undefined') await tryUser(memberAuth);
    if(typeof auth !== 'undefined') await tryUser(auth);
    return out;
  }

  async function signRefs(refs){
    const now = Math.floor(Date.now() / 1000);
    let pending = refs.filter(r => {
      const c = cache.get(r);
      if(!c) return true;
      if(c.denied) return c.until < now;
      return c.expiresAt - 60 < now;
    });
    if(!pending.length) return;
    const toks = await tokens();
    for(const tok of toks){
      if(!pending.length) break;
      try{
        const res = await fetch(WORKER + '/sign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
          body: JSON.stringify({ refs: pending.slice(0, 50) })
        });
        if(!res.ok) continue;
        const data = await res.json();
        const links = (data && data.links) || {};
        pending = pending.filter(r => {
          const l = links[r];
          if(l && l.url){
            cache.set(r, { url: l.url, expiresAt: l.expiresAt });
            urlToRef.set(l.url, r);
            return false;
          }
          return true;
        });
      }catch(e){ console.error('liens protégés : signature impossible', e); }
    }
    // Refusé (pas acheté, pas connecté…) : on ne redemande pas avant 2 minutes.
    pending.forEach(r => cache.set(r, { denied: true, until: now + 120 }));
  }

  function lockElement(el, attr){
    el.setAttribute('data-hm-locked-' + attr, el.getAttribute(attr) || '');
    if(attr === 'src' || attr === 'poster'){
      if(el.tagName === 'IMG'){ el.setAttribute('src', TRANSPARENT); el.classList.add('hm-locked-placeholder'); }
      else { el.removeAttribute(attr); el.classList.add('hm-locked-placeholder'); }
    } else if(attr === 'href' || attr === 'data-href'){
      el.setAttribute(attr, '#');
      el.addEventListener('click', (e) => {
        e.preventDefault();
        try{ if(typeof toast === 'function') toast(typeof LANG === 'string' && LANG !== 'fr' ? 'Access restricted.' : 'Accès réservé.'); }catch(err){}
      }, { once: true });
    } else {
      el.setAttribute(attr, TRANSPARENT);
    }
  }

  async function processQueue(){
    timer = null;
    const items = Array.from(queue);
    queue = new Set();
    if(!items.length) return;
    const refs = Array.from(new Set(items.map(x => x.ref)));
    await signRefs(refs);
    items.forEach(({ el, attr, ref }) => {
      if(!el.isConnected && attr !== 'data-full' && attr !== 'data-href') return;
      if(el.getAttribute(attr) !== ref) return; // l'élément a changé entre-temps
      const c = cache.get(ref);
      if(c && c.url){
        el.setAttribute('data-hm-ref-' + attr, ref);
        el.setAttribute(attr, c.url);
        if(attr === 'src' && (el.tagName === 'VIDEO' || el.tagName === 'AUDIO') && typeof el.load === 'function'){
          try{ el.load(); }catch(e){}
        }
      } else {
        lockElement(el, attr);
      }
    });
  }

  function enqueue(el, attr){
    const v = el.getAttribute(attr);
    if(!v || v.indexOf(PREFIX) !== 0) return;
    queue.add({ el, attr, ref: v });
    if(!timer) timer = setTimeout(processQueue, 30);
  }

  function scan(root){
    try{
      const base = root && root.querySelectorAll ? root : document;
      if(base !== document && base.getAttribute) ATTRS.forEach(a => enqueue(base, a));
      base.querySelectorAll(SELECTOR).forEach(el => ATTRS.forEach(a => enqueue(el, a)));
    }catch(e){}
  }

  if(window.MutationObserver){
    new MutationObserver((muts) => {
      for(const m of muts){
        if(m.type === 'attributes') enqueue(m.target, m.attributeName);
        else m.addedNodes && m.addedNodes.forEach(n => { if(n.nodeType === 1) scan(n); });
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ATTRS });
  }
  scan(document);

  /* ---------- lien expiré (vidéo longue, onglet resté ouvert) : on en redemande un ---------- */
  window.addEventListener('error', (e) => {
    const el = e.target;
    if(!el || !el.getAttribute) return;
    const src = el.getAttribute('src') || '';
    const ref = el.getAttribute('data-hm-ref-src') || urlToRef.get(src);
    if(!ref || el.dataset.hmResigned) return;
    el.dataset.hmResigned = '1';
    cache.delete(ref);
    el.setAttribute('src', ref); // repasse par la file → nouveau lien signé
  }, true);

  // Les connexions arrivent après le chargement : on relance l'analyse une fois connecté.
  const rescan = () => setTimeout(() => {
    Array.from(cache.keys()).forEach(k => { const c = cache.get(k); if(c && c.denied) cache.delete(k); });
    // On retente les vignettes verrouillées (ex. : l'acheteur vient de se connecter).
    ATTRS.forEach(attr => {
      document.querySelectorAll('[data-hm-locked-' + attr + ']').forEach(el => {
        const ref = el.getAttribute('data-hm-locked-' + attr);
        el.removeAttribute('data-hm-locked-' + attr);
        if(ref && ref.indexOf(PREFIX) === 0){ el.classList.remove('hm-locked-placeholder'); el.setAttribute(attr, ref); }
      });
    });
    scan(document);
  }, 300);
  try{ if(typeof memberAuth !== 'undefined' && memberAuth) memberAuth.onAuthStateChanged(rescan); }catch(e){}
  try{ if(typeof auth !== 'undefined' && auth) auth.onAuthStateChanged(rescan); }catch(e){}

  /* ---------- aperçu flou des photos payantes (créé dans le navigateur, à l'envoi) ---------- */
  window.hmMakeBlurPreview = function(file){
    return new Promise((resolve) => {
      try{
        if(!file || !/^image\//.test(file.type || '')) return resolve(null);
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          try{
            const w = 40;
            const h = Math.max(1, Math.round(img.naturalHeight * (w / Math.max(1, img.naturalWidth))));
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d');
            ctx.filter = 'blur(3px)';
            ctx.drawImage(img, 0, 0, w, h);
            c.toBlob((blob) => {
              URL.revokeObjectURL(url);
              resolve(blob ? new File([blob], 'preview.jpg', { type: 'image/jpeg' }) : null);
            }, 'image/jpeg', 0.6);
          }catch(e){ URL.revokeObjectURL(url); resolve(null); }
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
        img.src = url;
      }catch(e){ resolve(null); }
    });
  };

  /* ---------- ADMIN : protéger les anciens fichiers (déjà envoyés en public) ---------- */
  const MEDIA_PUBLIC = ['https://media.honeymooncherry.com/', 'https://pub-8d59c3a05ec1482eae3fde9f258ca00a.r2.dev/'];
  function isSensitivePublicUrl(u){
    if(typeof u !== 'string') return false;
    const base = MEDIA_PUBLIC.find(p => u.indexOf(p) === 0);
    if(!base) return false;
    const folder = u.slice(base.length).split('/')[0];
    return /^paid_(photos|videos|audios)_/.test(folder) || /^contracts_/.test(folder);
  }
  async function migrateOne(token, url){
    const res = await fetch(WORKER + '/migrate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ url })
    });
    const data = await res.json().catch(() => ({}));
    if(!res.ok || !data.ref) throw new Error(data.error || 'migrate_failed');
    return data.ref;
  }
  async function runMigration(btn){
    if(typeof isAdmin !== 'function' || !isAdmin()) return;
    const u = (typeof auth !== 'undefined' && auth) ? auth.currentUser : null;
    if(!u || u.isAnonymous){ if(typeof toast === 'function') toast('Connecte-toi en admin.'); return; }
    const say = (m) => { try{ if(typeof toast === 'function') toast(m); }catch(e){} };
    const ok = await hmLpDialog({
      title: 'Protéger les anciens fichiers ?',
      body: "Les contenus payants et les contrats déjà envoyés vont être déplacés dans le stockage privé. Ensuite, seuls l'acheteur, la créatrice et l'admin pourront les voir.<br><br>Ça peut prendre une minute. Ne ferme pas la page.",
      ok: 'Confirmer', cancel: 'Annuler'
    });
    if(!ok) return;
    btn.disabled = true;
    const label = btn.textContent;
    let done = 0, failed = 0;
    try{
      const token = await u.getIdToken(true);
      const profiles = await db.collection('profiles').get();
      for(const p of profiles.docs){
        // contrat de la créatrice
        const pdata = p.data() || {};
        if(isSensitivePublicUrl(pdata.contract)){
          try{
            const ref = await migrateOne(token, pdata.contract);
            await p.ref.set({ contract: ref }, { merge: true });
            done++;
          }catch(e){ failed++; console.error('migration contrat', p.id, e); }
        }
        // contenus payants
        const paid = await p.ref.collection('paid_content').get();
        for(const d of paid.docs){
          const url = (d.data() || {}).url;
          if(!isSensitivePublicUrl(url)) continue;
          try{
            const ref = await migrateOne(token, url);
            await d.ref.set({ url: ref }, { merge: true });
            done++;
            btn.textContent = `Protection… ${done}`;
          }catch(e){ failed++; console.error('migration contenu payant', p.id, d.id, e); }
        }
      }
      if(typeof logAdminAudit === 'function') logAdminAudit('protected_links_migration', { done, failed });
      await hmLpDialog({
        title: failed ? 'Terminé, avec des erreurs' : 'C’est fait ✅',
        body: failed
          ? `<b>${done}</b> fichier(s) protégé(s).<br><b>${failed}</b> en échec : envoie une photo de la console (F12) pour que je regarde.`
          : (done ? `<b>${done}</b> fichier(s) protégé(s). Recharge la page pour voir le résultat.` : 'Aucun ancien fichier à protéger : tout est déjà à l’abri.'),
        ok: 'OK'
      });
    }catch(e){
      console.error('migration liens protégés', e);
      await hmLpDialog({ title: 'Erreur', body: 'La protection des fichiers a échoué. Envoie une photo de la console (F12).', ok: 'OK' });
    }
    btn.textContent = label;
    btn.disabled = false;
  }
  // Fenêtre de confirmation / résultat (remplace le « reclique dans les 5 secondes »).
  function hmLpDialog(o){
    return new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(7,3,14,.72);display:flex;align-items:center;justify-content:center;padding:20px;';
      wrap.innerHTML = `
        <div style="max-width:420px;width:100%;background:var(--bg-elev,#1c1620);border:1px solid rgba(214,169,78,.4);border-radius:18px;padding:22px 20px;color:var(--text,#eee);box-shadow:0 20px 60px rgba(0,0,0,.5);">
          <h3 style="margin:0 0 10px;font-size:17px;">${o.title}</h3>
          <p style="margin:0 0 18px;font-size:13px;line-height:1.6;color:var(--text-muted,#cfc6d6);">${o.body}</p>
          <div style="display:flex;gap:10px;">
            ${o.cancel ? `<button type="button" data-v="0" class="btn btn-ghost btn-sm" style="flex:1;">${o.cancel}</button>` : ''}
            <button type="button" data-v="1" class="btn btn-primary btn-sm" style="flex:1;">${o.ok || 'OK'}</button>
          </div>
        </div>`;
      const close = (v) => { wrap.remove(); resolve(v); };
      wrap.querySelectorAll('button[data-v]').forEach(b => { b.onclick = () => close(b.dataset.v === '1'); });
      wrap.onclick = (e) => { if(e.target === wrap) close(false); };
      document.body.appendChild(wrap);
    });
  }
  function refreshAdminButton(){
    let b = document.getElementById('admin-protect-links-btn');
    const anchor = document.getElementById('admin-registre-btn') || document.getElementById('admin-tickets-btn') || document.getElementById('reports-panel-btn');
    if(!b && anchor && anchor.parentNode){
      b = document.createElement('button');
      b.id = 'admin-protect-links-btn';
      b.className = 'pill-link';
      b.style.cssText = 'display:none;margin-bottom:16px;margin-right:8px;border-radius:14px;';
      b.textContent = 'Protéger les anciens fichiers';
      anchor.parentNode.insertBefore(b, anchor.nextSibling);
      b.onclick = () => runMigration(b);
    }
    if(b) b.style.display = (typeof isAdmin === 'function' && isAdmin()) ? 'inline-flex' : 'none';
  }
  refreshAdminButton();
  setInterval(refreshAdminButton, 2000);
})();
