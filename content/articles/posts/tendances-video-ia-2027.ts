import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-25";
const IMG = "/images/articles/tendances-video-ia-2027";
const KLING_45 = "https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access";
const TECHNODE_KLING = "https://technode.com/2026/12/15/kling-launches-4-5-preview-with-45-second-videos-and-lower-cost-draft-mode/";
const GEMINI_VIDEO = "https://gemini.google/overview/video-generation/";
const SORA_ARRET = "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation";
const CODE_UE = "https://digital-strategy.ec.europa.eu/en/faqs/code-practice-transparency-ai-generated-Content";
const CODE_UE_NEWS = "https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content";
const OMNIBUS = "https://eur-lex.europa.eu/eli/reg/2026/1744/oj";

const FAQ = [
  {
    question: "Quelles sont les grandes tendances de la vidéo IA pour 2027 ?",
    answer:
      "Quatre mouvements sont déjà visibles fin 2026 : des plans plus longs en une seule génération (45 secondes chez Kling 4.5 Preview, le 14 décembre 2026), des modes brouillon moins chers avant le rendu final, le marquage obligatoire des vidéos générées dans l'Union européenne, et des outils qui ferment ou changent de modèle du jour au lendemain. Le reste relève du pari, et je le présente comme tel.",
  },
  {
    question: "Est-ce que Sora existe encore en 2027 ?",
    answer:
      "Non, pas pour le public. La page d'aide d'OpenAI indique que le site et l'application Sora ont été arrêtés le 26 avril 2026, puis l'API le 24 septembre 2026. Les rumeurs sur un Sora 3 viennent d'une interview d'un ancien chercheur, sans confirmation d'OpenAI. Je ne bâtirais aucun projet dessus.",
  },
  {
    question: "Faut-il signaler une vidéo générée par IA en 2027 ?",
    answer:
      "Dans l'Union européenne, oui pour les deepfakes : l'article 50 de l'AI Act impose depuis le 2 août 2026 de signaler un contenu réaliste qui montre des personnes, des lieux ou des événements inventés ou modifiés. Les éditeurs d'outils doivent marquer leurs fichiers de façon lisible par une machine, avec un délai jusqu'au 2 décembre 2026 pour les systèmes déjà sur le marché. Les plateformes ont en plus leurs propres règles de déclaration.",
  },
  {
    question: "Faut-il prendre un abonnement annuel à un générateur vidéo ?",
    answer:
      "Je ne le conseille pas en ce moment. En 2026, Sora a fermé et Google a remplacé Veo par Omni dans l'application Gemini. Un forfait mensuel coûte un peu plus cher, mais tu peux changer d'outil le mois où un concurrent sort un meilleur modèle ou où le tien disparaît.",
  },
  {
    question: "Les plans de 45 secondes vont-ils remplacer le montage ?",
    answer:
      "Je ne le crois pas. Un plan long généré d'un bloc reste un plan : si une main se déforme à la 38e seconde, tu refais tout ou tu coupes. Le montage reste l'endroit où tu choisis le rythme et où tu caches les défauts. Les plans longs servent surtout les scènes continues, comme un dialogue ou une poursuite.",
  },
  {
    question: "Comment se préparer à 2027 quand on crée des vidéos IA ?",
    answer:
      "Exporte tes projets chaque mois hors des plateformes, tiens un registre de tes plans (outil, modèle, date, prompt), garde tes images de référence en local, prévois la mention IA dans tes livrables et travaille en brouillon basse définition avant de payer le rendu final. Tout ça fonctionne quel que soit l'outil qui domine l'année prochaine.",
  },
];

export const tendancesVideoIa2027: Article = {
  title: "Tendances vidéo IA 2027 : faits datés et paris prudents",
  slug: "tendances-video-ia-2027",
  description:
    "Plans de 45 secondes, brouillons en 480p, marquage obligatoire, outils qui ferment : ce que 2026 annonce pour la vidéo IA en 2027, sources à l'appui.",
  excerpt:
    "Sora a fermé, Kling génère 45 secondes d'un bloc et l'Europe impose le marquage. Voici ce qui est daté pour 2027, ce qui reste un pari, et ce que je fais dès maintenant.",
  category: "ia-video",
  tags: ["Vidéo IA", "Tendances", "2027", "AI Act", "Veille"],
  date: "2026-12-25",
  updatedAt: "2026-12-25",
  readingTime: 9,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/tendances-video-ia-2027.webp",
  imageAlt:
    "Dans un petit observatoire de montagne reconverti en studio, un soir de neige, la coupole ouverte sur un ciel bleu nuit, un homme à barbe blanche étiquette des disques durs pendant qu'une jeune femme épingle des images imprimées sur un panneau de liège",
  keywords: [
    "tendances vidéo ia",
    "vidéo ia 2027",
    "futur vidéo ia",
    "tendances ia 2027",
    "générateur vidéo ia 2027",
  ],
  relatedSlugs: [
    "veille-ia-creative-methode",
    "ia-remplace-videastes",
    "alternatives-sora",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Le 26 avril 2026, OpenAI a fermé l'application Sora.** Ceux qui y gardaient leurs projets ont eu droit à un bouton d'export et à une consigne : tout récupérer au plus vite, avant la suppression définitive des données. Si tu veux un seul enseignement de l'année pour préparer 2027, c'est celui-là.",
    },
    {
      type: "p",
      text: "Les articles de prédictions sur la vidéo IA se ressemblent tous : plus réaliste, plus long, plus rapide, des agents partout. Je vais faire autrement. D'abord ce qui est daté et sourcé au 25 décembre 2026, avec la page qui le prouve. Ensuite mes paris pour 2027, signalés comme des paris. Enfin ce que je fais dès maintenant pour ne pas me faire surprendre.",
    },
    {
      type: "p",
      text: "Mon avis : en 2027, le créateur qui s'en sortira le mieux sera celui qui peut changer d'outil en une semaine sans perdre son travail. Le modèle le plus beau de l'année compte moins que ça.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que 2026 a déjà fixé pour la vidéo IA en 2027",
    },
    {
      type: "h3",
      text: "Des plans plus longs en une seule génération",
    },
    {
      type: "p",
      text: "Le 14 décembre 2026, Kling a ouvert [Kling 4.5 Preview](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access) à ses abonnés. Le modèle génère jusqu'à 45 secondes de vidéo d'un seul bloc, en texte vers vidéo comme en image vers vidéo, avec des prompts qui peuvent monter à 16 000 tokens. TechNode, le 15 décembre, précise une durée de 3 à 45 secondes sur six formats d'image.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-45.webp`,
      alt: "Billet du blog de Kling daté du 14 décembre 2026, titré Kling 4.5 Preview is Now Live! Subscribers Get Early Access, qui annonce l'ouverture aux abonnés, l'accès API pour certaines entreprises et le support MCP et CLI",
      caption: "L'annonce de Kling 4.5 Preview sur le blog de Kling, consultée le 25 décembre 2026.",
      source: KLING_45,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour situer : la page vidéo de Gemini annonce des clips de 10 secondes avec Gemini Omni. L'écart entre outils grandit, et il change ta façon de découper une scène. Un dialogue de 40 secondes peut sortir d'un bloc chez l'un et demander cinq plans raccordés chez l'autre. Kling n'a donné ni date pour la version finale de 4.5, ni prix à la seconde.",
    },
    {
      type: "h3",
      text: "Le brouillon pas cher devient un mode officiel",
    },
    {
      type: "p",
      text: "Avec 4.5 Preview, Kling propose un Draft Mode : tu génères d'abord en 480p, moins cher, puis tu lances le rendu final en 1080p. Les créateurs soigneux faisaient déjà ça à la main, avec des images fixes et un storyboard avant toute vidéo. Mon interprétation : chaque essai jeté consomme du calcul que l'éditeur paie aussi, il a donc intérêt à ce que tu rates tes plans en 480p plutôt qu'en 1080p.",
    },
    {
      type: "h3",
      text: "Le marquage des vidéos générées est une obligation",
    },
    {
      type: "p",
      text: "Depuis le 2 août 2026, l'article 50 de l'AI Act s'applique. Les éditeurs d'outils doivent marquer les contenus générés de façon lisible par une machine, et ceux qui diffusent un deepfake doivent le signaler. La FAQ de la Commission précise que les systèmes déjà sur le marché avant cette date avaient jusqu'au 2 décembre 2026 pour se mettre en règle. Ce délai est passé : en 2027, tous les générateurs vendus en Europe sont censés marquer leurs fichiers.",
    },
    {
      type: "screenshot",
      src: `${IMG}-code-marquage.webp`,
      alt: "Page FAQ de la Commission européenne intitulée Code of Practice on Transparency of AI-Generated Content, qui explique que le code aide fournisseurs et déployeurs d'IA générative à respecter les obligations de marquage et d'étiquetage de l'AI Act",
      caption: "La FAQ de la Commission européenne sur le code de bonnes pratiques de transparence, consultée le 25 décembre 2026.",
      source: CODE_UE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 700,
    },
    {
      type: "p",
      text: "Pour t'aider, la Commission a publié le 10 juin 2026 un code de bonnes pratiques sur le marquage et l'étiquetage. Il est volontaire et propose des icônes européennes, facultatives, en trois variantes. Côté plateformes, les règles de YouTube, TikTok et Instagram s'ajoutent à la loi : je les ai détaillées dans [le guide pour déclarer un contenu IA](/blog/declarer-contenu-ia-plateformes).",
    },
    {
      type: "h3",
      text: "Un outil peut disparaître, et ton travail avec",
    },
    {
      type: "p",
      text: "La page d'aide d'OpenAI est sans ambiguïté : le site et l'application Sora ont été arrêtés le 26 avril 2026, l'API le 24 septembre 2026. OpenAI recommande d'exporter ses contenus au plus vite et annonce la suppression définitive des données après la fenêtre d'export. Ceux qui cherchent un remplaçant trouveront mon tri dans [les alternatives à Sora](/blog/alternatives-sora).",
    },
    {
      type: "screenshot",
      src: `${IMG}-sora-arret.webp`,
      alt: "Page d'aide OpenAI What to know about the Sora discontinuation, qui indique l'arrêt du site et de l'application Sora le 26 avril 2026, l'arrêt de l'API le 24 septembre 2026 et la recommandation d'exporter ses contenus au plus vite",
      caption: "La page d'aide d'OpenAI sur l'arrêt de Sora, consultée le 25 décembre 2026.",
      source: SORA_ARRET,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Google aussi a changé de modèle en cours de route. Sur sa page vidéo, Gemini indique que Gemini Omni remplace Veo 3.1 dans l'application. Le modèle sur lequel tu avais calé tes prompts a changé sous tes pieds, et tes plans ne sortent plus tout à fait pareil.",
    },
    {
      type: "screenshot",
      src: `${IMG}-gemini-omni.webp`,
      alt: "Page française de Gemini consacrée à Gemini Omni, avec le slogan Demandez. Regardez. Partagez. et un bouton Essayer Gemini Omni réservé aux forfaits payants",
      caption: "La page vidéo de Gemini, où Omni a pris la place de Veo, consultée le 25 décembre 2026.",
      source: GEMINI_VIDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 735,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Mes paris pour 2027 et comment t'y préparer",
    },
    {
      type: "p",
      text: "Le tableau sépare les deux colonnes qu'on mélange trop souvent : ce qui est écrit quelque part avec une date, et ce que j'en déduis. La troisième colonne est la seule qui compte vraiment, parce qu'elle reste valable même si je me trompe.",
    },
    {
      type: "table",
      caption: "Tendances vidéo IA pour 2027 : fait daté, pari, action (au 25/12/2026)",
      headers: ["Tendance", "Ce qui est daté", "Mon pari pour 2027", "Ce que tu fais maintenant"],
      rows: [
        ["Plans longs", "Kling 4.5 Preview, 45 s d'un bloc (14/12/2026)", "D'autres générateurs passent au-delà de 30 s dans l'année", "Écrire des scènes continues, pas seulement des plans de 5 s"],
        ["Brouillon puis final", "Draft Mode 480p chez Kling (14/12/2026)", "Le mode brouillon devient la norme chez les gros outils", "Valider en basse définition avant chaque rendu payé"],
        ["Marquage", "AI Act art. 50 (02/08/2026), délai jusqu'au 02/12/2026", "Les plateformes lisent les marquages et étiquettent toutes seules", "Ne jamais retirer les métadonnées, mentionner l'IA dans tes livrables"],
        ["Outils qui ferment", "Sora arrêté le 26/04/2026, API le 24/09/2026", "Au moins un autre service connu ferme ou fusionne", "Exporter chaque mois, garder tes références en local"],
        ["Modèles remplacés", "Omni remplace Veo 3.1 dans Gemini", "Tes prompts devront être retestés à chaque changement", "Tenir un registre outil, modèle, date, prompt"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Exporte tout, chaque mois.** Rushs, images de référence, fiches de personnages, projets de montage. Un dossier daté sur ton disque et une copie ailleurs. Avec Sora, les données sont supprimées une fois la fenêtre d'export passée.",
        "**Tiens un registre de tes plans.** Une ligne par plan gardé : outil, modèle exact, date, prompt, image de départ. Le jour où le modèle change, tu sais quoi retester, et tu peux répondre à un client qui demande comment le plan a été fait.",
        "**Écris pour des scènes, plus seulement pour des plans.** Les plans de 45 secondes récompensent ceux qui savent découper une action en temps forts. Le storyboard reste ton meilleur outil pour ça.",
        "**Passe en brouillon systématique.** Une version basse définition, un contrôle sur planche, puis le rendu final. Tu arrêtes de jeter tes crédits par les fenêtres sur des plans que tu vas couper.",
        "**Prévois la mention IA dès le devis.** Écris dans le contrat quels plans sont générés et comment ils seront signalés. Le jour où une plateforme étiquette ta vidéo automatiquement, ton client n'aura pas de surprise.",
        "**Garde un deuxième outil sous la main.** Tu n'as pas besoin de deux abonnements, mais tu dois savoir refaire un plan ailleurs en une journée. Teste ton plan B une fois par trimestre.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : ajoute une colonne « modèle exact » dans ta shot list dès aujourd'hui. Écrire « Kling » ne suffit pas, écris « Kling 4.5 Preview ». En 2026, deux plans faits avec le même outil à trois mois d'écart pouvaient venir de deux modèles différents.",
    },
    {
      type: "p",
      text: "Pour suivre tout ça sans y passer tes soirées, j'ai décrit ma routine dans [la méthode de veille IA créative en 30 minutes](/blog/veille-ia-creative-methode). Et si la question qui t'inquiète est plutôt celle du métier, mon avis est dans [l'article sur l'IA et les vidéastes](/blog/ia-remplace-videastes). Pour les bases techniques, [le guide complet de la vidéo IA](/blog/video-ia-guide-complet) reste la porte d'entrée.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les pièges des prédictions sur la vidéo IA",
    },
    {
      type: "h3",
      text: "Piège 1 : prendre une rumeur pour une sortie",
    },
    {
      type: "p",
      text: "Symptôme : tu lis qu'un Sora 3 est « terminé » et tu attends sa sortie pour lancer ton projet. Cette info vient d'une interview d'un ancien chercheur d'OpenAI, mi-décembre 2026, sans confirmation de l'entreprise. Fix concret : ne compte que ce qui est sur une page officielle avec une date. Le reste va dans un carnet « à surveiller », pas dans ton planning.",
    },
    {
      type: "h3",
      text: "Piège 2 : payer un an d'avance sur un seul outil",
    },
    {
      type: "p",
      text: "Symptôme : tu as pris l'annuel pour économiser quelques euros, et trois mois plus tard un concurrent sort un modèle nettement meilleur pour ton usage, ou ton outil change de modèle par défaut. Fix concret : reste au mois sur les générateurs vidéo tant que l'année bouge autant. L'annuel se justifie sur ton logiciel de montage, pas sur un générateur.",
    },
    {
      type: "h3",
      text: "Piège 3 : attendre le modèle parfait",
    },
    {
      type: "p",
      text: "Symptôme : tu repousses ton court métrage parce que « le prochain modèle sera meilleur ». Il le sera, et le suivant aussi. Fix concret : fixe une date de fin de production et un outil pour ce projet. Un spectateur retient une histoire et un rythme de montage, et aucun modèle ne les écrit à ta place.",
    },
    {
      type: "h3",
      text: "Piège 4 : effacer le marquage pour faire plus propre",
    },
    {
      type: "p",
      text: "Symptôme : tu réencodes tes vidéos ou tu nettoies les métadonnées pour qu'aucune plateforme ne détecte l'IA. Tu perds la preuve de ton process, et tu te mets en porte-à-faux avec les règles européennes et celles des plateformes. Fix concret : garde les fichiers d'origine intacts dans tes archives, et signale l'IA là où on te le demande.",
    },
    {
      type: "p",
      text: "Si tu ne fais qu'une chose avant le 1er janvier, fais l'export. Ouvre chaque outil où tu as des projets, récupère tout dans un dossier daté, et commence ton registre de plans sur le premier projet de 2027.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Une méthode qui survit aux changements d'outils",
      text: "Dans ma formation IA gratuite, on travaille le storyboard, la cohérence des personnages et le montage, des compétences qui restent valables quel que soit le générateur que tu utilises en 2027.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 25 décembre 2026 le billet de Kling sur Kling 4.5 Preview (daté du 14 décembre 2026) et l'article de TechNode du 15 décembre 2026, la page vidéo de Gemini, la page d'aide d'OpenAI sur l'arrêt de Sora, la FAQ et l'annonce de la Commission européenne sur le code de bonnes pratiques de transparence (10 juin 2026), et la fiche EUR-Lex du règlement (UE) 2026/1744 qui modifie l'AI Act. Les captures ont été prises le même jour, sans accepter de cookies (bandeaux recadrés).",
        "La colonne « Mon pari pour 2027 » du tableau est une opinion, pas une information. Les rumeurs sur un Sora 3 sont citées pour illustrer un piège, sans être reprises comme un fait.",
      ],
      teste: [
        "Relecture des pages officielles de Kling, Google, OpenAI et de la Commission européenne",
        "Vérification des dates d'application de l'article 50 de l'AI Act",
      ],
      nonTeste: [
        "Génération avec Kling 4.5 Preview et son Draft Mode",
        "Prix à la seconde de Kling 4.5, non publié par Kling",
      ],
      sources: [
        { label: "Kling, Kling 4.5 Preview is Now Live (14/12/2026)", href: KLING_45 },
        { label: "TechNode, Kling launches 4.5 Preview (15/12/2026)", href: TECHNODE_KLING },
        { label: "Google, page vidéo de Gemini (consultée le 25/12/2026)", href: GEMINI_VIDEO },
        { label: "OpenAI, What to know about the Sora discontinuation (consultée le 25/12/2026)", href: SORA_ARRET },
        { label: "Commission européenne, FAQ du code de transparence des contenus générés (10/06/2026)", href: CODE_UE },
        { label: "Commission européenne, publication du code de marquage et d'étiquetage (10/06/2026)", href: CODE_UE_NEWS },
        { label: "EUR-Lex, règlement (UE) 2026/1744, Digital Omnibus sur l'IA", href: OMNIBUS },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-25 -->
