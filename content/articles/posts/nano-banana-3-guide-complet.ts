import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-22";
const FICHE_NB3 = "https://aistudio.google.com/docs/models/gemini-nano-banana-3";
const NB3_BLOG = "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/";
const FLOW_MODELS = "https://support.google.com/flow/answer/16352836?hl=fr";
const FLOW_CREDITS = "https://support.google.com/flow/answer/16526234?hl=fr";
const FLOW_HOME = "https://support.google.com/flow/answer/16352836?hl=fr";

export const nanoBanana3GuideComplet: Article = {
  title: "Nano Banana 3 : le guide complet pour maîtriser l'outil",
  slug: "nano-banana-3-guide-complet",
  description:
    "Guide pratique Nano Banana 3 (sorti le 8 déc. 2026) : retouche par objet, hex, calques, PNG transparent, SVG, prix API, SynthID et workflow Google Flow.",
  excerpt:
    "Lancé le 8 décembre 2026 et installé comme remplaçant de Nano Banana Pro sur Google Flow dès le 22 décembre, Nano Banana 3 change surtout la retouche précise : calques, hex, transparence et SVG.",
  category: "ia-image",
  tags: [
    "nano banana 3",
    "google flow",
    "gemini",
    "retouche ia",
    "svg ia",
    "synthid",
  ],
  date: "2027-02-03",
  updatedAt: "2026-12-28",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/nano-banana-3-guide-complet.webp",
  imageAlt:
    "Illustration éditoriale et aperçu autour de Nano Banana 3 et de son workflow de retouche par calques sur Google Flow",
  keywords: [
    "nano banana 3",
    "nano banana 3 guide",
    "google flow nano banana 3",
    "nano banana 3 prix api",
    "nano banana 3 calques svg",
  ],
  relatedSlugs: [
    "nano-banana-2-guide",
    "midjourney-vs-nano-banana",
    "google-imagen-nano-banana-photorealisme",
  ],
  howTo: {
    name: "Réussir une retouche graphique précise avec Nano Banana 3",
    description:
      "Méthode en 4 étapes pour passer d'une image de base à des éléments exploitables (PNG transparent, couleurs hex exactes, calques et export SVG).",
    totalTime: "PT15M",
    steps: [
      {
        name: "Générer la base en 1K ou 2K avec des références claires",
        text: "Charge jusqu'à 14 images de référence sur Google Flow, définis ton cadrage, ta lumière et le style attendu avant de chercher le détail.",
        anchor: "workflow-apprenant",
      },
      {
        name: "Cibler les modifications au pixel près",
        text: "Sélectionne l'objet précis à retoucher, indique un code couleur hex exact ou un changement de police sans régénérer le reste de la scène.",
        anchor: "nouveautes",
      },
      {
        name: "Séparer les calques et sortir les exports utiles",
        text: "Utilise la séparation en 3 à 6 calques, la transparence PNG (couche alpha) ou l'export SVG éditable selon ton logiciel de montage ou de graphisme.",
        anchor: "nouveautes",
      },
      {
        name: "Vérifier l'agrandissement et la provenance SynthID/C2PA",
        text: "Passe en 4K ou 8K uniquement sur la version validée pour maîtriser tes coûts, et conserve les métadonnées SynthID et C2PA si tu livres un client.",
        anchor: "prix-et-provenance",
      },
    ],
  },
  faq: [
    {
      question: "Quand Nano Banana 3 est-il sorti et qu'est-ce qu'il remplace ?",
      answer:
        "Google a lancé Nano Banana 3 (identifiant API gemini-nano-banana-3) le 8 décembre 2026 dans l'application Gemini et sur Google AI Studio. Sur Google Flow, l'aide officielle relevée le 22 décembre 2026 indique que Nano Banana Pro est retiré le 22 décembre 2026, laissant la place à Nano Banana 3 comme modèle avancé.",
    },
    {
      question: "Combien coûte Nano Banana 3 dans l'API Gemini ?",
      answer:
        "D'après le tarif API rapporté par Ars Technica le 8 décembre 2026, Nano Banana 3 est facturé 1,50 $ par million de tokens en entrée et 30 $ par million de tokens d'image en sortie. Sur la fiche développeur Google AI Studio relevée fin décembre 2026, cela correspond à environ 0,0336 $ pour une image 1K.",
    },
    {
      question: "Que permet vraiment la séparation en calques et l'export SVG ?",
      answer:
        "Nano Banana 3 peut décomposer une image en 3 à 6 calques, générer du PNG transparent natif (canal alpha) et exporter en SVG éditable via Google Flow ou l'API. Concrètement, tu peux déplacer un objet ou corriger un texte dans Illustrator, Figma ou ton outil de mise en page sans tout régénérer.",
    },
    {
      question: "Peut-on utiliser des codes hex et changer une police précisément ?",
      answer:
        "Oui, c'est l'un des gros apports de cette version. Au lieu d'écrire « un bleu un peu plus foncé », tu donnes un code hex précis (ex. #1E3A8A) et tu cibles l'objet ou le texte à modifier grâce à la sélection au pixel près. Le modèle respecte beaucoup mieux une charte graphique client.",
    },
    {
      question: "Les images Nano Banana 3 portent-elles un marquage IA ?",
      answer:
        "Oui. Google intègre le filigrane numérique SynthID ainsi que les métadonnées de provenance C2PA (Content Credentials). C'est un vrai avantage pour la transparence vis-à-vis des plateformes et des clients professionnels qui exigent une traçabilité claire.",
    },
    {
      question: "Faut-il rester sur Nano Banana 2 ou passer tout de suite à la 3 ?",
      answer:
        "Passe sur Nano Banana 3 pour tout nouveau projet. En API, il coûte deux fois moins cher par image 1K que Nano Banana 2 (0,0336 $ contre 0,067 $ relevé fin décembre 2026) tout en apportant la transparence native, les calques, le SVG et la sélection précise. Pour comparer les versions historiques, consulte notre guide Nano Banana 2.",
    },
  ],
  content: [
    {
      type: "p",
      text: "Lancé par Google le **8 décembre 2026**, **Nano Banana 3** (`gemini-nano-banana-3`) n'est pas juste une mise à jour cosmétique pour faire des portraits un peu plus réalistes. Son vrai changement de catégorie, c'est la **retouche de précision** : sélection d'objet au pixel près, codes couleur hex, changement de police, séparation en calques, PNG transparent natif et export SVG.",
    },
    {
      type: "p",
      text: "Et sur **Google Flow**, la bascule a eu lieu le **22 décembre 2026** avec le retrait annoncé de Nano Banana Pro. Que tu apprennes à concevoir des affiches, des miniatures, des visuels produit ou des planches de storyboard, tu as tout intérêt à maîtriser ces fonctions maintenant plutôt que de continuer à relancer 15 prompts dans le vide.",
    },
    { type: "h2", id: "verdict", text: "En bref : pourquoi Nano Banana 3 change ton workflow" },
    {
      type: "verdict",
      title: "Mon avis pratique sur Nano Banana 3",
      pourQui:
        "Les créateurs visuels, graphistes, formateurs et réalisateurs qui veulent retoucher une image comme un vrai fichier de production (calques, hex, transparence, SVG) sans jeter leurs crédits dans des régénérations complètes.",
      forts: [
        "Retouche ciblée : sélection d'objet au pixel près, codes couleur hex et modifications typographiques propres",
        "Vrais fichiers exploitables : séparation en 3 à 6 calques, PNG transparent natif (alpha) et export SVG éditable (Flow et API)",
        "Cohérence solide : génération native 1K/2K avec jusqu'à 14 images de référence dans Google Flow",
        "Tarif API agressif : 1,50 $/M tokens d'entrée et 30 $/M tokens image en sortie (~0,0336 $ l'image 1K)",
        "Traçabilité intégrée : filigrane SynthID et métadonnées de provenance C2PA",
      ],
      faibles: [
        "La génération native reste en 1K/2K : la 4K et la 8K reposent sur un agrandissement (upscale)",
        "Un SVG généré par IA reste parfois à nettoyer légèrement sur des tracés vectoriels ultra complexes",
        "Les limites quotidiennes gratuites dans l'application Gemini varient selon l'abonnement et ne sont pas publiées de façon fixe",
      ],
      verdict:
        "Pour tout nouveau projet de design, d'affiche, de miniature ou de pré-production visuelle, Nano Banana 3 remplace nettement Nano Banana 2 et Pro. Apprends d'abord à travailler par calques et références : c'est là que tu gagnes du temps et de l'argent.",
    },
    {
      type: "screenshot",
      src: "/images/articles/nano-banana-3-guide-complet-schema-1.webp",
      alt: "Schéma : Les 6 capacités clés de Nano Banana 3. Comprends ce qui rend le successeur de Nano Banana Pro indispensable dans un workflow créatif.",
      caption: "Les 6 capacités clés de Nano Banana 3. Schéma AI Studios.",
      source: "https://support.google.com/flow/answer/16352836?hl=fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 848,
    },
    { type: "h2", id: "google-flow", text: "Google Flow : ce qui a changé le 22 décembre 2026" },
    {
      type: "p",
      text: "Si tu ouvres un vieux tutoriel de l'été 2026, ne t'étonne pas de ne plus voir **Nano Banana Pro** dans ton menu. L'aide officielle de Google Flow relevée le **22 décembre 2026** est parfaitement claire : Nano Banana Pro est retiré à cette date, et **Nano Banana 3** prend le rôle de modèle de nouvelle génération.",
    },
    {
      type: "screenshot",
      src: "/images/articles/nano-banana-3-guide-complet-flow-modeles.webp",
      alt: "Page d'aide officielle Google Flow capturée le 22 décembre 2026 listant les quatre modèles d'image : Nano Banana 3 (native 1K/2K, jusqu'à 14 images de référence, styles sélectionnés), Nano Banana Pro (avis important : retiré le 22 décembre 2026), Nano Banana 2 Lite et Nano Banana 2.1",
      caption: "La documentation française de Google Flow le 22 décembre 2026 : Nano Banana 3 devient la référence avancée avec 14 images de référence et sortie native 1K/2K.",
      source: FLOW_MODELS,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/nano-banana-3-guide-complet-flow-accueil.webp",
      alt: "Page d'accueil officielle de Google Flow en français capturée le 22 décembre 2026 : navigation Présentation, Modèles, Capacités, Outils, Sessions Flow, Tarifs, Académie, titre Google Flow et bouton Créer avec Google Flow sur une mosaïque de visuels cinéma et animation",
      caption: "L'accueil français de Google Flow le 22 décembre 2026, le studio IA de Google où cohabitent les modèles image Nano Banana et vidéo Veo.",
      source: FLOW_HOME,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "p",
      text: "Tu y retrouves également **Nano Banana 2.1** et **Nano Banana 2 Lite** (qui partagent un seul quota quotidien combiné), utiles pour tes brouillons ultra rapides. Si tu veux replacer toute la famille (2, 2.1, Pro et 3) dans son contexte historique, j'ai détaillé les identifiants et les prix dans le [guide complet Nano Banana 2](/blog/nano-banana-2-guide) et dans [Midjourney vs Nano Banana](/blog/midjourney-vs-nano-banana).",
    },
    { type: "h2", id: "nouveautes", text: "Les 6 fonctions clés à maîtriser dès aujourd'hui" },
    {
      type: "ul",
      items: [
        "**Sélection d'objet au pixel près :** au lieu de prier pour que l'IA ne touche pas le visage de ton personnage quand tu veux changer une tasse ou une veste, tu cibles exactement la zone concernée.",
        "**Codes couleur hex exacts :** fini les descriptions vagues type « rouge chaleureux ». Tu indiques `#B91C1C` ou `#0F172A` dans ton instruction pour coller à une identité de marque ou à un brief client.",
        "**Changement de police et texte modifiable :** pour des miniatures YouTube, des affiches ou des mockups produit, tu peux ajuster le style typographique et garder un rendu lisible, y compris avec les accents français.",
        "**Séparation en 3 à 6 calques :** le modèle découpe ton image en plans distincts (arrière-plan, sujet, éléments graphiques, texte) pour retravailler chaque pièce séparément dans Photoshop, Figma ou ton logiciel de montage.",
        "**PNG transparent natif (canal alpha) :** plus besoin de repasser systématiquement par un détourage externe pour isoler un logo, un packshot ou un personnage sur fond transparent.",
        "**Export SVG éditable (Flow et API) :** un vrai gain de temps pour les icônes, stickers, typographies simples et illustrations vectorielles que tu veux redimensionner sans perte.",
      ],
    },
    {
      type: "screenshot",
      src: "/images/articles/nano-banana-3-guide-complet-schema-2.webp",
      alt: "Schéma : Garder le même personnage grâce à Nano Banana 3. Quatre étapes reproductibles pour préparer tes images clés avant l'animation vidéo.",
      caption: "Garder le même personnage grâce à Nano Banana 3. Schéma AI Studios.",
      source: "https://support.google.com/flow/answer/16352836?hl=fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 836,
    },
    { type: "h2", id: "prix-et-provenance", text: "Prix API, agrandissement et marquage SynthID/C2PA" },
    {
      type: "p",
      text: "Côté portefeuille, **Nano Banana 3** frappe fort. Les tarifs API publiés lors du lancement et rapportés par **Ars Technica le 8 décembre 2026** sont simples à lire, et la fiche Google AI Studio permet de traduire ça en coût concret par image.",
    },
    {
      type: "comparison",
      caption: "Repères techniques et tarifaires de Nano Banana 3 (API et Flow)",
      headers: ["Élément", "Détail vérifié", "Ce que ça change pour toi"],
      rows: [
        [
          "Identifiant API",
          "gemini-nano-banana-3 (sortie le 8 déc. 2026)",
          "Remplace les anciens appels preview coupés et Nano Banana Pro sur Flow",
        ],
        [
          "Entrée API",
          "1,50 $ / million de tokens d'entrée (Ars Technica, 8 déc. 2026)",
          "Très économique même avec des briefs longs et plusieurs références",
        ],
        [
          "Sortie image API",
          "30 $ / million de tokens image en sortie (Ars Technica, 8 déc. 2026)",
          "Environ 0,0336 $ pour une image 1K d'après la fiche développeur",
        ],
        [
          "Résolution native",
          "1K / 2K natifs, agrandissement jusqu'à 4K / 8K",
          "Valide tes compos en 1K, n'upscale que l'image finale",
        ],
        [
          "Références (Flow)",
          "Jusqu'à 14 images de référence",
          "Solide pour tenir un produit, un décor et des personnages ensemble",
        ],
        [
          "Transparence et traçabilité",
          "SynthID + métadonnées C2PA intégrées",
          "Rassure les clients et facilite la conformité sur les plateformes",
        ],
      ],
      source: [
        { label: "Google AI Studio : Nano Banana 3", href: FICHE_NB3 },
        { label: "Aide Google Flow : modèles", href: FLOW_MODELS },
        { label: "Google Blog : Nano Banana 3", href: NB3_BLOG },
      ],
      verifieLe: "2026-12-28",
      note: "Tarifs API en dollars US hors taxes. Sur Google Flow et l'application Gemini, la consommation fonctionne par quotas et crédits selon ton abonnement (voir la page d'aide officielle des crédits Flow).",
    },
    {
      type: "p",
      text: "Sur la transparence, retiens deux sigles utiles : **SynthID** (un filigrane numérique imperceptible dans les pixels) et **C2PA** (les métadonnées Content Credentials qui accompagnent le fichier). Si tu travailles pour une marque française ou une agence, c'est un argument positif : tu ne caches pas l'usage de l'IA, tu documentes une chaîne de production propre.",
    },
    {
      type: "screenshot",
      src: "/images/articles/nano-banana-3-guide-complet-schema-3.webp",
      alt: "Workflow nodal Nano Banana 3 : exploration 1K, édition par calques, export PNG transparent ou SVG",
      caption: "Pipeline de retouche par calques Nano Banana 3. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 888,
    },
    {
      type: "p",
      text: "Pour aller plus loin sur le workflow complet, consulte notre guide [créer un court-métrage IA en 2027](/blog/creer-court-metrage-ia-2027) et découvre le programme pratique de la [formation AI Studios](/formation-ia).",
    },
    { type: "h2", id: "workflow-apprenant", text: "Le workflow en 4 étapes pour arrêter de tout régénérer" },
    {
      type: "p",
      text: "La pire erreur que je vois chez les débutants, c'est de taper une phrase de trois lignes, d'obtenir une image presque bonne, puis de tout relancer dix fois en espérant un miracle. **Ne fais surtout pas ça.** Avec Nano Banana 3, tu raisonnes comme un maquettiste :",
    },
    {
      type: "ol",
      items: [
        "**Étape 1 : pose ta scène en 1K avec tes références.** Charge tes images clés (jusqu'à 14 sur Google Flow : produit, personnage, lumière, décor). Définis clairement le ratio, le cadrage et le sujet. Ne cherche pas encore la perfection sur un détail mineur.",
        "**Étape 2 : retouche une seule chose à la fois.** Sélectionne l'objet concerné au pixel près et écris une consigne chirurgicale : « Remplace la couleur de la veste par #1E3A8A, conserve exactement les plis et la lumière venant de la gauche ». Ou pour un titre : « Passe le titre en sans-serif géométrique gras blanc #FFFFFF, texte intact ».",
        "**Étape 3 : sépare en calques et choisis le bon export.** Demande la décomposition en 3 à 6 calques dès que tu dois animer un élément (par exemple dans un montage vidéo ou un parallaxe léger), un **PNG transparent** pour un packshot ou une miniature, et un **SVG éditable** pour un picto ou un visuel graphique.",
        "**Étape 4 : valide avant d'agrandir.** Passe en 2K, 4K ou 8K uniquement sur le visuel approuvé. Générer une base en 1K coûte une fraction d'un rendu lourd : tu économises tes crédits tout en gardant un résultat net.",
      ],
    },
    {
      type: "quote",
      text: "Formule de prompt de retouche rapide : [Zone ciblée] + [Modification exacte + code hex ou police] + [Ce qui ne doit surtout pas bouger : lumière, cadrage, expression, texte].",
    },
    {
      type: "h3",
      id: "exemples-prompts",
      text: "Trois exemples concrets prêts à adapter",
    },
    {
      type: "ul",
      items: [
        "**Miniature YouTube :** « Sélectionne uniquement l'arrière-plan derrière le sujet et applique un dégradé propre vers #0B1120. Garde le visage, les mains et l'éclairage de contour intacts. Sépare le sujet et le fond en deux calques distincts. »",
        "**Packshot e-commerce :** « Isole le flacon de sérum au pixel près et exporte-le en PNG transparent natif (canal alpha propre autour du verre), sans ombre portée au sol et sans modifier l'étiquette française. »",
        "**Identité graphique / affiche :** « Change le titre principal en police serif éditoriale contrastée, couleur #F5E6CA, aligné à gauche. Conserve exactement l'illustration centrale et prépare une version SVG éditable pour les formes géométriques. »",
      ],
    },
    {
      type: "p",
      text: "Et si tu veux connecter ces visuels propres à une vraie narration (par exemple un court-métrage ou une pub multi-plans), rappelle-toi que l'image isolée n'est qu'une étape. Pour aller plus loin sur le photoréalisme global de la gamme Google, lis aussi [Google Imagen et Nano Banana](/blog/google-imagen-nano-banana-photorealisme).",
    },
    {
      type: "p",
      text: "Quand tu passes de l'affiche au film, commence toujours par ton scénario et ton découpage. Avec [ScreenWeaver](https://www.screenweaver.ai/fr), que j'ai cofondé, l'éditeur de scénario est gratuit : tu prépares tes scènes et ton storyboard plan par plan avant d'aller chercher tes images de référence et tes plans vidéo.",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "script",
      title: "Transforme tes images clés en vrai storyboard",
      text: "Écris ton scénario gratuitement dans ScreenWeaver, organise tes références visuelles scène par scène et évite de générer des plans au hasard.",
    },
    {
      type: "methodology",
      date: "2026-12-28",
      text: [
        "Cet article s'appuie sur le relevé de la documentation officielle de Google Flow réalisé le 22 décembre 2026 (sans connexion, cookies non essentiels refusés), la fiche développeur gemini-nano-banana-3 sur Google AI Studio, le billet officiel de lancement du 8 décembre 2026 et les tarifs API rapportés par Ars Technica le 8 décembre 2026.",
        "Transparence : aucun lien affilié n'est présent dans cet article. Je suis cofondateur de ScreenWeaver, cité en fin de parcours pour la partie scénario et storyboard.",
      ],
      teste: [
        "Lecture de la documentation Google Flow (retrait de Nano Banana Pro le 22/12/2026, capacités de Nano Banana 3)",
        "Vérification croisée des tarifs API (1,50 $/M tokens entrée, 30 $/M tokens image sortie, équivalent ~0,0336 $ en 1K)",
      ],
      nonTeste: [
        "Benchmarks de précision vectorielle SVG face à un tracé manuel dans Illustrator sur un logo complexe",
        "Mesure exacte des quotas quotidiens gratuits de l'application Gemini selon chaque pays européen",
        "Audit complet des métadonnées C2PA après compression sur chaque réseau social",
      ],
      sources: [
        { label: "Aide Google Flow : modèles d'images", href: FLOW_MODELS },
        { label: "Aide Google Flow : crédits", href: FLOW_CREDITS },
        { label: "Google AI Studio : fiche Nano Banana 3", href: FICHE_NB3 },
        { label: "Google Blog : Nano Banana 3 (08/12/2026)", href: NB3_BLOG },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2027-02-03 -->
