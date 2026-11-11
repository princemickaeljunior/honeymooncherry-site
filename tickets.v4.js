/* ================================================================
   PLAINTES & TICKETS — HoneymoonCherry (fichier à part : tickets.js)
   - Membre et créatrice : onglet "Mes plaintes" (plaintes + problèmes
     techniques), chaque plainte = un ticket avec sa propre conversation
     avec l'Équipe HoneymoonCherry et la décision finale.
   - Administrateur : "Centre des plaintes" (plein écran) — boîte de
     réception rouge/orange/grise, infos des comptes, "Que faire",
     réponse, statut, décision, transfert à la maintenance technique.
   Données Firestore : tickets/{id} + tickets/{id}/messages/{id}.
   Aucune dépendance au chargement : tr, LANG, escText, toast, db, auth,
   memberDb, memberAuth… ne sont utilisés qu'au moment de l'affichage.
   ================================================================ */

/* E-mail de la maintenance technique externe (à remplir quand tu l'auras).
   Le bouton "Transférer à la maintenance" lui envoie le résumé du ticket. */
const HM_MAINTENANCE_EMAIL = '';

function hmTkT(fr, en){ return (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en; }
function hmTkEsc(s){ return typeof escText === 'function' ? escText(s == null ? '' : String(s)) : String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function hmTkToast(m){ if(typeof toast === 'function') toast(m); }
function hmTkId(id){ return '#' + String(id || '').slice(0, 6).toUpperCase(); }
function hmTkDate(ts){
  const d = ts && ts.toDate ? ts.toDate() : (ts instanceof Date ? ts : null);
  if(!d) return '';
  return d.toLocaleString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

/* ---------------- Catégories, gravité, "Que faire" ---------------- */
const HM_TK_CATS = {
  refund:      { type: 'complaint', sev: 'normal', fr: 'Remboursement (show privé, tokens)', en: 'Refund (private show, tokens)', guide: 'refund' },
  behavior:    { type: 'complaint', sev: 'high',   fr: "Comportement d'un membre ou d'une créatrice", en: 'Behaviour of a member or creator', guide: 'behavior' },
  harassment:  { type: 'complaint', sev: 'high',   fr: 'Harcèlement, menaces, chantage', en: 'Harassment, threats, blackmail', guide: 'behavior' },
  minor:       { type: 'complaint', sev: 'zero',   fr: 'Personne mineure suspectée', en: 'Suspected minor', guide: 'zero' },
  nonconsent:  { type: 'complaint', sev: 'zero',   fr: 'Contenu sans consentement ou deepfake', en: 'Non-consensual content or deepfake', guide: 'zero' },
  illegal:     { type: 'complaint', sev: 'zero',   fr: 'Contenu illégal (animal, violence…)', en: 'Illegal content (animal, violence…)', guide: 'zero' },
  stolen:      { type: 'complaint', sev: 'high',   fr: 'Contenu volé ou usurpation', en: 'Stolen content or impersonation', guide: 'stolen' },
  scam:        { type: 'complaint', sev: 'high',   fr: 'Arnaque ou paiement hors du site', en: 'Scam or off-site payment', guide: 'stolen' },
  payment:     { type: 'complaint', sev: 'normal', fr: 'Paiement ou tokens', en: 'Payment or tokens', guide: 'payment' },
  content:     { type: 'complaint', sev: 'normal', fr: 'Contenu acheté non conforme', en: 'Purchased content not as described', guide: 'content' },
  other:       { type: 'complaint', sev: 'normal', fr: 'Autre plainte', en: 'Other complaint', guide: 'other' },
  techBug:     { type: 'technical', sev: 'tech',   fr: 'Bug ou page qui ne marche pas', en: 'Bug or page not working', guide: 'tech' },
  techLive:    { type: 'technical', sev: 'tech',   fr: 'Live, caméra ou son', en: 'Live, camera or sound', guide: 'tech' },
  techLogin:   { type: 'technical', sev: 'tech',   fr: 'Connexion ou compte', en: 'Login or account', guide: 'tech' },
  techPayment: { type: 'technical', sev: 'tech',   fr: 'Paiement bloqué', en: 'Payment blocked', guide: 'tech' },
  techOther:   { type: 'technical', sev: 'tech',   fr: 'Autre problème technique', en: 'Other technical issue', guide: 'tech' }
};
/* Motifs des signalements déjà existants sur le site → catégorie de ticket */
const HM_TK_REASON_MAP = { not_as_described: 'refund', no_show: 'refund', rude: 'behavior', minor_or_illegal: 'minor', payment: 'payment', minor: 'minor', nonconsent: 'nonconsent', privacy: 'nonconsent', harassment: 'harassment', scam: 'scam', stolen: 'stolen', impersonation: 'stolen', violence: 'illegal', illegal: 'illegal', spam: 'other', other: 'other' };

const HM_TK_GUIDE = {
  zero: {
    fr: ['Suspends tout de suite le compte visé ou retire le contenu.', 'Ne supprime rien : garde les preuves (captures, liens, messages, date).', 'Signale sur PHAROS (internet-signalement.gouv.fr). Pour un mineur, aussi sur pointdecontact.net.', 'Ne contacte pas la personne visée pour « vérifier ».', 'Réponds au plaignant : « Merci, nous avons pris les mesures nécessaires. »', 'Écris ta décision et clôture le ticket.'],
    en: ['Immediately suspend the reported account or remove the content.', 'Delete nothing: keep the evidence (screenshots, links, messages, date).', 'Report on PHAROS (internet-signalement.gouv.fr). For a minor, also on pointdecontact.net.', 'Do not contact the reported person to "check".', 'Reply to the reporter: "Thank you, we have taken the necessary action."', 'Write your decision and close the ticket.']
  },
  refund: {
    fr: ["Regarde les infos du show : tokens payés, qui a arrêté, temps restant.", "Si la créatrice a arrêté ou a disparu : les minutes restantes ont déjà été remboursées automatiquement — vérifie seulement.", "Si le membre est parti lui-même : pas de remboursement (conditions acceptées avant le show), sauf problème technique prouvé.", "Si c'est flou, demande sa version à l'autre personne.", 'Décide : rembourser X tokens ou refuser, en expliquant en une phrase.', 'Un paiement par carte contesté est traité par Segpay, pas ici.'],
    en: ['Check the show info: tokens paid, who stopped, time left.', 'If the creator stopped or disappeared: remaining minutes were already refunded automatically — just check.', 'If the member left on their own: no refund (terms accepted before the show), unless a proven technical issue.', 'If unclear, ask the other person for their version.', 'Decide: refund X tokens or decline, explaining in one sentence.', 'A disputed card payment is handled by Segpay, not here.']
  },
  behavior: {
    fr: ['Lis le message signalé et l’historique de la conversation.', "Si c'est flou, demande sa version à la personne visée.", '1re fois et léger : avertissement.', 'Grave ou récidive : suspension de 7 à 30 jours.', 'Menaces ou chantage : fermeture du compte, et conseille au plaignant de porter plainte (17 ou 3018).', 'Écris ta décision et clôture.'],
    en: ['Read the reported message and the conversation history.', 'If unclear, ask the reported person for their version.', 'First time and minor: warning.', 'Serious or repeated: 7 to 30 day suspension.', 'Threats or blackmail: account closure, and advise the reporter to file a police complaint.', 'Write your decision and close.']
  },
  stolen: {
    fr: ['Demande la preuve : lien du contenu original, capture du paiement hors site.', 'Contenu volé : retire-le et avertis le compte.', 'Arnaque ou paiement hors site : suspension ; récidive : fermeture.', 'Écris ta décision et clôture.'],
    en: ['Ask for proof: link to the original content, screenshot of the off-site payment.', 'Stolen content: remove it and warn the account.', 'Scam or off-site payment: suspension; repeat: closure.', 'Write your decision and close.']
  },
  content: {
    fr: ['Ouvre le chat à l’amiable lié (bouton « Voir le chat à l’amiable ») et lis tout l’échange.', 'Compare l’aperçu vendu et le contenu envoyé par la créatrice.', 'Règle du site : pas de remboursement après achat ; la créatrice doit envoyer le bon contenu.', 'Si la créatrice refuse ou ne répond pas sous 72 h : exception, rembourse en tokens ou via Segpay.', 'Si le membre abuse (contenu conforme) : refuse et rappelle la règle.', 'Écris ta décision et clôture.'],
    en: ['Open the linked amicable chat (“View amicable chat” button) and read the whole exchange.', 'Compare the preview sold and the content sent by the creator.', 'Site rule: no refund after purchase; the creator must send the right content.', 'If the creator refuses or doesn’t answer within 72 h: exception, refund in tokens or via Segpay.', 'If the member abuses (content conforms): refuse and remind the rule.', 'Write your decision and close.']
  },
  payment: {
    fr: ['Demande la date, le montant et une capture.', 'Vérifie le solde de tokens du compte.', 'Paiement par carte : Segpay gère les remboursements et contestations.', 'Écris ta décision et clôture.'],
    en: ['Ask for the date, amount and a screenshot.', 'Check the account’s token balance.', 'Card payment: Segpay handles refunds and disputes.', 'Write your decision and close.']
  },
  other: {
    fr: ['Lis la demande et demande des précisions si besoin.', 'Si ça relève d’une autre catégorie, traite-la comme telle.', 'Écris ta décision et clôture.'],
    en: ['Read the request and ask for details if needed.', 'If it belongs to another category, handle it as such.', 'Write your decision and close.']
  },
  tech: {
    fr: ["Regarde l'appareil et le navigateur (enregistrés automatiquement).", "Demande une capture d'écran et l'heure du problème.", 'Essaie de reproduire le problème.', 'Si tu ne trouves pas : « Transférer à la maintenance » (le résumé part par e-mail).', "Tiens l'utilisateur au courant, clôture quand c'est réglé."],
    en: ['Check the device and browser (saved automatically).', 'Ask for a screenshot and the time of the issue.', 'Try to reproduce the problem.', 'If you can’t find it: "Forward to maintenance" (the summary is emailed).', 'Keep the user informed, close when fixed.']
  }
};
const HM_TK_STATUS = {
  new:       { fr: 'Nouveau', en: 'New', color: '#e0566b' },
  progress:  { fr: 'En cours', en: 'In progress', color: '#e8a33d' },
  waiting:   { fr: 'Réponse attendue', en: 'Awaiting reply', color: '#6aa6ff' },
  forwarded: { fr: 'Transmis à la maintenance', en: 'Sent to maintenance', color: '#6aa6ff' },
  resolved:  { fr: 'Résolu', en: 'Resolved', color: '#3fbf7f' },
  closed:    { fr: 'Clôturé', en: 'Closed', color: '#8a8a8a' }
};
const HM_TK_SEV_COLOR = { zero: '#e0566b', high: '#e8a33d', normal: '#9a9a9a', tech: '#6aa6ff' };
function hmTkCat(key){ return HM_TK_CATS[key] || HM_TK_CATS.other; }
function hmTkIsOpen(t){ return t.status !== 'resolved' && t.status !== 'closed'; }

/* ---------------- Icônes (même style trait fin que les menus) ---------------- */
const HM_TK_ICONS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  gavel: '<path d="M14.5 12.5l-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
};
function hmTkIco(name, size, color){
  return `<svg width="${size || 16}" height="${size || 16}" viewBox="0 0 24 24" fill="none" stroke="${color || 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${HM_TK_ICONS[name] || ''}</svg>`;
}

function hmTkEnsureStyle(){
  if(document.getElementById('hm-tk-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-tk-style';
  st.textContent = `
    .hm-tk{--tk-gold:#d9b765;--tk-line:rgba(217,183,101,.2);color:var(--text,#eee);font-size:13.5px;line-height:1.55;}
    .hm-tk h2{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:21px;margin:0 0 4px;}
    .hm-tk .tk-sub{color:var(--text-muted,#aaa);font-size:12.5px;margin:0 0 16px;}
    .hm-tk .tk-actions{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 18px;}
    .hm-tk .tk-btn{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 16px;font-size:12.5px;font-weight:700;cursor:pointer;border:1px solid var(--tk-line);background:rgba(255,255,255,.03);color:var(--text,#eee);}
    .hm-tk .tk-btn.primary{background:var(--honey,#d9b765);border-color:var(--honey,#d9b765);color:#1a1206;}
    .hm-tk .tk-btn.red{border-color:rgba(224,86,107,.6);color:#ffb3bf;}
    .hm-tk .tk-btn:disabled{opacity:.5;cursor:default;}
    .hm-tk .tk-form{border:1px solid var(--tk-line);border-radius:16px;padding:16px;margin:0 0 18px;background:rgba(0,0,0,.18);}
    .hm-tk .tk-form label{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted,#aaa);margin:10px 0 6px;}
    .hm-tk select, .hm-tk input[type=text], .hm-tk textarea{width:100%;box-sizing:border-box;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:10px 12px;font-size:13.5px;font-family:inherit;}
    .hm-tk textarea{resize:vertical;min-height:90px;}
    .hm-tk .tk-drawer{border:1px solid var(--tk-line);border-radius:16px;margin:0 0 12px;background:rgba(0,0,0,.14);overflow:hidden;}
    .hm-tk .tk-drawer > summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:13px 16px;font-weight:800;font-size:13px;letter-spacing:.03em;text-transform:uppercase;}
    .hm-tk .tk-drawer > summary::-webkit-details-marker, .hm-tk .tk-item > summary::-webkit-details-marker{display:none;}
    .hm-tk .tk-drawer > summary .tk-count{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--tk-gold);}
    .hm-tk .tk-chev{margin-left:auto;color:var(--tk-gold);transition:transform .2s;}
    .hm-tk details[open] > summary > .tk-chev{transform:rotate(180deg);}
    .hm-tk .tk-drawer-body{padding:0 12px 12px;max-height:620px;overflow-y:auto;}
    .hm-tk .tk-item{border:1px solid var(--border,#333);border-left:4px solid var(--tk-sev,#999);border-radius:12px;margin:0 0 8px;background:rgba(255,255,255,.025);}
    .hm-tk .tk-item > summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:11px 12px;flex-wrap:wrap;}
    .hm-tk .tk-num{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-muted,#aaa);}
    .hm-tk .tk-subj{font-weight:700;font-size:13px;flex:1;min-width:140px;}
    .hm-tk .tk-chip{font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 9px;color:#fff;white-space:nowrap;}
    .hm-tk .tk-date{font-size:11px;color:var(--text-muted,#aaa);white-space:nowrap;}
    .hm-tk .tk-unread{width:9px;height:9px;border-radius:50%;background:#e0566b;box-shadow:0 0 0 3px rgba(224,86,107,.2);}
    .hm-tk .tk-body{padding:0 12px 12px;}
    .hm-tk .tk-thread{max-height:360px;overflow-y:auto;padding:6px 2px;display:flex;flex-direction:column;gap:8px;}
    .hm-tk .tk-msg{max-width:82%;border-radius:14px;padding:8px 12px;font-size:13px;white-space:pre-wrap;word-break:break-word;}
    .hm-tk .tk-msg .tk-who{font-size:10.5px;font-weight:800;margin-bottom:2px;display:flex;align-items:center;gap:5px;}
    .hm-tk .tk-msg .tk-when{font-size:10px;color:var(--text-muted,#aaa);margin-top:3px;text-align:right;}
    .hm-tk .tk-msg.user{align-self:flex-end;background:rgba(255,255,255,.06);border:1px solid var(--border,#333);}
    .hm-tk .tk-msg.admin{align-self:flex-start;background:rgba(217,183,101,.09);border:1px solid rgba(217,183,101,.35);}
    .hm-tk .tk-msg.admin .tk-who{color:var(--tk-gold);}
    .hm-tk .tk-msg.decision{align-self:stretch;max-width:none;background:rgba(63,191,127,.08);border:1px solid rgba(63,191,127,.5);}
    .hm-tk .tk-msg.decision .tk-who{color:#3fbf7f;}
    .hm-tk .tk-status-line{align-self:center;font-size:11px;color:var(--text-muted,#aaa);background:rgba(255,255,255,.04);border-radius:999px;padding:3px 10px;}
    .hm-tk .tk-reply{display:flex;gap:8px;margin-top:10px;align-items:flex-end;}
    .hm-tk .tk-reply textarea{min-height:44px;height:44px;}
    .hm-tk .tk-send{width:44px;height:44px;border-radius:50%;border:none;background:var(--honey,#d9b765);color:#1a1206;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}
    .hm-tk .tk-empty{color:var(--text-muted,#aaa);font-size:12.5px;padding:8px 4px 4px;}
    .hm-tk .tk-panel{border:1px solid var(--tk-line);border-radius:12px;padding:10px 12px;margin:0 0 10px;background:rgba(0,0,0,.15);font-size:12.5px;}
    .hm-tk .tk-panel h4{margin:0 0 6px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--tk-gold);display:flex;align-items:center;gap:6px;}
    .hm-tk .tk-panel ol{margin:0;padding-left:18px;}
    .hm-tk .tk-panel li{margin:0 0 4px;}
    .hm-tk .tk-kv{display:grid;grid-template-columns:110px 1fr;gap:3px 10px;}
    .hm-tk .tk-kv span:nth-child(odd){color:var(--text-muted,#aaa);}
    .hm-tk .tk-admin-grid{display:grid;grid-template-columns:1fr;gap:12px;}
    .hm-tk .tk-filters{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px;}
    .hm-tk .tk-filter{border:1px solid var(--tk-line);background:rgba(255,255,255,.03);color:var(--text,#eee);border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;cursor:pointer;}
    .hm-tk .tk-filter.active{background:var(--honey,#d9b765);color:#1a1206;border-color:var(--honey,#d9b765);}
    .hm-tk .tk-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 16px;}
    .hm-tk .tk-stat{border:1px solid var(--tk-line);border-radius:14px;padding:12px;text-align:center;background:rgba(255,255,255,.03);}
    .hm-tk .tk-stat b{display:block;font-size:22px;font-family:'Fraunces',Georgia,serif;}
    .hm-tk .tk-stat span{font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--text-muted,#aaa);}
    @media (min-width: 860px){ .hm-tk .tk-admin-grid{grid-template-columns:1.35fr 1fr;} }
    @media (max-width: 520px){ .hm-tk .tk-stats{grid-template-columns:repeat(2,1fr);} }
  `;
  document.head.appendChild(st);
}

/* ---------------- Qui est connecté ? ---------------- */
function hmTkWho(role){
  if(role === 'member'){
    const u = typeof memberAuth !== 'undefined' && memberAuth && memberAuth.currentUser;
    if(u && !u.isAnonymous) return { role: 'member', uid: u.uid, dbInst: memberDb, authInst: memberAuth };
    return null;
  }
  if(role === 'creator'){
    const u = typeof auth !== 'undefined' && auth && auth.currentUser;
    if(u && !u.isAnonymous) return { role: 'creator', uid: u.uid, dbInst: db, authInst: auth };
    return null;
  }
  return hmTkWho('member') || ((typeof isAdmin === 'function' && isAdmin()) ? null : hmTkWho('creator'));
}
async function hmTkFreshToken(authInst){
  try{ if(typeof hmForceFreshToken === 'function') await hmForceFreshToken(authInst); }catch(e){}
}

/* ---------------- Création d'un ticket ---------------- */
async function hmTicketCreate(opts){
  // opts: { who, fromName, cat, subject, text, target:{name,id,role}, context, source }
  const who = opts.who;
  if(!who) throw new Error('not_signed_in');
  const cat = hmTkCat(opts.cat);
  const FV = firebase.firestore.FieldValue;
  await hmTkFreshToken(who.authInst);
  const ref = await who.dbInst.collection('tickets').add({
    type: cat.type, cat: opts.cat in HM_TK_CATS ? opts.cat : 'other', severity: cat.sev, status: 'new',
    fromUid: who.uid, fromRole: who.role, fromName: String(opts.fromName || '').slice(0, 80),
    fromEmail: who.role === 'creator' ? String((who.authInst.currentUser && who.authInst.currentUser.email) || '').toLowerCase() : '',
    subject: String(opts.subject || '').slice(0, 140),
    target: opts.target ? { name: String(opts.target.name || '').slice(0, 80), id: String(opts.target.id || '').slice(0, 80), role: String(opts.target.role || '').slice(0, 20) } : null,
    context: opts.context || null,
    source: opts.source || 'form',
    device: cat.type === 'technical' ? String(navigator.userAgent || '').slice(0, 300) : '',
    createdAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(),
    lastSender: 'user', adminUnread: 1, userUnread: 0, decision: ''
  });
  await ref.collection('messages').add({ sender: 'user', kind: 'message', text: String(opts.text || '').slice(0, 2000), createdAt: FV.serverTimestamp() });
  // Alerte e-mail à l'admin (si EmailJS est configuré sur le site)
  try{
    if(typeof emailjs !== 'undefined' && typeof EMAILJS_PUBLIC_KEY !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'TON_EMAILJS_PUBLIC_KEY'){
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: ADMIN_NOTIFY_EMAIL, subject: `HoneymoonCherry — ${cat.sev === 'zero' ? 'URGENT — ' : ''}Ticket ${hmTkId(ref.id)} (${cat.fr})`,
        buyer_name: opts.fromName || who.role, buyer_contact: '', creator_name: (opts.target && opts.target.name) || '',
        item_desc: String(opts.text || '').slice(0, 800), price: '', ref: 'TICKET'
      }).catch(() => {});
    }
  }catch(e){}
  return ref.id;
}
async function hmTkMyName(who){
  try{
    if(who.role === 'member'){
      const d = await who.dbInst.collection('members').doc(who.uid).get();
      return (d.exists && d.data().username) || '';
    }
    const u = who.authInst.currentUser;
    return (u && (u.displayName || (u.email || '').split('@')[0])) || '';
  }catch(e){ return ''; }
}
/* Appelé par les signalements déjà existants (message, live, show privé,
   formulaire "Signaler") : si la personne est connectée, son signalement
   devient aussi un ticket visible dans "Mes plaintes". Ne bloque jamais. */
async function hmTicketFromReport(r){
  try{
    const who = hmTkWho(r.role);
    if(!who) return;
    const fromName = r.fromName || await hmTkMyName(who);
    await hmTicketCreate({
      who, fromName, cat: HM_TK_REASON_MAP[r.reason] || 'other',
      subject: r.subject || '', text: r.text || '', target: r.target || null, context: r.context || null, source: 'report'
    });
  }catch(e){ console.error('hmTicketFromReport error', e); }
}

/* ---------------- Rendu d'un fil de messages ---------------- */
function hmTkThreadHtml(msgs, viewer){
  if(!msgs.length) return `<div class="tk-empty">${hmTkT('Chargement…', 'Loading…')}</div>`;
  return msgs.map(m => {
    if(m.kind === 'status') return `<div class="tk-status-line">${hmTkEsc(m.text)} · ${hmTkEsc(hmTkDate(m.createdAt))}</div>`;
    if(m.kind === 'decision') return `<div class="tk-msg decision"><div class="tk-who">${hmTkIco('gavel', 12)} ${hmTkT('Décision de l’équipe', 'Team decision')}</div>${hmTkEsc(m.text)}<div class="tk-when">${hmTkEsc(hmTkDate(m.createdAt))}</div></div>`;
    const isAdminMsg = m.sender === 'admin';
    const who = isAdminMsg ? `${hmTkIco('shield', 12)} ${hmTkT('Équipe HoneymoonCherry', 'HoneymoonCherry team')}` : (viewer === 'admin' ? hmTkT('Utilisateur', 'User') : hmTkT('Toi', 'You'));
    return `<div class="tk-msg ${isAdminMsg ? 'admin' : 'user'}"><div class="tk-who">${who}</div>${hmTkEsc(m.text)}<div class="tk-when">${hmTkEsc(hmTkDate(m.createdAt))}</div></div>`;
  }).join('');
}
function hmTkSummaryHtml(id, t, viewer){
  const cat = hmTkCat(t.cat);
  const st = HM_TK_STATUS[t.status] || HM_TK_STATUS.new;
  const unread = viewer === 'admin' ? (t.adminUnread > 0) : (t.userUnread > 0);
  const title = t.subject || hmTkT(cat.fr, cat.en);
  const who = viewer === 'admin' ? `<span class="tk-date">${hmTkEsc(t.fromName || '—')} · ${t.fromRole === 'creator' ? hmTkT('créatrice', 'creator') : hmTkT('membre', 'member')}</span>` : '';
  return `<summary>${unread ? '<span class="tk-unread"></span>' : ''}<span class="tk-num">${hmTkId(id)}</span><span class="tk-subj">${hmTkEsc(title)}</span>${who}<span class="tk-chip" style="background:${st.color};">${hmTkEsc(hmTkT(st.fr, st.en))}</span><span class="tk-date">${hmTkEsc(hmTkDate(t.lastMessageAt || t.createdAt))}</span></summary>`;
}

/* ================================================================
   CÔTÉ MEMBRE / CRÉATRICE : onglet "Mes plaintes"
   ================================================================ */
let hmTkUserUnsub = null;
let hmTkUserThreadUnsubs = {};
function hmRenderMyTickets(container, opts){
  if(!container) return;
  hmTkEnsureStyle();
  const who = hmTkWho(opts && opts.role);
  if(!who){ container.innerHTML = `<div class="hm-tk"><p class="tk-empty">${hmTkT('Connecte-toi pour voir tes plaintes.', 'Log in to see your complaints.')}</p></div>`; return; }
  container.innerHTML = `
    <div class="hm-tk">
      <h2>${hmTkT('Mes plaintes', 'My complaints')}</h2>
      <p class="tk-sub">${hmTkT("Chaque plainte a sa propre conversation avec l'Équipe HoneymoonCherry. Tu y suis les échanges et la décision finale.", 'Each complaint has its own conversation with the HoneymoonCherry team. Follow the replies and the final decision there.')}</p>
      <div class="tk-actions">
        <button type="button" class="tk-btn primary" data-new="complaint">${hmTkIco('plus', 15)} ${hmTkT('Nouvelle plainte', 'New complaint')}</button>
        <button type="button" class="tk-btn" data-new="technical">${hmTkIco('wrench', 15)} ${hmTkT('Problème technique', 'Technical issue')}</button>
      </div>
      <div class="tk-form-slot"></div>
      <details class="tk-drawer" data-drawer="open" open><summary>${hmTkIco('inbox', 16, '#d9b765')} ${hmTkT('Plaintes en cours', 'Open complaints')} <span class="tk-count"></span>${hmTkIco('chev', 14).replace('style="', 'class="tk-chev" style="')}</summary><div class="tk-drawer-body"></div></details>
      <details class="tk-drawer" data-drawer="tech"><summary>${hmTkIco('wrench', 16, '#6aa6ff')} ${hmTkT('Problèmes techniques', 'Technical issues')} <span class="tk-count"></span>${hmTkIco('chev', 14).replace('style="', 'class="tk-chev" style="')}</summary><div class="tk-drawer-body"></div></details>
      <details class="tk-drawer" data-drawer="closed"><summary>${hmTkIco('archive', 16, '#9a9a9a')} ${hmTkT('Plaintes clôturées', 'Closed complaints')} <span class="tk-count"></span>${hmTkIco('chev', 14).replace('style="', 'class="tk-chev" style="')}</summary><div class="tk-drawer-body"></div></details>
    </div>`;
  const root = container.querySelector('.hm-tk');
  root.querySelectorAll('[data-new]').forEach(b => b.onclick = () => hmTkOpenUserForm(root, who, b.dataset.new, opts));
  const openItems = new Set();
  let tickets = [];
  const paint = () => {
    const groups = { open: [], tech: [], closed: [] };
    tickets.forEach(x => {
      if(!hmTkIsOpen(x.data)) groups.closed.push(x);
      else if(x.data.type === 'technical') groups.tech.push(x);
      else groups.open.push(x);
    });
    Object.keys(groups).forEach(g => {
      const drawer = root.querySelector(`[data-drawer="${g}"]`);
      drawer.querySelector('.tk-count').textContent = `(${groups[g].length})`;
      const body = drawer.querySelector('.tk-drawer-body');
      body.innerHTML = groups[g].length ? '' : `<div class="tk-empty">${hmTkT('Rien ici pour le moment.', 'Nothing here yet.')}</div>`;
      groups[g].forEach(x => {
        const d = document.createElement('details');
        d.className = 'tk-item';
        d.style.setProperty('--tk-sev', HM_TK_SEV_COLOR[x.data.severity] || '#999');
        d.innerHTML = hmTkSummaryHtml(x.id, x.data, 'user') + `<div class="tk-body"><div class="tk-thread"></div>${hmTkIsOpen(x.data) ? `<div class="tk-reply"><textarea maxlength="2000" placeholder="${hmTkT('Écris ta réponse…', 'Write your reply…')}"></textarea><button type="button" class="tk-send" aria-label="Send">${hmTkIco('send', 17)}</button></div>` : `<div class="tk-empty">${hmTkT('Ce ticket est clôturé. Si besoin, ouvre une nouvelle plainte.', 'This ticket is closed. If needed, open a new complaint.')}</div>`}</div>`;
        body.appendChild(d);
        /* 11/11/2026 : la carte s'ouvre en UNE seule fois — on charge d'abord les messages
           (carte encore fermée), puis on l'ouvre déjà complète. */
        const sum = d.querySelector('summary');
        sum.addEventListener('click', (e) => {
          if(d.open) return; // fermeture : comportement normal
          e.preventDefault();
          if(d._hmLoading) return;
          d._hmLoading = true;
          let opened = false;
          const openNow = () => { if(opened) return; opened = true; d._hmLoading = false; d.open = true; const th = d.querySelector('.tk-thread'); if(th) th.scrollTop = th.scrollHeight; };
          hmTkUserOpenThread(d, x, who, openNow);
          setTimeout(openNow, 2500); // filet : jamais bloquée
        });
        d.addEventListener('toggle', () => {
          if(d.open){ openItems.add(x.id); if(!hmTkUserThreadUnsubs[x.id]) hmTkUserOpenThread(d, x, who); }
          else { openItems.delete(x.id); if(hmTkUserThreadUnsubs[x.id]){ hmTkUserThreadUnsubs[x.id](); delete hmTkUserThreadUnsubs[x.id]; } }
        });
        // Liste redessinée (ex. plainte marquée comme lue) : une carte ouverte garde son contenu affiché
        if(openItems.has(x.id)){
          const th = d.querySelector('.tk-thread');
          if(th && hmTkThreadCache[x.id]) th.innerHTML = hmTkThreadCache[x.id];
          d.open = true;
          if(th) th.scrollTop = th.scrollHeight;
        }
      });
    });
  };
  if(hmTkUserUnsub) hmTkUserUnsub();
  Object.values(hmTkUserThreadUnsubs).forEach(u => u()); hmTkUserThreadUnsubs = {};
  hmTkUserUnsub = who.dbInst.collection('tickets').where('fromUid', '==', who.uid).onSnapshot(snap => {
    tickets = snap.docs.map(d => ({ id: d.id, data: d.data() }));
    const ts = t => (t.lastMessageAt && t.lastMessageAt.toMillis) ? t.lastMessageAt.toMillis() : Date.now();
    tickets.sort((a, b) => ts(b.data) - ts(a.data));
    Object.values(hmTkUserThreadUnsubs).forEach(u => u()); hmTkUserThreadUnsubs = {};
    paint();
  }, e => {
    console.error('my tickets error', e);
    root.querySelector('[data-drawer="open"] .tk-drawer-body').innerHTML = `<div class="tk-empty">${hmTkT('Impossible de charger tes plaintes pour le moment.', 'Could not load your complaints right now.')}</div>`;
  });
}
const hmTkThreadCache = {};
function hmTkUserOpenThread(d, x, who, onFirst){
  const ref = who.dbInst.collection('tickets').doc(x.id);
  const thread = d.querySelector('.tk-thread');
  if(hmTkUserThreadUnsubs[x.id]) hmTkUserThreadUnsubs[x.id]();
  let first = true;
  hmTkUserThreadUnsubs[x.id] = ref.collection('messages').orderBy('createdAt', 'asc').onSnapshot(s => {
    const html = hmTkThreadHtml(s.docs.map(m => m.data()), 'user');
    hmTkThreadCache[x.id] = html;
    if(thread.innerHTML !== html) thread.innerHTML = html;
    thread.scrollTop = thread.scrollHeight;
    if(first){
      first = false;
      if(typeof onFirst === 'function') onFirst();
      // marquée comme lue seulement une fois la carte ouverte et remplie
      if(x.data.userUnread > 0) setTimeout(() => ref.update({ userUnread: 0 }).catch(() => {}), 400);
    }
  }, e => { console.error('ticket thread error', e); if(typeof onFirst === 'function') onFirst(); });
  const ta = d.querySelector('.tk-reply textarea');
  const btn = d.querySelector('.tk-send');
  if(!ta || !btn) return;
  btn.onclick = async () => {
    const text = ta.value.trim();
    if(!text) return;
    btn.disabled = true;
    try{
      const FV = firebase.firestore.FieldValue;
      await hmTkFreshToken(who.authInst);
      await ref.collection('messages').add({ sender: 'user', kind: 'message', text: text.slice(0, 2000), createdAt: FV.serverTimestamp() });
      await ref.update({ lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastSender: 'user', adminUnread: FV.increment(1) });
      ta.value = '';
    }catch(e){ console.error('ticket reply error', e); hmTkToast(hmTkT('Message non envoyé. Réessaie.', 'Message not sent. Try again.')); }
    btn.disabled = false;
  };
}
function hmTkOpenUserForm(root, who, type, opts){
  const slot = root.querySelector('.tk-form-slot');
  const cats = Object.keys(HM_TK_CATS).filter(k => HM_TK_CATS[k].type === type);
  const isTech = type === 'technical';
  slot.innerHTML = `
    <div class="tk-form">
      <div style="display:flex;align-items:center;gap:8px;font-weight:800;">${hmTkIco(isTech ? 'wrench' : 'plus', 16, '#d9b765')} ${isTech ? hmTkT('Signaler un problème technique', 'Report a technical issue') : hmTkT('Nouvelle plainte', 'New complaint')}</div>
      <label>${hmTkT('Motif', 'Reason')}</label>
      <select class="tk-f-cat">${cats.map(k => `<option value="${k}">${hmTkEsc(hmTkT(HM_TK_CATS[k].fr, HM_TK_CATS[k].en))}</option>`).join('')}</select>
      ${isTech ? '' : `<label>${hmTkT('Compte concerné (facultatif)', 'Account concerned (optional)')}</label><input type="text" class="tk-f-target" maxlength="80" placeholder="${hmTkT('Nom de la créatrice ou du membre', 'Creator or member name')}">`}
      <label>${hmTkT('Explique ce qui s’est passé', 'Explain what happened')}</label>
      <textarea class="tk-f-text" maxlength="2000" placeholder="${isTech ? hmTkT('Où, quand, ce que tu as fait, ce qui s’affiche…', 'Where, when, what you did, what is displayed…') : hmTkT('Date, heure, ce qui s’est passé…', 'Date, time, what happened…')}"></textarea>
      ${isTech ? `<p class="tk-sub" style="margin:8px 0 0;">${hmTkT('Ton appareil et ton navigateur sont joints automatiquement pour aider la maintenance.', 'Your device and browser are attached automatically to help maintenance.')}</p>` : ''}
      <div class="tk-actions" style="margin:12px 0 0;">
        <button type="button" class="tk-btn primary tk-f-send">${hmTkIco('send', 14)} ${hmTkT('Envoyer', 'Send')}</button>
        <button type="button" class="tk-btn tk-f-cancel">${hmTkT('Annuler', 'Cancel')}</button>
      </div>
    </div>`;
  slot.querySelector('.tk-f-cancel').onclick = () => { slot.innerHTML = ''; };
  slot.querySelector('.tk-f-send').onclick = async () => {
    const text = slot.querySelector('.tk-f-text').value.trim();
    if(text.length < 5){ hmTkToast(hmTkT('Explique un peu plus ce qui s’est passé.', 'Please explain a bit more.')); return; }
    const btn = slot.querySelector('.tk-f-send');
    btn.disabled = true;
    const cat = slot.querySelector('.tk-f-cat').value;
    const targetEl = slot.querySelector('.tk-f-target');
    try{
      const fromName = (opts && opts.name) || await hmTkMyName(who);
      const id = await hmTicketCreate({ who, fromName, cat, subject: '', text, target: targetEl && targetEl.value.trim() ? { name: targetEl.value.trim() } : null });
      slot.innerHTML = '';
      hmTkToast(hmTkT(`Plainte ${hmTkId(id)} envoyée. Tu recevras la réponse ici.`, `Complaint ${hmTkId(id)} sent. You'll get the reply here.`));
    }catch(e){
      console.error('ticket create error', e);
      btn.disabled = false;
      hmTkToast(hmTkT('Envoi impossible. Réessaie.', 'Could not send. Try again.'));
    }
  };
}

/* ---- Côté administrateur : voir director.js (Tableau de bord directeur) ---- */
function hmTkContextHtml(t){
  const c = t.context || {};
  const rows = [];
  const add = (k, v) => { if(v !== undefined && v !== null && v !== '') rows.push(`<span>${hmTkEsc(k)}</span><span>${hmTkEsc(v)}</span>`); };
  add(hmTkT('Envoyé par', 'Sent by'), `${t.fromName || '—'} (${t.fromRole === 'creator' ? hmTkT('créatrice', 'creator') : hmTkT('membre', 'member')})`);
  add('UID', t.fromUid);
  if(t.target) add(hmTkT('Compte visé', 'Reported account'), `${t.target.name || '—'}${t.target.role ? ' (' + t.target.role + ')' : ''}${t.target.id ? ' · ' + t.target.id : ''}`);
  add(hmTkT('Motif', 'Reason'), hmTkT(hmTkCat(t.cat).fr, hmTkCat(t.cat).en));
  add(hmTkT('Créé le', 'Created'), hmTkDate(t.createdAt));
  add(hmTkT('Origine', 'Origin'), t.source === 'report' ? hmTkT('Bouton Signaler', 'Report button') : t.source === 'amicable' ? hmTkT('Chat à l’amiable contesté', 'Disputed amicable chat') : hmTkT('Formulaire', 'Form'));
  if(c.price) add(hmTkT('Prix payé', 'Price paid'), c.price + ' €');
  if(c.orderId) add(hmTkT('Commande', 'Order'), c.orderId);
  if(c.type) add(hmTkT('Type', 'Type'), c.type);
  if(c.creatorId) add(hmTkT('Créatrice (id)', 'Creator (id)'), c.creatorId);
  if(c.memberUid) add(hmTkT('Membre (uid)', 'Member (uid)'), c.memberUid);
  if(c.showInfo){
    add(hmTkT('Tokens payés', 'Tokens paid'), c.showInfo.tokensPaid);
    add(hmTkT('Prix / min', 'Price / min'), c.showInfo.pricePerMinute);
    if(typeof c.showInfo.remainingSeconds === 'number') add(hmTkT('Temps restant', 'Time left'), Math.round(c.showInfo.remainingSeconds / 60) + ' min');
    if(c.showInfo.testMode) add(hmTkT('Mode test', 'Test mode'), hmTkT('oui', 'yes'));
  }
  if(c.attachmentUrl) add(hmTkT('Pièce jointe', 'Attachment'), c.attachmentUrl);
  if(c.messageText) add(hmTkT('Message signalé', 'Reported message'), c.messageText);
  if(t.device) add(hmTkT('Appareil', 'Device'), t.device);
  if(t.decision) add(hmTkT('Décision', 'Decision'), t.decision);
  const amBtn = (c.type === 'amicable' && c.amicableId && typeof hmAmOpen === 'function')
    ? `<button type="button" class="hd-btn gold" style="margin-top:10px;width:100%;" onclick="hmAmOpen('${hmTkEsc(c.amicableId)}','admin')">${hmTkT('Voir le chat à l’amiable', 'View amicable chat')}</button>` : '';
  return `<div class="tk-kv">${rows.join('')}</div>${amBtn}`;
}
/* Nombre de tickets à traiter (pour le badge du bouton admin) */
async function hmTkAdminCount(){
  try{
    const s = await db.collection('tickets').where('adminUnread', '>', 0).limit(99).get();
    return s.size;
  }catch(e){ return 0; }
}
