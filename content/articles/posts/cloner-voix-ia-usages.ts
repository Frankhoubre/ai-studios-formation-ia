import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-20";
const IMG = "/images/articles/cloner-voix-ia-usages";
const PVC = "https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/professional-voice-cloning";
const IVC = "https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning";
const VLA = "https://elevenlabs.io/vla";
const USE_POLICY = "https://elevenlabs.io/use-policy";
const YOUTUBE = "https://support.google.com/youtube/answer/14328491?hl=fr";
const CNIL = "https://www.cnil.fr/fr/hypertrucage-deepfake";
const SREN = "https://www.hoganlovells.com/en/publications/france-prohibits-non-consensual-deep-fakes";
const AI_ACT = "https://artificialintelligenceact.eu/article/50/";

const FAQ = [
  {
    question: "Combien de temps d'enregistrement faut-il pour cloner sa voix ?",
    answer:
      "Chez ElevenLabs, le clone instantané demande une à deux minutes d'audio propre, et la documentation conseille de ne pas dépasser trois minutes. Le clone professionnel demande 30 minutes au strict minimum, une heure recommandée, et le plus près possible de trois heures pour un résultat fidèle.",
  },
  {
    question: "Est-ce légal de cloner sa propre voix ?",
    answer:
      "Oui, ta voix t'appartient et tu peux en faire un modèle. Les limites viennent de l'usage : faire dire au clone un avis ou un témoignage que tu n'as jamais donné reste trompeur, et les conditions de l'outil s'appliquent. ElevenLabs réserve même son clonage professionnel à ta propre voix, vérification à l'appui.",
  },
  {
    question: "Peut-on cloner la voix de quelqu'un d'autre avec son accord ?",
    answer:
      "Avec un clone instantané, oui, à condition d'avoir son consentement explicite et de le confirmer dans l'outil. Le clone professionnel d'ElevenLabs refuse ce cas, même avec accord. Pour un comédien ou un client, fais signer un accord écrit qui fixe la durée, les usages et la rémunération.",
  },
  {
    question: "Faut-il signaler une voix clonée sur YouTube ?",
    answer:
      "Pour ta propre voix utilisée en voix off ou en doublage, l'aide YouTube consultée le 20 décembre 2026 la range parmi les modifications mineures à ne pas signaler. Faire dire à une personne réelle quelque chose qu'elle n'a pas dit doit en revanche être signalé. Je conseille quand même une ligne dans la description pour les doublages.",
  },
  {
    question: "Que risque-t-on à diffuser la voix clonée d'une personne sans son accord ?",
    answer:
      "En France, l'article 226-8 du code pénal punit d'un an d'emprisonnement et de 15 000 € d'amende le montage réalisé sans consentement, selon la CNIL, avec des peines plus lourdes en ligne ou pour un contenu sexuel. Depuis la loi SREN de mai 2024, le texte vise aussi les contenus générés par algorithme, voix comprise.",
  },
  {
    question: "Peut-on gagner de l'argent en partageant sa voix clonée ?",
    answer:
      "ElevenLabs permet de publier un clone professionnel de ta propre voix dans sa Voice Library et de toucher une rémunération quand d'autres l'utilisent. Les conditions, mises à jour le 6 mars 2026, excluent les usages par des comptes gratuits et ne garantissent aucun montant. Compte sur un complément, jamais sur un salaire.",
  },
];

export const clonerVoixIaUsages: Article = {
  title: "Cloner sa voix avec l'IA : usages et limites",
  slug: "cloner-voix-ia-usages",
  description:
    "Cloner sa voix avec l'IA : les 5 usages qui valent le coup, la méthode en 6 étapes, ce que dit la loi sur la voix des autres et les erreurs à éviter.",
  excerpt:
    "Un clone de ta voix sert surtout à corriger, mettre à jour et doubler tes propres vidéos. Les usages qui valent le coup, la méthode pour un clone propre, et la ligne à ne pas franchir avec la voix des autres.",
  category: "workflow-creatif",
  tags: ["clonage vocal", "voix ia", "ElevenLabs", "voix off", "éthique ia"],
  date: "2026-12-20",
  updatedAt: "2026-12-20",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/cloner-voix-ia-usages.webp",
  imageAlt:
    "Une céramiste aux cheveux gris bouclés, en tablier taché d'argile, lit une feuille devant un micro à filtre anti-pop dans une penderie transformée en cabine d'enregistrement, entre des manteaux suspendus et une couverture matelassée, sous la lumière d'une lampe en laiton",
  keywords: [
    "cloner voix ia",
    "clonage vocal",
    "cloner sa propre voix",
    "voix clonée légal",
    "clone vocal elevenlabs",
  ],
  relatedSlugs: ["elevenlabs-guide-complet", "traduire-chaine-youtube-ia", "voix-off-ia-guide"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Le meilleur usage d'un clone de ta voix est le moins spectaculaire : corriger une phrase sans tout réenregistrer.** Tu as livré un cours de deux heures, un tarif a changé, une version d'outil aussi. Sans clone, tu ressors le micro, tu retrouves le même placement, la même pièce, la même fatigue dans la voix. Avec un clone propre, tu retapes la phrase.",
    },
    {
      type: "p",
      text: "Cinq usages font vraiment gagner du temps. D'autres méritent que tu reprennes le micro, et la voix des autres obéit à des règles précises, côté loi comme côté plateformes. Tu trouveras aussi la méthode en six étapes pour un clone qui te ressemble.",
    },
    {
      type: "p",
      text: "Ma règle : le clone lit ce que tu aurais dit toi-même, après relecture. Le fil rouge est un exemple construit, une céramiste nantaise qui vend un cours de tournage en ligne et l'enregistre dans sa penderie.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce que fait vraiment un clone de voix",
    },
    {
      type: "h3",
      id: "instantane-ou-professionnel",
      text: "Clone instantané ou clone professionnel",
    },
    {
      type: "p",
      text: "Chez ElevenLabs, l'outil que ce blog suit de plus près, deux familles cohabitent. Le **clone instantané** se fabrique avec une à deux minutes d'audio propre, et la documentation déconseille de dépasser trois minutes parce que le gain devient minime. Avant d'enregistrer le modèle, tu confirmes avoir le droit et le consentement de cloner cette voix.",
    },
    {
      type: "p",
      text: "Le **clone professionnel** demande un vrai entraînement : 30 minutes d'audio au strict minimum, une heure recommandée, et le plus près possible de trois heures. Il n'est disponible qu'à partir de l'offre Creator, l'entraînement prend en général quelques heures, et le clone ne se télécharge pas : il reste sur ton compte. Le détail des offres et des crédits est dans [mon guide complet d'ElevenLabs](/blog/elevenlabs-guide-complet), je ne le répète pas ici.",
    },
    {
      type: "screenshot",
      src: `${IMG}-elevenlabs-pvc.webp`,
      alt: "Page de documentation ElevenLabs sur le Professional Voice Cloning, avec deux lecteurs audio Good example et Bad example et la phrase For now, we only allow you to clone your own voice, suivie de la mention d'une vérification avant l'entraînement",
      caption:
        "La documentation ElevenLabs du clonage professionnel, consultée le 20 décembre 2026 : seule ta propre voix peut être clonée, après une vérification.",
      source: PVC,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "**Le clone professionnel ne peut copier que ta propre voix.** La FAQ d'ElevenLabs précise que même avec l'accord de l'autre personne, c'est refusé. Une vérification te fait lire à voix haute des lignes affichées à l'écran avant l'entraînement, pour prouver que la voix des échantillons est bien la tienne.",
    },
    {
      type: "h3",
      id: "timbre-pas-jeu",
      text: "Le clone copie un timbre, pas une interprétation",
    },
    {
      type: "p",
      text: "Un clone reprend ton grain, ton accent, ta façon de poser les fins de phrase. Il ne sait pas ce que tu voulais dire. L'intention vient du texte, de la ponctuation et des réglages, et sur une phrase émue, une hésitation ou un rire, il reste en dessous de toi. Je l'utilise pour de l'explication posée. Pour une phrase qui doit toucher, je reprends le micro.",
    },
    {
      type: "p",
      text: "Autre limite, moins connue : le clone copie aussi ta pièce. La documentation prévient que le modèle Eleven v4 restitue plus fidèlement l'enregistrement source, bruit de fond compris. Un échantillon pris dans une cuisine qui résonne donne un clone qui résonne, sur chaque phrase.",
    },
    {
      type: "h2",
      id: "usages",
      text: "Cinq usages où cloner sa voix vaut le coup",
    },
    {
      type: "p",
      text: "Je trie avec ce tableau, rempli ici pour le cours de notre céramiste. La dernière colonne dit s'il faut prévenir le public, d'après les règles de YouTube et mon propre usage.",
    },
    {
      type: "table",
      caption: "Usages d'un clone de sa propre voix, appliqués au cours de céramique en ligne (exemple construit)",
      headers: ["Usage", "Exemple dans le cours", "Ce que ça évite", "Prévenir le public ?"],
      rows: [
        ["Corriger une phrase", "Une température de cuisson mal prononcée dans le module 4", "Réenregistrer tout le module", "Non, c'est ta voix et ton texte"],
        ["Mettre à jour", "Le prix du kit d'argile change", "Rouvrir le projet son de 2025", "Non"],
        ["Doubler dans une autre langue", "Version anglaise du cours pour des élèves à l'étranger", "Un comédien par langue", "Une ligne en description, par honnêteté"],
        ["Lire quand ta voix lâche", "Trois modules à boucler pendant une angine", "Un retard de livraison", "Non, si tu as écrit et relu le texte"],
        ["Prêter ta voix contre rémunération", "Publier le clone dans une bibliothèque de voix", "Sans objet, c'est un revenu d'appoint", "C'est à ceux qui utilisent ta voix de le faire"],
      ],
    },
    {
      type: "p",
      text: "Pour le doublage, YouTube est plus souple qu'on ne le croit. Dans son aide sur les contenus modifiés, YouTube range le « clonage de sa propre voix pour créer une voix off ou du doublage » parmi les modifications mineures que tu n'as pas à signaler. La plateforme demande en revanche de signaler un contenu réaliste qui fait dire à une personne réelle quelque chose qu'elle n'a pas dit.",
    },
    {
      type: "screenshot",
      src: `${IMG}-youtube.webp`,
      alt: "Page d'aide YouTube en français, section Exemples de contenus que les créateurs et créatrices ne doivent pas signaler, avec la liste des modifications mineures dont la ligne Clonage de sa propre voix pour créer une voix off ou du doublage",
      caption:
        "Aide YouTube sur les contenus modifiés ou synthétiques, consultée le 20 décembre 2026 : le clonage de ta propre voix figure dans les modifications mineures.",
      source: YOUTUBE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Mon avis : pour une version doublée, je l'écris quand même dans la description. Un élève qui t'entend parler un anglais impeccable croira que tu le parles, et il t'écrira en anglais. Pour la mécanique complète d'une chaîne en plusieurs langues, va voir [comment traduire ta chaîne YouTube avec l'IA](/blog/traduire-chaine-youtube-ia).",
    },
    {
      type: "p",
      text: "Le dernier usage existe vraiment chez ElevenLabs. Tu peux publier un clone professionnel de ta voix dans la Voice Library et toucher une rémunération quand d'autres comptes s'en servent. Les conditions (mises à jour le 6 mars 2026) imposent que la voix soit la tienne, excluent toute rémunération sur l'usage par des comptes gratuits et ne promettent aucun montant. Les clones instantanés ne peuvent pas être partagés.",
    },
    {
      type: "p",
      text: "Là où je ne clone pas : un témoignage, une excuse publique, une annonce difficile, une interview. Tout ce qui tire sa valeur du fait que tu l'as dit toi-même, à ce moment-là. Le public pardonne un souffle ou une hésitation, et la vraie prise passe mieux.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Cloner ta voix proprement en 6 étapes",
    },
    {
      type: "ol",
      items: [
        "**Enregistre dans une pièce sans écho.** Une penderie pleine de manteaux absorbe mieux qu'un salon vide. Un seul locuteur, pas de musique, un filtre anti-pop, la même distance au micro du début à la fin. ElevenLabs recommande un export MP3 à 192 kbps pour le clone professionnel.",
        "**Lis dans le registre où le clone travaillera.** Si ton cours est posé et pédagogique, enregistre des explications posées, pas un texte de pub. Le clone reproduit le ton des échantillons. Notre céramiste lit des extraits de ses propres modules, à son rythme habituel.",
        "**Choisis le bon type de clone.** Deux minutes suffisent pour un clone instantané qui servira à des corrections ponctuelles. Pour lire des modules entiers ou doubler, vise le clone professionnel, avec au moins une heure d'audio.",
        "**Passe la vérification seule, au calme.** Lis chaque ligne une seule fois puis arrête l'enregistrement : la documentation prévient que relire une ligne peut faire échouer la vérification. En cas d'échec complet, il faut attendre 24 heures ou contacter le support.",
        "**Fais un test à l'aveugle.** Enregistre trois phrases toi-même, génère les trois mêmes avec le clone, mélange les six fichiers et fais-les écouter à deux personnes qui te connaissent. Note celles qu'elles repèrent : ce sont les tournures sur lesquelles tu ne laisseras jamais le clone seul.",
        "**Écris les règles d'usage du clone.** Une note d'une demi-page suffit : ce que le clone a le droit de lire (corrections, mises à jour, doublages relus), ce qu'il ne lira jamais (avis, promesse commerciale, réponse à une personne), qui a accès au compte. Active la double authentification.",
      ],
    },
    {
      type: "p",
      text: "Côté prise de son, les réglages de niveau et la sonie de diffusion sont détaillés dans [le guide de la voix off IA](/blog/voix-off-ia-guide). Et si tu fabriques un cours, la façon de le découper en vidéos courtes est dans l'article sur [produire ta vidéo de formation avec l'IA](/blog/videos-formation-en-ligne-ia).",
    },
    {
      type: "p",
      text: "> Pro Tip : garde le fichier d'origine de chaque phrase corrigée par le clone, avec la date et le texte exact. Le jour où tu réenregistres le cours pour de bon, tu sauras où sont les raccords. Et si un élève conteste ce qu'il a entendu, tu retrouves en une minute ce qui a été généré.",
    },
    {
      type: "h2",
      id: "voix-des-autres",
      text: "La voix des autres : ce que disent la loi et les outils",
    },
    {
      type: "p",
      text: "Pour la CNIL, ta voix est une donnée personnelle au même titre que ton visage ou ton nom. Sa page sur les hypertrucages, publiée le 3 février 2026, rappelle qu'un enregistrement vocal publié en ligne peut être détourné sans l'accord de la personne, et qu'un montage réalisé sans consentement est puni d'un an d'emprisonnement et de 15 000 € d'amende (article 226-8 du code pénal), davantage s'il est diffusé en ligne ou à caractère sexuel.",
    },
    {
      type: "screenshot",
      src: `${IMG}-cnil.webp`,
      alt: "Page de la CNIL sur les hypertrucages, section Atteinte à la vie privée et usurpation d'identité, qui mentionne qu'un enregistrement vocal publié en ligne peut être détourné et que le montage sans consentement est puni d'un an d'emprisonnement et de 15 000 euros d'amende",
      caption:
        "La page de la CNIL sur les hypertrucages (3 février 2026), consultée le 20 décembre 2026 : la voix fait partie de ce qui peut être détourné, et l'article 226-8 du code pénal s'applique.",
      source: CNIL,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Depuis la loi SREN du 21 mai 2024, l'article 226-8 vise explicitement les contenus visuels ou sonores générés par traitement algorithmique qui reproduisent l'image ou la parole d'une personne sans son consentement, comme le résume le cabinet [Hogan Lovells](https://www.hoganlovells.com/en/publications/france-prohibits-non-consensual-deep-fakes). Une voix clonée qui fait dire à quelqu'un ce qu'il n'a jamais dit entre donc dans le texte.",
    },
    {
      type: "p",
      text: "Les outils vont dans le même sens. La politique d'usage d'ElevenLabs, mise à jour le 9 octobre 2026, interdit de cloner la voix d'une personne vivante sans son consentement explicite et éclairé, et celle d'une personne décédée d'une façon qui nuit ou viole des droits post mortem. Elle interdit aussi d'enregistrer la voix d'un mineur pour entraîner un modèle.",
    },
    {
      type: "screenshot",
      src: `${IMG}-use-policy.webp`,
      alt: "Politique d'usage d'ElevenLabs, section 3 Deception, Manipulation and Impersonation dépliée, avec l'interdiction de cloner la voix d'une personne vivante sans son consentement explicite et éclairé ou d'une personne décédée en violation des droits post mortem",
      caption:
        "La politique d'usage d'ElevenLabs (version du 9 octobre 2026), consultée le 20 décembre 2026 : le consentement explicite est la condition pour cloner une autre voix.",
      source: USE_POLICY,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si tu travailles avec un comédien ou la voix d'un client, le consentement ne suffit pas à l'oral. Il faut un écrit qui dit quelle voix, pour quels projets, pour combien de temps, contre quelle rémunération, et ce qui arrive au clone à la fin. Les clauses à prévoir sont dans [l'article sur le contrat de vidéo IA](/blog/contrat-video-ia-client). Enfin, l'[article 50 du règlement européen sur l'IA](https://artificialintelligenceact.eu/article/50/), applicable depuis le 2 août 2026, impose de signaler un hypertrucage audio réaliste à celui qui le diffuse.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Quatre erreurs avec une voix clonée",
    },
    {
      type: "h3",
      id: "erreur-echantillon-sale",
      text: "Entraîner le clone sur un enregistrement de webinaire",
    },
    {
      type: "p",
      text: "Symptôme : tu récupères trois heures de visios pour aller vite. Le clone ressort avec la compression de l'appel, l'écho du bureau et parfois un bout de la voix d'un participant. Tu l'entends sur chaque correction, collée au milieu d'un module propre.",
    },
    {
      type: "p",
      text: "Fix concret : enregistre exprès, dans la pièce et avec le micro de tes vraies voix off. Une heure de lecture propre vaut mieux que trois heures récupérées.",
    },
    {
      type: "h3",
      id: "erreur-texte-non-relu",
      text: "Laisser le clone dire ce que tu n'as pas relu",
    },
    {
      type: "p",
      text: "Symptôme : un assistant écrit le texte, le clone le lit, la vidéo part. Ta voix vient de recommander un produit, de promettre un délai ou de donner un chiffre que tu n'as jamais validé. Pour le spectateur, c'est toi qui l'as dit.",
    },
    {
      type: "p",
      text: "Fix concret : aucune phrase ne passe par le clone sans que tu l'aies lue en entier. Pour les avis et les recommandations, reprends le micro, même pour dix secondes.",
    },
    {
      type: "h3",
      id: "erreur-doublage-non-ecoute",
      text: "Publier un doublage que personne n'a écouté",
    },
    {
      type: "p",
      text: "Symptôme : la version espagnole du cours sort avec ta voix, et tu ne parles pas espagnol. Une erreur de traduction sur une température de four ou une consigne de sécurité passe inaperçue jusqu'au premier commentaire.",
    },
    {
      type: "p",
      text: "Fix concret : fais écouter chaque doublage par une personne dont c'est la langue, au moins sur les passages techniques. Et ajoute une ligne en description qui précise que la version est doublée avec ta voix clonée.",
    },
    {
      type: "h3",
      id: "erreur-voix-exposee",
      text: "Oublier que ta voix publique peut être clonée par d'autres",
    },
    {
      type: "p",
      text: "Symptôme : tes vidéos contiennent des heures de ta voix, propre et bien enregistrée. La CNIL rappelle qu'un enregistrement vocal publié en ligne peut servir à fabriquer un hypertrucage sans ton accord, par exemple un faux message vocal qui demande un virement à un proche ou à ton comptable.",
    },
    {
      type: "p",
      text: "Fix concret : convenez d'un mot de passe oral avec ta famille et tes associés, et d'une règle simple : toute demande d'argent par message vocal se vérifie en rappelant sur le numéro habituel. Si ta voix est détournée, signale-le à la plateforme, garde les preuves, porte plainte et saisis la CNIL si tes données sont utilisées.",
    },
    {
      type: "h2",
      id: "cette-semaine",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Prends ta dernière vidéo et repère la phrase que tu aurais aimé corriger. Enregistre deux minutes de lecture propre dans la pièce la plus sourde de chez toi, crée un clone instantané, génère la phrase corrigée et fais le test à l'aveugle avec quelqu'un de ton entourage. Si personne ne repère le raccord, tu sais à quoi ton clone va servir. Sinon, tu sais qu'il te faut une vraie heure d'enregistrement avant d'aller plus loin.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Ta voix, ton texte, tes vidéos",
      text: "Dans ma formation IA gratuite, on travaille la voix off, le montage et la fabrication de vidéos avec l'IA, en gardant la main sur ce qui est dit. Le clone est un outil de plus, et tu verras où il a sa place dans un vrai workflow.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 20 décembre 2026 la documentation ElevenLabs sur le clonage instantané et professionnel, les conditions de la Voice Library (6 mars 2026), la politique d'usage d'ElevenLabs (9 octobre 2026), l'aide YouTube sur les contenus modifiés ou synthétiques, la page de la CNIL sur les hypertrucages (3 février 2026) et l'article 50 du règlement européen sur l'IA. Les captures ont été prises le même jour, sans accepter de cookies.",
        "Le texte de l'article 226-8 du code pénal n'a pas pu être consulté directement sur Légifrance (accès bloqué aux outils automatisés) : les peines citées viennent de la page de la CNIL, l'extension aux contenus générés vient de la synthèse de Hogan Lovells sur la loi SREN. La céramiste nantaise et son cours sont un exemple construit, aucun clone n'a été créé pour cet article.",
      ],
      teste: [
        "Lecture des pages citées et vérification des dates",
        "Application de la méthode à un exemple construit",
      ],
      nonTeste: [
        "Création d'un clone de voix et test à l'aveugle",
        "Publication d'une voix dans la Voice Library",
      ],
      sources: [
        { label: "ElevenLabs, Professional Voice Cloning (documentation)", href: PVC },
        { label: "ElevenLabs, Instant Voice Cloning (documentation)", href: IVC },
        { label: "ElevenLabs, Voice Library Addendum (06/03/2026)", href: VLA },
        { label: "ElevenLabs, Prohibited Use Policy (09/10/2026)", href: USE_POLICY },
        { label: "Aide YouTube, signaler l'utilisation de contenus modifiés ou synthétiques", href: YOUTUBE },
        { label: "CNIL, Hypertrucage (deepfake) : comment se protéger et signaler les contenus illicites ? (03/02/2026)", href: CNIL },
        { label: "Hogan Lovells, France prohibits non-consensual deep fakes (loi SREN)", href: SREN },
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
// <!-- PUBLICATION DATE: 2026-12-20 -->
