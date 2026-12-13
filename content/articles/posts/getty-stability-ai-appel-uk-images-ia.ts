import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-13";
const IMG = "/images/articles/getty-stability-ai-appel-uk-images-ia";
const JUGEMENT = "https://caselaw.nationalarchives.gov.uk/ewca/civ/2026/1599";
const BRISTOWS =
  "https://inquisitiveminds.bristows.com/post/102oef8/rapid-reaction-court-of-appeal-upholds-high-court-decision-in-getty-images-v-sta";

export const gettyStabilityAiAppelUkImagesIa: Article = {
  title: "Getty perd en appel contre Stability AI : ce que ça dit",
  slug: "getty-stability-ai-appel-uk-images-ia",
  description:
    "La cour d'appel anglaise rejette Getty : les poids de Stable Diffusion ne copient pas ses photos. Ce que la décision règle, et ce qu'elle laisse ouvert.",
  excerpt:
    "Le 10 décembre 2026, la cour d'appel d'Angleterre a rejeté le recours de Getty Images contre Stability AI. Les poids d'un modèle téléchargé ne sont ni un objet ni une copie des photos. Ce que ça change pour toi qui crées avec l'IA, et ce que la cour n'a pas tranché.",
  category: "business-creatif",
  tags: ["Actualités IA", "droit d'auteur", "stable diffusion", "getty images", "entraînement ia"],
  date: "2026-12-13",
  updatedAt: "2026-12-13",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/getty-stability-ai-appel-uk-images-ia.webp",
  imageAlt:
    "Une personne penchée sur une table près d'une fenêtre aux toits de Londres examine à la loupe des tirages photo posés à côté d'un épais livre de droit",
  keywords: ["getty images stability ai", "getty stability appel", "stable diffusion droit d'auteur", "entraînement ia droit d'auteur", "poids modèle ia copie"],
  relatedSlugs: ["etsy-ia-entrainement-creations-vendeurs", "robots-txt-entrainement-ia-createurs", "musique-ia-droits-videos"],
  faq: [
    {
      question: "Qu'a décidé la cour d'appel dans l'affaire Getty contre Stability AI ?",
      answer:
        "Le 10 décembre 2026, elle a rejeté à l'unanimité l'appel de Getty Images. Les poids de Stable Diffusion téléchargés au Royaume-Uni ne sont pas un « article » au sens de la loi, et ne contiennent de toute façon aucune copie des photos de Getty.",
    },
    {
      question: "Est-ce que ça veut dire qu'entraîner une IA sur des photos est légal ?",
      answer:
        "Non, la cour ne l'a pas dit. Getty avait abandonné sa demande sur l'entraînement au procès, faute de preuve que l'entraînement avait eu lieu au Royaume-Uni. La question n'a donc pas été jugée.",
    },
    {
      question: "Pourquoi les poids du modèle ne sont-ils pas une copie ?",
      answer:
        "Getty a lui-même admis que Stable Diffusion ne contient aucune copie de tout ou partie substantielle de ses œuvres. Le jugement rappelle que les poids de la version 1 pèsent 3,44 Go, contre 220 To pour le jeu de données LAION-5B.",
    },
    {
      question: "Cette décision s'applique-t-elle en France ?",
      answer:
        "Non. C'est du droit anglais, et la cour insiste sur le fait que le droit d'auteur est territorial. En France et dans l'Union européenne, ce sont d'autres textes et d'autres juges.",
    },
    {
      question: "Qu'est-ce qui reste ouvert après ce jugement ?",
      answer:
        "Getty n'a pas plaidé la communication au public des poids mis en ligne sur Hugging Face, donc ce terrain n'est pas tranché. Et la cour souligne que d'autres demandes, sur d'autres faits, comme un modèle qui aurait mémorisé des images, pourraient aboutir autrement.",
    },
    {
      question: "Qu'est-ce que ça change pour un créatif qui utilise l'IA ?",
      answer:
        "Pas grand-chose dans ta pratique quotidienne. Le vrai risque reste dans ce que tu génères : une image qui reproduit une œuvre, un logo ou un filigrane connu peut toujours poser problème.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**Le 10 décembre 2026, la cour d'appel d'Angleterre et du pays de Galles a rejeté l'appel de Getty Images contre Stability AI, l'éditeur de Stable Diffusion.** Pour les trois juges, les poids d'un modèle d'IA téléchargés au Royaume-Uni ne sont pas un objet au sens de la loi, et ne contiennent de toute façon aucune copie des photos de Getty. C'est une victoire nette pour Stability. Mais si tu en conclus qu'entraîner une IA sur des images protégées est désormais permis, tu te trompes : la cour ne l'a pas jugé.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [le jugement complet publié par les Archives nationales britanniques](" + JUGEMENT + "), référence [2026] EWCA Civ 1599, et sur [l'analyse du cabinet d'avocats Bristows du 10 décembre](" + BRISTOWS + "), lus le 13 décembre.",
    },
    { type: "h2", id: "decision", text: "Ce que la cour a décidé" },
    {
      type: "screenshot",
      src: `${IMG}-jugement.webp`,
      alt: "Page du jugement sur le site Find Case Law des Archives nationales britanniques : « Getty Images (US) Inc & Ors v Stability AI Limited [2026] EWCA Civ 1599 », date du 10 décembre 2026, devant Lord Justice Moylan et Lord Justice Arnold",
      caption: "Le jugement de la cour d'appel sur le site des Archives nationales britanniques, capturé le 13 décembre 2026.",
      source: JUGEMENT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 950,
    },
    {
      type: "p",
      text: "Pour comprendre, il faut savoir ce qui restait du procès. En première instance, en juin 2025, Getty avait abandonné en cours de route ses demandes sur l'entraînement du modèle, faute de preuve que cet entraînement avait eu lieu au Royaume-Uni. Il ne restait qu'une idée : Stable Diffusion, une fois importé et diffusé au Royaume-Uni, serait une **copie contrefaisante** des photos sur lesquelles il a été entraîné. C'est ce qu'on appelle la contrefaçon secondaire.",
    },
    {
      type: "p",
      text: "Lord Justice Arnold, qui rédige la décision, répond non sur deux points, avec l'accord des deux autres juges :",
    },
    {
      type: "ul",
      items: [
        "**Un « article » doit être un objet tangible.** Les articles 22 et 23 de la loi britannique sur le droit d'auteur parlent d'importer, de posséder ou de vendre un article. Pour la cour, contrairement à la juge de première instance, ça vise des objets physiques. Des poids envoyés par Internet n'en sont pas.",
        "**Une copie contrefaisante doit contenir l'œuvre.** Là, la cour confirme la première décision : un article n'est une copie contrefaisante que s'il contient tout ou partie substantielle de l'œuvre. Or Getty reconnaissait que le modèle n'en contient aucune.",
      ],
    },
    {
      type: "p",
      text: "La cour ajoute que la juge avait eu tort de considérer que Stability avait distribué les poids au Royaume-Uni. Selon le jugement, les mises à disposition sur Hugging Face se sont faites hors du pays, probablement aux États-Unis.",
    },
    { type: "h2", id: "pourquoi", text: "Pourquoi le modèle n'est pas une copie" },
    {
      type: "screenshot",
      src: `${IMG}-bristows.webp`,
      alt: "Article du cabinet Bristows du 10 décembre 2026, « Rapid Reaction: Court of Appeal upholds High Court decision in Getty Images v Stability AI », qui résume que la cour a rejeté les demandes de contrefaçon secondaire de Getty",
      caption: "L'analyse du cabinet Bristows, publiée le 10 décembre 2026 et capturée le 13 décembre 2026.",
      source: BRISTOWS,
      capturedAt: CAPTURE,
      width: 840,
      height: 750,
    },
    {
      type: "p",
      text: "Le point décisif, c'est un aveu de Getty lui-même. Le jugement le souligne dès les premières lignes : Getty accepte que le modèle ne contient aucune copie de tout ou partie substantielle de ses œuvres, et personne ne prétend que Stable Diffusion a **« mémorisé »** ses photos. Les experts des deux camps étaient d'accord : un modèle de diffusion apprend des statistiques, pas des pixels.",
    },
    {
      type: "p",
      text: "Le jugement donne un ordre de grandeur parlant : les poids des premières versions de Stable Diffusion pèsent **3,44 Go**, contre **220 To** pour LAION-5B, le jeu de données cité au procès. Soit environ cent mille fois moins. Comme le résume Bristows, les copies faites pendant l'entraînement sont une chose, les poids qui en sortent en sont une autre.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : les poids ne sont pas un article tangible, le modèle ne contient pas de copie des œuvres de l'aveu de Getty, et ce qui reste ouvert, l'entraînement non jugé et la mise à disposition sur Hugging Face non plaidée",
      caption: "Ce que la cour d'appel a tranché dans Getty contre Stability AI. Schéma AI Studios.",
      source: JUGEMENT,
      capturedAt: CAPTURE,
      width: 1600,
      height: 672,
    },
    { type: "h2", id: "ouvert", text: "Ce que la cour n'a pas tranché" },
    {
      type: "p",
      text: "C'est la partie que les titres oublient. La cour prend soin de poser quatre limites à sa propre décision :",
    },
    {
      type: "ul",
      items: [
        "**Ce sont les faits de cette affaire.** Avec d'autres demandes et d'autres faits, par exemple un modèle qui aurait vraiment mémorisé des images, l'issue pourrait être différente.",
        "**C'est le droit anglais.** Le droit d'auteur est territorial : ce qui vaut au Royaume-Uni ne vaut pas automatiquement en France ou aux États-Unis.",
        "**La mise à disposition en ligne n'a pas été plaidée.** Getty n'a pas soutenu que publier les poids sur Hugging Face était une communication au public. Ce terrain reste vierge.",
        "**L'équilibre entre créatifs et IA n'est pas le rôle du juge.** La cour rappelle qu'elle applique la loi existante, et que ce choix de société revient au législateur.",
      ],
    },
    {
      type: "p",
      text: "Et surtout, la question de l'entraînement lui-même n'a jamais été jugée sur le fond. Si tu suis ce sujet, c'est la même tension que dans l'histoire d'[Etsy qui a reculé sur l'IA entraînée sur le travail de ses vendeurs](/blog/etsy-ia-entrainement-creations-vendeurs) : la loi bouge moins vite que les usages.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "ul",
      items: [
        "**Si tu utilises Stable Diffusion ou un modèle ouvert** : cette décision ne rend pas tes images plus ou moins légales. Le risque reste dans ce que tu génères.",
        "**Si une image ressemble trop à une œuvre connue** (une photo célèbre, un logo, un filigrane qui réapparaît), ne la publie pas. C'est là que les ennuis commencent, quel que soit le modèle.",
        "**Si tu crées et que tu veux protéger ton travail** : la décision montre qu'il est difficile d'attaquer un modèle une fois entraîné à l'étranger. Le levier, c'est d'agir en amont, comme avec [les règles robots.txt contre l'entraînement](/blog/robots-txt-entrainement-ia-createurs).",
        "**Si tu travailles pour des clients** : garde une trace des modèles et des licences que tu utilises. C'est ta meilleure réponse en cas de question.",
      ],
    },
    {
      type: "p",
      text: "Mon avis : c'est une décision technique, pas un permis général. Elle dit qu'un modèle n'est pas une photocopieuse de photos, ce qui est assez juste sur le plan technique. Mais elle laisse entière la question qui compte pour les créatifs : a-t-on le droit d'apprendre sur leur travail sans leur demander ? Cette bataille-là se jouera ailleurs, et probablement au Parlement.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Crée avec l'IA en connaissant les règles du jeu",
      text: "Ma formation IA gratuite te montre comment construire un workflow créatif propre, des modèles que tu choisis aux images que tu livres.",
    },
    { type: "h2", id: "inconnues", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**Si Getty ira plus loin.** Le jugement ne dit pas si Getty demandera à saisir la Cour suprême britannique.",
        "**Ce que donnerait une demande sur la communication au public.** Elle n'a pas été plaidée, donc personne ne sait comment un juge la traiterait.",
        "**L'effet hors du Royaume-Uni.** Les juges d'autres pays ne sont pas liés par cette décision.",
      ],
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 13 décembre 2026 à partir du texte intégral du jugement [2026] EWCA Civ 1599, publié par les Archives nationales britanniques, et de l'analyse du cabinet Bristows du 10 décembre, lus le 13 décembre.",
        "Les citations et les chiffres viennent du jugement. Je ne suis pas juriste : cet article explique une décision, il ne remplace pas un conseil juridique.",
      ],
      teste: ["La lecture du jugement complet et de l'analyse de Bristows"],
      nonTeste: ["Les suites éventuelles de l'affaire, qui ne sont pas annoncées", "La procédure engagée par Getty dans d'autres pays"],
      sources: [
        { label: "Cour d'appel d'Angleterre et du pays de Galles, Getty Images (US) Inc & Ors v Stability AI Ltd [2026] EWCA Civ 1599, 10/12/2026", href: JUGEMENT },
        { label: "Bristows, « Rapid Reaction: Court of Appeal upholds High Court decision in Getty Images v Stability AI », 10/12/2026", href: BRISTOWS },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-13 -->
