import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-05";
const IMG = "/images/articles/mannequin-virtuel-ia-mode";
const BOTIKA_PRICING = "https://botika.io/pricing";
const CLAID_PRICING = "https://claid.ai/pricing";
const PHOTOROOM_FASHION = "https://www.photoroom.com/tools/ai-fashion-models";
const CSP_L2133_2 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032411563";
const CSP_R2133_5 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034587064";
const CONSO_L121_2 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563114";
const AI_ACT_50 = "https://artificialintelligenceact.eu/article/50/";
const HM_CNN = "https://abc13.com/post/fashion-giant-hm-plans-use-ai-clones-human-models-not-everyone-is-happy/16115370/";

const FAQ = [
  {
    question: "C'est quoi, un mannequin virtuel IA ?",
    answer:
      "C'est une personne générée par un modèle d'image qui porte tes vrais vêtements sur une photo produit. Tu fournis une photo du vêtement (à plat, sur cintre ou sur mannequin invisible), tu choisis un mannequin, une pose et un fond, et l'outil rend une photo portée. Le vêtement existe, le corps qui le porte n'a jamais existé.",
  },
  {
    question: "Combien coûte une photo de mode avec un mannequin virtuel ?",
    answer:
      "Le 5 décembre 2026, Botika comptait 30 crédits pour une photo portée en 2K et 40 en 4K, avec une offre Personal à 20 $ par mois en facturation annuelle pour 10 080 crédits versés d'avance. Claid comptait 4 crédits par génération AI Fashion, avec une offre Essentials à 9 $ par mois (500 crédits) et Pro à 35 $ (2 000 crédits). Ajoute les essais ratés, souvent autant que les photos gardées.",
  },
  {
    question: "Faut-il écrire « photographie retouchée » sur un mannequin généré par IA ?",
    answer:
      "L'article L2133-2 du Code de la santé publique vise les photos commerciales de mannequins, au sens du Code du travail, dont la silhouette a été affinée ou épaissie par logiciel. Si tu retouches à l'IA la silhouette d'une vraie mannequin, la mention s'applique. Pour un corps entièrement généré, le texte ne dit rien de clair, et je ne suis pas juriste : je mets une mention IA à côté de l'image.",
  },
  {
    question: "Peut-on créer le jumeau numérique d'une vraie mannequin ?",
    answer:
      "Oui, avec un contrat. C'est la voie choisie par H&M, qui a annoncé en 2025 trente jumeaux numériques de ses mannequins, dont les droits restent aux mannequins, payés à chaque utilisation selon la marque. Sans accord écrit, générer le visage d'une personne réelle pour vendre tes vêtements porte atteinte à son droit à l'image.",
  },
  {
    question: "Le mannequin virtuel montre-t-il le vrai tombé du vêtement ?",
    answer:
      "Non, pas de façon fiable. L'outil invente les plis, la longueur sur le corps et la façon dont la matière tombe à partir d'une photo à plat. Garde au moins une vraie photo de détail par référence et un tableau de mesures. Une photo qui fait croire à une coupe que le vêtement n'a pas peut tomber sous les pratiques commerciales trompeuses.",
  },
  {
    question: "Quel outil choisir pour débuter avec les mannequins virtuels ?",
    answer:
      "Pour tester sur deux ou trois pièces, les 50 crédits gratuits de Claid suffisent à voir si le rendu tient sur ta matière. Si tu as un catalogue complet à habiller, Botika est taillé pour ça (photos portées, vidéo, flat lay). Photoroom convient si tu fais déjà tes détourages et tes fonds chez eux et que tu veux enregistrer tes propres mannequins dans le Brand Kit.",
  },
];

export const mannequinVirtuelIaMode: Article = {
  title: "Mannequin virtuel IA : tes vêtements portés sans shooting",
  slug: "mannequin-virtuel-ia-mode",
  description:
    "Habiller tes vêtements sur un mannequin virtuel IA : outils, prix relevés le 5/12/2026, la méthode en 6 étapes et ce que la loi française impose d'afficher.",
  excerpt:
    "Tes pulls sont photographiés à plat et ta fiche produit ne vend pas ? Voilà comment les mettre sur un mannequin virtuel IA, combien ça coûte vraiment, et ce qu'il faut dire au client.",
  category: "business-creatif",
  tags: ["mannequin virtuel", "mode", "photo produit", "e-commerce", "botika", "claid", "photoroom"],
  date: "2026-12-05",
  updatedAt: "2026-12-05",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/mannequin-virtuel-ia-mode.webp",
  imageAlt:
    "Dans une boutique de mailles après la fermeture, une créatrice aux cheveux gris bouclés compare un échantillon de laine à la manche d'un pull vert posé sur un buste en bois, pendant qu'un collègue mesure un pull à plat sur la table de coupe",
  keywords: [
    "mannequin virtuel ia",
    "mode ia",
    "mannequin ia vêtement",
    "photo mode ia",
    "ia pour marque de vêtements",
  ],
  relatedSlugs: ["photos-produit-ia-shooting", "influenceur-virtuel-ia", "video-produit-ecommerce-ia"],
  faq: FAQ,
  content: [
    {
      type: "p",
      text: "**Un pull photographié à plat ne dit rien de sa longueur sur un corps.** Le client veut voir où tombe l'épaule, comment le col se tient, si la manche couvre le poignet. Mais un shooting avec mannequin, photographe et stylisme pour quarante références par saison, une petite marque ne le finance pas à chaque collection.",
    },
    {
      type: "p",
      text: "Les mannequins virtuels IA promettent de combler ce trou : tu envoies la photo du vêtement, l'outil la met sur une personne générée. Je te montre ce que font vraiment trois outils du marché, leurs prix relevés le 5 décembre 2026, une méthode pour habiller un catalogue sans tromper le client, et les deux textes de loi français à connaître avant de publier.",
    },
    {
      type: "p",
      text: "Fil rouge de l'article : un atelier de mailles près de Roubaix, quarante références par saison, chaque pièce déjà photographiée à plat et sur cintre. Exemple construit pour l'article, aucune photo n'a été générée pour l'écrire. Si tu cherches à créer un personnage qui publie et qui a une audience, c'est un autre métier, détaillé dans le guide de l'[influenceur virtuel IA](/blog/influenceur-virtuel-ia). Ici, le mannequin a un seul travail : porter tes vêtements.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'est vraiment un mannequin virtuel dans la mode",
    },
    {
      type: "h3",
      id: "deux-familles",
      text: "Le mannequin inventé et le jumeau numérique",
    },
    {
      type: "p",
      text: "Deux pratiques portent le même nom. La première, celle des outils grand public, part d'un catalogue de personnes générées qui n'existent pas : tu choisis un visage, une morphologie, une pose. La seconde part d'une vraie mannequin, scannée ou photographiée sous tous les angles, dont on fabrique une copie numérique sous contrat.",
    },
    {
      type: "p",
      text: "H&M a choisi la seconde. En mars 2025, la marque a [annoncé à CNN](" + HM_CNN + ") trente « jumeaux numériques » de ses mannequins, dont les droits restent aux mannequins, qui peuvent travailler pour d'autres marques et être payés à chaque utilisation. L'annonce a quand même fait grincer : le syndicat britannique Equity a demandé des garanties écrites dans les conventions, et l'association Model Alliance s'inquiète pour les maquilleurs, coiffeurs et stylistes qui travaillent autour d'un shooting.",
    },
    {
      type: "p",
      text: "Le même article rappelle deux précédents. Levi's avait annoncé en mars 2023 des mannequins générés pour « compléter » les humains, puis précisé après la polémique qu'il ne réduisait pas ses shootings. Mango avait lancé en juillet 2024 une campagne entièrement générée pour sa ligne jeune. Une petite marque n'échappera pas à la question non plus : le client remarque, et il demande.",
    },
    {
      type: "h3",
      id: "vetement-reel",
      text: "Le vêtement reste réel, le corps est inventé",
    },
    {
      type: "p",
      text: "L'outil part d'une photo de ton pull et reconstruit tout le reste : la personne, la pose, la lumière, et surtout la façon dont la maille tombe sur une épaule qu'il n'a jamais vue. Il devine le tombé à partir d'une image à plat.",
    },
    {
      type: "p",
      text: "La preuve que ça dérive est écrite chez les vendeurs eux-mêmes. Photoroom vend un outil appelé Product Fixer, présenté comme un moyen de corriger les images générées pour que chaque détail, étiquette et couleur colle au produit vendu.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Habiller ton catalogue sur un mannequin virtuel, étape par étape",
    },
    {
      type: "p",
      text: "Trois outils reviennent dès qu'on cherche une solution pour une marque de vêtements. J'ai relu leurs pages le 5 décembre 2026. Aucun n'a été testé sur de vraies pièces pour cet article : le tableau dit ce qu'ils annoncent et ce qu'ils facturent, pas ce qu'ils valent sur ta laine.",
    },
    {
      type: "table",
      caption: "Trois outils de mannequins virtuels, pages officielles relues le 5 décembre 2026",
      headers: ["Outil", "Ce que tu envoies", "Prix d'entrée", "Coût d'une photo portée"],
      rows: [
        ["Botika", "Flat lay, mannequin invisible ou photo produit existante", "Personal : 20 $/mois en annuel, 10 080 crédits versés d'avance", "20 crédits en 1K, 30 en 2K, 40 en 4K, 80 en Max ; vidéo de 5 s : 130 crédits"],
        ["Claid", "Photo produit (outil AI Fashion)", "50 crédits gratuits ; Essentials 9 $/mois (500 crédits), Pro 35 $/mois (2 000 crédits), en annuel", "4 crédits par génération"],
        ["Photoroom", "Photo portée ou simple flat lay", "Prix non relevé pour cet article", "Non relevé ; rendus annoncés en 2K et 4K"],
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-botika-tarifs.webp`,
      alt: "Page Pricing de Botika en facturation annuelle : trois offres, Personal à 20 dollars par mois avec 10 080 crédits versés d'avance (environ 350 photos Standard 2K), Pro à 48 dollars avec 26 400 crédits, Max à 80 dollars avec 48 000 crédits",
      caption: "Page « Pricing » de Botika, offres en facturation annuelle. Capture du 5 décembre 2026, sans accepter de cookies.",
      source: BOTIKA_PRICING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Sur la page de Botika, un détail compte plus que le prix : les mannequins exclusifs créés pour ta marque seule et la ligne « Content rights and licensing » apparaissent dans l'offre Enterprise. La page ne dit rien des droits sur les petites offres. Lis les conditions d'utilisation avant de payer.",
    },
    {
      type: "p",
      text: "Faisons le calcul pour l'atelier de Roubaix. Quarante références, quatre vues par pièce (face, dos, trois quarts, détail porté), soit 160 photos gardées. Compte autant d'essais ratés, donc 320 générations. En 2K chez Botika, il faut 9 600 crédits, qui tiennent dans les 10 080 de l'offre Personal. Chez Claid, 1 280 crédits, au-delà des 500 d'Essentials : il faut l'offre Pro pour boucler la saison en un mois.",
    },
    {
      type: "screenshot",
      src: `${IMG}-claid-tarifs.webp`,
      alt: "Page Pricing de Claid en facturation annuelle : offre Free trial avec 50 crédits, Essentials à 9 dollars par mois avec 500 crédits, Pro à 35 dollars avec 2 000 crédits et accès à la génération 2K et 4K, Business sur devis",
      caption: "Page « Pricing » de Claid, offres web en facturation annuelle. Capture du 5 décembre 2026, sans accepter de cookies.",
      source: CLAID_PRICING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "L'ordre que je suivrais, quel que soit l'outil :",
    },
    {
      type: "ol",
      items: [
        "Refais tes photos sources avant de générer quoi que ce soit. Lumière du jour ou deux softbox, fond neutre, vêtement repassé, couleur vérifiée à côté d'une charte grise. L'outil copie ce qu'il voit : une photo jaunie donne un pull jaune sur le mannequin. Pour les fonds, le [détourage par IA](/blog/detourer-supprimer-fond-ia) fait gagner du temps.",
        "Écris la fiche de tes mannequins maison. Deux ou trois personnes maximum pour toute la saison, avec âge, morphologie, coiffure et la taille qu'elles sont censées porter. Enregistre-les dans l'outil quand il le permet (Photoroom propose de sauvegarder tes propres mannequins dans son Brand Kit) pour ne pas retomber sur un visage différent à chaque fiche.",
        "Teste sur tes trois pièces les plus difficiles. Une maille torsadée, un rayé fin, un noir profond. Si l'outil rate les torsades ou fait danser les rayures, change d'outil avant d'en habiller quarante.",
        "Contrôle chaque photo contre la pièce réelle posée à côté de l'écran. Couleur, nombre de boutons, longueur des manches, position du logo, motif. Une photo qui ne passe pas ce contrôle part à la poubelle, même si elle est belle.",
        "Garde le réel là où il compte. Une vraie photo de détail matière par référence, un tableau de mesures à plat, et si possible une vraie photo portée pour les pièces phares. Le mannequin virtuel montre l'allure générale, la photo réelle prouve la matière.",
        "Affiche une mention courte sous les visuels générés, du type « Mannequin généré par IA, vêtement réel photographié ». Puis suis tes taux de retour par référence pendant deux mois : une référence qui revient beaucoup plus qu'avant a probablement une photo qui ment.",
      ],
    },
    {
      type: "screenshot",
      src: `${IMG}-photoroom-etapes.webp`,
      alt: "Section « How to use our AI fashion model generator » de la page AI Fashion Models de Photoroom : trois étapes, envoyer la photo du vêtement (photo portée ou simple flat lay), choisir le mannequin virtuel, la pose et le fond, puis télécharger l'image au format portrait, paysage ou carré",
      caption: "Page « AI Fashion Models » de Photoroom, section mode d'emploi. Capture du 5 décembre 2026, sans accepter de cookies.",
      source: PHOTOROOM_FASHION,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "> Pro Tip : photographie chaque pièce une fois sur un vrai cintre, sous la même lumière que tes flat lays. Quand le mannequin virtuel sort une longueur de manche douteuse, cette photo de contrôle tranche en dix secondes, sans ressortir la pièce du stock.",
    },
    {
      type: "p",
      text: "Les règles de base de la photo produit générée (décor inventé, produit photographié) sont détaillées dans l'article sur les [photos de produit IA](/blog/photos-produit-ia-shooting). Et si tu veux que tes mannequins bougent sur la fiche, la méthode de la [vidéo produit pour l'e-commerce](/blog/video-produit-ecommerce-ia) s'applique telle quelle à une photo portée.",
    },
    {
      type: "h2",
      id: "loi-mention",
      text: "Ce que la loi française t'oblige à afficher",
    },
    {
      type: "p",
      text: "Premier texte, souvent mal compris : l'[article L2133-2 du Code de la santé publique](" + CSP_L2133_2 + "). Il impose la mention « Photographie retouchée » sur les photos commerciales de mannequins dont la silhouette a été affinée ou épaissie par un logiciel de traitement d'image. Le non-respect est puni de 37 500 € d'amende, montant qui peut monter à 30 % des dépenses de publicité.",
    },
    {
      type: "screenshot",
      src: `${IMG}-legifrance.webp`,
      alt: "Article L2133-2 du Code de la santé publique sur Légifrance, en vigueur depuis le 1er mai 2016 : obligation de la mention « Photographie retouchée » sur les photos commerciales de mannequins dont la silhouette a été affinée ou épaissie par logiciel, amende de 37 500 euros pouvant être portée à 30 % des dépenses de publicité",
      caption: "Article L2133-2 du Code de la santé publique sur Légifrance, version en vigueur au 5 décembre 2026. Capture du 5 décembre 2026.",
      source: CSP_L2133_2,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Regarde la définition : le texte parle de mannequins « définis à l'article L. 7123-2 du code du travail », donc de personnes. Si tu passes la photo d'une vraie mannequin dans un outil IA qui lui affine la taille, tu es dedans, l'outil utilisé ne change rien. Pour un corps entièrement généré, le texte ne dit rien de clair, et la version en vigueur au 5 décembre 2026 ne mentionne pas l'intelligence artificielle. Quand la mention s'applique, l'[article R2133-5](" + CSP_R2133_5 + ") exige qu'elle soit lisible et clairement séparée du message publicitaire.",
    },
    {
      type: "p",
      text: "Deuxième texte, européen cette fois : l'[article 50 de l'AI Act](" + AI_ACT_50 + "), applicable depuis le 2 août 2026, oblige celui qui diffuse une image générée qui pourrait passer pour authentique à le signaler. Un mannequin virtuel photoréaliste sur une fiche produit coche plausiblement la case. Je ne suis pas juriste, et la question n'est pas tranchée pour ce cas précis. Une mention de six mots sous l'image coûte moins cher que la réponse.",
    },
    {
      type: "p",
      text: "Troisième point, qu'on oublie toujours : le droit de la consommation. L'[article L121-2 du Code de la consommation](" + CONSO_L121_2 + ") range parmi les pratiques commerciales trompeuses celles qui induisent en erreur sur les caractéristiques essentielles d'un produit. Le tombé et la longueur d'un vêtement en font partie, et une photo peut mentir sur les deux. La mention IA ne te protège pas d'une photo fausse.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Les erreurs qui coûtent des retours",
    },
    {
      type: "h3",
      id: "erreur-couleur",
      text: "La couleur qui glisse",
    },
    {
      type: "p",
      text: "Le pull est vert sauge, le mannequin porte un vert d'eau. À l'écran personne ne voit rien, et le client qui reçoit le colis renvoie le pull en écrivant « pas la couleur de la photo ». C'est l'erreur la plus fréquente, parce que les générateurs retouchent la lumière de toute l'image.",
    },
    {
      type: "p",
      text: "Fix concret : pose une vraie photo de la pièce à côté de chaque photo générée, sur le même écran calibré, avant validation. Si l'écart se voit, corrige la teinte ou relance. Et garde dans la fiche une photo réelle de la matière, sans retouche.",
    },
    {
      type: "h3",
      id: "erreur-tombe",
      text: "Le tombé inventé",
    },
    {
      type: "p",
      text: "Sur le mannequin virtuel, ta robe en lin tombe comme une soie lourde et s'arrête au genou. En vrai, elle froisse et s'arrête dix centimètres plus haut. Le client a acheté la photo, il reçoit la robe.",
    },
    {
      type: "p",
      text: "Fix concret : un tableau de mesures à plat dans chaque fiche (longueur totale, tour de poitrine, longueur de manche) et une phrase honnête sur la matière. Pour les pièces dont la coupe fait la vente, garde un vrai essayage, même photographié au téléphone dans l'atelier.",
    },
    {
      type: "h3",
      id: "erreur-mannequins",
      text: "Quarante fiches, quarante visages",
    },
    {
      type: "p",
      text: "Chaque pièce a été générée séparément, avec le mannequin qui sortait ce jour-là. La boutique ressemble à un catalogue de banque d'images, et la marque n'a plus de visage.",
    },
    {
      type: "p",
      text: "Fix concret : fixe deux ou trois mannequins maison dès le départ et ne les change pas de la saison. Les techniques pour garder un [personnage cohérent d'une image à l'autre](/blog/personnage-coherent-ia) servent aussi quand tu passes par un modèle généraliste plutôt que par un outil de mode.",
    },
    {
      type: "h3",
      id: "erreur-visage-reel",
      text: "Le visage emprunté",
    },
    {
      type: "p",
      text: "Tentation classique : donner au générateur la photo d'une mannequin connue ou d'une influenceuse « pour le style ». Le résultat lui ressemble, et tu vends des vêtements avec le visage de quelqu'un qui n'a rien signé.",
    },
    {
      type: "p",
      text: "Fix concret : catalogue de l'outil ou personne inventée de zéro. Si tu veux une vraie personne, fais comme H&M : un contrat, une rémunération, une durée et un périmètre écrits avant la première génération.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Par où commencer cette semaine",
    },
    {
      type: "p",
      text: "Prends tes trois pièces les plus difficiles, refais-leur une photo propre sur fond neutre, et passe-les dans l'offre gratuite de Claid ou dans les crédits d'un premier mois Botika. Pose chaque résultat à côté de la vraie pièce. Si la couleur et la maille tiennent sur ces trois-là, tu peux habiller le reste. Sinon, tu sais où l'outil casse avant d'avoir payé une saison.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprendre l'image IA qui ne ment pas sur le produit",
      text: "Dans ma formation IA gratuite, on apprend à obtenir des images réalistes, à garder le même personnage d'un visuel à l'autre et à repérer ce qui trahit une image générée. C'est ce qu'il faut savoir avant de mettre quarante références en ligne sur un mannequin qui n'existe pas.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 5 décembre 2026 les pages tarifs de Botika et de Claid, la page AI Fashion Models de Photoroom, les articles L2133-2 et R2133-5 du Code de la santé publique et l'article L121-2 du Code de la consommation sur Légifrance. Les faits sur H&M, Levi's et Mango viennent d'un article de CNN repris par ABC13 le 1er avril 2025, relu le même jour.",
        "Les captures ont été prises le même jour sans accepter de cookies, les bandeaux ont été masqués. L'atelier de Roubaix est un exemple construit : aucune photo n'a été générée et aucun outil n'a été testé sur de vraies pièces.",
      ],
      teste: ["Lecture des pages officielles citées, relevé des prix et du coût en crédits d'une photo portée"],
      nonTeste: [
        "La fidélité réelle des couleurs et des mailles sur les trois outils",
        "Les conditions d'utilisation commerciale de chaque offre",
        "Le prix de l'outil AI Fashion Models de Photoroom",
        "La position de l'administration française sur un mannequin entièrement généré",
      ],
      sources: [
        { label: "Botika, page Pricing (relue le 05/12/2026)", href: BOTIKA_PRICING },
        { label: "Claid, page Pricing (relue le 05/12/2026)", href: CLAID_PRICING },
        { label: "Photoroom, page AI Fashion Models (relue le 05/12/2026)", href: PHOTOROOM_FASHION },
        { label: "Légifrance, article L2133-2 du Code de la santé publique", href: CSP_L2133_2 },
        { label: "Légifrance, article R2133-5 du Code de la santé publique", href: CSP_R2133_5 },
        { label: "Légifrance, article L121-2 du Code de la consommation", href: CONSO_L121_2 },
        { label: "AI Act, article 50", href: AI_ACT_50 },
        { label: "CNN via ABC13, H&M et ses jumeaux numériques (01/04/2025)", href: HM_CNN },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-05 -->
