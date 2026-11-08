/* =====================================================================
   SIGNALEMENT DES CHATS (⚑) — commun à tous les chats :
   chat public du live, DM du live, messagerie classique.
   Écrit dans content_reports (lisible seulement par l'administration) avec :
   le chat, le motif, la personne signalée, le message, le contexte (messages
   autour), la date. Le directeur les voit dans « Signalements chat ».
   Même système pour tout le monde : créatrices, clients, membres.
   ===================================================================== */
const HM_CHAT_REPORT_REASONS = [
  { key: 'harassment', fr: 'Harcèlement', en: 'Harassment' },
  { key: 'insult', fr: 'Insulte', en: 'Insult' },
  { key: 'threat', fr: 'Menace', en: 'Threat' },
  { key: 'spam', fr: 'Spam', en: 'Spam' },
  { key: 'contact', fr: 'Coordonnées personnelles', en: 'Personal contact details' },
  { key: 'behavior', fr: 'Comportement inapproprié', en: 'Inappropriate behaviour' },
  { key: 'other', fr: 'Autre', en: 'Other' }
];
const HM_CHAT_REPORT_CHATS = {
  live: { fr: 'Chat du live', en: 'Live chat' },
  live_dm: { fr: 'DM pendant le live', en: 'DM during live' },
  dm: { fr: 'Messagerie', en: 'Messages' }
};
function hmChatReasonLabel(key){
  const r = HM_CHAT_REPORT_REASONS.find(x => x.key === key);
  return r ? tr(r.fr, r.en) : (key || '');
}

/* Petit menu des motifs, sous le bouton cliqué.
   payload : { chat, creatorId, memberUid, authorName, authorUid, authorRole, text, convPath } */
function hmChatReportMenu(anchorBtn, payload){
  document.querySelectorAll('.hm-chatrep-menu').forEach(m => m.remove());
  const rect = anchorBtn.getBoundingClientRect();
  const menu = document.createElement('div');
  menu.className = 'hm-chatrep-menu';
  const top = Math.min(rect.bottom + 4, window.innerHeight - 330);
  menu.style.cssText = `position:fixed;top:${Math.max(8, top)}px;left:${Math.max(8, Math.min(rect.left - 150, window.innerWidth - 238))}px;width:230px;background:#fff;border:1px solid #EAD9C6;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.22);z-index:12500;padding:6px;font-family:inherit;`;
  menu.innerHTML = `
    <div style="padding:7px 9px 5px;font-size:11px;font-weight:800;color:#8a6a58;text-transform:uppercase;letter-spacing:.05em;">⚑ ${tr('Signaler', 'Report')}${payload.authorName ? ' · ' + escText(payload.authorName) : ''}</div>
    ${HM_CHAT_REPORT_REASONS.map(r => `<button type="button" class="hm-chatrep-item" data-r="${r.key}" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:9px;font-size:13px;color:#3d2a22;cursor:pointer;border-radius:9px;">${escText(tr(r.fr, r.en))}</button>`).join('')}`;
  document.body.appendChild(menu);
  menu.querySelectorAll('.hm-chatrep-item').forEach(b => {
    b.onmouseenter = () => { b.style.background = '#FBF1E6'; };
    b.onmouseleave = () => { b.style.background = 'none'; };
    b.onclick = () => { menu.remove(); hmChatReportSend(payload, b.dataset.r); };
  });
  setTimeout(() => {
    const dismiss = (e) => { if(!menu.contains(e.target)){ menu.remove(); document.removeEventListener('click', dismiss, true); } };
    document.addEventListener('click', dismiss, true);
  }, 0);
}

async function hmChatReportSend(payload, reason){
  // Instance Firebase de la personne qui signale (membre ou créatrice/admin)
  let dbi = null, reporterUid = '', reporterRole = '';
  if(typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous){
    dbi = memberDb; reporterUid = memberAuth.currentUser.uid; reporterRole = 'member';
  } else if(typeof auth !== 'undefined' && auth && auth.currentUser){
    dbi = db; reporterUid = auth.currentUser.uid; reporterRole = 'creator';
  }
  if(!dbi){ toast(tr('Connecte-toi pour signaler un message.', 'Log in to report a message.')); return; }

  // Contexte : les messages autour (jamais plus de 12)
  let context = [];
  try{
    if(payload.convPath){
      const snap = await dbi.doc(payload.convPath).collection('messages').orderBy('createdAt', 'desc').limit(12).get();
      context = snap.docs.reverse().map(d => {
        const m = d.data() || {};
        const at = m.createdAt && typeof m.createdAt.toMillis === 'function' ? m.createdAt.toMillis() : null;
        return { who: m.senderType || '', text: String(m.text || '').slice(0, 300), at };
      });
    } else if(payload.chat === 'live'){
      const rows = Array.from(document.querySelectorAll('#hm-live-chat-list > div')).slice(-12);
      context = rows.map(r => ({ who: '', text: (r.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 300), at: null })).filter(x => x.text);
    }
  }catch(e){ console.error('chat report context error', e); }

  const authorKey = payload.authorUid ? 'uid:' + payload.authorUid : 'name:' + String(payload.authorName || '').trim().toLowerCase();
  try{
    await dbi.collection('content_reports').add({
      type: 'chat_message',
      chat: payload.chat || 'dm',
      reason: reason || 'other',
      reportedBy: reporterUid,
      reporterRole,
      authorName: String(payload.authorName || '').slice(0, 80),
      authorUid: payload.authorUid || '',
      authorRole: payload.authorRole || '',
      authorKey,
      text: String(payload.text || '').slice(0, 1000),
      creatorId: payload.creatorId || '',
      memberUid: payload.memberUid || '',
      convPath: payload.convPath || '',
      context,
      status: 'new',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    toast(tr('Merci, l’équipe Honeymoon va regarder ça 🍒', 'Thanks, the Honeymoon team will take a look 🍒'));
  }catch(e){
    console.error('chat report error', e);
    toast(tr('Le signalement n’a pas pu être envoyé. Réessaie.', 'The report could not be sent. Try again.'));
  }
}
