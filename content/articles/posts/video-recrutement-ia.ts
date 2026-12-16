import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-16";
const IMG = "/images/articles/video-recrutement-ia";
const SP_OFFRE = "https://www.service-public.gouv.fr/entreprendre/vosdroits/F39133";
const AI_DESK_EMPLOI = "https://ai-act-service-desk.ec.europa.eu/en/employment-0";
const AI_ANNEXE_3 = "https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3";
const EP_OMNIBUS = "https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";
const DIRECTIVE_SALAIRES = "https://eur-lex.europa.eu/eli/dir/2023/970/oj";

const FAQ = [
  {
    question: "Peut-on faire une vidéo de recrutement entièrement avec l'IA ?",
    answer:
      "Techniquement oui, mais tu perds ce que le candidat vient chercher : voir les vrais collègues et le vrai lieu de travail. Je garde l'IA pour la fabrication (montage sur la transcription, sous-titres, déclinaisons en vertical) et je filme les salariés pour de vrai. Un avatar peut présenter les étapes du recrutement, à condition d'être présenté comme un avatar.",
  },
  {
    question: "Une vidéo de recrutement doit-elle respecter les règles d'une offre d'emploi ?",
    answer:
      "Si elle présente un poste précis, elle joue le rôle d'une offre et le Code du travail s'applique : texte en français pour un poste en France (L5331-4), aucune mention liée au sexe ou à l'âge sauf exceptions prévues, aucune allégation fausse ou susceptible d'induire en erreur (L5331-3). Service-public.fr indique jusqu'à un an d'emprisonnement et 37 500 euros d'amende pour les mentions trompeuses.",
  },
  {
    question: "A-t-on besoin de l'accord écrit des salariés filmés ?",
    answer:
      "Oui. La CNIL rappelle que chacun a un droit exclusif sur son image et recommande une autorisation écrite. Pour une vidéo de recrutement, précise les supports (page carrière, LinkedIn, salons), la durée, et ce qui se passe si la personne quitte l'entreprise. Ajoute une case séparée si tu prévois un avatar ou une voix synthétique.",
  },
  {
    question: "Utiliser l'IA pour cibler la diffusion d'une offre, c'est un problème ?",
    answer:
      "Ça peut l'être. L'annexe III de l'AI Act classe à haut risque les systèmes d'IA utilisés pour publier des offres d'emploi ciblées. Le service d'assistance de la Commission précise qu'une publicité de marque employeur qui ne vise aucun poste précis sort de ce cas. Les obligations des systèmes de l'annexe III s'appliquent à partir du 2 décembre 2027, depuis le Digital Omnibus.",
  },
  {
    question: "Faut-il indiquer le salaire dans une vidéo de recrutement ?",
    answer:
      "Ce n'est pas obligatoire aujourd'hui en France, mais la directive européenne 2023/970 sur la transparence des rémunérations prévoit d'informer le candidat de la rémunération ou d'une fourchette. Service-public.fr indique que sa transposition est en cours. Si tu affiches un salaire dans la vidéo, il doit être exactement celui de l'offre écrite.",
  },
  {
    question: "Quelle durée pour une vidéo de recrutement ?",
    answer:
      "Il n'y a pas de durée légale. Je fais une version d'une minute à une minute trente pour la page carrière, où le candidat est déjà intéressé, puis des coupes de 20 à 30 secondes en vertical pour les réseaux, chacune autour d'une seule personne et d'une seule phrase forte.",
  },
];

export const videoRecrutementIa: Article = {
  title: "Vidéo de recrutement IA : de vrais collègues à l'écran",
  slug: "video-recrutement-ia",
  description:
    "Vidéo de recrutement avec l'IA : filmer de vrais salariés, monter et décliner avec l'IA, respecter le Code du travail et l'AI Act. Méthode en 7 étapes.",
  excerpt:
    "Une vidéo de recrutement montre de vrais collègues. L'IA fait le montage, les sous-titres et les formats. Méthode en 7 étapes, règles de l'offre d'emploi et point AI Act sur la diffusion ciblée.",
  category: "business-creatif",
  tags: ["recrutement", "marque employeur", "vidéo ia", "offre d'emploi", "ai act", "montage ia"],
  date: "2026-12-16",
  updatedAt: "2026-12-16",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/video-recrutement-ia.webp",
  imageAlt:
    "Sur un toit de zinc de Rouen un matin d'hiver, avec la flèche de la cathédrale dans la brume, deux couvreurs en harnais plient une bande de zinc en riant pendant qu'un jeune vidéaste accroupi près d'une cheminée en briques les filme au smartphone sur une petite poignée stabilisée",
  keywords: [
    "vidéo recrutement ia",
    "marque employeur ia",
    "vidéo marque employeur",
    "offre d'emploi vidéo",
    "ia recrutement ai act",
  ],
  relatedSlugs: ["video-ia-pour-entreprise", "photos-corporate-equipe-ia", "avatars-ia-formation-entreprise"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Un candidat qui regarde ta vidéo de recrutement cherche une seule chose : à quoi ressemblera son lundi matin chez toi.** Deux collègues qui racontent leur journée sur place lui répondent mieux que des images de drone au-dessus du siège.",
    },
    {
      type: "p",
      text: "L'IA rend cette vidéo beaucoup moins chère à produire : tu montes en effaçant du texte, les sous-titres sortent tout seuls, une interview de vingt minutes donne cinq formats. Elle permet aussi de fabriquer un faux salarié souriant dans un faux bureau. Ce second usage abîme ta marque employeur et peut tomber sous le coup du Code du travail.",
    },
    {
      type: "p",
      text: "Tu repars avec une méthode en 7 étapes, les règles d'une offre d'emploi qui s'appliquent aussi à la vidéo, et un point facile à manquer : l'AI Act range la diffusion ciblée d'offres d'emploi par IA parmi les usages à haut risque. Pour les autres vidéos de ton entreprise (produit, formation, communication interne), commence par [mon guide de la vidéo IA en entreprise](/blog/video-ia-pour-entreprise).",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Une vidéo de recrutement IA montre de vrais collègues",
    },
    {
      type: "h3",
      id: "partage-des-taches",
      text: "Ce que l'IA fait, ce que les salariés font",
    },
    {
      type: "p",
      text: "Les salariés apportent leur voix, leurs mains et le lieu : l'atelier, le chantier, la salle de pause telle qu'elle est. L'IA s'occupe de la fabrication : nettoyage du son, montage depuis la transcription, sous-titres, recadrage en 9:16, résumé des rushes, et parfois un habillage animé pour les étapes du process.",
    },
    {
      type: "p",
      text: "Un candidat sait reconnaître un plan généré d'open space lumineux. Quand ton entreprise est un dépôt avec des camions et du bruit, montre le dépôt avec les camions et le bruit. Le bon candidat restera après avoir vu le dépôt tel qu'il est.",
    },
    {
      type: "h3",
      id: "regles-offre-emploi",
      text: "Une vidéo qui présente un poste est une offre d'emploi",
    },
    {
      type: "p",
      text: "La fiche de Service-public.fr « Préparer et diffuser une offre d'emploi » (vérifiée le 2 octobre 2025) rassemble les règles de l'annonce écrite, et ta vidéo de poste les suit aussi : rédaction en français si le travail s'effectue en France (article L5331-4 du Code du travail), aucune expression susceptible de générer une discrimination, aucune mention du sexe hors exceptions (artistes, mannequins), aucune limite d'âge, et aucune allégation fausse ou susceptible d'induire en erreur sur le poste ou les avantages (L5331-3).",
    },
    {
      type: "screenshot",
      src: `${IMG}-offre.webp`,
      alt: "Fiche Service Public Entreprendre intitulée Préparer et diffuser une offre d'emploi, vérifiée le 02 octobre 2025, avec trois rubriques dépliables : que vérifier avant de recruter, que doit-on indiquer dans l'offre, comment publier l'offre",
      caption: "Fiche « Préparer et diffuser une offre d'emploi » de Service-public.fr. Capture du 16 décembre 2026.",
      source: SP_OFFRE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La même fiche donne les sanctions : un an d'emprisonnement et 37 500 euros d'amende pour les mentions trompeuses, trois ans et 45 000 euros pour une discrimination (articles 225-1 à 225-4 du Code pénal). En vidéo, la fausse promesse glisse facilement dans une phrase improvisée : « ici tout le monde est en télétravail le vendredi », alors que l'offre écrite ne le prévoit pas. Le montage sert aussi à retirer ce genre de phrase.",
    },
    {
      type: "h3",
      id: "avatar-ou-salarie",
      text: "L'avatar a sa place, mais pas à la place d'un collègue",
    },
    {
      type: "p",
      text: "Un avatar IA peut présenter le déroulé du recrutement : les trois étapes, les délais de réponse, les documents à préparer. C'est de l'information, au même titre qu'une page de FAQ, et ça se met à jour sans retourner. Il ne doit jamais jouer un salarié qui n'existe pas ni raconter une journée que personne n'a vécue. Si un avatar ou une voix synthétique peut passer pour une vraie personne, signale-le dans la vidéo : l'[article 50 de l'AI Act](" + AI_ACT_50 + ") demande de signaler les hypertrucages.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Faire une vidéo de recrutement avec l'IA en 7 étapes",
    },
    {
      type: "p",
      text: "Prenons un exemple construit pour l'article : une entreprise de couverture et zinguerie de 18 salariés près de Rouen cherche deux couvreurs. L'offre écrite existe déjà sur France Travail et sur son site. Le gérant veut une vidéo pour sa page carrière et des formats courts pour les réseaux, sans agence et avec un téléphone.",
    },
    {
      type: "table",
      caption: "Les formats d'une vidéo de recrutement, qui parle et ce que fait l'IA",
      headers: ["Format", "Durée", "Qui parle", "Rôle de l'IA", "Où"],
      rows: [
        ["Vidéo principale", "1 min à 1 min 30", "Deux salariés volontaires", "Son, montage sur transcription, sous-titres", "Page carrière, offre en ligne"],
        ["Coupes verticales", "20 à 30 s", "Un salarié, une phrase forte", "Recadrage 9:16, sous-titres incrustés", "Réseaux sociaux"],
        ["Déroulé du recrutement", "45 s", "Avatar présenté comme tel, ou la RH", "Script relu, avatar, mise à jour sans retournage", "Page carrière, mail aux candidats"],
        ["Accroche", "10 à 15 s", "Plan du lieu réel et une question", "Montage, habillage texte", "Salons, écrans d'accueil"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Pars de l'offre écrite validée.** La vidéo ne promet rien de plus que l'annonce : même intitulé, même contrat, même lieu, même salaire si tu l'affiches. Imprime l'offre et garde-la à côté de toi pendant le montage.",
        "**Trouve deux volontaires et fais signer un accord.** Une page : supports de diffusion, durée, droit de retrait, et ce qui se passe si la personne quitte l'entreprise. Une case séparée pour un éventuel avatar ou une voix synthétique. Le modèle d'accord des [portraits IA de ton équipe](/blog/photos-corporate-equipe-ia) s'adapte facilement.",
        "**Prépare cinq questions concrètes.** « Raconte ta première semaine », « Qu'est-ce qui est dur dans ce métier ? », « Qu'est-ce que tu aurais aimé savoir avant d'arriver ? ». L'IA peut t'aider à les reformuler à partir de tes notes, elle ne répond pas à la place du salarié.",
        "**Tourne sur le lieu réel, vingt minutes par personne.** Un téléphone sur pied, un micro-cravate, la lumière du jour de côté. Ajoute des plans de mains, d'outils, de trajets. Chez notre couvreur, c'est le toit, le zinc qu'on plie, la camionnette au petit matin.",
        "**Monte sur la transcription.** Dans un éditeur comme Descript, tu supprimes les hésitations et les digressions en effaçant le texte. Garde au moins une phrase sur ce qui est difficile : c'est celle qui rend les autres crédibles.",
        "**Décline les formats.** Une vidéo principale, deux ou trois coupes verticales, une accroche. Sous-titre tout : sur un téléphone posé dans le métro, le son est souvent coupé. Le détail des outils est dans [mon comparatif des sous-titres automatiques](/blog/sous-titres-automatiques-ia-video).",
        "**Fais valider, puis relis contre la fiche Service-public.** Chaque salarié filmé valide sa version par écrit. Toi, tu relis la vidéo avec trois questions : une promesse absente de l'offre ? Une mention d'âge ou de sexe ? Une date de publication visible dans la description ?",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : demande à chaque salarié la phrase qu'il dirait à un ami qui hésite à postuler. C'est souvent la meilleure coupe verticale de toute la session, et personne ne l'aurait écrite dans un script.",
    },
    {
      type: "p",
      text: "Pour la vidéo de déroulé avec avatar, les réglages et les limites sont les mêmes que pour une formation interne. Je les détaille dans [mon article sur les avatars IA en formation d'entreprise](/blog/avatars-ia-formation-entreprise).",
    },
    {
      type: "h2",
      id: "diffusion-ciblee",
      text: "Diffuser avec l'IA : ce que l'AI Act classe à haut risque",
    },
    {
      type: "p",
      text: "Pour la fabrication, l'AI Act ne te demande rien de spécial, à part signaler un éventuel hypertrucage. Pour la diffusion, regarde de plus près. Le point 4(a) de l'[annexe III du règlement](" + AI_ANNEXE_3 + ") classe à haut risque les systèmes d'IA destinés au recrutement ou à la sélection, en particulier pour publier des offres d'emploi ciblées, analyser et filtrer les candidatures, et évaluer les candidats.",
    },
    {
      type: "screenshot",
      src: `${IMG}-aiact.webp`,
      alt: "Page Employment du AI Act Service Desk de la Commission européenne, exemples dans le champ du point 4(a) de l'annexe III, dont un système d'IA destiné à placer des offres d'emploi ciblées auprès d'utilisateurs précis sur les réseaux sociaux",
      caption: "AI Act Service Desk, page « Employment », exemples classés à haut risque. Capture du 16 décembre 2026.",
      source: AI_DESK_EMPLOI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le service d'assistance de la Commission européenne donne un exemple très proche de notre cas : un système qui place des offres d'emploi ciblées sur les réseaux sociaux à partir de critères comme l'âge, la formation ou le secteur. Il le classe à haut risque, parce qu'il décide en pratique quels candidats apprennent l'existence du poste.",
    },
    {
      type: "screenshot",
      src: `${IMG}-marque.webp`,
      alt: "Suite de la page Employment du AI Act Service Desk, rubrique Examples out of scope : un outil qui repère les formulations discriminatoires dans une annonce, et un système de publicités de marque employeur non liées à un poste précis",
      caption: "AI Act Service Desk, page « Employment », exemples hors du champ du point 4(a). Capture du 16 décembre 2026.",
      source: AI_DESK_EMPLOI,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La même page sort deux usages du champ. Une publicité de marque employeur qui présente l'entreprise sans viser de poste précis, même optimisée par IA. Et un outil qui repère les formulations discriminatoires dans une annonce. Ta vidéo « voici comment on travaille chez nous » diffusée largement ne pose pas ce problème. Ta coupe verticale « on cherche deux couvreurs », poussée par un outil qui choisit l'audience par âge, entre dans la catégorie.",
    },
    {
      type: "p",
      text: "Le calendrier a bougé. Le [Digital Omnibus sur l'IA](" + EP_OMNIBUS + "), adopté sous la forme du règlement (UE) 2026/1744 publié au Journal officiel le 24 juillet 2026, repousse au 2 décembre 2027 les obligations des systèmes à haut risque de l'annexe III. Tu as un an. Mon conseil pour une petite entreprise : diffuse ta vidéo de poste sans ciblage par âge, laisse les critères aux compétences et au lieu, et garde le ciblage fin pour les campagnes de marque employeur. L'interdiction de discriminer, elle, s'applique déjà.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre erreurs qui retournent la vidéo contre toi",
    },
    {
      type: "h3",
      id: "erreur-faux-collegue",
      text: "Le faux collègue généré",
    },
    {
      type: "p",
      text: "Aucun salarié n'a voulu passer devant la caméra, alors tu fais témoigner un avatar sous un prénom inventé. Le candidat arrive en entretien, cherche « Julie de l'atelier » et ne la trouve pas. Ta vidéo lui a menti avant même la première question.",
    },
    {
      type: "p",
      text: "Fix concret : si personne ne veut parler, filme sans visage. Des mains au travail, des voix off des vrais salariés, leurs mots en texte animé et signés de leur prénom. Pour la méthode avec un client plutôt qu'un salarié, c'est le même principe que dans [mon article sur le témoignage client en vidéo](/blog/temoignage-client-video-ia).",
    },
    {
      type: "h3",
      id: "erreur-promesse",
      text: "La promesse qui n'est pas dans l'offre",
    },
    {
      type: "p",
      text: "En interview, un salarié dit que « tout le monde a un véhicule de service ». C'est vrai pour les chefs d'équipe, pas pour le poste ouvert. La phrase reste au montage parce qu'elle sonne bien.",
    },
    {
      type: "p",
      text: "Fix concret : avant d'exporter, compare chaque avantage cité à l'offre écrite. Ce qui n'y figure pas sort de la vidéo, ou passe dans l'offre si c'est vrai pour le poste.",
    },
    {
      type: "h3",
      id: "erreur-depart",
      text: "La vidéo qui survit au départ du salarié",
    },
    {
      type: "p",
      text: "Ton salarié vedette part chez un concurrent six mois plus tard. Sa vidéo tourne toujours sur ta page carrière et dans une publicité programmée. Il te demande de la retirer, et tu découvres que l'accord ne disait rien sur ce cas.",
    },
    {
      type: "p",
      text: "Fix concret : écris dans l'accord ce qui se passe au départ (retrait sous un mois, par exemple) et tiens une liste des endroits où chaque vidéo est publiée. Si tu as gardé les rushes, le montage sur transcription te permet de sortir une version sans lui le jour même.",
    },
    {
      type: "h3",
      id: "erreur-ciblage-age",
      text: "Le ciblage par âge laissé à l'outil",
    },
    {
      type: "p",
      text: "La plateforme publicitaire propose de « trouver automatiquement les meilleurs profils », et tu acceptes sans regarder. Ta vidéo de poste ne s'affiche plus qu'à des hommes de 20 à 30 ans. Aucune mention discriminatoire dans la vidéo, mais un résultat qui l'est.",
    },
    {
      type: "p",
      text: "Fix concret : sur une vidéo liée à un poste, fixe toi-même l'audience (zone géographique, centres d'intérêt métier) et vérifie la répartition des diffusions après une semaine. Garde une capture des réglages.",
    },
    {
      type: "h2",
      id: "premiere-video",
      text: "Ta première vidéo de recrutement cette semaine",
    },
    {
      type: "p",
      text: "Prends ton offre la plus urgente, trouve deux volontaires, bloque une matinée de tournage sur le lieu réel. Avec un montage sur transcription, compte une journée pour sortir la vidéo principale et trois coupes verticales. Ce sera moins lisse qu'une vidéo d'agence. Le couvreur qui postulera après l'avoir vue saura déjà qu'il travaillera dehors en janvier.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Monter vite des vidéos qui sonnent vrai",
      text: "Dans ma formation IA gratuite, on travaille le montage, le son, les sous-titres et les formats courts. Tout ce qu'il faut pour transformer une matinée de tournage en vidéo de recrutement propre.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 16 décembre 2026 la fiche Service-public.fr « Préparer et diffuser une offre d'emploi » (vérifiée le 2 octobre 2025), la page Employment du AI Act Service Desk de la Commission européenne, le texte de l'annexe III sur le même site et la fiche du Parlement européen sur le Digital Omnibus sur l'IA (mise à jour au 20 novembre 2026). Les captures ont été prises le 16 décembre 2026. L'article 50 de l'AI Act et la recommandation de la CNIL sur le droit à l'image des salariés ont été relus pour des articles précédents du blog.",
        "L'entreprise de couverture près de Rouen est un exemple construit pour l'article. Aucun outil n'a été testé pour cet article. Je ne suis pas juriste : pour une campagne de recrutement importante, fais relire par un avocat en droit du travail.",
      ],
      teste: ["Lecture des textes et pages cités, relevé des dates de la procédure Digital Omnibus"],
      nonTeste: [
        "Montage d'une vraie vidéo de recrutement avec un outil précis",
        "Réglages de ciblage d'une plateforme publicitaire",
      ],
      sources: [
        { label: "Service-public.fr, Préparer et diffuser une offre d'emploi (vérifié le 02/10/2025)", href: SP_OFFRE },
        { label: "AI Act Service Desk, Employment (Commission européenne)", href: AI_DESK_EMPLOI },
        { label: "AI Act Service Desk, annexe III", href: AI_ANNEXE_3 },
        { label: "Parlement européen, Legislative Train, Digital Omnibus on AI (20/11/2026)", href: EP_OMNIBUS },
        { label: "AI Act, article 50 (artificialintelligenceact.eu)", href: AI_ACT_50 },
        { label: "Directive (UE) 2023/970 sur la transparence des rémunérations (EUR-Lex)", href: DIRECTIVE_SALAIRES },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-16 -->
