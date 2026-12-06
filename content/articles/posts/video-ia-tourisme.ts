import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-06";
const IMG = "/images/articles/video-ia-tourisme";
const PERROS = "https://www.interregeurope.eu/good-practices/using-ai-to-enhance-digital-promotion-of-perros-guirec-seaside-destination";
const CITRAWARNA = "https://www.marketing-interactive.com/tourism-malaysia-pulls-ai-made-citrawarna-2026-video-after-backlash";
const SANTORIN = "https://www.argophilia.com/news/trivago-santorini-ai-dispute/250564/";
const KUAK = "https://www.nst.com.my/news/nst-viral/2025/07/1238897/nstviral-elderly-couple-duped-ai-generated-cable-car-video";
const LOCALTIS = "https://www.banquedesterritoires.fr/face-lia-generative-les-acteurs-institutionnels-du-tourisme-invites-evoluer-collectivement";
const CONSO_L121_2 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563114";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";

const FAQ = [
  {
    question: "Un office de tourisme peut-il faire sa vidéo promo entièrement à l'IA ?",
    answer:
      "Techniquement oui, et c'est la pire idée pour une destination. Le visiteur vient voir un lieu réel : s'il découvre que le port, la plage ou la fête de la vidéo n'existent pas tels quels, il se sent trompé. Tourism Malaysia a retiré sa vidéo Citrawarna 2026 deux jours après sa mise en ligne en juin 2026, et les critiques portaient surtout sur l'authenticité. Filme le lieu, et garde l'IA pour ce que la caméra ne peut pas filmer.",
  },
  {
    question: "Qu'est-ce que l'IA apporte vraiment à une vidéo de destination ?",
    answer:
      "Trois choses que le tournage ne donne pas : animer des archives (cartes postales, photos anciennes) pour raconter l'histoire du lieu, décliner la même vidéo en plusieurs langues et en plusieurs formats, et produire des plans d'ambiance qui ne prétendent pas montrer un endroit précis. Perros-Guirec a fait le premier avec 35 photos d'archives pour le centenaire de la station.",
  },
  {
    question: "Combien coûte une vidéo IA à partir d'archives pour une commune ?",
    answer:
      "Le seul chiffre public que j'ai trouvé vient de Perros-Guirec : environ 3 500 euros, une semaine de travail avec une agence créative, pour une vidéo de 2 min 30 à partir de 35 photos d'archives, selon la fiche Interreg Europe publiée le 29 septembre 2026. C'est un cas, pas un tarif de marché.",
  },
  {
    question: "Faut-il signaler qu'une vidéo touristique contient de l'IA ?",
    answer:
      "Oui, dès qu'un plan pourrait passer pour une vraie prise de vue du lieu. L'article 50 de l'AI Act impose de signaler les contenus générés qui ressemblent à des lieux ou des personnes réels, et YouTube, TikTok et Meta ont leurs propres cases à cocher. Une mention courte à l'écran sur les plans animés suffit, et elle évite la polémique.",
  },
  {
    question: "Une vidéo IA trop belle peut-elle être une publicité trompeuse ?",
    answer:
      "C'est le risque. L'article L121-2 du Code de la consommation range parmi les pratiques commerciales trompeuses celles qui induisent en erreur sur les caractéristiques essentielles d'un service. Montrer une plage vide qui ne l'est jamais, une vue qui n'existe pas ou un équipement absent pour vendre un séjour entre dans cette zone. Je ne suis pas juriste : en cas de doute, demande à un avocat avant de diffuser.",
  },
  {
    question: "Quelle vidéo IA tourisme faire en premier ?",
    answer:
      "La déclinaison de ce que tu as déjà : prends ta meilleure vidéo tournée, sors-en une version verticale de 30 secondes et une version doublée dans la langue de ta première clientèle étrangère. Aucun risque d'authenticité, puisque les images sont vraies, et tu vois vite si ça touche un nouveau public.",
  },
];

export const videoIaTourisme: Article = {
  title: "Vidéo IA tourisme : ce qu'une destination peut faire",
  slug: "video-ia-tourisme",
  description:
    "Vidéo IA et tourisme : ce qui marche (archives animées, langues, formats), 3 polémiques récentes et une méthode pour ne pas vendre un lieu qui n'existe pas.",
  excerpt:
    "Une commune bretonne a fait 700 000 vues avec des cartes postales animées, un office de tourisme malaisien a retiré sa vidéo en deux jours. La différence entre les deux, et la méthode pour rester du bon côté.",
  category: "business-creatif",
  tags: ["tourisme", "office de tourisme", "vidéo ia", "destination", "archives", "marketing territorial"],
  date: "2026-12-06",
  updatedAt: "2026-12-06",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-ia-tourisme.webp",
  imageAlt:
    "Sur un port breton à marée basse, une guide en ciré jaune tient une vieille carte postale sépia face au vrai quai, pendant qu'un vidéaste la filme caméra à l'épaule parmi les barques échouées",
  keywords: [
    "vidéo ia tourisme",
    "vidéo destination ia",
    "office de tourisme ia",
    "ia marketing touristique",
    "animer photo ancienne ia",
  ],
  relatedSlugs: ["video-ia-pour-entreprise", "decors-cinema-ia", "restaurer-video-ancienne-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Une vidéo de destination vend un lieu réel.** Le touriste va prendre sa voiture, son train ou son avion pour voir ce que tu lui montres. Si l'IA a inventé la moitié du décor, tu t'en rendras compte le jour où il arrive, et lui aussi.",
    },
    {
      type: "p",
      text: "En 2026, les offices de tourisme, les hôtels et les gîtes testent tous la vidéo IA, souvent sans règle claire. Je te montre ce qui a marché (une petite commune bretonne), ce qui a explosé en vol (trois cas documentés entre 2025 et 2026), et une méthode en six étapes pour utiliser l'IA sans jamais vendre un endroit qui n'existe pas.",
    },
    {
      type: "p",
      text: "Fil rouge de l'article : l'office de tourisme d'un petit port de pêche, avec un budget vidéo annuel modeste, quelques heures de rushes tournés l'été dernier et un fonds de cartes postales anciennes à la médiathèque. Exemple construit pour l'article, aucune vidéo n'a été générée pour l'écrire. Si tu cherches les usages vidéo IA en entreprise de façon plus large, le guide [vidéo IA pour l'entreprise](/blog/video-ia-pour-entreprise) couvre le reste.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Pourquoi le tourisme supporte mal l'image inventée",
    },
    {
      type: "h3",
      id: "promesse-de-lieu",
      text: "Une promesse vérifiable sur place",
    },
    {
      type: "p",
      text: "Une pub de parfum peut inventer un palais en Toscane, personne n'ira vérifier. Une vidéo de destination fait une promesse que le visiteur contrôle en arrivant : il voit la couleur de l'eau et la foule sur le quai un samedi d'août. Chaque plan généré qui ne correspond pas au réel devient une déception programmée.",
    },
    {
      type: "p",
      text: "Le cas le plus extrême vient de Malaisie. Début juillet 2025, le New Straits Times raconte qu'un couple âgé a roulé plus de 300 kilomètres depuis Kuala Lumpur jusqu'à Kuak Hulu, dans l'État de Perak, pour prendre un téléphérique vu dans une vidéo. La vidéo, longue de près de trois minutes, mettait en scène un faux reportage télé, avec journaliste et visiteurs inventés. Le téléphérique n'a jamais existé.",
    },
    {
      type: "screenshot",
      src: `${IMG}-telepherique.webp`,
      alt: "Article du New Straits Times du 2 juillet 2025 intitulé « Elderly couple duped by AI-generated cable car video », illustré par une image tirée de la vidéo : une gare de téléphérique avec guichet, des cabines au-dessus de la forêt et une foule de visiteurs",
      caption: "Article du New Straits Times du 2 juillet 2025 sur le faux téléphérique de Kuak Hulu, image tirée de la vidéo générée. Capture du 6 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: KUAK,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le faux téléphérique relève de l'arnaque. Il rappelle quand même qu'une vidéo de lieu réaliste est crue, même par des gens qui ne cherchent pas à être dupés. D'après les récits relayés par la presse malaisienne, la dame refusait de croire au faux : un reporter apparaissait à l'écran.",
    },
    {
      type: "h3",
      id: "ia-qui-sert",
      text: "Là où l'IA sert vraiment une destination",
    },
    {
      type: "p",
      text: "L'exemple qui m'a convaincu est français. Pour le centenaire de Perros-Guirec comme station balnéaire, l'office de tourisme a produit une vidéo de 2 min 30 à partir de 35 photos des archives départementales des Côtes-d'Armor, avec une narration tirée de cartes postales d'époque. L'IA a servi à animer les images et à recréer des scènes historiques, puis une restauration, une musique d'époque libre de droits et une voix off professionnelle ont complété le tout.",
    },
    {
      type: "p",
      text: "La [fiche publiée par Interreg Europe](" + PERROS + ") le 29 septembre 2026 donne les chiffres : une semaine de travail avec une agence, environ 3 500 euros financés par la commune, 280 000 vues sur Facebook, 12 000 sur YouTube, plus de 200 000 sur Instagram, 700 000 vues en tout, et un passage au journal de la mi-journée de France Télévisions en janvier 2026.",
    },
    {
      type: "screenshot",
      src: `${IMG}-perros-guirec.webp`,
      alt: "Fiche Interreg Europe sur Perros-Guirec, sections Resources needed et Evidence of success : 35 photographies historiques des archives départementales, une semaine de travail, environ 3 500 euros, 280 000 vues Facebook, 12 000 vues YouTube, plus de 200 000 vues Instagram, 700 000 vues au total",
      caption: "Fiche « Using AI to enhance the digital promotion of Perros-Guirec » d'Interreg Europe, publiée le 29 septembre 2026. Capture du 6 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: PERROS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Personne n'a crié au faux, et pour cause : tout le monde savait que ces images avaient cent ans. L'IA n'a rien promis sur le Perros-Guirec d'aujourd'hui, elle a fait bouger un passé que le spectateur sait révolu. Petit détail quand même : les trois chiffres par plateforme font environ 492 000 vues, la fiche n'explique pas d'où vient le reste.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Faire une vidéo IA tourisme en six étapes",
    },
    {
      type: "p",
      text: "La règle que j'applique : **le présent du lieu se filme, l'IA s'occupe du reste.** Le tableau classe les usages courants selon le risque qu'ils font courir à ta crédibilité.",
    },
    {
      type: "table",
      caption: "Usages de l'IA dans une vidéo de destination, classés par risque (analyse de l'auteur)",
      headers: ["Usage", "Ce que voit le spectateur", "Risque", "Mon verdict"],
      rows: [
        ["Animer des archives", "Des cartes postales ou photos anciennes qui s'animent", "Faible si c'est annoncé", "Oui, c'est le meilleur usage"],
        ["Doubler et sous-titrer", "Les vraies images, dans sa langue", "Faible", "Oui, à faire relire par un locuteur natif"],
        ["Recadrer en vertical, raccourcir", "Les vraies images, au format du réseau", "Nul", "Oui, sans hésiter"],
        ["Plans d'ambiance non situés", "Une texture, un ciel, une mer sans lieu reconnaissable", "Moyen", "Avec parcimonie, et signalés"],
        ["Générer le lieu lui-même", "Ton port, ta plage, ta fête, inventés", "Élevé", "Non"],
        ["Inventer des visiteurs ou des témoignages", "De faux touristes qui parlent", "Très élevé", "Jamais"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Fais l'inventaire du vrai.** Liste tes rushes, tes photos récentes, et surtout tes archives : fonds de cartes postales, photos de la médiathèque, archives départementales. Note pour chaque document qui détient les droits. Pour le petit port, ce sont les cartes des années 1930 de la médiathèque, à vérifier une par une.",
        "**Écris ce que la vidéo raconte avant de choisir un outil.** Une phrase suffit : « le port d'hier et celui d'aujourd'hui, filmés au même endroit ». Si ta phrase oblige à montrer quelque chose que tu n'as pas filmé, tourne ce plan au lieu de le générer.",
        "**Tourne le présent.** Une matinée de tournage sur place vaut plus que cent générations. Repère les mêmes angles que tes cartes postales anciennes : le raccord entre la carte animée et le plan réel au même endroit, c'est le moment fort de la vidéo.",
        "**Anime les archives, et seulement elles.** Passe chaque carte numérisée dans un outil image vers vidéo avec un mouvement simple (une barque qui tangue, de la fumée, un lent travelling). Les réglages de caméra sont détaillés dans le guide [contrôler la caméra en vidéo IA](/blog/camera-control-video-ia). Si une carte est abîmée, restaure-la d'abord, comme dans [la méthode pour restaurer une vieille vidéo](/blog/restaurer-video-ancienne-ia).",
        "**Décline en langues et en formats.** Une version horizontale pour YouTube et le site, une verticale de 30 secondes pour les réseaux, et une version doublée pour ta première clientèle étrangère. Le doublage IA se relit par un natif, sinon une erreur de nom de lieu passe à l'antenne.",
        "**Signale et archive.** Une mention courte à l'écran sur les plans animés (« archives animées par IA »), la case IA cochée sur chaque plateforme, et un dossier qui garde les sources, les prompts et les droits de chaque image.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant de générer quoi que ce soit, retourne sur place avec tes cartes postales et photographie chaque point de vue au téléphone. Tu sauras en dix minutes quels plans d'archives peuvent raccorder avec le présent, et tu tourneras ensuite exactement ces angles.",
    },
    {
      type: "p",
      text: "Pour la case à cocher sur chaque réseau, tout est détaillé dans le guide pour [déclarer un contenu IA sur YouTube, TikTok et Instagram](/blog/declarer-contenu-ia-plateformes). Côté droit, l'[article 50 de l'AI Act](" + AI_ACT_50 + ") vise les contenus générés qui ressemblent à des lieux ou à des personnes réels : un faux plan de ton port en fait partie.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui coûtent une destination",
    },
    {
      type: "p",
      text: "Les deux premières viennent de cas publiés en juillet 2026, et dans les deux le public a reproché un mensonge sur le lieu. Les deux suivantes font moins de bruit et touchent surtout les hôtels et les gîtes.",
    },
    {
      type: "h3",
      id: "erreur-tout-generer",
      text: "Tout générer alors que le lieu existe",
    },
    {
      type: "p",
      text: "Le 22 juin 2026, Tourism Malaysia publie une vidéo de promotion du festival Citrawarna 2026 présentée par ses détracteurs comme entièrement générée : les mascottes Wira et Manja dans une place Merdeka recréée par IA. Selon Marketing-Interactive (2 juillet 2026), les internautes relèvent un teh tarik sans mousse, un ketupat à la texture étrange et un drapeau malaisien inversé. La vidéo disparaît le 24 juin. D'après les données de CARMA citées par le média, 84,62 % des conversations négatives portaient sur l'authenticité.",
    },
    {
      type: "screenshot",
      src: `${IMG}-citrawarna.webp`,
      alt: "Article de Marketing-Interactive sur la vidéo Citrawarna 2026 de Tourism Malaysia, illustré par des images de la vidéo : deux mascottes ours en tenue traditionnelle devant le bâtiment Sultan Abdul Samad, et des plats dont un verre de teh tarik",
      caption: "Article de Marketing-Interactive du 2 juillet 2026 sur la vidéo Citrawarna retirée par Tourism Malaysia, images issues de la vidéo. Capture du 6 décembre 2026.",
      source: CITRAWARNA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fix concret : si le lieu, le plat ou la fête existent, filme-les. Les gens du pays connaissent chaque détail et repèrent la moindre erreur. La même semaine, l'office avait d'ailleurs publié une vidéo des vrais danseurs en répétition.",
    },
    {
      type: "h3",
      id: "erreur-comparer",
      text: "Abîmer un autre lieu pour vendre le tien",
    },
    {
      type: "p",
      text: "Début juillet 2026, l'association des hôteliers de Santorin accuse Trivago d'une vidéo qui vantait Milos en l'opposant à une Santorin bondée, montrée avec des images générées. D'après [Argophilia](" + SANTORIN + ") (5 juillet 2026), Trivago a présenté ses excuses et retiré la vidéo de tous ses comptes officiels.",
    },
    {
      type: "screenshot",
      src: `${IMG}-santorin.webp`,
      alt: "Article d'Argophilia du 5 juillet 2026 titré « Trivago Under Fire for Using Fake AI Imagery to Smear Santorini », qui explique la plainte de l'association des hôteliers de Santorin et cite 41 033 passagers aériens directs à Milos contre 818 551 arrivées à Santorin sur l'été 2025",
      caption: "Article d'Argophilia du 5 juillet 2026 sur la vidéo retirée par Trivago. Capture du 6 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: SANTORIN,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fix concret : ne génère jamais l'image d'un autre lieu, voisin ou concurrent. Montre ce que ta destination a de bien, avec ses propres images.",
    },
    {
      type: "h3",
      id: "erreur-carte-postale-parfaite",
      text: "La plage vide qui ne l'est jamais",
    },
    {
      type: "p",
      text: "Moins spectaculaire, plus courant : l'hôtel ou le gîte qui génère une piscine plus grande, une vue dégagée ou une plage déserte en plein mois d'août. L'[article L121-2 du Code de la consommation](" + CONSO_L121_2 + ") range parmi les pratiques commerciales trompeuses celles qui induisent en erreur sur les caractéristiques essentielles d'un service. Je ne suis pas juriste, mais une vue qui n'existe pas pour vendre une chambre me paraît en plein dedans.",
    },
    {
      type: "p",
      text: "Fix concret : filme aux heures et aux saisons où tes clients viennent vraiment. Si tu veux une image idéale, tourne-la à l'aube un jour calme, elle restera vraie.",
    },
    {
      type: "h3",
      id: "erreur-silence",
      text: "Ne rien dire sur les plans animés",
    },
    {
      type: "p",
      text: "Même un usage honnête devient suspect s'il est caché. Une carte postale animée sans mention peut passer pour une vraie vidéo d'époque, et le jour où quelqu'un le remarque en commentaire, c'est toute la vidéo qui perd son crédit.",
    },
    {
      type: "p",
      text: "Fix concret : un carton ou une incrustation discrète dès le premier plan animé. Ça ne coûte rien, et ça te protège.",
    },
    {
      type: "h2",
      id: "ce-qui-bouge",
      text: "Ce que font les offices de tourisme français",
    },
    {
      type: "p",
      text: "Une étude d'ADN Tourisme et de l'Afdas, résumée par [Localtis (Banque des Territoires) le 25 février 2026](" + LOCALTIS + "), décrit des usages de l'IA générative encore isolés et expérimentaux dans les offices de tourisme, surtout dans les métiers du numérique et de la communication. Elle note aussi que les touristes préparent déjà leurs voyages avec l'IA, qui leur fabrique parfois de « faux imaginaires » sur les destinations.",
    },
    {
      type: "p",
      text: "Si l'IA invente déjà des images de ton territoire chez les touristes, tes propres vidéos doivent être la référence fiable. Pour les plans d'ambiance hors lieu précis, mon guide sur les [décors de cinéma générés par IA](/blog/decors-cinema-ia) montre comment construire un décor qui ne se fait pas passer pour un endroit réel.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Prends ta meilleure vidéo tournée de l'an dernier. Sors-en une verticale de 30 secondes et une version doublée dans la langue de ta première clientèle étrangère. Ensuite, demande à la médiathèque ou aux archives départementales ce qu'elles ont comme cartes postales de ta commune. Trente cartes et une matinée de tournage aux mêmes endroits, et tu as la matière d'une vidéo comme celle de Perros-Guirec.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à animer une image sans la trahir",
      text: "Dans ma formation IA gratuite, on apprend à passer d'une image à un plan vidéo, à contrôler le mouvement et à garder un rendu crédible. C'est exactement ce qu'il faut pour faire revivre des cartes postales anciennes sans fabriquer un lieu qui n'existe pas.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai lu le 6 décembre 2026 la fiche Interreg Europe sur Perros-Guirec, les articles de Marketing-Interactive (2 juillet 2026), d'Argophilia (5 juillet 2026) et du New Straits Times (2 juillet 2025), le résumé de l'étude ADN Tourisme et Afdas publié par Localtis le 25 février 2026, l'article L121-2 du Code de la consommation et l'article 50 de l'AI Act.",
        "Les captures ont été prises le même jour, les bandeaux de consentement ont été masqués sans jamais être acceptés. Le petit port du fil rouge est un exemple construit : aucune vidéo n'a été générée et aucun outil n'a été testé pour cet article. Le tableau des usages est mon analyse.",
      ],
      teste: ["Lecture des sources citées et relevé des chiffres publiés"],
      nonTeste: [
        "Le nom de l'outil d'IA utilisé à Perros-Guirec, que la fiche ne donne pas",
        "La version de Tourism Malaysia, qui n'a pas répondu au média selon l'article",
        "Le texte exact des excuses de Trivago, rapporté par Argophilia",
        "Le coût d'une vidéo d'archives animées en dehors du cas de Perros-Guirec",
      ],
      sources: [
        { label: "Interreg Europe, Perros-Guirec (29/09/2026)", href: PERROS },
        { label: "Marketing-Interactive, Citrawarna 2026 (02/07/2026)", href: CITRAWARNA },
        { label: "Argophilia, Trivago et Santorin (05/07/2026)", href: SANTORIN },
        { label: "New Straits Times, faux téléphérique de Kuak Hulu (02/07/2025)", href: KUAK },
        { label: "Localtis, étude ADN Tourisme et Afdas (25/02/2026)", href: LOCALTIS },
        { label: "Légifrance, article L121-2 du Code de la consommation", href: CONSO_L121_2 },
        { label: "AI Act, article 50", href: AI_ACT_50 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-06 -->
