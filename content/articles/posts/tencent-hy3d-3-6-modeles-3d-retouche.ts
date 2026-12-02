import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-02";
const IMG = "/images/articles/tencent-hy3d-3-6-modeles-3d-retouche";
const PR =
  "https://www.prnewswire.com/news-releases/tencent-launches-hy3d-3-6-to-advance-professional-3d-asset-generation-302952420.html";
const H3D = "https://3d.hunyuan.tencent.com/";
const CLOUD = "https://cloud.tencent.com/product/ai3d";

export const tencentHy3d36Modeles3dRetouche: Article = {
  title: "Hy3D 3.6 : Tencent vise des modèles 3D prêts à retoucher",
  slug: "tencent-hy3d-3-6-modeles-3d-retouche",
  description:
    "Tencent lance Hy3D 3.6 : des personnages et accessoires 3D plus propres, mieux séparés, avec textures PBR. Ce que ça change pour ta previz et tes décors IA.",
  excerpt:
    "Surfaces plus lisses, pièces bien séparées, textures prêtes pour un moteur de jeu : Tencent veut des modèles 3D IA qu'on peut vraiment reprendre. Ce que ça vaut pour un créateur.",
  category: "ia-image",
  tags: ["Actualités IA", "hy3d", "3d ia", "tencent", "previz"],
  date: "2026-12-02",
  updatedAt: "2026-12-02",
  news: true,
  publishedTime: "10:00",
  readingTime: 4,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/tencent-hy3d-3-6-modeles-3d-retouche.webp",
  imageAlt:
    "Un bureau d'artiste 3D le soir : un écran affiche un buste de personnage fantastique sculpté en gris, à côté d'une figurine peinte d'un personnage en armure, d'outils de sculpture et d'une tablette graphique",
  keywords: ["hy3d 3.6", "modèle 3d ia", "tencent hunyuan 3d", "image vers 3d", "textures pbr ia"],
  relatedSlugs: ["generer-modeles-3d-ia", "decors-cinema-ia", "personnage-coherent-ia"],
  faq: [
    {
      question: "Qu'est-ce que Hy3D 3.6 ?",
      answer:
        "Le dernier modèle de Tencent pour générer des objets 3D à partir d'une image de référence, annoncé le 30 novembre 2026. Il produit une géométrie détaillée et des textures PBR, pensées pour être retouchées.",
    },
    {
      question: "Qu'est-ce qui change par rapport aux versions précédentes ?",
      answer:
        "Selon Tencent, des surfaces plus propres, des pièces et des couches mieux séparées (armures, accessoires, équipements) et plus de détails sur les visages et les plis de vêtements.",
    },
    {
      question: "Où peut-on utiliser Hy3D 3.6 ?",
      answer:
        "Via l'API Tencent Cloud TokenHub, et dans trois outils de Tencent : Design Miora, LAP pour les jeux et WorkRally pour le cinéma et la télévision. Le créateur en ligne Hunyuan 3D offre 5 générations gratuites par jour.",
    },
    {
      question: "Hy3D 3.6 est-il gratuit ?",
      answer:
        "Le créateur en ligne propose 5 générations gratuites par jour, et les nouveaux utilisateurs de Tencent Cloud reçoivent 100 crédits d'essai. Le communiqué n'annonce pas de poids ouverts pour cette version.",
    },
    {
      question: "À quoi ça sert pour un créateur vidéo ?",
      answer:
        "À fabriquer des personnages, des accessoires ou des éléments de décor en 3D pour une previz, une figurine ou un plan rapproché, puis à les reprendre dans un logiciel 3D au lieu de tout modéliser.",
    },
    {
      question: "Faut-il un compte pour l'essayer ?",
      answer:
        "Oui. Le créateur en ligne demande de se connecter, et son interface est en chinois. Prévois ce détail avant de vouloir tester.",
    },
  ],
  content: [
    {
      type: "p",
      text: "La 3D générée par IA a longtemps eu le même défaut : un bel aperçu, puis un modèle qui ressemble à de la pâte à modeler dès qu'on l'ouvre dans un logiciel. Avec **Hy3D 3.6**, annoncé le 30 novembre 2026, Tencent attaque justement ce point : **des modèles 3D qu'on peut retoucher**, avec des surfaces propres et des pièces bien séparées.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [le communiqué de Tencent diffusé par PR Newswire le 30 novembre 2026](" + PR + ") et sur [le site officiel du créateur Hunyuan 3D](" + H3D + "), consultés le 2 décembre. Je n'ai pas testé le modèle : les résultats cités viennent de Tencent.",
    },
    { type: "h2", id: "annonce", text: "Ce que Tencent a annoncé" },
    {
      type: "screenshot",
      src: `${IMG}-communique.webp`,
      alt: "Communiqué de Tencent sur PR Newswire du 30 novembre 2026 : Tencent lance Hy3D 3.6 pour faire progresser la génération d'objets 3D professionnels, avec des modèles haute définition et des textures PBR",
      caption: "Le communiqué de Tencent sur PR Newswire, capturé le 2 décembre 2026.",
      source: PR,
      capturedAt: CAPTURE,
      width: 960,
      height: 490,
    },
    {
      type: "p",
      text: "Hy3D 3.6 génère un objet 3D à partir d'une image de référence : **personnages, créatures, vêtements, accessoires complexes**. Il produit une géométrie très détaillée et des **textures PBR**, ces cartes de matières qui simulent la façon dont la peau, le tissu, le métal, le bois ou le cuir réagissent à la lumière.",
    },
    {
      type: "p",
      text: "Tencent dit avoir fait évaluer le modèle à l'aveugle par **des centaines d'artistes et de modeleurs 3D**, qui l'auraient nettement préféré aux modèles comparables sur la géométrie, les textures et la facilité d'usage. Le communiqué ne donne ni chiffres ni noms de concurrents : prends-le comme une promesse, pas comme un test.",
    },
    { type: "h2", id: "nouveau", text: "Ce qui change vraiment" },
    {
      type: "screenshot",
      src: `${IMG}-rendus.webp`,
      alt: "Exemples publiés par Tencent : des personnages en armure, un buste de guerrière et un sac à dos en gris sans texture pour montrer les surfaces propres et les structures mieux définies, puis les mêmes objets texturés avec des matières naturelles",
      caption: "Les exemples du communiqué de Tencent, capturés le 2 décembre 2026.",
      source: PR,
      capturedAt: CAPTURE,
      width: 615,
      height: 570,
    },
    {
      type: "ul",
      items: [
        "**Des surfaces plus propres** : moins de bosses et de zones molles sur les surfaces planes, les vêtements courbes et les pièces mécaniques.",
        "**Des pièces mieux séparées** : armures, équipements et accessoires se distinguent, ce qui aide à savoir quoi garder, ajuster ou refaire.",
        "**Plus de détails** sur les visages, les plis de tissu et les petits éléments d'un personnage.",
        "**Des matières à retoucher** : les textures générées peuvent être reprises et testées dans un moteur de jeu.",
      ],
    },
    {
      type: "p",
      text: "Le porte-parole de Tencent Hy3D le résume ainsi : la concurrence se déplace des objets « qui ont l'air beaux » vers ceux « qui fonctionnent en production », avec la topologie, la séparation des pièces, les UV et les matières PBR. C'est le vrai sujet pour toi aussi.",
    },
    { type: "h2", id: "essayer", text: "Où l'essayer" },
    {
      type: "p",
      text: "Hy3D 3.6 est disponible par l'API de [Tencent Cloud TokenHub](" + CLOUD + "), où les nouveaux utilisateurs reçoivent 100 crédits d'essai. Il est aussi intégré à trois outils de Tencent : Design Miora (un studio créatif à agents), LAP (la plateforme d'objets 3D de Tencent Games) et WorkRally, pensé pour le cinéma et la télévision.",
    },
    {
      type: "screenshot",
      src: `${IMG}-site.webp`,
      alt: "Page d'accueil du créateur Tencent Hunyuan 3D, en chinois : un message de bienvenue et un bouton de connexion pour commencer à créer en 3D",
      caption: "Le créateur en ligne Hunyuan 3D, qui demande une connexion. Capture du 2 décembre 2026.",
      source: H3D,
      capturedAt: CAPTURE,
      width: 800,
      height: 310,
    },
    {
      type: "p",
      text: "Le créateur en ligne Hunyuan 3D offre **5 générations gratuites par jour**. Attention : il faut se connecter, et l'interface que j'ai trouvée est en chinois. La famille Hy3D a publié des poids ouverts depuis novembre 2024 (6,53 millions de téléchargements selon Tencent), mais le communiqué n'en annonce pas pour la 3.6.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : ce qu'il fait, un modèle 3D depuis une image avec textures PBR ; ce qui change, surfaces plus propres et pièces mieux séparées ; où l'essayer, API Tencent Cloud et 5 générations gratuites par jour",
      caption: "Ce qu'il faut retenir de Hy3D 3.6. Schéma AI Studios.",
      source: PR,
      capturedAt: CAPTURE,
      width: 1600,
      height: 622,
    },
    { type: "h2", id: "pour-toi", text: "Ce que ça change pour toi" },
    {
      type: "p",
      text: "Pour un créateur vidéo, la 3D n'est pas une fin en soi. C'est un **outil de cohérence** : un personnage ou un accessoire en 3D, tu peux le tourner sous tous les angles, le poser dans un décor et t'en servir comme référence pour tes plans. C'est la même logique que dans mon guide pour [garder un personnage cohérent](/blog/personnage-coherent-ia), en plus solide.",
    },
    {
      type: "p",
      text: "Si tu débutes, commence par la méthode de base dans mon article pour [générer des modèles 3D avec l'IA](/blog/generer-modeles-3d-ia) : partir d'une image propre, de face, sur fond uni, puis nettoyer. Un meilleur modèle ne te dispense pas d'une bonne image de départ.",
    },
    { type: "h2", id: "a-faire", text: "Ce que je ferais maintenant" },
    {
      type: "ul",
      items: [
        "**Prépare une image de référence propre** : ton personnage ou ton objet de face, en entier, fond uni, lumière neutre.",
        "**Teste sur un accessoire avant un personnage.** Un sac, une arme, un objet de décor : c'est là que tu verras vite si les surfaces tiennent.",
        "**Ouvre le résultat dans un logiciel 3D**, pas seulement dans l'aperçu. C'est là que tu juges la topologie et la séparation des pièces.",
        "**Vérifie les droits d'usage** dans les conditions du service avant de t'en servir pour un client.",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "p",
      text: "On ne connaît pas les chiffres du test à l'aveugle, ni les modèles comparés. On ne sait pas si la 3.6 aura des poids ouverts comme les versions précédentes. Et le prix de l'API après les crédits d'essai n'est pas détaillé dans le communiqué.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à construire tes personnages et tes décors IA",
      text: "Ma formation IA gratuite te montre comment préparer tes références et garder tes personnages cohérents d'un plan à l'autre.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 2 décembre 2026 à partir du communiqué de Tencent diffusé par PR Newswire le 30 novembre 2026 et du site officiel du créateur Hunyuan 3D, consultés le 2 décembre.",
        "Les résultats du test à l'aveugle sont ceux annoncés par Tencent, sans chiffres publiés. Le créateur en ligne demande une connexion : je ne l'ai pas utilisé.",
      ],
      teste: ["La lecture du communiqué officiel et du site du créateur Hunyuan 3D"],
      nonTeste: ["Le modèle n'a pas été lancé, le créateur en ligne demandant un compte"],
      sources: [
        { label: "Tencent, « Tencent Launches Hy3D 3.6 to Advance Professional 3D Asset Generation », PR Newswire, 30/11/2026", href: PR },
        { label: "Tencent, créateur Hunyuan 3D, consulté le 02/12/2026", href: H3D },
        { label: "Tencent Cloud, page du service de génération 3D, consultée le 02/12/2026", href: CLOUD },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-02 -->
