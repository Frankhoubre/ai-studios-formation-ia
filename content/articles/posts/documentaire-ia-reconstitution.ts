import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-08";
const IMG = "/images/articles/documentaire-ia-reconstitution";
const APA = "https://www.archivalproducersalliance.com/genai-guidelines";
const APA_PDF = "https://drive.google.com/file/d/1WS4iZ2Wi_wft5x54RG-hYb45sf10W8nV/view";
const APA_TRAD = "https://www.archivalproducersalliance.com/bestpractices-translations";
const ROADRUNNER = "https://en.wikipedia.org/wiki/Roadrunner:_A_Film_About_Anthony_Bourdain";
const WARHOL = "https://en.wikipedia.org/wiki/The_Andy_Warhol_Diaries_(TV_series)";
const WARHOL_SMITHSONIAN =
  "https://www.smithsonianmag.com/smart-news/an-ai-generated-andy-warhol-reads-his-diary-to-you-in-new-documentary-180979658/";
const CHECHNYA = "https://en.wikipedia.org/wiki/Welcome_to_Chechnya";
const JENNIFER = "https://en.wikipedia.org/wiki/What_Jennifer_Did";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";

const FAQ = [
  {
    question: "A-t-on le droit d'utiliser l'IA dans un documentaire ?",
    answer:
      "Oui, aucune règle n'interdit l'IA dans un documentaire. Ce qui pose problème, c'est de faire passer une image, une voix ou une scène fabriquée pour une vraie archive. En Europe, l'article 50 de l'AI Act impose de signaler un deepfake, c'est-à-dire un contenu généré qui ressemble à une personne, un lieu ou un événement réel et qui pourrait passer pour authentique. Un documentaire n'est pas une fiction : la mention doit être claire.",
  },
  {
    question: "Qu'est-ce que le guide de l'Archival Producers Alliance ?",
    answer:
      "C'est un guide de bonnes pratiques publié en septembre 2024 par l'Archival Producers Alliance, une association américaine de documentalistes et de chercheurs d'archives. Il tient sur quatre principes : la valeur des sources primaires, la transparence, les questions juridiques et l'éthique des simulations humaines. Une traduction française faite par des humains est disponible sur leur site.",
  },
  {
    question: "Peut-on animer une photo d'archive avec l'IA ?",
    answer:
      "Techniquement oui, mais tu changes ce que l'archive dit. Le guide de l'APA prend cet exemple précis : transformer une photo en image animée peut laisser croire qu'une caméra était présente alors qu'il n'y en avait pas. Si tu le fais, change le cadre ou le format, et ajoute une mention sur l'image elle-même.",
  },
  {
    question: "Peut-on cloner la voix d'une personne décédée pour un documentaire ?",
    answer:
      "Deux films américains montrent les deux issues. La série The Andy Warhol Diaries (Netflix, 2022) a obtenu l'autorisation de l'Andy Warhol Foundation et l'a annoncé à l'écran. Le film Roadrunner (2021) a fait dire trois passages à une voix clonée d'Anthony Bourdain sans prévenir le public, et la polémique a éclaté. Il te faut une autorisation écrite des ayants droit et une annonce visible.",
  },
  {
    question: "Comment signaler une reconstitution IA au spectateur ?",
    answer:
      "Sur l'image elle-même, pas seulement au générique, parce que les documentaires sont souvent vus en extraits. Le guide de l'APA propose un bandeau ou un logo en incrustation, un cadre ou un format différent, une colorimétrie propre aux images générées, puis une mention en début ou fin de programme et dans les supports promotionnels.",
  },
  {
    question: "L'IA peut-elle protéger l'identité d'un témoin ?",
    answer:
      "C'est un des usages les plus défendables. Le documentaire Welcome to Chechnya (2020) de Monsieur David France a remplacé les visages des réfugiés grâce à l'IA, pour garder les émotions sans exposer les témoins. Le film a été le premier documentaire présélectionné pour l'Oscar des effets visuels, selon Wikipédia.",
  },
];

export const documentaireIaReconstitution: Article = {
  title: "Documentaire et IA : reconstitutions et archives",
  slug: "documentaire-ia-reconstitution",
  description:
    "Documentaire et IA : ce qu'on peut reconstituer, ce qu'il faut signaler, quatre films qui servent de repères et la méthode pour garder la confiance du public.",
  excerpt:
    "L'IA peut protéger un témoin, faire lire un journal par la voix de son auteur ou combler un trou dans les archives. Elle peut aussi salir un film pour toujours. La frontière tient à une seule question : le spectateur sait-il ce qui est fabriqué ?",
  category: "ia-video",
  tags: ["documentaire", "archives", "reconstitution", "éthique", "deepfake", "voix clonée"],
  date: "2026-12-08",
  updatedAt: "2026-12-08",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/documentaire-ia-reconstitution.webp",
  imageAlt:
    "Dans la salle de lecture d'un centre d'archives, une documentaliste compare une photo d'époque sortie d'une boîte avec le même plan affiché sur l'écran d'une monteuse",
  keywords: [
    "documentaire ia",
    "reconstitution ia documentaire",
    "archives ia",
    "éthique ia documentaire",
    "voix clonée documentaire",
  ],
  relatedSlugs: ["restaurer-video-ancienne-ia", "creer-film-ia", "deepfake-createur-droit"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Dans un documentaire, une image générée devient un problème le jour où tu oublies de le dire.** Une reconstitution générée qu'on annonce reste une reconstitution. La même image glissée sans mention au milieu de vraies archives devient une fausse archive, et elle peut circuler pendant des années.",
    },
    {
      type: "p",
      text: "Dans cet article, je pars de quatre films qui ont utilisé l'IA (ou qu'on a soupçonnés de l'avoir fait) et du guide publié en septembre 2024 par l'Archival Producers Alliance, une association américaine de chercheurs d'archives. À la fin, tu as une méthode en six étapes pour reconstituer sans tromper ton public.",
    },
    {
      type: "p",
      text: "Je fais de la fiction avec l'IA, Lost Garden en tête. En fiction, tout est fabriqué et le public le sait. Le documentaire repose sur une promesse inverse : ce qu'on te montre comme vrai est vrai. C'est cette promesse qu'on protège ici.",
    },
    { type: "h2", id: "core-concepts", text: "Archive, restauration, reconstitution : trois choses différentes" },
    {
      type: "h3",
      id: "archive-source-primaire",
      text: "L'archive a un auteur, une date et une intention",
    },
    {
      type: "p",
      text: "Une photo de 1962, quelqu'un l'a prise, à un endroit précis, pour une raison précise. On peut discuter son cadrage, son parti pris, ce qu'elle cache. Le guide de l'APA appelle ça la valeur des sources primaires. Une image générée, elle, sort d'un mélange de millions d'images dont personne ne connaît l'origine : elle a l'air d'une preuve, sans personne pour en répondre.",
    },
    {
      type: "p",
      text: "Le guide précise aussi ce qu'il ne vise pas : la retouche légère, la restauration et l'agrandissement d'une archive existante. Nettoyer un film Super 8 ou débruiter une VHS ne change pas ce que l'image raconte. Si c'est ton cas, mon tutoriel pour [restaurer une vidéo ancienne avec l'IA](/blog/restaurer-video-ancienne-ia) suffit, en gardant le master d'origine intact.",
    },
    {
      type: "screenshot",
      src: `${IMG}-apa.webp`,
      alt: "Page GenAI Guidelines du site de l'Archival Producers Alliance, avec le logo APA sur fond jaune, les boutons Read the Guidelines et Translations of Guidelines, et une citation de cinéastes documentaires",
      caption: "Page du guide de l'Archival Producers Alliance sur l'IA générative en documentaire. Capture du 8 décembre 2026.",
      source: APA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "reconstitution-moins-chere",
      text: "La reconstitution existait avant l'IA, elle coûte juste moins cher",
    },
    {
      type: "p",
      text: "Les documentaires reconstituent depuis toujours : un comédien de dos, une rue filmée de nuit, une maquette. Le guide de l'APA place l'IA dans la continuité de ces pratiques, avec une différence qui change tout : générer une scène prend quelques minutes et presque rien en budget. Quand une reconstitution coûtait trois jours de tournage, on réfléchissait avant. Aujourd'hui on peut en faire vingt dans l'après-midi.",
    },
    {
      type: "p",
      text: "D'où leur recommandation, que je trouve juste : traiter chaque image générée avec le même soin qu'une reconstitution tournée. Tu vérifies l'époque, les costumes, la lumière, et c'est un humain qui décide si le plan reste.",
    },
    { type: "h2", id: "quatre-films", text: "Quatre documentaires qui servent de repères" },
    {
      type: "p",
      text: "Je les ai choisis parce qu'ils couvrent quatre situations : protéger, cacher, annoncer, être soupçonné. La technique change peu d'un film à l'autre. Ce qui change, c'est ce que savait le spectateur.",
    },
    {
      type: "table",
      caption: "Quatre documentaires et leur usage de l'IA (sources relues le 8 décembre 2026)",
      headers: ["Film", "Ce que l'IA fait", "Le public est prévenu ?", "Ce qu'on en retient"],
      rows: [
        ["Welcome to Chechnya (2020)", "Remplace les visages des témoins", "Oui, c'est le principe du film", "Protéger sans effacer l'émotion"],
        ["Roadrunner (2021)", "Fait lire trois passages par une voix clonée d'Anthony Bourdain", "Non, révélé en interview", "Le secret a fait le scandale"],
        ["The Andy Warhol Diaries (2022)", "Fait lire le journal de Warhol par une voix synthétique", "Oui, avec l'accord de la fondation", "Annoncer change tout"],
        ["What Jennifer Did (2024)", "Soupçonnée d'images retouchées ou générées", "Le producteur nie toute IA", "Le doute suffit à abîmer un film"],
      ],
    },
    {
      type: "h3",
      id: "welcome-to-chechnya",
      text: "Welcome to Chechnya : l'IA pour protéger",
    },
    {
      type: "p",
      text: "Monsieur David France voulait filmer des réfugiés LGBT fuyant la Tchétchénie sans les mettre en danger. Le flou, l'ombre ou des comédiens ne lui suffisaient pas : il voulait de vrais visages et de vraies émotions. Il a donc fait remplacer les visages des témoins grâce à l'IA et à des effets visuels, avec un montage fait dans une salle sans fenêtre pour que les images ne circulent jamais sur Internet. Le film est sorti en 2020 chez HBO et a été le premier documentaire présélectionné pour l'Oscar des effets visuels, selon [la page Wikipédia du film](https://en.wikipedia.org/wiki/Welcome_to_Chechnya).",
    },
    {
      type: "screenshot",
      src: `${IMG}-chechnya.webp`,
      alt: "Section Production de la page Wikipédia anglaise de Welcome to Chechnya, qui explique le tournage en caméras cachées et le remplacement des visages par intelligence artificielle, avec l'affiche du film à droite",
      caption: "Page Wikipédia de Welcome to Chechnya, section Production. Capture du 8 décembre 2026.",
      source: CHECHNYA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "roadrunner-warhol",
      text: "Roadrunner et Warhol : la même technique, deux réceptions",
    },
    {
      type: "p",
      text: "En juillet 2021, Monsieur Morgan Neville explique à Madame Helen Rosner, du New Yorker, qu'il a fait générer la voix d'Anthony Bourdain pour lui faire lire des phrases qu'il avait écrites sans jamais les prononcer, dont un mail à un ami. Trois passages au total, sans mention dans le film. Il assure avoir eu la bénédiction des ayants droit. Madame Ottavia Busia, ex-femme de Bourdain et exécutrice de sa succession, dément publiquement avoir été consultée.",
    },
    {
      type: "screenshot",
      src: `${IMG}-roadrunner.webp`,
      alt: "Section Controversy over use of artificial intelligence de la page Wikipédia anglaise de Roadrunner, qui détaille l'interview au New Yorker, la défense du réalisateur et le démenti de l'exécutrice de la succession",
      caption: "Page Wikipédia de Roadrunner: A Film About Anthony Bourdain, section sur la polémique liée à l'IA. Capture du 8 décembre 2026.",
      source: ROADRUNNER,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Huit mois plus tard, en mars 2022, Netflix sort The Andy Warhol Diaries, de Monsieur Andrew Rossi. La voix de Warhol y lit son propre journal pendant six épisodes. La base est la narration du comédien Monsieur Bill Irwin, transformée par logiciel. Sauf qu'ici, l'accord de l'Andy Warhol Foundation a été obtenu avant la fabrication, et la série l'annonce à l'écran, d'après [le Smithsonian Magazine](https://www.smithsonianmag.com/smart-news/an-ai-generated-andy-warhol-reads-his-diary-to-you-in-new-documentary-180979658/). La série affiche 96 % de critiques positives sur Rotten Tomatoes selon Wikipédia, et sa page ne mentionne aucune polémique comparable à celle de Roadrunner.",
    },
    {
      type: "p",
      text: "Petit clin d'œil, Monsieur Rossi figure parmi les cinéastes qui soutiennent publiquement le guide de l'APA, sur la page du guide.",
    },
    {
      type: "h3",
      id: "what-jennifer-did",
      text: "What Jennifer Did : quand le doute suffit",
    },
    {
      type: "p",
      text: "En 2024, des spectateurs de ce documentaire Netflix repèrent vers la 28e minute des photos aux doigts déformés et aux arrière-plans brouillés. Le producteur exécutif, Monsieur Jeremy Grimaldi, nie toute utilisation de l'IA. Personne n'a tranché publiquement. Mais le soupçon occupe aujourd'hui une section entière de la page Wikipédia du film. Pour un documentaire, être soupçonné de fausses archives coûte presque autant qu'en avoir.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Utiliser l'IA dans un documentaire sans tromper : la méthode",
    },
    {
      type: "p",
      text: "La méthode que j'appliquerais sur un projet documentaire tient en six étapes. Elle reprend les recommandations du guide de l'APA, que tu peux lire en entier dans [leur version PDF](https://drive.google.com/file/d/1WS4iZ2Wi_wft5x54RG-hYb45sf10W8nV/view), en les rangeant dans l'ordre d'une vraie production.",
    },
    {
      type: "table",
      caption: "Usages de l'IA en documentaire, niveau de risque et réflexe à avoir",
      headers: ["Usage", "Risque de tromper", "Réflexe"],
      rows: [
        ["Transcription, dérushage, recherche", "Aucun à l'écran", "Rien à signaler au public"],
        ["Débruitage, restauration, agrandissement", "Faible", "Garder le master d'origine"],
        ["Coloriser ou animer une photo d'archive", "Élevé", "Cadre distinct et mention sur l'image"],
        ["Élargir un cadre par remplissage génératif", "Élevé", "Éviter, ou signaler"],
        ["Scène historique entièrement générée", "Élevé", "Traitement visuel à part et mention"],
        ["Voix ou visage d'une personne réelle", "Très élevé", "Accord écrit et annonce visible"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Chercher l'archive d'abord.** Avant de générer quoi que ce soit, épuise les fonds : archives nationales, régionales, familiales, presse locale. Le guide rappelle que la majorité des archives audiovisuelles ne sont toujours pas numérisées, donc absentes des données d'entraînement des modèles.",
        "**Classer chaque plan du montage.** Trois étiquettes suffisent : archive brute, archive restaurée, reconstitution. Toute l'équipe doit savoir dans quelle case est chaque plan. Pendant le montage, ajoute un filigrane temporaire sur les images générées pour qu'elles ne se mélangent jamais aux vraies.",
        "**Tenir un relevé des images générées.** Comme un relevé musical : pour chaque élément, le prompt, l'outil et sa version, la date, les références utilisées et leurs droits, puis le timecode où il apparaît dans le film. C'est ce document que ton avocat et ton assureur voudront voir.",
        "**Rendre la reconstitution visible à l'image.** Un cadre, un format ou une colorimétrie propre aux images générées, et une mention incrustée. Le générique ne suffit pas, parce que les documentaires circulent en extraits sur les réseaux.",
        "**Obtenir les accords pour les voix et les visages.** Personne vivante : son accord écrit. Personne décédée : celui des ayants droit, par écrit, avant la fabrication. Le guide cite aussi les sensibilités culturelles : recréer le visage ou la voix d'un défunt ne se reçoit pas de la même façon partout.",
        "**Créditer et faire relire.** Au générique, les outils utilisés et leur version, la personne qui a écrit les prompts, les sociétés impliquées. Puis une relecture juridique, droits à l'image, droits d'auteur et règles de transparence de ton pays de diffusion compris.",
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-apa-transparence.webp`,
      alt: "Page 3 du guide Best Practices for Use of Generative AI in Documentaries, section Transparency, qui détaille la transparence interne, le filigrane temporaire, les relevés d'éléments générés avec prompts, version du logiciel, date et timecodes, puis la transparence envers le public",
      caption: "Section Transparency du guide de l'Archival Producers Alliance (septembre 2024), page du PDF officiel rendue le 8 décembre 2026.",
      source: APA_PDF,
      capturedAt: CAPTURE,
      width: 1105,
      height: 1430,
    },
    {
      type: "p",
      text: "Côté loi européenne, [l'article 50 de l'AI Act](https://artificialintelligenceact.eu/article/50/), applicable depuis le 2 août 2026, oblige à signaler un deepfake : un contenu généré ou manipulé qui ressemble à une personne, un objet, un lieu ou un événement réel et qui pourrait passer pour authentique. Pour une œuvre manifestement artistique ou fictive, une mention discrète suffit. Un documentaire se présente comme réel, donc je ne compterais pas sur cette exception. Je ne suis pas juriste : fais valider ton cas.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ai-act.webp`,
      alt: "Page de l'article 50 de l'AI Act sur le site EU Artificial Intelligence Act, titrée Transparency Obligations for Providers and Deployers of Certain AI Systems, avec la mention d'entrée en vigueur le 2 août 2026",
      caption: "Article 50 de l'AI Act sur artificialintelligenceact.eu, texte du Journal officiel de l'UE. Capture du 8 décembre 2026.",
      source: AI_ACT_50,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si ton film finit sur YouTube, TikTok ou Instagram, chaque plateforme a ses propres étiquettes. J'ai relevé les règles cas par cas dans mon guide pour [déclarer un contenu IA sur les plateformes](/blog/declarer-contenu-ia-plateformes). Et pour la question des visages et des voix de personnes réelles, l'article sur les [deepfakes et le droit des créateurs](/blog/deepfake-createur-droit) va plus loin.",
    },
    {
      type: "p",
      text: "> Pro Tip : avant de valider une reconstitution, montre le plan à quelqu'un qui n'a pas vu le montage et demande-lui simplement : « C'est une archive ou pas ? » S'il hésite, ta mention à l'écran n'est pas assez claire.",
    },
    { type: "h2", id: "trench-warfare", text: "Les erreurs qui transforment une reconstitution en fausse archive" },
    {
      type: "h3",
      id: "erreur-photo-animee",
      text: "Animer une photo sans prévenir",
    },
    {
      type: "p",
      text: "Symptôme : la photo de ta grand-tante en 1950 se met à sourire et à tourner la tête, au milieu de vraies images d'époque. Le spectateur en conclut qu'une caméra filmait ce jour-là. Fix concret : garde la photo fixe dans le montage principal, et si tu tiens à l'animer, change le cadre et incruste une mention « image animée par IA ».",
    },
    {
      type: "h3",
      id: "erreur-remplissage-generatif",
      text: "Élargir une archive au format 16:9",
    },
    {
      type: "p",
      text: "Symptôme : ta photo carrée ne remplit pas l'écran, alors tu laisses l'IA inventer les côtés. Sauf qu'elle ajoute des passants, des immeubles ou du vide qui n'existaient pas, et le sens de l'image peut changer. Fix concret : garde le format d'origine avec des bandes, ou un fond flou tiré de la photo elle-même. C'est moins spectaculaire et c'est honnête.",
    },
    {
      type: "h3",
      id: "erreur-voix-cachee",
      text: "Cacher une voix clonée parce que « ce sont ses mots »",
    },
    {
      type: "p",
      text: "Symptôme : tu te dis que la personne a vraiment écrit ce texte, donc que la faire parler ne trompe personne. Roadrunner a montré l'inverse : une voix porte des intonations, des pauses, une émotion que l'auteur n'a jamais produites. Fix concret : accord écrit des ayants droit, annonce à l'écran, et pourquoi pas une lecture par un comédien présenté comme tel. Mon [guide de la voix off IA](/blog/voix-off-ia-guide) détaille les outils.",
    },
    {
      type: "h3",
      id: "erreur-fausses-archives-entrantes",
      text: "Importer une fausse archive sans le savoir",
    },
    {
      type: "p",
      text: "Symptôme : tu trouves une photo d'époque parfaite sur un réseau social ou une banque d'images, et elle est générée. Le guide de l'APA met en garde : les images fabriquées circulent déjà sur Internet et jusque dans certains fonds. Fix concret : remonte toujours à la source (fonds, photographe, date), refuse toute image sans provenance, et zoome sur les mains, le texte et les arrière-plans.",
    },
    {
      type: "h2",
      id: "mon-avis",
      text: "Mon avis sur les scènes générées en documentaire",
    },
    {
      type: "p",
      text: "Je n'aurais aucun problème à voir une scène générée dans un documentaire. Pour un événement dont il ne reste qu'un témoignage oral, c'est parfois le seul moyen de montrer quelque chose. Le guide de l'APA le dit aussi : l'IA peut servir les récits qu'on n'a jamais enregistrés.",
    },
    {
      type: "p",
      text: "Mais avant chaque plan, pose-toi cette question : **si quelqu'un voit ce plan seul, sorti du film, sur son téléphone, saura-t-il qu'il est fabriqué ?** Si la réponse est non, ton plan n'est pas prêt. Ça te coûte une incrustation. Ne pas le faire peut te coûter la crédibilité de tout le film, comme l'a montré Roadrunner.",
    },
    {
      type: "p",
      text: "Si tu veux passer du documentaire à la fiction, là où l'IA peut tout fabriquer sans rien cacher, mon guide pour [créer un film avec l'IA](/blog/creer-film-ia) reprend la chaîne complète.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à fabriquer des images qui servent ton récit",
      text: "Dans ma formation IA gratuite, on travaille l'image et la vidéo générées au service d'une histoire : choisir quoi générer, garder une cohérence visuelle, préparer un montage. De quoi construire des reconstitutions propres, et savoir où s'arrêter.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 8 décembre 2026 le guide « Best Practices for Use of Generative AI in Documentaries » de l'Archival Producers Alliance (septembre 2024, PDF de 11 pages) et sa page de présentation, les pages Wikipédia anglaises de Welcome to Chechnya, Roadrunner, The Andy Warhol Diaries et What Jennifer Did, l'article du Smithsonian Magazine sur la voix de Warhol (2022) et le texte de l'article 50 de l'AI Act.",
        "Les captures ont été prises le même jour, sans accepter de cookies. Aucun outil n'a été testé et aucune image n'a été générée pour cet article, à part l'image d'illustration en tête. Le cas What Jennifer Did reste un soupçon : le producteur nie, et aucune preuve publique n'a tranché. La méthode en six étapes est mon adaptation du guide, pas un texte officiel.",
      ],
      teste: ["Lecture complète du guide de l'APA et des pages citées, relevé des faits publiés"],
      nonTeste: [
        "Les outils de remplacement de visage et de clonage de voix utilisés par ces productions",
        "L'interprétation de l'article 50 de l'AI Act par les autorités françaises pour un documentaire",
        "Les règles internes des diffuseurs français (chaînes, plateformes) sur l'IA en documentaire",
      ],
      sources: [
        { label: "Archival Producers Alliance, page GenAI Guidelines", href: APA },
        { label: "Archival Producers Alliance, Best Practices for Use of Generative AI in Documentaries (septembre 2024, PDF)", href: APA_PDF },
        { label: "Archival Producers Alliance, traductions du guide (dont le français)", href: APA_TRAD },
        { label: "Wikipédia, Welcome to Chechnya", href: CHECHNYA },
        { label: "Wikipédia, Roadrunner: A Film About Anthony Bourdain", href: ROADRUNNER },
        { label: "Wikipédia, The Andy Warhol Diaries (série)", href: WARHOL },
        { label: "Smithsonian Magazine, la voix de Warhol générée par IA (2022)", href: WARHOL_SMITHSONIAN },
        { label: "Wikipédia, What Jennifer Did", href: JENNIFER },
        { label: "EU Artificial Intelligence Act, article 50", href: AI_ACT_50 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-08 -->
