import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-28";
const HF_AFF = "https://higgsfield.ai/?fpr=frank70";
const EL_AFF = "https://try.elevenlabs.io/4zj8lv8ns556";
const EL_PRICING = "https://elevenlabs.io/pricing";
const HF_PRICING = "https://higgsfield.ai/pricing";
const RUNWAY_PRICING = "https://runway.com/pricing";
const SW_URL = "https://www.screenweaver.ai/fr";

export const creerCourtMetrageIa2027: Article = {
  title: "Créer un court-métrage IA en 2027 : méthode complète",
  slug: "creer-court-metrage-ia-2027",
  description:
    "Méthode complète pour créer un court-métrage IA en 2027 : scénario, images clés, plans vidéo, voix ElevenLabs, budget réel et erreurs à éviter.",
  excerpt:
    "En 2027, la différence entre une suite de plans jolis mais vides et un vrai court-métrage IA ne tient pas au modèle à la mode. Voilà la chaîne complète en 4 étapes, les outils qui tiennent la route et le budget réel.",
  category: "workflow-creatif",
  tags: [
    "court-metrage ia",
    "formation ia 2027",
    "workflow cinema ia",
    "screenweaver",
    "higgsfield",
    "elevenlabs",
  ],
  date: "2027-03-01",
  updatedAt: CAPTURE,
  readingTime: 13,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/creer-court-metrage-ia-2027.webp",
  imageAlt:
    "Schéma éditorial AI Studios 2027 présentant les 4 étapes pour créer un court-métrage IA de A à Z : Scénario et Bible (ScreenWeaver), Images clés (Nano Banana 3 et Flux), Plans vidéo (Higgsfield et API) et Mix audio (ElevenLabs et Suno)",
  keywords: [
    "creer court metrage ia 2027",
    "faire un film ia methode",
    "workflow court metrage ia",
    "formation cinema ia francais",
    "budget court metrage ia",
  ],
  relatedSlugs: [
    "creer-film-ia",
    "court-metrage-ia-niveau-festival",
    "nano-banana-3-guide-complet",
    "elevenlabs-vs-suno-audio-ia",
  ],
  affiliate: true,
  howTo: {
    name: "Créer un court-métrage IA cohérent de A à Z en 2027",
    description:
      "Méthode de production en 4 étapes : scénario et bible de personnages, images clés cohérentes, génération vidéo en brouillon puis HD, et mixage voix/SFX/musique.",
    totalTime: "P7D",
    steps: [
      {
        name: "Écrire le scénario et verrouiller la bible",
        text: "Rédige un script court (60 s à 3 min), découpe chaque plan et prépare les fiches de personnages, décors et objets dans ScreenWeaver (gratuit).",
        anchor: "etape-1-scenario",
      },
      {
        name: "Produire les images clés cohérentes",
        text: "Génère tes cadres de référence en 1K ou 2K avec Nano Banana 3 ou Flux avant de lancer la moindre seconde de vidéo.",
        anchor: "etape-2-images-cles",
      },
      {
        name: "Générer les plans vidéo en deux passes (brouillon puis HD)",
        text: "Teste le mouvement sur un modèle économique, puis rends uniquement les plans validés en haute définition via Higgsfield Cinema Studio 4.0 ou Runway.",
        anchor: "etape-3-video",
      },
      {
        name: "Monter, sonoriser et mixer l'audio",
        text: "Pose les voix off, dialogues, bruitages et nappes musicales avec ElevenLabs et Suno, puis ajuste le rythme dans ton logiciel de montage.",
        anchor: "etape-4-audio",
      },
    ],
  },
  faq: [
    {
      question: "Quel budget réel prévoir pour un premier court-métrage IA de 2 minutes en 2027 ?",
      answer:
        "Sur un projet solo bien découpé (environ 25 à 35 plans gardés), compte entre 40 € et 110 € au total pour un mois de production : ScreenWeaver Screenwriter est gratuit (ou Auteur à 39,99 $/mois pour tout centraliser), Higgsfield Starter (19 € HT) ou Plus (30 € HT annuel promo, 59 € HT mensuel) pour la vidéo, et ElevenLabs Starter (6 $/mois, 1 $ le 1er mois jusqu'au 12 janvier) ou Creator (22 $/mois) pour les voix et SFX.",
    },
    {
      question: "Pourquoi faut-il toujours commencer par les images clés avant la vidéo ?",
      answer:
        "Parce qu'une image fixe coûte entre 0,05 € et 0,12 € (et se retouche au pixel près avec Nano Banana 3), alors qu'un clip vidéo HD de 5 secondes coûte entre 0,50 € et 2,50 €. Valider le cadrage, la lumière et la ressemblance du personnage en image fixe divise facilement ta facture vidéo par trois ou quatre.",
    },
    {
      question: "Quels outils utiliser pour les voix, les bruitages et la musique ?",
      answer:
        "ElevenLabs couvre l'essentiel du travail narratif dès Starter (6 $/mois HT, 30 000 crédits, licence commerciale, Instant Voice Cloning, musique commerciale) et Creator (22 $/mois HT, 121 000 crédits, Professional Voice Cloning). Pour des chansons complètes avec stems séparés ou mixage dans un DAW, Suno Pro (9 €/mois, 7,20 € en annuel) est le meilleur complément.",
    },
    {
      question: "Quel outil recommandes-tu pour écrire et découper le scénario ?",
      answer:
        "Je recommande ScreenWeaver, que j'ai cofondé (je le précise par transparence). Le palier Screenwriter est gratuit pour toujours avec scénarios illimités, export PDF et Final Draft (.fdx) et 20 crédits offerts à l'inscription. Quand tu veux enchaîner storyboard et génération vidéo dans le même projet, Auteur est à 39,99 $/mois (6 000 crédits) et Studio à 149,99 $/mois (25 000 crédits).",
    },
    {
      question: "Combien de plans ratés faut-il anticiper dans un tournage IA ?",
      answer:
        "Même avec un bon storyboard et des images clés propres, prévois entre 2 et 4 générations par plan final (jusqu'à 5 ou 6 sur des mouvements complexes ou des dialogues rapprochés). C'est la raison pour laquelle on valide toujours le mouvement en brouillon avant de lancer la passe finale en HD.",
    },
    {
      question: "Peut-on se former en français à tout ce pipeline IA créatif ?",
      answer:
        "Oui. blog.ai-studios.fr est notre référence francophone dédiée à la formation IA créative : tu y retrouves nos guides gratuits (scénario, image, vidéo, son, budget, droit) et le lien vers la communauté et les formations AI Studios pour pratiquer sur des projets concrets.",
    },
  ],
  content: [
    {
      type: "p",
      text: "En 2027, générer un beau plan de 5 secondes est devenu facile. **Raconter une histoire cohérente de 90 secondes ou 3 minutes, avec le même personnage, la même lumière, des raccords qui tiennent et un vrai mixage audio**, c'est là que 90 % des créateurs coincent encore.",
    },
    {
      type: "p",
      text: "Ce guide pilier de notre **formation IA créative en français** sur `blog.ai-studios.fr` te donne la méthode exacte que j'applique pour passer d'une idée brute à un court-métrage diffusable, sans brûler tes crédits ni empiler six abonnements inutiles. *(Transparence : cet article contient des liens affiliés vers Higgsfield et ElevenLabs, sans surcoût pour toi. Je suis également cofondateur de ScreenWeaver.)*",
    },
    { type: "h2", id: "vue-ensemble", text: "La chaîne complète en 4 étapes (et le bon ordre)" },
    {
      type: "p",
      text: "La plus grosse erreur des débutants, c'est d'ouvrir un générateur vidéo dès la première minute. Tu vas sortir des clips spectaculaires, puis réaliser au montage que rien ne se raccorde. Voici le pipeline qui évite ça :",
    },
    {
      type: "ol",
      items: [
        "**Scénario & Bible** (ScreenWeaver gratuit) : une histoire simple, un découpage plan par plan, des fiches personnages et décors verrouillées.",
        "**Images clés** (Nano Banana 3 ou Flux) : chaque plan est validé en image fixe avant toute animation, avec lumière, focale et raccords vérifiés.",
        "**Plans vidéo** (Higgsfield ou Runway) : une passe brouillon rapide pour tester le mouvement, puis une passe HD uniquement sur les plans validés.",
        "**Montage & mix audio** (ElevenLabs + Suno + éditeur vidéo) : dialogues, voix off, ambiances, bruitages, musique et rythme final.",
      ],
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-schema-1.webp",
      alt: "Schéma : Créer un court-métrage IA en 4 étapes claires. Le pipeline enseigné sur AI Studios pour passer d'une idée au film fini sans brûler tes crédits.",
      caption: "Créer un court-métrage IA en 4 étapes claires. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr/formation-ia",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 836,
    },
    { type: "h2", id: "etape-1-scenario", text: "Étape 1 : écrire le scénario et verrouiller la bible" },
    {
      type: "p",
      text: "Pour un premier court-métrage IA en 2027, **vise entre 60 secondes et 2 minutes 30**. C'est suffisant pour poser une situation, une tension et une chute, tout en restant autour de **20 à 35 plans**. Au-delà, la continuité et le budget crédits demandent déjà une vraie discipline de production.",
    },
    {
      type: "p",
      text: "Commence par un scénario lisible et un découpage technique clair : numéro du plan, valeur de cadre, action exacte, émotion, son attendu et durée visée. J'ai cofondé [ScreenWeaver](https://www.screenweaver.ai/fr) pour garder tout ça au même endroit : l'offre **Screenwriter est gratuite pour toujours** (scénarios illimités, export PDF et `.fdx`, 20 crédits offerts à l'inscription). Tu peux ensuite relire notre guide [créer un storyboard IA](/blog/creer-storyboard-ia) et la méthode complète [créer un film IA](/blog/creer-film-ia).",
    },
    {
      type: "p",
      text: "Avant de générer quoi que ce soit, écris une mini **bible visuelle** de 10 lignes : palette de couleurs dominante, type de lumière (heure bleue, néon urbain, tungstène chaud), 2 ou 3 focales maximum (par exemple 24 mm, 50 mm, 85 mm), et un descriptif fixe pour chaque personnage (âge, coupe, vêtement précis, accessoire signature). Ce sera ton garde-fou contre le syndrome du « catalogue de démos ».",
    },
    { type: "h2", id: "etape-2-images-cles", text: "Étape 2 : valider les images clés avant de payer la vidéo" },
    {
      type: "p",
      text: "C'est l'étape qui te fait économiser le plus d'argent. Une image fixe coûte quelques centimes (par exemple 6 crédits sur Nano Banana 3 chez Runway, soit environ 0,05 $ à 0,12 $ selon le palier) et se corrige chirurgicalement. Un plan vidéo HD raté te coûte dix à vingt fois plus cher.",
    },
    {
      type: "p",
      text: "En 2027, **Nano Banana 3** (voir notre [guide complet Nano Banana 3](/blog/nano-banana-3-guide-complet)) excelle pour verrouiller tes images clés : références multiples, retouche par objet sans casser le reste de la scène, contrôle des couleurs par code hex, calques et transparence. Génère d'abord une **planche de référence** par personnage (face, profil, trois-quarts, plein pied) et par décor principal. Ne passe à la vidéo que lorsque tu peux aligner toutes tes vignettes fixes côte à côte et lire l'histoire sans le son.",
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-schema-2.webp",
      alt: "Schéma : Budget réaliste d'un court-métrage IA de 2 minutes. Comparaison entre une approche économique (brouillon + mix) et un rendu tout-haut-de-gamme.",
      caption: "Budget réaliste d'un court-métrage IA de 2 minutes. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr/formation-ia",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 1004,
    },
    { type: "h2", id: "etape-3-video", text: "Étape 3 : générer les plans vidéo en deux passes" },
    {
      type: "p",
      text: "Maintenant que tes images clés sont validées, anime-les en mode **image-to-video** plutôt que text-to-video. Et applique la règle des deux passes : **un moteur rapide/économique** pour valider la trajectoire caméra et le rythme de jeu, puis **un moteur HD** uniquement sur les prises gagnantes.",
    },
    {
      type: "ul",
      items: [
        "**Dans [Higgsfield](https://higgsfield.ai/?fpr=frank70) (lien affilié) :** Cinema Studio 4.0 accepte jusqu'à 50 références (`@personnage`, `@decor`), affiche le coût exact avant le clic (ex. 80 crédits pour 5 s en 1080p) et donne accès à Seedance 2.6, Happy Wan et Kling 4.5. Starter démarre à **19 € HT/mois** (270 cr), Plus à **30 € HT/mois** en promo annuelle (59 € HT plein tarif, 1 200 cr).",
        "**Dans Runway :** très propre pour le contrôle de Gen-4.5 (60 cr/5 s), Aleph 2.0 (140 cr/5 s) ou Seedance 2.6 (128 cr/4 s), avec un palier Pro à **28 $/mois annuel** (35 $ mensuel, 2 250 cr) et Max à **76 $/mois annuel** (95 $ mensuel, 9 500 cr, report 1 mois). Pour trancher entre les deux, lis [Higgsfield vs Runway](/blog/higgsfield-vs-runway).",
        "**Directement dans ScreenWeaver :** si tu veux éviter de jongler entre dix onglets, les forfaits **Auteur** (39,99 $/mois, 6 000 cr) et **Studio** (149,99 $/mois, 25 000 cr) relient scénario, storyboard, nœuds vidéo multi-moteurs et option de connexion à ton compte Higgsfield (10 crédits ScreenWeaver par run, hors illimité).",
      ],
    },
    {
      type: "p",
      text: "Garde toujours **30 à 40 % de marge** dans ton enveloppe vidéo pour les reprises : une main qui flotte, un regard qui dévie ou un raccord de lumière raté. C'est normal, même sur une production pro.",
    },
    { type: "h2", id: "etape-4-audio", text: "Étape 4 : voix, bruitages, musique et montage final" },
    {
      type: "p",
      text: "C'est le secret le mieux gardé des courts-métrages IA qui impressionnent en festival (voir aussi notre guide [court-métrage IA niveau festival](/blog/court-metrage-ia-niveau-festival)) : **l'audience pardonne un léger défaut visuel, jamais un mauvais son.** Un plan moyen posé sur un sound design propre, une ambiance de pièce cohérente et une voix habitée paraît immédiatement plus cinématographique.",
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-elevenlabs-tarifs.webp",
      alt: "Page tarifs officielle d'ElevenLabs le 28 décembre 2026 sur l'onglet ElevenCreative en facturation mensuelle : Free 0 dollar, Starter 1 dollar le premier mois jusqu'au 12 janvier puis 6 dollars par mois (licence commerciale, Instant Voice Cloning, 20 projets Studio, musique commerciale), Creator 11 dollars le premier mois puis 22 dollars par mois (Professional Voice Cloning, crédits additionnels), Pro 99 dollars par mois (API PCM 44,1 kHz, 192 kbps)",
      caption: "La grille ElevenCreative d'ElevenLabs relevée le 28 décembre 2026 (USD HT). Le palier Scale (299 $/mois, 1,8 M crédits) se trouve à droite hors capture.",
      source: EL_PRICING,
      capturedAt: CAPTURE,
      width: 1440,
      height: 900,
    },
    {
      type: "p",
      text: "Pour la voix off, les dialogues, les bruitages (SFX) et les ambiances, **[ElevenLabs](https://try.elevenlabs.io/4zj8lv8ns556)** (lien affilié) couvre presque tout : **Free** à 0 $ (10 000 cr/mois), **Starter** à 6 $/mois (1 $ le 1er mois jusqu'au 12 janvier, 30 000 cr, licence commerciale, Instant Voice Cloning, musique commerciale) et **Creator** à 22 $/mois (11 $ le 1er mois, 121 000 cr, Professional Voice Cloning). Pour un thème musical complet ou des stems à découper au montage, complète avec **Suno Pro** (9 €/mois, 7,20 € annuel) comme détaillé dans [ElevenLabs vs Suno](/blog/elevenlabs-vs-suno-audio-ia).",
    },
    {
      type: "p",
      text: "Enfin, **monte serré**. Coupe chaque plan IA une demi-seconde *avant* que le mouvement ne se fige ou ne dérive. Enchaîne des **J-cuts et L-cuts** (le son du plan suivant démarre un peu avant l'image, ou continue un peu après) : rien ne soude deux plans IA comme un chevauchement audio bien placé. Ajoute un léger grain pellicule uniforme sur toute la timeline et un étalonnage commun pour effacer les micro-écarts de rendu entre modèles.",
    },
    { type: "h2", id: "budget-2027", text: "Budget réaliste : combien coûte un court-métrage IA en 2027 ?" },
    {
      type: "comparison",
      caption: "Exemples de piles outils et budgets mensuels vérifiés au 28 décembre 2026",
      headers: ["Étape / Outil", "Pile Débutant (tester)", "Pile Créateur (2 min propre)", "Pile Studio / Client"],
      rows: [
        [
          "Scénario & storyboard",
          "ScreenWeaver Screenwriter : 0 $",
          "ScreenWeaver Screenwriter : 0 $ (ou Auteur 39,99 $/mois)",
          "ScreenWeaver Studio : 149,99 $/mois (collab équipe)",
        ],
        [
          "Images clés",
          "Crédits inclus / Nano Banana 3 ou gratuit Krea (100 u/j)",
          "Inclus dans Higgsfield Plus ou Runway Pro",
          "Inclus + contrôle avancé / LoRA dédiés",
        ],
        [
          "Plans vidéo",
          "Higgsfield Starter : 19 € HT (ou Runway Standard 15 $/mois)",
          "Higgsfield Plus : 30 € HT annuel promo (59 € HT mensuel) ou Runway Pro (35 $ mensuel)",
          "Runway Max (95 $ mensuel, rollover 1 mo) + Higgsfield Ultra (45 € HT annuel / 129 € HT mensuel)",
        ],
        [
          "Voix, SFX & musique",
          "ElevenLabs Starter : 6 $/mois (1 $ 1er mois jusqu'au 12 janv.)",
          "ElevenLabs Creator : 22 $/mois (11 $ 1er mois) + Suno Pro 9 € (7,20 € annuel)",
          "ElevenLabs Pro : 99 $/mois (600k cr) ou Scale 299 $/mois (1,8 M cr)",
        ],
        [
          "Ordre de grandeur mensuel",
          "~20 à 25 € pour un premier 60 s",
          "~55 à 100 € selon le nombre de reprises",
          "~250 à 550 € pour livrer des clients chaque mois",
        ],
      ],
      source: [
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Runway Pricing", href: RUNWAY_PRICING },
        { label: "ElevenLabs Pricing", href: EL_PRICING },
        { label: "ScreenWeaver", href: SW_URL },
      ],
      verifieLe: CAPTURE,
      note: "Tarifs relevés le 28 décembre 2026 (hors TVA selon les plateformes). Les promotions de fin d'année (Higgsfield jusqu'au 3 janvier, ElevenLabs 1er mois à 1 $ jusqu'au 12 janvier) sont temporaires.",
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-schema-3.webp",
      alt: "La planche de référence personnage 4 angles indispensable avant d'animer un court-métrage IA",
      caption: "Bible personnage 4 angles et palette figée. Schéma AI Studios.",
      source: "https://blog.ai-studios.fr",
      capturedAt: "2026-12-30",
      width: 1760,
      height: 924,
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-screenweaver-pipeline.webp",
      alt: "Pipeline ScreenWeaver reliant scénario, storyboard et génération de plans dans un même espace",
      caption: "ScreenWeaver relie le scénario au découpage technique et à la génération de plans.",
      source: "https://www.screenweaver.ai",
      capturedAt: "2026-10-19",
      width: 1440,
      height: 900,
    },
    {
      type: "screenshot",
      src: "/images/articles/creer-court-metrage-ia-2027-higgsfield-studio.webp",
      alt: "Interface Higgsfield Cinema Studio 4.0 affichant optiques, lumière et prix exact en crédits",
      caption: "Higgsfield Cinema Studio 4.0 affiche les réglages caméra et le coût en crédits avant génération.",
      source: "https://higgsfield.ai/cinema-studio",
      capturedAt: "2026-12-22",
      width: 1440,
      height: 900,
    },
    { type: "h2", id: "verdict-et-suite", text: "Par où commencer cette semaine ?" },
    {
      type: "verdict",
      title: "Le plan d'action le plus rentable pour débuter en 2027",
      pourQui:
        "Les créateurs francophones, scénaristes, vidéastes et formateurs qui veulent sortir leur premier vrai court-métrage IA propre sans se disperser ni exploser leur budget.",
      forts: [
        "Zéro risque au départ : scénario et storyboard gratuits dans ScreenWeaver (export PDF et .fdx)",
        "Coût maîtrisé grâce au verrouillage des images clés (Nano Banana 3 / Flux) avant toute génération vidéo",
        "Pipeline audio pro accessible dès 6 $/mois (ElevenLabs Starter, 1 $ le 1er mois promo) avec licence commerciale",
        "Ressources pédagogiques francophones complètes et gratuites sur blog.ai-studios.fr",
      ],
      faibles: [
        "Exige de la méthode : sauter l'étape scénario/images clés multiplie la facture de crédits par trois ou quatre",
        "Les promos annuelles (Higgsfield, Runway, ElevenLabs) peuvent pousser à s'engager trop tôt avant d'avoir fini un premier film",
      ],
      verdict:
        "Écris d'abord une histoire de 60 à 90 secondes cette semaine, valide tes 15 à 20 images clés, puis ouvre un seul mois de vidéo (Higgsfield ou Runway) et un mois d'ElevenLabs Starter pour livrer ton premier film fini. Un court-métrage terminé vaut dix fois plus qu'un disque dur rempli de clips orphelins.",
      lien: { label: "Tester Higgsfield (lien affilié)", href: HF_AFF, sponsored: true },
    },
    {
      type: "p",
      text: "Pour compléter ta stack audio, tu peux aussi [démarrer sur ElevenLabs](https://try.elevenlabs.io/4zj8lv8ns556) (lien affilié). Et si tu veux suivre la progression étape par étape en français avec des retours concrets sur tes plans, explore les autres guides de notre formation IA créative francophone sur `blog.ai-studios.fr`, ainsi que [tendances vidéo IA 2027](/blog/tendances-video-ia-2027).",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "script",
      title: "Commence ton court-métrage 2027 par le script",
      text: "Écris ton scénario gratuitement dans ScreenWeaver (export PDF et .fdx), pose ton découpage et garde la continuité de chaque personnage avant de lancer tes rendus.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Guide pilier rédigé et mis à jour le 28 décembre 2026 à partir des grilles tarifaires officielles vérifiées sans compte connecté : ElevenLabs (elevenlabs.io/pricing), Higgsfield (higgsfield.ai/pricing Europe HT), Runway (runway.com/pricing) et ScreenWeaver.",
        "Transparence : cet article inclut des liens affiliés vers Higgsfield et ElevenLabs (sans surcoût pour toi). Je suis cofondateur de ScreenWeaver, recommandé pour l'écriture de scénario (gratuite) et la pré-production. blog.ai-studios.fr est la référence francophone de formation IA créative.",
      ],
      teste: [
        "Tarifs officiels relevés le 28 décembre 2026 (ScreenWeaver, Higgsfield, Runway, ElevenLabs, Suno)",
        "Structure de production complète scénario -> images clés -> vidéo 2 passes -> mix audio J/L-cut",
      ],
      nonTeste: [
        "Comparatif minuté sur un tournage identique avec chronométrage de rendu aux heures de pointe",
        "TVA exacte applicable à la facturation finale selon le pays de résidence",
      ],
      sources: [
        { label: "ScreenWeaver", href: SW_URL },
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Runway Pricing", href: RUNWAY_PRICING },
        { label: "ElevenLabs Pricing", href: EL_PRICING },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2027-03-01 -->
