/* =========================================================
   HONEYMOONCHERRY — kyc.v1.js
   Vérification MANUELLE de l'identité des créatrices (FR / EN).
   Chargé APRÈS app.v89.js et liens-proteges.v1.js.

   Côté créatrice (espace créatrice) :
   - bandeau « Vérifie ton identité » tant que le profil n'est pas vérifié 18+ ;
   - formulaire : nom légal, date de naissance, type de pièce, 4 photos
     (pièce recto, pièce verso, selfie avec la pièce, selfie avec le code du jour) ;
   - les photos vont UNIQUEMENT dans le stockage privé (dossier kyc/).

   Côté Directeur (onglet « Vérifications ») :
   - liste en attente / validées / refusées ;
   - fiche : documents, âge calculé, checklist des 8 contrôles, Valider / Refuser (motif) ;
   - Valider = active le badge 18+ (profiles/{id}.verified18 = true) ; historique gardé.

   Firestore : collection « creator_verifications », un document par profil.
   NOUVEAU : pendant l'inscription (avant l'activation du profil), la vérification
   est faite juste après la signature du contrat, dans le document « u_<uid> ».
   L'admin la rattache au profil au moment de l'activation.
   NOUVEAU (02/11/2026) : « Selfie vérifié en direct par HoneymoonCherry »
   - selfie avec la pièce pris EN DIRECT (caméra obligatoire, pas de galerie) ;
   - vidéo de 10 s : pièce + feuille du code montrées, phrase dite à voix haute,
     geste tiré au hasard ;
   - estimation automatique de l'âge (sur l'appareil, simple alerte pour l'admin) ;
   - conditions de la vérification (RGPD, conservation, sanctions) acceptées et versionnées.
   Go.cam viendra ensuite, en deuxième barrière.
   ========================================================= */
(function(){
  const COL = 'creator_verifications';
  const T = (fr, en) => (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WORKER = (typeof R2_UPLOAD_URL === 'string' && R2_UPLOAD_URL) ? R2_UPLOAD_URL.replace(/\/$/, '') : 'https://honeymoon-uploads.honeymoon-official.workers.dev';
  const toast_ = (m) => { try{ if(typeof toast === 'function') toast(m); }catch(e){} };

  function ageFrom(dateStr){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || '')) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    const now = new Date();
    let a = now.getFullYear() - y;
    if(now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) a--;
    return a;
  }
  function fmtDate(ts){
    const ms = ts && typeof ts.toMillis === 'function' ? ts.toMillis() : (typeof ts === 'number' ? ts : 0);
    if(!ms) return '—';
    return new Date(ms).toLocaleString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  // Nom à afficher pour une demande (profil activé, ou nom de scène de l'inscription)
  function rowName(id, d){
    d = d || {};
    if(d.profileId) return creatorName(d.profileId);
    if(String(id).indexOf('u_') === 0) return d.stageName || d.email || id;
    return creatorName(id);
  }
  function creatorName(profileId){
    try{ const m = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.find(x => x.id === profileId) : null; return (m && m.name) || profileId; }catch(e){ return profileId; }
  }
  const ID_TYPES = {
    id_card: ['Carte d’identité', 'ID card'],
    passport: ['Passeport', 'Passport'],
    driving: ['Permis de conduire', 'Driving licence']
  };
  const CHECKS = [
    ['Pièce officielle valide, lisible, non expirée', 'Valid official ID, readable, not expired'],
    ['18 ans ou plus (date de naissance sur la pièce)', '18 or older (date of birth on the ID)'],
    ['Selfie en direct : même visage que la pièce (et que les photos du profil s’il y en a)', 'Live selfie: same face as the ID (and as the profile photos if any)'],
    ['Vidéo : pièce et feuille du code montrées, code correct', 'Video: ID and code sheet shown, code matches'],
    ['Vidéo : phrase dite à voix haute et geste demandé bien fait', 'Video: sentence spoken aloud and requested gesture done'],
    ['Nom de la pièce = nom saisi = nom du contrat', 'Name on ID = name entered = name on contract'],
    ['Contrat signé et CGU créatrices acceptées', 'Contract signed and creator terms accepted'],
    ['Co-apparaissantes : déclarées et vérifiées (ou aucune)', 'Co-performers: declared and verified (or none)']
  ];

  /* ---------- styles (communs) ---------- */
  try{
    const st = document.createElement('style');
    st.textContent = `
      .kyc-banner{margin:0 0 16px;border:1px solid rgba(214,169,78,.45);background:linear-gradient(135deg,rgba(139,26,47,.25),rgba(109,40,217,.18));border-radius:16px;padding:14px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;color:var(--text,#eee);}
      .kyc-banner b{display:block;font-size:14px;margin-bottom:2px;}
      .kyc-banner p{margin:0;font-size:12.5px;color:var(--text-muted,#cfc6d6);line-height:1.5;}
      .kyc-banner .kyc-txt{flex:1 1 220px;min-width:0;}
      .kyc-btn{border:none;border-radius:999px;padding:10px 16px;font-weight:700;font-size:13px;cursor:pointer;background:#D6A94E;color:#1a1206;}
      .kyc-btn.ghost{background:none;border:1px solid rgba(214,169,78,.45);color:var(--text,#eee);}
      .kyc-btn:disabled{opacity:.5;cursor:default;}
      .kyc-wrap{position:fixed;inset:0;z-index:10070;background:rgba(7,3,14,.78);display:flex;align-items:flex-start;justify-content:center;padding:20px 14px;overflow-y:auto;}
      .kyc-box{max-width:520px;width:100%;background:var(--bg-elev,#1c1620);border:1px solid rgba(214,169,78,.35);border-radius:20px;padding:20px 18px;color:var(--text,#eee);}
      .kyc-box h3{margin:0 0 6px;font-size:18px;}
      .kyc-box label{display:block;font-size:12px;font-weight:700;margin:12px 0 5px;color:var(--text-muted,#cfc6d6);}
      .kyc-box input[type=text],.kyc-box input[type=date],.kyc-box select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:inherit;font-size:14px;}
      .kyc-file{border:1px dashed rgba(214,169,78,.45);border-radius:12px;padding:10px 12px;font-size:12.5px;cursor:pointer;display:flex;align-items:center;gap:10px;}
      .kyc-file.ok{border-style:solid;border-color:#4caf7a;}
      .kyc-file input{display:none;}
      .kyc-code{margin:10px 0;padding:12px;border-radius:12px;background:rgba(214,169,78,.12);border:1px solid rgba(214,169,78,.45);text-align:center;font-size:13px;}
      .kyc-code b{display:block;font-size:20px;letter-spacing:.08em;color:#D6A94E;margin-top:4px;}
      .kyc-note{font-size:11.5px;color:var(--text-muted,#aaa);line-height:1.5;margin:10px 0 0;}
      .kyc-err{color:#ff8a9b;font-size:12.5px;min-height:16px;margin-top:10px;}
      .kyc-live{border:1px solid rgba(214,169,78,.45);border-radius:14px;padding:12px;margin-top:10px;background:rgba(214,169,78,.06);}
      .kyc-live h4{margin:0 0 6px;font-size:14px;color:#D6A94E;}
      .kyc-live video,.kyc-live img{display:block;width:100%;max-height:340px;object-fit:cover;border-radius:10px;background:#000;margin:8px 0;}
      .kyc-live .kyc-row-btn{display:flex;gap:8px;flex-wrap:wrap;}
      .kyc-live .kyc-row-btn .kyc-btn{flex:1;}
      .kyc-live ol{margin:6px 0 0 18px;padding:0;font-size:12.5px;line-height:1.6;}
      .kyc-rec{position:relative;}
      .kyc-rec .kyc-overlay{position:absolute;left:8px;right:8px;bottom:16px;background:rgba(7,3,14,.78);color:#fff;border-radius:10px;padding:8px 10px;font-size:13px;line-height:1.45;text-align:center;}
      .kyc-rec .kyc-dot{position:absolute;top:16px;left:16px;background:#e5484d;color:#fff;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;}
      .kyc-legal{margin-top:12px;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 12px;font-size:12px;line-height:1.55;color:var(--text-muted,#cfc6d6);}
      .kyc-legal summary{cursor:pointer;font-weight:700;color:var(--text,#eee);}
      .kyc-legal p{margin:8px 0 0;}
      .kyc-chk{display:flex;gap:10px;align-items:flex-start;font-weight:400 !important;margin-top:12px !important;font-size:12.5px !important;color:var(--text,#eee) !important;cursor:pointer;}
      .kyc-chk input{width:20px;height:20px;margin:1px 0 0;flex-shrink:0;accent-color:#D6A94E;-webkit-appearance:checkbox;appearance:auto;}
      .kyc-flag{display:inline-block;background:rgba(229,72,77,.18);color:#ff9aaa;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;margin-left:6px;}
      /* Directeur */
      .kyc-row{display:flex;align-items:center;gap:10px;padding:12px;border:1px solid rgba(217,183,101,.18);border-radius:14px;margin:0 0 8px;cursor:pointer;background:rgba(255,255,255,.02);}
      .kyc-row:hover{border-color:rgba(217,183,101,.5);}
      .kyc-st{font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 9px;white-space:nowrap;text-transform:uppercase;letter-spacing:.04em;}
      .kyc-st.pending{background:rgba(255,170,60,.18);color:#ffc27a;}
      .kyc-st.approved{background:rgba(76,175,122,.18);color:#7fe0a8;}
      .kyc-st.rejected{background:rgba(224,86,107,.18);color:#ff9aaa;}
      .kyc-docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;}
      .kyc-doc{border:1px solid rgba(217,183,101,.2);border-radius:12px;overflow:hidden;background:#0d0a12;}
      .kyc-doc img{display:block;width:100%;height:170px;object-fit:contain;background:#0d0a12;}
      .kyc-doc span{display:block;font-size:11px;padding:6px 8px;color:var(--text-muted,#aaa);}
      .kyc-check{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(217,183,101,.1);font-size:13px;}
      .kyc-check input{width:18px;height:18px;margin-top:1px;flex-shrink:0;}
      .kyc-kv{display:grid;grid-template-columns:150px 1fr;gap:6px 12px;font-size:13px;}
      .kyc-kv span:nth-child(odd){color:var(--text-muted,#aaa);}
      @media (max-width:560px){ .kyc-kv{grid-template-columns:1fr;} .kyc-kv span:nth-child(odd){margin-top:6px;} }
    `;
    document.head.appendChild(st);
  }catch(e){}

  /* =====================================================
     CÔTÉ CRÉATRICE
     ===================================================== */
  const kycState = { slot: null, data: undefined, unsub: null };

  function currentSlot(){ try{ return sessionStorage.getItem('hm_creator_slot'); }catch(e){ return null; } }
  function currentProfile(slot){ try{ return (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.find(x => x.id === slot) : null; }catch(e){ return null; } }

  function watchMyVerification(slot){
    if(kycState.slot === slot && kycState.unsub) return;
    if(kycState.unsub){ kycState.unsub(); kycState.unsub = null; }
    kycState.slot = slot;
    kycState.data = undefined;
    const u = (typeof auth !== 'undefined' && auth) ? auth.currentUser : null;
    if(!u || u.isAnonymous || typeof db === 'undefined' || !db) return;
    kycState.unsub = () => {}; // évite un double abonnement pendant l'ouverture
    const unsub = db.collection(COL).doc(slot).onSnapshot(d => {
      if(d.exists){ kycState.data = d.data(); renderBanner(true); return; }
      // Vérification faite pendant l'inscription (document « u_<uid> »)
      db.collection(COL).doc('u_' + u.uid).get()
        .then(x => { kycState.data = x.exists ? x.data() : null; renderBanner(true); })
        .catch(() => { kycState.data = null; renderBanner(true); });
    }, e => { console.error('kyc read error', e); kycState.data = null; renderBanner(true); });
    kycState.unsub = unsub;
  }

  function renderBanner(force){
    const body = document.getElementById('my-profile-body');
    const slot = currentSlot();
    if(!body || !slot){ return; }
    const shell = document.getElementById('my-profile-shell');
    if(shell && shell.style.display === 'none') return;
    watchMyVerification(slot);
    const m = currentProfile(slot);
    const old = body.querySelector(':scope > .kyc-banner');
    if(m && m.verified18){ if(old) old.remove(); return; }
    if(old && !force) return;
    const d = kycState.data;
    let html;
    if(d && d.status === 'pending'){
      html = `<div class="kyc-txt"><b>⏳ ${T('Vérification en cours', 'Verification in progress')}</b><p>${T('L’équipe vérifie tes documents. Tu pourras publier dès que ton identité sera validée.', 'The team is checking your documents. You can publish as soon as your identity is approved.')}</p></div>`;
    } else if(d && d.status === 'rejected'){
      html = `<div class="kyc-txt"><b>✖ ${T('Vérification refusée', 'Verification declined')}</b><p>${T('Motif : ', 'Reason: ')}${esc(d.reason || '—')}</p></div><button type="button" class="kyc-btn" data-kyc-open>${T('Renvoyer mes documents', 'Send my documents again')}</button>`;
    } else if(d && d.status === 'approved'){
      if(old) old.remove();
      return;
    } else {
      html = `<div class="kyc-txt"><b>🔒 ${T('Vérifie ton identité pour publier', 'Verify your identity to publish')}</b><p>${T('Obligatoire avant toute publication : pièce d’identité + 2 selfies. Tes documents restent privés, seule l’administration les voit.', 'Required before publishing: ID + 2 selfies. Your documents stay private, only the admin can see them.')}</p></div><button type="button" class="kyc-btn" data-kyc-open>${T('Commencer', 'Start')}</button>`;
    }
    const div = document.createElement('div');
    div.className = 'kyc-banner';
    div.innerHTML = html;
    const b = div.querySelector('[data-kyc-open]');
    if(b) b.onclick = () => openForm(slot);
    if(old) old.replaceWith(div); else body.insertBefore(div, body.firstChild);
  }

  /* ---------- Selfie vérifié en direct ---------- */
  const KYC_TERMS_VERSION = '2026-11-02';
  const GESTURES = [
    ['Tourne lentement la tête vers la gauche, puis vers la droite', 'Slowly turn your head to the left, then to the right'],
    ['Lève la main et montre 3 doigts', 'Raise your hand and show 3 fingers'],
    ['Fais un grand sourire, puis cligne des yeux deux fois', 'Give a big smile, then blink twice'],
    ['Touche ton oreille gauche avec ta main', 'Touch your left ear with your hand'],
    ['Lève les deux pouces devant la caméra', 'Show both thumbs up to the camera'],
    ['Penche la tête sur le côté, puis fais un signe de la main', 'Tilt your head to the side, then wave your hand']
  ];
  const FA_BASE = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/';
  let faceApiP = null;
  function loadFaceApi(){
    if(faceApiP) return faceApiP;
    faceApiP = new Promise((res, rej) => {
      if(window.faceapi) return res(window.faceapi);
      const sc = document.createElement('script');
      sc.src = FA_BASE + 'dist/face-api.js';
      sc.onload = () => window.faceapi ? res(window.faceapi) : rej(new Error('faceapi_missing'));
      sc.onerror = () => rej(new Error('faceapi_load'));
      document.head.appendChild(sc);
    }).then(async fa => {
      await fa.nets.tinyFaceDetector.loadFromUri(FA_BASE + 'model');
      await fa.nets.ageGenderNet.loadFromUri(FA_BASE + 'model');
      return fa;
    });
    faceApiP.catch(() => { faceApiP = null; });
    return faceApiP;
  }
  // Estimation d'âge faite SUR L'APPAREIL (rien n'est envoyé à un service extérieur) — simple indice.
  async function estimateAge(canvas){
    try{
      const fa = await loadFaceApi();
      const r = await fa.detectSingleFace(canvas, new fa.TinyFaceDetectorOptions({ inputSize: 416, scoreThreshold: 0.4 })).withAgeAndGender();
      return r ? Math.round(r.age) : null;
    }catch(e){ console.error('age estimate error', e); return null; }
  }
  async function openCamera(withAudio){
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('no_camera_api');
    return navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: !!withAudio
    });
  }
  function stopStream(st){ try{ if(st) st.getTracks().forEach(t => t.stop()); }catch(e){} }
  function pickMime(){
    const list = ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4;codecs=avc1,mp4a', 'video/mp4'];
    try{ for(const m of list){ if(window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m; } }catch(e){}
    return '';
  }
  function cameraErrorText(e){
    const n = e && e.name;
    if(n === 'NotAllowedError' || n === 'SecurityError') return T('Accès à la caméra refusé. Autorise la caméra (et le micro) pour ce site dans ton navigateur, puis réessaie.', 'Camera access denied. Allow the camera (and microphone) for this site in your browser, then try again.');
    if(n === 'NotFoundError' || n === 'OverconstrainedError') return T('Aucune caméra trouvée sur cet appareil. Utilise un téléphone ou un ordinateur avec caméra.', 'No camera found on this device. Use a phone or computer with a camera.');
    return T('Impossible d’ouvrir la caméra. Réessaie, ou utilise un autre navigateur (Chrome, Safari).', 'Could not open the camera. Try again, or use another browser (Chrome, Safari).');
  }
  function legalHtml(){
    const P = (fr, en) => `<p>${T(fr, en)}</p>`;
    return `<details class="kyc-legal"><summary>${T('Conditions de la vérification d’identité', 'Identity verification terms')} (${T('version du', 'version')} 02/11/2026)</summary>
      ${P('<b>1. Pourquoi ?</b> Avant toute publication, HoneymoonCherry doit s’assurer que tu as 18 ans ou plus et que tu es bien la titulaire de la pièce d’identité et du compte (protection des mineurs, lutte contre l’usurpation d’identité, exigences des banques et réseaux de paiement).', '<b>1. Why?</b> Before anything is published, HoneymoonCherry must make sure you are 18 or older and that you are the holder of the ID and of the account (protection of minors, prevention of identity theft, requirements of banks and payment networks).')}
      ${P('<b>2. Ce que tu fournis.</b> Ta pièce d’identité officielle, un selfie pris en direct avec ta pièce, et une courte vidéo (image et voix) où tu montres ta pièce et la feuille du code, dis une phrase et fais un geste demandé au hasard.', '<b>2. What you provide.</b> Your official ID, a live selfie with your ID, and a short video (image and voice) where you show your ID and the code sheet, say a sentence and perform a randomly requested gesture.')}
      ${P('<b>3. Estimation automatique de l’âge.</b> Elle est calculée sur ton appareil à partir de ton selfie et sert uniquement d’indice pour l’équipe. Aucune décision n’est prise automatiquement : chaque dossier est vérifié par une personne. Aucune empreinte biométrique n’est conservée.', '<b>3. Automatic age estimation.</b> It is computed on your device from your selfie and is only a hint for the team. No decision is made automatically: every file is checked by a person. No biometric template is kept.')}
      ${P('<b>4. Confidentialité.</b> Tes documents sont stockés dans un espace privé, accessibles uniquement à l’administration par des liens temporaires. Ils ne sont jamais publiés, jamais partagés avec les membres et jamais vendus.', '<b>4. Confidentiality.</b> Your documents are stored in a private space, accessible only to the admin through temporary links. They are never published, never shared with members and never sold.')}
      ${P('<b>5. Conservation.</b> Pendant toute la durée de la collaboration, puis 5 ans après sa fin, comme preuve en cas de litige ou de contrôle. En cas de refus du dossier : 1 an, puis suppression.', '<b>5. Retention.</b> For the whole duration of the collaboration, then 5 years after it ends, as evidence in case of dispute or inspection. If the file is declined: 1 year, then deletion.')}
      ${P('<b>6. Tes droits (RGPD).</b> Accès, rectification, effacement (dans la limite des obligations légales), opposition : écris à contact@honeymooncherry.com. Tu peux aussi saisir la CNIL (cnil.fr).', '<b>6. Your rights (GDPR).</b> Access, rectification, erasure (within legal obligations), objection: write to contact@honeymooncherry.com. You may also complain to the CNIL (cnil.fr).')}
      ${P('<b>7. Fausse déclaration.</b> Tout document faux, emprunté ou modifié, ou toute tentative de tromper la vérification, entraîne le refus ou la suppression immédiate du compte et peut être signalé aux autorités. Rappel : l’usurpation d’identité est punie d’1 an d’emprisonnement et 15 000 € d’amende (art. 226-4-1 du Code pénal) ; le faux et l’usage de faux de 3 ans d’emprisonnement et 45 000 € d’amende (art. 441-1 du Code pénal).', '<b>7. False statements.</b> Any fake, borrowed or altered document, or any attempt to deceive the verification, leads to the immediate refusal or deletion of the account and may be reported to the authorities. Reminder: under French law, identity theft is punishable by 1 year in prison and a €15,000 fine (art. 226-4-1 of the Criminal Code); forgery and use of forged documents by 3 years in prison and a €45,000 fine (art. 441-1 of the Criminal Code).')}
      ${P('<b>8. Décision.</b> HoneymoonCherry peut refuser un dossier ou demander des documents supplémentaires au moindre doute, en particulier sur l’âge.', '<b>8. Decision.</b> HoneymoonCherry may decline a file or ask for additional documents at the slightest doubt, especially about age.')}
    </details>`;
  }

  function dayCode(){
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const n = String(Math.floor(1000 + Math.random() * 9000));
    return 'HC-' + n + letters[Math.floor(Math.random() * letters.length)] + letters[Math.floor(Math.random() * letters.length)];
  }

  async function workerSupportsKyc(){
    try{
      const r = await fetch(WORKER + '/caps', { method: 'GET' });
      if(!r.ok) return false;
      const j = await r.json();
      return Array.isArray(j.private) && j.private.indexOf('kyc') !== -1;
    }catch(e){ return false; }
  }

  function openForm(slot, opts){
    opts = opts || {};
    const docId = opts.docId || slot;
    const profileId = (opts.profileId !== undefined) ? opts.profileId : slot;
    document.getElementById('kyc-form')?.remove();
    const code = dayCode();
    const today = new Date().toLocaleDateString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB');
    const files = {};
    const wrap = document.createElement('div');
    wrap.className = 'kyc-wrap';
    wrap.id = 'kyc-form';
    if(opts.signup) wrap.dataset.signup = '1';
    const fileRow = (key, fr, en, optional) => `
      <label class="kyc-file" data-k="${key}"><input type="file" accept="image/*" data-k="${key}"><span>📎</span><span class="kyc-fn">${T(fr, en)}${optional ? ` <i style="opacity:.7;">(${T('si ta pièce a un verso', 'if your ID has a back')})</i>` : ''}</span></label>`;
    wrap.innerHTML = `
      <div class="kyc-box">
        ${opts.signup ? `<p class="kyc-note" style="margin:0 0 8px;color:#D6A94E;font-weight:700;">${T('Étape 2 sur 2 — contrat signé ✅', 'Step 2 of 2 — contract signed ✅')}</p>` : ''}
        <h3>${T('Vérification d’identité', 'Identity verification')}</h3>
        <p class="kyc-note" style="margin-top:0;">${T('Ces informations servent uniquement à prouver que tu es majeure et que tu es bien la personne du profil. Elles sont stockées de manière privée et ne sont visibles que par l’administration.', 'This is only used to prove you are an adult and the person on the profile. It is stored privately and only the admin can see it.')}</p>
        <label>${T('Nom et prénom (comme sur la pièce)', 'Full name (as on the ID)')}</label>
        <input type="text" id="kyc-name" maxlength="120" autocomplete="off">
        <label>${T('Date de naissance', 'Date of birth')}</label>
        <input type="date" id="kyc-birth">
        <label>${T('Type de pièce', 'ID type')}</label>
        <select id="kyc-type">${Object.keys(ID_TYPES).map(k => `<option value="${k}">${T(ID_TYPES[k][0], ID_TYPES[k][1])}</option>`).join('')}</select>
        <label>${T('Photos', 'Photos')}</label>
        ${fileRow('idFront', 'Pièce d’identité — recto', 'ID — front')}
        <div style="height:8px;"></div>
        ${fileRow('idBack', 'Pièce d’identité — verso', 'ID — back', true)}
        <div style="height:8px;"></div>
        <label style="margin-top:16px;">🛡️ ${T('Selfie vérifié en direct par HoneymoonCherry', 'Live selfie verified by HoneymoonCherry')}</label>
        <p class="kyc-note" style="margin-top:0;">${T('La caméra s’ouvre directement : les photos de la galerie ne sont pas acceptées.', 'The camera opens directly: photos from your gallery are not accepted.')}</p>
        <div class="kyc-live" id="kyc-live-selfie">
          <h4>1. ${T('Selfie avec ta pièce d’identité', 'Selfie with your ID')}</h4>
          <p class="kyc-note" style="margin:0;">${T('Tiens ta pièce à côté de ton visage, côté photo vers la caméra.', 'Hold your ID next to your face, photo side facing the camera.')}</p>
          <div class="kyc-stage"></div>
          <div class="kyc-row-btn"><button type="button" class="kyc-btn" data-act="open">📷 ${T('Ouvrir la caméra', 'Open the camera')}</button></div>
        </div>
        <div class="kyc-code">${T('Avant la vidéo, écris à la main sur une feuille :', 'Before the video, handwrite on a sheet of paper:')}<b>HoneymoonCherry · ${esc(today)} · ${code}</b></div>
        <div class="kyc-live" id="kyc-live-video">
          <h4>2. ${T('Vidéo de vérification (10 secondes, avec le son)', 'Verification video (10 seconds, with sound)')}</h4>
          <ol>
            <li>${T('Montre ta pièce d’identité (côté photo) à côté de ton visage.', 'Show your ID (photo side) next to your face.')}</li>
            <li>${T('Montre la feuille avec le code.', 'Show the sheet with the code.')}</li>
            <li>${T('Dis à voix haute :', 'Say out loud:')} <b>« ${T('Je m’inscris sur HoneymoonCherry, mon code est', 'I am signing up on HoneymoonCherry, my code is')} ${code} »</b></li>
            <li>${T('Fais le geste qui s’affichera à l’écran.', 'Do the gesture shown on screen.')}</li>
          </ol>
          <div class="kyc-stage"></div>
          <div class="kyc-row-btn"><button type="button" class="kyc-btn" data-act="open">🎥 ${T('Démarrer la vidéo', 'Start the video')}</button></div>
        </div>
        ${legalHtml()}
        <label class="kyc-chk"><input type="checkbox" id="kyc-cert"><span>${T('Je certifie que ces documents sont les miens, authentiques, et que j’ai 18 ans ou plus.', 'I certify these documents are mine, genuine, and that I am 18 or older.')}</span></label>
        <label class="kyc-chk"><input type="checkbox" id="kyc-consent"><span>${T('J’ai lu les conditions de la vérification d’identité et j’accepte expressément l’enregistrement de mon selfie et de ma vidéo (image et voix) ainsi que l’estimation automatique de mon âge, pour vérifier mon identité et ma majorité.', 'I have read the identity verification terms and I expressly agree to the recording of my selfie and video (image and voice) and to the automatic estimation of my age, to verify my identity and that I am an adult.')}</span></label>
        <div class="kyc-err" id="kyc-err"></div>
        <div style="display:flex;gap:10px;margin-top:12px;">
          <button type="button" class="kyc-btn ghost" id="kyc-cancel" style="flex:1;">${T('Annuler', 'Cancel')}</button>
          <button type="button" class="kyc-btn" id="kyc-send" style="flex:1;">${T('Envoyer', 'Send')}</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const err = (m) => { wrap.querySelector('#kyc-err').textContent = m || ''; };
    wrap.querySelectorAll('input[type=file]').forEach(inp => {
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        const lab = wrap.querySelector(`.kyc-file[data-k="${inp.dataset.k}"]`);
        if(!f){ delete files[inp.dataset.k]; lab.classList.remove('ok'); return; }
        if(!/^image\//.test(f.type)){ err(T('Seules les photos sont acceptées.', 'Only photos are accepted.')); inp.value = ''; return; }
        if(f.size > 15 * 1024 * 1024){ err(T('Photo trop lourde (15 Mo max).', 'Photo too large (15 MB max).')); inp.value = ''; return; }
        files[inp.dataset.k] = f;
        lab.classList.add('ok');
        lab.querySelector('.kyc-fn').textContent = '✓ ' + f.name;
        err('');
      };
    });
    // ---- Selfie et vidéo en direct ----
    const live = { selfie: null, selfieUrl: '', video: null, videoUrl: '', mime: '', gesture: null, ageEstimate: null, selfieAt: 0, videoAt: 0, videoSeconds: 0 };
    let curStream = null;
    const closeStream = () => { stopStream(curStream); curStream = null; };
    const selfieBox = wrap.querySelector('#kyc-live-selfie');
    const videoBox = wrap.querySelector('#kyc-live-video');
    function selfieIdle(){
      const stage = selfieBox.querySelector('.kyc-stage');
      const btns = selfieBox.querySelector('.kyc-row-btn');
      if(live.selfie){
        stage.innerHTML = `<img alt="" src="${live.selfieUrl}">`;
        btns.innerHTML = `<button type="button" class="kyc-btn ghost" data-act="open">↺ ${T('Reprendre la photo', 'Retake the photo')}</button>`;
      }else{
        stage.innerHTML = '';
        btns.innerHTML = `<button type="button" class="kyc-btn" data-act="open">📷 ${T('Ouvrir la caméra', 'Open the camera')}</button>`;
      }
      btns.querySelector('[data-act=open]').onclick = selfieOpen;
    }
    async function selfieOpen(){
      err('');
      closeStream();
      try{ curStream = await openCamera(false); }catch(e){ console.error('camera error', e); return err(cameraErrorText(e)); }
      const stage = selfieBox.querySelector('.kyc-stage');
      const btns = selfieBox.querySelector('.kyc-row-btn');
      stage.innerHTML = '<video autoplay playsinline muted></video>';
      const v = stage.querySelector('video');
      v.srcObject = curStream;
      btns.innerHTML = `<button type="button" class="kyc-btn" data-act="shot">📸 ${T('Prendre la photo', 'Take the photo')}</button><button type="button" class="kyc-btn ghost" data-act="stop">${T('Fermer', 'Close')}</button>`;
      btns.querySelector('[data-act=stop]').onclick = () => { closeStream(); selfieIdle(); };
      btns.querySelector('[data-act=shot]').onclick = async () => {
        if(!v.videoWidth){ return err(T('La caméra démarre, réessaie dans une seconde.', 'The camera is starting, try again in a second.')); }
        const c = document.createElement('canvas');
        c.width = v.videoWidth; c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        closeStream();
        const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9));
        if(!blob) return err(T('Photo impossible, réessaie.', 'Could not take the photo, try again.'));
        if(live.selfieUrl) URL.revokeObjectURL(live.selfieUrl);
        live.selfie = new File([blob], 'selfie-direct.jpg', { type: 'image/jpeg' });
        live.selfieUrl = URL.createObjectURL(blob);
        live.selfieAt = Date.now();
        live.ageEstimate = null;
        selfieIdle();
        estimateAge(c).then(a => { live.ageEstimate = a; });
      };
    }
    function videoIdle(){
      const stage = videoBox.querySelector('.kyc-stage');
      const btns = videoBox.querySelector('.kyc-row-btn');
      if(live.video){
        stage.innerHTML = `<video controls playsinline src="${live.videoUrl}"></video>`;
        btns.innerHTML = `<button type="button" class="kyc-btn ghost" data-act="open">↺ ${T('Recommencer la vidéo', 'Record the video again')}</button>`;
      }else{
        stage.innerHTML = '';
        btns.innerHTML = `<button type="button" class="kyc-btn" data-act="open">🎥 ${T('Démarrer la vidéo', 'Start the video')}</button>`;
      }
      btns.querySelector('[data-act=open]').onclick = videoOpen;
    }
    async function videoOpen(){
      err('');
      closeStream();
      if(!window.MediaRecorder) return err(T('Ton navigateur ne peut pas filmer. Utilise Chrome ou Safari à jour.', 'Your browser cannot record video. Use an up-to-date Chrome or Safari.'));
      try{ curStream = await openCamera(true); }catch(e){ console.error('camera error', e); return err(cameraErrorText(e)); }
      const g = GESTURES[Math.floor(Math.random() * GESTURES.length)];
      const stage = videoBox.querySelector('.kyc-stage');
      const btns = videoBox.querySelector('.kyc-row-btn');
      stage.innerHTML = '<div class="kyc-rec"><video autoplay playsinline muted></video><span class="kyc-dot" style="display:none;">● REC <b class="kyc-sec">10</b></span><div class="kyc-overlay"></div></div>';
      const v = stage.querySelector('video');
      v.srcObject = curStream;
      const overlay = stage.querySelector('.kyc-overlay');
      const dot = stage.querySelector('.kyc-dot');
      overlay.textContent = T('Prépare ta pièce et ta feuille. La vidéo démarre dans 3…', 'Get your ID and sheet ready. Recording starts in 3…');
      btns.innerHTML = `<button type="button" class="kyc-btn ghost" data-act="stop">${T('Annuler', 'Cancel')}</button>`;
      let cancelled = false;
      btns.querySelector('[data-act=stop]').onclick = () => { cancelled = true; try{ rec && rec.state !== 'inactive' && rec.stop(); }catch(e){} closeStream(); videoIdle(); };
      for(let n = 3; n >= 1; n--){
        if(cancelled) return;
        overlay.textContent = T(`Prépare ta pièce et ta feuille. La vidéo démarre dans ${n}…`, `Get your ID and sheet ready. Recording starts in ${n}…`);
        await new Promise(r => setTimeout(r, 1000));
      }
      if(cancelled || !curStream) return;
      const mime = pickMime();
      const chunks = [];
      let rec;
      try{ rec = new MediaRecorder(curStream, mime ? { mimeType: mime, videoBitsPerSecond: 1200000 } : undefined); }
      catch(e){ console.error('recorder error', e); closeStream(); videoIdle(); return err(T('Enregistrement impossible sur ce navigateur.', 'Recording is not possible in this browser.')); }
      rec.ondataavailable = (e) => { if(e.data && e.data.size) chunks.push(e.data); };
      const startedAt = Date.now();
      const done = new Promise(r => { rec.onstop = r; });
      rec.start(500);
      dot.style.display = 'block';
      const steps = [
        [0, T('1. Montre ta pièce d’identité à côté de ton visage', '1. Show your ID next to your face')],
        [3, T('2. Montre la feuille avec le code', '2. Show the sheet with the code')],
        [5, T(`3. Dis : « Je m’inscris sur HoneymoonCherry, mon code est ${code} »`, `3. Say: "I am signing up on HoneymoonCherry, my code is ${code}"`)],
        [8, '4. ' + T(g[0], g[1])]
      ];
      for(let t = 0; t < 10; t++){
        if(cancelled) return;
        const st = steps.filter(x => x[0] <= t).pop();
        overlay.textContent = st[1];
        dot.querySelector('.kyc-sec').textContent = String(10 - t);
        await new Promise(r => setTimeout(r, 1000));
      }
      if(cancelled) return;
      try{ rec.stop(); }catch(e){}
      await done;
      closeStream();
      const type = (rec.mimeType || mime || 'video/webm').split(';')[0];
      const blob = new Blob(chunks, { type });
      if(!blob.size){ videoIdle(); return err(T('La vidéo est vide, recommence.', 'The video is empty, record it again.')); }
      if(blob.size > 40 * 1024 * 1024){ videoIdle(); return err(T('Vidéo trop lourde, recommence.', 'Video too large, record it again.')); }
      if(live.videoUrl) URL.revokeObjectURL(live.videoUrl);
      live.video = new File([blob], 'video-verification.' + (type.indexOf('mp4') !== -1 ? 'mp4' : 'webm'), { type });
      live.videoUrl = URL.createObjectURL(blob);
      live.mime = type;
      live.gesture = { fr: g[0], en: g[1] };
      live.videoAt = Date.now();
      live.videoSeconds = Math.round((Date.now() - startedAt) / 1000);
      videoIdle();
    }
    selfieIdle();
    videoIdle();
    const cleanupLive = () => { closeStream(); try{ if(live.selfieUrl) URL.revokeObjectURL(live.selfieUrl); if(live.videoUrl) URL.revokeObjectURL(live.videoUrl); }catch(e){} };

    wrap.querySelector('#kyc-cancel').onclick = () => { cleanupLive(); wrap.remove(); if(typeof opts.onCancel === 'function') opts.onCancel(); };
    wrap.querySelector('#kyc-send').onclick = async () => {
      const btn = wrap.querySelector('#kyc-send');
      const name = wrap.querySelector('#kyc-name').value.trim();
      const birth = wrap.querySelector('#kyc-birth').value;
      const type = wrap.querySelector('#kyc-type').value;
      const age = ageFrom(birth);
      if(name.length < 3) return err(T('Indique ton nom complet.', 'Enter your full name.'));
      if(age === null) return err(T('Indique ta date de naissance.', 'Enter your date of birth.'));
      if(age < 18) return err(T('HoneymoonCherry est réservé aux personnes de 18 ans ou plus.', 'HoneymoonCherry is for people aged 18 or older only.'));
      if(!files.idFront) return err(T('Ajoute la photo de ta pièce (recto).', 'Add the photo of your ID (front).'));
      if(!live.selfie) return err(T('Prends le selfie en direct avec ta pièce (étape 1).', 'Take the live selfie with your ID (step 1).'));
      if(!live.video) return err(T('Enregistre la vidéo de vérification (étape 2).', 'Record the verification video (step 2).'));
      if(!wrap.querySelector('#kyc-cert').checked) return err(T('Coche la case de certification.', 'Tick the certification box.'));
      if(!wrap.querySelector('#kyc-consent').checked) return err(T('Coche la case d’accord sur les conditions de la vérification.', 'Tick the box agreeing to the verification terms.'));
      const u = (typeof auth !== 'undefined' && auth) ? auth.currentUser : null;
      if(!u || u.isAnonymous) return err(T('Reconnecte-toi à ton espace créatrice.', 'Please log in to your creator space again.'));
      btn.disabled = true;
      err(T('Vérification du stockage privé…', 'Checking private storage…'));
      // Sécurité : on n'envoie RIEN si le stockage privé n'accepte pas encore les pièces d'identité.
      if(!(await workerSupportsKyc())){
        btn.disabled = false;
        return err(T('Le stockage sécurisé n’est pas encore prêt. Réessaie plus tard ou contacte l’équipe.', 'Secure storage is not ready yet. Try again later or contact the team.'));
      }
      try{
        files.selfieId = live.selfie;
        files.video = live.video;
        const docs = { idFront: '', idBack: '', selfieId: '', selfieCode: '', video: '' };
        const keys = ['idFront', 'idBack', 'selfieId', 'video'].filter(k => files[k]);
        let i = 0;
        for(const k of keys){
          i++;
          err(T(`Envoi sécurisé… ${i}/${keys.length}`, `Secure upload… ${i}/${keys.length}`));
          const ref = await uploadToR2(auth, files[k], 'kyc/' + docId);
          if(typeof ref !== 'string' || ref.indexOf('hmpriv:') !== 0) throw new Error('not_private');
          docs[k] = ref;
        }
        // Inscription : si le dossier existe déjà (refusé puis renvoyé), on garde le profil déjà rattaché
        let keepProfile = false;
        if(opts.signup){ try{ keepProfile = (await db.collection(COL).doc(docId).get()).exists; }catch(e){} }
        await db.collection(COL).doc(docId).set({
          ...(opts.extra || {}),
          ...(keepProfile ? {} : { profileId: profileId }), uid: u.uid, email: u.email || '',
          legalName: name.slice(0, 120), birthDate: birth, idType: type,
          docs, dayCode: code, dayCodeDate: today,
          liveCheck: {
            method: 'live_camera', gesture: live.gesture, phrase: code,
            selfieAt: live.selfieAt, videoAt: live.videoAt, videoSeconds: live.videoSeconds, videoType: live.mime,
            device: String(navigator.userAgent || '').slice(0, 200)
          },
          ageEstimate: (typeof live.ageEstimate === 'number') ? live.ageEstimate : null,
          ageFlag: (typeof live.ageEstimate === 'number') ? live.ageEstimate < 25 : null,
          kycTerms: { version: KYC_TERMS_VERSION, acceptedAt: Date.now(), certify: true, liveConsent: true },
          status: 'pending', reason: '', checklist: { 0: false, 1: false, 2: false, 3: false, 4: false, 5: false, 6: false, 7: false },
          lang: (typeof LANG !== 'undefined' ? LANG : 'en'),
          submittedAt: firebase.firestore.FieldValue.serverTimestamp(),
          history: firebase.firestore.FieldValue.arrayUnion({ status: 'pending', at: Date.now(), by: 'creator' })
        }, { merge: true });
        cleanupLive();
        wrap.remove();
        toast_(T('Documents envoyés ✅ L’équipe va les vérifier.', 'Documents sent ✅ The team will check them.'));
        if(typeof opts.onDone === 'function') opts.onDone(); else renderBanner(true);
      }catch(e){
        console.error('kyc submit error', e);
        btn.disabled = false;
        err(T('Envoi impossible. Réessaie, ou contacte l’équipe si ça continue.', 'Could not send. Try again, or contact the team if it keeps failing.'));
      }
    };
  }

  // Inscription : ouvre la vérification juste après la signature du contrat.
  window.hmKycOpenSignup = function(uid, email, stageName, cb){
    cb = cb || {};
    openForm(null, {
      docId: 'u_' + uid, profileId: '', signup: true,
      extra: { stageName: String(stageName || '').slice(0, 80), signup: true },
      onDone: cb.onDone, onCancel: cb.onCancel
    });
  };
  // État de la vérification faite à l'inscription : 'none' | 'pending' | 'approved' | 'rejected'
  window.hmKycSignupStatus = async function(uid){
    const d = await db.collection(COL).doc('u_' + uid).get();
    if(!d.exists) return 'none';
    return (d.data() || {}).status || 'none';
  };

  // Le profil créatrice est redessiné souvent : on remet le bandeau à chaque fois.
  function hookCreatorSpace(){
    const body = document.getElementById('my-profile-body');
    if(!body || body.dataset.kycHook) return;
    body.dataset.kycHook = '1';
    new MutationObserver(() => renderBanner(false)).observe(body, { childList: true });
    renderBanner(false);
  }
  hookCreatorSpace();
  setInterval(() => { hookCreatorSpace(); renderBanner(false); }, 2000);
  try{ if(typeof auth !== 'undefined' && auth) auth.onAuthStateChanged(() => { kycState.slot = null; if(kycState.unsub){ kycState.unsub(); kycState.unsub = null; } setTimeout(() => renderBanner(true), 300); }); }catch(e){}

  /* =====================================================
     CÔTÉ DIRECTEUR — onglet « Vérifications »
     ===================================================== */
  try{ if(typeof H5_ICO === 'object' && H5_ICO && !H5_ICO.shield) H5_ICO.shield = '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'; }catch(e){}

  const K = { rows: [], filter: 'pending', unsub: null, error: null, openId: null, loaded: false };

  function setCount(){
    const n = K.rows.filter(r => r.data.status === 'pending').length;
    const e = document.getElementById('h5-n-verifications');
    if(e){ e.textContent = n; e.style.display = n ? 'inline-flex' : 'none'; }
  }
  window.hmKycDirSubscribe = function(){
    if(K.unsub){ K.unsub(); K.unsub = null; }
    K.error = null;
    K.unsub = db.collection(COL).orderBy('submittedAt', 'desc').limit(300).onSnapshot(s => {
      K.rows = s.docs.map(d => ({ id: d.id, ref: d.ref, data: d.data() || {} }));
      K.loaded = true;
      setCount();
      if(typeof hmDir !== 'undefined' && hmDir.tab === 'verifications' && !K.openId) renderList();
    }, e => { console.error('kyc director error', e); K.error = e.code || e.message; K.loaded = true; if(typeof hmDir !== 'undefined' && hmDir.tab === 'verifications') renderList(); });
  };
  window.hmKycDirStop = function(){ if(K.unsub){ K.unsub(); K.unsub = null; } K.openId = null; };

  const STATUS_LBL = { pending: ['En attente', 'Pending'], approved: ['Validée', 'Approved'], rejected: ['Refusée', 'Declined'] };
  const stChip = (s) => `<span class="kyc-st ${esc(s)}">${esc(T((STATUS_LBL[s] || [s, s])[0], (STATUS_LBL[s] || [s, s])[1]))}</span>`;

  window.hmDirVerifications = function(){
    K.openId = null;
    renderList();
  };

  function renderList(){
    const el = document.getElementById('hd-content'); if(!el) return;
    const head = typeof hmDirHead === 'function' ? hmDirHead(T('Vérifications des créatrices', 'Creator verifications')) : `<h1>${T('Vérifications', 'Verifications')}</h1>`;
    const filters = [['pending', T('En attente', 'Pending')], ['approved', T('Validées', 'Approved')], ['rejected', T('Refusées', 'Declined')], ['all', T('Toutes', 'All')]];
    const rows = K.filter === 'all' ? K.rows : K.rows.filter(r => r.data.status === K.filter);
    let list;
    if(K.error) list = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${T('Lecture impossible : publie les nouvelles règles Firestore (creator_verifications).', 'Cannot read: publish the new Firestore rules (creator_verifications).')} (${esc(K.error)})</p></div>`;
    else if(!K.loaded) list = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${T('Chargement…', 'Loading…')}</p></div>`;
    else if(!rows.length) list = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${T('Aucune demande ici.', 'No requests here.')}</p></div>`;
    else list = rows.map(r => {
      const d = r.data, age = ageFrom(d.birthDate);
      return `<div class="kyc-row" data-id="${esc(r.id)}">
        <span class="hd-av">${esc((rowName(r.id, d) || '?')[0].toUpperCase())}</span>
        <div style="flex:1;min-width:0;"><b>${esc(rowName(r.id, d))}</b>${d.ageFlag ? `<span class="kyc-flag">⚠ ${T('contrôle renforcé', 'extra check')}</span>` : ''}<div class="hd-muted">${esc(d.legalName || '—')} · ${age === null ? '—' : esc(age) + ' ' + T('ans', 'y/o')} · ${esc(fmtDate(d.submittedAt))}</div></div>
        ${stChip(d.status)}
      </div>`;
    }).join('');
    el.innerHTML = `${head}
      <div class="hd-card" style="margin-bottom:12px;">
        <p class="hd-muted" style="margin:0 0 10px;">${T('Aucune créatrice ne doit publier avant d’être validée ici. Au moindre doute sur l’âge : refuser.', 'No creator may publish before being approved here. Any doubt about age: decline.')}</p>
        <div class="hd-chips">${filters.map(f => `<button type="button" class="hd-chip ${K.filter === f[0] ? 'active' : ''}" data-f="${f[0]}">${esc(f[1])}${f[0] === 'pending' ? ` (${K.rows.filter(r => r.data.status === 'pending').length})` : ''}</button>`).join('')}</div>
      </div>
      <div>${list}</div>`;
    el.querySelectorAll('.hd-chip[data-f]').forEach(b => b.onclick = () => { K.filter = b.dataset.f; renderList(); });
    el.querySelectorAll('.kyc-row[data-id]').forEach(r => r.onclick = () => openDetail(r.dataset.id));
  }

  /* ---------- 03/11/2026 (demande explicite) : e-mail à la créatrice après la décision ----------
     Valider → « compte approuvé » ; Refuser → « candidature clôturée ».
     Envoi automatique depuis contact@ (envoi-invitation.php) ; en cas d'échec : « Copier le message ». */
  function kycMailText(type, name){
    const SIGN_EN = 'The HoneymoonCherry team\nhttps://honeymooncherry.com\ncontact@honeymooncherry.com';
    const SIGN_FR = 'L’équipe HoneymoonCherry\nhttps://honeymooncherry.com\ncontact@honeymooncherry.com';
    const SEP = '\n\n— — — — — — — — — —\nTraduction en français\n— — — — — — — — — —\n\n';
    const hiEn = name ? `Hello ${name},` : 'Hello,', hiFr = name ? `Bonjour ${name},` : 'Bonjour,';
    if(type === 'kyc_approved') return {
      subject: 'HoneymoonCherry — Your account is approved',
      body: `${hiEn}\n\nGreat news: your identity has been verified and your HoneymoonCherry creator account is approved!\n\nYou can now log in to your creator space at https://honeymooncherry.com with the e-mail address and password you chose, and fill in your page (photos, presentation). Your page will appear on the site once you have completed and saved it.\n\nWelcome to HoneymoonCherry,\n${SIGN_EN}`
        + SEP + `${hiFr}\n\nExcellente nouvelle : ton identité a été vérifiée et ton compte créatrice HoneymoonCherry est approuvé !\n\nTu peux maintenant te connecter à ton espace créatrice sur https://honeymooncherry.com avec l’adresse e-mail et le mot de passe que tu as choisis, et remplir ta page (photos, présentation). Ta page apparaîtra sur le site dès que tu l’auras complétée et enregistrée.\n\nBienvenue chez HoneymoonCherry,\n${SIGN_FR}`
    };
    return {
      subject: 'HoneymoonCherry — Your application has been closed',
      body: `${hiEn}\n\nAfter review, the information in your profile does not match the documents you provided.\n\nIn accordance with our legal obligation to verify the identity and age of every person appearing in adult content (article 227-23 of the French Criminal Code and 18 U.S.C. § 2257), we are required to close your application.\n\nYour data is processed in accordance with our privacy policy. For any question: contact@honeymooncherry.com\n\n${SIGN_EN}`
        + SEP + `${hiFr}\n\nAprès vérification, les informations de ton profil ne correspondent pas aux documents fournis.\n\nConformément à notre obligation légale de vérifier l’identité et l’âge de toute personne apparaissant dans des contenus pour adultes (article 227-23 du Code pénal français et 18 U.S.C. § 2257), nous sommes dans l’obligation de clôturer ta candidature.\n\nTes données sont traitées conformément à notre politique de confidentialité. Pour toute question : contact@honeymooncherry.com\n\n${SIGN_FR}`
    };
  }
  async function kycSendMail(kycId, type, d){
    const email = (d && d.email) || '';
    const mail = kycMailText(type, String((d && d.stageName) || '').slice(0, 60));
    document.getElementById('kyc-mail-box')?.remove();
    const w = document.createElement('div');
    w.id = 'kyc-mail-box';
    w.className = 'kyc-wrap';
    w.style.alignItems = 'center'; w.style.zIndex = '10095';
    w.innerHTML = `<div class="kyc-box" style="max-width:460px;">
      <h3 id="kyc-mail-title">⏳ ${esc(T('Envoi de l’e-mail…', 'Sending the e-mail…'))}</h3>
      <p class="kyc-note" id="kyc-mail-text" style="font-size:13px;">${esc(T('Envoi en cours à ', 'Sending to '))}<b>${esc(email || '—')}</b>…</p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
        <button type="button" class="kyc-btn ghost" id="kyc-mail-copy">${esc(T('Copier le message', 'Copy the message'))}</button>
        <button type="button" class="kyc-btn ghost" id="kyc-mail-close">${esc(T('Fermer', 'Close'))}</button>
      </div></div>`;
    document.body.appendChild(w);
    w.querySelector('#kyc-mail-close').onclick = () => w.remove();
    w.querySelector('#kyc-mail-copy').onclick = async () => {
      try{ await navigator.clipboard.writeText(mail.subject + '\n\n' + mail.body); toast_(T('Message copié.', 'Message copied.')); }
      catch(e){ toast_(T('Copie impossible sur cet appareil.', 'Copy not available on this device.')); }
    };
    const title = w.querySelector('#kyc-mail-title'), text = w.querySelector('#kyc-mail-text');
    try{
      const u = (typeof auth !== 'undefined' && auth) ? auth.currentUser : null;
      if(!u) throw new Error('not_signed_in');
      if(!email) throw new Error('no_email');
      const idToken = await u.getIdToken();
      const res = await fetch('envoi-invitation.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken, type, kyc: kycId }) });
      let j = null; try{ j = await res.json(); }catch(e){}
      if(!res.ok || !j || !j.ok) throw new Error((j && j.error) || ('http_' + res.status));
      title.textContent = '✅ ' + T('E-mail envoyé', 'E-mail sent');
      text.innerHTML = esc(T('L’e-mail est parti depuis contact@honeymooncherry.com vers ', 'The e-mail was sent from contact@honeymooncherry.com to ')) + '<b>' + esc(email) + '</b>.';
      if(typeof logAdminAudit === 'function') logAdminAudit(type === 'kyc_approved' ? 'kyc_approved_emailed' : 'kyc_rejected_emailed', { to: email });
    }catch(e){
      console.error('kyc email error', e);
      title.textContent = '⚠️ ' + T('Envoi automatique impossible', 'Automatic sending failed');
      text.innerHTML = esc(T('La décision est bien enregistrée, mais l’e-mail n’est pas parti. Erreur : ', 'The decision is saved, but the e-mail was not sent. Error: '))
        + '<b style="color:#D6A94E;">' + esc(e.message || String(e)) + '</b>. '
        + esc(T('Envoie-le avec « Copier le message » depuis contact@ à ', 'Send it with “Copy the message” from contact@ to ')) + '<b style="user-select:all;">' + esc(email || '—') + '</b>.';
    }
  }

  /* ---------- 03/11/2026 (demande explicite) : création du profil depuis Vérifications ----------
     Approve crée la page de la créatrice dans le prochain emplacement libre : nom de scène,
     e-mail de connexion, badge 18+, contrat signé et vérification rattachés.
     La page reste cachée (filled:false) jusqu'à ce qu'elle la remplisse et l'enregistre. */
  async function kycCreateProfile(row){
    const d = row.data || {};
    const email = String(d.email || '').trim();
    if(!email) throw new Error('no_email');
    let pid = '';
    // Déjà un profil avec cet e-mail ? On le réutilise.
    const ex = await db.collection('profiles').where('ownerEmail', '==', email).limit(1).get();
    if(!ex.empty) pid = ex.docs[0].id;
    if(!pid){
      const max = (typeof SLOT_COUNT === 'number' && SLOT_COUNT > 0) ? SLOT_COUNT : 150;
      const local = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster : [];
      for(let i = 1; i <= max && !pid; i++){
        const id = 'm' + i;
        const lm = local.find(x => x.id === id);
        if(lm && (lm.filled || lm.ownerEmail)) continue;
        const snap = await db.collection('profiles').doc(id).get();
        const x = snap.exists ? (snap.data() || {}) : {};
        if(!x.filled && !x.ownerEmail) pid = id;
      }
    }
    if(!pid) throw new Error('no_free_slot');
    const name = String(d.stageName || '').slice(0, 80);
    const data = { slotNumber: parseInt(pid.replace('m', ''), 10), ownerEmail: email, verified18: true, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    const cur = await db.collection('profiles').doc(pid).get();
    if(!cur.exists || !(cur.data() || {}).filled){ data.filled = false; if(name) data.name = name; }
    // Contrat signé pendant l'inscription → rattaché au profil
    let sig = null;
    try{
      const ps = await db.collection('pending_creator_signups').where('email', '==', email).limit(1).get();
      if(!ps.empty){
        const x = ps.docs[0].data() || {};
        if(x.signatureDataUrl) sig = { signatureDataUrl: x.signatureDataUrl, signedAt: x.signedAt, ref: x.ref, ip: x.ip || '' };
      }
    }catch(e){ console.error('kyc signature import error', e); }
    if(sig) data.creatorContractSignature = sig;
    await db.collection('profiles').doc(pid).set(data, { merge: true });
    await row.ref.set({ profileId: pid }, { merge: true });
    try{
      const m = currentProfile(pid);
      if(m) Object.assign(m, { ownerEmail: email, verified18: true }, data.name ? { name: data.name } : {}, sig ? { creatorContractSignature: sig } : {});
    }catch(e){}
    if(typeof logAdminAudit === 'function') logAdminAudit('kyc_profile_created', { profileId: pid, email });
    return pid;
  }

  function openDetail(id){
    const row = K.rows.find(r => r.id === id); if(!row) return;
    K.openId = id;
    const d = row.data, age = ageFrom(d.birthDate), docs = d.docs || {};
    const el = document.getElementById('hd-content'); if(!el) return;
    if(typeof logAdminAudit === 'function') logAdminAudit('kyc_docs_viewed', { profileId: d.profileId || id });
    const docTile = (k, fr, en) => docs[k]
      ? `<a class="kyc-doc" href="${esc(docs[k])}" target="_blank" rel="noopener"><img src="${esc(docs[k])}" alt=""><span>${esc(T(fr, en))}</span></a>`
      : `<div class="kyc-doc"><div style="height:170px;display:flex;align-items:center;justify-content:center;" class="hd-muted">—</div><span>${esc(T(fr, en))}</span></div>`;
    const done = d.status !== 'pending';
    // Profil lié : celui du document, ou rien tant que l'admin n'a pas activé la créatrice
    const pid = d.profileId || (String(id).indexOf('u_') === 0 ? '' : id);
    const hist = (Array.isArray(d.history) ? d.history : []).slice().sort((a, b) => (b.at || 0) - (a.at || 0));
    el.innerHTML = `
      <button type="button" class="hd-btn" id="kyc-back" style="margin-bottom:12px;">← ${T('Retour à la liste', 'Back to list')}</button>
      <div class="hd-card" style="margin-bottom:12px;">
        <h3>${esc(rowName(id, d))} ${stChip(d.status)}</h3>
        <div class="kyc-kv">
          <span>${T('Profil', 'Profile')}</span><span>${pid ? esc(pid) : esc(T('pas encore activé (inscription)', 'not activated yet (sign-up)'))}</span>
          <span>${T('Nom (pièce)', 'Name (ID)')}</span><span>${esc(d.legalName || '—')}</span>
          <span>${T('Date de naissance', 'Date of birth')}</span><span>${esc(d.birthDate || '—')} · <b style="color:${age !== null && age >= 18 ? '#7fe0a8' : '#ff8a9b'};">${age === null ? '—' : esc(age) + ' ' + T('ans', 'y/o')}</b></span>
          <span>${T('Type de pièce', 'ID type')}</span><span>${esc(ID_TYPES[d.idType] ? T(ID_TYPES[d.idType][0], ID_TYPES[d.idType][1]) : (d.idType || '—'))}</span>
          <span>${T('Code du jour attendu', 'Expected day code')}</span><span><b style="color:#D6A94E;letter-spacing:.06em;">${esc(d.dayCode || '—')}</b> · ${esc(d.dayCodeDate || '')}</span>
          ${d.liveCheck ? `<span>${T('Geste demandé (vidéo)', 'Requested gesture (video)')}</span><span><b>${esc(d.liveCheck.gesture ? T(d.liveCheck.gesture.fr, d.liveCheck.gesture.en) : '—')}</b></span>
          <span>${T('Phrase demandée', 'Requested sentence')}</span><span>« ${esc(T('Je m’inscris sur HoneymoonCherry, mon code est', 'I am signing up on HoneymoonCherry, my code is'))} ${esc(d.liveCheck.phrase || d.dayCode || '')} »</span>
          <span>${T('Prise en direct', 'Live capture')}</span><span>✅ ${T('caméra du site', 'site camera')} · ${esc(fmtDate(d.liveCheck.videoAt || d.liveCheck.selfieAt))}</span>` : ''}
          <span>${T('Âge estimé (indice)', 'Estimated age (hint)')}</span><span>${typeof d.ageEstimate === 'number' ? `<b style="color:${d.ageEstimate < 25 ? '#ff8a9b' : '#7fe0a8'};">~${esc(d.ageEstimate)} ${T('ans', 'y/o')}</b>${d.ageEstimate < 25 ? ` <span class="kyc-flag">⚠ ${T('contrôle renforcé', 'extra check')}</span>` : ''}` : '—'} <span class="hd-muted">(${T('estimation automatique ±5 ans, ne décide jamais seule', 'automatic estimate ±5 years, never decides alone')})</span></span>
          ${d.kycTerms ? `<span>${T('Conditions acceptées', 'Terms accepted')}</span><span>${T('version', 'version')} ${esc(d.kycTerms.version || '—')}</span>` : ''}
          <span>E-mail</span><span>${esc(d.email || '—')}</span>
          <span>${T('Envoyé le', 'Submitted')}</span><span>${esc(fmtDate(d.submittedAt))}</span>
          ${d.reason ? `<span>${T('Motif', 'Reason')}</span><span>${esc(d.reason)}</span>` : ''}
        </div>
      </div>
      <div class="hd-card" style="margin-bottom:12px;">
        <h3>${T('Documents (privés)', 'Documents (private)')}</h3>
        <div class="kyc-docs">
          ${docTile('idFront', 'Pièce — recto', 'ID — front')}
          ${docTile('idBack', 'Pièce — verso', 'ID — back')}
          ${docTile('selfieId', d.liveCheck ? 'Selfie en direct avec la pièce' : 'Selfie avec la pièce', d.liveCheck ? 'Live selfie with ID' : 'Selfie with ID')}
          ${docs.selfieCode ? docTile('selfieCode', 'Selfie avec le code', 'Selfie with code') : ''}
          ${docs.video ? `<div class="kyc-doc" style="grid-column:1/-1;"><video controls playsinline preload="metadata" src="${esc(docs.video)}" style="display:block;width:100%;max-height:420px;background:#0d0a12;"></video><span>${esc(T('Vidéo de vérification (son activé)', 'Verification video (with sound)'))}</span></div>` : ''}
        </div>
        <p class="hd-muted" style="margin:10px 0 0;">${T('Clique sur une photo pour l’ouvrir en grand (lien valable 15 min).', 'Click a photo to open it full size (link valid 15 min).')}</p>
      </div>
      <div class="hd-card" style="margin-bottom:12px;">
        <h3>${T('Checklist (les 8 points sont obligatoires)', 'Checklist (all 8 points required)')}</h3>
        ${CHECKS.map((c, i) => `<label class="kyc-check"><input type="checkbox" data-c="${i}" ${(d.checklist && d.checklist[i]) ? 'checked' : ''} ${done ? 'disabled' : ''}><span>${esc(T(c[0], c[1]))}</span></label>`).join('')}
        ${age !== null && age < 18 ? `<p style="color:#ff8a9b;font-weight:700;margin:10px 0 0;">${T('⚠ Moins de 18 ans : refuser et signaler.', '⚠ Under 18: decline and report.')}</p>` : ''}
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
          <button type="button" class="hd-btn gold" id="kyc-approve" ${done ? 'disabled' : ''} disabled>${T('Valider', 'Approve')}</button>
          <button type="button" class="hd-btn red" id="kyc-reject" ${d.status === 'rejected' ? 'disabled' : ''}>${T('Refuser', 'Decline')}</button>
          ${d.status === 'approved' && !pid ? `<button type="button" class="hd-btn gold" id="kyc-make-profile">${T('Créer son profil', 'Create her profile')}</button>` : ''}
        </div>
      </div>
      <div class="hd-card">
        <h3>${T('Historique', 'History')}</h3>
        ${hist.length ? hist.map(h => `<div class="hd-muted" style="padding:4px 0;">${esc(fmtDate(h.at))} — ${stChip(h.status)} ${esc(h.by || '')}${h.reason ? ' · ' + esc(h.reason) : ''}</div>`).join('') : `<p class="hd-muted" style="margin:0;">—</p>`}
      </div>`;
    const boxes = Array.from(el.querySelectorAll('.kyc-check input'));
    const approve = el.querySelector('#kyc-approve');
    const refresh = () => { approve.disabled = done || !boxes.every(b => b.checked) || age === null || age < 18; };
    boxes.forEach(b => b.onchange = refresh);
    refresh();
    el.querySelector('#kyc-back').onclick = () => { K.openId = null; renderList(); };
    const adminEmail = () => { try{ return (auth && auth.currentUser && auth.currentUser.email) || 'admin'; }catch(e){ return 'admin'; } };
    const checklist = () => { const o = {}; boxes.forEach(b => { o[b.dataset.c] = b.checked; }); return o; };
    approve.onclick = () => hmDirConfirm({
      icon: 'shield', title: T('Valider cette créatrice ?', 'Approve this creator?'),
      text: T('Le badge 18+ sera activé et elle pourra publier.', 'The 18+ badge will be enabled and she will be able to publish.'),
      yes: T('Oui, valider', 'Yes, approve'),
      onYes: async () => {
        const by = adminEmail();
        await row.ref.update({ status: 'approved', reason: '', checklist: checklist(), decidedBy: by, decidedAt: firebase.firestore.FieldValue.serverTimestamp(), history: firebase.firestore.FieldValue.arrayUnion({ status: 'approved', at: Date.now(), by }) });
        if(!pid){
          // Inscription : la page de la créatrice est créée ici, tout de suite
          if(typeof logAdminAudit === 'function') logAdminAudit('kyc_approved', { profileId: id });
          try{
            const newPid = await kycCreateProfile(row);
            K.openId = null; renderList();
            toast_(T('Créatrice validée ✅ Son profil est créé (', 'Creator approved ✅ Her profile is created (') + newPid + ').');
            kycSendMail(id, 'kyc_approved', d);
          }catch(e){
            console.error('kyc create profile error', e);
            K.openId = null; renderList();
            toast_(T('Identité validée ✅ mais profil non créé : ', 'Identity approved ✅ but profile not created: ') + (e.code || e.message || e) + T('. Ouvre sa fiche et clique sur « Créer son profil ».', '. Open her file and click “Create her profile”.'));
          }
          return;
        }
        if(pid){
          await db.collection('profiles').doc(pid).set({ verified18: true }, { merge: true });
          try{ const m = currentProfile(pid); if(m) m.verified18 = true; }catch(e){}
        }
        if(typeof logAdminAudit === 'function') logAdminAudit('kyc_approved', { profileId: pid || id });
        toast_(pid ? T('Créatrice validée ✅', 'Creator approved ✅') : T('Identité validée ✅ Le badge 18+ s’activera quand tu activeras son profil.', 'Identity approved ✅ The 18+ badge will turn on when you activate her profile.'));
        K.openId = null; renderList();
        kycSendMail(id, 'kyc_approved', d);
      }
    });
    el.querySelector('#kyc-reject').onclick = () => hmDirConfirm({
      icon: 'alert', danger: true, reason: true,
      title: T('Refuser la vérification ?', 'Decline the verification?'),
      text: T('Écris le motif : la créatrice le verra et pourra renvoyer ses documents.', 'Write the reason: the creator will see it and can send her documents again.'),
      yes: T('Refuser', 'Decline'),
      onYes: async (val, reason) => {
        if(!reason){ toast_(T('Le motif est obligatoire.', 'A reason is required.')); return false; }
        const by = adminEmail();
        await row.ref.update({ status: 'rejected', reason: reason.slice(0, 500), checklist: checklist(), decidedBy: by, decidedAt: firebase.firestore.FieldValue.serverTimestamp(), history: firebase.firestore.FieldValue.arrayUnion({ status: 'rejected', at: Date.now(), by, reason: reason.slice(0, 200) }) });
        if(pid){
          await db.collection('profiles').doc(pid).set({ verified18: false }, { merge: true });
          try{ const m = currentProfile(pid); if(m) m.verified18 = false; }catch(e){}
        }
        if(typeof logAdminAudit === 'function') logAdminAudit('kyc_rejected', { profileId: pid || id });
        toast_(T('Vérification refusée.', 'Verification declined.'));
        K.openId = null; renderList();
        kycSendMail(id, 'kyc_rejected', d);
      }
    });
    const mk = el.querySelector('#kyc-make-profile');
    if(mk) mk.onclick = async () => {
      mk.disabled = true;
      try{
        const newPid = await kycCreateProfile(row);
        toast_(T('Profil créé ✅ (', 'Profile created ✅ (') + newPid + T('). Elle peut maintenant se connecter et remplir sa page.', '). She can now log in and fill in her page.'));
        K.openId = null; renderList();
      }catch(e){
        console.error('kyc create profile error', e);
        toast_(T('Création impossible : ', 'Could not create: ') + (e.code || e.message || e));
        mk.disabled = false;
      }
    };
  }
})();
