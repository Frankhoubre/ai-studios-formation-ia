import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-14";
const IMG = "/images/articles/midjourney-v9-nouveautes-workflow";
const DOCS = "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version";
const HOL = "https://hol.org/blog/midjourney-v9";

export const midjourneyV9NouveautesWorkflow: Article = {
  title: "Midjourney V9 : ce qui change vraiment pour tes images",
  slug: "midjourney-v9-nouveautes-workflow",
  description:
    "Midjourney V9 est le modèle par défaut depuis le 9 décembre : prompts 4 fois plus longs, mode Thinking, upscale 4K. Ce que ça change, et ce qui manque.",
  excerpt:
    "Depuis le 9 décembre 2026, Midjourney V9 remplace V8.2 par défaut, sans que tu aies rien demandé. Prompts plus longs, mode Thinking, upscaler 4K, retouches encore en V8.2 : ce qui change dans ton workflow, et ce que Midjourney n'a pas publié.",
  category: "ia-image",
  tags: ["Actualités IA", "midjourney", "midjourney v9", "génération d'images", "upscale"],
  date: "2026-12-14",
  updatedAt: "2026-12-14",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/midjourney-v9-nouveautes-workflow.webp",
  imageAlt:
    "Un écran d'illustrateur dans un atelier lumineux affiche quatre variantes d'une même image générée, à côté d'une tablette graphique et de croquis",
  keywords: ["midjourney v9", "midjourney v9 nouveautés", "midjourney thinking", "midjourney upscale 4k", "midjourney v9 vs v8.2"],
  relatedSlugs: ["midjourney-v8-1-mise-a-jour", "prompt-midjourney-parametres", "midjourney-avis-2026"],
  faq: [
    {
      question: "Quand Midjourney V9 est-il sorti ?",
      answer:
        "Le 9 décembre 2026. Il est devenu le modèle par défaut le jour même pour tous les utilisateurs, sur le site et sur Discord. V8.2, le défaut depuis le 24 juillet 2026, reste disponible.",
    },
    {
      question: "Qu'est-ce qui change avec Midjourney V9 ?",
      answer:
        "Selon la documentation officielle : des prompts jusqu'à quatre fois plus longs qu'en V8.2, un meilleur suivi des consignes, du texte plus fiable dans l'image, un mode Thinking, un upscaler 4K et le paramètre --tile sur un seul axe.",
    },
    {
      question: "Comment activer le mode Thinking de Midjourney V9 ?",
      answer:
        "Ajoute --thinking à la fin de ton prompt, ou active Thinking dans le menu Image sous la barre Imagine. Il sert surtout aux images avec beaucoup d'éléments ou une composition précise.",
    },
    {
      question: "Peut-on retoucher une image V9 en V9 ?",
      answer:
        "Pas encore. La documentation indique que les retouches d'images V9 passent par l'Edit Model de V8.2, mis à jour avec la sortie de V9. Le résultat est donc une image V8.2.",
    },
    {
      question: "Midjourney V9 coûte-t-il plus cher ?",
      answer:
        "Il est inclus dans les abonnements existants, à partir de 10 dollars par mois. Selon HOL, une image V9 en HD prend 2 minutes de GPU contre 1,3 en V8.2, et l'upscale 4K 2,5 minutes. Une hausse d'environ 20 % par génération circule, mais elle n'est pas confirmée par Midjourney.",
    },
    {
      question: "Midjourney V9 a-t-il une API ?",
      answer:
        "Non. Le modèle est fermé, sans API ni poids téléchargeables. On l'utilise sur le site ou sur Discord.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**Depuis le 9 décembre 2026, quand tu lances une image sur Midjourney, c'est V9 qui travaille, pas V8.2.** Midjourney a basculé tout le monde d'un coup, sur le site et sur Discord, sans case à cocher. Si tes rendus ont un peu changé cette semaine, c'est pour ça. La bonne nouvelle : V9 suit mieux les prompts longs et lit mieux le texte. La moins bonne : Midjourney n'a publié aucun chiffre pour le comparer à V8.2.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [la page Version de la documentation officielle de Midjourney](" + DOCS + ") et sur [l'analyse de HOL du 10 décembre 2026](" + HOL + "), qui a recoupé l'annonce et plusieurs comptes rendus, lues le 14 décembre.",
    },
    { type: "h2", id: "nouveautes", text: "Ce que dit Midjourney" },
    {
      type: "screenshot",
      src: `${IMG}-docs.webp`,
      alt: "Section V9 de la documentation officielle de Midjourney : modèle par défaut depuis le 9 décembre 2026, prompts jusqu'à quatre fois plus longs, mode Thinking, upscaler 4K, paramètres --tile x et --tile y, retouches via l'Edit Model de V8.2",
      caption: "La section V9 de la documentation de Midjourney, capturée le 14 décembre 2026.",
      source: DOCS,
      capturedAt: CAPTURE,
      width: 790,
      height: 720,
    },
    {
      type: "p",
      text: "La documentation tient en cinq points :",
    },
    {
      type: "ul",
      items: [
        "**Des prompts plus longs et mieux suivis.** Tu peux écrire jusqu'à quatre fois plus qu'en V8.2, et le modèle suit tes consignes de plus près.",
        "**Du texte plus fiable.** Y compris des passages longs. Les petits objets et les textures fines ressortent aussi plus nettement.",
        "**Un mode Thinking.** Tu ajoutes `--thinking` à la fin du prompt, ou tu l'actives dans le menu Image. Il ressemble à l'option « Rerun (Thinking) » testée en V8.2, mais s'applique dès la première génération.",
        "**Un seul upscaler, en 4K.** Il remplace Subtle et Creative : x4 depuis une image standard, x2 depuis une image HD, jusqu'à 4 096 pixels.",
        "**Des motifs sur un axe.** `--tile x` ou `--tile y` répètent un motif dans une seule direction. `--tile` seul reste valable pour les deux.",
      ],
    },
    {
      type: "p",
      text: "Côté interface, HOL décrit un aperçu qui se dessine dans la barre de prompt pendant que tu tapes, sur le site. Tu vois la composition bouger avant de lancer la génération. C'est peut-être le changement le plus concret pour ton travail quotidien.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : prompts jusqu'à quatre fois plus longs avec le mode Thinking, un upscaler 4K unique qui remplace Subtle et Creative, et des retouches qui passent encore par le modèle d'édition V8.2",
      caption: "Ce que V9 change dans ton workflow, d'après la documentation de Midjourney. Schéma AI Studios.",
      source: DOCS,
      capturedAt: CAPTURE,
      width: 1600,
      height: 596,
    },
    { type: "h2", id: "piege", text: "Le piège des retouches" },
    {
      type: "p",
      text: "C'est le détail à ne pas rater. La documentation dit que **les retouches d'une image V9 passent par l'Edit Model de V8.2**, mis à jour pour l'occasion et meilleur pour garder les visages et les personnages d'une scène à l'autre. Mais le fichier qui sort est une image V8.2. Si tu génères en V9 puis que tu retouches une zone, une partie de ton image change de modèle en route. Sur une série où la cohérence compte, vérifie le rendu avant de livrer.",
    },
    { type: "h2", id: "manque", text: "Ce que Midjourney n'a pas publié" },
    {
      type: "screenshot",
      src: `${IMG}-hol.webp`,
      alt: "Article de HOL du 10 décembre 2026 : « Midjourney V9 is everyone's default now, with no numbers to judge it », avec le chapô qui rappelle l'absence de benchmarks, de taille de modèle et d'API",
      caption: "L'analyse de HOL, publiée le 10 décembre 2026 et capturée le 14 décembre 2026.",
      source: HOL,
      capturedAt: CAPTURE,
      width: 1280,
      height: 720,
    },
    {
      type: "p",
      text: "HOL le résume dans son titre : V9 est le défaut de tout le monde, sans chiffre pour le juger. Pas de classement, pas de comparaison chiffrée avec V8.2, pas de taille de modèle, pas d'API, pas de poids à télécharger. Le modèle s'utilise sur le site ou sur Discord, avec les abonnements existants à partir de 10 dollars par mois.",
    },
    {
      type: "p",
      text: "Seule donnée dure, selon HOL : une image V9 en HD prend 2 minutes de GPU contre 1,3 en V8.2, et l'upscale 4K 2,5 minutes. Une hausse d'environ 20 % du coût par génération circule dans la communauté, mais Midjourney ne l'a pas confirmée. Et si tu as déjà été abonné sans l'être aujourd'hui, HOL indique que tu reçois 25 images V9 gratuites à la connexion.",
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "ul",
      items: [
        "**Refais tes prompts de référence.** Prends trois ou quatre prompts que tu connais par cœur et lance-les en V9 et en V8.2. C'est le seul vrai test disponible cette semaine.",
        "**Écris plus long, mais pas n'importe comment.** Quatre fois plus de place, ce n'est pas une raison pour empiler des adjectifs. Décris la scène dans l'ordre : sujet, action, cadre, lumière. Notre guide des [paramètres Midjourney](/blog/prompt-midjourney-parametres) reste valable pour le reste.",
        "**Garde Thinking pour les images compliquées.** Beaucoup d'objets, une composition imposée, du texte : c'est là qu'il sert. Pour un portrait simple, il ne fait que coûter plus de GPU.",
        "**Surveille ton quota.** Si tu travailles beaucoup en HD et en 4K, tes heures rapides partiront plus vite qu'avant.",
        "**Si une série est en cours, reste en V8.2.** Changer de modèle au milieu d'un projet, c'est risquer une rupture de style. Termine en V8.2, passe à V9 sur le projet suivant.",
      ],
    },
    {
      type: "p",
      text: "Mon avis : V9 va dans le bon sens pour les créatifs qui écrivent des prompts précis, et l'aperçu en direct peut vraiment changer ta façon de composer. Mais basculer tout le monde sans un seul chiffre de comparaison, c'est demander beaucoup de confiance. Teste, garde tes anciens rendus sous le coude, et juge sur pièce. Pour mesurer le chemin parcouru, relis [ce que V8.1 apportait en juin](/blog/midjourney-v8-1-mise-a-jour), et pour le reste, [mon avis complet sur Midjourney en 2026](/blog/midjourney-avis-2026).",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à tirer le meilleur des générateurs d'images",
      text: "Ma formation IA gratuite te montre comment écrire tes prompts, garder un style cohérent et livrer des visuels propres, quel que soit le modèle.",
    },
    { type: "h2", id: "inconnues", text: "Ce qu'on ne sait pas" },
    {
      type: "ul",
      items: [
        "**Si V9 est meilleur que V8.2.** Aucun test publié par Midjourney ne permet de le dire.",
        "**Le coût réel par image.** Les 20 % de hausse évoqués par la communauté ne sont pas confirmés.",
        "**Quand l'édition passera en V9.** La documentation dit « pour l'instant », sans date.",
        "**Si une API viendra.** Rien n'est annoncé.",
      ],
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 14 décembre 2026 à partir de la page Version de la documentation officielle de Midjourney et de l'analyse de HOL du 10 décembre 2026, lues le 14 décembre.",
        "Les durées GPU et l'offre de 25 images gratuites viennent de HOL, qui cite le tableau des fonctionnalités et l'annonce de Midjourney. Je ne les ai pas vérifiées sur un compte.",
      ],
      teste: ["La lecture de la documentation officielle de V9", "Le recoupement avec l'analyse de HOL"],
      nonTeste: ["La génération d'images en V9 sur un compte AI Studios", "Le coût réel en minutes GPU par image"],
      sources: [
        { label: "Midjourney, documentation, page « Version », section V9, lue le 14/12/2026", href: DOCS },
        { label: "HOL, « Midjourney V9 is everyone's default now, with no numbers to judge it », 10/12/2026", href: HOL },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-14 -->
