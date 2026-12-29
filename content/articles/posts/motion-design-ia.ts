import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-29";
const IMG = "/images/articles/motion-design-ia";
const AE_NEW = "https://helpx.adobe.com/fr/after-effects/desktop/what-s-new/whats-new.html";
const AE_ASSISTANT =
  "https://helpx.adobe.com/fr/after-effects/desktop/work-with-after-effects-ai-assistant/after-effects-ai-assistant-overview.html";
const LOTTIE = "https://lottiefiles.com/blog/working-with-lottie-animations/introducing-motion-copilot-on-lottie-creator";
const JITTER = "https://jitter.video/changelog/2026-05-13-animate-with-ai/";
const WIKI = "https://fr.wikipedia.org/wiki/Motion_design";

const FAQ = [
  {
    question: "L'IA peut-elle faire du motion design à ma place ?",
    answer:
      "Elle fait une bonne partie de la fabrication : poser des formes, créer des images clés, écrire une expression, proposer un effet de transition. Les choix restent à toi : le rythme, la hiérarchie du texte, le moment où l'animation s'arrête. Les outils qui rendent des calques modifiables (Lottie Creator, Jitter, After Effects) te laissent reprendre la main sur chaque détail.",
  },
  {
    question: "Quel outil IA choisir pour animer un logo ?",
    answer:
      "Un outil qui travaille en vectoriel et en images clés. Motion Copilot dans Lottie Creator accepte un logo en SVG et l'anime à partir d'une phrase, l'assistant IA d'After Effects (version 27.0) agit directement sur tes calques et tes expressions. Évite les générateurs vidéo pour un logo : ils produisent des pixels et peuvent déformer les lettres d'une image à l'autre.",
  },
  {
    question: "L'assistant IA d'After Effects est-il gratuit ?",
    answer:
      "Il est inclus dans After Effects depuis la version 27.0 de novembre 2026, mais Adobe précise qu'il consomme des crédits pour la plupart des actions créatives, comme générer ou modifier du contenu. Le coût varie selon l'action et les tarifs sont annoncés comme promotionnels. Il n'apparaît pas dans les régions où les services d'IA d'Adobe ne sont pas proposés.",
  },
  {
    question: "Un générateur vidéo comme Kling ou Runway sert-il au motion design ?",
    answer:
      "Pour les fonds, les textures, les ambiances et les plans illustratifs, oui. Pour tout ce qui doit rester net et modifiable (texte, logo, chiffres, interface), non : tu récupères une vidéo plate, sans calque, qu'il faut regénérer au moindre changement de mot. Le bon usage consiste à générer le fond puis à poser le texte par-dessus dans ton logiciel d'animation.",
  },
  {
    question: "Faut-il encore apprendre les bases de l'animation ?",
    answer:
      "Oui, et c'est même ce qui rend l'IA utile. Pour corriger une animation générée, tu dois savoir nommer ce qui cloche : un easing trop linéaire, un décalage trop régulier entre les éléments, une durée trop longue. Sans ce vocabulaire, tu régénères au hasard et tu dépenses des crédits pour rien.",
  },
  {
    question: "Comment écrire un bon prompt d'animation ?",
    answer:
      "Donne des nombres et un ordre. « Le logo arrive par le bas en 0,6 seconde, rebondit deux fois, puis le slogan apparaît lettre par lettre » marche mieux que « rends le logo dynamique ». LottieFiles le conseille d'ailleurs dans ses exemples, avec la consigne « rebondis 5 fois puis arrête-toi ».",
  },
];

export const motionDesignIa: Article = {
  title: "Motion design IA : ce qui se génère, ce qui reste à faire",
  slug: "motion-design-ia",
  description:
    "Typo animée, logo, transitions : ce que l'IA fait en motion design fin 2026 (After Effects 27, Lottie, Jitter) et ce que tu règles encore à la main.",
  excerpt:
    "Les outils d'IA savent maintenant poser des images clés, écrire des expressions et inventer des transitions. Le rythme et la lisibilité restent ton travail. Le point, outil par outil, vérifié le 29 décembre 2026.",
  category: "workflow-creatif",
  tags: ["motion design", "After Effects", "Lottie", "Jitter", "animation de logo"],
  date: "2026-12-29",
  updatedAt: "2026-12-29",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/motion-design-ia.webp",
  imageAlt:
    "Dans une péniche aménagée en studio sur un canal parisien à la tombée de la nuit, une motion designer aux cheveux courts décolorés feuillette un flip-book d'animation de logo pendant que son collègue barbu trace des courbes d'accélération au feutre sur une vitre, un ordinateur portable affichant une timeline posé sur la table",
  keywords: [
    "motion design ia",
    "animation logo ia",
    "after effects ia",
    "typographie animée ia",
    "lottie ia",
  ],
  relatedSlugs: ["montage-automatique-ia", "creer-logo-ia-methode-outils", "animer-photo-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as demandé à un générateur vidéo d'animer ton logo, et au bout de deux secondes le « R » ressemblait à un « P ».** C'est le problème de fond du motion design avec l'IA : la moitié des outils fabriquent des pixels, alors que ton métier repose sur des calques, des courbes et du texte qu'on peut modifier la veille de la livraison.",
    },
    {
      type: "p",
      text: "Je fais ici le tri, avec les outils tels qu'ils sont fin décembre 2026 : l'assistant IA arrivé dans After Effects 27.0, Motion Copilot 2.0 dans Lottie Creator, Jitter AI, et les générateurs vidéo. Pour chaque tâche (typo animée, logo, transition, fond, habillage), tu sauras ce que tu peux confier à l'IA et ce que tu fais encore à la main. Fil rouge : l'habillage d'une chaîne YouTube de cuisine, un exemple construit pour l'article.",
    },
    {
      type: "p",
      text: "Ma position : l'IA est devenue très bonne pour fabriquer. Elle reste moyenne pour décider du rythme. Si ton sujet est le montage d'une vidéo filmée, [l'article sur le montage automatique](/blog/montage-automatique-ia) répond mieux. Ici, on parle de ce qui bouge à l'écran parce que tu l'as dessiné.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Deux familles d'IA, et une seule garde tes calques",
    },
    {
      type: "h3",
      id: "calques-ou-pixels",
      text: "Des calques modifiables ou une vidéo plate",
    },
    {
      type: "p",
      text: "Le [motion design](" + WIKI + ") consiste à animer du graphisme : texte, formes, logos, icônes, données. Tout ça vit dans des calques, avec des images clés et des courbes d'accélération. Quand le client change un mot, tu changes un calque.",
    },
    {
      type: "p",
      text: "Les outils d'IA se rangent donc en deux familles. La première travaille dans ces calques : elle crée des formes, pose des images clés, écrit des expressions, et tout reste modifiable à la main ensuite. La seconde, celle des générateurs vidéo, produit une image animée finie. Superbe pour une texture de fumée. Inutilisable pour un bandeau de titre où le nom de l'invité change chaque semaine.",
    },
    {
      type: "p",
      text: "**Tout ce qui contient du texte, un logo ou un chiffre passe par la première famille.** Les générateurs vidéo servent aux fonds, aux ambiances et aux plans illustratifs.",
    },
    {
      type: "h3",
      id: "outils-fin-2026",
      text: "Les trois outils qui comptent fin 2026",
    },
    {
      type: "p",
      text: "Adobe a sorti After Effects 27.0 en novembre 2026, avec un panneau Assistant qui accepte des demandes en langage naturel. D'après [la page des nouveautés d'Adobe](" + AE_NEW + "), mise à jour le 15 décembre 2026, il sait organiser un projet, écrire et corriger des expressions, générer des images et des vidéos. La même version importe le texte Illustrator en calques de texte modifiables, et la 26.3 de juin permet déjà de coller du SVG directement en calques de forme.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ae-nouveautes.webp`,
      alt: "Page d'aide Adobe Nouveautés d'After Effects, mise à jour le 15 décembre 2026, avec l'annotation sur la version 27.0.1 et la section Novembre 2026 version 27.0 qui présente l'assistant IA d'After Effects",
      caption:
        "La page des nouveautés d'After Effects : l'assistant IA arrive avec la version 27.0 de novembre 2026.",
      source: AE_NEW,
      capturedAt: CAPTURE,
      width: 1280,
      height: 735,
    },
    {
      type: "p",
      text: "Côté web, LottieFiles a mis à jour le 22 juillet 2026 [son billet sur Motion Copilot 2.0](" + LOTTIE + "). L'assistant de Lottie Creator crée formes, textes, dégradés, ombres, images clés, easing et boucles à partir d'une phrase, relit la scène pour les demandes suivantes, montre un plan avant une modification lourde et annule n'importe quelle action en un seul retour arrière. Le résultat reste une animation Lottie, vectorielle, que les développeurs intègrent dans un site ou une appli.",
    },
    {
      type: "screenshot",
      src: `${IMG}-lottie-copilot.webp`,
      alt: "Billet du blog LottieFiles intitulé Introducing Motion Copilot 2.0 in Lottie Creator, daté du 22 juillet 2026, avec une capture du panneau Motion Copilot qui ajoute une ombre portée floue à un calque Head",
      caption:
        "Le billet de LottieFiles sur Motion Copilot 2.0 : le panneau explique ce qu'il change sur le calque, réglages visibles.",
      source: LOTTIE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Jitter a pris un autre chemin. Depuis le 13 mai 2026, tu sélectionnes un calque, tu ouvres l'onglet Animate, tu cliques sur Animate with AI et tu décris l'effet voulu : une transition glitch, une rotation 3D, une carte qui se retourne. Jitter fabrique l'effet, et tu peux le réutiliser sur d'autres calques et d'autres fichiers, ou le partager avec ton équipe.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Ce que tu confies à l'IA, ce que tu gardes",
    },
    {
      type: "p",
      text: "Dans la colonne de droite, ce que je continue à régler à la main, même quand l'outil propose de le faire.",
    },
    {
      type: "table",
      caption: "Répartition des tâches en motion design avec l'IA (outils vérifiés le 29/12/2026)",
      headers: ["Tâche", "L'IA s'en charge bien", "Tu le fais à la main", "Outil adapté"],
      rows: [
        ["Logo animé", "Entrée, rebond, boucle à partir d'un SVG", "Durée totale, image finale, respect de la charte", "Lottie Creator, After Effects"],
        ["Typographie animée", "Apparition lettre par lettre, décalages", "Lisibilité, temps de lecture, césures", "After Effects, Jitter"],
        ["Transitions", "Effets sur mesure (glitch, retournement, ondulation)", "Choisir où il en faut, et s'en passer souvent", "Jitter, After Effects"],
        ["Expressions After Effects", "Écrire, expliquer, corriger une expression", "Vérifier qu'elle tient quand tu changes la durée", "Assistant IA d'After Effects"],
        ["Fonds et textures", "Fumée, encre, lumière, matières", "Couleurs accordées à la charte", "Générateurs vidéo, Firefly"],
        ["Bandeau de titre (lower third)", "Mise en place des calques et des contrôles", "Le texte réel et ses variantes longues", "After Effects (modèle d'animation graphique)"],
      ],
    },
    {
      type: "p",
      text: "Pour la chaîne de cuisine, il faut une intro de 5 secondes avec le logo, un bandeau pour le nom de la recette, une transition entre les étapes et un fond animé pour l'écran de fin. Je le ferais dans cet ordre.",
    },
    {
      type: "ol",
      items: [
        "Prépare le logo en vectoriel. Si tu n'as qu'un PNG, refais-le proprement d'abord, [le guide pour créer un logo avec l'IA](/blog/creer-logo-ia-methode-outils) explique comment obtenir un tracé net. Un logo pixelisé donnera une animation pixelisée.",
        "Écris l'intention en une phrase chiffrée avant d'ouvrir un outil : « la cuillère glisse de gauche en 0,5 seconde, le nom apparaît lettre par lettre en 1 seconde, tout reste immobile 2 secondes, puis fondu ». C'est ton cahier des charges, et c'est aussi ton prompt.",
        "Fais l'intro dans Lottie Creator ou After Effects avec l'assistant. Une demande à la fois : l'entrée, puis le texte, puis le maintien. Vérifie après chaque étape que les calques sont bien nommés.",
        "Construis le bandeau de titre dans After Effects et demande à l'assistant d'exposer le texte comme propriété modifiable, puis d'exporter un modèle d'animation graphique. Teste-le avec la recette au nom le plus long de ta liste.",
        "Génère le fond de l'écran de fin (vapeur, farine qui tombe, lumière de cuisine) dans un générateur vidéo ou avec Firefly, sans texte. Les mots se posent par-dessus.",
        "Règle les courbes toi-même. C'est l'étape où l'animation prend son caractère, et à mon avis celle où les propositions de l'IA se ressemblent le plus d'un projet à l'autre.",
        "Regarde l'ensemble à vitesse réelle, sans son, sur un téléphone. Si tu ne peux pas lire le nom de la recette avant qu'il disparaisse, rallonge.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant de valider une animation proposée par l'IA, ouvre l'éditeur de graphique et regarde les courbes. Si elles ont toutes la même forme, c'est sans doute le réglage par défaut. Change au moins celle de l'élément principal.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ae-assistant.webp`,
      alt: "Page d'aide Adobe Vue d'ensemble de l'assistant IA d'After Effects, mise à jour le 9 novembre 2026, avec le panneau Assistant IA en bêta qui invite à décrire ce que l'on souhaite faire",
      caption:
        "L'aide d'Adobe sur l'assistant IA d'After Effects : on l'ouvre par Fenêtre > Assistant IA, il se range comme n'importe quel panneau.",
      source: AE_ASSISTANT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 735,
    },
    {
      type: "p",
      text: "Sur [la page d'aide de l'assistant](" + AE_ASSISTANT + "), Adobe prévient que la plupart des actions créatives consomment des crédits, que le coût varie selon l'action et que ces tarifs sont promotionnels. En entreprise, l'accès est coupé par défaut : un administrateur doit attribuer le rôle dans l'Admin Console. Si tu travailles en agence et que le panneau n'apparaît pas, la raison est souvent là.",
    },
    {
      type: "screenshot",
      src: `${IMG}-jitter-ai.webp`,
      alt: "Page du journal des nouveautés de Jitter datée du 13 mai 2026 annonçant Jitter AI, avec les exemples d'effets fond en verre cannelé, ondulation, transition glitch, rotation 3D et retournement de carte, puis les trois étapes pour utiliser Animate with AI",
      caption:
        "Le journal des nouveautés de Jitter, 13 mai 2026 : décrire un effet, Jitter le fabrique dans l'onglet Animate.",
      source: JITTER,
      capturedAt: CAPTURE,
      width: 800,
      height: 860,
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui trahissent un motion design fait à l'IA",
    },
    {
      type: "h3",
      id: "erreur-logo-generateur",
      text: "Animer le logo dans un générateur vidéo",
    },
    {
      type: "p",
      text: "Symptôme : le rendu est spectaculaire, mais une lettre se tord à la troisième seconde et le client ne retrouve pas sa police.",
    },
    {
      type: "p",
      text: "Fix concret : le logo s'anime en vectoriel, dans Lottie Creator ou After Effects. Le générateur vidéo peut fournir le décor derrière, jamais le logo lui-même.",
    },
    {
      type: "h3",
      id: "erreur-prompt-flou",
      text: "Demander « quelque chose de dynamique »",
    },
    {
      type: "p",
      text: "Symptôme : tu obtiens des éléments qui bougent tous en même temps, dans tous les sens, et tu régénères dix fois.",
    },
    {
      type: "p",
      text: "Fix concret : des durées, un ordre, un nombre. LottieFiles donne lui-même l'exemple avec « rebondis 5 fois puis arrête-toi » dans ses suggestions de prompts.",
    },
    {
      type: "h3",
      id: "erreur-easing-defaut",
      text: "Garder l'easing proposé partout",
    },
    {
      type: "p",
      text: "Symptôme : toutes tes animations ont la même respiration, et elles ressemblent à celles des autres comptes qui utilisent le même outil.",
    },
    {
      type: "p",
      text: "Fix concret : l'IA pose les images clés, toi tu règles les courbes de l'élément principal. Dix minutes dans l'éditeur de graphique suffisent à donner une signature.",
    },
    {
      type: "h3",
      id: "erreur-expression-incomprise",
      text: "Coller une expression sans la comprendre",
    },
    {
      type: "p",
      text: "Symptôme : l'animation marche, puis casse le jour où tu changes la durée de la composition ou renommes un calque.",
    },
    {
      type: "p",
      text: "Fix concret : demande à l'assistant de t'expliquer l'expression en langage clair, une fonction prévue par Adobe, puis teste-la en changeant la durée. Pour les animations à partir d'images réelles plutôt que de graphisme, [l'article sur l'animation de photos](/blog/animer-photo-ia) couvre l'autre côté du sujet.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer",
    },
    {
      type: "p",
      text: "Prends ton logo en SVG, écris une phrase chiffrée de son animation d'entrée, et fais-la dans Lottie Creator ou After Effects avec l'assistant. Ensuite, passe dix minutes sur les courbes. Note le temps passé sur chaque étape : tu sauras où l'assistant te fait gagner du temps, et où tu préfères garder la main. Pour replacer le motion design dans une production complète, [le guide complet de la vidéo IA](/blog/video-ia-guide-complet) fait le tour des autres étapes.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre les outils d'image et de vidéo IA qui servent vraiment",
      text: "Dans ma formation IA gratuite, on voit comment générer des visuels et des vidéos propres, et comment les intégrer dans un vrai montage.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 29 décembre 2026 la page des nouveautés d'After Effects (mise à jour le 15 décembre 2026), la vue d'ensemble de l'assistant IA d'After Effects (9 novembre 2026), le billet de LottieFiles sur Motion Copilot 2.0 (22 juillet 2026) et le journal des nouveautés de Jitter (13 mai 2026). Les captures ont été prises le même jour.",
        "La chaîne YouTube de cuisine est un exemple construit. Je n'ai pas mesuré la consommation de crédits de l'assistant d'After Effects : Adobe l'affiche action par action et la dit susceptible d'évoluer.",
      ],
      teste: [
        "Lecture des pages officielles d'Adobe, LottieFiles et Jitter",
        "Construction de la répartition des tâches à partir des fonctions documentées",
      ],
      nonTeste: [
        "Coût en crédits d'une session avec l'assistant IA d'After Effects",
        "Tarifs des offres Lottie Creator et Jitter",
      ],
      sources: [
        { label: "Adobe, nouveautés d'After Effects (15/12/2026)", href: AE_NEW },
        { label: "Adobe, vue d'ensemble de l'assistant IA d'After Effects (09/11/2026)", href: AE_ASSISTANT },
        { label: "LottieFiles, Introducing Motion Copilot 2.0 in Lottie Creator (22/07/2026)", href: LOTTIE },
        { label: "Jitter, Jitter AI (13/05/2026)", href: JITTER },
        { label: "Wikipédia, Motion design", href: WIKI },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-29 -->
