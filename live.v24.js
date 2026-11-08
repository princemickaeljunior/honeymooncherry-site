/* =====================================================================
   live.js — TOUT le code du LIVE (streaming LiveKit) de HoneymoonCherry :
   viewer/streamer, chat du live, tips en tokens, King, classement,
   show privé, tip menu du live, bannières, objectif, avis show privé.

   RÈGLE : ce fichier ne concerne QUE le live. Le chat sans stream (DM),
   les abonnements, packs et cadeaux à paliers restent dans app.js.
   On ne modifie ce fichier que quand on travaille sur le live.

   Chargé AVANT app.js dans index.html. Il n'exécute rien au chargement
   qui dépende d'app.js : il ne fait que déclarer des fonctions/constantes,
   utilisées ensuite quand on clique sur "Regarder le live" / "Démarrer mon live".
   ===================================================================== */
/* ---------------- LIVE STREAMING (LiveKit) ----------------
   Backend Node.js dédié (VPS séparé) exposé en HTTPS derrière nginx.
   - /api/token/viewer  : jeton spectateur libre (aucune auth requise)
   - /api/token/streamer: jeton créatrice (Authorization: Bearer <idToken Firebase>),
     droit de publication (canPublish) si le compte correspond à un profil créatrice
   Chaque créatrice a sa propre "room" LiveKit, identifiée par son id de profil
   (m.id) — c'est ce même identifiant qui est envoyé par la spectatrice ET par la
   créatrice, pour qu'elles se retrouvent dans la même room.
   IMPORTANT : si le fetch échoue avec une erreur CORS dans la console navigateur,
   il faut autoriser le domaine du site (honeymooncherry.com) côté serveur Node
   (middleware cors()) — le backend n'a pour l'instant été testé qu'en curl. */
const LIVE_API_BASE = 'https://live.honeymooncherry.com';
const LIVEKIT_WS_URL = 'wss://live.honeymooncherry.com';
const LIVEKIT_SDK_URL = 'https://cdn.jsdelivr.net/npm/livekit-client@2/dist/livekit-client.umd.min.js';
let livekitSdkLoadPromise = null;
function loadLivekitSdk(){
  if(window.LivekitClient) return Promise.resolve();
  if(livekitSdkLoadPromise) return livekitSdkLoadPromise;
  livekitSdkLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = LIVEKIT_SDK_URL;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('livekit_sdk_load_failed'));
    document.head.appendChild(s);
  });
  return livekitSdkLoadPromise;
}
/* ----- Design "premium blanc cacao" : palette et icônes SVG partagées ----- */
const HM_LIVE_COLORS = {
  cream: '#FBF6EF', creamBorder: '#EAE0D2', white: '#FFFFFF',
  cocoa: '#4A2E22', cocoaSoft: '#7A5A45', cocoaDeep: '#3A2318', gold: 'var(--honey,#C9974B)'
};
/* Palette sombre partagée par toutes les fenêtres du live (Tip Menu, Bannière,
   Messages auto, Stats, achat de tokens) — même standing violet/noir premium
   que le menu et le bandeau du haut, pour que tout se marie visuellement. */
const HM_DARK = {
  bg: '#17171B', card: '#232329', border: '#33333B',
  text: '#F0EAF7', textMuted: '#9A8FA8', accent: 'linear-gradient(135deg, #7B3FF2, #E63FA8)'
};
/* Accents dédiés au chat live — doré-cacao neutre, cohérent avec le reste du
   site (blanc/crème/or) plutôt qu'une teinte à part. */
const HM_CHAT_WARM = {
  selfStart: '#E8C989', selfEnd: '#B9852E',
  glow: 'rgba(185,133,46,.2)'
};
const HM_ICON_CLOSE = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>`;
const HM_ICON_SPEAKER_ON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
const HM_ICON_SPEAKER_OFF = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
const HM_ICON_CHAT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
const HM_ICON_LOCK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
/* Icône "Show privé" premium (diamant facetté), utilisée sur la page
   profil publique — dégradé violet/rose cohérent avec le reste de l'identité live.
   Volontairement PAS un cadenas (déjà utilisé ailleurs pour le verrouillage de
   contenu payant classique) — ici on veut symboliser l'exclusivité. */
const HM_ICON_PVT_PREMIUM = `<svg width="17" height="17" viewBox="0 0 24 24" style="vertical-align:-3px;"><defs><linearGradient id="hmPvtGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6B8FF"/><stop offset="50%" stop-color="#B06CF0"/><stop offset="100%" stop-color="#E63FA8"/></linearGradient></defs><path d="M12 3.2L4.3 9.1 12 21.4l7.7-12.3z" fill="url(#hmPvtGrad)"/><path d="M4.3 9.1h15.4M12 3.2l-3.3 5.9M12 3.2l3.3 5.9M8.7 9.1L12 21.4M15.3 9.1L12 21.4" fill="none" stroke="#fff" stroke-width=".7" opacity=".5" stroke-linejoin="round"/></svg>`;
const HM_ICON_BOOKMARK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
const HM_ICON_SEND = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>`;
/* Décor "feuilles d'or" utilisé de part et d'autre du sceau H+cerise sur la
   couverture "Communauté" (page profil publique). C'est une FONCTION (pas une
   const évaluée au chargement) : elle ne fait qu'assembler du SVG statique,
   donc aucun risque de crash au chargement du script, mais on la garde en
   fonction par cohérence avec les autres helpers d'icônes dynamiques.
   side: 'l' ou 'r' (le côté droit est un simple miroir via CSS). */
function HM_COMMUNITY_PETAL_SVG(side){
  return `<svg viewBox="0 0 360 460" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hmPetal1${side}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E9C878" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#E9C878" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="hmPetal2${side}" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#D9B65C" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#D9B65C" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="hmPetal3${side}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#B8933F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#B8933F" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="M0,460 C40,380 10,300 70,250 C130,200 120,130 90,60 C75,25 70,5 90,-20
             L20,-20 C10,80 30,140 0,200 C-20,260 10,340 -30,460 Z" fill="url(#hmPetal1${side})"/>
    <path d="M40,460 C90,370 60,290 130,230 C200,170 190,90 150,10
             C220,60 230,150 190,220 C150,290 180,370 130,460 Z" fill="url(#hmPetal2${side})"/>
    <path d="M0,300 C50,260 40,190 90,150 C140,110 140,50 110,0
             C90,-10 60,-10 50,10 C30,60 40,120 0,160 Z" fill="url(#hmPetal3${side})"/>
    <g fill="none" stroke="#E9C878" stroke-width="1" opacity="0.55">
      <path d="M10,440 C55,360 25,290 85,235 C145,180 135,105 100,30"/>
      <path d="M55,455 C100,365 70,285 140,225 C210,165 205,85 165,5"/>
    </g>
  </svg>`;
}
const HM_ICON_COIN = `<svg width="14" height="14" viewBox="0 0 24 24"><defs><linearGradient id="hmCoinGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9B8"/><stop offset="100%" stop-color="#B9852E"/></linearGradient></defs><ellipse cx="12" cy="17" rx="8" ry="3" fill="url(#hmCoinGrad)" stroke="#fff" stroke-width="0.6" opacity="0.6"/><ellipse cx="12" cy="13" rx="8" ry="3" fill="url(#hmCoinGrad)" stroke="#fff" stroke-width="0.6" opacity="0.8"/><ellipse cx="12" cy="9" rx="8" ry="3" fill="url(#hmCoinGrad)" stroke="#fff" stroke-width="0.6"/></svg>`;
const HM_ICON_TIP = `<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="hmTipGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9B8"/><stop offset="100%" stop-color="#B9852E"/></linearGradient></defs><rect x="2" y="7" width="20" height="12" rx="2.5" fill="url(#hmTipGrad)"/><circle cx="12" cy="13" r="3" fill="#fff" opacity="0.9"/><circle cx="5.5" cy="10" r="1.1" fill="#fff" opacity="0.6"/><circle cx="18.5" cy="16" r="1.1" fill="#fff" opacity="0.6"/></svg>`;
const HM_ICON_GOAL = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>`;
/* Badge icône premium : petite pastille en dégradé derrière l'icône (façon
   icône d'appli moderne) au lieu d'une icône nue — utilisé pour tous les
   boutons du live (créatrice et visiteur) pour un rendu plus stylé/cohérent. */
const HM_ICON_ARROW_LEFT = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`;
function hmIconChip(svg, size){
  size = size || 26;
  return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:${Math.round(size*0.34)}px;background:linear-gradient(135deg, #FFE9B8, #C9974B);flex-shrink:0;color:#5C3E12;">${svg}</span>`;
}
/* Icônes fines (trait, pas de fond épais) pour la colonne de menu verticale du
   live — style Instagram/TikTok Live (cercle discret, icône minimale). */
const HM_ICON_TIP_THIN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="12" rx="2"/><circle cx="12" cy="13" r="2.2"/><line x1="6" y1="10" x2="6.01" y2="10"/><line x1="18" y1="16" x2="18.01" y2="16"/></svg>`;
const HM_ICON_HEART_THIN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.4C14.5 4.8 16.4 3.7 18.5 4 22 4.5 23.5 8 22 11.2 19.5 15.9 12 20.5 12 20.5z"/></svg>`;
const HM_ICON_HEART_FILLED = `<svg width="26" height="26" viewBox="0 0 24 24" fill="#E63FA8"><path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.4C14.5 4.8 16.4 3.7 18.5 4 22 4.5 23.5 8 22 11.2 19.5 15.9 12 20.5 12 20.5z"/></svg>`;
const HM_ICON_DIAMOND_THIN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 20,9 12,22 4,9"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="9" y1="2" x2="7" y2="9"/><line x1="15" y1="2" x2="17" y2="9"/></svg>`;
const HM_ICON_PALETTE_THIN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 0-4h-.5a1.5 1.5 0 0 1 0-3H14a3 3 0 0 0 3-3 8 8 0 0 0-5-8z"/><circle cx="7" cy="10" r="1"/><circle cx="10" cy="6.5" r="1"/><circle cx="15" cy="7" r="1"/></svg>`;
const HM_ICON_ROBOT_THIN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9V5"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="14.5" r="1"/><circle cx="15" cy="14.5" r="1"/></svg>`;
/* Bouton de la colonne de menu : icône fine sur cercle discret + petit
   libellé en dessous — un seul style pour tout le rail, cohérent. */
function hmRailBtn(id, svg, label, extraAttrs){
  return `<button type="button" id="${id}" title="${escAttr(label)}" ${extraAttrs || ''} style="display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;cursor:pointer;width:100%;padding:9px 2px;">
    <span class="hm-rail-icon" style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;color:#D48FE0;flex-shrink:0;">${svg}</span>
    <span class="hm-rail-label" style="font-size:9.5px;font-weight:600;color:#C7A9D6;line-height:1.1;text-align:center;">${escText(label)}</span>
  </button>`;
}
const HM_ICON_USERS = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
/* Icône dédiée aux followers (distincte du compteur de spectateurs ci-dessus,
   qui utilise HM_ICON_USERS) : silhouette + cœur, pour qu'on ne confonde
   jamais "qui regarde là, maintenant" et "qui la suit". */
const HM_ICON_FOLLOWERS = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="7" cy="7" r="4"/><path d="M19.5 20.5c-.9-.6-3-2.2-3-4.2 0-1.2 1-2.1 2-2.1.6 0 1.1.3 1.4.7.3-.4.8-.7 1.4-.7 1 0 2 .9 2 2.1 0 2-2.1 3.6-3 4.2-.2.1-.5.1-.8 0z" fill="currentColor" stroke="none"/></svg>`;
const HM_ICON_TARGET = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>`;
const HM_ICON_STAR = `<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="hmPrismGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF3D6"/><stop offset="55%" stop-color="#E8C989"/><stop offset="100%" stop-color="#B9852E"/></linearGradient></defs><polygon points="12,2 20,9 12,22 4,9" fill="url(#hmPrismGrad)"/><polygon points="12,2 16,9 8,9" fill="rgba(255,255,255,.6)"/><polygon points="8,9 16,9 12,22" fill="rgba(0,0,0,.08)"/></svg>`;
const HM_ICON_CROWN = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 8.5l4.2 3.3L12 4l5.3 7.8 4.2-3.3-1.6 10.5H4.1z"/></svg>`;
const HM_ICON_TROPHY = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4z"/><path d="M7 5H4a1 1 0 0 0-1 1c0 2.5 1.5 4.5 4 5"/><path d="M17 5h3a1 1 0 0 1 1 1c0 2.5-1.5 4.5-4 5"/></svg>`;
const HM_ICON_PALETTE = `<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="hmPaletteGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9B8"/><stop offset="100%" stop-color="#B9852E"/></linearGradient></defs><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 0-4h-.5a1.5 1.5 0 0 1 0-3H14a3 3 0 0 0 3-3 8 8 0 0 0-5-8z" fill="url(#hmPaletteGrad)"/><circle cx="7" cy="10" r="1.3" fill="#fff" opacity=".8"/><circle cx="10" cy="6.5" r="1.3" fill="#fff" opacity=".8"/><circle cx="15" cy="7" r="1.3" fill="#fff" opacity=".8"/></svg>`;
const HM_ICON_ROBOT = `<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="hmRobotGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE9B8"/><stop offset="100%" stop-color="#B9852E"/></linearGradient></defs><rect x="4" y="9" width="16" height="11" rx="3" fill="url(#hmRobotGrad)"/><path d="M12 9V5" stroke="#B9852E" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="3.5" r="1.4" fill="#B9852E"/><circle cx="9" cy="14.5" r="1.4" fill="#fff"/><circle cx="15" cy="14.5" r="1.4" fill="#fff"/><path d="M2 13v3M22 13v3" stroke="#B9852E" stroke-width="2" stroke-linecap="round"/></svg>`;
const HM_ICON_PENCIL = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>`;
const HM_ICON_MIC_ON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
const HM_ICON_MIC_OFF = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2"/><path d="M19 10v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
function ensureLiveModalDom(){
  if(document.getElementById('hm-live-backdrop')) return;
  hmLiveChatStyle();
  hmLiveLightStyle();
  const c = HM_LIVE_COLORS;
  const wrap = document.createElement('div');
  wrap.id = 'hm-live-backdrop';
  wrap.style.cssText = `display:none;position:fixed;inset:0;z-index:9999;background:${c.cream};flex-direction:column;`;
  wrap.innerHTML = `
    <div id="hm-live-box" style="width:100%;height:100%;display:flex;flex-direction:column;background:${c.cream};font-family:inherit;">
      <div id="hm-live-topbar" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#0F0F12;border-bottom:1px solid #232326;flex-shrink:0;gap:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span style="background:linear-gradient(135deg, #7B3FF2, #E63FA8);color:#fff;font-weight:800;font-size:11px;letter-spacing:.06em;padding:4px 10px;border-radius:8px;flex-shrink:0;">LIVE</span>
          <span id="hm-live-viewer-count" style="display:none;align-items:center;gap:3px;font-size:11px;font-weight:600;color:#A9A9B2;flex-shrink:0;">${HM_ICON_USERS}<span>0</span></span>
          <button type="button" id="hm-live-pvt-price-badge" title="${tr('Show privé', 'Private show')}" style="display:none;align-items:center;gap:5px;background:linear-gradient(135deg, #F0B94A, #E85A9B);border:none;border-radius:14px;padding:6px 10px;font-size:11px;font-weight:700;color:#fff;cursor:pointer;white-space:nowrap;flex-shrink:0;">${HM_ICON_LOCK}<span id="hm-live-pvt-price-badge-text"></span></button>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" id="hm-live-creator-tokens-badge" title="${tr('Tokens gagnés (en attente de règlement hebdomadaire)', 'Tokens earned (pending weekly payout)')}" style="display:none;align-items:center;gap:5px;background:linear-gradient(135deg, #F3D48A, #C9974B);border:none;border-radius:14px;padding:6px 10px;font-size:11px;font-weight:700;color:#3A2318;cursor:default;white-space:nowrap;">${HM_ICON_COIN}<span id="hm-live-creator-tokens-badge-text">0</span></button>
          <div id="hm-live-balance" style="display:none;align-items:center;gap:5px;background:linear-gradient(135deg, #7B3FF2, #E63FA8);border:none;border-radius:14px;padding:6px 10px;font-size:11.5px;font-weight:700;color:#fff;cursor:pointer;">${HM_ICON_COIN}<span id="hm-live-balance-num">0</span></div>
          <button type="button" id="hm-live-theme-btn" title="${escAttr(tr('Chat clair / sombre', 'Light / dark chat'))}" style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:50%;width:32px;height:32px;cursor:pointer;color:#FFD34D;display:flex;align-items:center;justify-content:center;"></button>
          <button type="button" id="hm-live-close" style="background:none;border:none;cursor:pointer;padding:6px;color:#A9A9B2;display:flex;">${HM_ICON_CLOSE}</button>
        </div>
      </div>
      <div id="hm-live-main" style="display:flex;flex-direction:column;flex:1;min-height:0;">
      <div id="hm-live-video-wrap" style="position:relative;flex-shrink:0;">
        <video id="hm-live-video" autoplay playsinline style="width:100%;max-height:32vh;background:#1a1a1a;display:block;object-fit:cover;"></video>
        <div id="hm-live-title-overlay" style="display:none;position:absolute;left:10px;top:10px;right:10px;background:rgba(0,0,0,.55);border-radius:12px;padding:8px 12px;color:#fff;font-size:12.5px;font-weight:600;align-items:center;gap:8px;">
          <span id="hm-live-title-text" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
          <button type="button" id="hm-live-title-edit-btn" style="display:none;background:none;border:none;color:#fff;flex-shrink:0;cursor:pointer;">${HM_ICON_PENCIL}</button>
        </div>
        <button type="button" id="hm-live-speaker-btn" aria-label="${tr('Activer/couper le son', 'Toggle sound')}" style="display:none;position:absolute;right:10px;bottom:10px;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.25);color:#fff;align-items:center;justify-content:center;cursor:pointer;z-index:3;">${HM_ICON_SPEAKER_OFF}</button>
      </div>
      <div id="hm-live-name-bar" style="padding:9px 16px 6px;flex-shrink:0;background:#0F0F12;">
        <span id="hm-live-model-name" style="font-weight:800;font-size:15px;color:#fff;"></span>
      </div>
      <div id="hm-live-right-col" style="display:flex;flex-direction:row;flex:1;min-height:0;min-width:0;">
      <div id="hm-live-menu-col" style="width:20%;flex-shrink:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 4px;overflow-y:auto;background:#0F0F12;">
        ${hmRailBtn('hm-live-icon-stats', HM_ICON_USERS, tr('Stats', 'Stats'))}
        ${typeof HM_ICON_GAMES !== 'undefined' ? hmRailBtn('hm-live-icon-games', HM_ICON_GAMES, 'GAMES') : ''}
        ${hmRailBtn('hm-live-icon-tipmenu', HM_ICON_TARGET, tr('Menu', 'Menu'))}
        ${hmRailBtn('hm-live-icon-subscribe', HM_ICON_DIAMOND_THIN, tr('Abo', 'Sub'))}
        ${hmRailBtn('hm-live-private-chat-btn', HM_ICON_CHAT, 'DM')}
        <div id="hm-live-goal-inline-wrap" style="display:none;width:100%;">
          <button type="button" id="hm-live-goal-inline-btn" style="display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;cursor:pointer;width:100%;padding:9px 2px;position:relative;">
            <span style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;color:#D48FE0;flex-shrink:0;position:relative;">${HM_ICON_GOAL}<span id="hm-live-goal-inline-count" style="position:absolute;bottom:-8px;right:-10px;background:linear-gradient(135deg, #7B3FF2, #E63FA8);color:#fff;border-radius:8px;padding:0 4px;font-size:7.5px;font-weight:800;line-height:1.4;white-space:nowrap;">0/0</span></span>
            <span class="hm-rail-label" style="font-size:9.5px;font-weight:600;color:#C7A9D6;line-height:1.1;">${tr('Objectif', 'Goal')}</span>
          </button>
        </div>
        <div id="hm-live-heart-col" style="display:none;flex-direction:column;align-items:center;gap:6px;width:100%;">
          ${hmRailBtn('hm-live-heart-btn', HM_ICON_HEART_THIN, tr('Ambiance', 'Vibe'))}
        </div>
        <div id="hm-live-follower-col" style="display:none;flex-direction:column;align-items:center;gap:6px;width:100%;">
          <div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;padding:9px 2px;">
            <span class="hm-rail-icon" style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;color:#D48FE0;flex-shrink:0;">${HM_ICON_FOLLOWERS}</span>
            <span id="hm-live-follower-rail-count" style="font-size:11px;font-weight:800;color:#fff;line-height:1;">0</span>
            <span class="hm-rail-label" style="font-size:9.5px;font-weight:600;color:#C7A9D6;line-height:1.1;text-align:center;">${tr('Abonnés', 'Followers')}</span>
          </div>
        </div>
        <div id="hm-live-tip-private-col" style="display:none;flex-direction:column;align-items:center;gap:6px;width:100%;">
          ${hmRailBtn('hm-live-private-show-btn', HM_ICON_LOCK, tr('Privé', 'Private'))}
        </div>
        <div id="hm-live-controls" style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;"></div>
      </div>
      <div id="hm-live-chat-col" style="flex:1;min-width:0;display:flex;flex-direction:column;min-height:0;position:relative;">
        <div id="hm-live-ambiance-bar" style="display:none;position:absolute;right:8px;bottom:70px;flex-direction:column;align-items:center;gap:2px;background:rgba(0,0,0,.35);border-radius:20px;padding:6px 3px;z-index:5;"></div>
        <div id="hm-live-status" style="color:${c.cocoaSoft};font-size:12.5px;text-align:center;padding:8px 16px 4px;flex-shrink:0;"></div>
        <div id="hm-live-chat-banner" style="display:none;"></div>
        <div id="hm-live-tm-pin" style="display:none;"></div>
        <div id="hm-live-chat-list" style="flex:1;overflow-y:auto;padding:12px 18px;background:#FFFFFF;min-height:0;"></div>
        <div id="hm-live-tip-row" style="display:none;gap:8px;padding:12px 18px;flex-shrink:0;overflow-x:auto;background:${c.cream};border-top:1px solid ${c.creamBorder};box-shadow:inset 0 4px 6px -4px rgba(74,46,34,.12);"></div>
        <div id="hm-live-chat-row" style="display:flex;align-items:center;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:${c.cream};border-top:1px solid ${c.creamBorder};flex-shrink:0;">
          <input type="text" id="hm-live-chat-input" maxlength="200" placeholder="${tr('Écrire un message…', 'Write a message…')}" style="flex:1;min-width:0;background-color:${c.white};background-image:linear-gradient(${c.white},${c.white}),linear-gradient(120deg, #F2A93F, #7B3FF2);background-origin:border-box;background-clip:padding-box, border-box;border:2px solid transparent;border-radius:24px;padding:12px 14px;color:${c.cocoa};font-size:14px;outline:none;">
          <button type="button" id="hm-live-chat-tip-btn" title="${tr('Envoyer un tip', 'Send a tip')}" style="display:none;background:linear-gradient(135deg, #7B3FF2, #B06CF0);border:none;border-radius:50%;width:42px;height:42px;flex-shrink:0;align-items:center;justify-content:center;color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(123,63,242,.4);font-size:19px;font-weight:800;">$</button>
          <button type="button" id="hm-live-chat-send" style="background:linear-gradient(135deg, ${HM_CHAT_WARM.selfStart}, ${HM_CHAT_WARM.selfEnd});border:none;border-radius:50%;width:42px;height:42px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;box-shadow:0 2px 8px ${HM_CHAT_WARM.glow};">${HM_ICON_SEND}</button>
        </div>
        <div id="hm-live-pchat-overlay" style="display:none;position:absolute;inset:0;background:#ECE5DD;flex-direction:column;z-index:6;">
          <div style="display:flex;align-items:center;gap:10px;padding:12px 16px;background:${c.cream};border-bottom:1px solid ${c.creamBorder};flex-shrink:0;">
            <button type="button" id="hm-live-pchat-back" style="background:none;border:none;display:flex;color:${c.cocoa};cursor:pointer;">${HM_ICON_ARROW_LEFT}</button>
            <span id="hm-live-pchat-title" style="font-weight:700;font-size:14px;color:${c.cocoa};flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
          </div>
          <div id="hm-live-pchat-convlist" style="display:none;flex:1;overflow-y:auto;padding:8px;background:${c.white};"></div>
          <div id="hm-live-pchat-thread" style="display:none;flex-direction:column;flex:1;min-height:0;">
            <div id="hm-live-pchat-banner" style="display:none;padding:10px 16px;text-align:center;font-size:12.5px;color:${c.cocoaSoft};background:${c.cream};flex-shrink:0;"></div>
            <div id="hm-live-pchat-messages" style="flex:1;overflow-y:auto;padding:12px 14px;"></div>
            <div style="display:flex;align-items:center;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:${c.cream};border-top:1px solid ${c.creamBorder};flex-shrink:0;">
              <input type="text" id="hm-live-pchat-input" maxlength="500" placeholder="${tr('Écrire un message…', 'Write a message…')}" style="flex:1;min-width:0;background:${c.white};border:1px solid ${c.creamBorder};border-radius:24px;padding:12px 14px;color:${c.cocoa};font-size:14px;outline:none;">
              <button type="button" id="hm-live-pchat-send" style="background:linear-gradient(135deg, ${HM_CHAT_WARM.selfStart}, ${HM_CHAT_WARM.selfEnd});border:none;border-radius:50%;width:42px;height:42px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;box-shadow:0 2px 8px ${HM_CHAT_WARM.glow};">${HM_ICON_SEND}</button>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  document.getElementById('hm-live-close').onclick = closeLiveModal;
  hmLiveApplyTheme(hmLiveTheme());
  hmLiveChatArrows();
  document.getElementById('hm-live-theme-btn').onclick = () => hmLiveApplyTheme(hmLiveTheme() === 'light' ? 'dark' : 'light', true);
  const toggleLiveTipRow = () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('tip'); return; }
    const row = document.getElementById('hm-live-tip-row');
    row.style.display = row.style.display === 'none' ? 'flex' : 'none';
    if(row.style.display === 'flex'){
      const input = document.getElementById('hm-live-tip-row').querySelector('input');
      if(input) input.focus();
    }
  };
  // Même geste que le rail, mais directement dans la barre de saisie du chat
  // (juste avant le bouton d'envoi, même taille/forme rond 42px) — plus rapide
  // à trouver pour tipper. Ouvre la même rangée de tip (montant 1 à 1000
  // tokens, achat de jetons proposé automatiquement si le solde est
  // insuffisant) : c'est exactement le système déjà en place (sendLiveTip).
  document.getElementById('hm-live-chat-tip-btn').onclick = toggleLiveTipRow;
  document.getElementById('hm-live-private-show-btn').onclick = () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('chat'); return; }
    toast(tr('Show privé — bientôt disponible.', 'Private show — coming soon.'));
  };
  // Titre du live : tap sur la vidéo pour révéler/masquer le titre (et, côté
  // créatrice, un crayon pour le modifier). Se masque tout seul après 3s.
  let titleHideTimer = null;
  document.getElementById('hm-live-video-wrap').addEventListener('click', () => {
    const overlay = document.getElementById('hm-live-title-overlay');
    if(!overlay.dataset.text) return;
    overlay.style.display = 'flex';
    clearTimeout(titleHideTimer);
    titleHideTimer = setTimeout(() => { overlay.style.display = 'none'; }, 3000);
  });
}
/* Vrai bouton haut-parleur (pas un gadget) : contrôle le son du live pour le
   visiteur — coupé/activé, avec icône qui reflète l'état réel. Les
   navigateurs bloquent souvent la lecture automatique AVEC le son tant qu'il
   n'y a pas eu de clic ; comme ouvrir le live est déjà un clic, on tente le
   son directement, et si le navigateur refuse quand même, on retombe sur
   "coupé" avec le bouton qui l'indique clairement, plutôt qu'un son cassé en
   silence. Un tap sur le bouton l'active/le coupe pour de vrai, avec la même
   icône que Chrome/Netflix (haut-parleur barré = coupé).
   btnId : id du bouton (chaque overlay vidéo peut avoir le sien). */
function wireLiveSpeakerButton(videoEl, btnId){
  const btn = document.getElementById(btnId || 'hm-live-speaker-btn');
  if(!btn || !videoEl) return;
  btn.style.display = 'flex';
  const syncIcon = () => { btn.innerHTML = videoEl.muted ? HM_ICON_SPEAKER_OFF : HM_ICON_SPEAKER_ON; };
  videoEl.muted = false;
  videoEl.volume = 1;
  const tryPlay = () => {
    const p = videoEl.play();
    if(p && p.catch) p.catch(() => { videoEl.muted = true; syncIcon(); });
  };
  tryPlay();
  syncIcon();
  btn.onclick = (ev) => {
    ev.stopPropagation();
    videoEl.muted = !videoEl.muted;
    if(!videoEl.muted) tryPlay();
    syncIcon();
  };
}
let hmLiveRoom = null;
function closeLiveModal(){
  // Sécurité : si privateshow.js n'est pas chargé, on ferme normalement.
  if(typeof hmPsState === 'undefined'){ closeLiveModalNow(); return; }
  // Créatrice en plein show privé : raison obligatoire avant de quitter le live.
  if(hmPsState && hmPsState.role === 'creator' && hmPrivateShowActiveReqRef && hmPsRemainingMs() > 0){
    hmPsAskCreatorLeaveReason(() => {
      const endBtn = document.getElementById('hm-ps-end-btn');
      if(endBtn && endBtn.onclick) endBtn.onclick();
      closeLiveModalNow();
    });
    return;
  }
  // Membre en plein show privé : la croix est bloquée, il doit passer par le
  // bouton "Arrêter" du show privé (qui lui rappelle les conditions).
  if(hmPsState && hmPsState.role === 'member' && hmPrivateShowTimer){
    toast(tr('Pour quitter le show privé, utilise le bouton « Arrêter ».', 'To leave the private show, use the "Stop" button.'));
    return;
  }
  closeLiveModalNow();
}
function closeLiveModalNow(){
  if(typeof hmLiveDmStop === 'function') hmLiveDmStop();
  if(typeof hmCherryStop === 'function') hmCherryStop();
  if(typeof hmGamesStop === 'function') hmGamesStop();
  if(typeof hmCherryLiveStop === 'function') hmCherryLiveStop();
  if(typeof hmWelcomeReset === 'function') hmWelcomeReset();
  if(typeof closeLivePrivateChatPanel === 'function') closeLivePrivateChatPanel();
  if(hmLiveRoom){ try{ hmLiveRoom.disconnect(); }catch(e){} hmLiveRoom = null; }
  if(typeof leavePrivateShow === 'function') leavePrivateShow();
  if(typeof closePrivateShowChat === 'function') closePrivateShowChat();
  const backdrop = document.getElementById('hm-live-backdrop');
  if(backdrop) backdrop.style.display = 'none';
  const video = document.getElementById('hm-live-video');
  if(video) video.srcObject = null;
  const chatList = document.getElementById('hm-live-chat-list');
  if(chatList) chatList.innerHTML = '';
  const restoreBtn = document.getElementById('hm-live-restore-btn');
  if(restoreBtn) restoreBtn.remove();
  hmLiveTipTotals = {};
  hmLiveTipHidden = {};
  hmLiveBlockedNames = new Set();
  hmLiveMutedNames = new Set();
  hmLiveGoalState = { amount: 0, progress: 0 };
  const goalWrap = document.getElementById('hm-live-goal-inline-wrap');
  if(goalWrap) goalWrap.style.display = 'none';
  const tipRow = document.getElementById('hm-live-tip-row');
  if(tipRow){ tipRow.style.display = 'none'; tipRow.innerHTML = ''; }
  const balance = document.getElementById('hm-live-balance');
  if(balance) balance.style.display = 'none';
  const pvtBadge = document.getElementById('hm-live-pvt-price-badge');
  if(pvtBadge) pvtBadge.style.display = 'none';
  const chatTipBtn = document.getElementById('hm-live-chat-tip-btn');
  if(chatTipBtn) chatTipBtn.style.display = 'none';
  if(hmCreatorTokensBadgeUnsub){ hmCreatorTokensBadgeUnsub(); hmCreatorTokensBadgeUnsub = null; }
  const creatorTokensBadge = document.getElementById('hm-live-creator-tokens-badge');
  if(creatorTokensBadge) creatorTokensBadge.style.display = 'none';
  const heartCol = document.getElementById('hm-live-heart-col');
  if(heartCol) heartCol.style.display = 'none';
  if(hmLiveFollowerRailUnsub){ hmLiveFollowerRailUnsub(); hmLiveFollowerRailUnsub = null; }
  const followerCol = document.getElementById('hm-live-follower-col');
  if(followerCol) followerCol.style.display = 'none';
}
/* Réduire la modal SANS déconnecter la room (le live continue en arrière-plan,
   côté public comme côté créatrice) : utile pour aller consulter un chat privé
   sans interrompre son propre live ou celui qu'on regarde. */
function minimizeLiveModal(){
  const backdrop = document.getElementById('hm-live-backdrop');
  if(backdrop) backdrop.style.display = 'none';
  if(document.getElementById('hm-live-restore-btn')) return;
  const c = HM_LIVE_COLORS;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'hm-live-restore-btn';
  btn.style.cssText = `position:fixed;bottom:22px;right:18px;z-index:9998;background:${c.cocoa};color:${c.gold};border:none;border-radius:26px;padding:12px 18px;font-size:13px;font-weight:700;box-shadow:0 6px 18px rgba(58,35,24,.35);cursor:pointer;display:flex;align-items:center;gap:8px;`;
  btn.innerHTML = `<span style="width:7px;height:7px;border-radius:50%;background:#ff5c5c;display:inline-block;"></span><span>${tr('Revenir au live', 'Back to live')}</span>`;
  btn.onclick = () => {
    document.getElementById('hm-live-backdrop').style.display = 'flex';
    btn.remove();
  };
  document.body.appendChild(btn);
}

/* ----- Jetons (monnaie interne) : solde stocké dans le document Firestore du
   membre (memberDb, collection "members", champ "tokens"). L'achat de packs
   passe par Segpay (comme le reste du site) — CÔTÉ BACKEND (VPS Segpay,
   srv1956583) il reste à ajouter un traitement du postback pour le kind
   'tokens' qui crédite ce champ (aujourd'hui le postback ne gère que le
   déblocage de contenu). Tant que ce n'est pas fait, les jetons achetés ne
   seront pas crédités automatiquement après paiement. */
async function getMemberTokenBalance(){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return 0;
  try{
    const doc = await memberDb.collection('members').doc(memberAuth.currentUser.uid).get();
    return (doc.exists && doc.data().tokens) || 0;
  }catch(e){ console.error('load token balance error', e); return 0; }
}
/* ----- CAISSE DES TOKENS CÔTÉ SERVEUR (live-backend, /api/tokens/...) -----
   Depuis la v12, le navigateur ne modifie PLUS jamais un solde de tokens :
   il demande au serveur, qui vérifie l'identité (jeton Firebase), le solde,
   débite le membre, crédite la créatrice et note tout dans un journal.
   Réponse : { ok, status, data } — status 402 = solde insuffisant. */
async function hmTokensApi(path, body, authInstance){
  const a = authInstance || memberAuth;
  if(!a || !a.currentUser) return { ok: false, status: 401, data: {} };
  try{
    const idToken = await a.currentUser.getIdToken();
    const res = await fetch(LIVE_API_BASE + '/api/tokens/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      body: JSON.stringify(body || {})
    });
    let data = {};
    try{ data = await res.json(); }catch(e){}
    return { ok: res.ok, status: res.status, data };
  }catch(e){
    console.error('tokens api error', path, e);
    return { ok: false, status: 0, data: {} };
  }
}
/* Tip payé via la caisse serveur : débit membre + crédit créatrice + tippers/tipLog
   (roi du live) en une seule opération côté serveur. where : 'live' | 'chat' | 'private'. */
async function hmServerTip(creatorId, amount, where, name, hideAmount){
  const r = await hmTokensApi('tip', { creatorId, amount, where, name: name || '', hideAmount: !!hideAmount });
  if(r.ok) setLiveBalanceDisplay(r.data.balance);
  return r;
}
function setLiveBalanceDisplay(balance){
  const el = document.getElementById('hm-live-balance-num');
  if(el && typeof balance === 'number') el.textContent = balance;
}
/* Message d'erreur commun quand la caisse refuse un paiement. */
function hmTokensFailToast(r){
  if(r.status === 402) return tr('Solde insuffisant — recharge tes jetons.', 'Not enough tokens — top up your balance.');
  if(r.status === 403 && r.data && r.data.error === 'account blocked') return tr('Ton compte est suspendu : paiement impossible.', 'Your account is suspended: payment not possible.');
  return tr('Paiement impossible pour le moment, réessaie dans un instant.', 'Payment not possible right now, please try again in a moment.');
}
async function spendMemberTokens(amount){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return false;
  const ref = memberDb.collection('members').doc(memberAuth.currentUser.uid);
  try{
    return await memberDb.runTransaction(async (tx) => {
      const doc = await tx.get(ref);
      const current = (doc.exists && doc.data().tokens) || 0;
      if(current < amount) return false;
      tx.update(ref, { tokens: current - amount });
      return true;
    });
  }catch(e){ console.error('spend tokens error', e); return false; }
}
async function refreshLiveBalanceDisplay(){
  const el = document.getElementById('hm-live-balance');
  if(!el) return;
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ el.style.display = 'none'; return; }
  el.style.display = 'flex';
  document.getElementById('hm-live-balance-num').textContent = await getMemberTokenBalance();
}

/* ----- Barre d'objectif de tips : purement visuelle/sociale, remise à zéro à
   chaque live (pas d'historique conservé, comme le chat). Progression
   partagée en temps réel via LiveKit Data Channels entre tous les
   participants — un seul événement 'goal_set' émis par la créatrice, puis un
   événement 'tip' à chaque don, agrégé localement par chaque participant. */
let hmLiveGoalState = { amount: 0, progress: 0 };
function renderLiveGoalBar(){
  if(!hmLiveGoalState.amount) return;
  const wrap = document.getElementById('hm-live-goal-inline-wrap');
  const count = document.getElementById('hm-live-goal-inline-count');
  if(!wrap || !count) return;
  wrap.style.display = 'block';
  count.textContent = `${hmLiveGoalState.progress}/${hmLiveGoalState.amount}`;
}

/* ----- Badges tippeurs : total de jetons envoyés PAR CETTE PERSONNE durant CE
   live (remis à zéro à la reconnexion, cohérent avec l'absence d'historique
   du chat live). Un badge s'affiche devant son nom dans le chat une fois un
   palier atteint. */
let hmLiveTipTotals = {};
let hmLiveTipHidden = {};
const HM_TIP_TIERS = [ { min: 200, badge: '🥇' }, { min: 100, badge: '🥈' }, { min: 30, badge: '🥉' } ];
function tipBadgeFor(name){
  const total = hmLiveTipTotals[name] || 0;
  const tier = HM_TIP_TIERS.find(t => total >= t.min);
  return tier ? tier.badge + ' ' : '';
}
function registerTip(name, amount, hideAmount){
  hmLiveTipTotals[name] = (hmLiveTipTotals[name] || 0) + amount;
  if(hideAmount) hmLiveTipHidden[name] = true;
  hmLiveGoalState.progress += amount;
  renderLiveGoalBar();
}
/* Affichage d'un montant de tip côté créatrice : masqué si le membre a
   demandé la confidentialité (profil membre > hideTipAmountFromCreator). */
function tipAmountDisplay(name, amount){
  return hmLiveTipHidden[name] ? `🔒 ${tr('confidentiel', 'private')}` : `${amount} ${HM_ICON_COIN}`;
}

/* ----- Persistance des tips (nécessaire pour le statut Roi et les classements
   jour/semaine/mois — au-delà du live en cours, contrairement à hmLiveTipTotals
   qui est éphémère). Deux écritures par tip :
   - profiles/{creatorId}/tippers/{memberUid} : total cumulé tout-temps (pour le Roi)
   - profiles/{creatorId}/tipLog (une entrée par tip, avec date) : pour les classements
   Fonctionne aussi bien depuis le live que depuis le chat privé (mêmes fonctions). */
async function persistTip(creatorId, memberUid, memberName, amount, hideAmount){
  if(!creatorId || !memberUid) return;
  try{
    await memberDb.collection('profiles').doc(creatorId).collection('tippers').doc(memberUid).set({
      name: memberName || '',
      totalTokens: firebase.firestore.FieldValue.increment(amount),
      hideAmount: !!hideAmount,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    await memberDb.collection('profiles').doc(creatorId).collection('tipLog').add({
      memberUid, name: memberName || '', amount, hideAmount: !!hideAmount,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    creditCreatorTokens(creatorId, amount);
  }catch(e){ console.error('persistTip error', e); }
}
/* ----- Revenus "live" (tips + shows privés), système SÉPARÉ des revenus de
   contenu (ceux-là restent payés au mois via Segpay/grantAccess). Les tokens
   reçus par la créatrice sont d'abord comptés en tokens bruts
   (liveTokensPending, liveTokensAllTime) — jamais convertis en euros côté
   client. Un règlement hebdomadaire (job backend, à construire côté VPS,
   cycle façon Stripchat : coupure dimanche soir/lundi ~2-3h, versement le
   mardi) appliquera ce taux fixe pour calculer ce qui lui est dû, remettra
   liveTokensPending à 0, et ajoutera le montant à ses gains réglables.
   Taux volontairement identique quel que soit le pack de tokens acheté par
   le membre (les packs vont de 0,064€ à 0,10€/token) — sinon impossible à
   tracer proprement token par token, et source de friction comptable. */
const TOKEN_CREATOR_PAYOUT_RATE = 0.04; // € nets reversés à la créatrice par token gagné, au règlement hebdomadaire
async function creditCreatorTokens(creatorId, amount){
  if(!creatorId || !amount) return;
  try{
    await memberDb.collection('profiles').doc(creatorId).set({
      liveTokensPending: firebase.firestore.FieldValue.increment(amount),
      liveTokensAllTime: firebase.firestore.FieldValue.increment(amount)
    }, { merge: true });
  }catch(e){ console.error('creditCreatorTokens error', e); }
}
/* Pastille "Tokens" en haut à droite, visible UNIQUEMENT côté créatrice sur
   son propre live (jamais convertie en € à l'écran, cf. la note au-dessus —
   c'est juste un compteur brut, motivant, en attente de règlement). Mise à
   jour en temps réel via onSnapshot pendant qu'elle est en direct. */
let hmCreatorTokensBadgeUnsub = null;
function wireCreatorTokensBadge(creatorId){
  if(hmCreatorTokensBadgeUnsub){ hmCreatorTokensBadgeUnsub(); hmCreatorTokensBadgeUnsub = null; }
  const badge = document.getElementById('hm-live-creator-tokens-badge');
  const badgeText = document.getElementById('hm-live-creator-tokens-badge-text');
  if(!badge || !creatorId) return;
  badge.style.display = 'flex';
  hmCreatorTokensBadgeUnsub = db.collection('profiles').doc(creatorId).onSnapshot(snap => {
    const pending = (snap.exists && snap.data().liveTokensPending) || 0;
    badgeText.textContent = pending;
  }, e => console.error('creator tokens badge error', e));
}
/* Compteur de followers dans le rail du live, VISIBLE UNIQUEMENT côté membre
   (remplace l'ancienne icône "Tip" du rail, redondante avec le bouton $ du
   chat) — même compteur followersCount que sur le reste du site (page vitrine,
   voir wireRoomFollowButton), mis à jour en temps réel pendant le live. */
let hmLiveFollowerRailUnsub = null;
function wireLiveFollowerRail(creatorId){
  if(hmLiveFollowerRailUnsub){ hmLiveFollowerRailUnsub(); hmLiveFollowerRailUnsub = null; }
  const col = document.getElementById('hm-live-follower-col');
  const countEl = document.getElementById('hm-live-follower-rail-count');
  if(!col || !countEl || !creatorId) return;
  col.style.display = 'flex';
  hmLiveFollowerRailUnsub = db.collection('profiles').doc(creatorId).onSnapshot(snap => {
    countEl.textContent = (snap.exists && snap.data().followersCount) || 0;
  }, e => console.error('live follower rail error', e));
}
/* Préférence du membre : cacher le montant de ses tips à la créatrice (évite
   toute pression/traitement différencié envers les gros tippeurs). Lue depuis
   son propre document members/{uid}, toujours accessible en lecture à lui-même. */
async function getMemberHideTipAmountPref(){
  try{
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return false;
    const doc = await memberDb.collection('members').doc(memberAuth.currentUser.uid).get();
    return !!(doc.exists && doc.data().hideTipAmountFromCreator);
  }catch(e){ console.error('getMemberHideTipAmountPref error', e); return false; }
}

/* ----- Statut Roi (King) : la personne dont le total cumulé de tips (tous temps,
   tippers/{uid}.totalTokens) est le plus élevé ET dépasse le seuil fixé par la
   créatrice (profiles/{id}.kingThreshold) obtient le badge 👑. Un seul Roi à la
   fois par créatrice. */
let hmCurrentKingUid = null;
let hmCurrentKingName = null;
let hmKingThreshold = 0;
let hmKingTopTotal = 0;
async function refreshKingStatus(creatorId){
  hmCurrentKingUid = null;
  hmCurrentKingName = null;
  hmKingThreshold = 0;
  hmKingTopTotal = 0;
  try{
    const profileDoc = await memberDb.collection('profiles').doc(creatorId).get();
    const threshold = (profileDoc.exists && profileDoc.data().kingThreshold) || 0;
    hmKingThreshold = threshold;
    if(!threshold) return;
    const topSnap = await memberDb.collection('profiles').doc(creatorId).collection('tippers')
      .orderBy('totalTokens', 'desc').limit(1).get();
    if(!topSnap.empty){
      const top = topSnap.docs[0];
      hmKingTopTotal = top.data().totalTokens || 0;
      if(hmKingTopTotal >= threshold){
        hmCurrentKingUid = top.id;
        hmCurrentKingName = top.data().name || '';
      }
    }
  }catch(e){ console.error('refreshKingStatus error', e); }
}
const HM_ICON_KING_CROWN = `<svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;"><defs><linearGradient id="hmKingGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF3CE"/><stop offset="50%" stop-color="#FFD873"/><stop offset="100%" stop-color="#C8790A"/></linearGradient></defs><path d="M2.5 8.5l4.2 3.3L12 4l5.3 7.8 4.2-3.3-1.6 10.5H4.1z" fill="url(#hmKingGrad)" stroke="#8A5E14" stroke-width="0.6"/><circle cx="2.5" cy="7" r="1.4" fill="#FFD873"/><circle cx="12" cy="3" r="1.4" fill="#FFD873"/><circle cx="21.5" cy="7" r="1.4" fill="#FFD873"/></svg>`;
function kingBadgeFor(name){
  return (hmCurrentKingName && name === hmCurrentKingName) ? HM_ICON_KING_CROWN + ' ' : '';
}
/* Côté créatrice : définit/modifie le seuil de tokens pour devenir Roi. */
function promptSetKingThreshold(creatorId){
  const current = 0;
  const input = window.prompt(tr('Seuil de tokens pour devenir Roi 👑 :', 'Token threshold to become King 👑:'), String(current || 500));
  const n = parseInt(input, 10);
  if(!isNaN(n) && n > 0){
    db.collection('profiles').doc(creatorId).set({ kingThreshold: n }, { merge: true })
      .then(() => { toast(tr('Seuil du Roi mis à jour.', 'King threshold updated.')); refreshKingStatus(creatorId); })
      .catch(e => { console.error('set king threshold error', e); toast(tr('Erreur.', 'Error.')); });
  }
}

/* ----- Classement des tippers (jour / semaine / mois), calculé à partir de
   profiles/{creatorId}/tipLog. Agrégation faite côté client (volume raisonnable
   pour une seule créatrice) — pas de fonction serveur nécessaire. */
async function fetchTipLeaderboard(creatorId, period){
  const now = new Date();
  let since = new Date(now);
  if(period === 'day') since.setHours(0, 0, 0, 0);
  else if(period === 'week') since.setDate(now.getDate() - 7);
  else since.setMonth(now.getMonth() - 1);
  try{
    const snap = await memberDb.collection('profiles').doc(creatorId).collection('tipLog')
      .where('createdAt', '>=', since).limit(500).get();
    const totals = {};
    snap.forEach(doc => {
      const d = doc.data();
      const key = d.memberUid || d.name;
      if(!totals[key]) totals[key] = { name: d.name || '?', amount: 0, hidden: false };
      totals[key].amount += d.amount || 0;
      if(d.hideAmount) totals[key].hidden = true;
    });
    return Object.values(totals).sort((a, b) => b.amount - a.amount).slice(0, 10);
  }catch(e){ console.error('fetchTipLeaderboard error', e); return []; }
}
function renderLeaderboardInto(container, creatorId){
  const d = HM_DARK;
  container.innerHTML = `
    <div style="display:flex;gap:6px;margin-bottom:12px;">
      <button type="button" class="tip-lb-tab active" data-period="day" style="flex:1;background:${d.accent};color:#fff;border:none;border-radius:14px;padding:8px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Jour', 'Day')}</button>
      <button type="button" class="tip-lb-tab" data-period="week" style="flex:1;background:${d.card};color:${d.text};border:1px solid ${d.border};border-radius:14px;padding:8px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Semaine', 'Week')}</button>
      <button type="button" class="tip-lb-tab" data-period="month" style="flex:1;background:${d.card};color:${d.text};border:1px solid ${d.border};border-radius:14px;padding:8px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Mois', 'Month')}</button>
    </div>
    <div id="tip-lb-list"></div>
  `;
  const listEl = container.querySelector('#tip-lb-list');
  const tabs = container.querySelectorAll('.tip-lb-tab');
  const loadPeriod = async (period) => {
    listEl.innerHTML = `<p style="color:${d.textMuted};font-size:12.5px;text-align:center;padding:20px;">${tr('Chargement…', 'Loading…')}</p>`;
    const rows = await fetchTipLeaderboard(creatorId, period);
    if(!rows.length){
      listEl.innerHTML = `<p style="color:${d.textMuted};font-size:12.5px;text-align:center;padding:20px;">${tr('Aucun tip sur cette période.', 'No tips in this period.')}</p>`;
      return;
    }
    listEl.innerHTML = rows.map((r, i) => `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid ${d.border};">
        <span style="width:22px;font-weight:800;color:${d.text};font-size:13px;">${i + 1}</span>
        <span style="flex:1;font-size:13px;color:${d.text};">${escText(r.name)}</span>
        <span style="font-weight:700;color:${d.text};font-size:13px;">${r.hidden ? '🔒 ' + tr('confidentiel', 'private') : r.amount + ' ' + HM_ICON_COIN}</span>
      </div>
    `).join('');
  };
  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => { t.classList.remove('active'); t.style.background = d.card; t.style.color = d.text; t.style.border = `1px solid ${d.border}`; });
      tab.classList.add('active'); tab.style.background = d.accent; tab.style.color = '#fff'; tab.style.border = 'none';
      loadPeriod(tab.dataset.period);
    };
  });
  loadPeriod('day');
}

/* ----- Chat en direct, transmis via LiveKit Data Channels (aucune base de
   données requise : les messages transitent uniquement entre les personnes
   connectées à la room au moment de l'envoi — pas d'historique conservé,
   comme un chat live classique). Réutilisé côté spectateur ET créatrice. ----- */
/* Signalement d'un message du chat live : écrit dans content_reports (racine),
   consultable uniquement par l'admin/l'agence (cf. règles Firestore). On ne
   supprime jamais un message soi-même (décision : les abus doivent rester
   visibles/traçables), le signalement est la seule action possible. */
const HM_ICON_DOTS = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`;
/* ----- Modération du live : par pseudo (voir note plus haut sur la limite
   d'identité), valable pour la durée du live en cours, diffusée à tout le
   monde via le data channel pour que chacun applique le filtre localement. ----- */
let hmLiveBlockedNames = new Set();
let hmLiveMutedNames = new Set();
// Pas de rôle "modérateur" en live pour le moment (retiré volontairement —
// seule la créatrice modère, le temps que le site soit bien rodé). Pseudo de
// la créatrice de la room, pour ne jamais permettre de la cibler elle-même.
let hmLiveMyDisplayName = '';
let hmLiveCreatorDisplayName = '';
function broadcastModeration(room, action, name){
  try{
    const payload = new TextEncoder().encode(JSON.stringify({ type: 'moderation', action, name }));
    room.localParticipant.publishData(payload, { reliable: true });
  }catch(e){ console.error('moderation broadcast error', e); }
  applyModerationLocally(action, name);
}
function applyModerationLocally(action, name){
  if(action === 'block') hmLiveBlockedNames.add(name);
  else if(action === 'unblock') hmLiveBlockedNames.delete(name);
  else if(action === 'mute') hmLiveMutedNames.add(name);
  else if(action === 'unmute') hmLiveMutedNames.delete(name);
}
/* ---------------- Mute / Bloquer — portée : durée du live ----------------
   Décision volontaire (demandée explicitement) : pas de persistance
   Firestore "24h qui survit à une reconnexion" — ça obligeait à distinguer
   créatrice/modérateur (un modérateur en direct n'a pas d'UID vérifiable
   par les règles), donc plus de code, plus de cas particuliers, plus de
   risque de bug. Ici : UN SEUL mécanisme, simple et solide, qui marche
   IDENTIQUEMENT pour la créatrice et pour un modérateur qu'elle désigne :
   diffusion immédiate sur le data channel (broadcastModeration), effective
   pour tout le monde connecté pendant toute la durée du live en cours. Un
   mute/blocage ne "survit" donc pas à la fin du live — c'est la portée
   demandée ("juste pour le temps du live"). */
async function reportLiveChatMessage(creatorId, authorName, text, reason){
  try{
    const uid = (memberAuth && memberAuth.currentUser && memberAuth.currentUser.uid)
      || (auth && auth.currentUser && auth.currentUser.uid) || '';
    await memberDb.collection('content_reports').add({
      type: 'live_chat_message', creatorId: creatorId || '',
      authorName: authorName || '', text: text || '', reason: reason || 'other', reportedBy: uid,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    // Aussi dans "Mes plaintes" de la personne qui signale (tickets.js)
    if(typeof hmTicketFromReport === 'function') hmTicketFromReport({ reason, subject: tr('Message du chat live', 'Live chat message'), text: tr('Message signalé : « ', 'Reported message: "') + (text || '') + tr(' »', '"'), target: { name: authorName || '' }, context: { type: 'live_chat_message', creatorId: creatorId || '', messageText: text || '' } });
    toast(tr('Message signalé.', 'Message reported.'));
  }catch(e){ console.error('reportLiveChatMessage error', e); toast(tr('Erreur lors du signalement.', 'Error while reporting.')); }
}
/* Petit menu (motifs de signalement + tag) qui s'ouvre sous le bouton "...".
   Les motifs reprennent exactement ceux déjà utilisés ailleurs sur le site
   (signalement de contenu), pour rester cohérent. */
const HM_REPORT_REASONS = [
  { key: 'minor', label: () => t('reportReasonMinor') },
  { key: 'nonconsent', label: () => t('reportReasonNonConsent') },
  { key: 'harassment', label: () => t('reportReasonHarassment') },
  { key: 'scam', label: () => t('reportReasonScam') },
  { key: 'impersonation', label: () => t('reportReasonImpersonation') },
  { key: 'violence', label: () => t('reportReasonViolence') },
  { key: 'spam', label: () => t('reportReasonSpam') },
  { key: 'other', label: () => t('reportReasonOther') }
];
function openLiveMessageActionsMenu(anchorBtn, creatorId, name, text){
  document.querySelectorAll('.hm-live-msg-menu').forEach(m => m.remove());
  const c = HM_LIVE_COLORS;
  const rect = anchorBtn.getBoundingClientRect();
  const menu = document.createElement('div');
  menu.className = 'hm-live-msg-menu';
  menu.style.cssText = `position:fixed;top:${rect.bottom + 4}px;left:${Math.max(8, rect.left - 160)}px;width:220px;max-height:260px;overflow-y:auto;background:${c.white};border:1px solid ${c.creamBorder};border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.18);z-index:10070;padding:6px;`;
  // Muter / Bloquer : réservés à la créatrice uniquement pour le moment (pas
  // de rôle modérateur en live tant que le site n'est pas bien rodé), et
  // jamais actionnables contre elle-même.
  const canMute = hmStatsPanelIsCreator && name !== hmLiveCreatorDisplayName;
  const canBlock = hmStatsPanelIsCreator && name !== hmLiveCreatorDisplayName;
  const modSection = (canMute || canBlock) ? `
    <div style="height:1px;background:${c.creamBorder};margin:4px 0;"></div>
    <div style="padding:6px 8px;font-size:10.5px;font-weight:700;color:${c.cocoaSoft};text-transform:uppercase;letter-spacing:.04em;">${tr('Modération', 'Moderation')}</div>
    ${canMute ? `<button type="button" class="hm-msg-menu-item" data-act="mute" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:8px;font-size:12.5px;color:${c.cocoa};cursor:pointer;border-radius:8px;">🔇 ${hmLiveMutedNames.has(name) ? tr('Réactiver le son', 'Unmute') : tr('Muter', 'Mute')}</button>` : ''}
    ${canBlock ? `<button type="button" class="hm-msg-menu-item" data-act="block" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:8px;font-size:12.5px;color:${c.cocoa};cursor:pointer;border-radius:8px;">🚫 ${hmLiveBlockedNames.has(name) ? tr('Débloquer', 'Unblock') : tr('Bloquer', 'Block')}</button>` : ''}
  ` : '';
  menu.innerHTML = `
    <div style="padding:6px 8px;font-size:10.5px;font-weight:700;color:${c.cocoaSoft};text-transform:uppercase;letter-spacing:.04em;">${tr('Taguer', 'Tag')}</div>
    <button type="button" class="hm-msg-menu-item" data-act="tag" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:8px;font-size:12.5px;color:${c.cocoa};cursor:pointer;border-radius:8px;">@${escText(name)}</button>
    <div style="height:1px;background:${c.creamBorder};margin:4px 0;"></div>
    <div style="padding:6px 8px;font-size:10.5px;font-weight:700;color:${c.cocoaSoft};text-transform:uppercase;letter-spacing:.04em;">${tr('Signaler', 'Report')}</div>
    ${(typeof HM_CHAT_REPORT_REASONS !== 'undefined' ? HM_CHAT_REPORT_REASONS.map(r => ({ key: r.key, label: () => tr(r.fr, r.en) })) : HM_REPORT_REASONS).map(r => `<button type="button" class="hm-msg-menu-item" data-act="report" data-reason="${r.key}" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:8px;font-size:12.5px;color:${c.cocoa};cursor:pointer;border-radius:8px;">${escText(r.label())}</button>`).join('')}
    ${modSection}
  `;
  document.body.appendChild(menu);
  menu.querySelectorAll('.hm-msg-menu-item').forEach(btn => {
    btn.onclick = () => {
      if(btn.dataset.act === 'tag'){
        const input = document.getElementById('hm-live-chat-input');
        if(input){ input.value = (input.value ? input.value.trim() + ' ' : '') + '@' + name + ' '; input.focus(); }
      } else if(btn.dataset.act === 'mute'){
        const action = hmLiveMutedNames.has(name) ? 'unmute' : 'mute';
        if(hmLiveRoom) broadcastModeration(hmLiveRoom, action, name);
        toast(action === 'mute' ? tr('Membre mis en sourdine pour ce live.', 'Member muted for this live.') : tr('Action annulée.', 'Action undone.'));
      } else if(btn.dataset.act === 'block'){
        const action = hmLiveBlockedNames.has(name) ? 'unblock' : 'block';
        if(hmLiveRoom) broadcastModeration(hmLiveRoom, action, name);
        toast(action === 'block' ? tr('Membre bloqué.', 'Member blocked.') : tr('Action annulée.', 'Action undone.'));
      } else if(typeof hmChatReportSend === 'function'){
        hmChatReportSend({ chat: 'live', creatorId, authorName: name, text }, btn.dataset.reason);
      } else {
        reportLiveChatMessage(creatorId, name, text, btn.dataset.reason);
      }
      menu.remove();
    };
  });
  setTimeout(() => {
    const dismiss = (e) => { if(!menu.contains(e.target)){ menu.remove(); document.removeEventListener('click', dismiss); } };
    document.addEventListener('click', dismiss);
  }, 0);
}
function appendLiveChatMessage(name, text, isSelf, shieldHtml){
  if(hmLiveBlockedNames.has(name)) return; // message d'une personne bloquée : ignoré silencieusement
  const list = document.getElementById('hm-live-chat-list');
  if(!list) return;
  const c = HM_LIVE_COLORS;
  const row = document.createElement('div');
  row.className = 'lc-msg';
  const dotsBtnHtml = isSelf ? '' : `<button type="button" class="hm-live-report-btn lc-dots">${HM_ICON_DOTS}</button>`;
  const d = new Date(), hh = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  row.innerHTML = `<span class="lc-who">${kingBadgeFor(name)}${shieldHtml || ''}<b class="lc-name ${isSelf ? 'me' : ''}">${escText(tipBadgeFor(name) + name)}</b><span class="lc-time">${hh}</span></span><span class="lc-bubble">${escText(text)}${dotsBtnHtml}</span>`;
  const dotsBtn = row.querySelector('.hm-live-report-btn');
  if(dotsBtn) dotsBtn.onclick = () => openLiveMessageActionsMenu(dotsBtn, hmStatsPanelCreatorId, name, text);
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
}
function appendLiveTipMessage(name, amount, label, hideAmount){
  const list = document.getElementById('hm-live-chat-list');
  if(!list) return;
  const c = HM_LIVE_COLORS;
  const row = document.createElement('div');
  row.className = 'lc-tiprow';
  const labelPart = label ? ` <span class="lc-tiplabel">— ${escText(label)}</span>` : '';
  // Montant volontairement absent : visible de tout le chat public, donc jamais
  // affiché en chiffres ici (cf. décision "discrétion des tips"). Le montant
  // réel reste consultable par la créatrice seule dans le panneau Spectateurs.
  // Montant affiché, SAUF si le membre a choisi de le masquer (réglage "cacher le montant").
  const amountPart = (!hideAmount && amount > 0) ? ` <b class="lc-tipamt">${amount}</b> ${hmCoinIco(15)}` : '';
  row.innerHTML = `<span class="lc-tip">${hmCoinIco(18)} <b>${escText(name)}</b> ${tr('a tippé', 'tipped')}${amountPart}${labelPart}</span>`;
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
}
function wireLiveChat(room, displayName, myShieldHtml){
  hmLiveMyDisplayName = displayName;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  room.on(window.LivekitClient.RoomEvent.DataReceived, (payload) => {
    try{
      const msg = JSON.parse(decoder.decode(payload));
      if(msg && msg.type === 'chat'){
        // Double sécurité : un message interdit reçu (navigateur modifié) n'est jamais affiché.
        if(typeof hmGuardCheck === 'function' && hmGuardCheck(msg.text || '', { allowMentions: true, skipSpam: true }).level === 'block') return;
        appendLiveChatMessage(msg.name || '?', msg.text || '', false, msg.shieldHtml || '');
        if(typeof hmCherryLiveOnChat === 'function') hmCherryLiveOnChat(msg.name || '', msg.text || '', false);
      }
      else if(msg && msg.type === 'tip'){
        registerTip(msg.name || '?', msg.amount || 0, msg.hideAmount);
        appendLiveTipMessage(msg.name || '?', msg.amount || 0, msg.label || '', !!msg.hideAmount);
        if(typeof hmCherryLiveOnTip === 'function') hmCherryLiveOnTip(msg.name || '?', msg.amount || 0);
      } else if(msg && msg.type === 'game'){
        // Jeux (Roue / Dé) : résultat tiré par le serveur, diffusé par le joueur
        if(typeof hmGamesOnResult === 'function') hmGamesOnResult(msg, false);
        if(typeof hmCherryLiveOnGame === 'function') hmCherryLiveOnGame(msg);
      } else if(msg && msg.type === 'hello'){
        // Cherry Bot : accueil d'un nouvel arrivant (pseudo vérifié par le filtre)
        if(typeof hmWelcomeArrive === 'function' && !(typeof hmGuardCheck === 'function' && hmGuardCheck(msg.name || '', { skipSpam: true }).level === 'block'))
          hmWelcomeArrive(msg.name || '', !!msg.member, hmLiveCreatorDisplayName);
        if(typeof hmCherryLiveOnArrive === 'function') hmCherryLiveOnArrive(msg.name || '', !!msg.member);
      } else if(msg && msg.type === 'goal_set'){
        hmLiveGoalState = { amount: msg.amount || 0, progress: 0 };
        renderLiveGoalBar();
      } else if(msg && msg.type === 'ambiance'){
        spawnFloatingAmbiance(msg.kind || 'heart');
      } else if(msg && msg.type === 'moderation'){
        applyModerationLocally(msg.action, msg.name);
        if(msg.name === displayName){
          if(msg.action === 'block') toast(tr('Tu as été bloqué(e) de ce chat.', 'You were blocked from this chat.'));
          else if(msg.action === 'mute') toast(tr('Tu as été mis(e) en sourdine sur ce chat.', 'You were muted on this chat.'));
        }
      } else if(msg && msg.type === 'banner_set'){
        applyLiveChatBannerConfig(msg.config);
      } else if(msg && msg.type === 'title_set'){
        const overlay = document.getElementById('hm-live-title-overlay');
        const textEl = document.getElementById('hm-live-title-text');
        if(overlay && textEl){
          overlay.dataset.text = msg.title || '';
          textEl.textContent = msg.title || '';
          overlay.style.display = 'flex';
          clearTimeout(window.__hmTitleHideTimer);
          window.__hmTitleHideTimer = setTimeout(() => { overlay.style.display = 'none'; }, 3000);
        }
      }
    }catch(e){ console.error('live chat decode error', e); }
  });
  const input = document.getElementById('hm-live-chat-input');
  const sendBtn = document.getElementById('hm-live-chat-send');
  const send = () => {
    if(hmLiveBlockedNames.has(displayName)){ toast(tr('Tu as été bloqué(e) de ce chat.', 'You were blocked from this chat.')); return; }
    if(hmLiveMutedNames.has(displayName)){ toast(tr('Tu es en sourdine sur ce chat.', 'You are muted on this chat.')); return; }
    const text = (input.value || '').trim();
    if(!text) return;
    if(typeof hmGuardAllow === 'function' && !hmGuardAllow(text, { allowMentions: true })) return; // filtre HoneymoonCherry
    input.value = '';
    appendLiveChatMessage(displayName, text, true, myShieldHtml || '');
    if(typeof hmCherryLiveOnChat === 'function') hmCherryLiveOnChat(displayName, text, true);
    try{
      const payload = encoder.encode(JSON.stringify({ type: 'chat', name: displayName, text, shieldHtml: myShieldHtml || '' }));
      room.localParticipant.publishData(payload, { reliable: true });
    }catch(e){ console.error('live chat send error', e); }
  };
  sendBtn.onclick = send;
  input.onkeydown = (e) => { if(e.key === 'Enter') send(); };
}

/* ----- Boutons de tip rapide, réservés aux membres connectés (les invités
   anonymes voient une invitation à créer un compte gratuit). Déduit les
   jetons du solde Firestore du membre, puis diffuse l'événement à toute la
   room (barre d'objectif + badge). Le CRÉDIT des jetons après achat d'un pack
   nécessite encore le traitement du postback Segpay côté backend — voir la
   note au-dessus de getMemberTokenBalance(). */
/* Le système UXD (bouclier membre) et le live ont été construits à des
   moments différents : à l'origine, seul l'achat de contenu payant créditait
   l'UXD (1 UXD = 1€ dépensé, cf. "credit UXD error" plus bas dans le fichier).
   Les tips/shows privés en live n'y contribuaient pas — corrigé ici avec un
   taux dédié, puisque les tokens sont une monnaie interne différente de l'euro
   direct. 0,08 UXD/token ≈ le prix moyen du token sur les packs courants, donc
   la progression reste comparable, qu'on dépense en contenu ou en live. */
const UXD_PER_TOKEN = 0.08;
async function creditMemberUxdFromTokens(amount){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous || !amount) return;
  try{
    await memberDb.collection('members').doc(memberAuth.currentUser.uid).set({
      uxd: firebase.firestore.FieldValue.increment(Math.round(amount * UXD_PER_TOKEN * 100) / 100)
    }, { merge: true });
  }catch(e){ console.error('credit UXD from tokens error', e); }
}
async function sendLiveTip(room, displayName, creatorId, amount, label){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('tip'); return false; }
  amount = Math.round(amount);
  if(!amount || amount < 1) return false;
  if(amount > 1000){ toast(tr('Maximum 1000 tokens par tip.', 'Maximum 1000 tokens per tip.')); return false; } // plafond, y compris pour le Tip Menu à prix fixes
  const hideAmount = await getMemberHideTipAmountPref();
  const r = await hmServerTip(creatorId, amount, 'live', displayName, hideAmount);
  if(!r.ok){
    toast(hmTokensFailToast(r));
    if(r.status === 402) openTokenPackModal(creatorId);
    return false;
  }
  creditMemberUxdFromTokens(amount);
  registerTip(displayName, amount, hideAmount);
  appendLiveTipMessage(displayName, amount, label, hideAmount);
  refreshKingStatus(creatorId);
  try{
    const payload = new TextEncoder().encode(JSON.stringify({ type: 'tip', name: displayName, amount, label: label || '', hideAmount }));
    room.localParticipant.publishData(payload, { reliable: true });
  }catch(e){ console.error('tip send error', e); }
  return true;
}
/* Montant du tip choisi librement par le membre (1 à 1000 tokens, jamais plus)
   plutôt que des montants préréglés — elle écrit la somme puis envoie. Prêt
   pour le jour où l'achat de tokens (Segpay) enverra directement les jetons. */
/* ----- Barre d'ambiance en live (cœur + emojis) : geste 100% gratuit, ouvert à
   tout le monde (même invités anonymes), façon TikTok Live — PUREMENT visuel,
   aucune écriture Firestore, aucun coût, jamais mélangé avec l'argent (tips) ni
   avec le vrai "Like" (toggle persistant, cf. wireCreatorLikeButton) ni avec le
   suivi (followers, réservé au show privé). Diffusé à toute la room via le
   data channel. Anti-spam à deux niveaux : un délai mini entre deux envois par
   personne (évite le mitraillage d'un seul doigt) et un plafond du nombre
   d'icônes flottantes à l'écran en même temps (évite que l'écran devienne
   illisible si beaucoup de monde tape en même temps). */
/* Icônes "premium" en SVG (pastille dégradé rose/violet + glyphe simple),
   plutôt que les emoji système bruts — plus discret, plus cohérent avec le
   reste de l'habillage du live, et un rendu identique sur tous les
   téléphones (les emoji système varient beaucoup d'un appareil à l'autre). */
const HM_AMBIANCE_KINDS = [
  { key: 'heart', labelFr: 'Cœur', labelEn: 'Heart', glyph: '<path d="M12 19.2s-6-3.7-8.1-7.3C2.4 9.2 3.5 6.6 6 6.2c1.6-.3 3 .5 6 2.7 3-2.2 4.4-3 6-2.7 2.5.4 3.6 3 2.1 5.7-2.1 3.6-8.1 7.3-8.1 7.3z"/>' },
  { key: 'heart_outline', labelFr: 'Cœur (contour)', labelEn: 'Heart (outline)', glyph: '<path d="M12 19.2s-6-3.7-8.1-7.3C2.4 9.2 3.5 6.6 6 6.2c1.6-.3 3 .5 6 2.7 3-2.2 4.4-3 6-2.7 2.5.4 3.6 3 2.1 5.7-2.1 3.6-8.1 7.3-8.1 7.3z" fill="none" stroke="#fff" stroke-width="1.6"/>' },
  { key: 'heart_double', labelFr: 'Double cœur', labelEn: 'Double heart', glyph: '<path d="M12 19.2s-6-3.7-8.1-7.3C2.4 9.2 3.5 6.6 6 6.2c1.6-.3 3 .5 6 2.7 3-2.2 4.4-3 6-2.7 2.5.4 3.6 3 2.1 5.7-2.1 3.6-8.1 7.3-8.1 7.3z"/><path d="M17.3 5.1c0-1.05.85-1.9 1.9-1.9s1.9.85 1.9 1.9c0 1.35-1.5 2.3-1.9 2.6-.4-.3-1.9-1.25-1.9-2.6z"/>' },
  { key: 'thumb_simple', labelFr: 'Pouce (contour)', labelEn: 'Thumbs up (outline)', glyph: '<path d="M1 21h4V9H1v12zm21.83-9.61c.11-.25.17-.52.17-.8V9c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3-7.02c.01-.02.01-.02 0-.06zM12 8.45l3.66-3.66.34.22-.7 4.7L18.31 9H21v.23L17.98 19H9V9.17L12 8.45z"/>' },
  { key: 'thumb_youtube', labelFr: 'Pouce (plein)', labelEn: 'Thumbs up (filled)', glyph: '<path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>' }
];
const HM_AMBIANCE_COLOR_START = '#F0779E';
const HM_AMBIANCE_COLOR_END = '#B24FDE';
function hmAmbianceIconSvg(kind, size){
  const s = size || 20;
  const gid = 'hmAmbGrad_' + kind.key + '_' + Math.random().toString(36).slice(2, 7);
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${HM_AMBIANCE_COLOR_START}"/><stop offset="100%" stop-color="${HM_AMBIANCE_COLOR_END}"/></linearGradient></defs><circle cx="12" cy="12" r="11.4" fill="url(#${gid})"/><g fill="#fff">${kind.glyph}</g></svg>`;
}
const HM_AMBIANCE_COOLDOWN_MS = 500;
const HM_AMBIANCE_MAX_ONSCREEN = 14;
let hmAmbianceOnscreenCount = 0;
let hmAmbianceLastSentAt = 0;
/* Bulle discrète en bas à DROITE de la vidéo (jamais au milieu, jamais large),
   qui apparaît en petit, monte à peine et s'efface vite — pensé pour ne
   jamais gêner la vue sur le live, contrairement à l'ancienne version qui
   traversait tout l'écran en emoji système. */
function spawnFloatingAmbiance(kindKey){
  const wrap = document.getElementById('hm-live-video-wrap');
  const kind = HM_AMBIANCE_KINDS.find(k => k.key === kindKey) || HM_AMBIANCE_KINDS[0];
  if(!wrap) return;
  if(hmAmbianceOnscreenCount >= HM_AMBIANCE_MAX_ONSCREEN) return; // plafond : on ignore plutôt que d'empiler
  hmAmbianceOnscreenCount++;
  const el = document.createElement('span');
  el.innerHTML = hmAmbianceIconSvg(kind, 22);
  const startX = 6 + Math.random() * 10; // toujours groupé côté droit, jamais au centre
  el.style.cssText = `position:absolute;right:${startX}px;bottom:10px;z-index:4;pointer-events:none;opacity:0;display:flex;transform:translateY(0) scale(.6);transition:transform .9s cubic-bezier(.2,.7,.3,1), opacity .9s ease-out;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35));`;
  wrap.appendChild(el);
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(-46px) scale(1)';
  });
  setTimeout(() => { el.style.opacity = '0'; }, 650);
  setTimeout(() => { el.remove(); hmAmbianceOnscreenCount = Math.max(0, hmAmbianceOnscreenCount - 1); }, 950);
}
function wireLiveAmbianceBar(room){
  const btn = document.getElementById('hm-live-heart-btn');
  const bar = document.getElementById('hm-live-ambiance-bar');
  if(!btn || !bar) return;
  if(!bar.dataset.built){
    bar.dataset.built = '1';
    bar.innerHTML = HM_AMBIANCE_KINDS.map(k => `<button type="button" class="hm-ambiance-emoji-btn" data-kind="${k.key}" title="${escAttr(LANG==='fr' ? k.labelFr : k.labelEn)}" style="background:none;border:none;padding:4px;cursor:pointer;line-height:1;display:flex;">${hmAmbianceIconSvg(k, 24)}</button>`).join('');
  }
  const sendKind = (kindKey) => {
    const now = Date.now();
    if(now - hmAmbianceLastSentAt < HM_AMBIANCE_COOLDOWN_MS) return; // anti-spam : un envoi max toutes les 500ms
    hmAmbianceLastSentAt = now;
    spawnFloatingAmbiance(kindKey);
    try{
      const payload = new TextEncoder().encode(JSON.stringify({ type: 'ambiance', kind: kindKey }));
      room.localParticipant.publishData(payload, { reliable: false }); // non-fiable : purement décoratif, pas grave d'en perdre
    }catch(e){ console.error('ambiance broadcast error', e); }
  };
  btn.onclick = () => { bar.style.display = bar.style.display === 'none' ? 'flex' : 'none'; };
  bar.querySelectorAll('.hm-ambiance-emoji-btn').forEach(b => { b.onclick = () => sendKind(b.dataset.kind); });
}
const HM_TIP_MIN = 1;
const HM_TIP_MAX = 1000;
function wireLiveTips(room, displayName, creatorId){
  const tipRow = document.getElementById('hm-live-tip-row');
  tipRow.innerHTML = '';
  tipRow.style.display = 'none'; // masqué au départ, révélé par le bouton "🪙 Tip" au-dessus des onglets
  const c = HM_LIVE_COLORS;
  tipRow.style.alignItems = 'center';
  const input = document.createElement('input');
  input.type = 'number';
  input.min = HM_TIP_MIN;
  input.max = HM_TIP_MAX;
  input.placeholder = tr(`1 à ${HM_TIP_MAX}`, `1 to ${HM_TIP_MAX}`);
  input.style.cssText = `width:110px;flex-shrink:0;background:${c.white};border:1px solid ${c.creamBorder};border-radius:16px;padding:8px 12px;font-size:13px;color:${c.cocoa};outline:none;`;
  const sendBtn = document.createElement('button');
  sendBtn.type = 'button';
  sendBtn.style.cssText = `flex-shrink:0;background:linear-gradient(135deg, ${HM_CHAT_WARM.selfStart}, ${HM_CHAT_WARM.selfEnd});border:none;border-radius:16px;padding:9px 18px;font-size:12.5px;font-weight:700;color:#fff;cursor:pointer;white-space:nowrap;`;
  sendBtn.innerHTML = tr('Envoyer', 'Send') + ' ' + HM_ICON_COIN;
  sendBtn.onclick = async () => {
    const amount = Math.round(parseFloat(input.value));
    if(!amount || amount < HM_TIP_MIN){ toast(tr('Entre un montant valide.', 'Enter a valid amount.')); return; }
    if(amount > HM_TIP_MAX){ toast(tr(`Maximum ${HM_TIP_MAX} tokens par tip.`, `Maximum ${HM_TIP_MAX} tokens per tip.`)); return; }
    sendBtn.disabled = true;
    const ok = await sendLiveTip(room, displayName, creatorId, amount);
    sendBtn.disabled = false;
    if(ok) input.value = '';
  };
  tipRow.appendChild(input);
  tipRow.appendChild(sendBtn);
  const balancePill = document.getElementById('hm-live-balance');
  balancePill.onclick = () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('purchase'); return; }
    openTokenPackModal(creatorId);
  };
  refreshLiveBalanceDisplay();
  document.getElementById('hm-live-heart-col').style.display = 'flex';
  wireLiveAmbianceBar(room);
  wireLiveFollowerRail(creatorId);
  document.getElementById('hm-live-tip-private-col').style.display = 'flex';
  const chatTipBtn = document.getElementById('hm-live-chat-tip-btn');
  if(chatTipBtn) chatTipBtn.style.display = 'flex';
  document.getElementById('hm-live-icon-tipmenu').onclick = () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('tip'); return; }
    openLiveTipMenuViewer(room, displayName, creatorId);
  };
  document.getElementById('hm-live-icon-subscribe').onclick = () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('favorite'); return; }
    openSubscribePage({ id: creatorId, name: displayName }, () => toast(tr('Abonnement activé !', 'Subscription activated!')));
  };
  if(typeof wirePrivateShowRequestButton === 'function') wirePrivateShowRequestButton(creatorId, displayName);
}

/* ---------------- SHOW PRIVÉ : déplacé dans privateshow.js (fichier séparé) ---------------- */
/* ----- Tip Menu du live : actions personnalisées définies par la créatrice
   (émoji + libellé + prix en tokens, de 1 à 500), sans fichier à uploader —
   uniquement pour demander une action EN DIRECT. Stocké dans
   profiles/{creatorId}.liveTipMenu (tableau). Même mécanique de dépense que les
   tips classiques (sendLiveTip), avec le libellé de l'action ajouté au message. */
const LIVE_TIP_MENU_MIN = 1;
const LIVE_TIP_MENU_MAX = 500;
async function getLiveTipMenu(creatorId){
  try{
    const doc = await memberDb.collection('profiles').doc(creatorId).get();
    return (doc.exists && Array.isArray(doc.data().liveTipMenu)) ? doc.data().liveTipMenu : [];
  }catch(e){ console.error('getLiveTipMenu error', e); return []; }
}
async function saveLiveTipMenu(creatorId, items){
  try{
    await db.collection('profiles').doc(creatorId).set({ liveTipMenu: items }, { merge: true });
  }catch(e){ console.error('saveLiveTipMenu error', e); toast(tr('Erreur de sauvegarde.', 'Save error.')); }
}
function openLiveTipMenuViewer(room, displayName, creatorId){
  const d = HM_DARK;
  document.querySelectorAll('.live-tipmenu-backdrop').forEach(p => p.remove());
  const backdrop = document.createElement('div');
  backdrop.className = 'live-tipmenu-backdrop';
  backdrop.style.cssText = `position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;`;
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px;max-height:70vh;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span style="font-weight:800;font-size:15px;color:${d.text};display:flex;align-items:center;gap:6px;">${HM_ICON_TARGET}Tip Menu</span>
        <button type="button" id="live-tipmenu-close" style="background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
      <div id="live-tipmenu-list" style="overflow-y:auto;"></div>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('live-tipmenu-close').onclick = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  const listEl = document.getElementById('live-tipmenu-list');
  listEl.innerHTML = `<p style="color:${d.textMuted};font-size:12.5px;text-align:center;padding:20px;">${tr('Chargement…', 'Loading…')}</p>`;
  getLiveTipMenu(creatorId).then(items => {
    if(!items.length){
      listEl.innerHTML = `<p style="color:${d.textMuted};font-size:12.5px;text-align:center;padding:20px;">${tr('Aucune action proposée pour le moment.', 'No actions offered yet.')}</p>`;
      return;
    }
    listEl.innerHTML = items.map((it, i) => `
      <button type="button" class="live-tipmenu-item" data-idx="${i}" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:${d.card};border:1px solid ${d.border};border-radius:14px;padding:11px 13px;margin-bottom:8px;cursor:pointer;">
        ${it.emoji ? `<span style="font-size:20px;display:flex;">${hmTmIcon(it.emoji, 24)}</span>` : ''}
        <span style="flex:1;font-size:13.5px;color:${d.text};font-weight:600;">${escText(it.label || '')}</span>
        <span style="background:${d.accent};color:#fff;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;display:flex;align-items:center;gap:4px;">${it.price} ${hmCoinIco(15)}</span>
      </button>
    `).join('');
    listEl.querySelectorAll('.live-tipmenu-item').forEach(btn => {
      btn.onclick = async () => {
        const it = items[parseInt(btn.dataset.idx, 10)];
        btn.disabled = true;
        const ok = await sendLiveTip(room, displayName, creatorId, it.price, it.label);
        btn.disabled = false;
        if(ok) backdrop.remove();
      };
    });
  });
}
/* Côté créatrice : éditeur simple (ajouter / modifier / supprimer des actions). */
function openLiveTipMenuEditor(creatorId){
  const d = HM_DARK;
  document.querySelectorAll('.live-tipmenu-backdrop').forEach(p => p.remove());
  const backdrop = document.createElement('div');
  backdrop.className = 'live-tipmenu-backdrop';
  backdrop.style.cssText = `position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;`;
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px;max-height:78vh;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span style="font-weight:800;font-size:15px;color:${d.text};display:flex;align-items:center;gap:6px;">${hmIconChip(HM_ICON_TARGET, 24)}${tr('Mon Tip Menu', 'My Tip Menu')}</span>
        <button type="button" id="live-tipmenu-editor-close" style="background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
      <p style="color:${d.textMuted};font-size:11.5px;line-height:1.5;margin:0 0 12px;">${tr(`Prix en tokens, de ${LIVE_TIP_MENU_MIN} à ${LIVE_TIP_MENU_MAX}.`, `Price in tokens, from ${LIVE_TIP_MENU_MIN} to ${LIVE_TIP_MENU_MAX}.`)}</p>
      <div id="live-tipmenu-editor-list" style="overflow-y:auto;margin-bottom:12px;"></div>
      <button type="button" id="live-tipmenu-add-btn" style="background:${d.card};border:1px dashed ${d.border};border-radius:14px;padding:11px;font-size:12.5px;font-weight:700;color:${d.text};cursor:pointer;margin-bottom:10px;">+ ${tr('Ajouter une action', 'Add an action')}</button>
      <button type="button" id="live-tipmenu-save-btn" style="background:${d.accent};color:#fff;border:none;border-radius:16px;padding:12px;font-size:13px;font-weight:700;cursor:pointer;">${tr('Enregistrer', 'Save')}</button>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('live-tipmenu-editor-close').onclick = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  const listEl = document.getElementById('live-tipmenu-editor-list');
  let items = [];
  const renderRows = () => {
    listEl.innerHTML = items.map((it, i) => `
      <div style="display:flex;align-items:center;gap:6px;background:${d.card};border:1px solid ${d.border};border-radius:12px;padding:8px;margin-bottom:8px;">
        <button type="button" class="ltm-emoji" data-idx="${i}" title="${escAttr(tr('Choisir un emoji (ou aucun)', 'Pick an emoji (or none)'))}" style="width:38px;height:34px;flex-shrink:0;text-align:center;background:${d.bg};border:1px solid ${d.border};border-radius:8px;font-size:16px;color:${d.textMuted};cursor:pointer;display:flex;align-items:center;justify-content:center;">${it.emoji ? hmTmIcon(it.emoji, 22) : '＋'}</button>
        <input type="text" class="ltm-label" data-idx="${i}" maxlength="40" value="${escAttr(it.label || '')}" placeholder="${tr('Nom de l’action', 'Action name')}" style="flex:1;min-width:0;background:${d.bg};border:1px solid ${d.border};border-radius:8px;padding:6px 8px;font-size:12.5px;color:${d.text};">
        <input type="number" class="ltm-price" data-idx="${i}" min="${LIVE_TIP_MENU_MIN}" max="${LIVE_TIP_MENU_MAX}" value="${it.price || ''}" placeholder="tk" style="width:56px;background:${d.bg};border:1px solid ${d.border};border-radius:8px;padding:6px 4px;font-size:12.5px;color:${d.text};">
        <button type="button" class="ltm-remove" data-idx="${i}" style="background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
    `).join('');
    listEl.querySelectorAll('.ltm-emoji').forEach(el => el.onclick = () => hmLiveEmojiPicker(el, (e) => { items[+el.dataset.idx].emoji = e; renderRows(); }));
    listEl.querySelectorAll('.ltm-label').forEach(el => el.oninput = () => { items[+el.dataset.idx].label = el.value; });
    listEl.querySelectorAll('.ltm-price').forEach(el => el.oninput = () => { items[+el.dataset.idx].price = Math.max(LIVE_TIP_MENU_MIN, Math.min(LIVE_TIP_MENU_MAX, parseInt(el.value, 10) || LIVE_TIP_MENU_MIN)); });
    listEl.querySelectorAll('.ltm-remove').forEach(el => el.onclick = () => { items.splice(+el.dataset.idx, 1); renderRows(); });
  };
  getLiveTipMenu(creatorId).then(loaded => { items = loaded.length ? loaded.map(x => ({...x})) : []; renderRows(); });
  document.getElementById('live-tipmenu-add-btn').onclick = () => { items.push({ emoji: '', label: '', price: 20 }); renderRows(); };
  document.getElementById('live-tipmenu-save-btn').onclick = async () => {
    const clean = items.filter(it => it.label && it.label.trim() && it.price);
    await saveLiveTipMenu(creatorId, clean);
    toast(tr('Tip Menu enregistré.', 'Tip Menu saved.'));
    backdrop.remove();
    if(document.getElementById('hm-live-tm-pin')) hmLiveRenderTipPin(creatorId, 'creator', hmLiveRoom, '');
  };
}

/* ----- v21 : chat plus lisible — chaque message séparé d'un trait, et les
   messages HoneymoonCherry (Cherry Team, bienvenue, jeux) gardent toute la
   largeur mais sont moins hauts. ----- */
function hmLiveChatStyle(){
  if(document.getElementById('hm-live-chat-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-live-chat-style';
  st.textContent = `
    /* ===== v22 : chat du live sombre, style « néon » ===== */
    #hm-live-chat-col{background:#120A15;}
    #hm-live-chat-list{background:radial-gradient(120% 80% at 50% 0%,#1d0f22 0%,#130a16 55%,#0f0812 100%) !important;color:#EFE6F5;padding:10px 14px !important;}
    #hm-live-status{color:#B6A4C6 !important;background:#120A15;}
    #hm-live-chat-row, #hm-live-tip-row{background:#120A15 !important;border-top:1px solid rgba(255,255,255,.06) !important;box-shadow:none !important;}
    #hm-live-chat-input{background-color:#1B1120 !important;background-image:linear-gradient(#1B1120,#1B1120),linear-gradient(110deg,#F2A93F,#E63FA8 50%,#7B3FF2) !important;color:#fff !important;}
    #hm-live-chat-input::placeholder{color:#9A88AA;}
    #hm-live-chat-send{background:radial-gradient(circle at 35% 30%,#FFE7A0,#F2B33D 55%,#B9741A) !important;box-shadow:0 4px 16px rgba(242,179,61,.45) !important;color:#3A1D08 !important;}
    #hm-live-tip-row input{background:#1B1120 !important;color:#fff !important;border-color:rgba(255,255,255,.15) !important;}
    /* messages : pseudo + heure + bulle */
    #hm-live-chat-list .lc-msg{display:block;padding:5px 0;font-size:13.5px;line-height:1.45;}
    .lc-who{margin-right:6px;}
    .lc-who{display:inline-flex;align-items:center;gap:5px;}
    .lc-name{color:#FFFFFF;font-weight:800;}
    .lc-name.me{color:#C58BFF;}
    .lc-time{color:#8E7D9E;font-size:11px;font-weight:600;}
    .lc-bubble{display:inline;color:#F3EAF8;word-break:break-word;}
    .lc-arrows{position:absolute;right:8px;z-index:6;display:none;flex-direction:column;gap:6px;}
    .lc-arrows button{width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(30,16,36,.88);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35);backdrop-filter:blur(4px);transition:opacity .2s;}
    .lc-arrows button:disabled{opacity:.3;cursor:default;}
    .lc-arrows button.new{background:linear-gradient(135deg,#FF4FB0,#9B3FE0);border-color:transparent;box-shadow:0 0 14px rgba(255,79,176,.7);}
    #hm-live-chat-list.lc-has-arrows{padding-right:48px !important;}
    .lc-dots{background:none;border:none;color:#A795B6;padding:0 2px;cursor:pointer;opacity:.7;display:inline-flex;}
    /* tips */
    .lc-tiprow{padding:4px 0;}
    .lc-tip{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:7px 12px;border-radius:14px;font-size:12.5px;color:#FFF3D6;background:linear-gradient(90deg,rgba(70,44,10,.55),rgba(50,16,40,.7));border:1px solid rgba(255,211,77,.45);}
    .lc-tipamt{color:#FFD34D;}
    .lc-tiplabel{color:#FFC1E3;}
    /* messages HoneymoonCherry : pleine largeur, peu hauts */
    #hm-live-chat-list .hm-cherry-chat{margin:4px 0;padding:5px 11px;font-size:12px;line-height:1.3;border-radius:12px;align-items:center;}
    #hm-live-chat-list .hm-wb-card{margin:5px 0;padding:6px 11px;border-radius:14px;gap:8px;}
    #hm-live-chat-list .hm-cherry-strip{padding:4px 10px;border-radius:10px;}
    /* Tip Menu épinglé (façon Stripchat, sombre) */
    #hm-live-tm-pin{flex-shrink:0;margin:8px 10px 0;background:linear-gradient(180deg,#22132A,#1A0E20);border:1px solid rgba(255,255,255,.08);border-radius:16px;font-size:13px;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.35);overflow:hidden;}
    .tm-pin-head{display:flex;align-items:center;gap:8px;padding:8px 12px;cursor:pointer;}
    .tm-pin-head b{flex:1;font-size:13.5px;}
    .tm-pin-head .ic, .tm-pin-row .ic{display:inline-flex;}
    .tm-pin-all{border:none;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:800;color:#fff;background:linear-gradient(100deg,#9B3FE0,#C04BEA);cursor:pointer;white-space:nowrap;box-shadow:0 3px 12px rgba(155,63,224,.45);}
    .tm-pin-chev{transition:transform .2s;color:#9A88AA;font-size:10px;}
    #hm-live-tm-pin.closed .tm-pin-chev{transform:rotate(-90deg);}
    #hm-live-tm-pin.closed .tm-pin-rows{display:none;}
    .tm-pin-row{display:flex;align-items:center;gap:9px;width:100%;background:none;border:none;border-top:1px solid rgba(255,255,255,.06);padding:7px 12px;text-align:left;cursor:pointer;color:#fff;font-size:13px;}
    .tm-pin-row:hover{background:rgba(255,255,255,.04);}
    .tm-pin-row span.l{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;}
    .tm-pin-row span.gl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;white-space:normal;}
    .tm-pin-row span.g{display:inline-flex;align-items:center;gap:5px;white-space:nowrap;}
    .tm-pin-row span.dot{color:#9A88AA;}
    .tm-pin-row span.p{display:inline-flex;align-items:center;gap:4px;color:#E6D3FF;font-weight:800;white-space:nowrap;}
    .tm-pin-row span.p i{font-style:normal;color:#9A88AA;margin-left:2px;}
    .tm-pin-row.games span.p{color:#fff;background:linear-gradient(100deg,#FF4FB0,#C04BEA);border-radius:999px;padding:5px 14px;box-shadow:0 3px 12px rgba(255,79,176,.45);}
  `;
  document.head.appendChild(st);
}
/* Icônes SVG (pièce, cible) et icône d'une action du Tip Menu (« svg:clé » ou emoji) */
function hmCoinIco(s){ return typeof hmGameIconSvg === 'function' ? hmGameIconSvg('coin', s || 16) : HM_ICON_COIN; }
function hmTargetIco(){ return `<svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#FF4FB0" stroke-width="2.4"/><circle cx="12" cy="12" r="6" fill="none" stroke="#FFD34D" stroke-width="2.4"/><circle cx="12" cy="12" r="2.4" fill="#FF4FB0"/></svg>`; }
function hmTmIcon(v, s){
  v = String(v || '');
  if(v.startsWith('svg:') && typeof hmGameIconSvg === 'function') return hmGameIconSvg(v.slice(4), s || 20);
  return escText(v);
}
/* ----- v23 : bouton chat CLAIR / SOMBRE (mémorisé sur l'appareil).
   Le clair garde le même esprit « club » : accents roses, violets et dorés,
   bulles et néons ; seul le fond devient lumineux. Les jeux restent en scène sombre. ----- */
const HM_ICON_SUN = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
const HM_ICON_MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
function hmLiveTheme(){ try{ return localStorage.getItem('hm_live_theme') || 'dark'; }catch(e){ return 'dark'; } }
function hmLiveApplyTheme(th, save){
  if(save){ try{ localStorage.setItem('hm_live_theme', th); }catch(e){} }
  const box = document.getElementById('hm-live-backdrop');
  if(box) box.setAttribute('data-lt', th);
  const b = document.getElementById('hm-live-theme-btn');
  if(b){ b.innerHTML = th === 'light' ? HM_ICON_MOON : HM_ICON_SUN; b.style.color = th === 'light' ? '#C58BFF' : '#FFD34D'; }
}
function hmLiveLightStyle(){
  if(document.getElementById('hm-live-light-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-live-light-style';
  const L = '#hm-live-backdrop[data-lt="light"]';
  st.textContent = `
    ${L} #hm-live-chat-col{background:#FFF7FB;}
    ${L} #hm-live-chat-list{background:radial-gradient(120% 80% at 50% 0%,#FFFFFF 0%,#FFF4FA 55%,#F8EEFF 100%) !important;color:#2C1530;}
    ${L} #hm-live-status{color:#8A6E98 !important;background:#FFF7FB;}
    ${L} #hm-live-chat-row, ${L} #hm-live-tip-row{background:#FFF7FB !important;border-top:1px solid #F1DDEB !important;}
    ${L} #hm-live-chat-input{background-color:#FFFFFF !important;background-image:linear-gradient(#FFFFFF,#FFFFFF),linear-gradient(110deg,#F2A93F,#E63FA8 50%,#7B3FF2) !important;color:#2C1530 !important;}
    ${L} #hm-live-chat-input::placeholder{color:#A890B5;}
    ${L} #hm-live-tip-row input{background:#fff !important;color:#2C1530 !important;border-color:#EBCDE0 !important;}
    ${L} #hm-live-menu-col{background:linear-gradient(180deg,#FBF1FF,#F6E7FB) !important;border-right:1px solid #EFD9F2;}
    ${L} #hm-live-menu-col .hm-rail-icon{color:#B03FC8 !important;}
    ${L} #hm-live-menu-col .hm-rail-label{color:#7C4A92 !important;}
    ${L} #hm-live-icon-games .hm-rail-icon{color:#D4268F !important;}
    ${L} #hm-live-icon-games .hm-rail-label{color:#D4268F !important;text-shadow:0 0 6px rgba(230,63,168,.35);}
    ${L} #hm-live-menu-col span[id$="count"]{color:#2C1530 !important;}
    ${L} .lc-name{color:#2C1530;}
    ${L} .lc-name.me{color:#8E2BD8;}
    ${L} .lc-time{color:#A08AAE;}
    ${L} .lc-bubble{color:#3A1838;}
    ${L} .lc-arrows button{background:rgba(255,255,255,.92);color:#8E2BD8;border-color:#EBCDE0;}
    ${L} .lc-dots{color:#B79AC4;}
    ${L} .lc-tip{color:#4A2A10;background:linear-gradient(90deg,#FFF3D2,#FFE3F1);border:1px solid #F2C35A;box-shadow:0 0 10px rgba(242,179,61,.18);}
    ${L} .lc-tipamt{color:#C2187E;}
    ${L} .lc-tiplabel{color:#8E2BD8;}
    ${L} .hg-chat.win{color:#2C1530;background:linear-gradient(90deg,#FFE6F3,#F3E6FF);border:1px solid #FF4FB0;box-shadow:0 0 12px rgba(255,79,176,.2);}
    ${L} .hg-chat.win .hg-arrow{color:#C2187E;}
    ${L} .hg-botrow-head span{color:#A08AAE;}
    ${L} .hg-botpill{background:linear-gradient(100deg,#FFFFFF,#FCEBFF);border:1px solid #F3C6E4;}
    ${L} #hm-live-tm-pin{background:linear-gradient(180deg,#FFFFFF,#FFF4FB);border:1px solid #F1D3E6;color:#2C1530;box-shadow:0 6px 18px rgba(230,63,168,.12);}
    ${L} .tm-pin-row{color:#2C1530;border-top-color:#F6E2EE;}
    ${L} .tm-pin-row:hover{background:#FFF0F8;}
    ${L} .tm-pin-row span.p{color:#7B2FD0;}
    ${L} .tm-pin-row.games span.p{color:#fff;}
    ${L} .tm-pin-row span.dot, ${L} .tm-pin-chev, ${L} .tm-pin-row span.p i{color:#B79AC4;}
  `;
  document.head.appendChild(st);
}
/* ----- v24 : flèches ▲▼ pour faire défiler le chat (sans chevaucher le texte :
   une marge est réservée à droite quand elles sont visibles). ----- */
function hmLiveChatArrows(){
  const col = document.getElementById('hm-live-chat-col'), list = document.getElementById('hm-live-chat-list');
  if(!col || !list || document.getElementById('hm-lc-arrows')) return;
  const box = document.createElement('div');
  box.id = 'hm-lc-arrows';
  box.className = 'lc-arrows';
  const chev = (d) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  box.innerHTML = `<button type="button" data-d="-1" aria-label="up">${chev('M6 15l6-6 6 6')}</button><button type="button" data-d="1" aria-label="down">${chev('M6 9l6 6 6-6')}</button>`;
  col.appendChild(box);
  const [up, down] = box.querySelectorAll('button');
  const place = () => {
    const scrollable = list.scrollHeight > list.clientHeight + 4;
    box.style.display = scrollable ? 'flex' : 'none';
    list.classList.toggle('lc-has-arrows', scrollable);
    box.style.top = (list.offsetTop + 8) + 'px';
    up.disabled = list.scrollTop < 4;
    const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 4;
    down.disabled = atBottom;
    if(atBottom) down.classList.remove('new');
  };
  box.querySelectorAll('button').forEach(b => b.onclick = () => list.scrollBy({ top: Number(b.dataset.d) * list.clientHeight * 0.7, behavior: 'smooth' }));
  list.addEventListener('scroll', place);
  // nouveau message pendant qu'on lit plus haut → la flèche ▼ s'allume
  new MutationObserver(() => { const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 80; if(!atBottom) down.classList.add('new'); place(); }).observe(list, { childList: true });
  if(window.ResizeObserver) new ResizeObserver(place).observe(list);
  window.addEventListener('resize', place);
  setInterval(() => { if(document.getElementById('hm-live-backdrop') && document.getElementById('hm-live-backdrop').style.display !== 'none') place(); }, 1500);
}
async function hmLiveRenderTipPin(creatorId, mode, room, displayName){
  const box = document.getElementById('hm-live-tm-pin');
  if(!box) return;
  const items = await getLiveTipMenu(creatorId);
  let games = null;
  if(typeof hmGamesLoad === 'function'){ const g = await hmGamesLoad(creatorId); games = ['wheel', 'dice'].filter(k => g[k].on).map(k => ({ k, price: g[k].price })); }
  if(!items.length && !(games && games.length) && mode !== 'creator'){ box.style.display = 'none'; return; }
  let closed = false;
  try{ const v = localStorage.getItem('hm_tm_pin_closed'); closed = v === null ? window.innerHeight < 760 : v === '1'; }catch(e){ closed = window.innerHeight < 760; } // petit écran : replié par défaut
  box.classList.toggle('closed', closed);
  const shown = items.slice(0, 3);
  box.innerHTML = `
    <div class="tm-pin-head"><span class="tm-pin-chev">▼</span><span class="ic">${hmTargetIco()}</span><b>${tr('Décide de l’activité', 'Decide the action')}</b>
      <button type="button" class="tm-pin-all">${mode === 'creator' ? tr('Modifier', 'Edit') : tr('Tout voir', 'See all') + (items.length ? ` (${items.length})` : '')} ›</button></div>
    <div class="tm-pin-rows">
      ${shown.map((it, i) => `<button type="button" class="tm-pin-row" data-i="${i}">${it.emoji ? `<span class="ic">${hmTmIcon(it.emoji, 20)}</span>` : ''}<span class="l">${escText(it.label || '')}</span><span class="p">${Number(it.price) || 0} ${hmCoinIco(16)} <i>›</i></span></button>`).join('')}
      ${!shown.length && mode === 'creator' ? `<div class="tm-pin-row" style="cursor:default;color:#9C7B66;">${tr('Ton Tip Menu est vide — clique sur « Modifier ».', 'Your Tip Menu is empty — click “Edit”.')}</div>` : ''}
      ${games && games.length ? `<button type="button" class="tm-pin-row games"><span class="l gl">${games.map(g => `<span class="g">${typeof hmGameIconSvg === 'function' ? hmGameIconSvg(g.k === 'dice' ? 'dice' : 'wheel', 20) : ''} ${g.k === 'dice' ? tr('Le Dé', 'Dice') : tr('La Roue', 'Wheel')} - ${g.price} ${hmCoinIco(15)}</span>`).join('<span class="dot">•</span>')}</span><span class="p">${mode === 'creator' ? tr('Régler', 'Set up') : tr('Jouer', 'Play')} ›</span></button>` : ''}
    </div>`;
  box.style.display = 'block';
  box.querySelector('.tm-pin-head').onclick = (e) => {
    if(e.target.closest('.tm-pin-all')) return;
    const c = !box.classList.contains('closed');
    box.classList.toggle('closed', c);
    try{ localStorage.setItem('hm_tm_pin_closed', c ? '1' : '0'); }catch(err){}
  };
  box.querySelector('.tm-pin-all').onclick = () => {
    if(mode === 'creator') return openLiveTipMenuEditor(creatorId);
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('tip'); return; }
    openLiveTipMenuViewer(room, displayName, creatorId);
  };
  box.querySelectorAll('.tm-pin-row[data-i]').forEach(b => b.onclick = async () => {
    if(mode === 'creator') return openLiveTipMenuEditor(creatorId);
    const it = shown[+b.dataset.i];
    b.disabled = true;
    await sendLiveTip(room, displayName, creatorId, it.price, it.label);
    b.disabled = false;
  });
  const gb = box.querySelector('.tm-pin-row.games');
  if(gb) gb.onclick = () => {
    if(mode === 'creator'){ if(typeof hmGamesOpenEditorModal === 'function') hmGamesOpenEditorModal(creatorId); return; }
    if(typeof hmGamesOpenViewer === 'function') hmGamesOpenViewer();
  };
}
/* Palette d'emojis pour le Tip Menu : la créatrice choisit un emoji… ou aucun. */
const HM_TM_ICONS = ['peach', 'cherries', 'eggplant', 'banana', 'strawberry', 'melon', 'watermelon', 'grapes', 'coconut', 'lemon', 'honey', 'chili', 'drop', 'drops', 'wave', 'ice', 'star', 'sparkle', 'flower', 'rose', 'heart', 'gem', 'gift', 'coin'];
function hmLiveEmojiPicker(anchor, onPick){
  document.querySelectorAll('.hm-tm-emo').forEach(n => n.remove());
  const r = anchor.getBoundingClientRect();
  const p = document.createElement('div');
  p.className = 'hm-tm-emo';
  p.style.cssText = `position:fixed;z-index:10080;left:${Math.max(8, Math.min(r.left, window.innerWidth - 268))}px;top:${Math.max(8, Math.min(r.bottom + 6, window.innerHeight - 230))}px;width:260px;background:linear-gradient(180deg,#22132A,#1A0E20);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:8px;box-shadow:0 10px 30px rgba(0,0,0,.5);display:grid;grid-template-columns:repeat(8,1fr);gap:2px;`;
  p.innerHTML = HM_TM_ICONS.map(k => `<button type="button" data-e="svg:${k}" style="background:none;border:none;padding:5px 0;cursor:pointer;border-radius:8px;display:flex;justify-content:center;">${hmTmIcon('svg:' + k, 26)}</button>`).join('')
    + `<button type="button" data-e="" style="grid-column:1/-1;margin-top:4px;background:#17171B;border:1px solid #44444d;color:#F0EAF7;border-radius:10px;padding:7px;font-size:12.5px;font-weight:700;cursor:pointer;">🚫 ${tr('Aucune icône', 'No icon')}</button>`;
  document.body.appendChild(p);
  p.querySelectorAll('[data-e]').forEach(b => b.onclick = (ev) => { ev.stopPropagation(); p.remove(); onPick(b.dataset.e); });
  setTimeout(() => { const off = (e) => { if(!p.contains(e.target)){ p.remove(); document.removeEventListener('click', off, true); } }; document.addEventListener('click', off, true); }, 0);
}

/* ----- Bannières animées du chat live, configurables par la créatrice, même
   sans spectateur connecté : profiles/{creatorId}.liveChatBanner = { type, text,
   active }. 4 types : welcome (glisse une fois à l'ouverture), goal (mise en
   avant façon objectif), greeting (défilement continu), plain (statique). ----- */
async function getLiveChatBanner(creatorId){
  try{
    const doc = await memberDb.collection('profiles').doc(creatorId).get();
    return (doc.exists && doc.data().liveChatBanner) || null;
  }catch(e){ console.error('getLiveChatBanner error', e); return null; }
}
async function saveLiveChatBanner(creatorId, config){
  try{ await db.collection('profiles').doc(creatorId).set({ liveChatBanner: config }, { merge: true }); }
  catch(e){ console.error('saveLiveChatBanner error', e); toast(tr('Erreur de sauvegarde.', 'Save error.')); }
}
async function renderLiveChatBannerDisplay(creatorId){
  const cfg = await getLiveChatBanner(creatorId);
  applyLiveChatBannerConfig(cfg);
}
function applyLiveChatBannerConfig(cfg){
  const list = document.getElementById('hm-live-chat-list');
  if(!list) return;
  let el = document.getElementById('hm-live-banner-in-chat');
  if(!cfg || !cfg.active || !cfg.text){ if(el) el.remove(); return; }
  const c = HM_LIVE_COLORS;
  if(!el){
    el = document.createElement('div');
    el.id = 'hm-live-banner-in-chat';
    el.style.cssText = 'margin-bottom:12px;flex-shrink:0;overflow:hidden;';
    list.insertBefore(el, list.firstChild); // épinglée en haut du fil, avant les messages
  }
  el.style.cssText = 'margin-bottom:12px;flex-shrink:0;overflow:hidden;';
  if(cfg.type === 'greeting'){
    el.style.cssText += 'border-radius:12px;background:' + c.cocoa + ';padding:9px 0;';
    el.innerHTML = `<div style="white-space:nowrap;overflow:hidden;"><span style="display:inline-block;padding-left:100%;color:${c.gold};font-size:12.5px;font-weight:700;animation:hmLiveBannerScroll 14s linear infinite;">${escText(cfg.text)}</span></div>`;
  } else if(cfg.type === 'welcome'){
    el.style.cssText += `border-radius:12px;background:${c.white};border:1px solid ${c.gold};padding:10px 14px;color:${c.cocoa};font-size:12.5px;font-weight:600;text-align:center;transform:translateY(-12px);opacity:0;animation:hmLiveBannerSlideIn .5s ease forwards;`;
    el.textContent = cfg.text;
  } else if(cfg.type === 'goal'){
    el.style.cssText += `border-radius:12px;background:${c.gold};padding:10px 14px;color:#fff;font-size:12.5px;font-weight:700;text-align:center;`;
    el.textContent = cfg.text;
  } else {
    el.style.cssText += `border-radius:12px;background:${c.white};border:1px solid ${c.creamBorder};padding:10px 14px;color:${c.cocoa};font-size:12.5px;text-align:center;`;
    el.textContent = cfg.text;
  }
  if(!document.getElementById('hm-live-banner-keyframes')){
    const style = document.createElement('style');
    style.id = 'hm-live-banner-keyframes';
    style.textContent = `
      @keyframes hmLiveBannerScroll{ 0%{ transform:translateX(0); } 100%{ transform:translateX(-100%); } }
      @keyframes hmLiveBannerSlideIn{ to{ transform:translateY(0); opacity:1; } }
    `;
    document.head.appendChild(style);
  }
}
function openLiveChatBannerEditor(creatorId, presetType){
  const d = HM_DARK;
  document.querySelectorAll('.live-banner-editor-backdrop').forEach(p => p.remove());
  const backdrop = document.createElement('div');
  backdrop.className = 'live-banner-editor-backdrop';
  backdrop.style.cssText = `position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;`;
  const types = [
    { key: 'welcome', label: tr('Accueil (glisse)', 'Welcome (slide)') },
    { key: 'goal', label: tr('Objectif', 'Goal') },
    { key: 'greeting', label: tr('Bienvenue (défile)', 'Greeting (scroll)') },
    { key: 'plain', label: tr('Statique', 'Plain') }
  ];
  const typeIcons = {
    welcome: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    goal: HM_ICON_GOAL,
    greeting: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
    plain: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`
  };
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px;max-height:74vh;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span style="font-weight:800;font-size:15px;color:${d.text};display:flex;align-items:center;gap:6px;">${hmIconChip(HM_ICON_PALETTE, 24)}${tr('Bannière du chat', 'Chat banner')}</span>
        <button type="button" id="banner-editor-close" style="background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
      <div id="banner-type-row" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
        ${types.map(t => `<button type="button" class="banner-type-btn" data-type="${t.key}" style="display:flex;align-items:center;gap:5px;background:${d.card};border:1px solid ${d.border};border-radius:14px;padding:8px 12px;font-size:11.5px;font-weight:700;color:${d.text};cursor:pointer;">${typeIcons[t.key]}${t.label}</button>`).join('')}
      </div>
      <textarea id="banner-text-input" maxlength="120" placeholder="${tr('Texte de la bannière…', 'Banner text…')}" style="width:100%;min-height:70px;background:${d.card};border:1px solid ${d.border};border-radius:12px;padding:10px;font-size:13px;color:${d.text};margin-bottom:12px;resize:vertical;"></textarea>
      <div id="banner-goal-amount-wrap" style="display:none;margin-bottom:12px;">
        <label style="display:block;font-size:11.5px;color:${d.textMuted};margin-bottom:6px;">${tr('Montant de l\'objectif (en tokens, max 5000)', 'Goal amount (in tokens, max 5000)')}</label>
        <input type="number" id="banner-goal-amount-input" min="1" max="5000" placeholder="500" style="width:100%;background:${d.card};border:1px solid ${d.border};border-radius:12px;padding:10px;font-size:13px;color:${d.text};">
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:${d.text};margin-bottom:14px;">
        <input type="checkbox" id="banner-active-checkbox"> ${tr('Bannière active', 'Banner active')}
      </label>
      <button type="button" id="banner-save-btn" style="background:${d.accent};color:#fff;border:none;border-radius:16px;padding:12px;font-size:13px;font-weight:700;cursor:pointer;">${tr('Enregistrer', 'Save')}</button>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('banner-editor-close').onclick = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  let selectedType = 'welcome';
  const typeBtns = backdrop.querySelectorAll('.banner-type-btn');
  const goalAmountWrap = document.getElementById('banner-goal-amount-wrap');
  const selectType = (key) => {
    selectedType = key;
    typeBtns.forEach(b => {
      const active = b.dataset.type === key;
      b.style.background = active ? d.accent : d.card;
      b.style.color = '#fff';
      if(!active) b.style.color = d.text;
    });
    goalAmountWrap.style.display = key === 'goal' ? 'block' : 'none';
  };
  document.getElementById('banner-goal-amount-input').value = hmLiveGoalState.amount || '';
  typeBtns.forEach(b => b.onclick = () => selectType(b.dataset.type));
  getLiveChatBanner(creatorId).then(cfg => {
    if(presetType){
      selectType(presetType);
      if(cfg){
        document.getElementById('banner-text-input').value = cfg.text || '';
        document.getElementById('banner-active-checkbox').checked = !!cfg.active;
      }
    } else if(cfg){
      selectType(cfg.type || 'welcome');
      document.getElementById('banner-text-input').value = cfg.text || '';
      document.getElementById('banner-active-checkbox').checked = !!cfg.active;
    } else {
      selectType('welcome');
    }
  });
  document.getElementById('banner-save-btn').onclick = async () => {
    const text = document.getElementById('banner-text-input').value.trim();
    const active = document.getElementById('banner-active-checkbox').checked;
    const config = { type: selectedType, text, active };
    // Le type "Objectif" pilote aussi le vrai montant suivi (barre de
    // progression, badge du rail) — plus besoin du popup séparé d'avant.
    if(selectedType === 'goal'){
      const n = parseInt(document.getElementById('banner-goal-amount-input').value, 10);
      if(!isNaN(n) && n > 0){
        hmLiveGoalState = { amount: Math.min(5000, n), progress: hmLiveGoalState.progress };
        renderLiveGoalBar();
        if(hmLiveRoom){
          try{
            const goalPayload = new TextEncoder().encode(JSON.stringify({ type: 'goal_set', amount: hmLiveGoalState.amount }));
            hmLiveRoom.localParticipant.publishData(goalPayload, { reliable: true });
          }catch(e){ console.error('goal broadcast error', e); }
        }
      }
    }
    await saveLiveChatBanner(creatorId, config);
    toast(tr('Bannière enregistrée.', 'Banner saved.'));
    backdrop.remove();
    renderLiveChatBannerDisplay(creatorId);
    // Diffusion en direct : sans ça, les spectateurs déjà connectés ne verraient
    // le changement qu'en rouvrant le live (la lecture Firestore ne se fait
    // qu'une fois, à la connexion) — même logique que goal_set/title_set.
    if(hmLiveRoom){
      try{
        const payload = new TextEncoder().encode(JSON.stringify({ type: 'banner_set', config }));
        hmLiveRoom.localParticipant.publishData(payload, { reliable: true });
      }catch(e){ console.error('banner broadcast error', e); }
    }
  };
}

/* ----- Messages automatiques (chatbot) de la créatrice : une liste de messages
   prêts à l'emploi (avec emoji), envoyés en un tap dans le chat public sous un
   nom "bot" distinct, pour animer le chat même sans spectateur actif. Stockés
   dans profiles/{creatorId}.chatbotMessages. ----- */
async function getChatbotMessages(creatorId){
  try{
    const doc = await memberDb.collection('profiles').doc(creatorId).get();
    return (doc.exists && Array.isArray(doc.data().chatbotMessages)) ? doc.data().chatbotMessages : [];
  }catch(e){ console.error('getChatbotMessages error', e); return []; }
}
async function saveChatbotMessages(creatorId, list){
  try{ await db.collection('profiles').doc(creatorId).set({ chatbotMessages: list }, { merge: true }); }
  catch(e){ console.error('saveChatbotMessages error', e); toast(tr('Erreur de sauvegarde.', 'Save error.')); }
}
function sendChatbotMessageToLive(room, text){
  const botName = tr('🍒 HoneymoonBot', '🍒 HoneymoonBot');
  appendLiveChatMessage(botName, text, false);
  try{
    const payload = new TextEncoder().encode(JSON.stringify({ type: 'chat', name: botName, text }));
    room.localParticipant.publishData(payload, { reliable: true });
  }catch(e){ console.error('chatbot send error', e); }
}
function openLiveChatbotEditor(creatorId, room){
  const d = HM_DARK;
  document.querySelectorAll('.live-chatbot-editor-backdrop').forEach(p => p.remove());
  const backdrop = document.createElement('div');
  backdrop.className = 'live-chatbot-editor-backdrop';
  backdrop.style.cssText = `position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;`;
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px;max-height:78vh;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-weight:800;font-size:15px;color:${d.text};display:flex;align-items:center;gap:6px;">${hmIconChip(HM_ICON_ROBOT, 24)}${tr('Messages automatiques', 'Auto messages')}</span>
        <button type="button" id="chatbot-editor-close" style="background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
      <p style="color:${d.textMuted};font-size:11.5px;line-height:1.5;margin:0 0 12px;">${tr('Prépare des messages (avec emoji) à envoyer en un tap pour animer ton chat, même sans spectateur.', 'Prepare messages (with emoji) to send with one tap to animate your chat, even without viewers.')}</p>
      <div id="chatbot-editor-list" style="overflow-y:auto;margin-bottom:12px;"></div>
      <button type="button" id="chatbot-add-btn" style="background:${d.card};border:1px dashed ${d.border};border-radius:14px;padding:11px;font-size:12.5px;font-weight:700;color:${d.text};cursor:pointer;margin-bottom:10px;">+ ${tr('Ajouter un message', 'Add a message')}</button>
      <button type="button" id="chatbot-save-btn" style="background:${d.accent};color:#fff;border:none;border-radius:16px;padding:12px;font-size:13px;font-weight:700;cursor:pointer;">${tr('Enregistrer', 'Save')}</button>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('chatbot-editor-close').onclick = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  const listEl = document.getElementById('chatbot-editor-list');
  let items = [];
  const renderRows = () => {
    listEl.innerHTML = items.map((text, i) => `
      <div style="display:flex;align-items:center;gap:6px;background:${d.card};border:1px solid ${d.border};border-radius:12px;padding:8px;margin-bottom:8px;">
        <input type="text" class="cb-text" data-idx="${i}" maxlength="200" value="${escAttr(text)}" placeholder="${tr('Ton message…', 'Your message…')}" style="flex:1;min-width:0;background:${d.bg};border:1px solid ${d.border};border-radius:8px;padding:6px 8px;font-size:12.5px;color:${d.text};">
        <button type="button" class="cb-send" data-idx="${i}" title="${tr('Envoyer maintenant', 'Send now')}" style="background:${d.accent};border:none;color:#fff;border-radius:8px;width:30px;height:30px;flex-shrink:0;cursor:pointer;">${HM_ICON_SEND}</button>
        <button type="button" class="cb-remove" data-idx="${i}" style="background:none;border:none;color:${d.textMuted};display:flex;cursor:pointer;">${HM_ICON_CLOSE}</button>
      </div>
    `).join('');
    listEl.querySelectorAll('.cb-text').forEach(el => el.oninput = () => { items[+el.dataset.idx] = el.value; });
    listEl.querySelectorAll('.cb-remove').forEach(el => el.onclick = () => { items.splice(+el.dataset.idx, 1); renderRows(); });
    listEl.querySelectorAll('.cb-send').forEach(el => el.onclick = () => {
      const text = items[+el.dataset.idx];
      if(text && text.trim()) sendChatbotMessageToLive(room, text.trim());
    });
  };
  getChatbotMessages(creatorId).then(loaded => { items = [...loaded]; renderRows(); });
  document.getElementById('chatbot-add-btn').onclick = () => { items.push(''); renderRows(); };
  document.getElementById('chatbot-save-btn').onclick = async () => {
    const clean = items.filter(t => t && t.trim());
    await saveChatbotMessages(creatorId, clean);
    toast(tr('Messages enregistrés.', 'Messages saved.'));
    backdrop.remove();
  };
}

/* ----- Côté créatrice : définit l'objectif de tips avant/au démarrage du live
   et le diffuse à toutes les personnes déjà connectées (et à celles qui se
   connecteront ensuite via l'affichage local dès réception). */
function wireLiveGoalForCreator(room, creatorId){
  hmLiveGoalState = { amount: 50, progress: 0 };
  renderLiveGoalBar();
  const inlineBtn = document.getElementById('hm-live-goal-inline-btn');
  const broadcastGoal = () => {
    try{
      const payload = new TextEncoder().encode(JSON.stringify({ type: 'goal_set', amount: hmLiveGoalState.amount }));
      room.localParticipant.publishData(payload, { reliable: true });
    }catch(e){ console.error('goal broadcast error', e); }
  };
  // Le réglage de l'objectif se fait désormais depuis la bannière (l'un des 4
  // types) — plus besoin d'un popup à part pour ça, tap sur l'icône ouvre
  // directement l'éditeur de bannière avec l'onglet Objectif présélectionné.
  if(inlineBtn) inlineBtn.onclick = () => openLiveChatBannerEditor(creatorId, 'goal');
  broadcastGoal();
}

/* ----- Liste des spectateurs présents dans le live, via les événements LiveKit
   (pas de backend nécessaire). Les identités des invités anonymes ne portent pas
   de nom lisible (le token viewer n'en fournit pas) — affichées telles quelles ;
   la créatrice, elle, a un vrai nom car son token le contient.
   Le chiffre à côté de chaque nom est le total de tips donnés PENDANT CE LIVE
   (hmLiveTipTotals) — cohérent avec les badges déjà affichés dans le chat. ----- */
let hmLiveViewerNames = [];
const HM_TIER_COLORS = [ { min: 200, color: '#D4AF37' }, { min: 100, color: '#B0B0B8' }, { min: 30, color: '#C9974B' }, { min: 0, color: '#8A8078' } ];
function tierColorFor(amount){
  return (HM_TIER_COLORS.find(t => amount >= t.min) || HM_TIER_COLORS[HM_TIER_COLORS.length - 1]).color;
}
/* ----- Titre du live, éditable par la créatrice (crayon visible seulement pour
   elle), révélé au toucher de la vidéo pour tout le monde. Stocké dans
   profiles/{creatorId}.liveTitle. Diffusé en direct via LiveKit Data Channels
   pour une mise à jour immédiate côté spectateurs déjà connectés. ----- */
async function wireLiveTitle(creatorId, isCreator, room){
  const overlay = document.getElementById('hm-live-title-overlay');
  const textEl = document.getElementById('hm-live-title-text');
  const editBtn = document.getElementById('hm-live-title-edit-btn');
  const applyTitle = (title) => {
    overlay.dataset.text = title || '';
    textEl.textContent = title || '';
  };
  try{
    const doc = await memberDb.collection('profiles').doc(creatorId).get();
    applyTitle(doc.exists ? doc.data().liveTitle : '');
  }catch(e){ console.error('wireLiveTitle load error', e); }
  if(isCreator){
    editBtn.style.display = 'block';
    editBtn.onclick = (e) => {
      e.stopPropagation();
      const current = overlay.dataset.text || '';
      const input = window.prompt(tr('Titre du live :', 'Live title:'), current);
      if(input === null) return;
      applyTitle(input.trim());
      db.collection('profiles').doc(creatorId).set({ liveTitle: input.trim() }, { merge: true }).catch(e2 => console.error('save live title error', e2));
      try{
        const payload = new TextEncoder().encode(JSON.stringify({ type: 'title_set', title: input.trim() }));
        room.localParticipant.publishData(payload, { reliable: true });
      }catch(e2){ console.error('title broadcast error', e2); }
      overlay.style.display = 'flex';
    };
  }
}

function renderLiveViewerList(){
  const btn = document.getElementById('hm-live-icon-stats');
  if(btn) btn.onclick = () => openLiveStatsPanel();
  const topCount = document.getElementById('hm-live-viewer-count');
  if(topCount){
    topCount.style.display = 'inline-flex';
    const num = topCount.querySelector('span:last-child');
    if(num) num.textContent = hmLiveViewerNames.length;
  }
}
function refreshLiveViewerList(room){
  hmLiveViewerNames = [];
  const collect = () => {
    hmLiveViewerNames = Array.from(room.remoteParticipants ? room.remoteParticipants.values() : [])
      .map(p => p.name || p.identity || '?');
    renderLiveViewerList();
  };
  collect();
  room.on(window.LivekitClient.RoomEvent.ParticipantConnected, collect);
  room.on(window.LivekitClient.RoomEvent.ParticipantDisconnected, collect);
  // Après une coupure réseau (ping timeout, ICE restart...), LiveKit se
  // reconnecte automatiquement, mais la liste locale des participants peut
  // rester périmée le temps que la resynchro complète arrive — on la
  // rafraîchit explicitement dès que la connexion est rétablie.
  room.on(window.LivekitClient.RoomEvent.Reconnected, collect);
}

/* ----- Panneau combiné (icône 👥) : spectateurs présents + classement des
   tippers, avec deux onglets internes. Le réglage du seuil Roi (créatrice
   uniquement) est accessible depuis l'onglet Spectateurs via un petit bouton. ----- */
let hmStatsPanelCreatorId = null;
let hmStatsPanelIsCreator = false;
function wireLiveStatsIcon(creatorId, isCreator){
  hmStatsPanelCreatorId = creatorId;
  hmStatsPanelIsCreator = isCreator;
}
function renderStatsViewersTab(container){
  const d = HM_DARK;
  const withTokens = hmLiveViewerNames
    .map(n => ({ name: n, amount: hmLiveTipTotals[n] || 0 }))
    .filter(v => v.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  const withoutTokens = hmLiveViewerNames.filter(n => !(hmLiveTipTotals[n] > 0));
  const kingLine = hmCurrentKingName && hmLiveViewerNames.includes(hmCurrentKingName)
    ? `<div style="margin-bottom:10px;font-size:13px;color:${d.text};display:flex;align-items:center;gap:6px;"><span style="color:#E6B84D;">${HM_ICON_CROWN}</span> ${tr('Roi', 'King')} : <b>${escText(hmCurrentKingName)}</b> — ${tipAmountDisplay(hmCurrentKingName, hmLiveTipTotals[hmCurrentKingName] || 0)}</div>`
    : '';
  const kingSettingBtn = hmStatsPanelIsCreator
    ? `<button type="button" id="stats-king-threshold-btn" style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%;background:${d.card};border:1px dashed ${d.border};border-radius:12px;padding:9px;font-size:11.5px;font-weight:700;color:${d.text};cursor:pointer;margin-bottom:8px;">${HM_ICON_CROWN}${tr('Régler le seuil du Roi', 'Set King threshold')}</button>
       <button type="button" id="stats-private-show-btn" style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%;background:${d.card};border:1px dashed ${d.border};border-radius:12px;padding:9px;font-size:11.5px;font-weight:700;color:${d.text};cursor:pointer;margin-bottom:12px;">${HM_ICON_LOCK}${tr('Configurer le show privé', 'Configure private show')}</button>`
    : '';
  // Visible de tout le monde (visiteurs inclus) : à combien de tokens se situe
  // le seuil du Roi, sans dévoiler qui est le tippeur en tête ni son montant
  // exact si celui-ci a demandé la confidentialité (cf. tipAmountDisplay).
  const kingProgressLine = (hmKingThreshold > 0 && !hmCurrentKingName)
    ? `<div style="margin-bottom:10px;font-size:12px;color:${d.textMuted};display:flex;align-items:center;gap:6px;">${HM_ICON_CROWN}${tr('Seuil pour devenir Roi', 'Threshold to become King')} : <b style="color:${d.text};">${hmKingThreshold} ${HM_ICON_COIN}</b></div>`
    : '';
  container.innerHTML = `
    <div style="font-weight:800;font-size:14px;color:${d.text};margin-bottom:10px;display:flex;align-items:center;gap:6px;">${HM_ICON_USERS}${hmLiveViewerNames.length} ${tr('en direct', 'watching now')}</div>
    ${kingLine}
    ${kingProgressLine}
    ${kingSettingBtn}
    <div style="font-size:11.5px;color:${d.textMuted};margin-bottom:12px;">${tr('Membres', 'Members')}: <b style="color:${d.text};">${withTokens.length}</b> · ${tr('Invités', 'Guests')}: <b style="color:${d.text};">${withoutTokens.length}</b></div>
    <div>
      ${withTokens.map(v => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 4px;border-bottom:1px solid ${d.border};">
          <span style="min-width:28px;height:28px;border-radius:14px;background:${d.accent};color:#fff;display:flex;align-items:center;justify-content:center;font-size:${hmLiveTipHidden[v.name] ? '13px' : '11px'};font-weight:800;flex-shrink:0;padding:0 6px;">${hmLiveTipHidden[v.name] ? '🔒' : v.amount}</span>
          <span style="font-size:13px;color:${d.text};flex:1;">${escText(v.name)}</span>
          ${v.name === hmCurrentKingName ? `<span style="color:#E6B84D;">${HM_ICON_CROWN}</span>` : ''}
        </div>
      `).join('')}
      ${hmStatsPanelIsCreator
        ? withoutTokens.map(n => `
            <div style="display:flex;align-items:center;gap:10px;padding:8px 4px;border-bottom:1px solid ${d.border};">
              <span style="font-size:13px;color:${d.textMuted};flex:1;">${escText(n)}</span>
            </div>
          `).join('')
        : (withoutTokens.length ? `<div style="padding:10px 4px;font-size:12px;color:${d.textMuted};">+ ${withoutTokens.length} ${tr('spectateurs sans tokens', 'users without tokens')}</div>` : '')}
      ${!hmLiveViewerNames.length ? `<p style="color:${d.textMuted};font-size:12.5px;text-align:center;padding:20px;">${tr('Personne pour le moment.', 'No one yet.')}</p>` : ''}
    </div>
  `;
  const kingBtn = document.getElementById('stats-king-threshold-btn');
  if(kingBtn) kingBtn.onclick = () => promptSetKingThreshold(hmStatsPanelCreatorId);
  const psBtn = document.getElementById('stats-private-show-btn');
  if(psBtn) psBtn.onclick = () => typeof promptSetPrivateShowSettings === 'function' && promptSetPrivateShowSettings(hmStatsPanelCreatorId);
}
function openLiveStatsPanel(){
  const creatorId = hmStatsPanelCreatorId;
  const d = HM_DARK;
  document.querySelectorAll('.live-stats-panel-backdrop').forEach(p => p.remove());
  const backdrop = document.createElement('div');
  backdrop.className = 'live-stats-panel-backdrop';
  backdrop.style.cssText = `position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;`;
  backdrop.innerHTML = `
    <div style="width:100%;max-width:460px;background:${d.bg};border-radius:20px 20px 0 0;padding:18px;max-height:74vh;display:flex;flex-direction:column;">
      <button type="button" id="stats-panel-close" style="align-self:flex-end;background:none;border:none;display:flex;color:${d.textMuted};cursor:pointer;margin-bottom:4px;">${HM_ICON_CLOSE}</button>
      <div style="display:flex;gap:6px;margin-bottom:14px;">
        <button type="button" class="stats-panel-tab active" data-tab="viewers" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:${d.accent};color:#fff;border:none;border-radius:14px;padding:9px;font-size:12.5px;font-weight:700;cursor:pointer;">${HM_ICON_USERS}${tr('Spectateurs', 'Viewers')}</button>
        <button type="button" class="stats-panel-tab" data-tab="leaderboard" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:${d.card};color:${d.text};border:1px solid ${d.border};border-radius:14px;padding:9px;font-size:12.5px;font-weight:700;cursor:pointer;">${HM_ICON_TROPHY}${tr('Classement', 'Leaderboard')}</button>
      </div>
      <div id="stats-panel-body" style="overflow-y:auto;flex:1;"></div>
    </div>`;
  document.body.appendChild(backdrop);
  document.getElementById('stats-panel-close').onclick = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => { if(e.target === backdrop) backdrop.remove(); });
  const body = document.getElementById('stats-panel-body');
  const tabs = backdrop.querySelectorAll('.stats-panel-tab');
  const showTab = (tab) => {
    tabs.forEach(t => {
      const active = t.dataset.tab === tab;
      t.classList.toggle('active', active);
      t.style.background = active ? d.accent : d.card;
      t.style.color = active ? '#fff' : d.text;
      t.style.border = active ? 'none' : `1px solid ${d.border}`;
    });
    if(tab === 'viewers') renderStatsViewersTab(body);
    else renderLeaderboardInto(body, creatorId);
  };
  tabs.forEach(t => t.onclick = () => showTab(t.dataset.tab));
  showTab('viewers');
}


/* ----- Chat privé intégré au live (bulles façon WhatsApp) : reste dans le
   live au lieu de rediriger vers la messagerie classique — même modèle de
   données (profiles/{creatorId}/conversations/{memberUid}/messages), donc la
   demande/acceptation, le blocage et le mute déjà en place s'appliquent tels
   quels, sans rien changer côté règles Firebase. Côté créatrice, l'accès à
   ses conversations reste géré depuis sa messagerie habituelle (gérer
   plusieurs discussions à la fois dans cette fenêtre compacte serait un
   chantier à part). ----- */
let hmPChatUnsubConv = null;
let hmPChatUnsubMsgs = null;

/* ----- Notifications des DM pendant le live (membre ET créatrice) -----
   Pastille rouge sur l'icône "DM" du rail + petit message à l'écran à chaque
   nouveau message reçu, tant que la conversation n'est pas ouverte. */
let hmLiveDmUnsub = null;
let hmLiveDmLast = 0;
let hmPChatCurrent = null; // { role, memberUid } de la conversation ouverte dans le live
function hmLiveDmSetBadge(n){
  const btn = document.getElementById('hm-live-private-chat-btn');
  if(!btn) return;
  const icon = btn.querySelector('.hm-rail-icon');
  if(!icon) return;
  icon.style.position = 'relative';
  let b = icon.querySelector('.hm-live-dm-badge');
  if(!b){
    b = document.createElement('span');
    b.className = 'hm-live-dm-badge';
    b.style.cssText = 'position:absolute;top:-6px;right:-9px;min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:#E53935;color:#fff;font-size:10px;font-weight:800;line-height:16px;text-align:center;box-shadow:0 0 0 2px #0F0F12;';
    icon.appendChild(b);
  }
  b.textContent = n > 99 ? '99+' : String(n);
  b.style.display = n > 0 ? 'block' : 'none';
}
function hmLiveDmPing(text){
  toast(text);
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    const ac = new AC(); const o = ac.createOscillator(); const g = ac.createGain();
    o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.06;
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.15);
    setTimeout(() => { try{ ac.close(); }catch(_){} }, 400);
  }catch(_){}
}
function hmLiveDmStop(){
  if(hmLiveDmUnsub){ hmLiveDmUnsub(); hmLiveDmUnsub = null; }
  hmLiveDmLast = 0;
  hmLiveDmSetBadge(0);
}
function hmLiveDmPanelOpenFor(role, memberUid){
  const overlay = document.getElementById('hm-live-pchat-overlay');
  return !!(overlay && overlay.style.display !== 'none' && hmPChatCurrent && hmPChatCurrent.role === role && hmPChatCurrent.memberUid === memberUid);
}
// Membre : écoute SA conversation avec la créatrice du live.
function hmLiveDmWatchMember(creatorId, creatorName){
  hmLiveDmStop();
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous) return;
  const uid = memberAuth.currentUser.uid;
  const ref = memberDb.collection('profiles').doc(creatorId).collection('conversations').doc(uid);
  let first = true;
  hmLiveDmUnsub = ref.onSnapshot(doc => {
    const d = doc.exists ? doc.data() : {};
    let n = d.memberUnreadCount || 0;
    if(n > 0 && hmLiveDmPanelOpenFor('member', uid)){
      ref.set({ memberUnreadCount: 0 }, { merge: true }).catch(() => {});
      n = 0;
    }
    if(!first && n > hmLiveDmLast) hmLiveDmPing(`💬 ${tr('Nouveau message de', 'New message from')} ${creatorName || ''}`);
    hmLiveDmLast = n; first = false;
    hmLiveDmSetBadge(n);
  }, e => console.error('live dm watch (member) error', e));
}
// Créatrice : écoute toutes ses conversations non lues.
function hmLiveDmWatchCreator(creatorId){
  hmLiveDmStop();
  const col = db.collection('profiles').doc(creatorId).collection('conversations');
  let first = true;
  hmLiveDmUnsub = col.where('creatorUnreadCount', '>', 0).onSnapshot(snap => {
    let total = 0, lastName = '';
    snap.docs.forEach(docSnap => {
      const d = docSnap.data() || {};
      if(hmLiveDmPanelOpenFor('creator', docSnap.id)){
        docSnap.ref.set({ creatorUnreadCount: 0 }, { merge: true }).catch(() => {});
        return;
      }
      total += d.creatorUnreadCount || 0;
      lastName = d.memberUsername || lastName;
    });
    if(!first && total > hmLiveDmLast) hmLiveDmPing(`💬 ${tr('Nouveau message', 'New message')}${lastName ? ' — ' + lastName : ''}`);
    hmLiveDmLast = total; first = false;
    hmLiveDmSetBadge(total);
  }, e => console.error('live dm watch (creator) error', e));
}
function closeLivePrivateChatPanel(){
  if(hmPChatUnsubConv){ hmPChatUnsubConv(); hmPChatUnsubConv = null; }
  if(hmPChatUnsubMsgs){ hmPChatUnsubMsgs(); hmPChatUnsubMsgs = null; }
  if(hmPChatUnsubList){ hmPChatUnsubList(); hmPChatUnsubList = null; }
  hmPChatCurrent = null;
  const overlay = document.getElementById('hm-live-pchat-overlay');
  if(overlay) overlay.style.display = 'none';
}
function formatPChatTime(date){
  return date.toLocaleTimeString(LANG === 'fr' ? 'fr-FR' : 'en-US', { hour: '2-digit', minute: '2-digit' });
}
function formatPChatDateLabel(date){
  const today = new Date();
  if(date.toDateString() === today.toDateString()) return tr('Aujourd’hui', 'Today');
  return date.toLocaleDateString(LANG === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long' });
}
/* ---------------- SHOW PRIVÉ : déplacé dans privateshow.js (fichier séparé) ---------------- */
async function reportPrivateShowMessage(creatorId, memberUid, authorLabel, text, reason){
  try{
    const uid = (memberAuth && memberAuth.currentUser && memberAuth.currentUser.uid)
      || (auth && auth.currentUser && auth.currentUser.uid) || '';
    await memberDb.collection('content_reports').add({
      type: 'private_show_message', creatorId: creatorId || '', memberUid: memberUid || '',
      authorLabel: authorLabel || '', text: text || '', reason: reason || 'other', reportedBy: uid,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    if(typeof hmTicketFromReport === 'function') hmTicketFromReport({ reason, subject: tr('Message du show privé', 'Private show message'), text: tr('Message signalé : « ', 'Reported message: "') + (text || '') + tr(' »', '"'), target: { name: authorLabel || '' }, context: { type: 'private_show_message', creatorId: creatorId || '', memberUid: memberUid || '', messageText: text || '' } });
    toast(tr('Message signalé.', 'Message reported.'));
  }catch(e){ console.error('reportPrivateShowMessage error', e); toast(tr('Erreur lors du signalement.', 'Error while reporting.')); }
}
function openPChatMessageMenu(anchorBtn, creatorId, memberUid, authorLabel, text){
  document.querySelectorAll('.hm-live-msg-menu').forEach(m => m.remove());
  const rect = anchorBtn.getBoundingClientRect();
  const menu = document.createElement('div');
  menu.className = 'hm-live-msg-menu';
  menu.style.cssText = `position:fixed;top:${rect.bottom + 4}px;left:${Math.max(8, rect.left - 160)}px;width:200px;max-height:260px;overflow-y:auto;background:#fff;border:1px solid #e6d9c8;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.18);z-index:10070;padding:6px;`;
  menu.innerHTML = `
    <div style="padding:6px 8px;font-size:10.5px;font-weight:700;color:#8a7a68;text-transform:uppercase;letter-spacing:.04em;">${tr('Signaler', 'Report')}</div>
    ${HM_REPORT_REASONS.map(r => `<button type="button" class="hm-msg-menu-item" data-reason="${r.key}" style="display:flex;width:100%;text-align:left;background:none;border:none;padding:8px;font-size:12.5px;color:#4a2e22;cursor:pointer;border-radius:8px;">${escText(r.label())}</button>`).join('')}
  `;
  document.body.appendChild(menu);
  menu.querySelectorAll('.hm-msg-menu-item').forEach(btn => {
    btn.onclick = () => { reportPrivateShowMessage(creatorId, memberUid, authorLabel, text, btn.dataset.reason); menu.remove(); };
  });
  setTimeout(() => {
    const dismiss = (e) => { if(!menu.contains(e.target)){ menu.remove(); document.removeEventListener('click', dismiss); } };
    document.addEventListener('click', dismiss);
  }, 0);
}
/* ---------------- SHOW PRIVÉ : déplacé dans privateshow.js (fichier séparé) ---------------- */

/* Fil de discussion (bulles) — commun au membre et à la créatrice. opts:
   { role: 'member'|'creator', dbInst, creatorId, memberUid, otherName, onBack, showPrive } */
function openLivePrivateChatThread(opts){
  const overlay = document.getElementById('hm-live-pchat-overlay');
  const titleEl = document.getElementById('hm-live-pchat-title');
  const convListEl = document.getElementById('hm-live-pchat-convlist');
  const threadEl = document.getElementById('hm-live-pchat-thread');
  const listEl = document.getElementById('hm-live-pchat-messages');
  const bannerEl = document.getElementById('hm-live-pchat-banner');
  const input = document.getElementById('hm-live-pchat-input');
  const sendBtn = document.getElementById('hm-live-pchat-send');
  if(!overlay) return;
  titleEl.textContent = opts.otherName || (opts.role === 'creator' ? tr('Membre', 'Member') : tr('Créatrice', 'Creator'));
  overlay.style.display = 'flex';
  convListEl.style.display = 'none';
  threadEl.style.display = 'flex';
  input.value = '';
  listEl.innerHTML = `<p style="text-align:center;color:#8a7a68;font-size:12px;padding:20px;">${tr('Chargement…', 'Loading…')}</p>`;
  document.getElementById('hm-live-pchat-back').onclick = opts.onBack;

  const convRef = opts.dbInst.collection('profiles').doc(opts.creatorId).collection('conversations').doc(opts.memberUid);
  hmPChatCurrent = { role: opts.role, memberUid: opts.memberUid };
  let allowedToSend = true;
  const mySenderType = opts.role;

  if(opts.role === 'member'){
    // Toute première fois : marque la conversation comme "en attente" (la
    // créatrice doit l'accepter), exactement comme dans la messagerie classique.
    convRef.get().then(snap => {
      if(!snap.exists){
        convRef.set({
          requestStatus: 'pending', createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          memberUsername: opts.memberUsername || ''
        }, { merge: true }).catch(e => console.error('pchat request init error', e));
      } else if((snap.data() || {}).memberUnreadCount){
        convRef.set({ memberUnreadCount: 0 }, { merge: true }).catch(() => {}); // conversation ouverte : lue
      }
    }).catch(e => console.error('pchat request check error', e));
    hmLiveDmSetBadge(0);
  } else {
    // La créatrice ouvre une conversation : marque comme lue de son côté.
    convRef.set({ creatorUnreadCount: 0 }, { merge: true }).catch(() => {});
  }

  if(hmPChatUnsubConv) hmPChatUnsubConv();
  hmPChatUnsubConv = convRef.onSnapshot(doc => {
    const d = doc.data() || {};
    if(opts.role === 'creator' && d.requestStatus === 'pending'){
      bannerEl.style.display = 'block';
      bannerEl.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <span>${tr('Demande de discussion en attente.', 'Chat request pending.')}</span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="pchat-accept-btn" style="background:${HM_LIVE_COLORS.cocoa};color:${HM_LIVE_COLORS.gold};border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Accepter', 'Accept')}</button>
            <button type="button" id="pchat-decline-btn" style="background:none;border:1px solid ${HM_LIVE_COLORS.creamBorder};color:${HM_LIVE_COLORS.cocoaSoft};border-radius:999px;padding:6px 16px;font-size:12px;cursor:pointer;">${tr('Refuser', 'Decline')}</button>
          </div>
        </div>`;
      document.getElementById('pchat-accept-btn').onclick = () => convRef.set({ requestStatus: 'accepted' }, { merge: true }).catch(e => console.error(e));
      document.getElementById('pchat-decline-btn').onclick = () => convRef.set({ requestStatus: 'declined' }, { merge: true }).catch(e => console.error(e));
      allowedToSend = true; // la créatrice peut toujours écrire, y compris pour répondre avant d'accepter formellement
      return;
    }
    if(d.blocked){
      allowedToSend = opts.role === 'creator';
      bannerEl.style.display = 'block';
      bannerEl.textContent = opts.role === 'creator'
        ? tr('Tu as bloqué ce membre.', 'You blocked this member.')
        : tr('La créatrice t\'a bloqué(e) sur ce chat.', 'The creator has blocked you on this chat.');
    } else if(d.muted){
      allowedToSend = opts.role === 'creator';
      bannerEl.style.display = 'block';
      bannerEl.textContent = opts.role === 'creator'
        ? tr('Ce membre est en sourdine.', 'This member is muted.')
        : tr('Tu es en sourdine sur ce chat.', 'You are muted on this chat.');
    } else if(opts.role === 'member' && d.requestStatus === 'declined'){
      allowedToSend = false;
      bannerEl.style.display = 'block';
      bannerEl.textContent = tr('Ta demande a été refusée.', 'Your request was declined.');
    } else if(opts.role === 'member' && d.requestStatus === 'pending'){
      allowedToSend = false;
      bannerEl.style.display = 'block';
      bannerEl.textContent = tr('En attente de l\'acceptation de la créatrice…', 'Waiting for the creator to accept…');
    } else {
      allowedToSend = true;
      bannerEl.style.display = 'none';
    }
  }, e => console.error('pchat conv listener error', e));

  if(hmPChatUnsubMsgs) hmPChatUnsubMsgs();
  let pchatFirstSnapshot = true;
  let pchatKnownCount = 0;
  hmPChatUnsubMsgs = convRef.collection('messages').orderBy('createdAt', 'asc').limit(200)
    .onSnapshot(snap => {
      let lastDateLabel = '';
      listEl.innerHTML = '';
      let newIncoming = false;
      snap.forEach(docSnap => {
        const msg = docSnap.data();
        const isMine = msg.senderType === mySenderType;
        const date = (msg.createdAt && msg.createdAt.toDate) ? msg.createdAt.toDate() : new Date();
        const dateLabel = formatPChatDateLabel(date);
        if(dateLabel !== lastDateLabel){
          lastDateLabel = dateLabel;
          const sep = document.createElement('div');
          sep.style.cssText = 'text-align:center;margin:10px 0;';
          sep.innerHTML = `<span style="background:rgba(0,0,0,.06);color:#6b5a45;font-size:10.5px;padding:3px 10px;border-radius:10px;">${escText(dateLabel)}</span>`;
          listEl.appendChild(sep);
        }
        const row = document.createElement('div');
        row.style.cssText = `display:flex;flex-direction:column;align-items:${isMine ? 'flex-end' : 'flex-start'};margin-bottom:6px;`;
        const badgeHtml = (opts.showPrive && msg.showPrive) ? `<span style="font-size:9px;font-weight:700;color:#7B3FF2;margin-bottom:2px;">🔒 ${tr('Show privé', 'Private show')}</span>` : '';
        const dotsBtnHtml = !isMine ? `<button type="button" class="hm-pchat-report-btn" style="background:none;border:none;color:#8a7a68;padding:0 3px;cursor:pointer;opacity:.55;vertical-align:middle;">${HM_ICON_DOTS}</button>` : '';
        row.innerHTML = `
          ${badgeHtml}
          <div style="display:flex;align-items:flex-end;gap:2px;max-width:82%;">
            ${isMine ? '' : dotsBtnHtml}
            <div style="background:${isMine ? (msg.showPrive ? '#E9D9FA' : '#DCF8C6') : '#fff'};border-radius:10px;padding:7px 10px 6px;box-shadow:0 1px 1px rgba(0,0,0,.08);">
              <div style="font-size:13.5px;color:#111;white-space:pre-wrap;word-break:break-word;">${msg.messageDeletedByCreator ? `<i style="color:#999;">${tr('Message supprimé', 'Message deleted')}</i>` : escText(msg.text || '')}</div>
              <div style="text-align:right;font-size:9.5px;color:#7a8a72;margin-top:2px;">${formatPChatTime(date)}</div>
            </div>
            ${isMine ? dotsBtnHtml : ''}
          </div>`;
        const dotsBtn = row.querySelector('.hm-pchat-report-btn');
        if(dotsBtn) dotsBtn.onclick = () => {
          if(typeof hmChatReportMenu === 'function') hmChatReportMenu(dotsBtn, {
            chat: 'live_dm', creatorId: opts.creatorId, memberUid: opts.memberUid,
            authorName: opts.otherName || '', authorRole: msg.senderType || '',
            authorUid: msg.senderType === 'member' ? opts.memberUid : opts.creatorId,
            text: msg.text || '', convPath: `profiles/${opts.creatorId}/conversations/${opts.memberUid}`
          });
          else openPChatMessageMenu(dotsBtn, opts.creatorId, opts.memberUid, opts.otherName, msg.text || '');
        };
        listEl.appendChild(row);
        if(!isMine && !pchatFirstSnapshot) newIncoming = true;
      });
      // Son de notification dédié au show privé : jamais dans le chat public,
      // et seulement pour un message qui vient de l'autre côté (pas le sien).
      if(opts.showPrive && newIncoming && snap.size > pchatKnownCount && typeof playPrivateShowNotifSound === 'function') playPrivateShowNotifSound();
      pchatKnownCount = snap.size;
      pchatFirstSnapshot = false;
      listEl.scrollTop = listEl.scrollHeight;
    }, e => console.error('pchat messages error', e));

  const send = async () => {
    const text = input.value.trim();
    if(!text) return;
    if(!allowedToSend){ toast(tr('Tu ne peux pas encore écrire ici.', 'You can\'t write here yet.')); return; }
    if(typeof hmGuardAllow === 'function' && !hmGuardAllow(text)) return; // filtre HoneymoonCherry
    input.value = '';
    const otherUnreadField = mySenderType === 'member' ? 'creatorUnreadCount' : 'memberUnreadCount';
    try{
      if(opts.role === 'member') await hmForceFreshToken(memberAuth); else await hmForceFreshToken(auth);
      await convRef.collection('messages').add({
        senderType: mySenderType, text: text.slice(0, 1000), showPrive: !!opts.showPrive,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      await convRef.set({
        lastMessageText: text.slice(0, 120), lastMessageAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastSenderType: mySenderType, [otherUnreadField]: firebase.firestore.FieldValue.increment(1)
      }, { merge: true });
    }catch(e){
      console.error('pchat send error', e);
      alert('Erreur d\'envoi (pchat).\n' + (e.code || e.message || e) + '\n' + hmAuthDiag({ role: opts.role, creatorId: opts.creatorId, memberUid: opts.memberUid, path: `profiles/${opts.creatorId}/conversations/${opts.memberUid}/messages` }));
    }
  };
  sendBtn.onclick = send;
  input.onkeydown = (e) => { if(e.key === 'Enter') send(); };
}
/* Entrée membre (inchangée pour les appelants existants). */
function openLivePrivateChatPanel(creatorId, creatorName, memberUid, memberUsername){
  openLivePrivateChatThread({ role: 'member', dbInst: memberDb, creatorId, memberUid, otherName: creatorName, memberUsername, onBack: closeLivePrivateChatPanel });
}
/* Entrée créatrice : liste de toutes ses conversations, avec demandes en
   attente en tête — elle peut en ouvrir plusieurs à la suite sans jamais
   quitter le live. */
let hmPChatUnsubList = null;
function openLiveCreatorMessagesList(creatorId){
  const overlay = document.getElementById('hm-live-pchat-overlay');
  const titleEl = document.getElementById('hm-live-pchat-title');
  const convListEl = document.getElementById('hm-live-pchat-convlist');
  const threadEl = document.getElementById('hm-live-pchat-thread');
  if(!overlay) return;
  titleEl.textContent = tr('Mes messages', 'My messages');
  hmPChatCurrent = null;
  overlay.style.display = 'flex';
  threadEl.style.display = 'none';
  convListEl.style.display = 'block';
  convListEl.innerHTML = `<p style="text-align:center;color:${HM_LIVE_COLORS.cocoaSoft};font-size:12px;padding:20px;">${tr('Chargement…', 'Loading…')}</p>`;
  document.getElementById('hm-live-pchat-back').onclick = closeLivePrivateChatPanel;

  if(hmPChatUnsubList) hmPChatUnsubList();
  hmPChatUnsubList = db.collection('profiles').doc(creatorId).collection('conversations')
    .orderBy('lastMessageAt', 'desc').limit(100)
    .onSnapshot(snap => {
      if(snap.empty){
        convListEl.innerHTML = `<p style="text-align:center;color:${HM_LIVE_COLORS.cocoaSoft};font-size:12.5px;padding:24px;">${tr('Aucune conversation pour le moment.', 'No conversations yet.')}</p>`;
        return;
      }
      convListEl.innerHTML = '';
      snap.forEach(docSnap => {
        const d = docSnap.data();
        const name = d.memberUsername || t('nameUndefined');
        const pending = d.requestStatus === 'pending';
        const unread = d.creatorUnreadCount || 0;
        const row = document.createElement('button');
        row.type = 'button';
        row.style.cssText = `display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:${HM_LIVE_COLORS.white};border:1px solid ${HM_LIVE_COLORS.creamBorder};border-radius:14px;padding:11px 13px;margin-bottom:8px;cursor:pointer;`;
        row.innerHTML = `
          <span style="flex:1;min-width:0;">
            <span style="display:block;font-size:13.5px;font-weight:700;color:${HM_LIVE_COLORS.cocoa};">${escText(name)}${pending ? ' 🟡' : ''}</span>
            <span style="display:block;font-size:11.5px;color:${HM_LIVE_COLORS.cocoaSoft};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${pending ? tr('Nouvelle demande', 'New request') : escText(d.lastMessageText || '')}</span>
          </span>
          ${unread > 0 ? `<span style="background:${HM_LIVE_COLORS.cocoa};color:${HM_LIVE_COLORS.gold};font-size:10.5px;font-weight:800;border-radius:999px;padding:2px 7px;flex-shrink:0;">${unread}</span>` : ''}
        `;
        row.onclick = () => openLivePrivateChatThread({
          role: 'creator', dbInst: db, creatorId, memberUid: docSnap.id, otherName: name,
          onBack: () => openLiveCreatorMessagesList(creatorId)
        });
        convListEl.appendChild(row);
      });
    }, e => console.error('pchat conv list error', e));
}
async function openLiveViewer(m){
  ensureLiveModalDom();
  const backdrop = document.getElementById('hm-live-backdrop');
  const statusEl = document.getElementById('hm-live-status');
  const controlsEl = document.getElementById('hm-live-controls');
  const videoEl = document.getElementById('hm-live-video');
  controlsEl.innerHTML = '';
  statusEl.textContent = tr('Connexion au live…', 'Connecting to the live…');
  document.getElementById('hm-live-chat-list').innerHTML = '';
  wireLiveSpeakerButton(videoEl, 'hm-live-speaker-btn');
  const privateTabBtn = document.getElementById('hm-live-private-chat-btn');
  privateTabBtn.onclick = async () => {
    if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('chat'); return; }
    const user = memberAuth.currentUser;
    let username = '';
    try{
      const doc = await memberDb.collection('members').doc(user.uid).get();
      username = (doc.exists && doc.data().username) || '';
    }catch(e){ console.error('load member username error', e); }
    // Reste dans le live : chat privé intégré (bulles), plus de redirection
    // vers la messagerie classique.
    openLivePrivateChatPanel(m.id, m.name || '', user.uid, username);
  };
  hmLiveDmWatchMember(m.id, m.name || '');
  if(typeof hmCherryStart === 'function') hmCherryStart('viewer', () => m.name || ((document.getElementById('hm-live-model-name') || {}).textContent || '').trim());
  backdrop.style.display = 'flex';
  try{
    await loadLivekitSdk();
    const res = await fetch(LIVE_API_BASE + '/api/token/viewer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room: m.id })
    });
    if(!res.ok) throw new Error('token_request_failed');
    const data = await res.json();
    const room = new window.LivekitClient.Room();
    hmLiveRoom = room;
    let hmVideoAttached = false;
    room.on(window.LivekitClient.RoomEvent.TrackSubscribed, (track) => {
      if(track.kind === 'video'){
        track.attach(videoEl);
        hmVideoAttached = true;
        statusEl.textContent = '';
      } else if(track.kind === 'audio'){
        // Sans ce branchement, la caméra s'affichait mais le micro de la
        // créatrice n'était jamais relié à un haut-parleur côté visiteur.
        track.attach(videoEl);
      }
    });
    room.on(window.LivekitClient.RoomEvent.Disconnected, () => {
      statusEl.textContent = tr('Le live est terminé.', 'The live has ended.');
    });
    // Pendant un show privé, la créatrice met sa vidéo publique en pause :
    // on l'explique aux spectateurs au lieu d'une image figée.
    room.on(window.LivekitClient.RoomEvent.TrackMuted, (pub) => {
      if(pub && pub.kind === 'video') statusEl.textContent = tr('💎 La créatrice est en show privé — elle revient très vite !', '💎 The creator is in a private show — back very soon!');
    });
    room.on(window.LivekitClient.RoomEvent.TrackUnmuted, (pub) => {
      if(pub && pub.kind === 'video') statusEl.textContent = '';
    });
    await room.connect(LIVEKIT_WS_URL, data.token);
    let viewerDisplayName = tr('Invité-', 'Guest-') + (data.identity || '').slice(-4);
    let viewerShieldHtml = '';
    // Si c'est un vrai membre connecté (pas anonyme), on affiche son pseudo et
    // son bouclier de niveau (UXD) au lieu de "Invité-XXXX" — avant, tout le
    // monde apparaissait comme invité dans le chat du live, même les membres.
    if(memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous){
      try{
        const doc = await memberDb.collection('members').doc(memberAuth.currentUser.uid).get();
        const memberData = doc.exists ? doc.data() : {};
        if(memberData.username) viewerDisplayName = memberData.username;
        viewerShieldHtml = uxdShieldHtml(memberData.uxd || 0);
      }catch(e){ console.error('load member shield error', e); }
    }
    document.getElementById('hm-live-model-name').textContent = m.name || '';
    hmLiveCreatorDisplayName = m.name || '';
    wireLiveTitle(m.id, false, room);
    wireLiveChat(room, viewerDisplayName, viewerShieldHtml);
    if(typeof hmWelcomeAnnounce === 'function') hmWelcomeAnnounce(room, viewerDisplayName, !!(memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous), m.name || '');
    wireLiveTips(room, viewerDisplayName, m.id);
    if(typeof hmGamesWireViewer === 'function') hmGamesWireViewer(room, viewerDisplayName, m.id, m.name || '');
    hmLiveRenderTipPin(m.id, 'viewer', room, viewerDisplayName);
    if(typeof hmCherryLiveStart === 'function') hmCherryLiveStart('viewer', { room, name: viewerDisplayName, creatorId: m.id, creatorName: m.name || '', member: !!(memberAuth && memberAuth.currentUser && !memberAuth.currentUser.isAnonymous) });
    wireLiveStatsIcon(m.id, false);
    refreshKingStatus(m.id);
    refreshLiveViewerList(room);
    renderLiveChatBannerDisplay(m.id);
    // Si la créatrice n'a pas encore de flux vidéo au moment de la connexion.
    // Ne pas écraser le message si le flux est déjà arrivé entre-temps (TrackSubscribed
    // peut se déclencher pendant/juste après connect(), avant cette ligne).
    if(!hmVideoAttached){
      statusEl.textContent = tr('En attente du flux de ' + (m.name || '') + '…', 'Waiting for ' + (m.name || '') + '\u2019s stream…');
    }
  }catch(e){
    console.error('openLiveViewer error', e);
    statusEl.textContent = tr('Live indisponible pour le moment.', 'Live unavailable right now.');
  }
}

/* ----- Côté créatrice : démarrer son propre live ----- */
/* ----- CHARTE DE LA CRÉATRICE (live & show privé) -----
   Signée UNE fois avant son premier live (et à nouveau seulement si la version
   change). Signature = case cochée + nom complet tapé ; enregistrée dans son
   profil (profiles/{id}.creatorCharter : version, nom, date, copie du texte).
   Visible ensuite dans son tableau de bord, onglet Règles ("Mes documents signés").
   Vocabulaire volontairement "indépendante / outils mis à disposition" (jamais
   "poste de travail") : les créatrices ne sont pas salariées. ----- */
const HM_CREATOR_CHARTER_VERSION = '2026-09-25';
const HM_CREATOR_CHARTER = [
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>', fr: ['Majeure et vérifiée', 'Tu as 18 ans ou plus et ton identité est vérifiée.'], en: ['Adult and verified', 'You are 18 or older and your identity is verified.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>', fr: ['Indépendante', 'Tu travailles à ton compte : tu choisis tes horaires, tes prix et tes shows.'], en: ['Independent', 'You work for yourself: you choose your hours, prices and shows.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>', fr: ['Ton image', "Elle t'appartient (art. 9 du Code civil). Tu peux refuser toute demande."], en: ['Your image', 'It belongs to you (art. 9 French Civil Code). You can refuse any request.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M12 21L9 9l3-6 3 6z"/></svg>', fr: ['Paiement', 'Tes tokens sont crédités sur ton compte.'], en: ['Payment', 'Your tokens are credited to your account.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/></svg>', fr: ['Show privé', 'La durée acceptée est due. Si tu arrêtes avant la fin : raison obligatoire, minutes non faites remboursées au membre.'], en: ['Private show', 'The accepted duration is due. If you stop early: reason required, unused minutes refunded to the member.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>', fr: ['Interdits', "Jamais de mineur, ni de personne non vérifiée à l'écran, ni rien d'illégal."], en: ['Forbidden', 'Never a minor, never an unverified person on screen, nothing illegal.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6.5-8 11-8 11z"/></svg>', fr: ['Respect', "Pas d'insultes. Tu peux signaler tout membre irrespectueux."], en: ['Respect', 'No insults. You can report any disrespectful member.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>', fr: ['Confidentialité', 'Les données des membres restent privées (RGPD) : pas de capture ni de partage.'], en: ['Confidentiality', "Members' data stays private (GDPR): no screenshots, no sharing."] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l4 4v16H6z"/><path d="M9 11h7M9 15h7M9 7h3"/></svg>', fr: ['Déclarations', 'En France : déclare tes revenus selon ton statut (ex. micro-entrepreneur, URSSAF). Dans un autre pays : renseigne-toi sur les impôts et taxes qui s\'appliquent à ton statut.'], en: ['Taxes', 'In France: declare your income according to your status (e.g. micro-entrepreneur, URSSAF). Elsewhere: check the taxes that apply to your status in your country.'] },
  { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f6dfa0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>', fr: ['Litige', "Les signalements sont examinés par l'équipe. Un manquement grave peut entraîner la suspension du compte."], en: ['Disputes', 'Reports are reviewed by the team. A serious breach can lead to account suspension.'] }
];
function hmCharterRowsHtml(){
  return HM_CREATOR_CHARTER.map(t => {
    const [title, line] = LANG === 'fr' ? t.fr : t.en;
    return `<div style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid rgba(246,223,160,.14);">
      <span style="flex-shrink:0;width:22px;display:flex;justify-content:center;padding-top:1px;">${t.icon}</span>
      <span style="font-size:12.5px;line-height:1.4;color:#eadfcf;"><b style="color:#fff;">${escText(title)}</b> — ${escText(line)}</span>
    </div>`;
  }).join('');
}
/* Ouvre la charte. mode 'sign' : case + nom obligatoires ; mode 'read' : lecture seule. */
function hmOpenCreatorCharter(opts){
  const mode = (opts && opts.mode) || 'sign';
  document.querySelectorAll('.hm-charter').forEach(p => p.remove());
  const bd = document.createElement('div');
  bd.className = 'hm-charter';
  bd.style.cssText = 'position:fixed;inset:0;z-index:10095;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:14px;';
  const signed = opts && opts.signed;
  const signedLine = signed
    ? `<p style="font-size:12px;color:#f6dfa0;margin:0;">${tr(`Signée par ${escText(signed.name || '')} le ${escText(signed.dateLabel || '')}`, `Signed by ${escText(signed.name || '')} on ${escText(signed.dateLabel || '')}`)}</p>`
    : '';
  bd.innerHTML = `
    <div style="width:100%;max-width:440px;max-height:92vh;display:flex;flex-direction:column;background:linear-gradient(160deg,#1c1420,#221a14 60%,#1a1210);border:1px solid rgba(246,223,160,.35);border-radius:20px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.5);">
      <div style="padding:16px 18px 12px;background:linear-gradient(90deg,#a9812f,#caa14d,#e0455a);">
        <div style="font-size:16px;font-weight:800;color:#1c130a;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;"><path d="M6 2h9l4 4v16H6z"/><path d="M9 11h7M9 15h7"/></svg> ${tr('Charte de la créatrice — Live & Show privé', 'Creator charter — Live & Private show')}</div>
        <div style="font-size:12px;color:#2a1c0e;margin-top:3px;line-height:1.4;">${tr('Tu es une créatrice indépendante. HoneymoonCherry met ses outils à ta disposition (live, show privé, chat). Voici tes droits et tes engagements.', 'You are an independent creator. HoneymoonCherry provides its tools (live, private show, chat). Here are your rights and commitments.')}</div>
      </div>
      <div class="hm-charter-scroll" style="padding:6px 44px 6px 18px;overflow-y:auto;flex:1;">${hmCharterRowsHtml()}
        <p style="font-size:10.5px;color:#a8998a;margin:8px 0 4px;">${tr('Cette charte complète ton contrat créatrice et les CGU de HoneymoonCherry.', "This charter completes your creator contract and HoneymoonCherry's Terms of Use.")} · v${HM_CREATOR_CHARTER_VERSION}</p>
      </div>
      <div style="padding:12px 18px 16px;border-top:1px solid rgba(246,223,160,.25);">
        ${mode === 'read' ? `${signedLine}<button type="button" class="hm-charter-close" style="width:100%;margin-top:10px;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Fermer', 'Close')}</button>` : `
        <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;margin-bottom:10px;">
          <input type="checkbox" class="hm-charter-check" style="width:18px;height:18px;accent-color:#caa14d;flex-shrink:0;">
          ${tr("J'ai lu et j'accepte la charte de la créatrice.", 'I have read and accept the creator charter.')}
        </label>
        <input type="text" class="hm-charter-name" maxlength="80" placeholder="${tr('Signature : ton nom complet', 'Signature: your full name')}" style="width:100%;box-sizing:border-box;background:#120d0a;color:#fff;border:1px solid rgba(246,223,160,.4);border-radius:12px;padding:11px 12px;font-size:13.5px;margin-bottom:12px;font-style:italic;">
        <button type="button" class="hm-charter-sign" disabled style="width:100%;margin-bottom:8px;padding:12px;border:none;border-radius:12px;background:linear-gradient(90deg,#a9812f,#f6dfa0,#caa14d);color:#1c130a;font-weight:800;cursor:pointer;opacity:.45;">${tr("Je signe et j'accepte", 'I sign and accept')}</button>
        <button type="button" class="hm-charter-cancel" style="width:100%;padding:11px;border:1px solid rgba(255,255,255,.35);border-radius:12px;background:none;color:#fff;font-weight:700;cursor:pointer;">${tr('Plus tard', 'Later')}</button>`}
      </div>
    </div>`;
  document.body.appendChild(bd);
  // Flèches haut/bas pour faire défiler la charte (legal.js)
  if(typeof hmBoxScrollArrows === 'function') hmBoxScrollArrows(bd.querySelector('.hm-charter-scroll'));
  if(mode === 'read'){ bd.querySelector('.hm-charter-close').onclick = () => bd.remove(); return; }
  const check = bd.querySelector('.hm-charter-check');
  const name = bd.querySelector('.hm-charter-name');
  const sign = bd.querySelector('.hm-charter-sign');
  const sync = () => { const ok = check.checked && name.value.trim().length >= 3; sign.disabled = !ok; sign.style.opacity = ok ? '1' : '.45'; };
  check.onchange = sync; name.oninput = sync;
  bd.querySelector('.hm-charter-cancel').onclick = () => { bd.remove(); if(opts && opts.onCancel) opts.onCancel(); };
  sign.onclick = async () => {
    if(sign.disabled) return;
    sign.disabled = true;
    const ok = opts && opts.onSign ? await opts.onSign(name.value.trim()) : true;
    if(ok){ bd.remove(); } else { sign.disabled = false; }
  };
}
/* Vérifie avant le live que la charte (version actuelle) est signée ; sinon l'affiche.
   Renvoie true si elle peut démarrer. */
async function hmEnsureCreatorCharterSigned(m){
  try{
    const doc = await db.collection('profiles').doc(m.id).get();
    const c = doc.exists ? doc.data().creatorCharter : null;
    if(c && c.version === HM_CREATOR_CHARTER_VERSION) return true;
  }catch(e){ console.error('charter check error', e); }
  return new Promise(resolve => {
    hmOpenCreatorCharter({
      mode: 'sign',
      onCancel: () => { toast(tr('Signe la charte pour pouvoir démarrer ton live.', 'Sign the charter to start your live.')); resolve(false); },
      onSign: async (fullName) => {
        try{
          await db.collection('profiles').doc(m.id).set({
            creatorCharter: {
              version: HM_CREATOR_CHARTER_VERSION,
              name: fullName.slice(0, 80),
              signedAt: firebase.firestore.FieldValue.serverTimestamp(),
              signedAtClient: new Date().toISOString(),
              lang: LANG,
              text: HM_CREATOR_CHARTER.map(t => (LANG === 'fr' ? t.fr : t.en).join(' — '))
            }
          }, { merge: true });
          toast(tr('Charte signée — merci ! Bon live 💛', 'Charter signed — thank you! Enjoy your live 💛'));
          resolve(true);
          return true;
        }catch(e){
          console.error('charter sign error', e);
          toast(tr("Impossible d'enregistrer ta signature. Réessaie.", 'Could not save your signature. Try again.'));
          return false;
        }
      }
    });
  });
}
/* Tableau de bord créatrice, onglet Règles : "Mes documents signés". */
async function hmRenderCreatorSignedDocs(m, container){
  if(!container) return;
  let c = null;
  try{ const doc = await db.collection('profiles').doc(m.id).get(); c = doc.exists ? doc.data().creatorCharter : null; }catch(e){ console.error('signed docs load error', e); }
  const date = c && c.signedAt && c.signedAt.toDate ? c.signedAt.toDate() : (c && c.signedAtClient ? new Date(c.signedAtClient) : null);
  const dateLabel = date ? date.toLocaleString(LANG === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  const upToDate = c && c.version === HM_CREATOR_CHARTER_VERSION;
  container.innerHTML = `
    <h3 style="font-size:15px;margin:0 0 10px;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;"><path d="M3 6h7l2 2h9v11H3z"/></svg> ${tr('Mes documents signés', 'My signed documents')}</h3>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(246,223,160,.35);border-radius:14px;padding:12px 14px;background:rgba(246,223,160,.05);">
      <div style="min-width:0;">
        <div style="font-weight:700;font-size:13px;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;"><path d="M6 2h9l4 4v16H6z"/><path d="M9 11h7M9 15h7"/></svg> ${tr('Charte de la créatrice — Live & Show privé', 'Creator charter — Live & Private show')}</div>
        <div style="font-size:11.5px;color:${upToDate ? '#f6dfa0' : '#ffb3b3'};margin-top:3px;">${c
          ? (upToDate ? tr(`Signée par ${escText(c.name || '')} le ${escText(dateLabel)}`, `Signed by ${escText(c.name || '')} on ${escText(dateLabel)}`) : tr('Nouvelle version à signer avant ton prochain live', 'New version to sign before your next live'))
          : tr('Pas encore signée — elle te sera proposée avant ton premier live', 'Not signed yet — you will be asked before your first live')}</div>
      </div>
      <button type="button" class="hm-charter-read-btn" style="flex-shrink:0;background:none;border:1px solid rgba(246,223,160,.5);color:#f6dfa0;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:700;cursor:pointer;">${tr('Lire', 'Read')}</button>
    </div>`;
  container.querySelector('.hm-charter-read-btn').onclick = () => hmOpenCreatorCharter({ mode: 'read', signed: upToDate ? { name: c.name, dateLabel } : null });
}
async function openLiveStreamer(m){
  // Charte de la créatrice : signée avant le premier live (et à chaque nouvelle version).
  if(!(await hmEnsureCreatorCharterSigned(m))) return;
  ensureLiveModalDom();
  const backdrop = document.getElementById('hm-live-backdrop');
  const statusEl = document.getElementById('hm-live-status');
  const controlsEl = document.getElementById('hm-live-controls');
  const videoEl = document.getElementById('hm-live-video');
  videoEl.muted = true; // muet PAR DÉFAUT sur son propre aperçu — sinon elle s'entend en boucle (effet Larsen)
  const speakerBtn = document.getElementById('hm-live-speaker-btn');
  if(speakerBtn){
    // Visible aussi côté créatrice (pour la cohérence visuelle), mais reste
    // coupé tant qu'elle n'a pas cliqué elle-même : l'activer ne se fait
    // jamais automatiquement, pour ne pas recréer l'écho.
    speakerBtn.style.display = 'flex';
    speakerBtn.innerHTML = HM_ICON_SPEAKER_OFF;
    speakerBtn.onclick = (ev) => {
      ev.stopPropagation();
      videoEl.muted = !videoEl.muted;
      speakerBtn.innerHTML = videoEl.muted ? HM_ICON_SPEAKER_OFF : HM_ICON_SPEAKER_ON;
      if(!videoEl.muted) toast(tr('Attention : tu peux entendre un écho si un autre appareil est ouvert près de toi.', 'Careful: you may hear an echo if another device is open nearby.'));
    };
  }
  statusEl.textContent = tr('Préparation du live…', 'Preparing the live…');
  controlsEl.innerHTML = '';
  document.getElementById('hm-live-chat-list').innerHTML = '';
  const privateTabBtn = document.getElementById('hm-live-private-chat-btn');
  privateTabBtn.onclick = () => openLiveCreatorMessagesList(m.id);
  hmLiveDmWatchCreator(m.id);
  if(typeof hmCherryStart === 'function') hmCherryStart('creator', () => m.name || '');
  backdrop.style.display = 'flex';
  if(typeof wirePrivateShowRequestsForCreator === 'function') wirePrivateShowRequestsForCreator(m.id);
  try{
    if(!auth || !auth.currentUser) throw new Error('not_authenticated');
    await loadLivekitSdk();
    const idToken = await auth.currentUser.getIdToken();
    const res = await fetch(LIVE_API_BASE + '/api/token/streamer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      body: JSON.stringify({ room: m.id })
    });
    if(!res.ok) throw new Error('token_request_failed');
    const data = await res.json();
    const room = new window.LivekitClient.Room();
    hmLiveRoom = room;
    await room.connect(LIVEKIT_WS_URL, data.token);
    document.getElementById('hm-live-model-name').textContent = m.name || '';
    hmLiveCreatorDisplayName = m.name || tr('Créatrice', 'Creator');
    wireLiveTitle(m.id, true, room);
    wireLiveChat(room, m.name || tr('Créatrice', 'Creator'), followerShieldHtml(m.followersCount));
    wireLiveStatsIcon(m.id, true);
    refreshKingStatus(m.id);
    refreshLiveViewerList(room);
    document.getElementById('hm-live-icon-tipmenu').onclick = () => openLiveTipMenuEditor(m.id);
    if(typeof hmGamesWireCreator === 'function') hmGamesWireCreator(room, m.id, m.name || '');
    hmLiveRenderTipPin(m.id, 'creator', room, m.name || '');
    if(typeof hmCherryLiveStart === 'function') hmCherryLiveStart('creator', { room, name: m.name || '', creatorId: m.id, creatorName: m.name || '' });
    document.getElementById('hm-live-icon-subscribe').onclick = () => openSubscriptionConfigPage(m);
    document.getElementById('hm-live-tip-private-col').style.display = 'none'; // le tip/show privé ne concerne pas la créatrice elle-même
    const heartColSelf = document.getElementById('hm-live-heart-col');
    if(heartColSelf) heartColSelf.style.display = 'none';
    const pvtBadgeSelf = document.getElementById('hm-live-pvt-price-badge');
    if(pvtBadgeSelf) pvtBadgeSelf.style.display = 'none';
    const chatTipBtnSelf = document.getElementById('hm-live-chat-tip-btn');
    if(chatTipBtnSelf) chatTipBtnSelf.style.display = 'none';
    wireCreatorTokensBadge(m.id);
    renderLiveChatBannerDisplay(m.id);
    // Boutons du rail vertical (icône fine sur cercle + petit libellé), même
    // style que le reste du menu — cohérent avec la colonne de gauche.
    document.getElementById('hm-live-controls').innerHTML = ''; // évite d'empiler les boutons si le live est refermé/rouvert plusieurs fois
    document.getElementById('hm-live-controls').insertAdjacentHTML('beforeend',
      hmRailBtn('hm-live-banner-edit-btn', HM_ICON_PALETTE_THIN, tr('Bannière', 'Banner'))
    );
    document.getElementById('hm-live-banner-edit-btn').onclick = () => openLiveChatBannerEditor(m.id);
    wireLiveGoalForCreator(room, m.id);
    await room.localParticipant.setCameraEnabled(true);
    await room.localParticipant.setMicrophoneEnabled(true);
    const camPub = room.localParticipant.getTrackPublication
      ? room.localParticipant.getTrackPublication(window.LivekitClient.Track.Source.Camera)
      : null;
    if(camPub && camPub.videoTrack) camPub.videoTrack.attach(videoEl);
    // Bouton micro : la créatrice peut couper/réactiver son propre micro
    // sans arrêter le live (utile pour une pause) — le libellé et l'icône
    // reflètent l'état réel du micro.
    document.getElementById('hm-live-controls').insertAdjacentHTML('beforeend',
      hmRailBtn('hm-live-mic-btn', HM_ICON_MIC_ON, tr('Micro', 'Mic'))
    );
    const micBtn = document.getElementById('hm-live-mic-btn');
    const syncMicBtn = () => {
      const on = room.localParticipant.isMicrophoneEnabled;
      const iconSpan = micBtn.querySelector('.hm-rail-icon');
      if(iconSpan) iconSpan.innerHTML = on ? HM_ICON_MIC_ON : HM_ICON_MIC_OFF;
      const labelSpan = micBtn.querySelector('.hm-rail-label');
      if(labelSpan) labelSpan.textContent = on ? tr('Micro', 'Mic') : tr('Muet', 'Muted');
    };
    micBtn.onclick = async () => {
      try{
        await room.localParticipant.setMicrophoneEnabled(!room.localParticipant.isMicrophoneEnabled);
        syncMicBtn();
        toast(room.localParticipant.isMicrophoneEnabled ? tr('Micro activé.', 'Mic on.') : tr('Micro coupé.', 'Mic muted.'));
      }catch(e){ console.error('toggle mic error', e); }
    };
    document.getElementById('hm-live-controls').insertAdjacentHTML('beforeend',
      hmRailBtn('hm-live-end-btn', HM_ICON_CLOSE, tr('Arrêter', 'End'))
    );
    document.getElementById('hm-live-end-btn').onclick = closeLiveModal;
  }catch(e){
    console.error('openLiveStreamer error', e);
    statusEl.textContent = tr('Impossible de démarrer le live pour le moment.', 'Could not start the live right now.');
  }
}

