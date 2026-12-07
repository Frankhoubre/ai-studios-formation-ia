import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-07";
const IMG = "/images/articles/video-ia-style-anime";
const NIJI_7 = "https://nijijourney.com/blog/niji-7";
const NIJI_7_PROMPTING = "https://nijijourney.com/blog/niji-7-prompting";
const NIJI_VIDEO = "https://nijijourney.com/blog/niji-video";
const NIJI_END_FRAME = "https://nijijourney.com/blog/niji-end-frame";
const MJ_VIDEO = "https://docs.midjourney.com/hc/en-us/articles/37460773864589-Video";
const CODA = "https://coda-cj.jp/en/news/817/";
const HYPEBEAST = "https://hypebeast.com/2025/11/openai-sora-2-faces-coda-challenge-from-studio-ghibli-square-enix";

const FAQ = [
  {
    question: "Quel outil choisir pour faire une vidéo IA en style animé ?",
    answer:
      "Pour un rendu anime dessiné, je pars de Niji 7, le modèle anime développé par Spellbrush et Midjourney, sorti le 8 janvier 2026. Tu fabriques l'image dans ce modèle, puis tu l'animes avec la vidéo de Midjourney ou de Niji, qui part de ton image comme première image. N'importe quel autre outil image vers vidéo marche aussi, à condition que la première image soit déjà dans le bon style.",
  },
  {
    question: "Peut-on écrire « style Ghibli » ou le nom d'un studio dans le prompt ?",
    answer:
      "Je te le déconseille. Tu ne construis rien qui t'appartienne, ton clip ressemble à celui de tout le monde, et les ayants droit japonais ont protesté par écrit : la CODA, une association d'ayants droit japonais dont font partie Studio Ghibli et Square Enix d'après Hypebeast, a écrit à OpenAI le 27 octobre 2025 au sujet de Sora 2. Décris plutôt le trait, les aplats, la palette et le type de décor que tu veux. Ce style-là sera le tien.",
  },
  {
    question: "Combien dure une vidéo générée avec Midjourney ou Niji ?",
    answer:
      "Cinq secondes au départ. Selon la documentation Midjourney relue le 7 décembre 2026, chaque extension ajoute 4 secondes, jusqu'à quatre fois, soit 21 secondes au maximum, et chaque extension coûte autant de temps GPU qu'une génération initiale. Pour un clip plus long, monte plusieurs plans de 5 secondes plutôt que d'étirer un seul plan.",
  },
  {
    question: "Pourquoi mon personnage animé bouge-t-il comme en 3D ?",
    answer:
      "Parce que ta première image est trop rendue. L'équipe de Niji le montre avec le même prompt sur trois images : une image façon série télé donne des mouvements d'anime, une image réaliste donne des mouvements 3D, une illustration donne des mouvements de livre illustré. Si ton image de départ a des volumes trop modelés et des ombres douces partout, le mouvement suivra. Repasse sur une image plus plate, avec un trait net.",
  },
  {
    question: "Comment garder le même personnage d'un plan à l'autre ?",
    answer:
      "Garde la même fiche de personnage dans tous tes prompts d'image, mot pour mot, et utilise l'image de fin. Niji et Midjourney acceptent une image de début et une image de fin : tu peux faire entrer ton personnage dans un décor puis repartir de cette image pour les plans suivants. Le blog de Niji présente cette astuce dans son billet du 28 juillet 2025. Attention, les références de style ne sont pas acceptées en vidéo : le style doit déjà être dans l'image.",
  },
  {
    question: "Faut-il signaler qu'un clip animé est fait avec l'IA ?",
    answer:
      "Sur YouTube, TikTok et Meta, l'étiquette obligatoire vise surtout les contenus réalistes, qui pourraient passer pour une vraie scène, et un dessin animé clairement stylisé en sort en général. Les règles changent d'une plateforme à l'autre, surtout pour les voix clonées. Mets une mention dans la description et vérifie ton cas dans les aides officielles avant de publier.",
  },
];

export const videoIaStyleAnime: Article = {
  title: "Vidéo IA style animé : la méthode propre",
  slug: "video-ia-style-anime",
  description:
    "Faire une vidéo IA style animé sans copier un studio : fiche de style, image de départ dans Niji 7, prompt de mouvement en 5 secondes, coûts et pièges.",
  excerpt:
    "Le style animé se joue presque entièrement sur l'image de départ. Voici la méthode en six étapes, du style à toi jusqu'au clip monté, sans jamais écrire le nom d'un studio.",
  category: "ia-video",
  tags: ["anime", "animation ia", "niji journey", "midjourney video", "image vers vidéo", "style"],
  date: "2026-12-07",
  updatedAt: "2026-12-07",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-ia-style-anime.webp",
  imageAlt:
    "Dans un petit atelier d'animation un matin d'hiver, une animatrice feuillette une pile de dessins au crayon sur une table lumineuse pendant qu'un jeune homme peint des pastilles de couleur à côté",
  keywords: [
    "vidéo ia anime",
    "animation ia style anime",
    "vidéo ia style animé",
    "niji journey vidéo",
    "créer un anime avec l'ia",
  ],
  relatedSlugs: ["changer-style-image-ia", "personnage-coherent-ia", "image-to-video-ia-methode"],
  howTo: {
    name: "Faire une vidéo IA en style animé sans copier un studio",
    totalTime: "PT2H",
    steps: [
      {
        name: "Écrire sa fiche de style",
        text: "Décris en cinq lignes le trait, les ombres, la palette, les proportions et les décors que tu veux, sans nom de studio ni d'artiste.",
        anchor: "etape-fiche-style",
      },
      {
        name: "Fabriquer l'image de départ",
        text: "Génère l'image dans Niji 7 avec un prompt précis, ta fiche de style et, si tu veux, une référence de style faite à partir de tes propres images.",
        anchor: "etape-image-depart",
      },
      {
        name: "Choisir l'instant du début",
        text: "Prends le début de l'action ou une action pas encore résolue, jamais son sommet : l'image est la première image de la vidéo.",
        anchor: "etape-instant",
      },
      {
        name: "Écrire le prompt de mouvement",
        text: "Décris seulement ce qu'on voit, une action principale et un mouvement secondaire, à l'échelle de 5 secondes.",
        anchor: "etape-mouvement",
      },
      {
        name: "Générer petit, en mouvement faible",
        text: "Lance en mouvement faible et en lot de 1 ou 2 vidéos, puis utilise l'image de fin ou la boucle si le plan l'exige.",
        anchor: "etape-generer",
      },
      {
        name: "Monter des plans courts",
        text: "Assemble plusieurs plans de 5 secondes au montage plutôt que d'étendre un seul plan jusqu'à 21 secondes.",
        anchor: "etape-monter",
      },
    ],
  },
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**En vidéo IA, le style animé se décide sur l'image de départ.** Si ta première image a des ombres modelées partout, ton personnage bougera comme une figurine 3D, même si tu écris « anime » trois fois dans le prompt de mouvement.",
    },
    {
      type: "p",
      text: "Je te montre la méthode complète : écrire ton propre style, fabriquer l'image dans Niji 7, choisir le bon instant, écrire un mouvement qui tient en 5 secondes, puis monter. Avec les vrais coûts en temps GPU relevés dans la documentation Midjourney le 7 décembre 2026.",
    },
    {
      type: "p",
      text: "Une règle avant de commencer : on ne met pas le nom d'un studio dans le prompt. J'ai réalisé seul un animé qui a fait 105 000 vues, et les gens retiennent un style qu'ils n'ont vu nulle part ailleurs. Une copie d'un film que tout le monde connaît, ils la font défiler.",
    },
    { type: "h2", id: "core-concepts", text: "Ce qui fait un style animé (et ce qui n'en fait pas un)" },
    {
      type: "h3",
      id: "trait-et-aplats",
      text: "Un trait net et des aplats",
    },
    {
      type: "p",
      text: "L'anime télé repose sur deux choses : un trait qui dessine les formes, et de grandes zones de couleur plate avec une ombre franche, souvent une seule. L'équipe de Niji l'écrit dans [son billet de lancement de Niji 7](" + NIJI_7 + ") du 8 janvier 2026 : le trait est né d'une contrainte de production, on ne peut pas dessiner chaque détail sur chaque image d'un dessin animé. Elle explique aussi avoir réduit le rendu « 3D » du style par défaut pour un dessin plus plat.",
    },
    {
      type: "p",
      text: "Plus ton image ressemble à une capture de série, plus le mouvement généré ressemblera à de l'animation. Le billet conseille d'ailleurs d'ajouter « anime screenshot » au prompt pour obtenir ce trait.",
    },
    {
      type: "h3",
      id: "style-ou-copie",
      text: "La frontière entre style et copie",
    },
    {
      type: "p",
      text: "Personne ne possède « les grands yeux » ou « les décors aquarelle ». Les films, leurs personnages et la signature visuelle d'un studio reconnu ont des ayants droit, et ils se manifestent. Le 27 octobre 2025, la CODA (Content Overseas Distribution Association, qui réunit des éditeurs et studios japonais, dont Studio Ghibli et Square Enix d'après [Hypebeast](" + HYPEBEAST + ") en novembre 2025) a envoyé une demande écrite à OpenAI au sujet de Sora 2, en estimant qu'une grande partie de ses vidéos ressemblait de près à des contenus japonais.",
    },
    {
      type: "screenshot",
      src: `${IMG}-coda.webp`,
      alt: "Page d'actualité de la CODA datée du 28 octobre 2025, titrée « CODA Issues Written Request to OpenAI Regarding Sora 2 », avec le paragraphe qui mentionne la demande écrite du 27 octobre 2025 et la ressemblance entre les vidéos de Sora 2 et des contenus japonais",
      caption: "Communiqué de la CODA sur sa demande écrite à OpenAI au sujet de Sora 2, publié le 28 octobre 2025. Capture du 7 décembre 2026.",
      source: CODA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Je ne suis pas juriste, et le droit d'auteur ne se règle pas dans un article de blog. En pratique, je fais un test tout bête : si quelqu'un regarde ton plan et cite immédiatement un film précis, refais-le.",
    },
    { type: "h2", id: "practical-workflow", text: "Faire une vidéo IA style anime en 6 étapes" },
    {
      type: "p",
      text: "Pour l'exemple, je prends un fil rouge construit pour l'article : une livreuse à vélo qui traverse un port sous une averse de fin d'été. Les prompts ci-dessous sont écrits pour l'article, ils n'ont pas été générés.",
    },
    {
      type: "h3",
      id: "etape-fiche-style",
      text: "1. Écrire ta fiche de style",
    },
    {
      type: "p",
      text: "Cinq lignes, pas plus, que tu colles dans tous tes prompts d'image. Le trait (fin, épais, irrégulier), les ombres (une seule ombre franche, ou aucune), la palette (trois ou quatre couleurs dominantes), les proportions (tête, yeux, silhouette) et le décor (peint, géométrique, photographique). Si tu as besoin d'idées, ma [banque de styles visuels](/blog/banque-styles-visuels-ia) en propose des dizaines à combiner.",
    },
    {
      type: "p",
      text: "Exemple pour la livreuse : « clean thin lineart, flat colors with one hard shadow, palette of teal, rust orange and off-white, slightly long proportions, painted harbor backgrounds with simple shapes ». Aucun nom propre, et pourtant un rendu qu'on peut reconnaître d'un plan à l'autre.",
    },
    {
      type: "h3",
      id: "etape-image-depart",
      text: "2. Fabriquer l'image de départ dans Niji 7",
    },
    {
      type: "p",
      text: "Niji 7 s'active avec « --niji 7 » à la fin du prompt sur Discord, ou dans le menu Version sur le web. D'après le [guide de prompt de Niji 7](" + NIJI_7_PROMPTING + ") publié le 26 janvier 2026, ce modèle dessine ce que tu demandes et pas grand-chose de plus : sans décor demandé, le style par défaut n'en met pas. Ajoute « outdoors » ou « indoors » au minimum, et nomme les chaussures si tu veux le personnage en pied.",
    },
    {
      type: "screenshot",
      src: `${IMG}-niji-7.webp`,
      alt: "Billet « Welcome to Niji 7 » du blog niji journey : la phrase « A word of warning, this model is more literal » au-dessus d'une image générée avec le prompt « anime screencap, a remote spring », qui montre une main tenant une télécommande devant des cerisiers en fleurs",
      caption: "Billet de lancement de Niji 7 sur le blog niji journey, publié le 8 janvier 2026 : le prompt « a remote spring » a donné une télécommande. Capture du 7 décembre 2026.",
      source: NIJI_7,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La capture montre bien le piège : le modèle est plus littéral, et « a remote spring » (une source isolée) devient une télécommande au printemps. Écris des noms concrets. Et si tu veux un rendu stable sur toute une série, fabrique une ou deux images qui te plaisent, puis réutilise-les comme référence de style (sref). Tes propres images, jamais des captures d'un film. Pour aller plus loin sur le transfert de style d'une image à l'autre, j'ai détaillé les options dans [changer le style d'une image avec l'IA](/blog/changer-style-image-ia).",
    },
    {
      type: "h3",
      id: "etape-instant",
      text: "3. Choisir l'instant du début, pas le sommet",
    },
    {
      type: "p",
      text: "Ton image devient la première image de la vidéo. Un illustrateur dessine d'instinct le moment le plus fort : le saut au plus haut, le sourire complet. En vidéo, c'est l'inverse. Le [guide vidéo de Niji](" + NIJI_VIDEO + ") du 17 juin 2025 prend l'exemple d'une statue : pour qu'elle ouvre les yeux, l'image de départ doit avoir les yeux fermés.",
    },
    {
      type: "p",
      text: "Deuxième option donnée par le même guide : partir d'une action pas encore résolue. Pour la livreuse, je ne génère pas l'image où elle est déjà arrivée sous l'auvent, mais celle où elle se penche dans le virage, roue avant dans une flaque. On ne sait pas encore si elle va déraper, et la vidéo a quelque chose à raconter.",
    },
    {
      type: "screenshot",
      src: `${IMG}-premiere-image.webp`,
      alt: "Guide « How to make videos with niji journey », section « The image style dictates the motion » : le prompt « a girl reaches up and picks an apple » et la phrase indiquant qu'une première image en style anime télé donne des mouvements d'anime télé, au-dessus d'une image d'une fille aux cheveux verts sous un pommier",
      caption: "Guide vidéo du blog niji journey, publié le 17 juin 2025 : le style de la première image décide du type de mouvement. Capture du 7 décembre 2026.",
      source: NIJI_VIDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "etape-mouvement",
      text: "4. Écrire un mouvement qui tient en 5 secondes",
    },
    {
      type: "p",
      text: "Le guide de Niji donne trois règles que je reprends telles quelles parce qu'elles marchent sur tous les outils : décrire ce qu'on voit et pas ce que le personnage ressent, une action principale, puis un mouvement secondaire (ce qui bouge en conséquence : cheveux, cape, tissu, eau). Sans lui, ton plan animé a l'air figé, même quand le personnage bouge.",
    },
    {
      type: "p",
      text: "Pour la livreuse : « she leans into the turn and pedals hard, her yellow raincoat flaps behind her and water sprays from the front wheel ». Une action, deux mouvements secondaires. Si tu ajoutes un mouvement de caméra, garde-le simple, ou relis mon guide du [contrôle de caméra en vidéo IA](/blog/camera-control-video-ia) avant d'empiler.",
    },
    {
      type: "h3",
      id: "etape-generer",
      text: "5. Générer petit, en mouvement faible",
    },
    {
      type: "p",
      text: "Dans Midjourney, une vidéo dure 5 secondes et le réglage de mouvement a deux positions. Le mouvement faible est celui par défaut. Le fort donne de grands mouvements de caméra et de personnage, mais la [documentation vidéo de Midjourney](" + MJ_VIDEO + ") prévient qu'il peut produire des mouvements irréalistes ou buggés. Commence en faible, passe en fort seulement si le plan reste trop sage.",
    },
    {
      type: "p",
      text: "Par défaut, chaque demande lance 4 vidéos. Réduis le lot avec « --bs 1 » ou « --bs 2 » tant que tu cherches. Voici ce que coûte chaque lot en temps GPU, d'après la même documentation :",
    },
    {
      type: "table",
      caption: "Coût d'une génération vidéo Midjourney en temps GPU selon la taille du lot (documentation Midjourney, relue le 7 décembre 2026)",
      headers: ["Résolution", "Lot de 4", "Lot de 2", "Lot de 1"],
      rows: [
        ["SD", "8 min", "4 min", "2 min"],
        ["HD", "26 min", "13 min", "7 min"],
      ],
    },
    {
      type: "p",
      text: "Deux précisions de la doc. Tous les abonnements génèrent en mode Fast, mais seuls Pro et Mega ont accès au mode Relax, et uniquement en SD. La HD est réservée aux plans Standard, Pro et Mega, en Fast. Mon conseil : cherche en SD et en lot de 1, puis relance en HD seulement le plan retenu. Tu évites de jeter tes heures GPU par les fenêtres.",
    },
    {
      type: "p",
      text: "Deux options servent beaucoup en animé. La boucle (« --loop ») termine la vidéo sur sa première image, parfait pour une pluie qui tombe ou un décor qui respire. L'image de fin (« --end ») force le dernier plan : tu peux faire entrer ton personnage dans un décor, puis repartir de l'image obtenue pour les plans suivants. Le [billet de Niji sur l'image de fin](" + NIJI_END_FRAME + ") du 28 juillet 2025 montre ce montage avec leur mascotte.",
    },
    {
      type: "screenshot",
      src: `${IMG}-midjourney-video.webp`,
      alt: "Documentation Midjourney « Video » : la barre de saisie avec les zones Starting Frame et Ending Frame, la case Loop et le réglage Motion Low ou High, puis la section « Extend Video » qui indique 5 secondes au départ, 4 secondes par extension et 21 secondes au maximum",
      caption: "Documentation vidéo de Midjourney : images de début et de fin, réglage du mouvement et extension jusqu'à 21 secondes. Capture du 7 décembre 2026.",
      source: MJ_VIDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "etape-monter",
      text: "6. Monter des plans courts",
    },
    {
      type: "p",
      text: "Tu peux étendre une vidéo de 4 secondes, jusqu'à quatre fois, donc 21 secondes au maximum, et chaque extension coûte autant qu'une génération. Je ne le fais presque jamais. Un dessin animé se découpe en plans : un plan large du port, un gros plan sur la roue, un plan sur le visage sous la capuche. Trois plans de 5 secondes racontent plus qu'un plan de 15 qui finit par se déformer.",
    },
    {
      type: "p",
      text: "> Pro Tip : écris ta fiche de personnage une fois (coiffure, couleur des yeux, vêtement, accessoire) et colle-la mot pour mot dans chaque prompt d'image. Niji 7 suit les détails à la lettre, c'est le moment d'en profiter. La méthode complète pour un [personnage cohérent](/blog/personnage-coherent-ia) d'un plan à l'autre est dans un article à part.",
    },
    { type: "h2", id: "variantes", text: "Variantes : chibi, livre illustré, animé 3D" },
    {
      type: "p",
      text: "Le même principe vaut pour les autres styles d'animation, et le guide de Niji le montre avec un seul prompt sur trois images. Une image en style anime télé donne des mouvements d'anime. Une image en style illustration donne des mouvements de livre illustré, plus lents et plus doux. Une image au rendu réaliste donne des mouvements 3D.",
    },
    {
      type: "p",
      text: "Pour un rendu moins anime dans Niji 7, le guide de prompt indique de passer le style de « default » à « raw ». Les mots « minimal », « simple » ou « flat shading » enlèvent du détail, pratique pour un look chibi ou très graphique. À l'inverse, « golden hour », « painted » ou « depth of field » redonnent de la profondeur à une image trop plate. Et si tu travailles avec un autre générateur vidéo, la logique reste la même : je l'explique outil par outil dans ma [méthode image vers vidéo](/blog/image-to-video-ia-methode).",
    },
    { type: "h2", id: "trench-warfare", text: "Les erreurs qui ruinent un plan animé" },
    {
      type: "h3",
      id: "erreur-nom-studio",
      text: "Mettre le nom d'un studio dans le prompt",
    },
    {
      type: "p",
      text: "Symptôme : ton plan ressemble à un film connu, et à ceux de milliers d'autres gens qui ont tapé la même chose. Tu n'as rien construit, et tu prends un risque sur les droits. Fix concret : remplace le nom par les cinq lignes de ta fiche de style, et garde les mêmes d'un plan à l'autre.",
    },
    {
      type: "h3",
      id: "erreur-sommet",
      text: "Partir du sommet de l'action",
    },
    {
      type: "p",
      text: "Symptôme : le personnage est déjà en train de sourire ou d'atterrir, et la vidéo ne sait plus quoi faire, alors elle invente un mouvement mou ou bizarre. Fix concret : régénère l'image un temps avant, ou à un moment où l'action n'est pas encore résolue.",
    },
    {
      type: "h3",
      id: "erreur-trop-actions",
      text: "Demander trois actions en 5 secondes",
    },
    {
      type: "p",
      text: "Symptôme : elle freine, descend du vélo et ouvre la porte, et tu obtiens une bouillie de membres. Fix concret : une action principale par plan, un ou deux mouvements secondaires. Le reste se fait au montage. J'ai listé d'autres pièges de ce genre dans les [erreurs de vidéo IA à éviter](/blog/erreurs-video-ia-eviter).",
    },
    {
      type: "h3",
      id: "erreur-sref-video",
      text: "Compter sur la référence de style pendant la vidéo",
    },
    {
      type: "p",
      text: "Symptôme : tu comptes sur ta sref pour tenir le style pendant l'animation, et le rendu dérive. La documentation Midjourney est claire : les références de style ne sont pas compatibles avec la vidéo, et les paramètres de l'image d'origine sont retirés. Fix concret : mets tout le style dans l'image de départ, puis laisse le prompt vidéo ne parler que de mouvement.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Par où commencer aujourd'hui",
    },
    {
      type: "p",
      text: "Écris ta fiche de style en cinq lignes, génère dix images d'un seul personnage dans Niji 7 et garde la meilleure. Anime-la en SD, lot de 1, mouvement faible. Si elle bouge comme une figurine, laisse le prompt de mouvement tranquille et retourne sur l'image.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à animer une image sans perdre son style",
      text: "Dans ma formation IA gratuite, on travaille le passage de l'image fixe au plan vidéo : choisir la première image, écrire le mouvement, garder un personnage d'un plan à l'autre. Exactement ce qu'il faut pour un premier court en style animé.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 7 décembre 2026 le billet de lancement de Niji 7 (8 janvier 2026), le guide de prompt de Niji 7 (26 janvier 2026), le guide vidéo de Niji (17 juin 2025), le billet sur l'image de fin (28 juillet 2025), la page « Video » de la documentation Midjourney et le communiqué de la CODA du 28 octobre 2025 et l'article de Hypebeast de novembre 2025 sur ses membres.",
        "Les captures ont été prises le même jour. La livreuse à vélo est un exemple construit : aucune image ni vidéo n'a été générée pour cet article, et les prompts sont donnés comme modèles à adapter. La règle « si on cite un film précis, refais le plan » est mon avis, pas une règle juridique.",
      ],
      teste: ["Lecture des pages officielles citées et relevé des chiffres publiés"],
      nonTeste: [
        "La qualité réelle des prompts du fil rouge, qui n'ont pas été générés",
        "La facturation propre au site niji journey, distincte de la documentation Midjourney",
        "La suite donnée par OpenAI à la demande de la CODA",
      ],
      sources: [
        { label: "niji journey, Welcome to Niji 7 (08/01/2026)", href: NIJI_7 },
        { label: "niji journey, Niji 7 Prompting Guide (26/01/2026)", href: NIJI_7_PROMPTING },
        { label: "niji journey, How to make videos with niji journey (17/06/2025)", href: NIJI_VIDEO },
        { label: "niji journey, How to specify an end frame (28/07/2025)", href: NIJI_END_FRAME },
        { label: "Midjourney, documentation Video", href: MJ_VIDEO },
        { label: "CODA, demande écrite à OpenAI sur Sora 2 (28/10/2025)", href: CODA },
        { label: "Hypebeast, la CODA et Sora 2 (novembre 2025)", href: HYPEBEAST },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-07 -->
