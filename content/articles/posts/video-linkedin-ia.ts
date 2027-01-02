import type { Article } from "@/lib/types/article";

const CAPTURE = "2027-01-02";
const IMG = "/images/articles/video-linkedin-ia";
const SPECS = "https://www.linkedin.com/help/linkedin/answer/a548372?lang=fr";
const BOUILLIE = "https://www.linkedin.com/help/linkedin/answer/a1481496?lang=fr";
const C2PA = "https://www.linkedin.com/help/linkedin/answer/a6282984?lang=fr";
const FAUX = "https://www.linkedin.com/help/linkedin/answer/a1340752?lang=fr";
const SRT = "https://www.linkedin.com/help/linkedin/answer/93997?lang=fr";
const PUB = "https://www.linkedin.com/help/lms/answer/85306?lang=fr";

const FAQ = [
  {
    question: "Quelle durée pour une vidéo LinkedIn ?",
    answer:
      "LinkedIn accepte de 3 secondes à 15 minutes pour une vidéo publiée depuis un ordinateur (2 secondes depuis l'appli), d'après sa page d'aide relue le 2 janvier 2027. Pour une publicité, LinkedIn recommande 15 à 30 secondes. En organique, je viserais 45 à 90 secondes pour une explication et moins de 60 secondes pour une démonstration : une idée, une preuve, et on s'arrête.",
  },
  {
    question: "Quel format d'image choisir pour LinkedIn ?",
    answer:
      "Le vertical 4:5 (1080 x 1350) prend plus de place dans le fil sur mobile sans être aussi étroit que le 9:16. LinkedIn accepte des proportions de 1:2.4 à 2.4:1 en organique. Pour la publicité, sa page de spécifications marque le 4:5 comme proportion recommandée. Garde le texte et le logo loin des bords : LinkedIn demande de respecter des zones de sécurité.",
  },
  {
    question: "Est-ce que LinkedIn pénalise les vidéos faites avec l'IA ?",
    answer:
      "LinkedIn dit juger la valeur plutôt que la méthode de création. Sa page sur le contenu créé avec l'IA accepte le contenu assisté par IA quand il reflète la perspective d'une personne réelle, et précise que le contenu générique ou répétitif a moins de chances d'être largement diffusé. Les membres peuvent aussi marquer un post comme « bouillie d'IA ».",
  },
  {
    question: "Faut-il signaler qu'une vidéo LinkedIn utilise l'IA ?",
    answer:
      "LinkedIn le recommande quand le contexte ne le laisse pas deviner. Et sa politique sur le contenu faux ou trompeur demande d'indiquer clairement qu'un média est modifié quand il déforme des événements réels. Si ta vidéo porte une certification C2PA, LinkedIn affiche une petite icône « cr » que tout le monde peut ouvrir pour voir l'outil utilisé.",
  },
  {
    question: "Comment ajouter des sous-titres à une vidéo LinkedIn ?",
    answer:
      "Sur ordinateur, au moment de partager la vidéo, clique sur Modifier dans l'aperçu puis sur Sélectionner une légende pour joindre un fichier SRT. C'est la méthode décrite dans l'aide LinkedIn. Tu peux générer le SRT avec un outil de transcription IA, mais relis les noms propres et les chiffres avant de l'envoyer.",
  },
  {
    question: "Un avatar IA peut-il remplacer le dirigeant dans les vidéos LinkedIn ?",
    answer:
      "Techniquement oui, mais sur LinkedIn c'est un mauvais calcul à mon avis. Les gens suivent une personne et son point de vue. Un avatar qui lit un texte générique coche toutes les cases de ce que LinkedIn appelle la bouillie d'IA. Garde l'avatar pour des formats utilitaires (tutoriel produit, version traduite) et dis-le clairement dans le post.",
  },
];

export const videoLinkedinIa: Article = {
  title: "Vidéo LinkedIn avec l'IA : les formats qui marchent en B2B",
  slug: "video-linkedin-ia",
  description:
    "Vidéo LinkedIn et IA en B2B : 5 formats qui tiennent, réglages vérifiés (durée, 4:5, SRT), ce que LinkedIn appelle bouillie d'IA et quand signaler.",
  excerpt:
    "Sur LinkedIn, l'IA doit rester en coulisses : elle découpe, sous-titre, recadre et complète, mais la personne et son avis restent à l'image. Voici les cinq formats B2B qui tiennent, avec les réglages relus sur l'aide LinkedIn.",
  category: "business-creatif",
  tags: ["LinkedIn", "vidéo B2B", "vidéo IA", "sous-titres", "réseaux sociaux"],
  date: "2027-01-02",
  updatedAt: "2027-01-02",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-linkedin-ia.webp",
  imageAlt:
    "Dans un cabinet d'expertise comptable aménagé sous les poutres d'un vieil immeuble, une associée aux cheveux gris courts parle face à un téléphone posé sur un petit trépied, entre des classeurs colorés, pendant qu'un collègue tient un réflecteur près de la fenêtre en fin d'après-midi d'hiver",
  keywords: [
    "vidéo linkedin ia",
    "vidéo linkedin b2b",
    "format vidéo linkedin",
    "sous-titres vidéo linkedin",
    "bouillie d'ia linkedin",
  ],
  relatedSlugs: ["video-ia-pour-entreprise", "sous-titres-automatiques-ia-video", "decouper-video-longue-shorts-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Sur LinkedIn, une vidéo B2B tient quand on y voit une vraie personne qui sait de quoi elle parle.** L'IA peut t'aider à la produire en une heure au lieu d'une journée. Elle ne peut pas parler à ta place sans que ça se voie, et LinkedIn a désormais un bouton pour le signaler.",
    },
    {
      type: "p",
      text: "Dans cet article, tu trouveras les cinq formats que je conseillerais à une PME ou à un indépendant, la répartition du travail entre toi et l'IA pour chacun, les réglages relus le 2 janvier 2027 sur l'aide officielle de LinkedIn (durée, proportions, sous-titres) et ce qu'il faut signaler. Fil rouge : un cabinet d'expertise comptable de quatre associés à Nantes, un exemple construit pour l'article.",
    },
    {
      type: "p",
      text: "L'IA peut fabriquer tout ce qui entoure la personne (le découpage, les sous-titres, le recadrage, les plans d'illustration). Le point de vue, jamais. Si tu cherches la stratégie vidéo globale d'une entreprise, [le guide de la vidéo IA pour les entreprises](/blog/video-ia-pour-entreprise) la couvre. Ici, on parle d'un seul réseau et de ses règles.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que LinkedIn attend d'une vidéo faite avec l'IA",
    },
    {
      type: "h3",
      id: "bouillie-ia",
      text: "La « bouillie d'IA », telle que LinkedIn la définit",
    },
    {
      type: "p",
      text: "La page de bonnes pratiques de LinkedIn sur le contenu créé avec l'IA, mise à jour il y a deux mois d'après l'aide elle-même, nomme ce qu'elle ne veut pas voir : la « bouillie d'IA », des contenus produits à la chaîne, soignés en surface, sans point de vue clair ni substance. La même page précise que le contenu assisté par IA est accepté quand il reflète l'expérience d'une personne réelle, et que le contenu générique a moins de chances d'être largement diffusé.",
    },
    {
      type: "screenshot",
      src: `${IMG}-bouillie.webp`,
      alt: "Page d'aide LinkedIn en français intitulée Bonnes pratiques pour le contenu créé à l'aide de l'intelligence artificielle, avec la définition de la bouillie d'IA et quatre bonnes pratiques : suivre les politiques de la communauté, vérifier et approuver le contenu, respecter les droits d'autrui, indiquer l'usage de l'IA",
      caption:
        "Aide LinkedIn, page « Bonnes pratiques pour le contenu créé à l'aide de l'intelligence artificielle », capturée le 2 janvier 2027, bandeau de cookies refusé.",
      source: BOUILLIE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Un membre peut aussi ouvrir le menu d'un post et choisir « On dirait de la bouillie d'IA ». Si assez de gens le font, tu vois un message dans tes statistiques. LinkedIn écrit que ce message ne veut pas dire que le post est supprimé. Pour une page d'entreprise qui publie toutes les semaines, je le prendrais quand même comme un signal à ne pas recevoir deux fois.",
    },
    {
      type: "h3",
      id: "ia-en-coulisses",
      text: "Où l'IA fait gagner du temps sans prendre la parole",
    },
    {
      type: "p",
      text: "Pour le cabinet de Nantes, une vidéo de 60 secondes demande un tournage de 10 minutes au téléphone. Tout le reste peut passer par l'IA : transcrire et sous-titrer, couper les hésitations, recadrer en 4:5, générer deux plans d'illustration (une pile de factures, une horloge de bureau), proposer trois accroches pour le texte du post. Ce qui reste humain : l'exemple client, le chiffre, l'avis tranché de l'associé.",
    },
    {
      type: "p",
      text: "Je range les plans générés dans la même case que dans [le tutoriel sur le B-roll IA](/blog/b-roll-ia) : ambiances et objets banals, oui ; le bureau réel, les clients, l'équipe, non. Sur LinkedIn, un faux bureau ou un faux client se repère vite, parce que tes abonnés connaissent souvent ta boîte.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Cinq formats de vidéo LinkedIn B2B et la part de l'IA dans chacun",
    },
    {
      type: "table",
      caption: "Les cinq formats pour le cabinet comptable (exemple construit, durées indicatives)",
      headers: ["Format", "Durée visée", "Ce que fait l'humain", "Ce que fait l'IA"],
      rows: [
        ["Une question client, une réponse face caméra", "45 à 90 s", "La question réelle, la réponse, l'exemple", "Sous-titres, coupe des silences, recadrage 4:5"],
        ["Démonstration d'écran ou d'outil", "30 à 60 s", "Le vrai logiciel, le vrai parcours", "Zoom automatique, voix off relue, sous-titres"],
        ["Étude de cas avec accord du client", "60 à 120 s", "Les chiffres validés, l'accord écrit", "Montage, plans d'illustration génériques"],
        ["Extrait d'un webinaire ou d'un podcast", "30 à 90 s", "Le choix du passage qui tient seul", "Repérage des moments forts, découpage, sous-titres"],
        ["Coulisses ou annonce d'équipe", "20 à 45 s", "Les vraies personnes, avec leur accord", "Musique libre de droits, titrage"],
      ],
    },
    {
      type: "p",
      text: "Le format qui marche le mieux pour un cabinet comme celui-là, à mon avis : la question client. Un associé lit une question reçue la semaine passée (anonymisée), répond en une minute avec un cas chiffré, et le post reprend la réponse en quatre lignes. Dix minutes de tournage par semaine, et personne ne peut confondre ça avec de la bouillie d'IA.",
    },
    {
      type: "ol",
      items: [
        "Note la question et la réponse en trois points sur un papier. Pas de script lu : une réponse lue au prompteur se voit, et LinkedIn demande un contenu fidèle au ton de son auteur.",
        "Tourne au téléphone, en vertical, près d'une fenêtre, avec un micro-cravate. Deux prises suffisent. Garde le visage au centre et le haut du cadre libre, parce que l'interface LinkedIn recouvre les bords.",
        "Transcris avec un outil de transcription IA et exporte un fichier SRT. Relis les chiffres, les noms propres et le jargon : un « TVA » transcrit en « t'as vu » ruine la crédibilité d'un expert-comptable.",
        "Coupe les hésitations et les silences, recadre en 4:5 (1080 x 1350). Ajoute au besoin un ou deux plans d'illustration générés, sans texte ni logo.",
        "Publie depuis un ordinateur : clique sur Modifier dans l'aperçu de la vidéo, puis sur Sélectionner une légende pour joindre le SRT.",
        "Écris un texte de post qui résume la réponse en quatre lignes, avec le chiffre clé. L'IA peut proposer des accroches, c'est toi qui choisis et qui réécris.",
        "Si la vidéo contient un plan réaliste généré ou une voix de synthèse, indique-le en une ligne dans le post.",
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-specs.webp`,
      alt: "Page d'aide LinkedIn en français, section Configuration de fichier requise pour les vidéos : taille de 75 Ko à 5 Go, durée de 3 secondes à 15 minutes, résolution de 256 x 144 à 4096 x 2304 pixels, proportions de 1:2.4 à 2.4:1, 10 à 60 images par seconde, puis la section Zones de sécurité d'une vidéo avec un schéma de cadre vertical",
      caption:
        "Aide LinkedIn, page « Dépannage des problèmes liés au partage de vidéo », capturée le 2 janvier 2027 : les limites d'une vidéo organique et la consigne sur les zones de sécurité.",
      source: SPECS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour les sous-titres, [le comparatif des outils de sous-titrage automatique](/blog/sous-titres-automatiques-ia-video) t'aide à choisir celui qui exporte un SRT propre. Sur LinkedIn, un SRT ne porte que du texte : les sous-titres stylés (couleurs, mots qui grossissent) doivent être incrustés au montage. La page de spécifications des publicités le dit noir sur blanc, la mise en forme personnalisée n'y est pas prise en charge.",
    },
    {
      type: "screenshot",
      src: `${IMG}-sous-titres.webp`,
      alt: "Page d'aide LinkedIn en français intitulée Ajouter Sous-titres codés des vidéos sur LinkedIn, avec six étapes numérotées depuis l'expérience de bureau, dont cliquer sur Modifier dans l'aperçu vidéo puis sur Sélectionner une légende pour joindre un fichier SRT",
      caption:
        "La méthode officielle pour joindre un fichier SRT, aide LinkedIn capturée le 2 janvier 2027. La page indique une dernière mise à jour il y a cinq ans : l'interface peut avoir bougé depuis.",
      source: SRT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "> Pro Tip : tourne une fois, publie trois fois. Un webinaire de 40 minutes donne cinq ou six extraits de 60 secondes. [La méthode pour découper une vidéo longue](/blog/decouper-video-longue-shorts-ia) s'applique telle quelle à LinkedIn ; choisis seulement des passages qui se comprennent sans le contexte de la question d'avant.",
    },
    {
      type: "h3",
      id: "video-sponsorisee",
      text: "Et si tu sponsorises la vidéo",
    },
    {
      type: "p",
      text: "Les règles changent un peu dès que tu paies. La page de spécifications des publicités vidéo, relue le 2 janvier 2027, accepte de 3 secondes à 30 minutes mais recommande 15 à 30 secondes pour profiter de tous les emplacements. Elle exige du MP4, un fichier de 75 Ko à 500 Mo et moins de 30 images par seconde. Une vidéo organique tournée en 60 images par seconde devra donc être réexportée avant d'être sponsorisée.",
    },
    {
      type: "screenshot",
      src: `${IMG}-pub-duree.webp`,
      alt: "Tableau de l'aide LinkedIn Marketing Solutions sur les publicités vidéo : longueur de 3 secondes à 30 minutes avec une recommandation de 15 à 30 secondes, fichier de 75 Ko à 500 Mo, format MP4, codec H.264 ou VP8, moins de 30 images par seconde, sous-titres au format SRT sans mise en forme",
      caption:
        "Aide LinkedIn Marketing Solutions, page « Spécifications pour les publicités Video Ads », capturée le 2 janvier 2027.",
      source: PUB,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "signaler-ia",
      text: "Signaler l'IA sur LinkedIn : ce que disent les règles",
    },
    {
      type: "p",
      text: "La page de bonnes pratiques de LinkedIn recommande d'indiquer l'usage de l'IA quand le contexte ne le laisse pas deviner. [La politique sur le contenu faux ou trompeur](" + FAUX + ") va plus loin : LinkedIn supprime un média manipulé qui déforme des événements réels sans mention claire, sauf parodie évidente. Une fausse interview de client générée en entier tombe dedans.",
    },
    {
      type: "p",
      text: "Reste la provenance. Quand une image ou une vidéo porte une certification C2PA (des métadonnées signées qui disent quel outil l'a produite), LinkedIn affiche une icône « cr » dans le coin. Un clic montre si l'IA a servi, avec quelle application, et qui a signé la certification. LinkedIn précise que tous les contenus générés par IA ne peuvent pas encore être repérés.",
    },
    {
      type: "screenshot",
      src: `${IMG}-c2pa.webp`,
      alt: "Page d'aide LinkedIn sur la certification du contenu montrant l'icône C2PA en forme de bulle avec les lettres cr, puis la liste des métadonnées affichées au clic : déclaration sur le média, application ou appareil utilisé, créé par, émis par, émis le",
      caption:
        "Aide LinkedIn, page « Certification du contenu », capturée le 2 janvier 2027 et recadrée sur l'icône et la liste des métadonnées.",
      source: C2PA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 410,
    },
    {
      type: "p",
      text: "Pour le cabinet, une vidéo où l'associé parle, sous-titrée et recadrée par IA : rien à signaler, ce sont des retouches de production. Un plan d'illustration réaliste généré : une ligne en fin de post suffit. Une voix clonée ou un avatar de l'associé : mention claire en tête du post, à chaque fois.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui font décrocher sur LinkedIn",
    },
    {
      type: "h3",
      id: "erreur-avatar",
      text: "Remplacer le dirigeant par son avatar",
    },
    {
      type: "p",
      text: "Symptôme : la page publie trois vidéos par semaine avec un avatar parfait qui lit des conseils génériques, et les commentaires disparaissent au bout d'un mois.",
    },
    {
      type: "p",
      text: "Fix concret : une vidéo par semaine tournée par une vraie personne vaut mieux que trois avatars. Réserve l'avatar aux formats utilitaires (tutoriel d'un logiciel, version anglaise d'une vidéo déjà tournée) et lis [le guide des avatars IA](/blog/avatars-ia-ugc-presentateur-virtuel) avant de t'y mettre.",
    },
    {
      type: "h3",
      id: "erreur-format",
      text: "Publier le 16:9 du webinaire tel quel",
    },
    {
      type: "p",
      text: "Symptôme : sur mobile, la vidéo occupe un tiers de l'écran et les sous-titres sont illisibles.",
    },
    {
      type: "p",
      text: "Fix concret : recadre en 4:5 sur le visage de la personne qui parle, remonte les sous-titres au-dessus du bas du cadre et garde les logos loin des bords.",
    },
    {
      type: "h3",
      id: "erreur-srt",
      text: "Envoyer un SRT sans le relire",
    },
    {
      type: "p",
      text: "Symptôme : le sous-titre écrit « la liasse fiscale » en « la lias fiscal », et c'est ce qu'on retient du post.",
    },
    {
      type: "p",
      text: "Fix concret : relis le SRT en entier, surtout les chiffres, les sigles et les noms. Cinq minutes de relecture pour une vidéo de 60 secondes.",
    },
    {
      type: "h3",
      id: "erreur-faux-client",
      text: "Illustrer une étude de cas avec un client généré",
    },
    {
      type: "p",
      text: "Symptôme : le post raconte la réussite d'un vrai client, illustré par un visage généré qui sourit devant un faux atelier.",
    },
    {
      type: "p",
      text: "Fix concret : filme le vrai client avec son accord écrit, ou montre un document, un lieu, un objet réel. Si tu n'as rien de réel à montrer, raconte le cas face caméra : c'est déjà une preuve.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Ta première vidéo LinkedIn cette semaine",
    },
    {
      type: "p",
      text: "Prends la dernière question qu'un client t'a posée par mail. Réponds-y face au téléphone en une minute, sans script. Passe la prise dans un outil de transcription, relis le SRT, recadre en 4:5 et publie depuis un ordinateur avec les sous-titres joints. Répète la semaine suivante avec une autre question. Au bout de quatre semaines, tu sauras lequel de tes sujets fait réagir ton réseau. Pour préparer le texte des posts qui accompagnent les vidéos, [la méthode du calendrier de contenu](/blog/calendrier-contenu-ia) t'aide à tenir le rythme.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Produire tes vidéos avec l'IA sans perdre ta voix",
      text: "Dans ma formation IA gratuite, on voit comment découper, sous-titrer et illustrer une vidéo avec l'IA en gardant la personne au centre.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 2 janvier 2027 six pages de l'aide officielle de LinkedIn : le dépannage du partage de vidéo (limites techniques), les bonnes pratiques pour le contenu créé avec l'IA, la certification du contenu C2PA, le contenu faux ou trompeur, l'ajout de sous-titres et les spécifications des publicités vidéo. Les captures ont été prises le même jour, bandeau de cookies refusé.",
        "Le cabinet d'expertise comptable de Nantes, ses formats et ses durées sont un exemple construit. Les durées visées dans le tableau sont des repères de travail, pas des mesures de performance : LinkedIn ne publie pas de durée idéale pour la vidéo organique.",
      ],
      teste: [
        "Lecture des six pages d'aide LinkedIn citées",
        "Vérification des limites techniques et des spécifications publicitaires affichées",
      ],
      nonTeste: [
        "Publication réelle d'une vidéo avec fichier SRT sur un compte LinkedIn",
        "Mesure de la portée d'une vidéo signalée comme bouillie d'IA",
      ],
      sources: [
        { label: "Aide LinkedIn, Dépannage des problèmes liés au partage de vidéo (02/01/2027)", href: SPECS },
        { label: "Aide LinkedIn, Bonnes pratiques pour le contenu créé à l'aide de l'IA (02/01/2027)", href: BOUILLIE },
        { label: "Aide LinkedIn, Certification du contenu (02/01/2027)", href: C2PA },
        { label: "Aide LinkedIn, Contenu faux ou trompeur (02/01/2027)", href: FAUX },
        { label: "Aide LinkedIn, Ajouter des sous-titres codés (02/01/2027)", href: SRT },
        { label: "Aide LinkedIn Marketing Solutions, Spécifications des publicités vidéo (02/01/2027)", href: PUB },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2027-01-02 -->
