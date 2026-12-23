import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-23";
const IMG = "/images/articles/showreel-video-ia";
const CHAPITRES = "https://support.google.com/youtube/answer/9884579?hl=fr";
const DECLARATION = "https://support.google.com/youtube/answer/14328491?hl=fr";
const SHOWCASE = "https://help.vimeo.com/hc/en-us/articles/12426217241873-Host-a-showcase-on-your-website";
const VIMEO_TARIFS = "https://vimeo.com/fr/upgrade";

const FAQ = [
  {
    question: "Quelle durée pour un showreel de vidéo IA ?",
    answer:
      "Je vise 60 à 90 secondes pour la bande principale, et 30 à 45 secondes pour les versions ciblées (pub produit, clip, narration). Aucune norme officielle là-dessus, c'est un repère de pratique : un plan généré tient rarement plus de 3 ou 4 secondes sans défaut, et une personne qui reçoit ta bande décide vite si elle continue.",
  },
  {
    question: "Faut-il préciser que les plans sont générés par IA ?",
    answer:
      "Oui. Un carton final du type « plans générés avec IA, réalisation et montage : ton nom » suffit dans la bande. Sur YouTube, une scène réaliste qui n'a jamais eu lieu se déclare au moment de la mise en ligne, d'après l'aide YouTube consultée le 23 décembre 2026, et YouTube précise que la déclaration ne limite ni l'audience ni l'éligibilité aux revenus.",
  },
  {
    question: "Peut-on mettre des fausses pubs de grandes marques dans un showreel ?",
    answer:
      "Évite. Un logo et un produit de marque réelle dans une pub qu'elle n'a pas commandée peuvent faire croire à une collaboration qui n'existe pas. Invente une marque crédible, avec un vrai brief écrit, et indique « projet personnel » dans le carton. L'agence regarde ta mise en scène, et un logo célèbre n'y ajoute rien.",
  },
  {
    question: "Où héberger son showreel ?",
    answer:
      "YouTube en non répertorié pour une version longue avec chapitres, Vimeo pour une page propre protégée par mot de passe. Le 23 décembre 2026, la protection par mot de passe figure dans l'offre Creator de Vimeo à 7,20 € par mois facturé annuellement, et les liens non répertoriés à partir de l'offre Core à 22,20 €.",
  },
  {
    question: "Comment ajouter des chapitres à un showreel sur YouTube ?",
    answer:
      "Dans la description de la vidéo, liste les codes temporels et le titre de chaque partie. D'après l'aide YouTube, le premier code doit être 00:00, il en faut au moins trois dans l'ordre chronologique, et chaque chapitre dure au moins 10 secondes. Les chapitres manuels remplacent les chapitres automatiques.",
  },
  {
    question: "À quelle fréquence refaire son showreel IA ?",
    answer:
      "Je le reprends dès qu'un nouveau plan est meilleur que le plus faible de la bande, et au moins tous les trois ou quatre mois. Les modèles vidéo progressent vite : un plan d'il y a six mois montre souvent des défauts que les outils actuels ne font plus, et l'œil d'un acheteur les repère.",
  },
];

export const showreelVideoIa: Article = {
  title: "Showreel vidéo IA : monter la démo qui vend",
  slug: "showreel-video-ia",
  description:
    "Durée, ordre des plans, séquence raccord, mention IA, hébergement Vimeo ou YouTube : la méthode pour monter un showreel vidéo IA qui décroche des rendez-vous.",
  excerpt:
    "Un beau plan généré, tout le monde en sort un. Ta bande démo doit prouver autre chose : que tu tiens un personnage, un produit et un rythme sur plusieurs plans. Voici comment la monter en 75 secondes.",
  category: "business-creatif",
  tags: ["Showreel", "Bande démo", "Vidéo IA", "Freelance", "Portfolio"],
  date: "2026-12-23",
  updatedAt: "2026-12-23",
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/showreel-video-ia.webp",
  imageAlt:
    "Dans une salle de réunion aménagée dans un vieil entrepôt du port de Marseille, une productrice aux cheveux blancs courts, en col roulé marine, met en pause avec une télécommande une image de route désertique projetée au mur, pendant qu'un homme au crâne rasé en pull rouille montre un détail du plan",
  keywords: [
    "showreel ia",
    "bande démo ia",
    "showreel vidéo ia",
    "démo vidéo ia freelance",
    "monter un showreel",
  ],
  relatedSlugs: [
    "portfolio-creations-ia-qui-convertit",
    "vendre-videos-ia",
    "declarer-contenu-ia-plateformes",
  ],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Une directrice de production qui reçoit ta bande démo regarde les dix premières secondes, puis décide.** Si elle voit un enchaînement de plans IA spectaculaires sans lien entre eux, elle pense « encore un qui a joué avec un générateur » et ferme l'onglet. Si elle voit le même personnage tenir trois plans de suite, elle reste.",
    },
    {
      type: "p",
      text: "Tu vas repartir avec une structure de 75 secondes découpée en six blocs, une façon de trier et de couper tes rushs générés, le texte du carton final et le bon endroit où héberger la bande. Les règles de plateforme citées ont été relues le 23 décembre 2026.",
    },
    {
      type: "p",
      text: "Ton portfolio écrit, avec les cas clients et les chiffres, a déjà sa méthode dans [l'article sur le portfolio de créations IA qui convertit](/blog/portfolio-creations-ia-qui-convertit). Le showreel joue un autre rôle : il donne envie d'ouvrir ce portfolio. Il obtient le rendez-vous, et ce sont les cas clients qui signent.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'un acheteur cherche dans un showreel IA",
    },
    {
      type: "h3",
      text: "La continuité, plus rare qu'un joli plan",
    },
    {
      type: "p",
      text: "En 2026, un plan isolé impressionnant se fabrique en une soirée avec n'importe quel générateur récent. Les agences le savent. Ce qui leur coûte cher, c'est un visage qui change entre deux plans, un produit dont l'étiquette se déforme, une lumière qui saute au raccord. Si ta bande montre que tu maîtrises ça, tu parles directement à leur problème.",
    },
    {
      type: "p",
      text: "Concrètement, garde au moins une séquence de 15 à 20 secondes où le même personnage, ou le même produit, traverse trois ou quatre plans avec des valeurs de cadre différentes. La méthode pour y arriver est détaillée dans [le guide sur la stabilité d'un personnage sur plusieurs plans](/blog/stabilite-personnage-multi-plans).",
    },
    {
      type: "h3",
      text: "Le défaut qui arrive au bout de trois secondes",
    },
    {
      type: "p",
      text: "Un plan généré dérape souvent vers la fin : une main qui fond, un décor qui glisse, un regard qui se vide. Dans une bande démo, tu as le droit de ne garder que la partie propre. Un plan de 8 secondes dont tu gardes 2,5 secondes impeccables vaut mieux que le plan entier avec sa dernière seconde ratée, parce qu'une personne du métier ne verra que cette seconde-là.",
    },
    {
      type: "p",
      text: "Ce découpage serré a une conséquence : il te faut beaucoup plus de matière que tu ne crois. Pour 75 secondes, compte entre 25 et 35 plans à l'arrivée. Ce chiffre vient de ma pratique, ajuste-le à ton rythme de montage.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Monter un showreel vidéo IA de 75 secondes",
    },
    {
      type: "p",
      text: "Pour une bande générale, je découpe en six blocs. Les durées sont des repères. Si ton point fort est la narration, rallonge le bloc émotion et raccourcis le bloc produit.",
    },
    {
      type: "table",
      caption: "Une bande démo IA de 75 secondes, bloc par bloc",
      headers: ["Temps", "Bloc", "Ce que ça prouve", "Ce qu'on y met"],
      rows: [
        ["0 à 8 s", "Ouverture", "Ton meilleur niveau, tout de suite", "Les 3 ou 4 plans les plus forts, sans logo ni titre avant"],
        ["8 à 28 s", "Séquence raccord", "Tu tiens un personnage ou un produit", "3 à 4 plans du même sujet, cadres différents, même lumière"],
        ["28 à 45 s", "Pub et produit", "Tu sais vendre un objet", "Packshot, gros plan matière, plan d'usage, avec son"],
        ["45 à 62 s", "Émotion", "Tu sais raconter", "Un moment de jeu, un regard, une voix ou un silence"],
        ["62 à 70 s", "Avant / après", "Ta méthode est reproductible", "Une image de storyboard puis le plan final, côte à côte"],
        ["70 à 75 s", "Carton", "Qui tu es et comment te joindre", "Nom, métier, contact, mention « plans générés avec IA »"],
      ],
    },
    {
      type: "ol",
      items: [
        "**Fais l'inventaire de tes rushs.** Exporte tous tes plans finis dans un seul dossier, renomme-les avec le projet et la durée utile (ex. « cafe-lyon_gp-tasse_2s5 »). Note à côté ceux qui viennent d'une commande réelle.",
        "**Note chaque plan sur un seul critère.** Est-ce qu'un professionnel y verrait un défaut au premier visionnage ? Si la réponse est oui, il sort, même si tu l'aimes beaucoup.",
        "**Choisis ta séquence raccord avant le reste.** C'est le bloc le plus dur à remplir. Si tu n'as pas trois plans raccord, génère-les avant de monter, sur un brief inventé mais complet.",
        "**Monte sur la musique, puis coupe.** Pose la musique d'abord, cale les changements de bloc sur ses temps forts, puis raccourcis chaque plan jusqu'à sa partie propre.",
        "**Teste sans le son, puis avec.** La bande doit se comprendre muette, car beaucoup de gens l'ouvriront dans un open space. Le bloc émotion, lui, doit gagner nettement au son.",
        "**Écris le carton final.** Nom, métier en quatre mots, adresse mail ou site, et la mention des plans générés. Pour chaque projet client, ton rôle exact dans la description de la vidéo.",
        "**Exporte deux versions.** La bande générale en 16:9, et une coupe verticale de 30 secondes pour les réseaux, recadrée plan par plan plutôt qu'en bloc.",
      ],
    },
    {
      type: "p",
      text: "> Pro Tip : avant d'envoyer la bande, montre-la à quelqu'un qui ne connaît pas la vidéo IA et demande-lui de te dire, à la fin, quel plan lui a paru bizarre. S'il en cite un, coupe-le, même si c'est ton préféré.",
    },
    {
      type: "h3",
      text: "La musique et la mention IA",
    },
    {
      type: "p",
      text: "La musique pose plus de problèmes qu'on ne croit. Une bande démo est une vidéo promotionnelle : une piste dont tu n'as pas la licence peut faire bloquer la vidéo, et un morceau généré a ses propres conditions d'usage selon l'outil. Fais le point avec [le guide sur les droits de la musique IA dans les vidéos](/blog/musique-ia-droits-videos) avant le montage, pas après.",
    },
    {
      type: "p",
      text: "Côté plateformes, YouTube demande de signaler les contenus réalistes générés ou modifiés par IA, par exemple une scène d'apparence réaliste qui n'a jamais eu lieu. Les contenus manifestement irréalistes et l'aide à la production (script, miniature, titre) n'ont pas à être déclarés. La plupart des showreels contiennent au moins un plan réaliste : coche la case.",
    },
    {
      type: "screenshot",
      src: `${IMG}-declaration.webp`,
      alt: "Page d'aide YouTube en français intitulée Signaler l'utilisation de contenus d'IA générative, avec la liste des cas à déclarer : faire dire ou faire quelque chose à une personne réelle, modifier un événement ou un lieu réel, générer une scène réaliste qui n'a jamais eu lieu, créer la musique principale de la vidéo",
      caption: "L'aide YouTube sur la déclaration des contenus d'IA générative, consultée le 23 décembre 2026.",
      source: DECLARATION,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Le détail plateforme par plateforme (YouTube, TikTok, Meta) se trouve dans [l'article sur la déclaration des contenus IA](/blog/declarer-contenu-ia-plateformes). Dans la bande elle-même, la mention du carton final suffit. Le jour où un client découvre après coup que tout était généré, il se demande ce que tu lui as caché d'autre.",
    },
    {
      type: "h3",
      text: "La version longue avec chapitres",
    },
    {
      type: "p",
      text: "En plus des 75 secondes, une version longue de deux à trois minutes, découpée par compétence (personnage, produit, clip, avant / après), sert aux personnes qui ont déjà dit oui au premier rendez-vous. Sur YouTube, les chapitres leur permettent d'aller directement à ce qui les intéresse.",
    },
    {
      type: "screenshot",
      src: `${IMG}-chapitres.webp`,
      alt: "Page d'aide YouTube Chapitres vidéo, section Pour ajouter vos propres chapitres : premier code temporel 00:00, au moins trois codes temporels dans l'ordre chronologique, durée minimale d'un chapitre de 10 secondes",
      caption: "Les règles des chapitres sur l'aide YouTube, consultées le 23 décembre 2026.",
      source: CHAPITRES,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Trois règles à respecter dans la description : le premier code temporel est 00:00, il en faut au moins trois dans l'ordre, et chaque chapitre dure au moins 10 secondes. Un découpage qui marche bien : 00:00 Bande courte, 01:15 Personnage, 01:45 Produit, 02:15 Avant / après.",
    },
    {
      type: "h3",
      text: "Héberger la bande chez Vimeo ou YouTube",
    },
    {
      type: "p",
      text: "YouTube en non répertorié est gratuit et se lit partout. Le défaut : à la fin de la lecture, la plateforme enchaîne sur d'autres vidéos que les tiennes. Vimeo donne une page plus propre et un lecteur sans publicité. Le 23 décembre 2026, la page de tarifs française affiche Creator à 7,20 € par mois (facturé annuellement, taxes incluses) avec la protection par mot de passe, et Core à 22,20 € par mois, qui ajoute les liens non répertoriés et un kit de marque.",
    },
    {
      type: "screenshot",
      src: `${IMG}-vimeo-tarifs.webp`,
      alt: "Page de tarifs Vimeo en français avec les offres Creator à 7,20 €, Core à 22,20 € marquée Recommandé et Professional à 79,20 € par mois, facturées annuellement, taxes incluses",
      caption: "Les forfaits Vimeo affichés pour la France, consultés le 23 décembre 2026 (Vimeo annonce de nouveaux forfaits sur la même page).",
      source: VIMEO_TARIFS,
      capturedAt: CAPTURE,
      width: 1280,
      height: 585,
    },
    {
      type: "p",
      text: "La même page mentionne un programme Indie, réservé aux cinéastes indépendants, qui donne l'offre Professional pour 95 € par an. Si tu fais du court métrage en plus de la commande, regarde les conditions d'éligibilité avant de payer Core.",
    },
    {
      type: "p",
      text: "Pour regrouper la bande courte, la version longue et deux ou trois cas clients sur une seule page, Vimeo propose des pages vitrines. Son aide explique qu'on peut servir une vitrine sur son propre domaine ou un sous-domaine (par exemple demo.tonsite.fr), avec un enregistrement DNS à ajouter chez ton hébergeur et jusqu'à 72 heures de propagation.",
    },
    {
      type: "screenshot",
      src: `${IMG}-vimeo-showcase.webp`,
      alt: "Page du centre d'aide Vimeo How to host a showcase on my website, expliquant comment utiliser un domaine personnalisé sécurisé en HTTPS pour un showcase",
      caption: "L'aide Vimeo sur l'hébergement d'une page vitrine sur son propre domaine, consultée le 23 décembre 2026.",
      source: SHOWCASE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Mon choix : YouTube non répertorié pour démarrer, avec la version longue chaptrée. Vimeo dès que tu envoies la bande à des agences, parce que la page sans suggestions et le mot de passe donnent une impression de sérieux qui compte face à un acheteur.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui font fermer l'onglet",
    },
    {
      type: "h3",
      text: "Erreur 1 : ouvrir sur un logo animé",
    },
    {
      type: "p",
      text: "Symptôme : les cinq premières secondes montrent ton nom qui apparaît dans des particules. La personne qui regarde n'a encore rien vu de ton travail et elle a déjà perdu cinq secondes. Fix concret : ouvre sur ton meilleur plan, garde ton nom pour le carton final, et mets-le dans le titre de la vidéo.",
    },
    {
      type: "h3",
      text: "Erreur 2 : vingt outils, aucun fil",
    },
    {
      type: "p",
      text: "Symptôme : un plan de dragon, un plan de voiture, un portrait de mode, un paysage spatial, sans lien de style ni de sujet. La bande ressemble à un test de modèles. Fix concret : choisis deux univers maximum, rattachés au type de client que tu vises, et sors le reste, même s'il est réussi.",
    },
    {
      type: "h3",
      text: "Erreur 3 : des marques réelles qui n'ont rien commandé",
    },
    {
      type: "p",
      text: "Symptôme : une fausse pub pour une grande marque de sport, logo compris. Un acheteur peut croire à une collaboration qui n'a jamais eu lieu, et la marque peut te demander de retirer la vidéo. Fix concret : invente la marque, écris un brief d'une page comme si on te l'avait envoyé, et indique « projet personnel » dans la description.",
    },
    {
      type: "h3",
      text: "Erreur 4 : une bande qui a un an",
    },
    {
      type: "p",
      text: "Symptôme : des visages un peu cireux, des mains approximatives, des mouvements de caméra flottants que les modèles récents ne font plus. L'acheteur en déduit que tu as décroché. Fix concret : dès qu'un nouveau plan dépasse le plus faible de ta bande, remplace-le, et refais une passe complète tous les trois ou quatre mois.",
    },
    {
      type: "p",
      text: "Une fois la bande prête, il reste à la faire voir aux bonnes personnes. Les canaux, l'offre et la prospection sont dans [le guide pour vendre des vidéos IA](/blog/vendre-videos-ia). Commence cette semaine par l'inventaire : un dossier, tous tes plans finis, et une seule question par plan.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Des plans assez propres pour une bande démo",
      text: "Dans ma formation IA gratuite, on travaille la cohérence d'un personnage sur plusieurs plans, le storyboard qui évite de jeter ses crédits, et le montage final. C'est exactement la matière de la séquence raccord de ton showreel.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 23 décembre 2026 l'aide YouTube sur les chapitres et sur la déclaration des contenus d'IA générative, l'aide Vimeo sur les pages vitrines hébergées sur un domaine personnalisé et la page de tarifs française de Vimeo. Les captures ont été prises le même jour ; sur la page de tarifs, l'image est recadrée au-dessus du bandeau cookies, qui n'a pas été accepté.",
        "La structure en 75 secondes, les durées par bloc et le nombre de plans sont des repères tirés de la pratique ; aucune norme publiée ne les fixe. Les noms de fichiers et les chapitres donnés en exemple sont construits pour illustrer la méthode.",
      ],
      teste: [
        "Lecture des pages d'aide officielles YouTube et Vimeo",
        "Relevé des prix Vimeo affichés pour la France",
      ],
      nonTeste: [
        "Configuration d'une page vitrine Vimeo sur un domaine personnalisé",
        "Conditions d'éligibilité détaillées du programme Indie de Vimeo",
      ],
      sources: [
        { label: "Aide YouTube, Chapitres vidéo (consultée le 23/12/2026)", href: CHAPITRES },
        { label: "Aide YouTube, Signaler l'utilisation de contenus d'IA générative (consultée le 23/12/2026)", href: DECLARATION },
        { label: "Aide Vimeo, How to host a showcase on my website (consultée le 23/12/2026)", href: SHOWCASE },
        { label: "Vimeo, tarifs pour la France (consultés le 23/12/2026)", href: VIMEO_TARIFS },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};
// <!-- PUBLICATION DATE: 2026-12-23 -->
