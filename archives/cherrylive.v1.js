/* =====================================================================
   HONEYMOONCHERRY PERSONNEL DANS LE LIVE (fichier à part : cherrylive.v1.js)
   Cartes « cinéma » (bordure lumineuse animée, reflet, étincelles, icônes SVG).
   Chaque carte est créée SUR L'ÉCRAN de la personne : elle est donc personnelle
   (rien n'est envoyé aux autres).
   - VISITEUR : hôte qui l'appelle par son numéro (Invité-4821), l'invite à
     dire bonjour, jouer, tipper, rejoindre le club, inviter la créatrice en privé.
   - MEMBRE : animateur qui l'appelle par son pseudo (Jouer, Tip Menu, Privé, Tip).
   - CRÉATRICE : « Coach Cherry », visible par elle seule. Conseils, encouragements,
     et petites interventions aux moments clés, sans jamais encombrer.
   Branché par live.js : hmCherryLiveStart / hmCherryLiveStop / hmCherryLiveOn*.
   ===================================================================== */
let hmCL = { role: '', room: null, me: '', member: false, creatorId: '', model: '', timers: [], lastAt: 0, lastLine: {}, lastChatAt: 0, tips: 0, talk: {}, arrived: {}, silenceSaid: 0 };
function hmCherryLiveActive(){ return !!hmCL.role; }

/* ---------- Textes ---------- */
// type → bouton proposé ; {me} = pseudo / numéro, {model} = créatrice
const HM_CL_VISITOR = [
  ['hello', 'Hey {me} 👋 {model} adore qu’on lui dise bonjour. Lance-toi !', 'Hey {me} 👋 {model} loves a hello. Go for it!'],
  ['hello', '{me}, un petit mot à {model} ? Elle répond avec le sourire 😊', '{me}, a little word for {model}? She answers with a smile 😊'],
  ['hello', 'Bienvenue {me} ! Ici on parle librement, fais-toi plaisir 💬', 'Welcome {me}! Talk freely here, enjoy 💬'],
  ['hello', '{me}, dis-lui d’où tu viens… {model} est curieuse 🌍', '{me}, tell her where you’re from… {model} is curious 🌍'],
  ['play', '{me}, la roue de {model} t’attend… tente ta chance 🎡', '{me}, {model}’s wheel is waiting… try your luck 🎡'],
  ['play', 'Psst {me}… 6 surprises cachées dans le dé de {model} 🎲', 'Psst {me}… 6 surprises hidden in {model}’s dice 🎲'],
  ['play', '{me}, et si c’était toi qui décidais de la suite du show ? 😏', '{me}, what if you decided what happens next? 😏'],
  ['join', '{me}, les membres ont un pseudo, un badge et des avantages… et c’est gratuit ✨', '{me}, members get a name, a badge and perks… and it’s free ✨'],
  ['join', 'Envie que {model} se souvienne de toi, {me} ? Choisis ton pseudo 💖', 'Want {model} to remember you, {me}? Pick your name 💖'],
  ['join', '{me}, garde {model} en favori pour ne rater aucun de ses lives 🌙', '{me}, save {model} as a favourite and never miss a live 🌙'],
  ['pvt', '{me}, un moment rien qu’à vous deux avec {model} ? Invite-la en privé 💎', '{me}, a moment just for you two with {model}? Invite her to private 💎'],
  ['tip', 'Un petit tip fait toujours briller les yeux de {model} ✨ Tu oses, {me} ?', 'A little tip always makes {model}’s eyes shine ✨ Dare, {me}?'],
  ['tip', '{me}, encourage {model} avec un tip, elle adore ça 💕', '{me}, cheer {model} on with a tip, she loves it 💕']
];
const HM_CL_MEMBER = [
  ['play', '{me}, la roue de {model} est chaude ce soir 🎡 Un tour ?', '{me}, {model}’s wheel is hot tonight 🎡 One spin?'],
  ['play', '{me}, lance le dé… {model} cache 6 surprises rien que pour toi 🎲', '{me}, roll the dice… {model} hides 6 surprises just for you 🎲'],
  ['play', 'Un clic, des cœurs partout et {model} s’exécute… à toi {me} 😈', 'One click, hearts everywhere and {model} does it… your turn {me} 😈'],
  ['tipmenu', '{me}, jette un œil au Tip Menu de {model} : c’est toi qui décides 🎯', '{me}, check {model}’s Tip Menu: you decide 🎯'],
  ['tipmenu', '{me}, une envie précise ? Le Tip Menu de {model} est fait pour ça ✨', '{me}, something special in mind? {model}’s Tip Menu is made for it ✨'],
  ['pvt', '{me}, {model} accepte les shows privés 💎 Envoie-lui une invitation', '{me}, {model} accepts private shows 💎 Send her an invitation'],
  ['pvt', 'Rien que vous deux, {me}… le show privé avec {model} t’attend 🌙', 'Just you two, {me}… a private show with {model} awaits 🌙'],
  ['tip', '{me}, un tip et {model} te dit merci en direct 💕', '{me}, one tip and {model} thanks you live 💕'],
  ['tip', 'Fais monter l’objectif de {model}, {me} 🔥', 'Push {model}’s goal up, {me} 🔥'],
  ['hello', '{me}, {model} adore quand tu lui parles, n’hésite pas 💬', '{me}, {model} loves it when you talk to her 💬']
];
const HM_CL_COACH = [
  'Souris à la caméra et dis bonjour aux nouveaux par leur pseudo : ça les retient 😊',
  'Rappelle ton Tip Menu de temps en temps, beaucoup ne l’ont pas encore vu 🎯',
  'Lance un objectif de tips : la room adore suivre la barre monter 🔥',
  'Annonce ta roue à voix haute : « qui veut tenter sa chance ? » 🎡',
  'Petite pause eau ? Tu assures, prends soin de toi 💧',
  'Remercie chaque tip à voix haute, même petit : ça donne envie aux autres 💕',
  'Change de lumière ou d’angle de caméra : ça relance l’attention ✨',
  'Pose une question à ta room : « vous venez d’où ce soir ? » 🌍',
  'Ceux qui discutent beaucoup sont tes meilleurs clients pour un show privé 💎',
  'Ton énergie fait tout : tu es top ce soir, continue comme ça 🌟',
  'Mets de la musique douce en fond, l’ambiance devient plus chaleureuse 🎶',
  'Fais un petit défi : « au prochain tip, je… » — ça marche à chaque fois 😉'
];
const HM_CL_COACH_EN = [
  'Smile at the camera and greet newcomers by name: it keeps them 😊',
  'Mention your Tip Menu now and then, many haven’t seen it yet 🎯',
  'Start a tip goal: the room loves watching the bar fill 🔥',
  'Announce your wheel out loud: “who wants to try their luck?” 🎡',
  'Water break? You’re doing great, take care of yourself 💧',
  'Thank every tip out loud, even small ones: it makes others want to tip 💕',
  'Change the light or camera angle: it refreshes attention ✨',
  'Ask your room a question: “where are you from tonight?” 🌍',
  'People who chat a lot are your best private-show clients 💎',
  'Your energy is everything: you’re amazing tonight, keep going 🌟',
  'Put on soft music in the background, the vibe gets warmer 🎶',
  'Try a little challenge: “on the next tip, I’ll…” — works every time 😉'
];

/* ---------- Style des cartes « cinéma » ---------- */
function hmClStyle(){
  if(typeof hmGamesEnsureStyle === 'function') hmGamesEnsureStyle(); // dégradés et icônes SVG partagés
  if(document.getElementById('hm-cl-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-cl-style';
  st.textContent = `
    .hcl-card{position:relative;overflow:hidden;margin:7px 0;padding:10px 12px 11px;border-radius:16px;color:#fff;border:1.5px solid transparent;
      background:linear-gradient(135deg,rgba(64,14,60,.97),rgba(26,9,38,.97)) padding-box,linear-gradient(110deg,#FFB347,#FF4FB0,#9B3FE0,#FFB347,#FF4FB0) border-box;
      background-size:100% 100%,300% 100%;animation:hclIn .6s cubic-bezier(.2,.9,.3,1),hclBorder 4s linear infinite;box-shadow:0 8px 24px rgba(155,63,224,.28),0 0 18px rgba(255,79,176,.15);}
    .hcl-card.coach{background:linear-gradient(135deg,rgba(54,30,8,.97),rgba(30,10,30,.97)) padding-box,linear-gradient(110deg,#FFE7A0,#F2A93F,#FF4FB0,#FFE7A0,#F2A93F) border-box;background-size:100% 100%,300% 100%;box-shadow:0 8px 24px rgba(242,169,63,.25);}
    @keyframes hclIn{0%{opacity:0;transform:translateY(10px) scale(.97);filter:blur(4px);}100%{opacity:1;transform:none;filter:none;}}
    @keyframes hclBorder{from{background-position:0 0,0% 0;}to{background-position:0 0,300% 0;}}
    .hcl-card::after{content:'';position:absolute;top:0;bottom:0;width:35%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);animation:hclSweep 1.4s .25s ease-out 1;pointer-events:none;}
    @keyframes hclSweep{to{left:130%;}}
    .hcl-head{min-width:0;padding-right:14px;display:flex;align-items:center;gap:7px;margin-bottom:6px;font-size:12px;}
    .hcl-av{width:30px;height:30px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#FFE6F2,#FFB3D9 60%,#F07CB6);box-shadow:0 0 0 2px rgba(255,255,255,.2),0 0 12px rgba(255,79,176,.5);}
    .hcl-card.coach .hcl-av{background:radial-gradient(circle at 35% 30%,#FFF6D5,#F6CB5E 60%,#C98A1E);box-shadow:0 0 0 2px rgba(255,255,255,.25),0 0 12px rgba(242,169,63,.55);}
    .hcl-name{white-space:nowrap;font-weight:900;letter-spacing:.02em;background:linear-gradient(90deg,#FFD34D,#FF7CC4);-webkit-background-clip:text;background-clip:text;color:transparent;}
    .hcl-tag{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex-shrink:1;font-size:9px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,.12);color:#FFE3F1;}
    .hcl-time{flex-shrink:0;margin-left:auto;color:#B9A4C8;font-size:10.5px;}
    .hcl-text{font-size:13.5px;line-height:1.45;font-weight:600;color:#FFF3FA;text-shadow:0 1px 8px rgba(255,79,176,.25);}
    .hcl-btns{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px;}
    .hcl-btn{display:inline-flex;align-items:center;gap:6px;border:none;border-radius:999px;padding:6px 13px 6px 9px;font-size:12.5px;font-weight:900;color:#fff;cursor:pointer;background:linear-gradient(100deg,#FF4FB0,#9B3FE0);box-shadow:0 4px 14px rgba(255,79,176,.4),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .15s;}
    .hcl-btn:active{transform:scale(.95);}
    .hcl-btn.gold{background:linear-gradient(100deg,#FFB347,#FF4FB0);}
    .hcl-btn.ghost{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);}
    .hcl-spark{position:absolute;pointer-events:none;}
    .hcl-x{position:absolute;top:6px;right:8px;background:none;border:none;color:#B9A4C8;font-size:14px;cursor:pointer;z-index:2;}
  `;
  document.head.appendChild(st);
}
function hmClIco(k, s){ return typeof hmGameIconSvg === 'function' ? hmGameIconSvg(k, s || 18) : ''; }
function hmClTime(){ const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
const HM_CL_SPARK = (x, y, s, d) => `<svg class="hcl-spark" style="left:${x};top:${y};" width="${s}" height="${s}" viewBox="0 0 20 20"><path class="hg-twinkle" style="animation-delay:${d}s" d="M10 0Q10 10 20 10Q10 10 10 20Q10 10 0 10Q10 10 10 0Z" fill="#FFF3C4"/></svg>`;

/* Boutons disponibles (icône SVG + action) */
function hmClButton(kind){
  const B = {
    hello: ['heart', tr('Dire bonjour', 'Say hi'), 'gold'],
    play: ['pad', tr('Jouer', 'Play'), ''],
    join: ['sparkle', tr('Rejoindre le club', 'Join the club'), 'gold'],
    pvt: ['gem', tr('Inviter en privé', 'Private invite'), ''],
    tipmenu: ['star', tr('Tip Menu', 'Tip Menu'), 'gold'],
    tip: ['coin', tr('Envoyer un tip', 'Send a tip'), '']
  }[kind];
  return B ? `<button type="button" class="hcl-btn ${B[2]}" data-k="${kind}">${hmClIco(B[0], 18)}${B[1]}</button>` : '';
}
function hmClDo(kind){
  const click = (id) => { const b = document.getElementById(id); if(b && !b.disabled){ b.click(); return true; } return false; };
  if(kind === 'hello'){
    const i = document.getElementById('hm-live-chat-input');
    if(i){ i.value = tr('Coucou ', 'Hi ') + (hmCL.model || '') + ' 👋'; i.focus(); }
  } else if(kind === 'play'){
    if(typeof hmGamesOpenViewer === 'function') hmGamesOpenViewer();
  } else if(kind === 'join'){
    if(typeof promptSignupForMembersOnly === 'function') promptSignupForMembersOnly('favorite');
  } else if(kind === 'pvt'){
    if(!click('hm-live-private-show-btn')) toast(tr('Le show privé n’est pas disponible pour le moment.', 'Private show isn’t available right now.'));
  } else if(kind === 'tipmenu'){
    click('hm-live-icon-tipmenu');
  } else if(kind === 'tip'){
    if(!click('hm-live-chat-tip-btn') && typeof promptSignupForMembersOnly === 'function') promptSignupForMembersOnly('tip');
  }
}
/* Carte affichée dans le chat (sur cet écran seulement) */
function hmClCard(o){
  hmClStyle();
  const list = document.getElementById('hm-live-chat-list');
  if(!list) return;
  const row = document.createElement('div');
  row.className = 'hcl-row';
  const coach = o.coach;
  row.innerHTML = `<div class="hcl-card ${coach ? 'coach' : ''}">
    ${HM_CL_SPARK('86%', '8px', 12, 0)}${HM_CL_SPARK('70%', '70%', 9, .5)}
    <div class="hcl-head"><span class="hcl-av">${hmClIco('cherries', 20)}</span><span class="hcl-name">${coach ? 'Coach Cherry' : 'HoneymoonCherry'}</span>${hmClIco('check', 14)}
      <span class="hcl-tag">${coach ? tr('Rien que pour toi', 'Just for you') : (hmCL.member ? tr('Club', 'Club') : tr('Bienvenue', 'Welcome'))}</span><span class="hcl-time">${hmClTime()}</span></div>
    <div class="hcl-text">${escText(o.text)}</div>
    ${o.buttons && o.buttons.length ? `<div class="hcl-btns">${o.buttons.map(hmClButton).join('')}</div>` : ''}
  </div>`;
  row.querySelectorAll('.hcl-btn').forEach(b => b.onclick = () => hmClDo(b.dataset.k));
  list.appendChild(row);
  list.scrollTop = list.scrollHeight;
  hmCL.lastAt = Date.now();
}
function hmClFill(s){ return String(s).replace(/\{me\}/g, hmCL.me || tr('toi', 'you')).replace(/\{model\}/g, hmCL.model || tr('elle', 'her')).replace(/\{name\}/g, hmCL._name || ''); }
function hmClPick(bank, key){
  let i; do{ i = Math.floor(Math.random() * bank.length); }while(bank.length > 1 && i === hmCL.lastLine[key]);
  hmCL.lastLine[key] = i;
  return bank[i];
}
function hmClGamesOn(){ const c = (typeof hmGames !== 'undefined' && hmGames.cfg) || null; return !!(c && (c.wheel.on || c.dice.on)); }
function hmClLater(fn, ms){ const t = setTimeout(fn, ms); hmCL.timers.push(t); return t; }

/* ---------- Démarrage / arrêt (appelés par live.js) ---------- */
function hmCherryLiveStart(role, o){
  hmCherryLiveStop();
  hmClStyle();
  Object.assign(hmCL, { role, room: o.room || null, me: o.name || '', member: !!o.member, creatorId: o.creatorId || '', model: o.creatorName || '', lastAt: 0, lastChatAt: Date.now(), tips: 0, talk: {}, arrived: {}, silenceSaid: 0 });
  if(role === 'creator'){
    hmClLater(() => hmClCard({ coach: true, text: tr('Bon live ! Je reste dans un coin et je te glisse quelques conseils aux bons moments ✨', 'Have a great live! I’ll stay in a corner and slip you a few tips at the right moments ✨') }), 8000);
    const advice = () => { hmClLater(() => { if(Date.now() - hmCL.lastAt > 5 * 60000){ const fr = hmClPick(HM_CL_COACH, 'coach'); const i = HM_CL_COACH.indexOf(fr); hmClCard({ coach: true, text: tr(fr, HM_CL_COACH_EN[i]) }); } advice(); }, (8 + Math.random() * 4) * 60000); };
    advice();
    // Chat trop calme (4 min sans message) → petit conseil, au plus toutes les 12 min
    const silence = () => { hmClLater(() => { if(Date.now() - hmCL.lastChatAt > 4 * 60000 && Date.now() - hmCL.silenceSaid > 12 * 60000 && Date.now() - hmCL.lastAt > 90000){ hmCL.silenceSaid = Date.now(); hmClCard({ coach: true, text: tr('Le chat est calme… pose une question à ta room ou annonce un jeu 🎡', 'The chat is quiet… ask your room a question or announce a game 🎡') }); } silence(); }, 60000); };
    silence();
  } else {
    const bank = hmCL.member ? HM_CL_MEMBER : HM_CL_VISITOR;
    const say = () => {
      let line, n = 0;
      do{ line = hmClPick(bank, 'v'); n++; }while(n < 10 && line[0] === 'play' && !hmClGamesOn());
      if(line[0] === 'play' && !hmClGamesOn()) return;
      const btns = [line[0]];
      if(!hmCL.member && line[0] !== 'join' && Math.random() < .5) btns.push('join'); // inscription suggérée en douceur
      if(hmCL.member && line[0] === 'tip' && Math.random() < .5) btns.push('tipmenu');
      hmClCard({ text: tr(hmClFill(line[1]), hmClFill(line[2])), buttons: btns });
    };
    const loop = (first) => { hmClLater(() => { if(Date.now() - hmCL.lastAt > 60000) say(); loop(false); }, first ? (70 + Math.random() * 50) * 1000 : (5 + Math.random() * 4) * 60000); };
    loop(true);
  }
}
function hmCherryLiveStop(){
  hmCL.timers.forEach(clearTimeout);
  hmCL.timers = [];
  hmCL.role = '';
}

/* ---------- Moments clés (côté créatrice : Coach Cherry) ---------- */
function hmClCoachEvent(text, minGapMs){
  if(hmCL.role !== 'creator') return;
  if(Date.now() - hmCL.lastAt < (minGapMs || 45000)) return; // jamais trop encombrant
  hmClCard({ coach: true, text });
}
function hmCherryLiveOnChat(name, text, isSelf){
  hmCL.lastChatAt = Date.now();
  if(hmCL.role !== 'creator' || isSelf || !name) return;
  const t = hmCL.talk[name] = (hmCL.talk[name] || []).filter(x => Date.now() - x < 10 * 60000).concat(Date.now());
  if(t.length === 4){ // un client qui discute beaucoup → idée de show privé / Tip Menu
    hmClCoachEvent(tr(`${name} discute beaucoup avec toi 💬 Propose-lui ton Tip Menu ou un show privé 💎`, `${name} is chatting a lot with you 💬 Suggest your Tip Menu or a private show 💎`));
  }
}
function hmCherryLiveOnTip(name, amount){
  if(hmCL.role !== 'creator') return;
  hmCL.tips++;
  if(hmCL.tips === 1) return hmClCoachEvent(tr(`🎉 Premier tip du live par ${name} ! Remercie-le, ça lance la dynamique`, `🎉 First tip of the live from ${name}! Thank them, it gets things going`), 20000);
  if(Number(amount) >= 50) hmClCoachEvent(tr(`🔥 ${name} vient de t’offrir ${amount} tokens ! Un merci rien que pour lui ?`, `🔥 ${name} just gave you ${amount} tokens! A thank-you just for them?`), 20000);
}
function hmCherryLiveOnArrive(name, member){
  if(hmCL.role !== 'creator' || !member || !name || hmCL.arrived[name]) return;
  hmCL.arrived[name] = 1;
  hmClCoachEvent(tr(`💎 ${name} vient d’arriver — un petit bonjour avec son pseudo ?`, `💎 ${name} just arrived — a little hello by name?`), 60000);
}
function hmCherryLiveOnGame(msg){
  if(hmCL.role !== 'creator' || !msg) return;
  const a = typeof hmGameAction === 'function' ? hmGameAction(msg.action) : { label: msg.action };
  hmClCoachEvent(tr(`🎡 ${msg.name} a gagné « ${a.label} » — à toi de jouer, avec le sourire 😉`, `🎡 ${msg.name} won “${a.label}” — your turn, with a smile 😉`), 8000);
}
