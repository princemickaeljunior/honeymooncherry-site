/* =========================================================
   HONEYMOONCHERRY — conformite.v1.js
   Module de conformité, chargé APRÈS app.v89.js.
   Il ajoute, sans rien retirer au site :
   1. CGU créatrices, page Cookies, page « Comment ça marche »
   2. Version + date sur chaque texte légal
   3. Preuves des acceptations (collection Firestore « consents »)
   4. Cases à cocher à l'inscription (membres et créatrices)
   5. Déclaration des co-apparaissantes sur les contenus payants
   6. Limites d'envoi de messages (anti-spam)
   7. Champ « pot de miel » + piège temporel sur les formulaires publics
   8. Filigrane au pseudo du membre sur les médias en plein écran
   9. Registre des traitements (RGPD art. 30), visible par l'admin seulement
   10. Journal de connexion (IP, date) envoyé au Worker « connexions »
   11. Message mot de passe 12 caractères (recommandation CNIL)
   ========================================================= */

/* ===== À REMPLIR : adresse du Worker Cloudflare « connexions » (voir worker-connexions.js).
   Exemple : 'https://hm-connexions.honeymoon-official.workers.dev'. Vide = journal désactivé. ===== */
const HM_CONNEXION_LOG_URL = 'https://hm-connexions.honeymoon-official.workers.dev';

/* ===== Versions des textes légaux. Change la version et la date à chaque modification d'un texte :
   les nouvelles acceptations enregistreront la nouvelle version. ===== */
const HM_LEGAL_VERSIONS = {
  terms:         { v: '1.1', date: '2026-11-03' }, // 1.1 : points de contact, modération, vérification d'âge
  creatorTerms:  { v: '1.1', date: '2026-11-03' }, // 1.1 : vérification réelle, 60 % du net
  privacy:       { v: '1.1', date: '2026-11-03' }, // 1.1 : bases légales, durées, transferts, vérification des créatrices
  pricing:       { v: '1.1', date: '2026-11-03' }, // 1.1 : garantie de conformité, 60 % du net
  imageRights:   { v: '1.0', date: '2026-11-03' }, // autorisation de diffusion (séparée du contrat)
  cookies:       { v: '1.1', date: '2026-11-02' }, // 1.1 : mention reCAPTCHA / App Check retirée
  howItWorks:    { v: '1.0', date: '2026-10-30' },
  rules:         { v: '1.0', date: '2026-10-30' },
  removal:       { v: '1.0', date: '2026-10-30' },
  imprint:       { v: '1.0', date: '2026-10-30' },
  statement2257: { v: '1.0', date: '2026-10-30' }
};

/* ---------------- petits utilitaires ---------------- */
function hmCfLang(){ return (typeof LANG === 'string' && LANG) ? LANG : 'fr'; }
function hmCf(fr, en, es, it){
  const l = hmCfLang();
  if(l === 'fr') return fr;
  if(l === 'es') return es || en;
  if(l === 'it') return it || en;
  return en;
}
function hmCfEsc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function hmCfTimeout(promise, ms){
  return Promise.race([promise, new Promise(resolve => setTimeout(() => resolve('timeout'), ms))]);
}
function hmCfToast(msg){ try{ if(typeof toast === 'function') toast(msg); }catch(e){} }

/* =========================================================
   1. TEXTES LÉGAUX AJOUTÉS
   ========================================================= */
const HM_DOC_CREATOR_TERMS_FR = `1. Objet et acceptation
Les présentes conditions générales d'utilisation (CGU créatrices) s'appliquent à toute créatrice qui publie des contenus sur HoneymoonCherry. Elles complètent les CGU du site, la Charte des contenus (« Règles du site » et « Cadre légal & pratiques interdites ») et le contrat de collaboration signé avec HoneymoonCherry. La créatrice les accepte en cochant la case prévue lors de la création de son compte ; cette acceptation est enregistrée (date, version du texte).

2. Conditions d'accès
• Avoir 18 ans ou plus.
• Vérifier son identité avant toute publication : pièce d'identité officielle en cours de validité, selfie et vidéo pris en direct sur le site, vérifiés par HoneymoonCherry.
• Un compte par personne. Le compte est personnel : il ne peut être ni prêté, ni vendu, ni géré par une autre personne sans accord écrit de HoneymoonCherry.
• La créatrice exerce son activité de manière indépendante. Elle déclare elle-même ses revenus auprès des administrations compétentes (impôts, URSSAF).

3. Contenus autorisés
• Contenus gratuits et publics (photo de profil, stories, teasers, galerie gratuite) : lingerie, tenue sexy, danse sensuelle, sans nudité.
• Contenus payants, abonnement, lives et shows privés : la nudité est autorisée, uniquement entre adultes vérifiés et consentants.
• La créatrice ne publie que des contenus dont elle est l'auteure et la propriétaire.

4. Contenus et pratiques interdits
Tout contenu illégal est interdit, notamment : personne mineure ou paraissant mineure, absence de consentement, violence réelle, animaux, contenu diffusé pour se venger, trucage (deepfake) de l'image d'une autre personne, usurpation d'identité, rencontre physique ou prestation sexuelle tarifée. La liste complète figure dans la Charte des contenus. Toute violation grave entraîne la fermeture immédiate du compte et un signalement aux autorités (PHAROS).

5. Autres personnes visibles (co-apparaissantes)
Si une autre personne apparaît dans un contenu, la créatrice doit, AVANT la publication :
• le déclarer dans le formulaire d'ajout du contenu ;
• s'assurer que cette personne a 18 ans ou plus ;
• faire transmettre à HoneymoonCherry sa pièce d'identité et son consentement écrit et signé à la publication de ce contenu précis.
Un contenu montrant une personne non déclarée ou non vérifiée est retiré. Les documents sont conservés de manière sécurisée et ne sont accessibles qu'à l'administrateur.

6. Droit à l'image et propriété des contenus
• La créatrice reste propriétaire de ses contenus et de son image.
• Elle autorise HoneymoonCherry, de manière non exclusive et selon l'« Autorisation de diffusion » acceptée à l'inscription, à :
  – afficher ses contenus payants aux seuls membres qui les ont achetés ou qui sont abonnés, sur HoneymoonCherry uniquement ;
  – afficher ses contenus gratuits et publics sur la vitrine du site, réservée aux personnes majeures ;
  – présenter son profil public (pseudo, photo de profil, bio) dans le catalogue des agences partenaires, uniquement si elle l'a accepté.
• Aucune réutilisation publicitaire, en dehors du site ou sur les réseaux sociaux de HoneymoonCherry, sans un accord écrit séparé, contenu par contenu.
• Cette autorisation dure tant que le contenu est en ligne. Elle est révocable : la créatrice peut retirer un contenu à tout moment (article 7).

7. Retrait des contenus et fermeture du compte
• La créatrice peut supprimer un contenu à tout moment depuis son espace.
• Elle peut fermer son compte en respectant un préavis de 7 jours. Tous ses contenus sont retirés du site au plus tard à la fin de ce préavis.
• Les données nécessaires aux obligations légales (preuves d'âge et de consentement, données de connexion, pièces comptables) sont conservées pendant la durée légale, puis supprimées (voir la Politique de confidentialité).

8. Revenus
• Pour chaque contenu payant vendu : 60 % du montant net encaissé (hors taxes et hors commission du prestataire de paiement, d'environ 10 à 15 %) reviennent à la créatrice, 40 % à HoneymoonCherry.
• Le détail des ventes est visible dans l'espace créatrice. Les versements suivent les modalités prévues au contrat de collaboration.
• Les tokens des lives sont convertis selon les règles affichées dans l'espace créatrice.

9. Protection contre le vol de contenus
• Les membres ont l'interdiction de capturer, enregistrer ou republier les contenus (CGU, article 4).
• Les médias affichés en plein écran portent un filigrane au pseudo du membre qui les regarde.
• Si un contenu de la créatrice est republié ailleurs sans son accord, HoneymoonCherry l'aide à demander son retrait au site concerné.

10. Sécurité et signalement
• Mot de passe de 12 caractères minimum ; la double authentification est fortement recommandée, car le compte encaisse de l'argent.
• La créatrice peut signaler et bloquer un membre (harcèlement, menaces, chantage). Le compte du membre peut être suspendu ; chaque décision est tracée dans le journal de modération.
• En cas de menace ou de chantage à la diffusion, la créatrice peut aussi porter plainte et signaler sur PHAROS (www.internet-signalement.gouv.fr).

11. Comportement
Aucun rendez-vous physique, aucune prestation sexuelle tarifée, aucun paiement en dehors du site. Respect envers les membres et l'équipe.

12. Sanctions et contestation
Selon la gravité : avertissement, suspension de 7 ou 30 jours, fermeture du compte. Chaque décision est expliquée par écrit à la créatrice. Elle peut la contester via l'onglet « Mes plaintes » ; la décision est réexaminée sous 7 jours.

13. Données personnelles
Les données de la créatrice sont traitées selon la Politique de confidentialité. Les documents d'identité et de consentement sont stockés de manière sécurisée, avec un accès réservé à l'administrateur.

14. Modifications et droit applicable
Ces conditions peuvent être modifiées ; la créatrice est informée de toute nouvelle version, qu'elle doit accepter pour continuer à publier. Elles sont soumises au droit français.

Éditeur : Moudilou Prince (EI), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com`;

const HM_DOC_CREATOR_TERMS_EN = `1. Purpose and acceptance
These terms of use for creators apply to every creator who publishes content on HoneymoonCherry. They complement the site's Terms, the Content Charter ("Site Rules" and "Legal framework & prohibited practices") and the collaboration agreement signed with HoneymoonCherry. The creator accepts them by ticking the box when creating her account; this acceptance is recorded (date, text version).

2. Access conditions
• Be 18 or older.
• Verify her identity before any publication: valid official ID, live selfie and live video taken on the site, checked by HoneymoonCherry.
• One account per person. The account is personal: it may not be lent, sold or managed by someone else without HoneymoonCherry's written consent.
• The creator works independently and declares her own income to the competent authorities.

3. Allowed content
• Free and public content (profile photo, stories, teasers, free gallery): lingerie, sexy outfits, sensual dance, no nudity.
• Paid content, subscriptions, lives and private shows: nudity allowed, only between verified, consenting adults.
• The creator only publishes content she authored and owns.

4. Prohibited content and practices
All illegal content is prohibited, including: minors or persons appearing to be minors, lack of consent, real violence, animals, revenge content, deepfakes of another person, identity theft, physical meetings or paid sexual services. The full list is in the Content Charter. Any serious violation leads to immediate account closure and a report to the authorities (PHAROS).

5. Other people in content (co-performers)
If another person appears in content, the creator must, BEFORE publication:
• declare it in the content upload form;
• make sure that person is 18 or older;
• have that person send HoneymoonCherry their ID and their written, signed consent to the publication of that specific content.
Content showing an undeclared or unverified person is removed. Documents are stored securely and only the administrator can access them.

6. Image rights and content ownership
• The creator remains the owner of her content and her image.
• She authorises HoneymoonCherry, on a non-exclusive basis and under the "Image authorisation" accepted at sign-up, to:
  – show her paid content only to members who bought it or subscribed, on HoneymoonCherry only;
  – show her free and public content on the site's showcase, reserved for adults;
  – present her public profile (username, profile photo, bio) in the partner agencies catalogue, only if she agreed to it.
• No advertising reuse, outside the site or on HoneymoonCherry's social networks, without a separate written agreement, content by content.
• This authorisation lasts as long as the content is online. It is revocable: the creator can remove content at any time (article 7).

7. Content removal and account closure
• The creator can delete content at any time from her space.
• She can close her account with 7 days' notice. All her content is removed from the site at the latest at the end of that notice.
• Data required by law (age and consent records, connection data, accounting records) is kept for the legal period, then deleted (see the Privacy Policy).

8. Earnings
• For each paid content sold: 60% of the net amount collected (excluding taxes and the payment provider's fee, about 10 to 15%) goes to the creator, 40% to HoneymoonCherry.
• Sales details are visible in the creator space. Payouts follow the terms of the collaboration agreement.
• Live tokens are converted according to the rules shown in the creator space.

9. Protection against content theft
• Members are forbidden to capture, record or republish content (Terms, article 4).
• Media shown full screen carry a watermark with the viewing member's username.
• If the creator's content is republished elsewhere without her consent, HoneymoonCherry helps her request its removal from the site concerned.

10. Security and reporting
• Passwords of at least 12 characters; two-factor authentication is strongly recommended, as the account receives money.
• The creator can report and block a member (harassment, threats, blackmail). The member's account can be suspended; every decision is logged in the moderation log.

11. Conduct
No physical meetings, no paid sexual services, no payment outside the site. Respect towards members and the team.

12. Sanctions and appeals
Depending on severity: warning, 7- or 30-day suspension, account closure. Every decision is explained to the creator in writing. She can appeal through the "My complaints" tab; the decision is reviewed within 7 days.

13. Personal data
The creator's data is processed according to the Privacy Policy. ID and consent documents are stored securely, with access restricted to the administrator.

14. Changes and governing law
These terms may change; the creator is informed of any new version, which she must accept to keep publishing. They are governed by French law.

Publisher: Moudilou Prince (EI), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com`;

const HM_DOC_IMAGE_RIGHTS_FR = `Autorisation de diffusion de mon image et de mes contenus
En cochant la case prévue lors de son inscription, la créatrice, majeure et identifiée lors de la vérification de son identité, donne l'autorisation suivante. Son acceptation est enregistrée (version du texte, date, appareil).

1. Objet
J'autorise Moudilou Prince (EI), exploitant HoneymoonCherry, à diffuser les contenus que je publie moi-même sur mon espace (photos, vidéos, audios, lives et shows privés en direct).

2. Usages autorisés
• Contenus payants : visibles uniquement par les membres qui les ont achetés ou qui sont abonnés, sur HoneymoonCherry uniquement.
• Contenus gratuits : vitrine du site, réservée aux personnes majeures.
• Profil public dans le catalogue des agences partenaires : seulement si je coche la case prévue.

3. Usages interdits
Toute publicité, toute diffusion hors du site, sur les réseaux sociaux ou chez un tiers, sans un nouvel accord écrit, contenu par contenu. Aucun enregistrement des lives et des shows privés.

4. Territoire
Le site est accessible depuis les pays où il est ouvert, aux seules personnes majeures vérifiées.

5. Durée et retrait
Cette autorisation vaut tant que le contenu est en ligne. Je peux la retirer à tout moment en supprimant le contenu depuis mon espace ou en fermant mon compte. Un contenu déjà acheté peut rester accessible à son acheteur pendant 30 jours au plus après son retrait.

6. Gratuité de l'autorisation
Cette autorisation ne donne lieu à aucune rémunération distincte : mes revenus proviennent uniquement des ventes, selon le contrat de collaboration.

7. Liberté du consentement
Je donne cette autorisation librement, sans pression d'aucune personne. Je peux signaler toute contrainte à contact@honeymooncherry.com.

Éditeur : Moudilou Prince (EI), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com`;

const HM_DOC_IMAGE_RIGHTS_EN = `Authorisation to show my image and my content
By ticking the box at sign-up, the creator, an adult identified during her identity verification, gives the following authorisation. Her acceptance is recorded (text version, date, device).

1. Purpose
I authorise Moudilou Prince (EI), who runs HoneymoonCherry, to show the content I publish myself in my space (photos, videos, audios, lives and live private shows).

2. Authorised uses
• Paid content: visible only to members who bought it or subscribed, on HoneymoonCherry only.
• Free content: the site's showcase, reserved for adults.
• Public profile in the partner agencies catalogue: only if I tick the dedicated box.

3. Forbidden uses
Any advertising, any distribution outside the site, on social networks or by a third party, without a new written agreement, content by content. No recording of lives and private shows.

4. Territory
The site is accessible from the countries where it is open, to verified adults only.

5. Duration and withdrawal
This authorisation lasts as long as the content is online. I can withdraw it at any time by deleting the content from my space or closing my account. Content already purchased may remain available to its buyer for up to 30 days after its removal.

6. No separate payment
This authorisation gives rise to no separate payment: my earnings come only from sales, under the collaboration agreement.

7. Free consent
I give this authorisation freely, without pressure from anyone. I can report any coercion to contact@honeymooncherry.com.

Publisher: Moudilou Prince (EI), SIRET 101 467 942 00013, 18 Place Champlain, 14000 Caen, France — contact@honeymooncherry.com`;

const HM_DOC_COOKIES_FR = `Notre principe
HoneymoonCherry n'utilise aucun cookie publicitaire, aucun outil de mesure d'audience (pas de Google Analytics, pas de pixel Meta ou TikTok) et aucun bouton de réseau social intégré. C'est pour cela qu'aucun bandeau de consentement ne s'affiche : le site n'utilise que du stockage strictement nécessaire à son fonctionnement.

Ce qui est stocké sur ton appareil
• hm_lang — mémorise la langue choisie. Durée : jusqu'à ce que tu effaces les données du site.
• hm_currency_… — mémorise la devise d'affichage choisie. Durée : jusqu'à effacement.
• hm_guest_id — identifiant aléatoire qui permet de compter un seul « j'aime » par visiteur. Il n'est relié ni à ton nom ni à ton e-mail. Durée : jusqu'à effacement.
• hm_like_key — mémorise les contenus que tu as aimés. Durée : jusqu'à effacement.
• hm_rate_… — compteur anti-spam du nombre de messages envoyés dans la journée. Durée : 1 jour.
• hm_age_ok (session) — mémorise la vérification d'âge pendant ta visite. Effacé à la fermeture de l'onglet.
• hm_creator_slot (session) — garde l'espace créatrice ouvert pendant la visite. Effacé à la fermeture de l'onglet.
• Session de connexion (Firebase) — te garde connecté(e) pendant ta visite. Effacée à la fermeture du navigateur.

Services techniques
• Polices d'écriture : hébergées sur notre propre serveur ; aucune donnée n'est envoyée à Google Fonts.
• Firebase (Google Ireland Ltd) : nécessaire à ton compte et à la sécurité de la connexion.

Si nous ajoutons un jour un traceur non nécessaire
Un bandeau te sera présenté avant tout dépôt, avec un bouton « Tout refuser » aussi visible que « Tout accepter ». Ton choix sera gardé 6 mois et tu pourras le modifier à tout moment.

Effacer ces données
Tu peux supprimer à tout moment les données stockées par le site depuis les réglages de ton navigateur (« Effacer les données de navigation » ou « Données des sites »).`;

const HM_DOC_COOKIES_EN = `Our principle
HoneymoonCherry uses no advertising cookies, no audience measurement tools (no Google Analytics, no Meta or TikTok pixel) and no embedded social media buttons. That is why no consent banner is shown: the site only uses storage that is strictly necessary for it to work.

What is stored on your device
• hm_lang — remembers your language. Duration: until you clear the site's data.
• hm_currency_… — remembers your display currency. Duration: until cleared.
• hm_guest_id — random identifier used to count only one "like" per visitor. It is not linked to your name or e-mail. Duration: until cleared.
• hm_like_key — remembers the content you liked. Duration: until cleared.
• hm_rate_… — anti-spam counter of messages sent during the day. Duration: 1 day.
• hm_age_ok (session) — remembers the age check during your visit. Cleared when the tab closes.
• hm_creator_slot (session) — keeps the creator space open during the visit. Cleared when the tab closes.
• Login session (Firebase) — keeps you logged in during your visit. Cleared when the browser closes.

Technical services
• Fonts: hosted on our own server; no data is sent to Google Fonts.
• Firebase (Google Ireland Ltd): required for your account and login security.

If we ever add a non-essential tracker
A banner will be shown before anything is stored, with a "Reject all" button as visible as "Accept all". Your choice will be kept for 6 months and you can change it at any time.

Clearing this data
You can delete the data stored by the site at any time from your browser settings ("Clear browsing data" or "Site data").`;

const HM_DOC_HOW_FR = `HoneymoonCherry en bref
HoneymoonCherry est une plateforme réservée aux adultes où des créatrices vérifiées partagent des contenus exclusifs avec leurs membres : photos, vidéos, audios, abonnements, lives et shows privés à distance.

1. Qui peut entrer
• Les visiteurs : uniquement les personnes de 18 ans ou plus, après vérification de l'âge.
• Les membres : compte gratuit, pseudonyme autorisé ; seul l'e-mail est obligatoire.
• Les créatrices : identité vérifiée (pièce d'identité, selfie et vidéo en direct) et contrat signé avant toute publication.

2. Ce qui est visible, et où
• La vitrine publique ne montre aucune nudité : photo de profil, stories, teasers.
• Les contenus payants, l'abonnement, les lives et les shows privés peuvent contenir de la nudité, entre adultes vérifiés et consentants.
• Les contenus restent la propriété des créatrices. Les capturer ou les republier est interdit ; un filigrane au pseudo du membre est appliqué en plein écran.

3. Comment on paie
• Par carte bancaire, via un prestataire de paiement sécurisé spécialisé. HoneymoonCherry ne voit jamais ton numéro de carte.
• Libellé discret sur ton relevé : « HC Media ».
• L'abonnement se résilie en ligne, en quelques clics, depuis ton compte.
• 60 % du montant net d'un contenu (après la commission du prestataire de paiement) revient à la créatrice.

4. Comment on modère
• Chaque contenu et chaque profil peut être signalé avec le bouton « Signaler ».
• Contenu pouvant impliquer une personne mineure : retrait immédiat et signalement aux autorités (PHAROS).
• Autres signalements : traités sous 48 heures.
• Toute décision (retrait, suspension) peut être contestée via « Mes plaintes ».
• Rencontres physiques et prestations tarifées hors ligne : strictement interdites.

5. Tes données
• Aucun cookie publicitaire, aucun outil de pistage.
• Ta vérification d'âge est faite par un prestataire spécialisé : nous ne recevons que le résultat (« majeur : oui »), jamais ta pièce d'identité.
• Tu peux supprimer ton compte à tout moment depuis ton espace.

6. Une question, un problème
Onglet « Mes plaintes » sur le site, ou contact@honeymooncherry.com.`;

const HM_DOC_HOW_EN = `HoneymoonCherry in short
HoneymoonCherry is an adults-only platform where verified creators share exclusive content with their members: photos, videos, audios, subscriptions, lives and remote private shows.

1. Who can enter
• Visitors: only people aged 18 or over, after an age check.
• Members: free account, username allowed; only an e-mail address is required.
• Creators: verified identity (ID, live selfie and live video) and a signed agreement before any publication.

2. What is visible, and where
• The public showcase shows no nudity: profile photo, stories, teasers.
• Paid content, subscriptions, lives and private shows may contain nudity, between verified, consenting adults.
• Content remains the creators' property. Capturing or republishing it is forbidden; a watermark with the member's username is shown full screen.

3. How payment works
• By card, through a specialised secure payment provider. HoneymoonCherry never sees your card number.
• Discreet statement descriptor: "HC Media".
• Subscriptions can be cancelled online, in a few clicks, from your account.
• 60% of a content's net amount (after the payment provider's fee) goes to the creator.

4. How we moderate
• Every piece of content and every profile can be reported with the "Report" button.
• Content that may involve a minor: immediate removal and report to the authorities (PHAROS).
• Other reports: handled within 48 hours.
• Any decision (removal, suspension) can be appealed via "My complaints".
• Physical meetings and paid offline services: strictly forbidden.

5. Your data
• No advertising cookies, no tracking tools.
• Your age check is done by a specialised provider: we only receive the result ("adult: yes"), never your ID.
• You can delete your account at any time from your space.

6. A question, a problem
"My complaints" tab on the site, or contact@honeymooncherry.com.`;

(function hmInstallLegalDocs(){
  if(typeof LEGAL_DOCS !== 'object' || !LEGAL_DOCS) return;
  const pack = {
    fr: { creatorTerms: HM_DOC_CREATOR_TERMS_FR, cookies: HM_DOC_COOKIES_FR, howItWorks: HM_DOC_HOW_FR, imageRights: HM_DOC_IMAGE_RIGHTS_FR },
    en: { creatorTerms: HM_DOC_CREATOR_TERMS_EN, cookies: HM_DOC_COOKIES_EN, howItWorks: HM_DOC_HOW_EN, imageRights: HM_DOC_IMAGE_RIGHTS_EN }
  };
  // Espagnol / italien : version anglaise en attendant une traduction validée.
  pack.es = pack.en; pack.it = pack.en;
  Object.keys(pack).forEach(l => {
    LEGAL_DOCS[l] = LEGAL_DOCS[l] || {};
    Object.assign(LEGAL_DOCS[l], pack[l]);
  });
})();

/* Libellés (titres des pages, liens du pied de page) + message mot de passe */
(function hmInstallLabels(){
  const labels = {
    fr: { legalDocTitleCreatorTerms: 'CGU créatrices', legalDocTitleCookies: 'Cookies et stockage', legalDocTitleHowItWorks: 'Comment fonctionne HoneymoonCherry',
          legalLinkCreatorTerms: 'CGU créatrices', legalLinkCookies: 'Cookies', legalLinkHowItWorks: 'Comment ça marche', legalDocTitleImageRights: 'Autorisation de diffusion' },
    en: { legalDocTitleCreatorTerms: 'Creator terms', legalDocTitleCookies: 'Cookies and storage', legalDocTitleHowItWorks: 'How HoneymoonCherry works',
          legalLinkCreatorTerms: 'Creator terms', legalLinkCookies: 'Cookies', legalLinkHowItWorks: 'How it works', legalDocTitleImageRights: 'Image authorisation' },
    es: { legalDocTitleCreatorTerms: 'Condiciones para creadoras', legalDocTitleCookies: 'Cookies y almacenamiento', legalDocTitleHowItWorks: 'Cómo funciona HoneymoonCherry',
          legalLinkCreatorTerms: 'Condiciones creadoras', legalLinkCookies: 'Cookies', legalLinkHowItWorks: 'Cómo funciona', legalDocTitleImageRights: 'Image authorisation' },
    it: { legalDocTitleCreatorTerms: 'Condizioni per creatrici', legalDocTitleCookies: 'Cookie e archiviazione', legalDocTitleHowItWorks: 'Come funziona HoneymoonCherry',
          legalLinkCreatorTerms: 'Condizioni creatrici', legalLinkCookies: 'Cookie', legalLinkHowItWorks: 'Come funziona', legalDocTitleImageRights: 'Image authorisation' }
  };
  const pass = {
    fr: 'Le mot de passe doit contenir au moins 12 caractères, avec une majuscule, une minuscule, un chiffre et un caractère spécial.',
    en: 'Password must be at least 12 characters, with an uppercase letter, a lowercase letter, a number and a special character.',
    es: 'La contraseña debe tener al menos 12 caracteres, con una mayúscula, una minúscula, un número y un carácter especial.',
    it: 'La password deve contenere almeno 12 caratteri, con una maiuscola, una minuscola, un numero e un carattere speciale.'
  };
  try{
    Object.keys(labels).forEach(l => {
      if(typeof HM_I18N_EXTRA === 'object'){ HM_I18N_EXTRA[l] = HM_I18N_EXTRA[l] || {}; Object.assign(HM_I18N_EXTRA[l], labels[l]); }
      if(typeof HM_I18N_OVERRIDE === 'object'){ HM_I18N_OVERRIDE[l] = HM_I18N_OVERRIDE[l] || {}; HM_I18N_OVERRIDE[l].memberErrPassShort = pass[l]; }
    });
  }catch(e){ console.error('conformite labels error', e); }
})();

/* Liens du pied de page ajoutés dans index.html (CGU créatrices, Cookies, Comment ça marche) */
function hmWireExtraLegalLinks(){
  document.querySelectorAll('.hm-legal-extra[data-legal-doc]').forEach(btn => {
    const span = btn.querySelector('[data-i18n]');
    if(span && typeof t === 'function') span.textContent = t(span.dataset.i18n);
    btn.onclick = () => { if(typeof openLegalDoc === 'function') openLegalDoc(btn.dataset.legalDoc, false); };
  });
}
hmWireExtraLegalLinks();
// Liens vers un texte légal placés dans les cases à cocher (inscription)
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[data-hm-legal]');
  if(!a) return;
  e.preventDefault();
  e.stopPropagation();
  if(typeof openLegalDoc === 'function') openLegalDoc(a.dataset.hmLegal, false);
}, true);
document.addEventListener('change', (e) => {
  if(e.target && e.target.matches && e.target.matches('select.lang-select')) setTimeout(hmWireExtraLegalLinks, 400);
});

/* =========================================================
   2. VERSION + DATE EN TÊTE DE CHAQUE TEXTE
   ========================================================= */
function hmLegalVersionLine(docKey){
  const v = HM_LEGAL_VERSIONS[docKey];
  if(!v) return '';
  let d = v.date;
  try{
    const locale = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES', it: 'it-IT' }[hmCfLang()] || 'fr-FR';
    d = new Date(v.date + 'T12:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }catch(e){}
  return hmCf(`Version ${v.v} — en vigueur le ${d}`, `Version ${v.v} — effective ${d}`, `Versión ${v.v} — vigente desde el ${d}`, `Versione ${v.v} — in vigore dal ${d}`);
}

/* =========================================================
   3. PREUVES DES ACCEPTATIONS — collection « consents »
   Chaque document : qui (uid), type, texte et version acceptés, date (serveur),
   langue, navigateur. Création seulement : personne ne peut les modifier ni les
   supprimer depuis le site (voir firestore-rules-conformite.txt).
   ========================================================= */
async function hmRecordConsent(accountType, uid, type, payload){
  try{
    const store = accountType === 'member' ? memberDb : db;
    if(!store || !uid) return false;
    const docRef = store.collection('consents').add(Object.assign({
      uid, accountType, type, accepted: true,
      lang: hmCfLang(),
      ua: (navigator && navigator.userAgent) ? navigator.userAgent.slice(0, 300) : null,
      at: firebase.firestore.FieldValue.serverTimestamp()
    }, payload || {}));
    const r = await hmCfTimeout(docRef, 4000);
    return r !== 'timeout';
  }catch(e){
    console.error('consent record error', type, e);
    return false;
  }
}
function hmDocVersions(keys){
  const out = {};
  keys.forEach(k => { out[k] = (HM_LEGAL_VERSIONS[k] || {}).v || null; });
  return out;
}

/* =========================================================
   4. CASES À COCHER À L'INSCRIPTION
   ========================================================= */
function hmConsentTexts(type){
  const termsKeys = type === 'creator' ? ['creatorTerms', 'terms', 'privacy'] : ['terms', 'privacy', 'pricing'];
  const lk = (key, label) => `<a href="#" data-hm-legal="${key}" style="color:var(--rose, #e0566b);text-decoration:underline;">${hmCfEsc(label)}</a>`;
  const termsHtml = type === 'creator'
    ? hmCf(
        `J'ai 18 ans ou plus. J'ai lu et j'accepte les ${lk('creatorTerms', 'CGU créatrices')}, les ${lk('terms', 'CGU du site')} et la ${lk('privacy', 'politique de confidentialité')}.`,
        `I am 18 or older. I have read and accept the ${lk('creatorTerms', 'creator terms')}, the ${lk('terms', 'site terms')} and the ${lk('privacy', 'privacy policy')}.`)
    : hmCf(
        `J'ai 18 ans ou plus. J'ai lu et j'accepte les ${lk('terms', 'CGU')}, les ${lk('pricing', 'conditions de vente')} et la ${lk('privacy', 'politique de confidentialité')}.`,
        `I am 18 or older. I have read and accept the ${lk('terms', 'terms')}, the ${lk('pricing', 'terms of sale')} and the ${lk('privacy', 'privacy policy')}.`);
  const sensitive = type === 'creator'
    ? hmCf(
        "J'accepte expressément que HoneymoonCherry traite mes données d'identité et mes contenus, qui révèlent des informations sur ma vie sexuelle (données sensibles, article 9 du RGPD), pour vérifier mon identité et publier mes contenus. Je peux retirer ce consentement en fermant mon compte.",
        'I expressly agree that HoneymoonCherry processes my identity data and my content, which reveal information about my sex life (sensitive data, GDPR article 9), to verify my identity and publish my content. I can withdraw this consent by closing my account.')
    : hmCf(
        "J'accepte expressément que HoneymoonCherry traite les données de mon compte sur un site pour adultes, qui peuvent révéler des informations sur ma vie sexuelle (données sensibles, article 9 du RGPD), pour faire fonctionner mon compte. Je peux retirer ce consentement en supprimant mon compte.",
        'I expressly agree that HoneymoonCherry processes my account data on an adult website, which may reveal information about my sex life (sensitive data, GDPR article 9), to run my account. I can withdraw this consent by deleting my account.');
  // 03/11/2026 (demande explicite) : autorisation de diffusion, case séparée du contrat (créatrices)
  const imageRightsHtml = type === 'creator'
    ? hmCf(
        `J'autorise HoneymoonCherry à diffuser mon image et mes contenus selon l'${lk('imageRights', 'autorisation de diffusion')} (usages, durée, retrait à tout moment).`,
        `I authorise HoneymoonCherry to show my image and my content under the ${lk('imageRights', 'image authorisation')} (uses, duration, withdrawal at any time).`)
    : '';
  return { termsKeys, termsHtml, sensitive, imageRightsHtml };
}
function hmSignupConsentHtml(type){
  const tx = hmConsentTexts(type);
  const row = (id, html) => `
    <div class="member-check-row hm-consent-row" style="display:flex;gap:10px;align-items:flex-start;margin:10px 0;">
      <input type="checkbox" id="${id}" style="width:20px;height:20px;margin:1px 0 0;flex-shrink:0;">
      <label for="${id}" style="margin:0;text-transform:none;font-weight:400;font-size:12px;line-height:1.55;">${html}</label>
    </div>`;
  return `<div class="hm-consent-box" data-hm-consent="${type}">${row('hm-cs-' + type + '-terms', tx.termsHtml)}${row('hm-cs-' + type + '-sensitive', hmCfEsc(tx.sensitive))}${tx.imageRightsHtml ? row('hm-cs-' + type + '-image', tx.imageRightsHtml) : ''}</div>`;
}
function hmSignupConsentCheck(type){
  const a = document.getElementById('hm-cs-' + type + '-terms');
  const b = document.getElementById('hm-cs-' + type + '-sensitive');
  const c = document.getElementById('hm-cs-' + type + '-image'); // créatrices uniquement
  if(!a || !b) return ''; // formulaire sans cases (ne devrait pas arriver)
  if(!a.checked || !b.checked || (c && !c.checked)){
    return c
      ? hmCf('Coche les trois cases pour créer ton compte.', 'Tick all three boxes to create your account.')
      : hmCf('Coche les deux cases pour créer ton compte.', 'Tick both boxes to create your account.', 'Marca las dos casillas para crear tu cuenta.', 'Spunta le due caselle per creare il tuo account.');
  }
  return '';
}
async function hmRecordSignupConsents(type, uid){
  const tx = hmConsentTexts(type);
  const plain = (html) => html.replace(/<[^>]+>/g, '');
  await hmRecordConsent(type, uid, 'signup_terms', {
    docKeys: tx.termsKeys, versions: hmDocVersions(tx.termsKeys), text: plain(tx.termsHtml)
  });
  await hmRecordConsent(type, uid, 'sensitive_data', {
    docKeys: ['privacy'], versions: hmDocVersions(['privacy']), text: tx.sensitive
  });
  if(tx.imageRightsHtml){
    await hmRecordConsent(type, uid, 'image_rights', {
      docKeys: ['imageRights'], versions: hmDocVersions(['imageRights']), text: plain(tx.imageRightsHtml)
    });
  }
}
// Formulaire créatrice (statique dans index.html) : on ajoute les cases au-dessus du message d'erreur.
(function hmInjectCreatorSignupConsents(){
  const err = document.getElementById('creator-su-err');
  if(err && !document.getElementById('hm-cs-creator-terms')){
    err.insertAdjacentHTML('beforebegin', hmSignupConsentHtml('creator'));
  }
})();

/* Preuve de la renonciation au droit de rétractation (avant chaque paiement) */
async function hmRecordWaiverConsent(order){
  try{
    const u = memberAuth && memberAuth.currentUser;
    if(!u) return;
    const L = (typeof HM_WAIVER_TXT === 'object') ? (HM_WAIVER_TXT[hmCfLang()] || HM_WAIVER_TXT.en) : null;
    await hmRecordConsent('member', u.uid, 'withdrawal_waiver', {
      docKeys: ['pricing'], versions: hmDocVersions(['pricing']),
      text: L ? L.box : 'withdrawal waiver',
      order: {
        creatorId: order.creatorId || null, kind: order.kind || null, itemId: order.itemId || null,
        amount: (typeof order.amount === 'number') ? order.amount : Number(order.amount) || null,
        currency: order.currency || 'EUR'
      }
    });
  }catch(e){ console.error('waiver consent error', e); }
}

/* =========================================================
   5. CO-APPARAISSANTES (formulaire d'ajout de contenu payant)
   ========================================================= */
function hmCoPerformerHtml(){
  return `
    <div class="hm-coperf" style="margin:14px 0 6px;padding:12px;border:1px solid var(--border, #3a2a35);border-radius:12px;">
      <label style="display:block;margin-bottom:8px;">${hmCfEsc(hmCf('Qui apparaît dans ce contenu ?', 'Who appears in this content?', '¿Quién aparece en este contenido?', 'Chi appare in questo contenuto?'))}</label>
      <label style="display:flex;gap:8px;align-items:center;text-transform:none;font-weight:400;font-size:12.5px;margin:4px 0;">
        <input type="radio" name="hm-coperf-who" value="me" checked style="width:auto;"> ${hmCfEsc(hmCf('Seulement moi', 'Only me', 'Solo yo', 'Solo io'))}
      </label>
      <label style="display:flex;gap:8px;align-items:center;text-transform:none;font-weight:400;font-size:12.5px;margin:4px 0;">
        <input type="radio" name="hm-coperf-who" value="others" style="width:auto;"> ${hmCfEsc(hmCf('Moi et une ou plusieurs autres personnes', 'Me and one or more other people', 'Yo y una o más personas', 'Io e una o più altre persone'))}
      </label>
      <div id="hm-coperf-detail" style="display:none;margin-top:10px;">
        <input id="hm-coperf-names" maxlength="200" placeholder="${hmCfEsc(hmCf('Pseudo ou nom de chaque autre personne', 'Username or name of each other person', 'Nombre de cada persona', 'Nome di ogni altra persona'))}">
        <div style="display:flex;gap:10px;align-items:flex-start;margin-top:10px;">
          <input type="checkbox" id="hm-coperf-attest" style="width:20px;height:20px;margin:1px 0 0;flex-shrink:0;">
          <label for="hm-coperf-attest" style="margin:0;text-transform:none;font-weight:400;font-size:12px;line-height:1.55;">${hmCfEsc(hmCf(
            "Je certifie que chaque autre personne a 18 ans ou plus, a donné son accord pour ce contenu précis, et qu'elle envoie sa pièce d'identité et son consentement signé à contact@honeymooncherry.com avant la publication. Sans ces documents, le contenu sera retiré.",
            'I certify that every other person is 18 or older, agreed to this specific content, and is sending their ID and signed consent to contact@honeymooncherry.com before publication. Without these documents, the content will be removed.'))}</label>
        </div>
      </div>
    </div>`;
}
document.addEventListener('change', (e) => {
  if(e.target && e.target.name === 'hm-coperf-who'){
    const d = document.getElementById('hm-coperf-detail');
    if(d) d.style.display = e.target.value === 'others' ? 'block' : 'none';
  }
});
function hmCoPerformerCollect(){
  const sel = document.querySelector('input[name="hm-coperf-who"]:checked');
  if(!sel) return { ok: true, present: false, fields: {} };
  if(sel.value !== 'others') return { ok: true, present: false, fields: {} };
  const names = (document.getElementById('hm-coperf-names') || {}).value || '';
  const attest = document.getElementById('hm-coperf-attest');
  if(!names.trim()) return { ok: false, error: hmCf('Indique qui sont les autres personnes visibles.', 'Tell us who the other visible people are.') };
  if(!attest || !attest.checked) return { ok: false, error: hmCf('Coche la case de certification pour les autres personnes.', 'Tick the certification box for the other people.') };
  return { ok: true, present: true, names: names.trim().slice(0, 200), fields: {} };
}
async function hmRecordCoPerformerConsent(profileId, contentDocId, cp){
  try{
    const u = auth && auth.currentUser;
    if(!u || !cp) return;
    await hmRecordConsent('creator', u.uid, 'coperformer_declaration', {
      profileId, contentDocId: contentDocId || null,
      coPerformersPresent: !!cp.present,
      coPerformerNames: cp.present ? cp.names : '',
      reviewStatus: cp.present ? 'a_verifier' : 'sans_objet',
      text: cp.present ? 'Certification co-apparaissantes : 18+, accord, pièce d\'identité et consentement signé envoyés avant publication.' : 'Seulement la créatrice apparaît dans ce contenu.'
    });
  }catch(e){ console.error('coperformer consent error', e); }
}

/* =========================================================
   6. LIMITES D'ENVOI DE MESSAGES (anti-spam)
   Membres : 60 messages par conversation et par jour, 1 message toutes les 1,5 s.
   (Côté créatrice : seulement l'anti-rafale.) Complément serveur : voir les règles.
   ========================================================= */
const HM_CHAT_DAILY_LIMIT = 60;
const HM_CHAT_MIN_INTERVAL_MS = 1500;
let hmChatLastSendAt = 0;
function hmChatRateAllow(ctx){
  const now = Date.now();
  if(now - hmChatLastSendAt < HM_CHAT_MIN_INTERVAL_MS){
    hmCfToast(hmCf('Doucement… attends une seconde avant le prochain message.', 'Slow down… wait a second before the next message.'));
    return false;
  }
  if(ctx && ctx.viewerType === 'member'){
    const day = new Date().toISOString().slice(0, 10);
    const key = 'hm_rate_' + (ctx.profileId || '') + '_' + (ctx.memberUid || '') + '_' + day;
    let n = 0;
    try{ n = parseInt(localStorage.getItem(key) || '0', 10) || 0; }catch(e){}
    if(n >= HM_CHAT_DAILY_LIMIT){
      hmCfToast(hmCf(`Limite de ${HM_CHAT_DAILY_LIMIT} messages par jour atteinte pour cette conversation. Reviens demain.`, `Daily limit of ${HM_CHAT_DAILY_LIMIT} messages reached for this conversation. Come back tomorrow.`));
      return false;
    }
    try{
      localStorage.setItem(key, String(n + 1));
      // ménage des compteurs des jours précédents
      for(let i = localStorage.length - 1; i >= 0; i--){
        const k = localStorage.key(i);
        if(k && k.indexOf('hm_rate_') === 0 && k.slice(-10) !== day) localStorage.removeItem(k);
      }
    }catch(e){}
  }
  hmChatLastSendAt = now;
  return true;
}

/* =========================================================
   7. POT DE MIEL + PIÈGE TEMPOREL (formulaires publics)
   Un champ invisible que seuls les robots remplissent, et un envoi refusé
   s'il arrive moins de 1,5 s après l'affichage du formulaire.
   ========================================================= */
const HM_HP_BUTTONS = ['member-su-submit', 'creator-su-submit', 'apply-send', 'report-send', 'comment-submit', 'media-comments-submit'];
function hmHpInject(){
  HM_HP_BUTTONS.forEach(id => {
    const btn = document.getElementById(id);
    if(!btn || btn.dataset.hmHp) return;
    btn.dataset.hmHp = '1';
    btn.dataset.hmBorn = String(Date.now());
    const hp = document.createElement('input');
    hp.type = 'text';
    hp.id = 'hm-hp-' + id;
    hp.name = 'website';
    hp.tabIndex = -1;
    hp.autocomplete = 'off';
    hp.setAttribute('aria-hidden', 'true');
    hp.style.cssText = 'position:absolute!important;left:-9999px!important;top:auto;width:1px;height:1px;opacity:0;pointer-events:none;';
    btn.parentNode.insertBefore(hp, btn);
  });
}
function hmHpBlocked(btnId){
  const btn = document.getElementById(btnId);
  const hp = document.getElementById('hm-hp-' + btnId);
  if(hp && hp.value) return true;
  const born = btn ? parseInt(btn.dataset.hmBorn || '0', 10) : 0;
  return !!(born && Date.now() - born < 1500);
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest && e.target.closest('button');
  if(!btn || HM_HP_BUTTONS.indexOf(btn.id) === -1) return;
  if(hmHpBlocked(btn.id)){
    e.stopImmediatePropagation();
    e.preventDefault();
    console.warn('Envoi bloqué (anti-robots) :', btn.id);
  }
}, true);
document.addEventListener('keydown', (e) => {
  if(e.key !== 'Enter') return;
  const box = e.target.closest && e.target.closest('#member-modal-body');
  if(box && document.getElementById('member-su-submit') && hmHpBlocked('member-su-submit')){
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}, true);
hmHpInject();
if(window.MutationObserver){
  let hmHpScheduled = false;
  new MutationObserver(() => {
    if(hmHpScheduled) return;
    hmHpScheduled = true;
    requestAnimationFrame(() => { hmHpScheduled = false; hmHpInject(); });
  }).observe(document.body, { childList: true, subtree: true });
}

/* =========================================================
   8. FILIGRANE (médias en plein écran)
   ========================================================= */
function hmWatermarkLabel(){
  const u = memberAuth && memberAuth.currentUser;
  if(!u || u.isAnonymous) return '';
  const name = u.displayName || (u.email ? u.email.split('@')[0] : '') || u.uid.slice(0, 8);
  const d = new Date();
  const date = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
  return '@' + name + ' · HoneymoonCherry · ' + date;
}
function hmApplyWatermark(container){
  try{
    if(!container) return;
    const old = container.querySelector('.hm-watermark');
    if(old) old.remove();
    const label = hmWatermarkLabel();
    if(!label) return; // pas de membre connecté (créatrice, admin, visiteur) : pas de filigrane
    if(getComputedStyle(container).position === 'static') container.style.position = 'relative';
    const wm = document.createElement('div');
    wm.className = 'hm-watermark';
    wm.setAttribute('aria-hidden', 'true');
    wm.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:3;display:flex;flex-wrap:wrap;align-content:space-around;justify-content:space-around;';
    let cells = '';
    for(let i = 0; i < 12; i++){
      cells += `<span style="display:block;width:50%;text-align:center;transform:rotate(-24deg);color:rgba(255,255,255,.22);text-shadow:0 0 2px rgba(0,0,0,.35);font:600 13px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;padding:14px 0;">${hmCfEsc(label)}</span>`;
    }
    wm.innerHTML = cells;
    container.appendChild(wm);
  }catch(e){ console.error('watermark error', e); }
}

/* =========================================================
   9. REGISTRE DES TRAITEMENTS (RGPD art. 30) — admin uniquement
   À relire tous les 6 mois. Les lignes « à confirmer » sont à valider avec la juriste.
   ========================================================= */
const HM_REGISTRE = {
  updated: '2026-11-03',
  nextReview: '2027-04-30',
  controller: 'Moudilou Prince (EI) — 18 Place Champlain, 14000 Caen — contact@honeymooncherry.com — SIRET 101 467 942 00013',
  treatments: [
    ['Comptes membres', 'Créer et faire fonctionner le compte', 'Contrat + consentement explicite (art. 9)', 'E-mail, pseudo, mot de passe haché (Firebase), profil, favoris', 'Tant que le compte vit ; suppression après 3 ans sans connexion', 'Firebase (Google)'],
    ['Comptes créatrices', 'Gérer l\'activité des créatrices', 'Contrat + consentement explicite (art. 9)', 'E-mail, pseudo, profil, statistiques de vente', 'Durée de la relation, puis 1 an', 'Firebase (Google)'],
    ['Vérification d\'âge des visiteurs', 'Bloquer l\'accès des mineurs (loi SREN)', 'Obligation légale', 'Résultat « majeur : oui » seulement', 'Durée de la session', 'Prestataire spécialisé — à choisir (Go.cam en cours)'],
    ['Vérification d\'identité des créatrices et co-apparaissantes', 'Prouver l\'âge et l\'identité (exigence légale et des réseaux de cartes)', 'Consentement explicite (art. 9) + obligation légale', 'Pièce d\'identité, selfie et vidéo en direct, estimation d\'âge (indice), consentements signés', 'Durée de la relation + 5 ans ; 1 an si dossier refusé', 'Vérification manuelle HoneymoonCherry ; stockage privé Cloudflare R2'],
    ['Contrats et signatures', 'Prouver l\'accord avec chaque créatrice', 'Contrat', 'Nom, signature, date, version du contrat', 'Durée de la relation + 5 ans (prescription)', 'Firebase (Google)'],
    ['Preuves des acceptations (consents)', 'Prouver qui a accepté quel texte, quand', 'Obligation légale (preuve)', 'uid, type, texte, version, date, navigateur', 'Durée du compte + 5 ans', 'Firebase (Google)'],
    ['Contenus des créatrices', 'Publier et vendre les contenus', 'Contrat + consentement explicite', 'Photos, vidéos, audios, descriptions', 'Jusqu\'au retrait ; 7 jours max après fermeture du compte', 'Cloudflare R2 (États-Unis, DPF)'],
    ['Messagerie privée', 'Échanges membres / créatrices', 'Contrat', 'Messages, dates', '12 mois après le dernier message', 'Firebase (Google)'],
    ['Paiements et commandes', 'Encaisser, facturer, gérer les litiges', 'Contrat + obligation légale (comptabilité)', 'Commandes, montants, statut ; jamais le numéro de carte', '10 ans (pièces comptables)', 'Prestataire de paiement — à choisir (Epoch ou Verotel)'],
    ['Signalements et modération', 'Retirer les contenus illicites (LCEN, DSA)', 'Obligation légale', 'Signalement, contenu visé, décision, motif', '1 an après la décision (à confirmer)', 'Firebase (Google)'],
    ['Plaintes et litiges', 'Traiter les réclamations, médiation', 'Contrat + obligation légale', 'Messages, pièces, décisions', '5 ans', 'Firebase (Google)'],
    ['Journal de connexion', 'Conservation des données d\'identification (décrets 2021-1362 et 2021-1363)', 'Obligation légale', 'uid, adresse IP, date, type de compte, navigateur', '1 an (à confirmer avec la juriste)', 'Cloudflare Workers KV (États-Unis, DPF)'],
    ['Candidatures modèles', 'Étudier les candidatures', 'Mesures précontractuelles', 'Identité déclarée, motivation, réseaux', '2 ans après le dernier contact', 'Firebase (Google)'],
    ['Commentaires et « j\'aime » de la vitrine', 'Interaction publique', 'Intérêt légitime', 'Prénom ou pseudo, texte, identifiant visiteur aléatoire', 'Tant que le profil de la créatrice est en ligne', 'Firebase (Google)'],
    ['E-mails (notifications, invitations, décisions)', 'Prévenir l\'équipe et les utilisateurs', 'Intérêt légitime + contrat', 'E-mail, contenu du message', 'Selon la boîte contact@ (à purger régulièrement)', 'Messagerie Hostinger (contact@honeymooncherry.com)'],
    ['Journal d\'audit administrateur', 'Tracer les actions de l\'admin (sécurité)', 'Intérêt légitime + obligation de sécurité (art. 32)', 'Action, date, navigateur', '1 an', 'Firebase (Google)']
  ],
  processors: [
    ['Google Firebase (Google Ireland Ltd)', 'Base de données, comptes, connexion', 'Irlande / États-Unis', 'Clauses contractuelles types + Data Privacy Framework ; DPA accepté dans la console'],
    ['Hostinger International Ltd', 'Hébergement du site, serveur des lives, messagerie contact@ et nom de domaine (hébergement susceptible de changer)', 'Chypre (UE) — vérifier le pays du datacenter du VPS', 'DPA Hostinger à accepter'],
    ['Cloudflare, Inc.', 'Stockage des médias (R2), Workers, journal de connexion', 'États-Unis', 'Data Privacy Framework + DPA Cloudflare'],
    ['Prestataire de vérification d\'âge (à choisir, Go.cam en cours)', 'Vérification d\'âge des visiteurs', 'À vérifier', 'Contrat de traitement à signer'],
    ['Prestataire de paiement (Epoch ou Verotel, à choisir)', 'Paiements', 'À vérifier', 'Clauses contractuelles types à demander']
  ],
  security: [
    'Mots de passe : 12 caractères minimum avec 4 types de caractères ; stockage haché par Firebase Authentication',
    'Double authentification (TOTP) pour l\'admin, recommandée aux créatrices',
    'Sessions fermées à la fermeture du navigateur',
    'Règles Firestore par propriétaire ; preuves d\'acceptation non modifiables',
    'Pot de miel, limites de messages (captcha reCAPTCHA / App Check retiré le 02/11/2026)',
    'Filigrane au pseudo du membre ; contenus payants à servir par liens signés (chantier en cours)',
    'Journal d\'audit des actions admin ; journal de connexion',
    'Polices hébergées sur le site ; aucun traceur publicitaire',
    'Procédure en cas de fuite : CNIL sous 72 h (document « Procédure fuite de données »)'
  ]
};
function hmRefreshRegistreBtn(){
  let b = document.getElementById('admin-registre-btn');
  const anchor = document.getElementById('admin-tickets-btn') || document.getElementById('reports-panel-btn');
  if(!b && anchor && anchor.parentNode){
    b = document.createElement('button');
    b.id = 'admin-registre-btn';
    b.className = 'pill-link';
    b.style.cssText = 'display:none;margin-bottom:16px;margin-right:8px;border-radius:14px;';
    b.textContent = hmCf('Registre RGPD', 'GDPR register');
    anchor.parentNode.insertBefore(b, anchor.nextSibling);
    b.onclick = () => { if(typeof requireAdmin === 'function') requireAdmin(hmOpenRegistre); };
  }
  if(b) b.style.display = (typeof isAdmin === 'function' && isAdmin()) ? 'inline-flex' : 'none';
}
function hmOpenRegistre(){
  if(typeof isAdmin !== 'function' || !isAdmin()) return;
  document.getElementById('hm-registre-backdrop')?.remove();
  document.getElementById('hm-registre-modal')?.remove();
  const R = HM_REGISTRE;
  // CORRIGÉ : une fiche par traitement (lisible sur ordinateur ET mobile) au lieu d'un tableau coupé.
  const card = (labels, cols) => `<div style="border:1px solid var(--border,#3a2a35);border-radius:12px;padding:10px 12px;margin:0 0 8px;background:rgba(255,255,255,.03);">
      <div style="font-weight:700;font-size:13px;margin-bottom:6px;color:var(--honey,#D6A94E);">${hmCfEsc(cols[0])}</div>
      ${labels.slice(1).map((l, i) => `<div style="display:grid;grid-template-columns:120px 1fr;gap:8px;font-size:12px;line-height:1.5;padding:2px 0;"><span style="color:var(--text-muted,#aaa);">${hmCfEsc(l)}</span><span>${hmCfEsc(cols[i + 1])}</span></div>`).join('')}
    </div>`;
  const html = `
    <h3 style="margin-bottom:4px;">Registre des traitements (RGPD art. 30)</h3>
    <p style="font-size:11.5px;color:var(--text-muted);margin:0 0 12px;">Mis à jour le ${hmCfEsc(R.updated)} · prochaine revue : ${hmCfEsc(R.nextReview)}<br>Responsable : ${hmCfEsc(R.controller)}</p>
    <div style="max-height:62vh;overflow-y:auto;padding-right:4px;">
      <h4 style="margin:6px 0 8px;">Traitements (${R.treatments.length})</h4>
      ${R.treatments.map(r => card(['Traitement', 'Finalité', 'Base légale', 'Données', 'Durée', 'Sous-traitant'], r)).join('')}
      <h4 style="margin:16px 0 8px;">Sous-traitants (${R.processors.length})</h4>
      ${R.processors.map(r => card(['Prestataire', 'Rôle', 'Pays', 'Garantie / contrat'], r)).join('')}
      <h4 style="margin:16px 0 6px;">Mesures de sécurité</h4>
      <ul style="font-size:12px;line-height:1.6;padding-left:18px;margin:0;">${R.security.map(s => `<li>${hmCfEsc(s)}</li>`).join('')}</ul>
    </div>
    <div class="modal-actions"><button class="btn btn-primary btn-sm" id="hm-registre-close" style="flex:1;">Fermer</button></div>`;
  const bd = document.createElement('div');
  bd.className = 'modal-backdrop open';
  bd.id = 'hm-registre-backdrop';
  const box = document.createElement('div');
  box.className = 'modal-box open';
  box.id = 'hm-registre-modal';
  box.style.setProperty('max-width', 'min(760px, 94vw)', 'important');
  box.style.setProperty('width', 'min(760px, 94vw)', 'important');
  box.innerHTML = html;
  document.body.appendChild(bd);
  document.body.appendChild(box);
  const close = () => { bd.remove(); box.remove(); };
  bd.onclick = close;
  document.getElementById('hm-registre-close').onclick = close;
  if(typeof logAdminAudit === 'function') logAdminAudit('registre_rgpd_opened', null);
}
hmRefreshRegistreBtn();

/* =========================================================
   10. JOURNAL DE CONNEXION (décrets 2021-1362 / 2021-1363)
   À chaque nouvelle session d'un compte réel (membre, créatrice, admin), on envoie
   le jeton de connexion au Worker « connexions », qui vérifie le jeton et enregistre
   uid + adresse IP + date pendant 1 an. Rien n'est envoyé tant que l'adresse du
   Worker (HM_CONNEXION_LOG_URL) est vide.
   ========================================================= */
async function hmLogConnexion(user, accountType){
  try{
    if(!HM_CONNEXION_LOG_URL || !user || user.isAnonymous) return;
    const k = 'hm_cx_logged_' + user.uid;
    if(sessionStorage.getItem(k)) return;
    const idToken = await user.getIdToken();
    const res = await fetch(HM_CONNEXION_LOG_URL.replace(/\/$/, '') + '/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + idToken },
      body: JSON.stringify({ accountType })
    });
    if(res.ok) sessionStorage.setItem(k, '1');
  }catch(e){ console.error('connexion log error', e); }
}
try{ if(memberAuth) memberAuth.onAuthStateChanged(u => hmLogConnexion(u, 'member')); }catch(e){}
try{ if(auth) auth.onAuthStateChanged(u => hmLogConnexion(u, (typeof isAdmin === 'function' && isAdmin()) ? 'admin' : 'creator')); }catch(e){}

/* =========================================================
   12. CONTRAT CRÉATRICE — article 7 « Durée et résiliation »
   Aligne le préavis du contrat sur les CGU créatrices (7 jours pour la créatrice),
   ajoute le préavis de 30 jours côté HoneymoonCherry (règlement UE 2019/1150)
   et la fermeture immédiate en cas de manquement grave.
   Corrige aussi le nom du signataire : « Moudilou Prince (EI) », comme dans les mentions légales.
   ========================================================= */
(function hmPatchCreatorContract(){
  try{
    if(typeof CREATOR_CONTRACT_TEXT !== 'object' || !CREATOR_CONTRACT_TEXT) return;
    const R = {
      fr: [
        "7. Durée et résiliation\nCe contrat est valable jusqu'à résiliation par l'une des parties, avec un préavis de 15 jours notifié par écrit à contact@honeymooncherry.com.",
        "7. Durée et résiliation\nCe contrat est valable jusqu'à sa résiliation.\n• La créatrice peut y mettre fin à tout moment, en respectant un préavis de 7 jours notifié par écrit à contact@honeymooncherry.com. Elle peut supprimer ses contenus à tout moment depuis son espace ; tous ses contenus sont retirés du site au plus tard à la fin du préavis. Les sommes qui lui sont dues pour les ventes réalisées avant cette date lui sont versées selon les modalités habituelles.\n• HoneymoonCherry peut y mettre fin en respectant un préavis de 30 jours, avec une explication écrite des motifs.\n• En cas de manquement grave (notamment personne mineure, absence de consentement, contenu illicite, exploitation), HoneymoonCherry peut fermer le compte immédiatement, sans préavis. La décision est expliquée par écrit et peut être contestée via l'onglet « Mes plaintes »."
      ],
      en: [
        "7. Duration and termination\nThis agreement remains valid until terminated by either party, with 15 days' notice given in writing to contact@honeymooncherry.com.",
        "7. Duration and termination\nThis agreement remains valid until terminated.\n• The creator may end it at any time with 7 days' notice given in writing to contact@honeymooncherry.com. She can delete her content at any time from her space; all her content is removed from the site at the latest at the end of the notice period. Amounts owed to her for sales made before that date are paid according to the usual terms.\n• HoneymoonCherry may end it with 30 days' notice and a written statement of reasons.\n• In case of a serious breach (including minors, lack of consent, illegal content, exploitation), HoneymoonCherry may close the account immediately, without notice. The decision is explained in writing and can be appealed through the \"My complaints\" tab."
      ],
      es: [ "con un preaviso de 15 días notificado", "con un preaviso de 7 días notificado" ],
      it: [ "con un preavviso di 15 giorni notificato", "con un preavviso di 7 giorni notificato" ]
    };
    Object.keys(R).forEach(l => {
      if(typeof CREATOR_CONTRACT_TEXT[l] === 'string') CREATOR_CONTRACT_TEXT[l] = CREATOR_CONTRACT_TEXT[l].replace(R[l][0], R[l][1]).split('Prince Mickael Record').join('Moudilou Prince (EI)');
    });
  }catch(e){ console.error('creator contract patch error', e); }
})();
