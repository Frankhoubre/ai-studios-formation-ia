import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-01";
const IMG = "/images/articles/camera-control-video-ia";
const RUNWAY_TERMS = "https://help.runwayml.com/hc/en-us/articles/46749315925395-Camera-Terms-Prompts-Examples";
const KLING = "https://kling.ai/blog/kling-ai-camera-control-video-guide";
const FLOW = "https://support.google.com/flow/answer/16352836?hl=en";
const FLOW_EDIT = "https://support.google.com/flow/answer/16935718?hl=en";
const LUMA = "https://lumalabs.ai/news/introducing-ray-3-2";
const SEEDANCE = "https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5";

const FAQ = [
  {
    question: "C'est quoi le camera control en vidéo IA ?",
    answer:
      "C'est l'ensemble des moyens qui décident comment la caméra virtuelle bouge dans un clip généré : ce que tu écris dans le prompt, les images de début et de fin que tu imposes, le découpage minuté plan par plan, et la reprise d'une vidéo existante dont on ne change que le mouvement. Le guide de Kling publié le 13 août 2026 le résume ainsi : le mouvement peut être guidé par du texte, des images de référence, des vidéos ou des instructions de storyboard.",
  },
  {
    question: "Quel outil donne le meilleur contrôle de la caméra ?",
    answer:
      "Ça dépend du levier dont tu as besoin. Pour un trajet précis avec des étapes, les keyframes de Luma Ray3.2 (jusqu'à 16 par clip selon l'annonce de Luma) vont le plus loin. Pour imposer un départ et une arrivée sans payer cher, le mode première et dernière image de Google Flow existe en Veo 3.1 Lite. Pour refaire seulement le mouvement d'un clip déjà réussi, Seedance 2.5 montre cet usage dans sa présentation officielle. Je n'ai pas fait de test comparatif, donc je ne désigne pas de gagnant.",
  },
  {
    question: "Faut-il écrire les mouvements de caméra en anglais ?",
    answer:
      "Les guides officiels de Runway et de Kling donnent tous leurs exemples en anglais (push in, pull back, pan left, tilt up). Si ton outil comprend le français, rien ne t'empêche de l'utiliser, mais garde au moins le nom du mouvement en anglais : c'est le vocabulaire sur lequel ces guides montrent leurs résultats.",
  },
  {
    question: "Quelle différence entre un zoom et un travelling avant ?",
    answer:
      "Dans le lexique de Runway, le zoom change la focale de l'objectif pour rapprocher ou éloigner le sujet, alors que le push in (ou dolly avant) déplace la caméra elle-même vers le sujet. À l'image, le travelling fait bouger les plans les uns par rapport aux autres, le zoom écrase tout sans changer la perspective. Runway les range d'ailleurs dans deux entrées distinctes de son lexique, avec deux exemples de prompt différents.",
  },
  {
    question: "Combien de mouvements de caméra mettre dans un seul plan ?",
    answer:
      "Un seul mouvement principal. C'est la consigne du guide de Kling, qui cite l'empilement « push in, pan left, tilt up, rotate, zoom » comme une erreur courante qui rend le résultat instable. Si tu as besoin de plusieurs mouvements, découpe en plusieurs plans ou utilise un découpage minuté, un mouvement par tranche de temps.",
  },
  {
    question: "Peut-on changer le mouvement de caméra d'une vidéo déjà générée ?",
    answer:
      "Certains outils le proposent. La présentation officielle de Seedance 2.5 (31 juillet 2026) montre un prompt qui demande de garder personnages, actions et style et d'ajuster seulement le mouvement de caméra, avec un plan découpé en tranches de secondes. Google Flow permet d'éditer une vidéo par prompt avec Omni Flash 1.2, mais son aide précise que cette fonction n'existe que dans certains pays. Vérifie dans ton compte avant de bâtir ton workflow dessus.",
  },
];

export const cameraControlVideoIa: Article = {
  title: "Camera control IA : 4 façons de diriger la caméra",
  slug: "camera-control-video-ia",
  description:
    "Mots, images de début et de fin, découpage minuté, reprise d'un clip : 4 leviers pour contrôler la caméra en vidéo IA, relus sur Kling, Flow, Luma et Seedance.",
  excerpt:
    "Le mot « travelling » dans un prompt ne suffit pas toujours. Voici les quatre leviers qui contrôlent vraiment la caméra en vidéo IA, et quand choisir chacun.",
  category: "ia-video",
  tags: ["camera control", "mouvement de caméra", "vidéo ia", "keyframes", "image-to-video"],
  date: "2026-12-01",
  updatedAt: "2026-12-01",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/camera-control-video-ia.webp",
  imageAlt:
    "Dans une ruelle pavée de Lisbonne au lever du soleil, une petite équipe de tournage pousse une cadreuse assise dans un vieux fauteuil roulant pour faire un travelling, à côté d'une vieille dame qui arrose ses géraniums",
  keywords: [
    "camera control ia",
    "mouvement caméra contrôle ia",
    "contrôler la caméra vidéo ia",
    "keyframes vidéo ia",
    "première et dernière image vidéo ia",
  ],
  relatedSlugs: ["luma-ray-3-2-controle-video-ia", "image-to-video-ia-methode", "erreurs-video-ia-eviter"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as écrit « lent travelling avant » et le modèle a fait un zoom, puis un panoramique que personne n'a demandé.** Le prompt seul laisse le modèle choisir sa trajectoire. Parfois il tombe juste, souvent il improvise.",
    },
    {
      type: "p",
      text: "Il existe pourtant quatre façons de reprendre la main sur la caméra virtuelle, et elles ne se valent pas selon ton plan : les mots, les images de début et de fin, le découpage minuté, et la reprise d'un clip existant dont on ne change que le mouvement. Je les ai relues le 1er décembre 2026 dans les pages officielles de Runway, Kling, Google Flow, Luma et Seedance.",
    },
    {
      type: "p",
      text: "Le vocabulaire de base (pan, tilt, dolly) est expliqué dans le lexique des [mouvements de caméra en termes simples](/blog/mouvement-camera-ia-video-termes-simples). Ici, on suppose que tu connais les mots et on s'occupe de les faire obéir. Fil rouge de l'article : une fleuriste qui ferme sa boutique un soir de pluie. C'est un exemple inventé, et les prompts qui suivent ont été écrits pour l'article, pas générés.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Les quatre leviers du contrôle de caméra en vidéo IA",
    },
    {
      type: "h3",
      id: "levier-mots",
      text: "Levier 1 : les mots, un seul mouvement par plan",
    },
    {
      type: "p",
      text: "C'est le levier que tout le monde a, et celui que les éditeurs mettent en avant. Runway publie une [bibliothèque de termes de caméra](https://help.runwayml.com/hc/en-us/articles/46749315925395-Camera-Terms-Prompts-Examples) avec, pour chaque mot, un prompt d'exemple et le résultat obtenu avec Gen-4.5. On y trouve une distinction utile : le zoom change la focale, le push in déplace la caméra vers le sujet. À l'écran, la différence saute aux yeux : avec le second, le fond glisse derrière le personnage.",
    },
    {
      type: "p",
      text: "Kling dit la même chose dans son guide du 13 août 2026 consacré à Kling VIDEO 3.0 et 3.0 Omni, avec une règle que je trouve plus utile que n'importe quelle liste de termes.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-guide.webp`,
      alt: "Guide officiel de Kling sur le contrôle de caméra : section Keep One Main Camera Move Per Shot, qui déconseille d'empiler push in, pan, tilt, rotation et zoom dans un même plan",
      caption: "Le guide de Kling sur le contrôle de caméra (13 août 2026), section « un seul mouvement principal par plan ». Capture du 1er décembre 2026.",
      source: KLING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 820,
    },
    {
      type: "p",
      text: "**Un mouvement principal par plan.** Le guide cite « push in, pan left, tilt up, rotate, zoom, and follow the subject » comme l'erreur classique qui rend le clip instable. Il recommande aussi de lier le mouvement au sujet : « la caméra avance lentement vers son visage pendant qu'elle se tourne vers la fenêtre » vaut mieux que « mouvement de caméra cinématique ». Appliqué à notre fleuriste :",
    },
    {
      type: "quote",
      text: "Slow push in toward the florist's hands as she ties the last bouquet, stable camera, rain on the shop window behind her.",
    },
    {
      type: "p",
      text: "Les mots suffisent pour un plan simple avec une image de départ solide. Ils deviennent fragiles dès que tu veux un trajet précis, un point d'arrivée exact, ou deux mouvements enchaînés.",
    },
    {
      type: "h3",
      id: "levier-images-cles",
      text: "Levier 2 : imposer la première et la dernière image",
    },
    {
      type: "p",
      text: "Au lieu de décrire le trajet, tu montres le départ et l'arrivée. Le modèle n'a plus qu'à inventer le chemin entre les deux. Dans Google Flow, le mode s'appelle « Frames to Video: First and last », et l'aide le liste parmi les fonctions de Veo 3.1 Lite, en clips de 4, 6 ou 8 secondes.",
    },
    {
      type: "screenshot",
      src: `${IMG}-flow-images.webp`,
      alt: "Page d'aide Google Flow listant les fonctions de Veo 3.1 Lite : Text to Video, Frames to Video First, Frames to Video First and last, en clips de 4, 6 ou 8 secondes",
      caption: "Aide Google Flow, fonctions prises en charge par Veo 3.1 Lite, dont le mode première et dernière image. Capture du 1er décembre 2026.",
      source: FLOW,
      capturedAt: CAPTURE,
      width: 1280,
      height: 820,
    },
    {
      type: "p",
      text: "La même page annonce que Veo 3.1 Fast, Veo 3.1 Quality et Omni Flash 1.1 seront retirés de Flow le 5 décembre 2026. Si tu as des projets en cours sur ces modèles, c'est cette semaine.",
    },
    {
      type: "p",
      text: "Luma pousse l'idée plus loin avec Ray3.2 : selon son annonce, tu peux placer jusqu'à 16 keyframes dans un même clip pour chorégraphier les temps forts et les trajectoires de caméra. On en a parlé dans l'article sur [le contrôle par keyframes de Luma Ray3.2](/blog/luma-ray-3-2-controle-video-ia). Pour la fleuriste, trois images suffisent : la vitrine vue du trottoir, la porte qui s'ouvre, ses mains sur le comptoir.",
    },
    {
      type: "screenshot",
      src: `${IMG}-luma-keyframes.webp`,
      alt: "Annonce officielle de Luma Ray3.2 : la ligne Frame-level control with multi-keyframe indique jusqu'à 16 keyframes par clip pour contrôler le rythme et les trajectoires de caméra",
      caption: "Annonce de Luma Ray3.2 (juin 2026), passage sur les 16 keyframes par clip. Capture du 1er décembre 2026.",
      source: LUMA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 820,
    },
    {
      type: "h3",
      id: "levier-decoupage",
      text: "Levier 3 : découper le plan en tranches de secondes",
    },
    {
      type: "p",
      text: "Troisième option, tu restes dans le texte mais tu donnes un horaire à chaque mouvement. Kling 3.0 Omni accepte un storyboard multi-plans où chaque plan a sa durée, sa taille, son point de vue et son mouvement de caméra, d'après son guide. Seedance 2.5 annonce un contrôle « au niveau du timestamp » : caméra, mouvement et rythme réglés pour une tranche de temps précise.",
    },
    {
      type: "quote",
      text: "0-3 s : plan large de la vitrine sous la pluie, caméra fixe. 3-6 s : lent travelling avant vers la porte. 6-8 s : plan serré sur ses mains qui nouent le ruban, caméra fixe.",
    },
    {
      type: "p",
      text: "Le découpage règle le problème de l'empilement : tu as plusieurs mouvements dans le clip, mais jamais deux en même temps. Le modèle peut quand même déborder d'une tranche sur la suivante, alors garde une seconde de marge au montage.",
    },
    {
      type: "h3",
      id: "levier-reprise",
      text: "Levier 4 : garder le clip, refaire seulement la caméra",
    },
    {
      type: "p",
      text: "Le cas le plus frustrant : la fleuriste est parfaite, son geste aussi, mais la caméra part à gauche au mauvais moment. Relancer, c'est risquer de perdre le reste. Certains outils proposent maintenant de reprendre le clip existant et de ne modifier que le mouvement.",
    },
    {
      type: "screenshot",
      src: `${IMG}-seedance-camera.webp`,
      alt: "Présentation officielle de Seedance 2.5 : exemple de prompt qui édite une vidéo en gardant personnages, actions et style, et ajuste seulement le mouvement de caméra sur un plan de 15 secondes découpé en tranches",
      caption: "Présentation de Seedance 2.5 par l'équipe Seed de ByteDance (31 juillet 2026), exemple d'édition du seul mouvement de caméra. Capture du 1er décembre 2026.",
      source: SEEDANCE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 820,
    },
    {
      type: "p",
      text: "Dans la [présentation de Seedance 2.5](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5), le prompt d'exemple demande de garder les personnages, les actions et le style, puis décrit un nouveau plan caméra de 15 secondes découpé en quatre tranches. Côté Google, Flow avait annoncé en novembre 2025 une fonction d'ajustement de caméra (position, orbite, dolly), et son aide actuelle décrit l'édition d'une vidéo par prompt avec Omni Flash 1.2, en précisant que la fonction n'est disponible que dans certains pays. Je n'ai pas pu vérifier si elle est ouverte en France.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Diriger un mouvement de caméra en 6 étapes",
    },
    {
      type: "table",
      caption: "Quel levier choisir pour quel plan (fonctions relues sur les pages officielles le 1er décembre 2026)",
      headers: ["Levier", "Où on le trouve", "À choisir quand", "Limite"],
      rows: [
        ["Les mots", "Tous les outils (bibliothèque de termes Runway, guide Kling)", "Plan simple, un seul mouvement, bonne image de départ", "Trajet et point d'arrivée laissés au modèle"],
        ["Première et dernière image", "Flow (Veo 3.1 Lite), Luma Ray3.2 avec jusqu'à 16 keyframes", "Tu sais exactement où le plan commence et finit", "Deux images à préparer, cohérentes entre elles"],
        ["Découpage minuté", "Kling 3.0 Omni (multi-plans), Seedance 2.5 (timestamps)", "Plusieurs mouvements enchaînés dans un même clip", "Le modèle peut déborder d'une tranche sur l'autre"],
        ["Reprise d'un clip", "Seedance 2.5 (exemple officiel), Flow avec Omni Flash 1.2 selon le pays", "Le contenu est bon, seul le mouvement rate", "Disponibilité variable, coût d'une nouvelle génération"],
      ],
    },
    {
      type: "ol",
      items: [
        "Écris le plan en une ligne avant d'ouvrir l'outil : où commence l'image, où elle finit, ce que le mouvement doit faire voir. « De la vitrine aux mains, pour qu'on découvre le bouquet » est un plan. « Un beau mouvement » ne dit rien au modèle.",
        "Choisis le levier avec le tableau. Un départ et une arrivée précis : première et dernière image. Deux mouvements : découpage minuté. Un seul mouvement simple : les mots suffisent.",
        "Prépare l'image de départ et, si besoin, celle d'arrivée. Même lumière, même tenue, même pluie sur la vitre. Plus les deux images sont éloignées, plus le modèle doit inventer en chemin (c'est une observation de ma part, aucun guide officiel ne le dit).",
        "Écris le prompt de mouvement en le liant au sujet, un mouvement par plan ou par tranche de temps. Nomme le mouvement en anglais si ton outil donne ses exemples en anglais.",
        "Génère d'abord en version courte ou dans le mode le moins cher, et regarde les bords du cadre : c'est là que les décors inventés se déforment pendant un panoramique.",
        "Si le contenu est bon mais pas la caméra, essaie la reprise du clip avant de tout relancer.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant de choisir un mouvement, demande-toi ce que le spectateur doit découvrir à la fin du plan. Si la réponse est « rien de nouveau », laisse la caméra fixe. Un plan fixe bien composé passe mieux qu'un travelling qui ne révèle rien.",
    },
    {
      type: "p",
      text: "Pour préparer l'image de départ, la méthode [image-to-video étape par étape](/blog/image-to-video-ia-methode) reste la base. Si ton plan doit durer plus longtemps qu'un clip, l'article sur [prolonger un plan au-delà de 5 secondes](/blog/prolonger-plan-ia-au-dela-5-secondes) montre comment enchaîner les morceaux, et le choix de focale dans l'image de départ est détaillé dans [35 mm, 50 mm, 85 mm en prompt](/blog/focale-objectif-prompt-ia).",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quand la caméra n'en fait qu'à sa tête",
    },
    {
      type: "h3",
      id: "piege-empiler",
      text: "Empiler trois mouvements dans une phrase",
    },
    {
      type: "p",
      text: "Symptôme : la caméra hésite, tourne sur elle-même, le décor se tord à mi-clip. Tu as demandé un travelling, un panoramique et une montée dans les mêmes cinq secondes. Fix concret : un mouvement par plan, ou un découpage minuté avec un seul mouvement par tranche. C'est la consigne du guide de Kling, et c'est aussi la plus facile à appliquer.",
    },
    {
      type: "h3",
      id: "piege-sens-oppose",
      text: "Faire bouger la caméra contre le sujet",
    },
    {
      type: "p",
      text: "Symptôme : la fleuriste marche vers la gauche, la caméra panote vers la droite, et le modèle ne sait plus qui suit qui. Le guide de Kling met en garde contre ce cas précis. Fix concret : soit la caméra suit le sujet dans le même sens, soit le sujet reste presque immobile et c'est la caméra qui bouge. Pas les deux en sens contraires.",
    },
    {
      type: "h3",
      id: "piege-zoom",
      text: "Écrire « zoom » quand tu veux un travelling",
    },
    {
      type: "p",
      text: "Symptôme : l'image grossit mais rien ne bouge en profondeur, le fond ne glisse pas derrière le sujet, le plan paraît plat. Tu as eu un zoom, c'est-à-dire un changement de focale, comme le distingue le lexique de Runway. Fix concret : écris « push in » ou « dolly in » quand tu veux que la caméra avance physiquement, et garde « zoom » pour l'effet de focale.",
    },
    {
      type: "h3",
      id: "piege-images-incoherentes",
      text: "Une dernière image qui ne raccorde pas avec la première",
    },
    {
      type: "p",
      text: "Symptôme : le plan démarre dans la boutique au crépuscule et finit dans une autre lumière, avec un comptoir d'une autre couleur. Le modèle a dû fondre deux décors l'un dans l'autre. Fix concret : génère l'image d'arrivée à partir de l'image de départ (même référence, même description de lumière), et vérifie-les côte à côte avant de lancer la vidéo. Les règles de continuité classiques sont rappelées dans le guide des [raccords entre plans IA](/blog/raccord-continuite-plans-ia).",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer demain",
    },
    {
      type: "p",
      text: "Prends ton dernier plan raté et pose-toi une seule question : ce qui a échoué, c'est le trajet, l'arrivée ou l'enchaînement ? Un trajet raté se règle avec des mots plus précis et un seul mouvement. Pour une arrivée qui tombe à côté, impose une dernière image, et si c'est l'enchaînement qui coince, découpe le clip en tranches de secondes. Et si le reste du clip était bon, essaie de refaire seulement la caméra avant de tout relancer.",
    },
    {
      type: "p",
      text: "Si le plan rate pour une autre raison que la caméra, la liste des [10 erreurs qui ruinent un plan vidéo IA](/blog/erreurs-video-ia-eviter) couvre la préparation et la génération.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "De l'idée au film, plan par plan",
      text: "Dans ma formation IA gratuite, tu pars d'une idée, tu écris le scénario, tu fais le storyboard, puis tu génères tes plans en vidéo. C'est au moment du storyboard que tu décides où la caméra bouge, et pourquoi.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 1er décembre 2026 la bibliothèque de termes de caméra de Runway (exemples Gen-4.5, distinction zoom et push in), le guide de Kling sur le contrôle de caméra publié le 13 août 2026 (un mouvement principal par plan, storyboard multi-plans de Kling 3.0 Omni), deux pages d'aide de Google Flow (fonctions de Veo 3.1 Lite dont le mode première et dernière image, retrait de Veo 3.1 Fast, Veo 3.1 Quality et Omni Flash 1.1 le 5 décembre 2026, édition par prompt avec Omni Flash 1.2 réservée à certains pays), le billet de Google du 25 novembre 2025 sur l'ajustement de caméra dans Flow, l'annonce de Luma Ray3.2 (jusqu'à 16 keyframes par clip) et la présentation de Seedance 2.5 datée du 31 juillet 2026 (contrôle par timestamps, exemple d'édition du seul mouvement de caméra).",
        "Les captures ont été prises le même jour sans accepter de cookies. La page de Runway n'a pas pu être capturée (vérification anti-robot), elle est seulement citée. La fleuriste et les prompts sont inventés pour l'article et n'ont pas été générés : aucun résultat de génération n'est montré ni décrit.",
      ],
      teste: ["Lecture des pages officielles citées et relevé des fonctions de contrôle de caméra de chaque outil"],
      nonTeste: [
        "Les prompts de l'article, non lancés dans un générateur",
        "La disponibilité en France de l'édition vidéo d'Omni Flash 1.2 dans Flow",
        "Le respect réel des tranches de secondes par Kling et Seedance",
        "Les coûts en crédits des modes première et dernière image et de la reprise d'un clip",
      ],
      sources: [
        { label: "Runway, Camera Terms, Prompts & Examples (relu le 01/12/2026)", href: RUNWAY_TERMS },
        { label: "Kling AI, Camera Control guide, 13/08/2026 (relu le 01/12/2026)", href: KLING },
        { label: "Aide Google Flow, modèles et fonctions prises en charge (relue le 01/12/2026)", href: FLOW },
        { label: "Aide Google Flow, éditer des vidéos et construire des scènes (relue le 01/12/2026)", href: FLOW_EDIT },
        { label: "Luma, Introducing Ray3.2 (relu le 01/12/2026)", href: LUMA },
        { label: "ByteDance Seed, Introducing Seedance 2.5, 31/07/2026 (relu le 01/12/2026)", href: SEEDANCE },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-01 -->
