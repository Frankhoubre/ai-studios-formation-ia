import type { Article } from "@/lib/types/article";

const CAPTURE = "2027-01-01";
const IMG = "/images/articles/b-roll-ia";
const YT = "https://support.google.com/youtube/answer/14328491?hl=fr";
const RUNWAY = "https://runway.com/pricing";
const PEXELS = "https://www.pexels.com/fr-fr/license/";
const AIACT_DEF = "https://artificialintelligenceact.eu/fr/article/3/";
const AIACT_50 = "https://artificialintelligenceact.eu/fr/article/50/";

const FAQ = [
  {
    question: "C'est quoi, un B-roll généré par IA ?",
    answer:
      "C'est un plan de coupe fabriqué par un générateur vidéo au lieu d'être filmé ou acheté dans une banque d'images : une route dans la brume, de la pluie sur une vitre, une tasse qui fume. Il sert à couvrir une coupe, à illustrer une phrase de la voix off ou à laisser respirer le montage, comme un B-roll classique.",
  },
  {
    question: "Faut-il signaler un B-roll IA sur YouTube ?",
    answer:
      "Oui s'il est réaliste et qu'il montre un lieu réel ou une scène qui n'a pas eu lieu. La page d'aide de YouTube, relue le 1er janvier 2027, cite justement les séquences supplémentaires générées par IA d'un lieu réel parmi les contenus à signaler. Un décor visiblement imaginaire ou un arrière-plan prolongé pour simuler une voiture en mouvement n'ont pas besoin de l'être.",
  },
  {
    question: "Combien coûte un B-roll IA ?",
    answer:
      "Chez Runway, le 1er janvier 2027, l'offre Pro annuelle coûte 28 dollars par mois pour 2 250 crédits, soit 187 secondes de Gen-4.5 à 12 crédits la seconde. Avec des plans de 5 secondes et trois essais par plan, un mois couvre une douzaine de plans de coupe, ce qui suffit pour une ou deux vidéos YouTube.",
  },
  {
    question: "Quelle durée générer pour un plan de coupe ?",
    answer:
      "Génère 5 secondes et garde-en 2 ou 3. Le début d'une génération met souvent une demi-seconde à se stabiliser, et la fin dérive plus volontiers. Un plan de coupe court se voit moins : l'œil n'a pas le temps de repérer une texture qui fond ou un objet qui change de forme.",
  },
  {
    question: "Pourquoi mon B-roll IA se voit au montage ?",
    answer:
      "Dans la plupart des cas, il ne raccorde pas avec le reste : lumière différente, image trop propre sans grain, mouvement de caméra trop lisse, plan trop long. Prends une image de ton plan principal comme référence, demande une caméra tenue à la main, coupe court et passe le même étalonnage et le même grain sur toute la séquence.",
  },
  {
    question: "Le B-roll IA remplace-t-il les banques d'images gratuites ?",
    answer:
      "Pour les ambiances et les textures, souvent. Pour un lieu précis, un produit ou une personne, non : filme-le ou prends une vraie image. Les banques gratuites restent utiles, mais lis leur licence. Celle de Pexels, par exemple, interdit de montrer une personne identifiable sous un mauvais jour ou de laisser croire qu'une personne ou une marque soutient ton produit.",
  },
];

export const bRollIa: Article = {
  title: "B-roll généré par IA : le tutoriel sans effet plastique",
  slug: "b-roll-ia",
  description:
    "Plans de coupe générés par IA : quoi générer, quoi filmer, comment les raccorder au montage et quand YouTube impose de les signaler.",
  excerpt:
    "Un B-roll IA passe inaperçu quand il est court, raccord et générique. Ce tutoriel te montre quoi générer, quoi filmer, comment caler la lumière et le grain, et ce que YouTube demande de signaler.",
  category: "ia-video",
  tags: ["B-roll", "plans de coupe", "montage", "vidéo IA", "YouTube"],
  date: "2027-01-01",
  updatedAt: "2027-01-01",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/b-roll-ia.webp",
  imageAlt:
    "Sur une route de col en Ardèche au lever du jour, un cycliste à barbe grise arrêté contre le muret règle une petite caméra sur trépied tournée vers la route vide, la vallée noyée de brume en contrebas, pendant qu'une vidéaste en doudoune rouille coche une liste de plans sur un carnet",
  keywords: [
    "b-roll ia",
    "b roll généré ia",
    "plan de coupe ia",
    "remplacer banque d'images vidéo",
    "b-roll youtube ia",
  ],
  relatedSlugs: ["monter-video-ia-capcut-davinci", "raccord-continuite-plans-ia", "stock-footage-ia-vendre"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Tu as monté ta vidéo, la voix tient, et il te manque quinze plans de coupe.** Tu ouvres une banque d'images, tu tapes « route montagne brume », et tu retrouves les trois mêmes drones que tout le monde a déjà vus. Générer ces plans avec l'IA est devenu une vraie option, à condition qu'on ne les repère pas au premier coup d'œil.",
    },
    {
      type: "p",
      text: "Ce tutoriel te montre comment je m'y prendrais : choisir ce qu'on génère et ce qu'on filme, fabriquer un plan qui raccorde avec ton image principale, le couper au bon endroit, puis vérifier ce que YouTube demande de signaler. Fil rouge : une chaîne YouTube de vélo qui tourne ses sorties dans les cols d'Ardèche, un exemple construit pour l'article.",
    },
    {
      type: "p",
      text: "Le B-roll IA marche pour tout ce qui est générique (une texture, une météo, un objet banal) et rate tout ce qui doit être vrai. Si tu cherches plutôt à vendre tes plans générés aux banques d'images, [l'article sur le stock footage IA](/blog/stock-footage-ia-vendre) couvre ce sujet. Ici, les plans servent dans tes propres montages.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'un B-roll IA peut remplacer, et ce qu'il ne doit pas toucher",
    },
    {
      type: "h3",
      id: "generique-specifique",
      text: "La question à poser devant chaque trou",
    },
    {
      type: "p",
      text: "Pose-toi une seule question devant chaque trou du montage : le spectateur a-t-il besoin que ce plan soit vrai ? Une pluie fine sur une vitre, la vapeur d'un café, des feuilles qui tombent, personne ne va vérifier. Le col que tu viens de monter, ton vélo, la tête de ton copain en haut de la dernière rampe, si.",
    },
    {
      type: "p",
      text: "Dès que le plan désigne quelque chose de réel et d'identifiable, un générateur invente. Il mettra un virage qui n'existe pas, une marque de cadre approximative, un visage qui ressemble vaguement à quelqu'un. Pour la chaîne de vélo, j'en tire une règle simple : les ambiances sont générées, le parcours, le matériel et les gens sont filmés.",
    },
    {
      type: "table",
      caption: "Quels plans de coupe générer pour la chaîne de vélo (exemple construit)",
      headers: ["Plan de coupe", "Générer ?", "Pourquoi"],
      rows: [
        ["Brume qui monte d'une vallée boisée, sans repère identifiable", "Oui", "Ambiance générique, personne ne cherche le lieu exact"],
        ["Gouttes de pluie sur un guidon, très gros plan", "Oui", "Texture, un guidon flou reste un guidon"],
        ["Route de montagne vide au lever du jour", "Oui, avec prudence", "Passe si la route reste anonyme. Si tu la présentes comme le vrai col, c'est un lieu réel"],
        ["Panneau du col avec son nom et son altitude", "Non", "Texte et lieu réel : le modèle écrira n'importe quoi"],
        ["Mains qui changent une chambre à air", "Non", "Geste précis : les doigts et la valve se déforment"],
        ["Ton vélo, ton compteur, ta trace GPS", "Non", "Matériel et données réels : filme-les ou capture l'écran"],
        ["Peloton en course, spectateurs", "Non", "Des personnes réalistes dans une scène qui n'a pas eu lieu"],
      ],
    },
    {
      type: "h3",
      id: "ce-qui-trahit",
      text: "Les quatre indices qui trahissent un plan généré",
    },
    {
      type: "p",
      text: "Mets un de tes plans IA à côté de ton image principale. Le premier défaut qui saute aux yeux tient à la lumière : ton tournage est sous un ciel gris de novembre et le plan généré sort avec un soleil doré. Et puis l'image est trop propre : pas de grain, pas de bruit dans les ombres, des couleurs trop saturées.",
    },
    {
      type: "p",
      text: "Le mouvement trahit aussi. Les générateurs adorent le travelling lent et parfaitement stable, que personne ne fait en vélo avec un téléphone. Reste la durée. Au-delà de trois secondes, l'œil a le temps de voir une branche qui fond ou une roue qui change de nombre de rayons.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Générer un B-roll qui raccorde : la méthode en 7 étapes",
    },
    {
      type: "ol",
      items: [
        "Monte d'abord ton A-roll (la voix, les plans filmés) et repère les trous. Note pour chacun la durée exacte à couvrir et la phrase de voix off qui tombe dessus. Si tu génères avant de monter, tu paies des plans dont tu n'auras pas besoin.",
        "Sors une image de référence de ton propre tournage, prise juste avant le trou. Elle donne au modèle la lumière, la palette et l'heure. En image vers vidéo, c'est elle qui fait le raccord. [La méthode image vers vidéo](/blog/image-to-video-ia-methode) détaille comment la préparer.",
        "Écris le prompt comme une fiche de tournage : focale, hauteur de caméra, tenue à la main ou posée, météo, heure. Par exemple : « caméra tenue à la main à hauteur de guidon, 35 mm, ciel couvert de fin d'automne, brume dans une vallée boisée, léger tremblement, pas de texte, pas de logo ».",
        "Génère 5 secondes, trois essais par plan. Regarde chaque essai image par image sur les zones à risque : les bords du cadre, les objets fins (rayons, câbles, branches), tout ce qui ressemble à du texte.",
        "Coupe court. Garde 2 ou 3 secondes prises au milieu de la génération, là où l'image est stable. Si le trou fait 6 secondes, mets deux plans de coupe différents plutôt qu'un long.",
        "Passe le même étalonnage et le même grain sur toute la séquence, plans filmés compris. Un grain commun recolle des images d'origines différentes mieux que n'importe quel réglage du modèle. Le [guide du rendu pellicule](/blog/rendu-pellicule-grain-film-ia) explique comment le doser.",
        "Pose le son. Une ambiance réelle enregistrée sur place (vent, roue libre, oiseaux) fait passer un plan généré pour un plan tourné. Un plan muet ou avec un son générique se remarque.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : demande explicitement des défauts de caméra dans le prompt (léger tremblement, mise au point qui cherche une demi-seconde, flare discret). Un plan trop parfait au milieu d'images tournées au téléphone se repère en une seconde.",
    },
    {
      type: "p",
      text: "Pour le montage lui-même, [le tutoriel sur CapCut et DaVinci Resolve](/blog/monter-video-ia-capcut-davinci) montre où poser ces plans et comment gérer l'étalonnage commun. Et si un plan généré garde un défaut que tu ne peux pas regénérer, [l'article sur les coupes qui sauvent un plan IA](/blog/rattraper-plan-ia-montage-coupes) donne les astuces de montage pour le masquer.",
    },
    {
      type: "h3",
      id: "budget",
      text: "Ce que ça coûte, face à une banque d'images",
    },
    {
      type: "p",
      text: "Le 1er janvier 2027, [la page tarifs de Runway](" + RUNWAY + ") affiche l'offre Pro à 28 dollars par mois en paiement annuel, pour 2 250 crédits, soit 187 secondes de Gen-4.5. La FAQ de la même page précise que Gen-4.5 consomme 12 crédits par seconde de vidéo.",
    },
    {
      type: "screenshot",
      src: `${IMG}-runway-credits.webp`,
      alt: "Page tarifs de Runway en paiement annuel avec quatre colonnes : Free à 0 dollar et 125 crédits, Standard à 12 dollars par mois et 625 crédits, Pro à 28 dollars par mois et 2250 crédits, Max à 76 dollars par mois et 9500 crédits",
      caption:
        "La page tarifs de Runway capturée le 1er janvier 2027, bandeau de cookies refusé : offre Pro à 28 dollars par mois en annuel pour 2 250 crédits mensuels.",
      source: RUNWAY,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Fais le calcul pour la vidéo de vélo : douze plans de coupe, trois essais de 5 secondes chacun : 180 secondes de génération, donc 2 160 crédits. Un mois d'offre Pro y passe presque entièrement. Pour une vidéo par semaine, tu passes à l'offre supérieure ou tu réduis les essais en travaillant mieux ta référence.",
    },
    {
      type: "p",
      text: "En face, une banque gratuite ne coûte rien. [La licence de Pexels](" + PEXELS + "), relue le même jour, autorise l'usage gratuit sans attribution et la modification des vidéos. Elle interdit en revanche de montrer une personne identifiable sous un mauvais jour et de laisser croire qu'une personne ou une marque de l'image soutient ton produit. Pour une ambiance neutre, la banque gratuite reste souvent le bon choix. L'IA gagne quand tu as besoin d'un plan précis qui n'existe nulle part, ou quand tu veux éviter le drone que tout le monde utilise.",
    },
    {
      type: "h2",
      id: "signaler",
      text: "Ce que YouTube demande de signaler pour un B-roll IA",
    },
    {
      type: "p",
      text: "[La page d'aide de YouTube sur les contenus d'IA générative](" + YT + "), relue le 1er janvier 2027, demande de signaler les contenus générés ou modifiés par IA qui semblent réalistes. Et parmi les exemples à signaler, elle cite mot pour mot le cas du B-roll : des séquences supplémentaires générées par IA d'un lieu réel, avec l'exemple d'un surfeur à Maui dans une vidéo promotionnelle de voyage.",
    },
    {
      type: "screenshot",
      src: `${IMG}-youtube-signaler.webp`,
      alt: "Page d'aide YouTube en français, section Exemples de contenus que les créateurs et créatrices doivent signaler, avec la musique générée par IA puis les séquences supplémentaires générées par IA d'un lieu réel comme un surfeur à Maui pour une vidéo promotionnelle de voyage",
      caption:
        "Aide YouTube, page « Signaler l'utilisation de contenus d'IA générative », capturée le 1er janvier 2027 : le B-roll réaliste d'un lieu réel figure dans les exemples à signaler.",
      source: YT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "La même page liste ce qu'on n'a pas besoin de signaler : les contenus non réalistes et les modifications mineures, dont la génération ou l'extension d'un arrière-plan pour simuler une voiture en mouvement. Pour la chaîne de vélo, la brume générique d'une vallée anonyme reste dans une zone grise. La route présentée comme le vrai col, elle, se signale.",
    },
    {
      type: "screenshot",
      src: `${IMG}-youtube-mineur.webp`,
      alt: "Page d'aide YouTube en français, section Exemples de contenus que les créateurs et créatrices ne doivent pas signaler, avec les contenus non réalistes comme une personne chevauchant une licorne et les modifications mineures comme les filtres de beauté, l'ajustement des couleurs et l'aide à la production",
      caption:
        "La liste des contenus que YouTube n'impose pas de signaler, même page, capturée le 1er janvier 2027.",
      source: YT,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Mon conseil : dans le doute, coche « Oui » dans la section Attributs de YouTube Studio. La page précise que la mention ne limite pas l'audience de la vidéo et ne change rien à sa monétisation. À l'inverse, oublier la mention de façon répétée expose à des sanctions, jusqu'à l'exclusion temporaire du Programme Partenaire.",
    },
    {
      type: "p",
      text: "Côté européen, le règlement sur l'IA définit l'hypertrucage (son article 3, point 60) comme une image ou une vidéo générée par IA qui ressemble à des personnes, des objets, des lieux, des entités ou des événements existants et qu'on pourrait prendre pour authentique. Un faux plan réaliste de ton col entre dans cette définition. L'[article 50](" + AIACT_50 + ") impose de signaler ce type de contenu, avec une obligation allégée pour les œuvres manifestement artistiques ou fictionnelles.",
    },
    {
      type: "screenshot",
      src: `${IMG}-ai-act-hypertrucage.webp`,
      alt: "Texte de l'article 3 du règlement européen sur l'IA en français, point 60 qui définit l'hypertrucage comme une image ou un contenu audio ou vidéo généré ou manipulé par l'IA présentant une ressemblance avec des personnes, des objets, des lieux, des entités ou événements existants",
      caption:
        "Article 3 du règlement européen sur l'IA, définition de l'hypertrucage (point 60), sur artificialintelligenceact.eu, capturé le 1er janvier 2027.",
      source: AIACT_DEF,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui font repérer un B-roll IA",
    },
    {
      type: "h3",
      id: "erreur-plan-long",
      text: "Laisser tourner le plan généré jusqu'au bout",
    },
    {
      type: "p",
      text: "Symptôme : sur la dernière seconde, la brume se fige, un arbre change de forme, et quelqu'un le note en commentaire.",
    },
    {
      type: "p",
      text: "Fix concret : 2 à 3 secondes, prises au milieu. Si tu as besoin de plus, enchaîne deux plans différents.",
    },
    {
      type: "h3",
      id: "erreur-lumiere",
      text: "Générer sans référence de ton tournage",
    },
    {
      type: "p",
      text: "Symptôme : ton A-roll est sous un ciel blanc et le plan de coupe arrive avec un coucher de soleil orange.",
    },
    {
      type: "p",
      text: "Fix concret : pars d'une image extraite de ton propre rush, juste avant le trou, et écris la météo et l'heure dans le prompt. [L'article sur les raccords entre plans IA](/blog/raccord-continuite-plans-ia) détaille les points à vérifier d'un plan à l'autre.",
    },
    {
      type: "h3",
      id: "erreur-texte",
      text: "Demander un plan avec du texte ou une marque",
    },
    {
      type: "p",
      text: "Symptôme : le panneau du col affiche une altitude fantaisiste, le cadre du vélo porte un logo qui n'existe pas.",
    },
    {
      type: "p",
      text: "Fix concret : aucun texte, aucun logo dans le prompt, et écris-le noir sur blanc (« pas de texte, pas de logo »). Le nom du col et l'altitude se posent en titre au montage, à partir d'une source vérifiée.",
    },
    {
      type: "h3",
      id: "erreur-signalement",
      text: "Présenter un lieu généré comme le vrai lieu sans le dire",
    },
    {
      type: "p",
      text: "Symptôme : ta voix off dit « voilà la montée du col » sur un plan généré, et un abonné du coin remarque que le virage n'existe pas.",
    },
    {
      type: "p",
      text: "Fix concret : soit tu filmes le vrai lieu, soit tu coches la mention IA dans YouTube Studio et tu gardes le plan pour une ambiance. Mieux vaut perdre un beau plan que la confiance des gens qui connaissent la route.",
    },
    {
      type: "h2",
      id: "conclusion",
      text: "Par où commencer sur ta prochaine vidéo",
    },
    {
      type: "p",
      text: "Prends ta dernière vidéo montée et liste les plans de coupe que tu as pris en banque d'images. Pour chacun, pose la question du début : le spectateur a-t-il besoin qu'il soit vrai ? Regénère les deux ou trois qui ne le demandent pas, à partir d'une image de ton propre tournage, coupe-les à 2 secondes et compare. Pour trouver des idées de prompts de départ, [la liste de 50 prompts vidéo](/blog/prompts-video-ia-50-exemples) donne des formulations à adapter, et [le guide complet de la vidéo IA](/blog/video-ia-guide-complet) remet tout le pipeline en perspective.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre à générer des plans qui tiennent au montage",
      text: "Dans ma formation IA gratuite, on voit comment générer, raccorder et monter des plans IA sans qu'ils sautent aux yeux.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 1er janvier 2027 la page d'aide de YouTube sur le signalement des contenus d'IA générative, la page tarifs de Runway, la licence de Pexels et les articles 3 et 50 du règlement européen sur l'IA sur artificialintelligenceact.eu. Les captures ont été prises le même jour, bandeaux de cookies refusés. La page de Pexels a bloqué la capture automatique, elle est citée sans image.",
        "La chaîne de vélo en Ardèche, ses plans et son calcul de crédits sont un exemple construit. Les durées conseillées (5 secondes générées, 2 à 3 gardées, trois essais par plan) sont des habitudes de travail, pas des mesures.",
      ],
      teste: [
        "Lecture des pages officielles de YouTube, Runway et Pexels",
        "Calcul du coût en crédits à partir des tarifs affichés",
      ],
      nonTeste: [
        "Génération complète des douze plans de l'exemple",
        "Réaction de la détection automatique de YouTube sur un B-roll généré",
      ],
      sources: [
        { label: "Aide YouTube, Signaler l'utilisation de contenus d'IA générative (01/01/2027)", href: YT },
        { label: "Runway, page tarifs (01/01/2027)", href: RUNWAY },
        { label: "Pexels, licence (01/01/2027)", href: PEXELS },
        { label: "Règlement européen sur l'IA, article 3 (01/01/2027)", href: AIACT_DEF },
        { label: "Règlement européen sur l'IA, article 50 (01/01/2027)", href: AIACT_50 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2027-01-01 -->
