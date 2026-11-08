/* =====================================================================
   privateshow.js — TOUT le code du SHOW PRIVÉ de HoneymoonCherry :
   demande (fenêtre Private show), acceptation, panneau PRIVATE SHOW,
   compte à rebours, facturation/tokens, prolongation, tip privé, caméra
   du membre, sortie avec raison, chat du show privé, avis et étoiles.

   RÈGLE : ce fichier ne concerne QUE le show privé. Le live public est
   dans live.js, le site / chat sans stream / paiements dans app.js.
   Ordre de chargement dans index.html : live.js → privateshow.js → app.js.
   Rien ne s'exécute au chargement qui dépende d'un autre fichier : ce
   fichier ne fait que déclarer des fonctions et des constantes.
   ===================================================================== */
/* ----- Private show : le membre envoie une demande (comme pour un message
   privé), la créatrice accepte ou refuse. Prix/minute et durée fixés par la
   créatrice (en tokens, jamais en argent direct — cf. décision). Une fois
   acceptée, les tokens sont décomptés minute par minute jusqu'à la fin de la
   durée fixée ou jusqu'à épuisement du solde. Stocké dans
   profiles/{creatorId}/privateShowRequests/{memberUid}. ----- */
let hmPrivateShowUnsub = null;
let hmPrivateShowTimer = null;
let hmPsMemberStarted = false; // verrou : un show ne démarre qu'une seule fois côté membre
let hmPrivateShowActiveReqRef = null; // côté créatrice uniquement : doc de la demande en cours, pour synchroniser la fin du show
/* Bouton "Privé" du rail + pastille prix en haut à droite du live (affichée
   dès que la créatrice a configuré un prix) : les deux déclenchent la même
   demande, et reflètent le même état (setBtnState met les deux à jour). La
   pastille du haut affiche directement le tarif (ex. "6/min") pour que le
   membre voie le prix sans avoir à cliquer d'abord. */
/* ----- Fenêtre "Private show" affichée au membre quand il clique sur Privé
   pendant le live : description, prestations, avis, prix/durée, puis bouton
   "Demander un show privé". Une fois la demande envoyée, le bouton affiche
   "Demande en attente de la réponse de la modèle…" jusqu'à sa réponse
   (la fenêtre se ferme alors d'elle-même). ----- */
/* ----- Conditions du show privé : affichées AVANT chaque demande. Le membre
   doit cocher "J'ai lu et j'accepte" ; la version acceptée et l'heure sont
   enregistrées dans la demande (preuve en cas de litige). Si tu modifies le
   texte, augmente HM_PS_TERMS_VERSION. ----- */
const HM_PS_TERMS_VERSION = '2026-09-25';
const HM_PS_TERMS = [
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>', fr: ['Majeur', 'Tu confirmes avoir 18 ans ou plus.'], en: ['Adults only', 'You confirm you are 18 or older.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M12 21L9 9l3-6 3 6z"/></svg>', fr: ["Payé d'avance", 'Toute la durée est réglée en tokens au démarrage.'], en: ['Paid upfront', 'The full duration is paid in tokens when it starts.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/></svg>', fr: ['Prolonger', "Seulement si tu as assez de tokens, réglé d'avance aussi."], en: ['Extending', 'Only if you have enough tokens, also paid upfront.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h8"/><path d="M10 12h11M18 9l3 3-3 3"/></svg>', fr: ['Tu pars avant la fin', 'Le temps réservé reste dû, sans remboursement.'], en: ['You leave early', 'The booked time is due, no refund.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/><path d="M12 8v8M9.5 10.5c0-1.2 1.1-2 2.5-2s2.5.8 2.5 2-1.1 1.5-2.5 1.5-2.5.6-2.5 1.8 1.1 2 2.5 2 2.5-.8 2.5-2"/></svg>', fr: ['Elle arrête avant la fin', 'Ou coupure de plus de 60 s : minutes non utilisées remboursées.'], en: ['She stops early', 'Or a cut of 60 s+: unused minutes refunded.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>', fr: ['Démarrage immédiat', 'Une fois commencé, pas de droit de rétractation (art. L221-28 C. conso.).'], en: ['Starts immediately', 'Once started, no right of withdrawal (French Consumer Code, art. L221-28).'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6.5-8 11-8 11z"/></svg>', fr: ['Respect', 'Insultes ou comportement illégal : show arrêté, sans remboursement.'], en: ['Respect', 'Insults or illegal behaviour: show stopped, no refund.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>', fr: ['Confidentiel', "Interdit d'enregistrer, filmer ou partager le show."], en: ['Confidential', 'No recording, filming or sharing the show.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>', fr: ['Ta caméra', 'Facultative, activée seulement si tu le veux.'], en: ['Your camera', 'Optional, only on if you want.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E6B8FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>', fr: ['Un problème ?', 'Bouton « Signaler » : notre équipe examine chaque cas.'], en: ['A problem?', '"Report" button: our team reviews every case.'] }
];
function hmPsOpenTerms(onAccept){
  document.querySelectorAll('.hm-ps-terms').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-ps-terms';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10095;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:14px;';
  const rows = HM_PS_TERMS.map(t => {
    const [title, line] = LANG === 'fr' ? t.fr : t.en;
    return `<div style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid rgba(230,184,255,.12);">
      <span style="flex-shrink:0;width:22px;display:flex;justify-content:center;padding-top:1px;">${t.icon}</span>
      <span style="font-size:12.5px;line-height:1.4;color:#e9dcf3;"><b style="color:#fff;">${escText(title)}</b> — ${escText(line)}</span>
    </div>`;
  }).join('');
  bd.innerHTML = `
    <div style="width:100%;max-width:420px;max-height:90vh;display:flex;flex-direction:column;background:linear-gradient(160deg,#1b1023,#241130 60%,#2b0f22);border:1px solid rgba(230,184,255,.3);border-radius:20px;overflow:hidden;box-shadow:0 12px 40px rgba(123,63,242,.3);">
      <div style="padding:16px 18px 12px;background:linear-gradient(90deg,#7B3FF2,#B24FDE,#E63FA8);">
        <div style="font-size:16px;font-weight:800;color:#fff;">💎 ${tr('Avant ton show privé', 'Before your private show')}</div>
        <div style="font-size:12px;color:rgba(255,255,255,.85);margin-top:2px;">${tr('Les règles en 20 secondes', 'The rules in 20 seconds')}</div>
      </div>
      <div style="padding:6px 18px;overflow-y:auto;flex:1;">${rows}
        <p style="font-size:10.5px;color:#a896b8;margin:8px 0 4px;">${tr('Ces conditions complètent les CGU de HoneymoonCherry.', "These terms complete HoneymoonCherry's Terms of Use.")}</p>
      </div>
      <div style="padding:12px 18px 16px;border-top:1px solid rgba(230,184,255,.2);">
        <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;margin-bottom:12px;">
          <input type="checkbox" class="hm-ps-terms-check" style="width:18px;height:18px;accent-color:#E63FA8;flex-shrink:0;">
          ${tr("J'ai lu et j'accepte les conditions du show privé.", 'I have read and accept the private show terms.')}
        </label>
        <button type="button" class="hm-ps-terms-accept" disabled style="width:100%;margin-bottom:8px;padding:12px;border:none;border-radius:12px;background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;font-weight:800;cursor:pointer;opacity:.45;">${tr("J'accepte et je continue", 'I accept and continue')}</button>
        <button type="button" class="hm-ps-terms-refuse" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Je refuse', 'I decline')}</button>
      </div>
    </div>`;
  document.body.appendChild(bd);
  const check = bd.querySelector('.hm-ps-terms-check');
  const accept = bd.querySelector('.hm-ps-terms-accept');
  check.onchange = () => { accept.disabled = !check.checked; accept.style.opacity = check.checked ? '1' : '.45'; };
  bd.querySelector('.hm-ps-terms-refuse').onclick = () => {
    bd.remove();
    closePvtRequestPopup();
    toast(tr("D'accord ! Bonne visite sur HoneymoonCherry, merci pour ta visite 💛", 'No problem! Enjoy HoneymoonCherry, thanks for visiting 💛'));
  };
  accept.onclick = () => { if(!check.checked) return; bd.remove(); onAccept(); };
}
function closePvtRequestPopup(){
  document.querySelectorAll('.hm-pvt-req-popup').forEach(p => p.remove());
}
function openPvtRequestPopup(creatorId, requestFn){
  closePvtRequestPopup();
  const backdrop = document.createElement('div');
  backdrop.className = 'hm-pvt-req-popup';
  backdrop.style.cssText = 'position:fixed;inset:0;z-index:10070;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
  backdrop.innerHTML = `
    <div class="hm-pvt-showcase" style="width:100%;max-width:440px;max-height:85vh;overflow-y:auto;position:relative;">
      <button type="button" class="hm-pvt-req-close" style="position:absolute;top:10px;right:12px;background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">✕</button>
      <div class="hm-pvt-showcase-head">
        <span class="hm-pvt-showcase-icon">${HM_ICON_PVT_PREMIUM}</span>
        <div>
          <h3 class="hm-pvt-showcase-title">${tr('Show privé', 'Private show')}</h3>
          <p class="hm-pvt-showcase-sub">${tr('En tête-à-tête, uniquement entre vous deux.', 'One-on-one, just between the two of you.')}</p>
        </div>
      </div>
      <p class="hm-pvt-req-price" style="font-size:13px;font-weight:700;color:#f6dfa0;margin:0 0 12px;"></p>
      <div class="hm-pvt-req-zone hm-pvt-showcase-body"></div>
      <p style="font-size:11.5px;line-height:1.5;color:#d9c9e6;background:rgba(230,184,255,.08);border:1px solid rgba(230,184,255,.25);border-radius:10px;padding:9px 11px;margin:12px 0 0;">${tr("ℹ️ Le show est payé d'avance au démarrage. La durée réservée est due, même si tu quittes avant la fin. Si la créatrice arrête avant la fin, les minutes non utilisées te sont remboursées.", "ℹ️ The show is paid upfront when it starts. The booked time is due, even if you leave early. If the creator stops early, unused minutes are refunded to you.")}</p>
      <button type="button" class="btn btn-primary hm-pvt-showcase-cta hm-pvt-req-send" style="width:100%;margin-top:14px;">${tr('Demander un show privé', 'Request a private show')}</button>
    </div>`;
  document.body.appendChild(backdrop);
  backdrop.querySelector('.hm-pvt-req-close').onclick = closePvtRequestPopup;
  backdrop.addEventListener('click', (ev) => { if(ev.target === backdrop) closePvtRequestPopup(); });
  renderPublicPrivateShowReviews({ id: creatorId }, backdrop.querySelector('.hm-pvt-req-zone'), { hideComments: true });
  try{ memberDb.collection('profiles').doc(creatorId).get().then(doc => {
    const d = doc.exists ? doc.data() : {};
    const priceEl = backdrop.querySelector('.hm-pvt-req-price');
    if(priceEl && d.privateShowPricePerMinute && d.privateShowDurationMinutes){
      const total = d.privateShowPricePerMinute * d.privateShowDurationMinutes;
      priceEl.innerHTML = tr(`${d.privateShowPricePerMinute} tokens / minute · ${d.privateShowDurationMinutes} min = <b>${total} tokens</b>`, `${d.privateShowPricePerMinute} tokens / minute · ${d.privateShowDurationMinutes} min = <b>${total} tokens</b>`);
    }
  }).catch(() => {}); }catch(e){ console.error('pvt popup price error', e); }
  const sendBtn = backdrop.querySelector('.hm-pvt-req-send');
  sendBtn.onclick = () => hmPsOpenTerms(async () => {
    sendBtn.disabled = true;
    const ok = await requestFn();
    if(ok){
      sendBtn.textContent = tr('Demande en attente de la réponse de la modèle…', "Request pending — waiting for the model's answer…");
      sendBtn.style.opacity = '.75';
    } else {
      // Pas envoyée (invité à s'inscrire, solde insuffisant, show non configuré…) :
      // on ferme la fenêtre pour laisser voir le message ou la fenêtre qui s'ouvre.
      closePvtRequestPopup();
    }
  });
}
function wirePrivateShowRequestButton(creatorId, displayName){
  const btn = document.getElementById('hm-live-private-show-btn');
  const badge = document.getElementById('hm-live-pvt-price-badge');
  const badgeText = document.getElementById('hm-live-pvt-price-badge-text');
  let currentPrice = 0;
  const setBtnState = (label, disabled, count) => {
    btn.title = label;
    btn.disabled = !!disabled;
    btn.innerHTML = `<span style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;color:#D48FE0;flex-shrink:0;position:relative;">${HM_ICON_LOCK}${count ? `<span style="position:absolute;bottom:-8px;right:-10px;background:linear-gradient(135deg, #7B3FF2, #E63FA8);color:#fff;border-radius:8px;padding:0 4px;font-size:8px;font-weight:800;line-height:1.4;">${escText(String(count))}</span>` : ''}</span><span class="hm-rail-label" style="font-size:9.5px;font-weight:600;color:#C7A9D6;line-height:1.1;">${tr('Privé', 'Private')}</span>`;
    if(badge){
      badge.title = label;
      badge.disabled = !!disabled;
      badgeText.textContent = count ? `${count} min` : (currentPrice ? `${currentPrice}/min` : '');
    }
  };
  setBtnState(tr('Show privé', 'Private show'), false);
  const requestPrivateShow = async () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('chat'); return; }
    const memberUid = memberAuth.currentUser.uid;
    try{
      await hmForceFreshToken(memberAuth);
      const profileDoc = await memberDb.collection('profiles').doc(creatorId).get();
      const pricePerMinute = (profileDoc.exists && profileDoc.data().privateShowPricePerMinute) || 0;
      const durationMinutes = (profileDoc.exists && profileDoc.data().privateShowDurationMinutes) || 0;
      const testMode = false; // mode test supprimé : toujours en réel
      if(!pricePerMinute || !durationMinutes){
        toast(tr('Show privé pas encore configuré par la créatrice.', 'Private show not configured by the creator yet.'));
        return;
      }
      if(!testMode){
        // Réservation : le membre doit pouvoir payer TOUTE la durée (payée d'avance au démarrage).
        const balance = await getMemberTokenBalance();
        const totalNeeded = pricePerMinute * durationMinutes;
        if(balance < totalNeeded){
          toast(tr(`Il te faut ${totalNeeded} tokens pour réserver ce show (${durationMinutes} min). Recharge ton solde pour continuer 💎`, `You need ${totalNeeded} tokens to book this show (${durationMinutes} min). Top up your balance to continue 💎`));
          openTokenPackModal(creatorId);
          return;
        }
      }
      const reqRef = memberDb.collection('profiles').doc(creatorId).collection('privateShowRequests').doc(memberUid);
      await reqRef.set({
        memberName: displayName || '', status: 'pending',
        termsVersion: HM_PS_TERMS_VERSION, termsAcceptedAt: firebase.firestore.FieldValue.serverTimestamp(),
        pricePerMinute, durationMinutes, testMode,
        requestedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      setBtnState(testMode ? tr('Demande envoyée (TEST)…', 'Request sent (TEST)…') : tr('Demande envoyée…', 'Request sent…'), true);
      toast(testMode ? tr('Demande envoyée à la créatrice (mode test — aucun jeton consommé).', 'Request sent to the creator (test mode — no tokens spent).') : tr('Demande envoyée à la créatrice.', 'Request sent to the creator.'));
      if(hmPrivateShowUnsub) hmPrivateShowUnsub();
      hmPrivateShowUnsub = reqRef.onSnapshot(snap => {
        if(!snap.exists) return;
        const d = snap.data();
        if(d.status === 'declined' || d.status === 'accepted') closePvtRequestPopup();
        if(d.status === 'declined'){
          setBtnState(tr('Show privé', 'Private show'), false);
          toast(tr('Ta demande de show privé a été refusée.', 'Your private show request was declined.'));
          hmPrivateShowUnsub && hmPrivateShowUnsub(); hmPrivateShowUnsub = null;
        } else if(d.status === 'accepted' && !hmPrivateShowTimer && !hmPsMemberStarted){
          startPrivateShowCountdown(creatorId, reqRef, d.pricePerMinute, d.durationMinutes, setBtnState, false);
        } else if(d.status === 'accepted' && hmPrivateShowTimer && hmPsState && hmPsState.onDocUpdate){
          hmPsState.onDocUpdate(d);
        } else if(d.status === 'ended' && hmPrivateShowTimer){
          // La créatrice a mis fin au show de son côté : on arrête tout de suite la
          // facturation côté membre au lieu d'attendre qu'il s'en aperçoive (bug corrigé).
          endPrivateShow(creatorId, reqRef, setBtnState, tr('La créatrice a terminé le show privé.', 'The creator ended the private show.'), { by: d.endedBy === 'creator' ? 'creator' : 'time' });
        }
      });
      return true;
    }catch(e){
      console.error('private show request error', e);
      alert('Erreur demande show privé.\n' + (e.code || e.message || e) + '\n' + hmAuthDiag({ creatorId, memberUid, path: `profiles/${creatorId}/privateShowRequests/${memberUid}` }));
    }
  };
  // Le clic ouvre d'abord la fenêtre "Private show" (infos + prix + avis) ;
  // la demande n'est envoyée qu'avec le bouton de cette fenêtre.
  const openPopup = () => openPvtRequestPopup(creatorId, requestPrivateShow);
  btn.onclick = openPopup;
  if(badge) badge.onclick = openPopup;
  // Récupère le prix pour affichage immédiat de la pastille (lecture simple,
  // sans hmForceFreshToken — le prix réel est de toute façon revérifié au clic).
  if(badge){
    memberDb.collection('profiles').doc(creatorId).get().then(profileDoc => {
      const pricePerMinute = (profileDoc.exists && profileDoc.data().privateShowPricePerMinute) || 0;
      const durationMinutes = (profileDoc.exists && profileDoc.data().privateShowDurationMinutes) || 0;
      currentPrice = pricePerMinute;
      badge.style.display = (pricePerMinute && durationMinutes) ? 'flex' : 'none';
      badgeText.textContent = pricePerMinute ? `${pricePerMinute}/min` : '';
    }).catch(() => { badge.style.display = 'none'; });
  }
}
/* Auto-follow "seuil élevé" : un show privé payé vaut engagement réel (contrairement
   à un simple tip, trop fréquent/impulsif pour représenter un vrai suivi) — si le
   membre ne suit pas encore la créatrice, on l'ajoute à ses abonnés, EXACTEMENT
   comme un clic sur "Suivre" (même écriture, même miroir profiles/{id}/followers,
   donc elle le voit dans sa liste comme un follow organique). Ne fait rien s'il
   la suit déjà — jamais de doublon, jamais de décrément ici. Jamais appelé en
   mode test (pas de vraie transaction, pas de vrai follow). */
async function autoFollowFromPrivateShow(creatorId){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous || !creatorId) return;
  try{
    const user = memberAuth.currentUser;
    const memberRef = memberDb.collection('members').doc(user.uid);
    const memberSnap = await memberRef.get();
    const memberData = memberSnap.exists ? memberSnap.data() : {};
    if((memberData.followingCreators || []).includes(creatorId)) return; // déjà abonné
    const creatorRef = memberDb.collection('profiles').doc(creatorId);
    const followerMirrorRef = memberDb.collection('profiles').doc(creatorId).collection('followers').doc(user.uid);
    await memberRef.set({ followingCreators: firebase.firestore.FieldValue.arrayUnion(creatorId) }, { merge: true });
    await creatorRef.set({ followersCount: firebase.firestore.FieldValue.increment(1) }, { merge: true });
    await followerMirrorRef.set({
      username: memberData.username || '',
      photoURL: memberData.photoURL || '',
      followedAt: firebase.firestore.FieldValue.serverTimestamp(),
      viaPrivateShow: true
    }).catch(e => console.error('auto-follow mirror set error', e));
  }catch(e){ console.error('autoFollowFromPrivateShow error', e); }
}
/* Compte à rebours RÉEL : le temps restant est calculé à partir d'une heure de
   fin partagée (endsAt, en millisecondes) stockée dans le document de la
   demande. Le membre la fixe au démarrage ; quand la créatrice accepte une
   prolongation, c'est ELLE qui ajoute les minutes directement à endsAt, donc
   les deux écrans affichent toujours le même temps (mm:ss, à la seconde).
   Facturation : une minute payée au début de chaque minute entamée
   (spendMemberTokens → creditCreatorTokens = tokens "en attente" de la
   créatrice, réglés chaque semaine). En mode TEST, rien n'est prélevé mais
   les compteurs avancent exactement comme en réel (marqués TEST). */
/* Crédite des tokens au membre (remboursement quand la CRÉATRICE arrête avant la fin). */
async function creditMemberTokensBack(amount){
  if(!amount || !memberAuth || !memberAuth.currentUser) return false;
  const ref = memberDb.collection('members').doc(memberAuth.currentUser.uid);
  try{
    await memberDb.runTransaction(async (tx) => {
      const doc = await tx.get(ref);
      const current = (doc.exists && doc.data().tokens) || 0;
      tx.set(ref, { tokens: current + amount }, { merge: true });
    });
    return true;
  }catch(e){ console.error('refund tokens error', e); return false; }
}
/* SHOW PRIVÉ = RÉSERVATION PAYÉE D'AVANCE (protection de la créatrice et du site) :
   - au démarrage, toute la durée est débitée d'un coup (prix/min × durée) et
     créditée à la créatrice en "en attente" ;
   - une prolongation acceptée est payée d'avance de la même façon ;
   - le membre qui part avant la fin n'est pas remboursé (règle affichée avant la demande) ;
   - si la CRÉATRICE arrête avant la fin, les minutes non utilisées sont remboursées.
   Le temps restant est calculé depuis l'heure de fin partagée (endsAt). En mode
   TEST, aucun token n'est débité mais tout est compté et affiché (TEST). */
function startPrivateShowCountdown(creatorId, reqRef, pricePerMinute, durationMinutes, setBtnState, testMode){
  // Verrou : un show ne démarre qu'une seule fois (évite les connexions en boucle).
  if(hmPsMemberStarted) return;
  hmPsMemberStarted = true;
  const label = (n) => testMode
    ? tr(`Show privé (TEST) — ${n} min restantes`, `Private show (TEST) — ${n} min left`)
    : tr(`Show privé — ${n} min restantes`, `Private show — ${n} min left`);
  (async () => {
    let total = pricePerMinute * durationMinutes;
    if(!testMode){
      // Paiement par la caisse SERVEUR (prix et durée relus sur le profil côté serveur).
      const r = await hmTokensApi('private-start', { creatorId });
      if(r.ok){ setLiveBalanceDisplay(r.data.balance); if(typeof r.data.total === 'number') total = r.data.total; }
      else refreshLiveBalanceDisplay();
      if(!r.ok){
        // Le solde a baissé entre la demande et l'acceptation : pas de show.
        hmPsMemberStarted = false;
        if(hmPrivateShowUnsub){ hmPrivateShowUnsub(); hmPrivateShowUnsub = null; }
        reqRef.set({ status: 'ended', endedBy: 'payment' }, { merge: true }).catch(() => {});
        setBtnState(tr('Show privé', 'Private show'), false);
        if(r.status === 402){
          toast(tr(`Solde insuffisant : il faut ${total} tokens pour ce show. Recharge ton solde pour continuer 💎`, `Not enough tokens: this show needs ${total} tokens. Top up your balance to continue 💎`));
          openTokenPackModal(creatorId);
        } else {
          toast(hmTokensFailToast(r));
        }
        return;
      }
      if(!r.data.already) creditMemberUxdFromTokens(total);
      autoFollowFromPrivateShow(creatorId);
    }
    let endsAt = Date.now() + durationMinutes * 60000;
    toast(testMode ? tr('Show privé accepté (TEST) — ça démarre !', 'Private show accepted (TEST) — starting!') : tr(`Show privé accepté — ${total} tokens réglés, ça démarre !`, `Private show accepted — ${total} tokens paid, starting!`));
    const memberUid = memberAuth && memberAuth.currentUser ? memberAuth.currentUser.uid : '';
    const minutesLeftNow = () => Math.max(0, Math.ceil((endsAt - Date.now()) / 60000));
    hmPsState = {
      role: 'member', endsAt, spent: total, price: pricePerMinute, duration: durationMinutes, testMode,
      extendPendingId: null, creatorId, reqRef, memberUid, setBtnState,
      // "+ N min" : seulement si le membre peut payer ces minutes ; puis DEMANDE à la créatrice.
      onExtend: async () => {
        if(!hmPsState || hmPsState.extendPendingId) return;
        const cost = pricePerMinute * durationMinutes;
        if(!testMode){
          const bal = await getMemberTokenBalance();
          if(bal < cost){
            toast(tr(`Tu n'as pas assez de tokens pour prolonger (${cost} tokens pour ${durationMinutes} min). Recharge ton solde pour continuer 💎`, `Not enough tokens to extend (${cost} tokens for ${durationMinutes} min). Top up your balance to continue 💎`));
            openTokenPackModal(creatorId);
            return;
          }
        }
        const id = String(Date.now());
        hmPsState.extendPendingId = id;
        hmPsRender();
        reqRef.set({ extendRequest: { id, minutes: durationMinutes, status: 'pending' } }, { merge: true })
          .then(() => toast(tr('Demande de prolongation envoyée à la créatrice.', 'Extension request sent to the creator.')))
          .catch(e => { console.error('extend request error', e); if(hmPsState){ hmPsState.extendPendingId = null; hmPsRender(); } });
      },
      onDocUpdate: async (d) => {
        if(!hmPsState) return;
        if(typeof d.endsAt === 'number' && d.endsAt !== endsAt){ endsAt = d.endsAt; hmPsState.endsAt = endsAt; setBtnState(label(minutesLeftNow()), true, minutesLeftNow()); }
        const er = d.extendRequest;
        if(er && hmPsState.extendPendingId && er.id === hmPsState.extendPendingId && er.status !== 'pending'){
          hmPsState.extendPendingId = null;
          if(er.status === 'accepted'){
            // Prolongation acceptée : payée d'avance. Si le paiement échoue, on retire les minutes.
            let cost = pricePerMinute * (er.minutes || 0);
            let ok = true;
            if(!testMode){
              // Prolongation payée par la caisse SERVEUR (vérifie qu'elle a bien été acceptée).
              const r = await hmTokensApi('private-extend', { creatorId, extendId: er.id });
              ok = r.ok;
              if(r.ok){ setLiveBalanceDisplay(r.data.balance); if(typeof r.data.cost === 'number' && !r.data.already) cost = r.data.cost; }
            }
            if(ok){
              if(!testMode){ creditMemberUxdFromTokens(cost); }
              hmPsState && (hmPsState.spent += cost);
              reqRef.set({ spentTokens: hmPsState ? hmPsState.spent : 0 }, { merge: true }).catch(() => {});
              toast(tr(`La créatrice a accepté : + ${er.minutes} min (${cost} tokens réglés).`, `The creator accepted: + ${er.minutes} min (${cost} tokens paid).`));
            } else {
              reqRef.set({ endsAt: firebase.firestore.FieldValue.increment(-(er.minutes || 0) * 60000) }, { merge: true }).catch(() => {});
              toast(tr('Solde insuffisant : la prolongation est annulée. Recharge ton solde pour continuer 💎', 'Not enough tokens: the extension is cancelled. Top up your balance to continue 💎'));
            }
          } else {
            toast(tr("La créatrice n'a pas accepté la prolongation.", 'The creator declined the extension.'));
          }
        }
        hmPsRender();
      },
      addSpent: (n) => {
        if(!hmPsState) return;
        hmPsState.spent += n;
        reqRef.set({ spentTokens: hmPsState.spent }, { merge: true }).catch(() => {});
        hmPsRender();
      }
    };
    reqRef.set({ endsAt, spentTokens: total }, { merge: true }).catch(() => {});
    if(memberUid){
      joinPrivateShowAsViewer(creatorId, memberUid, () => endPrivateShow(creatorId, reqRef, setBtnState, tr('Tu as quitté le show privé.', 'You left the private show.'), { by: 'member' }));
      openPrivateShowChat({ role: 'member', creatorId, memberUid });
    }
    window.addEventListener('beforeunload', hmPsBeforeUnload);
    const tick = () => {
      if(!hmPsState) return;
      if(endsAt - Date.now() <= 0){ endPrivateShow(creatorId, reqRef, setBtnState, tr('Show privé terminé.', 'Private show ended.'), { by: 'time' }); return; }
      setBtnState(label(minutesLeftNow()), true, minutesLeftNow());
    };
    tick();
    hmPrivateShowTimer = setInterval(tick, 1000);
  })();
}
/* Toujours appelée CÔTÉ MEMBRE (le seul qui paie/facture). creatorId sert à
   proposer la note du show (1 à 6 étoiles) juste après. */
function endPrivateShow(creatorId, reqRef, setBtnState, message, opts){
  const by = (opts && opts.by) || 'time';
  const st = hmPsState;
  const remainingMs = (st && typeof st.endsAt === 'number') ? Math.max(0, st.endsAt - Date.now()) : 0;
  if(hmPrivateShowTimer){ clearInterval(hmPrivateShowTimer); hmPrivateShowTimer = null; }
  hmPsMemberStarted = false;
  if(hmPrivateShowUnsub){ hmPrivateShowUnsub(); hmPrivateShowUnsub = null; }
  window.removeEventListener('beforeunload', hmPsBeforeUnload);
  // La CRÉATRICE a arrêté (ou a disparu) avant la fin : les minutes entières non
  // utilisées sont remboursées au membre. En réel, c'est la caisse SERVEUR qui
  // calcule et rembourse (le navigateur ne touche plus aux soldes).
  let refund = 0;
  const isMemberSide = !!(st && st.role === 'member');
  if(isMemberSide && st.testMode){
    if(by === 'creator' || by === 'creatorGone'){
      refund = Math.min(Math.floor(remainingMs / 60000) * (st.price || 0), st.spent || 0);
      if(refund > 0) reqRef.set({ refundTokens: refund, spentTokens: Math.max(0, (st.spent || 0) - refund) }, { merge: true }).catch(() => {});
    }
  } else if(isMemberSide){
    const refundToast = (n) => { if(n > 0) toast(tr(`${n} tokens remboursés sur ton solde.`, `${n} tokens refunded to your balance.`)); refreshLiveBalanceDisplay(); };
    if(by === 'creator'){
      // Remboursement déjà fait par le serveur quand la créatrice a cliqué sur "Terminer" :
      // on relit juste le montant noté dans la demande pour l'afficher.
      setTimeout(() => {
        reqRef.get().then(d => refundToast((d.exists && d.data().refundTokens) || 0)).catch(() => refreshLiveBalanceDisplay());
      }, 1500);
    } else if(by === 'creatorGone'){
      // Le serveur vérifie lui-même que la créatrice n'est plus dans la salle avant de rembourser.
      hmTokensApi('private-refund', { creatorId }).then(r => refundToast((r.ok && r.data.refund) || 0));
    } else {
      hmTokensApi('private-close', { creatorId });
    }
  }
  // Le MEMBRE part : la créatrice est prévenue par message.
  if(by === 'member' && st && st.memberUid){
    const convRef = memberDb.collection('profiles').doc(creatorId).collection('conversations').doc(st.memberUid);
    getMemberOwnUsername().then(name => {
      const text = tr(`🚪 ${name || 'Le membre'} a décidé de quitter le show privé.`, `🚪 ${name || 'The member'} decided to leave the private show.`);
      convRef.collection('messages').add({ senderType: 'member', text, showPrive: true, createdAt: firebase.firestore.FieldValue.serverTimestamp() }).catch(() => {});
      convRef.set({ lastMessageText: text.slice(0, 120), lastMessageAt: firebase.firestore.FieldValue.serverTimestamp(), lastSenderType: 'member', creatorUnreadCount: firebase.firestore.FieldValue.increment(1) }, { merge: true }).catch(() => {});
    }).catch(() => {});
  }
  leavePrivateShow();
  closePrivateShowChat();
  if(by !== 'creator') reqRef.set({ status: 'ended', endedBy: by }, { merge: true }).catch(() => {});
  setBtnState(tr('Show privé', 'Private show'), false);
  toast(refund > 0
    ? message + ' ' + tr(`${refund} tokens remboursés (TEST).`, `${refund} tokens refunded (TEST).`)
    : message);
  if(creatorId){
    const creatorNameEl = document.getElementById('hm-live-model-name');
    openPrivateShowRatingModal(creatorId, creatorNameEl ? creatorNameEl.textContent : '', reqRef.id);
  }
}
/* Côté créatrice : réglage du prix/minute et de la durée (6 à 60 min), en
   tokens. Appelé depuis le panneau Spectateurs. */
/* Palier de prix régulier (au lieu de la liste irrégulière évoquée au
   départ) — en tokens/minute. Durées proposées en minutes. */
const HM_PS_PRICE_TIERS = [6, 12, 18, 24, 30, 40, 50, 60, 75, 90, 100];
const HM_PS_DURATION_TIERS = [6, 10, 15, 20, 30, 45, 60];
function hmPsChipRow(id, values, current, suffix){
  return values.map(v => `<button type="button" class="hm-ps-chip" data-val="${v}" style="flex:0 0 auto;padding:9px 14px;border-radius:14px;font-size:13px;font-weight:700;cursor:pointer;border:1.5px solid ${v === current ? 'transparent' : '#E7D9EE'};background:${v === current ? 'linear-gradient(135deg, #7B3FF2, #E63FA8)' : '#fff'};color:${v === current ? '#fff' : '#4A2E34'};white-space:nowrap;">${v}${suffix || ''}</button>`).join('');
}
/* Réglages du show privé — tiroir (bottom-sheet) premium en SVG plutôt que
   des window.prompt : palier de prix en tokens/minute (échelle régulière),
   palier de durée, et un vrai interrupteur pour le mode test. */
async function promptSetPrivateShowSettings(creatorId){
  document.querySelectorAll('.hm-ps-settings-backdrop').forEach(el => el.remove());
  let current = { privateShowPricePerMinute: 20, privateShowDurationMinutes: 15, privateShowTestMode: false };
  try{
    const doc = await db.collection('profiles').doc(creatorId).get();
    if(doc.exists) current = { ...current, ...doc.data() };
  }catch(e){ console.error('load private show settings error', e); }
  const d = HM_DARK;
  const backdrop = document.createElement('div');
  backdrop.className = 'hm-ps-settings-backdrop';
  backdrop.style.cssText = 'position:fixed;inset:0;z-index:10080;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;';
  const ICON_LOCK_PREMIUM = `<svg width="20" height="20" viewBox="0 0 24 24"><defs><linearGradient id="hmPsLockGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F0B94A"/><stop offset="100%" stop-color="#E85A9B"/></linearGradient></defs><rect x="5" y="10" width="14" height="10" rx="3" fill="url(#hmPsLockGrad)"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="url(#hmPsLockGrad)" stroke-width="2"/></svg>`;
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px 18px 24px;max-height:82vh;overflow-y:auto;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
        ${ICON_LOCK_PREMIUM}
        <span style="font-weight:800;font-size:15px;color:${d.text};">${tr('Réglages du show privé', 'Private show settings')}</span>
      </div>
      <div style="font-size:11.5px;font-weight:700;color:${d.textMuted};text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px;">${tr('Prix (tokens / minute)', 'Price (tokens / minute)')}</div>
      <div id="hm-ps-price-row" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">${hmPsChipRow('price', HM_PS_PRICE_TIERS, current.privateShowPricePerMinute, '')}</div>
      <div style="font-size:11.5px;font-weight:700;color:${d.textMuted};text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px;">${tr('Durée', 'Duration')}</div>
      <div id="hm-ps-duration-row" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">${hmPsChipRow('duration', HM_PS_DURATION_TIERS, current.privateShowDurationMinutes, tr('min', 'min'))}</div>
      <button type="button" id="hm-ps-save-btn" style="width:100%;background:linear-gradient(135deg, #7B3FF2, #E63FA8);border:none;border-radius:14px;padding:13px;font-size:14px;font-weight:800;color:#fff;cursor:pointer;">${tr('Enregistrer', 'Save')}</button>
    </div>`;
  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  let selPrice = current.privateShowPricePerMinute;
  let selDuration = current.privateShowDurationMinutes;
  const selTest = false;
  const priceRow = document.getElementById('hm-ps-price-row');
  const durationRow = document.getElementById('hm-ps-duration-row');
  const refreshChips = (row, val) => {
    row.querySelectorAll('.hm-ps-chip').forEach(chip => {
      const active = Number(chip.dataset.val) === val;
      chip.style.background = active ? 'linear-gradient(135deg, #7B3FF2, #E63FA8)' : '#fff';
      chip.style.color = active ? '#fff' : '#4A2E34';
      chip.style.border = active ? '1.5px solid transparent' : '1.5px solid #E7D9EE';
    });
  };
  priceRow.querySelectorAll('.hm-ps-chip').forEach(chip => { chip.onclick = () => { selPrice = Number(chip.dataset.val); refreshChips(priceRow, selPrice); }; });
  durationRow.querySelectorAll('.hm-ps-chip').forEach(chip => { chip.onclick = () => { selDuration = Number(chip.dataset.val); refreshChips(durationRow, selDuration); }; });
  document.getElementById('hm-ps-save-btn').onclick = () => {
    db.collection('profiles').doc(creatorId).set({ privateShowPricePerMinute: selPrice, privateShowDurationMinutes: selDuration, privateShowTestMode: selTest }, { merge: true })
      .then(() => { toast(selTest ? tr('Réglages enregistrés — mode TEST actif (aucun jeton consommé).', 'Settings saved — TEST mode active (no tokens spent).') : tr('Réglages du show privé enregistrés.', 'Private show settings saved.')); backdrop.remove(); })
      .catch(e => { console.error('set private show settings error', e); toast(tr('Erreur.', 'Error.')); });
  };
}
/* Côté créatrice : bannière d'une demande de show privé en attente, avec
   Accepter/Refuser — écoute toutes les demandes 'pending' sur son profil. */
let hmPrivateShowRequestsUnsub = null;
/* ----- Flux vidéo du show privé : une SECONDE room LiveKit dédiée
   (créatrice + ce membre uniquement), en plus de la room publique qui
   continue de tourner normalement. Overlay flottant superposé au live.
   Hypothèse (à vérifier avec le backend live.honeymooncherry.com) : le
   jeton "streamer" est délivré à toute créatrice authentifiée pour le nom
   de room qu'elle demande, sans forcer room === son propre profileId — si
   ce n'est pas le cas, cette partie échouera côté backend et il faudra
   l'adapter là-bas pour accepter un nom de room arbitraire pour un compte
   créatrice valide. ----- */
let hmPrivateShowRoom = null;
function privateShowRoomName(creatorId, memberUid){
  return 'privateshow_' + creatorId + '_' + memberUid;
}
/* ----- Panneau "PRIVATE SHOW" -----
   Avant : petite fenêtre de 170px ajoutée au <body> avec un z-index de 220,
   donc CACHÉE DERRIÈRE l'écran du live (z-index 9999) — on ne voyait ni le show,
   ni les compteurs. Maintenant le panneau prend la place de la vidéo du live
   (dans #hm-live-video-wrap), bien visible, aux couleurs du show privé :
   - bandeau "💎 PRIVATE SHOW" + temps restant ;
   - vidéo (+ caméra du membre en incrust si elle l'active) ;
   - compteurs : solde / tokens dépensés (membre), tokens gagnés (créatrice) ;
   - boutons : Tip privé, Prolonger (membre), Caméra (membre), Arrêter.
   Les identifiants historiques (hm-ps-video, hm-ps-tip-btn, hm-ps-cam-btn,
   hm-ps-speaker-btn, hm-ps-member-cam, hm-ps-end-btn) sont conservés pour que
   le reste du code du show privé fonctionne sans changement. */
const HM_ICON_CAM_ON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="13" height="11" rx="2.2"/><path d="M15.5 10.2l5-2.9v9.4l-5-2.9"/></svg>`;
const HM_ICON_CAM_OFF = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="13" height="11" rx="2.2"/><path d="M15.5 10.2l5-2.9v9.4l-5-2.9"/><path d="M3 3.5l18 17"/></svg>`;
const HM_ICON_CLOCK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/></svg>`;
let hmPsCreatorUnsub = null;
let hmPsUiTimer = null;
let hmPsState = null; // { role, minutesLeft, spent, price, duration, testMode, onExtend }
function ensurePrivateShowOverlayDom(){
  if(document.getElementById('hm-ps-overlay')) return;
  const host = document.getElementById('hm-live-video-wrap');
  const wrap = document.createElement('div');
  wrap.id = 'hm-ps-overlay';
  wrap.style.cssText = host
    ? 'display:none;position:absolute;inset:0;z-index:8;background:#0b0610;flex-direction:column;'
    : 'display:none;position:fixed;left:0;right:0;top:0;height:55vh;z-index:10050;background:#0b0610;flex-direction:column;';
  const pill = 'display:none;align-items:center;justify-content:center;gap:5px;border-radius:999px;padding:7px 12px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;';
  wrap.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:linear-gradient(90deg,#7B3FF2,#B24FDE,#E63FA8);flex-shrink:0;">
      <span style="color:#fff;font-size:12px;font-weight:800;letter-spacing:.08em;display:flex;align-items:center;gap:6px;">💎 PRIVATE SHOW<span id="hm-ps-test-tag" style="display:none;background:rgba(0,0,0,.3);border-radius:6px;padding:1px 6px;font-size:10px;letter-spacing:0;">TEST</span></span>
      <span id="hm-ps-time" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(0,0,0,.25);border-radius:999px;padding:3px 10px;display:inline-flex;align-items:center;gap:5px;font-variant-numeric:tabular-nums;"></span>
    </div>
    <div style="position:relative;flex:1;min-height:0;">
      <video id="hm-ps-video" autoplay playsinline style="width:100%;height:100%;object-fit:cover;background:#000;display:block;"></video>
      <div id="hm-ps-welcome" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;pointer-events:none;z-index:4;">
        <span style="background:rgba(11,6,16,.72);border:1px solid rgba(230,184,255,.45);color:#fff;font-weight:800;font-size:16px;padding:12px 20px;border-radius:16px;text-align:center;">💎 ${tr('Bienvenue en private show', 'Welcome to your private show')}</span>
      </div>
      <div id="hm-ps-extend-banner" style="display:none;position:absolute;left:10px;right:10px;top:10px;z-index:5;background:rgba(11,6,16,.85);border:1px solid rgba(230,184,255,.45);border-radius:14px;padding:10px 12px;color:#fff;font-size:12.5px;font-weight:600;flex-direction:column;align-items:center;gap:8px;text-align:center;"></div>
      <video id="hm-ps-member-cam" autoplay playsinline muted style="display:none;position:absolute;left:10px;bottom:10px;width:clamp(110px,24%,220px);height:auto;aspect-ratio:1/1;border-radius:12px;object-fit:cover;background:#000;border:1px solid rgba(255,255,255,.35);z-index:3;"></video>
      <button type="button" id="hm-ps-speaker-btn" aria-label="${tr('Activer/couper le son', 'Toggle sound')}" style="display:none;position:absolute;right:10px;bottom:10px;width:34px;height:34px;border-radius:50%;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);color:#fff;align-items:center;justify-content:center;cursor:pointer;z-index:3;">${HM_ICON_SPEAKER_OFF}</button>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 10px;background:#140a1c;border-top:1px solid rgba(230,184,255,.2);flex-shrink:0;">
      <span id="hm-ps-counter" style="color:#f6dfa0;font-size:11.5px;font-weight:700;"></span>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <button type="button" id="hm-ps-tip-btn" style="${pill}background:linear-gradient(135deg,#F0B94A,#E85A9B);border:none;color:#fff;">${HM_ICON_COIN} ${tr('Tip privé', 'Private tip')}</button>
        <button type="button" id="hm-ps-extend-btn" style="${pill}background:rgba(230,184,255,.12);border:1px solid rgba(230,184,255,.45);color:#E6B8FF;"></button>
        <button type="button" id="hm-ps-cam-btn" aria-label="${tr('Activer ma caméra', 'Turn on my camera')}" style="${pill}background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);color:#fff;">${HM_ICON_CAM_OFF}<span>${tr('Ma caméra', 'My camera')}</span></button>
        <button type="button" id="hm-ps-report-btn" style="${pill}display:flex;background:none;border:1px solid rgba(255,120,120,.5);color:#ffb3b3;">🚩 ${tr('Signaler', 'Report')}</button>
        <button type="button" id="hm-ps-stop-btn" style="${pill}display:flex;background:none;border:1px solid rgba(255,255,255,.35);color:#fff;">${tr('Arrêter', 'Stop')}</button>
        <button type="button" id="hm-ps-end-btn" style="display:none;"></button>
      </div>
    </div>
  `;
  (host || document.body).appendChild(wrap);
  document.getElementById('hm-ps-stop-btn').onclick = hmPsConfirmStop;
  document.getElementById('hm-ps-report-btn').onclick = hmPsOpenReport;
}
/* Affiche le panneau (role = 'member' | 'creator') et agrandit la zone vidéo. */
function hmPsShowPanel(){
  const overlay = document.getElementById('hm-ps-overlay');
  if(!overlay) return;
  overlay.style.display = 'flex';
  const host = document.getElementById('hm-live-video-wrap');
  if(host && overlay.parentElement === host){
    host.dataset.psPrevMinHeight = host.style.minHeight || '';
    host.style.minHeight = '48vh';
  }
  // Coupe le son du live public pendant le show privé (sinon on entend la
  // créatrice deux fois, en décalé) ; il est rétabli à la fin du show.
  const liveVideo = document.getElementById('hm-live-video');
  if(liveVideo && overlay.dataset.liveWasMuted === undefined){ overlay.dataset.liveWasMuted = liveVideo.muted ? '1' : '0'; liveVideo.muted = true; }
  const welcome = document.getElementById('hm-ps-welcome');
  if(welcome){ welcome.style.display = 'flex'; setTimeout(() => { welcome.style.display = 'none'; }, 3500); }
  if(hmPsUiTimer) clearInterval(hmPsUiTimer);
  hmPsUiTimer = setInterval(hmPsRenderTime, 1000);
  hmPsRender();
}
function hmPsHidePanel(){
  const overlay = document.getElementById('hm-ps-overlay');
  if(overlay){
    overlay.style.display = 'none';
    const liveVideo = document.getElementById('hm-live-video');
    if(liveVideo && overlay.dataset.liveWasMuted !== undefined){ liveVideo.muted = overlay.dataset.liveWasMuted === '1'; delete overlay.dataset.liveWasMuted; }
  }
  const host = document.getElementById('hm-live-video-wrap');
  if(host && host.dataset.psPrevMinHeight !== undefined){ host.style.minHeight = host.dataset.psPrevMinHeight; delete host.dataset.psPrevMinHeight; }
  ['hm-ps-tip-btn', 'hm-ps-extend-btn', 'hm-ps-cam-btn', 'hm-ps-extend-banner'].forEach(id => { const b = document.getElementById(id); if(b) b.style.display = 'none'; });
  if(hmPsUiTimer){ clearInterval(hmPsUiTimer); hmPsUiTimer = null; }
  window.removeEventListener('beforeunload', hmPsBeforeUnload);
  hmPsState = null;
}
/* Met à jour le temps restant, les compteurs et le bouton "Prolonger". */
function hmPsFormatLeft(ms){
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60), sec = total % 60;
  return `${m}:${String(sec).padStart(2, '0')}`;
}
function hmPsRemainingMs(){
  return (hmPsState && typeof hmPsState.endsAt === 'number') ? (hmPsState.endsAt - Date.now()) : 0;
}
/* Temps restant seulement (appelé chaque seconde). */
function hmPsRenderTime(){
  const timeEl = document.getElementById('hm-ps-time');
  if(!timeEl || !hmPsState) return;
  timeEl.innerHTML = typeof hmPsState.endsAt === 'number'
    ? `${HM_ICON_CLOCK} ${hmPsFormatLeft(hmPsRemainingMs())}`
    : `${HM_ICON_CLOCK} –`;
}
async function hmPsRender(){
  const st = hmPsState;
  if(!st) return;
  hmPsRenderTime();
  const testTag = document.getElementById('hm-ps-test-tag');
  if(testTag) testTag.style.display = st.testMode ? 'inline' : 'none';
  const counterEl = document.getElementById('hm-ps-counter');
  const extendBtn = document.getElementById('hm-ps-extend-btn');
  const testSuffix = st.testMode ? ' (TEST)' : '';
  if(st.role === 'member'){
    if(extendBtn && st.duration){
      extendBtn.style.display = 'flex';
      extendBtn.disabled = !!st.extendPendingId;
      extendBtn.style.opacity = st.extendPendingId ? '.65' : '1';
      extendBtn.textContent = st.extendPendingId
        ? tr('Demande envoyée…', 'Request sent…')
        : tr(`+ ${st.duration} min`, `+ ${st.duration} min`);
      extendBtn.onclick = () => { if(st.onExtend) st.onExtend(); };
    }
    if(counterEl){
      let balance = null;
      try{ balance = await getMemberTokenBalance(); }catch(e){}
      counterEl.innerHTML = `<span style="display:inline-flex;align-items:center;gap:4px;">${HM_ICON_COIN} ${tr('Solde', 'Balance')} : ${balance === null ? '–' : balance} · ${tr('Payé', 'Paid')} : ${st.spent}${testSuffix}</span>`;
    }
  } else if(counterEl){
    counterEl.innerHTML = `<span style="display:inline-flex;align-items:center;gap:4px;">${HM_ICON_COIN} ${tr('Gagné pendant ce show', 'Earned this show')} : ${st.spent}${testSuffix}</span>`;
  }
}
/* ----- Signalement pendant le show privé (membre ET créatrice) -----
   Envoyé dans content_reports (panneau admin "Signalements") avec tout le
   contexte du show, pour pouvoir trancher un litige. ----- */
const HM_PS_REPORT_REASONS = [
  { key: 'not_as_described', fr: 'Show non conforme à la description', en: 'Show not as described' },
  { key: 'no_show', fr: 'Absente / caméra coupée / partie sans raison', en: 'Absent / camera off / left without reason' },
  { key: 'rude', fr: 'Comportement irrespectueux ou insultes', en: 'Disrespectful behaviour or insults' },
  { key: 'minor_or_illegal', fr: 'Contenu illégal ou suspicion de mineur', en: 'Illegal content or suspected minor' },
  { key: 'payment', fr: 'Problème de paiement / de tokens', en: 'Payment / token issue' },
  { key: 'other', fr: 'Autre', en: 'Other' }
];
function hmPsOpenReport(){
  const st = hmPsState;
  if(!st) return;
  document.querySelectorAll('.hm-ps-confirm').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-ps-confirm';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;';
  const who = st.role === 'member' ? tr('la créatrice', 'the creator') : tr('le membre', 'the member');
  bd.innerHTML = `
    <div style="width:100%;max-width:360px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(255,120,120,.35);border-radius:18px;padding:20px;color:#fff;">
      <div style="font-size:15px;font-weight:800;margin-bottom:6px;text-align:center;">🚩 ${tr(`Signaler ${who}`, `Report ${who}`)}</div>
      <p style="font-size:12px;color:#d9c9e6;margin:0 0 12px;text-align:center;">${tr("L'équipe HoneymoonCherry examinera ce show (durée, tokens, messages).", 'The HoneymoonCherry team will review this show (duration, tokens, messages).')}</p>
      <select class="hm-ps-report-reason" style="width:100%;box-sizing:border-box;background:#120a18;color:#fff;border:1px solid rgba(230,184,255,.35);border-radius:12px;padding:10px;font-size:13px;margin-bottom:10px;">
        ${HM_PS_REPORT_REASONS.map(r => `<option value="${r.key}">${tr(r.fr, r.en)}</option>`).join('')}
      </select>
      <textarea class="hm-ps-report-text" maxlength="500" rows="3" placeholder="${tr('Explique ce qui s\'est passé (facultatif)', 'Explain what happened (optional)')}" style="width:100%;box-sizing:border-box;background:#120a18;color:#fff;border:1px solid rgba(230,184,255,.35);border-radius:12px;padding:10px;font-size:13px;resize:vertical;margin-bottom:12px;"></textarea>
      <button type="button" class="hm-ps-report-send" style="width:100%;margin-bottom:8px;padding:11px;border:none;border-radius:12px;background:linear-gradient(90deg,#E0455A,#E63FA8);color:#fff;font-weight:800;cursor:pointer;">${tr('Envoyer le signalement', 'Send report')}</button>
      <button type="button" class="hm-ps-report-cancel" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Annuler', 'Cancel')}</button>
    </div>`;
  document.body.appendChild(bd);
  bd.querySelector('.hm-ps-report-cancel').onclick = () => bd.remove();
  bd.querySelector('.hm-ps-report-send').onclick = async () => {
    const btn = bd.querySelector('.hm-ps-report-send');
    btn.disabled = true;
    const isMember = st.role === 'member';
    const memberUid = isMember ? st.memberUid : st.memberUid;
    const reporterUid = isMember
      ? (memberAuth && memberAuth.currentUser ? memberAuth.currentUser.uid : '')
      : (auth && auth.currentUser ? auth.currentUser.uid : '');
    try{
      await (isMember ? memberDb : db).collection('content_reports').add({
        type: 'private_show',
        reporterRole: st.role,
        reportedRole: isMember ? 'creator' : 'member',
        reportedBy: reporterUid,
        creatorId: st.creatorId || '',
        memberUid: memberUid || '',
        requestId: memberUid || '',
        reason: bd.querySelector('.hm-ps-report-reason').value,
        details: bd.querySelector('.hm-ps-report-text').value.trim().slice(0, 500),
        showInfo: {
          tokensPaid: st.spent || 0,
          pricePerMinute: st.price || null,
          remainingSeconds: Math.round(hmPsRemainingMs() / 1000),
          testMode: !!st.testMode
        },
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      if(typeof hmTicketFromReport === 'function') hmTicketFromReport({
        role: isMember ? 'member' : 'creator',
        reason: bd.querySelector('.hm-ps-report-reason').value,
        subject: tr('Show privé', 'Private show'),
        text: bd.querySelector('.hm-ps-report-text').value.trim().slice(0, 500) || tr('Signalement pendant un show privé.', 'Report during a private show.'),
        target: { name: isMember ? ((document.getElementById('hm-live-model-name') || {}).textContent || '') : (st.memberName || ''), id: isMember ? (st.creatorId || '') : (memberUid || ''), role: isMember ? 'creator' : 'member' },
        context: { type: 'private_show', creatorId: st.creatorId || '', memberUid: memberUid || '', showInfo: { tokensPaid: st.spent || 0, pricePerMinute: st.price || null, remainingSeconds: Math.round(hmPsRemainingMs() / 1000), testMode: !!st.testMode } }
      });
      bd.remove();
      toast(tr('Signalement envoyé. Merci, l\'équipe va l\'examiner.', 'Report sent. Thank you, the team will review it.'));
    }catch(e){
      console.error('private show report error', e);
      btn.disabled = false;
      toast(tr('Erreur lors du signalement.', 'Error while reporting.'));
    }
  };
}
/* Petite notification "de la part de l'équipe HoneymoonCherry" (côté créatrice),
   affichée quelques secondes en haut de l'écran. */
function hmPsTeamNotice(text){
  document.querySelectorAll('.hm-ps-team-notice').forEach(p => p.remove());
  const n = document.createElement('div');
  n.className = 'hm-ps-team-notice';
  n.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:10095;width:calc(100% - 32px);max-width:360px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(230,184,255,.4);border-radius:14px;padding:12px 14px;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.45);';
  n.innerHTML = `<div style="font-size:10.5px;font-weight:800;color:#E6B8FF;text-transform:uppercase;letter-spacing:.04em;margin-bottom:3px;">${tr("L'équipe HoneymoonCherry", 'The HoneymoonCherry team')}</div><div style="font-size:13px;line-height:1.4;">${escText(text)}</div>`;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 6000);
}
/* Côté créatrice : fenêtre bien visible quand le show privé se termine
   (surtout quand le membre arrête avant la fin). */
function hmPsCreatorEndNotice(text){
  if(typeof playPrivateShowNotifSound === 'function'){ try{ playPrivateShowNotifSound(); }catch(e){} }
  document.querySelectorAll('.hm-ps-end-notice').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-ps-end-notice';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
  bd.innerHTML = `
    <div style="width:100%;max-width:340px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(230,184,255,.3);border-radius:18px;padding:20px;text-align:center;color:#fff;">
      <div style="font-size:15px;font-weight:800;margin-bottom:8px;">${tr('Show privé terminé', 'Private show ended')}</div>
      <p style="font-size:13px;color:#d9c9e6;margin:0 0 16px;">${escText(text)}</p>
      <button type="button" class="hm-ps-end-notice-ok" style="width:100%;padding:11px;border:none;border-radius:12px;background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;font-weight:800;cursor:pointer;">${tr('Retour au live', 'Back to the live')}</button>
    </div>`;
  document.body.appendChild(bd);
  bd.querySelector('.hm-ps-end-notice-ok').onclick = () => bd.remove();
}
/* Bouton "Arrêter" : si du temps reste, on le dit et on propose de continuer. */
function hmPsConfirmStop(){
  const st = hmPsState;
  const doStop = () => { const endBtn = document.getElementById('hm-ps-end-btn'); if(endBtn && endBtn.onclick) endBtn.onclick(); };
  if(st && st.role === 'creator' && hmPsRemainingMs() > 0){ hmPsAskCreatorLeaveReason(doStop); return; }
  if(!st || hmPsRemainingMs() <= 0){ doStop(); return; }
  document.querySelectorAll('.hm-ps-confirm').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-ps-confirm';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
  bd.innerHTML = `
    <div style="width:100%;max-width:340px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(230,184,255,.3);border-radius:18px;padding:20px;text-align:center;color:#fff;">
      <div style="font-size:15px;font-weight:800;margin-bottom:8px;">💎 ${tr('Arrêter le private show ?', 'Stop the private show?')}</div>
      <p style="font-size:13px;color:#d9c9e6;margin:0 0 16px;">${tr(`Il reste encore ${hmPsFormatLeft(hmPsRemainingMs())}. Ce temps est déjà réglé et ne sera pas remboursé si tu quittes maintenant.`, `There is still ${hmPsFormatLeft(hmPsRemainingMs())} left. This time is already paid and won't be refunded if you leave now.`)}</p>
      <button type="button" class="hm-ps-confirm-continue" style="width:100%;margin-bottom:8px;padding:11px;border:none;border-radius:12px;background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;font-weight:800;cursor:pointer;">${tr('Continuer le private show', 'Continue the private show')}</button>
      <button type="button" class="hm-ps-confirm-stop" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Arrêter maintenant', 'Stop now')}</button>
    </div>`;
  document.body.appendChild(bd);
  bd.querySelector('.hm-ps-confirm-continue').onclick = () => bd.remove();
  bd.querySelector('.hm-ps-confirm-stop').onclick = () => { bd.remove(); doStop(); };
}
/* CRÉATRICE : elle ne peut pas quitter un show privé en cours (bouton Arrêter,
   croix du live, bouton Arrêter le live) sans écrire une raison. La raison est
   envoyée au membre dans leur conversation, puis le show se termine. */
function hmPsAskCreatorLeaveReason(onConfirmed){
  const st = hmPsState;
  document.querySelectorAll('.hm-ps-confirm').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-ps-confirm';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;';
  bd.innerHTML = `
    <div style="width:100%;max-width:360px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(230,184,255,.3);border-radius:18px;padding:20px;color:#fff;">
      <div style="font-size:15px;font-weight:800;margin-bottom:6px;text-align:center;">💎 ${tr('Quitter le show privé ?', 'Leave the private show?')}</div>
      <p style="font-size:12.5px;color:#d9c9e6;margin:0 0 12px;text-align:center;">${tr(`Il reste ${hmPsFormatLeft(hmPsRemainingMs())}. Écris la raison à ${escText((st && st.memberName) || 'ton membre')} : elle lui sera envoyée en message.`, `There is ${hmPsFormatLeft(hmPsRemainingMs())} left. Write the reason to ${escText((st && st.memberName) || 'your member')}: it will be sent to them as a message.`)}</p>
      <textarea class="hm-ps-reason" maxlength="300" rows="3" placeholder="${tr('Ex. : problème de connexion, je dois m\'absenter…', 'E.g. connection issue, I have to step away…')}" style="width:100%;box-sizing:border-box;background:#120a18;color:#fff;border:1px solid rgba(230,184,255,.35);border-radius:12px;padding:10px;font-size:13px;resize:vertical;margin-bottom:12px;"></textarea>
      <button type="button" class="hm-ps-reason-send" style="width:100%;margin-bottom:8px;padding:11px;border:none;border-radius:12px;background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;font-weight:800;cursor:pointer;">${tr('Envoyer la raison et quitter', 'Send reason and leave')}</button>
      <button type="button" class="hm-ps-reason-stay" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Rester dans le show', 'Stay in the show')}</button>
    </div>`;
  document.body.appendChild(bd);
  const ta = bd.querySelector('.hm-ps-reason');
  ta.focus();
  bd.querySelector('.hm-ps-reason-stay').onclick = () => bd.remove();
  bd.querySelector('.hm-ps-reason-send').onclick = async () => {
    const reason = ta.value.trim();
    if(reason.length < 3){ toast(tr('Écris une raison pour ton membre.', 'Write a reason for your member.')); ta.focus(); return; }
    const btn = bd.querySelector('.hm-ps-reason-send');
    btn.disabled = true;
    try{
      if(st && st.creatorId && st.memberUid){
        const convRef = db.collection('profiles').doc(st.creatorId).collection('conversations').doc(st.memberUid);
        const text = tr('🚪 Show privé arrêté par la créatrice — raison : ', '🚪 Private show stopped by the creator — reason: ') + reason;
        await convRef.collection('messages').add({ senderType: 'creator', text: text.slice(0, 1000), showPrive: true, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        await convRef.set({ lastMessageText: text.slice(0, 120), lastMessageAt: firebase.firestore.FieldValue.serverTimestamp(), lastSenderType: 'creator', memberUnreadCount: firebase.firestore.FieldValue.increment(1) }, { merge: true });
        if(hmPrivateShowActiveReqRef) await hmPrivateShowActiveReqRef.set({ creatorLeaveReason: reason.slice(0, 300) }, { merge: true });
      }
    }catch(e){ console.error('leave reason send error', e); }
    bd.remove();
    onConfirmed();
  };
}
/* Fermeture de l'onglet pendant un show privé côté créatrice : le navigateur
   affiche son avertissement standard (on ne peut pas faire plus). */
function hmPsBeforeUnload(e){
  if(hmPsState && ((hmPsState.role === 'creator' && hmPrivateShowActiveReqRef) || (hmPsState.role === 'member' && hmPrivateShowTimer))){ e.preventDefault(); e.returnValue = ''; return ''; }
}
/* ----- Bouton Tip pendant le show privé : montants préréglés, même mécanique
   que les tips du live public (jetons dépensés + comptabilisés pour le statut
   Roi/classements), mais annoncé directement dans le chat privé du show plutôt
   que diffusé à tout le monde (ça reste privé, entre elle et ce membre). ----- */
function wirePrivateShowTipButton(creatorId, memberUid){
  const btn = document.getElementById('hm-ps-tip-btn');
  if(!btn) return;
  btn.style.display = 'flex';
  btn.onclick = async () => {
    document.querySelectorAll('.ps-tip-popup').forEach(p => p.remove());
    // Tiroir (bottom-sheet) : curseur 1 à 100 + montants rapides + solde global.
    const popup = document.createElement('div');
    popup.className = 'ps-tip-popup';
    popup.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;';
    popup.innerHTML = `
      <div style="width:100%;max-width:440px;background:#1c1c1f;border-radius:20px 20px 0 0;padding:16px 18px 22px;box-sizing:border-box;">
        <div style="width:40px;height:4px;border-radius:2px;background:#3a3a40;margin:0 auto 12px;"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-weight:800;font-size:15px;color:#fff;">${HM_ICON_COIN} ${tr('Tip privé', 'Private tip')}</span>
          <span style="font-size:12px;color:#F0B94A;font-weight:700;">${tr('Solde', 'Balance')} : <span id="ps-tip-balance">…</span> 🪙</span>
        </div>
        <div style="text-align:center;font-size:34px;font-weight:800;color:#fff;margin:4px 0 8px;"><span id="ps-tip-readout">10</span> <span style="font-size:15px;color:#b9b9c2;">tokens</span></div>
        <input type="range" id="ps-tip-slider" min="1" max="100" step="1" value="10" style="width:100%;accent-color:#E85A9B;margin-bottom:12px;">
        <div style="display:flex;gap:8px;margin-bottom:14px;">
          ${[5, 10, 25, 50, 100].map(v => `<button type="button" class="ps-tip-chip" data-v="${v}" style="flex:1;background:#2a2a2e;color:#fff;border:1px solid #3a3a40;border-radius:12px;padding:8px 0;font-size:13px;font-weight:700;cursor:pointer;">${v}</button>`).join('')}
        </div>
        <input type="hidden" id="ps-tip-amount-input" value="10">
        <button type="button" id="ps-tip-send-btn" style="width:100%;background:linear-gradient(135deg,#F0B94A,#E85A9B);color:#fff;border:none;border-radius:14px;padding:13px;font-size:14px;font-weight:800;cursor:pointer;">${tr('Envoyer', 'Send')} 🪙</button>
      </div>`;
    document.body.appendChild(popup);
    const amountInput = popup.querySelector('#ps-tip-amount-input');
    const slider = popup.querySelector('#ps-tip-slider');
    const readout = popup.querySelector('#ps-tip-readout');
    const setAmount = (v) => { v = Math.max(1, Math.min(100, Math.round(v) || 1)); slider.value = v; amountInput.value = v; readout.textContent = v; };
    slider.oninput = () => setAmount(slider.value);
    popup.querySelectorAll('.ps-tip-chip').forEach(c => { c.onclick = () => setAmount(Number(c.dataset.v)); });
    popup.addEventListener('click', (e) => { if(e.target === popup) popup.remove(); });
    getMemberTokenBalance().then(b => { const el = popup.querySelector('#ps-tip-balance'); if(el) el.textContent = b; }).catch(() => {});
    popup.querySelector('#ps-tip-send-btn').onclick = async () => {
      const amount = Math.round(parseFloat(amountInput.value));
      if(!amount || amount < HM_TIP_MIN){ toast(tr('Entre un montant valide.', 'Enter a valid amount.')); return; }
      if(amount > HM_TIP_MAX){ toast(tr(`Maximum ${HM_TIP_MAX} tokens par tip.`, `Maximum ${HM_TIP_MAX} tokens per tip.`)); return; }
      popup.remove();
      const isTest = !!(hmPsState && hmPsState.testMode);
      const hideAmount = await getMemberHideTipAmountPref();
      const myName = await getMemberOwnUsername();
      if(isTest){
        // Mode TEST : aucun token prélevé, mais le tip est compté et annoncé
        // comme en réel (marqué TEST) pour valider tout le parcours.
        if(hmPsState && hmPsState.addSpent) hmPsState.addSpent(amount);
      } else {
        // Réel : tokens débités du membre, crédités à la créatrice en "en attente"
        // (liveTokensPending, réglés chaque semaine) via persistTip.
        const r = await hmServerTip(creatorId, amount, 'private', myName, hideAmount);
        if(!r.ok){ toast(hmTokensFailToast(r)); if(r.status === 402) openTokenPackModal(creatorId); return; }
        refreshKingStatus(creatorId);
        if(typeof creditMemberUxdFromTokens === 'function') creditMemberUxdFromTokens(amount);
        if(hmPsState && hmPsState.addSpent) hmPsState.addSpent(amount);
      }
      const convRef = memberDb.collection('profiles').doc(creatorId).collection('conversations').doc(memberUid);
      convRef.collection('messages').add({
        senderType: 'member', tip: true, tipAmountHidden: !!hideAmount,
        text: (hideAmount ? `🪙 ${tr('a envoyé un tip', 'sent a tip')}` : `🪙 ${tr('a tippé', 'tipped')} ${amount}`) + (isTest ? ' (TEST)' : ''),
        showPrive: true, createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(e => console.error('ps tip message error', e));
      convRef.set({
        lastMessageText: '🪙 tip', lastMessageAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastSenderType: 'member', creatorUnreadCount: firebase.firestore.FieldValue.increment(1)
      }, { merge: true }).catch(() => {});
      toast(tr('Tip envoyé !', 'Tip sent!'));
    };
  };
}
/* ----- Caméra optionnelle du membre pendant le show privé : à lui de décider
   de l'ouvrir ou de la laisser fermée (jamais automatique). ----- */
function wirePrivateShowMemberCamButton(room){
  const btn = document.getElementById('hm-ps-cam-btn');
  if(!btn) return;
  btn.style.display = 'flex';
  let camOn = false;
  const sync = () => {
    btn.style.background = camOn ? 'linear-gradient(135deg,#7B3FF2,#E63FA8)' : 'rgba(0,0,0,.55)';
    btn.innerHTML = `${camOn ? HM_ICON_CAM_ON : HM_ICON_CAM_OFF}<span>${camOn ? tr('Caméra activée', 'Camera on') : tr('Ma caméra', 'My camera')}</span>`;
  };
  sync();
  const camErrorMessage = (e) => {
    const name = (e && e.name) || '';
    const msg = String((e && e.message) || '').toLowerCase();
    if(name === 'NotAllowedError' || name === 'SecurityError') return tr("Accès à la caméra refusé. Autorise la caméra pour ce site (icône 🔒 à gauche de l'adresse), puis réessaie.", 'Camera access denied. Allow the camera for this site (🔒 icon left of the address bar), then try again.');
    if(name === 'NotFoundError' || name === 'OverconstrainedError') return tr('Aucune caméra trouvée sur cet appareil.', 'No camera found on this device.');
    if(name === 'NotReadableError' || name === 'AbortError') return tr('La caméra est déjà utilisée par une autre application. Ferme-la puis réessaie.', 'The camera is already used by another app. Close it and try again.');
    if(msg.includes('permission') || msg.includes('publish')) return tr("La caméra marche, mais le serveur du live n'autorise pas encore l'envoi de ta vidéo.", "Your camera works, but the live server doesn't allow sending your video yet.");
    return tr("Impossible d'activer la caméra pour le moment.", 'Could not turn on the camera right now.');
  };
  const turnOn = async () => {
    try{
      await room.localParticipant.setCameraEnabled(true); // le navigateur demande l'autorisation ici
      camOn = true;
      toast(tr('Ta caméra est activée — la créatrice peut te voir.', 'Your camera is on — the creator can see you.'));
    }catch(e){
      console.error('member cam toggle error', e);
      camOn = false;
      try{ await room.localParticipant.setCameraEnabled(false); }catch(_){}
      toast(camErrorMessage(e));
    }
    sync();
  };
  btn.onclick = async () => {
    if(camOn){
      try{ await room.localParticipant.setCameraEnabled(false); }catch(e){ console.error('member cam off error', e); }
      camOn = false; sync();
      toast(tr('Ta caméra est coupée.', 'Your camera is off.'));
      return;
    }
    // Accord explicite du membre AVANT d'ouvrir la caméra (jamais automatique).
    document.querySelectorAll('.hm-ps-confirm').forEach(p => p.remove());
    const bd = document.createElement('div');
    bd.className = 'hm-ps-confirm';
    bd.style.cssText = 'position:fixed;inset:0;z-index:10090;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
    bd.innerHTML = `
      <div style="width:100%;max-width:340px;background:linear-gradient(160deg,#1b1023,#2b0f22);border:1px solid rgba(230,184,255,.3);border-radius:18px;padding:20px;text-align:center;color:#fff;">
        <div style="display:flex;justify-content:center;margin-bottom:8px;color:#E6B8FF;transform:scale(1.8);">${HM_ICON_CAM_ON}</div>
        <div style="font-size:15px;font-weight:800;margin:10px 0 8px;">${tr('Activer ta caméra ?', 'Turn on your camera?')}</div>
        <p style="font-size:13px;color:#d9c9e6;margin:0 0 16px;">${tr("La créatrice pourra te voir pendant ce show privé. Ton navigateur va te demander l'autorisation d'utiliser ta caméra. Tu peux la couper à tout moment.", 'The creator will be able to see you during this private show. Your browser will ask for permission to use your camera. You can turn it off at any time.')}</p>
        <button type="button" class="hm-cam-yes" style="width:100%;margin-bottom:8px;padding:11px;border:none;border-radius:12px;background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;font-weight:800;cursor:pointer;">${tr('Oui, activer', 'Yes, turn it on')}</button>
        <button type="button" class="hm-cam-no" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Annuler', 'Cancel')}</button>
      </div>`;
    document.body.appendChild(bd);
    bd.querySelector('.hm-cam-no').onclick = () => bd.remove();
    bd.querySelector('.hm-cam-yes').onclick = () => { bd.remove(); turnOn(); };
  };
}
/* Réutilise les pistes caméra/micro du live public pour la salle privée.
   Si le live public n'a pas de caméra (cas rare), on ouvre la caméra normalement. */
let hmPsPausedPublicPubs = [];
async function hmPsPublishSharedTracks(privRoom){
  const LK = window.LivekitClient;
  const pubLp = hmLiveRoom && hmLiveRoom.localParticipant;
  const camPub = pubLp && pubLp.getTrackPublication ? pubLp.getTrackPublication(LK.Track.Source.Camera) : null;
  const micPub = pubLp && pubLp.getTrackPublication ? pubLp.getTrackPublication(LK.Track.Source.Microphone) : null;
  const camTrack = camPub && camPub.track && camPub.track.mediaStreamTrack;
  const micTrack = micPub && micPub.track && micPub.track.mediaStreamTrack;
  if(camTrack && camTrack.readyState === 'live'){
    await privRoom.localParticipant.publishTrack(camTrack.clone(), { source: LK.Track.Source.Camera });
  } else {
    await privRoom.localParticipant.setCameraEnabled(true);
  }
  if(micTrack && micTrack.readyState === 'live'){
    await privRoom.localParticipant.publishTrack(micTrack.clone(), { source: LK.Track.Source.Microphone });
  } else {
    await privRoom.localParticipant.setMicrophoneEnabled(true);
  }
  // Pause du live public pendant le show privé (la copie privée continue, elle).
  hmPsPausedPublicPubs = [];
  for(const p of [camPub, micPub]){
    if(p && p.track && !p.isMuted){
      try{ await p.mute(); hmPsPausedPublicPubs.push(p); }catch(e){ console.error('pause public live error', e); }
    }
  }
}
/* Fin du show privé côté créatrice : on relance le live public. */
async function hmPsResumePublicLive(){
  const pubs = hmPsPausedPublicPubs;
  hmPsPausedPublicPubs = [];
  for(const p of pubs){ try{ await p.unmute(); }catch(e){ console.error('resume public live error', e); } }
}
async function joinPrivateShowAsStreamer(creatorId, memberUid){
  ensurePrivateShowOverlayDom();
  try{
    await loadLivekitSdk();
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch(LIVE_API_BASE + '/api/token/streamer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      body: JSON.stringify({ room: privateShowRoomName(creatorId, memberUid) })
    });
    if(!res.ok) throw new Error('private_show_token_failed');
    const data = await res.json();
    const room = new window.LivekitClient.Room();
    hmPrivateShowRoom = room;
    const memberCamEl = document.getElementById('hm-ps-member-cam');
    room.on(window.LivekitClient.RoomEvent.TrackSubscribed, (track) => {
      // Caméra du membre : optionnelle, affichée en petit incrust si elle est activée.
      if(!memberCamEl) return;
      if(track.kind === 'video'){ track.attach(memberCamEl); memberCamEl.style.display = 'block'; }
      else if(track.kind === 'audio'){ track.attach(memberCamEl); }
    });
    room.on(window.LivekitClient.RoomEvent.TrackUnsubscribed, (track) => {
      if(track.kind === 'video' && memberCamEl) memberCamEl.style.display = 'none';
    });
    // Le membre coupe / rallume sa caméra : on cache l'incrust et on prévient la créatrice.
    room.on(window.LivekitClient.RoomEvent.TrackMuted, (pub, participant) => {
      if(!participant || participant.isLocal || pub.kind !== 'video') return;
      if(memberCamEl) memberCamEl.style.display = 'none';
      hmPsTeamNotice(tr('Le membre a éteint sa caméra, mais le show continue 😊', 'The member turned off their camera, but the show goes on 😊'));
    });
    room.on(window.LivekitClient.RoomEvent.TrackUnmuted, (pub, participant) => {
      if(!participant || participant.isLocal || pub.kind !== 'video') return;
      if(memberCamEl && pub.track){ pub.track.attach(memberCamEl); memberCamEl.style.display = 'block'; }
    });
    await room.connect(LIVEKIT_WS_URL, data.token);
    // AVANT : la caméra était ouverte une 2e fois pour la salle privée (en plus du
    // live public) → deux captures + deux envois en même temps = image qui se
    // coupe/revient et gros décalage. MAINTENANT : on réutilise la caméra et le
    // micro déjà ouverts pour le live (copie de la même piste), et on met le live
    // public en pause pendant le show privé (une seule vidéo envoyée).
    await hmPsPublishSharedTracks(room);
    const overlay = document.getElementById('hm-ps-overlay');
    const video = document.getElementById('hm-ps-video');
    video.muted = true; // aperçu de son propre flux, pas de larsen
    const psSpeakerBtn = document.getElementById('hm-ps-speaker-btn');
    if(psSpeakerBtn) psSpeakerBtn.style.display = 'none'; // pas de bouton son sur son propre aperçu (côté créatrice)
    const pub = Array.from(room.localParticipant.videoTrackPublications.values())[0];
    if(pub && pub.track) pub.track.attach(video);
    hmPsShowPanel();
    document.getElementById('hm-ps-end-btn').onclick = () => {
      // Corrige le bug où la fin du show côté créatrice ne stoppait pas la
      // facturation du membre : on synchronise le statut Firestore ici.
      if(hmPrivateShowActiveReqRef){
        const endRef = hmPrivateShowActiveReqRef;
        hmPrivateShowActiveReqRef = null;
        const isTest = !!(hmPsState && hmPsState.testMode);
        // En réel : la caisse SERVEUR rembourse d'abord au membre les minutes non
        // utilisées (et les retire des gains), PUIS on marque le show terminé —
        // le membre relit alors le montant remboursé dans sa demande.
        const pay = isTest ? Promise.resolve() : hmTokensApi('private-end-by-creator', { creatorId, memberUid }, auth).catch(() => {});
        pay.then(() => endRef.set({ status: 'ended', endedBy: 'creator' }, { merge: true }).catch(() => {}));
      }
      window.removeEventListener('beforeunload', hmPsBeforeUnload);
      leavePrivateShow();
      closePrivateShowChat();
    };
  }catch(e){ console.error('joinPrivateShowAsStreamer error', e); toast(tr('Impossible de démarrer la vidéo privée — vérifie le backend live.', 'Could not start the private video — check the live backend.')); }
}
async function joinPrivateShowAsViewer(creatorId, memberUid, onEnd){
  ensurePrivateShowOverlayDom();
  if(hmPrivateShowRoom){ try{ hmPrivateShowRoom.disconnect(); }catch(e){} hmPrivateShowRoom = null; }
  try{
    await loadLivekitSdk();
    // Jeton "membre en show privé" (autorise SA caméra, uniquement dans SA salle
    // privée, vérifié côté serveur). Si le serveur ne le propose pas encore, on
    // retombe sur le jeton spectateur : le show marche, sans caméra du membre.
    const roomName = privateShowRoomName(creatorId, memberUid);
    let res = null;
    try{
      if(memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous){
        const idToken = await memberAuth.currentUser.getIdToken();
        res = await fetch(LIVE_API_BASE + '/api/token/member-private', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
          body: JSON.stringify({ room: roomName })
        });
      }
    }catch(e){ res = null; }
    if(!res || !res.ok){
      res = await fetch(LIVE_API_BASE + '/api/token/viewer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ room: roomName })
      });
    }
    if(!res.ok) throw new Error('private_show_token_failed');
    const data = await res.json();
    const room = new window.LivekitClient.Room();
    hmPrivateShowRoom = room;
    const video = document.getElementById('hm-ps-video');
    wireLiveSpeakerButton(video, 'hm-ps-speaker-btn');
    wirePrivateShowTipButton(creatorId, memberUid);
    wirePrivateShowMemberCamButton(room);
    room.on(window.LivekitClient.RoomEvent.TrackSubscribed, (track) => {
      // Brancher aussi la piste audio sur le même élément vidéo (sinon la caméra
      // s'affiche mais aucun son ne sort — c'était le bug : seule la vidéo était attachée).
      if(track.kind === 'video' || track.kind === 'audio') track.attach(video);
    });
    // Protection du membre : si la créatrice quitte la salle privée sans passer
    // par les boutons (onglet fermé, coupure), le show s'arrête et la facturation aussi.
    let creatorGoneTimer = null;
    room.on(window.LivekitClient.RoomEvent.ParticipantDisconnected, () => {
      if(!hmPrivateShowTimer || creatorGoneTimer) return;
      // Micro-coupure possible (réseau) : on laisse 60 s à la créatrice pour revenir.
      creatorGoneTimer = setTimeout(() => {
        creatorGoneTimer = null;
        if(!hmPrivateShowTimer) return;
        if(room.remoteParticipants && room.remoteParticipants.size > 0) return;
        if(hmPsState && hmPsState.role === 'member' && hmPsState.reqRef){
          endPrivateShow(creatorId, hmPsState.reqRef, hmPsState.setBtnState || (() => {}), tr('La créatrice a quitté le show privé.', 'The creator left the private show.'), { by: 'creatorGone' });
        } else { leavePrivateShow(); closePrivateShowChat(); }
      }, 60000);
    });
    room.on(window.LivekitClient.RoomEvent.ParticipantConnected, () => {
      if(creatorGoneTimer){ clearTimeout(creatorGoneTimer); creatorGoneTimer = null; }
    });
    await room.connect(LIVEKIT_WS_URL, data.token);
    hmPsShowPanel();
    document.getElementById('hm-ps-end-btn').onclick = () => { if(onEnd) onEnd(); else { leavePrivateShow(); closePrivateShowChat(); } };
  }catch(e){ console.error('joinPrivateShowAsViewer error', e); toast(tr('Impossible de charger la vidéo privée — vérifie le backend live.', 'Could not load the private video — check the live backend.')); }
}
function leavePrivateShow(){
  if(hmPrivateShowRoom){ try{ hmPrivateShowRoom.disconnect(); }catch(e){} hmPrivateShowRoom = null; }
  hmPsResumePublicLive();
  hmPsHidePanel();
  const video = document.getElementById('hm-ps-video');
  if(video) video.srcObject = null;
  const memberCamEl = document.getElementById('hm-ps-member-cam');
  if(memberCamEl){ memberCamEl.srcObject = null; memberCamEl.style.display = 'none'; }
}
function wirePrivateShowRequestsForCreator(creatorId){
  if(hmPrivateShowRequestsUnsub) hmPrivateShowRequestsUnsub();
  hmPrivateShowRequestsUnsub = db.collection('profiles').doc(creatorId).collection('privateShowRequests')
    .where('status', '==', 'pending')
    .onSnapshot(snap => {
      const banner = document.getElementById('hm-live-status');
      if(!banner) return;
      if(snap.empty){ banner.innerHTML = banner.dataset.defaultText || ''; return; }
      const doc = snap.docs[0];
      const d = doc.data();
      const testTag = '';
      banner.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <span>${escText(tr(`${d.memberName || '?'} demande un show privé (${d.pricePerMinute}/min, ${d.durationMinutes} min)${testTag}.`, `${d.memberName || '?'} requests a private show (${d.pricePerMinute}/min, ${d.durationMinutes} min)${testTag}.`))}</span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="ps-req-accept" style="background:var(--honey);color:#1a1206;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Accepter', 'Accept')}</button>
            <button type="button" id="ps-req-decline" style="background:none;border:1px solid var(--border);color:var(--text-muted);border-radius:999px;padding:6px 16px;font-size:12px;cursor:pointer;">${tr('Refuser', 'Decline')}</button>
          </div>
        </div>`;
      document.getElementById('ps-req-accept').onclick = () => {
        // Mode test supprimé : on remet le profil en réel AVANT d'accepter,
        // sinon la caisse serveur refuserait le paiement (ancien réglage TEST).
        db.collection('profiles').doc(creatorId).set({ privateShowTestMode: false }, { merge: true }).catch(() => {})
          .then(() => doc.ref.set({ status: 'accepted', testMode: false, startedAt: firebase.firestore.FieldValue.serverTimestamp(), spentTokens: 0 }, { merge: true }))
          .catch(e => console.error(e));
        hmPrivateShowActiveReqRef = doc.ref;
        hmPsState = { role: 'creator', endsAt: Date.now() + (d.durationMinutes || 0) * 60000, spent: 0, testMode: false, creatorId, memberUid: doc.id, memberName: d.memberName || '' };
        window.addEventListener('beforeunload', hmPsBeforeUnload);
        // Suit le show en direct : temps restant + tokens gagnés, et ferme le
        // panneau si le membre arrête (ou si son solde est épuisé).
        if(hmPsCreatorUnsub) hmPsCreatorUnsub();
        hmPsCreatorUnsub = doc.ref.onSnapshot(s2 => {
          const x = s2.exists ? s2.data() : {};
          if(x.status === 'ended'){
            if(hmPsCreatorUnsub){ hmPsCreatorUnsub(); hmPsCreatorUnsub = null; }
            if(hmPrivateShowActiveReqRef){
              hmPrivateShowActiveReqRef = null;
              leavePrivateShow();
              closePrivateShowChat();
              const who = d.memberName || tr('Le membre', 'The member');
              const endMsg = x.endedBy === 'member'
                ? tr(`${who} a arrêté le show privé avant la fin. Le temps réservé reste payé.`, `${who} stopped the private show early. The booked time stays paid.`)
                : tr('Le show privé est terminé.', 'The private show has ended.');
              toast(endMsg);
              hmPsCreatorEndNotice(endMsg);
            }
            return;
          }
          if(hmPsState && hmPsState.role === 'creator'){
            if(typeof x.endsAt === 'number') hmPsState.endsAt = x.endsAt;
            if(typeof x.spentTokens === 'number') hmPsState.spent = x.spentTokens;
            hmPsRender();
          }
          const extBanner = document.getElementById('hm-ps-extend-banner');
          const er = x.extendRequest;
          if(extBanner){
            if(er && er.status === 'pending'){
              extBanner.style.display = 'flex';
              extBanner.innerHTML = `
                <span>${escText(tr(`${d.memberName || 'Le membre'} demande + ${er.minutes} min de show privé`, `${d.memberName || 'The member'} asks for + ${er.minutes} min of private show`))}</span>
                <div style="display:flex;gap:8px;">
                  <button type="button" id="hm-ps-ext-accept" style="background:linear-gradient(90deg,#7B3FF2,#E63FA8);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Accepter', 'Accept')}</button>
                  <button type="button" id="hm-ps-ext-decline" style="background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:6px 16px;font-size:12px;cursor:pointer;">${tr('Refuser', 'Decline')}</button>
                </div>`;
              const answer = (status) => {
                extBanner.style.display = 'none';
                const upd = { extendRequest: { id: er.id, minutes: er.minutes, status } };
                // Acceptée : la créatrice ajoute elle-même les minutes à l'heure de fin partagée.
                if(status === 'accepted') upd.endsAt = firebase.firestore.FieldValue.increment((er.minutes || 0) * 60000);
                doc.ref.set(upd, { merge: true }).catch(e => console.error('extend answer error', e));
              };
              document.getElementById('hm-ps-ext-accept').onclick = () => answer('accepted');
              document.getElementById('hm-ps-ext-decline').onclick = () => answer('declined');
            } else {
              extBanner.style.display = 'none';
            }
          }
        }, () => {});
        joinPrivateShowAsStreamer(creatorId, doc.id);
        openPrivateShowChat({ role: 'creator', creatorId, memberUid: doc.id, memberName: d.memberName || '' });
      };
      document.getElementById('ps-req-decline').onclick = () => doc.ref.set({ status: 'declined' }, { merge: true }).catch(e => console.error(e));
    }, err => {
      // Avant : aucune gestion d'erreur → si l'écoute échouait (droits, session
      // créatrice expirée), les demandes n'arrivaient jamais, sans aucun message.
      console.error('private show requests listener error', err);
      toast(tr('Impossible de recevoir les demandes de show privé (reconnecte-toi).', 'Cannot receive private show requests (please log in again).'));
    });
}

/* ----- Chat dédié au show privé : réutilise EXACTEMENT le même fil que la
   messagerie privée classique (mêmes bulles, mêmes messages persistés dans
   profiles/{creatorId}/conversations/{memberUid}/messages) — c'est donc un DM
   normal, strictement privé entre la créatrice et ce membre (personne d'autre
   ne peut le voir), juste marqué "Show privé" pour qu'on le distingue dans
   l'historique. Un son de notification dédié sonne UNIQUEMENT ici, jamais dans
   le chat public. ----- */
let hmPrivateShowChatCtx = null;
function playPrivateShowNotifSound(){
  try{
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if(!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1180, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.3);
  }catch(e){}
}
/* ----- CHAT DU SHOW PRIVÉ (fichier privateshow.js uniquement) -----
   Sa propre fenêtre, en blanc, qui prend TOUTE la colonne du chat pendant le
   show (plus de chat public : c'est un moment à deux). Mêmes messages que le
   DM (profiles/{creatorId}/conversations/{memberUid}/messages, showPrive:true).
   Bouton cadeau "Vibes" : envoie des cœurs animés, vus des deux côtés. ----- */
let hmPsChatUnsub = null;
let hmPsChatLastVibe = 0;
const HM_PS_PINK = '#FF3D8B';
const HM_PS_ICON_GIFT = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF3D8B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-1.5-3-5-3.5-5-1.2C7 8 9.5 8 12 8zM12 8c1.5-3 5-3.5 5-1.2C17 8 14.5 8 12 8z"/></svg>';
const HM_PS_ICON_SMILE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF3D8B" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M8 14.5c1 1.4 2.4 2 4 2s3-.6 4-2"/><circle cx="9" cy="10" r=".6" fill="#FF3D8B"/><circle cx="15" cy="10" r=".6" fill="#FF3D8B"/></svg>';
const HM_PS_ICON_PLANE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>';
const HM_PS_ICON_CROWN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#FF3D8B"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z"/></svg>';
const HM_PS_ICON_CHECKS = '<svg width="18" height="14" viewBox="0 0 26 16" fill="none" stroke="#FF3D8B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 9l4 4 9-11"/><path d="M11 12l1 1 9-11"/></svg>';
const HM_PS_ICON_LOCK_SMALL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF3D8B" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>';
const HM_PS_HEART_SVG = (size, color) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6.5-8 11-8 11z"/></svg>`;
function hmPsChatEnsureStyle(){
  if(document.getElementById('hm-ps-chat-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-ps-chat-style';
  st.textContent = `
    @keyframes hmPsHeartUp{0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),-260px) scale(1.15);opacity:0}}
    @keyframes hmPsGiftPop{0%{transform:scale(1)}40%{transform:scale(1.25) rotate(-8deg)}100%{transform:scale(1)}}
    .hm-ps-heart{position:absolute;pointer-events:none;animation:hmPsHeartUp 1.8s ease-out forwards;z-index:5;}
    .hm-ps-gift-pop{animation:hmPsGiftPop .45s ease;}
    #hm-ps-chat-input::placeholder{color:#B9A7B8;}
    #hm-ps-chat-list::-webkit-scrollbar{width:6px;}
    #hm-ps-chat-list::-webkit-scrollbar-thumb{background:#F7B8D8;border-radius:6px;}
  `;
  document.head.appendChild(st);
}
function hmPsHeartBurst(){
  const box = document.getElementById('hm-ps-chat');
  const gift = document.getElementById('hm-ps-chat-vibes');
  if(!box || !gift) return;
  const br = box.getBoundingClientRect(), gr = gift.getBoundingClientRect();
  const colors = ['#FF3D8B', '#FF6FB5', '#E0338A', '#B06CF0', '#FF8FC6'];
  for(let i = 0; i < 9; i++){
    const h = document.createElement('div');
    h.className = 'hm-ps-heart';
    h.style.left = (gr.left - br.left + gr.width / 2 - 12 + (Math.random() * 30 - 15)) + 'px';
    h.style.top = (gr.top - br.top - 10) + 'px';
    h.style.setProperty('--dx', (Math.random() * 140 - 40) + 'px');
    h.style.animationDelay = (i * 0.09) + 's';
    h.innerHTML = HM_PS_HEART_SVG(16 + Math.round(Math.random() * 14), colors[i % colors.length]);
    box.appendChild(h);
    setTimeout(() => h.remove(), 2200 + i * 90);
  }
}
function hmPsAvatarHtml(url, name){
  const inner = url
    ? `<img src="${escAttr(url)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
    : `<span style="font-weight:800;color:#FF3D8B;font-size:16px;">${escText(((name || '?').trim()[0] || '?').toUpperCase())}</span>`;
  return `<div style="position:relative;width:40px;height:40px;flex-shrink:0;">
    <div style="width:40px;height:40px;border-radius:50%;border:2px solid #FF4FA3;box-shadow:0 0 8px rgba(255,79,163,.35);display:flex;align-items:center;justify-content:center;background:#FFF1F8;overflow:hidden;box-sizing:border-box;">${inner}</div>
    <span style="position:absolute;right:0;bottom:0;width:10px;height:10px;border-radius:50%;background:#22C55E;border:2px solid #fff;"></span>
  </div>`;
}
async function openPrivateShowChat(opts){
  // opts: { role: 'member'|'creator', creatorId, memberUid, memberName? }
  hmPrivateShowChatCtx = { role: opts.role, creatorId: opts.creatorId, memberUid: opts.memberUid };
  if(typeof closeLivePrivateChatPanel === 'function') closeLivePrivateChatPanel();
  hmPsChatEnsureStyle();
  const col = document.getElementById('hm-live-chat-col');
  if(!col) return;
  document.getElementById('hm-ps-chat')?.remove();
  const dbInst = opts.role === 'member' ? memberDb : db;
  const isCreator = opts.role === 'creator';
  const modelNameEl = document.getElementById('hm-live-model-name');
  const creatorName = (modelNameEl && modelNameEl.textContent) || tr('Créatrice', 'Creator');
  const memberName = opts.memberName || tr('Membre', 'Member');
  const otherName = isCreator ? memberName : creatorName;
  const box = document.createElement('div');
  box.id = 'hm-ps-chat';
  box.style.cssText = 'position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;background:#FFFFFF;overflow:hidden;';
  box.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;padding:11px 16px;border-bottom:1px solid #F8D9E9;background:linear-gradient(90deg,#FFF5FA,#FFFFFF);flex-shrink:0;">
      ${HM_PS_ICON_LOCK_SMALL}
      <span style="font-weight:800;font-size:13.5px;color:#E0338A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tr('Show privé avec', 'Private show with')} ${escText(otherName)}</span>
    </div>
    <div id="hm-ps-chat-list" style="flex:1;overflow-y:auto;padding:14px 14px 8px;min-height:0;"></div>
    <div style="padding:8px 10px calc(10px + env(safe-area-inset-bottom));flex-shrink:0;position:relative;">
      <div id="hm-ps-chat-emojis" style="display:none;position:absolute;bottom:72px;right:14px;background:#fff;border:1px solid #F7B8D8;border-radius:16px;padding:8px;box-shadow:0 8px 24px rgba(224,51,138,.18);flex-wrap:wrap;gap:4px;width:224px;z-index:6;"></div>
      <div style="display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #FF6FB5;border-radius:30px;padding:5px 5px 5px 10px;box-shadow:0 0 14px rgba(255,79,163,.22);">
        <button type="button" id="hm-ps-chat-vibes" title="Vibes" style="background:none;border:none;display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;padding:2px 4px;flex-shrink:0;">
          ${HM_PS_ICON_GIFT}<span style="font-size:9px;font-weight:800;color:#FF3D8B;letter-spacing:.03em;">Vibes</span>
        </button>
        <span style="width:1px;align-self:stretch;margin:6px 0;background:#F3C6DD;flex-shrink:0;"></span>
        <input type="text" id="hm-ps-chat-input" maxlength="500" placeholder="${tr('Écris un message…', 'Type a message…')}" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:14.5px;color:#2A1530;padding:10px 4px;">
        <button type="button" id="hm-ps-chat-emoji-btn" style="background:none;border:none;display:flex;cursor:pointer;padding:4px;flex-shrink:0;">${HM_PS_ICON_SMILE}</button>
        <button type="button" id="hm-ps-chat-send" style="width:46px;height:46px;border-radius:50%;border:none;background:linear-gradient(135deg,#FF6FB5,#FF3D8B);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;box-shadow:0 3px 12px rgba(255,61,139,.45);">${HM_PS_ICON_PLANE}</button>
      </div>
    </div>`;
  col.appendChild(box);
  const listEl = box.querySelector('#hm-ps-chat-list');
  const input = box.querySelector('#hm-ps-chat-input');
  const emojiBox = box.querySelector('#hm-ps-chat-emojis');
  listEl.innerHTML = `<p style="text-align:center;color:#B9A7B8;font-size:12px;padding:20px;">${tr('Chargement…', 'Loading…')}</p>`;

  // Photos : créatrice (profil) et membre (compte membre) — sinon initiale.
  let creatorPhoto = '', memberPhoto = '';
  try{ const p = await dbInst.collection('profiles').doc(opts.creatorId).get(); if(p.exists && p.data().photoType !== 'video') creatorPhoto = p.data().photo || ''; }catch(e){}
  try{ const mm = await dbInst.collection('members').doc(opts.memberUid).get(); if(mm.exists) memberPhoto = mm.data().photoURL || ''; }catch(e){}
  if(!document.getElementById('hm-ps-chat')) return; // show fermé entre-temps

  const convRef = dbInst.collection('profiles').doc(opts.creatorId).collection('conversations').doc(opts.memberUid);
  if(isCreator) convRef.set({ creatorUnreadCount: 0 }, { merge: true }).catch(() => {});
  const otherUnreadField = isCreator ? 'memberUnreadCount' : 'creatorUnreadCount';
  const sendRaw = async (payload, lastText) => {
    try{
      await hmForceFreshToken(isCreator ? auth : memberAuth);
      await convRef.collection('messages').add({ senderType: opts.role, showPrive: true, createdAt: firebase.firestore.FieldValue.serverTimestamp(), ...payload });
      await convRef.set({ lastMessageText: lastText.slice(0, 120), lastMessageAt: firebase.firestore.FieldValue.serverTimestamp(), lastSenderType: opts.role, [otherUnreadField]: firebase.firestore.FieldValue.increment(1) }, { merge: true });
    }catch(e){ console.error('ps chat send error', e); toast(tr("Message non envoyé. Réessaie.", 'Message not sent. Try again.')); }
  };
  const send = () => {
    const text = input.value.trim();
    if(!text) return;
    if(typeof hmGuardAllow === 'function' && !hmGuardAllow(text)) return; // filtre HoneymoonCherry
    input.value = '';
    emojiBox.style.display = 'none';
    sendRaw({ text: text.slice(0, 1000) }, text);
  };
  box.querySelector('#hm-ps-chat-send').onclick = send;
  input.onkeydown = (e) => { if(e.key === 'Enter') send(); };
  // Vibes : cœurs animés + envoyés à l'autre (1 fois toutes les 2 secondes max).
  const vibesBtn = box.querySelector('#hm-ps-chat-vibes');
  vibesBtn.onclick = () => {
    vibesBtn.classList.remove('hm-ps-gift-pop'); void vibesBtn.offsetWidth; vibesBtn.classList.add('hm-ps-gift-pop');
    hmPsHeartBurst();
    if(Date.now() - hmPsChatLastVibe < 2000) return;
    hmPsChatLastVibe = Date.now();
    sendRaw({ text: '💗', vibe: true }, '💗 Vibes');
  };
  // Émojis
  const EMOJIS = ['😘','😍','🥰','😉','😏','😈','🔥','💋','💕','💗','💖','😂','🥵','👀','🙈','👑'];
  emojiBox.innerHTML = EMOJIS.map(e => `<button type="button" style="width:32px;height:32px;border:none;background:none;font-size:20px;cursor:pointer;border-radius:8px;">${e}</button>`).join('');
  emojiBox.querySelectorAll('button').forEach(b => b.onclick = () => { input.value += b.textContent; input.focus(); });
  box.querySelector('#hm-ps-chat-emoji-btn').onclick = () => { emojiBox.style.display = emojiBox.style.display === 'flex' ? 'none' : 'flex'; };

  let first = true, known = 0;
  if(hmPsChatUnsub) hmPsChatUnsub();
  hmPsChatUnsub = convRef.collection('messages').orderBy('createdAt', 'asc').limit(200).onSnapshot(snap => {
    listEl.innerHTML = '';
    let newIncoming = false, newVibe = false;
    snap.forEach(docSnap => {
      const msg = docSnap.data();
      const mine = msg.senderType === opts.role;
      const fromCreator = msg.senderType === 'creator';
      const date = (msg.createdAt && msg.createdAt.toDate) ? msg.createdAt.toDate() : new Date();
      const time = typeof formatPChatTime === 'function' ? formatPChatTime(date) : '';
      const row = document.createElement('div');
      if(msg.vibe){
        row.style.cssText = 'display:flex;justify-content:center;margin:8px 0;';
        const who = mine ? tr('Tu as envoyé des vibes', 'You sent vibes') : tr(`${fromCreator ? creatorName : memberName} t'envoie des vibes`, `${fromCreator ? creatorName : memberName} sent you vibes`);
        row.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;background:#FFF1F8;border:1px solid #F7B8D8;color:#E0338A;font-size:11.5px;font-weight:700;padding:5px 12px;border-radius:999px;">${HM_PS_HEART_SVG(13, '#FF3D8B')} ${escText(who)}</span>`;
      } else if(mine){
        row.style.cssText = 'display:flex;justify-content:flex-end;align-items:flex-end;gap:6px;margin:0 0 12px;';
        row.innerHTML = `
          <div style="max-width:78%;background:#F7EEFF;border:1px solid #E6C9F7;border-radius:16px;padding:7px 13px 9px;">
            <div style="text-align:right;font-size:11px;margin-bottom:2px;"><span style="color:#5B3A66;font-weight:600;">${tr('Toi', 'You')}</span> <span style="color:#B9A7B8;margin-left:6px;">${escText(time)}</span></div>
            <div style="font-size:14.5px;color:#2A1530;white-space:pre-wrap;word-break:break-word;line-height:1.4;">${escText(msg.text || '')}</div>
          </div>
          <span style="flex-shrink:0;margin-bottom:4px;">${HM_PS_ICON_CHECKS}</span>`;
      } else {
        const name = fromCreator ? creatorName : memberName;
        row.style.cssText = 'display:flex;align-items:flex-start;gap:10px;margin:0 0 12px;';
        row.innerHTML = `
          ${hmPsAvatarHtml(fromCreator ? creatorPhoto : memberPhoto, name)}
          <div style="min-width:0;max-width:78%;">
            <div style="display:flex;align-items:center;gap:5px;font-size:12px;margin-bottom:3px;">
              <span style="color:#FF3D8B;font-weight:800;">${escText(name)}</span>${fromCreator ? HM_PS_ICON_CROWN : ''}
              <span style="color:#B9A7B8;margin-left:4px;">${escText(time)}</span>
              <button type="button" class="hm-ps-chat-dots" title="${tr('Signaler', 'Report')}" style="background:none;border:none;color:#C9B6C6;cursor:pointer;padding:0 2px;display:flex;">${typeof HM_ICON_DOTS !== 'undefined' ? HM_ICON_DOTS : '···'}</button>
            </div>
            <div style="background:#FFF1F8;border:1px solid #F7B8D8;border-radius:16px;padding:9px 13px;font-size:14.5px;color:#2A1530;white-space:pre-wrap;word-break:break-word;line-height:1.4;">${msg.messageDeletedByCreator ? `<i style="color:#B9A7B8;">${tr('Message supprimé', 'Message deleted')}</i>` : escText(msg.text || '')}</div>
          </div>`;
        const dots = row.querySelector('.hm-ps-chat-dots');
        if(dots) dots.onclick = () => { if(typeof openPChatMessageMenu === 'function') openPChatMessageMenu(dots, opts.creatorId, opts.memberUid, name, msg.text || ''); };
      }
      listEl.appendChild(row);
      if(!mine && !first){ newIncoming = true; if(msg.vibe) newVibe = true; }
    });
    if(!snap.size) listEl.innerHTML = `<p style="text-align:center;color:#B9A7B8;font-size:12.5px;padding:24px 10px;">${tr('Dis bonjour 💗 — ce chat est rien qu\'à vous deux.', 'Say hi 💗 — this chat is just for the two of you.')}</p>`;
    if(newIncoming && snap.size > known){
      if(newVibe) hmPsHeartBurst();
      else if(typeof playPrivateShowNotifSound === 'function') playPrivateShowNotifSound();
    }
    known = snap.size; first = false;
    listEl.scrollTop = listEl.scrollHeight;
  }, e => console.error('ps chat messages error', e));
}
function closePrivateShowChat(){
  hmPrivateShowChatCtx = null;
  if(hmPsChatUnsub){ hmPsChatUnsub(); hmPsChatUnsub = null; }
  const box = document.getElementById('hm-ps-chat');
  if(box) box.remove();
}
/* ----- Avis "Show privé" : juste après chaque show, le membre peut laisser
   une note (1 à 6 étoiles, libellés toujours en anglais, comme demandé) et un
   message optionnel, anonyme ou non. Stocké dans
   profiles/{creatorId}/privateShowReviews. La créatrice peut supprimer le
   MESSAGE (texte) mais jamais la note elle-même — la moyenne reste toujours
   honnête. Visible dans son dashboard (gestion complète) et sur sa page
   profil publique (moyenne + avis, en lecture seule). ----- */
const HM_PS_RATING_LABELS = ['', 'Not good', 'Bad', 'Average', 'Good', 'Very good', 'Excellent'];
async function getMemberOwnUsername(){
  try{
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return '';
    const doc = await memberDb.collection('members').doc(memberAuth.currentUser.uid).get();
    return (doc.exists && doc.data().username) || '';
  }catch(e){ console.error('getMemberOwnUsername error', e); return ''; }
}
async function submitPrivateShowReview(creatorId, reqId, rating, message, anonymous){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return;
  const uid = memberAuth.currentUser.uid;
  const myName = anonymous ? '' : await getMemberOwnUsername();
  try{
    await memberDb.collection('profiles').doc(creatorId).collection('privateShowReviews').add({
      memberUid: uid,
      memberName: myName,
      anonymous: !!anonymous,
      rating: Math.max(1, Math.min(6, parseInt(rating, 10) || 0)),
      message: (message || '').trim().slice(0, 500),
      messageDeleted: false,
      reqId: reqId || '',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }catch(e){ console.error('submitPrivateShowReview error', e); }
}
async function fetchPrivateShowReviews(creatorId, dbInst){
  try{
    const snap = await (dbInst || memberDb).collection('profiles').doc(creatorId).collection('privateShowReviews')
      .orderBy('createdAt', 'desc').limit(300).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }catch(e){ console.error('fetchPrivateShowReviews error', e); return []; }
}
function privateShowAverage(reviews){
  if(!reviews.length) return 0;
  const sum = reviews.reduce((s, r) => s + (r.rating || 0), 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}
async function creatorDeletePrivateShowReviewMessage(creatorId, reviewId){
  try{
    await db.collection('profiles').doc(creatorId).collection('privateShowReviews').doc(reviewId)
      .set({ message: '', messageDeleted: true }, { merge: true });
  }catch(e){ console.error('creatorDeletePrivateShowReviewMessage error', e); toast(tr('Erreur.', 'Error.')); }
}
/* Modale de notation proposée au membre juste après la fin du show (skip possible). */
function openPrivateShowRatingModal(creatorId, creatorName, reqId){
  document.querySelectorAll('.ps-rate-backdrop').forEach(p => p.remove());
  const d = HM_DARK;
  let rating = 0;
  let anon = false;
  const backdrop = document.createElement('div');
  backdrop.className = 'ps-rate-backdrop';
  backdrop.style.cssText = 'position:fixed;inset:0;z-index:10080;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;';
  backdrop.innerHTML = `
    <div style="width:100%;max-width:360px;background:${d.bg};border-radius:18px;padding:20px;">
      <h3 style="margin:0 0 4px;font-size:15px;color:${d.text};">${tr(`Note ton show privé avec ${escText(creatorName || '')}`, `Rate your private show with ${escText(creatorName || '')}`)}</h3>
      <div id="ps-rate-stars" style="display:flex;gap:4px;justify-content:center;margin:16px 0 4px;"></div>
      <div id="ps-rate-label" style="text-align:center;font-size:12px;color:${d.textMuted};min-height:16px;margin-bottom:12px;font-weight:700;"></div>
      <textarea id="ps-rate-message" maxlength="500" placeholder="${tr('Un mot sur ce show (optionnel)…', 'Say something about this show (optional)…')}" style="width:100%;min-height:70px;background:${d.card};border:1px solid ${d.border};border-radius:10px;padding:10px;color:${d.text};font-size:13px;box-sizing:border-box;resize:vertical;font-family:inherit;"></textarea>
      <label style="display:flex;align-items:center;gap:8px;margin:10px 0 16px;font-size:12px;color:${d.textMuted};">
        <input type="checkbox" id="ps-rate-anon"> ${tr('Publier anonymement', 'Post anonymously')}
      </label>
      <div style="display:flex;gap:8px;">
        <button type="button" id="ps-rate-skip" style="flex:1;background:none;border:1px solid ${d.border};color:${d.textMuted};border-radius:14px;padding:11px;font-size:13px;cursor:pointer;">${tr('Passer', 'Skip')}</button>
        <button type="button" id="ps-rate-submit" disabled style="flex:1;background:${d.accent};color:#fff;border:none;border-radius:14px;padding:11px;font-size:13px;font-weight:700;cursor:pointer;opacity:.5;">${tr('Envoyer', 'Send')}</button>
      </div>
    </div>`;
  document.body.appendChild(backdrop);
  const starsEl = backdrop.querySelector('#ps-rate-stars');
  starsEl.innerHTML = HM_PS_RATING_LABELS.slice(1).map((_, i) => `<button type="button" class="ps-star-btn" data-v="${i + 1}" style="background:none;border:none;font-size:26px;line-height:1;cursor:pointer;color:#5a5a63;padding:2px;">★</button>`).join('');
  const submitBtn = backdrop.querySelector('#ps-rate-submit');
  const labelEl = backdrop.querySelector('#ps-rate-label');
  starsEl.querySelectorAll('.ps-star-btn').forEach(btn => {
    btn.onclick = () => {
      rating = parseInt(btn.dataset.v, 10);
      starsEl.querySelectorAll('.ps-star-btn').forEach(b => { b.style.color = parseInt(b.dataset.v, 10) <= rating ? '#FFC94A' : '#5a5a63'; });
      labelEl.textContent = HM_PS_RATING_LABELS[rating]; // toujours en anglais, comme demandé
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
    };
  });
  backdrop.querySelector('#ps-rate-anon').onchange = (e) => { anon = e.target.checked; };
  backdrop.querySelector('#ps-rate-skip').onclick = () => backdrop.remove();
  submitBtn.onclick = async () => {
    if(!rating) return;
    submitBtn.disabled = true;
    await submitPrivateShowReview(creatorId, reqId, rating, backdrop.querySelector('#ps-rate-message').value, anon);
    toast(tr('Merci pour ton avis !', 'Thanks for your feedback!'));
    backdrop.remove();
  };
}
/* Étoiles en lecture seule (moyenne), utilisées dans le dashboard et le profil. */
function starsReadOnlyHtml(avg){
  let out = '';
  for(let i = 1; i <= 6; i++) out += `<span style="color:${i <= Math.round(avg) ? '#FFC94A' : '#5a5a63'};font-size:14px;">★</span>`;
  return out;
}
/* Description de ce qu'elle propose en show privé — champ libre, affiché sur
   son profil public (onglet Show privé). */
async function loadMyPrivateShowDescription(m){
  const ta = document.getElementById('my-privateshow-desc');
  const saveBtn = document.getElementById('my-privateshow-desc-save');
  if(!ta || !saveBtn) return;
  try{
    const doc = await db.collection('profiles').doc(m.id).get();
    ta.value = (doc.exists && doc.data().privateShowDescription) || '';
  }catch(e){ console.error('loadMyPrivateShowDescription error', e); }
  saveBtn.onclick = async () => {
    saveBtn.disabled = true;
    try{
      await db.collection('profiles').doc(m.id).set({ privateShowDescription: ta.value.trim().slice(0, 1500) }, { merge: true });
      toast(tr('Description enregistrée.', 'Description saved.'));
    }catch(e){ console.error('save privateShowDescription error', e); toast(tr('Erreur.', 'Error.')); }
    saveBtn.disabled = false;
  };
}
/* Côté créatrice, dans son dashboard : liste complète (gestion — elle peut
   supprimer un message, jamais une note) + moyenne. */
async function renderMyPrivateShowReviews(m){
  const zone = document.getElementById('my-privateshow-zone');
  if(!zone) return;
  zone.innerHTML = `<p style="color:var(--text-muted);font-size:12.5px;">${tr('Chargement…', 'Loading…')}</p>`;
  const reviews = await fetchPrivateShowReviews(m.id, db);
  if(!reviews.length){
    zone.innerHTML = `<p style="color:var(--text-muted);font-size:12.5px;">${tr('Aucun avis pour le moment.', 'No reviews yet.')}</p>`;
    return;
  }
  const avg = privateShowAverage(reviews);
  zone.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;background:var(--card-bg,#1c1c1f);border:1px solid var(--border);border-radius:14px;padding:12px 16px;">
      <span style="font-size:22px;font-weight:800;color:var(--honey);">${avg}</span>
      <div>
        <div>${starsReadOnlyHtml(avg)}</div>
        <div style="font-size:11px;color:var(--text-muted);">${reviews.length} ${tr('avis', 'reviews')}</div>
      </div>
    </div>
    <div id="my-privateshow-list"></div>
  `;
  const listEl = zone.querySelector('#my-privateshow-list');
  listEl.innerHTML = reviews.map(r => `
    <div class="ps-review-row" data-id="${r.id}" style="border:1px solid var(--border);border-radius:12px;padding:10px 12px;margin-bottom:8px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-weight:700;font-size:12.5px;">${escText(r.anonymous ? tr('Anonyme', 'Anonymous') : (r.memberName || tr('Membre', 'Member')))}</span>
        <span style="font-size:11px;color:var(--honey);font-weight:700;">${starsReadOnlyHtml(r.rating)} ${HM_PS_RATING_LABELS[r.rating] || ''}</span>
      </div>
      <div style="font-size:12.5px;color:var(--text);white-space:pre-wrap;word-break:break-word;">
        ${r.messageDeleted ? `<i style="color:var(--text-muted);">${tr('Message supprimé', 'Message deleted')}</i>` : (r.message ? escText(r.message) : `<i style="color:var(--text-muted);">${tr('Pas de message', 'No message')}</i>`)}
      </div>
      ${(!r.messageDeleted && r.message) ? `<button type="button" class="ps-review-del-btn" data-id="${r.id}" style="margin-top:6px;background:none;border:none;color:#c0392b;font-size:11px;cursor:pointer;padding:0;">${tr('Supprimer le message', 'Delete message')}</button>` : ''}
    </div>
  `).join('');
  listEl.querySelectorAll('.ps-review-del-btn').forEach(btn => {
    btn.onclick = async () => {
      if(!window.confirm(tr('Supprimer ce message ? La note restera comptée dans ta moyenne.', 'Delete this message? The rating will still count toward your average.'))) return;
      await creatorDeletePrivateShowReviewMessage(m.id, btn.dataset.id);
      renderMyPrivateShowReviews(m);
    };
  });
}
/* Côté profil public (vu par les membres) : description + moyenne + avis, lecture seule. */
async function renderPublicPrivateShowReviews(m, container, opts){
  if(!container) return;
  container.innerHTML = `<p style="color:var(--text-muted);font-size:12px;">${tr('Chargement…', 'Loading…')}</p>`;
  let description = '';
  try{
    const profDoc = await memberDb.collection('profiles').doc(m.id).get();
    description = (profDoc.exists && profDoc.data().privateShowDescription) || '';
  }catch(e){ console.error('load privateShowDescription error', e); }
  const reviews = await fetchPrivateShowReviews(m.id, memberDb);
  const descHtml = description
    ? `<p style="font-size:13px;color:var(--text);white-space:pre-wrap;line-height:1.6;margin-bottom:16px;">${escText(description)}</p>`
    : '';
  if(!reviews.length){
    container.innerHTML = descHtml + `<p style="color:var(--text-muted);font-size:12.5px;">${tr('Aucun avis pour le moment sur les shows privés.', 'No private show reviews yet.')}</p>`;
    return;
  }
  const avg = privateShowAverage(reviews);
  if(opts && opts.hideComments){
    // Dans le live : note moyenne + nombre d'avis uniquement, jamais les commentaires.
    container.innerHTML = descHtml + `
      <div style="display:flex;align-items:center;gap:10px;">
        <span style="font-size:20px;font-weight:800;color:var(--honey);">${avg}</span>
        <div>
          <div>${starsReadOnlyHtml(avg)}</div>
          <div style="font-size:11px;color:var(--text-muted);">${reviews.length} ${tr('avis', 'reviews')}</div>
        </div>
      </div>`;
    return;
  }
  container.innerHTML = descHtml + `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
      <span style="font-size:20px;font-weight:800;color:var(--honey);">${avg}</span>
      <div>
        <div>${starsReadOnlyHtml(avg)}</div>
        <div style="font-size:11px;color:var(--text-muted);">${reviews.length} ${tr('avis', 'reviews')}</div>
      </div>
    </div>
    ${reviews.slice(0, 30).map(r => `
      <div style="border-bottom:1px solid var(--border);padding:9px 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
          <span style="font-weight:700;font-size:12px;">${escText(r.anonymous ? tr('Anonyme', 'Anonymous') : (r.memberName || tr('Membre', 'Member')))}</span>
          <span style="font-size:10.5px;color:var(--honey);font-weight:700;">${HM_PS_RATING_LABELS[r.rating] || ''}</span>
        </div>
        ${(!r.messageDeleted && r.message) ? `<div style="font-size:12px;color:var(--text);white-space:pre-wrap;word-break:break-word;">${escText(r.message)}</div>` : ''}
      </div>
    `).join('')}
  `;
}
