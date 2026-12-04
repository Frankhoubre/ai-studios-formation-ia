import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-04";
const IMG = "/images/articles/photos-corporate-equipe-ia";
const HSP_TEAMS = "https://www.headshotpro.com/company-headshots";
const HSP_PRICING = "https://www.headshotpro.com/pricing";
const BETTERPIC_TEAMS = "https://www.betterpic.io/headshots-for-teams";
const CNIL_ANNUAIRE =
  "https://www.cnil.fr/fr/cnil-direct/question/puis-je-refuser-que-ma-photographie-figure-dans-lannuaire-du-personnel";
const CODE_CIVIL_9 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419288";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";
const AI_ACT_3 = "https://artificialintelligenceact.eu/article/3/";

const FAQ = [
  {
    question: "Comment faire des photos corporate d'équipe avec l'IA ?",
    answer:
      "Tu choisis un outil qui a une offre équipe (HeadshotPro et BetterPic en ont une), tu verrouilles un seul style pour tout le monde (fond, tenue, cadrage), puis chaque personne envoie quelques selfies depuis son téléphone. L'outil rend une série de portraits par personne, et chacun choisit le sien. Avant tout ça, tu recueilles l'accord écrit de chaque salarié.",
  },
  {
    question: "Combien coûte une photo corporate IA pour une équipe ?",
    answer:
      "Le 4 décembre 2026, BetterPic affichait 49 € par personne de 1 à 4 personnes, 39 € de 5 à 14, 30 € de 15 à 49, puis 26 €, 23 € et 20 € à partir de 50, 100 et 250 personnes. HeadshotPro affichait 25,35 $ par personne pour 100 crédits, soit 35 % de remise. Une équipe de 14 paie donc 546 € chez BetterPic. Les prix bougent souvent, relis la page avant de commander.",
  },
  {
    question: "Faut-il l'accord des salariés pour leur photo IA ?",
    answer:
      "Oui. La CNIL rappelle que toute personne a sur son image un droit exclusif et absolu, et qu'un employeur doit avoir l'autorisation claire et sans ambiguïté du salarié pour mettre sa photo dans un annuaire, interne ou externe. Elle recommande un accord écrit. Un portrait généré à partir de ses selfies reste son image, avec en plus l'envoi de ses photos à un prestataire.",
  },
  {
    question: "Doit-on indiquer que les photos de l'équipe sont générées par IA ?",
    answer:
      "L'article 50 de l'AI Act, applicable depuis le 2 août 2026, impose à celui qui diffuse un deep fake de le signaler, et le règlement définit le deep fake comme une image générée qui ressemble à une personne existante et pourrait passer pour authentique. Un portrait IA d'un vrai salarié sur une page équipe entre plausiblement dans cette définition. Je ne suis pas juriste : une mention discrète sous la page équipe coûte peu et règle la question.",
  },
  {
    question: "L'IA peut-elle faire une vraie photo de groupe ?",
    answer:
      "Les offres équipe que j'ai lues produisent des portraits individuels assortis, pas une photo de groupe. Assembler une photo de groupe à partir de visages générés, c'est fabriquer un moment qui n'a jamais existé. Pour la photo de groupe, garde un vrai shooting, même au téléphone, le jour où tout le monde est au bureau.",
  },
  {
    question: "Que faire si un salarié refuse le portrait IA ?",
    answer:
      "Tu lui proposes une autre option dans le même style : une vraie photo prise sur un fond de la même couleur, ou pas de photo du tout avec un monogramme. Le refus ne doit avoir aucune conséquence.",
  },
];

export const photosCorporateEquipeIa: Article = {
  title: "Photo corporate IA : les portraits de toute ton équipe",
  slug: "photos-corporate-equipe-ia",
  description:
    "Un seul style pour toute l'équipe, des selfies, un outil comme HeadshotPro ou BetterPic : la méthode, les prix réels, l'accord des salariés et la mention IA.",
  excerpt:
    "Ta page équipe mélange un selfie de vacances, une photo de studio de 2019 et un avatar vide ? Voilà comment refaire tous les portraits avec l'IA dans un seul style, sans oublier l'accord de chacun.",
  category: "business-creatif",
  tags: ["photo corporate", "portrait ia", "marque employeur", "headshotpro", "betterpic", "droit à l'image"],
  date: "2026-12-04",
  updatedAt: "2026-12-04",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/photos-corporate-equipe-ia.webp",
  imageAlt:
    "Dans un atelier d'architectes en brique baigné de soleil d'hiver, un architecte à barbe grise prend un selfie face à la fenêtre pendant qu'une collègue, un bloc de formulaires signés en main, l'aide à trouver la lumière",
  keywords: [
    "photo corporate ia",
    "photo équipe entreprise ia",
    "portrait ia entreprise",
    "headshot ia équipe",
    "photo trombinoscope ia",
  ],
  relatedSlugs: ["portraits-ia-photo-profil-linkedin", "video-ia-pour-entreprise", "univers-visuel-marque-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Ouvre la page équipe de la plupart des PME et compte les styles de photo.** Un selfie de vacances recadré, un portrait de studio de 2019, un fond blanc, un fond de bureau flou, et deux cercles gris pour ceux qui n'ont jamais envoyé leur photo. Ton futur client voit tout ça avant le premier rendez-vous, et un candidat aussi.",
    },
    {
      type: "p",
      text: "Les outils de photo corporate IA proposent de régler ça en une semaine : chacun envoie des selfies, l'outil rend des portraits dans un style commun. Je te montre comment marchent ces offres équipe, leurs prix relevés le 4 décembre 2026, comment organiser l'opération, et surtout les deux sujets que les pages de vente survolent : l'accord des salariés et la mention IA.",
    },
    {
      type: "p",
      text: "On suit un cas tout au long de l'article : un cabinet d'architectes de 14 personnes, dont deux en télétravail à Lyon et à Rennes, qui refait sa page équipe et ses profils LinkedIn. Exemple construit pour l'article, aucun outil n'a été testé sur de vraies personnes pour l'écrire. Pour le portrait d'une seule personne, l'article sur la [photo de profil LinkedIn avec l'IA](/blog/portraits-ia-photo-profil-linkedin) va plus loin. Ici, on parle d'équipe.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Comment marche une photo corporate IA pour une équipe",
    },
    {
      type: "h3",
      id: "style-verrouille",
      text: "Un administrateur, un style verrouillé, des selfies",
    },
    {
      type: "p",
      text: "Le principe est le même chez HeadshotPro et chez BetterPic. Une personne (souvent la communication ou les RH) crée l'espace équipe et choisit le style : fond, tenue, parfois la couleur de la marque. Elle invite ensuite les salariés par e-mail ou par lien. Chacun prend quelques selfies avec son téléphone, et l'outil rend une série de portraits par personne.",
    },
    {
      type: "p",
      text: "Pour une équipe, regarde d'abord le verrou. Sur la page de HeadshotPro, le style choisi par l'administrateur devient le seul dans lequel l'équipe peut générer. BetterPic laisse le choix : un seul look pour toute l'entreprise, ou le catalogue ouvert pour que chacun choisisse. Pour une page équipe, ferme le catalogue. Dès que tu laisses le choix, tu retrouves le patchwork du départ.",
    },
    {
      type: "screenshot",
      src: `${IMG}-headshotpro-equipe.webp`,
      alt: "Page Company headshots de HeadshotPro : titre « Company headshots that look like one team », trois étapes (essayer sur soi, verrouiller le style, inviter l'équipe) et un tableau de bord d'équipe avec un style verrouillé sur fond jardin, neuf portraits terminés et un encart indiquant que les photos ne servent pas à entraîner l'IA et que les selfies sont supprimés après 30 jours",
      caption: "Page « Company headshots » de HeadshotPro, haut de page. Capture du 4 décembre 2026.",
      source: HSP_TEAMS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Regarde aussi l'encart en bas à gauche de la capture : HeadshotPro écrit que les photos ne servent jamais à entraîner l'IA et que les selfies sont supprimés après 30 jours. Ça reste une promesse du vendeur. Mais c'est la ligne que ton service juridique ou ton DPO voudra lire avant de dire oui, alors note-la, et demande le contrat de traitement des données (le DPA) qui va avec.",
    },
    {
      type: "h3",
      id: "photo-de-groupe",
      text: "La photo de groupe, elle, reste un vrai shooting",
    },
    {
      type: "p",
      text: "Les deux offres équipe que j'ai lues fabriquent des portraits individuels assortis. Aucune ne promet une photo où les 14 architectes posent ensemble devant le bâtiment. Et c'est tant mieux, à mon avis. Assembler une photo de groupe à partir de visages générés, c'est fabriquer un moment qui n'a jamais eu lieu, et le jour où un client vient au cabinet, il le sent.",
    },
    {
      type: "p",
      text: "Mon conseil : l'IA pour les portraits individuels (page équipe, LinkedIn, signature d'e-mail, propositions commerciales), un vrai shooting pour la photo de groupe. Même au téléphone, le jour du séminaire où tout le monde est là.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Organiser la photo corporate IA de ton équipe en 6 étapes",
    },
    {
      type: "p",
      text: "Côté budget, j'ai relevé ces prix le 4 décembre 2026 sur les pages tarifs des deux outils. Je n'ai aucun lien commercial avec eux et je n'ai testé ni l'un ni l'autre sur une équipe réelle.",
    },
    {
      type: "table",
      caption: "Offres équipe relevées sur les pages officielles le 4 décembre 2026",
      headers: ["Outil", "Prix par personne", "Ce que l'admin contrôle", "Données"],
      rows: [
        ["HeadshotPro (Team)", "25,35 $ au palier de 100 crédits (35 % de remise), tarif dégressif selon le volume", "Choix des styles, invitations et relances, téléchargement groupé", "Selfies supprimés après 30 jours, rapport SOC 2 Type II et DPA via leur Trust Center"],
        ["BetterPic (Teams)", "49 € (1 à 4), 39 € (5 à 14), 30 € (15 à 49), 26 € dès 50, 23 € dès 100, 20 € dès 250", "Un style imposé ou catalogue ouvert, tableau de bord, retouches humaines illimitées", "Annonce SOC 2 Type II, ISO 27001 et conformité RGPD"],
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-headshotpro-tarifs.webp`,
      alt: "Page tarifs de HeadshotPro : offre individuelle à 39 $ en paiement unique, offre Team pour 5 à 1 000 personnes à 25,35 $ par shooting avec 35 % de remise au palier de 100 crédits pour 2 535 $, 40 portraits et une reprise gratuite par personne, et offre Enterprise sur devis au-delà de 1 000 personnes",
      caption: "Page « Pricing » de HeadshotPro, offres Individual, Team et Enterprise. Capture du 4 décembre 2026.",
      source: HSP_PRICING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour notre cabinet de 14, le calcul est simple chez BetterPic : 14 × 39 € = 546 €. Chez HeadshotPro, le prix affiché par défaut correspond à 100 crédits, et je n'ai pas relevé le tarif exact au palier de 14 : fais glisser le curseur sur leur page avant de comparer. Dans les deux cas, on parle de quelques centaines d'euros pour toute l'équipe, nouvelles recrues comprises puisque les crédits n'expirent pas chez HeadshotPro.",
    },
    {
      type: "screenshot",
      src: `${IMG}-betterpic-tarif.webp`,
      alt: "Section tarifs de la page équipes de BetterPic : 49 € par personne pour une personne, liste de ce qui est inclus, et grille de paliers à 49 € de 1 à 4 personnes, 39 € de 5 à 14, 30 € de 15 à 49, puis 26 €, 23 € et 20 € à partir de 50, 100 et 250 personnes",
      caption: "Page « Headshots for teams » de BetterPic, section tarifs et paliers. Capture du 4 décembre 2026.",
      source: BETTERPIC_TEAMS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "D'après moi, compte une semaine entre le premier mail et la mise en ligne : la génération prend moins d'une heure selon HeadshotPro, c'est l'attente des selfies des retardataires qui étire le calendrier.",
    },
    {
      type: "ol",
      items: [
        "Recueille l'accord écrit de chacun, avant d'acheter quoi que ce soit. Un message court suffit : quel outil, quelles photos seront envoyées, où les portraits seront publiés (site, LinkedIn, propositions), combien de temps, et ce qui se passe si la personne refuse.",
        "Écris la charte en trois lignes. Un fond (pour le cabinet : mur de béton clair, raccord avec les photos du site), une tenue réaliste pour l'équipe, un cadrage (épaules, regard caméra). Une seule combinaison, verrouillée dans l'outil.",
        "Teste sur deux personnes, dont la plus difficile. Lunettes à monture épaisse, barbe, voile, cheveux très bouclés : ce sont les cas où les générateurs dérapent. Si le portrait de la personne la plus difficile ne lui ressemble pas, change d'outil avant d'inviter les 12 autres.",
        "Envoie les invitations avec une consigne selfie claire. Lumière du jour face à une fenêtre, visage dégagé, plusieurs angles, pas de filtre. Les deux salariés en télétravail font exactement la même chose, c'est tout l'intérêt.",
        "Laisse chaque personne choisir son portrait elle-même. Pas le manager, pas la com. C'est son visage, c'est elle qui sait si elle se reconnaît.",
        "Publie, ajoute la mention IA, et prévois la suite. Une ligne sous la page équipe, un dossier où ranger les accords, et la même charte pour chaque nouvelle recrue.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : imprime les 14 portraits en petit format et pose-les côte à côte sur une table avant de publier. Sur une page web, l'œil saute d'un visage à l'autre et rate les écarts. Sur la table, le portrait trop lisse ou le fond qui a viré au gris saute aux yeux.",
    },
    {
      type: "p",
      text: "Le rendu peau cireuse est le défaut qui trahit le plus vite un portrait généré. Les réglages qui l'évitent sont dans le guide pour [obtenir une image IA réaliste](/blog/ia-image-realiste). Et si ta page équipe fait partie d'une refonte plus large, l'article sur l'[univers visuel de marque avec l'IA](/blog/univers-visuel-marque-ia) t'aide à caler fond et couleurs sur le reste de ton identité.",
    },
    {
      type: "h3",
      id: "accord-salaries",
      text: "D'abord l'accord écrit de chaque salarié",
    },
    {
      type: "p",
      text: "La CNIL est très claire sur l'annuaire du personnel : toute personne a sur son image un droit exclusif et absolu, l'employeur doit avoir une autorisation exprimée clairement et sans ambiguïté, et un accord écrit est recommandé pour fixer son étendue. Le principe vient de l'[article 9 du Code civil](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419288) sur le respect de la vie privée.",
    },
    {
      type: "screenshot",
      src: `${IMG}-cnil.webp`,
      alt: "Page Besoin d'aide de la CNIL : à la question « Puis-je refuser que ma photographie figure dans l'annuaire du personnel ? », la réponse est oui, avec le rappel du droit exclusif et absolu sur son image, l'autorisation claire et sans ambiguïté exigée de l'employeur et la recommandation d'une autorisation écrite",
      caption: "CNIL, rubrique « Besoin d'aide », question sur la photographie dans l'annuaire du personnel. Capture du 4 décembre 2026.",
      source: CNIL_ANNUAIRE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Avec l'IA, tu demandes même plus qu'une photo : la personne envoie ses selfies à un prestataire extérieur qui les traite pour fabriquer son portrait. Mets-le noir sur blanc dans le message d'accord. Et garde une vraie alternative pour ceux qui disent non, dans le même style si possible : une photo prise au bureau sur un fond de la même couleur fait très bien l'affaire.",
    },
    {
      type: "h3",
      id: "mention-ia",
      text: "Faut-il signaler que les portraits sont générés ?",
    },
    {
      type: "p",
      text: "L'[article 50 de l'AI Act](https://artificialintelligenceact.eu/article/50/), applicable depuis le 2 août 2026, oblige celui qui diffuse une image constituant un deep fake à signaler qu'elle a été générée ou manipulée. L'[article 3](https://artificialintelligenceact.eu/article/3/) définit le deep fake comme un contenu généré qui ressemble à des personnes existantes et pourrait passer à tort pour authentique. Un portrait IA de ta collègue sur la page équipe coche plutôt bien ces deux cases.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ai-act.webp`,
      alt: "Texte de l'article 50 de l'AI Act sur artificialintelligenceact.eu, paragraphe 4 : les déployeurs d'un système d'IA qui génère ou manipule des images, du son ou de la vidéo constituant un deep fake doivent indiquer que le contenu a été généré ou manipulé artificiellement",
      caption: "Article 50 du règlement européen sur l'IA, paragraphe 4, sur artificialintelligenceact.eu. Capture du 4 décembre 2026.",
      source: AI_ACT_50,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Je ne suis pas juriste, et la lecture de ce texte pour un simple portrait professionnel fera sûrement débat. Ma position est pratique : une ligne sous la page équipe, du genre « Portraits réalisés avec un outil d'IA à partir de photos fournies par chaque membre de l'équipe », ne coûte rien et désamorce tout soupçon. Pour les profils LinkedIn, chaque salarié reste libre de son choix. Les règles de chaque réseau sont détaillées dans l'article sur la [déclaration des contenus IA sur les plateformes](/blog/declarer-contenu-ia-plateformes).",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre façons de rater la page équipe",
    },
    {
      type: "h3",
      id: "erreur-imposer",
      text: "Imposer l'outil à toute l'équipe",
    },
    {
      type: "p",
      text: "La direction achète 14 crédits et envoie les liens le vendredi soir avec « à faire avant lundi ». Deux personnes envoient des selfies à contrecœur, une autre ne répond jamais, et l'ambiance autour de la page équipe devient tendue alors qu'elle devait la rendre sympathique.",
    },
    {
      type: "p",
      text: "Fix concret : l'accord écrit d'abord, les crédits ensuite. Tu n'achètes que pour ceux qui ont dit oui, et tu annonces dès le premier message l'alternative pour les autres.",
    },
    {
      type: "h3",
      id: "erreur-costume",
      text: "Le costume que personne ne porte",
    },
    {
      type: "p",
      text: "Le catalogue propose des blazers marine et des costumes anthracite, alors l'admin les coche. Résultat : 14 architectes en veste de banquier sur la page, et un candidat qui arrive à l'entretien dans une agence où tout le monde est en pull. Pour la marque employeur, c'est le pire signal : la photo raconte une autre entreprise.",
    },
    {
      type: "p",
      text: "Fix concret : choisis la tenue que l'équipe porte vraiment un mardi. HeadshotPro permet d'ajouter jusqu'à 5 tenues personnalisées sur l'offre Team, d'après son tableau comparatif.",
    },
    {
      type: "h3",
      id: "erreur-validation",
      text: "Le manager qui choisit le portrait à la place du salarié",
    },
    {
      type: "p",
      text: "Pour aller vite, la personne qui pilote l'opération télécharge tout le lot et choisit le « meilleur » portrait de chacun. Une collègue découvre en ligne une version d'elle avec dix ans de moins et une mâchoire qui n'est pas la sienne.",
    },
    {
      type: "p",
      text: "Fix concret : chaque personne valide son portrait elle-même, et peut demander une reprise. HeadshotPro inclut une reprise gratuite par personne sur l'offre Team, BetterPic annonce des retouches humaines illimitées.",
    },
    {
      type: "h3",
      id: "erreur-groupe",
      text: "La photo de groupe fabriquée",
    },
    {
      type: "p",
      text: "Tentation classique : assembler les 14 portraits dans une image où tout le monde pose ensemble sur le toit de l'immeuble. Les visages se retrouvent sur des corps qui n'existent pas, les ombres tombent souvent dans des sens différents, et cette image n'a aucun rapport avec un moment réel de l'équipe.",
    },
    {
      type: "p",
      text: "Fix concret : garde la photo de groupe pour un vrai moment, et filme-le si tu veux du contenu en plus. Pour aller plus loin côté vidéo, l'article sur la [vidéo IA pour les entreprises](/blog/video-ia-pour-entreprise) montre où l'IA aide vraiment une équipe com.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Faire de l'image IA qui ne sonne pas faux",
      text: "Dans ma formation IA gratuite, on apprend à obtenir des images réalistes, à garder une cohérence d'un visuel à l'autre et à repérer ce qui trahit une image générée. C'est exactement ce qu'il faut savoir avant de valider 14 portraits.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 4 décembre 2026 la page « Company headshots » et la page tarifs de HeadshotPro (style verrouillé par l'administrateur, selfies supprimés après 30 jours, photos non utilisées pour l'entraînement, offre Team de 5 à 1 000 personnes à 25,35 $ par personne au palier de 100 crédits avec 35 % de remise, 40 portraits et une reprise gratuite par personne, jusqu'à 5 tenues personnalisées), la page « Headshots for teams » de BetterPic (style unique ou catalogue ouvert, paliers de 49 € à 20 € par personne, retouches humaines illimitées, SOC 2 Type II, ISO 27001, RGPD annoncés), la réponse de la CNIL sur la photographie dans l'annuaire du personnel, et les articles 3 et 50 du règlement européen sur l'IA.",
        "Les captures ont été prises le même jour sans accepter de cookies, les bandeaux ont été masqués. Le cabinet d'architectes est un exemple construit : aucun portrait n'a été généré, aucun outil n'a été testé sur de vraies personnes.",
      ],
      teste: ["Lecture des pages officielles citées et relevé des prix, des contrôles d'administration et des engagements sur les données"],
      nonTeste: [
        "La ressemblance réelle des portraits sur une équipe",
        "Le rendu sur les cas difficiles (lunettes, barbe, voile, cheveux bouclés)",
        "Le contenu des contrats de traitement des données (DPA) des deux outils",
        "Le tarif HeadshotPro exact aux petits paliers",
      ],
      sources: [
        { label: "HeadshotPro, page Company headshots (relue le 04/12/2026)", href: HSP_TEAMS },
        { label: "HeadshotPro, page Pricing (relue le 04/12/2026)", href: HSP_PRICING },
        { label: "BetterPic, page Headshots for teams (relue le 04/12/2026)", href: BETTERPIC_TEAMS },
        { label: "CNIL, photographie dans l'annuaire du personnel (relue le 04/12/2026)", href: CNIL_ANNUAIRE },
        { label: "Légifrance, article 9 du Code civil", href: CODE_CIVIL_9 },
        { label: "AI Act, article 50 (relu le 04/12/2026)", href: AI_ACT_50 },
        { label: "AI Act, article 3, définitions (relu le 04/12/2026)", href: AI_ACT_3 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-04 -->
