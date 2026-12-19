import type { Article } from "@/lib/types/article";

const LOST_GARDEN = "https://www.lostgarden.world/fr/making-of-lost-garden-episode-1";
const DAVINCI = "https://www.blackmagicdesign.com/products/davinciresolve";

const FAQ = [
  {
    question: "C'est quoi une bible d'univers pour un film IA ?",
    answer:
      "Un document court (4 à 6 pages) qui fige ce qui ne doit pas bouger entre tes plans : palette de couleurs et teintes interdites, règles de lumière, textures autorisées, planches personnages multi-angles et bornes de cadrage. Ce n'est pas un moodboard d'inspiration, c'est une règle de tri.",
  },
  {
    question: "Quelle différence entre une bible d'univers et un simple moodboard ?",
    answer:
      "Un moodboard rassemble des images que tu aimes pour explorer. Une bible décide ce que tu refuses. Sur un générateur IA qui produit vite des centaines de variantes, savoir dire non en cinq secondes évite de mélanger trois styles différents dans une même scène.",
  },
  {
    question: "Faut-il écrire la bible avant ou après le scénario ?",
    answer:
      "Après le premier jet du scénario. L'histoire définit d'abord les lieux, l'atmosphère et les émotions nécessaires. La bible traduit ensuite ces besoins en contraintes visuelles précises avant d'ouvrir le moindre générateur d'images.",
  },
  {
    question: "Combien de couleurs mettre dans la palette d'une bible ?",
    answer:
      "Trois teintes dominantes et une couleur d'accent rare suffisent pour un court-métrage ou une série courte. Ajoute surtout deux ou trois couleurs explicitement interdites (par exemple les néons magenta ou le soleil jaune si ton décor est souterrain).",
  },
  {
    question: "Une planche personnage est-elle indispensable pour les rôles secondaires ?",
    answer:
      "Oui dès qu'un personnage apparaît dans plus de deux plans ou change d'angle. Sans vue de face, de trois-quarts, de profil et de dos, chaque nouveau plan force le modèle à réinventer les proportions et les détails du costume.",
  },
  {
    question: "Comment garder la bible utile quand on mélange plusieurs outils vidéo ?",
    answer:
      "Verrouille d'abord tes images clés sur les mêmes références visuelles. Puis ajoute à la fin de la bible deux lignes pour la post-production : niveau de contraste des noirs, grain film commun et signature sonore du lieu.",
  },
];

export const bibleUniversFilmIaMethode: Article = {
  title: "Bible d'univers IA : cadrer le style avant le 1er plan",
  slug: "bible-univers-film-ia-methode",
  description:
    "Construis une bible d'univers IA exploitable : palette plafonnée, lois de lumière, planches personnages et test de rejet avant ta première génération.",
  excerpt:
    "Un générateur t'ouvre cent styles par minute. Voici comment écrire une bible d'univers courte qui sert de filtre de rejet avant de lancer ton premier plan.",
  category: "workflow-creatif",
  tags: ["bible univers", "direction artistique", "cohérence visuelle", "film ia", "workflow"],
  date: "2026-12-19",
  updatedAt: "2026-12-19",
  readingTime: 8,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/bible-univers-film-ia-methode.webp",
  imageAlt:
    "Bureau en bois d'un réalisateur en soirée éclairé par une lampe chaude, avec croquis de personnages imprimés, nuanciers bleu ardoise et gris pierre posés à côté d'un ordinateur",
  keywords: [
    "bible univers film ia",
    "direction artistique ia",
    "cohérence visuelle série ia",
    "palette film ia",
    "planches personnages ia",
  ],
  relatedSlugs: ["personnage-coherent-ia", "decors-cinema-ia", "raccord-continuite-plans-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Un court-métrage IA rate rarement parce qu'un plan est laid.** Il rate quand dix beaux plans s'enchaînent sans appartenir au même film. Une lumière solaire ici, un néon cyan deux coupes plus tard, un visage qui passe de la 2D mate au plastique 3D : le spectateur sort du récit en une minute.",
    },
    {
      type: "p",
      text: "La réponse ne tient pas dans un prompt plus long. Elle tient dans une bible d'univers courte écrite avant la première génération. Ce guide te donne la structure exacte en cinq blocs que j'ai utilisée sur les deux épisodes de Lost Garden ([voir le making-of de l'épisode 1](" + LOST_GARDEN + ")).",
    },
    {
      type: "h2",
      id: "pourquoi-un-filtre",
      text: "Une bible sert d'abord à refuser des images",
    },
    {
      type: "p",
      text: "Un moodboard classique ouvre des pistes. En création générative, tu n'as pas besoin de plus de pistes : un modèle d'images t'en propose déjà des dizaines à chaque clic. Tu as besoin d'une barrière claire pour jeter une image réussie qui trahit ton monde.",
    },
    {
      type: "p",
      text: "Avant de poser une seule génération, écris ton document sur quatre à six pages maximum. Il doit rester ouvert à côté de ton écran pendant toute la production, pas dormir dans un dossier de pré-production.",
    },
    {
      type: "h2",
      id: "cinq-blocs",
      text: "Les cinq blocs d'une bible exploitable",
    },
    {
      type: "h3",
      id: "palette",
      text: "1. Trois couleurs dominantes et une liste d'interdits",
    },
    {
      type: "p",
      text: "Plafonne ta palette à trois teintes dominantes et une couleur d'accent réservée aux moments clés. Note ensuite deux ou trois couleurs interdites. Dès qu'une image glisse vers une teinte bannie dans un reflet ou un arrière-plan, tu la rejettes sans hésiter.",
    },
    {
      type: "h3",
      id: "lumiere",
      text: "2. Des lois de lumière fixes",
    },
    {
      type: "p",
      text: "Fixe l'origine habituelle de la lumière (fenêtre couverte, lampe pratique, brume diffuse), la dureté des ombres et le niveau de tes noirs. Si tu as besoin de vocabulaire concret pour traduire ces choix, appuie-toi sur [le guide lumière cinéma et ambiances](/blog/lumiere-cinema-ambiances-images-ia).",
    },
    {
      type: "h3",
      id: "personnages",
      text: "3. Des planches personnages complètes",
    },
    {
      type: "p",
      text: "C'est le poste le plus rentable de toute la préparation. Prépare pour chaque personnage récurrent une vue de face, une de trois-quarts, un profil, un dos et une silhouette en pied sur fond neutre. Un seul portrait réussi ne suffit jamais dès que la caméra tourne. Retrouve le protocole détaillé dans [garder un personnage cohérent en IA](/blog/personnage-coherent-ia) et [stabiliser un personnage sur plusieurs plans](/blog/stabilite-personnage-multi-plans).",
    },
    {
      type: "h3",
      id: "matieres",
      text: "4. Trois textures autorisées, trois textures refusées",
    },
    {
      type: "p",
      text: "Les modèles ajoutent naturellement des ornements, des reflets brillants et des coutures complexes qui se mettent ensuite à trembler en vidéo. Nomme ce que ton monde accepte (pierre humide, laine mate, métal brossé) et ce qu'il refuse (chrome miroir, peau cireuse, micro-motifs).",
    },
    {
      type: "h3",
      id: "optiques",
      text: "5. Des bornes de focale et de mouvement",
    },
    {
      type: "p",
      text: "Décide dès le départ quelles focales appartiennent au film : 24 mm pour l'espace, 35 mm pour l'action à hauteur humaine, 85 mm pour les visages calmes. C'est ce cadre qui évite d'empiler un fisheye gratuit entre deux plans posés. Pour bâtir les lieux de façon cohérente, complète avec [les décors cinéma en IA](/blog/decors-cinema-ia).",
    },
    {
      type: "h2",
      id: "test-cinq-secondes",
      text: "Le test de rejet en cinq secondes",
    },
    {
      type: "p",
      text: "Avant d'animer une image clé, passe-la au crible de quatre vérifications simples :",
    },
    {
      type: "ul",
      items: [
        "En miniature sur téléphone, la silhouette se lit-elle immédiatement ?",
        "Une couleur interdite apparaît-elle dans un coin ou un reflet ?",
        "Posée à côté du plan précédent, l'image appartient-elle au même lieu ?",
        "Ce plan sert-il vraiment l'intention écrite dans le scénario ?",
      ],
    },
    {
      type: "p",
      text: "Si l'image rate deux points sur quatre, ne perds pas vingt minutes à la bricoler. Repars de la référence propre.",
    },
    {
      type: "h2",
      id: "lien-postprod",
      text: "Fermer la boucle en post-production",
    },
    {
      type: "p",
      text: "Termine ta bible par deux lignes pour le montage : température cible, niveau du plancher des noirs, grain film commun et ambiance sonore de fond. Ces deux lignes soudent des plans sortis de moteurs vidéo différents dans un outil comme [DaVinci Resolve](" + DAVINCI + ") (page officielle Blackmagic Design).",
    },
    {
      type: "p",
      text: "Tu peux compléter ce maillage avec [le guide de raccord et continuité des plans IA](/blog/raccord-continuite-plans-ia).",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre toute la chaîne, de la bible au film fini",
      text: "Découvre la méthode complète de pré-production, cohérence visuelle, montage et finition dans le catalogue Studio Frank Houbre.",
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-19 -->
