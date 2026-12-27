import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-27";
const IMG = "/images/articles/adobe-firefly-video-guide";
const PAGE_VIDEO = "https://www.adobe.com/fr/products/firefly/features/ai-video-generator.html";
const PLANS = "https://www.adobe.com/fr/products/firefly/plans.html";
const OFFRE = "https://helpx.adobe.com/firefly/web/get-started/learn-the-basics/current-firefly-promotions.html";
const AIDE_MODELE = "https://helpx.adobe.com/fr/firefly/web/firefly-video-editor/generate-videos/generate-video-using-firefly-models.html";
const AIDE_PROMPT = "https://helpx.adobe.com/firefly/web/work-with-audio-and-video/work-with-video/generate-videos-using-text-prompts.html";
const MAX_2026 = "https://news.adobe.com/news/2026/11/adobe-firefly-expands";

const FAQ = [
  {
    question: "Qu'est-ce que Firefly Video ?",
    answer:
      "Le nom recouvre deux choses dans Adobe Firefly. Le modèle Firefly Video, conçu par Adobe et entraîné sur du contenu sous licence (dont Adobe Stock) et du domaine public. Et l'espace vidéo de Firefly, qui donne aussi accès à des modèles partenaires comme Google Veo, Kling, Runway, Luma Ray ou Seedance, plus un éditeur de montage en bêta.",
  },
  {
    question: "Combien coûte Adobe Firefly pour faire de la vidéo ?",
    answer:
      "Relevé le 27 décembre 2026 sur la page française d'Adobe : Firefly Standard à 11,08 € TTC par mois (2 000 crédits), Pro à 22,18 € (4 000), Pro Plus à 55,45 € (10 000) et Premium à 221,83 € (50 000 crédits et modèle Firefly Video illimité). Adobe compte jusqu'à 20 vidéos de 5 secondes pour 2 000 crédits.",
  },
  {
    question: "Firefly Video est-il gratuit ?",
    answer:
      "Il existe une formule Firefly gratuite avec des crédits quotidiens limités pour tester images, vidéos et sons. Pour produire plus que quelques essais, il faut une formule payante. Les générations illimitées de l'offre spéciale ne concernent que certains modèles, certaines formules et la première année d'abonnement.",
  },
  {
    question: "Quelle durée et quelle résolution pour une vidéo Firefly ?",
    answer:
      "Avec le modèle Firefly Video, l'aide d'Adobe donne 5 secondes et 24 images par seconde par défaut, en 540p, 720p ou 1080p. Les modèles partenaires ont leurs propres limites : Veo 4, 6 ou 8 secondes, Runway 5, 8 ou 10 secondes, Kling jusqu'à 30 secondes. L'agrandissement jusqu'en 4K demande une formule payante.",
  },
  {
    question: "Peut-on utiliser une vidéo Firefly dans une pub client ?",
    answer:
      "Oui pour le modèle Firefly Video : Adobe le présente comme utilisable à des fins commerciales. Pour Veo, Kling, Runway ou les autres modèles partenaires, Adobe écrit noir sur blanc qu'il t'appartient de vérifier que le contenu convient à ton projet. Note le modèle utilisé pour chaque plan livré.",
  },
  {
    question: "Faut-il choisir Firefly plutôt que Veo ou Kling en direct ?",
    answer:
      "Firefly vaut le coup si tu vis déjà dans Premiere et Photoshop, si un client exige une provenance propre, ou si tu veux comparer plusieurs modèles avec un seul abonnement. Si tu n'utilises qu'un modèle partenaire, passer directement par son éditeur reste souvent plus simple et te donne ses réglages complets.",
  },
];

export const adobeFireflyVideoGuide: Article = {
  title: "Adobe Firefly Video : ce qu'il vaut pour un créateur",
  slug: "adobe-firefly-video-guide",
  description:
    "Firefly Video en décembre 2026 : le modèle d'Adobe, les modèles partenaires, les vrais prix en France et ce que couvre l'usage commercial. Mon avis net.",
  excerpt:
    "Firefly Video, c'est un modèle maison prudent et un hub qui donne accès à Veo, Kling ou Runway. Les deux ne jouent pas avec les mêmes règles. Prix et conditions relevés le 27 décembre 2026.",
  category: "ia-video",
  tags: ["Adobe Firefly", "Firefly Video", "génération vidéo", "usage commercial", "Adobe"],
  date: "2026-12-27",
  updatedAt: "2026-12-27",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/adobe-firefly-video-guide.webp",
  imageAlt:
    "Dans une serre de rosiers près d'Angers un après-midi d'hiver, un horticulteur à casquette regarde sur une tablette le plan d'une rose qui s'ouvre, pendant qu'une jeune productrice en pull moutarde lui montre l'écran, une liste de plans à la main et une petite caméra sur slider posée sur une caisse",
  keywords: [
    "firefly video",
    "adobe firefly vidéo",
    "adobe firefly prix",
    "firefly video usage commercial",
    "générateur vidéo ia adobe",
  ],
  relatedSlugs: [
    "veo-3-generer-videos-ia",
    "firefly-modeles-partenaires-usage-commercial",
    "video-ia-guide-complet",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Un abonnement Firefly Video te donne accès à une demi-douzaine de générateurs vidéo, et ils ne jouent pas tous avec les mêmes règles.** Le modèle maison d'Adobe fait des plans de 5 secondes, prudents, avec une provenance propre. Dans le même menu déroulant, tu trouves Veo, Kling, Runway ou Luma, qui vont plus loin en durée ou en résolution, et pour lesquels Adobe te laisse vérifier toi-même l'usage commercial.",
    },
    {
      type: "p",
      text: "Dans ce guide, tu trouveras ce que fait le modèle Firefly Video, ce que l'abonnement débloque vraiment, les prix relevés le 27 décembre 2026 sur la page française d'Adobe, et une façon simple de décider quel modèle utiliser pour quel plan. Fil rouge : un horticulteur angevin qui veut trois plans pour sa campagne de printemps. C'est un exemple que j'ai construit pour l'article, je n'ai rien généré pour lui.",
    },
    {
      type: "p",
      text: "Ce que j'en pense, avant les détails : Firefly Video est le bon choix si tu travailles pour des marques qui posent des questions sur les droits, ou si tu vis déjà dans Premiere. Pour un créateur solo qui veut juste le plus beau plan possible, l'abonnement se justifie surtout par l'accès groupé aux modèles partenaires.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Firefly Video, un modèle et un hub",
    },
    {
      type: "h3",
      id: "modele-adobe",
      text: "Le modèle Firefly Video d'Adobe",
    },
    {
      type: "p",
      text: "Le modèle d'Adobe est entraîné, selon [la page officielle du générateur vidéo](" + PAGE_VIDEO + "), sur du contenu sous licence, notamment issu d'Adobe Stock, et sur des contenus tombés dans le domaine public. Adobe précise ne pas utiliser le contenu de ses utilisateurs. Quand un client demande d'où viennent les images, tu as une réponse écrite à lui montrer.",
    },
    {
      type: "p",
      text: "Côté réglages, l'aide d'Adobe mise à jour le 9 novembre 2026 décrit un clip de **5 secondes à 24 images par seconde** par défaut, en 540p, 720p ou 1080p. Tu peux charger une première et une dernière image clé, imposer une vidéo comme référence de composition, copier le mouvement de caméra d'une vidéo de référence, choisir l'échelle du plan, l'angle et le mouvement, appliquer un style prédéfini et fixer une graine pour retrouver un résultat proche.",
    },
    {
      type: "screenshot",
      src: `${IMG}-reglages.webp`,
      alt: "Page d'aide Adobe en français montrant le panneau Réglages généraux avec le modèle Firefly Video sélectionné et le choix de résolution 540p, 720p ou 1080p, suivie d'une annotation indiquant 24 images par seconde et 5 secondes par défaut",
      caption:
        "L'aide Adobe sur le modèle Firefly Video : trois résolutions, 24 images par seconde et 5 secondes par défaut.",
      source: AIDE_MODELE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Dès que tu ajoutes une première ou une dernière image, Firefly désactive la référence de composition, la référence de mouvement, l'échelle du plan, l'angle de caméra et le style. Il faut donc choisir entre piloter par l'image et piloter par les réglages de caméra.",
    },
    {
      type: "h3",
      id: "modeles-partenaires",
      text: "Les modèles partenaires dans le même menu",
    },
    {
      type: "p",
      text: "Le même espace donne accès à des modèles d'autres éditeurs. La page française d'Adobe met en avant quatre familles avec leurs limites, et le communiqué du MAX du 10 novembre 2026 cite aussi Dreamina Seedance 2.5 et Kling 4.0 parmi les ajouts récents.",
    },
    {
      type: "table",
      caption: "Modèles vidéo mis en avant par Adobe dans Firefly (page française du générateur vidéo, relevé du 27/12/2026)",
      headers: ["Modèle", "Points forts selon Adobe", "Résolution max", "Durée"],
      rows: [
        ["Firefly Video (Adobe)", "Usage commercial, réglages de caméra", "1080p", "5 s par défaut"],
        ["Google Veo", "Mouvements cinématographiques, audio", "1080p", "4, 6 ou 8 s"],
        ["Luma AI Ray", "Mouvements photoréalistes", "4K", "5 ou 10 s"],
        ["Kling AI", "Scènes multiplans, plusieurs images clés, audio", "1080p", "Jusqu'à 30 s"],
        ["Runway", "Contrôle du mouvement, rapports L/H variés", "1K", "5, 8 ou 10 s"],
      ],
      source: [{ label: "Adobe, générateur de vidéos par IA", href: PAGE_VIDEO }],
      verifieLe: CAPTURE,
    },
    {
      type: "screenshot",
      src: `${IMG}-modeles-partenaires.webp`,
      alt: "Section de la page Adobe Firefly intitulée Accédez à plusieurs modèles de vidéo IA au même endroit, avec les fiches Google Veo (jusqu'à 1080p, 4, 6 ou 8 secondes) et Luma AI Ray (jusqu'à 4K, 5 ou 10 secondes)",
      caption:
        "Adobe présente Firefly comme un espace unique où le modèle maison côtoie Veo, Luma, Kling et Runway.",
      source: PAGE_VIDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Autour de la génération, il y a l'éditeur de montage (encore en bêta d'après l'aide Adobe), l'agrandissement jusqu'en 4K sur formule payante, l'audio généré avec certains modèles partenaires, la voix off, la musique et les effets sonores. D'après le communiqué du 10 novembre 2026, l'éditeur vidéo sait désormais monter une histoire en scènes et en plans, ajouter des sous-titres et générer transitions et plans de coupe.",
    },
    {
      type: "screenshot",
      src: `${IMG}-max-2026.webp`,
      alt: "Communiqué de presse Adobe du MAX 2026, section Create Any Project in One Place, avec le paragraphe Firefly Video sur la timeline simplifiée, les sous-titres et les plans de coupe, et la liste des modèles ajoutés dont Dreamina Seedance 2.5 et Kling 4.0",
      caption:
        "Le communiqué du MAX 2026 détaille les nouveautés de l'éditeur Firefly Video et les modèles ajoutés.",
      source: MAX_2026,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "prix-firefly-video",
      text: "Ce que coûte Firefly pour la vidéo en France",
    },
    {
      type: "p",
      text: "Adobe vend Firefly en crédits mensuels, non reportables d'un mois sur l'autre. Les prix ci-dessous sont ceux de [la page des formules Firefly](" + PLANS + ") au 27 décembre 2026, TTC.",
    },
    {
      type: "comparison",
      caption: "Formules Adobe Firefly pour particuliers et indépendants",
      headers: ["Formule", "Prix TTC / mois", "Crédits / mois", "Vidéos de 5 s selon Adobe"],
      rows: [
        ["Gratuit", "0 €", "Quotidiens, limités", "Limitées"],
        ["Standard", "11,08 €", "2 000", "Jusqu'à 20"],
        ["Pro", "22,18 €", "4 000", "Jusqu'à 40"],
        ["Pro Plus", "55,45 €", "10 000", "Jusqu'à 100"],
        ["Premium", "221,83 €", "50 000", "Modèle Firefly Video illimité"],
      ],
      source: [{ label: "Adobe, formules Firefly", href: PLANS }],
      verifieLe: CAPTURE,
      note: "Le calcul d'Adobe revient à environ 100 crédits par vidéo de 5 secondes, sans préciser le modèle utilisé.",
    },
    {
      type: "screenshot",
      src: `${IMG}-tarifs.webp`,
      alt: "Page française des formules Adobe Firefly avec quatre cartes : Firefly gratuit, Firefly Standard à 11,08 euros par mois, Firefly Pro à 22,18 euros et Firefly Pro Plus à 55,45 euros TTC, avec le nombre de crédits et de vidéos de cinq secondes",
      caption:
        "Les formules Firefly en France. Premium (221,83 €) n'apparaît que dans la FAQ de la même page.",
      source: PLANS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le piège est dans l'offre « générations illimitées ». Elle dure **la première année d'abonnement** seulement, couvre une liste de modèles qui change selon la formule, et Adobe se réserve le droit de la modifier. Dans le tableau mis à jour le 21 décembre 2026, le modèle Firefly Video illimité n'est pas inclus dans Pro : il faut Pro Plus ou Premium. Veo 3.1 Fast et Kling 3.0 Standard ne sont illimités qu'en Premium. La formule Standard n'apparaît pas du tout dans cette offre.",
    },
    {
      type: "screenshot",
      src: `${IMG}-offre-illimitee.webp`,
      alt: "Tableau d'aide Adobe des générations illimitées au 8 décembre 2026 pour les modèles vidéo : Firefly Video Model coché pour Pro Plus et Premium mais pas Pro, Google Veo 3.1 Fast et Kling 3.0 Standard cochés seulement pour Premium, Kling 2.5 Turbo et Runway Gen 4.5 pour Pro Plus et Premium",
      caption:
        "Qui a droit à quoi en illimité côté vidéo : Firefly Pro n'a aucune case cochée.",
      source: OFFRE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Mon calcul pour l'horticulteur : trois plans finaux, disons quatre essais par plan, soit douze clips de 5 secondes. Avec l'équivalence d'Adobe, la série tient dans les 2 000 crédits de Standard. Si tu produis ce genre de série chaque semaine, Pro Plus et son illimité de première année deviennent rentables, à condition de rester sur les modèles cochés.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Comment produire un plan avec Firefly Video, étape par étape",
    },
    {
      type: "p",
      text: "Je choisis le modèle plan par plan, selon l'endroit où le plan sera diffusé. Voici la répartition que je propose pour la campagne de printemps de l'horticulteur.",
    },
    {
      type: "table",
      caption: "Quel modèle pour quel plan (exemple construit : campagne d'une roseraie angevine)",
      headers: ["Plan", "Usage", "Modèle conseillé", "Pourquoi"],
      rows: [
        ["Rose qui s'ouvre en gros plan", "Pub diffusée, logo du client", "Firefly Video", "Provenance défendable devant le client"],
        ["Travelling dans la serre au lever du jour", "Plan d'ambiance de 8 s", "Veo, après vérification des conditions", "Mouvement plus ample, audio possible"],
        ["Trois rosiers en une séquence", "Réseaux sociaux", "Kling", "Multiplans et durée longue"],
      ],
    },
    {
      type: "ol",
      items: [
        "Écris la liste de plans avant d'ouvrir Firefly. Pour chaque plan : durée, cadrage, mouvement, diffusion prévue. La colonne diffusion décide du modèle.",
        "Prépare une image de départ si le produit doit être exact (une vraie photo de la rose du client, par exemple). Dans le modèle Adobe, elle désactive les réglages de caméra : décide avant.",
        "Lance en 540p pour valider le mouvement, avec une graine notée. Tu ne paies pas la haute résolution pour découvrir qu'un pétale se déforme.",
        "Repasse en 1080p avec la même graine et le même prompt une fois le mouvement validé, comme le recommande l'aide Adobe pour un rendu final en haute résolution.",
        "Note le modèle de chaque clip dans ta liste de plans. C'est ce qui te permettra de répondre au client sur les droits.",
        "Monte dans Premiere ou dans l'éditeur Firefly, puis agrandis seulement le montage final si la diffusion l'exige.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : pour un plan plus long que 5 secondes avec le modèle Adobe, l'aide officielle conseille d'enchaîner les générations en prenant la dernière image d'un clip comme première image du suivant. Garde la même graine et le même style d'un maillon à l'autre, sinon la lumière saute au raccord.",
    },
    {
      type: "p",
      text: "Si tu pars d'une image fixe, [la méthode image vers vidéo](/blog/image-to-video-ia-methode) s'applique telle quelle à Firefly. Pour les mouvements, [les quatre façons de diriger la caméra](/blog/camera-control-video-ia) t'évitent les prompts vagues. Et pour écrire le prompt lui-même, [l'aide Adobe sur la génération à partir de texte](" + AIDE_PROMPT + ") liste tous les réglages disponibles selon le modèle.",
    },
    {
      type: "h2",
      id: "usage-commercial",
      text: "Usage commercial : ce qu'Adobe couvre et ce qu'il ne couvre pas",
    },
    {
      type: "p",
      text: "Sur sa page française, Adobe répond « Absolument » à la question de l'usage commercial, pour son propre modèle. La même réponse ajoute que l'éligibilité dépend du modèle employé et que les modèles partenaires peuvent avoir d'autres conditions. La FAQ des formules va plus loin : il t'appartient de vérifier que le contenu généré par un modèle partenaire convient à ton projet. L'indemnisation en propriété intellectuelle est réservée à certains clients entreprise.",
    },
    {
      type: "screenshot",
      src: `${IMG}-usage-commercial.webp`,
      alt: "FAQ de la page Adobe Firefly en français, question sur l'usage commercial des vidéos générées, avec la réponse sur l'entraînement du modèle Adobe Video et la remarque sur les conditions différentes des modèles partenaires",
      caption:
        "La réponse d'Adobe sur l'usage commercial : claire pour son modèle, renvoyée aux conditions de chaque partenaire pour les autres.",
      source: PAGE_VIDEO,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Un même abonnement Firefly peut produire un plan défendable et un plan que tu dois vérifier toi-même, sans que l'interface ne les distingue après coup. J'avais détaillé ce point lors de l'annonce dans [l'article sur Firefly et ses modèles partenaires](/blog/firefly-modeles-partenaires-usage-commercial). Adobe joint aussi automatiquement des Content Credentials à ses générations : pense à [déclarer le contenu IA selon les règles de chaque plateforme](/blog/declarer-contenu-ia-plateformes) avant que le badge ne s'affiche à ta place.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui coûtent cher sur Firefly Video",
    },
    {
      type: "h3",
      id: "erreur-pro-illimite",
      text: "Prendre Pro en pensant avoir la vidéo illimitée",
    },
    {
      type: "p",
      text: "Symptôme : tes crédits fondent dès la première semaine alors que tu pensais générer sans compter. Le tableau de l'offre ne coche aucun modèle vidéo pour Firefly Pro.",
    },
    {
      type: "p",
      text: "Fix concret : ouvre [le tableau des générations illimitées](" + OFFRE + ") avant de t'abonner et vérifie la ligne exacte du modèle que tu comptes utiliser, avec sa résolution.",
    },
    {
      type: "h3",
      id: "erreur-partenaire-client",
      text: "Livrer un plan Kling ou Veo comme s'il venait d'Adobe",
    },
    {
      type: "p",
      text: "Symptôme : ton client a choisi Firefly pour sa provenance propre, et tu lui livres un plan généré par un modèle partenaire sans le dire.",
    },
    {
      type: "p",
      text: "Fix concret : une colonne « modèle » dans ta liste de plans, reprise dans le bon de livraison. Si le client exige une provenance Adobe, tu restes sur Firefly Video pour tous les plans diffusés.",
    },
    {
      type: "h3",
      id: "erreur-image-cle",
      text: "Ajouter une image clé puis chercher les réglages de caméra",
    },
    {
      type: "p",
      text: "Symptôme : l'échelle du plan, l'angle et le style sont grisés, et tu crois à un bug.",
    },
    {
      type: "p",
      text: "Fix concret : c'est le comportement documenté. Soit tu pilotes par l'image de départ et tu décris le mouvement dans le prompt, soit tu retires l'image et tu utilises les réglages de caméra.",
    },
    {
      type: "h3",
      id: "erreur-annee-deux",
      text: "Oublier la fin de la première année",
    },
    {
      type: "p",
      text: "Symptôme : au treizième mois, ton budget de production double alors que rien n'a changé dans ta façon de travailler.",
    },
    {
      type: "p",
      text: "Fix concret : calcule dès le départ ton volume mensuel en crédits, comme si l'illimité n'existait pas. Si ce volume dépasse ta formule, prévois le changement de formule ou un modèle moins gourmand avant l'échéance.",
    },
    {
      type: "verdict",
      title: "Mon verdict sur Firefly Video",
      pourQui:
        "Les vidéastes qui travaillent pour des marques attentives aux droits, et ceux qui montent déjà dans Premiere ou Photoshop.",
      forts: [
        "Un modèle maison entraîné sur du contenu sous licence et du domaine public, avec des réglages de caméra précis",
        "Veo, Kling, Runway et Luma accessibles avec un seul abonnement",
      ],
      faibles: [
        "Clips de **5 secondes** par défaut sur le modèle Adobe",
        "Aucun modèle vidéo illimité dans la formule Pro",
        "Conditions commerciales à vérifier modèle par modèle pour les partenaires",
      ],
      verdict:
        "Prends Firefly pour la provenance et le confort Adobe. Si tu cherches seulement le plus beau mouvement, va directement chez le modèle qui le fait.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Mon conseil avant de t'abonner",
    },
    {
      type: "p",
      text: "Firefly Video mérite sa place dans ta boîte à outils si au moins un de tes clients pose la question des droits. Dans ce cas, garde le modèle Adobe pour tout ce qui sera diffusé, et sers-toi des partenaires pour explorer, faire des maquettes ou des contenus internes. Si personne ne te pose jamais la question, compare d'abord avec [notre guide Veo 3](/blog/veo-3-generer-videos-ia) ou [le comparatif Kling et Runway](/blog/kling-vs-runway-comparatif).",
    },
    {
      type: "p",
      text: "Ton prochain pas : crée un compte gratuit, génère un seul plan de 5 secondes en 540p avec le modèle Firefly Video à partir d'une liste de plans écrite à l'avance, et regarde combien de crédits il t'a coûté. Pour situer Firefly parmi les autres outils, [le guide complet de la vidéo IA](/blog/video-ia-guide-complet) donne la vue d'ensemble.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à choisir le bon modèle pour chaque plan",
      text: "Dans ma formation IA gratuite, on travaille la liste de plans, le choix du modèle selon la diffusion et la cohérence d'une séquence, sur les outils du moment.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 27 décembre 2026 la page française du générateur vidéo Adobe Firefly (FAQ dépliée), la page française des formules Firefly (FAQ dépliée), l'aide Adobe sur le modèle Firefly Video (mise à jour le 9 novembre 2026), l'aide sur la génération de vidéos par prompt (17 décembre 2026), le tableau des générations illimitées (mis à jour le 21 décembre 2026) et le communiqué Adobe du MAX du 10 novembre 2026. Les captures ont été prises le même jour, bandeau cookies refusé et éléments fixes masqués.",
        "Les prix sont TTC, pour la France, formules particuliers et indépendants. Le coût d'environ 100 crédits par vidéo de 5 secondes est déduit de l'équivalence affichée par Adobe (2 000 crédits pour 20 vidéos), pas d'une grille officielle par modèle. La roseraie angevine est un exemple construit.",
      ],
      teste: [
        "Lecture des pages officielles d'Adobe et relevé des prix et réglages affichés",
        "Calcul du budget en crédits d'une série de douze clips",
      ],
      nonTeste: [
        "Génération de vidéos dans Firefly pour cet article",
        "Comparaison visuelle entre le modèle Adobe et les modèles partenaires",
        "Conditions d'utilisation détaillées de chaque modèle partenaire",
      ],
      sources: [
        { label: "Adobe, générateur de vidéos par IA (page française)", href: PAGE_VIDEO },
        { label: "Adobe, formules Firefly (page française)", href: PLANS },
        { label: "Aide Adobe, modèle Firefly Video (09/11/2026)", href: AIDE_MODELE },
        { label: "Aide Adobe, générer des vidéos par prompt (17/12/2026)", href: AIDE_PROMPT },
        { label: "Aide Adobe, offre de générations illimitées (21/12/2026)", href: OFFRE },
        { label: "Adobe, communiqué MAX 2026 (10/11/2026)", href: MAX_2026 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-27 -->
