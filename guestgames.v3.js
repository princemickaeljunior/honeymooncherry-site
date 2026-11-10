/* =====================================================================
   UNIVERS INVITÉ — Roue et Dé du site en scène HoneymoonCherry
   (fichier à part : guestgames.v3.js, chargé APRÈS app.js)
   Remplace seulement l'affichage de 4 fonctions de app.js (même logique,
   mêmes questions, même progression) :
   - guRenderWheel / guSpin : roue rouge/noir/or (cadeaux + numéros, « ? »)
     posée sur la scène de la présentatrice (cheveux noirs) ;
   - guRenderDiceStage / guRollDice : le même dé, devant la présentatrice
     blonde ;
   - à l'arrêt : scène du gain (blonde en blanc, boîte qui s'ouvre, cœurs,
     son « Waaaouh ! Super ! ») qui annonce le numéro, puis la question.
   Images : celles de gamesimg.js (aucun fichier image à envoyer).
   ===================================================================== */
function hgIsFr(){ return typeof LANG === 'undefined' || LANG === 'fr'; }
function hgGuStyle(){
  if(document.getElementById('hg-gu-style')) return;
  const st = document.createElement('style');
  st.id = 'hg-gu-style';
  st.textContent = `
    .hgu-scene{position:relative;width:calc(100% + 28px);margin:6px -14px 10px;aspect-ratio:1024/1100;overflow:hidden;border-radius:18px;background:#14070b center top/100% auto no-repeat;box-shadow:0 10px 30px rgba(0,0,0,.4),0 0 0 1px rgba(217,183,101,.35);}
    .hgu-scene::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,5,8,.25),transparent 20%,transparent 78%,rgba(14,5,8,.75));pointer-events:none;}
    .hgu-wheel{position:absolute;left:-20%;top:5.4%;width:76.2%;aspect-ratio:1;z-index:2;}
    .hgu-wheel .gu-wheel-spin-holder{position:absolute;inset:0;}
    .hgu-arm{position:absolute;left:28.32%;top:35.91%;width:38.09%;height:auto;z-index:4;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35));}
    .hgu-wheel .gu-wheel-spin-holder > svg{width:100%;height:100%;display:block;filter:drop-shadow(0 10px 24px rgba(0,0,0,.55));}
    .hgu-pointer{position:absolute;left:50%;top:-4%;width:15%;height:auto;transform:translateX(-50%);z-index:3;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6));}
    .hgu-wheel.spinning .hgu-pointer{animation:hguTick .11s ease-in-out infinite alternate;}
    @keyframes hguTick{from{transform:translateX(-50%) rotate(-8deg);}to{transform:translateX(-50%) rotate(8deg);}}
    .hgu-bulb{animation:hguBulb 1s ease-in-out infinite alternate;}
    .hgu-bulb.b2{animation-delay:.5s;}
    .hgu-wheel.spinning .hgu-bulb{animation-duration:.16s;}
    @keyframes hguBulb{from{opacity:.35;}to{opacity:1;}}
    .hgu-dice{position:absolute;left:16%;top:46%;transform:translate(-50%,-50%);z-index:2;perspective:700px;}
    .hgu-dice::before{content:'';position:absolute;left:50%;top:50%;width:190px;height:190px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,220,140,.55),rgba(255,60,110,.25) 45%,transparent 70%);animation:hguGlow 1.6s ease-in-out infinite alternate;}
    @keyframes hguGlow{from{opacity:.6;}to{opacity:1;}}
  `;
  document.head.appendChild(st);
}
function hgImgData(k){ return (window.HG_IMG_DATA && window.HG_IMG_DATA[k]) || ''; }

/* Roue rouge / noir / or : chaque case = un petit cadeau + son numéro (ou « ? »).
   Même géométrie que l'ancienne roue (case i centrée à i*seg + seg/2 depuis le
   haut) pour que le tirage de guSpin tombe exactement sur la bonne case. */
function hgGuWheelSvg(){
  const slices = guWheelThemes(), n = slices.length, seg = 360 / n, R = 132;
  const P = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [(r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)]; };
  const gift = typeof HG_ICONS !== 'undefined' ? HG_ICONS.gift : '';
  let body = '', num = 0;
  slices.forEach((s, i) => {
    const [x0, y0] = P(i * seg, R), [x1, y1] = P((i + 1) * seg, R);
    const mid = i * seg + seg / 2;
    const mystery = s.type === 'mystery';
    const fill = mystery ? 'url(#hguMyst)' : (i % 2 ? 'url(#hgxSegBlack)' : 'url(#hgxSegRed)');
    const label = mystery ? '?' : String(++num);
    const [gx, gy] = P(mid, R * .76), [tx, ty] = P(mid, R * .5);
    const gs = Math.max(16, Math.min(30, seg * 1.15));
    body += `<path d="M0 0L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${fill}" stroke="url(#hgxGoldH)" stroke-width="1.6"/>
      <g transform="translate(${gx} ${gy}) rotate(${mid})"><svg x="${-gs / 2}" y="${-gs / 2}" width="${gs}" height="${gs}" viewBox="0 0 32 32">${mystery ? (HG_ICONS.sparkle || '') : gift}</svg></g>
      <text x="${tx}" y="${ty}" transform="rotate(${mid} ${tx} ${ty})" text-anchor="middle" dominant-baseline="central" font-size="${Math.max(11, Math.min(17, seg * .7))}" font-weight="900" fill="${mystery ? '#FFE7A8' : '#fff'}" style="paint-order:stroke;stroke:rgba(0,0,0,.45);stroke-width:2.5px;">${label}</text>`;
  });
  const bulbs = Array.from({ length: 24 }, (_, i) => { const [x, y] = P(i * 15, 146.5); return `<circle cx="${x}" cy="${y}" r="5.5" fill="#FFD27A" opacity=".5" filter="url(#hgxSoft)"/><circle class="hgu-bulb ${i % 2 ? 'b2' : ''}" cx="${x}" cy="${y}" r="3.3" fill="#FFFBEA"/>`; }).join('');
  return `<svg viewBox="-158 -158 316 316">
    <defs><radialGradient id="hguMyst" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#E9B8FF"/><stop offset=".7" stop-color="#8E2BD8"/><stop offset="1" stop-color="#3A0E70"/></radialGradient></defs>
    <circle r="156" fill="url(#hgxGold)"/><circle r="141" fill="#1a0608"/>
    <g>${body}</g>
    <circle r="${R}" fill="none" stroke="url(#hgxGold)" stroke-width="3"/>
    ${bulbs}
    <circle r="40" fill="url(#hgxGold)"/><circle r="34" fill="#120406"/>
    <svg x="-24" y="-26" width="48" height="48" viewBox="0 0 32 32">${gift}</svg>
  </svg>`;
}
const HGU_POINTER = `<svg class="hgu-pointer" viewBox="0 0 46 56"><path d="M23 54 L3 6 Q23 0 43 6 Z" fill="#C8102E" stroke="url(#hgxGold)" stroke-width="3" stroke-linejoin="round"/><path d="M23 44 L11 10 Q23 6 35 10 Z" fill="#fff" opacity=".15"/></svg>`;

/* ---------- Roue ---------- */
function guRenderWheel(body){
  if(typeof hmGamesEnsureStyle === 'function') hmGamesEnsureStyle(); // dégradés + icônes SVG partagés
  hgGuStyle();
  guState.retries = 0;
  if(!guState.wheelTried){ guState.wheelTried = true; guSaveJourney({ wheelTried: true }); }
  body.innerHTML = `
    ${guProgressHtml()}
    <div class="hgu-scene" style="background-image:url('${hgImgData('setWheel')}');">
      <div class="hgu-wheel" id="hgu-wheel">${HGU_POINTER}
        <div class="gu-wheel-spin-holder" id="gu-wheel-holder" style="transform:rotate(${guState.wheelRotation}deg);">${hgGuWheelSvg()}</div>
      </div>
      ${hgImgData('setArm') ? `<img class="hgu-arm" src="${hgImgData('setArm')}" alt="">` : ''}
    </div>
    <button type="button" class="gu-spin-btn gu-wheel-btn" id="gu-spin-btn">${guIcon('compass',16)} ${escText(t('guSpin'))}</button>
    ${guMenuBackHtml()}
  `;
  document.getElementById('gu-spin-btn').onclick = guSpin;
  guWireMenuBack();
}
function guSpin(){
  const spinBtn = document.getElementById('gu-spin-btn');
  const holder = document.getElementById('gu-wheel-holder');
  if(!holder) return;
  spinBtn.disabled = true;
  const themesOrdered = guWheelThemes();
  const pool = guRemainingSlices().length ? guRemainingSlices() : themesOrdered;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const chosenIdx = themesOrdered.findIndex(th => th.id === chosen.id);
  const seg = 360 / themesOrdered.length;
  const targetSegCenter = chosenIdx * seg + seg / 2;
  const extraTurns = 5 + Math.floor(Math.random() * 2);
  const finalRotation = guState.wheelRotation + (extraTurns * 360) + (360 - targetSegCenter) - (guState.wheelRotation % 360);
  const wheel = document.getElementById('hgu-wheel');
  if(wheel) wheel.classList.add('spinning');
  holder.style.transition = 'transform 4.4s cubic-bezier(.12,.72,.08,1)';
  holder.style.transform = `rotate(${finalRotation}deg)`;
  guState.wheelRotation = finalRotation;
  if(typeof hmGamesTicks === 'function') hmGamesTicks(4.3);
  // numéro affiché de la case tirée (les cases « ? » ne comptent pas)
  const number = chosen.type === 'mystery' ? 0 : themesOrdered.slice(0, chosenIdx + 1).filter(s => s.type !== 'mystery').length;
  setTimeout(() => {
    if(wheel) wheel.classList.remove('spinning');
    if(!hgGuStillHere(holder)) return; // retour au menu / fenêtre fermée pendant la rotation
    hgGuAnnounce(number ? (hgIsFr() ? `N° ${number} !` : `No. ${number}!`) : (hgIsFr() ? 'Mystère ?' : 'Mystery?'), () => {
      guState.pendingId = chosen.id;
      guState.view = 'drawn';
      guRenderRoulette();
    });
  }, 4500);
}

/* ---------- Dé ---------- */
function guRenderDiceStage(body){
  if(typeof hmGamesEnsureStyle === 'function') hmGamesEnsureStyle();
  hgGuStyle();
  if(!guState.diceTried){ guState.diceTried = true; guSaveJourney({ diceTried: true }); }
  body.innerHTML = `
    ${guDiceProgressHtml()}
    <div class="coach-bubble-row"><div class="coach-mini-avatar">🍯</div><div class="coach-bubble-text chat-bot show">${escText(guVary('drawnIntro'))}</div></div>
    ${typeof hdsAvailable === 'function' && hdsAvailable()
      ? hdsSceneHtml('gu-dscene', 'width:calc(100% + 28px);margin:6px -14px 10px;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.4),0 0 0 1px rgba(217,183,101,.35);')
      : `<div class="hgu-scene" style="background-image:url('${hgImgData('wheel')}');"><div class="hgu-dice"><div class="gu-dice-wrap" style="padding:0;">${guBuildDiceCube()}</div></div></div>`}
    <button type="button" class="gu-spin-btn gu-dice-btn" id="gu-dice-roll-btn">${guIcon('dice',16)} ${escText(t('guDiceRoll'))}</button>
    <button type="button" class="gu-back-link" id="gu-dice-menu-back">${guIcon('backArrow',13)} ${escText(t('guBackToMenu'))}</button>
  `;
  const cube = document.getElementById('gu-dice-cube');
  if(cube) guSetCubeRotation(cube, guState.diceFace || 1, 0);
  document.getElementById('gu-dice-roll-btn').onclick = guRollDice;
  document.getElementById('gu-dice-menu-back').onclick = async () => {
    guState.path = null;
    await guSaveJourney({ path: null });
    guRenderRoulette();
  };
}
function guRollDice(){
  const btn = document.getElementById('gu-dice-roll-btn');
  const cube = document.getElementById('gu-dice-cube');
  const dscene = document.getElementById('gu-dscene');
  if(!cube && !dscene) return;
  if(btn) btn.disabled = true;
  const remainingThemes = SITE_DICE_THEMES.filter(th => !guState.diceDiscovered.includes(th.id));
  const themePool = remainingThemes.length ? remainingThemes : SITE_DICE_THEMES;
  const facePool = themePool.map(th => ({ face: SITE_DICE_THEMES.indexOf(th) + 1, theme: th }));
  if(guMysteryHasFresh()) facePool.push({ face: 6, theme: null });
  const chosen = facePool[Math.floor(Math.random() * facePool.length)];
  if(cube) guSetCubeRotation(cube, chosen.face, 2);
  if(dscene) hdsRoll(dscene);
  if(typeof hmGamesTicks === 'function') hmGamesTicks(dscene ? 1.9 : 1.1);
  if(dscene) setTimeout(() => hdsLand(dscene), 1800);
  const stage = dscene || cube;
  setTimeout(() => {
    if(!hgGuStillHere(stage)) return; // retour au menu / fenêtre fermée pendant le lancer
    guState.diceFace = chosen.face;
    setTimeout(() => {
      if(!hgGuStillHere(stage)) return;
      hgGuAnnounce(chosen.face === 6 ? (hgIsFr() ? 'Mystère ?' : 'Mystery?') : (hgIsFr() ? `Le ${chosen.face} !` : `Number ${chosen.face}!`), () => {
        if(chosen.face === 6){
          const picks = guPickTeases(1, guState.mysteryUnlocked);
          guState.currentMystery = picks[0];
          guState.diceView = 'mystery';
        }else{
          guState.dicePendingId = chosen.theme.id;
          guState.diceView = 'drawn';
        }
        guRenderRoulette();
      });
    }, dscene ? 800 : 400);
  }, dscene ? 1800 : 1150);
}

/* ---------- Scène d'annonce (blonde en blanc, boîte qui s'ouvre, cœurs, son) ---------- */
function hgGuAnnounce(text, done){
  let finished = false;
  const end = () => { if(finished) return; finished = true; party.classList.add('out'); setTimeout(() => { party.remove(); done(); }, 500); };
  if(typeof hmGamesWinStyle === 'function') hmGamesWinStyle();
  const party = document.createElement('div');
  party.className = 'hg-win';
  party.style.zIndex = '100000';
  party.style.pointerEvents = 'auto';
  party.style.cursor = 'pointer';
  const heart = typeof hmHeartSvg === 'function' ? hmHeartSvg : () => '';
  const hearts = Array.from({ length: 24 }, () => {
    const x = 36 + Math.random() * 28, dx = (Math.random() * 60 - 30).toFixed(0) + 'vw', d = (2.4 + Math.random() * 2).toFixed(2) + 's', w = (.5 + Math.random() * 2).toFixed(2) + 's';
    return `<span class="hg-win-heart" style="--x:${x.toFixed(1)}%;--dx:${dx};--d:${d};--w:${w};">${heart(Math.round(16 + Math.random() * 26), Math.floor(Math.random() * 4))}</span>`;
  }).join('');
  const sparks = Array.from({ length: 22 }, (_, i) => { const g = i / 22 * Math.PI * 2, r = 80 + Math.random() * 130; return `<i style="--x:${(Math.cos(g) * r).toFixed(0)}px;--y:${(Math.sin(g) * r - 40).toFixed(0)}px;"></i>`; }).join('');
  party.innerHTML = `<div class="hg-win-frame">
      <img class="hg-win-img" src="${hgImgData('win') || 'hc-game-win.jpg'}" alt="">
      ${typeof hmRaysSvg === 'function' ? hmRaysSvg().replace('class="hg-rays"', 'class="hg-win-rays"') : ''}
      <div class="hg-win-glow"></div>
      <div class="hg-win-spark">${sparks}</div>
      ${hearts}
      <div class="hg-win-veil"></div>
      <div class="hg-win-title">${escText(text)}</div>
      <div class="hg-win-sub">${typeof hmGameIconSvg === 'function' ? hmGameIconSvg('gift', 18) : '🎁'} ${escText(hgIsFr() ? 'Touchez pour continuer' : 'Tap to continue')}</div>
    </div>`;
  document.body.appendChild(party);
  const frame = party.querySelector('.hg-win-frame');
  frame.style.setProperty('--fw', frame.getBoundingClientRect().width + 'px');
  if(typeof hmGamesWinSound === 'function') hmGamesWinSound();
  party.onclick = () => { if(Date.now() - t0 > 450) end(); };
  const t0 = Date.now();
  setTimeout(end, 5200);
}

/* ---------- Protections (10/11/2026) ----------
   - hgGuStillHere : l'écran du jeu est toujours affiché (pas de retour au menu,
     fenêtre pas fermée) → sinon la roue / le dé ne relance rien tout seul.
   - Double appui : un 2e toucher sur le même bouton dans les 700 ms est ignoré
     (évite de lancer 2 fois une partie, un choix ou un lancer). */
function hgGuStillHere(el){
  const modal = document.getElementById('guestuniverse-modal');
  return !!(el && el.isConnected && modal && modal.classList.contains('open'));
}
(function hgGuNoDoubleTap(){
  let lastBtn = null, lastAt = 0;
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest && e.target.closest('#guestuniverse-modal #gu-body button');
    if(!btn) return;
    const now = Date.now();
    if(btn === lastBtn && now - lastAt < 700){
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      return;
    }
    lastBtn = btn; lastAt = now;
  }, true);
})();
