import type { Article } from "@/lib/types/article";

const DAVINCI = "https://www.blackmagicdesign.com/products/davinciresolve";
const CATALOGUE = "https://formations.frankhoubre.com/catalogue";

const FAQ = [
  {
    question: "Pourquoi couper un plan vidéo IA plus tôt plutôt que de le régénérer ?",
    answer:
      "La plupart des plans générés restent propres pendant les 1,5 à 2,5 premières secondes, puis dérivent sur un visage, une main ou un décor. Poser ton point de sortie six images avant la déformation sauve la prise immédiatement sans consommer de nouveaux crédits.",
  },
  {
    question: "Jusqu'à quel pourcentage peut-on recadrer un plan sans perte gênante ?",
    answer:
      "Sur un export 1080p propre (ou un montage en format cinéma 2.39:1), un recadrage entre 110 % et 120 % passe discrètement, surtout si toute la timeline partage un léger grain film. Au-delà de 125 %, passe d'abord par une mise à l'échelle.",
  },
  {
    question: "Un J-cut aide-t-il vraiment à masquer un défaut visuel ?",
    answer:
      "Oui. Faire entrer le son du plan suivant une demi-seconde avant la coupe attire l'attention vers ce qui arrive et fait oublier la fin fragile du plan précédent. C'est une technique de montage classique particulièrement efficace en IA.",
  },
  {
    question: "Faut-il appliquer du flux optique sur tous les ralentis ?",
    answer:
      "Non. Il fonctionne bien sur les mouvements lents et simples (marche calme, brume, travelling), mais déforme les objets fins en mouvement rapide ou l'animation 2D saccadée.",
  },
  {
    question: "Quand vaut-il mieux abandonner la réparation et régénérer le plan ?",
    answer:
      "Si le visage est déformé dès la première image, si la synchronisation labiale est hors rythme sur un gros plan, ou si tu dépasses 15 minutes de bricolage sur un plan de deux secondes.",
  },
  {
    question: "Est-ce utile de garder les plans écartés dans un dossier séparé ?",
    answer:
      "Oui. Un bout propre de 18 images issu d'une prise ratée devient souvent un insert très pratique pour cacher un faux raccord ailleurs dans le film.",
  },
];

export const rattraperPlanIaMontageCoupes: Article = {
  title: "Rattraper un plan IA au montage : 7 gestes concrets",
  slug: "rattraper-plan-ia-montage-coupes",
  description:
    "Ne régénère pas chaque défaut : coupe avant dérive, recadrage, insert, J-cut, vitesse et grain commun pour sauver tes plans vidéo IA au montage.",
  excerpt:
    "Avant de relancer dix générations qui mangent ton budget, passe ton plan par sept gestes simples de montage. Et sache quand régénérer sans regret.",
  category: "workflow-creatif",
  tags: ["montage vidéo ia", "post-production", "davinci resolve", "raccord", "workflow"],
  date: "2026-12-19",
  updatedAt: "2026-12-19",
  readingTime: 8,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/rattraper-plan-ia-montage-coupes.webp",
  imageAlt:
    "Monteur de dos dans une salle d'étalonnage sombre face à deux moniteurs affichant une scène de forêt bleue et des roues colorimétriques floutées",
  keywords: [
    "rattraper plan vidéo ia",
    "montage vidéo ia",
    "sauver prise ia",
    "dérive temporelle vidéo ia",
    "étalonnage vidéo ia",
  ],
  relatedSlugs: ["monter-video-ia-capcut-davinci", "raccord-continuite-plans-ia", "personnage-coherent-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Dès qu'un plan vidéo IA bouge bizarrement à la fin, le réflexe coûteux est de cliquer sur « Régénérer ».** Pourtant, une bonne moitié des plans jugés ratés contiennent déjà exactement ce qu'il faut pour tenir la scène si tu les traites comme un monteur.",
    },
    {
      type: "p",
      text: "Voici sept gestes simples à tenter dans ton logiciel de montage (comme CapCut ou [DaVinci Resolve](" + DAVINCI + ")) avant de brûler dix essais supplémentaires, plus une règle claire pour savoir quand couper les pertes.",
    },
    {
      type: "h2",
      id: "sept-gestes",
      text: "Les sept gestes de sauvetage en post-production",
    },
    {
      type: "h3",
      id: "couper-tot",
      text: "1. Couper six images avant la dérive",
    },
    {
      type: "p",
      text: "Avance image par image. La majorité des déformations arrivent après 1,5 à 2,5 secondes. N'essaie pas d'étirer un fichier de 5 secondes sous prétexte que tu l'as payé. Coupe net six images avant que l'œil ne fonde ou que la veste ne change de forme : un plan plus court donne presque toujours un meilleur rythme.",
    },
    {
      type: "h3",
      id: "recadrer",
      text: "2. Recadrer pour exclure un bord instable",
    },
    {
      type: "p",
      text: "Une main tordue dans un coin bas, un figurant incohérent sur le bord ou un texte faux sur une enseigne disparaissent en dix secondes avec une échelle de 110 à 120 % et un petit décalage d'axe. Vérifie simplement que la perte de netteté ne jure pas avec le plan précédent.",
    },
    {
      type: "h3",
      id: "insert",
      text: "3. Couper dans l'action avec un insert court",
    },
    {
      type: "p",
      text: "Deux plans d'affilée ne raccordent pas sur le regard ou la position du bras ? Glisse un insert de 18 à 24 images (une poignée de porte, un pas sur la pierre, un regard muet) au milieu. Cela règle le faux raccord plus vite que n'importe quelle retouche.",
    },
    {
      type: "h3",
      id: "jcut-lcut",
      text: "4. Faire porter la coupe par le son (J-cut et L-cut)",
    },
    {
      type: "p",
      text: "L'oreille pardonne ce que l'œil repère. Avancer le son du plan suivant d'une demi-seconde (J-cut) ou laisser filer la réverbération du lieu précédent (L-cut) crée une couture naturelle qui efface les fins de plans fragiles.",
    },
    {
      type: "h3",
      id: "vitesse",
      text: "5. Ajuster légèrement la vitesse",
    },
    {
      type: "p",
      text: "Ralentir à 80 % un mouvement calme ou accélérer à 120 % une poussée caméra hésitante corrige souvent une sensation de flottement. Garde ce réglage pour les décors et les gestes larges, pas pour les gros plans parlants.",
    },
    {
      type: "h3",
      id: "unifier",
      text: "6. Aligner les noirs et poser un grain film commun",
    },
    {
      type: "p",
      text: "Un plan qui semble artificiel souffre souvent d'un écart de contraste avec ses voisins. Ramène le plancher des noirs et la température au même niveau, puis pose un grain fin identique sur l'ensemble de la séquence. Pour comparer les réglages entre deux logiciels, lis [monter une vidéo IA sur CapCut et DaVinci Resolve](/blog/monter-video-ia-capcut-davinci).",
    },
    {
      type: "h3",
      id: "hors-champ",
      text: "7. Passer la réplique délicate en hors-champ",
    },
    {
      type: "p",
      text: "Un gros plan avec lipsync approximatif plombe une scène. Coupe sur la nuque, un objet ou le visage de celui qui écoute pendant que la phrase se termine en voix off. Le spectateur complète l'émotion lui-même.",
    },
    {
      type: "h2",
      id: "regle-15-minutes",
      text: "La règle des 15 minutes pour régénérer sans regret",
    },
    {
      type: "p",
      text: "Dès que tu passes plus d'un quart d'heure à rafistoler deux secondes de vidéo, arrête. Repars d'une image clé plus propre (et vérifie tes contraintes de [raccord et continuité des plans IA](/blog/raccord-continuite-plans-ia)), ou change simplement la façon de raconter l'action. Un film terminé bat toujours une scène bloquée sur une prise impossible.",
    },
    {
      type: "p",
      text: "Retrouve tout le workflow de montage, d'étalonnage et de mixage sur le [catalogue des formations Studio Frank Houbre](" + CATALOGUE + ").",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Monter et finir tes films IA proprement",
      text: "Apprends la méthode de découpage, raccord, étalonnage et finition sonore pour transformer tes générations en séquences crédibles.",
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-19 -->
