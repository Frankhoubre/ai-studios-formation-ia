import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-14";
const IMG = "/images/articles/contrat-video-ia-client";
const CPI_L131_3 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006278959";
const CP_226_8 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049571542";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";
const USCO_AI = "https://www.copyright.gov/ai/";
const USCO_PART2 = "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf";
const RUNWAY_RIGHTS = "https://help.runwayml.com/hc/en-us/articles/18927776141715-Usage-rights";
const MIDJOURNEY_COMMERCIAL = "https://docs.midjourney.com/hc/en-us/articles/27870375276557-Using-Images-Videos-Commercially";

const FAQ = [
  {
    question: "Faut-il un contrat écrit pour une vidéo IA commandée par un client ?",
    answer:
      "Oui, dès que tu cèdes des droits. L'article L131-3 du Code de la propriété intellectuelle exige que chaque droit cédé fasse l'objet d'une mention distincte et que son domaine d'exploitation soit délimité (étendue, destination, lieu, durée). Un devis signé peut suffire s'il contient ces mentions, mais un mail « ok pour la vidéo » ne les contient presque jamais.",
  },
  {
    question: "Le client devient-il propriétaire de la vidéo IA que je lui livre ?",
    answer:
      "Il devient propriétaire des fichiers et titulaire des droits que tu lui cèdes, dans les limites écrites au contrat. Le problème, c'est que les parties purement générées ne sont pas forcément protégées par le droit d'auteur. Le Copyright Office américain a conclu le 29 janvier 2025 que des prompts seuls ne suffisent pas à faire de l'utilisateur l'auteur. Écris donc que tu cèdes les droits que tu détiens, sans promettre une protection que personne ne peut garantir.",
  },
  {
    question: "Dois-je dire au client que la vidéo est faite avec l'IA ?",
    answer:
      "Oui, et par écrit, avec la liste des outils utilisés. C'est d'abord une question de confiance, puis une question légale : depuis le 2 août 2026, l'article 50 de l'AI Act oblige le déployeur d'un système qui produit un hypertrucage (toi, en général, puisque c'est toi qui utilises l'outil pour ton activité) à signaler que le contenu a été généré ou manipulé. Le contrat doit dire comment cette mention suit la vidéo jusqu'à sa diffusion.",
  },
  {
    question: "Combien de révisions inclure dans un contrat de vidéo IA ?",
    answer:
      "Aucun texte ne fixe de nombre. Je conseille deux tours de révisions inclus, chacun avec un délai de retour pour le client, et une définition écrite de ce qu'est une révision. Changer un raccord de couleur en est une. Remplacer le personnage principal ou le décor est une nouvelle demande, facturée à part.",
  },
  {
    question: "Puis-je utiliser le visage ou la voix d'une vraie personne dans une vidéo client ?",
    answer:
      "Seulement avec son accord écrit, et c'est au client de te le fournir s'il t'envoie la photo ou l'enregistrement. L'article 226-8 du Code pénal punit la diffusion d'un contenu généré qui reprend l'image ou les paroles d'une personne sans son consentement, quand il n'apparaît pas à l'évidence comme généré ou n'est pas signalé comme tel. Ajoute au contrat une clause où le client garantit détenir ces autorisations.",
  },
  {
    question: "Dois-je livrer les prompts et les fichiers de projet au client ?",
    answer:
      "Pas par défaut. Les prompts, les images intermédiaires et les fichiers de montage sont ton outil de travail. Écris dans la liste des livrables ce qui est livré (formats, résolutions, versions) et indique que les sources ne le sont pas, sauf option payante. Le client qui veut pouvoir refaire la vidéo sans toi achète cette option.",
  },
];

export const contratVideoIaClient: Article = {
  title: "Contrat vidéo IA : droits, révisions et livrables",
  slug: "contrat-video-ia-client",
  description:
    "Contrat vidéo IA client : céder des droits qui tiennent, limiter les révisions, lister les livrables et la mention IA. Les 9 clauses à écrire avant de signer.",
  excerpt:
    "Une vidéo IA livrée sans contrat clair finit souvent en révisions sans fin ou en dispute sur les droits. Voici les 9 clauses à écrire, avec ce que disent vraiment la loi et les conditions de tes outils.",
  category: "business-creatif",
  tags: ["contrat vidéo ia", "cession de droits", "freelance vidéo ia", "ai act", "livrables", "client"],
  date: "2026-12-14",
  updatedAt: "2026-12-14",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/contrat-video-ia-client.webp",
  imageAlt:
    "Dans le chai voûté d'une cidrerie normande un après-midi de pluie, une gérante en gilet moutarde réfléchit, stylo en main, devant deux feuillets posés sur un tonneau, pendant qu'un vidéaste barbu lui montre un plan de verger sur un ordinateur portable",
  keywords: [
    "contrat vidéo ia",
    "livrables projet ia",
    "cession de droits vidéo ia",
    "clause ia contrat client",
    "mention ia vidéo",
  ],
  relatedSlugs: ["workflow-client-brief-livraison-ia", "fixer-prix-creation-ia-grille", "vendre-videos-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Ton client a validé la vidéo, payé l'acompte, et trois semaines plus tard il veut changer l'acteur principal « parce que c'est juste une génération ».** Ou il découvre sa pub déclinée en affiche dans le métro alors que tu avais imaginé un usage sur Instagram. Dans les deux cas, personne n'a menti : personne n'avait rien écrit.",
    },
    {
      type: "p",
      text: "Je te donne ici les 9 clauses que je mettrais dans un contrat de vidéo IA, ce que la loi française et les conditions des outils disent vraiment, et une méthode pour transformer tout ça en un document de deux pages que ton client signera sans appeler son avocat.",
    },
    {
      type: "p",
      text: "Le déroulé du projet, du brief à la livraison, est déjà traité dans [mon workflow client de A à Z](/blog/workflow-client-brief-livraison-ia). Ici, on s'occupe uniquement du papier, autrement dit de ce que tu cèdes et de ce que tu livres. Et je le dis tout de suite, je ne suis pas juriste : pour un gros contrat, fais relire.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'un contrat de vidéo IA doit régler en plus",
    },
    {
      type: "h3",
      id: "droits-incertains",
      text: "Tu cèdes des droits qui n'existent peut-être pas en entier",
    },
    {
      type: "p",
      text: "Dans un contrat vidéo classique, la cession de droits va de soi : tu as filmé, monté, étalonné, tu es l'auteur. Avec l'IA, une partie de l'image sort d'un modèle, et la question de savoir qui en est l'auteur n'a pas de réponse simple.",
    },
    {
      type: "p",
      text: "Une position nette vient des États-Unis. Dans la deuxième partie de son rapport sur le droit d'auteur et l'IA, publiée le 29 janvier 2025, le [Copyright Office américain](" + USCO_PART2 + ") conclut qu'avec la technologie actuelle, des prompts seuls ne donnent pas assez de contrôle humain pour faire de l'utilisateur l'auteur du résultat. Il ajoute que l'œuvre peut être protégée en tout ou partie quand l'IA sert d'outil et qu'un humain détermine les éléments expressifs.",
    },
    {
      type: "screenshot",
      src: `${IMG}-usco-part2.webp`,
      alt: "Page Copyright and Artificial Intelligence du site copyright.gov, avec le paragraphe d'introduction sur l'initiative lancée début 2023 et l'encadré Report on Copyright and Artificial Intelligence qui présente le rapport publié en plusieurs parties",
      caption: "Site du U.S. Copyright Office, page Copyright and Artificial Intelligence qui donne accès au rapport, partie 2 comprise. Capture du 14 décembre 2026.",
      source: USCO_AI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "En France, aucun texte ne règle spécifiquement le cas des images générées. Ce que j'en retiens pour ton contrat : ton montage, ton découpage, ton scénario, ta voix off, ta direction artistique sont ton travail. Les plans bruts générés sont une zone grise. **Tu cèdes donc les droits que tu détiens, et tu ne garantis pas au client une exclusivité absolue sur chaque pixel.**",
    },
    {
      type: "h3",
      id: "cgu-outils",
      text: "Les conditions de tes outils passent avant ton contrat",
    },
    {
      type: "p",
      text: "Chez Runway, la page d'aide sur les droits d'usage indique que tu conserves la propriété de ce que tu importes et génères, et que tu peux l'utiliser sans restriction commerciale de leur part, publicité produit comprise. Ton contrat ne pourra jamais donner au client plus que ce que l'outil t'a laissé.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-droits.webp`,
      alt: "Page Usage rights du centre d'aide de Runway : la phrase d'introduction indique que l'utilisateur conserve la propriété de ce qu'il importe et génère, puis la question Do I have commercial rights to my Runway generations reçoit la réponse Yes avec la liste des usages commerciaux couverts",
      caption: "Centre d'aide de Runway, article Usage rights. Capture du 14 décembre 2026.",
      source: RUNWAY_RIGHTS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Chez Midjourney, c'est plus nuancé. Tu possèdes tes images et tes vidéos, sauf deux exceptions écrites sur leur page d'usage commercial : une image d'un autre utilisateur que tu as agrandie reste à lui, et une entreprise qui réalise plus d'un million de dollars de chiffre d'affaires par an doit avoir un abonnement Pro ou Mega pour un usage commercial.",
    },
    {
      type: "screenshot",
      src: `${IMG}-midjourney-commercial.webp`,
      alt: "Page Using Images & Videos Commercially de la documentation Midjourney, avec la phrase sur la propriété des images et vidéos créées, puis deux exceptions numérotées : l'image d'un autre utilisateur agrandie et le seuil de 1 000 000 de dollars de chiffre d'affaires annuel qui impose un plan Pro ou Mega",
      caption: "Documentation Midjourney, page Using Images & Videos Commercially. Capture du 14 décembre 2026.",
      source: MIDJOURNEY_COMMERCIAL,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour chaque projet, relis la page équivalente de chaque outil utilisé, musique comprise. La musique a ses propres règles, je les ai détaillées dans [l'article sur les droits de la musique IA](/blog/musique-ia-droits-videos).",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Les 9 clauses d'un contrat vidéo IA client",
    },
    {
      type: "p",
      text: "Pour que ce soit concret, prenons un exemple construit pour l'article : une cidrerie normande commande trois spots de 20 secondes pour présenter sa nouvelle cuvée, en 16:9 pour son site et en 9:16 pour Instagram. Le vidéaste travaille avec un générateur vidéo, une voix off enregistrée par un comédien et une musique sous licence.",
    },
    {
      type: "table",
      caption: "Les 9 clauses et ce qu'elles écrivent pour les spots de la cidrerie (exemple construit)",
      headers: ["Clause", "Ce que tu écris", "Ce qu'elle t'évite"],
      rows: [
        ["1. Livrables", "3 spots de 20 s, chacun en 16:9 et 9:16, en 1080p, fichiers MP4, sous-titres SRT", "« Il me faut aussi une version carrée et une de 6 s »"],
        ["2. Outils et usage de l'IA", "Liste des outils utilisés, accord du client sur l'usage de l'IA générative", "Le client qui découvre l'IA après la diffusion"],
        ["3. Cession de droits", "Droits de reproduction et de représentation, sur le site et les réseaux de la cidrerie, en France, pour 3 ans", "L'affiche dans le métro jamais négociée"],
        ["4. Garanties", "Pas de reproduction volontaire d'une œuvre ou d'une personne existante, pas de garantie d'exclusivité sur les plans générés", "Une promesse impossible à tenir"],
        ["5. Éléments du client", "Le client garantit ses droits sur le logo, les photos et les textes qu'il fournit", "Payer pour sa photo trouvée sur Google"],
        ["6. Personnes réelles", "Autorisation écrite pour tout visage ou toute voix réels, fournie par le client", "Un clone vocal d'un salarié qui a quitté l'entreprise"],
        ["7. Mention IA", "Qui pose la mention « contenu généré par IA », où et sous quelle forme", "La question de l'AI Act réglée le jour de la mise en ligne"],
        ["8. Révisions", "2 tours inclus, retour sous 5 jours ouvrés, définition d'une révision", "Les allers-retours sans fin"],
        ["9. Paiement et archives", "Acompte, solde à la livraison, durée de conservation des fichiers, droit de montrer le projet dans ton portfolio", "Le client qui réclame ses fichiers deux ans après"],
      ],
    },
    {
      type: "p",
      text: "La clause 3 demande le plus de soin. L'[article L131-3 du Code de la propriété intellectuelle](" + CPI_L131_3 + ") impose que chacun des droits cédés fasse l'objet d'une mention distincte et que le domaine d'exploitation soit délimité « quant à son étendue et à sa destination, quant au lieu et quant à la durée ». Quatre paramètres, donc, à écrire noir sur blanc : quels supports, pour quel usage, dans quels pays, combien de temps.",
    },
    {
      type: "p",
      text: "Pour monter le document, je procède dans cet ordre :",
    },
    {
      type: "ol",
      items: [
        "**Pars du brief signé.** Reprends l'objectif, la durée et les supports du brief. Si le brief ne les donne pas, le contrat ne peut pas les inventer : retourne voir le client.",
        "**Liste les livrables au fichier près.** Nombre de vidéos, durées, formats, résolution, sous-titres, miniature. Ajoute une phrase : les prompts, images intermédiaires et fichiers de montage ne sont pas livrés.",
        "**Écris la cession avec ses quatre paramètres.** Étendue (reproduction, représentation, adaptation si le client veut recouper), destination, lieu, durée. Chaque extension (TV, affichage, monde entier) devient une option chiffrée.",
        "**Nomme les outils.** Générateur vidéo, générateur d'images, voix, musique. Joins le lien vers la page de droits de chacun dans ton dossier de projet.",
        "**Règle les personnes réelles et la mention IA.** Qui fournit les autorisations, qui affiche la mention, avec quel texte.",
        "**Définis une révision.** Un ajustement sur un plan existant (couleur, rythme, texte, son) est une révision. Un nouveau personnage, un nouveau décor ou un nouveau scénario est une nouvelle demande, au tarif prévu.",
        "**Fais signer avant de générer.** Le premier crédit dépensé sans contrat signé, c'est toi qui le paies si le client se retire.",
      ],
    },
    {
      type: "p",
      text: "Pour le prix de chaque option (durée supplémentaire, territoire élargi, tour de révision en plus), sers-toi de [ma grille de tarifs de création IA](/blog/fixer-prix-creation-ia-grille) : chaque extension de droits a son prix, écrit dans le devis avant la réunion de signature.",
    },
    {
      type: "p",
      text: "> Pro Tip : ajoute en annexe une planche avec une image de chaque plan validé au storyboard. Le jour où le client demande une « petite modification », tu compares avec la planche signée : si le plan change de nature, c'est une nouvelle demande, et tu as la preuve sous les yeux.",
    },
    {
      type: "h3",
      id: "clause-mention-ia",
      text: "La mention IA : qui la pose, et quand elle est obligatoire",
    },
    {
      type: "p",
      text: "Depuis le 2 août 2026, l'[article 50 de l'AI Act](" + AI_ACT_50 + ") s'applique. Son paragraphe 4 vise les hypertrucages : le déployeur d'un système d'IA qui génère ou manipule une image, un son ou une vidéo ressemblant à des personnes, des lieux ou des événements réels doit indiquer que le contenu a été généré ou manipulé. Le déployeur, au sens du règlement, c'est celui qui utilise le système dans un cadre professionnel. Pour une œuvre manifestement artistique, créative, satirique ou de fiction, l'obligation se limite à signaler l'existence de ces contenus d'une manière qui ne gêne pas la diffusion de l'œuvre.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ai-act-50.webp`,
      alt: "Page de l'article 50 du règlement européen sur l'IA sur le site artificialintelligenceact.eu, titre Transparency Obligations for Providers and Deployers of Certain AI Systems, mention Comes into force 2 August 2026 et début du texte des paragraphes 1 et 2",
      caption: "Texte de l'article 50 de l'AI Act sur artificialintelligenceact.eu, avec la date d'application du 2 août 2026. Capture du 14 décembre 2026.",
      source: AI_ACT_50,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Dans le cas de la cidrerie, le vidéaste génère et la cidrerie publie. Le contrat prévoit donc que tu livres les spots avec la mention incrustée et le texte à reprendre en légende, et que le client s'engage à ne pas la retirer. Les spots ne montrent pas de vraies personnes, mais un verger réaliste peut passer pour une vraie prise de vue : dans le doute, je mettrais la mention.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les clauses qui se retournent contre toi",
    },
    {
      type: "h3",
      id: "erreur-tous-droits",
      text: "« Tous droits, monde entier, pour toujours »",
    },
    {
      type: "p",
      text: "Le client l'exige, tu acceptes pour signer vite, et tu as vendu pour le prix d'un spot Instagram ce qui vaut une campagne nationale. En plus, une cession aussi vague colle mal avec l'exigence de délimitation de l'article L131-3.",
    },
    {
      type: "p",
      text: "Fix concret : propose une cession limitée au besoin réel du brief, puis une grille d'extensions chiffrées. Le client voit qu'il peut tout avoir, à un prix.",
    },
    {
      type: "h3",
      id: "erreur-revisions",
      text: "« Révisions jusqu'à satisfaction »",
    },
    {
      type: "p",
      text: "Avec l'IA, chaque demande semble gratuite pour le client, puisqu'il suffit de « relancer ». Tu te retrouves au neuvième tour, avec un forfait qui ne bouge pas et des crédits qui fondent.",
    },
    {
      type: "p",
      text: "Fix concret : deux tours inclus, un délai de retour, et la définition écrite d'une révision. Au-delà, un prix par tour fixé dès le départ. Le client n'a aucune surprise, toi non plus.",
    },
    {
      type: "h3",
      id: "erreur-visage",
      text: "La photo d'un comédien envoyée « pour l'inspiration »",
    },
    {
      type: "p",
      text: "Le client t'envoie la photo d'un acteur connu ou d'un ancien salarié, et te demande un personnage « qui lui ressemble ». Si le résultat est reconnaissable et diffusé sans accord, l'[article 226-8 du Code pénal](" + CP_226_8 + ") prévoit jusqu'à un an d'emprisonnement et 15 000 euros d'amende, deux ans et 45 000 euros quand la diffusion passe par un service en ligne.",
    },
    {
      type: "p",
      text: "Fix concret : la clause 6 impose une autorisation écrite pour tout visage ou toute voix réels. Sans elle, tu crées un personnage original. Pour les cas limites, l'article sur [le deepfake et le droit des créateurs](/blog/deepfake-createur-droit) détaille la frontière.",
    },
    {
      type: "h3",
      id: "erreur-exclusivite",
      text: "Promettre que personne n'aura la même image",
    },
    {
      type: "p",
      text: "Le client veut l'exclusivité sur « son » verger généré. Or deux utilisateurs qui écrivent des prompts proches peuvent obtenir des images proches, et tu ne contrôles pas ce que le modèle produit pour les autres.",
    },
    {
      type: "p",
      text: "Fix concret : garantis l'exclusivité de ce que tu maîtrises (le montage, le scénario, la voix off, la musique sous licence exclusive si le client la paie) et engage-toi à ne pas revendre les plans livrés à un autre client. Pas plus.",
    },
    {
      type: "h2",
      id: "avant-prochain-devis",
      text: "Avant ton prochain devis",
    },
    {
      type: "p",
      text: "Reprends ton dernier projet client et relis ce que tu avais envoyé. Si tu n'y trouves ni les quatre paramètres de la cession, ni la définition d'une révision, ni la ligne sur la mention IA, écris ces trois paragraphes aujourd'hui et colle-les dans ton modèle de devis. Ils te protégeront dès le prochain client. Et si tu cherches encore ce client, commence par [les débouchés de la vidéo IA](/blog/vendre-videos-ia).",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Vendre des vidéos IA sans te faire déborder",
      text: "Dans ma formation IA gratuite, on travaille le brief, le storyboard et la validation plan par plan. Ce sont ces étapes qui rendent un contrat facile à écrire et facile à faire respecter.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 14 décembre 2026 l'article L131-3 du Code de la propriété intellectuelle (texte consulté via une reproduction de marche-public.fr, Légifrance bloquant la lecture automatique ce jour-là), le texte de l'article 50 de l'AI Act sur artificialintelligenceact.eu, la page Copyright and Artificial Intelligence du U.S. Copyright Office et la partie 2 de son rapport (29 janvier 2025), l'article Usage rights du centre d'aide de Runway et la page Using Images & Videos Commercially de Midjourney. L'article 226-8 du Code pénal a été lu le 18 septembre 2026 pour un article précédent. Les captures ont été prises le 14 décembre 2026.",
        "La cidrerie est un exemple construit. Le nombre de révisions, les délais et la durée de cession du tableau sont des recommandations personnelles, aucun texte ne les fixe. Je ne suis pas juriste : pour un contrat important, fais relire par un avocat en propriété intellectuelle.",
      ],
      teste: ["Lecture des textes de loi et des pages de conditions citées"],
      nonTeste: [
        "Validité d'une clause précise devant un tribunal français",
        "Conditions d'utilisation des autres générateurs vidéo du marché",
      ],
      sources: [
        { label: "Légifrance, article L131-3 du Code de la propriété intellectuelle", href: CPI_L131_3 },
        { label: "Légifrance, article 226-8 du Code pénal", href: CP_226_8 },
        { label: "AI Act, article 50 (artificialintelligenceact.eu)", href: AI_ACT_50 },
        { label: "U.S. Copyright Office, Copyright and Artificial Intelligence", href: USCO_AI },
        { label: "U.S. Copyright Office, rapport partie 2 Copyrightability (29/01/2025)", href: USCO_PART2 },
        { label: "Runway, Usage rights", href: RUNWAY_RIGHTS },
        { label: "Midjourney, Using Images & Videos Commercially", href: MIDJOURNEY_COMMERCIAL },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-14 -->
