import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-19";
const IMG = "/images/articles/storytelling-marque-video-ia";
const TOYSRUS = "https://www.marketingdive.com/news/toys-r-us-openai-sora-gen-ai-first-text-video/719797/";
const MCDO =
  "https://www.nbcnews.com/world/europe/mcdonalds-ai-generated-christmas-advert-social-media-backlash-rcna248590";
const AI_ACT = "https://artificialintelligenceact.eu/article/50/";

const FAQ = [
  {
    question: "C'est quoi le storytelling de marque en vidéo IA ?",
    answer:
      "Raconter une histoire vraie de ta marque (son origine, un geste de fabrication, un client) dans une vidéo où certains plans sont générés par IA. L'IA sert à montrer ce qu'une caméra ne peut plus filmer : le passé, un souvenir, une idée. Les personnes, le produit et le lieu d'aujourd'hui restent filmés pour de vrai.",
  },
  {
    question: "Quelle histoire raconter quand ma marque n'a rien d'exceptionnel ?",
    answer:
      "Il y a presque toujours trois réserves : l'origine (pourquoi la marque existe), le geste (ce que vous faites à la main et que les autres font à la machine) et le client (un avant et un après réel). Liste dix faits vérifiables, garde le plus précis. Un détail daté et nommé tient mieux qu'une grande épopée.",
  },
  {
    question: "Peut-on générer le visage du fondateur ou d'un salarié ?",
    answer:
      "Seulement avec l'accord écrit de la personne, et en le signalant. Le visage d'une personne réelle reste protégé par son droit à l'image, même recréé par IA. Si le fondateur est décédé, demande l'accord de la famille. Dans le doute, filme la vraie personne aujourd'hui et réserve l'IA aux décors du passé.",
  },
  {
    question: "Faut-il dire que la vidéo de marque est faite avec l'IA ?",
    answer:
      "Si des plans réalistes montrent des personnes, des lieux ou des scènes qui n'ont jamais existé tels quels, oui. L'article 50 §4 du règlement européen sur l'IA, applicable depuis le 2 août 2026, demande de signaler un contenu qui ressemble au réel et a été généré. Pour une œuvre manifestement créative, une mention discrète suffit, au générique ou en description.",
  },
  {
    question: "Quelle durée pour une vidéo de marque en IA ?",
    answer:
      "Je vise 45 à 90 secondes pour une histoire d'origine ou de geste, 20 à 30 secondes pour une déclinaison sur les réseaux. Le film Toys\"R\"Us de 2024 durait environ une minute. Au-delà de deux minutes, une histoire à un seul personnage s'essouffle, sauf si tu as de la vraie parole filmée.",
  },
  {
    question: "Pourquoi certaines pubs de marque en IA font un bad buzz ?",
    answer:
      "Dans les cas récents, le reproche porte surtout sur l'histoire. La pub de Noël de McDonald's Pays-Bas (décembre 2025) proposait de fuir les fêtes pour aller au restaurant, sans rien de propre à la marque. Une histoire vraie et un produit filmé limitent ce risque.",
  },
];

export const storytellingMarqueVideoIa: Article = {
  title: "Storytelling de marque en vidéo IA : la méthode",
  slug: "storytelling-marque-video-ia",
  description:
    "Storytelling de marque en vidéo IA : partir d'un fait vrai, filmer le présent, générer le passé. Méthode en 6 étapes, deux cas réels et les pièges juridiques.",
  excerpt:
    "Une vidéo de marque en IA tient debout quand elle part d'un fait vrai. Méthode en 6 étapes, un exemple de coutellerie à Thiers, et deux marques mondiales qui montrent ce qu'il faut faire et ne pas faire.",
  category: "storytelling",
  tags: ["storytelling", "marque", "vidéo ia", "brand content", "publicité ia"],
  date: "2026-12-19",
  updatedAt: "2026-12-19",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/storytelling-marque-video-ia.webp",
  imageAlt:
    "Atelier d'émouleur en pierre au bord d'une rivière un matin d'hiver, un artisan en casquette et tablier de cuir aiguise une lame sur une grande meule pendant qu'une jeune vidéaste accroupie le filme avec une caméra posée sur un petit rail",
  keywords: [
    "storytelling marque ia",
    "vidéo de marque ia",
    "brand content ia",
    "histoire de marque vidéo",
    "storytelling vidéo ia",
  ],
  relatedSlugs: ["videos-ia-jolies-mais-vides", "univers-visuel-marque-ia", "structure-3-actes-video-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Une vidéo de marque en IA rate presque toujours pour la même raison : elle n'a rien à raconter.** Les plans sont beaux, la musique monte, le logo arrive à la fin. Et personne ne retient de quelle marque il s'agissait.",
    },
    {
      type: "p",
      text: "Ici, tu vas apprendre à trouver l'histoire que ta marque possède déjà, à décider ce que l'IA génère et ce que tu filmes, puis à monter le tout en 45 à 90 secondes sans mentir à ton public. Deux cas réels servent de repère, un film d'origine signé Toys\"R\"Us et une pub de Noël que McDonald's a retirée au bout de quelques jours.",
    },
    {
      type: "p",
      text: "L'histoire vient de ta marque, jamais du générateur. Le fil rouge de l'article est un exemple construit, une coutellerie familiale de Thiers tenue par la troisième génération.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Une histoire de marque part d'un fait vrai",
    },
    {
      type: "h3",
      id: "trois-histoires",
      text: "Trois histoires que toute marque possède",
    },
    {
      type: "p",
      text: "L'origine répond à « pourquoi cette marque existe ». Le geste montre ce que vous faites autrement que les autres, souvent à la main. Le client raconte un avant et un après qui s'est vraiment produit. Une petite entreprise a presque toujours les trois, elle ne les a juste jamais écrites.",
    },
    {
      type: "p",
      text: "Pour notre coutellerie, l'origine tient en une date : le grand-père ouvre l'atelier au bord de la Durolle après la guerre. Le geste, c'est l'émouleur couché sur sa planche au-dessus de la meule. Le client, c'est un chef qui revient faire réaffûter le même couteau depuis quinze ans. Tout est inventé ici pour l'exemple, mais dans ta marque, chacun de ces faits doit pouvoir se prouver.",
    },
    {
      type: "h3",
      id: "ia-ou-camera",
      text: "Ce que l'IA tourne, ce que tu filmes",
    },
    {
      type: "p",
      text: "La règle que j'applique : **l'IA montre ce qu'une caméra ne peut plus filmer**. Le passé (l'atelier de 1950), un souvenir, une idée, une échelle impossible. Les personnes réelles, le produit et le lieu d'aujourd'hui, eux, se filment. Le spectateur sent la différence, et ton produit généré ne ressemblera jamais exactement au vrai.",
    },
    {
      type: "p",
      text: "Toys\"R\"Us a suivi une partie de cette logique en juin 2024. Son film d'environ une minute, présenté à Cannes Lions et réalisé avec l'agence Native Foreign, imagine comment Monsieur Charles Lazarus, fils d'un marchand de vélos, a rêvé la marque et sa girafe Geoffrey. Selon Marketing Dive (25 juin 2024), il a été fait presque entièrement avec Sora, avec des effets visuels correctifs, en quelques semaines.",
    },
    {
      type: "screenshot",
      src: `${IMG}-toysrus.webp`,
      alt: "Article de Marketing Dive du 25 juin 2024 titré Toys R Us creates first brand film to use OpenAI's text-to-video tool, avec en image un garçon à lunettes rondes devant un fond étoilé",
      caption:
        "Le film d'origine de Toys\"R\"Us raconté par Marketing Dive le 25 juin 2024 : un fait vrai de la marque, mis en images avec Sora.",
      source: TOYSRUS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le point fort : l'histoire part d'un fait vérifiable de la marque. Ma réserve : le fondateur enfant est une personne réelle générée de toutes pièces. Une multinationale avec un service juridique peut obtenir les accords de la famille. Pour toi, je garderais l'IA sur l'atelier et les objets, et je filmerais les humains.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Raconter ta marque en vidéo IA en 6 étapes",
    },
    {
      type: "p",
      text: "Avant de lancer un seul prompt, remplis ce tableau pour les trois histoires. Celle dont la case « fait de départ » est la plus précise gagne. Pour notre coutellerie, c'est l'origine, parce qu'une date et un lieu suffisent à la raconter.",
    },
    {
      type: "table",
      caption: "Les trois histoires de la coutellerie de Thiers (exemple construit) : fait de départ, personnage, changement, part de l'IA",
      headers: ["Histoire", "Fait de départ", "Personnage", "Changement", "Généré par IA", "Filmé"],
      rows: [
        ["Origine", "Atelier ouvert au bord de la Durolle après la guerre", "Le grand-père", "Du premier couteau vendu à trois générations", "L'atelier d'époque, la rivière en 1950", "La petite-fille dans l'atelier actuel"],
        ["Geste", "L'émouleur aiguise couché sur sa planche", "L'émouleur d'aujourd'hui", "Une lame brute devient tranchante", "Rien, ou un plan de souvenir", "Tout le geste, en gros plans"],
        ["Client", "Un chef réaffûte le même couteau depuis 15 ans", "Le chef (avec son accord)", "Un couteau usé qui repart en cuisine", "Rien", "Le chef, son couteau, l'atelier"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Collecte dix faits vérifiables.** Dates, lieux, objets, gestes, phrases de clients. Rien qui commence par « on est passionnés ». Si tu ne peux pas le prouver avec une photo, un document ou un témoin, raye-le.",
        "**Choisis un fait et une personne.** Une histoire de marque d'une minute porte un seul personnage. Le grand-père, pas « la famille ». Le chef, pas « nos clients ».",
        "**Écris la phrase avant, déclic, après.** « En 1950, un jeune coutelier sans clients installe sa meule au bord de la rivière ; un restaurateur lui commande douze couteaux ; trois générations plus tard, sa petite-fille affûte encore pour ce restaurant. » Si la phrase ne tient pas, la vidéo ne tiendra pas non plus.",
        "**Sépare les plans filmés et les plans générés.** Fais deux colonnes dans ton découpage. Tout ce qui montre une personne vivante, le produit ou le lieu actuel va dans « filmé ».",
        "**Génère le passé à partir de vraies références.** Une photo d'archive de l'atelier, une carte postale de la rue, l'outil d'époque gardé dans un tiroir. Donne-les au générateur comme images de référence au lieu de décrire « un vieil atelier ». Les plans IA ressemblent alors à ta marque et pas à une banque d'images.",
        "**Monte, signale, fais valider.** Le passé généré, le présent filmé, une seule voix (idéalement celle de la petite-fille). Mention de l'IA au générique, et validation par chaque personne réelle qui apparaît ou qui est évoquée.",
      ],
    },
    {
      type: "p",
      text: "Pour le découpage lui-même, la [structure en trois actes pour une vidéo courte](/blog/structure-3-actes-video-ia) colle bien à la phrase avant, déclic, après. Et si tes plans générés ne ressemblent pas à tes plans filmés, c'est que la lumière et la palette ne sont pas fixées : commence par ton [univers visuel de marque](/blog/univers-visuel-marque-ia).",
    },
    {
      type: "p",
      text: "> Pro Tip : écris la voix off avant de générer quoi que ce soit, puis chronomètre-la à voix haute, au rythme où tu la diras vraiment. Si elle dépasse ta durée, coupe des phrases, pas des respirations. Tu sauras combien de plans tu dois générer, et tu arrêteras de produire des plans qui ne trouveront jamais leur place au montage.",
    },
    {
      type: "h2",
      id: "contre-exemple",
      text: "Le contre-exemple de Noël 2025",
    },
    {
      type: "p",
      text: "En décembre 2025, McDonald's Pays-Bas publie sur YouTube un spot de 45 secondes généré par IA, réalisé avec l'agence TBWA/Neboko et la société de production The Sweetshop Films. Le titre parodie une chanson de Noël et enchaîne les catastrophes des fêtes, avant d'inviter à se cacher au McDonald's jusqu'en janvier. D'après NBC News (11 décembre 2025), la marque l'a retiré quelques jours plus tard.",
    },
    {
      type: "screenshot",
      src: `${IMG}-mcdonalds.webp`,
      alt: "Article de NBC News titré Not lovin' it: McDonald's pulls AI-generated Christmas ad after social media backlash, avec le sous-titre qui décrit une pub de 45 secondes",
      caption:
        "NBC News, 11 décembre 2025 : McDonald's Pays-Bas retire son spot de Noël de 45 secondes généré par IA. Capture du 19 décembre 2026.",
      source: MCDO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La dirigeante de la société de production, citée par l'AFP, a défendu le travail en parlant de « dix personnes, cinq semaines, à plein temps ». Le temps passé n'est donc pas en cause. Il manquait une histoire propre à la marque : remplace le logo de fin par celui d'une pizzeria et le spot fonctionne pareil, avec le même message un peu amer pour une période où beaucoup de gens aiment se retrouver.",
    },
    {
      type: "p",
      text: "Coca-Cola a vécu deux Noëls de critiques avec ses pubs générées avant de retourner avec de vrais acteurs, je l'ai raconté dans [l'article sur la pub de Noël Coca-Cola de 2026](/blog/coca-cola-pub-noel-sans-ia). Et sur le fond, ce que je dis de la narration dans [les vidéos IA jolies mais vides](/blog/videos-ia-jolies-mais-vides) vaut encore plus pour une marque, parce que son nom reste collé à la vidéo.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre erreurs qui retournent l'histoire contre la marque",
    },
    {
      type: "h3",
      id: "erreur-origine-inventee",
      text: "L'histoire d'origine inventée",
    },
    {
      type: "p",
      text: "Symptôme : le générateur te propose un grand-père artisan, une boutique de 1920, un savoir-faire « transmis depuis quatre générations ». C'est joli et c'est faux. Présenter un ancrage historique ou artisanal qui n'existe pas peut tromper le client sur ce qu'il achète, et dans une petite ville, quelqu'un finira par s'en apercevoir.",
    },
    {
      type: "p",
      text: "Fix concret : chaque date, chaque lieu et chaque personne de ta vidéo doit renvoyer à une pièce que tu peux montrer. Si ta marque a deux ans, raconte ces deux ans. Une création récente avec un vrai déclic se raconte très bien.",
    },
    {
      type: "h3",
      id: "erreur-visage-reel",
      text: "Le visage d'une personne réelle généré sans accord",
    },
    {
      type: "p",
      text: "Symptôme : tu génères le fondateur jeune, une ancienne salariée ou un client à partir de photos, sans leur demander. Le droit à l'image s'applique aussi à une image recréée par IA.",
    },
    {
      type: "p",
      text: "Fix concret : accord écrit pour chaque personne réelle représentée, accord de la famille pour une personne décédée. Pour cadrer ça avec un client, regarde les clauses de [ton contrat de vidéo IA](/blog/contrat-video-ia-client). Sinon, montre le fondateur de dos, en silhouette, ou par ses outils.",
    },
    {
      type: "h3",
      id: "erreur-histoire-interchangeable",
      text: "L'histoire qui marche avec n'importe quel logo",
    },
    {
      type: "p",
      text: "Symptôme : la vidéo parle « d'excellence », « de passion », « de moments partagés ». Tu peux coller le logo d'une banque à la fin, rien ne cloche. C'est exactement le défaut du spot McDonald's ci-dessus.",
    },
    {
      type: "p",
      text: "Fix concret : fais le test du logo avant de monter. Si une autre marque peut signer la vidéo, ajoute un objet, un lieu ou un geste qui n'appartient qu'à toi. Pour la coutellerie, la planche de l'émouleur règle le problème en une seconde.",
    },
    {
      type: "h3",
      id: "erreur-sans-mention",
      text: "Des plans réalistes sans mention de l'IA",
    },
    {
      type: "p",
      text: "Symptôme : ton atelier de 1950 généré a l'air d'une vraie archive, et rien ne le dit. Le spectateur croit voir un document historique. Depuis le 2 août 2026, l'article 50 §4 du règlement européen sur l'IA impose à celui qui diffuse un tel hypertrucage de signaler qu'il a été généré ou manipulé.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ai-act.webp`,
      alt: "Page de l'article 50 du règlement européen sur l'intelligence artificielle sur artificialintelligenceact.eu, titrée Transparency Obligations for Providers and Deployers of Certain AI Systems, avec la mention d'entrée en application le 2 août 2026",
      caption:
        "L'article 50 du règlement européen sur l'IA, consulté le 19 décembre 2026 : les obligations de transparence s'appliquent depuis le 2 août 2026.",
      source: AI_ACT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fix concret : pour une œuvre manifestement créative, le texte se contente d'une mention qui ne gâche pas le visionnage. Une ligne au générique (« Les scènes d'époque ont été recréées par IA à partir des photos de famille ») et la même phrase dans la description suffisent.",
    },
    {
      type: "h2",
      id: "cette-semaine",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Ouvre une note et liste tes dix faits. Choisis-en un, écris la phrase avant, déclic, après, puis lis-la à quelqu'un qui ne connaît pas ta marque. S'il te pose une question sur la suite, tu tiens ton histoire. Ensuite seulement, fais le tri entre ce que tu vas filmer et ce que l'IA va recréer, et va chercher les vraies photos dans les tiroirs.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Raconter avant de générer",
      text: "Dans ma formation IA gratuite, on travaille l'écriture d'une histoire courte, le découpage en plans et la cohérence entre images générées et images filmées. Ce qu'il faut pour qu'une vidéo de marque ressemble à ta marque.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 19 décembre 2026 l'article de Marketing Dive sur le film d'origine de Toys\"R\"Us (25 juin 2024), l'article de NBC News sur le retrait de la pub de Noël de McDonald's Pays-Bas (11 décembre 2025) et la page de l'article 50 du règlement européen sur l'IA. Les captures ont été prises le même jour, sans accepter de cookies.",
        "La coutellerie de Thiers, sa famille et son client sont un exemple construit pour illustrer la méthode. Aucune vidéo n'a été générée pour cet article.",
      ],
      teste: [
        "Lecture des trois sources citées et vérification des dates",
        "Application de la méthode à un exemple construit",
      ],
      nonTeste: [
        "Génération des plans de l'exemple",
        "Visionnage complet des deux films cités",
      ],
      sources: [
        { label: "Marketing Dive, Toys R Us creates first brand film to use OpenAI's text-to-video tool (25/06/2024)", href: TOYSRUS },
        { label: "NBC News, McDonald's pulls AI-generated Christmas ad after social media backlash (11/12/2025)", href: MCDO },
        { label: "Règlement (UE) 2024/1689, article 50, sur artificialintelligenceact.eu", href: AI_ACT },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-19 -->
