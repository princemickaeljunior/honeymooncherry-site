/* =====================================================================
   SCÈNE DU DÉ — présentatrice blonde au casino HoneymoonCherry, les 3 dés
   flottent puis tournent au lancer (fichier à part : dicescene.v1.js).
   Utilisée par le dé du LIVE (games.js) et le dé de l'Univers Invité
   (guestgames.js). Images : gamesimg.js (diceBg, die0..2).
   ===================================================================== */
// position des 3 dés dans l'image d'origine (1070 × 1470) : x0, y0, x1, y1
const HDS_DICE = [[256, 96, 450, 284], [82, 227, 278, 418], [334, 280, 518, 474]];
const HDS_W = 1070, HDS_H = 1100; // on montre le haut de l'image (1100 px sur 1470)
function hdsImg(k){ return (window.HG_IMG_DATA && window.HG_IMG_DATA[k]) || ''; }
function hdsStyle(){
  if(document.getElementById('hds-style')) return;
  const st = document.createElement('style');
  st.id = 'hds-style';
  st.textContent = `
    .hds-scene{position:relative;aspect-ratio:${HDS_W}/${HDS_H};overflow:hidden;background:#14070b center top/100% auto no-repeat;}
    .hds-scene::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,5,8,.2),transparent 20%,transparent 80%,rgba(14,5,8,.7));pointer-events:none;}
    .hds-die{position:absolute;height:auto;z-index:2;transform-origin:50% 50%;filter:drop-shadow(0 10px 16px rgba(0,0,0,.45)) drop-shadow(0 0 14px rgba(255,200,120,.35));animation:hdsFloat 3.2s ease-in-out infinite alternate;}
    .hds-die.d1{animation-delay:-1.1s;animation-duration:3.6s;} .hds-die.d2{animation-delay:-2.2s;animation-duration:2.9s;}
    @keyframes hdsFloat{from{transform:translateY(-5px) rotate(-6deg);}to{transform:translateY(7px) rotate(7deg);}}
    .hds-scene.rolling .hds-die{animation:hdsRoll .5s linear infinite;}
    .hds-scene.rolling .hds-die.d1{animation-duration:.42s;animation-direction:reverse;} .hds-scene.rolling .hds-die.d2{animation-duration:.58s;}
    @keyframes hdsRoll{0%{transform:translate(0,0) rotate(0) scale(1,1);}25%{transform:translate(6px,-16px) rotate(90deg) scale(.82,1.06);}50%{transform:translate(0,-26px) rotate(180deg) scale(1.06,.84);}75%{transform:translate(-6px,-12px) rotate(270deg) scale(.86,1.04);}100%{transform:translate(0,0) rotate(360deg) scale(1,1);}}
    .hds-scene.land .hds-die{animation:hdsLand .6s cubic-bezier(.2,1.6,.4,1);}
    @keyframes hdsLand{0%{transform:translateY(-30px) scale(1.15);}60%{transform:translateY(4px) scale(.96,1.04);}100%{transform:none;}}
    .hds-flash{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(circle at 30% 25%,rgba(255,240,200,.85),transparent 55%);opacity:0;}
    .hds-scene.land .hds-flash{animation:hdsFlash .7s ease-out;}
    @keyframes hdsFlash{0%{opacity:1;}100%{opacity:0;}}
  `;
  document.head.appendChild(st);
}
/* HTML de la scène (id facultatif pour la retrouver) */
function hdsSceneHtml(id, extraStyle){
  hdsStyle();
  const dice = HDS_DICE.map((b, i) => `<img class="hds-die d${i}" src="${hdsImg('die' + i)}" alt="" style="left:${(b[0] / HDS_W * 100).toFixed(2)}%;top:${(b[1] / HDS_H * 100).toFixed(2)}%;width:${((b[2] - b[0]) / HDS_W * 100).toFixed(2)}%;">`).join('');
  return `<div class="hds-scene" id="${id || 'hds-scene'}" style="background-image:url('${hdsImg('diceBg')}');${extraStyle || ''}">${dice}<div class="hds-flash"></div></div>`;
}
function hdsAvailable(){ return !!hdsImg('diceBg'); }
function hdsRoll(scene){ if(!scene) return; scene.classList.remove('land'); scene.classList.add('rolling'); }
function hdsLand(scene){ if(!scene) return; scene.classList.remove('rolling'); void scene.offsetWidth; scene.classList.add('land'); setTimeout(() => scene.classList.remove('land'), 800); }
