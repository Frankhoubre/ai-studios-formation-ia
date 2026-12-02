import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-02";
const IMG = "/images/articles/restaurer-video-ancienne-ia";
const TOPAZ_DOC = "https://docs.topazlabs.com/topaz-video/filters/enhancement";
const TOPAZ_VIDEO = "https://www.topazlabs.com/topaz-video";
const RESOLVE = "https://www.blackmagicdesign.com/products/davinciresolve/studio";
const FFMPEG = "https://ffmpeg.org/ffmpeg-filters.html#bwdif";
const WIKI_SUPER8 = "https://fr.wikipedia.org/wiki/Super_8";
const WIKI_ENTRELACEMENT = "https://fr.wikipedia.org/wiki/Entrelacement_(vid%C3%A9o)";

const FAQ = [
  {
    question: "L'IA peut-elle vraiment restaurer une vieille cassette VHS ?",
    answer:
      "Elle peut désentrelacer l'image, réduire le bruit, atténuer les halos et agrandir la définition. Elle ne retrouve pas une information que la cassette a perdue : quand un visage tient sur quelques pixels, le modèle invente des détails plausibles. Le résultat est plus net et plus agréable à regarder, mais ce que tu vois n'est plus tout à fait l'enregistrement d'origine.",
  },
  {
    question: "Dans quel ordre faire les étapes de restauration ?",
    answer:
      "Numérisation et copie de sécurité d'abord, puis désentrelacement, nettoyage (poussières, scintillement, bruit), stabilisation, et agrandissement en dernier. Agrandir une image encore entrelacée ou bruitée revient à agrandir ses défauts avec elle.",
  },
  {
    question: "Existe-t-il une solution gratuite pour restaurer une vidéo ancienne ?",
    answer:
      "Pour le désentrelacement, oui : le filtre bwdif de FFmpeg, gratuit et open source, fait un désentrelacement adaptatif au mouvement. Les outils de nettoyage plus poussés (retrait de poussières, anti-scintillement, réduction de bruit UltraNR) sont dans la version payante de DaVinci Resolve, et les modèles spécialisés VHS sont dans Topaz Video, payant lui aussi.",
  },
  {
    question: "Combien coûtent Topaz Video et DaVinci Resolve Studio ?",
    answer:
      "Le 2 décembre 2026, la page de Topaz Video affichait l'offre Personal à 299 $ par an, ramenée à 254 $ la première année pendant la promotion Black Friday. DaVinci Resolve Studio était affiché à 295 $ sur le site de Blackmagic Design, en achat unique. Ces prix bougent souvent, vérifie-les avant d'acheter.",
  },
  {
    question: "Pourquoi mon film Super 8 numérisé paraît accéléré ?",
    answer:
      "Le Super 8 se tournait souvent à 18 images par seconde, d'après Wikipédia. Si ton fichier est lu à 25 images par seconde sans conversion, chaque seconde filmée passe en 0,72 seconde : les gens marchent trop vite. Il faut déclarer la bonne cadence dans ton logiciel, puis éventuellement interpoler des images intermédiaires.",
  },
  {
    question: "Faut-il coloriser une vidéo noir et blanc avec l'IA ?",
    answer:
      "C'est un choix, pas une étape de restauration. La couleur ajoutée est une proposition du modèle, pas la couleur réelle de la scène. Si tu le fais, garde la version noir et blanc restaurée à côté, et dis à ceux qui regardent que la couleur a été ajoutée.",
  },
];

export const restaurerVideoAncienneIa: Article = {
  title: "Restaurer une vieille vidéo avec l'IA : VHS et Super 8",
  slug: "restaurer-video-ancienne-ia",
  description:
    "Désentrelacer, nettoyer, stabiliser, agrandir : la méthode dans le bon ordre pour restaurer une VHS ou un Super 8 avec l'IA, outils gratuits et payants compris.",
  excerpt:
    "Une cassette VHS de famille ou une bobine Super 8 se restaure dans un ordre précis. Voici la méthode, les outils (FFmpeg, DaVinci Resolve, Topaz Video) et les pièges qui abîment l'image.",
  category: "ia-video",
  tags: ["restauration vidéo", "vhs", "super 8", "désentrelacement", "topaz video", "davinci resolve"],
  date: "2026-12-02",
  updatedAt: "2026-12-02",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/restaurer-video-ancienne-ia.webp",
  imageAlt:
    "Dans une petite boutique de numérisation un jour de pluie, une technicienne examine un film Super 8 pendant qu'un client pose une boîte de cassettes VHS sur le comptoir, devant un vieux téléviseur qui affiche un anniversaire",
  keywords: [
    "restaurer vidéo ia",
    "améliorer vieille vidéo",
    "restaurer cassette vhs",
    "restauration super 8 ia",
    "désentrelacer vidéo",
  ],
  relatedSlugs: ["restaurer-coloriser-photo-ia", "upscale-video-ia", "animer-photo-ia"],
  howTo: {
    name: "Restaurer une vieille vidéo VHS ou Super 8 avec l'IA",
    totalTime: "PT3H",
    steps: [
      {
        name: "Numériser et garder une copie intacte",
        text: "Capture la cassette ou fais scanner la bobine, puis range le fichier brut à part et ne travaille que sur une copie.",
        anchor: "etape-numeriser",
      },
      {
        name: "Désentrelacer",
        text: "Pour une VHS, transforme les demi-images entrelacées en images complètes avec bwdif dans FFmpeg, un modèle Dione dans Topaz Video ou le désentrelacement de DaVinci Resolve Studio.",
        anchor: "etape-desentrelacer",
      },
      {
        name: "Nettoyer poussières, scintillement et bruit",
        text: "Retire les poussières et le scintillement, puis réduis le bruit avec modération en vérifiant les visages.",
        anchor: "etape-nettoyer",
      },
      {
        name: "Stabiliser et corriger la cadence",
        text: "Stabilise les plans tremblés et déclare la bonne cadence du Super 8 avant toute interpolation.",
        anchor: "etape-stabiliser",
      },
      {
        name: "Agrandir en dernier",
        text: "Agrandis la définition seulement sur une image propre, puis compare avec la copie d'origine en mouvement.",
        anchor: "etape-agrandir",
      },
    ],
  },
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as retrouvé une cassette VHS de 1994 dans un carton, tu l'as fait numériser, et sur ta télé 4K l'image est un désastre :** des lignes en dents de peigne dès que quelqu'un bouge, de la neige partout, des visages baveux. Les outils d'IA peuvent rattraper une bonne partie de ces défauts, à condition de les passer dans le bon ordre.",
    },
    {
      type: "p",
      text: "Dans ce tutoriel, tu vas voir les cinq étapes d'une restauration propre, d'une VHS comme d'une bobine Super 8 : numériser, désentrelacer, nettoyer, stabiliser, agrandir. Pour chaque étape, je te donne une option gratuite quand elle existe, et ce que proposent DaVinci Resolve Studio et Topaz Video, dont j'ai relu les pages officielles le 2 décembre 2026.",
    },
    {
      type: "p",
      text: "Fil rouge : un anniversaire filmé au caméscope en 1994 et une bobine Super 8 de vacances des années 1970. Ce sont des exemples construits pour l'article, aucune vidéo n'a été restaurée pour l'écrire. Si tu veux traiter des photos de famille, la méthode est dans le guide pour [restaurer et coloriser une vieille photo](/blog/restaurer-coloriser-photo-ia). Ici, on parle d'images qui bougent, et c'est là que tout se complique.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Pourquoi une vieille vidéo ne se restaure pas comme une photo",
    },
    {
      type: "h3",
      id: "entrelacement",
      text: "La VHS est entrelacée, et ça change tout",
    },
    {
      type: "p",
      text: "Une vidéo analogique européenne ne contient pas des images complètes. D'après [l'article Wikipédia sur l'entrelacement](https://fr.wikipedia.org/wiki/Entrelacement_(vid%C3%A9o)), la télévision à 625 lignes envoie 50 demi-images par seconde, chacune faite des lignes paires ou des lignes impaires. Sur un vieux téléviseur, l'œil ne voyait rien. Sur un écran moderne, les deux moitiés prises à un cinquantième de seconde d'écart se superposent, et tout ce qui bouge prend cet effet de peigne.",
    },
    {
      type: "p",
      text: "Conséquence directe : **le désentrelacement passe avant tout le reste.** Un modèle de débruitage ou d'agrandissement qui reçoit une image en peigne prend les dents pour du détail et les renforce.",
    },
    {
      type: "h3",
      id: "temps",
      text: "Chaque image doit ressembler à la suivante",
    },
    {
      type: "p",
      text: "Sur une photo, l'IA peut inventer un peu de texture dans un visage, personne ne le verra. Sur une vidéo, elle invente cette texture 25 fois par seconde, et pas toujours de la même façon. Le visage de ta tante se met à grouiller, les cheveux scintillent. On en parle en détail dans l'article sur l'[upscale vidéo et la cohérence temporelle](/blog/upscale-video-ia) : un outil vidéo sérieux regarde aussi les images voisines quand il en traite une.",
    },
    {
      type: "p",
      text: "Le Super 8 pose un autre problème, la cadence. La page [Wikipédia du Super 8](https://fr.wikipedia.org/wiki/Super_8) rappelle que le format a été lancé par Kodak en 1965 et que les caméras tournaient à 18 ou à 24 images par seconde.",
    },
    {
      type: "screenshot",
      src: `${IMG}-wikipedia-super8.webp`,
      alt: "Article Wikipédia en français sur le Super 8 : format lancé par Kodak en 1965 pour le cinéma amateur, chargeurs de 15 mètres qui durent environ 2 min 40 s à 24 images par seconde ou 3 min 30 s à 18 images par seconde",
      caption: "Article Wikipédia « Super 8 », passages sur le lancement par Kodak en 1965 et les deux cadences de tournage. Capture du 2 décembre 2026.",
      source: WIKI_SUPER8,
      capturedAt: CAPTURE,
      width: 1280,
      height: 817,
    },
    {
      type: "p",
      text: "Une bobine tournée à 18 images par seconde et lue à 25 dure 28 % de moins, donc tout le monde marche trop vite. Ce défaut-là, aucune IA ne le corrige à ta place si tu ne déclares pas la bonne cadence.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Restaurer une vidéo ancienne en 5 étapes",
    },
    {
      type: "table",
      caption: "Quel outil pour quel défaut (fonctions relues sur les pages officielles le 2 décembre 2026)",
      headers: ["Défaut", "Ce que tu vois", "Option gratuite", "Option payante"],
      rows: [
        ["Entrelacement (VHS, Hi8, DV)", "Dents de peigne sur tout ce qui bouge", "Filtre bwdif de FFmpeg", "Modèles Dione de Topaz Video, désentrelacement de Resolve Studio"],
        ["Bruit et neige", "Grain qui fourmille, couleurs qui bavent", "Rien de vraiment équivalent", "UltraNR dans Resolve Studio, Proteus ou Iris dans Topaz Video"],
        ["Poussières et scintillement (film)", "Points blancs, luminosité qui pulse", "Rien de vraiment équivalent", "Dust busting, dirt removal et de-flicker dans Resolve Studio"],
        ["Image qui tremble", "Caméra à l'épaule secouée", "Stabilisateur de ton logiciel de montage", "Stabilisation de Topaz Video"],
        ["Définition trop faible", "Image floue sur une grande télé", "Mise à l'échelle classique du logiciel de montage", "SuperScale dans Resolve Studio, modèles d'agrandissement de Topaz Video"],
      ],
    },
    {
      type: "h3",
      id: "etape-numeriser",
      text: "Étape 1 : numériser, puis ne plus jamais toucher au fichier brut",
    },
    {
      type: "p",
      text: "Toute la suite dépend de la capture. Un magnétoscope en bon état, une tête propre, un câble correct : c'est là que se joue la qualité, avant n'importe quel modèle. Si tu passes par un labo, demande un fichier le moins compressé possible plutôt qu'un MP4 léger, et pour un film Super 8, demande à quelle cadence il a été scanné.",
    },
    {
      type: "p",
      text: "Ensuite, copie le fichier brut sur un deuxième disque et oublie-le. Tu travailleras toujours sur une copie. Les modèles progressent vite, et dans deux ans tu voudras peut-être tout refaire à partir de l'original.",
    },
    {
      type: "h3",
      id: "etape-desentrelacer",
      text: "Étape 2 : désentrelacer la VHS",
    },
    {
      type: "p",
      text: "L'option gratuite s'appelle bwdif, un filtre de FFmpeg. La [documentation officielle de FFmpeg](https://ffmpeg.org/ffmpeg-filters.html#bwdif) le décrit comme un désentrelacement adaptatif au mouvement, et précise que son mode par défaut sort une image complète pour chaque demi-image. Ta VHS en 50 demi-images par seconde devient donc une vidéo à 50 images pleines, avec des mouvements très doux.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ffmpeg-bwdif.webp`,
      alt: "Documentation officielle de FFmpeg, section 11.19 bwdif : désentrelacement adaptatif au mouvement basé sur yadif, avec les paramètres mode (send_frame ou send_field, par défaut send_field) et parity (tff, bff ou auto)",
      caption: "Documentation des filtres FFmpeg, section bwdif (Bob Weaver Deinterlacing Filter). Capture du 2 décembre 2026.",
      source: FFMPEG,
      capturedAt: CAPTURE,
      width: 1280,
      height: 817,
    },
    {
      type: "quote",
      text: "ffmpeg -i anniversaire-1994.avi -vf bwdif=mode=send_field:parity=auto -c:v ffv1 anniversaire-1994-desentrelace.mkv",
    },
    {
      type: "p",
      text: "Cette ligne garde la détection automatique de l'ordre des trames et enregistre le résultat en FFV1, un codec sans perte, pour ne rien abîmer avant les étapes suivantes. Le fichier sera lourd, c'est normal.",
    },
    {
      type: "p",
      text: "Côté payant, la documentation de Topaz Video consacre une famille entière aux sources entrelacées, les modèles Dione, qui désentrelacent et agrandissent en une seule passe. Dione TV vise justement nos cassettes.",
    },
    {
      type: "screenshot",
      src: `${IMG}-topaz-dione.webp`,
      alt: "Documentation de Topaz Video, filtre Enhancement : le modèle Dione TV est entraîné pour les vidéos analogiques des anciens téléviseurs, caméscopes, DVD et contenus SD en 480i ou 576i, avec un traitement supplémentaire des halos",
      caption: "Documentation officielle de Topaz Video, filtre Enhancement, description du modèle Dione TV. Capture du 2 décembre 2026.",
      source: TOPAZ_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 817,
    },
    {
      type: "p",
      text: "D'après cette page, Dione TV est entraîné pour les vidéos analogiques de vieux téléviseurs, caméscopes et DVD en 480i ou 576i, avec un traitement des halos en plus. Dione DV vise les formats numériques DV et DVCAM. La doc conseille d'ailleurs de passer ta vidéo dans les trois variantes Dione et de comparer, ce qui est le bon réflexe.",
    },
    {
      type: "h3",
      id: "etape-nettoyer",
      text: "Étape 3 : nettoyer sans transformer les visages en cire",
    },
    {
      type: "p",
      text: "Pour le film, la page de [DaVinci Resolve Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) liste des outils de restauration réservés à la version payante : retrait de saletés, dust busting et anti-scintillement, plus la réduction de bruit UltraNR et le désentrelacement.",
    },
    {
      type: "screenshot",
      src: `${IMG}-resolve-restauration.webp`,
      alt: "Page officielle de DaVinci Resolve Studio, section More Resolve FX : plus de 45 effets supplémentaires, dont des outils de restauration d'image pour retirer saletés et poussières et supprimer le scintillement",
      caption: "Page DaVinci Resolve Studio de Blackmagic Design, section More Resolve FX avec les outils de restauration. Capture du 2 décembre 2026.",
      source: RESOLVE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 817,
    },
    {
      type: "p",
      text: "Pour la VHS, Topaz propose Proteus, décrit dans sa doc comme un modèle général qui excelle sur le bruit des sources de qualité basse à moyenne, et Iris, entraîné pour récupérer les visages sur ce type de source. **Règle d'or : baisse le curseur de débruitage jusqu'à revoir un peu de grain.** Une vidéo de 1994 trop lisse ressemble à un jeu vidéo. Si tu as tout effacé, Topaz a même un réglage pour rajouter du bruit, et l'article sur le [grain pellicule](/blog/rendu-pellicule-grain-film-ia) explique pourquoi un peu de texture rend une image crédible.",
    },
    {
      type: "h3",
      id: "etape-stabiliser",
      text: "Étape 4 : stabiliser et remettre la bonne cadence",
    },
    {
      type: "p",
      text: "En 1994, on filmait caméscope à bout de bras, et l'image tremble. Topaz Video liste la stabilisation et l'interpolation d'images parmi ses fonctions, et la plupart des logiciels de montage ont un stabilisateur de base. Stabiliser recadre forcément un peu les bords : vérifie que personne n'a la tête coupée.",
    },
    {
      type: "p",
      text: "Pour le Super 8, déclare d'abord la vraie cadence (18 ou 24 images par seconde) dans ton logiciel, puis décide si tu veux interpoler. L'interpolation fabrique des images intermédiaires pour passer à 25 ou 50 images par seconde sans accélérer. Mon avis : sur un film de famille, une interpolation légère suffit. Pousser à 50 images par seconde donne un rendu très lisse qui ne ressemble plus du tout à du film.",
    },
    {
      type: "h3",
      id: "etape-agrandir",
      text: "Étape 5 : agrandir, et seulement à la fin",
    },
    {
      type: "p",
      text: "Une VHS PAL fait 576 lignes. La passer en Full HD reste raisonnable, la passer en 4K revient surtout à demander au modèle d'inventer. Resolve Studio propose SuperScale, Topaz a ses propres modèles d'agrandissement, et le détail des méthodes est dans l'article sur l'[upscale vidéo](/blog/upscale-video-ia). Compare toujours le résultat avec ta copie d'origine en lecture, pas sur une image arrêtée.",
    },
    {
      type: "p",
      text: "> Pro Tip : avant de lancer le traitement complet, exporte un extrait de 20 secondes qui contient un visage en gros plan et un mouvement rapide. Teste tes réglages dessus. Ce sont les deux cas où un mauvais réglage se voit tout de suite, et tu évites de passer une nuit de calcul sur une heure de cassette pour rien.",
    },
    {
      type: "p",
      text: "Pour le montage final (titres, musique, découpage des meilleurs moments), le comparatif [CapCut ou DaVinci Resolve](/blog/monter-video-ia-capcut-davinci) t'aide à choisir l'outil.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui abîment une restauration",
    },
    {
      type: "h3",
      id: "piege-ordre",
      text: "Agrandir avant de désentrelacer",
    },
    {
      type: "p",
      text: "Symptôme : la vidéo en 4K garde des dents de peigne, plus grandes et plus nettes qu'avant. L'agrandissement a traité l'entrelacement comme du détail à préserver. Fix concret : repars de ta copie, désentrelace d'abord, agrandis ensuite. Ou utilise un modèle qui fait les deux en une passe, comme les Dione de Topaz.",
    },
    {
      type: "h3",
      id: "piege-cire",
      text: "Débruiter jusqu'au visage en plastique",
    },
    {
      type: "p",
      text: "Symptôme : la peau devient lisse comme une poupée, les rides et les cheveux disparaissent, mamie a trente ans de moins et ne se ressemble plus. Fix concret : baisse la force du débruitage, teste plusieurs modèles sur ton extrait de 20 secondes, et accepte un peu de grain. Pour la famille, un visage reconnaissable vaut mieux qu'une image parfaite.",
    },
    {
      type: "h3",
      id: "piege-trames",
      text: "Se tromper d'ordre de trames",
    },
    {
      type: "p",
      text: "Symptôme : après désentrelacement, les mouvements avancent par saccades, comme si l'image faisait un pas en arrière toutes les deux images. Le filtre a lu les demi-images dans le mauvais ordre. Fix concret : force l'autre ordre (paramètre parity=tff ou bff dans FFmpeg, réglage Field order dans Topaz) et compare les deux sur un mouvement rapide.",
    },
    {
      type: "h3",
      id: "piege-master",
      text: "Écraser le fichier d'origine",
    },
    {
      type: "p",
      text: "Symptôme : six mois plus tard, un meilleur modèle sort, et tu n'as plus que ta version restaurée, déjà compressée, déjà lissée. Fix concret : deux copies du fichier brut sur deux supports différents, et un nom de fichier qui dit clairement ce qui est l'original. Les cassettes elles-mêmes continuent de vieillir, la numérisation est souvent ta seule chance.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par quoi commencer ce week-end",
    },
    {
      type: "p",
      text: "Prends une seule cassette, la plus précieuse. Fais-la numériser proprement, mets le fichier brut de côté, puis passe un extrait de 20 secondes dans bwdif avec FFmpeg. Si le résultat te suffit, tu as fait l'essentiel sans dépenser un euro. Pour aller plus loin sur le bruit et les visages, juge les outils payants sur ce même extrait avant de sortir la carte bancaire.",
    },
    {
      type: "p",
      text: "Et si tu as aussi des photos de la même époque, tu peux leur donner un peu de mouvement avec la méthode pour [animer une photo avec l'IA](/blog/animer-photo-ia), en sachant que là, on passe de la restauration à l'invention.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à fabriquer des images, pas seulement à les réparer",
      text: "Dans ma formation IA gratuite, on part d'une idée, on écrit le scénario, on fait le storyboard et on génère les plans en vidéo. Les réflexes de cet article (garder l'original, tester sur un extrait, juger en mouvement) servent aussi là.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 2 décembre 2026 la documentation du filtre Enhancement de Topaz Video (modèles Dione DV, Dione TV et Dione Dehalo pour les sources entrelacées, Proteus et Iris pour le bruit et les visages, réglages Add noise et Field order), la page produit de Topaz Video (offre Personal à 299 $ par an, 254 $ la première année en promotion Black Friday, fonctions stabilisation et interpolation), la page DaVinci Resolve Studio de Blackmagic Design (295 $, outils de restauration dirt removal, dust busting et de-flickering, UltraNR, SuperScale, désentrelacement), la documentation FFmpeg du filtre bwdif et les articles Wikipédia en français sur le Super 8 et l'entrelacement.",
        "Les captures ont été prises le même jour sans accepter de cookies. L'anniversaire de 1994 et la bobine de vacances sont des exemples construits pour l'article : aucune vidéo n'a été restaurée, aucun résultat de traitement n'est montré ni décrit comme observé.",
      ],
      teste: ["Lecture des pages officielles citées et relevé des fonctions de restauration de chaque outil"],
      nonTeste: [
        "La qualité réelle des modèles Dione, Proteus et Iris sur une cassette",
        "Les outils de restauration de DaVinci Resolve Studio sur un film Super 8",
        "La commande FFmpeg de l'article sur un fichier réel",
        "Les temps de calcul selon la machine",
      ],
      sources: [
        { label: "Topaz Labs, documentation Topaz Video, filtre Enhancement (relue le 02/12/2026)", href: TOPAZ_DOC },
        { label: "Topaz Labs, page produit Topaz Video et prix (relue le 02/12/2026)", href: TOPAZ_VIDEO },
        { label: "Blackmagic Design, DaVinci Resolve Studio (relue le 02/12/2026)", href: RESOLVE },
        { label: "FFmpeg, documentation des filtres, bwdif (relue le 02/12/2026)", href: FFMPEG },
        { label: "Wikipédia, Super 8 (relu le 02/12/2026)", href: WIKI_SUPER8 },
        { label: "Wikipédia, Entrelacement (vidéo) (relu le 02/12/2026)", href: WIKI_ENTRELACEMENT },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-02 -->
