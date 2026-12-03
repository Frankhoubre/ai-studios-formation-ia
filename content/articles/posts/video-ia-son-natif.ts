import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-03";
const IMG = "/images/articles/video-ia-son-natif";
const VEO_DOC = "https://aistudio.google.com/docs/veo";
const OMNI_DOC = "https://aistudio.google.com/docs/omni";
const GOOGLE_PRICING = "https://aistudio.google.com/docs/pricing";
const KLING_GUIDE = "https://kling.ai/quickstart/klingai-video-3-model-user-guide";
const GROK_DOC = "https://docs.grok.com/developers/model-capabilities/video/generation";
const SORA_HELP = "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation";
const LTX_REPO = "https://github.com/Lightricks/LTX-2";

const FAQ = [
  {
    question: "Quels modèles de vidéo IA génèrent le son en même temps que l'image ?",
    answer:
      "Le 3 décembre 2026, les documentations officielles que j'ai relues annoncent un son généré avec l'image chez Google (Gemini Omni Flash, et Veo 3.1 hors API Gemini), Kling VIDEO 3.0, Grok Imagine de xAI et LTX-2 de Lightricks, ce dernier en poids ouverts. Sora d'OpenAI ne fait plus partie de la liste : l'application a fermé le 26 avril 2026 et l'API le 24 septembre 2026.",
  },
  {
    question: "Est-ce que l'audio natif sait parler français ?",
    answer:
      "Ça dépend du modèle. Le guide de Kling VIDEO 3.0 liste cinq langues pour les dialogues (chinois, anglais, japonais, coréen, espagnol) et précise qu'une réplique écrite dans une autre langue est traduite en anglais. Pour Google et xAI, les pages que j'ai lues ne publient pas de liste de langues. Teste une réplique courte avant de bâtir une scène entière sur des dialogues en français.",
  },
  {
    question: "Le son natif coûte-t-il plus cher ?",
    answer:
      "Chez Kling, oui, et c'est écrit : en 1080p, VIDEO 3.0 coûte 12 crédits par seconde avec l'audio natif contre 8 sans, soit 50 % de plus. Chez xAI, l'audio est inclus par défaut et se coupe avec le paramètre generate_audio. Chez Google, la page tarifs de Gemini Omni Flash affiche un prix par seconde de vidéo sans ligne séparée pour le son.",
  },
  {
    question: "Comment écrire un dialogue dans un prompt vidéo ?",
    answer:
      "La documentation de Veo donne la règle la plus simple : mets la réplique entre guillemets, décris les bruitages explicitement et décris l'ambiance du lieu. Le guide de Kling ajoute le nom du personnage suivi d'une indication de jeu entre parenthèses avant la réplique. Dans tous les cas, garde des phrases courtes : un clip de 8 secondes ne laisse la place qu'à une ou deux répliques.",
  },
  {
    question: "Faut-il garder le son natif au montage ?",
    answer:
      "Pour un clip isolé sur les réseaux, souvent oui, c'est le gros avantage. Pour un film de plusieurs plans, je garde surtout les dialogues et je refais l'ambiance et la musique sur toute la séquence, parce qu'un son généré plan par plan change d'un plan à l'autre. C'est un avis de fabricant, pas une règle.",
  },
  {
    question: "Existe-t-il un modèle open source qui génère vidéo et son ?",
    answer:
      "Oui, LTX-2 de Lightricks. Son dépôt GitHub le présente comme le premier modèle de fondation audio-vidéo basé sur une architecture DiT, avec son et image synchronisés. Le code est sous licence Apache-2.0, les poids sous une licence communautaire propre à Lightricks, et le téléchargement complet pèse environ 66 Gio d'après le README.",
  },
];

export const videoIaSonNatif: Article = {
  title: "Vidéo IA avec son natif : où on en est fin 2026",
  slug: "video-ia-son-natif",
  description:
    "Veo, Gemini Omni Flash, Kling 3.0, Grok Imagine, LTX-2 : quels modèles génèrent le son avec l'image, ce que ça coûte et comment écrire un prompt qui parle.",
  excerpt:
    "Dialogues, bruitages, ambiance : plusieurs modèles vidéo génèrent désormais le son dans la même passe que l'image. Le point au 3 décembre 2026, sources officielles à l'appui, avec la méthode pour écrire un prompt audio.",
  category: "ia-video",
  tags: ["audio natif", "vidéo ia", "kling 3.0", "gemini omni flash", "grok imagine", "ltx-2"],
  date: "2026-12-03",
  updatedAt: "2026-12-03",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-ia-son-natif.webp",
  imageAlt:
    "Dans un petit cinéma de quartier vide, une mixeuse son ajuste des curseurs sur une console posée entre deux rangées de fauteuils rouges pendant qu'un plan de pluie est projeté sur l'écran",
  keywords: [
    "vidéo ia avec son",
    "audio natif vidéo ia",
    "générer vidéo avec son ia",
    "dialogue vidéo ia",
    "kling 3.0 audio",
  ],
  relatedSlugs: ["bruitages-sound-design-ia", "veo-3-generer-videos-ia", "grok-imagine-guide"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Il y a deux ans, une vidéo IA sortait muette, et tu passais une soirée à lui fabriquer une voix, des pas, une pluie.** Aujourd'hui, plusieurs modèles rendent un clip avec le dialogue, les bruitages et l'ambiance déjà calés sur l'image. Reste à savoir lesquels, à quel prix, et dans quelle langue.",
    },
    {
      type: "p",
      text: "J'ai relu le 3 décembre 2026 les documentations officielles de Google, Kling, xAI, OpenAI et Lightricks. Tu trouveras ici quel modèle génère quoi, ce que le son ajoute à la facture, comment écrire un prompt qui parle, et les pièges qui reviennent quand on monte ces clips.",
    },
    {
      type: "p",
      text: "Pour rendre tout ça concret, on suit une scène unique : une serveuse pose une tasse sur le comptoir d'un café un matin de pluie et lance « Il est brûlant, attention ». Exemple construit pour l'article, aucun prompt n'a été généré pour l'écrire. Et un avertissement d'entrée : ce sujet bouge tous les trimestres, deux acteurs ont déjà changé de statut depuis l'été.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que « son natif » veut dire pour une vidéo IA",
    },
    {
      type: "h3",
      id: "une-seule-passe",
      text: "Le son et l'image sortent ensemble",
    },
    {
      type: "p",
      text: "Avec un modèle à audio natif, un seul prompt donne l'image et la piste sonore. Le bruit de la tasse arrive au moment où elle touche le comptoir, les lèvres de la serveuse bougent sur sa réplique. Avant, il fallait générer le clip muet, puis passer par un outil de voix, un outil de bruitage et un outil de [synchronisation labiale](/blog/lip-sync-ia-faire-parler-personnage), en recalant tout à la main.",
    },
    {
      type: "p",
      text: "Le dépôt de LTX-2 décrit bien la chose côté technique : un seul modèle qui contient le son et la vidéo synchronisés. Chez Google, la documentation de Veo écrit simplement que l'audio est généré nativement avec la vidéo, et le tableau des fonctions le marque « Always on », toujours activé.",
    },
    {
      type: "h3",
      id: "trois-couches",
      text: "Dialogue, bruitages, ambiance : trois couches à demander",
    },
    {
      type: "p",
      text: "Reprends le café. Il y a la réplique de la serveuse, le claquement de la tasse sur le zinc, et derrière, la pluie sur la vitre et le percolateur. Dialogue, bruitages, ambiance : un bon prompt audio nomme les trois. La musique est un cas à part : certains modèles en ajoutent si tu la décris, mais aucune des pages que j'ai lues ne la présente comme une fonction garantie.",
    },
    {
      type: "p",
      text: "Si tu veux comprendre ces couches en détail et les fabriquer séparément, l'article sur le [bruitage et le sound design avec l'IA](/blog/bruitages-sound-design-ia) les reprend une par une. Ici, on regarde ce que les modèles vidéo savent faire tout seuls.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Les modèles qui génèrent une vidéo IA avec son en décembre 2026",
    },
    {
      type: "table",
      caption: "Audio natif par modèle, d'après les documentations officielles relues le 3 décembre 2026",
      headers: ["Modèle", "Son généré", "Peut-on couper le son ?", "Ce qu'il faut savoir"],
      rows: [
        ["Gemini Omni Flash (Google)", "Vidéo et audio synchronisés, jusqu'à 15 s", "Pas de paramètre décrit, seulement des consignes dans le prompt", "Remplace Veo 3.1 Preview dans l'API Gemini, environ 0,07 $ par seconde en 720p"],
        ["Veo 3.1 (Google)", "Dialogue, bruitages, ambiance", "Non, audio toujours activé", "Preview arrêtée dans l'API Gemini le 22 octobre 2026"],
        ["Kling VIDEO 3.0", "Dialogue, bruitages, ambiance, de 3 à 15 s", "Oui, mode « No Native Audio »", "Dialogues en 5 langues, le français n'en fait pas partie"],
        ["Grok Imagine (xAI)", "Piste audio par défaut, parole synchronisée sur les modèles 1.5", "Oui, generate_audio=False", "Jusqu'à 3 voix prédéfinies en reference-to-video sur le modèle 1.5"],
        ["LTX-2 (Lightricks)", "Audio et vidéo synchronisés", "Selon ta configuration locale", "Poids ouverts, licence communautaire, environ 66 Gio à télécharger"],
        ["Sora (OpenAI)", "Plus disponible", "Sans objet", "Application fermée le 26 avril 2026, API le 24 septembre 2026"],
      ],
    },
    {
      type: "h3",
      id: "google",
      text: "Google : de Veo 3.1 à Gemini Omni Flash",
    },
    {
      type: "p",
      text: "Côté Google, tout a bougé cet automne. La [documentation de Veo](https://aistudio.google.com/docs/veo) affiche en tête un encadré : les trois versions Preview de Veo 3.1 (standard, Fast et Lite) ont été arrêtées dans l'API Gemini le 22 octobre 2026. Google renvoie vers Gemini Omni Flash, ou vers les versions stables de Veo sur sa plateforme pour entreprises.",
    },
    {
      type: "screenshot",
      src: `${IMG}-veo-arret.webp`,
      alt: "Documentation Google AI Studio de Veo 3.1 : encadré orange indiquant que Veo 3.1 Preview, Fast et Lite ont été arrêtés dans l'API Gemini le 22 octobre 2026, avec un renvoi vers Gemini Omni Flash, puis description de Veo 3.1 comme modèle de vidéos de 8 secondes avec audio généré nativement",
      caption: "Documentation Google AI Studio, page Veo, encadré d'arrêt de Veo 3.1 Preview. Capture du 3 décembre 2026.",
      source: VEO_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 748,
    },
    {
      type: "p",
      text: "La page de [Gemini Omni Flash](https://aistudio.google.com/docs/omni) annonce une vidéo et un audio natif synchronisés jusqu'à 15 secondes, avec une durée réglable de 3 à 15 secondes. Sur la [page tarifs de l'API](https://aistudio.google.com/docs/pricing), le modèle revient à environ 0,07 $ par seconde en 720p. Notre plan de café de 8 secondes coûte donc à peu près 0,56 $, son compris. Si tu utilises Veo dans Flow ou dans l'application Gemini, regarde ce que ton offre propose aujourd'hui : l'article sur [Veo 3](/blog/veo-3-generer-videos-ia) détaille ces accès.",
    },
    {
      type: "p",
      text: "La même doc publie une méthode de prompt audio en trois lignes, que tu peux reprendre telle quelle sur les autres modèles.",
    },
    {
      type: "screenshot",
      src: `${IMG}-veo-audio.webp`,
      alt: "Section Prompting for audio de la documentation Veo : utiliser des guillemets pour le dialogue, décrire explicitement les effets sonores comme des pneus qui crissent, décrire l'ambiance sonore du lieu comme un bourdonnement en fond",
      caption: "Documentation Google AI Studio, page Veo, section « Prompting for audio ». Capture du 3 décembre 2026.",
      source: VEO_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 748,
    },
    {
      type: "h3",
      id: "kling",
      text: "Kling VIDEO 3.0 : le plus complet, sauf en français",
    },
    {
      type: "p",
      text: "Le [guide officiel de Kling VIDEO 3.0](https://kling.ai/quickstart/klingai-video-3-model-user-guide) va loin sur le son. Tu peux lier une voix à un personnage au moment de le créer, à partir d'une vidéo de lui ou d'un extrait audio, et le guide déconseille ensuite de redécrire cette voix dans le prompt. Plusieurs personnages peuvent se répondre dans le même plan, chacun avec sa réplique.",
    },
    {
      type: "p",
      text: "Mais lis bien le paragraphe sur les langues. VIDEO 3.0 produit des dialogues en chinois, anglais, japonais, coréen et espagnol. Une réplique écrite dans une autre langue est traduite en anglais. Notre « Il est brûlant, attention » risque donc de sortir en anglais.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-langues.webp`,
      alt: "Guide Kling VIDEO 3.0 : exemple de prompt avec plusieurs personnages et leurs répliques annotées de leur ton, puis paragraphe indiquant que les dialogues sont produits en cinq langues, chinois, anglais, japonais, coréen et espagnol, et qu'une autre langue est traduite en anglais",
      caption: "Guide utilisateur Kling VIDEO 3.0, sections sur les dialogues à plusieurs personnages et les langues. Capture du 3 décembre 2026.",
      source: KLING_GUIDE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le son a aussi un prix affiché. En 1080p, VIDEO 3.0 coûte 12 crédits par seconde avec l'audio natif, 8 sans. En 720p, 9 contre 6. Le contrôle du timbre de voix ajoute 2 crédits par seconde.",
    },
    {
      type: "screenshot",
      src: `${IMG}-kling-credits.webp`,
      alt: "Tableau des tarifs de Kling VIDEO 3.0 : 12 crédits par seconde en 1080p et 9 en 720p avec audio natif, 8 et 6 crédits par seconde sans audio natif, et une ligne pour le contrôle du timbre de voix",
      caption: "Guide utilisateur Kling VIDEO 3.0, section « Model Pricing ». Capture du 3 décembre 2026.",
      source: KLING_GUIDE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fais le calcul sur une vraie séance. Tu cherches le bon cadrage et tu génères dix essais de 5 secondes en 1080p : 600 crédits avec le son, 400 sans. Les 200 crédits d'écart, tu les dépenses pour écouter des sons que tu vas jeter. Pour la syntaxe des prompts Kling, plan par plan, les [exemples de prompts Kling](/blog/prompts-kling-exemples) sont là.",
    },
    {
      type: "h3",
      id: "grok",
      text: "Grok Imagine : le son par défaut, coupé par un paramètre",
    },
    {
      type: "p",
      text: "Chez xAI, la [documentation de génération vidéo](https://docs.grok.com/developers/model-capabilities/video/generation) est claire : les vidéos sortent avec une piste audio par défaut, et la parole est synchronisée sur les lèvres avec grok-imagine-video-1.5 et sa version lite. Pour une vidéo muette, tu passes generate_audio à false. Le modèle 1.5 accepte aussi jusqu'à trois voix prédéfinies en mode reference-to-video.",
    },
    {
      type: "screenshot",
      src: `${IMG}-grok-audio.webp`,
      alt: "Documentation développeur de Grok Imagine, section Audio : les vidéos générées incluent une piste audio par défaut avec parole synchronisée sur les modèles 1.5, jusqu'à 3 voix prédéfinies en reference-to-video, et exemple de requête avec generate_audio à false pour une vidéo muette",
      caption: "Documentation développeur xAI, page Video Generation, section « Audio ». Capture du 3 décembre 2026.",
      source: GROK_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La durée va de 1 à 15 secondes, 8 par défaut. Pour choisir entre les modèles de la famille selon le prix, le [guide Grok Imagine](/blog/grok-imagine-guide) a fait le tri.",
    },
    {
      type: "h3",
      id: "ltx-sora",
      text: "LTX-2 en local, et Sora qui a quitté la liste",
    },
    {
      type: "p",
      text: "Si tu veux le son natif chez toi, sans abonnement, le [dépôt GitHub de LTX-2](https://github.com/Lightricks/LTX-2) est le point de départ. Lightricks le présente comme le premier modèle de fondation audio-vidéo de type DiT, avec son et image synchronisés. Le README recommande désormais la version LTX-2.5, le code est sous licence Apache-2.0 et les poids sous une licence communautaire maison, à lire avant tout usage commercial. Prévois environ 66 Gio de téléchargement et une carte graphique sérieuse.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ltx-readme.webp`,
      alt: "Page GitHub du dépôt Lightricks LTX-2 : README décrivant LTX-2 comme le premier modèle de fondation audio-vidéo basé sur DiT avec audio et vidéo synchronisés, fichiers de licence et licence Apache-2.0 du code dans la colonne de droite",
      caption: "Dépôt GitHub Lightricks/LTX-2, début du README. Capture du 3 décembre 2026.",
      source: LTX_REPO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Sora 2 avait fait du bruit avec son audio à sa sortie, fin septembre 2025. D'après [la page d'aide d'OpenAI sur l'arrêt de Sora](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation), l'application et le site ont fermé le 26 avril 2026, puis l'API le 24 septembre 2026. Si un tutoriel te propose encore Sora pour un clip parlant, il date. Les remplaçants sont dans l'article sur les [alternatives à Sora](/blog/alternatives-sora).",
    },
    {
      type: "h3",
      id: "methode-prompt",
      text: "Écrire un prompt de vidéo IA avec son, en 5 étapes",
    },
    {
      type: "ol",
      items: [
        "Décris d'abord l'image comme d'habitude : sujet, action, cadrage, lumière. Le son se cale sur ce qui se passe à l'écran.",
        "Ajoute la réplique entre guillemets, précédée du personnage et du ton : La serveuse (voix fatiguée, sourire) : « Il est brûlant, attention. » Une ou deux répliques courtes pour 8 secondes, pas plus.",
        "Nomme les bruitages qui comptent, avec le moment : la tasse qui claque sur le zinc, la porte du café qui grince.",
        "Décris l'ambiance du lieu en une phrase : pluie régulière contre la vitre, percolateur qui siffle au fond.",
        "Dis ce que tu ne veux pas entendre, en phrase positive : « seulement les sons du café, aucune musique ». Puis écoute le résultat au casque avant de juger l'image.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : fais tes essais de cadrage son coupé quand le modèle le permet (Kling, Grok), et n'active l'audio que sur le plan retenu. Tu paies le son une fois, sur le seul clip qui finira dans le montage.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les pièges de l'audio natif",
    },
    {
      type: "h3",
      id: "piege-langue",
      text: "Écrire la réplique en français sans vérifier la langue",
    },
    {
      type: "p",
      text: "Symptôme : ta serveuse parle anglais, ou un français approximatif sur des lèvres mal calées. Chez Kling, c'est même documenté pour toute langue hors des cinq listées. Fix concret : teste une seule réplique courte en français avant d'écrire la scène. Si ça ne passe pas, génère le plan sans dialogue et ajoute la voix ensuite avec un outil de [voix off IA](/blog/voix-off-ia-guide), puis une synchronisation labiale.",
    },
    {
      type: "h3",
      id: "piege-texte-long",
      text: "Mettre trop de texte dans un plan court",
    },
    {
      type: "p",
      text: "Symptôme : la réplique est coupée au milieu, ou débitée à toute vitesse. Un plan de 8 secondes avec une action à jouer ne contient pas trois phrases. Fix concret : compte grosso modo deux à trois mots par seconde de parole et garde de la marge pour l'action. Une réplique de six mots, c'est déjà bien.",
    },
    {
      type: "h3",
      id: "piege-ambiance",
      text: "Monter des plans dont l'ambiance change à chaque coupe",
    },
    {
      type: "p",
      text: "Symptôme : la pluie tombe fort sur le plan large, devient un crachin sur le contrechamp, disparaît sur le gros plan. Chaque clip a été sonorisé seul, sans connaître ses voisins. Fix concret : au montage, garde les dialogues et les bruitages synchronisés de chaque plan, baisse leur ambiance, et pose une seule nappe d'ambiance continue sous toute la séquence.",
    },
    {
      type: "h3",
      id: "piege-payer",
      text: "Payer le son sur chaque essai",
    },
    {
      type: "p",
      text: "Symptôme : ta réserve de crédits fond deux fois plus vite que prévu. En 1080p chez Kling, l'audio ajoute 50 % au prix de chaque seconde. Fix concret : coupe le son pendant la recherche du plan, puis régénère le plan retenu avec l'audio. Chez Google, où l'audio est toujours actif, raccourcis plutôt la durée des essais.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Mon avis sur l'audio natif aujourd'hui",
    },
    {
      type: "p",
      text: "Pour un clip court qui vit seul sur les réseaux, l'audio natif fait gagner un temps fou : un plan, un prompt, un son déjà calé. Pour un film de plusieurs plans, je m'en sers comme d'une prise son de tournage, utile pour les dialogues et les bruits synchronisés, et je refais l'ambiance et la musique au montage. Et en français, je teste toujours une réplique avant d'y croire.",
    },
    {
      type: "p",
      text: "Ce tableau aura bougé dans trois mois. Garde le réflexe : avant de choisir un modèle pour un projet parlant, relis sa documentation, regarde la liste des langues et le prix du son.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Passer du clip parlant au vrai film",
      text: "Dans ma formation IA gratuite, on part d'une idée, on écrit le scénario, on fait le storyboard et on génère les plans, son compris. Tu y verras comment garder une scène cohérente d'un plan à l'autre, à l'image comme au son.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 3 décembre 2026 la documentation Veo de Google AI Studio (arrêt de Veo 3.1 Preview, Fast et Lite dans l'API Gemini le 22 octobre 2026, audio « Always on », section Prompting for audio), la page Gemini Omni Flash (vidéo et audio natif synchronisés jusqu'à 15 secondes) et la page tarifs de l'API Gemini (environ 0,07 $ par seconde en 720p), le guide utilisateur de Kling VIDEO 3.0 (cinq langues de dialogue, traduction en anglais au-delà, voix liée au personnage, 12 et 8 crédits par seconde en 1080p avec et sans audio, 9 et 6 en 720p, 2 crédits par seconde pour le contrôle du timbre), la documentation vidéo de xAI (piste audio par défaut, generate_audio, 1 à 15 secondes), la page d'aide d'OpenAI sur l'arrêt de Sora et le README du dépôt LTX-2.",
        "Les captures ont été prises le même jour sans accepter de cookies, le bandeau de Google AI Studio a été recadré. La capture de la page d'aide d'OpenAI n'a pas pu être faite (page bloquée en navigation automatisée), elle est seulement liée. La scène du café est un exemple construit : aucun prompt n'a été généré, aucun rendu sonore n'est décrit comme observé.",
      ],
      teste: ["Lecture des documentations officielles citées et relevé des fonctions audio, langues, durées et prix"],
      nonTeste: [
        "La qualité réelle des dialogues en français sur chaque modèle",
        "La synchronisation labiale en conditions réelles",
        "LTX-2.5 en local, et la mémoire graphique nécessaire",
        "Les accès à Veo dans Flow et dans l'application Gemini selon l'offre",
      ],
      sources: [
        { label: "Google AI Studio, documentation Veo (relue le 03/12/2026)", href: VEO_DOC },
        { label: "Google AI Studio, documentation Gemini Omni Flash (relue le 03/12/2026)", href: OMNI_DOC },
        { label: "Google AI Studio, tarifs de l'API Gemini (relus le 03/12/2026)", href: GOOGLE_PRICING },
        { label: "Kling AI, guide utilisateur VIDEO 3.0 (relu le 03/12/2026)", href: KLING_GUIDE },
        { label: "xAI, documentation Video Generation (relue le 03/12/2026)", href: GROK_DOC },
        { label: "OpenAI, aide sur l'arrêt de Sora (relue le 03/12/2026)", href: SORA_HELP },
        { label: "Lightricks, dépôt GitHub LTX-2 (relu le 03/12/2026)", href: LTX_REPO },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-03 -->
