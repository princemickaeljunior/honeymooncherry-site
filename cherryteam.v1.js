/* =====================================================================
   HONEYMOONCHERRY TEAM — petite présence chaleureuse dans le LIVE uniquement.
   Environ toutes les 5 minutes (entre 4 et 6 min, au hasard), un message
   court apparaît, jamais deux fois le même d'affilée (file mélangée,
   mémorisée sur l'appareil quand c'est possible).
   Ton : chaleureux, court, élégant, communautaire. Jamais autoritaire.
   Formes : message dans le chat, petite notification, slide, bannière.
   Ce n'est PAS un outil de surveillance : rien n'est lu ni envoyé, chaque
   spectateur voit simplement ces petits mots s'afficher chez lui.
   ===================================================================== */
(function(){
  // ---------- Banque de messages ----------
  // Ouvertures (avec ou sans emoji, variées)
  const OPEN_FR = [
    '👋 Salut, HoneymoonCherry passe par ici !', '🍒 Coucou, ici la HoneyCherry Team !', 'Hello tout le monde !', '✨ Petit passage de la team Honeymoon :',
    '💕 Coucou la communauté !', 'Bonsoir à toutes et à tous !', '🍒 HoneymoonCherry vous fait un petit coucou !', '🎀 Hey, la HoneyCherry Team est là !',
    'Petit coucou de Honeymoon !', '🌙 Bonsoir la team !', '🥂 Santé à tout le monde !', 'Salut la compagnie !', '💫 Un petit mot de la HoneyCherry Team :',
    '🍯 Douce soirée à vous !', 'Hello hello !', '🌸 Coucou les amis !', '👋 Re-bonjour à tous !', '🍒 La team Honeymoon passe dire bonjour !',
    'Coucou, c’est nous !', '💖 Petite pensée de la HoneyCherry Team :', '🌟 Hello la communauté Honeymoon !', 'Bonsoir, belle équipe !', '🍒 Psst…',
    '😊 Coucou !', '🎶 Hello les noctambules !'
  ];
  const BODY_FR = [
    'Passez un bon moment et soyez agréables les uns avec les autres.', '{name} est en live pour vous, n’hésitez pas à l’encourager.',
    'J’espère que vous profitez de ce moment.', 'Profitez du live et partagez de bonnes vibes.', 'Merci de faire vivre la communauté Honeymoon.',
    'Profitez du moment, échangez et amusez-vous !', 'La communauté Honeymoon est avec vous.', 'Un petit mot gentil fait toujours plaisir.',
    'Belle soirée à tous ici.', 'Content de vous voir aussi nombreux.', 'Vous êtes au bon endroit pour passer un bon moment.', 'Merci d’être là ce soir.',
    'Que la bonne humeur continue !', 'Ici, chaque message compte.', 'Une petite réaction, un cœur, un mot… ça fait toujours plaisir à {name}.',
    'L’ambiance est top, continuez comme ça.', 'Prenez soin les uns des autres.', 'Bienvenue aux nouveaux venus !', 'Installez-vous confortablement.',
    'Merci pour cette belle énergie.', 'Bonne humeur et bienveillance, c’est la recette Honeymoon.', 'Vous rendez ce live encore plus agréable.',
    'Un grand merci à tous ceux qui soutiennent {name}.', 'Rejoignez la communauté et suivez {name} pour ne rien manquer.',
    'Pensez à suivre {name} pour être prévenu de ses prochains lives.', 'Un tip, un mot doux ou juste un cœur : chaque geste compte.',
    'On est bien ensemble, non ?', 'Que ce moment vous fasse du bien.', 'Belle découverte à ceux qui arrivent.', 'La soirée ne fait que commencer.',
    'Merci de garder cette ambiance si chaleureuse.', 'Honeymoon, c’est aussi vous.', 'Votre présence fait vivre ce live.', 'Souriez, vous êtes sur Honeymoon.',
    'Petit conseil tout doux : buvez un verre d’eau 😉', 'Profitez, partagez, savourez.', 'Encore merci d’être avec {name} ce soir.',
    'Une communauté sympa, c’est grâce à vous.', 'Toujours un plaisir de vous retrouver ici.', 'Faites-vous plaisir et faites plaisir.',
    'Chaque live est unique, profitez-en.', 'Un petit message à {name} ? Elle adore vous lire.', 'Bienvenue dans la bulle Honeymoon.',
    'Douceur et bonne humeur au programme.', 'Merci pour vos messages, ils font la différence.', 'On vous souhaite un excellent moment.',
    'Qui vient d’arriver ? Bienvenue !', 'Faites durer le plaisir.', 'Merci de rendre cet espace si agréable.', 'Passez une soirée pleine de bonnes surprises.',
    'Les belles rencontres commencent par un simple bonjour.', 'Le chat est à vous, amusez-vous !', 'Ici on partage, on rigole, on profite.',
    'Envie d’un moment rien qu’à deux ? Le show privé est là pour ça.', 'Merci pour votre fidélité, ça compte énormément.',
    'Pensez à liker si vous passez un bon moment.', 'Honeymoon vous souhaite un excellent moment dans le live.', 'Belle vibe ce soir, merci à vous.',
    'Que la soirée soit douce.', 'Vous êtes adorables, continuez !', 'Un beau moment à partager, profitez-en bien.', 'Gardez le sourire, ça vous va bien.',
    'On adore cette ambiance.', 'Merci d’être une communauté aussi bienveillante.', 'Restez, on est bien.', 'Un petit cœur pour {name} ?',
    'Chaque soutien aide {name} à faire encore plus de lives.', 'Bonne continuation à tous.', 'Le live vous plaît ? Dites-le à {name} !'
  ];
  // Messages complets (sans ouverture)
  const SOLO_FR = [
    '✨ Honeymoon vous souhaite un excellent moment dans le live.', '🍒 Profitez du live et partagez de bonnes vibes.',
    '👋 La communauté Honeymoon est avec vous. Passez un bon moment !', '❤️ Merci de faire vivre la communauté Honeymoon.',
    '🎀 Profitez du moment, échangez et amusez-vous !', '🍒 Salut HoneyCherry ! {name} est en live et disponible pour vous. N’hésitez pas à la soutenir et à l’encourager.',
    'Douce soirée sur Honeymoon 🌙', 'Belle énergie ici, merci à vous ✨', 'HoneymoonCherry vous embrasse 💋', 'Un live, une communauté, de bonnes vibes 🍒',
    'Merci d’être là, tout simplement.', 'On vous aime fort, la team 💕', 'Toujours plus de bonne humeur sur Honeymoon ☀️', 'Petit moment de douceur, profitez 🍯'
  ];
  const OPEN_EN = [
    '👋 Hi, HoneymoonCherry passing by!', '🍒 Hey, HoneyCherry Team here!', 'Hello everyone!', '✨ A quick hello from the Honeymoon team:',
    '💕 Hey community!', 'Good evening, everyone!', '🍒 HoneymoonCherry says hi!', '🎀 Hey, the HoneyCherry Team is here!', 'A little hello from Honeymoon!',
    '🌙 Evening, team!', '🥂 Cheers, everyone!', 'Hi folks!', '💫 A little word from the HoneyCherry Team:', '🍯 Sweet evening to you!', 'Hello hello!',
    '🌸 Hey friends!', '👋 Hi again, everyone!', '🍒 The Honeymoon team stops by to say hi!', 'Hey, it’s us!', '💖 A little thought from the HoneyCherry Team:',
    '🌟 Hello Honeymoon community!', 'Good evening, lovely crew!', '🍒 Psst…', '😊 Hey!', '🎶 Hello night owls!'
  ];
  const BODY_EN = [
    'Have a great time and be kind to each other.', '{name} is live for you, feel free to cheer her on.', 'Hope you’re enjoying this moment.',
    'Enjoy the live and share good vibes.', 'Thanks for keeping the Honeymoon community alive.', 'Enjoy the moment, chat and have fun!',
    'The Honeymoon community is with you.', 'A kind word always feels good.', 'Lovely evening to everyone here.', 'So happy to see so many of you.',
    'You’re in the right place for a good time.', 'Thanks for being here tonight.', 'Keep the good mood going!', 'Every message counts here.',
    'A reaction, a heart, a word… it always makes {name} smile.', 'The vibe is great, keep it up.', 'Take care of each other.', 'Welcome to all newcomers!',
    'Make yourselves comfortable.', 'Thanks for this lovely energy.', 'Good mood and kindness: the Honeymoon recipe.', 'You make this live even nicer.',
    'A big thank you to everyone supporting {name}.', 'Join the community and follow {name} so you never miss a thing.', 'Follow {name} to know when she’s live next.',
    'A tip, a sweet word or just a heart: every gesture counts.', 'We’re good together, right?', 'May this moment do you good.', 'Welcome to those just arriving.',
    'The evening is only getting started.', 'Thanks for keeping the vibe so warm.', 'Honeymoon is you, too.', 'Your presence brings this live to life.',
    'Smile, you’re on Honeymoon.', 'Gentle tip: grab a glass of water 😉', 'Enjoy, share, savour.', 'Thanks again for being with {name} tonight.',
    'A friendly community, thanks to you.', 'Always a pleasure to see you here.', 'Treat yourself and spread the joy.', 'Every live is unique, enjoy it.',
    'A little message for {name}? She loves reading you.', 'Welcome to the Honeymoon bubble.', 'Sweetness and good mood on the menu.',
    'Thanks for your messages, they make a difference.', 'Wishing you a wonderful time.', 'Who just arrived? Welcome!', 'Make it last.',
    'Thanks for making this space so pleasant.', 'Have an evening full of nice surprises.', 'Great connections start with a simple hello.',
    'The chat is yours, have fun!', 'Here we share, laugh and enjoy.', 'Fancy a one-on-one moment? That’s what the private show is for.',
    'Thanks for your loyalty, it means a lot.', 'Leave a like if you’re having a good time.', 'Honeymoon wishes you a wonderful time in the live.',
    'Great vibe tonight, thank you.', 'May the evening be sweet.', 'You’re lovely, keep going!', 'A beautiful moment to share, enjoy it.',
    'Keep smiling, it suits you.', 'We love this atmosphere.', 'Thanks for being such a kind community.', 'Stay a while, it’s nice here.',
    'A little heart for {name}?', 'Every bit of support helps {name} do more lives.', 'Have a great time, everyone.', 'Enjoying the live? Tell {name}!'
  ];
  const SOLO_EN = [
    '✨ Honeymoon wishes you a wonderful time in the live.', '🍒 Enjoy the live and share good vibes.', '👋 The Honeymoon community is with you. Have a great time!',
    '❤️ Thanks for keeping the Honeymoon community alive.', '🎀 Enjoy the moment, chat and have fun!',
    '🍒 Hi HoneyCherry! {name} is live and here for you. Feel free to support and cheer her on.', 'Sweet evening on Honeymoon 🌙',
    'Lovely energy here, thank you ✨', 'HoneymoonCherry sends you a kiss 💋', 'One live, one community, good vibes 🍒', 'Thanks for being here, simply.',
    'Lots of love, team 💕', 'Always more good mood on Honeymoon ☀️', 'A sweet little moment, enjoy 🍯'
  ];
  // Côté créatrice : des petits mots pour elle
  const CREATOR_FR = [
    'Belle énergie ce soir ✨ La communauté est avec toi.', '🍒 La HoneyCherry Team te souhaite un super live !', 'Tu rayonnes ce soir, continue comme ça 💕',
    'Pense à boire un peu d’eau 😉', 'Ton public est adorable ce soir.', 'Un petit merci à ceux qui te soutiennent fait toujours plaisir.',
    'N’oublie pas : tu peux proposer ton show privé à tout moment.', 'Belle ambiance dans ton chat 🍯', 'Honeymoon est fière de toi 🌸',
    'Prends ton temps, profite du moment.', 'Ton objectif avance, bravo !', 'Un petit sourire et c’est reparti ✨', 'Merci de faire vivre Honeymoon 💖',
    'La team pense à toi, bon live !', 'Tu fais du super boulot.'
  ];
  const CREATOR_EN = [
    'Great energy tonight ✨ The community is with you.', '🍒 The HoneyCherry Team wishes you a great live!', 'You’re glowing tonight, keep it up 💕',
    'Remember to sip some water 😉', 'Your audience is lovely tonight.', 'A little thank-you to your supporters always goes a long way.',
    'Remember: you can offer your private show anytime.', 'Lovely vibe in your chat 🍯', 'Honeymoon is proud of you 🌸', 'Take your time, enjoy the moment.',
    'Your goal is moving, well done!', 'A little smile and off we go ✨', 'Thanks for bringing Honeymoon to life 💖', 'The team is thinking of you, have a great live!',
    'You’re doing an amazing job.'
  ];

  const FR = () => (typeof LANG === 'undefined' || LANG === 'fr');
  const rnd = (n) => Math.floor(Math.random() * n);
  const stripEmoji = (s) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2764}\u{FE0F}]/gu, '').replace(/\s{2,}/g, ' ').replace(/^\s*[:,]\s*/, '').trim();

  // Liste de tous les messages possibles (ouverture + corps, ou message seul)
  function buildPool(role){
    const fr = FR();
    if(role === 'creator') return (fr ? CREATOR_FR : CREATOR_EN).map((t, i) => 'c' + i + '|' + t);
    const open = fr ? OPEN_FR : OPEN_EN, body = fr ? BODY_FR : BODY_EN, solo = fr ? SOLO_FR : SOLO_EN;
    const pool = [];
    solo.forEach((s, i) => pool.push('s' + i + '|' + s));
    body.forEach((b, i) => { pool.push('b' + i + '|' + b); open.forEach((o, j) => pool.push('o' + j + 'b' + i + '|' + o + ' ' + b)); });
    return pool;
  }
  // Tirage sans répétition visible : on évite les 60 derniers messages ET la même ouverture/le même corps que juste avant
  const STORE = 'hm_cherry_recent_v1';
  function loadRecent(){ try{ return JSON.parse(localStorage.getItem(STORE) || '[]'); }catch(e){ return []; } }
  function saveRecent(a){ try{ localStorage.setItem(STORE, JSON.stringify(a.slice(-60))); }catch(e){} }
  let lastParts = { o: null, b: null };
  function pickMessage(role, name){
    const pool = buildPool(role);
    const recent = loadRecent();
    let choice = null;
    for(let tries = 0; tries < 40; tries++){
      const cand = pool[rnd(pool.length)];
      const id = cand.split('|')[0];
      const o = (id.match(/o(\d+)/) || [])[1], b = (id.match(/b(\d+)/) || [])[1];
      if(recent.includes(id)) continue;
      if(o && o === lastParts.o) continue;
      if(b && b === lastParts.b) continue;
      if(b && recent.slice(-25).some(r => r.endsWith('b' + b) && /b\d+$/.test(r))) continue; // même phrase récemment
      choice = cand; lastParts = { o, b }; break;
    }
    if(!choice) choice = pool[rnd(pool.length)];
    const id = choice.split('|')[0];
    recent.push(id); saveRecent(recent);
    let text = choice.slice(choice.indexOf('|') + 1);
    if(text.includes('{name}')) text = name ? text.split('{name}').join(name) : text.split('{name}').join(FR() ? 'la modèle' : 'she');
    if(Math.random() < 0.3) text = stripEmoji(text) || text; // pas d'emoji systématique
    return text;
  }

  // ---------- Affichage (formes et couleurs variées) ----------
  const PALETTES = [
    ['#FFE3EF', '#FFF4E3', '#B2386E'], ['#F3E8FF', '#FFE8F4', '#7B3FF2'], ['#FFF1D6', '#FFE3EC', '#A3602A'], ['#E8F6FF', '#F6E8FF', '#5B4BC4'], ['#FFE9E3', '#FFF7E0', '#C0483A']
  ];
  const CHERRY_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3c2 3 4 4 7 4" stroke="#3E8E41" stroke-width="1.6" stroke-linecap="round"/><path d="M12 3c-1 3-3 6-5 8M12 3c0 3 1 7 4 9" stroke="#5a3b1e" stroke-width="1.4" stroke-linecap="round"/><circle cx="7" cy="15" r="4.2" fill="#E0334F"/><circle cx="16" cy="16" r="4.2" fill="#C8213F"/><circle cx="5.8" cy="13.6" r="1" fill="#fff" opacity=".7"/><circle cx="14.8" cy="14.6" r="1" fill="#fff" opacity=".7"/></svg>';
  function ensureStyle(){
    if(document.getElementById('hm-cherry-style')) return;
    const st = document.createElement('style');
    st.id = 'hm-cherry-style';
    st.textContent = `
      @keyframes hmCherryIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
      @keyframes hmCherryDrop{from{opacity:0;transform:translate(-50%,-12px)}to{opacity:1;transform:translate(-50%,0)}}
      @keyframes hmCherrySlide{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
      .hm-cherry-chat{animation:hmCherryIn .45s ease-out;margin:6px 0;padding:8px 11px;border-radius:14px;font-size:12.5px;line-height:1.45;display:flex;gap:8px;align-items:flex-start;}
      .hm-cherry-chat b{display:block;font-size:10.5px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:2px;}
      .hm-cherry-pop{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:7;max-width:86%;padding:8px 14px;border-radius:999px;font-size:12.5px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:hmCherryDrop .45s ease-out;display:flex;gap:7px;align-items:center;transition:opacity .5s;}
      .hm-cherry-slide{position:absolute;left:10px;bottom:56px;z-index:7;max-width:70%;padding:10px 14px;border-radius:16px;font-size:12.5px;box-shadow:0 6px 18px rgba(0,0,0,.25);animation:hmCherrySlide .5s ease-out;display:flex;gap:8px;align-items:flex-start;transition:opacity .5s;}
      .hm-cherry-strip{animation:hmCherryIn .45s ease-out;padding:6px 12px;font-size:11.5px;text-align:center;display:flex;gap:6px;align-items:center;justify-content:center;transition:opacity .5s;}
    `;
    document.head.appendChild(st);
  }
  function show(text){
    ensureStyle();
    const [c1, c2, ink] = PALETTES[rnd(PALETTES.length)];
    const label = 'HoneymoonCherry Team';
    const wrap = document.getElementById('hm-live-video-wrap');
    const list = document.getElementById('hm-live-chat-list');
    // Forme : chat (souvent), notification, slide, bannière
    const forms = ['chat', 'chat', 'chat', 'pop', 'slide', 'strip'].filter(f => (f === 'chat' || f === 'strip') ? !!list : !!wrap);
    const form = forms.length ? forms[rnd(forms.length)] : null;
    if(!form) return;
    const fade = (el, ms) => { setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 600); }, ms); };
    if(form === 'chat'){
      const row = document.createElement('div');
      row.className = 'hm-cherry-chat';
      row.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
      row.style.color = '#3a2630';
      row.innerHTML = `<span style="flex-shrink:0;margin-top:1px;">${CHERRY_SVG}</span><span><b style="color:${ink};">${label}</b>${escText(text)}</span>`;
      list.appendChild(row);
      list.scrollTop = list.scrollHeight;
    } else if(form === 'pop'){
      const el = document.createElement('div');
      el.className = 'hm-cherry-pop';
      el.style.background = `linear-gradient(135deg, ${c1}, ${c2})`; el.style.color = '#3a2630';
      el.innerHTML = `${CHERRY_SVG}<span>${escText(text)}</span>`;
      wrap.appendChild(el); fade(el, 6000);
    } else if(form === 'slide'){
      const el = document.createElement('div');
      el.className = 'hm-cherry-slide';
      el.style.background = 'rgba(255,255,255,.94)'; el.style.color = '#3a2630'; el.style.borderLeft = `4px solid ${ink}`;
      el.innerHTML = `<span style="flex-shrink:0;">${CHERRY_SVG}</span><span><b style="display:block;font-size:10.5px;color:${ink};text-transform:uppercase;letter-spacing:.04em;">${label}</b>${escText(text)}</span>`;
      wrap.appendChild(el); fade(el, 7000);
    } else {
      const el = document.createElement('div');
      el.className = 'hm-cherry-strip';
      el.style.background = `linear-gradient(90deg, ${c1}, ${c2})`; el.style.color = ink;
      el.innerHTML = `${CHERRY_SVG}<span>${escText(text)}</span>`;
      list.parentElement ? list.parentElement.insertBefore(el, list.nextSibling) : list.appendChild(el);
      fade(el, 8000);
    }
  }

  // ---------- Rythme : ~toutes les 5 minutes ----------
  let timer = null, state = null;
  function nextDelay(first){ return first ? (90 + rnd(90)) * 1000 : (240 + rnd(120)) * 1000; } // 1er : 1,5–3 min ; ensuite 4–6 min
  function schedule(first){
    clearTimeout(timer);
    timer = setTimeout(() => {
      if(!state) return;
      if(document.hidden){ schedule(false); return; } // onglet caché : on attend
      show(pickMessage(state.role, state.getName()));
      schedule(false);
    }, nextDelay(first));
  }
  // role : 'viewer' | 'creator'
  window.hmCherryStart = function(role, getName){
    state = { role: role === 'creator' ? 'creator' : 'viewer', getName: typeof getName === 'function' ? getName : () => '' };
    schedule(true);
  };
  window.hmCherryStop = function(){
    state = null; clearTimeout(timer); timer = null;
    document.querySelectorAll('.hm-cherry-pop, .hm-cherry-slide, .hm-cherry-strip').forEach(el => el.remove());
  };
  window.hmCherryPreview = function(role, name){ ensureStyle(); show(pickMessage(role || 'viewer', name || '')); }; // pour tester
  window.hmCherryPoolSize = function(role){ return buildPool(role || 'viewer').length; };
})();
