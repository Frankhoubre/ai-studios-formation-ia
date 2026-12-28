import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-28";
const IMG = "/images/articles/video-ia-education-enseignants";
const BRAME = "https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380/";
const EDUSCOL_IA = "https://eduscol.education.gouv.fr/6702/les-intelligences-artificielles-et-leurs-usages-en-education";
const CADRE = "https://www.education.gouv.fr/cadre-ia";
const AC_PARIS = "https://www.ac-paris.fr/diffuser-l-image-ou-la-voix-d-une-personne-quelles-autorisations-et-combien-de-temps-125525";
const NOTEBOOK = "https://support.google.com/notebooklm/answer/16454555?hl=fr";

const FAQ = [
  {
    question: "Un enseignant a-t-il le droit d'utiliser l'IA pour faire ses vidéos de cours ?",
    answer:
      "Oui. Le cadre d'usage de l'IA en éducation publié par le ministère en juin 2025 encadre surtout l'usage par les élèves et rappelle des principes pour tous : respect des données personnelles, expertise du professeur qui reste au centre, usage frugal et préférence pour les solutions libres. Préparer une capsule avec l'IA reste un choix pédagogique du professeur.",
  },
  {
    question: "Quelle durée pour une capsule vidéo pédagogique ?",
    answer:
      "Six minutes maximum par capsule. La synthèse de Madame Cynthia Brame (CBE Life Sciences Education, 2016) recommande des vidéos de 6 minutes ou moins, en s'appuyant sur 6,9 millions de sessions de visionnage : la médiane de visionnage tombe à environ 50 % entre 9 et 12 minutes, puis vers 20 % au-delà. Un chapitre se découpe donc en plusieurs capsules.",
  },
  {
    question: "Les élèves peuvent-ils utiliser eux-mêmes un outil vidéo IA ?",
    answer:
      "Pas avant la 4e. Selon le cadre d'usage rappelé par Éduscol, les élèves du premier degré sont sensibilisés à l'IA sans la manipuler. À partir de la 4e, l'usage en classe est possible s'il est limité, encadré et accompagné par l'enseignant. Au lycée, l'usage autonome est permis dans un cadre que le professeur définit explicitement.",
  },
  {
    question: "Peut-on mettre des élèves dans une vidéo générée ou retouchée par IA ?",
    answer:
      "Évite. L'image et la voix d'un élève identifiable demandent une autorisation écrite des représentants légaux, qui précise la destination et la durée. Une autorisation signée pour la photo de classe ne couvre pas une animation par IA ni un clone de voix. Garde l'IA pour les schémas, les décors et ta propre voix.",
  },
  {
    question: "Les résumés vidéo de Gemini Notebook (ex-NotebookLM) sont-ils utilisables en classe ?",
    answer:
      "Comme support de révision préparé par le professeur, oui, à condition de le regarder en entier avant : Google prévient que ces vidéos peuvent contenir des erreurs. Le format Court fait environ 60 secondes. Le format Cinématique est réservé aux plus de 18 ans et n'existe qu'en anglais, et le partage public est désactivé pour les comptes Workspace for Education.",
  },
  {
    question: "Où héberger les capsules de cours ?",
    answer:
      "Sur un service de l'institution plutôt que sur une plateforme grand public : l'ENT de l'établissement ou Tubes, l'outil vidéo basé sur PeerTube du portail Apps Éducation, accessible avec les identifiants académiques. Tu évites les publicités, les recommandations automatiques et une partie des questions de données personnelles.",
  },
];

export const videoIaEducationEnseignants: Article = {
  title: "Vidéo IA pour l'éducation : capsules et révisions",
  slug: "video-ia-education-enseignants",
  description:
    "Capsules de cours, classe inversée, fiches de révision en vidéo : la méthode pour qu'un prof utilise l'IA sans perdre ses élèves ni sortir du cadre.",
  excerpt:
    "Une capsule de 5 minutes que les élèves regardent jusqu'au bout, fabriquée en une soirée avec l'IA, dans les règles de l'Éducation nationale. Méthode, outils et pièges, vérifiés le 28 décembre 2026.",
  category: "ia-video",
  tags: ["éducation", "enseignants", "capsule vidéo", "classe inversée", "Gemini Notebook"],
  date: "2026-12-28",
  updatedAt: "2026-12-28",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-ia-education-enseignants.webp",
  imageAlt:
    "Dans un laboratoire de SVT de collège en fin de journée d'hiver, le puy de Dôme enneigé derrière les fenêtres, une professeure dessine au feutre le schéma de l'appareil digestif sur une grande feuille, filmée par un smartphone fixé sur un bras articulé au-dessus de la paillasse, à côté d'un torse anatomique en plastique",
  keywords: [
    "vidéo ia éducation",
    "vidéo pédagogique ia",
    "capsule vidéo enseignant",
    "ia classe inversée",
    "résumé vidéo révision",
  ],
  relatedSlugs: [
    "videos-formation-en-ligne-ia",
    "avatars-ia-formation-entreprise",
    "sous-titres-automatiques-ia-video",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**La capsule de 25 minutes que tu as tournée l'an dernier pour la classe inversée, la moitié de la classe l'a lâchée avant la fin.** Les élèves n'y sont pour pas grand-chose : une vidéo de cours trop longue se décroche toute seule, et les outils d'IA, mal utilisés, rallongent encore la facture : musique de fond, avatar qui récite, décor qui bouge.",
    },
    {
      type: "p",
      text: "Ici, je te montre comment fabriquer des capsules de 3 à 6 minutes avec l'IA, en partant de ce que la recherche sait des vidéos pédagogiques, et en restant dans les règles de l'Éducation nationale : le cadre d'usage de l'IA, le droit à l'image des élèves, l'hébergement. Fil rouge : une professeure de SVT dans un collège de Clermont-Ferrand qui prépare le chapitre sur la digestion en 5e. C'est un exemple construit pour l'article.",
    },
    {
      type: "p",
      text: "Pour moi, l'IA doit faire le travail ingrat (schémas, découpage, sous-titres, relecture du script) et te laisser la voix, l'exactitude et le lien avec la classe. Si tu vends une formation en ligne à des adultes, le guide pour [produire les vidéos d'un cours en ligne](/blog/videos-formation-en-ligne-ia) colle mieux à ton cas. Celui-ci parle aux enseignants, aux écoles et aux organismes qui ont des élèves en face.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qui fait qu'une vidéo pédagogique est regardée",
    },
    {
      type: "h3",
      id: "recherche-brame",
      text: "Six minutes, une idée, rien de décoratif",
    },
    {
      type: "p",
      text: "La synthèse la plus utile que je connaisse a été publiée en 2016 par Madame Cynthia Brame, de l'université Vanderbilt, dans [CBE Life Sciences Education](" + BRAME + "). Elle rassemble les travaux sur la charge cognitive et l'engagement en un tableau de recommandations. Trois d'entre elles touchent directement l'IA, parce que les outils poussent souvent dans l'autre sens.",
    },
    {
      type: "p",
      text: "La première, c'est le découpage : des vidéos de 6 minutes ou moins, ou des chapitres et des questions qui obligent à cliquer pour continuer. Vient ensuite le signalement, avec des mots-clés à l'écran, des changements de couleur pour montrer comment l'information s'organise, et un court texte hors vidéo qui donne l'objectif. La troisième s'appelle l'élagage, et Madame Brame donne deux exemples très parlants pour qui génère ses vidéos : supprimer la musique, supprimer les arrière-plans complexes.",
    },
    {
      type: "screenshot",
      src: `${IMG}-brame.webp`,
      alt: "Tableau de l'article de Cynthia Brame sur PubMed Central, ligne Cognitive load : signaling avec des mots-clés à l'écran, segmenting avec des vidéos de 6 minutes ou moins et des questions à cliquer, weeding avec la suppression de la musique et des arrière-plans complexes",
      caption:
        "Le tableau de recommandations de Cynthia Brame (2016) : découper, signaler, élaguer. La musique et les fonds chargés sont dans la colonne à supprimer.",
      source: BRAME,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour la durée, l'article s'appuie sur l'étude de Monsieur Philip Guo et de ses collègues sur 6,9 millions de sessions de visionnage de cours edX : sous 6 minutes, les étudiants regardaient en médiane presque toute la vidéo, autour de 50 % entre 9 et 12 minutes, environ 20 % entre 12 et 40 minutes. Les chiffres portent sur des adultes inscrits à des MOOC. Je ne vois pourtant aucune raison de penser qu'un élève de 5e tient plus longtemps qu'un adulte devant un écran.",
    },
    {
      type: "h3",
      id: "voix-du-prof",
      text: "Ta voix vaut mieux que la plus belle voix de synthèse",
    },
    {
      type: "p",
      text: "Le même tableau recommande un langage conversationnel (« ton estomac » plutôt que « l'estomac », un « je » assumé) et des vidéos faites pour la classe qui les regarde, avec la narration du professeur qui fait le lien avec la séance précédente. Ce lien, aucun outil ne le connaît. Un élève qui entend « tu te souviens de l'expérience du pain mâché mardi ? » sait que la vidéo a été faite pour lui.",
    },
    {
      type: "p",
      text: "C'est pour ça que je déconseille l'avatar pour une capsule de classe. Dans l'étude de l'ETH Zurich détaillée dans [l'article sur les avatars en formation d'entreprise](/blog/avatars-ia-formation-entreprise), les participants apprenaient autant avec l'avatar, mais ils aimaient moins les vidéos. Un professeur qui voit ses élèves chaque semaine n'a aucune raison de se faire remplacer par un visage de catalogue.",
    },
    {
      type: "h2",
      id: "cadre-education",
      text: "Ce que l'Éducation nationale autorise",
    },
    {
      type: "p",
      text: "Le ministère a publié son [cadre d'usage de l'IA en éducation](" + CADRE + ") le 14 juin 2025. La page d'Éduscol qui le présente, mise à jour en décembre 2026, en tire des règles par niveau pour les élèves :",
    },
    {
      type: "table",
      caption: "Usage des IA génératives par les élèves selon le cadre d'usage (page Éduscol, relue le 28/12/2026)",
      headers: ["Niveau", "Ce qui est prévu"],
      rows: [
        ["Premier degré", "Sensibilisation aux bases de l'IA, sans manipuler d'IA générative"],
        ["Collège, à partir de la 4e", "Usage pédagogique en classe, limité, encadré, expliqué et accompagné par l'enseignant, dans le respect des données personnelles"],
        ["Lycée", "Usage autonome dans un cadre d'apprentissage défini explicitement par l'enseignant"],
      ],
      source: [{ label: "Éduscol, les intelligences artificielles et leurs usages en éducation", href: EDUSCOL_IA }],
      verifieLe: CAPTURE,
    },
    {
      type: "p",
      text: "Pour la professeure de SVT, ça règle une question tout de suite : ses élèves de 5e ne touchent pas à l'outil. C'est elle qui prépare les capsules, les élèves les regardent. Deux autres principes de [la page d'Éduscol](" + EDUSCOL_IA + ") comptent pour la vidéo : l'usage frugal (l'IA seulement si aucune solution moins coûteuse pour l'environnement ne fait l'affaire) et la préférence pour les solutions libres. Un schéma au feutre filmé au téléphone remplit souvent mieux l'objectif qu'une animation générée.",
    },
    {
      type: "h3",
      id: "droit-image-eleves",
      text: "L'image et la voix des élèves",
    },
    {
      type: "p",
      text: "L'académie de Paris le rappelle sur [sa page consacrée aux autorisations](" + AC_PARIS + ") (mise à jour en janvier 2026) : dès qu'une personne est identifiable, il faut son consentement écrit, et celui du représentant légal pour un élève mineur. La voix est aussi une donnée personnelle, autorisation comprise dès la captation. L'autorisation doit indiquer qui est filmé, qui reçoit l'autorisation, la destination des images, si elle est gratuite et sa durée.",
    },
    {
      type: "screenshot",
      src: `${IMG}-droit-image.webp`,
      alt: "Page de l'académie de Paris intitulée Diffuser l'image ou la voix d'une personne, section Constat rappelant l'article 9 du Code civil et la nécessité d'un consentement écrit, avec l'encadré des modèles d'autorisation de captation image et voix pour majeurs et mineurs",
      caption:
        "L'académie de Paris détaille les autorisations à faire signer avant de filmer ou d'enregistrer un élève, modèles téléchargeables à l'appui.",
      source: AC_PARIS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Côté IA, une autorisation signée pour la vidéo de la fête de fin d'année ne couvre pas l'animation d'une photo de classe, ni un clone de la voix d'un élève. La liste de l'académie de Paris ne mentionne aucun de ces usages. Dans le doute, l'IA ne touche ni aux visages ni aux voix des élèves.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Fabriquer une capsule de cours avec l'IA, étape par étape",
    },
    {
      type: "p",
      text: "Tous les contenus ne se prêtent pas au même traitement. Voici comment la professeure de SVT répartit le travail pour son chapitre sur la digestion.",
    },
    {
      type: "table",
      caption: "Qui fait quoi selon le type de capsule (exemple construit : chapitre digestion en 5e)",
      headers: ["Capsule", "Durée visée", "Ce que fait l'IA", "Ce que fait la prof"],
      rows: [
        ["Notion (le trajet des aliments)", "4 min", "Schéma de départ, sous-titres, relecture du script", "Script, voix, vérification de chaque légende"],
        ["Méthode (lire un document d'expérience)", "5 min", "Découpage en étapes, question de pause", "Enregistrement d'écran, commentaire"],
        ["Révision avant l'évaluation", "1 à 3 min", "Résumé vidéo à partir du cours", "Visionnage complet, corrections, choix de diffuser ou non"],
        ["Consigne de projet", "2 min", "Rien, ou presque", "Filmée face caméra au téléphone"],
      ],
    },
    {
      type: "ol",
      items: [
        "Écris l'objectif de la capsule en une phrase, que tu afficheras sous la vidéo dans l'ENT. « À la fin, tu sais nommer les organes que traversent les aliments. » Si tu en écris deux, fais deux capsules.",
        "Rédige le script toi-même, à l'oral, en t'adressant à la classe. Demande ensuite à un assistant de le ramener autour de 600 mots, ce qui fait environ 4 minutes à un débit posé, sans changer le vocabulaire du programme. Aucun nom d'élève ni copie d'élève dans le prompt.",
        "Prépare les visuels : un schéma fait main, une photo prise en classe sans élève visible, ou une image générée sans texte. Les légendes, tu les poses toi-même au montage, et tu relis chaque mot affiché.",
        "Enregistre ta voix, dans une pièce calme, en une ou deux prises. Si ton outil propose de nettoyer le son, accepte. Si un outil te propose de te cloner, lis d'abord [ce que le clonage de voix permet vraiment](/blog/cloner-voix-ia-usages).",
        "Monte avec les sous-titres automatiques, puis corrige-les à la main, en commençant par les mots du programme comme « œsophage », « duodénum » ou « suc gastrique ». [Le guide des sous-titres automatiques](/blog/sous-titres-automatiques-ia-video) détaille les réglages.",
        "Ajoute une question de pause au milieu (« avant de continuer, où penses-tu que l'amidon commence à être digéré ? ») et une seule question à la fin, à rapporter en classe.",
        "Héberge sur l'ENT ou sur Tubes, le service PeerTube du portail Apps Éducation accessible avec tes identifiants académiques, plutôt que sur une plateforme avec publicité et recommandations.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : coupe la musique de fond. C'est la recommandation « élaguer » de Madame Brame, et c'est ce que les générateurs ajoutent par défaut.",
    },
    {
      type: "h3",
      id: "gemini-notebook-revisions",
      text: "Le résumé vidéo pour les révisions",
    },
    {
      type: "p",
      text: "NotebookLM s'appelle désormais Gemini Notebook, et sa fonction de résumé vidéo transforme les sources d'un notebook (ton cours, tes fiches) en vidéo commentée. D'après [l'aide de Google](" + NOTEBOOK + ") relue le 28 décembre 2026, trois formats existent : Explicatif, Court (environ 60 secondes) et Cinématique. Ce dernier est réservé aux plus de 18 ans et n'existe qu'en anglais. La génération peut prendre plus de 30 minutes, et Google prévient que voix et visuels peuvent contenir des erreurs.",
    },
    {
      type: "screenshot",
      src: `${IMG}-notebooklm.webp`,
      alt: "Page d'aide Google Générer des résumés vidéo dans Gemini Notebook, section Partager un résumé vidéo, avec la mention que le partage public est désactivé pour les comptes Workspace Enterprise et Workspace for Education",
      caption:
        "L'aide Gemini Notebook : le partage public d'un résumé vidéo est désactivé pour les comptes Workspace for Education.",
      source: NOTEBOOK,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "L'usage qui marche à mon avis : la professeure génère un résumé Court à partir de son propre cours, le regarde en entier, corrige ou jette, puis le télécharge pour le déposer dans l'ENT. Avec un compte Workspace for Education, le lien public n'est de toute façon pas disponible. Elle garde la main sur ce que les élèves voient, et les élèves ne manipulent aucun outil, ce qui colle au cadre en 5e.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre erreurs de capsule à éviter",
    },
    {
      type: "h3",
      id: "erreur-cours-filme",
      text: "Filmer l'heure de cours entière",
    },
    {
      type: "p",
      text: "Symptôme : la capsule fait 25 minutes, les statistiques de l'ENT montrent que presque personne ne dépasse le premier tiers.",
    },
    {
      type: "p",
      text: "Fix concret : un objectif par capsule, 6 minutes maximum. Un chapitre devient trois ou quatre capsules, chacune avec son titre et sa question de fin.",
    },
    {
      type: "h3",
      id: "erreur-resume-non-verifie",
      text: "Diffuser un résumé vidéo sans l'avoir regardé",
    },
    {
      type: "p",
      text: "Symptôme : un élève revient en classe avec une erreur que tu n'as jamais dite, et elle vient de la vidéo de révision.",
    },
    {
      type: "p",
      text: "Fix concret : tu regardes chaque vidéo générée jusqu'au bout avant de la publier, comme tu relirais un manuel. Un passage faux, tu régénères ou tu supprimes.",
    },
    {
      type: "h3",
      id: "erreur-photo-classe",
      text: "Animer la photo de classe pour la fin d'année",
    },
    {
      type: "p",
      text: "Symptôme : l'idée est sympathique, les parents ont signé une autorisation pour une photo, et la vidéo circule ensuite sur un groupe de messagerie.",
    },
    {
      type: "p",
      text: "Fix concret : pas d'IA sur les visages ni sur les voix d'élèves. Si tu veux un souvenir animé, anime un dessin fait par la classe, sans personne reconnaissable.",
    },
    {
      type: "h3",
      id: "erreur-texte-genere",
      text: "Laisser l'outil écrire les légendes du schéma",
    },
    {
      type: "p",
      text: "Symptôme : sur l'image générée, l'estomac est bien placé, mais la légende dit « estomak » ou pointe sur le foie.",
    },
    {
      type: "p",
      text: "Fix concret : génère des images sans texte (« no text, no labels » dans le prompt), puis pose les légendes toi-même dans ton logiciel de montage ou de diaporama. Pour la voix, [le guide de la voix off IA](/blog/voix-off-ia-guide) t'aide si tu dois vraiment passer par une voix de synthèse.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Prends la notion que tes élèves ratent le plus souvent et fais-en une seule capsule de 4 minutes : objectif écrit, script à ta voix, un schéma, sous-titres corrigés, une question de pause, zéro musique. Dépose-la dans l'ENT et regarde combien d'élèves la terminent. C'est ton point de départ pour décider si le reste du chapitre mérite le même traitement.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre les bases de la vidéo IA, sans y passer tes soirées",
      text: "Dans ma formation IA gratuite, on voit les outils d'image, de voix et de montage qui servent vraiment, avec des méthodes simples à reprendre pour tes propres vidéos.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 28 décembre 2026 l'article de Cynthia Brame sur PubMed Central, la page Éduscol sur les intelligences artificielles en éducation (mise à jour en décembre 2026), la page de l'académie de Paris sur les autorisations d'image et de voix (mise à jour en janvier 2026) et l'aide Google sur les résumés vidéo de Gemini Notebook. Les captures ont été prises le même jour, bandeau cookies refusé.",
        "La page education.gouv.fr du cadre d'usage a bloqué l'outil de capture : les règles par niveau sont reprises de la page Éduscol, qui en est la présentation officielle. La professeure de SVT de Clermont-Ferrand est un exemple construit. Je ne suis pas juriste : pour un cas précis, demande au délégué à la protection des données de ton académie.",
      ],
      teste: [
        "Lecture des pages officielles et des recommandations de l'article de recherche",
        "Calcul de la longueur d'un script de 4 minutes",
      ],
      nonTeste: [
        "Génération d'un résumé vidéo dans Gemini Notebook pour cet article",
        "Mise en ligne sur Tubes ou sur un ENT",
      ],
      sources: [
        { label: "Cynthia Brame, Effective Educational Videos, CBE Life Sciences Education (2016)", href: BRAME },
        { label: "Éduscol, les intelligences artificielles et leurs usages en éducation (12/2026)", href: EDUSCOL_IA },
        { label: "Ministère de l'Éducation nationale, cadre d'usage de l'IA en éducation (14/06/2025)", href: CADRE },
        { label: "Académie de Paris, diffuser l'image ou la voix d'une personne (01/2026)", href: AC_PARIS },
        { label: "Aide Google, générer des résumés vidéo dans Gemini Notebook", href: NOTEBOOK },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-28 -->
