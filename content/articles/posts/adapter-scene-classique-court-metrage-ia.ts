import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-15";
const IMG = "/images/articles/adapter-scene-classique-court-metrage-ia";
const HORLA = "https://fr.wikisource.org/wiki/Le_Horla_%28recueil,_Ollendorff_1895%29/Le_Horla";
const RELUME_ECRAN = "https://relume-editions.com/adapter-a-l-ecran/";
const DIRECTIVE = "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32006L0116";
const CIRC_15A = "https://www.copyright.gov/circs/circ15a.pdf";
const LPI_ES = "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930";
const LFDA_MX = "https://www.wipo.int/wipolex/es/legislation/details/23966";
const INPI = "https://data.inpi.fr/";

const FAQ = [
  {
    question: "Est-ce que je peux publier sur YouTube un court métrage tiré d'un roman du domaine public ?",
    answer:
      "Oui, si l'œuvre est libre dans les pays où la vidéo sera vue, et que tu pars du texte original ou d'une traduction libre. Ton film est une œuvre nouvelle, il t'appartient. Crédite l'auteur dans la description et au générique.",
  },
  {
    question: "Comment savoir si un roman est dans le domaine public ?",
    answer:
      "Trouve la date de mort exacte de l'auteur. En France, l'œuvre est libre soixante-dix ans plus tard, au 1er janvier suivant. Aux États-Unis, tout ce qui a été publié avant 1931 est libre. Vérifie ensuite chaque pays où ton film sera vu.",
  },
  {
    question: "Je peux utiliser une traduction française d'un roman anglais libre ?",
    answer:
      "Seulement si le traducteur est mort depuis plus de soixante-dix ans. Sinon, lis la traduction pour comprendre, puis écris tes propres répliques à partir de l'original.",
  },
  {
    question: "Combien de plans pour adapter une scène ?",
    answer:
      "Entre huit et douze pour une scène d'une à trois pages. Au-delà, coupe : un premier court métrage gagne à être court.",
  },
  {
    question: "Quelle scène choisir pour mon premier court métrage IA ?",
    answer:
      "Une scène avec un seul personnage, un seul lieu et pas de dialogue. La carafe vide du Horla coche les trois cases.",
  },
  {
    question: "Faut-il mentionner que le film est fait avec l'IA ?",
    answer:
      "Certains festivals et certaines plateformes le demandent dans leur règlement. Lis-le avant d'envoyer ton film, et dis-le dans la description si tu as un doute.",
  },
];

export const adapterSceneClassiqueCourtMetrageIa: Article = {
  title: "Premier court métrage IA : adapte une scène d'un classique",
  slug: "adapter-scene-classique-court-metrage-ia",
  description:
    "Une scène de trois pages, un roman libre de droits, huit à douze plans : l'exercice pour apprendre le découpage IA, et les droits à vérifier avant.",
  excerpt:
    "Adapter une scène qui existe déjà, c'est le meilleur exercice pour un premier court métrage IA. Quatre scènes libres de droits, les cinq vérifications à faire avant, et la méthode plan par plan.",
  category: "storytelling",
  tags: ["court métrage ia", "domaine public", "adaptation", "découpage", "storyboard", "droits d'auteur"],
  date: "2026-12-15",
  updatedAt: "2026-12-15",
  readingTime: 8,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/adapter-scene-classique-court-metrage-ia.webp",
  imageAlt:
    "Page Wikisource du Horla de Monsieur Guy de Maupassant, texte de 1887 dans l'édition Ollendorff de 1895, avec le début du journal du narrateur daté du 8 mai",
  keywords: [
    "adapter une scène en court métrage ia",
    "domaine public court métrage",
    "premier court métrage ia",
    "exercice découpage",
    "roman libre de droits",
  ],
  relatedSlugs: ["idees-scenario-court-metrage", "creer-storyboard-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as passé une soirée sur une idée de court métrage, tu as généré vingt plans, et au montage rien ne tient.** Dans la plupart des cas, l'histoire n'était pas finie quand tu as commencé à générer.",
    },
    {
      type: "p",
      text: "Il existe un raccourci : adapter une scène qui existe déjà. Tu ne te bats plus contre la page blanche, tu travailles le découpage, le cadre, le rythme. Et si tu choisis un texte du domaine public, tu peux publier le résultat sans demander d'autorisation.",
    },
    { type: "h2", id: "adapter-avant-inventer", text: "Pourquoi adapter avant d'inventer" },
    {
      type: "p",
      text: "Une bonne scène de roman a déjà tout ce qui manque à un premier court métrage : un début, une tension, une fin. L'auteur a fait le travail de structure. Toi, tu fais celui du réalisateur : où poser la caméra, quoi montrer, quoi couper.",
    },
    {
      type: "p",
      text: "C'est aussi un meilleur exercice pour l'IA. Les visages qui changent d'un plan à l'autre, les mains et la synchronisation des lèvres restent les zones où une génération dérape le plus. Une scène d'un roman, avec un ou deux personnages et un seul lieu, te laisse travailler ces points sans te noyer.",
    },
    {
      type: "p",
      text: "Si tu préfères partir de ta propre histoire, j'ai rangé [quinze idées de scénario de court métrage](/blog/idees-scenario-court-metrage) par contrainte de production. Ici, on fait l'inverse.",
    },
    { type: "h2", id: "quatre-scenes", text: "Quatre scènes libres de droits, prêtes à adapter" },
    {
      type: "p",
      text: "Je les ai choisies pour ce qu'elles demandent à l'image : peu de personnages, peu de décors, peu de dialogues.",
    },
    {
      type: "table",
      caption: "Quatre scènes de romans du domaine public pour un premier court métrage IA",
      headers: ["Scène", "Roman", "Personnages", "Lieux", "Dialogue"],
      rows: [
        ["La carafe vide", "Le Horla, Monsieur Guy de Maupassant (1887)", "1", "1 chambre", "aucun"],
        ["L'escalier invisible", "The Haunted Woman, Monsieur David Lindsay (1922)", "1 ou 2", "1 manoir", "très peu"],
        ["Les trois passants du quai", "The Wood Beyond the World, Monsieur William Morris (1894)", "4", "1 quai", "aucun"],
        ["L'arrivée chez Skale", "The Human Chord, Monsieur Algernon Blackwood (1910)", "2", "1 maison", "quelques répliques"],
      ],
    },
    {
      type: "p",
      text: "**La carafe vide.** Le narrateur du *Horla* écrit son journal. Un soir, il ferme sa porte à clef et remarque que sa carafe est pleine jusqu'au bouchon. Réveillé en pleine nuit, il veut boire : la carafe est vide, et personne n'a pu entrer. C'est la scène idéale pour un premier essai : un homme, une chambre, la nuit, aucune réplique. Tout passe par les plans serrés et le son.",
    },
    {
      type: "screenshot",
      src: `${IMG}-horla-carafe.webp`,
      alt: "Passage du Horla daté du 5 juillet sur Wikisource : le narrateur voit sa carafe pleine avant de se coucher, puis la trouve vide en se réveillant dans la nuit",
      caption: "Le Horla de Monsieur Guy de Maupassant sur Wikisource, l'entrée du 5 juillet. Capture du 15 décembre 2026.",
      source: HORLA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "**L'escalier invisible.** Dans *The Haunted Woman*, Isbel découvre dans un vieux manoir un escalier que les autres ne voient pas. Une seule montée suffit pour un court métrage d'une minute, et elle finit sur une question.",
    },
    {
      type: "p",
      text: "**Les trois passants du quai.** Au début de *The Wood Beyond the World*, Golden Walter voit passer sur un quai trois silhouettes étranges : un nain, une jeune femme, une dame d'une grande beauté. Aucun mot, quatre personnages, un lieu. C'est un bon test pour tenir plusieurs visages dans la même scène.",
    },
    {
      type: "p",
      text: "**L'arrivée chez Skale.** Dans *The Human Chord*, Spinrobin, un jeune employé, répond à une petite annonce et arrive dans une maison isolée des montagnes du pays de Galles. Deux personnages, quelques répliques : l'exercice pour passer au dialogue.",
    },
    { type: "h2", id: "verifier-droits", text: "Avant de générer : vérifie que la scène est vraiment libre" },
    { type: "p", text: "Cinq points à vérifier, dans cet ordre, avant le premier prompt." },
    {
      type: "ol",
      items: [
        "**L'auteur et sa date de mort.** En France, une œuvre est libre soixante-dix ans après la mort de son auteur, au 1er janvier suivant. Monsieur de Maupassant est mort en 1893, Monsieur Blackwood en 1951 : leurs livres sont libres en France.",
        "**Les pays où ton film sera vu.** Certains pays protègent plus longtemps. Le Mexique compte cent ans après la mort, l'Espagne quatre-vingts pour les auteurs morts avant décembre 1987. *The Human Chord* reste donc protégé en Espagne jusqu'à la fin de 2031. Si tu publies sur YouTube, ton film y est visible dès le premier jour.",
        `**La version du texte.** L'original est libre, une traduction récente ne l'est pas : elle est protégée soixante-dix ans après la mort de son traducteur. Pour les romans anglais, travaille depuis l'anglais ou écris tes propres répliques. Pour *Le Horla*, le texte français de Monsieur de Maupassant est libre, et il se lit sur [Wikisource](${HORLA}).`,
        "**Les adaptations antérieures.** Si la scène a déjà été filmée, le décor, la musique ou le design d'un personnage de ce film ne sont pas à toi. Tes références viennent du livre.",
        `**Les marques.** Un nom de personnage peut être déposé comme marque, même pour un livre libre. Une recherche sur [la base des marques de l'INPI](${INPI}) prend deux minutes.`,
      ],
    },
    {
      type: "p",
      text: "Note tout ça dans un fichier daté, dans le dossier du projet. Si un festival te demande d'où vient ton histoire, tu as la réponse.",
    },
    { type: "h2", id: "exercice-pas-a-pas", text: "L'exercice, pas à pas" },
    {
      type: "p",
      text: "**Recopie la scène, puis réécris-la en script.** Garde les actions, coupe les pensées qui ne se filment pas. Pour *Le Horla*, « il allume une bougie et soulève la carafe au-dessus de son verre » se filme. « Il sentait une présence » ne se filme pas tel quel : c'est un son, un rideau qui bouge, un regard.",
    },
    {
      type: "p",
      text: "**Découpe en huit à douze plans.** Un plan large pour situer, des plans serrés pour la tension, un plan final qui répond à la question de la scène. Pour la méthode, mon guide pour [créer un storyboard avec l'IA](/blog/creer-storyboard-ia) détaille chaque étape.",
    },
    {
      type: "p",
      text: "**Écris la fiche du personnage avec les mots de l'auteur.** Relève ce que le texte dit de son âge, de ses vêtements, de sa lumière. C'est ta référence pour garder le même visage d'un plan à l'autre.",
    },
    {
      type: "p",
      text: "**Génère, monte, compare.** Une fois ton film monté, relis la scène du livre. Tu verras tout de suite ce que tu as gagné et ce que tu as perdu. C'est là que tu apprends le plus.",
    },
    {
      type: "quote",
      text: "Commence par la carafe vide. Un seul personnage, aucun dialogue, un décor : si ta séquence tient en dix plans, tu es prêt pour une scène à deux.",
    },
    { type: "h2", id: "aller-plus-loin", text: "Et pour adapter un roman entier" },
    {
      type: "p",
      text: `Si tu veux aller plus loin et adapter un roman entier, en short drama ou en série, la maison d'édition Relume a écrit un guide pour [adapter un classique à l'écran, étape par étape](${RELUME_ECRAN}), avec ScreenWeaver. Ses traductions sont protégées, mais chaque fiche de livre indique les pays où l'original est encore protégé, ce qui t'évite une partie des recherches.`,
    },
    {
      type: "screenshot",
      src: `${IMG}-relume-ecran.webp`,
      alt: "Page Adapter un classique à l'écran de Relume, qui explique que les romans du catalogue sont dans le domaine public et peuvent devenir un short drama, un film ou une série",
      caption: "Relume, page Adapter un classique à l'écran. Capture du 15 décembre 2026.",
      source: RELUME_ECRAN,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "cta",
      variant: "formation",
      title: "Ton premier court métrage, plan par plan",
      text: "Dans ma formation IA gratuite, on travaille le découpage, la cohérence des personnages et le montage. C'est exactement ce que cet exercice te fait pratiquer.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 15 décembre 2026 le texte du Horla sur Wikisource (édition Ollendorff de 1895), la directive européenne 2006/116/CE, la circulaire 15a du U.S. Copyright Office, la loi espagnole sur la propriété intellectuelle (disposition transitoire quatrième) et la loi fédérale mexicaine sur le droit d'auteur (article 29). Les captures ont été prises le même jour.",
        "Relume, la maison d'édition citée en fin d'article, est un projet de Frank Houbre, comme ce blog. Je ne suis pas juriste : pour une diffusion commerciale ou une vente à une chaîne, fais vérifier les droits par un avocat en propriété intellectuelle.",
      ],
      teste: ["Lecture des textes de loi et du texte du Horla cités"],
      nonTeste: ["Règlements des festivals sur la mention de l'IA, qui changent d'un festival à l'autre"],
      sources: [
        { label: "Union européenne, directive 2006/116/CE (12/12/2006)", href: DIRECTIVE },
        { label: "U.S. Copyright Office, Circular 15a, Duration of Copyright", href: CIRC_15A },
        { label: "Espagne, Ley de Propiedad Intelectual (BOE)", href: LPI_ES },
        { label: "Mexique, Ley Federal del Derecho de Autor (WIPO Lex)", href: LFDA_MX },
        { label: "Wikisource, Le Horla (édition Ollendorff, 1895)", href: HORLA },
        { label: "Relume, Adapter un classique à l'écran", href: RELUME_ECRAN },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-15 -->
