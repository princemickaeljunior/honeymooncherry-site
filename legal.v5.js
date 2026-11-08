/* ================================================================
   CADRE LÉGAL & PRATIQUES INTERDITES — HoneymoonCherry
   Fichier à part (legal.js) : uniquement le texte + l'affichage de la page.
   Utilisé par : tableau de bord créatrice (onglet "Cadre légal"),
   espace membre (onglet "Cadre légal"), et Règles du site (bouton).
   Aucune dépendance au chargement : les fonctions de app.js (tr, LANG,
   escText) ne sont appelées qu'au moment de l'affichage.
   Version du texte : HM_LEGAL_VERSION. Document informatif, à faire
   relire par un avocat — il ne remplace pas un conseil juridique.
   ================================================================ */
const HM_LEGAL_VERSION = '2026-09-25';

/* Icônes SVG (trait fin, couleur héritée) */
const HM_LEGAL_ICONS = {
  minors: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4M12 16h.01"/>',
  animals: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.05Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10z"/>',
  consent: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11l2 2 4-4"/>',
  alert: '<path d="M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/>',
  chain: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="M4.93 4.93l14.14 14.14"/>',
  layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  gavel: '<path d="M14.5 12.5l-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  photo: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10.5l6-3.5v10l-6-3.5"/>',
  audio: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  live: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/>',
  privateShow: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
};
function hmLegalIcon(name, size, color){
  return `<svg width="${size || 18}" height="${size || 18}" viewBox="0 0 24 24" fill="none" stroke="${color || 'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block;">${HM_LEGAL_ICONS[name] || ''}</svg>`;
}

/* ---------------- CONTENU ----------------
   Chaque chapitre : intro, textes de loi (réf + ce que ça interdit + peine
   maximale), interdits sur le site, prévention, sanction sur le site. */
const HM_LEGAL_CHAPTERS = [
  {
    id: 'minors', icon: 'minors', zero: true,
    title: { fr: 'Mineurs — tolérance zéro absolue', en: 'Minors — absolute zero tolerance' },
    intro: {
      fr: "Toute image, vidéo, voix, texte ou mise en scène sexualisant une personne de moins de 18 ans est une infraction grave, partout dans le monde. La loi française vise aussi toute personne qui A L'ASPECT d'un mineur : le « jeu de rôle » ou le déguisement ne protège pas.",
      en: 'Any image, video, voice, text or scene that sexualises a person under 18 is a serious offence everywhere in the world. French law also covers anyone who LOOKS like a minor: "roleplay" or costumes offer no protection.'
    },
    laws: [
      { ref: 'Code pénal, art. 227-23', fr: "Fixer, enregistrer, transmettre, diffuser, consulter habituellement ou détenir l'image pornographique d'un mineur. S'applique aussi aux images d'une personne dont l'aspect physique est celui d'un mineur, sauf preuve qu'elle avait 18 ans.", en: 'Recording, transmitting, distributing, habitually viewing or possessing a pornographic image of a minor. Also applies to images of a person who looks like a minor, unless proven 18+.', pfr: "5 ans et 75 000 € ; 7 ans et 100 000 € via internet ; 10 ans et 500 000 € en bande organisée", pen: '5 years and €75,000; 7 years and €100,000 online; 10 years and €500,000 as an organised group' },
      { ref: 'Code pénal, art. 227-23-1', fr: "Pour un majeur, demander à un mineur de lui envoyer des images ou vidéos pornographiques de lui-même.", en: 'An adult asking a minor to send pornographic images or videos of themselves.', pfr: '7 ans et 100 000 € ; 10 ans et 150 000 € si moins de 15 ans', pen: '7 years and €100,000; 10 years and €150,000 if under 15' },
      { ref: 'Code pénal, art. 227-22-1', fr: 'Faire des propositions sexuelles à un mineur de 15 ans par un moyen de communication électronique (chat, DM, commentaire).', en: 'Making sexual proposals to a minor under 15 through electronic communication (chat, DM, comment).', pfr: '2 ans et 30 000 € ; 5 ans et 75 000 € si une rencontre a lieu', pen: '2 years and €30,000; 5 years and €75,000 if a meeting follows' },
      { ref: 'Code pénal, art. 227-22', fr: "Corruption de mineur (l'exposer à des contenus ou comportements sexuels). Aggravé si le contact a eu lieu par internet.", en: 'Corruption of a minor (exposing them to sexual content or behaviour). Aggravated when contact was made online.', pfr: '5 ans et 75 000 € ; 7 ans et 100 000 € si contact par internet', pen: '5 years and €75,000; 7 years and €100,000 if contact was online' },
      { ref: 'Code pénal, art. 227-24', fr: "Diffuser un message pornographique ou violent susceptible d'être vu par un mineur — même si le mineur a simplement déclaré avoir 18 ans.", en: 'Distributing a pornographic or violent message that a minor could see — even if the minor merely declared being 18.', pfr: '3 ans et 75 000 €', pen: '3 years and €75,000' },
      { ref: 'Directive 2011/93/UE · Convention de Lanzarote (Conseil de l’Europe, 2007)', fr: "Imposent à tous les pays de l'UE de punir la production, la diffusion et la consultation de contenus pédocriminels, et le « grooming » en ligne.", en: 'Require every EU country to punish producing, distributing and accessing child sexual abuse material, and online grooming.', pfr: 'Peines minimales harmonisées dans toute l’UE', pen: 'Minimum penalties harmonised across the EU' },
      { ref: 'États-Unis — 18 U.S.C. §§ 2251, 2252, 2258A', fr: "Production et diffusion de contenus pédocriminels ; obligation pour les plateformes de signaler tout cas au NCMEC (CyberTipline).", en: 'Production and distribution of child sexual abuse material; platforms must report every case to NCMEC (CyberTipline).', pfr: 'Jusqu’à 30 ans de prison (production)', pen: 'Up to 30 years in prison (production)' }
    ],
    banned: {
      fr: [
        "Toute personne de moins de 18 ans à l'écran, même en arrière-plan, même habillée, même quelques secondes.",
        'Jeu de rôle, costume ou mise en scène évoquant un mineur (« écolière », « petite », âge < 18 annoncé, doudous, cartables, etc.).',
        'Dessins, animations, images générées par IA ou poupées représentant un mineur de façon sexualisée.',
        "Mots, pseudos, titres ou hashtags qui évoquent un mineur (« teen » ambigu, « jeune », « 16 ans »…).",
        "Pour un membre : tenter de contacter, d'attirer ou de parler de sexualité avec un mineur, sur le site ou ailleurs."
      ],
      en: [
        'Anyone under 18 on screen, even in the background, even clothed, even for a few seconds.',
        'Roleplay, costume or staging suggesting a minor ("schoolgirl", "little", stated age under 18, plush toys, school bags, etc.).',
        'Drawings, animations, AI-generated images or dolls depicting a minor in a sexual way.',
        'Words, usernames, titles or hashtags suggesting a minor (ambiguous "teen", "young", "16 years old"…).',
        'For a member: trying to contact, lure or talk about sex with a minor, on the site or anywhere else.'
      ]
    },
    prevention: {
      fr: ['Vérifie ton décor avant chaque photo, vidéo ou live : aucune personne mineure dans la pièce ni à portée de voix.', 'Ferme la porte, coupe le live si un enfant entre dans la pièce.', "N'utilise jamais un vocabulaire ou un style qui laisse penser que tu es mineure."],
      en: ['Check your surroundings before every photo, video or live: no minor in the room or within earshot.', 'Close the door; stop the live immediately if a child enters the room.', 'Never use wording or a style that suggests you are a minor.']
    },
    sanction: { fr: "Fermeture définitive et immédiate du compte, sans préavis. Conservation des preuves et signalement aux autorités (PHAROS en France, NCMEC pour les États-Unis).", en: 'Immediate and permanent account closure, without notice. Evidence preserved and reported to the authorities (PHAROS in France, NCMEC in the United States).' }
  },
  {
    id: 'animals', icon: 'animals', zero: true,
    title: { fr: 'Zoophilie et animaux', en: 'Bestiality and animals' },
    intro: {
      fr: "Tout acte ou contenu à caractère sexuel impliquant un animal est interdit par la loi. Sur HoneymoonCherry, aucun animal ne doit être présent pendant un contenu ou un live à caractère sensuel.",
      en: 'Any sexual act or content involving an animal is prohibited by law. On HoneymoonCherry, no animal may be present during any sensual content or live.'
    },
    laws: [
      { ref: 'Code pénal, art. 521-1-1 (loi du 30 novembre 2021)', fr: 'Atteintes sexuelles sur un animal domestique, apprivoisé ou captif.', en: 'Sexual abuse of a domestic, tame or captive animal.', pfr: '3 ans et 45 000 € ; 4 ans et 60 000 € en présence d’un mineur, à plusieurs ou par le propriétaire', pen: '3 years and €45,000; 4 years and €60,000 if a minor is present, by several people or by the owner' },
      { ref: 'Code pénal, art. 521-1-2', fr: "Enregistrer des images de sévices sur un animal (complicité) ; les diffuser sur internet.", en: 'Recording images of animal abuse (complicity); distributing them online.', pfr: 'Diffusion : 2 ans et 30 000 €', pen: 'Distribution: 2 years and €30,000' },
      { ref: 'Code pénal, art. 227-24', fr: 'Vise expressément les messages pornographiques impliquant des animaux.', en: 'Expressly covers pornographic messages involving animals.', pfr: '3 ans et 75 000 €', pen: '3 years and €75,000' },
      { ref: 'Royaume-Uni — Criminal Justice and Immigration Act 2008, s. 63', fr: "Détenir des images pornographiques « extrêmes », dont la zoophilie et la nécrophilie, est un délit.", en: 'Possessing "extreme" pornographic images, including bestiality and necrophilia, is an offence.', pfr: 'Jusqu’à 2 à 3 ans selon les cas', pen: 'Up to 2 to 3 years depending on the case' }
    ],
    banned: {
      fr: ['Tout contact, geste ou mise en scène sexuelle avec un animal, réel ou simulé.', "Un animal présent dans le cadre pendant un contenu ou un live sensuel.", 'Textes, jeux de rôle ou demandes de membres évoquant la zoophilie.'],
      en: ['Any sexual contact, gesture or staging with an animal, real or simulated.', 'An animal in frame during sensual content or a live.', 'Texts, roleplay or member requests referring to bestiality.']
    },
    prevention: {
      fr: ['Sors ton animal de la pièce avant de commencer.', 'Refuse et signale immédiatement toute demande de ce type.'],
      en: ['Take your pet out of the room before you start.', 'Refuse and report any such request immediately.']
    },
    sanction: { fr: 'Fermeture définitive et immédiate, conservation des preuves et signalement aux autorités.', en: 'Immediate permanent closure, evidence preserved and reported to the authorities.' }
  },
  {
    id: 'consent', icon: 'consent', zero: true,
    title: { fr: 'Consentement, image des autres, deepfakes, chantage', en: 'Consent, other people’s images, deepfakes, blackmail' },
    intro: {
      fr: "Une personne ne peut apparaître, être entendue ou être imitée dans un contenu que si elle est majeure, vérifiée et d'accord par écrit. Diffuser, capturer, truquer ou menacer de publier une image intime est puni lourdement.",
      en: 'A person may only appear, be heard or be imitated in content if they are an adult, verified and have agreed in writing. Distributing, capturing, faking or threatening to publish an intimate image is heavily punished.'
    },
    laws: [
      { ref: 'Code pénal, art. 226-1', fr: "Capter, enregistrer ou transmettre sans consentement l'image ou les paroles d'une personne dans un lieu privé.", en: 'Capturing, recording or transmitting without consent the image or words of a person in a private place.', pfr: '1 an et 45 000 € ; 2 ans et 60 000 € par un (ex-)conjoint', pen: '1 year and €45,000; 2 years and €60,000 by an (ex-)partner' },
      { ref: 'Code pénal, art. 226-2-1', fr: "Diffuser sans accord une image ou un enregistrement à caractère sexuel — même si la personne avait accepté qu'il soit pris (« revenge porn »).", en: 'Distributing a sexual image or recording without consent — even if the person had agreed to it being taken ("revenge porn").', pfr: '2 ans et 60 000 €', pen: '2 years and €60,000' },
      { ref: 'Code pénal, art. 226-8-1 (loi SREN 2024)', fr: "Diffuser un montage ou un contenu généré par IA (deepfake) à caractère sexuel représentant une personne sans son consentement.", en: 'Distributing a sexual montage or AI-generated content (deepfake) depicting a person without consent.', pfr: '2 ans et 60 000 € ; 3 ans et 75 000 € en ligne', pen: '2 years and €60,000; 3 years and €75,000 online' },
      { ref: 'Code pénal, art. 312-10', fr: "Chantage, dont la « sextorsion » : exiger de l'argent, des images ou un acte en menaçant de révéler des contenus intimes.", en: 'Blackmail, including "sextortion": demanding money, images or an act by threatening to reveal intimate content.', pfr: '5 ans et 75 000 €', pen: '5 years and €75,000' },
      { ref: 'Code pénal, art. 222-33-2-2', fr: 'Harcèlement, y compris en ligne et en meute (messages répétés, insultes, menaces).', en: 'Harassment, including online and pile-ons (repeated messages, insults, threats).', pfr: "Jusqu'à 3 ans et 45 000 € en ligne", pen: 'Up to 3 years and €45,000 online' },
      { ref: 'Code de la propriété intellectuelle, art. L335-2', fr: "Publier le contenu d'une autre personne (vol de photos, de vidéos) : contrefaçon.", en: 'Publishing someone else’s content (stolen photos, videos): counterfeiting.', pfr: '3 ans et 300 000 €', pen: '3 years and €300,000' },
      { ref: 'Directive (UE) 2024/1385 · Règlement (UE) 2024/1689 (AI Act), art. 50', fr: "L'UE impose de punir le partage non consenti d'images intimes, les deepfakes sexuels et le cyberharcèlement ; les contenus truqués par IA doivent être signalés comme tels.", en: 'The EU requires punishing non-consensual sharing of intimate images, sexual deepfakes and cyber-harassment; AI-faked content must be labelled as such.', pfr: 'Transposition dans chaque pays de l’UE', pen: 'Being transposed in every EU country' },
      { ref: 'Code civil, art. 9 · RGPD, art. 9', fr: "Droit à l'image et au respect de la vie privée ; les données sur la vie sexuelle sont des données sensibles.", en: 'Right to one’s image and privacy; data about sex life is sensitive data.', pfr: 'Dommages et intérêts, sanctions CNIL', pen: 'Damages, data-protection authority fines' }
    ],
    banned: {
      fr: [
        "Toute personne à l'écran (même en arrière-plan) sans vérification d'identité et d'âge ET accord écrit enregistré par l'équipe.",
        'Caméra cachée, contenu filmé à l’insu de quelqu’un, voix d’un tiers enregistrée sans accord.',
        "Publier, revendre ou re-poster le contenu d'une autre créatrice ou de n'importe qui d'autre.",
        "Deepfakes, visages remplacés, voix clonées d'une personne réelle.",
        'Pour un membre : capturer, enregistrer, filmer ou partager un contenu du site, un live ou un show privé.',
        "Menacer de publier, demander de l'argent ou des images sous la pression (sextorsion)."
      ],
      en: [
        'Anyone on screen (even in the background) without identity and age verification AND written consent recorded by the team.',
        'Hidden cameras, filming someone without their knowledge, recording a third party’s voice without consent.',
        'Publishing, reselling or reposting content belonging to another creator or anyone else.',
        'Deepfakes, face swaps, cloned voices of a real person.',
        'For a member: capturing, recording, filming or sharing site content, a live or a private show.',
        'Threatening to publish, demanding money or images under pressure (sextortion).'
      ]
    },
    prevention: {
      fr: ['Ne montre jamais un document, une adresse, un reflet ou un détail qui permet de te retrouver.', "Garde une copie de chaque accord écrit d'une personne qui apparaît avec toi.", 'Si quelqu’un te menace : ne paie pas, garde les preuves (captures), signale-le et porte plainte.'],
      en: ['Never show a document, address, reflection or detail that could identify where you are.', 'Keep a copy of the written consent of anyone appearing with you.', 'If someone threatens you: do not pay, keep evidence (screenshots), report it and file a complaint.']
    },
    sanction: { fr: 'Retrait immédiat du contenu, fermeture définitive du compte, conservation des preuves et signalement aux autorités.', en: 'Immediate content removal, permanent account closure, evidence preserved and reported to the authorities.' }
  },
  {
    id: 'violence', icon: 'alert', zero: false,
    title: { fr: 'Violence, dignité et pratiques extrêmes', en: 'Violence, dignity and extreme practices' },
    intro: {
      fr: "Certains contenus sont interdits parce qu'ils portent atteinte à la dignité humaine ou montrent une violence réelle ou simulée. Les banques et réseaux de paiement (Mastercard, Visa) les interdisent aussi, même entre adultes consentants.",
      en: 'Some content is prohibited because it harms human dignity or shows real or simulated violence. Banks and card networks (Mastercard, Visa) also prohibit it, even between consenting adults.'
    },
    laws: [
      { ref: 'Code pénal, art. 227-24', fr: 'Messages violents ou portant gravement atteinte à la dignité humaine accessibles à un mineur.', en: 'Violent messages or messages seriously harming human dignity accessible to a minor.', pfr: '3 ans et 75 000 €', pen: '3 years and €75,000' },
      { ref: 'Code pénal, art. 225-17', fr: "Atteinte à l'intégrité d'un cadavre (nécrophilie).", en: 'Violating the integrity of a corpse (necrophilia).', pfr: '1 an et 15 000 €', pen: '1 year and €15,000' },
      { ref: 'Code pénal, art. 222-32', fr: "Exhibition sexuelle imposée à la vue d'autrui dans un lieu accessible au public.", en: 'Sexual exposure imposed on others in a place accessible to the public.', pfr: '1 an et 15 000 €', pen: '1 year and €15,000' },
      { ref: 'Loi du 29 juillet 1881, art. 24 · Code pénal, art. 421-2-5', fr: 'Provocation à la haine ou à la violence (origine, religion, sexe, orientation…) ; apologie du terrorisme.', en: 'Incitement to hatred or violence (origin, religion, sex, orientation…); glorifying terrorism.', pfr: "Jusqu'à 7 ans et 100 000 € (apologie en ligne)", pen: 'Up to 7 years and €100,000 (online glorification)' },
      { ref: 'Règles Mastercard (2021) et Visa pour les contenus adultes', fr: "Vérification d'âge et d'identité de chaque personne, consentement écrit, modération avant publication, contrôle des lives, traitement rapide des plaintes.", en: 'Age and identity verification of every person, written consent, pre-publication review, live monitoring, fast complaint handling.', pfr: 'Perte des moyens de paiement pour le site', pen: 'Loss of payment processing for the site' }
    ],
    banned: {
      fr: [
        'Viol, agression ou absence de consentement, même simulés ou joués.',
        "Personne endormie, inconsciente, droguée, ivre ou qui semble ne pas être en état de consentir.",
        'Inceste, même simulé ou en jeu de rôle (« beau-père », « demi-sœur »…).',
        'Étranglement, asphyxie, torture, mutilation, sang, blessures, armes utilisées de façon menaçante.',
        'Nécrophilie, excréments/scatologie, vomissements.',
        'Hypnose, contrainte, esclavage réel, humiliation grave portant atteinte à la dignité.',
        'Propos haineux, racistes, homophobes ; apologie de la violence ou du terrorisme ; usage ou vente de drogues.'
      ],
      en: [
        'Rape, assault or lack of consent, even simulated or acted.',
        'Anyone asleep, unconscious, drugged, drunk or appearing unable to consent.',
        'Incest, even simulated or in roleplay ("stepdad", "stepsister"…).',
        'Choking, asphyxiation, torture, mutilation, blood, injuries, weapons used in a threatening way.',
        'Necrophilia, excrement/scat, vomit.',
        'Hypnosis, coercion, real slavery, severe humiliation harming dignity.',
        'Hateful, racist or homophobic speech; glorifying violence or terrorism; drug use or dealing.'
      ]
    },
    prevention: {
      fr: ["Refuse poliment toute demande qui entre dans ces catégories, même contre un gros tip.", 'Reste sobre pendant tes contenus et tes lives.'],
      en: ['Politely refuse any request in these categories, even for a big tip.', 'Stay sober during your content and lives.']
    },
    sanction: { fr: 'Retrait du contenu et suspension ; fermeture définitive en cas de gravité ou de récidive.', en: 'Content removal and suspension; permanent closure if serious or repeated.' }
  },
  {
    id: 'exploitation', icon: 'chain', zero: true,
    title: { fr: 'Exploitation, traite, prostitution', en: 'Exploitation, trafficking, prostitution' },
    intro: {
      fr: "En France, la Cour de cassation juge que le live par webcam (« caming ») n'est pas de la prostitution parce qu'il n'y a aucun contact physique. C'est pour cette raison que toute rencontre, tout contact physique ou tout service sexuel tarifé en dehors de l'écran est strictement interdit sur HoneymoonCherry.",
      en: 'In France, the Court of Cassation rules that webcam performance ("camming") is not prostitution because there is no physical contact. This is why any meeting, physical contact or paid sexual service off-screen is strictly prohibited on HoneymoonCherry.'
    },
    laws: [
      { ref: 'Cour de cassation, crim., 18 mai 2022, n° 21-82.283', fr: "Sans contact physique, le caming n'est pas de la prostitution. Dès qu'il y a rencontre ou contact, le droit de la prostitution et du proxénétisme s'applique.", en: 'Without physical contact, camming is not prostitution. As soon as there is a meeting or contact, prostitution and pimping laws apply.', pfr: 'Jurisprudence de référence', pen: 'Leading case law' },
      { ref: 'Code pénal, art. 225-5', fr: "Proxénétisme : aider, tirer profit ou pousser quelqu'un à se prostituer.", en: 'Pimping: helping, profiting from or pushing someone into prostitution.', pfr: '7 ans et 150 000 €', pen: '7 years and €150,000' },
      { ref: 'Code pénal, art. 225-4-1', fr: "Traite des êtres humains : recruter, transporter, héberger ou contrôler une personne pour l'exploiter.", en: 'Human trafficking: recruiting, transporting, housing or controlling a person to exploit them.', pfr: '7 ans et 150 000 € (plus en cas d’aggravation)', pen: '7 years and €150,000 (more if aggravated)' },
      { ref: 'Code pénal, art. 611-1 et 225-12-1', fr: "Acheter un acte sexuel (payer une rencontre).", en: 'Buying a sexual act (paying for a meeting).', pfr: 'Amende jusqu’à 1 500 € ; délit en récidive ou si mineur', pen: 'Fine up to €1,500; criminal offence if repeated or if a minor' },
      { ref: 'États-Unis — FOSTA-SESTA 2018 (18 U.S.C. § 2421A)', fr: 'Une plateforme qui facilite la prostitution ou la traite engage sa responsabilité pénale.', en: 'A platform facilitating prostitution or trafficking is criminally liable.', pfr: 'Jusqu’à 10 à 25 ans', pen: 'Up to 10 to 25 years' }
    ],
    banned: {
      fr: [
        "Proposer, demander ou organiser une rencontre, une « escorte », un massage ou tout contact physique contre de l'argent.",
        "Échanger numéros, réseaux sociaux privés, adresses ou moyens de paiement hors du site pour contourner la plateforme.",
        "Une créatrice qui semble contrôlée, surveillée ou forcée par une autre personne.",
        'Un tiers qui gère le compte, encaisse les gains ou parle à la place de la créatrice sans autorisation déclarée.'
      ],
      en: [
        'Offering, requesting or arranging a meeting, "escort" service, massage or any physical contact for money.',
        'Exchanging phone numbers, private social accounts, addresses or payment methods off-site to bypass the platform.',
        'A creator who seems controlled, watched or forced by another person.',
        'A third party running the account, collecting earnings or speaking for the creator without declared authorisation.'
      ]
    },
    prevention: {
      fr: ["Si tu te sens forcée ou sous pression, parle-nous : contact@honeymooncherry.com. Tu peux aussi appeler le 17.", 'Ne partage jamais tes coordonnées personnelles avec un membre.'],
      en: ['If you feel forced or under pressure, talk to us: contact@honeymooncherry.com. You can also call 112.', 'Never share your personal contact details with a member.']
    },
    sanction: { fr: "Fermeture définitive ; en cas de soupçon de traite ou d'exploitation, signalement aux autorités.", en: 'Permanent closure; any suspected trafficking or exploitation is reported to the authorities.' }
  },
  {
    id: 'access', icon: 'lock', zero: false,
    title: { fr: 'Protection des mineurs à l’accès et obligations du site', en: 'Protecting minors from access, and site obligations' },
    intro: {
      fr: "Les sites pour adultes doivent empêcher les mineurs d'accéder aux contenus et retirer vite les contenus illicites qu'on leur signale. HoneymoonCherry applique ces obligations — et chaque membre aussi a un rôle.",
      en: 'Adult sites must prevent minors from accessing content and quickly remove illegal content reported to them. HoneymoonCherry applies these duties — and every member has a role too.'
    },
    laws: [
      { ref: 'Loi SREN n° 2024-449 du 21 mai 2024 · Référentiel Arcom (délib. n° 2024-20 du 9 octobre 2024)', fr: "Vérification d'âge fiable obligatoire (une simple case « j'ai 18 ans » ne suffit pas). L'Arcom peut faire bloquer ou déréférencer un site qui ne respecte pas ces règles.", en: 'Reliable age verification is mandatory (a simple "I am 18" box is not enough). The regulator Arcom can have a non-compliant site blocked or delisted.', pfr: 'Blocage du site et sanctions financières', pen: 'Site blocking and financial penalties' },
      { ref: 'Loi n° 2004-575 (LCEN), art. 6', fr: "L'hébergeur doit retirer promptement un contenu manifestement illicite dès qu'il lui est signalé, et aider à lutter contre la pédocriminalité.", en: 'The host must promptly remove clearly illegal content once reported and help fight child sexual abuse.', pfr: 'Responsabilité pénale et civile du site', pen: 'Criminal and civil liability of the site' },
      { ref: 'Règlement (UE) 2022/2065 (DSA), art. 16, 18 et 28', fr: 'Bouton de signalement obligatoire, signalement aux autorités de toute infraction menaçant la vie ou la sécurité, protection renforcée des mineurs.', en: 'Mandatory reporting tool, reporting to authorities any offence threatening life or safety, stronger protection of minors.', pfr: "Amendes jusqu'à 6 % du chiffre d'affaires mondial", pen: 'Fines up to 6% of global turnover' },
      { ref: 'Royaume-Uni — Online Safety Act 2023', fr: "Vérification d'âge « très efficace » exigée pour les contenus pour adultes accessibles depuis le Royaume-Uni.", en: '"Highly effective" age assurance required for adult content accessible from the UK.', pfr: 'Amendes et blocage', pen: 'Fines and blocking' },
      { ref: 'États-Unis — 18 U.S.C. § 2257', fr: "Registre de l'identité et de la date de naissance de chaque personne apparaissant dans un contenu sexuellement explicite.", en: 'Records of the identity and date of birth of every person appearing in sexually explicit content.', pfr: "Jusqu'à 5 ans (10 ans en récidive)", pen: 'Up to 5 years (10 years if repeated)' }
    ],
    banned: {
      fr: ["Prêter, vendre ou partager son compte (membre ou créatrice).", "Laisser un mineur regarder un contenu ou utiliser ton appareil connecté au site.", 'Contourner la vérification d’âge ou d’identité (faux document, compte d’une autre personne).'],
      en: ['Lending, selling or sharing your account (member or creator).', 'Letting a minor watch content or use your device logged in to the site.', 'Bypassing age or identity verification (fake document, someone else’s account).']
    },
    prevention: {
      fr: ['Verrouille ton téléphone et ton ordinateur ; déconnecte-toi sur un appareil partagé.', 'Active un contrôle parental sur les appareils utilisés par des enfants.'],
      en: ['Lock your phone and computer; log out on shared devices.', 'Turn on parental controls on devices used by children.']
    },
    sanction: { fr: 'Suspension ou fermeture du compte selon la gravité.', en: 'Account suspension or closure depending on severity.' }
  }
];

/* Règles par format (photos, vidéos, audio, live public, show privé) */
const HM_LEGAL_FORMATS = [
  { icon: 'photo', title: { fr: 'Photos', en: 'Photos' },
    fr: ['Toute personne visible est majeure, vérifiée et d’accord par écrit (art. 227-23, 226-1).', 'Uniquement tes propres photos : jamais celles d’une autre personne (art. L335-2 CPI).', 'Pas de retouche ou d’IA qui rajeunit, ni de montage d’une personne réelle (art. 226-8-1).', "Aucun élément qui te localise : papier, adresse, plaque, vue de la fenêtre.", 'Chaque photo est vérifiée par l’équipe avant publication.'],
    en: ['Every visible person is an adult, verified and has agreed in writing (art. 227-23, 226-1).', 'Only your own photos: never someone else’s (IP Code art. L335-2).', 'No editing or AI that makes anyone look younger, no montage of a real person (art. 226-8-1).', 'Nothing that reveals your location: papers, address, number plate, window view.', 'Every photo is reviewed by the team before publication.'] },
  { icon: 'video', title: { fr: 'Vidéos', en: 'Videos' },
    fr: ["Mêmes règles que les photos, sur toute la durée de la vidéo, y compris l'arrière-plan et le son.", 'Aucune scène de violence, de non-consentement ou d’inceste, même jouée (voir chapitre « Violence »).', 'Deepfake ou vidéo générée par IA d’une personne réelle interdits ; toute vidéo modifiée par IA doit être signalée comme telle (AI Act, art. 50).', "Vidéo tournée dans un lieu public : risque d'exhibition sexuelle (art. 222-32) — interdit."],
    en: ['Same rules as photos, for the whole length of the video, including background and sound.', 'No scenes of violence, non-consent or incest, even acted (see "Violence" chapter).', 'Deepfakes or AI-generated videos of a real person are prohibited; any AI-edited video must be labelled as such (AI Act, art. 50).', 'Filming in a public place: risk of sexual exposure offence (art. 222-32) — prohibited.'] },
  { icon: 'audio', title: { fr: 'Audio et messages vocaux', en: 'Audio and voice messages' },
    fr: ["Aucune voix d'enfant, même en fond sonore, pendant un contenu sensuel.", "Pas d'enregistrement de la voix d'un tiers sans son accord (art. 226-1 : les paroles sont protégées comme l'image).", 'Pas de voix clonée ou imitée par IA d’une personne réelle (art. 226-8-1).', 'Aucun récit ou jeu de rôle audio évoquant un mineur, un animal, un inceste ou une contrainte.'],
    en: ['No child’s voice, even in the background, during sensual content.', 'No recording of a third party’s voice without consent (art. 226-1: words are protected like images).', 'No AI-cloned or imitated voice of a real person (art. 226-8-1).', 'No audio story or roleplay involving a minor, an animal, incest or coercion.'] },
  { icon: 'live', title: { fr: 'Live public', en: 'Public live' },
    fr: ["Le live est vu en direct par des inconnus : c'est le format le plus surveillé (règles des réseaux de paiement).", 'Coupe immédiatement le live si une personne non vérifiée, un enfant ou un animal entre dans le champ.', "Jamais de live depuis un lieu public ou visible de l'extérieur (art. 222-32).", 'L’équipe peut interrompre un live à tout moment en cas de manquement.', 'Membres : enregistrer ou capturer un live est interdit (art. 226-1, 226-2-1, L335-2).'],
    en: ['A live is watched in real time by strangers: it is the most closely monitored format (card network rules).', 'Stop the live immediately if an unverified person, a child or an animal enters the frame.', 'Never go live from a public place or anywhere visible from outside (art. 222-32).', 'The team can interrupt a live at any time in case of a breach.', 'Members: recording or capturing a live is prohibited (art. 226-1, 226-2-1, L335-2).'] },
  { icon: 'privateShow', title: { fr: 'Show privé', en: 'Private show' },
    fr: ["Un show privé reste soumis à TOUTES les lois ci-dessus : « privé » ne veut pas dire « sans règles ».", 'La créatrice peut refuser toute demande et arrêter le show si le membre insiste sur une pratique interdite.', "Aucune rencontre, aucun échange de coordonnées, aucun paiement hors du site (voir « Exploitation »).", 'Caméra du membre : uniquement s’il le choisit ; la créatrice ne l’enregistre jamais.', "Enregistrer, filmer ou diffuser un show privé est interdit par la loi (art. 226-1 et 226-2-1) et entraîne la fermeture du compte.", 'Signalement possible à tout moment avec le bouton « Signaler » : les deux parties sont protégées.'],
    en: ['A private show is subject to ALL the laws above: "private" does not mean "no rules".', 'The creator can refuse any request and stop the show if the member insists on a prohibited practice.', 'No meetings, no exchange of contact details, no payment outside the site (see "Exploitation").', 'Member’s camera: only if they choose; the creator never records it.', 'Recording, filming or distributing a private show is prohibited by law (art. 226-1 and 226-2-1) and leads to account closure.', 'Either side can report at any time with the "Report" button: both are protected.'] }
];

/* Barème des sanctions sur le site */
const HM_LEGAL_SANCTIONS = [
  { level: 1, fr: ['Rappel et retrait', 'Manquement léger ou involontaire : le contenu est retiré, un rappel des règles est envoyé.'], en: ['Reminder and removal', 'Minor or unintentional breach: content removed, rules reminder sent.'] },
  { level: 2, fr: ['Suspension temporaire', 'Manquement répété ou plus grave : compte suspendu de 7 à 30 jours, lives et show privé bloqués.'], en: ['Temporary suspension', 'Repeated or more serious breach: account suspended for 7 to 30 days, lives and private shows blocked.'] },
  { level: 3, fr: ['Fermeture définitive', 'Manquement grave ou récidive après suspension : compte fermé, nouvelle inscription refusée.'], en: ['Permanent closure', 'Serious breach or repeat after suspension: account closed, new sign-up refused.'] },
  { level: 4, fr: ['Tolérance zéro + autorités', "Mineur, animal, absence de consentement, exploitation : fermeture immédiate sans préavis, preuves conservées, signalement aux autorités (PHAROS, NCMEC) et coopération avec la justice. Les gains liés à ces contenus peuvent être bloqués pendant l'enquête, dans le respect des CGU et de la loi."], en: ['Zero tolerance + authorities', 'Minor, animal, lack of consent, exploitation: immediate closure without notice, evidence preserved, reported to the authorities (PHAROS, NCMEC) and cooperation with the courts. Earnings linked to such content may be withheld during the investigation, in accordance with the Terms and the law.'] }
];

/* Où signaler */
const HM_LEGAL_REPORT = {
  fr: [
    ['Sur HoneymoonCherry', 'Bouton « Signaler » (profil, message, live, show privé) ou contact@honeymooncherry.com. Chaque signalement est examiné en priorité.'],
    ['Danger immédiat', '17 (police) ou 112 (urgence européenne).'],
    ['PHAROS', 'internet-signalement.gouv.fr — plateforme officielle de la police pour signaler un contenu illicite en ligne.'],
    ['Enfant en danger', '119 — Allô Enfance en danger (gratuit, 24 h/24).'],
    ['Violences numériques', '3018 — harcèlement, chantage, images intimes diffusées (gratuit).'],
    ['Point de Contact', 'pointdecontact.net — signalement de contenus pédocriminels (membre du réseau européen INHOPE).'],
    ['International', 'NCMEC CyberTipline : report.cybertip.org (États-Unis) · réseau INHOPE dans chaque pays.']
  ],
  en: [
    ['On HoneymoonCherry', '"Report" button (profile, message, live, private show) or contact@honeymooncherry.com. Every report is reviewed as a priority.'],
    ['Immediate danger', '112 (European emergency number) or your local police number.'],
    ['PHAROS (France)', 'internet-signalement.gouv.fr — official police platform to report illegal online content.'],
    ['Child in danger (France)', '119 — free, 24/7.'],
    ['Online violence (France)', '3018 — harassment, blackmail, leaked intimate images (free).'],
    ['Point de Contact', 'pointdecontact.net — reporting child sexual abuse material (member of the European INHOPE network).'],
    ['International', 'NCMEC CyberTipline: report.cybertip.org (United States) · INHOPE hotlines in every country.']
  ]
};

/* ---------------- AFFICHAGE ---------------- */
function hmLegalL(o){ return (typeof LANG !== 'undefined' && LANG === 'fr') ? o.fr : o.en; }
function hmLegalT(fr, en){ return (typeof LANG !== 'undefined' && LANG === 'fr') ? fr : en; }
function hmLegalEsc(s){ return typeof escText === 'function' ? escText(s) : String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const HM_LEGAL_CSS = `
    .hm-legal{--lg-gold:#d9b765;--lg-red:#e0566b;--lg-line:rgba(217,183,101,.22);color:var(--text,#eee);max-width:760px;font-size:13.5px;line-height:1.65;}
    .hm-legal h2{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:22px;margin:0 0 4px;letter-spacing:-.005em;}
    .hm-legal .lg-sub{color:var(--text-muted,#aaa);font-size:12px;margin:0 0 16px;}
    .hm-legal .lg-warn{display:flex;gap:10px;align-items:flex-start;border:1px solid rgba(224,86,107,.45);background:rgba(224,86,107,.08);border-radius:14px;padding:12px 14px;margin:0 0 18px;font-size:12.5px;}
    .hm-legal .lg-toc{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;margin:0 0 20px;}
    .hm-legal .lg-toc button{display:flex;align-items:center;gap:8px;text-align:left;background:rgba(255,255,255,.03);border:1px solid var(--lg-line);color:inherit;border-radius:10px;padding:8px 10px;font-size:12.5px;cursor:pointer;}
    .hm-legal .lg-toc button:hover{border-color:var(--lg-gold);}
    .hm-legal details{border:1px solid var(--lg-line);border-radius:16px;margin:0 0 12px;background:rgba(0,0,0,.18);overflow:hidden;}
    .hm-legal summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:14px 16px;font-weight:700;font-size:14.5px;}
    .hm-legal summary::-webkit-details-marker{display:none;}
    .hm-legal summary .lg-num{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--lg-gold);min-width:28px;}
    .hm-legal summary .lg-zero{margin-left:auto;font-size:10px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#fff;background:var(--lg-red);border-radius:999px;padding:3px 9px;white-space:nowrap;}
    .hm-legal summary .lg-chev{margin-left:auto;flex-shrink:0;transition:transform .2s;color:var(--lg-gold);}
    .hm-legal summary .lg-zero + .lg-chev{margin-left:8px;}
    .hm-legal details[open] summary .lg-chev{transform:rotate(180deg);}
    .hm-legal .lg-body{padding:0 16px 16px;}
    .hm-legal .lg-intro{margin:0 0 14px;color:var(--text,#eee);}
    .hm-legal .lg-h{display:flex;align-items:center;gap:7px;font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--lg-gold);margin:16px 0 8px;}
    .hm-legal .lg-law{border-left:3px solid var(--lg-gold);background:rgba(217,183,101,.06);border-radius:0 10px 10px 0;padding:9px 12px;margin:0 0 8px;}
    .hm-legal .lg-law b{display:block;font-size:12.5px;color:var(--lg-gold);margin-bottom:2px;}
    .hm-legal .lg-law .lg-pen{display:inline-block;margin-top:5px;font-size:11.5px;font-weight:700;color:#ffb3bf;}
    .hm-legal ul{margin:0;padding-left:18px;}
    .hm-legal li{margin:0 0 5px;}
    .hm-legal .lg-banned li::marker{color:var(--lg-red);}
    .hm-legal .lg-sanction{border:1px solid rgba(224,86,107,.4);border-radius:10px;padding:9px 12px;font-size:12.5px;background:rgba(224,86,107,.06);}
    .hm-legal .lg-level{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--lg-line);border-radius:12px;padding:10px 12px;margin:0 0 8px;}
    .hm-legal .lg-level .lg-badge{flex-shrink:0;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;color:#1a1206;background:var(--lg-gold);}
    .hm-legal .lg-level.lv4 .lg-badge{background:var(--lg-red);color:#fff;}
    @media (max-width: 640px){
      .hm-legal summary{flex-wrap:wrap;gap:6px 8px;padding:12px 12px;font-size:13.5px;}
      .hm-legal summary > span:nth-of-type(2){flex:1 1 140px;min-width:0;}
      .hm-legal summary .lg-zero{order:5;margin-left:36px;font-size:9.5px;padding:2px 8px;}
      .hm-legal summary .lg-chev{order:4;}
      .hm-legal .lg-toc{grid-template-columns:1fr;}
    }
    .hm-legal .lg-foot{font-size:11px;color:var(--text-muted,#aaa);margin-top:18px;border-top:1px solid var(--lg-line);padding-top:12px;}
  `;
function hmLegalEnsureStyle(){
  const old = document.getElementById('hm-legal-style');
  if(old && old.tagName === 'STYLE') return;
  const st = document.createElement('style');
  st.id = 'hm-legal-style';
  st.textContent = HM_LEGAL_CSS;
  document.head.appendChild(st);
}
function hmLegalChapterHtml(num, ch){
  const T = hmLegalT;
  return `
    <details id="hm-legal-ch-${ch.id}">
      <summary><span class="lg-num">${String(num).padStart(2, '0')}</span>${hmLegalIcon(ch.icon, 18, '#d9b765')}<span>${hmLegalEsc(hmLegalL(ch.title))}</span>${ch.zero ? `<span class="lg-zero">${T('Tolérance zéro', 'Zero tolerance')}</span>` : ''}<svg class="lg-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>
      <div class="lg-body">
        <p class="lg-intro">${hmLegalEsc(hmLegalL(ch.intro))}</p>
        <div class="lg-h">${hmLegalIcon('book', 13)} ${T('Ce que dit la loi', 'What the law says')}</div>
        ${ch.laws.map(l => `<div class="lg-law"><b>${hmLegalEsc(l.ref)}</b>${hmLegalEsc(T(l.fr, l.en))}<br><span class="lg-pen">${T('Peine maximale', 'Maximum penalty')} : ${hmLegalEsc(T(l.pfr, l.pen))}</span></div>`).join('')}
        <div class="lg-h">${hmLegalIcon('ban', 13)} ${T('Interdit sur HoneymoonCherry', 'Prohibited on HoneymoonCherry')}</div>
        <ul class="lg-banned">${hmLegalL(ch.banned).map(x => `<li>${hmLegalEsc(x)}</li>`).join('')}</ul>
        <div class="lg-h">${hmLegalIcon('bulb', 13)} ${T('Prévention', 'Prevention')}</div>
        <ul>${hmLegalL(ch.prevention).map(x => `<li>${hmLegalEsc(x)}</li>`).join('')}</ul>
        <div class="lg-h">${hmLegalIcon('gavel', 13)} ${T('Sanction sur le site', 'Sanction on the site')}</div>
        <div class="lg-sanction">${hmLegalEsc(hmLegalL(ch.sanction))}</div>
      </div>
    </details>`;
}
/* audience : 'creator' | 'member' | 'public' */
function hmRenderLegalFramework(container, audience){
  if(!container) return;
  hmLegalEnsureStyle();
  const T = hmLegalT;
  const n0 = HM_LEGAL_CHAPTERS.length;
  const toc = [
    ...HM_LEGAL_CHAPTERS.map((c, i) => ({ id: 'hm-legal-ch-' + c.id, num: i + 1, icon: c.icon, label: hmLegalL(c.title) })),
    { id: 'hm-legal-ch-formats', num: n0 + 1, icon: 'layers', label: T('Règles par format', 'Rules by format') },
    { id: 'hm-legal-ch-sanctions', num: n0 + 2, icon: 'gavel', label: T('Blocage du compte : barème', 'Account blocking: scale') },
    { id: 'hm-legal-ch-report', num: n0 + 3, icon: 'flag', label: T('Où signaler', 'Where to report') }
  ];
  const who = audience === 'creator'
    ? T('Tu es créatrice : ces règles s’appliquent à tout ce que tu publies, dis ou montres — photos, vidéos, audio, live public et show privé.', 'You are a creator: these rules apply to everything you publish, say or show — photos, videos, audio, public live and private show.')
    : audience === 'member'
      ? T('Tu es membre : ces règles s’appliquent à tes messages, demandes, commentaires, à ta caméra en show privé et à l’usage que tu fais des contenus.', 'You are a member: these rules apply to your messages, requests, comments, your camera in private shows and how you use content.')
      : T('Ces règles s’appliquent à toutes les personnes qui utilisent HoneymoonCherry.', 'These rules apply to everyone who uses HoneymoonCherry.');
  // CORRIGÉ : le style est aussi posé dans la page elle-même, pour qu'elle s'affiche
  // correctement partout (dashboard, espace créatrice, espace membre, page plein écran).
  container.innerHTML = `
    <div class="hm-legal"><style>${HM_LEGAL_CSS}</style>
      <h2>${T('Cadre légal & pratiques interdites', 'Legal framework & prohibited practices')}</h2>
      <p class="lg-sub">${T('Lois françaises, européennes et internationales applicables aux contenus pour adultes', 'French, European and international laws applicable to adult content')} · v${HM_LEGAL_VERSION}</p>
      <div class="lg-warn">${hmLegalIcon('alert', 20, '#e0566b')}<div><b>${T('À lire attentivement.', 'Read carefully.')}</b> ${hmLegalEsc(who)} ${T('Ne pas connaître la loi ne protège pas : un manquement peut entraîner la fermeture du compte et, selon sa gravité, des suites judiciaires.', 'Not knowing the law offers no protection: a breach can lead to account closure and, depending on its seriousness, legal action.')}</div></div>
      <div class="lg-toc">${toc.map(x => `<button type="button" data-target="${x.id}"><span style="font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#d9b765;">${String(x.num).padStart(2, '0')}</span>${hmLegalIcon(x.icon, 15, '#d9b765')}<span>${hmLegalEsc(x.label)}</span></button>`).join('')}</div>
      ${HM_LEGAL_CHAPTERS.map((c, i) => hmLegalChapterHtml(i + 1, c)).join('')}
      <details id="hm-legal-ch-formats">
        <summary><span class="lg-num">${String(n0 + 1).padStart(2, '0')}</span>${hmLegalIcon('layers', 18, '#d9b765')}<span>${T('Règles par format', 'Rules by format')}</span><svg class="lg-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>
        <div class="lg-body">
          <p class="lg-intro">${T('Toutes les lois des chapitres précédents s’appliquent à chaque format. Voici ce qu’il faut vérifier en plus pour chacun. Le type de contenu autorisé sur le site reste celui défini dans les Règles du site.', 'All laws from the previous chapters apply to every format. Here is what to check in addition for each one. The type of content allowed on the site remains as defined in the Site Rules.')}</p>
          ${HM_LEGAL_FORMATS.map(f => `<div class="lg-h">${hmLegalIcon(f.icon, 14)} ${hmLegalEsc(hmLegalL(f.title))}</div><ul>${hmLegalL(f).map(x => `<li>${hmLegalEsc(x)}</li>`).join('')}</ul>`).join('')}
        </div>
      </details>
      <details id="hm-legal-ch-sanctions">
        <summary><span class="lg-num">${String(n0 + 2).padStart(2, '0')}</span>${hmLegalIcon('gavel', 18, '#d9b765')}<span>${T('Blocage du compte : barème', 'Account blocking: scale')}</span><svg class="lg-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>
        <div class="lg-body">
          <p class="lg-intro">${T("Les sanctions du site s'ajoutent aux éventuelles suites judiciaires : HoneymoonCherry ne remplace pas le juge, mais coopère avec les autorités.", 'Site sanctions are in addition to any legal action: HoneymoonCherry does not replace the courts, but cooperates with the authorities.')}</p>
          ${HM_LEGAL_SANCTIONS.map(s => `<div class="lg-level lv${s.level}"><span class="lg-badge">${s.level}</span><div><b>${hmLegalEsc(hmLegalL(s)[0])}</b><br>${hmLegalEsc(hmLegalL(s)[1])}</div></div>`).join('')}
        </div>
      </details>
      <details id="hm-legal-ch-report">
        <summary><span class="lg-num">${String(n0 + 3).padStart(2, '0')}</span>${hmLegalIcon('flag', 18, '#d9b765')}<span>${T('Où signaler', 'Where to report')}</span><svg class="lg-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></summary>
        <div class="lg-body">
          ${hmLegalL(HM_LEGAL_REPORT).map(r => `<div class="lg-law"><b>${hmLegalEsc(r[0])}</b>${hmLegalEsc(r[1])}</div>`).join('')}
        </div>
      </details>
      <p class="lg-foot">${T("Document informatif rédigé à partir des textes en vigueur en septembre 2026 (Code pénal, Code civil, Code de la propriété intellectuelle, lois françaises, droit de l'Union européenne, textes du Royaume-Uni et des États-Unis). Il ne remplace pas un conseil juridique : en cas de doute, consulte un avocat. Les lois peuvent évoluer ; la version en vigueur est celle publiée sur Légifrance et EUR-Lex.", 'Informational document based on the texts in force in September 2026 (French Criminal Code, Civil Code, Intellectual Property Code, French laws, EU law, UK and US texts). It does not replace legal advice: if in doubt, consult a lawyer. Laws may change; the version in force is the one published on Légifrance and EUR-Lex.')}</p>
    </div>`;
  container.querySelectorAll('.lg-toc button').forEach(b => {
    b.onclick = () => {
      const d = document.getElementById(b.dataset.target);
      if(!d) return;
      d.open = true;
      d.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
}
/* Ouvre la page en plein écran (depuis les Règles du site). */
function hmOpenLegalFramework(audience){
  hmLegalEnsureStyle();
  document.getElementById('hm-legal-page')?.remove();
  const page = document.createElement('div');
  page.id = 'hm-legal-page';
  page.style.cssText = 'position:fixed;inset:0;z-index:10060;background:var(--bg-elev,#1c1620);overflow-y:auto;-webkit-overflow-scrolling:touch;';
  page.innerHTML = `
    <div style="position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--bg-elev,#1c1620);border-bottom:1px solid rgba(217,183,101,.22);">
      <button type="button" id="hm-legal-page-close" style="background:none;border:none;color:var(--text,#eee);font-size:14px;cursor:pointer;display:flex;align-items:center;gap:6px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>${hmLegalT('Retour', 'Back')}</button>
    </div>
    <div id="hm-legal-page-body" style="padding:18px max(16px, calc(50% - 380px)) 60px;"></div>`;
  document.body.appendChild(page);
  hmRenderLegalFramework(page.querySelector('#hm-legal-page-body'), audience || 'public');
  page.querySelector('#hm-legal-page-close').onclick = () => page.remove();
  hmStickyScrollArrows(page, 'fixed');
}

/* Flèches ▲ ▼ dorées pour faire défiler une fenêtre ou une page (ORDINATEUR
   uniquement, cachées sur mobile). mode 'fixed' = page plein écran (flèches
   fixées sur le côté droit) ; sinon = fenêtre-carte (flèches collées en haut
   à droite de la carte pendant le défilement). Utilisé aussi par app.js
   (fenêtre "Signaler un contenu") et tickets.js (Centre des plaintes). */
function hmStickyScrollArrows(el, mode){
  if(!el || el.querySelector(':scope > .hm-sa')) return;
  if(!document.getElementById('hm-sa-style')){
    const st = document.createElement('style');
    st.id = 'hm-sa-style';
    st.textContent = `
      .hm-sa{display:none;}
      @media (min-width: 860px){
        .hm-sa{display:flex;flex-direction:column;gap:8px;z-index:6;}
        .hm-sa.fixed{position:fixed;right:22px;top:50%;transform:translateY(-50%);}
        /* CORRIGÉ : la zone qui porte les flèches fixes garde 72 px libres à droite →
           cartes, tableaux et boutons s'arrêtent avant les flèches, sur toutes les pages. */
        .hm-sa-host{padding-right:72px !important;box-sizing:border-box;}
        .hm-sa.sticky{position:sticky;top:4px;height:0;align-items:flex-end;margin-right:-46px;overflow:visible;}
        .hm-sa button{width:34px;height:34px;border-radius:50%;border:1px solid rgba(246,223,160,.5);background:rgba(20,14,18,.75);color:#f6dfa0;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:.8;transition:opacity .15s, transform .15s;}
        .hm-sa button:hover{opacity:1;transform:scale(1.06);}
        .hm-sa.sticky button{width:30px;height:30px;flex-shrink:0;}
        #report-modal{padding-right:64px !important;}
      }
    `;
    document.head.appendChild(st);
  }
  const box = document.createElement('div');
  box.className = 'hm-sa ' + (mode === 'fixed' ? 'fixed' : 'sticky');
  if(mode === 'fixed') el.classList.add('hm-sa-host');
  const up = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
  const down = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  box.innerHTML = `<button type="button" aria-label="Up">${up}</button><button type="button" aria-label="Down">${down}</button>`;
  const [bUp, bDown] = box.querySelectorAll('button');
  bUp.onclick = () => el.scrollBy({ top: -Math.round(el.clientHeight * 0.8), behavior: 'smooth' });
  bDown.onclick = () => el.scrollBy({ top: Math.round(el.clientHeight * 0.8), behavior: 'smooth' });
  el.insertBefore(box, el.firstChild);
}

/* ---------------------------------------------------------------------
   v5 — Flèches de défilement « dans la boîte » (ordinateur ET mobile)
   hmBoxScrollArrows(el)  : flèches haut/bas collées au bord droit d'une zone qui défile
   hmBoxHScrollArrows(el) : flèches gauche/droite pour une rangée de choix qui défile
   Les flèches n'apparaissent que si la zone déborde vraiment.
   --------------------------------------------------------------------- */
function hmBoxArrowsStyle(){
  if(document.getElementById('hm-bsa-style')) return;
  const st = document.createElement('style');
  st.id = 'hm-bsa-style';
  st.textContent = `
    .hm-bsa{position:absolute;right:6px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;z-index:5;pointer-events:none;}
    .hm-bsa button, .hm-bsh{width:28px;height:28px;border-radius:50%;border:1px solid rgba(246,223,160,.55);background:rgba(20,14,18,.82);color:#f6dfa0;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:.85;pointer-events:auto;transition:opacity .15s, transform .15s;}
    .hm-bsa button:hover, .hm-bsh:hover{opacity:1;transform:scale(1.07);}
    .hm-bsa.off{display:none;}
    .hm-bsh{position:absolute;top:50%;transform:translateY(-50%);z-index:5;}
    .hm-bsh:hover{transform:translateY(-50%) scale(1.07);}
    .hm-bsh.l{left:0;} .hm-bsh.r{right:0;}
    .hm-bsh.off{display:none;}
  `;
  document.head.appendChild(st);
}
const HM_BSA_SVG = {
  up: '<path d="M6 15l6-6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>',
  left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>'
};
function hmBsaIco(n){ return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${HM_BSA_SVG[n]}</svg>`; }
function hmBoxScrollArrows(el){
  if(!el || !el.parentElement || el.dataset.bsa) return;
  el.dataset.bsa = '1';
  hmBoxArrowsStyle();
  const host = el.parentElement;
  if(getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const box = document.createElement('div');
  box.className = 'hm-bsa off';
  box.innerHTML = `<button type="button" aria-label="Up">${hmBsaIco('up')}</button><button type="button" aria-label="Down">${hmBsaIco('down')}</button>`;
  const [u, d] = box.querySelectorAll('button');
  u.onclick = (e) => { e.stopPropagation(); el.scrollBy({ top: -Math.round(el.clientHeight * 0.7), behavior: 'smooth' }); };
  d.onclick = (e) => { e.stopPropagation(); el.scrollBy({ top: Math.round(el.clientHeight * 0.7), behavior: 'smooth' }); };
  host.appendChild(box);
  const padR = el.style.paddingRight;
  const upd = () => {
    if(!el.isConnected){ box.remove(); return; }
    const on = el.scrollHeight > el.clientHeight + 4;
    // CORRIGÉ : quand les flèches sont visibles, on réserve 42 px à droite → elles ne couvrent plus les tableaux.
    el.style.paddingRight = on ? '42px' : padR;
    const r = el.getBoundingClientRect(), hr = host.getBoundingClientRect();
    box.style.top = (r.top - hr.top + r.height / 2) + 'px';
    box.style.right = Math.max(4, hr.right - r.right + 6) + 'px';
    box.classList.toggle('off', !on);
  };
  upd();
  setTimeout(upd, 300);
  el.addEventListener('scroll', upd, { passive: true });
  if(typeof ResizeObserver !== 'undefined'){ const ro = new ResizeObserver(upd); ro.observe(el); }
  if(typeof MutationObserver !== 'undefined'){
    new MutationObserver(upd).observe(el, { childList: true, subtree: true });
    new MutationObserver(() => { if(!el.isConnected) box.remove(); }).observe(host, { childList: true, subtree: true });
  }
}
function hmBoxHScrollArrows(el){
  if(!el || !el.parentElement || el.dataset.bsh) return;
  el.dataset.bsh = '1';
  hmBoxArrowsStyle();
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;min-width:0;';
  el.parentElement.insertBefore(wrap, el);
  wrap.appendChild(el);
  const l = document.createElement('button'); l.type = 'button'; l.className = 'hm-bsh l off'; l.setAttribute('aria-label', 'Left'); l.innerHTML = hmBsaIco('left');
  const r = document.createElement('button'); r.type = 'button'; r.className = 'hm-bsh r off'; r.setAttribute('aria-label', 'Right'); r.innerHTML = hmBsaIco('right');
  l.onclick = () => el.scrollBy({ left: -Math.round(el.clientWidth * 0.6), behavior: 'smooth' });
  r.onclick = () => el.scrollBy({ left: Math.round(el.clientWidth * 0.6), behavior: 'smooth' });
  wrap.appendChild(l); wrap.appendChild(r);
  const upd = () => {
    // CORRIGÉ : la marge est mise sur le cadre (qui ne défile pas), pas sur la rangée →
    // les flèches restent à côté des boutons au lieu de passer par-dessus.
    const over = el.scrollWidth > el.clientWidth + 4;
    wrap.style.padding = over ? '0 34px' : '0';
    l.classList.toggle('off', !over || el.scrollLeft <= 2);
    r.classList.toggle('off', !over || el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  };
  upd(); setTimeout(upd, 300);
  el.addEventListener('scroll', upd, { passive: true });
  if(typeof ResizeObserver !== 'undefined'){ const ro = new ResizeObserver(upd); ro.observe(el); }
}
