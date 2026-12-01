import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-01";
const IMG = "/images/articles/minimax-h3-video-rapide-licence-europe";
const PI = "https://huggingface.co/Lakonik/pi-H3";
const TINY = "https://huggingface.co/H3-Tiny/MiniMax-H3-Tiny-ComfyUI";
const LIC = "https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE";
const KB = "https://www.kombitz.com/2026/11/28/ai-image-video-model-news-roundup-november-28-2026/";

export const minimaxH3VideoRapideLicenceEurope: Article = {
  title: "MiniMax H3 en 2 étapes : rapide, mais pas en Europe",
  slug: "minimax-h3-video-rapide-licence-europe",
  description:
    "pi-H3 et H3-Tiny rendent la vidéo MiniMax H3 bien plus rapide et légère dans ComfyUI. Mais sa licence exclut l'Union européenne. Ce qu'il faut savoir.",
  excerpt:
    "Un clip de 5 secondes avec son en moins de 4 secondes, un modèle qui passe de 33 à 17 Go : la communauté a dopé MiniMax H3. Sauf qu'en France, sa licence ne t'autorise pas à t'en servir.",
  category: "ia-video",
  tags: ["Actualités IA", "minimax h3", "comfyui", "vidéo ia", "licence"],
  date: "2026-12-01",
  updatedAt: "2026-12-01",
  news: true,
  publishedTime: "10:00",
  readingTime: 4,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/minimax-h3-video-rapide-licence-europe.webp",
  imageAlt:
    "Un bureau de monteur le soir : un écran affiche le rempart d'un château au coucher du soleil, un chronomètre et un petit cadenas fermé posés sur le bois, un casque audio sur son support",
  keywords: ["minimax h3", "pi-h3", "h3-tiny comfyui", "licence minimax h3 europe", "vidéo ia open source"],
  relatedSlugs: ["pika-h3-flex-disponible-pika-art", "comfyui-workflow-nodal-debutant", "firefly-modeles-partenaires-usage-commercial"],
  faq: [
    {
      question: "Qu'est-ce que pi-H3 ?",
      answer:
        "Des adaptateurs publiés le 21 novembre 2026 par des chercheurs de Stanford, dont une partie du travail a été faite chez Luma AI. Ils font générer des vidéos MiniMax H3 avec son en 2 ou 4 étapes au lieu de 50.",
    },
    {
      question: "Qu'est-ce que H3-Tiny ?",
      answer:
        "Une version élaguée de MiniMax H3, ramenée de 33 à 17 ou 14 milliards de paramètres, en fichiers uniques pour ComfyUI. En INT8, la partie principale du modèle prend environ 17 Go de mémoire au lieu de 33, selon ses auteurs.",
    },
    {
      question: "Peut-on utiliser MiniMax H3 en France ?",
      answer:
        "Pas avec la licence publique. La licence MiniMax H3 exclut l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis. MiniMax invite les personnes de ces territoires à le contacter pour obtenir une licence à part.",
    },
    {
      question: "pi-H3 et H3-Tiny ont-ils une autre licence ?",
      answer:
        "H3-Tiny précise que ses poids sont des dérivés de MiniMax H3 et suivent sa licence, restrictions territoriales comprises. pi-H3 ne fonctionne qu'avec MiniMax H3, donc la licence du modèle de base s'applique de toute façon.",
    },
    {
      question: "Un site en ligne qui propose MiniMax H3 change-t-il quelque chose ?",
      answer:
        "La licence couvre aussi les services hébergés. Avant de payer un service qui propose H3 depuis la France, vérifie qu'il a obtenu les droits pour l'Europe.",
    },
    {
      question: "Quelles alternatives en Europe ?",
      answer:
        "Les modèles vidéo sous licence plus ouverte ou les services qui affichent clairement leurs droits d'usage commercial. Vérifie toujours la licence avant de produire pour un client.",
    },
  ],
  content: [
    {
      type: "p",
      text: "MiniMax H3 est l'un des modèles vidéo ouverts les plus utilisés, avec un vrai atout : **il génère le son avec l'image**. Fin novembre, deux projets de la communauté l'ont rendu **beaucoup plus rapide et plus léger** dans ComfyUI. Le problème, c'est la ligne que presque personne ne lit : **sa licence exclut l'Union européenne**.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [la fiche de pi-H3](" + PI + ") et sur [celle de H3-Tiny](" + TINY + ") sur Hugging Face, sur [la licence officielle de MiniMax H3](" + LIC + "), et sur [le récapitulatif de kombitz du 28 novembre](" + KB + ") pour les dates et les temps de calcul. Je les ai lus le 1er décembre. Je n'ai pas lancé ces modèles, justement à cause de la licence.",
    },
    { type: "h2", id: "pi-h3", text: "pi-H3 : une vidéo en 2 étapes" },
    {
      type: "screenshot",
      src: `${IMG}-pi-h3.webp`,
      alt: "Fiche Hugging Face de pi-H3 : génération vidéo en 2 à 4 étapes sans décodeur VAE, par des chercheurs de l'université Stanford, une partie du travail faite chez Luma AI, avec une image de chevaliers face à un dragon et la mention vidéo en 2 étapes avec son",
      caption: "La fiche officielle de pi-H3 sur Hugging Face, capturée le 1er décembre 2026.",
      source: PI,
      capturedAt: CAPTURE,
      width: 620,
      height: 660,
    },
    {
      type: "p",
      text: "**pi-H3**, publié le 21 novembre selon kombitz, vient de chercheurs de Stanford, dont une partie du travail a été faite chez Luma AI. Ce sont des **adaptateurs en 2 ou 4 étapes** pour MiniMax H3, au lieu des 50 habituelles. Une variante, appelée DWD, va jusqu'à **sauter le décodeur VAE** : le modèle sort directement les images à la dernière étape.",
    },
    {
      type: "p",
      text: "Le gain annoncé est énorme : selon kombitz, un clip de **5 secondes en 1344 x 768 avec son** sort en **3,81 secondes** à 2 étapes sur une B200, une carte de datacenter. Les premiers testeurs cités par kombitz trouvent l'adaptateur simple à 2 étapes suffisant, et la variante DWD un peu moins belle que le décodage classique.",
    },
    { type: "h2", id: "h3-tiny", text: "H3-Tiny : le même modèle, en plus léger" },
    {
      type: "screenshot",
      src: `${IMG}-vram.webp`,
      alt: "Extrait de la fiche H3-Tiny : les fichiers INT8 tournent sur les noyaux INT8 de ComfyUI ; en 1344 x 768 et 243 images sur une H200, la partie principale du modèle prend environ 17 Go de mémoire vidéo au lieu de 33",
      caption: "La fiche officielle de H3-Tiny sur Hugging Face, capturée le 1er décembre 2026.",
      source: TINY,
      capturedAt: CAPTURE,
      width: 620,
      height: 118,
    },
    {
      type: "p",
      text: "**H3-Tiny** prend l'autre chemin : il **élague** le modèle. La version de 33 milliards de paramètres passe à **17 milliards** sans réentraînement, ou à **14 milliards** avec une courte phase de rattrapage, en gardant le son. Les fichiers se chargent dans les nœuds MiniMax H3 de base de ComfyUI, sans nœud personnalisé pour les versions en 50 étapes.",
    },
    {
      type: "p",
      text: "En INT8, selon ses auteurs, la partie principale du modèle prend **environ 17 Go de mémoire vidéo au lieu de 33**. Attention quand même : l'encodeur de texte de 51 Go et les VAE restent ceux de MiniMax H3, rappelle kombitz. Sur une petite carte, ComfyUI devra charger une partie des poids depuis la mémoire vive. Si tu débutes, mon guide pour [construire un workflow ComfyUI](/blog/comfyui-workflow-nodal-debutant) t'aide à poser les bases.",
    },
    { type: "h2", id: "licence", text: "Le problème : la licence exclut l'Europe" },
    {
      type: "screenshot",
      src: `${IMG}-licence.webp`,
      alt: "Licence MiniMax H3 Community License Agreement : le territoire autorisé est le monde entier sauf les territoires exclus, définis comme l'Union européenne, le Royaume-Uni, la République de Corée et les États-Unis d'Amérique",
      caption: "La licence officielle de MiniMax H3, datée du 2 août 2026, capturée le 1er décembre 2026.",
      source: LIC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 240,
    },
    {
      type: "p",
      text: "La licence de MiniMax H3, datée du 2 août 2026, ne s'applique qu'à un « territoire autorisé » : **le monde entier, sauf l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis**. Elle interdit d'utiliser le modèle, ses dérivés **ou les vidéos produites** hors de ce territoire. Et elle couvre aussi les services en ligne qui le proposent.",
    },
    {
      type: "p",
      text: "H3-Tiny l'écrit noir sur blanc : ses poids sont des dérivés de MiniMax H3 et suivent sa licence, **restrictions territoriales comprises**. pi-H3 ne tourne qu'avec MiniMax H3, donc la même règle s'applique. MiniMax dit étudier la situation de ces territoires et invite à le contacter pour obtenir une licence à part.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : pi-H3 génère en 2 à 4 étapes, un clip de 5 secondes avec son en 3,81 secondes sur une B200 ; H3-Tiny réduit la mémoire de 33 à 17 Go dans ComfyUI ; la licence MiniMax H3 exclut l'Union européenne, le Royaume-Uni, la Corée du Sud et les États-Unis",
      caption: "MiniMax H3 accéléré, et ce que dit sa licence. Schéma AI Studios.",
      source: LIC,
      capturedAt: CAPTURE,
      width: 1600,
      height: 583,
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "p",
      text: "Si tu vis en France et que tu produis pour un client, la question n'est pas technique, elle est juridique. Un modèle « open source » n'est pas forcément libre partout. J'en parlais déjà avec [Pika H3 Flex, construit sur MiniMax H3](/blog/pika-h3-flex-disponible-pika-art), et c'est la même logique que pour [les modèles partenaires de Firefly et leur usage commercial](/blog/firefly-modeles-partenaires-usage-commercial) : on lit les conditions avant de livrer.",
    },
    { type: "h2", id: "a-faire", text: "Ce que je ferais maintenant" },
    {
      type: "ul",
      items: [
        "**Lis la licence de chaque modèle vidéo** que tu utilises, surtout la partie « territoire ». Deux minutes suffisent.",
        "**Pour un projet client, garde une trace** du modèle utilisé et de sa licence. Si on te pose la question, tu as la réponse.",
        "**Passes-tu par un site en ligne qui propose H3 ?** Demande-lui s'il a les droits pour l'Europe avant de payer.",
        "**Retiens les techniques, pas forcément le modèle.** Moins d'étapes, modèle élagué, INT8 : ces astuces arrivent aussi sur des modèles à licence plus ouverte.",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**Si MiniMax ouvrira l'Europe.** Il dit évaluer la question, sans date.",
        "**Les temps sur une carte grand public.** Les chiffres publiés viennent de cartes de datacenter (B200, H200).",
        "**La qualité réelle face au modèle complet.** Les avis cités par kombitz sont des premiers tests, pas une comparaison systématique.",
      ],
    },
    { type: "h2", id: "avis", text: "Mon avis" },
    {
      type: "p",
      text: "Techniquement, c'est impressionnant : la communauté a rendu un gros modèle vidéo avec son presque instantané en dix jours. Mais pour un créatif français, c'est une vitrine plus qu'un outil. Je préfère te le dire maintenant plutôt que tu le découvres le jour où un client te demande d'où viennent tes images.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Des outils vidéo IA que tu peux vraiment utiliser",
      text: "Ma formation IA gratuite te montre comment choisir tes outils vidéo, et comment vérifier ce que tu as le droit d'en faire.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 1er décembre 2026 à partir des fiches officielles de pi-H3 et de H3-Tiny sur Hugging Face, de la licence MiniMax H3 Community License Agreement (version du 2 août 2026) et du récapitulatif de kombitz du 28 novembre 2026, lus le 1er décembre.",
        "Les temps de calcul et la mémoire sont ceux annoncés par les auteurs et par kombitz. Ce n'est pas un avis juridique : en cas de doute pour un projet commercial, demande à un juriste.",
      ],
      teste: ["La lecture des fiches officielles et de la licence"],
      nonTeste: ["Les modèles n'ont pas été lancés, la licence excluant l'Union européenne"],
      sources: [
        { label: "Chercheurs de Stanford, fiche pi-H3 sur Hugging Face, consultée le 01/12/2026", href: PI },
        { label: "H3-Tiny, fiche MiniMax-H3-Tiny-ComfyUI sur Hugging Face, consultée le 01/12/2026", href: TINY },
        { label: "MiniMax, MiniMax H3 Community License Agreement, 02/08/2026, consultée le 01/12/2026", href: LIC },
        { label: "kombitz, AI Image & Video Model News Roundup, 28/11/2026", href: KB },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-01 -->
