import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-28";
const HF_AFF = "https://higgsfield.ai/?fpr=frank70";
const HF_PRICING = "https://higgsfield.ai/pricing";
const HF_STUDIO = "https://higgsfield.ai/cinema-studio";
const FLORA_AFF = "https://dub.florafauna.ai/frank-houbre";
const FLORA_HOME = "https://flora.ai/";
const FLORA_PRICING = "https://flora.ai/pricing";

export const higgsfieldVsFlora: Article = {
  title: "Higgsfield vs FLORA : studio vidéo ou canvas nodal Ivy ?",
  slug: "higgsfield-vs-flora",
  description:
    "Higgsfield ou FLORA au 28 décembre 2026 : prix (18 $/siège vs 19 € HT), Ivy desktop, Brand OS, Cinema Studio 4.0, API/MCP et verdict clair.",
  excerpt:
    "FLORA joue la carte du canvas infini connecté à Figma, Photoshop, Blender et Adobe grâce à son assistant desktop Ivy. Higgsfield reste centré sur la génération vidéo cinéma et les pubs rapides. Voilà comment trancher sans payer deux fois.",
  category: "workflow-creatif",
  tags: [
    "higgsfield",
    "flora",
    "comparatif",
    "canvas nodal",
    "ivy",
    "workflow ia",
  ],
  date: "2027-02-24",
  updatedAt: CAPTURE,
  readingTime: 9,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/higgsfield-vs-flora.webp",
  imageAlt:
    "Captures officielles de Higgsfield et de la page d'accueil de FLORA avec Ivy côte à côte, prises fin décembre 2026",
  keywords: [
    "higgsfield vs flora",
    "flora vs higgsfield",
    "flora ai prix",
    "flora ai avis",
    "canvas nodal ia comparatif",
  ],
  relatedSlugs: [
    "dzine-vs-krea-image-ia",
    "higgsfield-vs-krea",
    "higgsfield-vs-runway",
    "meilleures-plateformes-ia-tout-en-un",
  ],
  affiliate: true,
  faq: [
    {
      question: "Higgsfield ou FLORA : quelle est la différence fondamentale ?",
      answer:
        "Higgsfield est un studio orienté vidéo et publicité (Cinema Studio 4.0, Anime Studio, Apps en un clic, coûts affichés par plan). FLORA est un canvas nodal infini doublé d'Ivy, une application desktop Mac qui dialogue directement avec tes logiciels créatifs (Figma, Photoshop, Blender, Illustrator, Premiere Pro, After Effects, Notion) et un Brand OS en bêta.",
    },
    {
      question: "Combien coûte FLORA au 28 décembre 2026 ?",
      answer:
        "En mensuel USD sur flora.ai/pricing : Free 0 $ (3 projets actifs, jusqu'à 17 générations gratuites, texte et image uniquement, 2 Go), Starter 18 $/siège/mois (pool partagé de 18 $/siège, vidéo incluse, API/MCP, 25 Go), Pro 50 $/siège/mois (assets partagés, plafonds par membre, analytics, 100 Go), Max 200 $/siège/mois (3 voix ElevenLabs personnalisées par org, 500 Go) et Enterprise sur devis. Remises : -10 % en trimestriel et -20 % en annuel.",
    },
    {
      question: "Le plan gratuit de FLORA permet-il de générer de la vidéo ?",
      answer:
        "Non. Sur la page tarifs relevée le 28 décembre 2026, le forfait Free (0 $) inclut le canvas, l'éditeur de calques et les modèles texte et image (jusqu'à 17 générations gratuites, 3 projets actifs). L'accès à tous les modèles, vidéo comprise, démarre à Starter (18 $/siège/mois).",
    },
    {
      question: "Comment fonctionne le pool d'usage partagé sur FLORA ?",
      answer:
        "Chaque siège payant ajoute son budget mensuel dans un pool commun à l'espace de travail (18 $ par siège sur Starter, 50 $ sur Pro, 200 $ sur Max). À partir de Pro, un administrateur peut fixer des plafonds par membre et suivre la consommation via les analytics.",
    },
    {
      question: "Peut-on utiliser l'API et le MCP sur les deux plateformes ?",
      answer:
        "Oui. FLORA ouvre l'API et le MCP dès Starter (18 $/siège/mois) avec son pool en dollars. Higgsfield propose aussi un MCP et un CLI, mais attention : les modèles illimités et offerts de Higgsfield ne fonctionnent que sur higgsfield.ai et sont exclus du MCP, du CLI, de Canvas et de Supercomputer.",
    },
    {
      question: "Faut-il prendre les deux abonnements pour un petit studio créatif ?",
      answer:
        "Seulement si vos métiers sont vraiment séparés : FLORA pour la direction artistique multi-outils (déclinaisons de marque, charte graphique, Photoshop/Figma/Blender), Higgsfield pour la réalisation de clips vidéo multi-références et la production de spots rapides. En solo, choisis celui qui correspond à 80 % de tes livrables mensuels.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Si tu es **directeur artistique, designer ou équipe marque** qui jongle entre Figma, Photoshop, Blender et la suite Adobe, **[FLORA](https://dub.florafauna.ai/frank-houbre)** (lien affilié) va te simplifier la vie grâce à son canvas infini et à son assistant desktop **Ivy**. Si ton métier tourne d'abord autour de la **réalisation vidéo, des plans cinéma et des spots courts**, **[Higgsfield](https://higgsfield.ai/?fpr=frank70)** (lien affilié) reste plus direct et mieux armé.",
    },
    {
      type: "p",
      text: "Cet article contient deux liens affiliés (Higgsfield et FLORA), sans surcoût pour toi. J'ai relevé les deux grilles tarifaires le **28 décembre 2026**, sans compte connecté ni génération payante, pour comparer ce qui compte vraiment : le **modèle économique**, l'**ergonomie d'équipe** et les **cas où l'un écrase l'autre**.",
    },
    { type: "h2", id: "verdict", text: "Higgsfield vs FLORA : mon verdict rapide" },
    {
      type: "verdict",
      title: "Mon verdict au 28 décembre 2026",
      pourQui:
        "Les designers, studios créatifs, agences et réalisateurs IA qui hésitent entre un espace nodal connecté aux logiciels pro (FLORA + Ivy) et un studio vidéo tout-en-un orienté plans cinéma et pubs (Higgsfield).",
      forts: [
        "FLORA : modèle transparent en pool de dollars partagé (18 $ / 50 $ / 200 $ par siège), avec remises -10 % trimestriel et -20 % annuel",
        "FLORA : Ivy (app desktop Mac) travaille entre Figma, Photoshop, Blender, Illustrator, Premiere Pro, After Effects et Notion, avec Brand OS en bêta",
        "FLORA : collaboration temps réel, API et MCP dès Starter (18 $/siège/mois), plafonds par membre et analytics dès Pro",
        "Higgsfield : Cinema Studio 4.0 (50 références, réglages caméra/lumière/palette), Anime Studio, Apps en un clic et coûts explicites par plan",
        "Higgsfield : tarifs affichés en euros HT depuis la France et gros volumes promo en annuel (Happy Wan, Seedance 2.6)",
      ],
      faibles: [
        "FLORA : aucune génération vidéo sur le plan gratuit (limité à 3 projets actifs et ~17 générations texte/image)",
        "FLORA : prix affichés en dollars sans précision de TVA, et Ivy mis en avant sur Mac",
        "Higgsfield : renouvellements mensuels élevés hors promo (59 € HT Plus, 129 € HT Ultra) et offres Unlimited exclues du MCP/CLI",
      ],
      verdict:
        "FLORA brille dès que ton quotidien implique des chartes de marque, des déclinaisons multi-formats et des allers-retours dans Adobe, Figma ou Blender. Higgsfield garde l'avantage pour un créateur vidéo qui veut générer des séquences cinématiques rapidement dans un seul onglet sans construire son propre graphe nodal.",
      lien: { label: "Découvrir FLORA (lien affilié)", href: FLORA_AFF, sponsored: true },
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-schema-1.webp",
      alt: "Schéma : Higgsfield vs FLORA : studio guidé ou canvas nodal ?. Apprends quand utiliser une interface directe et quand passer à un graphe nodal réutilisable.",
      caption: "Higgsfield vs FLORA : studio guidé ou canvas nodal ?. Schéma AI Studios.",
      source: "https://flora.ai/pricing",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 904,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-flora-accueil.webp",
      alt: "Page d'accueil officielle de FLORA capturée le 28 décembre 2026 présentant le canvas créatif et l'app Ivy",
      caption: "Page d'accueil officielle de FLORA (28 décembre 2026).",
      source: "https://flora.ai",
      capturedAt: "2026-12-28",
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-higgsfield-studio.webp",
      alt: "Interface Higgsfield Cinema Studio 4.0 avec réglages caméra, lumière et coût exact en crédits",
      caption: "Higgsfield Cinema Studio 4.0 (22 décembre 2026).",
      source: "https://higgsfield.ai/cinema-studio",
      capturedAt: "2026-12-22",
      width: 1440,
      height: 900,
    },
    { type: "h2", id: "tarifs", text: "Prix et pools d'usage relevés le 28 décembre 2026" },
    {
      type: "p",
      text: "La différence de facturation est très intéressante. **Higgsfield** vend des **crédits mensuels remis à zéro** avec des promotions saisonnières massives (-50 % à -69 % en annuel). **FLORA** vend un **pool d'usage en dollars** rattaché à chaque siège : chaque personne que tu ajoutes au workspace verse 18 $, 50 $ ou 200 $ dans le pot commun, sans remise à la tête du client.",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-flora-tarifs.webp",
      alt: "Page tarifs officielle de FLORA le 28 décembre 2026 en facturation mensuelle USD (options trimestriel moins 10 pour cent et annuel moins 20 pour cent) : Free 0 dollar (3 projets actifs, jusqu'à 17 générations texte et image), Starter 18 dollars par siège et par mois (vidéo, collab temps réel, API et MCP), Pro 50 dollars (assets et éléments partagés, plafonds, analytics), Max 200 dollars (3 voix personnalisées par org) et Enterprise sur devis",
      caption: "La grille mensuelle de FLORA le 28 décembre 2026 (USD). Les remises sont fixes et lisibles : -10 % en trimestriel, -20 % en annuel.",
      source: FLORA_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-higgsfield-tarifs.webp",
      alt: "Page tarifs officielle de Higgsfield en affichage Europe HT le 28 décembre 2026 : bannière New Year Sale jusqu'à moins 69 pour cent, Starter 19 euros par mois (270 crédits), Plus 30 euros au lieu de 59 (1 200 crédits) et Ultra 45 euros au lieu de 129 (3 000 crédits) en facturation annuelle",
      caption: "La grille annuelle de Higgsfield (Europe HT) le 28 décembre 2026 pendant le New Year Sale. Hors promo, Plus revient à 59 € HT/mois et Ultra à 129 € HT/mois.",
      source: HF_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "comparison",
      caption: "Higgsfield vs FLORA : grilles et fonctionnalités vérifiées le 28 décembre 2026",
      headers: ["Critère", "Higgsfield (Europe HT)", "FLORA (USD, par siège)"],
      rows: [
        [
          "Philosophie",
          "Studio vidéo + Cinema / Ads / Anime Studio + Apps",
          "Canvas nodal infini + éditeur de calques + app desktop Ivy",
        ],
        [
          "Offre gratuite",
          "Accès limité, sans usage commercial",
          "Free 0 $ : 3 projets actifs, jusqu'à 17 générations (texte/image, 2 Go)",
        ],
        [
          "Entrée payante",
          "Starter 19 € HT/mois annuel (270 cr, commercial inclus)",
          "Starter 18 $/siège/mois (18 $ de pool, vidéo, 25 Go)",
        ],
        [
          "Palier intermédiaire",
          "Plus 30 € HT/mois annuel promo (59 € HT plein tarif, 1 200 cr)",
          "Pro 50 $/siège/mois (50 $ de pool, assets partagés, analytics, 100 Go)",
        ],
        [
          "Palier haut / équipe",
          "Ultra 45 € HT/mois annuel promo (129 € HT plein tarif, 3 000 cr)",
          "Max 200 $/siège/mois (200 $ pool, 3 voix ElevenLabs/org, 500 Go) ; Enterprise sur devis",
        ],
        [
          "Remises engagement",
          "New Year Sale jusqu'à -69 % (jusqu'au 3 janv.)",
          "Trimestriel -10 %, Annuel -20 % (sans compte à rebours)",
        ],
        [
          "Collaboration équipe",
          "Offres Business séparées",
          "Temps réel dès Starter ; éléments partagés et plafonds par membre dès Pro",
        ],
        [
          "API & MCP",
          "Oui (modèles Unlimited exclus)",
          "Oui dès Starter (18 $/siège/mois)",
        ],
        [
          "Intégrations desktop",
          "Web + MCP / CLI",
          "Ivy pour Mac (Figma, Photoshop, Blender, Illustrator, Premiere Pro, After Effects, Notion)",
        ],
      ],
      source: [
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "FLORA Pricing", href: FLORA_PRICING },
      ],
      verifieLe: CAPTURE,
      note: "Attention aux devises : Higgsfield s'affiche en euros HT depuis la France, FLORA en dollars US sans TVA précisée. Sur FLORA, la vidéo n'est disponible qu'à partir de Starter.",
    },
    { type: "h2", id: "ivy-vs-cinema-studio", text: "Ivy et Brand OS face à Cinema Studio 4.0" },
    {
      type: "p",
      text: "Ce qui rend **FLORA** vraiment différent des autres plateformes de 2026, ce n'est pas juste son canvas nodal (sur ce terrain, regarde aussi notre duel [Dzine vs Krea](/blog/dzine-vs-krea-image-ia) et notre tour des [plateformes IA tout-en-un](/blog/meilleures-plateformes-ia-tout-en-un)). C'est **Ivy**, son environnement créatif sur Mac qui traverse tes vrais logiciels de production : **Figma, Photoshop, Blender, Illustrator, Premiere Pro, After Effects et Notion**. Tu déclines une campagne en six formats en restant cohérent avec la charte grâce au **Brand OS** (en bêta), sans copier-coller des fichiers d'un onglet à l'autre.",
    },
    {
      type: "p",
      text: "En face, **Higgsfield** assume de ne pas être un outil de design global. Il est bâti pour **sortir des plans vidéo propres vite** : Cinema Studio 4.0 (jusqu'à 50 références, lumière, caméra, palette couleur, son intégré), Anime Studio, et un mur d'Apps en un clic taillées pour la pub produit et la vidéo courte. Tu veux en savoir plus sur la partie purement vidéo ? Jette un œil à [Higgsfield vs Runway](/blog/higgsfield-vs-runway) et [Higgsfield vs Krea](/blog/higgsfield-vs-krea).",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-schema-2.webp",
      alt: "Schéma : Higgsfield vs FLORA : pour quel profil créatif ?. Ne paie pas un outil nodal d'agence si tu travailles seul sur des clips vidéo courts.",
      caption: "Higgsfield vs FLORA : pour quel profil créatif ?. Schéma AI Studios.",
      source: "https://flora.ai/pricing",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 904,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-flora-schema-3.webp",
      alt: "Graphe créatif combinant FLORA pour la recherche artistique et Higgsfield pour l'animation finale",
      caption: "Relier FLORA et Higgsfield dans un même projet. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 888,
    },
    { type: "h2", id: "qui-choisir", text: "Lequel choisir selon ton métier ?" },
    {
      type: "ul",
      items: [
        "**Équipe de marque, agence pub ou directeur artistique sur Mac :** FLORA Pro (50 $/siège/mois, -20 % en annuel) grâce au pool partagé, aux éléments d'équipe, aux plafonds par membre et à Ivy.",
        "**Designer freelance qui veut tester le canvas sans sortir sa carte :** FLORA Free (0 $, 3 projets actifs, ~17 générations texte/image).",
        "**Créateur vidéo solo, réalisateur de reels ou de spots courts :** Higgsfield Plus (30 € HT/mois en promo annuelle, 59 € HT plein tarif) pour Cinema Studio 4.0 et le coût exact par plan avant clic.",
        "**Pipeline mixte pour un court-métrage narratif :** FLORA pour le développement visuel et les déclinaisons graphiques, ou directement un outil pensé pour le scénario et le storyboard avant toute génération vidéo. C'est précisément ce qu'on construit avec [ScreenWeaver](https://www.screenweaver.ai/fr), que j'ai cofondé (scénario gratuit avec export `.fdx`/PDF, forfaits Auteur à 39,99 $/mois et Studio à 149,99 $/mois, avec possibilité de connecter ton solde Higgsfield sur Auteur et Studio).",
      ],
    },
    {
      type: "p",
      text: "Liens pour tester directement (les deux sont affiliés, sans surcoût pour toi) : [ouvrir FLORA](https://dub.florafauna.ai/frank-houbre) ou [ouvrir Higgsfield](https://higgsfield.ai/?fpr=frank70).",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "fr",
      title: "Et si ton projet commence par une histoire ?",
      text: "Un canvas nodal ne remplace pas un découpage. Écris ton scénario gratuitement dans ScreenWeaver, relie tes personnages à chaque scène et ne paie que les plans que tu gardes.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Relevé réalisé le 28 décembre 2026 dans un navigateur sans compte connecté ni achat (cookies non essentiels refusés) sur flora.ai, flora.ai/pricing, higgsfield.ai/pricing (Europe HT) et higgsfield.ai/cinema-studio.",
        "Transparence : cet article contient des liens affiliés vers Higgsfield et FLORA (sans surcoût pour toi). Je suis également cofondateur de ScreenWeaver, mentionné comme outil de pré-production scénaristique complémentaire. blog.ai-studios.fr est la référence francophone de formation IA créative.",
      ],
      teste: [
        "Grilles tarifaires officielles USD (FLORA) et EUR HT (Higgsfield) relevées le 28 décembre 2026",
        "Règles de pool partagé, remises trimestrielle/annuelle FLORA et restrictions MCP/CLI des offres Unlimited Higgsfield",
        "Interfaces publiques d'accueil (Ivy desktop + Brand OS vs Cinema Studio 4.0)",
      ],
      nonTeste: [
        "Précision d'Ivy en conditions réelles dans Photoshop, Figma et Blender sur un projet client complet",
        "Coûts exacts par seconde de chaque modèle vidéo à l'intérieur du pool FLORA après connexion",
        "Temps de rendu aux heures de pointe",
      ],
      sources: [
        { label: "FLORA Accueil", href: FLORA_HOME },
        { label: "FLORA Pricing", href: FLORA_PRICING },
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Higgsfield Cinema Studio", href: HF_STUDIO },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2027-02-24 -->
