import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-11-30";
const IMG = "/images/articles/challenge-7-jours-video-ia";
const RUNWAY = "https://runwayml.com/pricing";
const KOULECHOV = "https://fr.wikipedia.org/wiki/Effet_Koulechov";
const AUDIO = "https://support.google.com/youtube/answer/3376882?hl=fr";

const FAQ = [
  {
    question: "Combien de temps par jour faut-il pour ce challenge vidéo IA ?",
    answer:
      "Compte 30 à 45 minutes par jour, un peu plus le dernier jour pour le montage final. Chaque exercice tient sur un seul objectif : un plan, un mouvement, un raccord, un son. Si tu dépasses une heure, c'est en général que tu as relancé la génération au lieu de corriger ton image de départ.",
  },
  {
    question: "Peut-on faire le challenge avec un compte gratuit ?",
    answer:
      "Oui, à condition de compter tes crédits avant de commencer. Le plan gratuit de Runway donne 125 crédits une seule fois, qui n'expirent pas, selon sa page de tarifs relue le 30 novembre 2026. D'après la même page, 625 crédits valent 104 secondes de Gen-4 Turbo, donc 125 crédits font une vingtaine de secondes. Si ton outil ne couvre pas tous les clips, fais les jours 2 et 4 en images fixes et garde la vidéo pour les jours 1, 3, 6 et 7.",
  },
  {
    question: "Quel outil choisir pour s'entraîner à la vidéo IA ?",
    answer:
      "N'importe quel générateur qui accepte une image de départ (image-to-video) et des clips de 5 secondes fait l'affaire : Runway, Kling, Veo ou un autre. Garde le même outil toute la semaine. Si tu changes de modèle au jour 4, tu ne sauras plus si un progrès vient de toi ou de l'outil.",
  },
  {
    question: "Pourquoi garder la même scène pendant 7 jours ?",
    answer:
      "Parce que tu compares tes essais entre eux. Avec la même vendeuse de marrons du lundi au dimanche, tu vois tout de suite si ton deuxième plan raccorde avec le premier, si ton personnage tient sur trois cadrages, si le son change la perception. Une scène nouvelle chaque jour te donne sept débuts et aucune progression mesurable.",
  },
  {
    question: "Quelle musique utiliser sans problème de droits ?",
    answer:
      "La bibliothèque audio de YouTube Studio propose de la musique et des effets sonores libres de droits. L'aide YouTube précise que les titres sous licence Creative Commons exigent de citer l'artiste dans la description, et qu'un filtre « Attribution non requise » permet de les éviter. Pour un exercice, prends plutôt une ambiance et deux bruitages qu'une musique qui cache tout.",
  },
  {
    question: "Que faire après les 7 jours ?",
    answer:
      "Refais le jour 7 sur une autre scène, sans regarder tes notes, et compare le temps passé. Ensuite, passe sur un programme plus long qui couvre aussi l'image et l'écriture, comme le programme sur 30 jours du blog, ou la formation IA gratuite si tu veux un parcours guidé du script au montage.",
  },
];

export const challenge7JoursVideoIa: Article = {
  title: "Challenge vidéo IA : 7 jours, 7 exercices pour progresser",
  slug: "challenge-7-jours-video-ia",
  description:
    "Un exercice vidéo IA par jour pendant une semaine, sur une seule scène : plan fixe, caméra, personnage, raccord, son, montage et film de 30 secondes.",
  excerpt:
    "Sept jours, une seule scène, un exercice par jour. À la fin de la semaine, tu as un film de 30 secondes et surtout tu sais pourquoi chaque plan marche ou rate.",
  category: "ia-video",
  tags: ["vidéo ia", "exercices", "s'entraîner", "image-to-video", "montage"],
  date: "2026-11-30",
  updatedAt: "2026-11-30",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/challenge-7-jours-video-ia.webp",
  imageAlt:
    "Sur un marché de Noël alsacien à la tombée de la nuit, un jeune homme accroupi filme au téléphone une vendeuse de marrons chauds penchée sur son brasero",
  keywords: [
    "s'entraîner vidéo ia",
    "exercices vidéo ia",
    "challenge vidéo ia",
    "progresser en vidéo ia",
    "apprendre la vidéo ia",
  ],
  relatedSlugs: ["formation-ia-video", "erreurs-video-ia-eviter", "image-to-video-ia-methode"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as testé trois générateurs, fait vingt clips, et tu n'as toujours pas l'impression de progresser.** C'est normal. Générer au hasard ressemble à de l'entraînement, mais chaque clip part d'une idée différente et tu ne peux rien comparer. Un guitariste qui veut progresser rejoue la même gamme jusqu'à ce qu'elle sorte propre.",
    },
    {
      type: "p",
      text: "Voici une semaine d'exercices vidéo IA, un par jour, 30 à 45 minutes chacun. Chaque jour travaille une seule compétence : un plan fixe, un mouvement de caméra, un personnage qui tient, un raccord, le son, le montage. Le dimanche, tu assembles un film de 30 secondes avec tout ce que tu as appris.",
    },
    {
      type: "p",
      text: "Et tu gardes **la même scène du lundi au dimanche.** Je te propose la mienne, une vendeuse de marrons chauds sur un marché de Noël au crépuscule. C'est un exemple inventé pour l'article, prends-la ou remplace-la, mais ne la change plus en cours de route.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Pourquoi s'entraîner à la vidéo IA en exercices courts",
    },
    {
      type: "h3",
      id: "une-competence-par-jour",
      text: "Une compétence par jour, sinon tu ne sais pas ce qui a marché",
    },
    {
      type: "p",
      text: "Quand tu fais un clip « complet » dès le départ (personnage, mouvement, ambiance, son), tu changes cinq choses à la fois. Le résultat est meilleur ou pire, et tu ne sais pas pourquoi. Un exercice qui isole une seule variable te donne une réponse claire : ce mouvement de caméra tient ou ne tient pas sur cette image.",
    },
    {
      type: "p",
      text: "Ça rend aussi la semaine tenable. Trente minutes pour un seul objectif se trouvent même un mardi soir, alors qu'un « projet de court métrage » sans découpage finit repoussé de semaine en semaine.",
    },
    {
      type: "h3",
      id: "budget-credits",
      text: "Le vrai frein, c'est le budget de crédits",
    },
    {
      type: "p",
      text: "Avant le premier jour, ouvre la page de tarifs de ton outil et fais le calcul. Chez Runway, le plan gratuit donne 125 crédits une seule fois, et la page précise qu'ils n'expirent pas. La même page indique que 625 crédits correspondent à 104 secondes de Gen-4 Turbo : 125 crédits, c'est donc une vingtaine de secondes de vidéo, soit quatre clips de 5 secondes.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-gratuit.webp`,
      alt: "Page de tarifs Runway : le plan Free à 0 dollar avec 125 crédits en une fois, à côté des plans Standard, Pro et Max",
      caption: "Page de tarifs de Runway (vue annuelle, offre Black Friday affichée) : le plan Free donne 125 crédits en une fois. Capture du 30 novembre 2026.",
      source: RUNWAY,
      capturedAt: CAPTURE,
      width: 960,
      height: 610,
    },
    {
      type: "p",
      text: "Quatre clips ne suffisent pas pour sept jours. D'où la règle du challenge : **tu travailles l'image d'abord, la vidéo ensuite.** Une image coûte beaucoup moins qu'un plan animé, alors tu fais tes essais dessus et tu n'animes que ce qui est validé. Si ton outil gratuit est trop juste, les jours 2 et 4 se font en images fixes. Pour Kling et les autres, les guides en ligne donnent des chiffres de crédits gratuits qui se contredisent : regarde le solde affiché dans ton compte.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Le challenge vidéo IA, jour par jour",
    },
    {
      type: "table",
      caption: "La semaine en un coup d'œil (scène : une vendeuse de marrons sur un marché de Noël)",
      headers: ["Jour", "Exercice", "Ce que tu produis", "Clips vidéo"],
      rows: [
        ["1", "Un plan, une action", "1 clip de 5 s", "1"],
        ["2", "Trois mouvements de caméra sur la même image", "3 clips à comparer", "3 (ou images si budget serré)"],
        ["3", "Le même personnage sur trois cadrages", "3 images + 1 clip", "1"],
        ["4", "Deux plans qui se répondent", "2 clips montés bout à bout", "2 (ou images)"],
        ["5", "Le son avant l'image", "Le clip du jour 1 sonorisé", "0"],
        ["6", "Un visage, trois sens", "Séquence de 15 à 20 s", "3"],
        ["7", "Le film de 30 secondes", "6 plans montés et sonorisés", "2 à 3 nouveaux"],
      ],
    },
    {
      type: "h3",
      id: "jour-1-un-plan",
      text: "Jour 1 : un plan fixe, une seule action",
    },
    {
      type: "p",
      text: "Génère d'abord une image : la vendeuse derrière son brasero, plan moyen, bonnet rouge, lumière orange des braises, ciel bleu du soir derrière elle. Relance l'image jusqu'à ce qu'elle te plaise vraiment, c'est le moment le moins cher de la semaine. Ensuite, anime-la avec un prompt qui ne décrit que le mouvement.",
    },
    {
      type: "quote",
      text: "Elle remue les marrons dans la poêle, la fumée monte, la caméra reste fixe.",
    },
    {
      type: "p",
      text: "Pas de description du décor, pas de « cinématique, 4K ». L'image porte déjà tout ça. Le plan est réussi si le geste est lisible du début à la fin et que rien d'autre ne bouge bizarrement. Si tu veux comprendre pourquoi le texte doit rester court, la méthode [image-to-video étape par étape](/blog/image-to-video-ia-methode) détaille le principe.",
    },
    {
      type: "h3",
      id: "jour-2-camera",
      text: "Jour 2 : trois mouvements de caméra sur la même image",
    },
    {
      type: "p",
      text: "Reprends l'image du jour 1, sans la toucher, et fais trois versions : caméra fixe, lent travelling avant vers ses mains, panoramique vers la gauche qui découvre le marché. Même seed si ton outil le permet. Mets les trois côte à côte et note laquelle raconte quelque chose.",
    },
    {
      type: "p",
      text: "Il y a de bonnes chances que le mouvement le plus simple sorte le plus propre. Un panoramique fait entrer dans le cadre ce que ton image ne montrait pas, le modèle doit l'inventer, et c'est souvent sur les bords que les stands se mettent à fondre. Si tu ne connais pas les termes, le lexique des [mouvements de caméra en termes simples](/blog/mouvement-camera-ia-video-termes-simples) te donne les mots à écrire.",
    },
    {
      type: "p",
      text: "Budget serré ? Fais l'exercice en images : génère la première et la dernière image de chaque mouvement. Tu entraînes le même œil.",
    },
    {
      type: "h3",
      id: "jour-3-personnage",
      text: "Jour 3 : la même vendeuse en plan large, moyen et serré",
    },
    {
      type: "p",
      text: "Trois images de la même femme : de loin au milieu du marché, à mi-corps derrière le brasero, en gros plan sur son visage éclairé par les braises. Elle doit rester elle-même : même bonnet, mêmes rides, mêmes mitaines. Utilise l'image du jour 1 comme référence, et n'anime qu'une seule des trois.",
    },
    {
      type: "p",
      text: "C'est l'exercice où l'on perd le plus de temps, et c'est voulu. Si la vendeuse change de visage entre le plan large et le gros plan, tu le découvres aujourd'hui sur trois images, pas dimanche sur six plans montés. Les techniques pour garder un visage stable sont dans le guide sur la [stabilité d'un personnage sur plusieurs plans](/blog/stabilite-personnage-multi-plans).",
    },
    {
      type: "h3",
      id: "jour-4-raccord",
      text: "Jour 4 : deux plans qui se répondent",
    },
    {
      type: "p",
      text: "Plan A : la vendeuse lève les yeux et regarde vers la droite du cadre. Plan B : un enfant emmitouflé tend une pièce, il regarde vers la gauche. Monte les deux bout à bout. Si les regards se croisent, ton cerveau croit qu'ils sont face à face, alors qu'ils ont été générés séparément.",
    },
    {
      type: "p",
      text: "Vérifie trois choses au montage : la direction des regards, la lumière (le brasero doit éclairer les deux du même côté) et la neige, qui ne peut pas tomber dans un plan et pas dans l'autre. Ce sont les raccords classiques du cinéma, détaillés dans le guide des [raccords et de la continuité entre plans IA](/blog/raccord-continuite-plans-ia).",
    },
    {
      type: "h3",
      id: "jour-5-son",
      text: "Jour 5 : le son, sans générer un seul clip",
    },
    {
      type: "p",
      text: "Journée sans crédits. Reprends le clip du jour 1 et sonorise-le : une ambiance de marché (voix lointaines, pas dans la neige), le crépitement des marrons, un bruit de poêle qu'on secoue. Pas de musique aujourd'hui, elle masquerait le travail.",
    },
    {
      type: "screenshot",
      src: `${IMG}-bibliotheque-audio.webp`,
      alt: "Page d'aide YouTube Utiliser la musique et les effets sonores de la bibliothèque audio : sons libres de droits, accessibles dans YouTube Studio",
      caption: "L'aide YouTube sur la bibliothèque audio de YouTube Studio, musique et effets sonores libres de droits. Capture du 30 novembre 2026.",
      source: AUDIO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 630,
    },
    {
      type: "p",
      text: "La bibliothèque audio de YouTube Studio a un onglet d'effets sonores filtrable par catégorie et par durée. Attention à un détail de l'aide : les titres sous licence Creative Commons exigent de citer l'artiste dans la description, le filtre « Attribution non requise » t'évite la question. Pour aller plus loin, l'article sur les [bruitages et le sound design IA](/blog/bruitages-sound-design-ia) montre comment générer tes propres sons.",
    },
    {
      type: "p",
      text: "Regarde le clip muet, puis le clip sonorisé. Avec le son, le même plan de 5 secondes paraît souvent plus long et plus vrai. Garde les deux versions, tu les ressortiras le jour où quelqu'un te dira que le son peut attendre.",
    },
    {
      type: "h3",
      id: "jour-6-montage",
      text: "Jour 6 : un visage, trois sens",
    },
    {
      type: "p",
      text: "Génère un gros plan de la vendeuse au visage neutre, qui regarde hors champ. Puis trois plans de ce qu'elle regarde : un enfant qui court vers le stand, un homme qui part sans payer, un vieux couple qui danse sous les guirlandes. Monte trois fois le même visage, chacun suivi d'un plan différent.",
    },
    {
      type: "screenshot",
      src: `${IMG}-koulechov.webp`,
      alt: "Article Wikipédia Effet Koulechov : expérience de 1921 ou 1922, le même gros plan de l'acteur Ivan Mosjoukine monté avec une assiette de soupe, une femme dans un cercueil et une fillette qui joue",
      caption: "L'article Wikipédia sur l'effet Koulechov, avec le récit de l'expérience attribuée à Lev Koulechov. Capture du 30 novembre 2026.",
      source: KOULECHOV,
      capturedAt: CAPTURE,
      width: 790,
      height: 620,
    },
    {
      type: "p",
      text: "Tu reproduis là l'expérience racontée sous le nom d'[effet Koulechov](https://fr.wikipedia.org/wiki/Effet_Koulechov) : selon le récit rapporté par Wikipédia, le même plan neutre de l'acteur Ivan Mosjoukine paraissait exprimer l'appétit, la tristesse ou la tendresse selon l'image montée après lui. L'article rappelle aussi que la réalité historique de l'expérience est discutée. Peu importe pour ton exercice : tu vas voir par toi-même que le sens naît du montage, et que tu n'as pas besoin d'un modèle capable de jouer une émotion subtile.",
    },
    {
      type: "h3",
      id: "jour-7-film",
      text: "Jour 7 : le film de 30 secondes",
    },
    {
      type: "p",
      text: "Écris d'abord six lignes, une par plan, avant d'ouvrir le générateur. Exemple : 1. plan large du marché qui s'allume. 2. la vendeuse remue les marrons. 3. l'enfant arrive en courant. 4. elle lève les yeux. 5. il tend sa pièce. 6. gros plan du cornet de papier fumant dans ses mains. Tu as déjà trois ou quatre de ces plans dans ta semaine, il t'en manque deux ou trois.",
    },
    {
      type: "ol",
      items: [
        "Liste les plans déjà faits et ceux qui manquent.",
        "Génère les images manquantes en reprenant ta référence du jour 3.",
        "Anime-les avec un prompt de mouvement court, comme au jour 1.",
        "Monte les six plans, vérifie les regards et la lumière comme au jour 4.",
        "Pose l'ambiance et les bruitages du jour 5, une musique discrète si tu veux.",
        "Exporte au format de ta plateforme, décidé avant de générer.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant de monter, écris sur un papier ce que le spectateur doit ressentir à la fin des 30 secondes, en trois mots maximum. Chaque plan qui ne sert pas ces trois mots sort du montage, même s'il est beau.",
    },
    {
      type: "p",
      text: "Si tu publies ton film, regarde si la plateforme demande de le signaler comme contenu généré : les règles de YouTube, TikTok et Meta sont résumées dans [déclarer son contenu IA](/blog/declarer-contenu-ia-plateformes).",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Là où la semaine déraille",
    },
    {
      type: "h3",
      id: "piege-changer-scene",
      text: "Changer de scène au milieu de la semaine",
    },
    {
      type: "p",
      text: "Le mercredi, la vendeuse de marrons t'ennuie et tu passes sur un vaisseau spatial. Tu repars de zéro, et ton travail du jour 3 ne sert plus à rien le dimanche. Fix concret : garde ta scène, change seulement l'angle ou l'heure si tu as besoin d'air. Le marché à minuit, c'est encore le même marché.",
    },
    {
      type: "h3",
      id: "piege-relancer",
      text: "Relancer au lieu de corriger",
    },
    {
      type: "p",
      text: "Un plan rate, tu cliques à nouveau sur « Générer » en espérant mieux, quatre fois de suite. Ton budget fond et tu n'apprends rien. Fix concret : après deux échecs, arrête-toi et cherche la cause, souvent l'image de départ ou un prompt trop chargé. Les causes classiques sont listées dans les [10 erreurs qui ruinent un plan vidéo IA](/blog/erreurs-video-ia-eviter).",
    },
    {
      type: "h3",
      id: "piege-pas-de-notes",
      text: "Ne rien noter",
    },
    {
      type: "p",
      text: "Le dimanche, tu ne te souviens plus du prompt qui avait donné le bon travelling du mardi. Fix concret : un fichier texte, une ligne par essai, avec le prompt, la seed si tu l'as, et un mot (« ok », « bras qui fond », « trop rapide »). Cinq secondes par ligne, et ta semaine devient réutilisable.",
    },
    {
      type: "h3",
      id: "piege-sauter-son",
      text: "Sauter le jour 5 parce qu'il n'y a « rien à générer »",
    },
    {
      type: "p",
      text: "Le jour 5 est le plus tentant à sauter. À mon avis, c'est pourtant lui qui change le plus le résultat final. Un film IA muet ou noyé sous une musique de stock se repère tout de suite. Fix concret : fais au moins une ambiance et un bruitage synchronisé avec un geste. Si tu n'as que 15 minutes ce jour-là, fais seulement le bruit de la poêle.",
    },
    {
      type: "h2",
      id: "apres-le-challenge",
      text: "Et après ces 7 jours ?",
    },
    {
      type: "p",
      text: "Refais le jour 7 sur une nouvelle scène, sans tes notes, et chronomètre-toi. Si tu vas deux fois plus vite, la semaine a servi. Pour la suite, le [programme sur 30 jours](/blog/plan-apprentissage-ia-image-video-30-jours) couvre aussi l'image et le prompt, et le pilier sur la [formation IA vidéo](/blog/formation-ia-video) reprend tout le parcours, de l'écriture au montage.",
    },
    {
      type: "p",
      text: "Commence demain matin par le jour 1 : une image, une phrase de mouvement, cinq secondes.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Passer de l'exercice au vrai projet",
      text: "Dans ma formation IA gratuite, je reprends ce que tu as travaillé cette semaine (image de départ, mouvement, raccord, son, montage) sur un projet complet, du script jusqu'à l'export.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 30 novembre 2026 la page de tarifs de Runway (plan Free, 125 crédits uniques qui n'expirent pas, équivalence 625 crédits = 104 secondes de Gen-4 Turbo), l'aide YouTube sur la bibliothèque audio et l'article Wikipédia en français sur l'effet Koulechov. Les captures ont été prises le même jour, sans accepter de cookies. La page d'aide Runway sur le plan gratuit n'a pas pu être lue (vérification anti-robot).",
        "La scène de la vendeuse de marrons et les prompts sont inventés pour l'article. Ils n'ont pas été générés : le programme décrit des exercices, il ne montre pas de résultats. L'estimation d'une vingtaine de secondes pour 125 crédits est un calcul proportionnel fait à partir de la page de tarifs.",
      ],
      teste: ["Lecture des trois pages citées et calcul du budget de crédits à partir de la grille Runway"],
      nonTeste: [
        "Les prompts et exercices de l'article, non lancés dans un générateur",
        "Les crédits gratuits de Kling et des autres outils, qui varient selon le compte",
        "Le filigrane éventuel sur les exports du plan gratuit Runway, non vérifié",
      ],
      sources: [
        { label: "Runway, page de tarifs (relue le 30/11/2026)", href: RUNWAY },
        { label: "Aide YouTube, Utiliser la musique et les effets sonores de la bibliothèque audio (relue le 30/11/2026)", href: AUDIO },
        { label: "Wikipédia, Effet Koulechov (relu le 30/11/2026)", href: KOULECHOV },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-11-30 -->
