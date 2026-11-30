import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-11-30";
const IMG = "/images/articles/sensenova-u1-6-affiches-ia-texte";
const HF = "https://huggingface.co/sensenova/SenseNova-U1.6-8B-MoT";
const KB = "https://www.kombitz.com/2026/11/28/ai-image-video-model-news-roundup-november-28-2026/";

export const sensenovaU16AffichesIaTexte: Article = {
  title: "SenseNova U1.6 : l'IA qui relit le texte de ses affiches",
  slug: "sensenova-u1-6-affiches-ia-texte",
  description:
    "SenseNova U1.6, modèle image open source sous Apache 2.0, se relit et corrige le texte de ses affiches et infographies. Ce qu'il fait, sa machine, ses limites.",
  excerpt:
    "Le texte raté dans une affiche IA, tu connais. SenseNova U1.6 génère l'image, la compare à ton prompt et corrige lui-même les mots fautifs. Gratuit, open source, mais gourmand. Voici ce qu'il vaut sur le papier.",
  category: "ia-image",
  tags: ["Actualités IA", "texte dans l'image", "affiche", "open source", "comfyui"],
  date: "2026-11-30",
  updatedAt: "2026-11-30",
  news: true,
  publishedTime: "10:00",
  readingTime: 4,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/sensenova-u1-6-affiches-ia-texte.webp",
  imageAlt:
    "Le bureau d'un graphiste à la tombée de la nuit : un écran affiche une affiche colorée en cours de mise en page, des épreuves sont punaisées sur un liège, un feutre rouge et une loupe sont posés sur le bureau sous une lampe",
  keywords: ["sensenova u1.6", "texte dans une image ia", "affiche ia", "modèle image open source", "infographie ia"],
  relatedSlugs: ["ideogram-texte-lisible-images-ia", "affiche-film-ia", "kandinsky-sr-2-upscaler-gratuit"],
  faq: [
    {
      question: "Qu'est-ce que SenseNova U1.6 ?",
      answer:
        "Un modèle de SenseNova qui comprend, génère et modifie des images dans un seul réseau. La version U1.6, publiée le 24 novembre 2026 selon kombitz, vise surtout les portraits, les affiches et les illustrations.",
    },
    {
      question: "Qu'est-ce que l'autocorrection native ?",
      answer:
        "Le modèle génère une infographie, la compare à ton prompt, puis corrige les erreurs de texte en gardant la typographie et la mise en page. Sur les infographies denses du test UltraTextBench, SenseNova annonce un gain relatif moyen de 7 % face à une génération en une passe.",
    },
    {
      question: "Est-il gratuit pour un usage commercial ?",
      answer:
        "Les poids sont publiés sous licence Apache 2.0, qui autorise l'usage commercial. Il te faut en revanche une machine assez costaude pour le faire tourner.",
    },
    {
      question: "Quelle machine faut-il ?",
      answer:
        "Pour le réglage équilibré, la fiche officielle demande 24 Go de mémoire GPU, 64 Go de mémoire vive et environ 35 Go d'espace disque. Selon kombitz, un repack de Comfy-Org en int8 pèse 17,6 Go et vise les cartes de 24 Go.",
    },
    {
      question: "Fonctionne-t-il dans ComfyUI ?",
      answer:
        "Oui, d'après kombitz : Comfy-Org propose des versions repackagées (int8 et bf16) et un LoRA en 8 étapes de 815 Mo, sans nodes personnalisés à installer.",
    },
    {
      question: "Remplace-t-il Ideogram pour le texte ?",
      answer:
        "Pas d'office. SenseNova reconnaît lui-même que les mises en page complexes et le texte dense restent moins fiables. Compare les deux sur ton propre brief avant de changer d'outil.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Une affiche IA magnifique avec « Concret du samedi » au lieu de « Concert du samedi », tu as déjà vu ça. SenseNova vient de publier **SenseNova U1.6**, un modèle image **open source sous Apache 2.0** qui ne se contente pas de générer : il **relit son image et corrige lui-même les fautes de texte**. Sur le papier, c'est exactement ce qui manque aux affiches et aux infographies.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [la fiche officielle de SenseNova U1.6 sur Hugging Face](" + HF + "), lue le 30 novembre, et sur [le récapitulatif de kombitz du 28 novembre](" + KB + ") pour la date de sortie et les versions ComfyUI. Je n'ai pas encore fait tourner le modèle sur mes propres briefs.",
    },
    { type: "h2", id: "nouveaute", text: "Ce que SenseNova a publié" },
    {
      type: "screenshot",
      src: `${IMG}-huggingface.webp`,
      alt: "Fiche Hugging Face de SenseNova-U1.6-8B-MoT : texte vers image, édition d'image, licence Apache 2.0, avec le schéma de l'architecture unifiée qui comprend et génère des images",
      caption: "La fiche officielle de SenseNova U1.6 sur Hugging Face, capturée le 30 novembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 1280,
      height: 710,
    },
    {
      type: "p",
      text: "SenseNova U1.6 est sorti le **24 novembre** selon kombitz. C'est un modèle **unifié** : le même réseau comprend une image, en génère une et la modifie. La version publiée s'appelle 8B-MoT, et la fiche la décrit comme tournée vers **les portraits, les affiches et les illustrations**.",
    },
    {
      type: "screenshot",
      src: `${IMG}-points.webp`,
      alt: "Extrait de la fiche SenseNova U1.6 : esthétique affinée pour les portraits, affiches et illustrations avec 10 % de mieux que U1.5 en évaluation subjective, autocorrection native des infographies, et gain moyen de 7 % sur les infographies denses d'UltraTextBench",
      caption: "Les trois nouveautés annoncées par SenseNova, capturées le 30 novembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 760,
      height: 272,
    },
    {
      type: "p",
      text: "Trois points ressortent. L'esthétique d'abord : dans des évaluations subjectives, SenseNova annonce une qualité globale **10 % meilleure que U1.5**. Ensuite l'**autocorrection native**. Enfin le texte : sur les infographies denses du test UltraTextBench, l'autocorrection donne un **gain relatif moyen de 7 %** face à une génération en une seule passe.",
    },
    { type: "h2", id: "autocorrection", text: "Comment il corrige son propre texte" },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois étapes : SenseNova U1.6 génère une affiche ou une infographie avec du texte, la compare au prompt pour repérer les mots fautifs, puis corrige le texte en gardant la mise en page",
      caption: "L'autocorrection de SenseNova U1.6, d'après la fiche officielle. Schéma AI Studios.",
      source: HF,
      capturedAt: CAPTURE,
      width: 1600,
      height: 583,
    },
    {
      type: "p",
      text: "Le principe est simple. Le modèle génère l'image, **la compare à ton prompt**, repère le texte qui ne correspond pas, puis le refait **en gardant la typographie et la mise en page**. C'est ce que tu fais à la main aujourd'hui : regénérer dix fois, ou corriger le titre dans Photoshop.",
    },
    {
      type: "p",
      text: "Pour un créatif, ça vise pile les formats où le texte compte : affiche d'événement, visuel promo, infographie pour un client. J'ai détaillé les bons réflexes pour [obtenir un texte lisible dans une image IA](/blog/ideogram-texte-lisible-images-ia), et ils restent valables ici : texte court, entre guillemets, avec sa place dans la composition.",
    },
    {
      type: "p",
      text: "La fiche donne aussi un conseil d'écriture : **un prompt trop bref donne un résultat plus convenu**. Décris le style, la composition et la lumière. Si tu prépares une [affiche de film avec l'IA](/blog/affiche-film-ia), écris ton brief comme pour un graphiste, pas comme une recherche Google.",
    },
    { type: "h2", id: "machine", text: "La machine qu'il te faut" },
    {
      type: "screenshot",
      src: `${IMG}-memoire.webp`,
      alt: "Section Quick start de la fiche SenseNova U1.6 : une machine Linux avec une carte CUDA, 24 Go de mémoire GPU et 64 Go de mémoire vive pour le réglage équilibré, et environ 35 Go d'espace disque",
      caption: "La configuration demandée par SenseNova pour le réglage équilibré, capturée le 30 novembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 760,
      height: 145,
    },
    {
      type: "p",
      text: "C'est là que ça se corse. Pour le réglage **équilibré**, SenseNova demande **24 Go de mémoire GPU, 64 Go de mémoire vive et environ 35 Go de disque**. Autrement dit, une carte haut de gamme ou une machine louée. La fiche liste des versions allégées (GGUF, FP8, INT8) et des LoRA en 4 et 8 étapes pour aller plus vite.",
    },
    {
      type: "p",
      text: "Côté ComfyUI, kombitz signale un repack de Comfy-Org en **int8 de 17,6 Go** pensé pour les cartes de 24 Go, une version bf16 de 35 Go et un LoRA en 8 étapes de 815 Mo, **sans nodes personnalisés** à installer.",
    },
    { type: "h2", id: "a-faire", text: "Ce que je ferais maintenant" },
    {
      type: "ul",
      items: [
        "**Prends un vrai brief texte** : une affiche avec un titre, une date et un lieu. C'est le test qui compte.",
        "**Écris un prompt long** : style, composition, lumière, et chaque texte entre guillemets avec sa place.",
        "**Compare avec ton outil actuel** sur le même brief, et relis chaque mot à 100 %.",
        "**Pas de carte de 24 Go ?** Loue une machine une heure plutôt que d'acheter. Si le résultat est bon, l'image peut ensuite passer par un upscaler gratuit comme [Kandinsky SR 2.0](/blog/kandinsky-sr-2-upscaler-gratuit).",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "screenshot",
      src: `${IMG}-limites.webp`,
      alt: "Extrait des limites listées par SenseNova : les résultats peuvent être moins fiables sur les mises en page complexes, le texte dense, les petits détails humains et les éditions à texte long ou à plusieurs références",
      caption: "Les limites reconnues par SenseNova sur sa fiche, capturées le 30 novembre 2026.",
      source: HF,
      capturedAt: CAPTURE,
      width: 760,
      height: 108,
    },
    {
      type: "ul",
      items: [
        "**Le texte dense et les mises en page complexes** : SenseNova reconnaît lui-même que les résultats y sont moins fiables. Paradoxal pour un modèle qui mise sur l'infographie, donc à tester.",
        "**Les mains et les petits détails humains** : la fiche cite des membres parfois peu naturels.",
        "**Le français** : les gains annoncés ne précisent pas la langue. Rien ne dit que les accents tiennent aussi bien que l'anglais.",
        "**Le face-à-face avec les modèles fermés** : la fiche compare surtout U1.6 à U1.5.",
      ],
    },
    { type: "h2", id: "avis", text: "Mon avis" },
    {
      type: "p",
      text: "L'idée d'un modèle qui se relit est la bonne : c'est exactement l'étape que tout le monde fait à la main. Un gain de 7 % reste modeste, et la machine demandée écarte la plupart des ordinateurs portables. Je le testerais sur une affiche en français avant d'en faire mon outil principal, mais c'est une piste sérieuse pour qui produit beaucoup de visuels avec du texte.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Des visuels avec du texte qui tient la route",
      text: "Ma formation IA gratuite te montre comment écrire tes prompts d'affiche et corriger ce que l'IA rate.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 30 novembre 2026 à partir de la fiche officielle de SenseNova-U1.6-8B-MoT sur Hugging Face, lue le 30 novembre, et du récapitulatif de kombitz du 28 novembre 2026.",
        "Le modèle est sorti le 24 novembre : il date de quelques jours, la semaine de Thanksgiving ayant été calme côté sorties. Les chiffres (10 %, 7 %, mémoire demandée) sont ceux annoncés par SenseNova ; les tailles des versions ComfyUI viennent de kombitz.",
      ],
      teste: ["La lecture de la fiche officielle et des versions listées"],
      nonTeste: ["Le modèle n'a pas été lancé sur nos propres briefs ni en français"],
      sources: [
        { label: "SenseNova, fiche SenseNova-U1.6-8B-MoT sur Hugging Face, consultée le 30/11/2026", href: HF },
        { label: "kombitz, AI Image & Video Model News Roundup, 28/11/2026", href: KB },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-11-30 -->
