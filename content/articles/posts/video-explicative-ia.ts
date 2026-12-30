import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-30";
const IMG = "/images/articles/video-explicative-ia";
const ELEVEN = "https://elevenlabs.io/pricing";
const G_VIDEO = "https://developers.google.com/search/docs/appearance/video?hl=fr";
const G_WATCH = "https://developers.google.com/search/docs/appearance/video?hl=fr#watch-page";
const G_SCHEMA = "https://developers.google.com/search/docs/appearance/structured-data/video?hl=fr";
const RUNWAY = "https://runwayml.com/pricing";

const FAQ = [
  {
    question: "Combien de temps doit durer une vidéo explicative ?",
    answer:
      "Pour une PME, vise 60 à 90 secondes. C'est la durée qui permet de répondre à une seule question (comment ça marche, combien ça coûte, à qui ça s'adresse) sans perdre le spectateur. Si ton script dépasse 250 mots, il contient probablement deux vidéos.",
  },
  {
    question: "Quelle IA utiliser pour la voix off d'une vidéo explicative ?",
    answer:
      "Un outil de synthèse vocale comme ElevenLabs fait très bien le travail en français. Le 30 décembre 2026, sa page tarifs indique 1 crédit par caractère sur le site, 10 000 crédits en gratuit et 30 000 crédits sur l'offre Starter à 6 dollars par mois. La licence commerciale n'apparaît qu'à partir de Starter : pour la vidéo d'une entreprise, l'offre gratuite ne suffit pas.",
  },
  {
    question: "Peut-on générer toute la vidéo explicative avec l'IA ?",
    answer:
      "Les décors, les ambiances et les plans illustratifs, oui. Le texte à l'écran, le logo, les chiffres et l'interface de ton produit, non : les générateurs déforment encore les lettres et inventent des écrans qui n'existent pas. Ces éléments se posent au montage ou se capturent à l'écran, sur ton vrai produit.",
  },
  {
    question: "Combien coûte une vidéo explicative faite avec l'IA ?",
    answer:
      "Côté abonnements, compte quelques dizaines d'euros : environ 6 dollars de voix off chez ElevenLabs et environ 36 dollars de génération vidéo pour une douzaine de plans, avec les prix relevés fin décembre 2026. Le gros du budget reste ton temps : écrire, valider, monter. Sur une première vidéo, prévois au moins deux jours.",
  },
  {
    question: "Où mettre sa vidéo explicative sur son site ?",
    answer:
      "Sur la page où le client se pose la question, en haut, visible sans cliquer. Si tu veux aussi qu'elle apparaisse dans les résultats vidéo de Google, crée une page dédiée à la vidéo : Google précise qu'une page produit avec une vidéo d'accompagnement n'est pas une page de lecture. Tu peux mettre la même vidéo aux deux endroits.",
  },
  {
    question: "Faut-il un storyboard pour une vidéo explicative de 90 secondes ?",
    answer:
      "Oui, même griffonné. Une ligne par plan avec la phrase de voix off, l'image et le texte à l'écran suffit. Sans ce tableau, tu génères des plans au hasard, tu dépenses des crédits sur des images qui ne collent pas au texte et tu découvres au montage qu'il manque la moitié des transitions.",
  },
];

export const videoExplicativeIa: Article = {
  title: "Vidéo explicative IA : la méthode complète pour une PME",
  slug: "video-explicative-ia",
  description:
    "Script, voix off, visuels, diffusion : la méthode pour produire une vidéo explicative IA de 90 secondes en PME, avec un budget chiffré à fin 2026.",
  excerpt:
    "Une vidéo explicative répond à une seule question en 90 secondes. L'IA fait la voix et les décors, toi tu gardes le texte, le produit et les chiffres. Méthode, budget et diffusion, vérifiés le 30 décembre 2026.",
  category: "ia-video",
  tags: ["vidéo explicative", "explainer", "voix off IA", "PME", "vidéo d'entreprise"],
  date: "2026-12-30",
  updatedAt: "2026-12-30",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-explicative-ia.webp",
  imageAlt:
    "Dans la véranda d'une longère par un matin de pluie, un technicien barbu en polaire marine explique son ordinateur portable ouvert à un couple de retraités penchés sur la table en bois, des croquis de storyboard étalés devant eux et des panneaux solaires visibles sur le toit d'une grange derrière les vitres",
  keywords: [
    "vidéo explicative ia",
    "explainer vidéo ia",
    "créer une vidéo explicative",
    "vidéo explicative entreprise",
    "voix off ia vidéo",
  ],
  relatedSlugs: ["video-ia-pour-entreprise", "voix-off-ia-guide", "motion-design-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Ton client ne lit pas la page « Comment ça marche ». Il la fait défiler, puis il t'appelle pour poser la question à laquelle elle répondait.** Une vidéo explicative de 90 secondes règle ce problème mieux qu'un texte, et depuis que la voix off et les décors se génèrent, une PME peut la produire sans agence.",
    },
    {
      type: "p",
      text: "Je te donne ici la méthode que j'appliquerais du premier mot à la mise en ligne : le script, la voix, les visuels, le montage, puis l'endroit où poser la vidéo pour qu'elle serve vraiment. Avec un budget chiffré à partir des tarifs relevés le 30 décembre 2026. Fil rouge : une PME de douze personnes qui installe des panneaux solaires près de Nantes, un exemple construit pour l'article.",
    },
    {
      type: "p",
      text: "Mon parti : l'IA fabrique la voix et les images d'ambiance, elle n'écrit jamais ce qui apparaît à l'écran. Si tu cherches plutôt le panorama de la vidéo IA en entreprise (formats, budgets, équipe), [le guide de la vidéo IA pour entreprise](/blog/video-ia-pour-entreprise) le couvre. Ici, on fabrique un seul format, de bout en bout.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Une vidéo explicative répond à une seule question",
    },
    {
      type: "h3",
      id: "une-question",
      text: "La question d'abord, le script ensuite",
    },
    {
      type: "p",
      text: "Avant d'ouvrir un outil, écris la question à laquelle la vidéo répond. Pour notre installateur, c'est « comment se passe une installation, du premier appel au premier kilowattheure ? ». Une autre vidéo pourrait répondre à « combien je vais économiser ? », mais pas la même.",
    },
    {
      type: "p",
      text: "**Une question, une action à la fin.** Dès que tu ajoutes les aides de l'État, la garantie et l'histoire de l'entreprise, tu passes à trois minutes et plus personne ne regarde jusqu'au bout. Garde le reste pour d'autres vidéos ou pour la page.",
    },
    {
      type: "p",
      text: "Côté durée, 60 à 90 secondes suffisent. Une voix off posée lit en gros deux mots et demi par seconde : un script de 90 secondes tient donc autour de 200 à 230 mots. Ne me crois pas sur parole, lis ton texte à voix haute avec un chronomètre, c'est le seul test qui compte.",
    },
    {
      type: "h3",
      id: "ce-que-fait-ia",
      text: "Ce que l'IA fait bien dans ce format, et ce qu'elle rate",
    },
    {
      type: "p",
      text: "Elle est très bonne pour la voix off, les décors, les ambiances (un toit sous la pluie, un compteur qui tourne, une maison au lever du soleil) et les sous-titres. Elle peut aussi t'aider à resserrer un script trop long.",
    },
    {
      type: "p",
      text: "Elle rate encore tout ce qui doit être exact. Un générateur vidéo à qui tu demandes « 3 kWc » écrira peut-être « 3 kWe » au deuxième plan. Il ne connaît pas l'écran de ton appli de suivi, alors il en invente un. Et ton logo sortira avec une lettre de travers. Le texte, les chiffres, le logo et le produit se posent au montage, ou se filment pour de vrai. [L'article sur le motion design avec l'IA](/blog/motion-design-ia) montre comment animer ces éléments proprement en calques.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Script, voix, visuels : la méthode en 7 étapes",
    },
    {
      type: "p",
      text: "Chaque ligne du storyboard de l'installateur est un plan, et la dernière colonne dit d'où vient l'image. Sans ce tableau, tu génères au hasard et tu paies pour des plans qui ne servent pas.",
    },
    {
      type: "table",
      caption: "Storyboard de la vidéo explicative de l'installateur solaire (exemple construit, 6 plans sur 12)",
      headers: ["Temps", "Voix off", "Image", "Texte à l'écran", "Source de l'image"],
      rows: [
        ["0-8 s", "Tu veux produire ton électricité, mais tu ne sais pas par où commencer ?", "Maison de campagne au petit matin, toit nu", "Aucun", "Générée"],
        ["8-20 s", "Tout part d'une visite : on regarde ton toit, ton compteur et tes factures.", "Technicien qui mesure un toit depuis le jardin", "« Étape 1 : la visite »", "Filmée chez un vrai client"],
        ["20-35 s", "Tu reçois un devis avec la production estimée, mois par mois.", "Devis réel flouté, graphique de production", "« Étape 2 : le devis »", "Capture du vrai document"],
        ["35-55 s", "L'installation prend en général une journée.", "Pose de panneaux en accéléré", "« Étape 3 : la pose »", "Filmée"],
        ["55-75 s", "Tu suis ta production sur ton téléphone.", "Écran de l'appli de suivi", "« Étape 4 : le suivi »", "Capture d'écran de la vraie appli"],
        ["75-90 s", "Demande ta visite : on te rappelle sous 48 heures.", "Maison au coucher du soleil, toit équipé", "Logo + numéro", "Générée + logo posé au montage"],
      ],
    },
    {
      type: "p",
      text: "Tu remarques que la moitié des plans ne sont pas générés. C'est voulu : à mon avis, un client qui reconnaît un vrai technicien et un vrai devis fait plus confiance qu'à une maison parfaite sortie d'un modèle. Les durées et le délai de rappel sont ceux de l'exemple, mets les tiens.",
    },
    {
      type: "ol",
      items: [
        "Écris la question et l'action finale en deux lignes. Fais-les valider par la personne qui répond au téléphone : c'est elle qui sait ce que les clients demandent vraiment.",
        "Écris le script en phrases courtes, à voix haute. Vise 200 à 230 mots, chronomètre en main. Tu peux demander à une IA de couper ce qui dépasse, mais garde tes mots à toi : un script réécrit par un modèle sonne comme toutes les autres vidéos.",
        "Fais le storyboard ligne par ligne, avec la colonne « source de l'image ». Tout ce qui est produit, chiffre ou personne réelle passe en « filmé » ou « capture ».",
        "Génère la voix off. Une prise par phrase plutôt qu'une prise du texte entier : tu corriges une phrase ratée sans tout relancer. Écris les chiffres en toutes lettres (« trois kilowatts-crête ») pour éviter les lectures bizarres. [Le guide de la voix off IA](/blog/voix-off-ia-guide) détaille le choix de voix et le réglage du volume.",
        "Génère les plans d'ambiance, sans texte dans l'image. Compte large : sur un plan de 5 secondes, il faut souvent trois ou quatre essais avant d'en garder un.",
        "Monte en calant les images sur la voix, pas l'inverse. Pose les textes, les chiffres et le logo dans ton logiciel de montage, puis ajoute les sous-titres pour ceux qui regardent sans le son.",
        "Fais regarder la vidéo à quelqu'un qui ne connaît pas l'entreprise, puis demande-lui de répondre à la question de départ. S'il n'y arrive pas, reprends le script avant de toucher aux images.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : génère la voix off avant les images. Une fois la voix calée, tu connais la durée exacte de chaque plan, et tu ne génères plus de plans de 10 secondes pour en garder 4.",
    },
    {
      type: "h3",
      id: "budget",
      text: "Le budget réel, ligne par ligne",
    },
    {
      type: "p",
      text: "Pour la voix, [la page tarifs d'ElevenLabs](" + ELEVEN + "), consultée le 30 décembre 2026, indique que la synthèse vocale coûte 1 crédit par caractère sur le site. Un script de 220 mots fait environ 1 300 à 1 500 caractères, espaces compris. L'offre gratuite (10 000 crédits) suffirait techniquement, mais elle ne mentionne pas de licence commerciale : celle-ci apparaît sur l'offre Starter, à 6 dollars par mois pour 30 000 crédits. Pour la vidéo d'une entreprise, c'est Starter au minimum.",
    },
    {
      type: "screenshot",
      src: `${IMG}-elevenlabs-tarifs.webp`,
      alt: "Page tarifs d'ElevenLabs avec les offres Free à 0 dollar, Starter à 1 dollar le premier mois puis 6 dollars par mois, Creator à 11 dollars le premier mois puis 22 dollars et Pro à 99 dollars, et la mention Commercial License dans la colonne Starter",
      caption:
        "La page tarifs d'ElevenLabs le 30 décembre 2026 : la licence commerciale figure dans la colonne Starter, pas dans l'offre gratuite. L'offre à 1 dollar le premier mois est annoncée jusqu'au 12 janvier.",
      source: ELEVEN,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Avec 30 000 crédits, tu peux relancer ta voix off une vingtaine de fois en entier. Largement de quoi tester plusieurs voix et refaire les phrases ratées.",
    },
    {
      type: "p",
      text: "Pour les images, prenons six plans générés de 5 secondes, avec quatre essais par plan : 120 secondes de génération. Au tarif que j'avais relevé le 24 décembre pour [l'article sur le prix d'une vidéo IA](/blog/combien-facturer-video-ia), environ 0,15 dollar la seconde chez [Runway](" + RUNWAY + ") en offre Pro annuelle, ça fait autour de 18 dollars. Double la mise si tu veux douze plans générés au lieu de six. Le total machine tourne donc entre 25 et 45 dollars.",
    },
    {
      type: "p",
      text: "**Ton temps reste le poste le plus cher.** Écrire et faire valider le script, filmer les trois plans réels, monter, corriger : sur une première vidéo, je compterais deux jours pleins. La deuxième va plus vite, parce que le storyboard et la voix sont déjà réglés.",
    },
    {
      type: "h2",
      id: "diffusion",
      text: "Où poser la vidéo pour qu'elle serve",
    },
    {
      type: "p",
      text: "Pour l'installateur, la vidéo va en haut de la page « Notre accompagnement », lecteur visible sans cliquer : c'est là que le client se demande comment ça se passe. Mets aussi un lien vers elle dans le mail de confirmation de rendez-vous : c'est là que les clients se demandent ce qui va se passer.",
    },
    {
      type: "p",
      text: "Pour qu'elle apparaisse aussi dans les résultats vidéo de Google, [la documentation de Google sur les vidéos](" + G_VIDEO + ") exige que la vidéo soit intégrée à une page de lecture et qu'elle ne soit pas cachée derrière d'autres éléments. Et dans sa section [sur les pages de lecture](" + G_WATCH + "), Google classe explicitement la page produit avec une vidéo d'accompagnement parmi les pages qui n'en sont pas.",
    },
    {
      type: "screenshot",
      src: `${IMG}-page-lecture.webp`,
      alt: "Documentation Google Search Central en français, section Créer une page de lecture dédiée pour chaque vidéo, qui liste les pages de lecture puis les pages qui n'en sont pas, dont l'article de blog qui discute une vidéo intégrée et la page produit avec une vidéo à 360 degrés",
      caption:
        "Google Search Central, documentation Vidéos, capturée le 30 décembre 2026 : une page produit avec une vidéo d'accompagnement n'est pas une page de lecture.",
      source: G_WATCH,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Google donne lui-même la parade : tu peux mettre la même vidéo sur une page dédiée et sur une autre page. Crée donc une page courte, avec la vidéo en haut, un titre et une description propres, et garde la vidéo aussi sur la page de service.",
    },
    {
      type: "p",
      text: "Sur la page dédiée, ajoute le balisage VideoObject. D'après [la page de Google sur les données structurées des vidéos](" + G_SCHEMA + "), trois propriétés sont obligatoires : name, thumbnailUrl et uploadDate. Ajoute aussi description, duration et contentUrl, que Google recommande. Si ton site tourne sur WordPress ou un constructeur de sites, une extension SEO s'en charge souvent, vérifie juste que la miniature est la bonne.",
    },
    {
      type: "screenshot",
      src: `${IMG}-videoobject.webp`,
      alt: "Page Google Search Central intitulée Données structurées des vidéos (VideoObject, Clip, BroadcastEvent), avec le sommaire de la page et l'introduction qui explique que le balisage VideoObject influence la description, la vignette, la date d'importation et la durée affichées",
      caption:
        "La documentation Google sur le balisage VideoObject, capturée le 30 décembre 2026.",
      source: G_SCHEMA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui plombent une vidéo explicative",
    },
    {
      type: "h3",
      id: "erreur-tout-dire",
      text: "Vouloir tout expliquer",
    },
    {
      type: "p",
      text: "Symptôme : la vidéo fait trois minutes, parle des aides, de la garantie et de l'histoire du fondateur, et les gens décrochent avant la fin.",
    },
    {
      type: "p",
      text: "Fix concret : une question par vidéo. Si tu as cinq questions, fais cinq vidéos de 60 secondes. Tu pourras les réutiliser une par une sur les pages concernées.",
    },
    {
      type: "h3",
      id: "erreur-texte-genere",
      text: "Laisser le générateur écrire le texte à l'écran",
    },
    {
      type: "p",
      text: "Symptôme : le prix est faux au troisième plan, ou ton nom d'entreprise a perdu une lettre. Le client le voit, et toute la vidéo perd en crédibilité.",
    },
    {
      type: "p",
      text: "Fix concret : aucune lettre dans les prompts d'image. Les textes, les chiffres et le logo se posent au montage, et les écrans de ton produit se capturent pour de vrai. Pour les sous-titres, [l'article sur les sous-titres automatiques](/blog/sous-titres-automatiques-ia-video) explique comment les relire vite.",
    },
    {
      type: "h3",
      id: "erreur-licence",
      text: "Utiliser une voix sans licence commerciale",
    },
    {
      type: "p",
      text: "Symptôme : la vidéo est en ligne sur le site de l'entreprise, faite avec une offre gratuite qui ne prévoit pas l'usage commercial.",
    },
    {
      type: "p",
      text: "Fix concret : regarde la page tarifs de ton outil avant de générer. Chez ElevenLabs, la licence commerciale apparaît à partir de Starter. Garde une capture de la page et la facture du mois de production dans le dossier du projet.",
    },
    {
      type: "h3",
      id: "erreur-cachee",
      text: "Cacher la vidéo en bas de page ou derrière un bouton",
    },
    {
      type: "p",
      text: "Symptôme : la vidéo existe, mais personne ne la voit, et Google ne la trouve pas.",
    },
    {
      type: "p",
      text: "Fix concret : en haut de la page de service, lecteur visible tout de suite, et une page dédiée pour les résultats vidéo. Google demande que la vidéo ne soit pas cachée derrière d'autres éléments, et c'est aussi la condition pour qu'un client la lance.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Demande à la personne qui décroche le téléphone quelle question revient le plus souvent. Écris la réponse en 220 mots, lis-la avec un chronomètre, et fais le storyboard avec la colonne « source de l'image ». À ce stade, tu n'as pas dépensé un centime, et tu sais déjà si ta vidéo tient debout. Pour la suite, [le tutoriel du script à la vidéo](/blog/script-to-video-ia-tutoriel) détaille la génération plan par plan.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à produire des vidéos IA propres pour ton entreprise",
      text: "Dans ma formation IA gratuite, on voit comment écrire, générer et monter des vidéos qui tiennent la route, sans y passer des semaines.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 30 décembre 2026 la page tarifs d'ElevenLabs, la documentation de Google Search Central sur les vidéos et celle sur les données structurées VideoObject. Les captures ont été prises le même jour, bandeaux de cookies refusés ou fermés. Le tarif de Runway vient de la page tarifs consultée le 24 décembre 2026.",
        "L'installateur solaire, son storyboard, ses délais et ses durées sont un exemple construit. La vitesse de lecture et le nombre de caractères du script sont des ordres de grandeur à vérifier sur ton propre texte. Le temps de production est une estimation, pas une mesure.",
      ],
      teste: [
        "Lecture des pages officielles d'ElevenLabs et de Google Search Central",
        "Calcul du budget à partir des tarifs affichés",
      ],
      nonTeste: [
        "Production complète de la vidéo de l'exemple",
        "Apparition effective d'une vidéo dans les résultats vidéo de Google après balisage",
      ],
      sources: [
        { label: "ElevenLabs, page tarifs (30/12/2026)", href: ELEVEN },
        { label: "Google Search Central, bonnes pratiques pour les vidéos (30/12/2026)", href: G_VIDEO },
        { label: "Google Search Central, données structurées des vidéos (30/12/2026)", href: G_SCHEMA },
        { label: "Runway, page tarifs (24/12/2026)", href: RUNWAY },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-30 -->
