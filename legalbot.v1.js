/* =====================================================================
   ASSISTANT JURIDIQUE DU DIRECTEUR (sans IA payante)
   Pour chaque signalement chat et chaque plainte :
     ⚖️ Loi            — règle du site + texte de loi (avec lien Légifrance)
     ✅ Meilleure action — sanction proposée selon le motif ET le passé de la
                          personne (échelle progressive), boutons d'action,
                          message de décision prêt à envoyer
     📚 Jurisprudence   — cas déjà tranchés qui ressemblent (le système apprend)
     🆕 Cas nouveau     — question anonyme prête à coller dans ChatGPT / Claude,
                          puis formulaire pour enregistrer la réponse
   Chaque texte a son bouton « Copier ».
   Collection Firestore : jurisprudence (admin uniquement).
   IMPORTANT : les textes de loi sont des repères ; vérifier sur Légifrance
   avant toute décision grave.
   ===================================================================== */

// ---------- Base : règles du site + lois + échelle de sanctions ----------
// Sanctions possibles : warn, suspend1, suspend7, suspend30, ban, none
const HM_LEGAL_KB = {
  insult: {
    label: ['Insulte', 'Insult'],
    rule: ['Règles du site — Respect : les insultes, injures et propos dégradants sont interdits dans tous les chats (live, DM, messagerie, commentaires).', 'Site rules — Respect: insults and degrading remarks are not allowed in any chat (live, DM, messages, comments).'],
    law: ['Injure non publique (message privé) : contravention, art. R621-2 du Code pénal. Injure publique (chat du live visible par tous) : art. 29 et 33 de la loi du 29 juillet 1881 sur la liberté de la presse.', 'Private insult (private message): petty offence, art. R621-2 French Criminal Code. Public insult (live chat visible to all): art. 29 and 33 of the French Press Law of 29 July 1881.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419467', 'https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070722'],
    ladder: ['warn', 'suspend1', 'suspend7', 'ban']
  },
  harassment: {
    label: ['Harcèlement', 'Harassment'],
    rule: ['Règles du site — Harcèlement : messages répétés non désirés, pressions, chantage ou acharnement envers un membre ou une créatrice sont interdits et entraînent la suspension du compte.', 'Site rules — Harassment: repeated unwanted messages, pressure, blackmail or targeting a member or creator are forbidden and lead to suspension.'],
    law: ['Harcèlement moral, y compris en ligne : art. 222-33-2-2 du Code pénal (jusqu’à 2 ans d’emprisonnement, aggravé en ligne). Chantage : art. 312-10 du Code pénal.', 'Harassment, including online: art. 222-33-2-2 French Criminal Code (up to 2 years, aggravated online). Blackmail: art. 312-10 French Criminal Code.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037289658', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006418170'],
    ladder: ['suspend7', 'suspend30', 'ban']
  },
  threat: {
    label: ['Menace', 'Threat'],
    rule: ['Règles du site — Sécurité : toute menace (violence, mort, divulgation d’adresse, « je sais où tu habites ») entraîne une suspension immédiate, et le bannissement en cas de récidive.', 'Site rules — Safety: any threat (violence, death, revealing an address) leads to immediate suspension, and a ban if repeated.'],
    law: ['Menaces de crime ou délit : art. 222-17 du Code pénal ; menace de mort : jusqu’à 3 ans ; menaces avec ordre de remplir une condition : art. 222-18. Conseiller à la victime de porter plainte.', 'Threats of a crime or offence: art. 222-17 French Criminal Code; death threat: up to 3 years; threats with a condition: art. 222-18. Advise the victim to file a police complaint.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006417630'],
    ladder: ['suspend30', 'ban']
  },
  hate: {
    label: ['Haine / discrimination', 'Hate / discrimination'],
    rule: ['Règles du site — Tout le monde est bienvenu : les propos racistes, homophobes, sexistes ou discriminatoires sont interdits et entraînent une suspension lourde ou un bannissement.', 'Site rules — Everyone is welcome: racist, homophobic, sexist or discriminatory remarks lead to a long suspension or a ban.'],
    law: ['Injure à caractère raciste, homophobe, sexiste : art. 33 al. 3 et 4 de la loi du 29 juillet 1881 ; provocation à la haine : art. 24. Signalement possible sur PHAROS. Obligation de l’hébergeur de retirer promptement : LCEN art. 6.', 'Racist, homophobic or sexist insult: art. 33 para. 3–4 of the 1881 Press Law; incitement to hatred: art. 24. Can be reported on PHAROS. Host must remove promptly: LCEN art. 6.'],
    links: ['https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070722', 'https://www.internet-signalement.gouv.fr'],
    ladder: ['suspend30', 'ban']
  },
  contact: {
    label: ['Coordonnées / sortie du site', 'Contact details / off-site'],
    rule: ['Règles du site et CGU — Les échanges et paiements restent sur HoneymoonCherry : partager un numéro, un e-mail, un réseau social ou proposer un paiement en dehors du site est interdit (sécurité des créatrices et des membres).', 'Site rules and Terms — Conversations and payments stay on HoneymoonCherry: sharing a phone number, email, social account or offering off-site payment is forbidden (safety of creators and members).'],
    law: ['Pas d’infraction pénale en soi : c’est une règle contractuelle (CGU acceptées à l’inscription, art. 1103 du Code civil). Si ce sont les coordonnées d’une autre personne sans son accord : atteinte à la vie privée, art. 9 du Code civil et RGPD.', 'Not a criminal offence in itself: it is a contractual rule (Terms accepted at sign-up, art. 1103 French Civil Code). If it is another person’s details without consent: privacy breach, art. 9 Civil Code and GDPR.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032040794', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419288'],
    ladder: ['warn', 'suspend1', 'suspend7', 'suspend30']
  },
  spam: {
    label: ['Spam', 'Spam'],
    rule: ['Règles du site — Le spam (messages répétés, publicité, flood) gêne la communauté : avertissement, puis courte suspension en cas de récidive.', 'Site rules — Spam (repeated messages, ads, flooding) bothers the community: warning, then short suspension if repeated.'],
    law: ['Règle contractuelle (CGU). Publicité non sollicitée par message électronique : art. L34-5 du Code des postes et communications électroniques.', 'Contractual rule (Terms). Unsolicited electronic advertising: art. L34-5 French Postal and Electronic Communications Code.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032227314'],
    ladder: ['warn', 'suspend1', 'suspend7']
  },
  behavior: {
    label: ['Comportement inapproprié', 'Inappropriate behaviour'],
    rule: ['Règles du site — Bienveillance : chacun doit rester respectueux. Un comportement déplacé (insistance, propos dégradants, non-respect des limites d’une créatrice) est sanctionné de façon progressive.', 'Site rules — Kindness: everyone must stay respectful. Inappropriate behaviour (insistence, degrading remarks, ignoring a creator’s limits) is sanctioned progressively.'],
    law: ['Règle contractuelle (CGU, art. 1103 du Code civil). Si le comportement devient répété et pesant : voir harcèlement (art. 222-33-2-2 du Code pénal).', 'Contractual rule (Terms, art. 1103 Civil Code). If it becomes repeated and oppressive: see harassment (art. 222-33-2-2 Criminal Code).'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032040794'],
    ladder: ['warn', 'suspend7', 'suspend30', 'ban']
  },
  minor: {
    label: ['Mineur suspecté', 'Suspected minor'],
    rule: ['Règles du site — Tolérance zéro : aucun mineur sur HoneymoonCherry. Compte suspendu immédiatement, contenu retiré, preuves conservées.', 'Site rules — Zero tolerance: no minors on HoneymoonCherry. Account suspended immediately, content removed, evidence kept.'],
    law: ['Art. 227-23 et 227-24 du Code pénal (images de mineurs, messages exposant des mineurs). Signalement obligatoire : PHAROS (internet-signalement.gouv.fr) et pointdecontact.net. LCEN art. 6 : retrait immédiat.', 'Art. 227-23 and 227-24 French Criminal Code. Mandatory report: PHAROS (internet-signalement.gouv.fr) and pointdecontact.net. LCEN art. 6: immediate removal.'],
    links: ['https://www.internet-signalement.gouv.fr', 'https://www.pointdecontact.net'],
    ladder: ['ban']
  },
  nonconsent: {
    label: ['Contenu sans consentement / deepfake', 'Non-consensual content / deepfake'],
    rule: ['Règles du site — Tolérance zéro : aucun contenu publié sans le consentement de la personne filmée, aucun deepfake. Retrait immédiat et bannissement.', 'Site rules — Zero tolerance: no content without consent, no deepfakes. Immediate removal and ban.'],
    law: ['Diffusion d’images à caractère sexuel sans consentement : art. 226-2-1 du Code pénal. Montage / deepfake sans consentement : art. 226-8 et 226-8-1 du Code pénal.', 'Sharing sexual images without consent: art. 226-2-1 French Criminal Code. Deepfakes without consent: art. 226-8 and 226-8-1.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033207277'],
    ladder: ['ban']
  },
  illegal: {
    label: ['Contenu illégal', 'Illegal content'],
    rule: ['Règles du site — Tolérance zéro : aucun contenu illégal (violence, animal, drogue…). Retrait immédiat et bannissement.', 'Site rules — Zero tolerance: no illegal content. Immediate removal and ban.'],
    law: ['LCEN art. 6 : l’hébergeur doit retirer promptement tout contenu manifestement illicite dès qu’il en a connaissance. Signalement PHAROS si nécessaire.', 'LCEN art. 6: the host must promptly remove manifestly illegal content once aware of it. PHAROS report if needed.'],
    links: ['https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000801164', 'https://www.internet-signalement.gouv.fr'],
    ladder: ['ban']
  },
  scam: {
    label: ['Arnaque / paiement hors site', 'Scam / off-site payment'],
    rule: ['Règles du site et CGU — Tout paiement passe par HoneymoonCherry. Demander un paiement ailleurs ou tromper un membre entraîne une suspension, puis le bannissement.', 'Site rules and Terms — Every payment goes through HoneymoonCherry. Asking for off-site payment or deceiving a member leads to suspension, then a ban.'],
    law: ['Escroquerie : art. 313-1 du Code pénal (jusqu’à 5 ans). Conseiller à la victime de porter plainte et de prévenir sa banque.', 'Fraud: art. 313-1 French Criminal Code (up to 5 years). Advise the victim to file a complaint and contact their bank.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006418174'],
    ladder: ['suspend30', 'ban']
  },
  stolen: {
    label: ['Contenu volé / usurpation', 'Stolen content / impersonation'],
    rule: ['Règles du site — On ne publie que ses propres contenus. Contenu volé : retrait et avertissement ; usurpation d’identité : suspension, puis bannissement.', 'Site rules — Only publish your own content. Stolen content: removal and warning; impersonation: suspension, then ban.'],
    law: ['Contrefaçon (droit d’auteur) : art. L335-2 du Code de la propriété intellectuelle. Usurpation d’identité en ligne : art. 226-4-1 du Code pénal.', 'Copyright infringement: art. L335-2 French Intellectual Property Code. Online identity theft: art. 226-4-1 Criminal Code.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000028345201', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000023709201'],
    ladder: ['warn', 'suspend30', 'ban']
  },
  refund: {
    label: ['Remboursement show privé / tokens', 'Private show / tokens refund'],
    rule: ['Règles du site — Show privé : si le membre arrête, la créatrice est payée en entier (pas de remboursement) ; si la créatrice arrête ou se déconnecte, elle est payée pour le temps en ligne et les minutes restantes sont rendues au membre en tokens (automatique).', 'Site rules — Private show: if the member stops, the creator is paid in full (no refund); if the creator stops or disconnects, she is paid for the time online and remaining minutes go back to the member as tokens (automatic).'],
    law: ['Renonciation au droit de rétractation acceptée avant l’achat : art. L221-28 13° du Code de la consommation. Exception : problème technique grave → décision au cas par cas.', 'Waiver of withdrawal right accepted before purchase: art. L221-28 13° French Consumer Code. Exception: serious technical problem → case by case.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142519'],
    ladder: ['none']
  },
  content: {
    label: ['Contenu acheté non conforme', 'Purchased content not as described'],
    rule: ['Règles du site — Pas de remboursement après achat d’un contenu. La créatrice doit envoyer le bon contenu à l’amiable ; en cas de désaccord, l’administrateur tranche.', 'Site rules — No refund after buying content. The creator must send the right content amicably; if they disagree, the administrator decides.'],
    law: ['Contenu numérique fourni immédiatement avec renonciation à la rétractation : art. L221-28 13° du Code de la consommation. Obligation de conformité du contenu vendu : art. L224-25-12 et suivants du Code de la consommation.', 'Digital content supplied immediately with waiver: art. L221-28 13° Consumer Code. Conformity of digital content sold: art. L224-25-12 et seq. Consumer Code.'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142519'],
    ladder: ['none', 'warn']
  },
  payment: {
    label: ['Paiement / tokens', 'Payment / tokens'],
    rule: ['CGU — Les tokens ne sont ni remboursables ni échangeables contre de l’argent. Les paiements par carte sont traités par Segpay. Problème technique grave : décision au cas par cas.', 'Terms — Tokens are non-refundable and cannot be exchanged for money. Card payments are handled by Segpay. Serious technical issue: case by case.'],
    law: ['Art. L221-28 13° du Code de la consommation (renonciation acceptée). Contestation bancaire sans passer par « Mes plaintes » : possible suspension (CGU).', 'Art. L221-28 13° Consumer Code (waiver accepted). Bank dispute without going through “My complaints”: possible suspension (Terms).'],
    links: ['https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142519'],
    ladder: ['none']
  },
  other: {
    label: ['Autre', 'Other'],
    rule: ['Pas de règle précise du site pour ce cas : regarde la jurisprudence ou traite-le comme un cas nouveau.', 'No specific site rule for this case: check the case law or treat it as a new case.'],
    law: ['À rechercher (onglet « Cas nouveau »).', 'To research (“New case” tab).'],
    links: [],
    ladder: ['warn']
  }
};
// Motifs des tickets / signalements → fiche de la base
const HM_LEGAL_MAP = { harassment: 'harassment', behavior: 'behavior', minor: 'minor', nonconsent: 'nonconsent', illegal: 'illegal', stolen: 'stolen', scam: 'scam', refund: 'refund', payment: 'payment', content: 'content', other: 'other',
  insult: 'insult', threat: 'threat', hate: 'hate', contact: 'contact', spam: 'spam', violence: 'threat', impersonation: 'stolen' };

const HM_LEGAL_ACTS = {
  none: ['Aucune sanction (décision / explication)', 'No sanction (decision / explanation)'],
  warn: ['Avertissement', 'Warning'],
  suspend1: ['Suspension 24 h', '24 h suspension'],
  suspend7: ['Suspension 7 jours', '7-day suspension'],
  suspend30: ['Suspension 30 jours', '30-day suspension'],
  ban: ['Bannissement définitif', 'Permanent ban']
};
const lgT = (pair) => Array.isArray(pair) ? ((typeof LANG !== 'undefined' && LANG !== 'fr') ? pair[1] : pair[0]) : (pair || '');
function hmLbEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// Sanction proposée : échelle du motif + nombre de cas précédents contre la personne
function hmLegalSuggest(key, priorCount){
  const kb = HM_LEGAL_KB[key] || HM_LEGAL_KB.other;
  const i = Math.min(Math.max(0, priorCount || 0), kb.ladder.length - 1);
  return kb.ladder[i];
}
// Message de décision prêt à envoyer à la personne concernée
function hmLegalDecisionText(key, act){
  const kb = HM_LEGAL_KB[key] || HM_LEGAL_KB.other;
  const fr = (typeof LANG === 'undefined' || LANG === 'fr');
  const what = lgT(kb.label).toLowerCase();
  const sanction = lgT(HM_LEGAL_ACTS[act] || HM_LEGAL_ACTS.none).toLowerCase();
  if(act === 'none') return fr
    ? `Bonjour, après examen de votre demande (${what}), voici notre décision conformément aux règles de HoneymoonCherry : ${lgT(kb.rule).replace(/^[^:]+:\s*/, '')} Merci de votre compréhension. L’équipe HoneymoonCherry.`
    : `Hello, after reviewing your request (${what}), here is our decision under HoneymoonCherry’s rules: ${lgT(kb.rule).replace(/^[^:]+:\s*/, '')} Thank you for your understanding. The HoneymoonCherry team.`;
  return fr
    ? `Bonjour, suite à un signalement (${what}) vérifié par notre équipe, votre compte fait l’objet d’une mesure : ${sanction}. Règle concernée : ${lgT(kb.rule).replace(/^[^:]+:\s*/, '')} Vous pouvez contester cette décision en répondant à ce message. L’équipe HoneymoonCherry.`
    : `Hello, following a report (${what}) checked by our team, your account is subject to the following measure: ${sanction}. Rule concerned: ${lgT(kb.rule).replace(/^[^:]+:\s*/, '')} You may dispute this decision by replying to this message. The HoneymoonCherry team.`;
}

// ---------- Jurisprudence (Firestore, admin uniquement) ----------
let hmJuris = { list: [], loaded: false, unsub: null };
function hmJurisWatch(){
  if(hmJuris.unsub || typeof db === 'undefined') return;
  hmJuris.unsub = db.collection('jurisprudence').orderBy('updatedAt', 'desc').limit(500).onSnapshot(s => {
    hmJuris.list = s.docs.map(d => ({ id: d.id, ref: d.ref, data: d.data() || {} }));
    hmJuris.loaded = true;
    document.dispatchEvent(new CustomEvent('hm-juris-updated'));
  }, e => { console.error('jurisprudence load error', e); hmJuris.error = e.code || e.message; hmJuris.loaded = true; document.dispatchEvent(new CustomEvent('hm-juris-updated')); });
}
function hmJurisStop(){ if(hmJuris.unsub){ hmJuris.unsub(); hmJuris.unsub = null; } }
function hmJurisWords(text){
  const norm = (window.hmGuardNorm && hmGuardNorm.wordNorm && hmGuardNorm.baseNorm) ? hmGuardNorm.wordNorm(hmGuardNorm.baseNorm(text || '')) : ' ' + String(text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z\s]/g, ' ') + ' ';
  const STOP = new Set(['le','la','les','un','une','des','de','du','et','ou','a','au','aux','en','dans','sur','pour','par','avec','que','qui','ne','pas','je','tu','il','elle','on','nous','vous','ils','me','te','se','mon','ton','son','ma','ta','sa','mes','tes','ses','est','sont','the','and','to','of','in','is','it','you','for','on','my','your','this','that','with','be','are','was']);
  return Array.from(new Set(norm.trim().split(/\s+/).filter(w => w.length > 2 && !STOP.has(w))));
}
function hmJurisSimilar(key, text){
  const words = new Set(hmJurisWords(text));
  return hmJuris.list.filter(x => !x.data.archived).map(x => {
    let score = 0;
    if(x.data.reason === key) score += 3;
    (x.data.keywords || []).forEach(k => { if(words.has(k)) score += 1; });
    if(x.data.official) score += 1;
    return { x, score };
  }).filter(o => o.score >= 3).sort((a, b) => b.score - a.score).slice(0, 4).map(o => o.x);
}

// ---------- Interface : panneau à onglets ----------
function hmLbEnsureStyle(){
  if(document.getElementById('hm-legal-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-legal-style';
  st.textContent = `
    .lg-wrap{border:1px solid rgba(217,183,101,.35);border-radius:16px;overflow:hidden;margin-top:10px;background:rgba(255,255,255,.02);}
    .lg-tabs{display:flex;overflow-x:auto;border-bottom:1px solid rgba(217,183,101,.25);}
    .lg-tab{flex:1 0 auto;background:none;border:none;color:var(--text-muted,#aaa);padding:10px 12px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;border-bottom:2px solid transparent;}
    .lg-tab.on{color:var(--honey,#d9b765);border-bottom-color:var(--honey,#d9b765);}
    .lg-body{padding:12px;display:flex;flex-direction:column;gap:10px;}
    .lg-block{background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px 12px;}
    .lg-block h5{margin:0 0 6px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--honey,#d9b765);display:flex;align-items:center;gap:8px;}
    .lg-block p{margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap;}
    .lg-copy{margin-left:auto;background:rgba(217,183,101,.12);border:1px solid rgba(217,183,101,.4);color:var(--honey,#d9b765);border-radius:999px;padding:3px 10px;font-size:10.5px;font-weight:800;cursor:pointer;text-transform:none;letter-spacing:0;}
    .lg-links a{color:#9fc7ff;font-size:11.5px;margin-right:10px;word-break:break-all;}
    .lg-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
    .lg-act{border:1px solid rgba(217,183,101,.3);background:none;color:var(--text,#eee);border-radius:999px;padding:8px 10px;font-size:11.5px;font-weight:700;cursor:pointer;}
    .lg-act.best{background:var(--honey,#d9b765);color:#1a1206;border-color:transparent;}
    .lg-act.red{border-color:rgba(224,86,107,.6);color:#ff9fae;}
    .lg-in{width:100%;box-sizing:border-box;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:10px;padding:8px 10px;font-family:inherit;font-size:12.5px;margin:4px 0 8px;}
    .lg-pill{display:inline-block;border-radius:999px;padding:2px 8px;font-size:10.5px;font-weight:800;}
    /* 12/11/2026 : plus de place, lecture rapide, style Apple */
    .lg-wrap{border:1px solid rgba(255,255,255,.09);border-radius:14px;background:rgba(255,255,255,.025);}
    .lg-glance{margin:14px 14px 4px;padding:16px 18px;border-radius:14px;background:linear-gradient(180deg,rgba(214,169,78,.12),rgba(214,169,78,.04));border:1px solid rgba(214,169,78,.3);display:flex;flex-direction:column;gap:8px;}
    .lg-glance-h{font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--honey,#d9b765);}
    .lg-glance-row{display:flex;flex-direction:column;align-items:flex-start;gap:1px;}
    .lg-glance-row span{color:var(--text-muted,#aaa);font-size:12px;}
    .lg-glance-row b{font-weight:700;font-size:15px;line-height:1.3;}
    .lg-gold{color:var(--honey,#d9b765);} .lg-red{color:#ff8f9a;}
    .lg-apply{margin-top:6px;min-height:46px;border:none;border-radius:12px;font-family:inherit;font-weight:700;font-size:14px;cursor:pointer;color:#1a1206;
      background:linear-gradient(180deg,#e7c27a,#d6a94e);box-shadow:0 1px 0 rgba(255,255,255,.35) inset, 0 6px 16px rgba(214,169,78,.25);}
    .lg-apply:active{transform:scale(.98);}
    .lg-tabs-wrap{position:relative;display:flex;align-items:center;gap:6px;padding:10px 12px 0;}
    .lg-tabs{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;border-bottom:none;scrollbar-width:none;scroll-behavior:smooth;padding:4px;border-radius:14px;background:rgba(255,255,255,.04);}
    .lg-tabs::-webkit-scrollbar{display:none;}
    .lg-tab{flex:0 0 auto;border:none;border-radius:10px;padding:10px 14px;font-size:13.5px;font-weight:600;color:var(--text-muted,#aaa);border-bottom:none !important;}
    .lg-tab.on{background:linear-gradient(90deg,#655a9c 0%,#8a5d92 50%,#b25e7d 100%);color:#fff;}
    .lg-arrow{display:none;flex-shrink:0;width:34px;height:34px;border-radius:10px;border:1px solid rgba(217,183,101,.3);background:rgba(255,255,255,.04);color:var(--honey,#d9b765);font-size:20px;line-height:1;cursor:pointer;align-items:center;justify-content:center;}
    .lg-arrow:disabled{opacity:.3;cursor:default;}
    @media (min-width:861px){ .lg-tabs-wrap.has-over .lg-arrow{display:flex;} }
    .lg-body{padding:14px;gap:12px;}
    .lg-block{border-radius:14px;padding:14px 16px;}
    .lg-block h5{font-size:11.5px;margin-bottom:8px;}
    .lg-block p{font-size:14px;line-height:1.6;}
    .lg-copy{padding:5px 12px;font-size:12px;background:transparent;border-color:rgba(217,183,101,.3);border-radius:8px;}
    .lg-acts{gap:8px;}
    .lg-act{min-height:44px;padding:10px 12px;font-size:14px;border-radius:12px;}
    .lg-act.best{background:linear-gradient(90deg,#655a9c 0%,#8a5d92 50%,#b25e7d 100%);color:#fff;box-shadow:0 0 0 2px #141017, 0 0 0 3.5px #d6a94e;}
    .lg-in{font-size:14px;padding:12px 14px;border-radius:12px;}
    textarea.lg-in{min-height:80px;line-height:1.5;}
  `;
  document.head.appendChild(st);
}
function hmLegalCopy(text){
  const done = () => { if(typeof toast === 'function') toast((typeof LANG === 'undefined' || LANG === 'fr') ? 'Copié ✓' : 'Copied ✓'); };
  try{ navigator.clipboard.writeText(text).then(done, () => { fallback(); }); }catch(e){ fallback(); }
  function fallback(){ const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); done(); }catch(_){} ta.remove(); }
}
function lgBlock(title, text, extra){
  return `<div class="lg-block"><h5>${hmLbEsc(title)}<button type="button" class="lg-copy" data-copy="${hmLbEsc(text)}">📋 ${lgT(['Copier', 'Copy'])}</button></h5><p>${hmLbEsc(text)}</p>${extra || ''}</div>`;
}

/* ctx = {
     key        : motif (clé HM_LEGAL_KB ou motif brut),
     text       : message / description du cas (pour la jurisprudence),
     prior      : nombre de cas précédents contre la personne,
     who        : nom de la personne visée (jamais copié dans la question IA),
     onAction   : function(actKey, decisionText) — applique la sanction,
     onDecision : function(text) — (facultatif) met le texte dans le champ décision
   } */
function hmLegalPanel(container, ctx){
  hmLbEnsureStyle();
  hmJurisWatch();
  const key = HM_LEGAL_MAP[ctx.key] || (HM_LEGAL_KB[ctx.key] ? ctx.key : 'other');
  const kb = HM_LEGAL_KB[key];
  let tab = ctx.tab || 'law';
  const wrap = document.createElement('div');
  wrap.className = 'lg-wrap';
  container.appendChild(wrap);

  const render = () => {
    const best = hmLegalSuggest(key, ctx.prior || 0);
    const similar = hmJurisSimilar(key, ctx.text || '');
    const tabs = [['law', '⚖️ ' + lgT(['Loi', 'Law'])], ['action', '✅ ' + lgT(['Meilleure action', 'Best action'])], ['juris', '📚 ' + lgT(['Jurisprudence', 'Case law']) + (similar.length ? ` (${similar.length})` : '')], ['new', '🆕 ' + lgT(['Cas nouveau', 'New case'])]];
    let body = '';
    if(tab === 'law'){
      body = lgBlock(lgT(['Règle du site', 'Site rule']), lgT(kb.rule))
        + lgBlock(lgT(['Loi', 'Law']), lgT(kb.law), kb.links && kb.links.length ? `<div class="lg-links" style="margin-top:6px;">${kb.links.map(u => `<a href="${hmLbEsc(u)}" target="_blank" rel="noopener">${hmLbEsc(u.replace(/^https?:\/\//, ''))}</a>`).join('')}</div>` : '')
        + `<p class="hd-muted" style="margin:0;font-size:11px;">${lgT(['Repère juridique : vérifie le texte sur Légifrance avant une décision grave.', 'Legal pointer: check the text on Légifrance before a serious decision.'])}</p>`;
      if(similar[0]) body += lgBlock(lgT(['Règle issue de la jurisprudence', 'Rule from case law']), (similar[0].data.siteRule || '') + (similar[0].data.law ? '\n' + similar[0].data.law : ''));
    } else if(tab === 'action'){
      const juris = similar[0];
      const bestAct = juris && juris.data.sanction && HM_LEGAL_ACTS[juris.data.sanction] ? juris.data.sanction : best;
      const decision = (juris && juris.data.decisionText) ? juris.data.decisionText : hmLegalDecisionText(key, bestAct);
      body = `<div class="lg-block"><h5>${lgT(['Sanction proposée', 'Suggested sanction'])}</h5>
          <p><b>${hmLbEsc(lgT(HM_LEGAL_ACTS[bestAct]))}</b> — ${hmLbEsc(lgT(kb.label))} · ${(ctx.prior || 0) ? lgT([`${ctx.prior} cas précédent(s) contre cette personne`, `${ctx.prior} earlier case(s) against this person`]) : lgT(['premier cas pour cette personne', 'first case for this person'])}${juris ? ' · ' + lgT(['selon la jurisprudence', 'based on case law']) : ''}</p>
          <p class="hd-muted" style="margin-top:6px;font-size:11px;">${lgT(['Échelle', 'Ladder'])} : ${kb.ladder.map(a => hmLbEsc(lgT(HM_LEGAL_ACTS[a]))).join(' → ')}</p>
        </div>
        ${ctx.onAction ? `<div class="lg-acts">${['warn', 'suspend1', 'suspend7', 'suspend30', 'ban', 'none'].map(a => `<button type="button" class="lg-act ${a === bestAct ? 'best' : ''} ${a === 'ban' ? 'red' : ''}" data-act="${a}">${a === bestAct ? '★ ' : ''}${hmLbEsc(lgT(HM_LEGAL_ACTS[a]))}</button>`).join('')}</div>` : ''}
        ${lgBlock(lgT(['Message de décision (à envoyer)', 'Decision message (to send)']), decision, ctx.onDecision ? `<button type="button" class="lg-act" data-use-decision="1" style="margin-top:8px;width:100%;">↳ ${lgT(['Mettre dans le champ « Décision »', 'Put into the “Decision” field'])}</button>` : '')}`;
    } else if(tab === 'juris'){
      if(hmJuris.error) body = `<p class="hd-muted" style="margin:0;">${lgT(['Jurisprudence illisible : publie les règles Firebase v6.', 'Case law unreadable: publish Firebase rules v6.'])}</p>`;
      else if(!similar.length) body = `<p class="hd-muted" style="margin:0;">${lgT(['Aucun cas semblable enregistré pour le moment. Si c’est inédit, passe par « Cas nouveau ».', 'No similar case saved yet. If it is new, use “New case”.'])}</p>`;
      else body = similar.map(x => {
        const d = x.data;
        return `<div class="lg-block"><h5>${d.official ? '<span class="lg-pill" style="background:#3fbf7f;color:#08130c;">' + lgT(['Règle officielle', 'Official rule']) + '</span>' : ''}${hmLbEsc(d.title || '')}</h5>
          <p>${hmLbEsc(d.summary || '')}</p>
          ${d.siteRule ? `<p style="margin-top:6px;"><b>${lgT(['Règle', 'Rule'])} :</b> ${hmLbEsc(d.siteRule)}</p>` : ''}
          ${d.law ? `<p style="margin-top:4px;"><b>${lgT(['Loi', 'Law'])} :</b> ${hmLbEsc(d.law)}${d.verified ? ' ✅' : ' <span class="hd-muted">(' + lgT(['non vérifiée', 'unverified']) + ')</span>'}</p>` : ''}
          <p style="margin-top:4px;"><b>${lgT(['Sanction', 'Sanction'])} :</b> ${hmLbEsc(lgT(HM_LEGAL_ACTS[d.sanction] || HM_LEGAL_ACTS.none))} · ${lgT(['utilisé', 'used'])} ${d.uses || 0}×</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="lg-copy" data-copy="${hmLbEsc((d.siteRule || '') + '\n' + (d.law || '') + '\n' + (d.decisionText || ''))}">📋 ${lgT(['Copier', 'Copy'])}</button>
            ${ctx.onAction ? `<button type="button" class="lg-act best" data-apply-juris="${x.id}">${lgT(['Appliquer ce cas', 'Apply this case'])}</button>` : ''}
          </div></div>`;
      }).join('');
    } else {
      const q = hmLegalPrompt(key, ctx);
      body = lgBlock(lgT(['1. Question prête (anonyme) à coller dans ChatGPT ou Claude', '1. Ready-made question (anonymous) for ChatGPT or Claude']), q,
          `<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><a class="lg-act" style="text-decoration:none;text-align:center;" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT ↗</a><a class="lg-act" style="text-decoration:none;text-align:center;" href="https://claude.ai/new" target="_blank" rel="noopener">Claude ↗</a></div>`)
        + `<div class="lg-block"><h5>${lgT(['2. Enregistrer la réponse (jurisprudence)', '2. Save the answer (case law)'])}</h5>
            <input class="lg-in" id="lg-j-title" maxlength="80" placeholder="${lgT(['Titre court du cas type (ex. : insultes répétées en live)', 'Short title (e.g. repeated insults in live)'])}">
            <textarea class="lg-in" id="lg-j-summary" rows="2" maxlength="400" placeholder="${lgT(['Résumé du cas, SANS nom ni pseudo', 'Case summary, WITHOUT names'])}"></textarea>
            <textarea class="lg-in" id="lg-j-rule" rows="2" maxlength="600" placeholder="${lgT(['Règle retenue (texte à afficher)', 'Rule adopted'])}">${hmLbEsc(lgT(kb.rule))}</textarea>
            <textarea class="lg-in" id="lg-j-law" rows="2" maxlength="600" placeholder="${lgT(['Loi / article (copié de la réponse)', 'Law / article'])}"></textarea>
            <input class="lg-in" id="lg-j-src" maxlength="300" placeholder="${lgT(['Lien Légifrance (pour vérifier)', 'Légifrance link'])}">
            <label style="display:flex;gap:8px;align-items:center;font-size:12px;margin-bottom:8px;"><input type="checkbox" id="lg-j-ver"> ${lgT(['J’ai vérifié l’article sur Légifrance', 'I checked the article on Légifrance'])}</label>
            <select class="lg-in" id="lg-j-act">${Object.keys(HM_LEGAL_ACTS).map(a => `<option value="${a}" ${a === hmLegalSuggest(key, ctx.prior || 0) ? 'selected' : ''}>${hmLbEsc(lgT(HM_LEGAL_ACTS[a]))}</option>`).join('')}</select>
            <textarea class="lg-in" id="lg-j-dec" rows="3" maxlength="1200" placeholder="${lgT(['Message de décision type', 'Decision message template'])}"></textarea>
            <button type="button" class="lg-act best" id="lg-j-save" style="width:100%;">💾 ${lgT(['Enregistrer dans la jurisprudence', 'Save to case law'])}</button>
          </div>`;
    }
    /* 12/11/2026 : carte « En un coup d'œil » (comprendre tout de suite) + onglets avec flèches */
    const prevTabs = wrap.querySelector('.lg-tabs');
    const keepScroll = prevTabs ? prevTabs.scrollLeft : 0;
    const bestNow = (similar[0] && similar[0].data.sanction && HM_LEGAL_ACTS[similar[0].data.sanction]) ? similar[0].data.sanction : best;
    const glance = `<div class="lg-glance">
        <div class="lg-glance-h">${lgT(['En un coup d’œil', 'At a glance'])}</div>
        <div class="lg-glance-row"><span>${lgT(['Motif', 'Reason'])}</span><b>${hmLbEsc(lgT(kb.label))}</b></div>
        <div class="lg-glance-row"><span>${lgT(['Cas précédents', 'Earlier cases'])}</span><b>${(ctx.prior || 0) ? (ctx.prior + ' ' + lgT(['contre cette personne', 'against this person'])) : lgT(['premier cas', 'first case'])}</b></div>
        <div class="lg-glance-row"><span>${lgT(['Sanction proposée', 'Suggested sanction'])}</span><b class="${bestNow === 'ban' ? 'lg-red' : 'lg-gold'}">${hmLbEsc(lgT(HM_LEGAL_ACTS[bestNow]))}</b></div>
        ${ctx.onAction ? `<button type="button" class="lg-apply" data-apply-best="${bestNow}">${lgT(['Appliquer', 'Apply'])} · ${hmLbEsc(lgT(HM_LEGAL_ACTS[bestNow]))}</button>` : ''}
      </div>`;
    wrap.innerHTML = glance + `<div class="lg-tabs-wrap"><button type="button" class="lg-arrow prev" aria-label="‹">‹</button><div class="lg-tabs">${tabs.map(t => `<button type="button" class="lg-tab ${t[0] === tab ? 'on' : ''}" data-t="${t[0]}">${hmLbEsc(t[1])}</button>`).join('')}</div><button type="button" class="lg-arrow next" aria-label="›">›</button></div><div class="lg-body">${body}</div>`;
    const tabsEl = wrap.querySelector('.lg-tabs');
    tabsEl.scrollLeft = keepScroll;
    const updArrows = () => {
      const p = wrap.querySelector('.lg-arrow.prev'), n = wrap.querySelector('.lg-arrow.next');
      const over = tabsEl.scrollWidth > tabsEl.clientWidth + 2;
      wrap.querySelector('.lg-tabs-wrap').classList.toggle('has-over', over);
      if(p) p.disabled = tabsEl.scrollLeft <= 2;
      if(n) n.disabled = tabsEl.scrollLeft + tabsEl.clientWidth >= tabsEl.scrollWidth - 2;
    };
    wrap.querySelector('.lg-arrow.prev').onclick = () => tabsEl.scrollBy({ left: -Math.max(120, tabsEl.clientWidth * .7), behavior: 'smooth' });
    wrap.querySelector('.lg-arrow.next').onclick = () => tabsEl.scrollBy({ left: Math.max(120, tabsEl.clientWidth * .7), behavior: 'smooth' });
    tabsEl.addEventListener('scroll', updArrows, { passive: true });
    requestAnimationFrame(updArrows);
    const on = tabsEl.querySelector('.lg-tab.on');
    if(on && (on.offsetLeft < tabsEl.scrollLeft || on.offsetLeft + on.offsetWidth > tabsEl.scrollLeft + tabsEl.clientWidth)) tabsEl.scrollLeft = Math.max(0, on.offsetLeft - 20);
    const ap = wrap.querySelector('[data-apply-best]');
    if(ap) ap.onclick = () => ctx.onAction && ctx.onAction(ap.dataset.applyBest, hmLegalDecisionText(key, ap.dataset.applyBest));
    wrap.querySelectorAll('.lg-tab').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    wrap.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => hmLegalCopy(b.dataset.copy));
    wrap.querySelectorAll('[data-act]').forEach(b => b.onclick = () => ctx.onAction && ctx.onAction(b.dataset.act, hmLegalDecisionText(key, b.dataset.act)));
    const useDec = wrap.querySelector('[data-use-decision]');
    if(useDec) useDec.onclick = () => { const p = useDec.closest('.lg-block').querySelector('p'); ctx.onDecision(p ? p.textContent : ''); };
    wrap.querySelectorAll('[data-apply-juris]').forEach(b => b.onclick = async () => {
      const x = hmJuris.list.find(j => j.id === b.dataset.applyJuris); if(!x) return;
      try{ await x.ref.update({ uses: firebase.firestore.FieldValue.increment(1), updatedAt: firebase.firestore.FieldValue.serverTimestamp() }); }catch(e){}
      if(ctx.onDecision && x.data.decisionText) ctx.onDecision(x.data.decisionText);
      ctx.onAction && ctx.onAction(x.data.sanction || 'none', x.data.decisionText || hmLegalDecisionText(key, x.data.sanction || 'none'));
    });
    const save = wrap.querySelector('#lg-j-save');
    if(save) save.onclick = async () => {
      const v = (id) => (wrap.querySelector(id) || {}).value || '';
      const title = v('#lg-j-title').trim(), summary = v('#lg-j-summary').trim();
      if(title.length < 3 || summary.length < 5){ if(typeof toast === 'function') toast(lgT(['Ajoute au moins un titre et un résumé.', 'Add at least a title and a summary.'])); return; }
      save.disabled = true;
      try{
        await db.collection('jurisprudence').add({
          title: title.slice(0, 80), summary: summary.slice(0, 400), reason: key,
          keywords: hmJurisWords(title + ' ' + summary + ' ' + (ctx.text || '')).slice(0, 25),
          siteRule: v('#lg-j-rule').trim().slice(0, 600), law: v('#lg-j-law').trim().slice(0, 600), lawSource: v('#lg-j-src').trim().slice(0, 300),
          verified: !!(wrap.querySelector('#lg-j-ver') || {}).checked, sanction: v('#lg-j-act') || 'none', decisionText: v('#lg-j-dec').trim().slice(0, 1200),
          official: false, archived: false, uses: 0,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        if(typeof toast === 'function') toast(lgT(['Cas enregistré dans la jurisprudence ✓', 'Case saved to case law ✓']));
        tab = 'juris'; render();
      }catch(e){ console.error('jurisprudence save error', e); save.disabled = false; if(typeof toast === 'function') toast(lgT(['Enregistrement refusé : publie les règles Firebase v6.', 'Save refused: publish Firebase rules v6.'])); }
    };
  };
  render();
  const onUpd = () => { if(!document.body.contains(wrap)){ document.removeEventListener('hm-juris-updated', onUpd); return; } if(tab !== 'new') render(); };
  document.addEventListener('hm-juris-updated', onUpd);
  return wrap;
}

// Question anonyme pour ChatGPT / Claude
function hmLegalPrompt(key, ctx){
  const kb = HM_LEGAL_KB[key] || HM_LEGAL_KB.other;
  let msg = String(ctx.text || '').slice(0, 400);
  if(ctx.who) msg = msg.split(ctx.who).join('[personne]');
  msg = msg.replace(/@[\w.]+/g, '@[pseudo]').replace(/\b\d{6,}\b/g, '[numéro]');
  const fr = (typeof LANG === 'undefined' || LANG === 'fr');
  return fr
    ? `Je gère une plateforme française de créatrices de contenu pour adultes (majeurs vérifiés), avec lives, messagerie et contenus payants. Un utilisateur a été signalé.\nMotif : ${lgT(kb.label)}.\nMessage ou faits (anonymisés) : « ${msg} »\nNombre de cas précédents contre cette personne : ${ctx.prior || 0}.\n\nQuestions :\n1) Quelle loi française s’applique (articles précis, avec lien Légifrance) ?\n2) Quelle règle de plateforme claire et courte proposerais-tu pour ce cas ?\n3) Quelle sanction proportionnée (avertissement, suspension 24 h / 7 j / 30 j, bannissement) ?\n4) Un message de décision court, neutre et respectueux à envoyer à la personne.\nRéponds de façon concise.`
    : `I run a French platform for adult content creators (verified adults), with lives, messaging and paid content. A user was reported.\nReason: ${lgT(kb.label)}.\nMessage or facts (anonymised): "${msg}"\nEarlier cases against this person: ${ctx.prior || 0}.\n\nQuestions:\n1) Which French law applies (exact articles, Légifrance link)?\n2) What clear, short platform rule would you suggest?\n3) What proportionate sanction (warning, 24 h / 7 d / 30 d suspension, ban)?\n4) A short, neutral, respectful decision message to send to the person.\nAnswer concisely.`;
}
