import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-12";
const IMG = "/images/articles/comfyui-video-workflow";
const DOC_WAN22 = "https://docs.comfy.org/tutorials/video/wan/wan2_2";
const DOC_HUNYUAN15 = "https://docs.comfy.org/tutorials/video/hunyuan/hunyuan-video-1-5";
const DOC_LTX25 = "https://docs.comfy.org/tutorials/video/ltx/ltx-2-5";
const DOC_H3 = "https://docs.comfy.org/tutorials/video/minimax/minimax-h3";
const TPL_WAN22_5B = "https://github.com/Comfy-Org/workflow_templates/blob/main/templates/video_wan2_2_5B_ti2v.json";
const TPL_WAN22_I2V = "https://github.com/Comfy-Org/workflow_templates/blob/main/templates/video_wan2_2_14B_i2v.json";
const LIC_HUNYUAN15 = "https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/master/LICENSE";
const LIC_LTX2 = "https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x";

const FAQ = [
  {
    question: "Peut-on générer de la vidéo dans ComfyUI avec 8 Go de VRAM ?",
    answer:
      "Oui, avec Wan 2.2 en version 5B. La documentation de ComfyUI indique que ce modèle tient sur 8 Go de mémoire vidéo grâce au déchargement natif de ComfyUI. Ce sera plus lent que sur une grosse carte. Les modèles 14B et HunyuanVideo 1.5 (pensé pour 24 Go) demandent nettement plus de mémoire.",
  },
  {
    question: "Quel modèle vidéo choisir pour débuter dans ComfyUI ?",
    answer:
      "Wan 2.2 5B. Il fait du texte vers vidéo et de l'image vers vidéo avec un seul fichier, il tourne sur une carte modeste, son template est dans la bibliothèque de ComfyUI, et il est sous licence Apache 2.0, qui autorise l'usage commercial. Tu passes au 14B quand ta carte et tes besoins le justifient.",
  },
  {
    question: "Combien de secondes de vidéo ComfyUI génère-t-il d'un coup ?",
    answer:
      "Ça dépend du modèle et du réglage length, qui compte des images. Le template Wan 2.2 5B sort 121 images à 24 images par seconde, soit environ 5 secondes. Le template Wan 2.2 14B image vers vidéo sort 81 images à 16 images par seconde, environ 5 secondes aussi. MiniMax H3 vise jusqu'à 15 secondes environ.",
  },
  {
    question: "HunyuanVideo 1.5 est-il utilisable en France ?",
    answer:
      "Pas sous sa licence actuelle. La licence Tencent Hunyuan Community de HunyuanVideo 1.5 précise qu'elle ne s'applique pas dans l'Union européenne, au Royaume-Uni et en Corée du Sud. Depuis la France, tu n'as donc pas de licence pour l'utiliser. Pour un projet client, prends un modèle sous Apache 2.0 comme Wan 2.2.",
  },
  {
    question: "Faut-il une licence pour vendre une vidéo faite avec MiniMax H3 en local ?",
    answer:
      "Oui si tu es dans l'Union européenne, au Royaume-Uni, aux États-Unis ou en Corée, ou au-delà de 20 millions de dollars de chiffre d'affaires annuel. La documentation de ComfyUI renvoie alors vers une licence payante, dont l'offre Professional démarre à 5 000 dollars par mois. Les générations faites sur Comfy Cloud incluent déjà les droits commerciaux.",
  },
  {
    question: "Pourquoi mon workflow vidéo ComfyUI affiche des noeuds rouges ?",
    answer:
      "Le plus souvent parce que ComfyUI n'est pas à jour. La documentation le dit pour chaque modèle : si le template est introuvable ou si des noeuds manquent, la version installée est trop ancienne, ou un noeud a échoué au démarrage. Mets ComfyUI à jour, relance-le, puis recharge le template avant de chercher plus loin.",
  },
];

export const comfyuiVideoWorkflow: Article = {
  title: "ComfyUI vidéo : ton premier clip en local, pas à pas",
  slug: "comfyui-video-workflow",
  description:
    "Générer de la vidéo dans ComfyUI : quel modèle selon ta carte graphique, la licence à vérifier en France et le workflow image vers vidéo Wan 2.2 pas à pas.",
  excerpt:
    "Faire de la vidéo dans ComfyUI, c'est d'abord choisir un modèle qui tient dans ta carte graphique et dont la licence s'applique en France. Ensuite, le workflow Wan 2.2 se monte en sept étapes.",
  category: "workflow-creatif",
  tags: ["comfyui", "comfyui vidéo", "wan 2.2", "image vers vidéo", "vidéo ia locale", "workflow"],
  date: "2026-12-12",
  updatedAt: "2026-12-12",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/comfyui-video-workflow.webp",
  imageAlt:
    "Atelier sous les toits un soir de neige : un PC de bureau ouvert sur l'établi laisse voir sa carte graphique, un moniteur affiche douze vignettes de la même rue pavée sous la pluie, une femme aux cheveux noirs en pull rouille note des réglages dans un carnet à spirale",
  keywords: [
    "comfyui vidéo",
    "workflow vidéo comfyui",
    "comfyui wan 2.2",
    "comfyui image vers vidéo",
    "vidéo ia en local",
  ],
  relatedSlugs: ["comfyui-workflow-nodal-debutant", "image-to-video-ia-methode", "stable-diffusion-debutant-demarrer"],
  faq: FAQ,
  howTo: {
    name: "Générer un premier clip vidéo dans ComfyUI avec Wan 2.2",
    totalTime: "PT1H",
    steps: [
      {
        name: "Mettre ComfyUI à jour",
        text: "Installe la dernière version de ComfyUI : si le template vidéo est introuvable ou si des noeuds sont rouges, la version est trop ancienne.",
        anchor: "etape-mise-a-jour",
      },
      {
        name: "Ouvrir le template Wan 2.2",
        text: "Dans la bibliothèque de templates, section vidéo, choisis Wan 2.2 5B si ta carte a 8 à 12 Go, ou Wan 2.2 14B image vers vidéo si elle est plus grosse.",
        anchor: "etape-template",
      },
      {
        name: "Ranger les trois fichiers du modèle",
        text: "Place le modèle de diffusion, l'encodeur de texte et le VAE dans leurs dossiers respectifs, puis vérifie que chaque noeud de chargement pointe vers le bon fichier.",
        anchor: "etape-fichiers",
      },
      {
        name: "Charger l'image de départ",
        text: "Active le noeud Load Image (Ctrl+B dans le template 5B) et charge une image au même ratio que la vidéo voulue.",
        anchor: "etape-image",
      },
      {
        name: "Écrire le prompt de mouvement",
        text: "Décris ce qui bouge dans l'image et comment la caméra se déplace.",
        anchor: "etape-prompt",
      },
      {
        name: "Faire un brouillon court et petit",
        text: "Baisse la taille et le nombre d'images, fixe la seed, lance, regarde, corrige le prompt.",
        anchor: "etape-brouillon",
      },
      {
        name: "Lancer le rendu final",
        text: "Remets la taille et la durée du template, garde la seed du bon brouillon et lance avec Ctrl+Entrée.",
        anchor: "etape-rendu",
      },
    ],
  },
  content: [
    {
      type: "p",
      text: "**Tu as réussi tes premières images dans ComfyUI, tu charges un workflow vidéo, et la machine mouline vingt minutes avant de planter sur une erreur de mémoire.** Ou alors le template refuse de s'ouvrir parce que trois noeuds sont rouges. La vidéo en local ne pardonne pas les mauvais choix de départ.",
    },
    {
      type: "p",
      text: "Je te montre comment choisir le modèle qui tient dans ta carte graphique, comment vérifier que sa licence s'applique en France (deux modèles connus posent problème depuis l'Union européenne), puis comment sortir ton premier clip image vers vidéo avec Wan 2.2, réglage par réglage.",
    },
    {
      type: "p",
      text: "Si tu n'as jamais ouvert ComfyUI, commence par [comprendre le workflow nodal](/blog/comfyui-workflow-nodal-debutant) : ici, je pars du principe que tu sais charger un template et lancer une génération d'image.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que la vidéo change dans ComfyUI",
    },
    {
      type: "h3",
      id: "images-par-seconde",
      text: "Un clip se compte en images",
    },
    {
      type: "p",
      text: "En image, ton workflow calcule une image. En vidéo, il en calcule des dizaines d'un coup, et le réglage qui compte s'appelle length : le nombre total d'images du clip. La durée, tu la déduis en divisant par la cadence.",
    },
    {
      type: "p",
      text: "Exemple concret dans les templates officiels : Wan 2.2 5B sort 121 images à 24 images par seconde, soit environ 5 secondes. Le template Wan 2.2 14B image vers vidéo sort 81 images à 16 images par seconde, environ 5 secondes aussi, avec un mouvement moins fluide. Plus length monte, plus le calcul et la mémoire grimpent. Les modèles sont entraînés sur des clips courts : tu ne fabriques pas un plan de 30 secondes en tirant le curseur.",
    },
    {
      type: "h3",
      id: "carte-et-licence",
      text: "Deux filtres avant de télécharger un modèle",
    },
    {
      type: "p",
      text: "Le premier filtre, c'est la mémoire de ta carte graphique (la VRAM). Un modèle vidéo pèse plusieurs gigaoctets avec ses encodeurs, souvent des dizaines, et la documentation de ComfyUI donne pour chacun un ordre de grandeur. Wan 2.2 5B tient sur 8 Go grâce au déchargement natif de ComfyUI, HunyuanVideo 1.5 est annoncé pour une carte de 24 Go.",
    },
    {
      type: "screenshot",
      src: `${IMG}-wan22-5b.webp`,
      alt: "Documentation de ComfyUI, section Wan2.2 TI2V 5B Hybrid Version Workflow Example, encadré vert indiquant que la version 5B de Wan 2.2 devrait tenir sur 8 Go de VRAM avec le déchargement natif de ComfyUI, au-dessus d'un exemple de vidéo d'un guitariste dans un couloir de métro",
      caption: "Documentation officielle de ComfyUI, page Wan2.2, section du modèle hybride 5B. Capture du 12 décembre 2026.",
      source: `${DOC_WAN22}#wan2-2-ti2v-5b-hybrid-version-workflow-example`,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le second filtre, c'est la licence. « Open weights » signifie que les poids sont téléchargeables. Le droit de vendre tes rendus dépend d'un autre texte, la licence du modèle, et depuis la France les écarts sont énormes d'un modèle à l'autre.",
    },
    {
      type: "h2",
      id: "choisir-modele",
      text: "Quel modèle vidéo choisir dans ComfyUI",
    },
    {
      type: "p",
      text: "J'ai relu le 12 décembre 2026 les pages de la documentation de ComfyUI pour les cinq familles de modèles vidéo que tu croiseras le plus, plus les textes de licence.",
    },
    {
      type: "table",
      caption: "Modèles vidéo locaux dans ComfyUI : mémoire, capacités et licence pour un créateur basé en France",
      headers: ["Modèle", "Mémoire indiquée", "Ce qu'il fait", "Licence depuis la France"],
      rows: [
        ["Wan 2.2 TI2V 5B", "8 Go avec le déchargement de ComfyUI", "Texte et image vers vidéo dans un seul fichier, 1 280 × 704, 121 images à 24 i/s dans le template", "Apache 2.0, usage commercial autorisé"],
        ["Wan 2.2 14B (T2V, I2V, première et dernière image)", "Non chiffrée, deux modèles de 14B à charger ; versions GGUF communautaires pour les petites cartes", "Deux modèles spécialisés, texte ou image vers vidéo, plus lourds que le 5B ; template I2V en 640 × 640, 81 images à 16 i/s, 4 étapes avec la LoRA Lightx2v", "Apache 2.0, usage commercial autorisé"],
        ["HunyuanVideo 1.5 (8,3B)", "Carte de 24 Go", "Texte et image vers vidéo en 720p, clips de 5 à 10 s, upscaler 1080p en option", "Licence Tencent Hunyuan Community, qui exclut l'Union européenne, le Royaume-Uni et la Corée du Sud"],
        ["LTX-2.5 (22B distillé)", "Non chiffrée ; le décodeur vidéo par défaut ne peut pas être déchargé", "Vidéo avec son synchronisé, plusieurs plans liés en une génération, jusqu'à 50 i/s", "Licence LTX-2.x Community : licence payante pour les entités à 10 millions de dollars de chiffre d'affaires annuel ou plus"],
        ["MiniMax H3", "Checkpoints de 16 à 66 Go, prendre le plus petit qui tient en VRAM", "Vidéo avec son stéréo, environ 1 mégapixel à 24 i/s, jusqu'à 15 s environ", "Usage commercial des rendus locaux dans l'UE : licence payante, Professional à partir de 5 000 $ par mois"],
      ],
      source: [
        { label: "ComfyUI Docs, Wan2.2", href: DOC_WAN22 },
        { label: "ComfyUI Docs, HunyuanVideo 1.5", href: DOC_HUNYUAN15 },
        { label: "ComfyUI Docs, LTX-2.5", href: DOC_LTX25 },
        { label: "ComfyUI Docs, MiniMax H3", href: DOC_H3 },
      ],
      verifieLe: CAPTURE,
    },
    {
      type: "p",
      text: "Mon choix pour débuter : **Wan 2.2, en 5B si ta carte a 8 à 12 Go, en 14B au-delà.** C'est le seul de la liste qui coche les deux filtres sans condition. La documentation le dit en toutes lettres : Apache 2.0, usage commercial compris, tant que tu gardes la mention de copyright et le texte de la licence.",
    },
    {
      type: "screenshot",
      src: `${IMG}-wan22-licence.webp`,
      alt: "Documentation de ComfyUI, section Wan2.2 Open Source Model Versions : texte indiquant que les modèles Wan 2.2 sont sous licence Apache 2.0 et autorisent l'usage commercial, puis tableau des trois versions TI2V-5B, I2V-A14B et T2V-A14B avec leur nombre de paramètres",
      caption: "Documentation officielle de ComfyUI, page Wan2.2, section des versions open source et de leur licence. Capture du 12 décembre 2026.",
      source: `${DOC_WAN22}#wan2-2-open-source-model-versions`,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "HunyuanVideo 1.5 est le piège le plus courant. La page de ComfyUI le présente comme un modèle de 8,3 milliards de paramètres pensé pour les cartes grand public de 24 Go. Mais le [texte de sa licence](" + LIC_HUNYUAN15 + ") s'ouvre sur une phrase en capitales : elle ne s'applique pas dans l'Union européenne, au Royaume-Uni et en Corée du Sud. Depuis Lyon ou Rennes, ce texte ne te donne aucun droit de t'en servir.",
    },
    {
      type: "screenshot",
      src: `${IMG}-hunyuan15.webp`,
      alt: "Documentation de ComfyUI, page HunyuanVideo 1.5 in ComfyUI: T2V and I2V on Consumer GPUs, présentant un modèle de 8,3 milliards de paramètres pour cartes de 24 Go, en 720p avec un upscaler 1080p",
      caption: "Documentation officielle de ComfyUI, page HunyuanVideo 1.5. La restriction territoriale figure dans la licence de Tencent, liée dans l'article. Capture du 12 décembre 2026.",
      source: DOC_HUNYUAN15,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "MiniMax H3 est plus clair, et plus cher. La documentation de ComfyUI liste trois cas : sur Comfy Cloud, les droits commerciaux sont inclus ; sur ta machine hors États-Unis, UE, Royaume-Uni et Corée, sous 20 millions de dollars de chiffre d'affaires, la licence communautaire gratuite suffit avec la mention « Powered by MiniMax H3 » ; en France sur ta propre machine, il faut une licence payante.",
    },
    {
      type: "screenshot",
      src: `${IMG}-minimax-h3-licence.webp`,
      alt: "Documentation de ComfyUI, section Commercial licensing de la page MiniMax H3 : trois cas selon le lieu et le chiffre d'affaires, puis tableau des licences Professional à partir de 5 000 dollars par mois et Enterprise sur devis",
      caption: "Documentation officielle de ComfyUI, page MiniMax H3, section Commercial licensing. Capture du 12 décembre 2026.",
      source: `${DOC_H3}#commercial-licensing`,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "LTX-2.5 se situe entre les deux. La [licence LTX-2.x](" + LIC_LTX2 + ") impose une licence payante aux entités qui font 10 millions de dollars de chiffre d'affaires annuel ou plus, ce qui laisse de la marge à un créateur indépendant. Les fichiers sont sur un dépôt Hugging Face à accès contrôlé : tu acceptes la licence, tu attends la validation, sinon le téléchargement échoue.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ltx25.webp`,
      alt: "Documentation de ComfyUI, page LTX-2.5 in ComfyUI: Video, Audio, and Multishot Workflows, décrivant le modèle de Lightricks avec son synchronisé, génération de plusieurs plans liés, encodeur Gemma 4 12B et sortie 4K HDR jusqu'à 50 images par seconde",
      caption: "Documentation officielle de ComfyUI, page LTX-2.5. Capture du 12 décembre 2026.",
      source: DOC_LTX25,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si ta machine ne suit pas du tout, louer une carte graphique à l'heure reste une option : on a regardé comment ça marche dans l'article sur [la location de GPU depuis un chat](/blog/higgsfield-gpu-louer-carte-graphique-ia). La question de licence, elle, te suit sur n'importe quelle machine.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Ton premier clip image vers vidéo avec Wan 2.2",
    },
    {
      type: "p",
      text: "Fil rouge : une photo de port au petit matin, prise au téléphone, que tu veux animer en 5 secondes (l'eau qui bouge, une mouette qui traverse, la caméra qui avance un peu). C'est un exemple construit pour l'article. Je n'ai pas fait tourner ces workflows pour l'écrire : les réglages cités sont ceux des templates officiels, relevés le 12 décembre 2026.",
    },
    {
      type: "h3",
      id: "etape-mise-a-jour",
      text: "1. Mettre ComfyUI à jour",
    },
    {
      type: "p",
      text: "Chaque page vidéo de la documentation répète le même avertissement : si le template n'apparaît pas ou si des noeuds manquent, ta version de ComfyUI est trop ancienne, ou un noeud a échoué au démarrage. Mets à jour avant tout le reste, c'est la cause numéro un des workflows vidéo qui ne s'ouvrent pas.",
    },
    {
      type: "h3",
      id: "etape-template",
      text: "2. Ouvrir le bon template",
    },
    {
      type: "p",
      text: "Dans la bibliothèque de templates, section vidéo, cherche « Wan2.2 5B » ou « Wan2.2 14B I2V ». Pars toujours du template officiel plutôt que d'un workflow trouvé sur un forum : il est maintenu, et ses réglages par défaut sont calibrés pour le modèle.",
    },
    {
      type: "h3",
      id: "etape-fichiers",
      text: "3. Ranger les trois fichiers du modèle",
    },
    {
      type: "p",
      text: "Un modèle vidéo Wan se compose de trois briques : le modèle de diffusion, l'encodeur de texte et le VAE (le décodeur qui transforme le calcul en images). Pour le 5B, ce sont wan2.2_ti2v_5B_fp16 dans models/diffusion_models, umt5_xxl_fp8_e4m3fn_scaled dans models/text_encoders et wan2.2_vae dans models/vae. Le 14B, lui, charge deux modèles de diffusion (un pour le bruit fort, un pour le bruit faible) et le VAE de Wan 2.1.",
    },
    {
      type: "h3",
      id: "etape-image",
      text: "4. Charger l'image de départ",
    },
    {
      type: "p",
      text: "Dans le template 5B, le noeud Load Image est désactivé par défaut, parce que le même workflow sert aussi au texte vers vidéo : sélectionne-le et fais Ctrl+B pour l'activer. Donne-lui une image au même ratio que ta vidéo. Une photo de port en 4:3 envoyée dans une sortie 1 280 × 704 risque d'être recadrée ou déformée, et la mouette d'y perdre une aile.",
    },
    {
      type: "h3",
      id: "etape-prompt",
      text: "5. Écrire le prompt de mouvement",
    },
    {
      type: "p",
      text: "L'image dit déjà à quoi ressemble le port. Le prompt doit dire ce qui bouge : « small waves lapping against the stone quay, a seagull crosses the frame from left to right, slow push-in, soft morning light ». Une action principale, un mouvement secondaire, un mouvement de caméra. La méthode complète pour [animer une image avec l'IA](/blog/image-to-video-ia-methode) vaut aussi dans ComfyUI.",
    },
    {
      type: "h3",
      id: "etape-brouillon",
      text: "6. Faire un brouillon court et petit",
    },
    {
      type: "p",
      text: "Ne lance pas le rendu complet du premier coup. Dans le noeud Wan22ImageToVideoLatent (5B) ou WanImageToVideo (14B), baisse la taille et le nombre d'images, puis fixe la seed dans le sampler pour comparer à hasard égal. Les réglages d'échantillonnage se comportent comme en image, et si seed, steps et CFG te sont encore flous, le guide sur [le seed, le CFG et les steps](/blog/seed-cfg-steps-reglages-image-ia) les explique un par un.",
    },
    {
      type: "table",
      caption: "Réglages par défaut des templates Wan 2.2 relevés le 12 décembre 2026, et ce que tu baisses pour un brouillon",
      headers: ["Réglage", "Template 5B", "Template 14B image vers vidéo", "Pour un brouillon"],
      rows: [
        ["Taille", "1 280 × 704", "640 × 640", "Diviser chaque côté par deux, garder le ratio"],
        ["length (images)", "121", "81", "Autour de la moitié"],
        ["Cadence (noeud CreateVideo)", "24 i/s", "16 i/s", "Ne pas toucher"],
        ["Étapes", "20, CFG 5, sampler uni_pc", "4 au total, CFG 1, LoRA Lightx2v", "Ne pas toucher"],
        ["Seed", "Aléatoire", "Aléatoire", "Fixe, pour comparer deux prompts"],
      ],
      source: [
        { label: "Template officiel Wan 2.2 5B (Comfy-Org/workflow_templates)", href: TPL_WAN22_5B },
        { label: "Template officiel Wan 2.2 14B I2V (Comfy-Org/workflow_templates)", href: TPL_WAN22_I2V },
      ],
      verifieLe: CAPTURE,
    },
    {
      type: "p",
      text: "> Pro Tip : note dans un carnet la seed, la taille et le prompt de chaque brouillon qui te plaît, avec le nom du fichier. Un bon mouvement retrouvé trois jours plus tard vaut plus que dix nouveaux essais.",
    },
    {
      type: "h3",
      id: "etape-rendu",
      text: "7. Lancer le rendu final",
    },
    {
      type: "p",
      text: "Quand le brouillon bouge comme tu veux, remets la taille et la durée du template, garde la seed et lance avec le bouton Run ou Ctrl+Entrée. Le noeud SaveVideo enregistre le clip dans le dossier output de ComfyUI. Le mouvement ne sera pas identique au brouillon, puisque la taille a changé. Avec un prompt précis, il en reste souvent proche.",
    },
    {
      type: "ol",
      items: [
        "Mets ComfyUI à jour et relance-le.",
        "Ouvre le template Wan 2.2 5B ou 14B I2V depuis la bibliothèque, section vidéo.",
        "Vérifie que chaque noeud de chargement pointe vers le bon fichier (diffusion, encodeur de texte, VAE).",
        "Active Load Image et charge une image au ratio de la vidéo.",
        "Écris un prompt de mouvement : action principale, mouvement secondaire, caméra.",
        "Brouillon : taille et length divisées, seed fixe, puis corrige le prompt.",
        "Rendu final aux réglages du template, même seed.",
      ],
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui coûtent une soirée",
    },
    {
      type: "h3",
      id: "erreur-14b-petite-carte",
      text: "Lancer le 14B sur une carte de 8 Go",
    },
    {
      type: "p",
      text: "Symptôme : erreur de mémoire au bout de quelques minutes, ou un rendu qui se traîne parce que tout déborde sur la mémoire vive. Tu as pris le modèle dont tout le monde parle au lieu de celui que ta carte peut porter.",
    },
    {
      type: "p",
      text: "Fix concret : redescends sur le 5B, ou passe par les versions GGUF du 14B que la documentation de ComfyUI liste dans ses ressources communautaires, avec le noeud ComfyUI-GGUF. La doc de MiniMax H3 donne la même règle, valable partout : quand la mémoire manque, descends d'une taille de modèle plutôt que de compter sur le déchargement.",
    },
    {
      type: "h3",
      id: "erreur-vae",
      text: "Mélanger les fichiers entre 5B et 14B",
    },
    {
      type: "p",
      text: "Symptôme : ComfyUI s'arrête sur une erreur de dimensions au moment du décodage. Tu as gardé le VAE de l'autre version. Le 5B utilise wan2.2_vae, le 14B utilise wan_2.1_vae, et ils ne sont pas interchangeables.",
    },
    {
      type: "p",
      text: "Fix concret : un dossier de notes par modèle avec la liste exacte de ses fichiers, et un contrôle des trois noeuds de chargement avant chaque premier lancement d'un template.",
    },
    {
      type: "h3",
      id: "erreur-length",
      text: "Pousser length pour faire un plan de 20 secondes",
    },
    {
      type: "p",
      text: "Symptôme : la mémoire explose, ou le clip passe mais sa deuxième moitié se répète, se fige ou se déforme. Les modèles sont entraînés sur des clips courts. La documentation de MiniMax H3 l'écrit noir sur blanc : son entraînement couvre environ 5 à 15 secondes, même si le noeud accepte beaucoup plus.",
    },
    {
      type: "p",
      text: "Fix concret : découpe en plans de 5 secondes et enchaîne-les. Le workflow première et dernière image de Wan 2.2 sert à ça : la dernière image d'un clip devient la première du suivant. Et un plan de 5 secondes bien choisi raconte souvent plus qu'un plan de 20.",
    },
    {
      type: "h3",
      id: "erreur-licence",
      text: "Livrer un client avec un modèle hors licence",
    },
    {
      type: "p",
      text: "Symptôme : rien ne se voit à l'écran, et c'est le problème. Le clip fait avec HunyuanVideo 1.5 ou MiniMax H3 en local est superbe, le client est content, et ni toi ni lui n'avez de licence valable en France pour ce rendu.",
    },
    {
      type: "p",
      text: "Fix concret : avant tout projet payé, ouvre le fichier LICENSE du modèle et cherche deux choses, le territoire et le seuil de chiffre d'affaires. Pour un travail client depuis la France, Wan 2.2 en Apache 2.0 est le choix sans arrière-pensée. Le même réflexe vaut pour les modèles d'image, comme on l'a vu avec [la licence d'Ideogram 4.6 Dev en local](/blog/ideogram-4-6-dev-poids-ouverts-licence).",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Ce soir, un seul clip",
    },
    {
      type: "p",
      text: "Regarde combien de VRAM affiche ta carte, mets ComfyUI à jour, ouvre le template Wan 2.2 qui correspond et anime une seule photo à toi, en brouillon d'abord. Quand ce clip de 5 secondes bouge comme tu l'as décrit, tu sais déjà lire n'importe quel workflow vidéo : d'un modèle à l'autre, seuls les fichiers et quelques noeuds changent.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Du plan fixe au plan qui bouge",
      text: "Dans ma formation IA gratuite, on travaille l'image de départ, le prompt de mouvement et le découpage en plans courts. C'est ce qui décide si ton clip ComfyUI ressemble à un plan de film ou à une photo qui tremble.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 12 décembre 2026 les pages de la documentation officielle de ComfyUI consacrées à Wan 2.2, HunyuanVideo 1.5, LTX-2.5 et MiniMax H3, ainsi que les textes de licence de HunyuanVideo 1.5 (Tencent Hunyuan Community) et de LTX-2.x (Lightricks). Les réglages par défaut viennent des fichiers JSON des templates officiels Wan 2.2 5B et 14B image vers vidéo, lus le même jour. Les captures ont été prises le même jour.",
        "Aucun workflow n'a été lancé pour écrire cet article : les temps de rendu et la qualité réelle des modèles sur une carte donnée ne sont pas mesurés ici. Le port au petit matin est un exemple construit. Je ne suis pas juriste : pour un contrat important, fais relire la licence du modèle.",
      ],
      teste: ["Lecture des pages de documentation et des licences citées", "Lecture des réglages des templates officiels Wan 2.2"],
      nonTeste: [
        "Temps de rendu réels sur une carte de 8, 12 ou 24 Go",
        "Qualité comparée des cinq modèles sur un même plan",
        "Les versions GGUF communautaires de Wan 2.2 14B",
      ],
      sources: [
        { label: "ComfyUI Docs, Wan2.2 in ComfyUI", href: DOC_WAN22 },
        { label: "ComfyUI Docs, HunyuanVideo 1.5 in ComfyUI", href: DOC_HUNYUAN15 },
        { label: "ComfyUI Docs, LTX-2.5 in ComfyUI", href: DOC_LTX25 },
        { label: "ComfyUI Docs, MiniMax H3 (Commercial licensing)", href: `${DOC_H3}#commercial-licensing` },
        { label: "Tencent, licence HunyuanVideo 1.5", href: LIC_HUNYUAN15 },
        { label: "Lightricks, licence LTX-2.x Community", href: LIC_LTX2 },
        { label: "Comfy-Org, template Wan 2.2 5B", href: TPL_WAN22_5B },
        { label: "Comfy-Org, template Wan 2.2 14B I2V", href: TPL_WAN22_I2V },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-12 -->
