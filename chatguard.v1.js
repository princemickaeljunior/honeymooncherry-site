/* =====================================================================
   CHATGUARD — filtre intelligent commun à TOUS les chats HoneymoonCherry
   (chat public du live, DM du live, chat du show privé, messagerie,
   commentaires). Même règle pour tout le monde : créatrices, clients, membres.

   hmGuardCheck(text) → { level: 'ok' | 'suspect' | 'block', reason, note }
     - ok      : message envoyé normalement
     - suspect : envoyé, avec un petit conseil discret (note)
     - block   : NON envoyé, explication courte et neutre (note)

   Étapes : 1) normalisation (accents, faux caractères Unicode, emojis
   chiffres, lettres répétées, leet "s4l0pe"), 2) détection coordonnées
   (téléphone même écrit en lettres ou espacé, e-mail, liens, réseaux),
   3) insultes / menaces / haine, 4) spam (répétitions, flood).
   ===================================================================== */
(function(){
  // ---------- 1. Normalisation ----------
  // Caractères qui imitent des lettres latines (cyrillique, grec…)
  const HOMO = {
    'а':'a','в':'b','е':'e','ё':'e','к':'k','м':'m','н':'h','о':'o','р':'p','с':'c','т':'t','у':'y','х':'x','і':'i','ї':'i','ј':'j','ѕ':'s','ԁ':'d','ɡ':'g','ӏ':'l',
    'α':'a','β':'b','ε':'e','η':'n','ι':'i','κ':'k','ν':'v','ο':'o','ρ':'p','τ':'t','υ':'u','χ':'x','ω':'w','ς':'s','σ':'s','μ':'u',
    'ß':'ss','æ':'ae','œ':'oe','ø':'o','ł':'l','đ':'d','ð':'d','þ':'p','ı':'i'
  };
  const LEET = { '0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','!':'i','€':'e','|':'i','9':'g' };

  function baseNorm(text){
    let s = String(text || '');
    s = s.replace(/[️⃣​-‏⁠﻿­]/g, ''); // keycaps 1️⃣, caractères invisibles
    s = s.normalize('NFKD').replace(/[̀-ͯ]/g, ''); // ①→1, ａ→a, accents
    s = s.toLowerCase();
    s = s.replace(/[\s\S]/g, ch => HOMO[ch] || ch);
    return s;
  }
  // Version "mots" : leet décodé, lettres répétées réduites, ponctuation → espace
  function wordNorm(s){
    let w = s.replace(/[0134578@$!€|9]/g, ch => LEET[ch] || ch);
    w = w.replace(/([a-z])\1{2,}/g, '$1$1');           // "connnnard" → "connard"
    w = w.replace(/[^a-z\s]/g, ' ');
    // lettres isolées séparées ("c o n n a r d", "c.o.n.n.a.r.d") → recollées
    w = w.replace(/\b(?:[a-z]\s+){3,}[a-z]\b/g, m => m.replace(/\s+/g, ''));
    return ' ' + w.replace(/\s+/g, ' ').trim() + ' ';
  }
  // Version compacte : uniquement les lettres (pour les mots longs écrits en morceaux)
  function compactNorm(s){
    return s.replace(/[0134578@$!€|9]/g, ch => LEET[ch] || ch).replace(/[^a-z]/g, '').replace(/([a-z])\1+/g, '$1');
  }

  // ---------- 2a. Téléphone (chiffres, lettres, emojis, espacés) ----------
  const UNITS = { zero:0, un:1, une:1, deux:2, trois:3, quatre:4, cinq:5, six:6, sept:7, huit:8, neuf:9,
    dix:10, onze:11, douze:12, treize:13, quatorze:14, quinze:15, seize:16,
    one:1, two:2, three:3, four:4, five:5, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12,
    thirteen:13, fourteen:14, fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19, oh:0 };
  const TENS = { vingt:20, trente:30, quarante:40, cinquante:50, soixante:60, septante:70, huitante:80, octante:80, nonante:90,
    twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90 };
  function numberWordsToDigits(s){
    // "quatre-vingt-dix" etc.
    s = s.replace(/quatre[\s-]*vingts?/g, ' huitante ');
    s = s.replace(/soixante[\s-]*(et[\s-]*)?(dix|onze|douze|treize|quatorze|quinze|seize)/g, (m, et, u) => ' ' + (60 + UNITS[u]) + ' ');
    s = s.replace(/huitante[\s-]*(et[\s-]*)?(dix|onze|douze|treize|quatorze|quinze|seize)/g, (m, et, u) => ' ' + (80 + UNITS[u]) + ' ');
    s = s.replace(/dix[\s-]*(sept|huit|neuf)/g, (m, u) => ' ' + (10 + UNITS[u]) + ' ');
    const tens = Object.keys(TENS).join('|'), units = Object.keys(UNITS).join('|');
    s = s.replace(new RegExp('\\b(' + tens + ')[\\s-]*(?:et[\\s-]*)?(' + units + ')\\b', 'g'), (m, t, u) => {
      const v = UNITS[u]; return (v >= 1 && v <= 9) ? ' ' + (TENS[t] + v) + ' ' : m;
    });
    s = s.replace(new RegExp('\\b(' + tens + ')\\b', 'g'), (m, t) => ' ' + TENS[t] + ' ');
    s = s.replace(new RegExp('\\b(' + units + ')\\b', 'g'), (m, u) => ' ' + UNITS[u] + ' ');
    return s;
  }
  // Plus longue suite de chiffres, séparateurs non-lettres tolérés entre eux
  function longestDigitRun(s){
    // o / l / i isolés entre chiffres → 0 / 1
    s = s.replace(/(\d[\s.\-_/,*]*)[o](?=[\s.\-_/,*]*\d)/g, '$10').replace(/(\d[\s.\-_/,*]*)[li](?=[\s.\-_/,*]*\d)/g, '$11');
    let best = 0, cur = 0, gap = 0;
    for(const ch of s){
      if(/\d/.test(ch)){ cur++; gap = 0; if(cur > best) best = cur; }
      else if(/[a-z]/.test(ch)){ cur = 0; gap = 0; }
      else { gap++; if(gap > 4){ cur = 0; gap = 0; } }
    }
    return best;
  }

  // ---------- 2b. E-mails / liens / réseaux ----------
  const ALLOWED_DOMAINS = /honeymooncherry\.com/g;
  const TLD = '(com|fr|net|org|io|xyz|ly|gg|ru|uk|eu|biz)';
  const MAIL_PROVIDERS = /(gmail|hotmail|yahoo|outlook|icloud|protonmail|proton|gmx|laposte|orange|wanadoo|sfr|aol|yandex|mailru)/;
  const SOCIAL_LONG = /(snapchat|instagram|whatsapp|telegram|onlyfans|fansly|tiktok|facebook|messenger|twitter|discord|skype|wechat|viber|threema|kik|mym|linktree|linktr|reddit|pornhub|chaturbate|stripchat|manyvids|cashapp|paypal|revolut|lydia|venmo|wise)/;
  const SOCIAL_SHORT = /\b(snap|snapp|insta|ig|wtsp|whats|watsap|watsapp|whatsap|tg|tlg|telegrame|telegra|fb|onlyfan|tiktk|skyp)\b/;
  const CONTACT_INTENT = /\b(ajoute|ajoutez|add|ecris|ecrit|ecrivez|write|contacte|contact|joins|rejoins|rejoin|appelle|appel|call|texte|text|sms|envoie|send|dm|mp|follow|retrouve|find|cherche|search|numero|num|tel|telephone|phone|number|portable|mobile|mail|email|adresse|address|pseudo|identifiant|handle|account|lien|link|viens|venez|come|passe|passes)\b/;
  const OFF_PLATFORM = /\b(ailleurs|en dehors|hors du site|hors site|outside|off site|offsite|autre site|autre appli|autre application|en vrai|irl|rencontrer|rencontre|meet|se voir|on se voit|rdv|rendez vous)\b/;

  // ---------- 3. Insultes / menaces / haine ----------
  // Mots entiers (après normalisation "mots")
  const INSULT_WORDS = [
    'connard','connasse','conasse','salope','salaud','pute','putes','pétasse','petasse','grognasse','pouffiasse','poufiasse','enculé','encule','enculee','encules',
    'batard','batards','fdp','ntm','nique ta mere','niquetamere','ta mere la pute','fils de pute','fils de chien','sale chien','sale chienne',
    'abruti','abrutie','debile mental','mongolien','attarde','attardee','tocard','tocarde','bouffon','bouffonne','cretin','cretine',
    'ta gueule','ferme ta gueule','ftg','va te faire foutre','va te faire enculer','vtff','gros porc','grosse truie','sac a merde','merdeux','merdeuse',
    'pd','pede','tapette','tarlouze','gouine','travelo',
    'negre','negro','bougnoule','bicot','youpin','youtre','chinetoque','bamboula','sale arabe','sale noir','sale juif','sale blanc','sale race','sous race',
    'fuck you','fuck off','fucking bitch','bitch','asshole','cunt','whore','slut','retarded','faggot','fag','dyke','tranny',
    'nigger','nigga','niggas','spic','chink','kike','wetback','dumb whore','stupid bitch','motherfucker','son of a bitch','piece of shit'
  ];
  // Mots longs détectables même découpés ("c o n n a r d", "c-o-n-n-a-r-d") via la version compacte
  const INSULT_COMPACT = ['connard','connasse','salope','enculer','encule','batard','filsdepute','niquetamere','tagueule','fermetagueule','vatefairefoutre','vatefaireenculer','bougnoule','youpin','faggot','motherfucker','pouffiasse','petasse','tarlouze','chinetoque'];
  const THREATS = [
    'je vais te tuer','je vais te buter','je vais te crever','je vais te defoncer la gueule','je vais te frapper','je vais te taper','je vais te casser',
    'je vais te retrouver','je vais te trouver','je sais ou tu habites','je sais ou tu vis','je connais ton adresse','donne ton adresse','ton adresse',
    'tu vas mourir','tu vas crever','creve sale','va mourir','va crever','suicide toi','tue toi','pends toi','jette toi',
    'kill yourself','kys','i will kill you','ill kill you','i will find you','ill find you','i know where you live','you will die','go die','die bitch',
    'je vais te violer','je vais la violer','viol','rape you','i will rape'
  ];
  const THREATS_COMPACT = ['jevaistetuer','jevaistebuter','jesaisoutuhabites','suicidetoi','tuetoi','killyourself','iwillkillyou','iknowwhereyoulive'];

  function hasPhrase(words, list){
    for(const p of list){ if(words.indexOf(' ' + p + ' ') !== -1) return p; }
    return null;
  }
  function hasCompact(compact, list){
    for(const p of list){ if(compact.indexOf(p.replace(/([a-z])\1+/g, '$1')) !== -1) return p; }
    return null;
  }

  // ---------- 4. Spam (par personne, dans cette page) ----------
  const recent = [];
  function spamCheck(raw){
    const now = Date.now();
    const key = baseNorm(raw).replace(/[^a-z0-9]/g, '');
    while(recent.length && now - recent[0].t > 60000) recent.shift();
    const last10s = recent.filter(r => now - r.t < 10000).length;
    const same = recent.filter(r => r.k === key && key.length > 0 && now - r.t < 30000).length;
    recent.push({ t: now, k: key });
    if(same >= 2) return 'repeat';
    if(last10s >= 6) return 'flood';
    if(/(.)\1{14,}/.test(raw)) return 'chars';
    const letters = raw.replace(/[^A-Za-zÀ-ÿ]/g, '');
    if(letters.length > 30 && letters === letters.toUpperCase()) return 'caps';
    return null;
  }

  const NOTES = {
    contact: () => tr('Ce message ne peut pas être envoyé ici. Merci de garder les coordonnées personnelles sur Honeymoon. 🍒', 'This message can’t be sent here. Please keep personal contact details on Honeymoon. 🍒'),
    link: () => tr('Les liens externes ne peuvent pas être partagés ici. On reste entre nous sur Honeymoon 🍒', 'External links can’t be shared here. Let’s keep it on Honeymoon 🍒'),
    social: () => tr('Les réseaux et comptes externes ne se partagent pas ici. Tout se passe sur Honeymoon 🍒', 'Social accounts can’t be shared here. Everything happens on Honeymoon 🍒'),
    insult: () => tr('Ce message ne peut pas être envoyé. Gardons une ambiance agréable pour tout le monde ✨', 'This message can’t be sent. Let’s keep a nice vibe for everyone ✨'),
    threat: () => tr('Ce message ne peut pas être envoyé ici. Honeymoon reste un espace serein pour tout le monde.', 'This message can’t be sent here. Honeymoon stays a peaceful space for everyone.'),
    hate: () => tr('Ce message ne peut pas être envoyé. Ici, tout le monde est bienvenu 💕', 'This message can’t be sent. Everyone is welcome here 💕'),
    spam: () => tr('Doucement 😊 Laisse un peu de place aux autres messages.', 'Easy 😊 Leave a little room for other messages.'),
    softSocial: () => tr('Petit conseil : les échanges restent sur Honeymoon, c’est plus sûr pour tout le monde 🍒', 'Tip: conversations stay on Honeymoon, it’s safer for everyone 🍒'),
    softCaps: () => tr('Pas besoin de crier, on t’entend très bien 😉', 'No need to shout, we hear you 😉')
  };
  const HATE_SET = new Set(['negre','negro','bougnoule','bicot','youpin','youtre','chinetoque','bamboula','sale arabe','sale noir','sale juif','sale blanc','sale race','sous race','nigger','nigga','niggas','spic','chink','kike','wetback','pd','pede','tapette','tarlouze','gouine','travelo','faggot','fag','dyke','tranny']);

  function result(level, reason, noteKey){ return { level, reason, note: noteKey ? NOTES[noteKey]() : '' }; }

  function hmGuardCheck(raw, opts){
    opts = opts || {};
    const text = String(raw || '');
    if(!text.trim()) return result('ok', null);
    const base = baseNorm(text).replace(ALLOWED_DOMAINS, ' ');
    const words = wordNorm(base);
    const compact = compactNorm(base);
    const compactRaw = base.replace(/[0134578@$!€|9]/g, ch => LEET[ch] || ch).replace(/[^a-z]/g, ''); // sans réduction des doubles (whatsapp)

    // --- Coordonnées : téléphone ---
    const digitsText = numberWordsToDigits(base.replace(/[^\w\s.\-_/,*+()]/g, ' '));
    const run = longestDigitRun(digitsText);
    if(run >= 9) return result('block', 'phone', 'contact');
    if(run >= 6 && CONTACT_INTENT.test(words)) return result('block', 'phone', 'contact');

    // --- E-mail ---
    if(/[a-z0-9._%+-]+\s*@\s*[a-z0-9-]+\s*\.\s*[a-z]{2,}/.test(base)) return result('block', 'email', 'contact');
    if(/[a-z0-9._-]{2,}\s*[\(\[\{]?\s*(arobase|arrobase|at)\s*[\)\]\}]?\s*[a-z0-9-]{2,}\s*[\(\[\{]?\s*(\.|point|dot)\s*[\)\]\}]?\s*[a-z]{2,4}\b/.test(base)) return result('block', 'email', 'contact');
    if(MAIL_PROVIDERS.test(compact) && (/@|arobase|arrobase|\bat\b|point\s*com|dot\s*com|\.com|\.fr/.test(base) || CONTACT_INTENT.test(words))) return result('block', 'email', 'contact');

    // --- Liens ---
    if(/(https?:\/\/|www\s*\.|\bwww\b)/.test(base)) return result('block', 'link', 'link');
    if(new RegExp('[a-z0-9-]{2,}\\.' + TLD + '\\b').test(base)) return result('block', 'link', 'link');
    if(new RegExp('[a-z0-9-]{2,}\\s*(\\(\\s*(point|dot)\\s*\\)|\\[\\s*(point|dot)\\s*\\]|\\s+point\\s+|\\s+dot\\s+)\\s*' + TLD + '\\b').test(base)) return result('block', 'link', 'link');
    if(/\b(bit\s*\.?\s*ly|t\s*\.\s*me|wa\s*\.\s*me|linktr\s*\.?\s*ee|tinyurl|goo\s*\.\s*gl)\b/.test(base)) return result('block', 'link', 'link');

    // --- Réseaux / sortir du site ---
    const socialHit = SOCIAL_LONG.test(compactRaw) || SOCIAL_LONG.test(compact) || SOCIAL_SHORT.test(words);
    const messagingApp = /(whatsapp|whatsap|watsap|telegram|snapchat|signal|kik|wechat|viber|threema|discord|skype)/.test(compactRaw) || /\b(snap|wtsp|whats|tg)\b/.test(words);
    const handle = /@[a-z0-9._]{3,}/.test(base) && !opts.allowMentions;
    const handleLike = /\b[a-z]+[0-9_]+[a-z0-9_]*\b|\b[a-z0-9]+[._][a-z0-9]+\b/.test(base.replace(/honeymooncherry/g, ''));
    if(socialHit && (CONTACT_INTENT.test(words) || handle || handleLike || /[:=]\s*[a-z0-9._@]{3,}/.test(base) || OFF_PLATFORM.test(words))) return result('block', 'social', 'social');
    if(messagingApp && /\b(moi|me|nous|toi)\b/.test(words)) return result('block', 'social', 'social');
    if(handleLike && /\b(mail|email|e mail|gmail|hotmail|pseudo|identifiant|id|username)\b/.test(words)) return result('block', 'social', 'social');
    if(/(onlyfans|fansly|mym|manyvids|chaturbate|stripchat|pornhub|cashapp|paypal|revolut|lydia|venmo)/.test(compact)) return result('block', 'social', 'social');
    if(OFF_PLATFORM.test(words) && CONTACT_INTENT.test(words)) return result('suspect', 'offplatform', 'softSocial');
    if(socialHit) return result('suspect', 'social', 'softSocial');

    // --- Menaces ---
    if(hasPhrase(words, THREATS) || hasCompact(compact, THREATS_COMPACT)) return result('block', 'threat', 'threat');

    // --- Insultes / haine ---
    const ins = hasPhrase(words, INSULT_WORDS) || hasCompact(compact, INSULT_COMPACT);
    if(ins) return result('block', HATE_SET.has(ins) ? 'hate' : 'insult', HATE_SET.has(ins) ? 'hate' : 'insult');

    // --- Spam ---
    if(!opts.skipSpam){
      const sp = spamCheck(text);
      if(sp === 'repeat' || sp === 'flood' || sp === 'chars') return result('block', 'spam', 'spam');
      if(sp === 'caps') return result('suspect', 'caps', 'softCaps');
    }
    return result('ok', null);
  }

  // Raccourci pour les boutons "Envoyer" : true = on peut envoyer.
  function hmGuardAllow(text, opts){
    const r = hmGuardCheck(text, opts);
    if(r.level === 'block'){ if(typeof toast === 'function') toast(r.note); return false; }
    if(r.level === 'suspect' && r.note && typeof toast === 'function') toast(r.note);
    return true;
  }

  window.hmGuardCheck = hmGuardCheck;
  window.hmGuardAllow = hmGuardAllow;
  window.hmGuardNorm = { baseNorm, wordNorm, compactNorm, numberWordsToDigits, longestDigitRun };
})();
