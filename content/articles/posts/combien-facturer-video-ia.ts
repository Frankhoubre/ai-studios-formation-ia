import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-24";
const IMG = "/images/articles/combien-facturer-video-ia";
const CODEUR_VIDEASTE = "https://www.codeur.com/videaste/tarif";
const CODEUR_MONTEUR = "https://www.codeur.com/monteur-video/tarif";
const RUNWAY_TARIFS = "https://runwayml.com/pricing";

const FAQ = [
  {
    question: "Combien coûte une vidéo IA de 30 secondes ?",
    answer:
      "Avec mon calcul, une pub de 30 secondes demande environ 2,5 jours de travail : 438 € HT à 175 € la journée (le tarif d'un vidéaste confirmé sur Codeur en décembre 2026), 875 € HT à 350 €. Les crédits de génération pèsent une vingtaine de dollars. Les droits de diffusion en publicité payante se chiffrent en plus, sur une ligne séparée.",
  },
  {
    question: "Faut-il facturer une vidéo IA à la seconde ?",
    answer:
      "Non. Le travail ne suit pas la durée : le brief, le storyboard et les révisions coûtent presque autant pour 15 secondes que pour 30. Le prix par seconde sert seulement à vérifier un devis après coup. Dans mes exemples, il passe de 35 € la seconde pour une vidéo de 15 secondes à 16 € pour un clip de 3 minutes.",
  },
  {
    question: "Quel TJM pour un vidéaste qui travaille avec l'IA ?",
    answer:
      "Le 24 décembre 2026, Codeur affiche un TJM moyen de 160 € pour les vidéastes (84 € débutant, 119 € junior, 175 € confirmé, 259 € senior) et de 100 € pour les monteurs vidéo. C'est le bas du marché : une plateforme à volume où chaque projet reçoit une dizaine de devis en 48 heures. En direct ou sur des plateformes orientées entreprise, les tarifs affichés sont plus hauts.",
  },
  {
    question: "Doit-on dire au client que la vidéo est faite avec l'IA ?",
    answer:
      "Oui, dans le devis et dans le contrat. Le client doit savoir quels plans sont générés, avec quels outils, et ce que ça implique pour ses droits sur les images. Le cacher ne fait pas monter le prix, et le jour où il le découvre, tu perds le client.",
  },
  {
    question: "Faut-il refacturer l'abonnement aux outils IA ?",
    answer:
      "Je l'intègre au prix au lieu de le détailler. Une vidéo de 30 secondes consomme une vingtaine de dollars de crédits Runway au forfait Pro annuel : le montrer sur le devis pousse le client à penser que la vidéo vaut vingt dollars. Les frais externes réels et identifiables (musique sous licence, voix d'un comédien) se refacturent, eux, au réel.",
  },
  {
    question: "Combien facturer des vidéos IA récurrentes chaque mois ?",
    answer:
      "Compte les jours réels sur un mois type, puis enlève ce que tu ne refais pas à chaque vidéo : charte, personnages, sons, gabarit de montage. Dans mon exemple, quatre vidéos verticales de 15 secondes par mois tiennent en 5 jours au lieu de 6, soit 1 750 € HT à 350 € la journée, avec un engagement de trois mois minimum.",
  },
];

export const combienFacturerVideoIa: Article = {
  title: "Combien facturer une vidéo IA en 2026 : le calcul",
  slug: "combien-facturer-video-ia",
  description:
    "Crédits, jours de travail, droits de diffusion : la méthode pour chiffrer une vidéo IA, avec les TJM vidéastes de décembre 2026 et 4 devis calculés.",
  excerpt:
    "Une pub de 30 secondes consomme une vingtaine de dollars de crédits et deux jours et demi de travail. Voici comment passer de ces deux chiffres à un devis que tu peux défendre.",
  category: "business-creatif",
  tags: ["Prix", "Devis", "Vidéo IA", "Freelance", "TJM"],
  date: "2026-12-24",
  updatedAt: "2026-12-24",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/combien-facturer-video-ia.webp",
  imageAlt:
    "Dans l'atelier d'une chocolaterie artisanale au petit matin, une chocolatière aux cheveux auburn en tablier taché lit un devis imprimé pendant qu'un vidéaste barbu en bonnet, assis sur une caisse, lui montre une ligne, un ordinateur ouvert à côté sur une image de chocolat qui coule",
  keywords: [
    "prix vidéo ia",
    "tarif vidéo ia",
    "combien facturer une vidéo ia",
    "devis vidéo ia",
    "tjm vidéaste",
  ],
  relatedSlugs: [
    "fixer-prix-creation-ia-grille",
    "vendre-videos-ia",
    "contrat-video-ia-client",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Une pub de 30 secondes générée avec Runway consomme une vingtaine de dollars de crédits.** Le client le sait, ou il s'en doute, et c'est ce chiffre qu'il a en tête quand il ouvre ton devis à 875 €. Si tu ne sais pas expliquer d'où viennent les 855 € restants, tu baisses ton prix au premier coup de fil.",
    },
    {
      type: "p",
      text: "Voici le calcul complet : le coût machine réel, les tarifs journaliers relevés le 24 décembre 2026, le nombre de jours par format, la ligne des droits de diffusion, puis quatre devis chiffrés, de la vidéo verticale de 15 secondes au clip de 3 minutes.",
    },
    {
      type: "p",
      text: "La logique générale (valeur, forfait, prix affiché ou devis) est déjà dans [ma grille tarifaire pour la création IA](/blog/fixer-prix-creation-ia-grille). Ici, on ne parle que de vidéo, avec des montants. Refais le calcul avec tes propres chiffres : aucune grille officielle n'existe pour la vidéo générée, et mes jours de travail ne seront pas les tiens.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que tu factures vraiment dans une vidéo IA",
    },
    {
      type: "h3",
      text: "Le coût machine pèse moins que tu crois",
    },
    {
      type: "p",
      text: "Prenons Runway, parce que sa page de tarifs convertit les crédits en secondes. Le 24 décembre 2026, le forfait Pro coûte 28 $ par mois en facturation annuelle (35 $ au mois) pour 2 250 crédits, et Runway indique que ces crédits donnent 187 secondes de Gen-4.5, à 12 crédits la seconde. Le forfait Max, à 76 $ par mois facturé à l'année, donne 9 500 crédits, soit 791 secondes de Gen-4.5.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-tarifs.webp`,
      alt: "Page de tarifs Runway avec quatre forfaits facturés à l'année : Free à 0 $ et 125 crédits, Standard à 12 $ par mois et 625 crédits, Pro à 28 $ par mois et 2250 crédits, Max à 76 $ par mois et 9500 crédits",
      caption: "Les forfaits Runway en facturation annuelle, consultés le 24 décembre 2026.",
      source: RUNWAY_TARIFS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 370,
    },
    {
      type: "p",
      text: "Une seconde générée revient donc à environ 0,15 $ au forfait Pro et 0,10 $ au forfait Max. Mais tu ne gardes pas tout ce que tu génères. Dans mes calculs, je pars de quatre secondes générées pour une seconde gardée au montage. C'est une hypothèse : refais le compte sur ton dernier projet en divisant les secondes générées par la durée finale, et remplace mon 4 par ton chiffre.",
    },
    {
      type: "p",
      text: "Avec ce ratio, une pub de 30 secondes demande 120 secondes générées, soit 18 $ de crédits au forfait Pro. Même en doublant pour les images de référence et les essais, tu restes sous les 40 $. Le prix d'une vidéo IA, c'est ton temps, à plus de 95 %.",
    },
    {
      type: "h3",
      text: "Les tarifs de référence du marché vidéo",
    },
    {
      type: "p",
      text: "Pour fixer la valeur d'une journée, il faut un repère public. Le plus détaillé que j'ai trouvé est celui de Codeur, une place de marché française de freelances. Sa [page de tarifs des vidéastes](https://www.codeur.com/videaste/tarif) affiche, au 24 décembre 2026, un TJM moyen de 160 € (relevé en décembre 2026) et un détail par niveau : 84 € pour un débutant, 119 € pour un junior, 175 € pour un confirmé, 259 € pour un senior.",
    },
    {
      type: "screenshot",
      src: `${IMG}-codeur-niveaux.webp`,
      alt: "Page Codeur Tarif moyen de nos vidéastes avec le tableau TJM des vidéastes débutants à experts : débutant 84 €, junior 119 €, confirmé 175 €, senior 259 €, et en dessous un budget moyen de 616 € sur les projets déposés en décembre 2026 et 10 devis reçus en 48 heures",
      caption: "Les TJM des vidéastes et le budget moyen des projets sur Codeur, consultés le 24 décembre 2026.",
      source: CODEUR_VIDEASTE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 910,
    },
    {
      type: "p",
      text: "La même page donne un budget moyen de 616 € pour les projets de vidéastes déposés en décembre 2026, avec 10 devis reçus en 48 heures en moyenne. Dix devis pour un seul projet, forcément, ça tire les tarifs vers le bas. Chez les monteurs vidéo, c'est encore plus serré : 100 € de TJM moyen, de 42 € pour un débutant à 140 € pour un senior, et 349 € de budget moyen par projet.",
    },
    {
      type: "screenshot",
      src: `${IMG}-codeur-monteur.webp`,
      alt: "Page Codeur des tarifs de monteurs vidéo avec le tableau des TJM : débutant 42 €, junior 70 €, confirmé 105 €, senior 140 €, puis un budget moyen de 349 € sur les projets déposés en décembre 2026 et 12 devis reçus en 48 heures",
      caption: "Les TJM des monteurs vidéo sur Codeur, consultés le 24 décembre 2026.",
      source: CODEUR_MONTEUR,
      capturedAt: CAPTURE,
      width: 1280,
      height: 910,
    },
    {
      type: "p",
      text: "Lis ces chiffres comme un plancher. Une place de marché à volume tire les prix vers le bas, et un client qui passe par toi en direct ne compare pas dix devis dans la journée. L'écart entre plateformes, et entre plateforme et prospection directe, est détaillé dans [le guide pour vendre des vidéos IA](/blog/vendre-videos-ia). Dans mes exemples, je calcule à deux niveaux : 175 €, le confirmé de Codeur, et 350 €, un tarif d'indépendant qui trouve ses clients lui-même.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Calculer le prix d'une vidéo IA en 5 étapes",
    },
    {
      type: "p",
      text: "Le tableau applique la méthode à quatre formats courants. Les jours de travail sont mes estimations à moi : chronomètre ton prochain projet et corrige-les. La colonne crédits utilise le ratio de 4 pour 1 et le tarif Gen-4.5 du forfait Pro, sauf pour le clip, qui dépasse le quota mensuel du Pro.",
    },
    {
      type: "table",
      caption: "Quatre devis de vidéo IA calculés (prix HT, crédits Runway Gen-4.5 au 24/12/2026)",
      headers: ["Format", "Secondes générées", "Crédits", "Jours de travail", "À 175 € / jour", "À 350 € / jour"],
      rows: [
        ["Vidéo verticale 15 s", "60 s", "9 $", "1,5", "263 €", "525 €"],
        ["Pub produit 30 s", "120 s", "18 $", "2,5", "438 €", "875 €"],
        ["Vidéo explicative 60 s avec voix off", "240 s", "36 $", "4", "700 €", "1 400 €"],
        ["Clip musical 3 min", "720 s", "69 $ (forfait Max)", "8", "1 400 €", "2 800 €"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Découpe le projet en tâches.** Brief et script, storyboard et images de référence, génération et tri, montage avec son et étalonnage, révisions. Chaque tâche reçoit un nombre de demi-journées.",
        "**Compte les révisions comme une tâche.** Deux tours inclus, c'est une demi-journée sur une pub de 30 secondes. Écris le nombre de tours dans le devis, et le prix d'un tour supplémentaire.",
        "**Multiplie par ton TJM.** Celui que tu tiens aujourd'hui face à un client, sans arrondir vers le haut. Si tu débutes, pars du confirmé de Codeur et monte dès que ton portfolio suit.",
        "**Vérifie que tes crédits tiennent dans ton forfait.** Le clip de 3 minutes demande 720 secondes générées, quatre fois le quota mensuel du Pro. Il faut passer au Max ou acheter des crédits en plus, et ce surcoût doit entrer dans le prix.",
        "**Ajoute les droits et les frais externes sur des lignes séparées.** Diffusion en publicité payante, durée, territoires, musique sous licence, voix d'un comédien : chaque élément a sa ligne, pour que le client voie ce qu'il achète.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant d'envoyer le devis, divise le total par la durée finale en secondes. Si le prix par seconde de ta vidéo de 15 secondes est plus bas que celui de ton clip de 3 minutes, tu as oublié des tâches fixes (brief, storyboard, révisions) dans le petit format.",
    },
    {
      type: "h3",
      text: "Un exemple de devis : la pub de 30 secondes d'une chocolaterie",
    },
    {
      type: "p",
      text: "Exemple construit pour l'article : une chocolaterie artisanale veut une pub de 30 secondes pour ses tablettes de Noël, diffusée sur Instagram et sur son site. Voici le devis à 350 € la journée, ligne par ligne.",
    },
    {
      type: "table",
      caption: "Devis d'exemple, pub produit de 30 secondes (prix HT)",
      headers: ["Ligne", "Temps", "Montant"],
      rows: [
        ["Brief, script et découpage", "0,5 jour", "175 €"],
        ["Storyboard et images de référence du produit", "0,5 jour", "175 €"],
        ["Génération et tri des plans", "0,5 jour", "175 €"],
        ["Montage, son, étalonnage, export 16:9 et 9:16", "0,5 jour", "175 €"],
        ["Deux tours de révision", "0,5 jour", "175 €"],
        ["Total, diffusion organique (site et réseaux)", "2,5 jours", "875 €"],
        ["Option : diffusion en publicité payante, 12 mois", "", "ligne séparée"],
      ],
    },
    {
      type: "p",
      text: "Les crédits n'apparaissent pas. Je les intègre au prix, parce qu'une ligne « crédits IA : 18 $ » fait croire au client que le reste est du vent. La musique, elle, se refacture au réel si tu passes par une banque payante, et ses conditions se vérifient avant le montage : [le point sur les droits de la musique IA](/blog/musique-ia-droits-videos) t'évite une vidéo bloquée après livraison.",
    },
    {
      type: "h3",
      text: "La ligne des droits de diffusion",
    },
    {
      type: "p",
      text: "Une même vidéo ne vaut pas la même chose postée sur le compte Instagram d'une boutique et poussée en publicité payante pendant un an. Je chiffre la diffusion payante entre un quart et la moitié du prix de base, selon la durée et le nombre de pays. C'est mon repère d'indépendant, aucune norme ne fixe ce pourcentage. Mets la ligne quand même, avec une durée et un périmètre écrits.",
    },
    {
      type: "p",
      text: "Côté vidéo IA, il y a une difficulté en plus : les droits sur les plans générés ne sont pas aussi nets que sur un tournage. Ce que tu cèdes, ce que tu garantis et ce que tu ne peux pas garantir se règle dans le contrat. Le détail est dans [l'article sur le contrat de vidéo IA](/blog/contrat-video-ia-client), à lire avant d'envoyer ton premier devis avec une option de diffusion payante.",
    },
    {
      type: "h3",
      text: "Le forfait mensuel pour les vidéos récurrentes",
    },
    {
      type: "p",
      text: "Quatre vidéos verticales de 15 secondes par mois, ça fait 6 jours si tu les comptes une par une. Mais la charte, le personnage, les sons et le gabarit de montage se préparent une seule fois. Dans mon exemple, le mois descend à 5 jours, soit 1 750 € HT à 350 € la journée. Je demande alors un engagement de trois mois : le premier mois installe les éléments récurrents, les deux suivants en profitent.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs de prix qui coûtent le plus",
    },
    {
      type: "h3",
      text: "Erreur 1 : vendre à la seconde",
    },
    {
      type: "p",
      text: "Symptôme : tu affiches 20 € la seconde, et le client te demande une version de 10 secondes à 200 €. Sauf que le brief, le storyboard et les révisions prennent presque le même temps. Dans mon tableau, la vidéo de 15 secondes ressort à 35 € la seconde et le clip de 3 minutes à 16 €. Fix concret : vends un format avec un prix, et garde le prix par seconde pour toi, comme outil de contrôle.",
    },
    {
      type: "h3",
      text: "Erreur 2 : oublier les générations ratées",
    },
    {
      type: "p",
      text: "Symptôme : tu as calculé tes crédits sur la durée finale, et tu as tout épuisé à mi-projet. Un plan propre de 3 secondes sort rarement du premier coup, et un personnage qui doit rester le même sur dix plans demande encore plus d'essais. Fix concret : mesure ton ratio de secondes générées par seconde gardée sur deux projets, et budgète tes crédits avec ce ratio, pas avec la durée livrée.",
    },
    {
      type: "h3",
      text: "Erreur 3 : s'aligner sur le devis le moins cher de la plateforme",
    },
    {
      type: "p",
      text: "Symptôme : sur une place de marché, tu vois passer des devis à 200 € pour une vidéo et tu t'alignes. Tu te retrouves à faire des pubs de 30 secondes à 80 € la journée. Fix concret : utilise la plateforme pour tes premiers projets et tes premiers avis clients, puis déplace ta prospection vers le direct, où personne ne reçoit dix devis en 48 heures.",
    },
    {
      type: "h3",
      text: "Erreur 4 : offrir la diffusion publicitaire",
    },
    {
      type: "p",
      text: "Symptôme : le devis dit « vidéo livrée », sans périmètre. Six mois plus tard, ta pub tourne en sponsorisé dans trois pays et tu n'as rien facturé de plus. Fix concret : écris dans le devis les supports, la durée et les territoires couverts par le prix de base, et chiffre tout le reste en option.",
    },
    {
      type: "p",
      text: "Pour ton prochain devis, reprends le tableau du dessus avec tes trois chiffres à toi : ton ratio de génération, tes jours réels et ton TJM. Si le total te fait peur, regarde ton portfolio avant de toucher au prix : c'est lui qui doit le justifier, avec [ta bande démo de vidéo IA](/blog/showreel-video-ia) en porte d'entrée.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Jeter moins de générations, garder ta marge",
      text: "Dans ma formation IA gratuite, on travaille le storyboard avant la génération et la cohérence d'un personnage sur plusieurs plans. C'est ce qui fait baisser ton ratio de secondes jetées, donc tes jours de travail, à prix de vente égal.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relevé le 24 décembre 2026 les pages de tarifs Codeur des vidéastes et des monteurs vidéo (TJM relevés en décembre 2026, budgets moyens des projets déposés en décembre 2026) et la page de tarifs de Runway (forfaits en facturation annuelle, conversion des crédits en secondes de Gen-4.5, 12 crédits par seconde). Les captures ont été prises le même jour, sans accepter les cookies.",
        "Le ratio de quatre secondes générées par seconde gardée, les jours de travail par format, les deux TJM de calcul (175 € et 350 €), la fourchette de la ligne de diffusion payante et l'exemple de la chocolaterie sont des hypothèses et des repères personnels, construits pour illustrer la méthode. Aucune grille officielle des prix de la vidéo IA n'existe.",
      ],
      teste: [
        "Relevé des TJM et budgets moyens affichés par Codeur",
        "Relevé des forfaits et de la conversion crédits / secondes de Runway",
        "Calcul des quatre devis à partir de ces chiffres",
      ],
      nonTeste: [
        "Tarifs constatés hors place de marché (devis d'agences, prospection directe)",
        "Coût en crédits d'autres générateurs vidéo",
      ],
      sources: [
        { label: "Codeur, Tarif moyen de nos vidéastes (consulté le 24/12/2026)", href: CODEUR_VIDEASTE },
        { label: "Codeur, Tarif moyen de nos monteurs vidéo (consulté le 24/12/2026)", href: CODEUR_MONTEUR },
        { label: "Runway, Pricing (consulté le 24/12/2026)", href: RUNWAY_TARIFS },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-24 -->
