import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-15";
const IMG = "/images/articles/ace-music-v1-flash-musique-ia-locale";
const HF = "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash";
const LICENSE = "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE";
const SITE = "https://acemusic.ai/acemusic-v1-flash/";
const AA = "https://artificialanalysis.ai/music/leaderboard/vocals";

export const aceMusicV1FlashMusiqueIaLocale: Article = {
  title: "ACE Music v1 Flash : la musique IA sur ton ordinateur",
  slug: "ace-music-v1-flash-musique-ia-locale",
  description:
    "ACE Music v1 Flash génère des chansons de 10 minutes en local, dès 8 Go de carte graphique. Ce qu'il fait, et ce que sa licence permet pour tes vidéos.",
  excerpt:
    "Depuis le 11 décembre 2026, ACE Music publie Flash, l'édition locale de son modèle classé premier en musique chantée sur Artificial Analysis. Des chansons jusqu'à 10 minutes, sur ton propre ordinateur. Mais « open source » ne veut pas dire libre de tout : voici ce que la licence autorise pour tes pubs et tes vidéos.",
  category: "workflow-creatif",
  tags: ["Actualités IA", "musique ia", "ace music", "génération audio", "licence"],
  date: "2026-12-15",
  updatedAt: "2026-12-15",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/ace-music-v1-flash-musique-ia-locale.webp",
  imageAlt:
    "Un coin de home studio avec un ordinateur portable, deux enceintes de monitoring, un clavier MIDI et une guitare acoustique, éclairé par la lumière de fin d'après-midi",
  keywords: ["ace music v1 flash", "musique ia locale", "générateur musique ia open source", "ace music licence", "musique ia vidéo commerciale"],
  relatedSlugs: ["musique-ia-droits-videos", "suno-musique-pub-courte", "elevenlabs-music-v2-stable-audio-suno"],
  faq: [
    {
      question: "Qu'est-ce qu'ACE Music v1 Flash ?",
      answer:
        "L'édition locale d'ACE Music v1, publiée sur Hugging Face le 11 décembre 2026. Elle génère des chansons jusqu'à 10 minutes, en stéréo 48 kHz, chantées dans 30 langues ou instrumentales, sur ton propre ordinateur.",
    },
    {
      question: "Quel matériel faut-il pour ACE Music v1 Flash ?",
      answer:
        "Selon le dépôt officiel : un Mac Apple silicon, une carte NVIDIA ou AMD, Vulkan ou même le processeur, à partir de 8 Go de mémoire graphique, et environ 13 Go d'espace disque.",
    },
    {
      question: "ACE Music v1 Flash est-il vraiment open source ?",
      answer:
        "Le code est sous licence Apache 2.0. Les poids du modèle sont sous une licence communautaire propre, qui pose des conditions : seuil de 500 000 dollars de chiffre d'affaires, mention « ACE Music » dans les produits, interdiction d'entraîner un autre modèle avec.",
    },
    {
      question: "Puis-je utiliser la musique d'ACE Music v1 Flash dans une pub client ?",
      answer:
        "La licence autorise l'usage commercial sous 500 000 dollars de chiffre d'affaires annuel, et une prestation où tu génères toi-même et livres des fichiers finis ne demande pas de licence à part. La société ne revendique aucun droit sur les morceaux, mais tu restes responsable de ce qu'ils contiennent.",
    },
    {
      question: "Qu'est-ce qui est interdit avec la licence d'ACE Music v1 Flash ?",
      answer:
        "Proposer un service ou une API dont le but principal est de générer de la musique pour d'autres demande une licence écrite, quel que soit ton chiffre d'affaires. Utiliser les sorties pour entraîner un autre modèle est interdit.",
    },
    {
      question: "ACE Music v1 Flash est-il meilleur que Suno ?",
      answer:
        "La version hébergée ACE Music v1 est classée devant Suno v6 sur le classement de musique chantée d'Artificial Analysis. Flash est l'édition locale : ACE Music la présente comme la meilleure des modèles à poids ouverts testés, pas comme l'égale exacte de la version hébergée.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**ACE Music a publié le 11 décembre 2026 ACE Music v1 Flash, une version de son modèle de musique qui tourne sur ton propre ordinateur.** Des chansons complètes jusqu'à 10 minutes, chantées ou instrumentales, à partir d'une description et de paroles. Pour quiconque fabrique des pubs ou des vidéos avec l'IA, c'est une vraie option à côté de Suno. Mais la page d'accueil dit « open source », et la licence dit autre chose. C'est ce détail qui compte pour ton usage.",
    },
    {
      type: "p",
      text: "Je m'appuie sur la fiche du modèle et sur le texte de la licence publiés sur [Hugging Face](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash), et sur la page officielle [acemusic.ai](https://acemusic.ai/acemusic-v1-flash/), lus le 15 décembre 2026. Je n'ai pas encore installé le modèle.",
    },
    { type: "h2", id: "annonce", text: "Ce que fait ACE Music v1 Flash" },
    {
      type: "screenshot",
      src: `${IMG}-huggingface.webp`,
      alt: "Fiche Hugging Face d'ACE-Music-V1-Flash : édition d'ACE Music v1 entraînée pour l'inférence locale, basée sur Qwen3.5 2B modifié en looped transformer, licence ace-music-v1-flash-community-license",
      caption: "La fiche du modèle sur Hugging Face, capturée le 15 décembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 1280,
      height: 860,
    },
    {
      type: "p",
      text: "Selon la fiche officielle, Flash est l'édition d'ACE Music v1 entraînée spécialement pour tourner en local. Les points à retenir :",
    },
    {
      type: "ul",
      items: [
        "**Une chanson entière à partir d'un prompt.** Jusqu'à 10 minutes en stéréo 48 kHz, chantée dans 30 langues ou instrumentale.",
        "**Tu l'entends pendant qu'elle s'écrit.** Premier son après 4,4 secondes sur une RTX 5090, 10,7 secondes sur un Mac M5 Max. Un morceau de 3 min 40 est fini en 55 secondes.",
        "**Pas besoin d'une machine de course.** Apple silicon, NVIDIA, AMD, Vulkan ou processeur, à partir d'une carte graphique de portable à 8 Go. Prévois environ 13 Go de disque.",
        "**Une partition modifiable.** Flash peut écrire d'abord la mélodie et les accords en notation ABC, suivre tes corrections, et reprendre un morceau que tu lui donnes.",
        "**Plusieurs façons de l'utiliser.** Une application de bureau, une ligne de commande, une page web locale et une API HTTP.",
      ],
    },
    {
      type: "p",
      text: "Côté qualité, ACE Music annonce sur le banc d'essai WildSongBench un score SongBench de 6,582, devant YuE2 (6,494), le meilleur des autres modèles à poids ouverts comparés. Ce sont les chiffres de l'éditeur : ils sont reproductibles d'après le dépôt, mais pas encore vérifiés par un tiers.",
    },
    { type: "h2", id: "classement", text: "Pourquoi on en parle : le classement" },
    {
      type: "screenshot",
      src: `${IMG}-acemusic.webp`,
      alt: "Page acemusic.ai : ACE Music v1 classé premier sur le classement de musique chantée d'Artificial Analysis avec 1160 points, devant Suno v6 à 1144 et Suno v6-mini à 1132",
      caption: "La page officielle d'ACE Music v1 Flash, capturée le 15 décembre 2026.",
      source: SITE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 440,
    },
    {
      type: "p",
      text: "La version hébergée, ACE Music v1, est en tête du [classement de musique chantée d'Artificial Analysis](https://artificialanalysis.ai/music/leaderboard/vocals), établi par des votes d'auditeurs à l'aveugle. La fiche Hugging Face donne 1158 points au 3 décembre, la page d'ACE Music affichait 1160 le 15 décembre, devant Suno v6 à 1144. Flash n'est pas classé lui-même : c'est l'édition locale, « construite de la même façon », selon ACE Music.",
    },
    { type: "h2", id: "licence", text: "Ce que la licence permet vraiment" },
    {
      type: "p",
      text: "Le code est sous licence Apache 2.0. Les poids du modèle, eux, sont sous une licence communautaire écrite par TimeDomain, Inc., la société derrière ACE Music. Je l'ai lue en entier. Voici ce qui concerne un créateur qui fait des vidéos :",
    },
    {
      type: "screenshot",
      src: `${IMG}-licence.webp`,
      alt: "Schéma : ce que la licence d'ACE Music v1 Flash permet. Oui pour la musique de tes vidéos sous 500 000 dollars de chiffre d'affaires, oui pour les prestations clients où tu livres des fichiers finis, non sans accord pour revendre la génération de musique",
      caption: "Ma lecture de la licence communautaire d'ACE Music v1 Flash, au 15 décembre 2026. Ce n'est pas un avis juridique.",
      source: LICENSE,
      capturedAt: CAPTURE,
      width: 1600,
      height: 628,
    },
    {
      type: "ul",
      items: [
        "**L'usage commercial est permis**, tant que ton chiffre d'affaires annuel (avec tes sociétés liées) reste sous 500 000 dollars. Au-delà, tu préviens ACE Music sous 30 jours et il te faut une licence écrite au bout de 90 jours.",
        "**Les prestations clients sont couvertes** si tu lances toi-même chaque génération et que tu livres des fichiers finis, sans accès en libre-service pour le client.",
        "**Les morceaux ne leur appartiennent pas.** La société « ne revendique aucun droit sur les sorties ». En échange, tu es responsable de ce qu'elles contiennent, y compris si elles ressemblent trop à une chanson existante ou à la voix d'un artiste.",
        "**Revendre la génération demande un accord.** Un site, une appli ou une API dont le but principal est de générer de la musique pour d'autres exige une licence écrite, quel que soit ton chiffre d'affaires. Un jeu ou un logiciel de montage qui génère de la musique en passant n'est pas concerné.",
        "**Pas d'entraînement d'un autre modèle** avec Flash ou ses sorties.",
        "**Une mention obligatoire** « ACE Music » avec un lien vers acemusic.ai si tu proposes un produit ou un service qui l'utilise. Pas besoin de la mettre sur chaque fichier audio.",
      ],
    },
    {
      type: "p",
      text: "Pour une vidéo YouTube, une pub pour un client ou une musique de fond de court-métrage, tu es donc dans les clous tant que tu restes sous le seuil. Garde quand même les réflexes de [notre guide sur la musique IA et les droits](/blog/musique-ia-droits-videos) : une sortie IA n'est pas automatiquement protégée par le droit d'auteur, et c'est toi qui réponds en cas de ressemblance.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "p",
      text: "Le gros intérêt du local, c'est que rien ne quitte ta machine et que tu n'as pas d'abonnement qui tourne. Tu peux tester vingt versions d'un jingle sans compter les crédits. Pour un spot court, la méthode reste celle de [notre article sur Suno pour une pub courte](/blog/suno-musique-pub-courte) : une ambiance claire, une structure courte, et tu coupes au montage.",
    },
    {
      type: "p",
      text: "Le revers : 13 Go à télécharger, une installation à faire, et une machine qui chauffe. Si tu fais trois musiques par an, la démo en ligne (dix morceaux par jour selon acemusic.ai) ou un service hébergé suffit largement.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à habiller tes vidéos IA avec le bon son",
      text: "Ma formation IA gratuite te montre comment choisir et caler musique, voix et effets pour que tes vidéos tiennent la route, quel que soit l'outil.",
    },
    { type: "h2", id: "inconnues", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**La qualité en français.** Le banc d'essai publié porte sur des prompts en chinois et en anglais. Les 30 langues sont annoncées, pas mesurées une par une.",
        "**L'écart avec la version hébergée.** Flash n'a pas de place à lui au classement d'Artificial Analysis.",
        "**La qualité du résultat sur un portable à 8 Go.** Les chiffres de vitesse donnés concernent surtout des machines haut de gamme.",
      ],
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 15 décembre 2026 à partir de la fiche Hugging Face d'ACE-Music-V1-Flash (créée le 11 décembre, mise à jour le 12), du texte complet de sa licence et de la page officielle acemusic.ai, lus le 15 décembre.",
        "Les performances et le classement viennent d'ACE Music et d'Artificial Analysis. Ma lecture de la licence n'est pas un avis juridique : relis-la pour ton cas.",
      ],
      teste: ["La lecture complète de la licence communautaire", "La lecture de la fiche du modèle et de la page officielle"],
      nonTeste: ["L'installation et la génération en local", "La qualité des chansons en français"],
      sources: [
        { label: "Hugging Face, ACE-Music/ACE-Music-V1-Flash, fiche du modèle, lue le 15/12/2026", href: HF },
        { label: "ACE Music v1 Flash Community License Agreement, TimeDomain, Inc., lue le 15/12/2026", href: LICENSE },
        { label: "ACE Music, page ACE Music v1 Flash, lue le 15/12/2026", href: SITE },
        { label: "Artificial Analysis, classement de musique chantée", href: AA },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-15 -->
