/* =====================================================================
   JEUX DU LIVE — 🎡 LA ROUE et 🎲 LE DÉ (fichier à part : games.v6.js)
   v6 : images intégrées via gamesimg.v1.js (plus de .jpg à envoyer).
   v5 : roue posée sur la scène HoneymoonCherry (hc-game-wheel.jpg), résultat en scène
   cinéma (hc-game-win.jpg : boîte qui s'illumine, cœurs, gain écrit en néon doré),
   sons « Waouh ! Super ! », tic-tac de la roue, LED du bouton GAMES adoucie.
   v4 : flèches ▲▼ quand la fenêtre est plus haute que l'écran ; les invitations
   à jouer sont faites par HoneymoonCherry (cherrylive.js).
   v3 : rendu « scène de cinéma » — dé en vraie 3D (CSS 3D + SVG) qui roule,
   anneaux lumineux, roue dorée à ampoules, icônes SVG premium (fruits, eau,
   étoiles…), célébration avec rayons de lumière, explosion de particules,
   cadeau qui s'ouvre, pièce qui monte et action en néon.
   - La créatrice choisit 6 actions et son prix (5 à 50 tokens, conseil 10 / 25).
   - Le TIRAGE est fait par le serveur (/api/tokens/game) : personne ne triche.
   - Résultat diffusé dans le live (type 'game') chez tout le monde.
   - Les tokens comptent comme des tips (compteur, historique, directeur).
   ===================================================================== */

/* ---------- Les actions proposées par le site (i = icône SVG) ---------- */
const HM_GAME_ACTIONS = [
  { k: 'twerk', i: 'peach', e: '🍑', fr: 'Twerk', en: 'Twerk' },
  { k: 'open_ass', i: 'watermelon', e: '🍉', fr: 'Open ass', en: 'Open ass' },
  { k: 'open_pussy', i: 'flower', e: '🌸', fr: 'Open pussy', en: 'Open pussy' },
  { k: 'fingering', i: 'drops', e: '💦', fr: 'Fingering', en: 'Fingering' },
  { k: 'spank', i: 'chili', e: '🌶️', fr: 'Spank ass', en: 'Spank ass' },
  { k: 'suck_dildo', i: 'eggplant', e: '🍆', fr: 'Sucking dildo', en: 'Sucking dildo' },
  { k: 'boobs', i: 'melon', e: '🍈', fr: 'Montrer les seins', en: 'Flash boobs' },
  { k: 'strip', i: 'banana', e: '🍌', fr: 'Strip-tease', en: 'Strip-tease' },
  { k: 'lingerie', i: 'grapes', e: '🍇', fr: 'Changer de lingerie', en: 'Change lingerie' },
  { k: 'oil', i: 'drop', e: '💧', fr: 'Huile sur le corps', en: 'Oil on body' },
  { k: 'doggy', i: 'coconut', e: '🥥', fr: 'Position levrette', en: 'Doggy pose' },
  { k: 'kiss_cam', i: 'cherries', e: '🍒', fr: 'Bisou caméra', en: 'Kiss the cam' },
  { k: 'lick', i: 'honey', e: '🍯', fr: 'Lécher les lèvres', en: 'Lick lips' },
  { k: 'dance', i: 'sparkle', e: '✨', fr: 'Danse sexy', en: 'Sexy dance' },
  { k: 'slow_twerk', i: 'peach', e: '🍑', fr: 'Twerk au ralenti', en: 'Slow twerk' },
  { k: 'feet', i: 'lemon', e: '🍋', fr: 'Montrer les pieds', en: 'Show feet' },
  { k: 'moan', i: 'heart', e: '💖', fr: 'Gémir ton pseudo', en: 'Moan your name' },
  { k: 'toy_on', i: 'sparkle', e: '💫', fr: 'Vibro 1 minute', en: 'Vibe 1 minute' },
  { k: 'vibe_max', i: 'star', e: '⭐', fr: 'Vibro à fond', en: 'Vibe max' },
  { k: 'nipples', i: 'strawberry', e: '🍓', fr: 'Jeu de tétons', en: 'Nipple play' },
  { k: 'clamps', i: 'grapes', e: '🫐', fr: 'Pinces à tétons', en: 'Nipple clamps' },
  { k: 'ice', i: 'ice', e: '🧊', fr: 'Glaçon sur le corps', en: 'Ice cube play' },
  { k: 'close_up', i: 'star', e: '🌟', fr: 'Gros plan', en: 'Close-up' },
  { k: 'ride_dildo', i: 'eggplant', e: '🍆', fr: 'Chevaucher le dildo', en: 'Ride dildo' },
  { k: 'deepthroat', i: 'banana', e: '🍌', fr: 'Gorge profonde', en: 'Deepthroat' },
  { k: 'anal_plug', i: 'gem', e: '💎', fr: 'Plug anal', en: 'Anal plug' },
  { k: 'masturbate', i: 'wave', e: '🌊', fr: 'Masturbation 2 min', en: 'Masturbate 2 min' },
  { k: 'heels', i: 'flower', e: '🌺', fr: 'Talons hauts', en: 'High heels' },
  { k: 'name_body', i: 'heart', e: '💖', fr: 'Pseudo sur le corps', en: 'Name on body' },
  { k: 'pose', i: 'sparkle', e: '✨', fr: 'Pose au choix', en: 'Pose of choice' },
  { k: 'love', i: 'rose', e: '🌹', fr: 'Dire « je t’aime »', en: 'Say “I love you”' },
  { k: 'member_choice', i: 'gift', e: '🎁', fr: 'Choix du membre', en: 'Member’s choice' }
];
const HM_GAME_DEFAULTS = {
  wheel: ['twerk', 'open_ass', 'open_pussy', 'fingering', 'spank', 'suck_dildo'],
  dice: ['boobs', 'strip', 'kiss_cam', 'oil', 'doggy', 'member_choice']
};
const HM_GAME_PRICES = [5, 10, 15, 20, 25, 30, 40, 50];
const HM_GAME_ADVISED = [10, 25];
/* Une action enregistrée = une clé de la liste, ou un texte perso de la créatrice */
function hmGameAction(key){
  const a = HM_GAME_ACTIONS.find(x => x.k === key);
  if(a) return { e: a.e, i: a.i, label: tr(a.fr, a.en) };
  return { e: '✨', i: 'sparkle', label: String(key || '') }; // action perso
}
function hmGameName(game){ return game === 'dice' ? tr('le Dé', 'the Dice') : tr('la Roue', 'the Wheel'); }
function hmGameIcon(game){ return game === 'dice' ? '🎲' : '🎡'; }

/* ---------- Cherry Bot : phrases pour donner envie de jouer ---------- */
const HM_GAME_BOT_LINES = [
  ['🎡 Tente ta chance ! Pour {price} tokens, la roue décide de ce que {model} va faire 😏', '🎡 Try your luck! For {price} tokens, the wheel decides what {model} does next 😏'],
  ['🍒 Psst… {model} adore quand la roue tourne. Une partie ?', '🍒 Psst… {model} loves it when the wheel spins. One round?'],
  ['🎲 Le dé cache 6 surprises… tu oses lancer ? 😈', '🎲 The dice hides 6 surprises… dare to roll? 😈'],
  ['✨ Un seul tour peut tout changer ce soir 🔥', '✨ One spin can change the whole night 🔥'],
  ['💋 {model} attend ton tour de roue… ne la fais pas patienter !', '💋 {model} is waiting for your spin… don’t keep her waiting!'],
  ['🎁 Chaque partie = une action surprise de {model}. Prêt ?', '🎁 Every round = a surprise action from {model}. Ready?'],
  ['🔥 Clique sur la roue et découvre toutes les surprises !', '🔥 Spin the wheel and discover all the surprises!'],
  ['🎲 Un lancer, une surprise, zéro regret 😉', '🎲 One roll, one surprise, zero regrets 😉'],
  ['🍑 Et si c’était toi qui choisissais la suite du show ? Joue !', '🍑 What if you picked what happens next? Play!'],
  ['💎 Les meilleurs moments du live commencent par un tour de roue', '💎 The best moments of the live start with a spin'],
  ['😏 Tu regardes… mais tu joues quand ?', '😏 You’re watching… but when do you play?'],
  ['🌸 {model} a préparé 6 actions rien que pour vous. À qui le tour ?', '🌸 {model} prepared 6 actions just for you. Whose turn?'],
  ['⚡ Petit prix, grand frisson : {price} tokens la partie', '⚡ Small price, big thrill: {price} tokens a round'],
  ['🎉 La roue est chaude ce soir… elle n’attend que toi !', '🎉 The wheel is hot tonight… it’s waiting for you!'],
  ['🎲 Le dé ne ment jamais. Lance-le et découvre ta surprise', '🎲 The dice never lies. Roll it and find your surprise'],
  ['💖 Fais plaisir à {model} ET à toi : une partie, et c’est parti !', '💖 Treat {model} AND yourself: one round and off we go!'],
  ['🍒 Cherry te souffle un secret : la roue porte bonheur 🍀', '🍒 Cherry whispers a secret: the wheel brings luck 🍀'],
  ['🔥 Qui sera le prochain à faire tourner la roue ?', '🔥 Who will be next to spin the wheel?'],
  ['😈 Un clic, des cœurs partout, et {model} s’exécute…', '😈 One click, hearts everywhere, and {model} does it…'],
  ['🎡 Roue ou dé ? Les deux sont prêts, à toi de choisir !', '🎡 Wheel or dice? Both are ready, your call!']
];
function hmGameBotLine(price, model, game){
  // phrases adaptées au jeu ouvert (pas de « dé » sur la roue, ni l'inverse)
  const pool = HM_GAME_BOT_LINES.filter(l => !game || (game === 'wheel' ? !/🎲|Roue ou dé/.test(l[0]) : !/🎡|roue/i.test(l[0])));
  let i;
  do{ i = Math.floor(Math.random() * pool.length); }while(pool.length > 1 && i === hmGames.lastLine);
  hmGames.lastLine = i;
  return tr(pool[i][0], pool[i][1]).replace(/\{price\}/g, price || 10).replace(/\{model\}/g, model || tr('elle', 'her'));
}

/* ---------- État ---------- */
let hmGames = { role: '', room: null, name: '', creatorId: '', creatorName: '', cfg: null, timer: null, lastLine: -1, wheelRot: 0, busy: false, queue: [], showing: false };

/* =====================================================================
   SVG PREMIUM — dégradés partagés (injectés une seule fois dans la page)
   ===================================================================== */
const HG_DEFS_GLOBAL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="hgxGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D5"/><stop offset=".42" stop-color="#F6CB5E"/><stop offset=".75" stop-color="#C98A1E"/><stop offset="1" stop-color="#8A5A0E"/></linearGradient>
  <linearGradient id="hgxGoldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A6A14"/><stop offset=".5" stop-color="#FFF1BF"/><stop offset="1" stop-color="#9A6A14"/></linearGradient>
  <linearGradient id="hgxPink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9AD2"/><stop offset=".5" stop-color="#E63FA8"/><stop offset="1" stop-color="#8E2BD8"/></linearGradient>
  <linearGradient id="hgxPinkDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C72B8C"/><stop offset="1" stop-color="#4E168A"/></linearGradient>
  <linearGradient id="hgxShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="hgxGlow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".95"/><stop offset=".45" stop-color="#FF7CC4" stop-opacity=".5"/><stop offset="1" stop-color="#B24FDE" stop-opacity="0"/></radialGradient>
  <radialGradient id="hgxPip" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FF6FC0"/><stop offset=".55" stop-color="#D21C8E"/><stop offset="1" stop-color="#6E0A48"/></radialGradient>
  <radialGradient id="hgxSegGold" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#FFD27A"/><stop offset=".7" stop-color="#E4892A"/><stop offset="1" stop-color="#8A3A0E"/></radialGradient>
  <radialGradient id="hgxSegMag" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#FF7CC8"/><stop offset=".7" stop-color="#C21C82"/><stop offset="1" stop-color="#5A0A42"/></radialGradient>
  <radialGradient id="hgxSegRed" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#FF5A5A"/><stop offset=".65" stop-color="#C8102E"/><stop offset="1" stop-color="#6A0414"/></radialGradient>
  <radialGradient id="hgxSegBlack" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#3A2A2E"/><stop offset=".7" stop-color="#160C0F"/><stop offset="1" stop-color="#050203"/></radialGradient>
  <radialGradient id="hgxSegInd" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#9C7BFF"/><stop offset=".7" stop-color="#4A2BB8"/><stop offset="1" stop-color="#1C0F5C"/></radialGradient>
  <radialGradient id="hgxHub" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#5A2A50"/><stop offset="1" stop-color="#16070f"/></radialGradient>
  <radialGradient id="hgxGem" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD1EC"/><stop offset=".5" stop-color="#FF4FB0"/><stop offset="1" stop-color="#9B0B63"/></radialGradient>
  <filter id="hgxBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="hgxSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>
  <!-- icônes -->
  <radialGradient id="hgxPeach" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#FFD2A6"/><stop offset=".55" stop-color="#FF8A7A"/><stop offset="1" stop-color="#D93A6E"/></radialGradient>
  <radialGradient id="hgxRed" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF8A9E"/><stop offset=".55" stop-color="#E8203F"/><stop offset="1" stop-color="#8A0A22"/></radialGradient>
  <radialGradient id="hgxPurple" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#C79BFF"/><stop offset=".55" stop-color="#7B2FD0"/><stop offset="1" stop-color="#3A0E70"/></radialGradient>
  <linearGradient id="hgxYellow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4A6"/><stop offset=".6" stop-color="#FFD23A"/><stop offset="1" stop-color="#D99A0A"/></linearGradient>
  <radialGradient id="hgxGreen" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#E6FFB0"/><stop offset=".6" stop-color="#9BD64A"/><stop offset="1" stop-color="#4E8A1E"/></radialGradient>
  <linearGradient id="hgxLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9BE36A"/><stop offset="1" stop-color="#2F7A1E"/></linearGradient>
  <radialGradient id="hgxBlue" cx=".35" cy=".35" r=".85"><stop offset="0" stop-color="#D6F4FF"/><stop offset=".5" stop-color="#3FB6FF"/><stop offset="1" stop-color="#1250C8"/></radialGradient>
  <radialGradient id="hgxPinkL" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFE0F0"/><stop offset=".5" stop-color="#FF7CC4"/><stop offset="1" stop-color="#C2187E"/></radialGradient>
  <linearGradient id="hgxHoney" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE38A"/><stop offset=".6" stop-color="#F2A91A"/><stop offset="1" stop-color="#A86408"/></linearGradient>
  <radialGradient id="hgxBrown" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#B98455"/><stop offset="1" stop-color="#4A2A12"/></radialGradient>
  <linearGradient id="hgxIce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#BDEBFF"/><stop offset="1" stop-color="#6CB8E8"/></linearGradient>
</defs></svg>`;

/* Icônes premium (viewBox 32×32) : fruits, légumes, eau, étoiles, fleurs… */
const HG_ICONS = {
  peach: '<path d="M16 7.5C9.6 7.5 6 12.2 6 18c0 5.8 4.6 10 10 10s10-4.2 10-10c0-5.8-3.6-10.5-10-10.5z" fill="url(#hgxPeach)"/><path d="M16 9.5c-1.6 4.5-1.6 12.5 0 17.5" stroke="#B8325A" stroke-width="1.2" fill="none" opacity=".55"/><path d="M16 8.5c1.8-3.4 5.2-4.6 8.6-3.4-1 3.4-4.4 4.6-8.6 3.4z" fill="url(#hgxLeaf)"/><ellipse cx="10.8" cy="14" rx="2.2" ry="3.4" fill="#fff" opacity=".5"/>',
  cherries: '<path d="M11 17c1.5-6 4.6-10 10-12.5M21.5 18c-.5-5 .2-9.5-.5-13.5" stroke="#3E7A22" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M21 4.5c3-2.2 6.4-1.3 7.6.8-3 2-5.4 1.2-7.6-.8z" fill="url(#hgxLeaf)"/><circle cx="10.5" cy="22" r="6.2" fill="url(#hgxRed)"/><circle cx="22" cy="23" r="6.2" fill="url(#hgxRed)"/><ellipse cx="8.4" cy="19.6" rx="1.8" ry="1.3" fill="#fff" opacity=".75"/><ellipse cx="19.9" cy="20.6" rx="1.8" ry="1.3" fill="#fff" opacity=".75"/>',
  eggplant: '<path d="M23 8.5c3 3.2 2.8 9.4-1.4 14.2-4.2 4.8-11.2 6.8-14.2 3.8s-.8-9 4.2-12.8c4.2-3.2 8.2-7.4 11.4-5.2z" fill="url(#hgxPurple)"/><path d="M20.5 6.2c2.2-1.2 5.4-.2 6.4 2.2-1.2.8-2.4 2.8-4.4 2.8-1-1.8-3-2.8-4.2-2 0-1.2 1-2.6 2.2-3z" fill="url(#hgxLeaf)"/><ellipse cx="12.5" cy="20" rx="1.8" ry="4.4" transform="rotate(42 12.5 20)" fill="#fff" opacity=".4"/>',
  banana: '<path d="M6.5 9.5c1.8 10.4 10.2 16.6 20.4 14.4 1.1-.6.4-2.2-.8-2.2-8.4.2-14.4-6-15.6-14.2-.6-2.4-4.4-1.8-4 2z" fill="url(#hgxYellow)"/><path d="M6.6 9.4 5.2 6.2l2.6.2z" fill="#6B4A12"/><path d="M9.6 11.4c2 7 7 11 13.4 12" stroke="#fff" stroke-width="1.3" opacity=".55" fill="none" stroke-linecap="round"/>',
  strawberry: '<path d="M16 9.5c6.4 0 10.2 3.2 9.2 8.4-1 6-6 10.6-9.2 10.6s-8.2-4.6-9.2-10.6C5.8 12.7 9.6 9.5 16 9.5z" fill="url(#hgxRed)"/><g fill="#FFE38A"><ellipse cx="12" cy="15" rx=".7" ry="1"/><ellipse cx="16" cy="14" rx=".7" ry="1"/><ellipse cx="20" cy="15" rx=".7" ry="1"/><ellipse cx="13.5" cy="19.5" rx=".7" ry="1"/><ellipse cx="18.5" cy="19.5" rx=".7" ry="1"/><ellipse cx="16" cy="24" rx=".7" ry="1"/></g><path d="M9.5 10c2.4-3 4.2-1.8 6.5-4.4 2.3 2.6 4.1 1.4 6.5 4.4-3.4 1.4-9.6 1.4-13 0z" fill="url(#hgxLeaf)"/>',
  melon: '<circle cx="16" cy="17" r="10.5" fill="url(#hgxGreen)"/><path d="M16 6.5c-3.5 4-3.5 17 0 21M16 6.5c3.5 4 3.5 17 0 21M6 15c5 2 15 2 20 0M6.5 21c5 1.6 14 1.6 19 0" stroke="#EFFFD0" stroke-width=".9" fill="none" opacity=".7"/><ellipse cx="11.5" cy="12.5" rx="2.4" ry="1.6" fill="#fff" opacity=".55"/>',
  watermelon: '<g transform="rotate(-18 16 16)"><path d="M3.5 12.5a12.5 12.5 0 0 0 25 0z" fill="#2F8F2E"/><path d="M5.2 12.5a10.8 10.8 0 0 0 21.6 0z" fill="#E9FFD6"/><path d="M6.6 12.5a9.4 9.4 0 0 0 18.8 0z" fill="url(#hgxRed)"/><g fill="#2A0A10"><ellipse cx="12" cy="16" rx=".8" ry="1.3"/><ellipse cx="16" cy="18.5" rx=".8" ry="1.3"/><ellipse cx="20" cy="16" rx=".8" ry="1.3"/></g><path d="M8 13.2h16" stroke="#fff" stroke-width="1" opacity=".45"/></g>',
  flower: '<g transform="translate(16 16)">' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6.6" rx="4.6" ry="6.6" transform="rotate(${a})" fill="url(#hgxPinkL)" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`).join('') + '<circle r="3.6" fill="url(#hgxHoney)"/><circle cx="-1" cy="-1" r="1.2" fill="#fff" opacity=".7"/></g>',
  drop: '<path d="M16 3.5c5.2 7.2 9.4 11.4 9.4 16.6a9.4 9.4 0 0 1-18.8 0c0-5.2 4.2-9.4 9.4-16.6z" fill="url(#hgxBlue)"/><ellipse cx="12.4" cy="19.5" rx="2.1" ry="3.8" fill="#fff" opacity=".65"/>',
  drops: '<path d="M11 6c3.6 5 6.4 7.8 6.4 11.4a6.4 6.4 0 0 1-12.8 0C4.6 13.8 7.4 11 11 6z" fill="url(#hgxBlue)"/><path d="M22.5 12c2.8 3.8 4.8 6 4.8 8.8a4.8 4.8 0 0 1-9.6 0c0-2.8 2-5 4.8-8.8z" fill="url(#hgxBlue)"/><path d="M15.5 21c2 2.8 3.4 4.2 3.4 6a3.4 3.4 0 0 1-6.8 0c0-1.8 1.4-3.2 3.4-6z" fill="url(#hgxBlue)"/><ellipse cx="8.6" cy="16.8" rx="1.4" ry="2.6" fill="#fff" opacity=".65"/><ellipse cx="20.8" cy="20" rx="1" ry="1.8" fill="#fff" opacity=".65"/>',
  wave: '<path d="M2.5 20.5c3.2-6 7-8.4 10.4-4.4 2.8 3.4 6.6 4.2 9.4.8 1.6-2 4-2.6 7.2-.6V28H2.5z" fill="url(#hgxBlue)"/><path d="M3 20c3-5 6.4-6.8 9.6-3.2" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/><circle cx="24" cy="9" r="1.6" fill="#BDEBFF"/><circle cx="20" cy="6" r="1" fill="#BDEBFF"/>',
  chili: '<path d="M23 8.5c2.2 8.4-4.2 18.2-15.6 19.4-2 .2-2.2-1.8-.2-2.2 8.2-1.8 11.4-9.2 10.4-16.2-.2-2 4.4-3.2 5.4-1z" fill="url(#hgxRed)"/><path d="M21.6 8.6c-.2-3.2 1.8-4.6 4.2-4.6" stroke="#3E7A22" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M19.8 11c.6 5-1.6 9.6-6 12.4" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5" stroke-linecap="round"/>',
  honey: '<path d="M8 12.5h16l-1.2 11.6a4.2 4.2 0 0 1-4.2 3.9h-5.2a4.2 4.2 0 0 1-4.2-3.9z" fill="url(#hgxHoney)"/><rect x="6.8" y="9" width="18.4" height="4.4" rx="2.2" fill="#B9852E"/><path d="M11 13.4c0 3 1.8 3.4 1.8 6.4" stroke="#FFE7A0" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="12" cy="22" rx="1.4" ry="2.6" fill="#fff" opacity=".45"/>',
  star: '<path d="M16 3l3.9 8 8.8 1.2-6.4 6.1 1.6 8.7L16 22.9 8.1 27l1.6-8.7-6.4-6.1 8.8-1.2z" fill="url(#hgxGold)" stroke="#FFF3C4" stroke-width=".8" stroke-linejoin="round"/><path d="M16 6.5l2.6 5.4 2.6.4" stroke="#fff" stroke-width="1.1" fill="none" opacity=".75" stroke-linecap="round"/>',
  sparkle: '<path d="M13 3c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" fill="url(#hgxGold)"/><path d="M23.5 15.5c.5 3.4 1.5 4.4 4.9 4.9-3.4.5-4.4 1.5-4.9 4.9-.5-3.4-1.5-4.4-4.9-4.9 3.4-.5 4.4-1.5 4.9-4.9z" fill="url(#hgxPinkL)"/><circle cx="7" cy="24" r="1.6" fill="#FFF3C4"/>',
  heart: '<path d="M16 27.5s-10.4-6.4-13.6-12.8C.4 10.4 2.6 5.4 7.2 4.8c2.9-.4 5.6 1 8.8 4.6 3.2-3.6 5.9-5 8.8-4.6 4.6.6 6.8 5.6 4.8 9.9C26.4 21.1 16 27.5 16 27.5z" fill="url(#hgxPinkL)" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/><ellipse cx="9.6" cy="10.4" rx="3.2" ry="2" transform="rotate(-35 9.6 10.4)" fill="#fff" opacity=".7"/>',
  gift: '<rect x="5" y="13" width="22" height="15" rx="2.4" fill="url(#hgxPink)"/><rect x="4" y="9.5" width="24" height="5.4" rx="2" fill="url(#hgxPinkL)"/><rect x="14" y="9.5" width="4" height="18.5" fill="url(#hgxGoldH)"/><path d="M16 9.5c-3.4-5.2-8.4-3-6.2-.6 1.6 1.4 4.4 1.2 6.2.6zM16 9.5c3.4-5.2 8.4-3 6.2-.6-1.6 1.4-4.4 1.2-6.2.6z" fill="url(#hgxGold)"/><path d="M6.5 15h5l-4 10z" fill="#fff" opacity=".3"/>',
  lemon: '<ellipse cx="16" cy="17" rx="11" ry="8.4" transform="rotate(-25 16 17)" fill="url(#hgxYellow)"/><path d="M25.5 11.5l2.2-1.4M6.5 22.5l-2.2 1.4" stroke="#D99A0A" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="12" cy="14.5" rx="3.2" ry="1.6" transform="rotate(-25 12 14.5)" fill="#fff" opacity=".6"/>',
  coconut: '<circle cx="16" cy="17" r="10.5" fill="url(#hgxBrown)"/><circle cx="16" cy="17" r="7.4" fill="#FFF8EE"/><circle cx="16" cy="17" r="5.6" fill="#EADBC6" opacity=".6"/><ellipse cx="11" cy="11.5" rx="2.6" ry="1.4" transform="rotate(-30 11 11.5)" fill="#fff" opacity=".35"/>',
  grapes: '<path d="M16 7c0-2 1.2-3.4 3-4" stroke="#3E7A22" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M17 6c3-2 6.4-1 7 1.4-3 1.6-5.4.8-7-1.4z" fill="url(#hgxLeaf)"/>' + [[11, 10], [16, 9.5], [21, 10], [13.5, 14.5], [18.5, 14.5], [11, 19], [16, 19], [21, 19], [13.5, 23.5], [18.5, 23.5], [16, 27.5]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="url(#hgxPurple)"/><circle cx="${p[0] - 1}" cy="${p[1] - 1}" r=".9" fill="#fff" opacity=".7"/>`).join(''),
  ice: '<path d="M16 4l10.5 6v12L16 28 5.5 22V10z" fill="url(#hgxIce)" stroke="#fff" stroke-width=".8"/><path d="M16 16 5.5 10M16 16l10.5-6M16 16v12" stroke="#fff" stroke-width="1" opacity=".75"/><path d="M8 11.5l4 2.3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
  rose: '<path d="M16 17v11" stroke="#3E7A22" stroke-width="1.8"/><path d="M16 23c3-3 6-2.4 7-1-2.6 2-5 2.2-7 1z" fill="url(#hgxLeaf)"/><circle cx="16" cy="12" r="8" fill="url(#hgxRed)"/><path d="M16 7.5c3 0 4.6 2.2 4 4.4-.6 2.6-4 3.6-5.6 1.8-1.4-1.6 0-3.6 1.6-3" stroke="#FFB3C2" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M10 13c1 3 4 5 8 4" stroke="#8A0A22" stroke-width="1" fill="none" opacity=".6"/>',
  gem: '<path d="M9 5h14l6 7-13 16L3 12z" fill="url(#hgxGem)"/><path d="M3 12h26M9 5l3 7 4 16M23 5l-3 7-4 16M12 12 16 5l4 7" stroke="#fff" stroke-width=".8" fill="none" opacity=".55"/><path d="M10 7h5l-2 4H7z" fill="#fff" opacity=".55"/>',
  coin: '<circle cx="16" cy="16" r="12.5" fill="url(#hgxGold)" stroke="#8A5A0E" stroke-width="1"/><circle cx="16" cy="16" r="9" fill="none" stroke="#FFF6D5" stroke-width="1.4" opacity=".9"/><path d="M16 10.5l1.7 3.6 3.9.4-2.9 2.6.8 3.9-3.5-2-3.5 2 .8-3.9-2.9-2.6 3.9-.4z" fill="#FFF6D5"/>',
  wheel: '<circle cx="16" cy="16" r="13" fill="url(#hgxGold)"/>' + [0, 1, 2, 3, 4, 5].map(i => { const a0 = (i * 60 - 120) * Math.PI / 180, a1 = (i * 60 - 60) * Math.PI / 180; return `<path d="M16 16L${(16 + 11 * Math.cos(a0)).toFixed(2)} ${(16 + 11 * Math.sin(a0)).toFixed(2)}A11 11 0 0 1 ${(16 + 11 * Math.cos(a1)).toFixed(2)} ${(16 + 11 * Math.sin(a1)).toFixed(2)}Z" fill="${['#F2A42E', '#E63FA8', '#6A3FE0'][i % 3]}"/>`; }).join('') + '<circle cx="16" cy="16" r="3.4" fill="url(#hgxGold)"/><circle cx="16" cy="16" r="1.6" fill="#E63FA8"/>',
  dice: '<path d="M16 3 27 9v13L16 29 5 22V9z" fill="#F7D3E6"/><path d="M16 3 27 9 16 15 5 9z" fill="#FFFFFF"/><path d="M16 15v14L5 22V9z" fill="#F2B6D5"/><path d="M16 15 27 9v13L16 29z" fill="#FBDDEB"/><ellipse cx="16" cy="9" rx="1.8" ry="1.1" fill="#D21C8E"/><circle cx="8.6" cy="15" r="1.3" fill="#B0127A"/><circle cx="12.4" cy="22.6" r="1.3" fill="#B0127A"/><circle cx="19.6" cy="15.6" r="1.3" fill="#D21C8E"/><circle cx="23.4" cy="20" r="1.3" fill="#D21C8E"/><circle cx="21.5" cy="17.8" r="1.3" fill="#D21C8E"/>',
  pad: '<path d="M9 9h14a6 6 0 0 1 6 6l.6 6.4a3.4 3.4 0 0 1-6 2.4L21 21H11l-2.6 2.8a3.4 3.4 0 0 1-6-2.4L3 15a6 6 0 0 1 6-6z" fill="url(#hgxPink)"/><path d="M9 13v5M6.5 15.5h5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="21" cy="14" r="1.5" fill="#FFE38A"/><circle cx="24" cy="17" r="1.5" fill="#FFE38A"/>',
  check: '<path d="M16 2.5l3.3 2.4 4-.2 1.3 3.8 3.4 2.2-1.2 3.9 1.2 3.9-3.4 2.2-1.3 3.8-4-.2L16 29.5l-3.3-2.4-4 .2-1.3-3.8L4 21.3l1.2-3.9L4 13.5l3.4-2.2 1.3-3.8 4 .2z" fill="url(#hgxPink)"/><path d="M11 16.5l3.4 3.4 6.6-7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
};
/* Une icône SVG prête à afficher */
function hmGameIconSvg(key, size){
  hmGamesEnsureStyle();
  return `<svg class="hg-ico" width="${size || 20}" height="${size || 20}" viewBox="0 0 32 32" aria-hidden="true">${HG_ICONS[key] || HG_ICONS.sparkle}</svg>`;
}
/* Cœur premium (pour les pluies de cœurs) */
function hmHeartSvg(size, ci){
  const c = [['#FF9ACB', '#E63FA8'], ['#FFC1D6', '#F0779E'], ['#FFF0B8', '#E8B54A'], ['#E3B8FF', '#9B3FE0']][ci % 4];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><defs><linearGradient id="hgHeart${ci}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>
    <path d="M12 21s-7.8-4.8-10.3-9.6C.2 8.1 1.8 4.4 5.4 3.9c2.2-.3 4.2.8 6.6 3.5 2.4-2.7 4.4-3.8 6.6-3.5 3.6.5 5.2 4.2 3.7 7.5C19.8 16.2 12 21 12 21z" fill="url(#hgHeart${ci})" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/>
    <ellipse cx="7.6" cy="8" rx="2.6" ry="1.6" transform="rotate(-35 7.6 8)" fill="#fff" opacity=".7"/></svg>`;
}
const HG_SPARK = (x, y, s, d) => `<path class="hg-twinkle" style="animation-delay:${d}s" d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="#FFF3C4"/>`;

/* =====================================================================
   STYLE (scènes, fenêtre de jeu, célébration, chat, réglages)
   ===================================================================== */
function hmGamesEnsureStyle(){
  if(!document.getElementById('hg-defs-global')){
    const d = document.createElement('div');
    d.id = 'hg-defs-global';
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;';
    d.innerHTML = HG_DEFS_GLOBAL;
    document.body.appendChild(d);
  }
  if(document.getElementById('hm-games-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-games-style';
  st.textContent = `
    .hg-ico{display:inline-block;vertical-align:-4px;flex-shrink:0;}
    .hg-sarrows{position:fixed;z-index:10045;display:none;flex-direction:column;gap:8px;}
    .hg-sarrows button{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(30,12,36,.9);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45),0 0 12px rgba(255,79,176,.25);backdrop-filter:blur(4px);}
    .hg-sarrows button:disabled{opacity:.3;cursor:default;}
    /* Bouton « Games » du live : léger effet LED */
    #hm-live-icon-games .hm-rail-icon{color:#F2D38A !important;border-radius:50%;animation:hgLed 3.6s ease-in-out infinite;}
    #hm-live-icon-games .hm-rail-label{color:#FFD873 !important;font-weight:800 !important;letter-spacing:.06em;text-shadow:0 0 3px rgba(255,216,115,.3);}
    @keyframes hgLed{0%,100%{box-shadow:0 0 2px rgba(255,216,115,.15),0 0 0 1px rgba(255,216,115,.25);}50%{box-shadow:0 0 6px rgba(230,63,168,.3),0 0 0 1px rgba(230,63,168,.35);}}

    /* ---- Fenêtre de jeu ---- */
    .hg-back{position:fixed;inset:0;z-index:10040;background:rgba(6,2,8,.7);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);display:flex;align-items:flex-end;justify-content:center;animation:hgFade .25s ease-out;}
    @keyframes hgFade{from{opacity:0;}to{opacity:1;}}
    .hg-sheet{width:100%;max-width:470px;max-height:94vh;overflow-y:auto;overflow-x:hidden;background:radial-gradient(120% 60% at 50% 45%,#2a0f2c 0%,#170a1b 55%,#100712 100%);color:#fff;border-radius:26px 26px 0 0;border:1px solid rgba(255,255,255,.08);border-bottom:none;padding:16px 18px calc(18px + env(safe-area-inset-bottom));font-family:inherit;box-shadow:0 -14px 50px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06);animation:hgUpSheet .35s cubic-bezier(.2,.9,.3,1);}
    @keyframes hgUpSheet{from{transform:translateY(40px);opacity:0;}to{transform:none;opacity:1;}}
    @media (min-width:700px){.hg-back{align-items:center;}.hg-sheet{border-radius:26px;border-bottom:1px solid rgba(255,255,255,.08);}}
    .hg-head{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
    .hg-head b{flex:1;font-size:22px;font-weight:900;letter-spacing:.02em;}
    .hg-x{background:none;border:none;color:#e9dff0;font-size:24px;cursor:pointer;line-height:1;padding:4px;}
    .hg-tabs{display:flex;gap:10px;margin-bottom:12px;}
    .hg-tab{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);color:#fff;border-radius:16px;padding:11px;font-weight:800;font-size:15px;cursor:pointer;transition:transform .15s;}
    .hg-tab.on{background:linear-gradient(100deg,#FFB347,#FF4FB0 55%,#D63BD9);border-color:transparent;box-shadow:0 6px 22px rgba(255,79,176,.4);}
    .hg-tab:active{transform:scale(.97);}
    .hg-bot{display:flex;gap:12px;align-items:center;background:linear-gradient(180deg,rgba(60,18,60,.75),rgba(40,12,42,.75));border:1px solid rgba(255,79,176,.22);border-radius:18px;padding:12px 14px;margin-bottom:6px;font-size:14.5px;line-height:1.45;}
    .hg-bot-av{width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE6F2,#FFB3D9 60%,#F07CB6);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 0 2px rgba(255,255,255,.18),0 4px 14px rgba(255,79,176,.35);}
    .hg-bot small{display:flex;align-items:center;gap:5px;color:#FF5DB8;font-weight:900;font-size:13px;letter-spacing:.04em;margin-bottom:2px;}
    .hg-info{margin:4px auto 10px;text-align:center;font-size:14px;color:#efe3f6;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);border-radius:14px;padding:10px 12px;}
    .hg-bal{display:flex;justify-content:center;gap:8px;align-items:center;font-size:20px;font-weight:900;color:#FFD34D;margin:6px 0 14px;text-shadow:0 0 14px rgba(255,200,60,.35);}
    .hg-go{width:100%;display:flex;align-items:center;justify-content:center;gap:12px;border:none;border-radius:999px;padding:17px;font-size:20px;font-weight:900;color:#fff;cursor:pointer;background:linear-gradient(100deg,#FFB347 0%,#FF4FB0 50%,#9B3FE0 100%);box-shadow:0 10px 30px rgba(255,79,176,.45),inset 0 1px 0 rgba(255,255,255,.35);letter-spacing:.01em;position:relative;overflow:hidden;}
    .hg-go::after{content:'';position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:hgSheen 2.8s ease-in-out infinite;}
    @keyframes hgSheen{0%,60%{left:-40%;}100%{left:130%;}}
    .hg-go small{font-size:14px;font-weight:800;opacity:.9;}
    .hg-go:disabled{opacity:.6;cursor:default;}
    .hg-result{margin-top:10px;text-align:center;font-size:17px;font-weight:900;color:#FFD34D;min-height:24px;display:flex;align-items:center;justify-content:center;gap:8px;}

    /* ---- Scènes ---- */
    .hg-scene{position:relative;height:300px;display:flex;align-items:center;justify-content:center;margin:2px -18px 0;overflow:hidden;}
    .hg-aura{position:absolute;left:50%;top:50%;width:320px;height:320px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(255,79,176,.35) 0%,rgba(155,63,224,.18) 40%,transparent 70%);filter:blur(6px);animation:hgAura 3.2s ease-in-out infinite alternate;}
    @keyframes hgAura{from{opacity:.65;transform:translate(-50%,-50%) scale(.92);}to{opacity:1;transform:translate(-50%,-50%) scale(1.06);}}
    .hg-bgheart{position:absolute;filter:blur(1.5px);opacity:.55;animation:hgFloat 5s ease-in-out infinite alternate;}
    @keyframes hgFloat{from{transform:translateY(8px) rotate(-8deg);}to{transform:translateY(-12px) rotate(8deg);}}
    .hg-pt{position:absolute;width:4px;height:4px;border-radius:50%;background:#FFE7A8;box-shadow:0 0 8px 2px rgba(255,150,210,.9);animation:hgTwPt 1.6s ease-in-out infinite alternate;}
    @keyframes hgTwPt{from{opacity:.15;transform:scale(.5);}to{opacity:1;transform:scale(1.3);}}
    /* Dé 3D */
    .hg-orbit{position:absolute;left:50%;top:58%;width:330px;height:120px;transform:translate(-50%,-50%) rotate(-8deg);overflow:visible;pointer-events:none;}
    .hg-orbit.back{z-index:1;} .hg-orbit.front{z-index:4;}
    .hg-orbit path{stroke-dasharray:60 16;animation:hgDash 2.2s linear infinite;}
    @keyframes hgDash{to{stroke-dashoffset:-152;}}
    .hg-platform{position:absolute;left:50%;top:80%;width:230px;height:46px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(255,120,200,.75) 0%,rgba(190,60,220,.35) 45%,transparent 72%);filter:blur(4px);z-index:0;}
    .hg-platform.flash{animation:hgPlat .6s ease-out;}
    @keyframes hgPlat{0%{transform:translate(-50%,-50%) scale(1.5);opacity:1;}100%{transform:translate(-50%,-50%) scale(1);opacity:1;}}
    .hg-cube-wrap{position:relative;z-index:3;width:120px;height:120px;perspective:800px;animation:hgBob 3.2s ease-in-out infinite;margin-top:-18px;}
    @keyframes hgBob{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
    .hg-cube-wrap.land{animation:hgCubeLand .6s cubic-bezier(.2,1.6,.4,1);}
    @keyframes hgCubeLand{0%{transform:translateY(16px) scale(1.12,.86);}55%{transform:translateY(-8px) scale(.96,1.05);}100%{transform:none;}}
    .hg-cube{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateX(-24deg) rotateY(36deg) rotateX(0deg) rotateY(0deg);}
    .hg-cube.idle{animation:hgIdle 10s linear infinite;}
    @keyframes hgIdle{from{transform:rotateX(-24deg) rotateY(36deg) rotateX(0deg) rotateY(0deg);}to{transform:rotateX(-24deg) rotateY(36deg) rotateX(0deg) rotateY(360deg);}}
    .hg-cube.rolling{animation:hgSpin .62s linear infinite;}
    @keyframes hgSpin{from{transform:rotateX(-24deg) rotateY(36deg) rotateX(0deg) rotateY(0deg);}to{transform:rotateX(-24deg) rotateY(36deg) rotateX(360deg) rotateY(720deg);}}
    .hg-face{position:absolute;inset:0;border-radius:24px;background:radial-gradient(circle at 26% 20%,#FFFFFF 0%,#FFEFF7 34%,#F9C6E0 78%,#EFA2C9 100%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.8),inset -12px -14px 24px rgba(214,40,140,.32),inset 10px 10px 16px rgba(255,255,255,.95);backface-visibility:hidden;-webkit-backface-visibility:hidden;}
    .hg-face svg{width:100%;height:100%;display:block;}
    .hg-core{position:absolute;inset:3px;background:#F3B3D3;border-radius:14px;}
    /* Roue */
    .hg-scene.wheel{height:340px;}
    .hg-wheel{width:min(82vw,318px);height:min(82vw,318px);position:relative;z-index:2;filter:drop-shadow(0 12px 28px rgba(0,0,0,.55)) drop-shadow(0 0 22px rgba(255,140,60,.25));}
    .hg-wheel-rot{transform-box:fill-box;transform-origin:center;transition:transform 4.6s cubic-bezier(.12,.72,.08,1);}
    .hg-pointer{position:absolute;top:calc(50% - min(41vw,159px) - 14px);left:50%;transform:translateX(-50%);z-index:4;filter:drop-shadow(0 4px 6px rgba(0,0,0,.55));}
    .hg-scene.spinning .hg-pointer{animation:hgTick .12s ease-in-out infinite alternate;}
    /* v5 : roue posée sur la scène HoneymoonCherry (image 1) */
    .hg-scene.wheelimg{height:auto;aspect-ratio:1024/1100;margin:2px -18px 0;background:#1a0a0e;border-radius:0;}
    .hg-scene.wheelimg .hg-bg{position:absolute;left:0;top:0;width:100%;height:auto;display:block;animation:hgKen 18s ease-in-out infinite alternate;transform-origin:30% 45%;}
    @keyframes hgKen{from{transform:scale(1);}to{transform:scale(1.04);}}
    .hg-scene.wheelimg::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,7,18,.35) 0%,transparent 18%,transparent 80%,rgba(16,7,18,.85) 100%);pointer-events:none;}
    .hg-wheel-pos{position:absolute;left:0;top:17.5%;width:62%;aspect-ratio:1;z-index:2;}
    .hg-wheel-pos .hg-wheel{width:100%;height:100%;}
    .hg-wheel-pos .hg-pointer{top:-5%;left:50%;width:15%;height:auto;}
    @keyframes hgTick{from{transform:translateX(-50%) rotate(-7deg);}to{transform:translateX(-50%) rotate(7deg);}}
    .hg-bulb{animation:hgBulb 1s ease-in-out infinite alternate;}
    .hg-bulb.b2{animation-delay:.5s;}
    .hg-scene.spinning .hg-bulb{animation-duration:.18s;}
    @keyframes hgBulb{from{opacity:.3;}to{opacity:1;}}
    .hg-winseg{opacity:0;}
    .hg-winseg.flash{animation:hgWin .35s ease-in-out 6 alternate;}
    @keyframes hgWin{from{opacity:0;}to{opacity:.55;}}

    /* ---- Célébration (scène de cinéma) ---- */
    .hg-party{position:fixed;inset:0;z-index:10060;pointer-events:none;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at center,rgba(60,10,55,.45) 0%,rgba(8,2,10,.82) 70%);animation:hgFade .35s ease-out;}
    .hg-party.out{animation:hgFadeOut .5s ease-in forwards;}
    @keyframes hgFadeOut{to{opacity:0;}}
    .hg-rays{position:absolute;left:50%;top:50%;width:760px;height:760px;margin:-380px 0 0 -380px;animation:hgRays 14s linear infinite;opacity:.9;}
    @keyframes hgRays{to{transform:rotate(360deg);}}
    .hg-stack{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:10px;transform:scale(.9);}
    .hg-party.big .hg-stack{transform:scale(1.08);}
    .hg-gift{overflow:visible;animation:hgGiftIn .6s cubic-bezier(.2,1.5,.4,1) both;}
    @keyframes hgGiftIn{0%{transform:scale(.2) translateY(60px);opacity:0;}100%{transform:none;opacity:1;}}
    .hg-giftbox{transform-box:fill-box;transform-origin:center bottom;animation:hgWiggle .4s .5s ease-in-out 2;}
    @keyframes hgWiggle{0%,100%{transform:rotate(0);}25%{transform:rotate(-5deg) scale(1.03);}75%{transform:rotate(5deg) scale(1.03);}}
    .hg-lid{transform-box:fill-box;transform-origin:left bottom;animation:hgLid .7s 1.25s cubic-bezier(.3,1.5,.5,1) forwards;}
    @keyframes hgLid{to{transform:translate(-14px,-44px) rotate(-28deg);}}
    .hg-coin{transform-box:fill-box;transform-origin:center;opacity:0;animation:hgCoin 1.1s 1.5s cubic-bezier(.2,1.3,.4,1) forwards;}
    @keyframes hgCoin{0%{opacity:0;transform:translateY(24px) scale(.5);}25%{opacity:1;}100%{opacity:1;transform:translateY(-78px) scale(1.2);}}
    .hg-coin-face{transform-box:fill-box;transform-origin:center;animation:hgFlip .6s 1.5s ease-in-out 3;}
    @keyframes hgFlip{0%,100%{transform:scaleX(1);}50%{transform:scaleX(.12);}}
    .hg-glow{transform-box:fill-box;transform-origin:center;animation:hgGlow 1.2s ease-in-out infinite alternate;}
    @keyframes hgGlow{from{opacity:.35;transform:scale(.88);}to{opacity:1;transform:scale(1.1);}}
    .hg-twinkle{transform-box:fill-box;transform-origin:center;animation:hgTw .9s ease-in-out infinite alternate;}
    @keyframes hgTw{from{opacity:.1;transform:scale(.3) rotate(0);}to{opacity:1;transform:scale(1.2) rotate(45deg);}}
    .hg-burst{position:absolute;left:50%;top:44%;width:0;height:0;}
    .hg-burst i{position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;opacity:0;animation:hgBurst 1.3s 1.3s cubic-bezier(.1,.8,.3,1) forwards;}
    @keyframes hgBurst{0%{opacity:1;transform:translate(0,0) scale(1);}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.3);}}
    .hg-tokens{display:flex;align-items:center;gap:8px;background:rgba(20,8,22,.85);border:1px solid rgba(255,211,77,.55);border-radius:999px;padding:7px 18px;color:#FFE3A6;font-weight:900;font-size:16px;opacity:0;animation:hgRise .5s 1.7s ease-out forwards;box-shadow:0 0 18px rgba(255,200,60,.25);}
    .hg-neon{display:flex;align-items:center;gap:12px;background:linear-gradient(180deg,rgba(40,8,40,.92),rgba(24,6,30,.92));border:2px solid #FF4FB0;border-radius:22px;padding:14px 26px;font-size:26px;font-weight:900;color:#fff;text-shadow:0 0 10px #FF4FB0,0 0 22px #FF4FB0;box-shadow:0 0 24px rgba(255,79,176,.75),inset 0 0 18px rgba(255,79,176,.35);opacity:0;animation:hgNeonIn .55s 1.9s cubic-bezier(.2,1.5,.4,1) forwards,hgNeon .5s 2.5s ease-in-out 6 alternate;max-width:88vw;}
    .hg-party.big .hg-neon{font-size:32px;padding:18px 32px;}
    @keyframes hgRise{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:none;}}
    @keyframes hgNeonIn{from{opacity:0;transform:scale(.4);}to{opacity:1;transform:scale(1);}}
    @keyframes hgNeon{from{box-shadow:0 0 24px rgba(255,79,176,.75),inset 0 0 18px rgba(255,79,176,.35);border-color:#FF4FB0;}to{box-shadow:0 0 50px rgba(255,79,176,1),0 0 90px rgba(155,63,224,.6),inset 0 0 26px rgba(255,79,176,.6);border-color:#FFD34D;}}
    .hg-heart{position:absolute;bottom:-60px;animation:hgUp linear forwards;opacity:0;z-index:2;}
    .hg-heart svg{display:block;animation:hgSway 1.4s ease-in-out infinite alternate;filter:drop-shadow(0 4px 10px rgba(255,79,176,.55));}
    @keyframes hgUp{0%{transform:translateY(0) scale(.5);opacity:0;}12%{opacity:1;}80%{opacity:.95;}100%{transform:translateY(-112vh) scale(1.15);opacity:0;}}
    @keyframes hgSway{from{transform:translateX(-14px) rotate(-10deg);}to{transform:translateX(14px) rotate(10deg);}}

    /* ---- Messages du jeu dans le chat (chat sombre) ---- */
    .hg-chat-row{padding:4px 0;}
    .hg-chat.win{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:7px 12px;border-radius:14px;font-size:12.5px;line-height:1.3;color:#fff;background:linear-gradient(90deg,rgba(60,16,58,.9),rgba(36,12,44,.9));border:1px solid rgba(255,79,176,.5);box-shadow:0 0 12px rgba(255,79,176,.15);}
    .hg-chat.win .hg-arrow{color:#FFD34D;font-weight:900;}
    .hg-botrow{display:flex;gap:10px;align-items:flex-start;padding:6px 0;}
    .hg-botrow .hg-bot-av{width:36px;height:36px;}
    .hg-botrow-main{flex:1;min-width:0;}
    .hg-botrow-head{display:flex;align-items:center;gap:5px;font-size:12.5px;margin-bottom:4px;}
    .hg-botrow-head b{color:#FF5DB8;font-weight:900;}
    .hg-botrow-head span{color:#a593b5;font-size:11px;margin-left:4px;}
    .hg-botpill{display:flex;align-items:center;gap:8px;background:linear-gradient(100deg,#FFE6F3,#F5E2FF);color:#3A1838;border-radius:16px;padding:7px 8px 7px 12px;font-size:12.5px;line-height:1.35;font-weight:600;}
    .hg-botpill span{flex:1;min-width:0;}
    .hg-chat-play{flex-shrink:0;border:none;border-radius:999px;padding:6px 16px;font-weight:900;font-size:13px;color:#fff;cursor:pointer;background:linear-gradient(100deg,#FF4FB0,#9B3FE0);box-shadow:0 4px 12px rgba(255,79,176,.4);}

    /* ---- Réglages créatrice ---- */
    .hg-ed{max-width:560px;}
    .hg-ed-card{border:1px solid rgba(217,183,101,.45);border-radius:20px;padding:0 14px 14px;margin-bottom:16px;overflow:hidden;background:linear-gradient(180deg,#1c0b12,#120709);color:#F6EADB;box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 24px rgba(200,16,46,.15);
      --text:#F6EADB;--bg:#0c0507;--border:rgba(217,183,101,.4);--text-muted:#C9B39C;}
    .hg-ed-hero{position:relative;height:260px;margin:0 -14px 12px;background-size:cover;background-repeat:no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:0 18px 14px;}
    .hg-ed-hero::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,7,9,0) 35%,rgba(18,7,9,.92) 100%),linear-gradient(90deg,rgba(18,7,9,.55),transparent 60%);}
    .hg-ed-hero-t{position:relative;font-family:'Great Vibes','Brush Script MT',cursive;font-size:46px;line-height:1;color:#FFF3C4;text-shadow:0 0 8px rgba(255,214,120,.9),0 0 22px rgba(255,150,60,.6),0 2px 3px rgba(0,0,0,.6);}
    .hg-ed-hero-s{position:relative;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#E9C46A;margin-top:4px;}
    .hg-ed-top{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
    .hg-ed-top b{flex:1;font-size:16px;}
    .hg-switch{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;cursor:pointer;}
    .hg-switch input{width:20px;height:20px;accent-color:#E63FA8;}
    .hg-prices{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px;}
    .hg-price{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--border,rgba(217,183,101,.35));background:none;color:var(--text,#fff);border-radius:999px;padding:7px 12px;font-weight:800;font-size:13px;cursor:pointer;position:relative;}
    .hg-price.on{background:linear-gradient(135deg,#F0B94A,#E63FA8);color:#fff;border-color:transparent;}
    .hg-price i{position:absolute;top:-8px;right:-6px;font-style:normal;font-size:11px;}
    .hg-slots{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;}
    @media (min-width:560px){.hg-slots{grid-template-columns:minmax(0,1fr) minmax(0,1fr);}}
    .hg-slot{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;}
    .hg-slot .hg-custom{flex-basis:100%;margin-left:32px;}
    .hg-slot > span{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#fff;flex-shrink:0;}
    .hg-slot select, .hg-slot input{flex:1;min-width:0;background:var(--bg,#120e14);color:var(--text,#fff);border:1px solid var(--border,rgba(217,183,101,.35));border-radius:10px;padding:9px;font-size:13.5px;}
    .hg-note{font-size:12px;color:var(--text-muted,#aaa);margin:4px 0 8px;line-height:1.5;}
    .hg-save{border:none;border-radius:14px;padding:12px 20px;font-weight:900;font-size:14px;color:#fff;cursor:pointer;background:linear-gradient(135deg,#F0B94A,#E63FA8);}
  `;
  document.head.appendChild(st);
}

/* =====================================================================
   SCÈNES SVG
   ===================================================================== */
const HG_SEG_FILL = ['url(#hgxSegRed)', 'url(#hgxSegBlack)', 'url(#hgxSegRed)', 'url(#hgxSegBlack)', 'url(#hgxSegRed)', 'url(#hgxSegBlack)'];
const HG_COLORS = ['#C8102E', '#2A1A1E', '#C8102E', '#2A1A1E', '#C8102E', '#2A1A1E'];
/* Images des scènes (à placer à la racine du site, à côté de index.html) */
const HG_IMG_WHEEL = (window.HG_IMG_DATA && window.HG_IMG_DATA.wheel) || 'hc-game-wheel.jpg';
const HG_IMG_WIN = (window.HG_IMG_DATA && window.HG_IMG_DATA.win) || 'hc-game-win.jpg';
const HG_IMG_SET_WHEEL = (window.HG_IMG_DATA && window.HG_IMG_DATA.setWheel) || 'hc-game-set-wheel.jpg'; // réglages de la créatrice (page Jeux)
const HM_ICON_GAMES = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`;
/* Petites étincelles et cœurs flous autour d'une scène */
function hmSceneDecor(n){
  let h = '<div class="hg-aura"></div>';
  for(let i = 0; i < n; i++){
    const a = Math.random() * Math.PI * 2, r = 38 + Math.random() * 12;
    h += `<i class="hg-pt" style="left:${(50 + r * Math.cos(a)).toFixed(1)}%;top:${(50 + r * Math.sin(a) * .9).toFixed(1)}%;animation-delay:${(Math.random() * 1.6).toFixed(2)}s;"></i>`;
  }
  [[12, 22, 30], [80, 14, 38], [86, 70, 24], [8, 72, 22]].forEach((p, i) => { h += `<span class="hg-bgheart" style="left:${p[0]}%;top:${p[1]}%;animation-delay:${i * .7}s;">${hmHeartSvg(p[2], i % 2)}</span>`; });
  return h;
}
/* ---- La Roue ---- */
function hmWheelSvg(actions){
  const R = 136, P = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [(r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)]; };
  const seg = (i, r) => { const [x0, y0] = P(i * 60 - 30, r), [x1, y1] = P(i * 60 + 30, r); return `M0 0L${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}Z`; };
  const lines = (s) => { if(s.length <= 11) return [s]; const w = s.split(' '); if(w.length < 2) return [s.slice(0, 11) + '…']; const mid = Math.ceil(w.length / 2); const a = w.slice(0, mid).join(' '), b = w.slice(mid).join(' '); return [a.length > 13 ? a.slice(0, 12) + '…' : a, b.length > 13 ? b.slice(0, 12) + '…' : b]; };
  const segs = actions.map((k, i) => {
    const a = hmGameAction(k), [ix, iy] = P(i * 60, 84), ls = lines(a.label);
    return `<path d="${seg(i, R)}" fill="${HG_SEG_FILL[i]}"/>
      <svg x="${(ix - 19).toFixed(1)}" y="${(iy - 30).toFixed(1)}" width="38" height="38" viewBox="0 0 32 32" style="overflow:visible"><g style="filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))">${HG_ICONS[a.i] || HG_ICONS.sparkle}</g></svg>
      ${ls.map((l, j) => `<text x="${ix}" y="${(+iy + 21 + j * 13).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff" style="paint-order:stroke;stroke:rgba(40,6,30,.55);stroke-width:3px;">${escText(l)}</text>`).join('')}
      <path class="hg-winseg" id="hg-ws-${i}" d="${seg(i, R)}" fill="#fff"/>`;
  }).join('');
  const divs = [0, 1, 2, 3, 4, 5].map(i => { const [x, y] = P(i * 60 - 30, R); return `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="url(#hgxGoldH)" stroke-width="2.4"/>`; }).join('');
  const bulbs = Array.from({ length: 24 }, (_, i) => { const [x, y] = P(i * 15, 146.5); return `<circle cx="${x}" cy="${y}" r="5.5" fill="#FFD27A" opacity=".55" filter="url(#hgxSoft)"/><circle class="hg-bulb ${i % 2 ? 'b2' : ''}" cx="${x}" cy="${y}" r="3.3" fill="#FFFBEA"/>`; }).join('');
  return `<svg class="hg-wheel" id="hg-wheel" viewBox="-158 -158 316 316">
    <circle r="156" fill="url(#hgxGold)"/>
    <circle r="152" fill="none" stroke="#FFF6D5" stroke-width="1.2" opacity=".6"/>
    <circle r="141" fill="#2A1206"/>
    <g class="hg-wheel-rot" id="hg-wheel-rot">
      ${segs}${divs}
      <circle r="${R}" fill="none" stroke="url(#hgxGold)" stroke-width="3"/>
    </g>
    <path d="M-136 0A136 136 0 0 1 136 0Z" fill="url(#hgxShine)" opacity=".16" pointer-events="none"/>
    ${bulbs}
    <circle r="36" fill="url(#hgxGold)"/><circle r="33" fill="none" stroke="#FFF6D5" stroke-width="1" opacity=".7"/><circle r="28" fill="url(#hgxHub)"/>
    <svg x="-17" y="-17" width="34" height="34" viewBox="0 0 32 32">${HG_ICONS.heart}</svg>
  </svg>`;
}
const HG_POINTER = `<svg class="hg-pointer" width="46" height="56" viewBox="0 0 46 56">
  <path d="M23 54 L4 18 Q4 6 23 3 Q42 6 42 18 Z" fill="url(#hgxGold)" stroke="#7A5210" stroke-width="1.4"/>
  <path d="M23 46 L10 19 Q11 10 23 8 Q35 10 36 19 Z" fill="#fff" opacity=".16"/>
  <path d="M23 9l8 8-8 9-8-9z" fill="url(#hgxGem)" stroke="#FFF3C4" stroke-width="1"/><path d="M19 13l4-4 2 4z" fill="#fff" opacity=".7"/>
</svg>`;
/* ---- Le Dé (vrai cube 3D) ---- */
function hmDicePips(n){
  const P = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] };
  return `<svg viewBox="0 0 100 100">${P[n].map(p => `<ellipse cx="${p[0] + .8}" cy="${p[1] + 1.4}" rx="9.6" ry="9.6" fill="#B4307E" opacity=".25"/><circle cx="${p[0]}" cy="${p[1]}" r="9.2" fill="url(#hgxPip)"/><ellipse cx="${p[0] - 2.6}" cy="${p[1] - 3}" rx="3" ry="2" fill="#fff" opacity=".55"/>`).join('')}</svg>`;
}
function hmDiceScene(){
  const faces = [[1, 'translateZ(60px)'], [6, 'rotateY(180deg) translateZ(60px)'], [3, 'rotateY(90deg) translateZ(60px)'], [4, 'rotateY(-90deg) translateZ(60px)'], [2, 'rotateX(90deg) translateZ(60px)'], [5, 'rotateX(-90deg) translateZ(60px)']];
  const orbit = (half) => `<svg class="hg-orbit ${half}" viewBox="0 0 330 120"><path d="${half === 'back' ? 'M15 60A150 40 0 0 1 315 60' : 'M15 60A150 40 0 0 0 315 60'}" fill="none" stroke="url(#hgxPink)" stroke-width="7" opacity=".55" filter="url(#hgxBlur)"/><path d="${half === 'back' ? 'M15 60A150 40 0 0 1 315 60' : 'M15 60A150 40 0 0 0 315 60'}" fill="none" stroke="url(#hgxPink)" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  return `<div class="hg-scene dice" id="hg-stage">${hmSceneDecor(14)}
    <div class="hg-platform" id="hg-plat"></div>
    ${orbit('back')}
    <div class="hg-cube-wrap" id="hg-cube-wrap"><div class="hg-cube idle" id="hg-cube">
      <div class="hg-core"></div><div class="hg-core" style="transform:rotateY(90deg)"></div><div class="hg-core" style="transform:rotateX(90deg)"></div>
      ${faces.map(f => `<div class="hg-face" style="transform:${f[1]}">${hmDicePips(f[0])}</div>`).join('')}
    </div></div>
    ${orbit('front')}
  </div>`;
}
const HG_DICE_ROT = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
/* ---- Le cadeau (célébration) ---- */
const HG_GIFT = `<svg class="hg-gift" width="190" height="200" viewBox="0 0 150 160">
  <circle class="hg-glow" cx="75" cy="92" r="74" fill="url(#hgxGlow)"/>
  <g class="hg-coin"><circle cx="75" cy="92" r="18" fill="url(#hgxGold)" stroke="#8A5A0E" stroke-width="1.5"/>
    <g class="hg-coin-face"><circle cx="75" cy="92" r="13" fill="none" stroke="#FFF6D5" stroke-width="1.6"/>
    <path d="M75 84l2.4 5 5.4.6-4 3.6 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.6 5.4-.6z" fill="#FFF6D5"/></g></g>
  <g class="hg-giftbox">
    <ellipse cx="75" cy="150" rx="52" ry="6" fill="#000" opacity=".35"/>
    <rect x="28" y="84" width="94" height="64" rx="9" fill="url(#hgxPink)"/>
    <rect x="75" y="84" width="47" height="64" rx="9" fill="url(#hgxPinkDark)" opacity=".5"/>
    <rect x="67" y="84" width="16" height="64" fill="url(#hgxGoldH)"/>
    <path d="M34 90 L62 90 L38 142 Z" fill="url(#hgxShine)" opacity=".5"/>
    <g class="hg-lid">
      <rect x="22" y="66" width="106" height="22" rx="8" fill="url(#hgxPink)" stroke="#FFD1EA" stroke-width="1"/>
      <rect x="22" y="78" width="106" height="10" rx="5" fill="url(#hgxPinkDark)" opacity=".5"/>
      <rect x="67" y="66" width="16" height="22" fill="url(#hgxGoldH)"/>
      <path d="M75 66 C55 38 30 50 50 64 C59 70 70 69 75 66Z" fill="url(#hgxGold)" stroke="#8A5E14" stroke-width="1"/>
      <path d="M75 66 C95 38 120 50 100 64 C91 70 80 69 75 66Z" fill="url(#hgxGold)" stroke="#8A5E14" stroke-width="1"/>
      <path d="M58 56 C63 52 70 57 72 63" fill="none" stroke="#FFF6D5" stroke-width="1.6" opacity=".85"/>
      <ellipse cx="75" cy="66" rx="7.5" ry="6.4" fill="url(#hgxGold)" stroke="#8A5E14" stroke-width="1"/>
    </g>
  </g>
  ${HG_SPARK(22, 48, 8, 0)}${HG_SPARK(130, 40, 10, .35)}${HG_SPARK(134, 120, 7, .7)}${HG_SPARK(14, 118, 6, .2)}${HG_SPARK(75, 18, 7, .55)}
</svg>`;
function hmRaysSvg(){
  const n = 18;
  return `<svg class="hg-rays" viewBox="-380 -380 760 760"><defs><radialGradient id="hgxRay" cx="0" cy="0" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".55"/><stop offset=".55" stop-color="#FF4FB0" stop-opacity=".18"/><stop offset="1" stop-color="#9B3FE0" stop-opacity="0"/></radialGradient></defs>
    ${Array.from({ length: n }, (_, i) => { const a = i * 360 / n * Math.PI / 180, b = (i * 360 / n + 8) * Math.PI / 180; return `<path d="M0 0L${(380 * Math.cos(a)).toFixed(1)} ${(380 * Math.sin(a)).toFixed(1)}L${(380 * Math.cos(b)).toFixed(1)} ${(380 * Math.sin(b)).toFixed(1)}Z" fill="url(#hgxRay)"/>`; }).join('')}</svg>`;
}

/* =====================================================================
   DONNÉES, BRANCHEMENT, RAPPELS
   ===================================================================== */
function hmGamesClean(raw){
  const g = raw || {}, out = {};
  ['wheel', 'dice'].forEach(k => {
    const x = g[k] || {};
    const acts = Array.isArray(x.actions) && x.actions.length === 6 ? x.actions.slice() : HM_GAME_DEFAULTS[k].slice();
    const price = Number(x.price) >= 5 && Number(x.price) <= 50 ? Math.round(Number(x.price)) : (k === 'wheel' ? 10 : 25);
    out[k] = { on: x.on === true, price, actions: acts };
  });
  return out;
}
async function hmGamesLoad(creatorId){
  try{
    const d = await db.collection('profiles').doc(creatorId).get();
    return hmGamesClean(d.exists ? (d.data() || {}).games : null);
  }catch(e){ console.error('games load error', e); return hmGamesClean(null); }
}
function hmGamesWireViewer(room, displayName, creatorId, creatorName){
  hmGamesEnsureStyle();
  Object.assign(hmGames, { role: 'viewer', room, name: displayName, creatorId, creatorName: creatorName || '' });
  const btn = document.getElementById('hm-live-icon-games');
  if(btn) btn.onclick = () => hmGamesOpenViewer();
  hmGamesLoad(creatorId).then(cfg => { hmGames.cfg = cfg; hmGamesStartReminders(); });
}
function hmGamesWireCreator(room, creatorId, creatorName){
  hmGamesEnsureStyle();
  Object.assign(hmGames, { role: 'creator', room, name: creatorName || '', creatorId, creatorName: creatorName || '' });
  const btn = document.getElementById('hm-live-icon-games');
  if(btn) btn.onclick = () => hmGamesOpenEditorModal(creatorId);
}
function hmGamesStop(){
  clearTimeout(hmGames.timer);
  document.querySelectorAll('.hg-back, .hg-party').forEach(n => n.remove());
  hmGames = Object.assign(hmGames, { role: '', room: null, cfg: null, timer: null, busy: false, queue: [], showing: false });
}
const hgTime = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const HG_CHERRY_AV = (s) => `<span class="hg-bot-av">${hmGameIconSvg('cherries', s || 30)}</span>`;
/* Cherry Bot rappelle de jouer de temps en temps (jamais la même phrase deux fois de suite) */
function hmGamesStartReminders(){
  clearTimeout(hmGames.timer);
  if(typeof hmCherryLiveStart === 'function') return; // v4 : c'est HoneymoonCherry (cherrylive.js) qui invite à jouer
  const cfg = hmGames.cfg;
  if(!cfg || !(cfg.wheel.on || cfg.dice.on)) return;
  const next = (first) => {
    const wait = first ? (2 + Math.random() * 2) * 60000 : (6 + Math.random() * 5) * 60000;
    hmGames.timer = setTimeout(() => {
      if(!hmGames.room) return;
      hmGamesBotRow(hmGameBotLine(cfg.wheel.on ? cfg.wheel.price : cfg.dice.price, hmGames.creatorName));
      next(false);
    }, wait);
  };
  next(true);
}
function hmGamesAppend(row){
  const list = document.getElementById('hm-live-chat-list');
  if(!list) return;
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
}
function hmGamesBotRow(text){
  hmGamesEnsureStyle();
  const row = document.createElement('div');
  row.className = 'hg-botrow';
  row.innerHTML = `${HG_CHERRY_AV(24)}<div class="hg-botrow-main"><div class="hg-botrow-head"><b>Cherry Bot</b>${hmGameIconSvg('check', 15)}<span>${hgTime()}</span></div>
    <div class="hg-botpill"><span>${escText(text)}</span><button type="button" class="hg-chat-play">${tr('Jouer', 'Play')}</button></div></div>`;
  row.querySelector('.hg-chat-play').onclick = () => hmGamesOpenViewer();
  hmGamesAppend(row);
}
/* Compatibilité v1/v2 */
function hmGamesChatRow(kind, html){
  const row = document.createElement('div');
  row.className = 'hg-chat-row';
  row.innerHTML = `<div class="hg-chat ${kind}">${html}</div>`;
  const play = row.querySelector('.hg-chat-play');
  if(play) play.onclick = () => hmGamesOpenViewer();
  hmGamesAppend(row);
}

/* =====================================================================
   FENÊTRE DE JEU (membre)
   ===================================================================== */
async function hmGamesOpenViewer(tab){
  if(!memberAuth || !memberAuth.currentUser || memberAuth.currentUser.isAnonymous){ promptSignupForMembersOnly('tip'); return; }
  hmGamesEnsureStyle();
  const cfg = hmGames.cfg = await hmGamesLoad(hmGames.creatorId);
  const games = ['wheel', 'dice'].filter(k => cfg[k].on);
  if(!games.length){ toast(tr('La créatrice n’a pas encore activé ses jeux 🎮', 'The creator hasn’t turned on her games yet 🎮')); return; }
  let game = games.includes(tab) ? tab : games[0];
  document.querySelectorAll('.hg-back').forEach(n => n.remove());
  const back = document.createElement('div');
  back.className = 'hg-back';
  back.innerHTML = `<div class="hg-sheet" role="dialog">
    <div class="hg-head">${hmGameIconSvg('pad', 34)}<b>GAMES</b><button type="button" class="hg-x" aria-label="close">✕</button></div>
    ${games.length > 1 ? `<div class="hg-tabs">${games.map(k => `<button type="button" class="hg-tab" data-g="${k}">${hmGameIconSvg(k === 'dice' ? 'dice' : 'wheel', 22)} ${k === 'dice' ? tr('Le Dé', 'Dice') : tr('La Roue', 'Wheel')}</button>`).join('')}</div>` : ''}
    <div class="hg-bot">${HG_CHERRY_AV(32)}<div><small>CHERRY BOT ${hmGameIconSvg('check', 15)}</small><span id="hg-bot-text"></span></div></div>
    <div id="hg-stage-wrap"></div>
    <div class="hg-info" id="hg-info"></div>
    <div class="hg-bal">${hmGameIconSvg('coin', 24)} ${tr('Ton solde', 'Your balance')} : <span id="hg-bal">…</span></div>
    <button type="button" class="hg-go" id="hg-go"></button>
    <div class="hg-result" id="hg-result"></div>
  </div>`;
  document.body.appendChild(back);
  const close = () => { if(!hmGames.busy) back.remove(); };
  back.querySelector('.hg-x').onclick = close;
  back.onclick = (e) => { if(e.target === back) close(); };
  const render = () => {
    const g = cfg[game];
    back.querySelectorAll('.hg-tab').forEach(b => b.classList.toggle('on', b.dataset.g === game));
    back.querySelector('#hg-bot-text').textContent = hmGameBotLine(g.price, hmGames.creatorName, game);
    hmGames.wheelRot = 0;
    back.querySelector('#hg-stage-wrap').innerHTML = game === 'wheel'
      ? `<div class="hg-scene wheelimg" id="hg-stage"><img class="hg-bg" src="${HG_IMG_WHEEL}" alt=""><div class="hg-wheel-pos">${HG_POINTER}${hmWheelSvg(g.actions)}</div></div>`
      : hmDiceScene();
    back.querySelector('#hg-info').innerHTML = (game === 'wheel'
      ? tr('La roue tourne et choisit une des 6 actions.', 'The wheel spins and picks one of the 6 actions.')
      : tr('6 surprises cachées… Le dé choisit pour toi !', '6 hidden surprises… The dice picks for you!')) + ` <b style="color:#FFD34D;white-space:nowrap;">· ${g.price} ${hmGameIconSvg('coin', 16)}</b>`;
    back.querySelector('#hg-go').innerHTML = `${hmGameIconSvg(game === 'wheel' ? 'wheel' : 'dice', 28)} ${game === 'wheel' ? tr('Faire tourner la roue', 'Spin the wheel') : tr('Lancer le dé', 'Roll the dice')} <small>· ${g.price}</small>`;
    back.querySelector('#hg-result').innerHTML = '';
  };
  back.querySelectorAll('.hg-tab').forEach(b => b.onclick = () => { if(hmGames.busy) return; game = b.dataset.g; render(); });
  back.querySelector('#hg-go').onclick = () => hmGamesPlay(game, back);
  render();
  hmGamesSheetArrows(back);
  if(typeof getMemberTokenBalance === 'function') getMemberTokenBalance().then(n => { const e = back.querySelector('#hg-bal'); if(e) e.textContent = n; });
}
async function hmGamesPlay(game, back){
  if(hmGames.busy) return;
  const goBtn = back.querySelector('#hg-go');
  hmGames.busy = true; goBtn.disabled = true;
  const hideAmount = typeof getMemberHideTipAmountPref === 'function' ? await getMemberHideTipAmountPref() : false;
  const cube = back.querySelector('#hg-cube');
  if(game === 'dice' && cube){ cube.classList.remove('idle'); cube.classList.add('rolling'); }
  const r = await hmTokensApi('game', { creatorId: hmGames.creatorId, game, name: hmGames.name, hideAmount });
  if(!r.ok){
    hmGames.busy = false; goBtn.disabled = false;
    if(cube){ cube.classList.remove('rolling'); cube.classList.add('idle'); }
    if(r.status === 409) toast(tr('Ce jeu vient d’être modifié par la créatrice, réessaie.', 'The creator just changed this game, try again.'));
    else toast(hmTokensFailToast(r));
    if(r.status === 402 && typeof openTokenPackModal === 'function') openTokenPackModal(hmGames.creatorId);
    return;
  }
  const { index, action, balance, price } = r.data;
  if(typeof setLiveBalanceDisplay === 'function') setLiveBalanceDisplay(balance);
  const balEl = back.querySelector('#hg-bal'); if(balEl) balEl.textContent = balance;
  if(typeof creditMemberUxdFromTokens === 'function') creditMemberUxdFromTokens(price);
  const finish = () => {
    const a = hmGameAction(action);
    const res = back.querySelector('#hg-result'); if(res) res.innerHTML = `${hmGameIconSvg(a.i, 24)} ${escText(a.label)}`;
    const msg = { type: 'game', game, name: hmGames.name, amount: price, hideAmount, index, action };
    try{ hmGames.room && hmGames.room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify(msg)), { reliable: true }); }catch(e){ console.error('game publish error', e); }
    hmGamesOnResult(msg, true);
    hmGames.busy = false; goBtn.disabled = false;
  };
  if(game === 'wheel'){
    const stage = back.querySelector('#hg-stage'), rot = back.querySelector('#hg-wheel-rot');
    const target = (360 - index * 60) % 360, cur = hmGames.wheelRot;
    hmGames.wheelRot = cur + 360 * 6 + (((target - (cur % 360)) % 360) + 360) % 360;
    if(stage) stage.classList.add('spinning');
    if(rot) rot.style.transform = `rotate(${hmGames.wheelRot}deg)`;
    hmGamesTicks(4.5);
    setTimeout(() => {
      if(stage) stage.classList.remove('spinning');
      const ws = back.querySelector('#hg-ws-' + index); if(ws) ws.classList.add('flash');
      setTimeout(finish, 700);
    }, 4650);
  } else {
    const [ax, ay] = HG_DICE_ROT[index + 1];
    setTimeout(() => {
      if(!cube){ finish(); return; }
      cube.classList.remove('rolling');
      cube.style.transition = 'none';
      cube.style.transform = 'rotateX(-24deg) rotateY(36deg) rotateX(0deg) rotateY(0deg)';
      void cube.offsetWidth;
      cube.style.transition = 'transform 1.6s cubic-bezier(.15,.85,.25,1)';
      hmGamesTicks(1.5);
      cube.style.transform = `rotateX(-24deg) rotateY(36deg) rotateX(${ax + 720}deg) rotateY(${ay + 1080}deg)`;
      setTimeout(() => {
        const w = back.querySelector('#hg-cube-wrap'), pl = back.querySelector('#hg-plat');
        if(w){ w.classList.remove('land'); void w.offsetWidth; w.classList.add('land'); }
        if(pl){ pl.classList.remove('flash'); void pl.offsetWidth; pl.classList.add('flash'); }
        setTimeout(finish, 650);
      }, 1600);
    }, 500);
  }
}

/* =====================================================================
   RÉSULTAT : reçu de la room (ou de soi-même) → chat + scène de cinéma
   ===================================================================== */
function hmGamesOnResult(msg, mine){
  hmGamesEnsureStyle();
  const a = hmGameAction(msg.action);
  const amount = Number(msg.amount) || 0;
  const isCreator = hmGames.role === 'creator';
  // La créatrice voit toujours le montant (litiges) ; le public, sauf si le membre l'a caché.
  const showAmount = isCreator || mine || !msg.hideAmount;
  hmGamesChatRow('win', `${hmGameIconSvg(msg.game === 'dice' ? 'dice' : 'wheel', 20)} <b>${escText(msg.name || '?')}</b> ${msg.game === 'dice' ? tr('a lancé le Dé', 'rolled the Dice') : tr('a fait tourner la Roue', 'spun the Wheel')}${showAmount ? ` · <b>${amount}</b> ${hmGameIconSvg('coin', 15)}` : ''} <span class="hg-arrow">→</span> ${hmGameIconSvg(a.i, 20)} <b>${escText(a.label)}</b>`);
  if(typeof registerTip === 'function') registerTip(msg.name || '?', amount, !!msg.hideAmount); // objectif + roi du live, comme un tip
  hmGames.queue.push({ msg, a, showAmount, big: isCreator });
  hmGamesNextParty();
}
function hmGamesWinStyle(){
  if(document.getElementById('hg-win-style')) return;
  if(!document.getElementById('hg-font-script')){
    const l = document.createElement('link'); l.id = 'hg-font-script'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap';
    document.head.appendChild(l);
  }
  const st = document.createElement('style');
  st.id = 'hg-win-style';
  st.textContent = `
    .hg-win{position:fixed;inset:0;z-index:10060;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(40,8,20,.7),rgba(6,2,6,.94));animation:hgFade .45s ease-out;pointer-events:none;}
    .hg-win.out{animation:hgFadeOut .6s ease-in forwards;}
    .hg-win-frame{position:relative;width:min(96vw,720px,calc(86vh * 1312 / 1199));aspect-ratio:1312/1199;border-radius:20px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,211,77,.35),0 24px 70px rgba(0,0,0,.7),0 0 60px rgba(200,16,46,.35);animation:hgWinIn .9s cubic-bezier(.2,.9,.3,1);}
    @keyframes hgWinIn{from{transform:scale(1.12);filter:blur(8px) brightness(.4);}to{transform:none;filter:none;}}
    .hg-win-img{position:absolute;inset:0;width:100%;height:100%;display:block;animation:hgKen2 7s ease-out forwards;transform-origin:50% 62%;}
    @keyframes hgKen2{from{transform:scale(1);}to{transform:scale(1.06);}}
    /* lumière qui sort de la boîte */
    .hg-win-glow{position:absolute;left:49.5%;top:63%;width:46%;aspect-ratio:1;transform:translate(-50%,-50%) scale(0);border-radius:50%;background:radial-gradient(circle,rgba(255,244,200,.95) 0%,rgba(255,190,80,.6) 25%,rgba(255,60,110,.25) 50%,transparent 70%);mix-blend-mode:screen;animation:hgBoxGlow 1s .35s cubic-bezier(.2,1.4,.4,1) forwards,hgBoxPulse 1.4s 1.4s ease-in-out infinite alternate;}
    @keyframes hgBoxGlow{to{transform:translate(-50%,-50%) scale(1);}}
    @keyframes hgBoxPulse{from{opacity:.75;}to{opacity:1;}}
    .hg-win-rays{position:absolute;left:-5.5%;top:2.8%;width:110%;height:auto;aspect-ratio:1;margin:0;opacity:0;mix-blend-mode:screen;animation:hgRaysIn .8s .5s forwards,hgRays 16s linear infinite;}
    @keyframes hgRaysIn{to{opacity:.8;}}
    /* cœurs qui s'envolent de la boîte */
    .hg-win-heart{position:absolute;left:var(--x);top:62%;opacity:0;animation:hgFly var(--d) var(--w) cubic-bezier(.2,.7,.4,1) forwards;z-index:3;}
    .hg-win-heart svg{display:block;filter:drop-shadow(0 0 8px rgba(255,80,120,.7));animation:hgSway 1.2s ease-in-out infinite alternate;}
    @keyframes hgFly{0%{opacity:0;transform:translate(0,0) scale(.3);}12%{opacity:1;}100%{opacity:0;transform:translate(var(--dx),-70vh) scale(1.15);}}
    .hg-win-spark{position:absolute;left:49.5%;top:62%;width:0;height:0;z-index:3;}
    .hg-win-spark i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#FFE7A8;box-shadow:0 0 10px #FFD34D;opacity:0;animation:hgBurst 1.4s .45s cubic-bezier(.1,.8,.3,1) forwards;}
    /* le gain, à la place de « La Bonne Nouvelle ! » */
    .hg-win-veil{position:absolute;left:55%;top:30%;width:52%;height:24%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(40,14,24,.55) 0%,rgba(40,14,24,.25) 55%,transparent 75%);filter:blur(6px);}
    .hg-win-title{position:absolute;left:55%;top:30%;width:52%;transform:translate(-50%,-50%) rotate(-4deg);text-align:center;font-family:'Great Vibes','Brush Script MT',cursive;font-size:calc(var(--fw) * .085);line-height:1.02;color:#FFF3C4;
      text-shadow:0 0 6px rgba(255,214,120,.95),0 0 18px rgba(255,170,60,.75),0 0 40px rgba(255,90,60,.5),0 2px 2px rgba(80,30,0,.6);
      clip-path:inset(0 100% 0 0);animation:hgWrite 1.4s .9s cubic-bezier(.4,0,.2,1) forwards,hgShine 1.6s 2.4s ease-in-out infinite alternate;}
    .hg-win-title.long{font-size:calc(var(--fw) * .064);}
    @keyframes hgWrite{to{clip-path:inset(0 -10% 0 0);}}
    @keyframes hgShine{from{filter:brightness(1);}to{filter:brightness(1.25);}}
    .hg-win-sub{position:absolute;left:55%;top:44.5%;transform:translateX(-50%);display:flex;align-items:center;gap:7px;white-space:nowrap;background:rgba(20,6,12,.78);border:1px solid rgba(255,211,77,.6);border-radius:999px;padding:5px 14px;color:#FFE3A6;font-weight:900;font-size:calc(var(--fw) * .026 + 4px);box-shadow:0 0 16px rgba(255,180,60,.35);opacity:0;animation:hgRise .6s 2.1s ease-out forwards;}
  `;
  document.head.appendChild(st);
}
function hmGamesNextParty(){
  if(hmGames.showing || !hmGames.queue.length) return;
  hmGames.showing = true;
  hmGamesWinStyle();
  const { msg, a, showAmount, big } = hmGames.queue.shift();
  const party = document.createElement('div');
  party.className = 'hg-win';
  const hearts = Array.from({ length: 26 }, () => {
    const x = 36 + Math.random() * 28, dx = (Math.random() * 60 - 30).toFixed(0) + 'vw', d = (2.4 + Math.random() * 2).toFixed(2) + 's', w = (.5 + Math.random() * 2.2).toFixed(2) + 's', s = Math.round(16 + Math.random() * 26);
    return `<span class="hg-win-heart" style="--x:${x.toFixed(1)}%;--dx:${dx};--d:${d};--w:${w};">${hmHeartSvg(s, Math.floor(Math.random() * 4))}</span>`;
  }).join('');
  const sparks = Array.from({ length: 26 }, (_, i) => { const g = i / 26 * Math.PI * 2, r = 80 + Math.random() * 140; return `<i style="--x:${(Math.cos(g) * r).toFixed(0)}px;--y:${(Math.sin(g) * r - 40).toFixed(0)}px;animation-delay:${(.45 + Math.random() * .3).toFixed(2)}s;"></i>`; }).join('');
  const label = a.label + ' !';
  party.innerHTML = `<div class="hg-win-frame">
      <img class="hg-win-img" src="${HG_IMG_WIN}" alt="">
      ${hmRaysSvg().replace('class="hg-rays"', 'class="hg-win-rays"')}
      <div class="hg-win-glow"></div>
      <div class="hg-win-spark">${sparks}</div>
      ${hearts}
      <div class="hg-win-veil"></div>
      <div class="hg-win-title ${label.length > 14 ? 'long' : ''}">${escText(label)}</div>
      <div class="hg-win-sub">${hmGameIconSvg(msg.game === 'dice' ? 'dice' : 'wheel', 20)} ${escText(msg.name || '?')}${showAmount ? ` · ${Number(msg.amount) || 0} ${hmGameIconSvg('coin', 16)}` : ''}</div>
    </div>`;
  document.body.appendChild(party);
  const frame = party.querySelector('.hg-win-frame');
  const fit = () => frame.style.setProperty('--fw', frame.getBoundingClientRect().width + 'px');
  fit();
  hmGamesWinSound();
  setTimeout(() => {
    party.classList.add('out');
    setTimeout(() => { party.remove(); hmGames.showing = false; hmGamesNextParty(); }, 600);
  }, big ? 8000 : 6800);
}
/* ---------- Sons (aucun fichier : générés par le navigateur) ---------- */
let hgAudio = null;
function hgCtx(){
  try{ const C = window.AudioContext || window.webkitAudioContext; if(!C) return null; if(!hgAudio) hgAudio = new C(); if(hgAudio.state === 'suspended') hgAudio.resume(); return hgAudio; }catch(e){ return null; }
}
/* tic-tac de la roue (ralentit jusqu'à l'arrêt) */
function hmGamesTicks(sec){
  const ctx = hgCtx(); if(!ctx) return;
  let t = 0, gap = .045;
  while(t < sec){
    const at = ctx.currentTime + t, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square'; o.frequency.value = 1700;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.05, at + .003); g.gain.exponentialRampToValueAtTime(0.0001, at + .03);
    o.connect(g); g.connect(ctx.destination); o.start(at); o.stop(at + .035);
    t += gap; gap *= 1.075;
  }
}
/* « Waouh, super !! » + foule qui applaudit + carillon */
function hmGamesWinSound(){
  const ctx = hgCtx();
  if(ctx){
    try{
      const now = ctx.currentTime + .9;
      // foule : bruit filtré avec une enveloppe
      const len = ctx.sampleRate * 2.4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 900));
      const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = .6;
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.16, now + .25); g.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
      src.connect(bp); bp.connect(g); g.connect(ctx.destination); src.start(now);
      // carillon
      [784, 988, 1175, 1568, 2093].forEach((f, i) => { const o = ctx.createOscillator(), gg = ctx.createGain(), at = now + .1 + i * .09; o.type = 'sine'; o.frequency.value = f; gg.gain.setValueAtTime(0.0001, at); gg.gain.exponentialRampToValueAtTime(0.1, at + .02); gg.gain.exponentialRampToValueAtTime(0.0001, at + .5); o.connect(gg); gg.connect(ctx.destination); o.start(at); o.stop(at + .55); });
    }catch(e){}
  }
  // voix : « Waouh ! Super ! »
  try{
    if(!window.speechSynthesis) return;
    const fr = typeof LANG === 'undefined' || LANG === 'fr';
    const u = new SpeechSynthesisUtterance(fr ? 'Waaaouh ! Super !' : 'Woooow! Awesome!');
    const voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith(fr ? 'fr' : 'en'));
    const fem = voices.find(v => /female|amelie|amélie|audrey|aurelie|marie|julie|denise|celine|samantha|zira|google/i.test(v.name));
    if(fem || voices[0]) u.voice = fem || voices[0];
    u.lang = fr ? 'fr-FR' : 'en-US'; u.pitch = 1.45; u.rate = 1.05; u.volume = 1;
    setTimeout(() => { try{ speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }, 1000);
  }catch(e){}
}
function hmGamesChime(){ hmGamesWinSound(); }

/* ---------- Réglages de la créatrice (tableau de bord + live) ---------- */
function hmGamesRenderEditor(container, creatorId){
  if(!container) return;
  hmGamesEnsureStyle();
  hmGamesWinStyle(); // charge la police manuscrite
  container.innerHTML = `<p class="hg-note">${tr('Chargement…', 'Loading…')}</p>`;
  hmGamesLoad(creatorId).then(cfg => {
    const opt = (sel) => HM_GAME_ACTIONS.map(a => `<option value="${a.k}" ${a.k === sel ? 'selected' : ''}>${a.e} ${escText(tr(a.fr, a.en))}</option>`).join('')
      + `<option value="__custom" ${sel && !HM_GAME_ACTIONS.some(a => a.k === sel) ? 'selected' : ''}>✏️ ${tr('Action perso…', 'Custom action…')}</option>`;
    const block = (k) => {
      const g = cfg[k];
      return `<div class="hg-ed-card" data-game="${k}">
        <div class="hg-ed-hero" style="background-image:url('${k === 'dice' ? HG_IMG_WHEEL : HG_IMG_SET_WHEEL}');background-position:${k === 'dice' ? '88% 18%' : '62% 12%'};">
          <div class="hg-ed-hero-t">${k === 'dice' ? tr('Le Dé', 'The Dice') : tr('La Roue', 'The Wheel')}</div>
          <div class="hg-ed-hero-s">HoneymoonCherry · ${tr('Jeux du live', 'Live games')}</div>
        </div>
        <div class="hg-ed-top">${hmGameIconSvg(k === 'dice' ? 'dice' : 'wheel', 30)}<b>${k === 'dice' ? tr('Le Dé (surprise)', 'The Dice (surprise)') : tr('La Roue', 'The Wheel')}</b>
          <label class="hg-switch"><input type="checkbox" class="hg-on" ${g.on ? 'checked' : ''}> ${tr('Activé', 'On')}</label></div>
        <p class="hg-note">${k === 'dice' ? tr('Les membres ne voient pas les actions avant de lancer : c’est la surprise !', 'Members don’t see the actions before rolling: it’s a surprise!') : tr('Les membres voient les 6 actions sur la roue.', 'Members see the 6 actions on the wheel.')}</p>
        <div class="hg-note" style="margin-bottom:0;"><b>${tr('Prix d’une partie', 'Price per round')}</b> · ${tr('conseil du site : 10 ou 25 tokens ⭐', 'site advice: 10 or 25 tokens ⭐')}</div>
        <div class="hg-prices">${HM_GAME_PRICES.map(p => `<button type="button" class="hg-price ${p === g.price ? 'on' : ''}" data-p="${p}">${p} ${hmGameIconSvg('coin', 15)}${HM_GAME_ADVISED.includes(p) ? '<i>⭐</i>' : ''}</button>`).join('')}</div>
        <div class="hg-note" style="margin-bottom:6px;"><b>${tr('Tes 6 actions', 'Your 6 actions')}</b></div>
        <div class="hg-slots">${g.actions.map((a, i) => `<div class="hg-slot"><span style="background:${HG_COLORS[i]};">${i + 1}</span><select class="hg-sel">${opt(a)}</select><input class="hg-custom" maxlength="40" placeholder="${escAttr(tr('Ton action', 'Your action'))}" value="${HM_GAME_ACTIONS.some(x => x.k === a) ? '' : escAttr(a)}" style="display:${HM_GAME_ACTIONS.some(x => x.k === a) ? 'none' : 'block'};"></div>`).join('')}</div>
      </div>`;
    };
    container.innerHTML = `<div class="hg-ed">
      <p class="hg-note">${tr('Les jeux apparaissent dans ton live (bouton « Games »). Le tirage est fait par le serveur, et chaque partie compte comme un tip dans ton compteur et ton historique.', 'Games show up in your live ("Games" button). The draw is made by the server, and every round counts as a tip in your counter and history.')}</p>
      ${block('wheel')}${block('dice')}
      <button type="button" class="hg-save">💾 ${tr('Enregistrer mes jeux', 'Save my games')}</button>
    </div>`;
    container.querySelectorAll('.hg-ed-card').forEach(card => {
      card.querySelectorAll('.hg-price').forEach(b => b.onclick = () => { card.querySelectorAll('.hg-price').forEach(x => x.classList.toggle('on', x === b)); });
      card.querySelectorAll('.hg-slot').forEach(s => { const sel = s.querySelector('.hg-sel'), inp = s.querySelector('.hg-custom'); sel.onchange = () => { inp.style.display = sel.value === '__custom' ? 'block' : 'none'; if(sel.value === '__custom') inp.focus(); }; });
    });
    container.querySelector('.hg-save').onclick = async (e) => {
      const out = {};
      for(const card of container.querySelectorAll('.hg-ed-card')){
        const k = card.dataset.game;
        const actions = [];
        for(const s of card.querySelectorAll('.hg-slot')){
          const v = s.querySelector('.hg-sel').value;
          if(v === '__custom'){
            const txt = s.querySelector('.hg-custom').value.trim();
            if(!txt){ toast(tr('Écris ton action perso (ou choisis-en une dans la liste).', 'Write your custom action (or pick one from the list).')); return; }
            if(typeof hmGuardAllow === 'function' && !hmGuardAllow(txt, { skipSpam: true })) return;
            actions.push(txt.slice(0, 40));
          } else actions.push(v);
        }
        const pb = card.querySelector('.hg-price.on');
        out[k] = { on: card.querySelector('.hg-on').checked, price: pb ? Number(pb.dataset.p) : (k === 'wheel' ? 10 : 25), actions };
      }
      e.currentTarget.disabled = true;
      try{
        await db.collection('profiles').doc(creatorId).set({ games: out }, { merge: true });
        toast(tr('Tes jeux sont enregistrés 🎮', 'Your games are saved 🎮'));
        if(hmGames.creatorId === creatorId) hmGames.cfg = hmGamesClean(out);
        if(hmGames.role === 'creator' && typeof hmLiveRenderTipPin === 'function') hmLiveRenderTipPin(creatorId, 'creator', hmGames.room, '');
      }catch(err){ console.error('games save error', err); toast(tr('Enregistrement impossible, réessaie.', 'Could not save, try again.')); }
      e.currentTarget.disabled = false;
    };
  });
}
function hmGamesOpenEditorModal(creatorId){
  hmGamesEnsureStyle();
  document.querySelectorAll('.hg-back').forEach(n => n.remove());
  const back = document.createElement('div');
  back.className = 'hg-back';
  back.innerHTML = `<div class="hg-sheet" style="max-width:600px;"><div class="hg-head">${hmGameIconSvg('pad', 30)}<b>${tr('Mes jeux', 'My games')}</b><button type="button" class="hg-x">✕</button></div><div id="hg-ed-zone" style="--text:#fff;--bg:#120e14;--border:rgba(217,183,101,.35);--text-muted:#bbaab5;"></div></div>`;
  document.body.appendChild(back);
  back.querySelector('.hg-x').onclick = () => back.remove();
  back.onclick = (e) => { if(e.target === back) back.remove(); };
  hmGamesRenderEditor(back.querySelector('#hg-ed-zone'), creatorId);
  hmGamesSheetArrows(back);
}

/* ---------- v4 : flèches ▲▼ pour faire défiler la fenêtre de jeu / réglages ---------- */
function hmGamesSheetArrows(back){
  const sheet = back.querySelector('.hg-sheet');
  if(!sheet) return;
  const box = document.createElement('div');
  box.className = 'hg-sarrows';
  const chev = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  box.innerHTML = `<button type="button" data-d="-1" aria-label="up">${chev('M6 15l6-6 6 6')}</button><button type="button" data-d="1" aria-label="down">${chev('M6 9l6 6 6-6')}</button>`;
  back.appendChild(box);
  const [up, down] = box.querySelectorAll('button');
  const place = () => {
    if(!document.body.contains(sheet)) return;
    const r = sheet.getBoundingClientRect();
    const scrollable = sheet.scrollHeight > sheet.clientHeight + 4;
    box.style.display = scrollable ? 'flex' : 'none';
    box.style.right = Math.max(6, window.innerWidth - r.right + 6) + 'px';
    box.style.top = Math.max(r.top + 70, r.top + r.height / 2 - 40) + 'px';
    up.disabled = sheet.scrollTop < 4;
    down.disabled = sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 4;
  };
  box.querySelectorAll('button').forEach(b => b.onclick = (e) => { e.stopPropagation(); sheet.scrollBy({ top: Number(b.dataset.d) * sheet.clientHeight * 0.6, behavior: 'smooth' }); });
  sheet.addEventListener('scroll', place);
  window.addEventListener('resize', place);
  new MutationObserver(place).observe(sheet, { childList: true, subtree: true });
  setTimeout(place, 50); setTimeout(place, 600);
}
