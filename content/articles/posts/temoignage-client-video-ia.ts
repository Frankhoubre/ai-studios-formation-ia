import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-15";
const IMG = "/images/articles/temoignage-client-video-ia";
const DGCCRF_AVIS = "https://economie.gouv.fr/dgccrf/les-fiches-pratiques/avis-en-ligne-attention-aux-faux-commentaires";
const CONSO_L121_4 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563107";
const FTC_RULE = "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials";
const HEYGEN_CONSENT = "https://help.heygen.com/en/articles/12092609-recording-your-consent-video";
const DESCRIPT_PRICING = "https://www.descript.com/pricing";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";
const HEYGEN_CONSENT_DOC = "https://www.heygen.com/docs/avatar-consent";

const FAQ = [
  {
    question: "A-t-on le droit de créer un témoignage client avec l'IA ?",
    answer:
      "Tu as le droit de mettre en forme un vrai témoignage avec l'IA : nettoyer le son, couper les hésitations, ajouter des sous-titres et des plans d'illustration. Tu n'as pas le droit d'inventer le client ou ses paroles. La DGCCRF rappelle que diffuser de faux avis, se présenter faussement comme un consommateur ou modifier des avis pour promouvoir un produit constitue une pratique commerciale trompeuse, punie de deux ans d'emprisonnement et 300 000 euros d'amende.",
  },
  {
    question: "Le client ne veut pas apparaître à l'écran, comment faire ?",
    answer:
      "Trois options honnêtes : sa voix seule sur des plans de ses mains, de son chantier ou du produit chez lui ; ses mots en texte animé, signés de son prénom ; ou un avatar créé avec son accord écrit, présenté clairement comme tel. L'option à éviter, c'est l'avatar de banque d'images qui lit son avis comme si c'était lui.",
  },
  {
    question: "Peut-on raccourcir un témoignage sans le trahir ?",
    answer:
      "Oui, si chaque coupe garde le sens de la phrase d'origine. Enlever des « euh », une digression ou une répétition, c'est du montage. Recoller la moitié d'une phrase avec la moitié d'une autre pour fabriquer un compliment que le client n'a jamais formulé, c'est modifier son avis. Fais valider le montage final par le client, par écrit.",
  },
  {
    question: "Faut-il signaler l'usage de l'IA dans une vidéo témoignage ?",
    answer:
      "Si la vidéo contient un avatar, une voix clonée ou un plan généré qui montre une scène qu'on pourrait croire réelle, oui : depuis le 2 août 2026, l'article 50 de l'AI Act impose au déployeur de signaler un hypertrucage. Un nettoyage audio ou des sous-titres automatiques ne posent pas ce problème. En cas de doute, une ligne en fin de vidéo suffit et elle ne coûte rien.",
  },
  {
    question: "Quel outil utiliser pour monter un témoignage client avec l'IA ?",
    answer:
      "Un éditeur qui travaille sur la transcription fait l'essentiel du travail. Descript, par exemple, inclut dès son offre Hobbyist (16 dollars par mois en annuel, 10 heures de média par mois) la transcription, Studio Sound pour nettoyer le son et la suppression des mots de remplissage. Pour un avatar, HeyGen exige une vidéo de consentement de la personne filmée.",
  },
  {
    question: "Et si je travaille pour un client américain ?",
    answer:
      "La FTC a adopté en août 2024 une règle qui interdit de créer, vendre ou diffuser de faux témoignages, y compris ceux attribués à une personne qui n'existe pas, comme les avis générés par IA, ou à quelqu'un qui n'a pas réellement utilisé le produit. Le principe est le même qu'en France : le témoin doit exister et avoir vécu ce qu'il raconte.",
  },
];

export const temoignageClientVideoIa: Article = {
  title: "Témoignage client en vidéo avec l'IA, sans tricher",
  slug: "temoignage-client-video-ia",
  description:
    "Témoignage client vidéo IA : filmer un vrai client, monter avec l'IA, proposer un avatar avec accord. Ce que la loi interdit et la méthode en 7 étapes.",
  excerpt:
    "L'IA fait gagner des heures sur un témoignage client vidéo, à une condition : partir d'un vrai client et de ses vrais mots. Méthode en 7 étapes, outils et limites légales.",
  category: "business-creatif",
  tags: ["témoignage client", "vidéo ia", "avatar ia", "preuve sociale", "montage ia", "faux avis"],
  date: "2026-12-15",
  updatedAt: "2026-12-15",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/temoignage-client-video-ia.webp",
  imageAlt:
    "Dans une cuisine de chalet en chêne tout juste rénovée qui donne sur une pente enneigée un matin d'hiver, une retraitée parle face à une caméra sur pied pendant qu'un jeune vidéaste, assis hors champ avec un carnet, l'écoute et vérifie le niveau du son",
  keywords: [
    "témoignage client vidéo ia",
    "vidéo témoignage client",
    "avatar ia témoignage",
    "faux avis client",
    "montage témoignage ia",
  ],
  relatedSlugs: ["ugc-ia-pour-marques", "avatars-ia-ugc-presentateur-virtuel", "contrat-video-ia-client"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Pour moi, un client content qui parle 40 secondes face caméra vaut mieux que ta plus belle pub, et c'est presque toujours la vidéo qu'on remet à plus tard.** Le client accepte au téléphone, puis il bafouille, la lumière est moche, le son résonne dans la cuisine, et la vidéo finit dans un dossier.",
    },
    {
      type: "p",
      text: "L'IA règle presque tous ces problèmes. Elle nettoie le son, coupe les hésitations en deux clics, sous-titre, recadre en vertical, ajoute des plans d'illustration. Elle permet aussi de fabriquer un témoignage de toutes pièces, avec un avatar souriant qui récite un avis écrit par la marque. Ce second usage est interdit en France, et je vais te montrer pourquoi avec les textes.",
    },
    {
      type: "p",
      text: "Ma règle de départ : le client existe, ses mots sont les siens, et l'IA s'occupe de tout le reste. Avec ça, tu as une méthode en 7 étapes, une solution quand il refuse d'apparaître, et quatre erreurs qui changent un bon témoignage en faux avis. Pour la vidéo produit de type créateur, sans témoin réel, lis plutôt [mon guide de l'UGC IA pour les marques](/blog/ugc-ia-pour-marques).",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Un témoignage IA commence par un vrai client",
    },
    {
      type: "h3",
      id: "ce-que-dit-la-loi",
      text: "La loi française vise le faux avis, quel que soit le format",
    },
    {
      type: "p",
      text: "Un témoignage vidéo est un avis de consommateur filmé. La fiche de la DGCCRF « Avis en ligne : attention aux faux commentaires » (mise à jour le 27 mars 2024) liste ce que le Code de la consommation interdit au professionnel : se présenter faussement comme un consommateur, affirmer que des avis viennent de clients sans l'avoir vérifié, diffuser ou faire diffuser de faux avis, et modifier des avis pour promouvoir un produit.",
    },
    {
      type: "screenshot",
      src: `${IMG}-dgccrf.webp`,
      alt: "Fiche pratique de la DGCCRF sur economie.gouv.fr intitulée Avis en ligne : attention aux faux commentaires, écrite le 27/03/2024, avec le chapeau qui invite à se méfier des avis de consommateurs sur internet",
      caption: "Fiche pratique de la DGCCRF « Avis en ligne : attention aux faux commentaires ». Capture du 15 décembre 2026.",
      source: DGCCRF_AVIS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La même fiche précise la sanction : **deux ans d'emprisonnement et 300 000 euros d'amende**, une amende qui peut monter à 10 % du chiffre d'affaires annuel moyen. Elle ajoute que celui qui apporte sciemment aide ou assistance encourt les mêmes peines. Lis cette phrase deux fois si tu es vidéaste : le prestataire qui fabrique le faux témoignage n'est pas à l'abri parce que c'est la marque qui l'a commandé. Le texte de référence est l'[article L121-4 du Code de la consommation](" + CONSO_L121_4 + "), dans sa version issue de l'ordonnance du 22 décembre 2021.",
    },
    {
      type: "h3",
      id: "role-de-l-ia",
      text: "Ce que l'IA a le droit de toucher",
    },
    {
      type: "p",
      text: "En pratique, tout ce qui améliore la façon dont le client est vu et entendu est permis : son, lumière, cadrage, rythme, sous-titres, plans de coupe. Tout ce qui change ce qu'il dit, ou qui il est, ne l'est pas. Un avatar peut rester dans la première catégorie, à condition que le client ait donné son accord et que le spectateur sache qu'il regarde un avatar.",
    },
    {
      type: "h3",
      id: "regle-ftc",
      text: "Aux États-Unis, la FTC nomme les avis générés par IA",
    },
    {
      type: "p",
      text: "Si tu travailles pour une marque qui vend aux États-Unis, la règle est encore plus explicite. Le 14 août 2024, la Federal Trade Commission a annoncé une règle qui interdit de créer, vendre ou diffuser de faux avis et témoignages. Le communiqué cite les avis attribués à quelqu'un qui n'existe pas, « such as AI-generated fake reviews », et ceux d'une personne qui n'a pas réellement utilisé le produit.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ftc.webp`,
      alt: "Communiqué de presse de la Federal Trade Commission du 14 août 2024 intitulé Federal Trade Commission Announces Final Rule Banning Fake Reviews and Testimonials, avec le sous-titre qui mentionne la dissuasion des faux avis générés par IA",
      caption: "Communiqué de la FTC du 14 août 2024 sur la règle contre les faux avis et témoignages. Capture du 15 décembre 2026.",
      source: FTC_RULE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Faire un témoignage client vidéo avec l'IA en 7 étapes",
    },
    {
      type: "p",
      text: "Prenons un exemple construit pour l'article : un cuisiniste savoyard veut trois témoignages pour son site et ses réseaux. Sa première cliente, Claire, 64 ans, a fait refaire sa cuisine en chêne au printemps. Elle est ravie, elle parle bien au téléphone, et elle déteste se voir en vidéo.",
    },
    {
      type: "table",
      caption: "Ce que l'IA peut faire sur un témoignage client, et la limite à ne pas franchir",
      headers: ["Étape", "Ce que l'IA fait bien", "La limite"],
      rows: [
        ["Préparation", "Transformer tes notes d'appel en 5 questions ouvertes", "Les questions, pas les réponses"],
        ["Son", "Retirer l'écho et le bruit de fond (Studio Sound chez Descript, par exemple)", "Ne pas recréer une phrase mal enregistrée avec une voix clonée sans accord"],
        ["Montage", "Couper les hésitations depuis la transcription", "Chaque coupe garde le sens de la phrase d'origine"],
        ["Illustration", "Générer des plans d'ambiance ou animer les photos du chantier", "Ne jamais montrer un résultat que le produit ne donne pas"],
        ["Formats", "Recadrer en 9:16, sous-titrer, traduire", "Faire relire la traduction par le client s'il parle la langue"],
        ["Client absent de l'image", "Voix seule, texte animé, ou avatar avec accord", "Jamais un avatar de banque d'images à la place du client"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Obtiens l'accord écrit avant de filmer.** Un formulaire d'une page : usage (site, réseaux, publicité), durée, droit de retrait, et une case séparée pour un éventuel avatar ou une voix synthétique.",
        "**Prépare 5 questions ouvertes.** « Qu'est-ce qui vous inquiétait avant les travaux ? » obtient une histoire, « Êtes-vous satisfaite ? » obtient un oui.",
        "**Tourne 15 minutes pour garder 40 secondes.** Un téléphone récent posé sur un pied, la fenêtre de côté, un micro-cravate. Tu poses la question, puis tu te tais, même quand le silence devient gênant.",
        "**Nettoie le son et transcris.** Dans un éditeur basé sur la transcription, tu supprimes les « euh » et les digressions en effaçant le texte, la vidéo suit.",
        "**Monte autour d'une seule histoire.** Le problème avant, le moment où ça a changé, le résultat aujourd'hui. Coupe tout le reste, même les compliments qui ne racontent rien.",
        "**Illustre avec du vrai.** Les photos avant et après du chantier, animées doucement, valent mieux qu'une cuisine générée qui ne ressemble pas à celle de Claire.",
        "**Fais valider le montage final par le client, par écrit.** Un mail « je valide cette version » suffit. Garde-le avec le formulaire d'accord et les rushes.",
      ],
    },
    {
      type: "p",
      text: "Pour l'étape 4, prends un éditeur qui travaille sur la transcription. Sur la page tarifs de Descript, l'offre Hobbyist (16 dollars par mois facturés à l'année, 10 heures de média par mois) liste déjà Studio Sound et la suppression des mots de remplissage. Pour les sous-titres, tu as le détail des réglages dans [le guide des sous-titres automatiques](/blog/sous-titres-automatiques-ia-video).",
    },
    {
      type: "screenshot",
      src: `${IMG}-descript.webp`,
      alt: "Page Pricing de Descript en facturation annuelle avec quatre offres : Hobbyist à 16 dollars par personne et par mois, Creator à 24 dollars, Business à 50 dollars et Enterprise sur devis",
      caption: "Page tarifs de Descript, facturation annuelle affichée. Capture du 15 décembre 2026.",
      source: DESCRIPT_PRICING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "> Pro Tip : demande au client de reformuler ta question dans sa réponse. « Avant les travaux, ce qui m'inquiétait, c'était… » donne une phrase qui tient seule au montage. « Le budget » tout court t'oblige à garder ta question dans la vidéo.",
    },
    {
      type: "h3",
      id: "client-hors-champ",
      text: "Quand le client refuse d'apparaître",
    },
    {
      type: "p",
      text: "Claire ne veut pas se voir. Tu as trois options honnêtes. La plus simple : sa voix, enregistrée au téléphone puis nettoyée, sur des plans de sa cuisine et de ses mains qui ouvrent un tiroir. La deuxième : ses phrases en texte animé, signées « Claire, cliente à Chambéry ». La troisième : un avatar à son image, ce qui suppose qu'elle accepte d'être filmée au moins une fois.",
    },
    {
      type: "p",
      text: "HeyGen a cadré ce dernier cas. Sa page d'aide sur la vidéo de consentement indique que la personne doit enregistrer elle-même une courte vidéo d'accord, en même temps que les images servant à créer l'avatar, y compris quand c'est quelqu'un d'autre qui crée l'avatar pour elle. Attention, la documentation développeur de HeyGen précise qu'il n'y a pas ce contrôle pour un avatar créé à partir d'une simple photo : là, l'accord écrit est entièrement à ta charge.",
    },
    {
      type: "screenshot",
      src: `${IMG}-heygen.webp`,
      alt: "Page d'aide HeyGen Recording your Consent Video : un paragraphe explique qu'une vidéo de consentement est exigée pour chaque avatar vidéo, et qu'une personne dont on crée l'avatar doit enregistrer sa propre vidéo, au besoin depuis son téléphone via un QR code",
      caption: "Centre d'aide HeyGen, article Recording your Consent Video. Capture du 15 décembre 2026.",
      source: HEYGEN_CONSENT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si tu choisis l'avatar, dis-le à l'écran. Depuis le 2 août 2026, l'[article 50 de l'AI Act](" + AI_ACT_50 + ") oblige le déployeur d'un système qui produit un hypertrucage à signaler que le contenu a été généré ou manipulé. Un témoignage où un avatar parle à la place d'une vraie cliente rentre dans ce cas. Pour comparer les outils d'avatar eux-mêmes, j'ai fait le tour dans [l'article sur les avatars UGC et présentateurs virtuels](/blog/avatars-ia-ugc-presentateur-virtuel).",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre façons de transformer un vrai témoignage en faux avis",
    },
    {
      type: "h3",
      id: "erreur-coupe",
      text: "La coupe qui fabrique une phrase",
    },
    {
      type: "p",
      text: "Claire dit : « Au début je trouvais ça cher, et puis finalement le délai a été tenu. » Au montage, il reste « je trouvais ça… finalement… tenu ». Aucune de ces syllabes n'est inventée, et pourtant le sens a changé. C'est précisément ce que vise l'interdiction de modifier un avis.",
    },
    {
      type: "p",
      text: "Fix concret : relis chaque coupe en te demandant si la cliente reconnaîtrait sa phrase. Et garde la validation écrite du montage final, c'est ta meilleure protection.",
    },
    {
      type: "h3",
      id: "erreur-composite",
      text: "Le client composite",
    },
    {
      type: "p",
      text: "Trois clients ont dit chacun une bonne chose, alors on les fusionne dans un seul avatar « Sophie, 42 ans ». Sophie n'existe pas. Peu importe que chaque phrase soit authentique, le spectateur croit entendre une personne réelle qui a tout vécu.",
    },
    {
      type: "p",
      text: "Fix concret : trois témoins, trois prénoms, trois séquences. Ou une vidéo de marque assumée, qui cite les avis comme des avis, en texte, avec le prénom de chaque auteur.",
    },
    {
      type: "h3",
      id: "erreur-voix-clonee",
      text: "La voix clonée qui « répare » une phrase",
    },
    {
      type: "p",
      text: "La meilleure réponse a été couverte par un aboiement, alors tu la fais redire par un clone de la voix du client. Techniquement, ça se fait vite. Sans son accord explicite pour cet usage précis, tu lui fais dire une phrase qu'il n'a jamais prononcée de cette façon.",
    },
    {
      type: "p",
      text: "Fix concret : rappelle le client, il redira la phrase au téléphone en 30 secondes. Ou mets-la en sous-titre sur un plan de coupe. Les limites du clonage vocal sont détaillées dans [mon guide de la voix off IA](/blog/voix-off-ia-guide).",
    },
    {
      type: "h3",
      id: "erreur-plan-genere",
      text: "Le plan généré qui promet plus que le produit",
    },
    {
      type: "p",
      text: "Pour illustrer la cuisine de Claire, tu génères une cuisine de magazine, plus grande, plus lumineuse, avec un îlot qu'elle n'a pas. Le témoignage dit vrai, l'image ment, et c'est l'image que le spectateur retient.",
    },
    {
      type: "p",
      text: "Fix concret : les plans générés servent à l'ambiance (une matinée d'hiver, une tasse de café, une rue de Chambéry), jamais au résultat. Le résultat, ce sont les vraies photos du chantier.",
    },
    {
      type: "h2",
      id: "premier-temoignage",
      text: "Ton premier témoignage cette semaine",
    },
    {
      type: "p",
      text: "Choisis le client le plus content de ton dernier trimestre, envoie-lui le formulaire d'accord et les cinq questions, et propose-lui un appel vidéo de 15 minutes. Pour un premier essai, prévois une heure ou deux de montage pour en tirer 40 secondes. Avant de proposer ce service à tes propres clients, ajoute une ligne sur la validation du montage dans [ton contrat de vidéo IA](/blog/contrat-video-ia-client).",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Monter vite, sans tricher",
      text: "Dans ma formation IA gratuite, on travaille le son, le montage et les plans d'illustration générés. Tout ce qu'il faut pour sortir un témoignage client propre, de l'appel au fichier validé.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 15 décembre 2026 la fiche pratique de la DGCCRF « Avis en ligne : attention aux faux commentaires » (écrite le 27 mars 2024), le communiqué de la Federal Trade Commission du 14 août 2024, l'article Recording your Consent Video du centre d'aide HeyGen, la documentation développeur HeyGen sur le consentement des avatars et la page tarifs de Descript. Les captures ont été prises le 15 décembre 2026. L'article 50 de l'AI Act a été relu le 14 décembre 2026 pour un article précédent.",
        "Le cuisiniste et sa cliente Claire sont un exemple construit pour l'article. Aucun outil n'a été testé sur un vrai témoignage pour cet article. Je ne suis pas juriste : pour une campagne publicitaire importante, fais relire par un avocat.",
      ],
      teste: ["Lecture des textes et pages cités, relevé des prix Descript affichés le 15/12/2026"],
      nonTeste: [
        "Qualité de Studio Sound sur un enregistrement réel",
        "Création d'un avatar HeyGen avec vidéo de consentement",
      ],
      sources: [
        { label: "DGCCRF, Avis en ligne : attention aux faux commentaires (27/03/2024)", href: DGCCRF_AVIS },
        { label: "Légifrance, article L121-4 du Code de la consommation", href: CONSO_L121_4 },
        { label: "FTC, Final Rule Banning Fake Reviews and Testimonials (14/08/2024)", href: FTC_RULE },
        { label: "HeyGen, Recording your Consent Video", href: HEYGEN_CONSENT },
        { label: "HeyGen, documentation Avatar consent", href: HEYGEN_CONSENT_DOC },
        { label: "Descript, Pricing", href: DESCRIPT_PRICING },
        { label: "AI Act, article 50 (artificialintelligenceact.eu)", href: AI_ACT_50 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-15 -->
