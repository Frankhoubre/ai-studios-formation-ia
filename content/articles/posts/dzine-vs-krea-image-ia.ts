import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-28";
const KREA_HOME_CAPTURE = "2026-12-22";
const DZINE_AFF = "https://www.dzine.ai/?via=frank-houbre";
const DZINE_HOME = "https://www.dzine.ai/";
const DZINE_PRICING = "https://www.dzine.ai/pricing";
const KREA_HOME = "https://www.krea.ai/";
const KREA_PRICING = "https://www.krea.ai/pricing";

export const dzineVsKreaImageIa: Article = {
  title: "Dzine vs Krea : quel studio image IA choisir ?",
  slug: "dzine-vs-krea-image-ia",
  description:
    "Dzine ou Krea fin décembre 2026 : tarifs réels (8,99 $ vs 5 $ annuel), modèles illimités, Chain of Title, Krea Nodes, upscale 22K et mon verdict clair.",
  excerpt:
    "Dzine mise sur un canvas de production avec Chain of Title et vérification copyright. Krea garde le gratuit quotidien, le temps réel, les Nodes et l'upscale 22K. Voilà les vrais chiffres pour trancher.",
  category: "ia-image",
  tags: [
    "dzine",
    "krea",
    "comparatif",
    "image ia",
    "creative canvas",
    "krea nodes",
  ],
  date: "2027-01-20",
  updatedAt: CAPTURE,
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/dzine-vs-krea-image-ia.webp",
  imageAlt:
    "Captures officielles de Dzine et de Krea AI côte à côte, relevées fin décembre 2026",
  keywords: [
    "dzine vs krea",
    "krea vs dzine",
    "dzine ou krea",
    "dzine prix",
    "comparatif studio image ia",
  ],
  relatedSlugs: [
    "krea-ai-avis",
    "higgsfield-vs-krea",
    "meilleures-plateformes-ia-tout-en-un",
  ],
  affiliate: true,
  faq: [
    {
      question: "Dzine ou Krea : lequel choisir pour débuter gratuitement ?",
      answer:
        "Krea garde l'avantage pour apprendre sans sortir ta carte : son offre Free accorde 100 unités par jour, ce qui suffit pour tester la lumière, le cadrage et le rendu temps réel. Chez Dzine, le bouton d'essai permet de découvrir le canvas, mais la grille tarifaire démarre vraiment à 8,99 $/mois sur Basic avec l'usage commercial inclus.",
    },
    {
      question: "Combien coûtent Dzine et Krea d'après les relevés du 28 décembre 2026 ?",
      answer:
        "En mensuel USD sur dzine.ai/pricing (annuel jusqu'à -22 %) : Basic 8,99 $/mois (1 000 crédits), Plus 24,99 $/mois (4 000 crédits), Pro 59,99 $/mois (12 000 crédits) et Max 149,99 $/mois (34 000 crédits). Chez Krea (krea.ai/pricing, annuel promo) : Basic 5 $/mois (9 $ mensuel, 5 000 unités), Pro 21 $/mois (42 $ barré, 20 000 unités) et Max 42 $/mois (140 $ barré, 60 000 unités).",
    },
    {
      question: "Qu'apportent Chain of Title et le Copyright AI check sur Dzine ?",
      answer:
        "Sur le Creative Canvas de Dzine, Chain of Title trace l'historique de production d'un visuel (références, prompts, modèles, retouches, validations et auteurs). Le module Copyright AI check signale des risques visuels ou de marques avant la livraison client. C'est utile en agence ou en studio, même si ça ne remplace jamais un avis juridique.",
    },
    {
      question: "Quels modèles sont proposés en illimité chez Dzine et Krea ?",
      answer:
        "Au 28 décembre 2026, Dzine inclut Flux.3 Klein 1K et Qwen Image 2.1 1K en 365 illimité sur Plus, et passe ces deux modèles en 2K illimité sur Pro (avec Daily Free GPT Image 2.5 sur Pro et Max, et MiniMax H3 768p gratuit 7 jours sur Max). Chez Krea, la promo de fin décembre propose 7 jours Unlimited sur Nano Banana 3 et Kling Image 4.0 dès Pro.",
    },
    {
      question: "Quel outil gère le mieux la cohérence visuelle et l'agrandissement d'image ?",
      answer:
        "Krea a l'avantage sur la technique pure de l'image fixe : Krea 3, rendu temps réel, Krea Nodes, entraînement LoRA et upscale jusqu'à 22K. Dzine se démarque plutôt pour structurer un livrable client d'un bout à l'autre avec jusqu'à 10 personnages privés dès Basic, un espace canvas collaboratif et la traçabilité Chain of Title.",
    },
    {
      question: "Peut-on utiliser les visuels générés pour des clients ?",
      answer:
        "Oui sur les offres payantes. Dzine inclut l'usage commercial dès Basic (8,99 $/mois, 10 personnages privés, 10 Go de stockage). Chez Krea, les offres payantes ouvrent également le cadre professionnel et la page tarifs renvoie vers une section dédiée au licensing des modèles. Vérifie toujours la licence propre de chaque modèle tiers avant une campagne diffusée.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Si tu cherches **un canvas de production pensé pour livrer des clients proprement** (modèles illimités sur 365 jours, personnages privés, traçabilité Chain of Title et vérification copyright), prends **[Dzine](https://www.dzine.ai/?via=frank-houbre)** (lien affilié). Si tu veux **apprendre l'image fixe gratuitement tous les jours et pousser le contrôle créatif** (Krea 3, temps réel, Nodes, LoRA, upscale 22K), prends **Krea**.",
    },
    {
      type: "p",
      text: "J'ai relevé les pages tarifaires des deux plateformes le **28 décembre 2026** (ainsi que l'accueil de Krea le 22 décembre 2026), sans compte connecté et sans accepter les cookies publicitaires. Et tu vas vite le voir : derrière des prix d'appel tous les deux sous les 10 $, ils ne répondent pas du tout au même quotidien de créateur.",
    },
    { type: "h2", id: "verdict", text: "Dzine vs Krea : mon verdict rapide" },
    {
      type: "verdict",
      title: "Mon verdict au 28 décembre 2026",
      pourQui:
        "Les graphistes, freelances et petites équipes qui arbitrent entre un canvas de production orienté livraison client (Dzine) et un laboratoire image, nodes et upscale (Krea).",
      forts: [
        "Dzine : usage commercial inclus dès Basic (8,99 $/mois), avec 10 personnages privés et 10 Go de stockage",
        "Dzine : modèles 365 illimités (Flux.3 Klein et Qwen Image 2.1 en 1K sur Plus, en 2K sur Pro) et remise de 10 % sur les recharges dès Pro",
        "Dzine : Creative Canvas avec Chain of Title et alerte Copyright AI pour sécuriser les livrables d'équipe",
        "Krea : 100 unités gratuites par jour sans carte, temps réel, Krea 3, Krea Nodes, LoRA et upscale jusqu'à 22K",
        "Krea : gros levier en tarif promo annuel (Pro à 21 $/mois, Max à 42 $/mois) avec bonus Kling 4.5 Preview et Seedance 2.6",
      ],
      faibles: [
        "Dzine : pas d'offre gratuite quotidienne équivalente aux 100 unités de Krea, et aucune recharge disponible sur Basic",
        "Dzine : prix affichés en dollars sans précision de TVA locale, palier Max élevé (149,99 $/mois)",
        "Krea : les remises massives (-40 % à -70 %) reposent sur un engagement annuel et des promos de fin d'année avec compte à rebours",
      ],
      verdict:
        "Pour progresser sans budget de départ et maîtriser la retouche, les nodes et l'upscale 22K, Krea reste imbattable. Pour encadrer une production client régulière avec des visuels illimités sur l'année et un suivi Chain of Title clair, Dzine tient une proposition vraiment solide dès Plus ou Pro.",
      lien: { label: "Tester Dzine (lien affilié)", href: DZINE_AFF, sponsored: true },
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-schema-1.webp",
      alt: "Schéma : Creative Canvas & droits vs Nodes & upscale 22K. Dzine pense en calques et traçabilité client ; Krea excelle en temps réel, LoRA et upscale extrême.",
      caption: "Creative Canvas & droits vs Nodes & upscale 22K. Schéma AI Studios.",
      source: "https://www.dzine.ai/pricing/",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 904,
    },
    { type: "h2", id: "tarifs", text: "Prix et volumes vérifiés le 28 décembre 2026" },
    {
      type: "p",
      text: "Ne compare jamais un **tarif mensuel sans engagement** avec un **tarif promo annuel**. Au 28 décembre 2026, Dzine affiche sa grille par défaut en facturation mensuelle (avec une bascule annuelle qui monte jusqu'à **-22 %**), tandis que Krea met en avant sa bascule annuelle en promotion de fin d'année jusqu'à **-70 %**.",
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-dzine-tarifs.webp",
      alt: "Page tarifs officielle de Dzine le 28 décembre 2026 en facturation mensuelle USD : Basic 8,99 dollars (1 000 crédits), Plus 24,99 dollars (4 000 crédits, Flux.3 Klein 1K et Qwen Image 2.1 365 illimités), Pro 59,99 dollars (12 000 crédits, 2K illimités, 10 pour cent sur les recharges) et Max 149,99 dollars (34 000 crédits, MiniMax H3 768p 7 jours gratuits), avec bascule annuelle jusqu'à moins 22 pour cent",
      caption: "La grille mensuelle de Dzine le 28 décembre 2026 (USD, jusqu'à -22 % en annuel). Les équivalences GPT Image 2.5 et Seedance 2.5 sont directement affichées sous chaque palier.",
      source: DZINE_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-krea-tarifs.webp",
      alt: "Page tarifs officielle de Krea le 28 décembre 2026 en bascule annuelle promo : bannière 70 pour cent off et Unlimited Nano Banana 3 avec compte à rebours, Free 0 dollar (100 unités/jour), Basic 5 dollars au lieu de 9 (5 000 unités), Pro 21 dollars au lieu de 42 (20 000 unités), Max 42 dollars au lieu de 140 (60 000 unités, bas masqué par le bandeau cookies)",
      caption: "La grille annuelle de Krea le 28 décembre 2026, pendant l'offre promotionnelle de fin d'année (-40 % à -70 % selon le palier, bas du bloc Max partiellement recouvert par le bandeau cookies).",
      source: KREA_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "comparison",
      caption: "Dzine vs Krea : offres individuelles vérifiées fin décembre 2026",
      headers: ["Critère", "Dzine (USD, mensuel / annuel)", "Krea (USD, promo annuelle)"],
      rows: [
        [
          "Gratuit",
          "Bouton d'essai pour découvrir le canvas, pas de forfait quotidien équivalent affiché",
          "Free : 100 unités / jour, sans carte bancaire",
        ],
        [
          "Entrée payante",
          "Basic : 8,99 $/mois (1 000 cr, usage commercial, 10 personnages privés, 10 Go, pas de top-up)",
          "Basic : 5 $/mois annuel (-40 %, 9 $ mensuel, 5 000 unités)",
        ],
        [
          "Palier intermédiaire",
          "Plus : 24,99 $/mois (4 000 cr, sans remise top-up)",
          "Pro : 21 $/mois annuel (-50 %, 42 $ barré, 20 000 unités)",
        ],
        [
          "Palier pro / intensif",
          "Pro : 59,99 $/mois (12 000 cr, -10 % top-up) ; Max : 149,99 $/mois (34 000 cr, -10 % top-up)",
          "Max : 42 $/mois annuel (-70 %, 140 $ barré, 60 000 unités)",
        ],
        [
          "Volume image annoncé",
          "Basic ~333 GPT Image 2.5 ; Plus ~1 333 GPT Image 2.5 ; Pro et Max : Daily Free GPT Image 2.5",
          "Basic ~200 Nano Banana 2.1 ; Pro ~803 Nano Banana 2.1 (hors Unlimited promo)",
        ],
        [
          "Volume vidéo annoncé",
          "~5 Seedance 2.5 (Basic), ~22 (Plus), ~68 (Pro), ~194 (Max)",
          "~16 Seedance 2.5 (Basic), ~65 (Pro) ; bonus 5 (Pro) ou 10 (Max) Kling 4.5 Preview et Seedance 2.6",
        ],
        [
          "Modèles illimités / bonus",
          "365 illimités : Flux.3 Klein et Qwen Image 2.1 en 1K (Plus) et 2K (Pro) ; MiniMax H3 768p 7 j gratuits (Max)",
          "7 jours Unlimited Nano Banana 3 et Kling Image 4.0 (Pro et Max, offre promo)",
        ],
        [
          "Remise annuelle",
          "Jusqu'à -22 % avec la facturation annuelle",
          "Bascule Monthly (-25 % promo) ou Yearly (-40 % à -70 % promo)",
        ],
      ],
      source: [
        { label: "Dzine Pricing", href: DZINE_PRICING },
        { label: "Krea Pricing", href: KREA_PRICING },
      ],
      verifieLe: CAPTURE,
      note: "Les deux grilles sont affichées en dollars US sans TVA précisée. Chez Krea, le compte à rebours affiché sur la capture du 28 décembre 2026 indiquait moins de 2 jours restants sur la promo -70 % : vérifie le prix réel avant de t'engager.",
    },
    {
      type: "p",
      text: "Ce qui saute aux yeux, c'est **le type d'illimité** proposé. Chez Krea, les 7 jours Unlimited sur Nano Banana 3 et Kling Image 4.0 sont un super coup d'accélérateur ponctuel quand tu as une grosse semaine de production. Chez Dzine, l'illimité **365 jours** sur Flux.3 Klein et Qwen Image 2.1 (1K sur Plus, 2K sur Pro) s'installe dans la durée : tu peux itérer sur des brouillons de mise en page, des textures ou des tests de cadrage sans regarder ton compteur baisser à chaque clic.",
    },
    {
      type: "p",
      text: "En revanche, si tu ne fais que de la vidéo Seedance 2.5 avec un petit budget, **ne te laisse pas tromper par le prix d'entrée de Basic à 8,99 $ chez Dzine** : 1 000 crédits partent en environ **5 vidéos**. À près de 1,80 $ le clip brut, tu n'as pas le droit à beaucoup d'essais ratés. C'est bien pour de l'image fixe ou du test ponctuel, pas pour monter un court-métrage entier.",
    },
    { type: "h2", id: "interfaces", text: "Creative Canvas de Dzine vs boîte à outils de Krea" },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-dzine-accueil.webp",
      alt: "Page d'accueil officielle de Dzine le 28 décembre 2026 : titre The Creative Canvas For Serious AI Production, sous-titre Not just generation. Production, aperçu du canvas nodal avec Base node Text, Image et Video, barre d'outils latérale et indicateur collaboratif avec avatars",
      caption: "L'accueil de dzine.ai le 28 décembre 2026 assume clairement le positionnement production : un canvas nodal collaboratif qui va au-delà du simple prompt.",
      source: DZINE_HOME,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-krea-accueil.webp",
      alt: "Écran d'accueil de Krea AI capturé le 22 décembre 2026 : menu latéral Home, Image, Video, Enhancer, Ad Studio, Edit, Motion, MCP, bannière Christmas Sale jusqu'à moins 70 pour cent et Unlimited Nano Banana 3, encart Krea + Claude Opus 5.6 et plugins After Effects, Premiere Pro et Blender",
      caption: "L'interface de Krea AI relevée le 22 décembre 2026 : un accès direct par outils (Image, Video, Enhancer, Ad Studio, Edit, Motion), plus les connecteurs MCP et les plugins créatifs.",
      source: KREA_HOME,
      capturedAt: KREA_HOME_CAPTURE,
      width: 1600,
      height: 1000,
    },
    {
      type: "p",
      text: "La différence de philosophie est limpide quand tu regardes les deux accueils. **Dzine** met tout dans un **Creative Canvas** collaboratif (« Not just generation. Production ») : tu relies tes blocs Texte, Image et Vidéo, tu invites une équipe, et la plateforme ajoute deux fonctions précieuses pour les pros qui travaillent avec des annonceurs : **Chain of Title** (qui enregistre les références, prompts, modèles, retouches et validations de chaque étape) et **Copyright AI check** (un signalement automatique des risques visuels ou de marques avant livraison).",
    },
    {
      type: "p",
      text: "Est-ce que ça garantit à 100 % qu'un visuel est sans risque juridique ? Bien entendu que non. Mais quand un client corporate ou une agence te demande comment une campagne a été produite, pouvoir exporter un historique propre change la conversation.",
    },
    {
      type: "p",
      text: "**Krea**, de son côté, brille comme atelier de direction artistique et de retouche : **Krea 3**, rendu temps réel pour ajuster une lumière en direct, **Krea Nodes** pour chaîner tes essais, **entraînement LoRA** pour fixer un style ou un produit, **upscale jusqu'à 22K**, et une intégration poussée avec **MCP** ainsi que des plugins **After Effects, Premiere Pro et Blender**. Si tu veux creuser les limites de Krea sur le gratuit et les offres payantes, relis aussi [mon avis détaillé sur Krea AI](/blog/krea-ai-avis) et le duel [Higgsfield vs Krea](/blog/higgsfield-vs-krea).",
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-schema-2.webp",
      alt: "Schéma : Dzine vs Krea : les vrais paliers d'abonnement. Dzine affiche jusqu'à -22 % en annuel ; Krea affiche des remises annuelles promotionnelles (-40 % à -70 %).",
      caption: "Dzine vs Krea : les vrais paliers d'abonnement. Schéma AI Studios.",
      source: "https://www.dzine.ai/pricing/",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 1004,
    },
    {
      type: "screenshot",
      src: "/images/articles/dzine-vs-krea-image-ia-schema-3.webp",
      alt: "Chaîne image pro associant calques et retouche Dzine avec finition et upscale Krea",
      caption: "Chaîne de direction artistique Dzine et Krea. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 888,
    },
    {
      type: "p",
      text: "Pour maîtriser aussi la retouche par calques et la cohérence des visuels, lis [Nano Banana 3 : guide complet](/blog/nano-banana-3-guide-complet) et [Higgsfield vs FLORA](/blog/higgsfield-vs-flora).",
    },
    { type: "h2", id: "qui-choisir", text: "Quel studio choisir selon ton niveau et ton budget ?" },
    {
      type: "ul",
      items: [
        "**Tu débutes en image IA avec zéro budget :** Krea gratuit (100 unités/jour) sans hésiter. Tu vas apprendre le cadrage, la lumière et l'upscale avant de dépenser un centime.",
        "**Tu es freelance graphique ou photographe IA et tu livres des clients réguliers :** Dzine Plus (24,99 $/mois) ou Pro (59,99 $/mois) te donne les modèles illimités sur 365 jours, les personnages privés et le suivi Chain of Title.",
        "**Tu veux un labo complet de direction artistique (temps réel, Nodes, LoRA, upscale 22K) :** Krea Pro (21 $/mois en annuel promo, 42 $ barré) offre un rapport volume/outils très fort si tu es sûr d'utiliser la plateforme toute l'année.",
        "**Tu hésites encore avec d'autres suites tout-en-un :** parcours aussi mon [comparatif des plateformes IA tout-en-un](/blog/meilleures-plateformes-ia-tout-en-un) avant de choisir.",
      ],
    },
    {
      type: "p",
      text: "Dans tous les cas, **ne confonds pas la quantité de crédits avec la qualité de ton projet.** Avant d'enchaîner 300 images sur Flux.3 Klein ou d'ouvrir un canvas rempli de nodes, pose une intention claire et un découpage. Avec [ScreenWeaver](https://www.screenweaver.ai/fr), que j'ai cofondé, l'éditeur de scénario est gratuit et tu organises tes scènes et ton storyboard avant de produire tes visuels finaux.",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "fr",
      title: "Passe du visuel isolé à une série cohérente",
      text: "Écris ton scénario gratuitement dans ScreenWeaver, prépare tes plans un par un et garde la même direction artistique du début à la fin.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Relevé réalisé sans compte connecté ni achat (cookies non essentiels refusés) le 28 décembre 2026 sur dzine.ai, dzine.ai/pricing et krea.ai/pricing, et le 22 décembre 2026 sur krea.ai.",
        "Transparence : les liens vers Dzine sont des liens affiliés (sans surcoût pour toi). Aucun lien affilié Krea n'est présent dans cet article. Je suis cofondateur de ScreenWeaver.",
      ],
      teste: [
        "Grilles tarifaires officielles USD, remises mensuelles et annuelles, volumes annoncés et bannières promotionnelles visibles fin décembre 2026",
        "Interfaces publiques d'accueil (Creative Canvas de Dzine, boîte à outils, plugins et MCP de Krea)",
      ],
      nonTeste: [
        "Duel visuel à l'aveugle sur un prompt identique entre Krea 3, Flux.3 Klein et Qwen Image 2.1",
        "Export réel d'un rapport Chain of Title et précision du Copyright AI check sur un projet client connecté",
        "Conditions exactes de Fair Usage Policy sur les modèles illimités de Dzine après dépassement de gros volumes",
      ],
      sources: [
        { label: "Dzine Accueil", href: DZINE_HOME },
        { label: "Dzine Pricing", href: DZINE_PRICING },
        { label: "Krea Accueil", href: KREA_HOME },
        { label: "Krea Pricing", href: KREA_PRICING },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2027-01-20 -->
