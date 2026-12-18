import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-18";
const IMG = "/images/articles/visuels-marronniers-ia";
const SOLDES = "https://www.economie.gouv.fr/particuliers/dates-soldes";
const DGCCRF =
  "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/annonces-de-reduction-de-prix-ce-que-vous-devez-savoir";
const GEMINI = "https://ai.google.dev/gemini-api/docs/image-generation";

const FAQ = [
  {
    question: "Quel outil IA pour faire un visuel de Noël ?",
    answer:
      "N'importe quel générateur d'images photoréaliste récent fait l'affaire pour le décor : Nano Banana (Gemini), Midjourney, FLUX. Les deux exemples de cet article viennent de Nano Banana 2. Ce qui compte, c'est le prompt et le fait de garder le texte et le prix pour ton logiciel de mise en page.",
  },
  {
    question: "Faut-il laisser l'IA écrire « Joyeux Noël » ou « -30 % » sur l'image ?",
    answer:
      "Une formule courte sort souvent correcte. Pour un prix ou un pourcentage, non : une lettre ou un chiffre qui déraille et ton visuel annonce une offre que tu ne fais pas. Génère le décor avec une zone vide, puis pose le texte dans Canva, Figma ou Photoshop. La documentation de Gemini conseille elle-même de générer le texte d'abord, puis l'image.",
  },
  {
    question: "Quand commencent les soldes d'hiver 2027 ?",
    answer:
      "Le mercredi 6 janvier 2027 à 8 heures, jusqu'au mardi 2 février 2027 inclus, dans la majorité des départements, en boutique comme en ligne. La Meurthe-et-Moselle, la Meuse, la Moselle et les Vosges vont du 2 au 29 janvier. La page du ministère de l'Économie du 17 décembre 2026 donne aussi les dates d'outre-mer.",
  },
  {
    question: "Que doit afficher un visuel de soldes ou de promotion ?",
    answer:
      "Si tu annonces une réduction, la DGCCRF demande d'indiquer le prix le plus bas pratiqué au cours des 30 jours précédant l'offre. Tu restes libre de la forme : prix barré, pourcentage ou montant en euros. Le visuel d'appel peut rester simple, mais la fiche produit ou l'étiquette doit porter ce prix de référence.",
  },
  {
    question: "Combien de temps à l'avance préparer un visuel saisonnier ?",
    answer:
      "Trois semaines avant la date, c'est confortable : une semaine pour générer et choisir, une pour composer les déclinaisons, une de marge. Pour Noël, c'est fin novembre. Si tu lis ceci à une semaine du 25 décembre, prends un seul prompt, un seul format, et publie.",
  },
  {
    question: "Un visuel saisonnier généré par IA doit-il être signalé ?",
    answer:
      "Une photo de décor avec ton vrai produit inséré ou un fond généré ne trompe personne sur un fait. Une image photoréaliste qui fait croire à une scène réelle (ta boutique bondée, un client qui n'existe pas) pose un autre problème : là, une mention « image générée par IA » s'impose. Et quoi qu'il arrive, ne génère jamais ton produit, photographie-le.",
  },
];

export const visuelsMarronniersIa: Article = {
  title: "Visuel de Noël IA : 12 prompts pour toute l'année",
  slug: "visuels-marronniers-ia",
  description:
    "Visuel de Noël IA, soldes, Saint-Valentin, rentrée : 12 prompts testables, le calendrier 2027 des marronniers et la règle des prix barrés.",
  excerpt:
    "Un visuel de Noël fait avec l'IA en vingt minutes, puis les soldes du 6 janvier, la Saint-Valentin et le reste de l'année. 12 prompts à copier, deux testés devant toi, et le texte qu'il ne faut jamais confier à l'IA.",
  category: "prompting",
  tags: ["visuel noël", "prompts", "soldes", "marronniers", "réseaux sociaux", "nano banana"],
  date: "2026-12-18",
  updatedAt: "2026-12-18",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/visuels-marronniers-ia.webp",
  imageAlt:
    "Vitrine vert bouteille d'une petite boutique de bougies dans une rue pavée du vieux Lyon à l'heure bleue, une vendeuse en gilet moutarde accroche une guirlande d'oranges séchées au-dessus de bocaux ambrés pendant qu'un passant en manteau marine s'arrête sous la bruine",
  keywords: [
    "visuel noël ia",
    "visuels saisonniers ia",
    "prompt noël ia",
    "visuel soldes ia",
    "marronniers marketing",
  ],
  relatedSlugs: ["visuels-reseaux-sociaux-ia-mois", "visuels-publicitaires-ia-convertissent", "univers-visuel-marque-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Noël tombe dans sept jours et ton visuel de fêtes n'existe pas encore.** Tu as tes produits, une boutique, peut-être un compte Instagram qui attend. Il te manque une image qui dise « c'est Noël » sans ressembler à la carte de vœux d'une banque.",
    },
    {
      type: "p",
      text: "Ici tu trouveras 12 prompts pour les marronniers de l'année, ces dates qui reviennent chaque année et que tout le commerce attend : Noël, les vœux, les soldes du 6 janvier, la Saint-Valentin, la fête des mères, la rentrée, le Black Friday. J'en ai lancé deux pour toi, les images sont plus bas, sans retouche.",
    },
    {
      type: "p",
      text: "Ma règle tient sur un post-it : l'IA fabrique le décor, toi tu poses le texte et le prix. Le fil rouge de l'article est un exemple construit, une créatrice de bougies coulées à la main qui tient une petite boutique dans le vieux Lyon.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Un visuel de Noël IA se prépare comme un décor de tournage",
    },
    {
      type: "h3",
      id: "decor-et-texte",
      text: "L'IA fait le décor, toi la typographie",
    },
    {
      type: "p",
      text: "Les générateurs écrivent de mieux en mieux. La documentation de Google sur Nano Banana met en avant un rendu de texte lisible pour les menus et les supports marketing. La même page, dans sa section Limitations, conseille pourtant de générer d'abord le texte, puis l'image qui le contient. Même chez Google, le texte reste donc le point fragile.",
    },
    {
      type: "screenshot",
      src: `${IMG}-gemini.webp`,
      alt: "Documentation Nano Banana image generation de l'API Gemini, section Limitations : liste des langues conseillées dont fr-FR, et ligne indiquant que Gemini fonctionne mieux si l'on génère d'abord le texte puis l'image qui le contient",
      caption:
        "La section Limitations de la documentation Nano Banana de Google : fr-FR fait partie des langues conseillées, et le texte s'obtient mieux en deux temps.",
      source: GEMINI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Sur un visuel de fêtes, une faute dans « Joyeux Noël » fait sourire. Sur un visuel de soldes, un « -50 % » qui devient « -30 % » ou un prix inventé, c'est une promesse commerciale que tu n'as jamais faite. Je demande donc toujours une image sans texte, avec une zone vide prévue, et je compose le reste dans Canva ou Figma.",
    },
    {
      type: "h3",
      id: "signe-de-saison",
      text: "Ton produit d'abord, la saison en accessoire",
    },
    {
      type: "p",
      text: "Le visuel de Noël générique (sapin, boules rouges, neige) appartient à tout le monde, donc à personne. Ce qui marche, c'est ton produit ou ton lieu reconnaissable, avec un ou deux signes de saison discrets : trois tranches d'orange séchée, une branche de sapin, une lumière chaude de fin d'après-midi. Notre créatrice lyonnaise garde ses bocaux ambrés et son vert bouteille toute l'année, seuls les accessoires changent.",
    },
    {
      type: "p",
      text: "Si ta palette et ta lumière ne sont pas encore fixées, commence par définir ton [univers visuel de marque](/blog/univers-visuel-marque-ia). Les prompts ci-dessous gagnent beaucoup à ce que les mots « [ta palette] » et « [ta lumière] » soient toujours remplis de la même façon.",
    },
    {
      type: "h2",
      id: "calendrier-2027",
      text: "Le calendrier des marronniers jusqu'à fin 2027",
    },
    {
      type: "p",
      text: "Prépare chaque visuel environ trois semaines avant sa date. Le tableau donne les dates de 2027 et le signe de saison que je mettrais dans l'image. Les dates des soldes d'hiver viennent de la page du ministère de l'Économie publiée le 17 décembre 2026, celle des soldes d'été est calculée d'après la règle de l'arrêté du 27 mai 2019 et reste à confirmer.",
    },
    {
      type: "table",
      caption: "Marronniers 2027 : date, signe de saison dans l'image, moment pour préparer le visuel",
      headers: ["Marronnier", "Date", "Signe de saison dans l'image", "Visuel prêt pour"],
      rows: [
        ["Noël 2026", "25 décembre", "Sapin, orange séchée, lumière chaude du soir", "Fin novembre"],
        ["Vœux de nouvel an", "Du 1er au 31 janvier", "Lumière froide et claire, table dégagée", "Mi-décembre"],
        ["Soldes d'hiver", "6 janvier (8 h) au 2 février", "Fond nu, grande zone vide pour le prix", "Mi-décembre"],
        ["Saint-Valentin", "Dimanche 14 février", "Deux objets côte à côte, lumière rasante", "Fin janvier"],
        ["Pâques", "Dimanche 28 mars", "Lumière de printemps, fleurs coupées", "Début mars"],
        ["Fête des mères", "Dimanche 30 mai", "Geste de main, emballage cadeau en papier kraft", "Début mai"],
        ["Fête des pères", "Dimanche 20 juin", "Matière brute (bois, cuir), lumière du matin", "Fin mai"],
        ["Soldes d'été (calcul)", "23 juin au 20 juillet", "Soleil dur, ombres nettes, zone vide", "Début juin"],
        ["Rentrée", "Fin août, début septembre", "Bureau, carnet, lumière de fin d'été", "Début août"],
        ["Black Friday", "Vendredi 26 novembre", "Fond sombre, une seule source de lumière", "Fin octobre"],
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-soldes.webp`,
      alt: "Page Les dates des soldes d'hiver en 2027 sur economie.gouv.fr, écrite le 17/12/2026 : soldes d'hiver du mercredi 6 janvier 2027 à 8 heures au mardi 2 février 2027 inclus dans la majorité des départements, durée de quatre semaines, dates alignées pour le commerce en ligne",
      caption:
        "La page Bercy infos sur les soldes d'hiver 2027 : 6 janvier au 2 février, quatre semaines, mêmes dates pour la vente en ligne.",
      source: SOLDES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Attention aux exceptions si tu vends en boutique dans l'Est : la Meurthe-et-Moselle, la Meuse, la Moselle et les Vosges soldent du 2 au 29 janvier 2027. Un visuel « soldes dès le 6 janvier » posté par une boutique de Nancy serait faux. Pour placer ces dates dans ton planning de publication, mon [calendrier de contenu IA](/blog/calendrier-contenu-ia) t'aide à tout caler en une heure.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Comment utiliser ces prompts de visuels saisonniers",
    },
    {
      type: "p",
      text: "Tous les prompts suivent la même charpente en cinq morceaux. Tu remplis les crochets une fois avec ta marque, et tu ne touches plus qu'à la partie saison d'une fête à l'autre.",
    },
    {
      type: "ol",
      items: [
        "Le sujet : ton produit réel, décrit comme tu le décrirais à un photographe (matière, couleur, taille). Si tu vends un service, ton lieu ou ton outil de travail.",
        "Le signe de saison : un ou deux accessoires, pas plus. Au-delà, le produit disparaît derrière la déco.",
        "La lumière : chaude du soir pour Noël, froide et claire pour janvier, rasante pour la Saint-Valentin. C'est elle qui dit la saison avant les accessoires.",
        "La zone vide : « la moitié droite de l'image reste calme et vide pour un texte ». Sans cette phrase, tu n'as nulle part où poser ton titre.",
        "Les interdits : « sans texte, sans chiffres, sans logo, sans filigrane ». Ajoute « sans signe pourcentage » pour les soldes, les modèles adorent en inventer.",
      ],
    },
    {
      type: "p",
      text: "Je lance mes prompts en anglais, comme pour les deux essais de cet article. Le français fonctionne aussi : Google cite fr-FR parmi les langues conseillées pour Nano Banana. Génère quatre images par prompt, garde la meilleure, puis décline-la aux formats dont tu as besoin.",
    },
    {
      type: "p",
      text: "> Pro Tip : si ton produit a une forme ou une étiquette précise, ne le fais pas inventer par l'IA. Photographie-le sur fond neutre, génère le décor vide, et assemble les deux. Un client qui reçoit un bocal différent de l'image ne reviendra pas pour la Saint-Valentin.",
    },
    {
      type: "h2",
      id: "prompts-noel-voeux",
      text: "Les prompts de Noël et des vœux",
    },
    {
      type: "h3",
      id: "prompt-noel-produit",
      text: "Prompt 1 : le produit sur table, version Noël",
    },
    {
      type: "quote",
      text: "Photo produit photoréaliste pour une bannière de Noël : [ton produit] posé sur [une table en chêne patiné] dans le tiers gauche de l'image, quelques branches de sapin et trois tranches d'orange séchée autour, lumière tungstène chaude venant de la gauche, fond [vert forêt profond] flou avec quelques points de lumière chaude. La moitié droite de l'image reste calme et vide pour un texte. Faible profondeur de champ, objectif 50 mm, léger grain. Sans texte, sans étiquette, sans logo, sans filigrane.",
    },
    {
      type: "image",
      src: `${IMG}-exemple-noel.webp`,
      alt: "Bougie allumée dans un bocal en verre ambré avec son couvercle en bois posé à côté, sur une table en chêne patiné, branches de sapin et tranches d'orange séchée, fond vert forêt flou avec des points de lumière, moitié droite de l'image vide",
      caption:
        "Le prompt 1 lancé en anglais le 18 décembre 2026 avec Nano Banana 2 (gemini-3-pro-image), premier jet, aucune retouche. La moitié droite attend le texte.",
      width: 1376,
      height: 768,
    },
    {
      type: "p",
      text: "Premier jet, et la zone vide est respectée. Le couvercle posé debout contre le bocal est une idée du modèle, je la garde. Il reste à poser « Les bougies de l'hiver sont en boutique » à droite, en blanc, dans la police de la marque.",
    },
    {
      type: "h3",
      id: "prompt-noel-boutique",
      text: "Prompt 2 : la boutique ou l'atelier en décembre",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de [ta vitrine, ton atelier ou ton comptoir] à la tombée de la nuit en décembre, lumière chaude à l'intérieur, bleu froid dehors, [une guirlande d'oranges séchées et d'eucalyptus] comme seule décoration, aucune personne au premier plan, objectif 35 mm à hauteur d'œil, léger grain. Le haut de l'image reste dégagé pour un texte. Sans texte, sans enseigne lisible, sans logo.",
    },
    {
      type: "p",
      text: "Celui-ci sert à une story ou à la photo de couverture de ta page. Si tu as une vraie boutique, une photo réelle prise à 17 heures en décembre fera mieux. Garde le prompt pour le commerçant en ligne qui n'a pas de lieu à montrer.",
    },
    {
      type: "h3",
      id: "prompt-voeux",
      text: "Prompt 3 : les vœux de janvier",
    },
    {
      type: "quote",
      text: "Photo photoréaliste d'une table de travail rangée un matin de janvier, lumière froide et claire d'une fenêtre à droite, [ton outil ou ton produit phare] au centre, une tasse fumante, une branche nue dans un vase, palette [blanc cassé et gris bleu]. Le tiers supérieur reste vide pour un message. Objectif 35 mm, léger grain. Sans texte, sans chiffre, sans logo.",
    },
    {
      type: "p",
      text: "Évite les feux d'artifice et les coupes de champagne, tout le monde les poste le 1er janvier. Une table propre dit « nouvelle année » avec plus de calme, et l'image reste utilisable jusqu'à la fin du mois.",
    },
    {
      type: "h2",
      id: "prompts-soldes",
      text: "Les prompts de soldes et de promotions",
    },
    {
      type: "h3",
      id: "prompt-soldes-fond",
      text: "Prompt 4 : le fond de soldes à remplir",
    },
    {
      type: "quote",
      text: "Photo photoréaliste pour une bannière de soldes d'hiver : [trois de tes produits] de tailles différentes posés sur [un linge clair] dans le tiers droit de l'image, lumière du matin froide et nette venant d'une fenêtre à droite, ombres gris bleu douces, [quelques brins de lavande séchée]. Les deux tiers gauches sont un mur blanc cassé entièrement vide pour un prix et un titre. Composition calme, objectif 50 mm, léger grain. Sans texte, sans chiffres, sans signe pourcentage, sans étiquette, sans logo.",
    },
    {
      type: "image",
      src: `${IMG}-exemple-soldes.webp`,
      alt: "Trois bougies éteintes en bocaux ambrés de tailles différentes sur un linge clair près d'une fenêtre, brins de lavande séchée, lumière froide du matin, les deux tiers gauches de l'image occupés par un mur blanc vide",
      caption:
        "Le prompt 4 lancé en anglais le 18 décembre 2026 avec Nano Banana 2, premier jet, aucune retouche. Aucun chiffre inventé, le mur attend le prix.",
      width: 1376,
      height: 768,
    },
    {
      type: "p",
      text: "Aucun « % » parasite, ce qui n'est pas toujours le cas quand on oublie de l'interdire. Le mur nu à gauche reçoit le titre, la réduction et, juste en dessous, le prix de référence. Ce prix de référence, la loi l'exige, et c'est lui qu'on oublie en premier quand on fait le visuel la veille.",
    },
    {
      type: "screenshot",
      src: `${IMG}-dgccrf.webp`,
      alt: "Fiche pratique de la DGCCRF Annonces de réduction de prix : ce que vous devez savoir, écrite le 25/08/2026, indiquant que les professionnels qui annoncent des réductions doivent afficher le prix le plus bas pratiqué au cours des 30 jours précédant l'offre",
      caption:
        "La fiche pratique de la DGCCRF sur les annonces de réduction de prix : le prix de référence est le plus bas des 30 derniers jours.",
      source: DGCCRF,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La fiche de la [DGCCRF sur les annonces de réduction](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/annonces-de-reduction-de-prix-ce-que-vous-devez-savoir) est claire : toute réduction annoncée doit indiquer le prix le plus bas pratiqué dans les 30 jours avant l'offre. La forme reste libre (prix barré, pourcentage, montant). Si notre bougie était à 32 € fin novembre puis remise à 28 € pour Noël, la réduction de janvier se calcule depuis 28 €.",
    },
    {
      type: "h3",
      id: "prompt-soldes-detail",
      text: "Prompt 5 : le détail produit pour une story de soldes",
    },
    {
      type: "quote",
      text: "Gros plan photoréaliste de [la matière ou le détail de ton produit], format vertical 9:16, lumière latérale rasante qui révèle la texture, arrière-plan uni [de ta couleur de marque] sur le tiers inférieur, laissé vide pour un autocollant de prix. Objectif macro, léger grain. Sans texte, sans chiffres, sans logo.",
    },
    {
      type: "h3",
      id: "prompt-black-friday",
      text: "Prompt 6 : le Black Friday sans les clichés",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de [ton produit] posé seul sur une surface noire mate, une seule source de lumière dure venant du haut à gauche, ombre longue et nette, fond noir profond. Le côté droit reste entièrement noir et vide pour un texte. Objectif 85 mm, contraste fort, léger grain. Sans texte, sans chiffres, sans étiquette de prix, sans logo.",
    },
    {
      type: "p",
      text: "Pas d'étiquettes jaunes ni de caddies. Le noir et la lumière unique suffisent à faire comprendre l'événement, et ton produit reste le sujet. Pour l'accroche et le texte qui vont dessus, les règles de mes [visuels publicitaires qui convertissent](/blog/visuels-publicitaires-ia-convertissent) s'appliquent telles quelles.",
    },
    {
      type: "h2",
      id: "prompts-fetes-annee",
      text: "Les prompts des fêtes du reste de l'année",
    },
    {
      type: "h3",
      id: "prompt-saint-valentin",
      text: "Prompt 7 : la Saint-Valentin",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de deux [de tes produits] posés côte à côte, légèrement inclinés l'un vers l'autre, sur [une nappe en lin rose poudré], lumière rasante de fin d'après-midi, une seule fleur coupée couchée devant. Le tiers supérieur reste vide. Objectif 50 mm, faible profondeur de champ, léger grain. Sans cœurs, sans texte, sans logo.",
    },
    {
      type: "h3",
      id: "prompt-paques",
      text: "Prompt 8 : Pâques et le printemps",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de [ton produit] sur un rebord de fenêtre ouvert un matin de printemps, branches de cerisier en fleur dans un pot en terre à côté, lumière douce et claire, fond de jardin flou. La moitié gauche reste vide pour un texte. Objectif 50 mm, léger grain. Sans œufs en chocolat, sans texte, sans logo.",
    },
    {
      type: "h3",
      id: "prompt-fete-meres",
      text: "Prompt 9 : la fête des mères",
    },
    {
      type: "quote",
      text: "Photo photoréaliste en plan serré de deux mains qui défont un paquet en papier kraft noué d'une ficelle, [ton produit] apparaît à moitié, table en bois clair, lumière du matin, visage hors champ. Le tiers droit reste vide. Objectif 50 mm, léger grain. Sans texte, sans logo.",
    },
    {
      type: "p",
      text: "Le visage hors champ, c'est volontaire. Chaque cliente peut s'y projeter, et tu évites les mains et les visages qui trahissent l'image générée. Vérifie quand même le nombre de doigts avant de publier.",
    },
    {
      type: "h3",
      id: "prompt-fete-peres",
      text: "Prompt 10 : la fête des pères",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de [ton produit] posé sur un établi en bois brut à côté d'un vieux mètre pliant et d'une paire de gants en cuir, lumière du matin par une porte d'atelier ouverte, poussière dans le faisceau. La moitié gauche reste sombre et vide pour un texte. Objectif 35 mm, léger grain. Sans texte, sans logo.",
    },
    {
      type: "h3",
      id: "prompt-soldes-ete",
      text: "Prompt 11 : les soldes d'été",
    },
    {
      type: "quote",
      text: "Photo photoréaliste de [tes produits] alignés sur un muret en pierre claire en plein soleil de midi, ombres courtes et très nettes, ciel bleu uni en haut de l'image laissé vide pour un prix et un titre. Objectif 35 mm, couleurs franches, léger grain. Sans texte, sans chiffres, sans signe pourcentage, sans logo.",
    },
    {
      type: "h3",
      id: "prompt-rentree",
      text: "Prompt 12 : la rentrée",
    },
    {
      type: "quote",
      text: "Photo photoréaliste d'un bureau en bois un matin de fin août, carnet neuf ouvert, crayon taillé, [ton produit ou ton outil] posé dans le coin, lumière dorée de fin d'été par une fenêtre, feuilles encore vertes dehors. La moitié droite reste vide pour un texte. Objectif 35 mm, léger grain. Sans cartable, sans texte, sans logo.",
    },
    {
      type: "p",
      text: "Une fois ton visuel validé pour une fête, tu as la base de tout un mois de publications : la story, le post carré, la bannière de newsletter. Le découpage d'un [mois de visuels pour les réseaux sociaux](/blog/visuels-reseaux-sociaux-ia-mois) reprend cette logique d'une image mère déclinée.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les pièges des visuels de fêtes faits avec l'IA",
    },
    {
      type: "h3",
      id: "piege-prix-genere",
      text: "Le prix écrit par l'IA",
    },
    {
      type: "p",
      text: "Tu demandes « bannière de soldes avec -40 % en gros ». L'image sort avec « -4O % », un O à la place du zéro, ou un « 40 % » mal aligné sur un ruban inventé. Tu ne le vois pas sur ton téléphone, ton client le voit sur son écran.",
    },
    {
      type: "p",
      text: "Fix concret : aucun chiffre dans le prompt, la mention « sans chiffres, sans signe pourcentage » à la fin, et le prix posé à la main dans ton logiciel de mise en page. Si tu tiens au texte intégré pour une formule courte, regarde du côté d'Ideogram, dont je parle dans mon article sur le [texte lisible dans les images IA](/blog/ideogram-texte-lisible-images-ia).",
    },
    {
      type: "h3",
      id: "piege-noel-generique",
      text: "Le sapin que tout le monde a posté",
    },
    {
      type: "p",
      text: "Sapin, boules rouges, neige derrière la fenêtre, et ton produit au milieu comme un invité. Le même visuel circule chez cent autres comptes cette semaine, personne ne s'arrête.",
    },
    {
      type: "p",
      text: "Fix concret : un seul signe de saison qui vient de ton métier. Une bougie a l'orange séchée, un torréfacteur une écorce de cannelle sur un sac de jute, une fleuriste du houx coupé sur son plan de travail.",
    },
    {
      type: "h3",
      id: "piege-mauvaise-date",
      text: "La date de soldes copiée d'un autre département",
    },
    {
      type: "p",
      text: "Une boutique de Metz publie « soldes dès le 6 janvier » parce que c'est la date qu'elle a lue partout. En Moselle, les soldes d'hiver 2027 commencent le 2 janvier. Elle perd quatre jours de soldes et affiche une date fausse.",
    },
    {
      type: "p",
      text: "Fix concret : vérifie ta date sur la page soldes d'economie.gouv.fr chaque saison, et écris la date sur le visuel seulement une fois vérifiée. En ligne, tu suis les dates nationales, quel que soit le siège de ton entreprise.",
    },
    {
      type: "h3",
      id: "piege-reduction-sans-reference",
      text: "La réduction sans prix de référence",
    },
    {
      type: "p",
      text: "Le visuel crie « -50 % » et la fiche produit montre seulement le nouveau prix. Ou pire, le prix barré est celui de septembre alors que le produit était déjà remisé en décembre.",
    },
    {
      type: "p",
      text: "Fix concret : avant de faire le visuel, note pour chaque produit soldé son prix le plus bas des 30 derniers jours. C'est lui qui sert de base au pourcentage, et lui qui apparaît barré sur la fiche. Garde la capture de ta boutique en ligne de cette période, la DGCCRF recommande de conserver des justificatifs.",
    },
    {
      type: "h2",
      id: "cette-semaine",
      text: "Ce que tu peux faire avant le 25 décembre",
    },
    {
      type: "p",
      text: "Prends le prompt 1, remplace les crochets par ton produit et tes couleurs, lance quatre images, garde la meilleure. Pose une phrase courte dans la zone vide, exporte en 4:5 pour Instagram et en 16:9 pour ta newsletter. Dans la foulée, lance le prompt 4 et prépare le visuel des soldes du 6 janvier pendant que tu y es : il ne lui manquera que le prix.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Des visuels qui tiennent toute l'année",
      text: "Dans ma formation IA gratuite, on travaille le prompt image, la cohérence d'une marque d'un visuel à l'autre et la mise en page des réseaux sociaux. De quoi préparer tes fêtes de 2027 sans repartir de zéro à chaque fois.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 18 décembre 2026 la page Bercy infos « Les dates des soldes d'hiver en 2027 » (écrite le 17/12/2026), la fiche pratique de la DGCCRF sur les annonces de réduction de prix (écrite le 25/08/2026) et la documentation Nano Banana de l'API Gemini (sections Features et Limitations). Les captures ont été prises le même jour, sans accepter de cookies. Les dates des soldes d'été 2027 sont calculées d'après la règle de l'arrêté du 27 mai 2019, celles des fêtes d'après le calendrier.",
        "Les prompts 1 et 4 ont été lancés le 18 décembre 2026, traduits en anglais, avec Nano Banana 2 (google/gemini-3-pro-image) via le Vercel AI Gateway, au format 16:9, environ 0,14 $ l'image. Les deux images publiées sont des premiers jets sans retouche. Les dix autres prompts sont donnés comme base de travail. La créatrice de bougies lyonnaise est un exemple construit.",
      ],
      teste: [
        "Génération des prompts 1 (Noël) et 4 (soldes) avec Nano Banana 2",
        "Lecture des pages officielles sur les soldes 2027 et les réductions de prix",
      ],
      nonTeste: [
        "Prompts 2, 3 et 5 à 12",
        "Comparaison entre plusieurs générateurs d'images",
        "Rendu du texte intégré directement par l'IA",
      ],
      sources: [
        { label: "economie.gouv.fr, Les dates des soldes d'hiver en 2027 (17/12/2026)", href: SOLDES },
        { label: "DGCCRF, Annonces de réduction de prix : ce que vous devez savoir (25/08/2026)", href: DGCCRF },
        { label: "Google AI for Developers, Nano Banana image generation", href: GEMINI },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-18 -->
