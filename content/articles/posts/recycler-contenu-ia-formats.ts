import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-17";
const IMG = "/images/articles/recycler-contenu-ia-formats";
const GOOGLE_SPAM = "https://developers.google.com/search/docs/essentials/spam-policies?hl=fr";
const YT_DOUBLAGE = "https://support.google.com/youtube/answer/15569972?hl=fr";
const LINKEDIN_DOC = "https://www.linkedin.com/help/linkedin/answer/a518909/?lang=fr";

const FAQ = [
  {
    question: "Que veut dire recycler un contenu avec l'IA ?",
    answer:
      "Tu pars d'un contenu riche que tu as déjà produit (une vidéo longue, un webinaire, un live, un épisode de podcast) et tu en tires d'autres formats : article, vidéos courtes, carrousel, document LinkedIn, newsletter, version doublée. L'IA transcrit, découpe et reformate. Les idées, les exemples et l'avis restent les tiens.",
  },
  {
    question: "Combien de formats tirer d'un seul contenu ?",
    answer:
      "Dix, c'est le maximum que je vise. Une vidéo de 25 minutes avec cinq ou six vraies idées peut en donner huit à dix. Un contenu de dix minutes qui ne dit qu'une chose en donne trois. Compte les idées avant de compter les formats.",
  },
  {
    question: "Google pénalise-t-il un article tiré d'une vidéo avec l'IA ?",
    answer:
      "Google vise la page qui n'apporte rien, quel que soit l'outil qui l'a écrite. Ses règles sur le spam visent l'utilisation d'outils d'IA générative pour générer de nombreuses pages sans ajouter de valeur pour les utilisateurs. Un article qui reprend ta vidéo en la structurant, avec tes captures, tes chiffres et une FAQ, ajoute de la valeur. Une transcription reformulée à la chaîne n'en ajoute pas.",
  },
  {
    question: "Le doublage automatique de YouTube suffit-il pour une version étrangère ?",
    answer:
      "Pour une première version, oui, à condition de cocher la vérification manuelle avant publication dans YouTube Studio. L'aide YouTube indique que les vidéos de plus de 120 minutes, avec très peu de paroles ou un débit trop rapide ne sont pas éligibles. Fais réécouter la version par quelqu'un qui parle la langue avant de la laisser partir.",
  },
  {
    question: "Quel format de fichier pour un carrousel LinkedIn ?",
    answer:
      "Un PDF. LinkedIn accepte aussi PPT, PPTX, DOC et DOCX, dans la limite de 100 Mo et 300 pages selon son aide. Le document ne peut plus être modifié une fois publié : seule la description du post se change. Relis chaque page avant de publier.",
  },
  {
    question: "Faut-il publier tous les formats le même jour ?",
    answer:
      "Non. Étale-les sur deux à trois semaines, un format par canal et par jour au maximum. Quelqu'un qui te suit sur trois canaux verrait la même idée trois fois dans la journée. Espacée d'une semaine, elle sert de rappel au lieu de lasser.",
  },
];

export const recyclerContenuIaFormats: Article = {
  title: "Recycler un contenu en 10 formats avec l'IA",
  slug: "recycler-contenu-ia-formats",
  description:
    "Recycler un contenu avec l'IA : une vidéo longue devient article, shorts, carrousel, PDF LinkedIn, newsletter et doublage. Méthode en 6 étapes et pièges.",
  excerpt:
    "Une vidéo de 25 minutes peut nourrir trois semaines de publications. Les 10 formats à en tirer, ce que l'IA fait à chaque étape, ce que tu dois ajouter toi-même, et les règles Google, YouTube et LinkedIn qui s'appliquent.",
  category: "workflow-creatif",
  tags: ["recycler contenu", "repurposing", "réseaux sociaux", "transcription", "linkedin", "youtube"],
  date: "2026-12-17",
  updatedAt: "2026-12-17",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/recycler-contenu-ia-formats.webp",
  imageAlt:
    "Dans une grange en pierre de la Drôme au soleil couchant d'hiver, porte ouverte sur des collines, une ébéniste en pull gris et tablier de cuir trie des fiches et des tirages photo sur un établi, près d'une commode en noyer posée sur des tréteaux et d'une petite caméra sur trépied",
  keywords: [
    "recycler contenu ia",
    "repurposing ia",
    "recycler une vidéo en article",
    "décliner un contenu en plusieurs formats",
    "contenu multi-format ia",
  ],
  relatedSlugs: ["decouper-video-longue-shorts-ia", "calendrier-contenu-ia", "carrousel-instagram-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu passes une journée sur une vidéo de 25 minutes, tu la publies, et elle vit trois jours.** Pendant ce temps, tes autres canaux attendent un contenu que tu n'as pas le temps de produire. La matière existe déjà, elle dort dans une seule vidéo.",
    },
    {
      type: "p",
      text: "Recycler un contenu avec l'IA consiste à tirer de cette source unique un article, des vidéos courtes, un carrousel, un document LinkedIn, une newsletter, une version doublée et quelques autres formats. L'IA transcrit, repère les idées, reformate et traduit. Toi, tu choisis ce qui mérite d'exister ailleurs et tu ajoutes ce qu'aucun outil ne connaît, ton exemple et ton avis.",
    },
    {
      type: "p",
      text: "Ici, je prends tous les formats à la fois. Si tu veux seulement tailler des Shorts dans une vidéo longue, j'ai un tutoriel dédié pour [découper une vidéo longue en Shorts avec l'IA](/blog/decouper-video-longue-shorts-ia). Le fil rouge de l'article est un exemple construit : une ébéniste de la Drôme qui publie une vidéo de 25 minutes sur la restauration d'une commode Louis-Philippe.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Recycler un contenu avec l'IA commence par une source qui a de la matière",
    },
    {
      type: "h3",
      id: "matiere-source",
      text: "Une source riche, ou rien",
    },
    {
      type: "p",
      text: "Une vidéo longue, un webinaire, un live, un épisode de podcast : ce sont les meilleures sources parce que tu y parles longtemps, avec des exemples et des digressions. Un post de 200 mots ne se recycle pas en dix formats, il n'y a rien dedans à redistribuer. Avant de lancer quoi que ce soit, compte les idées réelles de ta source. Notre ébéniste en a six : choisir la cire selon le bois, reconnaître un placage abîmé, ne jamais poncer une patine, le coût réel d'une restauration, l'erreur du client qui a tout repeint, l'outil qu'elle a fabriqué elle-même.",
    },
    {
      type: "p",
      text: "Six idées, c'est six briques. Chaque format en prend une ou deux, jamais les six. C'est l'idée qui choisit son format : le coût d'une restauration tient dans un tableau, donc dans un carrousel ou un document ; l'anecdote du client tient dans 40 secondes de vidéo verticale.",
    },
    {
      type: "h3",
      id: "role-de-l-ia",
      text: "Ce que l'IA fait bien, et là où elle te trahit",
    },
    {
      type: "p",
      text: "L'IA est très bonne pour transcrire, horodater, retrouver le passage où tu parles de cire, résumer un segment, remettre une idée au format d'un carrousel, traduire et doubler. Elle est mauvaise pour inventer l'exemple qui manque, et elle le fait quand même si tu ne l'en empêches pas. Elle lisse aussi ta voix : ta phrase « le ponçage, c'est le crime le plus courant chez les débutants » devient « il est recommandé d'éviter le ponçage ».",
    },
    {
      type: "p",
      text: "L'autre risque concerne ton site. Les règles de Google sur le spam décrivent l'utilisation abusive de contenu à grande échelle, et citent en premier exemple l'utilisation d'outils d'IA générative pour générer de nombreuses pages sans ajouter de valeur pour les utilisateurs. Un article tiré de ta vidéo, avec tes photos d'atelier et ta FAQ, passe sans souci. Dix articles quasi identiques tirés de la même transcription, non.",
    },
    {
      type: "screenshot",
      src: `${IMG}-google.webp`,
      alt: "Page Règles concernant le spam dans la recherche sur le Web Google, section Utilisation abusive de contenu à grande échelle, avec en premier exemple l'utilisation d'outils d'IA générative pour générer de nombreuses pages sans ajouter de valeur pour les utilisateurs",
      caption: "Section « Utilisation abusive de contenu à grande échelle » des règles de Google sur le spam (Google Search Central, page mise à jour le 7 décembre 2026). Capture du 17 décembre 2026.",
      source: GOOGLE_SPAM,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Les 10 formats à tirer d'une vidéo et la méthode en 6 étapes",
    },
    {
      type: "p",
      text: "Le tableau liste les dix formats que je tire d'une source longue. Tous ne servent pas à tout le monde : une ébéniste n'a pas besoin d'un thread X si personne ne la lit sur X. Coche ceux qui correspondent à tes canaux réels et laisse les autres.",
    },
    {
      type: "table",
      caption: "Dix formats tirés d'une vidéo longue : ce que tu prends, ce que fait l'IA, ce que tu ajoutes",
      headers: ["Format", "Ce que tu prends dans la source", "Ce que fait l'IA", "Ce que tu ajoutes"],
      rows: [
        ["Article de blog", "2 ou 3 idées liées", "Plan, premier jet depuis la transcription", "Photos réelles, chiffres, FAQ, ton avis"],
        ["Vidéos courtes verticales", "Une anecdote ou un geste par clip", "Repérage des passages, recadrage 9:16, sous-titres", "Le choix du clip et l'accroche"],
        ["Carrousel Instagram", "Une idée en étapes", "Découpage en slides, texte court", "Tes photos, la mise en page"],
        ["Document LinkedIn (PDF)", "Une idée chiffrée ou un tableau", "Mise en pages, résumé par page", "Vérification de chaque chiffre"],
        ["Post texte LinkedIn", "Une opinion tranchée", "Trois angles d'accroche à comparer", "La phrase finale, dans tes mots"],
        ["Newsletter", "Le fil complet, raconté", "Résumé de la vidéo, liste des moments clés", "Ce qui s'est passé hors caméra"],
        ["Épisode audio", "La bande son de la vidéo", "Nettoyage du son, chapitrage", "Une intro dite pour l'écoute"],
        ["Version doublée", "La vidéo entière", "Doublage dans d'autres langues", "Une réécoute par un locuteur natif"],
        ["Fiche FAQ", "Les questions posées en commentaire", "Regroupement des questions, premier jet des réponses", "Les réponses exactes"],
        ["Thread X ou Threads", "Une liste de conseils", "Découpage en messages courts", "Le premier message"],
      ],
    },
    {
      type: "ol",
      items: [
        "Transcris et nettoie. Fais une transcription horodatée de la source et corrige les noms propres, les termes de métier et les chiffres. Une erreur ici se recopie dans les dix formats.",
        "Fais la carte des idées. Demande à l'IA de lister les idées distinctes de la transcription avec leur horodatage, sans rien ajouter. Supprime celles qui ne tiennent pas seules.",
        "Attribue un format à chaque idée. Une idée, un ou deux formats. Note-le dans un tableau à trois colonnes : idée, format, canal.",
        "Produis chaque dérivé avec ses contraintes. Un prompt par format, avec la longueur, le ton et l'interdiction d'inventer. Le prompt de base est juste en dessous.",
        "Ajoute ce que l'IA n'a pas. Une photo de ton atelier, un chiffre de ta facture, une phrase que tu dirais vraiment. Si un format n'a rien reçu de toi, il ne part pas.",
        "Étale la publication. Range les formats dans ton planning sur deux à trois semaines, pas le même jour. Pour bâtir ce planning, suis la méthode de mon [calendrier de contenu IA en une heure](/blog/calendrier-contenu-ia).",
      ],
    },
    {
      type: "p",
      text: "Le prompt de l'étape 2, à coller avec ta transcription : « Voici la transcription horodatée d'une vidéo. Liste chaque idée distincte en une phrase, avec l'horodatage où elle commence et finit. N'ajoute aucune idée, aucun exemple, aucun chiffre qui ne figure pas dans la transcription. Signale les passages où je me répète. » La dernière ligne te sert aussi pour le montage.",
    },
    {
      type: "p",
      text: "Pour l'étape 4, garde la même base et change seulement le bloc de contraintes. Exemple pour le carrousel : « À partir de l'idée n°4 et de son passage dans la transcription, écris un carrousel de 7 slides, 15 mots maximum par slide, en reprenant mes formulations quand elles existent. » Le détail de la mise en forme est dans mon guide du [carrousel Instagram avec l'IA](/blog/carrousel-instagram-ia), y compris la limite de dix éléments quand tu passes par un outil de programmation.",
    },
    {
      type: "p",
      text: "Côté LinkedIn, l'aide officielle accepte PDF, PPT, PPTX, DOC et DOCX, jusqu'à 100 Mo et 300 pages, et précise deux choses que peu de gens lisent : le document ne se modifie plus après publication, et les membres qui voient ton post peuvent le télécharger en PDF. Ton tableau des coûts de restauration circulera donc hors de LinkedIn. Mets ton nom sur chaque page.",
    },
    {
      type: "screenshot",
      src: `${IMG}-linkedin.webp`,
      alt: "Page d'aide LinkedIn Importer et partager des documents sur LinkedIn, avec l'encadré Important indiquant 100 Mo et 300 pages maximum, les formats PPT, PPTX, DOC, DOCX et PDF, l'impossibilité de modifier le document dans le post et le téléchargement possible en PDF",
      caption: "Aide LinkedIn « Importer et partager des documents sur LinkedIn », version française. Capture du 17 décembre 2026.",
      source: LINKEDIN_DOC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La version doublée demande le moins de travail des dix formats, et c'est celle que je vois le moins souvent. YouTube génère des pistes audio traduites quand le doublage automatique est actif sur ta chaîne, et ajoute la mention « Doublée automatiquement » dans la description. Son aide liste les cas d'exclusion : vidéo de plus de 120 minutes, musique seule ou très peu de paroles, langue source non prise en charge, débit trop rapide, contenu protégé. Pour aller plus loin que la piste automatique, je détaille comment [traduire une chaîne YouTube avec l'IA](/blog/traduire-chaine-youtube-ia).",
    },
    {
      type: "screenshot",
      src: `${IMG}-doublage.webp`,
      alt: "Page d'aide YouTube Utiliser le doublage automatique, avec l'explication des pistes audio traduites, la mention Doublée automatiquement dans la description et la section Éligibilité qui exclut les vidéos de plus de 120 minutes",
      caption: "Aide YouTube « Utiliser le doublage automatique », version française. Capture du 17 décembre 2026.",
      source: YT_DOUBLAGE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "> Pro Tip : filme ta source en pensant aux formats. Dis à voix haute une phrase de synthèse à la fin de chaque idée (« donc : jamais de ponceuse sur une patine »). Ces phrases deviennent tes accroches de vidéos courtes, tes titres de slides et tes objets de newsletter, sans réécriture.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre façons de rater le recyclage d'un contenu",
    },
    {
      type: "h3",
      id: "erreur-meme-phrase",
      text: "La même phrase partout",
    },
    {
      type: "p",
      text: "Tu demandes « fais-moi un post LinkedIn, un carrousel et une newsletter » en une seule fois. Les trois sortent avec la même accroche, le même plan et la même conclusion. Ton abonné qui te suit sur deux canaux lit deux fois le même texte en trois jours.",
    },
    {
      type: "p",
      text: "Fix concret : un prompt par format, et une idée différente pour chaque format publié dans la même semaine. La carte des idées de l'étape 2 sert à ça.",
    },
    {
      type: "h3",
      id: "erreur-transcription-reformulee",
      text: "L'article de blog qui n'est qu'une transcription réécrite",
    },
    {
      type: "p",
      text: "L'article reprend la vidéo phrase par phrase, avec les « alors », les répétitions et aucune image. Il n'apprend rien à celui qui a vu la vidéo, et il ressemble à ce que Google appelle des pages sans valeur ajoutée.",
    },
    {
      type: "p",
      text: "Fix concret : un article ne garde que deux ou trois idées, les structure en intertitres, ajoute au moins deux images réelles (photo de l'atelier, gros plan du placage) et une FAQ construite avec les questions de tes commentaires.",
    },
    {
      type: "h3",
      id: "erreur-doublage-non-ecoute",
      text: "La version doublée publiée sans écoute",
    },
    {
      type: "p",
      text: "Le doublage traduit « placage » par un mot qui veut dire autre chose dans la langue cible, ou bute sur un nom de bois. Personne ne s'en rend compte avant les commentaires.",
    },
    {
      type: "p",
      text: "Fix concret : dans YouTube Studio, coche « Vérifier manuellement les versions doublées avant de publier » (Paramètres, Chaîne, Paramètres avancés). Fais écouter les deux premières minutes à un locuteur natif avant de valider.",
    },
    {
      type: "h3",
      id: "erreur-chiffre-invente",
      text: "Le chiffre que l'IA a ajouté",
    },
    {
      type: "p",
      text: "Dans le document LinkedIn, une page affiche « 80 % des meubles anciens sont mal restaurés ». Tu ne l'as jamais dit. L'IA a comblé un vide pour que la page ait l'air complète, et le document est déjà téléchargé par vingt personnes.",
    },
    {
      type: "p",
      text: "Fix concret : avant publication, surligne chaque chiffre de chaque format et retrouve-le dans la transcription. Pas d'horodatage, pas de chiffre.",
    },
    {
      type: "h2",
      id: "premier-recyclage",
      text: "Ton premier recyclage cette semaine",
    },
    {
      type: "p",
      text: "Prends ta meilleure vidéo des six derniers mois, celle qui a reçu le plus de questions en commentaire. Transcris-la, fais la carte des idées, et sors trois formats seulement : un article, deux vidéos courtes, un document LinkedIn. Publie-les sur deux semaines. Si les trois tiennent, tu ajouteras les autres au prochain contenu long, et le [montage automatique par IA](/blog/montage-automatique-ia) t'aidera à tailler les clips plus vite.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Tirer plus d'une seule vidéo",
      text: "Dans ma formation IA gratuite, on travaille le montage, les sous-titres, le doublage et les formats courts. De quoi transformer une seule vidéo en plusieurs semaines de publications.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 17 décembre 2026 les règles de Google sur le spam (section « Utilisation abusive de contenu à grande échelle », page mise à jour le 7 décembre 2026), l'aide YouTube « Utiliser le doublage automatique » et l'aide LinkedIn « Importer et partager des documents sur LinkedIn », toutes en version française. Les captures ont été prises le même jour, sans accepter de cookies. La limite de dix éléments par carrousel programmé vient de mon article sur le carrousel Instagram, relu en octobre 2026.",
        "L'ébéniste de la Drôme et sa vidéo sont un exemple construit pour l'article. Les prompts sont donnés comme base de travail et n'ont pas été lancés sur une vraie transcription pour cet article. Aucun outil de recyclage payant n'a été testé.",
      ],
      teste: ["Lecture des trois pages d'aide citées et vérification des limites indiquées"],
      nonTeste: [
        "Doublage automatique d'une vraie vidéo",
        "Comparaison d'outils de recyclage de contenu",
      ],
      sources: [
        { label: "Google Search Central, Règles concernant le spam (mise à jour du 07/12/2026)", href: GOOGLE_SPAM },
        { label: "Aide YouTube, Utiliser le doublage automatique", href: YT_DOUBLAGE },
        { label: "Aide LinkedIn, Importer et partager des documents sur LinkedIn", href: LINKEDIN_DOC },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-17 -->
