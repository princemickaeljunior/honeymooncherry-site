/* ============================================================
   CHANTIER NON NUDE — HoneymoonCherry
   1. Partie par partie : on bloque le contenu payant et le nude
      une partie à la fois.
   2. Bloquer, pas supprimer : blocage temporaire, le temps de
      construire une bonne communauté.
   3. Débloquer plus tard : quand le site aura du trafic, on
      débloque. Code prévu pour se débloquer facilement.
   4. Ne rien casser : travail propre et professionnel.
   RÈGLE D'OR (Prince) : je fais UNIQUEMENT ce qui est demandé,
   je ne touche à rien d'autre ; toutes les pages sont
   homogènes ; une maquette validée est IDENTIQUE sur le site
   (ordi + mobile, EN + FR) ; AUCUN élément n'en touche ou n'en
   chevauche un autre ; si c'est ambigu, je demande avant de coder.
   ============================================================

   chantier-premium.v1.js — 10/12/2026 (maquettes v4 validées)
   v2 — 10/12/2026 : profil (Tip Menu, Private show, Exclusive content),
   tokens avec casque, Collection, bouton « Model space », pastille de
   bienvenue (photo + « Join your space here »), rond « Add photo ».
   v3 — 10/12/2026 : menu créatrice — les fonctionnalités en préparation
   sont rangées dans un tiroir, numérotées sous leur catégorie d'origine ;
   bouton « Model space » retiré.
   v4 — 10/12/2026 : FAQ (2 questions payantes + bouton Close), Legal
   framework (06 et 07), bloc et menu « Universe » cachés.
   v5 — 10/12/2026 : titre Universe remis avec « One world, one HoneymoonCherry
   experience » (cartes toujours cachées) ; bouton Close de la fenêtre des
   textes légaux retiré.
   v6 — 10/12/2026 : CHAT (maquette v21 validée) — nouveau design (fond
   chaud, bulles verre rouge = modèle / bleu = client, boutons argent,
   sujets transparents couleurs chaudes) ; les boutons du haut passent
   dans un menu tiroir (bouton « Menu ») ; Tips & rules, Tip, Orders et
   Subscription rangés dans « Crafted for our first members » avec
   cadenas (cadenas-argent-rouge.png) ; Subscription offer → /premium.
   v43 — 11/12/2026 : Chat — sujets pour faire connaissance (FR/EN) + hôtesse
   qui présente la question dans une bulle blanche. Clé : chatHotesse.
   v44 : accueil dans la barre du haut, hôtesse fixe en haut à droite (part seulement avec ×), bulles verre Apple (modèle rose-rouge, membre blanc), bulles et cœurs stables. Clé : chatV44.
   v45 : menu modèle — Occasion phrases retiré, Subscription offer sous cadenas ; bouton lien du site à côté de l'ambiance. Clé : chatLienSite.
   v46 : le lien du site honeymooncherry.com passe le filtre du chat privé (liens externes toujours bloqués).
   v47 : plus de « Signaler » sur ses propres messages (menu ⋮). Clé : chatNoSelfReport.
   v48 : Mon espace — 1re rubrique « Accueil et profil » + icône maison. Clé : menuAccueil.
   v81w : accueil public (ordi + mobile) — titre « HoneymoonCherry », téléphone + 5 vignettes HoneymoonCherry (Reels, Catalogue, Chat, Fan lounge, Favoris), rangée du bas Catalogue / Reels / Chat / Fan lounge ; logo du haut et bloc Universe CACHÉS (pas supprimés) ; sélecteur de langue dans l'en-tête. Débloquer : SW.accueilHero.bloque = false.
   v81x : accueil — vignettes 3 par rangée (même taille, alignées), boutons Join / créateurs actifs agrandis et empilés, textes de taille moyenne, bandeau Bienvenue au style de la page, un seul bouton de langue (celui de l'app : le déplacement du sélecteur est retiré). Débloquer : SW.accueilHero.bloque = false.
   v81y : accueil — 2 rangées de 3 vignettes : Reels (vraies vidéos gratuites, complétées par des vignettes « Voir plus » vers la page des teasers) et Notre créatrice (carte compacte à la taille des autres + vignettes « Teaser bientôt ») ; rangée « Test Name » en double cachée ; anciennes cartes cachées, pas supprimées (cœur, ⋮ signaler, description : visibles dans le profil). Débloquer : SW.accueilHero.bloque = false.
   v81z : menu public (burger) au design de l'accueil — fond prune + lueurs, cartes à contour doré, tuiles d'icônes (nouvelle icône Postuler), bouton Devenir membre doré ; textes, ordre, liens et survol inchangés. Débloquer : SW.menuBurger.bloque = false.
   v82a (14/12/2026) : salon des fans — décor au choix de la créatrice : 3 bonshommes rouges brillants (par défaut) ou cerises ; bouton flèche à côté de la lune (créatrice seulement) + rubrique « Décor du salon » du tableau de bord ; choix enregistré dans profiles/{id}.loungeDecor (maquettes 69-70). Fichier hmx-salon-bonshommes.webp à la racine. Retour arrière : SW.decorSalon.bloque = false.
   v81zz2 (14/12/2026) : logo de l'en-tête de l'accueil plus grand, 34 → 50 px (maquette 65).
   v81zz (14/12/2026) : accueil — « Reels » devient « Feeds », vignettes Feeds et Our creators +30 %, motifs façon WhatsApp, icônes dorées, « Profile coming soon », boutons transparents, nom du modèle sans la ligne du pays (masquée), page créatrice « Coming soon » (maquettes 63-64). Retour arrière : SW.feedsDecor.bloque = false.
   v81zy (14/12/2026) : accueil — logo dans l'en-tête à gauche, « Cherry » en violet dans le grand titre et dans la pastille de bienvenue (maquette 62). Retour arrière : SW.cherryViolet.bloque = false.
   v81zx (14/12/2026) : page de chargement — jauge violette, pourcentage + « LOADING » + 3 points en blanc (maquette 61). Retour arrière : SW.chargementHC.bloque = false.
   v81zw (13/12/2026) : nouvelle page de chargement partout sur le site — nouveau logo + lumière qui tourne sur le cercle autour de la flèche, couleurs inchangées ; pas de chargement à l'entrée des pages de connexion, chargement puis Menu à la sortie (maquette 60). Fichier logo-honeymooncherry-hc.webp à la racine. Retour arrière : SW.chargementHC.bloque = false.
   v81zv (13/12/2026) : connexions Membre + Créatrice — bouton « Copy / Copier » dans chaque case, cadre « Par mesure de sécurité » en bas, menu des langues English puis Français (maquette 58). Retour arrière : SW.connexionSecurite.bloque = false.
   v81zu (13/12/2026) : pages séparées — « Espace créatrice » ouvre seulement la page Créatrice, « Rejoindre » seulement la page Membre (plus de choix Membre | Créatrice), chaque page tient sur un seul écran sans défiler (maquette 55). v81zt coupé (formulaires dans le menu : pas ce qui était demandé). Retour arrière : SW.pagesSeparees.bloque = false.
   v81zt (13/12/2026) : menu public — les 2 formulaires de connexion directement dans le Menu, statiques, sur une seule page : Rejoindre = connexion Membre, Espace créatrice = connexion Créatrice (maquette 54). Les vraies pages de connexion restent (cachées derrière) et font la connexion. Retour arrière : SW.menuFormulaires.bloque = false.
   v81zs (13/12/2026) : connexion unique — une page « Connexion » avec choix Membre / Créatrice dans l'en-tête fixe, textes EN + FR complets (maquette 53). Retour arrière : SW.connexionUnique.bloque = false.
   v81zr (13/12/2026) : message « Un mot sur la sécurité » SUPPRIMÉ des pages Créatrice et Membre (demande de Prince). Retour arrière : SW.entetesIdentiques.bloque = false + remettre le bloc dans index.html / agence.html.
   v81zq (13/12/2026) : message « Un mot sur la sécurité » masqué sur les pages Créatrice et Membre. Retour arrière : SW.entetesIdentiques.bloque = false.
   v81zp (13/12/2026) : en-têtes Créatrice et Membre identiques (hauteur de barre, trait plein), fixes, contenu qui défile dessous (maquette 52). Retour arrière : SW.entetesIdentiques.bloque = false.
   v81zo (13/12/2026) : connexions — page créatrice construite jusqu'en bas, cadenas de la puce retiré, textes FR selon la langue choisie, haut de la page membre sans clignotement (maquette 50).
   v81zn (13/12/2026) : connexions — haut fixe (barre + rond + titre) avec trait dessous, menu des langues façon Apple, cadenas bleu retiré, « Back to site » sur les deux pages (maquettes 47 + 48). Retour arrière : SW.connexionsIdentiques.bloque = false.
   v81zm (13/12/2026) : connexion créatrice + connexion membre identiques, design des questions (maquette 46). Retour arrière : SW.connexionsIdentiques.bloque = false.
   v81zm (13/12/2026) : titres des questions — « Ton nom de scène ? » / « Your stage name? », « ? » et traits d'union insécables (maquette 43). Retour arrière : SW.titresQuestions.bloque = false.
   v81zj (barre membre disparaît au retour + Postuler ordi sans double cadre) · v81zi (Signaler + Inscription + Connexion membre) · v81zh (Close retiré FAQ + Règles) · v81zg (Postuler : boutons en fin de page) · v81zf (FAQ + Règles : défilement réparé, cartes Règles) · v81ze (Postuler : boutons hors zone qui défile) · v81zd (modèle Cadre légal : barre fixe + texte défile) · v81zc (barres du bas fixes, cadre légal) · v81zb : Postuler, FAQ, Règles du site au design réseau (héros à anneau, cartes, icônes, boutons collants) ; textes et fonctions inchangés. Débloquer : SW.pagesReseau1.bloque = false.
   v81v : Content : sections « Catalogue » (photos) et « Reels » (vidéos). Pages courtes livraison 1 validée (Content, Main reel, Business & Advices).
   v81u : Content : Paid gallery masquée (onglet et section), il reste Gallery et Private vault. Rien supprimé.
   v81t : pages courtes, livraison 1 (interrupteur pagesCourtes) : Content en 3 onglets, Main reel avec bloc « À savoir » replié, Business & Advices en 3 lignes repliables. Rien supprimé.
   v81s : menus Members, Rules et Tools cachés (interrupteur menuAllege2, rien supprimé) ; Coach garde son titre dans le menu, page vide.
   v81r : 3 pages validées (interrupteur pagesOutils) : Tools (4 onglets sur une ligne, calendrier en cadre), Members (cartes homogènes, lieu sous le nom), Coach (conversation ; seul « Understanding your clients » reste visible, « Tips & growing your page » masqué, pas supprimé).
   v81q : point 4 — Archive : le haut de la page ne saute plus quand on change d'onglet ou de filtre (textes superposés dans le même cadre, la page ne rétrécit jamais). Rien d'autre.
   v81p : 4 pages validées (interrupteur pagesTextes) : Main reel (texte dans un seul cadre, vidéo ordi en largeur 16:9), Rules (casques retirés, cadenas + « Legal update in progress », lignes homogènes), Business & Advices et règles des teasers (titres dorés, textes en cadres justifiés).
   v81o : Fan lounge sur UNE SEULE page (ordi + mobile) : phrase courte, zone de texte basse, textes en trop masqués (interrupteur loungeUnePage, maquette validée). Rien d'autre.
   v81n : Fan lounge — la page s'ouvre en haut (plus de défilement forcé) et le titre est « Fan lounge / Salon des fans » (même nom et icône que le menu). Rien d'autre.
   v81m : on revient à la v81i (barre titre, trait AU-DESSUS du titre, pages sans contour homogènes, traits sous l'en-tête). Les ajouts v81j/k (renommage du menu, titre animé, Fan lounge une page) sont COUPÉS (interrupteurs menuLounge, titreAnim, loungeUnePage = bloque:false).
   v81l : (annulé par v81m) RETOUR EN ARRIÈRE — titreMenu et pagesPlates coupés (bloque:false) ; Fan lounge, menu et en-têtes comme avant v81f.
   v81k : le titre part en même temps que la page dès le clic sur le menu.
   v81j : menu « Comments » renommé Fan lounge / Salon des fans ; titre animé comme la page ; Fan lounge sur une seule page (phrase courte, zone de texte basse, liste des commentaires seulement s'il y en a).
   v81i : pages SANS grand contour, colonne centrée 470 px, cadres / boutons / titres de section homogènes (Fan lounge, Fil d'actualité, Main reel, Messages), barre profil resserrée (pagesPlates).
   v81h : barre titre SANS trait dessous (le trait est au-dessus, sous la barre profil), collée au trait (écart mesuré et rattrapé), icône corrigée, titre aussi sur l'accueil (Live & profile).
   v81g : traits fins sous la ligne Menu et sous la barre profil (comme la maquette), pages collées juste dessous.
   v81f : barre titre (icône + nom du menu) sous le trait, défile avec la page (titreMenu) ; Main reel SANS tiroir ; onglet Archive = grille de ce qui est déjà stocké (reels, teasers, photos, coffre), lecture seule.
   v81e : bloc hero (icône + titre + texte encadré) au-dessus des onglets Main reel / Archive ; vidéo 300 px sur ordi.
   v81d : onglets Main reel / Archive en barre horizontale comme l'accueil (icône + texte, soulignement or), cibles séparées par un espace.
   v81c : REEL PRINCIPAL en vrai format réseau social (maquette 3) : onglets Main reel / Archive, grande carte vidéo avec nom + légende et icônes grisées, bouton Remplacer le reel, Enregistrer / Supprimer ; légende, visibilité, partage et règles rangés dans « Réglages et partage » (replié, rien supprimé). Interrupteurs : reelSocial, reelIcones.
   v81b : REEL PRINCIPAL — refait pour de bon comme la maquette 3c : plus de grande carte autour de la page, titre « Main reel » et « Ton teaser principal » masqués (le titre est dans l'en-tête), texte d'intro court de la maquette (l'ancien long texte reste dans la page, caché), interrupteur « Visible » sans chevauchement du texte, « Partager ta page » dans un cadre. Rien supprimé, apparence seulement.
   v81 : ACCUEIL — le haut est fixe sur l'Accueil aussi (Menu + petite photo + 3 chiffres, comme les autres pages) ; le grand cercle de photo ne défile plus (plus de doublon) ; le grand vide sous l'en-tête est retiré. REEL PRINCIPAL — nom + légende affichés sur la carte vidéo, « Partager ta page » dans un cadre, séparateurs retirés (comme la maquette 3c). Apparence seulement.
   v80 : EN-TÊTE FIXE — l'en-tête Menu reste en haut ; une barre profil compacte (photo ronde + abonnements / abonnés / likes, vrais chiffres) est ajoutée DANS l'en-tête fixe, donc le contenu défile dessous sans jamais passer derrière. Toutes les pages créatrice ; sur l'Accueil elle apparaît dès qu'on défile (le grand profil reste en haut de page). Interrupteur : enteteFixe.
   v79b : Messages — l'anneau doré des avatars n'est plus coupé et ne touche plus les bords (marge interne + anneau dessiné dans l'avatar). RÈGLE : aucun élément (cercle, texte, bouton) ne doit en toucher ou en chevaucher un autre.
   v79 : MESSAGES (côté créatrice) en liste façon réseau social : avatar rond doré, nom, dernier message, pastille dorée avec le vrai nombre de non lus. Apparence seulement (CSS) : clic, badges de commandes et trophée d'abonné inchangés. Interrupteur : msgSocial.
   v78 : REEL PRINCIPAL en habillage réseau social noir et or (carte vidéo, boutons dorés pleine largeur, note encadrée). Apparence seulement : tous les boutons et réglages restent (Choisir une vidéo, Enregistrer, Supprimer, Visible, lien). Pas de ♥ 💬 ➤ 🔖 (option A). Interrupteur : reelSocial.
   v77 : accueil créatrice = 4 symboles (Catalogue, Reels, Salon, Messages) + mini tableau de bord (chiffres réels : photos, teasers, reels, coffre, non lus, conversations, commandes en attente) ; profil public = 3 rangées « bientôt » quand teasers / catalogue vides. Interrupteurs : accueil4, pubVide.
   v76f : « Modifier mes infos » — barre du haut retirée (titre + croix d'origine), pourcentages à la taille des autres textes avec jauge simple (boutons – / + gardés). v76e : FIL D'ACTUALITÉ façon réseau social (clé feedSocial) — carte « Quoi de neuf ? » (Reel / Teaser / Photo), anneaux dorés, grille serrée noir et or. Mêmes boutons, mêmes envois, mêmes limites. v76d : « Modifier mes infos » façon réseau social (clé editSocial) — barre du haut (retour / titre / Enregistrer), photo ronde, bannière, compteur de la bio, biographie en blocs repliables, statut en switch, pourcentages en icônes SVG au design premium. Mêmes champs, mêmes ids, même enregistrement. v76c : ACCUEIL — nom retiré de l'en-tête ; note des règles dans un cadre transparent ; niveaux refaits en badges « compte vérifié » (6 paliers du site, barre de progression, 3 colonnes). Ancienne barre de niveau cachée, pas supprimée. v76b : correctif structure (bloc du haut dans son conteneur). v76 : ACCUEIL DU DASHBOARD façon réseau social (ordi + mobile) — en-tête avec le nom ; photo ronde + Abonnements / Abonnés / J'aime (vrais chiffres) ; nom, niveau, bio ; rangée Modifier mes infos / Abonnement Telegram / Plus (gardée) ; carte « Ton tableau de bord » (niveau + règles dépliables) ; onglets Catalogue / Reels / Salon des fans avec ses vraies photos et reels. Anciens éléments cachés, pas supprimés. Clé : accueilSocial.
   v75 : vignette de l'accueil façon publication Instagram (ordi + mobile) — en-tête : photo ronde, nom, pays, « Verified 18+ » si vérifiée, statut, ⋮ ; grande photo ; barre dorée « Enter / Entrer › » ; cœur favori + vrai nombre d'abonnés ; « Followed by N followers / Suivie par N abonnés » ; nom + description avec « more / plus » ; étiquette honeymooncherry gardée. Les vrais boutons sont déplacés, pas recréés (mêmes fonctions). Clé : vignettePost. RÈGLE D'OR : changer uniquement ce qui est demandé ; aucun texte ne chevauche un autre texte ou un bouton.
   v74 : menus allégés (ordi + mobile) — « My space » : My complaints et Amicable cachés ; tiroir « Crafted for our first members » du menu (Tip Menu, Games, Private show, Revenue & Sales) caché ; tiroir « More / Plus » du dashboard : Start my live gardé, Tip history → Gift history / Historique des cadeaux, Tokens · lives et Content · this month cachés (2). Clé : menuAllege. Caché, pas supprimé. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v73 : photos et vidéos payantes gérées par la créatrice dans son Telegram — profil : « Exclusive catalogue » et « Exclusive reels » retirés du tiroir « More / Plus » (3 lignes) ; dashboard : partie « Paid gallery / Galerie payante » cachée (titre, texte, + Paid photo, + Paid video). Clé : sansPayant. Caché, pas supprimé. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v72 : profil — tiroir « More / Plus » : casque retiré, termes réseaux sociaux (Private show → 1:1 call / Appel privé ; Her live cam → Her live / Son live ; Paid photos → Exclusive catalogue / Catalogue exclusif ; Paid videos → Exclusive reels / Reels exclusifs ; Tip Menu → Support her / Soutiens-la). Clé : termesB. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v71 : profil façon Instagram (ordi + mobile) — en-tête : photo ronde, nom, vrais chiffres (publications, abonnés, j'aime), badge « Verified 18+ / Vérifiée 18+ » si identité vérifiée, « Créatrice · pays », description avec « plus », pastilles Son abonnement + Salon des fans, boutons Suivre / Viens lui parler / J'aime, ronds Reels / Catalogue / Salon ; onglet Profil : photo + cadre « À propos d'elle » de même taille, texte normal, étiquettes, bouton « Plus / Moins » (tiroir) ; option A : pas de liens réseaux sociaux (« Où la retrouver » caché). Les anciens éléments restent dans la page, cachés : les nouveaux boutons cliquent dessus. Clé : profilInsta. RÈGLE D'OR : changer uniquement ce qui est demandé ; aucun texte ne chevauche un autre texte ou un bouton.
   v70 : salon des fans — côté créatrice, Reels / Catalogue rangés dans un tiroir « My reels & catalogue / Mes reels et catalogue » (fermé par défaut) ; Reels / Catalogue en barre d'onglets horizontale avec icônes comme le menu du profil (créatrice + membres + visiteurs) ; « Modifier » de l'annonce sur la ligne du titre (plus de chevauchement) ; point décoratif de « Reels à venir » déplacé ; sur ordi, salon en colonne comme le téléphone. Clé : salonTiroir. Menu « Comments » et ancienne liste « Comments received » cachés (pas supprimés). Clé : sansComments. RÈGLE D'OR : changer uniquement ce qui est demandé, exactement comme demandé ; aucun texte ne chevauche un autre texte ou un bouton.
   v69 : salon mobile — carte « Sois le premier » compacte (bulle à gauche, texte à droite) et bouton Rejoindre moins haut, Reels gardés à leur taille ; page Profil en cadre noir et or (titres or en majuscules avec leurs icônes, photo de présentation en haut, sinon « Photo à venir »). Clé : profilCadre. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v68 : salon — carte « Sois le premier » réduite pour tenir entière à l'écran (clair + sombre, ordi + mobile) ; « Rejoindre le salon » ouvre directement « Créer un compte membre », sans flash de page ; clic fantôme bloqué à l'entrée du salon. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v67 : accueil épuré (ordi + mobile) — grand titre et texte de l'accueil cachés (pas supprimés) ; ordi : bloc Bienvenue + Rejoindre centré et resserré, trait doré entre Reels et Nos créatrices ; icône ▶ Reels alignée avec la photo de la créatrice. Clé : accueilEpure. RÈGLE D'OR : changer uniquement ce qui est demandé.
   v66 : salon — messages affichés seulement depuis l'ouverture (tests cachés, pas supprimés), carte « Sois le premier à discuter » (salon + entrée), carte « Reels à venir », mobile : boutons Reels | Catalogue côte à côte ; « Photos » devient « Catalogue » dans le profil et le dashboard.
   v65 : salon — page d'entrée en un seul hero (cerises + règles + Entrer dans le salon) ; bouton Entrer solide ; « Rejoindre le salon » ferme la page profil avant la connexion ; photo de la créatrice de secours ; anciens messages hors règles cachés.
   v64 : salon des fans en plein écran (ordi + mobile) : Reels et Catalogue du Fil d'actualité en haut, chat en dessous, annonce épinglée, messages de la créatrice en rose, modération de chaque bulle (numéros, e-mails, liens, insultes multilingues), dialogue sous chaque reel ; dans le dashboard « Salon des fans » (clé salonFans).
   v63 : archives dans « Mon coffre privé » (photos + vidéos 50 max, Republier, sans boutons d'ajout) ; « Cherry Teaser » devient « Main reel / Reel principal » sans la partie Reels ; icônes SVG sur Filmer / Prendre une photo / Importer ; tailles unifiées (clés filActuDash, mainReel, uniTailles).
   v62 : dashboard créatrice — « Contenus » devient « Fil d'actualité » (reels 15, teasers 15, photos illimitées, archives 50 avec republier) ; accueil en rangée (Modifier mes infos, Mon abonnement Telegram, Plus + tiroir) ; lien Telegram de la créatrice relié au bouton « Son abonnement » du profil avec fenêtre 18+ (clés filActuDash, dashTiles, telegramSub).
   v61 : profil réorganisé — description sous Suivre/J'aime, 2 boutons dorés (Chat, Abonnement), menu en barre d'icônes + flèche « Plus » qui ouvre le tiroir des fonctions à venir (Show privé, Live cam, Photos et Vidéos payantes, Tip Menu). Rien n'est supprimé : les anciens boutons restent cachés dans la page (clé profilLayout).
   v59 : profil — « Galerie » devient « Fil d'actualité » : reels (15 max) en haut, onglets Teasers (15 max) / Photos (illimité) comme Instagram (clé filActu).
   v58 : profil — photo à taille homogène + « Photo à venir » (clé profilPhoto).
   v57 : vignette sans photo = vraie carte gardée (nom, favoris, ⋮, bouton) + « Photo à venir ».
   v56 : bouton « Retirer » photo/vidéo (couverture + présentation) et vignette premium « Photo à venir » (clé retirerPhoto).
   v54 : étape 1 — teaser principal sur l'accueil (clé teaserAccueil).
   v53 : mobile — nom sous la flèche retour, en entier, en pastille (clé chatNomPastille).
   v52 : plus de fenêtre « 18 ans ou plus ? » à l'arrivée (clé sansAge18).
   v51 : plus de flou sur les photos et vidéos (clé sansFlou).
   v50 : e-mail vérifié seulement en quittant la case ; nom de scène de la modèle vérifié (déjà utilisé ou non) ; pseudo membre vérifié aussi chez les membres.
   v49 : inscription renforcée (pseudo, e-mail, mot de passe). Clé : inscriptionRenforcee.
   Images : hmx-hostess-a.webp (chat blanc, habits noirs) et hmx-hostess-b.webp (noir et rouge) — opératrice avec casque micro.
   v42 — 11/12/2026 : Chat — photo du profil (haut du chat) sans contour
   brillant, styles blanc et noir.
   v41 — 11/12/2026 : Chat — sujets clairs + phrases flirt (FR/EN), flèches
   sur ordi, cœur du bandeau sans chevauchement, menu modèle inchangé, erreur de permission rechargée toute seule.
   Clés : chatSujets, chatMenuModele, chatReessai.
   v40 — 11/12/2026 : Chat privé — 2 styles au choix (A blanc satin / B noir
   velours) avec bouton lune. Clé : chatThemes. Images : hmx-chat-a-bg.jpg,
   hmx-chat-a-deco.jpg, hmx-chat-b-bg.jpg (menu noir), hmx-chat-n-bg.jpg,
   hmx-chat-n-deco.jpg (chat noir et rouge).
   v39b — 11/12/2026 : Members — plus de clignotement à l'entrée (style posé
   avant l'affichage, photos sans fondu). Clé : membresInsta.
   v39 — 11/12/2026 : Members (créatrice) style Instagram : liste simple avec
   onglets, fiche avec boutons Apple premium, photos sans attente, page qui
   glisse, Échap/Retour. Clé : membresInsta.
   v38 — 11/12/2026 : Amicable bloqué (cadenas) : menus membre + créatrice et
   bouton « À l'amiable » du chat ; rien supprimé. Clé : amicableBloc.
   v37 — 11/12/2026 : Amicable — la carte s'ouvre complète d'un coup (titre,
   consigne, messages, boutons déjà en mémoire). Clé : amListe.
   v36 — 11/12/2026 : Amicable — messages gardés en direct pour chaque chat de
   la liste : le texte s'affiche tout de suite à l'ouverture. Clé : amListe.
   v35 — 11/12/2026 : Amicable = même page que les plaintes (liste, chat au
   clic déjà rempli, corbeille sur les chats réglés). Clé : amListe.
   v34 — 11/12/2026 : Plaintes — messages chargés en avance, la conversation
   s'ouvre déjà remplie (plus d'attente). Clé : motifsSimplifies.
   v33 — 11/12/2026 : Plaintes en liste comme les messages (clic → chat en un
   seul écran) ; corbeille sur les plaintes finies / résolues (masquées de la
   liste de l'utilisateur, l'équipe garde le dossier). Clé : motifsSimplifies.
   v32 — 11/12/2026 : Plaintes — messages affichés dès l'ouverture ; motifs
   cam / live / paiement floutés + nouveaux motifs du site simplifié. Clé :
   motifsSimplifies.
   v31 — 10/12/2026 : espace créatrice — texte des Rules + charte Live &
   Private show sous le casque « Legal update in progress » ; Coach « Tips &
   growing your page » sous cadenas. Clé : verrousCreatrice.
   v30 — 10/12/2026 : espace créatrice — menus Coach HoneymoonCherry, Rules
   et Legal framework débloqués (chapitres paiement / nudité toujours
   verrouillés). RÈGLE D'OR : seuls les verrous des menus changent. Clés :
   coachCreatrice, reglesMenuCreatrice.
   v29 — 10/12/2026 : Plaintes — New complaint + Technical issue dans un
   menu, catégories qui se déroulent ; Amicable par catégorie ; messages en
   plein écran. Clé : menuDeroulant.
   v28 — 10/12/2026 : Plaintes + Amicable — sans cadre du haut ;
   conversations ouvertes tout de suite en plein écran, comme un chat. Clé :
   chatPlein.
   v27 — 10/12/2026 : haut de page dans un cadre fixe (plus de grand cadre
   derrière) ; héros fixe dans les pages plein écran ; conversation Amicable
   ouverte dans la page comme les plaintes. Clé : cadresFixes.
   v26 — 10/12/2026 : conversation Amicable en plein écran sur ordinateur.
   Clé : amPleinEcran.
   v25 — 10/12/2026 : « Profile » au lieu de « Live & profile » ; haut de
   page fixe + cartes séparées dans Members, My complaints, Amicable. Clé :
   navUnifiee.
   v24 — 10/12/2026 : My complaints + Amicable (membre et créatrice) —
   boutons séparés, chaque bouton ouvre sa page en plein écran. Clé :
   plaintesListe.
   v23 — 10/12/2026 : « Members sharing their profile » s'affiche tout de
   suite (plus d'écran « Loading » de 2 s ; dernière liste affichée pendant
   la mise à jour).
   v22 — 10/12/2026 : espace créatrice — « Members sharing their profile » :
   liste simple des membres, fiche en plein écran au clic (ordi + mobile).
   Clé : membresCreatrice.
   v21 — 10/12/2026 : mobile — boutons des Outils (Calendar / Notes /
   Calculator / Finance), Cover photo / Mini video et autres boutons
   retravaillés : ne tremblent plus au toucher.
   v20 — 10/12/2026 : espace créatrice — « Edit my information » en design
   Apple premium (colonne 640 px sur ordi, cadres, curseurs dorés + − / +).
   Clé : editProfil.
   v19 — 10/12/2026 : espace créatrice — calendrier et notes en design
   Apple premium (ordi + mobile). Clé : outilsCreatrice.
   v18 — 10/12/2026 : commentaires — choix Anonymous / I'm a visitor en
   feuille premium ; Follow / Like / Followers sur une seule ligne (mobile).
   v17 — 10/12/2026 : sortie de la fiche modèle fluide (accueil remis en
   haut avant le fondu, plus de saut).
   v16 — 10/12/2026 : My complaints — deux boutons séparés, même taille,
   côte à côte et compacts sur ordi, contour doré sur le choisi ; texte de
   l'offre abonné (FR/EN) ; page modèle et bouton abonnement sans saccade
   (/premium s'ouvre directement dans la même page).
   v15 — 10/12/2026 : vignette accueil (tient entière à l'écran, sans
   Cam & Content, boutons Apple premium) ; page modèle (boutons Apple
   premium, Subscribe → « Access the subscription page » /premium, menus
   en construction en bas). Clé : pageModele.
   v14 — 10/12/2026 : My complaints — « New complaint » et « Technical
   issue » rangés dans un menu « Open a request » (ordi + mobile).
   v13 — 10/12/2026 : plus de clignotement (bas → haut) à l'ouverture
   des pages membre.
   v12 — 10/12/2026 : toutes les pages de l'espace membre s'ouvrent tout
   en haut (photo), sans exception. Collection reste bloquée.
   v11 — 10/12/2026 : My complaints et Amicable (membre) s'ouvrent avec
   tous les tiroirs FERMÉS ; c'est le membre qui les ouvre lui-même.
   v10 — 10/12/2026 : chaque page membre s'ouvre en haut (« Welcome,
   … ») ; menu membre : « A new feature is on the way » + cadenas sous
   Collection.
   v9 — 10/12/2026 : Coach membre → seul le sujet « HoneymoonCherry &
   creators » est verrouillé (cadenas + « A new feature is on the way »),
   « Flirt, dating & relationship » reste ouvert ; Collection membre
   floutée + carte cadenas ; listes déroulantes de l'espace membre →
   fenêtre au style du site.
   v8 — 10/12/2026 : textes de loi en préparation (06 et 07) → casque de
   chantier + titre flouté ; espace membre : « A quick word on security »
   retiré, chiffres Following/Followers/UXD seulement sur Popularity ;
   Coach membre : page floutée + carte « A new feature is on the way »
   avec le cadenas argent et rouge.
   v7 — 10/12/2026 : pages du MEMBRE débloquées (Collection, Coach,
   Legal framework, historique des paiements + jetons). Côté créatrice,
   rien ne change. Pour rebloquer : remettre bloque: true.
   Chargé APRÈS app.v89.js (et les autres modules). Aucun code
   d'origine n'est modifié ni supprimé : ce fichier pose un bandeau
   « Crafted for our first members » (casque de chantier doré) sur
   les fonctionnalités en préparation, et empêche de les ouvrir.

   POUR DÉBLOQUER : passer le « bloque » de la partie à false
   ci-dessous, puis mettre ce fichier sur GitHub. C'est tout.
   PLUS TARD : le menu « Interrupteurs » du tableau de bord directeur
   écrira ces réglages dans Firestore (config/interrupteurs) ; ce
   fichier les lit déjà s'ils existent.
   ============================================================ */
(function () {
  'use strict';
  if (window.hmChantier) return;

  /* ---------- LES INTERRUPTEURS (true = bloqué, false = ouvert) ---------- */
  var SW = {
    live:          { bloque: true, nom: 'Live (Watch the live, Start my live)' },
    tips:          { bloque: true, nom: 'Tip history + montants (€, tokens, Segpay)' },
    tipMenu:       { bloque: true, nom: 'Tip Menu' },
    jeux:          { bloque: true, nom: 'Games' },
    showPrive:     { bloque: true, nom: 'Private show' },
    galeriePayante:{ bloque: true, nom: 'Paid gallery (Content)' },
    revenus:       { bloque: true, nom: 'Revenue & Sales' },
    coach:         { bloque: true, nom: 'Coach HoneymoonCherry (créatrice + membre)' },
    paiementsMembre:{ bloque: false, nom: 'Payment history + tokens du membre (casque dans la pastille)' },
    collection:    { bloque: false, nom: 'Collection (menu membre)' },
    coachMembre:   { bloque: false, nom: 'Coach HoneymoonCherry — menu MEMBRE (débloqué 10/12/2026)' },
    coachMembrePage:{ bloque: true, nom: 'Coach : sujet « HoneymoonCherry & creators » verrouillé (cadenas)' },
    collectionPage:{ bloque: true, nom: 'Collection membre : page floutée + « A new feature is on the way »' },
    espaceMembre:  { bloque: true, nom: 'Espace membre : sans message sécurité, chiffres seulement sur Popularity' },
    legalMembre:   { bloque: false, nom: 'Legal framework — menu MEMBRE (débloqué 10/12/2026)' },
    regles:        { bloque: true, nom: 'Rules + Legal framework (Legal update in progress)' },
    abonnement:    { bloque: true, nom: 'Subscription offer → honeymooncherry.com/premium' },
    filActuDash:   { bloque: true, nom: 'Dashboard v63 : Contenus → Fil d\'actualité (reels 15, teasers 15, photos illimitées) + archives dans Mon coffre privé (50 vidéos)' },
    accueilSocial: { bloque: true, nom: 'Accueil dashboard v76 (ordi + mobile) : page d\'accueil façon réseau social (photo ronde, chiffres, onglets Catalogue / Reels / Salon)' },
    vignettePost:  { bloque: true, nom: 'Accueil v75 (ordi + mobile) : vignette façon publication Instagram' },
    menuAllege:    { bloque: true, nom: 'v74 : menus allégés — My complaints, Amicable, Tip Menu, Games, Private show, Revenue & Sales, Tokens · lives, Content · this month cachés ; Tip history → Gift history' },
    sansPayant:    { bloque: true, nom: 'v73 : sans photos / vidéos payantes (tiroir du profil + Paid gallery du dashboard cachés)' },
    termesB:       { bloque: true, nom: 'Profil v72 : tiroir « More / Plus » sans casque, termes réseaux sociaux (1:1 call, Her live, Exclusive catalogue, Exclusive reels, Support her)' },
    profilInsta:   { bloque: true, nom: 'Profil v71 (ordi + mobile) : présentation façon Instagram + cadre « À propos d’elle » avec Plus / Moins, sans liens réseaux sociaux' },
    profilCadre:   { bloque: true, nom: 'Profil v69 (ordi + mobile) : présentation dans un cadre noir et or, titres or avec icônes, photo en haut ou « Photo à venir »' },
    accueilEpure:  { bloque: true, nom: 'Accueil v67 (ordi + mobile) : sans grand titre ni texte, bienvenue centrée (ordi), trait Reels / Nos créatrices (ordi), icônes alignées' },
    accueilHero:   { bloque: true, nom: 'Accueil v81w (ordi + mobile) : titre HoneymoonCherry, téléphone + 5 vignettes HoneymoonCherry, rangée du bas Catalogue / Reels / Chat / Fan lounge, sans logo en haut ni bloc Universe (cachés, pas supprimés)' },
    jaugesSocial: { bloque: true, nom: 'Jauges v82c (ordi + mobile) : style réseau social (cadres compacts, icônes SVG brillantes, barre violet → rose) ; « Seduction » devient « Sociabilité » ; titre « Mon univers » (maquette 81)' },
    legalCaches: { bloque: true, nom: 'Cadre légal v82c : les 2 chapitres floutés (Protection des mineurs à l’accès, Règles par format) sont CACHÉS (pas supprimés), numéros remis à la suite (maquette 75)' },
    connexionOrdiMembre: { bloque: true, nom: 'v82p : partie MEMBRE de connexionOrdi (corrigée : carte blanche = formulaire lui-même, identique à la page Créatrice)' },
    connexionOrdi: { bloque: true, nom: 'Connexion Membre + Créatrice v82k (ORDI uniquement, maquettes 104-105) : plein écran, fond dégradé de l’accueil, texte à gauche, formulaire dans une carte blanche à droite ; mêmes champs, mêmes boutons, mêmes actions. Mobile inchangé' },
    menuReseau: { bloque: true, nom: 'Menu v82j (maquettes 102-103, ordi + mobile) : titre « Rejoins la communauté / Join the community », fond en dégradé de l’accueil, boutons transparents ; ordi en plein écran avec 2 grandes cartes. Mêmes boutons, mêmes actions' },
    accueilPremium: { bloque: true, nom: 'Accueil v82f (maquettes 98-99) — ORDI : barre du haut sur toute la largeur, hero à gauche, Feeds et créatrices en grand à droite avec détails, 4 cartes sur une ligne, fond plus clair en dégradé, espaces PUBLICITÉ (carré à gauche + bannière). MOBILE : grandes vignettes qui défilent au doigt + 2 bannières PUBLICITÉ. Rien n’est supprimé' },
    coachRing: { bloque: true, nom: 'Coach HoneymoonCherry v82d (créatrice, ordi + mobile) : recherche + catégories, sujets en anneau incliné avec flèches blanches, stream sobre tapé mot par mot, J’aime/Copier/Partager, liste des sujets avec sources ; 33 sujets sourcés (maquettes 92 à 96). Remplace coachStream (gardé)' },
    coachStream: { bloque: false, nom: 'Coach HoneymoonCherry v82c (créatrice, ordi + mobile) : page « stream » façon Instagram — marque du site, sujets en ronds, posts sourcés, icônes SVG premium ; l’ancien contenu du Coach est caché, pas supprimé (maquette 80)' },
    profilViolet: { bloque: true, nom: 'Profil de la modèle v82b (ordi + mobile) : couleurs de l’accueil — fond violet en dégradé progressif vers plus sombre (photos mises en valeur), cadre « About her » au contour doré, boutons sombres en violet, textes gris éclaircis ; seules les couleurs changent (maquette 73)' },
    decorSalon: { bloque: true, nom: 'Salon des fans v82a (ordi + mobile) : décor au choix de la créatrice — 3 bonshommes (par défaut) ou cerises ; bouton flèche à côté de la lune + rubrique du tableau de bord (maquette 70)' },
    feedsDecor: { bloque: true, nom: 'Accueil v81zz (ordi + mobile) : rangée Feeds + Our creators, vignettes +30 %, motifs façon WhatsApp, Profile coming soon, boutons transparents, page créatrice Coming soon (maquettes 63-64)' },
    cherryViolet: { bloque: true, nom: 'Accueil v81zy (ordi + mobile) : logo HoneymoonCherry dans l\'en-tête à gauche, « Cherry » en violet dans le grand titre et la pastille de bienvenue (maquette 62)' },
    chargementHC: { bloque: true, nom: 'Chargement v81zw (ordi + mobile) : nouveau logo + lumière qui tourne sur le cercle autour de la flèche ; pas de chargement à l\'entrée des pages de connexion, chargement puis Menu à la sortie (maquette 60) — ancien logo masqué, pas supprimé' },
    connexionSecurite: { bloque: true, nom: 'Connexions v81zv (ordi + mobile) : bouton Copy / Copier dans chaque case, cadre « Par mesure de sécurité » en bas des pages Membre et Créatrice, menu des langues English puis Français (maquette 58)' },
    pagesSeparees: { bloque: true, nom: 'Connexions v81zu (ordi + mobile) : Espace créatrice = page Créatrice seule, Rejoindre = page Membre seule (choix Membre | Créatrice masqué), tout sur un seul écran sans défiler (maquette 55) — textes EN + FR de v81zs gardés' },
    menuFormulaires: { bloque: false, nom: '(COUPÉ v81zu) Menu public v81zt (ordi + mobile) : formulaires Membre (dans Rejoindre) et Créatrice (dans Espace créatrice) affichés directement dans le Menu, sur une seule page (maquette 54) — vraies pages de connexion gardées' },
    connexionUnique: { bloque: true, nom: 'Connexion unique v81zs (ordi + mobile) : une seule page « Connexion » avec choix Membre / Créatrice dans l\'en-tête fixe, textes complets EN + FR (maquette 53)' },
    entetesIdentiques: { bloque: true, nom: 'En-têtes v81zp (ordi + mobile) : en-têtes Créatrice et Membre identiques (même hauteur, même trait plein), fixes, le contenu défile dessous (maquette 52)' },
    connexionsIdentiques: { bloque: true, nom: 'Connexions v81zm (ordi + mobile) : connexion créatrice et connexion membre identiques au design des questions (maquette 46) — champs, boutons et liens d\'origine gardés ; logo, sous-titre et ← Retour d\'origine masqués, rien supprimé' },
    titresQuestions: { bloque: true, nom: 'Titres des questions v81zm (ordi + mobile) : « Ton nom de scène ? » / « Your stage name? », le « ? » et les mots à trait d\'union (es-tu…) ne passent jamais seuls à la ligne (maquette 43)' },
    questionsCreatrice: { bloque: true, nom: 'Questions v81zl (ordi + mobile) : à sa 1re ouverture, la créatrice répond à 13 questions simples (« Je ne veux pas répondre » partout) qui remplissent son profil — mêmes champs que la fiche, rien supprimé' },
    menuSimple:    { bloque: true, nom: 'Menu public v81zk (ordi + mobile) : menu simple blanc/violet (Rejoindre, Devenir créatrice, Espace créatrice, Se déconnecter + barre Accueil) — ancien menu masqué, rien supprimé' },
    pagesReseau2:  { bloque: true, nom: 'Pages v81zi (ordi + mobile) : Signaler un contenu, Inscription membre, Connexion membre au design réseau — textes, champs, boutons et liens inchangés' },
    pagesReseau1:  { bloque: true, nom: 'Pages v81zb (ordi + mobile) : Postuler, FAQ, Règles du site au design réseau de l\'accueil — textes, champs, boutons et liens inchangés' },
    menuBurger:    { bloque: true, nom: 'Menu public v81z (ordi + mobile) : design de l\'accueil (cartes prune + contour doré, tuiles d\'icônes, bouton Devenir membre doré) — textes, ordre, liens et survol inchangés' },
    salonTiroir:   { bloque: true, nom: 'Salon des fans v70 (ordi + mobile) : tiroir Reels / Catalogue côté créatrice, onglets à icônes, « Modifier » sans chevauchement, colonne sur ordi' },
    sansComments:  { bloque: true, nom: 'Dashboard v70 : menu « Comments » et ancienne liste « Comments received » cachés (pas supprimés)' },
    salonFans:     { bloque: true, nom: 'Salon des fans v64 (ordi + mobile) : plein écran, Reels + Catalogue en haut, chat modéré en dessous' },
    mainReel:      { bloque: true, nom: 'Dashboard v63 : Cherry Teaser → Main reel / Reel principal, partie Reels cachée' },
    uniTailles:    { bloque: true, nom: 'Dashboard v63 : Reel principal, Fil d\'actualité et coffre privé à tailles unifiées (ordi + mobile)' },
    dashTiles:     { bloque: true, nom: 'Dashboard v62 : accueil en rangée (Modifier mes infos, Mon abonnement Telegram, Plus) + tiroir des fonctions à venir' },
    telegramSub:   { bloque: true, nom: 'Abonnement v62 : lien Telegram de la créatrice + fenêtre 18+ sur le profil' },
    profilLayout:  { bloque: true, nom: 'Profil v61 (ordi + mobile) : description sous les likes ; boutons Chat / Abonnement ; menu en barre d\'icônes + tiroir « Plus » des fonctions à venir' },
    filActu:       { bloque: true, nom: 'Fil d\'actualité v59 (ordi + mobile) : sur le profil, Galerie → Fil d\'actualité ; reels 15 max, teasers 15 max, photos illimitées' },
    profilPhoto:   { bloque: true, nom: 'Profil v58 (ordi + mobile) : photo du profil réduite à une taille homogène ; sans photo : présentation premium « Photo à venir » comme la vignette' },
    retirerPhoto:  { bloque: true, nom: 'Espace créatrice v56 : bouton « Retirer » pour la photo/vidéo de couverture (vignette) et la photo/vidéo de présentation du profil ; vignette sans photo en version premium « Photo à venir »' },
    teaserAccueil: { bloque: true, nom: 'Accueil v54 (étape 1) : bande Cherry Teasers toujours visible au-dessus des vignettes — un seul teaser principal par créatrice, son nom au-dessus, bouton « Suivre mon actualité » ; sans teaser : case « Teaser à venir » ; les bulles de stories ne sont plus sur l\'accueil (elles iront dans son fil d\'actualité)' },
    chatNomPastille: { bloque: true, nom: 'Chat v53 (mobile) : le nom passe sous les boutons, centré au-dessus de l\'accueil, dans le même style que « Welcome », dans une pastille plate et discrète, en entier (même 30 lettres) ; accueil légèrement descendu' },
    sansAge18:     { bloque: true, nom: 'v52 : plus de fenêtre « Age verification — Yes, I\'m 18 / No » à l\'arrivée : on entre directement sur le site et le free chat' },
    sansFlou:      { bloque: true, nom: 'v51 : photos et vidéos plus floutées pour les visiteurs (le bandeau 🔞 « Contenus floutés » disparaît). La mention +18 du live reste.' },
    ageInscription:{ bloque: true, nom: "Vérification d'âge à la création de compte (retirée)" },
    faq:           { bloque: true, nom: 'FAQ : questions sur le payant + bouton Close' },
    universe:      { bloque: true, nom: 'Cartes « Universe » de l\'accueil + menu Universe (titre : One world…)' },
    pageModele:    { bloque: true, nom: 'Vignette accueil + page modèle : sans Cam & Content, boutons Apple premium, Subscribe → /premium, menus en construction en bas (v15)' },
    outilsCreatrice:{ bloque: true, nom: 'Espace créatrice : calendrier + notes en design Apple premium (v19)' },
    enteteFixe:    { bloque: true, nom: 'En-tête v80 (ordi + mobile) : barre profil compacte (photo + abonnements / abonnés / likes) fixe sous le Menu ; sur l\'Accueil elle apparaît quand on défile' },
    msgSocial:     { bloque: true, nom: 'Messages v79 (ordi + mobile) : liste des conversations façon réseau social noir et or (apparence seulement)' },
    pagesPlates:   { bloque: true, nom: 'Pages v81i : plus de grand contour autour des pages ; cadres, boutons, titres de section et icônes de même taille sur Fan lounge, Fil d\u2019actualité, Main reel, Messages (colonne centrée)' },
    menuAllege2:   { bloque: true, nom: 'v81s : menu Members, Rules et Tools cachés (pas supprimés) ; Coach garde son titre dans le menu mais sa page est vide' },
    pagesCourtes:  { bloque: true, nom: 'v81t : livraison 1 des pages courtes (une seule page) : Content (3 onglets), Main reel (aperçu 16:9, bloc « À savoir » replié), Business & Advices (3 lignes repliables)' },
    pagesOutils:   { bloque: true, nom: 'v81r : 3 pages validées (Tools, Members, Coach clients seulement) : cadres homogènes, onglets en une ligne, cartes membres' },
    pagesTextes:   { bloque: true, nom: 'v81p : 4 pages validées (Main reel texte + vidéo ordi en largeur, Rules sans casque, Business & Advices, règles des teasers) : cadres homogènes, textes en blocs' },
    menuLounge:    { bloque: false, nom: 'v81j (COUPÉ) : menu « Comments » renommé Fan lounge + titre Fan lounge' },
    titreAnim:     { bloque: false, nom: 'v81j/k (COUPÉ) : titre animé comme la page' },
    loungeUnePage: { bloque: true, nom: 'v81o : Fan lounge sur une seule page (zone de texte basse, textes masqués)' },
    titreMenu:     { bloque: true, nom: 'Barre titre v81f : icône + nom du menu sous le trait de l\u2019en-tête, sur toutes les pages du tableau de bord (défile avec la page)' },
    reelIcones:    { bloque: true, nom: 'Reel principal v81c : icônes ♥ 💬 ➤ 🔖 sur la carte vidéo, grisées (affichage seulement, les likes / commentaires seront construits à la fin)' },
    reelSocial:    { bloque: true, nom: 'Reel principal v78 (ordi + mobile) : habillage réseau social noir et or (apparence seulement, aucun bouton retiré)' },
    accueil4:      { bloque: true, nom: 'Accueil v77 : 4e symbole Messages + mini tableau de bord sous chaque symbole (chiffres réels seulement)' },
    pubVide:       { bloque: true, nom: 'Profil public v77 : Teasers / Catalogue vides = 3 rangées de cases grises + texte « bientôt »' },
    feedSocial:    { bloque: true, nom: 'Fil d\'actualité v76e (ordi + mobile) : habillage réseau social noir et or + carte « Quoi de neuf ? » (apparence seulement)' },
    editSocial:    { bloque: true, nom: 'Modifier mes infos v76d (ordi + mobile) : habillage réseau social + pourcentages premium (apparence seulement, enregistrement inchangé)' },
    editProfil:    { bloque: true, nom: 'Espace créatrice : « Edit my information » en design Apple premium (v20)' },
    membresCreatrice:{ bloque: true, nom: 'Espace créatrice : « Members sharing their profile » en liste + fiche plein écran (v22)' },
    plaintesListe: { bloque: true, nom: 'My complaints + Amicable (membre et créatrice) : boutons séparés + pages plein écran (v24)' },
    navUnifiee:    { bloque: true, nom: '« Profile » au lieu de « Live & profile » + haut fixe et cartes séparées (Members, My complaints, Amicable) (v25)' },
    amPleinEcran:  { bloque: true, nom: 'Conversation Amicable en plein écran sur ordinateur (v26)' },
    cadresFixes:   { bloque: true, nom: 'Haut de page dans un cadre fixe, sans grand cadre derrière ; héros fixe dans les pages plein écran ; conversation Amicable ouverte dans la page (v27)' },
    chatPlein:     { bloque: true, nom: 'Plaintes + Amicable : sans cadre du haut ; conversations ouvertes en plein écran comme un chat, tout de suite (v28)' },
    menuDeroulant: { bloque: true, nom: 'Plaintes : New complaint + Technical issue dans un menu ; catégories qui se déroulent ; Amicable par catégorie ; messages en plein écran (v29)' },
    coachCreatrice:{ bloque: false, nom: 'Coach HoneymoonCherry — menu CRÉATRICE (débloqué 10/12/2026, v30)' },
    reglesMenuCreatrice:{ bloque: false, nom: 'Rules + Legal framework — menus CRÉATRICE (débloqués 10/12/2026, v30 ; chapitres paiement/nudité toujours verrouillés via « regles »)' },
    verrousCreatrice:{ bloque: true, nom: 'Créatrice : texte des Rules + charte Live & Private show (casque « Legal update in progress ») ; Coach « Tips & growing your page » (cadenas) (v31)' },
    motifsSimplifies:{ bloque: true, nom: 'Plaintes : liste comme les messages + corbeille ; motifs cam / live / paiement floutés + nouveaux motifs du site simplifié (v32)' },
    amListe:       { bloque: true, nom: 'Amicable : même page que les plaintes (une liste, chat au clic, corbeille) (v35)' },
    amicableBloc:  { bloque: true, nom: 'Amicable bloqué (pas de paiement sur le site simplifié) : menus membre + créatrice et bouton « À l\'amiable » du chat (v38)' },
    membresInsta:  { bloque: true, nom: 'Espace créatrice — Members : liste comme Complaints + fiche style Instagram/Apple, boutons distincts, photos sans attente (v39)' },
    chatThemes:    { bloque: true, nom: 'Chat privé : 2 styles au choix — A blanc satin / B noir velours (bouton lune), ordi + mobile (v40)' },
    chatSujets:    { bloque: true, nom: 'Chat : sujets plus clairs + phrases flirt, flèches sur ordi, cœur du bandeau sans chevauchement (v41)' },
    inscriptionRenforcee: { bloque: true, nom: 'Inscription v49 (ordi + mobile) : pseudo, e-mail (reconnu : format, adresses jetables, fautes de frappe) et mot de passe renforcés — pseudo unique entre membres ET modèles, e-mail vérifié, jauge de force + pas de pseudo/e-mail ni de suite simple dans le mot de passe' },
    menuAccueil:   { bloque: true, nom: 'Mon espace (modèle) v48 : 1re rubrique « Accueil et profil » (au lieu du titre vide) avec une icône maison au lieu de la caméra' },
    chatNoSelfReport: { bloque: true, nom: 'Chat v47 : sur ses propres messages, plus de « Signaler » (on ne se signale pas soi-même) ; « Supprimer » reste' },
    chatLienSite:  { bloque: true, nom: 'Chat (modèle) v45 : Occasion phrases retiré du menu, Subscription offer sous cadenas, bouton lien du site (à côté de l\'ambiance) qui explique à la modèle d\'envoyer le lien à ses clients' },
    chatMenuModele:{ bloque: false, nom: 'Chat (modèle) : Occasion phrases + Subscription offer retirés du menu — NON retenu, menu comme avant (v41)' },
    chatReessai:   { bloque: true, nom: 'Chat : erreur « Missing or insufficient permissions » → jeton rafraîchi et chat rechargé tout seul (v41)' },
    chatV44:       { bloque: true, nom: 'Chat v44 : accueil dans la barre du haut, hôtesse en haut à droite (fixe jusqu\'à ×), bulles verre Apple (modèle rose-rouge, membre blanc), bulles et cœurs qui ne tremblent plus' },
    chatHotesse:   { bloque: true, nom: 'Chat : sujets pour faire connaissance + hôtesse HoneyMoonCherry qui présente la question dans une bulle blanche (v43)' },
    chatBoutons:   { bloque: true, nom: 'Chat : Tips & rules, Tip, Orders, Subscription (cadenas dans le menu)' }
  };
  function on(k) { return !!(SW[k] && SW[k].bloque === true); }

  var PREMIUM_URL = 'https://honeymooncherry.com/premium';
  var HELMET = 'casque-chantier-or.png?v=1';
  var LOCK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="11" width="15" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';

  /* ---------- Quoi bloquer, et où ---------- */
  // Boutons/onglets : bandeau + clic bloqué. blur = titre flouté (vu par membres/visiteurs).
  var ITEMS = [
    { id: 'room-watch-live-btn',     k: 'live',      kind: 'btn',  blur: true },
    { id: 'my-start-live-btn',       k: 'live',      kind: 'btn' },
    { id: 'my-tip-history-btn',      k: 'tips',      kind: 'btn' },
    { id: 'my-tab-btn-tipmenu',      k: 'tipMenu',   kind: 'row' },
    { id: 'my-tab-btn-games',        k: 'jeux',      kind: 'row' },
    { id: 'my-tab-btn-privateshow',  k: 'showPrive', kind: 'row' },
    { id: 'my-tab-btn-ca',           k: 'revenus',   kind: 'row' },
    { id: 'my-tab-btn-coach',        k: 'coachCreatrice', kind: 'row' },
    { id: 'member-tab-tools',        k: 'coachMembre',     kind: 'row' },
    { id: 'my-tab-btn-rules',        k: 'reglesMenuCreatrice', kind: 'row', legal: true },
    { id: 'my-tab-btn-legal',        k: 'reglesMenuCreatrice', kind: 'row', legal: true },
    { id: 'member-tab-legal',        k: 'legalMembre',    kind: 'row', legal: true },
    { id: 'member-tab-purchases',    k: 'collection',kind: 'row' },
    // Profil de la créatrice vu par les membres / visiteurs : titre flouté + bandeau
    { id: 'room-tab-btn-tipmenu',    k: 'tipMenu',   kind: 'tab',  blur: true },
    { id: 'room-tab-btn-pvt',        k: 'showPrive', kind: 'tab',  blur: true },
    { id: 'tab-btn-privateshow',     k: 'showPrive', kind: 'tab',  blur: true }
  ];

  /* ---------- Styles ---------- */
  function css() {
    if (document.getElementById('hmcn-css')) return;
    var s = document.createElement('style');
    s.id = 'hmcn-css';
    s.textContent = [
      '.hmcn-badge{display:inline-flex !important;align-items:center;gap:8px;max-width:100%;box-sizing:border-box;padding:5px 12px 5px 8px;border-radius:14px;background:rgba(7,3,14,.82);border:1px solid rgba(214,169,78,.45);box-shadow:0 0 14px rgba(196,65,90,.2);text-align:left;line-height:1.2;pointer-events:none;flex-shrink:1;min-width:0}',
      '.hmcn-badge img{flex:0 0 auto;width:26px !important;height:auto !important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5)) !important;-webkit-filter:drop-shadow(0 1px 3px rgba(0,0,0,.5)) !important}',
      '.hmcn-badge .hmcn-tx{display:flex;flex-direction:column;min-width:0}',
      '.hmcn-badge b{font:600 11.5px/1.25 Inter,system-ui,sans-serif !important;letter-spacing:.02em;color:#ecd39a !important;white-space:normal;text-transform:none !important}',
      '.hmcn-badge i{font:italic 500 10px/1.2 Fraunces,Georgia,serif !important;color:#b9a27a !important}',
      '.hmcn-badge.hmcn-legal{gap:6px;padding:4px 11px;color:#e9e1d4 !important;border-color:rgba(233,225,212,.35)}',
      '.hmcn-badge.hmcn-legal b{font:600 10.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.06em;text-transform:uppercase !important;color:#e9e1d4 !important}',
      /* boutons (live, tip history) : texte au-dessus, bandeau dessous, dans le bouton */
      '.hmcn-btn{display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:6px !important;height:auto !important;overflow:hidden}',
      '.btn-primary .hmcn-badge{background:rgba(26,18,8,.86)}',
      '.hmcn-blur{filter:blur(5px);-webkit-filter:blur(5px);opacity:.7;user-select:none}',
      /* lignes du menu : bandeau sous le titre, ligne légèrement grisée */
      'html body .hmcn-row, html body .hm-smenu .my-tab-btn.hmcn-row, html body .hm-smenu .member-tab.hmcn-row{flex-wrap:wrap !important;align-content:flex-start !important;row-gap:2px !important;padding-bottom:10px !important}',
      'html body .hmcn-row .hmcn-break{flex:0 0 100%;height:0;order:9}',
      'html body .hmcn-row > .hmcn-badge{order:10;margin-left:48px;max-width:calc(100% - 48px)}',
      'html body .hmcn-off, html body .hm-smenu .my-tab-btn.hmcn-off, html body .hm-smenu .member-tab.hmcn-off{color:#9a93a2 !important}',
      'html body .hmcn-off .my-tab-icon, html body .hmcn-off .hm-tab-ico{opacity:.45}',
      'html body .hmcn-off::after{opacity:.35 !important}',
      /* zones floutées (montants, galerie payante, historique des paiements) */
      '.hmcn-amount{filter:blur(6px);-webkit-filter:blur(6px);user-select:none;pointer-events:none}',
      '.hmcn-zone{position:relative}',
      '.hmcn-zone > :not(.hmcn-ov):not(h2){filter:blur(7px);-webkit-filter:blur(7px);opacity:.6;pointer-events:none;user-select:none}',
      '.hmcn-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:8px;z-index:2}',
      '.hmcn-center{display:flex;justify-content:center;margin:10px auto 0}',
      '.hmcn-hide{display:none !important}',
      /* tokens du membre : casque doré + nombre flouté (mobile : casque seul) */
      '#topbar-token-pill, .hm-mbar-tok{font-size:0 !important;gap:6px !important;align-items:center !important}',
      '#topbar-token-pill::before, .hm-mbar-tok::before{content:"";flex:0 0 auto;width:22px;height:16px;background:url(' + HELMET + ') center/contain no-repeat}',
      '#topbar-token-pill > span, .hm-mbar-tok > span{font-size:14px !important;filter:blur(4px);-webkit-filter:blur(4px);user-select:none}',
      '@media (max-width:600px){#topbar-token-pill > span, .hm-mbar-tok > span{display:none !important}}',
      /* onglets du profil (Tip Menu, Private show) : bandeau sous le titre, à gauche */
      '.hmcn-tab{align-items:flex-start !important}',
      /* FAQ et Legal framework */
      '#faq-modal .faq-item.hmcn-faq{cursor:default}',
      '#faq-modal .faq-item.hmcn-faq .faq-question{filter:blur(5px);-webkit-filter:blur(5px);user-select:none}',
      '#faq-modal .faq-item.hmcn-faq > .hmcn-badge{margin:0 20px 14px}',
      '#faq-modal .faq-item.hmcn-faq .faq-answer{display:none !important}',
      'details.hmcn-lock > summary{flex-wrap:wrap !important;row-gap:6px}',
      'details.hmcn-lock > summary > .hmcn-break{flex:0 0 100%;height:0;order:9}',
      'details.hmcn-lock > summary > .hmcn-badge{order:10}',
      /* tiroir « en préparation » du menu créatrice */
      '.hmcn-drawer{border:1px solid rgba(214,169,78,.4);border-radius:18px;background:rgba(7,3,14,.6);overflow:hidden;margin-top:6px}',
      '.hmcn-dh{display:flex;align-items:center;gap:12px;width:100%;padding:14px;background:none;border:0;cursor:pointer;text-align:left;color:inherit}',
      '.hmcn-dh img{flex:0 0 auto;width:26px;height:auto}',
      '.hmcn-dh .hmcn-dt{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.hmcn-dh .hmcn-dt b{font:600 15px/1.25 Inter,system-ui,sans-serif;color:#ecd39a}',
      '.hmcn-dh .hmcn-dt i{font:italic 500 12px/1.2 Fraunces,Georgia,serif;color:#b9a27a}',
      '.hmcn-cnt{flex:0 0 auto;font:700 12px Inter,system-ui,sans-serif;color:#1a1208;background:#D6A94E;border-radius:999px;padding:3px 9px}',
      '.hmcn-chev{flex:0 0 auto;width:9px;height:9px;border-right:1.6px solid #b9a27a;border-bottom:1.6px solid #b9a27a;transform:rotate(45deg);margin:0 6px 4px 2px;transition:transform .2s}',
      '.hmcn-drawer.open .hmcn-chev{transform:rotate(-135deg);margin-bottom:-4px}',
      '.hmcn-db{display:none;border-top:1px solid rgba(214,169,78,.2);padding:4px 6px 10px}',
      '.hmcn-drawer.open .hmcn-db{display:block}',
      '.hmcn-sub{font:600 10.5px/1.2 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.14em;color:#8c8494;margin:12px 8px 4px;text-transform:uppercase}',
      'html body .hmcn-drawer .my-tab-btn .my-tab-icon, html body .hmcn-drawer .hmcn-break, html body .hmcn-drawer .my-tab-btn > .hmcn-badge:not(.hmcn-legal){display:none !important}',
      'html body .hm-smenu .hmcn-drawer .my-tab-btn.hmcn-row > .hmcn-badge.hmcn-legal{margin-left:38px;max-width:calc(100% - 38px)}',
      '.hmcn-num{flex:0 0 24px;height:24px;border-radius:50%;border:1px solid rgba(214,169,78,.5);color:#D6A94E;font:700 11.5px Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center}',
      '.hmcn-cat-empty{display:none !important}',
      /* pastille de bienvenue : photo + 2e ligne */
      '#hm-welcome-pill .hmcn-join{display:block;font-size:.82em;font-weight:500;color:#D6A94E;margin-top:2px}',
      '#hm-welcome-pill .hmcn-av{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}',
      '#hm-welcome-pill .hm-welcome-ico.hmcn-has{padding:0 !important;overflow:hidden;box-shadow:0 0 0 2px #D6A94E}',
      /* profil du membre : rond « Add photo » en pointillés */
      '#member-avatar-preview.hmcn-addph{width:104px !important;height:104px !important;min-width:104px;border-radius:50% !important;border:2px dashed #D6A94E !important;background:rgba(214,169,78,.06) !important;display:flex !important;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;font-size:0}',
      '#member-avatar-preview.hmcn-addph b{font:600 12px Inter,system-ui,sans-serif;color:#ecd39a}',
      /* fenêtre au clic */
      '#hmcn-pop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(7,3,14,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .25s ease}',
      '#hmcn-pop.on{opacity:1}',
      '#hmcn-pop .hmcn-card{position:relative;max-width:340px;width:100%;text-align:center;padding:30px 24px 26px;border-radius:22px;background:linear-gradient(160deg,#140a1c,#07030e);border:1px solid rgba(214,169,78,.35);box-shadow:0 18px 60px rgba(139,26,47,.35);transform:translateY(8px);transition:transform .25s ease}',
      '#hmcn-pop.on .hmcn-card{transform:none}',
      '#hmcn-pop .hmcn-card img{width:74px;height:auto;margin:0 auto 14px;display:block}',
      '#hmcn-pop .hmcn-card .hmcn-lk{width:48px;height:48px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(233,225,212,.35);color:#e9e1d4}',
      '#hmcn-pop .hmcn-t{font:600 21px/1.25 Fraunces,Georgia,serif;color:#D6A94E;margin:0}',
      '#hmcn-pop .hmcn-s{font:italic 500 13px/1.3 Fraunces,Georgia,serif;color:#b9a27a;margin-top:6px}',
      "/* ===== v6 : CHAT — design (maquette v21) ===== */",
      "html body #chat-modal.hmcn-chat{background:radial-gradient(120% 60% at 85% 0%,rgba(190,30,45,.35),transparent 60%),radial-gradient(90% 60% at 0% 100%,rgba(230,120,60,.18),transparent 60%),linear-gradient(180deg,#24070d 0%,#14040a 55%,#0b0306 100%) !important;color:#f5e9e4 !important}",
      "html body #chat-modal.hmcn-chat .chat-header{background:transparent !important;border-bottom:1px solid rgba(232,190,150,.15) !important}",
      "html body #chat-modal.hmcn-chat .chat-header-avatar{border:2px solid #e8c9a0 !important;box-shadow:0 0 12px rgba(220,60,60,.5)}",
      "html body #chat-modal.hmcn-chat .chat-header-name{color:#fff !important}",
      "html body #chat-modal.hmcn-chat .chat-back-btn,html body #chat-modal.hmcn-chat .chat-cart-help-btn,html body #chat-modal.hmcn-chat .chat-cart-btn,html body #chat-modal.hmcn-chat .chat-emoji-btn,html body #chat-modal.hmcn-chat .chat-reaction-btn,html body #hmcn-cm-btn,html body #hmcn-cm .hmcn-cm-x{background:linear-gradient(180deg,#fbfbfd 0%,#e4e6ea 48%,#cdd0d6 52%,#eef0f3 100%) !important;border:1px solid rgba(255,255,255,.9) !important;box-shadow:0 0 0 1px rgba(196,20,32,.55),0 3px 10px rgba(0,0,0,.45),inset 0 1px 0 #fff,inset 0 -2px 4px rgba(0,0,0,.12) !important;color:#b3121f !important;backdrop-filter:none !important}",
      "html body #chat-modal.hmcn-chat .chat-back-btn svg,html body #chat-modal.hmcn-chat .chat-cart-btn svg,html body #chat-modal.hmcn-chat .chat-cart-help-btn svg{color:#1d1d1f;stroke:currentColor}",
      "html body #chat-modal.hmcn-chat .chat-reaction-btn[style*=\"width:auto\"]{border-radius:16px !important}",
      "html body #chat-modal.hmcn-chat .chat-reaction-btn span{color:#7a0d18 !important}",
      "#hmcn-cm-btn{flex-shrink:0;height:34px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;padding:0 14px 0 11px;font:700 12px Inter,system-ui,sans-serif;color:#1d1d1f !important;position:relative;cursor:pointer;margin-left:4px}",
      "#hmcn-cm-btn svg{width:17px;height:17px;stroke:#b3121f;fill:none;stroke-width:2.2;stroke-linecap:round}",
      "#hmcn-cm-btn b{font-weight:700;color:#1d1d1f}",
      "#hmcn-cm-btn .hmcn-cm-dot{position:absolute;top:-2px;right:-2px;width:10px;height:10px;border-radius:50%;background:#e2384a;box-shadow:0 0 8px #e2384a;border:2px solid #24070d}",
      "#hmcn-cm-free{text-align:center;padding:8px 0 0;font:600 11px Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e8c9a0;flex-shrink:0}",
      "html body #chat-modal.hmcn-chat:not(.hmcn-chat-lock) #hmcn-cm-free{display:none}",
      "html body #chat-modal.hmcn-chat.hmcn-chat-lock .chat-tabs-row{display:none !important}",
      "html body #chat-modal.hmcn-chat .chat-messages{max-height:none !important;flex:1 1 auto !important;background:transparent !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row{max-width:80% !important}",
      "html body #chat-modal.hmcn-chat .dm-sender-name{color:#e8c9a0 !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble{position:relative;overflow:hidden;color:#fff !important;font-size:15px !important;font-weight:500;line-height:1.4 !important;padding:12px 18px !important;border-radius:22px !important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}",
      "html body #chat-modal.hmcn-chat .dm-bubble:before{content:\"\";position:absolute;left:10%;right:10%;top:0;height:45%;border-radius:0 0 50% 50%/0 0 100% 100%;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0));pointer-events:none}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmcn-v-creator .dm-bubble-row.mine .dm-bubble{background:linear-gradient(160deg,rgba(226,56,74,.55),rgba(150,14,32,.45)) !important;border:1px solid rgba(255,150,160,.35) !important;box-shadow:0 8px 26px rgba(200,30,50,.35),inset 0 1px 0 rgba(255,255,255,.3) !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:linear-gradient(160deg,rgba(70,130,255,.5),rgba(30,70,200,.42)) !important;border:1px solid rgba(150,190,255,.4) !important;box-shadow:0 8px 26px rgba(40,90,255,.35),inset 0 1px 0 rgba(255,255,255,.3) !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row.theirs .dm-bubble{border-bottom-left-radius:6px !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row.mine .dm-bubble{border-bottom-right-radius:6px !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble-time{color:#d9a8a0 !important}",
      "html body #chat-modal.hmcn-chat .dm-like-btn{color:#d9a8a0}",
      "html body #chat-modal.hmcn-chat .dm-like-btn.liked{color:#ff5a7a}",
      "html body #chat-modal.hmcn-chat .chat-topics-row{border-top:1px solid rgba(232,190,150,.15) !important}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip{--hw:30,95%;background:hsla(var(--hw),55%,.16) !important;border:1px solid hsla(var(--hw),70%,.45) !important;color:#ffe9e0 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12) !important;backdrop-filter:blur(8px)}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip:nth-child(6n+2){--hw:18,90%}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip:nth-child(6n+3){--hw:350,80%}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip:nth-child(6n+4){--hw:8,85%}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip:nth-child(6n+5){--hw:340,80%}",
      "html body #chat-modal.hmcn-chat .chat-topic-chip:nth-child(6n){--hw:38,90%}",
      "html body #chat-modal.hmcn-chat .chat-input-row{border-top:0 !important}",
      "html body #chat-modal.hmcn-chat .chat-input-row textarea{background:rgba(255,240,235,.06) !important;border:1px solid rgba(232,190,150,.35) !important;box-shadow:inset 0 2px 8px rgba(0,0,0,.4);border-radius:22px !important;color:#fff !important}",
      "html body #chat-modal.hmcn-chat .chat-send-btn{background:linear-gradient(180deg,#e2384a,#a80f1e) !important;color:#fff !important;box-shadow:0 0 14px rgba(226,56,74,.6),inset 0 1px 0 rgba(255,255,255,.4) !important}",
      "@media(min-width:900px){",
      "html body #chat-modal.hmcn-chat .chat-body-wrap{width:100%;max-width:1000px;margin:0 auto}",
      "html body #chat-modal.hmcn-chat .dm-bubble-row{max-width:68% !important}",
      "html body #chat-modal.hmcn-chat .dm-bubble{font-size:18px !important;padding:15px 22px !important;border-radius:26px !important}",
      "html body #chat-modal.hmcn-chat .chat-reaction-btn:not([style*=\"width:auto\"]){width:44px !important;height:44px !important}",
      "}",
      "/* menu tiroir */",
      "#hmcn-cm{display:none}",
      "html body #chat-modal.hmcn-menu-on #hmcn-cm{display:block}",
      "#hmcn-cm .hmcn-cm-ov{position:absolute;inset:0;z-index:60;background:rgba(8,2,4,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}",
      "#hmcn-cm .hmcn-cm-panel{position:absolute;top:0;right:0;bottom:0;z-index:61;width:34vw;min-width:420px;max-width:100%;box-sizing:border-box;overflow-y:auto;padding:22px 20px;color:#f5e9e4;background:radial-gradient(120% 50% at 100% 0%,rgba(190,30,45,.4),transparent 60%),linear-gradient(180deg,#2a0810,#12040a);border-left:1px solid rgba(232,190,150,.25);box-shadow:-20px 0 50px rgba(0,0,0,.6);animation:hmcnCmIn .25s ease-out}",
      "@keyframes hmcnCmIn{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}",
      "#hmcn-cm h3{margin:0 0 4px;font:600 22px Fraunces,Georgia,serif;color:#f1d48c}",
      "#hmcn-cm .hmcn-cm-sub{margin:0 0 6px;font-size:12px;color:#d9a8a0}",
      "#hmcn-cm .hmcn-cm-x{position:absolute;top:18px;right:18px;width:34px;height:34px;border-radius:50%;font-size:20px;line-height:1;cursor:pointer;color:#1d1d1f !important}",
      "#hmcn-cm .hmcn-cm-grp{font:700 10.5px Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#e8c9a0;margin:16px 2px 8px}",
      "html body #hmcn-cm .chat-quick-actions-row{display:flex !important;flex-direction:column !important;gap:9px !important;margin:0 !important;padding:0 !important}",
      "html body #hmcn-cm .chat-quick-actions-row > button,html body #hmcn-cm .hmcn-cm-it{position:relative;overflow:hidden;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;margin:0 !important;height:54px;padding:0 18px !important;border-radius:26px !important;font:600 15.5px Inter,system-ui,sans-serif !important;color:#1d1d1f !important;text-align:left;cursor:pointer;background:linear-gradient(180deg,#ffffff 0%,#f4f4f7 50%,#e4e5ea 100%) !important;border:1px solid #fff !important;box-shadow:0 8px 24px rgba(0,0,0,.35),inset 0 -3px 6px rgba(0,0,0,.08) !important}",
      "html body #hmcn-cm .chat-quick-actions-row > button:before,html body #hmcn-cm .hmcn-cm-it:before{content:\"\";position:absolute;left:10%;right:10%;top:0;height:48%;border-radius:0 0 50% 50%/0 0 100% 100%;background:linear-gradient(180deg,#fff,rgba(255,255,255,0));pointer-events:none}",
      "html body #hmcn-cm .chat-quick-actions-row > button > *,html body #hmcn-cm .hmcn-cm-it > *{position:relative}",
      "html body #hmcn-cm .chat-quick-actions-row > button svg{width:17px !important;height:17px !important;color:#b3121f}",
      "html body #chat-modal.hmcn-chat-lock #hmcn-cm #chat-mod-btn,html body #chat-modal.hmcn-chat-lock #hmcn-cm #chat-tip-btn{display:none !important}",
      "html body #hmcn-cm #chat-subscribe-member-btn:after{content:\"↗\";margin-left:auto;font-weight:800;color:#b3121f;position:relative}",
      "#hmcn-cm .hmcn-cm-tw{margin-top:16px;border-radius:20px;padding:6px 10px 12px;background:rgba(255,235,225,.05);border:1px solid rgba(232,190,150,.3)}",
      "#hmcn-cm .hmcn-cm-twh{display:flex;align-items:center;gap:10px;width:100%;padding:6px 4px 8px;background:none;border:0;border-bottom:1px solid rgba(232,190,150,.2);cursor:pointer;text-align:left;color:inherit}",
      "#hmcn-cm .hmcn-cm-tw:not(.open) .hmcn-cm-twh{border-bottom:0}",
      "#hmcn-cm .hmcn-cm-twh img{height:36px;width:auto}",
      "#hmcn-cm .hmcn-cm-tt{flex:1;display:flex;flex-direction:column}",
      "#hmcn-cm .hmcn-cm-tt b{font:600 14px Fraunces,Georgia,serif;color:#f1d48c}",
      "#hmcn-cm .hmcn-cm-tt i{font:400 11px Inter,system-ui,sans-serif;font-style:normal;color:#d9a8a0}",
      "#hmcn-cm .hmcn-cm-ch{color:#e8c9a0;font-weight:700;transition:transform .2s}",
      "#hmcn-cm .hmcn-cm-tw:not(.open) .hmcn-cm-ch{transform:rotate(180deg)}",
      "#hmcn-cm .hmcn-cm-tw:not(.open) #hmcn-cm-soon{display:none}",
      "#hmcn-cm .hmcn-cm-cat{font:700 10px Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#e8c9a0;margin:12px 4px 6px}",
      "html body #hmcn-cm .hmcn-cm-it{height:50px;font-size:15px !important;margin-bottom:6px !important}",
      "#hmcn-cm .hmcn-cm-l{flex:1}",
      "#hmcn-cm .hmcn-cm-it img{height:32px;width:auto;margin:-4px 0}",
      "#hmcn-cm .hmcn-cm-num{width:20px;height:20px;border-radius:50%;background:linear-gradient(180deg,#e2384a,#a80f1e);color:#fff;font:800 11px Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;flex:0 0 auto}",
      "@media(max-width:600px){",
      "#hmcn-cm-btn b{display:none}",
      "#hmcn-cm-btn{padding:0 9px}",
      "#hmcn-cm .hmcn-cm-panel{left:0;width:auto;min-width:0;border-left:0;padding:22px 18px;animation-name:hmcnCmUp}",
      "@keyframes hmcnCmUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}",
      "}",
      "/* notification cadenas */",
      "#hmcn-pop.hmcn-pop-lock .hmcn-card{max-width:360px;padding:26px 24px 24px;border-radius:24px;background:radial-gradient(120% 70% at 50% 0%,rgba(190,30,45,.4),transparent 60%),linear-gradient(160deg,#2a0810,#0b0306);border:1px solid rgba(232,190,150,.35);box-shadow:0 0 40px rgba(200,30,50,.4);color:#f5e9e4}",
      "#hmcn-pop.hmcn-pop-lock .hmcn-card img{width:150px;margin:0 auto 10px}",
      "#hmcn-pop.hmcn-pop-lock .hmcn-t{font:600 22px/1.25 Fraunces,Georgia,serif;color:#f1d48c;margin:4px 0 8px}",
      "#hmcn-pop.hmcn-pop-lock .hmcn-en{font:500 14.5px/1.5 Inter,system-ui,sans-serif;color:#f5e9e4;margin:0}",
      "#hmcn-pop.hmcn-pop-lock .hmcn-fr{font:italic 500 13px/1.5 Inter,system-ui,sans-serif;color:#d9a8a0;margin:8px 0 0}",
      "#hmcn-pop.hmcn-pop-lock .hmcn-ok{display:block;width:100%;margin-top:18px;height:46px;border:0;border-radius:999px;background:linear-gradient(180deg,#ffffff,#e4e5ea);color:#1d1d1f;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}",
      '/* v8 : lois → casque, titre flouté */',
      'details.hmcn-lock > summary > span:not(.lg-num):not(.lg-zero):not(.hmcn-badge):not(.hmcn-break){filter:blur(4px);opacity:.75}',
      '.hmcn-badge.hmcn-legal img{width:26px;height:auto}',
      '/* v8 : espace membre */',
      '#member-modal-body.hmcn-ms .security-reminder-note{display:none !important}',
      '#member-modal-body.hmcn-ms:not(.hmcn-ms-pop) .popularity-hero{display:none !important}',
      '#member-tab-body.hmcn-coach-lock{position:relative;min-height:520px}',
      '#member-tab-body.hmcn-coach-lock > :not(.hmcn-coach-card){filter:blur(7px);opacity:.55;pointer-events:none;user-select:none}',
      '.hmcn-coach-card{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;padding:20px}',
      '.hmcn-coach-card .hmcn-cc{max-width:360px;text-align:center;padding:24px 22px;border-radius:20px;background:linear-gradient(160deg,rgba(42,8,16,.94),rgba(18,6,20,.94));border:1px solid rgba(232,190,150,.35);box-shadow:0 20px 60px rgba(0,0,0,.5),0 0 40px rgba(214,40,60,.25)}',
      '.hmcn-coach-card img{width:130px;height:auto;margin:0 auto 8px;display:block;filter:drop-shadow(0 10px 20px rgba(0,0,0,.5))}',
      '.hmcn-coach-card .hmcn-cc-t{margin:4px 0 8px;font:600 22px/1.25 Fraunces,Georgia,serif;color:#f1d48c}',
      '.hmcn-coach-card .hmcn-cc-en{margin:0;font:500 14px/1.5 Inter,system-ui,sans-serif;color:#f3ecf5}',
      '.hmcn-coach-card .hmcn-cc-fr{margin:8px 0 0;font:italic 500 13px/1.5 Inter,system-ui,sans-serif;color:#d9b8c8}',
      '/* v9 : Coach — sujet verrouillé (même taille que l autre) */',
      '.coach-theme-btn.hmcn-theme-lock{position:relative;overflow:hidden}',
      '.coach-theme-btn.hmcn-theme-lock > :not(.hmcn-theme-over){filter:blur(4px);opacity:.35}',
      '.hmcn-theme-over{position:absolute;inset:0;display:flex;align-items:center;gap:14px;padding:0 16px;text-align:left;background:linear-gradient(160deg,rgba(42,8,16,.9),rgba(28,10,26,.9));border:1px solid rgba(232,190,150,.35);border-radius:inherit}',
      '.hmcn-theme-over img{width:46px;height:46px;object-fit:contain;flex:0 0 46px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))}',
      '.hmcn-theme-over b{display:block;font:600 16px/1.25 Fraunces,Georgia,serif;color:#f1d48c}',
      '.hmcn-theme-over i{display:block;font:400 13px Inter,system-ui,sans-serif;font-style:normal;color:#c9bccf;margin-top:2px}',
      '/* v9 : listes déroulantes → fenêtre du site */',
      'select.hmcn-sel{display:none !important}',
      '.hmcn-sel-btn{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:50px;padding:0 16px;border-radius:14px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);color:#fff;font:500 15.5px Inter,system-ui,sans-serif;text-align:left;cursor:pointer;margin:6px 0}',
      '.hmcn-sel-btn i{font-style:normal;color:rgba(233,200,138,.8);font-size:18px}',
      '#hmcn-sheet{position:fixed;inset:0;z-index:2147483001;background:rgba(10,6,14,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .2s}',
      '#hmcn-sheet.on{opacity:1}',
      '#hmcn-sheet .hmcn-sh-in{width:100%;max-width:480px;padding:10px 12px 18px;transform:translateY(20px);transition:transform .22s}',
      '#hmcn-sheet.on .hmcn-sh-in{transform:none}',
      '#hmcn-sheet .hmcn-sh-list,#hmcn-sheet .hmcn-sh-x{border-radius:16px;background:rgba(42,30,52,.97);border:1px solid rgba(233,200,138,.25);overflow:hidden}',
      '#hmcn-sheet .hmcn-sh-t{text-align:center;padding:12px;font:400 13px Inter,system-ui,sans-serif;color:#c9bccf;border-bottom:1px solid rgba(255,255,255,.08)}',
      '#hmcn-sheet .hmcn-sh-list button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:56px;padding:0 18px;background:none;border:0;border-top:1px solid rgba(255,255,255,.08);color:#f5eef7;font:500 16px Inter,system-ui,sans-serif;text-align:left;cursor:pointer}',
      '#hmcn-sheet .hmcn-sh-list button:first-of-type{border-top:0}',
      '#hmcn-sheet .hmcn-sh-list b{color:#f0d59c}',
      '#hmcn-sheet .hmcn-sh-x{display:block;width:100%;margin-top:8px;height:56px;color:#f0d59c;font:700 17px Inter,system-ui,sans-serif;cursor:pointer}',
      '/* v10 : badge Collection dans le menu membre */',
      '.hmcn-ms .hm-tk details.hmcn-tk-menu{margin:0 0 18px}',
      '.hmcn-ms .hm-tk .hmcn-tk-menu>summary svg:first-child{color:#d9b765}',
      '.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn{display:flex !important;align-items:center;gap:12px;width:100%;margin:0;padding:14px 16px !important;background:transparent !important;border:0 !important;border-top:1px solid rgba(255,255,255,.08) !important;border-radius:0 !important;box-shadow:none !important;color:inherit !important;font-weight:700;text-align:left;cursor:pointer}',
      '.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn .hmcn-ic{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none;background:rgba(217,183,101,.16);border:1px solid rgba(217,183,101,.35);color:#f1d48c}',
      '.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn small{display:block;font-weight:500;opacity:.65;font-size:12px;margin-top:2px}',
      '.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn .hmcn-go{margin-left:auto;opacity:.5;font-size:18px}',
      /* v15 — vignette accueil + page modèle (clé pageModele) */
      'html.hmcn-pm #vitrine-shell #vitrine-grid-row1 .social-feed-card{max-width:min(340px,max(200px,calc(100svh - 280px)))}',
      'html.hmcn-pm #vitrine-shell .hm-cc-badge{display:none !important}',
      'html.hmcn-pm #vitrine-shell .social-feed-card .name-row-right{display:flex;align-items:center;gap:8px}',
      'html.hmcn-pm #vitrine-shell .social-feed-card .follower-badge,html.hmcn-pm #vitrine-shell .social-feed-card .card-fav-btn,html.hmcn-pm #vitrine-shell .social-feed-card .card-report-btn{width:32px !important;height:32px !important;min-width:32px;padding:0 !important;margin:0 !important;border-radius:50% !important;display:grid !important;place-items:center;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04)) !important;border:1px solid rgba(255,255,255,.22) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 16px rgba(0,0,0,.35) !important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#f1d48c !important;font:700 12px/1 Inter,system-ui,sans-serif !important}',
      'html.hmcn-pm #vitrine-shell .social-feed-card .card-fav-btn svg{width:15px;height:15px}',
      'html.hmcn-pm #vitrine-room .room-fav-btn,html.hmcn-pm #vitrine-room .follow-btn.room-support-btn,html.hmcn-pm #vitrine-room .room-follower-count{height:38px !important;border-radius:999px !important;display:inline-flex !important;align-items:center;justify-content:center;gap:8px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04)) !important;border:1px solid rgba(255,255,255,.22) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 16px rgba(0,0,0,.35) !important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#f1d48c !important;font:600 13px/1 Inter,system-ui,sans-serif !important;padding:0 18px !important;min-width:112px}',
      'html.hmcn-pm #vitrine-room .room-fav-btn{width:38px !important;min-width:38px;padding:0 !important}',
      'html.hmcn-pm #vitrine-room .room-follower-count .follower-badge{margin:0}',
      'html.hmcn-pm #vitrine-room .room-subscribe-btn{height:48px;border-radius:14px !important;background:linear-gradient(180deg,#f3dc9c,#c9a052) !important;color:#2a1a08 !important;border:1px solid rgba(255,255,255,.35) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 8px 22px rgba(201,160,82,.35) !important;font:700 15px/1 Inter,system-ui,sans-serif !important}',
      /* v16 — My complaints : deux boutons séparés, même taille, compacts sur ordi */
      '#member-modal-body.hmcn-ms .hm-tk .hmcn-tk-menu .hmcn-tk-rows{display:grid;grid-template-columns:1fr;grid-auto-rows:1fr;gap:10px;padding:4px 12px 14px}',
      '@media (min-width:700px){#member-modal-body.hmcn-ms .hm-tk .hmcn-tk-menu .hmcn-tk-rows{grid-template-columns:1fr 1fr;max-width:560px;margin:0 auto}}',
      '#member-modal-body.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn.tk-btn,#member-modal-body.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn.primary.primary{height:100%;min-height:76px;border-radius:14px !important;border:1px solid rgba(255,255,255,.14) !important;background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.03)) !important;color:#f6efe6 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12) !important}',
      '#member-modal-body.hmcn-ms .hm-tk .hmcn-tk-menu .tk-btn.hmcn-sel{border-color:rgba(217,183,101,.8) !important;box-shadow:0 0 0 1px rgba(217,183,101,.5),inset 0 1px 0 rgba(255,255,255,.12) !important}',
      /* v18 — commentaires : choix Anonymous / I'm a visitor en feuille premium ; boutons Follow / Like / Followers sur une ligne (mobile) */
      'html.hmcn-pm #vitrine-room .hmcn-sel-btn.hmcn-pill{width:auto;min-width:200px;min-height:44px;gap:12px;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 16px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#f1d48c;font-weight:600;font-size:14px}',
      'html.hmcn-pm #vitrine-room .hmcn-sel-btn.hmcn-pill span:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#d9b765;box-shadow:0 0 8px rgba(217,183,101,.8);margin-right:10px;vertical-align:middle}',
      '@media (max-width:560px){html.hmcn-pm #vitrine-room .room-support-block{display:flex !important;flex-wrap:nowrap;gap:8px !important}html.hmcn-pm #vitrine-room .follow-btn.room-support-btn,html.hmcn-pm #vitrine-room .room-follower-count{flex:1 1 0;min-width:0 !important;padding:0 8px !important;font-size:13px !important;gap:6px;white-space:nowrap}}',
      /* v19 — espace créatrice : calendrier + notes (clé outilsCreatrice) */
      '#my-tools-zone.hmx-tools #tool-panel-calendar,#my-tools-zone.hmx-tools #tool-panel-notes{max-width:440px;margin:0 auto}',
      '#my-tools-zone.hmx-tools .hmx-cal-card{padding:18px 16px 14px;border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 14px 34px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}',
      '#my-tools-zone.hmx-tools .cal-nav{gap:10px;margin-bottom:14px}',
      '#my-tools-zone.hmx-tools .cal-nav-label{text-align:left;font:700 20px/1.1 Fraunces,serif;color:#f6efe6;order:-1;flex:1}',
      '#my-tools-zone.hmx-tools .cal-nav-btn{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#f1d48c}',
      '#my-tools-zone.hmx-tools .cal-year-select{appearance:none;-webkit-appearance:none;border-radius:999px;padding:7px 14px;background:rgba(217,183,101,.14);border:1px solid rgba(217,183,101,.4);color:#f1d48c;font:600 13px Inter,sans-serif}',
      '#my-tools-zone.hmx-tools .hmx-wd{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-bottom:6px}',
      '#my-tools-zone.hmx-tools .hmx-wd span{text-align:center;font:600 11px Inter,sans-serif;letter-spacing:.06em;color:rgba(246,239,230,.45);text-transform:uppercase}',
      '#my-tools-zone.hmx-tools .cal-grid{gap:4px;grid-template-columns:repeat(7,minmax(0,1fr))}',
      '#my-tools-zone.hmx-tools .cal-cell{aspect-ratio:1/1;height:auto;border-radius:50%;background:transparent;border:0;color:#f6efe6;font:500 15px Inter,sans-serif;width:100%;max-width:44px;min-width:0;padding:0;margin:0 auto}',
      '#my-tools-zone.hmx-tools .cal-cell:hover{background:rgba(255,255,255,.07)}',
      '#my-tools-zone.hmx-tools .cal-cell.today{color:#f1d48c;box-shadow:inset 0 0 0 1.5px rgba(217,183,101,.85);font-weight:700}',
      '#my-tools-zone.hmx-tools .cal-cell.hmx-on{background:linear-gradient(180deg,#f3dc9c,#c9a052);color:#2a1a08;font-weight:700;box-shadow:0 6px 16px rgba(201,160,82,.4)}',
      '#my-tools-zone.hmx-tools .cal-cell.has-note::after{bottom:5px;width:5px;height:5px;background:#d9b765}',
      '#my-tools-zone.hmx-tools .cal-cell.hmx-on.has-note::after{background:#2a1a08}',
      '#my-tools-zone.hmx-tools #cal-note-editor,#my-tools-zone.hmx-tools .note-form{margin-top:14px;padding:16px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.1)}',
      '#my-tools-zone.hmx-tools #cal-note-date-label{font:700 12px Inter,sans-serif!important;color:#f1d48c!important;letter-spacing:.08em!important}',
      '#my-tools-zone.hmx-tools #cal-note-text,#my-tools-zone.hmx-tools #note-input{width:100%;min-height:150px;border-radius:14px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);color:#f6efe6;font:400 15px/1.5 Inter,sans-serif;padding:14px;resize:vertical;box-sizing:border-box}',
      '#my-tools-zone.hmx-tools .hmx-acts{display:flex;gap:10px;margin-top:12px}',
      '#my-tools-zone.hmx-tools .hmx-acts button{flex:1;height:44px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:600 14px Inter,sans-serif;cursor:pointer}',
      '#my-tools-zone.hmx-tools .hmx-acts .hmx-save,#my-tools-zone.hmx-tools #note-add-btn{background:linear-gradient(180deg,#f3dc9c,#c9a052)!important;color:#2a1a08!important;border:1px solid rgba(255,255,255,.35)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 8px 20px rgba(201,160,82,.3)!important}',
      '#my-tools-zone.hmx-tools .hmx-acts .hmx-del{background:rgba(255,255,255,.06)!important;color:#ff9b9b!important;border:1px solid rgba(255,120,120,.35)!important}',
      '#my-tools-zone.hmx-tools #note-add-btn{height:46px;border-radius:14px;font:600 14px Inter,sans-serif;margin-top:12px;width:100%}',
      '#my-tools-zone.hmx-tools .note-list{display:flex;flex-direction:column;gap:10px;margin-top:14px}',
      '#my-tools-zone.hmx-tools .note-card{padding:14px 16px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.12)}',
      '#my-tools-zone.hmx-tools .note-card-text{color:#f6efe6;font:400 14.5px/1.5 Inter,sans-serif;margin:8px 0 0}',
      '#my-tools-zone.hmx-tools .note-card-date{color:#f1d48c;font-size:11px}',
      '#my-tools-zone.hmx-tools .note-card-actions .icon-btn{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:#f1d48c;display:inline-grid;place-items:center}',
      '#my-tools-zone.hmx-tools .note-card-actions .note-delete{color:#ff9b9b}',
      /* v20 — « Edit my information » (clé editProfil) */
      '#edit-modal.hmx-edit{background:linear-gradient(180deg,#2a1d2e,#1a1320)!important}',
      '#edit-modal.hmx-edit #t-modal-title,#edit-modal.hmx-edit #edit-body{max-width:640px;margin-left:auto!important;margin-right:auto!important}',
      '#edit-modal.hmx-edit #t-modal-title{font:700 24px/1.2 Fraunces,serif;color:#f6efe6;margin:0 0 18px}',
      '#edit-modal.hmx-edit #edit-modal-close{width:36px;height:36px;border-radius:50%!important;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.16)!important;color:#f1d48c!important;font-size:20px!important;line-height:1!important;top:14px!important;right:16px!important}',
      '@media (min-width:700px){#edit-modal.hmx-edit #edit-modal-close{right:60px!important}}',
      '#edit-modal.hmx-edit .hmx-sec{padding:18px 16px;margin:0 0 14px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.1)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}',
      '#edit-modal.hmx-edit #edit-body > div[style*="border-top"]{margin-top:0!important;border-top:0!important}',
      '#edit-modal.hmx-edit label{font:700 11px Inter,sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:#d9b765!important;margin:14px 0 6px!important;display:block}',
      '#edit-modal.hmx-edit .member-note,#edit-modal.hmx-edit .hmx-sec > p{color:rgba(246,239,230,.6)!important;font-size:13px!important;line-height:1.5}',
      '#edit-modal.hmx-edit input:not([type=range]):not([type=file]),#edit-modal.hmx-edit textarea,#edit-modal.hmx-edit select{width:100%;box-sizing:border-box;min-height:48px;padding:12px 14px;border-radius:14px!important;background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.1)!important;color:#f6efe6!important;font:400 15px Inter,sans-serif}',
      '#edit-modal.hmx-edit input:focus,#edit-modal.hmx-edit textarea:focus{outline:none;border-color:rgba(217,183,101,.7)!important;box-shadow:0 0 0 3px rgba(217,183,101,.15)}',
      '#edit-modal.hmx-edit .cover-type-toggle{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08);margin:6px 0 10px}',
      '#edit-modal.hmx-edit .cover-type-btn{flex:1;height:40px;border-radius:11px!important;background:transparent!important;border:0!important;color:rgba(246,239,230,.75)!important;font:600 14px Inter,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:8px;box-shadow:none!important}',
      '#edit-modal.hmx-edit .cover-type-btn.active{background:linear-gradient(180deg,#f3dc9c,#c9a052)!important;color:#2a1a08!important;box-shadow:0 4px 12px rgba(201,160,82,.35)!important}',
      '#edit-modal.hmx-edit .upload-drop{border-radius:16px!important;border:1.5px dashed rgba(217,183,101,.45)!important;background:rgba(217,183,101,.06)!important;padding:18px!important;color:#f1d48c!important;font:600 14px Inter,sans-serif;text-align:center}',
      '#edit-modal.hmx-edit .tipmenu-help-text{margin-top:10px!important;padding:10px 12px!important;border-radius:12px!important;background:rgba(255,255,255,.04)!important;border:1px solid rgba(255,255,255,.08)!important;color:rgba(246,239,230,.6)!important;font-size:12px!important;line-height:1.5}',
      '#edit-modal.hmx-edit h3{font:700 18px Fraunces,serif!important;color:#f6efe6!important}',
      '#edit-modal.hmx-edit .desire-pct-row{padding:12px 14px;border-radius:16px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.07);margin-bottom:10px!important}',
      '#edit-modal.hmx-edit .desire-pct-row label{margin:0 0 10px!important;color:#f6efe6!important;font:600 14px Inter,sans-serif!important;letter-spacing:0;text-transform:none}',
      '#edit-modal.hmx-edit .desire-pct-row label span[id$="-val"]{min-width:52px;text-align:center;padding:4px 10px;border-radius:999px;background:rgba(217,183,101,.16);border:1px solid rgba(217,183,101,.45);color:#f1d48c!important;font:700 13px Inter,sans-serif}',
      '#edit-modal.hmx-edit .hmx-pct{display:flex;align-items:center;gap:10px}',
      '#edit-modal.hmx-edit .hmx-pct button{flex:none;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#f1d48c;font:600 18px/1 Inter,sans-serif;cursor:pointer}',
      '#edit-modal.hmx-edit input[type=range]{-webkit-appearance:none;appearance:none;flex:1;height:8px;border-radius:999px;background:linear-gradient(90deg,#c9a052 0,#f3dc9c var(--p,0%),rgba(255,255,255,.12) var(--p,0%));outline:none}',
      '#edit-modal.hmx-edit input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.45),0 0 0 4px rgba(217,183,101,.25);cursor:pointer}',
      '#edit-modal.hmx-edit input[type=range]::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.45)}',
      /* v21 — mobile : boutons « solides » (plus de tremblement au toucher) : pas de zoom,
         pas de flash, même épaisseur de texte actif / inactif, seule la couleur change. */
      '@media (hover:none),(max-width:700px){#my-tools-zone.hmx-tools button,#edit-modal.hmx-edit button,#member-modal-body.hmcn-ms .hmcn-tk-menu .tk-btn,html.hmcn-pm #vitrine-room .follow-btn,html.hmcn-pm #vitrine-room .room-fav-btn,html.hmcn-pm #vitrine-room .room-subscribe-btn,html.hmcn-pm #vitrine-shell .social-feed-card .card-fav-btn,html.hmcn-pm #vitrine-shell .social-feed-card .card-report-btn,.hmcn-sel-btn{-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;filter:none !important;transition:background-color .15s ease,color .15s ease,border-color .15s ease !important;will-change:auto}#my-tools-zone.hmx-tools button:active,#edit-modal.hmx-edit button:active,#member-modal-body.hmcn-ms .hmcn-tk-menu .tk-btn:active,html.hmcn-pm #vitrine-room .follow-btn:active,html.hmcn-pm #vitrine-room .room-fav-btn:active,html.hmcn-pm #vitrine-room .room-subscribe-btn:active,html.hmcn-pm #vitrine-shell .social-feed-card .card-fav-btn:active,html.hmcn-pm #vitrine-shell .social-feed-card .card-report-btn:active,.hmcn-sel-btn:active{transform:none !important;filter:none !important;opacity:1 !important}#my-tools-zone.hmx-tools .room-tab-btn,#my-tools-zone.hmx-tools .room-tab-btn.active{font-weight:600 !important}#my-tools-zone.hmx-tools .room-tab-btn:not(.active):active,#edit-modal.hmx-edit .cover-type-btn:not(.active):active{box-shadow:none !important;background-color:rgba(255,255,255,.08) !important}}',
      /* v22 — Members sharing their profile (clé membresCreatrice) */
      '#my-tab-panel-members.hmx-mem{max-width:620px;margin:0 auto}',
      '#my-tab-panel-members.hmx-mem .hm-luxe-ld{display:none!important}',
      '#my-tab-panel-members.hmx-mem .hmx-eyebrow{font:700 11px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#d9b765;display:flex;align-items:center;gap:10px;margin-bottom:10px}',
      '#my-tab-panel-members.hmx-mem .hmx-eyebrow:before{content:"";width:22px;height:1px;background:linear-gradient(90deg,transparent,#d9b765)}',
      '#my-tab-panel-members.hmx-mem > h2{font:600 30px/1.1 Fraunces,serif!important;color:#f6efe6;margin:0}',
      '#my-tab-panel-members.hmx-mem > h2 em{font-style:italic;background:linear-gradient(90deg,#f3dc9c,#c9a052);-webkit-background-clip:text;background-clip:text;color:transparent}',
      '#my-tab-panel-members.hmx-mem > p{max-width:none!important;color:rgba(246,239,230,.55)!important;font-size:14px!important;line-height:1.55!important;margin-top:10px!important}',
      '#my-tab-panel-members.hmx-mem .my-members-filter-row{max-width:320px;gap:12px;margin:22px 0 18px}',
      '#my-tab-panel-members.hmx-mem .my-members-filter-btn{flex:1;height:40px;border-radius:999px!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.14)!important;color:rgba(246,239,230,.75)!important;font:600 13.5px Inter,sans-serif!important;box-shadow:none!important}',
      '#my-tab-panel-members.hmx-mem .my-members-filter-btn.active{background:linear-gradient(180deg,#fff,#efe7db)!important;color:#1d1420!important;border-color:transparent!important;box-shadow:0 4px 14px rgba(0,0,0,.35)!important}',
      '#my-tab-panel-members.hmx-mem #my-members-zone{max-width:none!important;border-radius:20px;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.1);box-shadow:0 18px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08)}',
      '#my-tab-panel-members.hmx-mem .member-view-card{margin:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}',
      '#my-tab-panel-members.hmx-mem .member-view-card + .member-view-card{border-top:1px solid rgba(255,255,255,.07)!important}',
      '#my-tab-panel-members.hmx-mem .member-view-details{display:none!important}',
      '#my-tab-panel-members.hmx-mem .member-view-toggle{gap:14px!important;padding:12px 16px!important;min-height:66px}',
      '#my-tab-panel-members.hmx-mem .member-view-avatar,#hmx-mp .hmx-av{border-radius:50%!important;object-fit:cover;padding:2px;background:linear-gradient(135deg,#f3dc9c,#9c7430)}',
      '#my-tab-panel-members.hmx-mem .member-view-avatar{width:44px!important;height:44px!important;flex:none}',
      '#my-tab-panel-members.hmx-mem .member-view-name{display:flex!important;flex-direction:column;align-items:flex-start;gap:2px;flex:1;color:#f6efe6!important;font:600 16px Inter,sans-serif!important}',
      '#my-tab-panel-members.hmx-mem .member-view-name small{font:500 12.5px Inter,sans-serif;color:rgba(246,239,230,.5)}',
      '#my-tab-panel-members.hmx-mem .member-view-name .follower-badge{display:none}',
      '#my-tab-panel-members.hmx-mem .member-view-chevron{color:rgba(246,239,230,.35)!important;font-size:22px;transform:none!important}',
      '#hmx-mp .hmx-cap,#my-tab-panel-members.hmx-mem .hmx-cap{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:rgba(217,183,101,.14);border:1px solid rgba(217,183,101,.4);color:#f1d48c;font:600 11px Inter,sans-serif}',
      '#hmx-mp{position:fixed;inset:0;z-index:135;background:radial-gradient(120% 60% at 50% 0%,#3a2740 0%,#1d1422 55%,#140e18 100%);overflow-y:auto;color:#f6efe6;font-family:Inter,sans-serif}',
      '#hmx-mp .hmx-bar{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:rgba(20,14,24,.55);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.06);z-index:2}',
      '#hmx-mp .hmx-back{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 10px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#f1d48c;font:600 14px Inter,sans-serif}',
      '#hmx-mp .hmx-bar b{font:600 15px Inter,sans-serif;color:rgba(246,239,230,.85)}',
      '#hmx-mp .hmx-in{max-width:560px;margin:0 auto;padding:28px 18px 40px}',
      '#hmx-mp .hmx-hero{text-align:center}',
      '#hmx-mp .hmx-av{width:104px;height:104px;padding:3px;box-shadow:0 0 0 6px rgba(217,183,101,.12),0 20px 40px rgba(0,0,0,.5)}',
      '#hmx-mp h1{font:600 32px/1.1 Fraunces,serif;margin:16px 0 6px}',
      '#hmx-mp .hmx-loc{color:rgba(246,239,230,.55);font-size:14px;display:flex;gap:8px;justify-content:center;align-items:center}',
      '#hmx-mp .hmx-stats{display:grid;grid-template-columns:repeat(3,1fr);margin:24px 0 18px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}',
      '#hmx-mp .hmx-stats div{padding:14px 6px;text-align:center}',
      '#hmx-mp .hmx-stats div+div{border-left:1px solid rgba(255,255,255,.07)}',
      '#hmx-mp .hmx-stats b{display:block;font:700 20px Inter,sans-serif}',
      '#hmx-mp .hmx-stats span{font:600 10.5px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(246,239,230,.5)}',
      '#hmx-mp .member-view-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '#hmx-mp .follow-btn{height:48px;border-radius:14px!important;font:600 15px Inter,sans-serif!important;background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.14)!important;color:#f6efe6!important}',
      '#hmx-mp .follow-btn.following{background:linear-gradient(180deg,#f3dc9c,#c9a052)!important;color:#2a1a08!important;border-color:rgba(255,255,255,.35)!important;box-shadow:0 8px 20px rgba(201,160,82,.3)!important}',
      '#hmx-mp .is-favorite{border-color:rgba(217,183,101,.55)!important;color:#f1d48c!important}',
      '#hmx-mp .member-card-section{margin-top:22px;padding:18px;border-radius:20px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}',
      '#hmx-mp .member-card-section-title{color:#d9b765!important;font:700 10.5px Inter,sans-serif!important;letter-spacing:.16em;text-transform:uppercase;display:flex;align-items:center;gap:8px;margin-bottom:10px}',
      '#hmx-mp .member-card-section-title svg{width:14px;height:14px}',
      '#hmx-mp .member-card-bio-text{font:400 15.5px/1.6 Inter,sans-serif;margin:0;color:rgba(246,239,230,.9)}',
      '#hmx-mp .member-media-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border-radius:14px;overflow:hidden}',
      '#hmx-mp .member-view-photo{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}',
      '#hmx-mp .member-view-loc{display:none}',
      '#hmx-mp .hmx-back{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '@media (hover:none),(max-width:700px){#hmx-mp button,#my-tab-panel-members.hmx-mem button{-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;filter:none !important;transition:background-color .15s ease,color .15s ease,border-color .15s ease !important}#hmx-mp button:active,#my-tab-panel-members.hmx-mem button:active{transform:none !important;filter:none !important;opacity:1 !important}#my-tab-panel-members.hmx-mem .member-view-toggle:active{background:rgba(255,255,255,.05) !important;box-shadow:none !important}}',
      /* v23 — Members sharing their profile : affichage immédiat (plus d'attente de 2 s ni de liste estompée) */
      '#my-tab-panel-members.hmx-mem.hm-luxe-busy,#my-tab-panel-members.hmx-mem .hm-luxe-busy{min-height:0 !important}',
      '#my-tab-panel-members.hmx-mem.hm-luxe-busy > *,#my-tab-panel-members.hmx-mem .hm-luxe-busy > *{visibility:visible !important}',
      '#my-tab-panel-members.hmx-mem .hm-zone-loading{opacity:1 !important;pointer-events:auto !important}',
      '#my-tab-panel-members.hmx-mem .hm-zone-in{animation:none !important}',
      /* v24 — My complaints + Amicable : liste de boutons séparés + pages plein écran (clé plaintesListe) */
      '.hm-tk.hmx-tkx > .tk-actions,.hm-tk.hmx-tkx > details.hmcn-tk-menu,.hm-tk.hmx-tkx > details.tk-drawer,.hm-tk.hmx-tkx > .tk-form-slot,.hm-tk.hmx-tkx > #hm-am-filters,.hm-tk.hmx-tkx > #hm-am-list{display:none !important}',
      '.hm-tk.hmx-tkx .hmx-tkl{display:flex;flex-direction:column;gap:10px;margin:18px 0 0}',
      '.hm-tk.hmx-tkx .hmx-tkl > button{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:12px 16px;border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.11);box-shadow:0 12px 28px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.08);color:#f6efe6;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;filter:none !important;transition:background-color .15s ease,border-color .15s ease}',
      '.hm-tk.hmx-tkx .hmx-tkl > button:active{transform:none !important;filter:none !important;background-color:rgba(255,255,255,.06)}',
      '.hm-tk.hmx-tkx .hmx-tkl .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;background:rgba(217,183,101,.15);border:1px solid rgba(217,183,101,.38);color:#f1d48c}',
      '.hm-tk.hmx-tkx .hmx-tkl .ic.blue{background:rgba(106,166,255,.12);border-color:rgba(106,166,255,.35);color:#9cc3ff}',
      '.hm-tk.hmx-tkx .hmx-tkl .ic.grey{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.14);color:#bdb5ad}',
      '.hm-tk.hmx-tkx .hmx-tkl .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}',
      '.hm-tk.hmx-tkx .hmx-tkl .tx b{font:600 15.5px Inter,system-ui,sans-serif;color:#f6efe6}',
      '.hm-tk.hmx-tkx .hmx-tkl .tx small{font:500 12.5px Inter,system-ui,sans-serif;color:rgba(246,239,230,.5)}',
      '.hm-tk.hmx-tkx .hmx-tkl .ct{min-width:28px;height:26px;padding:0 9px;border-radius:999px;display:grid;place-items:center;flex:none;background:rgba(217,183,101,.16);border:1px solid rgba(217,183,101,.4);color:#f1d48c;font:700 12.5px Inter,system-ui,sans-serif}',
      '.hm-tk.hmx-tkx .hmx-tkl .ct.zero{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.1);color:rgba(246,239,230,.45)}',
      '.hm-tk.hmx-tkx .hmx-tkl .go{color:rgba(246,239,230,.35);font-size:22px;flex:none}',
      '.hm-tk.hmx-tkx .hmx-tkl .sep{height:6px}',
      '#hmx-tkp{position:fixed;inset:0;z-index:10000;background:radial-gradient(120% 60% at 50% 0%,#3a2740 0%,#1d1422 55%,#140e18 100%);overflow-y:auto;-webkit-overflow-scrolling:touch;color:#f6efe6;font-family:Inter,system-ui,sans-serif}',
      '#hmx-tkp .hmx-bar{position:sticky;top:0;z-index:2;display:grid;grid-template-columns:auto 1fr auto;align-items:center;padding:14px 16px;background:rgba(20,14,24,.6);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.06)}',
      '#hmx-tkp .hmx-back{height:36px;padding:0 14px 0 10px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#f1d48c;font:600 14px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important}',
      '#hmx-tkp .hmx-bar b{text-align:center;font:600 15px Inter,system-ui,sans-serif;color:rgba(246,239,230,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}',
      '#hmx-tkp .hmx-bar i{width:70px}',
      '#hmx-tkp .hmx-in{max-width:600px;margin:0 auto;padding:26px 18px 40px}',
      '#hmx-tkp .hmx-h1{font:600 28px/1.15 Fraunces,Georgia,serif;margin:0 0 6px;color:#f6efe6}',
      '#hmx-tkp .hmx-sub{color:rgba(246,239,230,.55);font-size:14px;line-height:1.5;margin:0 0 20px}',
      '#hmx-tkp .hm-tk > h2,#hmx-tkp .hm-tk > .tk-sub,#hmx-tkp .hm-tk > .hmx-tkl,#hmx-tkp .hm-tk > .tk-actions,#hmx-tkp .hm-tk > details.hmcn-tk-menu,#hmx-tkp .hm-tk > #hm-am-filters{display:none !important}',
      '#hmx-tkp .hm-tk > details.tk-drawer,#hmx-tkp .hm-tk > .tk-form-slot{display:none !important}',
      '#hmx-tkp[data-show=form] .hm-tk > .tk-form-slot{display:block !important}',
      '#hmx-tkp[data-show=open] .hm-tk > details[data-drawer=open],#hmx-tkp[data-show=tech] .hm-tk > details[data-drawer=tech],#hmx-tkp[data-show=closed] .hm-tk > details[data-drawer=closed]{display:block !important;border:0 !important;background:none !important;box-shadow:none !important;padding:0 !important}',
      '#hmx-tkp .hm-tk > details.tk-drawer > summary{display:none !important}',
      '#hmx-tkp .hm-tk > #hm-am-list{display:block !important}',
      '#hmx-tkp .hm-tk{padding:0 !important;margin:0 !important;background:none !important;border:0 !important;box-shadow:none !important}',
      '#hmx-tkp .tk-form{border-radius:20px !important;background:rgba(255,255,255,.05) !important;border:1px solid rgba(255,255,255,.09) !important;padding:18px !important}',
      '#hmx-tkp .tk-form > div:first-child{display:none !important}',
      '#hmx-tkp .tk-form label{display:block;margin:14px 0 6px !important;color:#d9b765 !important;font:700 11px Inter,system-ui,sans-serif !important;letter-spacing:.1em;text-transform:uppercase}',
      '#hmx-tkp .tk-form select,#hmx-tkp .tk-form input,#hmx-tkp .tk-form textarea{display:block;width:100%;box-sizing:border-box;min-height:48px;padding:12px 14px !important;border-radius:14px !important;background:rgba(0,0,0,.28) !important;border:1px solid rgba(255,255,255,.1) !important;color:#f6efe6 !important;font:400 15px Inter,system-ui,sans-serif !important}',
      '#hmx-tkp .tk-form textarea{min-height:140px}',
      '#hmx-tkp .tk-form .tk-actions{display:grid !important;grid-template-columns:1fr 1fr;gap:10px}',
      '#hmx-tkp .tk-form .tk-btn{display:inline-flex !important;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:14px !important;font:600 15px Inter,system-ui,sans-serif !important;background:rgba(255,255,255,.07) !important;border:1px solid rgba(255,255,255,.14) !important;color:#f6efe6 !important;transform:none !important;filter:none !important}',
      '#hmx-tkp .tk-form .tk-btn.primary{background:linear-gradient(180deg,#f3dc9c,#c9a052) !important;color:#2a1a08 !important;border-color:rgba(255,255,255,.35) !important;box-shadow:0 8px 20px rgba(201,160,82,.3) !important}',
      '#hmx-tkp .hm-am-chip,#hmx-tkp .tk-chip,#hmx-tkp .tk-status{white-space:nowrap;flex:none}',
      /* v25 — « Profile » + haut fixe + cartes séparées (clé navUnifiee) */
      'html.hmx-nav .hm-home-lbl[data-hmx-lbl]{font-size:0 !important}',
      'html.hmx-nav .hm-home-lbl[data-hmx-lbl]::after{content:attr(data-hmx-lbl);font-size:14px;font-size:var(--hmx-lbl-fs,14px)}',
      'html.hmx-nav .hmx-head{position:sticky;top:var(--hmx-top,0px);z-index:5;padding:16px 0 14px;margin-bottom:4px;background:rgba(29,20,34,.94);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 0 0 100vmax rgba(29,20,34,.94),0 1px 0 100vmax rgba(255,255,255,.06);clip-path:inset(0 -100vmax 0 -100vmax)}',
      'html.hmx-nav .hmx-head > h2{margin-top:0 !important}',
      'html.hmx-nav .hmx-head .my-members-filter-row{margin:14px 0 0 !important}',
      '#hmx-tkp .hm-tk > .hmx-head{display:none !important}',
      'html.hmx-nav #my-tab-panel-members.hmx-mem #my-members-zone{display:flex;flex-direction:column;gap:10px;background:none !important;border:0 !important;box-shadow:none !important;border-radius:0 !important;overflow:visible !important;margin-top:16px !important}',
      'html.hmx-nav #my-tab-panel-members.hmx-mem .member-view-card,html.hmx-nav #my-tab-panel-members.hmx-mem .member-view-card + .member-view-card{border-radius:18px !important;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02)) !important;border:1px solid rgba(255,255,255,.11) !important;box-shadow:0 12px 28px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.08) !important;overflow:hidden}',
      'html.hmx-nav #my-tab-panel-members.hmx-mem .member-view-toggle{min-height:68px;padding:12px 16px !important}',
      /* v26 — conversation Amicable plein écran (ordinateur) — clé amPleinEcran */
      '@media (min-width:701px){html.hmx-amf #hm-am-ov:not(.hmx-am-inline){padding:0!important;background:radial-gradient(120% 60% at 50% 0%,#3a2740 0%,#1d1422 55%,#140e18 100%)!important;align-items:stretch!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-box{max-width:none!important;max-height:none!important;height:100%;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-head{position:relative;display:grid!important;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:14px max(16px,calc(50% - 320px))!important;background:rgba(20,14,24,.6)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.06)!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-head .am-ico{display:none}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-x{order:-1;width:auto!important;height:36px!important;padding:0 14px 0 10px!important;border-radius:999px!important;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.14)!important;color:#f1d48c!important;font:600 14px Inter,sans-serif!important;display:inline-flex!important;align-items:center;gap:4px}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-x > *{display:none!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-x::before{content:var(--hmx-back,"‹ Back")}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .am-title{text-align:center}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .am-title b{font:600 17px Inter,sans-serif;color:#f6efe6}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .am-title span{color:rgba(246,239,230,.55);font-size:12.5px}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-chip{white-space:nowrap}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-msgs,html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-foot{padding-left:max(16px,calc(50% - 320px))!important;padding-right:max(16px,calc(50% - 320px))!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-note{margin:16px auto 0!important;max-width:640px;box-sizing:border-box;padding:12px 16px!important;border-radius:16px!important;background:rgba(217,183,101,.08)!important;border:1px solid rgba(217,183,101,.25)!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-msgs{flex:1;background:none!important}html.hmx-amf #hm-am-ov:not(.hmx-am-inline) .hm-am-foot{background:rgba(20,14,24,.6)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-top:1px solid rgba(255,255,255,.06)!important;padding-top:12px!important;padding-bottom:14px!important}}',
      /* v27 — cadre fixe en haut, plus de grand cadre derrière, conversation Amicable dans la page (clé cadresFixes) */
      'html.hmx-cf #member-tab-body:has(.hm-tk.hmx-tkx),html.hmx-cf .my-tab-panel.active:has(.hm-tk.hmx-tkx),html.hmx-cf #my-tab-panel-members.hmx-mem.active{background:none !important;border:0 !important;box-shadow:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}',
      'html.hmx-cf .hmx-head{padding:18px 20px !important;margin:0 0 14px !important;border-radius:20px;background:#241a2a !important;border:1px solid rgba(255,255,255,.12);box-shadow:0 14px 30px rgba(0,0,0,.4) !important;clip-path:none !important}',
      'html.hmx-cf .hmx-head .tk-sub,html.hmx-cf .hmx-head > p{margin-bottom:0 !important}',
      'html.hmx-cf .hm-tk.hmx-tkx .hmx-tkl{margin-top:0 !important}',
      'html.hmx-cf #hmx-tkp .hmx-in{padding-top:16px !important}',
      'html.hmx-cf #hmx-tkp .hmx-hero{position:sticky;top:65px;z-index:3;padding:18px 20px;margin:0 0 16px;border-radius:20px;background:#241a2a;border:1px solid rgba(255,255,255,.12);box-shadow:0 14px 30px rgba(0,0,0,.45)}',
      'html.hmx-cf #hmx-tkp .hmx-hero .hmx-sub{margin:0 !important}',
      '#hm-am-ov.hmx-am-inline{position:static !important;inset:auto !important;height:auto !important;padding:0 !important;margin:0 0 12px !important;background:none !important;display:block !important;z-index:auto !important}',
      '#hm-am-ov.hmx-am-inline .hm-am-box{max-width:none !important;max-height:none !important;height:auto !important;border-radius:18px !important;border:1px solid rgba(217,183,101,.35) !important;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02)) !important;box-shadow:0 12px 28px rgba(0,0,0,.3) !important}',
      '#hm-am-ov.hmx-am-inline .hm-am-msgs{max-height:55vh;overflow-y:auto}',
      '#hmx-tkp .hm-am-row.hmx-am-hide{display:none !important}',
      /* v28 — sans cadre du haut ; conversations en plein écran comme un chat (clé chatPlein) */
      'html.hmx-chatp .hm-tk.hmx-tkx > .hmx-head,html.hmx-chatp #hmx-tkp .hmx-hero{display:none !important}',
      'html.hmx-chatp #hm-am-ov .hm-am-box{visibility:visible !important}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > summary{position:fixed;top:0;left:0;right:0;z-index:10002;margin:0 !important;min-height:64px;box-sizing:border-box;padding:12px max(16px,calc(50% - 320px)) !important;background:#1d1422 !important;border-bottom:1px solid rgba(255,255,255,.08) !important;border-radius:0 !important;flex-wrap:nowrap !important}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > summary::before{content:var(--hmx-back,"‹ Back");flex:none;height:36px;display:inline-flex;align-items:center;padding:0 14px 0 10px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#f1d48c;font:600 14px Inter,system-ui,sans-serif;box-sizing:border-box;margin-right:6px}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > summary .tk-subj{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > summary .tk-chip{white-space:nowrap;flex:none}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > .tk-body{position:fixed;top:64px;left:0;right:0;bottom:0;z-index:10001;display:flex;flex-direction:column;box-sizing:border-box;padding:12px max(16px,calc(50% - 320px)) 14px !important;margin:0 !important;background:radial-gradient(120% 60% at 50% 0%,#3a2740 0%,#1d1422 55%,#140e18 100%)}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > .tk-body .tk-thread{flex:1;min-height:0;max-height:none !important;overflow-y:auto}',
      'html.hmx-chatp #hmx-tkp details.tk-item[open] > .tk-body .tk-reply{flex:none;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)}',
      'html.hmx-chatp #hm-am-ov{padding:0!important;background:radial-gradient(120% 60% at 50% 0%,#3a2740 0%,#1d1422 55%,#140e18 100%)!important;align-items:stretch!important}html.hmx-chatp #hm-am-ov .hm-am-box{max-width:none!important;max-height:none!important;height:100%;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important}html.hmx-chatp #hm-am-ov .hm-am-head{position:relative;display:grid!important;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:14px max(16px,calc(50% - 320px))!important;background:rgba(20,14,24,.6)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,.06)!important}html.hmx-chatp #hm-am-ov .hm-am-head .am-ico{display:none}html.hmx-chatp #hm-am-ov .hm-am-x{order:-1;width:auto!important;height:36px!important;padding:0 14px 0 10px!important;border-radius:999px!important;background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.14)!important;color:#f1d48c!important;font:600 14px Inter,sans-serif!important;display:inline-flex!important;align-items:center;gap:4px}html.hmx-chatp #hm-am-ov .hm-am-x > *{display:none!important}html.hmx-chatp #hm-am-ov .hm-am-x::before{content:var(--hmx-back,"‹ Back")}html.hmx-chatp #hm-am-ov .am-title{text-align:center}html.hmx-chatp #hm-am-ov .am-title b{font:600 17px Inter,sans-serif;color:#f6efe6}html.hmx-chatp #hm-am-ov .am-title span{color:rgba(246,239,230,.55);font-size:12.5px}html.hmx-chatp #hm-am-ov .hm-am-chip{white-space:nowrap}html.hmx-chatp #hm-am-ov .hm-am-msgs,html.hmx-chatp #hm-am-ov .hm-am-foot{padding-left:max(16px,calc(50% - 320px))!important;padding-right:max(16px,calc(50% - 320px))!important}html.hmx-chatp #hm-am-ov .hm-am-note{margin:16px auto 0!important;max-width:640px;box-sizing:border-box;padding:12px 16px!important;border-radius:16px!important;background:rgba(217,183,101,.08)!important;border:1px solid rgba(217,183,101,.25)!important}html.hmx-chatp #hm-am-ov .hm-am-msgs{flex:1;background:none!important}html.hmx-chatp #hm-am-ov .hm-am-foot{background:rgba(20,14,24,.6)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-top:1px solid rgba(255,255,255,.06)!important;padding-top:12px!important;padding-bottom:14px!important}',
      /* v29 — menu « Nouvelle demande », catégories déroulantes, messages en plein écran (clé menuDeroulant) */
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button[data-hmx=new],html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button[data-hmx=technical]{display:none !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > details.tk-drawer,html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > #hm-am-list,html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > .hmx-subm{display:none !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button.hmx-exp + details.tk-drawer,html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button.hmx-exp + #hm-am-list,html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button.hmx-exp + .hmx-subm{display:block !important;margin:-4px 0 4px !important;padding:10px !important;border-radius:16px !important;background:rgba(0,0,0,.22) !important;border:1px solid rgba(255,255,255,.08) !important;box-shadow:none !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > details.tk-drawer > summary{display:none !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button.hmx-exp{border-color:rgba(217,183,101,.5) !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button .go{transition:transform .2s ease}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button.hmx-exp .go{transform:rotate(90deg)}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl .hmx-subm button{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 12px;margin:0 0 8px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#f6efe6;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl .hmx-subm button:last-child{margin-bottom:0}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl .tk-empty,html.hmx-md .hm-tk.hmx-tkx .hmx-tkl .hm-am-empty{padding:12px;text-align:center;color:rgba(246,239,230,.5)}',
      'html.hmx-md #hmx-tkp[data-show=chat]{background:#140e18 !important}',
      'html.hmx-md #hmx-tkp[data-show=chat] .hmx-bar,html.hmx-md #hmx-tkp[data-show=chat] .hmx-hero{display:none !important}',
      'html.hmx-md #hmx-tkp[data-show=chat] .hmx-in{visibility:hidden}',
      'html.hmx-md .hm-tk.hmx-tkx .hmx-tkl > .hmx-burgerbar{display:flex;justify-content:flex-end;margin:0 0 2px}',
      'html.hmx-md .hmx-burger{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 18px 0 14px;border-radius:999px;background:linear-gradient(180deg,#f3dc9c,#c9a052);color:#2a1a08;border:1px solid rgba(255,255,255,.35);box-shadow:0 8px 20px rgba(201,160,82,.3),inset 0 1px 0 rgba(255,255,255,.6);font:700 14px Inter,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important}',
      '#hmx-tkm{position:fixed;inset:0;z-index:10050}',
      '#hmx-tkm .hmx-tkm-ov{position:absolute;inset:0;background:rgba(10,6,14,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .2s}',
      '#hmx-tkm .hmx-tkm-p{position:absolute;top:0;right:0;bottom:0;width:min(440px,100%);box-sizing:border-box;padding:22px 18px;background:linear-gradient(180deg,#2a1d2e,#1a1320);border-left:1px solid rgba(255,255,255,.1);box-shadow:-20px 0 50px rgba(0,0,0,.5);transform:translateX(100%);transition:transform .22s ease;color:#f6efe6;font-family:Inter,system-ui,sans-serif;overflow-y:auto}',
      '#hmx-tkm.on .hmx-tkm-ov{opacity:1}#hmx-tkm.on .hmx-tkm-p{transform:none}',
      '#hmx-tkm h3{font:600 26px/1.15 Fraunces,Georgia,serif;margin:6px 0 6px}',
      '#hmx-tkm p{color:rgba(246,239,230,.55);font-size:14px;line-height:1.5;margin:0 0 18px}',
      '#hmx-tkm .hmx-tkm-x{position:absolute;top:16px;right:16px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#f1d48c;font-size:22px;line-height:1;cursor:pointer}',
      '#hmx-tkm .hmx-tkm-list button{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;margin:0 0 10px;padding:12px 16px;border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.11);color:#f6efe6;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important}',
      '#hmx-tkm .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;background:rgba(217,183,101,.15);border:1px solid rgba(217,183,101,.38);color:#f1d48c}',
      '#hmx-tkm .ic.blue{background:rgba(106,166,255,.12);border-color:rgba(106,166,255,.35);color:#9cc3ff}',
      '#hmx-tkm .tx{flex:1;display:flex;flex-direction:column;gap:3px}#hmx-tkm .tx b{font:600 15.5px Inter,system-ui,sans-serif}#hmx-tkm .tx small{font:500 12.5px Inter,system-ui,sans-serif;color:rgba(246,239,230,.5)}',
      '#hmx-tkm .go{color:rgba(246,239,230,.35);font-size:22px}',
      'html.hmx-md .hmx-tkl > details.tk-drawer .tk-drawer-body{padding:0 !important;margin:0 !important;background:none !important;border:0 !important}',
      'html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item{margin:0 0 8px !important;border-radius:14px !important;background:rgba(255,255,255,.05) !important;border:1px solid rgba(255,255,255,.1) !important;border-left:4px solid var(--tk-sev,#999) !important}',
      'html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item:last-child{margin-bottom:0 !important}',
      'html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary{padding:14px 16px !important;flex-wrap:nowrap !important;background:none !important}',
      'html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-subj{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-chip{white-space:nowrap;flex:none}',
      'html.hmx-md #hmx-tkp[data-show=chat] .hm-tk > .hmx-tkl{display:flex !important}',
      'html.hmx-md #hmx-tkp[data-show=chat] details.tk-item[open],html.hmx-md #hmx-tkp[data-show=chat] details.tk-item[open] *{visibility:visible}',
      'html.hmx-chatp #hmx-tkp[data-show=chat] details.tk-item[open] > summary,html.hmx-chatp #hmx-tkp[data-show=chat] details.tk-item[open] > .tk-body{display:flex !important}',
      'html.hmx-md #hmx-tkp[data-show=chat] .hm-tk > details.tk-drawer,html.hmx-md #hmx-tkp[data-show=chat] .hmx-tkl > details.tk-drawer{display:block !important}',
      /* v31 — verrous créatrice : Rules (texte + charte) et Coach « Tips » (clé verrousCreatrice) */
      '.hmx-lockbox{position:relative !important;overflow:hidden}',
      '.hmx-lockbox > :not(.hmx-lockover){filter:blur(5px);opacity:.45;pointer-events:none;user-select:none}',
      '.hmx-lockover{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(14,8,18,.35)}',
      /* v32 — motifs floutés dans la liste de choix (clé motifsSimplifies) */
      '#hmcn-sheet .hmx-shlock{position:relative;cursor:pointer}',
      '#hmcn-sheet .hmcn-sh-list{max-height:72vh;overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '#hmcn-sheet .hmx-shlock span{filter:blur(4px);opacity:.55}',
      '#hmcn-sheet .hmx-shlock img{width:26px;height:26px;object-fit:contain;flex:none;margin-left:auto}',
      '.hm-tk .tk-form select.tk-f-cat.hmcn-sel{display:none !important}',
      '.hm-tk .tk-form .hmcn-sel-btn.hmx-catbtn{width:100%;min-height:48px;border-radius:14px;justify-content:space-between}',
      /* v33 — plaintes en liste comme les messages + corbeille */
      '.hmx-tkl details.tk-item.hmx-tkhid{display:none !important}',
      '.hmx-tkl details.tk-item > summary .hmx-tkdel{flex:none;width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#ff8a8a;background:rgba(255,107,107,.1);border:1px solid rgba(255,107,107,.25);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '#hmx-tkp details.tk-item[open] > summary .hmx-tkdel{display:none}',
      '@media (max-width:600px){html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary{flex-wrap:wrap !important;row-gap:6px}html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-subj{order:9;flex:1 1 100%;white-space:normal;overflow:visible}html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary:has(.hmx-tkdel){position:relative;padding-right:62px !important}html.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .hmx-tkdel{position:absolute;right:14px;top:50%;margin-top:-18px}}',
      /* v33 — une seule liste (sans tiroirs) : titre = Plainte / Problème technique + numéro */
      'html.hmx-tkflat.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button[data-hmx=open],html.hmx-tkflat.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button[data-hmx=tech],html.hmx-tkflat.hmx-md .hm-tk.hmx-tkx .hmx-tkl > button[data-hmx=closed]{display:none !important}',
      'html.hmx-tkflat.hmx-md body .hm-tk.hmx-tkx .hmx-tkl > details.tk-drawer[data-drawer]{display:block !important;margin:0 !important;padding:0 !important;border:0 !important;background:none !important;box-shadow:none !important}',
      'html.hmx-tkflat.hmx-md .hm-tk.hmx-tkx .hmx-tkl > details.tk-drawer > summary{display:none !important}',
      'html.hmx-tkflat.hmx-md .hm-tk.hmx-tkx .hmx-tkl > details.tk-drawer > .tk-drawer-body{padding:0 !important;margin:0 !important;background:none !important;border:0 !important}',
      'html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item{margin:0 0 10px !important;border-left-width:1px !important}',
      'html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary{flex-wrap:wrap !important;row-gap:4px;padding:14px 16px !important}',
      'html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd{display:inline-flex;align-items:center;gap:10px;flex:1;min-width:0}',
      'html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd i{flex:none;width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#e9c88a;background:rgba(233,200,138,.12);border:1px solid rgba(233,200,138,.3)}',
      'html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd.t i{color:#8fb0ff;background:rgba(120,150,255,.12);border-color:rgba(120,150,255,.3)}',
      'html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd b{font-weight:800;white-space:nowrap}',
      'html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd .tk-num{opacity:.6;font-size:12px}',
      'html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-subj{order:9;flex:1 1 100%;white-space:normal !important;overflow:visible !important;padding-left:48px;font-weight:500 !important;opacity:.85}',
      'html.hmx-tkflat.hmx-md .hmx-tkl > details[data-drawer=closed] details.tk-item{opacity:.72}',
      'html.hmx-tkflat.hmx-md #hmx-tkp details.tk-item[open] > summary .hmx-tkhd i,html.hmx-tkflat.hmx-md #hmx-tkp details.tk-item[open] > summary .tk-subj{display:none}',
      '@media (max-width:600px){html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary{column-gap:8px}html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .tk-unread{position:absolute;left:6px;top:20px}html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary{position:relative}html.hmx-tkflat.hmx-md .hmx-tkl details.tk-item > summary .hmx-tkhd{flex:1 1 calc(100% - 50px)}html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-subj{order:5;padding-left:48px}html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-chip{order:7;margin-left:48px}html.hmx-tkflat.hmx-md .hmx-tkl > details.tk-drawer details.tk-item > summary .tk-date{order:8}html.hmx-tkflat.hmx-md #hmx-tkp details.tk-item[open] > summary .tk-num,html.hmx-tkflat.hmx-md #hmx-tkp details.tk-item[open] > summary .tk-date{display:none}}',
      'html.hmx-tkflat.hmx-md body .hmx-tkl > details.tk-drawer details.tk-item{border-radius:18px !important;margin:0 0 10px !important;border:1px solid rgba(255,255,255,.1) !important;background:rgba(255,255,255,.05) !important}',
      'html.hmx-tkflat.hmx-md body .hmx-tkl > details.tk-drawer details.tk-item::before,html.hmx-tkflat.hmx-md body .hmx-tkl > details.tk-drawer details.tk-item::after{display:none !important}',
      'html.hmx-tkflat.hmx-md body .hmx-tkl > details.tk-drawer details.tk-item > summary:has(.hmx-tkdel){position:relative;padding-right:64px !important}',
      'html.hmx-tkflat.hmx-md body .hmx-tkl > details.tk-drawer details.tk-item > summary .hmx-tkdel{position:absolute;right:14px;top:16px;margin:0}',
      'html.hmx-tkflat.hmx-md #hmx-tkp details.tk-item[open] > summary .tk-unread{display:none !important}',
      /* v35 — Amicable en liste comme les plaintes (clé amListe) */
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist .hmx-tkl > button[data-hmx]{display:none !important}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist .hmx-tkl > #hm-am-list{display:flex !important;flex-direction:column;gap:10px;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row{position:relative;display:flex !important;flex-wrap:wrap;align-items:center;column-gap:10px;row-gap:4px;width:100%;margin:0 !important;padding:14px 16px !important;border-radius:18px !important;border:1px solid rgba(255,255,255,.1) !important;background:rgba(255,255,255,.05) !important;text-align:left;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row.hmx-amdone{order:2;opacity:.72;padding-right:64px !important}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row.hmx-tkhid{display:none !important}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-tkhd{display:inline-flex;align-items:center;gap:10px;flex:1;min-width:0}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-tkhd i{flex:none;width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#e9c88a;background:rgba(233,200,138,.12);border:1px solid rgba(233,200,138,.3)}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-tkhd b{font-weight:800;white-space:nowrap}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-tkhd em{font-style:normal;opacity:.6;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .r-main{order:9;flex:1 1 100%;padding-left:48px}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .r-main b{white-space:normal !important;font-weight:500 !important;opacity:.85;font-size:15px !important}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .r-main > span{display:none}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-amdate{font-size:12.5px;opacity:.6;white-space:nowrap}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hm-am-dot{position:absolute;left:6px;top:22px}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-amdel{position:absolute;right:14px;top:16px;margin:0}',
      '@media (max-width:600px){html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-tkhd{flex:1 1 calc(100% - 50px)}html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .r-main{order:5}html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hm-am-chip{order:7;margin-left:48px}html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-amdate{order:8}}',
      'html.hmx-amflat.hmx-md body .hm-tk.hmx-amlist #hm-am-list .hm-am-row .hmx-amdel{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#ff8a8a;background:rgba(255,107,107,.1);border:1px solid rgba(255,107,107,.25);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html.hmx-amflat #hm-am-ov #hm-am-note:empty{display:none !important}',
      'html.hmx-amflat.hmx-chatp #hm-am-ov:not(.hmx-ready) .hm-am-box{visibility:hidden !important}',
      "html body #chat-modal.hmcn-am-lock #chat-amicable-btn{display:none !important}",
      'html body .hmcn-am-lbl{display:flex;flex-direction:column;align-items:flex-start;min-width:0}',
      /* v39 — Members style Instagram / Apple (clé membresInsta) */
      'html body #hmx-mp.hmx-ig{animation:hmxIn .18s ease-out}',
      '@keyframes hmxIn{from{transform:translateX(24px);opacity:.4}to{transform:none;opacity:1}}',
      'html body #hmx-mp.hmx-ig .hmx-in{max-width:620px;padding:22px 16px 40px}',
      'html body #hmx-mp.hmx-ig .hmx-hero{text-align:left}',
      'html body #hmx-mp.hmx-ig .hmx-igtop{display:flex;align-items:center;gap:26px}',
      'html body #hmx-mp.hmx-ig .hmx-ring{flex:none;padding:3px;border-radius:50%;background:conic-gradient(from 210deg,#f3dc9c,#e0566b,#b23a8a,#f3dc9c)}',
      'html body #hmx-mp.hmx-ig .hmx-ring .hmx-av{width:88px;height:88px;padding:3px!important;background:#1d1422!important;box-shadow:none!important;display:block}',
      'html body #hmx-mp.hmx-ig .hmx-igst{flex:1;display:grid;grid-template-columns:repeat(3,1fr);text-align:center}',
      'html body #hmx-mp.hmx-ig .hmx-igst b{display:block;font:700 19px Inter,sans-serif;color:#f6efe6}',
      'html body #hmx-mp.hmx-ig .hmx-igst b.on{color:#e0566b}',
      'html body #hmx-mp.hmx-ig .hmx-igst span{font:500 13px Inter,sans-serif;color:rgba(246,239,230,.6)}',
      'html body #hmx-mp.hmx-ig .hmx-igid{display:flex;align-items:center;gap:10px;margin-top:16px}',
      'html body #hmx-mp.hmx-ig .hmx-igid h1{font:700 18px Inter,sans-serif;margin:0}',
      'html body #hmx-mp.hmx-ig .hmx-loc{justify-content:flex-start;margin-top:3px;font-size:14px}',
      'html body #hmx-mp.hmx-ig .hmx-igbio{margin:10px 0 0;font:400 15px/1.5 Inter,sans-serif;color:rgba(246,239,230,.92)}',
      'html body #hmx-mp.hmx-ig .hmx-igbiosec{display:none}',
      'html body #hmx-mp.hmx-ig .hmx-iggrid{margin:22px -16px 0!important;padding:0!important;background:none!important;border:0!important;border-top:1px solid rgba(255,255,255,.1)!important;border-radius:0!important}',
      'html body #hmx-mp.hmx-ig .hmx-iggrid .member-card-section-title{justify-content:center;padding:12px 0!important;color:#f6efe6!important;border-top:1px solid #f6efe6;width:110px;margin:-1px auto 0!important}',
      'html body #hmx-mp.hmx-ig .hmx-iggrid .member-media-grid{gap:2px!important;border-radius:0!important}',
      'html body #hmx-mp.hmx-ig .hmx-iggrid .member-view-photo{background:rgba(255,255,255,.06)}',
      '@media (min-width:701px){html body #hmx-mp.hmx-ig .hmx-in{max-width:760px;padding-top:36px}html body #hmx-mp.hmx-ig .hmx-ring .hmx-av{width:150px;height:150px}html body #hmx-mp.hmx-ig .hmx-igtop{gap:60px}html body #hmx-mp.hmx-ig .hmx-igst b{font-size:22px}html body #hmx-mp.hmx-ig .hmx-iggrid{margin:28px 0 0!important}html body #hmx-mp.hmx-ig .hmx-iggrid .member-media-grid{gap:4px!important}}',
      /* v39 — Members : photos affichées tout de suite (sans les 3 points d'attente imposés d'1 s) */
      'html.hmx-igon #hmx-mp img.hm-md-wait,html.hmx-igon #my-tab-panel-members img.hm-md-wait{opacity:1!important}',
      'html.hmx-igon #hmx-mp img.hm-md-in,html.hmx-igon #my-tab-panel-members img.hm-md-in{animation:none!important}',
      'html.hmx-igon #hmx-mp .hm-md-dots,html.hmx-igon #my-tab-panel-members .hm-md-dots{display:none!important}',
      /* v39b — boutons Apple premium + liste style Instagram */
      'html body #hmx-mp.hmx-ig .hmx-igact{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}',
      'html body #hmx-mp.hmx-ig .hmx-igact .follow-btn{position:relative;overflow:hidden;height:46px!important;border-radius:999px!important;font:600 15px Inter,system-ui,sans-serif!important;transform:none!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation;color:#1d1d1f!important;background:linear-gradient(180deg,#ffffff 0%,#f4f4f7 50%,#e4e5ea 100%)!important;border:1px solid #fff!important;box-shadow:0 8px 24px rgba(0,0,0,.35),inset 0 -3px 6px rgba(0,0,0,.08)!important}',
      'html body #hmx-mp.hmx-ig .hmx-igact .follow-btn:before{content:"";position:absolute;left:10%;right:10%;top:0;height:46%;border-radius:0 0 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.9),rgba(255,255,255,0));pointer-events:none}',
      'html body #hmx-mp.hmx-ig .hmx-igact .my-member-follow-btn.following{color:#f5f5f7!important;background:linear-gradient(180deg,#4a4a50 0%,#2c2c31 55%,#1c1c20 100%)!important;border:1px solid rgba(255,255,255,.18)!important}',
      'html body #hmx-mp.hmx-ig .hmx-igact .my-member-follow-btn.following:before{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0))}',
      'html body #hmx-mp.hmx-ig .hmx-igact .my-member-favorite-btn.is-favorite{color:#2a1a08!important;background:linear-gradient(180deg,#fbeec4 0%,#e9c77c 55%,#c9a052 100%)!important;border:1px solid #fbeec4!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .hmx-head{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:8px 0 0!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .hmx-head .hmx-eyebrow{display:none!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .hmx-head > h2{font:700 22px Inter,sans-serif!important;letter-spacing:0!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .hmx-head > h2 em{font-style:normal!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .hmx-head > p{font-size:13.5px!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .my-members-filter-row{display:grid!important;grid-template-columns:1fr 1fr;max-width:none!important;gap:0!important;margin:14px 0 0!important;padding:0!important;border-bottom:1px solid rgba(255,255,255,.12);border-radius:0!important;background:none!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .my-members-filter-btn{height:44px!important;border:0!important;border-bottom:1.5px solid transparent!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:rgba(246,239,230,.5)!important;font:600 14px Inter,sans-serif!important;margin-bottom:-1px}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .my-members-filter-btn.active{color:#f6efe6!important;border-bottom-color:#f6efe6!important;background:transparent!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl #my-members-zone{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;overflow:visible!important;margin-top:6px}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-card,html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-card + .member-view-card{border:0!important;background:none!important;border-radius:0!important}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-toggle{padding:10px 2px!important;min-height:0;background:none!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-avatar{width:56px!important;height:56px!important;padding:3px!important;background:conic-gradient(from 210deg,#f3dc9c,#e0566b,#b23a8a,#f3dc9c)!important;box-shadow:inset 0 0 0 2px #1d1422}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-name span{font:600 15px Inter,sans-serif}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl .member-view-name small{font-size:13px}',
      'html.hmx-mpo,html.hmx-mpo body{overflow:hidden!important}',
      'html body #hmx-mp.hmx-ig{-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
      'html body #my-tab-panel-members.hmx-mem.hmx-igl,html body #my-tab-panel-members.hmx-mem.hmx-igl.active{animation:none!important;transition:none!important;opacity:1!important}',
      /* v40 — Chat : style A (blanc satin) / style B (noir velours) — clé chatThemes */
      'html body #chat-modal.hmcn-chat.hmx-th-a{background:#fbf3f6 url(hmx-chat-a-bg.jpg) center/cover no-repeat !important;color:#2a1220 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b{background:#0a0507 url(hmx-chat-n-bg.jpg) center/cover no-repeat !important;color:#fff !important}',
      'html body #chat-modal #hmx-chat-deco{display:none}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-deco,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-deco{display:block;position:absolute;right:0;bottom:84px;width:min(30vw,380px);aspect-ratio:342/420;background:center bottom/contain no-repeat;pointer-events:none;z-index:0;-webkit-mask-image:radial-gradient(120% 100% at 100% 100%,#000 55%,transparent 80%);mask-image:radial-gradient(120% 100% at 100% 100%,#000 55%,transparent 80%)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-deco{background-image:url(hmx-chat-a-deco.jpg)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-deco{background-image:url(hmx-chat-n-deco.jpg);aspect-ratio:347/425;width:min(30vw,380px)}',
      '@media (max-width:700px){html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-deco,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-deco{width:46vw;opacity:.55;bottom:150px}}',
      'html body #chat-modal.hmcn-chat.hmx-th-a > *:not(#hmx-chat-deco):not(#hmcn-cm),html body #chat-modal.hmcn-chat.hmx-th-b > *:not(#hmx-chat-deco):not(#hmcn-cm){position:relative;z-index:1}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-header{background:rgba(255,255,255,.62) !important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(224,40,122,.28) !important;box-shadow:0 6px 24px rgba(224,40,122,.08)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-header{background:rgba(8,3,4,.55) !important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(227,38,63,.35) !important;box-shadow:0 6px 30px rgba(227,38,63,.12)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-header-name,html body #chat-modal.hmcn-chat.hmx-th-a .chat-header-name *{color:#2a1220 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-header-status{color:#e0287a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-header-status{color:#ff4d5e !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm-free{color:#c41f6a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm-free{color:#ff7cbd !important}',
      'html body #chat-modal #hmx-chat-th{display:none}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-th,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-th{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;flex:none;margin-right:8px;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-th{color:#1d1d1f;background:linear-gradient(180deg,#fff,#f1f1f4 55%,#e3e4e9);border:1px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.12),inset 0 -2px 5px rgba(0,0,0,.06)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-th{color:#ffd9dc;background:linear-gradient(180deg,#3a2226,#1d0e11);border:1px solid rgba(227,38,63,.45);box-shadow:0 0 16px rgba(227,38,63,.25)}',
      'html body #chat-modal #hmx-chat-welcome{display:none}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome{display:flex;flex-direction:column;align-items:center;gap:2px;width:min(560px,calc(100% - 32px));box-sizing:border-box;margin:16px auto 6px;padding:12px 18px;border-radius:999px;text-align:center;flex:none}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome .hx,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome .hx{position:absolute;top:-13px;left:50%;transform:translateX(-50%);font-size:20px;line-height:1;color:#ff3c9a;text-shadow:0 0 10px rgba(227,38,63,.7)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome b,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome b{font:700 15px Inter,sans-serif}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome i,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome i{font:italic 400 13px Inter,sans-serif;opacity:.85}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome{background:rgba(255,255,255,.7);border:1.5px solid rgba(224,40,122,.3);box-shadow:0 8px 24px rgba(224,40,122,.12);color:#2a1220}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome{background:rgba(16,6,8,.65);border:1.5px solid rgba(227,38,63,.45);box-shadow:0 0 22px rgba(227,38,63,.18);color:#fff}',
      '@media (max-width:700px){html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome{border-radius:20px;margin:12px auto 2px;padding:10px 14px}html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome b,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome b{font-size:14px}html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome i,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome i{font-size:12px}}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-messages,html body #chat-modal.hmcn-chat.hmx-th-b .chat-messages{background:transparent !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-sender-name{color:#2a1220 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-sender-name{color:#fff !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-avatar,html body #chat-modal.hmcn-chat.hmx-th-b .dm-avatar{border:2px solid #ff3c9a !important;box-shadow:0 0 0 2px rgba(255,255,255,.6)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-bubble-row .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row .dm-bubble{border-radius:24px !important;font-weight:500 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-bubble-row .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row .dm-bubble:before{opacity:.55}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-a.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:rgba(255,255,255,.86) !important;color:#2a1220 !important;border:1.5px solid rgba(224,40,122,.2) !important;box-shadow:0 6px 18px rgba(224,40,122,.1) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-a.hmcn-v-creator .dm-bubble-row.mine .dm-bubble{background:linear-gradient(180deg,#ffd3e8 0%,#f7a2cb 55%,#ef7fb6 100%) !important;color:#3a0f24 !important;border:1.5px solid rgba(224,40,122,.4) !important;box-shadow:0 8px 22px rgba(224,40,122,.22) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-b.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:rgba(22,10,12,.82) !important;color:#fff !important;border:1.5px solid rgba(227,38,63,.25) !important;box-shadow:0 6px 18px rgba(0,0,0,.4) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-b.hmcn-v-creator .dm-bubble-row.mine .dm-bubble{background:linear-gradient(180deg,#ff4d5e 0%,#d91e34 55%,#a30f22 100%) !important;color:#fff !important;border:1.5px solid rgba(255,120,130,.6) !important;box-shadow:0 0 22px rgba(227,38,63,.35) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-bubble-time,html body #chat-modal.hmcn-chat.hmx-th-a .dm-menu-btn{color:rgba(42,18,32,.55) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-time,html body #chat-modal.hmcn-chat.hmx-th-b .dm-menu-btn{color:rgba(255,255,255,.55) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .dm-like-btn,html body #chat-modal.hmcn-chat.hmx-th-b .dm-like-btn{color:#ff3c9a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-topics-row{background:transparent !important;border-top:1px solid rgba(224,40,122,.18) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-topics-row{background:transparent !important;border-top:1px solid rgba(227,38,63,.25) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-topics-row button{background:rgba(255,255,255,.8) !important;color:#2a1220 !important;border:1px solid rgba(224,40,122,.3) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-topics-row button{background:rgba(20,8,10,.75) !important;color:#ffe4e6 !important;border:1px solid rgba(227,38,63,.4) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-input-row,html body #chat-modal.hmcn-chat.hmx-th-b .chat-input-row{background:transparent !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #chat-input{background:rgba(255,255,255,.88) !important;color:#2a1220 !important;border:1.5px solid rgba(224,40,122,.45) !important;border-radius:999px !important;box-shadow:0 6px 20px rgba(224,40,122,.12) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #chat-input{background:rgba(14,5,7,.82) !important;color:#fff !important;border:1.5px solid rgba(227,38,63,.6) !important;border-radius:999px !important;box-shadow:0 0 18px rgba(227,38,63,.22) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #chat-input::placeholder{color:rgba(42,18,32,.45)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #chat-input::placeholder{color:rgba(255,255,255,.45)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-send-btn,html body #chat-modal.hmcn-chat.hmx-th-b .chat-send-btn{background:linear-gradient(180deg,#ff5cae,#e0287a 60%,#b8125f) !important;color:#fff !important;border:0 !important;box-shadow:0 8px 22px rgba(224,40,122,.45) !important}',
      /* v40 — menu du chat aux couleurs du style A / B */
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-panel{background:#fbf3f6 url(hmx-chat-a-bg.jpg) center/cover !important;color:#2a1220 !important;border-left:1px solid rgba(224,40,122,.3) !important;box-shadow:-20px 0 50px rgba(224,40,122,.15) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-panel{background:#120309 url(hmx-chat-b-bg.jpg) center/cover !important;color:#fff !important;border-left:1px solid rgba(255,60,154,.4) !important;box-shadow:-20px 0 60px rgba(255,40,140,.18) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-ov{background:rgba(255,230,242,.45) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm h3{color:#2a1220 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm h3{color:#fff !important;text-shadow:0 0 18px rgba(255,60,154,.45)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-sub,html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-tt i{color:#c41f6a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-sub,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-tt i{color:#ff8cc6 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-grp,html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-cat,html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-ch{color:#c41f6a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-grp,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-cat,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-ch{color:#ff7cbd !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-tt b{color:#2a1220 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-tt b{color:#fff !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-tw{background:rgba(255,255,255,.55) !important;border:1.5px solid rgba(224,40,122,.3) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-twh{border-bottom-color:rgba(224,40,122,.2) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-tw{background:rgba(20,4,12,.6) !important;border:1.5px solid rgba(255,60,154,.4) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-twh{border-bottom-color:rgba(255,60,154,.25) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .chat-quick-actions-row > button,html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-it{border:1.5px solid rgba(224,40,122,.25) !important;box-shadow:0 8px 22px rgba(224,40,122,.14),inset 0 -3px 6px rgba(0,0,0,.05) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .chat-quick-actions-row > button,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-it{color:#fff !important;background:linear-gradient(180deg,#3a2130 0%,#24121c 55%,#170a11 100%) !important;border:1.5px solid rgba(255,60,154,.45) !important;box-shadow:0 0 18px rgba(255,40,140,.18),inset 0 -3px 6px rgba(0,0,0,.3) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .chat-quick-actions-row > button:before,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-it:before{opacity:.18}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .chat-quick-actions-row > button svg{color:#ff5fae !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .chat-quick-actions-row > button svg{color:#e0287a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm .hmcn-cm-num,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm .hmcn-cm-num{background:linear-gradient(180deg,#ff5cae,#c4176f) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmcn-cm #chat-subscribe-member-btn:after,html body #chat-modal.hmcn-chat.hmx-th-b #hmcn-cm #chat-subscribe-member-btn:after{color:#e0287a !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-send-btn{background:linear-gradient(180deg,#ff4d5e,#d91e34 60%,#a30f22) !important;box-shadow:0 8px 22px rgba(227,38,63,.45) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome .hx,html body #chat-modal.hmcn-chat.hmx-th-b .dm-like-btn{color:#ff3b4f !important;text-shadow:0 0 10px rgba(227,38,63,.7)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-avatar{border-color:#e3263f !important}',
      /* v40 — style B : bulles de la modèle en blanc, bulles du client en rouge */
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-b.hmcn-v-creator .dm-bubble-row.mine .dm-bubble{background:linear-gradient(180deg,#ffffff 0%,#f6f3f4 55%,#e9e4e6 100%) !important;color:#1d1d1f !important;border:1.5px solid rgba(227,38,63,.35) !important;box-shadow:0 6px 20px rgba(0,0,0,.45) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-th-b.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:linear-gradient(180deg,#ff4d5e 0%,#d91e34 55%,#a30f22 100%) !important;color:#fff !important;border:1.5px solid rgba(255,120,130,.6) !important;box-shadow:0 0 22px rgba(227,38,63,.35) !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble:before{opacity:.55}',
      /* v41 — sujets du chat, cœur du bandeau, menu modèle */
      'html body #chat-modal .hmx-tpw{display:flex;align-items:center;gap:0;flex:none;min-width:0}',
      'html body #chat-modal .hmx-tpw > #chat-topics-row{flex:1 1 auto;min-width:0}',
      'html body #chat-modal .hmx-tpw > .hmx-tpa{display:none}',
      '@media (hover:hover) and (min-width:701px){html body #chat-modal .hmx-tpw{gap:10px;padding:0 12px}html body #chat-modal .hmx-tpw > .hmx-tpa{display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border-radius:50%;cursor:pointer;transition:opacity .2s,transform .2s;-webkit-tap-highlight-color:transparent}html body #chat-modal .hmx-tpw > .hmx-tpa:hover{transform:scale(1.06)}html body #chat-modal .hmx-tpw > .hmx-tpa.off{opacity:.35;pointer-events:none}}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .hmx-tpw > .hmx-tpa,html body #chat-modal.hmcn-chat:not(.hmx-th-a):not(.hmx-th-b) .hmx-tpw > .hmx-tpa{color:#d4246f;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,236,245,.9));border:1.5px solid rgba(224,40,122,.35);box-shadow:0 4px 14px rgba(224,40,122,.18),inset 0 1px 0 #fff}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .hmx-tpw > .hmx-tpa{color:#fff;background:linear-gradient(180deg,rgba(60,22,28,.9),rgba(24,8,11,.95));border:1.5px solid rgba(227,38,63,.55);box-shadow:0 0 14px rgba(227,38,63,.3),inset 0 1px 0 rgba(255,255,255,.12)}',
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-topics-row button.chat-topic-chip{font-weight:600 !important;color:#2a1220 !important;background:#fff !important;border:1.5px solid rgba(224,40,122,.45) !important;box-shadow:0 3px 10px rgba(224,40,122,.12) !important;opacity:1 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-b .chat-topics-row button.chat-topic-chip{font-weight:600 !important;color:#fff !important;background:rgba(30,10,13,.9) !important;border:1.5px solid rgba(227,38,63,.6) !important;opacity:1 !important}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-welcome .hx,html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-welcome .hx{position:static !important;transform:none !important;display:block;margin:0 0 2px;font-size:18px}',
      'html body #chat-modal.hmx-nomodmenu #chat-occasion-btn,html body #chat-modal.hmx-nomodmenu #chat-subpack-btn,html body #chat-modal.hmx-nomodmenu.hmcn-v-creator #chat-subscribe-member-btn{display:none !important}',
      /* v42 — photo du profil (haut du chat) sans contour brillant */
      'html body #chat-modal.hmcn-chat.hmx-th-a .chat-header-avatar,html body #chat-modal.hmcn-chat.hmx-th-b .chat-header-avatar{border:0 !important;box-shadow:none !important;outline:0 !important}',
      /* v43 — hôtesse + bulle blanche de la question */
      '@keyframes hmxHostIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
      '@keyframes hmxHostIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
      'html body #chat-modal #hmx-host{display:none}',
      'html body #chat-modal.hmcn-chat #hmx-host.on{display:flex;position:absolute !important;z-index:8 !important;right:14px;align-items:flex-start;gap:12px;max-width:min(460px,calc(100% - 28px));pointer-events:none;animation:hmxHostIn .3s ease-out}',
      '@keyframes hmxHostIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}',
      'html body #chat-modal #hmx-host img{order:2;flex:none;width:110px;height:110px;border-radius:50%;object-fit:cover;padding:3px;box-sizing:border-box;opacity:1 !important}',
      'html body #chat-modal #hmx-host .hm-md-dots{display:none !important}',
      'html body #chat-modal #hmx-host .hb{position:relative;flex:1;min-width:0;pointer-events:auto;background:linear-gradient(180deg,#fff,#fbf6f8);color:#1d1d1f;border-radius:22px;border-top-right-radius:8px;padding:12px 38px 14px 18px;box-shadow:0 12px 34px rgba(0,0,0,.28);border:1.5px solid rgba(227,38,63,.25)}',
      'html body #chat-modal #hmx-host .hb:after{content:"";position:absolute;top:22px;right:-8px;width:16px;height:16px;background:#fdfafb;transform:rotate(45deg);border-top:1.5px solid rgba(227,38,63,.25);border-right:1.5px solid rgba(227,38,63,.25)}',
      'html body #chat-modal #hmx-host .hb b{display:block;font:700 11px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#d4246f}',
      'html body #chat-modal #hmx-host .hb i{display:block;font:italic 500 11.5px Inter,sans-serif;color:rgba(29,29,31,.55);margin:2px 0 6px}',
      'html body #chat-modal #hmx-host .hb p{margin:0;font:500 15px/1.45 Inter,sans-serif}',
      'html body #chat-modal #hmx-host .hx{position:absolute;top:8px;right:10px;width:24px;height:24px;border:0;border-radius:50%;background:rgba(42,18,32,.08);color:#2a1220;font-size:16px;line-height:1;cursor:pointer}',
      'html body #chat-modal.hmx-th-a #hmx-host img,html body #chat-modal:not(.hmx-th-b) #hmx-host img{background:linear-gradient(135deg,#fff,#f7b7d4 60%,#e0287a);box-shadow:0 10px 26px rgba(224,40,122,.3)}',
      'html body #chat-modal.hmx-th-b #hmx-host img{background:linear-gradient(135deg,#ff4d5e,#a30f22 55%,#140507);box-shadow:0 0 26px rgba(227,38,63,.45)}',
      '@media (max-width:700px){html body #chat-modal.hmcn-chat #hmx-host.on{right:10px;left:10px;max-width:none}html body #chat-modal #hmx-host img{width:60px;height:60px;padding:2px}html body #chat-modal #hmx-host .hb p{font-size:14px}html body #chat-modal #hmx-host .hb:after{top:16px}}',
      /* v43 — l'opératrice (casque micro) en haut à droite, sans fauteuil, version claire / sombre */
      'html body #chat-modal #hmx-host .hmx-hbk{display:none !important}',
      'html body #chat-modal.hmx-th-b #hmx-host .hmx-hbk{display:block !important}',
      'html body #chat-modal.hmx-th-b #hmx-host .hmx-ha{display:none !important}',
      'html body #chat-modal #hmx-host img{width:190px !important;height:auto !important;border-radius:0 !important;padding:0 !important;background:none !important;object-fit:contain !important;box-shadow:none !important;filter:drop-shadow(0 0 16px rgba(255,255,255,.85))}',
      'html body #chat-modal.hmx-th-b #hmx-host img{filter:drop-shadow(0 0 18px rgba(190,20,60,.28)) !important}',
      'html body #chat-modal.hmcn-chat #hmx-host.on{align-items:flex-start;max-width:min(560px,calc(100% - 28px))}',
      'html body #chat-modal #hmx-host .hb{margin-top:26px}',
      '@media (max-width:700px){html body #chat-modal #hmx-host img{width:112px !important}html body #chat-modal #hmx-host .hb{margin-top:14px}}',
      /* v44 — accueil dans la barre du haut, bulles verre Apple, rien ne tremble. RÈGLE D'OR : seul ce qui est demandé change. */
      'html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome{position:absolute !important;left:50%;top:50%;transform:translate(-50%,-50%);width:auto !important;max-width:46%;margin:0 !important;padding:6px 18px !important;border-radius:999px !important;flex-direction:column;gap:0 !important;text-align:center;pointer-events:none;box-shadow:none !important}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome .hx{display:none !important}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome b{font-size:14px !important;white-space:nowrap}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome i{font-size:11.5px !important;white-space:nowrap}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .chat-header{position:relative}',
      '@media (max-width:900px){html body #chat-modal.hmcn-chat.hmx-v44 .chat-header{flex-wrap:wrap !important}html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome{position:static !important;transform:none !important;order:99;flex:0 0 100%;max-width:none;margin:6px 0 0 !important;padding:4px 10px !important;background:none !important;border:0 !important}html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome b{font-size:13px !important}html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome i{font-size:11px !important}}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .dm-bubble-row{animation:none !important}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .dm-like-btn{display:inline-block;min-width:34px;text-align:left;transform:none !important;transition:color .15s !important;animation:none !important;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .dm-like-btn:active,html body #chat-modal.hmcn-chat.hmx-v44 .dm-bubble:active{transform:none !important}',
      'html body #chat-modal.hmcn-chat.hmx-v44 .dm-bubble{transition:none !important}',
      'html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a.hmcn-v-creator .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b .dm-bubble-row.theirs .dm-bubble,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b.hmcn-v-creator .dm-bubble-row.mine .dm-bubble{background:linear-gradient(160deg,rgba(255,92,150,.62) 0%,rgba(236,40,92,.55) 55%,rgba(200,16,52,.52) 100%) !important;color:#fff !important;border:1px solid rgba(255,255,255,.45) !important;-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 8px 22px rgba(214,24,74,.22) !important;text-shadow:0 1px 1px rgba(120,0,30,.25)}',
      'html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:linear-gradient(180deg,rgba(255,255,255,.72),rgba(255,255,255,.52)) !important;color:#2a1220 !important;border:1px solid rgba(255,255,255,.9) !important;-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:inset 0 1px 0 #fff,0 8px 22px rgba(160,40,90,.14) !important;text-shadow:none}',
      'html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b .dm-bubble-row.mine .dm-bubble,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble{background:linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,.16)) !important;color:#fff !important;border:1px solid rgba(255,255,255,.38) !important;-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 22px rgba(0,0,0,.3) !important;text-shadow:none}',
      'html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a .dm-bubble-row.theirs .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a .dm-bubble-row.mine .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-a.hmcn-v-creator .dm-bubble-row.mine .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b .dm-bubble-row.theirs .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b.hmcn-v-creator .dm-bubble-row.theirs .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b .dm-bubble-row.mine .dm-bubble:before,html body #chat-modal.hmcn-chat.hmx-v44.hmx-th-b.hmcn-v-creator .dm-bubble-row.mine .dm-bubble:before{display:none !important}',
      /* v45 — menu modèle : Occasion phrases retiré, Subscription offer sous cadenas, bouton lien du site */
      'html body.hmx-v45 #chat-modal.hmcn-v-creator #chat-occasion-btn,html body.hmx-v45 #chat-modal.hmcn-v-creator #chat-subpack-btn{display:none !important}',
      'html body #chat-modal #hmx-chat-link{display:none}',
      'html body #chat-modal.hmcn-chat.hmcn-v-creator.hmx-th-a #hmx-chat-link,html body #chat-modal.hmcn-chat.hmcn-v-creator.hmx-th-b #hmx-chat-link{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;flex:none;margin-right:8px;border-radius:50%;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;transform:none !important;transition:none !important}',
      'html body #chat-modal.hmcn-chat #hmx-chat-link svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      'html body #chat-modal.hmcn-chat.hmx-th-a #hmx-chat-link{color:#e0287a;background:linear-gradient(180deg,#fff,#f1f1f4 55%,#e3e4e9);border:1px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.12),inset 0 -2px 5px rgba(0,0,0,.06)}',
      'html body #chat-modal.hmcn-chat.hmx-th-b #hmx-chat-link{color:#ff6b7c;background:linear-gradient(180deg,#3a2226,#1d0e11);border:1px solid rgba(227,38,63,.45);box-shadow:0 0 16px rgba(227,38,63,.25)}',
      '#hmcn-pop.hmx-linkpop .hmx-lp-ic{width:56px;height:56px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#ff5c96,#c8103a);color:#fff;box-shadow:0 8px 22px rgba(214,24,74,.35)}',
      '#hmcn-pop.hmx-linkpop .hmx-lp-ic svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
      '#hmcn-pop.hmx-linkpop .hmx-lp-tx{font:400 14px/1.5 Inter,sans-serif;color:#e9e1d4;margin:10px 0 14px}',
      '#hmcn-pop.hmx-linkpop .hmx-lp-url{font:600 14px/1.3 Inter,sans-serif;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:11px 12px;margin:0 0 14px;word-break:break-all;user-select:all}',
      '#hmcn-pop.hmx-linkpop .hmx-lp-copy{display:block;width:100%;min-height:48px;border:0;border-radius:999px;cursor:pointer;font:700 15px Inter,sans-serif;color:#fff;background:linear-gradient(180deg,#ff5c8a,#d61a48 60%,#a80f33);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 8px 20px rgba(214,26,72,.35);transform:none !important;transition:none !important;-webkit-tap-highlight-color:transparent}',
      /* v49 — inscription renforcée */
      '.hmx-su-line{font:500 12.5px/1.4 Inter,system-ui,sans-serif;margin:6px 2px 4px;display:flex;gap:7px;align-items:flex-start}',
      '.hmx-su-line:empty{display:none}',
      '.hmx-su-line i{flex:none;width:16px;height:16px;border-radius:50%;margin-top:1px;background-position:center;background-repeat:no-repeat;background-size:10px}',
      '.hmx-su-line[data-k=ok]{color:#7ee2a8}.hmx-su-line[data-k=ok] i{background-color:rgba(46,204,113,.2);background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M2 6.5l2.5 2.5L10 3.5%27 fill=%27none%27 stroke=%27%237ee2a8%27 stroke-width=%272%27/%3E%3C/svg%3E")}',
      '.hmx-su-line[data-k=bad]{color:#ff8f9c}.hmx-su-line[data-k=bad] i{background-color:rgba(255,90,110,.2);background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M3 3l6 6M9 3l-6 6%27 stroke=%27%23ff8f9c%27 stroke-width=%272%27/%3E%3C/svg%3E")}',
      '.hmx-su-line[data-k=warn]{color:#e9c46a}.hmx-su-line[data-k=warn] i{background:rgba(233,196,106,.22)}',
      '.hmx-su-meter{margin:8px 2px 10px}',
      '.hmx-su-meter .bar{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}',
      '.hmx-su-meter .bar b{height:6px;border-radius:6px;background:rgba(255,255,255,.12)}',
      '.hmx-su-meter[data-s="1"] .bar b:nth-child(-n+1),.hmx-su-meter[data-s="2"] .bar b:nth-child(-n+2){background:#ff5a6e}',
      '.hmx-su-meter[data-s="3"] .bar b:nth-child(-n+3){background:#e9b949}',
      '.hmx-su-meter[data-s="4"] .bar b:nth-child(-n+4){background:#4fd18b}',
      '.hmx-su-meter[data-s="5"] .bar b{background:linear-gradient(90deg,#4fd18b,#2ecc71)}',
      '.hmx-su-meter .lv{display:block;font:600 12px Inter,system-ui,sans-serif;color:#cfc6d6;margin:6px 0 2px;min-height:15px}',
      '.hmx-su-meter ul{list-style:none;margin:2px 0 0;padding:0}',
      '.hmx-su-meter li{font:500 12.5px/1.6 Inter,system-ui,sans-serif;color:#a79fb0;padding-left:18px;position:relative}',
      '.hmx-su-meter li:before{content:"•";position:absolute;left:4px}',
      '.hmx-su-meter li.ok{color:#7ee2a8}.hmx-su-meter li.ok:before{content:"✓";left:2px}',
      '.hmx-su-meter li.bad{color:#ff8f9c}.hmx-su-meter li.bad:before{content:"×";left:3px}',
      /* v51 — plus de flou sur les photos et vidéos */
      'html.hmx-sansflou #hm-age-bar,html.hmx-sansflou #hm-age-modal{display:none !important}',
      /* v52 — plus de fenêtre 18 ans à l'arrivée */
      'html.hmx-sansage #age-gate{display:none !important}',
      /* v53 — mobile : nom sous la flèche retour, en entier, pastille Apple premium */
            'html body #chat-modal.hmcn-chat .hmx-who{display:contents}',
      '@media (max-width:700px){html body #chat-modal.hmcn-chat .chat-header{flex-wrap:wrap !important}html body #chat-modal.hmcn-chat .hmx-who{display:flex;order:50;flex:0 0 100%;justify-content:center;margin:12px 0 0;min-width:0}html body #chat-modal.hmcn-chat .hmx-who-name{flex:none !important;display:flex;align-items:center;gap:5px;max-width:100%;box-sizing:border-box;min-width:0;padding:4px 12px;border-radius:999px;-webkit-backdrop-filter:blur(14px) saturate(170%);backdrop-filter:blur(14px) saturate(170%)}html body #chat-modal.hmcn-chat .hmx-who-name .chat-header-name{flex:0 1 auto !important;font-family:Inter,sans-serif !important;font-size:15px !important;line-height:22px !important;font-weight:700 !important;letter-spacing:0;white-space:normal !important;overflow:visible !important;text-overflow:clip !important;overflow-wrap:anywhere;min-width:0;max-width:100%}html body #chat-modal.hmcn-chat .hmx-who-name .chat-header-status{flex:none;font-size:12px !important;line-height:1 !important;margin:0 !important;display:flex;align-items:center}html body #chat-modal.hmcn-chat .hmx-who-name .chat-header-status:empty{display:none}html body #chat-modal.hmcn-chat.hmx-th-a .hmx-who-name{background:rgba(255,255,255,.5);border:1px solid rgba(224,40,122,.16);box-shadow:none}html body #chat-modal.hmcn-chat.hmx-th-b .hmx-who-name{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);box-shadow:none}html body #chat-modal.hmcn-chat.hmx-th-b .hmx-who-name .chat-header-name{color:#fff !important}html body #chat-modal.hmcn-chat.hmx-v44 .chat-header #hmx-chat-welcome{margin-top:12px !important}}',
      /* v54 — étape 1 : teaser principal sur l'accueil */
      'html.hmx-tz #vitrine-teaser-section .teaser-strip-topbar{display:none !important}',
      'html.hmx-tz #vitrine-teaser-section .teaser-strip-seeall{display:none !important}',   /* v56 : lien « See all / Tout voir » retiré (bloqué) */
      'html.hmx-tz #vitrine-teaser-section .teaser-strip-name{font-size:0 !important}',
      'html.hmx-tz #vitrine-teaser-section .teaser-strip-caption{display:block;font:600 13px/1.35 Inter,system-ui,sans-serif !important;color:#fff}',
      'html.hmx-tz .hmx-tz-name{display:flex;align-items:center;gap:8px;min-width:0;font:700 14px Inter,system-ui,sans-serif;color:#f5ecf2;padding:0 2px}',
      'html.hmx-tz .hmx-tz-name span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-tz .hmx-tz-name i{flex:none;width:26px;height:26px;border-radius:50%;background:center/cover;border:2px solid #d9b765;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:12px}',
      'html.hmx-tz .hmx-tz-name i.e{border-style:solid;background:linear-gradient(160deg,#ff5c8a,#a80f33);color:#fff}',
      'html.hmx-tz .teaser-strip-card.hmx-tz-empty{border:1px solid rgba(243,220,156,.55) !important;background:radial-gradient(120% 70% at 50% 18%,rgba(255,92,150,.38),rgba(120,16,52,.35) 45%,rgba(20,8,14,.95) 80%) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 30px rgba(0,0,0,.35) !important}',
      'html.hmx-tz .hmx-tz-ph{position:absolute;inset:0 0 54px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 12px;color:#c9b8c3;font-family:Inter,system-ui,sans-serif}',
      'html.hmx-tz .hmx-tz-ico{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:12px;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08));border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 10px 24px rgba(214,26,72,.35);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
      'html.hmx-tz .hmx-tz-ico svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-tz .hmx-tz-ico svg .f{fill:#fff;stroke:none}',
      'html.hmx-tz .hmx-tz-ph em{font:800 9.5px Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;font-style:normal;color:#f3dc9c;margin-bottom:6px}',
      'html.hmx-tz .hmx-tz-deco{position:absolute;right:-18px;top:-10px;width:120px;height:120px;opacity:.22;pointer-events:none}',
      'html.hmx-tz .hmx-tz-deco svg{width:100%;height:100%;fill:none;stroke:#ff8fb3;stroke-width:2.2;stroke-linecap:round}',
      'html.hmx-tz .hmx-tz-deco svg .lf{fill:rgba(243,220,156,.5);stroke:none}',
      'html.hmx-tz .hmx-tz-spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#f3dc9c;box-shadow:0 0 10px 2px rgba(243,220,156,.6);pointer-events:none}',
      'html.hmx-tz .hmx-tz-spark.s1{left:18px;top:26px}',
      'html.hmx-tz .hmx-tz-spark.s2{left:14px;bottom:62px;width:4px;height:4px;opacity:.7}',
      'html.hmx-tz .hmx-tz-spark.s3{right:24px;top:52%;width:3px;height:3px;opacity:.8}',
      'html.hmx-tz .hmx-tz-ph b{font:700 14px Inter,system-ui,sans-serif;color:#f5ecf2}',
      'html.hmx-tz .hmx-tz-ph small{font:500 11.5px/1.4 Inter,system-ui,sans-serif;margin-top:4px}',
      'html.hmx-tz body #vitrine-teaser-section .teaser-strip-card .teaser-strip-viewprofile{background:linear-gradient(180deg,#fff,#f1f1f4 55%,#e3e4e9) !important;color:#1d1d1f !important;border:1px solid #fff !important;border-radius:999px !important;box-shadow:0 6px 16px rgba(0,0,0,.28),inset 0 -2px 5px rgba(0,0,0,.06) !important;font-weight:700 !important;min-height:30px;white-space:nowrap !important;font-size:10px !important;letter-spacing:-.2px;left:6px !important;right:6px !important;width:auto !important;max-width:none !important;padding-left:4px !important;padding-right:4px !important;overflow:hidden;text-overflow:clip;transform:none !important;transition:none !important;-webkit-tap-highlight-color:transparent}',
      /* v56 — retirer photo/vidéo + vignette premium */
      '.hmx-rm-btn{display:inline-flex;align-items:center;gap:8px;margin:10px 0 4px;min-height:42px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,90,110,.45);background:rgba(255,90,110,.08);color:#ff8f9c;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;transform:none !important;transition:none !important;-webkit-tap-highlight-color:transparent}',
      '.hmx-rm-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-rm-note{margin:8px 2px 0;font:500 13px Inter,system-ui,sans-serif;color:#e9c46a}',
      'html body .empty-slot-photo.hmx-vg-empty{background:radial-gradient(120% 70% at 50% 22%,rgba(255,92,150,.38),rgba(120,16,52,.35) 45%,rgba(20,8,14,.95) 80%) !important;position:relative;overflow:hidden}',
      'html body .empty-slot-photo.hmx-vg-empty .empty-slot-logo{display:none !important}',
      '.hmx-vg-ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:Inter,system-ui,sans-serif;color:#f5ecf2}',
      '.hmx-vg-ph em{font:800 10px Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;font-style:normal;color:#f3dc9c;margin-bottom:6px}',
      '.hmx-vg-ph b{font:700 16px Inter,system-ui,sans-serif}',
      '.hmx-vg-ph .hmx-tz-ico{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:12px;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08));border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 10px 24px rgba(214,26,72,.35)}',
      '.hmx-vg-ph .hmx-tz-ico svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-vg-ph .hmx-tz-deco{position:absolute;right:-14px;top:-8px;width:150px;height:150px;opacity:.22;pointer-events:none}',
      '.hmx-vg-ph .hmx-tz-deco svg{width:100%;height:100%;fill:none;stroke:#ff8fb3;stroke-width:2.2;stroke-linecap:round}',
      '.hmx-vg-ph .hmx-tz-deco svg .lf{fill:rgba(243,220,156,.5);stroke:none}',
      '.hmx-vg-ph .hmx-tz-spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#f3dc9c;box-shadow:0 0 10px 2px rgba(243,220,156,.6)}',
      '.hmx-vg-ph .hmx-tz-spark.s1{left:22px;top:30px}',
      '.hmx-vg-ph .hmx-tz-spark.s3{right:28px;bottom:30%;width:3px;height:3px;opacity:.8}',
      /* v57 — vraie carte gardée sans photo */
      'html body .model-photo.hmx-vg-keep .social-feed-scrim{display:none}',
      'html body .model-photo.hmx-vg-keep .num-badge,html body .model-photo.hmx-vg-keep .status{z-index:2}',
      /* v58 — profil : photo à taille homogène + « Photo à venir » */
      'html.hmx-pf body #vitrine-room .vitrine-cover{height:min(44vh,440px) !important;aspect-ratio:auto !important}',
      'html.hmx-pf body #vitrine-room .vitrine-cover > img,html.hmx-pf body #vitrine-room .vitrine-cover > video{height:100% !important;max-height:none !important;object-fit:cover}',
      'html.hmx-pf body #vitrine-room .vitrine-cover.hmx-pf-empty{background:radial-gradient(120% 70% at 50% 22%,rgba(255,92,150,.38),rgba(120,16,52,.35) 45%,rgba(20,8,14,.95) 80%) !important}',
      'html.hmx-pf body #vitrine-room .vitrine-cover.hmx-pf-empty > img,html.hmx-pf body #vitrine-room .vitrine-cover.hmx-pf-empty > video{display:none !important}',
      'html.hmx-pf body #vitrine-room .vitrine-cover.hmx-pf-empty::after{display:none}',
      'html.hmx-pf body #vitrine-room .vitrine-cover .vitrine-status-badge{z-index:3}',
      '@media (min-width:900px){html.hmx-pf body #vitrine-room .vitrine-cover{height:min(48vh,480px) !important}}',
      /* v64 — salon des fans */
      '.lg-rph{flex:0 0 116px;height:176px;border-radius:16px;position:relative;overflow:hidden;border:1px solid rgba(201,161,90,.6);background:radial-gradient(circle at 50% 30%,rgba(214,40,107,.55),rgba(60,12,28,.95) 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:10px;text-align:center;color:#f8e9ec;box-sizing:border-box}',
      '.lg-rph i{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);display:flex;align-items:center;justify-content:center;font-style:normal}',
      '.lg-rph i svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      '.lg-rph em{font:800 8.5px/1.3 Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f3dca0;font-style:normal}',
      '.lg-rph b{font:700 12px/1.25 Inter,system-ui,sans-serif}.lg-rph small{font:500 10px/1.3 Inter,system-ui,sans-serif;opacity:.7}',
      '.lg-rph .d1,.lg-rph .d2{position:absolute;width:6px;height:6px;border-radius:50%;background:#f3dca0;opacity:.8}.lg-rph .d1{left:14px;top:18px}.lg-rph .d2{right:16px;bottom:30px;opacity:.5}',
      '.lg-first{margin:auto;text-align:center;max-width:320px;padding:20px 18px;border-radius:22px;position:relative;z-index:2;background:rgba(255,255,255,.78);border:1px solid rgba(201,161,90,.45);box-shadow:0 12px 30px -16px rgba(120,40,70,.35);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}',
      '#hmx-lounge.lg-th-b .lg-first{background:rgba(40,10,16,.72);border-color:rgba(255,155,184,.35)}',
      '.lg-first i{display:flex;width:56px;height:56px;margin:0 auto 10px;border-radius:50%;align-items:center;justify-content:center;background:linear-gradient(160deg,#ff5c8a,#a80f33);box-shadow:0 10px 24px -10px rgba(214,24,74,.6)}',
      '.lg-first i .lg-ic{width:26px;height:26px;stroke:#fff}',
      '.lg-first b{display:block;font:800 17px/1.3 Inter,system-ui,sans-serif;margin-bottom:6px}.lg-first span{font:500 13px/1.5 Inter,system-ui,sans-serif;opacity:.75}',
      '.lg-hbadge{position:relative;z-index:1;margin:0 0 12px;padding:10px 12px;border-radius:14px;border:1px dashed rgba(214,40,107,.5);font:600 12.5px/1.45 Inter,system-ui,sans-serif}',
      '.lg-hero.lg-th-b .lg-hbadge{border-color:rgba(255,155,184,.55)}',
      '.lg-sw{display:none}',
      '@media(max-width:899px){.lg-sw{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:2px 12px 8px}.lg-sw button{height:38px;border-radius:12px;border:1px solid rgba(201,161,90,.55);background:none;color:inherit;font:700 12.5px Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}.lg-sw button.on{background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;border-color:transparent}.lg-sec{font-size:0;justify-content:flex-end;padding-top:0;padding-bottom:4px}.lg-sec:not(:has(.lg-add)){display:none}.lg-top.sw-r .lg-sec-c,.lg-top.sw-r .lg-cat,.lg-top.sw-c .lg-sec-r,.lg-top.sw-c .lg-reels{display:none !important}}',
      '.lg-av[data-i]:after{content:attr(data-i);display:flex;width:100%;height:100%;align-items:center;justify-content:center;font:800 15px Inter,system-ui,sans-serif;color:#fff}',
      '.lg-hero{position:relative;overflow:hidden;border-radius:24px;padding:22px 20px 20px;border:1px solid rgba(201,161,90,.5);text-align:left}',
      '.lg-hero.lg-th-a{background:linear-gradient(180deg,#fdf9f3 0%,#f7eee2 55%,#efe1d0 100%);color:#2a1220}',
      '.lg-hero.lg-th-b{background:linear-gradient(180deg,#4a1820 0%,#6a2631 50%,#3a1117 100%);color:#f8e9ec}',
      '.lg-hch{position:absolute;right:-6px;top:12px;width:40%;max-width:230px;aspect-ratio:636/798;background:url(hmx-salon-cerises.webp) center/contain no-repeat;-webkit-mask-image:linear-gradient(to bottom,#000 90%,transparent);mask-image:linear-gradient(to bottom,#000 90%,transparent);pointer-events:none}',
      '.lg-hin{position:relative;z-index:1;max-width:62%;min-height:calc(min(40vw,230px) * 1.25 - 10px)}',
      '.lg-hk{display:inline-flex;align-items:center;gap:6px;font:800 10.5px Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d6286b;margin-bottom:10px}.lg-hero.lg-th-b .lg-hk{color:#ff9bb8}',
      '.lg-hero h3{margin:0 0 6px;font-size:22px;line-height:1.2;color:inherit}',
      '.lg-hs{margin:0 0 16px;font:500 13px/1.5 Inter,system-ui,sans-serif;opacity:.8}',
      '.lg-hrt{font:800 11px Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 0 8px;opacity:.85}',
      '.lg-hul{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-direction:column;gap:7px;position:relative;z-index:1}',
      '.lg-hul li{display:flex;gap:9px;align-items:flex-start;font:500 13px/1.45 Inter,system-ui,sans-serif}',
      '.lg-hul li i{flex:0 0 20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 11px Inter,sans-serif;font-style:normal;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c}',
      '.lg-hul li.no i{background:#ff5c8a;color:#fff}',
      '.lg-hero .lg-enter{position:relative;z-index:2;width:100%;margin:0;height:54px;border-radius:18px;font-size:15px;box-shadow:0 10px 24px -12px rgba(201,161,90,.9)}',
      '.lg-hpm{position:relative;z-index:1;margin:12px 2px 0;font:500 12px/1.5 Inter,system-ui,sans-serif;opacity:.75;text-align:center}',
      '@media(min-width:900px){.lg-hero{padding:30px 34px}.lg-hin{max-width:62%;min-height:0}.lg-hch{width:34%;max-width:300px;top:10px;right:10px}.lg-hero h3{font-size:26px}.lg-hero .lg-enter{max-width:420px}.lg-hpm{text-align:left}}',
      'html.hmx-lg #room-tab-panel-chat.hmx-lg-on > :not(.lg-prev){display:none !important}',
      '.lg-ic{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}',
      '.lg-card{border:1px solid rgba(241,212,140,.35);border-radius:20px;background:linear-gradient(180deg,rgba(40,24,30,.9),rgba(20,14,18,.95));overflow:hidden;text-align:left;padding:0 0 14px}',
      '.lg-card-hd{padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08)}.lg-card-hd b{display:block;font:700 15px/1.3 Inter,system-ui,sans-serif;color:#fff}.lg-card-hd small{display:block;font:500 12px/1.4 Inter,system-ui,sans-serif;color:#9a8b94;margin-top:3px}',
      '.lg-card-pin .lg-pin{margin:12px 12px 0}',
      '.lg-card-last{padding:8px 16px 0}.lg-card-last p{margin:6px 0;font:400 13px/1.45 Inter,system-ui,sans-serif;color:#e6dbe0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lg-card-last b{color:#f1d48c;font-weight:700}',
      '.lg-enter,.lg-dopen{display:block;width:calc(100% - 24px);margin:14px 12px 0;height:52px;border:0;border-radius:16px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 14.5px Inter,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.lg-dopen{width:100%;margin:16px 0 0}',
      '.lg-pm{margin:14px 0 0;padding:12px 14px;border-radius:14px;border:1px dashed rgba(241,212,140,.45);color:#d8c9d3;font:500 12.5px/1.5 Inter,system-ui,sans-serif;display:flex;gap:10px;align-items:center;text-align:left}.lg-pm .lg-ic{stroke:#f1d48c;width:20px;height:20px}',
      '.lg-pin{position:relative;padding:12px 14px;border-radius:16px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:600 13px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 20px -12px rgba(201,161,90,.8);text-align:left;word-break:break-word}',
      '.lg-pin em{display:flex;align-items:center;gap:6px;font:800 10.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;font-style:normal;opacity:.8;margin-bottom:4px}.lg-pin em .lg-ic{width:13px;height:13px}',
      '.lg-pin-ph{opacity:.7;font-weight:500}',
      '.lg-pin-ed{position:absolute;top:9px;right:9px;border:0;font:700 10.5px Inter,system-ui,sans-serif;background:rgba(42,26,12,.85);color:#f3dca0;border-radius:10px;padding:5px 9px;cursor:pointer}',
      '.lg-pin-edit textarea{width:100%;box-sizing:border-box;min-height:70px;border-radius:12px;border:1px solid rgba(42,26,12,.25);background:rgba(255,255,255,.7);padding:10px;font:400 16px/1.4 Inter,system-ui,sans-serif;color:#2a1a0c;resize:vertical}',
      '.lg-pin-row,.lg-drow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}',
      '.lg-pin-row button,.lg-drow button{height:44px;border-radius:14px;font:700 13px Inter,system-ui,sans-serif;cursor:pointer;border:0;transform:none !important;transition:none !important}',
      '.lg-pin-row [data-del]{background:rgba(42,26,12,.12);color:#2a1a0c}.lg-pin-row [data-ok]{background:#2a1a0c;color:#f3dca0}',
      '#hmx-lounge{position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;overflow:hidden}',
      'html.hmx-lg-open,html.hmx-lg-open body{overflow:hidden !important}',
      '#hmx-lounge.lg-th-a{background:#fbf3f6 url(hmx-chat-a-bg.jpg) center/cover no-repeat;color:#2a1220}',
      '#hmx-lounge.lg-th-b{background:#140a0e url(hmx-chat-n-bg.jpg) center/cover no-repeat;color:#f4e6ea}',
      '#hmx-lounge:before{content:"";position:absolute;right:0;bottom:84px;width:min(30vw,380px);aspect-ratio:342/420;background:center bottom/contain no-repeat;pointer-events:none;z-index:0}',
      '#hmx-lounge.lg-th-a:before{background-image:url(hmx-chat-a-deco.jpg);-webkit-mask-image:radial-gradient(ellipse at 70% 70%,#000 45%,transparent 75%);mask-image:radial-gradient(ellipse at 70% 70%,#000 45%,transparent 75%)}',
      '#hmx-lounge.lg-th-b:before{background-image:url(hmx-chat-n-deco.jpg);-webkit-mask-image:radial-gradient(ellipse at 70% 70%,#000 45%,transparent 75%);mask-image:radial-gradient(ellipse at 70% 70%,#000 45%,transparent 75%)}',
      '#hmx-lounge > *{position:relative;z-index:1}',
      '.lg-top{flex:0 0 auto;border-bottom:1px solid rgba(201,161,90,.4)}',
      '#hmx-lounge.lg-th-a .lg-top{background:rgba(255,252,247,.85)}#hmx-lounge.lg-th-b .lg-top{background:rgba(40,10,16,.6)}',
      '.lg-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;max-width:1100px;margin:0 auto}',
      '.lg-rb{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,161,90,.55);background:none;color:inherit;flex:0 0 36px;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.lg-av{width:36px;height:36px;border-radius:50%;background:#5a2a36 center/cover;box-shadow:0 0 0 2px #ff5c8a;flex:0 0 36px}',
      '.lg-tt{flex:1;min-width:0;font:700 15px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lg-tt small{display:block;font:500 11px/1.3 Inter,system-ui,sans-serif;opacity:.7}',
      '.lg-sec{display:flex;align-items:center;justify-content:space-between;padding:2px 14px 6px;font:700 11.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.9;max-width:1100px;margin:0 auto}',
      '.lg-add{font:700 10.5px Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;padding:5px 11px;border-radius:12px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;cursor:pointer}',
      '.lg-reels,.lg-cat{display:flex;gap:12px;overflow-x:auto;padding:4px 14px 10px;scrollbar-width:none;max-width:1100px;margin:0 auto}.lg-reels::-webkit-scrollbar,.lg-cat::-webkit-scrollbar{display:none}',
      '.lg-cat{gap:8px;padding-bottom:12px}',
      '.lg-rl{flex:0 0 64px;text-align:center;font:600 10.5px/1.2 Inter,system-ui,sans-serif;background:none;border:0;color:inherit;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '.lg-rl i{display:block;position:relative;overflow:hidden;width:56px;height:56px;border-radius:50%;margin:4px auto 6px;background:#5a2a36 center/cover;box-shadow:0 0 0 2.5px rgba(0,0,0,.15),0 0 0 4.5px #ff5c8a}',
      '.lg-rl i video{width:100%;height:100%;object-fit:cover;pointer-events:none}',
      '.lg-ph{flex:0 0 90px}',
      '.lg-phi{display:block;width:90px;height:90px;border-radius:12px;background:#5a2a36 center/cover;border:0;padding:0;cursor:pointer;box-shadow:0 6px 14px -10px rgba(0,0,0,.6)}',
      '.lg-like{display:flex;align-items:center;gap:4px;font:600 11px Inter,system-ui,sans-serif;margin-top:5px;background:none;border:0;color:inherit;padding:0;cursor:pointer}',
      '.lg-like .lg-ic{width:14px;height:14px;stroke:#e0245e}.lg-like.active .lg-ic{fill:#e0245e}',
      '.lg-none{margin:6px 0;font:500 12.5px/1.4 Inter,system-ui,sans-serif;opacity:.7}',
      '.lg-chat{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;width:100%;max-width:1100px;margin:0 auto}',
      '.lg-lbl{text-align:center;font:700 11.5px Inter,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#d6286b;padding:10px 0 4px}',
      '#hmx-lounge.lg-th-b .lg-lbl{color:#ff8fb3}',
      '.lg-pin-wrap{padding:4px 14px 8px}',
      '.lg-msgs{flex:1 1 auto;min-height:0;overflow-y:auto;padding:4px 14px 10px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}',
      '.lg-empty{text-align:center;margin:auto}',
      '.lg-row{display:flex;flex-direction:column;align-items:flex-start;max-width:78%}.lg-row.me{align-self:flex-end;align-items:flex-end}',
      '.lg-who{font:700 12px/1.2 Inter,system-ui,sans-serif;margin:0 4px 4px;display:flex;align-items:center;gap:6px}.lg-who s{text-decoration:none;font:500 10.5px Inter,system-ui,sans-serif;opacity:.6}',
      '.lg-badge{background:#ff5c8a;color:#fff;font:800 9px Inter,system-ui,sans-serif;padding:2px 6px;border-radius:6px;letter-spacing:.05em}',
      '.lg-bw{display:flex;align-items:center;gap:6px}',
      '.lg-bub{padding:10px 16px;border-radius:22px;font:500 15px/1.4 Inter,system-ui,sans-serif;word-break:break-word;-webkit-backdrop-filter:blur(18px) saturate(170%);backdrop-filter:blur(18px) saturate(170%)}',
      '#hmx-lounge.lg-th-a .lg-bub{background:rgba(255,255,255,.78);color:#2a1220;border:1px solid rgba(255,255,255,.9);box-shadow:0 6px 18px rgba(120,40,70,.12)}',
      '#hmx-lounge.lg-th-b .lg-bub{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25);box-shadow:0 6px 18px rgba(0,0,0,.35)}',
      '#hmx-lounge .lg-row.cr .lg-bub{background:linear-gradient(160deg,rgba(255,92,150,.62) 0%,rgba(236,40,92,.55) 55%,rgba(200,16,52,.52) 100%);color:#fff;border:1px solid rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 8px 22px rgba(214,24,74,.22);text-shadow:0 1px 1px rgba(120,0,30,.25)}',
      '.lg-del{width:26px;height:26px;border-radius:50%;border:1px solid rgba(128,128,128,.35);background:rgba(0,0,0,.35);color:#ff8fb3;font:700 11px/24px Inter,sans-serif;text-align:center;padding:0;cursor:pointer;flex:0 0 26px}',
      '.lg-rules{text-align:center;font:500 11.5px/1.4 Inter,system-ui,sans-serif;opacity:.75;padding:4px 14px}',
      '.lg-in-wrap{flex:0 0 auto;padding:6px 14px calc(12px + env(safe-area-inset-bottom));width:100%;max-width:1100px;margin:0 auto;box-sizing:border-box}',
      '.lg-in{display:flex;gap:8px}',
      '.lg-in input{flex:1;min-width:0;height:46px;border-radius:24px;padding:0 16px;font:400 16px Inter,system-ui,sans-serif;outline:none;box-sizing:border-box}',
      '#hmx-lounge.lg-th-a .lg-in input{background:rgba(255,255,255,.9);border:1.5px solid rgba(224,40,122,.35);color:#2a1220}',
      '#hmx-lounge.lg-th-b .lg-in input{background:rgba(10,4,6,.75);border:1.5px solid rgba(227,38,63,.45);color:#fff}',
      '.lg-in button{width:46px;height:46px;border-radius:50%;border:0;background:linear-gradient(180deg,#ff5c8a,#d6185a);color:#fff;font-size:17px;cursor:pointer;flex:0 0 46px;transform:none !important;transition:none !important}',
      '.lg-in button:disabled{opacity:.5}',
      '.lg-warn{margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#fff1f3;border:1px solid #ff8fa8;color:#b0103a;font:600 12.5px/1.45 Inter,system-ui,sans-serif}',
      '.lg-lock{text-align:center;font:500 12.5px/1.5 Inter,system-ui,sans-serif;padding:6px 0}.lg-lock button{display:block;width:100%;margin-top:10px;height:48px;border:0;border-radius:16px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}',
      '@media(min-width:900px){.lg-ph{flex-basis:120px}.lg-phi{width:120px;height:120px}.lg-rl{flex-basis:76px}.lg-rl i{width:66px;height:66px}}',
      '@media(max-width:899px){',
      '#hmx-lounge.lg-th-a{background:linear-gradient(180deg,#fdf9f3 0%,#f7eee2 55%,#efe1d0 100%)}',
      '#hmx-lounge.lg-th-b{background:linear-gradient(180deg,#4a1820 0%,#6a2631 50%,#3a1117 100%)}',
      '#hmx-lounge.lg-th-a:before,#hmx-lounge.lg-th-b:before{background-image:url(hmx-salon-cerises.webp);width:42vw;aspect-ratio:636/798;bottom:150px;-webkit-mask-image:linear-gradient(to bottom,#000 90%,transparent 100%);mask-image:linear-gradient(to bottom,#000 90%,transparent 100%)}',
      '.lg-bar{padding:8px 12px}.lg-rb,.lg-av{width:32px;height:32px;flex-basis:32px}.lg-tt{font-size:13.5px}',
      '.lg-bub{font-size:13.5px;padding:7px 12px;line-height:1.35}.lg-who{font-size:11px}.lg-msgs{gap:7px}',
      '.lg-pin{font-size:12px;padding:9px 12px}.lg-pin em{font-size:9.5px}',
      '.lg-in input{height:40px}.lg-in button{width:40px;height:40px;flex-basis:40px}',
      '}',
      '#hmx-lg-viewer{position:fixed;inset:0;z-index:2147482500;background:#000;display:flex;justify-content:center}',
      '.lgv-vid{position:relative;flex:1 1 auto;max-width:520px;display:flex;align-items:center;justify-content:center;background:#000}',
      '.lgv-vid video,.lgv-vid img{width:100%;height:100%;object-fit:contain}',
      '.lgv-top{position:absolute;left:12px;right:12px;top:12px;display:flex;align-items:center;gap:10px;color:#fff;font:700 14px Inter,system-ui,sans-serif;text-shadow:0 1px 3px rgba(0,0,0,.6)}',
      '.lgv-x{margin-left:auto;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.5);border:0;color:#fff;font-size:16px;cursor:pointer}',
      '.lgv-side{position:absolute;right:10px;bottom:22%;display:flex;flex-direction:column;gap:18px;align-items:center}',
      '.lgv-side button{display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:#fff;font:600 11px Inter,system-ui,sans-serif;cursor:pointer;text-shadow:0 1px 3px rgba(0,0,0,.7)}',
      '.lgv-side .lg-ic{width:30px;height:30px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}',
      '.lgv-like.on{color:#ff3d6e}.lgv-like.on .lg-ic{fill:#ff3d6e}',
      '.lgv-sheet{display:none;position:absolute;left:0;right:0;bottom:0;height:52%;background:#fff;border-radius:18px 18px 0 0;flex-direction:column;color:#222}',
      '#hmx-lg-viewer.sheet-open .lgv-sheet{display:flex}',
      '.lgv-gr{width:38px;height:4px;border-radius:2px;background:#ccc;margin:8px auto 4px}',
      '.lgv-sheet h4{margin:0;text-align:center;font:700 14px Inter,system-ui,sans-serif;padding:4px 0 8px;border-bottom:1px solid #eee}',
      '.lgv-list{flex:1;overflow:auto;padding:10px 14px;display:flex;flex-direction:column;gap:12px}',
      '.lgv-c{display:flex;gap:9px;align-items:flex-start;font:400 13px/1.4 Inter,system-ui,sans-serif}.lgv-c i{flex:0 0 30px;height:30px;border-radius:50%;background:#e9dde2;display:flex;align-items:center;justify-content:center;font:700 12px Inter,sans-serif;font-style:normal;color:#7a5563}',
      '.lgv-c div{flex:1;min-width:0;word-break:break-word}.lgv-c b{display:block;font:700 12px Inter,sans-serif}.lgv-c b s{text-decoration:none;color:#999;font-weight:500;margin-left:6px}',
      '.lgv-c.cr i{background:#ff5c8a;color:#fff}.lgv-c.cr b{color:#d6285a}',
      '.lgv-sheet .lg-warn{margin:0 12px 6px}.lgv-sheet .lg-lock{padding:12px;color:#555}',
      '.lgv-in{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #eee}.lgv-in input{flex:1;min-width:0;border-radius:22px;background:#f4f1f2;border:0;padding:11px 14px;font:400 16px Inter,system-ui,sans-serif;outline:none}.lgv-in button{border:0;border-radius:22px;padding:0 16px;background:linear-gradient(180deg,#f3dca0,#c9a15a);font:700 13px Inter,sans-serif;color:#2a1a0c;cursor:pointer}',
      '@media(min-width:900px){#hmx-lg-viewer{background:rgba(0,0,0,.88)}.lgv-vid{flex:0 0 420px;max-width:420px}#hmx-lg-viewer .lgv-sheet{position:relative;flex:0 0 380px;height:auto;border-radius:0}}',
      '#hmx-lg-dash{margin:0 0 26px;padding:0 0 22px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left}',
      '.lg-dh2{font:700 20px/1.25 Inter,system-ui,sans-serif !important;margin:0 0 8px !important;display:flex;align-items:center;gap:10px}',
      '.lg-dh2 i{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#ff5c8a,#a80f33);flex:0 0 34px}.lg-dh2 svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}',
      '.lg-dp,.lg-dnote{font:400 13px/1.6 Inter,system-ui,sans-serif;opacity:.8;margin:0 0 16px}.lg-dnote{font-size:12px;margin:8px 2px 0}',
      '.lg-dl{display:block;font:700 13px Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 0 8px}',
      '.lg-dta{width:100%;box-sizing:border-box;min-height:80px;border-radius:16px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);padding:13px 14px;color:inherit;font:400 16px/1.5 Inter,system-ui,sans-serif;resize:vertical}',
      '.lg-drow button{height:52px;border-radius:16px}.lg-dgh{background:none !important;border:1px solid rgba(255,255,255,.2) !important;color:inherit}.lg-dpr{background:linear-gradient(180deg,#f3dca0,#c9a15a) !important;color:#2a1a0c}',
      /* v63 — coffre privé, Main reel, icônes, tailles unifiées */
      '#my-vault-zone.hmx-df-on > :not(.hmx-df){display:none !important}',
      '.hmx-df-tabs.two{grid-template-columns:1fr 1fr}',
      '.hmx-df-i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:0 0 20px}',
      '.hmx-df-btns label{gap:9px}',
      'html.hmx-mr .hmx-mr-hide,html.hmx-mr body #my-tab-panel-teaser .hmx-mr-hide.hmx-mr-hide.hmx-mr-hide{display:none !important}',
      'html.hmx-uni #my-tab-panel-teaser,html.hmx-uni #my-tab-panel-content{max-width:600px;margin-left:auto !important;margin-right:auto !important}',
      'html.hmx-uni #my-tab-panel-teaser > h2,html.hmx-uni #my-tab-panel-content h2{font:700 20px/1.25 Inter,system-ui,sans-serif !important;margin:0 0 8px !important;display:flex !important;align-items:center;gap:10px}',
      'html.hmx-uni #my-tab-panel-teaser h3,html.hmx-uni #my-tab-panel-content .hmx-df-sec{font:700 13px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.12em !important;text-transform:uppercase !important;margin:22px 0 10px !important}',
      'html.hmx-uni #my-tab-panel-teaser p,html.hmx-uni #my-tab-panel-content p{font-size:13px !important;line-height:1.6 !important;max-width:none !important}',
      'html.hmx-uni #my-tab-panel-teaser .btn,html.hmx-uni .hmx-df-btns label{width:100% !important;max-width:none !important;height:52px !important;min-height:52px !important;border-radius:16px !important;font:700 13.5px/1.2 Inter,system-ui,sans-serif !important;display:flex !important;align-items:center;justify-content:center;gap:8px;margin:0 !important;box-sizing:border-box;padding:0 10px !important;text-align:center;transform:none !important;transition:none !important}',
      'html.hmx-uni #my-tab-panel-teaser div[style*="display:flex"]:not(.hmx-mr-hide):has(> .btn){display:grid !important;grid-template-columns:1fr 1fr;gap:10px !important;max-width:none !important}',
      'html.hmx-uni #my-tab-panel-teaser div:has(> label > #my-teaser-file){grid-template-columns:1fr !important}',
      'html.hmx-uni #my-teaser-preview{width:240px !important;max-width:240px !important;margin-left:auto !important;margin-right:auto !important}',
      'html.hmx-uni #my-tab-panel-teaser textarea{max-width:none !important;width:100% !important;border-radius:16px !important;font-size:16px !important;box-sizing:border-box}',
      'html.hmx-uni #my-tab-panel-teaser div[style*="justify-content:space-between"]{max-width:none !important;border-radius:16px !important}',
      'html.hmx-uni #my-tab-panel-teaser div:has(> #my-teaser-slug-input){display:grid !important;grid-template-columns:1fr 1fr;gap:10px !important;max-width:none !important}',
      'html.hmx-uni #my-tab-panel-teaser div:has(> #my-teaser-slug-input) > span{grid-column:1/-1}',
      'html.hmx-uni #my-teaser-slug-input{min-width:0 !important;width:100% !important;height:52px;border-radius:16px !important;font-size:16px !important;box-sizing:border-box}',
      'html.hmx-uni #my-tab-panel-teaser hr{margin:28px 0 6px !important}',
      /* v62 — dashboard : Fil d'actualité, rangée d'accueil, Telegram */
      '#my-gallery-zone.hmx-df-on > :not(.hmx-df){display:none !important}',
      '.hmx-df h2{font:700 21px/1.2 Inter,system-ui,sans-serif;color:var(--text,#fff);margin:0 0 6px;display:flex;align-items:center;gap:10px}',
      '.hmx-df h2 i{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#ff5c8a,#a80f33);flex:0 0 34px}',
      '.hmx-df h2 svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}',
      '.hmx-df > p{font:400 13px/1.55 Inter,system-ui,sans-serif;color:var(--text-muted,#b9a9b4);margin:0 0 18px}',
      '.hmx-df-sec{display:flex;align-items:center;justify-content:space-between;font:700 13px/1 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--text,#d8c9d3);margin:4px 0 10px}',
      '.hmx-df-sec small{font:600 12px Inter,system-ui,sans-serif;letter-spacing:0;color:#e9c46a;text-transform:none}',
      '.hmx-df-reels{display:flex;gap:12px;overflow-x:auto;padding:8px 4px 8px;scrollbar-width:none}.hmx-df-reels::-webkit-scrollbar{display:none}',
      '.hmx-df-r{flex:0 0 68px;text-align:center;font:500 11px/1.2 Inter,system-ui,sans-serif;color:var(--text-muted,#d8c9d3);position:relative;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '.hmx-df-r i{display:block;position:relative;overflow:hidden;width:62px;height:62px;border-radius:50%;margin:3px auto 6px;background:#2a1a22;box-shadow:0 0 0 3px var(--bg,#141014),0 0 0 5px #ff5c8a}',
      '.hmx-df-r i video,.hmx-df-r i img,.hmx-df-c video,.hmx-df-c img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}',
      '.hmx-df-r.add i{background:rgba(255,255,255,.05);box-shadow:0 0 0 2px rgba(217,183,101,.6);display:flex;align-items:center;justify-content:center;color:#d9b765;font:400 26px/1 Inter,sans-serif;font-style:normal}',
      '.hmx-df-x{position:absolute;top:0;right:0;width:24px;height:24px;border-radius:50%;background:#1a1010;border:1px solid rgba(255,255,255,.22);color:#ff8fb3;font:700 12px/22px Inter,sans-serif;text-align:center;padding:0;cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '.hmx-df-hint{font:500 12px/1.5 Inter,system-ui,sans-serif;color:var(--text-muted,#8f8089);margin:2px 0 14px}',
      '.hmx-df-tabs{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(255,255,255,.12);margin:6px 0 14px}',
      '.hmx-df-tabs button{background:none;border:0;border-top:2px solid transparent;margin-top:-1px;padding:12px 0;color:var(--text-muted,#8f8089);font:700 12.5px/1.2 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:3px;text-transform:uppercase;letter-spacing:.06em;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-df-tabs button small{font:600 11px Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none}',
      '.hmx-df-tabs button.on{color:var(--text,#fff);border-top-color:var(--text,#fff)}',
      '.hmx-df-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
      '.hmx-df-c{position:relative;border-radius:8px;overflow:hidden;background:#2a1a22;cursor:pointer}',
      '.hmx-df-grid.t .hmx-df-c{aspect-ratio:9/16}.hmx-df-grid.p .hmx-df-c,.hmx-df-grid.a .hmx-df-c{aspect-ratio:1}',
      '.hmx-df-c .hmx-df-x{top:6px;right:6px}',
      '.hmx-df-c .pl{position:absolute;left:7px;top:6px;width:14px;height:14px;fill:#fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}',
      '.hmx-df-ed{position:absolute;left:6px;bottom:6px;font:600 10.5px/1 Inter,sans-serif;color:#fff;background:rgba(0,0,0,.6);border:0;border-radius:10px;padding:5px 8px;cursor:pointer;z-index:2}',
      '.hmx-df-rp{position:absolute;left:6px;right:6px;bottom:6px;font:700 10.5px/1 Inter,sans-serif;color:#2a1a0c;background:linear-gradient(180deg,#f3dca0,#c9a15a);border:0;border-radius:10px;padding:6px 0;text-align:center;cursor:pointer;z-index:2}',
      '.hmx-df-empty{grid-column:1/-1;text-align:center;padding:24px 10px;color:var(--text-muted,#a99);font:500 13px/1.5 Inter,system-ui,sans-serif}',
      '.hmx-df-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 6px}',
      '.hmx-df-btns label{min-height:58px;border-radius:14px;border:1px dashed rgba(217,183,101,.6);color:#e9c46a;font:600 13.5px/1.2 Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;text-align:center;padding:0 8px;-webkit-tap-highlight-color:transparent}',
      '.hmx-df-btns input{display:none}',
      '.hmx-df-note{font:500 12px/1.5 Inter,system-ui,sans-serif;color:var(--text-muted,#b9a9b4);margin:8px 2px 18px}',
      '.hmx-df.busy{opacity:.6;pointer-events:none}',
      '@media(min-width:900px){.hmx-df-grid{grid-template-columns:repeat(5,1fr)}}',
      'html.hmx-dh #my-edit-btn,html.hmx-dh #my-subscription-btn,html.hmx-dh #my-start-live-btn,html.hmx-dh #my-tip-history-btn,html.hmx-dh .hm-token-stat,html.hmx-dh .tiktok-stat:has(#my-ca-month-stat),html.hmx-dh .hm-earn-note,html.hmx-dh .hm-earn-note + .hmcn-center{display:none !important}',
      '.hmx-dh-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:560px;margin:18px auto 14px}',
      '.hmx-dh-t{position:relative;height:84px;border-radius:18px;border:1px solid rgba(255,236,190,.55);background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 12.5px/1.2 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;box-shadow:0 8px 22px -10px rgba(201,161,90,.7),inset 0 1px 0 rgba(255,255,255,.6);padding:0 6px;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important;animation:none !important}',
      '.hmx-dh-t svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}',
      '.hmx-dh-t.more{background:rgba(255,255,255,.04);color:var(--text,#d8c9d3);border-color:rgba(241,212,140,.45);box-shadow:none}.hmx-dh-t.more.on{color:#f1d48c;border-color:#f1d48c}',
      '.hmx-dh-ar{width:24px;height:24px;border-radius:50%;border:1.8px solid currentColor;display:flex;align-items:center;justify-content:center;box-sizing:border-box}',
      '.hmx-dh-ar:after{content:"";width:6px;height:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin-top:-3px}',
      '.hmx-dh-t.on .hmx-dh-ar:after{transform:rotate(-135deg);margin-top:3px}',
      '.hmx-dh-dr{display:none;max-width:560px;margin:0 auto 16px !important;text-align:left}.hmx-dh-dr.open{display:block}.hmx-dh-dr .hmcn-db{display:block !important}',
      '@media(min-width:900px){.hmx-dh-t{height:68px;flex-direction:row;font-size:14.5px;gap:10px}}',
      '.hmx-tg-ov{position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:18px}',
      '.hmx-tg-pop{width:100%;max-width:440px;max-height:92vh;overflow:auto;border-radius:22px;border:1px solid rgba(241,212,140,.4);background:linear-gradient(180deg,#22161c,#120c10);padding:22px 20px;color:#eee;font:400 13.5px/1.55 Inter,system-ui,sans-serif;text-align:left}',
      '.hmx-tg-pop h3{font:700 19px/1.25 Inter,system-ui,sans-serif;margin:0 0 8px;display:flex;align-items:center;gap:10px;color:#fff}',
      '.hmx-tg-pop h3 i{width:36px;height:36px;border-radius:50%;background:#2aa1da;display:flex;align-items:center;justify-content:center;flex:0 0 36px}',
      '.hmx-tg-pop h3 i svg{width:18px;height:18px;fill:#fff}',
      '.hmx-tg-pop p{color:#b9a9b4;margin:0 0 14px}',
      '.hmx-tg-pop label{display:block;font:700 12px Inter,system-ui,sans-serif;color:#d8c9d3;margin-bottom:6px}',
      '.hmx-tg-pop input{width:100%;box-sizing:border-box;border-radius:14px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);padding:13px 14px;color:#fff;font:400 16px Inter,system-ui,sans-serif;margin-bottom:8px;outline:none}',
      '.hmx-tg-msg{font:600 12px/1.4 Inter,system-ui,sans-serif;margin-bottom:14px;min-height:16px}',
      '.hmx-tg-pop ol{margin:0 0 16px;padding-left:18px;color:#b9a9b4}.hmx-tg-pop li{margin:3px 0}',
      '.hmx-tg-row{display:flex;gap:10px}.hmx-tg-row.col{flex-direction:column-reverse}',
      '.hmx-tg-row button{flex:1;min-height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px 14px;font:700 14px/1.25 Inter,system-ui,sans-serif;cursor:pointer;border:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-tg-pr{background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c}.hmx-tg-gh{background:none;border:1px solid rgba(255,255,255,.2) !important;color:#d8c9d3}',
      '.hmx-tg-age{display:inline-block;font:800 11px Inter,system-ui,sans-serif;color:#ff8fb3;border:1px solid rgba(255,92,138,.5);border-radius:8px;padding:3px 8px;margin-bottom:12px}',
      /* v60 — profil réorganisé */
      'html.hmx-ly #vitrine-room-body .room-subscribe-block,html.hmx-ly #vitrine-room-body > .room-chat-cta,html.hmx-ly #vitrine-room-body > #room-watch-live-btn{display:none !important}',
      'html.hmx-ly #vitrine-room-body .room-intro-card{margin-top:16px !important}',
      '.hmx-ly-act{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0 22px}',
      '.hmx-ly-act button{position:relative;height:78px;border-radius:18px;border:1px solid rgba(255,236,190,.55);background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 13px/1.15 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;box-shadow:0 8px 22px -10px rgba(201,161,90,.7),inset 0 1px 0 rgba(255,255,255,.6);padding:0 6px;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important;animation:none !important}',
      '.hmx-ly-act button:active{filter:brightness(.96)}',
      '.hmx-ly-act svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}',
      '.hmx-ly-lk{position:absolute;top:7px;right:8px;width:20px;height:20px;border-radius:50%;background:#1a1010;display:flex;align-items:center;justify-content:center}',
      '.hmx-ly-lk svg{width:11px !important;height:11px !important;stroke:#f1d48c !important}',
      'html.hmx-ly #vitrine-room .room-tabs{display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;grid-template-columns:none !important;width:100% !important;gap:0 !important;overflow:visible !important;border-top:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12);margin:0 0 18px !important;padding:0 !important}',
      'html.hmx-ly #vitrine-room .room-tabs .my-tab-btn{flex:1 1 0 !important;min-width:0 !important;width:auto !important;height:auto !important;margin:0 !important;background:none !important;border:0 !important;border-bottom:2px solid transparent !important;border-radius:0 !important;box-shadow:none !important;padding:12px 2px 10px !important;color:#9a8b94 !important;font-size:0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:flex-start !important;gap:0 !important;position:relative;overflow:visible !important;transform:none !important;transition:none !important;animation:none !important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html.hmx-ly #vitrine-room .room-tabs .my-tab-btn > :not(.hmx-ly-t){display:none !important}',
      'html.hmx-ly #vitrine-room .room-tabs #room-tab-btn-tipmenu,html.hmx-ly #vitrine-room .room-tabs #room-tab-btn-pvt{display:none !important}',
      '.hmx-ly-more{flex:1 1 0;min-width:0;background:none;border:0;border-bottom:2px solid transparent;padding:12px 2px 10px;color:#9a8b94;font:600 11px/1.2 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-ly-more.on{color:#f1d48c;border-bottom-color:#f1d48c}',
      '.hmx-ly-more i{width:22px;height:22px;border-radius:50%;border:1.8px solid currentColor;display:flex;align-items:center;justify-content:center;box-sizing:border-box}',
      '.hmx-ly-more i:after{content:"";width:6px;height:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin-top:-3px}',
      '.hmx-ly-more.on i:after{transform:rotate(-135deg);margin-top:3px}',
      '.hmx-ly-dr{display:none;margin:-6px 0 20px !important}.hmx-ly-dr.open{display:block}',
      '.hmx-ly-dr .hmcn-db{display:block !important}',
      '.hmx-ly-it{display:flex;align-items:center;gap:12px;padding:12px;color:#d8c9d3;font:600 14px/1.3 Inter,system-ui,sans-serif}',
      '.hmx-ly-it+.hmx-ly-it{border-top:1px solid rgba(214,169,78,.12)}',
      '.hmx-ly-it > svg{width:22px;height:22px;fill:none;stroke:#f1d48c;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:0 0 22px}',
      '.hmx-ly-it small{display:block;font:500 11.5px/1.3 Inter,system-ui,sans-serif;color:#8f8089;margin-top:2px}',
      '.hmx-ly-soon{margin-left:auto;font:700 10px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#f1d48c;border:1px solid rgba(241,212,140,.45);border-radius:20px;padding:5px 9px;display:flex;align-items:center;gap:5px;white-space:nowrap}',
      '.hmx-ly-soon svg{width:10px;height:10px;fill:none;stroke:#f1d48c;stroke-width:2.6}',
      '@media(min-width:900px){.hmx-ly-more{font-size:13px;padding:14px 4px 12px}}',
      'html.hmx-ly #vitrine-room .room-tabs .my-tab-btn.active{color:#f1d48c !important;border-bottom-color:#f1d48c !important}',
      '.hmx-ly-t{display:flex;flex-direction:column;align-items:center;gap:6px;font:600 11px/1.2 Inter,system-ui,sans-serif;text-align:center;position:relative}',
      '.hmx-ly-t > svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-ly-t .hmx-ly-lk{top:-4px;right:calc(50% - 20px);width:14px;height:14px;box-shadow:0 0 0 1px rgba(241,212,140,.5)}',
      '.hmx-ly-t .hmx-ly-lk svg{width:8px !important;height:8px !important;stroke-width:2.6}',
      '@media(min-width:900px){.hmx-ly-act button{height:64px;flex-direction:row;font-size:15px;gap:10px}.hmx-ly-t{font-size:13px}html.hmx-ly #vitrine-room .room-tabs .my-tab-btn{padding:14px 4px 12px !important}}',
      /* v59 — Fil d'actualité (profil) */
      '#room-tab-panel-gallery.hmx-fv-on > :not(.hmx-fv){display:none !important}',
      '.hmx-fv{padding:6px 0 26px}',
      '.hmx-fv-sec{font:700 13px/1 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--text,#eee);opacity:.85;margin:6px 0 12px}',
      '.hmx-fv-reels{display:flex;gap:14px;overflow-x:auto;padding:6px 4px 10px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
      '.hmx-fv-reels::-webkit-scrollbar{display:none}',
      '.hmx-fv-reel{flex:0 0 auto;width:70px;text-align:center;font:500 11px/1.2 Inter,system-ui,sans-serif;color:var(--text-muted,#cbb);background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '.hmx-fv-reel i{display:block;position:relative;overflow:hidden;width:64px;height:64px;border-radius:50%;margin:5px auto 7px;background:#2a1a22;box-shadow:0 0 0 3px var(--bg,#141014),0 0 0 5.5px #ff5c8a}',
      '.hmx-fv-reel i video,.hmx-fv-reel i img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}',
      '.hmx-fv-tabs{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(255,255,255,.12);margin:14px 0 4px}',
      '.hmx-fv-tabs button{background:none;border:0;border-top:2px solid transparent;margin-top:-1px;padding:13px 0;color:var(--text-muted,#8f8089);font:700 13px/1 Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;text-transform:uppercase;letter-spacing:.08em;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-fv-tabs svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-fv-tabs button.on{color:var(--text,#fff);border-top-color:var(--text,#fff)}',
      '.hmx-fv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}',
      '.hmx-fv-cell{position:relative;overflow:hidden;background:#2a1a22;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '.hmx-fv-grid.t .hmx-fv-cell{aspect-ratio:9/16}.hmx-fv-grid.p .hmx-fv-cell{aspect-ratio:1}',
      '.hmx-fv-cell video,.hmx-fv-cell img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}',
      '.hmx-fv-cell .pl{position:absolute;right:8px;top:7px;width:16px;height:16px;fill:#fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}',
      '.hmx-fv-ph{display:flex;align-items:center;justify-content:center;background:#16121a;color:#3a3340;cursor:default;pointer-events:none}.hmx-fv-grid.t .hmx-fv-ph,.hmx-fv-grid.p .hmx-fv-ph{aspect-ratio:1}.hmx-fv-ph svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.hmx-fv-grid.t .hmx-fv-ph svg{fill:currentColor;stroke:none}.hmx-fv-soon{margin:0;padding:16px 8px 0}',
      '.hmx-fv-empty{grid-column:1/-1;text-align:center;padding:30px 10px;color:var(--text-muted,#a99);font:500 13px/1.5 Inter,system-ui,sans-serif}',
      '@media(min-width:900px){.hmx-fv-grid{gap:6px}.hmx-fv-cell{border-radius:6px}}',
      '.hmcn-col-badge{display:flex !important;align-items:center;gap:8px;margin-top:6px;width:max-content;max-width:100%;padding:4px 10px 4px 4px;border-radius:10px;background:rgba(10,4,14,.6);border:1px solid rgba(232,190,150,.45);font:700 10.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#f1d48c;white-space:normal}',
      '.hmcn-col-badge img{height:24px;width:auto;flex:0 0 auto}',
      '#hmcn-pop .hmcn-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border:0;background:none;color:rgba(255,255,255,.55);font-size:22px;line-height:1;cursor:pointer}',
      /* v69 — salon mobile compact + profil cadre noir et or. RÈGLE D'OR : changer uniquement ce qui est demandé. Débloquer le profil : SW.profilCadre.bloque = false */
      '@media(max-width:899px){#hmx-lounge .lg-first{display:grid !important;grid-template-columns:36px 1fr;column-gap:10px;align-items:center;text-align:left !important;max-width:none !important;margin:auto 4px !important;padding:10px 12px !important}',
      '#hmx-lounge .lg-first i{grid-row:1/3;width:36px !important;height:36px !important;margin:0 !important}#hmx-lounge .lg-first i .lg-ic{width:17px !important;height:17px !important}',
      '#hmx-lounge .lg-first b{font-size:13.5px !important;margin:0 0 2px !important}#hmx-lounge .lg-first span{font-size:11.5px !important;line-height:1.35 !important}',
      '#hmx-lounge .lg-lock{font-size:12px !important;line-height:1.35 !important;padding-top:4px !important}#hmx-lounge .lg-lock button{height:44px !important;margin-top:8px !important}}',
      'html.hmx-pfc #room-tab-panel-profile{position:relative;overflow:hidden;border-radius:24px;padding:22px 20px 24px !important;border:1px solid rgba(201,161,90,.65);background:#141016 !important;color:#f3ece6;margin-top:14px}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative-cover{position:relative;border-radius:20px;overflow:hidden;margin:0 0 16px !important;border:1px solid rgba(201,161,90,.35)}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative-cover img,html.hmx-pfc #room-tab-panel-profile .bio-narrative-cover video{display:block;width:100%;max-height:380px;object-fit:cover}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative-cover.hmx-pfc-ph{height:min(44vh,380px);background:radial-gradient(120% 70% at 50% 22%,rgba(255,92,150,.38),rgba(120,16,52,.35) 45%,rgba(20,8,14,.95) 80%)}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative-title{color:#d9bf86 !important;text-align:center;text-transform:uppercase;letter-spacing:.06em;font-size:26px !important;margin:4px 0 16px !important}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative > p{display:grid !important;grid-template-columns:30px 1fr;column-gap:10px;align-items:start;margin:0 !important;padding:16px 0 !important}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative > p > svg{width:24px !important;height:24px !important;margin-top:3px;color:#d9bf86;stroke:#d9bf86}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative > p > span{color:#f3ece6 !important;font-size:15.5px !important;line-height:1.55 !important}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative b{display:block;color:#d9bf86 !important;font:800 21px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.03em;text-transform:uppercase;margin:0 0 8px !important;font-style:normal !important}',
      'html.hmx-pfc #room-tab-panel-profile .bio-narrative-divider{background:rgba(201,161,90,.4) !important;border-color:rgba(201,161,90,.4) !important;height:1px}',
      'html.hmx-pfc #room-tab-panel-profile .bio-desire-pct-block{padding-top:16px}',
      'html.hmx-pfc #room-tab-panel-profile .bio-desire-pct-block > p{color:#d9bf86 !important;font:800 21px/1.2 Inter,system-ui,sans-serif !important;text-transform:uppercase;letter-spacing:.03em;margin:0 0 12px !important}',
      'html.hmx-pfc #room-tab-panel-profile .bio-desire-pct-row span:first-child{color:#f3ece6 !important}html.hmx-pfc #room-tab-panel-profile .bio-desire-pct-row span:last-child{color:#d9bf86 !important}',
      '@media(min-width:900px){html.hmx-pfc #room-tab-panel-profile{padding:30px 40px !important}html.hmx-pfc #room-tab-panel-profile .bio-narrative-title{font-size:32px !important}}',
      /* v68 carte « Sois le premier » réduite — RÈGLE D'OR : changer uniquement ce qui est demandé */
      '.lg-first{max-width:300px !important;padding:12px 14px !important;border-radius:18px !important}',
      '.lg-first i{width:40px !important;height:40px !important;margin:0 auto 6px !important}.lg-first i .lg-ic{width:20px !important;height:20px !important}',
      '.lg-first b{font-size:15px !important;line-height:1.25 !important;margin-bottom:4px !important}.lg-first span{font-size:12px !important;line-height:1.4 !important;display:block}',
      /* v67 accueil épuré — RÈGLE D'OR : changer uniquement ce qui est demandé. Débloquer : SW.accueilEpure.bloque = false */
      'html.hmx-acc #t-vitrine-title,html.hmx-acc #t-vitrine-body{display:none !important}',
      'html.hmx-acc .hm-reels-title{margin-left:6px}',
      '@media(min-width:900px){html.hmx-acc .hero.hmx-acc-h{min-height:0 !important;padding:34px 0 30px !important;margin:0 auto !important;text-align:center !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;border-bottom:1px solid rgba(212,175,110,.18)}',
      'html.hmx-acc .hero.hmx-acc-h .eyebrow{justify-content:center !important;margin:0 0 22px !important}',
      'html.hmx-acc .hero.hmx-acc-h .vitrine-hero-actions{justify-content:center !important;margin:0 !important}',
      'html.hmx-acc .creator-carousel-section.hmx-acc-sep{border-top:1px solid rgba(212,175,110,.18) !important;padding-top:26px !important;margin-top:10px !important}}',
      /* v70 — salon des fans : tiroir créatrice, onglets à icônes, annonce sans chevauchement, colonne sur ordi. RÈGLE D'OR : changer uniquement ce qui est demandé. Débloquer : SW.salonTiroir.bloque = false */
      'html.hmx-sl70 .lg-dr{display:none}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-dr{display:flex;align-items:center;justify-content:space-between;gap:10px;width:calc(100% - 24px);max-width:1076px;box-sizing:border-box;margin:0 auto 10px;height:44px;padding:0 14px;border-radius:14px;border:1px solid rgba(201,161,90,.6);background:none;color:inherit;font:700 12.5px Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-dr span{display:flex;align-items:center;gap:8px;min-width:0}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-dr svg{width:18px;height:18px;flex:0 0 18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-top.dr-open .lg-dr{background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;border-color:transparent}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-top.dr-open .lg-dr .lg-chev{transform:rotate(180deg)}',
      'html.hmx-sl70 #hmx-lounge .lg-sw{display:grid !important;grid-template-columns:1fr 1fr;gap:0;padding:0 14px;margin:0 auto 6px;max-width:1100px;box-sizing:border-box;border-top:1px solid rgba(201,161,90,.28);border-bottom:1px solid rgba(201,161,90,.28)}',
      'html.hmx-sl70 #hmx-lounge .lg-sw button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;height:auto;padding:10px 0 9px;border:0;border-radius:0;background:none !important;color:inherit;opacity:.55;font:600 13px/1.2 Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      'html.hmx-sl70 #hmx-lounge .lg-sw button svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-sl70 #hmx-lounge .lg-sw button.on{opacity:1;color:#a8782c}html.hmx-sl70 #hmx-lounge.lg-th-b .lg-sw button.on{color:#e6c98a}',
      'html.hmx-sl70 #hmx-lounge .lg-sw button.on:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:2px;background:#d9b46a}',
      'html.hmx-sl70 #hmx-lounge .lg-top.sw-r .lg-sec-c,html.hmx-sl70 #hmx-lounge .lg-top.sw-r .lg-cat,html.hmx-sl70 #hmx-lounge .lg-top.sw-c .lg-sec-r,html.hmx-sl70 #hmx-lounge .lg-top.sw-c .lg-reels{display:none !important}',
      'html.hmx-sl70 #hmx-lounge .lg-sec{font-size:0;justify-content:flex-end;padding-top:2px;padding-bottom:4px}html.hmx-sl70 #hmx-lounge .lg-sec:not(:has(.lg-add)){display:none}',
      'html.hmx-sl70 #hmx-lounge.lg-cr .lg-top:not(.dr-open) .lg-sw,html.hmx-sl70 #hmx-lounge.lg-cr .lg-top:not(.dr-open) .lg-sec,html.hmx-sl70 #hmx-lounge.lg-cr .lg-top:not(.dr-open) .lg-reels,html.hmx-sl70 #hmx-lounge.lg-cr .lg-top:not(.dr-open) .lg-cat{display:none !important}',
      'html.hmx-sl70 .lg-pin.lg-pin-cr{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;align-items:center}',
      'html.hmx-sl70 .lg-pin.lg-pin-cr em{grid-column:1;grid-row:1;margin:0;min-width:0}',
      'html.hmx-sl70 .lg-pin.lg-pin-cr .lg-pin-ed{position:static;grid-column:2;grid-row:1;white-space:nowrap}',
      'html.hmx-sl70 .lg-pin.lg-pin-cr .lg-pin-tx{grid-column:1/-1;grid-row:2;margin-top:6px}',
      'html.hmx-sl70 .lg-rph .d2{right:12px;top:14px;bottom:auto}',
      'html.hmx-sl70 .lg-col{display:contents}html.hmx-sl70 #hmx-lounge .lg-col > *{position:relative;z-index:1}',
      '@media(min-width:900px){html.hmx-sl70 #hmx-lounge{align-items:center}html.hmx-sl70 #hmx-lounge .lg-col{display:flex;flex-direction:column;position:relative;z-index:1;width:600px;max-width:100%;height:100%;min-height:0;border-left:1px solid rgba(201,161,90,.35);border-right:1px solid rgba(201,161,90,.35);box-shadow:0 0 60px -20px rgba(80,20,40,.35)}html.hmx-sl70 #hmx-lounge.lg-th-a .lg-col{background:linear-gradient(180deg,#fdf9f3 0%,#f7eee2 55%,#efe1d0 100%)}html.hmx-sl70 #hmx-lounge.lg-th-b .lg-col{background:linear-gradient(180deg,#4a1820 0%,#6a2631 50%,#3a1117 100%)}html.hmx-sl70 #hmx-lounge.lg-th-a{background:#efe4d6}html.hmx-sl70 #hmx-lounge.lg-th-b{background:#1a0a0e}html.hmx-sl70 #hmx-lounge:before{display:none}html.hmx-sl70 #hmx-lounge .lg-ph{flex-basis:110px}html.hmx-sl70 #hmx-lounge .lg-phi{width:110px;height:110px}}',
      /* v70 — Dashboard : menu « Comments » et ancienne liste « Comments received » cachés (pas supprimés). Débloquer : SW.sansComments.bloque = false */
      'html.hmx-nocm #my-tab-btn-comments{display:none !important}',
      'html.hmx-nocm #my-tab-panel-comments > *:not(#hmx-lg-dash){display:none !important}',
      'html.hmx-nocm #hmx-lg-dash{border-bottom:0;padding-bottom:0}',
      '@media(min-width:900px){html.hmx-nocm #hmx-lg-dash{max-width:600px;margin-left:auto;margin-right:auto}}',
      /* v71 — profil façon Instagram (ordi + mobile). RÈGLE D'OR : changer uniquement ce qui est demandé. Débloquer : SW.profilInsta.bloque = false */
      'html.hmx-ig #vitrine-room-body > .vitrine-cover,html.hmx-ig #vitrine-room-body > h3,html.hmx-ig #vitrine-room-body > .meta,html.hmx-ig #vitrine-room-body > .room-support-block,html.hmx-ig #vitrine-room-body > .room-intro-card,html.hmx-ig #vitrine-room-body > .hmx-ly-act{display:none !important}',
      'html.hmx-ig #vitrine-room .fullpage-header #t-vitrine-room-close-label{display:none !important}',
      '.hmx-ig-tt{flex:1;min-width:0;display:flex;align-items:center;gap:8px;font:700 17px/1.2 Inter,system-ui,sans-serif;color:#f3ece6}.hmx-ig-tt > span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-ig-vf{flex:0 0 auto;display:inline-flex;align-items:center;gap:4px;font:600 10.5px/1 Inter,system-ui,sans-serif;color:#d9bf86;border:1px solid rgba(217,191,134,.5);border-radius:20px;padding:4px 8px;white-space:nowrap}.hmx-ig-vf svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2}',
      '.hmx-ig{color:#f3ece6;font-family:Inter,system-ui,sans-serif;padding:6px 0 0}',
      '.hmx-ig-hd{display:grid;grid-template-columns:96px minmax(0,1fr);gap:18px;align-items:center;padding:12px 0 6px}',
      '.hmx-ig-av{width:96px;height:96px;border-radius:50%;padding:3px;background:conic-gradient(from 200deg,#f3dca0,#c9a15a,#e0457b,#f3dca0);border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;box-sizing:border-box}',
      '.hmx-ig-av i{display:flex;width:100%;height:100%;border-radius:50%;border:3px solid #0f0c10;overflow:hidden;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 35%,#7a2f4a,#2a0f19);font:700 30px Georgia,serif;color:#f3dca0;font-style:normal;box-sizing:border-box}',
      '.hmx-ig-av i img,.hmx-ig-av i video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}',
      '.hmx-ig-nm{display:flex;align-items:center;gap:8px;font:600 15px/1.25 Inter,system-ui,sans-serif;margin:0 0 8px;min-width:0}.hmx-ig-nm > span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      'html.hmx-ig #vitrine-room .hmx-ig-nm .room-fav-btn{flex:0 0 30px;width:30px !important;min-width:30px;height:30px !important;padding:0 !important;margin:0 !important;border-radius:50%}',
      '.hmx-ig-st{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;column-gap:24px}',
      '.hmx-ig-st div{font:700 17px/1.15 Inter,system-ui,sans-serif}.hmx-ig-st span{display:block;font:400 13px/1.3 Inter,system-ui,sans-serif;color:#b9adb3}',
      '.hmx-ig-bio{padding:6px 0 0;font:400 14px/1.45 Inter,system-ui,sans-serif}.hmx-ig-cat{color:#9e9298;font-size:13.5px;margin-bottom:2px}',
      '.hmx-ig-bt{white-space:pre-line;word-break:break-word}.hmx-ig-bio:not(.open) .hmx-ig-bt{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
      '.hmx-ig-bm{background:none;border:0;padding:2px 0 0;color:#9e9298;font:500 14px Inter,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '.hmx-ig-ch{display:flex;flex-wrap:wrap;gap:8px;padding:12px 0 0}',
      '.hmx-ig-ch button{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:18px;border:1px solid #3a3036;background:none;color:#f3ece6;font:600 13px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-ig-ch button.gold{border-color:rgba(217,191,134,.7);color:#d9bf86}',
      '.hmx-ig svg.ic{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:0 0 16px}.hmx-ig-ch svg.ic{stroke:#d9bf86}',
      '.hmx-ig-bn{display:grid;grid-template-columns:1fr 1fr 44px;gap:8px;padding:14px 0 0}',
      '.hmx-ig-bn button{height:40px;border-radius:10px;border:0;background:#251e22;color:#f3ece6;display:flex;align-items:center;justify-content:center;gap:7px;font:600 14px Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;padding:0 8px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-ig-bn button.f{background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c}.hmx-ig-bn button.f.on{background:#251e22;color:#d9bf86}',
      '.hmx-ig-bn button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:0 0 18px}.hmx-ig-bn button.lk.on svg{fill:#e0457b;stroke:#e0457b}',
      '.hmx-ig-hl{display:flex;gap:16px;padding:18px 0 12px;overflow-x:auto;scrollbar-width:none}.hmx-ig-hl::-webkit-scrollbar{display:none}',
      '.hmx-ig-hl button{flex:0 0 70px;width:70px;background:none;border:0;padding:0;color:#d8ccd2;font:500 12px/1.2 Inter,system-ui,sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      '.hmx-ig-hl i{display:flex;width:66px;height:66px;margin:0 auto 6px;border-radius:50%;border:1.5px solid #3a3036;padding:3px;box-sizing:border-box}',
      '.hmx-ig-hl i b{display:flex;width:100%;height:100%;border-radius:50%;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,rgba(214,40,107,.55),rgba(60,12,28,.95) 75%)}',
      '.hmx-ig-hl i b svg{width:22px;height:22px;fill:none;stroke:#f3dca0;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ig.hmx-pfc #room-tab-panel-profile{padding:0 !important;border:0 !important;background:none !important;border-radius:0 !important;margin-top:0 !important;overflow:visible !important}',
      '#room-tab-panel-profile.hmx-ab-on > :not(.hmx-ab){display:none !important}',
      '.hmx-ab{display:grid;grid-template-columns:1fr;gap:14px;padding:2px 0 24px;color:#f3ece6;font-family:Inter,system-ui,sans-serif}',
      '.hmx-ab-ph,.hmx-ab-cd{height:300px;box-sizing:border-box;border-radius:16px;border:1px solid #2a2328;overflow:hidden}',
      '.hmx-ab-ph{position:relative;background:radial-gradient(120% 80% at 50% 20%,rgba(255,92,150,.3),rgba(40,10,20,.95) 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0}',
      '.hmx-ab-ph img,.hmx-ab-ph video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-ab-ph i{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center}.hmx-ab-ph i svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.8}',
      '.hmx-ab-ph span{font:600 12.5px Inter,system-ui,sans-serif;color:#f3dca0}',
      '.hmx-ab-cd{background:#151116;display:flex;flex-direction:column;padding:14px 14px 0}',
      '.hmx-ab-cd.open{height:auto}',
      '.hmx-ab-cd h4{margin:0 0 4px !important;font:600 15px/1.3 Inter,system-ui,sans-serif !important;color:#f3ece6 !important;text-transform:none !important;letter-spacing:0 !important}',
      '.hmx-ab-cb{flex:1 1 auto;min-height:0;overflow:hidden;position:relative}',
      '.hmx-ab-cd.ovf:not(.open) .hmx-ab-cb:after{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;background:linear-gradient(rgba(21,17,22,0),#151116);pointer-events:none}',
      '.hmx-ab-mb{display:none;justify-content:flex-end;padding:8px 0 12px;flex:0 0 auto}.hmx-ab-cd.ovf .hmx-ab-mb,.hmx-ab-cd.open .hmx-ab-mb{display:flex}',
      '.hmx-ab-cd:not(.ovf):not(.open){padding-bottom:12px}',
      '.hmx-ab-mb button{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 14px;border-radius:16px;border:1px solid rgba(217,191,134,.6);background:none;color:#d9bf86;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transform:none !important;transition:none !important}',
      '.hmx-ab-mb svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2}',
      '.hmx-ab-rw{display:flex;gap:12px;padding:11px 0;border-bottom:1px solid #231d21}.hmx-ab-rw:last-child{border-bottom:0}',
      '.hmx-ab-rw > svg{width:20px;height:20px;flex:0 0 20px;fill:none;stroke:#b9adb3;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}',
      '.hmx-ab-rw > div{min-width:0;flex:1}.hmx-ab-k{font:400 12.5px/1.3 Inter,system-ui,sans-serif;color:#9e9298;margin-bottom:3px}.hmx-ab-v{font:400 14.5px/1.45 Inter,system-ui,sans-serif;color:#f3ece6;word-break:break-word}',
      '.hmx-ab-tg{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.hmx-ab-tg span{font:500 13px/1.2 Inter,system-ui,sans-serif;padding:5px 11px;border-radius:14px;background:#221b20;border:1px solid #2f272c;max-width:100%;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-ab-pc{display:flex;justify-content:space-between;gap:10px;font:400 14px/1.5 Inter,system-ui,sans-serif}.hmx-ab-pc b{color:#d9bf86;font-weight:600}',
      '@media(min-width:900px){html.hmx-ig #vitrine-room-body{padding-left:max(16px,calc(50% - 380px)) !important;padding-right:max(16px,calc(50% - 380px)) !important}',
      '.hmx-ig-hd{grid-template-columns:150px minmax(0,1fr);gap:40px;padding:22px 0 10px}.hmx-ig-av{width:150px;height:150px}.hmx-ig-av i{font-size:46px}',
      '.hmx-ig-nm{font-size:18px;margin-bottom:12px}.hmx-ig-st{column-gap:36px}.hmx-ig-st div{font-size:18px}',
      '.hmx-ig-bn{grid-template-columns:200px 200px 44px;justify-content:start}',
      '.hmx-ab{grid-template-columns:1fr 1fr;gap:18px;align-items:start}.hmx-ab-ph,.hmx-ab-cd{height:340px}.hmx-ab-cd.open{height:auto}}',
      /* v73 — Paid gallery du dashboard cachée. Débloquer : SW.sansPayant.bloque = false */
      'html.hmx-np .hmx-np-hide{display:none !important}',
      /* v74 — menus allégés (caché, pas supprimé). Débloquer : SW.menuAllege.bloque = false */
      'html.hmx-m74 #my-tab-btn-tickets,html.hmx-m74 #my-tab-btn-amicable,html.hmx-m74 #my-tab-btn-tipmenu,html.hmx-m74 #my-tab-btn-games,html.hmx-m74 #my-tab-btn-privateshow,html.hmx-m74 #my-tab-btn-ca{display:none !important}',
      'html.hmx-m74 .hmcn-drawer.hmx-m74-empty{display:none !important}',
      /* v81s — Members, Rules, Tools cachés (caché, pas supprimé) ; Coach : titre gardé dans le menu, contenu de la page masqué. Débloquer : SW.menuAllege2.bloque = false */
      'html.hmx-m81s #my-tab-btn-members,html.hmx-m81s #my-tab-btn-rules,html.hmx-m81s #my-tab-btn-tools{display:none !important}',
      'html.hmx-m81s #my-tab-panel-coach > *{display:none !important}',
      /* v75 — vignette de l'accueil façon publication Instagram. Débloquer : SW.vignettePost.bloque = false */
      'html.hmx-vp-on #vitrine-grid-row1 .model-card.hmx-vp{display:flex !important;flex-direction:column !important;padding:0 !important;border-radius:18px !important;overflow:hidden !important;background:#120c14 !important;border:1px solid #2e2230 !important}',
      'html.hmx-vp-on .hmx-vp > .model-body > .name-row,html.hmx-vp-on .hmx-vp > .model-body > .meta,html.hmx-vp-on .hmx-vp > .model-photo > .status{display:none !important}',
      'html.hmx-vp-on #vitrine-shell #vitrine-grid-row1 .social-feed-card.hmx-vp{width:100% !important;max-width:400px !important;flex:0 0 100% !important;box-sizing:border-box !important}',
      '.hmx-vp-hd{display:flex;align-items:center;gap:10px;padding:12px 12px 10px;color:#f3ece6;font-family:Inter,system-ui,sans-serif}',
      '.hmx-vp-av{width:42px;height:42px;border-radius:50%;padding:2px;background:conic-gradient(from 200deg,#f3dca0,#c9a15a,#e0457b,#f3dca0);flex:0 0 42px;box-sizing:border-box}',
      '.hmx-vp-av i{display:flex;width:100%;height:100%;border-radius:50%;border:2px solid #120c14;overflow:hidden;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 35%,#7a2f4a,#2a0f19);font:700 16px Georgia,serif;color:#f3dca0;font-style:normal;box-sizing:border-box}.hmx-vp-av img{width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-vp-nm{flex:1;min-width:0}.hmx-vp-nm b{display:block;font:700 15px/1.25 Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-vp-nm > span{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font:400 12.5px/1.3 Inter,system-ui,sans-serif;color:#a99ba5;margin-top:3px}',
      '.hmx-vp-vf{display:inline-flex;align-items:center;gap:3px;font:600 10px/1 Inter,system-ui,sans-serif;font-style:normal;color:#d9bf86;border:1px solid rgba(217,191,134,.5);border-radius:20px;padding:3px 6px;white-space:nowrap}.hmx-vp-vf svg{width:10px;height:10px;fill:none;stroke:currentColor;stroke-width:2.2}',
      '.hmx-vp-st{flex:0 0 auto;display:flex;align-items:center;gap:6px;font:600 10.5px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;border:1px solid rgba(217,191,134,.7);border-radius:20px;padding:6px 9px;color:#f3dca0;white-space:nowrap}',
      '.hmx-vp-st i{width:7px;height:7px;border-radius:50%;background:#e0455b}.hmx-vp-st i.g{background:#3fbf6a}',
      '.hmx-vp-rp{flex:0 0 auto;display:flex}',
      'html.hmx-vp-on .hmx-vp .hmx-vp-rp .card-report-btn{width:32px !important;height:32px !important;min-width:32px;padding:0 !important;margin:0 !important;border:0 !important;background:none !important;box-shadow:none !important;color:#d8ccd2 !important;font:700 18px/1 Inter,system-ui,sans-serif !important}',
      'html.hmx-vp-on .hmx-vp > .vitrine-enter-btn{display:flex !important;align-items:center !important;justify-content:space-between !important;width:100% !important;height:50px !important;margin:0 !important;padding:0 16px !important;border:0 !important;border-radius:0 !important;background:linear-gradient(180deg,#f3dca0,#c9a15a) !important;color:#2a1a0c !important;font:700 16px Inter,system-ui,sans-serif !important;box-shadow:none !important;transform:none !important;transition:none !important;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
      'html.hmx-vp-on .hmx-vp > .vitrine-enter-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;flex:0 0 20px}',
      'html.hmx-vp-on .hmx-vp > .model-body{padding:10px 14px 14px !important;color:#f3ece6}',
      '.hmx-vp-ac{display:flex;align-items:center;gap:14px}',
      'html.hmx-vp-on .hmx-vp .hmx-vp-fv .card-fav-btn{width:34px !important;height:34px !important;min-width:34px;padding:0 !important;margin:0 !important;border:0 !important;background:none !important;box-shadow:none !important;display:flex !important;align-items:center;justify-content:center}',
      'html.hmx-vp-on .hmx-vp .hmx-vp-fv .card-fav-btn svg{width:26px !important;height:26px !important}',
      '.hmx-vp-fl{display:flex;align-items:center;gap:6px;font:600 15px Inter,system-ui,sans-serif}.hmx-vp-fl svg{width:25px;height:25px;fill:none;stroke:#f3ece6;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-vp-by{padding:6px 0 0;font:400 14px/1.4 Inter,system-ui,sans-serif;color:#d8ccd2}.hmx-vp-by b{color:#f3ece6}',
      '.hmx-vp-cp{padding:6px 0 0;font:400 14px/1.45 Inter,system-ui,sans-serif}.hmx-vp-cp .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line;word-break:break-word}.hmx-vp-cp.open .t{display:block}',
      '.hmx-vp-cp b{font-weight:700}.hmx-vp-mo{background:none;border:0;padding:2px 0 0;color:#9e9298;font:500 14px Inter,system-ui,sans-serif;cursor:pointer}',
      'html.hmx-vp-on .hmx-vp > .model-body > .tags{margin-top:10px !important}',
      /* v76 — Accueil du dashboard façon réseau social. Débloquer (revenir à l'ancien) : SW.accueilSocial.bloque = false */
      'html.hmx-as-on #my-profile-body .hmx-as-w > .home-photo-row,html.hmx-as-on #my-profile-body .hmx-as-w > h1.display,html.hmx-as-on #my-profile-body .hmx-as-w > p,html.hmx-as-on #my-profile-body > p:not(.hmx-as-rules),html.hmx-as-on #my-profile-body .popularity-hero,html.hmx-as-on #my-profile-body .hm-earn-note{display:none !important}',
      'html.hmx-as-on .hmx-as-a,html.hmx-as-on .hmx-as-b,html.hmx-as-on .hmx-as-w > .hmx-dh-row,html.hmx-as-on .hmx-as-w > .hmx-dh-dr{width:100%;max-width:470px;margin-left:auto !important;margin-right:auto !important;box-sizing:border-box;text-align:left}',
      '.hmx-as-a{padding:14px 14px 0}',
      '.hmx-as-prof{display:flex;align-items:center;gap:18px}',
      '.hmx-as-av{position:relative;width:86px;height:86px;flex:0 0 86px;border-radius:50%;padding:3px;background:linear-gradient(180deg,#ecd9a8,#b8935a)}',
      '.hmx-as-av .in{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#1c1720;border:3px solid #0b090c;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#6d6574}',
      '.hmx-as-av .in img,.hmx-as-av .in video{width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-as-av .in svg{width:36px;height:36px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-plus{position:absolute;right:-2px;bottom:-2px;width:28px;height:28px;border-radius:50%;background:#f4efe6;color:#0b090c;border:2px solid #0b090c;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
      '.hmx-as-plus svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}',
      '.hmx-as-st{flex:1;display:flex;justify-content:space-between;text-align:center;min-width:0;gap:4px}',
      '.hmx-as-st div{min-width:0}.hmx-as-st b{display:block;font:700 19px/1.2 Inter,system-ui,sans-serif;color:#f4efe6}.hmx-as-st span{display:block;font:500 12.5px/1.3 Inter,system-ui,sans-serif;color:#cfc8d6;overflow-wrap:anywhere}',
      '.hmx-as-nm{font:700 15px/1.3 Inter,system-ui,sans-serif;color:#f4efe6;margin-top:12px;overflow-wrap:anywhere}',
      '.hmx-as-chip{display:inline-flex;align-items:center;gap:6px;background:#17131a;border:1px solid #3a3340;border-radius:999px;padding:4px 10px;font:500 12px/1.3 Inter,system-ui,sans-serif;color:#d9c9a3;margin-top:6px}',
      '.hmx-as-chip svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-bio{display:block;background:none;border:0;padding:0;margin:8px 0 0;color:#d8b970;font:500 14px/1.45 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}',
      '.hmx-as-biot{margin:8px 0 0;color:#e7e0d3;font:400 13.5px/1.5 Inter,system-ui,sans-serif;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
      'html.hmx-as-on .hmx-as-w > .hmx-dh-row{display:grid;grid-template-columns:1fr 1.3fr 50px;gap:8px;max-width:470px;padding:0 14px;margin:14px auto 0 !important}',
      'html.hmx-as-on .hmx-dh-t{height:auto;min-height:46px;border-radius:12px;flex-direction:row;padding:11px 10px;font-size:13.5px;line-height:1.2;gap:0}',
      'html.hmx-as-on .hmx-dh-t svg{display:none}',
      'html.hmx-as-on .hmx-dh-t.more span{display:none}',
      'html.hmx-as-on .hmx-as-w > .hmx-dh-dr{max-width:470px;padding:0 14px;margin:12px auto 0 !important}',
      '.hmx-as-b{padding:0 14px 22px}',
      '.hmx-as-dash{display:flex;align-items:center;gap:12px;margin-top:14px;background:#17131a;border:1px solid #2a2430;border-radius:14px;padding:12px 14px;cursor:pointer;width:100%;box-sizing:border-box;text-align:left;color:#f4efe6}',
      '.hmx-as-dash>svg{width:24px;height:24px;flex:0 0 24px;fill:none;stroke:#d8b970;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-dash .tx{flex:1;min-width:0}.hmx-as-dash b{display:block;font:700 15px/1.3 Inter,system-ui,sans-serif}.hmx-as-dash small{display:block;font:400 13px/1.4 Inter,system-ui,sans-serif;color:#9b93a3}',
      '.hmx-as-dash .ch{width:18px;height:18px;flex:0 0 18px;fill:none;stroke:#7e7686;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}',
      '.hmx-as-dash.open .ch{transform:rotate(90deg)}',
      '.hmx-as-lv{display:none;margin-top:10px}.hmx-as-lv.open{display:block}',
      /* v77 — 4e symbole Messages + mini tableau de bord (clé accueil4) */
      '.hmx-as-tabs button{position:relative}',
      '.hmx-as-tabs .bd{position:absolute;top:4px;left:calc(50% + 8px);min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:999px;background:#d8b970;color:#2a1a0c;font:700 10px/16px Inter,system-ui,sans-serif;text-align:center}',
      '.hmx-as-tabs .bd[hidden],.hmx-as-md[hidden]{display:none}',
      '.hmx-as-md{margin-top:12px;background:#17131a;border:1px solid #2a2430;border-radius:16px;padding:14px}',
      '.hmx-as-md h5{margin:0 0 10px;font:700 13px/1.2 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#d8b970}',
      '.hmx-as-md .k3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
      '.hmx-as-md .k3>div{background:#0f0c11;border:1px solid #2a2430;border-radius:12px;padding:10px 6px;text-align:center;min-width:0}',
      '.hmx-as-md .k3 b{display:block;font:700 22px/1.2 Inter,system-ui,sans-serif;color:#f4efe6}',
      '.hmx-as-md .k3 span{display:block;margin-top:2px;font:400 11.5px/1.3 Inter,system-ui,sans-serif;color:#9b93a3;overflow-wrap:anywhere}',
      '.hmx-as-cv{display:flex;align-items:center;gap:12px;width:100%;padding:12px 0;background:none;border:0;border-top:1px solid #1f1a22;color:#f4efe6;text-align:left;cursor:pointer;box-sizing:border-box}',
      '.hmx-as-cv .a{width:42px;height:42px;flex:0 0 42px;border-radius:50%;background:#241d1a;display:flex;align-items:center;justify-content:center;color:#8d8496}',
      '.hmx-as-cv .a svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-cv .tx{flex:1;min-width:0}.hmx-as-cv b{display:block;font:600 14px/1.3 Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-as-cv small{display:block;font:400 13px/1.4 Inter,system-ui,sans-serif;color:#9b93a3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-as-cv .u{min-width:20px;height:20px;padding:0 6px;box-sizing:border-box;border-radius:999px;background:#d8b970;color:#2a1a0c;font:700 11px/20px Inter,system-ui,sans-serif;text-align:center}',
      '.hmx-as-all{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:6px;padding:10px 0 0;background:none;border:0;color:#d8b970;font:600 14px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:left}',
      '.hmx-as-all svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 18px}',
      '.hmx-as-tabs{display:flex;margin-top:14px;border-bottom:1px solid #1f1a22}',
      '.hmx-as-tabs button{flex:1;display:flex;justify-content:center;align-items:center;padding:11px 0;background:none;border:0;border-bottom:2px solid transparent;color:#7e7686;cursor:pointer}',
      '.hmx-as-tabs button.on{color:#f4efe6;border-bottom-color:#d8b970}',
      '.hmx-as-tabs svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-g{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:2px}',
      '.hmx-as-g .t{position:relative;aspect-ratio:1;background:#16121a;display:flex;align-items:center;justify-content:center;color:#3a3340;overflow:hidden;cursor:pointer}',
      '.hmx-as-g .t.ph{cursor:default}',
      '.hmx-as-g .t img,.hmx-as-g .t video{width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-as-g .t svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-as-g .t.pl svg.p{position:absolute;right:6px;top:6px;width:16px;height:16px;fill:#fff;stroke:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}',
      '.hmx-as-g label.t{background:#1c1720;color:#d8b970;flex-direction:column;gap:4px;font:600 12px/1.2 Inter,system-ui,sans-serif;border:1px dashed #6b5a3a;box-sizing:border-box;text-align:center}',
      '.hmx-as-g label.t svg{width:22px;height:22px;stroke-width:2}',
      '.hmx-as-hint{text-align:center;color:#9b93a3;font:400 13px/1.5 Inter,system-ui,sans-serif;padding:14px 8px 0}',
      '.hmx-as-lg{text-align:center;padding:22px 6px 0;color:#cfc8d6;font:400 14px/1.5 Inter,system-ui,sans-serif}',
      '.hmx-as-lg .go{display:flex;align-items:center;justify-content:center;margin-top:14px;min-height:46px;border-radius:12px;border:1px solid rgba(255,236,190,.55);background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer;width:100%}',
      /* v76c : nom retiré de l'en-tête ; ancienne barre de niveau cachée ; note encadrée ; niveaux en badges */
      /* v78 — Reel principal façon réseau social noir et or (clé reelSocial). Apparence seulement. */
      'html.hmx-mrs #my-tab-panel-teaser{padding:0 14px 22px}',
      'html.hmx-mrs #my-tab-panel-teaser > p:first-of-type{background:none !important;border:1px solid #2a2430;border-radius:14px;padding:12px 14px !important;margin:6px 0 0 !important;color:#cfc8d6 !important}',
      'html.hmx-mrs #my-teaser-preview{position:relative;border-radius:20px !important;border:1px solid #3a3340 !important;background:linear-gradient(180deg,#1c1720 0%,#120e15 62%,#2a2016 100%) !important;box-shadow:0 0 0 1px rgba(216,185,112,.18),0 10px 30px rgba(0,0,0,.45)}',
      'html.hmx-mrs #my-teaser-preview video,html.hmx-mrs #my-teaser-preview img{width:100%;height:100%;object-fit:cover}',
      'html.hmx-mrs #my-tab-panel-teaser .btn-primary{background:linear-gradient(180deg,#f3dca0,#c9a15a) !important;color:#2a1a0c !important;border:1px solid rgba(255,236,190,.55) !important}',
      'html.hmx-mrs #my-tab-panel-teaser .btn-ghost{background:#17131a !important;color:#f4efe6 !important;border:1px solid #3a3340 !important}',
      'html.hmx-mrs #my-tab-panel-teaser .btn{transform:none !important;transition:none !important}',
      'html.hmx-mrs #my-tab-panel-teaser textarea,html.hmx-mrs #my-tab-panel-teaser input[type=text]{background:#17131a !important;border:1px solid #2a2430 !important;color:#f4efe6 !important}',
      'html.hmx-mrs #my-tab-panel-teaser div[style*="justify-content:space-between"]{background:#17131a !important;border:1px solid #2a2430 !important}',
      /* v79 — Messages (créatrice) façon réseau social noir et or (clé msgSocial). Apparence seulement. */
      'html.hmx-ms #my-tab-panel-messages{max-width:470px;margin-left:auto !important;margin-right:auto !important;padding:0 14px 22px}',
      'html.hmx-ms #my-tab-panel-messages > h2{font:700 20px/1.25 Inter,system-ui,sans-serif !important}',
      'html.hmx-ms #my-tab-panel-messages > p{color:#9b93a3 !important;font-size:13.5px !important;max-width:none !important}',
      'html.hmx-ms #my-messages-zone{max-width:none !important;margin-top:14px !important}',
      'html.hmx-ms #my-messages-zone .conv-list-row{background:none !important;border:0 !important;border-radius:0 !important;border-top:1px solid #1f1a22 !important;padding:14px 10px !important;margin:0 !important;gap:14px;overflow:visible !important;box-sizing:border-box;transform:none !important;transition:none !important}',
      'html.hmx-ms #my-messages-zone .conv-list-avatar{width:54px;height:54px;flex:0 0 54px;margin:0 !important;box-sizing:border-box;background:#241d1a !important;border:2px solid #d8b970 !important;box-shadow:none !important;overflow:hidden}',
      'html.hmx-ms #my-messages-zone .conv-list-name{font:600 15px/1.3 Inter,system-ui,sans-serif !important;color:#f4efe6 !important}',
      'html.hmx-ms #my-messages-zone .conv-list-preview{font:400 13.5px/1.4 Inter,system-ui,sans-serif !important;color:#9b93a3 !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-ms #my-messages-zone .conv-list-body{min-width:0;flex:1}',
      'html.hmx-ms #my-messages-zone .conv-unread-badge{background:#d8b970 !important;color:#2a1a0c !important;font:700 11px/20px Inter,system-ui,sans-serif !important;min-width:20px;height:20px;padding:0 6px;border-radius:999px;box-sizing:border-box;text-align:center}',
      /* v80 — barre profil compacte dans l'en-tête fixe (clé enteteFixe) */
      'html.hmx-cb-on #my-profile-shell > .topbar{display:grid !important;grid-template-columns:minmax(0,1fr) auto auto;align-items:center}',
      'html.hmx-cb-on #my-profile-shell > .topbar > *{min-width:0}',
      /* v81g — traits fins comme sur la maquette : sous la ligne Menu / langue, et sous la barre profil (toute la largeur de l'en-tête) */
      'html.hmx-cb-on #my-profile-shell > .topbar{border-bottom:1px solid #2a2430 !important;box-shadow:none !important}',
      'html.hmx-cb-on .hmx-cb{border-top:1px solid #2a2430 !important;margin-top:8px;padding-top:8px;padding-bottom:8px}',
      '.hmx-cb{grid-column:1/-1;order:99;display:flex;align-items:center;gap:14px;width:100%;max-width:470px;margin:0 auto;padding:6px 2px 2px;box-sizing:border-box;min-height:56px}',
      '.hmx-cb[hidden]{display:none}',
      '.hmx-cb .a{width:40px;height:40px;flex:0 0 40px;border-radius:50%;border:2px solid #d8b970;background:#241d1a;display:flex;align-items:center;justify-content:center;color:#8d8496;box-sizing:border-box;overflow:hidden}',
      '.hmx-cb .a img,.hmx-cb .a video{width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-cb .a svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-cb .s{flex:1;display:flex;justify-content:space-around;gap:8px;min-width:0}',
      '.hmx-cb .s>div{text-align:center;min-width:0}.hmx-cb .s b{display:block;font:700 16px/1.2 Inter,system-ui,sans-serif;color:#f4efe6}',
      '.hmx-cb .s span{display:block;font:400 11.5px/1.2 Inter,system-ui,sans-serif;color:#9b93a3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      /* v81 — Accueil : le grand cercle + chiffres ne défilent plus (ils sont dans la barre fixe) ; Reel principal comme la maquette 3c */
      'html.hmx-cb-on .hmx-as-a .hmx-as-prof{display:none !important}',
      'html.hmx-cb-on .hmx-as-a{padding-top:12px !important}',
      'html.hmx-mrs #my-tab-panel-teaser > hr{display:none !important}',
      '.hmx-mrs-ov{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.72));pointer-events:none;text-align:left;box-sizing:border-box}',
      '.hmx-mrs-ov b{display:block;font:700 17px/1.3 Inter,system-ui,sans-serif;color:#f4efe6;overflow-wrap:anywhere}',
      '.hmx-mrs-ov span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px;font:400 14px/1.4 Inter,system-ui,sans-serif;color:#e7e0d3;overflow-wrap:anywhere}',
      '.hmx-mrs-share{background:#17131a;border:1px solid #2a2430;border-radius:16px;padding:14px;margin-top:18px;box-sizing:border-box}',
      '.hmx-mrs-share > h3:first-child{margin-top:0 !important}',
      /* v81b — Reel principal exactement comme la maquette 3c (clé reelSocial) */
      'html.hmx-mrs #my-tab-panel-teaser{background:none !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;margin:0 auto !important;padding:6px 14px 22px !important;max-width:470px !important}',
      'html.hmx-mrs #my-tab-panel-teaser > h2,html.hmx-mrs #my-tab-panel-teaser > h3:first-of-type{display:none !important}',
      'html.hmx-mrs #my-tab-panel-teaser > p.hmx-mrs-old{display:none !important}',
      'html.hmx-mrs #my-tab-panel-teaser > .hmx-mrs-note{display:block;margin:6px 0 0;padding:12px 14px;background:#17131a;border:1px solid #2a2430;border-radius:14px;color:#cfc8d6;font:400 13.5px/1.55 Inter,system-ui,sans-serif}',
      'html.hmx-mrs #my-tab-panel-teaser #my-teaser-preview{margin-top:14px !important}',
      'html.hmx-mrs #my-tab-panel-teaser div[style*="justify-content:space-between"]{gap:14px !important;padding:12px 14px !important}',
      'html.hmx-mrs #my-tab-panel-teaser div[style*="justify-content:space-between"] > div:first-child{flex:1 1 auto;min-width:0}',
      'html.hmx-mrs #my-tab-panel-teaser div[style*="justify-content:space-between"] > button{flex:0 0 46px !important}',
      'html.hmx-mrs .hmx-mrs-share #my-teaser-share-link-note{background:none !important;border:0 !important;padding:0 !important;margin:10px 0 0 !important}',
      /* v81c — Reel principal format réseau social (maquette 3) */
      '.hmx-mrs-hero{margin-top:6px;padding:16px;border:1px solid #2a2430;border-radius:18px;background:#120f14;box-sizing:border-box}',
      '.hmx-mrs-hero .ht{display:flex;align-items:center;gap:12px;margin-bottom:12px;color:#f4efe6;font:700 21px/1.2 Inter,system-ui,sans-serif}',
      '.hmx-mrs-hero .ht svg{flex:0 0 26px;width:26px;height:26px;fill:none;stroke:#d8b970;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-mrs-hero .hp{padding:14px;border:1px solid #2a2430;border-radius:14px;color:#cfc8d6;font:400 13.5px/1.55 Inter,system-ui,sans-serif}',
      '.hmx-mrs-hero + .hmx-mrs-seg{margin-top:14px}',
      '@media(min-width:861px){html.hmx-mrs #my-tab-panel-teaser #my-teaser-preview{width:300px !important;max-width:300px !important}}',
      '.hmx-mrs-seg{display:flex;margin-top:6px;border-bottom:1px solid #1f1a22;box-sizing:border-box}',
      '.hmx-mrs-seg button{flex:1 1 0;min-width:0;display:flex;justify-content:center;align-items:center;gap:8px;padding:12px 6px;background:none;border:0;border-bottom:2px solid transparent;color:#7e7686;font:600 15px/1.2 Inter,system-ui,sans-serif;cursor:pointer;transform:none !important}',
      '.hmx-mrs-seg button.on{color:#f4efe6;border-bottom-color:#d8b970}',
      '.hmx-mrs-seg svg{flex:0 0 22px;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-mrs-seg span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-mrs #my-tab-panel-teaser #my-teaser-preview{width:min(100%,380px) !important;max-width:380px !important;aspect-ratio:9/14;margin:14px auto 0 !important}',
      '.hmx-mrs-ov{padding-right:72px !important}',
      '.hmx-mrs-rail{position:absolute;right:10px;bottom:14px;display:flex;flex-direction:column;gap:10px;pointer-events:none}',
      '.hmx-mrs-rail i{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(20,16,22,.72);border:1px solid #3a3340;opacity:.55}',
      '.hmx-mrs-rail svg{width:22px;height:22px;fill:none;stroke:#f4efe6;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-mrs-setb{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin-top:14px;padding:14px;background:#17131a;border:1px solid #2a2430;border-radius:14px;color:#f4efe6;font:700 15px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:left;box-sizing:border-box}',
      '.hmx-mrs-setb svg{width:18px;height:18px;flex:0 0 18px;fill:none;stroke:#7e7686;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}',
      '.hmx-mrs-setb.open svg{transform:rotate(90deg)}',
      '.hmx-mrs-set[hidden]{display:none}.hmx-mrs-set{margin-top:12px}',
      '.hmx-mrs-set > *:first-child{margin-top:0 !important}',
      /* v81j — Fan lounge sur une seule page ; mouvement du titre comme celui de la page */
      '@keyframes hmxTbIn{from{opacity:0;transform:translateY(16px) scale(.985)}to{opacity:1;transform:none}}',
      '.hmx-tb.hmx-tb-in{animation:hmxTbIn .35s ease both}',
      'html.hmx-pp.hmx-lg1 .lg-dta{min-height:84px !important;height:84px;resize:none}',
      'html.hmx-pp.hmx-lg1 .lg-dp{font-size:13.5px}',
      'html.hmx-pp.hmx-lg1 #my-tab-panel-comments > p{display:none}',
      'html.hmx-pp.hmx-lg1 #my-tab-panel-comments #my-comments-zone{margin-top:12px !important}',
      'html.hmx-pp.hmx-lg1 #my-comments-zone > .gallery-empty:only-child{display:none}',
      'html.hmx-pp.hmx-lg1 #my-tab-panel-comments #hmx-lg-dash .lg-dl{margin-top:16px !important}',
      /* v81p — 4 pages validées : cadres homogènes, textes en blocs, Rules sans casque, vidéo ordi en largeur (clé pagesTextes) */
      'html.hmx-p4 .hmx-mrs-hero{margin-top:6px;padding:0 !important;border:0 !important;background:none !important;border-radius:0 !important}',
      'html.hmx-p4 .hmx-mrs-hero .hp{padding:16px !important;border:1px solid #2a2430 !important;border-radius:16px !important;background:#15111a !important;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      '@media(min-width:861px){html.hmx-p4.hmx-mrs #my-tab-panel-teaser #my-teaser-preview{width:100% !important;max-width:none !important;aspect-ratio:16/9 !important;margin:14px 0 0 !important}}',
      'html.hmx-p4.hmx-mrs #my-tab-panel-teaser > hr:last-of-type{display:none !important}',
      'html.hmx-p4.hmx-mrs #my-tab-panel-teaser > h3:last-of-type{display:block !important;margin:22px 2px 10px !important;color:#d8b970 !important;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.14em;text-transform:uppercase}',
      'html.hmx-p4.hmx-mrs #my-tab-panel-teaser > p:last-of-type{max-width:none !important;margin:0 !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p4 #my-tab-panel-ideas .banner-active-card{border:0 !important;background:none !important;padding:0 !important;margin:6px 0 0 !important;max-width:none !important;box-shadow:none !important}',
      'html.hmx-p4 #my-tab-panel-ideas .banner-active-head,html.hmx-p4 #my-tab-panel-ideas .member-section-title{display:block;margin:22px 2px 10px !important;padding:0 !important;color:#d8b970 !important;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.14em !important;text-transform:uppercase !important;border:0 !important;background:none !important}',
      'html.hmx-p4 #my-tab-panel-ideas .banner-active-card .banner-active-head{margin-top:0 !important}',
      'html.hmx-p4 #my-tab-panel-ideas .banner-active-text,html.hmx-p4 #my-tab-panel-ideas .member-section-title + p{max-width:none !important;margin:0 !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p4 #my-tab-panel-ideas .member-section-title + p:has(+ ul){border-bottom:0 !important;border-radius:16px 16px 0 0 !important;padding-bottom:6px !important;font-style:italic !important;font-size:13px !important;color:#9b93a3 !important}',
      'html.hmx-p4 #my-tab-panel-ideas > ul{max-width:none !important;margin:0 !important;padding:6px 16px 16px 36px !important;border:1px solid #2a2430;border-top:0;border-radius:0 0 16px 16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p4 #my-tab-panel-ideas > ul li{margin:0 0 10px;padding:0 !important}',
      'html.hmx-p4 #my-tab-panel-ideas > ul li:last-child{margin-bottom:0}',
      'html.hmx-p4 #my-tab-panel-ideas > ul li::marker{color:#d8b970}',
      'html.hmx-p4 .hm-legal details{margin:10px 0 0 !important;border:1px solid #2a2430 !important;border-radius:16px !important;background:#15111a !important;box-sizing:border-box;overflow:hidden}',
      'html.hmx-p4 .hm-legal details > summary{display:grid !important;grid-template-columns:30px 24px minmax(0,1fr) 20px;column-gap:12px;align-items:center;padding:14px !important;min-height:64px;box-sizing:border-box;list-style:none}',
      'html.hmx-p4 .hm-legal details > summary::-webkit-details-marker{display:none}',
      'html.hmx-p4 .hm-legal summary .lg-num{grid-column:1;grid-row:1 / span 2;align-self:center;min-width:0}',
      'html.hmx-p4 .hm-legal summary > svg:not(.lg-chev){grid-column:2;grid-row:1 / span 2;align-self:center}',
      'html.hmx-p4 .hm-legal summary > span:not(.lg-num):not(.lg-zero):not(.hmcn-badge):not(.hmcn-break){grid-column:3;grid-row:1;min-width:0;color:#f4efe6;font:600 14.5px/1.35 Inter,system-ui,sans-serif}',
      'html.hmx-p4 .hm-legal summary .lg-zero,html.hmx-p4 .hm-legal summary > .hmcn-badge{grid-column:3;grid-row:2;justify-self:start;order:0;margin:8px 0 0 !important;max-width:100%}',
      'html.hmx-p4 .hm-legal summary .lg-zero{font-size:11.5px;letter-spacing:.06em;padding:5px 11px}',
      'html.hmx-p4 .hm-legal summary > .hmcn-break{display:none !important}',
      'html.hmx-p4 .hm-legal summary .lg-chev{grid-column:4;grid-row:1 / span 2;align-self:center;margin:0 !important}',
      'html.hmx-p4 .hmcn-badge.hmcn-rules{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;border:1px solid #3a3340;background:#0f0c11}',
      'html.hmx-p4 .hmcn-badge.hmcn-rules b{font:700 10.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.04em;text-transform:uppercase !important;color:#cfc8d6 !important;white-space:nowrap}',
      /* v81i — pages sans grand contour, tailles homogènes (cadre 16 px / trait #2a2430, boutons 52 px, titres de section dorés) */
      'html.hmx-pp #my-profile-body.hm-cview-section > .my-tab-panel.active{background:none !important;border:0 !important;box-shadow:none !important;border-radius:0 !important;padding:10px 14px 28px !important;max-width:470px !important;margin:0 auto !important;box-sizing:border-box}',
      'html.hmx-pp #my-profile-shell > .topbar{padding-bottom:0 !important}',
      'html.hmx-pp .lg-dh2{display:none !important}',
      'html.hmx-pp #hmx-lg-dash{margin:0;padding:0;border-bottom:0}',
      'html.hmx-pp .lg-dp{opacity:1;color:#9b93a3;font-size:14px;line-height:1.55;margin:0 2px}',
      'html.hmx-pp .lg-dl,html.hmx-pp .hmx-df-sec{display:block;margin:20px 2px 10px !important;color:#d8b970 !important;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.14em !important;text-transform:uppercase !important}',
      'html.hmx-pp .lg-dta,html.hmx-pp #my-tab-panel-content textarea,html.hmx-pp #my-tab-panel-teaser textarea{border-radius:16px !important;border:1px solid #2a2430 !important;background:#15111a !important;min-height:96px;padding:13px 14px;box-sizing:border-box;width:100%}',
      'html.hmx-pp .lg-drow{display:grid !important;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}',
      'html.hmx-pp .lg-drow button,html.hmx-pp .lg-dopen,html.hmx-pp #my-tab-panel-teaser .btn,html.hmx-pp #my-tab-panel-teaser label.btn{height:52px !important;min-height:52px !important;border-radius:16px !important;padding:0 10px !important;line-height:1.2;width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center}',
      'html.hmx-pp .lg-dopen{margin-top:12px}',
      'html.hmx-pp #my-tab-panel-teaser .hmx-mrs-share,html.hmx-pp #my-tab-panel-teaser div[style*="justify-content:space-between"]{border-radius:16px !important;border:1px solid #2a2430 !important;background:#15111a !important}',
      'html.hmx-pp .hmx-df-btns label,html.hmx-pp .hmx-df-btns button{height:52px !important;min-height:52px !important;border-radius:16px !important}',
      /* v81f — pas de tiroir, onglet Archive, barre titre */
      '.hmx-mrs-note{display:none !important}',
      'html.hmx-tb-on .hmx-mrs-hero .ht{display:none}',
      '.hmx-mrs-hero .hp{display:grid}.hmx-mrs-hero .hp[hidden]{display:none}.hmx-mrs-hero .hp-m,.hmx-mrs-hero .hp-a{grid-area:1/1}.hmx-mrs-hero .hp-a{visibility:hidden}.hmx-mrs-ta .hmx-mrs-hero .hp-m{visibility:hidden}.hmx-mrs-ta .hmx-mrs-hero .hp-a{visibility:visible}',
      '.hmx-mrs-arch{display:none}',
      'html.hmx-mrs body #my-tab-panel-teaser.hmx-mrs-ta > *:not(.hmx-mrs-hero):not(.hmx-mrs-seg):not(.hmx-mrs-arch){display:none !important}',
      '#my-tab-panel-teaser.hmx-mrs-ta > .hmx-mrs-arch{display:block}',
      '.hmx-ar-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}',
      '.hmx-ar-chip{padding:8px 14px;border:1px solid #2a2430;border-radius:999px;background:none;color:#9b93a3;font:600 13.5px/1.2 Inter,system-ui,sans-serif;cursor:pointer;transform:none !important}',
      '.hmx-ar-chip.on{background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;border-color:transparent}',
      '.hmx-ar-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:12px}',
      '.hmx-ar-c{position:relative;aspect-ratio:1;padding:0;border:0;background:#16121a;overflow:hidden;cursor:pointer;transform:none !important}',
      '.hmx-ar-c img,.hmx-ar-c video{width:100%;height:100%;object-fit:cover;display:block}',
      '.hmx-ar-c i{position:absolute;right:6px;top:6px;width:24px;height:24px;border-radius:50%;background:rgba(20,16,22,.75);display:flex;align-items:center;justify-content:center}',
      '.hmx-ar-c i svg{width:14px;height:14px;fill:none;stroke:#f4efe6;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-ar-empty{margin:14px 2px 0;color:#9b93a3;font:400 14px/1.5 Inter,system-ui,sans-serif}',
      '.hmx-tb{display:flex;align-items:center;gap:12px;padding:10px 14px 4px;margin:0;max-width:470px;margin-left:auto;margin-right:auto;box-sizing:border-box}',
      '.hmx-tb .ic{flex:0 0 40px;width:40px;height:40px;border-radius:12px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;display:flex;align-items:center;justify-content:center}',
      '.hmx-tb .ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.hmx-tb .ic .hm-tab-ico{display:flex}',
      '.hmx-tb b{min-width:0;color:#f4efe6;font:700 19px/1.25 Inter,system-ui,sans-serif;overflow-wrap:anywhere}',
      'html.hmx-tb-on #my-profile-body.hm-cview-section > .my-tab-panel.active > h2:first-child{display:none}',
      /* v76e — Fil d'actualité façon réseau social noir et or (clé feedSocial) */
      '.hmx-df.hmx-fs{max-width:470px;margin-left:auto;margin-right:auto}',
      '.hmx-fs h2 i{background:linear-gradient(160deg,#f3dca0,#b8935a) !important}.hmx-fs h2 svg{stroke:#2a1a0c !important}',
      '.hmx-fs .hmx-df-r i{box-shadow:0 0 0 3px var(--bg,#141014),0 0 0 5px #d8b970 !important}',
      '.hmx-fs .hmx-df-r.add i{box-shadow:0 0 0 2px rgba(216,185,112,.6) !important;color:#d8b970}',
      '.hmx-fs .hmx-df-x{background:rgba(11,9,12,.82);color:#f4efe6;border-color:rgba(255,255,255,.28)}',
      '.hmx-fs .hmx-df-tabs button.on{border-top-color:#d8b970;color:#f4efe6}',
      '.hmx-fs .hmx-df-sec small{color:#d8b970}',
      '.hmx-fs .hmx-df-grid{gap:2px}.hmx-fs .hmx-df-c{border-radius:0;background:#16121a}',
      '.hmx-fs .hmx-df-btns label{border-color:rgba(216,185,112,.6);color:#d8b970;background:rgba(216,185,112,.05)}',
      '.hmx-fs-comp{background:#17131a;border:1px solid #2a2430;border-radius:16px;padding:12px 14px;margin:0 0 16px}',
      '.hmx-fs-comp .top{display:flex;align-items:center;gap:10px}',
      '.hmx-fs-comp .av{width:38px;height:38px;flex:0 0 38px;border-radius:50%;overflow:hidden;background:#1c1720;border:2px solid #b8935a;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#6d6574}',
      '.hmx-fs-comp .av img{width:100%;height:100%;object-fit:cover;display:block}.hmx-fs-comp .av svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}',
      '.hmx-fs-comp .q{flex:1;min-width:0;color:#9b93a3;font:400 14px/1.3 Inter,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hmx-fs-comp .nw{flex:none;display:flex;align-items:center;gap:4px;min-height:40px;padding:8px 10px;border-radius:12px;border:1px solid rgba(255,236,190,.55);background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;font:700 12.5px/1.2 Inter,system-ui,sans-serif;cursor:pointer}',
      '.hmx-fs-comp .nw svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}',
      '.hmx-fs-comp .ch{display:flex;gap:8px;margin-top:12px}.hmx-fs-comp .ch[hidden]{display:none}',
      '.hmx-fs-comp .ch button{flex:1;min-height:42px;border-radius:12px;border:1px solid #3a3340;background:#0f0c11;color:#f4efe6;font:600 14px/1 Inter,system-ui,sans-serif;cursor:pointer}',
      /* v76d — Modifier mes infos façon réseau social (clé editSocial) */
      '#edit-modal.hmx-es #t-modal-title,#edit-modal.hmx-es #edit-body{max-width:640px;margin-left:auto !important;margin-right:auto !important}',
      '#edit-modal.hmx-es #t-modal-title{font:700 22px/1.2 Inter,system-ui,sans-serif !important}',
      '.hmx-es-av{display:flex;align-items:center;gap:14px;margin:12px 0 4px;cursor:pointer}',
      '.hmx-es-av .ring{position:relative;width:78px;height:78px;flex:0 0 78px;border-radius:50%;padding:3px;background:linear-gradient(180deg,#ecd9a8,#b8935a);box-sizing:border-box}',
      '.hmx-es-av .in{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#1c1720;border:3px solid #1a1320;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#6d6574}',
      '.hmx-es-av .in img{width:100%;height:100%;object-fit:cover;display:block}.hmx-es-av .in svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round}',
      '.hmx-es-av .pl{position:absolute;right:-2px;bottom:-2px;width:26px;height:26px;border-radius:50%;background:#f4efe6;color:#0b090c;border:2px solid #1a1320;display:flex;align-items:center;justify-content:center}',
      '.hmx-es-av .pl svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}',
      '.hmx-es-av .lk{background:none;border:0;padding:0;color:#d8b970;font:600 14px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:left}',
      '.hmx-es-bn{position:relative;margin:12px 0 4px;height:112px;border-radius:14px;overflow:hidden;background:linear-gradient(135deg,#241d1a,#17131a);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;color:#6d6574;cursor:pointer}',
      '.hmx-es-bn img{width:100%;height:100%;object-fit:cover;display:block}.hmx-es-bn .ph{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}',
      '.hmx-es-bn .chg{position:absolute;right:10px;bottom:10px;background:rgba(11,9,12,.75);border:1px solid rgba(255,255,255,.2);color:#f4efe6;border-radius:999px;padding:6px 12px;font:600 12px/1.2 Inter,system-ui,sans-serif;cursor:pointer}',
      '.hmx-es-cnt{text-align:right;font:400 11.5px/1.3 Inter,system-ui,sans-serif;color:#9b93a3;margin-top:4px}',
      '#edit-modal.hmx-es .hmx-es-note{border:1px solid rgba(255,255,255,.22);background:transparent;border-radius:14px;padding:12px 14px;color:#cfc8d6 !important;font:400 12.5px/1.5 Inter,system-ui,sans-serif}',
      '.hmx-es-acc{margin-top:12px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.1);border-radius:14px;overflow:hidden}',
      '.hmx-es-acc .hd{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;background:none;border:0;color:#f6efe6;cursor:pointer;text-align:left}',
      '.hmx-es-acc .ic{width:34px;height:34px;border-radius:10px;background:#241d1a;color:#d8b970;display:flex;align-items:center;justify-content:center;flex:none}.hmx-es-acc .ic svg{width:18px;height:18px}',
      '.hmx-es-acc .tx{flex:1;min-width:0}.hmx-es-acc .tx b{display:block;font:700 14.5px/1.3 Inter,system-ui,sans-serif}.hmx-es-acc .tx small{display:block;font:400 12.5px/1.3 Inter,system-ui,sans-serif;color:#9b93a3}',
      '.hmx-es-acc .ch{width:18px;height:18px;flex:none;fill:none;stroke:#7e7686;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}.hmx-es-acc.open .ch{transform:rotate(90deg)}',
      '.hmx-es-acc .bd{display:none;padding:0 14px 14px}.hmx-es-acc.open .bd{display:block}',
      '.hmx-es-sel{display:none !important}',
      '.hmx-es-seg{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.1);margin-top:8px}',
      '.hmx-es-seg button{flex:1;min-width:0;height:40px;border:0;border-radius:999px;background:transparent;color:rgba(246,239,230,.7);font:600 13.5px/1 Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}',
      '.hmx-es-seg button.on{background:linear-gradient(180deg,#f3dc9c,#c9a052);color:#2a1a08}',
      /* v76f pourcentages : même taille que les autres textes, jauge simple */
      '#edit-modal.hmx-es .desire-pct-row{padding:14px 0 !important;margin:0 !important;border-radius:0 !important;background:transparent !important;border:0 !important;border-top:1px solid rgba(255,255,255,.08) !important}',
      '#edit-modal.hmx-es .desire-pct-row:first-of-type{border-top:0 !important}',
      '#edit-modal.hmx-es .desire-pct-row > label{display:flex !important;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px !important;font:600 15px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:0 !important;text-transform:none !important;color:#f6efe6 !important}',
      '#edit-modal.hmx-es .desire-pct-row > label > span:first-child{display:flex;align-items:center;gap:10px;min-width:0}',
      '.hmx-es-sq{width:30px;height:30px;border-radius:9px;background:linear-gradient(160deg,#f3dca0,#b8935a);display:flex;align-items:center;justify-content:center;color:#2a1a0c;flex:none}',
      '#edit-modal.hmx-es .desire-pct-row label span[id$="-val"]{min-width:0 !important;padding:0 !important;border:0 !important;background:transparent !important;border-radius:0 !important;font:700 15px/1 Inter,system-ui,sans-serif !important;color:#e8cf8f !important;font-variant-numeric:tabular-nums}',
      '#edit-modal.hmx-es .hmx-pct{gap:14px}',
      '#edit-modal.hmx-es .hmx-pct button{width:28px;height:28px;font-size:16px}',
      '#edit-modal.hmx-es input[type=range]{height:10px !important;border-radius:999px !important}',
      '#edit-modal.hmx-es input[type=range]::-webkit-slider-thumb{width:16px !important;height:16px !important;box-shadow:0 1px 3px rgba(0,0,0,.45) !important;background:#f6efe6 !important}',
      '#edit-modal.hmx-es input[type=range]::-moz-range-thumb{width:16px !important;height:16px !important;box-shadow:0 1px 3px rgba(0,0,0,.45) !important;background:#f6efe6 !important}',
      'html.hmx-as-on #my-profile-body > .level-bar-wrap{display:none !important}',
      '.hmx-as-lv .hmx-as-rules{display:block !important;margin:12px 0 0 !important;border:1px solid rgba(255,255,255,.22);background:transparent;border-radius:14px;padding:12px 14px;color:#cfc8d6;font:400 13px/1.5 Inter,system-ui,sans-serif;text-align:left}',
      '.hmx-as-lvbox{margin-top:14px;text-align:left}',
      '.hmx-as-lvbox .lvh{display:flex;align-items:center;gap:12px}',
      '.hmx-as-lvbox .big{flex:0 0 64px;width:64px;height:64px;display:flex;align-items:center;justify-content:center}',
      '.hmx-as-lvbox .tx{flex:1;min-width:0}.hmx-as-lvbox .tx b{display:block;font:700 16px/1.3 Inter,system-ui,sans-serif;color:#f4efe6}.hmx-as-lvbox .tx span{display:block;font:400 13px/1.4 Inter,system-ui,sans-serif;color:#9b93a3}',
      '.hmx-as-lvbox .pbar{height:8px;border-radius:999px;background:#1f1a22;margin-top:12px;overflow:hidden}.hmx-as-lvbox .pbar i{display:block;height:100%;border-radius:999px}',
      '.hmx-as-lvbox .pl{display:flex;justify-content:space-between;gap:8px;font:400 12px/1.4 Inter,system-ui,sans-serif;color:#9b93a3;margin-top:6px}',
      '.hmx-as-lvbox .nx{font:400 13px/1.4 Inter,system-ui,sans-serif;color:#d8b970;margin-top:6px}',
      '.hmx-as-lvbox .tg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px 6px;margin-top:16px}',
      '.hmx-as-lvbox .tg>div{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0;padding:8px 2px;border-radius:12px;border:1px solid transparent}',
      '.hmx-as-lvbox .tg .on{border-color:#d8b970;background:rgba(216,185,112,.07)}.hmx-as-lvbox .tg .lk{opacity:.45}',
      '.hmx-as-lvbox .tn{font:700 12.5px/1.25 Inter,system-ui,sans-serif;color:#f4efe6}.hmx-as-lvbox .tm{font:400 11px/1.3 Inter,system-ui,sans-serif;color:#9b93a3}',
      '.hmx-as-lvbox .sealw{position:relative;width:46px;height:46px;display:flex;align-items:center;justify-content:center}',
      '.hmx-as-lvbox .lkb{position:absolute;right:-4px;bottom:-4px;width:18px;height:18px;border-radius:50%;background:#0b090c;border:1px solid #3a3340;color:#cfc8d6;display:flex;align-items:center;justify-content:center}',
      '.hmx-as-lvbox .lkb svg{width:10px;height:10px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
      /* v81r — Tools, Members, Coach (clé pagesOutils). Coach : seul le sujet « Understanding your clients » reste visible ; « Tips & growing your page » est MASQUÉ, pas supprimé. */
      'html.hmx-p5 #my-tab-panel-tools > p{max-width:none !important;margin:6px 0 0 !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p5 #my-tools-zone{margin-top:14px !important}',
      'html.hmx-p5 #my-tools-zone .tabs-arrows-row-visible{display:none !important}',
      'html.hmx-p5 #my-tools-zone #tools-tabs{display:grid !important;grid-template-columns:repeat(4,1fr);gap:0 !important;overflow:visible !important;border-bottom:1px solid #2a2430;padding:0 !important;margin:0 !important}',
      'html.hmx-p5 #tools-tabs .room-tab-btn{display:flex !important;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;padding:11px 2px !important;background:none !important;border:0 !important;border-bottom:2px solid transparent !important;border-radius:0 !important;margin-bottom:-1px;color:#7e7686 !important;font:600 12px/1.2 Inter,system-ui,sans-serif !important;box-shadow:none !important;white-space:nowrap}',
      'html.hmx-p5 #tools-tabs .room-tab-btn svg{width:22px;height:22px;margin:0 !important}',
      'html.hmx-p5 #tools-tabs .room-tab-btn.active{color:#f4efe6 !important;border-bottom-color:#d8b970 !important}',
      'html.hmx-p5 #tool-panel-calendar.active{margin-top:14px;padding:16px;border:1px solid #2a2430;border-radius:16px;background:#15111a;box-sizing:border-box}',
      'html.hmx-p5 #tool-panel-calendar .cal-nav{gap:8px;margin-bottom:14px}',
      'html.hmx-p5 #tool-panel-calendar .cal-nav-label{order:0;flex:1;text-align:left !important;font:600 22px/1.2 Fraunces,Georgia,serif !important;color:#f4efe6 !important;white-space:nowrap}',
      'html.hmx-p5 #tool-panel-calendar #cal-prev{order:1}html.hmx-p5 #tool-panel-calendar #cal-year-select{order:2}html.hmx-p5 #tool-panel-calendar #cal-next{order:3}',
      'html.hmx-p5 #tool-panel-calendar .cal-nav-btn{width:34px !important;height:34px !important;border-radius:50% !important;background:none !important;border:1px solid #3a3340 !important;color:#cfc8d6 !important;flex:none}',
      'html.hmx-p5 #tool-panel-calendar .cal-year-select{height:34px;padding:0 12px;border-radius:999px !important;border:1px solid #6a5a34 !important;background:#2a2314 !important;color:#d8b970 !important;font:700 14px/1 Inter,system-ui,sans-serif !important;flex:none}',
      'html.hmx-p5 #tool-panel-calendar .cal-grid{gap:6px 0}',
      'html.hmx-p5 #tool-panel-calendar .hmx-dow{display:block;text-align:center;padding:4px 0;color:#7e7686;font:600 12px/1.2 Inter,system-ui,sans-serif}',
      'html.hmx-p5 #tool-panel-calendar .cal-cell{aspect-ratio:auto;height:36px;background:none !important;border:0 !important;border-radius:50% !important;color:#f4efe6;font:400 15px/1 Inter,system-ui,sans-serif}',
      'html.hmx-p5 #tool-panel-calendar .cal-cell.today{border:2px solid #d8b970 !important;width:36px;margin:0 auto;color:#f4efe6}',
      'html.hmx-p5 #tool-panel-calendar .cal-cell.empty{height:36px}',
      'html.hmx-p5.hmx-tb-on #my-profile-body.hm-cview-section > #my-tab-panel-members.active > h2:first-child{display:block !important;margin:16px 2px 10px !important;color:#d8b970 !important;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.12em;text-transform:uppercase}',
      'html.hmx-p5 #my-tab-panel-members > p{max-width:none !important;margin:0 !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p5 .my-members-filter-row{display:grid !important;grid-template-columns:1fr 1fr;gap:0 !important;max-width:none !important;margin-top:14px !important;border-bottom:1px solid #2a2430}',
      'html.hmx-p5 .my-members-filter-btn{background:none !important;border:0 !important;border-bottom:2px solid transparent !important;border-radius:0 !important;margin-bottom:-1px;padding:12px 6px !important;color:#7e7686 !important;font:600 15px/1.2 Inter,system-ui,sans-serif !important;box-shadow:none !important}',
      'html.hmx-p5 .my-members-filter-btn.active{color:#f4efe6 !important;border-bottom-color:#d8b970 !important}',
      'html.hmx-p5 #my-members-zone{max-width:none !important;margin-top:4px !important}',
      'html.hmx-p5 #my-members-zone .member-view-card{margin:10px 0 0;border-radius:16px;background:#15111a;border:1px solid #2a2430;overflow:hidden}',
      'html.hmx-p5 #my-members-zone .member-view-toggle{display:grid !important;grid-template-columns:52px 1fr 20px;column-gap:14px;align-items:center;width:100%;min-height:76px;padding:12px 14px !important;background:none !important;border:0 !important;text-align:left;box-sizing:border-box}',
      'html.hmx-p5 #my-members-zone .member-view-avatar{grid-column:1;grid-row:1 / span 2;width:52px !important;height:52px !important;margin:4px;border-radius:50%;box-shadow:0 0 0 2px #0b090c,0 0 0 4px #d8b970;box-sizing:border-box;object-fit:cover;font-size:16px}',
      'html.hmx-p5 #my-members-zone .member-view-name{grid-column:2;grid-row:1;display:block;min-width:0;color:#f4efe6;font:600 16px/1.25 Inter,system-ui,sans-serif}',
      'html.hmx-p5 #my-members-zone .hmx-ml{grid-column:2;grid-row:2;display:block;min-width:0;margin-top:3px;color:#9b93a3;font:400 13px/1.3 Inter,system-ui,sans-serif}',
      'html.hmx-p5 #my-members-zone .member-view-toggle:not(:has(.hmx-ml)) .member-view-name{grid-row:1 / span 2}',
      'html.hmx-p5 #my-members-zone .member-view-chevron{grid-column:3;grid-row:1 / span 2;color:#7e7686;font-size:20px;text-align:center}',
      'html.hmx-p5 #my-members-zone .member-view-details{padding:0 14px 14px !important}',
      'html.hmx-p5 #my-members-zone .member-view-loc{display:none}',
      'html.hmx-p5 #my-tab-panel-coach .coach-bubble-row{display:grid;grid-template-columns:34px 1fr;column-gap:10px;align-items:start;margin-top:12px}',
      'html.hmx-p5 #my-tab-panel-coach .coach-mini-avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(180deg,#f3dca0,#c9a15a);font-size:16px}',
      'html.hmx-p5 #my-tab-panel-coach .coach-bubble-text{max-width:none !important;min-width:0;padding:14px 16px !important;background:#15111a !important;border:1px solid #2a2430 !important;border-radius:4px 16px 16px 16px !important;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p5 #coach-cr-body:has(#coach-cr-welcome-bullets ul) #coach-cr-welcome-intro{border-bottom:0 !important;border-radius:4px 16px 0 0 !important;padding-bottom:0 !important}',
      'html.hmx-p5 #my-tab-panel-coach .coach-welcome-list{margin:0 0 0 44px !important;padding:10px 16px 14px 34px !important;background:#15111a;border:1px solid #2a2430;border-top:0;border-radius:0 0 16px 16px;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p5 #my-tab-panel-coach .coach-welcome-list li::marker{color:#d8b970}',
      'html.hmx-p5 #my-tab-panel-coach .coach-welcome-list li:not(:nth-child(2)){display:none}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-btn[data-theme="tips"]{display:none !important}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-choice{margin:12px 0 0 44px !important}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-btn[data-theme="clients"]{display:grid !important;grid-template-columns:44px 1fr;column-gap:14px;align-items:center;width:100%;padding:14px 16px !important;background:#15111a !important;border:1px solid #d8b970 !important;border-radius:16px !important;box-sizing:border-box;text-align:left}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-btn[data-theme="clients"] .coach-theme-btn-icon{width:44px;height:44px;border-radius:12px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;display:flex;align-items:center;justify-content:center}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-btn-title{display:block;color:#f4efe6;font:600 15px/1.3 Inter,system-ui,sans-serif}',
      'html.hmx-p5 #my-tab-panel-coach .coach-theme-btn-desc{display:block;margin-top:3px;color:#9b93a3;font:400 13px/1.4 Inter,system-ui,sans-serif}',
      /* v81t — pages courtes, livraison 1 (clé pagesCourtes). Rien n\'est supprimé : les blocs sont repliés ou masqués, les mêmes ids restent dans la page. */
      'html.hmx-p6 #my-tab-panel-content.active{display:flex !important;flex-direction:column}',
      'html.hmx-p6 #my-tab-panel-content > #my-gallery-zone{display:contents}',
      'html.hmx-p6 #my-tab-panel-content .content-policy-reminder{order:0;margin:6px 0 0 !important;padding:16px !important;border:1px solid #2a2430 !important;border-radius:16px !important;background:#15111a !important;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      /* v81u : Paid gallery MASQUÉE (pas supprimée) : plus d'onglet ni de section. Débloquer : retirer ces 2 règles. */
      'html.hmx-p6 .hmx-ct-tabs button[data-t="p"],html.hmx-p6 #my-tab-panel-content .hmx-ct-pp{display:none !important}',
      'html.hmx-p6 .hmx-ct-tabs{order:1;display:grid;grid-template-columns:repeat(2,1fr);border-bottom:1px solid #2a2430;margin-top:12px}',
      'html.hmx-p6 .hmx-ct-tabs button{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0;padding:10px 2px;background:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;color:#7e7686;font:600 12px/1.2 Inter,system-ui,sans-serif;cursor:pointer}',
      'html.hmx-p6 .hmx-ct-tabs button.on{color:#f4efe6;border-bottom-color:#d8b970}',
      'html.hmx-p6 .hmx-ct-tabs button svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-p6 .hmx-ct-tabs button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}',
      'html.hmx-p6 #my-tab-panel-content.hmx-ct-g .gallery-section,html.hmx-p6 #my-tab-panel-content.hmx-ct-g .hmx-ct-pv,html.hmx-p6 #my-tab-panel-content.hmx-ct-g .hmx-ct-pp{order:2}',
      'html.hmx-p6 #my-tab-panel-content:not(.hmx-ct-g) #my-gallery-zone > *:not(.hmx-ct-tabs){display:none !important}',
      'html.hmx-p6 #my-tab-panel-content:not(.hmx-ct-g) .content-policy-reminder{display:none !important}',
      'html.hmx-p6 #my-tab-panel-content.hmx-ct-g .hmx-ct-pv,html.hmx-p6 #my-tab-panel-content.hmx-ct-g .hmx-ct-pp,html.hmx-p6 #my-tab-panel-content.hmx-ct-v .hmx-ct-pp,html.hmx-p6 #my-tab-panel-content.hmx-ct-p .hmx-ct-pv{display:none !important}',
      'html.hmx-p6 #my-tab-panel-content .hmx-ct-pv,html.hmx-p6 #my-tab-panel-content .hmx-ct-pp{order:2;margin-top:0 !important;padding-top:0 !important;border-top:0 !important}',
      'html.hmx-p6 #my-tab-panel-content .gallery-section h4{margin:16px 2px 10px;color:#d8b970;font:700 12.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}',
      'html.hmx-p6 #my-tab-panel-content .dual-upload-zone{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}',
      'html.hmx-p6 #my-tab-panel-content .dual-upload-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border:1px dashed #5a4d2e !important;border-radius:14px;background:none !important;color:#d8b970 !important;font:600 13px/1.2 Inter,system-ui,sans-serif;padding:0 8px;box-sizing:border-box;min-width:0;text-align:center}',
      'html.hmx-p6 #my-tab-panel-content .hmx-ct-pv > h2,html.hmx-p6 #my-tab-panel-content .hmx-ct-pp > h2{margin:16px 2px 10px;color:#d8b970;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.12em;text-transform:uppercase}',
      'html.hmx-p6 #my-tab-panel-content .hmx-ct-pv > p,html.hmx-p6 #my-tab-panel-content .hmx-ct-pp > p{max-width:none !important;margin:0 0 10px !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p6 #my-tab-panel-content .hmx-ct-pv > div:last-child,html.hmx-p6 #my-tab-panel-content .hmx-ct-pp > div:last-child{margin-top:10px !important}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser > .hmx-mrs-note{display:none !important}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser #my-teaser-preview{width:100% !important;max-width:none !important;aspect-ratio:16/9 !important;margin:12px 0 0 !important}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser #my-teaser-caption{min-height:0 !important;height:48px !important;resize:none}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser > div[style*="flex-wrap"]{margin-top:10px !important}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share > h3,html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share > p:not(#my-teaser-share-link-note),html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share > label{display:none !important}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share{margin-top:12px;padding:12px}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share > div[style*="flex-wrap"]{margin-top:10px !important;gap:8px}',
      'html.hmx-p6.hmx-mrs #my-tab-panel-teaser .hmx-mrs-share > div:first-of-type{margin-top:0 !important}',
      'html.hmx-p6 .hmx-abt{margin-top:12px}',
      'html.hmx-p6 .hmx-abt-b{display:grid;grid-template-columns:40px 1fr 20px;column-gap:12px;align-items:center;width:100%;min-height:64px;padding:12px 14px;background:#15111a;border:1px solid #2a2430;border-radius:16px;color:#f4efe6;font:600 15px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer;box-sizing:border-box}',
      'html.hmx-p6 .hmx-abt-b .ic{width:40px;height:40px;border-radius:12px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;display:flex;align-items:center;justify-content:center}',
      'html.hmx-p6 .hmx-abt-b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-p6 .hmx-abt-b .ch{color:#7e7686;transition:transform .15s}',
      'html.hmx-p6 .hmx-abt.open .hmx-abt-b .ch{transform:rotate(90deg)}',
      'html.hmx-p6 .hmx-abt-body{display:none;margin-top:10px}html.hmx-p6 .hmx-abt.open .hmx-abt-body{display:block}',
      'html.hmx-p6 .hmx-abt-body > h3{display:block !important;margin:16px 2px 10px !important;color:#d8b970 !important;font:700 12.5px/1.2 Inter,system-ui,sans-serif !important;letter-spacing:.12em;text-transform:uppercase}',
      'html.hmx-p6 .hmx-abt-body > p{max-width:none !important;margin:0 !important;padding:16px !important;border:1px solid #2a2430;border-radius:16px;background:#15111a;color:#cfc8d6 !important;font:400 14px/1.65 Inter,system-ui,sans-serif !important;text-align:justify;hyphens:auto;-webkit-hyphens:auto;box-sizing:border-box}',
      'html.hmx-p6 .hmx-abt-body > .hmx-mrs-hero{margin:0 !important}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc{margin-top:10px;background:#15111a;border:1px solid #2a2430;border-radius:16px;overflow:hidden}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc:first-of-type{margin-top:6px}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > summary{list-style:none;display:grid;grid-template-columns:40px 1fr 20px;column-gap:12px;align-items:center;min-height:64px;padding:12px 14px;cursor:pointer;color:#f4efe6;font:600 15px/1.3 Inter,system-ui,sans-serif;box-sizing:border-box}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > summary::-webkit-details-marker{display:none}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > summary .ic{width:40px;height:40px;border-radius:12px;background:linear-gradient(180deg,#f3dca0,#c9a15a);color:#2a1a0c;display:flex;align-items:center;justify-content:center}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > summary svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > summary .ch{color:#7e7686;transition:transform .15s}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc[open] > summary .ch{transform:rotate(90deg)}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc > .banner-active-card > .banner-active-head,html.hmx-p6 #my-tab-panel-ideas .hmx-acc > .member-section-title{display:none !important}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc .banner-active-card{border:0 !important;background:none !important;padding:0 !important;margin:0 !important;box-shadow:none !important}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc p,html.hmx-p6 #my-tab-panel-ideas .hmx-acc ul{border:0 !important;background:none !important;border-radius:0 !important;margin:0 !important;padding:0 16px 14px !important;max-width:none !important}',
      'html.hmx-p6 #my-tab-panel-ideas .hmx-acc ul{padding-left:34px !important}',
          /* v81w accueil hero — RÈGLE D'OR : identique à la maquette 32. Débloquer : SW.accueilHero.bloque = false. Universe + logo du haut CACHÉS (display:none), pas supprimés (la carte « Live Games » du bloc Universe est cachée aussi). */
      'html.hmx-ah #vitrine-shell .topbar .logo{display:none !important}',
      'html.hmx-ah #vitrine-shell .topbar{justify-content:flex-end !important;border-bottom:1px solid rgba(214,90,166,.35) !important;background:rgba(8,2,10,.55) !important}',
      'html.hmx-ah #vitrine-shell .topbar-left{display:none !important}',
      'html.hmx-ah #vitrine-universe-title,html.hmx-ah #vitrine-universe-row{display:none !important}',
      'html.hmx-ah #vitrine-shell .vitrine-lang-row{margin:0 !important;padding:0 !important;min-height:0 !important}',
      'html.hmx-ah #vitrine-shell .hero.hmx-ah-h{padding:0 !important;min-height:0 !important;border:0 !important;display:block !important;margin:0 !important;text-align:left !important}',
      'html.hmx-ah #vitrine-shell .hero.hmx-ah-h > *:not(.hmx-ah-w){display:none !important}',
      'html.hmx-ah .hmx-ah-w{position:relative;width:100%;max-width:470px;margin:0 auto;overflow:hidden}',
      'html.hmx-ah .hmx-ah-st{position:relative;width:390px;height:262px;transform-origin:0 0;background:radial-gradient(170px 170px at 318px 130px,rgba(214,50,160,.45),transparent)}',
      'html.hmx-ah .hmx-ah-st *{box-sizing:border-box;text-transform:none;letter-spacing:normal}',
      'html.hmx-ah .hmx-ah-tx{position:absolute;left:24px;top:26px;z-index:4;color:#f4efe6;font-family:Inter,system-ui,sans-serif}',
      'html.hmx-ah #vitrine-shell .hero .hmx-ah-tx h1{margin:0 !important;padding:0 !important;font:800 31px/.95 Inter,system-ui,sans-serif !important;letter-spacing:-.025em !important;color:#fff !important;animation:none !important;background:none !important;-webkit-text-fill-color:#fff;text-align:left !important;max-width:none !important}',
      'html.hmx-ah #vitrine-shell .hero .hmx-ah-tx h1 em{display:block !important;font:800 31px/.95 Inter,system-ui,sans-serif !important;font-style:normal !important;background:linear-gradient(90deg,#f8b2dc,#c4429a) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;-webkit-text-fill-color:transparent !important;animation:none !important}',
      'html.hmx-ah #vitrine-shell .hero .hmx-ah-tx p{margin:12px 0 0 !important;padding:0 !important;font:400 12px/1.4 Inter,system-ui,sans-serif !important;color:#f3e9f2 !important;width:168px !important;max-width:168px !important;opacity:1 !important;animation:none !important;text-align:left !important}',
      '@media(min-width:900px){html.hmx-ah #vitrine-shell main,html.hmx-ah #vitrine-shell .topbar,html.hmx-ah #vitrine-shell .vitrine-lang-row{max-width:470px !important;margin-left:auto !important;margin-right:auto !important}}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-actions{position:absolute;left:24px;top:160px;z-index:4;display:flex !important;flex-direction:column;align-items:flex-start !important;gap:10px !important;margin:0 !important;white-space:nowrap}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-cta{display:inline-flex;align-items:center;gap:8px;height:38px !important;min-height:0 !important;padding:0 20px !important;border-radius:999px !important;font:700 14px/1 Inter,system-ui,sans-serif !important;margin:0 !important}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-cta::after{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'black\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cline x1=\'22\' y1=\'2\' x2=\'11\' y2=\'13\'/%3E%3Cpolygon points=\'22 2 15 22 11 13 2 9 22 2\'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'black\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cline x1=\'22\' y1=\'2\' x2=\'11\' y2=\'13\'/%3E%3Cpolygon points=\'22 2 15 22 11 13 2 9 22 2\'/%3E%3C/svg%3E") center/contain no-repeat}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-trust{display:inline-flex !important;align-items:center;gap:0;height:32px;padding:0 14px !important;border:1px solid #6a3a62 !important;border-radius:999px !important;background:rgba(14,4,18,.6) !important;font:500 12px/1 Inter,system-ui,sans-serif !important;color:#f4efe6 !important;margin:0 !important}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-trust #t-vitrine-trust-prefix{font-size:0 !important}',
      'html.hmx-ah .hmx-ah-st .vitrine-hero-trust #t-vitrine-trust-prefix::before{content:"\\2605";font-size:12px;color:#f3d27a}',
      'html.hmx-ah .hmx-ah-ph{position:absolute;left:246px;top:60px;width:112px;height:186px;z-index:1;transform:rotate(11deg);border-radius:20px;background:linear-gradient(160deg,#4a1448,#1a0620);border:2px solid #e06cb8;box-shadow:0 0 26px rgba(224,80,180,.6),inset 0 0 18px rgba(224,80,180,.25)}',
      'html.hmx-ah .hmx-ah-ph::before{content:"";position:absolute;left:50%;top:6px;width:34px;height:7px;border-radius:5px;background:#050208;transform:translateX(-50%)}',
      'html.hmx-ah .hmx-ah-rg{position:absolute;border-radius:50%;z-index:2;pointer-events:none;border:1.5px solid rgba(255,190,235,.8);box-shadow:0 0 14px rgba(255,120,210,.65)}',
      'html.hmx-ah .hmx-ah-rg.r1{left:232px;top:84px;width:152px;height:50px;transform:rotate(-12deg)}',
      'html.hmx-ah .hmx-ah-rg.r2{left:236px;top:150px;width:146px;height:44px;transform:rotate(-14deg);opacity:.7}',
      'html.hmx-ah .hmx-ah-vg{position:absolute;z-index:5;width:37px;height:37px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35)}',
      'html.hmx-ah .hmx-ah-vg svg,html.hmx-ah .hmx-ah-sc .st svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ah .hmx-ah-vg.a1{left:254px;top:88px;background:linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a);color:#2a1a0c;transform:rotate(-6deg)}',
      'html.hmx-ah .hmx-ah-vg.a2{left:298px;top:92px;background:linear-gradient(145deg,#1d0b24,#08020b);color:#f26cba;transform:rotate(5deg)}',
      'html.hmx-ah .hmx-ah-vg.a3{left:250px;top:136px;background:linear-gradient(145deg,#ff5a6a,#c01f3d);transform:rotate(-5deg)}',
      'html.hmx-ah .hmx-ah-vg.a4{left:294px;top:140px;background:linear-gradient(145deg,#1d0b24,#08020b);color:#f3dca0;transform:rotate(4deg)}',
      'html.hmx-ah .hmx-ah-vg.a5{left:332px;top:166px;background:linear-gradient(145deg,#4aa8ff,#1b55c9);transform:rotate(14deg)}',
      'html.hmx-ah .hmx-ah-soc{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin:22px 0 34px}',
      'html.hmx-ah .hmx-ah-sc{height:76px;border:1px solid #d1a85a;border-radius:12px;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:6px 3px;min-width:0;text-align:center;cursor:pointer;font-family:Inter,system-ui,sans-serif;color:#fff}',
      'html.hmx-ah .hmx-ah-sc .st{width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}',
      'html.hmx-ah .hmx-ah-sc .st svg{width:17px;height:17px}',
      'html.hmx-ah .hmx-ah-sc b{font:700 9.5px/1 Inter,system-ui,sans-serif;color:#fff;white-space:nowrap}',
      'html.hmx-ah .hmx-ah-sc span.v{font:400 8px/1 Inter,system-ui,sans-serif;color:#e6d4e2;white-space:nowrap}',
          '/* v81x — vignettes 3 par rangée, textes de taille moyenne, bandeau Bienvenue au style de la page. Débloquer : SW.accueilHero.bloque = false */',
      'html.hmx-ah #vitrine-teaser-row{display:grid !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:9px !important;overflow:visible !important;padding:0 !important;margin:8px 0 0 !important;scroll-snap-type:none !important}',
      'html.hmx-ah #vitrine-teaser-row > .teaser-strip-item{width:auto !important;min-width:0 !important;max-width:none !important;flex:none !important;margin:0 !important}',
      'html.hmx-ah #vitrine-teaser-row .teaser-strip-card{height:126px !important;min-height:0 !important;aspect-ratio:auto !important;width:100% !important;max-width:none !important;border-radius:12px !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ph{inset:0 0 38px !important;padding:8px 4px 0 !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ico{width:26px !important;height:26px !important;margin-bottom:6px !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ico svg{width:15px !important;height:15px !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ph em{font:700 9px/1.25 Inter,system-ui,sans-serif !important;letter-spacing:.06em !important;margin-bottom:4px !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ph b{font:500 10px/1.2 Inter,system-ui,sans-serif !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-ph small,html.hmx-ah #vitrine-teaser-row .hmx-tz-deco{display:none !important}',
      'html.hmx-ah #vitrine-teaser-row .teaser-strip-card .teaser-strip-viewprofile{height:24px !important;min-height:24px !important;font:600 10px/1 Inter,system-ui,sans-serif !important;padding:0 6px !important;left:8px !important;right:8px !important;bottom:8px !important;width:auto !important}',
      'html.hmx-ah #vitrine-teaser-row .hmx-tz-name{font:700 12px Inter,system-ui,sans-serif !important}',
      'html.hmx-ah #vitrine-shell .creator-carousel-title,html.hmx-ah #vitrine-shell .hm-reels-title{font:700 16px Inter,system-ui,sans-serif !important;letter-spacing:normal !important}',
      'html.hmx-ah #vitrine-shell .hm-reels-sub{font:400 11px Inter,system-ui,sans-serif !important}',
      'html.hmx-ah #hm-welcome-pill{padding:12px 19px 0 !important}',
      '@media(min-width:900px){html.hmx-ah #hm-welcome-pill{max-width:470px !important;margin-left:auto !important;margin-right:auto !important;box-sizing:border-box}}',
      'html.hmx-ah #hm-welcome-pill .hm-welcome-inner{width:100%;box-sizing:border-box;height:40px;min-height:40px;border:1px solid #c9a15a !important;border-radius:999px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;color:#f4efe6 !important;font:500 12px/1 Inter,system-ui,sans-serif !important;gap:10px;padding:0 14px 0 6px !important;justify-content:flex-start}',
      'html.hmx-ah #hm-welcome-pill .hm-welcome-ico{width:28px !important;height:28px !important;flex:0 0 28px !important;background:linear-gradient(180deg,#f5dea4,#c9a15a) !important;color:#2a1a0c !important;border-radius:50% !important}',
      'html.hmx-ah #hm-welcome-pill b{color:#f3d27a !important;font-weight:700 !important}',
          '/* v81y — accueil : 2 rangées de 3 vignettes (Reels / Notre créatrice), identiques à la maquette 32. Anciennes cartes cachées (hmx-ah-orig), pas supprimées : leurs boutons restent actifs. Débloquer : SW.accueilHero.bloque = false */',
      'html.hmx-ah #vitrine-teaser-section{display:block !important}',
      'html.hmx-ah #vitrine-teaser-row > .teaser-strip-item:not(.hm-reel-item):not(.hmx-ah-pad){display:none !important}',
      'html.hmx-ah #vitrine-grid-row1{display:grid !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:9px !important;overflow:visible !important;padding:0 !important;margin:8px 0 0 !important;scroll-snap-type:none !important}',
      'html.hmx-ah body #vitrine-shell #vitrine-grid-row1 > .model-card.hmx-ah-orig,html.hmx-ah body #vitrine-shell #vitrine-grid-row1 > .model-card.social-feed-card.hmx-ah-orig.hmx-vp{display:none !important}',
      'html.hmx-ah #vitrine-shell .creator-carousel-nav{display:none !important}',
      'html.hmx-ah .hmx-ah-pc{height:126px;border:1px solid #7a2f6f;border-radius:12px;background:linear-gradient(135deg,#8a2a7c 0%,#4a1245 45%,#250a27 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:20px 4px 12px;box-sizing:border-box;min-width:0;box-shadow:inset 0 1px 0 rgba(255,170,230,.18);color:#fff}',
      'html.hmx-ah .hmx-ah-pc svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ah .hmx-ah-pc button{height:24px;display:inline-flex;align-items:center;justify-content:center;padding:0 10px;border:1px solid #e3c27a;border-radius:999px;font:500 10.5px/1 Inter,system-ui,sans-serif;color:#fbefd2;white-space:nowrap;max-width:100%;box-sizing:border-box;background:rgba(40,10,40,.35);cursor:pointer}',
      'html.hmx-ah #vitrine-teaser-row > .hmx-ah-pad{min-width:0 !important;margin:0 !important}',
      'html.hmx-ah .hmx-ah-cv{height:126px;border:1px solid #c9a15a;border-radius:12px;background:linear-gradient(160deg,#241026,#0f0412);display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;min-width:0;font-family:Inter,system-ui,sans-serif;color:#fff}',
      'html.hmx-ah .hmx-ah-cv .t{display:flex;align-items:center;gap:6px;padding:7px 7px 5px}',
      'html.hmx-ah .hmx-ah-cv .av{width:26px;height:26px;border-radius:50%;border:2px solid #d9b765;background:linear-gradient(160deg,#7a1f48,#3a0f24) center/cover;color:#f3dca0;font:700 12px Georgia,serif;display:flex;align-items:center;justify-content:center;flex:0 0 auto;overflow:hidden}',
      'html.hmx-ah .hmx-ah-cv .av img{width:100%;height:100%;object-fit:cover;display:block}',
      'html.hmx-ah .hmx-ah-cv .nm{min-width:0;display:flex;flex-direction:column;gap:3px}',
      'html.hmx-ah .hmx-ah-cv .nm b{font:700 10.5px/1 Inter,system-ui,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:4px}',
      'html.hmx-ah .hmx-ah-cv .nm b i{width:6px;height:6px;border-radius:50%;background:#4cd37b;flex:0 0 auto}',
      'html.hmx-ah .hmx-ah-cv .nm span{font:400 9.5px/1 Inter,system-ui,sans-serif;color:#d9c9d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-ah .hmx-ah-cv .ph2{flex:1;min-height:0;margin:0 7px;border-radius:8px;background:radial-gradient(120% 90% at 50% 20%,#6a2748,#2a0e20);display:flex;align-items:center;justify-content:center;color:#f4efe6;overflow:hidden}',
      'html.hmx-ah .hmx-ah-cv .ph2 img,html.hmx-ah .hmx-ah-cv .ph2 video{width:100%;height:100%;object-fit:cover;display:block}',
      'html.hmx-ah .hmx-ah-cv .ph2 svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ah .hmx-ah-cv .en{height:24px;margin-top:6px;background:linear-gradient(180deg,#f5dea4,#c9a15a);color:#2a1a0c;font:700 10.5px/1 Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:space-between;padding:0 9px;border:0;width:100%;cursor:pointer}',
      'html.hmx-ah .hmx-ah-cv .en svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ah .hmx-ah-tp{height:126px;border:1px solid #c9a15a;border-radius:12px;background:linear-gradient(160deg,#4a1446,#1d0820);display:flex;flex-direction:column;align-items:center;padding:10px 4px;box-sizing:border-box;min-width:0;text-align:center;font-family:Inter,system-ui,sans-serif}',
      'html.hmx-ah .hmx-ah-tp .ci{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;color:#f4efe6}',
      'html.hmx-ah .hmx-ah-tp .ci svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-ah .hmx-ah-tp em{font:700 9px/1.25 Inter,system-ui,sans-serif;font-style:normal;letter-spacing:.06em;color:#f0c46e;text-transform:uppercase;margin-top:6px}',
      'html.hmx-ah .hmx-ah-tp p{margin:4px 0 0;font:500 10px/1.2 Inter,system-ui,sans-serif;color:#fff}',
      'html.hmx-ah .hmx-ah-tp button{margin-top:auto;display:flex;align-items:center;justify-content:center;width:calc(100% - 8px);height:24px;border-radius:999px;background:#fff;color:#1a0a1c;font:600 10px/1 Inter,system-ui,sans-serif;white-space:nowrap;border:0;cursor:pointer}',
          '/* v81z — menu public au design de l\'accueil. RÈGLE D\'OR : identique à la maquette 33. Le survol n\'est pas modifié (règles d\'origine reprises). Débloquer : SW.menuBurger.bloque = false */',
      'html.hmx-bm .burger-panel{background:radial-gradient(80% 22% at 88% 6%,rgba(214,50,160,.5),transparent 70%),radial-gradient(90% 16% at 15% 55%,rgba(160,30,130,.4),transparent 75%),radial-gradient(100% 18% at 80% 95%,rgba(170,30,140,.45),transparent 75%),linear-gradient(180deg,#14041a 0%,#0a020d 45%,#120416 75%,#09020c 100%) !important;border-left:1px solid rgba(214,90,166,.35) !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}',
      'html.hmx-bm .burger-panel-head{border-bottom:1px solid rgba(214,90,166,.45) !important}',
      'html.hmx-bm .burger-panel-tagline{font:600 10px/1 Inter,system-ui,sans-serif !important;letter-spacing:.22em !important;color:#e3c27a !important;text-transform:uppercase !important}',
      'html.hmx-bm .burger-nav{gap:8px !important}',
      'html.hmx-bm .burger-nav-item:not(.burger-nav-primary){width:100%;height:52px;min-height:52px !important;box-sizing:border-box;border:1px solid #c9a15a !important;border-radius:14px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;padding:0 12px 0 9px !important;gap:12px !important;font:600 14px/1.15 Inter,system-ui,sans-serif !important;color:#f4efe6 !important;text-align:left;display:flex;align-items:center}',
      'html.hmx-bm .burger-nav-item:not(.burger-nav-primary):hover,html.hmx-bm .burger-nav-item:not(.burger-nav-primary):active{background:rgba(255,255,255,.05) !important;color:var(--text) !important}',
      'html.hmx-bm .burger-nav-item:not(.burger-nav-primary)::after{content:\'\';margin-left:auto;flex:0 0 auto;width:14px;height:14px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M9 5l7 7-7 7\'/%3E%3C/svg%3E") center/contain no-repeat}',
      'html.hmx-bm .burger-nav-item .burger-nav-icon{width:34px !important;height:34px;border-radius:10px;display:flex !important;align-items:center;justify-content:center;flex:0 0 auto;color:#fff !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3);font-size:0 !important;opacity:1 !important}',
      'html.hmx-bm .burger-nav-item .burger-nav-icon svg{width:18px;height:18px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-bm #burger-home .burger-nav-icon,html.hmx-bm #burger-report-item .burger-nav-icon{background:linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a) !important;color:#2a1a0c !important}',
      'html.hmx-bm #burger-apply-model .burger-nav-icon,html.hmx-bm #burger-logout-item .burger-nav-icon{background:linear-gradient(145deg,#1d0b24,#08020b) !important;color:#f26cba !important}',
      'html.hmx-bm #burger-faq .burger-nav-icon,html.hmx-bm #burger-creator-login .burger-nav-icon{background:linear-gradient(145deg,#ff5a6a,#c01f3d) !important}',
      'html.hmx-bm #burger-rules .burger-nav-icon,html.hmx-bm #burger-universe .burger-nav-icon{background:linear-gradient(145deg,#1d0b24,#08020b) !important;color:#f3dca0 !important}',
      'html.hmx-bm .burger-nav-primary{height:56px;min-height:56px !important;box-sizing:border-box;border-radius:18px !important;background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important;color:#2a1a0c !important;font:700 15px/1 Inter,system-ui,sans-serif !important;justify-content:flex-start !important;gap:12px !important;padding:0 10px !important;margin:18px 0 6px !important;text-align:left;overflow:hidden;box-shadow:0 8px 26px rgba(216,185,112,.4),inset 0 1px 0 rgba(255,255,255,.65),inset 0 -2px 0 rgba(120,80,20,.25) !important}',
      'html.hmx-bm .burger-nav-primary .burger-nav-icon{width:36px !important;height:36px;border-radius:12px;background:#2a0c2d !important;color:#f6d98a !important;display:flex !important;align-items:center;justify-content:center;flex:0 0 auto;font-size:0 !important}',
      'html.hmx-bm .burger-nav-primary .burger-nav-icon svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-bm .burger-nav-primary::after{content:\'\';margin-left:auto;flex:0 0 auto;width:30px;height:30px;border-radius:50%;background:#2a0c2d url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23f6d98a\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M9 5l7 7-7 7\'/%3E%3C/svg%3E") center/14px no-repeat}',
      'html.hmx-bm .burger-nav-section-label{font:600 10px/1 Inter,system-ui,sans-serif !important;letter-spacing:.22em !important;color:#e3c27a !important;text-transform:uppercase !important;opacity:1 !important;padding:18px 4px 2px !important}',
          '/* v81zb — Postuler / FAQ / Règles du site au design réseau (maquette 34 validée). Rien n\'est supprimé. Débloquer : SW.pagesReseau1.bloque = false */',
      'html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{background:radial-gradient(80% 22% at 88% 6%,rgba(214,50,160,.5),transparent 70%),radial-gradient(90% 16% at 15% 55%,rgba(160,30,130,.4),transparent 75%),radial-gradient(100% 18% at 80% 95%,rgba(170,30,140,.45),transparent 75%),linear-gradient(180deg,#14041a 0%,#0a020d 45%,#120416 75%,#09020c 100%) !important;color:#f4efe6 !important}',
      '@media (max-width:859px){html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{padding:0 19px 0 !important;border:0 !important}}',
      '@media (min-width:860px){html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{top:50% !important;left:50% !important;right:auto !important;bottom:auto !important;transform:translate(-50%,-50%) !important;width:min(470px,92vw) !important;height:min(88vh,820px) !important;max-height:none !important;padding:0 19px 0 !important;border:1px solid rgba(201,161,90,.5) !important;border-radius:22px !important;overflow-y:auto !important;box-sizing:border-box !important}html.hmx-q1 #apply-modal-body.hm-airy{max-width:none !important;width:100% !important;margin:0 !important}html.hmx-q1 #apply-modal.open:has(#apply-modal-body.hm-airy) > #apply-back-btn{max-width:none !important;width:auto !important;margin:0 0 12px !important}}',
      'html.hmx-q1 #faq-modal .modal-back-btn,html.hmx-q1 #apply-modal .modal-back-btn,html.hmx-q1 #legal-modal.hmx-qr .modal-back-btn{display:flex !important;align-items:center;gap:10px;color:#e3c27a !important;font:600 13px/1 Inter,system-ui,sans-serif !important;padding:0 !important;margin:0 0 12px !important}',
      'html.hmx-q1 #faq-modal .hmx-bk,html.hmx-q1 #apply-modal .hmx-bk,html.hmx-q1 #legal-modal.hmx-qr .hmx-bk{width:34px;height:34px;border-radius:10px;border:1px solid #c9a15a;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;align-items:center;justify-content:center;color:#e3c27a;flex:0 0 auto}',
      'html.hmx-q1 #faq-modal .hmx-bk svg,html.hmx-q1 #apply-modal .hmx-bk svg,html.hmx-q1 #legal-modal.hmx-qr .hmx-bk svg{width:16px;height:16px;display:block}',
      'html.hmx-q1 #faq-modal .hmx-qhero,html.hmx-q1 #apply-modal .hmx-qhero,html.hmx-q1 #legal-modal.hmx-qr .hmx-qhero{margin:0;display:flex;align-items:center;gap:12px;min-height:54px}',
      'html.hmx-q1 #faq-modal .hmx-qav,html.hmx-q1 #apply-modal .hmx-qav,html.hmx-q1 #legal-modal.hmx-qr .hmx-qav{width:54px;height:54px;border-radius:50%;padding:3px;box-sizing:border-box;background:conic-gradient(from 200deg,#f8e3ac,#d6489f,#e0b865,#f26cba,#f8e3ac);flex:0 0 auto;box-shadow:0 6px 22px rgba(214,50,160,.35)}',
      'html.hmx-q1 #faq-modal .hmx-qav i,html.hmx-q1 #apply-modal .hmx-qav i,html.hmx-q1 #legal-modal.hmx-qr .hmx-qav i{width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid #14041a;box-sizing:border-box;font-style:normal}',
      'html.hmx-q1 #faq-modal .hmx-qav svg,html.hmx-q1 #apply-modal .hmx-qav svg,html.hmx-q1 #legal-modal.hmx-qr .hmx-qav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-q1 #faq-modal .hmx-qeb,html.hmx-q1 #apply-modal .hmx-qeb,html.hmx-q1 #legal-modal.hmx-qr .hmx-qeb{font:600 10px/1 Inter,system-ui,sans-serif;color:#e3c27a;letter-spacing:.22em;text-transform:uppercase}',
      'html.hmx-q1 #faq-modal .hmx-qh2,html.hmx-q1 #apply-modal .hmx-qh2,html.hmx-q1 #legal-modal.hmx-qr .hmx-qh2{margin-top:6px;font:800 19px/1.15 Inter,system-ui,sans-serif;color:#fff;max-height:44px;overflow:hidden}',
      'html.hmx-q1 .hmx-qhd{position:sticky;top:0;z-index:30;margin:0 -19px;padding:16px 19px 14px;background:#12031a;border-bottom:1px solid rgba(201,161,90,.4);box-shadow:0 8px 18px rgba(0,0,0,.5);box-sizing:border-box}',
      'html.hmx-q1 #faq-body,html.hmx-q1 #legal-modal.hmx-qr #legal-modal-body,html.hmx-q1 #apply-modal-body{margin-top:16px !important}',
      'html.hmx-q1 #apply-modal-body > p[style]{margin-top:0 !important}',
      'html.hmx-q1 #legal-modal.hmx-qr #legal-modal-body > :first-child{margin-top:0 !important}',
      'html.hmx-q1 #t-faq-title,html.hmx-q1 #legal-modal.hmx-qr #legal-modal-title,html.hmx-q1 #apply-modal-body > h3{display:none !important}',
      'html.hmx-q1 #faq-body{border:0 !important;background:none !important;padding:0 !important;max-height:none !important}',
      'html.hmx-q1 #faq-modal .faq-item{margin:0 0 12px !important;padding:16px !important;border:1px solid #c9a15a !important;border-radius:20px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important}',
      'html.hmx-q1 #faq-modal .faq-question{font:700 14.5px/1.35 Inter,system-ui,sans-serif !important;color:#f3d27a !important;margin-bottom:6px}',
      'html.hmx-q1 #faq-modal .faq-answer{font:400 13px/1.55 Inter,system-ui,sans-serif !important;color:#e6dcec !important}',
      'html.hmx-q1 #apply-modal-body > p[style]{color:#f0b8d8 !important;font:600 14px/1.55 Inter,system-ui,sans-serif !important;margin:16px 0 0 !important}',
      'html.hmx-q1 #apply-modal-body .member-note{color:#d9cfe0 !important;font:400 13px/1.55 Inter,system-ui,sans-serif !important;margin:12px 0 0 !important}',
      'html.hmx-q1 #apply-modal-body .hmx-qfc{margin:16px 0 0;padding:2px 16px 18px;border:1px solid rgba(201,161,90,.55);border-radius:20px;background:linear-gradient(160deg,rgba(42,12,45,.75),rgba(16,4,19,.85));box-sizing:border-box}',
      'html.hmx-q1 #apply-modal-body label:not([for]){margin:18px 3px 8px !important;font:600 10px/1.3 Inter,system-ui,sans-serif !important;color:#e3c27a !important;letter-spacing:.2em !important;text-transform:uppercase !important}',
      'html.hmx-q1 #apply-modal-body .hmx-qfc > label:first-child{margin-top:14px !important}',
      'html.hmx-q1 #apply-modal-body input:not([type=checkbox]),html.hmx-q1 #apply-modal-body textarea{background-color:#0d0310 !important;border:1px solid rgba(201,161,90,.6) !important;border-radius:14px !important;min-height:48px !important;color:#f4efe6 !important;font:400 14px/1.3 Inter,system-ui,sans-serif !important;padding:0 12px 0 52px !important;text-overflow:ellipsis;box-sizing:border-box !important;width:100% !important;margin:0 !important;box-shadow:inset 0 1px 6px rgba(0,0,0,.5) !important;background-repeat:no-repeat !important;background-position:10px center !important;background-size:28px 28px !important}',
      'html.hmx-q1 #apply-modal-body textarea{padding:14px 14px 14px 52px !important;min-height:96px !important;background-position:10px 12px !important}',
      'html.hmx-q1 #apply-modal-body ::placeholder{color:#8f8099 !important}',
      'html.hmx-q1 #apply-name{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\'/%3E%3Ccircle cx=\'12\' cy=\'7\' r=\'4\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-email{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Crect x=\'2\' y=\'4\' width=\'20\' height=\'16\' rx=\'2\'/%3E%3Cpath d=\'M22 6l-10 7L2 6\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-phone{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-country{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Ccircle cx=\'12\' cy=\'12\' r=\'9\'/%3E%3Cpath d=\'M3 12h18\'/%3E%3Cpath d=\'M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-social{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7\'/%3E%3Cpath d=\'M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-elsewhere-detail{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\'/%3E%3Ccircle cx=\'9\' cy=\'7\' r=\'4\'/%3E%3Cpath d=\'M23 21v-2a4 4 0 0 0-3-3.87\'/%3E%3Cpath d=\'M16 3.13a4 4 0 0 1 0 7.75\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-motivation{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 28 28\'%3E%3Crect x=\'.5\' y=\'.5\' width=\'27\' height=\'27\' rx=\'9\' fill=\'%231c0a22\' stroke=\'%23785f3a\'/%3E%3Cg transform=\'translate(6 6) scale(.667)\' fill=\'none\' stroke=\'%23e3c27a\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M12 20h9\'/%3E%3Cpath d=\'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\'/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q1 #apply-modal-body .apply-toggle-row{display:flex;gap:10px;margin:0 !important}',
      'html.hmx-q1 #apply-modal-body .apply-toggle-row button{flex:1;min-height:48px !important;border:1px solid rgba(201,161,90,.6) !important;border-radius:14px !important;background:#0d0310 !important;color:#d9cfe0 !important;font:600 14px/1 Inter,system-ui,sans-serif !important}',
      'html.hmx-q1 #apply-modal-body .apply-toggle-row button.active{background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important;color:#2a1a0c !important;border-color:#e0b865 !important}',
      'html.hmx-q1 #apply-modal-body .apply-legal-box{margin:16px 0 0 !important;padding:16px !important;border:1px solid #c9a15a !important;border-radius:20px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important}',
      'html.hmx-q1 #apply-modal-body .apply-legal-box h4{margin:0 0 10px !important;font:700 10px/1 Inter,system-ui,sans-serif !important;color:#e3c27a !important;letter-spacing:.22em !important;text-transform:uppercase !important}',
      'html.hmx-q1 #apply-modal-body .apply-legal-box p{margin:0 !important;font:400 13px/1.55 Inter,system-ui,sans-serif !important;color:#e6dcec !important}',
      'html.hmx-q1 #apply-modal-body .member-check-row{display:flex !important;align-items:flex-start !important;gap:12px !important;margin:16px 0 0 !important}',
      'html.hmx-q1 #apply-modal-body .member-check-row label{font:400 13px/1.5 Inter,system-ui,sans-serif !important;color:#e6dcec !important;text-transform:none !important;letter-spacing:normal !important}',
      'html.hmx-q1 #apply-modal-body input[type=checkbox]{-webkit-appearance:none !important;appearance:none !important;width:24px !important;height:24px !important;min-height:24px !important;flex:0 0 24px !important;padding:0 !important;margin:1px 0 0 !important;border:1.5px solid #c9a15a !important;border-radius:8px !important;background:#0d0310 !important;background-image:none !important;box-shadow:none !important}',
      'html.hmx-q1 #apply-modal-body input[type=checkbox]:checked{background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%232a1a0c\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'20 6 9 17 4 12\'/%3E%3C/svg%3E") center/16px no-repeat !important}',
      'html.hmx-q1 #faq-modal .modal-actions,html.hmx-q1 #apply-modal .modal-actions,html.hmx-q1 #legal-modal.hmx-qr .modal-actions{display:flex !important;gap:10px;position:sticky;bottom:0;margin:22px -19px 0 !important;padding:26px 19px 16px !important;background:linear-gradient(180deg,rgba(9,2,12,0),rgba(9,2,12,.92) 38%,#09020c);z-index:5}',
      'html.hmx-q1 #faq-modal .modal-actions .btn,html.hmx-q1 #apply-modal .modal-actions .btn,html.hmx-q1 #legal-modal.hmx-qr .modal-actions .btn{height:52px;min-height:52px;border-radius:16px !important;font:700 14px/1.1 Inter,system-ui,sans-serif !important;margin:0 !important}',
      'html.hmx-q1 #faq-modal .modal-actions .btn-ghost,html.hmx-q1 #apply-modal .modal-actions .btn-ghost,html.hmx-q1 #legal-modal.hmx-qr .modal-actions .btn-ghost{background:linear-gradient(160deg,#2a0c2d,#100413) !important;border:1px solid #c9a15a !important;color:#f4efe6 !important;flex:0 0 38% !important}',
      'html.hmx-q1 #faq-modal .modal-actions .btn-primary,html.hmx-q1 #apply-modal .modal-actions .btn-primary,html.hmx-q1 #legal-modal.hmx-qr .modal-actions .btn-primary{background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important;border:0 !important;color:#2a1a0c !important;box-shadow:0 8px 26px rgba(216,185,112,.4),inset 0 1px 0 rgba(255,255,255,.65),inset 0 -2px 0 rgba(120,80,20,.25) !important}',
      'html.hmx-q1 #faq-modal .modal-actions .btn-primary,html.hmx-q1 #legal-modal.hmx-qr .modal-actions .btn-primary{background:linear-gradient(160deg,#2a0c2d,#100413) !important;border:1px solid #c9a15a !important;color:#f4efe6 !important;box-shadow:none !important;flex:1 !important}',
      'html.hmx-q1 #legal-modal.hmx-qr #legal-modal-body{white-space:normal !important;border:0 !important;background:none !important;padding:0 !important;max-height:none !important;overflow:visible !important}',
      'html.hmx-q1 .hmx-rc{margin:14px 0 0;border:1px solid #c9a15a;border-radius:20px;background:linear-gradient(160deg,#2a0c2d,#100413);padding:16px;display:flex;gap:12px;align-items:flex-start}',
      'html.hmx-q1 .hmx-rc .hmx-rt{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;box-shadow:inset 0 1px 0 rgba(255,255,255,.3);font:800 14px/1 Inter,system-ui,sans-serif}',
      'html.hmx-q1 .hmx-rc .hmx-rt svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-q1 .hmx-rc p{margin:0;font:400 13px/1.55 Inter,system-ui,sans-serif;color:#e6dcec}',
      'html.hmx-q1 .hmx-rh{margin:22px 3px 0;font:700 10px/1.3 Inter,system-ui,sans-serif;color:#e3c27a;letter-spacing:.22em;text-transform:uppercase}',
      'html.hmx-q1 .hmx-rp{margin:16px 3px 0;font:400 13px/1.55 Inter,system-ui,sans-serif;color:#d9cfe0}',
      'html.hmx-q1 .hmx-rp.v{margin-top:14px;font-size:11px;color:#b9aac2}',
      'html.hmx-q1 #legal-modal.hmx-qr #legal-framework-btn{width:100% !important;height:52px;margin:16px 0 0 !important;border:1px solid #c9a15a !important;border-radius:14px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;color:#f4efe6 !important;font:600 14px/1 Inter,system-ui,sans-serif !important;display:flex !important;align-items:center;gap:12px;padding:0 12px 0 9px !important;text-align:left}',
      'html.hmx-q1 #legal-framework-btn .hmx-st{width:34px;height:34px;border-radius:10px;background:linear-gradient(145deg,#1d0b24,#08020b);color:#f3dca0;display:flex;align-items:center;justify-content:center;flex:0 0 auto}',
      'html.hmx-q1 #legal-framework-btn .hmx-st svg,html.hmx-q1 #legal-framework-btn .hmx-cv svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-q1 #legal-framework-btn .hmx-cv{margin-left:auto;color:#e3c27a}html.hmx-q1 #legal-framework-btn .hmx-cv svg{width:14px;height:14px;stroke-width:2}',
          '/* v81zb — barres du bas collées en bas de l\'écran (Postuler, FAQ, Règles) */',
      'html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{display:flex !important;flex-direction:column !important}',
      'html.hmx-q1 #faq-modal > *,html.hmx-q1 #apply-modal > *,html.hmx-q1 #legal-modal.hmx-qr > *{flex-shrink:0}',
      'html.hmx-q1 #faq-modal .modal-actions,html.hmx-q1 #apply-modal-body .modal-actions,html.hmx-q1 #legal-modal.hmx-qr .modal-actions{margin-top:auto !important}',
      'html.hmx-q1 #apply-modal{overflow-y:auto !important}html.hmx-q1 #apply-modal-body{display:flex;flex-direction:column;flex:1 0 auto}',
      '/* v81zc — structure du modèle « Cadre légal » : barre du haut FIXE (hors zone qui défile), le texte défile dessous, boutons du bas fixes */',
      'html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{overflow:hidden !important}',
      'html.hmx-q1 #faq-modal,html.hmx-q1 #apply-modal,html.hmx-q1 #legal-modal.hmx-qr{overscroll-behavior:contain}',
      'html.hmx-q1 .hmx-qhd{position:relative !important;flex:0 0 auto !important}',
      'html.hmx-q1 #faq-body,html.hmx-q1 #legal-modal.hmx-qr #legal-modal-body,html.hmx-q1 #apply-modal-body{flex:1 1 auto !important;min-height:0 !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch;margin:0 -19px !important;padding:16px 19px 0 !important;box-sizing:border-box;max-height:none !important}',
      'html.hmx-q1 #apply-modal-body{display:block !important}',
      'html.hmx-q1 #faq-modal > .modal-actions,html.hmx-q1 #legal-modal.hmx-qr > .modal-actions{flex:0 0 auto !important;position:relative !important;margin:0 -19px !important;background:#09020c !important;border-top:1px solid rgba(201,161,90,.4);padding:14px 19px 16px !important}',
      '/* v81ze — Postuler : boutons du bas hors de la zone qui défile, fin de page, aucun chevauchement */',
      'html.hmx-q1 #faq-modal > .modal-actions,html.hmx-q1 #legal-modal.hmx-qr > .modal-actions{display:flex !important;gap:10px;box-shadow:none !important}',
      'html.hmx-q1 #faq-body,html.hmx-q1 #legal-modal.hmx-qr #legal-modal-body,html.hmx-q1 #apply-modal-body{padding-bottom:22px !important}',
      '/* v81zf — sur le vrai site le texte est dans .hm-frame-wrap : c\'est ce conteneur qui doit remplir l\'espace et laisser le texte défiler */',
      'html.hmx-q1 #faq-modal > .hm-frame-wrap,html.hmx-q1 #legal-modal.hmx-qr > .hm-frame-wrap{flex:1 1 auto !important;min-height:0 !important;display:flex !important;flex-direction:column !important;margin:0 !important;padding:0 !important;overflow:hidden !important;position:relative}',
      'html.hmx-q1 #faq-modal > .hm-frame-wrap > #faq-body,html.hmx-q1 #legal-modal.hmx-qr > .hm-frame-wrap > #legal-modal-body{flex:1 1 auto !important;min-height:0 !important;height:auto !important}',
      '/* v81zf — ordinateur : le site transforme FAQ/Règles en pleine page qui défile ; on la remet en fenêtre centrée à barre fixe */',
      '@media (min-width:860px){html.hmx-q1 body #faq-modal.open,html.hmx-q1 body #legal-modal.hmx-qr.open{top:50% !important;left:50% !important;right:auto !important;bottom:auto !important;transform:translate(-50%,-50%) !important;width:min(470px,92vw) !important;height:min(88vh,820px) !important;max-height:none !important;border:1px solid #c9a15a !important;border-radius:22px !important;overflow:hidden !important;display:flex !important;flex-direction:column !important;padding:0 19px !important;box-shadow:0 30px 80px rgba(0,0,0,.7) !important}html.hmx-q1 body #faq-modal.open > .hm-frame-wrap,html.hmx-q1 body #legal-modal.hmx-qr.open > .hm-frame-wrap{display:flex !important}html.hmx-q1 body #faq-modal.open #faq-body,html.hmx-q1 body #legal-modal.hmx-qr.open #legal-modal-body{overflow-y:auto !important;overflow-x:hidden !important;flex:1 1 auto !important;min-height:0 !important}html.hmx-q1 body #faq-modal.open .modal-actions,html.hmx-q1 body #legal-modal.hmx-qr.open .modal-actions{max-width:none !important;margin:0 -19px !important;position:relative !important}html.hmx-q1 body #faq-modal .hm-doc-head,html.hmx-q1 body #legal-modal.hmx-qr .hm-doc-head,html.hmx-q1 body #faq-modal .hm-doc-arrows,html.hmx-q1 body #legal-modal.hmx-qr .hm-doc-arrows{display:none !important}}',
      '/* v81zf — Règles du site : le site fabrique le texte en HTML riche (h4/ol/ul/li) ; on le met en cartes comme la maquette validée */',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich .hm-doc-version{display:block;border:0;padding:0;margin:14px 3px 0;font:400 11px/1.5 Inter,system-ui,sans-serif;color:#b9aac2;letter-spacing:normal}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich h4,html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich h4:first-of-type{margin:22px 3px 0;font:700 10px/1.3 Inter,system-ui,sans-serif;color:#e3c27a;letter-spacing:.22em;text-transform:uppercase}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich ol,html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich ul{list-style:none;margin:0;padding:0;counter-reset:hmxn}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich li{position:relative;margin:14px 0 0;padding:16px;border:1px solid #c9a15a;border-radius:20px;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;gap:12px;align-items:flex-start;font:400 13px/1.55 Inter,system-ui,sans-serif;color:#e6dcec;counter-increment:hmxn}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich li::before{content:\'\';width:34px;height:34px;border-radius:10px;flex:0 0 34px;display:flex;align-items:center;justify-content:center;box-sizing:border-box}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich ol li::before{content:counter(hmxn);background:linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a);color:#2a1a0c;font:800 14px/1 Inter,system-ui,sans-serif;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich ul li::before{background:linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%232a1a0c\' stroke-width=\'1.9\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\'/%3E%3Cline x1=\'12\' y1=\'9\' x2=\'12\' y2=\'13\'/%3E%3Cline x1=\'12\' y1=\'17\' x2=\'12.01\' y2=\'17\'/%3E%3C/svg%3E") center/18px no-repeat;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich li::marker{content:\'\'}',
      'html.hmx-q1 #legal-modal.hmx-qr .hm-doc-rich p{margin:16px 3px 0;font:400 13px/1.55 Inter,system-ui,sans-serif;color:#d9cfe0}',
      '/* v81zg — Postuler : Annuler / Envoyer à la fin de la page, sous la dernière case, dans le défilement */',
      'html.hmx-q1 #apply-modal-body .modal-actions{position:static !important;margin:26px 0 0 !important;padding:0 0 28px !important;background:none !important;border:0 !important;display:flex !important;gap:10px}',
      '/* v81zh — pas de bouton Close sur FAQ et Règles (comme avant, non demandé) */',
      'html.hmx-q1 body #faq-modal .modal-actions,html.hmx-q1 body #legal-modal.hmx-qr .modal-actions,html.hmx-q1 body #faq-modal #faq-close,html.hmx-q1 body #legal-modal.hmx-qr #legal-modal-close{display:none !important}',
      'html.hmx-q2 #report-modal .hmx-bk,html.hmx-q2 #hmx-qm .hmx-bk{width:34px;height:34px;border-radius:10px;border:1px solid #c9a15a;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;align-items:center;justify-content:center;color:#e3c27a;flex:0 0 auto}',
      'html.hmx-q2 #report-modal .hmx-bk svg,html.hmx-q2 #hmx-qm .hmx-bk svg{width:16px;height:16px;display:block}',
      'html.hmx-q2 #report-modal .hmx-qhero,html.hmx-q2 #hmx-qm .hmx-qhero{margin:0;display:flex;align-items:center;gap:12px;min-height:54px}',
      'html.hmx-q2 #report-modal .hmx-qav,html.hmx-q2 #hmx-qm .hmx-qav{width:54px;height:54px;border-radius:50%;padding:3px;box-sizing:border-box;background:conic-gradient(from 200deg,#f8e3ac,#d6489f,#e0b865,#f26cba,#f8e3ac);flex:0 0 auto;box-shadow:0 6px 22px rgba(214,50,160,.35)}',
      'html.hmx-q2 #report-modal .hmx-qav i,html.hmx-q2 #hmx-qm .hmx-qav i{width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid #14041a;box-sizing:border-box;font-style:normal}',
      'html.hmx-q2 #report-modal .hmx-qav svg,html.hmx-q2 #hmx-qm .hmx-qav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-q2 #report-modal .hmx-qeb,html.hmx-q2 #hmx-qm .hmx-qeb{font:600 10px/1 Inter,system-ui,sans-serif;color:#e3c27a;letter-spacing:.22em;text-transform:uppercase}',
      'html.hmx-q2 #report-modal .hmx-qh2,html.hmx-q2 #hmx-qm .hmx-qh2{margin-top:6px;font:800 19px/1.15 Inter,system-ui,sans-serif;color:#fff;max-height:44px;overflow:hidden}',
      '/* v81zi — Signaler / Inscription membre / Connexion membre : même modèle (barre du haut fixe, le texte défile dessous, boutons à la fin de la page). Rien n\'est supprimé. Débloquer : SW.pagesReseau2.bloque=false */',
      'html.hmx-q2 #report-modal{background:radial-gradient(80% 22% at 88% 6%,rgba(214,50,160,.5),transparent 70%),radial-gradient(90% 16% at 15% 55%,rgba(160,30,130,.4),transparent 75%),radial-gradient(100% 18% at 80% 95%,rgba(170,30,140,.45),transparent 75%),linear-gradient(180deg,#14041a 0%,#0a020d 45%,#120416 75%,#09020c 100%) !important;display:flex !important;flex-direction:column !important;overflow:hidden !important;padding:0 19px !important;border:0 !important}',
      'html.hmx-q2 #report-modal > *{flex-shrink:0}',
      'html.hmx-q2 #report-modal > .hm-doc-head,html.hmx-q2 #report-modal > .hm-sa,html.hmx-q2 #report-modal > .hm-doc-arrows{display:none !important}',
      'html.hmx-q2 #report-modal > .hmx-qhd{position:relative;flex:0 0 auto}',
      'html.hmx-q2 #report-modal .modal-back-btn{display:flex !important;align-items:center;gap:10px;color:#e3c27a !important;font:600 13px/1 Inter,system-ui,sans-serif !important;background:none !important;border:0 !important;padding:0 !important;margin:0 0 12px !important}',
      'html.hmx-q2 #report-modal .modal-back-btn[style*=\'display: none\'],html.hmx-q2 #report-modal .modal-back-btn[style*=\'display:none\']{display:none !important}',
      '@media (min-width:860px){html.hmx-q2 body #report-modal.open{top:50% !important;left:50% !important;right:auto !important;bottom:auto !important;transform:translate(-50%,-50%) !important;width:min(470px,92vw) !important;height:min(88vh,820px) !important;max-height:none !important;border:1px solid #c9a15a !important;border-radius:22px !important;overflow:hidden !important;display:flex !important;flex-direction:column !important;padding:0 19px !important;box-shadow:0 30px 80px rgba(0,0,0,.7) !important}html.hmx-q2 body #report-modal.open #report-modal-body{overflow-y:auto !important;overflow-x:hidden !important;flex:1 1 auto !important;min-height:0 !important;max-height:none !important}html.hmx-q2 body #report-modal .hm-doc-head,html.hmx-q2 body #report-modal .hm-doc-arrows{display:none !important}}',
      'html.hmx-q2 #report-modal-body,html.hmx-q2 #member-shell.hmx-ql #member-modal-body{box-sizing:border-box}',
      'html.hmx-q2 #report-modal-body{flex:1 1 auto !important;min-height:0 !important;overflow-y:auto !important;margin:0 -19px !important;padding:16px 19px 22px !important;max-height:none !important}',
      'html.hmx-q2 #report-modal-body > h3{display:none !important}',
      'html.hmx-q2 .hmx-qf > p:not(.member-note):not(.member-welcome-line),html.hmx-q2 .hmx-qf .member-welcome-line{color:#d9cfe0 !important;font:400 13px/1.55 Inter,system-ui,sans-serif !important;margin:16px 3px 0 !important}',
      'html.hmx-q2 .hmx-qf .member-note{color:#b9aac2 !important;font:400 12.5px/1.5 Inter,system-ui,sans-serif !important;margin:10px 3px 0 !important}',
      'html.hmx-q2 .hmx-qf .hmx-qfc{margin:16px 0 0;padding:2px 16px 18px;border:1px solid rgba(201,161,90,.55);border-radius:20px;background:linear-gradient(160deg,rgba(42,12,45,.75),rgba(16,4,19,.85));box-sizing:border-box}',
      'html.hmx-q2 .hmx-qf label:not([for]){display:block;margin:18px 3px 8px !important;font:600 10px/1.3 Inter,system-ui,sans-serif !important;color:#e3c27a !important;letter-spacing:.2em !important;text-transform:uppercase !important}',
      'html.hmx-q2 .hmx-qf .hmx-qfc > label:first-child{margin-top:14px !important}',
      'html.hmx-q2 .hmx-qf input:not([type=checkbox]):not([type=file]),html.hmx-q2 .hmx-qf textarea,html.hmx-q2 .hmx-qf select{background-color:#0d0310 !important;border:1px solid rgba(201,161,90,.6) !important;border-radius:14px !important;min-height:48px !important;color:#f4efe6 !important;font:400 14px/1.3 Inter,system-ui,sans-serif !important;padding:0 12px 0 52px !important;text-overflow:ellipsis;box-sizing:border-box !important;width:100% !important;margin:0 !important;box-shadow:inset 0 1px 6px rgba(0,0,0,.5) !important;background-repeat:no-repeat !important;background-position:10px center !important;background-size:28px 28px !important}',
      'html.hmx-q2 .hmx-qf textarea{padding:14px 14px 14px 52px !important;min-height:96px !important;background-position:10px 12px !important}',
      'html.hmx-q2 .hmx-qf select{-webkit-appearance:none !important;appearance:none !important;padding-right:44px !important}',
      'html.hmx-q2 .hmx-qf ::placeholder{color:#8f8099 !important}',
      'html.hmx-q2 .hmx-qf .member-pass-wrap{position:relative}html.hmx-q2 .hmx-qf .member-pass-wrap input{padding-right:48px !important}',
      'html.hmx-q2 .hmx-qf .member-eye-toggle{color:#e3c27a !important;background:none !important;border:0 !important}',
      'html.hmx-q2 #report-profile{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z%22/%3E%3Cline x1=%224%22 y1=%2222%22 x2=%224%22 y2=%2215%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #report-details{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M12 20h9%22/%3E%3Cpath d=%22M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #report-contact{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%222%22 y=%224%22 width=%2220%22 height=%2216%22 rx=%222%22/%3E%3Cpath d=%22M22 6l-10 7L2 6%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-login-id{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%2212%22 cy=%227%22 r=%224%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-login-pass{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 10 0v4%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-su-username{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%2212%22 cy=%227%22 r=%224%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-su-email{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%222%22 y=%224%22 width=%2220%22 height=%2216%22 rx=%222%22/%3E%3Cpath d=%22M22 6l-10 7L2 6%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-su-pass{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 10 0v4%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #member-su-pass2{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 10 0v4%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-q2 #report-reason{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 28 28%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2227%22 height=%2227%22 rx=%229%22 fill=%22%231c0a22%22 stroke=%22%23785f3a%22/%3E%3Cg transform=%22translate(6 6) scale(.667)%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z%22/%3E%3Cline x1=%224%22 y1=%2222%22 x2=%224%22 y2=%2215%22/%3E%3C/g%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%226 9 12 15 18 9%22/%3E%3C/svg%3E") !important;background-position:10px center,right 14px center !important;background-size:28px 28px,16px 16px !important}',
      'html.hmx-q2 .hmx-qf .hm-file{display:flex;align-items:center;gap:12px;min-height:54px;border:1px solid rgba(201,161,90,.6) !important;border-radius:14px !important;background:#0d0310 !important;padding:0 8px !important;color:#b9aac2 !important}',
      'html.hmx-q2 .hmx-qf .hm-file .btn,html.hmx-q2 .hmx-qf .hm-file button,html.hmx-q2 .hmx-qf .hm-file b{background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important;color:#2a1a0c !important;border:0 !important;border-radius:11px !important;font:700 13px/1 Inter,system-ui,sans-serif !important;padding:12px 14px !important}',
      'html.hmx-q2 .hmx-qf .hm-consent-box{border:0 !important;background:none !important;padding:0 !important;margin:14px 0 0 !important}',
      'html.hmx-q2 .hmx-qf .member-check-row{display:flex !important;align-items:flex-start !important;gap:12px !important;margin:16px 0 0 !important}html.hmx-q2 .hmx-qf .member-check-row label{display:block !important;margin:0 !important;font:400 13px/1.5 Inter,system-ui,sans-serif !important;color:#e6dcec !important;text-transform:none !important;letter-spacing:normal !important}',
      'html.hmx-q2 .hmx-qf input[type=checkbox]{-webkit-appearance:none !important;appearance:none !important;width:24px !important;height:24px !important;min-height:24px !important;flex:0 0 24px !important;padding:0 !important;margin:1px 0 0 !important;border:1.5px solid #c9a15a !important;border-radius:8px !important;background:#0d0310 !important;box-shadow:none !important}',
      'html.hmx-q2 .hmx-qf input[type=checkbox]:checked{background:linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%232a1a0c%22 stroke-width=%223.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%225 12 10 17 19 7%22/%3E%3C/svg%3E") center/16px no-repeat !important}',
      'html.hmx-q2 .hmx-qf .hm-consent-box a,html.hmx-q2 .hmx-qf .hm-consent-box label a,html.hmx-q2 .hmx-qf .member-switch-row button,html.hmx-q2 .hmx-qf .member-forgot-link{color:#f3dca0 !important;text-decoration:underline !important}',
      'html.hmx-q2 .hmx-qf .member-forgot-link{display:block;background:none;border:0;padding:0;margin:18px 3px 0;font:600 14px/1.3 Inter,system-ui,sans-serif;text-align:left}',
      'html.hmx-q2 .hmx-qf .member-switch-row{margin:18px 0 0;text-align:center;font:400 14px/1.4 Inter,system-ui,sans-serif;color:#e6dcec}',
      'html.hmx-q2 .hmx-qf .member-switch-row button{background:none;border:0;font:600 14px/1.4 Inter,system-ui,sans-serif;padding:0}',
      'html.hmx-q2 .hmx-qf .member-err{margin:10px 3px 0}',
      'html.hmx-q2 .hmx-qf .security-reminder-note{display:none !important} /* maquette : non affiché (masqué, rien supprimé) */',
      'html.hmx-q2 .hmx-qf .member-badge{display:inline-flex;align-items:center;gap:8px;margin:16px 0 0;padding:0 16px;height:36px;border:1px solid #c9a15a;border-radius:999px;background:linear-gradient(160deg,#2a0c2d,#100413);color:#f3dca0;font:600 13px/1 Inter,system-ui,sans-serif}',
      'html.hmx-q2 .hmx-qf .modal-actions{position:static !important;display:flex !important;gap:10px;margin:26px 0 0 !important;padding:0 0 28px !important;background:none !important;border:0 !important}',
      'html.hmx-q2 .hmx-qf .modal-actions .btn{height:56px;min-height:56px;border-radius:18px !important;font:800 16px/1.1 Inter,system-ui,sans-serif !important;margin:0 !important;flex:1 !important}',
      'html.hmx-q2 .hmx-qf .modal-actions .btn-ghost{background:linear-gradient(160deg,#2a0c2d,#100413) !important;border:1px solid #c9a15a !important;color:#f4efe6 !important;flex:0 0 36% !important;font-size:14px !important}',
      'html.hmx-q2 .hmx-qf .modal-actions .btn-primary{background-color:#e0b865 !important;border:0 !important;color:#2a1a0c !important;text-align:left !important;padding:0 56px 0 64px !important;box-shadow:0 8px 26px rgba(216,185,112,.4),inset 0 1px 0 rgba(255,255,255,.65),inset 0 -2px 0 rgba(120,80,20,.25) !important;background-repeat:no-repeat !important;background-size:36px 36px,32px 32px,100% 100% !important;background-position:left 12px center,right 14px center,center !important}',
      'html.hmx-q2 #report-send{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22%3E%3Crect width=%2236%22 height=%2236%22 rx=%2211%22 fill=%22%232a0c2d%22/%3E%3Cg transform=%22translate(9 9)%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%221.9%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z%22/%3E%3Cline x1=%224%22 y1=%2222%22 x2=%224%22 y2=%2215%22/%3E%3C/g%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%2216%22 fill=%22%232a0c2d%22/%3E%3Cpolyline points=%2213 10 19 16 13 22%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%222.2%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E"),linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important}',
      'html.hmx-q2 #member-su-submit{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22%3E%3Crect width=%2236%22 height=%2236%22 rx=%2211%22 fill=%22%232a0c2d%22/%3E%3Cg transform=%22translate(9 9)%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%221.9%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%229%22 cy=%227%22 r=%224%22/%3E%3Cline x1=%2219%22 y1=%228%22 x2=%2219%22 y2=%2214%22/%3E%3Cline x1=%2222%22 y1=%2211%22 x2=%2216%22 y2=%2211%22/%3E%3C/g%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%2216%22 fill=%22%232a0c2d%22/%3E%3Cpolyline points=%2213 10 19 16 13 22%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%222.2%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E"),linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important}',
      'html.hmx-q2 #member-login-submit{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22%3E%3Crect width=%2236%22 height=%2236%22 rx=%2211%22 fill=%22%232a0c2d%22/%3E%3Cg transform=%22translate(9 9)%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%221.9%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%2212%22 cy=%227%22 r=%224%22/%3E%3C/g%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%2216%22 fill=%22%232a0c2d%22/%3E%3Cpolyline points=%2213 10 19 16 13 22%22 fill=%22none%22 stroke=%22%23f3dca0%22 stroke-width=%222.2%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E"),linear-gradient(180deg,#f8e3ac 0%,#e0b865 48%,#b98a3e 100%) !important}',
      'html.hmx-q2 #member-shell.hmx-ql{background:#09020c}',
      'html.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{top:0 !important;padding-top:140px !important;background:radial-gradient(80% 22% at 88% 6%,rgba(214,50,160,.5),transparent 70%),radial-gradient(90% 16% at 15% 55%,rgba(160,30,130,.4),transparent 75%),radial-gradient(100% 18% at 80% 95%,rgba(170,30,140,.45),transparent 75%),linear-gradient(180deg,#14041a 0%,#0a020d 45%,#120416 75%,#09020c 100%) !important;box-sizing:border-box}',
      'html.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller > main{max-width:470px;margin:0 auto;padding:0 19px 30px !important;box-sizing:border-box}',
      'html.hmx-q2 #member-shell.hmx-ql #member-modal-body{padding:0 !important;margin:0 !important;max-width:none !important}',
      'html.hmx-q2 #hmx-qm > .hmx-qhd{position:fixed;top:0;left:50%;transform:translateX(-50%);width:min(470px,100%);height:131px;z-index:60;padding:16px 19px 14px;box-sizing:border-box;margin:0}',
      'html.hmx-q2 #member-shell.hmx-ql #member-login-back,html.hmx-q2 #member-shell.hmx-ql #member-signup-back,html.hmx-q2 #member-shell.hmx-ql #member-modal-body > h3{display:none !important}',
      'html.hmx-q2 #hmx-qm .hmx-qbk{display:flex;align-items:center;gap:10px;background:none;border:0;padding:0;margin:0 0 12px;color:#e3c27a;font:600 13px/1 Inter,system-ui,sans-serif;cursor:pointer}',
      'html.hmx-q2 #hmx-qm .hmx-qbk .hmx-bk{width:34px;height:34px;border-radius:10px;border:1px solid #c9a15a;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;align-items:center;justify-content:center;color:#e3c27a}html.hmx-q2 #hmx-qm .hmx-qbk .hmx-bk svg{width:16px;height:16px;display:block}',
      'html.hmx-q2 .hmx-qf .member-badge::before{content:\'\';width:18px;height:18px;flex:0 0 18px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23e3c27a%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 9.9-1%22/%3E%3C/svg%3E") center/contain no-repeat}',
      'html.hmx-q2 #hmx-qm{display:none}html.hmx-q2.hmx-ql #hmx-qm{display:block}',
      'html.hmx-q2 .hmx-qhd{background:#12031a;border-bottom:1px solid rgba(201,161,90,.4);box-shadow:0 8px 18px rgba(0,0,0,.5);box-sizing:border-box}',
      'html.hmx-q2 #hmx-qm > .hmx-qhd{position:fixed !important;margin:0 !important;padding:16px 19px 14px !important}',
      'html.hmx-q2 #report-modal > .hmx-qhd{position:relative !important;margin:0 -19px !important;padding:16px 19px 14px !important;flex:0 0 auto}',
      'html.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;height:auto !important;overflow-y:auto !important;overflow-x:hidden !important;z-index:50}',
      'html.hmx-q2 #member-shell.hmx-ql #member-modal-body{border:0 !important;background:none !important;box-shadow:none !important;border-radius:0 !important;width:100% !important}',
      'html.hmx-q2 .hmx-qf .modal-actions .btn-primary{justify-content:flex-start !important}',
      'html.hmx-q2 .hmx-qf > .btn-ghost{width:100% !important;height:52px !important;margin:16px 0 0 !important;border:1px solid #c9a15a !important;border-radius:16px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;color:#f4efe6 !important;font:700 14px/1.1 Inter,system-ui,sans-serif !important;justify-content:center !important}',
      'html.hmx-q1 #apply-modal #apply-modal-body.hm-airy{max-width:none !important;width:auto !important;margin:0 -19px !important;padding:16px 19px 22px !important;border:0 !important;border-radius:0 !important;background:none !important;box-shadow:none !important}',
      '/* v81zk — menu public simple (maquette 36). Ancien menu masqué (display:none), rien supprimé. Débloquer l\'ancien : SW.menuSimple.bloque = false */',
      'html.hmx-bs .burger-panel > .burger-close-btn,html.hmx-bs .burger-panel > .burger-panel-clock,html.hmx-bs .burger-panel > .burger-panel-head,html.hmx-bs .burger-panel > .burger-nav{display:none !important}',
      'html.hmx-bs .burger-panel{background:linear-gradient(180deg,#ffffff 0%,#f1e9fc 30%,#c9a9f2 65%,#8f4fe0 100%) !important;border:0 !important;padding:0 !important;overflow:hidden !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;color:#2a1140}',
      'html.hmx-bs #hmx-bs{position:absolute;inset:0;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif}',
      'html.hmx-bs #hmx-bs .bs-top{flex:0 0 auto;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin-bottom:10px}',
      'html.hmx-bs #hmx-bs .bs-bk{width:38px;height:38px;border-radius:12px;border:0;background:#fff;box-shadow:0 2px 10px rgba(110,50,190,.18);display:flex;align-items:center;justify-content:center;color:#5b2aa8;padding:0;cursor:pointer}',
      'html.hmx-bs #hmx-bs .bs-bk svg{width:18px;height:18px}',
      'html.hmx-bs #hmx-bs .bs-tt{font:800 20px/1 Inter,system-ui,sans-serif;color:#2a1140}',
      'html.hmx-bs #hmx-bs .bs-sp{width:38px}',
      'html.hmx-bs #hmx-bs .bs-rows{flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 0 20px}',
      'html.hmx-bs #hmx-bs .bs-row{display:flex;align-items:center;gap:14px;width:calc(100% - 28px);margin:0 14px 12px;height:78px;padding:0 16px;box-sizing:border-box;border-radius:22px;background:#fff;box-shadow:0 6px 18px rgba(110,50,190,.16);border:1px solid rgba(143,79,224,.18);text-align:left;cursor:pointer;color:#2a1140}',
      'html.hmx-bs #hmx-bs .bs-st{width:46px;height:46px;border-radius:15px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;color:#fff}',
      'html.hmx-bs #hmx-bs .bs-st svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-bs #hmx-bs .bs-tx{flex:1;min-width:0;display:block}',
      'html.hmx-bs #hmx-bs .bs-tx b{display:block;font:700 16px/1.25 Inter,system-ui,sans-serif;color:#2a1140}',
      'html.hmx-bs #hmx-bs .bs-tx > span{display:block;margin-top:3px;font:400 12.5px/1.3 Inter,system-ui,sans-serif;color:#76629a}',
      'html.hmx-bs #hmx-bs .bs-cv{color:#8f4fe0;display:flex;flex:0 0 auto}',
      'html.hmx-bs #hmx-bs .bs-cv svg{width:16px;height:16px}',
      'html.hmx-bs #hmx-bs .bs-bar{flex:0 0 auto;height:76px;background:rgba(255,255,255,.92);border-top:1px solid rgba(143,79,224,.25);display:flex;align-items:center;justify-content:center}',
      'html.hmx-bs #hmx-bs .bs-home{display:flex;flex-direction:column;align-items:center;gap:5px;border:0;background:none;padding:0 22px;font:700 12px/1 Inter,system-ui,sans-serif;color:#7c3aed;cursor:pointer}',
      'html.hmx-bs #hmx-bs .bs-home svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '@media (min-width:900px){',
      'html.hmx-bs .burger-panel{left:50% !important;right:auto !important;width:470px !important;max-width:470px !important;margin-left:-235px;transform:none !important;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s ease,visibility .2s ease !important}',
      'html.hmx-bs .burger-panel.open{opacity:1;visibility:visible;pointer-events:auto}',
      '}',
      '/* v81zl — questions de la créatrice (maquettes 42). Retour arrière : SW.questionsCreatrice.bloque = false */',
      '#hmx-ob{position:fixed;inset:0;z-index:9999;background:#0b0710;font-family:Inter,system-ui,sans-serif;color:#2a1140;display:flex;justify-content:center}',
      '#hmx-ob *{box-sizing:border-box}',
      '#hmx-ob .ob-w{width:min(470px,100%);height:100%;display:flex;flex-direction:column;position:relative;background:linear-gradient(180deg,#ffffff 0%,#f4edfd 40%,#d9c2f6 100%)}',
      '#hmx-ob button{font-family:inherit;cursor:pointer}',
      '#hmx-ob .ob-top{flex:0 0 auto;height:64px;display:flex;align-items:center;gap:12px;padding:0 16px;background:#fff;border-bottom:1px solid rgba(143,79,224,.18)}',
      '#hmx-ob .ob-bk{width:38px;height:38px;border-radius:12px;border:0;background:#fff;box-shadow:0 2px 10px rgba(110,50,190,.18);display:flex;align-items:center;justify-content:center;color:#5b2aa8;padding:0}',
      '#hmx-ob .ob-bk svg{width:18px;height:18px}',
      '#hmx-ob .ob-n{font:800 15px/1 Inter,system-ui,sans-serif;color:#76629a}',
      '#hmx-ob .ob-pg{flex:0 0 auto;height:6px;margin:0 16px;border-radius:99px;background:#e6dafa;overflow:hidden}',
      '#hmx-ob .ob-pg i{display:block;height:100%;background:linear-gradient(90deg,#a066f0,#6a2fd6);border-radius:99px}',
      '#hmx-ob .ob-bd{flex:1 1 auto;min-height:0;overflow-y:auto;padding:8px 0 24px}',
      '#hmx-ob .ob-ct{margin:8px 18px 0;font:700 11.5px/1 Inter,system-ui,sans-serif;color:#8c7aa8;letter-spacing:.08em}',
      '#hmx-ob .ob-q{margin:18px 20px 0;font:800 26px/1.2 Inter,system-ui,sans-serif;color:#2a1140}',
      '#hmx-ob .ob-h{margin:10px 20px 0;font:400 13.5px/1.55 Inter,system-ui,sans-serif;color:#5d4a7e}',
      '#hmx-ob .ob-c{display:flex;flex-direction:column;justify-content:center;padding-bottom:60px}',
      '#hmx-ob .ob-t{text-align:center}',
      '#hmx-ob .ob-wel{margin:0 auto;width:110px;height:110px;border-radius:50%;background:linear-gradient(145deg,#ff7ab8,#8f4fe0);display:flex;align-items:center;justify-content:center;color:#fff}',
      '#hmx-ob .ob-wel svg{width:50px;height:50px}',
      '#hmx-ob .ob-f{margin:16px 16px 0}',
      '#hmx-ob .ob-f input,#hmx-ob .ob-f select,#hmx-ob .ob-f textarea{width:100%;height:48px;border-radius:14px;background:#fff;border:1px solid rgba(143,79,224,.28);padding:0 14px;font:400 14px/1.4 Inter,system-ui,sans-serif;color:#2a1140;outline:0;box-shadow:none}',
      '#hmx-ob .ob-f textarea{height:auto;min-height:120px;padding:14px;resize:none}',
      '#hmx-ob .ob-f input:focus,#hmx-ob .ob-f select:focus,#hmx-ob .ob-f textarea:focus{border-color:#8f4fe0}',
      '#hmx-ob .ob-cnt{margin:8px 20px 0;text-align:right;font:500 12px/1 Inter,system-ui,sans-serif;color:#8c7aa8}',
      '#hmx-ob .ob-err{margin:8px 20px 0;font:600 12.5px/1.4 Inter,system-ui,sans-serif;color:#d6246e}',
      '#hmx-ob .ob-ch{margin:14px 16px 0;display:flex;flex-wrap:wrap;gap:10px}',
      '#hmx-ob .ob-ch button{height:46px;padding:0 20px;border-radius:99px;background:#fff;border:1px solid rgba(143,79,224,.28);font:600 14px/1 Inter,system-ui,sans-serif;color:#5d4a7e}',
      '#hmx-ob .ob-ch button.on{background:linear-gradient(145deg,#a066f0,#6a2fd6);border-color:transparent;color:#fff}',
      '#hmx-ob .ob-sl{margin:14px 16px 0;background:#fff;border-radius:20px;border:1px solid rgba(143,79,224,.18);box-shadow:0 6px 16px rgba(110,50,190,.1);padding:4px 14px}',
      '#hmx-ob .ob-sr{padding:14px 0;border-bottom:1px solid #efe6fb}#hmx-ob .ob-sr:last-child{border:0}',
      '#hmx-ob .ob-sr .h{display:flex;align-items:center;gap:12px}',
      '#hmx-ob .ob-sr .ic{width:36px;height:36px;border-radius:12px;background:linear-gradient(145deg,#f8c96a,#d28a22);display:flex;align-items:center;justify-content:center;color:#fff}',
      '#hmx-ob .ob-sr .ic svg{width:19px;height:19px}',
      '#hmx-ob .ob-sr b{flex:1;font:700 15px/1 Inter,system-ui,sans-serif;color:#2a1140}',
      '#hmx-ob .ob-sr em{font:800 14px/1 Inter,system-ui,sans-serif;font-style:normal;color:#6a2fd6}',
      '#hmx-ob .ob-sr .r{display:flex;align-items:center;gap:10px;margin-top:12px}',
      '#hmx-ob .ob-sr .r button{width:30px;height:30px;border-radius:50%;border:1px solid rgba(143,79,224,.35);background:#fff;display:flex;align-items:center;justify-content:center;color:#6a2fd6;font:700 16px/1 Inter,system-ui,sans-serif;padding:0;flex:0 0 auto}',
      '#hmx-ob .ob-sr input[type=range]{--v:50%;flex:1;min-width:0;height:14px;margin:0;border-radius:99px;-webkit-appearance:none;appearance:none;background:linear-gradient(90deg,#a066f0 var(--v),#ece3fa var(--v));outline:0}',
      '#hmx-ob .ob-sr input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:2px solid #6a2fd6;box-shadow:0 2px 6px rgba(106,47,214,.35)}',
      '#hmx-ob .ob-sr input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:2px solid #6a2fd6}',
      '#hmx-ob .ob-sr .pill{margin:10px 0 0 48px;display:inline-block;padding:7px 12px;border-radius:99px;background:#f3ecfd;border:1px solid rgba(143,79,224,.28);font:600 11.5px/1 Inter,system-ui,sans-serif;color:#6a2fd6}',
      '#hmx-ob .ob-sr .pill.on{background:#6a2fd6;color:#fff;border-color:#6a2fd6}',
      '#hmx-ob .ob-sr.off .h,#hmx-ob .ob-sr.off .r{opacity:.45}',
      '#hmx-ob .ob-ft{flex:0 0 auto;padding:14px 16px 20px;background:linear-gradient(180deg,rgba(244,237,253,0),#f1e8fc 40%)}',
      '#hmx-ob .ob-cta{width:100%;height:54px;border-radius:18px;border:0;background:linear-gradient(145deg,#a066f0,#6a2fd6);color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font:800 15.5px/1 Inter,system-ui,sans-serif;box-shadow:0 8px 20px rgba(106,47,214,.35)}',
      '#hmx-ob .ob-cta:disabled{opacity:.6}',
      '#hmx-ob .ob-cta svg{width:20px;height:20px}',
      '#hmx-ob .ob-skip{display:block;width:100%;margin-top:12px;border:0;background:none;text-align:center;font:600 13px/1 Inter,system-ui,sans-serif;color:#76629a;padding:4px 0}',
      '#hmx-ob .ob-last{text-align:center;margin-top:8px;font:500 12px/1.3 Inter,system-ui,sans-serif;color:#8c7aa8}',
      '/* v81zm — connexion créatrice + connexion membre identiques (maquette 46). Retour arrière : SW.connexionsIdentiques.bloque = false */',
      'html:not(.hmx-cx) .hmx-cxhero,html:not(.hmx-cx) .hmx-cxbk,html:not(.hmx-cx) .hmx-cxchip,html:not(.hmx-cx) .hmx-cxlb,html:not(.hmx-cx) .hmx-cxnote,html:not(.hmx-cx) .hmx-cxlp,html:not(.hmx-cx) .hmx-cxh2,html:not(.hmx-cx) .hmx-cxeb{display:none !important} /* interrupteur éteint : ajouts cachés */',
      'html:not(.hmx-cx) .hmx-cxtop,html:not(.hmx-cx) .hmx-cxhd,html:not(.hmx-cx) .hmx-cxcard,html:not(.hmx-cx) .hmx-cxlang{display:contents !important} /* interrupteur éteint : la page d\'origine retrouve son ordre */',
      'html.hmx-cx #creator-gate.hmx-cxg{background:#0b0710 !important;padding:0 !important;align-items:stretch !important;justify-content:center !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-login-view{width:min(470px,100%) !important;max-width:470px !important;min-height:100vh;margin:0 !important;padding:0 0 28px !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;box-sizing:border-box;text-align:left !important;background:linear-gradient(180deg,#f8f3fe 0%,#f4edfd 40%,#d9c2f6 100%) !important;font-family:Inter,system-ui,sans-serif;color:#2a1140}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-login-view > .logo,html.hmx-cx #creator-gate.hmx-cxg #creator-login-view > .sub,html.hmx-cx #creator-gate.hmx-cxg #show-agency-gate{display:none !important} /* masqués, pas supprimés */',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop{position:sticky;top:0;z-index:5;background:#faf6fe;padding:0 0 14px}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhd{height:64px;display:flex;align-items:center;gap:12px;padding:0 16px;background:#fff;border-bottom:1px solid rgba(143,79,224,.18);box-sizing:border-box}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxbk,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qbk{display:flex !important;align-items:center !important;gap:12px !important;background:none !important;border:0 !important;padding:0 !important;margin:0 !important;font:700 15px/1 Inter,system-ui,sans-serif !important;color:#5b2aa8 !important;cursor:pointer;min-width:0}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxbk .b,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qbk .hmx-bk{width:38px !important;height:38px !important;border-radius:12px !important;border:0 !important;background:#fff !important;box-shadow:0 2px 10px rgba(110,50,190,.18) !important;display:flex;align-items:center;justify-content:center;color:#5b2aa8 !important;flex:0 0 auto}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxbk svg,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qbk .hmx-bk svg{width:18px !important;height:18px !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxlang,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxlang{margin:0 0 0 auto !important;flex:0 0 auto}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxlang select,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxlang select{height:36px !important;min-height:36px !important;width:auto !important;margin:0 !important;padding:0 32px 0 38px !important;border-radius:99px !important;border:1px solid rgba(143,79,224,.28) !important;-webkit-appearance:none !important;appearance:none !important;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b2aa8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%226 9 12 15 18 9%22/%3E%3C/svg%3E") no-repeat right 12px center/14px 14px !important;color:#5b2aa8 !important;font:700 13px/1 Inter,system-ui,sans-serif !important;box-shadow:none !important;cursor:pointer}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxlang,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxlang{position:relative}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxlang::before{content:\'\';position:absolute;left:13px;top:50%;width:16px;height:16px;margin-top:-8px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b2aa8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%2210%22/%3E%3Cline x1=%222%22 y1=%2212%22 x2=%2222%22 y2=%2212%22/%3E%3Cpath d=%22M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z%22/%3E%3C/svg%3E") no-repeat center/16px 16px;pointer-events:none;z-index:1}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxlp svg{position:absolute;left:13px;top:50%;margin-top:-8px;color:#5b2aa8;pointer-events:none;z-index:1}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero{display:flex;align-items:center;gap:16px;margin:22px 20px 0}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .av{width:64px;height:64px;border-radius:50%;background:linear-gradient(145deg,#ff7ab8,#8f4fe0);display:flex;align-items:center;justify-content:center;color:#fff;flex:0 0 auto}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .eb,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qeb{display:block;margin:0 0 8px !important;font:700 11.5px/1 Inter,system-ui,sans-serif !important;color:#8c7aa8 !important;letter-spacing:.08em !important;text-transform:uppercase}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .h2,html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxh2{display:block;margin:0;font:800 26px/1.2 Inter,system-ui,sans-serif;color:#2a1140}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{background:#0b0710 !important}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{padding-top:164px !important}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller > main{display:flow-root !important;padding:0 0 28px !important;min-height:calc(100vh - 164px);background:linear-gradient(180deg,#f8f3fe 0%,#f4edfd 40%,#d9c2f6 100%) !important;color:#2a1140}',
      'html.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{height:164px !important;padding:0 !important;background:linear-gradient(180deg,#fff 0,#fff 63px,rgba(143,79,224,.18) 63px,rgba(143,79,224,.18) 64px,#faf6fe 64px) !important;border:0 !important;box-shadow:none !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd > .hmx-qbk{height:63px !important;padding:0 16px !important;background:none !important;border:0 !important;box-sizing:border-box;width:auto !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd > .hmx-cxlp{position:absolute !important;top:14px;right:16px}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qhero{margin:22px 20px 0 !important;gap:16px !important;min-height:64px !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav{width:64px !important;height:64px !important;padding:0 !important;background:none !important;box-shadow:none !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav i{background:linear-gradient(145deg,#ff7ab8,#8f4fe0) !important;color:#fff !important;border:0 !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav svg{width:28px !important;height:28px !important;stroke-width:2 !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qh2{display:none !important} /* titre d\'origine masqué : remplacé par « Membre » (maquette 46) */',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge{display:flex !important;align-items:center !important;gap:10px !important;height:auto !important;margin:20px 16px 0 !important;padding:12px 16px !important;border-radius:99px !important;background:#f3ecfd !important;border:1px solid rgba(143,79,224,.28) !important;font:700 13.5px/1.3 Inter,system-ui,sans-serif !important;color:#5b2aa8 !important;box-sizing:border-box}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip svg{flex:0 0 auto}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge::before{width:18px !important;height:18px !important;flex:0 0 18px !important;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b2aa8%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 10 0v4%22/%3E%3C/svg%3E") no-repeat center/18px 18px !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc{margin:16px 16px 0 !important;padding:18px 16px !important;background:#fff !important;border-radius:20px !important;border:1px solid rgba(143,79,224,.18) !important;box-shadow:0 6px 16px rgba(110,50,190,.1) !important;box-sizing:border-box}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxlb,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc label:not([for]){display:block !important;margin:0 0 10px !important;font:700 11.5px/1 Inter,system-ui,sans-serif !important;color:#8c7aa8 !important;letter-spacing:.08em !important;text-transform:uppercase !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-email,html.hmx-cx #creator-gate.hmx-cxg #creator-pass,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-id,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-pass{display:block !important;width:100% !important;height:48px !important;min-height:48px !important;margin:0 !important;padding:0 44px 0 52px !important;border-radius:14px !important;border:1px solid rgba(143,79,224,.28) !important;background-color:#fff !important;background-repeat:no-repeat !important;background-position:8px 50% !important;background-size:34px 34px !important;color:#2a1140 !important;font:400 14px/1.3 Inter,system-ui,sans-serif !important;text-overflow:ellipsis;box-shadow:none !important;outline:0;box-sizing:border-box;text-align:left !important;letter-spacing:normal !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-email,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-id{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 34 34%22%3E%3Crect width=%2234%22 height=%2234%22 rx=%2210%22 fill=%22%23f3ecfd%22/%3E%3Cg transform=%22translate%288 8%29 scale%28.75%29%22 fill=%22none%22 stroke=%22%236a2fd6%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2%22/%3E%3Ccircle cx=%2212%22 cy=%227%22 r=%224%22/%3E%3C/g%3E%3C/svg%3E") !important;margin-bottom:18px !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-pass,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-pass{background-image:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 34 34%22%3E%3Crect width=%2234%22 height=%2234%22 rx=%2210%22 fill=%22%23f3ecfd%22/%3E%3Cg transform=%22translate%288 8%29 scale%28.75%29%22 fill=%22none%22 stroke=%22%236a2fd6%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Crect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22/%3E%3Cpath d=%22M7 11V7a5 5 0 0 1 10 0v4%22/%3E%3C/g%3E%3C/svg%3E") !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-email:focus,html.hmx-cx #creator-gate.hmx-cxg #creator-pass:focus,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-id:focus,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-pass:focus{border-color:#8f4fe0 !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard ::placeholder,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc ::placeholder{color:#8c7aa8 !important;opacity:1}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxpw{position:relative;margin:0 !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard button:not(.hmx-cxbk),html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-eye-toggle{color:#6a2fd6 !important;background:none !important;border:0 !important;box-shadow:none !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxnote,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc .member-note{display:block !important;margin:16px 0 0 !important;font:400 13.5px/1.55 Inter,system-ui,sans-serif !important;color:#5d4a7e !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-submit,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions #member-login-submit{display:flex !important;align-items:center !important;justify-content:center !important;gap:10px !important;width:calc(100% - 32px) !important;height:54px !important;min-height:54px !important;margin:18px 16px 0 !important;padding:0 20px !important;border:0 !important;border-radius:18px !important;background:linear-gradient(145deg,#a066f0,#6a2fd6) !important;color:#fff !important;font:800 15.5px/1 Inter,system-ui,sans-serif !important;text-align:center !important;box-shadow:0 8px 20px rgba(106,47,214,.35) !important;letter-spacing:normal !important;text-transform:none !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-submit::after,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions #member-login-submit::after{content:\'\';width:20px;height:20px;flex:0 0 20px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%229 6 15 12 9 18%22/%3E%3C/svg%3E") no-repeat center/20px 20px}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions{margin:0 !important;padding:0 !important;display:block !important}',
      'html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions #member-login-submit{width:calc(100% - 32px) !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-forgot-link,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-forgot-link{display:block !important;margin:16px auto 0 !important;padding:0 16px !important;background:none !important;border:0 !important;text-align:center !important;font:600 13.5px/1.4 Inter,system-ui,sans-serif !important;color:#6a2fd6 !important;text-decoration:underline !important;text-underline-offset:3px}',
      'html.hmx-cx #creator-gate.hmx-cxg #show-creator-signup,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-switch-row{display:block !important;margin:14px auto 0 !important;padding:0 16px !important;background:none !important;border:0 !important;text-align:center !important;font:500 13.5px/1.4 Inter,system-ui,sans-serif !important;color:#5d4a7e !important;text-decoration:none !important;width:100%;box-sizing:border-box}',
      'html.hmx-cx #creator-gate.hmx-cxg #show-creator-signup u,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-switch-row button{color:#6a2fd6 !important;font:700 13.5px/1.4 Inter,system-ui,sans-serif !important;text-decoration:underline !important;text-underline-offset:3px;background:none !important;border:0 !important;padding:0 !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #show-creator-signup .hmx-cxpre{color:#5d4a7e;text-decoration:none}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-err,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-err{margin:10px 16px 0 !important;color:#d6246e !important;font:600 12.5px/1.4 Inter,system-ui,sans-serif !important;text-align:center}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-err:empty,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-err:empty{display:none !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .security-reminder-note,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .security-reminder-note{display:block !important;margin:22px 16px 0 !important;padding:16px !important;background:#fff !important;border-radius:20px !important;border:1px solid rgba(143,79,224,.18) !important;box-shadow:0 6px 16px rgba(110,50,190,.1) !important;font:400 13px/1.55 Inter,system-ui,sans-serif !important;color:#5d4a7e !important;text-align:left !important;box-sizing:border-box}',
      'html.hmx-cx #creator-gate.hmx-cxg .security-reminder-note b,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .security-reminder-note b{display:inline-block;margin:0 0 6px;font:800 14px/1.3 Inter,system-ui,sans-serif !important;color:#2a1140 !important}',
      '/* v81zm (maquettes 47 + 48) : haut fixe (barre + rond + titre), trait sous le titre, menu des langues façon Apple */',
      'html.hmx-cx #creator-gate.hmx-cxg{margin:0 !important;position:fixed !important;inset:0 !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch;z-index:50}html.hmx-cx #creator-gate.hmx-cxg #creator-login-view{padding-top:164px !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop{position:fixed !important;top:0;left:50%;transform:translateX(-50%);width:min(470px,100%);height:164px;z-index:60;padding:0 !important;box-sizing:border-box;border-bottom:1px solid rgba(143,79,224,.28) !important;box-shadow:0 6px 14px rgba(110,50,190,.08) !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhd > .hmx-cxlang{display:none !important} /* ancien choix de langue : masqué, il reçoit toujours le choix */',
      'html.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{border-bottom:1px solid rgba(143,79,224,.28) !important;box-shadow:0 6px 14px rgba(110,50,190,.08) !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd > .hmx-cxpill{position:absolute !important;top:14px;right:16px}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxhd > .hmx-cxpill{margin-left:auto}',
      '.hmx-cxpill{position:relative;z-index:70;font-family:Inter,system-ui,sans-serif}',
      '.hmx-cxpill .hmx-cxpb{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 13px;border-radius:99px;border:1px solid rgba(143,79,224,.28);background:#fff;color:#5b2aa8;font:700 13px/1 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:none;transition:border-color .15s,box-shadow .15s}',
      '.hmx-cxpill .hmx-cxpb b{font-weight:700}',
      '.hmx-cxpill.open .hmx-cxpb{border-color:#8f4fe0;box-shadow:0 0 0 4px rgba(143,79,224,.14)}',
      '.hmx-cxpill .hmx-cxmenu{position:absolute;right:0;top:44px;width:220px;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border:1px solid rgba(143,79,224,.16);border-radius:16px;box-shadow:0 18px 40px rgba(60,20,120,.22),0 2px 8px rgba(60,20,120,.08);opacity:0;visibility:hidden;transform:translateY(-6px) scale(.98);transform-origin:top right;transition:opacity .16s ease,transform .16s ease,visibility .16s}',
      '.hmx-cxpill.open .hmx-cxmenu{opacity:1;visibility:visible;transform:none}',
      '.hmx-cxpill .hmx-cxmenu .t{padding:10px 12px 8px;font:700 11px/1 Inter,system-ui,sans-serif;color:#8c7aa8;letter-spacing:.08em;text-transform:uppercase}',
      '.hmx-cxpill .hmx-cxmenu .o{display:flex;align-items:center;gap:12px;width:100%;height:46px;padding:0 12px;border:0;border-radius:11px;background:none;font:600 15px/1 Inter,system-ui,sans-serif;color:#2a1140;cursor:pointer;text-align:left;box-sizing:border-box}',
      '.hmx-cxpill .hmx-cxmenu .o .f{width:28px;height:28px;flex:0 0 28px;border-radius:8px;background:#f3ecfd;display:flex;align-items:center;justify-content:center;font:800 11px/1 Inter,system-ui,sans-serif;color:#6a2fd6}',
      '.hmx-cxpill .hmx-cxmenu .o .c{margin-left:auto;color:#6a2fd6;display:flex}',
      '.hmx-cxpill .hmx-cxmenu .o.sel{background:#f3ecfd}.hmx-cxpill .hmx-cxmenu .o.sel .f{background:linear-gradient(145deg,#a066f0,#6a2fd6);color:#fff}',
      '.hmx-cxpill .hmx-cxmenu .sep{height:1px;background:#efe6fb;margin:2px 12px}',
      '#hmx-cxveil{position:fixed;inset:0;z-index:55;background:rgba(42,17,64,.08);opacity:0;visibility:hidden;transition:opacity .16s}#hmx-cxveil.on{opacity:1;visibility:visible}',
      '.hmx-cxhid{display:none !important}',
      'html:not(.hmx-cx) .hmx-cxpill,html:not(.hmx-cx) #hmx-cxveil{display:none !important}',
      'html:not(.hmx-cx) .hmx-cxhid{display:revert !important}',
      '/* v81zo (maquette 50) : page créatrice construite jusqu\'en bas + cadenas de la puce retiré */',
      'html.hmx-cx #creator-gate.hmx-cxg{align-items:flex-start !important}',
      'html.hmx-cx #creator-gate.hmx-cxg #creator-login-view{height:auto !important;max-height:none !important;overflow:visible !important;min-height:100vh !important;flex:0 0 auto !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip svg,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge::before{display:none !important}',
      'html.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip,html.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge{padding-left:18px !important}',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-qeb{display:none !important} /* « Compte » d\'origine masqué : remplacé par celui qui suit la langue choisie */',
      'html.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxeb{display:block;margin:0 0 8px;font:700 11.5px/1 Inter,system-ui,sans-serif;color:#8c7aa8;letter-spacing:.08em;text-transform:uppercase}',
      '/* v81zp (maquette 52 validée) : en-têtes Créatrice et Membre strictement identiques — même hauteur de barre (64 px), même trait plein (plus de trait noir sur la page Membre), contenu qui défile dessous. Retour arrière : SW.entetesIdentiques.bloque = false */',
      'html.hmx-ep.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{background:linear-gradient(180deg,#fff 0,#fff 63px,#e0cef6 63px,#e0cef6 64px,#faf6fe 64px) !important;border-bottom:1px solid #e0cef6 !important}',
      'html.hmx-ep.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd > .hmx-qbk{height:64px !important}',
      'html.hmx-ep.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop{border-bottom:1px solid #e0cef6 !important}',
      'html.hmx-ep.hmx-cx #creator-gate.hmx-cxg .hmx-cxhd{border-bottom:1px solid #e0cef6 !important}',
      'html.hmx-ep.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .security-reminder-note::before{display:none !important} /* cadenas bleu qui chevauchait « Un mot sur la sécurité » : masqué, pas supprimé */',
      '/* v81zq : message « Un mot sur la sécurité » masqué sur les deux pages (Créatrice et Membre) — masqué, pas supprimé. Retour arrière : SW.entetesIdentiques.bloque = false */',
      'html.hmx-ep.hmx-cx #creator-gate.hmx-cxg .security-reminder-note,html.hmx-ep.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .security-reminder-note{display:none !important}',
      '/* v81zs (maquette 53) : une seule page « Connexion », choix Membre | Créatrice dans l\'en-tête fixe (222 px). Retour arrière : SW.connexionUnique.bloque = false */',
      'html:not(.hmx-ct) .hmx-cxtabs{display:none !important}',
      '.hmx-cxtabs{margin:14px 16px 0;height:44px;border-radius:99px;background:#efe6fb;padding:4px;display:flex;gap:4px;box-sizing:border-box}',
      '.hmx-cxtabs button{flex:1;border:0;border-radius:99px;background:none;display:flex;align-items:center;justify-content:center;font:700 14px/1 Inter,system-ui,sans-serif;color:#76629a;cursor:pointer;padding:0}',
      '.hmx-cxtabs button.on{background:#fff;color:#5b2aa8;box-shadow:0 2px 8px rgba(110,50,190,.18)}',
      'html.hmx-ct.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop{height:222px}',
      'html.hmx-ct.hmx-cx #creator-gate.hmx-cxg #creator-login-view{padding-top:222px !important}',
      'html.hmx-ct.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{padding-top:222px !important}',
      'html.hmx-ct.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller > main{min-height:calc(100vh - 222px)}',
      'html.hmx-ct.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{height:222px !important}',
      'html.hmx-ct.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd > .hmx-cxtabs{position:absolute !important;left:0;right:0;top:164px;margin:0 16px}',
      '/* v81zu (maquette 55) : pages séparées, chaque page tient sur un seul écran (rien ne défile). Retour arrière : SW.pagesSeparees.bloque = false */',
      'html.hmx-ps .hmx-cxtabs{display:none !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{height:146px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-login-view{padding-top:146px !important;padding-bottom:12px !important;min-height:100vh !important;min-height:100dvh !important}',
      'html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{padding-top:146px !important}',
      'html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller > main{padding-bottom:12px !important;min-height:calc(100vh - 146px) !important;min-height:calc(100dvh - 146px) !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qhero{margin:14px 20px 0 !important;min-height:56px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .av,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav i{width:56px !important;height:56px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .eb,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxeb{margin:0 0 6px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .h2,html.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-cxh2{font-size:24px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge{margin:12px 16px 0 !important;padding:8px 14px !important;font-size:12.5px !important;justify-content:center !important;text-align:center !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc{margin:12px 16px 0 !important;padding:14px 16px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxlb,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc label:not([for]){margin:0 0 6px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxlb[data-k="pw"]{margin-top:10px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-email,html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-pass,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-id,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-pass{height:44px !important;min-height:44px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxnote,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc .member-note{margin:10px 0 0 !important;font-size:12px !important;line-height:1.45 !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-submit,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions #member-login-submit{height:48px !important;min-height:48px !important;margin-top:14px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-forgot-link,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-forgot-link{margin-top:12px !important;font-size:13px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #show-creator-signup,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-switch-row{margin-top:8px !important;font-size:13px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #show-creator-signup u,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-switch-row button{font-size:13px !important}',
      'html.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-err,html.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-err{margin-top:8px !important}',
      '/* v81zv (maquette 58) : bouton Copy / Copier dans chaque case + cadre « Par mesure de sécurité ». Retour arrière : SW.connexionSecurite.bloque = false */',
      'html.hmx-cs .hmx-cpw{position:relative;display:block}',
      'html.hmx-cs.hmx-cx #creator-gate.hmx-cxg .hmx-cxpw,html.hmx-cs.hmx-cxl #member-shell.hmx-ql #member-modal-body .member-pass-wrap{position:relative !important}',
      'html.hmx-cs.hmx-cx #creator-gate.hmx-cxg #creator-email,html.hmx-cs.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-id{padding-right:92px !important;text-overflow:ellipsis}',
      'html.hmx-cs.hmx-cx #creator-gate.hmx-cxg #creator-pass,html.hmx-cs.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body #member-login-pass{padding-right:128px !important;text-overflow:ellipsis}',
      'html.hmx-cs.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard button.hmx-cpb.hmx-cpb,html.hmx-cs.hmx-cxl #member-shell.hmx-ql #member-modal-body button.hmx-cpb.hmx-cpb{position:absolute !important;top:50% !important;right:8px !important;transform:translateY(-50%) !important;display:flex !important;align-items:center !important;gap:4px !important;height:30px !important;min-height:30px !important;width:auto !important;margin:0 !important;padding:0 9px !important;border-radius:10px !important;border:1px solid rgba(143,79,224,.35) !important;background:#f8f3fe !important;color:#6a2fd6 !important;font:700 11.5px/1 Inter,system-ui,sans-serif !important;box-shadow:none !important;cursor:pointer;z-index:2;white-space:nowrap}',
      'html.hmx-cs.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard button.hmx-cpb.hmx-cpb.eye,html.hmx-cs.hmx-cxl #member-shell.hmx-ql #member-modal-body button.hmx-cpb.hmx-cpb.eye{right:46px !important}',
      'html.hmx-cs .hmx-cpb svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:0 0 auto}',
      'html.hmx-cs .hmx-cpb.done{background:#6a2fd6 !important;color:#fff !important;border-color:#6a2fd6 !important}',
      'html.hmx-cs .hmx-csec{display:flex;gap:10px;align-items:flex-start;margin:14px 16px 0;padding:11px 12px;border:1.5px solid #b9a27c;border-radius:16px;background:#fffaf1;box-sizing:border-box;text-align:left;font-family:Inter,system-ui,sans-serif}',
      'html.hmx-cs .hmx-csec .s{width:30px;height:30px;border-radius:9px;flex:0 0 auto;background:linear-gradient(145deg,#efe2c6,#cdb184);display:flex;align-items:center;justify-content:center;color:#5a4320}',
      'html.hmx-cs .hmx-csec .s svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-cs .hmx-csec b{display:block;margin:0 0 3px;font:700 13px/1.3 Inter,system-ui,sans-serif;color:#2a1140}',
      'html.hmx-cs .hmx-csec .p{display:block;font:400 11.5px/1.45 Inter,system-ui,sans-serif;color:#5d4a7e}',
      'html.hmx-cs.hmx-ps .hmx-csec{margin-top:12px}',
      '@media (max-height:690px){', /* petits écrans : la page reste sur un seul écran */
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxtop,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm > .hmx-qhd{height:132px !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-login-view{padding-top:132px !important}',
      'html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller{padding-top:132px !important}',
      'html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #hm-mem-scroller > main{min-height:calc(100vh - 132px) !important;min-height:calc(100dvh - 132px) !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qhero{margin-top:8px !important;min-height:50px !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxhero .av,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #hmx-qm .hmx-qav i{width:50px !important;height:50px !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxchip,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .member-badge,html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc{margin-top:8px !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg .hmx-cxcard,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .hmx-qfc{padding-top:10px !important;padding-bottom:10px !important}',
      'html.hmx-cs.hmx-ps.hmx-cx #creator-gate.hmx-cxg #creator-submit,html.hmx-cs.hmx-ps.hmx-cxl.hmx-q2 #member-shell.hmx-ql #member-modal-body .modal-actions #member-login-submit{margin-top:10px !important}',
      'html.hmx-cs.hmx-ps .hmx-csec{margin-top:8px !important;padding:8px 10px !important}',
      'html.hmx-cs.hmx-ps .hmx-csec .p{font-size:11px !important;line-height:1.35 !important}',
      '}',
      '/* v81zw (maquette 60) : nouvelle page de chargement — ancien logo et sa lueur masqués (pas supprimés). Retour arrière : SW.chargementHC.bloque = false */',
      'html.hmx-ld #hm-loader .hm-ld-logo > img{display:none !important}',
      'html.hmx-ld #hm-loader .hm-ld-logo:before{display:none !important}',
      'html:not(.hmx-ld) #hm-loader .hmx-ldl{display:none !important}',
      '#hm-loader .hmx-ldl{position:relative;width:min(340px,86vw);margin:0 auto}',
      '#hm-loader .hmx-ldl svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
      '#hm-loader .hmx-ldl img{position:relative;display:block;width:100%;height:auto;filter:none !important;-webkit-filter:none !important}',
      '#hm-loader .hmx-ldl ellipse{animation:hmxLdA 2.2s linear infinite}',
      '#hm-loader .hmx-ldl .hmx-ld-a{animation-name:hmxLdA}#hm-loader .hmx-ldl .hmx-ld-b{animation-name:hmxLdB}#hm-loader .hmx-ldl .hmx-ld-c{animation-name:hmxLdC}',
      '@keyframes hmxLdA{from{stroke-dashoffset:22}to{stroke-dashoffset:-78}}',
      '@keyframes hmxLdB{from{stroke-dashoffset:11}to{stroke-dashoffset:-89}}',
      '@keyframes hmxLdC{from{stroke-dashoffset:3}to{stroke-dashoffset:-97}}',
      '@media (prefers-reduced-motion:reduce){#hm-loader .hmx-ldl ellipse{animation-duration:6s}}',
      '/* v81zx (maquette 61) : jauge violette ; pourcentage, « LOADING » et 3 points en blanc (le bouton Accès express ne change pas) */',
      'html.hmx-ld #hm-loader .hm-ld-track span{background:linear-gradient(90deg,#6a2fd6,#9b5cff 55%,#d4b4ff) !important;box-shadow:0 0 12px rgba(155,92,255,.65) !important}',
      'html.hmx-ld #hm-loader .hm-ld-pct,html.hmx-ld #hm-loader .hm-ld-pct b,html.hmx-ld #hm-loader .hm-ld-pct i{color:#fff !important}',
      'html.hmx-ld #hm-loader .hm-ld-word{color:#fff !important}',
      'html.hmx-ld #hm-loader .hm-ld-dots em{background:#fff !important;box-shadow:0 0 6px rgba(255,255,255,.6) !important}',
      '/* v81zy (maquette 62) : logo dans l\'en-tête de l\'accueil + « Cherry » en violet. Retour arrière : SW.cherryViolet.bloque = false */',
      'html:not(.hmx-cv) .hmx-hlogo{display:none !important}',
      'html.hmx-cv #vitrine-shell .topbar > .hmx-hlogo{display:flex;align-items:center;margin-right:auto;flex:0 1 auto;min-width:0}',
      'html.hmx-cv #vitrine-shell .topbar > .hmx-hlogo img{display:block;height:50px;width:auto;max-width:min(56vw,calc(100vw - 175px));object-fit:contain;object-position:left center;filter:none !important} /* v81zz2 (maquette 65) : logo plus grand (34 → 50 px) */',
      'html.hmx-cv.hmx-ah #vitrine-shell .hero .hmx-ah-tx h1 em{background:linear-gradient(90deg,#b98aff,#9b30ff) !important;-webkit-background-clip:text !important;background-clip:text !important}',
      'html.hmx-cv #hm-welcome-pill .hmx-cherry{color:#a96cff !important}',
      '/* v81zz (maquettes 63-64) : Feeds + Our creators. Retour arrière : SW.feedsDecor.bloque = false */',
      'html.hmx-fd .hm-reels-sub{display:none !important}',
      'html:not(.hmx-fd) .hmx-fd-sub{display:none !important}',
      'html.hmx-fd .hmx-fd-sub{margin-left:10px;font:400 13px/1.2 Inter,system-ui,sans-serif;color:#cdbfd4;letter-spacing:0;text-transform:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.hmx-fd.hmx-ah .hmx-ah-pc,html.hmx-fd.hmx-ah .hmx-ah-cv,html.hmx-fd.hmx-ah .hmx-ah-tp{height:164px !important}',
      'html.hmx-fd.hmx-ah #vitrine-teaser-row > .hm-reel-item .hm-reel-card{height:164px !important}',
      'html.hmx-fd.hmx-ah #vitrine-teaser-row > .hm-reel-item video{height:100% !important;object-fit:cover}',
      'html.hmx-fd .hmx-fd-pc,html.hmx-fd .hmx-fd-tp,html.hmx-fd .hmx-fd-np{background-size:110px auto,auto !important;background-repeat:repeat,no-repeat !important}',
      'html.hmx-fd .hmx-fd-pc{position:relative;justify-content:flex-end !important;padding:0 6px 12px !important;border-color:rgba(214,120,200,.45) !important}',
      'html.hmx-fd .hmx-fd-tp{position:relative;justify-content:flex-end !important;padding:0 6px 12px !important}',
      'html.hmx-fd .hmx-fd-ic{position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:16px;display:flex;align-items:center;justify-content:center}',
      'html.hmx-fd .hmx-fd-ic svg{width:24px !important;height:24px !important;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-fd .hmx-fd-ic.pink{background:linear-gradient(145deg,#ff7ab8,#c13584 55%,#7b2ff7);color:#fff;box-shadow:0 6px 18px rgba(193,53,132,.5)}',
      'html.hmx-fd .hmx-fd-ic.gold{background:linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a);color:#2a1a0c;box-shadow:0 6px 18px rgba(212,154,60,.4)}',
      'html.hmx-fd .hmx-fd-pc em,html.hmx-fd .hmx-fd-tp em{position:relative;margin:0 0 8px !important;font:800 8.5px/1.3 Inter,system-ui,sans-serif !important;font-style:normal !important;letter-spacing:.1em !important;text-transform:uppercase;text-align:center}',
      'html.hmx-fd .hmx-fd-pc em{color:#ffd1ea}',
      'html.hmx-fd .hmx-fd-tp em{color:#f3dca0 !important}',
      'html.hmx-fd .hmx-fd-pc button,html.hmx-fd .hmx-fd-tp button{position:relative;margin:0 !important;width:auto !important;max-width:100%;height:24px !important;padding:0 9px !important;border:1px solid rgba(255,255,255,.55) !important;border-radius:999px !important;background:rgba(255,255,255,.06) !important;color:#fff !important;font:600 10px/1 Inter,system-ui,sans-serif !important;white-space:nowrap}',
      'html.hmx-fd .hmx-ah-cv{position:relative}',
      'html.hmx-fd .hmx-ah-cv .nm span{display:none !important} /* ligne sous le nom : masquée, pas supprimée */',
      'html.hmx-fd .hmx-ah-cv .t{padding:8px 8px 6px !important}',
      'html.hmx-fd .hmx-ah-cv .ph2{position:relative;margin:0 7px 7px !important;border-radius:10px !important}',
      'html.hmx-fd .hmx-ah-cv .ph2 .hmx-fd-ic{top:40%;width:44px;height:44px;border-radius:14px}',
      'html.hmx-fd .hmx-ah-cv .en{position:absolute !important;left:50%;bottom:19px;transform:translateX(-50%);width:auto !important;height:24px !important;margin:0 !important;padding:0 12px !important;gap:4px;justify-content:center !important;border:1px solid rgba(255,255,255,.55) !important;border-radius:999px !important;background:rgba(20,5,25,.35) !important;color:#fff !important;font:600 10.5px/1 Inter,system-ui,sans-serif !important;z-index:2}',
      '#hmx-cs{position:fixed;inset:0;z-index:9000;display:none;overflow-y:auto;background:radial-gradient(70% 30% at 90% 10%,rgba(150,60,160,.35),transparent 70%),linear-gradient(180deg,#2a1830,#1f1426 60%,#24162b);color:#f4efe6;font-family:Inter,system-ui,sans-serif}',
      '#hmx-cs.on{display:block}',
      '#hmx-cs .in{max-width:470px;margin:0 auto;padding:14px 16px 40px;box-sizing:border-box;text-align:center}',
      '#hmx-cs .bar{display:flex;align-items:center;gap:10px;margin-bottom:16px;text-align:left}',
      '#hmx-cs .bk{width:36px;height:36px;border-radius:11px;border:1px solid #c9a15a;background:linear-gradient(160deg,#2a0c2d,#100413);color:#e3c27a;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}',
      '#hmx-cs .bk svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-cs .bar b{color:#e3c27a;font-size:15px}',
      '#hmx-cs .hero{position:relative;height:300px;border-radius:24px;border:1px solid rgba(201,161,90,.5);background-size:150px auto,auto;background-repeat:repeat,no-repeat}',
      '#hmx-cs .ring{position:absolute;top:70px;left:50%;transform:translateX(-50%);width:124px;height:124px;border-radius:50%;padding:4px;box-sizing:border-box;background:conic-gradient(#f9ce34,#ee2a7b,#6228d7,#f9ce34)}',
      '#hmx-cs .ring > div{width:100%;height:100%;border-radius:50%;background:#2a1036;border:3px solid #2a1036;box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#e3c27a}',
      '#hmx-cs .ring svg{width:46px;height:46px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-cs .tag{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);white-space:nowrap;font-size:11px;font-weight:800;letter-spacing:.16em;color:#f3dca0;border:1px solid rgba(243,220,160,.5);border-radius:20px;padding:6px 12px;background:rgba(29,11,36,.5)}',
      '#hmx-cs h2{margin:22px 0 0;font:800 22px/1.25 Inter,system-ui,sans-serif;color:#fff}',
      '#hmx-cs p{margin:8px 0 0;padding:0 10px;font-size:13.5px;line-height:1.5;color:#cdbfd4}',
      '#hmx-cs .stats{display:flex;justify-content:center;gap:26px;margin-top:18px}',
      '#hmx-cs .stats div{font-size:11px;color:#cdbfd4}#hmx-cs .stats b{display:block;font-size:17px;color:#fff}',
      '#hmx-cs .go{margin-top:20px;border:0;border-radius:16px;padding:14px 26px;background:linear-gradient(145deg,#f6e0a4,#c9963c);color:#2a1a0c;font:800 14px/1 Inter,system-ui,sans-serif;cursor:pointer}',
      '/* v82a (maquettes 69-70) : décor du salon (bonshommes / cerises). Retour arrière : SW.decorSalon.bloque = false */',
      '#hmx-lounge.lg-dc-p:before{background-image:url(hmx-salon-bonshommes.webp?v=1) !important;background-position:center bottom !important;background-size:contain !important;-webkit-mask-image:none !important;mask-image:none !important}',
      '.lg-hero.lg-dc-p .lg-hch{background-image:url(hmx-salon-bonshommes.webp?v=1) !important;background-position:center 30% !important;-webkit-mask-image:none !important;mask-image:none !important}',
      '#hmx-lounge .lg-bar{position:relative}',
      '#hmx-lounge .lg-top.dc-open{z-index:30 !important}',
      '#hmx-lounge .lg-dcb svg{width:19px;height:19px}',
      '#hmx-lounge .lg-dcb.on,#hmx-lounge .lg-dcb:focus-visible{box-shadow:0 0 0 3px rgba(232,38,74,.22)}',
      '#hmx-lounge .lg-dcm{position:absolute;right:12px;top:calc(100% + 6px);z-index:40;width:min(270px,calc(100vw - 24px));padding:10px;border-radius:18px;background:#fff;border:1px solid #eadfcf;box-shadow:0 18px 40px rgba(60,20,40,.25);color:#2a1120;text-align:left}',
      '#hmx-lounge .lg-dcm[hidden]{display:none !important}',
      '#hmx-lounge .lg-dcm .h{margin:2px 4px 8px;font:800 10.5px/1 Inter,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8c7a6a}',
      '#hmx-lounge .lg-dcm p{margin:4px 4px 0;font:400 10.5px/1.4 Inter,system-ui,sans-serif;color:#7a6870}',
      '#hmx-lounge .lg-dcm [data-dcv],#hmx-lg-dash .lg-dcg [data-dcv]{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 6px;padding:8px;border-radius:12px;border:1.5px solid transparent;background:none;color:inherit;text-align:left;cursor:pointer;font-family:Inter,system-ui,sans-serif}',
      '#hmx-lounge .lg-dcm [data-dcv] img{width:62px;height:44px;object-fit:contain;border-radius:8px;background:#f6f1ea;flex:0 0 auto}',
      '#hmx-lounge .lg-dcm [data-dcv] b,#hmx-lg-dash .lg-dcg [data-dcv] b{display:block;font:700 13px/1.2 Inter,system-ui,sans-serif}',
      '#hmx-lounge .lg-dcm [data-dcv] small,#hmx-lg-dash .lg-dcg [data-dcv] small{display:block;margin-top:2px;font:400 10.5px/1.2 Inter,system-ui,sans-serif;opacity:.7}',
      '#hmx-lounge .lg-dcm [data-dcv] i{margin-left:auto;width:18px;height:18px;border-radius:50%;border:2px solid #d8c7a4;flex:0 0 auto;box-sizing:border-box}',
      '#hmx-lounge .lg-dcm [data-dcv].sel{border-color:#e8264a;background:#fff3f5}',
      '#hmx-lounge .lg-dcm [data-dcv].sel i{border-color:#e8264a;background:radial-gradient(#e8264a 42%,transparent 48%)}',
      '#hmx-lg-dash .lg-dcg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0 4px}',
      '#hmx-lg-dash .lg-dcg [data-dcv]{flex-direction:column;align-items:center;text-align:center;margin:0;padding:10px 8px;background:#f6f1ea;color:#2a1120;border-color:rgba(255,255,255,.15);position:relative}',
      '#hmx-lg-dash .lg-dcg [data-dcv] img{width:100%;height:78px;object-fit:contain}',
      '#hmx-lg-dash .lg-dcg [data-dcv] i{display:none}',
      '#hmx-lg-dash .lg-dcg [data-dcv].sel{border-color:#e8264a;box-shadow:0 0 0 3px rgba(232,38,74,.25)}',
      '/* v81zb — page « Cadre légal & pratiques interdites » */',
      'html.hmx-q1 #hm-legal-page{background:#09020c !important;color:#f4efe6}',
      'html.hmx-q1 #hm-legal-page > div:has(#hm-legal-page-close){position:sticky;top:0;z-index:30;display:block !important;max-width:470px;margin:0 auto;box-sizing:border-box;padding:16px 19px 14px !important;background:#12031a !important;border-bottom:1px solid rgba(201,161,90,.4) !important;box-shadow:0 8px 18px rgba(0,0,0,.5)}',
      'html.hmx-q1 #hm-legal-page #hm-legal-page-close{color:#e3c27a !important;font:600 13px/1 Inter,system-ui,sans-serif !important;gap:10px !important;padding:0 !important;margin:0 0 12px}',
      'html.hmx-q1 #hm-legal-page #hm-legal-page-close .hmx-bk{width:34px;height:34px;border-radius:10px;border:1px solid #c9a15a;background:linear-gradient(160deg,#2a0c2d,#100413);display:flex;align-items:center;justify-content:center;color:#e3c27a}',
      'html.hmx-q1 #hm-legal-page #hm-legal-page-close .hmx-bk svg{width:16px;height:16px}',
      'html.hmx-q1 #hm-legal-page #hm-legal-page-body{max-width:470px;margin:0 auto;box-sizing:border-box;padding:16px 19px 40px !important;min-height:calc(100vh - 100px);background:radial-gradient(80% 22% at 88% 6%,rgba(214,50,160,.5),transparent 70%),radial-gradient(90% 16% at 15% 55%,rgba(160,30,130,.4),transparent 75%),radial-gradient(100% 18% at 80% 95%,rgba(170,30,140,.45),transparent 75%),linear-gradient(180deg,#14041a 0%,#0a020d 45%,#120416 75%,#09020c 100%);border-left:1px solid rgba(201,161,90,.25);border-right:1px solid rgba(201,161,90,.25)}',
      'html.hmx-q1 #hm-legal-page .hmx-qhero{margin:0;display:flex;align-items:center;gap:12px;min-height:54px}',
      'html.hmx-q1 #hm-legal-page .hmx-qav{width:54px;height:54px;border-radius:50%;padding:3px;box-sizing:border-box;background:conic-gradient(from 200deg,#f8e3ac,#d6489f,#e0b865,#f26cba,#f8e3ac);flex:0 0 auto;box-shadow:0 6px 22px rgba(214,50,160,.35)}',
      'html.hmx-q1 #hm-legal-page .hmx-qav i{width:100%;height:100%;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid #14041a;box-sizing:border-box;font-style:normal}',
      'html.hmx-q1 #hm-legal-page .hmx-qav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
      'html.hmx-q1 #hm-legal-page .hmx-qeb{font:600 10px/1 Inter,system-ui,sans-serif;color:#e3c27a;letter-spacing:.22em;text-transform:uppercase}',
      'html.hmx-q1 #hm-legal-page .hmx-qh2{margin-top:6px;font:800 19px/1.15 Inter,system-ui,sans-serif;color:#fff;max-height:44px;overflow:hidden}',
      'html.hmx-q1 #hm-legal-page .hm-legal h2{display:none}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-sub{margin:0 0 14px;font:400 12px/1.5 Inter,system-ui,sans-serif;color:#b9aac2}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-warn{border:1px solid rgba(224,86,107,.55) !important;border-radius:20px !important;background:linear-gradient(160deg,rgba(90,14,38,.55),rgba(30,6,20,.8)) !important;padding:14px 16px !important;font:400 12.5px/1.55 Inter,system-ui,sans-serif !important;color:#f3d3da}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-warn b{color:#ff8a98}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-toc{display:flex !important;flex-direction:column;gap:8px;margin:14px 0 22px}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-toc button{height:46px;border:1px solid rgba(201,161,90,.55) !important;border-radius:14px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;color:#f4efe6 !important;font:600 13px/1.2 Inter,system-ui,sans-serif !important;padding:0 12px !important;gap:10px !important}',
      'html.hmx-q1 #hm-legal-page .hm-legal details{border:1px solid #c9a15a !important;border-radius:20px !important;background:linear-gradient(160deg,#2a0c2d,#100413) !important;margin:0 0 10px !important}',
      'html.hmx-q1 #hm-legal-page .hm-legal summary{font:700 14px/1.25 Inter,system-ui,sans-serif !important;color:#f4efe6;padding:14px !important}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-body{padding:0 16px 16px !important;color:#e6dcec}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-intro{color:#e6dcec !important;font:400 13px/1.55 Inter,system-ui,sans-serif}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-h{font:700 10px/1 Inter,system-ui,sans-serif !important;color:#e3c27a !important;letter-spacing:.2em !important;margin:16px 0 8px !important}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-law{border-left:3px solid #e3c27a !important;background:rgba(227,194,122,.07) !important;border-radius:0 12px 12px 0 !important}',
      /* v82c jaugesSocial : jauges façon réseau social (maquette 81) */
      'html.hmx-js #edit-modal.hmx-es .desire-pct-row{padding:10px 12px !important;margin:0 0 8px !important;border-radius:16px !important;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03)) !important;border:1px solid rgba(255,255,255,.1) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}',
      'html.hmx-js #edit-modal.hmx-es .desire-pct-row > label{margin:0 0 8px !important;font:650 14px/1.2 Inter,system-ui,sans-serif !important}',
      'html.hmx-js #edit-modal.hmx-es .desire-pct-row label span[id$="-val"]{font:800 13px/1 Inter,system-ui,sans-serif !important;color:#f5b4e6 !important}',
      'html.hmx-js #edit-modal.hmx-es .hmx-es-sq{position:relative;overflow:hidden;width:34px;height:34px;border-radius:11px;border:1px solid rgba(255,255,255,.35);background:var(--g,linear-gradient(150deg,#c4b5fd,#7c3aed 55%,#4c1d95));box-shadow:inset 0 -3px 6px rgba(0,0,0,.28),0 6px 14px var(--s,rgba(124,58,237,.4));color:#fff}',
      'html.hmx-js #edit-modal.hmx-es .hmx-es-sq:before{content:"";position:absolute;left:2px;right:2px;top:1px;height:48%;border-radius:10px 10px 14px 14px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0));pointer-events:none}',
      'html.hmx-js #edit-modal.hmx-es .hmx-es-sq svg{position:relative;width:19px;height:19px;stroke:#fff;fill:rgba(255,255,255,.28);filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.35))}',
      'html.hmx-js #edit-modal.hmx-es .hmx-pct{gap:9px !important}',
      'html.hmx-js #edit-modal.hmx-es .hmx-pct button{width:26px !important;height:26px !important;border-radius:50% !important;font:600 15px/1 Inter,system-ui,sans-serif !important;color:#eadcff !important;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.22),rgba(255,255,255,.05) 70%) !important;border:1px solid rgba(255,255,255,.18) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}',
      'html.hmx-js #edit-modal.hmx-es input[type=range]{height:6px !important;padding:0 !important;border:0 !important;box-sizing:border-box !important;border-radius:6px !important;background:linear-gradient(90deg,#8b5cf6 0,#ec4899 var(--p,0%),rgba(255,255,255,.1) var(--p,0%)) !important}',
      'html.hmx-js #edit-modal.hmx-es input[type=range]::-webkit-slider-thumb{width:16px !important;height:16px !important;background:radial-gradient(circle at 35% 30%,#fff,#ece4f5) !important;box-shadow:0 2px 6px rgba(0,0,0,.4),0 0 0 3px rgba(236,72,153,.3) !important}',
      'html.hmx-js #edit-modal.hmx-es input[type=range]::-moz-range-thumb{width:16px !important;height:16px !important;background:#f6efe6 !important;box-shadow:0 2px 6px rgba(0,0,0,.4),0 0 0 3px rgba(236,72,153,.3) !important}',
      'html.hmx-js #edit-modal.hmx-edit h3.hmx-js-h{display:block !important;margin:0 0 4px !important;font:800 22px/1.2 Inter,system-ui,sans-serif !important;color:#f6f0fa !important;letter-spacing:-.01em}',
      /* v82c legalCaches : chapitres floutés cachés (pas supprimés) */
      'html.hmx-lc details.hmcn-lock[id="hm-legal-ch-access"],html.hmx-lc details.hmcn-lock[id="hm-legal-ch-formats"],html.hmx-lc .lg-toc button[data-target="hm-legal-ch-access"],html.hmx-lc .lg-toc button[data-target="hm-legal-ch-formats"]{display:none !important}',
      /* v82c coachStream : Coach HoneymoonCherry façon stream (maquette 80) */
      'html.hmx-cst #my-tab-panel-coach > :not(#hmx-cst){display:none !important}',
      'html.hmx-cst #my-tab-panel-coach > #hmx-cst{display:block !important}',
      '#hmx-cst{position:relative;margin:10px 0 24px;padding:14px 12px 16px;border-radius:26px;overflow:hidden;color:#f6f0fa;font-family:Inter,system-ui,sans-serif;background:radial-gradient(130% 45% at 50% 0%,#57308a 0%,#2c1846 42%,#150c20 78%,#0e0816 100%);border:1px solid rgba(216,180,254,.18)}',
      '#hmx-cst svg.ci{width:20px;height:20px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-cst .sk{position:absolute;color:#f5d0fe;font-size:12px;opacity:.6;pointer-events:none;animation:hmxCsTw 3.2s ease-in-out infinite}',
      '@keyframes hmxCsTw{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:.8;transform:scale(1.15)}}',
      '#hmx-cst .hero{position:relative;border-radius:24px;height:200px;overflow:hidden;background:linear-gradient(155deg,rgba(168,85,247,.42),rgba(236,72,153,.16) 60%,rgba(20,10,30,.4));border:1px solid rgba(233,213,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}',
      '#hmx-cst .hero:before{content:"";position:absolute;inset:0;background:radial-gradient(60% 60% at 50% 40%,rgba(255,255,255,.12),transparent 70%)}',
      '#hmx-cst .hero img{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:min(290px,80%);animation:hmxCsFl 5s ease-in-out infinite}',
      '@keyframes hmxCsFl{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,-56%)}}',
      '#hmx-cst .live{position:absolute;right:12px;top:12px;display:flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font:800 10.5px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;background:linear-gradient(180deg,#ff5fa2,#d81b75);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 4px 14px rgba(236,72,153,.5)}',
      '#hmx-cst .live i{width:7px;height:7px;border-radius:50%;background:#fff;animation:hmxCsPu 1.6s ease-in-out infinite}',
      '@keyframes hmxCsPu{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.6)}50%{box-shadow:0 0 0 5px rgba(255,255,255,0)}}',
      '#hmx-cst .hero .t{position:absolute;left:0;right:0;bottom:62px;text-align:center;font:600 12.5px/1.3 Inter,system-ui,sans-serif;color:#f3e8ff;padding:0 10px}',
      '#hmx-cst .btns{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:8px}',
      '#hmx-cst .b1,#hmx-cst .b2{flex:1;min-width:0;height:40px;border-radius:999px;display:flex;align-items:center;justify-content:center;gap:7px;font:700 13px/1 Inter,system-ui,sans-serif;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap}',
      '#hmx-cst .b1{border:0;background:linear-gradient(180deg,#b06bff,#7c3aed 55%,#6d28d9);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -2px 5px rgba(0,0,0,.25),0 8px 20px rgba(124,58,237,.55)}',
      '#hmx-cst .b2{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}',
      '#hmx-cst .b2.on{background:rgba(232,200,119,.18);border-color:rgba(232,200,119,.6);color:#f7e3ad}',
      '#hmx-cst .b1 svg,#hmx-cst .b2 svg{width:16px;height:16px;stroke:currentColor}',
      '#hmx-cst .st{display:flex;gap:9px;overflow-x:auto;scrollbar-width:none;margin:14px -12px 12px;padding:2px 12px}#hmx-cst .st::-webkit-scrollbar{display:none}',
      '#hmx-cst .st button{flex:none;width:66px;background:none;border:0;padding:0;text-align:center;font:600 10.5px/1.2 Inter,system-ui,sans-serif;color:#eadcff;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '#hmx-cst .ring{box-sizing:border-box;width:60px;height:60px;margin:0 auto 5px;border-radius:50%;padding:2.5px;background:conic-gradient(from 200deg,#f7e3ad,#ec4899,#a855f7,#f7e3ad)}',
      '#hmx-cst .st button:not(.on) .ring{background:conic-gradient(from 200deg,rgba(247,227,173,.55),rgba(236,72,153,.55),rgba(168,85,247,.55),rgba(247,227,173,.55))}#hmx-cst .st button.on{color:#fff}',
      '#hmx-cst .ring span{box-sizing:border-box;position:relative;overflow:hidden;display:flex;width:100%;height:100%;border-radius:50%;align-items:center;justify-content:center;border:2.5px solid #1a0f28;background:radial-gradient(circle at 35% 25%,#4a2a70,#1e1230 70%)}',
      '#hmx-cst .ring span:before{content:"";position:absolute;left:9px;right:9px;top:3px;height:40%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,0))}',
      '#hmx-cst .ring svg{position:relative;width:25px;height:25px;stroke:url(#hmxCsGold);fill:url(#hmxCsGoldF);filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}',
      '#hmx-cst .post{background:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:13px;margin-bottom:10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}',
      '#hmx-cst .pu{display:flex;align-items:center;gap:9px;font:700 13px/1.2 Inter,system-ui,sans-serif}',
      '#hmx-cst .av{box-sizing:border-box;flex:none;width:38px;height:38px;border-radius:50%;padding:2px;background:conic-gradient(#f7e3ad,#ec4899,#a855f7,#f7e3ad)}#hmx-cst .av b{box-sizing:border-box;display:flex;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 35% 25%,#3a2350,#160d20);align-items:center;justify-content:center;font:800 12px/1 Inter,system-ui,sans-serif;color:#f0d79a;border:2px solid #1a0f28}',
      '#hmx-cst .pu small{display:block;font:500 11px/1.3 Inter,system-ui,sans-serif;color:#c9b6dc;margin-top:2px}#hmx-cst .vf{width:15px;height:15px;stroke:#fff;fill:#8b5cf6;vertical-align:-3px;margin-left:3px}',
      '#hmx-cst .pt{font:800 15.5px/1.3 Inter,system-ui,sans-serif;margin:11px 0 6px;color:#fff}#hmx-cst .pp{font:400 13px/1.55 Inter,system-ui,sans-serif;color:#e6dbf0;margin:0}',
      '#hmx-cst ol{margin:10px 0 0;padding:0 0 0 20px;font:400 13px/1.55 Inter,system-ui,sans-serif;color:#efe6f7}#hmx-cst ol li{margin:0 0 6px}#hmx-cst ol li::marker{color:#f0d79a;font-weight:800}',
      '#hmx-cst .more{display:none}#hmx-cst .post.open .more{display:block}',
      '#hmx-cst .src{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#hmx-cst .src a{display:inline-flex;align-items:center;gap:5px;font:600 10.5px/1.2 Inter,system-ui,sans-serif;color:#f0d79a;border-radius:10px;padding:5px 9px;background:rgba(232,200,119,.1);border:1px solid rgba(232,200,119,.35);text-decoration:none}#hmx-cst .src svg{width:12px;height:12px;stroke:#f0d79a}',
      '#hmx-cst .act{display:flex;align-items:center;gap:8px;margin-top:11px}',
      '#hmx-cst .ab{position:relative;overflow:hidden;flex:none;width:36px;height:36px;padding:0;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '#hmx-cst .ab:before{content:"";position:absolute;left:3px;right:3px;top:1px;height:45%;border-radius:10px;background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0));pointer-events:none}',
      '#hmx-cst .ab svg{position:relative;width:18px;height:18px;stroke:#f3e8ff;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}',
      '#hmx-cst .ab.on{background:linear-gradient(180deg,#ff5fa2,#d81b75);border-color:transparent}#hmx-cst .ab.on svg{fill:#fff;stroke:#fff}',
      '#hmx-cst .ab.sv.on{background:linear-gradient(180deg,#f7e3ad,#c99a4c)}#hmx-cst .ab.sv.on svg{fill:#2a1a06;stroke:#2a1a06}',
      '#hmx-cst .rd{margin-left:auto;height:36px;padding:0 14px;border:0;border-radius:999px;display:flex;align-items:center;gap:6px;font:700 12.5px/1 Inter,system-ui,sans-serif;background:linear-gradient(180deg,#f7e3ad,#c99a4c);color:#2a1a06;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 14px rgba(201,154,76,.35);cursor:pointer}#hmx-cst .rd svg{width:14px;height:14px;stroke:#2a1a06;transition:transform .2s}#hmx-cst .post.open .rd svg{transform:rotate(90deg)}',
      '#hmx-cst .note{margin:4px 2px 0;font:400 11.5px/1.5 Inter,system-ui,sans-serif;color:#b9a8c9;text-align:center}',
      '#hmx-cst .empty{padding:22px 10px;text-align:center;color:#cdb8e6;font:500 13px/1.5 Inter,system-ui,sans-serif}',
      '@media (min-width:701px){#hmx-cst{max-width:620px;margin-left:auto;margin-right:auto;padding:18px 18px 20px}#hmx-cst .hero{height:230px}#hmx-cst .st{margin-left:0;margin-right:0;padding:2px 0}}',
      '@media (prefers-reduced-motion:reduce){#hmx-cst .sk,#hmx-cst .hero img,#hmx-cst .live i{animation:none}}',
      /* v82m connexionOrdi : pages de connexion Membre + Créatrice sur ORDI (maquettes 104-105) — la carte blanche est le formulaire lui-même, texte de gauche en position fixe */
      '.hmx-cdl,.hmx-cdh{display:none}',
      '@media (min-width:1024px){' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card{display:block !important;position:relative !important;box-sizing:border-box !important;width:520px !important;max-width:520px !important;min-height:0 !important;height:auto !important;margin:140px max(56px,calc((100vw - 1220px) / 2 + 56px)) 60px auto !important;padding:34px !important;background:#fff !important;border:0 !important;border-radius:28px !important;box-shadow:0 40px 90px rgba(10,4,30,.45) !important;transform:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card::before,html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card::after{display:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cdl{display:block;position:fixed;left:max(56px,calc((100vw - 1220px) / 2 + 56px));top:150px;width:min(470px,calc(100vw - 520px - 200px));color:#fff;font-family:Inter,system-ui,sans-serif;z-index:2}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cdh{display:flex;align-items:center;gap:14px;margin:0 0 22px;font-family:Inter,system-ui,sans-serif;color:#241338}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec{position:fixed !important;left:max(56px,calc((100vw - 1220px) / 2 + 56px));width:min(470px,calc(100vw - 520px - 200px));box-sizing:border-box;margin:0 !important;z-index:2;background:rgba(255,255,255,.07) !important;border:1px solid rgba(255,255,255,.18) !important;box-shadow:none !important;border-radius:18px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec b{color:#fff !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec .p{color:#d6c6e8 !important;opacity:1 !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec .s{color:#e8c877 !important;background:rgba(232,200,119,.12) !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body{display:block !important;position:relative !important;box-sizing:border-box !important;width:520px !important;max-width:520px !important;min-height:0 !important;height:auto !important;margin:140px max(56px,calc((100vw - 1220px) / 2 + 56px)) 60px auto !important;padding:34px !important;background:#fff !important;border:0 !important;border-radius:28px !important;box-shadow:0 40px 90px rgba(10,4,30,.45) !important;transform:none !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body::before,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body::after{display:none !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-cdl{display:block;position:fixed;left:max(56px,calc((100vw - 1220px) / 2 + 56px));top:150px;width:min(470px,calc(100vw - 520px - 200px));color:#fff;font-family:Inter,system-ui,sans-serif;z-index:2}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-cdh{display:flex;align-items:center;gap:14px;margin:0 0 22px;font-family:Inter,system-ui,sans-serif;color:#241338}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec{position:fixed !important;left:max(56px,calc((100vw - 1220px) / 2 + 56px));width:min(470px,calc(100vw - 520px - 200px));box-sizing:border-box;margin:0 !important;z-index:2;background:rgba(255,255,255,.07) !important;border:1px solid rgba(255,255,255,.18) !important;box-shadow:none !important;border-radius:18px !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec b{color:#fff !important}html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec .p{color:#d6c6e8 !important;opacity:1 !important}html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec .s{color:#e8c877 !important;background:rgba(232,200,119,.12) !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxchip,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-badge{position:fixed !important;left:max(56px,calc((100vw - 1220px) / 2 + 56px));z-index:2;margin:0 !important;padding:9px 16px !important;border-radius:999px !important;background:rgba(52,211,153,.14) !important;border:1px solid rgba(52,211,153,.5) !important;color:#a7f3d0 !important;box-shadow:none !important;width:auto !important;max-width:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxchip *,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-badge *{color:#a7f3d0 !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxcard,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-qfc{margin:0 !important;padding:0 !important;background:transparent !important;border:0 !important;box-shadow:none !important;width:auto !important;max-width:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #creator-err,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-err{margin:10px 0 0 !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card #creator-email,html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card #creator-pass,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body #member-login-id,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body #member-login-pass{height:54px !important;min-height:54px !important;border-radius:16px !important;border:1.5px solid #e4daf3 !important;background-color:#faf8fe !important;font:500 15px/1 Inter,system-ui,sans-serif !important;color:#241338 !important;box-sizing:border-box !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card .hmx-cpb,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .hmx-cpb{top:50% !important;transform:translateY(-50%) !important;height:38px !important;border-radius:12px !important;background:#fff !important;border:1px solid #e4daf3 !important;box-shadow:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card .hmx-cxlb,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .hmx-qfc label{font:800 11.5px/1 Inter,system-ui,sans-serif !important;letter-spacing:.14em !important;color:#6d5a8a !important;margin:16px 0 8px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxchip::before,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-badge::before{content:"" !important;display:inline-block !important;flex:0 0 16px !important;width:16px !important;height:16px !important;margin-right:8px;vertical-align:-3px;opacity:1 !important;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23a7f3d0%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m5 12 5 5L20 7%27/%3E%3C/svg%3E") no-repeat center/16px 16px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxchip > svg{display:none !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .modal-actions{display:block !important;width:100% !important;max-width:none !important;margin:22px 0 0 !important;padding:0 !important;box-sizing:border-box !important;border-top:0 !important;background:transparent !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #creator-submit{margin-top:22px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #creator-submit,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .modal-actions #member-login-submit{display:flex !important;align-items:center !important;justify-content:center !important;gap:8px;color:#fff !important;background:linear-gradient(180deg,#a855f7,#7c3aed 60%,#6d28d9) !important;border:0 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 12px 26px rgba(124,58,237,.4) !important;width:100% !important;max-width:none !important;height:56px !important;min-height:56px !important;margin:0 !important;border-radius:999px !important;font:800 16px/1 Inter,system-ui,sans-serif !important;box-sizing:border-box !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #creator-forgot-link,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > #member-forgot-link{display:block !important;width:100% !important;text-align:center !important;margin:16px 0 0 !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #show-creator-signup,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-switch-row{display:block !important;width:100% !important;text-align:center !important;margin:8px 0 0 !important;padding:0 !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card #creator-email{padding-left:46px !important;background:#faf8fe url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%238b6bc2%27 stroke-width=%271.9%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Crect x=%272%27 y=%274%27 width=%2720%27 height=%2716%27 rx=%272%27/%3E%3Cpath d=%27m22 6-10 7L2 6%27/%3E%3C/svg%3E") no-repeat 15px center / 19px 19px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg{background:radial-gradient(60% 45% at 12% 6%,rgba(122,70,214,.8) 0%,transparent 70%),radial-gradient(55% 45% at 92% 20%,rgba(90,72,196,.7) 0%,transparent 70%),radial-gradient(60% 50% at 30% 96%,rgba(236,72,153,.3) 0%,transparent 70%),linear-gradient(180deg,#3a2468 0%,#2a1a4e 55%,#1e1338 100%) !important;overflow-y:auto !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #hm-mem-scroller{background:radial-gradient(60% 45% at 12% 6%,rgba(122,70,214,.8) 0%,transparent 70%),radial-gradient(55% 45% at 92% 20%,rgba(90,72,196,.7) 0%,transparent 70%),radial-gradient(60% 50% at 30% 96%,rgba(236,72,153,.3) 0%,transparent 70%),linear-gradient(180deg,#3a2468 0%,#2a1a4e 55%,#1e1338 100%) !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #hm-mem-scroller{padding-top:0 !important}html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #hm-mem-scroller > main{display:block !important;width:100% !important;max-width:none !important;margin:0 !important;padding:1px 0 0 !important;min-height:100vh !important;background:transparent !important}' +
        'html.hmx-cd.hmx-cdm.hmx-ql #vitrine-shell > .topbar{visibility:hidden !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxtop,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd{left:0 !important;right:0 !important;width:100% !important;max-width:none !important;transform:none !important;height:84px !important;padding:0 40px !important;background:transparent !important;border:0 !important;box-shadow:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxtop .hmx-cxhero,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-qhero{display:none !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxtop .hmx-cxhd{height:84px !important;padding:0 !important;background:transparent !important;border:0 !important}' +
        'html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd{display:flex !important;align-items:center}html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-cxpill{right:40px !important;top:24px !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxbk .l,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-qbk > span:not(.hmx-bk){color:#fff !important;font-weight:700 !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxbk .b,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-qbk .hmx-bk{width:44px !important;height:44px !important;border-radius:14px !important;background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.22) !important;box-shadow:none !important;color:#fff !important}' +
        'html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxpb,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-cxpb{height:42px !important;background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.22) !important;color:#fff !important;box-shadow:none !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg .hmx-cxpb *,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #hmx-qm > .hmx-qhd .hmx-cxpb *{color:#fff !important}' +
        '.hmx-cdl img{height:52px;width:auto;display:block;margin:0 0 34px}.hmx-cdl .k{font:800 13px/1 Inter,system-ui,sans-serif;letter-spacing:.2em;color:#e9d5ff;margin:0 0 10px;text-transform:uppercase}' +
        '.hmx-cdl .t{font:800 58px/1.02 Inter,system-ui,sans-serif;letter-spacing:-.03em;margin:0 0 18px;color:#fff}.hmx-cdl .d{font:400 17px/1.6 Inter,system-ui,sans-serif;color:#ddd0ec;margin:0;max-width:460px}' +
        '.hmx-cdh .a{width:54px;height:54px;border-radius:17px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(145deg,#c084fc,#7c3aed);box-shadow:0 8px 18px rgba(124,58,237,.35);flex:0 0 auto}.hmx-cdh .a svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
        '.hmx-cdh b{display:block;font:800 24px/1.15 Inter,system-ui,sans-serif;color:#241338}.hmx-cdh small{display:block;font:500 13px/1.3 Inter,system-ui,sans-serif;color:#7a6a92;margin-top:2px}}',
      /* v82n réglages fins connexion ordi (maquettes 104-105) */
      '@media (min-width:1024px){html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-cxchip,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .member-badge{font:700 15px/1.2 Inter,system-ui,sans-serif !important;padding:12px 22px !important;border-radius:999px !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec{width:470px !important;max-width:470px !important;padding:20px 24px !important;border-radius:16px !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec b,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec b{font:700 15px/1.3 Inter,system-ui,sans-serif !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > .hmx-csec .p,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body > .hmx-csec .p{font:400 14px/1.45 Inter,system-ui,sans-serif !important;color:#cfc3e0 !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card .hmx-cxnote,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .member-note{margin:12px 0 26px !important;font-size:13.5px !important;line-height:1.5 !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card #creator-forgot-link,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body #member-forgot-link{text-decoration:none !important;font-weight:600 !important;color:#7c3aed !important;margin-top:18px !important}html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card .hmx-cpb,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .hmx-cpb{font:500 15px/1 Inter,system-ui,sans-serif !important;color:#8a7ea0 !important}}',
      /* v82o bouton Entrer / Se connecter plus petit et centré sur ordi (maquettes 106-107) */
      '@media (min-width:1024px){html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card #creator-submit,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body #member-login-submit,html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card > #creator-submit,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .modal-actions > #member-login-submit{height:46px !important;min-height:46px !important;width:66% !important;max-width:66% !important;margin-left:auto !important;margin-right:auto !important;display:flex !important;font-size:15px !important;padding:0 !important}html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body .modal-actions{display:flex !important;justify-content:center !important}}',
      /* v82p pages connexion ordi figées + carte à la hauteur du logo (maquettes 108-109) */
      '@media (min-width:1024px) and (min-height:600px){html.hmx-cd.hmx-cx.hmx-ps #creator-gate.hmx-cxg #creator-login-view.gate-card,html.hmx-cd.hmx-cdm.hmx-cxl.hmx-q2.hmx-ps #member-shell.hmx-ql #member-modal-body{position:fixed !important;top:max(84px,calc(50vh - 228px)) !important;right:max(56px,calc((100vw - 1220px) / 2 + 56px)) !important;left:auto !important;margin:0 !important;z-index:5 !important}html.hmx-cd.hmx-cx.hmx-ps .hmx-cdl,html.hmx-cd.hmx-cdm .hmx-cdl{top:calc(max(84px,calc(50vh - 228px)) + 34px) !important}html.hmx-cd.hmx-cdlock,html.hmx-cd.hmx-cdlock body,html.hmx-cd.hmx-cdm.hmx-cdlock #hm-mem-scroller,html.hmx-cd.hmx-cdlock #creator-gate{overflow:hidden !important;overscroll-behavior:none !important}}',
      /* v82j menuReseau : Menu aux couleurs de l'accueil (maquettes 102-103) */
      'html.hmx-bs.hmx-mnr .burger-panel{background:radial-gradient(60% 45% at 12% 6%,rgba(122,70,214,.8) 0%,transparent 70%),radial-gradient(55% 45% at 92% 20%,rgba(90,72,196,.7) 0%,transparent 70%),radial-gradient(60% 50% at 70% 96%,rgba(236,72,153,.3) 0%,transparent 70%),linear-gradient(180deg,#3a2468 0%,#2a1a4e 55%,#1e1338 100%) !important}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-top{height:auto;flex-wrap:wrap;padding:16px 16px 0;margin-bottom:18px}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-bk{width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);box-shadow:none;color:#fff}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-sp{display:none}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-tt{order:3;flex:1 0 100%;margin-top:18px;font:800 32px/1.08 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#fff}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-tt em{font-style:normal;color:#c084fc}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-row{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-row:hover{background:rgba(255,255,255,.11)}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-st{box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 18px rgba(0,0,0,.25)}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-tx b{color:#fff;font-weight:800;font-size:17px}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-tx > span{color:#d6c6e8}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-cv{color:#e9d5ff}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-bg{display:none}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-bar{background:rgba(20,12,36,.5);border-top:1px solid rgba(255,255,255,.12)}',
      'html.hmx-bs.hmx-mnr #hmx-bs .bs-home{color:#e9d5ff}',
      '@media (min-width:900px){html.hmx-bs.hmx-mnr .burger-panel{left:0 !important;right:0 !important;top:0 !important;bottom:0 !important;width:100vw !important;max-width:none !important;height:100vh !important;max-height:none !important;margin:0 !important;border-radius:0 !important}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-top{padding:22px 40px 0}html.hmx-bs.hmx-mnr #hmx-bs .bs-bk{width:48px;height:48px;border-radius:16px}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-tt{text-align:center;font-size:52px;margin-top:0}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;align-content:center;width:100%;max-width:1040px;margin:0 auto;padding:0 40px 60px;box-sizing:border-box}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-row{position:relative;overflow:hidden;width:100%;margin:0;height:300px;padding:30px;border-radius:28px;flex-direction:column;align-items:flex-start;gap:0}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-st{width:76px;height:76px;border-radius:23px}html.hmx-bs.hmx-mnr #hmx-bs .bs-st svg{width:34px;height:34px}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-tx{flex:0 0 auto;margin-top:auto;position:relative;text-align:left}html.hmx-bs.hmx-mnr #hmx-bs .bs-tx b{font-size:32px}html.hmx-bs.hmx-mnr #hmx-bs .bs-tx > span{font-size:16px;margin-top:6px}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-cv{position:absolute;right:26px;bottom:30px;width:46px;height:46px;border-radius:50%;align-items:center;justify-content:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25)}html.hmx-bs.hmx-mnr #hmx-bs .bs-cv svg{width:20px;height:20px}' +
        'html.hmx-bs.hmx-mnr #hmx-bs .bs-bg{display:block;position:absolute;right:-30px;top:-30px;width:220px;height:220px;opacity:.09;color:#fff;pointer-events:none}html.hmx-bs.hmx-mnr #hmx-bs .bs-bg svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}}',
      /* v82f accueilPremium — commun ordi + mobile : espaces publicité, détails des cartes créatrices */
      '.hmx-ap-ad{display:none}',
      'html.hmx-ap .hmx-ap-ad{position:relative;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;border-radius:20px;border:1px dashed rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#efe3fa;font-family:Inter,system-ui,sans-serif;padding:30px 14px 14px}',
      'html.hmx-ap .hmx-ap-ad .lb{position:absolute;left:12px;top:10px;font:800 10px/1 Inter,system-ui,sans-serif;letter-spacing:.14em;color:#fff;background:rgba(0,0,0,.4);padding:5px 8px;border-radius:7px}',
      'html.hmx-ap .hmx-ap-ad b{font:800 14px/1.3 Inter,system-ui,sans-serif;color:#fff}',
      'html.hmx-ap .hmx-ap-ad small{font:500 12px/1.4 Inter,system-ui,sans-serif;color:#d6c6e8}',
      'html.hmx-ap .hmx-ap-ad a{font:700 12px/1.4 Inter,system-ui,sans-serif;color:#f0d79a;text-decoration:none}',
      'html.hmx-ap .hmx-ap-ad svg{width:26px;height:26px;fill:none;stroke:#e9d5ff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;margin-bottom:2px}',
      'html.hmx-ap .hmx-ap-x{display:none}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-x{display:block}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bg{position:absolute;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;gap:6px;z-index:3;pointer-events:none}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bg span{height:22px;padding:0 8px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;font:700 10.5px/1 Inter,system-ui,sans-serif;background:rgba(0,0,0,.45);color:#fff;white-space:nowrap}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bg .vf{color:#f0d79a;border:1px solid rgba(232,200,119,.5)}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bg .ol i{width:6px;height:6px;border-radius:50%;background:#34d399}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-st{display:flex;gap:14px;padding:8px 12px 0;font:500 12px/1 Inter,system-ui,sans-serif;color:#d6c6e8}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-st b{color:#fff;font-weight:800}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bt{display:flex;gap:8px;padding:10px 12px 12px}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bt button{flex:1;height:36px;border-radius:999px;font:700 13px/1 Inter,system-ui,sans-serif;cursor:pointer}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bt .e{border:0;background:linear-gradient(180deg,#f7e3ad,#c99a4c);color:#2a1a06}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv .hmx-ap-bt .f{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.25);color:#fff}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv.hmx-ap-on > .en{display:none !important}',
      'html.hmx-ap.hmx-ah .hmx-ah-cv.hmx-ap-on .ph2{position:relative}',
      /* v82f — MOBILE : grandes vignettes qui défilent au doigt */
      '@media (max-width:1023px){html.hmx-ap.hmx-ah #vitrine-teaser-row,html.hmx-ap.hmx-ah #vitrine-grid-row1{display:flex !important;overflow-x:auto !important;scroll-snap-type:x mandatory !important;gap:12px !important;padding:0 2px 8px !important;scrollbar-width:none}' +
        'html.hmx-ap.hmx-ah #vitrine-teaser-row::-webkit-scrollbar,html.hmx-ap.hmx-ah #vitrine-grid-row1::-webkit-scrollbar{display:none}' +
        'html.hmx-ap.hmx-ah #vitrine-teaser-row > .hm-reel-item,html.hmx-ap.hmx-ah #vitrine-teaser-row > .hmx-ah-pad,html.hmx-ap.hmx-ah #vitrine-grid-row1 > .hmx-ah-cv,html.hmx-ap.hmx-ah #vitrine-grid-row1 > .hmx-ah-tp{flex:0 0 78% !important;max-width:78% !important;scroll-snap-align:start}' +
        'html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-pc,html.hmx-ap.hmx-ah #vitrine-teaser-row .teaser-strip-card{height:220px !important}' +
        'html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-cv,html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-tp{height:340px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc em,html.hmx-ap.hmx-ah .hmx-fd-tp em{font-size:12px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc button,html.hmx-ap.hmx-ah .hmx-fd-tp button{height:32px !important;padding:0 14px !important;font-size:13px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-cv .t{padding:12px 12px 8px !important}html.hmx-ap.hmx-ah .hmx-ah-cv .av{width:38px !important;height:38px !important;font-size:16px !important}html.hmx-ap.hmx-ah .hmx-ah-cv .nm b{font-size:15px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-cv .ph2{margin:0 10px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ap-box{display:none !important}html.hmx-ap.hmx-ah .hmx-ap-ban,html.hmx-ap.hmx-ah .hmx-ap-ban2{min-height:100px;margin:18px 0 0}html.hmx-ap.hmx-ah .hmx-ap-ban2{margin-bottom:24px}}',
      /* v82f — ORDI : mise en page large et plus claire */
      '@media (min-width:1024px){html.hmx-ap.hmx-ah body{background:linear-gradient(180deg,#3a2468 0%,#2a1a4e 50%,#1e1338 100%) fixed !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell{max-width:none !important;width:100% !important;margin-left:0 !important;margin-right:0 !important;box-sizing:border-box;background:radial-gradient(60% 50% at 12% 6%,rgba(122,70,214,.75) 0%,transparent 70%),radial-gradient(55% 45% at 92% 16%,rgba(90,72,196,.7) 0%,transparent 70%),radial-gradient(60% 50% at 70% 96%,rgba(236,72,153,.28) 0%,transparent 70%),linear-gradient(180deg,#3a2468 0%,#2a1a4e 50%,#1e1338 100%) !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g{display:grid !important;grid-template-columns:minmax(0,400px) minmax(0,1fr);column-gap:36px;align-items:start;box-sizing:border-box;width:100% !important;max-width:1344px !important;margin:0 auto !important;padding:14px 32px 30px !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > *{grid-column:1 / -1;min-width:0}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .hero{grid-column:1;grid-row:1;margin:0 !important;border-radius:26px;overflow:hidden;border:1px solid rgba(233,213,255,.18);background:linear-gradient(160deg,rgba(124,58,237,.3),rgba(236,72,153,.08) 60%,rgba(255,255,255,.03)) !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .hmx-ap-box{grid-column:1;grid-row:2 / span 2;margin:18px 0 0;height:270px}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > #vitrine-teaser-section{grid-column:2;grid-row:1;margin:0 !important;padding:0 !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .hmx-ap-ban{grid-column:2;grid-row:2;margin:22px 0 0;height:110px}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .creator-carousel-section{grid-column:2;grid-row:3;margin:26px 0 0 !important;padding:0 !important;border-top:0 !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .hmx-ah-soc{grid-row:4;margin:34px 0 0 !important;gap:18px !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .vitrine-legal-row{grid-row:5;margin-top:26px !important}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .foot{grid-row:6}' +
        'html.hmx-ap.hmx-ah #vitrine-shell main.hmx-ap-g > .hmx-ap-ban2{display:none !important}' +
        'html.hmx-ap.hmx-ah #vitrine-teaser-row,html.hmx-ap.hmx-ah #vitrine-grid-row1{gap:18px !important;margin-top:14px !important}' +
        'html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-pc,html.hmx-ap.hmx-ah #vitrine-teaser-row .teaser-strip-card{height:250px !important;border-radius:20px !important}' +
        'html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-cv,html.hmx-ap.hmx-ah.hmx-fd .hmx-ah-tp{height:360px !important;border-radius:22px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc .hmx-fd-ic,html.hmx-ap.hmx-ah .hmx-fd-tp .hmx-fd-ic{width:64px !important;height:64px !important;border-radius:20px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc em,html.hmx-ap.hmx-ah .hmx-fd-tp em{font-size:13px !important;margin-bottom:12px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc button,html.hmx-ap.hmx-ah .hmx-fd-tp button{height:36px !important;padding:0 16px !important;font-size:13.5px !important}' +
        'html.hmx-ap.hmx-ah .hmx-fd-pc{padding-bottom:18px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-cv .t{padding:14px 14px 10px !important}html.hmx-ap.hmx-ah .hmx-ah-cv .av{width:42px !important;height:42px !important;font-size:17px !important}html.hmx-ap.hmx-ah .hmx-ah-cv .nm b{font-size:16px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-cv .ph2{margin:0 12px !important;border-radius:14px !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-sc{height:96px !important;flex-direction:row !important;justify-content:flex-start !important;gap:16px !important;padding:0 22px !important;border-radius:20px !important;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05)) !important;border-color:rgba(232,200,119,.4) !important;text-align:left !important}' +
        'html.hmx-ap.hmx-ah .hmx-ah-sc .st{width:52px !important;height:52px !important;border-radius:16px !important;flex:0 0 auto}' +
        'html.hmx-ap.hmx-ah .hmx-ah-sc b{font-size:17px !important}html.hmx-ap.hmx-ah .hmx-ah-sc .v{font-size:13px !important;margin-left:-6px}' +
        'html.hmx-ap.hmx-ah .hmx-ah-sc{display:grid !important;grid-template-columns:52px 1fr;grid-template-rows:auto auto;column-gap:16px;align-content:center}html.hmx-ap.hmx-ah .hmx-ah-sc .st{grid-row:1 / span 2}html.hmx-ap.hmx-ah .hmx-ah-sc b{align-self:end}html.hmx-ap.hmx-ah .hmx-ah-sc .v{align-self:start;margin-left:0}}',
      /* v82h — ORDI : header sur toute la largeur + pastille Bienvenue style réseau social au-dessus du hero (sans « en ligne ») */
      '@media (min-width:1024px){html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell > .topbar{left:0 !important;right:0 !important;width:auto !important;max-width:none !important;margin-left:0 !important;margin-right:0 !important;padding-left:40px !important;padding-right:40px !important;box-sizing:border-box !important;background:rgba(30,18,56,.62) !important;border-bottom:1px solid rgba(255,255,255,.1) !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell > .topbar:not(.topbar-hidden){transform:none !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > #hm-welcome-pill{grid-column:1;grid-row:1;margin:0 0 14px !important;width:auto !important;max-width:none !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;position:static !important;transform:none !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > #hm-welcome-pill .hm-welcome-inner{display:flex !important;align-items:center !important;gap:12px !important;width:100% !important;box-sizing:border-box !important;padding:10px 16px 10px 10px !important;border-radius:18px !important;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.05)) !important;border:1px solid rgba(255,255,255,.18) !important;box-shadow:0 10px 24px rgba(0,0,0,.2) !important;font:600 15px/1.35 Inter,system-ui,sans-serif !important;color:#fff !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > #hm-welcome-pill .hm-welcome-ico{flex:none !important;width:46px !important;height:46px !important;border-radius:50% !important;display:flex !important;align-items:center !important;justify-content:center !important;border:2.5px solid transparent !important;background:linear-gradient(#2a1840,#2a1840) padding-box,conic-gradient(#f7e3ad,#ec4899,#a855f7,#f7e3ad) border-box !important;font:800 17px/1 Inter,system-ui,sans-serif !important;color:#f0d79a !important;box-shadow:none !important;text-transform:uppercase}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > #hm-welcome-pill b{color:#f0d79a !important;font-weight:800 !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .hero{grid-row:2 !important}html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .hmx-ap-box{grid-row:3 / span 2 !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > #vitrine-teaser-section{grid-row:1 / span 2 !important}html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .hmx-ap-ban{grid-row:3 !important}html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .creator-carousel-section{grid-row:4 !important}' +
        'html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .hmx-ah-soc{grid-row:5 !important}html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .vitrine-legal-row{grid-row:6 !important}html.hmx-ap.hmx-ah.hmx-ap-gd #vitrine-shell main.hmx-ap-g > .foot{grid-row:7 !important}}',
      /* v82d coachRing : Coach — recherche, anneau incliné, stream tapé mot par mot (maquettes 92 à 96) */
      'html.hmx-cr #my-tab-panel-coach > :not(#hmx-cr){display:none !important}',
      'html.hmx-cr #my-tab-panel-coach > #hmx-cr{display:block !important}',
      '#hmx-cr{margin:6px 0 28px;color:#f6f0fa;font-family:Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}',
      '#hmx-cr svg.ci{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-cr button{font-family:inherit;cursor:pointer}',
      '#hmx-cr .cr-sr{height:46px;border-radius:999px;display:flex;align-items:center;gap:10px;padding:0 5px 0 16px;background:#17111f;border:1px solid rgba(255,255,255,.14)}',
      '#hmx-cr .cr-sr:focus-within{border-color:rgba(168,85,247,.7);box-shadow:0 0 0 3px rgba(168,85,247,.18)}',
      '#hmx-cr .cr-sr svg{width:18px;height:18px;color:#cbb8dc;flex:none}',
      '#hmx-cr .cr-sr input{flex:1;min-width:0;height:100%;background:transparent !important;border:0 !important;outline:0;color:#fff;font:500 15px Inter,system-ui,sans-serif;padding:0 !important;box-shadow:none !important}',
      '#hmx-cr .cr-sr input::placeholder{color:#8f7fa0}',
      '#hmx-cr .cr-sr button{flex:none;height:36px;padding:0 16px;border:0;border-radius:999px;font:700 13px Inter,system-ui,sans-serif;color:#fff;background:linear-gradient(180deg,#a855f7,#7c3aed)}',
      '#hmx-cr .cr-ch{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;padding:10px 0 2px}#hmx-cr .cr-ch::-webkit-scrollbar{display:none}',
      '#hmx-cr .cr-ch button{flex:none;height:32px;padding:0 13px;border-radius:999px;display:flex;align-items:center;gap:6px;font:600 12.5px Inter,system-ui,sans-serif;color:#e3d6ee;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}',
      '#hmx-cr .cr-ch button small{font:600 10.5px Inter,system-ui,sans-serif;opacity:.6}',
      '#hmx-cr .cr-ch button.on{background:#f3eef8;color:#1a1024;border-color:transparent}',
      '#hmx-cr .cr-ring{position:relative;height:330px;overflow:hidden;touch-action:pan-y}#hmx-cr.wide .cr-ring{height:380px}',
      '#hmx-cr .cr-orb{position:absolute;left:50%;top:50%;border-radius:50%;border:1px dashed rgba(168,85,247,.32);pointer-events:none;transform:translate(-50%,-50%) rotate(-10deg)}',
      '#hmx-cr .cr-cd{position:absolute;left:0;top:0;box-sizing:border-box;width:116px;height:76px;padding:8px 9px;border-radius:14px;text-align:left;color:#fff;background:linear-gradient(180deg,#23172f,#140d1c);border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 24px rgba(0,0,0,.45);will-change:transform,opacity}',
      '#hmx-cr.wide .cr-cd{width:132px;height:84px}',
      '#hmx-cr .cr-cd svg.ci{width:16px;height:16px;color:#e8d6b0}',
      '#hmx-cr .cr-cd em{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:700 11px/1.25 Inter,system-ui,sans-serif;font-style:normal;margin-top:4px}',
      '#hmx-cr .cr-cd small{display:block;margin-top:3px;font:500 9.5px Inter,system-ui,sans-serif;color:#b9a8c9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#hmx-cr .cr-cd.f{border-color:#a855f7;box-shadow:0 0 0 1px #a855f7,0 14px 34px rgba(124,58,237,.45)}',
      '#hmx-cr .cr-cd .sl{position:absolute;inset:-5px;width:calc(100% + 10px);height:calc(100% + 10px);pointer-events:none;opacity:0;transition:opacity .3s}',
      '#hmx-cr .cr-cd.sel .sl{opacity:1}#hmx-cr .cr-cd.sel .sl rect{animation:hmxCrDash 1.2s linear infinite}',
      '@keyframes hmxCrDash{to{stroke-dashoffset:-24}}',
      '#hmx-cr .cr-ar{position:absolute;z-index:60;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:none;filter:drop-shadow(0 4px 10px rgba(124,58,237,.35))}#hmx-cr.wide .cr-ar{width:38px;height:38px}',
      '#hmx-cr .cr-ar svg{width:100%;height:100%;display:block;transition:transform .6s cubic-bezier(.3,.7,.2,1)}',
      '#hmx-cr .cr-ar.bl{left:6px;bottom:6px}#hmx-cr .cr-ar.bl svg{transform:scaleX(-1)}#hmx-cr .cr-ar.tr{right:6px;top:6px}',
      '#hmx-cr .cr-ar.bl.spin svg{transform:scaleX(-1) rotate(360deg)}#hmx-cr .cr-ar.tr.spin svg{transform:rotate(360deg)}',
      '#hmx-cr .cr-ar:focus-visible{outline:2px solid #a855f7;outline-offset:2px}',
      '#hmx-cr .cr-ct{margin:2px 0 0;text-align:center;font:600 11.5px Inter,system-ui,sans-serif;color:#b9a8c9}',
      '#hmx-cr .cr-empty{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;color:#cdb8e6;font:500 14px/1.5 Inter,system-ui,sans-serif;padding:0 20px}',
      '#hmx-cr .cr-wrap{margin-top:12px}#hmx-cr.wide .cr-wrap{display:flex;gap:20px;align-items:stretch}',
      '#hmx-cr .cr-main{min-width:0}#hmx-cr.wide .cr-main{flex:1}',
      '#hmx-cr .cr-pl{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:4/5;background:linear-gradient(180deg,#1b1228,#110b18);border:1px solid rgba(255,255,255,.1)}#hmx-cr.wide .cr-pl{aspect-ratio:16/9}',
      '#hmx-cr .cr-lv{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:6px;background:rgba(236,72,153,.15);border:1px solid rgba(236,72,153,.5);font:800 10px/1 Inter,system-ui,sans-serif;letter-spacing:.05em;color:#f9a8d4}',
      '#hmx-cr .cr-lv i{width:6px;height:6px;border-radius:50%;background:#ec4899;animation:hmxCrBl 1.6s ease-in-out infinite}@keyframes hmxCrBl{50%{opacity:.25}}',
      '#hmx-cr .cr-stp{position:absolute;right:14px;top:17px;font:600 11px Inter,system-ui,sans-serif;color:#b9a8c9}',
      '#hmx-cr .cr-tx{position:absolute;left:22px;right:68px;top:50%;transform:translateY(-50%)}#hmx-cr.wide .cr-tx{left:56px;right:110px}',
      '#hmx-cr .cr-kk{font:700 11px/1.4 Inter,system-ui,sans-serif;letter-spacing:.12em;color:#c9a96a;text-transform:uppercase;margin-bottom:12px}',
      '#hmx-cr .cr-ty{font:600 21px/1.45 Inter,system-ui,sans-serif;color:#fff;min-height:2.9em}#hmx-cr.wide .cr-ty{font-size:28px}',
      '#hmx-cr .cr-cur{display:inline-block;width:2px;height:1.05em;background:#f9a8d4;vertical-align:-3px;margin-left:3px;box-shadow:0 0 8px #ec4899;animation:hmxCrBl 1s steps(1) infinite}',
      '#hmx-cr .cr-rl{position:absolute;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:12px;align-items:center}',
      '#hmx-cr .cr-rb{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:0;border:0;background:none;font:600 10px Inter,system-ui,sans-serif;color:#e7dcf1}',
      '#hmx-cr .cr-rb i{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);transition:transform .25s cubic-bezier(.3,1.6,.5,1),background .25s}',
      '#hmx-cr .cr-rb svg.ci{width:19px;height:19px;color:#fff}',
      '#hmx-cr .cr-rb.on i{background:linear-gradient(180deg,#a855f7,#ec4899);border-color:transparent;box-shadow:0 0 18px rgba(236,72,153,.5)}#hmx-cr .cr-rb.on svg.ci{fill:#fff}',
      '#hmx-cr .cr-rb.pp i{transform:scale(1.25) rotate(-12deg)}',
      '#hmx-cr .cr-pop{position:absolute;right:40px;top:0;font:800 13px Inter,system-ui,sans-serif;color:#f9a8d4;pointer-events:none;animation:hmxCrPop .9s ease-out forwards}@keyframes hmxCrPop{from{opacity:1;transform:translateY(6px)}to{opacity:0;transform:translateY(-22px)}}',
      '#hmx-cr .cr-bt{position:absolute;left:14px;right:14px;bottom:14px;display:flex;align-items:center;gap:10px}',
      '#hmx-cr .cr-cb{flex:none;width:34px;height:34px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff}#hmx-cr .cr-cb svg.ci{width:16px;height:16px}#hmx-cr .cr-cb.p svg.ci{fill:#fff}',
      '#hmx-cr .cr-bar{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}#hmx-cr .cr-bar u{display:block;height:100%;width:0;background:linear-gradient(90deg,#a855f7,#ec4899);transition:width .25s linear}',
      '#hmx-cr .cr-ti{margin:12px 0 0;font:800 16px/1.3 Inter,system-ui,sans-serif;color:#fff}#hmx-cr.wide .cr-ti{font-size:18px}',
      '#hmx-cr .cr-so{margin:6px 0 0;font:400 13px/1.5 Inter,system-ui,sans-serif;color:#fff}',
      '#hmx-cr .cr-side{margin-top:16px}#hmx-cr.wide .cr-side{margin-top:0;width:340px;flex:none;position:relative}',
      '#hmx-cr .cr-side h4{margin:0 0 10px;font:800 14px Inter,system-ui,sans-serif;color:#fff}#hmx-cr .cr-side h4 small{font:500 11px Inter,system-ui,sans-serif;color:#b9a8c9}',
      '#hmx-cr .cr-ls{max-height:540px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(168,85,247,.4) transparent;padding-right:4px}#hmx-cr.wide .cr-ls{position:absolute;top:30px;left:0;right:0;bottom:0;max-height:none}',
      '#hmx-cr .cr-it{display:flex;gap:10px;margin-bottom:10px;width:100%;padding:0;border:0;background:none;text-align:left;color:#fff}',
      '#hmx-cr .cr-th{position:relative;flex:none;width:140px;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:linear-gradient(180deg,#22162f,#130c1b);border:1px solid rgba(255,255,255,.08)}',
      '#hmx-cr .cr-th svg.ci{position:absolute;left:10px;top:8px;width:18px;height:18px;color:#e8d6b0}',
      '#hmx-cr .cr-th em{position:absolute;left:10px;right:8px;bottom:8px;font:700 11px/1.25 Inter,system-ui,sans-serif;font-style:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      '#hmx-cr .cr-th small{position:absolute;right:6px;top:6px;background:rgba(0,0,0,.7);border-radius:4px;padding:1px 5px;font:700 10px Inter,system-ui,sans-serif}',
      '#hmx-cr .cr-it.now .cr-th{box-shadow:0 0 0 2px #a855f7}',
      '#hmx-cr .cr-tt{min-width:0;font:700 13px/1.3 Inter,system-ui,sans-serif}#hmx-cr .cr-tt small{display:block;font:400 11px/1.4 Inter,system-ui,sans-serif;color:#fff;opacity:.85;margin-top:4px}#hmx-cr .cr-tt i{display:block;font:500 11px Inter,system-ui,sans-serif;color:#b9a8c9;font-style:normal;margin-top:2px}#hmx-cr .cr-it.now .cr-tt i{color:#f9a8d4}',
      '@media (prefers-reduced-motion:reduce){#hmx-cr .cr-cur,#hmx-cr .cr-lv i,#hmx-cr .cr-cd.sel .sl rect{animation:none}}',
      /* v82b profilViolet : profil de la modèle aux couleurs de l'accueil (seules les couleurs changent) */
      'html.hmx-pv #vitrine-room{background:linear-gradient(180deg,#2a1d3c 0%,#241932 30%,#1a1125 62%,#0e0914 100%) !important}',
      'html.hmx-pv #vitrine-room .fullpage-header{background:#1b1320 !important;border-bottom-color:rgba(160,120,200,.18) !important}',
      'html.hmx-pv #vitrine-room .fullpage-back-btn{background:#2a1d3a !important;border-color:rgba(160,120,200,.3) !important}',
      'html.hmx-pv #vitrine-room .fullpage-body,html.hmx-pv #vitrine-room-body{background:transparent !important}',
      'html.hmx-pv #vitrine-room .hmx-ig-av i{border-color:#1f1530}',
      'html.hmx-pv #vitrine-room .hmx-ig-bm{color:#bba9cc}',
      'html.hmx-pv #vitrine-room .hmx-ig-ch button{border-color:#4a3660}',
      'html.hmx-pv #vitrine-room .hmx-ig-bn button:not(.f),html.hmx-pv #vitrine-room .hmx-ig-bn button.f.on{background:#2e1f40 !important;border:1px solid #4a3660 !important}',
      'html.hmx-pv #vitrine-room .hmx-ab-cd{background:#24172f !important;border-color:rgba(182,131,65,.55) !important}',
      'html.hmx-pv #vitrine-room .hmx-ab-cd.ovf:not(.open) .hmx-ab-cb:after{background:linear-gradient(rgba(36,23,47,0),#24172f) !important}',
      'html.hmx-pv #vitrine-room .hmx-ab-tg span{background:#2e1f40 !important;border-color:#45325a !important}',
      'html.hmx-pv #vitrine-room .hmx-ab-ph{border-color:#2a1d36 !important;background:radial-gradient(120% 80% at 50% 20%,rgba(255,92,150,.22),rgba(18,8,20,.97) 75%) !important}',
      'html.hmx-q1 #hm-legal-page .hm-legal .lg-foot{color:#b9aac2}',
    ].join('\n');
    document.head.appendChild(s);
  }

  function badge(legal, rules) {
    var b = document.createElement('span');
    b.className = 'hmcn-badge' + (legal ? ' hmcn-legal' : '') + (legal && rules && on('pagesTextes') ? ' hmcn-rules' : '');
    b.setAttribute('data-hm-noblur', '');
    if (legal && rules && on('pagesTextes')) { b.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#d8b970" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span class="hmcn-tx"><b>' + (LANG_FR() ? 'Mise à jour juridique' : 'Legal update in progress') + '</b></span>'; return b; }
    b.innerHTML = legal
      ? '<img src="' + HELMET + '" alt=""><span class="hmcn-tx"><b>Legal update in progress</b></span>'
      : '<img src="' + HELMET + '" alt=""><span class="hmcn-tx"><b>Crafted for our first members</b><i>HoneymoonCherry team</i></span>';
    return b;
  }

  function pop(legal) {
    css();
    var old = document.getElementById('hmcn-pop'); if (old) old.remove();
    var w = document.createElement('div');
    w.id = 'hmcn-pop'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('data-hm-noblur', '');
    w.innerHTML = '<div class="hmcn-card"><button type="button" class="hmcn-x" aria-label="Close">&times;</button>' +
      (legal ? '<img src="' + HELMET + '" alt=""><p class="hmcn-t">Legal update in progress</p>'
             : '<img src="' + HELMET + '" alt=""><p class="hmcn-t">Crafted for our first members</p><p class="hmcn-s">HoneymoonCherry team</p>') + '</div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 250); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') close(); }
    w.addEventListener('click', function (e) { if (e.target === w || e.target.classList.contains('hmcn-x')) close(); });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }

  /* ==========================================================
     v6 — CHAT : nouveau design + menu tiroir (maquette v21 validée)
     Rien n'est supprimé : la rangée de boutons d'origine
     (.chat-quick-actions-row) est simplement DÉPLACÉE dans le menu,
     avec ses propres fonctions. Les boutons en préparation
     (Tips & rules, Tip, Orders, Subscription) sont cachés et
     remplacés dans le menu par une liste « Crafted for our first
     members » avec cadenas ; au clic → notification.
     POUR DÉBLOQUER : passer chatBoutons à false (les boutons
     reviennent dans le menu, les onglets reviennent dans le chat).
     ========================================================== */
  var PADLOCK_IMG = 'cadenas-argent-rouge.png';
  var CHAT_SOON = [
    { cat: 'Chat',       id: 'chat-mod-btn',  fb: 'Tips & rules' },
    { cat: 'Chat',       id: 'chat-subpack-btn', fb: 'Subscription offer', k: 'chatLienSite' },   /* v45 : sous cadenas pour le moment */
    { cat: 'Spoil her',  id: 'chat-tip-btn',  fb: 'Tip' },
    { cat: 'Your space', tab: 'commandes',    fb: 'Orders',       lbl: 't-chat-tab-orders' },
    { cat: 'Your space', tab: 'abonnement',   fb: 'Subscription', lbl: 't-chat-tab-abonnement' },
    { cat: 'Your space', id: 'chat-amicable-btn', fb: 'Amicable', k: 'amicableBloc' }
  ];
  function chatTxt(el, fb) { var s = el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; return s || fb; }
  /* v46 — le lien du site (honeymooncherry.com) peut être envoyé dans le chat privé.
     Le filtre bloquait TOUS les liens ; maintenant seuls les liens vers notre
     propre site passent, les liens externes restent bloqués comme avant.
     Débloquer : SW.chatLienSite.bloque = false. */
  var OWN_LINK_RE = /(?:https?:\/\/)?(?:www\.)?honeymooncherry\.com(?![\w.-])(?:\/[^\s]*)?/gi;
  function guardWrap() {
    var g = window.hmGuardCheck;
    if (typeof g !== 'function' || g.hmxOwn) return;
    var w2 = function (text, opt) {
      var cm = document.getElementById('chat-modal');
      if (on('chatLienSite') && cm && cm.classList.contains('open') && typeof text === 'string') text = text.replace(OWN_LINK_RE, ' ');
      return g.call(this, text, opt);
    };
    w2.hmxOwn = true; window.hmGuardCheck = w2;
  }
  /* v47 — on ne peut pas se signaler soi-même : sur ses propres messages
     (modèle comme membre), le menu ⋮ garde « Supprimer » mais plus « Signaler ».
     Débloquer : SW.chatNoSelfReport.bloque = false. */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.dm-menu-btn');
    if (!b || !on('chatNoSelfReport') || b.getAttribute('data-mine') !== '1') return;
    var pops = document.querySelectorAll('.dm-menu-popover');
    var pop = pops[pops.length - 1]; if (!pop) return;
    var r = pop.querySelector('#dm-menu-report'); if (r) r.style.display = 'none';
    if (!pop.querySelector('button:not([style*="none"])')) pop.remove();
  }, false);
  /* v51 — PLUS DE FLOU sur les photos et vidéos (ordi + mobile).
     On ne supprime pas verif-age.v1.js : on lui indique seulement que la visite
     est « débloquée » (même chemin que s'il répondait « majeur »), donc les
     photos/vidéos s'affichent, les vidéos jouent et le bandeau 🔞 disparaît.
     Débloquer (remettre le flou) : SW.sansFlou.bloque = false. */
  var NF_KEY = 'hm_age_verified_at', NF_ACT = 'hm_age_last_activity', NF_MARK = 'hmx_sansflou';
  function noBlur() {
    try {
      if (on('sansFlou')) {
        var now = String(Date.now());
        if (!sessionStorage.getItem(NF_KEY)) sessionStorage.setItem(NF_KEY, now);
        sessionStorage.setItem(NF_ACT, now); sessionStorage.setItem(NF_MARK, '1');
        document.documentElement.classList.remove('hm-age-locked'); document.documentElement.classList.add('hmx-sansflou');
        var bar = document.getElementById('hm-age-bar'); if (bar) bar.remove();
      } else if (sessionStorage.getItem(NF_MARK)) {
        document.documentElement.classList.remove('hmx-sansflou');
        sessionStorage.removeItem(NF_KEY); sessionStorage.removeItem(NF_ACT); sessionStorage.removeItem(NF_MARK);
      }
    } catch (e) {}
  }
  noBlur();
  setInterval(noBlur, 20000);
  /* v52 — PLUS DE FENÊTRE « 18 ans ou plus ? » à l'arrivée (ordi + mobile).
     On ne supprime rien : la fenêtre du site est simplement validée toute seule
     (même chemin que le bouton « Oui »), le visiteur entre directement.
     Débloquer (remettre la fenêtre) : SW.sansAge18.bloque = false. */
  function noAgeGate() {
    try {
      var root = document.documentElement;
      root.classList.toggle('hmx-sansage', on('sansAge18'));
      if (!on('sansAge18')) { if (sessionStorage.getItem('hmx_sansage')) { sessionStorage.removeItem('hm_age_ok'); sessionStorage.removeItem('hmx_sansage'); } return; }
      sessionStorage.setItem('hm_age_ok', '1'); sessionStorage.setItem('hmx_sansage', '1');
      var g = document.getElementById('age-gate'), y = document.getElementById('age-yes-btn');
      if (g && y && g.style.display === 'flex') y.click();
    } catch (e) {}
  }
  noAgeGate();
  /* v56 — RETIRER LA PHOTO / VIDÉO (couverture de la vignette + présentation du profil).
     RÈGLE D'OR : on ajoute un bouton « Retirer » ; l'envoi et l'enregistrement
     d'origine ne changent pas. Le retrait est appliqué juste après « Enregistrer ».
     Débloquer : SW.retirerPhoto.bloque = false. */
  var rmEdit = null, rmWant = { cover: false, bio: false }, rmPending = null;
  function rmWrap() {
    var o = window.openMyProfileEdit;
    if (typeof o === 'function' && !o.__hmx) {
      var w = function (m) { rmEdit = m; rmWant = { cover: false, bio: false }; var r = o.apply(this, arguments); try { rmButtons(); } catch (e) {} return r; };
      w.__hmx = true; window.openMyProfileEdit = w;
    }
    var rp = window.renderMyProfile;
    if (typeof rp === 'function' && !rp.__hmxRm) {
      var w2 = function (id) {
        var p = rmPending, self = this, args = arguments;
        if (p && p.id === id && on('retirerPhoto')) {
          rmPending = null;
          var up = {};
          if (p.cover) { up.photo = ''; up.photoType = 'image'; if (p.m) { p.m.photo = ''; p.m.photoType = 'image'; } }
          if (p.bio) { up.bioCoverPhoto = ''; up.bioCoverPhotoType = 'image'; if (p.m) { p.m.bioCoverPhoto = ''; p.m.bioCoverPhotoType = 'image'; } }
          try { db.collection('profiles').doc(id).set(up, { merge: true }).catch(function (e) { console.error('retirer photo', e); }); } catch (e) {}
        }
        return rp.apply(self, args);
      };
      w2.__hmxRm = true; window.renderMyProfile = w2;
    }
  }
  function rmLabel(kind) {
    return LANG_FR() ? 'Retirer le contenu' : 'Remove content';   /* photo OU vidéo */
  }
  function rmButtons() {
    if (!on('retirerPhoto') || !rmEdit) return;
    [['cover', 'ed-drop', 'ed-drop-label', 'ed-file'], ['bio', 'ed-bio-cover-drop', 'ed-bio-cover-drop-label', 'ed-bio-cover-file']].forEach(function (k) {
      var drop = document.getElementById(k[1]); if (!drop) return;
      var b = document.getElementById('hmx-rm-' + k[0]);
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.id = 'hmx-rm-' + k[0]; b.className = 'hmx-rm-btn';
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg><span></span>';
        drop.insertAdjacentElement('afterend', b);
        b.addEventListener('click', function () {
          rmWant[k[0]] = true;
          drop.classList.remove('has-file');
          var l = document.getElementById(k[2]); if (l) l.textContent = (typeof t === 'function') ? t('photoPrompt') : '';
          var inp = document.getElementById(k[3]); if (inp) inp.value = '';
          b.style.display = 'none';
          var n = document.getElementById('hmx-rm-note-' + k[0]);
          if (!n) { n = document.createElement('p'); n.id = 'hmx-rm-note-' + k[0]; n.className = 'hmx-rm-note'; b.insertAdjacentElement('afterend', n); }
          n.textContent = LANG_FR() ? 'Contenu retiré : clique sur « Enregistrer » pour confirmer.' : 'Content removed: click “Save” to confirm.';
        });
        var inp0 = document.getElementById(k[3]);
        if (inp0) inp0.addEventListener('change', function () { rmWant[k[0]] = false; var n = document.getElementById('hmx-rm-note-' + k[0]); if (n) n.remove(); });
      }
      var span = b.querySelector('span'), lt = rmLabel(k[0]); if (span.textContent !== lt) span.textContent = lt;
      if (!rmWant[k[0]]) b.style.display = drop.classList.contains('has-file') ? '' : 'none';
    });
  }
  document.addEventListener('click', function (e) {
    if (!on('retirerPhoto') || !rmEdit || !e.target || !e.target.closest || !e.target.closest('#ed-save')) return;
    if (!document.getElementById('hmx-rm-cover') && !document.getElementById('hmx-rm-bio')) return;
    rmPending = (rmWant.cover || rmWant.bio) ? { id: rmEdit.id, m: rmEdit, cover: rmWant.cover, bio: rmWant.bio } : null;
  }, true);
  /* v57 — vignette sans photo : on garde la VRAIE carte (nom, abonnés, cœur, ⋮,
     bouton d'entrée) ; seule la zone photo affiche « Photo à venir ».
     Débloquer : SW.retirerPhoto.bloque = false. */
  var VG_NONE = 'about:blank#hmx-none';
  function vgWrap() {
    var o = window.vitrineCardHtml;
    if (typeof o !== 'function' || o.__hmx) return;
    var w = function (m) {
      if (on('retirerPhoto') && m && m.filled && !m.photo) {
        var h = o.call(this, Object.assign({}, m, { photo: VG_NONE, photoType: 'image' }));
        return h.replace('<div class="model-photo">', '<div class="model-photo empty-slot-photo hmx-vg-keep">').replace(/<img src="about:blank#hmx-none"[^>]*>/, '');
      }
      return o.apply(this, arguments);
    };
    w.__hmx = true; window.vitrineCardHtml = w;
  }
  /* v63 — Dashboard créatrice : « Contenus » devient « Fil d'actualité » ; les archives vont dans « Mon coffre privé ».
     RÈGLE D'OR : changer uniquement ce qui est demandé, exactement comme demandé, ne rien supprimer.
     L'ancienne galerie et l'ancien coffre restent dans la page (cachés). Reels = stories, Teasers = vidéos de la galerie,
     Photos = photos de la galerie, Coffre privé = private_media (vidéos 50 max). Débloquer : SW.filActuDash.bloque = false. */
  var DF_MAX_R = 15, DF_MAX_T = 15, DF_MAX_V = 50, dfTab = 't', dfM = null, dfBusy = false, dfMigFor = null, vFrom = {}, vFromFor = null;
  var DF_ICO = '<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>';
  var DF_PL = '<svg class="pl" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>';
  var DF_I = {
    cam: '<svg viewBox="0 0 24 24" class="hmx-df-i"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/></svg>',
    film: '<svg viewBox="0 0 24 24" class="hmx-df-i"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3"/><circle cx="7.5" cy="10" r="1.3" fill="currentColor" stroke="none"/></svg>',
    imp: '<svg viewBox="0 0 24 24" class="hmx-df-i"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2h7A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><path d="M12 10.5v6M9.5 13l2.5-2.5 2.5 2.5"/></svg>'
  };
  function dfIsVid(u) { return !/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(u || ''); }
  function dfMedia(u, vid) { u = esc(u || ''); return vid ? '<video src="' + u + '#t=0.1" muted playsinline preload="metadata"></video>' : '<img src="' + u + '" loading="lazy" decoding="async" alt="">'; }
  function dfMyId() { var h = document.querySelector('[id^="popularity-hero-"]'); return h ? h.id.replace('popularity-hero-', '') : ''; }
  function dfFindM() { var id = dfMyId(); if (!id || typeof roster === 'undefined' || !roster) return null; return roster.find(function (x) { return x && x.id === id; }) || null; }
  function dfToast(fr, en) { try { toast(LANG_FR() ? fr : en); } catch (e) {} }
  function dfNewId() { return 'st_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function dfWrap() {
    if (!on('filActuDash')) return;
    if (typeof window.renderMyGallery === 'function' && !window.renderMyGallery.__hmx) {
      var o = window.renderMyGallery;
      var w = function (m) { var r = o.apply(this, arguments); try { dfM = m; dfRender(); } catch (e) { console.error('chantier fil dash', e); } return r; };
      w.__hmx = true; window.renderMyGallery = w;
    }
    if (typeof window.renderMyVault === 'function' && !window.renderMyVault.__hmx) {
      var o2 = window.renderMyVault;
      var w2 = function (m) { var r = o2.apply(this, arguments); try { dfM = m; vRender(); } catch (e) { console.error('chantier coffre', e); } return r; };
      w2.__hmx = true; window.renderMyVault = w2;
    }
  }
  function dfMenu() {
    if (!on('filActuDash')) return;
    var b = document.getElementById('my-tab-btn-content');
    var lbl = LANG_FR() ? 'Fil d’actualité' : 'News feed', lk = LANG_FR() ? 'fr' : 'en';
    if (b && b.getAttribute('data-hmx-df') !== lbl) { b.setAttribute('data-hmx-df', lbl); b.innerHTML = '<span class="my-tab-icon">' + DF_ICO + '</span>' + lbl; }
    var z = document.getElementById('my-gallery-zone'), vz = document.getElementById('my-vault-zone');
    var needF = z && (!z.querySelector(':scope > .hmx-df') || z.querySelector(':scope > .hmx-df').getAttribute('data-l') !== lk);
    var needV = vz && (!vz.querySelector(':scope > .hmx-df') || vz.querySelector(':scope > .hmx-df').getAttribute('data-l') !== lk);
    if (needF || needV) {
      if (!dfM || dfM.id !== dfMyId()) dfM = dfFindM();
      if (dfM) { if (needF) dfRender(); if (needV) vRender(); }
    }
  }
  /* ancienne liste d'archives (v62, champ feedArchive) : déplacée une fois dans le coffre privé */
  function dfMigrate(m) {
    if (dfMigFor === m.id) return; dfMigFor = m.id;
    var ref = db.collection('profiles').doc(m.id);
    ref.get().then(async function (d) {
      var a = d && d.exists && d.data().feedArchive;
      if (!Array.isArray(a) || !a.length) return;
      for (var i = 0; i < a.length; i++) {
        if ((m.privateVideos || []).length >= DF_MAX_V) break;
        var x = a[i]; if (!x || !x.url) continue;
        var dr = await ref.collection('private_media').add({ kind: dfIsVid(x.url) ? 'video' : 'photo', url: x.url, from: x.kind === 'reel' ? 'reel' : 'teaser', createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        vFrom[dr.id] = x.kind === 'reel' ? 'reel' : 'teaser';
        if (dfIsVid(x.url)) m.privateVideos = (m.privateVideos || []).concat([{ docId: dr.id, url: x.url }]); else m.privatePhotos = (m.privatePhotos || []).concat([{ docId: dr.id, url: x.url }]);
      }
      await ref.set({ feedArchive: [] }, { merge: true });
      vRender();
    }).catch(function () {});
  }
  function vLoadFrom(m) {
    if (vFromFor === m.id) return; vFromFor = m.id;
    db.collection('profiles').doc(m.id).collection('private_media').get().then(function (s) {
      s.forEach(function (d) { var f = d.data() && d.data().from; if (f) vFrom[d.id] = f; });
    }).catch(function () {});
  }
  async function vaultPush(m, url, from) {
    if ((m.privateVideos || []).length >= DF_MAX_V) { dfToast('Ton coffre privé est plein (50 vidéos) : supprimes-en une pour continuer.', 'Your private vault is full (50 videos): delete one to continue.'); return false; }
    var dr = await db.collection('profiles').doc(m.id).collection('private_media').add({ kind: 'video', url: url, from: from, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    vFrom[dr.id] = from;
    m.privateVideos = (m.privateVideos || []).concat([{ docId: dr.id, url: url }]);
    return true;
  }
  function dfRender() {
    var z = document.getElementById('my-gallery-zone'); if (!z) return;
    if (!on('filActuDash')) { z.classList.remove('hmx-df-on'); return; }
    var m = dfM; if (!m) return;
    dfMigrate(m);
    if (dfTab !== 't' && dfTab !== 'p') dfTab = 't';
    var fr = LANG_FR();
    var st = (Array.isArray(m.stories) ? m.stories : []).filter(function (x) { return x && x.url; });
    var tz = Array.isArray(m.galleryVideos) ? m.galleryVideos : [], ph = Array.isArray(m.galleryPhotos) ? m.galleryPhotos : [];
    var box = z.querySelector(':scope > .hmx-df');
    if (!box) { box = document.createElement('div'); box.className = 'hmx-df'; z.insertBefore(box, z.firstChild); }
    box.setAttribute('data-l', fr ? 'fr' : 'en'); z.classList.add('hmx-df-on');
    var X = function (a) { return '<button type="button" class="hmx-df-x" ' + a + ' aria-label="' + (fr ? 'Supprimer' : 'Delete') + '">✕</button>'; };
    var EDL = function (acc, act, id) { return '<label class="hmx-df-ed">✎ ' + (fr ? 'Modifier' : 'Edit') + '<input type="file" accept="' + acc + '" data-act="' + act + '" data-id="' + esc(id) + '" style="display:none"></label>'; };
    var EMP = '<p class="hmx-df-empty">' + (fr ? 'Rien ici pour le moment.' : 'Nothing here yet.') + '</p>';
    var h = fsComposer(m, fr) + '<h2><i><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg></i>' + (fr ? 'Fil d’actualité' : 'News feed') + '</h2>' +
      '<p>' + (fr ? 'Ici tu nourris ton profil : tes reels en haut, tes teasers et tes photos en dessous. Plus tu publies, plus tes fans reviennent.' : 'This is where you feed your profile: your reels on top, your teasers and photos below. The more you post, the more your fans come back.') + '</p>' +
      '<div class="hmx-df-sec">Reels <small>' + st.length + '/' + DF_MAX_R + '</small></div>' +
      '<div class="hmx-df-reels"><label class="hmx-df-r add"><i>+</i>' + (fr ? 'Ajouter' : 'Add') + '<input type="file" accept="video/*,image/*" data-act="addReel" style="display:none"></label>' +
      st.map(function (r, i) { return '<div class="hmx-df-r" data-open="' + esc(r.url) + '" data-ty="' + (dfIsVid(r.url) ? 'video' : 'image') + '"><i>' + dfMedia(r.url, dfIsVid(r.url)) + '</i>' + X('data-act="delReel" data-id="' + esc(r.id || '') + '"') + 'Reel ' + (i + 1) + '</div>'; }).join('') + '</div>' +
      '<p class="hmx-df-hint">' + (fr ? '15 reels maximum. Au 16e, le plus ancien part dans ton coffre privé.' : '15 reels max. When you add a 16th, the oldest moves to your private vault.') + '</p>' +
      '<div class="hmx-df-tabs two"><button type="button" data-t="t" class="' + (dfTab === 't' ? 'on' : '') + '">Teasers<small>' + tz.length + '/' + DF_MAX_T + '</small></button>' +
      '<button type="button" data-t="p" class="' + (dfTab === 'p' ? 'on' : '') + '">Catalogue<small>' + (fr ? 'illimité' : 'unlimited') + '</small></button></div>';
    if (dfTab === 't') {
      h += '<div class="hmx-df-grid t">' + (tz.length ? tz.map(function (x) { return '<div class="hmx-df-c" data-open="' + esc(x.url) + '" data-ty="video">' + dfMedia(x.url, true) + DF_PL + X('data-act="delTeaser" data-id="' + esc(x.docId) + '"') + EDL('video/*', 'editTeaser', x.docId) + '</div>'; }).join('') : EMP) + '</div>' +
        '<div class="hmx-df-btns"><label>' + DF_I.film + '<span>' + (fr ? 'Filmer' : 'Film') + '</span><input type="file" accept="video/*" capture="user" data-act="addTeaser"></label><label>' + DF_I.imp + '<span>' + (fr ? 'Importer' : 'Import') + '</span><input type="file" accept="video/*" multiple data-act="addTeaser"></label></div>' +
        '<p class="hmx-df-note">' + (fr ? '15 teasers maximum. Au 16e, le plus ancien part dans ton coffre privé : tu ne perds rien.' : '15 teasers max. When you add a 16th, the oldest moves to your private vault: you never lose anything.') + '</p>';
    } else {
      h += '<div class="hmx-df-grid p">' + (ph.length ? ph.map(function (x) { return '<div class="hmx-df-c" data-open="' + esc(x.url) + '" data-ty="image">' + dfMedia(x.url, false) + X('data-act="delPhoto" data-id="' + esc(x.docId) + '"') + EDL('image/*', 'editPhoto', x.docId) + '</div>'; }).join('') : EMP) + '</div>' +
        '<div class="hmx-df-btns"><label>' + DF_I.cam + '<span>' + (fr ? 'Prendre une photo' : 'Take a photo') + '</span><input type="file" accept="image/*" capture="user" data-act="addPhoto"></label><label>' + DF_I.imp + '<span>' + (fr ? 'Importer' : 'Import') + '</span><input type="file" accept="image/*" multiple data-act="addPhoto"></label></div>' +
        '<p class="hmx-df-note">' + (fr ? 'Photos illimitées : publie autant que tu veux.' : 'Unlimited photos: post as many as you like.') + '</p>';
    }
    box.innerHTML = h;
    box.classList.toggle('busy', dfBusy);
    box.querySelectorAll('.hmx-df-tabs button').forEach(function (b) { b.onclick = function () { dfTab = b.getAttribute('data-t'); dfRender(); }; });
    dfWire(box);
    try { fsWire(box); } catch (e) { console.error('chantier feed social', e); } /* v76e */
  }
  /* v76e — Fil d'actualité façon réseau social : carte « Quoi de neuf ? ».
     RÈGLE D'OR : apparence seulement ; chaque bouton clique sur les vrais champs d'envoi existants. Débloquer : SW.feedSocial.bloque = false. */
  function fsComposer(m, fr) {
    if (!on('feedSocial')) return '';
    var ph = m && m.photo && !dfIsVid(m.photo) ? m.photo : '';
    var u = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
    return '<div class="hmx-fs-comp"><div class="top"><div class="av">' + (ph ? '<img src="' + esc(ph) + '" alt="">' : u) + '</div><div class="q">' + (fr ? 'Quoi de neuf ?' : 'What’s new?') + '</div>' +
      '<button type="button" class="nw" data-fs="new"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>' + (fr ? 'Nouvelle publication' : 'New post') + '</button></div>' +
      '<div class="ch" hidden><button type="button" data-fs="reel">Reel</button><button type="button" data-fs="teaser">Teaser</button><button type="button" data-fs="photo">Photo</button></div></div>';
  }
  function fsWire(box) {
    var on1 = on('feedSocial'); box.classList.toggle('hmx-fs', on1);
    if (!on1) return;
    var c = box.querySelector('.hmx-fs-comp'); if (!c) return;
    var ch = c.querySelector('.ch');
    c.querySelector('[data-fs="new"]').onclick = function () { ch.hidden = !ch.hidden; };
    function toBtns() { setTimeout(function () { var b = document.querySelector('.hmx-df .hmx-df-btns'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60); }
    c.querySelector('[data-fs="reel"]').onclick = function () { var i = box.querySelector('input[data-act="addReel"]'); if (i) i.click(); };
    c.querySelector('[data-fs="teaser"]').onclick = function () { dfTab = 't'; dfRender(); toBtns(); };
    c.querySelector('[data-fs="photo"]').onclick = function () { dfTab = 'p'; dfRender(); toBtns(); };
  }
  function dfWire(box) {
    box.querySelectorAll('[data-open]').forEach(function (el) { el.onclick = function (e) { if (e.target.closest('button,label,input')) return; try { openLightbox(el.getAttribute('data-open'), el.getAttribute('data-ty')); } catch (x) {} }; });
    box.querySelectorAll('button[data-act]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); dfAct(b.getAttribute('data-act'), b.getAttribute('data-id'), null); }; });
    box.querySelectorAll('input[data-act]').forEach(function (inp) { inp.onchange = function () { var f = Array.prototype.slice.call(inp.files || []); inp.value = ''; if (f.length) dfAct(inp.getAttribute('data-act'), inp.getAttribute('data-id'), f); }; });
  }
  /* Mon coffre privé : photos + vidéos archivées (50 max), Republier / supprimer, sans boutons d'ajout */
  function vRender() {
    var vz = document.getElementById('my-vault-zone'); if (!vz) return;
    if (!on('filActuDash')) { vz.classList.remove('hmx-df-on'); return; }
    var m = dfM; if (!m) return;
    vLoadFrom(m);
    var fr = LANG_FR(), ph = m.privatePhotos || [], vd = m.privateVideos || [];
    var sec = vz.parentElement, p = sec && sec.querySelector(':scope > p');
    if (p) { if (!p.hasAttribute('data-hmx-o')) p.setAttribute('data-hmx-o', p.textContent); p.textContent = fr ? 'Ton espace rien qu’à toi : tes reels et teasers archivés arrivent ici automatiquement, avec tes photos gardées. Personne d’autre ne le voit. Republie-les quand tu veux.' : 'Your space, just for you: your archived reels and teasers land here automatically, along with your saved photos. No one else can see it. Repost them anytime.'; }
    var box = vz.querySelector(':scope > .hmx-df');
    if (!box) { box = document.createElement('div'); box.className = 'hmx-df'; vz.appendChild(box); }
    box.setAttribute('data-l', fr ? 'fr' : 'en'); vz.classList.add('hmx-df-on');
    var X = function (a) { return '<button type="button" class="hmx-df-x" ' + a + ' aria-label="' + (fr ? 'Supprimer' : 'Delete') + '">✕</button>'; };
    var RP = function (id, k) { return '<button type="button" class="hmx-df-rp" data-act="vRepost" data-id="' + esc(id) + '" data-k="' + k + '">↺ ' + (fr ? 'Republier' : 'Repost') + '</button>'; };
    var EMP = '<p class="hmx-df-empty">' + (fr ? 'Rien ici pour le moment.' : 'Nothing here yet.') + '</p>';
    box.innerHTML = '<div class="hmx-df-sec">Photos <small>' + ph.length + '</small></div><div class="hmx-df-grid p">' +
      (ph.length ? ph.slice().reverse().map(function (x) { return '<div class="hmx-df-c" data-open="' + esc(x.url) + '" data-ty="image">' + dfMedia(x.url, false) + X('data-act="vDel" data-id="' + esc(x.docId) + '" data-k="p"') + RP(x.docId, 'p') + '</div>'; }).join('') : EMP) + '</div>' +
      '<p class="hmx-df-note">' + (fr ? 'Republier remet la photo dans ton fil d’actualité.' : 'Repost puts the photo back in your news feed.') + '</p>' +
      '<div class="hmx-df-sec">' + (fr ? 'Vidéos' : 'Videos') + ' <small>' + vd.length + '/' + DF_MAX_V + '</small></div><div class="hmx-df-grid t">' +
      (vd.length ? vd.slice().reverse().map(function (x) { return '<div class="hmx-df-c" data-open="' + esc(x.url) + '" data-ty="video">' + dfMedia(x.url, true) + DF_PL + X('data-act="vDel" data-id="' + esc(x.docId) + '" data-k="v"') + RP(x.docId, 'v') + '</div>'; }).join('') : EMP) + '</div>' +
      '<p class="hmx-df-note">' + (fr ? '50 vidéos maximum. Republier remet la vidéo dans tes reels ou tes teasers.' : '50 videos max. Repost puts the video back in your reels or teasers.') + '</p>';
    box.classList.toggle('busy', dfBusy);
    box.querySelectorAll('[data-open]').forEach(function (el) { el.onclick = function (e) { if (e.target.closest('button,label,input')) return; try { openLightbox(el.getAttribute('data-open'), el.getAttribute('data-ty')); } catch (x) {} }; });
    box.querySelectorAll('button[data-act]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); dfAct(b.getAttribute('data-act'), b.getAttribute('data-id'), b.getAttribute('data-k')); }; });
  }
  async function dfAct(act, id, files) {
    var m = dfM; if (!m || dfBusy) return;
    dfBusy = true; dfRender(); vRender();
    var ref = db.collection('profiles').doc(m.id);
    try {
      if (act === 'addReel') {
        for (var i = 0; i < files.length; i++) {
          var st = (Array.isArray(m.stories) ? m.stories : []).slice();
          if (st.length >= DF_MAX_R) { var o = st[0]; if (!(await vaultPush(m, o.url, 'reel'))) throw 1; st.shift(); }
          var url = await uploadToR2(auth, files[i], 'teasers/' + m.id);
          st.push({ id: dfNewId(), url: url, caption: '', createdAt: Date.now() });
          await ref.set({ stories: st }, { merge: true }); m.stories = st;
        }
        try { loadMyTeaserSettings(m); } catch (e) {}
        dfToast('Publié sur ton profil.', 'Posted on your profile.');
      } else if (act === 'delReel') {
        var nx = (m.stories || []).filter(function (x) { return x.id !== id; });
        await ref.set({ stories: nx }, { merge: true }); m.stories = nx;
        try { loadMyTeaserSettings(m); } catch (e) {}
        dfToast('Supprimé.', 'Deleted.');
      } else if (act === 'addTeaser') {
        for (var j = 0; j < files.length; j++) {
          var v = m.galleryVideos || [];
          if (v.length >= DF_MAX_T) { var ov = v[0]; if (!(await vaultPush(m, ov.url, 'teaser'))) throw 1; await deleteMediaItem(m.id, ov.docId); m.galleryVideos = v.slice(1); }
          var it = await uploadMediaItem(m.id, files[j], 'video');
          m.galleryVideos = (m.galleryVideos || []).concat([it]);
        }
        dfToast('Publié sur ton profil.', 'Posted on your profile.');
      } else if (act === 'addPhoto') {
        for (var k = 0; k < files.length; k++) { var ip = await uploadMediaItem(m.id, files[k], 'photo'); m.galleryPhotos = (m.galleryPhotos || []).concat([ip]); }
        dfToast('Publié sur ton profil.', 'Posted on your profile.');
      } else if (act === 'delTeaser' || act === 'delPhoto') {
        await deleteMediaItem(m.id, id);
        if (act === 'delTeaser') m.galleryVideos = (m.galleryVideos || []).filter(function (x) { return x.docId !== id; });
        else m.galleryPhotos = (m.galleryPhotos || []).filter(function (x) { return x.docId !== id; });
        dfToast('Supprimé.', 'Deleted.');
      } else if (act === 'editTeaser' || act === 'editPhoto') {
        var kind = act === 'editTeaser' ? 'video' : 'photo', field = act === 'editTeaser' ? 'galleryVideos' : 'galleryPhotos';
        var nu = await uploadToR2WithProgress(auth, files[0], kind + 's/' + m.id);
        try { await ref.collection('media').doc(id).update({ url: nu }); m[field] = (m[field] || []).map(function (x) { return x.docId === id ? { docId: x.docId, url: nu } : x; }); }
        catch (e) { var ni = await ref.collection('media').add({ kind: kind, url: nu, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); await deleteMediaItem(m.id, id); m[field] = (m[field] || []).filter(function (x) { return x.docId !== id; }).concat([{ docId: ni.id, url: nu }]); }
        dfToast('Modifié.', 'Updated.');
      } else if (act === 'vDel') {
        await deleteMediaItem(m.id, id, 'private_media');
        if (files === 'p') m.privatePhotos = (m.privatePhotos || []).filter(function (x) { return x.docId !== id; });
        else m.privateVideos = (m.privateVideos || []).filter(function (x) { return x.docId !== id; });
        dfToast('Supprimé.', 'Deleted.');
      } else if (act === 'vRepost') {
        if (files === 'p') {
          var pi = (m.privatePhotos || []).find(function (x) { return x.docId === id; }); if (!pi) throw 0;
          var pr = await ref.collection('media').add({ kind: 'photo', url: pi.url, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
          m.galleryPhotos = (m.galleryPhotos || []).concat([{ docId: pr.id, url: pi.url }]);
          await deleteMediaItem(m.id, id, 'private_media'); m.privatePhotos = (m.privatePhotos || []).filter(function (x) { return x.docId !== id; });
        } else {
          var vi = (m.privateVideos || []).find(function (x) { return x.docId === id; }); if (!vi) throw 0;
          await deleteMediaItem(m.id, id, 'private_media'); m.privateVideos = (m.privateVideos || []).filter(function (x) { return x.docId !== id; });
          if (vFrom[id] === 'reel') {
            var s2 = (Array.isArray(m.stories) ? m.stories : []).slice();
            if (s2.length >= DF_MAX_R) { var o2 = s2[0]; if (!(await vaultPush(m, o2.url, 'reel'))) throw 1; s2.shift(); }
            s2.push({ id: dfNewId(), url: vi.url, caption: '', createdAt: Date.now() });
            await ref.set({ stories: s2 }, { merge: true }); m.stories = s2;
            try { loadMyTeaserSettings(m); } catch (e) {}
          } else {
            var tv = m.galleryVideos || [];
            if (tv.length >= DF_MAX_T) { var o3 = tv[0]; if (!(await vaultPush(m, o3.url, 'teaser'))) throw 1; await deleteMediaItem(m.id, o3.docId); m.galleryVideos = tv.slice(1); }
            var tr2 = await ref.collection('media').add({ kind: 'video', url: vi.url, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
            m.galleryVideos = (m.galleryVideos || []).concat([{ docId: tr2.id, url: vi.url }]);
          }
        }
        dfToast('Republié sur ton profil.', 'Reposted on your profile.');
      }
      try { renderRoster(); } catch (e) {}
    } catch (e) {
      if (e !== 1) { console.error('chantier fil dash action', e); dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); }
    }
    dfBusy = false; dfRender(); vRender();
  }

  /* v64 — Salon des fans (ordi + mobile).
     RÈGLE D'OR : changer uniquement ce qui est demandé, exactement comme demandé, ne rien supprimer.
     Messages du salon = commentaires de la Communauté (profiles/{id}/comments) : rien n'est perdu.
     Annonce épinglée = profiles/{id}.loungePin ; messages de la créatrice repérés par profiles/{id}.loungeCreatorIds.
     Reels = ses reels du Fil d'actualité ; Catalogue = ses photos du Fil d'actualité (une seule source).
     Dialogue d'un reel = profiles/{id}/media/reel_{reelId}/comments. L'ancien contenu de Communauté reste caché, pas supprimé.
     Débloquer : SW.salonFans.bloque = false. */
  var LG_OPEN = Date.UTC(2026, 11, 13, 2, 30); /* ouverture du salon : les messages plus anciens (tests) ne s'affichent pas, ils restent dans la base */
  function lgTs(a) { try { return a && a.toDate ? a.toDate().getTime() : (a ? new Date(a).getTime() : Date.now()); } catch (e) { return Date.now(); } }
  function lgShow(x, crIds) { var isCr = x.isCreator || (crIds || []).indexOf(x.id) >= 0; if (lgTs(x.at) < LG_OPEN && !isCr) return false; return isCr || !lgBlocked(x.text); }
  var LG = { id: null, creator: false, unsub: null, unsubP: null, prof: {}, msgs: [], myName: '', tag: '', drOpen: false }; /* v70 : drOpen = tiroir créatrice ouvert */
  var LG_HE = '<svg viewBox="0 0 24 24" class="lg-ic"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.2 4.5 6.9 4.5c2 0 3.6 1.1 5.1 2.9 1.5-1.8 3.1-2.9 5.1-2.9 3.7 0 5.9 3.7 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  var LG_CM = '<svg viewBox="0 0 24 24" class="lg-ic"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  var LG_PIN = '<svg viewBox="0 0 24 24" class="lg-ic"><path d="M9 3h6l-1 6 4 4H6l4-4z"/><path d="M12 13v8"/></svg>';
  var LG_MOON = '<svg viewBox="0 0 24 24" class="lg-ic"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var LG_SUN = '<svg viewBox="0 0 24 24" class="lg-ic"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var LG_BACK = '<svg viewBox="0 0 24 24" class="lg-ic"><path d="M15 5l-7 7 7 7"/></svg>';
  /* v70 — icônes des onglets Reels / Catalogue et du tiroir créatrice (clé salonTiroir) */
  var LG_IR = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l2.5 5.5M14 3l2.5 5.5"/><path d="M10.5 12.5v5l4.2-2.5z" fill="currentColor"/></svg>';
  var LG_IC = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="M21 15.5l-5-5L5 21"/></svg>';
  var LG_IG = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
  var LG_CHV = '<svg viewBox="0 0 24 24" class="lg-chev"><path d="M6 9l6 6 6-6"/></svg>';
  function lgT(fr, en) { return LANG_FR() ? fr : en; }
  function lgNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  /* ---------- Modération de chaque bulle ---------- */
  var LG_NUMW = ('zero zéro un une deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante soixante ' +
    'one two three four five seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety oh ' +
    'cero uno dos tres cuatro cinco seis siete ocho nueve diez ' +
    'zero uno due tre quattro cinque sei sette otto nove dieci ' +
    'um dois três tres quatro cinco seis sete oito nove dez ' +
    'null eins zwei drei vier funf fünf sechs sieben acht neun zehn ' +
    'sifr sefr wahid wahed ithnan itnein thalatha talata arba arbaa khamsa sitta sab3a sabaa thamania tamanya tisa tis3a ashara ' +
    'nol odin dva tri chetyre pyat shest sem vosem devyat ' +
    'sifuri moja mbili tatu nne tano sita saba nane tisa kumi ' +
    'yoko mibale misato minei mitano motoba sambo mwambe libwa zomi ' +
    'qanda isithupha ' +
    'ling yi er san si wu liu qi ba jiu shi ' +
    'sıfır bir iki üç dört beş altı yedi sekiz dokuz').split(/\s+/);
  var LG_NUMSET = {}, LG_NUM_SKIP = ' un une one oh si yi er san wu ba shi qi sei sem dos tres bir ling ';
  LG_NUMW.forEach(function (w) { w = lgNorm(w); if (w && LG_NUM_SKIP.indexOf(' ' + w + ' ') < 0) LG_NUMSET[w] = 1; });
  var LG_INS = ['connard', 'connasse', 'salope', 'pute', 'putain', 'encule', 'enculer', 'batard', 'fdp', 'ntm', 'nique', 'niquer', 'tg', 'ta gueule', 'pd', 'pede', 'tapette', 'negre', 'bougnoule', 'bicot', 'youpin', 'chienne', 'grosse vache', 'pouffiasse', 'trou du cul', 'abruti', 'debile', 'cretin', 'salaud', 'ordure', 'raclure',
    'fuck', 'fucker', 'fucking', 'motherfucker', 'bitch', 'asshole', 'cunt', 'whore', 'slut', 'dick', 'dickhead', 'bastard', 'faggot', 'fag', 'nigger', 'nigga', 'retard', 'twat', 'wanker', 'prick', 'kys', 'kill yourself',
    'puta', 'puto', 'pendejo', 'cabron', 'gilipollas', 'maricon', 'zorra', 'hijo de puta', 'coño', 'cono', 'culero', 'chinga', 'chingada',
    'stronzo', 'stronza', 'troia', 'puttana', 'vaffanculo', 'cazzo', 'coglione', 'frocio', 'bastardo', 'figlio di puttana',
    'caralho', 'vadia', 'viado', 'filho da puta', 'arrombado', 'cuzao', 'buceta', 'otario',
    'arschloch', 'hurensohn', 'fotze', 'schlampe', 'wichser', 'missgeburt',
    'sharmouta', 'sharmuta', 'charmouta', 'kahba', 'qahba', '9a7ba', 'zebi', 'kos omak', 'kosomak', 'ibn el kalb', 'ya kalb', 'hmar', 'manyak', 'mnayek', 'nik mok', 'nikmok', 'tfou',
    'blyat', 'blyad', 'suka', 'pizdec', 'pizda', 'khuy', 'mudak', 'eblan', 'pidor', 'pidar', 'debil',
    'malaya', 'msenge', 'mshenzi', 'kuma', 'kumamako', 'mbwa wewe',
    'isifebe', 'msunu', 'nyoko', 'umsunu',
    'liboma', 'zoba', 'ndumba', 'nyoso', 'mbwa', 'kizengi',
    'orospu', 'siktir', 'amina koyim', 'gavat', 'yarrak',
    'kutta', 'kutiya', 'madarchod', 'behenchod', 'bhenchod', 'chutiya', 'randi', 'harami', 'bhosdike',
    'kurwa', 'chuj', 'pierdol', 'debilu'];
  var LG_INS_SCRIPT = ['شرموطة', 'قحبة', 'كس امك', 'كسمك', 'ابن الكلب', 'حمار', 'زبي', 'منيك', 'خول', 'لعنة', 'تفو',
    '傻逼', '傻屄', '他妈的', '操你妈', '肏你妈', '贱人', '婊子', '王八蛋', '去死', '混蛋', '妈的',
    'сука', 'блядь', 'бляд', 'пизда', 'хуй', 'мудак', 'еблан', 'пидор', 'пидорас', 'дебил', 'шлюха', 'урод', 'гандон',
    'バカ', '死ね', 'クソ', '씨발', '개새끼', '병신', 'कुत्ता', 'मादरचोद', 'भेनचोद', 'चूतिया', 'रंडी'];
  function lgBlocked(text) {
    var t = String(text || ''), n = lgNorm(t);
    try { var t0 = t.replace(/(?:https?:\/\/)?(?:www\.)?honeymooncherry\.com\S*/gi, ' '); if (typeof containsBannedWords === 'function' && containsBannedWords(t0)) return true; } catch (e) {}
    if (/\d(?:[\s.\-_/()+]*\d){5,}/.test(t)) return true;
    var toks = n.replace(/[^a-z0-9À-ɏışçğüö]+/g, ' ').split(/\s+/).filter(Boolean), run = 0, total = 0;
    for (var i = 0; i < toks.length; i++) { var w = toks[i], isN = LG_NUMSET[w] || /^\d+$/.test(w) || /^(vingt|soixante|quatre)-/.test(w); if (isN) { run++; total++; if (run >= 4) return true; } else if (!/^(et|and|y|e|-|na)$/.test(w)) run = 0; }
    if (/[a-z0-9._%+\-]+\s*(@|\(at\)|\[at\]|\{at\}|\barobase\b|\bat\b)\s*[a-z0-9\-]+\s*(\.|\(dot\)|\[dot\]|\bdot\b|\bpoint\b)\s*(com|fr|net|org|io|me|co|be|ch|ca|de|es|it|uk|ru|cn|ma|sn|ci|cd)\b/i.test(n)) return true;
    if (/@\w{2,}/.test(n) && !/@honeymooncherry/.test(n)) return true;
    var links = n.replace(/(?:https?:\/\/)?(?:www\.)?honeymooncherry\.com\S*/g, ' ');
    if (/(https?:\/\/|www\.|\bt\.me\b|\bwa\.me\b|\b[a-z0-9\-]{2,}\.(com|fr|net|org|io|me|ly|gg|co|tv|app|xyz|link|site|club|live|cam)\b|\b(snap|snapchat|insta|instagram|telegram|whatsapp|watsap|wats ?app|onlyfans|mym|fansly|tiktok|kik|signal|discord|skype)\b)/i.test(links)) return true;
    var padded = ' ' + n.replace(/[^a-z0-9À-ɏ]+/g, ' ') + ' ';
    for (var j = 0; j < LG_INS.length; j++) { if (padded.indexOf(' ' + LG_INS[j] + ' ') >= 0) return true; }
    for (var k = 0; k < LG_INS_SCRIPT.length; k++) { if (t.toLowerCase().indexOf(LG_INS_SCRIPT[k]) >= 0) return true; }
    return false;
  }
  window.hmxLoungeBlocked = lgBlocked;
  /* ---------- Données ---------- */
  function lgM() { if (!LG.id || typeof roster === 'undefined' || !roster) return null; return roster.find(function (x) { return x && x.id === LG.id; }) || (dfM && dfM.id === LG.id ? dfM : null); }
  function lgMine() { try { return JSON.parse(localStorage.getItem('hmx_lounge_mine') || '[]'); } catch (e) { return []; } }
  function lgAddMine(id) { try { var a = lgMine(); a.push(id); localStorage.setItem('hmx_lounge_mine', JSON.stringify(a.slice(-300))); } catch (e) {} }
  function lgTime(ts) { try { var d = ts && ts.toDate ? ts.toDate() : (ts ? new Date(ts) : null); if (!d) return ''; return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); } catch (e) { return ''; } }
  function lgTheme() { var t = ''; try { t = localStorage.getItem('hmx_chat_theme') || ''; } catch (e) {} return t === 'b' ? 'b' : 'a'; }
  async function lgMyName() {
    if (LG.creator) { var m = lgM(); return (m && m.name) || ''; }
    try { if (memberAuth && memberAuth.currentUser) { var s = await memberDb.collection('members').doc(memberAuth.currentUser.uid).get(); return (s.exists && s.data().username) || ''; } } catch (e) {}
    return '';
  }
  function lgLoggedIn() { if (LG.creator) return true; try { return !!(memberAuth && memberAuth.currentUser); } catch (e) { return false; } }
  /* ---------- Ouverture plein écran ---------- */
  function lgOpen(id, creator) {
    if (!id) return;
    window.__hmxLgAt = Date.now(); /* v68 : anti clic fantôme */
    lgClose();
    LG.id = id; LG.creator = !!creator; LG.msgs = []; LG.prof = {}; LG.drOpen = false; /* v70 : tiroir fermé à l'ouverture */
    var o = document.createElement('div'); o.id = 'hmx-lounge'; o.className = 'lg-th-' + lgTheme();
    document.body.appendChild(o); document.documentElement.classList.add('hmx-lg-open');
    lgFrame();
    LG.unsubP = db.collection('profiles').doc(id).onSnapshot(function (d) { LG.prof = (d && d.exists && d.data()) || {}; lgPin(); lgMsgs(); try { lgDecorApply(); } catch (e2) {} }, function () {});
    LG.unsub = db.collection('profiles').doc(id).collection('comments').orderBy('createdAt', 'desc').limit(80).onSnapshot(function (s) {
      var a = []; s.forEach(function (d) { var x = d.data() || {}; a.push({ id: d.id, name: x.name || '', text: x.text || '', at: x.createdAt, isCreator: !!x.isCreator }); });
      LG.msgs = a.reverse(); lgMsgs(true);
    }, function (e) { console.error('chantier salon', e); });
    lgMyName().then(function (n) { LG.myName = n; lgInput(); });
  }
  function lgClose() {
    try { if (LG.unsub) LG.unsub(); if (LG.unsubP) LG.unsubP(); } catch (e) {}
    LG.unsub = LG.unsubP = null;
    var o = document.getElementById('hmx-lounge'); if (o) o.remove();
    var v = document.getElementById('hmx-lg-viewer'); if (v) v.remove();
    document.documentElement.classList.remove('hmx-lg-open');
  }
  function lgAvatar(m) {
    var u = (m && (m.photo || m.bioCoverPhoto)) || '';
    if (!u) { var im = document.querySelector('#vitrine-room-body .vitrine-cover img'); if (im && im.getAttribute('src') && !/about:blank/.test(im.getAttribute('src'))) u = im.getAttribute('src'); }
    if (u && !dfIsVid(u)) return ' style="background-image:url(\'' + esc(u) + '\')"';
    return ' data-i="' + esc(((m && m.name) || '?').charAt(0).toUpperCase()) + '"';
  }
  function lgFrame() {
    var o = document.getElementById('hmx-lounge'); if (!o) return;
    var m = lgM() || {}, fr = LANG_FR(), cr = LG.creator;
    var st = (Array.isArray(m.stories) ? m.stories : []).filter(function (x) { return x && x.url; });
    var ph = (Array.isArray(m.galleryPhotos) ? m.galleryPhotos : []).slice().reverse();
    var ttl = fr ? 'Le salon des fans de ' + esc(m.name || '') : esc(m.name || '') + '’s fan lounge';
    var v70 = on('salonTiroir'); o.classList.toggle('lg-cr', v70 && cr); /* v70 : tiroir + onglets à icônes + colonne ordi */
    o.innerHTML = (v70 ? '<div class="lg-col">' : '') + '<section class="lg-top"><div class="lg-bar"><button type="button" class="lg-rb" data-x aria-label="' + lgT('Retour', 'Back') + '">' + LG_BACK + '</button>' +
      '<span class="lg-av"' + lgAvatar(m) + '></span><div class="lg-tt">' + ttl + '<small>' + lgT('Tous ses fans réunis ici', 'All her fans in one place') + '</small></div>' +
      '<button type="button" class="lg-rb" data-th aria-label="' + lgT('Ambiance', 'Mood') + '">' + (o.classList.contains('lg-th-b') ? LG_SUN : LG_MOON) + '</button></div>' +
      (v70 && cr ? '<button type="button" class="lg-dr" aria-expanded="false"><span>' + LG_IG + lgT('Mes reels et catalogue', 'My reels & catalogue') + '</span>' + LG_CHV + '</button>' : '') +
      (v70 ? '<div class="lg-sw"><button type="button" data-sw="r" class="on">' + LG_IR + '<span>Reels</span></button><button type="button" data-sw="c">' + LG_IC + '<span>Catalogue</span></button></div>'
           : '<div class="lg-sw"><button type="button" data-sw="r" class="on">Reels</button><button type="button" data-sw="c">Catalogue</button></div>') +
      '<div class="lg-sec lg-sec-r">Reels' + (cr ? '<label class="lg-add">+ Reel<input type="file" accept="video/*,image/*" data-up="addReel" hidden></label>' : '') + '</div>' +
      '<div class="lg-reels">' + (st.length ? st.map(function (r, i) { return '<button type="button" class="lg-rl" data-r="' + i + '"><i style="background-image:url(\'' + esc(r.url) + '\')">' + (dfIsVid(r.url) ? '<video src="' + esc(r.url) + '#t=0.1" muted playsinline preload="metadata"></video>' : '') + '</i>Reel ' + (i + 1) + '</button>'; }).join('') : '<div class="lg-rph"><span class="d1"></span><span class="d2"></span><i><svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3"/><path d="M8 10l3.5 2L8 14z" fill="#fff"/></svg></i><em>' + lgT('Exclusif \u00b7 bient\u00f4t', 'Exclusive \u00b7 coming soon') + '</em><b>' + lgT('Reels \u00e0 venir', 'Reels coming soon') + '</b><small>' + lgT('Sa premi\u00e8re vid\u00e9o arrive bient\u00f4t', 'Her first video is coming soon') + '</small></div>') + '</div>' +
      '<div class="lg-sec lg-sec-c">Catalogue' + (cr ? '<label class="lg-add">+ Photo<input type="file" accept="image/*" multiple data-up="addPhoto" hidden></label>' : '') + '</div>' +
      '<div class="lg-cat">' + (ph.length ? ph.map(function (p) { var fav = false; try { fav = localStorage.getItem('hm_mfav_' + p.docId) === '1'; } catch (e) {} return '<div class="lg-ph"><button type="button" class="lg-phi" data-open="' + esc(p.url) + '" style="background-image:url(\'' + esc(p.url) + '\')"></button><button type="button" class="lg-like' + (fav ? ' active' : '') + '" data-fav="' + esc(p.docId) + '">' + LG_HE + '<span>' + lgT('J’aime', 'Like') + '</span><span hidden>' + (p.favorites || 0) + '</span></button></div>'; }).join('') : '<p class="lg-none">' + lgT('Ses photos arrivent bientôt.', 'Her photos are coming soon.') + '</p>') + '</div></section>' +
      '<section class="lg-chat"><div class="lg-lbl">' + lgT('Discussion libre', 'Open chat') + '</div><div class="lg-pin-wrap"></div><div class="lg-msgs"></div></section>' +
      '<div class="lg-rules">' + lgT('Salon modéré : pas de numéros, d’e-mails, de liens ni d’insultes.', 'Moderated lounge: no numbers, emails, links or insults.') + '</div><div class="lg-in-wrap"></div>' + (v70 ? '</div>' : '');
    o.querySelector('[data-x]').onclick = lgClose;
    var top0 = o.querySelector('.lg-top'); top0.classList.add('sw-r');
    var dr = o.querySelector('.lg-dr'); /* v70 : tiroir créatrice (garde son état après un ajout) */
    if (dr) { top0.classList.toggle('dr-open', LG.drOpen); dr.setAttribute('aria-expanded', LG.drOpen ? 'true' : 'false'); dr.onclick = function () { LG.drOpen = !LG.drOpen; top0.classList.toggle('dr-open', LG.drOpen); dr.setAttribute('aria-expanded', LG.drOpen ? 'true' : 'false'); }; }
    o.querySelectorAll('[data-sw]').forEach(function (b) { b.onclick = function () { var c = b.getAttribute('data-sw'); top0.classList.toggle('sw-r', c === 'r'); top0.classList.toggle('sw-c', c === 'c'); o.querySelectorAll('[data-sw]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    o.querySelector('[data-th]').onclick = function () { var b = o.classList.contains('lg-th-b'); o.classList.toggle('lg-th-b', !b); o.classList.toggle('lg-th-a', b); try { localStorage.setItem('hmx_chat_theme', b ? 'a' : 'b'); } catch (e) {} this.innerHTML = b ? LG_MOON : LG_SUN; };
    o.querySelectorAll('.lg-rl').forEach(function (b) { b.onclick = function () { lgReel(st, +b.getAttribute('data-r')); }; });
    o.querySelectorAll('[data-open]').forEach(function (b) { b.onclick = function () { try { openLightbox(b.getAttribute('data-open'), 'image'); } catch (e) {} }; });
    o.querySelectorAll('[data-fav]').forEach(function (b) { b.onclick = function () { try { toggleMediaFavorite(LG.id, b.getAttribute('data-fav'), b); } catch (e) {} }; });
    o.querySelectorAll('input[data-up]').forEach(function (inp) { inp.onchange = async function () { var f = Array.prototype.slice.call(inp.files || []); inp.value = ''; if (!f.length || !dfM) return; await dfAct(inp.getAttribute('data-up'), null, f); lgFrame(); lgPin(); lgMsgs(true); lgInput(); }; });
    try { lgDecorBar(o); lgDecorApply(); } catch (e) { console.error('chantier décor salon v82a', e); }
    lgPin(); lgMsgs(true); lgInput();
  }
  function lgPin() {
    var w = document.querySelector('#hmx-lounge .lg-pin-wrap'); if (!w) return;
    var m = lgM() || {}, p = LG.prof && LG.prof.loungePin, txt = p && p.text ? p.text : '';
    if (!txt && !LG.creator) { w.innerHTML = ''; return; }
    var v70p = on('salonTiroir') && LG.creator; /* v70 : « Modifier » sur la ligne du titre, plus de chevauchement */
    w.innerHTML = '<div class="lg-pin' + (v70p ? ' lg-pin-cr' : '') + '"><em>' + LG_PIN + (LANG_FR() ? 'Annonce de ' : 'Announcement from ') + esc(m.name || '') + '</em>' +
      (txt ? (v70p ? '<span class="lg-pin-tx">' + esc(txt) + '</span>' : esc(txt)) : '<span class="lg-pin-ph' + (v70p ? ' lg-pin-tx' : '') + '">' + lgT('Pas encore d’annonce. Épingle ton prochain live ou une nouveauté.', 'No announcement yet. Pin your next live or something new.') + '</span>') +
      (LG.creator ? '<button type="button" class="lg-pin-ed">✎ ' + lgT('Modifier', 'Edit') + '</button>' : '') + '</div>';
    var ed = w.querySelector('.lg-pin-ed'); if (ed) ed.onclick = function () { lgPinEdit(); };
  }
  function lgPinEdit() {
    var w = document.querySelector('#hmx-lounge .lg-pin-wrap'); if (!w) return;
    var p = LG.prof && LG.prof.loungePin, txt = p && p.text ? p.text : '';
    w.innerHTML = '<div class="lg-pin lg-pin-edit"><em>' + LG_PIN + lgT('Mon annonce épinglée', 'My pinned announcement') + '</em><textarea maxlength="280" placeholder="' + esc(lgT('Ex. : « Live ce soir à 21h, venez nombreux ! »', 'E.g. “Live tonight at 9pm, see you there!”')) + '">' + esc(txt) + '</textarea><div class="lg-pin-row"><button type="button" data-del>' + lgT('Retirer l’annonce', 'Remove announcement') + '</button><button type="button" data-ok>' + lgT('Épingler', 'Pin') + '</button></div></div>';
    var ta = w.querySelector('textarea');
    w.querySelector('[data-del]').onclick = function () { lgPinSave(''); };
    w.querySelector('[data-ok]').onclick = function () { lgPinSave(ta.value); };
  }
  /* v82a — décor du salon des fans au choix de la créatrice (maquette 70 validée) : 3 bonshommes rouges (PAR DÉFAUT) ou cerises
     (ancien décor, gardé). Choix enregistré dans profiles/{id}.loungeDecor ('people' | 'cherry'), comme l'annonce épinglée.
     Bouton flèche (celle du logo) à côté de la lune, visible seulement par la créatrice + rubrique « Décor du salon » du tableau de bord.
     Retour arrière : SW.decorSalon.bloque = false (les cerises reviennent partout) */
  var LG_PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 11.5L21 3.5l-6.2 17-3.4-6.4z" fill="#e8264a"/><path d="M21 3.5l-9.6 10.6.5 6.1z" fill="#fff" opacity=".9"/><path d="M11.4 14.1l.5 6.1 2.9-5.4z" fill="#8a0c26"/></svg>';
  var DC_IMG = { p: 'hmx-salon-bonshommes.webp?v=1', c: 'hmx-salon-cerises.webp' };
  function lgDecorOf(prof) { return prof && prof.loungeDecor === 'cherry' ? 'c' : 'p'; }
  function lgDecorApply() {
    var o = document.getElementById('hmx-lounge'); if (!o) return;
    var d = lgDecorOf(LG.prof);
    o.classList.toggle('lg-dc-p', on('decorSalon') && d === 'p');
    Array.prototype.forEach.call(o.querySelectorAll('.lg-dcm [data-dcv]'), function (b) { b.classList.toggle('sel', b.getAttribute('data-dcv') === d); });
  }
  function lgDecorSave(v, id) {
    id = id || LG.id; if (!id) return;
    var val = v === 'c' ? 'cherry' : 'people';
    return db.collection('profiles').doc(id).set({ loungeDecor: val }, { merge: true }).then(function () {
      if (LG.id === id) { LG.prof = LG.prof || {}; LG.prof.loungeDecor = val; lgDecorApply(); }
      Array.prototype.forEach.call(document.querySelectorAll('#hmx-lg-dash [data-dcv]'), function (b) { b.classList.toggle('sel', b.getAttribute('data-dcv') === v); });
      dfToast('Décor du salon enregistré.', 'Lounge decor saved.');
    }).catch(function () { dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); });
  }
  function lgDecorChoices() {
    return '<button type="button" data-dcv="p"><img src="' + DC_IMG.p + '" alt=""><span><b>' + lgT('Bonshommes', 'People') + '</b><small>' + lgT('Par défaut', 'Default') + '</small></span><i></i></button>' +
      '<button type="button" data-dcv="c"><img src="' + DC_IMG.c + '" alt=""><span><b>' + lgT('Cerises', 'Cherries') + '</b><small>' + lgT('Ancien décor', 'Previous decor') + '</small></span><i></i></button>';
  }
  /* bouton flèche + petit menu dans la barre du salon (créatrice seulement) */
  function lgDecorBar(o) {
    if (!on('decorSalon') || !LG.creator) return;
    var bar = o.querySelector('.lg-bar'), th = bar && bar.querySelector('[data-th]'); if (!th || bar.querySelector('.lg-dcb')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lg-rb lg-dcb'; b.setAttribute('aria-label', lgT('Décor de mon salon', 'My lounge decor')); b.innerHTML = LG_PLANE;
    var m = document.createElement('div'); m.className = 'lg-dcm'; m.hidden = true;
    m.innerHTML = '<div class="h">' + lgT('Décor de mon salon', 'My lounge decor') + '</div>' + lgDecorChoices() + '<p>' + lgT('Visible par tous tes fans. Toi seule vois ce bouton.', 'Visible to all your fans. Only you see this button.') + '</p>';
    var tp = o.querySelector('.lg-top');
    var show = function (v) { m.hidden = !v; b.classList.toggle('on', v); if (tp) tp.classList.toggle('dc-open', v); }; /* le menu passe au-dessus du chat */
    b.onclick = function (e) { e.stopPropagation(); show(m.hidden); };
    m.addEventListener('click', function (e) { e.stopPropagation(); var x = e.target.closest('[data-dcv]'); if (!x) return; lgDecorSave(x.getAttribute('data-dcv')); show(false); });
    o.addEventListener('click', function () { if (!m.hidden) show(false); });
    th.parentNode.insertBefore(b, th); bar.appendChild(m);
  }

  function lgPinSave(v, id) {
    v = String(v || '').trim().slice(0, 280); id = id || LG.id;
    if (v && lgBlocked(v)) { dfToast('Annonce bloquée : pas de numéros, d’e-mails, de liens ni d’insultes.', 'Announcement blocked: no numbers, emails, links or insults.'); return Promise.resolve(false); }
    return db.collection('profiles').doc(id).set({ loungePin: { text: v, at: Date.now() } }, { merge: true }).then(function () {
      LG.prof = LG.prof || {}; LG.prof.loungePin = { text: v }; lgPin();
      dfToast(v ? 'Annonce épinglée.' : 'Annonce retirée.', v ? 'Announcement pinned.' : 'Announcement removed.'); return true;
    }).catch(function () { dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); return false; });
  }
  function lgMsgs(scroll) {
    var box = document.querySelector('#hmx-lounge .lg-msgs'); if (!box) return;
    var m = lgM() || {}, crIds = (LG.prof && Array.isArray(LG.prof.loungeCreatorIds)) ? LG.prof.loungeCreatorIds : [], mine = lgMine();
    var shown = LG.msgs.filter(function (x) { return lgShow(x, crIds); });
    if (!shown.length) { var nm0 = esc(m.name || ''); box.innerHTML = '<div class="lg-first"><i>' + LG_CM + '</i><b>' + (LANG_FR() ? 'Sois le premier \u00e0 discuter avec ' + nm0 : 'Be the first to chat with ' + nm0) + '</b><span>' + lgT('Le salon vient d\u2019ouvrir : lance la conversation, elle passe lire vos messages \u2728', 'The lounge just opened: start the conversation, she drops by to read your messages \u2728') + '</span></div>'; return; }
    var atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    box.innerHTML = shown.map(function (x) {
      var isCr = x.isCreator || crIds.indexOf(x.id) >= 0, me = LG.creator ? isCr : mine.indexOf(x.id) >= 0;
      var cls = 'lg-row ' + (me ? 'me' : 'them') + (isCr ? ' cr' : '');
      var nm = me && !isCr ? lgT('Toi', 'You') : esc(isCr ? (m.name || x.name) : x.name);
      return '<div class="' + cls + '"><div class="lg-who">' + nm + (isCr ? '<span class="lg-badge">' + lgT('CRÉATRICE', 'CREATOR') + '</span>' : '') + '<s>' + lgTime(x.at) + '</s></div><div class="lg-bw"><div class="lg-bub">' + esc(x.text) + '</div>' +
        (LG.creator && !isCr ? '<button type="button" class="lg-del" data-del="' + esc(x.id) + '" aria-label="' + lgT('Retirer', 'Remove') + '">✕</button>' : '') + '</div></div>';
    }).join('');
    box.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-del'); db.collection('profiles').doc(LG.id).collection('comments').doc(id).delete().then(function () { dfToast('Message retiré.', 'Message removed.'); }).catch(function () { dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); }); }; });
    if (scroll || atBottom) box.scrollTop = box.scrollHeight;
  }
  function lgInput() {
    var w = document.querySelector('#hmx-lounge .lg-in-wrap'); if (!w) return;
    if (!lgLoggedIn()) {
      w.innerHTML = '<div class="lg-lock">' + lgT('Connecte-toi ou crée ton compte gratuit pour écrire dans le salon.', 'Log in or create your free account to write in the lounge.') + '<button type="button">' + lgT('Rejoindre le salon', 'Join the lounge') + '</button></div>';
      w.querySelector('button').onclick = function () { /* v68 : pas de clic fantôme, salon gardé à l'écran jusqu'à l'inscription (pas de flash), page « Créer un compte membre » */
        if (Date.now() - (window.__hmxLgAt || 0) < 800) return;
        try { if (typeof closeVitrineRoom === 'function') closeVitrineRoom(); } catch (e) {}
        setTimeout(function () { try { openMemberModal(); var u = memberAuth && memberAuth.currentUser; if ((!u || u.isAnonymous) && typeof renderMemberSignup === 'function') renderMemberSignup(); window.scrollTo(0, 0); } catch (e) {} lgClose(); }, 60); };
      return;
    }
    if (w.querySelector('.lg-in')) return;
    w.innerHTML = '<div class="lg-warn" hidden></div><div class="lg-in"><input type="text" maxlength="500" autocomplete="off" placeholder="' + esc(lgT('Écris dans le salon…', 'Write in the lounge…')) + '"><button type="button" aria-label="' + lgT('Envoyer', 'Send') + '">➤</button></div>';
    var inp = w.querySelector('input'), btn = w.querySelector('.lg-in button'), warn = w.querySelector('.lg-warn');
    var send = async function () {
      var v = (inp.value || '').trim(); if (!v || btn.disabled) return;
      if (lgBlocked(v)) { warn.hidden = false; warn.textContent = lgT('Message bloqué : les numéros, e-mails, liens et insultes ne sont pas autorisés dans le salon. Garde un échange respectueux ♡', 'Message blocked: numbers, emails, links and insults are not allowed in the lounge. Keep it respectful ♡'); return; }
      warn.hidden = true; btn.disabled = true;
      try {
        if (auth && !auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) {} }
        var name = (LG.myName || (LG.creator ? '' : lgT('Fan', 'Fan'))).slice(0, 30);
        var ref = db.collection('profiles').doc(LG.id);
        var dr = await ref.collection('comments').add({ name: name, text: v.slice(0, 500), createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        if (LG.creator) { await ref.set({ loungeCreatorIds: firebase.firestore.FieldValue.arrayUnion(dr.id) }, { merge: true }); }
        else lgAddMine(dr.id);
        inp.value = '';
      } catch (e) { console.error('chantier salon envoi', e); dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); }
      btn.disabled = false;
    };
    btn.onclick = send;
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } };
    inp.oninput = function () { warn.hidden = true; };
  }
  /* ---------- Reel + dialogue (comme Instagram) ---------- */
  function lgReel(st, i) {
    var r = st[i]; if (!r) return;
    var fr = LANG_FR(), m = lgM() || {}, rid = 'reel_' + (r.id || ('i' + i)), likeKey = 'hm_mfav_' + rid;
    var old = document.getElementById('hmx-lg-viewer'); if (old) old.remove();
    var liked = false; try { liked = localStorage.getItem(likeKey) === '1'; } catch (e) {}
    var v = document.createElement('div'); v.id = 'hmx-lg-viewer';
    v.innerHTML = '<div class="lgv-vid">' + (dfIsVid(r.url) ? '<video src="' + esc(r.url) + '" autoplay loop playsinline controls></video>' : '<img src="' + esc(r.url) + '" alt="">') +
      '<div class="lgv-top"><span class="lg-av"' + (m.photo ? ' style="background-image:url(\'' + esc(m.photo) + '\')"' : '') + '></span>' + esc(m.name || '') + '<button type="button" class="lgv-x" aria-label="' + lgT('Fermer', 'Close') + '">✕</button></div>' +
      '<div class="lgv-side"><button type="button" class="lgv-like' + (liked ? ' on' : '') + '">' + LG_HE + '<span>' + lgT('J’aime', 'Like') + '</span><span hidden>0</span></button><button type="button" class="lgv-cm">' + LG_CM + '<span>' + lgT('Dialogue', 'Chat') + '</span></button></div></div>' +
      '<div class="lgv-sheet"><div class="lgv-gr"></div><h4>' + lgT('Dialogue autour de ce reel', 'Chat about this reel') + '</h4><div class="lgv-list"><p class="lg-none">…</p></div><div class="lg-warn" hidden></div>' +
      (lgLoggedIn() ? '<div class="lgv-in"><input type="text" maxlength="500" placeholder="' + esc(lgT('Ajoute un commentaire…', 'Add a comment…')) + '"><button type="button">' + lgT('Envoyer', 'Send') + '</button></div>' : '<div class="lg-lock">' + lgT('Connecte-toi ou crée ton compte gratuit pour écrire dans le salon.', 'Log in or create your free account to write in the lounge.') + '</div>') + '</div>';
    document.body.appendChild(v);
    var mref = db.collection('profiles').doc(LG.id).collection('media').doc(rid);
    v.querySelector('.lgv-x').onclick = function () { v.remove(); };
    v.querySelector('.lgv-cm').onclick = function () { v.classList.toggle('sheet-open'); };
    if (window.innerWidth >= 900) v.classList.add('sheet-open');
    var lb = v.querySelector('.lgv-like');
    lb.onclick = async function () {
      var on1 = lb.classList.contains('on');
      try { if (auth && !auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) {} } await mref.set({ favorites: firebase.firestore.FieldValue.increment(on1 ? -1 : 1) }, { merge: true }); localStorage.setItem(likeKey, on1 ? '0' : '1'); lb.classList.toggle('on', !on1); } catch (e) {}
    };
    var load = function () {
      mref.collection('comments').orderBy('createdAt', 'asc').limit(100).get().then(function (s) {
        var crIds = (LG.prof && Array.isArray(LG.prof.loungeCreatorIds)) ? LG.prof.loungeCreatorIds : [], h = '';
        s.forEach(function (d) { var x = d.data() || {}, isCr = crIds.indexOf(d.id) >= 0; if (!lgShow({ id: d.id, text: x.text, at: x.createdAt }, crIds)) return; h += '<div class="lgv-c' + (isCr ? ' cr' : '') + '"><i>' + esc(((x.name || '?')[0] || '?').toUpperCase()) + '</i><div><b>' + esc(isCr ? (m.name || x.name) : (x.name || '')) + '<s>' + (isCr ? lgT('Créatrice', 'Creator') : lgTime(x.createdAt)) + '</s></b>' + esc(x.text || '') + '</div>' + (LG.creator && !isCr ? '<button type="button" class="lg-del" data-d="' + d.id + '">✕</button>' : '') + '</div>'; });
        var list = v.querySelector('.lgv-list'); list.innerHTML = h || '<p class="lg-none">' + lgT('Sois le premier à commenter ce reel ✨', 'Be the first to comment on this reel ✨') + '</p>';
        list.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { mref.collection('comments').doc(b.getAttribute('data-d')).delete().then(load).catch(function () {}); }; });
        list.scrollTop = list.scrollHeight;
      }).catch(function () {});
    };
    load();
    var inp = v.querySelector('.lgv-in input');
    if (inp) {
      var b2 = v.querySelector('.lgv-in button'), warn = v.querySelector('.lg-warn');
      var send = async function () {
        var t = (inp.value || '').trim(); if (!t || b2.disabled) return;
        if (lgBlocked(t)) { warn.hidden = false; warn.textContent = lgT('Message bloqué : les numéros, e-mails, liens et insultes ne sont pas autorisés dans le salon. Garde un échange respectueux ♡', 'Message blocked: numbers, emails, links and insults are not allowed in the lounge. Keep it respectful ♡'); return; }
        warn.hidden = true; b2.disabled = true;
        try {
          if (auth && !auth.currentUser) { try { await auth.signInAnonymously(); } catch (e) {} }
          var dr = await mref.collection('comments').add({ name: (LG.myName || 'Fan').slice(0, 30), text: t.slice(0, 500), createdAt: firebase.firestore.FieldValue.serverTimestamp() });
          if (LG.creator) await db.collection('profiles').doc(LG.id).set({ loungeCreatorIds: firebase.firestore.FieldValue.arrayUnion(dr.id) }, { merge: true });
          inp.value = ''; load();
        } catch (e) { dfToast('Une erreur est survenue, réessaie.', 'Something went wrong, please try again.'); }
        b2.disabled = false;
      };
      b2.onclick = send; inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } };
    }
  }
  /* ---------- Entrées : onglet Communauté du profil + dashboard ---------- */
  function salonFans() {
    var on1 = on('salonFans'); document.documentElement.classList.toggle('hmx-lg', on1);
    document.documentElement.classList.toggle('hmx-sl70', on1 && on('salonTiroir')); /* v70 */
    document.documentElement.classList.toggle('hmx-nocm', on('sansComments')); /* v70 : Comments caché, pas supprimé */
    if (!on1) return;
    var fr = LANG_FR(), k = fr ? 'fr' : 'en';
    /* profil (fan) */
    var pan = document.getElementById('room-tab-panel-chat');
    var fav = document.querySelector('#vitrine-room-body .room-fav-btn'), pid = fav && fav.getAttribute('data-id');
    if (pan && pid) {
      var pv = pan.querySelector(':scope > .lg-prev');
      if (!pv || pv.getAttribute('data-k') !== k + pid + lgTheme()) {
        if (!pv) { pv = document.createElement('div'); pv.className = 'lg-prev'; pan.insertBefore(pv, pan.firstChild); }
        pv.setAttribute('data-k', k + pid + lgTheme()); pan.classList.add('hmx-lg-on');
        var m = (roster || []).find(function (x) { return x && x.id === pid; }) || {};
        var thH = lgTheme(), nmH = esc(m.name || '');
        var RL = [['\u2713', lgT('Sois respectueux : on est l\u00e0 pour se faire plaisir.', 'Be respectful: we\u2019re here to have a good time.')], ['\u2715', lgT('Pas de num\u00e9ros de t\u00e9l\u00e9phone, d\u2019e-mails ni de liens.', 'No phone numbers, emails or links.')], ['\u2715', lgT('Pas d\u2019insultes, dans aucune langue.', 'No insults, in any language.')], ['\u2713', fr ? 'Chaque message est mod\u00e9r\u00e9 automatiquement ; ' + nmH + ' peut retirer un message.' : 'Every message is moderated automatically; ' + nmH + ' can remove a message.']];
        pv.innerHTML = '<div class="lg-hero lg-th-' + thH + (on('decorSalon') ? ' lg-dc-p' : '') + '"><span class="lg-hch"></span><div class="lg-hin"><span class="lg-hk">\u2661 ' + lgT('Salon des fans', 'Fan lounge') + '</span><h3>' + (fr ? 'Le salon des fans de ' + nmH : nmH + '\u2019s fan lounge') + '</h3><p class="lg-hs">' + lgT('Tous ses fans r\u00e9unis ici. Parle, partage, fais connaissance.', 'All her fans in one place. Chat, share, get to know each other.') + '</p></div>' +
          '<div class="lg-hrt">' + lgT('Les r\u00e8gles du salon', 'Lounge rules') + '</div><ul class="lg-hul">' + RL.map(function (r) { return '<li class="' + (r[0] === '\u2715' ? 'no' : '') + '"><i>' + r[0] + '</i><span>' + r[1] + '</span></li>'; }).join('') + '</ul>' +
          '<div class="lg-hbadge" hidden>\u2728 ' + (fr ? 'Le salon vient d\u2019ouvrir : sois le premier \u00e0 discuter avec ' + nmH + '.' : 'The lounge just opened: be the first to chat with ' + nmH + '.') + '</div><button type="button" class="lg-enter">' + lgT('Entrer dans le salon', 'Enter the lounge') + '</button><p class="lg-hpm">' + lgT('Envie d\u2019un moment rien qu\u2019\u00e0 vous ? \u00ab Viens lui parler \u00bb : elle te r\u00e9pond en priv\u00e9.', 'Want a moment just between you two? \u201cTalk to her\u201d: she replies in private.') + '</p></div>';
        var eb = pv.querySelector('.lg-enter'), lastGo = 0;
        var goIn = function (ev) { if (ev) { ev.preventDefault(); ev.stopPropagation(); } var now = Date.now(); if (now - lastGo < 600) return; lastGo = now; lgOpen(pid, false); };
        eb.addEventListener('pointerup', goIn); eb.addEventListener('click', goIn);
        Promise.all([db.collection('profiles').doc(pid).get(), db.collection('profiles').doc(pid).collection('comments').orderBy('createdAt', 'desc').limit(30).get()]).then(function (r) {
          var crIds = (r[0] && r[0].exists && r[0].data().loungeCreatorIds) || [], n = 0;
          try { var hro = pv.querySelector('.lg-hero'); if (hro) hro.classList.toggle('lg-dc-p', on('decorSalon') && lgDecorOf(r[0] && r[0].exists && r[0].data()) === 'p'); } catch (e3) {}
          r[1].forEach(function (d) { var x = d.data() || {}; if (lgShow({ id: d.id, text: x.text, at: x.createdAt }, crIds)) n++; });
          var bd = pv.querySelector('.lg-hbadge'); if (bd) bd.hidden = n > 0;
        }).catch(function () { var bd = pv.querySelector('.lg-hbadge'); if (bd) bd.hidden = false; });
      }
    }
    /* dashboard (créatrice) */
    var cb = document.getElementById('my-tab-btn-comments'), cp = document.getElementById('my-tab-panel-comments'), myId = dfMyId();
    if (cb && !document.getElementById('hmx-lg-menu')) {
      var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'my-tab-btn'; nb.id = 'hmx-lg-menu';
      nb.onclick = function () { cb.click(); /* v81n : la page s'ouvre TOUT EN HAUT (titre visible), comme les autres pages — plus de défilement vers le bas */ [0, 60, 160].forEach(function (d) { setTimeout(function () { try { window.scrollTo(0, 0); var sc = document.getElementById('hm-cr-scroller'); if (sc) sc.scrollTop = 0; } catch (e) {} }, d); }); };
      cb.after(nb);
    }
    var mb = document.getElementById('hmx-lg-menu');
    if (mb && mb.getAttribute('data-k') !== k) { mb.setAttribute('data-k', k); mb.innerHTML = '<span class="my-tab-icon"><svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round"><circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.6"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7-3.7"/></svg></span>' + lgT('Salon des fans', 'Fan lounge'); }
    if (cp && myId) {
      var dsh = document.getElementById('hmx-lg-dash');
      if (!dsh || dsh.getAttribute('data-k') !== k + myId) {
        if (!dsh) { dsh = document.createElement('div'); dsh.id = 'hmx-lg-dash'; cp.insertBefore(dsh, cp.firstChild); }
        dsh.setAttribute('data-k', k + myId);
        dsh.innerHTML = '<h2 class="lg-dh2"><i>' + '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.6"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7-3.7"/></svg></i>' + lgT('Mon salon des fans', 'My fan lounge') + '</h2>' +
          '<p class="lg-dp">' + (on('loungeUnePage') ? lgT('Là où tous tes fans se retrouvent et discutent ensemble.', 'Where all your fans meet and chat together.') : lgT('Ici, tous tes fans se retrouvent et parlent ensemble. Épingle une annonce (ton prochain live, une nouveauté), passe dire bonjour quand tu veux, et retire les messages qui ne respectent pas les règles.', 'This is where all your fans meet and chat together. Pin an announcement (your next live, something new), drop by whenever you like, and remove any message that breaks the rules.')) + '</p>' +
          '<label class="lg-dl">' + lgT('Mon annonce épinglée', 'My pinned announcement') + '</label><textarea class="lg-dta" maxlength="280" placeholder="' + esc(lgT('Ex. : « Live ce soir à 21h, venez nombreux ! »', 'E.g. “Live tonight at 9pm, see you there!”')) + '"></textarea>' +
          '<div class="lg-drow"><button type="button" class="lg-dgh" data-del>' + lgT('Retirer l’annonce', 'Remove announcement') + '</button><button type="button" class="lg-dpr" data-ok>' + lgT('Épingler', 'Pin') + '</button></div>' +
          '<p class="lg-dnote">' + lgT('Ton annonce reste en haut du salon jusqu’à ce que tu la changes ou la retires.', 'Your announcement stays at the top of the lounge until you change or remove it.') + '</p>' +
          (on('decorSalon') ? '<label class="lg-dl">' + lgT('Décor du salon', 'Lounge decor') + '</label><p class="lg-dnote" style="margin-top:0">' + lgT('Choisis l’image qui décore ton salon. Tu peux changer quand tu veux.', 'Choose the picture that decorates your lounge. You can change it anytime.') + '</p><div class="lg-dcg">' + lgDecorChoices() + '</div>' : '') +
          '<button type="button" class="lg-dopen">' + lgT('Ouvrir mon salon', 'Open my lounge') + '</button>';
        var ta = dsh.querySelector('.lg-dta');
        db.collection('profiles').doc(myId).get().then(function (d) { var p = d && d.exists && d.data().loungePin; if (p && p.text && !ta.value) ta.value = p.text;
          var dv = lgDecorOf(d && d.exists && d.data()); Array.prototype.forEach.call(dsh.querySelectorAll('[data-dcv]'), function (b) { b.classList.toggle('sel', b.getAttribute('data-dcv') === dv); }); }).catch(function () {});
        Array.prototype.forEach.call(dsh.querySelectorAll('[data-dcv]'), function (b) { b.onclick = function () { lgDecorSave(b.getAttribute('data-dcv'), myId); }; });
        dsh.querySelector('[data-ok]').onclick = function () { lgPinSave(ta.value, myId); };
        dsh.querySelector('[data-del]').onclick = function () { ta.value = ''; lgPinSave('', myId); };
        dsh.querySelector('.lg-dopen').onclick = function () { if (!dfM || dfM.id !== myId) dfM = dfFindM(); lgOpen(myId, true); };
      }
    }
  }

  /* v63 — « Cherry Teaser » devient « Main reel / Reel principal » ; la partie Reels de cet onglet est cachée
     (les reels sont dans le Fil d'actualité). Rien n'est supprimé. Débloquer : SW.mainReel.bloque = false. */
  var MR_ICO = '<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l2.5 5.5M14 3l2.5 5.5"/><path d="M10.5 12.5v5l4.2-2.5z" fill="currentColor"/></svg>';
  /* v81 — Reel principal : nom + légende sur la carte vidéo, « Partager ta page » dans un cadre (apparence seulement, rien déplacé hors de la page) */
  var mrsOpen = false;
  var MRS_I = {
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    cmt: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>',
    mark: '<svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></svg>',
    reel: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    arch: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10h14V9M10 13h4"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'
  };
  /* v81c — structure réseau social : onglets, carte vidéo + icônes grisées, boutons, réglages repliés. Rien supprimé : les éléments sont seulement déplacés dans « Réglages et partage » (mêmes ids, mêmes boutons). */
  function mrsLayout(pn, fr) {
    var pv = pn.querySelector('#my-teaser-preview'), file = pn.querySelector('#my-teaser-file'), sv = pn.querySelector('#my-teaser-save-btn'), share = pn.querySelector('.hmx-mrs-share');
    if (!pv || !file || !sv || !share) return;
    /* onglets Main reel / Archive */
    var seg = pn.querySelector(':scope > .hmx-mrs-seg');
    if (!seg) {
      seg = document.createElement('div'); seg.className = 'hmx-mrs-seg';
      seg.innerHTML = '<button type="button" class="on" data-a="m">' + MRS_I.reel + '<span></span></button><button type="button" data-a="a">' + MRS_I.arch + '<span></span></button>';
      pn.insertBefore(seg, pn.firstChild);
      /* v81e : bloc d'introduction (icône + titre + texte encadré) AU-DESSUS des onglets. Le texte vient du paragraphe d'origine, qui reste masqué (rien supprimé). */
      var oldp = pn.querySelector('.hmx-mrs-old'), hero = document.createElement('div'); hero.className = 'hmx-mrs-hero';
      hero.innerHTML = '<div class="ht">' + MRS_I.reel + '<span></span></div><div class="hp"></div>';
      hero.querySelector('.hp').textContent = oldp ? oldp.textContent : ''; if (!oldp) hero.querySelector('.hp').hidden = true;
      pn.insertBefore(hero, seg);
    }
    var hs = pn.querySelector('.hmx-mrs-hero .ht span'); if (hs) hs.textContent = fr ? 'Reel principal' : 'Main reel';
    var l1 = fr ? 'Reel principal' : 'Main reel', l2 = fr ? 'Archives' : 'Archive', bs = seg.querySelectorAll('button span');
    if (bs[0].textContent !== l1) bs[0].textContent = l1; if (bs[1].textContent !== l2) bs[1].textContent = l2;
    /* icônes grisées sur la carte vidéo */
    var ov = pv.querySelector(':scope > .hmx-mrs-ov');
    if (ov && on('reelIcones') && !pv.querySelector(':scope > .hmx-mrs-rail')) {
      var rl = document.createElement('div'); rl.className = 'hmx-mrs-rail'; rl.setAttribute('aria-hidden', 'true');
      rl.innerHTML = '<i>' + MRS_I.heart + '</i><i>' + MRS_I.cmt + '</i><i>' + MRS_I.send + '</i><i>' + MRS_I.mark + '</i>'; pv.appendChild(rl);
    }
    /* bouton « Remplacer le reel » quand une vidéo existe déjà */
    var lab = file.closest('label'), has = !!pv.querySelector('video,img:not(.hmx-mrs-x)');
    if (lab) {
      var want = has ? (fr ? 'Remplacer le reel' : 'Replace reel') : (fr ? 'Choisir une vidéo' : 'Choose a video');
      for (var ni = 0; ni < lab.childNodes.length; ni++) { var nd = lab.childNodes[ni]; if (nd.nodeType === 3 && nd.nodeValue.trim() && nd.nodeValue.trim() !== want) nd.nodeValue = want; }
    }
    /* v81f : PAS de tiroir. Ordre : vidéo, Remplacer, Enregistrer / Supprimer, légende, visibilité, partage, règles. Éléments seulement déplacés (mêmes ids), rien supprimé. */
    var saveRow = sv.parentElement, chooseRow = lab && lab.parentElement;
    if (chooseRow && saveRow && !saveRow.getAttribute('data-hmx-ord') && saveRow.parentElement === pn && chooseRow.parentElement === pn) { chooseRow.after(saveRow); saveRow.setAttribute('data-hmx-ord', '1'); var hintp = saveRow.nextElementSibling; if (hintp && hintp.tagName === 'P') hintp.classList.add('hmx-mrs-old'); }
    /* onglet Archive (grille de ce qui est déjà stocké) */
    mrsArch(pn, fr);
  }
  var mrsTab = 'm', mrsFilt = 'all', mrsKey = '';
  /* v81q : le haut de la page (titre, texte, onglets, filtres) ne bouge plus quand on change d'onglet ou de filtre : la page ne rétrécit jamais pendant qu'on est dessus */
  function mrsHold(pn) {
    try {
      var cs = getComputedStyle(pn), h = pn.offsetHeight;
      if (cs.boxSizing !== 'border-box') h -= (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
      var cur = parseFloat(pn.style.minHeight) || 0; if (h > cur) pn.style.minHeight = h + 'px';
    } catch (e) {}
  }
  function mrsArch(pn, fr) {
    var seg = pn.querySelector(':scope > .hmx-mrs-seg'), ar = pn.querySelector(':scope > .hmx-mrs-arch'), m = dfFindM(); if (!seg) return;
    if (!ar) {
      ar = document.createElement('div'); ar.className = 'hmx-mrs-arch'; seg.after(ar);
      seg.querySelector('[data-a=a]').onclick = function () { mrsHold(pn); mrsTab = 'a'; mrsKey = ''; mrsArch(pn, LANG_FR()); try { titreMenu(); } catch (e) {} };
      seg.querySelector('[data-a=m]').onclick = function () { mrsHold(pn); mrsTab = 'm'; mrsKey = ''; mrsArch(pn, LANG_FR()); try { titreMenu(); } catch (e) {} };
      ar.addEventListener('click', function (e) {
        var ch = e.target.closest('[data-f]'); if (ch) { mrsHold(pn); mrsFilt = ch.getAttribute('data-f'); mrsKey = ''; mrsArch(pn, LANG_FR()); return; }
        var c = e.target.closest('[data-open]'); if (c) { try { openLightbox(c.getAttribute('data-open'), c.getAttribute('data-ty')); } catch (er) {} }
      });
    }
    pn.classList.toggle('hmx-mrs-ta', mrsTab === 'a');
    seg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-a') === mrsTab); });
    var hp = pn.querySelector('.hmx-mrs-hero .hp'), oldp = pn.querySelector('.hmx-mrs-old'), htx = mrsTab === 'a'
      ? (fr ? 'Ton espace de rangement : tes reels, tes photos et ton coffre, au même endroit. Toi seule le vois ici.' : 'Your storage space: your reels, photos and vault in one place. Only you see it here.')
      : (oldp ? oldp.textContent : '');
    if (hp) {
      /* v81q : les deux textes (Main reel / Archive) sont superposés dans le même cadre : le cadre garde toujours la même hauteur, les onglets ne bougent pas */
      var hm = hp.querySelector('.hp-m'), ha = hp.querySelector('.hp-a');
      if (!hm || !ha) { hp.textContent = ''; hm = document.createElement('span'); hm.className = 'hp-m'; ha = document.createElement('span'); ha.className = 'hp-a'; hp.appendChild(hm); hp.appendChild(ha); }
      var tm = oldp ? oldp.textContent : '', ta2 = fr ? 'Ton espace de rangement : tes reels, tes photos et ton coffre, au même endroit. Toi seule le vois ici.' : 'Your storage space: your reels, photos and vault in one place. Only you see it here.';
      if (hm.textContent !== tm) hm.textContent = tm; if (ha.textContent !== ta2) ha.textContent = ta2;
      hp.hidden = !tm && mrsTab === 'm';
    }
    if (mrsTab !== 'a' || !m) return;
    var st = (Array.isArray(m.stories) ? m.stories : []).filter(function (x) { return x && x.url; }), tz = (m.galleryVideos || []).filter(function (x) { return x && x.url; }),
        ph = (m.galleryPhotos || []).filter(function (x) { return x && x.url; }), vl = (m.privateVideos || []).concat(m.privatePhotos || []).filter(function (x) { return x && x.url; });
    var key = [mrsFilt, st.length, tz.length, ph.length, vl.length, fr].join('|'); if (key === mrsKey) return; mrsKey = key;
    var items = [];
    if (mrsFilt === 'all' || mrsFilt === 'r') st.concat(tz).forEach(function (x) { items.push([x.url, 0]); });
    if (mrsFilt === 'all' || mrsFilt === 'p') ph.forEach(function (x) { items.push([x.url, 0]); });
    if (mrsFilt === 'all' || mrsFilt === 'v') vl.forEach(function (x) { items.push([x.url, 1]); });
    var names = { all: fr ? 'Tout' : 'All', r: 'Reels', p: 'Photos', v: fr ? 'Coffre' : 'Vault' };
    var chips = ['all', 'r', 'p', 'v'].map(function (k) { return '<button type="button" class="hmx-ar-chip' + (k === mrsFilt ? ' on' : '') + '" data-f="' + k + '">' + names[k] + '</button>'; }).join('');
    var cells = items.map(function (it) { var vid = dfIsVid(it[0]); return '<button type="button" class="hmx-ar-c" data-open="' + esc(it[0]) + '" data-ty="' + (vid ? 'video' : 'image') + '">' + dfMedia(it[0], vid) + (it[1] ? '<i>' + MRS_I.lock + '</i>' : '') + '</button>'; }).join('');
    ar.innerHTML = '<div class="hmx-ar-chips">' + chips + '</div>' + (cells ? '<div class="hmx-ar-grid">' + cells + '</div>' : '<p class="hmx-ar-empty">' + (fr ? 'Rien de rangé ici pour l\u2019instant.' : 'Nothing stored here yet.') + '</p>');
  }
  function mrsFix(pn) {
    var fr = LANG_FR(), m = dfFindM(), pv = pn.querySelector('#my-teaser-preview');
    var nt = pn.querySelector(':scope > .hmx-mrs-note'), ntx = fr ? 'C\u2019est ta vitrine gratuite, mise en avant sur l\u2019accueil du site. Un lien à coller dans ta bio pour ramener du monde.' : 'This is your free showcase, featured on the site\u2019s homepage. Paste the link in your bio to bring people in.';
    if (!nt) { var p0 = pn.querySelector(':scope > p'); if (p0) { nt = document.createElement('p'); nt.className = 'hmx-mrs-note'; p0.classList.add('hmx-mrs-old'); p0.parentNode.insertBefore(nt, p0); } }
    if (nt && nt.textContent !== ntx) nt.textContent = ntx;
    if (pv) {
      var cap = pn.querySelector('#my-teaser-caption'), txt = cap && cap.value ? cap.value.trim() : '', ph = fr ? 'Ta légende apparaît ici.' : 'Your caption appears here.';
      var ov = pv.querySelector(':scope > .hmx-mrs-ov'); if (!ov) { ov = document.createElement('div'); ov.className = 'hmx-mrs-ov'; pv.appendChild(ov); }
      var k = ((m && m.name) || '') + '|' + (txt || ph);
      if (ov.getAttribute('data-k') !== k) { ov.setAttribute('data-k', k); ov.innerHTML = '<b>' + esc((m && m.name) || '') + '</b><span>' + esc(txt || ph) + '</span>'; }
    }
    if (!pn.querySelector('.hmx-mrs-share')) {
      var st = null; pn.querySelectorAll(':scope > h3').forEach(function (h) { if (h.textContent.indexOf('📣') > -1) st = h; });
      if (st) {
        var sh = document.createElement('div'); sh.className = 'hmx-mrs-share'; st.parentNode.insertBefore(sh, st);
        var n = st; while (n && n.tagName !== 'HR') { var nx = n.nextElementSibling; sh.appendChild(n); n = nx; }
      }
    }
    mrsLayout(pn, fr);
  }
  function mainReel() {
    var on1 = on('mainReel'); document.documentElement.classList.toggle('hmx-mr', on1); document.documentElement.classList.toggle('hmx-mrs', on1 && on('reelSocial'));
    if (!on1) return;
    var lbl = LANG_FR() ? 'Reel principal' : 'Main reel';
    var b = document.getElementById('my-tab-btn-teaser');
    if (b && b.getAttribute('data-hmx-mr') !== lbl) { b.setAttribute('data-hmx-mr', lbl); b.innerHTML = '<span class="my-tab-icon">' + MR_ICO + '</span>' + lbl; }
    var pn = document.getElementById('my-tab-panel-teaser'); if (!pn) return;
    if (on('reelSocial')) { try { mrsFix(pn); } catch (e) { console.error('chantier reel social', e); } }
    var h2 = pn.querySelector(':scope > h2');
    if (h2 && h2.getAttribute('data-hmx-mr') !== lbl) { h2.setAttribute('data-hmx-mr', lbl); h2.innerHTML = MR_ICO.replace('width:20px;height:20px', 'width:22px;height:22px;color:#f1d48c;flex:0 0 22px') + lbl; }
    var sl = document.getElementById('my-stories-list');
    if (sl && !sl.classList.contains('hmx-mr-hide')) {
      var p = sl.previousElementSibling, h3 = p && p.previousElementSibling, hr = h3 && h3.previousElementSibling, bt = sl.nextElementSibling;
      [sl, p, h3, (hr && hr.tagName === 'HR') ? hr : null, bt].forEach(function (x) { if (x) x.classList.add('hmx-mr-hide'); });
    }
  }

  /* v62 — Accueil du dashboard : rangée Modifier mes infos / Mon abonnement Telegram / Plus + tiroir.
     Les anciens boutons restent dans la page (cachés) : les tuiles cliquent dessus.
     Débloquer : SW.dashTiles.bloque = false. */
  var DH_I = {
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    sub: '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>'
  };
  /* v76 — ACCUEIL du dashboard façon réseau social (ordi + mobile).
     Les anciens blocs (cartes photo/vidéo, « Bonjour », chiffres, note) sont CACHÉS par le CSS, jamais supprimés ; le menu ne change pas.
     Débloquer (revenir à l'ancien accueil) : SW.accueilSocial.bloque = false. */
  var AS_I = {
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
    chev: '<svg class="ch" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
    reel: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.5 6.5-5.5s6.5 1.9 6.5 5.5"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.7c2.2.6 3.5 2.3 3.5 5.3"/></svg>',
    msg: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    play: '<svg class="p" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'
  };
  var asTab = 'c', asBusy = false, asMsg = null, asMsgT = 0;
  /* v77 : lecture des conversations de la créatrice (lecture seule, mêmes données que l'onglet Messages) */
  function asMsgLoad(m) {
    if (Date.now() - asMsgT < 45000) return; asMsgT = Date.now();
    try {
      db.collection('profiles').doc(m.id).collection('conversations').orderBy('lastMessageAt', 'desc').limit(100).get().then(function (sn) {
        var u = 0, o = 0, rows = [];
        sn.forEach(function (d) { var c = d.data() || {}; u += (c.creatorUnreadCount || 0); o += (c.pendingCustomOrderCount || 0) + (c.pendingTipOrderCount || 0); if (rows.length < 3) rows.push({ n: c.memberUsername || '', p: c.lastMessageText || '', u: c.creatorUnreadCount || 0 }); });
        asMsg = { u: u, c: sn.size, o: o, rows: rows }; var B0 = document.querySelector('#my-profile-body > .hmx-as-b'); if (B0) { B0.removeAttribute('data-gk'); B0.removeAttribute('data-mk'); }
      }).catch(function (e) { console.error('chantier accueil messages', e); });
    } catch (e) { console.error('chantier accueil messages', e); }
  }
  function asClick(id) { var b = document.getElementById(id); if (b) b.click(); }
  /* v76c — niveaux façon réseau social : badges « compte vérifié » colorés selon les 6 paliers du site */
  function asTiers() {
    var c = ['#8a8a8a', '#cd7f32', '#c0c0c0', '#d4af37', '#7c5cff', '#e0402c'], mn = [0, 100, 500, 1000, 2000, 5000];
    try { if (typeof FOLLOWER_TIERS !== 'undefined' && FOLLOWER_TIERS.length === 6) { c = FOLLOWER_TIERS.map(function (x) { return x.color; }); mn = FOLLOWER_TIERS.map(function (x) { return x.min; }); } } catch (e) {}
    var L = [['Starter', 'Débutante'], ['Bronze', 'Bronze'], ['Silver', 'Argent'], ['Gold', 'Or'], ['Purple', 'Violet'], ['Top creator', 'Top créatrice']];
    var D = [['The starting point for every creator.', 'Le point de départ de chaque créatrice.'], ['A first community is starting to form around you.', 'Une première communauté commence à se former autour de toi.'], ['Your popularity is growing, more and more members are following you.', 'Ta popularité grandit, de plus en plus de membres te suivent.'], ['You\'re among the well-established creators on HoneymoonCherry.', 'Tu fais partie des créatrices bien installées sur HoneymoonCherry.'], ['A strong community actively supports you.', 'Une communauté solide te soutient activement.'], ['The maximum level — you\'re among the most popular creators on the site.', 'Le niveau maximum : tu fais partie des créatrices les plus populaires du site.']];
    return L.map(function (l, i) { return { min: mn[i], color: c[i], lab: l, desc: D[i] }; });
  }
  function asSeal(col, size) {
    var pts = [], k, r, a;
    for (k = 0; k < 24; k++) { r = k % 2 === 0 ? 11.6 : 10.2; a = Math.PI * 2 * k / 24 - Math.PI / 2; pts.push((12 + r * Math.cos(a)).toFixed(2) + ',' + (12 + r * Math.sin(a)).toFixed(2)); }
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true"><polygon points="' + pts.join(' ') + '" fill="' + col + '" stroke="' + col + '" stroke-width="1.2" stroke-linejoin="round"/><polyline points="7.6 12.4 10.7 15.4 16.6 9.2" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function asLevels(tiers, ti, fol, fr) {
    var cur = tiers[ti], nx = tiers[ti + 1], pct = 100, info = '', mid = '';
    var lock = '<span class="lkb"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>';
    if (nx) {
      pct = Math.max(2, Math.min(100, Math.round((fol - cur.min) * 100 / (nx.min - cur.min))));
      var left = nx.min - fol;
      info = fr ? ('Encore ' + left + (left > 1 ? ' abonnés' : ' abonné') + ' pour atteindre ' + nx.lab[1]) : (left + (left > 1 ? ' followers' : ' follower') + ' to reach ' + nx.lab[0]);
      mid = '<div class="pl"><span>' + fol + ' / ' + nx.min + ' ' + (fr ? 'abonnés' : 'followers') + '</span><span>' + esc(nx.lab[fr ? 1 : 0]) + '</span></div><div class="nx">' + esc(info) + '</div>';
    } else { mid = '<div class="pl"><span>' + fol + ' ' + (fr ? 'abonnés' : 'followers') + '</span><span></span></div>'; }
    var cells = tiers.map(function (t, i) {
      return '<div class="' + (i === ti ? 'on' : (i < ti ? 'ok' : 'lk')) + '"><div class="sealw">' + asSeal(t.color, 46) + (i > ti ? lock : '') + '</div><div class="tn">' + esc(t.lab[fr ? 1 : 0]) + '</div><div class="tm">' + t.min + '+</div></div>';
    }).join('');
    return '<div class="hmx-as-lvbox"><div class="lvh"><div class="big">' + asSeal(cur.color, 64) + '</div><div class="tx"><b>' + esc(cur.lab[fr ? 1 : 0]) + '</b><span>' + esc(cur.desc[fr ? 1 : 0]) + '</span></div></div>' +
      '<div class="pbar"><i style="width:' + pct + '%;background:linear-gradient(90deg,' + cur.color + ',' + (nx ? nx.color : cur.color) + ')"></i></div>' + mid + '<div class="tg">' + cells + '</div></div>';
  }
  function accueilSocial() {
    var on1 = on('accueilSocial'); document.documentElement.classList.toggle('hmx-as-on', on1);
    if (!on1) return;
    var body = document.getElementById('my-profile-body'); if (!body) return;
    var m = dfFindM(); if (!m) return;
    var fr = LANG_FR(), row = body.querySelector('.hmx-dh-row'), tabsRow = body.querySelector(':scope > .tabs-slide-row');
    if (!row || !tabsRow) return;
    var wrap = row.parentElement; wrap.classList.add('hmx-as-w');
    /* chiffres lus tels quels dans les vrais compteurs du site */
    var nums = [], lbls = [];
    body.querySelectorAll('.popularity-hero .tiktok-stat').forEach(function (x, i) { if (i < 3) { var a = x.querySelector('.tiktok-stat-num'), b = x.querySelector('.tiktok-stat-label'); nums.push(a ? a.textContent.trim() : '0'); lbls.push(b ? b.textContent.trim() : ''); } });
    var fol = parseInt(m.followersCount, 10) || 0, tiers = asTiers(), ti = 0;
    for (var q0 = 0; q0 < tiers.length; q0++) { if (fol >= tiers[q0].min) ti = q0; }
    var lvl = tiers[ti].lab[fr ? 1 : 0];
    var photos = m.galleryPhotos || [], reels = m.stories || [];
    var bio = m.publicIntro || '';
    var cover = m.photo && !/^\s*$/.test(m.photo) ? m.photo : '';
    var covVid = m.photoType === 'video' || (cover && /\.(mp4|webm|mov)(\?|#|$)/i.test(cover));
    var kA = [fr ? 'fr' : 'en', m.name || '', cover, nums.join(','), lbls.join(','), lvl, bio, fol].join('|');
    var A = wrap.querySelector(':scope > .hmx-as-a');
    if (!A) { A = document.createElement('div'); A.className = 'hmx-as-a hm-home-part'; row.before(A); }
    if (A.getAttribute('data-k') !== kA) {
      A.setAttribute('data-k', kA);
      A.innerHTML = '<div class="hmx-as-prof"><div class="hmx-as-av"><div class="in">' + (cover ? (covVid ? '<video src="' + esc(cover) + '#t=0.1" muted playsinline preload="metadata"></video>' : '<img src="' + esc(cover) + '" alt="">') : AS_I.user) + '</div><button type="button" class="hmx-as-plus" aria-label="' + (fr ? 'Modifier ma photo' : 'Change my photo') + '">' + AS_I.plus + '</button></div>' +
        '<div class="hmx-as-st">' + [0, 1, 2].map(function (i) { return '<div><b>' + esc(nums[i] || '0') + '</b><span>' + esc(lbls[i] || '') + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="hmx-as-nm">' + esc(m.name || '') + '</div>' +
        '<div class="hmx-as-chip">' + asSeal(tiers[ti].color, 14) + (fr ? 'Niveau ' : 'Level ') + esc(lvl) + '</div>' +
        (bio ? '<div class="hmx-as-biot">' + esc(bio) + '</div>' : '<button type="button" class="hmx-as-bio">' + (fr ? 'Ajouter ma bio' : 'Add your bio') + '</button>');
      var pb = A.querySelector('.hmx-as-plus'); if (pb) pb.onclick = function () { asClick('my-edit-btn'); };
      var bb = A.querySelector('.hmx-as-bio'); if (bb) bb.onclick = function () { asClick('my-edit-btn'); };
    }
    /* v76c : le nom n'est plus affiché à côté du bouton Menu (retire l'ancien élément v76 s'il existe) */
    var tb = document.querySelector('#my-profile-shell .topbar');
    if (tb) { var ht = tb.querySelector('.hmx-as-ht'); if (ht) ht.remove(); }
    /* bloc du bas : carte tableau de bord + onglets + grille */
    var B = body.querySelector(':scope > .hmx-as-b');
    if (!B) {
      B = document.createElement('div'); B.className = 'hmx-as-b hm-home-part';
      B.innerHTML = '<button type="button" class="hmx-as-dash">' + AS_I.chart + '<span class="tx"><b></b><small></small></span>' + AS_I.chev + '</button><div class="hmx-as-lv"></div>' +
        '<div class="hmx-as-tabs"><button type="button" data-t="c">' + AS_I.grid + '</button><button type="button" data-t="r">' + AS_I.reel + '</button><button type="button" data-t="l">' + (on('accueil4') ? AS_I.users : AS_I.chat) + '</button>' + (on('accueil4') ? '<button type="button" data-t="m">' + AS_I.msg + '<span class="bd" hidden></span></button>' : '') + '</div><div class="hmx-as-md" hidden></div><div class="hmx-as-gw"></div>';
      tabsRow.before(B);
      var dbtn = B.querySelector('.hmx-as-dash'), lv = B.querySelector('.hmx-as-lv');
      dbtn.onclick = function () { dbtn.classList.toggle('open'); lv.classList.toggle('open'); };
      B.querySelectorAll('.hmx-as-tabs button').forEach(function (b) {
        b.onclick = function () {
          var t = b.getAttribute('data-t');
          if (t === 'l') { asClick(document.getElementById('hmx-lg-menu') ? 'hmx-lg-menu' : 'my-tab-btn-comments'); return; }
          asTab = t; B.removeAttribute('data-gk'); accueilSocial();
        };
      });
    }
    var lvw = B.querySelector('.hmx-as-lv');
    /* v76c : l'ancienne barre de niveau reste en place mais cachée (CSS) ; les niveaux sont recalculés ici à partir des abonnés */
    if (lvw && !lvw.querySelector('.hmx-as-rules')) {
      var ps = body.querySelectorAll(':scope > p');
      for (var pi = 0; pi < ps.length; pi++) { if (/nud/i.test(ps[pi].textContent)) { ps[pi].classList.add('hmx-as-rules'); lvw.insertBefore(ps[pi], lvw.firstChild); break; } }
    }
    if (lvw) {
      var lx = lvw.querySelector('.hmx-as-lvx');
      if (!lx) { lx = document.createElement('div'); lx.className = 'hmx-as-lvx'; lvw.appendChild(lx); }
      var lk = [fr ? 'fr' : 'en', fol].join('|');
      if (lx.getAttribute('data-k') !== lk) { lx.setAttribute('data-k', lk); lx.innerHTML = asLevels(tiers, ti, fol, fr); }
    }
    var dt = B.querySelector('.hmx-as-dash .tx b'), ds = B.querySelector('.hmx-as-dash .tx small');
    if (dt) { var w1 = fr ? 'Ton tableau de bord' : 'Your dashboard', w2 = fr ? 'Niveau et règles' : 'Level and rules'; if (dt.textContent !== w1) dt.textContent = w1; if (ds.textContent !== w2) ds.textContent = w2; }
    B.querySelectorAll('.hmx-as-tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === asTab); });
    /* v77 : mini tableau de bord sous le symbole choisi (chiffres réels uniquement) */
    var md = B.querySelector('.hmx-as-md');
    if (md && on('accueil4')) {
      asMsgLoad(m);
      var tbd = B.querySelector('.hmx-as-tabs .bd'); if (tbd) { var uu = asMsg ? asMsg.u : 0; tbd.hidden = !uu; tbd.textContent = uu > 99 ? '99+' : String(uu); }
      var tv = (m.galleryVideos || []).length, pv = (m.privateVideos || []).length;
      var cards = {
        c: ['Catalogue', [[photos.length, 'Photos'], [tv, 'Teasers'], [photos.length + tv, 'Total']]],
        r: ['Reels', [[reels.length, 'Reels'], [Math.max(0, DF_MAX_R - reels.length), fr ? 'Places libres' : 'Slots left'], [pv, fr ? 'Dans le coffre' : 'In vault']]],
        m: ['Messages', [[asMsg ? asMsg.u : '…', fr ? 'Non lus' : 'Unread'], [asMsg ? asMsg.c : '…', 'Conversations'], [asMsg ? asMsg.o : '…', fr ? 'Commandes en attente' : 'Pending orders']]]
      };
      var cd = cards[asTab];
      if (!cd) { md.hidden = true; }
      else {
        var mk = [asTab, fr ? 'fr' : 'en', JSON.stringify(cd[1]), asMsg ? JSON.stringify(asMsg.rows) : ''].join('|');
        if (md.getAttribute('data-mk') !== mk) {
          md.setAttribute('data-mk', mk);
          var mh = '<h5>' + esc(cd[0]) + '</h5><div class="k3">' + cd[1].map(function (k) { return '<div><b>' + esc(String(k[0])) + '</b><span>' + esc(k[1]) + '</span></div>'; }).join('') + '</div>';
          if (asTab === 'm') {
            if (asMsg && asMsg.rows.length) mh += asMsg.rows.map(function (r) { return '<button type="button" class="hmx-as-cv"><span class="a">' + AS_I.user + '</span><span class="tx"><b>' + esc(r.n || (fr ? 'Membre' : 'Member')) + '</b><small>' + esc(r.p) + '</small></span>' + (r.u ? '<span class="u">' + r.u + '</span>' : '') + '</button>'; }).join('');
            else if (asMsg) mh += '<div class="hmx-as-hint">' + (fr ? 'Aucun message pour le moment. Tes conversations apparaîtront ici.' : 'No messages yet. Your conversations will appear here.') + '</div>';
            mh += '<button type="button" class="hmx-as-all"><span>' + (fr ? 'Ouvrir tous mes messages' : 'Open all my messages') + '</span>' + AS_I.chev + '</button>';
          }
          md.innerHTML = mh;
          md.querySelectorAll('.hmx-as-cv,.hmx-as-all').forEach(function (bt) { bt.onclick = function () { asClick('my-tab-btn-messages'); }; });
        }
        md.hidden = false;
      }
    }
    /* grille : Catalogue (photos) ou Reels (stories) ; v77 : pas de grille sur l'onglet Messages */
    if (asTab === 'm') { B.querySelector('.hmx-as-gw').innerHTML = ''; B.removeAttribute('data-gk'); return; }
    var items = asTab === 'r' ? reels : photos;
    var gk = [asTab, fr ? 'fr' : 'en', asBusy ? 1 : 0, items.map(function (x) { return x.docId || x.id || x.url; }).join(',')].join('|');
    if (B.getAttribute('data-gk') === gk) return;
    B.setAttribute('data-gk', gk);
    var isR = asTab === 'r', act = isR ? 'addReel' : 'addPhoto';
    var h = '<div class="hmx-as-g"><label class="t">' + AS_I.plus + '<span>' + (fr ? 'Ajouter' : 'Add') + '</span><input type="file" accept="' + (isR ? 'video/*' : 'image/*') + '" multiple hidden></label>';
    items.forEach(function (x, i) { var v = isR ? true : dfIsVid(x.url); h += '<div class="t' + (v ? ' pl' : '') + '" data-i="' + i + '">' + dfMedia(x.url, v) + (v ? AS_I.play : '') + '</div>'; });
    for (var q = items.length + 1; q < 6; q++) h += '<div class="t ph">' + (isR ? AS_I.reel : AS_I.grid) + '</div>';
    h += '</div>' + (items.length ? '' : '<div class="hmx-as-hint">' + (fr ? 'Tes photos et vidéos apparaissent ici.' : 'Your photos and videos appear here.') + '</div>');
    B.querySelector('.hmx-as-gw').innerHTML = h;
    var inp = B.querySelector('.hmx-as-g input');
    if (inp) inp.onchange = function () {
      var fl = inp.files; if (!fl || !fl.length) return;
      if (!dfM || dfM.id !== dfMyId()) dfM = dfFindM();
      asBusy = true; var pr = dfAct(act, null, fl);
      Promise.resolve(pr).then(function () { asBusy = false; }, function () { asBusy = false; });
    };
    B.querySelectorAll('.hmx-as-g .t[data-i]').forEach(function (tl) {
      tl.onclick = function () { var x = items[+tl.getAttribute('data-i')]; if (!x) return; try { openLightbox(x.url, (isR || dfIsVid(x.url)) ? 'video' : 'image'); } catch (e) { console.error('chantier accueil lightbox', e); } };
    });
  }

  /* v80 — barre profil compacte fixe (dans l'en-tête, sous le Menu). Débloquer l'ancien comportement : SW.enteteFixe.bloque = false. */
  var cbShow = null, cbNums = ['0', '0', '0'], cbLbls = ['', '', ''];
  /* v81f — barre titre (icône + nom du menu) sous le trait de l'en-tête ; défile avec la page ; ajoutée avant la page ouverte, rien supprimé. */
  function titreMenu() {
    /* v81l : RETOUR EN ARRIÈRE demandé. Interrupteurs titreMenu et pagesPlates coupés (bloque:false) : plus de barre titre, plus de traits, plus de page sans contour, plus de renommage du menu. Rien n'est supprimé : pour les remettre, passer bloque à true dans SW. */
    var onT = on('titreMenu'), tb = document.getElementById('hmx-tb'), body = document.getElementById('my-profile-body');
    document.documentElement.classList.toggle('hmx-tb-on', onT); document.documentElement.classList.toggle('hmx-pp', onT && on('pagesPlates')); document.documentElement.classList.toggle('hmx-lg1', on('loungeUnePage'));
    var p4 = on('pagesTextes'); document.documentElement.classList.toggle('hmx-p4', p4);
    /* v81t : pages courtes, livraison 1 (clé pagesCourtes) : Content en 3 onglets, Main reel (bloc « À savoir » replié), Business & Advices (3 lignes repliables). Les éléments sont seulement déplacés ou repliés, jamais supprimés. */
    var p6 = on('pagesCourtes'); document.documentElement.classList.toggle('hmx-p6', p6);
    if (p6) { try { pagesCourtes(); } catch (e6) { console.error('chantier pages courtes', e6); } }
    /* v81r : Tools / Members / Coach (clé pagesOutils) */
    var p5 = on('pagesOutils'); document.documentElement.classList.toggle('hmx-p5', p5);
    if (p5) { try { var l5 = LANG_FR() ? 'fr' : 'en'; ['my-tab-panel-tools', 'my-tab-panel-members', 'my-tab-panel-coach'].forEach(function (i) { var e5 = document.getElementById(i); if (e5 && e5.getAttribute('lang') !== l5) e5.setAttribute('lang', l5); }); document.querySelectorAll('#tool-panel-calendar .cal-grid').forEach(function (g5) { if (g5.querySelector('.hmx-dow')) return; var dw = LANG_FR() ? ['D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S']; for (var q5 = 6; q5 >= 0; q5--) { var sp = document.createElement('span'); sp.className = 'hmx-dow'; sp.textContent = dw[q5]; g5.insertBefore(sp, g5.firstChild); } }); document.querySelectorAll('#my-members-zone .member-view-card').forEach(function (c5) { var tg = c5.querySelector('.member-view-toggle'), lc = c5.querySelector('.member-view-loc'); if (!tg || !lc) return; var tx = lc.textContent.trim(), ml = tg.querySelector('.hmx-ml'); if (!tx) return; if (!ml) { ml = document.createElement('span'); ml.className = 'hmx-ml'; var nm = tg.querySelector('.member-view-name'); if (nm) nm.after(ml); else tg.appendChild(ml); } if (ml.textContent !== tx) ml.textContent = tx; }); } catch (e) {} }
    if (p4) { try { var l4 = LANG_FR() ? 'fr' : 'en'; ['my-tab-panel-teaser', 'my-tab-panel-ideas'].forEach(function (i) { var e4 = document.getElementById(i); if (e4 && e4.getAttribute('lang') !== l4) e4.setAttribute('lang', l4); }); document.querySelectorAll('.hmcn-badge.hmcn-rules b').forEach(function (b4) { var t4 = LANG_FR() ? 'Mise à jour juridique' : 'Legal update in progress'; if (b4.textContent !== t4) b4.textContent = t4; }); } catch (e) {} }
    if (!onT || !body) { if (tb) tb.remove(); return; }
    var sect = body.classList.contains('hm-cview-section'), pn = sect ? body.querySelector(':scope > .my-tab-panel.active') : null;
    if (sect && (!pn || pn.id === 'my-tab-panel-empty')) { if (tb) tb.remove(); return; }
    /* v81j : l'entrée de menu « Comments » devient « Fan lounge / Salon des fans » (icône et fonctions inchangées) */
    var cbtn = on('menuLounge') ? document.getElementById('my-tab-btn-comments') : null;
    if (cbtn) { var cl = LANG_FR() ? 'Salon des fans' : 'Fan lounge'; if (cbtn.getAttribute('data-hmx-l') !== cl) { var nds = cbtn.childNodes, ln = null; for (var qi = 0; qi < nds.length; qi++) { if (nds[qi].nodeType === 3 && nds[qi].nodeValue.trim()) ln = nds[qi]; } if (ln) { ln.nodeValue = cl; cbtn.setAttribute('data-hmx-l', cl); } } }
    var fr = LANG_FR(), title = '', ico = '', name = 'home';
    if (!sect) { title = fr ? 'Live et profil' : 'Live & profile'; ico = AS_I.grid; }
    else {
      name = pn.id.replace('my-tab-panel-', '');
      var btn = document.getElementById('my-tab-btn-' + name);
      if (name === 'comments') { /* v81n : même nom et même icône que l'entrée du menu */ title = fr ? 'Salon des fans' : 'Fan lounge'; try { var lgi = document.querySelector('#hmx-lg-menu .my-tab-icon svg'); if (lgi) { var lc = lgi.cloneNode(true); lc.removeAttribute('style'); ico = lc.outerHTML; } } catch (e) {} }
      else if (name === 'comments' && on('menuLounge')) { title = fr ? 'Salon des fans' : 'Fan lounge'; try { if (typeof HM_TAB_ICONS !== 'undefined' && HM_TAB_ICONS.members) ico = hmTabIco('members'); } catch (e) {} }
      else if (name === 'teaser') { var arch = pn.classList.contains('hmx-mrs-ta'); title = arch ? (fr ? 'Archives' : 'Archive') : (fr ? 'Reel principal' : 'Main reel'); ico = arch ? MRS_I.arch : MRS_I.reel; }
      else {
        if (btn) { var c = btn.cloneNode(true); c.querySelectorAll('.my-tab-icon,.bd,[class*="badge"]').forEach(function (x) { x.remove(); }); title = c.textContent.replace(/\s+/g, ' ').trim(); }
        try { if (typeof HM_TAB_ICONS !== 'undefined' && HM_TAB_ICONS[name]) ico = hmTabIco(name); } catch (e) {}
      }
    }
    if (!title) { if (tb) tb.remove(); return; }
    if (!tb) { tb = document.createElement('div'); tb.id = 'hmx-tb'; tb.className = 'hmx-tb'; tb.innerHTML = '<span class="ic"></span><b></b>'; }
    if (sect) { tb.classList.remove('hm-home-part'); if (tb.nextElementSibling !== pn) pn.before(tb); }
    else if (body.firstElementChild !== tb) body.insertBefore(tb, body.firstChild);
    var k = name + '|' + title; if (tb.getAttribute('data-k') !== k) { tb.setAttribute('data-k', k); tb.querySelector('.ic').innerHTML = ico || MRS_I.reel; tb.querySelector('b').textContent = title; tb.style.marginTop = ''; tb.removeAttribute('data-gap'); tb.classList.remove('hmx-tb-in'); }
    /* titre collé au trait du dessus : on mesure l'écart sous l'en-tête fixe (page tout en haut) et on le rattrape, sans jamais dépasser 90 px */
    var hd = document.querySelector('#my-profile-shell > .topbar'), sc = document.getElementById('hm-cr-scroller');
    var anim = tb.getAnimations ? tb.getAnimations().length : 0;
    if (hd && !anim && (window.scrollY || 0) < 2 && (!sc || sc.scrollTop < 2)) {
      var gap = tb.getBoundingClientRect().top - hd.getBoundingClientRect().bottom, cur = parseFloat(tb.style.marginTop) || 0;
      if (Math.abs(gap) > 1.5 && Math.abs(gap) < 400) { var nm = Math.max(-90, Math.min(0, cur - gap)); if (nm !== cur) tb.style.marginTop = nm + 'px'; }
    }
    /* mouvement léger vers le haut, comme la page (lancé après la mesure de l'écart) */
    if (on('titreAnim') && tb.getAttribute('data-anim') !== k) { tb.setAttribute('data-anim', k); void tb.offsetWidth; tb.classList.add('hmx-tb-in'); }
  }
  var ctTab = 'g';
  function pcIco(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  function pagesCourtes() {
    var fr = LANG_FR();
    /* Content : 3 onglets (Gallery / Private vault / Paid gallery) */
    var cp = document.getElementById('my-tab-panel-content'), gz = document.getElementById('my-gallery-zone');
    if (cp && gz) {
      var vz = document.getElementById('my-vault-zone'), pz = document.getElementById('my-paid-content-zone');
      if (vz && vz.parentElement && vz.parentElement !== cp) vz.parentElement.classList.add('hmx-ct-pv');
      if (pz && pz.parentElement && pz.parentElement !== cp) pz.parentElement.classList.add('hmx-ct-pp');
      var tb = cp.querySelector(':scope > .hmx-ct-tabs');
      if (!tb) {
        tb = document.createElement('div'); tb.className = 'hmx-ct-tabs';
        tb.innerHTML = '<button type="button" data-t="g">' + pcIco('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>') + '<span></span></button><button type="button" data-t="v">' + pcIco('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>') + '<span></span></button><button type="button" data-t="p">' + pcIco('<circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2A2.5 2 0 0 1 9.5 15"/>') + '<span></span></button>';
        cp.insertBefore(tb, cp.firstChild);
        tb.addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (!b) return; ctTab = b.getAttribute('data-t'); pagesCourtes(); });
      }
      var tl = fr ? ['Galerie', 'Coffre privé', 'Galerie payante'] : ['Gallery', 'Private vault', 'Paid gallery'];
      tb.querySelectorAll('button').forEach(function (b, i) { var sp = b.querySelector('span'); if (sp.textContent !== tl[i]) sp.textContent = tl[i]; b.classList.toggle('on', b.getAttribute('data-t') === ctTab); });
      /* v81v : titres des deux sections : photos -> Catalogue, vidéos -> Reels (texte seulement ; mêmes zones et mêmes boutons) */
      cp.querySelectorAll('.gallery-section > h4').forEach(function (h4, i4) { if (i4 > 1) return; var nm = h4.textContent.match(/\((\d+)\)/), tx4 = (i4 === 0 ? 'Catalogue' : 'Reels') + ' (' + (nm ? nm[1] : '0') + ')'; if (h4.textContent !== tx4) h4.textContent = tx4; });
      cp.classList.toggle('hmx-ct-g', ctTab === 'g'); cp.classList.toggle('hmx-ct-v', ctTab === 'v'); cp.classList.toggle('hmx-ct-p', ctTab === 'p');
    }
    /* Main reel : le texte d'explication et les règles sont rangés dans une ligne « À savoir » (déplacés, pas supprimés) */
    var tp = document.getElementById('my-tab-panel-teaser');
    if (tp && tp.querySelector(':scope > .hmx-mrs-seg')) {
      var ab = tp.querySelector(':scope > .hmx-abt');
      if (!ab) {
        var hero = tp.querySelector(':scope > .hmx-mrs-hero'), rh = tp.querySelector(':scope > h3:last-of-type'), rp = rh && rh.nextElementSibling;
        if (hero && rh && rp && rp.tagName === 'P') {
          ab = document.createElement('div'); ab.className = 'hmx-abt';
          ab.innerHTML = '<button type="button" class="hmx-abt-b"><span class="ic">' + pcIco('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>') + '</span><span class="tx"></span><span class="ch">' + pcIco('<path d="M9 6l6 6-6 6"/>') + '</span></button><div class="hmx-abt-body"></div>';
          var bd = ab.querySelector('.hmx-abt-body'); bd.appendChild(hero); bd.appendChild(rh); bd.appendChild(rp);
          tp.appendChild(ab);
          ab.querySelector('.hmx-abt-b').onclick = function () { ab.classList.toggle('open'); };
        }
      }
      if (ab) { var at = ab.querySelector('.tx'), atx = fr ? 'À savoir sur ton Reel principal' : 'About your Main reel'; if (at.textContent !== atx) at.textContent = atx; }
    }
    /* Business & Advices : 3 lignes repliables (la première est ouverte) */
    var ip = document.getElementById('my-tab-panel-ideas');
    if (ip && !ip.querySelector(':scope > .hmx-acc')) {
      var card = ip.querySelector(':scope > .banner-active-card'), tt = ip.querySelectorAll(':scope > .member-section-title');
      if (card && tt.length >= 2) {
        var mk = function (title, nodes, open, icon) {
          var d = document.createElement('details'); d.className = 'hmx-acc'; if (open) d.open = true;
          var sm = document.createElement('summary'); sm.innerHTML = '<span class="ic">' + pcIco(icon) + '</span><span class="tx"></span><span class="ch">' + pcIco('<path d="M9 6l6 6-6 6"/>') + '</span>'; sm.querySelector('.tx').textContent = title; d.appendChild(sm);
          nodes[0].parentNode.insertBefore(d, nodes[0]); nodes.forEach(function (n) { d.appendChild(n); }); return d;
        };
        var g1 = [card], g2 = [tt[0]], g3 = [tt[1]], x;
        x = tt[0].nextElementSibling; while (x && !x.classList.contains('member-section-title')) { g2.push(x); x = x.nextElementSibling; }
        x = tt[1].nextElementSibling; while (x) { g3.push(x); x = x.nextElementSibling; }
        var hd = card.querySelector('.banner-active-head');
        mk(hd ? hd.textContent.trim() : '', g1, true, '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>');
        mk(tt[0].textContent.trim(), g2, false, '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>');
        mk(tt[1].textContent.trim(), g3, false, '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>');
      }
    }
  }
  /* v81w — accueil public : titre, téléphone + vignettes, rangée du bas. RÈGLE D'OR : identique à la maquette. Rien n'est supprimé (logo du haut, Universe : cachés en CSS). */
  var AH_IC = {
    play: '<svg viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20" fill="currentColor"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    comment: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    users: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    reel: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="3" y1="9" x2="21" y2="9"/><polygon points="10 12 16 15.5 10 19" fill="currentColor"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/></svg>'
  };
  function accueilHero() {
    var H = document.documentElement, o = on('accueilHero'); H.classList.toggle('hmx-ah', o); if (!o) return;
    var main = document.querySelector('#vitrine-shell main'), hero = main && main.querySelector('.hero'); if (!hero) return;
    var F = fr();
    hero.classList.add('hmx-ah-h');
    var w = hero.querySelector(':scope > .hmx-ah-w');
    if (!w) {
      w = document.createElement('div'); w.className = 'hmx-ah-w';
      var st = document.createElement('div'); st.className = 'hmx-ah-st';
      st.innerHTML = '<div class="hmx-ah-ph"></div><div class="hmx-ah-rg r1"></div><div class="hmx-ah-rg r2"></div>' +
        '<div class="hmx-ah-vg a1">' + AH_IC.play + '</div><div class="hmx-ah-vg a2">' + AH_IC.camera + '</div><div class="hmx-ah-vg a3">' + AH_IC.comment + '</div><div class="hmx-ah-vg a4">' + AH_IC.users + '</div><div class="hmx-ah-vg a5">' + AH_IC.heart + '</div>' +
        '<div class="hmx-ah-tx"><h1>Honeymoon<em>Cherry</em></h1><p></p></div>';
      var ac = hero.querySelector('.vitrine-hero-actions'); if (ac) st.appendChild(ac);
      w.appendChild(st); hero.appendChild(w);
    }
    var st2 = w.querySelector('.hmx-ah-st'), p = w.querySelector('.hmx-ah-tx p');
    var sub = F ? 'Suivez-nous et restez connecté avec notre univers' : 'Follow us and stay connected with our universe';
    if (p && p.textContent !== sub) p.textContent = sub;
    var sc = Math.min(w.clientWidth / 390, 1.205); if (sc > 0) { st2.style.transform = 'scale(' + sc + ')'; w.style.height = Math.round(262 * sc) + 'px'; }
    /* rangée du bas : Catalogue / Reels / Chat / Fan lounge */
    var row = main.querySelector('.hmx-ah-soc');
    if (!row) {
      var car = null; Array.prototype.forEach.call(main.querySelectorAll('.creator-carousel-section'), function (c) { if (!c.closest('.teaser-strip-section')) car = c; });
      if (car) {
        row = document.createElement('div'); row.className = 'hmx-ah-soc';
        var T = [['cat', 'camera', 'linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a);color:#2a1a0c'], ['reel', 'reel', 'linear-gradient(145deg,#1d0b24,#08020b);color:#f26cba'], ['chat', 'comment', 'linear-gradient(145deg,#ff5a6a,#c01f3d)'], ['lounge', 'users', 'linear-gradient(145deg,#1d0b24,#08020b);color:#f3dca0']];
        T.forEach(function (t) { var b = document.createElement('button'); b.type = 'button'; b.className = 'hmx-ah-sc'; b.setAttribute('data-k', t[0]);
          b.innerHTML = '<div class="st" style="background:' + t[2] + '">' + AH_IC[t[1]] + '</div><b></b><span class="v"></span>';
          b.addEventListener('click', function () {
            var k = t[0], tg = k === 'cat' ? car : k === 'reel' ? document.getElementById('vitrine-teaser-section') : null;
            if (tg && tg.offsetParent !== null) { tg.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
            var cta = document.getElementById('vitrine-hero-cta'); if (cta) cta.click();
          }); row.appendChild(b); });
        car.parentNode.insertBefore(row, car.nextSibling);
      }
    }
    if (row) {
      var N = { cat: ['Catalogue', F ? 'Explorer' : 'Explore'], reel: ['Reels', F ? 'Regarder' : 'Watch'], chat: ['Chat', F ? 'Écrire' : 'Write'], lounge: ['Fan lounge', F ? 'Rejoindre' : 'Join'] };
      Array.prototype.forEach.call(row.querySelectorAll('.hmx-ah-sc'), function (b) { var n = N[b.getAttribute('data-k')], e1 = b.querySelector('b'), e2 = b.querySelector('.v'); if (e1.textContent !== n[0]) e1.textContent = n[0]; if (e2.textContent !== n[1]) e2.textContent = n[1]; });
    }
    /* v81y — 2 rangées de 3 vignettes : Reels (vraies vidéos gratuites + vignettes « Voir plus ») / Notre créatrice (carte compacte + teaser ou « bientôt »). Les anciennes cartes sont cachées, pas supprimées. */
    try { ahRows(main, F); } catch (e) { console.error('chantier accueil rangées v81y', e); }
  }

  function ahRows(main, F) {
    var S = function (n) { return AH_IC[n] || ''; };
    var chev = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
    var xe = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    /* rangée 1 : Reels — jusqu'à 3 vignettes, complétées par des vignettes « Voir plus » (page des teasers) */
    var row = document.getElementById('vitrine-teaser-row');
    if (row) {
      var nReal = row.querySelectorAll(':scope > .hm-reel-item').length, need = Math.max(0, 3 - nReal);
      var FD = on('feedsDecor'), pads = row.querySelectorAll(':scope > .hmx-ah-pad'), key = (F ? 'f' : 'e') + need + (FD ? 'fd' : '');
      if (pads.length !== need || (pads[0] && pads[0].getAttribute('data-k') !== key)) {
        Array.prototype.forEach.call(pads, function (n) { n.remove(); });
        for (var i = 0; i < need; i++) {
          var d = document.createElement('div'); d.className = 'teaser-strip-item hmx-ah-pad'; d.setAttribute('data-k', key);
          if (FD) { /* v81zz : vignette Feeds décorée */
            d.innerHTML = '<div class="hmx-ah-pc hmx-fd-pc"><span class="hmx-fd-ic pink">' + FD_I.play + '</span><em>' + (F ? 'Feeds<br>bientôt' : 'Feeds<br>coming soon') + '</em><button type="button">' + (F ? 'Voir plus' : 'See more') + ' →</button></div>';
            d.querySelector('button').addEventListener('click', fdSeeMore);
          } else {
          d.innerHTML = '<div class="hmx-ah-pc">' + S('reel') + '<button type="button">' + (F ? 'Voir plus' : 'See more') + ' →</button></div>';
          d.querySelector('button').addEventListener('click', function () { location.href = 'cherry-teasers.html'; });
          }
          row.appendChild(d);
        }
      }
    }
    /* rangée 2 : Notre créatrice */
    var grid = document.getElementById('vitrine-grid-row1'); if (!grid || typeof roster === 'undefined' || !roster) return;
    var cards = grid.querySelectorAll(':scope > .model-card.social-feed-card'), nCv = 0, first = null;
    Array.prototype.forEach.call(cards, function (card) {
      var fav = card.querySelector('.card-fav-btn'), id = fav && fav.getAttribute('data-id'); if (!id) return;
      var m = roster.find(function (x) { return x && x.id === id; }); if (!m) return;
      var st = card.querySelector('.status .led-green') ? 1 : 0, ph = (m.photo && !/about:blank/.test(m.photo) && m.photoType !== 'video') ? m.photo : '';
      var FD2 = on('feedsDecor'), k = [F ? 'f' : 'e', m.name, m.country, st, ph, FD2 ? 'fd' : ''].join('|');
      var cv = card.nextElementSibling; if (!(cv && cv.classList.contains('hmx-ah-cv') && cv.getAttribute('data-id') === id)) cv = null;
      if (!cv || cv.getAttribute('data-k') !== k) {
        var nv = document.createElement('div'); nv.className = 'hmx-ah-cv'; nv.setAttribute('data-id', id); nv.setAttribute('data-k', k);
        nv.innerHTML = '<div class="t"><span class="av">' + (ph ? '<img src="' + xe(ph) + '" alt="" loading="lazy" decoding="async">' : xe(((m.name || '?').charAt(0) || '?').toUpperCase())) + '</span><div class="nm"><b>' + xe(m.name || '') + (st ? '<i></i>' : '') + '</b><span>' + xe(m.country || '') + '</span></div></div>' +
          '<div class="ph2' + (FD2 && !ph ? ' hmx-fd-np' : '') + '">' + (ph ? '<img src="' + xe(ph) + '" alt="" loading="lazy" decoding="async">' : (FD2 ? '<span class="hmx-fd-ic gold">' + FD_I.cam + '</span>' : S('camera'))) + '</div><button type="button" class="en"><span>' + (F ? 'Entrer' : 'Enter') + '</span>' + chev + '</button>';
        nv.querySelector('.en').addEventListener('click', function () { var b = card.querySelector('.vitrine-enter-btn'); if (b) b.click(); });
        nv.addEventListener('click', function (e) { if (e.target.closest('.en')) return; var b = card.querySelector('.vitrine-enter-btn'); if (b) b.click(); });
        if (cv) cv.remove(); card.after(nv);
      }
      card.classList.add('hmx-ah-orig'); nCv++; if (!first) first = card;
    });
    Array.prototype.forEach.call(grid.querySelectorAll(':scope > .hmx-ah-cv'), function (c) { var pv = c.previousElementSibling; if (!(pv && pv.classList.contains('hmx-ah-orig'))) c.remove(); });
    /* vignettes « teaser » : complètent la rangée jusqu'à 3 */
    var FD3 = on('feedsDecor'), need2 = nCv ? Math.max(0, 3 - nCv) : 0, tps = grid.querySelectorAll(':scope > .hmx-ah-tp'), k2 = (F ? 'f' : 'e') + need2 + '|' + nCv + (FD3 ? 'fd' : '');
    if (tps.length !== need2 || (tps[0] && tps[0].getAttribute('data-k') !== k2)) {
      Array.prototype.forEach.call(tps, function (n) { n.remove(); });
      for (var j = 0; j < need2; j++) {
        var t = document.createElement('div'); t.className = 'hmx-ah-tp'; t.setAttribute('data-k', k2);
        if (FD3) { /* v81zz : « Profile coming soon » + page « Coming soon » */
          t.className = 'hmx-ah-tp hmx-fd-tp';
          t.innerHTML = '<span class="hmx-fd-ic gold">' + FD_I.cam + '</span><em>' + (F ? 'Profil<br>bientôt' : 'Profile<br>coming soon') + '</em><button type="button">' + (F ? 'Suivre mes news' : 'Follow my news') + ' ›</button>';
          t.querySelector('button').addEventListener('click', fdComing);
        } else {
        t.innerHTML = '<span class="ci">' + S('camera') + '</span><em>' + (F ? 'Exclusif<br>Bientôt' : 'Exclusive<br>Coming soon') + '</em><p>' + (F ? 'Teaser bientôt' : 'Teaser coming soon') + '</p><button type="button">' + (F ? 'Suivre mes news' : 'Follow my news') + ' ›</button>';
        t.querySelector('button').addEventListener('click', function () { var b = first && first.querySelector('.vitrine-enter-btn'); if (b) b.click(); });
        }
        grid.appendChild(t);
      }
    }
  }

  /* v81z — menu public : icônes (SVG) et libellé « Signaler un contenu » sans émoji. Rien n'est supprimé : mêmes boutons, mêmes liens. */
  var BM_IC = {
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/>',
    comment: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    star: '<polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2"/>'
  };
  function menuBurger() {
    var o = on('menuBurger'); document.documentElement.classList.toggle('hmx-bm', o); if (!o) return;
    var M = { 'burger-become-member': 'heart', 'burger-home': 'home', 'burger-apply-model': 'userplus', 'burger-faq': 'comment', 'burger-rules': 'file', 'burger-report-item': 'flag', 'burger-logout-item': 'logout', 'burger-creator-login': 'lock', 'burger-universe': 'star' };
    Object.keys(M).forEach(function (id) {
      var b = document.getElementById(id); if (!b) return;
      var ic = b.querySelector(':scope > .burger-nav-icon');
      if (!ic) { ic = document.createElement('span'); ic.className = 'burger-nav-icon'; b.insertBefore(ic, b.firstChild); }
      b.dataset.hmIcon = '1'; /* l'appli ne remet pas ses propres icônes */
      var cur = ic.firstElementChild;
      if (!cur || cur.getAttribute('data-bm') !== M[id]) { ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" data-bm="' + M[id] + '">' + BM_IC[M[id]] + '</svg>'; }
    });
    var bp = document.getElementById('burger-panel');
    if (bp && !bp.__bmObs) { bp.__bmObs = true; new MutationObserver(function () { if (!window.__bmBusy) { window.__bmBusy = true; try { menuBurger(); } finally { setTimeout(function () { window.__bmBusy = false; }, 0); } } }).observe(bp, { childList: true, subtree: true }); }
    var rp = document.querySelector('#burger-report-item > span:not(.burger-nav-icon)');
    if (rp && /^\s*\uD83D\uDEA9/.test(rp.textContent)) rp.textContent = rp.textContent.replace(/^\s*\uD83D\uDEA9\s*/, '');
  }

  /* v81zk — menu public simple (maquette 36 validée) : l'ancien menu (.burger-nav, en-tête, horloge, ✕) est seulement MASQUÉ (display:none), jamais supprimé ; les lignes déclenchent les vrais boutons (mêmes actions). Débloquer l'ancien : SW.menuSimple.bloque = false */
  function menuSimple() {
    var o = on('menuSimple'); document.documentElement.classList.toggle('hmx-bs', o); if (!o) return;
    var bp = document.getElementById('burger-panel'); if (!bp) return;
    var fr = LANG_FR(), root = document.getElementById('hmx-bs');
    var ROWS = [
      ['burger-become-member', 'heart', 'linear-gradient(145deg,#ff7ab8,#d6246e)', fr ? 'Rejoindre' : 'Join', fr ? 'Connexion ou inscription' : 'Log in or sign up'],
      ['burger-apply-model', 'userplus', 'linear-gradient(145deg,#f8c96a,#d28a22)', fr ? 'Devenir créatrice' : 'Become a creator', fr ? 'Postuler pour rejoindre les créatrices' : 'Apply to join the creators'],
      ['burger-creator-login', 'lock', 'linear-gradient(145deg,#b58cff,#6a2fd6)', fr ? 'Espace créatrice' : 'Creator space', fr ? 'Accéder à mon tableau de bord' : 'Go to my dashboard'],
      ['burger-logout-item', 'logout', 'linear-gradient(145deg,#8a8197,#4b4458)', fr ? 'Se déconnecter' : 'Log out', fr ? 'Quitter mon compte' : 'Leave my account']
    ];
    if (!root) {
      root = document.createElement('div'); root.id = 'hmx-bs';
      var h = '<div class="bs-top"><button type="button" class="bs-bk" data-bs="close" aria-label="Back">' + Q1.back + '</button><span class="bs-tt">Menu</span><span class="bs-sp"></span></div><div class="bs-rows">';
      ROWS.forEach(function (r) {
        h += '<button type="button" class="bs-row" data-bs="' + r[0] + '"><span class="bs-st" style="background:' + r[2] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + BM_IC[r[1]] + '</svg></span><span class="bs-tx"><b></b><span></span></span><span class="bs-cv">' + Q1.chev + '</span></button>';
      });
      h += '</div><div class="bs-bar"><button type="button" class="bs-home" data-bs="burger-home"><svg viewBox="0 0 24 24" aria-hidden="true">' + BM_IC.home + '</svg><span></span></button></div>';
      root.innerHTML = h;
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-bs]'); if (!b) return;
        var id = b.getAttribute('data-bs'), real = document.getElementById(id === 'close' ? 'burger-close-btn' : id);
        if (real) real.click();
      });
      bp.appendChild(root);
    }
    var mb = document.getElementById('burger-become-member');
    var logged = !!(mb && !mb.hasAttribute('data-i18n') && !mb.querySelector('[data-i18n]')); /* l'appli retire data-i18n quand un membre est connecté */
    ROWS.forEach(function (r) {
      var row = root.querySelector('.bs-row[data-bs="' + r[0] + '"]'); if (!row) return;
      var t = r[3], sb = r[4];
      if (r[0] === 'burger-become-member' && logged) { t = (mb.textContent || '').trim() || t; sb = fr ? 'Mon compte' : 'My account'; }
      var b = row.querySelector('b'), sp = row.querySelector('.bs-tx > span');
      if (b.textContent !== t) b.textContent = t;
      if (sp.textContent !== sb) sp.textContent = sb;
      var hide = (r[0] === 'burger-logout-item' || r[0] === 'burger-apply-model'); /* v81zl : « Devenir créatrice » et « Se déconnecter » masqués pour l'instant (pas supprimés) */
      if (on('menuFormulaires') && (r[0] === 'burger-creator-login' || (r[0] === 'burger-become-member' && !logged))) hide = true; /* v81zt : remplacées par les formulaires (lignes gardées, seulement masquées) */
      var d = hide ? 'none' : ''; if (row.style.display !== d) row.style.display = d;
    });
    var hs = root.querySelector('.bs-home > span'), ht = fr ? 'Accueil' : 'Home';
    if (hs.textContent !== ht) hs.textContent = ht;
    try { menuFormulaires(root, fr, logged); } catch (e) { console.error('chantier menu formulaires v81zt', e); }
  }

  /* v81zt — formulaires Membre + Créatrice directement dans le Menu, statiques, sur une seule page (maquette 54 validée).
     RÈGLE D'OR : les vraies pages de connexion ne sont ni modifiées ni supprimées. Au clic, on ouvre la vraie page,
     on y recopie l'identifiant et le mot de passe, puis on appuie sur son vrai bouton : mêmes contrôles, mêmes messages
     d'erreur, même connexion. Les lignes « Rejoindre » et « Espace créatrice » sont seulement masquées.
     Retour arrière : SW.menuFormulaires.bloque = false */
  var BF_I = {
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
  };
  function bfCss() {
    if (document.getElementById('hmx-bf-css')) return;
    var s = document.createElement('style'); s.id = 'hmx-bf-css';
    s.textContent = [
      'html:not(.hmx-bf) #hmx-bs .hmx-bfw,html:not(.hmx-bf) #hmx-bs .bs-top > .hmx-cxpill{display:none !important}',
      'html.hmx-bf #hmx-bs .bs-top > .bs-sp{display:none}',
      'html.hmx-bf #hmx-bs .bs-top > .hmx-cxpill{margin-left:0}',
      'html.hmx-bf #hmx-bs .bs-top{margin-bottom:4px}',
      '#hmx-bs .hmx-bfw{padding:0 14px 14px;box-sizing:border-box}',
      '#hmx-bs .bf-chip{margin:0 0 12px;padding:8px 12px;border-radius:16px;border:1px solid rgba(143,79,224,.28);background:#f4eefc;color:#5b2aa8;font:700 12.5px/1.3 Inter,system-ui,sans-serif;text-align:center}',
      '#hmx-bs .bf-cards{display:flex;flex-direction:column;gap:12px}',
      '#hmx-bs .bf-card{margin:0;padding:14px 14px 12px;border-radius:22px;background:#fff;box-shadow:0 6px 18px rgba(110,50,190,.16);border:1px solid rgba(143,79,224,.18);box-sizing:border-box;color:#2a1140;text-align:left}',
      '#hmx-bs .bf-hd{display:flex;align-items:center;gap:12px;margin:0 0 10px}',
      '#hmx-bs .bf-st{width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;color:#fff}',
      '#hmx-bs .bf-st svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-bs .bf-hd b{display:block;font:700 16px/1.2 Inter,system-ui,sans-serif;color:#2a1140}',
      '#hmx-bs .bf-hd span.s{display:block;margin-top:2px;font:400 12px/1.3 Inter,system-ui,sans-serif;color:#76629a}',
      '#hmx-bs .bf-f{position:relative;display:block;margin:0 0 7px}',
      '#hmx-bs .bf-f input{display:block !important;width:100% !important;height:42px !important;margin:0 !important;padding:0 44px 0 13px !important;box-sizing:border-box !important;border-radius:13px !important;border:1px solid rgba(143,79,224,.3) !important;background:#fff !important;color:#2a1140 !important;font:400 15px/1 Inter,system-ui,sans-serif !important;box-shadow:none !important;outline:none !important;-webkit-appearance:none;appearance:none}',
      '#hmx-bs .bf-f input::placeholder{color:#9a8db3;opacity:1}',
      '#hmx-bs .bf-f input:focus{border-color:#8f4fe0 !important;box-shadow:0 0 0 3px rgba(143,79,224,.15) !important}',
      '#hmx-bs .bf-f.err input{border-color:#d6246e !important}',
      '#hmx-bs .bf-eye{position:absolute;right:6px;top:50%;margin-top:-16px;width:32px;height:32px;border:0;background:none;padding:0;display:flex;align-items:center;justify-content:center;color:#7c3aed;cursor:pointer}',
      '#hmx-bs .bf-eye svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
      '#hmx-bs .bf-note{margin:1px 2px 9px;font:400 11px/1.35 Inter,system-ui,sans-serif;color:#6f6290}',
      '#hmx-bs .bf-go{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:44px;margin:0;border:0;border-radius:15px;color:#fff;font:800 15px/1 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 16px rgba(110,50,190,.22)}',
      '#hmx-bs .bf-go svg{width:16px;height:16px}',
      '#hmx-bs .bf-m .bf-go{background:linear-gradient(90deg,#e0559b,#c2246a)}',
      '#hmx-bs .bf-c .bf-go{background:linear-gradient(90deg,#8f5ce8,#5f2fd0)}',
      '#hmx-bs .bf-lk{display:flex;justify-content:space-between;gap:10px;margin:9px 2px 0}',
      '#hmx-bs .bf-lk button{border:0;background:none;padding:2px 0;margin:0;font:700 12px/1.3 Inter,system-ui,sans-serif;color:#5b2aa8;text-decoration:underline;cursor:pointer;text-align:left}',
      '#hmx-bs .bf-lk button + button{text-align:right}',
      '@media (max-width:899px) and (max-height:760px){', /* petits téléphones : tout reste sur un seul écran */
      'html.hmx-bf #hmx-bs .bs-top{height:52px;margin-bottom:2px}',
      'html.hmx-bf #hmx-bs .bs-bar{height:58px}',
      'html.hmx-bf #hmx-bs .bs-home{gap:3px}',
      'html.hmx-bf #hmx-bs .bs-home svg{width:22px;height:22px}',
      'html.hmx-bf #hmx-bs .bs-rows{padding-bottom:8px}',
      '#hmx-bs .hmx-bfw{padding-bottom:6px}',
      '#hmx-bs .bf-chip{margin-bottom:8px;padding:5px 10px;font-size:11.5px}',
      '#hmx-bs .bf-cards{gap:8px}',
      '#hmx-bs .bf-card{padding:9px 12px 8px;border-radius:18px}',
      '#hmx-bs .bf-hd{margin-bottom:6px;gap:10px}',
      '#hmx-bs .bf-st{width:32px;height:32px;border-radius:10px}',
      '#hmx-bs .bf-st svg{width:17px;height:17px}',
      '#hmx-bs .bf-hd b{font-size:15px}',
      '#hmx-bs .bf-hd span.s{font-size:11px;margin-top:1px}',
      '#hmx-bs .bf-f{margin-bottom:5px}',
      '#hmx-bs .bf-f input{height:36px !important;font-size:15px !important;border-radius:11px !important}',
      '#hmx-bs .bf-note{margin:0 2px 6px;font-size:10px;line-height:1.3}',
      '#hmx-bs .bf-go{height:38px;border-radius:13px;font-size:14px}',
      '#hmx-bs .bf-lk{margin-top:6px}',
      '#hmx-bs .bf-lk button{font-size:11.5px}',
      '}',
      '@media (min-width:900px){',
      'html.hmx-bs.hmx-bf .burger-panel{width:940px !important;max-width:calc(100vw - 40px) !important;left:max(20px,calc(50% - 470px)) !important;margin-left:0 !important}',
      '#hmx-bs .hmx-bfw{padding:6px 40px 20px}',
      '#hmx-bs .bf-cards{flex-direction:row;align-items:flex-start;gap:24px}',
      '#hmx-bs .bf-card{flex:1 1 0;min-width:0;padding:20px 22px 16px}',
      '#hmx-bs .bf-f input{height:46px !important}',
      '#hmx-bs .bf-go{height:48px}',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }
  function bfWait(test, done, ms) {
    var t0 = Date.now();
    (function k() { var el = null; try { el = test(); } catch (e) { } if (el) return done(el); if (Date.now() - t0 > (ms || 4000)) return done(null); setTimeout(k, 60); })();
  }
  function bfSet(el, v) { if (!el) return; el.value = v; try { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { } }
  function bfVis(el) { return !!(el && el.style.display !== 'none' && getComputedStyle(el).display !== 'none'); }
  /* ouvre la vraie page Membre (connexion), comme le faisait la ligne « Rejoindre » */
  function bfMemberOpen(then) {
    var c = document.getElementById('burger-close-btn'); if (c) c.click();
    setTimeout(function () {
      try { if (typeof openMemberModal === 'function') openMemberModal(); else { var mb = document.getElementById('burger-become-member'); if (mb) mb.click(); } } catch (e) { console.error('menu formulaires : page membre', e); }
      if (then) then();
    }, 60);
  }
  /* ouvre la vraie page Créatrice (connexion), comme le faisait la ligne « Espace créatrice » */
  function bfCreatorOpen(then) {
    var real = document.getElementById('burger-creator-login'); if (real) real.click();
    bfWait(function () {
      var g = document.getElementById('creator-gate'); if (!bfVis(g)) return null;
      var sv = document.getElementById('creator-signup-view'), lb = document.getElementById('show-creator-login');
      if (bfVis(sv) && lb) lb.click();
      return bfVis(document.getElementById('creator-login-view')) ? g : null;
    }, function (g) { if (then) then(g); });
  }
  function bfCheck(card) {
    var ok = true, first = null;
    Array.prototype.forEach.call(card.querySelectorAll('.bf-f'), function (f) {
      var i = f.querySelector('input'), bad = !(i.value || '').trim(); f.classList.toggle('err', bad);
      if (bad) { ok = false; if (!first) first = i; }
    });
    if (first) try { first.focus(); } catch (e) { }
    return ok;
  }
  function bfMemberGo(card) {
    if (!bfCheck(card)) return;
    var id = card.querySelector('input[data-f="id"]'), pw = card.querySelector('input[data-f="pw"]'), vi = id.value.trim(), vp = pw.value;
    bfMemberOpen(function () {
      bfWait(function () { return document.getElementById('member-login-id') && document.getElementById('member-login-pass') && document.getElementById('member-login-submit'); }, function (ok) {
        if (!ok) return;
        bfSet(document.getElementById('member-login-id'), vi); bfSet(document.getElementById('member-login-pass'), vp);
        pw.value = ''; /* le mot de passe ne reste pas dans le menu */
        document.getElementById('member-login-submit').click();
      });
    });
  }
  function bfCreatorGo(card) {
    if (!bfCheck(card)) return;
    var em = card.querySelector('input[data-f="em"]'), pw = card.querySelector('input[data-f="pw"]'), ve = em.value.trim(), vp = pw.value;
    bfCreatorOpen(function (g) {
      if (!g) return;
      bfSet(document.getElementById('creator-email'), ve); bfSet(document.getElementById('creator-pass'), vp);
      pw.value = '';
      var sb = document.getElementById('creator-submit'); if (sb) sb.click();
    });
  }
  function bfLink(k, card) {
    if (k === 'mforgot') {
      var mi = card.querySelector('input[data-f="id"]').value.trim();
      bfMemberOpen(function () { bfWait(function () { return document.getElementById('member-forgot-link'); }, function (l) { if (!l) return; if (mi && /@/.test(mi)) bfSet(document.getElementById('member-login-id'), mi); l.click(); }); });
    } else if (k === 'mnew') {
      bfMemberOpen(function () { try { var u = (typeof memberAuth !== 'undefined' && memberAuth) ? memberAuth.currentUser : null; if ((!u || u.isAnonymous) && typeof renderMemberSignup === 'function') renderMemberSignup(); window.scrollTo(0, 0); } catch (e) { console.error('menu formulaires : inscription', e); } });
    } else if (k === 'cforgot') {
      var ce = card.querySelector('input[data-f="em"]').value.trim();
      bfCreatorOpen(function (g) { if (!g) return; if (ce) bfSet(document.getElementById('creator-email'), ce); var l = document.getElementById('creator-forgot-link'); if (l) l.click(); });
    } else if (k === 'apply') {
      var ap = document.getElementById('burger-apply-model'); if (ap) ap.click();
    }
  }
  function bfCard(cls, ic, grad, f1, f1type, f1ac, links) {
    var c = document.createElement('form'); c.className = 'bf-card ' + cls; c.setAttribute('novalidate', ''); c.setAttribute('autocomplete', 'on');
    c.innerHTML = '<div class="bf-hd"><span class="bf-st" style="background:' + grad + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ic + '</svg></span><span><b></b><span class="s"></span></span></div>' +
      '<label class="bf-f"><input type="' + f1type + '" data-f="' + f1 + '" autocomplete="' + f1ac + '" maxlength="120" autocapitalize="off" spellcheck="false"></label>' +
      '<label class="bf-f"><input type="password" data-f="pw" autocomplete="current-password" maxlength="128"><button type="button" class="bf-eye" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true">' + BF_I.eye + '</svg></button></label>' +
      '<div class="bf-note"></div><button type="submit" class="bf-go"><span></span>' + Q1.chev + '</button>' +
      '<div class="bf-lk"><button type="button" data-k="' + links[0] + '"></button><button type="button" data-k="' + links[1] + '"></button></div>';
    c.querySelector('.bf-eye').addEventListener('click', function (e) { e.preventDefault(); var i = c.querySelector('input[data-f="pw"]'); i.type = i.type === 'password' ? 'text' : 'password'; });
    c.addEventListener('input', function (e) { var f = e.target.closest('.bf-f'); if (f) f.classList.remove('err'); });
    c.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); if (cls === 'bf-m') bfMemberGo(c); else bfCreatorGo(c); });
    c.querySelector('.bf-lk').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); e.stopPropagation(); bfLink(b.getAttribute('data-k'), c); });
    return c;
  }
  function menuFormulaires(root, fr, logged) {
    var o = on('menuFormulaires'); document.documentElement.classList.toggle('hmx-bf', o); if (!o) return;
    bfCss();
    var rows = root.querySelector('.bs-rows'), top = root.querySelector('.bs-top'); if (!rows || !top) return;
    var w = rows.querySelector(':scope > .hmx-bfw');
    if (!w) {
      w = document.createElement('div'); w.className = 'hmx-bfw';
      w.innerHTML = '<div class="bf-chip"></div><div class="bf-cards"></div>';
      var cs = w.querySelector('.bf-cards');
      cs.appendChild(bfCard('bf-m', BF_I.heart, 'linear-gradient(145deg,#ff7ab8,#d6246e)', 'id', 'text', 'username', ['mforgot', 'mnew']));
      cs.appendChild(bfCard('bf-c', BF_I.lock, 'linear-gradient(145deg,#b58cff,#6a2fd6)', 'em', 'email', 'username', ['cforgot', 'apply']));
      w.querySelector('.bf-m input[data-f="id"]').id = 'hmx-bf-mid'; w.querySelector('.bf-m input[data-f="pw"]').id = 'hmx-bf-mpw';
      w.querySelector('.bf-c input[data-f="em"]').id = 'hmx-bf-cem'; w.querySelector('.bf-c input[data-f="pw"]').id = 'hmx-bf-cpw';
      rows.insertBefore(w, rows.firstChild);
      root.addEventListener('click', function (e) { if (!e.target.closest('.hmx-cxpill')) Array.prototype.forEach.call(root.querySelectorAll('.hmx-cxpill.open'), function (x) { cxMenu(x, false); }); });
    }
    /* bouton des langues (le même que sur les pages de connexion) */
    var pl = top.querySelector(':scope > .hmx-cxpill');
    if (!pl && cxVitrineSel()) { pl = cxPill(cxVitrineSel); top.appendChild(pl); }
    if (pl) cxPillSync(pl);
    var T = fr ? {
      chip: 'Compte 100 % gratuit — sans frais d’inscription',
      m: ['Rejoindre', 'Compte membre — connexion', 'Pseudo ou e-mail', 'Mot de passe', 'Garde ton mot de passe dans un endroit sûr de ton téléphone pour le retrouver.', 'Se connecter', 'Mot de passe oublié ?', 'Créer un compte'],
      c: ['Espace créatrice', 'Accéder à mon tableau de bord', 'Email', 'Mot de passe', 'Conserve ton mot de passe dans un endroit sûr de ton téléphone pour le retrouver.', 'Entrer', 'Mot de passe oublié ?', 'Postuler pour être modèle']
    } : {
      chip: '100% free account — no sign-up fees',
      m: ['Join', 'Member account — log in', 'Username or email', 'Password', 'Keep your password somewhere safe on your phone so you can find it.', 'Log in', 'Forgot password?', 'Create an account'],
      c: ['Creator space', 'Go to my dashboard', 'Email', 'Password', 'Save your password somewhere safe on your phone so you can find it.', 'Enter', 'Forgot password?', 'Apply to become a model']
    };
    cxTxt(w.querySelector('.bf-chip'), T.chip);
    [['.bf-m', T.m, 'id'], ['.bf-c', T.c, 'em']].forEach(function (x) {
      var c = w.querySelector(x[0]), t = x[1]; if (!c) return;
      cxTxt(c.querySelector('.bf-hd b'), t[0]); cxTxt(c.querySelector('.bf-hd span.s'), t[1]);
      var i1 = c.querySelector('input[data-f="' + x[2] + '"]'), i2 = c.querySelector('input[data-f="pw"]');
      if (i1.placeholder !== t[2]) { i1.placeholder = t[2]; i1.setAttribute('aria-label', t[2]); }
      if (i2.placeholder !== t[3]) { i2.placeholder = t[3]; i2.setAttribute('aria-label', t[3]); }
      cxTxt(c.querySelector('.bf-note'), t[4]); cxTxt(c.querySelector('.bf-go > span'), t[5]);
      var lk = c.querySelectorAll('.bf-lk button'); cxTxt(lk[0], t[6]); cxTxt(lk[1], t[7]);
    });
    /* membre déjà connecté : pas de formulaire, la ligne « Rejoindre / Mon compte » d'origine revient */
    var m = w.querySelector('.bf-m'), d = logged ? 'none' : ''; if (m.style.display !== d) m.style.display = d;
    var ch = w.querySelector('.bf-chip'); if (ch.style.display !== d) ch.style.display = d;
  }

  /* v81zl — questions de la créatrice à la 1re ouverture de son espace (maquettes 42 validées). RÈGLE D'OR : mêmes champs que la fiche de profil (nom, pays, plateformes, audience, contenu, disponibilité, origine, nationalité, âge, silhouette, orientation, curseurs, présentation), enregistrés au même endroit (profiles/{slot}, fusion). « Je ne veux pas répondre » partout : on passe, rien n'est enregistré pour cette question. Rien n'est supprimé. Retour arrière : SW.questionsCreatrice.bloque = false */
  var OB_CC = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PT PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(' ');
  var OB_TH = ['flirt', 'playful', 'talkative', 'seduction', 'humor', 'travel', 'music', 'restaurants', 'movies', 'food'];
  var OB_TL = { flirt: ['Flirt', 'Flirt'], playful: ['Joueuse', 'Playful'], talkative: ['Sociabilité', 'Sociability'], seduction: ['Séduction', 'Seduction'], humor: ['Humour', 'Humor'], travel: ['Voyage', 'Travel'], music: ['Musique', 'Music'], restaurants: ['Restaurants', 'Restaurants'], movies: ['Films', 'Movies'], food: ['Cuisine', 'Food'] };
  var OB_ICO = {
    flirt: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    playful: '<circle cx="12" cy="9" r="6"/><path d="M12 15v3"/><path d="M10 21h4"/>',
    talkative: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    seduction: '<path d="M3 12c3-4 6-4 9-2 3-2 6-2 9 2-3 5-6 6-9 6s-6-1-9-6z"/><path d="M3 12h18"/>',
    humor: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 3 4 3 4-3 4-3"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    travel: '<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    restaurants: '<path d="M7 2v9a2 2 0 0 0 2 2v9"/><path d="M5 2v6"/><path d="M9 2v6"/><path d="M17 2c-2 2-3 5-3 8h3v12"/>',
    movies: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 4l-2 5"/><path d="M14 4l-2 5"/>',
    food: '<path d="M12 7c-1.5-2-4-2.5-5.5-1C4.5 8 5 13 8 17c1.5 2 3 3 4 3s2.500-1 4-3c3-4 3.500-9 1.500-11-1.500-1.500-4-1-5.500 1z"/><path d="M12 7c0-2 1-3 3-4"/>'
  };
  function obT(k) { var fr = LANG_FR(); var D = {
    welcomeT: ['Bienvenue dans ton espace', 'Welcome to your space'],
    welcomeP: ['Réponds à quelques questions simples. Elles construisent ton profil. Tu peux passer celles auxquelles tu ne veux pas répondre, et tout modifier ensuite.', 'Answer a few simple questions. They build your profile. You can skip any you prefer not to answer, and change everything later.'],
    start: ['Commencer', 'Start'], next: ['Suivant', 'Next'], finish: ['Terminer', 'Finish'], skip: ['Je ne veux pas répondre', 'I prefer not to answer'],
    last: ['Tu pourras tout modifier dans ton profil', 'You can edit everything in your profile'], back: ['Retour', 'Back'],
    age18: ['18 ans minimum.', '18 or older.'], ageErr: ['Tu dois avoir 18 ans ou plus.', 'You must be 18 or older.'],
    comma: ['Sépare tes réponses par des virgules.', 'Separate your answers with commas.'], ph: ['Ta réponse', 'Your answer'],
    move: ['Déplace chaque curseur.', 'Move each slider.'], chooseC: ['Choisis ton pays', 'Choose your country'], q: ['QUESTION', 'QUESTION']
  }; return D[k][fr ? 0 : 1]; }
  function obSteps() {
    var fr = LANG_FR(), L = function (a, b) { return fr ? a : b; };
    return [
      { k: 'name', t: on('titresQuestions') ? L('Ton nom de scène ?', 'Your stage name?') : L('Quel est ton nom de scène ?', 'What is your stage name?'), /* v81zm (maquette 43) — retour arrière : SW.titresQuestions.bloque = false */ h: L('C’est le nom affiché sur ton profil.', 'This is the name shown on your profile.'), ph: L('Ton nom de scène', 'Your stage name') },
      { k: 'country', t: L('Quel est ton pays ?', 'What is your country?'), sel: 1 },
      { k: 'platforms', t: L('Sur quelles plateformes es-tu ?', 'Which platforms are you on?') },
      { k: 'audience', t: L('Quelle est ton audience ?', 'What is your audience?') },
      { k: 'contentType', t: L('Quel contenu proposes-tu ?', 'What content do you offer?') },
      { k: 'availability', t: L('Pour quoi es-tu disponible ?', 'What are you available for?'), h: obT('comma') },
      { k: 'origin', t: L('Quelle est ton origine ?', 'What is your origin?') },
      { k: 'nationality', t: L('Quelle est ta nationalité ?', 'What is your nationality?') },
      { k: 'age', t: L('Quel âge as-tu ?', 'How old are you?'), h: obT('age18'), ph: L('Ton âge', 'Your age'), num: 1 },
      { k: 'bodyType', t: L('Quelle est ta silhouette ?', 'What is your silhouette?'), chips: L(['Mince', 'Athlétique', 'Moyenne', 'Pulpeuse', 'Autre'], ['Slim', 'Athletic', 'Average', 'Curvy', 'Other']) },
      { k: 'orientation', t: L('Ton orientation / tes préférences ?', 'Your orientation / preferences?'), chips: L(['Homme', 'Femme', 'Autres'], ['Men', 'Women', 'Others']) },
      { k: 'pct', t: L('Quelle est ta personnalité ?', 'What is your personality like?'), h: obT('move'), sliders: 1 },
      { k: 'publicIntro', t: L('Présente-toi en quelques lignes', 'Introduce yourself in a few lines'), h: L('Ta biographie sera visible sur ton profil.', 'Your biography will be shown on your profile.'), ta: 1, ph: L('Écris ta biographie…', 'Write your biography…') }
    ];
  }
  var OB = null;
  /* v81zm (maquette 43) : espace insécable avant « ? » et trait d'union insécable (es‑tu, proposes‑tu, Présente‑toi) pour qu'aucun morceau ne passe seul à la ligne. Retour arrière : SW.titresQuestions.bloque = false */
  function obNb(t) { return on('titresQuestions') ? String(t).replace(/ ([?!:;])/g, '\u00a0$1').replace(/(\S)-(\S)/g, '$1\u2011$2') : t; }
  function obEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function obClose() { var d = document.getElementById('hmx-ob'); if (d) d.remove(); document.documentElement.classList.remove('hmx-obo'); OB = null; }
  function obSave() {
    var m = OB.m, a = OB.a, bio = {}, top = {};
    ['name', 'country', 'platforms', 'audience', 'contentType', 'availability'].forEach(function (k) { if (a[k]) top[k] = a[k]; });
    ['origin', 'nationality', 'age', 'bodyType', 'orientation'].forEach(function (k) { if (a[k]) bio[k] = a[k]; });
    if (a.publicIntro) top.publicIntro = a.publicIntro.split('\n').slice(0, 10).join('\n');
    var pct = {}, np = 0; OB_TH.forEach(function (k) { if (a.pct && a.pct[k] != null) { pct[k] = a.pct[k]; np++; } });
    if (np) bio.desirePercentages = pct;
    var doc = { slotNumber: parseInt(String(m.id).replace('m', ''), 10), updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    Object.keys(top).forEach(function (k) { doc[k] = top[k]; });
    if (top.name) doc.filled = true;
    if (Object.keys(bio).length) doc.bio = bio;
    return db.collection('profiles').doc(m.id).set(doc, { merge: true }).then(function () {
      Object.keys(top).forEach(function (k) { m[k] = top[k]; });
      if (top.name) m.filled = true;
      if (Object.keys(bio).length) { m.bio = m.bio || {}; Object.keys(bio).forEach(function (k) { if (k === 'desirePercentages') { m.bio.desirePercentages = Object.assign({}, m.bio.desirePercentages || {}, bio[k]); } else m.bio[k] = bio[k]; }); }
      try { localStorage.setItem('hmx_ob_' + m.id, '1'); } catch (e) { }
      return db.collection('profiles').doc(m.id).set({ onboarded: true }, { merge: true }).catch(function () { });
    });
  }
  function obRender() {
    var d = document.getElementById('hmx-ob'); if (!d || !OB) return;
    var S = obSteps(), n = OB.n, fr = LANG_FR(), w = d.querySelector('.ob-w'), h = '';
    if (n === 0) {
      h = '<div class="ob-bd ob-c"><div class="ob-wel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg></div><div class="ob-q ob-t">' + obEsc(obT('welcomeT')) + '</div><div class="ob-h ob-t">' + obEsc(obT('welcomeP')) + '</div></div>' +
        '<div class="ob-ft"><button type="button" class="ob-cta" data-ob="next">' + obT('start') + Q1.chev + '</button></div>';
    } else {
      var s = S[n - 1], tot = S.length, v = OB.a[s.k];
      h = '<div class="ob-top"><button type="button" class="ob-bk" data-ob="back" aria-label="' + obT('back') + '">' + Q1.back + '</button><span class="ob-n">' + n + ' / ' + tot + '</span></div><div class="ob-pg"><i style="width:' + Math.round(100 * n / tot) + '%"></i></div><div class="ob-bd">' +
        '<div class="ob-ct">' + obT('q') + ' ' + n + '</div><div class="ob-q">' + obEsc(obNb(s.t)) + '</div>' + (s.h ? '<div class="ob-h">' + obEsc(s.h) + '</div>' : '');
      if (s.chips) {
        h += '<div class="ob-ch">' + s.chips.map(function (c) { return '<button type="button" data-ob="chip" data-v="' + obEsc(c) + '" class="' + (v === c ? 'on' : '') + '">' + obEsc(c) + '</button>'; }).join('') + '</div>';
      } else if (s.sel) {
        var nm = null; try { nm = new Intl.DisplayNames([fr ? 'fr' : 'en'], { type: 'region' }); } catch (e) { }
        if (nm) {
          var opts = OB_CC.map(function (c) { return nm.of(c); }).filter(Boolean).sort(function (x, y) { return x.localeCompare(y, fr ? 'fr' : 'en'); });
          h += '<div class="ob-f"><select data-ob="in"><option value="">' + obEsc(obT('chooseC')) + '</option>' + opts.map(function (o) { return '<option' + (v === o ? ' selected' : '') + '>' + obEsc(o) + '</option>'; }).join('') + '</select></div>';
        } else h += '<div class="ob-f"><input data-ob="in" value="' + obEsc(v || '') + '" placeholder="' + obEsc(obT('chooseC')) + '"></div>';
      } else if (s.sliders) {
        h += '<div class="ob-sl">' + OB_TH.map(function (k) {
          var st = (OB.a.pct && OB.a.pct[k] != null) ? OB.a.pct[k] : null, off = OB.off[k] ? ' off' : '';
          var val = st == null ? 50 : st;
          return '<div class="ob-sr' + off + '" data-k="' + k + '"><div class="h"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + OB_ICO[k] + '</svg></span><b>' + obEsc(OB_TL[k][fr ? 0 : 1]) + '</b><em>' + (st == null ? '–' : st + '%') + '</em></div>' +
            '<div class="r"><button type="button" data-ob="dec">−</button><input type="range" min="0" max="100" step="5" value="' + val + '" style="--v:' + val + '%"' + (OB.off[k] ? ' disabled' : '') + ' data-ob="rg"><button type="button" data-ob="inc">+</button></div>' +
            '<button type="button" class="pill' + (OB.off[k] ? ' on' : '') + '" data-ob="pskip">' + obEsc(obT('skip')) + '</button></div>';
        }).join('') + '</div>';
      } else if (s.ta) {
        h += '<div class="ob-f"><textarea data-ob="in" rows="5" maxlength="600" placeholder="' + obEsc(s.ph || '') + '">' + obEsc(v || '') + '</textarea></div><div class="ob-cnt"><span id="hmx-obc">' + (v ? v.length : 0) + '</span> / 600</div>';
      } else {
        h += '<div class="ob-f"><input data-ob="in" ' + (s.num ? 'type="number" min="18" inputmode="numeric"' : 'type="text"') + ' value="' + obEsc(v || '') + '" placeholder="' + obEsc(s.ph || obT('ph')) + '"></div><div class="ob-err" id="hmx-obe"></div>';
      }
      h += '</div><div class="ob-ft"><button type="button" class="ob-cta" data-ob="next">' + (n === tot ? obT('finish') + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : obT('next') + Q1.chev) + '</button><button type="button" class="ob-skip" data-ob="skip">' + obT('skip') + '</button>' + (n === tot ? '<div class="ob-last">' + obT('last') + '</div>' : '') + '</div>';
    }
    w.innerHTML = h;
    var bd = w.querySelector('.ob-bd'); if (bd) bd.scrollTop = 0;
  }
  function obGo(dn) {
    var S = obSteps(); if (!OB) return;
    var n = OB.n + dn;
    if (n < 0) return;
    if (n > S.length) { obFinish(); return; }
    OB.n = n; obRender();
  }
  function obFinish() {
    var d = document.getElementById('hmx-ob'), b = d && d.querySelector('.ob-cta'); if (b) b.disabled = true;
    var slot = OB && OB.m && OB.m.id;
    obSave().then(function () {
      obClose();
      try { if (typeof renderMyProfile === 'function' && slot) renderMyProfile(slot); } catch (e) { }
      try { toast(t('savedToast')); } catch (e) { }
    }).catch(function (e) {
      console.error('questions créatrice : enregistrement', e);
      if (b) b.disabled = false;
      try { toast(t('saveErrorToast')); } catch (e2) { }
    });
  }
  function obOpen(m) {
    if (document.getElementById('hmx-ob')) return;
    OB = { m: m, n: 0, a: {}, off: {} };
    var d = document.createElement('div'); d.id = 'hmx-ob'; d.setAttribute('data-hm-noblur', '');
    d.innerHTML = '<div class="ob-w"></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ob]'); if (!b || !OB) return;
      var act = b.getAttribute('data-ob'), S = obSteps(), s = OB.n > 0 ? S[OB.n - 1] : null;
      if (act === 'next') {
        if (s && s.num) { var v = OB.a.age; if (v && (parseInt(v, 10) < 18 || isNaN(parseInt(v, 10)))) { var er = document.getElementById('hmx-obe'); if (er) er.textContent = obT('ageErr'); return; } }
        obGo(1);
      } else if (act === 'skip') { if (s) { delete OB.a[s.k]; if (s.sliders) { OB.a.pct = {}; OB.off = {}; } } obGo(1); }
      else if (act === 'back') obGo(-1);
      else if (act === 'chip') { OB.a[s.k] = b.getAttribute('data-v'); Array.prototype.forEach.call(d.querySelectorAll('.ob-ch button'), function (x) { x.classList.toggle('on', x === b); }); }
      else if (act === 'pskip') { var r = b.closest('.ob-sr'), k = r.getAttribute('data-k'); OB.off[k] = !OB.off[k]; if (OB.off[k] && OB.a.pct) delete OB.a.pct[k]; obRender(); }
      else if (act === 'dec' || act === 'inc') { var r2 = b.closest('.ob-sr'), k2 = r2.getAttribute('data-k'); if (OB.off[k2]) return; var cur = (OB.a.pct && OB.a.pct[k2] != null) ? OB.a.pct[k2] : 50; cur = Math.max(0, Math.min(100, cur + (act === 'inc' ? 5 : -5))); OB.a.pct = OB.a.pct || {}; OB.a.pct[k2] = cur; var ip = r2.querySelector('input'); ip.value = cur; ip.style.setProperty('--v', cur + '%'); r2.querySelector('em').textContent = cur + '%'; }
    });
    d.addEventListener('input', function (e) {
      var b = e.target; if (!OB) return; var act = b.getAttribute('data-ob'), S = obSteps(), s = OB.n > 0 ? S[OB.n - 1] : null;
      if (act === 'in' && s) { var v = String(b.value).trim(); if (v) OB.a[s.k] = b.tagName === 'TEXTAREA' ? b.value : v; else delete OB.a[s.k]; var c = document.getElementById('hmx-obc'); if (c) c.textContent = String(b.value).length; var er = document.getElementById('hmx-obe'); if (er) er.textContent = ''; }
      else if (act === 'rg') { var r = b.closest('.ob-sr'), k = r.getAttribute('data-k'); OB.a.pct = OB.a.pct || {}; OB.a.pct[k] = parseInt(b.value, 10) || 0; b.style.setProperty('--v', b.value + '%'); r.querySelector('em').textContent = b.value + '%'; }
    });
    d.addEventListener('change', function (e) { var b = e.target; if (b.tagName === 'SELECT' && OB) { var S = obSteps(), s = S[OB.n - 1]; if (b.value) OB.a[s.k] = b.value; else delete OB.a[s.k]; } });
    document.body.appendChild(d); document.documentElement.classList.add('hmx-obo'); obRender();
  }
  function obCheck(slot) {
    if (!on('questionsCreatrice') || !slot) return;
    try { if (localStorage.getItem('hmx_ob_' + slot)) return; } catch (e) { }
    try { if (typeof isAdmin === 'function' && isAdmin()) return; } catch (e) { }
    var m = (typeof roster !== 'undefined' && roster) ? roster.find(function (x) { return x.id === slot; }) : null;
    if (!m || m.filled) return;
    try { if (typeof hmAccountBlockInfo === 'function' && hmAccountBlockInfo(m)) return; } catch (e) { }
    if (typeof db === 'undefined' || !db) return;
    db.collection('profiles').doc(slot).get().then(function (d) {
      var x = d.exists ? d.data() : {};
      if (x.onboarded || x.filled) return;
      var sh = document.getElementById('my-profile-shell'); if (!sh || getComputedStyle(sh).display === 'none') return;
      obOpen(m);
    }).catch(function () { });
  }
  function questionsCreatrice() {
    if (!on('questionsCreatrice') || window.__hmxObHook) return;
    if (typeof launchCreatorView !== 'function') return;
    window.__hmxObHook = true;
    var orig = launchCreatorView;
    window.launchCreatorView = function (slot) {
      var r = orig.apply(this, arguments);
      Promise.resolve(r).then(function () { try { obCheck(slot); } catch (e) { console.error('questions créatrice', e); } });
      return r;
    };
  }

  /* v81zr (demande de Prince) : le message « Un mot sur la sécurité » est SUPPRIMÉ de la page Membre (construit par l'application) ; il l'est aussi du code de la page Créatrice dans index.html et agence.html. Idempotent. */
  function motSecuriteSupprime() {
    if (!on('entetesIdentiques')) return;
    var l = document.querySelectorAll('#creator-gate .security-reminder-note, #member-modal-body .security-reminder-note');
    for (var i = 0; i < l.length; i++) l[i].parentNode.removeChild(l[i]);
  }
  /* v81zb — Postuler / FAQ / Règles du site : décor seulement (héros, cartes, icônes). Les textes juridiques ne sont jamais modifiés : ils sont seulement répartis en cartes. */
  var Q1 = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>',
    userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/>',
    comment: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/>'
  };
  function q1svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + Q1[n] + '</svg>'; }
  function q1hero(modal, key, text, icon, bg, col, eb) {
    if (!modal) return;
    var hd = modal.querySelector(':scope > .hmx-qhd');
    if (!hd) { hd = document.createElement('div'); hd.className = 'hmx-qhd'; modal.insertBefore(hd, modal.firstChild); }
    var bk = modal.querySelector(':scope > .modal-back-btn'); if (bk) hd.insertBefore(bk, hd.firstChild);
    var h = hd.querySelector('.hmx-qhero');
    if (!h || h.getAttribute('data-k') !== key) {
      if (h) h.remove();
      h = document.createElement('div'); h.className = 'hmx-qhero'; h.setAttribute('data-k', key);
      h.innerHTML = '<div class="hmx-qav"><i style="background:' + bg + ';color:' + col + '">' + q1svg(icon) + '</i></div><div><div class="hmx-qeb"></div><div class="hmx-qh2"></div></div>';
      hd.appendChild(h);
    }
    var a = h.querySelector('.hmx-qeb'), b = h.querySelector('.hmx-qh2');
    if (text && b.textContent !== text) b.textContent = text;
    if (a.textContent !== eb) a.textContent = eb;
  }

  /* v81zi — Signaler / Inscription membre / Connexion membre : même modèle que Cadre légal (décor seulement, rien n'est supprimé) */
  function pagesQ2() {
    var o = on('pagesReseau2'); document.documentElement.classList.toggle('hmx-q2', o); if (!o) return;
    var F = (typeof fr === 'function') ? fr() : false, INFO = F ? 'Informations' : 'Information', ACC = F ? 'Compte' : 'Account';
    var GOLD = 'linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a)', DKP = 'linear-gradient(145deg,#1d0b24,#08020b)';
    /* Signaler */
    var rm = document.getElementById('report-modal'), rb = document.getElementById('report-modal-body');
    if (rm && rb) {
      var rh3 = rb.querySelector(':scope > h3');
      if (rh3 || rm.querySelector(':scope > .hmx-qhd')) q1hero(rm, 'report', rh3 ? rh3.textContent : '', 'flag', GOLD, '#2a1a0c', INFO);
      var rbk = document.getElementById('report-back-btn');
      if (rbk && !rbk.querySelector('.hmx-bk')) {
        var n0 = rbk.firstChild; if (n0 && n0.nodeType === 3) n0.textContent = n0.textContent.replace(/^\s*\u2190\s*/, '');
        var t0 = document.createElement('span'); t0.className = 'hmx-bk'; t0.innerHTML = Q1.back; rbk.insertBefore(t0, rbk.firstChild);
      }
      rb.classList.add('hmx-qf');
      if (!rb.querySelector('.hmx-qfc')) {
        var rf0 = rb.querySelector(':scope > label'), rf1 = document.getElementById('report-contact');
        if (rf0 && rf1 && rf1.parentNode === rb) {
          var rw = document.createElement('div'); rw.className = 'hmx-qfc'; rb.insertBefore(rw, rf0);
          var rc = rf0, rs = rf1.nextSibling;
          while (rc && rc !== rs) { var rn = rc.nextSibling; rw.appendChild(rc); rc = rn; }
        }
      }
    }
    /* Connexion / Inscription membre */
    var sh = document.getElementById('member-shell'), mb = document.getElementById('member-modal-body');
    if (sh && mb) {
      var isL = !!document.getElementById('member-login-id'), isS = !!document.getElementById('member-su-username');
      var qvis = getComputedStyle(sh).display !== 'none' && sh.style.display !== 'none'; sh.classList.toggle('hmx-ql', qvis && (isL || isS)); mb.classList.toggle('hmx-qf', isL || isS); document.documentElement.classList.toggle('hmx-ql', qvis && (isL || isS));
      if (!window.__hmxQmT) { window.__hmxQmT = setInterval(function () { try { var s2 = document.getElementById('member-shell'); if (!s2) return; var v2 = getComputedStyle(s2).display !== 'none'; if (!v2) { s2.classList.remove('hmx-ql'); document.documentElement.classList.remove('hmx-ql'); } } catch (e) {} }, 200); }
      var qm = document.getElementById('hmx-qm'); if (!qm) { qm = document.createElement('div'); qm.id = 'hmx-qm'; document.body.appendChild(qm); }
      if (isL || isS) {
        var mh3 = mb.querySelector(':scope > h3');
        q1hero(qm, isL ? 'login' : 'signup', mh3 ? mh3.textContent : '', isL ? 'user' : 'heart', isL ? DKP : GOLD, isL ? '#f26cba' : '#2a1a0c', ACC);
        var hd = qm.querySelector(':scope > .hmx-qhd'), ob = document.getElementById(isL ? 'member-login-back' : 'member-signup-back');
        if (hd) {
          var bb = hd.querySelector('.hmx-qbk');
          if (!bb) {
            bb = document.createElement('button'); bb.type = 'button'; bb.className = 'hmx-qbk';
            bb.innerHTML = '<span class="hmx-bk">' + Q1.back + '</span><span></span>';
            bb.onclick = function () { var x = document.getElementById('member-login-back') || document.getElementById('member-signup-back'); if (x) x.click(); };
            hd.insertBefore(bb, hd.firstChild);
          }
          if (ob) { var lbl = ob.textContent.replace(/\s+/g, ' ').replace(/^[\u2190\s]+/, '').trim(); if (bb.lastChild.textContent !== lbl) bb.lastChild.textContent = lbl; }
        }
        var bg = mb.querySelector('.member-badge');
        if (bg) { var bn = bg.firstChild; if (bn && bn.nodeType === 3 && /\uD83D\uDD13/.test(bn.textContent)) bn.textContent = bn.textContent.replace(/\uD83D\uDD13\s*/, ''); }
        if (!mb.querySelector('.hmx-qfc')) {
          var mf0 = mb.querySelector(':scope > label'), mend = null;
          if (isL) mend = mb.querySelector(':scope > .member-note');
          else { var pw = mb.querySelectorAll(':scope > .member-pass-wrap'); if (pw[1]) mend = pw[1].nextElementSibling && pw[1].nextElementSibling.tagName === 'DIV' && !pw[1].nextElementSibling.classList.contains('member-err') ? pw[1].nextElementSibling : pw[1]; }
          if (mf0 && mend) {
            var mw = document.createElement('div'); mw.className = 'hmx-qfc'; mb.insertBefore(mw, mf0);
            var mc = mf0, ms = mend.nextSibling;
            while (mc && mc !== ms) { var mn = mc.nextSibling; mw.appendChild(mc); mc = mn; }
          }
        }
      }
    }
  }
  /* v81zm — Connexion créatrice + Connexion membre : même page (maquette 46 validée). Décor seulement : les champs, boutons et liens d'origine sont gardés (déplacés dans le cadre, jamais supprimés) ; logo, sous-titre et « ← Retour » d'origine seulement MASQUÉS. Retour arrière : SW.connexionsIdentiques.bloque = false */
  var CX_I = {
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
  };
  function cxSvg(p, s) { return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  function cxTxt(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  function cxHero() { var h = document.createElement('div'); h.className = 'hmx-cxhero'; h.innerHTML = '<span class="av">' + cxSvg(CX_I.user, 28) + '</span><span><span class="eb"></span><span class="h2"></span></span>'; return h; }
  function cxChip() { var c = document.createElement('div'); c.className = 'hmx-cxchip'; c.innerHTML = cxSvg(CX_I.lock, 18) + '<span></span>'; return c; }
  /* v81zm (maquette 48) : menu des langues façon Apple — le vrai <select> d'origine reste en place (caché) et reçoit le choix (même événement « change » que d'habitude) */
  function cxPill(getSel) {
    var w = document.createElement('div'); w.className = 'hmx-cxpill';
    w.innerHTML = '<button type="button" class="hmx-cxpb" aria-haspopup="true" aria-expanded="false">' + cxSvg(CX_I.globe, 16) + '<b></b>' + cxSvg('<polyline points="6 9 12 15 18 9"/>', 14) + '</button><div class="hmx-cxmenu" role="menu"></div>';
    w.__sel = getSel;
    w.querySelector('.hmx-cxpb').addEventListener('click', function (e) { e.stopPropagation(); cxMenu(w, !w.classList.contains('open')); });
    w.querySelector('.hmx-cxmenu').addEventListener('click', function (e) {
      var it = e.target.closest('[data-v]'); if (!it) return; e.stopPropagation();
      var se = w.__sel(); if (se && se.value !== it.getAttribute('data-v')) { se.value = it.getAttribute('data-v'); se.dispatchEvent(new Event('change', { bubbles: true })); }
      cxMenu(w, false); cxPillSync(w);
      setTimeout(function () { try { connexionsIdentiques(); } catch (e2) { } }, 60);
    });
    return w;
  }
  function cxMenu(w, open) {
    w.classList.toggle('open', open); w.querySelector('.hmx-cxpb').setAttribute('aria-expanded', open ? 'true' : 'false');
    var vl = document.getElementById('hmx-cxveil');
    if (open) {
      cxPillSync(w);
      if (!vl) { vl = document.createElement('div'); vl.id = 'hmx-cxveil'; vl.addEventListener('click', function () { Array.prototype.forEach.call(document.querySelectorAll('.hmx-cxpill.open'), function (x) { cxMenu(x, false); }); }); document.body.appendChild(vl); }
      var vh0 = w.closest('#creator-gate') || document.body; if (vl.parentNode !== vh0) vh0.appendChild(vl); /* même couche que la page affichée */
      vl.classList.add('on');
    } else if (vl && !document.querySelector('.hmx-cxpill.open')) vl.classList.remove('on');
  }
  function cxPillSync(w) {
    var se = w.__sel && w.__sel(); if (!se || !se.options) return;
    var F = /^fr/i.test(se.value || ''), cur = se.options[se.selectedIndex] || se.options[0];
    var code = cur ? String(cur.value || cur.text).slice(0, 2).toUpperCase() : '';
    cxTxt(w.querySelector('.hmx-cxpb b'), code);
    var mn = w.querySelector('.hmx-cxmenu');
    var sig = (F ? 'fr' : 'en') + '|' + se.value + '|' + Array.prototype.map.call(se.options, function (o) { return o.value + '=' + o.text; }).join('|');
    if (mn.getAttribute('data-sig') !== sig) {
      mn.setAttribute('data-sig', sig);
      var opts = Array.prototype.slice.call(se.options);
      if (on('connexionSecurite')) { var rk = function (o) { return /^en/i.test(o.value) ? 0 : /^fr/i.test(o.value) ? 1 : 2; }; opts = opts.map(function (o, i) { return [o, i]; }).sort(function (a, b) { return (rk(a[0]) - rk(b[0])) || (a[1] - b[1]); }).map(function (x) { return x[0]; }); } /* v81zv : English puis Français */
      mn.innerHTML = '<div class="t">' + (F ? 'Langue' : 'Language') + '</div>' + opts.map(function (o, i) {
        var on0 = o.value === se.value;
        return (i ? '<div class="sep"></div>' : '') + '<button type="button" role="menuitem" class="o' + (on0 ? ' sel' : '') + '" data-v="' + obEsc(o.value) + '"><span class="f">' + obEsc(String(o.value || o.text).slice(0, 2).toUpperCase()) + '</span><span class="n">' + obEsc(o.text) + '</span>' + (on0 ? '<span class="c">' + cxSvg('<polyline points="20 6 9 17 4 12"/>', 18) + '</span>' : '') + '</button>';
      }).join('');
    }
  }
  if (!window.__hmxCxEsc) { window.__hmxCxEsc = true; document.addEventListener('keydown', function (e) { if (e.key === 'Escape') Array.prototype.forEach.call(document.querySelectorAll('.hmx-cxpill.open'), function (x) { cxMenu(x, false); }); }); }
  function cxVitrineSel() { return document.getElementById('vitrine-lang-select') || document.querySelector('select.lang-select'); }
  /* maquette 47 : le cadenas bleu (emoji) devant « A word on security » est retiré de l'affichage — le texte reste */
  function cxNoEmoji(root) {
    if (!root) return;
    var re = /[\u2600-\u27BF\uFE0F]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]/g, tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(function (x) { if (re.test(x.nodeValue)) { re.lastIndex = 0; var t = x.nodeValue.replace(re, '').replace(/^\s+/, x.previousSibling ? ' ' : ''); if (t !== x.nodeValue) x.nodeValue = t; } re.lastIndex = 0; });
    Array.prototype.forEach.call(root.querySelectorAll('*'), function (e) { if (e.tagName === 'BR' || e.tagName === 'B' || e.tagName === 'STRONG') return; if (!e.textContent.trim() && !e.classList.contains('hmx-cxhid')) e.classList.add('hmx-cxhid'); });
  }
  /* v81zo (maquette 50) : langue lue sur le choix de langue de la page affichée (sinon la langue du site) */
  function cxFr() {
    try {
      var g0 = document.getElementById('creator-gate'), se = (g0 && g0.classList.contains('hmx-cxg')) ? document.getElementById('creator-lang-select') : cxVitrineSel();
      if (se && se.value) return /^fr/i.test(se.value);
    } catch (e) { }
    return (typeof fr === 'function') ? fr() : false;
  }
  function cxMemVis() { var sh0 = document.getElementById('member-shell'); return !!(on('connexionsIdentiques') && on('pagesReseau2') && sh0 && document.getElementById('member-login-id') && getComputedStyle(sh0).display !== 'none' && sh0.style.display !== 'none'); }
  /* v81zs (maquette 53) : une seule page « Connexion » — choix Membre | Créatrice dans l'en-tête fixe. Les deux pages d'origine restent : le choix ouvre l'une ou l'autre. Retour arrière : SW.connexionUnique.bloque = false */
  function cxTabs(host, active, F) {
    var tb = host.querySelector(':scope > .hmx-cxtabs');
    if (!tb) {
      tb = document.createElement('div'); tb.className = 'hmx-cxtabs'; tb.setAttribute('role', 'tablist');
      tb.innerHTML = '<button type="button" role="tab" data-t="m"></button><button type="button" role="tab" data-t="c"></button>';
      tb.addEventListener('click', function (e) {
        var b = e.target.closest('[data-t]'); if (!b || b.classList.contains('on')) return;
        e.stopPropagation();
        var g = document.getElementById('creator-gate'), sh = document.getElementById('member-shell');
        if (b.getAttribute('data-t') === 'm') {
          if (g) g.style.display = 'none';
          try { if (typeof openMemberModal === 'function') openMemberModal(); } catch (e1) { console.error('choix Membre', e1); }
        } else {
          if (sh) sh.style.display = 'none';
          try { var bc = document.getElementById('burger-creator-login'); if (bc && bc.onclick) bc.onclick(); } catch (e2) { console.error('choix Créatrice', e2); }
        }
      });
      host.appendChild(tb);
    }
    var bm = tb.querySelector('[data-t="m"]'), bc2 = tb.querySelector('[data-t="c"]');
    cxTxt(bm, F ? 'Membre' : 'Member'); cxTxt(bc2, F ? 'Créatrice' : 'Creator');
    bm.classList.toggle('on', active === 'm'); bc2.classList.toggle('on', active === 'c');
    bm.setAttribute('aria-selected', active === 'm' ? 'true' : 'false'); bc2.setAttribute('aria-selected', active === 'c' ? 'true' : 'false');
  }
  function connexionsIdentiques() {
    var o = on('connexionsIdentiques'); document.documentElement.classList.toggle('hmx-cx', o); document.documentElement.classList.toggle('hmx-ep', o && on('entetesIdentiques')); var CT = o && on('connexionUnique'); var PS = CT && on('pagesSeparees'); /* v81zu : pages séparées — textes EN + FR de v81zs gardés, choix Membre | Créatrice masqué */ document.documentElement.classList.toggle('hmx-ct', CT && !PS); document.documentElement.classList.toggle('hmx-ps', o && on('pagesSeparees'));
    var F = cxFr();
    var T = { back: F ? 'Retour au site' : 'Back to site', acc: F ? 'Compte' : 'Account', title: F ? 'Connexion' : 'Log in', cr: F ? 'Créatrice' : 'Creator', mb: F ? 'Membre' : 'Member', chip: F ? 'Compte 100 % gratuit — sans frais d’inscription' : '100% free account — no sign-up fees', em: 'Email', pw: F ? 'Mot de passe' : 'Password', note: F ? 'Conserve ton mot de passe dans un endroit sûr de ton téléphone pour le retrouver.' : 'Save your password somewhere safe on your phone so you can find it again.' };
    /* ---- Connexion créatrice (#creator-gate) ---- */
    var g = document.getElementById('creator-gate'), v = document.getElementById('creator-login-view');
    if (g && v && !g.__hmxCxObs && window.MutationObserver) { g.__hmxCxObs = true; var cxo = new MutationObserver(function () { try { connexionsIdentiques(); } catch (e) { } }); cxo.observe(g, { attributes: true, attributeFilter: ['style', 'class'] }); cxo.observe(v, { attributes: true, attributeFilter: ['style'] }); } /* la page s'affiche parfois sans autre changement : on la décore dès qu'elle apparaît */
    if (g && v) {
      var vis = o && g.style.display !== 'none' && getComputedStyle(g).display !== 'none' && v.style.display !== 'none';
      g.classList.toggle('hmx-cxg', !!vis);
      if (vis) {
        var top = v.querySelector(':scope > .hmx-cxtop');
        if (!top) {
          top = document.createElement('div'); top.className = 'hmx-cxtop';
          top.innerHTML = '<div class="hmx-cxhd"><button type="button" class="hmx-cxbk"><span class="b">' + Q1.back + '</span><span class="l"></span></button></div>';
          top.querySelector('.hmx-cxbk').onclick = function () { var x = document.getElementById('show-agency-gate'); if (x) x.click(); };
          top.appendChild(cxHero()); v.insertBefore(top, v.firstChild);
        }
        var hd = top.querySelector('.hmx-cxhd');
        var ab = document.getElementById('show-agency-gate');
        cxTxt(top.querySelector('.hmx-cxbk .l'), T.back); /* maquette 47 : même texte que la page membre */
        var ls = document.getElementById('creator-lang-select');
        if (ls) { var lw = ls; while (lw.parentNode && lw.parentNode !== v && lw.parentNode !== hd && !(lw.parentNode.classList && lw.parentNode.classList.contains('hmx-cxlang'))) lw = lw.parentNode; if (lw.parentNode === v) { if (lw === ls) { var lsp = document.createElement('span'); lsp.className = 'hmx-cxlang'; hd.appendChild(lsp); lsp.appendChild(ls); } else { lw.classList.add('hmx-cxlang'); hd.appendChild(lw); } } }
        if (ls) { var pl = hd.querySelector(':scope > .hmx-cxpill'); if (!pl) { pl = cxPill(function () { return document.getElementById('creator-lang-select'); }); hd.appendChild(pl); } cxPillSync(pl); }
        cxTxt(top.querySelector('.hmx-cxhero .eb'), T.acc); cxTxt(top.querySelector('.hmx-cxhero .h2'), (CT && !PS) ? T.title : T.cr); if (CT && !PS) cxTabs(top, 'c', F);
        var ch = v.querySelector(':scope > .hmx-cxchip'); if (!ch) { ch = cxChip(); top.insertAdjacentElement('afterend', ch); }
        cxTxt(ch.querySelector('span'), T.chip);
        var em = document.getElementById('creator-email'), pw = document.getElementById('creator-pass'), cd = v.querySelector(':scope > .hmx-cxcard');
        if (!cd && em && pw && em.parentNode === v) {
          var pww = pw; while (pww.parentNode && pww.parentNode !== v) pww = pww.parentNode;
          if (pww.parentNode === v) {
            cd = document.createElement('div'); cd.className = 'hmx-cxcard';
            cd.innerHTML = '<div class="hmx-cxlb" data-k="em"></div>'; v.insertBefore(cd, em); cd.appendChild(em);
            var l2 = document.createElement('div'); l2.className = 'hmx-cxlb'; l2.setAttribute('data-k', 'pw'); cd.appendChild(l2);
            pww.classList.add('hmx-cxpw'); cd.appendChild(pww);
            var nt = document.createElement('div'); nt.className = 'hmx-cxnote'; cd.appendChild(nt);
          }
        }
        if (cd) {
          cxTxt(cd.querySelector('[data-k="em"]'), T.em); cxTxt(cd.querySelector('[data-k="pw"]'), T.pw);
          var rem = document.getElementById('t-creator-pass-reminder'), rt = rem && rem.textContent.trim();
          cxTxt(cd.querySelector('.hmx-cxnote'), rt || T.note);
        }
        var sl = document.getElementById('t-creator-signup-link');
        if (sl && !sl.querySelector('.hmx-cxpre')) {
          var st = sl.textContent, qi = st.indexOf('?');
          if (qi > 0 && qi < st.length - 1) { var pre = document.createElement('span'); pre.className = 'hmx-cxpre'; pre.textContent = st.slice(0, qi + 1) + ' '; var lk = document.createElement('u'); lk.textContent = st.slice(qi + 1).trim(); sl.textContent = ''; sl.appendChild(pre); sl.appendChild(lk); }
        }
        if (CT) { /* v81zs : tous les textes de la page suivent la langue choisie (anglais + français) */
          cxTxt(document.getElementById('t-creator-enter'), F ? 'Entrer' : 'Enter');
          var ce = document.getElementById('creator-email'), cp = document.getElementById('creator-pass');
          if (ce && ce.placeholder !== 'Email') ce.placeholder = 'Email';
          var cpp = F ? 'Mot de passe' : 'Password'; if (cp && cp.placeholder !== cpp) cp.placeholder = cpp;
          cxTxt(document.getElementById('t-creator-forgot'), F ? 'Mot de passe ou pseudo oublié ?' : 'Forgot password or username?');
          var sl2 = document.getElementById('t-creator-signup-link'), pre2 = sl2 && sl2.querySelector('.hmx-cxpre'), lk2 = sl2 && sl2.querySelector('u');
          if (pre2 && lk2) { cxTxt(pre2, F ? 'Pas encore créatrice ? ' : 'Not a creator yet? '); cxTxt(lk2, F ? 'Postuler pour devenir modèle' : 'Apply to become a model'); }
        }
      }
    }
    /* ---- Connexion membre (#member-shell, page déjà au modèle v81zi) ---- */
    var sh = document.getElementById('member-shell'), isL = !!document.getElementById('member-login-id');
    var mvis = cxMemVis(), de = document.documentElement;
    if (mvis) { if (window.__hmxCxlT) { clearTimeout(window.__hmxCxlT); window.__hmxCxlT = null; } de.classList.add('hmx-cxl'); }
    else if (de.classList.contains('hmx-cxl') && !window.__hmxCxlT) { window.__hmxCxlT = setTimeout(function () { window.__hmxCxlT = null; if (!cxMemVis()) document.documentElement.classList.remove('hmx-cxl'); }, 350); } /* v81zo : pas de clignotement du haut quand la page membre se redessine */
    if (mvis) {
      var qm = document.getElementById('hmx-qm'), qh = qm && qm.querySelector(':scope > .hmx-qhd');
      if (qh) {
        var qhe = qh.querySelector('.hmx-qhero');
        if (qhe) { var t2 = qhe.querySelector('.hmx-cxh2'); if (!t2) { t2 = document.createElement('div'); t2.className = 'hmx-cxh2'; var q2 = qhe.querySelector('.hmx-qh2'); if (q2) q2.insertAdjacentElement('afterend', t2); } cxTxt(t2, (CT && !PS) ? T.title : T.mb); var e2 = qhe.querySelector('.hmx-cxeb'); if (!e2) { e2 = document.createElement('div'); e2.className = 'hmx-cxeb'; var q3 = qhe.querySelector('.hmx-qeb'); if (q3) q3.insertAdjacentElement('afterend', e2); } cxTxt(e2, T.acc); }
        var lp = qh.querySelector(':scope > .hmx-cxpill'); if (!lp && cxVitrineSel()) { lp = cxPill(cxVitrineSel); qh.appendChild(lp); }
        if (lp) cxPillSync(lp);
        if (CT) { if (!PS) cxTabs(qh, 'm', F); var mbg = document.querySelector('#member-modal-body .member-badge'); if (mbg && mbg.textContent.trim() !== T.chip) mbg.textContent = T.chip; }
        cxNoEmoji(document.querySelector('#member-modal-body .security-reminder-note'));
      }
    }
  }

  /* v81zv — pages Connexion Membre + Créatrice (maquette 58 validée) : bouton « Copy / Copier » dans chaque case, cadre « Par mesure de sécurité » en bas, menu des langues English puis Français. RÈGLE D'OR : champs, boutons et liens d'origine inchangés (rien supprimé). Retour arrière : SW.connexionSecurite.bloque = false */
  var CS_I = {
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function csCopy(txt, done) {
    var ok = function () { done(true); }, ko = function () {
      try { var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length); var r = document.execCommand('copy'); ta.remove(); done(!!r); } catch (e) { done(false); }
    };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ko); else ko(); } catch (e) { ko(); }
  }
  function csBtn(input, F) {
    var host = input.parentNode; if (!host) return;
    if (!(host.classList && host.classList.contains('hmx-cpw')) && host.querySelectorAll('input').length > 1) { csWrapId(input); host = input.parentNode; } /* la case n'a pas de cadre à elle : on lui en donne un */
    var b = host.querySelector(':scope > .hmx-cpb[data-for="' + input.id + '"]');
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'hmx-cpb'; b.setAttribute('data-for', input.id); b.tabIndex = -1;
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + CS_I.copy + '</svg><span></span>';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var inp = document.getElementById(b.getAttribute('data-for')), v = inp ? inp.value : '', fr0 = cxFr();
        if (!v) { if (inp) try { inp.focus(); } catch (e2) { } return; }
        csCopy(v, function (r) {
          b.classList.add('done'); b.querySelector('span').textContent = r ? (fr0 ? 'Copié !' : 'Copied!') : (fr0 ? 'Échec' : 'Failed');
          clearTimeout(b.__t); b.__t = setTimeout(function () { b.classList.remove('done'); b.querySelector('span').textContent = cxFr() ? 'Copier' : 'Copy'; }, 1600);
        });
      });
      host.appendChild(b);
    }
    var eye = Array.prototype.some.call(host.children, function (c) { return c !== b && c.tagName === 'BUTTON' && getComputedStyle(c).display !== 'none'; });
    b.classList.toggle('eye', eye); /* un œil à droite : le bouton Copier se place juste à sa gauche */
    if (!b.classList.contains('done')) cxTxt(b.querySelector('span'), F ? 'Copier' : 'Copy');
    var lbl = F ? 'Copier' : 'Copy'; if (b.getAttribute('aria-label') !== lbl) b.setAttribute('aria-label', lbl);
  }
  /* le champ identifiant n'a pas de cadre à lui : on l'entoure d'un cadre (le champ lui-même ne change pas) */
  function csWrapId(input) {
    var p = input.parentNode; if (!p) return;
    if (p.classList && p.classList.contains('hmx-cpw')) return;
    var w = document.createElement('span'); w.className = 'hmx-cpw'; p.insertBefore(w, input); w.appendChild(input);
  }
  function csSec(parent, F, ref) {
    var s = parent.querySelector(':scope > .hmx-csec');
    if (!s) { s = document.createElement('div'); s.className = 'hmx-csec'; s.innerHTML = '<span class="s"><svg viewBox="0 0 24 24" aria-hidden="true">' + CS_I.shield + '</svg></span><span><b></b><span class="p"></span></span>'; }
    if (ref) { if (ref.nextSibling !== s) parent.insertBefore(s, ref.nextSibling); } else if (s.parentNode !== parent) parent.appendChild(s);
    cxTxt(s.querySelector('b'), F ? 'Par mesure de sécurité' : 'For your security');
    cxTxt(s.querySelector('.p'), F ? 'Enregistre tes identifiants : copie-colle ton pseudo ou e-mail et ton mot de passe dans un endroit sûr de ton téléphone.' : 'Save your login details: copy and paste your username or email and your password somewhere safe on your phone.');
  }
  /* v81zw — nouvelle page de chargement (maquette 60 validée) : nouveau logo HoneymoonCherry + lumière qui fait le tour
     du cercle autour de la flèche ; barre, pourcentage et « Chargement / Loading » inchangés (couleurs inchangées).
     C'est le même écran de chargement partout sur le site (#hm-loader d'app.js) : seul le logo change ; l'ancien logo et
     sa lueur sont MASQUÉS, pas supprimés.
     + pas d'écran de chargement à l'ENTRÉE des pages de connexion Membre et Créatrice ;
     + à la SORTIE (« Retour au site ») : écran de chargement, puis le Menu s'ouvre.
     Retour arrière : SW.chargementHC.bloque = false */
  var LD_LOGO = '/logo-honeymooncherry-hc.webp?v=1';
  function ldDecor() {
    var ov = document.getElementById('hm-loader'); if (!ov) return;
    var lg = ov.querySelector('.hm-ld-logo'); if (!lg || lg.querySelector('.hmx-ldl')) return;
    var w = document.createElement('div'); w.className = 'hmx-ldl';
    var el = '';
    [['a', 22, '#8b3dff', '.35', 14], ['b', 11, '#b47cff', '.75', 12], ['c', 3, '#f1e4ff', '1', 10]].forEach(function (x) {
      el += '<ellipse class="hmx-ld-' + x[0] + '" cx="700.6" cy="202.3" rx="349" ry="71" pathLength="100" stroke="' + x[2] + '" stroke-opacity="' + x[3] + '" stroke-width="' + x[4] + '" stroke-dasharray="' + x[1] + ' ' + (100 - x[1]) + '"/>';
    });
    w.innerHTML = '<svg viewBox="0 0 1508 388" aria-hidden="true"><defs><filter id="hmx-ld-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<g transform="rotate(-26.33 700.6 202.3)" filter="url(#hmx-ld-gl)" fill="none" stroke-linecap="round">' + el + '</g></svg>' +
      '<img src="' + LD_LOGO + '" alt="HoneymoonCherry" width="1000" height="257" decoding="async">';
    lg.appendChild(w);
  }
  function chargementHC() {
    var o = on('chargementHC'); document.documentElement.classList.toggle('hmx-ld', o); if (!o) return;
    if (!window.__hmxLdObs) {
      window.__hmxLdObs = true;
      try { var pre = new Image(); pre.src = LD_LOGO; } catch (e) { }
      ldDecor();
      /* l'écran de chargement est créé par app.js au 1er chargement : on change son logo aussitôt */
      if (window.MutationObserver && !document.getElementById('hm-loader')) {
        var mo = new MutationObserver(function () { if (document.getElementById('hm-loader')) { ldDecor(); mo.disconnect(); } });
        mo.observe(document.body, { childList: true });
      }
      /* Entrée des pages de connexion : pas d'écran de chargement (seulement si personne n'est connecté) */
      var om = window.openMemberModal;
      if (typeof om === 'function' && !om.__hmxLd) {
        var w2 = function () {
          var u = null; try { u = (typeof memberAuth !== 'undefined' && memberAuth) ? memberAuth.currentUser : null; } catch (e) { }
          if (!on('chargementHC') || (u && !u.isAnonymous)) return om.apply(this, arguments);
          var q = window.hmQuiet; window.hmQuiet = true;
          try { return om.apply(this, arguments); } finally { window.hmQuiet = q; }
        };
        w2.__hmxLd = true;
        try { window.openMemberModal = w2; openMemberModal = w2; } catch (e) { }
      }
      /* Sortie des pages de connexion (« Retour au site ») : écran de chargement puis le Menu s'ouvre */
      document.addEventListener('click', function (e) {
        if (!on('chargementHC')) return;
        var t = e.target && e.target.closest && e.target.closest('#member-login-back, #show-agency-gate');
        if (!t) return;
        if (t.id === 'member-login-back' && !document.getElementById('member-login-id')) return;
        setTimeout(function () {
          var bp = document.getElementById('burger-panel');
          var isOpen = function () { var p = document.getElementById('burger-panel'); return !!(p && p.classList.contains('open')); };
          try { if (window.hmProgress && window.hmProgress.page) window.hmProgress.page(isOpen, { min: 600, max: 6000 }); } catch (e2) { console.error('chargement sortie connexion', e2); }
          setTimeout(function () {
            if (isOpen()) return;
            var mb = document.getElementById('burger-menu-btn'); if (mb) mb.click();
          }, 120);
        }, 0);
      }, true);
    }
    ldDecor();
  }

  /* v81zy — accueil (maquette 62 validée) : logo HoneymoonCherry dans l'en-tête à gauche ; « Cherry » en violet dans le grand titre
     et dans la pastille « Welcome, visitor, to HoneymoonCherry ». Rien d'autre ne change. Retour arrière : SW.cherryViolet.bloque = false */
  function cherryViolet() {
    var o = on('cherryViolet'); document.documentElement.classList.toggle('hmx-cv', o); if (!o) return;
    /* logo dans l'en-tête de l'accueil */
    var bar = document.querySelector('#vitrine-shell .topbar');
    if (bar && !bar.querySelector(':scope > .hmx-hlogo')) {
      var lg = document.createElement('span'); lg.className = 'hmx-hlogo';
      lg.innerHTML = '<img src="' + LD_LOGO + '" alt="HoneymoonCherry" width="1000" height="257" decoding="async">';
      bar.insertBefore(lg, bar.firstChild);
    }
    /* pastille de bienvenue : seul le mot « Cherry » passe en violet (réécrite par app.js quand la langue change) */
    var sp = document.querySelector('#hm-welcome-pill .hm-welcome-inner > span:not(.hm-welcome-ico)');
    if (sp && !sp.querySelector('.hmx-cherry')) {
      for (var i = 0; i < sp.childNodes.length; i++) {
        var n = sp.childNodes[i]; if (n.nodeType !== 3) continue;
        var k = n.nodeValue.indexOf('HoneymoonCherry'); if (k < 0) continue;
        var after = n.splitText(k + 'Honeymoon'.length), rest = after.splitText('Cherry'.length);
        var c = document.createElement('span'); c.className = 'hmx-cherry'; c.textContent = 'Cherry';
        sp.replaceChild(c, after); break;
      }
    }
    if (!window.__hmxCvT) window.__hmxCvT = setInterval(function () { try { if (on('cherryViolet') && document.getElementById('hm-welcome-pill') && !document.querySelector('#hm-welcome-pill .hmx-cherry')) cherryViolet(); } catch (e) { } }, 400);
  }

  /* v81zz — Feeds + Our creators (maquettes 63 et 64 validées) : vignettes +30 %, motifs façon WhatsApp (dessins fins), icônes dorées,
     « Profile coming soon », boutons transparents, page créatrice « Coming soon ». Anciennes vignettes : même place, rien supprimé.
     Retour arrière : SW.feedsDecor.bloque = false */
  var FD_D = {
    ig: '<rect x="-6" y="-6" width="12" height="12" rx="3.5"/><circle r="2.8"/><circle cx="3.6" cy="-3.6" r=".5"/>',
    tt: '<path d="M1-6v8.5a2.8 2.8 0 1 1-2.8-2.8"/><path d="M1-6q.8 3 4 3.3"/>',
    wa: '<path d="M0-6a6 6 0 0 1 5.2 9l1 3.2-3.3-1A6 6 0 1 1 0-6z"/><path d="M-2.2-2.2q0 3.4 4.4 4.4l1-1.2-1.6-.8-.6.6q-1.4-.6-2-2l.6-.6-.8-1.6z"/>',
    car: '<path d="M-7 2v-2l2-4h10l2 4v2z"/><circle cx="-4" cy="3" r="1.4"/><circle cx="4" cy="3" r="1.4"/><path d="M-4-1h8"/>',
    house: '<path d="M-6 0L0-6 6 0"/><path d="M-4.5-1.5V6h9v-7.5"/><rect x="-1.5" y="2" width="3" height="4"/>',
    light: '<rect x="-2.6" y="-7" width="5.2" height="12" rx="2"/><circle cy="-4" r="1.1"/><circle cy="-1" r="1.1"/><circle cy="2" r="1.1"/><path d="M0 5v3"/>',
    monkey: '<circle r="4.5"/><circle cx="-5.5" cy="-1" r="2"/><circle cx="5.5" cy="-1" r="2"/><ellipse cy="1.8" rx="2.8" ry="2"/><circle cx="-1.6" cy="-1.5" r=".5"/><circle cx="1.6" cy="-1.5" r=".5"/>',
    star: '<path d="M0-6l1.8 3.8 4.2.5-3.1 2.9.8 4.1L0 3.3l-3.7 2 .8-4.1-3.1-2.9 4.2-.5z"/>',
    heart: '<path d="M0 5l-5-5a3 3 0 0 1 5-3 3 3 0 0 1 5 3z"/>'
  };
  var FD_POS = [[12, 14, -15], [44, 10, 10], [76, 18, -5], [104, 8, 20], [24, 40, 8], [58, 36, -12], [92, 44, 14], [10, 68, 0], [42, 64, 18], [74, 70, -8], [106, 66, 6], [26, 94, -10], [60, 92, 12], [94, 98, -14], [12, 120, 6], [46, 122, -6], [80, 124, 10], [108, 128, -2]];
  var FD_BG = {};
  function fdBg(col) {
    if (FD_BG[col]) return FD_BG[col];
    var K = ['ig', 'car', 'tt', 'house', 'wa', 'star', 'light', 'monkey', 'heart'], g = '';
    FD_POS.forEach(function (q, i) { g += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ') scale(.9)">' + FD_D[K[i % K.length]] + '</g>'; });
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" viewBox="0 0 120 140"><g fill="none" stroke="' + col + '" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round">' + g + '</g></svg>';
    return (FD_BG[col] = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
  }
  var FD_I = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
    cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>'
  };
  /* « See more » : la fiche de la créatrice (ses teasers) s'il y en a une, sinon la page « Coming soon » */
  function fdSeeMore() {
    var b = document.querySelector('#vitrine-grid-row1 > .model-card.hmx-ah-orig .vitrine-enter-btn');
    if (b) b.click(); else fdComing();
  }
  function fdComing() {
    var F = fr(), p = document.getElementById('hmx-cs');
    if (!p) {
      p = document.createElement('div'); p.id = 'hmx-cs'; p.setAttribute('role', 'dialog');
      p.innerHTML = '<div class="in"><div class="bar"><button type="button" class="bk">' + FD_I.back + '</button><b></b></div>' +
        '<div class="hero"><div class="ring"><div>' + FD_I.user + '</div></div><span class="tag"></span></div>' +
        '<h2></h2><p></p><div class="stats"><div><b>—</b><span></span></div><div><b>—</b><span></span></div><div><b>—</b><span></span></div></div>' +
        '<button type="button" class="go"></button></div>';
      p.querySelector('.bk').onclick = function () { p.classList.remove('on'); document.documentElement.classList.remove('hmx-cs-on'); };
      p.querySelector('.go').onclick = function () { p.classList.remove('on'); document.documentElement.classList.remove('hmx-cs-on'); var j = document.getElementById('vitrine-hero-cta'); if (j) j.click(); };
      document.body.appendChild(p);
    }
    p.querySelector('.hero').style.backgroundImage = fdBg('rgba(243,220,160,.2)') + ',linear-gradient(170deg,#4a1d55,#2a1036 60%,#1d0b24)';
    p.querySelector('.bar b').textContent = F ? 'Retour' : 'Back';
    p.querySelector('.tag').textContent = F ? 'PAGE CRÉATRICE · BIENTÔT' : 'CREATOR PAGE · COMING SOON';
    p.querySelector('h2').textContent = F ? 'Une nouvelle créatrice arrive' : 'A new creator is on the way';
    p.querySelector('p').textContent = F ? 'Ce profil est en préparation. Suis HoneymoonCherry pour découvrir en premier ses feeds, ses photos et ses news.' : 'This profile is being prepared. Follow HoneymoonCherry to be the first to discover her feeds, photos and news.';
    var L = F ? ['Publications', 'Abonnés', 'J’aime'] : ['Posts', 'Followers', 'Likes'];
    Array.prototype.forEach.call(p.querySelectorAll('.stats span'), function (s, i) { s.textContent = L[i]; });
    p.querySelector('.go').textContent = (F ? 'Rejoindre HoneymoonCherry' : 'Join HoneymoonCherry') + ' ›';
    p.scrollTop = 0; p.classList.add('on'); document.documentElement.classList.add('hmx-cs-on');
  }
  function feedsDecor() {
    var o = on('feedsDecor'); document.documentElement.classList.toggle('hmx-fd', o); if (!o) return;
    var F = fr();
    /* titre de la rangée : « Feeds » */
    var tt = document.querySelector('#vitrine-teaser-section .hm-reels-title');
    if (tt) { var tn = tt.lastChild; if (tn && tn.nodeType === 3 && tn.nodeValue !== 'Feeds') tn.nodeValue = 'Feeds'; }
    var h2 = document.querySelector('#vitrine-teaser-section .creator-carousel-title');
    if (h2) { var s2 = h2.querySelector('.hmx-fd-sub'); if (!s2) { s2 = document.createElement('span'); s2.className = 'hmx-fd-sub'; h2.appendChild(s2); } cxTxt(s2, F ? 'Fil d’actualité · Cherry Teasers' : 'News feed · Cherry Teasers'); }
    /* motifs de fond (une seule fois par vignette) */
    Array.prototype.forEach.call(document.querySelectorAll('.hmx-fd-pc:not([data-bg]),.hmx-fd-tp:not([data-bg]),.hmx-fd-np:not([data-bg])'), function (el) {
      el.setAttribute('data-bg', '1');
      var pink = el.classList.contains('hmx-fd-pc');
      el.style.backgroundImage = fdBg(pink ? 'rgba(255,190,230,.24)' : 'rgba(243,220,160,.2)') + ',' + (pink ? 'linear-gradient(170deg,#6b2a6e,#3a1340 55%,#24102a)' : 'linear-gradient(170deg,#3b1a4a,#2a1036 55%,#1d0b24)');
    });
  }

  function connexionSecurite() {
    var o = on('connexionSecurite') && on('connexionsIdentiques'); document.documentElement.classList.toggle('hmx-cs', o); if (!o) return;
    var F = cxFr();
    /* Créatrice */
    var g = document.getElementById('creator-gate'), v = document.getElementById('creator-login-view');
    if (g && v && g.classList.contains('hmx-cxg')) {
      var em = document.getElementById('creator-email'), pw = document.getElementById('creator-pass');
      if (em) { csWrapId(em); csBtn(em, F); }
      if (pw) csBtn(pw, F);
      csSec(v, F, document.getElementById('show-creator-signup'));
    }
    /* Membre */
    var mb = document.getElementById('member-modal-body'), mi = document.getElementById('member-login-id'), mp = document.getElementById('member-login-pass');
    if (mb && mi && mp) {
      csWrapId(mi); csBtn(mi, F); csBtn(mp, F);
      csSec(mb, F, mb.querySelector('.member-switch-row'));
    }
  }

  function pagesQ1() {
    var o = on('pagesReseau1'); document.documentElement.classList.toggle('hmx-q1', o); if (!o) return;
    var F = (typeof fr === 'function') ? fr() : false, INFO = F ? 'Informations' : 'Information';
    var GOLD = 'linear-gradient(145deg,#f6e0a4,#d49a3c 55%,#b8742a)', DKP = 'linear-gradient(145deg,#1d0b24,#08020b)', RED = 'linear-gradient(145deg,#ff5a6a,#c01f3d)';
    ['faq-back-btn', 'apply-back-btn', 'legal-back-btn'].forEach(function (id) {
      var b = document.getElementById(id); if (!b || b.querySelector('.hmx-bk')) return;
      var n = b.firstChild; if (n && n.nodeType === 3) n.textContent = n.textContent.replace(/^\s*\u2190\s*/, '');
      var t = document.createElement('span'); t.className = 'hmx-bk'; t.innerHTML = Q1.back; b.insertBefore(t, b.firstChild);
    });
    /* FAQ */
    var ft = document.getElementById('t-faq-title');
    if (ft) q1hero(document.getElementById('faq-modal'), 'faq', ft.textContent, 'comment', RED, '#fff', INFO);
    /* Règles du site (la fenêtre légale est partagée : on ne touche que celle des règles, repérée par son bouton « cadre légal ») */
    var lm = document.getElementById('legal-modal'), fb = document.getElementById('legal-framework-btn');
    if (lm) lm.classList.toggle('hmx-qr', !!fb);
    if (lm && fb) {
      var lt = document.getElementById('legal-modal-title');
      if (lt) q1hero(lm, 'rules', lt.textContent, 'file', DKP, '#f3dca0', INFO);
      var lb = document.getElementById('legal-modal-body');
      if (lb && lb.children.length === 0 && lb.textContent.trim()) {
        var lines = lb.textContent.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), out = document.createDocumentFragment(), bi = 0, first = true;
        var IC = [['alert', GOLD, '#2a1a0c'], ['shield', DKP, '#f26cba'], ['x', RED, '#fff'], ['lock', DKP, '#f3dca0']];
        var isItem = function (x) { return /^[\u2022\-\u2013]\s*/.test(x) || /^\d+[.)]\s/.test(x); };
        lines.forEach(function (ln, i) {
          var el, m;
          if (/^[\u2022\-\u2013]\s*/.test(ln)) {
            var d = IC[bi++ % 4]; el = document.createElement('div'); el.className = 'hmx-rc';
            var tt = document.createElement('span'); tt.className = 'hmx-rt'; tt.style.cssText = 'background:' + d[1] + ';color:' + d[2]; tt.innerHTML = q1svg(d[0]);
            var p = document.createElement('p'); p.textContent = ln.replace(/^[\u2022\-\u2013]\s*/, ''); el.appendChild(tt); el.appendChild(p);
          } else if ((m = ln.match(/^(\d+)[.)]\s+(.*)$/))) {
            el = document.createElement('div'); el.className = 'hmx-rc';
            var t2 = document.createElement('span'); t2.className = 'hmx-rt'; t2.style.cssText = 'background:' + GOLD + ';color:#2a1a0c'; t2.textContent = m[1];
            var p2 = document.createElement('p'); p2.textContent = m[2]; el.appendChild(t2); el.appendChild(p2);
          } else {
            el = document.createElement('div');
            if (lines[i + 1] && isItem(lines[i + 1])) el.className = 'hmx-rh'; else el.className = 'hmx-rp' + (first ? ' v' : '');
            el.textContent = ln;
          }
          first = false; out.appendChild(el);
        });
        lb.textContent = ''; lb.appendChild(out);
      }
      if (!fb.querySelector('.hmx-st')) {
        var txt = fb.textContent.replace(/^\s*\u2696\uFE0F?\s*/, '');
        fb.innerHTML = '<span class="hmx-st">' + q1svg('scale') + '</span><span></span><span class="hmx-cv">' + Q1.chev + '</span>';
        fb.children[1].textContent = txt;
      }
    }
    /* Cadre légal (page plein écran) */
    var fb = document.getElementById('legal-framework-btn'), lbd = document.getElementById('legal-modal-body');
    if (fb && lbd && fb.parentNode !== lbd) lbd.appendChild(fb);
    var lp = document.getElementById('hm-legal-page');
    if (lp) {
      var cl = document.getElementById('hm-legal-page-close'), hd2 = cl && cl.parentNode;
      if (cl && !cl.querySelector('.hmx-bk')) {
        var n2 = cl.querySelector('svg'); if (n2) n2.remove();
        var t3 = document.createElement('span'); t3.className = 'hmx-bk'; t3.innerHTML = Q1.back; cl.insertBefore(t3, cl.firstChild);
      }
      var h2 = lp.querySelector('.hm-legal h2');
      if (hd2 && h2) {
        if (!hd2.querySelector('.hmx-qhero')) {
        var ho = document.createElement('div'); ho.className = 'hmx-qhero'; ho.setAttribute('data-k', 'legal');
        ho.innerHTML = '<div class="hmx-qav"><i style="background:' + DKP + ';color:#f3dca0">' + q1svg('scale') + '</i></div><div><div class="hmx-qeb"></div><div class="hmx-qh2"></div></div>';
        ho.querySelector('.hmx-qeb').textContent = INFO; ho.querySelector('.hmx-qh2').textContent = h2.textContent;
        hd2.appendChild(ho);
        }
      }
    }
    /* Postuler */
    var ab = document.getElementById('apply-modal-body');
    if (ab) {
      var h3 = ab.querySelector(':scope > h3');
      if (h3 || document.querySelector('#apply-modal .hmx-qhd')) q1hero(document.getElementById('apply-modal'), 'apply', h3 ? h3.textContent : '', 'userplus', DKP, '#f26cba', 'HoneymoonCherry');
      if (!ab.querySelector('.hmx-qfc')) {
        var f0 = ab.querySelector(':scope > label'), f1 = document.getElementById('apply-social');
        if (f0 && f1 && f1.parentNode === ab) {
          var w = document.createElement('div'); w.className = 'hmx-qfc'; ab.insertBefore(w, f0);
          var cur = f0, stop = f1.nextSibling;
          while (cur && cur !== stop) { var nx = cur.nextSibling; w.appendChild(cur); cur = nx; }
        }
      }
    }
  }

  function barreFixe() {
    var on1 = on('enteteFixe'); document.documentElement.classList.toggle('hmx-cb-on', on1);
    var tb = document.querySelector('#my-profile-shell > .topbar'), bar = tb && tb.querySelector(':scope > .hmx-cb');
    if (!on1) { if (bar) bar.hidden = true; return; }
    var sh = document.getElementById('my-profile-shell'), body = document.getElementById('my-profile-body');
    if (!tb || !sh || !body || sh.style.display === 'none') return;
    var m = dfFindM(); if (!m) return;
    var fr = LANG_FR();
    body.querySelectorAll('.popularity-hero .tiktok-stat').forEach(function (x, i) { if (i < 3) { var a = x.querySelector('.tiktok-stat-num'), b = x.querySelector('.tiktok-stat-label'); if (a) cbNums[i] = a.textContent.trim(); if (b) cbLbls[i] = b.textContent.trim(); } });
    var cover = m.photo && !/^\s*$/.test(m.photo) ? m.photo : '', covVid = m.photoType === 'video' || (cover && /\.(mp4|webm|mov)(\?|#|$)/i.test(cover));
    var k = [fr ? 'fr' : 'en', cover, cbNums.join(','), cbLbls.join(',')].join('|');
    if (!bar) { bar = document.createElement('div'); bar.className = 'hmx-cb'; bar.hidden = true; tb.appendChild(bar); }
    if (bar.getAttribute('data-k') !== k) {
      bar.setAttribute('data-k', k);
      bar.innerHTML = '<div class="a">' + (cover ? (covVid ? '<video src="' + esc(cover) + '#t=0.1" muted playsinline preload="metadata"></video>' : '<img src="' + esc(cover) + '" alt="">') : AS_I.user) + '</div><div class="s">' + [0, 1, 2].map(function (i) { return '<div><b>' + esc(cbNums[i]) + '</b><span>' + esc(cbLbls[i]) + '</span></div>'; }).join('') + '</div>';
    }
    /* v81 : la barre est visible sur TOUTES les pages, Accueil comprise (haut fixe validé par Prince) */
    if (cbShow !== true || bar.hidden) {
      cbShow = true; bar.hidden = false;
    }
    if (bar.getAttribute('data-h') !== String(tb.offsetHeight)) {
      bar.setAttribute('data-h', String(tb.offsetHeight));
      try { if (typeof updateTopbarHeight === 'function') { updateTopbarHeight(); setTimeout(updateTopbarHeight, 60); } } catch (e) {}
    }
  }

  function dashTiles() {
    var on1 = on('dashTiles'); document.documentElement.classList.toggle('hmx-dh', on1);
    if (!on1) return;
    var e = document.getElementById('my-edit-btn'); if (!e) return;
    var mA = on('menuAllege'); /* v74 : tiroir allégé */
    var fr = LANG_FR(), k = (fr ? 'fr' : 'en') + (on('telegramSub') ? 't' : '') + (mA ? 'A' : '');
    var row = e.parentElement.querySelector(':scope > .hmx-dh-row');
    if (!row) { row = document.createElement('div'); row.className = 'hmx-dh-row'; e.before(row); }
    var dr = e.parentElement.querySelector(':scope > .hmx-dh-dr');
    if (row.getAttribute('data-k') !== k) {
      var open = !!(dr && dr.classList.contains('open'));
      row.setAttribute('data-k', k);
      var subLbl = on('telegramSub') ? (fr ? 'Mon abonnement Telegram' : 'My Telegram subscription') : (fr ? 'Offre d’abonnement' : 'Subscription offer');
      row.innerHTML = '<button type="button" class="hmx-dh-t" data-go="edit">' + DH_I.edit + '<span>' + (fr ? 'Modifier mes infos' : 'Edit my info') + '</span></button>' +
        '<button type="button" class="hmx-dh-t" data-go="sub">' + DH_I.sub + '<span>' + subLbl + '</span></button>' +
        '<button type="button" class="hmx-dh-t more' + (open ? ' on' : '') + '" data-go="more"><i class="hmx-dh-ar"></i><span>' + (fr ? 'Plus' : 'More') + '</span></button>';
      row.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          var g = b.getAttribute('data-go');
          if (g === 'edit') { var x = document.getElementById('my-edit-btn'); if (x) x.click(); }
          else if (g === 'sub') { if (on('telegramSub')) tgDashOpen(); else { var y = document.getElementById('my-subscription-btn'); if (y) y.click(); } }
          else { var d = e.parentElement.querySelector(':scope > .hmx-dh-dr'); if (!d) return; var o = !d.classList.contains('open'); d.classList.toggle('open', o); b.classList.toggle('on', o); }
        };
      });
      if (!dr) { dr = document.createElement('div'); }
      dr.className = 'hmcn-drawer hmx-dh-dr' + (open ? ' open' : '');
      var SOON = '<span class="hmx-ly-soon"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' + (fr ? 'À venir' : 'In the making') + '</span>';
      var IT = function (ic, t, d) { return '<div class="hmx-ly-it"><svg viewBox="0 0 24 24">' + ic + '</svg><div>' + t + '<small>' + d + '</small></div>' + SOON + '</div>'; };
      dr.innerHTML = '<div class="hmcn-dh"><img src="' + HELMET + '" alt=""><span class="hmcn-dt"><b>Crafted for our first members</b><i>HoneymoonCherry team</i></span><span class="hmcn-cnt">' + (mA ? 2 : 4) + '</span><span class="hmcn-chev"></span></div><div class="hmcn-db">' +
        IT('<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8"/>', fr ? 'Démarrer mon live' : 'Start my live', fr ? 'Passe en direct avec tes fans' : 'Go live with your fans') +
        IT('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', mA ? (fr ? 'Historique des cadeaux' : 'Gift history') : (fr ? 'Historique des tips' : 'Tip history'), mA ? (fr ? 'Tous les cadeaux que tu as reçus' : 'All the gifts you received') : (fr ? 'Tous les tips reçus' : 'All the tips you received')) +
        (mA ? '' : IT('<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 2.5-5 2.5-5 5a2.5 2.5 0 0 0 5 0M12 6v2M12 16v2"/>', 'Tokens · lives', fr ? 'Tes gains des lives et shows privés' : 'Your earnings from lives and private shows')) +
        (mA ? '' : IT('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', fr ? 'Contenus · ce mois' : 'Content · this month', fr ? 'Tes gains des contenus payants' : 'Your earnings from paid content')) + '</div>';
      dr.querySelector('.hmcn-dh').onclick = function () { dr.classList.remove('open'); var mb = row.querySelector('.more'); if (mb) mb.classList.remove('on'); };
    }
    if (row.nextElementSibling !== dr) row.after(dr);
  }

  /* v62 — Abonnement Telegram : la créatrice colle son lien, le bouton « Son abonnement » du profil y mène (fenêtre 18+).
     Sans lien : le bouton garde son ancien fonctionnement. Débloquer : SW.telegramSub.bloque = false. */
  var TG_SVG = '<svg viewBox="0 0 24 24"><path d="M21.5 3.5L2.8 10.7c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.5zM8.3 13.4l9.6-6c.5-.3.9-.1.5.2l-8 7.3-.3 3.4z"/></svg>';
  var TG_RE = /^https:\/\/(t\.me|telegram\.me)\/\S+$/i, tgCache = {}, tgPass = false;
  function tgClose() { var o = document.querySelector('.hmx-tg-ov'); if (o) o.remove(); }
  function tgDashOpen() {
    var id = dfMyId(); if (!id) return;
    var fr = LANG_FR(); tgClose();
    var o = document.createElement('div'); o.className = 'hmx-tg-ov';
    o.innerHTML = '<div class="hmx-tg-pop"><h3><i>' + TG_SVG + '</i>' + (fr ? 'Mon abonnement Telegram' : 'My Telegram subscription') + '</h3>' +
      '<p>' + (fr ? 'Ton contenu privé se vend sur ton canal Telegram : c’est Telegram qui encaisse et qui te paie. Colle ici ton lien : le bouton « Son abonnement » de ton profil y mènera directement.' : 'Your private content is sold on your Telegram channel: Telegram collects and pays you. Paste your link here: the “Her subscription” button on your profile will lead straight to it.') + '</p>' +
      '<label for="hmx-tg-in">' + (fr ? 'Ton lien d’invitation Telegram' : 'Your Telegram invite link') + '</label><input id="hmx-tg-in" type="url" inputmode="url" autocomplete="off" placeholder="https://t.me/+…"><div class="hmx-tg-msg"></div>' +
      '<ol><li>' + (fr ? 'Crée un canal privé sur Telegram.' : 'Create a private channel on Telegram.') + '</li><li>' + (fr ? 'Active l’abonnement payant (Telegram Stars).' : 'Turn on paid subscription (Telegram Stars).') + '</li><li>' + (fr ? 'Copie le lien d’invitation et colle-le ici.' : 'Copy the invite link and paste it here.') + '</li></ol>' +
      '<div class="hmx-tg-row"><button type="button" class="hmx-tg-gh" data-x>' + (fr ? 'Fermer' : 'Close') + '</button><button type="button" class="hmx-tg-pr" data-s>' + (fr ? 'Enregistrer' : 'Save') + '</button></div></div>';
    document.body.appendChild(o);
    var inp = o.querySelector('input'), msg = o.querySelector('.hmx-tg-msg');
    var okMsg = function () { msg.style.color = '#3ddc84'; msg.textContent = '✓ ' + (fr ? 'Lien connecté : ton bouton abonnement est actif.' : 'Link connected: your subscription button is live.'); };
    o.onclick = function (ev) { if (ev.target === o) tgClose(); };
    o.querySelector('[data-x]').onclick = tgClose;
    db.collection('profiles').doc(id).get().then(function (d) { var l = d && d.exists && d.data().telegramLink; if (l && !inp.value) { inp.value = l; okMsg(); } }).catch(function () {});
    o.querySelector('[data-s]').onclick = function () {
      var v = (inp.value || '').trim();
      if (v && !TG_RE.test(v)) { msg.style.color = '#ff8fb3'; msg.textContent = fr ? 'Ce lien ne ressemble pas à un lien Telegram (il doit commencer par https://t.me/).' : 'This doesn’t look like a Telegram link (it must start with https://t.me/).'; return; }
      db.collection('profiles').doc(id).set({ telegramLink: v }, { merge: true }).then(function () {
        tgCache[id] = v;
        if (v) okMsg(); else { msg.style.color = '#b9a9b4'; msg.textContent = fr ? 'Lien retiré.' : 'Link removed.'; }
      }).catch(function () { msg.style.color = '#ff8fb3'; msg.textContent = fr ? 'Une erreur est survenue, réessaie.' : 'Something went wrong, please try again.'; });
    };
  }
  function tgFanOpen(id, link) {
    var fr = LANG_FR(), m = (typeof roster !== 'undefined' && roster) ? roster.find(function (x) { return x && x.id === id; }) : null;
    var nm = esc((m && m.name) || (fr ? 'la créatrice' : 'the creator'));
    tgClose();
    var o = document.createElement('div'); o.className = 'hmx-tg-ov';
    o.innerHTML = '<div class="hmx-tg-pop"><h3><i>' + TG_SVG + '</i>' + (fr ? 'Son abonnement Telegram' : 'Her Telegram subscription') + '</h3><span class="hmx-tg-age">18+</span>' +
      '<p>' + (fr ? 'Tu vas rejoindre le canal privé de ' + nm + ' sur Telegram. L’abonnement se fait directement avec elle sur Telegram.' : 'You’re about to join ' + nm + '’s private channel on Telegram. You subscribe directly with her on Telegram.') + '</p>' +
      '<div class="hmx-tg-row col"><button type="button" class="hmx-tg-gh" data-x>' + (fr ? 'Annuler' : 'Cancel') + '</button><button type="button" class="hmx-tg-pr" data-go>' + (fr ? 'J’ai 18 ans · Ouvrir Telegram' : 'I’m 18+ · Open Telegram') + '</button></div></div>';
    document.body.appendChild(o);
    o.onclick = function (ev) { if (ev.target === o) tgClose(); };
    o.querySelector('[data-x]').onclick = tgClose;
    o.querySelector('[data-go]').onclick = function () { tgClose(); try { window.open(link, '_blank', 'noopener'); } catch (e) { location.href = link; } };
  }
  function tgWire() {
    if (window.__hmxTgWired) return; window.__hmxTgWired = 1;
    document.addEventListener('click', function (ev) {
      if (tgPass || !on('telegramSub')) return;
      var b = ev.target && ev.target.closest && ev.target.closest('.hmx-ly-act [data-go="sub"], #room-subscribe-btn');
      if (!b) return;
      var fav = document.querySelector('#vitrine-room-body .room-fav-btn'), id = fav && fav.getAttribute('data-id');
      if (!id) return;
      ev.preventDefault(); ev.stopPropagation();
      var fallback = function () { var o = document.getElementById('room-subscribe-btn'); if (!o) return; tgPass = true; try { o.click(); } finally { tgPass = false; } };
      var go = function (l) { if (l && TG_RE.test(l)) tgFanOpen(id, l); else fallback(); };
      if (id in tgCache) return go(tgCache[id]);
      db.collection('profiles').doc(id).get().then(function (d) { var l = (d && d.exists && d.data().telegramLink) || ''; tgCache[id] = l; go(l); }).catch(fallback);
    }, true);
  }

  /* v60 — Profil réorganisé (ordi + mobile).
     RÈGLE D'OR : changer uniquement ce qui est demandé, ne rien supprimer.
     Les anciens boutons restent dans la page (cachés) : les nouveaux boutons cliquent dessus.
     Débloquer : SW.profilLayout.bloque = false. */
  var LY_LK = '<span class="hmx-ly-lk"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>';
  var LY_I = {
    chat: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    live: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3"/><circle cx="7.5" cy="10" r="1.2" fill="currentColor"/></svg>',
    sub: '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    gallery: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>',
    chatTab: '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.6"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7-3.7"/></svg>',
    tipmenu: '<svg viewBox="0 0 24 24"><path d="M5 4h14v16l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 9h6M9 13h4"/></svg>',
    pvt: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>'
  };
  function profilLayout() {
    var on1 = on('profilLayout');
    document.documentElement.classList.toggle('hmx-ly', on1);
    if (!on1) return;
    var B = document.getElementById('vitrine-room-body'); if (!B) return;
    var fr = LANG_FR();
    var sup = B.querySelector(':scope > .room-support-block'), intro = B.querySelector(':scope > .room-intro-card');
    if (sup && intro && sup.nextElementSibling !== intro) sup.after(intro);
    var chat = B.querySelector(':scope > .room-chat-cta'), live = B.querySelector(':scope > #room-watch-live-btn'), sub = B.querySelector('#room-subscribe-btn');
    var liveLk = !!(live && live.classList.contains('hmcn-btn'));
    var key = (fr ? 'fr' : 'en') + (liveLk ? 'L' : '') + (chat ? 'c' : '') + (sub ? 's' : '') + (live ? 'v' : '');
    var act = B.querySelector(':scope > .hmx-ly-act');
    if (!act || act.getAttribute('data-k') !== key) {
      if (!act) act = document.createElement('div');
      act.className = 'hmx-ly-act'; act.setAttribute('data-k', key);
      var h = '';
      if (chat) h += '<button type="button" data-go="chat">' + LY_I.chat + (fr ? 'Viens lui parler' : 'Talk to her') + '</button>';
      if (sub) h += '<button type="button" data-go="sub">' + LY_I.sub + (fr ? 'Son abonnement' : 'Her subscription') + '</button>';
      act.innerHTML = h;
      act.style.gridTemplateColumns = 'repeat(' + Math.max(1, act.children.length) + ',1fr)';
      act.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          var g = b.getAttribute('data-go'), t = g === 'chat' ? B.querySelector(':scope > .room-chat-cta') : g === 'live' ? B.querySelector(':scope > #room-watch-live-btn') : B.querySelector('#room-subscribe-btn');
          if (t) t.click();
        };
      });
    }
    var anchor = intro || sup;
    if (anchor && anchor.nextElementSibling !== act) anchor.after(act);
    /* flèche « Plus » + tiroir des fonctions à venir (rien n'est supprimé) */
    var tabsEl = document.querySelector('#vitrine-room .room-tabs');
    if (tabsEl) {
      var mo = tabsEl.querySelector(':scope > .hmx-ly-more'), dr = document.querySelector('#vitrine-room-body > .hmx-ly-dr');
      var tB = on('termesB'); /* v72 : termes réseaux sociaux + sans casque */
      var nP = on('sansPayant'); /* v73 : photos / vidéos payantes retirées du tiroir */
      var dk = (fr ? 'fr' : 'en') + (tB ? 'B' : '') + (nP ? 'P' : '');
      if (!mo) {
        mo = document.createElement('button'); mo.type = 'button'; mo.className = 'hmx-ly-more';
        tabsEl.appendChild(mo);
        tabsEl.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.hmx-ly-more')) return; var d = document.querySelector('#vitrine-room-body > .hmx-ly-dr'); if (d) d.classList.remove('open'); mo.classList.remove('on'); });
        mo.onclick = function () { var d = document.querySelector('#vitrine-room-body > .hmx-ly-dr'); if (!d) return; var o = !d.classList.contains('open'); d.classList.toggle('open', o); mo.classList.toggle('on', o); };
      } else if (mo !== tabsEl.lastElementChild) tabsEl.appendChild(mo);
      if (mo.getAttribute('data-k') !== dk) { mo.setAttribute('data-k', dk); mo.innerHTML = '<i></i>' + (fr ? 'Plus' : 'More'); }
      if (!dr || dr.getAttribute('data-k') !== dk) {
        var wasOpen = !!(dr && dr.classList.contains('open'));
        if (!dr) { dr = document.createElement('div'); }
        dr.className = 'hmcn-drawer hmx-ly-dr' + (wasOpen ? ' open' : ''); dr.setAttribute('data-k', dk);
        var SOON = '<span class="hmx-ly-soon"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' + (fr ? 'À venir' : 'In the making') + '</span>';
        var IT = function (ic, t, d) { return '<div class="hmx-ly-it"><svg viewBox="0 0 24 24">' + ic + '</svg><div>' + t + '<small>' + d + '</small></div>' + SOON + '</div>'; };
        dr.innerHTML = '<div class="hmcn-dh">' + (tB ? '' : '<img src="' + HELMET + '" alt="">') + '<span class="hmcn-dt"><b>Crafted for our first members</b><i>HoneymoonCherry team</i></span><span class="hmcn-cnt">' + (nP ? 3 : 5) + '</span><span class="hmcn-chev"></span></div><div class="hmcn-db">' +
          IT('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', tB ? (fr ? 'Appel privé' : '1:1 call') : (fr ? 'Show privé' : 'Private show'), tB ? (fr ? 'Rien que vous deux, en face à face' : 'Just the two of you, face to face') : (fr ? 'Un tête-à-tête rien qu’à vous deux' : 'A one-on-one, just the two of you')) +
          IT('<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3"/>', tB ? (fr ? 'Son live' : 'Her live') : (fr ? 'Son live cam' : 'Her live cam'), tB ? (fr ? 'Rejoins son live' : 'Join her live') : (fr ? 'Retrouve-la en direct' : 'Join her live')) +
          (nP ? '' : IT('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>', tB ? (fr ? 'Catalogue exclusif' : 'Exclusive catalogue') : (fr ? 'Photos payantes' : 'Paid photos'), fr ? 'Ses photos exclusives' : 'Her exclusive photos')) +
          (nP ? '' : IT('<rect x="3" y="5" width="14" height="14" rx="3"/><path d="M17 10l4-2.5v9L17 14"/>', tB ? (fr ? 'Reels exclusifs' : 'Exclusive reels') : (fr ? 'Vidéos payantes' : 'Paid videos'), fr ? 'Ses vidéos exclusives' : 'Her exclusive videos')) +
          IT('<path d="M5 4h14v16l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 9h6M9 13h4"/>', tB ? (fr ? 'Soutiens-la' : 'Support her') : 'Tip Menu', tB ? (fr ? 'Gâte-la avec un cadeau' : 'Spoil her with a gift') : (fr ? 'Ses envies à la carte' : 'Her menu of treats')) + '</div>';
        dr.querySelector('.hmcn-dh').onclick = function () { dr.classList.remove('open'); mo.classList.remove('on'); };
      }
      if (tabsEl.nextElementSibling !== dr) tabsEl.after(dr);
    }
    /* menu : barre d'icônes */
    var LB = { profile: fr ? 'Profil' : 'Profile', gallery: fr ? 'Fil d’actu' : 'News feed', chat: fr ? 'Communauté' : 'Community', tipmenu: 'Tip Menu', pvt: fr ? 'Show privé' : 'Private show' };
    document.querySelectorAll('#vitrine-room .room-tabs .my-tab-btn').forEach(function (b) {
      var k = (b.id || '').replace('room-tab-btn-', ''); if (!LB[k]) return;
      var lk = b.classList.contains('hmcn-btn'), want = k + (fr ? 'fr' : 'en') + (lk ? 'L' : '');
      var sp = b.querySelector(':scope > .hmx-ly-t');
      if (sp && sp.getAttribute('data-k') === want) return;
      if (sp) sp.remove();
      sp = document.createElement('span'); sp.className = 'hmx-ly-t'; sp.setAttribute('data-k', want);
      sp.innerHTML = (lk ? LY_LK : '') + (k === 'chat' ? LY_I.chatTab : LY_I[k]) + LB[k];
      b.appendChild(sp);
    });
  }
  /* v59 — Fil d'actualité sur le profil (Galerie → Fil d'actualité).
     RÈGLE D'OR : changer uniquement ce qui est demandé, ne rien supprimer.
     L'ancienne galerie reste dans la page (masquée), rien n'est effacé.
     Débloquer : SW.filActu.bloque = false. */
  var FV_MAX_REELS = 15, FV_MAX_TEASERS = 15, fvTab = 't';
  var FV_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;vertical-align:-2px;margin-right:6px"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>';
  function fvMedia(u, vid) { u = esc(u || ''); return vid ? '<video src="' + u + '#t=0.1" muted playsinline preload="metadata"></video>' : '<img src="' + u + '" loading="lazy" decoding="async" alt="">'; }
  function fvIsVid(u) { return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u || ''); }
  function filActu() {
    var btn = document.getElementById('room-tab-btn-gallery');
    var pan = document.getElementById('room-tab-panel-gallery');
    if (!btn || !pan) return;
    if (!on('filActu')) { pan.classList.remove('hmx-fv-on'); return; }
    var fr = LANG_FR(), lbl = fr ? 'Fil d’actualité' : 'News feed';
    if (btn.getAttribute('data-hmx-fv') !== lbl) { btn.innerHTML = FV_ICO + lbl; btn.setAttribute('data-hmx-fv', lbl); }
    var fav = document.querySelector('#vitrine-room-body .room-fav-btn');
    var id = fav && fav.getAttribute('data-id'); if (!id || typeof roster === 'undefined' || !roster) return;
    var m = roster.find(function (x) { return x && x.id === id; }); if (!m) return;
    var st = (Array.isArray(m.stories) ? m.stories : []).filter(function (x) { return x && x.url; });
    var reels = st.slice(-FV_MAX_REELS);
    var tz = (Array.isArray(m.galleryVideos) ? m.galleryVideos : []).filter(function (x) { return x && x.url; }).slice(-FV_MAX_TEASERS).reverse();
    var ph = (Array.isArray(m.galleryPhotos) ? m.galleryPhotos : []).filter(function (x) { return x && x.url; }).slice().reverse();
    var key = [id, fr ? 'fr' : 'en', fvTab, reels.length, tz.length, ph.length].join('|');
    var box = pan.querySelector(':scope > .hmx-fv');
    if (box && box.getAttribute('data-k') === key) return;
    if (!box) { box = document.createElement('div'); box.className = 'hmx-fv'; pan.insertBefore(box, pan.firstChild); }
    box.setAttribute('data-k', key); pan.classList.add('hmx-fv-on');
    var off = st.length - reels.length, h = '';
    if (reels.length) {
      h += '<div class="hmx-fv-sec">Reels</div><div class="hmx-fv-reels">' + reels.map(function (r, i) {
        return '<button type="button" class="hmx-fv-reel" data-i="' + (off + i) + '"><i>' + fvMedia(r.url, fvIsVid(r.url) || !/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(r.url)) + '</i>Reel ' + (i + 1) + '</button>';
      }).join('') + '</div>';
    }
    var list = fvTab === 't' ? tz : ph, emp = fvTab === 't' ? (fr ? 'Ses teasers arrivent bientôt. Reste connecté ✨' : 'Her teasers are coming soon. Stay tuned ✨') : (fr ? 'Ses photos arrivent bientôt. Reste connecté ✨' : 'Her photos are coming soon. Stay tuned ✨');
    h += '<div class="hmx-fv-tabs"><button type="button" data-t="t" class="' + (fvTab === 't' ? 'on' : '') + '"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="14" height="14" rx="3"/><path d="M17 10l4-2.5v9L17 14"/></svg>Teasers</button>' +
      '<button type="button" data-t="p" class="' + (fvTab === 'p' ? 'on' : '') + '"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Catalogue</button></div>';
    h += '<div class="hmx-fv-grid ' + fvTab + '">' + (list.length ? list.map(function (x) {
      return '<button type="button" class="hmx-fv-cell" data-u="' + esc(x.url) + '" data-ty="' + (fvTab === 't' ? 'video' : 'image') + '">' + fvMedia(x.url, fvTab === 't') + (fvTab === 't' ? '<svg class="pl" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>' : '') + '</button>';
    }).join('') : (on('pubVide') ? hmxPhCells(fvTab) : '<p class="hmx-fv-empty">' + emp + '</p>')) + '</div>' + ((!list.length && on('pubVide')) ? '<p class="hmx-fv-empty hmx-fv-soon">' + emp + '</p>' : '');
    box.innerHTML = h;
    box.querySelectorAll('.hmx-fv-tabs button').forEach(function (b) { b.onclick = function () { fvTab = b.getAttribute('data-t'); box.removeAttribute('data-k'); filActu(); }; });
    box.querySelectorAll('.hmx-fv-reel').forEach(function (b) { b.onclick = function () { try { openStoryViewer(id, +b.getAttribute('data-i')); } catch (e) {} }; });
    box.querySelectorAll('.hmx-fv-cell').forEach(function (b) { b.onclick = function () { try { openLightbox(b.getAttribute('data-u'), b.getAttribute('data-ty')); } catch (e) {} }; });
  }
  /* v77 — profil public : teasers / catalogue vides = 3 rangées de 3 cases grises (interrupteur pubVide) */
  function hmxPhCells(tab) {
    var ic = tab === 't' ? '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>' : '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2.5"/><circle cx="12" cy="12.5" r="3.2"/></svg>', o = '';
    for (var i = 0; i < 9; i++) o += '<div class="hmx-fv-cell hmx-fv-ph" aria-hidden="true">' + ic + '</div>';
    return o;
  }
  /* v58 — profil : « Photo à venir » premium si pas de photo (même présentation que la vignette).
     Débloquer : SW.profilPhoto.bloque = false. */
  /* v69 — profil en cadre noir et or : « Photo à venir » en haut si pas de photo de présentation. Débloquer : SW.profilCadre.bloque = false */
  function pfFrame() {
    var onP = on('profilCadre'); document.documentElement.classList.toggle('hmx-pfc', onP); if (!onP) return;
    var pn = document.getElementById('room-tab-panel-profile'); if (!pn) return;
    var t = pn.querySelector('.bio-narrative-title'); if (!t) return;
    var real = pn.querySelector('.bio-narrative-cover:not(.hmx-pfc-ph)'), c = pn.querySelector('.bio-narrative-cover.hmx-pfc-ph');
    if (real) { if (c) c.remove(); return; }
    var fr = LANG_FR(), want = fr ? 'Photo \u00e0 venir' : 'Photo coming soon';
    if (c && c.getAttribute('data-l') === want) return;
    if (c) c.remove();
    c = document.createElement('div'); c.className = 'bio-narrative-cover hmx-pfc-ph'; c.setAttribute('data-l', want);
    var ph = document.createElement('div'); ph.className = 'hmx-vg-ph';
    ph.innerHTML = '<span class="hmx-tz-deco" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M60 14c6 10 4 22-4 34M60 14c10 4 22 12 26 30"/><circle cx="52" cy="72" r="20"/><circle cx="84" cy="62" r="17"/><path d="M60 14c-14-4-26 0-32 8 12 4 24 2 32-8z" class="lf"/></svg></span><span class="hmx-tz-spark s1"></span><span class="hmx-tz-spark s3"></span>' +
      '<span class="hmx-tz-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/></svg></span>' +
      '<em>' + (fr ? 'Bientôt en exclusivité' : 'Exclusive · coming soon') + '</em><b>' + want + '</b>';
    c.appendChild(ph); t.parentNode.insertBefore(c, t);
  }
  /* v71 — Profil façon Instagram (ordi + mobile).
     RÈGLE D'OR : changer uniquement ce qui est demandé, exactement comme demandé, ne rien supprimer.
     Les anciens éléments du profil (photo, nom, Suivre / J'aime, description, boutons dorés, texte « Profil de la créatrice »)
     restent dans la page, cachés : les nouveaux boutons cliquent dessus. Chiffres = vraies données uniquement.
     Option A : pas de liens réseaux sociaux sur le profil (« Où la retrouver » n'est pas repris).
     Débloquer : SW.profilInsta.bloque = false. */
  var IG = { id: '', bioOpen: false, abOpen: false, likes: {}, likesAt: {} };
  var IG_I = {
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z"/>',
    heart: '<path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.2 4.5 6.9 4.5c2 0 3.6 1.1 5.1 2.9 1.5-1.8 3.1-2.9 5.1-2.9 3.7 0 5.9 3.7 4.4 7.3C19.5 16.4 12 21 12 21z"/>',
    troph: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
    lounge: '<circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.6"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7-3.7"/>',
    reel: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l2.5 5.5M14 3l2.5 5.5"/><path d="M10.5 12.5v5l4.2-2.5z"/>',
    cat: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="M21 15.5l-5-5L5 21"/>',
    shield: '<path d="M12 3l7.5 3.2v5.3c0 4.7-3.2 8-7.5 9.5-4.3-1.5-7.5-4.8-7.5-9.5V6.2z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-.9 1.2-1.8-.5-1 .1-2.2 1.3-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8s-1.5-5-4.5-5a2 2 0 0 0 0 4H12zM12 8s1.5-5 4.5-5a2 2 0 0 1 0 4H12z"/>',
    world: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    rocket: '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a20 20 0 0 1 11-9c0 3-1 8-8 12z"/>',
    talk: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    cup: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flame: '<path d="M12 2s-6 6-6 12a6 6 0 0 0 12 0c0-2-1-3-1-3s-.5 2-2 2c-2 0-1.5-3-1.5-3s-1.5 1-1.5 3c-3-2-3-6 0-11z"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>'
  };
  function igSv(k, c) { return '<svg viewBox="0 0 24 24"' + (c ? ' class="' + c + '"' : '') + '>' + IG_I[k] + '</svg>'; }
  function igT(k, fb) { try { if (typeof t === 'function') { var v = t(k); if (v && v !== k) return v; } } catch (e) {} return fb; }
  function igEmpty(u) { u = String(u || '').trim(); return !u || u === 'undefined' || u === 'null' || u.indexOf('about:blank') === 0; }
  function igMedia(u, vid) { return vid || dfIsVid(u) ? '<video src="' + esc(u) + '#t=0.1" muted playsinline preload="metadata"></video>' : '<img src="' + esc(u) + '" alt="" decoding="async">'; }
  function igLikes(id) {
    var now = Date.now();
    if (IG.likesAt[id] && now - IG.likesAt[id] < 20000) return;
    IG.likesAt[id] = now;
    try { db.collection('profiles').doc(id).get().then(function (d) { var n = (d && d.exists && d.data().likesCount) || 0; IG.likes[id] = Math.max(0, n); }).catch(function () {}); } catch (e) {}
  }
  function igTags(s, sep) { return String(s || '').split(sep).map(function (x) { return x.trim(); }).filter(Boolean); }
  function igAbout(m, fr) {
    var bio = m.bio || {}, rows = [];
    var row = function (ic, k, v) { if (v) rows.push('<div class="hmx-ab-rw">' + igSv(ic) + '<div><div class="hmx-ab-k">' + esc(k) + '</div><div class="hmx-ab-v">' + v + '</div></div></div>'); };
    var tags = function (a) { return a.length ? '<div class="hmx-ab-tg">' + a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : ''; };
    var base = [];
    if (bio.age) base.push(bio.age + (fr ? ' ans' : ' y/o'));
    if (bio.origin || bio.nationality) base.push(bio.origin || bio.nationality);
    if (m.country) base.push(m.country);
    row('pin', fr ? 'Infos' : 'Basics', esc(base.join(' · ')));
    row('spark', fr ? 'Personnalité' : 'Personality', tags([].concat(igTags(bio.personality, ','), igTags(bio.bodyType, ','), igTags(bio.orientation, ','))));
    row('palette', fr ? 'Passions et univers' : 'Passions & universe', tags([].concat(igTags(bio.passions, ','), igTags(bio.hobbies, ','), igTags(bio.universe, ','))));
    row('gift', igT('bioNarrativeContentTitle', fr ? 'Ce qu’elle propose' : 'What she offers'), esc([m.contentType, m.platforms].filter(Boolean).join(' · ')));
    row('flame', igT('bioNarrativeUniverseTitle', fr ? 'Son univers' : 'Her world'), esc([bio.fantasies, bio.fetish].filter(Boolean).join(' · ')));
    row('search', igT('bioNarrativeLookingForTitle', fr ? 'Ce qu’elle recherche' : 'What she’s looking for'), esc([bio.lookingFor, m.availability].filter(Boolean).join(' · ')));
    row('rocket', igT('bioNarrativeAmbitionsTitle', fr ? 'Ses ambitions' : 'Her ambitions'), esc(bio.ambitions || ''));
    row('talk', igT('bioNarrativeDiscussionStyleTitle', fr ? 'Ce qui l’enthousiasme dans une conversation' : 'What excites her in a conversation'), esc(bio.discussionStyle || ''));
    row('moon', igT('bioNarrativeDreamsTitle', fr ? 'Ses rêves' : 'Her dreams'), esc(bio.dreams || ''));
    row('alert', igT('bioNarrativeFearsTitle', fr ? 'Ses peurs' : 'Her fears'), esc(bio.fears || ''));
    row('cup', igT('bioNarrativeVictoriesTitle', fr ? 'Ses victoires' : 'Her victories'), esc(bio.victories || ''));
    row('target', igT('bioNarrativeChallengesTitle', fr ? 'Ses défis' : 'Her challenges'), esc(bio.challenges || ''));
    /* « Où la retrouver » (réseaux sociaux) non repris : option A, pas de liens réseaux sociaux sur le profil */
    try {
      var dp = bio.desirePercentages || {};
      if (typeof DESIRE_THEMES !== 'undefined') {
        var pc = DESIRE_THEMES.map(function (k) { var v = parseInt(dp[k], 10) || 0; return v ? '<div class="hmx-ab-pc"><span>' + esc(igT('desireTheme_' + k, k)) + '</span><b>' + v + '%</b></div>' : ''; }).join('');
        row('heart', igT('bioDesireProfileTitle', fr ? 'Ses envies' : 'Her desires'), pc);
      }
    } catch (e) {}
    return rows.join('');
  }
  function profilInsta() {
    var onI = on('profilInsta'); document.documentElement.classList.toggle('hmx-ig', onI); if (!onI) return;
    var B = document.getElementById('vitrine-room-body'); if (!B) return;
    var fav = B.querySelector('.room-fav-btn'), id = fav && fav.getAttribute('data-id');
    if (!id || typeof roster === 'undefined' || !roster) return;
    var m = roster.find(function (x) { return x && x.id === id; }); if (!m) return;
    if (IG.id !== id) { IG.id = id; IG.bioOpen = false; IG.abOpen = false; }
    var fr = LANG_FR(); igLikes(id);
    var st = (Array.isArray(m.stories) ? m.stories : []).filter(function (x) { return x && x.url; });
    var gp = (Array.isArray(m.galleryPhotos) ? m.galleryPhotos : []).filter(function (x) { return x && x.url; });
    var gv = (Array.isArray(m.galleryVideos) ? m.galleryVideos : []).filter(function (x) { return x && x.url; });
    var posts = st.length + gp.length + gv.length;
    var fb = B.querySelector('#room-follower-badge .follower-badge'), followers = fb ? (parseInt(fb.textContent, 10) || 0) : (m.followersCount || 0);
    var likes = IG.likes[id] || 0;
    var fo = B.querySelector('#room-follow-btn'), lk = B.querySelector('#room-like-btn');
    var foOn = !!(fo && fo.classList.contains('following')), foTx = (fo && fo.textContent.trim()) || (fr ? 'Suivre' : 'Follow');
    var lkOn = !!(lk && lk.classList.contains('following'));
    var sub = B.querySelector('#room-subscribe-btn'), chat = B.querySelector(':scope > .room-chat-cta');
    var intro = m.publicIntro || '', photo = igEmpty(m.photo) ? '' : m.photo;
    /* titre du haut : nom + badge vérifié (le titre « Profil » reste dans la page, caché) */
    var hdr = document.querySelector('#vitrine-room .fullpage-header');
    if (hdr) {
      var tt = hdr.querySelector('.hmx-ig-tt'), tk = id + (fr ? 'fr' : 'en') + (m.name || '') + (m.verified18 ? 'v' : '');
      if (!tt) { tt = document.createElement('div'); tt.className = 'hmx-ig-tt'; hdr.appendChild(tt); }
      if (tt.getAttribute('data-k') !== tk) { tt.setAttribute('data-k', tk); tt.innerHTML = '<span>' + esc(m.name || '') + '</span>' + (m.verified18 ? '<span class="hmx-ig-vf">' + igSv('shield') + (fr ? 'Vérifiée 18+' : 'Verified 18+') + '</span>' : ''); }
    }
    var key = [id, fr ? 'fr' : 'en', m.name, photo, intro, m.country, posts, followers, likes, foOn ? 1 : 0, foTx, lkOn ? 1 : 0, sub ? 1 : 0, chat ? 1 : 0, IG.bioOpen ? 1 : 0, on('salonFans') ? 1 : 0].join('|');
    var w = B.querySelector(':scope > .hmx-ig');
    if (!w || w.getAttribute('data-k') !== key) {
      if (!w) { w = document.createElement('div'); w.className = 'hmx-ig'; }
      if (B.firstElementChild !== w) B.insertBefore(w, B.firstChild);
      w.setAttribute('data-k', key);
      w.innerHTML = '<div class="hmx-ig-hd"><button type="button" class="hmx-ig-av" data-ig="av" aria-label="' + esc(m.name || '') + '"><i>' + (photo ? igMedia(photo, m.photoType === 'video') : esc(((m.name || '?').charAt(0) || '?').toUpperCase())) + '</i></button>' +
        '<div><div class="hmx-ig-nm"><span>' + esc(m.name || '') + '</span></div><div class="hmx-ig-st"><div>' + posts + '<span>' + (fr ? 'publications' : 'posts') + '</span></div><div>' + followers + '<span>' + (fr ? 'abonnés' : 'followers') + '</span></div><div>' + likes + '<span>' + (fr ? 'j’aime' : 'likes') + '</span></div></div></div></div>' +
        '<div class="hmx-ig-bio' + (IG.bioOpen ? ' open' : '') + '"><div class="hmx-ig-cat">' + (fr ? 'Créatrice' : 'Creator') + (m.country ? ' · ' + esc(m.country) : '') + '</div>' + (intro ? '<div class="hmx-ig-bt">' + esc(intro) + '</div><button type="button" class="hmx-ig-bm" data-ig="bm" hidden>' + (IG.bioOpen ? (fr ? 'moins' : 'less') : (fr ? 'plus' : 'more')) + '</button>' : '') + '</div>' +
        '<div class="hmx-ig-ch">' + (sub ? '<button type="button" class="gold" data-ig="sub">' + igSv('troph', 'ic') + (fr ? 'Son abonnement' : 'Her subscription') + '</button>' : '') + '<button type="button" data-ig="lounge">' + igSv('lounge', 'ic') + (fr ? 'Salon des fans' : 'Fan lounge') + '</button></div>' +
        '<div class="hmx-ig-bn"><button type="button" class="f' + (foOn ? ' on' : '') + '" data-ig="fo">' + esc(foTx) + '</button><button type="button" data-ig="chat">' + igSv('chat') + (fr ? 'Viens lui parler' : 'Talk to her') + '</button><button type="button" class="lk' + (lkOn ? ' on' : '') + '" data-ig="lk" aria-label="' + (fr ? 'J’aime' : 'Like') + '">' + igSv('heart') + '</button></div>' +
        '<div class="hmx-ig-hl"><button type="button" data-ig="reels"><i><b>' + igSv('reel') + '</b></i>Reels</button><button type="button" data-ig="cat"><i><b>' + igSv('cat') + '</b></i>Catalogue</button><button type="button" data-ig="lounge"><i><b>' + igSv('lounge') + '</b></i>' + (fr ? 'Salon' : 'Lounge') + '</button></div>';
      var nmEl = w.querySelector('.hmx-ig-nm'); if (fav && nmEl) nmEl.appendChild(fav); /* le cœur favori garde sa fonction, à côté du nom */
      var goTab = function (n) { var b = document.getElementById('room-tab-btn-' + n); if (b) { b.click(); var tb = document.querySelector('#vitrine-room .room-tabs'); if (tb) tb.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
      w.querySelectorAll('[data-ig]').forEach(function (b) {
        b.onclick = function () {
          var g = b.getAttribute('data-ig');
          if (g === 'av') { if (photo) { try { openLightbox(photo, m.photoType === 'video' || dfIsVid(photo) ? 'video' : 'image'); } catch (e) {} } }
          else if (g === 'bm') { IG.bioOpen = !IG.bioOpen; profilInsta(); }
          else if (g === 'sub') { var s0 = B.querySelector('#room-subscribe-btn'); if (s0) s0.click(); }
          else if (g === 'lounge') { if (on('salonFans')) lgOpen(id, false); else goTab('chat'); }
          else if (g === 'fo') { var f0 = B.querySelector('#room-follow-btn'); if (f0) f0.click(); }
          else if (g === 'chat') { var c0 = B.querySelector(':scope > .room-chat-cta'); if (c0) c0.click(); }
          else if (g === 'lk') { var l0 = B.querySelector('#room-like-btn'); if (l0) { l0.click(); IG.likesAt[id] = 0; setTimeout(function () { igLikes(id); }, 1500); } }
          else if (g === 'reels') { if (st.length) { try { openStoryViewer(id, 0); } catch (e) {} } else goTab('gallery'); }
          else if (g === 'cat') { try { fvTab = 'p'; var bx = document.querySelector('#room-tab-panel-gallery > .hmx-fv'); if (bx) bx.removeAttribute('data-k'); } catch (e) {} goTab('gallery'); }
        };
      });
      var bt = w.querySelector('.hmx-ig-bt'), bm = w.querySelector('.hmx-ig-bm');
      if (bt && bm) requestAnimationFrame(function () { bm.hidden = !(IG.bioOpen || bt.scrollHeight > bt.clientHeight + 2); });
    }
    /* onglet Profil : photo + cadre « À propos d'elle » de même taille, « Plus / Moins » */
    var pn = document.getElementById('room-tab-panel-profile'); if (!pn) return;
    var bp = igEmpty(m.bioCoverPhoto) ? '' : m.bioCoverPhoto;
    var rows = igAbout(m, fr);
    var ak = [id, fr ? 'fr' : 'en', bp, rows, IG.abOpen ? 1 : 0].join('|');
    var ab = pn.querySelector(':scope > .hmx-ab');
    if (ab && ab.getAttribute('data-k') === ak) return;
    if (!ab) { ab = document.createElement('div'); ab.className = 'hmx-ab'; pn.insertBefore(ab, pn.firstChild); }
    ab.setAttribute('data-k', ak); pn.classList.add('hmx-ab-on');
    ab.innerHTML = '<div class="hmx-ab-ph">' + (bp ? (m.bioCoverPhotoType === 'video' ? '<video src="' + esc(bp) + '" controls loop playsinline></video>' : '<img src="' + esc(bp) + '" alt="" loading="lazy" decoding="async">') : '<i>' + igSv('cam') + '</i><span>' + (fr ? 'Photo à venir' : 'Photo coming soon') + '</span>') + '</div>' +
      '<div class="hmx-ab-cd' + (IG.abOpen ? ' open' : '') + '"><h4>' + (fr ? 'À propos d’elle' : 'About her') + '</h4><div class="hmx-ab-cb">' + (rows || '<div class="hmx-ab-rw"><div><div class="hmx-ab-v">' + (fr ? 'Elle complète son profil très bientôt ✨' : 'She’s completing her profile very soon ✨') + '</div></div></div>') + '</div>' +
      '<div class="hmx-ab-mb"><button type="button">' + (IG.abOpen ? (fr ? 'Moins' : 'Less') + igSv('up') : (fr ? 'Plus' : 'More') + igSv('down')) + '</button></div></div>';
    var cd = ab.querySelector('.hmx-ab-cd'), cb = ab.querySelector('.hmx-ab-cb');
    ab.querySelector('.hmx-ab-mb button').onclick = function () { IG.abOpen = !IG.abOpen; ab.removeAttribute('data-k'); profilInsta(); if (!IG.abOpen) cd.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    requestAnimationFrame(function () { if (!IG.abOpen) cd.classList.toggle('ovf', cb.scrollHeight > cb.clientHeight + 2); });
  }

  /* v75 — Vignette de l'accueil façon publication Instagram (ordi + mobile).
     RÈGLE D'OR : changer uniquement ce qui est demandé, ne rien supprimer.
     Les vrais boutons (⋮ signaler, cœur favori, Enter) sont déplacés dans la nouvelle présentation : ils gardent leur fonction.
     Le nom et le pays d'origine restent dans la carte, cachés. Chiffres = vraies données uniquement.
     Débloquer : SW.vignettePost.bloque = false. */
  var VP_SH = '<svg viewBox="0 0 24 24"><path d="M12 3l7.5 3.2v5.3c0 4.7-3.2 8-7.5 9.5-4.3-1.5-7.5-4.8-7.5-9.5V6.2z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>';
  var VP_US = '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>';
  var VP_CH = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
  function vignettePost() {
    var onV = on('vignettePost'); document.documentElement.classList.toggle('hmx-vp-on', onV); if (!onV) return;
    if (typeof roster === 'undefined' || !roster) return;
    var fr = LANG_FR();
    document.querySelectorAll('#vitrine-grid-row1 .model-card.social-feed-card').forEach(function (card) {
      var fav = card.querySelector('.card-fav-btn'); if (!fav) return;
      var id = fav.getAttribute('data-id'), m = roster.find(function (x) { return x && x.id === id; }); if (!m) return;
      var ph = card.querySelector(':scope > .model-photo'), body = card.querySelector(':scope > .model-body'); if (!ph || !body) return;
      var st = ph.querySelector(':scope > .status'), stTx = st ? st.textContent.trim() : '', stOn = !!(st && st.querySelector('.led-green'));
      var photo = (m.photo && !/about:blank/.test(m.photo)) ? m.photo : '', intro = m.publicIntro || '', n = m.followersCount || 0;
      var k = [fr ? 'fr' : 'en', m.name, m.country, n, m.verified18 ? 1 : 0, stTx, stOn ? 1 : 0, photo, m.photoType, intro].join('|');
      if (card.getAttribute('data-vp') === k) return;
      card.setAttribute('data-vp', k); card.classList.add('hmx-vp');
      var rp = card.querySelector('.card-report-btn'), ent = card.querySelector('.vitrine-enter-btn'), tags = body.querySelector(':scope > .tags');
      /* en-tête */
      var hd = card.querySelector(':scope > .hmx-vp-hd'); if (!hd) { hd = document.createElement('div'); hd.className = 'hmx-vp-hd'; card.insertBefore(hd, card.firstChild); }
      var av = photo && m.photoType !== 'video' ? '<img src="' + esc(photo) + '" alt="" loading="lazy" decoding="async">' : esc(((m.name || '?').charAt(0) || '?').toUpperCase());
      hd.innerHTML = '<span class="hmx-vp-av"><i>' + av + '</i></span><div class="hmx-vp-nm"><b>' + esc(m.name || '') + '</b><span>' + esc(m.country || '—') + (m.verified18 ? '<em class="hmx-vp-vf">' + VP_SH + (fr ? 'Vérifiée 18+' : 'Verified 18+') + '</em>' : '') + '</span></div>' +
        (stTx ? '<span class="hmx-vp-st">' + esc(stTx) + '<i class="' + (stOn ? 'g' : 'r') + '"></i></span>' : '') + '<span class="hmx-vp-rp"></span>';
      if (rp) hd.querySelector('.hmx-vp-rp').appendChild(rp);
      /* barre dorée Enter (le vrai bouton) */
      if (ent) {
        if (!ent.getAttribute('data-vp-l')) ent.setAttribute('data-vp-l', ent.textContent.trim());
        ent.innerHTML = '<span>' + esc(ent.getAttribute('data-vp-l')) + '</span>' + VP_CH;
        if (ph.nextElementSibling !== ent) ph.after(ent);
      }
      /* actions + abonnés + description */
      var old = body.querySelector(':scope > .hmx-vp-x'); if (old) old.remove();
      var x = document.createElement('div'); x.className = 'hmx-vp-x';
      x.innerHTML = '<div class="hmx-vp-ac"><span class="hmx-vp-fv"></span><span class="hmx-vp-fl">' + VP_US + n + '</span></div>' +
        '<div class="hmx-vp-by">' + (fr ? 'Suivie par <b>' + n + ' abonné' + (n > 1 ? 's' : '') + '</b>' : 'Followed by <b>' + n + ' follower' + (n === 1 ? '' : 's') + '</b>') + '</div>' +
        (intro ? '<div class="hmx-vp-cp"><span class="t"><b>' + esc(m.name || '') + '</b> ' + esc(intro) + '</span><button type="button" class="hmx-vp-mo" hidden>' + (fr ? 'plus' : 'more') + '</button></div>' : '');
      x.querySelector('.hmx-vp-fv').appendChild(fav);
      if (tags) body.insertBefore(x, tags); else body.appendChild(x);
      var cp = x.querySelector('.hmx-vp-cp');
      if (cp) {
        var tt = cp.querySelector('.t'), mo = cp.querySelector('.hmx-vp-mo');
        mo.onclick = function (e) { e.stopPropagation(); var o = !cp.classList.contains('open'); cp.classList.toggle('open', o); mo.textContent = o ? (fr ? 'moins' : 'less') : (fr ? 'plus' : 'more'); };
        requestAnimationFrame(function () { mo.hidden = !(tt.scrollHeight > tt.clientHeight + 2); });
      }
    });
  }

  function pfCover() {
    if (!on('profilPhoto')) return;
    var c = document.querySelector('#vitrine-room-body .vitrine-cover'); if (!c) return;
    var md = c.querySelector(':scope > img, :scope > video');
    var src = md ? (md.getAttribute('src') || '').trim() : '';
    var empty = !src || src === 'undefined' || src === 'null' || src.indexOf('about:blank') === 0;
    var fr = LANG_FR(), want = fr ? 'Photo à venir' : 'Photo coming soon';
    var ph = c.querySelector(':scope > .hmx-vg-ph');
    if (!empty) { c.classList.remove('hmx-pf-empty'); if (ph) ph.remove(); return; }
    c.classList.add('hmx-pf-empty');
    if (ph && ph.getAttribute('data-l') === want) return;
    if (ph) ph.remove();
    ph = document.createElement('div'); ph.className = 'hmx-vg-ph'; ph.setAttribute('data-l', want);
    ph.innerHTML = '<span class="hmx-tz-deco" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M60 14c6 10 4 22-4 34M60 14c10 4 22 12 26 30"/><circle cx="52" cy="72" r="20"/><circle cx="84" cy="62" r="17"/><path d="M60 14c-14-4-26 0-32 8 12 4 24 2 32-8z" class="lf"/></svg></span><span class="hmx-tz-spark s1"></span><span class="hmx-tz-spark s3"></span>' +
      '<span class="hmx-tz-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/></svg></span>' +
      '<em>' + (fr ? 'Bientôt en exclusivité' : 'Exclusive · coming soon') + '</em><b>' + want + '</b>';
    c.appendChild(ph);
  }
  /* vignette sans photo : version premium « Photo à venir » */
  function rmVignettes() {
    if (!on('retirerPhoto')) return;
    var fr = LANG_FR();
    document.querySelectorAll('.empty-slot-photo').forEach(function (p) {
      var ph = p.querySelector(':scope > .hmx-vg-ph');
      var want = (fr ? 'Photo à venir' : 'Photo coming soon');
      if (ph && ph.getAttribute('data-l') === want) return;
      if (ph) ph.remove();
      p.classList.add('hmx-vg-empty');
      ph = document.createElement('div'); ph.className = 'hmx-vg-ph'; ph.setAttribute('data-l', want);
      ph.innerHTML = '<span class="hmx-tz-deco" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M60 14c6 10 4 22-4 34M60 14c10 4 22 12 26 30"/><circle cx="52" cy="72" r="20"/><circle cx="84" cy="62" r="17"/><path d="M60 14c-14-4-26 0-32 8 12 4 24 2 32-8z" class="lf"/></svg></span><span class="hmx-tz-spark s1"></span><span class="hmx-tz-spark s3"></span>' +
        '<span class="hmx-tz-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/></svg></span>' +
        '<em>' + (fr ? 'Bientôt en exclusivité' : 'Exclusive · coming soon') + '</em><b>' + want + '</b>';
      p.appendChild(ph);
    });
  }
  /* v54 — ÉTAPE 1 : TEASER PRINCIPAL SUR L'ACCUEIL (ordi + mobile).
     On garde la fonction d'origine (vrais teasers) et on ajoute seulement :
     - la case « Teaser à venir » pour chaque créatrice sans teaser ;
     - son nom au-dessus de la vidéo, le bouton « Suivre mon actualité ».
     Rien d'inventé : le nom affiché est celui de la créatrice (ou « Nom de la
     future créatrice » s'il n'est pas encore rempli).
     Débloquer : SW.teaserAccueil.bloque = false. */
  function tzWrap() {
    var orig = window.renderVitrineTeaserRow;
    if (typeof orig !== 'function' || orig.__hmx) return;
    var w = function () {
      var r = orig.apply(this, arguments);
      try { if (on('teaserAccueil')) tzDecorate(); } catch (e) {}
      return r;
    };
    w.__hmx = true; window.renderVitrineTeaserRow = w;
  }
  function tzName(m) { var n = m && String(m.name || '').trim(); return n || (LANG_FR() ? 'Nom de la future créatrice' : 'Future creator’s name'); }
  function tzDecorate() {
    var sec = document.getElementById('vitrine-teaser-section'), row = document.getElementById('vitrine-teaser-row');
    if (!sec || !row || typeof roster === 'undefined' || !roster) return;
    var fr = LANG_FR(), LIMIT = 3;
    var have = {}; row.querySelectorAll('.teaser-strip-card[data-id]').forEach(function (c) { have[c.getAttribute('data-id')] = 1; });
    var n = Object.keys(have).length;
    roster.filter(function (m) { return m && m.filled && !have[m.id]; }).forEach(function (m) {
      if (n >= LIMIT) return; n++;
      var it = document.createElement('div'); it.className = 'teaser-strip-item hmx-tz-empty-item';
      it.innerHTML = '<div class="teaser-strip-card hmx-tz-empty" data-id="' + esc(m.id) + '"><span class="hmx-tz-deco" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M60 14c6 10 4 22-4 34M60 14c10 4 22 12 26 30"/><circle cx="52" cy="72" r="20"/><circle cx="84" cy="62" r="17"/><path d="M60 14c-14-4-26 0-32 8 12 4 24 2 32-8z" class="lf"/></svg></span><span class="hmx-tz-spark s1"></span><span class="hmx-tz-spark s2"></span><span class="hmx-tz-spark s3"></span><div class="hmx-tz-ph"><span class="hmx-tz-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="3.5"/><path d="M17 10.2l3.6-2.3c.6-.4 1.4 0 1.4.8v6.6c0 .8-.8 1.2-1.4.8L17 13.8"/><path d="M8.6 9.6v4.8l4-2.4z" class="f"/></svg></span><em>' + (fr ? 'Bientôt en exclusivité' : 'Exclusive · coming soon') + '</em><b>' + (fr ? 'Teaser à venir' : 'Teaser coming soon') + '</b><small>' + (fr ? 'Sa première vidéo arrive bientôt' : 'Her first video is coming soon') + '</small></div><button type="button" class="teaser-strip-viewprofile" data-profile-id="' + esc(m.id) + '"></button></div>';
      row.appendChild(it);
    });
    if (!row.children.length) return;
    sec.style.display = 'block';
    row.querySelectorAll('.teaser-strip-item').forEach(function (it) {
      var card = it.querySelector('.teaser-strip-card'); if (!card) return;
      var id = card.getAttribute('data-id'), m = roster.find(function (x) { return x && x.id === id; }) || {};
      var hd = it.querySelector(':scope > .hmx-tz-name');
      if (!hd) { hd = document.createElement('div'); hd.className = 'hmx-tz-name'; it.insertBefore(hd, it.firstChild); }
      var av = (m.photo && m.photoType !== 'video') ? '<i style="background-image:url(\'' + esc(m.photo).replace(/'/g, '%27') + '\')"></i>' : '<i class="e"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg></i>';
      var want = av + '<span>' + esc(tzName(m)) + '</span>';
      if (hd.innerHTML !== want) hd.innerHTML = want;
      var bt = card.querySelector('.teaser-strip-viewprofile');
      if (bt) { var t = fr ? 'Suivre mon actualité ›' : 'Follow my news ›'; if (bt.textContent !== t) bt.textContent = t; }
      if (card.classList.contains('hmx-tz-empty') && !card.__hmx) {
        card.__hmx = true;
        card.addEventListener('click', function () { window.location.hash = 'vitrine/' + id; try { openVitrineRoom(id); } catch (e) {} });
      }
    });
  }
  /* v49 — INSCRIPTION RENFORCÉE (membre + modèle, ordi + mobile).
     RÈGLE D'OR : on AJOUTE des contrôles et des messages ; les formulaires,
     les règles existantes (12 caractères, minuscule, majuscule, chiffre,
     symbole) et la création du compte ne changent pas.
     Débloquer : SW.inscriptionRenforcee.bloque = false. */
  var SU_WEAK = ['password', 'motdepasse', 'azerty', 'qwerty', '123456', '12345', '1234', 'abcdef', 'honey', 'cherry', 'iloveyou', 'soleil', 'bonjour', '000000', '111111'];
  function suNorm(v) { return String(v || '').toLowerCase().replace(/[\s._-]+/g, ''); }
  var SU_TRASH = ['yopmail.com', 'yopmail.fr', 'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', '10minutemail.com', 'temp-mail.org', 'tempmail.com', 'tempmail.net', 'trashmail.com', 'getnada.com', 'maildrop.cc', 'dispostable.com', 'throwawaymail.com', 'fakeinbox.com', 'mohmal.com', 'emailondeck.com', 'mailnesia.com', 'jetable.org', 'mintemail.com', 'spamgourmet.com', 'tempail.com', 'moakt.com', 'burnermail.io', 'mail.tm', 'tmail.com'];
  var SU_TYPO = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.fr': 'gmail.com', 'gmail.con': 'gmail.com', 'gnail.com': 'gmail.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmai.fr': 'hotmail.fr', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'yahooo.com': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'iclod.com': 'icloud.com', 'icloud.con': 'icloud.com', 'orange.fe': 'orange.fr', 'wanado.fr': 'wanadoo.fr' };
  function suEmailCheck(v) {
    v = String(v || '').trim().toLowerCase();
    if (!/^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9_+-])?@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/.test(v) || v.indexOf('..') >= 0) return 'format';
    var d = v.split('@')[1];
    if (SU_TRASH.some(function (t) { return d === t || d.slice(-(t.length + 1)) === '.' + t; })) return 'jetable';
    if (SU_TYPO[d]) return 'typo:' + v.split('@')[0] + '@' + SU_TYPO[d];
    return 'ok';
  }
  function suModelTaken(name) {
    var n = suNorm(name); if (n.length < 3) return false;
    try { if (typeof roster !== 'undefined' && roster && roster.some) return roster.some(function (c) { return c && (suNorm(c.name) === n || suNorm(c.username) === n); }); } catch (e) {}
    return false;
  }
  function suPassProblems(pass, pseudo, email) {
    var p = String(pass || '').toLowerCase(), out = [];
    var ps = suNorm(pseudo), em = String(email || '').toLowerCase().split('@')[0].replace(/[._+-]/g, '');
    var pn = p.replace(/[._-]/g, '');
    if ((ps.length >= 3 && pn.indexOf(ps) >= 0) || (em.length >= 3 && pn.indexOf(em) >= 0)) out.push('mine');
    if (SU_WEAK.some(function (w) { return p.indexOf(w) >= 0; }) || /(.)\1\1/.test(p)) out.push('simple');
    return out;
  }
  function suScore(pass, probs) {
    var p = String(pass || ''); if (!p) return 0;
    var n = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(function (r) { return r.test(p); }).length;
    var sc = p.length >= 12 ? n : Math.min(n, 2);
    if (p.length >= 16 && n === 4) sc = 5;
    if (probs.length) sc = Math.min(sc, 1);
    return sc;   /* 0..5 */
  }
  function suLine(id, after) {
    var el = document.getElementById(id);
    if (!el && after) { el = document.createElement('div'); el.id = id; el.className = 'hmx-su-line'; after.insertAdjacentElement('afterend', el); }
    return el;
  }
  function suSet(el, kind, txt) { if (!el) return; if (el.getAttribute('data-k') !== kind || el.textContent !== txt) { el.setAttribute('data-k', kind); el.innerHTML = txt ? '<i></i>' + esc(txt) : ''; } }
  function suRefresh(form) {
    var fr = LANG_FR();
    var u = document.getElementById(form + '-su-username'), e = document.getElementById(form + '-su-email'), pw = document.getElementById(form + '-su-pass');
    if (!pw) return;
    /* pseudo */
    if (u) {
      var uv = u.value.trim(), ul = suLine('hmx-su-u-' + form, u);
      if (!uv) suSet(ul, '', '');
      else if (!/^[a-zA-Z0-9._-]{3,20}$/.test(uv)) suSet(ul, 'warn', fr ? '3 à 20 caractères : lettres, chiffres, point, tiret' : '3 to 20 characters: letters, numbers, dot, dash');
      else if (suModelTaken(uv) || suTaken[suNorm(uv)] === 1) suSet(ul, 'bad', fr ? 'Ce pseudo est déjà pris. Choisis-en un autre.' : 'This username is already taken. Pick another one.');
      else suSet(ul, 'ok', fr ? 'Pseudo valide — on vérifie qu’il est libre à la création' : 'Valid username — we check it’s free when you sign up');
    }
    /* e-mail : message d'erreur affiché juste sous la case */
    if (e) {
      var el2 = suLine('hmx-su-e-' + form, e), ev2 = e.value.trim().toLowerCase();
      var inBox = document.activeElement === e;   /* v50 : tant qu'on est dans la case, le robot ne dit rien */
      if (inBox && e.getAttribute('data-hmx-taken') !== ev2) suSet(el2, '', '');
      else if (e.getAttribute('data-hmx-taken') !== ev2 || !ev2) {
        var chk = suEmailCheck(ev2);   /* v49 — le robot reconnaît si c'est bien une adresse e-mail */
        if (!ev2) suSet(el2, '', '');
        else if (chk === 'format') suSet(el2, 'bad', fr ? 'Ce n’est pas une adresse e-mail valide (ex. : prenom@gmail.com)' : 'This is not a valid e-mail address (e.g. name@gmail.com)');
        else if (chk === 'jetable') suSet(el2, 'bad', fr ? 'Les adresses e-mail jetables ne sont pas acceptées.' : 'Disposable e-mail addresses are not accepted.');
        else if (chk.indexOf('typo:') === 0) suSet(el2, 'warn', (fr ? 'Tu voulais dire ' : 'Did you mean ') + chk.slice(5) + ' ?');
        else suSet(el2, 'ok', fr ? 'Adresse e-mail valide' : 'Valid e-mail address');
      }
    }
    /* mot de passe : jauge + 2 règles en plus */
    var rules = document.getElementById(form + '-su-pass-rules') || pw.closest('.member-pass-wrap') || pw;
    var box = document.getElementById('hmx-su-meter-' + form);
    if (!box) { box = document.createElement('div'); box.id = 'hmx-su-meter-' + form; box.className = 'hmx-su-meter'; box.innerHTML = '<div class="bar"><b></b><b></b><b></b><b></b><b></b></div><span class="lv"></span><ul><li data-r="mine"></li><li data-r="simple"></li></ul>'; rules.insertAdjacentElement('afterend', box); }
    var probs = suPassProblems(pw.value, u ? u.value : '', e ? e.value : '');
    var sc = suScore(pw.value, probs);
    box.setAttribute('data-s', String(sc));
    var LV = fr ? ['', 'Faible', 'Faible', 'Moyen', 'Fort', 'Très fort'] : ['', 'Weak', 'Weak', 'Medium', 'Strong', 'Very strong'];
    box.querySelector('.lv').textContent = pw.value ? ((fr ? 'Force : ' : 'Strength: ') + LV[sc]) : '';
    var li = box.querySelectorAll('li');
    li[0].className = !pw.value ? '' : (probs.indexOf('mine') >= 0 ? 'bad' : 'ok');
    li[0].textContent = fr ? 'ne contient pas ton pseudo ni ton e-mail' : 'doesn’t contain your username or e-mail';
    li[1].className = !pw.value ? '' : (probs.indexOf('simple') >= 0 ? 'bad' : 'ok');
    li[1].textContent = fr ? 'pas de suite trop simple (1234, azerty, password…)' : 'no easy pattern (1234, qwerty, password…)';
  }
  /* v50 — le pseudo est-il déjà utilisé ? (membres + modèles), vérifié en quittant la case */
  var suTaken = {};
  function suCheckRemote(name, done) {
    var n = suNorm(name), raw = String(name || '').trim().toLowerCase();
    if (n.length < 3 || suTaken[n] !== undefined) { done && done(); return; }
    var dbs = [];
    try { if (typeof memberDb !== 'undefined' && memberDb) dbs.push(memberDb); } catch (e) {}
    try { if (typeof db !== 'undefined' && db && dbs.indexOf(db) < 0) dbs.push(db); } catch (e) {}
    if (!dbs.length) { done && done(); return; }
    var d0 = dbs[0];
    d0.collection('usernames').doc(raw).get().then(function (snap) {
      if (snap && snap.exists) { suTaken[n] = 1; done && done(); return; }
      suTaken[n] = 0; done && done();   /* les noms des modèles sont comparés via la liste du site (roster) */
    }, function () { done && done(); });   /* lecture refusée → le contrôle du site à la création reste actif */
  }
  function suStageRefresh() {
    var inp = document.getElementById('creator-signup-sign-name'); if (!inp) return;
    var fr = LANG_FR(), v = inp.value.trim(), ln = suLine('hmx-su-stage', inp);
    if (!v) { suSet(ln, '', ''); return; }
    if (v.length < 3) { suSet(ln, 'warn', fr ? '3 caractères minimum' : '3 characters minimum'); return; }
    if (suModelTaken(v) || suTaken[suNorm(v)] === 1) { suSet(ln, 'bad', fr ? 'Ce nom est déjà utilisé par un membre ou une modèle. Choisis-en un autre.' : 'This name is already used by a member or a model. Pick another one.'); return; }
    if (document.activeElement === inp && suTaken[suNorm(v)] === undefined) { suSet(ln, '', ''); return; }
    suSet(ln, 'ok', fr ? 'Nom disponible' : 'Name available');
  }
  document.addEventListener('focusout', function (ev) {
    if (!on('inscriptionRenforcee') || !ev.target) return;
    var id = ev.target.id || '';
    if (id === 'member-su-username' || id === 'creator-signup-sign-name') suCheckRemote(ev.target.value, suTick);
    if (/-su-email$/.test(id)) setTimeout(suTick, 0);
  }, true);
  document.addEventListener('focusin', function (ev) { if (on('inscriptionRenforcee') && ev.target && /-su-email$/.test(ev.target.id || '')) setTimeout(suTick, 0); }, true);
  document.addEventListener('click', function (ev) {
    if (!on('inscriptionRenforcee')) return;
    var b = ev.target && ev.target.closest && ev.target.closest('#creator-signup-sign-confirm'); if (!b) return;
    var inp = document.getElementById('creator-signup-sign-name'); if (!inp) return;
    var v = inp.value.trim();
    if (v && (suModelTaken(v) || suTaken[suNorm(v)] === 1)) { ev.preventDefault(); ev.stopImmediatePropagation(); suStageRefresh(); inp.focus(); }
  }, true);
  /* blocage avant création du compte */
  document.addEventListener('click', function (ev) {
    if (!on('inscriptionRenforcee')) return;
    var b = ev.target && ev.target.closest && ev.target.closest('#member-su-submit,#creator-su-submit');
    if (!b) return;
    var form = b.id.indexOf('member') === 0 ? 'member' : 'creator', fr = LANG_FR();
    var u = document.getElementById(form + '-su-username'), e = document.getElementById(form + '-su-email'), pw = document.getElementById(form + '-su-pass');
    var err = document.getElementById(form + '-su-err'), msg = '';
    var ec = e ? suEmailCheck(e.value) : 'ok';
    if (ec === 'format') msg = fr ? 'Ce n’est pas une adresse e-mail valide.' : 'This is not a valid e-mail address.';
    else if (ec === 'jetable') msg = fr ? 'Les adresses e-mail jetables ne sont pas acceptées.' : 'Disposable e-mail addresses are not accepted.';
    else if (u && (suModelTaken(u.value.trim()) || suTaken[suNorm(u.value)] === 1)) msg = fr ? 'Ce pseudo est déjà pris. Choisis-en un autre.' : 'This username is already taken. Pick another one.';
    else if (pw && suPassProblems(pw.value, u ? u.value : '', e ? e.value : '').length) msg = fr ? 'Mot de passe trop facile à deviner : évite ton pseudo, ton e-mail et les suites simples.' : 'Password too easy to guess: avoid your username, your e-mail and easy patterns.';
    if (msg) { ev.preventDefault(); ev.stopImmediatePropagation(); if (err) err.textContent = msg; }
  }, true);
  /* l'erreur « e-mail déjà utilisé » s'affiche aussi sous la case e-mail */
  function suEmailWatch(form) {
    var err = document.getElementById(form + '-su-err'), e = document.getElementById(form + '-su-email');
    if (!err || !e) return;
    var t = (err.textContent || '').toLowerCase();
    var used = /already|déjà|deja/.test(t) && /mail|adresse|address/.test(t);
    if (used) { e.setAttribute('data-hmx-taken', e.value.trim().toLowerCase()); suSet(suLine('hmx-su-e-' + form, e), 'bad', LANG_FR() ? 'Cette adresse e-mail a déjà un compte (membre ou modèle). Connecte-toi ou utilise une autre adresse.' : 'This e-mail already has an account (member or model). Log in or use another address.'); }
  }
  function suTick() {
    if (!on('inscriptionRenforcee')) return;
    ['member', 'creator'].forEach(function (f) { if (document.getElementById(f + '-su-pass')) { try { suRefresh(f); suEmailWatch(f); } catch (e) {} } });
    try { suStageRefresh(); } catch (e) {}
  }
  document.addEventListener('input', function (ev) { if (ev.target && (/-su-(username|email|pass)$/.test(ev.target.id || '') || ev.target.id === 'creator-signup-sign-name')) suTick(); }, true);
  /* v45 — fenêtre du lien du site pour la modèle */
  var SITE_LINK = 'https://honeymooncherry.com/premium';
  function linkPop() {
    css();
    var old = document.getElementById('hmcn-pop'); if (old) old.remove();
    var fr = LANG_FR();
    var w = document.createElement('div');
    w.id = 'hmcn-pop'; w.className = 'hmx-linkpop'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('data-hm-noblur', '');
    w.innerHTML = '<div class="hmcn-card"><button type="button" class="hmcn-x" aria-label="Close">&times;</button>' +
      '<div class="hmx-lp-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg></div>' +
      '<p class="hmcn-t">' + (fr ? 'Ton lien à partager' : 'Your link to share') + '</p>' +
      '<p class="hmx-lp-tx">' + (fr ? 'Envoie ce lien à tes clients : ils découvrent le site et peuvent s\'abonner à tes contenus privés. Plus tu le partages, plus tu gagnes ✨' : 'Send this link to your clients: they discover the site and can subscribe to your private content. The more you share it, the more you earn ✨') + '</p>' +
      '<div class="hmx-lp-url">' + SITE_LINK.replace('https://', '') + '</div>' +
      '<button type="button" class="hmcn-ok hmx-lp-copy">' + (fr ? 'Copier le lien' : 'Copy the link') + '</button></div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 250); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') close(); }
    w.addEventListener('click', function (e) {
      var c = e.target.classList;
      if (c.contains('hmx-lp-copy')) {
        var done = function () { e.target.textContent = fr ? 'Lien copié ✓' : 'Link copied ✓'; };
        try { navigator.clipboard.writeText(SITE_LINK).then(done, done); } catch (er) { done(); }
        return;
      }
      if (e.target === w || c.contains('hmcn-x')) close();
    });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }
  function popLock() {
    css();
    var old = document.getElementById('hmcn-pop'); if (old) old.remove();
    var w = document.createElement('div');
    w.id = 'hmcn-pop'; w.className = 'hmcn-pop-lock'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('data-hm-noblur', '');
    w.innerHTML = '<div class="hmcn-card"><button type="button" class="hmcn-x" aria-label="Close">&times;</button>' +
      '<img src="' + PADLOCK_IMG + '" alt="">' +
      '<p class="hmcn-t">A new feature is on the way</p>' +
      '<p class="hmcn-en">We\'re crafting it with care for you. Stay close, it\'s coming soon.</p>' +
      '<p class="hmcn-fr">Une nouvelle fonctionnalité arrive. On la prépare avec soin pour vous, restez connectés !</p>' +
      '<button type="button" class="hmcn-ok">I can\'t wait ✨</button></div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 250); document.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') close(); }
    w.addEventListener('click', function (e) { var c = e.target.classList; if (e.target === w || c.contains('hmcn-x') || c.contains('hmcn-ok')) close(); });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }
  function chatDrawerOpen(v) {
    var m = document.getElementById('chat-modal'); if (!m) return;
    if (v) chatSoonList();
    m.classList.toggle('hmcn-menu-on', !!v);
  }
  function chatSoonList() {
    var box = document.getElementById('hmcn-cm-soon'); if (!box) return;
    var html = '', n = 0, last = '';
    {
      CHAT_SOON.forEach(function (s) {
        if (!on(s.k || 'chatBoutons')) return;
        var orig = s.id ? document.getElementById(s.id) : document.querySelector('#chat-modal .chat-tab-btn[data-tab="' + s.tab + '"]');
        if (!orig || orig.style.display === 'none') return;
        var label = s.lbl ? chatTxt(document.getElementById(s.lbl), s.fb) : chatTxt(orig, s.fb);
        if (s.cat !== last) { html += '<div class="hmcn-cm-cat">' + s.cat + '</div>'; last = s.cat; }
        n++;
        html += '<button type="button" class="hmcn-cm-it hmcn-cm-soon-it"><span class="hmcn-cm-num">' + n + '</span><span class="hmcn-cm-l">' + label.replace(/</g, '&lt;') + '</span><img src="' + PADLOCK_IMG + '" alt=""></button>';
      });
    }
    box.innerHTML = html;
    var tw = document.getElementById('hmcn-cm-tw');
    if (tw) { tw.style.display = n ? '' : 'none'; var c = tw.querySelector('.hmcn-cm-count'); if (c) c.textContent = n + ' features on the way'; }
  }
  function chatDesign() {
    var m = document.getElementById('chat-modal'); if (!m) return;
    m.classList.add('hmcn-chat');
    try { if (typeof chatCtx !== 'undefined' && chatCtx) m.classList.toggle('hmcn-v-creator', chatCtx.viewerType === 'creator'); } catch (e) {}
    m.classList.toggle('hmcn-chat-lock', on('chatBoutons'));
    m.classList.toggle('hmcn-am-lock', on('amicableBloc'));
    var hd = m.querySelector('.chat-header');
    if (hd && !document.getElementById('hmcn-cm-btn')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'hmcn-cm-btn'; b.setAttribute('data-hm-noblur', '');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"/></svg><b>Menu</b><i class="hmcn-cm-dot"></i>';
      hd.appendChild(b);
      b.addEventListener('click', function () { chatDrawerOpen(true); });
    }
    if (!document.getElementById('hmcn-cm-free')) {
      var tabs = m.querySelector('.chat-tabs-row');
      var fr = document.createElement('div'); fr.id = 'hmcn-cm-free';
      fr.textContent = chatTxt(document.getElementById('t-chat-tab-libre'), 'Free chat');
      if (tabs) tabs.parentNode.insertBefore(fr, tabs);
    } else {
      var f2 = document.getElementById('hmcn-cm-free'), t2 = chatTxt(document.getElementById('t-chat-tab-libre'), 'Free chat');
      if (f2.textContent !== t2) f2.textContent = t2;
    }
    var dr = document.getElementById('hmcn-cm');
    if (!dr) {
      dr = document.createElement('div'); dr.id = 'hmcn-cm'; dr.setAttribute('data-hm-noblur', '');
      dr.innerHTML = '<div class="hmcn-cm-ov"></div><div class="hmcn-cm-panel" role="dialog" aria-modal="true">' +
        '<button type="button" class="hmcn-cm-x" aria-label="Close">&times;</button>' +
        '<h3>Your chat menu</h3><p class="hmcn-cm-sub">Everything for your private chat, in one place.</p>' +
        '<div class="hmcn-cm-grp">Available now</div><div id="hmcn-cm-avail"></div>' +
        '<div class="hmcn-cm-tw open" id="hmcn-cm-tw"><button type="button" class="hmcn-cm-twh"><img src="' + PADLOCK_IMG + '" alt=""><span class="hmcn-cm-tt"><b>Crafted for our first members</b><i class="hmcn-cm-count"></i></span><span class="hmcn-cm-ch">⌃</span></button>' +
        '<div id="hmcn-cm-soon"></div></div></div>';
      m.appendChild(dr);
      dr.querySelector('.hmcn-cm-ov').addEventListener('click', function () { chatDrawerOpen(false); });
      dr.querySelector('.hmcn-cm-x').addEventListener('click', function () { chatDrawerOpen(false); });
      dr.querySelector('.hmcn-cm-twh').addEventListener('click', function () { document.getElementById('hmcn-cm-tw').classList.toggle('open'); });
      dr.querySelector('#hmcn-cm-soon').addEventListener('click', function (e) { if (e.target.closest('.hmcn-cm-soon-it')) { chatDrawerOpen(false); popLock(); } });
      /* un bouton disponible cliqué : sa fonction d'origine s'exécute, puis le menu se ferme */
      dr.querySelector('#hmcn-cm-avail').addEventListener('click', function (e) { if (e.target.closest('button')) setTimeout(function () { chatDrawerOpen(false); }, 0); });
    }
    var row = m.querySelector('.chat-quick-actions-row');
    var av = document.getElementById('hmcn-cm-avail');
    if (row && av && row.parentNode !== av) av.appendChild(row);
  }


  /* ---------- v8 : espace membre ---------- */
  var lastMemberTab = null, closeUntil = 0;
  /* v12 : chaque page membre s'ouvre tout en haut (au niveau de la photo)
     v13 : sans clignotement — le site faisait défiler vers le bas jusqu'au
     contenu, puis on remontait. Maintenant, pendant l'ouverture d'une page
     membre, ce défilement vers le bas est remplacé par « rester en haut ». */
  var pinTopUntil = 0;
  (function () {
    var orig = window.scrollTo;
    window.scrollTo = function (a, b) {
      if (Date.now() < pinTopUntil && on('espaceMembre')) {
        var y = (a && typeof a === 'object') ? a.top : b;
        if (typeof y === 'number' && y > 0) return orig.call(window, { top: 0, behavior: 'instant' });
      }
      return orig.apply(window, arguments);
    };
  })();
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('.member-tab') && on('espaceMembre')) {
      pinTopUntil = Date.now() + 1500;
      var mb = document.getElementById('member-modal-body'); if (mb) toTop(mb);
    }
  }, true);
  function toTop(mb) {
    for (var el = mb; el && el !== document.documentElement; el = el.parentElement) {
      var cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight) { try { el.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { el.scrollTop = 0; } }
    }
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { try { window.scrollTo(0, 0); } catch (e2) {} }
  }
  function memberSpace() {
    var mb = document.getElementById('member-modal-body'); if (!mb) return;
    var act = document.querySelector('.member-tab.active');
    var id = act ? act.id : '';
    mb.classList.toggle('hmcn-ms', on('espaceMembre'));
    mb.classList.toggle('hmcn-ms-pop', id === 'member-tab-popularity');
    var tb = document.getElementById('member-tab-body');
    if (!tb) return;
    /* nouvelle page ouverte → on remonte au « Welcome, … » */
    if (id && id !== lastMemberTab) {
      var first = lastMemberTab === null; lastMemberTab = id;
      closeUntil = (id === 'member-tab-tickets' || id === 'member-tab-amicable') ? Date.now() + 4000 : 0;
      pinTopUntil = Date.now() + 1500; toTop(mb);
    }
    /* menu : badge cadenas sous Collection */
    if (on('collectionPage')) {
      var ct = document.getElementById('member-tab-purchases');
      if (ct && !ct.querySelector('.hmcn-col-badge')) {
        var bg = document.createElement('span'); bg.className = 'hmcn-col-badge'; bg.setAttribute('data-hm-noblur', '');
        bg.innerHTML = '<img src="' + PADLOCK_IMG + '" alt="">A new feature is on the way';
        var lbl = ct.querySelector('.hm-tab-lbl'); (lbl || ct).appendChild(bg);
      }
    }
    /* v14 — My complaints : « New complaint » et « Technical issue » rangés
       dans un menu « Open a request » (fermé, le membre l'ouvre).
       RÈGLE D'OR : on déplace les boutons d'origine (mêmes actions) ; rien supprimé. */
    if (on('espaceMembre') && !on('plaintesListe')) {
      tb.querySelectorAll('.hm-tk > .tk-actions').forEach(function (a) {
        var fr = LANG_FR(), bs = a.querySelectorAll('.tk-btn[data-new]');
        if (!bs.length) return;
        var d = document.createElement('details');
        d.className = 'tk-drawer hmcn-tk-menu'; d.setAttribute('data-hmcn-init', '1');
        d.innerHTML = '<summary><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg> ' +
          (fr ? 'Ouvrir une demande' : 'Open a request') +
          ' <span class="tk-count"></span><svg class="tk-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></summary><div class="hmcn-tk-rows"></div>';
        var rows = d.querySelector('.hmcn-tk-rows');
        bs.forEach(function (b) {
          var tech = b.getAttribute('data-new') === 'technical', ic = b.querySelector('svg');
          var lbl = b.textContent.trim();
          var sub = tech ? (fr ? 'Un bug, une page qui ne charge pas, un souci de paiement' : 'A bug, a page that won\'t load, a payment error')
                         : (fr ? 'À propos d\'une créatrice, d\'un achat ou d\'un membre' : 'About a creator, a purchase or a member');
          b.innerHTML = '<span class="hmcn-ic">' + (ic ? ic.outerHTML : '') + '</span><span>' + lbl + '<small>' + sub + '</small></span><span class="hmcn-go">›</span>';
          rows.appendChild(b);
        });
        a.replaceWith(d);
      });
    }
    /* v16 — bouton choisi = contour doré ; retiré quand le formulaire se ferme */
    tb.querySelectorAll('.hmcn-tk-menu').forEach(function (m) {
      var root = m.closest('.hm-tk'), slot = root && root.querySelector('.tk-form-slot');
      if (!m.getAttribute('data-hmcn-sel')) {
        m.setAttribute('data-hmcn-sel', '1');
        m.addEventListener('click', function (e) {
          var b = e.target.closest('.tk-btn[data-new]'); if (!b) return;
          m.querySelectorAll('.tk-btn').forEach(function (x) { x.classList.toggle('hmcn-sel', x === b); });
        });
      }
      if (slot && !slot.innerHTML.trim()) m.querySelectorAll('.tk-btn.hmcn-sel').forEach(function (x) { x.classList.remove('hmcn-sel'); });
    });
    /* My complaints / Amicable : tiroirs fermés à l'arrivée sur la page */
    if (closeUntil && Date.now() < closeUntil) {
      tb.querySelectorAll('details:not([data-hmcn-init])').forEach(function (d) { d.setAttribute('data-hmcn-init', '1'); if (d.open) d.open = false; });
    }
    var lockCol = on('collectionPage') && id === 'member-tab-purchases';
    tb.classList.toggle('hmcn-coach-lock', lockCol);
    var card = tb.querySelector(':scope > .hmcn-coach-card');
    if (lockCol && !card) {
      card = document.createElement('div');
      card.className = 'hmcn-coach-card'; card.setAttribute('data-hm-noblur', '');
      card.innerHTML = '<div class="hmcn-cc"><img src="' + PADLOCK_IMG + '" alt="">' +
        '<p class="hmcn-cc-t">A new feature is on the way</p>' +
        '<p class="hmcn-cc-en">We\'re crafting it with care for you. Stay close — it\'s coming soon.</p>' +
        '<p class="hmcn-cc-fr">Une nouvelle fonctionnalité arrive. On la prépare avec soin pour vous, restez connectés !</p></div>';
      tb.appendChild(card);
    } else if (!lockCol && card) card.remove();
    /* Coach : seul le sujet « creator » est verrouillé */
    if (on('coachMembrePage')) {
      document.querySelectorAll('.coach-theme-btn[data-theme="creator"]:not(.hmcn-theme-lock)').forEach(function (b) {
        b.classList.add('hmcn-theme-lock');
        var o = document.createElement('span'); o.className = 'hmcn-theme-over'; o.setAttribute('data-hm-noblur', '');
        o.innerHTML = '<img src="' + PADLOCK_IMG + '" alt=""><span><b>A new feature is on the way</b><i>We\'re crafting it for you</i></span>';
        b.appendChild(o);
      });
    }
    selects();
  }
  /* Listes déroulantes de l'espace membre → fenêtre au style du site */
  function selects() {
    document.querySelectorAll('#member-tab-body select:not(.hmcn-sel)').forEach(function (sel) {
      sel.classList.add('hmcn-sel');
      var tr = document.createElement('button'); tr.type = 'button'; tr.className = 'hmcn-sel-btn';
      var lab = function () { var o = sel.options[sel.selectedIndex]; tr.innerHTML = '<span>' + (o ? o.text.replace(/</g, '&lt;') : '') + '</span><i>⌄</i>'; };
      lab(); sel.addEventListener('change', lab);
      sel.parentNode.insertBefore(tr, sel.nextSibling);
      tr.addEventListener('click', function () { sheet(sel, lab); });
    });
  }
  function sheet(sel, lab, title) {
    css();
    var w = document.createElement('div'); w.id = 'hmcn-sheet'; w.setAttribute('data-hm-noblur', '');
    var h = '<div class="hmcn-sh-in"><div class="hmcn-sh-list"><div class="hmcn-sh-t">' + (title || (LANG_FR() ? 'Choisis une catégorie' : 'Choose a category')) + '</div>';
    Array.prototype.forEach.call(sel.options, function (o, i) {
      if (o.getAttribute('data-hmx-lock')) { h += '<button type="button" class="hmx-shlock" data-lock="1"><span>' + o.text.replace(/</g, '&lt;') + '</span><img src="' + PADLOCK_IMG + '" alt=""></button>'; return; }
      h += '<button type="button" data-i="' + i + '"><span>' + o.text.replace(/</g, '&lt;') + '</span>' + (i === sel.selectedIndex ? '<b>✓</b>' : '') + '</button>';
    });
    h += '</div><button type="button" class="hmcn-sh-x">' + (LANG_FR() ? 'Annuler' : 'Cancel') + '</button></div>';
    w.innerHTML = h;
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 220); }
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-lock]')) { close(); popLock(); return; }
      var b = e.target.closest('[data-i]');
      if (b) { sel.selectedIndex = +b.getAttribute('data-i'); sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); lab(); close(); return; }
      if (e.target === w || e.target.classList.contains('hmcn-sh-x')) close();
    });
    document.body.appendChild(w);
    requestAnimationFrame(function () { w.classList.add('on'); });
  }
  function LANG_FR() { try { return typeof LANG !== 'undefined' && LANG === 'fr'; } catch (e) { return false; } }

  /* ---------- Pose les bandeaux (relancé à chaque changement de page) ---------- */
  /* v15 — vignette + page modèle. RÈGLE D'OR : seulement ce qui est demandé ;
     rien supprimé (Cam & Content masqué, boutons d'origine gardés). Débloquer :
     SW.pageModele.bloque = false. */
  function modelPage() {
    var pm = on('pageModele');
    document.documentElement.classList.toggle('hmcn-pm', pm);
    if (!pm) return;
    var room = document.getElementById('vitrine-room');
    if (!room) return;
    var sb = room.querySelector('#room-subscribe-btn');
    if (sb) {
      var lbl = LANG_FR() ? 'Accéder à la page d\'abonnement' : 'Access the subscription page';
      if (sb.textContent !== lbl) sb.textContent = lbl;
    }
    /* v18 — choix du nom pour commenter : feuille premium au lieu du menu du téléphone */
    var cs = room.querySelector('select#comment-name-mode:not(.hmcn-sel)');
    if (cs) {
      cs.classList.add('hmcn-sel');
      var ct = document.createElement('button'); ct.type = 'button'; ct.className = 'hmcn-sel-btn hmcn-pill';
      var clab = function () { var o = cs.options[cs.selectedIndex]; ct.innerHTML = '<span>' + (o ? o.text.replace(/</g, '&lt;') : '') + '</span><i>⌄</i>'; };
      clab(); cs.addEventListener('change', clab);
      cs.parentNode.insertBefore(ct, cs.nextSibling);
      ct.addEventListener('click', function () { sheet(cs, clab, LANG_FR() ? 'Commenter en tant que' : 'Comment as'); });
    }
    /* v16 — texte de l'offre abonné (FR / EN) */
    var sd = room.querySelector('.room-subscribe-desc');
    if (sd) {
      var tx = LANG_FR() ? 'Photos, vidéos et bien d\'autres surprises vous attendent. Cliquez sur le bouton ci-dessous pour découvrir mes niveaux d\'abonnement.'
                         : 'Photos, videos and plenty of other surprises are waiting for you. Click the button below to discover my subscription levels.';
      if (sd.textContent !== tx) sd.textContent = tx;
    }
    /* menus : accessibles en haut, « en construction » en bas */
    var tabs = room.querySelectorAll('.my-tab-btn');
    if (tabs.length) {
      var par = tabs[0].parentElement, seenLock = false, wrong = false;
      Array.prototype.forEach.call(par.children, function (c) {
        if (!c.classList.contains('my-tab-btn')) return;
        if (c.classList.contains('hmcn-tab')) seenLock = true; else if (seenLock) wrong = true;
      });
      if (wrong) Array.prototype.filter.call(par.children, function (c) { return c.classList.contains('hmcn-tab'); })
        .forEach(function (c) { par.appendChild(c); });
    }
  }
  /* v16 — « Access the subscription page » : ouverture directe et fluide de /premium,
     sans que le site ne lance d'abord son propre traitement. */
  window.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#room-subscribe-btn') : null;
    if (!t || !on('pageModele')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.location.href = PREMIUM_URL;
  }, true);

  /* v17 — sortie de la fiche modèle sans saccade : l'accueil est remis en haut
     AVANT que la fiche ne s'efface (avant, il sautait vers le haut pendant le
     fondu, en plusieurs fois). Rien n'est retiré : le site garde sa fermeture. */
  function homeTopNow() {
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
    var v = document.getElementById('hm-vit-scroller'); if (v) v.scrollTop = 0;
  }
  function roomOpen() { var r = document.getElementById('vitrine-room'); return !!(r && r.classList.contains('open')); }
  window.addEventListener('click', function (e) {
    if (!on('pageModele') || !e.target || !e.target.closest || !e.target.closest('#vitrine-room-close')) return;
    if (roomOpen()) homeTopNow();
  }, true);
  window.addEventListener('popstate', function () {
    if (on('pageModele') && roomOpen() && !/^#vitrine\//.test(location.hash)) homeTopNow();
  });

  /* v19 — espace créatrice : calendrier + notes en design Apple premium.
     RÈGLE D'OR : apparence seulement ; enregistrer / modifier / supprimer
     fonctionnent comme avant. Débloquer : SW.outilsCreatrice.bloque = false. */
  function toolsDesign() {
    var z = document.getElementById('my-tools-zone');
    if (!z) return;
    var onT = on('outilsCreatrice');
    z.classList.toggle('hmx-tools', onT);
    if (!onT) return;
    var p = document.getElementById('tool-panel-calendar');
    if (p && !p.querySelector('.hmx-cal-card')) {
      var nav = p.querySelector('.cal-nav'), grid = p.querySelector('.cal-grid'), ed = p.querySelector('#cal-note-editor');
      if (nav && grid) {
        var card = document.createElement('div'); card.className = 'hmx-cal-card';
        p.insertBefore(card, nav); card.appendChild(nav);
        var wd = document.createElement('div'); wd.className = 'hmx-wd';
        var days = LANG_FR() ? ['D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        wd.innerHTML = days.map(function (d) { return '<span>' + d + '</span>'; }).join('');
        card.appendChild(wd); card.appendChild(grid);
      }
      if (ed) {
        var sv = ed.querySelector('#cal-note-save'), dl = ed.querySelector('#cal-note-delete');
        if (sv && sv.parentElement) { sv.parentElement.className = 'hmx-acts'; sv.parentElement.removeAttribute('style'); sv.className = 'hmx-save'; }
        if (dl) { dl.className = 'hmx-del'; var tn = dl.lastChild; if (tn && tn.nodeType === 3) tn.textContent = LANG_FR() ? 'Supprimer' : 'Delete'; }
      }
      p.addEventListener('click', function (e) {
        var c = e.target.closest && e.target.closest('.cal-cell[data-date]'); if (!c) return;
        p.querySelectorAll('.cal-cell.hmx-on').forEach(function (x) { x.classList.remove('hmx-on'); });
        c.classList.add('hmx-on');
      });
    }
  }
  /* v20 — « Edit my information » (créatrice) en design Apple premium.
     RÈGLE D'OR : apparence seulement ; l'enregistrement est inchangé.
     Les boutons − / + règlent le pourcentage de 5 en 5. Débloquer :
     SW.editProfil.bloque = false. */
  function editDesign() {
    var md = document.getElementById('edit-modal'), b = document.getElementById('edit-body');
    if (!md || !b) return;
    var mine = on('editProfil') && !!b.querySelector('#ed-name');
    md.classList.toggle('hmx-edit', mine);
    if (!mine || b.querySelector(':scope > .hmx-sec')) return;
    var kids = Array.prototype.slice.call(b.children), sec = document.createElement('div');
    sec.className = 'hmx-sec'; b.insertBefore(sec, kids[0]);
    kids.forEach(function (k) {
      if (k.tagName === 'DIV' && /border-top/.test(k.getAttribute('style') || '')) { k.classList.add('hmx-sec'); sec = null; return; }
      if (!sec) { sec = document.createElement('div'); sec.className = 'hmx-sec'; b.insertBefore(sec, k); }
      sec.appendChild(k);
    });
    b.querySelectorAll('input[type=range]').forEach(function (r) {
      if (r.parentNode.classList.contains('hmx-pct')) return;
      var w = document.createElement('div'); w.className = 'hmx-pct'; r.parentNode.insertBefore(w, r);
      var mi = document.createElement('button'); mi.type = 'button'; mi.textContent = '−';
      var pl = document.createElement('button'); pl.type = 'button'; pl.textContent = '+';
      w.appendChild(mi); w.appendChild(r); w.appendChild(pl);
      function paint() { r.style.setProperty('--p', r.value + '%'); }
      paint(); r.addEventListener('input', paint);
      function step(d) { r.value = Math.max(+r.min || 0, Math.min(+r.max || 100, +r.value + d * (+r.step || 5))); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }
      mi.onclick = function () { step(-1); }; pl.onclick = function () { step(1); };
    });
  }
  /* v76d — « Modifier mes infos » façon réseau social.
     RÈGLE D'OR : apparence seulement. Aucun champ n'est supprimé ni renommé : les champs sont seulement
     déplacés dans des blocs repliables (mêmes ids, même enregistrement). Débloquer (revenir à v20) : SW.editSocial.bloque = false. */
  var ES_ICN = {
    flirt: '<path d="M12 20.5s-7.5-4.6-9.3-9.6A5 5 0 0 1 12 7.6a5 5 0 0 1 9.3 3.3c-1.8 5-9.3 9.6-9.3 9.6z"/><path d="M12 3.2v1.6M8.4 4.2l.8 1.3M15.6 4.2l-.8 1.3"/>',
    playful: '<ellipse cx="12" cy="9" rx="5.8" ry="6.6"/><path d="M12 15.6l-1.1 1.8h2.2L12 15.6z"/><path d="M12 17.4c0 2 1.8 2 1.8 4.1"/>',
    talkative: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5 5 15.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.6"/>',
    seduction: '<path d="M3 12.2c2.6-3 5-3.3 9-.4 4-2.9 6.4-2.6 9 .4-2 4.8-5.4 7-9 7s-7-2.2-9-7z"/><path d="M3 12.2c3 1.4 6 1.4 9 .2 3 1.2 6 1.2 9-.2"/>',
    humor: '<circle cx="12" cy="12" r="9"/><path d="M7.6 12.8c.5 3.3 2.4 4.7 4.4 4.7s3.9-1.4 4.4-4.7z"/><path d="M8.3 8.8l1.8.9M15.7 8.8l-1.8.9"/>',
    travel: '<path d="M21 15.5l-8-4.6V5.2a1.5 1.5 0 0 0-3 0v5.7l-8 4.6v1.8l8-2.2v3.9l-2 1.4v1.5l3.5-1 3.5 1v-1.5l-2-1.4v-3.9l8 2.2z"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="17.5" cy="16" r="2.6"/>',
    restaurants: '<path d="M6.5 3v6.2a2.3 2.3 0 0 0 4.6 0V3M8.8 3v18M17.5 21V3c-2.4 1.5-3.8 4.4-3.8 8h3.8"/>',
    movies: '<path d="M20.2 6.2L3.2 11.2 2.3 8.7c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M6.4 5.4l3.1 3.9M12.6 3.5l3.1 4"/><path d="M3 11.2h18V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 15.2h18"/><path d="M8 11.2l-2.5 4M13.5 11.2L11 15.2M19 11.2l-2.5 4" stroke-width="1.5"/>',
    food: '<path d="M12 21.5c-4.5-2.2-7-5.6-7-9 0-2.4 2-3.8 4.2-3.8 1 0 2 .3 2.8.8.8-.5 1.8-.8 2.8-.8 2.2 0 4.2 1.4 4.2 3.8 0 3.4-2.5 6.8-7 9z"/><path d="M12 9.5L8.3 8.3l1.9 1.6M12 9.5l3.7-1.2-1.9 1.6M12 9.5L9.8 6.5M12 9.5l2.2-3M12 9.5V5.3"/><path d="M9.3 13.2h.01M14.7 13.2h.01M12 15.2h.01M9.8 17.5h.01M14.2 17.5h.01" stroke-width="2.4"/>'
  };
  function esSvg(k, sz) { return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ES_ICN[k] + '</svg>'; }
  function editSocial() {
    var md = document.getElementById('edit-modal'), b = document.getElementById('edit-body');
    if (!md || !b) return;
    var onE = on('editSocial') && md.classList.contains('hmx-edit');
    md.classList.toggle('hmx-es', onE);
    if (!onE || !b.querySelector(':scope > .hmx-sec') || b.getAttribute('data-es') === '1') return;
    b.setAttribute('data-es', '1');
    var fr = LANG_FR(), m = null; try { m = dfFindM(); } catch (e) {}
    function $(id) { return document.getElementById(id); }
    function lab(el) { var l = el && el.previousElementSibling; return l && l.tagName === 'LABEL' ? l : null; }
    /* v76f : la barre du haut (retour / titre / Enregistrer) est retirée ; le titre et la croix d'origine restent */
    var oldHd = md.querySelector(':scope > .hmx-es-hd'); if (oldHd) oldHd.remove();
    /* photo ronde + « Changer la photo » (ouvre le même champ fichier) */
    var f1 = $('ed-file'), d1 = $('ed-drop');
    if (d1 && f1 && !b.querySelector('.hmx-es-av')) {
      var ph = m && m.photo && m.photoType !== 'video' ? m.photo : '';
      var av = document.createElement('div'); av.className = 'hmx-es-av';
      av.innerHTML = '<div class="ring"><div class="in">' + (ph ? '<img src="' + esc(ph) + '" alt="">' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>') + '</div><span class="pl"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></div><button type="button" class="lk">' + (fr ? 'Changer la photo' : 'Change photo') + '</button>';
      var tg1 = b.querySelector('.cover-type-toggle'); if (tg1) tg1.parentNode.insertBefore(av, tg1);
      av.onclick = function () { f1.click(); };
    }
    /* bannière de présentation + « Changer » */
    var f2 = $('ed-bio-cover-file'), d2 = $('ed-bio-cover-drop');
    if (d2 && f2 && !b.querySelector('.hmx-es-bn')) {
      var bp = m && m.bioCoverPhoto && m.bioCoverPhotoType !== 'video' ? m.bioCoverPhoto : '';
      var bn = document.createElement('div'); bn.className = 'hmx-es-bn';
      bn.innerHTML = (bp ? '<img src="' + esc(bp) + '" alt="">' : '<svg class="ph" viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>') + '<button type="button" class="chg">' + (fr ? 'Changer' : 'Change') + '</button>';
      var tg2 = b.querySelector('.bio-cover-type-btn'); tg2 = tg2 && tg2.parentNode;
      if (tg2) tg2.parentNode.insertBefore(bn, tg2);
      bn.onclick = function () { f2.click(); };
    }
    /* compteur de la bio publique (limite réelle du champ : 600) */
    var ta = $('ed-public-intro');
    if (ta && !b.querySelector('.hmx-es-cnt')) {
      var ct = document.createElement('div'); ct.className = 'hmx-es-cnt'; ta.after(ct);
      var mx = ta.getAttribute('maxlength') || '600';
      function cnt() { ct.textContent = ta.value.length + ' / ' + mx; }
      cnt(); ta.addEventListener('input', cnt);
    }
    /* biographie : blocs repliables (les champs sont déplacés, pas supprimés) */
    function group(ids, title, icon) {
      var els = ids.map(function (i) { return $('ed-bio-' + i); }).filter(Boolean);
      if (!els.length) return null;
      var first = lab(els[0]) || els[0];
      var acc = document.createElement('div'); acc.className = 'hmx-es-acc';
      acc.innerHTML = '<button type="button" class="hd"><span class="ic">' + icon + '</span><span class="tx"><b>' + title + '</b><small>' + els.length + (fr ? ' champs' : ' fields') + '</small></span><svg class="ch" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button><div class="bd"></div>';
      first.parentNode.insertBefore(acc, first);
      var bd = acc.querySelector('.bd');
      els.forEach(function (el) { var l = lab(el); if (l) bd.appendChild(l); bd.appendChild(el); });
      acc.querySelector('.hd').onclick = function () { acc.classList.toggle('open'); };
      return acc;
    }
    var heart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.3-9.6A5 5 0 0 1 12 7.6a5 5 0 0 1 9.3 3.3c-1.8 5-9.3 9.6-9.3 9.6z"/></svg>';
    var pin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14L4 20M14 4l6 6-3 1-4 4-1 3-6-6 3-1 4-4z"/></svg>';
    group(['lookingfor', 'passions', 'universe', 'hobbies', 'personality', 'fantasies', 'fetish', 'ambitions', 'discussionstyle', 'dreams', 'fears', 'victories', 'challenges'], fr ? 'Son histoire' : 'Her story', heart);
    var g3 = group(['socials', 'workurl', 'status'], fr ? 'Liens et statut' : 'Links and status', pin);
    /* statut : switch Hors ligne / En ligne qui pilote le même menu déroulant (caché) */
    var sel = $('ed-bio-status');
    if (sel && g3 && !g3.querySelector('.hmx-es-seg')) {
      sel.classList.add('hmx-es-sel');
      var sg = document.createElement('div'); sg.className = 'hmx-es-seg';
      Array.prototype.forEach.call(sel.options, function (o) {
        var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = o.textContent; bt.setAttribute('data-v', o.value);
        bt.onclick = function () { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); paintS(); };
        sg.appendChild(bt);
      });
      function paintS() { Array.prototype.forEach.call(sg.children, function (x) { x.classList.toggle('on', x.getAttribute('data-v') === sel.value); }); }
      sel.after(sg); paintS();
    }
    /* note de règles : cadre transparent */
    b.querySelectorAll('p').forEach(function (p) { if (/honey/.test(p.getAttribute('style') || '')) p.classList.add('hmx-es-note'); });
    /* pourcentages : icônes SVG au lieu des emojis, ligne premium */
    b.querySelectorAll('.desire-pct-row').forEach(function (row) {
      var r = row.querySelector('input[type=range]'); if (!r) return;
      var key = (r.id || '').replace('ed-bio-pct-', ''); if (!ES_ICN[key]) return;
      var nm = row.querySelector('label > span:first-child'); if (!nm || nm.querySelector('.hmx-es-sq')) return;
      var emo = nm.firstElementChild; if (emo) emo.remove();
      var sq = document.createElement('span'); sq.className = 'hmx-es-sq'; sq.innerHTML = esSvg(key, 18);
      nm.insertBefore(sq, nm.firstChild);
    });
  }
  /* v22 — espace créatrice : « Members sharing their profile ».
     Liste simple des membres ; un clic ouvre la fiche en plein écran.
     RÈGLE D'OR : les boutons Following / Favori d'origine sont déplacés dans
     la fiche puis remis à leur place à la fermeture (mêmes actions). Le
     chargement imposé de 2 s est masqué. Débloquer : SW.membresCreatrice.bloque = false. */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function membersDesign() {
    var P = document.getElementById('my-tab-panel-members');
    if (!P) return;
    var onM = on('membresCreatrice');
    P.classList.toggle('hmx-mem', onM);
    if (!onM) return;
    /* v40 — sans clignotement à l'entrée : le style Instagram est posé AVANT
       le premier affichage (et non une image plus tard), et les photos de la
       liste s'affichent dès qu'elles sont prêtes, sans fondu ni points. */
    if (on('membresInsta')) {
      P.classList.add('hmx-igl'); document.documentElement.classList.add('hmx-igon');
      P.querySelectorAll('#my-members-zone img').forEach(function (im) {
        if (im.getAttribute('data-hmx-ig')) return; im.setAttribute('data-hmx-ig', '1');
        im.loading = 'eager'; im.decoding = 'sync';
      });
    }
    var h = P.querySelector(':scope > h2');
    if (h && !P.querySelector(':scope > .hmx-eyebrow')) {
      var eb = document.createElement('div'); eb.className = 'hmx-eyebrow'; eb.textContent = LANG_FR() ? 'Votre communauté' : 'Your community';
      P.insertBefore(eb, h);
      h.innerHTML = LANG_FR() ? 'Les membres qui <em>partagent leur profil</em>' : 'Members sharing <em>their profile</em>';
    }
    P.querySelectorAll('.member-view-card:not([data-hmx])').forEach(function (c) {
      var nm = c.querySelector('.member-view-name'); if (!nm) return;
      c.setAttribute('data-hmx', '1');
      var loc = c.querySelector('.member-view-loc');
      var raw = nm.childNodes[0] ? nm.childNodes[0].textContent : nm.textContent;
      var txt = raw.replace(/[♥💬]/g, '').trim(), fav = /♥/.test(nm.textContent);
      var fb = nm.querySelector('.follower-badge');
      c.setAttribute('data-fc', fb ? fb.textContent.trim() : '0'); c.setAttribute('data-fav', fav ? '1' : '0');
      c.setAttribute('data-loc', loc ? loc.textContent : ''); c.setAttribute('data-nm', txt);
      nm.innerHTML = '<span>' + esc(txt) + '</span><small>' + esc(loc ? loc.textContent : '') + (fav ? ' · ♥ Fan' : '') + '</small>';
      if (fb) nm.appendChild(fb);
      var ch = c.querySelector('.member-view-chevron'); if (ch) ch.textContent = '›';
    });
  }
  function closeMember() {
    var o = document.getElementById('hmx-mp'); if (!o) return;
    var c = o._card, d = c && c.querySelector('.member-view-details');
    if (d && document.body.contains(c)) {
      var act = o.querySelector('.member-view-actions'); var secs = o.querySelectorAll('.member-card-section');
      Array.prototype.forEach.call(secs, function (sx) { d.appendChild(sx); });
      if (act) d.appendChild(act);
    }
    o.remove();
    document.documentElement.classList.remove('hmx-mpo');
  }
  function openMember(c) {
    closeMember();
    var d = c.querySelector('.member-view-details'), av = c.querySelector('.member-view-avatar');
    var ph = d ? d.querySelectorAll('.member-view-photo').length : 0, fav = c.getAttribute('data-fav') === '1';
    var o = document.createElement('div'); o.id = 'hmx-mp'; o._card = c; o.setAttribute('data-hm-noblur', '');
    o.innerHTML = '<div class="hmx-bar"><button type="button" class="hmx-back">‹ ' + (LANG_FR() ? 'Membres' : 'Members') + '</button><b>' + (LANG_FR() ? 'Profil' : 'Profile') + '</b><span style="width:90px"></span></div><div class="hmx-in"><div class="hmx-hero"></div></div>';
    var hero = o.querySelector('.hmx-hero');
    if (av) { var a = av.cloneNode(true); a.className = (a.className || '').replace('member-view-avatar', '') + ' hmx-av'; hero.appendChild(a); }
    hero.insertAdjacentHTML('beforeend', '<h1>' + esc(c.getAttribute('data-nm')) + '</h1><div class="hmx-loc">' + esc(c.getAttribute('data-loc')) + (fav ? ' <span class="hmx-cap">♥ Fan</span>' : '') + '</div>' +
      '<div class="hmx-stats"><div><b>' + esc(c.getAttribute('data-fc')) + '</b><span>Followers</span></div><div><b>' + ph + '</b><span>Photos</span></div><div><b>' + (fav ? '♥' : '—') + '</b><span>Fan</span></div></div>');
    if (on('membresInsta')) {
      /* v39 — fiche style Instagram : photo + chiffres sur une ligne, nom, lieu,
         bio, deux boutons bien distincts, grille de photos.
         RÈGLE D'OR : mêmes boutons d'origine (mêmes actions), même contenu. */
      o.classList.add('hmx-ig');
      var fc = esc(c.getAttribute('data-fc')), fr = LANG_FR();
      var bioEl = d && d.querySelector('.member-card-bio-text');
      hero.innerHTML = '';
      var top = document.createElement('div'); top.className = 'hmx-igtop';
      if (av) { var a2 = av.cloneNode(true); a2.className = (a2.className || '').replace('member-view-avatar', '') + ' hmx-av'; a2.removeAttribute('loading'); var ring = document.createElement('span'); ring.className = 'hmx-ring'; ring.appendChild(a2); top.appendChild(ring); }
      top.insertAdjacentHTML('beforeend', '<div class="hmx-igst"><div><b>' + ph + '</b><span>photos</span></div><div><b>' + fc + '</b><span>' + (fr ? 'abonnés' : 'followers') + '</span></div><div><b class="' + (fav ? 'on' : '') + '">' + (fav ? '♥' : '♡') + '</b><span>fan</span></div></div>');
      hero.appendChild(top);
      hero.insertAdjacentHTML('beforeend', '<div class="hmx-igid"><h1>' + esc(c.getAttribute('data-nm')) + '</h1>' + (fav ? '<span class="hmx-cap">♥ ' + (fr ? 'Fan de vous' : 'Your fan') + '</span>' : '') + '</div><div class="hmx-loc">' + esc(c.getAttribute('data-loc')) + '</div>' + (bioEl ? '<p class="hmx-igbio">' + bioEl.innerHTML + '</p>' : ''));
      o.querySelector('.hmx-bar b').textContent = c.getAttribute('data-nm') || '';
    }
    var inn = o.querySelector('.hmx-in');
    if (d) {
      var act = d.querySelector('.member-view-actions'); if (act) inn.appendChild(act);
      Array.prototype.forEach.call(d.querySelectorAll('.member-card-section'), function (sx) { inn.appendChild(sx); });
    }
    if (on('membresInsta')) {
      inn.querySelectorAll('img').forEach(function (im) { im.loading = 'eager'; im.decoding = 'sync'; });
      inn.querySelectorAll('.member-card-section').forEach(function (sx) { if (sx.querySelector('.member-card-bio-text')) sx.classList.add('hmx-igbiosec'); if (sx.querySelector('.member-media-grid')) sx.classList.add('hmx-iggrid'); });
      var act2 = inn.querySelector('.member-view-actions'); if (act2) act2.classList.add('hmx-igact');
    }
    o.querySelector('.hmx-back').addEventListener('click', closeMember);
    document.body.appendChild(o);
    if (on('membresInsta')) { document.documentElement.classList.add('hmx-mpo'); o.scrollTop = 0; }
  }
  /* v39 — photos des membres chargées en avance (dès que la liste s'affiche) :
     la fiche s'ouvre avec ses photos déjà prêtes. */
  var memPre = {};
  function membersPreload() {
    document.documentElement.classList.toggle('hmx-igon', on('membresInsta'));
    if (!on('membresInsta')) return;
    var P = document.getElementById('my-tab-panel-members'); if (!P) return;
    P.classList.add('hmx-igl');
    P.querySelectorAll('.member-view-card img').forEach(function (im) {
      var u = im.getAttribute('src'); if (!u) return;
      if (im.loading === 'lazy') im.loading = 'eager';
      if (memPre[u]) return;
      memPre[u] = new Image(); memPre[u].src = u;
    });
  }
  window.addEventListener('click', function (e) {
    if (!on('membresCreatrice') || !e.target || !e.target.closest) return;
    var tg = e.target.closest('#my-tab-panel-members .member-view-toggle'); if (!tg) return;
    e.preventDefault(); e.stopImmediatePropagation();
    openMember(tg.closest('.member-view-card'));
  }, true);
  window.addEventListener('popstate', closeMember);
  /* v39 — touche Échap = retour à la liste (comme une app) */
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on('membresInsta') && document.getElementById('hmx-mp')) closeMember(); });

  /* v23 — liste des membres instantanée : la dernière liste connue (mémorisée
     sur l'appareil, par créatrice et par filtre) s'affiche tout de suite, puis
     se met à jour en silence. RÈGLE D'OR : la recherche des membres du site
     est inchangée ; on montre seulement la liste précédente pendant l'attente. */
  function fastMembers() {
    var orig = window.renderMyMembers;
    if (typeof orig !== 'function' || orig.__hmx) return;
    var w = function (m, filter) {
      var key = 'hmx_mem_' + ((m && m.id) || '') + '_' + (filter || 'all');
      var p = orig.apply(this, arguments);
      if (!on('membresCreatrice')) return p;
      var z = document.getElementById('my-members-zone');
      var cached = null; try { cached = localStorage.getItem(key); } catch (e) {}
      if (z && cached && (!z.innerHTML || /gallery-empty/.test(z.innerHTML.slice(0, 80)) || z.classList.contains('hm-zone-loading'))) {
        z.innerHTML = cached; z.classList.remove('hm-zone-loading');
        try { membersDesign(); } catch (e) {}
      }
      Promise.resolve(p).then(function () {
        var z2 = document.getElementById('my-members-zone');
        if (!z2) return;
        var c = z2.cloneNode(true);
        Array.prototype.forEach.call(c.querySelectorAll('.member-view-card[data-hmx]'), function (x) { x.removeAttribute('data-hmx'); });
        if (c.querySelector('.member-view-card') || /gallery-empty/.test(c.innerHTML)) { try { localStorage.setItem(key, c.innerHTML); } catch (e) {} }
      });
      return p;
    };
    w.__hmx = true;
    window.renderMyMembers = w;
  }

  /* v24 — My complaints + Amicable (membre ET créatrice) : boutons séparés,
     chaque bouton ouvre sa page en plein écran. RÈGLE D'OR : on déplace la
     zone d'origine dans la page plein écran puis on la remet à sa place
     (mêmes formulaires, mêmes conversations, mêmes envois). Débloquer :
     SW.plaintesListe.bloque = false. */
  var TK_ZONES = ['member-tickets-zone', 'my-tickets-zone'], AM_ZONES = ['member-amicable-zone', 'my-amicable-zone'];
  var IC = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    wr: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
    arch: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    warn: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  function ic(k) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + '</svg>'; }
  function tkRow(key, icon, cls, title, sub, count) {
    return '<button type="button" data-hmx="' + key + '"><span class="ic ' + cls + '">' + ic(icon) + '</span><span class="tx"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></span>' +
      (count === undefined ? '' : '<span class="ct">0</span>') + '<span class="go">›</span></button>';
  }
  function setCount(row, n) { var c = row && row.querySelector('.ct'); if (!c) return; var t = String(n); if (c.textContent !== t) c.textContent = t; c.classList.toggle('zero', !n); }
  function fullClose() {
    var o = document.getElementById('hmx-tkp'); if (!o) return;
    var z = o._zone, ph = o._ph;
    if (z && ph && ph.parentNode) ph.parentNode.replaceChild(z, ph);
    if (o._am && z) { var all = z.querySelector('#hm-am-filters .tk-filter[data-f="all"]'); if (all) all.click(); }
    o.remove();
  }
  function fullOpen(zone, show, title, sub, am) {
    fullClose();
    var o = document.createElement('div'); o.id = 'hmx-tkp'; o.setAttribute('data-show', show); o.setAttribute('data-hm-noblur', '');
    o.innerHTML = '<div class="hmx-bar"><button type="button" class="hmx-back">‹ ' + (LANG_FR() ? 'Retour' : 'Back') + '</button><b>' + esc(title) + '</b><i></i></div>' +
      '<div class="hmx-in"><div class="hmx-hero"><h1 class="hmx-h1">' + esc(title) + '</h1>' + (sub ? '<p class="hmx-sub">' + esc(sub) + '</p>' : '') + '</div></div>';
    var ph = document.createComment('hmx-zone'); zone.parentNode.replaceChild(ph, zone);
    o._zone = zone; o._ph = ph; o._am = !!am;
    o.querySelector('.hmx-in').appendChild(zone);
    o.querySelector('.hmx-back').addEventListener('click', fullClose);
    document.body.appendChild(o);
    var d = zone.querySelector('.hm-tk > details[data-drawer="' + show + '"]'); if (d) d.open = true;
  }
  window.addEventListener('popstate', fullClose);
  function complaintsDesign() {
    var onP = on('plaintesListe'), fr = LANG_FR();
    TK_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var root = z.querySelector(':scope > .hm-tk'); if (!root || !root.querySelector('[data-drawer]')) return;
      root.classList.toggle('hmx-tkx', onP);
      if (!onP) return;
      var list = root.querySelector(':scope > .hmx-tkl');
      if (!list) {
        list = document.createElement('div'); list.className = 'hmx-tkl';
        list.innerHTML =
          tkRow('new', 'plus', '', fr ? 'Nouvelle plainte' : 'New complaint', fr ? 'À propos d\'une créatrice, d\'un achat ou d\'un membre' : 'About a creator, a purchase or a member') +
          tkRow('technical', 'wr', 'blue', fr ? 'Problème technique' : 'Technical issue', fr ? 'Un bug, une page qui ne charge pas, un souci de paiement' : 'A bug, a page that won\'t load, a payment error') +
          '<div class="sep"></div>' +
          tkRow('open', 'inbox', '', fr ? 'Plaintes en cours' : 'Open complaints', fr ? 'Suivez les réponses de notre équipe' : 'Follow the replies from our team', 1) +
          tkRow('tech', 'wr', 'blue', fr ? 'Problèmes techniques' : 'Technical issues', fr ? 'Vos signalements à la maintenance' : 'Your reports to maintenance', 1) +
          tkRow('closed', 'arch', 'grey', fr ? 'Plaintes clôturées' : 'Closed complaints', fr ? 'Les décisions finales' : 'Final decisions', 1);
        var slot = root.querySelector(':scope > .tk-form-slot');
        root.insertBefore(list, slot || null);
        list.addEventListener('click', function (e) {
          var b = e.target.closest && e.target.closest('button[data-hmx]'); if (!b) return;
          var k = b.getAttribute('data-hmx'), t = b.querySelector('.tx b').textContent;
          if (k === 'new' || k === 'technical') {
            var src = root.querySelector('[data-new="' + (k === 'new' ? 'complaint' : 'technical') + '"]'); if (!src) return;
            src.click();
            fullOpen(z, 'form', t, k === 'new'
              ? (fr ? 'Dites-nous ce qui s\'est passé. Notre équipe vous répond dans cette conversation et vous suivez ici la décision finale.' : 'Tell us what happened. Our team replies to you in this conversation, and you follow the final decision here.')
              : (fr ? 'Décrivez le problème : où, quand et ce qui s\'affiche. Nous le corrigeons au plus vite.' : 'Describe the problem: where, when and what you see. We fix it as fast as possible.'));
          } else {
            fullOpen(z, k, t, k === 'open' ? (fr ? 'Chaque plainte a sa propre conversation avec l\'équipe HoneymoonCherry.' : 'Each complaint has its own conversation with the HoneymoonCherry team.')
              : k === 'tech' ? (fr ? 'Vos signalements à la maintenance et nos réponses.' : 'Your reports to maintenance and our replies.')
              : (fr ? 'Les décisions finales sur vos plaintes.' : 'Final decisions on your complaints.'));
          }
        });
      }
      ['open', 'tech', 'closed'].forEach(function (g) {
        var c = root.querySelector('[data-drawer="' + g + '"] .tk-count');
        var n = c ? parseInt((c.textContent.match(/\d+/) || ['0'])[0], 10) : 0;
        setCount(list.querySelector('[data-hmx="' + g + '"]'), n);
      });
      var o = document.getElementById('hmx-tkp');
      if (o && o._zone === z && o.getAttribute('data-show') === 'form') {
        var sl = root.querySelector(':scope > .tk-form-slot');
        if (sl && !sl.innerHTML.trim()) fullClose();
      }
    });
    AM_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var root = z.querySelector(':scope > .hm-tk'); if (!root) return;
      var filt = root.querySelector(':scope > #hm-am-filters'); if (!filt) return;
      root.classList.toggle('hmx-tkx', onP);
      if (!onP) return;
      var list = root.querySelector(':scope > .hmx-tkl');
      if (!list) {
        var subs = { open: fr ? 'En attente de réponse' : 'Waiting for a reply', escalated: fr ? 'Examinés par notre équipe' : 'Being reviewed by our team', resolved: fr ? 'Réglés à l\'amiable' : 'Resolved amicably', archived: fr ? 'Rangés, rien n\'est effacé' : 'Put away, nothing is deleted', all: fr ? 'Toutes les conversations' : 'Every conversation' };
        var icons = { open: ['clock', ''], escalated: ['warn', 'blue'], resolved: ['ok', 'grey'], archived: ['arch', 'grey'], all: ['list', 'grey'] };
        list = document.createElement('div'); list.className = 'hmx-tkl';
        list.innerHTML = Array.prototype.map.call(filt.querySelectorAll('.tk-filter[data-f]'), function (b) {
          var f = b.getAttribute('data-f'), i = icons[f] || ['list', 'grey'];
          return tkRow(f, i[0], i[1], b.textContent.trim(), subs[f] || '', 1);
        }).join('');
        filt.parentNode.insertBefore(list, filt);
        list.addEventListener('click', function (e) {
          var b = e.target.closest && e.target.closest('button[data-hmx]'); if (!b) return;
          var f = b.getAttribute('data-hmx'), fb = filt.querySelector('.tk-filter[data-f="' + f + '"]'); if (fb) fb.click();
          fullOpen(z, 'am', b.querySelector('.tx b').textContent, f === 'open' ? (fr ? 'Répondez vite : la plupart des cas se règlent en quelques minutes.' : 'Reply quickly — most cases are settled in a few minutes.') : '', true);
        });
        var all = filt.querySelector('.tk-filter[data-f="all"]'); if (all && !all.classList.contains('active')) all.click();
      }
      /* compteurs : lus sur la liste « Tous » (affichée en arrière-plan) */
      var act = filt.querySelector('.tk-filter.active');
      if (act && act.getAttribute('data-f') === 'all' && typeof HM_AM_STATUS !== 'undefined') {
        var cnt = { open: 0, escalated: 0, resolved: 0, archived: 0, all: 0 };
        var lab = {}; Object.keys(HM_AM_STATUS).forEach(function (k) { lab[HM_AM_STATUS[k].fr] = k; lab[HM_AM_STATUS[k].en] = k; });
        root.querySelectorAll('#hm-am-list .hm-am-row').forEach(function (r) {
          cnt.all++; var ch = r.querySelector('.hm-am-chip'); var k = ch && lab[ch.textContent.trim()]; if (k && cnt[k] !== undefined) cnt[k]++;
        });
        Object.keys(cnt).forEach(function (k) { setCount(list.querySelector('[data-hmx="' + k + '"]'), cnt[k]); });
      }
    });
  }

  /* v25 — « Profile » au lieu de « Live & profile » (affichage seulement) ;
     haut de page fixe (titre + texte, et All / Favorites pour Members) dans
     Members, My complaints et Amicable ; cartes séparées pour Members.
     RÈGLE D'OR : on déplace seulement le titre et le texte d'origine dans un
     bandeau fixe. Débloquer : SW.navUnifiee.bloque = false. */
  function navDesign() {
    var onN = on('navUnifiee');
    document.documentElement.classList.toggle('hmx-nav', onN);
    if (!onN) return;
    var want = on('menuAccueil') ? (LANG_FR() ? 'Accueil et profil' : 'Home & profile') : (LANG_FR() ? 'Profil' : 'Profile');   /* v48 */
    document.querySelectorAll('.hm-home-lbl').forEach(function (l) {
      if (l.getAttribute('data-hmx-lbl') !== want) { l.setAttribute('data-hmx-lbl', want); l.style.setProperty('--hmx-lbl-fs', getComputedStyle(l).fontSize); }
      /* v48 — le titre ne doit jamais être vide (la taille relue pouvait valoir 0) */
      if (on('menuAccueil') && l.style.getPropertyValue('--hmx-lbl-fs') !== '15px') l.style.setProperty('--hmx-lbl-fs', '15px');
      /* v48 — icône maison au lieu de la caméra */
      var hb = l.closest('#my-tab-btn-home'), sv = hb && hb.querySelector('svg');
      if (on('menuAccueil') && sv && !sv.hasAttribute('data-hmx-home')) {
        sv.setAttribute('data-hmx-home', '1'); sv.setAttribute('viewBox', '0 0 24 24');
        sv.innerHTML = '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>';
      }
    });
    /* hauteur de la barre du haut (fixe) pour que le bandeau se place juste dessous */
    var tb = document.getElementById('topbar'), top = 0;
    if (tb) { var cs = getComputedStyle(tb); if ((cs.position === 'fixed' || cs.position === 'sticky') && cs.display !== 'none') top = Math.max(0, Math.round(tb.getBoundingClientRect().bottom)); }
    var tv = top + 'px'; if (document.documentElement.style.getPropertyValue('--hmx-top') !== tv) document.documentElement.style.setProperty('--hmx-top', tv);
    function head(root, items) {
      if (!root || root.querySelector(':scope > .hmx-head')) return;
      var first = items.filter(Boolean); if (!first.length) return;
      var h = document.createElement('div'); h.className = 'hmx-head';
      root.insertBefore(h, first[0]);
      first.forEach(function (x) { h.appendChild(x); });
    }
    TK_ZONES.concat(AM_ZONES).forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var root = z.querySelector(':scope > .hm-tk.hmx-tkx'); if (!root) return;
      head(root, [root.querySelector(':scope > h2'), root.querySelector(':scope > .tk-sub')]);
    });
    var P = document.getElementById('my-tab-panel-members');
    if (P && P.classList.contains('hmx-mem')) head(P, [P.querySelector(':scope > .hmx-eyebrow'), P.querySelector(':scope > h2'), P.querySelector(':scope > p'), P.querySelector(':scope > .my-members-filter-row')]);
  }

  /* v26 — sur ordinateur, une conversation Amicable s'ouvre en plein écran
     (comme les plaintes). RÈGLE D'OR : affichage seulement ; messages, envoi
     et boutons inchangés. Débloquer : SW.amPleinEcran.bloque = false. */
  function amFull() {
    var onA = on('amPleinEcran'), de = document.documentElement;
    de.classList.toggle('hmx-amf', onA);
    var v = LANG_FR() ? '"‹ Retour"' : '"‹ Back"';
    if (onA && de.style.getPropertyValue('--hmx-back') !== v) de.style.setProperty('--hmx-back', v);
  }

  /* v27 — haut de page dans un cadre fixe (sans grand cadre derrière),
     héros fixe dans les pages plein écran, et conversation Amicable ouverte
     DANS la page (comme les plaintes) au lieu d'une fenêtre à part.
     RÈGLE D'OR : la conversation est la même (messages, envoi, boutons) ; on
     la place seulement dans la page. Débloquer : SW.cadresFixes.bloque = false. */
  var amRow = null;
  window.addEventListener('click', function (e) {
    var r = e.target && e.target.closest && e.target.closest('#hmx-tkp .hm-am-row');
    if (r && !e.target.closest('.hm-am-arch')) amRow = r.getAttribute('data-id');
  }, true);
  function framesDesign() {
    var onC = on('cadresFixes');
    document.documentElement.classList.toggle('hmx-cf', onC);
    var page = document.getElementById('hmx-tkp'), ov = document.getElementById('hm-am-ov');
    if (!onC) return;
    if (!on('chatPlein') && ov && page && page._am && !ov.classList.contains('hmx-am-inline')) {
      var row = amRow && page.querySelector('.hm-am-row[data-id="' + amRow.replace(/"/g, '') + '"]');
      var list = page.querySelector('#hm-am-list');
      if (row) { row.classList.add('hmx-am-hide'); row.parentNode.insertBefore(ov, row.nextSibling); }
      else if (list) list.insertBefore(ov, list.firstChild);
      ov.classList.add('hmx-am-inline');
    }
    if (page && !ov) page.querySelectorAll('.hm-am-row.hmx-am-hide').forEach(function (r) { r.classList.remove('hmx-am-hide'); });
    if (ov && ov.classList.contains('hmx-am-inline') && !page) ov.remove();
  }

  /* v28 — Plaintes + Amicable : plus de cadre du haut ; une conversation
     (plainte ou Amicable) s'ouvre tout de suite en plein écran, comme un chat,
     sur ordinateur et mobile. RÈGLE D'OR : mêmes messages, même envoi ; on
     ouvre seulement sans attendre et en plein écran. Débloquer :
     SW.chatPlein.bloque = false. */
  var tkWasOpen = null;
  document.addEventListener('click', function (e) {
    var sm = on('chatPlein') && e.target && e.target.closest && e.target.closest('#hmx-tkp details.tk-item > summary');
    tkWasOpen = sm ? { d: sm.parentNode, open: sm.parentNode.open } : null;
  }, true);
  document.addEventListener('click', function () {
    var w = tkWasOpen; tkWasOpen = null;
    if (w && !w.open) setTimeout(function () { if (!w.d.open) w.d.open = true; }, 0);
  });
  function chatFull() {
    var onC = on('chatPlein'), de = document.documentElement;
    de.classList.toggle('hmx-chatp', onC);
    if (onC) { var v = LANG_FR() ? '"‹ Retour"' : '"‹ Back"'; if (de.style.getPropertyValue('--hmx-back') !== v) de.style.setProperty('--hmx-back', v); }
  }

  /* v29 — Plaintes : « New complaint » et « Technical issue » rangés dans un
     menu « Nouvelle demande » ; Open / Technical / Closed se déroulent sur
     place ; Amicable : chaque catégorie se déroule sur place ; un clic sur un
     message l'ouvre tout de suite en plein écran. RÈGLE D'OR : mêmes listes,
     mêmes formulaires, mêmes conversations ; on les range seulement
     autrement. Débloquer : SW.menuDeroulant.bloque = false. */
  function burgerClose() { var d = document.getElementById('hmx-tkm'); if (!d) return; d.classList.remove('on'); setTimeout(function () { d.remove(); }, 220); }
  function burgerOpen(list, items) {
    burgerClose();
    var fr = LANG_FR(), d = document.createElement('div'); d.id = 'hmx-tkm'; d.setAttribute('data-hm-noblur', '');
    d.innerHTML = '<div class="hmx-tkm-ov"></div><div class="hmx-tkm-p" role="dialog" aria-modal="true"><button type="button" class="hmx-tkm-x" aria-label="Close">&times;</button>' +
      '<h3>' + (fr ? 'Nouvelle demande' : 'New request') + '</h3><p>' + (fr ? 'Choisissez le type de demande. Notre équipe vous répond au plus vite.' : 'Choose the type of request. Our team replies as fast as possible.') + '</p>' +
      '<div class="hmx-tkm-list">' + items + '</div></div>';
    d._list = list;
    d.addEventListener('click', function (e) {
      if (e.target.classList.contains('hmx-tkm-ov') || e.target.closest('.hmx-tkm-x')) { burgerClose(); return; }
      var g = e.target.closest('button[data-go]'); if (!g) return;
      var real = list.querySelector(':scope > button[data-hmx="' + g.getAttribute('data-go') + '"]');
      burgerClose(); if (real) real.click();
    });
    document.body.appendChild(d); requestAnimationFrame(function () { d.classList.add('on'); });
  }
  function menuDesign() {
    var onM = on('menuDeroulant');
    document.documentElement.classList.toggle('hmx-md', onM);
    if (!onM) return;
    var fr = LANG_FR();
    TK_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var list = z.querySelector('.hm-tk.hmx-tkx > .hmx-tkl'); if (!list || list.getAttribute('data-md')) return;
      var root = list.parentNode; list.setAttribute('data-md', '1');
      var nb = list.querySelector('button[data-hmx="new"]'), tb = list.querySelector('button[data-hmx="technical"]');
      var bar = document.createElement('div'); bar.className = 'hmx-burgerbar';
      bar.innerHTML = '<button type="button" class="hmx-burger"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg><b>' + (fr ? 'Nouvelle demande' : 'New request') + '</b></button>';
      list.insertBefore(bar, list.firstChild);
      var items = [nb, tb].filter(Boolean).map(function (b) { return '<button type="button" data-go="' + b.getAttribute('data-hmx') + '">' + b.innerHTML + '</button>'; }).join('');
      bar.querySelector('.hmx-burger').addEventListener('click', function () { burgerOpen(list, items); });
      ['open', 'tech', 'closed'].forEach(function (g) {
        var row = list.querySelector('button[data-hmx="' + g + '"]'), dr = root.querySelector('details[data-drawer="' + g + '"]');
        if (row && dr) { row.parentNode.insertBefore(dr, row.nextSibling); dr.open = true; }
      });
    });
    AM_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var list = z.querySelector('.hm-tk.hmx-tkx > .hmx-tkl'); if (!list) return;
      list.setAttribute('data-md', '1');
    });
  }
  window.addEventListener('click', function (e) {
    if (!on('menuDeroulant') || !e.target || !e.target.closest) return;
    var sb = e.target.closest('.hmx-tkl .hmx-subm button[data-go]');
    if (sb) {
      e.preventDefault(); e.stopImmediatePropagation();
      var list = sb.closest('.hmx-tkl'), real = list.querySelector(':scope > button[data-hmx="' + sb.getAttribute('data-go') + '"]');
      list.querySelectorAll(':scope > button.hmx-exp').forEach(function (x) { x.classList.remove('hmx-exp'); });
      if (real) real.click();
      return;
    }
    var row = e.target.closest('.hmx-tkl[data-md] > button[data-hmx]');
    if (row) {
      var k = row.getAttribute('data-hmx'); if (k === 'new' || k === 'technical') return;
      e.preventDefault(); e.stopImmediatePropagation();
      var lst = row.parentNode, was = row.classList.contains('hmx-exp');
      lst.querySelectorAll(':scope > button.hmx-exp').forEach(function (x) { x.classList.remove('hmx-exp'); });
      if (was) return;
      row.classList.add('hmx-exp');
      var amList = lst.parentNode.querySelector('#hm-am-list');
      if (amList && lst.closest('.hm-tk').querySelector('#hm-am-filters')) {
        var fb = lst.parentNode.querySelector('#hm-am-filters .tk-filter[data-f="' + k + '"]'); if (fb) fb.click();
        lst.insertBefore(amList, row.nextSibling);
      }
      var dr = row.nextElementSibling; if (dr && dr.tagName === 'DETAILS') dr.open = true;
      return;
    }
    /* un message de plainte : ouverture directe en plein écran */
    var sm = e.target.closest('.hmx-tkl details.tk-item > summary');
    if (sm && !sm.parentNode.open && !document.getElementById('hmx-tkp') && !e.target.closest('.hmx-tkdel')) {
      var zone = sm.closest('#' + TK_ZONES.join(',#'));
      if (zone) { fullOpen(zone, 'chat', '', ''); tkWasOpen = { d: sm.parentNode, open: false }; }
    }
  }, true);
  document.addEventListener('toggle', function (e) {
    var d = e.target; if (!d || !d.classList || !d.classList.contains('tk-item') || d.open) return;
    var p = document.getElementById('hmx-tkp'); if (p && p.getAttribute('data-show') === 'chat') setTimeout(fullClose, 0);
  }, true);

  /* v31 — espace créatrice : texte des Rules et charte « Live & Private
     show » floutés avec le casque « Legal update in progress » (comme les
     chapitres verrouillés) ; Coach : le sujet « Tips & growing your page »
     a le même cadenas que côté membre. RÈGLE D'OR : rien n'est supprimé ;
     on recouvre seulement. Débloquer : SW.verrousCreatrice.bloque = false. */
  function creatorLocks() {
    var onV = on('verrousCreatrice');
    var boxes = [];
    var rp = document.getElementById('my-tab-panel-rules');
    if (rp) {
      var lb = rp.querySelector('.apply-legal-box'); if (lb) boxes.push(lb);
      var sd = document.getElementById('my-signed-docs-zone');
      var card = sd && sd.querySelector(':scope > div'); if (card) boxes.push(card);
    }
    boxes.forEach(function (b) {
      var has = b.querySelector(':scope > .hmx-lockover');
      if (onV && !has) {
        b.classList.add('hmx-lockbox');
        var o = document.createElement('div'); o.className = 'hmx-lockover'; o.setAttribute('data-hm-noblur', '');
        o.innerHTML = '<span class="hmcn-badge"><img src="' + HELMET + '" alt=""><span class="hmcn-tx"><b>Legal update in progress</b><i>HoneymoonCherry team</i></span></span>';
        b.appendChild(o);
      } else if (!onV && has) { has.remove(); b.classList.remove('hmx-lockbox'); }
    });
    if (onV) {
      document.querySelectorAll('.coach-theme-btn[data-theme="tips"]:not(.hmcn-theme-lock)').forEach(function (b) {
        b.classList.add('hmcn-theme-lock');
        var o = document.createElement('span'); o.className = 'hmcn-theme-over'; o.setAttribute('data-hm-noblur', '');
        o.innerHTML = '<img src="' + PADLOCK_IMG + '" alt=""><span><b>A new feature is on the way</b><i>We\'re crafting it for you</i></span>';
        b.appendChild(o);
      });
    }
  }
  window.addEventListener('click', function (e) {
    if (!on('verrousCreatrice') || !e.target || !e.target.closest) return;
    if (e.target.closest('.hmx-lockbox')) { e.preventDefault(); e.stopImmediatePropagation(); pop(true); return; }
    if (e.target.closest('.coach-theme-btn[data-theme="tips"].hmcn-theme-lock')) { e.preventDefault(); e.stopImmediatePropagation(); popLock(); }
  }, true);

  /* v32 — Plaintes (membre et créatrice) :
     1) Open complaints et Technical issues sont déjà ouverts à l'arrivée, avec
        les messages de chaque plainte affichés tout de suite ;
     2) dans « Reason », les motifs liés à la cam, au live et au paiement sont
        floutés avec le cadenas (non choisissables) et de nouveaux motifs
        adaptés au site simplifié (chat + photos / vidéos gratuites) sont
        ajoutés en tête de liste.
     RÈGLE D'OR : aucun motif n'est supprimé ; on floute seulement.
     Débloquer : SW.motifsSimplifies.bloque = false. */
  var TK_LOCKED = ['refund', 'payment', 'content', 'techLive', 'techPayment'];
  var TK_NEW = {
    chatMsg:    { type: 'complaint', sev: 'high',   fr: 'Message déplacé dans le chat', en: 'Inappropriate message in the chat', guide: 'behavior' },
    mediaBad:   { type: 'complaint', sev: 'high',   fr: 'Photo ou vidéo inappropriée', en: 'Inappropriate photo or video', guide: 'behavior' },
    fakeProfile:{ type: 'complaint', sev: 'normal', fr: 'Faux profil ou informations trompeuses', en: 'Fake profile or misleading information', guide: 'stolen' },
    spam:       { type: 'complaint', sev: 'normal', fr: 'Spam ou publicité non souhaitée', en: 'Spam or unwanted advertising', guide: 'other' },
    techChat:   { type: 'technical', sev: 'tech',   fr: 'Chat ou messages qui ne marchent pas', en: 'Chat or messages not working', guide: 'tech' },
    techMedia:  { type: 'technical', sev: 'tech',   fr: 'Photos ou vidéos qui ne s\'affichent pas', en: 'Photos or videos not loading', guide: 'tech' }
  };
  var tkCatsDone = false;
  function tkCats() {
    if (tkCatsDone || typeof HM_TK_CATS === 'undefined') return;
    tkCatsDone = true;
    var old = {}; Object.keys(HM_TK_CATS).forEach(function (k) { old[k] = HM_TK_CATS[k]; delete HM_TK_CATS[k]; });
    ['chatMsg', 'mediaBad', 'fakeProfile', 'spam'].forEach(function (k) { HM_TK_CATS[k] = TK_NEW[k]; });
    Object.keys(old).forEach(function (k) { if (old[k].type === 'complaint') HM_TK_CATS[k] = old[k]; });
    ['techChat', 'techMedia'].forEach(function (k) { HM_TK_CATS[k] = TK_NEW[k]; });
    Object.keys(old).forEach(function (k) { if (old[k].type !== 'complaint') HM_TK_CATS[k] = old[k]; });
  }
  function tkUid() { try { var w = (typeof hmTkWho === 'function') && hmTkWho(); return (w && w.uid) || 'x'; } catch (e) { return 'x'; } }
  function tkHidden() { try { return JSON.parse(localStorage.getItem('hmx_tk_hid_' + tkUid()) || '[]'); } catch (e) { return []; } }
  function tkItemId(it) { var n = it.querySelector(':scope > summary .tk-num'); return n ? n.textContent.trim() : ''; }
  function tkCounts(list) {
    list.querySelectorAll(':scope > details[data-drawer]').forEach(function (dr) {
      var n = dr.querySelectorAll('details.tk-item:not(.hmx-tkhid)').length;
      setCount(list.querySelector(':scope > button[data-hmx="' + dr.getAttribute('data-drawer') + '"]'), n);
      var c = dr.querySelector('.tk-count'); if (c && c.textContent !== String(n)) c.textContent = n;
    });
  }
  window.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.hmx-tkdel'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var it = b.closest('details.tk-item'); if (!it) return;
    var fr = LANG_FR();
    var w = document.createElement('div'); w.id = 'hmcn-sheet'; w.setAttribute('data-hm-noblur', '');
    w.innerHTML = '<div class="hmcn-sh-in"><div class="hmcn-sh-list"><div class="hmcn-sh-t">' + (fr ? 'Effacer cette plainte de ta liste ? L\'équipe garde le dossier.' : 'Remove this complaint from your list? Our team keeps the record.') + '</div><button type="button" class="hmx-delok" style="color:#ff6b6b;justify-content:center"><span>' + (fr ? 'Effacer' : 'Delete') + '</span></button></div><button type="button" class="hmcn-sh-x">' + (fr ? 'Annuler' : 'Cancel') + '</button></div>';
    function close() { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 220); }
    w.addEventListener('click', function (ev) {
      if (ev.target.closest('.hmx-delok')) {
        var h = tkHidden(), id = tkItemId(it); if (id && h.indexOf(id) < 0) h.push(id);
        try { localStorage.setItem('hmx_tk_hid_' + tkUid(), JSON.stringify(h)); } catch (x) {}
        it.classList.add('hmx-tkhid'); var l = it.closest('.hmx-tkl'); if (l) tkCounts(l); close(); return;
      }
      if (ev.target === w || ev.target.classList.contains('hmcn-sh-x')) close();
    });
    document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); });
  }, true);
  /* v34 — messages des plaintes visibles tout de suite à l'ouverture (ordi + mobile).
     On charge les messages en avance (dès que la liste s'affiche) et on garde
     une copie ; au clic le chat s'ouvre déjà rempli, sans attente.
     RÈGLE D'OR : seul l'affichage est accéléré ; tickets.v4.js n'est pas modifié. */
  var tkPre = {};
  function tkWrapSummary() {
    if (typeof hmTkSummaryHtml !== 'function' || hmTkSummaryHtml._hmx) return;
    var orig = hmTkSummaryHtml;
    var w = function (id, t, viewer) { var h = orig.apply(this, arguments); return viewer === 'user' ? h.replace('<summary>', '<summary data-hmx-id="' + String(id).replace(/"/g, '') + '">') : h; };
    w._hmx = true; hmTkSummaryHtml = w;
  }
  function tkCacheGet(id) {
    try { if (typeof hmTkThreadCache !== 'undefined' && hmTkThreadCache[id]) return hmTkThreadCache[id]; } catch (e) {}
    try { return localStorage.getItem('hmx_tkc_' + id) || ''; } catch (e) { return ''; }
  }
  function tkPrefetch(it, role) {
    var sm = it.querySelector(':scope > summary[data-hmx-id]'); if (!sm) return;
    var id = sm.getAttribute('data-hmx-id'), th = it.querySelector('.tk-thread');
    var c = tkCacheGet(id);
    if (c && th && !th.innerHTML.trim()) th.innerHTML = c;
    if (tkPre[id] && Date.now() - tkPre[id] < 60000) return;
    tkPre[id] = Date.now();
    try {
      var who = typeof hmTkWho === 'function' && hmTkWho(role); if (!who || typeof hmTkThreadHtml !== 'function') return;
      who.dbInst.collection('tickets').doc(id).collection('messages').orderBy('createdAt', 'asc').get().then(function (q) {
        var html = hmTkThreadHtml(q.docs.map(function (m) { return m.data(); }), 'user');
        try { if (typeof hmTkThreadCache !== 'undefined') hmTkThreadCache[id] = html; } catch (e) {}
        try { localStorage.setItem('hmx_tkc_' + id, html); } catch (e) {}
        var t2 = it.isConnected && it.querySelector('.tk-thread');
        if (t2 && t2.innerHTML !== html && !it.open) t2.innerHTML = html;
      }).catch(function () {});
    } catch (e) {}
  }
  /* au clic : si les messages sont déjà là, la conversation s'ouvre tout de suite */
  window.addEventListener('click', function (e) {
    if (!on('motifsSimplifies')) return;
    var sm = e.target.closest && e.target.closest('details.tk-item > summary[data-hmx-id]');
    if (!sm || e.target.closest('.hmx-tkdel')) return;
    var d = sm.parentNode; if (d.open) return;
    var th = d.querySelector('.tk-thread'), c = tkCacheGet(sm.getAttribute('data-hmx-id'));
    if (th && c && !th.innerHTML.trim()) th.innerHTML = c;
    if (th && th.innerHTML.trim() && !/tk-empty/.test(th.innerHTML.slice(0, 40))) {
      setTimeout(function () { if (!d.open) d.open = true; th.scrollTop = th.scrollHeight; }, 0);
    }
  }, true);
  function reasonsDesign() {
    if (!on('motifsSimplifies')) return;
    tkCats(); tkWrapSummary();
    document.querySelectorAll('.hm-tk .tk-form select.tk-f-cat:not(.hmcn-sel)').forEach(function (cs) {
      Array.prototype.forEach.call(cs.options, function (o) { if (TK_LOCKED.indexOf(o.value) > -1) { o.disabled = true; o.setAttribute('data-hmx-lock', '1'); } });
      if (cs.options[cs.selectedIndex] && cs.options[cs.selectedIndex].disabled) {
        for (var i = 0; i < cs.options.length; i++) if (!cs.options[i].disabled) { cs.selectedIndex = i; break; }
      }
      cs.classList.add('hmcn-sel');
      var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'hmcn-sel-btn hmx-catbtn';
      var lab = function () { var o = cs.options[cs.selectedIndex]; bt.innerHTML = '<span>' + (o ? o.text.replace(/</g, '&lt;') : '') + '</span><i>⌄</i>'; };
      lab(); cs.addEventListener('change', lab);
      cs.parentNode.insertBefore(bt, cs.nextSibling);
      bt.addEventListener('click', function () { sheet(cs, lab, LANG_FR() ? 'Motif' : 'Reason'); });
    });
    /* messages affichés dès l'ouverture de la page */
    TK_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var list = z.querySelector('.hm-tk.hmx-tkx > .hmx-tkl[data-md]'); if (!list) return;
      if (!list.getAttribute('data-auto')) {
        list.setAttribute('data-auto', '1');
        ['open', 'tech'].forEach(function (g) { var r = list.querySelector(':scope > button[data-hmx="' + g + '"]'); if (r) r.classList.add('hmx-exp'); });
      }
      list.querySelectorAll(':scope > details[data-drawer]').forEach(function (d) { d.setAttribute('data-hmcn-init', '1'); d.open = true; });
      /* v33 — liste comme les messages : on clique la plainte, le chat s'ouvre en un seul écran.
         Corbeille sur les plaintes finies ou résolues (masquées de SA liste ; l'équipe garde le dossier). */
      document.documentElement.classList.add('hmx-tkflat');
      var fr0 = LANG_FR();
      list.querySelectorAll(':scope > details[data-drawer] details.tk-item').forEach(function (it) {
        ['margin:0 0 10px', 'border-radius:18px', 'overflow:hidden'].forEach(function (p) { var k = p.split(':'); if (it.style.getPropertyValue(k[0]) !== k[1]) it.style.setProperty(k[0], k[1], 'important'); });
        var sm = it.querySelector(':scope > summary'); if (!sm || sm.querySelector('.hmx-tkhd')) return;
        var tech = it.closest('details[data-drawer]').getAttribute('data-drawer') === 'tech' || /^(Bug|Live|Login|Payment blocked|Other technical|Chat or|Photos or|Connexion|Paiement bloqué|Autre problème|Chat ou|Photos ou)/.test(((sm.querySelector('.tk-subj') || {}).textContent || ''));
        var h = document.createElement('span'); h.className = 'hmx-tkhd' + (tech ? ' t' : '');
        h.innerHTML = '<i>' + (tech ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>' : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>') + '</i><b>' + (tech ? (fr0 ? 'Problème technique' : 'Technical issue') : (fr0 ? 'Plainte' : 'Complaint')) + '</b>';
        var n = sm.querySelector('.tk-num'); sm.insertBefore(h, n || sm.firstChild);
        if (n) h.appendChild(n);
      });
      var role = zid === 'member-tickets-zone' ? 'member' : 'creator';
      list.querySelectorAll(':scope > details[data-drawer] details.tk-item').forEach(function (it) { tkPrefetch(it, role); });
      var hid = tkHidden();
      list.querySelectorAll(':scope > details[data-drawer] details.tk-item').forEach(function (it) {
        var id = tkItemId(it);
        if (id && hid.indexOf(id) > -1) { it.classList.add('hmx-tkhid'); return; }
        var dr = it.closest('details[data-drawer]');
        if (dr && dr.getAttribute('data-drawer') === 'closed' && !it.querySelector(':scope > summary .hmx-tkdel')) {
          var b = document.createElement('span'); b.className = 'hmx-tkdel'; b.setAttribute('role', 'button');
          b.title = LANG_FR() ? 'Effacer' : 'Delete';
          b.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>';
          it.querySelector(':scope > summary').appendChild(b);
        }
      });
      tkCounts(list);
    });
  }

  /* v35 — Amicable : exactement la même page que les plaintes (ordi + mobile,
     membre + créatrice) : une seule liste sans tiroirs, titre « Amicable » +
     nom, clic → chat plein écran déjà rempli, corbeille sur les chats réglés
     (masqués de SA liste ; l'équipe garde tout).
     RÈGLE D'OR : amicable.v1.js n'est pas modifié ; on masque seulement les
     tiroirs. Débloquer : SW.amListe.bloque = false. */
  var amPre = {};
  function amHidden() { try { return JSON.parse(localStorage.getItem('hmx_am_hid_' + tkUid()) || '[]'); } catch (e) { return []; } }
  function amCache(id) { if (typeof amHtml !== 'undefined' && amHtml[id]) return amHtml[id]; try { return localStorage.getItem('hmx_amc_' + id) || ''; } catch (e) { return ''; } }
  /* v36 — messages Amicable gardés « en direct » pour chaque chat de la liste :
     à l'ouverture, Firebase les donne tout de suite (aucun temps de chargement). */
  var amLive = {}, amHtml = {}, amDoc = {}, amDocU = {}, amOpenRole = 'member';
  function amPrefetch(id, role) {
    if (!id || amLive[id]) return;
    try {
      var who = typeof hmAmWho === 'function' && hmAmWho(role); if (!who || typeof hmAmMsgHtml !== 'function') return;
      if (!amDocU[id]) amDocU[id] = who.dbInst.collection('amicable').doc(id).onSnapshot(function (d) { if (d.exists) amDoc[id] = d.data(); }, function () { amDocU[id] = null; });
      amLive[id] = who.dbInst.collection('amicable').doc(id).collection('messages').orderBy('createdAt', 'asc').onSnapshot(function (q) {
        if (!q.docs.length && q.metadata && q.metadata.fromCache) return;
        var html = q.docs.map(function (m) { return hmAmMsgHtml(m.data(), role); }).join('');
        if (!html) return;
        amHtml[id] = html;
        try { localStorage.setItem('hmx_amc_' + id, html); } catch (e) {}
      }, function () { amLive[id] = null; });
    } catch (e) {}
  }
  function amLiveClean(ids) {
    Object.keys(amLive).forEach(function (id) {
      if (ids.indexOf(id) < 0 && amLive[id] && amOpenId !== id) { try { amLive[id](); } catch (e) {} delete amLive[id]; try { amDocU[id] && amDocU[id](); } catch (e) {} delete amDocU[id]; }
    });
  }
  var amOpenId = null;
  window.addEventListener('click', function (e) {
    if (!on('amListe') || !e.target.closest) return;
    var del = e.target.closest('.hmx-amdel');
    if (del) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var row = del.closest('.hm-am-row'); if (!row) return;
      var fr = LANG_FR();
      var w = document.createElement('div'); w.id = 'hmcn-sheet'; w.setAttribute('data-hm-noblur', '');
      w.innerHTML = '<div class="hmcn-sh-in"><div class="hmcn-sh-list"><div class="hmcn-sh-t">' + (fr ? 'Effacer ce chat de ta liste ? L\'équipe garde le dossier.' : 'Remove this chat from your list? Our team keeps the record.') + '</div><button type="button" class="hmx-delok" style="color:#ff6b6b;justify-content:center"><span>' + (fr ? 'Effacer' : 'Delete') + '</span></button></div><button type="button" class="hmcn-sh-x">' + (fr ? 'Annuler' : 'Cancel') + '</button></div>';
      var close = function () { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 220); };
      w.addEventListener('click', function (ev) {
        if (ev.target.closest('.hmx-delok')) {
          var h = amHidden(), id = row.getAttribute('data-id'); if (id && h.indexOf(id) < 0) h.push(id);
          try { localStorage.setItem('hmx_am_hid_' + tkUid(), JSON.stringify(h)); } catch (x) {}
          row.classList.add('hmx-tkhid'); close(); return;
        }
        if (ev.target === w || ev.target.classList.contains('hmcn-sh-x')) close();
      });
      document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); });
      return;
    }
    var r = e.target.closest('.hm-tk.hmx-amlist .hm-am-row');
    if (r) { amOpenId = r.getAttribute('data-id'); amOpenRole = r.closest('#my-amicable-zone') ? 'creator' : 'member'; }
  }, true);
  /* chat ouvert : messages déjà là (copie), titre et statut tout de suite */
  /* v37 — la carte Amicable s'ouvre COMPLÈTE d'un coup (titre, consigne,
     messages, boutons) : tout est déjà en mémoire. Si rien n'est encore
     prêt, la carte attend d'être complète au lieu d'afficher « Chargement… »
     puis le texte. RÈGLE D'OR : messages, envoi et boutons d'origine
     inchangés (les vrais boutons remplacent la copie dès qu'ils arrivent). */
  function amStore(k, v) { try { if (v && localStorage.getItem(k) !== v) localStorage.setItem(k, v); } catch (e) {} }
  function amGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function amFill() {
    if (!on('amListe')) return;
    var ov = document.getElementById('hm-am-ov');
    if (!ov) { amOpenId = null; return; }
    if (!amOpenId) { ov.classList.add('hmx-ready'); return; }
    var id = amOpenId, role = amOpenRole, d = amDoc[id];
    var mb = ov.querySelector('#hm-am-msgs'), c = amCache(id);
    if (mb && c && mb.querySelector(':scope > .hm-am-empty')) { mb.innerHTML = c; mb.scrollTop = mb.scrollHeight; }
    var st = d && typeof HM_AM_STATUS !== 'undefined' ? (HM_AM_STATUS[d.status] || HM_AM_STATUS.open) : null;
    var t = ov.querySelector('#hm-am-title'), sub = ov.querySelector('#hm-am-sub'), ch = ov.querySelector('#hm-am-chip');
    var row = document.querySelector('.hm-am-row[data-id="' + id.replace(/"/g, '') + '"]');
    if (t && t.textContent === '…') { var tt = d ? ((d.subject && d.subject.title) || '') : ''; if (!tt && row && row.querySelector('.r-main b')) tt = row.querySelector('.r-main b').textContent; if (tt) t.textContent = tt; }
    if (sub && !sub.textContent && d) sub.textContent = (d.memberName || '—') + ' ↔ ' + (d.creatorName || '—') + (d.subject && d.subject.price ? ' · ' + d.subject.price + ' €' : '');
    if (ch && ch.textContent === '…') {
      if (st) { ch.textContent = LANG_FR() ? st.fr : st.en; ch.style.background = st.color; }
      else if (row && row.querySelector('.hm-am-chip')) { var rc = row.querySelector('.hm-am-chip'); ch.textContent = rc.textContent; ch.style.background = rc.style.background; }
    }
    var note = ov.querySelector('#hm-am-note'), foot = ov.querySelector('#hm-am-foot');
    var nk = 'hmx_amn_' + role + '_' + (LANG_FR() ? 'fr' : 'en'), fk = 'hmx_amf_' + role + '_' + (LANG_FR() ? 'fr' : 'en') + '_' + (d ? d.status : '');
    if (note) { if (!note.innerHTML.trim()) { var nc = amGet(nk); if (nc) { note.innerHTML = nc; note.setAttribute('data-hmx-copy', '1'); } } else if (!note.getAttribute('data-hmx-copy')) amStore(nk, note.innerHTML); }
    if (foot) {
      if (!foot.innerHTML.trim()) { var fc = d && amGet(fk); if (fc) { foot.innerHTML = fc; foot.setAttribute('data-hmx-copy', '1'); } }
      else if (foot.getAttribute('data-hmx-copy') && foot.querySelector('#hm-am-send') && !foot.querySelector('#hm-am-send').onclick && foot._hmxReal) {}
    }
    /* copie des vrais boutons (pour la prochaine fois) : seulement ceux d'origine */
    if (foot && foot.innerHTML.trim() && !foot.getAttribute('data-hmx-copy') && d) { var inp = foot.querySelector('#hm-am-input'); var html = foot.innerHTML; if (!inp || !inp.value) amStore(fk, html); }
    var ready = !!(mb && !mb.querySelector(':scope > .hm-am-empty') && mb.innerHTML.trim()) || (mb && /hm-am-empty/.test(mb.innerHTML) && !/Chargement|Loading/.test(mb.textContent));
    if (ready && foot && !foot.innerHTML.trim()) ready = false;
    if (ready && !ov.classList.contains('hmx-ready')) { ov.classList.add('hmx-ready'); if (mb) mb.scrollTop = mb.scrollHeight; }
    if (!ov._hmxT) ov._hmxT = setTimeout(function () { ov.classList.add('hmx-ready'); }, 2500);
    var box = ov.querySelector('.hm-am-box'); if (box && box.style.visibility) box.style.visibility = '';
  }
  function amListDesign() {
    var onL = on('amListe');
    document.documentElement.classList.toggle('hmx-amflat', onL);
    if (!onL) return;
    var fr = LANG_FR(), hid = amHidden(), seen = [];
    var lab = {}; if (typeof HM_AM_STATUS !== 'undefined') Object.keys(HM_AM_STATUS).forEach(function (k) { lab[HM_AM_STATUS[k].fr] = k; lab[HM_AM_STATUS[k].en] = k; });
    AM_ZONES.forEach(function (zid) {
      var z = document.getElementById(zid); if (!z) return;
      var root = z.querySelector(':scope > .hm-tk.hmx-tkx'); if (!root) return;
      var list = root.querySelector(':scope > .hmx-tkl'), am = z.querySelector('#hm-am-list'); if (!list || !am) return;
      root.classList.add('hmx-amlist');
      var filt = root.querySelector('#hm-am-filters'), all = filt && filt.querySelector('.tk-filter[data-f="all"]');
      if (all && !all.classList.contains('active')) all.click();
      if (am.parentNode !== list && !document.getElementById('hmx-tkp')) list.appendChild(am);
      var role = zid === 'member-amicable-zone' ? 'member' : 'creator';
      am.querySelectorAll('.hm-am-row').forEach(function (r) {
        var id = r.getAttribute('data-id') || ''; seen.push(id);
        if (hid.indexOf(id) > -1) { r.classList.add('hmx-tkhid'); return; }
        var ch = r.querySelector('.hm-am-chip'), k = ch && lab[ch.textContent.trim()];
        r.classList.toggle('hmx-amdone', k === 'resolved');
        amPrefetch(id, role);
        if (r.querySelector('.hmx-tkhd')) return;
        var sp = r.querySelector('.r-main > span'), parts = sp ? sp.textContent.split(' · ') : [];
        var h = document.createElement('span'); h.className = 'hmx-tkhd a';
        h.innerHTML = '<i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 17l2 2a1 1 0 1 0 3-3"/><path d="M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="M21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/></svg></i><b>Amicable</b><em>' + esc(parts[0] || '') + '</em>';
        r.insertBefore(h, r.firstChild);
        var dt = document.createElement('span'); dt.className = 'hmx-amdate'; dt.textContent = parts.slice(1).join(' · ');
        r.appendChild(dt);
        if (k === 'resolved') { var d = document.createElement('span'); d.className = 'hmx-tkdel hmx-amdel'; d.setAttribute('role', 'button'); d.title = fr ? 'Effacer' : 'Delete'; d.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>'; r.appendChild(d); }
      });
    });
    if (document.querySelector('#hm-am-list')) amLiveClean(seen);
    amFill();
  }

  /* v38 — Amicable bloqué (cadenas, comme Collection) : menus membre + créatrice.
     Au clic → « A new feature is on the way ». Rien supprimé.
     Débloquer : SW.amicableBloc.bloque = false. */
  function amicableLock() {
    if (!on('amicableBloc')) return;
    ['member-tab-amicable', 'my-tab-btn-amicable'].forEach(function (id) {
      var t = document.getElementById(id); if (!t || t.querySelector('.hmcn-col-badge')) return;
      t.classList.add('hmcn-am-off');
      var bg = document.createElement('span'); bg.className = 'hmcn-col-badge'; bg.setAttribute('data-hm-noblur', '');
      bg.innerHTML = '<img src="' + PADLOCK_IMG + '" alt="">A new feature is on the way';
      var lbl = t.querySelector('.hm-tab-lbl');
      if (!lbl) { lbl = document.createElement('span'); lbl.className = 'hm-tab-lbl hmcn-am-lbl'; Array.prototype.slice.call(t.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.textContent.trim()) lbl.appendChild(n); }); var ic = t.querySelector('.my-tab-icon'); t.insertBefore(lbl, ic ? ic.nextSibling : t.firstChild); }
      lbl.appendChild(bg);
    });
  }
  document.addEventListener('click', function (e) {
    if (!on('amicableBloc') || !e.target.closest) return;
    if (e.target.closest('#member-tab-amicable, #my-tab-btn-amicable')) { e.preventDefault(); e.stopImmediatePropagation(); popLock(); }
  }, true);

  /* v40 — Chat privé : deux styles au choix, A (blanc satin + cerises) et
     B (noir velours + cerises). Bouton lune / soleil dans le haut du chat ;
     le choix reste mémorisé sur l'appareil. RÈGLE D'OR : seules les couleurs
     et le décor changent ; messages, boutons et envoi sont ceux d'origine.
     Débloquer (revenir au chat actuel) : SW.chatThemes.bloque = false. */
  function chatTheme() { try { return localStorage.getItem('hmx_chat_theme') === 'b' ? 'b' : 'a'; } catch (e) { return 'a'; } }
  var MOON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function chatThemes() {
    var m = document.getElementById('chat-modal'); if (!m) return;
    var onT = on('chatThemes');
    var th = chatTheme();
    m.classList.toggle('hmx-th-a', onT && th === 'a');
    m.classList.toggle('hmx-th-b', onT && th === 'b');
    if (!onT) return;
    var hd = m.querySelector('.chat-header');
    var bt = document.getElementById('hmx-chat-th');
    if (hd && !bt) {
      bt = document.createElement('button'); bt.type = 'button'; bt.id = 'hmx-chat-th'; bt.setAttribute('data-hm-noblur', '');
      var ref = hd.querySelector('#chat-cart-help-btn'); hd.insertBefore(bt, ref || null);
      bt.addEventListener('click', function () { try { localStorage.setItem('hmx_chat_theme', chatTheme() === 'a' ? 'b' : 'a'); } catch (e) {} chatThemes(); });
    }
    /* v45 — bouton « lien du site » à côté de l'ambiance (modèle seulement) :
       explique à la modèle d'envoyer ce lien à ses clients pour visiter le site
       et s'abonner à ses contenus privés. Débloquer : SW.chatLienSite.bloque = false. */
    var lk = document.getElementById('hmx-chat-link');
    if (hd && bt && !lk && on('chatLienSite')) {
      lk = document.createElement('button'); lk.type = 'button'; lk.id = 'hmx-chat-link'; lk.setAttribute('data-hm-noblur', '');
      lk.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>';
      hd.insertBefore(lk, bt);
      lk.addEventListener('click', linkPop);
    }
    if (lk) lk.title = LANG_FR() ? 'Ton lien à envoyer' : 'Your link to share';
    /* v53 — mobile : nom sous la flèche retour (à gauche), en entier, dans une pastille (le bloc d'origine est seulement déplacé).
       Débloquer : SW.chatNomPastille.bloque = false. */
    if (hd) {
      var av = hd.querySelector('#chat-header-avatar'), nm = hd.querySelector('#chat-header-name'), blk = nm && nm.parentNode, who = hd.querySelector('.hmx-who');
      if (on('chatNomPastille') && av && blk && !who) {
        who = document.createElement('div'); who.className = 'hmx-who';
        hd.insertBefore(who, blk); who.appendChild(blk); blk.classList.add('hmx-who-name');
      } else if (!on('chatNomPastille') && who && blk) {
        hd.insertBefore(blk, who); blk.classList.remove('hmx-who-name'); who.remove();
      }
      if (nm && nm.title !== nm.textContent) nm.title = nm.textContent;
    }
    if (bt) { var ic = th === 'a' ? MOON : SUN; if (bt.getAttribute('data-ic') !== th) { bt.innerHTML = ic; bt.setAttribute('data-ic', th); bt.title = th === 'a' ? (LANG_FR() ? 'Style noir' : 'Dark style') : (LANG_FR() ? 'Style blanc' : 'White style'); } }
    if (!document.getElementById('hmx-chat-deco')) { var dc = document.createElement('div'); dc.id = 'hmx-chat-deco'; dc.setAttribute('aria-hidden', 'true'); m.appendChild(dc); }
    var wrap = m.querySelector('.chat-body-wrap');
    var w = document.getElementById('hmx-chat-welcome');
    var fr = LANG_FR(), wt = '<b>' + (fr ? 'Bienvenue sur HoneyMoonCherry !' : 'Welcome to HoneyMoonCherry!') + '</b><i>' + (fr ? 'Un espace de discussion agréable, pour adultes uniquement.' : 'A pleasant place to chat, for adults only.') + ' ♡</i>';
    if (wrap && !w) { w = document.createElement('div'); w.id = 'hmx-chat-welcome'; w.innerHTML = '<span class="hx">♡</span>' + wt; wrap.parentNode.insertBefore(w, wrap); }
    else if (w && w.getAttribute('data-l') !== (fr ? 'fr' : 'en')) { w.innerHTML = '<span class="hx">♡</span>' + wt; }
    if (w) w.setAttribute('data-l', fr ? 'fr' : 'en');
    /* v44 — l'accueil « Welcome to HoneyMoonCherry » va dans la barre du haut
       (plus dans le chat). Débloquer : SW.chatV44.bloque = false. */
    if (w && on('chatV44') && hd && w.parentNode !== hd) { hd.insertBefore(w, hd.querySelector('#hmx-chat-th') || null); }
    else if (w && !on('chatV44') && wrap && w.parentNode !== wrap.parentNode) { wrap.parentNode.insertBefore(w, wrap); }
    if (m) m.classList.toggle('hmx-v44', on('chatV44'));
    document.body.classList.toggle('hmx-v45', on('chatLienSite'));
  }

  /* v41 — Chat : sujets plus clairs et phrases plus flirt (FR / EN), flèches
     ‹ › pour faire défiler les sujets sur ordinateur. RÈGLE D'OR : mêmes
     boutons de sujets ; seuls leur texte et la phrase proposée changent.
     Débloquer : SW.chatSujets.bloque = false. */
  var TOPICS = {
    day:          ['Ta journée', 'Your day', 'Salut toi 😊 Raconte-moi un peu ta journée, j\'ai envie de mieux te connaître…', 'Hey you 😊 Tell me a bit about your day, I\'d love to get to know you…'],
    travel:       ['Voyages', 'Travel', 'Si tu pouvais partir demain, tu choisirais quelle destination ? ✈️', 'If you could leave tomorrow, where would you go? ✈️'],
    music:        ['Musique', 'Music', 'Dis-moi ce que tu écoutes… et je te dirai qui tu es 😉🎵', 'Tell me what you listen to… and I\'ll tell you who you are 😉🎵'],
    movies:       ['Films & séries', 'Movies & shows', 'Quel film ou quelle série tu pourrais regarder encore et encore ? 🍿', 'Which movie or show could you watch again and again? 🍿'],
    desires:      ['Tes passions', 'Your passions', 'Qu\'est-ce qui te passionne vraiment dans la vie ? 🔥', 'What are you really passionate about? 🔥'],
    compliments:  ['Premier regard', 'First look', 'Qu\'est-ce qui t\'a donné envie de m\'écrire ? 😊', 'What made you want to message me? 😊'],
    teasing:      ['Petit jeu', 'Little game', 'Petit jeu pour faire connaissance : 2 vérités, 1 mensonge… à toi de commencer 😏', 'A little game to get to know each other: 2 truths, 1 lie… you start 😏'],
    secrets:      ['Anecdote', 'Fun fact', 'Raconte-moi une anecdote sur toi que peu de gens connaissent 🤫', 'Tell me a fun fact about you that few people know 🤫'],
    style:        ['Ton style', 'Your style', 'Plutôt chic, décontracté ou sportif ? Décris-moi ton style 👗', 'Classy, casual or sporty? Describe your style 👗'],
    dreams:       ['Tes rêves', 'Your dreams', 'C\'est quoi le rêve que tu aimerais réaliser un jour ? ✨', 'What\'s a dream you\'d love to make come true one day? ✨'],
    humor:        ['Humour', 'Humor', 'Qu\'est-ce qui te fait rire à coup sûr ? 😄', 'What always makes you laugh? 😄'],
    food:         ['Gourmandise', 'Sweet tooth', 'Sucré ou salé ? Et c\'est quoi ton péché mignon ? 🍓', 'Sweet or savory? And what\'s your guilty pleasure? 🍓'],
    perfectNight: ['Soirée idéale', 'Perfect evening', 'Pour toi, c\'est quoi une soirée parfaite ? 🌙', 'What does a perfect evening look like for you? 🌙'],
    memories:     ['Beau souvenir', 'Best memory', 'Quel est ton plus beau souvenir de vacances ? 💭', 'What\'s your best holiday memory? 💭'],
    wellness:     ['Détente', 'Relaxing', 'Comment tu te détends après une longue journée ? 🛁', 'How do you relax after a long day? 🛁'],
    nowPlaying:   ['En ce moment', 'Right now', 'Qu\'est-ce que tu écoutes ou regardes en ce moment ? 🎧', 'What are you listening to or watching right now? 🎧'],
    common:       ['Points communs', 'What we share', 'On cherche nos points communs ? Je commence… à toi après 💞', 'Shall we find what we have in common? I\'ll start… then you 💞'],
    weekend:      ['Ton week-end', 'Your weekend', 'Tu fais quoi de beau ce week-end ? 🥂', 'Any nice plans for the weekend? 🥂'],
    littleSecret: ['Petit secret', 'Little secret', 'Un petit secret sur toi contre un petit secret sur moi ? 🔑', 'A little secret about you for a little secret about me? 🔑'],
    reunion:      ['1er rendez-vous', 'First date', 'Ton premier rendez-vous idéal, il ressemblerait à quoi ? 💌', 'What would your ideal first date look like? 💌']
  };
  function chatTopicsDesign() {
    if (!on('chatSujets')) return;
    var row = document.getElementById('chat-topics-row'); if (!row) return;
    var fr = LANG_FR();
    row.querySelectorAll('.chat-topic-chip[data-key]').forEach(function (ch) {
      var tp = TOPICS[ch.getAttribute('data-key')]; if (!tp) return;
      var lbl = fr ? tp[0] : tp[1];
      if (ch.getAttribute('data-hmx-l') === lbl) return;
      var em = (ch.textContent.trim().match(/^\S+/) || [''])[0];
      ch.textContent = em + ' ' + lbl; ch.setAttribute('data-hmx-l', lbl);
    });
    /* flèches de part et d'autre de la ligne (jamais par-dessus les sujets) */
    var wrap = row.parentNode && row.parentNode.classList && row.parentNode.classList.contains('hmx-tpw') ? row.parentNode : null;
    if (!wrap) {
      wrap = document.createElement('div'); wrap.className = 'hmx-tpw';
      row.parentNode.insertBefore(wrap, row);
      var mk = function (dir) { var b = document.createElement('button'); b.type = 'button'; b.className = 'hmx-tpa ' + dir; b.setAttribute('aria-label', dir === 'l' ? 'Previous' : 'Next'); b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + (dir === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>'; return b; };
      wrap.appendChild(mk('l')); wrap.appendChild(row); wrap.appendChild(mk('r'));
      row.addEventListener('scroll', function () { tpArrows(row); }, { passive: true });
    }
    wrap.style.display = row.style.display === 'none' ? 'none' : '';
    tpArrows(row);
  }
  function tpArrows(row) {
    var w = row.parentNode; if (!w || !w.classList.contains('hmx-tpw')) return;
    var l = w.querySelector(':scope > .hmx-tpa.l'), r = w.querySelector(':scope > .hmx-tpa.r'); if (!l || !r) return;
    l.classList.toggle('off', row.scrollLeft < 4);
    r.classList.toggle('off', row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
  }
  window.addEventListener('click', function (e) {
    if (!on('chatSujets') || !e.target.closest) return;
    var a = e.target.closest('.hmx-tpw > .hmx-tpa');
    if (a) { e.preventDefault(); e.stopPropagation(); var row = a.parentNode.querySelector('#chat-topics-row'); row.scrollBy({ left: (a.classList.contains('l') ? -1 : 1) * Math.round(row.clientWidth * 0.7), behavior: 'smooth' }); return; }
    var ch = e.target.closest('#chat-topics-row .chat-topic-chip[data-key]');
    if (!ch) return;
    var tp = TOPICS[ch.getAttribute('data-key')]; if (!tp) return;
    var input = document.getElementById('chat-input'); if (!input) return;
    e.preventDefault(); e.stopImmediatePropagation();
    input.value = LANG_FR() ? tp[2] : tp[3];
    input.dispatchEvent(new Event('input', { bubbles: true }));
    try { hostShow(LANG_FR() ? tp[2] : tp[3]); } catch (x) {}
    try { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight + 2, 132) + 'px'; } catch (x) {}
    input.focus(); var len = input.value.length; try { input.setSelectionRange(len, len); } catch (x) {}
  }, true);

  /* v41 — Chat : « Missing or insufficient permissions » arrive parfois quand
     le jeton de connexion est trop ancien (session ouverte longtemps). On
     rafraîchit le jeton et on recharge la conversation tout seul (2 essais),
     en affichant « Chargement… » au lieu de l'erreur. RÈGLE D'OR : même
     conversation, mêmes règles Firebase. Débloquer : SW.chatReessai.bloque = false. */
  var chatRetry = { key: '', n: 0, busy: false };
  function chatPermFix() {
    if (!on('chatReessai')) return;
    var box = document.getElementById('chat-messages'); if (!box) return;
    var note = box.querySelector(':scope > .chat-empty-note');
    if (!note || !/permission/i.test(note.textContent)) return;
    var ctx = null; try { ctx = typeof chatCtx !== 'undefined' ? chatCtx : null; } catch (e) {}
    if (!ctx || typeof openChat !== 'function') return;
    var key = (ctx.profileId || '') + '|' + (ctx.memberUid || '') + '|' + (ctx.viewerType || '');
    if (chatRetry.key !== key) { chatRetry.key = key; chatRetry.n = 0; }
    if (chatRetry.busy || chatRetry.n >= 2) return;
    chatRetry.busy = true; chatRetry.n++;
    note.textContent = LANG_FR() ? 'Chargement…' : 'Loading…';
    var au = null; try { au = ctx.viewerType === 'member' ? memberAuth : auth; } catch (e) {}
    var p = (au && au.currentUser) ? au.currentUser.getIdToken(true) : Promise.resolve();
    Promise.resolve(p).catch(function () {}).then(function () {
      setTimeout(function () { chatRetry.busy = false; try { var c2 = chatCtx; if (c2 && c2 === ctx) openChat(ctx); } catch (e) {} }, 250);
    });
  }

  /* v43 — Hôtesse HoneyMoonCherry : quand on choisit un sujet, elle apparaît
     (à droite sur ordinateur, en petit au-dessus des sujets sur mobile) et
     présente la question dans une bulle blanche, en haut à droite comme un conseil
     (visage rond + bulle blanche), visible seulement par celui qui clique ;
     rien n'est envoyé ni enregistré. Part à l'envoi ou avec ×. La question est aussi mise
     dans la zone d'écriture, comme avant. Débloquer : SW.chatHotesse.bloque = false. */
  function hostShow(txt) {
    if (!on('chatHotesse')) return;
    var m = document.getElementById('chat-modal'); if (!m) return;
    var h = document.getElementById('hmx-host'), fr = LANG_FR();
    if (!h) {
      h = document.createElement('div'); h.id = 'hmx-host'; h.setAttribute('data-hm-noblur', '');
      h.innerHTML = '<div class="hb"><button type="button" class="hx" aria-label="Close">×</button><b>HoneyMoonCherry</b><i></i><p></p></div><img class="hmx-ha" src="hmx-hostess-a.webp?v=7" alt=""><img class="hmx-hbk" src="hmx-hostess-b.webp?v=6" alt="">';
      m.appendChild(h);
      h.querySelector('.hx').addEventListener('click', function () { h.classList.remove('on'); });
    }
    h.querySelector('i').textContent = fr ? 'Conseil · visible seulement par toi' : 'Tip · only you can see this';
    h.querySelector('p').textContent = txt;
    hostPlace();
    if (on('chatV44') && h.classList.contains('on')) return;   /* v44 : déjà là → seul le texte change, pas de saccade */
    h.classList.remove('on'); void h.offsetWidth; h.classList.add('on');
  }
  function hostPlace() {
    var m = document.getElementById('chat-modal'), h = document.getElementById('hmx-host'); if (!m || !h) return;
    var hd = on('chatV44') ? null : document.getElementById('hmx-chat-welcome'); if (!hd || !hd.offsetHeight) hd = m.querySelector('.chat-header'); if (!hd) return;   /* v44 : juste sous la barre du haut */
    var t = Math.max(0, Math.round(hd.getBoundingClientRect().bottom - m.getBoundingClientRect().top + (on('chatV44') ? 10 : 14)));
    if (h.style.top !== t + 'px') h.style.top = t + 'px';
  }
  function hostSync() {
    var h = document.getElementById('hmx-host'); if (!h || !h.classList.contains('on')) return;
    var m = document.getElementById('chat-modal'), inp = document.getElementById('chat-input');
    if (!m || !m.classList.contains('open') || (!on('chatV44') && inp && !inp.value.trim())) { h.classList.remove('on'); return; }   /* v44 : ne part qu'avec × */
    hostPlace();
  }

  /* ================= v82c jaugesSocial ================= */
  var JS_G = { flirt: ['#ff8fb8,#f43f74 55%,#be123c', 'rgba(244,63,116,.45)'], playful: ['#fde68a,#f59e0b 55%,#b45309', 'rgba(245,158,11,.4)'], talkative: ['#a5b4fc,#7c3aed 55%,#4c1d95', 'rgba(124,58,237,.45)'], seduction: ['#f0abfc,#c026d3 55%,#86198f', 'rgba(192,38,211,.45)'], humor: ['#fcd34d,#f97316 60%,#c2410c', 'rgba(249,115,22,.4)'], travel: ['#93c5fd,#6366f1 55%,#4338ca', 'rgba(99,102,241,.45)'], music: ['#f9a8d4,#db2777 55%,#9d174d', 'rgba(219,39,119,.45)'], restaurants: ['#fdba74,#e11d48 60%,#9f1239', 'rgba(225,29,72,.4)'], movies: ['#67e8f9,#0ea5e9 55%,#0369a1', 'rgba(14,165,233,.4)'], food: ['#fca5a5,#ef4444 55%,#991b1b', 'rgba(239,68,68,.4)'] };
  var JS_SOC = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>';
  var JS_LBL = { fr: 'Sociabilité', en: 'Sociability', es: 'Sociabilidad', it: 'Socievolezza' };
  var JS_OLD = null;
  function jaugesSocial() {
    var onJ = on('jaugesSocial'); document.documentElement.classList.toggle('hmx-js', onJ);
    try {
      if (typeof I18N !== 'undefined' && I18N) {
        if (onJ && !JS_OLD) { JS_OLD = {}; Object.keys(JS_LBL).forEach(function (l) { if (I18N[l]) { JS_OLD[l] = I18N[l].desireTheme_seduction; I18N[l].desireTheme_seduction = JS_LBL[l]; } }); OB_TL.seduction = ['Sociabilité', 'Sociability']; OB_TL.talkative = ['Bavarde', 'Talkative']; }
        if (!onJ && JS_OLD) { Object.keys(JS_OLD).forEach(function (l) { if (I18N[l] && JS_OLD[l] !== undefined) I18N[l].desireTheme_seduction = JS_OLD[l]; }); JS_OLD = null; OB_TL.seduction = ['Séduction', 'Seduction']; OB_TL.talkative = ['Sociabilité', 'Sociability']; }
      }
    } catch (e) {}
    if (!onJ) return;
    var b = document.getElementById('edit-body'); if (!b) return;
    var fr = LANG_FR(), rows = b.querySelectorAll('.desire-pct-row');
    rows.forEach(function (row) {
      var r = row.querySelector('input[type=range]'); if (!r) return;
      var key = (r.id || '').replace('ed-bio-pct-', '');
      var sq = row.querySelector('.hmx-es-sq');
      if (sq && JS_G[key] && sq.getAttribute('data-js') !== key) {
        sq.setAttribute('data-js', key); sq.style.setProperty('--g', 'linear-gradient(150deg,' + JS_G[key][0] + ')'); sq.style.setProperty('--s', JS_G[key][1]);
        if (key === 'seduction') sq.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + JS_SOC + '</svg>';
      }
      if (key === 'seduction') {
        var nm = row.querySelector('label > span:first-child'); var want = JS_LBL[(typeof LANG !== 'undefined' && JS_LBL[LANG]) ? LANG : 'en'];
        if (nm) { var tn = null; nm.childNodes.forEach(function (c) { if (c.nodeType === 3 && c.textContent.trim()) tn = c; }); if (tn && tn.textContent.trim() !== want) tn.textContent = want; }
      }
    });
    if (!rows.length) return;
    var box = rows[0].parentElement, h3 = box && box.querySelector(':scope > h3'), p = box && box.querySelector(':scope > p');
    var tt = fr ? 'Mon univers' : 'My universe', tx = fr ? 'Montre à ta communauté ce qui te ressemble. Sois sincère : tes pourcentages aident tes fans à trouver ce qui vous rapproche.' : 'Show your community what you are like. Be honest: your percentages help your fans find what you have in common.';
    if (h3 && h3.textContent !== tt) { h3.textContent = tt; h3.classList.add('hmx-js-h'); }
    if (p && p.textContent !== tx) p.textContent = tx;
  }

  /* ================= v82c legalCaches ================= */
  function legalCaches() {
    var onL = on('legalCaches'); document.documentElement.classList.toggle('hmx-lc', onL);
    if (!onL) return;
    document.querySelectorAll('.hm-legal').forEach(function (lg) {
      var n = 0, list = [];
      lg.querySelectorAll('details[id^="hm-legal-ch-"]').forEach(function (d) {
        var hid = d.classList.contains('hmcn-lock') && (d.id === 'hm-legal-ch-access' || d.id === 'hm-legal-ch-formats');
        if (!hid) { n++; list.push([d.id, n]); var num = d.querySelector(':scope > summary .lg-num'); var w = String(n).padStart(2, '0'); if (num && num.textContent !== w) num.textContent = w; }
      });
      list.forEach(function (x) { var bt = lg.querySelector('.lg-toc button[data-target="' + x[0] + '"] span'); var w = String(x[1]).padStart(2, '0'); if (bt && bt.textContent !== w) bt.textContent = w; });
    });
  }

  /* ================= v82c coachStream ================= */
  var CS_I = {
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>', send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    euro: '<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
    shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>', star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    spark: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/><path d="M19 17v4"/><path d="M17 19h4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>', share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
    book: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    all: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
  };
  function csSvg(k, cls) { return '<svg class="ci' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (CS_I[k] || '') + '</svg>'; }
  var CS_SRC = {
    ig: ['Instagram — aide', 'Instagram — help', 'https://help.instagram.com/362497417173378'],
    igc: ['Instagram — règles', 'Instagram — guidelines', 'https://help.instagram.com/477434105621119'],
    igh: ['Instagram — centre d’aide', 'Instagram — help centre', 'https://help.instagram.com/'],
    igcr: ['Instagram pour les créateurs', 'Instagram for creators', 'https://creators.instagram.com/'],
    tt: ['TikTok — centre d’aide', 'TikTok — help centre', 'https://support.tiktok.com/'],
    ttc: ['TikTok — règles', 'TikTok — guidelines', 'https://www.tiktok.com/community-guidelines'],
    tg: ['Telegram — abonnements', 'Telegram — subscriptions', 'https://telegram.org/blog/superchannels-star-reactions-subscriptions'],
    tgs: ['Telegram — Stars', 'Telegram — Stars', 'https://telegram.org/blog/Telegram-Stars'],
    ur: ['Urssaf auto-entrepreneur', 'Urssaf (France)', 'https://www.autoentrepreneur.urssaf.fr/'],
    eco: ['economie.gouv.fr', 'economie.gouv.fr', 'https://www.economie.gouv.fr/entreprises/micro-entreprise-auto-entreprise-charges-sociales'],
    mbs: ['Meta Business Suite', 'Meta Business Suite', 'https://www.facebook.com/business/tools/meta-business-suite'],
    ph: ['PHAROS (signalement)', 'PHAROS (reporting)', 'https://www.internet-signalement.gouv.fr/'],
    cnil: ['CNIL', 'CNIL', 'https://www.cnil.fr/'],
    hc: ['HoneymoonCherry — CGU', 'HoneymoonCherry — Terms', '#cgu']
  };
  var CS_POSTS = [
    { id: 'trafic', cat: 'trafic', min: 3,
      t: ['Amène tes fans sur HoneymoonCherry', 'Bring your fans to HoneymoonCherry'],
      p: ['Ton public est déjà sur tes réseaux : montre-lui où te retrouver.', 'Your audience is already on your socials: show them where to find you.'],
      l: [['Ajoute honeymooncherry.com dans tes liens Instagram : un profil peut afficher jusqu’à 5 liens.', 'Add honeymooncherry.com to your Instagram links: a profile can show up to 5 links.'],
          ['Sur TikTok, le lien cliquable dans la bio est réservé aux comptes de 1 000 abonnés ou aux comptes professionnels. Sinon, écris le nom du site dans ta bio.', 'On TikTok, a clickable bio link needs 1,000 followers or a business account. Otherwise, write the site name in your bio.'],
          ['Annonce ton salon des fans en story, avec un rendez-vous fixe chaque semaine.', 'Announce your fan lounge in your stories, with a fixed weekly meeting time.'],
          ['Épingle un post qui explique pourquoi te suivre sur HoneymoonCherry.', 'Pin a post explaining why fans should follow you on HoneymoonCherry.']],
      s: ['ig', 'tt'] },
    { id: 'accroche', cat: 'comptes', min: 3,
      t: ['Rends tes comptes accrocheurs', 'Make your accounts catchy'],
      p: ['Un profil clair et vivant donne envie de s’abonner en quelques secondes.', 'A clear, lively profile makes people want to follow within seconds.'],
      l: [['Une photo de profil nette, un nom facile à retenir, une bio qui dit qui tu es et ce qu’on trouve chez toi.', 'A sharp profile photo, an easy name, a bio that says who you are and what people get.'],
          ['Accroche dès les premières secondes de chaque vidéo : un geste, une question, une promesse simple.', 'Hook people in the first seconds of every video: a move, a question, a simple promise.'],
          ['Publie régulièrement et suis les tendances qui collent à ton style (musique, danse, défis).', 'Post regularly and follow the trends that fit your style (music, dance, challenges).'],
          ['Réponds aux commentaires : les plateformes mettent en avant les échanges.', 'Reply to comments: platforms push conversations.']],
      s: ['igcr', 'tt'] },
    { id: 'communaute', cat: 'communaute', min: 4,
      t: ['Fonde ta communauté', 'Build your community'],
      p: ['Des fans fidèles valent plus que des vues sans lendemain.', 'Loyal fans are worth more than one-off views.'],
      l: [['Donne un nom à ta communauté et crée des petits rituels (le live du dimanche, la question du jour).', 'Name your community and create small rituals (Sunday live, question of the day).'],
          ['Ton salon des fans HoneymoonCherry est l’endroit pour discuter avec eux et les remercier.', 'Your HoneymoonCherry fan lounge is the place to chat with them and thank them.'],
          ['Fixe des règles de respect claires : tu protèges ta communauté et ton image.', 'Set clear respect rules: you protect your community and your image.']],
      s: ['igcr', 'hc'] },
    { id: 'telegram', cat: 'telegram', min: 4,
      t: ['Ouvre un abonnement Telegram pour tes fans', 'Open a Telegram subscription for your fans'],
      p: ['Telegram permet de créer un canal privé payant au mois, réglé en Telegram Stars.', 'Telegram lets you create a private channel with a monthly fee, paid in Telegram Stars.'],
      l: [['Crée un canal privé, puis : Paramètres du canal > Type de canal > Gérer les liens d’invitation > Créer un nouveau lien, et active « Frais mensuels ».', 'Create a private channel, then: Channel Settings > Channel Type > Manage Invite Links > Create a New Link, and enable "Require Monthly Fee".'],
          ['Colle ce lien dans ton espace HoneymoonCherry : le bouton « Son abonnement » de ton profil y mène.', 'Paste this link in your HoneymoonCherry space: the "Her subscription" button on your profile leads to it.'],
          ['Tout ce qui se passe sur Telegram (contenus, paiements) est entre toi et tes abonnés, sous ta responsabilité. HoneymoonCherry ne prend aucune commission.', 'Everything on Telegram (content, payments) is between you and your subscribers, under your responsibility. HoneymoonCherry takes no commission.'],
          ['Depuis HoneymoonCherry, aucun lien vers de la nudité ou des services sexuels : c’est interdit par nos règles.', 'From HoneymoonCherry, no links to nudity or sexual services: our rules forbid it.']],
      s: ['tg', 'hc'] },
    { id: 'tgcaptive', cat: 'telegram', min: 3,
      t: ['Captive tes abonnés sur Telegram', 'Keep your Telegram subscribers hooked'],
      p: ['Un abonné reste quand il sait ce qu’il va recevoir, et quand.', 'Subscribers stay when they know what they get, and when.'],
      l: [['Un message de bienvenue épinglé qui explique le programme de la semaine.', 'A pinned welcome message that explains the weekly programme.'],
          ['Des coulisses, des avant-premières, des sondages pour les faire participer.', 'Behind the scenes, early access, polls to get them involved.'],
          ['Tes abonnés peuvent te soutenir avec des réactions en Stars, que tu peux activer dans les paramètres du canal.', 'Subscribers can support you with Star reactions, which you can turn on in channel settings.']],
      s: ['tg', 'tgs'] },
    { id: 'revenus', cat: 'revenus', min: 4,
      t: ['Calcule tes revenus en ligne', 'Work out your online income'],
      p: ['Ce que tes fans paient n’est pas ce qui arrive dans ta poche : calcule le vrai chiffre.', 'What fans pay is not what ends up in your pocket: work out the real figure.'],
      l: [['Pars du montant encaissé, puis retire les frais des plateformes (Telegram, boutiques d’applications, conversion).', 'Start from what you receive, then remove platform fees (Telegram, app stores, conversion).'],
          ['En France, en micro-entreprise, tu déclares ton chiffre d’affaires chaque mois ou chaque trimestre à l’Urssaf, même s’il est à zéro.', 'In France, as a micro-entrepreneur, you declare your turnover to the Urssaf every month or quarter, even if it is zero.'],
          ['Les cotisations sont un pourcentage fixe de ce chiffre, qui dépend de ton activité : vérifie ton taux sur le site de l’Urssaf et mets cette part de côté.', 'Contributions are a fixed percentage of that turnover, depending on your activity: check your rate on the Urssaf site and set that share aside.'],
          ['Hors de France, renseigne-toi auprès de l’administration de ton pays.', 'Outside France, check with your own country’s tax office.']],
      s: ['ur', 'eco'] },
    { id: 'comptes', cat: 'comptes', min: 3,
      t: ['Gère plusieurs comptes', 'Manage several accounts'],
      p: ['Plusieurs réseaux, un seul planning : reste organisée et en sécurité.', 'Several networks, one schedule: stay organised and safe.'],
      l: [['Instagram permet d’ajouter plusieurs comptes et de passer de l’un à l’autre sans te déconnecter.', 'Instagram lets you add several accounts and switch between them without logging out.'],
          ['Programme tes publications à l’avance avec Meta Business Suite.', 'Schedule your posts in advance with Meta Business Suite.'],
          ['Active la double authentification partout et ne partage jamais tes mots de passe.', 'Turn on two-factor authentication everywhere and never share your passwords.']],
      s: ['igh', 'mbs'] },
    { id: 'image', cat: 'securite', min: 3,
      t: ['Protège ton image', 'Protect your image'],
      p: ['Tes photos et tes vidéos t’appartiennent.', 'Your photos and videos belong to you.'],
      l: [['Ajoute un petit filigrane (ton nom) sur tes contenus.', 'Add a small watermark (your name) on your content.'],
          ['Si quelqu’un vole ou republie ton contenu, signale-le directement à la plateforme concernée.', 'If someone steals or reposts your content, report it directly to that platform.'],
          ['Pour un contenu illégal (chantage, image publiée sans accord), tu peux aussi le signaler sur PHAROS. Sur HoneymoonCherry, utilise le bouton « Signaler ».', 'For illegal content (blackmail, images shared without consent), you can also report it on PHAROS. On HoneymoonCherry, use the "Report" button.']],
      s: ['ph', 'cnil'] },
    { id: 'bans', cat: 'securite', min: 3,
      t: ['Évite les bannissements', 'Avoid getting banned'],
      p: ['Un compte bloqué, c’est ta communauté perdue : connais les règles.', 'A blocked account means a lost community: know the rules.'],
      l: [['Lis les règles d’Instagram et de TikTok : nudité et contenus sexuels y sont interdits.', 'Read Instagram’s and TikTok’s rules: nudity and sexual content are forbidden there.'],
          ['Lingerie, danse et twerk passent souvent, mais restent soumis aux règles de chaque plateforme.', 'Lingerie, dance and twerk often pass, but each platform’s rules still apply.'],
          ['Évite les liens douteux en bio et les promesses trompeuses.', 'Avoid dodgy links in your bio and misleading promises.']],
      s: ['igc', 'ttc'] },
    { id: 'planning', cat: 'comptes', min: 2,
      t: ['Tiens un planning de publication', 'Keep a posting schedule'],
      p: ['La régularité bat l’inspiration du moment.', 'Consistency beats last-minute inspiration.'],
      l: [['Choisis tes jours et tes heures, et tiens-les.', 'Pick your days and times, and stick to them.'],
          ['Prépare plusieurs contenus d’un coup, puis programme-les.', 'Prepare several pieces at once, then schedule them.'],
          ['Regarde quelles publications marchent le mieux et refais-en.', 'Check which posts work best and do more of them.']],
      s: ['mbs', 'igcr'] },
    { id: 'hc', cat: 'hc', min: 2,
      t: ['Ce que HoneymoonCherry t’apporte', 'What HoneymoonCherry gives you'],
      p: ['Des outils simples, gratuits, et pas de fausses promesses.', 'Simple, free tools, and no false promises.'],
      l: [['Un profil vérifié 18+, tes feeds, ton salon des fans et le chat avec ta communauté.', 'A verified 18+ profile, your feeds, your fan lounge and chat with your community.'],
          ['Le bouton « Son abonnement » sur ton profil, vers ton canal Telegram.', 'The "Her subscription" button on your profile, leading to your Telegram channel.'],
          ['Le décor de ton salon au choix.', 'Your choice of lounge decor.'],
          ['HoneymoonCherry ne prend aucune commission et ne promet aucun revenu : tes résultats dépendent de ton travail et de ta communauté.', 'HoneymoonCherry takes no commission and promises no income: your results depend on your work and your community.']],
      s: ['hc'] }
  ];
  var CS_CATS = [['all', 'all', 'Tout', 'All'], ['trafic', 'trend', 'Trafic', 'Traffic'], ['comptes', 'shuffle', 'Comptes', 'Accounts'], ['communaute', 'users', 'Communauté', 'Community'], ['telegram', 'send', 'Telegram', 'Telegram'], ['revenus', 'euro', 'Revenus', 'Income'], ['securite', 'shield', 'Sécurité', 'Safety'], ['hc', 'star', 'HoneymoonCherry', 'HoneymoonCherry'], ['saved', 'book', 'Enregistrés', 'Saved']];
  var CS = { cat: 'all', open: {} };
  function csGet(k) { try { return JSON.parse(localStorage.getItem('hmx_cs_' + k) || '{}'); } catch (e) { return {}; } }
  function csSet(k, v) { try { localStorage.setItem('hmx_cs_' + k, JSON.stringify(v)); } catch (e) {} }
  function csRender(box) {
    var F = LANG_FR(), L = F ? 0 : 1, likes = csGet('like'), saved = csGet('save'), ntf = csGet('notify').on;
    var list = CS_POSTS.filter(function (p) { return CS.cat === 'all' || (CS.cat === 'saved' ? saved[p.id] : p.cat === CS.cat); });
    var h = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="hmxCsGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24"><stop offset="0" stop-color="#fbe9b7"/><stop offset="1" stop-color="#d4a24f"/></linearGradient><linearGradient id="hmxCsGoldF" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="24"><stop offset="0" stop-color="#fbe9b7" stop-opacity=".45"/><stop offset="1" stop-color="#b9822f" stop-opacity=".15"/></linearGradient></defs></svg>' +
      '<span class="sk" style="left:8%;top:40px">✦</span><span class="sk" style="right:12%;top:150px;animation-delay:1s">✧</span><span class="sk" style="left:55%;top:16px;animation-delay:2s">✦</span>' +
      '<div class="hero"><img src="/logo-honeymooncherry-hc.webp" alt="HoneymoonCherry"><span class="live"><i></i>STREAM</span>' +
      '<div class="t">' + (F ? 'On t’aide à faire grandir ta communauté' : 'We help you grow your community') + '</div>' +
      '<div class="btns"><button type="button" class="b1" data-cs="go">' + csSvg('play') + (F ? 'Regarder le stream' : 'Watch the stream') + '</button>' +
      '<button type="button" class="b2' + (ntf ? ' on' : '') + '" data-cs="ntf">' + csSvg('bell') + (ntf ? (F ? 'C’est noté' : 'Noted') : (F ? 'Me prévenir' : 'Notify me')) + '</button></div></div>' +
      '<div class="st">' + CS_CATS.map(function (c) { return '<button type="button" data-cat="' + c[0] + '"' + (CS.cat === c[0] ? ' class="on"' : '') + '><div class="ring"><span>' + csSvg(c[1]) + '</span></div>' + (F ? c[2] : c[3]) + '</button>'; }).join('') + '</div><div class="feed">';
    if (!list.length) h += '<div class="empty">' + (F ? 'Aucun post enregistré pour l’instant. Appuie sur le signet d’un post pour le retrouver ici.' : 'No saved posts yet. Tap a post’s bookmark to find it here.') + '</div>';
    list.forEach(function (p) {
      var op = !!CS.open[p.id];
      h += '<article class="post' + (op ? ' open' : '') + '" data-id="' + p.id + '"><div class="pu"><div class="av"><b>HC</b></div><div>HoneymoonCherry<svg class="ci vf" viewBox="0 0 24 24"><path d="M12 2l2.4 2 3.1-.3.9 3 2.7 1.6-1 3 1 3-2.7 1.6-.9 3-3.1-.3L12 22l-2.4-2-3.1.3-.9-3L2.9 15.7l1-3-1-3 2.7-1.6.9-3 3.1.3z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/></svg><small>' + (F ? 'Coach' : 'Coach') + ' · ' + p.min + ' min</small></div></div>' +
        '<p class="pt">' + esc(p.t[L]) + '</p><p class="pp">' + esc(p.p[L]) + '</p>' +
        '<div class="more"><ol>' + p.l.map(function (x) { return '<li>' + esc(x[L]) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="src">' + p.s.map(function (k) { var s0 = CS_SRC[k]; return '<a href="' + s0[2] + '"' + (s0[2].charAt(0) === '#' ? ' data-cs="cgu"' : ' target="_blank" rel="noopener noreferrer"') + '>' + csSvg('link') + esc((F ? 'Source : ' : 'Source: ') + s0[L]) + '</a>'; }).join('') + '</div>' +
        '<div class="act"><button type="button" class="ab' + (likes[p.id] ? ' on' : '') + '" data-cs="like" aria-label="' + (F ? 'J’aime' : 'Like') + '">' + csSvg('heart') + '</button>' +
        '<button type="button" class="ab" data-cs="ask" aria-label="' + (F ? 'Poser une question' : 'Ask a question') + '">' + csSvg('msg') + '</button>' +
        '<button type="button" class="ab" data-cs="share" aria-label="' + (F ? 'Partager' : 'Share') + '">' + csSvg('share') + '</button>' +
        '<button type="button" class="ab sv' + (saved[p.id] ? ' on' : '') + '" data-cs="save" aria-label="' + (F ? 'Enregistrer' : 'Save') + '">' + csSvg('book') + '</button>' +
        '<button type="button" class="rd" data-cs="read">' + (op ? (F ? 'Fermer' : 'Close') : (F ? 'Lire' : 'Read')) + csSvg('arrow') + '</button></div></article>';
    });
    h += '</div><p class="note">' + (F ? 'Conseils informatifs, sources officielles. Aucune promesse de revenus.' : 'Informational tips, official sources. No income promises.') + '</p>';
    box.innerHTML = h;
  }
  function csClick(e) {
    var box = document.getElementById('hmx-cst'); if (!box) return;
    var cat = e.target.closest('[data-cat]'); if (cat) { CS.cat = cat.getAttribute('data-cat'); csRender(box); return; }
    var b = e.target.closest('[data-cs]'); if (!b) return;
    var k = b.getAttribute('data-cs'), art = b.closest('.post'), id = art && art.getAttribute('data-id'), F = LANG_FR();
    if (k === 'go') { var fd = box.querySelector('.st'); if (fd) fd.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (k === 'ntf') { var n = csGet('notify'); n.on = !n.on; csSet('notify', n); csRender(box); if (n.on) dfToast('C’est noté : le stream en direct arrive bientôt.', 'Noted: the live stream is coming soon.'); return; }
    if (k === 'cgu') { e.preventDefault(); try { openLegalDoc('terms', false); } catch (x) {} return; }
    if (!id) return;
    if (k === 'read') { CS.open[id] = !CS.open[id]; csRender(box); return; }
    if (k === 'like' || k === 'save') { var m = csGet(k); if (m[id]) delete m[id]; else m[id] = 1; csSet(k, m); csRender(box); if (k === 'save' && m[id]) dfToast('Enregistré', 'Saved'); return; }
    if (k === 'ask') { location.href = 'mailto:contact@honeymooncherry.com?subject=' + encodeURIComponent('Coach HoneymoonCherry'); return; }
    if (k === 'share') {
      var p0 = CS_POSTS.filter(function (x) { return x.id === id; })[0], ti = p0 ? p0.t[F ? 0 : 1] : 'HoneymoonCherry', url = 'https://honeymooncherry.com';
      if (navigator.share) { navigator.share({ title: ti, text: ti + ' — HoneymoonCherry', url: url }).catch(function () {}); }
      else { try { navigator.clipboard.writeText(ti + ' — ' + url); dfToast('Lien copié', 'Link copied'); } catch (x) {} }
    }
  }
  function coachStream() {
    var onC = on('coachStream'); document.documentElement.classList.toggle('hmx-cst', onC);
    if (!onC) return;
    var P = document.getElementById('my-tab-panel-coach'); if (!P) return;
    var box = document.getElementById('hmx-cst');
    if (!box || box.parentNode !== P) { if (box) box.remove(); box = document.createElement('div'); box.id = 'hmx-cst'; P.insertBefore(box, P.firstChild); box.addEventListener('click', csClick); }
    var key = LANG_FR() ? 'fr' : 'en';
    if (box.getAttribute('data-k') !== key) { box.setAttribute('data-k', key); csRender(box); }
  }

  /* ================= v82d coachRing ================= */
  var CR_SRC = {
    tg: ['Telegram (telegram.org)', 'Telegram (telegram.org)'],
    ig: ['Centre d’aide Instagram (help.instagram.com)', 'Instagram Help Centre (help.instagram.com)'],
    igc: ['Instagram pour les créateurs (creators.instagram.com)', 'Instagram for Creators (creators.instagram.com)'],
    igr: ['Règles de la communauté Instagram', 'Instagram Community Guidelines'],
    tt: ['Centre d’aide TikTok (support.tiktok.com)', 'TikTok Help Centre (support.tiktok.com)'],
    ttr: ['Règles de la communauté TikTok', 'TikTok Community Guidelines'],
    ur: ['Urssaf (autoentrepreneur.urssaf.fr)', 'Urssaf (autoentrepreneur.urssaf.fr)'],
    eco: ['Ministère de l’Économie (economie.gouv.fr)', 'French Ministry of Economy (economie.gouv.fr)'],
    mbs: ['Meta Business Suite', 'Meta Business Suite'],
    ph: ['PHAROS (internet-signalement.gouv.fr)', 'PHAROS (internet-signalement.gouv.fr)'],
    cy: ['Cybermalveillance.gouv.fr', 'Cybermalveillance.gouv.fr'],
    cnil: ['CNIL (cnil.fr)', 'CNIL (cnil.fr)'],
    hcg: ['Conditions d’utilisation HoneymoonCherry', 'HoneymoonCherry Terms of Use'],
    hcr: ['Règles du site HoneymoonCherry', 'HoneymoonCherry Site Rules'],
    hc: ['Conseil HoneymoonCherry', 'HoneymoonCherry tip']
  };
  var CR_CATS = [['all', 'Tout', 'All'], ['telegram', 'Telegram', 'Telegram'], ['trafic', 'Trafic', 'Traffic'], ['revenus', 'Revenus', 'Income'], ['image', 'Image', 'Image'], ['communaute', 'Communauté', 'Community'], ['comptes', 'Comptes', 'Accounts'], ['securite', 'Sécurité', 'Safety'], ['honey', 'HoneymoonCherry', 'HoneymoonCherry']];
  /* [id, catégorie, icône, [titre FR, titre EN], [[étape FR, étape EN], …], [sources]] */
  var CR_T = [
    ['tg-abo', 'telegram', 'send', ['Ouvre un abonnement Telegram pour tes fans', 'Open a Telegram subscription for your fans'], [
      ['Crée un canal privé sur Telegram, à ton nom.', 'Create a private Telegram channel under your name.'],
      ['Dans les paramètres du canal, ouvre les liens d’invitation et crée un nouveau lien.', 'In the channel settings, open invite links and create a new link.'],
      ['Active les frais mensuels et choisis ton prix en Stars.', 'Turn on the monthly fee and set your price in Stars.'],
      ['Colle ce lien dans ton espace HoneymoonCherry : le bouton « Son abonnement » de ton profil y mène.', 'Paste this link in your HoneymoonCherry space: the "Her subscription" button on your profile leads to it.']], ['tg', 'hcg']],
    ['tg-captive', 'telegram', 'send', ['Captive tes abonnés Telegram', 'Keep your Telegram subscribers hooked'], [
      ['Épingle un message qui annonce le programme de la semaine.', 'Pin a message announcing the week’s programme.'],
      ['Publie à jours fixes : tes abonnés savent quand revenir.', 'Post on fixed days: subscribers know when to come back.'],
      ['Fais-les participer avec des sondages.', 'Get them involved with polls.']], ['tg']],
    ['tg-prix', 'telegram', 'euro', ['Fixe le prix de ton abonnement', 'Set your subscription price'], [
      ['Regarde les prix des créateurs qui ont un public proche du tien.', 'Look at prices from creators with an audience like yours.'],
      ['Commence par un prix accessible, tu pourras l’ajuster plus tard.', 'Start with an affordable price, you can adjust it later.'],
      ['Annonce clairement ce que l’abonnement contient.', 'Say clearly what the subscription includes.']], ['tg', 'hc']],
    ['tg-bienvenue', 'telegram', 'send', ['Un message de bienvenue qui accroche', 'A welcome message that hooks'], [
      ['Dis merci et présente-toi en deux phrases.', 'Say thank you and introduce yourself in two sentences.'],
      ['Explique ce qu’on trouve dans le canal, et à quel rythme.', 'Explain what the channel offers, and how often.'],
      ['Rappelle les règles de respect de ton canal.', 'Remind people of your channel’s respect rules.']], ['tg', 'hc']],
    ['tg-stars', 'telegram', 'star', ['Les réactions en Stars', 'Star reactions'], [
      ['Sur Telegram, tes abonnés peuvent réagir avec des Stars à tes publications.', 'On Telegram, subscribers can react to your posts with Stars.'],
      ['Active-les dans les paramètres de ton canal.', 'Turn them on in your channel settings.'],
      ['Remercie ceux qui te soutiennent.', 'Thank the people who support you.']], ['tg']],
    ['tg-protege', 'telegram', 'shield', ['Protège ton canal Telegram', 'Protect your Telegram channel'], [
      ['Active la vérification en deux étapes dans les paramètres de confidentialité.', 'Turn on two-step verification in privacy settings.'],
      ['Ne donne les droits d’administrateur qu’à des personnes de confiance.', 'Only give admin rights to people you trust.'],
      ['Tu peux limiter l’enregistrement et le transfert des contenus de ton canal.', 'You can restrict saving and forwarding of your channel’s content.']], ['tg']],
    ['tg-regles', 'telegram', 'shield', ['Telegram et les règles HoneymoonCherry', 'Telegram and HoneymoonCherry rules'], [
      ['Ton lien Telegram n’est autorisé que sur ton profil HoneymoonCherry.', 'Your Telegram link is only allowed on your HoneymoonCherry profile.'],
      ['Ce qui se passe sur Telegram est entre toi et tes abonnés : HoneymoonCherry ne prend aucune commission.', 'What happens on Telegram is between you and your subscribers: HoneymoonCherry takes no commission.'],
      ['Depuis le site, aucun lien vers de la nudité ou des services sexuels.', 'From the site, no links to nudity or sexual services.']], ['hcg', 'hcr']],
    ['tr-fans', 'trafic', 'trend', ['Amène tes fans sur HoneymoonCherry', 'Bring your fans to HoneymoonCherry'], [
      ['Ajoute honeymooncherry.com dans tes liens Instagram : un profil peut en afficher jusqu’à 5.', 'Add honeymooncherry.com to your Instagram links: a profile can show up to 5.'],
      ['Annonce ton salon des fans en story, avec un rendez-vous fixe.', 'Announce your fan lounge in stories, with a fixed meeting time.'],
      ['Épingle un post qui explique pourquoi te suivre ici.', 'Pin a post explaining why people should follow you here.']], ['ig']],
    ['tr-tiktok', 'trafic', 'trend', ['Ton lien sur TikTok', 'Your link on TikTok'], [
      ['Le lien cliquable dans la bio TikTok demande 1 000 abonnés ou un compte professionnel.', 'A clickable TikTok bio link needs 1,000 followers or a business account.'],
      ['En attendant, écris le nom du site dans ta bio.', 'Until then, write the site name in your bio.'],
      ['Parle de ton salon des fans dans tes vidéos.', 'Mention your fan lounge in your videos.']], ['tt']],
    ['tr-accroche', 'trafic', 'spark', ['Accroche dès les premières secondes', 'Hook people in the first seconds'], [
      ['Commence par un geste, une question ou une promesse simple.', 'Start with a move, a question or a simple promise.'],
      ['Ajoute un texte à l’écran pour ceux qui regardent sans le son.', 'Add on-screen text for people watching without sound.'],
      ['Termine en disant où te retrouver.', 'End by saying where to find you.']], ['igc']],
    ['tr-moment', 'trafic', 'clock', ['Publier au bon moment', 'Post at the right time'], [
      ['Les statistiques d’un compte professionnel montrent quand tes abonnés sont en ligne.', 'A professional account’s insights show when your followers are online.'],
      ['Publie juste avant ces heures-là.', 'Post just before those times.'],
      ['Compare tes résultats d’une semaine à l’autre.', 'Compare your results week by week.']], ['ig']],
    ['tr-collab', 'trafic', 'users', ['Collabore avec d’autres créatrices', 'Collaborate with other creators'], [
      ['Choisis des créatrices qui ont un public proche du tien.', 'Pick creators whose audience is close to yours.'],
      ['Faites un contenu à deux.', 'Make a piece of content together.'],
      ['Sur Instagram, une publication en collaboration apparaît sur vos deux profils.', 'On Instagram, a collab post appears on both profiles.']], ['ig', 'igc']],
    ['rv-calcul', 'revenus', 'euro', ['Calcule tes revenus en ligne', 'Work out your online income'], [
      ['Pars de ce que tu encaisses, pas de ce que paient tes fans.', 'Start from what you receive, not what fans pay.'],
      ['Retire les frais des plateformes et de conversion.', 'Remove platform and conversion fees.'],
      ['Mets de côté la part des cotisations et des impôts.', 'Set aside the share for contributions and taxes.']], ['tg', 'ur']],
    ['rv-declare', 'revenus', 'euro', ['Déclare ton chiffre d’affaires', 'Declare your turnover'], [
      ['En micro-entreprise, tu déclares chaque mois ou chaque trimestre à l’Urssaf.', 'As a French micro-entrepreneur, you declare to the Urssaf every month or quarter.'],
      ['Tu déclares même si ton chiffre d’affaires est à zéro.', 'You declare even if your turnover is zero.'],
      ['Le taux de cotisation dépend de ton activité : vérifie-le sur le site de l’Urssaf.', 'The contribution rate depends on your activity: check it on the Urssaf site.']], ['ur', 'eco']],
    ['rv-compte', 'revenus', 'euro', ['Sépare tes comptes bancaires', 'Keep separate bank accounts'], [
      ['Ouvre un compte bancaire réservé à ton activité.', 'Open a bank account just for your activity.'],
      ['En micro-entreprise, il devient obligatoire si ton chiffre d’affaires dépasse 10 000 € deux années de suite.', 'For a French micro-business, it becomes mandatory if turnover exceeds €10,000 two years in a row.'],
      ['Tes comptes restent clairs et faciles à vérifier.', 'Your accounts stay clear and easy to check.']], ['eco']],
    ['rv-suivi', 'revenus', 'trend', ['Suis tes progrès chaque mois', 'Track your progress every month'], [
      ['Note chaque mois tes revenus et ton nombre d’abonnés.', 'Each month, note your income and subscriber count.'],
      ['Compare-toi à toi-même, pas aux autres.', 'Compare yourself to yourself, not to others.'],
      ['Garde ce qui marche, change ce qui ne marche pas.', 'Keep what works, change what doesn’t.']], ['hc']],
    ['im-photo', 'image', 'camera', ['Réussis ta photo de profil', 'Nail your profile photo'], [
      ['Un visage net et bien éclairé.', 'A sharp, well-lit face.'],
      ['Un fond simple qui ne distrait pas.', 'A simple background that doesn’t distract.'],
      ['Garde la même photo sur tous tes réseaux pour qu’on te reconnaisse.', 'Use the same photo everywhere so people recognise you.']], ['igc']],
    ['im-filmer', 'image', 'camera', ['Filmer avec ton téléphone', 'Filming with your phone'], [
      ['Nettoie l’objectif avant de filmer.', 'Clean the lens before filming.'],
      ['Place-toi face à une fenêtre pour une lumière douce.', 'Face a window for soft light.'],
      ['Filme à la verticale pour les stories et les vidéos courtes.', 'Film vertically for stories and short videos.']], ['igc']],
    ['im-bio', 'image', 'spark', ['Une bio qui donne envie', 'A bio that draws people in'], [
      ['Dis qui tu es en une phrase.', 'Say who you are in one sentence.'],
      ['Dis ce qu’on trouve chez toi.', 'Say what people will find with you.'],
      ['Termine par l’endroit où te retrouver.', 'End with where to find you.']], ['ig']],
    ['im-style', 'image', 'spark', ['Garde un style reconnaissable', 'Keep a recognisable style'], [
      ['Choisis deux ou trois couleurs et garde-les.', 'Pick two or three colours and stick to them.'],
      ['Même ton, même énergie d’un post à l’autre.', 'Same tone, same energy from post to post.'],
      ['Ton univers devient ta signature.', 'Your world becomes your signature.']], ['igc']],
    ['cm-fonde', 'communaute', 'users', ['Fonde ta communauté', 'Build your community'], [
      ['Donne un nom à ta communauté.', 'Give your community a name.'],
      ['Crée des rituels : le live du dimanche, la question du jour.', 'Create rituals: the Sunday live, the question of the day.'],
      ['Réponds aux messages, même brièvement.', 'Reply to messages, even briefly.']], ['igc']],
    ['cm-salon', 'communaute', 'users', ['Anime ton salon des fans', 'Host your fan lounge'], [
      ['Annonce l’heure de ton passage dans le salon.', 'Announce when you will drop into the lounge.'],
      ['Pose une question pour lancer la discussion.', 'Ask a question to get the chat going.'],
      ['Choisis le décor de ton salon dans ton tableau de bord.', 'Choose your lounge decor in your dashboard.']], ['hc']],
    ['cm-respect', 'communaute', 'shield', ['Fixe des règles de respect', 'Set respect rules'], [
      ['Écris tes règles en quelques lignes et épingle-les.', 'Write your rules in a few lines and pin them.'],
      ['Supprime les messages insultants sans débat.', 'Delete insulting messages without debate.'],
      ['Sur HoneymoonCherry, le bouton « Signaler » est là pour ça.', 'On HoneymoonCherry, the "Report" button is there for that.']], ['hcr']],
    ['cm-merci', 'communaute', 'heart', ['Remercie tes fans', 'Thank your fans'], [
      ['Cite les nouveaux abonnés en story.', 'Shout out new followers in your stories.'],
      ['Réponds aux commentaires les plus gentils.', 'Reply to the kindest comments.'],
      ['Un merci sincère vaut plus qu’une promo.', 'A sincere thank-you is worth more than a promo.']], ['hc']],
    ['co-plusieurs', 'comptes', 'shuffle', ['Gère plusieurs comptes', 'Manage several accounts'], [
      ['Instagram permet d’ajouter plusieurs comptes et de passer de l’un à l’autre.', 'Instagram lets you add several accounts and switch between them.'],
      ['Garde un nom proche sur chaque réseau.', 'Keep a similar name on every network.'],
      ['Range tes identifiants dans un gestionnaire de mots de passe.', 'Keep your logins in a password manager.']], ['ig']],
    ['co-planning', 'comptes', 'clock', ['Programme tes publications', 'Schedule your posts'], [
      ['Prépare plusieurs contenus d’un coup.', 'Prepare several pieces of content at once.'],
      ['Programme-les avec Meta Business Suite pour Instagram et Facebook.', 'Schedule them with Meta Business Suite for Instagram and Facebook.'],
      ['Garde du temps pour répondre en direct.', 'Keep time to reply live.']], ['mbs']],
    ['co-pro', 'comptes', 'trend', ['Passe en compte professionnel', 'Switch to a professional account'], [
      ['Un compte professionnel Instagram donne accès aux statistiques.', 'An Instagram professional account gives you insights.'],
      ['Tu vois qui te suit et ce qui marche.', 'You see who follows you and what works.'],
      ['Le changement se fait gratuitement dans les paramètres.', 'You can switch for free in settings.']], ['ig']],
    ['se-image', 'securite', 'shield', ['Protège ton image', 'Protect your image'], [
      ['Ajoute un petit filigrane avec ton nom.', 'Add a small watermark with your name.'],
      ['Signale à la plateforme tout contenu volé ou republié.', 'Report stolen or reposted content to the platform.'],
      ['Pour un contenu illégal, tu peux aussi le signaler sur PHAROS.', 'For illegal content, you can also report it on PHAROS.']], ['ph', 'cnil']],
    ['se-bans', 'securite', 'shield', ['Évite les bannissements', 'Avoid getting banned'], [
      ['Lis les règles d’Instagram et de TikTok : la nudité y est interdite.', 'Read Instagram’s and TikTok’s rules: nudity is forbidden there.'],
      ['Lingerie, danse et twerk restent soumis aux règles de chaque plateforme.', 'Lingerie, dance and twerk are still subject to each platform’s rules.'],
      ['Évite les liens douteux dans ta bio.', 'Avoid dodgy links in your bio.']], ['igr', 'ttr']],
    ['se-pirate', 'securite', 'lock', ['Compte piraté : que faire', 'Hacked account: what to do'], [
      ['Change ton mot de passe et déconnecte les autres appareils.', 'Change your password and log out other devices.'],
      ['Active la double authentification.', 'Turn on two-factor authentication.'],
      ['Cybermalveillance.gouv.fr t’aide pas à pas.', 'Cybermalveillance.gouv.fr helps you step by step.']], ['cy']],
    ['se-2fa', 'securite', 'lock', ['Active la double authentification', 'Turn on two-factor authentication'], [
      ['Instagram, TikTok et Telegram proposent une protection en deux étapes.', 'Instagram, TikTok and Telegram all offer two-step protection.'],
      ['Utilise un mot de passe différent pour chaque compte.', 'Use a different password for each account.'],
      ['Ne donne jamais un code reçu par SMS.', 'Never share a code you receive by text.']], ['cy']],
    ['hc-apporte', 'honey', 'star', ['Ce que HoneymoonCherry t’apporte', 'What HoneymoonCherry gives you'], [
      ['Un profil vérifié 18+, tes feeds, ton salon des fans et le chat.', 'A verified 18+ profile, your feeds, your fan lounge and chat.'],
      ['Le bouton « Son abonnement » vers ton canal Telegram.', 'The "Her subscription" button to your Telegram channel.'],
      ['Aucune commission, et aucune promesse de revenus.', 'No commission, and no income promises.']], ['hcg']],
    ['hc-regles', 'honey', 'star', ['Ce qui est autorisé sur HoneymoonCherry', 'What is allowed on HoneymoonCherry'], [
      ['Lingerie, tenue sexy, danse, twerk et wine sont autorisés.', 'Lingerie, sexy outfits, dance, twerk and wine are allowed.'],
      ['La nudité et les actes sexuels sont interdits.', 'Nudity and sexual acts are forbidden.'],
      ['Dans le doute, demande à l’équipe avant de publier.', 'If in doubt, ask the team before posting.']], ['hcr']]
  ];

  var CR_I = { clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', thumb: '<path d="M7 10v12"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>', copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', prev: '<path d="m15 18-6-6 6-6"/>', next: '<path d="m9 18 6-6-6-6"/>', pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>', playf: '<path d="m7 4 13 8-13 8z"/>' };
  function crSvg(k) { return '<svg class="ci" viewBox="0 0 24 24" aria-hidden="true">' + (CR_I[k] || CS_I[k] || '') + '</svg>'; }
  var CR_ARW = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fff"/><path d="M32 14A18 18 0 1 1 14.9 26.4" fill="none" stroke="#7c3aed" stroke-width="3.4" stroke-linecap="round"/><path d="M11.4 31.6 14.9 26.4 20.4 29.4" fill="none" stroke="#7c3aed" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CR = { cat: 'all', q: '', list: [], cur: 0, step: 0, playing: true, tok: 0, off: 0, anim: false, box: null, wide: false };
  function crL() { return LANG_FR() ? 0 : 1; }
  function crNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function crCatName(c) { var x = CR_CATS.filter(function (k) { return k[0] === c; })[0]; return x ? x[crL() + 1] : c; }
  function crFilter() {
    var L = crL(), q = crNorm(CR.q).trim();
    CR.list = CR_T.filter(function (t) {
      if (CR.cat !== 'all' && t[1] !== CR.cat) return false;
      if (!q) return true;
      var hay = crNorm(t[3][L] + ' ' + t[4].map(function (s) { return s[L]; }).join(' ') + ' ' + crCatName(t[1]));
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    });
    if (CR.cur >= CR.list.length) CR.cur = 0;
  }
  function crSrcTxt(t) { var L = crL(); return t[5].map(function (k) { return CR_SRC[k] ? CR_SRC[k][L] : k; }).join(' · '); }
  function crVis() { return Math.min(CR.wide ? 12 : 6, CR.list.length); }
  function crBuild() {
    var box = CR.box, F = LANG_FR(), L = crL();
    var cnt = {}; CR_T.forEach(function (t) { cnt[t[1]] = (cnt[t[1]] || 0) + 1; }); cnt.all = CR_T.length;
    box.innerHTML = '<div class="cr-sr">' + crSvg('search') + '<input type="search" enterkeyhint="search" aria-label="' + (F ? 'Chercher un sujet' : 'Search a topic') + '" placeholder="' + (F ? 'Chercher un sujet : Telegram, prix, photo…' : 'Search a topic: Telegram, price, photo…') + '"><button type="button" data-cr="go">' + (F ? 'Chercher' : 'Search') + '</button></div>' +
      '<div class="cr-ch">' + CR_CATS.map(function (c) { return '<button type="button" data-cat="' + c[0] + '"' + (CR.cat === c[0] ? ' class="on"' : '') + '>' + c[L + 1] + '<small>' + (cnt[c[0]] || 0) + '</small></button>'; }).join('') + '</div>' +
      '<div class="cr-ring"><div class="cr-orb"></div><div class="cr-cds"></div>' +
      '<button type="button" class="cr-ar bl" data-cr="back" aria-label="' + (F ? 'Sujet précédent' : 'Previous topic') + '">' + CR_ARW + '</button><button type="button" class="cr-ar tr" data-cr="fwd" aria-label="' + (F ? 'Sujet suivant' : 'Next topic') + '">' + CR_ARW + '</button></div>' +
      '<p class="cr-ct"></p>' +
      '<div class="cr-wrap"><div class="cr-main"><div class="cr-pl"><span class="cr-lv"><i></i>STREAM</span><span class="cr-stp"></span>' +
      '<div class="cr-tx"><div class="cr-kk"></div><div class="cr-ty" aria-live="polite"></div></div>' +
      '<div class="cr-rl"><button type="button" class="cr-rb lk" data-cr="like"><i>' + crSvg('thumb') + '</i>' + (F ? 'J’aime' : 'Like') + '</button><button type="button" class="cr-rb" data-cr="copy"><i>' + crSvg('copy') + '</i>' + (F ? 'Copier' : 'Copy') + '</button><button type="button" class="cr-rb" data-cr="share"><i>' + crSvg('share') + '</i>' + (F ? 'Partager' : 'Share') + '</button></div>' +
      '<div class="cr-bt"><button type="button" class="cr-cb" data-cr="prev" aria-label="' + (F ? 'Étape précédente' : 'Previous step') + '">' + crSvg('prev') + '</button><button type="button" class="cr-cb p" data-cr="pp" aria-label="Pause">' + crSvg('pause') + '</button><button type="button" class="cr-cb" data-cr="next" aria-label="' + (F ? 'Étape suivante' : 'Next step') + '">' + crSvg('next') + '</button><div class="cr-bar"><u></u></div></div></div>' +
      '<h3 class="cr-ti"></h3><p class="cr-so"></p></div>' +
      '<div class="cr-side"><h4></h4><div class="cr-ls"></div></div></div>';
    var inp = box.querySelector('.cr-sr input'); inp.value = CR.q;
    inp.addEventListener('input', function () { CR.q = inp.value; crReset(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
    crSwipe(box.querySelector('.cr-ring'));
    crReset();
  }
  function crReset() { crFilter(); CR.off = 0; crCards(); crListRender(); crStart(); }
  function crCards() {
    var wrap = CR.box.querySelector('.cr-cds'), n = CR.list.length, L = crL(), ring = CR.box.querySelector('.cr-ring');
    if (!n) { wrap.innerHTML = '<div class="cr-empty">' + (LANG_FR() ? 'Aucun sujet trouvé. Essaie un autre mot.' : 'No topic found. Try another word.') + '</div>'; crCount(); return; }
    var V = crVis(), h = '';
    for (var p = -1; p <= V; p++) {
      var t = CR.list[(((CR.cur + p) % n) + n) % n];
      h += '<button type="button" class="cr-cd" data-p="' + p + '"><svg class="sl" viewBox="0 0 142 94" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="hmxCrG' + (p + 1) + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ec4899"/><stop offset=".5" stop-color="#a855f7"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect x="1.5" y="1.5" width="139" height="91" rx="17" fill="none" stroke="url(#hmxCrG' + (p + 1) + ')" stroke-width="2.2" stroke-dasharray="7 5" stroke-linecap="round"/></svg>' + crSvg(t[2]) + '<em>' + esc(t[3][L]) + '</em><small>' + esc(crCatName(t[1])) + ' · ' + (L ? 'sources' : 'sources') + '</small></button>';
    }
    wrap.innerHTML = h; crPlace(); crCount();
  }
  function crPlace() {
    var ring = CR.box && CR.box.querySelector('.cr-ring'); if (!ring) return;
    var W = ring.clientWidth, H = ring.clientHeight, cw = CR.wide ? 132 : 116, ch = CR.wide ? 84 : 76;
    var rx = Math.max(80, W / 2 - cw / 2 - (CR.wide ? 30 : 4)), ry = CR.wide ? 82 : 62, cx = W / 2, cy = H / 2, rot = -10 * Math.PI / 180;
    var orb = ring.querySelector('.cr-orb'); if (orb) { orb.style.width = (rx * 2) + 'px'; orb.style.height = (ry * 2) + 'px'; }
    var V = crVis();
    ring.querySelectorAll('.cr-cd').forEach(function (el) {
      var p = +el.getAttribute('data-p') - CR.off;
      var a = (p / Math.max(V, 1)) * Math.PI * 2 + Math.PI / 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      var X = cx + x * Math.cos(rot) - y * Math.sin(rot), Y = cy + x * Math.sin(rot) + y * Math.cos(rot);
      var d = (Math.sin(a) + 1) / 2, sc = .55 + .5 * d, op = .3 + .7 * d;
      if (p < 0) op *= Math.max(0, 1 + p); if (p > V - 1) op *= Math.max(0, V - p);
      el.style.transform = 'translate(' + (X - cw / 2).toFixed(1) + 'px,' + (Y - ch / 2).toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')';
      el.style.opacity = op.toFixed(3); el.style.zIndex = Math.round(d * 40);
      el.style.pointerEvents = op < .15 ? 'none' : '';
      el.classList.toggle('f', Math.abs(p) < .5);
    });
  }
  function crCount() {
    var c = CR.box.querySelector('.cr-ct'), n = CR.list.length, F = LANG_FR();
    c.textContent = n ? ((CR.cur + 1) + ' / ' + n + (F ? ' sujets · touche la flèche pour faire tourner' : ' topics · tap the arrow to spin')) : '';
  }
  function crRotate(steps, then) {
    var n = CR.list.length; if (!n || CR.anim || !steps) { if (then) then(); return; }
    CR.anim = true; var t0 = performance.now(), dur = Math.min(1300, 450 + 170 * Math.abs(steps));
    var red = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var arr = CR.box.querySelector(steps > 0 ? '.cr-ar.tr' : '.cr-ar.bl'); if (arr) { arr.classList.remove('spin'); void arr.offsetWidth; arr.classList.add('spin'); setTimeout(function () { arr.classList.remove('spin'); }, 650); }
    function fr(now) {
      var k = red ? 1 : Math.min(1, (now - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      CR.off = steps * e; crPlace();
      if (k < 1) { requestAnimationFrame(fr); return; }
      CR.cur = (((CR.cur + steps) % n) + n) % n; CR.off = 0; CR.anim = false; crCards(); if (then) then();
    }
    requestAnimationFrame(fr);
  }
  function crSel() {
    var f = CR.box.querySelector('.cr-cd.f'); if (!f) return;
    f.classList.add('sel'); clearTimeout(CR.selT); CR.selT = setTimeout(function () { f.classList.remove('sel'); }, 3000);
  }
  function crListRender() {
    var side = CR.box.querySelector('.cr-side'), ls = side.querySelector('.cr-ls'), L = crL(), F = !L;
    side.querySelector('h4').innerHTML = esc(CR.cat === 'all' ? (F ? 'Tous les sujets' : 'All topics') : (F ? 'Sujets ' : '') + crCatName(CR.cat) + (F ? '' : ' topics')) + ' <small>· ' + CR.list.length + (F ? ' sujets, défilent tout seuls' : ' topics, play on their own') + '</small>';
    ls.innerHTML = CR.list.map(function (t, i) {
      return '<button type="button" class="cr-it" data-i="' + i + '"><span class="cr-th">' + crSvg(t[2]) + '<em>' + esc(t[3][L]) + '</em><small>' + t[4].length + (F ? ' étapes' : ' steps') + '</small></span><span class="cr-tt">' + esc(t[3][L]) + '<small>' + (F ? 'Source HoneymoonCherry : ' : 'HoneymoonCherry source: ') + esc(crSrcTxt(t)) + '</small><i></i></span></button>';
    }).join('');
    crListMark();
  }
  function crListMark() {
    var ls = CR.box.querySelector('.cr-ls'), F = LANG_FR(); if (!ls) return;
    ls.querySelectorAll('.cr-it').forEach(function (b) {
      var on = +b.getAttribute('data-i') === CR.cur; b.classList.toggle('now', on);
      b.querySelector('i').textContent = on ? (F ? '▶ En cours' : '▶ Playing') : 'HoneymoonCherry · Coach';
    });
    var cur = ls.querySelector('.cr-it.now');
    if (cur) { var top = cur.offsetTop - ls.offsetTop; if (top < ls.scrollTop || top > ls.scrollTop + ls.clientHeight - cur.offsetHeight) { try { ls.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' }); } catch (e) { ls.scrollTop = top; } } }
  }
  function crStart() { CR.step = 0; crTopic(); crSel(); }
  function crTopic() {
    var t = CR.list[CR.cur], b = CR.box, L = crL(), F = !L;
    var kk = b.querySelector('.cr-kk'), ti = b.querySelector('.cr-ti'), so = b.querySelector('.cr-so'), lk = b.querySelector('.cr-rb.lk');
    if (!t) { kk.textContent = ''; b.querySelector('.cr-ty').textContent = ''; ti.textContent = ''; so.textContent = ''; b.querySelector('.cr-stp').textContent = ''; CR.tok++; return; }
    kk.textContent = t[3][L]; ti.textContent = t[3][L];
    so.textContent = (F ? 'Sources HoneymoonCherry : ' : 'HoneymoonCherry sources: ') + crSrcTxt(t);
    var likes = crStore('like'); lk.classList.toggle('on', !!likes[t[0]]);
    crListMark(); crCount(); crType();
  }
  function crType() {
    var t = CR.list[CR.cur]; if (!t) return;
    var b = CR.box, L = crL(), tok = ++CR.tok, steps = t[4], st = CR.step, words = steps[st][L].split(' '), w = 0;
    var ty = b.querySelector('.cr-ty'), bar = b.querySelector('.cr-bar u');
    b.querySelector('.cr-stp').textContent = (L ? 'Step ' : 'Étape ') + (st + 1) + ' / ' + steps.length;
    var red = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show() { ty.innerHTML = esc(words.slice(0, w).join(' ')) + '<i class="cr-cur"></i>'; bar.style.width = (((st + w / words.length) / steps.length) * 100).toFixed(1) + '%'; }
    function tick() {
      if (tok !== CR.tok) return;
      if (!CR.playing || document.hidden || !b.isConnected || b.offsetParent === null) { setTimeout(tick, 400); return; }
      if (red) w = words.length; else w++;
      show();
      if (w < words.length) {
        var last = words[w - 1], d = 150 + Math.random() * 120;
        if (/[,;:]$/.test(last)) d += 260; else if (/[.!?»]$/.test(last)) d += 480;
        if (last.length > 8) d += 60;
        setTimeout(tick, d);
      } else setTimeout(function nx() { if (tok !== CR.tok) return; if (!CR.playing || document.hidden || b.offsetParent === null) { setTimeout(nx, 400); return; } crNextStep(); }, red ? 6000 : 2400);
    }
    ty.innerHTML = '<i class="cr-cur"></i>'; setTimeout(tick, 350);
  }
  function crNextStep() {
    var t = CR.list[CR.cur]; if (!t) return;
    if (CR.step < t[4].length - 1) { CR.step++; crType(); }
    else { CR.tok++; crRotate(1, crStart); }
  }
  function crPrevStep() {
    if (CR.step > 0) { CR.step--; crType(); }
    else { CR.tok++; crRotate(-1, crStart); }
  }
  function crStore(k) { try { return JSON.parse(localStorage.getItem('hmx_cr_' + k) || '{}'); } catch (e) { return {}; } }
  function crSave(k, v) { try { localStorage.setItem('hmx_cr_' + k, JSON.stringify(v)); } catch (e) {} }
  function crSwipe(el) {
    var x0 = null, y0 = null;
    el.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) { CR.tok++; crRotate(dx < 0 ? 1 : -1, crStart); }
    }, { passive: true });
  }
  function crClick(e) {
    var b = CR.box; if (!b) return;
    var cat = e.target.closest('[data-cat]'); if (cat) { CR.cat = cat.getAttribute('data-cat'); b.querySelectorAll('.cr-ch button').forEach(function (x) { x.classList.toggle('on', x === cat); }); CR.cur = 0; crReset(); return; }
    var cd = e.target.closest('.cr-cd'); if (cd) { var p = +cd.getAttribute('data-p'); if (p !== 0) { CR.tok++; crRotate(p, crStart); } else crSel(); return; }
    var it = e.target.closest('.cr-it'); if (it) { CR.tok++; CR.cur = +it.getAttribute('data-i'); CR.off = 0; crCards(); crStart(); return; }
    var k = e.target.closest('[data-cr]'); if (!k) return; k = k.getAttribute('data-cr');
    var t = CR.list[CR.cur], L = crL(), F = !L;
    if (k === 'go') { var inp = b.querySelector('.cr-sr input'); CR.q = inp.value; crReset(); inp.blur(); return; }
    if (k === 'fwd' || k === 'back') { CR.tok++; crRotate(k === 'fwd' ? 1 : -1, crStart); return; }
    if (k === 'pp') { CR.playing = !CR.playing; var pp = b.querySelector('[data-cr="pp"]'); pp.innerHTML = crSvg(CR.playing ? 'pause' : 'playf'); pp.setAttribute('aria-label', CR.playing ? 'Pause' : (F ? 'Lecture' : 'Play')); return; }
    if (k === 'next') { CR.tok++; crNextStep(); return; }
    if (k === 'prev') { CR.tok++; crPrevStep(); return; }
    if (!t) return;
    if (k === 'like') {
      var m = crStore('like'), el = b.querySelector('.cr-rb.lk');
      if (m[t[0]]) { delete m[t[0]]; el.classList.remove('on'); }
      else { m[t[0]] = 1; el.classList.add('on', 'pp'); var s = document.createElement('span'); s.className = 'cr-pop'; s.textContent = '+1'; el.appendChild(s); setTimeout(function () { el.classList.remove('pp'); s.remove(); }, 900); }
      crSave('like', m); return;
    }
    var txt = t[3][L] + '\n' + t[4].map(function (s, i) { return (i + 1) + '. ' + s[L]; }).join('\n') + '\n' + (F ? 'Sources HoneymoonCherry : ' : 'HoneymoonCherry sources: ') + crSrcTxt(t) + '\nhttps://honeymooncherry.com';
    if (k === 'copy') { crCopy(txt); return; }
    if (k === 'share') {
      if (navigator.share) navigator.share({ title: t[3][L], text: t[3][L] + ' — HoneymoonCherry', url: 'https://honeymooncherry.com' }).catch(function () {});
      else crCopy(txt);
    }
  }
  function crCopy(txt) {
    function ok() { dfToast('Copié', 'Copied'); }
    try { navigator.clipboard.writeText(txt).then(ok, function () { crCopyOld(txt); ok(); }); } catch (e) { crCopyOld(txt); ok(); }
  }
  function crCopyOld(txt) { try { var a = document.createElement('textarea'); a.value = txt; a.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } catch (e) {} }
  function coachRing() {
    var onR = on('coachRing'); document.documentElement.classList.toggle('hmx-cr', onR);
    if (!onR) return;
    var P = document.getElementById('my-tab-panel-coach'); if (!P) return;
    var box = document.getElementById('hmx-cr');
    if (!box || box.parentNode !== P) {
      if (box) box.remove(); box = document.createElement('div'); box.id = 'hmx-cr'; P.insertBefore(box, P.firstChild);
      box.addEventListener('click', crClick); CR.box = box;
      if (window.ResizeObserver) new ResizeObserver(function () { var w = box.clientWidth >= 820; if (w !== CR.wide) { CR.wide = w; box.classList.toggle('wide', w); if (box.getAttribute('data-k')) crCards(); } else crPlace(); }).observe(box);
    }
    CR.box = box;
    var wide = box.clientWidth >= 820; if (wide !== CR.wide || !box.getAttribute('data-k')) { CR.wide = wide; box.classList.toggle('wide', wide); }
    var key = LANG_FR() ? 'fr' : 'en';
    if (box.getAttribute('data-k') !== key) { box.setAttribute('data-k', key); crBuild(); }
  }

  /* ================= v82f accueilPremium ================= */
  var AP_AD = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg>';
  function apAd(cls, F, big) {
    var d = document.createElement('div'); d.className = 'hmx-ap-ad ' + cls;
    d.setAttribute('data-k', F ? 'f' : 'e');
    d.innerHTML = '<span class="lb">' + (F ? 'PUBLICITÉ' : 'ADVERTISING') + '</span>' + (big ? AP_AD : '') + '<b>' + (F ? 'Votre marque ici' : 'Your brand here') + '</b><small>' + (F ? 'Annoncez sur HoneymoonCherry' : 'Advertise on HoneymoonCherry') + '</small><a href="mailto:contact@honeymooncherry.com?subject=' + encodeURIComponent(F ? 'Publicité HoneymoonCherry' : 'HoneymoonCherry advertising') + '">contact@honeymooncherry.com</a>';
    return d;
  }
  var AP_MARK = null;
  var AP_RT = null; try { window.addEventListener('resize', function () { clearTimeout(AP_RT); AP_RT = setTimeout(function () { try { accueilPremium(); } catch (e) {} }, 200); }); } catch (e) {}
  function accueilPremium() {
    var o = on('accueilPremium') && on('accueilHero'); document.documentElement.classList.toggle('hmx-ap', o);
    if (!o) { document.documentElement.classList.remove('hmx-ap-gd'); var wp0 = document.getElementById('hm-welcome-pill'); if (wp0 && AP_MARK && AP_MARK.parentNode && wp0.parentNode !== AP_MARK.parentNode) AP_MARK.parentNode.insertBefore(wp0, AP_MARK.nextSibling); return; }
    var main = document.querySelector('#vitrine-shell main'), hero = main && main.querySelector('.hero'); if (!hero) return;
    var F = fr(), k = F ? 'f' : 'e';
    var put = function (cls, big, ref, after) {
      var el = main.querySelector(':scope > .' + cls);
      if (el && el.getAttribute('data-k') !== k) { el.remove(); el = null; }
      if (!el && ref) { el = apAd(cls, F, big); if (after) ref.after(el); else ref.before(el); }
    };
    put('hmx-ap-box', true, hero, true);
    var cs = null; Array.prototype.forEach.call(main.querySelectorAll(':scope > .creator-carousel-section'), function (c) { cs = cs || c; });
    put('hmx-ap-ban', false, cs, false);
    put('hmx-ap-ban2', false, main.querySelector(':scope > .hmx-ah-soc'), true);
    var okG = hero.parentNode === main && !!main.querySelector(':scope > #vitrine-teaser-section') && !!main.querySelector(':scope > .creator-carousel-section');
    main.classList.toggle('hmx-ap-g', okG);
    /* v82h : sur ordi, la pastille Bienvenue passe au-dessus du hero (déplacée, pas recopiée) ; retour à sa place sur mobile */
    var wide = !!(window.matchMedia && matchMedia('(min-width:1024px)').matches) && okG;
    document.documentElement.classList.toggle('hmx-ap-gd', wide);
    var wp = document.getElementById('hm-welcome-pill');
    if (wp) {
      if (!AP_MARK && wp.parentNode && wp.parentNode !== main) { AP_MARK = document.createComment('hm-welcome-pill'); wp.parentNode.insertBefore(AP_MARK, wp); }
      if (wide && wp.parentNode !== main) main.insertBefore(wp, hero);
      else if (!wide && wp.parentNode === main && AP_MARK && AP_MARK.parentNode) AP_MARK.parentNode.insertBefore(wp, AP_MARK.nextSibling);
    }
    /* détails des cartes créatrices : badge 18+, en ligne, abonnés, likes, Entrer / Suivre */
    if (typeof roster === 'undefined' || !roster) return;
    Array.prototype.forEach.call(document.querySelectorAll('#vitrine-grid-row1 > .hmx-ah-cv'), function (cv) {
      var id = cv.getAttribute('data-id'), m = roster.find(function (x) { return x && x.id === id; }); if (!m) return;
      var on1 = !!cv.querySelector('.nm b i'), fol = parseInt(m.followersCount, 10) || 0, lk = parseInt(m.likesCount, 10) || 0;
      var key = [k, on1 ? 1 : 0, fol, lk].join('|');
      if (cv.getAttribute('data-ap') === key) return;
      Array.prototype.forEach.call(cv.querySelectorAll('.hmx-ap-x'), function (n) { n.remove(); });
      var ph = cv.querySelector('.ph2'), bg = document.createElement('div'); bg.className = 'hmx-ap-x hmx-ap-bg';
      bg.innerHTML = '<span class="vf">✓ ' + (F ? 'Vérifiée 18+' : 'Verified 18+') + '</span>' + (on1 ? '<span class="ol"><i></i>' + (F ? 'En ligne' : 'Online') + '</span>' : '');
      if (ph) ph.appendChild(bg);
      var st = document.createElement('div'); st.className = 'hmx-ap-x hmx-ap-st';
      st.innerHTML = '<span><b>' + fol + '</b> ' + (F ? 'abonnés' : 'followers') + '</span><span><b>' + lk + '</b> likes</span>';
      var bt = document.createElement('div'); bt.className = 'hmx-ap-x hmx-ap-bt';
      bt.innerHTML = '<button type="button" class="e">' + (F ? 'Entrer' : 'Enter') + ' ›</button><button type="button" class="f">♡ ' + (F ? 'Suivre' : 'Follow') + '</button>';
      var card = cv.previousElementSibling;
      bt.querySelector('.e').addEventListener('click', function (e) { e.stopPropagation(); var b = card && card.querySelector('.vitrine-enter-btn'); if (b) b.click(); });
      bt.querySelector('.f').addEventListener('click', function (e) { e.stopPropagation(); var b = card && card.querySelector('.card-fav-btn'); if (b) b.click(); else { var en = card && card.querySelector('.vitrine-enter-btn'); if (en) en.click(); } });
      cv.appendChild(st); cv.appendChild(bt); cv.classList.add('hmx-ap-on'); cv.setAttribute('data-ap', key);
    });
  }

  /* ================= v82j menuReseau ================= */
  function menuReseau() {
    var o = on('menuReseau') && on('menuSimple'); document.documentElement.classList.toggle('hmx-mnr', o);
    var root = document.getElementById('hmx-bs'); if (!root) return;
    var tt = root.querySelector('.bs-tt'), F = LANG_FR();
    var want = o ? (F ? 'Rejoins la communauté' : 'Join the community') : 'Menu';
    if (tt && tt.textContent !== want) tt.textContent = want;
    if (!o) return;
    var IC = { 'burger-become-member': 'heart', 'burger-apply-model': 'userplus', 'burger-creator-login': 'lock', 'burger-logout-item': 'logout' };
    root.querySelectorAll('.bs-row').forEach(function (r) {
      if (r.querySelector('.bs-bg')) return;
      var k = IC[r.getAttribute('data-bs')]; if (!k || !BM_IC[k]) return;
      var d = document.createElement('span'); d.className = 'bs-bg'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<svg viewBox="0 0 24 24">' + BM_IC[k] + '</svg>'; r.appendChild(d);
    });
  }

  /* ================= v82k connexionOrdi ================= */
  var CD_U = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 16 0v1"/></svg>';
  function cdFill(cont, isCreator, title) {
    if (!cont) return;
    var F = LANG_FR(), k = (F ? 'f' : 'e') + (isCreator ? 'c' : 'm') + '|' + title;
    var l = cont.querySelector(':scope > .hmx-cdl'), h = cont.querySelector(':scope > .hmx-cdh');
    if (l && l.getAttribute('data-k') === k && h) return;
    if (l) l.remove(); if (h) h.remove();
    l = document.createElement('div'); l.className = 'hmx-cdl'; l.setAttribute('data-k', k);
    l.innerHTML = '<img src="/logo-honeymooncherry-hc.webp" alt="HoneymoonCherry"><div class="k">' + (F ? 'Compte' : 'Account') + '</div><div class="t"></div><p class="d"></p>';
    l.querySelector('.t').textContent = title;
    l.querySelector('.d').textContent = isCreator ? (F ? 'Accède à ton tableau de bord, ton profil, tes feeds et ton salon des fans.' : 'Access your dashboard, your profile, your feeds and your fan lounge.') : (F ? 'Connecte-toi pour suivre tes créatrices, discuter et rejoindre leur salon des fans.' : 'Log in to follow your creators, chat and join their fan lounge.');
    h = document.createElement('div'); h.className = 'hmx-cdh';
    h.innerHTML = '<span class="a">' + CD_U + '</span><div><b>' + (F ? 'Connexion' : 'Log in') + '</b><small>' + (isCreator ? (F ? 'Compte créatrice' : 'Creator account') : (F ? 'Compte membre' : 'Member account')) + '</small></div>';
    cont.insertBefore(h, cont.firstChild); cont.insertBefore(l, cont.firstChild);
  }
  function connexionOrdi() {
    var wide = !!(window.matchMedia && matchMedia('(min-width:1024px)').matches);
    var o = on('connexionOrdi') && on('pagesSeparees') && wide; document.documentElement.classList.toggle('hmx-cd', o); document.documentElement.classList.toggle('hmx-cdm', o && on('connexionOrdiMembre'));
    if (!on('connexionOrdi')) { document.documentElement.classList.remove('hmx-cdlock'); return; }
    var F = LANG_FR();
    var cg = document.getElementById('creator-login-view'), ct = document.querySelector('#creator-gate .hmx-cxhero .h2');
    cdFill(cg, true, (ct && ct.textContent.trim()) || (F ? 'Créatrice' : 'Creator'));
    var mb = document.getElementById('member-modal-body'), mt = document.querySelector('#hmx-qm .hmx-qhero .hmx-cxh2');
    if (!on('connexionOrdiMembre')) { var oldm = mb && mb.querySelectorAll(':scope > .hmx-cdl, :scope > .hmx-cdh'); if (oldm) oldm.forEach(function (n) { n.remove(); }); mb = null; }
    cdFill(mb, false, (mt && mt.textContent.trim()) || (F ? 'Membre' : 'Member'));
    var cdVis = function (e) { return !!(e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'); };
    document.documentElement.classList.toggle('hmx-cdlock', !!(o && (cdVis(cg) || cdVis(mb))));
    [[cg, '.hmx-cxchip'], [mb, '.member-badge']].forEach(function (x) {
      var cont = x[0]; if (!cont) return;
      var l = cont.querySelector(':scope > .hmx-cdl'), ch = cont.querySelector(':scope > ' + x[1]), sc = cont.querySelector(':scope > .hmx-csec');
      if (!o || !l || !l.offsetHeight) { if (ch) ch.style.top = ''; if (sc) sc.style.top = ''; return; }
      var y = l.getBoundingClientRect().bottom + 26;
      if (ch) { ch.style.top = y + 'px'; y += ch.offsetHeight + 24; }
      if (sc) sc.style.top = y + 'px';
    });
  }
  try { window.addEventListener('resize', function () { clearTimeout(window.__hmxCdT); window.__hmxCdT = setTimeout(function () { try { connexionOrdi(); } catch (e) {} }, 200); }); } catch (e) {}

  function decorate() {
    try { chatDesign(); } catch (e) { console.error('chantier chat', e); }
    try { memberSpace(); } catch (e) { console.error('chantier membre', e); }
    try { modelPage(); } catch (e) { console.error('chantier page modele', e); }
    try { toolsDesign(); } catch (e) { console.error('chantier outils', e); }
    try { editDesign(); } catch (e) { console.error('chantier edit', e); }
    try { editSocial(); } catch (e) { console.error('chantier edit social', e); } /* v76d */
    try { membersDesign(); } catch (e) { console.error('chantier membres', e); }
    try { fastMembers(); } catch (e) {}
    try { complaintsDesign(); } catch (e) { console.error('chantier plaintes', e); }
    try { navDesign(); } catch (e) { console.error('chantier nav', e); }
    try { amFull(); } catch (e) {}
    try { framesDesign(); } catch (e) { console.error('chantier cadres', e); }
    try { chatFull(); } catch (e) {}
    try { menuDesign(); } catch (e) { console.error('chantier menu', e); }
    try { creatorLocks(); } catch (e) { console.error('chantier verrous', e); }
    try { reasonsDesign(); } catch (e) { console.error('chantier motifs', e); }
    try { amListDesign(); } catch (e) { console.error('chantier amicable liste', e); }
    try { amicableLock(); } catch (e) { console.error('chantier amicable bloc', e); }
    try { membersPreload(); } catch (e) { console.error('chantier membres photos', e); }
    try { chatThemes(); } catch (e) { console.error('chantier chat styles', e); }
    try { chatTopicsDesign(); } catch (e) { console.error('chantier chat sujets', e); }
    try { chatPermFix(); } catch (e) { console.error('chantier chat reessai', e); }
    try { hostSync(); } catch (e) {}
    try { guardWrap(); } catch (e) {}
    try { suTick(); } catch (e) {}
    document.documentElement.classList.toggle('hmx-tz', on('teaserAccueil'));
    document.documentElement.classList.toggle('hmx-pf', on('profilPhoto'));
    try { if (on('retirerPhoto') && window.vitrineCardHtml && !window.__hmxVgDone && typeof roster !== 'undefined' && roster && roster.some(function (m) { return m && m.filled && !m.photo; })) { window.__hmxVgDone = 1; vgWrap(); try { renderVitrineGrid(); } catch (e) {} } } catch (e) {}
    try { vgWrap(); rmWrap(); rmButtons(); rmVignettes(); pfCover(); } catch (e) {}
    try { pfFrame(); } catch (e) { console.error('chantier profil cadre', e); }
    try { profilInsta(); } catch (e) { console.error('chantier profil instagram', e); } /* v71 */
    try { vignettePost(); } catch (e) { console.error('chantier vignette post', e); } /* v75 */
    try { accueilSocial(); } catch (e) { console.error('chantier accueil social', e); } /* v76 */
    try { barreFixe(); } catch (e) { console.error('chantier barre fixe', e); } /* v80 */
    try { titreMenu(); } catch (e) { console.error('chantier titre menu', e); } /* v81f */
    try { filActu(); } catch (e) { console.error('chantier fil actu', e); }
    try { profilLayout(); } catch (e) { console.error('chantier profil layout', e); }
    try { dfWrap(); dfMenu(); dashTiles(); tgWire(); } catch (e) { console.error('chantier dashboard v62', e); }
    try { document.documentElement.classList.toggle('hmx-ms', on('msgSocial')); } catch (e) { console.error('chantier messages', e); } /* v79 */
    try { mainReel(); document.documentElement.classList.toggle('hmx-uni', on('uniTailles')); } catch (e) { console.error('chantier main reel', e); }
    try { salonFans(); } catch (e) { console.error('chantier salon des fans', e); }
    try { /* v67 accueil épuré */ var acc = on('accueilEpure'); document.documentElement.classList.toggle('hmx-acc', acc);
      if (acc) { var ey = document.getElementById('t-vitrine-eyebrow'), hh = ey && ey.closest('.hero'); if (hh) hh.classList.add('hmx-acc-h');
        Array.prototype.forEach.call(document.querySelectorAll('.creator-carousel-section'), function (c) { if (!c.closest('.teaser-strip-section')) c.classList.add('hmx-acc-sep'); }); } } catch (e) { console.error('chantier accueil', e); }
    try { menuBurger(); } catch (e) { console.error('chantier menu public v81z', e); }
    try { menuSimple(); } catch (e) { console.error('chantier menu simple v81zk', e); }
    try { menuReseau(); } catch (e) { console.error('chantier menu reseau v82j', e); }
    try { connexionOrdi(); } catch (e) { console.error('chantier connexion ordi v82k', e); }
    try { questionsCreatrice(); } catch (e) { console.error('chantier questions v81zl', e); }
    try { pagesQ1(); } catch (e) { console.error('chantier pages v81zb', e); }
    try { pagesQ2(); } catch (e) { console.error('chantier pages v81zi', e); }
    try { connexionsIdentiques(); } catch (e) { console.error('chantier connexions v81zm', e); }
    try { connexionSecurite(); } catch (e) { console.error('chantier connexions securite v81zv', e); }
    try { chargementHC(); } catch (e) { console.error('chantier chargement v81zw', e); }
    try { cherryViolet(); } catch (e) { console.error('chantier cherry violet v81zy', e); }
    try { motSecuriteSupprime(); } catch (e) { console.error('chantier mot securite v81zr', e); }
    try { accueilHero(); } catch (e) { console.error('chantier accueil hero v81w', e); }
    try { document.documentElement.classList.toggle('hmx-pv', on('profilViolet')); } catch (e) {}
    try { jaugesSocial(); } catch (e) { console.error('chantier jauges v82c', e); }
    try { legalCaches(); } catch (e) { console.error('chantier legal v82c', e); }
    try { coachStream(); } catch (e) { console.error('chantier coach v82c', e); }
    try { coachRing(); } catch (e) { console.error('chantier coach v82d', e); } /* v82b profil aux couleurs de l'accueil */
    try { feedsDecor(); } catch (e) { console.error('chantier feeds v81zz', e); }
    try { accueilPremium(); } catch (e) { console.error('chantier accueil v82f', e); } /* après accueilHero : les vignettes existent */
    try { tzWrap(); if (on('teaserAccueil')) { var _r = document.getElementById('vitrine-teaser-row'); if (_r && !_r.querySelector('.hmx-tz-name') && typeof roster !== 'undefined' && roster && roster.some(function (m) { return m && m.filled; })) window.renderVitrineTeaserRow(); } } catch (e) {}
    if (on('sansFlou') && document.documentElement.classList.contains('hm-age-locked')) noBlur();
    if (on('sansAge18')) noAgeGate();
    try {
      var cm0 = document.getElementById('chat-modal'); if (cm0) cm0.classList.toggle('hmx-nomodmenu', on('chatMenuModele'));
      var av0 = document.getElementById('hmcn-cm-avail'), gp0 = av0 && av0.previousElementSibling;
      if (av0 && gp0 && gp0.classList.contains('hmcn-cm-grp')) {
        var vis0 = Array.prototype.some.call(av0.querySelectorAll('button'), function (b) { return b.offsetParent !== null || getComputedStyle(b).display !== 'none' && b.style.display !== 'none' && !(cm0.classList.contains('hmx-nomodmenu') && /chat-occasion-btn|chat-subpack-btn/.test(b.id)); });
        gp0.style.display = vis0 ? '' : 'none';
      }
    } catch (e) {}
    ITEMS.forEach(function (it) {
      var el = document.getElementById(it.id);
      if (!el || el.getAttribute('data-hmcn') === '1' || !on(it.k)) return;
      el.setAttribute('data-hmcn', '1');
      if (it.kind === 'btn' || it.kind === 'tab') {
        el.classList.add('hmcn-btn');
        if (it.kind === 'tab') el.classList.add('hmcn-tab');
        if (it.blur) {
          var sp = document.createElement('span'); sp.className = 'hmcn-blur';
          while (el.firstChild) sp.appendChild(el.firstChild);
          el.appendChild(sp);
        }
        el.appendChild(badge(false));
      } else {
        el.classList.add('hmcn-row', 'hmcn-off');
        var br = document.createElement('span'); br.className = 'hmcn-break';
        el.appendChild(br);
        el.appendChild(badge(!!it.legal));
      }
    });

    drawer();

    // Montants de la créatrice (€, tokens, Segpay) : floutés + bandeau
    if (on('tips')) {
      var ca = document.getElementById('my-ca-month-stat');
      if (ca && !ca.classList.contains('hmcn-amount')) ca.classList.add('hmcn-amount');
      document.querySelectorAll('.hm-token-stat').forEach(function (x) { x.classList.add('hmcn-amount'); });
      document.querySelectorAll('.hm-earn-note').forEach(function (n) {
        if (n.getAttribute('data-hmcn') === '1') return;
        n.setAttribute('data-hmcn', '1');
        n.classList.add('hmcn-amount');
        var c = document.createElement('div'); c.className = 'hmcn-center'; c.appendChild(badge(false));
        n.insertAdjacentElement('afterend', c);
      });
    }

    /* v73 : partie « Paid gallery » du dashboard cachée (pas supprimée). Débloquer : SW.sansPayant.bloque = false */
    document.documentElement.classList.toggle('hmx-np', on('sansPayant'));
    document.documentElement.classList.toggle('hmx-m74', on('menuAllege')); /* v74 */
    document.documentElement.classList.toggle('hmx-m81s', on('menuAllege2')); /* v81s */
    var zP = document.getElementById('my-paid-content-zone'); if (zP && zP.parentElement) zP.parentElement.classList.add('hmx-np-hide');
    // Galerie payante (Content) : floutée + bandeau, la partie gratuite reste ouverte
    if (on('galeriePayante')) {
      var z = document.getElementById('my-paid-content-zone');
      var box = z && z.parentElement;
      if (box && !box.classList.contains('hmcn-zone')) {
        box.classList.add('hmcn-zone');
        var ov = document.createElement('div'); ov.className = 'hmcn-ov'; ov.appendChild(badge(false));
        box.appendChild(ov);
      }
    }

    // Profil de la créatrice : « Exclusive content » flouté + bandeau
    if (on('galeriePayante')) {
      document.querySelectorAll('.exclusive-grid').forEach(function (g) {
        var blk = g.closest('.room-section-block') || g.parentElement;
        if (!blk || blk.classList.contains('hmcn-zone')) return;
        blk.classList.add('hmcn-zone');
        var ov = document.createElement('div'); ov.className = 'hmcn-ov'; ov.appendChild(badge(false));
        blk.appendChild(ov);
      });
    }

    extras();
    faqLegal();

    // Membre : « Payment history » (le reste de l'onglet Achats ne change pas)
    if (on('paiementsMembre')) {
      var tb = document.getElementById('member-tab-body');
      if (tb) {
        var want = '';
        try { want = (typeof t === 'function') ? String(t('memberPurchaseHistoryTitle')).trim() : ''; } catch (e) {}
        tb.querySelectorAll('.member-section-title').forEach(function (h) {
          if (h.getAttribute('data-hmcn') === '1') return;
          var txt = (h.textContent || '').trim();
          if (!(txt === want || txt === 'Payment history' || txt === 'Historique des paiements')) return;
          h.setAttribute('data-hmcn', '1');
          var n = h.nextElementSibling;
          while (n && !n.classList.contains('member-section-title')) { n.classList.add('hmcn-hide'); n = n.nextElementSibling; }
          var c = document.createElement('div'); c.style.margin = '8px 0 4px'; c.appendChild(badge(false));
          h.insertAdjacentElement('afterend', c);
        });
      }
    }
  }

  /* ---------- Menu créatrice : tiroir des fonctionnalités en préparation ----------
     Ordre et numéros fixes (1 à 7). Une partie débloquée (false) n'entre pas
     dans le tiroir : elle reste à sa place d'origine dans sa catégorie. */
  var M74_HIDE = ['my-tab-btn-tipmenu', 'my-tab-btn-games', 'my-tab-btn-privateshow', 'my-tab-btn-ca']; /* v74 */
  var DRAWER = ['my-tab-btn-tipmenu', 'my-tab-btn-games', 'my-tab-btn-privateshow', 'my-tab-btn-ca', 'my-tab-btn-coach', 'my-tab-btn-rules', 'my-tab-btn-legal'];
  function drawer() {
    document.querySelectorAll('.my-tabs.hm-cat-wrap').forEach(function (wrap) {
      var list = [];
      DRAWER.forEach(function (id, i) {
        var it = null; for (var k = 0; k < ITEMS.length; k++) if (ITEMS[k].id === id) it = ITEMS[k];
        var b = wrap.querySelector('#' + id);
        if (b && it && on(it.k)) list.push({ b: b, n: i + 1 });
      });
      var dr = wrap.querySelector(':scope > .hmcn-drawer');
      var todo = list.filter(function (x) { return !x.b.closest('.hmcn-drawer'); });
      if (!todo.length && dr) return;
      if (!list.length) return;
      if (!dr) {
        dr = document.createElement('div'); dr.className = 'hmcn-drawer';
        dr.innerHTML = '<div class="hmcn-dh" role="button" tabindex="0"><img src="' + HELMET + '" alt=""><span class="hmcn-dt"><b>Crafted for our first members</b><i>HoneymoonCherry team</i></span><span class="hmcn-cnt"></span><span class="hmcn-chev"></span></div><div class="hmcn-db"></div>';
        var head = dr.querySelector('.hmcn-dh');
        var tog = function () { dr.classList.toggle('open'); };
        head.addEventListener('click', tog);
        head.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
        wrap.appendChild(dr);
      } else if (dr !== wrap.lastElementChild) { wrap.appendChild(dr); }
      var body = dr.querySelector('.hmcn-db');
      todo.forEach(function (x) {
        var cat = x.b.closest('.hm-cat');
        var title = cat && cat.querySelector('.hm-cat-title');
        var em = title && title.querySelector('span'); x.b.setAttribute('data-hmcn-cat', title ? ((em ? em.textContent + ' ' : '') + (title.textContent || '').replace(em ? em.textContent : '', '')).trim() : '');
        if (!x.b.querySelector('.hmcn-num')) { var nm = document.createElement('span'); nm.className = 'hmcn-num'; nm.textContent = x.n; x.b.insertBefore(nm, x.b.firstChild); }
        x.b.setAttribute('data-hmcn-n', x.n);
      });
      // Reconstruit le tiroir dans l'ordre 1 → 7, groupé par catégorie d'origine
      var all = list.slice().sort(function (a, c) { return a.n - c.n; });
      body.innerHTML = '';
      var last = null;
      all.forEach(function (x) {
        var c = x.b.getAttribute('data-hmcn-cat') || '';
        if (c !== last) { var h = document.createElement('div'); h.className = 'hmcn-sub'; h.textContent = c; body.appendChild(h); last = c; }
        body.appendChild(x.b);
      });
      dr.querySelector('.hmcn-cnt').textContent = String(all.filter(function (x) { return !(on('menuAllege2') && x.b.id === 'my-tab-btn-rules'); }).length); /* v81s : Rules caché, non compté */
      /* v74 : tiroir du menu caché quand tout ce qu'il contient est caché (menuAllege) */
      dr.classList.toggle('hmx-m74-empty', on('menuAllege') && all.every(function (x) { return M74_HIDE.indexOf(x.b.id) >= 0; }));
      // Catégorie vidée par le tiroir : cachée (elle revient si une partie est débloquée)
      wrap.querySelectorAll(':scope > .hm-cat').forEach(function (cat) {
        cat.classList.toggle('hmcn-cat-empty', !cat.querySelector('.hm-cat-grid > *'));
      });
    });
  }

  /* ---------- FAQ, Legal framework, Universe ---------- */
  var FAQ_BLOCK = [0, 4];  // « unlock paid content » et « paid content revenue split » (même ordre dans toutes les langues)
  var LEGAL_BLOCK = ['hm-legal-ch-access', 'hm-legal-ch-formats'];  // 06 et 07
  function faqLegal() {
    if (on('faq')) {
      var fb = document.getElementById('faq-body');
      if (fb) {
        var items = fb.querySelectorAll(':scope > .faq-item');
        FAQ_BLOCK.forEach(function (i) {
          var it = items[i];
          if (!it || it.classList.contains('hmcn-faq')) return;
          it.classList.add('hmcn-faq'); it.classList.remove('open');
          it.appendChild(badge(true));
        });
      }
      ['faq-close', 'legal-modal-close'].forEach(function (cid) {
        var fc = document.getElementById(cid);
        if (fc && fc.style.display !== 'none') {
          fc.style.display = 'none';
          var row = fc.parentElement;
          if (row && row.children.length === 1) row.style.display = 'none';
        }
      });
    }
    if (on('regles')) {
      LEGAL_BLOCK.forEach(function (id) {
        document.querySelectorAll('details[id="' + id + '"]').forEach(function (d) {
          if (d.open) d.open = false;
          if (d.classList.contains('hmcn-lock')) return;
          d.classList.add('hmcn-lock');
          var sm = d.querySelector(':scope > summary');
          if (!sm) return;
          var br = document.createElement('span'); br.className = 'hmcn-break';
          sm.appendChild(br); sm.appendChild(badge(true, true));
        });
      });
    }
    if (on('universe')) {
      ['vitrine-universe-row', 'burger-universe'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !el.classList.contains('hmcn-hide')) el.classList.add('hmcn-hide');
      });
      // Titre gardé, nouvelle phrase
      var sub = document.querySelector('#vitrine-universe-title .universe-section-sub');
      var one = fr() ? 'Un monde, une seule expérience HoneymoonCherry' : 'One world, one HoneymoonCherry experience';
      if (sub && sub.textContent !== one) sub.textContent = one;
    }
  }

  /* ---------- Ajouts du nouveau modèle (pas des blocages) ---------- */
  function fr() { try { return typeof LANG === 'undefined' || LANG === 'fr'; } catch (e) { return true; } }
  var CAM = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D6A94E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  var photoUid = null, photoUrl = '', photoUnsub = null;
  function memberUid() { try { var u = memberAuth && memberAuth.currentUser; return (u && !u.isAnonymous) ? u.uid : null; } catch (e) { return null; } }
  function watchPhoto() {
    var uid = memberUid();
    if (uid === photoUid) return;
    if (photoUnsub) { try { photoUnsub(); } catch (e) {} photoUnsub = null; }
    photoUid = uid; photoUrl = '';
    if (!uid) return;
    try {
      photoUnsub = memberDb.collection('members').doc(uid).onSnapshot(function (d) {
        photoUrl = (d.exists && d.data().photoURL) || ''; schedule();
      }, function () {});
    } catch (e) {}
  }
  function extras() {
    // 2. Pastille de bienvenue : photo du membre + « Join your space here »
    watchPhoto();
    var inner = document.querySelector('#hm-welcome-pill .hm-welcome-inner.is-member');
    if (inner) {
      var spans = inner.querySelectorAll(':scope > span');
      var txt = null;
      for (var i = 0; i < spans.length; i++) { if (!spans[i].classList.contains('hm-welcome-ico') && spans[i].querySelector('b')) { txt = spans[i]; break; } }
      if (txt) {
        var j = txt.querySelector('.hmcn-join');
        var jt = fr() ? 'Rejoins ton espace ici' : 'Join your space here';
        if (!j) { j = document.createElement('span'); j.className = 'hmcn-join'; txt.appendChild(j); }
        if (j.textContent !== jt) j.textContent = jt;
      }
      var ico = inner.querySelector('.hm-welcome-ico');
      if (ico) {
        var cur = ico.querySelector('img.hmcn-av');
        if (photoUrl) {
          if (!cur || cur.getAttribute('src') !== photoUrl) {
            ico.innerHTML = ''; var im = document.createElement('img'); im.className = 'hmcn-av'; im.alt = ''; im.src = photoUrl;
            ico.appendChild(im); ico.classList.add('hmcn-has'); ico.setAttribute('data-hm-noblur', '');
          }
        }
      }
    }

    // 3. Profil du membre : rond en pointillés « Add photo » tant qu'il n'y a pas de photo
    var pv = document.getElementById('member-avatar-preview');
    if (pv) {
      var hasImg = !!pv.querySelector('img');
      var busy = (pv.textContent || '').trim() === '…';
      if (hasImg || busy) { pv.classList.remove('hmcn-addph'); }
      else if (!pv.classList.contains('hmcn-addph') || !pv.querySelector('b') || pv.querySelector('b').textContent !== (fr() ? 'Ajouter une photo' : 'Add photo')) {
        pv.classList.add('hmcn-addph');
        pv.innerHTML = CAM + '<b>' + (fr() ? 'Ajouter une photo' : 'Add photo') + '</b>';
        pv.onclick = function () { var inp = document.getElementById('member-avatar-input'); if (inp) inp.click(); };
      }
    }
  }

  var queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; try { decorate(); } catch (e) { console.error('chantier decorate', e); } }); }

  /* ---------- Clics : bloqués avant que le site ne les reçoive ---------- */
  document.addEventListener('click', function (e) {
    var t0 = e.target && e.target.closest ? e.target : null;
    if (!t0) return;
    if (on('coachMembrePage') && t0.closest('.coach-theme-btn.hmcn-theme-lock')) {
      e.preventDefault(); e.stopImmediatePropagation(); popLock(); return;
    }
    if (on('amicableBloc') && t0.closest('#chat-amicable-btn, .hm-am-buy-btn')) {
      e.preventDefault(); e.stopImmediatePropagation(); popLock(); return;
    }
    if (on('chatBoutons') && t0.closest('#chat-mod-btn, #chat-tip-btn, #chat-modal .chat-tab-btn[data-tab="commandes"], #chat-modal .chat-tab-btn[data-tab="abonnement"]')) {
      e.preventDefault(); e.stopImmediatePropagation(); popLock(); return;
    }
    if (on('abonnement') && t0.closest('#chat-subscribe-member-btn')) {
      e.preventDefault(); e.stopImmediatePropagation();
      var mm = document.getElementById('chat-modal'); if (mm) mm.classList.remove('hmcn-menu-on');
      window.open(PREMIUM_URL, '_blank', 'noopener');
      return;
    }
    if (on('faq') && t0.closest('#faq-body .faq-item.hmcn-faq')) {
      e.preventDefault(); e.stopImmediatePropagation(); pop(true); return;
    }
    if (on('regles')) {
      var lk = t0.closest('details.hmcn-lock > summary');
      var tc = t0.closest('.lg-toc button[data-target]');
      if (lk || (tc && LEGAL_BLOCK.indexOf(tc.getAttribute('data-target')) !== -1)) {
        e.preventDefault(); e.stopImmediatePropagation(); pop(true); return;
      }
    }
    if (on('paiementsMembre') && t0.closest('#topbar-token-pill, .hm-mbar-tok')) {
      e.preventDefault(); e.stopImmediatePropagation(); pop(false); return;
    }
    if (on('abonnement') && t0.closest('#my-subscription-btn')) {
      e.preventDefault(); e.stopImmediatePropagation();
      window.open(PREMIUM_URL, '_blank', 'noopener');
      return;
    }
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      if (on(it.k) && t0.closest('#' + it.id)) {
        e.preventDefault(); e.stopImmediatePropagation();
        pop(!!it.legal);
        return;
      }
    }
  }, true);

  /* ---------- Création de compte membre : plus de vérification d'âge ----------
     La fenêtre « Verify your age to create your account » ne s'ouvre plus :
     le membre arrive directement sur l'inscription. (Le live garde sa mention +18.) */
  function unlockSignup() {
    var orig = window.renderMemberSignup;
    if (typeof orig !== 'function' || orig.__hmcn) return;
    var wrapped = function () {
      if (!on('ageInscription')) return orig.apply(this, arguments);
      var keep = window.hmAgeLocked;
      window.hmAgeLocked = function () { return false; };
      try { return orig.apply(this, arguments); }
      finally { window.hmAgeLocked = keep; }
    };
    wrapped.__hmcn = true;
    window.renderMemberSignup = wrapped;
  }

  /* ---------- Réglages du tableau de bord (plus tard) ---------- */
  function loadDashboard() {
    try {
      if (typeof db === 'undefined' || !db || typeof db.collection !== 'function') return;
      db.collection('config').doc('interrupteurs').get().then(function (snap) {
        if (!snap || !snap.exists) return;
        var d = snap.data() || {};
        Object.keys(d).forEach(function (k) { if (SW[k] && typeof d[k] === 'boolean') SW[k].bloque = d[k]; });
      }).catch(function () {});
    } catch (e) {}
  }

  function start() {
    css();
    unlockSignup();
    decorate();
    try { tkWrapSummary(); } catch (e) {}
    if (window.MutationObserver) new MutationObserver(function () { try { amFill(); } catch (e) {} try { chatThemes(); } catch (e) {} try { chatTopicsDesign(); } catch (e) {} try { chatPermFix(); } catch (e) {} try { hostSync(); } catch (e) {} try { modelPage(); } catch (e) {} try { toolsDesign(); } catch (e) {} try { editDesign(); } catch (e) {} try { membersDesign(); } catch (e) {} try { framesDesign(); } catch (e) {} schedule(); }).observe(document.body, { childList: true, subtree: true });
    /* v81k : le titre part en même temps que la page dès le clic sur une entrée du menu (sans attendre un autre changement de la page) */
    document.addEventListener('click', function (e) { if (!on('titreAnim')) return; var b = e.target && e.target.closest && e.target.closest('#hm-cmenu .my-tab-btn'); if (!b) return; [0, 40, 120].forEach(function (d) { setTimeout(function () { try { titreMenu(); } catch (er) {} }, d); }); }, true);
    setTimeout(loadDashboard, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.hmChantier = { interrupteurs: SW, estBloque: on };
})();
