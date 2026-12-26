import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-26";
const IMG = "/images/articles/nano-banana-2-guide";
const ANNONCE = "https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/";
const FICHE_NB2 = "https://aistudio.google.com/docs/models/gemini-3.1-flash-image";
const FICHE_NB21 = "https://aistudio.google.com/docs/models/gemini-nano-banana-2.1";
const FICHE_NB3 = "https://aistudio.google.com/docs/models/gemini-nano-banana-3";
const DEPRECATIONS = "https://aistudio.google.com/docs/deprecations";
const NB3_BLOG = "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/";
const AIDE_IMAGES = "https://support.google.com/gemini/answer/14286560?hl=fr";

const FAQ = [
  {
    question: "Qu'est-ce que Nano Banana 2 ?",
    answer:
      "C'est le surnom de Gemini 3.1 Flash Image, le modèle image que Google a présenté le 26 février 2026. Il reprend l'essentiel des capacités de Nano Banana Pro (texte lisible, références multiples, recherche web) sur une base Flash, plus rapide et moins chère. Son identifiant stable dans l'API est gemini-3.1-flash-image, sorti le 28 mai 2026.",
  },
  {
    question: "Nano Banana 2 est-il gratuit ?",
    answer:
      "Dans l'application Gemini, la génération d'images est gratuite avec des limites, mais depuis le 8 décembre 2026 c'est Nano Banana 3 qui tourne pour les utilisateurs de 18 ans et plus. Dans l'API, il n'y a pas d'offre gratuite : Nano Banana 2 est facturé 0,067 $ l'image en 1K d'après sa fiche consultée le 26 décembre 2026.",
  },
  {
    question: "Quelle différence entre Nano Banana 2, 2.1 et 3 ?",
    answer:
      "Nano Banana 2 est le modèle Flash de février 2026. La 2.1, sortie le 6 octobre 2026, améliore le réalisme, le texte et les formats très larges, pour deux fois moins cher par image. Nano Banana 3, sorti le 8 décembre 2026, ajoute la transparence native, la séparation en calques, le SVG éditable et l'agrandissement jusqu'en 8K.",
  },
  {
    question: "Nano Banana 2 va-t-il disparaître ?",
    answer:
      "Pas à date. La page des dépréciations de Google indique « No shutdown date announced » pour gemini-3.1-flash-image, avec Nano Banana 3 comme remplaçant conseillé. La version preview, elle, a été coupée le 25 juin 2026 : si ton code l'appelle encore, il faut changer l'identifiant.",
  },
  {
    question: "Comment écrire un bon prompt pour Nano Banana 2 ?",
    answer:
      "Écris une phrase qui décrit une scène plutôt qu'une liste de mots-clés : le sujet, le lieu, la lumière, le cadrage, puis le texte à afficher entre guillemets. Ajoute le ratio et la résolution voulus. Ensuite, corrige par petites consignes dans la même conversation au lieu de tout réécrire.",
  },
  {
    question: "Faut-il encore utiliser Nano Banana 2 en 2027 ?",
    answer:
      "Dans Gemini, la question ne se pose plus, l'appli a basculé sur Nano Banana 3. Dans l'API, seulement si un projet existant a été calé dessus et que tu ne veux pas retester tes prompts. Pour un nouveau projet, la 2.1 ou la 3 coûtent 0,0336 $ l'image en 1K contre 0,067 $, donc deux fois moins.",
  },
];

export const nanoBanana2Guide: Article = {
  title: "Nano Banana 2 : le guide complet (et quand passer à la 3)",
  slug: "nano-banana-2-guide",
  description:
    "Nano Banana 2 (Gemini 3.1 Flash Image) : ce qu'il fait, comment le prompter, son vrai prix dans l'API et quand passer à la 2.1 ou à Nano Banana 3.",
  excerpt:
    "Nano Banana 2 a été le modèle image par défaut de Google pendant presque toute l'année 2026. En décembre, il coûte deux fois plus cher que ses successeurs dans l'API. Ce qu'il sait faire, comment lui parler, et quand changer.",
  category: "ia-image",
  tags: ["Nano Banana 2", "Gemini 3.1 Flash Image", "Nano Banana 3", "Google", "génération d'images"],
  date: "2026-12-26",
  updatedAt: "2026-12-26",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/nano-banana-2-guide.webp",
  imageAlt:
    "Dans une brûlerie de café en briques rouges un matin de pluie, une graphiste aux cheveux argentés et lunettes écaille épingle des épreuves d'étiquettes kraft sur un tableau de liège, pendant qu'un jeune torréfacteur en tablier regarde une épreuve à contre-jour près du torréfacteur en fonte",
  keywords: [
    "nano banana 2",
    "gemini 3.1 flash image",
    "nano banana 2 prompt",
    "nano banana 2 prix",
    "nano banana 3",
  ],
  relatedSlugs: [
    "midjourney-vs-nano-banana",
    "gemini-createurs-guide",
    "google-imagen-nano-banana-photorealisme",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Nano Banana 2 a été le modèle image par défaut de Google pendant presque toute l'année 2026, et dans l'API il coûte aujourd'hui deux fois plus cher que ses successeurs.** Si tu le cherches pour la première fois, tu tombes sur des articles écrits en février qui ignorent tout ce qui s'est passé depuis : une version 2.1 en octobre, puis Nano Banana 3 le 8 décembre.",
    },
    {
      type: "p",
      text: "Ici, tu vas trouver ce que Nano Banana 2 sait réellement faire, la façon de lui écrire un prompt qui marche, ses prix relevés sur les fiches officielles de Google le 26 décembre 2026, et une règle simple pour savoir s'il faut rester dessus. Fil rouge : les étiquettes de sachets d'une petite brûlerie de café, un exemple que j'ai construit pour l'article (aucune image n'a été générée pour lui).",
    },
    {
      type: "p",
      text: "Mon avis tout de suite : la méthode de prompt que Nano Banana 2 a imposée reste valable sur toute la famille. Le modèle lui-même, en revanche, n'a plus de raison d'être choisi pour un nouveau projet.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Nano Banana 2, c'est quoi exactement ?",
    },
    {
      type: "h3",
      id: "un-modele-flash",
      text: "Un modèle Flash qui reprend les atouts de Pro",
    },
    {
      type: "p",
      text: "Nano Banana 2 est le surnom de **Gemini 3.1 Flash Image**. Google l'a présenté le 26 février 2026 dans [le billet de Madame Naina Raisinghani, chef de produit chez Google DeepMind](" + ANNONCE + "), avec une promesse claire : les capacités de Nano Banana Pro à la vitesse d'un modèle Flash. Le jour même, il remplaçait Pro dans l'application Gemini pour les modes Rapide, Raisonnement et Pro, et devenait le modèle par défaut de Flow.",
    },
    {
      type: "screenshot",
      src: `${IMG}-annonce.webp`,
      alt: "Billet du blog officiel de Google intitulé Nano Banana 2: Combining Pro capabilities with lightning-fast speed, daté du 26 février 2026, signé Naina Raisinghani, Product Manager chez Google DeepMind",
      caption:
        "L'annonce de Nano Banana 2 sur le blog de Google, 26 février 2026. Toutes les promesses du lancement partent de cette page.",
      source: ANNONCE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 742,
    },
    {
      type: "p",
      text: "Côté fiche technique : des images de 512 pixels jusqu'en 4K, des formats très allongés (1:4, 4:1, 1:8 et 8:1) en plus des ratios classiques, une recherche Google Web et Google Images branchée dans la génération, et un texte multilingue mieux rendu. Le billet de lancement parle aussi de garder la ressemblance de **jusqu'à cinq personnages et la fidélité de jusqu'à 14 objets** dans une même demande.",
    },
    {
      type: "screenshot",
      src: `${IMG}-fiche-api.webp`,
      alt: "Fiche Gemini 3.1 Flash image (Nano Banana 2) dans la documentation Google AI Studio, avec la liste des nouveautés : résolutions 0.5K, 2K et 4K, recherche d'images intégrée, ratios 1:4, 4:1, 1:8 et 8:1, meilleur rendu du texte",
      caption:
        "La fiche développeur de Nano Banana 2 : Google le présente comme la version rapide et économique de Gemini 3 Pro Image.",
      source: FICHE_NB2,
      capturedAt: CAPTURE,
      width: 1280,
      height: 742,
    },
    {
      type: "h3",
      id: "famille-nano-banana",
      text: "Qui est qui dans la famille Nano Banana",
    },
    {
      type: "p",
      text: "« Nano Banana » est un nom de famille, et c'est là que la plupart des gens se perdent. Cinq modèles cohabitent dans la documentation de Google au 26 décembre 2026, et leurs prix ne suivent pas l'ordre des numéros.",
    },
    {
      type: "table",
      caption: "La famille Nano Banana dans l'API Gemini (documentation Google, relevé du 26/12/2026)",
      headers: ["Surnom", "Identifiant API", "Sortie (version stable)", "Prix d'une image 1K"],
      rows: [
        ["Nano Banana", "gemini-2.5-flash-image", "2 octobre 2025, arrêt prévu le 15 mars 2027", "Non relevé"],
        ["Nano Banana Pro", "gemini-3-pro-image", "28 mai 2026", "Non relevé"],
        ["Nano Banana 2", "gemini-3.1-flash-image", "28 mai 2026 (preview le 26 février)", "0,067 $"],
        ["Nano Banana 2.1", "gemini-nano-banana-2.1", "6 octobre 2026", "0,0336 $"],
        ["Nano Banana 3", "gemini-nano-banana-3", "8 décembre 2026", "0,0336 $"],
      ],
    },
    {
      type: "p",
      text: "Pour la question du photoréalisme pur et du lien avec Imagen, j'ai écrit [un article dédié aux modèles image de Google](/blog/google-imagen-nano-banana-photorealisme). Ici, on reste sur l'usage.",
    },
    {
      type: "h2",
      id: "points-forts",
      text: "Ce que Nano Banana 2 fait vraiment bien",
    },
    {
      type: "p",
      text: "Le gros point fort de toute la famille Nano Banana, c'est **le texte dans l'image**. Un nom de produit, une mention d'origine, un prix : le modèle les écrit lisiblement, y compris en français avec les accents. Sur la maquette d'étiquette de la brûlerie, « Moka Sidamo, torréfié à Lille » doit se lire sans repasser dans un logiciel de mise en page.",
    },
    {
      type: "p",
      text: "Ensuite, tu ne recommences jamais de zéro : tu génères une étiquette, puis tu demandes « passe le fond en vert sauge », « agrandis le nom de l'origine », « ajoute une petite tasse en haut à droite ». Le modèle reprend l'image existante. Sur une gamme de huit sachets, c'est le plus gros gain de temps de tout le workflow.",
    },
    {
      type: "p",
      text: "Avec les images de référence, les huit étiquettes de la gamme peuvent partager la même typo, la même vague graphique et la même mascotte. Et la recherche web intégrée aide quand l'image doit coller au réel : une carte de la région de Sidamo, un monument précis, un objet que le modèle ne connaît pas bien.",
    },
    {
      type: "p",
      text: "Sa limite, je l'ai déjà décrite dans [le duel Midjourney contre Nano Banana](/blog/midjourney-vs-nano-banana) : sans indication de style, il penche vers une photo propre et neutre. Tu obtiens exactement ce que tu as décrit, rarement une surprise qui te fait changer d'idée.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Comment écrire un prompt Nano Banana 2 en 5 temps",
    },
    {
      type: "p",
      text: "La règle qui vaut pour toute la famille : **une phrase qui décrit une scène, jamais une liste de mots-clés**. Les prompts du type « coffee label, minimalist, 4k, trending » fonctionnent mal chez Google, parce que ces modèles sont pilotés par un modèle de langage qui comprend la phrase entière. J'écris toujours dans cet ordre :",
    },
    {
      type: "table",
      caption: "Les 5 temps d'un prompt Nano Banana 2, appliqués à l'étiquette de la brûlerie",
      headers: ["Temps", "Ce que tu écris", "Exemple"],
      rows: [
        ["1. Le sujet", "L'objet ou la personne, en une phrase", "Une étiquette rectangulaire pour un sachet de café en papier kraft"],
        ["2. Le style", "La direction graphique et la palette", "Style gravure sur bois, trois couleurs : brique, sauge et crème"],
        ["3. Le texte", "Les mots exacts entre guillemets et leur place", "En haut « Moka Sidamo », en bas « torréfié à Lille »"],
        ["4. Le cadrage", "Vue, fond, ratio et résolution", "Vue de face à plat sur fond blanc, ratio 3:4, 2K"],
        ["5. La retouche", "Une seule correction par message", "Garde tout, mais rends la vague plus fine"],
      ],
    },
    {
      type: "ol",
      items: [
        "Rédige le prompt complet en français, dans l'ordre du tableau, en deux ou trois phrases.",
        "Génère deux ou trois variantes et garde celle dont la composition te plaît, même si le texte est imparfait.",
        "Corrige le texte et les couleurs par petites consignes dans la même conversation.",
        "Une fois l'étiquette validée, renvoie-la comme image de référence pour décliner les autres origines de la gamme.",
        "Exporte dans la résolution dont tu as besoin, pas plus : du 1K suffit pour un visuel web, garde le 4K pour l'impression.",
      ],
    },
    {
      type: "p",
      text: "Exemple de prompt complet pour la première étiquette : « Une étiquette rectangulaire pour un sachet de café en papier kraft, style gravure sur bois en trois couleurs (brique, sauge, crème), avec une vague stylisée qui traverse le centre. En haut, le texte \"Moka Sidamo\" en grandes capitales à empattements ; en bas, \"torréfié à Lille\" en petites lettres. Vue de face, à plat, fond blanc, ratio 3:4. » Ce prompt n'a pas été généré pour l'article : c'est la structure qui compte.",
    },
    {
      type: "p",
      text: "> Pro Tip : écris le texte à afficher exactement comme il doit apparaître, majuscules et accents compris, et limite-toi à deux ou trois blocs de texte par image. Au-delà, le risque de voir apparaître des lettres inventées grimpe vite. Pour d'autres exemples prêts à adapter, pioche dans [les prompts de photo produit pour l'e-commerce](/blog/prompts-photo-produit).",
    },
    {
      type: "p",
      text: "Si tu passes par l'API, les paramètres de résolution et de ratio se règlent dans la configuration de l'image plutôt que dans le texte. La [documentation de Nano Banana 2 sur Google AI Studio](" + FICHE_NB2 + ") liste les valeurs acceptées. Et si tu débutes complètement, commence par [le guide complet de l'image IA](/blog/image-ia-guide-complet) avant de te soucier des identifiants de modèles.",
    },
    {
      type: "h2",
      id: "prix",
      text: "Combien coûte Nano Banana 2 en décembre 2026",
    },
    {
      type: "p",
      text: "Dans l'application Gemini, la génération d'images est gratuite avec des limites que Google ne chiffre pas. D'après [l'aide Gemini sur la création d'images](" + AIDE_IMAGES + "), consultée le 26 décembre 2026, le compte gratuit télécharge en 1K, Google AI Plus, Pro et Ultra en 2K. Tu peux demander jusqu'à quatre images à la fois, dix avec Pro ou Ultra.",
    },
    {
      type: "p",
      text: "Dans l'API, tu paies dès la première image : **pas d'offre gratuite** pour les modèles image, et la fiche de Nano Banana 2 affiche 0,045 $ l'image en 0,5K, 0,067 $ en 1K, 0,101 $ en 2K et 0,151 $ en 4K. Sa remplaçante directe, la 2.1, facture 0,0336 $ en 1K, 0,0504 $ en 2K et 0,113 $ en 4K.",
    },
    {
      type: "gallery",
      caption: "Les grilles de prix de Nano Banana 2 et 2.1 sur Google AI Studio, capturées le 26 décembre 2026.",
      items: [
        {
          src: `${IMG}-prix-nb2.webp`,
          alt: "Tableau de prix de Gemini 3.1 Flash Image dans Google AI Studio : offre gratuite non disponible, 60 dollars le million de jetons image, soit 0,045 dollar l'image en 0.5K, 0,067 en 1K, 0,101 en 2K et 0,151 en 4K",
          caption: "Les prix de Nano Banana 2 dans l'API : pas d'offre gratuite, 0,067 $ l'image en 1K.",
          source: FICHE_NB2,
          capturedAt: CAPTURE,
          width: 1280,
          height: 920,
        },
        {
          src: `${IMG}-prix-nb21.webp`,
          alt: "Tableau de prix de Gemini Nano Banana 2.1 dans Google AI Studio : 30 dollars le million de jetons image, soit 0,0336 dollar l'image en 1K, 0,0504 en 2K et 0,113 en 4K, avec un onglet Batch",
          caption: "Les prix de Nano Banana 2.1 : moitié prix en 1K, et un onglet Batch qui n'existe pas pour la 2.",
          source: FICHE_NB21,
          capturedAt: CAPTURE,
          width: 1280,
          height: 920,
        },
      ],
    },
    {
      type: "p",
      text: "Fais le calcul sur la brûlerie : huit étiquettes, trois variantes chacune, puis deux retouches par étiquette retenue, soit 40 images en 1K. Avec Nano Banana 2, environ 2,70 $. Avec la 2.1 ou la 3, environ 1,35 $. Pour un artisan, la différence se joue à un euro près. Une application qui sort des milliers de visuels par mois paie, elle, le double sur toute sa facture image. Et la 2.1 propose en plus un tarif Batch à moitié prix (0,0168 $ en 1K) pour les traitements non urgents, ce que la fiche de Nano Banana 2 n'affiche pas.",
    },
    {
      type: "h2",
      id: "rester-ou-passer",
      text: "Rester sur Nano Banana 2 ou passer à la 2.1 ou à la 3 ?",
    },
    {
      type: "p",
      text: "Première chose à vérifier : l'identifiant que ton code appelle. La [page des dépréciations de l'API Gemini](" + DEPRECATIONS + ") indique que la version preview, gemini-3.1-flash-image-preview, a été coupée le 25 juin 2026. La version stable, elle, n'a pas de date d'arrêt annoncée, et Google conseille Nano Banana 3 comme remplaçant.",
    },
    {
      type: "screenshot",
      src: `${IMG}-deprecations.webp`,
      alt: "Tableau Nano Banana models de la page Gemini deprecations : gemini-nano-banana-3 sorti le 8 décembre 2026, gemini-nano-banana-2.1 le 6 octobre 2026, gemini-3.1-flash-image le 28 mai 2026 sans date d'arrêt annoncée avec gemini-nano-banana-3 en remplaçant conseillé, et la preview coupée le 25 juin 2026",
      caption:
        "Les modèles Nano Banana dans la page des dépréciations de Google : aucune date d'arrêt pour la version stable de Nano Banana 2, mais un remplaçant déjà désigné.",
      source: DEPRECATIONS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 831,
    },
    {
      type: "p",
      text: "Nano Banana 3 vise surtout la retouche. Sa fiche développeur annonce la transparence native (PNG avec couche alpha), la séparation d'une image en 3 à 6 calques, le découpage d'objets, la retouche par masque et un export SVG dont le texte reste modifiable. Il monte aussi jusqu'en 8K, que le billet de Google décrit comme un agrandissement à partir d'une sortie native en 1K ou 2K.",
    },
    {
      type: "screenshot",
      src: `${IMG}-nb3.webp`,
      alt: "Fiche Gemini Nano Banana 3 dans Google AI Studio : transparence alpha native, décomposition en 3 à 6 calques, segmentation d'objets, agrandissement en 2K, 4K ou 8K, génération SVG en calques et retouche par masque",
      caption:
        "La fiche de Nano Banana 3, sorti le 8 décembre 2026 : l'accent est mis sur la retouche et les calques.",
      source: FICHE_NB3,
      capturedAt: CAPTURE,
      width: 1280,
      height: 742,
    },
    {
      type: "p",
      text: "Dans l'application Gemini, la question est réglée : [le billet de Google du 8 décembre 2026](" + NB3_BLOG + ") indique que tous les utilisateurs de 18 ans et plus ont accès à Nano Banana 3, avec des limites qui varient selon l'abonnement. Pour l'API, je tranche comme ceci.",
    },
    {
      type: "table",
      caption: "Quel modèle Nano Banana choisir selon ta situation (avis de l'auteur, prix du 26/12/2026)",
      headers: ["Ta situation", "Modèle conseillé", "Pourquoi"],
      rows: [
        ["Tu crées dans l'appli Gemini", "Nano Banana 3 (automatique)", "C'est le modèle de l'appli depuis le 8 décembre"],
        ["Tu lances un nouveau projet API", "Nano Banana 3", "Même prix que la 2.1 en 1K, plus d'outils de retouche"],
        ["Tu génères du volume sans calques ni transparence", "Nano Banana 2.1", "Moitié prix par rapport à la 2, tarif Batch disponible"],
        ["Un projet en prod est calé sur la 2 et marche", "Nano Banana 2, le temps de retester", "Pas d'arrêt annoncé, mais tu paies deux fois plus"],
      ],
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qu'on voit encore avec Nano Banana 2",
    },
    {
      type: "h3",
      id: "erreur-mots-cles",
      text: "Écrire un prompt comme pour Stable Diffusion",
    },
    {
      type: "p",
      text: "Symptôme : tu empiles « 8k, masterpiece, ultra detailed, cinematic » et tu obtiens une image générique, voire ces mots écrits dans l'image. Le modèle prend ta liste au pied de la lettre.",
    },
    {
      type: "p",
      text: "Fix concret : décris la scène comme à un photographe, avec le sujet, la lumière et le cadrage dans une vraie phrase. La qualité se règle avec le paramètre de résolution, pas avec des adjectifs.",
    },
    {
      type: "h3",
      id: "erreur-preview",
      text: "Appeler encore l'identifiant preview",
    },
    {
      type: "p",
      text: "Symptôme : un script ou un outil no-code configuré en mars renvoie une erreur depuis l'été. Il appelle gemini-3.1-flash-image-preview, coupé le 25 juin 2026.",
    },
    {
      type: "p",
      text: "Fix concret : remplace l'identifiant par gemini-nano-banana-3 ou gemini-nano-banana-2.1, puis relance tes trois prompts les plus utilisés pour vérifier que le rendu te convient avant de tout basculer.",
    },
    {
      type: "h3",
      id: "erreur-4k",
      text: "Générer en 4K par réflexe",
    },
    {
      type: "p",
      text: "Symptôme : ta facture API grimpe alors que tes visuels finissent en miniature Instagram de 1080 pixels. Avec Nano Banana 2, une image 4K coûte 0,151 $, plus du double d'une image 1K.",
    },
    {
      type: "p",
      text: "Fix concret : fais toutes tes itérations en 1K, puis régénère seulement la version finale dans la taille du support. Pour l'impression d'une étiquette de 10 cm, le 2K suffit largement.",
    },
    {
      type: "h3",
      id: "erreur-declaration",
      text: "Oublier que chaque image est marquée",
    },
    {
      type: "p",
      text: "Symptôme : tu publies une série de visuels sans mention, alors que chaque image générée porte le filigrane invisible SynthID, et que Google ajoute des métadonnées C2PA dans ses applications. Certaines plateformes les lisent et affichent un badge IA à ta place.",
    },
    {
      type: "p",
      text: "Fix concret : déclare toi-même le contenu, en suivant [les règles de chaque plateforme pour signaler un contenu IA](/blog/declarer-contenu-ia-plateformes). Pour une marque, mentionne-le aussi dans ton brief client.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Mon conseil pour 2027",
    },
    {
      type: "p",
      text: "Nano Banana 2 a appris à beaucoup de créateurs à écrire un prompt comme une phrase, avec le texte entre guillemets et une correction à la fois. Garde cette méthode, elle marche à l'identique sur la 2.1 et sur la 3. Le modèle, lui, a été dépassé en dix mois, et dans l'API il n'est plus le bon choix pour démarrer.",
    },
    {
      type: "p",
      text: "Ton prochain pas : reprends un visuel que tu as déjà fait, écris-le avec les cinq temps du tableau et teste-le dans Gemini. Si tu hésites encore entre les modèles de Google et les autres outils, [le comparatif des meilleurs générateurs d'images IA](/blog/meilleurs-generateurs-images-ia-2026) t'aide à trancher, et [le guide Gemini pour les créateurs](/blog/gemini-createurs-guide) montre tout ce que l'appli fait autour de l'image.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à prompter n'importe quel modèle",
      text: "Les modèles changent tous les deux mois, la méthode reste. Dans ma formation IA gratuite, on travaille la description de scène, la cohérence d'une série et la retouche par étapes, sur les outils du moment.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 26 décembre 2026 le billet de Google du 26 février 2026 sur Nano Banana 2, les fiches développeur de Gemini 3.1 Flash Image, Nano Banana 2.1 et Nano Banana 3 sur Google AI Studio (prix compris), la page des dépréciations de l'API Gemini, le billet de Google du 8 décembre 2026 sur Nano Banana 3 et l'aide Gemini sur la création d'images. Les captures ont été prises le même jour ; le bandeau cookies a été rogné, sans l'accepter.",
        "Les prix sont ceux de l'API, en dollars, hors taxes. Je n'ai pas relevé les prix de Nano Banana et Nano Banana Pro sur leurs propres fiches. Le billet de lancement parle de cinq personnages et 14 objets ; la fiche de la 2.1 parle de 14 images de référence. La brûlerie et ses étiquettes sont un exemple construit, aucune image n'a été générée pour elles.",
      ],
      teste: [
        "Lecture des fiches officielles et relevé des prix affichés",
        "Calcul du coût d'une série de 40 images selon le modèle",
      ],
      nonTeste: [
        "Génération d'images avec Nano Banana 2 pour cet article",
        "Comparaison visuelle entre les versions 2, 2.1 et 3",
      ],
      sources: [
        { label: "Google, Nano Banana 2 (Naina Raisinghani, 26/02/2026)", href: ANNONCE },
        { label: "Google AI Studio, fiche Gemini 3.1 Flash Image", href: FICHE_NB2 },
        { label: "Google AI Studio, fiche Nano Banana 2.1", href: FICHE_NB21 },
        { label: "Google AI Studio, fiche Nano Banana 3", href: FICHE_NB3 },
        { label: "Google AI Studio, dépréciations des modèles Gemini", href: DEPRECATIONS },
        { label: "Google, Nano Banana 3 dans l'appli Gemini (08/12/2026)", href: NB3_BLOG },
        { label: "Aide Gemini, créer et modifier des images", href: AIDE_IMAGES },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-26 -->
