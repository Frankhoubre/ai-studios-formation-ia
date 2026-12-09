import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-09";
const IMG = "/images/articles/avatars-ia-formation-entreprise";
const ETH = "https://media-and-learning.eu/when-ai-took-over-my-teaching-videos-students-enjoyed-them-less-but-learned-the-same/";
const ETH_DOI = "https://doi.org/10.1016/j.compedu.2024.105164";
const SYNTHESIA = "https://www.synthesia.io/pricing";
const COLOSSYAN = "https://www.colossyan.com/pricing";
const CMS_CRETEIL = "https://cms.law/fr/fra/legal-updates/l-ia-suspendue-le-juge-exige-la-consultation-du-cse-avant-tout-deploiement";
const CMS_PARIS = "https://cms.law/fr/fra/legal-updates/copilot-365-n-est-pas-un-projet-important-rendant-necessaire-la-consultation-du-cse";
const CNIL = "https://www.cnil.fr/fr/cnil-direct/question/puis-je-refuser-que-ma-photographie-figure-dans-lannuaire-du-personnel";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";

const FAQ = [
  {
    question: "Les salariés apprennent-ils aussi bien avec un avatar IA qu'avec un vrai formateur ?",
    answer:
      "Sur des vidéos courtes de transmission de savoir, oui d'après l'étude de l'ETH Zurich publiée dans Computers & Education en 2025 : 447 participants, aucune différence significative aux résultats d'examen entre vidéos IA et vidéos tournées. Les participants ont en revanche moins aimé les vidéos IA. L'avatar convient donc aux procédures et aux règles, moins aux sujets où la relation compte.",
  },
  {
    question: "Faut-il consulter le CSE avant d'utiliser des avatars IA en formation ?",
    answer:
      "Ça dépend de l'effet sur les conditions de travail, et les juges ne sont pas tous d'accord. Nanterre (14 février 2025) et Créteil (15 juillet 2025) ont suspendu des outils d'IA déployés sans consultation, Paris (10 février 2026) a jugé qu'un pilote de quatre mois sur volontariat n'en demandait pas. Le plus simple : informer le CSE avant le pilote, consulter avant le déploiement. Pour un cas précis, vois un avocat en droit social.",
  },
  {
    question: "Peut-on faire un avatar à partir d'un salarié de l'entreprise ?",
    answer:
      "Oui, avec son autorisation. La CNIL rappelle que chacun a sur son image un droit exclusif et absolu, et recommande une autorisation écrite pour en fixer l'étendue. Pour un avatar, l'écrit doit dire quels modules, combien de temps, et ce qui se passe le jour où la personne quitte l'entreprise ou retire son accord.",
  },
  {
    question: "Quel outil d'avatar choisir pour un service formation ?",
    answer:
      "Celui qui exporte en SCORM vers ton LMS au bon prix. Au 9 décembre 2026, chez Synthesia l'export SCORM et les quiz commencent à l'offre Team (69 € par mois et par membre en annuel), ils sont absents des offres Starter et Pro. Chez Colossyan, l'offre Professional (59 $ par mois en annuel) inclut 5 exports SCORM par mois. Teste les deux sur un vrai module avant de signer.",
  },
  {
    question: "Combien de minutes de vidéo faut-il prévoir ?",
    answer:
      "Compte modules x durée x langues. Douze modules de quatre minutes en trois langues font 144 minutes. Synthesia annonce jusqu'à environ 720 minutes par an sur l'offre Team et précise que les traductions consomment des crédits sur cette offre. Colossyan Professional donne 30 minutes par mois avec ses avatars NEO, versées d'un coup pour l'année en annuel.",
  },
  {
    question: "Faut-il dire aux salariés que le formateur est un avatar IA ?",
    answer:
      "Oui. Personne n'aime découvrir après coup qu'un collègue à l'écran était généré, et l'article 50 de l'AI Act pousse dans ce sens pour les contenus qui ressemblent à une vraie personne. Une ligne au début du module suffit : « formateur virtuel généré par IA, contenu validé par le service sécurité ».",
  },
];

export const avatarsIaFormationEntreprise: Article = {
  title: "Avatar IA pour la formation en entreprise : mode d'emploi",
  slug: "avatars-ia-formation-entreprise",
  description:
    "Avatars IA en formation interne : quels modules confier, SCORM et prix Synthesia et Colossyan, CSE, droit à l'image des salariés, et 4 erreurs à éviter.",
  excerpt:
    "Une étude de l'ETH Zurich montre qu'on apprend autant avec un avatar qu'avec un formateur filmé, mais qu'on l'aime moins. Ce que ça veut dire pour un service formation, et comment déployer sans se faire suspendre par le CSE.",
  category: "business-creatif",
  tags: ["formation interne", "e-learning", "avatar ia", "rh", "scorm", "synthesia", "colossyan"],
  date: "2026-12-09",
  updatedAt: "2026-12-09",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/avatars-ia-formation-entreprise.webp",
  imageAlt:
    "Salle de pause d'un entrepôt logistique au petit matin : des caristes en gilet orange prennent un café autour d'une table, une formatrice virtuelle présente la circulation des chariots sur l'écran mural, et une responsable formation note sur sa tablette",
  keywords: [
    "avatar ia formation entreprise",
    "e-learning ia",
    "vidéo formation interne ia",
    "avatar ia rh",
    "synthesia formation",
    "scorm avatar ia",
  ],
  relatedSlugs: ["synthesia-vs-heygen", "videos-formation-en-ligne-ia", "heygen-guide-avatars"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Ton catalogue de formation interne a deux ans de retard sur tes procédures.** La vidéo sécurité montre l'ancien quai de chargement, le module d'accueil cite un logiciel abandonné et la version espagnole n'a jamais été faite. Refilmer coûte un tournage à chaque changement, alors personne ne le fait.",
    },
    {
      type: "p",
      text: "Les avatars IA règlent une partie du problème : tu modifies une phrase du script, tu régénères, le module est à jour dans trois langues. Je te montre ce que dit la recherche sur l'apprentissage avec un avatar, quels modules lui confier, ce que coûtent les offres qui exportent vers un LMS, et les deux sujets qui font capoter les projets en France : le CSE et l'image des salariés.",
    },
    {
      type: "p",
      text: "Fil rouge : une entreprise de logistique de 600 personnes, trois entrepôts (France, Espagne, Pologne), douze modules d'accueil et de sécurité à refaire. Exemple construit pour l'article, aucun outil n'a été testé pour l'écrire. Si tu vends une formation en ligne à des particuliers, le guide pour [produire les vidéos de ton cours en ligne](/blog/videos-formation-en-ligne-ia) colle mieux à ton cas.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'un avatar change dans une formation interne",
    },
    {
      type: "h3",
      id: "etude-eth",
      text: "On apprend autant, on aime moins",
    },
    {
      type: "p",
      text: "L'étude la plus propre sur la question vient de l'ETH Zurich. L'équipe de Monsieur Torbjørn Netland a produit quatre vidéos de cours sur des notions de gestion de production, chacune en deux versions : une tournée par les enseignants devant un fond vert, une fabriquée avec ChatGPT pour le script, Midjourney pour les illustrations et HeyGen pour un avatar créé à partir de la photo des mêmes enseignants. Les vidéos tournées ont pris plusieurs jours, les versions IA quelques heures.",
    },
    {
      type: "p",
      text: "Sur 447 participants en ligne, les résultats à l'examen final ne montrent aucune différence significative. Par contre, les participants ont déclaré avoir moins apprécié les vidéos IA. L'auteur le raconte lui-même dans un [billet de Media & Learning](" + ETH + ") (mars 2025), et l'article complet est paru dans [Computers & Education, volume 224](" + ETH_DOI + ").",
    },
    {
      type: "screenshot",
      src: `${IMG}-etude-eth.webp`,
      alt: "Billet de Monsieur Torbjørn Netland sur Media & Learning : à gauche l'enseignant filmé devant un tableau avec la formule de la quantité économique de commande, à droite son avatar IA devant un entrepôt, puis la section « Same same but different » qui annonce l'absence de différence significative aux examens",
      caption: "Billet « When AI took over my teaching videos » de Monsieur Torbjørn Netland (ETH Zurich) sur Media & Learning, mars 2025. Capture du 9 décembre 2026.",
      source: ETH,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Deux limites à garder en tête, que l'auteur pose lui-même : les participants étaient des travailleurs de plateforme payés pour l'étude, pas des salariés, et les sujets étaient des notions consensuelles qu'on trouve partout sur Internet. Une procédure de sécurité s'y prête bien. Un module sur le management ou sur un changement d'organisation, beaucoup moins.",
    },
    {
      type: "h3",
      id: "b2b-different",
      text: "Pourquoi le B2B a ses propres contraintes",
    },
    {
      type: "p",
      text: "Un créateur qui vend un cours publie une vidéo sur sa plateforme et passe à la suite. Un service formation doit livrer un fichier que le LMS de l'entreprise sait lire (le format SCORM, en pratique), suivre qui a terminé et réussi le quiz, traduire pour chaque site, et mettre à jour dès que la procédure bouge. Il travaille aussi avec des salariés dont l'image est protégée et un CSE qui a son mot à dire sur les nouvelles technologies.",
    },
    {
      type: "p",
      text: "Ces contraintes décident du choix d'outil bien avant la qualité de l'avatar. Sans export SCORM, même le plus bel avatar oblige ton service formation à refaire le suivi à la main.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Déployer des avatars IA en formation interne, étape par étape",
    },
    {
      type: "p",
      text: "Commence par trier ton catalogue. Le tableau suivant est ma grille de tri, construite à partir de l'étude de l'ETH et des limites qu'elle pose.",
    },
    {
      type: "table",
      caption: "Quels modules confier à un avatar IA (analyse de l'auteur)",
      headers: ["Type de module", "Exemple dans l'entrepôt", "Avatar IA ?", "Pourquoi"],
      rows: [
        ["Procédure stable", "Consignes de chargement d'un quai", "Oui", "Savoir factuel, mises à jour fréquentes"],
        ["Sécurité et conformité", "Port des EPI, circulation des chariots", "Oui", "Même message partout, traduction indispensable"],
        ["Accueil des nouveaux", "Présentation des sites et des outils", "Oui, en partie", "Les faits en avatar, le mot d'accueil en vrai"],
        ["Outil logiciel", "Saisie d'une réception dans le WMS", "Plutôt une capture d'écran commentée", "L'écran compte plus que le visage"],
        ["Management, feedback", "Mener un entretien annuel", "Non", "La relation est le sujet"],
        ["Message de la direction", "Réorganisation, plan social", "Jamais", "Un sujet humain ne passe pas par un clone"],
      ],
    },
    {
      type: "p",
      text: "Vient ensuite le choix de l'outil, sur un critère simple : l'export SCORM et les quiz sont-ils dans l'offre que tu achètes ? Au 9 décembre 2026, la réponse change selon les paliers.",
    },
    {
      type: "table",
      caption: "Offres d'avatars IA avec export SCORM, relevées le 9 décembre 2026 sur les pages tarifs officielles",
      headers: ["Offre", "Prix affiché (annuel)", "SCORM", "Volume annoncé"],
      rows: [
        ["Synthesia Starter / Pro", "12 € / 49 € par mois", "Non", "Environ 150 / 720 min de vidéo par an"],
        ["Synthesia Team", "69 € par mois et par membre (828 € par an)", "Oui, avec les versions traduites", "Environ 720 min par an, jusqu'à 5 membres"],
        ["Colossyan Professional", "59 $ par mois, + 30 $ par membre", "5 exports par mois (streaming)", "30 min par mois NEO + 10 min NEO2"],
        ["Synthesia et Colossyan Enterprise", "Sur devis", "Inclus (illimité chez Colossyan)", "Minutes illimitées"],
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-synthesia-team.webp`,
      alt: "Page tarifs de Synthesia, onglet Team & Enterprise : offre Team à 69 euros par mois au lieu de 90, 828 euros facturés à l'année pour un membre, 72 000 crédits par an, jusqu'à 5 membres, et offre Enterprise sur devis",
      caption: "Page tarifs de Synthesia, onglet Team & Enterprise. L'export SCORM figure dans la liste de l'offre Team, il est barré sur Starter et Pro. Capture du 9 décembre 2026.",
      source: SYNTHESIA,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "ol",
      items: [
        "**Choisis trois modules pilotes dans la colonne « oui ».** Pour l'entrepôt : consignes de quai, port des EPI, circulation des chariots. Trois modules suffisent pour juger le rendu, le temps de production et la réaction des équipes.",
        "**Informe le CSE avant le pilote.** Une note qui dit ce que tu testes, sur qui, combien de temps, et ce qui se passera ensuite. Si le pilote débouche sur un déploiement, la consultation viendra avant, pas après (les décisions récentes sont détaillées plus bas).",
        "**Écris un script court par procédure.** Une procédure par vidéo, des phrases qu'on dit à voix haute, les chiffres de sécurité vérifiés par le responsable HSE. La durée idéale d'une capsule est discutée dans [le guide sur les vidéos de formation](/blog/videos-formation-en-ligne-ia).",
        "**Décide qui apparaît à l'écran.** Un avatar de catalogue ne pose aucune question de droit à l'image. Un avatar tiré d'un salarié (le chef d'entrepôt que tout le monde connaît, par exemple) parle davantage aux équipes qui le croisent tous les jours, mais demande une autorisation écrite qui prévoit son départ.",
        "**Traduis, puis fais relire par quelqu'un du site.** La traduction en un clic fait gagner des jours. Un cariste de l'entrepôt de Pologne repérera en deux minutes le mot technique mal traduit. Le comparatif [Synthesia vs HeyGen](/blog/synthesia-vs-heygen) détaille comment chaque outil facture la traduction et le doublage.",
        "**Exporte en SCORM avec un quiz, puis mesure.** Taux de complétion, score au quiz, questions remontées aux managers. Compare au module tourné qu'il remplace avant de généraliser.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant de payer, fais le calcul de minutes. Modules x durée x langues : douze modules de quatre minutes en trois langues donnent 144 minutes. Sur l'offre Team de Synthesia, la page tarifs précise que les traductions consomment des crédits. Chez Colossyan, en annuel, les minutes de l'année arrivent d'un coup : tu peux tout produire en janvier.",
    },
    {
      type: "screenshot",
      src: `${IMG}-colossyan-tarifs.webp`,
      alt: "Page tarifs de Colossyan titrée « Videos and Courses, all-in-one » : offre Starter gratuite, offre Professional à 59 dollars par mois en annuel plus 30 dollars par membre supplémentaire avec choix de 1 à 3 éditeurs, offre Enterprise sur demande",
      caption: "Page tarifs de Colossyan, facturation annuelle. Le détail de l'offre Professional, plus bas sur la page, liste 5 exports SCORM par mois. Capture du 9 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: COLOSSYAN,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si ton besoin principal est de traduire des vidéos déjà tournées plutôt que d'en créer, regarde aussi la méthode pour [doubler et traduire une vidéo avec l'IA](/blog/doublage-traduction-video-ia) : tu gardes ton vrai formateur et tu changes seulement la langue.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui font capoter un projet d'avatars RH",
    },
    {
      type: "p",
      text: "Les deux premières peuvent finir devant un juge. Les deux autres coûtent de la confiance ou un abonnement pour rien.",
    },
    {
      type: "h3",
      id: "erreur-cse",
      text: "Déployer avant d'avoir consulté le CSE",
    },
    {
      type: "p",
      text: "Le tribunal judiciaire de Nanterre a ouvert le bal le 14 février 2025 (référé, n° 24/01457) : des outils d'IA déployés pendant que la consultation du CSE était en cours ont été suspendus. Le 15 juillet 2025, le tribunal judiciaire de Créteil (référé, n° 25/00851) a suspendu des outils d'IA dans une société de presse professionnelle et qualifié l'IA de « technologie nouvelle » au sens de l'article L2312-8 du Code du travail, comme le résume le [cabinet CMS Francis Lefebvre](" + CMS_CRETEIL + ") (4 septembre 2025).",
    },
    {
      type: "screenshot",
      src: `${IMG}-cse-jurisprudence.webp`,
      alt: "Article de CMS Francis Lefebvre Avocats sur l'ordonnance du tribunal judiciaire de Créteil du 15 juillet 2025 : rappel de la décision de Nanterre du 14 février 2025, faits de l'affaire et citation selon laquelle l'intelligence artificielle est une technologie nouvelle au sens de l'article L.2312-8 du Code du travail",
      caption: "Legal update « L'IA suspendue : le juge exige la consultation du CSE avant tout déploiement », CMS Francis Lefebvre Avocats, 4 septembre 2025. Capture du 9 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: CMS_CRETEIL,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La jurisprudence n'est pas figée. Le 10 février 2026, le tribunal judiciaire de Paris (référé, n° 25/57412) a jugé qu'un test de Copilot 365 de quatre mois, sur volontariat, ne demandait pas de consultation, selon un [second commentaire de CMS](" + CMS_PARIS + ") (12 mars 2026). Ce sont des décisions de référé de première instance. Je ne suis pas juriste : pour ton cas, demande à un avocat en droit social.",
    },
    {
      type: "p",
      text: "Fix concret : informe le CSE dès le pilote, par écrit, avec une durée limitée. Si tu passes au déploiement (modules obligatoires pour tout le monde), lance la consultation avant la mise en ligne.",
    },
    {
      type: "h3",
      id: "erreur-clone-salarie",
      text: "Cloner un salarié sans prévoir son départ",
    },
    {
      type: "p",
      text: "Le chef d'entrepôt accepte de prêter son visage et sa voix en mars. En septembre, il part chez un concurrent. Ton catalogue de sécurité continue de le faire parler, dans trois langues, et personne n'a écrit ce qui devait se passer. La [CNIL rappelle](" + CNIL + ") que chacun a sur son image un droit exclusif et absolu et peut s'opposer à son utilisation, et elle recommande une autorisation écrite pour en fixer l'étendue.",
    },
    {
      type: "screenshot",
      src: `${IMG}-cnil-image.webp`,
      alt: "Page « Besoin d'aide » de la CNIL à la question « Puis-je refuser que ma photographie figure dans l'annuaire du personnel ? » : réponse oui, droit exclusif et absolu sur son image, autorisation de l'employeur exprimée clairement et recommandation d'une autorisation écrite",
      caption: "Réponse de la CNIL sur la photographie des salariés dans l'annuaire du personnel, rubrique « Besoin d'aide ». Le principe vaut a fortiori pour un avatar qui reproduit le visage et la voix. Capture du 9 décembre 2026, bandeau de consentement masqué sans être accepté.",
      source: CNIL,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fix concret : une autorisation écrite qui liste les modules concernés, la durée, les langues, et prévoit le retrait de l'avatar au départ du salarié ou sur simple demande. Garde une version de chaque module avec un avatar de catalogue, prête à remplacer l'autre.",
    },
    {
      type: "h3",
      id: "erreur-annonce",
      text: "Faire annoncer un sujet humain par un avatar",
    },
    {
      type: "p",
      text: "L'étude de l'ETH mesure déjà une baisse d'appréciation sur des cours de gestion de production. Imagine l'effet d'un clone du directeur qui annonce une réorganisation ou une nouvelle politique de télétravail. Les salariés retiendront le clone et oublieront le message.",
    },
    {
      type: "p",
      text: "Fix concret : réserve l'avatar aux contenus factuels. Tout ce qui touche à l'emploi, à la rémunération ou à l'organisation se dit par une vraie personne, en vrai ou en vidéo tournée.",
    },
    {
      type: "h3",
      id: "erreur-offre",
      text: "Acheter l'offre individuelle et découvrir qu'elle n'exporte pas",
    },
    {
      type: "p",
      text: "C'est l'erreur la plus bête, et elle coûte un abonnement : on prend l'offre Pro de Synthesia à 49 € par mois parce qu'elle a l'air complète, et on découvre au moment de charger le module dans le LMS que l'export SCORM et les quiz sont barrés sur cette offre. Ils commencent à l'offre Team.",
    },
    {
      type: "p",
      text: "Fix concret : avant de payer, vérifie sur la page tarifs les trois lignes qui comptent pour toi (SCORM, quiz, traduction) et fais un export test sur l'essai ou la démo. Le guide des [alternatives gratuites à HeyGen](/blog/alternatives-heygen-gratuit) aide à tester le rendu sans abonnement. Ni le plan gratuit de Synthesia ni celui de Colossyan n'exportent en SCORM, garde-les pour juger l'avatar.",
    },
    {
      type: "h2",
      id: "transparence",
      text: "Dire aux équipes que le formateur est généré",
    },
    {
      type: "p",
      text: "Une ligne au début de chaque module suffit : « formateur virtuel généré par IA, contenu validé par le service sécurité ». L'[article 50 de l'AI Act](" + AI_ACT_50 + "), applicable depuis le 2 août 2026, impose de signaler les contenus générés qui ressemblent à une vraie personne. Pour un usage interne, la question juridique se discute, la question de confiance beaucoup moins : un salarié qui découvre seul que le chef d'entrepôt à l'écran était un clone le prendra mal.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Par où commencer ce mois-ci",
    },
    {
      type: "p",
      text: "Sors la liste de tes modules et classe-les avec le premier tableau. Prends les trois procédures les plus souvent modifiées, écris une note de trois paragraphes au CSE, et demande une démo aux deux outils avec un vrai script à toi. Au bout d'un mois de pilote, tu sauras ce que l'avatar fait gagner chez toi, chiffres de complétion à l'appui.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Écrire un script qu'un avatar peut dire",
      text: "Dans ma formation IA gratuite, on travaille la voix, le rythme et l'écriture pour la vidéo. C'est ce qui sépare un module d'avatar qu'on regarde jusqu'au bout d'un module qu'on laisse tourner en fond pendant qu'on lit ses mails.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relevé le 9 décembre 2026 les pages tarifs de Synthesia (onglets Individual puis Team & Enterprise) et de Colossyan, lu le billet de Monsieur Torbjørn Netland sur Media & Learning et la référence de l'article publié dans Computers & Education, les deux legal updates de CMS Francis Lefebvre Avocats (4 septembre 2025 et 12 mars 2026) et la réponse de la CNIL sur la photographie des salariés.",
        "Les captures ont été prises le même jour, les bandeaux de consentement ont été masqués sans jamais être acceptés. L'entreprise de logistique du fil rouge est un exemple construit : aucun avatar n'a été généré et aucun outil n'a été testé pour cet article. Les deux tableaux de tri et le calcul de minutes sont mon analyse.",
      ],
      teste: ["Lecture des pages tarifs et des sources citées, relevé des lignes SCORM, quiz et traduction"],
      nonTeste: [
        "La qualité des avatars de Synthesia et de Colossyan en français",
        "L'import réel d'un paquet SCORM dans un LMS",
        "Le texte intégral des ordonnances de Nanterre, Créteil et Paris, connues ici par les commentaires de CMS",
        "Les tarifs Enterprise, sur devis chez les deux éditeurs",
      ],
      sources: [
        { label: "Media & Learning, billet de Monsieur Torbjørn Netland (mars 2025)", href: ETH },
        { label: "Computers & Education 224, 105164 (2025)", href: ETH_DOI },
        { label: "Synthesia, page tarifs (relevée le 09/12/2026)", href: SYNTHESIA },
        { label: "Colossyan, page tarifs (relevée le 09/12/2026)", href: COLOSSYAN },
        { label: "CMS Francis Lefebvre, TJ Créteil et Nanterre (04/09/2025)", href: CMS_CRETEIL },
        { label: "CMS Francis Lefebvre, TJ Paris et Copilot 365 (12/03/2026)", href: CMS_PARIS },
        { label: "CNIL, photographie des salariés", href: CNIL },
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

// <!-- PUBLICATION DATE: 2026-12-09 -->
