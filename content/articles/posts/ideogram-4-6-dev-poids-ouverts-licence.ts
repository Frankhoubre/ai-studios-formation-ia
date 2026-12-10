import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-10";
const IMG = "/images/articles/ideogram-4-6-dev-poids-ouverts-licence";
const IDEO = "https://ideogram.ai/models/4.6-dev";
const HF = "https://huggingface.co/ideogram-ai/Ideogram-4.6-dev";
const COMFY = "https://comfyui-wiki.com/en/news/2026-12-09-ideogram-4-6-dev";

export const ideogram46DevPoidsOuvertsLicence: Article = {
  title: "Ideogram 4.6 Dev en local : ce que permet la licence",
  slug: "ideogram-4-6-dev-poids-ouverts-licence",
  description:
    "Ideogram publie les poids de son modèle 4.6 Dev : retouche par phrase, 4K, une carte graphique de 24 Go. Mais l'usage pro est limité aux boîtes sous 1 M$.",
  excerpt:
    "Ideogram 4.6 Dev se télécharge et tourne sur ton propre GPU : retouche d'image en une phrase, texte et typographie, images jusqu'en 4096 px. Ce qu'il sait faire, le matériel qu'il faut, et surtout ce que la licence te permet de vendre.",
  category: "business-creatif",
  tags: ["Actualités IA", "ideogram", "modèle open weights", "comfyui", "licence ia"],
  date: "2026-12-10",
  updatedAt: "2026-12-10",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/ideogram-4-6-dev-poids-ouverts-licence.webp",
  imageAlt:
    "Poste de travail d'un graphiste : un grand écran affiche une affiche aux formes colorées, à côté d'une tour d'ordinateur vitrée avec sa carte graphique, et des épreuves d'affiches punaisées au mur",
  keywords: ["ideogram 4.6 dev", "ideogram open weights", "ideogram licence commerciale", "ideogram comfyui", "modèle image local"],
  relatedSlugs: ["ideogram-texte-lisible-images-ia", "comfyui-workflow-nodal-debutant", "ideogram-typographie-affiche-cinema"],
  faq: [
    {
      question: "Qu'est-ce qu'Ideogram 4.6 Dev ?",
      answer:
        "La version à poids ouverts du modèle d'image d'Ideogram, publiée le 9 décembre 2026. Elle se télécharge sur Hugging Face et tourne sur ta propre carte graphique, pour retoucher une image en une phrase ou en créer une depuis un texte.",
    },
    {
      question: "Puis-je l'utiliser pour des projets clients ?",
      answer:
        "Oui si ton entreprise fait moins d'un million de dollars de chiffre d'affaires annuel, selon la fiche Hugging Face. Au-delà, la licence des poids ne couvre que l'usage non commercial. Lis la licence complète avant de facturer.",
    },
    {
      question: "Quelle carte graphique faut-il ?",
      answer:
        "Les versions fp8 (21 Go) et nf4 (14 Go) tiennent sur une seule carte de 24 Go, selon Ideogram. La version complète bf16 pèse 38 Go. Des membres de la communauté l'ont aussi fait tourner sur des cartes plus petites ou sur Mac.",
    },
    {
      question: "Est-ce que ça marche dans ComfyUI ?",
      answer:
        "Oui. Selon ComfyUI Wiki, le support a été ajouté le jour de la sortie, avec deux modèles de workflow natifs, à partir de ComfyUI 0.48.",
    },
    {
      question: "Est-ce la même qualité que l'Ideogram en ligne ?",
      answer:
        "Pas tout à fait. Ideogram précise que la version hébergée en mode Precise Edit ajoute des systèmes absents de la version ouverte, donc les résultats de 4.6 Dev seront différents.",
    },
    {
      question: "Mes images restent-elles privées ?",
      answer:
        "En local, oui : Ideogram indique que tes images et tes prompts restent sur ta machine. C'est l'un des vrais intérêts par rapport à un service en ligne.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**Ideogram a publié le 9 décembre 2026 les poids de son modèle Ideogram 4.6 Dev : tu peux le télécharger, le faire tourner sur ta propre carte graphique et retoucher une image en une seule phrase.** C'est une bonne nouvelle pour qui fait des affiches, des visuels produit ou de la typo avec l'IA. Mais le mot « ouvert » cache une limite très concrète pour ton activité : la licence.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [la page officielle d'Ideogram 4.6 Dev](" + IDEO + "), sur [la fiche du modèle sur Hugging Face](" + HF + ") et sur [l'article de ComfyUI Wiki du 9 décembre](" + COMFY + "), lus le 10 décembre.",
    },
    { type: "h2", id: "quoi", text: "Ce qu'Ideogram a publié" },
    {
      type: "screenshot",
      src: `${IMG}-officiel.webp`,
      alt: "Page officielle d'Ideogram : « Ideogram 4.6 Dev is the open model for precise image editing », avec les trois versions des poids sur Hugging Face, bf16 38 Go, fp8 21 Go, nf4 14 Go, et les mentions 9,3 milliards de paramètres, une carte de 24 Go, gratuit pour les entreprises sous 1 M$ par an",
      caption: "La page officielle d'Ideogram 4.6 Dev, capturée le 10 décembre 2026.",
      source: IDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 580,
    },
    {
      type: "p",
      text: "Ideogram présente 4.6 Dev comme un **modèle de retouche d'abord** : tu décris un changement en une phrase (« passe le manteau en vert foncé, garde tout le reste »), et le modèle modifie ce point sans toucher au reste. Sa démo enchaîne quinze retouches sur le même portrait, de la couleur du rouge à lèvres à l'éclairage. Il génère aussi des images depuis un texte, avec le point fort historique de la marque : **le texte lisible et la typographie**, que je détaille dans [mon guide sur le texte lisible avec Ideogram](/blog/ideogram-texte-lisible-images-ia).",
    },
    {
      type: "ul",
      items: [
        "**9,3 milliards de paramètres**, 12 étapes de génération.",
        "**Jusqu'à 4096 × 4096 pixels**, et des formats jusqu'à 6:1.",
        "**Plusieurs images de référence** dans une même demande.",
        "**Trois versions** : bf16 (38 Go), fp8 (21 Go), nf4 (14 Go). Les deux dernières tiennent sur une seule carte de 24 Go.",
        "**En local** : selon Ideogram, tes images et tes prompts restent sur ta machine.",
      ],
    },
    {
      type: "p",
      text: "Ideogram cite un classement de retouche en plusieurs étapes du 8 décembre où son modèle 4.6 arrive premier. Attention à la nuance qu'il écrit lui-même : ce score est celui de la version hébergée en mode Precise Edit, qui ajoute des systèmes absents de la version ouverte. Les résultats de 4.6 Dev seront différents.",
    },
    { type: "h2", id: "licence", text: "La licence : ce que tu as le droit de vendre" },
    {
      type: "screenshot",
      src: `${IMG}-huggingface.webp`,
      alt: "Fiche Hugging Face du modèle ideogram-ai/Ideogram-4.6-dev, avec la licence ideogram-4-6-non-commercial et l'encadré qui demande d'accepter les conditions pour accéder aux fichiers",
      caption: "La fiche Hugging Face d'Ideogram 4.6 Dev, capturée le 10 décembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 1280,
      height: 520,
    },
    {
      type: "p",
      text: "C'est le point à lire avant de télécharger 38 Go. Sur Hugging Face, Ideogram sépare deux choses. **Le code est sous licence Apache 2.0**, une licence libre classique. **Les poids du modèle sont sous une licence à part**, « Ideogram 4.6 Non-Commercial », qui permet l'usage non commercial, **plus l'usage commercial pour les entreprises de moins d'un million de dollars de chiffre d'affaires annuel**. Il faut accepter ces conditions sur Hugging Face avant d'accéder aux fichiers.",
    },
    {
      type: "p",
      text: "Concrètement, pour un freelance, un petit studio ou une jeune marque, l'usage pro est couvert. Pour une agence ou un client qui dépasse ce seuil, la licence des poids ne le couvre pas. Et le seuil porte sur l'entreprise qui utilise le modèle : si tu travailles en sous-traitance pour un grand compte, pose la question avant de livrer. La même logique de licence à lire de près s'applique ailleurs, comme je l'expliquais avec [la licence de MiniMax H3 qui exclut l'Europe](/blog/minimax-h3-video-rapide-licence-europe).",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : projet perso, oui librement en usage non commercial ; freelance ou petite boîte, oui sous un million de dollars de chiffre d'affaires ; au-delà, l'usage commercial n'est pas couvert par la licence des poids, le code restant sous Apache 2.0",
      caption: "Ce que permet la licence des poids d'Ideogram 4.6 Dev. Schéma AI Studios.",
      source: HF,
      capturedAt: CAPTURE,
      width: 1600,
      height: 628,
    },
    { type: "h2", id: "comfyui", text: "Dans ComfyUI dès le premier jour" },
    {
      type: "screenshot",
      src: `${IMG}-comfyui.webp`,
      alt: "Article de ComfyUI Wiki du 9 décembre 2026, « Ideogram 4.6 Dev: 9.3B Open Weights for Sentence Image Edits », qui indique que les poids sont sortis le 9 décembre et que le support ComfyUI a été ajouté le même jour avec deux modèles de workflow",
      caption: "L'article de ComfyUI Wiki du 9 décembre 2026, capturé le 10 décembre 2026.",
      source: COMFY,
      capturedAt: CAPTURE,
      width: 780,
      height: 600,
    },
    {
      type: "p",
      text: "Selon ComfyUI Wiki, le support a été ajouté **le jour même**, avec deux modèles de workflow natifs qui demandent ComfyUI 0.48 ou plus récent. Si tu n'as jamais ouvert ComfyUI, commence par [mon guide du workflow nodal pour débutants](/blog/comfyui-workflow-nodal-debutant) : c'est là que ce genre de modèle prend tout son intérêt.",
    },
    {
      type: "p",
      text: "Ideogram met aussi en avant des créateurs qui l'ont déjà testé : l'un a sorti une image de campagne parfum en 59 secondes sur deux cartes RTX 3060 de 12 Go, un autre le fait tourner sur un Mac avec 16 Go de mémoire grâce à la version 4 bits. Ce sont des exemples choisis par la marque, pas des tests indépendants.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "ul",
      items: [
        "**Tu as une carte de 24 Go ?** Teste la version fp8 sur un vrai projet : une affiche avec titre, une retouche produit. Compare avec ce que tu obtiens en ligne.",
        "**Tu retouches beaucoup ?** C'est là que 4.6 Dev se distingue : une phrase par changement, sans tout régénérer.",
        "**Tu travailles pour des clients ?** Vérifie le chiffre d'affaires de l'entreprise qui exploite les images, et garde une trace de l'acceptation de la licence.",
        "**Tu n'as pas le matériel ?** Reste sur la version hébergée d'Ideogram, qui garde des fonctions en plus.",
      ],
    },
    {
      type: "p",
      text: "Mon avis : c'est une vraie bonne sortie pour les créatifs qui veulent garder leurs fichiers chez eux et travailler la typo. Mais « open weights » ne veut pas dire « libre de tout ». Lis la licence comme tu lirais un contrat client.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à choisir le bon modèle d'image pour chaque projet",
      text: "Ma formation IA gratuite te montre comment construire un workflow d'image qui tient la route, des prompts à la livraison client.",
    },
    { type: "h2", id: "inconnues", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**Le détail complet de la licence** : la fiche résume la règle du million de dollars, mais il faut accepter les conditions pour lire le texte intégral.",
        "**La qualité réelle face à la version hébergée** : Ideogram prévient que les résultats diffèrent, sans chiffrer l'écart.",
        "**Les conditions au-dessus du seuil** : la page ne dit pas comment obtenir une licence commerciale pour une grande entreprise.",
      ],
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 10 décembre 2026 à partir de la page officielle d'Ideogram 4.6 Dev, de la fiche Hugging Face du modèle et de l'article de ComfyUI Wiki du 9 décembre, lus le 10 décembre.",
        "Les caractéristiques, le classement et les exemples de la communauté viennent d'Ideogram. La date de sortie et le support ComfyUI viennent de ComfyUI Wiki.",
      ],
      teste: ["La lecture de la page officielle, de la fiche Hugging Face et de l'article de ComfyUI Wiki"],
      nonTeste: ["Le modèle lui-même, que je n'ai pas encore fait tourner", "Le texte intégral de la licence, accessible seulement après acceptation sur Hugging Face"],
      sources: [
        { label: "Ideogram, page officielle « Ideogram 4.6 Dev », consultée le 10/12/2026", href: IDEO },
        { label: "Hugging Face, fiche du modèle ideogram-ai/Ideogram-4.6-dev, consultée le 10/12/2026", href: HF },
        { label: "ComfyUI Wiki, « Ideogram 4.6 Dev: 9.3B Open Weights for Sentence Image Edits », 09/12/2026", href: COMFY },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-10 -->
