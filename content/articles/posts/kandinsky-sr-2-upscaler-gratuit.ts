import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-11-29";
const IMG = "/images/articles/kandinsky-sr-2-upscaler-gratuit";
const ISR = "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0";
const VSR = "https://huggingface.co/kandinskylab/Kandinsky-6.0-VSR-2.0-distilled2steps-Diffusers";
const DEMO = "https://huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo";
const KB = "https://www.kombitz.com/2026/11/28/ai-image-video-model-news-roundup-november-28-2026/";

export const kandinskySr2UpscalerGratuit: Article = {
  title: "Kandinsky SR 2.0 : upscaler IA gratuit, images et vidéos",
  slug: "kandinsky-sr-2-upscaler-gratuit",
  description:
    "Kandinsky Lab publie SR 2.0, deux modèles gratuits sous licence MIT pour agrandir images (x2, x4) et vidéos. Ce qu'ils font, où les tester, leurs limites.",
  excerpt:
    "Un upscaler image en x2 ou x4, un upscaler vidéo jusqu'en x4, une démo gratuite et une licence MIT. Kandinsky SR 2.0 vient se placer face aux upscalers payants. Voici comment t'en servir.",
  category: "ia-image",
  tags: ["Actualités IA", "upscale", "kandinsky", "open source", "comfyui"],
  date: "2026-11-29",
  updatedAt: "2026-11-29",
  news: true,
  publishedTime: "11:00",
  readingTime: 4,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/kandinsky-sr-2-upscaler-gratuit.webp",
  imageAlt:
    "Un bureau de créatif le soir : un grand écran affiche un paysage de montagne coupé en deux, la moitié gauche floue et la moitié droite nette, avec une tablette graphique, une tasse et un appareil photo sous une lampe",
  keywords: ["upscaler ia gratuit", "kandinsky sr 2.0", "agrandir une image ia", "upscale vidéo ia", "upscaler open source"],
  relatedSlugs: ["magnific-upscalers-ia-agrandir-image", "upscale-video-ia", "comfyui-workflow-nodal-debutant"],
  faq: [
    {
      question: "Qu'est-ce que Kandinsky SR 2.0 ?",
      answer:
        "Deux modèles d'agrandissement publiés par Kandinsky Lab fin novembre 2026 : ImageSR 2.0 pour les images (x1, x2 ou x4) et Video SR 2.0 pour les vidéos (x2, x2,25 ou x4).",
    },
    {
      question: "Est-ce vraiment gratuit ?",
      answer:
        "Les poids sont publiés sous licence MIT, qui autorise aussi l'usage commercial. Le VAE fourni avec le modèle image vient de FLUX.1 schnell, sous licence Apache 2.0. Il te faut en revanche une carte graphique, ou passer par la démo en ligne.",
    },
    {
      question: "Où l'essayer sans rien installer ?",
      answer:
        "Sur la démo officielle hébergée sur Hugging Face : tu déposes une image, tu choisis x1, x2 ou x4, et tu compares l'avant et l'après.",
    },
    {
      question: "Faut-il écrire un prompt ?",
      answer:
        "Non. Le modèle image se règle avec un niveau de créativité de 0 à 8, 4 par défaut. Plus il est haut, plus le modèle invente du détail.",
    },
    {
      question: "Quelle machine faut-il ?",
      answer:
        "Kandinsky Lab donne ses temps sur une H100, une carte de datacenter : environ 8 secondes pour passer une image de 1024 pixels en x4. Sur une carte grand public, compte plus long et vérifie la mémoire disponible.",
    },
    {
      question: "L'upscaler vidéo garde-t-il le son ?",
      answer:
        "Non, le pipeline Diffusers ne traite que l'image. Kandinsky Lab précise qu'il faut remettre la piste audio d'origine après coup.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Agrandir une image IA sans la transformer en bouillie, c'est souvent la dernière étape qui coûte. Kandinsky Lab vient de publier **Super-Resolution 2.0**, deux upscalers **gratuits et sous licence MIT** : un pour les images, un pour les vidéos. De quoi faire face aux outils payants, si ta machine suit.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [la fiche officielle d'ImageSR 2.0](" + ISR + ") et sur [celle de Video SR 2.0](" + VSR + "), toutes deux sur Hugging Face, sur [la démo officielle](" + DEMO + ") et sur [le récapitulatif de kombitz du 28 novembre](" + KB + ") pour les dates de sortie. Je les ai lus le 29 novembre. Je n'ai pas encore testé les modèles sur mes propres images.",
    },
    { type: "h2", id: "nouveaute", text: "Ce que Kandinsky Lab a publié" },
    {
      type: "screenshot",
      src: `${IMG}-imagesr.webp`,
      alt: "Fiche Hugging Face de Kandinsky-ImageSR-2.0 par Kandinsky Lab : modèle image vers image, super-résolution, licence MIT, 4 milliards de paramètres, avec la vidéo de présentation Kandinsky Super Resolution 2.0",
      caption: "La fiche officielle d'ImageSR 2.0 sur Hugging Face, capturée le 29 novembre 2026.",
      source: ISR,
      capturedAt: CAPTURE,
      width: 1280,
      height: 570,
    },
    {
      type: "p",
      text: "**ImageSR 2.0**, sorti le 24 novembre selon kombitz, sait faire trois choses : nettoyer une image à sa taille d'origine (x1), ou l'agrandir en **x2 ou x4**. Il n'y a pas de prompt à écrire. Tu règles seulement un **niveau de créativité de 0 à 8**, 4 par défaut : plus il monte, plus le modèle ajoute du détail.",
    },
    {
      type: "p",
      text: "Côté vitesse, la fiche donne environ **8 secondes** pour passer une image de 1024 pixels en x4 sur une H100, et 4 secondes en version optimisée. Le modèle découpe l'image en tuiles de 1024 pixels qui se chevauchent, puis les recolle. C'est ce qui lui permet de monter très haut : Kandinsky Lab cite un passage de 2048 à 8192 pixels.",
    },
    {
      type: "screenshot",
      src: `${IMG}-vsr.webp`,
      alt: "En-tête de la fiche Hugging Face de Kandinsky-6.0-VSR-2.0-distilled2steps-Diffusers : modèle vidéo de super-résolution, Diffusers, licence MIT",
      caption: "La fiche officielle de Video SR 2.0 sur Hugging Face, capturée le 29 novembre 2026.",
      source: VSR,
      capturedAt: CAPTURE,
      width: 1280,
      height: 150,
    },
    {
      type: "p",
      text: "**Video SR 2.0**, sorti le 26 novembre, agrandit une vidéo en **x2, x2,25 ou x4**. Kandinsky Lab dit qu'il produit un détail plus naturel et un **x4 nettement plus propre** que la version 1.0, livrée avec Kandinsky 6.0 en octobre. Selon kombitz, un clip de 5 secondes en 768 x 512 prend 41 secondes en x2 et 118 secondes en x4 sur une H100, et des nodes ComfyUI officiels existent.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : ImageSR 2.0 nettoie en x1 ou agrandit en x2 et x4 avec un niveau de créativité de 0 à 8 ; Video SR 2.0 agrandit en x2, x2,25 ou x4 et le son est à remettre à part ; une démo gratuite sur Hugging Face et des nodes ComfyUI",
      caption: "Les deux modèles de Kandinsky SR 2.0, d'après les fiches officielles. Schéma AI Studios.",
      source: ISR,
      capturedAt: CAPTURE,
      width: 1600,
      height: 583,
    },
    { type: "h2", id: "tester", text: "Le tester en deux minutes" },
    {
      type: "screenshot",
      src: `${IMG}-demo.webp`,
      alt: "Démo officielle Kandinsky ImageSR 2.0 sur Hugging Face : super-résolution en une étape, l'image est découpée en tuiles de 1024 pixels, chaque tuile est restaurée puis recollée ; choisir x1 pour restaurer, x2 ou x4 pour agrandir",
      caption: "La démo officielle d'ImageSR 2.0, capturée le 29 novembre 2026.",
      source: DEMO,
      capturedAt: CAPTURE,
      width: 1220,
      height: 290,
    },
    {
      type: "p",
      text: "Pas besoin d'installer quoi que ce soit pour te faire un avis. La **démo officielle** te laisse déposer une image, choisir x1, x2 ou x4, et compare l'avant et l'après côte à côte. Prends une image IA que tu connais bien, avec un visage, du texte et une texture fine. C'est là que les upscalers se trahissent.",
    },
    {
      type: "p",
      text: "Si tu travailles déjà en nodes, la version vidéo se branche dans ComfyUI. Mon guide pour [débuter avec ComfyUI](/blog/comfyui-workflow-nodal-debutant) t'aide à poser le workflow si tu n'as jamais ouvert l'outil.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "p",
      text: "Jusqu'ici, pour un agrandissement propre, beaucoup de créatifs payaient un abonnement. J'ai comparé ces outils dans mon article sur [Magnific et les upscalers IA](/blog/magnific-upscalers-ia-agrandir-image). Kandinsky SR 2.0 ne les remplace pas d'office, mais il donne une base gratuite et réglable, que tu peux faire tourner chez toi ou sur une carte louée.",
    },
    {
      type: "p",
      text: "Pour la vidéo, c'est encore plus intéressant : beaucoup de générateurs sortent en 720p ou moins. Un x2,25 fait passer du 480p au 1080p. Mon guide pour [upscaler une vidéo IA](/blog/upscale-video-ia) explique où placer cette étape dans ton montage.",
    },
    { type: "h2", id: "a-faire", text: "Ce que je ferais maintenant" },
    {
      type: "ul",
      items: [
        "**Teste trois images dans la démo** : un portrait, un produit, un paysage. Garde la créativité à 4, puis essaie 2 et 6.",
        "**Compare avec ton outil actuel** sur la même image, au même agrandissement. Zoome à 100 %, pas sur la miniature.",
        "**Surveille les visages et le texte.** Plus la créativité monte, plus le modèle invente. Sur un logo ou un regard, ça peut tout changer.",
        "**Pour la vidéo, garde ta piste son à part** et remets-la au montage : le pipeline ne la conserve pas.",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**Les temps sur une carte grand public.** Les chiffres publiés viennent d'une H100, une carte de datacenter.",
        "**La qualité face aux upscalers payants.** Kandinsky Lab compare surtout la version 2.0 à la 1.0, pas aux concurrents.",
        "**La tenue sur de longues vidéos** : le modèle a été entraîné sur des clips de 5 secondes, même si kombitz dit qu'il en gère de plus longs.",
      ],
    },
    { type: "h2", id: "avis", text: "Mon avis" },
    {
      type: "p",
      text: "Un upscaler sérieux, gratuit, avec une licence qui autorise l'usage commercial, c'est une bonne nouvelle pour tous ceux qui produisent beaucoup. Je ne jetterais pas mon outil actuel avant d'avoir comparé sur mes propres images. Mais je l'ajouterais tout de suite à ma boîte à outils, au moins pour la vidéo.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Un workflow image et vidéo propre de bout en bout",
      text: "Ma formation IA gratuite te montre comment générer, retoucher et agrandir tes visuels sans perdre en qualité.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 29 novembre 2026 à partir des fiches officielles de Kandinsky ImageSR 2.0 et de Kandinsky 6.0 Video SR 2.0 sur Hugging Face, de la démo officielle et du récapitulatif de kombitz du 28 novembre 2026, lus le 29 novembre.",
        "Les modèles sont sortis les 24 et 26 novembre : ils datent de quelques jours, la semaine de Thanksgiving ayant été calme côté sorties. Les temps de calcul sont ceux annoncés par Kandinsky Lab et kombitz.",
      ],
      teste: ["La lecture des fiches officielles et de la démo"],
      nonTeste: ["Les modèles n'ont pas été lancés sur nos propres images ni vidéos"],
      sources: [
        { label: "Kandinsky Lab, fiche Kandinsky-ImageSR-2.0 sur Hugging Face, consultée le 29/11/2026", href: ISR },
        { label: "Kandinsky Lab, fiche Kandinsky-6.0-VSR-2.0 sur Hugging Face, consultée le 29/11/2026", href: VSR },
        { label: "Kandinsky Lab, démo ImageSR 2.0 sur Hugging Face, consultée le 29/11/2026", href: DEMO },
        { label: "kombitz, AI Image & Video Model News Roundup, 28/11/2026", href: KB },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-11-29 -->
