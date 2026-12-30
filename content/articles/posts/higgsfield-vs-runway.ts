import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-28";
const HF_AFF = "https://higgsfield.ai/?fpr=frank70";
const HF_PRICING = "https://higgsfield.ai/pricing";
const HF_STUDIO = "https://higgsfield.ai/cinema-studio";
const RUNWAY_HOME = "https://runwayml.com/";
const RUNWAY_PRICING = "https://runway.com/pricing";

export const higgsfieldVsRunway: Article = {
  title: "Higgsfield vs Runway : quel studio vidéo IA choisir ?",
  slug: "higgsfield-vs-runway",
  description:
    "Higgsfield ou Runway au 28 décembre 2026 : prix réels (12 $ annuel vs 19 € HT), Gen-4.5, Seedance 2.6, Aleph 2.0, rollover Max et mon verdict clair.",
  excerpt:
    "Runway reste une référence pour les agences et le contrôle créatif natif (Gen-4.5, Aleph 2.0, rollover sur Max). Higgsfield riposte avec Cinema Studio 4.0, un gros levier promo annuel et le coût exact par plan. Voilà les vrais chiffres.",
  category: "ia-video",
  tags: [
    "higgsfield",
    "runway",
    "comparatif",
    "video ia",
    "gen-4.5",
    "aleph 2.0",
  ],
  date: "2027-02-10",
  updatedAt: CAPTURE,
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/higgsfield-vs-runway.webp",
  imageAlt:
    "Captures officielles des pages d'accueil de Higgsfield et de Runway côte à côte, relevées fin décembre 2026",
  keywords: [
    "higgsfield vs runway",
    "runway vs higgsfield",
    "higgsfield ou runway",
    "runway prix 2026",
    "comparatif studio video ia",
  ],
  relatedSlugs: [
    "runway-guide-video-ia",
    "runway-seedance-2-fast-aleph-2",
    "kling-vs-runway-comparatif",
    "higgsfield-vs-pika",
  ],
  affiliate: true,
  faq: [
    {
      question: "Higgsfield ou Runway : lequel choisir pour débuter en vidéo IA ?",
      answer:
        "Runway permet de tester gratuitement sans carte avec 125 crédits uniques (de quoi sortir 2 plans Gen-4.5 de 5 secondes pour comprendre la plateforme). Pour un abonnement mensuel régulier sans engagement annuel, Runway Standard (15 $/mois, 12 $ en annuel) reste très propre. Higgsfield prend l'avantage si tu veux piloter des scènes multi-références dans Cinema Studio 4.0 et profiter des remises annuelles de fin d'année.",
    },
    {
      question: "Combien coûte Runway au 28 décembre 2026 ?",
      answer:
        "Sur runway.com/pricing (USD, onglet Individual) : Free 0 $ (125 crédits uniques), Standard 12 $/mois en annuel (15 $ mensuel, 625 cr/mois), Pro 28 $/mois en annuel (35 $ mensuel, 2 250 cr/mois) et Max 76 $/mois en annuel (95 $ mensuel, 9 500 cr/mois, avec report des crédits sur 1 mois).",
    },
    {
      question: "Combien coûtent les modèles vidéo et audio sur Runway ?",
      answer:
        "Selon les tarifs en crédits relevés le 28 décembre 2026 : Gen-4.5 consomme 60 crédits pour 5 s, Seedance 2.6 coûte 128 crédits pour 4 s, Kling 4.5 Preview demande 123 crédits pour 5 s et Aleph 2.0 consomme 140 crédits pour 5 s. Pour l'image et l'audio : Nano Banana 3 à 6 cr/image, Eleven v4 à 1 cr pour 200 caractères et Eleven Music v2.5 à 20 cr/minute.",
    },
    {
      question: "Les crédits non utilisés sont-ils conservés chez Runway et Higgsfield ?",
      answer:
        "Chez Runway, seul le palier Max (76 $/mois annuel, 95 $ mensuel) propose un report des crédits sur 1 mois (« Credits roll over 1 mo. »). Sur Standard et Pro, ainsi que sur l'ensemble des abonnements mensuels Higgsfield, les crédits non consommés sont perdus à chaque cycle de facturation.",
    },
    {
      question: "Peut-on utiliser les offres illimitées de Higgsfield via MCP ou API ?",
      answer:
        "Non. La mention légale de Higgsfield précise que les générations illimitées et offertes (par exemple les 7 jours Unlimited sur Plus et Ultra) ne fonctionnent que directement sur higgsfield.ai. Elles sont exclues du MCP, du CLI, de Canvas et de Supercomputer.",
    },
    {
      question: "Lequel est le plus rentable pour un freelance qui produit des clips clients chaque semaine ?",
      answer:
        "Tout dépend de ton moteur préféré. Pour un gros volume de Gen-4.5, d'Aleph 2.0 ou de Seedance 2.6 avec souplesse de facturation, Runway Pro (28 $/mois annuel, 2 250 cr) ou Max (76 $/mois annuel, 9 500 cr avec rollover 1 mois) donnent un coût au crédit très bas (0,008 $ à 0,0124 $/cr). Pour produire des séries Happy Wan ou Seedance 2.6 avec Cinema Studio 4.0, Higgsfield Plus (30 € HT/mois annuel promo, 59 € HT au renouvellement) tient une excellente cadence.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Si tu veux **un studio vidéo éprouvé par les agences, un tarif mensuel raisonnable et les modèles maison Gen-4.5 et Aleph 2.0** (plus un report de crédits sur 1 mois dès Max), prends **Runway**. Si tu cherches **une régie de réalisation avec Cinema Studio 4.0, jusqu'à 50 références par plan et de gros volumes promo sur Happy Wan et Seedance 2.6**, prends **[Higgsfield](https://higgsfield.ai/?fpr=frank70)** (lien affilié).",
    },
    {
      type: "p",
      text: "J'ai relevé les deux grilles tarifaires le **28 décembre 2026**, sans compte connecté ni génération lancée. Ce duel mérite qu'on pose la calculatrice sur la table : un crédit Runway et un crédit Higgsfield n'ont rien à voir, et le vrai arbitrage se joue sur le **prix réel par plan utilisable**.",
    },
    { type: "h2", id: "verdict", text: "Higgsfield vs Runway : mon verdict rapide" },
    {
      type: "verdict",
      title: "Mon verdict au 28 décembre 2026",
      pourQui:
        "Les vidéastes, réalisateurs IA, freelances et petites agences qui hésitent entre la plateforme historique multi-modèles (Runway) et l'agrégateur cinéma/publicité orienté production rapide (Higgsfield).",
      forts: [
        "Runway : 125 crédits gratuits uniques pour tester sans carte, et grille claire dès 12 $/mois en annuel (15 $ mensuel)",
        "Runway : modèles propriétaires solides (Gen-4.5 à 60 cr/5 s, Aleph 2.0 à 140 cr/5 s) + audio natif Eleven v4 et Eleven Music v2.5 intégrés",
        "Runway : coût au crédit très compétitif sur Pro (28 $/mois annuel) et Max (76 $/mois annuel, avec rollover 1 mois unique dans ce duel)",
        "Higgsfield : Cinema Studio 4.0 (jusqu'à 50 références, caméra, lumière, palette couleur, son intégré) et catalogue orienté pub/anime",
        "Higgsfield : prix affichés en euros HT depuis la France et gros volumes promo en annuel (240 vidéos Happy Wan sur Plus, 600 sur Ultra)",
      ],
      faibles: [
        "Runway : prix en dollars sans précision de TVA locale, et Seedance 2.6 gourmand en crédits sur les petits paliers (4 clips de 4 s sur Standard)",
        "Runway : aucun report de crédits sur Standard et Pro",
        "Higgsfield : renouvellements mensuels élevés hors promo (59 € HT sur Plus, 129 € HT sur Ultra) et aucun report de crédits mensuels",
        "Higgsfield : générations Unlimited exclues du MCP, du CLI, de Canvas et de Supercomputer",
      ],
      verdict:
        "Pour un budget maîtrisé tout au long de l'année sans dépendre des promotions temporaires, Runway Pro ou Max est très difficile à battre grâce au coût unitaire de Gen-4.5 et au rollover sur Max. Pour diriger des plans multi-références avec une vraie ergonomie de plateau et des séries Happy Wan rapides, Higgsfield Plus en promo annuelle reste redoutable.",
      lien: { label: "Découvrir Higgsfield (lien affilié)", href: HF_AFF, sponsored: true },
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-schema-1.webp",
      alt: "Schéma : Combien coûte chaque modèle dans Runway (déc. 2026). Unités officielles (Standard : 625 cr/m, Pro : 2 250 cr/m, Max : 9 500 cr/m avec report 1 mois).",
      caption: "Combien coûte chaque modèle dans Runway (déc. 2026). Schéma AI Studios.",
      source: "https://runway.com/pricing",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 1004,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-runway-accueil.webp",
      alt: "Page d'accueil officielle de Runway capturée le 28 décembre 2026 présentant Gen-4.5 et la suite créative",
      caption: "Page d'accueil officielle de Runway (28 décembre 2026).",
      source: "https://runwayml.com",
      capturedAt: "2026-12-28",
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-higgsfield-studio.webp",
      alt: "Interface Higgsfield Cinema Studio 4.0 avec réglages optiques, lumière et coût en crédits",
      caption: "Higgsfield Cinema Studio 4.0 (22 décembre 2026).",
      source: "https://higgsfield.ai/cinema-studio",
      capturedAt: "2026-12-22",
      width: 1440,
      height: 900,
    },
    { type: "h2", id: "tarifs", text: "Prix et crédits relevés le 28 décembre 2026" },
    {
      type: "p",
      text: "Sur les deux captures ci-dessous, regarde d'abord **le mode de facturation**. Runway et Higgsfield affichent par défaut leur bascule annuelle (-20 % chez Runway, jusqu'à -69 % en New Year Sale chez Higgsfield). Pense toujours à regarder le **prix mensuel hors promo** avant de t'engager pour douze mois.",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-runway-tarifs.webp",
      alt: "Page tarifs officielle de Runway le 28 décembre 2026 en onglet Individual et facturation annuelle moins 20 pour cent : Free 0 dollar (125 crédits), Standard 12 dollars au lieu de 15 (625 crédits par mois), Pro 28 dollars au lieu de 35 (2 250 crédits par mois), Max 76 dollars au lieu de 95 (9 500 crédits par mois avec badge Credits roll over 1 mo.)",
      caption: "La grille annuelle de Runway le 28 décembre 2026 (USD, -20 % vs mensuel). Seul le palier Max inclut le report des crédits sur un mois.",
      source: RUNWAY_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-higgsfield-tarifs.webp",
      alt: "Page tarifs officielle de Higgsfield en affichage Europe HT le 28 décembre 2026 : bannière New Year Sale jusqu'à moins 69 pour cent, Starter 19 euros par mois (270 crédits), Plus 30 euros au lieu de 59 (1 200 crédits, 34 Seedance 2.6, 240 Happy Wan) et Ultra 45 euros au lieu de 129 (3 000 crédits, 86 Seedance 2.6, 600 Happy Wan) en facturation annuelle",
      caption: "La grille annuelle de Higgsfield (Europe HT) le 28 décembre 2026 pendant le New Year Sale. Vérifie toujours les tarifs de renouvellement affichés en barré.",
      source: HF_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "comparison",
      caption: "Higgsfield vs Runway : offres individuelles vérifiées le 28 décembre 2026",
      headers: ["Critère", "Higgsfield (Europe HT)", "Runway (USD)"],
      rows: [
        [
          "Offre gratuite",
          "Accès limité sans usage commercial ni pack mensuel pro",
          "Free 0 $ : 125 crédits uniques (sans renouvellement)",
        ],
        [
          "Entrée payante",
          "Starter 19 € HT/mois annuel (270 cr/mois, commercial inclus)",
          "Standard 12 $/mois annuel (15 $ mensuel, 625 cr/mois)",
        ],
        [
          "Palier intermédiaire",
          "Plus 30 € HT/mois annuel promo -50 % (59 € HT plein tarif, 1 200 cr)",
          "Pro 28 $/mois annuel (35 $ mensuel, 2 250 cr/mois)",
        ],
        [
          "Palier intensif",
          "Ultra 45 € HT/mois annuel promo -65 % (129 € HT plein tarif, 3 000 cr)",
          "Max 76 $/mois annuel (95 $ mensuel, 9 500 cr/mois)",
        ],
        [
          "Report des crédits",
          "Non (remise à zéro à chaque cycle)",
          "Oui sur Max uniquement (report sur 1 mois)",
        ],
        [
          "Volume vidéo annoncé",
          "Starter : 36 Seedance 2.6 Flash ou 54 Happy Wan ; Plus : 34 Seedance 2.6 ou 240 Happy Wan ; Ultra : 86 Seedance 2.6 ou 600 Happy Wan",
          "Pro (2 250 cr) : 37 Gen-4.5 (5 s), 17 Seedance 2.6 (4 s), 18 Kling 4.5 Preview (5 s) ou 16 Aleph 2.0 (5 s)",
        ],
        [
          "Image & audio intégrés",
          "Nano Banana 3 (540 / 2 400 / 6 000 images selon palier), son intégré dans Cinema Studio 4.0",
          "Nano Banana 3 (6 cr/img), Eleven v4 (1 cr/200 car.), Eleven Music v2.5 (20 cr/min)",
        ],
        [
          "Promos / remarques",
          "New Year Sale jusqu'à -69 % (jusqu'au 3 janv.), Seedance 2.5 Unlimited 30 j, Unlimited 7 j hors MCP/CLI",
          "Annuel à -20 % permanent vs mensuel, pas de compte à rebours agressif sur la grille",
        ],
      ],
      source: [
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Runway Pricing", href: RUNWAY_PRICING },
      ],
      verifieLe: CAPTURE,
      note: "Attention aux devises : Higgsfield affiche des euros HT depuis la France, Runway des dollars US sans précision de TVA. Les remises New Year Sale chez Higgsfield expirent le 3 janvier.",
    },
    { type: "h2", id: "calcul-par-plan", text: "Le vrai calcul : combien coûte un plan vidéo ?" },
    {
      type: "p",
      text: "Ne te laisse jamais guider uniquement par le nombre brut de crédits. Chez **Runway**, j'ai relevé le barème exact au 28 décembre 2026 : **Gen-4.5** coûte 60 crédits pour 5 s, **Seedance 2.6** coûte 128 crédits pour 4 s, **Kling 4.5 Preview** coûte 123 crédits pour 5 s et **Aleph 2.0** coûte 140 crédits pour 5 s. Pour l'habillage autour de la vidéo, **Nano Banana 3** revient à 6 crédits par image, **Eleven v4** à 1 crédit pour 200 caractères et **Eleven Music v2.5** à 20 crédits par minute.",
    },
    {
      type: "table",
      caption: "Capacité mensuelle et coût estimé d'un clip sur Runway (facturation annuelle USD)",
      headers: ["Palier Runway", "Coût/crédit (annuel)", "Gen-4.5 (5 s, 60 cr)", "Seedance 2.6 (4 s, 128 cr)", "Aleph 2.0 (5 s, 140 cr)", "Nano Banana 3 (6 cr)"],
      rows: [
        ["Standard (12 $/mois, 625 cr)", "0,0192 $", "10 clips (~1,15 $/clip)", "4 clips (~2,46 $/clip)", "4 clips (~2,69 $/clip)", "104 images (~0,12 $)"],
        ["Pro (28 $/mois, 2 250 cr)", "0,0124 $", "37 clips (~0,75 $/clip)", "17 clips (~1,59 $/clip)", "16 clips (~1,74 $/clip)", "375 images (~0,07 $)"],
        ["Max (76 $/mois, 9 500 cr)", "0,0080 $", "158 clips (~0,48 $/clip)", "74 clips (~1,02 $/clip)", "67 clips (~1,12 $/clip)", "1 583 images (~0,05 $)"],
      ],
      source: { label: "Runway Pricing", href: RUNWAY_PRICING },
      verifieLe: CAPTURE,
    },
    {
      type: "p",
      text: "Regarde la différence entre **Standard** et **Max** chez Runway : tu passes de **1,15 $ à 0,48 $** le plan Gen-4.5 de 5 secondes, et de **2,46 $ à 1,02 $** le plan Seedance 2.6 de 4 secondes, tout en gagnant le report de crédits sur 1 mois. Si tu fais 30 à 40 prises ratées dans un mois (ce qui arrive vite sur un court-métrage), le palier Standard s'évapore en une soirée.",
    },
    {
      type: "p",
      text: "En face, chez **Higgsfield**, l'offre **Plus en promo annuelle (30 € HT/mois, 1 200 crédits)** met le crédit à **0,025 € HT** (0,049 € HT au renouvellement mensuel de 59 € HT). Avec la promo sur Happy Wan et Seedance 2.6, ça donne 34 vidéos Seedance 2.6 (~0,88 € HT le clip en annuel promo) ou 240 vidéos Happy Wan (~0,13 € HT). Mais hors promo, si tu ne paies qu'un mois sans engagement à 59 € HT, Runway Pro (35 $ mensuel, sans promo requise) est nettement plus doux pour tester sur un vrai projet.",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-schema-2.webp",
      alt: "Schéma : Higgsfield vs Runway vs ScreenWeaver. Trois outils sérieux qui ne répondent pas à la même étape de création.",
      caption: "Higgsfield vs Runway vs ScreenWeaver. Schéma AI Studios.",
      source: "https://runway.com/pricing",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 904,
    },
    { type: "h2", id: "workflow-et-studio", text: "Cinema Studio 4.0 face à l'écosystème Runway" },
    {
      type: "p",
      text: "**Runway** joue la carte de la plateforme mature et fiable (« trusted by 60M+ creators and leading enterprises » : NVIDIA, Adobe, Lionsgate, Amazon MGM Studios, Microsoft). Son point fort, c'est d'avoir à la fois ses propres modèles vidéo (**Gen-4.5** et **Aleph 2.0**) et des modèles partenaires très demandés (**Seedance 2.6**, **Kling 4.5 Preview**, **Nano Banana 3**), avec la voix et la musique directement facturées sur le même solde de crédits. Pour approfondir son écosystème, jette un œil à notre [guide complet Runway](/blog/runway-guide-video-ia) et à notre focus sur [Seedance 2 Fast et Aleph 2 sur Runway](/blog/runway-seedance-2-fast-aleph-2).",
    },
    {
      type: "p",
      text: "**Higgsfield** mise davantage sur la **mise en scène prête à l'emploi**. Dans **Cinema Studio 4.0**, tu charges jusqu'à 50 références (`@personnage`, `@lieu`), tu règles la caméra, le setup film, la lumière et la palette couleur, puis le bouton affiche le prix exact avant le clic (par exemple 80 crédits pour 5 s en 1080p 16:9). Ajoute à ça **Anime Studio**, les **Apps** en un clic (changement d'angle, pub produit, rééclairage) et le MCP pour Claude : c'est pensé pour accélérer la production de séries, de pubs courtes et de reels.",
    },
    {
      type: "p",
      text: "Si tu hésites encore avec les autres poids lourds du moment, parcours aussi [Higgsfield vs Pika](/blog/higgsfield-vs-pika) et [Kling vs Runway](/blog/kling-vs-runway-comparatif) pour situer ton besoin exact.",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-runway-schema-3.webp",
      alt: "Guide de zones sûres pour cadrer une scène en 2.39:1, 16:9 et 9:16 sans régénérer",
      caption: "Cadrage multi-formats 2.39:1, 16:9 et 9:16. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 924,
    },
    { type: "h2", id: "qui-choisir", text: "Lequel choisir selon ton profil ?" },
    {
      type: "ul",
      items: [
        "**Tu débutes avec zéro budget :** Runway Free (125 crédits uniques) te permet de voir concrètement comment réagit Gen-4.5 avant de payer.",
        "**Tu veux un abonnement stable toute l'année, sans dépendre des promos :** Runway Pro (28 $/mois annuel, 35 $ mensuel) offre le meilleur équilibre entre Gen-4.5, Seedance 2.6, Aleph 2.0, Nano Banana 3 et Eleven v4.",
        "**Tu as un pic de production irrégulier (un mois chargé, un mois calme) :** Runway Max (95 $ mensuel ou 76 $ annuel) grâce à son report des crédits sur 1 mois.",
        "**Tu crées des pubs, des reels ou des scènes multi-références avec Happy Wan et Cinema Studio 4.0 :** Higgsfield Plus (30 € HT/mois annuel en promo, 59 € HT plein tarif) est très efficace si tu tournes en continu.",
      ],
    },
    {
      type: "p",
      text: "Dernier point qui sauve des centaines d'euros de crédits : **aucun des deux outils ne remplace ton scénario ni ton découpage technique.** Avant de lancer une salve de clips à 1 € ou 2 € pièce, verrouille tes scènes et tes personnages. Avec [ScreenWeaver](https://www.screenweaver.ai/fr), que j'ai cofondé, l'écriture de scénario est gratuite (export PDF et `.fdx`) et tu peux même connecter ton compte Higgsfield sur les forfaits Auteur (39,99 $/mois, 6 000 crédits) et Studio (149,99 $/mois, 25 000 crédits) pour utiliser tes crédits Higgsfield directement dans tes nœuds vidéo (10 crédits ScreenWeaver par run, hors offres illimitées).",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "script",
      title: "Verrouille ton scénario avant de lancer tes rendus",
      text: "Écris et découpe ton film gratuitement dans ScreenWeaver, prépare tes personnages et garde la maîtrise sur chaque plan avant de consommer tes crédits Runway ou Higgsfield.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Relevé réalisé le 28 décembre 2026 sans compte connecté ni achat (cookies non essentiels refusés) sur runwayml.com, runway.com/pricing, higgsfield.ai/pricing (affichage Europe HT) et higgsfield.ai/cinema-studio.",
        "Transparence : cet article contient des liens affiliés vers Higgsfield (sans surcoût pour toi) et aucun lien affilié vers Runway. Je suis cofondateur de ScreenWeaver, mentionné en toute transparence comme outil de pré-production complémentaire. blog.ai-studios.fr est notre référence francophone de formation IA créative.",
      ],
      teste: [
        "Grilles tarifaires officielles USD (Runway) et EUR HT (Higgsfield) relevées le 28 décembre 2026",
        "Coûts unitaires en crédits sur Runway (Gen-4.5, Seedance 2.6, Kling 4.5 Preview, Aleph 2.0, Nano Banana 3, Eleven v4, Eleven Music v2.5) et calculs de coût par plan",
        "Règles de report des crédits (rollover Max sur Runway) et restrictions MCP/CLI des offres Unlimited chez Higgsfield",
      ],
      nonTeste: [
        "Comparatif visuel en double aveugle sur le même prompt entre Gen-4.5, Aleph 2.0 et Seedance 2.6",
        "Temps de file d'attente réels aux heures de pointe sur chaque plateforme",
        "Facturation finale TVA comprise selon le pays de l'acheteur",
      ],
      sources: [
        { label: "Runway Accueil", href: RUNWAY_HOME },
        { label: "Runway Pricing", href: RUNWAY_PRICING },
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Higgsfield Cinema Studio", href: HF_STUDIO },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2027-02-10 -->
