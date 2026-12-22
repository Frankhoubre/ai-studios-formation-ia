import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-22";
const IMG = "/images/articles/chatgpt-assistant-production";
const PROJETS = "https://help.openai.com/fr-fr/articles/10169521-projects-in-chatgpt";
const TACHES = "https://help.openai.com/fr-fr/articles/10291617-scheduled-tasks-in-chatgpt";
const NOTES = "https://help.openai.com/en/articles/6825453-chatgpt-release-notes";
const TARIFS = "https://chatgpt.com/fr-FR/pricing";

const FAQ = [
  {
    question: "Comment utiliser ChatGPT pour organiser une production vidéo ?",
    answer:
      "Crée un projet ChatGPT par production, charges-y les fichiers qui font foi (brief validé, script, bible visuelle, contraintes de livraison, planning) et écris des instructions de projet qui interdisent d'inventer une information absente de ces fichiers. Ensuite, chaque demande (shot list, plan de génération, relecture, checklist de livraison) part de ces documents au lieu de ta mémoire.",
  },
  {
    question: "Combien de fichiers peut-on mettre dans un projet ChatGPT ?",
    answer:
      "D'après l'aide OpenAI consultée le 22 décembre 2026 : 5 fichiers par projet en Free, 25 en Go et Plus, 40 en Pro, Business, Enterprise et Edu. On ne peut importer que 10 fichiers à la fois. Pour une production, cinq ou six documents bien tenus valent mieux que trente versions empilées.",
  },
  {
    question: "Faut-il activer la mémoire limitée au projet ?",
    answer:
      "Pour un projet client, oui. Avec la mémoire limitée au projet, ChatGPT ne mélange pas ce projet avec tes autres conversations, et les informations du projet sont retirées de la mémoire utilisée ailleurs. Les projets partagés passent automatiquement dans ce mode et ne peuvent pas en sortir.",
  },
  {
    question: "Mes fichiers clients servent-ils à entraîner les modèles d'OpenAI ?",
    answer:
      "Ça dépend de ton compte. Sur un compte personnel, le réglage Améliorer le modèle pour tous décide ; pour un projet partagé, ses données ne peuvent servir que si le propriétaire et tous les contributeurs l'ont activé. Par défaut, OpenAI n'utilise pas le contenu des espaces Business, Enterprise et Edu pour l'entraînement. Vérifie le réglage avant d'importer un brief client.",
  },
  {
    question: "ChatGPT peut-il relire un montage vidéo ?",
    answer:
      "Les notes de version d'OpenAI annoncent le 11 décembre 2026 la compréhension vidéo et audio avec GPT-6.3 Astra dans Work, pour les forfaits Plus, Pro, Business et Enterprise. OpenAI précise que l'analyse peut être incomplète ou inexacte et conseille de vérifier les détails importants sur l'enregistrement d'origine. Sers-t'en pour repérer des points à revoir, jamais pour valider une livraison.",
  },
  {
    question: "Quel forfait ChatGPT prendre pour gérer des productions ?",
    answer:
      "Go, à 8 € par mois en France le 22 décembre 2026, suffit pour un projet de 25 fichiers et des shot lists. Plus, à 23 € par mois, ajoute la relecture vidéo dans Work et 5 tâches planifiées actives au lieu de 3. Pro démarre à 103 € par mois et ne se justifie que si tu fais tourner plusieurs productions lourdes en parallèle.",
  },
];

export const chatgptAssistantProduction: Article = {
  title: "ChatGPT en assistant de production créative",
  slug: "chatgpt-assistant-production",
  description:
    "Un projet ChatGPT par production : brief, shot list, plan de génération, relecture et checklist de livraison. Méthode en 6 étapes et instructions à copier.",
  excerpt:
    "ChatGPT ne doit pas décider de ton film, mais il peut tenir la régie : un projet par production, tes fichiers comme seule vérité, et des demandes précises pour la shot list, le plan de génération et la relecture.",
  category: "workflow-creatif",
  tags: ["ChatGPT", "Production vidéo", "Shot list", "Organisation", "Workflow"],
  date: "2026-12-22",
  updatedAt: "2026-12-22",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/chatgpt-assistant-production.webp",
  imageAlt:
    "Dans une salle d'escalade de bloc encore fermée au petit matin, une femme aux cheveux noirs bouclés, lunettes rondes et pull moutarde, assise en tailleur sur un tapis de réception, annote une shot list sur un porte-bloc à côté d'un ordinateur portable et d'une petite caméra, pendant qu'une grimpeuse se met de la magnésie au pied d'un mur de prises colorées",
  keywords: [
    "chatgpt créateur",
    "chatgpt production vidéo",
    "projet chatgpt",
    "shot list chatgpt",
    "assistant de production ia",
  ],
  relatedSlugs: [
    "script-video-chatgpt",
    "storyboard-shotlist-notion-ia",
    "workflow-client-brief-livraison-ia",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Sur une production, ce qui coûte le plus cher, ce sont les oublis.** Le plan qu'on n'a pas généré, la mention légale qu'on découvre la veille de la livraison, le format vertical que le client attendait aussi. ChatGPT est très bon pour éviter ces trous, à condition de lui confier la régie et de garder la réalisation pour toi.",
    },
    {
      type: "p",
      text: "Tu vas monter un assistant de production en six étapes dans un projet ChatGPT : les fichiers à charger, les instructions qui l'empêchent d'inventer, et les demandes qui sortent une shot list, un plan de génération, une relecture et une checklist de livraison. Le fil rouge est un exemple construit : un film de 45 secondes pour une salle d'escalade de bloc à Grenoble, avec des plans tournés et des plans générés.",
    },
    {
      type: "p",
      text: "L'écriture du script a déjà son article, [la méthode du script vidéo avec ChatGPT](/blog/script-video-chatgpt). Ici, on part du script validé et on s'occupe de tout ce qui vient autour. Mon parti : ChatGPT range et vérifie, et chaque décision (un plan, un prix, une date) reste la tienne.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que ChatGPT apporte à une production (et ce qu'il ne doit pas toucher)",
    },
    {
      type: "p",
      text: "Une production créative, même petite, produit beaucoup de documents qui doivent rester d'accord entre eux : le brief, le script, la liste des plans, le budget de crédits, les formats de sortie. ChatGPT sait lire ces documents ensemble et te signaler ce qui ne colle pas. Il sait moins bien deviner ce qui manque, et il comble volontiers un vide avec une information plausible.",
    },
    {
      type: "table",
      caption: "Les tâches de production qu'on confie à ChatGPT, et ce qu'on vérifie soi-même",
      headers: ["Tâche", "Ce que tu lui donnes", "Ce qu'il rend", "Ce que tu vérifies"],
      rows: [
        ["Shot list", "Script validé + bible visuelle", "Tableau plan par plan : durée, cadre, source (tourné ou généré)", "Que chaque plan sert une phrase du script"],
        ["Plan de génération", "Shot list + coût en crédits de ton outil", "Plans groupés par décor, total de crédits avec marge", "Le coût unitaire, que tu as lu toi-même"],
        ["Planning", "Date de livraison + disponibilités", "Rétroplanning avec jalons de validation", "Les dates bloquées côté client"],
        ["Relecture", "Shot list + liste des plans livrés", "Plans manquants, doublons, incohérences de continuité", "Chaque point signalé, sur l'image"],
        ["Livraison", "Brief + contraintes de diffusion", "Checklist : formats, durées, sous-titres, mention IA", "Les exigences du contrat"],
      ],
    },
    {
      type: "h3",
      id: "un-projet-par-production",
      text: "Un projet par production, jamais un fil sans fin",
    },
    {
      type: "p",
      text: "Un projet ChatGPT regroupe des conversations, des fichiers et des instructions qui ne valent que pour lui. D'après [l'aide OpenAI sur les projets](" + PROJETS + "), consultée le 22 décembre 2026, les instructions du projet passent avant tes instructions personnalisées globales. Pour une production, c'est exactement ce qu'il faut : le ton du client de la salle d'escalade ne déteint pas sur celui d'un autre client.",
    },
    {
      type: "screenshot",
      src: `${IMG}-projets.webp`,
      alt: "Page d'aide OpenAI Projets dans ChatGPT, sections Ajouter des fichiers et Ajouter des instructions au projet, avec l'exemple d'instruction Agis comme mon mentor en marketing et la mention que les instructions du projet prévalent sur les instructions personnalisées globales",
      caption:
        "L'aide OpenAI sur les projets, version française, consultée le 22 décembre 2026 : fichiers de référence et instructions propres au projet.",
      source: PROJETS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h3",
      id: "source-de-verite",
      text: "Les fichiers du projet font foi",
    },
    {
      type: "p",
      text: "Tout ce qui a été validé avec le client vit dans un fichier du projet, daté, et nulle part ailleurs. Si le client change la durée de 45 à 30 secondes au téléphone, tu modifies le brief, tu remplaces le fichier, puis tu demandes à ChatGPT ce que ce changement casse. Une décision restée au fond d'une conversation finit tôt ou tard par contredire un fichier.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Monter ton assistant de production ChatGPT en 6 étapes",
    },
    {
      type: "ol",
      items: [
        "**Crée le projet et règle la mémoire.** Un projet par production, nommé comme le dossier client. Pour un travail client, choisis la mémoire limitée au projet dans les paramètres du projet.",
        "**Charge les fichiers qui font foi.** Brief validé, script validé, bible visuelle, contraintes de livraison, planning. Cinq fichiers, un par sujet, avec la date dans le nom.",
        "**Écris les instructions du projet.** Le bloc plus bas : rôle, sources autorisées, interdits, format de réponse.",
        "**Demande la shot list.** À partir du script et de la bible uniquement, avec une colonne source qui distingue plan tourné et plan généré.",
        "**Fais sortir le plan de génération et le budget.** Plans groupés par décor, coût calculé avec le prix unitaire que tu lui donnes, marge de reprises affichée à part.",
        "**Relis et prépare la livraison.** Comparaison shot list contre plans livrés, puis checklist de livraison tirée du brief et des contraintes.",
      ],
    },
    {
      type: "p",
      text: "La mémoire est le réglage qu'on oublie à la création. L'aide OpenAI explique qu'un projet peut utiliser la mémoire par défaut ou la mémoire limitée au projet, et que les projets partagés passent automatiquement dans le second mode. Avec la mémoire limitée, les informations du projet sont retirées de la mémoire utilisée en dehors de lui, alors que ses conversations et ses fichiers continuent de servir de contexte à l'intérieur.",
    },
    {
      type: "screenshot",
      src: `${IMG}-memoire.webp`,
      alt: "Section Mémoire dans les projets de l'aide OpenAI : choix entre mémoire par défaut et mémoire limitée au projet, projets partagés en mémoire limitée automatique, et les quatre étapes pour modifier le paramètre dans les paramètres du projet",
      caption:
        "La section sur la mémoire des projets dans l'aide OpenAI, consultée le 22 décembre 2026. Juste au-dessus, la règle d'entraînement pour les projets partagés.",
      source: PROJETS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Côté fichiers, la limite dépend de ton forfait : 5 fichiers par projet en Free, 25 en Go et Plus, 40 en Pro, Business, Enterprise et Edu, et 10 fichiers au maximum par import. Cinq documents tenus à jour suffisent. Évite surtout d'empiler brief_v1, brief_v2 et brief_final : ChatGPT lit les trois, et rien ne garantit qu'il retienne la bonne. Supprime l'ancienne version quand tu importes la nouvelle.",
    },
    {
      type: "p",
      text: "Voici les instructions que je mettrais dans le projet de la salle d'escalade. Adapte les noms de fichiers, garde les interdits :",
    },
    {
      type: "quote",
      text: "Tu es l'assistant de production du film « Bloc 45 s » (salle d'escalade, Grenoble). Sources autorisées : les fichiers du projet uniquement. Le brief daté le plus récent fait foi. Interdits : inventer un prix, une date, un nom, une durée ou une exigence client absents des fichiers. Si une information manque, écris « À CONFIRMER » et pose la question. Pour chaque réponse : cite le fichier d'où vient chaque contrainte. Format : tableaux pour les listes de plans, phrases courtes, aucune recommandation créative sauf si je la demande.",
    },
    {
      type: "p",
      text: "La shot list, demande-la en tableau et force la colonne « source ». Dans le film de 45 secondes, les grimpeurs, les mains sur les prises et l'équipe de la salle sont filmés. Les plans générés se limitent à ce qu'une caméra ne peut pas offrir au client : une vue de la Chartreuse au lever du jour pour ouvrir, une transition dessinée sur le logo. Si tu veux pousser la shot list jusqu'au storyboard, [la méthode storyboard et shot list dans Notion](/blog/storyboard-shotlist-notion-ia) prend le relais.",
    },
    {
      type: "quote",
      text: "À partir du script validé et de la bible visuelle uniquement, fais la shot list du film. Colonnes : n°, phrase du script couverte, durée, cadre, mouvement, source (tourné / généré), décor, remarque. Total des durées en bas. Signale tout plan qui ne couvre aucune phrase du script, et toute phrase qui n'a aucun plan.",
    },
    {
      type: "p",
      text: "Pour le budget, donne-lui toi-même le coût unitaire lu sur la page de prix de ton générateur, et demande un regroupement par décor. Générer tous les plans d'un même décor d'affilée garde la lumière et les couleurs d'accord, c'est la logique détaillée dans [l'article sur les séries de vidéos cohérentes](/blog/serie-videos-coherentes-batch). Demande aussi la marge de reprises en ligne séparée : tu vois tout de suite ce que coûte un plan raté.",
    },
    {
      type: "p",
      text: "> Pro Tip : programme une tâche planifiée « point de production » chaque lundi à 9 h dans le projet, qui liste les éléments marqués À CONFIRMER et les jalons de la semaine. L'aide OpenAI limite les tâches actives à 3 en Free et Go, 5 en Plus, 10 en Business et Edu, 15 en Pro et Enterprise. Une tâche par production active suffit.",
    },
    {
      type: "screenshot",
      src: `${IMG}-taches.webp`,
      alt: "Section Consulter les limites des tâches planifiées de l'aide OpenAI : 3 tâches actives pour Free et Go, 5 pour Plus, 10 pour Business et Edu, 15 pour Pro et Enterprise, fréquence d'une fois par jour en Free et jusqu'à une fois par heure sur les forfaits payants",
      caption:
        "Les limites des tâches planifiées dans l'aide OpenAI, consultée le 22 décembre 2026. Le démarrage peut glisser de cinq minutes avant ou après l'heure choisie.",
      source: TACHES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La relecture la plus utile est aussi la plus bête : tu colles la liste des fichiers livrés (noms, durées, formats) et tu demandes ce qui manque par rapport à la shot list et au brief. Depuis le 11 décembre 2026, [les notes de version d'OpenAI](" + NOTES + ") annoncent aussi la compréhension vidéo et audio avec GPT-6.3 Astra dans Work, pour les forfaits Plus, Pro, Business et Enterprise. Tu peux donc joindre un premier montage et demander où un plan généré casse la continuité.",
    },
    {
      type: "screenshot",
      src: `${IMG}-notes.webp`,
      alt: "Notes de version de ChatGPT en anglais : compréhension vidéo avec GPT-6.3 Astra disponible dans ChatGPT Work et Codex pour Plus, Pro, Business et Enterprise, puis la section Analyze uploaded audio with GPT-6.3 Astra, avec le conseil de vérifier les détails importants sur l'enregistrement d'origine",
      caption:
        "Les notes de version de ChatGPT, entrée du 11 décembre 2026, consultées le 22 décembre 2026. OpenAI y écrit que l'analyse peut être incomplète ou inexacte.",
      source: NOTES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Comme OpenAI prévient que l'analyse peut rater des choses, je traite chaque remarque de ChatGPT comme un timecode à aller regarder, et son silence comme une absence d'information. La checklist de livraison, elle, vient du brief et du contrat ; si tu travailles pour un client, [les clauses d'un contrat de vidéo IA](/blog/contrat-video-ia-client) et [le workflow client du brief à la livraison](/blog/workflow-client-brief-livraison-ia) te donnent les points à mettre dedans.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les quatre façons de transformer ChatGPT en source d'erreurs",
    },
    {
      type: "h3",
      id: "erreur-info-inventee",
      text: "Erreur 1 : le détail plausible qui n'existe nulle part",
    },
    {
      type: "p",
      text: "Symptôme : la checklist de livraison exige un format carré 1:1 que le client n'a jamais demandé, ou le planning place une validation un jour férié. ChatGPT a rempli un vide avec ce qui se fait souvent. Personne ne relit, et tu livres un format en trop ou tu rates une date.",
    },
    {
      type: "p",
      text: "Fix concret : l'instruction « À CONFIRMER » du bloc plus haut, et la consigne de citer le fichier source de chaque contrainte. Une ligne sans fichier cité se raye.",
    },
    {
      type: "h3",
      id: "erreur-fil-unique",
      text: "Erreur 2 : une seule conversation de trois semaines",
    },
    {
      type: "p",
      text: "Symptôme : dans un fil très long, il arrive que ChatGPT ressorte une durée ou un plan abandonné dix jours plus tôt. Les décisions sont éparpillées dans le fil, et la dernière n'est pas toujours celle qu'il retient.",
    },
    {
      type: "p",
      text: "Fix concret : une conversation par tâche (shot list, budget, relecture) dans le même projet, et chaque décision reportée dans le fichier qui fait foi. Le projet garde le contexte commun, les conversations restent courtes.",
    },
    {
      type: "h3",
      id: "erreur-donnees-client",
      text: "Erreur 3 : importer le brief client sans regarder le réglage d'entraînement",
    },
    {
      type: "p",
      text: "Symptôme : tu charges un brief confidentiel, avec un lancement de produit pas encore annoncé, depuis un compte personnel où « Améliorer le modèle pour tous » est activé. D'après l'aide OpenAI, sur un compte personnel, les données d'un projet partagé ne servent à l'entraînement que si le propriétaire et tous les contributeurs ont activé ce réglage, et le contenu des espaces Business, Enterprise et Edu n'est pas utilisé par défaut.",
    },
    {
      type: "p",
      text: "Fix concret : vérifie le réglage avant le premier import, et retire du brief ce dont l'assistant n'a pas besoin (montants, noms de personnes, chiffres internes). Si ton contrat contient une clause de confidentialité, relis-la avant d'importer quoi que ce soit.",
    },
    {
      type: "h3",
      id: "erreur-relecture-aveugle",
      text: "Erreur 4 : valider un montage parce que ChatGPT n'a rien vu",
    },
    {
      type: "p",
      text: "Symptôme : la relecture vidéo ne signale rien, tu livres, et le client voit une main à six doigts sur une prise au plan 7. L'analyse a raté le détail, comme OpenAI prévient qu'elle peut le faire.",
    },
    {
      type: "p",
      text: "Fix concret : ChatGPT relit la liste, tu relis l'image. Les plans générés se regardent un par un, en plein écran, avant le montage final. Aucun « rien à signaler » ne remplace ce visionnage.",
    },
    {
      type: "h2",
      id: "quel-forfait",
      text: "Quel forfait ChatGPT pour cet usage",
    },
    {
      type: "p",
      text: "Sur [la page de tarifs française de ChatGPT](" + TARIFS + "), consultée le 22 décembre 2026, Free est à 0 €, Go à 8 € par mois, Plus à 23 € par mois et Pro à partir de 103 € par mois. Pour un assistant de production, regarde le nombre de fichiers par projet, le nombre de tâches planifiées et l'accès à la relecture vidéo dans Work. Le reste compte peu ici.",
    },
    {
      type: "screenshot",
      src: `${IMG}-tarifs.webp`,
      alt: "Page Tarification de ChatGPT en français, onglet Individual : Free 0 € par mois, Go 8 € par mois, Plus 23 € par mois et Pro à partir de 103 € par mois",
      caption: "La page de tarifs de ChatGPT pour la France, consultée le 22 décembre 2026.",
      source: TARIFS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Mon choix : Go si tu gères une ou deux productions à la fois et que tu relis toi-même tes montages. Plus si tu veux joindre des vidéos à la relecture et faire tourner un point hebdomadaire par production. Depuis le 14 décembre, Chat et Work sont réunis et puisent dans une même réserve d'usage avec Codex, ce qui est détaillé dans [l'article sur le quota partagé de ChatGPT](/blog/chatgpt-chat-work-limites-partagees) : une grosse relecture vidéo consomme ce que tu n'auras plus pour le reste.",
    },
    {
      type: "p",
      text: "Pour ta prochaine production, fais un seul test : crée le projet, charge les cinq fichiers, colle les instructions et demande la shot list. Si elle te signale une phrase du script sans plan, l'assistant vient déjà de te faire gagner une reprise.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Organiser une production IA de bout en bout",
      text: "Dans ma formation IA gratuite, on prend un projet du brief à la livraison : écriture, plans générés, montage et checklist finale. Tu y verras où un assistant comme ChatGPT fait gagner du temps, et où ton œil reste obligatoire.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 22 décembre 2026 l'aide OpenAI sur les projets (fichiers, instructions, mémoire, partage, entraînement), l'aide sur les tâches planifiées, les notes de version de ChatGPT de novembre et décembre 2026 et la page de tarifs française. Les captures ont été prises le même jour, cookies refusés.",
        "Le film pour la salle d'escalade de Grenoble est un exemple construit pour illustrer la méthode. Les instructions et les demandes proposées n'ont pas été lancées dans ChatGPT pour cet article.",
      ],
      teste: [
        "Lecture des pages d'aide et des notes de version officielles",
        "Vérification des prix affichés pour la France",
      ],
      nonTeste: [
        "Exécution des instructions et des demandes dans un projet ChatGPT",
        "Relecture d'un montage avec la compréhension vidéo de GPT-6.3 Astra",
      ],
      sources: [
        { label: "Aide OpenAI, Projets dans ChatGPT (consultée le 22/12/2026)", href: PROJETS },
        { label: "Aide OpenAI, Tâches planifiées dans ChatGPT (consultée le 22/12/2026)", href: TACHES },
        { label: "OpenAI, notes de version de ChatGPT (11 et 14/12/2026)", href: NOTES },
        { label: "ChatGPT, tarifs pour la France (consultés le 22/12/2026)", href: TARIFS },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-22 -->
