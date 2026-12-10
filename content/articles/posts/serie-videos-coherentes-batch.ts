import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-10";
const IMG = "/images/articles/serie-videos-coherentes-batch";
const KLING_4 = "https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling";
const KLING_ELEMENTS = "https://kling.ai/blog/kling-3-subject-binding-character-consistency";
const FLOW_VIDEOS = "https://support.google.com/flow/answer/16353334?hl=en";
const FLOW_MODELS = "https://support.google.com/flow/answer/16352836?hl=en";
const LG_EP1 = "https://www.youtube.com/watch?v=eZ_JlaLDJ-8";
const LG_EP2 = "https://www.youtube.com/watch?v=z-YRrutXaFE";
const LG_JOURNAL = "https://www.youtube.com/watch?v=0cyYhSMIRF4";

const FAQ = [
  {
    question: "Comment garder le même personnage d'un épisode à l'autre en vidéo IA ?",
    answer:
      "Avec des références enregistrées dans l'outil et réutilisées à chaque génération. Chez Kling, on crée un élément à partir de quatre images au plus (face, profil, dos, détail) ou d'un clip de 3 à 8 secondes. Dans Google Flow, on appelle le personnage par son nom avec @ et on ajoute les mêmes ingrédients d'un clip à l'autre. Le texte seul ne suffit jamais sur dix épisodes.",
  },
  {
    question: "Faut-il produire une série vidéo IA épisode par épisode ?",
    answer:
      "Non, c'est la façon la plus lente et la moins cohérente. Écris d'abord tous les épisodes, liste tous les plans, puis génère par lots de plans qui partagent le même décor et les mêmes références, dans la même session. Le montage, lui, se fait épisode par épisode.",
  },
  {
    question: "Combien de références peut-on donner à Kling 4.0 ?",
    answer:
      "D'après le billet de lancement de Kling du 30 septembre 2026, jusqu'à 15 références par génération : 10 images au plus, 5 vidéos au plus (30 secondes en tout) et 7 sujets, un sujet pouvant porter sa propre voix. Le billet annonçait un accès anticipé puis un déploiement plus large en octobre.",
  },
  {
    question: "Comment garder la même voix sur toute la série ?",
    answer:
      "En liant la voix au personnage plutôt qu'en la décrivant dans chaque prompt. Kling accepte un enregistrement de 5 à 30 secondes attaché à l'élément. Google Flow propose une référence de voix à un seul locuteur avec Omni Flash, uniquement dans les générations qui utilisent des ingrédients.",
  },
  {
    question: "Que faire si l'outil change de modèle au milieu de la saison ?",
    answer:
      "Garde tes références d'origine en fichiers chez toi et relance un plan test avant de continuer. Exemple réel : Google Flow annonce le retrait de Nano Banana Pro le 22 décembre 2026, alors que Google le recommandait pour fabriquer les images d'ingrédients. Si tes fiches sortent de ce modèle, archive-les maintenant.",
  },
  {
    question: "Combien de temps prend une série vidéo IA ?",
    answer:
      "Ça dépend de la longueur et du niveau d'exigence. Pour Lost Garden, ma série animée, le premier épisode de 17 minutes m'a demandé 63 heures, et j'annonce environ six semaines par épisode. Une mini-série de dix épisodes de 45 secondes se compte plutôt en jours, à condition d'avoir posé la bible avant de générer.",
  },
];

export const serieVideosCoherentesBatch: Article = {
  title: "Série vidéo IA : 10 épisodes cohérents produits en batch",
  slug: "serie-videos-coherentes-batch",
  description:
    "Produire une série vidéo IA en batch : bible de série, références Kling et Google Flow, génération par lots de plans et contrôle sur planche, sans dérive.",
  excerpt:
    "Dix épisodes, le même personnage, la même lumière, la même voix. La méthode tient en une bible de série, des références enregistrées dans l'outil et une génération par lots de plans au lieu d'épisode par épisode.",
  category: "workflow-creatif",
  tags: ["série vidéo ia", "batch", "cohérence", "kling", "google flow", "personnage", "production"],
  date: "2026-12-10",
  updatedAt: "2026-12-10",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/serie-videos-coherentes-batch.webp",
  imageAlt:
    "Petit studio installé dans une ancienne boulangerie au petit matin : huit écrans alignés montrent le même renard de dessin animé dans huit décors, une femme aux cheveux gris tressés compare les écrans à une fiche de personnage imprimée, un jeune homme range des cartes mémoire sur un comptoir en marbre",
  keywords: [
    "série vidéo ia",
    "batch vidéo ia",
    "vidéos cohérentes ia",
    "même personnage vidéo ia",
    "produire série ia",
  ],
  relatedSlugs: ["batch-produire-visuels-coherents-serie", "personnage-coherent-ia", "automatiser-production-contenu-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**À l'épisode 4, ton personnage n'a plus la même tête qu'à l'épisode 1.** Le manteau a changé de rouge, la cuisine a gagné une fenêtre, la voix a pris dix ans. Chaque clip tient tout seul. Mets-les bout à bout et le spectateur décroche.",
    },
    {
      type: "p",
      text: "Je te montre comment produire une série en batch : la bible qui fixe ce qui ne bouge pas, les références à enregistrer dans Kling ou Google Flow, l'ordre de génération qui garde la lumière stable, et le contrôle qui repère une dérive avant le montage.",
    },
    {
      type: "p",
      text: "Fil rouge : une mini-série de dix épisodes de 45 secondes pour YouTube Shorts, avec un renard roux qui s'appelle Pistache et vit au-dessus d'une boulangerie. C'est un exemple construit pour l'article, aucun plan n'a été généré pour l'écrire. Pour une série d'images fixes (carrousels, visuels de marque), le guide pour [produire 50 visuels cohérents](/blog/batch-produire-visuels-coherents-serie) est plus adapté.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qui fait tenir une série vidéo IA",
    },
    {
      type: "h3",
      id: "bible-de-serie",
      text: "Une bible écrite avant le premier prompt",
    },
    {
      type: "p",
      text: "Les séries télé ont une bible : un document qui dit qui sont les personnages, où ils vivent, comment chaque épisode est construit. En vidéo IA, je l'écris surtout pour le modèle : elle liste ce qu'il n'a pas le droit de réinventer d'une génération à l'autre.",
    },
    {
      type: "p",
      text: "La bible de Pistache tient en une page : le renard (pelage roux, ventre crème, écharpe vert pistache, une oreille cornée), trois décors (la boulangerie, le toit, le marché), une palette (ocre, vert sauge, bleu de fin de journée), un format (9:16, 45 secondes), une voix et une structure d'épisode identique. Tout le reste peut varier.",
    },
    {
      type: "h3",
      id: "lots-de-plans",
      text: "Générer par lots de plans, monter par épisode",
    },
    {
      type: "p",
      text: "L'erreur naturelle consiste à faire l'épisode 1 en entier, puis l'épisode 2. Chaque session repart de zéro et la lumière de la boulangerie glisse un peu à chaque fois. Fais l'inverse : liste tous les plans des dix épisodes, regroupe-les par décor et par type (tous les plans larges de la boulangerie, tous les gros plans de Pistache sur le toit), et génère-les ensemble avec les mêmes références.",
    },
    {
      type: "p",
      text: "C'est le principe du tournage dans le désordre au cinéma : on filme toutes les scènes d'un décor pendant qu'il est monté et éclairé, quel que soit leur ordre dans le film. Le montage remet ensuite chaque plan à sa place.",
    },
    {
      type: "p",
      text: "Ce que j'en retiens sur ma propre série : sur [Lost Garden](" + LG_EP1 + "), le Chevalier Lanterne traverse deux épisodes sortis à trois mois et demi d'écart ([épisode 2](" + LG_EP2 + ") le 15 septembre 2026). Sur la planche ci-dessous, le cimier du casque varie légèrement d'un plan à l'autre. Côte à côte, ça se voit. Pendant l'épisode, beaucoup moins, parce que la silhouette, l'écharpe crème, les épaulières et les deux yeux noirs ne bougent pas.",
    },
    {
      type: "screenshot",
      src: `${IMG}-lost-garden.webp`,
      alt: "Planche de quatre images extraites de Lost Garden : le Chevalier Lanterne, casque blanc à deux yeux noirs, écharpe crème et épaulières brunes, deux fois dans la forêt bleue de l'épisode 1 (07:03 et 08:51), puis dans une grotte sombre et devant un feu orange dans l'épisode 2 (03:25 et 13:48)",
      caption: "Le même personnage sur deux épisodes de Lost Garden, images extraites des épisodes publiés sur YouTube (29 mai et 15 septembre 2026), timecodes indiqués. Planche montée le 10 décembre 2026.",
      source: LG_EP2,
      capturedAt: CAPTURE,
      width: 1304,
      height: 556,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Produire une série vidéo IA en batch, étape par étape",
    },
    {
      type: "p",
      text: "Commence par remplir la bible. Le tableau suivant est mon modèle, rempli pour Pistache. La dernière colonne dit où chaque ligne vit concrètement dans l'outil.",
    },
    {
      type: "table",
      caption: "Bible de série vidéo IA en sept lignes, exemple de Pistache (modèle de l'auteur)",
      headers: ["Élément fixe", "Ce que tu figes", "Exemple Pistache", "Où ça vit dans l'outil"],
      rows: [
        ["Personnage", "Silhouette, couleurs, accessoire signature", "Renard roux, écharpe vert pistache, oreille cornée", "Élément Kling ou personnage @ dans Flow"],
        ["Décors", "Trois lieux maximum, une image de référence chacun", "Boulangerie, toit, marché", "Image de référence sans personnage"],
        ["Palette et lumière", "Trois couleurs, une heure de la journée par décor", "Ocre, vert sauge, bleu de fin de journée", "Même image de style ajoutée à chaque lot"],
        ["Format", "Ratio, durée, résolution", "9:16, 45 s, 720p", "Réglages notés, jamais changés en cours de saison"],
        ["Voix", "Un enregistrement de référence", "Voix légèrement voilée, phrases courtes", "Voix liée à l'élément (Kling) ou référence de voix (Flow)"],
        ["Structure d'épisode", "Le même squelette à chaque fois", "Accroche 3 s, quatre plans, chute, plan signature", "Gabarit de montage"],
        ["Plan signature", "Un plan identique dans chaque épisode", "Pistache qui saute sur le toit au coucher du soleil", "Généré une fois, réutilisé tel quel"],
      ],
    },
    {
      type: "p",
      text: "Côté outils, je retiens deux plateformes dont la documentation décrit clairement une bibliothèque de références réutilisables. Chez Kling, le billet de lancement de Kling 4.0 du 30 septembre 2026 annonce jusqu'à 15 références par génération : 10 images, 5 vidéos (30 secondes en tout) et 7 sujets, un sujet pouvant porter sa voix. Le même billet annonce la génération native de 30 secondes et ajoute le français aux langues de dialogue.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-omni-reference.webp`,
      alt: "Billet de lancement de Kling 4.0, section « Omni Reference for Greater Creative Control » : jusqu'à 15 références par génération, dont 10 images, 5 vidéos pour 30 secondes au total et 7 sujets, avec une voix possible par sujet",
      caption: "Billet « Introducing Kling 4.0 » publié par Kling AI le 30 septembre 2026, section Omni Reference. Capture du 10 décembre 2026.",
      source: KLING_4,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La fabrication d'un sujet est décrite dans un billet de Kling du 26 juin 2026 sur les Elements de la version 3.0 : quatre images au plus (face, profil, dos, détail), ou un clip de 3 à 8 secondes d'un seul personnage, plus une voix de 5 à 30 secondes. Le billet parle explicitement des récits en épisodes comme cas d'usage.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-elements.webp`,
      alt: "Billet de Kling sur le Subject Binding, section « Elements 3.0: Building the Character DNA » : bibliothèque de personnages, d'objets et de décors, création d'un élément à partir de quatre images de référence montrant face, profil, dos et détail",
      caption: "Billet « Kling 3.0 Subject Binding » publié par Kling AI le 26 juin 2026, section Elements 3.0. Capture du 10 décembre 2026.",
      source: KLING_ELEMENTS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Dans Google Flow, l'[aide officielle « Create videos in Google Flow »](" + FLOW_VIDEOS + ") décrit deux mécanismes : un personnage enregistré qu'on appelle en tapant @ suivi de son nom, et des ingrédients (images ou vidéos de référence) qu'on garde d'un clip à l'autre pour le personnage et les objets clés. La même page conseille des références sur fond uni et un rendu homogène entre toutes les images d'ingrédients.",
    },
    {
      type: "screenshot",
      src: `${IMG}-flow-ingredients.webp`,
      alt: "Page d'aide Google Flow, section « Add references to your prompt » : ajouter un personnage en tapant @ suivi de son nom, exemple « @CaptainZoro walking through a futuristic city », puis début de la section sur les références visuelles réutilisées d'un clip à l'autre",
      caption: "Aide Google Flow « Create videos in Google Flow », version ordinateur, section Add references to your prompt. Capture du 10 décembre 2026.",
      source: FLOW_VIDEOS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "ol",
      items: [
        "**Fabrique les fiches de référence en images fixes.** Pistache de face, de profil, de dos, plus un détail de l'écharpe, sur fond uni. Si le visage dérive déjà en image, il dérivera en vidéo : la méthode pour [garder un personnage cohérent en image](/blog/personnage-coherent-ia) se règle avant de passer à l'animation.",
        "**Enregistre le personnage dans l'outil.** Un élément Kling ou un personnage @ dans Flow, avec sa voix si tu en as une. Ajoute une image par décor, vide de tout personnage.",
        "**Écris les dix épisodes avant de générer quoi que ce soit.** Puis découpe-les en plans dans un tableur : épisode, numéro de plan, décor, cadrage, action en une phrase. Dix épisodes de quatre plans plus le plan signature donnent une quarantaine de lignes.",
        "**Trie le tableur par décor, puis par cadrage.** Tu obtiens tes lots : tous les plans larges de la boulangerie, tous les plans du toit, tous les gros plans. Chaque lot se génère dans la même session, avec les mêmes références et le même début de prompt.",
        "**Nomme chaque fichier dès le téléchargement.** EP03_P02_v1, EP03_P02_v2. Sans ça, quarante plans et leurs variantes deviennent illisibles en une soirée.",
        "**Contrôle sur une planche avant de monter.** Une image de chaque plan d'un même décor côte à côte. La dérive saute aux yeux sur une planche, alors qu'elle passe inaperçue clip par clip.",
        "**Monte avec un gabarit.** Accroche, quatre plans, chute, plan signature, même générique, même musique d'ouverture. La méthode pour [monter une vidéo IA dans CapCut ou DaVinci Resolve](/blog/monter-video-ia-capcut-davinci) s'applique telle quelle, une fois le gabarit enregistré.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : fais tes essais de cadrage et de mouvement en basse définition, puis régénère seulement les plans retenus. La [page des modèles de Google Flow](" + FLOW_MODELS + ") indique que le mode Omni 360p coûte un tiers des crédits du 720p. Sur un lot de quarante plans avec deux ou trois essais chacun, l'écart se voit vite sur le compteur.",
    },
    {
      type: "p",
      text: "Pour les mouvements de caméra, garde les mêmes formulations d'un lot à l'autre (« plan fixe », « lent travelling avant ») : le guide sur le [contrôle de la caméra en vidéo IA](/blog/camera-control-video-ia) détaille les termes que les modèles suivent le mieux. Et quand tout fonctionne, [automatiser une partie de la chaîne](/blog/automatiser-production-contenu-ia) devient raisonnable, pas avant.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Où une série IA se casse en cours de saison",
    },
    {
      type: "h3",
      id: "erreur-episode-par-episode",
      text: "Générer épisode par épisode",
    },
    {
      type: "p",
      text: "Symptôme : la boulangerie de l'épisode 7 est plus froide que celle de l'épisode 2, et l'écharpe a pâli. Chaque session a réinterprété le décor à sa manière, et dix sessions ont empilé dix petites interprétations.",
    },
    {
      type: "p",
      text: "Fix concret : un décor, une session, toutes les apparitions de ce décor sur la saison. Si tu dois revenir sur un décor plus tard, réutilise l'image de style d'origine et le même début de prompt, mot pour mot.",
    },
    {
      type: "h3",
      id: "erreur-references-chargees",
      text: "Donner des références trop chargées",
    },
    {
      type: "p",
      text: "Symptôme : un deuxième renard apparaît à l'arrière-plan, ou Pistache hérite du tablier de la boulangère. La fiche de référence montrait le personnage dans un décor avec d'autres éléments, et le modèle a tout pris.",
    },
    {
      type: "p",
      text: "Fix concret : personnage seul sur fond uni pour les fiches, décors vides de tout personnage. C'est écrit noir sur blanc dans l'aide de Google Flow, et la même règle tient pour les quatre images d'un élément Kling.",
    },
    {
      type: "h3",
      id: "erreur-changement-modele",
      text: "Changer de modèle au milieu de la saison",
    },
    {
      type: "p",
      text: "Symptôme : à l'épisode 6, le rendu change de texture, parce que le modèle a été remplacé. Ça arrive vraiment. Google recommandait Nano Banana Pro pour fabriquer les images d'ingrédients, et la page des modèles de Google Flow annonce son retrait le 22 décembre 2026 (il n'est déjà plus proposé qu'aux abonnés Google AI Ultra).",
    },
    {
      type: "p",
      text: "Fix concret : note le modèle et les réglages de chaque lot dans le tableur, garde toutes tes références en fichiers chez toi, et si un modèle disparaît, régénère un plan test de chaque décor avant de reprendre la production. Mieux encore, génère toute la saison d'un coup quand c'est possible.",
    },
    {
      type: "h3",
      id: "erreur-voix",
      text: "Laisser la voix se réinventer",
    },
    {
      type: "p",
      text: "Symptôme : Pistache a une voix grave dans l'épisode 1 et une voix de dessin animé pour enfants dans l'épisode 3. Le prompt disait « voix douce » les deux fois, et le modèle a compris deux choses différentes.",
    },
    {
      type: "p",
      text: "Fix concret : lie une vraie référence audio au personnage. Kling accepte 5 à 30 secondes d'enregistrement attachées à l'élément, Flow une référence de voix à un seul locuteur avec Omni Flash, seulement dans les générations à ingrédients. Si l'outil ne gère pas ton personnage en dialogue, génère la vidéo sans voix et ajoute-la au montage : le panorama de la [vidéo IA avec son natif](/blog/video-ia-son-natif) aide à choisir.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Ta première saison, cette semaine",
    },
    {
      type: "p",
      text: "Remplis la bible en sept lignes pour ton personnage, fabrique ses quatre fiches et écris trois épisodes, pas dix. Génère-les par lots de décor, monte-les avec le même gabarit et regarde-les à la suite. Si tu ne vois aucune couture entre l'épisode 1 et l'épisode 3, tu peux écrire les sept suivants.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Écrire une série avant de la générer",
      text: "Dans ma formation IA gratuite, on travaille l'écriture, le découpage et la cohérence des personnages sur plusieurs plans. C'est la partie qui décide si ta série tient sur dix épisodes ou s'effondre au quatrième.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 10 décembre 2026 le billet de lancement de Kling 4.0 (30 septembre 2026), le billet de Kling sur le Subject Binding et les Elements 3.0 (26 juin 2026), et deux pages d'aide de Google Flow : la création de vidéos (personnages, ingrédients, voix) et les modèles pris en charge (Omni 360p, Veo 3.1 Lite, retrait de Nano Banana Pro). Les captures ont été prises le même jour.",
        "Les chiffres de Lost Garden viennent de mes vidéos publiées : épisode 1 de 17 minutes (29 mai 2026), épisode 2 (15 septembre 2026), et la vidéo du 23 juin 2026 où j'annonce 63 heures pour l'épisode 1 et environ six semaines par épisode. La planche est faite d'images extraites des épisodes publiés. Pistache est un exemple construit : aucun plan n'a été généré pour cet article, et la bible et l'ordre de génération décrivent ma méthode personnelle.",
      ],
      teste: ["Lecture des pages officielles citées", "Extraction et comparaison d'images de Lost Garden sur deux épisodes"],
      nonTeste: [
        "Kling 4.0 et ses 15 références sur une vraie série",
        "Les personnages @ et la référence de voix de Google Flow",
        "Le rendu des dialogues en français dans Kling 4.0",
      ],
      sources: [
        { label: "Kling AI, Introducing Kling 4.0 (30/09/2026)", href: KLING_4 },
        { label: "Kling AI, Kling 3.0 Subject Binding (26/06/2026)", href: KLING_ELEMENTS },
        { label: "Google Flow Help, Create videos in Google Flow", href: FLOW_VIDEOS },
        { label: "Google Flow Help, models & supported features", href: FLOW_MODELS },
        { label: "Lost Garden, épisode 1 (YouTube, 29/05/2026)", href: LG_EP1 },
        { label: "Lost Garden, épisode 2 (YouTube, 15/09/2026)", href: LG_EP2 },
        { label: "Lost Garden, journal de production (YouTube, 23/06/2026)", href: LG_JOURNAL },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-10 -->
