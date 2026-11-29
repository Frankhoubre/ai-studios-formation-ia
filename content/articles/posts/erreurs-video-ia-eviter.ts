import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-11-29";
const IMG = "/images/articles/erreurs-video-ia-eviter";
const RUNWAY = "https://help.runwayml.com/hc/en-us/articles/37327109429011-Creating-with-Gen-4-Video";
const GOOGLE = "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/video-gen-prompt-guide?hl=fr";

const FAQ = [
  {
    question: "Quelle est l'erreur la plus fréquente en vidéo IA ?",
    answer:
      "Mettre trop de choses dans un seul plan : trois actions, un mouvement de caméra compliqué et un décor qui bouge, le tout en 5 secondes. Le modèle essaie de tout caser et rien ne tient. Un plan, une action, un mouvement de caméra au maximum : cette seule règle règle une bonne partie des ratés.",
  },
  {
    question: "Faut-il décrire l'image de départ dans un prompt image-to-video ?",
    answer:
      "Non, ou très peu. Runway l'écrit dans son aide sur Gen-4 : l'image transmet déjà les sujets, la composition, les couleurs, la lumière et le style, donc le texte doit se concentrer presque entièrement sur le mouvement voulu. Si tu redécris l'image, tu gaspilles tes caractères et tu risques de contredire ce qu'elle montre.",
  },
  {
    question: "Pourquoi écrire « pas de » dans un prompt vidéo ne marche pas ?",
    answer:
      "Parce que le mot que tu veux bannir se retrouve quand même dans le prompt, et le modèle s'en sert. Le guide des prompts de Google pour Veo déconseille « pas de » et « ne pas ». Il recommande de décrire ce que tu veux voir et, si l'outil a un champ négatif, d'y lister simplement les éléments à exclure (« mur, cadre »).",
  },
  {
    question: "Comment éviter de gaspiller ses crédits en vidéo IA ?",
    answer:
      "Fais tes essais sur le modèle le moins cher et en version courte, puis lance la version finale seulement quand le plan est validé. Chez Runway, l'aide de Gen-4 donne 5 crédits par seconde pour Turbo contre 12 pour Gen-4, et recommande de tester d'abord en Turbo. Sur six essais de 10 secondes plus un rendu final, tu passes de 720 à 420 crédits.",
  },
  {
    question: "Peut-on écrire du texte lisible dans une vidéo IA ?",
    answer:
      "Ça arrive, mais c'est rarement fiable, surtout en français avec des accents, et le texte a tendance à bouger d'une image à l'autre. Pour un titre, un prix ou un sous-titre, génère le plan sans texte et ajoute-le au montage. Tu gardes le contrôle de la police, de l'orthographe et du timing.",
  },
  {
    question: "À quoi sert la seed en vidéo IA ?",
    answer:
      "Elle fixe le point de départ aléatoire de la génération. Avec la même seed, la même image et le même prompt, tu peux changer une seule chose et voir son effet réel. Runway propose un réglage « fixed seed » sur Gen-4. Sans seed fixe, deux essais diffèrent aussi par le hasard, et tu ne sais plus ce qui a joué.",
  },
];

export const erreursVideoIaEviter: Article = {
  title: "Vidéo IA : les 10 erreurs qui ruinent tes plans",
  slug: "erreurs-video-ia-eviter",
  description:
    "Trop d'actions, image redécrite, « pas de » dans le prompt, crédits brûlés : les 10 erreurs vidéo IA courantes, avec un prompt avant/après pour chacune.",
  excerpt:
    "Tu as relancé le même plan huit fois et il ne tient toujours pas. Voici les dix erreurs qui reviennent le plus en vidéo IA, chacune avec un prompt avant et après, sur une seule et même scène.",
  category: "ia-video",
  tags: ["vidéo ia", "erreurs", "prompt vidéo", "image-to-video", "crédits"],
  date: "2026-11-29",
  updatedAt: "2026-11-29",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/erreurs-video-ia-eviter.webp",
  imageAlt:
    "Dans un fournil en pierre à l'aube, une réalisatrice entoure au crayon rouge les défauts sur des planches d'images imprimées pendant qu'un boulanger sort des croissants du four",
  keywords: [
    "erreurs vidéo ia",
    "rater une vidéo ia",
    "prompt vidéo ia erreurs",
    "améliorer vidéo ia",
    "crédits vidéo ia",
  ],
  relatedSlugs: ["pourquoi-videos-ia-air-faux", "raccord-continuite-plans-ia", "image-to-video-ia-methode"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Une bonne partie des vidéos IA ratées le sont avant même le clic sur « Générer ».** Le plan est trop chargé, le prompt redécrit une image que le modèle a déjà sous les yeux, ou on a lancé la qualité maximale pour un premier essai. Le modèle n'y est pour rien. Tant mieux, parce que ces erreurs-là se corrigent en changeant ta façon de préparer le plan.",
    },
    {
      type: "p",
      text: "Pour que tu voies la différence, je garde la même scène du début à la fin : **une boulangère sort une plaque de croissants du four, à l'aube, dans un petit fournil.** Pour chaque erreur, tu as le symptôme, un prompt avant et un prompt après. Les prompts sont écrits pour l'article, je ne te montre pas de résultats générés que tu ne pourrais pas vérifier.",
    },
    {
      type: "p",
      text: "Si ton plan a l'air faux pour des raisons de rendu (peau plastique, mouvement trop lisse), c'est l'autre article : [pourquoi tes vidéos IA ont l'air faux](/blog/pourquoi-videos-ia-air-faux). Ici, on traite ce que tu fais en amont, du choix de l'image à la gestion des crédits.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Pourquoi un plan vidéo IA rate",
    },
    {
      type: "h3",
      id: "un-plan-une-decision",
      text: "Un générateur vidéo remplit tout ce que tu ne décides pas",
    },
    {
      type: "p",
      text: "Un modèle vidéo doit trancher sur des centaines de choses : où regarde le personnage, à quelle vitesse il bouge, d'où vient la lumière, ce que fait la caméra. Tout ce que tu ne précises pas, il le choisit à ta place, et souvent dans la moyenne. Tout ce que tu précises en trop, il essaie de le caser dans 5 ou 10 secondes, et ça déborde.",
    },
    {
      type: "p",
      text: "Le bon prompt vidéo est donc précis sur peu de choses. Le guide des prompts de Google pour Veo le dit à sa façon : on n'est pas obligé d'utiliser tous les éléments (sujet, action, décor, caméra, style, son) dans chaque prompt. Choisis ceux qui comptent pour ce plan-là.",
    },
    {
      type: "h3",
      id: "image-premiere-frame",
      text: "L'image de départ fait déjà la moitié du travail",
    },
    {
      type: "p",
      text: "Quand tu pars d'une image, elle devient la première image de ta vidéo. L'aide de Runway sur Gen-4 l'écrit noir sur blanc : l'image fixe le point de départ visuel de toute la génération. Ton personnage, ton décor, ta lumière sont déjà là. Le texte n'a plus qu'un rôle, dire ce qui bouge.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Les 10 erreurs vidéo IA, avec le prompt avant et après",
    },
    {
      type: "table",
      caption: "Les 10 erreurs en un coup d'œil (scène : une boulangère qui sort des croissants du four)",
      headers: ["Erreur", "Ce que tu vois à l'écran", "Correction rapide"],
      rows: [
        ["1. Texte seul pour un plan précis", "Le fournil change à chaque essai", "Valider une image, puis l'animer"],
        ["2. Image redécrite dans le prompt", "Mouvement mou, détails qui dérivent", "Ne décrire que le mouvement"],
        ["3. Trois actions en 5 secondes", "Gestes accélérés ou coupés", "Une action par plan"],
        ["4. Caméra et sujet qui bougent beaucoup", "Image qui flotte, corps déformés", "Un seul mouvement principal"],
        ["5. « Pas de » dans le prompt", "L'élément banni apparaît", "Décrire ce qu'on veut voir"],
        ["6. Texte demandé à l'écran", "Lettres fausses ou qui bougent", "Ajouter le texte au montage"],
        ["7. Mains en gros plan qui manipulent", "Doigts en trop, objet qui fond", "Cadrer plus large ou couper court"],
        ["8. Format choisi après coup", "Tête coupée au recadrage", "Décider la plateforme avant"],
        ["9. Cinq changements entre deux essais", "Impossible de savoir ce qui a marché", "Une variable à la fois, seed fixe"],
        ["10. Qualité maximale dès le premier essai", "Crédits vides avant le bon plan", "Brouillon pas cher, rendu final ensuite"],
      ],
    },
    {
      type: "h3",
      id: "erreur-1-texte-seul",
      text: "Erreur 1 : générer en texte seul un plan qui doit ressembler à quelque chose de précis",
    },
    {
      type: "p",
      text: "Symptôme : tu relances le même prompt et la boulangère change de visage, le four change de forme, le carrelage passe du blanc au vert. Le texte-to-video invente tout à chaque fois. Sur un plan d'ambiance sans contrainte, tu t'en moques. Sur un plan qui doit coller à un décor, un produit ou un personnage, c'est la loterie.",
    },
    {
      type: "table",
      headers: ["Ce que tu fais", "Ce qu'il vaut mieux faire"],
      rows: [["Prompt seul : une boulangère sort des croissants du four à l'aube dans un fournil, ambiance chaleureuse, cinématique", "Tu génères d'abord l'image (la boulangère devant le four ouvert, la plaque dans les mains), tu la valides, puis tu l'animes avec un prompt de mouvement"]],
    },
    {
      type: "p",
      text: "Une image coûte beaucoup moins cher qu'un plan vidéo, alors fais tes essais sur l'image. La méthode complète est dans le guide [image-to-video, étape par étape](/blog/image-to-video-ia-methode).",
    },
    {
      type: "h3",
      id: "erreur-2-image-redecrite",
      text: "Erreur 2 : redécrire l'image dans le prompt image-to-video",
    },
    {
      type: "p",
      text: "Le plan bouge à peine, ou les détails glissent (le tablier change de couleur, la lumière se déplace). Tu as recollé ton prompt d'image, et le modèle essaie de suivre deux descriptions à la fois, la tienne et celle de l'image.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-prompt.webp`,
      alt: "Page d'aide Runway Creating with Gen-4 Video : l'image de départ est obligatoire, sert de première image de la vidéo, et le prompt doit se concentrer presque entièrement sur le mouvement voulu",
      caption: "L'aide de Runway sur Gen-4 : l'image porte déjà sujets, composition, couleurs, lumière et style, le texte décrit le mouvement. Capture du 29 novembre 2026.",
      source: RUNWAY,
      capturedAt: CAPTURE,
      width: 1280,
      height: 760,
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["Une boulangère de 50 ans aux cheveux gris attachés, tablier blanc, fournil en pierre, lumière orange du four, carrelage blanc, croissants dorés, film grain", "Elle tire la plaque hors du four et la pose sur le plan de travail, la vapeur monte, la caméra reste fixe"]],
    },
    {
      type: "p",
      text: "Garde un verbe, une trajectoire et ce que fait la caméra. Tout le reste est déjà dans l'image.",
    },
    {
      type: "h3",
      id: "erreur-3-trop-actions",
      text: "Erreur 3 : empiler trois actions dans un plan de 5 secondes",
    },
    {
      type: "p",
      text: "Tu reconnais celle-là aux gestes accélérés, ou à la dernière action qui n'arrive jamais. Sur Gen-4, Runway propose des durées de 5 ou 10 secondes. Sortir la plaque, la poser, prendre un croissant et sourire à la caméra : quatre actions. Au montage, on en ferait quatre plans.",
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["Elle sort la plaque, la pose, attrape un croissant, le casse en deux et sourit à la caméra", "Plan 1, elle sort la plaque et la pose. Plan 2 (nouvelle image), gros plan sur ses mains qui cassent un croissant"]],
    },
    {
      type: "p",
      text: "Écris ta scène en liste de plans avant d'ouvrir l'outil. Si une phrase contient « puis », elle contient probablement deux plans. Pour enchaîner ces plans sans faux raccord, regarde [comment garder la continuité entre deux plans IA](/blog/raccord-continuite-plans-ia).",
    },
    {
      type: "h3",
      id: "erreur-4-tout-bouge",
      text: "Erreur 4 : faire bouger la caméra et le sujet dans tous les sens",
    },
    {
      type: "p",
      text: "Ici, l'image flotte, le décor se tord, le corps de la boulangère se déforme pendant le mouvement. Un travelling circulaire pendant qu'elle se retourne, c'est beaucoup demander à un modèle. Google prévient d'ailleurs dans son guide que certains angles et mouvements de caméra avancés ne sont pas officiellement pris en charge.",
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["La caméra tourne autour d'elle en zoomant pendant qu'elle se retourne vers la fenêtre", "Caméra fixe, elle se retourne vers la fenêtre. Ou bien : elle reste immobile, la caméra avance lentement vers elle"]],
    },
    {
      type: "p",
      text: "Choisis un seul mouvement principal par plan : le sujet ou la caméra. Si les noms de mouvements te font hésiter, le lexique [des mouvements de caméra en termes simples](/blog/mouvement-camera-ia-video-termes-simples) t'aidera à choisir le bon mot.",
    },
    {
      type: "h3",
      id: "erreur-5-pas-de",
      text: "Erreur 5 : écrire « pas de » dans le prompt",
    },
    {
      type: "p",
      text: "Symptôme : tu écris « pas de clients dans la boutique » et des silhouettes apparaissent derrière la vitrine. Le mot « clients » est dans ton prompt, le modèle le lit. Le guide des prompts de Google (dernière mise à jour le 11 novembre 2026) déconseille clairement les tournures « pas de » et « ne pas ».",
    },
    {
      type: "screenshot",
      src: `${IMG}-google-negatif.webp`,
      alt: "Guide des prompts pour la génération de vidéos de Google Cloud en français, section Requêtes négatives : déconseillé d'écrire pas de ou ne pas, recommandé de décrire ce qu'on ne souhaite pas voir, avec un exemple de chêne animé avant et après",
      caption: "Le guide des prompts de Google pour Veo et Gemini Omni Flash, section « Requêtes négatives ». Capture du 29 novembre 2026, page traduite par Google.",
      source: GOOGLE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["Fournil vide, pas de clients, pas de texte sur les murs", "Elle est seule dans le fournil fermé, volets baissés côté rue. Et dans le champ négatif, si l'outil en a un : clients, texte, enseigne"]],
    },
    {
      type: "p",
      text: "Décris la scène que tu veux. Les exclusions vont en simples mots dans le champ prévu pour ça, quand il existe.",
    },
    {
      type: "h3",
      id: "erreur-6-texte-ecran",
      text: "Erreur 6 : demander au modèle d'écrire du texte à l'écran",
    },
    {
      type: "p",
      text: "L'enseigne « Boulangerie » devient « Boulangeire », les lettres ondulent d'une image à l'autre. Les modèles progressent sur le texte, mais ils trébuchent encore souvent, surtout sur les accents. Et un prix faux dans une pub, personne ne te le pardonnera.",
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["Une ardoise affiche « Croissant 1,20 € » au-dessus du comptoir", "Une ardoise vierge accrochée au-dessus du comptoir. Le texte « Croissant 1,20 € » est posé au montage, dans ta police"]],
    },
    {
      type: "p",
      text: "Tout texte qui doit être juste (titre, prix, nom, sous-titre) passe par le montage, sans exception.",
    },
    {
      type: "h3",
      id: "erreur-7-mains",
      text: "Erreur 7 : cadrer en gros plan des mains qui manipulent un objet",
    },
    {
      type: "p",
      text: "Un sixième doigt apparaît, le croissant fond dans la paume, la plaque traverse le gant. Les mains qui saisissent et tournent un objet restent un point faible des générateurs. Plus le plan est serré et long, plus le défaut saute aux yeux.",
    },
    {
      type: "table",
      headers: ["Le prompt qui rate", "Le prompt corrigé"],
      rows: [["Très gros plan sur ses mains qui détachent un croissant de la plaque, le tournent et le cassent lentement", "Plan taille, elle casse un croissant en deux devant elle, 3 secondes, on coupe au moment où la mie apparaît"]],
    },
    {
      type: "p",
      text: "Simplifie le geste, élargis le cadre, raccourcis le plan. Si l'insert sur les mains est indispensable, fais-le très bref et garde la meilleure seconde au montage.",
    },
    {
      type: "h3",
      id: "erreur-8-format",
      text: "Erreur 8 : choisir le format après coup",
    },
    {
      type: "p",
      text: "Tu as généré en 16:9 pour un Reel, et au recadrage en vertical tu perds la boulangère ou le four. Sur Gen-4, l'aide de Runway liste six formats de sortie, dont le 9:16 en 720x1280. Autant générer directement dans le bon.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-credits.webp`,
      alt: "Tableau Gen-4 Spec Details de l'aide Runway : 12 crédits par seconde pour Gen-4, 5 pour Gen-4 Turbo, durées de 5 ou 10 secondes, image obligatoire, prompt de 1000 caractères, six formats de sortie et 24 images par seconde",
      caption: "Le tableau des caractéristiques de Gen-4 et Gen-4 Turbo dans l'aide Runway (page signalée comme portant sur une ancienne génération de modèles). Capture du 29 novembre 2026.",
      source: RUNWAY,
      capturedAt: CAPTURE,
      width: 1280,
      height: 860,
    },
    {
      type: "table",
      headers: ["Ce que tu fais", "Ce qu'il vaut mieux faire"],
      rows: [["Image de départ en 16:9, plan large du fournil, on verra pour le vertical", "Image de départ en 9:16, la boulangère et la gueule du four alignées dans le tiers central, vidéo générée en 9:16"]],
    },
    {
      type: "p",
      text: "Décide la plateforme avant de créer l'image de départ. Si tu dois livrer les deux formats, compose l'image avec de l'air autour du sujet, ou génère deux images.",
    },
    {
      type: "h3",
      id: "erreur-9-tout-changer",
      text: "Erreur 9 : changer cinq choses entre deux essais",
    },
    {
      type: "p",
      text: "Symptôme : le troisième essai est meilleur, mais tu as changé le prompt, l'image, la durée et le modèle en même temps. Impossible de savoir ce qui a joué, donc impossible de le refaire. Runway propose un réglage « fixed seed » sur Gen-4 justement pour ça : garder le même point de départ aléatoire.",
    },
    {
      type: "table",
      headers: ["Ce que tu fais", "Ce qu'il vaut mieux faire"],
      rows: [["Essai 2 avec un nouveau prompt, une autre image, 10 secondes au lieu de 5 et un autre modèle", "Essai 2 avec la même image, la même seed, la même durée. Seul « la caméra reste fixe » devient « la caméra avance lentement »"]],
    },
    {
      type: "p",
      text: "Note chaque essai sur une ligne (seed, prompt, réglage modifié, verdict). Si la notion de seed est floue, elle est expliquée avec les autres réglages dans [seed, CFG et steps](/blog/seed-cfg-steps-reglages-image-ia).",
    },
    {
      type: "h3",
      id: "erreur-10-qualite-max",
      text: "Erreur 10 : lancer la qualité maximale dès le premier essai",
    },
    {
      type: "p",
      text: "Ton solde fond avant même que le plan soit au point. C'est la façon la plus sûre de jeter tes crédits par les fenêtres. L'aide de Runway donne les chiffres : Gen-4 coûte 12 crédits par seconde, Gen-4 Turbo 5, et Runway recommande lui-même de tester en Turbo avant de passer à Gen-4.",
    },
    {
      type: "p",
      text: "Fais le calcul sur un plan de 10 secondes qui demande six essais avant d'être juste. Tout en Gen-4 : 6 x 120 = 720 crédits. Six essais en Turbo puis un rendu final en Gen-4 : 6 x 50 + 120 = 420 crédits. Tu gardes 300 crédits sur un seul plan. Le même raisonnement marche avec tout outil qui propose un mode rapide ou un brouillon basse définition.",
    },
    {
      type: "p",
      text: "> Pro Tip : fais tes essais en 5 secondes même si ton plan final en fait 10. Le mouvement et le cadrage se jugent très bien sur 5 secondes, et sur Turbo un essai de 5 secondes coûte 25 crédits au lieu de 50.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "La routine pour ne plus les refaire",
    },
    {
      type: "p",
      text: "On commet presque toutes ces erreurs en ouvrant l'outil avant d'avoir décidé le plan. Cette routine tient sur une fiche et demande une dizaine de minutes par plan.",
    },
    {
      type: "ol",
      items: [
        "Écris le plan en une phrase sans « puis » : qui, quelle action, quel mouvement de caméra.",
        "Choisis la plateforme et donc le format (9:16, 16:9, 1:1).",
        "Génère et valide l'image de départ dans ce format, sans texte.",
        "Écris le prompt vidéo avec le mouvement seulement, sans « pas de ».",
        "Lance un essai court sur le modèle le moins cher, seed notée.",
        "Corrige une seule chose par essai, garde la même seed.",
        "Lance le rendu final seulement quand le brouillon est validé.",
        "Au montage : texte, prix, sous-titres, et coupe des secondes ratées.",
      ],
    },
    {
      type: "p",
      text: "Avant de publier, passe ton montage dans la [checklist qualité vidéo IA avant publication](/blog/checklist-qualite-video-ia-avant-publication). Et si ton plan est réaliste, vérifie s'il faut le signaler : les règles des plateformes sont résumées dans [déclarer son contenu IA](/blog/declarer-contenu-ia-plateformes).",
    },
    {
      type: "p",
      text: "Ce soir, reprends ton dernier plan raté et passe-le dans le tableau du début. Il y a de bonnes chances qu'il cumule deux ou trois des dix erreurs. Corrige-les une par une, sur la même seed, et compare.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Préparer ses plans avant de dépenser ses crédits",
      text: "Dans ma formation IA gratuite, je montre comment passer d'une idée à des plans vidéo qui tiennent, de l'image de départ au montage, même si tu débutes.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 29 novembre 2026 la page d'aide Runway « Creating with Gen-4 Video » (signalée par Runway comme portant sur une ancienne génération de modèles, Gen-4.5 étant la plus récente) et le guide des prompts pour la génération de vidéos de Google Cloud en français (Gemini Omni Flash et Veo, mis à jour le 11 novembre 2026 selon la page). Les captures ont été prises le même jour, sans accepter de cookies.",
        "La scène de la boulangère et tous les prompts avant/après sont écrits pour l'article. Ils n'ont pas été générés : ils illustrent la correction, ils ne prouvent pas un résultat. Le calcul de crédits reprend les tarifs Gen-4 et Gen-4 Turbo de la page d'aide.",
      ],
      teste: ["Lecture des deux pages officielles et calcul de crédits à partir de la grille Runway"],
      nonTeste: [
        "Les prompts de l'article, non lancés dans un générateur",
        "Les tarifs de Gen-4.5 et des autres outils, non relevés ici",
        "La fiabilité du texte à l'écran modèle par modèle, aucune mesure publique comparable",
      ],
      sources: [
        { label: "Runway Help Center, Creating with Gen-4 Video (relu le 29/11/2026)", href: RUNWAY },
        { label: "Google Cloud, Guide des prompts pour la génération de vidéos (mise à jour du 11/11/2026)", href: GOOGLE },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-11-29 -->
