import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-16";
const IMG = "/images/articles/eleven-dubbing-v2-5-doublage-ia-chansons";
const BLOG = "https://elevenlabs.io/blog/eleven-dubbing-v2-5";
const API_DOCS = "https://elevenlabs.io/docs/overview/capabilities/dubbing";

export const elevenDubbingV25DoublageIaChansons: Article = {
  title: "Eleven Dubbing v2.5 : le doublage IA qui chante",
  slug: "eleven-dubbing-v2-5-doublage-ia-chansons",
  description:
    "ElevenLabs lance Dubbing v2.5 : 90+ langues, 60 % d'erreurs en moins, et des chansons doublées sans séparer les pistes. Ce que ça change pour tes vidéos.",
  excerpt:
    "Le 15 décembre 2026, ElevenLabs a sorti Eleven Dubbing v2.5, présenté comme le premier modèle de doublage capable de chanter. Tu envoies le mixage complet, seule la voix change de langue. Ce qu'il promet pour tes pubs et tes clips, et ce qu'il faut encore vérifier.",
  category: "ia-video",
  tags: ["Actualités IA", "doublage ia", "elevenlabs", "traduction vidéo", "musique ia"],
  date: "2026-12-16",
  updatedAt: "2026-12-16",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/eleven-dubbing-v2-5-doublage-ia-chansons.webp",
  imageAlt:
    "Une petite cabine d'enregistrement en bois avec un micro à filtre anti-pop, un casque posé sur le fauteuil, et un écran de montage qui affiche une vidéo et sa forme d'onde",
  keywords: ["eleven dubbing v2.5", "doublage ia", "doublage chanson ia", "traduire une vidéo ia", "elevenlabs doublage"],
  relatedSlugs: ["doublage-traduction-video-ia", "elevenlabs-guide-complet", "musique-ia-droits-videos"],
  faq: [
    {
      question: "Qu'est-ce qu'Eleven Dubbing v2.5 ?",
      answer:
        "Le nouveau modèle de doublage d'ElevenLabs, annoncé le 15 décembre 2026. Il traduit et double la voix d'une vidéo ou d'un fichier audio dans plus de 90 langues, en gardant l'émotion et le jeu de la personne qui parle ou qui chante.",
    },
    {
      question: "Eleven Dubbing v2.5 peut-il doubler une chanson ?",
      answer:
        "Oui, selon ElevenLabs. Tu envoies le mixage complet, et le modèle rend un mixage où seule la voix est traduite. Les instruments restent intacts, sans séparation des pistes, et le rythme et la hauteur sont censés rester calés sur la musique.",
    },
    {
      question: "Quels progrès par rapport à la version v2 ?",
      answer:
        "Sur les évaluations internes d'ElevenLabs : 60 % d'erreurs de mots en moins, 64 % de passages non doublés en moins, 96 % de voix off dupliquées en moins et 51 % de fuite d'accent d'origine en moins.",
    },
    {
      question: "Où utiliser Eleven Dubbing v2.5 ?",
      answer:
        "Dans ElevenCreative, dans l'API (ElevenAPI) et dans ElevenMusic. Les fonctions d'entreprise de l'API ajoutent l'édition de la transcription, la régénération d'un passage, le réglage de la force du clonage et la gestion de plusieurs voix.",
    },
    {
      question: "Le doublage IA marche-t-il en français ?",
      answer:
        "ElevenLabs annonce plus de 90 langues, mais ne publie pas de chiffre langue par langue. Teste sur un extrait court avant de livrer un client, surtout pour une chanson.",
    },
    {
      question: "Ai-je le droit de doubler une chanson avec l'IA ?",
      answer:
        "L'outil ne règle pas la question des droits. Doubler une chanson dont tu n'as pas les droits reste une adaptation d'une œuvre protégée : il faut l'accord des ayants droit, comme pour une traduction faite à la main.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**ElevenLabs a lancé le 15 décembre 2026 Eleven Dubbing v2.5, et l'éditeur le présente comme le premier modèle de doublage capable de chanter.** Tu envoies une vidéo ou un fichier audio avec la musique, et le modèle rend le même mixage avec la voix traduite, instruments intacts. Pour une pub, un clip ou une vidéo de marque qui doit sortir en plusieurs langues, c'est l'étape la plus pénible du doublage qui pourrait sauter.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [l'annonce officielle d'ElevenLabs](https://elevenlabs.io/blog/eleven-dubbing-v2-5) publiée le 15 décembre 2026 et lue le 16. Les chiffres viennent des évaluations internes d'ElevenLabs. Je n'ai pas encore testé la v2.5 sur un projet.",
    },
    { type: "h2", id: "annonce", text: "Ce qu'ElevenLabs annonce" },
    {
      type: "screenshot",
      src: `${IMG}-annonce.webp`,
      alt: "Annonce ElevenLabs du 15 décembre 2026 : « The world's first dubbing model that can sing », avec la vidéo de présentation Dubbing V2.5",
      caption: "L'annonce sur le blog d'ElevenLabs, capturée le 16 décembre 2026.",
      source: BLOG,
      capturedAt: CAPTURE,
      width: 840,
      height: 860,
    },
    {
      type: "p",
      text: "Eleven Dubbing v2.5 double dans **plus de 90 langues**. La promesse de base ne change pas : garder l'émotion, le rythme et le jeu de la personne d'origine, avec une voix qui lui ressemble. Ce qui change, c'est la précision, et surtout la musique.",
    },
    {
      type: "ul",
      items: [
        "**Disponible dans trois produits** : ElevenCreative (l'interface), ElevenAPI (les développeurs) et ElevenMusic.",
        "**Pour les entreprises**, l'API ajoute l'édition de la transcription, la régénération d'un passage, le réglage de la force du clonage de voix et la gestion de plusieurs personnes qui parlent.",
        "**Trois partenaires de lancement** sont cités : Vimeo, monday.com et eToro.",
      ],
    },
    { type: "h2", id: "chiffres", text: "Les chiffres face à la v2" },
    {
      type: "screenshot",
      src: `${IMG}-chiffres.webp`,
      alt: "Extrait de l'annonce ElevenLabs : taux d'erreur de mots en baisse de 60 %, segments non doublés en baisse de 64 %, voix off dupliquées en baisse de 96 %, fuite d'accent en baisse de 51 %, puis la partie sur le doublage de la musique",
      caption: "Les résultats des évaluations internes et la partie musique de l'annonce, capturés le 16 décembre 2026.",
      source: BLOG,
      capturedAt: CAPTURE,
      width: 815,
      height: 985,
    },
    {
      type: "p",
      text: "ElevenLabs compare la v2.5 à sa version précédente sur quatre défauts que tu connais si tu as déjà doublé une vidéo à l'IA :",
    },
    {
      type: "ul",
      items: [
        "**60 % d'erreurs de mots en moins** : la voix doublée suit mieux le script traduit.",
        "**64 % de passages non doublés en moins** : moins de phrases qui restent dans la langue d'origine.",
        "**96 % de voix off dupliquées en moins** : le bug où deux voix se superposent devient rare.",
        "**51 % de fuite d'accent en moins** : la voix clonée garde moins l'accent de la langue source.",
      ],
    },
    {
      type: "p",
      text: "Ce sont des chiffres de l'éditeur, sur ses propres tests, sans détail par langue. Ils disent surtout où ElevenLabs a travaillé. Pour savoir si ça tient en français, il faudra tester.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : 60 % d'erreurs en moins, 51 % de fuite d'accent en moins, et un mixage complet où la voix chantée est doublée sans séparer les pistes",
      caption: "Eleven Dubbing v2.5 en trois chiffres, d'après l'annonce d'ElevenLabs. Schéma AI Studios.",
      source: BLOG,
      capturedAt: CAPTURE,
      width: 1600,
      height: 596,
    },
    { type: "h2", id: "chansons", text: "Le vrai changement : les chansons" },
    {
      type: "p",
      text: "Jusqu'ici, doubler une vidéo avec musique demandait trois étapes : séparer la voix de la musique, doubler la voix, remixer. Et les passages chantés restaient souvent dans la langue d'origine, parce que les modèles de doublage étaient faits pour la parole.",
    },
    {
      type: "p",
      text: "La v2.5 prend le mixage complet. Selon ElevenLabs, le modèle garde le rythme et la hauteur des notes pour que la voix doublée reste calée sur la musique, en pop, hip-hop, rock, country ou R&B. Les instruments ne sont pas touchés. Si tu fais déjà [le doublage de tes vidéos à l'IA](/blog/doublage-traduction-video-ia), c'est une étape de moins dans ton workflow, et surtout une étape où tout cassait.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "p",
      text: "Le cas le plus évident : une pub avec un jingle chanté, à décliner en trois langues. Avant, tu refaisais le jingle ou tu le laissais en version originale. Maintenant, tu peux tester un doublage complet en une passe, puis comparer.",
    },
    {
      type: "p",
      text: "Ma méthode pour tester sans perdre de temps : prends un extrait de 20 secondes qui contient à la fois de la parole et un passage chanté. Double-le dans ta langue cible, puis écoute trois choses : est-ce que la voix reste sur le temps, est-ce que l'accent d'origine s'entend encore, est-ce qu'une phrase est restée non traduite. Si les trois passent, lance le reste.",
    },
    {
      type: "p",
      text: "Attention aux droits. L'outil sait doubler une chanson, il ne te donne pas le droit de le faire. Une chanson traduite reste une adaptation d'une œuvre protégée : sans accord des ayants droit, c'est non. Les règles qui s'appliquent sont celles de [la musique IA dans tes vidéos](/blog/musique-ia-droits-videos), et elles valent aussi pour un morceau que tu as généré toi-même avec un service qui pose ses propres conditions.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à habiller tes vidéos IA avec le bon son",
      text: "Ma formation IA gratuite te montre comment choisir et caler voix, musique et effets pour que tes vidéos tiennent la route, quel que soit l'outil.",
    },
    { type: "h2", id: "inconnues", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**La qualité en français.** Les gains sont donnés en moyenne, sans détail par langue.",
        "**Le prix.** L'annonce ne donne pas de tarif propre à la v2.5.",
        "**Les chansons difficiles.** ElevenLabs cite des genres, mais pas de limite sur les morceaux très chargés ou les voix superposées.",
      ],
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 16 décembre 2026 à partir de l'annonce officielle d'ElevenLabs du 15 décembre, lue le 16.",
        "Les chiffres de progrès viennent des évaluations internes d'ElevenLabs. Je n'ai pas pu les recouper avec une mesure indépendante.",
      ],
      teste: ["La lecture complète de l'annonce officielle"],
      nonTeste: ["Le doublage d'une vidéo avec la v2.5", "La qualité des chansons doublées en français"],
      sources: [
        { label: "ElevenLabs, « The world's first dubbing model that can sing », 15/12/2026, lu le 16/12/2026", href: BLOG },
        { label: "ElevenLabs, documentation du doublage (Dubbing API)", href: API_DOCS },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-16 -->
