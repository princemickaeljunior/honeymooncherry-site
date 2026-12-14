/* ================================================================
   LOIS V2 — HoneymoonCherry (14/12/2026)
   Nouveau modèle du site : gratuit, sans contenu payant, sans nudité ni acte sexuel ;
   lingerie, tenue sexy, danse sexy, twerk, wine autorisés ; créateurs, créatrices et
   influenceurs (hommes et femmes, indépendants ou pros) ; 18 ans et plus pour tous ;
   liens externes (Telegram, réseaux) seulement sur le profil du créateur, hors site,
   sans commission.

   RÈGLE D'OR : les anciens textes (app.v89.js, legal.v5.js, legalbot.v1.js) ne sont
   NI modifiés NI supprimés. Ce fichier pose les nouveaux textes PAR-DESSUS au chargement.
   Retour arrière : mettre LOIS_V2_ACTIF = false (ou retirer la ligne de ce fichier
   dans index.html et agence.html).

   Doit être chargé APRÈS app.v89.js, legal.v5.js et legalbot.v1.js.
   Textes à faire relire par un avocat avant la vraie campagne.
   Langues : français et anglais complets ; espagnol et italien affichent la version
   anglaise (avec une phrase d'avertissement) en attendant leur traduction.
   ================================================================ */
(function () {
  'use strict';
  var LOIS_V2_ACTIF = true;
  if (!LOIS_V2_ACTIF || window.__hmLoisV2) return;
  window.__hmLoisV2 = true;
  var J = function (a) { return a.join('\n'); };

  /* ---------------- 1. Textes du site (LEGAL_DOCS d'app.v89.js) ---------------- */
  var EDITEUR_FR = 'Éditeur : Moudilou Prince (EI), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com';
  var EDITEUR_EN = 'Publisher: Moudilou Prince (sole trader), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com';

  var DOCS = {
    fr: {
      terms: J([
        '1. Objet',
        'HoneymoonCherry est une plateforme gratuite qui réunit des créateurs et créatrices de contenu, des influenceurs et influenceuses (indépendants ou professionnels) et leur communauté : profils, feeds, salon des fans et chat.',
        'Aucun paiement n\'a lieu sur le site : pas de contenu payant, pas d\'abonnement, pas de tokens.',
        '',
        '2. Accès réservé aux 18 ans et plus',
        'L\'accès est strictement réservé aux personnes majeures (18 ans ou plus dans leur pays), visiteurs, membres et créateurs. L\'âge des visiteurs est contrôlé avant l\'accès aux contenus. Les créateurs sont vérifiés par HoneymoonCherry avant toute publication (pièce d\'identité, selfie et vidéo pris en direct).',
        '',
        '3. Compte',
        'Chacun est responsable de son compte et de son mot de passe. Un compte peut être supprimé à tout moment, sauf en cas de bannissement.',
        '',
        '4. Contenus autorisés',
        'Mode, lifestyle, beauté, fitness, musique, humour, lingerie, maillots de bain, tenues sexy, danse sexy, twerk et wine — uniquement entre adultes, et dans les limites de l\'article 5.',
        '',
        '5. Contenus interdits',
        '• Nudité : poitrine dénudée, parties intimes visibles, y compris par transparence.',
        '• Actes sexuels réels ou simulés, gestes sexuels explicites, contenus pornographiques.',
        '• Toute personne de moins de 18 ans, même en arrière-plan, même habillée.',
        '• Propositions de services sexuels, de rencontres tarifées ou d\'échanges de contenus intimes.',
        '• Violence, haine, harcèlement, contenus publiés sans le consentement des personnes filmées, contenus volés.',
        'Le détail se trouve dans les « Règles du site » et la page « Cadre légal & pratiques interdites ».',
        '',
        '6. Liens externes (Telegram, réseaux sociaux)',
        'Un créateur peut afficher sur son profil des liens vers ses propres réseaux, dont Telegram. Tout ce qui se passe en dehors du site (abonnements, contenus, paiements) relève de sa seule responsabilité, entre lui et ses abonnés : HoneymoonCherry n\'y est pas partie et ne perçoit aucune commission.',
        'Il est interdit de renvoyer, depuis le site, vers de la nudité, du contenu pornographique, des services sexuels ou des rencontres tarifées. Les liens et coordonnées (numéro, e-mail, adresse) ne sont pas autorisés dans le chat, le salon et les commentaires.',
        '',
        '7. Propriété des contenus',
        'Les contenus restent la propriété de leurs créateurs. Toute capture d\'écran, tout enregistrement et toute rediffusion sans autorisation sont interdits.',
        '',
        '8. Modération et sanctions',
        'La modération repose sur les signalements, sur des filtres automatiques (numéros, e-mails, liens, insultes) et sur un examen humain. Selon la gravité : retrait du contenu, avertissement, suspension de 7 ou 30 jours, ou bannissement définitif. Chaque décision est motivée par écrit et peut être contestée (voir « Retrait de contenu et contestation »), sauf en cas de tolérance zéro (mineurs, absence de consentement, exploitation).',
        '',
        '9. Créateurs',
        'Chaque créateur accepte les conditions des créateurs et la charte avant toute publication. Il publie uniquement ses propres contenus ; toute personne visible doit être majeure, vérifiée et d\'accord.',
        '',
        '10. Responsabilité',
        'HoneymoonCherry héberge les contenus publiés par ses utilisateurs. Tout contenu signalé est examiné rapidement et retiré s\'il est illicite ou contraire aux présentes conditions. HoneymoonCherry n\'est pas responsable de ce qui se passe sur d\'autres sites ou services.',
        '',
        '11. Modifications',
        'Ces conditions peuvent être mises à jour. Les utilisateurs sont informés des changements importants ; la version en vigueur est celle publiée sur le site.',
        '',
        '12. Droit applicable',
        'Les présentes conditions sont soumises au droit français. Le consommateur peut saisir la juridiction de son domicile.',
        '',
        '13. Points de contact',
        'Autorités et utilisateurs peuvent joindre HoneymoonCherry à contact@honeymooncherry.com, en français ou en anglais (règlement UE 2022/2065, articles 11 et 12). Un contenu illicite se signale avec le bouton « Signaler », présent sur chaque contenu et chaque profil.',
        '',
        EDITEUR_FR
      ]),
      rules: J([
        'Règles du site — pour tout le monde (visiteurs, membres, créateurs)',
        '1. Réservé aux personnes de 18 ans ou plus.',
        '2. Autorisé : mode, lifestyle, beauté, fitness, musique, humour, lingerie, maillots de bain, tenues sexy, danse sexy, twerk et wine.',
        '3. Interdit : nudité (poitrine dénudée, parties intimes visibles, y compris par transparence), actes sexuels réels ou simulés, gestes sexuels explicites.',
        '4. Interdit : proposer ou demander des services sexuels, des rencontres tarifées ou des contenus intimes.',
        '5. Respect obligatoire : aucune insulte, aucun harcèlement, aucun propos haineux.',
        '6. Interdit de capturer, republier ou redistribuer le contenu d\'un créateur sans son autorisation.',
        '7. Pas de numéro, d\'e-mail, d\'adresse ni de lien dans le chat, le salon et les commentaires. Les créateurs peuvent afficher leurs liens officiels (réseaux, Telegram) uniquement sur leur profil.',
        '8. Créateurs : identité vérifiée avant toute publication ; uniquement leurs propres contenus ; toute personne visible doit être majeure, vérifiée et d\'accord.',
        '9. Un manquement peut entraîner le retrait du contenu, une suspension ou la fermeture du compte.',
        '',
        'Ces règles s\'ajoutent aux conditions générales d\'utilisation et à la politique de confidentialité, disponibles dans ce même menu.',
        '',
        'Rappel de la loi — tolérance zéro',
        '• Mineurs : toute image, vidéo, voix ou mise en scène sexualisant une personne de moins de 18 ans, ou qui en a l\'apparence, est un délit grave (Code pénal, art. 227-23).',
        '• Consentement : filmer, diffuser ou truquer (deepfake) l\'image d\'une personne sans son accord est puni (art. 226-1, 226-2-1, 226-8-1) ; le chantage (« sextorsion ») aussi (art. 312-10).',
        '• Animaux : tout contenu sexuel impliquant un animal est interdit (art. 521-1-1).',
        '• Aucune rencontre ni service sexuel tarifé (art. 225-5, 611-1).',
        'Tout manquement grave entraîne la fermeture immédiate du compte et un signalement aux autorités (PHAROS). Le détail complet se trouve dans la page « Cadre légal & pratiques interdites » (bouton ci-dessous).'
      ]),
      privacy: J([
        'Responsable du traitement',
        'Moudilou Prince (EI), 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com',
        '',
        'Données collectées',
        '• Compte : e-mail, pseudo, mot de passe (chiffré par Google Firebase).',
        '• Profil : informations et photos que tu choisis de publier.',
        '• Activité : messages, commentaires, signalements et plaintes.',
        '• Données techniques : type d\'appareil, navigateur, adresse IP et date de connexion.',
        '',
        'Vérification de l\'âge des visiteurs',
        'Réalisée par un prestataire spécialisé et indépendant. HoneymoonCherry ne reçoit que le résultat (« majeur : oui »), jamais ta pièce d\'identité.',
        '',
        'Vérification des créateurs',
        'Pour vérifier son identité et sa majorité, le créateur fournit sa pièce d\'identité, un selfie pris en direct et une vidéo de 10 secondes (image et voix). Une estimation automatique de l\'âge est calculée sur son appareil : elle sert seulement d\'indice, aucune décision n\'est automatique et aucune empreinte biométrique n\'est conservée. Ces éléments sont stockés dans un espace privé, visibles uniquement par l\'administrateur.',
        '',
        'Pourquoi ces données, et sur quelle base légale',
        '• Faire fonctionner ton compte : exécution du contrat.',
        '• Données liées à un site réservé aux adultes et documents des créateurs : consentement explicite (article 9 du RGPD), donné à l\'inscription.',
        '• Vérification de l\'âge, données de connexion : obligations légales.',
        '• Sécurité, modération, lutte contre la fraude : intérêt légitime et obligations légales.',
        '',
        'Où sont stockées les données',
        'Google Firebase (base de données, comptes), Cloudflare (photos et vidéos), Hostinger (site, serveurs et messagerie). Elles ne sont jamais vendues. Elles peuvent être transmises aux autorités uniquement si la loi l\'exige.',
        '',
        'Transferts hors de l\'Union européenne',
        'Certains prestataires sont situés aux États-Unis (stockage des médias). Ces transferts sont encadrés par le Data Privacy Framework ou par les clauses contractuelles types de la Commission européenne.',
        '',
        'Liens vers d\'autres services',
        'Si tu suis le lien d\'un créateur vers un autre service (par exemple Telegram), c\'est ce service qui traite tes données, selon sa propre politique de confidentialité.',
        '',
        'Durée de conservation',
        '• Compte : tant que le compte existe ; supprimé après 3 ans sans connexion.',
        '• Messages privés : 12 mois après le dernier message.',
        '• Plaintes et litiges : 5 ans.',
        '• Preuves d\'acceptation des textes : durée du compte + 5 ans.',
        '• Journal de connexion (adresse IP, date) : 1 an.',
        '• Pièces et vidéo de vérification des créateurs : durée de la collaboration + 5 ans ; 1 an si le dossier est refusé.',
        '• Candidatures : 2 ans après le dernier contact.',
        '',
        'Tes droits (RGPD)',
        'Accès, rectification, suppression, opposition, limitation et portabilité : écris à contact@honeymooncherry.com. Tu peux aussi déposer une plainte auprès de la CNIL (www.cnil.fr).',
        '',
        'Cookies et stockage local',
        'Aucun cookie publicitaire. Le site utilise uniquement un stockage technique nécessaire à son fonctionnement (voir la page « Cookies »).'
      ]),
      imprint: J([
        'Éditeur du site',
        'HoneymoonCherry est édité par Moudilou Prince, entrepreneur individuel (EI).',
        'SIRET : 101 467 942 00013',
        'Adresse : 18 Place Champlain, 14000 Caen, France',
        'Contact : contact@honeymooncherry.com — +33 6 33 35 02 06',
        'Directeur de la publication : Moudilou Prince',
        '',
        'Nom commercial : HoneymoonCherry',
        'TVA non applicable, article 293 B du Code général des impôts.',
        '',
        'Hébergement',
        'Site : Hostinger International Ltd, 61 Lordou Vironos, 6023 Larnaca, Chypre.',
        'Médias (photos, vidéos) : Cloudflare R2 (Cloudflare, Inc.).',
        'Base de données et comptes : Google Firebase (Google Ireland Ltd).',
        '',
        '(Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l\'économie numérique, article 6.)'
      ]),
      removal: J([
        'Signaler un contenu',
        'Toute personne estimant qu\'un contenu porte atteinte à ses droits, a été publié sans son consentement, implique une personne mineure ou enfreint nos règles (par exemple de la nudité ou un acte sexuel) peut le signaler via le bouton « Signaler » ou en écrivant à contact@honeymooncherry.com (décris le contenu et l\'endroit où il apparaît).',
        '',
        'Délais de traitement',
        '• Contenu pouvant impliquer une personne mineure : retrait immédiat, le temps de la vérification, et signalement aux autorités si nécessaire.',
        '• Autres signalements : traités sous 48 heures.',
        '',
        'Contestation (appel)',
        'Une personne dont le contenu a été retiré, ou dont le compte a été averti ou suspendu, peut contester la décision via l\'onglet « Mes plaintes ». La décision est réexaminée sous 7 jours, et la réponse est donnée dans la même conversation.',
        'En cas de tolérance zéro (mineurs, animaux, absence de consentement, exploitation), le bannissement est définitif et ne peut pas être contesté.',
        '',
        'Coopération',
        'HoneymoonCherry coopère avec les autorités compétentes, sur demande légale.'
      ]),
      pricing: J([
        'Le site est gratuit',
        'HoneymoonCherry ne vend aucun contenu et n\'encaisse aucun paiement : il n\'y a ni abonnement, ni token, ni contenu payant sur le site.',
        '',
        'Ce qui se passe hors du site',
        'Si un créateur propose un abonnement ou du contenu sur un autre service (par exemple Telegram), c\'est une relation directe entre lui et toi, en dehors de HoneymoonCherry. HoneymoonCherry n\'y est pas partie et ne peut ni rembourser ni intervenir sur un paiement fait ailleurs.'
      ])
    },
    en: {
      terms: J([
        '1. Purpose',
        'HoneymoonCherry is a free platform that brings together content creators and influencers (men and women, independent or professional) and their community: profiles, feeds, fan lounge and chat.',
        'No payment takes place on the site: no paid content, no subscription, no tokens.',
        '',
        '2. Access restricted to people aged 18 and over',
        'Access is strictly restricted to adults (18 or over in their country) — visitors, members and creators alike. Visitors\' age is checked before they can access content. Creators are verified by HoneymoonCherry before any publication (ID document, live selfie and live video).',
        '',
        '3. Account',
        'Everyone is responsible for their account and password. An account can be deleted at any time, unless it has been banned.',
        '',
        '4. Allowed content',
        'Fashion, lifestyle, beauty, fitness, music, humour, lingerie, swimwear, sexy outfits, sexy dancing, twerk and wine — between adults only, and within the limits of section 5.',
        '',
        '5. Prohibited content',
        '• Nudity: bare breasts, visible intimate parts, including through see-through clothing.',
        '• Real or simulated sexual acts, explicit sexual gestures, pornographic content.',
        '• Anyone under 18, even in the background, even clothed.',
        '• Offers of sexual services, paid meetings or exchanges of intimate content.',
        '• Violence, hate, harassment, content published without the consent of the people filmed, stolen content.',
        'Details are in the "Site Rules" and the "Legal framework & prohibited practices" page.',
        '',
        '6. External links (Telegram, social networks)',
        'A creator may show links to their own networks, including Telegram, on their profile. Everything that happens outside the site (subscriptions, content, payments) is their sole responsibility, between them and their subscribers: HoneymoonCherry is not a party to it and takes no commission.',
        'Linking from the site to nudity, pornographic content, sexual services or paid meetings is prohibited. Links and contact details (phone number, email, address) are not allowed in the chat, the lounge or comments.',
        '',
        '7. Ownership of content',
        'Content remains the property of its creators. Screenshots, recordings and redistribution without permission are prohibited.',
        '',
        '8. Moderation and sanctions',
        'Moderation relies on reports, automatic filters (phone numbers, emails, links, insults) and human review. Depending on severity: content removal, warning, 7- or 30-day suspension, or permanent ban. Every decision is explained in writing and can be disputed (see "Content removal and appeals"), except in zero-tolerance cases (minors, lack of consent, exploitation).',
        '',
        '9. Creators',
        'Every creator accepts the creator terms and charter before publishing anything. They publish only their own content; anyone visible must be an adult, verified and consenting.',
        '',
        '10. Liability',
        'HoneymoonCherry hosts content published by its users. Any reported content is reviewed promptly and removed if it is illegal or breaches these terms. HoneymoonCherry is not responsible for what happens on other sites or services.',
        '',
        '11. Changes',
        'These terms may be updated. Users are informed of significant changes; the version in force is the one published on the site.',
        '',
        '12. Governing law',
        'These terms are governed by French law. Consumers may bring a claim before the courts of their place of residence.',
        '',
        '13. Points of contact',
        'Authorities and users can reach HoneymoonCherry at contact@honeymooncherry.com, in French or English (EU Regulation 2022/2065, articles 11 and 12). Illegal content can be reported with the "Report" button available on every piece of content and every profile.',
        '',
        EDITEUR_EN
      ]),
      rules: J([
        'Site rules — for everyone (visitors, members, creators)',
        '1. For people aged 18 or over only.',
        '2. Allowed: fashion, lifestyle, beauty, fitness, music, humour, lingerie, swimwear, sexy outfits, sexy dancing, twerk and wine.',
        '3. Prohibited: nudity (bare breasts, visible intimate parts, including through see-through clothing), real or simulated sexual acts, explicit sexual gestures.',
        '4. Prohibited: offering or requesting sexual services, paid meetings or intimate content.',
        '5. Respect is mandatory: no insults, no harassment, no hate speech.',
        '6. Capturing, reposting or redistributing a creator\'s content without permission is prohibited.',
        '7. No phone numbers, emails, addresses or links in the chat, the lounge or comments. Creators may show their official links (social networks, Telegram) on their profile only.',
        '8. Creators: identity verified before any publication; only their own content; anyone visible must be an adult, verified and consenting.',
        '9. A breach can lead to content removal, a suspension or account closure.',
        '',
        'These rules are in addition to the terms of use and the privacy policy, available in this same menu.',
        '',
        'The law — zero tolerance',
        '• Minors: any image, video, voice or scene that sexualises a person under 18, or who looks under 18, is a serious offence (French Criminal Code, art. 227-23).',
        '• Consent: filming, sharing or faking (deepfake) someone\'s image without their consent is punishable (art. 226-1, 226-2-1, 226-8-1); so is blackmail ("sextortion") (art. 312-10).',
        '• Animals: any sexual content involving an animal is prohibited (art. 521-1-1).',
        '• No paid meetings or sexual services (art. 225-5, 611-1).',
        'Any serious breach leads to immediate account closure and a report to the authorities (PHAROS). Full details are in the "Legal framework & prohibited practices" page (button below).'
      ]),
      privacy: J([
        'Data controller',
        'Moudilou Prince (sole trader), 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com',
        '',
        'Data collected',
        '• Account: email, username, password (encrypted by Google Firebase).',
        '• Profile: information and photos you choose to publish.',
        '• Activity: messages, comments, reports and complaints.',
        '• Technical data: device type, browser, IP address and login date.',
        '',
        'Visitor age verification',
        'Carried out by a specialised, independent provider. HoneymoonCherry only receives the result ("adult: yes"), never your ID document.',
        '',
        'Creator verification',
        'To verify their identity and age, creators provide an ID document, a live selfie and a 10-second video (image and voice). An automatic age estimate is calculated on their device: it is only a hint, no decision is automatic and no biometric template is kept. These items are stored in a private space, visible only to the administrator.',
        '',
        'Why we use this data, and on what legal basis',
        '• Running your account: performance of the contract.',
        '• Data linked to an adults-only site and creators\' documents: explicit consent (GDPR article 9), given at sign-up.',
        '• Age verification, connection data: legal obligations.',
        '• Security, moderation, fraud prevention: legitimate interest and legal obligations.',
        '',
        'Where data is stored',
        'Google Firebase (database, accounts), Cloudflare (photos and videos), Hostinger (site, servers and email). It is never sold. It may be shared with the authorities only where required by law.',
        '',
        'Transfers outside the European Union',
        'Some providers are located in the United States (media storage). These transfers are covered by the Data Privacy Framework or by the European Commission\'s standard contractual clauses.',
        '',
        'Links to other services',
        'If you follow a creator\'s link to another service (for example Telegram), that service processes your data under its own privacy policy.',
        '',
        'Retention periods',
        '• Account: as long as the account exists; deleted after 3 years without login.',
        '• Private messages: 12 months after the last message.',
        '• Complaints and disputes: 5 years.',
        '• Proof of acceptance of the terms: account lifetime + 5 years.',
        '• Connection log (IP address, date): 1 year.',
        '• Creator verification documents and video: length of the collaboration + 5 years; 1 year if the application is refused.',
        '• Applications: 2 years after the last contact.',
        '',
        'Your rights (GDPR)',
        'Access, rectification, erasure, objection, restriction and portability: write to contact@honeymooncherry.com. You can also lodge a complaint with the French data-protection authority, the CNIL (www.cnil.fr).',
        '',
        'Cookies and local storage',
        'No advertising cookies. The site only uses technical storage needed for it to work (see the "Cookies" page).'
      ]),
      imprint: J([
        'Site publisher',
        'HoneymoonCherry is published by Moudilou Prince, sole trader (EI).',
        'SIRET: 101 467 942 00013',
        'Address: 18 Place Champlain, 14000 Caen, France',
        'Contact: contact@honeymooncherry.com — +33 6 33 35 02 06',
        'Publication director: Moudilou Prince',
        '',
        'Trading name: HoneymoonCherry',
        'VAT not applicable, article 293 B of the French General Tax Code.',
        '',
        'Hosting',
        'Site: Hostinger International Ltd, 61 Lordou Vironos, 6023 Larnaca, Cyprus.',
        'Media (photos, videos): Cloudflare R2 (Cloudflare, Inc.).',
        'Database and accounts: Google Firebase (Google Ireland Ltd).',
        '',
        '(French Law no. 2004-575 of 21 June 2004 on confidence in the digital economy, article 6.)'
      ]),
      removal: J([
        'Reporting content',
        'Anyone who believes that content infringes their rights, was published without their consent, involves a minor or breaks our rules (for example nudity or a sexual act) can report it with the "Report" button or by writing to contact@honeymooncherry.com (describe the content and where it appears).',
        '',
        'Processing times',
        '• Content that may involve a minor: removed immediately while it is checked, and reported to the authorities if necessary.',
        '• Other reports: handled within 48 hours.',
        '',
        'Appeals',
        'Anyone whose content was removed, or whose account was warned or suspended, can dispute the decision through the "My complaints" tab. The decision is reviewed within 7 days and the answer is given in the same conversation.',
        'In zero-tolerance cases (minors, animals, lack of consent, exploitation), the ban is permanent and cannot be appealed.',
        '',
        'Cooperation',
        'HoneymoonCherry cooperates with the competent authorities upon lawful request.'
      ]),
      pricing: J([
        'The site is free',
        'HoneymoonCherry sells no content and collects no payments: there is no subscription, no token and no paid content on the site.',
        '',
        'What happens outside the site',
        'If a creator offers a subscription or content on another service (for example Telegram), it is a direct relationship between them and you, outside HoneymoonCherry. HoneymoonCherry is not a party to it and cannot refund or intervene in a payment made elsewhere.'
      ])
    }
  };
  /* espagnol et italien : version anglaise en attendant la traduction */
  var NOTE = { es: 'Versión en inglés, mientras se completa la traducción.\n\n', it: 'Versione in inglese, in attesa della traduzione.\n\n' };

  function applyDocs() {
    if (typeof LEGAL_DOCS === 'undefined' || !LEGAL_DOCS) return false;
    window.__hmLoisV2Orig = window.__hmLoisV2Orig || JSON.parse(JSON.stringify(LEGAL_DOCS)); /* copie des anciens textes (rien n'est perdu) */
    ['fr', 'en'].forEach(function (l) { if (!LEGAL_DOCS[l]) return; Object.keys(DOCS[l]).forEach(function (k) { LEGAL_DOCS[l][k] = DOCS[l][k]; }); });
    ['es', 'it'].forEach(function (l) { if (!LEGAL_DOCS[l]) return; Object.keys(DOCS.en).forEach(function (k) { LEGAL_DOCS[l][k] = NOTE[l] + DOCS.en[k]; }); });
    return true;
  }

  /* ---------------- 2. Lien « Prix et remboursements » caché (pas supprimé) ---------------- */
  function hidePricing() {
    ['vlegal-pricing', 'alegal-pricing', 'bnav-pricing'].forEach(function (id) {
      var b = document.getElementById(id); if (!b || b.getAttribute('data-hm-v2') === '1') return;
      b.setAttribute('data-hm-v2', '1'); b.style.display = 'none';
      var p = b.previousElementSibling; /* le petit « · » avant le lien */
      if (p && p.tagName === 'SPAN' && /^\s*·\s*$/.test(p.textContent)) p.style.display = 'none';
    });
  }

  /* ---------------- 3. Page « Cadre légal & pratiques interdites » (legal.v5.js) ---------------- */
  function applyFramework() {
    if (typeof HM_LEGAL_CHAPTERS === 'undefined' || !Array.isArray(HM_LEGAL_CHAPTERS)) return false;
    if (HM_LEGAL_CHAPTERS.__v2) return true;
    HM_LEGAL_CHAPTERS.__v2 = true;
    /* nouveau chapitre en tête : ce qui est autorisé / interdit */
    HM_LEGAL_CHAPTERS.unshift({
      id: 'allowed', icon: 'layers', zero: false,
      title: { fr: 'Ce qui est autorisé — et ce qui ne l’est pas', en: 'What is allowed — and what is not' },
      intro: {
        fr: "HoneymoonCherry n'est pas un site pornographique : la nudité et les actes sexuels y sont interdits. Le site reste réservé aux 18 ans et plus parce que certains contenus sont suggestifs (lingerie, danse sexy, twerk). Un juge apprécie au cas par cas si un contenu devient pornographique : dans le doute, ne publie pas.",
        en: 'HoneymoonCherry is not a pornographic site: nudity and sexual acts are prohibited. The site remains for people aged 18 and over because some content is suggestive (lingerie, sexy dancing, twerk). A judge decides case by case whether content becomes pornographic: if in doubt, do not publish.'
      },
      laws: [
        { ref: 'Code pénal, art. 227-24', fr: "Diffuser un message pornographique ou violent susceptible d'être vu par un mineur. Le juge apprécie le contenu au cas par cas : une nudité mise en scène de façon provocante peut suffire.", en: 'Distributing a pornographic or violent message that a minor could see. The judge assesses content case by case: provocatively staged nudity can be enough.', pfr: '3 ans et 75 000 €', pen: '3 years and €75,000' },
        { ref: 'Code pénal, art. 222-32', fr: "Exhibition sexuelle imposée à la vue d'autrui dans un lieu accessible au public (tournage dans la rue, sur une plage, dans un lieu visible de l'extérieur).", en: 'Sexual exposure imposed on others in a place accessible to the public (filming in the street, on a beach, anywhere visible from outside).', pfr: '1 an et 15 000 €', pen: '1 year and €15,000' },
        { ref: 'Règlement (UE) 2022/2065 (DSA), art. 14 et 16', fr: 'Le site doit publier des règles de modération claires et permettre à chacun de signaler facilement un contenu illicite.', en: 'The site must publish clear moderation rules and let anyone easily report illegal content.', pfr: 'Sanctions de l’autorité de contrôle (Arcom)', pen: 'Sanctions by the regulator (Arcom)' }
      ],
      banned: {
        fr: ['Nudité : poitrine dénudée, parties intimes visibles, y compris par transparence ou avec un simple cache.', 'Actes sexuels réels ou simulés, gestes sexuels explicites, mise en scène pornographique.', 'Propositions de services sexuels, de rencontres tarifées ou d’échanges de contenus intimes, sur le site ou par lien.', 'Contenu tourné dans un lieu public ou visible de l’extérieur dans une tenue ou une attitude sexuelle.'],
        en: ['Nudity: bare breasts, visible intimate parts, including through see-through clothing or with a mere cover.', 'Real or simulated sexual acts, explicit sexual gestures, pornographic staging.', 'Offers of sexual services, paid meetings or exchanges of intimate content, on the site or via a link.', 'Content filmed in a public place, or anywhere visible from outside, in a sexual outfit or attitude.']
      },
      prevention: {
        fr: ['Autorisé : lingerie, maillot de bain, tenue sexy, danse sexy, twerk, wine — sans nudité.', 'Vérifie la transparence de ta tenue avec la lumière de ton tournage.', 'Dans le doute, demande à l’équipe avant de publier : contact@honeymooncherry.com.'],
        en: ['Allowed: lingerie, swimwear, sexy outfits, sexy dancing, twerk, wine — without nudity.', 'Check how see-through your outfit is under your filming light.', 'If in doubt, ask the team before publishing: contact@honeymooncherry.com.']
      },
      sanction: { fr: 'Retrait du contenu et avertissement ; suspension puis fermeture du compte en cas de récidive ou de contenu pornographique.', en: 'Content removal and warning; suspension then account closure if repeated or for pornographic content.' }
    });
    /* exploitation : Telegram, liens, nouvelle proposition de loi */
    var ex = HM_LEGAL_CHAPTERS.find(function (c) { return c.id === 'exploitation'; });
    if (ex) {
      ex.intro = {
        fr: "En France, la Cour de cassation juge que le live par webcam (« caming ») n'est pas de la prostitution quand il n'y a aucun contact physique. Une proposition de loi contre l'« exploitation sexuelle en ligne » est en cours d'examen. HoneymoonCherry interdit donc toute rencontre, tout service sexuel tarifé et tout lien qui y mène. Les abonnements qu'un créateur propose ailleurs (Telegram…) se font hors du site, sans commission pour HoneymoonCherry.",
        en: 'In France, the Court of Cassation rules that webcam performance ("camming") is not prostitution when there is no physical contact. A bill against "online sexual exploitation" is under review. HoneymoonCherry therefore prohibits any meeting, any paid sexual service and any link leading to them. Subscriptions a creator offers elsewhere (Telegram…) take place outside the site, with no commission for HoneymoonCherry.'
      };
      ex.laws.splice(1, 0, { ref: 'Proposition de loi visant à lutter contre l’exploitation sexuelle en ligne', fr: "Adoptée par le Sénat le 10 février 2026, en cours d'examen à l'Assemblée nationale : crée un délit d'« exploitation sexuelle en ligne » visant les services sexuels virtuels personnalisés. Texte pas encore définitif.", en: 'Adopted by the French Senate on 10 February 2026, now before the National Assembly: creates an offence of "online sexual exploitation" targeting personalised virtual sexual services. Not yet final.', pfr: 'Peines à fixer par le texte définitif', pen: 'Penalties to be set by the final text' });
      ex.banned = {
        fr: ["Proposer, demander ou organiser une rencontre, une « escorte », un massage ou tout contact physique contre de l'argent.", 'Renvoyer, depuis le site, vers de la nudité, du contenu pornographique ou des services sexuels — Telegram compris.', 'Partager un numéro, un e-mail, une adresse ou un lien dans le chat, le salon ou les commentaires (seuls les liens officiels du créateur sur son profil sont autorisés).', 'Un créateur qui semble contrôlé, surveillé ou forcé par une autre personne.', 'Un tiers qui gère le compte ou parle à la place du créateur sans autorisation déclarée.'],
        en: ['Offering, requesting or arranging a meeting, "escort" service, massage or any physical contact for money.', 'Linking from the site to nudity, pornographic content or sexual services — Telegram included.', 'Sharing a phone number, email, address or link in the chat, the lounge or comments (only the creator\'s official links on their profile are allowed).', 'A creator who seems controlled, watched or forced by another person.', 'A third party running the account or speaking for the creator without declared authorisation.']
      };
    }
    /* accès : 18+ et SREN expliqués pour le nouveau modèle */
    var ac = HM_LEGAL_CHAPTERS.find(function (c) { return c.id === 'access'; });
    if (ac) {
      ac.intro = {
        fr: "HoneymoonCherry est réservé aux 18 ans et plus, pour tout le monde. Le site retire vite les contenus illicites qu'on lui signale, et chaque utilisateur a aussi un rôle.",
        en: 'HoneymoonCherry is for people aged 18 and over, for everyone. The site quickly removes illegal content reported to it, and every user has a role too.'
      };
      var sren = ac.laws.find(function (l) { return /SREN/.test(l.ref); });
      if (sren) { sren.fr = "Vise les sites qui diffusent des contenus pornographiques : vérification d'âge fiable obligatoire. HoneymoonCherry interdit ces contenus ; s'ils apparaissaient, ils seraient retirés immédiatement. L'âge des visiteurs est malgré tout contrôlé."; sren.en = 'Covers sites that distribute pornographic content: reliable age verification is mandatory. HoneymoonCherry prohibits such content; if it ever appeared, it would be removed immediately. Visitors\' age is checked anyway.'; }
    }
    /* formats : le show privé n'existe plus (gardé dans legal.v5.js) */
    if (typeof HM_LEGAL_FORMATS !== 'undefined' && Array.isArray(HM_LEGAL_FORMATS)) {
      var ps = HM_LEGAL_FORMATS.findIndex(function (f) { return f.icon === 'privateShow'; });
      if (ps >= 0) HM_LEGAL_FORMATS.splice(ps, 1);
    }
    if (typeof HM_LEGAL_SANCTIONS !== 'undefined' && Array.isArray(HM_LEGAL_SANCTIONS)) {
      HM_LEGAL_SANCTIONS.forEach(function (s) {
        if (s.level === 2) { s.fr = ['Suspension temporaire', 'Manquement répété ou plus grave : compte suspendu de 7 à 30 jours.']; s.en = ['Temporary suspension', 'Repeated or more serious breach: account suspended for 7 to 30 days.']; }
        if (s.level === 4) { s.fr = ['Tolérance zéro + autorités', 'Mineur, animal, absence de consentement, exploitation : fermeture immédiate sans préavis, preuves conservées, signalement aux autorités (PHAROS, NCMEC) et coopération avec la justice.']; s.en = ['Zero tolerance + authorities', 'Minor, animal, lack of consent, exploitation: immediate closure without notice, evidence preserved, reported to the authorities (PHAROS, NCMEC) and cooperation with the courts.']; }
      });
    }
    if (typeof HM_LEGAL_REPORT !== 'undefined' && HM_LEGAL_REPORT) {
      if (HM_LEGAL_REPORT.fr && HM_LEGAL_REPORT.fr[0]) HM_LEGAL_REPORT.fr[0][1] = 'Bouton « Signaler » (profil, message, salon, commentaire) ou contact@honeymooncherry.com. Chaque signalement est examiné en priorité.';
      if (HM_LEGAL_REPORT.en && HM_LEGAL_REPORT.en[0]) HM_LEGAL_REPORT.en[0][1] = '"Report" button (profile, message, lounge, comment) or contact@honeymooncherry.com. Every report is reviewed as a priority.';
    }
    /* textes écrits dans la fonction d'affichage : remplacés après l'affichage */
    var orig = window.hmRenderLegalFramework;
    if (typeof orig === 'function' && !orig.__v2) {
      var R = [
        ['Lois françaises, européennes et internationales applicables aux contenus pour adultes', 'Lois françaises, européennes et internationales applicables aux créateurs de contenu et à leur communauté'],
        ['French, European and international laws applicable to adult content', 'French, European and international laws applicable to content creators and their community'],
        ['photos, vidéos, audio, live public et show privé', 'photos, vidéos, audio, live, salon et chat'],
        ['photos, videos, audio, public live and private show', 'photos, videos, audio, live, lounge and chat'],
        [', à ta caméra en show privé', ''], [', your camera in private shows', ''],
        ['en vigueur en septembre 2026', 'en vigueur en décembre 2026'], ['in force in September 2026', 'in force in December 2026'],
        ['v2026-09-25', 'v2026-12-14']
      ];
      var w = function (container) {
        var r = orig.apply(this, arguments);
        try {
          if (container) container.querySelectorAll('.lg-sub,.lg-warn div,.lg-foot').forEach(function (el) {
            var h = el.innerHTML; R.forEach(function (x) { h = h.split(x[0]).join(x[1]); }); if (h !== el.innerHTML) el.innerHTML = h;
          });
        } catch (e) { }
        return r;
      };
      w.__v2 = true;
      try { window.hmRenderLegalFramework = w; hmRenderLegalFramework = w; } catch (e) { }
    }
    return true;
  }

  /* ---------------- 4. Assistant de sanctions du directeur (legalbot.v1.js) ---------------- */
  function applyBot() {
    if (typeof HM_LEGAL_KB === 'undefined' || !HM_LEGAL_KB || HM_LEGAL_KB.__v2) return typeof HM_LEGAL_KB !== 'undefined';
    HM_LEGAL_KB.__v2 = true;
    HM_LEGAL_KB.nudity = {
      label: ['Nudité / contenu sexuel', 'Nudity / sexual content'],
      rule: ['Règles du site — Nudité (poitrine dénudée, parties intimes visibles, y compris par transparence) et actes sexuels réels ou simulés interdits. Lingerie, tenue sexy, danse sexy et twerk restent autorisés.', 'Site rules — Nudity (bare breasts, visible intimate parts, including see-through) and real or simulated sexual acts are prohibited. Lingerie, sexy outfits, sexy dancing and twerk remain allowed.'],
      law: ['Contenu pornographique accessible à un mineur : art. 227-24 du Code pénal (appréciation au cas par cas). Hébergeur : retrait prompt après signalement (LCEN art. 6, DSA art. 16).', 'Pornographic content accessible to a minor: art. 227-24 French Criminal Code (case-by-case assessment). Host: prompt removal after a report (LCEN art. 6, DSA art. 16).'],
      links: ['https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070719'],
      ladder: ['warn', 'suspend7', 'suspend30', 'ban']
    };
    if (typeof HM_LEGAL_MAP !== 'undefined' && HM_LEGAL_MAP) { HM_LEGAL_MAP.nudity = 'nudity'; HM_LEGAL_MAP.sexual = 'nudity'; }
    if (HM_LEGAL_KB.contact) HM_LEGAL_KB.contact.rule = ['Règles du site et CGU — Pas de numéro, d’e-mail, d’adresse ni de lien dans le chat, le salon et les commentaires. Seuls les liens officiels du créateur (réseaux, Telegram) sont autorisés, et uniquement sur son profil.', 'Site rules and Terms — No phone numbers, emails, addresses or links in the chat, the lounge or comments. Only the creator’s official links (social networks, Telegram) are allowed, and only on their profile.'];
    if (HM_LEGAL_KB.scam) HM_LEGAL_KB.scam.rule = ['Règles du site et CGU — Le site est gratuit et n’encaisse aucun paiement. Tromper un membre, demander de l’argent sous un faux prétexte ou proposer des services sexuels payants entraîne une suspension, puis le bannissement.', 'Site rules and Terms — The site is free and collects no payments. Deceiving a member, asking for money under false pretences or offering paid sexual services leads to suspension, then a ban.'];
    ['refund', 'content', 'payment'].forEach(function (k) { var x = HM_LEGAL_KB[k]; if (x && x.label && !/ancien/.test(x.label[0])) x.label = [x.label[0] + ' (ancien modèle)', x.label[1] + ' (former model)']; });
    var op = window.hmLegalPrompt;
    if (typeof op === 'function' && !op.__v2) {
      var wp = function () {
        var s = op.apply(this, arguments);
        return String(s)
          .replace('Je gère une plateforme française de créatrices de contenu pour adultes (majeurs vérifiés), avec lives, messagerie et contenus payants.', 'Je gère une plateforme française gratuite de créateurs de contenu et d’influenceurs (majeurs vérifiés, 18+), sans nudité ni contenu payant, avec feeds, salon des fans et chat.')
          .replace('I run a French platform for adult content creators (verified adults), with lives, messaging and paid content.', 'I run a free French platform for content creators and influencers (verified adults, 18+), with no nudity and no paid content, with feeds, a fan lounge and chat.');
      };
      wp.__v2 = true;
      try { window.hmLegalPrompt = wp; hmLegalPrompt = wp; } catch (e) { }
    }
    return true;
  }

  /* ---------------- 5. Bouton « ← Retour au site » sur les textes ouverts depuis le pied de page ---------------- */
  var SITE_TXT = { fr: 'Retour au site', en: 'Back to site', es: 'Volver al sitio', it: 'Torna al sito' };
  function siteBtnSync() {
    var m = document.getElementById('legal-modal'); if (!m) return;
    var b = document.getElementById('hmx-legal-site-btn');
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.id = 'hmx-legal-site-btn'; b.className = 'modal-back-btn';
      b.onclick = function () { var c = document.getElementById('legal-modal-close'); if (c) c.click(); };
      var mb = document.getElementById('legal-back-btn');
      if (mb) mb.insertAdjacentElement('afterend', b); else m.insertBefore(b, m.firstChild);
    }
    var l = (typeof LANG !== 'undefined' && SITE_TXT[LANG]) ? LANG : 'fr';
    b.textContent = '← ' + SITE_TXT[l];
    var menuBtn = document.getElementById('legal-back-btn');
    var fromMenu = menuBtn && menuBtn.style.display !== 'none' && getComputedStyle(menuBtn).display !== 'none';
    b.style.display = fromMenu ? 'none' : 'flex'; /* depuis le menu : « Retour au menu » reste seul */
  }
  function siteBtnWatch() {
    var m = document.getElementById('legal-modal'); if (!m || m.__hmxSite) return !!m;
    m.__hmxSite = true;
    new MutationObserver(function () { if (m.classList.contains('open')) siteBtnSync(); }).observe(m, { attributes: true, attributeFilter: ['class'] });
    var mb = document.getElementById('legal-back-btn');
    if (mb) new MutationObserver(function () { if (m.classList.contains('open')) siteBtnSync(); }).observe(mb, { attributes: true, attributeFilter: ['style'] });
    return true;
  }

  /* ---------------- Mise en route ---------------- */
  function run() {
    var a = false, b = false, c = false;
    try { a = applyDocs(); } catch (e) { console.error('lois v2 : textes', e); }
    try { b = applyFramework(); } catch (e) { console.error('lois v2 : cadre légal', e); }
    try { c = applyBot(); } catch (e) { console.error('lois v2 : assistant', e); }
    try { hidePricing(); } catch (e) { }
    var d = false; try { d = siteBtnWatch(); } catch (e) { }
    return a && b && c && d;
  }
  var tries = 0;
  (function loop() { if (run() || ++tries > 40) { try { hidePricing(); } catch (e) { } return; } setTimeout(loop, 250); })();
  document.addEventListener('DOMContentLoaded', function () { try { run(); } catch (e) { } });
  setInterval(function () { try { hidePricing(); } catch (e) { } }, 1500);
})();
