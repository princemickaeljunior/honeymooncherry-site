/* ================================================================
   TABLEAU DE BORD DIRECTEUR v5 — HoneymoonCherry (fichier à part : director.v5.js)
   Réservé à l'administrateur. Plein écran, responsive (ordinateur + mobile).
   Rubriques : Vue d'ensemble · Plaintes (messagerie type chat) · Comptes
   (suspendre / bannir / rembourser, avec confirmation) · Règles & documents
   · Enregistrer une créatrice · Maintenance.
   S'appuie sur tickets.js (catégories, "Que faire", fils de messages) et
   legal.js (flèches de défilement, cadre légal). Rien n'est exécuté au
   chargement : tout se lance à l'ouverture (hmOpenDirector).
   ================================================================ */

function hmDT(fr, en){ return (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en; }
function hmDEsc(s){ return typeof hmTkEsc === 'function' ? hmTkEsc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const HM_DIR_ICONS = {
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  hand: '<path d="M11 17l2 2a1 1 0 1 0 3-3"/><path d="M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="M21 3l1 11h-2"/><path d="M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  alert: '<path d="M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4"/>',
  pause: '<circle cx="12" cy="12" r="10"/><path d="M10 15V9M14 15V9"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l14.14 14.14"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  gavel: '<path d="M14.5 12.5l-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8"/>',
  scale: '<path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>'
};
function hmDIco(n, s, c){ return `<svg width="${s || 18}" height="${s || 18}" viewBox="0 0 24 24" fill="none" stroke="${c || 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${HM_DIR_ICONS[n] || ''}</svg>`; }

function hmDirEnsureStyle(){
  if(document.getElementById('hm-dir-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-dir-style';
  st.textContent = `
    #hm-director{position:fixed;inset:0;z-index:10060;background:var(--bg,#120e14);color:var(--text,#eee);display:flex;flex-direction:column;font-size:13.5px;}
    #hm-director *{box-sizing:border-box;}
    .hd-shell{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;}
    .hd-main{min-width:0;}
    .hd-side{display:flex;gap:6px;overflow-x:auto;padding:10px 12px;border-bottom:1px solid rgba(217,183,101,.2);background:var(--bg-elev,#1c1620);scrollbar-width:none;}
    .hd-side::-webkit-scrollbar{display:none;}
    .hd-brand, .hd-brand-sub{display:none;}
    .hd-side{align-items:center;}
    .hd-nav{display:flex;align-items:center;gap:8px;flex-shrink:0;border:1px solid rgba(217,183,101,.2);background:rgba(255,255,255,.03);color:var(--text,#eee);border-radius:999px;padding:8px 13px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;position:relative;}
    .hd-nav.active{background:var(--honey,#d9b765);border-color:var(--honey,#d9b765);color:#1a1206;}
    .hd-nav .hd-badge{background:#e0566b;color:#fff;border-radius:999px;font-size:10px;padding:1px 6px;margin-left:2px;}
    .hd-main{min-height:0;overflow-y:auto;padding:16px 14px 40px;}
    .hd-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 16px;}
    .hd-head h1{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:22px;margin:0;flex:1;min-width:200px;}
    .hd-date{color:var(--text-muted,#aaa);font-size:12px;}
    .hd-btn{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:9px 14px;font-size:12.5px;font-weight:700;cursor:pointer;border:1px solid rgba(217,183,101,.3);background:rgba(255,255,255,.03);color:var(--text,#eee);}
    .hd-btn.gold{background:var(--honey,#d9b765);border-color:var(--honey,#d9b765);color:#1a1206;}
    .hd-btn.red{border-color:rgba(224,86,107,.6);color:#ffb3bf;}
    .hd-btn.red.fill{background:#e0566b;border-color:#e0566b;color:#fff;}
    .hd-btn:disabled{opacity:.5;cursor:default;}
    .hd-card{border:1px solid rgba(217,183,101,.2);border-radius:18px;background:rgba(255,255,255,.03);padding:16px;}
    .hd-card h3{margin:0 0 10px;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--honey,#d9b765);display:flex;align-items:center;gap:8px;}
    .hd-kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:0 0 14px;}
    .hd-kpi{border:1px solid rgba(217,183,101,.2);border-radius:16px;padding:14px;background:rgba(255,255,255,.03);display:flex;flex-direction:column;gap:4px;cursor:default;}
    .hd-kpi b{font-family:'Fraunces',Georgia,serif;font-size:26px;font-weight:600;}
    .hd-kpi span{font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--text-muted,#aaa);}
    .hd-kpi.red{border-color:rgba(224,86,107,.5);background:rgba(224,86,107,.07);} .hd-kpi.red b{color:#ff8a9b;}
    .hd-kpi.blue b{color:#9cc3ff;}
    .hd-grid2{display:grid;grid-template-columns:1fr;gap:12px;}
    .hd-list-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border,#333);border-radius:12px;margin:0 0 8px;background:rgba(255,255,255,.02);cursor:pointer;}
    .hd-list-row:hover{border-color:var(--honey,#d9b765);}
    .hd-muted{color:var(--text-muted,#aaa);font-size:12px;}
    .hd-av{width:38px;height:38px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:#1a1206;background:linear-gradient(135deg,#d9b765,#f6dfa0);}
    .hd-steps{margin:0;padding-left:18px;} .hd-steps li{margin:0 0 6px;}
    .hd-docs{display:grid;grid-template-columns:1fr;gap:10px;}
    .hd-doc{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid rgba(217,183,101,.22);border-radius:16px;background:rgba(255,255,255,.03);cursor:pointer;text-align:left;color:var(--text,#eee);}
    .hd-doc:hover{border-color:var(--honey,#d9b765);}
    .hd-doc .hd-ic{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb, var(--honey,#d9b765) 13%, transparent);color:var(--honey,#d9b765);flex-shrink:0;}
    .hd-doc b{display:block;font-size:13.5px;} .hd-doc span{font-size:11.5px;color:var(--text-muted,#aaa);}
    /* ---- Plaintes : messagerie ---- */
    .hd-inbox{display:grid;grid-template-columns:minmax(0,1fr);height:calc(100vh - 200px);min-height:420px;border:1px solid rgba(217,183,101,.2);border-radius:20px;overflow:hidden;background:rgba(0,0,0,.18);}
    .hd-col{min-height:0;min-width:0;display:flex;flex-direction:column;}
    .hd-col-list{border-right:1px solid rgba(217,183,101,.15);}
    .hd-list-head{padding:12px;border-bottom:1px solid rgba(217,183,101,.15);display:flex;flex-direction:column;gap:8px;}
    .hd-search{display:flex;align-items:center;gap:8px;background:var(--bg,#120e14);border:1px solid var(--border,#333);border-radius:999px;padding:8px 12px;color:var(--text-muted,#aaa);}
    .hd-search input{flex:1;min-width:0;background:none;border:none;outline:none;color:var(--text,#eee);font-size:13px;}
    .hd-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;} .hd-chips::-webkit-scrollbar{display:none;}
    .hd-chip{flex-shrink:0;border:1px solid rgba(217,183,101,.25);background:none;color:var(--text,#eee);border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer;}
    .hd-chip.active{background:var(--honey,#d9b765);color:#1a1206;border-color:var(--honey,#d9b765);}
    .hd-convs{flex:1;overflow-y:auto;}
    .hd-conv{display:flex;gap:10px;padding:12px;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer;position:relative;}
    .hd-conv:hover{background:rgba(255,255,255,.03);} .hd-conv.active{background:rgba(217,183,101,.1);}
    .hd-conv::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:3px;background:var(--sev,#999);}
    .hd-conv .hd-av{width:40px;height:40px;}
    .hd-conv-main{flex:1;min-width:0;}
    .hd-conv-top{display:flex;align-items:center;gap:6px;}
    .hd-conv-name{font-weight:800;font-size:13px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .hd-conv-time{font-size:10.5px;color:var(--text-muted,#aaa);flex-shrink:0;}
    .hd-conv-sub{font-size:11.5px;color:var(--text-muted,#aaa);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;}
    .hd-conv-tags{display:flex;gap:5px;margin-top:5px;flex-wrap:wrap;}
    .hd-tag{font-size:9.5px;font-weight:800;border-radius:999px;padding:2px 7px;color:#fff;letter-spacing:.02em;}
    .hd-dot{width:9px;height:9px;border-radius:50%;background:#e0566b;flex-shrink:0;}
    .hd-col-chat{display:none;}
    .hd-chat-head{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid rgba(217,183,101,.15);}
    .hd-chat-head .hd-back, .hd-chat-head .hd-infobtn{background:none;border:none;color:var(--text,#eee);cursor:pointer;padding:4px;display:flex;}
    .hd-chat-title{flex:1;min-width:0;} .hd-chat-title b{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .hd-chat-title span{font-size:11px;color:var(--text-muted,#aaa);}
    .hd-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(600px 300px at 100% 0%, rgba(217,183,101,.06), transparent 70%);}
    .hd-b{max-width:78%;padding:9px 13px;border-radius:18px;font-size:13.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word;}
    .hd-b small{display:block;font-size:10px;opacity:.7;margin-top:4px;text-align:right;}
    .hd-b.in{align-self:flex-start;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);border-bottom-left-radius:6px;}
    .hd-b.out{align-self:flex-end;background:linear-gradient(135deg,#d9b765,#f1d48a);color:#1a1206;border-bottom-right-radius:6px;}
    .hd-b.dec{align-self:stretch;max-width:none;background:rgba(63,191,127,.1);border:1px solid rgba(63,191,127,.5);}
    .hd-b .hd-who{font-size:10.5px;font-weight:800;margin-bottom:3px;opacity:.85;}
    .hd-sys{align-self:center;font-size:11px;color:var(--text-muted,#aaa);background:rgba(255,255,255,.05);border-radius:999px;padding:4px 11px;}
    .hd-quick{display:flex;gap:6px;overflow-x:auto;padding:8px 12px 0;scrollbar-width:none;} .hd-quick::-webkit-scrollbar{display:none;}
    .hd-quick button{flex-shrink:0;border:1px solid rgba(217,183,101,.3);background:rgba(217,183,101,.06);color:var(--text,#eee);border-radius:999px;padding:6px 11px;font-size:11.5px;cursor:pointer;}
    .hd-composer{display:flex;gap:8px;align-items:flex-end;padding:10px 12px 12px;}
    .hd-composer textarea{flex:1;min-width:0;resize:none;height:46px;max-height:140px;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid rgba(217,183,101,.35);border-radius:22px;padding:12px 16px;font-size:13.5px;font-family:inherit;outline:none;}
    .hd-send{width:46px;height:46px;border-radius:50%;border:none;background:linear-gradient(135deg,#d9b765,#f1d48a);color:#1a1206;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;box-shadow:0 4px 14px rgba(217,183,101,.35);}
    .hd-col-info{display:none;overflow-y:auto;padding:12px;gap:10px;flex-direction:column;border-left:1px solid rgba(217,183,101,.15);}
    .hd-col-info .hd-card{padding:12px;}
    .hd-col-info ol{margin:0;padding-left:18px;font-size:12.5px;} .hd-col-info li{margin:0 0 5px;}
    .hd-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
    .hd-actions .hd-btn{justify-content:center;padding:9px 8px;font-size:11.5px;}
    .hd-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--text-muted,#aaa);padding:30px;text-align:center;}
    #hm-director .tk-kv{display:grid;grid-template-columns:100px 1fr;gap:3px 10px;font-size:12px;word-break:break-word;}
    #hm-director .tk-kv span:nth-child(odd){color:var(--text-muted,#aaa);}
    /* mobile : une colonne à la fois */
    .hd-inbox.show-chat .hd-col-list{display:none;} .hd-inbox.show-chat .hd-col-chat{display:flex;}
    .hd-inbox.show-info .hd-col-list, .hd-inbox.show-info .hd-col-chat{display:none;} .hd-inbox.show-info .hd-col-info{display:flex;}
    /* confirmation */
    .hd-modal{position:fixed;inset:0;z-index:10100;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;}
    .hd-modal-box{width:100%;max-width:380px;background:var(--bg-elev,#1c1620);border:1px solid rgba(217,183,101,.3);border-radius:20px;padding:20px;text-align:center;}
    .hd-modal-box h4{margin:8px 0;font-size:16px;} .hd-modal-box p{color:var(--text-muted,#aaa);font-size:13px;margin:0 0 14px;}
    .hd-modal-box input, .hd-modal-box textarea{width:100%;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:10px 12px;font-size:13.5px;margin:0 0 12px;font-family:inherit;}
    .hd-modal-actions{display:flex;gap:8px;} .hd-modal-actions .hd-btn{flex:1;justify-content:center;}
    @media (min-width: 860px){
      .hd-shell{grid-template-columns:230px minmax(0,1fr);grid-template-rows:1fr;}
      .hd-side{flex-direction:column;overflow:visible;border-bottom:none;border-right:1px solid rgba(217,183,101,.2);padding:18px 14px;gap:6px;}
      .hd-side{align-items:stretch;}
      .hd-brand{display:block;font-family:'Fraunces',Georgia,serif;font-size:18px;color:var(--honey,#d9b765);margin:0 0 2px;}
      .hd-brand-sub{display:block;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted,#aaa);margin:0 0 16px;}
      .hd-nav{border-radius:12px;padding:11px 12px;font-size:13px;}
      .hd-side .hd-exit{margin-top:auto;}
      .hd-main{padding:24px 30px 50px;}
      .hd-main-inner{max-width:1180px;margin:0 auto;}
      .hd-kpis{grid-template-columns:repeat(4,1fr);}
      .hd-grid2{grid-template-columns:1.3fr 1fr;}
      .hd-docs{grid-template-columns:1fr 1fr;}
      .hd-inbox{grid-template-columns:320px 1fr;height:calc(100vh - 130px);}
      .hd-inbox .hd-col-chat{display:flex;}
      .hd-inbox.show-chat .hd-col-list{display:flex;}
      .hd-inbox.show-info .hd-col-list, .hd-inbox.show-info .hd-col-chat{display:flex;}
      .hd-chat-head .hd-back{display:none;}
    }
    @media (min-width: 1200px){
      .hd-inbox{grid-template-columns:320px 1fr 320px;}
      .hd-inbox .hd-col-info{display:flex;}
      .hd-chat-head .hd-infobtn{display:none;}
      .hd-info-back{display:none !important;}
      .hd-inbox{grid-template-columns:300px 1fr 310px;}
    }
    @media (min-width: 860px) and (max-width: 1199px){
      .hd-inbox.show-info{grid-template-columns:320px 1fr 300px;}
      .hd-inbox.show-info .hd-col-info{display:flex;}
    }
  `;
  document.head.appendChild(st);
}

/* ---------------- État ---------------- */
let hmDir = { tab: 'overview', tickets: [], unsub: null, threadUnsub: null, activeId: null, filter: 'todo', search: '' };

function hmCloseDirector(){
  // 12/11/2026 : écran de chargement au « Retour au site »
  try{ if(window.hmProgress && window.hmProgress.page && document.getElementById('hm-director')) window.hmProgress.page(() => !document.getElementById('hm-director'), { min: 350, max: 6000 }); }catch(e){}
  document.documentElement.classList.remove('hm-dir-open');
  if(typeof hmKycDirStop === 'function') hmKycDirStop();
  if(hmDir.appsUnsub){ hmDir.appsUnsub(); hmDir.appsUnsub = null; }
  if(typeof hmJurisStop === 'function') hmJurisStop();
  if(hmDir.crUnsub){ hmDir.crUnsub(); hmDir.crUnsub = null; }
  if(hmDir.amUnsub){ hmDir.amUnsub(); hmDir.amUnsub = null; }
  if(typeof hmAmListUnsub !== 'undefined' && hmAmListUnsub){ hmAmListUnsub(); hmAmListUnsub = null; }
  if(hmDir.unsub){ hmDir.unsub(); hmDir.unsub = null; }
  if(hmDir.threadUnsub){ hmDir.threadUnsub(); hmDir.threadUnsub = null; }
  hmDir.activeId = null;
  document.getElementById('hm-director')?.remove();
}
/* ---------------- Signalements chat ----------------
   Chaque signalement : chat, motif, personne signalée, message, contexte,
   date, et nombre de signalements précédents contre la même personne. */
function hmDirChatReports(){
  const el = document.getElementById('hd-content'); if(!el) return;
  hmDir.crFilter = hmDir.crFilter || 'new';
  el.innerHTML = hmDirHead(hmDT('Signalements chat', 'Chat reports')) + `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;" id="hd-cr-filters">
      ${[['new', hmDT('À traiter', 'To review')], ['done', hmDT('Traités', 'Done')], ['archived', hmDT('Archivés', 'Archived')], ['all', hmDT('Tous', 'All')]].map(f => `<button type="button" class="hd-chip ${hmDir.crFilter === f[0] ? 'active' : ''}" data-f="${f[0]}" style="${hmDir.crFilter === f[0] ? 'background:var(--hd-accent);color:var(--hd-ink);' : ''}">${hmDEsc(f[1])}</button>`).join('')}
    </div>
    <div id="hd-cr-list"></div>`;
  el.querySelectorAll('#hd-cr-filters .hd-chip').forEach(b => b.onclick = () => { hmDir.crFilter = b.dataset.f; hmDirChatReports(); });
  hmDirChatReportsRender();
}
function hmDirChatReportsRender(){
  const list = document.getElementById('hd-cr-list'); if(!list) return;
  const ae = document.activeElement;
  if(ae && list.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return; // l'admin est en train d'écrire
  if(hmDir.crError){ list.innerHTML = `<div class="hd-card"><p class="hd-muted">${hmDT('Lecture impossible : ', 'Cannot read: ')}${hmDEsc(hmDir.crError)}</p></div>`; return; }
  const all = hmDir.chatReports || [];
  const countBy = {};
  all.forEach(x => { const k = x.data.authorKey || ''; if(k) countBy[k] = (countBy[k] || 0) + 1; });
  const rows = all.filter(x => {
    const arch = hmDirIsArchived('chat', x);
    if(hmDir.crFilter === 'archived') return arch;
    if(arch) return false;
    return hmDir.crFilter === 'all' || (x.data.status || 'new') === hmDir.crFilter;
  });
  if(!rows.length){ list.innerHTML = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${hmDT('Aucun signalement ici.', 'No reports here.')}</p></div>`; return; }
  const loc = (typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB';
  const fmt = (ts) => { const d = ts && typeof ts.toDate === 'function' ? ts.toDate() : (typeof ts === 'number' ? new Date(ts) : null); return d ? d.toLocaleString(loc, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'; };
  const chatLabel = (k) => (typeof HM_CHAT_REPORT_CHATS !== 'undefined' && HM_CHAT_REPORT_CHATS[k]) ? hmDT(HM_CHAT_REPORT_CHATS[k].fr, HM_CHAT_REPORT_CHATS[k].en) : k;
  const reasonLabel = (k) => typeof hmChatReasonLabel === 'function' ? hmChatReasonLabel(k) : k;
  const roleLabel = (r) => r === 'creator' ? hmDT('Créatrice', 'Creator') : r === 'member' ? hmDT('Membre', 'Member') : '';
  list.innerHTML = rows.map(x => {
    const r = x.data;
    const prev = Math.max(0, (countBy[r.authorKey] || 1) - 1);
    const isNew = (r.status || 'new') === 'new';
    const serious = r.reason === 'threat' || r.reason === 'harassment';
    const ctx = Array.isArray(r.context) ? r.context : [];
    return `
      <div class="hd-card" style="margin-bottom:10px;${serious && isNew ? 'border-color:rgba(224,69,90,.6);' : ''}">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span style="background:${serious ? '#E0455A' : 'var(--honey,#d9b765)'};color:${serious ? '#fff' : '#1a1206'};border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;">${hmDEsc(reasonLabel(r.reason))}</span>
          <span class="hd-chip" style="cursor:default;">${hmDEsc(chatLabel(r.chat))}</span>
          ${isNew ? '' : `<span class="hd-chip" style="cursor:default;opacity:.7;">✓ ${hmDT('Traité', 'Done')}</span>`}
          <span class="hd-muted" style="margin-left:auto;font-size:11.5px;">${hmDEsc(fmt(r.createdAt))}</span>
        </div>
        <div style="font-size:13px;margin-bottom:6px;"><b>${hmDT('Personne signalée', 'Reported person')} :</b> ${hmDEsc(r.authorName || '—')} ${roleLabel(r.authorRole) ? `<span class="hd-muted">(${hmDEsc(roleLabel(r.authorRole))})</span>` : ''}
          ${prev ? `<span style="margin-left:6px;background:#E0455A;color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800;">${prev} ${hmDT('autre(s) signalement(s)', 'other report(s)')}</span>` : `<span class="hd-muted" style="margin-left:6px;font-size:11.5px;">${hmDT('aucun autre signalement', 'no other report')}</span>`}
        </div>
        <div style="font-size:12px;" class="hd-muted">${hmDT('Signalé par', 'Reported by')} : ${hmDEsc(roleLabel(r.reporterRole) || '—')}${r.creatorId ? ' · ' + hmDT('créatrice', 'creator') + ' ' + hmDEsc(r.creatorId) : ''}</div>
        <div style="margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(224,69,90,.08);border-left:3px solid #E0455A;font-size:13.5px;">« ${hmDEsc(r.text || '')} »</div>
        ${ctx.length ? `<details style="margin-bottom:10px;"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--honey,#d9b765);">${hmDT('Voir le contexte', 'See context')} (${ctx.length})</summary>
          <div style="margin-top:8px;display:flex;flex-direction:column;gap:5px;">${ctx.map(m => `<div style="font-size:12.5px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.04);${m.text === r.text ? 'outline:1px solid #E0455A;' : ''}"><span class="hd-muted" style="font-size:11px;">${hmDEsc(roleLabel(m.who) || m.who || '')}${m.at ? ' · ' + hmDEsc(fmt(m.at)) : ''}</span><br>${hmDEsc(m.text || '')}</div>`).join('')}</div></details>` : ''}
        ${r.sanction ? `<div class="hd-muted" style="font-size:12px;margin-bottom:8px;">⚖️ ${hmDT('Décision appliquée', 'Decision applied')} : <b>${hmDEsc(typeof HM_LEGAL_ACTS !== 'undefined' && HM_LEGAL_ACTS[r.sanction] ? lgT(HM_LEGAL_ACTS[r.sanction]) : r.sanction)}</b></div>` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${typeof hmLegalPanel === 'function' ? `<button type="button" class="hd-btn gold hd-cr-legal" data-id="${x.id}">⚖️ ${hmDT('Décision', 'Decision')}</button>` : ''}
          <button type="button" class="hd-btn hd-cr-toggle" data-id="${x.id}">${isNew ? '✓ ' + hmDT('Marquer traité', 'Mark as done') : '↺ ' + hmDT('Remettre à traiter', 'Reopen')}</button>
          <button type="button" class="hd-btn hd-cr-arch" data-id="${x.id}">${HM_DIR_ARCH_ICO} ${hmDirIsArchived('chat', x) ? hmDT('Désarchiver', 'Unarchive') : hmDT('Archiver', 'Archive')}</button>
        </div>
        <div class="hd-cr-legal-zone" data-zone="${x.id}"></div>
      </div>`;
  }).join('');
  // Panneaux "Décision" ouverts : on les garde ouverts après chaque mise à jour
  hmDir.crOpen = hmDir.crOpen || new Set();
  const openLegal = (id) => {
    const item = (hmDir.chatReports || []).find(x => x.id === id); if(!item) return;
    const zone = list.querySelector(`.hd-cr-legal-zone[data-zone="${id}"]`); if(!zone) return;
    zone.innerHTML = '';
    const r = item.data;
    hmLegalPanel(zone, {
      key: r.reason, text: r.text || '', who: r.authorName || '',
      prior: Math.max(0, (countBy[r.authorKey] || 1) - 1),
      onAction: (act) => hmDirChatReportSanction(item, act)
    });
  };
  list.querySelectorAll('.hd-cr-legal').forEach(b => {
    b.onclick = () => {
      if(hmDir.crOpen.has(b.dataset.id)){ hmDir.crOpen.delete(b.dataset.id); const z = list.querySelector(`.hd-cr-legal-zone[data-zone="${b.dataset.id}"]`); if(z) z.innerHTML = ''; }
      else { hmDir.crOpen.add(b.dataset.id); openLegal(b.dataset.id); }
    };
  });
  hmDir.crOpen.forEach(id => openLegal(id));
  list.querySelectorAll('.hd-cr-arch').forEach(b => b.onclick = () => {
    const item = (hmDir.chatReports || []).find(x => x.id === b.dataset.id); if(!item) return;
    hmDirSetArchived('chat', item, !hmDirIsArchived('chat', item), item.ref);
  });
  list.querySelectorAll('.hd-cr-toggle').forEach(b => {
    b.onclick = async () => {
      const item = (hmDir.chatReports || []).find(x => x.id === b.dataset.id); if(!item) return;
      b.disabled = true;
      const isNew = (item.data.status || 'new') === 'new';
      try{
        await item.ref.update({ status: isNew ? 'done' : 'new', handledAt: firebase.firestore.FieldValue.serverTimestamp() });
      }catch(e){ console.error('chat report update error', e); if(typeof toast === 'function') toast(hmDT('Mise à jour impossible (règles Firebase ?).', 'Update failed (Firebase rules?).')); b.disabled = false; }
    };
  });
}
/* Applique la sanction choisie à la personne signalée dans un chat. */
async function hmDirChatReportSanction(item, act){
  const r = item.data;
  const FV = firebase.firestore.FieldValue;
  const markDone = async (label) => { try{ await item.ref.update({ status: 'done', sanction: act, handledAt: FV.serverTimestamp() }); }catch(e){ console.error('report sanction update error', e); } if(label && typeof toast === 'function') toast(label); };
  if(act === 'none'){ return hmDirConfirm({ icon: 'check', title: hmDT('Classer sans sanction ?', 'Close without sanction?'), text: hmDT('Le signalement sera marqué comme traité.', 'The report will be marked as done.'), yes: hmDT('Oui', 'Yes'), onYes: async () => { await markDone(hmDT('Classé sans suite.', 'Closed.')); } }); }
  let acc = null;
  if(r.authorRole === 'member' && r.authorUid) acc = { role: 'member', id: r.authorUid, name: r.authorName || r.authorUid };
  else if(r.authorRole === 'creator') acc = { role: 'creator', id: r.authorUid || r.creatorId, name: r.authorName || r.creatorId };
  else if(r.authorName){
    // Chat du live : on retrouve le compte grâce au pseudo
    try{
      const u = await db.collection('usernames').doc(String(r.authorName).trim().toLowerCase()).get();
      if(u.exists && u.data().uid) acc = { role: 'member', id: u.data().uid, name: r.authorName };
    }catch(e){ console.error('username lookup error', e); }
    if(!acc && typeof roster !== 'undefined' && Array.isArray(roster)){
      const c = roster.find(m => m && m.name && m.name.toLowerCase() === String(r.authorName).toLowerCase());
      if(c) acc = { role: 'creator', id: c.id, name: c.name };
    }
  }
  if(!acc){ if(typeof toast === 'function') toast(hmDT('Compte introuvable : c’est sans doute un visiteur non inscrit (pas de compte à sanctionner).', 'Account not found: probably an unregistered visitor (no account to sanction).')); return; }
  hmDirAccountAction(act, acc, async (label) => { await markDone(); });
}
/* ---------------- Jurisprudence : tous les cas enregistrés ---------------- */
function hmDirJuris(){
  const el = document.getElementById('hd-content'); if(!el) return;
  if(typeof hmJurisWatch === 'function') hmJurisWatch();
  hmDir.jq = hmDir.jq || '';
  el.innerHTML = hmDirHead(hmDT('Jurisprudence', 'Case law')) + `
    <p class="hd-muted" style="margin:-4px 0 12px;font-size:12.5px;">${hmDT('Chaque cas tranché est enregistré ici, sans nom ni pseudo. Il est proposé automatiquement quand un cas semblable arrive : le système apprend tout seul.', 'Every decided case is saved here, without names. It is suggested automatically when a similar case comes in: the system learns by itself.')}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <input id="hd-jq" value="${hmDEsc(hmDir.jq)}" placeholder="${hmDT('Rechercher (mot, motif, loi…)', 'Search (word, reason, law…)')}" style="flex:1;min-width:180px;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:999px;padding:9px 14px;">
      <select id="hd-jnew-key" style="background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:999px;padding:9px 12px;">${Object.keys(typeof HM_LEGAL_KB !== 'undefined' ? HM_LEGAL_KB : {}).map(k => `<option value="${k}">${hmDEsc(lgT(HM_LEGAL_KB[k].label))}</option>`).join('')}</select>
      <button type="button" class="hd-btn gold" id="hd-jnew">＋ ${hmDT('Nouveau cas', 'New case')}</button>
    </div>
    <div id="hd-jnew-zone"></div>
    <div id="hd-jlist"></div>`;
  const q = el.querySelector('#hd-jq');
  q.oninput = () => { hmDir.jq = q.value; hmDirJurisList(); };
  el.querySelector('#hd-jnew').onclick = () => {
    const z = el.querySelector('#hd-jnew-zone'); z.innerHTML = '';
    hmLegalPanel(z, { key: el.querySelector('#hd-jnew-key').value, text: '', prior: 0, tab: 'new' });
  };
  if(!hmDir.jurisListener){ hmDir.jurisListener = () => { if(hmDir.tab === 'juris') hmDirJurisList(); }; document.addEventListener('hm-juris-updated', hmDir.jurisListener); }
  hmDirJurisList();
}
function hmDirJurisList(){
  const box = document.getElementById('hd-jlist'); if(!box) return;
  const ae = document.activeElement;
  if(ae && box.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return;
  if(typeof hmJuris === 'undefined'){ box.innerHTML = ''; return; }
  if(hmJuris.error){ box.innerHTML = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${hmDT('Lecture impossible : publie les règles Firebase v6.', 'Cannot read: publish Firebase rules v6.')}</p></div>`; return; }
  const q = (hmDir.jq || '').toLowerCase().trim();
  const rows = hmJuris.list.filter(x => !q || JSON.stringify(x.data).toLowerCase().includes(q))
    .sort((a, b) => (b.data.official ? 1 : 0) - (a.data.official ? 1 : 0) || (a.data.archived ? 1 : 0) - (b.data.archived ? 1 : 0));
  if(!rows.length){ box.innerHTML = `<div class="hd-card"><p class="hd-muted" style="margin:0;">${hmJuris.loaded ? hmDT('Aucun cas enregistré pour le moment.', 'No cases saved yet.') : hmDT('Chargement…', 'Loading…')}</p></div>`; return; }
  box.innerHTML = rows.map(x => {
    const d = x.data;
    const all = `${d.title || ''}\n${d.summary || ''}\n${hmDT('Règle', 'Rule')} : ${d.siteRule || ''}\n${hmDT('Loi', 'Law')} : ${d.law || ''}\n${d.decisionText || ''}`;
    return `<div class="hd-card" style="margin-bottom:10px;${d.archived ? 'opacity:.55;' : ''}${d.official ? 'border-color:rgba(63,191,127,.6);' : ''}">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <b style="font-size:14px;">${hmDEsc(d.title || '')}</b>
        <span class="hd-chip" style="cursor:default;">${hmDEsc(HM_LEGAL_KB[d.reason] ? lgT(HM_LEGAL_KB[d.reason].label) : (d.reason || ''))}</span>
        ${d.official ? `<span class="hd-chip" style="cursor:default;background:#3fbf7f;color:#08130c;">${hmDT('Règle officielle', 'Official rule')}</span>` : ''}
        ${d.archived ? `<span class="hd-chip" style="cursor:default;">${hmDT('Archivé', 'Archived')}</span>` : ''}
        <span class="hd-muted" style="margin-left:auto;font-size:11.5px;">${hmDT('utilisé', 'used')} ${d.uses || 0}×</span>
      </div>
      <p style="margin:0 0 6px;font-size:13px;">${hmDEsc(d.summary || '')}</p>
      ${d.siteRule ? `<p style="margin:0 0 4px;font-size:12.5px;"><b>${hmDT('Règle', 'Rule')} :</b> ${hmDEsc(d.siteRule)}</p>` : ''}
      ${d.law ? `<p style="margin:0 0 4px;font-size:12.5px;"><b>${hmDT('Loi', 'Law')} :</b> ${hmDEsc(d.law)} ${d.verified ? '✅' : `<span class="hd-muted">(${hmDT('non vérifiée', 'unverified')})</span>`}</p>` : ''}
      ${d.lawSource ? `<p style="margin:0 0 4px;font-size:12px;"><a href="${hmDEsc(d.lawSource)}" target="_blank" rel="noopener" style="color:#9fc7ff;">${hmDEsc(d.lawSource)}</a></p>` : ''}
      <p style="margin:0 0 8px;font-size:12.5px;"><b>${hmDT('Sanction', 'Sanction')} :</b> ${hmDEsc(HM_LEGAL_ACTS[d.sanction] ? lgT(HM_LEGAL_ACTS[d.sanction]) : (d.sanction || ''))}</p>
      ${d.decisionText ? `<p class="hd-muted" style="margin:0 0 8px;font-size:12px;white-space:pre-wrap;">${hmDEsc(d.decisionText)}</p>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="hd-btn" data-jcopy="${x.id}">📋 ${hmDT('Copier', 'Copy')}</button>
        <button type="button" class="hd-btn" data-jedit="${x.id}">✏️ ${hmDT('Modifier', 'Edit')}</button>
        <button type="button" class="hd-btn ${d.official ? '' : 'gold'}" data-jofficial="${x.id}">${d.official ? hmDT('Retirer « règle officielle »', 'Remove “official rule”') : '★ ' + hmDT('En faire une règle officielle', 'Make it an official rule')}</button>
        <button type="button" class="hd-btn" data-jarch="${x.id}">${d.archived ? hmDT('Réactiver', 'Restore') : hmDT('Archiver', 'Archive')}</button>
      </div>
      <div data-jedit-zone="${x.id}"></div>
    </div>`;
  }).join('');
  const find = (id) => hmJuris.list.find(j => j.id === id);
  const FV = firebase.firestore.FieldValue;
  box.querySelectorAll('[data-jcopy]').forEach(b => b.onclick = () => { const d = find(b.dataset.jcopy).data; hmLegalCopy(`${d.title || ''}
${d.summary || ''}
${hmDT('Règle', 'Rule')} : ${d.siteRule || ''}
${hmDT('Loi', 'Law')} : ${d.law || ''}
${d.decisionText || ''}`); });
  box.querySelectorAll('[data-jofficial]').forEach(b => b.onclick = async () => { const x = find(b.dataset.jofficial); try{ await x.ref.update({ official: !x.data.official, updatedAt: FV.serverTimestamp() }); }catch(e){ console.error(e); } });
  box.querySelectorAll('[data-jarch]').forEach(b => b.onclick = async () => { const x = find(b.dataset.jarch); try{ await x.ref.update({ archived: !x.data.archived, updatedAt: FV.serverTimestamp() }); }catch(e){ console.error(e); } });
  box.querySelectorAll('[data-jedit]').forEach(b => b.onclick = () => {
    const x = find(b.dataset.jedit), d = x.data;
    const z = box.querySelector(`[data-jedit-zone="${x.id}"]`);
    const fld = (k, label, rows) => `<label class="hd-muted" style="display:block;font-size:11px;margin-top:8px;">${label}</label><textarea data-k="${k}" rows="${rows || 2}" style="width:100%;box-sizing:border-box;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:10px;padding:8px;font-family:inherit;">${hmDEsc(d[k] || '')}</textarea>`;
    z.innerHTML = fld('title', hmDT('Titre', 'Title'), 1) + fld('summary', hmDT('Résumé', 'Summary')) + fld('siteRule', hmDT('Règle', 'Rule')) + fld('law', hmDT('Loi', 'Law')) + fld('lawSource', 'Légifrance', 1) + fld('decisionText', hmDT('Message de décision', 'Decision message'), 3)
      + `<label style="display:flex;gap:8px;align-items:center;font-size:12px;margin:8px 0;"><input type="checkbox" data-k="verified" ${d.verified ? 'checked' : ''}> ${hmDT('Loi vérifiée sur Légifrance', 'Law checked on Légifrance')}</label>
         <button type="button" class="hd-btn gold" data-jsave="1"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg> ${hmDT('Enregistrer', 'Save')}</button>`;
    z.querySelector('[data-jsave]').onclick = async () => {
      const upd = { updatedAt: FV.serverTimestamp() };
      z.querySelectorAll('textarea[data-k]').forEach(t => { upd[t.dataset.k] = t.value.trim().slice(0, 1200); });
      upd.verified = !!z.querySelector('input[data-k="verified"]').checked;
      upd.keywords = hmJurisWords((upd.title || '') + ' ' + (upd.summary || '')).slice(0, 25);
      try{ await x.ref.update(upd); if(typeof toast === 'function') toast(hmDT('Cas mis à jour ✓', 'Case updated ✓')); z.innerHTML = ''; }catch(e){ console.error(e); if(typeof toast === 'function') toast(hmDT('Mise à jour refusée (règles Firebase v6 ?).', 'Update refused (Firebase rules v6?).')); }
    };
  });
}
/* Chats à l'amiable (membre ↔ créatrice ↔ équipe) — module amicable.js */
function hmDirAmicable(){
  const el = document.getElementById('hd-content'); if(!el) return;
  el.innerHTML = hmDirHead(hmDT('À l’amiable', 'Amicable')) + '<div class="hd-card" id="hd-am-zone"></div>';
  if(typeof hmRenderAmicableList === 'function') hmRenderAmicableList(document.getElementById('hd-am-zone'), { role: 'admin', noTitle: true });
  else document.getElementById('hd-am-zone').innerHTML = `<p class="hd-muted">${hmDT('Module « amicable.js » non chargé.', '“amicable.js” module not loaded.')}</p>`;
}
function hmDirHead(title, extra){
  const d = new Date().toLocaleDateString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<div class="hd-head"><h1>${hmDEsc(title)}</h1><span class="hd-date">${hmDEsc(d)}</span>${extra || ''}</div>`;
}
const hmDirOpen = x => typeof hmTkIsOpen === 'function' ? hmTkIsOpen(x.data) : true;

/* ---------------- Plaintes : messagerie ---------------- */
const HM_DIR_FILTERS = [
  ['todo', 'À traiter', 'To handle'], ['zero', 'Tolérance zéro', 'Zero tolerance'], ['refund', 'Remboursements', 'Refunds'],
  ['behavior', 'Comportement', 'Behaviour'], ['tech', 'Techniques', 'Technical'], ['done', 'Clôturées', 'Closed'], ['archived', 'Archivées', 'Archived'], ['all', 'Toutes', 'All']
];
function hmDirComplaints(){
  const el = document.getElementById('hd-content'); if(!el) return;
  el.innerHTML = `
    <div class="hd-inbox" id="hd-inbox">
      <div class="hd-col hd-col-list">
        <div class="hd-list-head">
          <div class="hd-search">${hmDIco('search', 15)}<input type="text" id="hd-search" placeholder="${hmDT('Rechercher un nom, un n° de ticket…', 'Search a name, ticket #…')}" value="${hmDEsc(hmDir.search)}"></div>
          <div class="hd-chips">${HM_DIR_FILTERS.map(f => `<button type="button" class="hd-chip ${hmDir.filter === f[0] ? 'active' : ''}" data-f="${f[0]}">${hmDEsc(hmDT(f[1], f[2]))}</button>`).join('')}</div>
        </div>
        <div class="hd-convs" id="hd-convs"></div>
      </div>
      <div class="hd-col hd-col-chat" id="hd-chat"><div class="hd-empty">${hmDIco('chat', 34, '#d9b765')}<b>${hmDT('Choisis une conversation', 'Pick a conversation')}</b><span>${hmDT('Les plaintes en rouge sont à traiter en premier.', 'Red complaints come first.')}</span></div></div>
      <div class="hd-col hd-col-info" id="hd-info"></div>
    </div>`;
  el.querySelector('#hd-search').oninput = (e) => { hmDir.search = e.target.value; hmDirRenderConvs(); };
  el.querySelectorAll('.hd-chip').forEach(b => b.onclick = () => { hmDir.filter = b.dataset.f; el.querySelectorAll('.hd-chip').forEach(x => x.classList.toggle('active', x === b)); hmDirRenderConvs(); });
  hmDirRenderConvs();
  // Flèches : choix de filtres (gauche/droite) et liste des conversations (haut/bas)
  if(typeof hmBoxHScrollArrows === 'function') hmBoxHScrollArrows(el.querySelector('.hd-chips'));
  if(typeof hmBoxScrollArrows === 'function') hmBoxScrollArrows(el.querySelector('#hd-convs'));
  if(hmDir.activeId) hmDirOpenConv(hmDir.activeId);
}
function hmDirFilterRows(){
  const f = hmDir.filter, q = hmDir.search.trim().toLowerCase();
  let rows = hmDir.tickets.filter(x => {
    const d = x.data, open = hmDirOpen(x);
    const arch = hmDirIsArchived('ticket', x);
    if(f === 'archived') return arch;
    if(arch) return false; // les archivées ne s'affichent que dans « Archivées »
    if(f === 'todo') return open && d.type !== 'technical';
    if(f === 'zero') return open && d.severity === 'zero';
    if(f === 'refund') return open && (d.cat === 'refund' || d.cat === 'payment');
    if(f === 'behavior') return open && ['behavior', 'harassment', 'stolen', 'scam'].includes(d.cat);
    if(f === 'tech') return open && d.type === 'technical';
    if(f === 'done') return !open;
    return true;
  });
  if(q) rows = rows.filter(x => (x.data.fromName || '').toLowerCase().includes(q) || hmTkId(x.id).toLowerCase().includes(q) || ((x.data.target && x.data.target.name) || '').toLowerCase().includes(q));
  const rank = { zero: 0, high: 1, tech: 2, normal: 3 };
  if(f !== 'done') rows = rows.slice().sort((a, b) => (rank[a.data.severity] ?? 3) - (rank[b.data.severity] ?? 3));
  return rows;
}
function hmDirRenderConvs(){
  const box = document.getElementById('hd-convs'); if(!box) return;
  const rows = hmDirFilterRows();
  box.innerHTML = rows.length ? rows.map(x => {
    const d = x.data, c = hmTkCat(d.cat), st = HM_TK_STATUS[d.status] || HM_TK_STATUS.new;
    return `<div class="hd-conv ${x.id === hmDir.activeId ? 'active' : ''}" data-id="${x.id}" style="--sev:${HM_TK_SEV_COLOR[d.severity] || '#999'};">
      <span class="hd-av">${hmDEsc((d.fromName || '?')[0].toUpperCase())}</span>
      <div class="hd-conv-main">
        <div class="hd-conv-top"><span class="hd-conv-name">${hmDEsc(d.fromName || '—')}</span>${d.adminUnread > 0 ? '<span class="hd-dot"></span>' : ''}<span class="hd-conv-time">${hmDEsc(hmTkDate(d.lastMessageAt))}</span></div>
        <div class="hd-conv-sub">${hmDEsc(hmTkId(x.id))} · ${hmDEsc(hmDT(c.fr, c.en))}<button type="button" class="hd-arch-btn" data-arch="${x.id}" title="${hmDir.filter === 'archived' ? hmDT('Désarchiver', 'Unarchive') : hmDT('Archiver', 'Archive')}">${HM_DIR_ARCH_ICO}<span>${hmDir.filter === 'archived' ? hmDT('Désarchiver', 'Unarchive') : hmDT('Archiver', 'Archive')}</span></button></div>
        <div class="hd-conv-tags"><span class="hd-tag" style="background:${st.color};">${hmDEsc(hmDT(st.fr, st.en))}</span>${d.severity === 'zero' ? `<span class="hd-tag" style="background:#e0566b;">${hmDT('TOLÉRANCE ZÉRO', 'ZERO TOLERANCE')}</span>` : ''}<span class="hd-tag" style="background:rgba(255,255,255,.12);">${d.fromRole === 'creator' ? hmDT('Créatrice', 'Creator') : hmDT('Membre', 'Member')}</span></div>
      </div></div>`;
  }).join('') : `<div class="hd-empty" style="padding:40px 20px;">${hmDIco('check', 28, '#3fbf7f')}<span>${hmDT('Aucune plainte ici.', 'No complaints here.')}</span></div>`;
  box.querySelectorAll('.hd-conv').forEach(r => r.onclick = () => hmDirOpenConv(r.dataset.id));
  box.querySelectorAll('.hd-arch-btn').forEach(b => b.onclick = (e) => {
    e.stopPropagation();
    const x = hmDirTicket(b.dataset.arch); if(!x) return;
    hmDirSetArchived('ticket', x, !hmDirIsArchived('ticket', x), db.collection('tickets').doc(x.id));
  });
  if(hmDir.activeId) hmDirRenderInfo();
}
function hmDirTicket(id){ return hmDir.tickets.find(x => x.id === id); }
function hmDirOpenConv(id){
  const x = hmDirTicket(id); if(!x) return;
  hmDir.activeId = id;
  const inbox = document.getElementById('hd-inbox'); if(!inbox) return;
  inbox.classList.add('show-chat'); inbox.classList.remove('show-info');
  document.querySelectorAll('#hd-convs .hd-conv').forEach(r => r.classList.toggle('active', r.dataset.id === id));
  const d = x.data, c = hmTkCat(d.cat);
  const chat = document.getElementById('hd-chat');
  const quick = [
    hmDT('Bonjour, merci pour ton message. Nous examinons ta demande.', 'Hello, thanks for your message. We are looking into it.'),
    hmDT('Peux-tu nous envoyer une capture d’écran et l’heure exacte ?', 'Could you send us a screenshot and the exact time?'),
    hmDT('Nous avons pris les mesures nécessaires. Merci pour ton signalement.', 'We have taken the necessary action. Thank you for reporting.'),
    hmDT('Ta demande est résolue. N’hésite pas si besoin.', 'Your request is resolved. Let us know if needed.')
  ];
  chat.innerHTML = `
    <div class="hd-chat-head">
      <button type="button" class="hd-back" aria-label="Back">${hmDIco('back', 20)}</button>
      <span class="hd-av">${hmDEsc((d.fromName || '?')[0].toUpperCase())}</span>
      <div class="hd-chat-title"><b>${hmDEsc(d.fromName || '—')} · ${hmDEsc(hmTkId(id))}</b><span>${hmDEsc(hmDT(c.fr, c.en))}${d.target && d.target.name ? ' · ' + hmDT('vise ', 'about ') + hmDEsc(d.target.name) : ''}</span></div>
      <button type="button" class="hd-infobtn" aria-label="Info">${hmDIco('info', 20)}</button>
    </div>
    <div class="hd-msgs" id="hd-msgs"><div class="hd-sys">${hmDT('Chargement…', 'Loading…')}</div></div>
    ${hmDirOpen(x) ? `<div class="hd-quick">${quick.map(q => `<button type="button">${hmDEsc(q)}</button>`).join('')}</div>
    <div class="hd-composer"><textarea id="hd-input" placeholder="${hmDT('Répondre au nom de l’Équipe HoneymoonCherry…', 'Reply as the HoneymoonCherry team…')}"></textarea><button type="button" class="hd-send" id="hd-send" aria-label="Send">${hmDIco('send', 19)}</button></div>` : `<div class="hd-sys" style="margin:10px auto 14px;">${hmDT('Ticket clôturé', 'Ticket closed')}</div>`}`;
  chat.querySelector('.hd-back').onclick = () => { inbox.classList.remove('show-chat', 'show-info'); };
  chat.querySelector('.hd-infobtn').onclick = () => inbox.classList.toggle('show-info');
  const ref = db.collection('tickets').doc(id);
  if(hmDir.threadUnsub) hmDir.threadUnsub();
  hmDir.threadUnsub = ref.collection('messages').orderBy('createdAt', 'asc').onSnapshot(s => {
    const box = document.getElementById('hd-msgs'); if(!box) return;
    box.innerHTML = s.docs.map(m => {
      const v = m.data(), when = hmTkDate(v.createdAt);
      if(v.kind === 'status') return `<div class="hd-sys">${hmDEsc(v.text)} · ${hmDEsc(when)}</div>`;
      if(v.kind === 'decision') return `<div class="hd-b dec"><div class="hd-who">${hmDT('Décision', 'Decision')}</div>${hmDEsc(v.text)}<small>${hmDEsc(when)}</small></div>`;
      const out = v.sender === 'admin';
      return `<div class="hd-b ${out ? 'out' : 'in'}">${out ? '' : `<div class="hd-who">${hmDEsc(d.fromName || '')}</div>`}${hmDEsc(v.text)}<small>${hmDEsc(when)}</small></div>`;
    }).join('') || `<div class="hd-sys">${hmDT('Aucun message', 'No messages')}</div>`;
    box.scrollTop = box.scrollHeight;
  }, e => console.error('director thread error', e));
  if(d.adminUnread > 0) ref.update({ adminUnread: 0 }).catch(() => {});
  const input = chat.querySelector('#hd-input');
  if(input){
    input.oninput = () => { input.style.height = '46px'; input.style.height = Math.min(140, input.scrollHeight) + 'px'; };
    chat.querySelectorAll('.hd-quick button').forEach(b => b.onclick = () => { input.value = b.textContent; input.focus(); input.oninput(); });
    const send = async () => {
      const text = input.value.trim(); if(!text) return;
      const FV = firebase.firestore.FieldValue;
      input.value = ''; input.oninput();
      try{
        await ref.collection('messages').add({ sender: 'admin', kind: 'message', text: text.slice(0, 2000), createdAt: FV.serverTimestamp() });
        await ref.update({ lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastSender: 'admin', userUnread: FV.increment(1), status: d.status === 'new' ? 'progress' : d.status });
      }catch(e){ console.error('director send error', e); if(typeof toast === 'function') toast(hmDT('Envoi impossible.', 'Could not send.')); }
    };
    chat.querySelector('#hd-send').onclick = send;
    input.onkeydown = (e) => { if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); send(); } };
  }
  // Flèches : messages (haut/bas) et réponses rapides (gauche/droite)
  if(typeof hmBoxScrollArrows === 'function') hmBoxScrollArrows(chat.querySelector('.hd-msgs'));
  if(typeof hmBoxHScrollArrows === 'function') hmBoxHScrollArrows(chat.querySelector('.hd-quick'));
  hmDirRenderInfo();
}
/* Comptes concernés par un ticket (auteur + personne visée si connue) */
function hmDirTicketAccounts(d){
  const list = [];
  list.push({ role: d.fromRole === 'creator' ? 'creator' : 'member', id: d.fromUid, name: d.fromName || '—', label: hmDT('Auteur de la plainte', 'Complaint author'), byUid: d.fromRole === 'creator', email: d.fromEmail || '' });
  const c = d.context || {};
  if(d.fromRole === 'member' && c.creatorId) list.push({ role: 'creator', id: c.creatorId, name: (d.target && d.target.name) || c.creatorId, label: hmDT('Créatrice visée', 'Reported creator') });
  else if(d.fromRole === 'creator' && c.memberUid) list.push({ role: 'member', id: c.memberUid, name: (d.target && d.target.name) || c.memberUid, label: hmDT('Membre visé', 'Reported member') });
  else if(d.target && d.target.id) list.push({ role: d.target.role === 'creator' ? 'creator' : 'member', id: d.target.id, name: d.target.name || d.target.id, label: hmDT('Compte visé', 'Reported account') });
  return list;
}
function hmDirRenderInfo(){
  const info = document.getElementById('hd-info'); if(!info) return;
  const ae = document.activeElement;
  if(ae && info.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && info.dataset.tid === String(hmDir.activeId)) return; // saisie en cours
  const x = hmDirTicket(hmDir.activeId); if(!x){ info.innerHTML = ''; return; }
  const d = x.data, c = hmTkCat(d.cat);
  const guide = HM_TK_GUIDE[c.guide] || HM_TK_GUIDE.other;
  const accounts = hmDirTicketAccounts(d);
  info.innerHTML = `
    <button type="button" class="hd-btn hd-info-back" style="align-self:flex-start;">${hmDIco('back', 15)} ${hmDT('Retour au chat', 'Back to chat')}</button>
    <div class="hd-card" style="${d.severity === 'zero' ? 'border-color:rgba(224,86,107,.6);background:rgba(224,86,107,.08);' : ''}"><h3>${hmDIco('alert', 14)} ${hmDT('Que faire', 'What to do')}</h3><ol>${hmDT(guide.fr, guide.en).map(s => `<li>${hmDEsc(s)}</li>`).join('')}</ol></div>
    ${typeof hmLegalPanel === 'function' ? `<div class="hd-card"><h3>${hmDIco('scale', 14)} ${hmDT('Assistant juridique', 'Legal assistant')}</h3><div id="hd-legal-zone"></div></div>` : ''}
    <div class="hd-card"><h3>${hmDIco('info', 14)} ${hmDT('Infos', 'Info')}</h3>${typeof hmTkContextHtml === 'function' ? hmTkContextHtml(d) : ''}</div>
    <div class="hd-card"><h3>${hmDIco('shield', 14)} ${hmDT('Actions', 'Actions')}</h3>
      <label class="hd-muted" style="display:block;margin:0 0 6px;">${hmDT('Compte concerné', 'Account')}</label>
      <select id="hd-acc" style="width:100%;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:9px 10px;margin:0 0 10px;">${accounts.map((a, i) => `<option value="${i}">${hmDEsc(a.label)} — ${hmDEsc(a.name)}</option>`).join('')}</select>
      <div class="hd-actions">
        <button type="button" class="hd-btn" data-act="refund">${hmDIco('coins', 14)} ${hmDT('Rembourser', 'Refund')}</button>
        <button type="button" class="hd-btn" data-act="warn">${hmDIco('alert', 14)} ${hmDT('Avertir', 'Warn')}</button>
        <button type="button" class="hd-btn" data-act="suspend7">${hmDIco('pause', 14)} ${hmDT('Suspendre 7 j', 'Suspend 7 d')}</button>
        <button type="button" class="hd-btn" data-act="suspend30">${hmDIco('pause', 14)} ${hmDT('Suspendre 30 j', 'Suspend 30 d')}</button>
        <button type="button" class="hd-btn red" data-act="ban" style="grid-column:1 / -1;">${hmDIco('ban', 14)} ${hmDT('Bannir définitivement', 'Ban permanently')}</button>
        <button type="button" class="hd-btn" data-act="unban" style="grid-column:1 / -1;">${hmDIco('check', 14)} ${hmDT('Lever la suspension / le bannissement', 'Lift suspension / ban')}</button>
      </div>
    </div>
    <div class="hd-card"><h3>${hmDIco('gavel', 14)} ${hmDT('Décision et statut', 'Decision and status')}</h3>
      <select id="hd-status" style="width:100%;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:9px 10px;margin:0 0 8px;">${Object.keys(HM_TK_STATUS).map(k => `<option value="${k}" ${k === d.status ? 'selected' : ''}>${hmDEsc(hmDT(HM_TK_STATUS[k].fr, HM_TK_STATUS[k].en))}</option>`).join('')}</select>
      <textarea id="hd-decision" placeholder="${hmDT('Décision finale (visible par l’utilisateur)…', 'Final decision (visible to the user)…')}" style="width:100%;min-height:70px;background:var(--bg,#120e14);color:var(--text,#eee);border:1px solid var(--border,#333);border-radius:12px;padding:10px;font-family:inherit;margin:0 0 8px;">${hmDEsc(d.decision || '')}</textarea>
      <button type="button" class="hd-btn gold" id="hd-decide" style="width:100%;justify-content:center;">${hmDIco('gavel', 14)} ${hmDT('Enregistrer et clôturer', 'Save and close')}</button>
      ${d.type === 'technical' ? `<button type="button" class="hd-btn" id="hd-forward" style="width:100%;justify-content:center;margin-top:8px;">${hmDIco('mail', 14)} ${hmDT('Transférer à la maintenance', 'Forward to maintenance')}</button>` : ''}
    </div>`;
  info.querySelector('.hd-info-back').onclick = () => document.getElementById('hd-inbox').classList.remove('show-info');
  info.dataset.tid = String(x.id);
  const legalZone = info.querySelector('#hd-legal-zone');
  if(legalZone){
    // Cas précédents contre le compte visé (autres plaintes qui le concernent)
    const target = accounts[1] || accounts[0];
    const prior = target ? hmDir.tickets.filter(t => t.id !== x.id && hmDirTicketAccounts(t.data).slice(1).some(a => a.id === target.id)).length : 0;
    const msgsTxt = ((document.getElementById('hd-msgs') || {}).innerText || '').slice(0, 400);
    hmLegalPanel(legalZone, {
      key: HM_LEGAL_MAP[d.cat] || d.cat, prior, who: target ? target.name : '',
      text: [d.subject || '', (d.context && d.context.messageText) || '', msgsTxt].join(' '),
      onAction: (act) => {
        if(act === 'none'){ if(typeof toast === 'function') toast(hmDT('Aucune sanction : écris la décision puis clôture.', 'No sanction: write the decision then close.')); return; }
        const acc = accounts[+info.querySelector('#hd-acc').value];
        hmDirAccountAction(act, acc, async (label) => { try{ await statusLine(label); await ref.update({ lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp() }); }catch(e){} });
      },
      onDecision: (txt) => { const ta = info.querySelector('#hd-decision'); if(ta){ ta.value = txt; ta.focus(); } }
    });
  }
  // Flèches haut/bas pour la colonne d'infos (menu de droite)
  if(typeof hmBoxScrollArrows === 'function') hmBoxScrollArrows(info);
  const ref = db.collection('tickets').doc(x.id);
  const FV = firebase.firestore.FieldValue;
  const statusLine = (txt) => ref.collection('messages').add({ sender: 'admin', kind: 'status', text: txt, createdAt: FV.serverTimestamp() });
  info.querySelector('#hd-status').onchange = async (e) => {
    const s = e.target.value;
    try{ await ref.update({ status: s, updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(), userUnread: FV.increment(1) }); await statusLine(hmDT('Statut : ', 'Status: ') + hmDT(HM_TK_STATUS[s].fr, HM_TK_STATUS[s].en)); }catch(err){ console.error(err); }
  };
  info.querySelector('#hd-decide').onclick = async () => {
    const dec = info.querySelector('#hd-decision').value.trim();
    if(dec.length < 3){ if(typeof toast === 'function') toast(hmDT('Écris la décision avant de clôturer.', 'Write the decision first.')); return; }
    hmDirConfirm({ title: hmDT('Clôturer ce ticket ?', 'Close this ticket?'), text: hmDT('La décision sera envoyée à l’utilisateur.', 'The decision will be sent to the user.'), yes: hmDT('Oui, clôturer', 'Yes, close'), onYes: async () => {
      await ref.collection('messages').add({ sender: 'admin', kind: 'decision', text: dec.slice(0, 1500), createdAt: FV.serverTimestamp() });
      await ref.update({ decision: dec.slice(0, 1500), decidedAt: FV.serverTimestamp(), status: 'resolved', lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp(), lastSender: 'admin', userUnread: FV.increment(1) });
    } });
  };
  const fw = info.querySelector('#hd-forward');
  if(fw) fw.onclick = async () => {
    if(typeof HM_MAINTENANCE_EMAIL === 'undefined' || !HM_MAINTENANCE_EMAIL){ if(typeof toast === 'function') toast(hmDT("Ajoute l'e-mail de ta maintenance dans tickets.js (HM_MAINTENANCE_EMAIL).", 'Add your maintenance email in tickets.js.')); return; }
    const txt = (document.getElementById('hd-msgs') || {}).innerText || '';
    window.location.href = `mailto:${HM_MAINTENANCE_EMAIL}?subject=${encodeURIComponent('HoneymoonCherry — ' + hmTkId(x.id) + ' — ' + c.fr)}&body=${encodeURIComponent('Ticket ' + hmTkId(x.id) + '\nMotif : ' + c.fr + '\nDe : ' + (d.fromName || '') + '\nAppareil : ' + (d.device || '') + '\n\n' + txt.slice(0, 1500))}`;
    try{ await ref.update({ status: 'forwarded', updatedAt: FV.serverTimestamp(), lastMessageAt: FV.serverTimestamp(), userUnread: FV.increment(1) }); await statusLine(hmDT('Transmis à la maintenance technique', 'Sent to technical maintenance')); }catch(e){ console.error(e); }
  };
  info.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const acc = accounts[+info.querySelector('#hd-acc').value];
    hmDirAccountAction(b.dataset.act, acc, async (label) => { try{ await statusLine(label); await ref.update({ lastMessageAt: FV.serverTimestamp(), updatedAt: FV.serverTimestamp() }); }catch(e){} });
  });
}

/* ---------------- Actions sur un compte (avec confirmation) ---------------- */
function hmDirConfirm(o){
  document.querySelectorAll('.hd-modal').forEach(m => m.remove());
  const m = document.createElement('div');
  m.className = 'hd-modal';
  m.innerHTML = `<div class="hd-modal-box">
    <div style="display:flex;justify-content:center;color:${o.danger ? '#ff8a9b' : '#d9b765'};">${hmDIco(o.icon || 'alert', 30)}</div>
    <h4>${hmDEsc(o.title)}</h4><p>${hmDEsc(o.text || '')}</p>
    ${o.input ? `<input type="${o.input.type || 'text'}" class="hd-modal-in" placeholder="${hmDEsc(o.input.placeholder || '')}" ${o.input.min ? `min="${o.input.min}"` : ''}>` : ''}
    ${o.reason ? `<textarea class="hd-modal-reason" rows="2" placeholder="${hmDT('Raison (gardée dans le dossier)', 'Reason (kept on file)')}"></textarea>` : ''}
    <div class="hd-modal-actions"><button type="button" class="hd-btn hd-no">${hmDT('Non, annuler', 'No, cancel')}</button><button type="button" class="hd-btn ${o.danger ? 'red fill' : 'gold'} hd-yes">${hmDEsc(o.yes || hmDT('Oui', 'Yes'))}</button></div>
  </div>`;
  document.body.appendChild(m);
  m.querySelector('.hd-no').onclick = () => m.remove();
  m.querySelector('.hd-yes').onclick = async () => {
    const val = m.querySelector('.hd-modal-in') ? m.querySelector('.hd-modal-in').value.trim() : '';
    const reason = m.querySelector('.hd-modal-reason') ? m.querySelector('.hd-modal-reason').value.trim() : '';
    const btn = m.querySelector('.hd-yes'); btn.disabled = true;
    try{ const ok = await o.onYes(val, reason); if(ok !== false) m.remove(); else btn.disabled = false; }
    catch(e){ console.error('director action error', e); btn.disabled = false; if(typeof toast === 'function') toast(hmDT('Action refusée — vérifie les règles Firebase.', 'Action refused — check Firebase rules.') + ' (' + (e.code || e.message || '') + ')'); }
  };
}
/* Créatrice : pour les tickets écrits par une créatrice, fromUid est son UID de connexion,
   pas l'id de son profil : on retrouve le profil via le catalogue (roster) si possible. */
async function hmDirResolveCreatorDoc(acc){
  if(!acc.byUid) return db.collection('profiles').doc(acc.id);
  if(acc.email){
    try{
      const u = await db.collection('profiles').where('ownerEmail', '==', acc.email).limit(1).get();
      if(!u.empty) return u.docs[0].ref;
    }catch(e){}
    const r0 = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.find(m => m && String(m.ownerEmail || '').toLowerCase() === acc.email) : null;
    if(r0) return db.collection('profiles').doc(r0.id);
  }
  const r = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.find(m => m && m.name && m.name.toLowerCase() === String(acc.name || '').toLowerCase()) : null;
  return r ? db.collection('profiles').doc(r.id) : null;
}
function hmDirAccountAction(act, acc, log){
  if(!acc || !acc.id){ if(typeof toast === 'function') toast(hmDT('Compte introuvable pour ce ticket.', 'No account found for this ticket.')); return; }
  const FV = firebase.firestore.FieldValue;
  const isMember = acc.role === 'member';
  const docRef = async () => isMember ? db.collection('members').doc(acc.id) : await hmDirResolveCreatorDoc(acc);
  const who = `${acc.name} (${isMember ? hmDT('membre', 'member') : hmDT('créatrice', 'creator')})`;
  if(act === 'refund'){
    if(!isMember){ if(typeof toast === 'function') toast(hmDT('Le remboursement se fait sur un compte membre.', 'Refunds go to a member account.')); return; }
    return hmDirConfirm({ icon: 'coins', title: hmDT(`Rembourser ${acc.name} ?`, `Refund ${acc.name}?`), text: hmDT('Indique le nombre de tokens à recréditer sur son solde.', 'Enter the number of tokens to credit back.'), input: { type: 'number', min: 1, placeholder: hmDT('Nombre de tokens', 'Number of tokens') }, reason: true, yes: hmDT('Oui, rembourser', 'Yes, refund'), onYes: async (val, reason) => {
      const n = Math.floor(Number(val));
      if(!n || n < 1){ if(typeof toast === 'function') toast(hmDT('Indique un nombre de tokens.', 'Enter a number of tokens.')); return false; }
      await db.collection('members').doc(acc.id).set({ tokens: FV.increment(n) }, { merge: true });
      await log(hmDT(`Remboursement : ${n} tokens recrédités à ${who}`, `Refund: ${n} tokens credited to ${who}`) + (reason ? ' — ' + reason : ''));
      if(typeof toast === 'function') toast(hmDT(`${n} tokens remboursés.`, `${n} tokens refunded.`));
    } });
  }
  if(act === 'warn'){
    return hmDirConfirm({ icon: 'alert', title: hmDT(`Avertir ${acc.name} ?`, `Warn ${acc.name}?`), text: hmDT('L’avertissement est noté dans son dossier.', 'The warning is recorded on file.'), reason: true, yes: hmDT('Oui, avertir', 'Yes, warn'), onYes: async (v, reason) => {
      const ref = await docRef(); if(!ref) throw new Error('profile_not_found');
      await ref.set({ warnings: FV.increment(1), lastWarning: { reason: reason.slice(0, 300), at: FV.serverTimestamp() } }, { merge: true });
      await log(hmDT(`Avertissement donné à ${who}`, `Warning given to ${who}`) + (reason ? ' — ' + reason : ''));
    } });
  }
  if(act === 'suspend1' || act === 'suspend7' || act === 'suspend30'){
    const days = act === 'suspend1' ? 1 : (act === 'suspend7' ? 7 : 30);
    return hmDirConfirm({ icon: 'pause', danger: true, title: hmDT(`Suspendre ${acc.name} ${days} jours ?`, `Suspend ${acc.name} for ${days} days?`), text: hmDT('Son compte sera bloqué jusqu’à la date de fin. Tu pourras lever la suspension à tout moment.', 'The account will be blocked until the end date. You can lift it at any time.'), reason: true, yes: hmDT('Oui, suspendre', 'Yes, suspend'), onYes: async (v, reason) => {
      const ref = await docRef(); if(!ref) throw new Error('profile_not_found');
      const until = firebase.firestore.Timestamp.fromDate(new Date(Date.now() + days * 86400000));
      await ref.set({ suspendedUntil: until, banReason: reason.slice(0, 300), moderatedAt: FV.serverTimestamp() }, { merge: true });
      await log(hmDT(`Compte suspendu ${days} jours : ${who}`, `Account suspended ${days} days: ${who}`) + (reason ? ' — ' + reason : ''));
      if(typeof toast === 'function') toast(hmDT('Compte suspendu.', 'Account suspended.'));
    } });
  }
  if(act === 'ban'){
    return hmDirConfirm({ icon: 'ban', danger: true, title: hmDT(`Bannir ${acc.name} ?`, `Ban ${acc.name}?`), text: hmDT('Êtes-vous sûr ? Le compte sera bloqué définitivement et la personne déconnectée.', 'Are you sure? The account will be permanently blocked and signed out.'), reason: true, yes: hmDT('Oui, bannir', 'Yes, ban'), onYes: async (v, reason) => {
      const ref = await docRef(); if(!ref) throw new Error('profile_not_found');
      await ref.set({ banned: true, banReason: reason.slice(0, 300), moderatedAt: FV.serverTimestamp() }, { merge: true });
      await log(hmDT(`Compte banni définitivement : ${who}`, `Account permanently banned: ${who}`) + (reason ? ' — ' + reason : ''));
      if(typeof toast === 'function') toast(hmDT('Compte banni.', 'Account banned.'));
    } });
  }
  if(act === 'unban'){
    return hmDirConfirm({ icon: 'check', title: hmDT(`Réactiver ${acc.name} ?`, `Reactivate ${acc.name}?`), text: hmDT('La suspension et le bannissement seront levés.', 'Suspension and ban will be lifted.'), yes: hmDT('Oui, réactiver', 'Yes, reactivate'), onYes: async () => {
      const ref = await docRef(); if(!ref) throw new Error('profile_not_found');
      await ref.set({ banned: false, suspendedUntil: null, moderatedAt: FV.serverTimestamp() }, { merge: true });
      await log(hmDT(`Compte réactivé : ${who}`, `Account reactivated: ${who}`));
    } });
  }
}

/* ---------------- Comptes ---------------- */
function hmDirAccounts(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const creators = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.filter(m => m && m.name) : [];
  const status = (m) => m.banned ? `<span class="hd-tag" style="background:#e0566b;">${hmDT('Banni', 'Banned')}</span>` : ((m.suspendedUntil && m.suspendedUntil.toDate && m.suspendedUntil.toDate() > new Date()) ? `<span class="hd-tag" style="background:#e8a33d;">${hmDT('Suspendu', 'Suspended')}</span>` : `<span class="hd-tag" style="background:#3fbf7f;">${hmDT('Actif', 'Active')}</span>`);
  el.innerHTML = hmDirHead(hmDT('Comptes', 'Accounts')) + `
    <div class="hd-grid2">
      <div class="hd-card"><h3>${hmDIco('users', 15)} ${hmDT('Créatrices', 'Creators')} (${creators.length})</h3>
        ${creators.map(m => `<div class="hd-list-row" style="cursor:default;"><span class="hd-av">${hmDEsc(m.name[0].toUpperCase())}</span><div style="flex:1;min-width:0;"><b>${hmDEsc(m.name)}</b><div class="hd-muted">${hmDEsc(m.id)}</div></div>${status(m)}<button type="button" class="hd-btn" data-cre="${hmDEsc(m.id)}" style="padding:7px 10px;">${hmDIco('shield', 14)}</button></div>`).join('') || `<p class="hd-muted">${hmDT('Aucune créatrice.', 'No creators.')}</p>`}
      </div>
      <div class="hd-card"><h3>${hmDIco('search', 15)} ${hmDT('Trouver un membre', 'Find a member')}</h3>
        <div class="hd-search" style="margin-bottom:10px;">${hmDIco('search', 15)}<input type="text" id="hd-msearch" placeholder="${hmDT('Pseudo exact du membre', 'Exact member username')}"></div>
        <button type="button" class="hd-btn gold" id="hd-mgo">${hmDT('Rechercher', 'Search')}</button>
        <div id="hd-mres" style="margin-top:12px;"></div>
      </div>
    </div>`;
  el.querySelectorAll('[data-cre]').forEach(b => b.onclick = () => {
    const m = creators.find(c => c.id === b.dataset.cre);
    hmDirPickAction({ role: 'creator', id: m.id, name: m.name });
  });
  const go = async () => {
    const q = el.querySelector('#hd-msearch').value.trim(); const res = el.querySelector('#hd-mres');
    if(!q) return;
    res.innerHTML = `<p class="hd-muted">${hmDT('Recherche…', 'Searching…')}</p>`;
    try{
      const s = await db.collection('members').where('username', '==', q).limit(5).get();
      res.innerHTML = s.empty ? `<p class="hd-muted">${hmDT('Aucun membre avec ce pseudo.', 'No member with this username.')}</p>` : s.docs.map(d => { const v = d.data(); return `<div class="hd-list-row" style="cursor:default;"><span class="hd-av">${hmDEsc((v.username || '?')[0].toUpperCase())}</span><div style="flex:1;min-width:0;"><b>${hmDEsc(v.username || '')}</b><div class="hd-muted">${hmDT('Tokens', 'Tokens')} : ${v.tokens || 0}</div></div>${status(v)}<button type="button" class="hd-btn" data-mem="${d.id}" data-name="${hmDEsc(v.username || '')}" style="padding:7px 10px;">${hmDIco('shield', 14)}</button></div>`; }).join('');
      res.querySelectorAll('[data-mem]').forEach(b => b.onclick = () => hmDirPickAction({ role: 'member', id: b.dataset.mem, name: b.dataset.name }));
    }catch(e){ res.innerHTML = `<p class="hd-muted">${hmDT('Recherche refusée — règles Firebase à compléter.', 'Search refused — Firebase rules needed.')} (${hmDEsc(e.code || '')})</p>`; }
  };
  el.querySelector('#hd-mgo').onclick = go;
  el.querySelector('#hd-msearch').onkeydown = (e) => { if(e.key === 'Enter') go(); };
}
function hmDirPickAction(acc){
  document.querySelectorAll('.hd-modal').forEach(m => m.remove());
  const m = document.createElement('div');
  m.className = 'hd-modal';
  const acts = [['warn', 'alert', hmDT('Avertir', 'Warn')], ['suspend7', 'pause', hmDT('Suspendre 7 j', 'Suspend 7 d')], ['suspend30', 'pause', hmDT('Suspendre 30 j', 'Suspend 30 d')], ['ban', 'ban', hmDT('Bannir', 'Ban')], ['unban', 'check', hmDT('Réactiver', 'Reactivate')]];
  if(acc.role === 'member') acts.unshift(['refund', 'coins', hmDT('Rembourser', 'Refund')]);
  m.innerHTML = `<div class="hd-modal-box"><h4>${hmDEsc(acc.name)}</h4><p>${acc.role === 'member' ? hmDT('Membre', 'Member') : hmDT('Créatrice', 'Creator')}</p><div class="hd-actions" style="margin-bottom:10px;">${acts.map(a => `<button type="button" class="hd-btn ${a[0] === 'ban' ? 'red' : ''}" data-a="${a[0]}">${hmDIco(a[1], 14)} ${hmDEsc(a[2])}</button>`).join('')}</div><button type="button" class="hd-btn hd-no" style="width:100%;justify-content:center;">${hmDT('Fermer', 'Close')}</button></div>`;
  document.body.appendChild(m);
  m.querySelector('.hd-no').onclick = () => m.remove();
  m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { m.remove(); hmDirAccountAction(b.dataset.a, acc, async () => {}); });
}

/* ---------------- Règles & documents ---------------- */
function hmDirRules(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const docs = [
    ['rules', 'book', hmDT('Règles du site', 'Site rules'), hmDT('Ce que visiteurs et créatrices doivent respecter', 'What visitors and creators must follow')],
    ['legal', 'scale', hmDT('Cadre légal & pratiques interdites', 'Legal framework & prohibited practices'), hmDT('Lois FR, UE et internationales, sanctions', 'FR, EU and international laws, sanctions')],
    ['charter', 'file', hmDT('Charte de la créatrice', 'Creator charter'), hmDT('Signée avant le premier live', 'Signed before the first live')],
    ['terms', 'file', hmDT('Conditions générales (CGU)', 'Terms of use'), hmDT('Le contrat entre le site et ses utilisateurs', 'The contract between the site and its users')],
    ['privacy', 'lock', hmDT('Confidentialité (RGPD)', 'Privacy (GDPR)'), hmDT('Données collectées et droits', 'Data collected and rights')],
    ['pricing', 'coins', hmDT('Prix & remboursements', 'Pricing & refunds'), hmDT('Règles de paiement et de remboursement', 'Payment and refund rules')]
  ];
  el.innerHTML = hmDirHead(hmDT('Règles & documents', 'Rules & documents')) + `<div class="hd-docs">${docs.map(d => `<button type="button" class="hd-doc" data-doc="${d[0]}"><span class="hd-ic">${hmDIco(d[1], 20)}</span><span style="flex:1;min-width:0;"><b>${hmDEsc(d[2])}</b><span>${hmDEsc(d[3])}</span></span></button>`).join('')}</div>`;
  el.querySelectorAll('[data-doc]').forEach(b => b.onclick = () => {
    const k = b.dataset.doc;
    if(k === 'legal' && typeof hmOpenLegalFramework === 'function') return hmOpenLegalFramework('public');
    if(k === 'charter' && typeof hmOpenCreatorCharter === 'function') return hmOpenCreatorCharter({ mode: 'read' });
    if(typeof openLegalDoc === 'function'){ openLegalDoc(k, false); document.getElementById('legal-modal').style.zIndex = 10070; document.getElementById('legal-backdrop').style.zIndex = 10065; }
  });
}
/* ---------------- Enregistrer une créatrice ---------------- */
function hmDirOnboarding(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const steps = [
    [hmDT('Candidature reçue', 'Application received'), hmDT('Elle postule via « Devenir créatrice ». Ouvre les candidatures ci-dessous.', 'She applies via "Become a creator". Open applications below.')],
    [hmDT('Identité et âge vérifiés (18+)', 'Identity and age verified (18+)'), hmDT('Pièce d’identité valide, visage correspondant, date de naissance. Jamais de doute sur l’âge.', 'Valid ID, matching face, date of birth. Never any doubt about age.')],
    [hmDT('Contrat signé', 'Contract signed'), hmDT('Dans le catalogue : Modifier le profil → Contrat (PDF) et case « vérifiée 18+ ».', 'In the catalogue: Edit profile → Contract (PDF) and "verified 18+" box.')],
    [hmDT('Profil créé', 'Profile created'), hmDT('Photo, bio, accès (e-mail de connexion de la créatrice).', 'Photo, bio, access (creator login email).')],
    [hmDT('Charte signée', 'Charter signed'), hmDT('Automatique : elle la signe avant son premier live (visible dans son tableau de bord).', 'Automatic: she signs it before her first live (visible in her dashboard).')],
    [hmDT('Mise en ligne', 'Go live'), hmDT('Le profil apparaît dans la vitrine. Premier contact de bienvenue.', 'The profile appears in the showcase. Send a welcome message.')]
  ];
  el.innerHTML = hmDirHead(hmDT('Enregistrer une créatrice', 'Onboard a creator')) + `
    <div class="hd-grid2">
      <div class="hd-card"><h3>${hmDIco('userPlus', 15)} ${hmDT('Les 6 étapes', 'The 6 steps')}</h3>
        ${steps.map((s, i) => `<div class="hd-list-row" style="cursor:default;align-items:flex-start;"><span class="hd-av" style="width:30px;height:30px;font-size:13px;">${i + 1}</span><div><b>${hmDEsc(s[0])}</b><div class="hd-muted">${hmDEsc(s[1])}</div></div></div>`).join('')}
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="hd-card"><h3>${hmDIco('file', 15)} ${hmDT('Outils', 'Tools')}</h3><div style="display:flex;flex-direction:column;gap:8px;">
          <button type="button" class="hd-btn gold" id="hd-apps">${hmDIco('file', 15)} ${hmDT('Voir les candidatures', 'See applications')}<span id="hd-apps-n" style="margin-left:auto;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:800;min-width:20px;height:20px;padding:0 6px;display:none;align-items:center;justify-content:center;"></span></button>
          <button type="button" class="hd-btn" id="hd-cat">${hmDIco('users', 15)} ${hmDT('Aller au catalogue (ajouter / modifier)', 'Go to catalogue (add / edit)')}</button>
        </div></div>
        <div class="hd-card" style="border-color:rgba(224,86,107,.45);"><h3 style="color:#ff8a9b;">${hmDIco('alert', 15)} ${hmDT('Règle d’or', 'Golden rule')}</h3><p style="margin:0;">${hmDT('Aucun profil en ligne sans pièce d’identité vérifiée et contrat signé. En cas de doute sur l’âge : refuser.', 'No profile goes live without a verified ID and signed contract. Any doubt about age: refuse.')}</p></div>
      </div>
    </div>`;
  el.querySelector('#hd-apps').onclick = () => { if(typeof openApplicationsPanel === 'function'){ openApplicationsPanel(); ['applications-modal', 'applications-backdrop'].forEach((id, i) => { const n = document.getElementById(id); if(n) n.style.zIndex = i ? 10065 : 10070; }); } };
  el.querySelector('#hd-cat').onclick = () => { hmCloseDirector(); const shell = document.getElementById('app-shell'); if(shell) shell.scrollIntoView({ behavior: 'smooth' }); };
  hmDirRefreshCounts();
}
/* ---------------- Maintenance ---------------- */
function hmDirMaintenance(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const tech = hmDir.tickets.filter(x => hmDirOpen(x) && x.data.type === 'technical');
  const mail = (typeof HM_MAINTENANCE_EMAIL !== 'undefined' && HM_MAINTENANCE_EMAIL) ? HM_MAINTENANCE_EMAIL : '';
  el.innerHTML = hmDirHead(hmDT('Maintenance technique', 'Technical maintenance')) + `
    <div class="hd-grid2">
      <div class="hd-card"><h3>${hmDIco('wrench', 15)} ${hmDT('Problèmes ouverts', 'Open issues')} (${tech.length})</h3>
        ${tech.map(x => `<div class="hd-list-row" data-open="${x.id}"><span class="hd-av" style="background:#6aa6ff;color:#fff;">${hmDEsc((x.data.fromName || '?')[0].toUpperCase())}</span><div style="flex:1;min-width:0;"><b>${hmDEsc(x.data.fromName || '—')}</b><div class="hd-muted">${hmDEsc(hmDT(hmTkCat(x.data.cat).fr, hmTkCat(x.data.cat).en))}</div></div><span class="hd-muted">${hmDEsc(hmTkDate(x.data.lastMessageAt))}</span></div>`).join('') || `<p class="hd-muted">${hmDT('Aucun problème technique ouvert.', 'No open technical issue.')}</p>`}
      </div>
      <div class="hd-card"><h3>${hmDIco('mail', 15)} ${hmDT('Maintenance externe', 'External maintenance')}</h3>
        <p style="margin:0 0 8px;">${mail ? hmDT('Les tickets techniques sont transférés à : ', 'Technical tickets are forwarded to: ') + '<b>' + hmDEsc(mail) + '</b>' : hmDT("Aucune adresse enregistrée. Mets l'e-mail de ton prestataire dans tickets.js (HM_MAINTENANCE_EMAIL).", 'No address set. Put your provider’s email in tickets.js (HM_MAINTENANCE_EMAIL).')}</p>
        <p class="hd-muted" style="margin:0;">${hmDT('Chaque transfert envoie le résumé du ticket (appareil, navigateur, échanges).', 'Each forward sends the ticket summary (device, browser, messages).')}</p>
      </div>
    </div>`;
  el.querySelectorAll('[data-open]').forEach(r => r.onclick = () => { hmDir.filter = 'tech'; hmDirShow('complaints'); hmDirOpenConv(r.dataset.open); });
}

/* =====================================================================
   DIRECTEUR v5 — nouvelle interface (simple, claire, thème clair / sombre)
   - Menu à gauche (☰ sur mobile), barre du haut : recherche, cloche, thème
   - Tableau de bord : chiffres, priorités, technique, raccourcis, paiements
   - « À traiter » : TOUS les messages à traiter (plaintes, signalements chat,
     à l'amiable) classés par urgence (🔴 urgent · 🟠 moyen · 🟢 mineur) et
     par catégorie, en un seul endroit
   - Paiements : ventes, versements créatrices, commission, revenu net
   - Réglages : thème, valeur d'un token en €, part créatrice sur les tokens
   ===================================================================== */

/* ---------- Thème (mémorisé sur cet appareil) ---------- */
function hmDirTheme(){ try{ return localStorage.getItem('hm_dir_theme') || 'dark'; }catch(e){ return 'dark'; } }
function hmDirSetTheme(t){
  try{ localStorage.setItem('hm_dir_theme', t); }catch(e){}
  const page = document.getElementById('hm-director');
  if(page) page.setAttribute('data-theme', t);
}
function hmDirEnsureStyle5(){
  if(document.getElementById('hm-dir-style5')) return;
  const st = document.createElement('style');
  st.id = 'hm-dir-style5';
  st.textContent = `
    /* Couleurs : on redéfinit les variables du site à l'intérieur du tableau */
    #hm-director{--hd-bg:#120e14;--hd-panel:#1c1620;--hd-soft:rgba(255,255,255,.035);--hd-text:#eeeeee;--hd-muted:#a8a0b0;--hd-line:rgba(217,183,101,.22);--hd-accent:#d9b765;--hd-ink:#1a1206;--hd-hover:rgba(217,183,101,.08);
      --bg:var(--hd-bg);--bg-elev:var(--hd-panel);--bg-elev-2:var(--hd-soft);--text:var(--hd-text);--text-muted:var(--hd-muted);--honey:var(--hd-accent);--border:var(--hd-line);
      background:var(--hd-bg);color:var(--hd-text);}
    #hm-director[data-theme="light"]{--hd-bg:#f5f6fa;--hd-panel:#ffffff;--hd-soft:#ffffff;--hd-text:#151826;--hd-muted:#6b7280;--hd-line:#e4e6ee;--hd-accent:#2f6fed;--hd-ink:#ffffff;--hd-hover:#eef3ff;}
    #hm-director[data-theme="light"] .hd-card, #hm-director[data-theme="light"] .hd-kpi, #hm-director[data-theme="light"] .hd-list-row,
    #hm-director[data-theme="light"] .hd-inbox, #hm-director[data-theme="light"] .hd-doc, #hm-director[data-theme="light"] .hd-btn,
    #hm-director[data-theme="light"] .hd-chip, #hm-director[data-theme="light"] .lg-wrap, #hm-director[data-theme="light"] .lg-block{border-color:var(--hd-line);background:var(--hd-panel);box-shadow:0 1px 2px rgba(16,24,40,.04);}
    #hm-director[data-theme="light"] .hd-b.in{background:#f1f3f8;border-color:#e4e6ee;}
    #hm-director[data-theme="light"] .hd-msgs{background:#fafbfd;}
    #hm-director[data-theme="light"] .hd-btn.gold, #hm-director[data-theme="light"] .hd-chip.active{background:var(--hd-accent);border-color:var(--hd-accent);color:#fff;}
    #hm-director .hd-nav.active, #hm-director .hd-btn.gold, #hm-director .hd-chip.active{color:var(--hd-ink);}

    /* ---- Structure ---- */
    .h5-shell{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);}
    .h5-side{position:fixed;top:0;bottom:0;left:0;width:260px;max-width:84vw;z-index:5;background:var(--hd-panel);border-right:1px solid var(--hd-line);display:flex;flex-direction:column;padding:16px 12px;gap:2px;overflow-y:auto;transform:translateX(-102%);transition:transform .2s;}
    .h5-side.open{transform:none;box-shadow:0 0 40px rgba(0,0,0,.35);}
    .h5-veil{position:fixed;inset:0;z-index:4;background:rgba(0,0,0,.4);display:none;} .h5-veil.open{display:block;}
    .h5-brand{display:flex;align-items:center;gap:10px;padding:4px 8px 16px;}
    .h5-brand b{display:block;font-size:17px;letter-spacing:.04em;} .h5-brand span{font-size:12px;color:var(--hd-muted);}
    .h5-nav{display:flex;align-items:center;gap:12px;width:100%;border:none;background:none;color:var(--hd-text);padding:11px 12px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;text-align:left;}
    .h5-nav:hover{background:var(--hd-hover);}
    .h5-nav.active{background:var(--hd-hover);color:var(--hd-accent);}
    .h5-nav .h5-n{margin-left:auto;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:800;min-width:20px;height:20px;padding:0 6px;display:none;align-items:center;justify-content:center;}
    .h5-sep{height:1px;background:var(--hd-line);margin:8px 6px;}
    .h5-main{min-width:0;min-height:0;display:flex;flex-direction:column;}
    .h5-top{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--hd-line);background:var(--hd-panel);position:relative;}
    .h5-burger, .h5-iconbtn{background:none;border:1px solid var(--hd-line);color:var(--hd-text);width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;position:relative;}
    .h5-search{flex:1;min-width:0;display:flex;align-items:center;gap:8px;background:var(--hd-bg);border:1px solid var(--hd-line);border-radius:12px;padding:0 12px;height:40px;color:var(--hd-muted);}
    .h5-search input{flex:1;min-width:0;background:none;border:none;outline:none;color:var(--hd-text);font-size:14px;}
    .h5-results{position:absolute;left:12px;right:12px;top:56px;z-index:6;background:var(--hd-panel);border:1px solid var(--hd-line);border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.25);max-height:60vh;overflow-y:auto;display:none;}
    .h5-results.open{display:block;}
    .h5-res{display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;border-bottom:1px solid var(--hd-line);}
    .h5-res:hover{background:var(--hd-hover);}
    .h5-bell-dot{position:absolute;top:6px;right:6px;width:9px;height:9px;border-radius:50%;background:#e5484d;display:none;}
    .h5-me{display:none;align-items:center;gap:10px;padding-left:10px;border-left:1px solid var(--hd-line);}
    .h5-me .h5-av{width:38px;height:38px;border-radius:50%;background:#1f3a8a;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;}
    .h5-me b{display:block;font-size:14px;} .h5-me div span{font-size:12px;color:#22a35a;display:flex;align-items:center;gap:5px;}
    .h5-me div span::before{content:'';width:8px;height:8px;border-radius:50%;background:#22c55e;}
    #hm-director .hd-main{flex:1;min-height:0;width:100%;max-width:100%;overflow-y:auto;overflow-x:hidden;padding:16px 14px 50px;}
    .h5-main{overflow:hidden;}

    /* ---- Accueil ---- */
    .h5-hello{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;margin-bottom:16px;}
    .h5-hello h1{margin:0;font-size:26px;font-weight:800;flex:1;min-width:220px;} .h5-hello p{margin:4px 0 0;color:var(--hd-muted);}
    .h5-status{display:flex;gap:12px;align-items:center;border:1px solid var(--hd-line);background:var(--hd-panel);border-radius:14px;padding:10px 14px;font-size:13px;}
    .h5-status small{display:block;color:var(--hd-muted);} .h5-ok{color:#16a34a;font-weight:700;}
    .h5-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px;}
    .h5-kpi{min-width:0;display:flex;align-items:center;gap:12px;border:1px solid var(--hd-line);background:var(--hd-panel);border-radius:16px;padding:14px;cursor:pointer;text-align:left;color:var(--hd-text);}
    .h5-kpi:hover{border-color:var(--hd-accent);}
    .h5-kpi .h5-ic{width:46px;height:46px;border-radius:50%;background:var(--hd-hover);color:var(--hd-accent);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
    .h5-kpi b{display:block;font-size:26px;line-height:1.1;} .h5-kpi span{font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--hd-muted);}
    .h5-kpi.red b, .h5-kpi.red .h5-ic{color:#e5484d;} .h5-kpi.red .h5-ic{background:rgba(229,72,77,.1);}
    .h5-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin-bottom:12px;}
    .h5-card{min-width:0;border:1px solid var(--hd-line);background:var(--hd-panel);border-radius:16px;padding:16px;}
    .h5-card-h{display:flex;align-items:center;gap:10px;margin-bottom:12px;}
    .h5-card-h b{font-size:16px;} .h5-card-h a{margin-left:auto;color:var(--hd-accent);font-size:13px;font-weight:600;cursor:pointer;text-decoration:none;}
    .h5-row{display:flex;align-items:center;gap:12px;padding:10px 4px;border-top:1px solid var(--hd-line);cursor:pointer;}
    .h5-row:first-of-type{border-top:none;}
    .h5-row:hover{background:var(--hd-hover);border-radius:10px;}
    .h5-ava{width:42px;height:42px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:800;}
    .h5-row .h5-mid{flex:1;min-width:0;} .h5-row .h5-mid b{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .h5-row .h5-mid span{font-size:12.5px;color:var(--hd-muted);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .h5-pill{border-radius:8px;padding:3px 9px;font-size:11.5px;font-weight:700;white-space:nowrap;}
    .h5-urgent{background:rgba(229,72,77,.12);color:#e5484d;} .h5-medium{background:rgba(245,158,11,.14);color:#d97706;} .h5-minor{background:rgba(34,197,94,.13);color:#16a34a;}
    .h5-time{font-size:12px;color:var(--hd-muted);white-space:nowrap;}
    @media (max-width:600px){ .h5-time{display:none;} .h5-kpi{padding:10px;gap:8px;} .h5-kpi .h5-ic{width:36px;height:36px;} .h5-kpi b{font-size:22px;} .h5-hello h1{font-size:22px;} .h5-row{gap:8px;} .h5-ava{width:36px;height:36px;} }
    .h5-shortcuts{display:grid;grid-template-columns:1fr;gap:8px;}
    .h5-sc{display:flex;align-items:center;gap:10px;border:1px solid var(--hd-line);background:var(--hd-soft);border-radius:12px;padding:12px;cursor:pointer;color:var(--hd-text);font-weight:700;font-size:14px;}
    .h5-sc:hover{border-color:var(--hd-accent);}
    .h5-money{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:10px;}
    .h5-mbox{border:1px solid var(--hd-line);border-radius:14px;padding:12px;background:var(--hd-soft);}
    .h5-mbox .h5-ml{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;}
    .h5-mbox b{display:block;font-size:24px;margin:10px 0 4px;} .h5-mbox small{font-size:11.5px;color:var(--hd-muted);}
    .h5-table{width:100%;border-collapse:collapse;font-size:13px;}
    .h5-table th{text-align:left;color:var(--hd-muted);font-weight:600;font-size:12px;padding:8px 6px;border-bottom:1px solid var(--hd-line);}
    .h5-table td{padding:9px 6px;border-bottom:1px solid var(--hd-line);white-space:nowrap;}
    .h5-scroll{overflow-x:auto;}
    .h5-period{display:flex;gap:6px;flex-wrap:wrap;}

    /* ---- À traiter ---- */
    .h5-urg-tabs{display:flex;gap:8px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none;}
    .h5-urg-tab{flex-shrink:0;display:flex;align-items:center;gap:8px;border:1px solid var(--hd-line);background:var(--hd-panel);color:var(--hd-text);border-radius:12px;padding:10px 14px;font-weight:700;font-size:13.5px;cursor:pointer;}
    .h5-urg-tab b{font-size:12px;border-radius:999px;padding:1px 8px;background:var(--hd-hover);}
    .h5-urg-tab.on{border-color:var(--hd-accent);box-shadow:0 0 0 2px color-mix(in srgb, var(--hd-accent) 25%, transparent);}
    .h5-inbox{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;}
    .h5-cats{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;}
    .h5-cat{flex-shrink:0;display:flex;align-items:center;gap:10px;border:1px solid var(--hd-line);background:var(--hd-panel);color:var(--hd-text);border-radius:12px;padding:10px 12px;cursor:pointer;font-size:13.5px;font-weight:600;text-align:left;}
    .h5-cat.on{background:var(--hd-hover);border-color:var(--hd-accent);color:var(--hd-accent);}
    .h5-cat b{margin-left:auto;font-size:12px;}

    @media (min-width: 900px){
      .h5-shell{grid-template-columns:260px minmax(0,1fr);}
      .h5-side{position:static;transform:none;width:auto;max-width:none;box-shadow:none !important;}
      .h5-burger, .h5-veil{display:none !important;}
      .h5-top{padding:12px 24px;}
      .h5-search{max-width:640px;}
      .h5-me{display:flex;margin-left:auto;}
      .h5-results{left:24px;right:auto;width:640px;}
      #hm-director .hd-main{padding:24px 30px 60px;}
      .h5-kpis{grid-template-columns:repeat(4,1fr);gap:14px;}
      .h5-grid{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);}
      .h5-shortcuts{grid-template-columns:repeat(3,1fr);}
      .h5-inbox{grid-template-columns:240px minmax(0,1fr);align-items:start;}
      .h5-cats{flex-direction:column;overflow:visible;}
      .h5-cat{width:100%;}
    }
  `;
  document.head.appendChild(st);
}

/* ---------- Icônes simples ---------- */
const H5_ICO = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>', flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  hand: '<path d="M11 17l2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  back: '<path d="M15 3h6v18h-6M10 17l5-5-5-5M15 12H3"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  pct: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  bars: '<path d="M6 20V10M12 20V4M18 20v-6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
function h5i(n, s){ return `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">${H5_ICO[n] || ''}</svg>`; }
const H5_CROWN = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z" fill="#1d1d1f" stroke="#d9b765" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12" cy="4" r="1.3" fill="#d9b765"/></svg>';

/* ---------- Urgence : 🔴 urgent · 🟠 moyen · 🟢 mineur ---------- */
function hmDirLevelOfTicket(d){
  const sev = (typeof hmTkCat === 'function' ? hmTkCat(d.cat).sev : d.severity) || d.severity;
  if(sev === 'zero') return 'urgent';
  if(sev === 'high') return 'medium';
  return 'minor';
}
function hmDirLevelOfReport(r){
  if(['threat', 'hate', 'harassment'].includes(r.reason)) return 'urgent';
  if(['insult', 'contact', 'behavior'].includes(r.reason)) return 'medium';
  return 'minor';
}
const H5_LEVELS = { urgent: ['🔴 Urgent', '🔴 Urgent', 'h5-urgent'], medium: ['🟠 Moyen', '🟠 Medium', 'h5-medium'], minor: ['🟢 Mineur', '🟢 Minor', 'h5-minor'] };
const H5_KINDS = {
  complaint: ['Plaintes', 'Complaints', 'chat'], chat: ['Signalements chat', 'Chat reports', 'flag'],
  amicable: ['À l’amiable', 'Amicable', 'hand'], tech: ['Technique', 'Technical', 'wrench']
};
function hmDirTsMs(ts){ return ts && typeof ts.toMillis === 'function' ? ts.toMillis() : (typeof ts === 'number' ? ts : 0); }
function hmDirAgo(ms){
  if(!ms) return '';
  const d = new Date(ms);
  return d.toLocaleString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}
/* ---------- 12/11/2026 : Archives (comme WhatsApp) — rien n'est effacé, juste rangé ---------- */
const HM_DIR_ARCH_KEY = 'hm_dir_archived';
function hmDirArchLocal(){ try{ return new Set(JSON.parse(localStorage.getItem(HM_DIR_ARCH_KEY) || '[]')); }catch(e){ return new Set(); } }
function hmDirIsArchived(kind, x){ return !!(x && ((x.data && x.data.dirArchived) || hmDirArchLocal().has(kind + ':' + x.id))); }
const HM_DIR_ARCH_ICO = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="5" rx="1.5"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/></svg>';
async function hmDirSetArchived(kind, x, val, ref){
  if(!x) return;
  const set = hmDirArchLocal(), k = kind + ':' + x.id;
  if(val) set.add(k); else set.delete(k);
  try{ localStorage.setItem(HM_DIR_ARCH_KEY, JSON.stringify(Array.from(set))); }catch(e){}
  if(x.data) x.data.dirArchived = val;
  try{ if(ref) await ref.update({ dirArchived: val }); }catch(e){ console.warn('archive saved on this device only', e); }
  if(typeof toast === 'function') toast(val ? hmDT('Archivé ✓ — retrouve-le dans « Archivés »', 'Archived ✓ — find it in “Archived”') : hmDT('Désarchivé ✓', 'Unarchived ✓'));
  hmDirRefreshCounts();
  if(hmDir.tab === 'complaints') hmDirRenderConvs();
  if(hmDir.tab === 'chatreports') hmDirChatReportsRender();
  if(hmDir.tab === 'overview') hmDirOverview();
  if(hmDir.tab === 'inbox') hmDirInbox();
}
window.hmDirSetArchived = hmDirSetArchived;
window.hmDirIsArchived = hmDirIsArchived;
/* Toutes les choses à traiter, dans une seule liste */
function hmDirAllTodo(){
  const items = [];
  (hmDir.tickets || []).filter(x => hmDirOpen(x) && !hmDirIsArchived('ticket', x)).forEach(x => {
    const d = x.data, c = typeof hmTkCat === 'function' ? hmTkCat(d.cat) : { fr: d.cat, en: d.cat };
    const tech = d.type === 'technical';
    items.push({ kind: tech ? 'tech' : 'complaint', id: x.id, level: tech ? 'minor' : hmDirLevelOfTicket(d),
      name: d.fromName || '—', sub: hmDT(c.fr, c.en) + (d.subject ? ' · ' + d.subject : ''), at: hmDirTsMs(d.lastMessageAt || d.createdAt), unread: d.adminUnread > 0 });
  });
  (hmDir.chatReports || []).filter(x => (x.data.status || 'new') === 'new' && !hmDirIsArchived('chat', x)).forEach(x => {
    const r = x.data;
    items.push({ kind: 'chat', id: x.id, level: hmDirLevelOfReport(r), name: r.authorName || '—',
      sub: (typeof hmChatReasonLabel === 'function' ? hmChatReasonLabel(r.reason) : r.reason) + ' · « ' + String(r.text || '').slice(0, 60) + ' »', at: hmDirTsMs(r.createdAt), unread: true });
  });
  (hmDir.amicables || []).filter(x => !hmDirIsArchived('amicable', x)).forEach(x => {
    const a = x.data;
    items.push({ kind: 'amicable', id: x.id, level: a.status === 'escalated' ? 'medium' : 'minor', name: (a.memberName || '?') + ' ↔ ' + (a.creatorName || '?'),
      sub: (a.subject && a.subject.title) || a.reason || '', at: hmDirTsMs(a.lastMessageAt || a.updatedAt), unread: true });
  });
  const rank = { urgent: 0, medium: 1, minor: 2 };
  return items.sort((a, b) => rank[a.level] - rank[b.level] || b.at - a.at);
}
function hmDirOpenItem(it){
  if(it.kind === 'complaint' || it.kind === 'tech'){ hmDirShow('complaints'); hmDirOpenConv(it.id); }
  else if(it.kind === 'chat'){ hmDir.crFilter = 'new'; hmDir.crOpen = hmDir.crOpen || new Set(); hmDir.crOpen.add(it.id); hmDirShow('chatreports'); }
  else if(it.kind === 'amicable' && typeof hmAmOpen === 'function') hmAmOpen(it.id, 'admin');
}
function hmDirItemRow(it){
  const lv = H5_LEVELS[it.level], k = H5_KINDS[it.kind];
  const col = it.level === 'urgent' ? '#e5484d' : it.level === 'medium' ? '#d97706' : '#16a34a';
  return `<div class="h5-row" data-item="${it.kind}|${hmDEsc(it.id)}">
    <span class="h5-ava" style="background:${col}1f;color:${col};">${h5i(k[2], 19)}</span>
    <span class="h5-mid"><b>${hmDEsc(it.name)}</b><span>${hmDEsc(hmDT(k[0], k[1]))} · ${hmDEsc(it.sub)}</span></span>
    <span class="h5-time">${hmDEsc(hmDirAgo(it.at))}</span>
    <span class="h5-pill ${lv[2]}">${hmDEsc(hmDT(lv[0], lv[1]))}</span>
  </div>`;
}
function hmDirWireItems(root){
  const all = hmDirAllTodo();
  root.querySelectorAll('[data-item]').forEach(r => r.onclick = () => {
    const [kind, id] = r.dataset.item.split('|');
    const it = all.find(x => x.kind === kind && x.id === id) || { kind, id };
    hmDirOpenItem(it);
  });
}
/* Compteurs (menu, cloche) */
function hmDirRefreshCounts(){
  const all = hmDirAllTodo();
  const set = (id, n) => { const e = document.getElementById(id); if(e){ e.textContent = n; e.style.display = n ? 'inline-flex' : 'none'; } };
  set('h5-n-inbox', all.length);
  set('h5-n-complaints', all.filter(x => x.kind === 'complaint' || x.kind === 'tech').length);
  set('h5-n-chatreports', all.filter(x => x.kind === 'chat').length);
  set('h5-n-amicable', all.filter(x => x.kind === 'amicable').length);
  // NOUVEAU : nouvelles candidatures (ni acceptées ni refusées) → menu « Ajouter une créatrice » + bouton
  set('h5-n-onboarding', hmDir.newAppsCount || 0);
  set('hd-apps-n', hmDir.newAppsCount || 0);
  const urgent = all.filter(x => x.level === 'urgent').length;
  const dot = document.getElementById('h5-bell-dot'); if(dot) dot.style.display = urgent ? 'block' : 'none';
}

/* ---------- Ouverture du tableau ---------- */
function hmOpenDirector(tab){
  hmDirEnsureStyle(); hmDirEnsureStyle5();
  if(typeof hmTkEnsureStyle === 'function') hmTkEnsureStyle();
  hmDir.tab = tab || hmDir.tab || 'overview';
  document.getElementById('hm-director')?.remove();
  const page = document.createElement('div');
  page.id = 'hm-director';
  page.setAttribute('data-theme', hmDirTheme());
  const nav = [
    ['#', 'Suivi', 'Overview'],
    ['overview', 'home', 'Tableau de bord', 'Dashboard'],
    ['inbox', 'inbox', 'À traiter', 'To handle'],
    ['complaints', 'chat', 'Plaintes', 'Complaints'],
    ['chatreports', 'flag', 'Signalements chat', 'Chat reports'],
    ['amicable', 'hand', 'À l’amiable', 'Amicable'],
    ['juris', 'scale', 'Jurisprudence', 'Case law'],
    ['#', 'Gestion', 'Management'],
    ['payments', 'card', 'Paiements', 'Payments'],
    ['accounts', 'users', 'Comptes / Créatrices', 'Accounts / Creators'],
    ['verifications', 'shield', 'Vérifications', 'Verifications'],
    ['rules', 'doc', 'Règles & documents', 'Rules & documents'],
    ['onboarding', 'userPlus', 'Ajouter une créatrice', 'Onboard a creator'],
    ['maintenance', 'wrench', 'Maintenance', 'Maintenance'],
    ['settings', 'gear', 'Réglages', 'Settings']
  ];
  page.innerHTML = `
    <div class="h5-shell">
      <div class="h5-veil" id="h5-veil"></div>
      <nav class="h5-side" id="h5-side">
        <div class="h5-brand h5-brand-logo"><img src="/logo-honeymooncherry.webp" alt="HoneymoonCherry" decoding="async"><span>${hmDT('Espace directeur', 'Director panel')}</span></div>
        ${nav.map(n => n === '-' ? '<div class="h5-sep"></div>' : n[0] === '#' ? `<div class="h5-group">${hmDEsc(hmDT(n[1], n[2]))}</div>` : `<button type="button" class="h5-nav" data-tab="${n[0]}"><span class="h5-ico-tile">${h5i(n[1])}</span><span>${hmDEsc(hmDT(n[2], n[3]))}</span><span class="h5-n" id="h5-n-${n[0]}"></span><span class="h5-chev" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></button>`).join('')}
        <div class="h5-sep" style="margin-top:auto;"></div>
        <button type="button" class="h5-nav" id="h5-exit"><span class="h5-ico-tile">${h5i('back')}</span><span>${hmDT('Retour au site', 'Back to site')}</span></button>
      </nav>
      <div class="h5-main">
        <div class="h5-top">
          <button type="button" class="h5-burger" id="h5-burger" aria-label="menu"><span class="h5-burger-ico">${h5i('menu', 18)}</span><span class="h5-burger-word">Menu</span></button>
          <label class="h5-search">${h5i('search', 18)}<input id="h5-q" placeholder="${hmDT('Rechercher un membre, une créatrice, une plainte…', 'Search users, creators, complaints…')}"></label>
          <button type="button" class="h5-iconbtn" id="h5-bell" title="${hmDT('Urgences', 'Urgent')}">${h5i('bell')}<span class="h5-bell-dot" id="h5-bell-dot"></span></button>
          <button type="button" class="h5-iconbtn" id="h5-theme" title="${hmDT('Thème clair / sombre', 'Light / dark theme')}">${h5i(hmDirTheme() === 'light' ? 'moon' : 'sun')}</button>
          <div class="h5-me"><span class="h5-av">D</span><div><b>${hmDT('Directeur', 'Director')}</b><span>${hmDT('En ligne', 'Online')}</span></div></div>
          <div class="h5-results" id="h5-results"></div>
        </div>
        <main class="hd-main"><div class="hd-main-inner" id="hd-content"></div></main>
      </div>
    </div>`;
  document.body.appendChild(page);
  document.documentElement.classList.add('hm-dir-open');
  hmDirEnsureStyle6();
  // Menu
  const side = page.querySelector('#h5-side'), veil = page.querySelector('#h5-veil');
  const closeMenu = () => { side.classList.remove('open'); veil.classList.remove('open'); };
  page.querySelector('#h5-burger').onclick = () => { side.classList.add('open'); veil.classList.add('open'); };
  veil.onclick = closeMenu;
  page.querySelectorAll('.h5-nav[data-tab]').forEach(b => b.onclick = () => { closeMenu(); hmDirShow(b.dataset.tab); });
  page.querySelector('#h5-exit').onclick = hmCloseDirector;
  page.querySelector('#h5-bell').onclick = () => { hmDir.inboxLevel = 'urgent'; hmDirShow('inbox'); };
  page.querySelector('#h5-theme').onclick = (e) => {
    const t = hmDirTheme() === 'light' ? 'dark' : 'light';
    hmDirSetTheme(t);
    e.currentTarget.innerHTML = h5i(t === 'light' ? 'moon' : 'sun');
  };
  hmDirWireSearch(page);
  if(typeof hmStickyScrollArrows === 'function') hmStickyScrollArrows(page.querySelector('.hd-main'), 'fixed');
  // Données en direct
  if(hmDir.unsub) hmDir.unsub();
  hmDir.unsub = db.collection('tickets').orderBy('lastMessageAt', 'desc').limit(400).onSnapshot(snap => {
    hmDir.tickets = snap.docs.map(d => ({ id: d.id, data: d.data() }));
    hmDirAfterData();
    if(hmDir.tab === 'complaints') hmDirRenderConvs();
  }, e => { console.error('director tickets error', e); hmDir.ticketsError = e.code || e.message; hmDirAfterData(); });
  if(hmDir.amUnsub) hmDir.amUnsub();
  hmDir.amUnsub = db.collection('amicable').where('unreadAdmin', '>', 0).limit(99).onSnapshot(s => {
    hmDir.amicables = s.docs.map(d => ({ id: d.id, data: d.data() || {} }));
    hmDirAfterData();
  }, e => console.error('director amicable error', e));
  if(hmDir.crUnsub) hmDir.crUnsub();
  hmDir.crUnsub = db.collection('content_reports').orderBy('createdAt', 'desc').limit(400).onSnapshot(s => {
    hmDir.chatReports = s.docs.map(d => ({ id: d.id, ref: d.ref, data: d.data() || {} })).filter(x => x.data.type === 'chat_message');
    hmDirAfterData();
    if(hmDir.tab === 'chatreports') hmDirChatReportsRender();
  }, e => { console.error('director chat reports error', e); hmDir.crError = e.code || e.message; });
  // Vérifications des créatrices (kyc.v1.js)
  if(typeof hmKycDirSubscribe === 'function') hmKycDirSubscribe();
  // NOUVEAU : nombre de nouvelles candidatures, en direct
  if(hmDir.appsUnsub) hmDir.appsUnsub();
  hmDir.appsUnsub = db.collection('model_applications').where('status', '==', 'new').limit(99).onSnapshot(s => {
    hmDir.newAppsCount = s.size;
    hmDirRefreshCounts();
  }, e => console.error('director applications count error', e));
  hmDirLoadFinanceSettings();
  hmDirShow(hmDir.tab);
}
/* Après chaque mise à jour : compteurs + rafraîchir la page affichée si besoin */
function hmDirAfterData(){
  hmDirRefreshCounts();
  if(hmDir.tab === 'overview') hmDirOverview();
  if(hmDir.tab === 'inbox') hmDirInbox();
}
function hmDirShow(tab){
  // 12/11/2026 : écran de chargement seulement à l'ouverture du dashboard (changement d'espace),
  // jamais entre les rubriques du dashboard
  try{
    const c = document.getElementById('hd-content');
    if(window.hmProgress && window.hmProgress.page && !(c && c.children.length)){
      window.hmProgress.page(() => { const k = document.getElementById('hd-content'); return !!(k && k.children.length); }, { min: 350, max: 9000 });
    }
  }catch(e){}
  hmDir.tab = tab;
  document.getElementById('h5-results')?.classList.remove('open');
  document.querySelectorAll('#hm-director .h5-nav[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  if(hmDir.threadUnsub && tab !== 'complaints'){ hmDir.threadUnsub(); hmDir.threadUnsub = null; hmDir.activeId = null; }
  const fn = { overview: hmDirOverview, inbox: hmDirInbox, complaints: hmDirComplaints, amicable: hmDirAmicable, chatreports: hmDirChatReports, juris: hmDirJuris,
    payments: hmDirPayments, accounts: hmDirAccounts, rules: hmDirRules,
    verifications: () => { if(typeof hmDirVerifications === 'function') hmDirVerifications(); }, onboarding: hmDirOnboarding, maintenance: hmDirMaintenance, settings: hmDirSettings }[tab];
  if(fn) fn();
  // 12/11/2026 : la rubrique apparaît en fondu doux (navigation fluide)
  try{ const c2 = document.getElementById('hd-content'); if(c2){ c2.classList.remove('hd-fade'); void c2.offsetWidth; c2.classList.add('hd-fade'); } }catch(e){}
  const main = document.querySelector('#hm-director .hd-main');
  if(main) main.scrollTop = 0;
  const pageArrows = document.querySelector('#hm-director .hd-main > .hm-sa');
  if(pageArrows) pageArrows.style.visibility = tab === 'complaints' ? 'hidden' : '';
  hmDirRefreshCounts();
}

/* ---------- Recherche (plaintes, signalements, créatrices) ---------- */
function hmDirWireSearch(page){
  const q = page.querySelector('#h5-q'), box = page.querySelector('#h5-results');
  const run = () => {
    const s = q.value.trim().toLowerCase();
    if(s.length < 2){ box.classList.remove('open'); box.innerHTML = ''; return; }
    const res = [];
    (hmDir.tickets || []).forEach(x => { const d = x.data; const hay = [d.fromName, d.subject, d.target && d.target.name, d.fromEmail].join(' ').toLowerCase(); if(hay.includes(s)) res.push({ t: 'complaint', id: x.id, a: d.fromName || '—', b: hmDT('Plainte', 'Complaint') + (d.subject ? ' · ' + d.subject : ''), ic: 'chat' }); });
    (hmDir.chatReports || []).forEach(x => { const r = x.data; const hay = [r.authorName, r.text].join(' ').toLowerCase(); if(hay.includes(s)) res.push({ t: 'chat', id: x.id, a: r.authorName || '—', b: hmDT('Signalement chat', 'Chat report') + ' · ' + String(r.text || '').slice(0, 50), ic: 'flag' }); });
    ((typeof roster !== 'undefined' && Array.isArray(roster)) ? roster : []).forEach(m => { if(m && m.name && m.name.toLowerCase().includes(s)) res.push({ t: 'creator', id: m.id, a: m.name, b: hmDT('Créatrice', 'Creator'), ic: 'users' }); });
    box.innerHTML = res.slice(0, 12).map((r, i) => `<div class="h5-res" data-i="${i}">${h5i(r.ic, 18)}<div style="min-width:0;"><b style="display:block;">${hmDEsc(r.a)}</b><span class="hd-muted" style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${hmDEsc(r.b)}</span></div></div>`).join('')
      || `<div class="h5-res"><span class="hd-muted">${hmDT('Aucun résultat', 'No results')}</span></div>`;
    box.classList.add('open');
    box.querySelectorAll('[data-i]').forEach(el => el.onclick = () => {
      const r = res[+el.dataset.i]; box.classList.remove('open'); q.value = '';
      if(r.t === 'complaint'){ hmDirShow('complaints'); hmDirOpenConv(r.id); }
      else if(r.t === 'chat'){ hmDirOpenItem({ kind: 'chat', id: r.id }); }
      else { hmDir.accQuery = r.a; hmDirShow('accounts'); }
    });
  };
  q.oninput = run;
  q.onfocus = run;
  document.addEventListener('click', (e) => { if(!e.target.closest('.h5-top')) box.classList.remove('open'); });
}

/* ---------- Tableau de bord ---------- */
function hmDirOverview(){
  /* 12/11/2026 : tableau de bord exécutif — Urgences en haut, puis des cartes carrées
     (titre + gros chiffre + une phrase), puis les derniers paiements. */
  const el = document.getElementById('hd-content'); if(!el) return;
  const all = hmDirAllTodo();
  const urg = all.filter(x => x.level !== 'minor').slice(0, 6);
  const live = (hmDir.tickets || []).filter(x => hmDirOpen(x) && !hmDirIsArchived('ticket', x));
  const zero = live.filter(x => hmDirLevelOfTicket(x.data) === 'urgent' && x.data.type !== 'technical').length;
  const openC = live.filter(x => x.data.type !== 'technical').length;
  const tech = live.filter(x => x.data.type === 'technical').length;
  const cr = all.filter(x => x.kind === 'chat').length;
  const am = all.filter(x => x.kind === 'amicable').length;
  const creators = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.filter(m => m && m.name).length : 0;
  const apps = hmDir.newAppsCount || 0;
  const today = new Date().toLocaleDateString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const tiles = [
    { go: 'inbox', ic: 'inbox', t: hmDT('À traiter', 'To handle'), n: all.length, s: hmDT('éléments en attente', 'items waiting') },
    { go: 'urgent', ic: 'shield', t: hmDT('Tolérance zéro', 'Zero tolerance'), n: zero, s: hmDT('cas critiques', 'critical cases'), red: zero > 0 },
    { go: 'complaints', ic: 'chat', t: hmDT('Plaintes', 'Complaints'), n: openC, s: hmDT('ouvertes', 'open') },
    { go: 'chatreports', ic: 'flag', t: hmDT('Signalements chat', 'Chat reports'), n: cr, s: hmDT('à examiner', 'to review') },
    { go: 'amicable', ic: 'hand', t: hmDT('À l’amiable', 'Amicable'), n: am, s: hmDT('non lus', 'unread') },
    { go: 'accounts', ic: 'users', t: hmDT('Créatrices', 'Creators'), n: creators, s: hmDT('au catalogue', 'in catalogue') },
    { go: 'accounts', ic: 'user', t: hmDT('Membres', 'Members'), n: hmDir.membersCount != null ? hmDir.membersCount : '…', s: hmDT('inscrits', 'registered'), id: 'hx-members' },
    { go: 'payments', ic: 'card', t: hmDT('Revenus du mois', 'Revenue this month'), n: hmDir.monthSales != null ? h5eur(hmDir.monthSales) : '…', s: hmDT('ventes du site', 'site sales'), id: 'hx-rev', small: true },
    { go: 'maintenance', ic: 'wrench', t: hmDT('Technique', 'Technical'), n: tech, s: hmDT('problèmes ouverts', 'open issues') },
    { go: 'onboarding', ic: 'userPlus', t: hmDT('Candidatures', 'Applications'), n: apps, s: hmDT('nouvelles', 'new') }
  ];
  el.innerHTML = `
    <div class="hx-hello"><h1>${hmDT('Bonjour, directeur', 'Hello, director')}</h1><p style="text-transform:capitalize;">${hmDEsc(today)}</p></div>
    <section class="hx-urgent">
      <div class="hx-urgent-h">
        <span class="hx-urgent-ic">${h5i('alert', 20)}</span>
        <b>${hmDT('Urgences', 'Urgent')}</b>
        ${urg.length ? `<span class="hx-badge">${urg.length}</span>` : ''}
        <a data-go="inbox">${hmDT('Tout voir', 'See all')} ›</a>
      </div>
      ${urg.length ? `<div class="hx-urgent-list">${urg.map(hmDirItemRow).join('')}</div>`
        : `<div class="hx-calm">${h5i('shield', 22)}<span>${hmDT('Tout est sous contrôle ✓', 'All under control ✓')}</span></div>`}
    </section>
    <h2 class="hx-sec-title">${hmDT('Vue d’ensemble', 'Overview')}</h2>
    <div class="hx-grid">
      ${tiles.map(t => `<button type="button" class="hx-tile${t.red ? ' red' : ''}" data-tile="${t.go}">
        <span class="hx-tile-ic">${h5i(t.ic, 20)}</span>
        <span class="hx-tile-body">
          <span class="hx-tile-n${t.small ? ' sm' : ''}"${t.id ? ` id="${t.id}"` : ''}>${hmDEsc(String(t.n))}</span>
          <span class="hx-tile-t">${hmDEsc(t.t)}</span>
          <span class="hx-tile-s">${hmDEsc(t.s)}</span>
        </span>
      </button>`).join('')}
    </div>
    <section class="h5-card hx-pay">
      <div class="h5-card-h">${h5i('clock', 22)}<b>${hmDT('Derniers paiements', 'Recent payments')}</b><a data-go="payments">${hmDT('Tout voir', 'View all')} ›</a></div>
      <div id="h5-recent" class="h5-scroll"><p class="hd-muted">${hmDT('Calcul…', 'Calculating…')}</p></div>
    </section>`;
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => hmDirShow(b.dataset.go));
  el.querySelectorAll('[data-tile]').forEach(b => b.onclick = () => {
    if(b.dataset.tile === 'urgent'){ hmDir.inboxLevel = 'urgent'; hmDirShow('inbox'); }
    else hmDirShow(b.dataset.tile);
  });
  hmDirWireItems(el);
  if(hmDir.membersCount == null){
    db.collection('members').limit(2000).get().then(s => { hmDir.membersCount = s.size >= 2000 ? '2000+' : s.size; const k = document.getElementById('hx-members'); if(k) k.textContent = hmDir.membersCount; })
      .catch(() => { const k = document.getElementById('hx-members'); if(k) k.textContent = '—'; });
  }
  hmDirFinance('month').then(f => {
    hmDir.monthSales = f.sales;
    const r = document.getElementById('hx-rev'); if(r) r.textContent = h5eur(f.sales);
    const t = document.getElementById('h5-recent'); if(t) t.innerHTML = hmDirPaymentsTable(f.rows.slice(0, 6));
  }).catch(() => {});
}

/* ---------- À traiter : tout au même endroit ---------- */
function hmDirInbox(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const all = hmDirAllTodo();
  hmDir.inboxLevel = hmDir.inboxLevel || 'all';
  hmDir.inboxKind = hmDir.inboxKind || 'all';
  const byLevel = (lv) => all.filter(x => lv === 'all' || x.level === lv);
  const list = byLevel(hmDir.inboxLevel).filter(x => hmDir.inboxKind === 'all' || x.kind === hmDir.inboxKind);
  const levels = [['all', '📋 Tous', '📋 All'], ['urgent', '🔴 Urgent', '🔴 Urgent'], ['medium', '🟠 Moyen', '🟠 Medium'], ['minor', '🟢 Mineur', '🟢 Minor']];
  const kinds = [['all', 'Toutes les catégories', 'All categories', 'grid'], ['complaint', ...H5_KINDS.complaint], ['chat', ...H5_KINDS.chat], ['amicable', ...H5_KINDS.amicable], ['tech', ...H5_KINDS.tech]];
  const inLevel = byLevel(hmDir.inboxLevel);
  el.innerHTML = `
    <div class="h5-hello"><div style="flex:1;"><h1>${hmDT('À traiter', 'To handle')}</h1><p>${hmDT('Tous les messages en attente, du plus urgent au moins urgent.', 'Everything waiting, most urgent first.')}</p></div></div>
    <div class="h5-urg-tabs">${levels.map(l => `<button type="button" class="h5-urg-tab ${hmDir.inboxLevel === l[0] ? 'on' : ''}" data-lv="${l[0]}">${hmDEsc(hmDT(l[1], l[2]))} <b>${byLevel(l[0]).length}</b></button>`).join('')}</div>
    <div class="h5-inbox">
      <div class="h5-cats">${kinds.map(k => `<button type="button" class="h5-cat ${hmDir.inboxKind === k[0] ? 'on' : ''}" data-kd="${k[0]}">${h5i(k[3], 18)} ${hmDEsc(hmDT(k[1], k[2]))} <b>${k[0] === 'all' ? inLevel.length : inLevel.filter(x => x.kind === k[0]).length}</b></button>`).join('')}</div>
      <div class="h5-card">${list.map(hmDirItemRow).join('') || `<p class="hd-muted" style="margin:6px 0;">${hmDT('Rien à traiter ici 👍', 'Nothing to handle here 👍')}</p>`}</div>
    </div>`;
  el.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { hmDir.inboxLevel = b.dataset.lv; hmDirInbox(); });
  el.querySelectorAll('[data-kd]').forEach(b => b.onclick = () => { hmDir.inboxKind = b.dataset.kd; hmDirInbox(); });
  hmDirWireItems(el);
}

/* ---------- Réglages financiers (Firestore : siteSettings/finance) ---------- */
function hmDirLoadFinanceSettings(){
  hmDir.fin = hmDir.fin || { tokenValueEUR: 0.05, creatorTokenPct: 60, creatorContentPct: 60 };
  return db.collection('siteSettings').doc('finance').get().then(d => {
    if(d.exists) hmDir.fin = Object.assign(hmDir.fin, d.data());
  }).catch(e => console.error('finance settings read error', e));
}
function hmDirSettings(){
  const el = document.getElementById('hd-content'); if(!el) return;
  const f = hmDir.fin || {};
  const inp = 'width:100%;max-width:220px;background:var(--hd-bg);color:var(--hd-text);border:1px solid var(--hd-line);border-radius:10px;padding:10px 12px;font-size:15px;';
  el.innerHTML = `
    <div class="h5-hello"><div><h1>${hmDT('Réglages', 'Settings')}</h1><p>${hmDT('Thème et valeurs utilisées pour calculer les paiements.', 'Theme and values used for payment calculations.')}</p></div></div>
    <div class="h5-grid">
      <div class="h5-card"><div class="h5-card-h">${h5i('sun', 22)}<b>${hmDT('Thème', 'Theme')}</b></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="hd-btn ${hmDirTheme() === 'light' ? 'gold' : ''}" data-th="light">☀️ ${hmDT('Clair', 'Light')}</button>
          <button type="button" class="hd-btn ${hmDirTheme() === 'dark' ? 'gold' : ''}" data-th="dark">🌙 ${hmDT('Sombre (doré)', 'Dark (gold)')}</button>
        </div></div>
      <div class="h5-card"><div class="h5-card-h">${h5i('card', 22)}<b>${hmDT('Valeurs des paiements', 'Payment values')}</b></div>
        <label class="hd-muted" style="display:block;margin-bottom:4px;">${hmDT('Valeur d’1 token en € (à ajuster quand Segpay donnera ses valeurs)', 'Value of 1 token in € (adjust once Segpay gives its values)')}</label>
        <input id="h5-tv" type="number" step="0.001" min="0" value="${hmDEsc(f.tokenValueEUR)}" style="${inp}">
        <label class="hd-muted" style="display:block;margin:12px 0 4px;">${hmDT('Part de la créatrice sur les tokens (%)', 'Creator share on tokens (%)')}</label>
        <input id="h5-tp" type="number" min="0" max="100" value="${hmDEsc(f.creatorTokenPct)}" style="${inp}">
        <label class="hd-muted" style="display:block;margin:12px 0 4px;">${hmDT('Part de la créatrice sur les contenus (%)', 'Creator share on content (%)')}</label>
        <input id="h5-cp" type="number" min="0" max="100" value="${hmDEsc(f.creatorContentPct)}" style="${inp}">
        <div style="margin-top:14px;"><button type="button" class="hd-btn gold" id="h5-fin-save"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg> ${hmDT('Enregistrer', 'Save')}</button></div>
      </div>
    </div>`;
  el.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { hmDirSetTheme(b.dataset.th); const t = document.getElementById('h5-theme'); if(t) t.innerHTML = h5i(b.dataset.th === 'light' ? 'moon' : 'sun'); hmDirSettings(); });
  el.querySelector('#h5-fin-save').onclick = async () => {
    const v = { tokenValueEUR: Math.max(0, Number(el.querySelector('#h5-tv').value) || 0), creatorTokenPct: Math.max(0, Math.min(100, Number(el.querySelector('#h5-tp').value) || 0)), creatorContentPct: Math.max(0, Math.min(100, Number(el.querySelector('#h5-cp').value) || 0)) };
    try{ await db.collection('siteSettings').doc('finance').set(Object.assign({}, v, { updatedAt: firebase.firestore.FieldValue.serverTimestamp() }), { merge: true }); hmDir.fin = Object.assign(hmDir.fin || {}, v); hmDir.finCache = null; if(typeof toast === 'function') toast(hmDT('Réglages enregistrés ✓', 'Settings saved ✓')); }
    catch(e){ console.error(e); if(typeof toast === 'function') toast(hmDT('Enregistrement refusé : publie les règles Firebase v7.', 'Save refused: publish Firebase rules v7.')); }
  };
}

/* ---------- Paiements : calcul ---------- */
function hmDirPeriodRange(p){
  const now = new Date();
  if(p === 'month') return [new Date(now.getFullYear(), now.getMonth(), 1).getTime(), Infinity];
  if(p === 'last') return [new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime(), new Date(now.getFullYear(), now.getMonth(), 1).getTime()];
  return [0, Infinity];
}
async function hmDirFinanceRaw(){
  // Cache 60 s pour éviter de tout relire à chaque affichage
  if(hmDir.finCache && Date.now() - hmDir.finCache.at < 60000) return hmDir.finCache;
  const content = [], ledger = [];
  const list = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.filter(m => m && m.id) : [];
  await Promise.all(list.map(async m => {
    try{
      const items = await db.collection('profiles').doc(m.id).collection('paid_content').get();
      await Promise.all(items.docs.map(async it => {
        const item = it.data() || {};
        const os = await it.ref.collection('orders').get();
        os.forEach(o => {
          const d = o.data() || {};
          if(d.status !== 'paid') return;
          const price = Number(d.price || ((d.creatorShare || 0) + (d.platformShare || 0)) || item.price || 0);
          content.push({ at: hmDirTsMs(d.paidAt || d.createdAt), who: (d.buyerName || d.buyerUsername || '') + ' → ' + (m.name || m.id), creator: m.name || m.id, price,
            creatorShare: d.creatorShare != null ? Number(d.creatorShare) : null });
        });
      }));
    }catch(e){ console.error('finance content error', m.id, e); }
  }));
  try{
    const s = await db.collection('tokenLedger').orderBy('createdAt', 'desc').limit(1000).get();
    s.forEach(doc => { const d = doc.data() || {}; ledger.push({ at: hmDirTsMs(d.createdAt), type: d.type, amount: Number(d.amount) || 0, creatorId: d.creatorId || '', memberUid: d.memberUid || '' }); });
  }catch(e){ console.error('finance ledger error', e); }
  hmDir.finCache = { at: Date.now(), content, ledger };
  return hmDir.finCache;
}
async function hmDirFinance(period){
  const raw = await hmDirFinanceRaw();
  const [a, b] = hmDirPeriodRange(period || 'month');
  const f = hmDir.fin || { tokenValueEUR: 0.05, creatorTokenPct: 60, creatorContentPct: 60 };
  const inP = (x) => x.at >= a && x.at < b;
  const nameOf = (id) => { const r = (typeof roster !== 'undefined' && Array.isArray(roster)) ? roster.find(m => m && m.id === id) : null; return r ? r.name : id; };
  const content = raw.content.filter(inP);
  const contentEUR = content.reduce((s, x) => s + x.price, 0);
  const contentCreator = content.reduce((s, x) => s + (x.creatorShare != null ? x.creatorShare : x.price * f.creatorContentPct / 100), 0);
  const led = raw.ledger.filter(inP);
  const spent = led.filter(x => ['tip', 'private_start', 'private_extend'].includes(x.type)).reduce((s, x) => s + x.amount, 0);
  const refunded = led.filter(x => x.type === 'private_refund').reduce((s, x) => s + x.amount, 0);
  const tokensNet = Math.max(0, spent - refunded);
  const tokensEUR = tokensNet * f.tokenValueEUR;
  const tokensCreator = tokensEUR * f.creatorTokenPct / 100;
  const sales = contentEUR + tokensEUR;
  const payouts = contentCreator + tokensCreator;
  const typeLabel = { tip: hmDT('Tip', 'Tip'), private_start: hmDT('Show privé', 'Private show'), private_extend: hmDT('Show privé (+)', 'Private show (+)'), private_refund: hmDT('Remboursement', 'Refund') };
  const rows = [
    ...content.map(x => ({ at: x.at, who: x.who.replace(/^ → /, ''), type: hmDT('Contenu', 'Content'), amount: h5eur(x.price), status: hmDT('Payé', 'Paid') })),
    ...led.map(x => ({ at: x.at, who: nameOf(x.creatorId), type: typeLabel[x.type] || x.type, amount: (x.type === 'private_refund' ? '−' : '') + x.amount + ' 🪙 · ' + h5eur(x.amount * f.tokenValueEUR), status: x.type === 'private_refund' ? hmDT('Remboursé', 'Refunded') : hmDT('Payé', 'Paid') }))
  ].sort((p, q) => q.at - p.at);
  return { sales, payouts, commission: sales - payouts, net: sales - payouts, contentEUR, tokensNet, tokensEUR, rows, fin: f };
}
const h5eur = (n) => (Math.round(n * 100) / 100).toLocaleString((typeof LANG !== 'undefined' && LANG === 'fr') ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
function hmDirMoneyBoxes(f){
  const pct = f.sales ? Math.round(f.commission / f.sales * 100) : (100 - (f.fin.creatorContentPct || 60));
  return `<div class="h5-money">
    <div class="h5-mbox"><div class="h5-ml">${h5i('cart', 18)} ${hmDT('Ventes du site', 'Site sales')}</div><b>${h5eur(f.sales)}</b><small>${hmDT('Contenus', 'Content')} ${h5eur(f.contentEUR)} · ${hmDT('Tokens', 'Tokens')} ${h5eur(f.tokensEUR)}</small></div>
    <div class="h5-mbox"><div class="h5-ml">${h5i('user', 18)} ${hmDT('Versements créatrices', 'Creator payouts')}</div><b>${h5eur(f.payouts)}</b><small>${hmDT('Calcul automatique', 'Auto calculated')}</small></div>
    <div class="h5-mbox"><div class="h5-ml">${h5i('pct', 18)} ${hmDT('Commission du site', 'Site commission')}</div><b>${pct}%</b><small>${hmDT('des ventes du site', 'of site sales')}</small></div>
    <div class="h5-mbox"><div class="h5-ml">${h5i('bars', 18)} ${hmDT('Revenu net du site', 'Net site revenue')}</div><b>${h5eur(f.net)}</b><small>${hmDT('Avant frais Segpay', 'Before Segpay fees')}</small></div>
  </div>
  <p class="hd-muted" style="margin:10px 0 0;font-size:11.5px;">${hmDT('Achats de tokens et abonnements par carte : en attente du branchement Segpay.', 'Token purchases and card subscriptions: waiting for Segpay.')} · 1 🪙 = ${hmDEsc(f.fin.tokenValueEUR)} €</p>`;
}
function hmDirPaymentsTable(rows){
  if(!rows.length) return `<p class="hd-muted" style="margin:6px 0;">${hmDT('Aucun paiement sur cette période.', 'No payments in this period.')}</p>`;
  return `<table class="h5-table"><thead><tr><th>${hmDT('Date', 'Date')}</th><th>${hmDT('Membre / Créatrice', 'User / Creator')}</th><th>${hmDT('Type', 'Type')}</th><th>${hmDT('Montant', 'Amount')}</th><th>${hmDT('Statut', 'Status')}</th></tr></thead>
    <tbody>${rows.map(r => `<tr><td>${hmDEsc(hmDirAgo(r.at))}</td><td>${hmDEsc(r.who || '—')}</td><td>${hmDEsc(r.type)}</td><td><b>${hmDEsc(r.amount)}</b></td><td><span class="h5-pill ${/Rembours|Refund/.test(r.status) ? 'h5-medium' : 'h5-minor'}">${hmDEsc(r.status)}</span></td></tr>`).join('')}</tbody></table>`;
}
function hmDirPayments(){
  const el = document.getElementById('hd-content'); if(!el) return;
  hmDir.payPeriod = hmDir.payPeriod || 'month';
  const periods = [['month', 'Ce mois', 'This month'], ['last', 'Mois dernier', 'Last month'], ['all', 'Depuis le début', 'All time']];
  el.innerHTML = `
    <div class="h5-hello"><div style="flex:1;"><h1>${hmDT('Paiements', 'Payments')}</h1><p>${hmDT('Ventes, versements aux créatrices et gains du site.', 'Sales, creator payouts and site earnings.')}</p></div>
      <div class="h5-period">${periods.map(p => `<button type="button" class="hd-btn ${hmDir.payPeriod === p[0] ? 'gold' : ''}" data-p="${p[0]}">${hmDEsc(hmDT(p[1], p[2]))}</button>`).join('')}<button type="button" class="hd-btn" id="h5-pay-refresh">↻</button></div></div>
    <div class="h5-card" style="margin-bottom:12px;"><div id="h5-pay-money"><p class="hd-muted">${hmDT('Calcul…', 'Calculating…')}</p></div></div>
    <div class="h5-card"><div class="h5-card-h">${h5i('clock', 22)}<b>${hmDT('Tous les paiements', 'All payments')}</b><a data-go="settings">${hmDT('Réglages', 'Settings')} ›</a></div><div id="h5-pay-table" class="h5-scroll"></div></div>`;
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { hmDir.payPeriod = b.dataset.p; hmDirPayments(); });
  el.querySelector('#h5-pay-refresh').onclick = () => { hmDir.finCache = null; hmDirPayments(); };
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => hmDirShow(b.dataset.go));
  hmDirFinance(hmDir.payPeriod).then(f => {
    const m = document.getElementById('h5-pay-money'); if(m) m.innerHTML = hmDirMoneyBoxes(f);
    const t = document.getElementById('h5-pay-table'); if(t) t.innerHTML = hmDirPaymentsTable(f.rows.slice(0, 200));
  });
}

/* Compatibilité : l'ancien bouton "Centre des plaintes" ouvre le tableau de bord directeur */
function hmOpenAdminTickets(){ hmOpenDirector('complaints'); }

/* =====================================================================
   12/11/2026 — Design Apple simplifié (même structure, plus lisible)
   + header immobile sur mobile (seule la page défile dessous)
   ===================================================================== */
function hmDirEnsureStyle6(){
  if(document.getElementById('hm-dir-style6')) return;
  const st = document.createElement('style');
  st.id = 'hm-dir-style6';
  /* 12/11/2026 — Design « page Telegram » aux couleurs de HoneymoonCherry :
     cartes plates à fin contour, titres à empattements, une seule échelle de tailles,
     boutons carrés aux coins doux, menu comme le menu du site (animé). */
  st.textContent = `
    /* ===== Tableau de bord exécutif ===== */
    #hm-director .hx-hello{margin:0 0 18px;}
    #hm-director .hx-hello h1{margin:0;font-size:30px;font-weight:700;letter-spacing:-.025em;}
    #hm-director .hx-hello p{margin:4px 0 0;color:var(--hd-muted);font-size:15px;}
    #hm-director .hx-urgent{background:var(--hd-panel);border:1px solid var(--hd-line);border-radius:22px;padding:18px 18px 10px;margin:0 0 18px;
      box-shadow:0 1px 2px rgba(0,0,0,.10), 0 10px 30px rgba(0,0,0,.10);position:relative;overflow:hidden;}
    #hm-director .hx-urgent::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#e5484d,#d97706);}
    #hm-director .hx-urgent-h{display:flex;align-items:center;gap:10px;margin:0 0 8px;}
    #hm-director .hx-urgent-h b{font-size:19px;font-weight:700;letter-spacing:-.01em;}
    #hm-director .hx-urgent-ic{width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(229,72,77,.12);color:#e5484d;}
    #hm-director .hx-badge{background:#e5484d;color:#fff;border-radius:999px;font-size:12px;font-weight:700;min-width:24px;height:24px;padding:0 8px;display:inline-flex;align-items:center;justify-content:center;}
    #hm-director .hx-urgent-h a{margin-left:auto;color:var(--hd-accent);font-weight:600;font-size:14px;cursor:pointer;}
    #hm-director .hx-urgent-list .h5-row{padding:14px 8px;border-top:1px solid var(--hd-line);}
    #hm-director .hx-urgent-list .h5-row:first-child{border-top:none;}
    #hm-director .hx-urgent-list .h5-row::after{content:"›";margin-left:4px;color:var(--hd-muted);font-size:20px;line-height:1;}
    #hm-director .hx-calm{display:flex;align-items:center;gap:10px;padding:14px 4px 12px;color:#22a35a;font-weight:600;font-size:15px;}
    #hm-director .hx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 18px;}
    #hm-director .hx-tile{aspect-ratio:1/1;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:4px;text-align:left;cursor:pointer;
      background:var(--hd-panel);border:1px solid var(--hd-line);border-radius:22px;padding:16px;color:var(--hd-text);position:relative;
      box-shadow:0 1px 2px rgba(0,0,0,.10);transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease;min-width:0;}
    #hm-director .hx-tile:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.18);border-color:color-mix(in srgb, var(--hd-accent) 45%, transparent);}
    #hm-director .hx-tile:active{transform:scale(.98);}
    #hm-director .hx-tile-ic{position:absolute;top:16px;left:16px;width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:var(--hd-hover);color:var(--hd-accent);}
    #hm-director .hx-tile-n{font-size:34px;font-weight:700;letter-spacing:-.03em;line-height:1.05;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    #hm-director .hx-tile-n.sm{font-size:24px;}
    #hm-director .hx-tile-t{font-size:15px;font-weight:600;line-height:1.2;}
    #hm-director .hx-tile-s{font-size:12.5px;color:var(--hd-muted);}
    #hm-director .hx-tile.red .hx-tile-ic{background:rgba(229,72,77,.12);color:#e5484d;}
    #hm-director .hx-tile.red .hx-tile-n{color:#e5484d;}
    @media (min-width:900px){ #hm-director .hx-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;} }
    @media (min-width:1280px){ #hm-director .hx-grid{grid-template-columns:repeat(5,minmax(0,1fr));} }
    @media (max-width:380px){ #hm-director .hx-tile-n{font-size:28px;} #hm-director .hx-tile-n.sm{font-size:19px;} }

    /* ===== Archiver ===== */
    #hm-director .hd-conv-sub{display:flex;align-items:center;gap:6px;}
    #hm-director .hd-arch-btn{margin-left:auto;display:inline-flex;align-items:center;gap:5px;border:none;background:var(--hd-soft);color:var(--hd-muted);
      border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:600;cursor:pointer;flex-shrink:0;}
    #hm-director .hd-arch-btn:hover{color:var(--hd-accent);background:var(--hd-hover);}
    #hm-director .hd-arch-btn svg{width:14px;height:14px;}
    @media (max-width:600px){ #hm-director .hd-arch-btn{padding:6px 8px;} #hm-director .hd-arch-btn span{display:none;} }
    @media (min-width:860px) and (max-width:1499px){ #hm-director .hd-arch-btn span{display:none;} #hm-director .hd-arch-btn{padding:6px 8px;} }

    /* ===== Plus d'espace, lecture simple ===== */
    #hm-director .hd-main-inner > * + *{margin-top:2px;}
    #hm-director .hd-card{margin-bottom:14px;}
    #hm-director .h5-grid{gap:16px;margin-bottom:16px;}
    #hm-director .hd-conv{padding:14px 14px;margin:2px 6px;border-bottom:none;}
    #hm-director .hd-convs{padding:6px 0;}
    #hm-director .h5-table th{border-bottom:1px solid var(--hd-line);padding:10px 10px;text-transform:none;}
    #hm-director .h5-table td{border-bottom:none;padding:14px 10px;}
    #hm-director .h5-table tbody tr:nth-child(odd) td{background:var(--hd-soft);}
    #hm-director .h5-table tbody tr td:first-child{border-radius:10px 0 0 10px;} #hm-director .h5-table tbody tr td:last-child{border-radius:0 10px 10px 0;}
    #hm-director .hd-composer{padding:12px 14px 14px;gap:10px;}
    #hm-director .hd-composer textarea{height:64px;min-height:64px;max-height:220px;border-radius:18px;padding:14px 16px;font-size:15px;border:1px solid var(--hd-line);background:var(--hd-soft);}
    #hm-director textarea, #hm-director input:not([type=checkbox]):not([type=radio]):not(#h5-q):not(#hd-search){font-size:15px;padding:12px 14px;border:1px solid var(--hd-line);background:var(--hd-soft);color:var(--hd-text);}
    #hm-director textarea{min-height:96px;line-height:1.5;}
    #hm-director .hd-composer textarea{min-height:64px;}
    #hm-director textarea:focus, #hm-director input:focus, #hm-director select:focus{outline:none;border-color:var(--hd-accent);box-shadow:0 0 0 3px color-mix(in srgb, var(--hd-accent) 22%, transparent);}
    #hm-director .hd-btn{min-height:42px;box-shadow:0 1px 0 rgba(255,255,255,.06) inset, 0 1px 2px rgba(0,0,0,.18);transition:transform .15s ease, filter .15s ease;}
    #hm-director .hd-btn:active{transform:scale(.97);}
    #hm-director .hd-btn.gold{background:linear-gradient(180deg,#e7c27a,var(--hd-accent));box-shadow:0 1px 0 rgba(255,255,255,.35) inset, 0 6px 16px rgba(214,169,78,.25);}
    #hm-director[data-theme="light"] .hd-btn.gold{background:var(--hd-accent);}
    #hm-director .hd-actions{gap:10px;}
    /* Menu encore plus haut de gamme */
    #hm-director .h5-side{box-shadow:none;}
    @media (max-width:899px){ #hm-director .h5-side.open{box-shadow:0 30px 80px rgba(0,0,0,.45);} }
    #hm-director .h5-group{margin-top:6px;}
    #hm-director .h5-group:first-of-type{margin-top:0;}
    #hm-director .h5-nav.active{box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--hd-accent) 35%, transparent);}
    /* Assistant juridique : colonne plus large */
    @media (min-width:1200px){ #hm-director .hd-inbox{grid-template-columns:270px minmax(0,1fr) 340px;} }
    @media (min-width:1500px){ #hm-director .hd-inbox{grid-template-columns:300px minmax(0,1fr) 420px;} }
    @media (min-width:860px) and (max-width:1199px){ #hm-director .hd-inbox.show-info{grid-template-columns:300px minmax(0,1fr) 380px;} }
    #hm-director .hd-col-info{padding:16px;gap:14px;}
    #hm-director{
      --hd-bg:#141017;--hd-panel:rgba(32,25,38,.78);--hd-panel-solid:#1f1925;--hd-soft:rgba(255,255,255,.045);--hd-text:#f3ede6;--hd-muted:#a99fae;
      --hd-line:rgba(255,255,255,.09);--hd-accent:#d6a94e;--hd-gold:#d6a94e;--hd-ink:#1a1206;--hd-hover:rgba(214,169,78,.08);
      --hd-grad:linear-gradient(90deg,#655a9c 0%,#8a5d92 50%,#b25e7d 100%);
      --hd-f-title:'Fraunces',Georgia,'Times New Roman',serif;--hd-f-text:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;
      --hd-s-page:30px;--hd-s-sec:22px;--hd-s-card:17px;--hd-s-text:15px;--hd-s-info:14px;--hd-s-small:12.5px;
      --hd-r:14px;--hd-r-btn:12px;--hd-gap:16px;
      font-family:var(--hd-f-text);font-size:var(--hd-s-text);-webkit-font-smoothing:antialiased;color:var(--hd-text);
      height:100vh;height:100dvh;overscroll-behavior:none;
      background:
        radial-gradient(900px 520px at 10% -12%, rgba(246,228,200,.08), transparent 64%),
        radial-gradient(760px 640px at 108% 14%, rgba(132,84,196,.26), transparent 62%),
        radial-gradient(900px 760px at 96% 78%, rgba(92,52,150,.22), transparent 66%),
        linear-gradient(180deg,#1a161c 0%,#17131a 45%,#141017 100%) !important;}
    #hm-director[data-theme="light"]{--hd-bg:#f6f3f7;--hd-panel:#ffffff;--hd-panel-solid:#ffffff;--hd-soft:#f3eff5;--hd-text:#231b27;--hd-muted:#6f6575;--hd-line:rgba(35,27,39,.10);
      --hd-accent:#a87b2c;--hd-gold:#a87b2c;--hd-ink:#ffffff;--hd-hover:rgba(168,123,44,.08);background:#f6f3f7 !important;}
    html.hm-dir-open, html.hm-dir-open body{overflow:hidden !important;overscroll-behavior:none;}
    #hm-director .hd-main{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:transparent;}
    #hm-director button, #hm-director input, #hm-director textarea, #hm-director select{font-family:var(--hd-f-text);}

    /* ---------- Titres : une seule échelle ---------- */
    #hm-director .hx-hello h1, #hm-director .h5-hello h1, #hm-director .hd-head h1{font-family:var(--hd-f-title);font-size:var(--hd-s-page);font-weight:600;letter-spacing:-.01em;line-height:1.15;margin:0;}
    #hm-director .hx-hello h1::after, #hm-director .h5-hello h1::after, #hm-director .hd-head h1::after{content:"";display:block;width:84px;height:3px;border-radius:3px;margin-top:12px;background:var(--hd-grad);}
    #hm-director .hx-hello p, #hm-director .h5-hello p, #hm-director .hd-date{font-size:var(--hd-s-text);color:var(--hd-muted);margin-top:10px;}
    #hm-director .hd-head{align-items:flex-end;margin-bottom:22px;}
    #hm-director .hx-hello{margin:0 0 26px;}
    #hm-director .hd-main-inner, #hm-director #hd-content{counter-reset:hsec;}
    #hm-director .hx-sec-title, #hm-director .hx-urgent-h b, #hm-director .h5-card-h b, #hm-director .hd-card > h3{counter-increment:hsec;}
    #hm-director .hx-sec-title::before, #hm-director .hx-urgent-h b::before, #hm-director .h5-card-h b::before, #hm-director .hd-card > h3::before{content:counter(hsec) ". ";}
    #hm-director .hx-sec-title{font-family:var(--hd-f-text);font-size:var(--hd-s-sec);font-weight:600;margin:28px 0 14px;color:var(--hd-text);}
    #hm-director .h5-card-h{margin-bottom:14px;gap:10px;}
    #hm-director .h5-card-h b, #hm-director .hd-card > h3, #hm-director .hx-urgent-h b{font-family:var(--hd-f-text);font-size:var(--hd-s-card);font-weight:600;letter-spacing:0;text-transform:none;color:var(--hd-gold);}
    #hm-director .hd-card > h3{display:flex;align-items:center;gap:8px;margin:0 0 12px;}
    #hm-director .hd-card > h3 svg, #hm-director .h5-card-h > svg{color:var(--hd-gold);}
    #hm-director .h5-card-h a, #hm-director .hx-urgent-h a{font-size:var(--hd-s-info);font-weight:600;color:var(--hd-gold);}
    #hm-director p, #hm-director li{font-size:var(--hd-s-text);line-height:1.6;}
    #hm-director .hd-muted{font-size:var(--hd-s-info);color:var(--hd-muted);}

    /* ---------- Cartes : plates, fin contour ---------- */
    #hm-director .hd-card, #hm-director .h5-card, #hm-director .hx-urgent, #hm-director .hx-tile, #hm-director .h5-kpi, #hm-director .hd-kpi,
    #hm-director .hd-doc, #hm-director .hd-inbox, #hm-director .h5-status{background:var(--hd-panel);border:1px solid var(--hd-line);border-radius:var(--hd-r);box-shadow:none;
      -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);}
    #hm-director .hd-card, #hm-director .h5-card{padding:22px;margin-bottom:var(--hd-gap);}
    #hm-director .h5-grid{gap:var(--hd-gap);margin-bottom:var(--hd-gap);}
    #hm-director .hx-urgent{padding:22px 22px 12px;margin:0 0 6px;}
    #hm-director .hx-urgent::before{display:none;}
    #hm-director .hx-urgent-h{margin:0 0 10px;}
    #hm-director .hx-urgent-ic{width:34px;height:34px;border-radius:10px;}
    #hm-director .hx-badge{border-radius:8px;}
    #hm-director .h5-row{padding:14px 6px;border-top:1px solid var(--hd-line);border-radius:0 !important;}
    #hm-director .h5-row:hover{background:var(--hd-hover);}
    #hm-director .h5-row .h5-mid b{font-size:var(--hd-s-text);font-weight:600;}
    #hm-director .h5-row .h5-mid span, #hm-director .h5-time{font-size:var(--hd-s-info);color:var(--hd-muted);}
    #hm-director .h5-ava{border-radius:10px;}
    #hm-director .hx-calm{font-size:var(--hd-s-text);}
    /* Étiquettes rectangulaires (comme « Free / Subscription / Premium ») */
    #hm-director .h5-pill, #hm-director .hd-tag, #hm-director .hd-chip[style*="cursor:default"]{border-radius:6px !important;padding:4px 10px;font-size:var(--hd-s-small);font-weight:600;letter-spacing:.01em;}
    #hm-director .h5-urgent{background:rgba(192,74,107,.18);color:#f08aa6;} #hm-director .h5-medium{background:rgba(217,151,6,.15);color:#f0b54a;} #hm-director .h5-minor{background:rgba(140,128,180,.16);color:#b9aee0;}
    /* Cartes carrées */
    #hm-director .hx-grid{gap:var(--hd-gap);margin-bottom:var(--hd-gap);}
    #hm-director .hx-tile{padding:18px;border-radius:var(--hd-r);transition:border-color .2s ease, transform .2s ease;}
    #hm-director .hx-tile:hover{transform:translateY(-2px);box-shadow:none;border-color:color-mix(in srgb, var(--hd-gold) 55%, transparent);}
    #hm-director .hx-tile-ic{border-radius:10px;top:18px;left:18px;}
    #hm-director .hx-tile-n{font-family:var(--hd-f-text);font-size:32px;font-weight:700;}
    #hm-director .hx-tile-n.sm{font-size:22px;}
    #hm-director .hx-tile-t{font-size:var(--hd-s-text);font-weight:600;color:var(--hd-gold);}
    #hm-director .hx-tile-s{font-size:var(--hd-s-small);}
    #hm-director .h5-kpi b, #hm-director .hd-kpi b{font-family:var(--hd-f-text);font-size:28px;font-weight:700;}
    #hm-director .h5-kpi span span, #hm-director .hd-kpi span{font-size:var(--hd-s-small);text-transform:none;letter-spacing:0;color:var(--hd-muted);}
    #hm-director .hd-doc{padding:18px;gap:14px;color:var(--hd-text);}
    #hm-director .hd-doc b{font-size:var(--hd-s-card);font-weight:600;color:var(--hd-gold);}
    #hm-director .hd-doc span{font-size:var(--hd-s-info);color:var(--hd-muted);}
    #hm-director .hd-doc .hd-ic, #hm-director .h5-kpi .h5-ic{border-radius:10px;}
    #hm-director .h5-sc, #hm-director .h5-mbox, #hm-director .h5-cat, #hm-director .h5-urg-tab{border:1px solid var(--hd-line);background:var(--hd-soft);border-radius:var(--hd-r-btn);}
    #hm-director .h5-mbox b{font-size:24px;}
    #hm-director .h5-cat.on, #hm-director .h5-urg-tab.on{border-color:var(--hd-gold);background:var(--hd-hover);color:var(--hd-text);box-shadow:none;}
    #hm-director .hd-list-row{border:1px solid var(--hd-line);background:var(--hd-soft);border-radius:var(--hd-r-btn);padding:14px;}

    /* ---------- Boutons : carrés aux coins doux ---------- */
    #hm-director .hd-btn, #hm-director .hd-chip, #hm-director .h5-period button, #hm-director .hd-actions .hd-btn, #hm-director .h5-sc{border-radius:var(--hd-r-btn) !important;}
    #hm-director .hd-btn{min-height:46px;padding:11px 18px;font-size:var(--hd-s-text);font-weight:600;border:1px solid var(--hd-line);background:rgba(20,15,24,.55);color:var(--hd-text);box-shadow:none;
      transition:transform .15s ease, border-color .15s ease, filter .15s ease;justify-content:center;}
    #hm-director .hd-btn:hover{border-color:color-mix(in srgb, var(--hd-gold) 50%, transparent);}
    #hm-director .hd-btn:active{transform:scale(.98);}
    #hm-director .hd-btn.gold, #hm-director .lg-apply{background:var(--hd-grad) !important;color:#fff !important;border:none !important;
      box-shadow:0 0 0 2px var(--hd-bg), 0 0 0 3.5px var(--hd-gold) !important;}
    #hm-director .hd-btn.red{background:rgba(192,74,107,.12);border-color:rgba(192,74,107,.45);color:#f08aa6;}
    #hm-director .hd-btn.red.fill{background:#b24a6b;border-color:#b24a6b;color:#fff;}
    #hm-director .hd-chip{min-height:38px;padding:8px 14px;font-size:var(--hd-s-info);font-weight:600;border:1px solid var(--hd-line);background:rgba(20,15,24,.55);color:var(--hd-text);}
    #hm-director .hd-chip.active{background:var(--hd-grad);border-color:transparent;color:#fff;}
    #hm-director .hd-actions{gap:10px;}
    #hm-director .hd-send{border-radius:var(--hd-r-btn);background:var(--hd-grad);color:#fff;box-shadow:none;}
    #hm-director .hd-arch-btn{border-radius:8px;border:1px solid var(--hd-line);background:transparent;}
    #hm-director .h5-iconbtn{border-radius:var(--hd-r-btn);border:1px solid var(--hd-line);background:rgba(20,15,24,.55);width:42px;height:42px;}

    /* ---------- Champs (comme le formulaire de la page Telegram) ---------- */
    #hm-director label{font-size:var(--hd-s-info);color:var(--hd-muted);}
    #hm-director textarea, #hm-director input:not([type=checkbox]):not([type=radio]):not(#h5-q):not(#hd-search), #hm-director select{
      font-size:var(--hd-s-text);padding:13px 15px;border:1px solid var(--hd-line);background:rgba(14,10,17,.6);color:var(--hd-text);border-radius:var(--hd-r-btn);}
    #hm-director textarea{min-height:110px;line-height:1.55;}
    #hm-director .hd-composer{padding:14px;gap:10px;}
    #hm-director .hd-composer textarea{min-height:64px;height:64px;max-height:220px;}
    #hm-director textarea:focus, #hm-director input:focus, #hm-director select:focus{outline:none;border-color:var(--hd-gold);box-shadow:0 0 0 3px color-mix(in srgb, var(--hd-gold) 20%, transparent);}
    #hm-director .h5-search, #hm-director .hd-search{border-radius:var(--hd-r-btn);border:1px solid var(--hd-line);background:rgba(14,10,17,.6);height:44px;}
    #hm-director .h5-search input, #hm-director .hd-search input{font-size:var(--hd-s-text);}

    /* ---------- Tableaux ---------- */
    #hm-director .h5-table{font-size:var(--hd-s-info);border-collapse:separate;border-spacing:0 6px;}
    #hm-director .h5-table th{font-size:var(--hd-s-small);font-weight:600;color:var(--hd-muted);text-transform:none;border-bottom:none;padding:6px 12px;}
    #hm-director .h5-table td{padding:14px 12px;border-bottom:none;background:var(--hd-soft);}
    #hm-director .h5-table tbody tr td:first-child{border-radius:10px 0 0 10px;} #hm-director .h5-table tbody tr td:last-child{border-radius:0 10px 10px 0;}

    /* ---------- Plaintes / messagerie ---------- */
    #hm-director .hd-inbox{background:var(--hd-panel);}
    #hm-director .hd-conv{border-radius:var(--hd-r-btn);margin:3px 8px;padding:14px;border-bottom:none;}
    #hm-director .hd-conv.active{background:var(--hd-hover);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--hd-gold) 40%, transparent);}
    #hm-director .hd-conv-name{font-size:var(--hd-s-text);font-weight:600;}
    #hm-director .hd-conv-sub, #hm-director .hd-conv-time{font-size:var(--hd-s-small);}
    #hm-director .hd-av{border-radius:10px;}
    #hm-director .hd-b{font-size:var(--hd-s-text);border-radius:14px;}
    #hm-director .hd-b.out{background:var(--hd-grad);color:#fff;}
    #hm-director .hd-col-info{padding:16px;gap:var(--hd-gap);}
    #hm-director .hd-conv .hd-tag{font-size:10.5px;padding:2px 7px;border-radius:5px !important;}
    #hm-director .hd-conv-tags{gap:4px;}

    /* ---------- Barre du haut ---------- */
    #hm-director .h5-top{min-height:66px;padding:10px 16px;gap:10px;background:rgba(20,15,24,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-bottom:1px solid var(--hd-line);flex-shrink:0;}
    #hm-director[data-theme="light"] .h5-top{background:rgba(255,255,255,.85);}
    #hm-director .h5-burger{width:auto;height:44px;padding:0 14px 0 6px;gap:9px;border-radius:var(--hd-r-btn);border:1px solid var(--hd-line);background:rgba(20,15,24,.55);font-size:var(--hd-s-text);font-weight:600;color:var(--hd-text);}
    #hm-director .h5-burger-ico{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#1a1206;background:linear-gradient(135deg,#f1d79a,#d6a94e 60%,#c0923c);}
    #hm-director .h5-results{border-radius:var(--hd-r);border:1px solid var(--hd-line);background:var(--hd-panel-solid);}

    /* ---------- Menu : comme le menu du site, animé ---------- */
    #hm-director .h5-side{background:linear-gradient(180deg,#1b161f 0%,#151118 100%);border-right:1px solid var(--hd-line);padding:22px 14px 16px;gap:2px;width:300px;
      transition:transform .38s cubic-bezier(.2,.8,.2,1), box-shadow .38s ease;}
    #hm-director[data-theme="light"] .h5-side{background:#fff;}
    #hm-director .h5-brand-logo{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:0 10px 18px;margin-bottom:8px;border-bottom:1px solid var(--hd-line);}
    #hm-director .h5-brand-logo img{display:block;height:52px;width:auto;}
    #hm-director .h5-brand-logo span{font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--hd-muted);}
    #hm-director .h5-group{font-size:11px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--hd-gold);padding:16px 12px 8px;}
    #hm-director .h5-nav{position:relative;gap:14px;padding:11px 12px;border-radius:var(--hd-r-btn);font-size:16px;font-weight:500;color:var(--hd-text);min-height:46px;
      transition:background .2s ease, color .2s ease, padding-left .2s ease;}
    #hm-director .h5-nav .h5-ico-tile{width:auto;height:auto;background:none !important;color:var(--hd-gold) !important;border-radius:0;}
    #hm-director .h5-nav .h5-ico-tile svg{width:20px;height:20px;stroke-width:1.6;}
    #hm-director .h5-nav .h5-chev{display:none;}
    #hm-director .h5-nav .h5-n{margin-left:auto;border-radius:7px;}
    #hm-director .h5-nav:hover{background:var(--hd-hover);padding-left:16px;}
    #hm-director .h5-nav.active{background:var(--hd-hover);color:var(--hd-text);font-weight:600;box-shadow:none;}
    #hm-director .h5-nav.active::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:3px;background:var(--hd-gold);}
    #hm-director .h5-veil{background:rgba(8,6,10,.5);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transition:opacity .3s ease;}
    @keyframes hmDirNavIn{from{opacity:0;transform:translateX(-14px);}to{opacity:1;transform:none;}}
    @media (max-width:899px){
      #hm-director .h5-side{border-radius:0 18px 18px 0;}
      #hm-director .h5-side.open{box-shadow:0 30px 80px rgba(0,0,0,.5);}
      #hm-director .h5-side.open > *{animation:hmDirNavIn .42s cubic-bezier(.2,.8,.2,1) both;}
      ${Array.from({ length: 20 }, (_, i) => `#hm-director .h5-side.open > *:nth-child(${i + 1}){animation-delay:${(0.03 * i).toFixed(2)}s;}`).join('\n      ')}
    }

    /* ---------- Mises en page ---------- */
    #hm-director .hd-main{padding:24px 18px 70px;}
    @media (min-width:900px){
      #hm-director .h5-shell{grid-template-columns:290px minmax(0,1fr);}
      #hm-director .h5-side{width:auto;}
      #hm-director .h5-top{padding:12px 28px;}
      #hm-director .hd-main{padding:34px 38px 80px;}
      #hm-director .hd-main-inner{max-width:1180px;margin:0 auto;}
    }
    @media (max-width:420px){
      #hm-director{--hd-s-page:26px;--hd-s-sec:20px;}
      #hm-director .h5-burger{padding:0 6px;}
      #hm-director .h5-burger-word{display:none;}
    }
    @media (prefers-reduced-motion:reduce){ #hm-director .h5-side.open > *{animation:none !important;} }

    /* =====================================================================
       12/11/2026 (v2) — Format de la page Telegram : tout carré (4 px), même format,
       même taille, effet brillance sur les cartes, boutons en dégradé bleu → violet,
       aucune animation (menu compris).
       ===================================================================== */
    #hm-director{--hd-grad:linear-gradient(90deg,#4f63c4 0%,#6a59c8 50%,#8a4fc6 100%);--hd-r:4px;--hd-r-btn:4px;}
    /* Aucune animation */
    #hm-director *, #hm-director *::before, #hm-director *::after{transition:none !important;animation:none !important;}
    #hm-director .hx-tile:hover, #hm-director .hd-btn:active, #hm-director .hx-tile:active, #hm-director .h5-kpi:hover{transform:none !important;}
    /* Tout carré */
    #hm-director .hd-card, #hm-director .h5-card, #hm-director .hx-urgent, #hm-director .hx-tile, #hm-director .h5-kpi, #hm-director .hd-kpi, #hm-director .hd-doc,
    #hm-director .hd-inbox, #hm-director .h5-status, #hm-director .hd-list-row, #hm-director .hd-conv, #hm-director .h5-sc, #hm-director .h5-mbox, #hm-director .h5-cat,
    #hm-director .h5-urg-tab, #hm-director .h5-results, #hm-director .hd-modal-box, #hm-director .h5-side, #hm-director .h5-nav,
    #hm-director .hd-btn, #hm-director .hd-chip, #hm-director .h5-burger, #hm-director .h5-burger-ico, #hm-director .h5-iconbtn, #hm-director .hd-send, #hm-director .hd-arch-btn,
    #hm-director .h5-search, #hm-director .hd-search, #hm-director input, #hm-director textarea, #hm-director select, #hm-director .hd-b, #hm-director .hd-sys,
    #hm-director .hx-tile-ic, #hm-director .hx-urgent-ic, #hm-director .h5-ava, #hm-director .hd-av, #hm-director .h5-ic, #hm-director .hd-ic, #hm-director .h5-me .h5-av,
    #hm-director .lg-wrap, #hm-director .lg-glance, #hm-director .lg-tabs, #hm-director .lg-tab, #hm-director .lg-block, #hm-director .lg-act, #hm-director .lg-apply,
    #hm-director .lg-copy, #hm-director .lg-arrow, #hm-director .lg-in, #hm-director .hd-quick button, #hm-director .h5-table td{border-radius:4px !important;}
    #hm-director .h5-pill, #hm-director .hd-tag, #hm-director .h5-n, #hm-director .hx-badge, #hm-director .lg-pill{border-radius:2px !important;}
    #hm-director .h5-side{border-radius:0 !important;}
    /* Effet brillance (fixe) */
    #hm-director .hd-card, #hm-director .h5-card, #hm-director .hx-urgent, #hm-director .hx-tile, #hm-director .h5-kpi, #hm-director .hd-kpi, #hm-director .hd-doc,
    #hm-director .hd-inbox, #hm-director .h5-status, #hm-director .lg-wrap{
      background-color:var(--hd-panel) !important;
      background-image:linear-gradient(125deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.035) 22%, rgba(255,255,255,0) 46%, rgba(255,255,255,0) 72%, rgba(255,255,255,.04) 100%) !important;
      box-shadow:inset 0 1px 0 rgba(255,255,255,.14) !important;}
    #hm-director[data-theme="light"] .hd-card, #hm-director[data-theme="light"] .h5-card, #hm-director[data-theme="light"] .hx-urgent, #hm-director[data-theme="light"] .hx-tile,
    #hm-director[data-theme="light"] .hd-doc, #hm-director[data-theme="light"] .hd-inbox{background-image:linear-gradient(125deg, rgba(120,100,180,.06) 0%, rgba(255,255,255,0) 46%) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;}
    /* Même format, même taille */
    #hm-director .hd-card, #hm-director .h5-card, #hm-director .hx-urgent{padding:24px !important;margin-bottom:16px;}
    #hm-director .hx-tile{padding:24px !important;}
    #hm-director .hx-tile-ic{top:24px;left:24px;}
    #hm-director .h5-grid, #hm-director .hx-grid, #hm-director .hd-docs, #hm-director .h5-kpis, #hm-director .h5-shortcuts, #hm-director .h5-money{gap:16px !important;grid-auto-rows:1fr;align-items:stretch;}
    #hm-director .hx-tile-t, #hm-director .hd-doc b, #hm-director .h5-card-h b, #hm-director .hd-card > h3, #hm-director .hx-urgent-h b, #hm-director .h5-mbox .h5-ml, #hm-director .h5-sc{font-size:17px !important;font-weight:600 !important;}
    #hm-director .hx-tile-s, #hm-director .hd-doc span, #hm-director .h5-row .h5-mid span, #hm-director .h5-time, #hm-director .hd-muted, #hm-director .h5-mbox small{font-size:14px !important;}
    #hm-director .hx-tile-n, #hm-director .h5-mbox b, #hm-director .h5-kpi b, #hm-director .hd-kpi b{font-size:30px !important;font-weight:700 !important;}
    #hm-director .hx-tile-n.sm{font-size:22px !important;}
    #hm-director .hd-btn, #hm-director .hd-chip, #hm-director .lg-act, #hm-director .lg-apply{min-height:46px !important;font-size:15px !important;font-weight:500 !important;}
    /* Boutons : dégradé bleu → violet */
    #hm-director .hd-btn.gold, #hm-director .lg-apply, #hm-director .lg-act.best, #hm-director .hd-chip.active, #hm-director .hd-send, #hm-director .lg-tab.on{
      background:var(--hd-grad) !important;color:#fff !important;border:none !important;box-shadow:none !important;}
    #hm-director .hd-btn:not(.gold):not(.red){background:transparent !important;border:1px solid rgba(255,255,255,.14) !important;color:var(--hd-text) !important;}
    #hm-director .hd-btn:hover{filter:brightness(1.08);}
    #hm-director .hd-b.out{background:var(--hd-grad) !important;}
    #hm-director .h5-burger-ico{background:var(--hd-grad) !important;color:#fff !important;}
    #hm-director .hx-hello h1::after, #hm-director .h5-hello h1::after, #hm-director .hd-head h1::after{width:64px;height:2px;border-radius:0;background:var(--hd-grad);}
    /* Menu : style Apple simple, sans animation */
    #hm-director .h5-nav:hover{padding-left:12px !important;background:rgba(255,255,255,.05);}
    #hm-director .h5-nav.active{background:rgba(255,255,255,.08) !important;}
    #hm-director .h5-nav.active::before{display:none;}
    #hm-director .h5-nav.active .h5-ico-tile{color:var(--hd-text) !important;}
    #hm-director .h5-group{border-top:1px solid var(--hd-line);margin-top:10px;padding-top:16px;}
    #hm-director .h5-brand-logo + .h5-group{border-top:none;margin-top:0;padding-top:8px;}

    /* =====================================================================
       12/11/2026 (v3) — Rien ne déborde, rien ne se chevauche, navigation fluide
       ===================================================================== */
    /* Navigation fluide (douce, sans effet qui saute) */
    #hm-director .hd-btn, #hm-director .hd-chip, #hm-director .h5-nav, #hm-director .hx-tile, #hm-director .hd-conv, #hm-director .h5-row,
    #hm-director .tk-filter, #hm-director .hm-am-row, #hm-director .hm-am-arch, #hm-director .lg-tab, #hm-director .lg-act, #hm-director .h5-iconbtn,
    #hm-director input, #hm-director textarea, #hm-director select{transition:background-color .2s ease, border-color .2s ease, color .2s ease, filter .2s ease !important;}
    #hm-director .h5-side{transition:transform .32s cubic-bezier(.25,.8,.25,1) !important;}
    #hm-director .h5-veil{transition:opacity .25s ease !important;}
    #hm-director .hd-main{scroll-behavior:smooth;}
    @keyframes hmDirFade{from{opacity:0;}to{opacity:1;}}
    #hm-director #hd-content.hd-fade{animation:hmDirFade .2s ease both !important;}
    @media (prefers-reduced-motion:reduce){ #hm-director #hd-content.hd-fade{animation:none !important;} #hm-director .h5-side{transition:none !important;} }

    /* Rien ne déborde */
    #hm-director, #hm-director *{box-sizing:border-box;}
    #hm-director .hd-main-inner, #hm-director #hd-content, #hm-director .hd-card, #hm-director .h5-card, #hm-director .hd-col, #hm-director .hd-col-info > *{min-width:0;max-width:100%;}
    #hm-director .hd-col-info .hd-card{width:100%;margin-left:0;margin-right:0;}
    #hm-director .hd-card select, #hm-director .hd-card input:not([type=checkbox]):not([type=radio]), #hm-director .hd-card textarea{width:100% !important;max-width:100%;}
    #hm-director .hd-btn{white-space:normal;text-align:center;line-height:1.25;max-width:100%;}
    #hm-director select, #hm-director textarea{border-radius:4px !important;}
    #hm-director .hd-actions{grid-template-columns:repeat(2,minmax(0,1fr));}
    #hm-director .hd-actions .hd-btn{width:100%;padding:10px 8px !important;font-size:14px !important;}
    #hm-director p, #hm-director b, #hm-director span, #hm-director h1, #hm-director h2, #hm-director h3, #hm-director td{overflow-wrap:anywhere;}
    #hm-director .h5-table td, #hm-director .h5-table th{overflow-wrap:normal;}
    #hm-director .hd-inbox{max-width:100%;}

    /* Cartes carrées : icône en haut, chiffre et textes dessous — jamais l'un sur l'autre */
    #hm-director .hx-tile{display:flex !important;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:12px;aspect-ratio:1/1;min-height:0;overflow:hidden;}
    #hm-director .hx-tile-ic{position:static !important;flex-shrink:0;}
    #hm-director .hx-tile-body{display:flex;flex-direction:column;gap:3px;min-width:0;max-width:100%;}
    #hm-director .hx-tile-t{display:block;line-height:1.25;}
    @media (max-width:600px){
      #hm-director .hx-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:12px !important;}
      #hm-director .hx-tile{padding:16px !important;gap:8px;}
      #hm-director .hx-tile-ic{width:36px;height:36px;}
      #hm-director .hx-tile-n{font-size:26px !important;}
      #hm-director .hx-tile-n.sm{font-size:19px !important;}
      #hm-director .hx-tile-t{font-size:15px !important;}
      #hm-director .hx-tile-s{font-size:12.5px !important;}
    }
    @media (max-width:360px){ #hm-director .hx-tile{aspect-ratio:auto;min-height:150px;} }

    /* À l'amiable (liste dans le dashboard) : tout carré, filtre actif bleu → violet */
    #hm-director .tk-filters{gap:8px;}
    #hm-director .tk-filter{border-radius:4px !important;min-height:40px;padding:8px 14px;font-size:14px;font-weight:500;border:1px solid rgba(255,255,255,.14);background:transparent;color:var(--hd-text);}
    #hm-director .tk-filter.active{background:var(--hd-grad) !important;border-color:transparent !important;color:#fff !important;}
    #hm-director .hm-am-row{border-radius:4px !important;border-left-width:3px;padding:14px;gap:10px;flex-wrap:wrap;}
    #hm-director .hm-am-row .r-main{min-width:140px;}
    #hm-director .hm-am-chip{border-radius:2px !important;}
    #hm-director .hm-am-arch{border-radius:4px !important;border:1px solid rgba(255,255,255,.14);background:transparent;padding:7px 12px;font-size:13px;font-weight:500;}
    #hm-director .hm-am-arch:hover{background:var(--hd-grad);color:#fff;border-color:transparent;}
    #hm-director .hm-tk .tk-sub{font-size:15px;}
  `;
  document.head.appendChild(st);
}
