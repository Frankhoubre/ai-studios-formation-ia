import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-06";
const IMG = "/images/articles/youtube-musique-ia-paiements-abonnements";
const YT = "https://blog.youtube/news-and-events/youtube-ai-music-artist-protections/";
const VARIETY = "https://variety.com/2026/music/news/youtube-demonetize-ai-music-1236966009/";

export const youtubeMusiqueIaPaiementsAbonnements: Article = {
  title: "YouTube coupe les abonnements aux titres 100 % IA",
  slug: "youtube-musique-ia-paiements-abonnements",
  description:
    "YouTube exclut les titres entièrement IA des paiements liés aux abonnements et détecte les voix clonées. Ce qui change pour la musique de tes vidéos IA.",
  excerpt:
    "Depuis le 4 décembre, un titre entièrement généré par IA ne touche plus rien des abonnements YouTube Premium et Music. Ce que YouTube a vraiment annoncé, ce qui relève de la rumeur, et ce que ça change pour tes vidéos.",
  category: "workflow-creatif",
  tags: ["Actualités IA", "youtube", "musique ia", "suno", "monétisation"],
  date: "2026-12-06",
  updatedAt: "2026-12-06",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/youtube-musique-ia-paiements-abonnements.webp",
  imageAlt:
    "Un home studio de musique la nuit : un micro de studio avec son filtre anti-pop, un casque sur son support, une interface audio et un petit synthétiseur sur un bureau en bois, sous une lampe à la lumière ambrée",
  keywords: ["youtube musique ia", "monétisation musique ia youtube", "youtube premium musique ia", "voix clonée youtube", "musique ia vidéo"],
  relatedSlugs: ["monetisation-youtube-contenu-ia", "musique-ia-droits-videos", "suno-guide-complet"],
  faq: [
    {
      question: "Qu'est-ce que YouTube a annoncé le 4 décembre 2026 ?",
      answer:
        "Trois changements : les titres entièrement générés par IA sortent des paiements liés aux abonnements, un outil détecte les voix d'artistes imitées par IA, et les recommandations favorisent la musique faite par des humains.",
    },
    {
      question: "Un titre IA ne rapporte-t-il plus rien sur YouTube ?",
      answer:
        "YouTube parle seulement des paiements liés aux abonnements Premium et Music. Variety rapporte que la publicité resterait la seule source possible, mais sous les règles d'originalité du programme partenaire.",
    },
    {
      question: "Ma vidéo avec une musique Suno est-elle concernée ?",
      answer:
        "La mesure vise les titres de musique entièrement IA. Pour une vidéo où la musique sert de fond, les règles de monétisation habituelles de YouTube s'appliquent. YouTube ne détaille pas ce cas dans son billet.",
    },
    {
      question: "Comment marche la détection des voix ?",
      answer:
        "L'outil cherche sur YouTube les contenus IA qui imitent la voix d'un artiste inscrit. Quand il trouve une correspondance, l'artiste choisit de demander le retrait ou de laisser la vidéo en ligne.",
    },
    {
      question: "Que veut dire titre entièrement IA ?",
      answer:
        "YouTube ne donne pas de définition dans son billet. Il étiquette déjà les chansons quand l'IA joue un rôle important dans leur création.",
    },
    {
      question: "Que faire pour mes vidéos ?",
      answer:
        "Ajoute une vraie part humaine à ta musique, n'imite jamais la voix d'un artiste connu, déclare l'IA quand YouTube le demande et garde la trace de tes générations.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Si tu publies de la musique faite avec l'IA sur YouTube, la règle vient de changer. **Le 4 décembre 2026, YouTube a annoncé exclure les titres entièrement générés par IA des paiements liés aux abonnements** YouTube Premium et YouTube Music. Il lance aussi un outil qui repère les voix d'artistes imitées par IA.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [le billet officiel de YouTube du 4 décembre 2026](" + YT + "), signé par son responsable mondial du développement de la musique enregistrée, et sur [l'article de Variety](" + VARIETY + ") qui avait révélé le projet. Les deux ont été lus le 6 décembre.",
    },
    { type: "h2", id: "annonce", text: "Ce que YouTube a annoncé" },
    {
      type: "screenshot",
      src: `${IMG}-annonce.webp`,
      alt: "Blog officiel de YouTube, rubrique News and Events, 4 décembre 2026 : How we're protecting and rewarding artists as AI changes music, lecture de 3 minutes",
      caption: "Le billet officiel de YouTube, capturé le 6 décembre 2026.",
      source: YT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 620,
    },
    {
      type: "p",
      text: "YouTube présente trois changements, avec le soutien affiché d'Universal Music Group et de Create Music Group :",
    },
    {
      type: "ul",
      items: [
        "**Les abonnements.** Les titres « entièrement IA » sont exclus des paiements liés aux abonnements, pour que l'argent des abonnés aille aux artistes humains. Le changement est **en cours de déploiement**.",
        "**La voix.** Après l'outil qui repère les visages, YouTube commence à déployer un outil qui **détecte les voix chantées imitées par IA**. Quand il trouve une correspondance, l'artiste inscrit choisit de demander le retrait ou de laisser la vidéo.",
        "**La découverte.** Les recommandations de YouTube et YouTube Music favorisent la musique faite par des humains et réduisent la diffusion des titres IA de faible qualité. Les chansons où l'IA joue un rôle important sont **étiquetées**.",
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-outils.webp`,
      alt: "Extrait du billet de YouTube : la détection de ressemblance étendue à la voix des artistes, les paiements d'abonnement qui favorisent les artistes humains en excluant les titres entièrement IA, et des recommandations qui réduisent les titres IA de faible qualité",
      caption: "Les trois changements détaillés par YouTube, capturés le 6 décembre 2026.",
      source: YT,
      capturedAt: CAPTURE,
      width: 570,
      height: 1150,
    },
    { type: "h2", id: "rumeur", text: "Ce qui relève de la rumeur" },
    {
      type: "screenshot",
      src: `${IMG}-variety.webp`,
      alt: "Extrait de Variety : YouTube prévoit de démonétiser la musique générée par IA sur une grande partie de sa plateforme ; les titres entièrement IA seront retirés de la cagnotte des droits liés aux abonnements, selon deux sources",
      caption: "Variety, article sur le projet de YouTube, capturé le 6 décembre 2026.",
      source: VARIETY,
      capturedAt: CAPTURE,
      width: 580,
      height: 425,
    },
    {
      type: "p",
      text: "Beaucoup de titres parlent de « démonétisation ». C'est le mot de Variety, qui a révélé le projet le 4 décembre, juste avant l'annonce officielle. Selon ses sources, une fois les abonnements coupés, **la publicité resterait la seule source de revenus** pour ces titres, et elle exige déjà un contenu « original » et « authentique » pour partager les recettes.",
    },
    {
      type: "p",
      text: "Le billet officiel, lui, ne parle que des paiements liés aux abonnements. Il ne dit rien d'une coupure de la publicité. Retiens donc la version officielle, et garde l'autre comme une analyse de Variety sur ce qui reste à ces titres.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : les abonnements, plus de part pour les titres entièrement IA ; la voix, un outil qui détecte les voix clonées ; la découverte, moins de titres IA poussés et des étiquettes",
      caption: "Les trois changements de YouTube en un coup d'œil. Schéma AI Studios.",
      source: YT,
      capturedAt: CAPTURE,
      width: 1600,
      height: 628,
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour tes vidéos" },
    {
      type: "p",
      text: "Le message de YouTube est clair : **le titre musical produit en série par l'IA n'est plus une source de revenus**. Les chaînes qui publient des centaines de morceaux générés sans travail humain sont visées en premier. Variety rappelle que Tidal a interdit les titres entièrement IA et que Spotify a sorti 50 millions de titres jugés « slop et spam » de ses recommandations.",
    },
    {
      type: "p",
      text: "Pour une vidéo où la musique accompagne l'image, rien ne change dans le billet : ce sont les règles de monétisation habituelles qui jouent, que je détaille dans mon article sur [la monétisation YouTube du contenu IA](/blog/monetisation-youtube-contenu-ia). Et la question des droits reste la même, comme je l'explique pour [la musique IA dans tes vidéos](/blog/musique-ia-droits-videos).",
    },
    { type: "h2", id: "a-faire", text: "Ce que je ferais maintenant" },
    {
      type: "ul",
      items: [
        "**Mets une vraie part humaine dans ta musique** : paroles écrites par toi, structure retravaillée, voix ou instrument enregistrés. Mon [guide complet de Suno](/blog/suno-guide-complet) montre où intervenir.",
        "**N'imite jamais la voix d'un artiste connu.** Le nouvel outil de YouTube est fait pour la repérer, et l'artiste peut demander le retrait.",
        "**Déclare l'IA** quand YouTube te le demande à la mise en ligne. Une étiquette vaut mieux qu'une découverte.",
        "**Garde la trace de tes générations** : outil, date, prompt, retouches. C'est ce qui te permettra de prouver ta part de travail.",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "p",
      text: "YouTube ne définit pas ce qu'est un titre « entièrement IA », ni comment il le détecte. On ne connaît pas la date de fin du déploiement, ni les pays concernés en premier. Et rien ne dit encore ce qui arrive à un titre qui mélange une voix humaine et une instrumentation générée.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à créer la musique de tes vidéos IA",
      text: "Ma formation IA gratuite te montre comment construire une vidéo complète, de l'image à la bande-son, avec ta propre touche.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 6 décembre 2026 à partir du billet officiel de YouTube du 4 décembre 2026 et de l'article de Variety qui avait révélé le projet, consultés le 6 décembre.",
        "Les mesures décrites sont celles annoncées par YouTube. Je n'ai pas testé l'outil de détection des voix, réservé aux artistes et à leurs représentants.",
      ],
      teste: ["La lecture du billet officiel de YouTube et de l'article de Variety"],
      nonTeste: ["L'outil de détection des voix et l'effet réel sur les paiements"],
      sources: [
        { label: "YouTube, « How we're protecting and rewarding artists as AI changes music », blog officiel, 04/12/2026", href: YT },
        { label: "Variety, « YouTube to Demonetize AI-Generated Music Across Platform, Introduce Tool to Detect Vocal Deepfakes », 04/12/2026", href: VARIETY },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-06 -->
