import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-21";
const IMG = "/images/articles/gemini-createurs-guide";
const FORFAITS = "https://gemini.google/fr/subscriptions/";
const IMAGES = "https://gemini.google/fr/overview/image-generation/";
const OMNI = "https://gemini.google/fr/overview/video-generation/";
const MUSIQUE = "https://gemini.google/fr/overview/music-generation/";
const LIMITES = "https://support.google.com/gemini/answer/16275805?hl=fr";
const COMPETENCES = "https://support.google.com/gemini/answer/18560919?hl=fr";
const NB3_BLOG = "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/";
const NOTES = "https://gemini.google/release-notes/";
const LYRIA4 = "https://9to5google.com/2026/12/15/lyria-4-music/";

const FAQ = [
  {
    question: "Gemini peut-il générer des images gratuitement ?",
    answer:
      "Oui. D'après l'aide Google consultée le 21 décembre 2026, la génération d'images avec Nano Banana 3 fait partie des fonctions disponibles sans forfait, comme la musique, Canvas et Deep Research. Les limites sont plus basses que dans les forfaits payants, et Google ne publie pas de nombre d'images par jour.",
  },
  {
    question: "Faut-il payer pour faire des vidéos avec Gemini ?",
    answer:
      "Oui. La génération de vidéo n'est pas cochée pour le compte gratuit dans le tableau de l'aide Gemini. Elle commence avec Google AI Plus, affiché à 4,99 € par mois en France le 21 décembre 2026. Le modèle s'appelle Gemini Omni et il a remplacé Veo dans l'appli.",
  },
  {
    question: "Quelle est la différence entre Gemini et Google Flow pour un créateur ?",
    answer:
      "Gemini est l'appli de conversation : tu y écris tes briefs, tu génères et retouches des images, des vidéos courtes et de la musique. Flow est le studio de Google pensé pour enchaîner des plans et construire une scène. Les forfaits payants donnent des crédits Flow à part : 200 pour Plus, 1 000 pour Pro, 10 000 ou 25 000 pour Ultra.",
  },
  {
    question: "Que deviennent les Gems dans Gemini ?",
    answer:
      "Ils sont convertis en compétences sur les comptes personnels depuis novembre 2026, et en 2027 pour les comptes professionnels et scolaires. Une compétence s'appelle en tapant une barre oblique suivie de son nom, et Gemini peut aussi l'appliquer seul quand elle correspond à ta demande. Tes Gems sont recréés automatiquement.",
  },
  {
    question: "Les créations faites avec Gemini sont-elles marquées comme IA ?",
    answer:
      "Oui. Les images portent un filigrane invisible SynthID et des Content Credentials C2PA, et Google indique que toutes les vidéos et musiques générées dans l'appli portent SynthID. Tu peux d'ailleurs importer un fichier dans Gemini et demander s'il vient de l'IA de Google. Ça ne te dispense pas de déclarer le contenu sur les plateformes.",
  },
  {
    question: "Quel forfait Gemini choisir quand on crée du contenu ?",
    answer:
      "Commence gratuit pour les images, les briefs et la musique. Passe à Plus le mois où tu as un vrai projet vidéo à tester. Pro, à 21,99 € par mois, se justifie si tu génères chaque semaine et que tu veux 10 images par demande, un contexte d'un million de jetons et 1 000 crédits Flow. Ultra vise ceux qui produisent tous les jours.",
  },
];

export const geminiCreateursGuide: Article = {
  title: "Gemini pour les créateurs : au-delà du chat",
  slug: "gemini-createurs-guide",
  description:
    "Gemini pour créer : images Nano Banana 3, vidéo Omni, musique Lyria, compétences pour tes briefs. Ce que fait chaque forfait et un projet complet en 6 étapes.",
  excerpt:
    "Gemini fabrique aujourd'hui des images, des vidéos courtes et de la musique, et garde tes briefs en mémoire. Ce que chaque outil sait faire en décembre 2026, ce qu'il coûte, et un projet de compagnie de théâtre déroulé de bout en bout.",
  category: "workflow-creatif",
  tags: ["Gemini", "Nano Banana 3", "Gemini Omni", "Lyria", "Google AI"],
  date: "2026-12-21",
  updatedAt: "2026-12-21",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/gemini-createurs-guide.webp",
  imageAlt:
    "Une metteuse en scène aux cheveux argentés, en gilet bordeaux, agenouillée sur la scène d'un petit théâtre compare des épreuves d'affiche imprimées posées au sol, pendant que deux comédiens répètent texte en main devant les fauteuils rouges",
  keywords: [
    "gemini créateur",
    "gemini image vidéo",
    "nano banana 3",
    "gemini omni",
    "forfait google ai",
  ],
  relatedSlugs: [
    "gemini-images-personnalisees-donnees-google",
    "google-imagen-nano-banana-photorealisme",
    "video-ia-son-natif",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Si tu ouvres Gemini seulement pour lui poser des questions, tu te sers d'un studio entier comme d'un répondeur.** En décembre 2026, la même appli génère des images avec Nano Banana 3, des vidéos de 10 secondes avec Gemini Omni, des morceaux avec Lyria, et garde tes consignes de brief sous forme de compétences réutilisables.",
    },
    {
      type: "p",
      text: "Tu vas voir ce que chaque brique sait faire, ce qu'elle coûte selon ton forfait, et comment les enchaîner sur un vrai projet : l'affiche, le teaser et le jingle d'une compagnie de théâtre amateur qui annonce sa pièce de mars. C'est un exemple construit, mais chaque fonction citée vient des pages de Google relues le 21 décembre 2026.",
    },
    {
      type: "p",
      text: "Mon avis : Gemini est devenu le meilleur endroit pour **préparer** un projet créatif et sortir des déclinaisons propres. Pour un plan vidéo qui doit tenir à l'écran, un outil spécialisé garde de l'avance.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que Gemini sait fabriquer pour un créateur",
    },
    {
      type: "p",
      text: "Quatre briques comptent pour un créateur, et trois d'entre elles sont gratuites, d'après le tableau des fonctions de [l'aide Gemini sur les limites et forfaits](" + LIMITES + "), consulté le 21 décembre 2026.",
    },
    {
      type: "table",
      caption: "Les briques créatives de Gemini et le forfait minimum (aide Google, 21/12/2026)",
      headers: ["Brique", "Modèle", "Ce que tu en tires", "Forfait minimum"],
      rows: [
        ["Image", "Nano Banana 3", "Génération, retouche par objet, fond transparent, styles @", "Gratuit"],
        ["Vidéo", "Gemini Omni Flash", "Clips de 10 s avec son, jusqu'à 5 photos en entrée, retouche par conversation", "Google AI Plus"],
        ["Musique", "Lyria 3.5", "Morceaux jusqu'à 3 minutes, voix ou instrumental, à partir d'un texte ou d'une photo", "Gratuit"],
        ["Briefs", "Compétences (ex-Gems)", "Consignes enregistrées qu'on rappelle avec /", "Gratuit"],
      ],
    },
    {
      type: "h3",
      id: "nano-banana-3",
      text: "Nano Banana 3 et les styles que tu tagues",
    },
    {
      type: "p",
      text: "Google a sorti Nano Banana 3 dans Gemini le 8 décembre 2026, avec une nouvelle galerie et un éditeur repensé, d'après [le billet de Madame Kate Trono et Monsieur Johnnie Manzari](" + NB3_BLOG + "). Pour un créateur, retiens surtout le **style personnalisé** : tu importes quelques images de référence, ou tu enregistres tes couleurs et tes polices, et tu rappelles ce look avec un tag du type @mamarque dans n'importe quelle demande.",
    },
    {
      type: "screenshot",
      src: `${IMG}-styles.webp`,
      alt: "Haut de la page Gemini consacrée à Nano Banana 3, avec le titre Appliquez le @style de votre choix à n'importe quelle +image, un bouton Essayer Nano Banana 3 et le début d'une image de marguerites floues en style grain",
      caption:
        "La page française de génération d'images de Gemini, consultée le 21 décembre 2026 : le style se rappelle par un tag, comme une personne qu'on mentionne.",
      source: IMAGES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le reste sert surtout à gagner des allers-retours. Tu peux sélectionner un objet précis dans l'image et ne retoucher que lui, sortir un visuel sur fond transparent (stickers, icônes, logos de travail), et générer jusqu'à quatre images par demande, dix avec Pro ou Ultra. La page française ajoute qu'un style peut se créer en important ton site web. Le photoréalisme des modèles image de Google est décortiqué dans [l'article sur Imagen et Nano Banana](/blog/google-imagen-nano-banana-photorealisme) ; ici on parle d'usage.",
    },
    {
      type: "h3",
      id: "gemini-omni",
      text: "Gemini Omni a pris la place de Veo",
    },
    {
      type: "p",
      text: "Gemini Omni est arrivé dans l'appli le 19 mai 2026 pour tous les abonnés Google AI, selon [les notes de version de Gemini](" + NOTES + "). La page de présentation dit clairement qu'il remplace Veo dans l'appli. Le principe change : tu ne lances plus une génération puis une autre, tu discutes avec la vidéo. « Rends la lumière plus froide », « remplace le manteau par une veste en cuir », « que se passe-t-il ensuite ? » pour prolonger la scène.",
    },
    {
      type: "screenshot",
      src: `${IMG}-omni.webp`,
      alt: "Encadré de la page Gemini Omni présentant Gemini Omni 1.1 Flash, modèle qui remplace Veo 3.1, avec quatre points : création de vidéos de 10 secondes, génération audio native, transformation de photos en vidéo jusqu'à 5, édition avec chat multitour",
      caption:
        "La fiche du modèle sur la page française de Gemini Omni, consultée le 21 décembre 2026. Abonnement Google AI requis.",
      source: OMNI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Dix secondes avec le son, c'est court. Assez pour un teaser vertical ou une boucle d'ambiance, trop peu pour raconter une scène en un seul plan. Omni propose aussi un avatar à ton image et avec ta voix, facultatif, que toi seul peux utiliser sauf si tu le partages. Le panorama des modèles vidéo qui génèrent le son, Omni compris, est dans [mon point sur la vidéo IA avec son natif](/blog/video-ia-son-natif).",
    },
    {
      type: "h3",
      id: "lyria-et-competences",
      text: "Lyria pour le son, les compétences pour les briefs",
    },
    {
      type: "p",
      text: "Lyria 3.5 compose dans Gemini des morceaux allant jusqu'à trois minutes, avec voix ou en instrumental, à partir d'un texte ou d'une photo, et chaque titre reçoit une pochette générée par Nano Banana, d'après [la page musique de Gemini](" + MUSIQUE + "). Lyria 4 est sorti le 15 décembre dans Flow Music ; dans l'appli Gemini, il reste limité aux abonnés Ultra pour l'instant, rapporte 9to5Google le même jour.",
    },
    {
      type: "p",
      text: "Les **compétences** sont la brique la moins visible, et sur un projet suivi, celle qui fait gagner le plus de temps. Ce sont des instructions enregistrées que tu appelles en tapant / suivi de leur nom (Google annonce bientôt @). Gemini peut aussi les déclencher seul quand ta demande s'y prête, et tu peux en cumuler plusieurs dans une même discussion. Elles remplacent les Gems depuis novembre 2026 sur les comptes personnels.",
    },
    {
      type: "screenshot",
      src: `${IMG}-competences.webp`,
      alt: "Page de l'aide Gemini intitulée À propos de la conversion des Gems en compétences, expliquant la conversion à partir de novembre 2026 et les trois avantages : accès par une barre oblique, utilisation automatique, compétences cumulables",
      caption:
        "L'aide Gemini sur la conversion des Gems en compétences, consultée le 21 décembre 2026.",
      source: COMPETENCES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Un projet complet avec Gemini en 6 étapes",
    },
    {
      type: "p",
      text: "Le fil rouge : la Compagnie du Lavoir, troupe amateur de Clermont-Ferrand (exemple construit), joue une adaptation de Tchekhov en mars. Il lui faut une affiche, trois déclinaisons pour les réseaux, un teaser vertical et un jingle pour les stories.",
    },
    {
      type: "ol",
      items: [
        "**Écris la compétence de brief une fois pour toutes.** Elle contient le nom de la troupe, le ton, la date, la salle, ce qu'on ne veut jamais voir (pas de masques de théâtre, pas de rideau rouge en cliché) et le format de sortie attendu. Tu la rappelles avec /brief-lavoir à chaque nouvelle demande.",
        "**Crée le style @lavoir.** Importe quatre ou cinq photos de vraies répétitions et la palette du programme papier de l'an dernier. Toutes les images suivantes partent de là, plus besoin de redécrire le grain et les couleurs.",
        "**Génère l'affiche en série.** Demande quatre pistes de composition dans le même message, garde la meilleure, puis retouche par objet : la chaise au premier plan, le titre, la lumière. Vérifie l'orthographe du titre lettre par lettre.",
        "**Décline les formats.** Carré pour Instagram, vertical pour les stories, paysage pour la bannière Facebook. Google annonce un changement de format sans perte de qualité ; contrôle que le titre reste dans le cadre utile.",
        "**Anime l'affiche avec Omni.** Pars de l'image validée et décris un seul mouvement : la lumière qui baisse sur la scène vide, une porte qui grince. Dix secondes, un mouvement, une ambiance sonore. Retouche par la conversation plutôt que de relancer.",
        "**Compose le jingle avec Lyria.** Une ambiance (piano préparé, accordéon lointain, tempo lent), sans voix, une trentaine de secondes. Avant de publier, garde les fichiers sources et note quel outil a produit quoi pour pouvoir le déclarer.",
      ],
    },
    {
      type: "p",
      text: "La compétence de l'étape 1 tient en quelques lignes, et elle t'évite de réécrire le contexte à chaque message. Celle que je donnerais à la troupe :",
    },
    {
      type: "quote",
      text: "Tu prépares les visuels de la Compagnie du Lavoir, troupe amateur de Clermont-Ferrand. Pièce : adaptation de La Mouette, 14 et 15 mars, salle des fêtes de Montferrand. Ton : sobre, chaleureux, un peu mélancolique. Toujours le style @lavoir. Jamais de masques de théâtre ni de rideau rouge. Titre exact : « La Mouette ». Rends trois propositions numérotées et dis en une ligne ce qui les distingue.",
      cite: "Exemple de compétence de brief (construit pour cet article)",
    },
    {
      type: "p",
      text: "Si une partie de tes briefs vient de documents clients, regarde avant tout quels réglages de confidentialité tu as activés : je les détaille dans [l'article sur l'historique Gemini sans entraînement de l'IA](/blog/gemini-historique-sans-entrainement-ia). Et pour l'option qui puise dans tes photos Google, la logique est expliquée dans [Gemini et tes données Google pour personnaliser les images](/blog/gemini-images-personnalisees-donnees-google).",
    },
    {
      type: "p",
      text: "> Pro Tip : démarre une nouvelle discussion par livrable (affiche, teaser, jingle) au lieu d'un fil géant. L'aide Google explique que Gemini relit tout l'historique d'une discussion à chaque réponse, ce qui consomme ton quota plus vite. La compétence et le style @ te suivent d'une discussion à l'autre, le contexte utile ne se perd pas.",
    },
    {
      type: "h2",
      id: "forfaits",
      text: "Quel forfait Google AI pour quel usage",
    },
    {
      type: "p",
      text: "Les prix ci-dessous sont ceux de [la page des abonnements Gemini](" + FORFAITS + ") pour la France le 21 décembre 2026. Google exprime les limites en quotas de calcul, rechargés toutes les cinq heures jusqu'à un plafond hebdomadaire, et précise que la vidéo est en général ce qui coûte le plus. Aucun nombre d'images ou de vidéos par jour n'est publié.",
    },
    {
      type: "screenshot",
      src: `${IMG}-forfaits.webp`,
      alt: "Les quatre forfaits Gemini en France : sans frais à 0 euro, Google AI Plus à 4,99 euros par mois, Google AI Pro à 21,99 euros par mois et Google AI Ultra à partir de 99,99 euros par mois, avec 219,99 euros pour des limites vingt fois plus élevées qu'AI Pro",
      caption:
        "La page des abonnements Gemini pour la France, consultée le 21 décembre 2026. Les prix peuvent changer, vérifie avant de t'abonner.",
      source: FORFAITS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "table",
      caption: "Forfaits Gemini en France et usage créatif conseillé (prix relevés le 21/12/2026)",
      headers: ["Forfait", "Prix", "Limites et extras", "Pour qui"],
      rows: [
        ["Sans frais", "0 €", "Limites standard, contexte de 32 000 jetons, accès limité à Nano Banana Pro dans Flow", "Briefs, images, musique, tests"],
        ["Google AI Plus", "4,99 €/mois", "Limites ×2, vidéo Omni, 200 crédits Flow, contexte de 128 000 jetons", "Un projet vidéo ponctuel"],
        ["Google AI Pro", "21,99 €/mois", "Limites ×4, 10 images par demande, 1 000 crédits Flow, contexte d'un million de jetons, 5 To", "Créateur qui publie chaque semaine"],
        ["Google AI Ultra", "99,99 € ou 219,99 €/mois", "Limites 5 ou 20 fois celles de Pro, 10 000 ou 25 000 crédits Flow, Lyria 4 en avant-première", "Production quotidienne, studio"],
      ],
    },
    {
      type: "p",
      text: "Mon conseil : ne paie pas un mois « au cas où ». Reste gratuit tant que tu travailles l'image et le brief, prends Plus le mois où tu as un teaser à sortir, et passe à Pro seulement si tu bloques sur les limites plusieurs fois par semaine. Les crédits Flow se dépensent uniquement dans Flow, le studio où Google fait enchaîner les plans.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui font perdre du temps (et du quota)",
    },
    {
      type: "h3",
      id: "erreur-teaser-trop-long",
      text: "Vouloir raconter toute la pièce en dix secondes",
    },
    {
      type: "p",
      text: "Symptôme : tu décris trois actions, deux personnages et un changement de décor dans un seul clip Omni, et tu obtiens une bouillie qui accélère. Un clip de dix secondes porte un plan, une seule idée.",
    },
    {
      type: "p",
      text: "Fix concret : un mouvement par clip, et un montage de plusieurs clips si tu veux une histoire. Pour un vrai découpage en plans, Flow ou un monteur restent plus adaptés que le chat.",
    },
    {
      type: "h3",
      id: "erreur-style-flou",
      text: "Créer un style avec des références disparates",
    },
    {
      type: "p",
      text: "Symptôme : ton @style mélange une photo de répétition, un logo vectoriel et une affiche trouvée sur Pinterest. Les images qui en sortent hésitent entre trois esthétiques.",
    },
    {
      type: "p",
      text: "Fix concret : des références qui se ressemblent, toutes à toi, et une palette précise. Un style par usage s'il le faut (@lavoir-affiche, @lavoir-reseaux) plutôt qu'un style fourre-tout. Et n'importe pas d'images dont tu n'as pas les droits pour fabriquer ton style.",
    },
    {
      type: "h3",
      id: "erreur-fil-geant",
      text: "Tout faire dans une seule discussion",
    },
    {
      type: "p",
      text: "Symptôme : après une heure, Gemini répond plus lentement et tu atteins ta limite plus vite que prévu. Les longues discussions coûtent plus de calcul, l'aide Google le dit noir sur blanc.",
    },
    {
      type: "p",
      text: "Fix concret : une discussion par livrable, une compétence pour le contexte, un style pour le look. Tu gardes la cohérence sans traîner tout l'historique.",
    },
    {
      type: "h3",
      id: "erreur-pas-declare",
      text: "Oublier que tout porte un filigrane",
    },
    {
      type: "p",
      text: "Symptôme : tu publies le teaser sans mention, alors que les images portent des métadonnées C2PA que certaines plateformes savent lire et afficher. Si un badge apparaît, ton public l'apprend par la plateforme, et toi tu as l'air d'avoir caché quelque chose.",
    },
    {
      type: "p",
      text: "Fix concret : déclare dès la mise en ligne, en suivant [les règles plateforme par plateforme pour déclarer un contenu IA](/blog/declarer-contenu-ia-plateformes). Pour le jingle, vérifie aussi les conditions d'usage de la musique générée avant de l'utiliser dans une vidéo sponsorisée.",
    },
    {
      type: "h2",
      id: "gemini-ou-specialiste",
      text: "Gemini ou un outil spécialisé ?",
    },
    {
      type: "p",
      text: "Pour le brief, les déclinaisons d'image et les maquettes, Gemini mérite d'être ton premier réflexe : tout est au même endroit, et les styles @ règlent la cohérence qui coûtait des heures. Pour un plan vidéo de fiction qui doit tenir face à un public exigeant, je compare toujours avec un générateur dédié, et pour l'image d'auteur très stylisée, [le duel Midjourney contre Nano Banana](/blog/midjourney-vs-nano-banana) reste d'actualité. Gemini prépare le terrain ; le tri final reste à ton œil.",
    },
    {
      type: "p",
      text: "Cette semaine, fais un seul test : crée une compétence de brief pour ton prochain projet et un style @ avec cinq de tes propres images, puis génère trois visuels. Si le résultat te ressemble dès la deuxième demande, tu sais que Gemini a sa place dans ton workflow.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Passer du chat au projet",
      text: "Dans ma formation IA gratuite, on construit des projets créatifs complets avec l'IA : brief, images, vidéo, son et montage. Gemini y a sa place, à côté des outils spécialisés, et tu verras comment répartir le travail entre eux.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 21 décembre 2026 les pages françaises de Gemini sur les abonnements, la génération d'images, la vidéo et la musique, l'aide Google sur les limites et les forfaits, l'aide sur la conversion des Gems en compétences, les notes de version de Gemini et le billet de Google du 8 décembre 2026 sur Nano Banana 3. Les captures ont été prises le même jour, sans accepter de cookies.",
        "La page française de Gemini Omni présente Omni 1.1 Flash ; la version exacte peut différer selon le pays et le forfait. L'information sur Lyria 4 réservé à Ultra dans l'appli vient de 9to5Google (15 décembre 2026). La Compagnie du Lavoir est un exemple construit, aucun visuel n'a été généré pour elle.",
      ],
      teste: [
        "Lecture des pages officielles et vérification des prix affichés pour la France",
        "Application de la méthode à un exemple construit",
      ],
      nonTeste: [
        "Génération d'images, de vidéos ou de musique dans Gemini pour cet article",
        "Mesure des limites réelles de chaque forfait",
      ],
      sources: [
        { label: "Gemini, abonnements Google AI (France)", href: FORFAITS },
        { label: "Gemini, génération d'images avec Nano Banana 3", href: IMAGES },
        { label: "Gemini, Gemini Omni (génération vidéo)", href: OMNI },
        { label: "Gemini, Lyria (génération de musique)", href: MUSIQUE },
        { label: "Aide Gemini, mises à niveau et limites pour les abonnés Google AI", href: LIMITES },
        { label: "Aide Gemini, conversion des Gems en compétences", href: COMPETENCES },
        { label: "Google, Introducing Nano Banana 3 (Kate Trono et Johnnie Manzari, 08/12/2026)", href: NB3_BLOG },
        { label: "Gemini, notes de version (Gemini Omni, 19/05/2026)", href: NOTES },
        { label: "9to5Google, Lyria 4 (15/12/2026)", href: LYRIA4 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-21 -->
