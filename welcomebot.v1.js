/* =====================================================================
   CHERRY BOT — accueil automatique dans la room du live.
   À chaque entrée (membre ou visiteur), une carte de bienvenue moderne,
   sexy & fun apparaît dans le chat, pour tout le monde (créatrice incluse).
   La personne qui arrive voit en plus une petite bannière rien que pour elle.
   Fonctionnement : en arrivant, chaque spectateur envoie un petit signal
   "hello" dans la room (data channel LiveKit) ; tous les écrans l'affichent.
   Plusieurs arrivées rapprochées sont regroupées (« Bob, Sam et 2 autres »).
   ===================================================================== */
(function(){
  const rnd = (n) => Math.floor(Math.random() * n);
  const FR = () => (typeof LANG === 'undefined' || LANG === 'fr');

  // {u} = pseudo (ou groupe de pseudos), {m} = prénom de la créatrice
  const MEMBER_FR = [
    '🎉 Bienvenue {u} dans la room de {m} ! 💋', '✨ {u} vient d’arriver… la soirée monte d’un cran 🔥', '💖 Hey {u} ! Installe-toi, {m} t’attendait 😘',
    '🍒 {u} est dans la place ! Bienvenue chez {m} 💃', '🥂 Un verre pour {u} ! Bienvenue dans la room 🍾', '😍 {u} nous rejoint, ça promet !',
    '🔥 Bienvenue {u} ! Prépare-toi à passer un moment chaud ✨', '💋 {m} t’envoie un bisou de bienvenue, {u} !', '🌹 {u} fait son entrée… élégance garantie 😉',
    '🎀 Coucou {u} ! Bienvenue dans l’univers de {m} 💕', '💃 La fête commence, {u} est là ! 🎶', '😘 Bienvenue {u}, fais comme chez toi',
    '✨ Tapis rouge pour {u} ! Bienvenue 🍒', '🍯 Douce arrivée de {u}… bienvenue dans la room', '💫 {u} vient d’entrer, dis bonjour à {m} 👋',
    '🔥 Ça chauffe : {u} a rejoint le live !', '🥰 Bienvenue {u} ! Un petit mot pour {m} ?', '🎉 Applaudissements pour {u} 👏 Bienvenue !',
    '💎 {u} est arrivé(e), bienvenue dans le cercle VIP de {m}', '🍒 Bienvenue {u}, la meilleure place t’attend 😉'
  ];
  const MEMBER_EN = [
    '🎉 Welcome {u} to {m}’s room! 💋', '✨ {u} just arrived… the night heats up 🔥', '💖 Hey {u}! Get comfy, {m} was waiting for you 😘',
    '🍒 {u} is in the house! Welcome to {m}’s 💃', '🥂 A drink for {u}! Welcome to the room 🍾', '😍 {u} joins us, this is getting good!',
    '🔥 Welcome {u}! Get ready for a hot moment ✨', '💋 {m} sends you a welcome kiss, {u}!', '🌹 {u} makes an entrance… pure class 😉',
    '🎀 Hi {u}! Welcome to {m}’s world 💕', '💃 Party starts now, {u} is here! 🎶', '😘 Welcome {u}, make yourself at home',
    '✨ Red carpet for {u}! Welcome 🍒', '🍯 Sweet arrival from {u}… welcome to the room', '💫 {u} just walked in, say hi to {m} 👋',
    '🔥 Things heat up: {u} joined the live!', '🥰 Welcome {u}! A little word for {m}?', '🎉 Big cheers for {u} 👏 Welcome!',
    '💎 {u} is here, welcome to {m}’s VIP circle', '🍒 Welcome {u}, the best seat is waiting 😉'
  ];
  const GUEST_FR = [
    '👀 Un nouveau visiteur arrive dans la room de {m} ! Bienvenue 💕', '✨ Bienvenue {u} ! Crée ton compte gratuit pour discuter avec {m} 💌',
    '🍒 {u} jette un œil… bienvenue ! 😉', '💋 Bienvenue {u} ! Rejoins la communauté pour chatter et suivre {m}',
    '🎀 Hello {u} ! Profite du live, et inscris-toi pour ne rien manquer', '🌙 Un petit curieux nous rejoint : bienvenue {u} 😏'
  ];
  const GUEST_EN = [
    '👀 A new visitor enters {m}’s room! Welcome 💕', '✨ Welcome {u}! Create your free account to chat with {m} 💌',
    '🍒 {u} is taking a peek… welcome! 😉', '💋 Welcome {u}! Join the community to chat and follow {m}',
    '🎀 Hello {u}! Enjoy the live, and sign up so you never miss a thing', '🌙 A curious one joins us: welcome {u} 😏'
  ];
  const SELF_FR = ['Bienvenue dans la room de {m} 💋', 'Tu es dans la room de {m} ✨ Installe-toi', '{m} est ravie de te voir ici 😘', 'Bienvenue ! La soirée t’attend 🍒'];
  const SELF_EN = ['Welcome to {m}’s room 💋', 'You’re in {m}’s room ✨ Get comfy', '{m} is happy to see you here 😘', 'Welcome! The night awaits 🍒'];

  const THEMES = [
    ['#FF4F9A', '#B24FDE'], ['#FF7A59', '#FF3D8B'], ['#8E5CF7', '#E63FA8'], ['#F2A93F', '#E85A9B'], ['#E0334F', '#7B3FF2']
  ];
  const BOT_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3c2 3 4 4 7 4" stroke="#7CD67F" stroke-width="1.7" stroke-linecap="round"/><path d="M12 3c-1 3-3 6-5 8M12 3c0 3 1 7 4 9" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/><circle cx="7" cy="15" r="4.3" fill="#fff"/><circle cx="16" cy="16" r="4.3" fill="#FFD6E7"/><circle cx="5.9" cy="13.7" r="1" fill="#FF4F9A"/><circle cx="14.9" cy="14.7" r="1" fill="#B24FDE"/></svg>';

  function ensureStyle(){
    if(document.getElementById('hm-wb-style')) return;
    const st = document.createElement('style');
    st.id = 'hm-wb-style';
    st.textContent = `
      @keyframes hmWbIn{0%{opacity:0;transform:translateY(10px) scale(.96)}60%{opacity:1;transform:translateY(-2px) scale(1.01)}100%{transform:none}}
      @keyframes hmWbShine{0%{left:-60%}100%{left:130%}}
      @keyframes hmWbFloat{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-34px) scale(1.1)}}
      @keyframes hmWbDrop{from{opacity:0;transform:translate(-50%,-14px)}to{opacity:1;transform:translate(-50%,0)}}
      .hm-wb-card{position:relative;overflow:hidden;margin:8px 0;padding:10px 12px 10px 10px;border-radius:16px;color:#fff;display:flex;gap:10px;align-items:center;animation:hmWbIn .55s cubic-bezier(.2,.8,.3,1);box-shadow:0 6px 18px rgba(178,79,222,.28);}
      .hm-wb-card::after{content:'';position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:hmWbShine 1.4s ease-out .2s 1;}
      .hm-wb-bot{width:36px;height:36px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.18);border:1.5px solid rgba(255,255,255,.55);}
      .hm-wb-name{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;opacity:.9;margin-bottom:2px;display:flex;align-items:center;gap:5px;}
      .hm-wb-tag{background:rgba(255,255,255,.25);border-radius:6px;padding:0 5px;font-size:9px;letter-spacing:.04em;}
      .hm-wb-text{font-size:13.5px;font-weight:600;line-height:1.4;}
      .hm-wb-spark{position:absolute;right:8px;top:2px;font-size:12px;pointer-events:none;animation:hmWbFloat 1.6s ease-out forwards;}
      .hm-wb-self{position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:8;padding:10px 18px;border-radius:999px;color:#fff;font-size:14px;font-weight:700;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;box-shadow:0 8px 24px rgba(0,0,0,.3);animation:hmWbDrop .5s ease-out;transition:opacity .6s;display:flex;align-items:center;gap:8px;}
    `;
    document.head.appendChild(st);
  }
  const clean = (s) => String(s || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 24);

  // ---------- Regroupement des arrivées ----------
  let queue = [], flushTimer = null;
  const welcomed = new Map(); // nom → dernière annonce (évite les doublons à la reconnexion)

  function joinNames(list){
    const fr = FR();
    if(list.length === 1) return list[0];
    if(list.length === 2) return list[0] + (fr ? ' et ' : ' and ') + list[1];
    if(list.length === 3) return list[0] + ', ' + list[1] + (fr ? ' et ' : ' and ') + list[2];
    return list[0] + ', ' + list[1] + (fr ? ` et ${list.length - 2} autres` : ` and ${list.length - 2} others`);
  }
  function render(entries, modelName){
    const list = document.getElementById('hm-live-chat-list');
    if(!list) return;
    ensureStyle();
    const fr = FR();
    const members = entries.filter(e => e.member).map(e => e.name);
    const guests = entries.filter(e => !e.member).map(e => e.name);
    const make = (names, isMember) => {
      const bank = isMember ? (fr ? MEMBER_FR : MEMBER_EN) : (fr ? GUEST_FR : GUEST_EN);
      let text = bank[rnd(bank.length)];
      // pour un groupe, on évite les phrases au singulier très personnelles
      if(names.length > 1) text = isMember
        ? (fr ? '🎉 Bienvenue à {u} dans la room de {m} ! 💋' : '🎉 Welcome {u} to {m}’s room! 💋')
        : (fr ? '👀 {u} viennent jeter un œil… bienvenue ! 💕' : '👀 {u} are taking a peek… welcome! 💕');
      text = text.split('{u}').join(joinNames(names)).split('{m}').join(modelName || (fr ? 'la modèle' : 'the model'));
      const [c1, c2] = THEMES[rnd(THEMES.length)];
      const card = document.createElement('div');
      card.className = 'hm-wb-card';
      card.style.background = `linear-gradient(120deg, ${c1}, ${c2})`;
      card.innerHTML = `
        <span class="hm-wb-bot">${BOT_SVG}</span>
        <span style="min-width:0;">
          <span class="hm-wb-name">Cherry Bot <span class="hm-wb-tag">${isMember ? (fr ? 'BIENVENUE' : 'WELCOME') : (fr ? 'VISITEUR' : 'VISITOR')}</span></span>
          <span class="hm-wb-text">${escText(text)}</span>
        </span>
        <span class="hm-wb-spark">${['✨', '💖', '🍒', '💋', '🔥'][rnd(5)]}</span>`;
      list.appendChild(card);
      list.scrollTop = list.scrollHeight;
    };
    if(members.length) make(members, true);
    if(guests.length) make(guests, false);
  }

  // Appelé quand un signal "hello" arrive (ou pour soi-même)
  window.hmWelcomeArrive = function(name, isMember, modelName){
    name = clean(name);
    if(!name) return;
    const now = Date.now();
    if(welcomed.has(name) && now - welcomed.get(name) < 10 * 60 * 1000) return; // déjà accueilli il y a moins de 10 min
    welcomed.set(name, now);
    queue.push({ name, member: !!isMember });
    clearTimeout(flushTimer);
    flushTimer = setTimeout(() => { const batch = queue; queue = []; render(batch, modelName); }, 2500);
  };

  // Côté spectateur qui arrive : on prévient la room + bannière perso
  window.hmWelcomeAnnounce = function(room, myName, isMember, modelName){
    const name = clean(myName);
    try{
      const payload = new TextEncoder().encode(JSON.stringify({ type: 'hello', name, member: !!isMember }));
      room.localParticipant.publishData(payload, { reliable: true });
    }catch(e){ console.error('welcome announce error', e); }
    // On se voit aussi accueilli dans son propre chat
    window.hmWelcomeArrive(name, isMember, modelName);
    // Bannière perso sur la vidéo
    const wrap = document.getElementById('hm-live-video-wrap');
    if(!wrap) return;
    ensureStyle();
    const bank = FR() ? SELF_FR : SELF_EN;
    const [c1, c2] = THEMES[rnd(THEMES.length)];
    const el = document.createElement('div');
    el.className = 'hm-wb-self';
    el.style.background = `linear-gradient(120deg, ${c1}, ${c2})`;
    el.innerHTML = `${BOT_SVG}<span>${escText(bank[rnd(bank.length)].split('{m}').join(modelName || ''))}</span>`;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 700); }, 4500);
  };
  window.hmWelcomeReset = function(){ queue = []; clearTimeout(flushTimer); welcomed.clear(); };
})();
