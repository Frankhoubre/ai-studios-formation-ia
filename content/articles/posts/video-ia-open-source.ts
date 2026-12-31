import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-31";
const IMG = "/images/articles/video-ia-open-source";
const OSI = "https://opensource.org/ai/open-source-ai-definition";
const WAN22 = "https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B";
const WAN_ORG = "https://huggingface.co/Wan-AI";
const LTX_LIC = "https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x";
const LTX_HF = "https://huggingface.co/Lightricks/LTX-2.5";
const HUNYUAN = "https://huggingface.co/tencent/HunyuanVideo-1.5";
const HUNYUAN_LIC = "https://huggingface.co/tencent/HunyuanVideo-1.5/blob/main/LICENSE";
const H3 = "https://huggingface.co/MiniMaxAI/MiniMax-H3";
const H3_QA = "https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/QA-about-License.md";
const SANA = "https://huggingface.co/Efficient-Large-Model/SANA-Video_2.5";
const SANA_DOC = "https://github.com/NVlabs/Sana/blob/main/docs/sana_video25.md";
const MAGI = "https://huggingface.co/sand-ai/MAGI-2";

const FAQ = [
  {
    question: "Quel modèle vidéo open source peut-on utiliser commercialement en France ?",
    answer:
      "Sans condition, Wan 2.2 d'Alibaba, sous licence Apache 2.0. LTX-2.5 de Lightricks est aussi utilisable gratuitement pour un usage commercial tant que ton entreprise fait moins de 10 millions de dollars de chiffre d'affaires annuel. HunyuanVideo 1.5, MiniMax H3 et MAGI-2 demandent une autre licence depuis la France, ou n'en prévoient pas.",
  },
  {
    question: "Wan 3.0 est-il open source ?",
    answer:
      "Pas à la date du 31 décembre 2026. L'organisation Wan-AI sur Hugging Face ne publie aucun poids de Wan 3.0 : ses dépôts les plus récents sont des variantes de Wan 2.2, dont Wan 2.2 Animate 2, mis en ligne en août 2026. Wan 3.0 s'utilise par des services en ligne, pas sur ta machine.",
  },
  {
    question: "Quelle carte graphique faut-il pour générer de la vidéo en local ?",
    answer:
      "Ça dépend du modèle. Wan 2.2 en version 5B tourne avec 24 Go de mémoire vidéo selon sa fiche officielle, et ComfyUI annonce 8 Go avec son déchargement. HunyuanVideo 1.5 descend à 14 Go avec le déchargement activé. SANA-Video 2.5 demande environ 46 Go pour un clip de 5 secondes. MAGI-2 réclame huit cartes de 240 Go chacune : ce n'est pas un modèle pour la maison.",
  },
  {
    question: "Quelle différence entre open source et open weights ?",
    answer:
      "Open weights veut dire que les poids du modèle sont téléchargeables. Open source, au sens de l'Open Source Initiative, demande en plus la liberté d'utiliser, d'étudier, de modifier et de partager le système pour n'importe quel usage. La plupart des modèles vidéo dits open source sont des open weights avec une licence maison qui limite certains usages ou certains pays.",
  },
  {
    question: "SANA-Video 2.5 est-il vraiment sous Apache 2.0 ?",
    answer:
      "Ses poids, oui. Mais sa documentation indique que le code d'inférence télécharge au premier lancement le VAE vidéo de LTX-2.5 et le VAE audio de MiniMax H3, qui gardent leurs propres licences. Depuis la France, la licence ouverte de MiniMax H3 ne s'applique pas pour l'instant. Avant un projet client, fais vérifier ce point.",
  },
  {
    question: "Faut-il acheter une carte graphique ou louer un serveur ?",
    answer:
      "Si tu génères quelques clips par semaine, une carte de 24 Go fait tourner Wan 2.2 en 5B, et HunyuanVideo 1.5 descend à 14 Go avec le déchargement. Pour SANA-Video 2.5 ou MiniMax H3, il faut des cartes de 48 à 80 Go, qu'on loue plutôt qu'on achète. Le calcul dépend de ton volume : teste d'abord le modèle sur une machine louée avant d'acheter du matériel.",
  },
];

export const videoIaOpenSource: Article = {
  title: "Vidéo IA open source : 6 modèles à installer chez toi",
  slug: "video-ia-open-source",
  description:
    "Wan 2.2, LTX-2.5, HunyuanVideo 1.5, MiniMax H3, SANA-Video 2.5, MAGI-2 : mémoire requise et licence vue de France, vérifiées le 31 décembre 2026.",
  excerpt:
    "Six modèles vidéo à poids ouverts comptent fin 2026. Deux seulement s'utilisent sans souci pour un client en France. Mémoire, son, licence : le comparatif relu sur les fiches officielles le 31 décembre 2026.",
  category: "ia-video",
  tags: ["open source", "Wan 2.2", "LTX-2.5", "HunyuanVideo", "génération vidéo locale", "licence"],
  date: "2026-12-31",
  updatedAt: "2026-12-31",
  readingTime: 12,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-ia-open-source.webp",
  imageAlt:
    "Dans un garage en pierre d'une ferme bretonne, par un après-midi de pluie, une femme aux cheveux gris courts en pull rouille installe une grosse carte graphique dans une tour d'ordinateur ouverte posée sur un établi en chêne, à côté d'une pile de pages de licence surlignées en jaune et d'un chat gris endormi sur une couverture",
  keywords: [
    "vidéo ia open source",
    "modèle vidéo open source",
    "wan 2.2",
    "ltx-2.5",
    "génération vidéo locale",
    "licence modèle ia",
  ],
  relatedSlugs: ["comfyui-video-workflow", "hailuo-wan-seedance-video-ia", "tendances-video-ia-2027"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Télécharger un modèle vidéo gratuit ne te donne pas le droit de vendre ce qu'il fabrique.** Sur les six modèles à poids ouverts qui comptent fin 2026, un seul s'utilise pour un client en France sans aucune condition, un deuxième sous condition de chiffre d'affaires. Les quatre autres posent un problème de pays, de licence commerciale ou de matériel.",
    },
    {
      type: "p",
      text: "Je les ai repassés un par un le 31 décembre 2026, sur leurs fiches Hugging Face, leurs dépôts GitHub et leurs textes de licence : taille, mémoire vidéo annoncée, son, et ce que dit la licence pour quelqu'un qui travaille depuis Lyon ou Brest. Fil rouge : un petit studio documentaire breton, exemple construit pour l'article, qui veut générer ses plans d'illustration en local avec une carte de 24 Go.",
    },
    {
      type: "p",
      text: "Ici, on choisit le modèle. Pour le brancher et sortir ton premier clip, [le tutoriel vidéo dans ComfyUI](/blog/comfyui-video-workflow) prend le relais, réglage par réglage. Et si tu cherches les versions en ligne de ces familles chinoises, [l'article sur Hailuo, Wan et Seedance](/blog/hailuo-wan-seedance-video-ia) les couvre.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Open source ou poids ouverts : ce que tu télécharges vraiment",
    },
    {
      type: "h3",
      id: "poids-et-licence",
      text: "Des poids, du code, et un texte qui décide du reste",
    },
    {
      type: "p",
      text: "Quand un éditeur publie un modèle vidéo, tu récupères des fichiers de poids (souvent des dizaines de gigaoctets) et un code pour les faire tourner. Le droit de t'en servir, lui, vient d'un troisième fichier : la licence. C'est elle qui dit si tu peux vendre tes rendus, dans quel pays, et à partir de quelle taille d'entreprise tu dois payer.",
    },
    {
      type: "p",
      text: "L'Open Source Initiative a publié [sa définition de l'IA open source](" + OSI + ") : liberté d'utiliser le système pour n'importe quel usage, de l'étudier, de le modifier et de le partager. Avec cette grille, la plupart des modèles vidéo dits « open source » sont plutôt des modèles à poids ouverts sous licence maison. Personne ne ment vraiment, mais le mot reste flou, et sur un projet client ce flou finit par coûter cher.",
    },
    {
      type: "h3",
      id: "trois-questions",
      text: "Les trois questions à poser avant de télécharger 50 Go",
    },
    {
      type: "p",
      text: "Première question : est-ce que ça tient dans ma carte ? Chaque fiche donne une mémoire vidéo minimale, souvent mesurée avec le déchargement activé (le modèle passe par morceaux de la mémoire de l'ordinateur à celle de la carte, plus lentement). Deuxième question : est-ce que la licence s'applique en France, et pour un usage commercial ? Troisième question, celle que presque personne ne pose : **est-ce que le modèle télécharge des composants d'un autre éditeur**, sous une autre licence ? On va voir que ça arrive, et sur un modèle récent.",
    },
    {
      type: "h2",
      id: "comparatif",
      text: "Les six modèles vidéo à poids ouverts qui comptent fin 2026",
    },
    {
      type: "comparison",
      caption: "Modèles vidéo à poids ouverts, vus depuis la France",
      headers: ["Modèle", "Taille", "Mémoire indiquée", "Son", "Licence pour un créateur en France"],
      rows: [
        ["Wan 2.2 TI2V 5B (Alibaba)", "5 milliards de paramètres", "24 Go sur la fiche officielle, 8 Go annoncés par ComfyUI", "Non", "Apache 2.0, usage commercial autorisé"],
        ["LTX-2.5 (Lightricks)", "22 milliards", "Non chiffrée sur les pages lues", "Oui", "Gratuit sous 10 M$ de chiffre d'affaires annuel, licence payante au-delà"],
        ["HunyuanVideo 1.5 (Tencent)", "8,3 milliards", "14 Go minimum avec déchargement", "Non", "La licence ne s'applique pas dans l'Union européenne"],
        ["MiniMax H3 (MiniMax)", "33 milliards", "Exemple officiel sur 4 cartes", "Oui, stéréo", "Licence ouverte hors UE pour l'instant, licence à demander"],
        ["SANA-Video 2.5 (NVIDIA)", "16 milliards", "Environ 46 Go pour 5 s, 80 Go pour 10 à 15 s", "Oui, stéréo", "Poids sous Apache 2.0, mais composants LTX et MiniMax sous leurs licences"],
        ["MAGI-2 (Sand AI)", "482 milliards, dont 27 actifs", "8 cartes d'environ 240 Go", "Oui, stéréo", "Gratuit hors usage commercial, licence écrite pour tout usage commercial"],
      ],
      source: [
        { label: "Hugging Face, fiches des modèles", href: WAN22 },
        { label: "Licence LTX-2.x Community", href: LTX_LIC },
        { label: "Documentation SANA-Video 2.5", href: SANA_DOC },
      ],
      verifieLe: CAPTURE,
      releveLabel: "Fiches et licences relues le",
      note: "La taille de LTX-2.5 vient de la documentation de ComfyUI relue le 12 décembre 2026. Mémoire indiquée par l'éditeur, pas mesurée sur ma machine.",
    },
    {
      type: "h3",
      id: "wan-22",
      text: "Wan 2.2 : le seul qui coche tout sans condition",
    },
    {
      type: "p",
      text: "[La fiche de Wan 2.2 TI2V 5B](" + WAN22 + ") affiche la licence Apache 2.0 dès l'en-tête. Le modèle fait du texte vers vidéo et de l'image vers vidéo en 720p à 24 images par seconde. Sa fiche donne une commande qui tourne sur une carte de 24 Go, du type RTX 4090, avec le déchargement activé. ComfyUI, de son côté, annonce que la version 5B tient sur 8 Go grâce à sa propre gestion de la mémoire. Plus lent, mais ça passe.",
    },
    {
      type: "screenshot",
      src: `${IMG}-wan22-apache.webp`,
      alt: "Fiche Hugging Face du modèle Wan-AI/Wan2.2-TI2V-5B avec les étiquettes Text-to-Video, Diffusers, English, Chinese et License apache-2.0 sous le titre, le logo Wan et le compteur de téléchargements du mois",
      caption: "La fiche officielle de Wan 2.2 TI2V 5B sur Hugging Face, capturée le 31 décembre 2026 : licence Apache 2.0 affichée dans l'en-tête.",
      source: WAN22,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Et Wan 3.0 ? Le 31 décembre 2026, [l'organisation Wan-AI sur Hugging Face](" + WAN_ORG + ") ne publie aucun poids de Wan 3.0. Ses dépôts les plus récents sont des variantes de Wan 2.2, comme Wan 2.2 Animate 2, mis en ligne en août. Les pages qui promettent un Wan 3.0 « open source sous Apache » ne renvoient vers aucun fichier officiel. Pour l'instant, Wan 3.0 s'utilise seulement en ligne.",
    },
    {
      type: "h3",
      id: "ltx-25",
      text: "LTX-2.5 : la vidéo avec le son, gratuite sous un seuil",
    },
    {
      type: "p",
      text: "LTX-2.5 génère l'image et le son ensemble, ce que Wan 2.2 ne fait pas. Sa licence, la LTX-2.x Community datée du 11 août 2026 et modifiée le 11 novembre 2026, accorde une licence gratuite pour tout usage, avec une exception : les entreprises qui font au moins 10 millions de dollars de chiffre d'affaires annuel doivent prendre une licence payante. Pour un indépendant ou un petit studio, c'est donc gratuit, y compris pour un client.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ltx-licence.webp`,
      alt: "Texte de la licence LTX-2.x Community sur GitHub, article 2.1 surligné en jaune, qui accorde une licence gratuite mondiale et précise que les entités réalisant au moins 10 000 000 de dollars de revenus annuels doivent obtenir une licence payante",
      caption: "La licence LTX-2.x Community sur le dépôt GitHub de Lightricks, article 2.1, capturée le 31 décembre 2026.",
      source: LTX_LIC + "#L105-L119",
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "[Le dépôt Hugging Face de LTX-2.5](" + LTX_HF + ") est à accès contrôlé : tu dois accepter les conditions avec ton compte avant de télécharger. Et le seuil se calcule sur ton entreprise, pas sur ton client. Si tu travailles en sous-traitance pour une grande marque, c'est ton chiffre d'affaires qui compte dans ce texte, mais la marque aura peut-être sa propre politique interne : pose la question avant.",
    },
    {
      type: "h3",
      id: "hunyuan",
      text: "HunyuanVideo 1.5 : léger, mais pas pour l'Europe",
    },
    {
      type: "p",
      text: "Sur le papier, [HunyuanVideo 1.5](" + HUNYUAN + ") est le modèle le plus accessible côté matériel : 8,3 milliards de paramètres et 14 Go de mémoire minimum avec le déchargement, d'après sa fiche. Une version distillée en 480p sort un clip en 75 secondes environ sur une RTX 4090, toujours selon Tencent.",
    },
    {
      type: "p",
      text: "Sauf qu'au début de [sa licence](" + HUNYUAN_LIC + "), une phrase en capitales précise qu'elle ne s'applique pas dans l'Union européenne, au Royaume-Uni et en Corée du Sud. Le territoire couvert est défini comme le monde entier moins ces trois zones. Depuis la France, ce texte ne te donne aucun droit.",
    },
    {
      type: "screenshot",
      src: `${IMG}-hunyuan-licence.webp`,
      alt: "Fichier LICENSE du dépôt tencent/HunyuanVideo-1.5 sur Hugging Face, troisième ligne en capitales indiquant que l'accord ne s'applique pas dans l'Union européenne, au Royaume-Uni et en Corée du Sud, et ligne 17 définissant le territoire comme le monde entier hors ces trois zones",
      caption: "Le fichier de licence de HunyuanVideo 1.5 sur Hugging Face, capturé le 31 décembre 2026 : l'exclusion de l'Union européenne figure dès la troisième ligne.",
      source: HUNYUAN_LIC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "minimax-h3",
      text: "MiniMax H3 : le plus complet, mais la licence européenne reste à demander",
    },
    {
      type: "p",
      text: "[MiniMax H3](" + H3 + ") génère de 4 à 15 secondes de vidéo avec un son stéréo à 32 kHz, en 768 pixels sur le petit côté, et gère des dialogues dans onze langues dont le français. Le transformeur fait 33 milliards de paramètres, et l'exemple de déploiement officiel tourne sur quatre cartes. Deux briques ne sont pas publiées : le module qui prépare les consignes et celui qui remonte la vidéo en 2K. Elles restent accessibles par l'API de MiniMax.",
    },
    {
      type: "p",
      text: "Côté droits, [la foire aux questions sur la licence](" + H3_QA + ") explique que la licence des poids ouverts ne couvre pas, pour l'instant, l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis, à cause des règles en cours sur la vidéo générée. Une entreprise de ces zones peut déposer une demande de licence formelle, que MiniMax examine au cas par cas. MiniMax précise que l'API reste ouverte partout.",
    },
    {
      type: "screenshot",
      src: `${IMG}-h3-licence.webp`,
      alt: "Page Q&A About License du dépôt MiniMax-H3 sur Hugging Face, avec la question expliquant pourquoi la licence des poids ouverts est limitée pour l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis, et la mention de l'AI Act européen",
      caption: "La foire aux questions de MiniMax sur la licence de H3, sur Hugging Face, capturée le 31 décembre 2026.",
      source: H3_QA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "sana-video",
      text: "SANA-Video 2.5 : Apache 2.0, avec des pièces d'ailleurs",
    },
    {
      type: "p",
      text: "C'est le plus récent de la liste : la fiche de [SANA-Video 2.5](" + SANA + "), le modèle des chercheurs de NVIDIA, a été mise à jour le 24 décembre 2026. 16 milliards de paramètres, des clips de 5 à 15 secondes en 1344 × 768 avec le son, des dialogues en anglais et en chinois. Les poids sont sous Apache 2.0.",
    },
    {
      type: "p",
      text: "Côté mémoire, [sa documentation](" + SANA_DOC + ") mesure environ 46 Go pour un clip de 5 secondes, et une carte de 80 Go pour 10 ou 15 secondes. La carte de 24 Go de notre studio breton ne suffit pas. Et la même page précise que le code télécharge au premier lancement le VAE vidéo de LTX-2.5 et le VAE audio de MiniMax H3, et la fiche rappelle que ces composants gardent leurs propres licences. Or celle de H3 ne couvre pas la France pour l'instant. **Un modèle Apache peut donc dépendre de pièces qui ne le sont pas.** Avant un projet client, fais lire ce point par quelqu'un dont c'est le métier.",
    },
    {
      type: "screenshot",
      src: `${IMG}-sana-memoire.webp`,
      alt: "Documentation SANA-Video 2.5 sur GitHub, section GPU memory, tableau de la mémoire par composant pour des clips de 5, 10 et 15 secondes, avec le transformeur à 45, 57 et 68 Go, puis la phrase indiquant qu'un clip de 5 secondes demande environ 46 Go",
      caption: "La documentation de SANA-Video 2.5 sur le dépôt GitHub de NVlabs, section mémoire, capturée le 31 décembre 2026.",
      source: SANA_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "magi-2",
      text: "MAGI-2 : ouvert, mais pas fait pour une machine perso",
    },
    {
      type: "p",
      text: "[MAGI-2](" + MAGI + "), de Sand AI, a été publié fin décembre 2026. 482 milliards de paramètres, dont 27 actifs à chaque étape, en 540p ou 720p avec du son stéréo. Le transformeur pèse environ 965 Go en bf16, et la fiche demande huit cartes d'environ 240 Go chacune. Elle précise que des cartes de 80 ou 141 Go ne peuvent pas contenir les poids.",
    },
    {
      type: "p",
      text: "La licence est claire : gratuit pour l'apprentissage, la création personnelle, l'enseignement à but non lucratif et la recherche. Tout usage commercial, quelle que soit la taille, demande une licence écrite, y compris l'évaluation interne dans une entreprise. Et ni le modèle ni ses rendus ne peuvent servir à entraîner un autre modèle sans accord.",
    },
    {
      type: "screenshot",
      src: `${IMG}-magi2-licence.webp`,
      alt: "Section License de la fiche sand-ai/MAGI-2 sur Hugging Face : usage non commercial gratuit, usage commercial soumis à une licence écrite séparée quelle que soit l'échelle, et interdiction d'entraîner d'autres modèles sans autorisation écrite",
      caption: "La section licence de la fiche MAGI-2 sur Hugging Face, capturée le 31 décembre 2026.",
      source: MAGI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Comment choisir ton modèle vidéo local en cinq étapes",
    },
    {
      type: "p",
      text: "Pour notre studio breton et sa carte de 24 Go, le choix se fait en dix minutes une fois les fiches lues. Le tableau ci-dessous part de ta carte et de ton usage.",
    },
    {
      type: "table",
      caption: "Quel modèle selon ta situation (créateur basé en France, au 31 décembre 2026)",
      headers: ["Ta situation", "Modèle à essayer", "Pourquoi"],
      rows: [
        ["Carte de 8 à 12 Go, projets clients", "Wan 2.2 5B dans ComfyUI", "Apache 2.0, tient en mémoire avec le déchargement de ComfyUI"],
        ["Carte de 24 Go, projets clients", "Wan 2.2 (5B ou 14B), puis LTX-2.5 si tu as besoin du son", "Les deux licences autorisent le client sous 10 M$ de chiffre d'affaires"],
        ["Cartes de 48 à 80 Go louées, tests", "SANA-Video 2.5", "Son et plans multiples, mais composants à faire vérifier avant un client"],
        ["Apprentissage ou recherche, sans client", "MAGI-2 en ligne, sur les démos hébergées", "Usage non commercial gratuit, matériel hors de portée en local"],
        ["Besoin de H3 ou de Hunyuan pour un client", "Leur API ou une licence demandée à l'éditeur", "Les poids ouverts ne couvrent pas la France pour l'instant"],
      ],
    },
    {
      type: "ol",
      items: [
        "Note la mémoire de ta carte graphique (le chiffre en Go, pas le nom du modèle). Écarte tout modèle dont la fiche demande plus, même avec le déchargement.",
        "Ouvre le fichier LICENSE du dépôt officiel, pas un article de blog ni une page de revendeur. Cherche trois choses : le territoire, le mot « commercial » et un seuil de chiffre d'affaires.",
        "Lis la section « composants » ou « setup » de la documentation. Si le code télécharge un VAE, un encodeur de texte ou un réécrivain de consignes d'un autre éditeur, va lire sa licence aussi.",
        "Teste sur une machine louée avant d'acheter du matériel. Une heure de serveur coûte moins cher qu'une carte qui ne fait pas tourner le modèle que tu voulais.",
        "Tiens un registre par projet : nom du modèle, version, lien vers la licence, date de lecture, capture de la clause qui t'autorise. Si un client pose la question dans un an, tu as la réponse.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : capture la licence le jour où tu commences le projet. Les textes changent (celui de LTX-2.x a été modifié le 11 novembre 2026), et c'est la version en vigueur au moment de ta génération qui compte pour toi.",
    },
    {
      type: "p",
      text: "Pour la partie matériel, si tu n'as pas encore de carte, [la location de carte graphique depuis Higgsfield](/blog/higgsfield-gpu-louer-carte-graphique-ia) est une piste pour tester sans acheter. Et une fois ton modèle choisi, [entraîner une LoRA sur ton style ou un visage](/blog/lora-entrainer-style-visage) reste la meilleure façon d'obtenir des plans qui se ressemblent d'un jour à l'autre.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les quatre erreurs qui coûtent cher en vidéo IA locale",
    },
    {
      type: "h3",
      id: "erreur-open",
      text: "Lire « open source » et conclure « commercial »",
    },
    {
      type: "p",
      text: "Symptôme : tu livres à un client des plans faits avec HunyuanVideo 1.5 parce qu'un tutoriel le présentait comme open source. La licence ne t'a jamais couvert en France.",
    },
    {
      type: "p",
      text: "Fix concret : le mot « open » sur une page ne vaut rien. Seul le fichier de licence du dépôt officiel compte. Cherche-y le territoire et le mot « commercial » avant la première génération.",
    },
    {
      type: "h3",
      id: "erreur-composants",
      text: "Oublier les composants téléchargés en douce",
    },
    {
      type: "p",
      text: "Symptôme : tu as choisi SANA-Video 2.5 pour sa licence Apache, sans voir que son code récupère le VAE audio de MiniMax H3 au premier lancement.",
    },
    {
      type: "p",
      text: "Fix concret : lis la section d'installation en entier et liste chaque fichier téléchargé avec son dépôt d'origine. Une licence par ligne. S'il en manque une, ce n'est pas prêt pour un client.",
    },
    {
      type: "h3",
      id: "erreur-derives",
      text: "Croire qu'une version communautaire change la licence",
    },
    {
      type: "p",
      text: "Symptôme : tu télécharges une version quantifiée ou fusionnée d'un modèle, publiée par un inconnu sur Hugging Face, en pensant qu'elle échappe aux règles de l'original.",
    },
    {
      type: "p",
      text: "Fix concret : les licences de MAGI-2 et de HunyuanVideo 1.5 couvrent aussi les dérivés, et celle de MAGI-2 impose les mêmes restrictions à ceux qui les reçoivent. Remonte toujours au modèle de base indiqué sur la fiche, et lis sa licence.",
    },
    {
      type: "h3",
      id: "erreur-materiel",
      text: "Acheter la carte avant de lire la fiche",
    },
    {
      type: "p",
      text: "Symptôme : tu as investi dans une carte de 24 Go pour SANA-Video 2.5, qui en demande environ 46 pour 5 secondes.",
    },
    {
      type: "p",
      text: "Fix concret : la mémoire minimale est écrite sur chaque fiche officielle, souvent mesurée avec le déchargement. Prends ce chiffre, ajoute de la marge, et teste sur un serveur loué avant de passer en caisse.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer",
    },
    {
      type: "p",
      text: "Mon avis, au 31 décembre 2026 : si tu travailles pour des clients depuis la France, commence par Wan 2.2. C'est le seul modèle de la liste sans astérisque. Passe à LTX-2.5 quand tu as besoin du son, ta licence reste gratuite sous le seuil. Le reste, garde-le pour apprendre ou passe par les API officielles. Pour voir ce que ces modèles vont devenir l'an prochain, [les tendances vidéo IA pour 2027](/blog/tendances-video-ia-2027) font le point sur ce qui bouge.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre la vidéo IA, en local ou en ligne",
      text: "Dans ma formation IA gratuite, on voit comment choisir ses outils, générer ses plans et monter un film propre, sans se perdre dans les réglages.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 31 décembre 2026 les fiches Hugging Face de Wan 2.2 TI2V 5B, HunyuanVideo 1.5, MiniMax H3, SANA-Video 2.5 et MAGI-2, la liste des dépôts de l'organisation Wan-AI, le fichier de licence de HunyuanVideo 1.5, la foire aux questions de MiniMax sur la licence de H3, la licence LTX-2.x Community sur GitHub et la documentation de SANA-Video 2.5. Les captures ont été prises le même jour.",
        "La fiche de LTX-2.5 est à accès contrôlé et n'a pas pu être lue en entier : sa taille vient de la documentation de ComfyUI relue le 12 décembre 2026, tout comme le chiffre de 8 Go pour Wan 2.2 5B. Les besoins en mémoire sont ceux annoncés par les éditeurs. Le studio breton est un exemple construit. Cet article n'est pas un avis juridique.",
      ],
      teste: [
        "Lecture des fiches, licences et documentations officielles",
        "Vérification de l'absence de poids de Wan 3.0 sur Hugging Face",
      ],
      nonTeste: [
        "Génération locale avec chacun des six modèles",
        "Mesure de la mémoire réellement utilisée sur une carte de 24 Go",
      ],
      sources: [
        { label: "Hugging Face, Wan 2.2 TI2V 5B (31/12/2026)", href: WAN22 },
        { label: "GitHub, licence LTX-2.x Community (31/12/2026)", href: LTX_LIC },
        { label: "Hugging Face, licence de HunyuanVideo 1.5 (31/12/2026)", href: HUNYUAN_LIC },
        { label: "Hugging Face, FAQ licence MiniMax H3 (31/12/2026)", href: H3_QA },
        { label: "GitHub, documentation SANA-Video 2.5 (31/12/2026)", href: SANA_DOC },
        { label: "Hugging Face, MAGI-2 (31/12/2026)", href: MAGI },
        { label: "Open Source Initiative, définition de l'IA open source", href: OSI },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-31 -->
