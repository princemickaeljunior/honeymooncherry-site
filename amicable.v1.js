/* =====================================================================
   CHAT À L'AMIABLE (amicable.v1.js) — chargé après tickets.js, avant director.js
   ---------------------------------------------------------------------
   Pour un contenu acheté qui ne correspond pas (mauvaise photo, mauvaise
   vidéo…) : une conversation simple à 3 — le membre, la créatrice et
   l'administrateur. Si ce n'est pas réglé, le membre clique sur
   « Contester » : ça crée une plainte officielle (onglet « Mes plaintes »,
   catégorie « Contenu non conforme ») et l'administrateur tranche.

   Données Firestore :
     amicable/{id} = { memberUid, memberName, creatorId, creatorName,
                       subject:{kind,orderId,itemId,title,price}, reason,
                       status:'open'|'resolved'|'escalated', ticketId,
                       createdAt, updatedAt, lastMessageAt, lastSender,
                       unreadMember, unreadCreator, unreadAdmin }
     amicable/{id}/messages/{m} = { sender:'member'|'creator'|'admin'|'system', name, text, createdAt }
   ===================================================================== */

function hmAmT(fr, en){ return (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en; }
function hmAmEsc(s){ return typeof escText === 'function' ? escText(s == null ? '' : String(s)) : String(s == null ? '' : s); }
function hmAmToast(m){ if(typeof toast === 'function') toast(m); }
function hmAmDate(ts){ return typeof hmTkDate === 'function' ? hmTkDate(ts) : ''; }

const HM_AM_REASONS = [
  ['wrong', 'Ce n’est pas le bon contenu', 'It’s not the right content'],
  ['missing', 'Contenu non reçu ou illisible', 'Content not received or unreadable'],
  ['quality', 'Ne correspond pas à la description', 'Doesn’t match the description'],
  ['other', 'Autre', 'Other']
];
const HM_AM_STATUS = {
  open:      { fr: 'En cours', en: 'Open', color: '#d9a13a' },
  resolved:  { fr: 'Réglé', en: 'Settled', color: '#3fbf7f' },
  escalated: { fr: 'Contesté', en: 'Disputed', color: '#e0566b' }
};
const HM_AM_ICONS = {
  hand: '<path d="M11 17l2 2a1 1 0 1 0 3-3"/><path d="M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="M21 3l1 11h-2"/><path d="M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  gavel: '<path d="M14.5 12.5l-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
};
function hmAmIco(name, size, color){
  return `<svg width="${size || 16}" height="${size || 16}" viewBox="0 0 24 24" fill="none" stroke="${color || 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${HM_AM_ICONS[name] || ''}</svg>`;
}

/* ---------------- Qui est connecté ? ---------------- */
function hmAmWho(role){
  if(role === 'admin'){
    if(typeof isAdmin === 'function' && isAdmin() && typeof auth !== 'undefined' && auth && auth.currentUser) return { role: 'admin', uid: auth.currentUser.uid, dbInst: db, authInst: auth };
    return null;
  }
  if(typeof hmTkWho === 'function') return hmTkWho(role);
  return null;
}
async function hmAmFresh(who){
  try{ if(typeof hmForceFreshToken === 'function') await hmForceFreshToken(who.authInst); }catch(e){}
}

function hmAmEnsureStyle(){
  if(typeof hmTkEnsureStyle === 'function') hmTkEnsureStyle();
  if(document.getElementById('hm-am-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-am-style';
  st.textContent = `
    .hm-am-ov{position:fixed;inset:0;z-index:12000;background:rgba(10,6,14,.72);display:flex;align-items:center;justify-content:center;padding:14px;}
    .hm-am-box{width:100%;max-width:560px;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);display:flex;flex-direction:column;background:var(--bg-elev,#1f1a26);border:1px solid rgba(217,183,101,.3);border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;color:var(--text,#eee);}
    .hm-am-head{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(217,183,101,.18);}
    .hm-am-head .am-ico{width:36px;height:36px;border-radius:50%;background:rgba(217,183,101,.14);color:#d9b765;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
    .hm-am-head .am-title{flex:1;min-width:0;}
    .hm-am-head .am-title b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .hm-am-head .am-title span{font-size:11.5px;color:var(--text-muted,#aaa);}
    .hm-am-x{background:none;border:none;color:var(--text,#eee);cursor:pointer;padding:6px;display:flex;border-radius:50%;}
    .hm-am-x:hover{background:rgba(255,255,255,.06);}
    .hm-am-note{margin:10px 14px 0;padding:9px 12px;border-radius:12px;background:rgba(217,183,101,.08);border:1px solid rgba(217,183,101,.25);font-size:12px;line-height:1.45;display:flex;gap:8px;}
    .hm-am-msgs{flex:1;min-height:180px;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px;}
    .hm-am-msg{max-width:82%;border-radius:14px;padding:8px 12px;font-size:13px;white-space:pre-wrap;word-break:break-word;border:1px solid var(--border,#333);}
    .hm-am-msg .w{font-size:10.5px;font-weight:800;margin-bottom:2px;display:flex;align-items:center;gap:5px;}
    .hm-am-msg .d{font-size:10px;color:var(--text-muted,#aaa);margin-top:3px;text-align:right;}
    .hm-am-msg.member{background:rgba(255,255,255,.05);} .hm-am-msg.member .w{color:#c9b6ff;}
    .hm-am-msg.creator{background:rgba(230,63,168,.08);border-color:rgba(230,63,168,.35);} .hm-am-msg.creator .w{color:#ff9fd4;}
    .hm-am-msg.admin{background:rgba(217,183,101,.1);border-color:rgba(217,183,101,.45);} .hm-am-msg.admin .w{color:#d9b765;}
    .hm-am-msg.mine{align-self:flex-end;} .hm-am-msg:not(.mine){align-self:flex-start;}
    .hm-am-sys{align-self:center;font-size:11px;color:var(--text-muted,#aaa);background:rgba(255,255,255,.04);border-radius:999px;padding:3px 11px;text-align:center;max-width:92%;}
    .hm-am-foot{border-top:1px solid rgba(217,183,101,.18);padding:10px 12px 12px;}
    .hm-am-actions{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;}
    .hm-am-btn{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:8px 13px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid rgba(217,183,101,.3);background:rgba(255,255,255,.03);color:var(--text,#eee);font-family:inherit;}
    .hm-am-btn.green{border-color:rgba(63,191,127,.6);color:#8fe3b8;}
    .hm-am-btn.red{border-color:rgba(224,86,107,.6);color:#ffb3bf;}
    .hm-am-btn.gold{background:var(--honey,#d9b765);border-color:var(--honey,#d9b765);color:#1a1206;}
    .hm-am-btn:disabled{opacity:.5;cursor:default;}
    .hm-am-reply{display:flex;gap:8px;align-items:flex-end;}
    .hm-am-reply textarea{flex:1;min-height:44px;height:44px;resize:vertical;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:10px 12px;font-size:13.5px;font-family:inherit;box-sizing:border-box;}
    .hm-am-send{width:44px;height:44px;border-radius:50%;border:none;background:var(--honey,#d9b765);color:#1a1206;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}
    .hm-am-closed{font-size:12px;color:var(--text-muted,#aaa);text-align:center;padding:4px 0 2px;}
    .hm-am-form{padding:14px 16px 16px;overflow-y:auto;}
    .hm-am-form label{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted,#aaa);margin:12px 0 6px;}
    .hm-am-form select, .hm-am-form textarea{width:100%;box-sizing:border-box;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:10px 12px;font-size:13.5px;font-family:inherit;}
    .hm-am-form textarea{min-height:96px;resize:vertical;}
    .hm-am-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:2px 0 4px;}
    .hm-am-step{border:1px solid rgba(217,183,101,.22);border-radius:12px;padding:9px 8px;text-align:center;font-size:11px;line-height:1.35;background:rgba(255,255,255,.02);}
    .hm-am-step b{display:block;font-size:16px;color:#d9b765;font-family:'Fraunces',Georgia,serif;}
    .hm-am-list{display:flex;flex-direction:column;gap:8px;}
    .hm-am-row{display:flex;align-items:center;gap:10px;border:1px solid var(--border,#333);border-left:4px solid var(--am-c,#999);border-radius:12px;padding:11px 12px;background:rgba(255,255,255,.025);cursor:pointer;text-align:left;color:var(--text,#eee);font-family:inherit;width:100%;}
    .hm-am-row:hover{background:rgba(255,255,255,.05);}
    .hm-am-row .r-main{flex:1;min-width:0;}
    .hm-am-row .r-main b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .hm-am-row .r-main span{font-size:11.5px;color:var(--text-muted,#aaa);}
    .hm-am-chip{font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 9px;color:#fff;white-space:nowrap;}
    .hm-am-dot{width:9px;height:9px;border-radius:50%;background:#e0566b;box-shadow:0 0 0 3px rgba(224,86,107,.2);flex-shrink:0;}
    .hm-am-empty{color:var(--text-muted,#aaa);font-size:12.5px;padding:10px 4px;}
    .hm-am-arch{flex-shrink:0;border-radius:999px;padding:5px 11px;font-size:11.5px;font-weight:700;background:rgba(255,255,255,.06);color:var(--text-muted,#aaa);cursor:pointer;}
    .hm-am-arch:hover{color:#d9b765;background:rgba(217,183,101,.12);}
    .hm-am-buy-btn{margin-left:8px;display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(217,183,101,.35);background:none;color:#d9b765;border-radius:999px;padding:4px 9px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit;white-space:nowrap;}
    @media (max-width: 520px){ .hm-am-box{max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);border-radius:16px;} .hm-am-ov{padding:8px;} }
    /* 12/11/2026 : le haut (titre, statut, croix) et le bas (boutons, écriture) restent toujours entiers ; seuls les messages défilent */
    .hm-am-head, .hm-am-note, .hm-am-foot{flex-shrink:0;}
    .hm-am-msgs{min-height:120px;}
    .hm-am-ov{height:100vh;height:100dvh;box-sizing:border-box;}
  `;
  document.head.appendChild(st);
}

function hmAmOverlay(inner){
  hmAmEnsureStyle();
  document.getElementById('hm-am-ov')?.remove();
  const ov = document.createElement('div');
  ov.id = 'hm-am-ov';
  ov.className = 'hm-am-ov';
  ov.innerHTML = `<div class="hm-am-box" role="dialog" aria-modal="true">${inner}</div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', (e) => { if(e.target === ov) hmAmClose(); });
  return ov;
}
let hmAmThreadUnsub = null;
let hmAmDocUnsub = null;
function hmAmClose(){
  if(hmAmThreadUnsub){ hmAmThreadUnsub(); hmAmThreadUnsub = null; }
  if(hmAmDocUnsub){ hmAmDocUnsub(); hmAmDocUnsub = null; }
  document.getElementById('hm-am-ov')?.remove();
}

/* ================================================================
   MEMBRE : ouvrir un chat à l'amiable sur un achat
   opts = { creatorId, creatorName, subject:{kind,orderId,itemId,title,price} }
   ================================================================ */
async function hmAmStart(opts){
  const who = hmAmWho('member');
  if(!who){ if(typeof promptSignupForMembersOnly === 'function') promptSignupForMembersOnly('chat'); return; }
  opts = opts || {};
  const subject = opts.subject || { kind: 'chat', title: '' };
  // Un chat déjà ouvert pour le même achat ? On le rouvre au lieu d'en créer un autre.
  try{
    if(subject.orderId){
      const s = await who.dbInst.collection('amicable').where('memberUid', '==', who.uid).get();
      const same = s.docs.find(d => d.data().subject && d.data().subject.orderId === subject.orderId && d.data().status === 'open');
      if(same){ hmAmOpen(same.id, 'member'); return; }
    }
  }catch(e){ console.error('amicable lookup error', e); }
  const title = subject.title || hmAmT('Contenu acheté', 'Purchased content');
  const ov = hmAmOverlay(`
    <div class="hm-am-head">
      <span class="am-ico">${hmAmIco('hand', 18)}</span>
      <div class="am-title"><b>${hmAmT('Régler à l’amiable', 'Settle amicably')}</b><span>${hmAmEsc(opts.creatorName || '')}${subject.price ? ' · ' + hmAmEsc(subject.price + ' €') : ''}</span></div>
      <button type="button" class="hm-am-x" data-x aria-label="Close">${hmAmIco('close', 18)}</button>
    </div>
    <div class="hm-am-form">
      <div class="hm-am-steps">
        <div class="hm-am-step"><b>1</b>${hmAmT('Tu expliques le problème', 'You explain the problem')}</div>
        <div class="hm-am-step"><b>2</b>${hmAmT('La créatrice renvoie le bon contenu', 'The creator sends the right content')}</div>
        <div class="hm-am-step"><b>3</b>${hmAmT('Pas réglé ? « Contester » : l’admin tranche', 'Not settled? “Dispute”: the admin decides')}</div>
      </div>
      <label>${hmAmT('Achat concerné', 'Purchase concerned')}</label>
      <div style="font-size:13px;font-weight:700;">${hmAmEsc(title)}</div>
      <label for="hm-am-reason">${hmAmT('Le problème', 'The problem')}</label>
      <select id="hm-am-reason">${HM_AM_REASONS.map(r => `<option value="${r[0]}">${hmAmEsc(hmAmT(r[1], r[2]))}</option>`).join('')}</select>
      <label for="hm-am-text">${hmAmT('Explique en quelques mots', 'Explain in a few words')}</label>
      <textarea id="hm-am-text" maxlength="1500" placeholder="${hmAmEsc(hmAmT('Ex. : j’ai reçu une autre photo que celle de l’aperçu.', 'E.g.: I received a different photo from the preview.'))}"></textarea>
      <p style="font-size:11.5px;color:var(--text-muted,#aaa);margin:10px 0 0;line-height:1.45;">${hmAmT('La créatrice et l’équipe HoneymoonCherry verront cette conversation. Reste courtois : tout est conservé.', 'The creator and the HoneymoonCherry team will see this conversation. Stay polite: everything is kept.')}</p>
      <div style="display:flex;gap:8px;margin-top:14px;">
        <button type="button" class="hm-am-btn" data-x style="flex:1;justify-content:center;">${hmAmT('Annuler', 'Cancel')}</button>
        <button type="button" class="hm-am-btn gold" id="hm-am-create" style="flex:1.6;justify-content:center;">${hmAmIco('send', 14)} ${hmAmT('Ouvrir le chat', 'Open the chat')}</button>
      </div>
    </div>`);
  ov.querySelectorAll('[data-x]').forEach(b => b.onclick = hmAmClose);
  ov.querySelector('#hm-am-create').onclick = async (e) => {
    const btn = e.currentTarget;
    const text = ov.querySelector('#hm-am-text').value.trim();
    const reason = ov.querySelector('#hm-am-reason').value;
    if(text.length < 5){ hmAmToast(hmAmT('Explique le problème en quelques mots.', 'Please explain the problem in a few words.')); return; }
    btn.disabled = true;
    try{
      const FV = firebase.firestore.FieldValue;
      await hmAmFresh(who);
      const name = (typeof hmTkMyName === 'function' ? await hmTkMyName(who) : '') || hmAmT('Membre', 'Member');
      const reasonLbl = (HM_AM_REASONS.find(r => r[0] === reason) || HM_AM_REASONS[3]);
      const ref = await who.dbInst.collection('amicable').add({
        memberUid: who.uid, memberName: String(name).slice(0, 80),
        creatorId: String(opts.creatorId || ''), creatorName: String(opts.creatorName || '').slice(0, 80),
        subject: { kind: subject.kind || 'order', orderId: subject.orderId || '', itemId: subject.itemId || '', title: String(title).slice(0, 140), price: subject.price || null },
        reason, status: 'open', ticketId: '',
        createdAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(), lastSender: 'member',
        unreadMember: 0, unreadCreator: 1, unreadAdmin: 1
      });
      await ref.collection('messages').add({ sender: 'system', name: '', text: hmAmT(`Chat à l’amiable ouvert — motif : ${reasonLbl[1]}`, `Amicable chat opened — reason: ${reasonLbl[2]}`), createdAt: FV.serverTimestamp() });
      await ref.collection('messages').add({ sender: 'member', name: String(name).slice(0, 80), text: text.slice(0, 1500), createdAt: FV.serverTimestamp() });
      // Prévient la créatrice dans sa messagerie habituelle.
      try{
        if(opts.creatorId){
          const convRef = who.dbInst.collection('profiles').doc(opts.creatorId).collection('conversations').doc(who.uid);
          const note = hmAmT(`⚖️ J’ai ouvert un chat à l’amiable pour « ${String(title).slice(0, 60)} ». Retrouve-le dans ton tableau de bord, onglet « À l’amiable ».`, `⚖️ I opened an amicable chat about “${String(title).slice(0, 60)}”. Find it in your dashboard, “Amicable” tab.`);
          await convRef.collection('messages').add({ senderType: 'member', text: note, createdAt: FV.serverTimestamp() });
          await convRef.set({ lastMessageText: note.slice(0, 120), lastMessageAt: FV.serverTimestamp(), lastSenderType: 'member', creatorUnreadCount: FV.increment(1) }, { merge: true });
        }
      }catch(err){ console.error('amicable notify creator error', err); }
      hmAmToast(hmAmT('Chat à l’amiable ouvert ✅', 'Amicable chat opened ✅'));
      hmAmOpen(ref.id, 'member');
    }catch(err){
      console.error('amicable create error', err);
      hmAmToast(hmAmT('Impossible d’ouvrir le chat. Réessaie.', 'Could not open the chat. Please try again.'));
      btn.disabled = false;
    }
  };
}

/* ================================================================
   CONVERSATION À 3 (membre, créatrice, admin)
   ================================================================ */
function hmAmMsgHtml(m, viewer){
  if(m.sender === 'system') return `<div class="hm-am-sys">${hmAmEsc(m.text)} · ${hmAmEsc(hmAmDate(m.createdAt))}</div>`;
  const lbl = {
    member: hmAmT('Membre', 'Member'),
    creator: hmAmT('Créatrice', 'Creator'),
    admin: hmAmT('Équipe HoneymoonCherry', 'HoneymoonCherry team')
  }[m.sender] || '';
  const mine = m.sender === viewer;
  const who = m.sender === 'admin'
    ? `${hmAmIco('shield', 12)} ${lbl}`
    : `${hmAmEsc(m.name || lbl)}${m.name ? ' · ' + lbl : ''}`;
  return `<div class="hm-am-msg ${hmAmEsc(m.sender)}${mine ? ' mine' : ''}"><div class="w">${who}</div>${hmAmEsc(m.text)}<div class="d">${hmAmEsc(hmAmDate(m.createdAt))}</div></div>`;
}
function hmAmOpen(id, role){
  const who = hmAmWho(role);
  if(!who){ hmAmToast(hmAmT('Connecte-toi pour ouvrir ce chat.', 'Log in to open this chat.')); return; }
  const ref = who.dbInst.collection('amicable').doc(id);
  const ov = hmAmOverlay(`
    <div class="hm-am-head">
      <span class="am-ico">${hmAmIco('hand', 18)}</span>
      <div class="am-title"><b id="hm-am-title">…</b><span id="hm-am-sub"></span></div>
      <span class="hm-am-chip" id="hm-am-chip" style="background:#999;">…</span>
      <button type="button" class="hm-am-x" data-x aria-label="Close">${hmAmIco('close', 18)}</button>
    </div>
    <div class="hm-am-note" id="hm-am-note"></div>
    <div class="hm-am-msgs" id="hm-am-msgs"><div class="hm-am-empty">${hmAmT('Chargement…', 'Loading…')}</div></div>
    <div class="hm-am-foot" id="hm-am-foot"></div>`);
  ov.querySelectorAll('[data-x]').forEach(b => b.onclick = hmAmClose);
  if(typeof hmBoxScrollArrows === 'function') hmBoxScrollArrows(ov.querySelector('#hm-am-msgs'));
  /* 11/11/2026 : la fenêtre ne s'affiche qu'une fois TOUT prêt (titre, statut, messages,
     boutons) — en une seule fois. Filet : affichée au plus tard après 2,5 s. */
  const box0 = ov.querySelector('.hm-am-box');
  box0.style.visibility = 'hidden';
  let docReady = false, msgsReady = false, shown = false;
  const showWhenReady = (force) => {
    if(shown || (!force && !(docReady && msgsReady))) return;
    shown = true;
    box0.style.visibility = '';
    const mb = ov.querySelector('#hm-am-msgs'); if(mb) mb.scrollTop = mb.scrollHeight;
  };
  setTimeout(() => showWhenReady(true), 2500);
  const unreadKey = { member: 'unreadMember', creator: 'unreadCreator', admin: 'unreadAdmin' }[role];
  let current = null;
  let footSig = null;
  const renderFoot = () => {
    const d = current; if(!d) return;
    const foot = ov.querySelector('#hm-am-foot');
    const st = HM_AM_STATUS[d.status] || HM_AM_STATUS.open;
    ov.querySelector('#hm-am-title').textContent = (d.subject && d.subject.title) || hmAmT('Chat à l’amiable', 'Amicable chat');
    ov.querySelector('#hm-am-sub').textContent = `${d.memberName || '—'} ↔ ${d.creatorName || '—'}${d.subject && d.subject.price ? ' · ' + d.subject.price + ' €' : ''}`;
    const chip = ov.querySelector('#hm-am-chip'); chip.textContent = hmAmT(st.fr, st.en); chip.style.background = st.color;
    const note = ov.querySelector('#hm-am-note');
    const notes = {
      member: hmAmT('Explique le problème. La créatrice doit t’envoyer le bon contenu. Si c’est bon, clique « C’est réglé ». Sinon, « Contester » : l’administrateur tranchera.', 'Explain the problem. The creator must send you the right content. If it’s fine, click “Settled”. Otherwise, “Dispute”: the administrator will decide.'),
      creator: hmAmT('Le membre signale un problème sur un contenu acheté. Réponds poliment et renvoie-lui le bon contenu depuis ta messagerie (pack ou envoi de fichier). Tout est visible par l’administrateur.', 'The member reports a problem with purchased content. Reply politely and send the right content from your messages (pack or file). Everything is visible to the administrator.'),
      admin: hmAmT('Règle du site : pas de remboursement après achat ; la créatrice renvoie le bon contenu à l’amiable. Si le membre conteste, une plainte officielle est créée et tu tranches (voir « Plaintes »).', 'Site rule: no refund after purchase; the creator sends the right content amicably. If the member disputes, an official complaint is created and you decide (see “Complaints”).')
    };
    const noteHtml = `${hmAmIco('info', 15, '#d9b765')}<span>${hmAmEsc(notes[role])}</span>`;
    if(note.innerHTML !== noteHtml) note.innerHTML = noteHtml;
    // Le bas (boutons, zone d'écriture) n'est redessiné que si le statut change
    const sig = d.status + '|' + (d.ticketId || '');
    if(sig === footSig) return;
    footSig = sig;
    if(d.status !== 'open'){
      const txt = d.status === 'resolved'
        ? hmAmT('Ce chat est réglé ✅', 'This chat is settled ✅')
        : hmAmT(`Contesté : une plainte officielle a été ouverte${d.ticketId && typeof hmTkId === 'function' ? ' (' + hmTkId(d.ticketId) + ')' : ''}. Suis-la dans « Mes plaintes ».`, `Disputed: an official complaint was opened${d.ticketId && typeof hmTkId === 'function' ? ' (' + hmTkId(d.ticketId) + ')' : ''}. Follow it in “My complaints”.`);
      foot.innerHTML = `<div class="hm-am-closed">${hmAmEsc(txt)}</div>` + (role === 'admin' ? `<div class="hm-am-actions" style="justify-content:center;margin:8px 0 0;"><button type="button" class="hm-am-btn" data-act="reopen">${hmAmT('Rouvrir', 'Reopen')}</button></div>` : '');
    } else {
      const acts = [];
      if(role === 'member'){
        acts.push(`<button type="button" class="hm-am-btn green" data-act="resolve">${hmAmIco('check', 14)} ${hmAmT('C’est réglé', 'Settled')}</button>`);
        acts.push(`<button type="button" class="hm-am-btn red" data-act="escalate">${hmAmIco('gavel', 14)} ${hmAmT('Contester', 'Dispute')}</button>`);
      }
      if(role === 'admin'){
        acts.push(`<button type="button" class="hm-am-btn green" data-act="resolve">${hmAmIco('check', 14)} ${hmAmT('Marquer réglé', 'Mark settled')}</button>`);
      }
      foot.innerHTML = `${acts.length ? `<div class="hm-am-actions">${acts.join('')}</div>` : ''}
        <div class="hm-am-reply"><textarea id="hm-am-input" maxlength="1500" placeholder="${hmAmEsc(role === 'admin' ? hmAmT('Écrire en tant qu’Équipe HoneymoonCherry…', 'Write as the HoneymoonCherry team…') : hmAmT('Écrire un message…', 'Write a message…'))}"></textarea>
        <button type="button" class="hm-am-send" id="hm-am-send" aria-label="Send">${hmAmIco('send', 18)}</button></div>`;
      const send = foot.querySelector('#hm-am-send');
      const input = foot.querySelector('#hm-am-input');
      send.onclick = async () => {
        const text = input.value.trim(); if(!text) return;
        send.disabled = true;
        try{
          const FV = firebase.firestore.FieldValue;
          await hmAmFresh(who);
          let name = '';
          if(role === 'member') name = d.memberName || '';
          if(role === 'creator') name = d.creatorName || '';
          await ref.collection('messages').add({ sender: role, name, text: text.slice(0, 1500), createdAt: FV.serverTimestamp() });
          const upd = { lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastSender: role };
          ['member', 'creator', 'admin'].filter(r => r !== role).forEach(r => { upd[{ member: 'unreadMember', creator: 'unreadCreator', admin: 'unreadAdmin' }[r]] = FV.increment(1); });
          await ref.update(upd);
          input.value = '';
        }catch(e){ console.error('amicable send error', e); hmAmToast(hmAmT('Message non envoyé. Réessaie.', 'Message not sent. Try again.')); }
        send.disabled = false;
      };
    }
    foot.querySelectorAll('[data-act]').forEach(b => b.onclick = () => hmAmAction(b.dataset.act, id, d, who, ref));
  };
  hmAmDocUnsub = ref.onSnapshot(s => {
    if(!s.exists){ hmAmToast(hmAmT('Chat introuvable.', 'Chat not found.')); hmAmClose(); return; }
    current = s.data();
    renderFoot();
    docReady = true; showWhenReady();
    if(unreadKey && current[unreadKey] > 0) ref.update({ [unreadKey]: 0 }).catch(() => {});
  }, e => { console.error('amicable doc error', e); showWhenReady(true); hmAmToast(hmAmT('Accès refusé à ce chat.', 'Access denied to this chat.')); hmAmClose(); });
  hmAmThreadUnsub = ref.collection('messages').orderBy('createdAt', 'asc').onSnapshot(s => {
    const box = ov.querySelector('#hm-am-msgs');
    const msgs = s.docs.map(m => m.data());
    const html = msgs.length ? msgs.map(m => hmAmMsgHtml(m, role)).join('') : `<div class="hm-am-empty">${hmAmT('Aucun message.', 'No messages.')}</div>`;
    if(box.innerHTML !== html) box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
    msgsReady = true; showWhenReady();
  }, e => { console.error('amicable thread error', e); showWhenReady(true); });
}

/* Confirmation « Oui / Non » dans le style du site (au-dessus du chat). */
function hmAmConfirm(q){
  return new Promise((resolve) => {
    document.getElementById('hm-am-confirm')?.remove();
    const m = document.createElement('div');
    m.id = 'hm-am-confirm';
    m.style.cssText = 'position:fixed;inset:0;z-index:12100;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML = `<div style="width:100%;max-width:360px;background:var(--bg-elev,#1f1a26);border:1px solid rgba(217,183,101,.35);border-radius:18px;padding:18px;text-align:center;color:var(--text,#eee);">
      <div style="display:flex;justify-content:center;color:#d9b765;margin-bottom:8px;">${hmAmIco('info', 26)}</div>
      <p style="font-size:13.5px;line-height:1.5;margin:0 0 14px;">${hmAmEsc(q)}</p>
      <div style="display:flex;gap:8px;"><button type="button" class="hm-am-btn" data-v="0" style="flex:1;justify-content:center;">${hmAmT('Non', 'No')}</button><button type="button" class="hm-am-btn gold" data-v="1" style="flex:1;justify-content:center;">${hmAmT('Oui', 'Yes')}</button></div>
    </div>`;
    document.body.appendChild(m);
    m.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { m.remove(); resolve(b.dataset.v === '1'); });
  });
}
async function hmAmAction(act, id, d, who, ref){
  const FV = firebase.firestore.FieldValue;
  const ask = hmAmConfirm;
  try{
    await hmAmFresh(who);
    if(act === 'resolve'){
      if(!(await ask(hmAmT('Confirmer : le problème est réglé ?', 'Confirm: the problem is settled?')))) return;
      await ref.update({ status: 'resolved', updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(), lastSender: who.role, unreadCreator: FV.increment(1), unreadAdmin: FV.increment(1), unreadMember: FV.increment(who.role === 'member' ? 0 : 1) });
      await ref.collection('messages').add({ sender: 'system', name: '', text: who.role === 'admin' ? hmAmT('Marqué comme réglé par l’équipe', 'Marked settled by the team') : hmAmT('Le membre a indiqué que c’est réglé ✅', 'The member said it is settled ✅'), createdAt: FV.serverTimestamp() });
      hmAmToast(hmAmT('C’est noté : réglé ✅', 'Noted: settled ✅'));
    }
    if(act === 'reopen'){
      await ref.update({ status: 'open', updatedAt: FV.serverTimestamp() });
      await ref.collection('messages').add({ sender: 'system', name: '', text: hmAmT('Chat rouvert par l’équipe', 'Chat reopened by the team'), createdAt: FV.serverTimestamp() });
    }
    if(act === 'escalate'){
      if(!(await ask(hmAmT('Contester : une plainte officielle sera ouverte et l’administrateur tranchera. Continuer ?', 'Dispute: an official complaint will be opened and the administrator will decide. Continue?')))) return;
      if(typeof hmTicketCreate !== 'function'){ hmAmToast(hmAmT('Plaintes indisponibles pour le moment.', 'Complaints unavailable right now.')); return; }
      const reason = HM_AM_REASONS.find(r => r[0] === d.reason) || HM_AM_REASONS[3];
      const ticketId = await hmTicketCreate({
        who, fromName: d.memberName || '', cat: 'content',
        subject: hmAmT('Contenu non conforme — ', 'Non-conforming content — ') + ((d.subject && d.subject.title) || ''),
        text: hmAmT(`Chat à l’amiable non réglé. Motif : ${reason[1]}. Voir la conversation à l’amiable liée.`, `Amicable chat not settled. Reason: ${reason[2]}. See the linked amicable conversation.`),
        target: { name: d.creatorName || '', id: d.creatorId || '', role: 'creator' },
        context: { type: 'amicable', amicableId: id, creatorId: d.creatorId || '', memberUid: d.memberUid || '', orderId: (d.subject && d.subject.orderId) || '', itemId: (d.subject && d.subject.itemId) || '', price: (d.subject && d.subject.price) || null },
        source: 'amicable'
      });
      await ref.update({ status: 'escalated', ticketId, updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(), lastSender: 'member', unreadCreator: FV.increment(1), unreadAdmin: FV.increment(1) });
      await ref.collection('messages').add({ sender: 'system', name: '', text: hmAmT(`Le membre conteste : plainte officielle ${typeof hmTkId === 'function' ? hmTkId(ticketId) : ''} ouverte. L’administrateur va trancher.`, `The member disputes: official complaint ${typeof hmTkId === 'function' ? hmTkId(ticketId) : ''} opened. The administrator will decide.`), createdAt: FV.serverTimestamp() });
      hmAmToast(hmAmT('Contestation envoyée. Suis-la dans « Mes plaintes ».', 'Dispute sent. Follow it in “My complaints”.'));
    }
  }catch(e){
    console.error('amicable action error', e);
    hmAmToast(hmAmT('Action impossible. Réessaie.', 'Action failed. Please try again.'));
  }
}

/* ================================================================
   LISTES (tableaux de bord membre, créatrice, admin)
   opts = { role:'member'|'creator'|'admin', creatorId, memberUid (filtre optionnel), title }
   ================================================================ */
let hmAmListUnsub = null;
function hmRenderAmicableList(container, opts){
  if(!container) return;
  hmAmEnsureStyle();
  opts = opts || {};
  const role = opts.role;
  const who = hmAmWho(role);
  if(hmAmListUnsub){ hmAmListUnsub(); hmAmListUnsub = null; }
  if(!who){ container.innerHTML = `<div class="hm-tk"><p class="tk-empty">${hmAmT('Connecte-toi pour voir tes chats à l’amiable.', 'Log in to see your amicable chats.')}</p></div>`; return; }
  const intro = {
    member: hmAmT('Un contenu acheté ne correspond pas ? Ouvre un chat à l’amiable depuis « Mes achats » ou depuis la messagerie de la créatrice. Si ce n’est pas réglé, tu pourras « Contester ».', 'A purchased content doesn’t match? Open an amicable chat from “My purchases” or from the creator’s messages. If it isn’t settled, you can “Dispute”.'),
    creator: hmAmT('Quand un membre signale un problème sur un contenu acheté, la conversation apparaît ici. Réponds et renvoie le bon contenu : c’est la règle du site.', 'When a member reports a problem with purchased content, the conversation appears here. Reply and send the right content: that’s the site rule.'),
    admin: hmAmT('Toutes les conversations à l’amiable. Tu peux intervenir à tout moment. Les contestations deviennent des plaintes officielles.', 'All amicable conversations. You can step in at any time. Disputes become official complaints.')
  }[role] || '';
  container.innerHTML = `
    <div class="hm-tk">
      ${opts.noTitle ? '' : `<h2>${hmAmEsc(opts.title || hmAmT('À l’amiable', 'Amicable'))}</h2>`}
      <p class="tk-sub">${hmAmEsc(intro)}</p>
      <div class="tk-filters" id="hm-am-filters">
        <button type="button" class="tk-filter active" data-f="open">${hmAmT('En cours', 'Open')}</button>
        <button type="button" class="tk-filter" data-f="escalated">${hmAmT('Contestés', 'Disputed')}</button>
        <button type="button" class="tk-filter" data-f="resolved">${hmAmT('Réglés', 'Settled')}</button>
${role === 'admin' ? `<button type="button" class="tk-filter" data-f="archived">${hmAmT('Archivés', 'Archived')}</button>` : ''}
        <button type="button" class="tk-filter" data-f="all">${hmAmT('Tous', 'All')}</button>
      </div>
      <div class="hm-am-list" id="hm-am-list"><div class="hm-am-empty">${hmAmT('Chargement…', 'Loading…')}</div></div>
    </div>`;
  let rows = [];
  let filter = 'open';
  const unreadKey = { member: 'unreadMember', creator: 'unreadCreator', admin: 'unreadAdmin' }[role];
  const paint = () => {
    const box = container.querySelector('#hm-am-list'); if(!box) return;
    // 12/11/2026 : archives (administrateur) — rien n'est effacé, juste rangé
    const isArch = (x) => role === 'admin' && typeof window.hmDirIsArchived === 'function' && window.hmDirIsArchived('amicable', x);
    let list = rows.filter(x => {
      if(filter === 'archived') return isArch(x);
      if(isArch(x)) return false;
      return filter === 'all' || x.data.status === filter;
    });
    if(opts.memberUid) list = list.filter(x => x.data.memberUid === opts.memberUid);
    box.innerHTML = list.length ? list.map(x => {
      const d = x.data, st = HM_AM_STATUS[d.status] || HM_AM_STATUS.open;
      const other = role === 'member' ? (d.creatorName || '—') : role === 'creator' ? (d.memberName || '—') : `${d.memberName || '—'} ↔ ${d.creatorName || '—'}`;
      return `<button type="button" class="hm-am-row" data-id="${hmAmEsc(x.id)}" style="--am-c:${st.color};">
        ${d[unreadKey] > 0 ? '<span class="hm-am-dot"></span>' : ''}
        <span class="r-main"><b>${hmAmEsc((d.subject && d.subject.title) || hmAmT('Contenu acheté', 'Purchased content'))}</b><span>${hmAmEsc(other)} · ${hmAmEsc(hmAmDate(d.lastMessageAt || d.createdAt))}</span></span>
        <span class="hm-am-chip" style="background:${st.color};">${hmAmEsc(hmAmT(st.fr, st.en))}</span>
        ${role === 'admin' && typeof window.hmDirSetArchived === 'function' ? `<span class="hm-am-arch" role="button" tabindex="0" data-arch="${hmAmEsc(x.id)}">${filter === 'archived' ? hmAmT('Désarchiver', 'Unarchive') : hmAmT('Archiver', 'Archive')}</span>` : ''}
      </button>`;
    }).join('') : `<div class="hm-am-empty">${hmAmT('Rien ici pour le moment 👍', 'Nothing here for now 👍')}</div>`;
    box.querySelectorAll('.hm-am-row').forEach(b => b.onclick = () => hmAmOpen(b.dataset.id, role));
    box.querySelectorAll('.hm-am-arch').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const x = rows.find(r => r.id === b.dataset.arch); if(!x) return;
      Promise.resolve(window.hmDirSetArchived('amicable', x, !isArch(x), who.dbInst.collection('amicable').doc(x.id))).then(paint);
    });
  };
  container.querySelectorAll('#hm-am-filters .tk-filter').forEach(b => b.onclick = () => {
    filter = b.dataset.f;
    container.querySelectorAll('#hm-am-filters .tk-filter').forEach(x => x.classList.toggle('active', x === b));
    paint();
  });
  let q = who.dbInst.collection('amicable');
  if(role === 'member') q = q.where('memberUid', '==', who.uid);
  else if(role === 'creator') q = q.where('creatorId', '==', String(opts.creatorId || ''));
  else q = q.orderBy('lastMessageAt', 'desc').limit(300);
  hmAmListUnsub = q.onSnapshot(s => {
    rows = s.docs.map(d => ({ id: d.id, data: d.data() }));
    const ms = (t) => (t && t.toMillis ? t.toMillis() : 0);
    rows.sort((a, b) => ms(b.data.lastMessageAt) - ms(a.data.lastMessageAt));
    paint();
    if(typeof opts.onCount === 'function') opts.onCount(rows.filter(x => x.data[unreadKey] > 0).length);
  }, e => {
    console.error('amicable list error', e);
    const box = container.querySelector('#hm-am-list');
    if(box) box.innerHTML = `<div class="hm-am-empty">${hmAmT('Impossible de charger (règles Firebase à mettre à jour ?).', 'Could not load (Firebase rules to update?).')}</div>`;
  });
}

/* Nombre de chats à l'amiable non lus par l'admin (badge du tableau directeur) */
async function hmAmAdminUnread(){
  try{
    const s = await db.collection('amicable').where('unreadAdmin', '>', 0).limit(99).get();
    return s.size;
  }catch(e){ return 0; }
}
