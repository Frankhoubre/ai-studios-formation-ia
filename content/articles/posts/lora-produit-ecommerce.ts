import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-13";
const IMG = "/images/articles/lora-produit-ecommerce";
const FAL_KLEIN_TRAINER = "https://fal.ai/models/blackforestlabs/flux-3/klein/base/trainer";
const FAL_FLUX2_TRAINER = "https://fal.ai/models/fal-ai/flux-2-trainer";
const FAL_GUIDE = "https://fal.ai/learn/devs/how-to-fine-tune-flux-with-the-api";
const BFL_KLEIN_TRAINING = "https://docs.bfl.ai/flux_2/flux2_klein_training";
const BFL_EDITING = "https://docs.bfl.ai/flux_2/flux2_image_editing";
const HF_KLEIN_4B = "https://huggingface.co/black-forest-labs/FLUX.2-klein-base-4B";
const HF_KLEIN_9B = "https://huggingface.co/black-forest-labs/FLUX.2-klein-base-9B";
const AI_TOOLKIT = "https://github.com/ostris/ai-toolkit";
const CONSO_L121_2 = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563114";

const FAQ = [
  {
    question: "Combien de photos faut-il pour entraîner un LoRA produit ?",
    answer:
      "Les entraîneurs ne donnent pas de chiffre propre aux produits. Sur fal, l'entraîneur FLUX.1 rapide accepte 4 images au minimum et l'entraîneur FLUX.2 en demande au moins 10. Pour un objet, je vise 15 à 25 vraies photos du produit, sous des angles, des fonds et des lumières différents. Vingt photos variées valent mieux que cinquante prises sur la même table.",
  },
  {
    question: "Combien coûte l'entraînement d'un LoRA produit ?",
    answer:
      "Sur fal, l'entraîneur FLUX 3 Image Klein est facturé 0,0043 dollar par pas, soit 4,30 dollars pour les 1 000 pas par défaut. Tester trois durées (500, 1 000 et 2 000 pas) revient à 15,05 dollars selon le guide de fal. En local avec FLUX.2 klein base 4B, l'entraînement ne coûte que l'électricité, mais il faut une carte d'environ 12 à 13 Go de mémoire vidéo.",
  },
  {
    question: "Faut-il un LoRA ou suffit-il de donner des images de référence ?",
    answer:
      "Pour quelques visuels, les images de référence suffisent : FLUX.2 accepte jusqu'à 8 images via l'API et 10 dans son playground, sans entraînement. Le LoRA devient rentable quand tu dois produire des centaines de visuels du même produit, ou quand l'étiquette, le logo, les coutures et les proportions doivent rester exacts d'une image à l'autre.",
  },
  {
    question: "Puis-je vendre des visuels faits avec un LoRA entraîné sur FLUX.2 klein ?",
    answer:
      "Avec FLUX.2 klein base 4B, oui : le modèle est sous licence Apache 2.0 et sa fiche Hugging Face précise que les sorties peuvent servir à des fins commerciales. La version 9B est sous licence FLUX Non-Commercial, plus restrictive. FLUX 3 Image Klein a sa propre licence : lis-la sur la fiche du modèle avant un usage commercial.",
  },
  {
    question: "Pourquoi mon LoRA produit recopie toujours le même fond ?",
    answer:
      "Parce que le fond était le même sur toutes tes photos d'entraînement. Le LoRA apprend tout ce qui revient d'une image à l'autre, et un fond répété devient une partie du produit pour lui. Refais une partie des photos sur d'autres supports et décris le fond dans chaque légende pour qu'il reste une variable.",
  },
  {
    question: "Une photo produit générée par IA peut-elle poser un problème légal ?",
    answer:
      "Oui si elle trompe l'acheteur. L'article L121-2 du Code de la consommation range parmi les pratiques commerciales trompeuses celles qui induisent en erreur sur les caractéristiques essentielles d'un produit. Une couleur fausse, une taille exagérée ou une étiquette inventée peuvent entrer dans ce cas. Compare toujours le visuel final à une vraie photo du produit.",
  },
];

export const loraProduitEcommerce: Article = {
  title: "LoRA produit : des visuels e-commerce fidèles",
  slug: "lora-produit-ecommerce",
  description:
    "Entraîner un LoRA produit pour ta boutique : quand il bat les images de référence, quel modèle choisir selon sa licence, la méthode en 7 étapes et les prix.",
  excerpt:
    "Un LoRA produit garde l'étiquette, le logo et les proportions de ton article sur des centaines de visuels. À condition de choisir un modèle que tu as le droit d'utiliser et de photographier ton produit comme il faut.",
  category: "ia-image",
  tags: ["lora", "lora produit", "e-commerce", "photo produit ia", "flux 2 klein", "fal"],
  date: "2026-12-13",
  updatedAt: "2026-12-13",
  readingTime: 11,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/lora-produit-ecommerce.webp",
  imageAlt:
    "Petit moulin à huile provençal à midi : un jeune homme roux en tablier vert photographie au smartphone sur trépied une bouteille d'huile d'olive posée sur un plateau tournant, pendant qu'une femme aux cheveux blancs entoure au crayon rouge des tirages de la même bouteille étalés sur la table",
  keywords: [
    "lora produit",
    "entraîner lora produit",
    "lora e-commerce",
    "visuels produit ia fidèles",
    "flux klein lora",
  ],
  relatedSlugs: ["lora-entrainer-style-visage", "photos-produit-ia-shooting", "prompts-photo-produit"],
  faq: FAQ,
  howTo: {
    name: "Entraîner un LoRA produit pour des visuels e-commerce",
    totalTime: "PT3H",
    steps: [
      {
        name: "Photographier le vrai produit",
        text: "Prends 15 à 25 photos nettes du produit réel sous plusieurs angles, sur plusieurs fonds et sous plusieurs lumières, avec quelques gros plans de l'étiquette.",
        anchor: "etape-photos",
      },
      {
        name: "Nettoyer le jeu d'images",
        text: "Écarte les photos floues et les doublons, recadre les bordures et les filigranes, garde le produit entier et lisible.",
      },
      {
        name: "Choisir un mot déclencheur",
        text: "Invente un mot qui ne veut rien dire pour le modèle, par exemple OLVBTL, et utilise-le dans chaque légende.",
        anchor: "etape-declencheur",
      },
      {
        name: "Écrire les légendes",
        text: "Pour chaque photo, un fichier texte du même nom qui décrit le fond, la lumière et l'angle, avec le mot déclencheur à la place du produit.",
      },
      {
        name: "Lancer trois entraînements",
        text: "Entraîne le même jeu à 500, 1 000 et 2 000 pas, en 1024 pixels, pour comparer ensuite.",
        anchor: "etape-entrainement",
      },
      {
        name: "Passer la grille de test",
        text: "Génère les quatre mêmes visuels avec chaque version et compare l'étiquette, les proportions et la couleur à une vraie photo.",
        anchor: "etape-test",
      },
      {
        name: "Produire et contrôler",
        text: "Produis tes visuels avec la meilleure version, zoome sur l'étiquette de chaque image et écarte celles qui s'éloignent du vrai produit.",
      },
    ],
  },
  content: [
    {
      type: "p",
      text: "**Tu génères ta bouteille sur une table de pique-nique et l'étiquette ressort avec trois lettres inventées.** Sur la suivante, le bouchon a changé de couleur. Sur un moodboard, personne ne le verra. Sur une fiche produit, le client compare avec le colis qu'il reçoit.",
    },
    {
      type: "p",
      text: "Je te montre quand un LoRA produit vaut l'effort (souvent, de simples images de référence suffisent), quel modèle entraîner selon ce que dit sa licence, combien ça coûte, et la méthode en sept étapes pour qu'il apprenne ton produit sans apprendre ta table de cuisine avec.",
    },
    {
      type: "p",
      text: "Si tu n'as jamais entraîné de LoRA, lis d'abord [le principe d'un LoRA de style ou de visage](/blog/lora-entrainer-style-visage) : ici, on s'occupe d'un objet, et un objet se piège autrement qu'un visage.",
    },
    {
      type: "h2",
      id: "core-concepts",
      text: "Ce qu'un LoRA produit apprend vraiment",
    },
    {
      type: "h3",
      id: "tout-ce-qui-revient",
      text: "Il retient tout ce qui revient d'une photo à l'autre",
    },
    {
      type: "p",
      text: "Un LoRA est un petit fichier qui s'ajoute à un gros modèle d'image et lui apprend un concept nouveau. Pour un produit, ce concept, c'est ta bouteille, ton sac ou ta tasse, avec ses détails exacts.",
    },
    {
      type: "p",
      text: "Le piège, c'est qu'il n'a aucun moyen de savoir où s'arrête le produit. Il apprend tout ce qui se répète. Le guide de fal publié le 31 octobre 2026 par Monsieur Jim Cai le dit simplement : si toutes tes photos ont le même fond, le LoRA reproduit le fond. **Tu dois donc faire varier tout ce que tu ne veux pas qu'il apprenne** : le support, la lumière, l'angle, les objets autour.",
    },
    {
      type: "h3",
      id: "lora-ou-reference",
      text: "LoRA ou images de référence : où passe la limite",
    },
    {
      type: "p",
      text: "Avant d'entraîner quoi que ce soit, pose-toi la question du volume. Les modèles récents savent déjà reprendre un objet à partir de photos, sans entraînement. La [documentation de FLUX.2](" + BFL_EDITING + ") indique qu'on peut donner jusqu'à 8 images de référence via l'API et jusqu'à 10 dans le playground.",
    },
    {
      type: "screenshot",
      src: `${IMG}-bfl-multiref.webp`,
      alt: "Documentation de Black Forest Labs, page FLUX.2 Image Editing : sous le titre, une phrase annonce le multi-référence jusqu'à 10 images et une sortie jusqu'à 4 mégapixels, puis un paragraphe précise jusqu'à 8 images via l'API et 10 dans le playground",
      caption: "Documentation officielle de Black Forest Labs, page FLUX.2 Image Editing. Capture du 13 décembre 2026.",
      source: BFL_EDITING,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pour dix visuels d'une nouveauté, je m'arrêterais là : tu donnes trois bonnes photos du produit, tu décris la scène, tu tries. Le LoRA devient rentable dans deux cas, et le guide de fal cite les mêmes : quand tu dois sortir des centaines de visuels du même produit, et quand les détails exacts comptent, à savoir le texte de l'étiquette, la place du logo, les coutures, les proportions.",
    },
    {
      type: "screenshot",
      src: `${IMG}-fal-guide.webp`,
      alt: "Page du guide de fal intitulée How to Fine-Tune FLUX With an API: When It Pays, Which Model, What It Costs, signée Jim Cai, publiée le 31 octobre 2026, avec un sommaire qui commence par The problems fine-tuning solves et Do you need to fine-tune at all",
      caption: "Guide de fal, « How to Fine-Tune FLUX With an API », publié le 31 octobre 2026. Capture du 13 décembre 2026.",
      source: FAL_GUIDE,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Si tu en es encore au stade de la mise en scène, commence par [remplacer un shooting produit par l'IA](/blog/photos-produit-ia-shooting) avec des références. Tu reviendras au LoRA quand le catalogue grossira.",
    },
    {
      type: "h2",
      id: "choisir-modele",
      text: "Quel modèle entraîner pour une boutique",
    },
    {
      type: "p",
      text: "Pour vendre, la question qui tranche est la licence du modèle de base, avant même la qualité. Un LoRA hérite des règles du modèle sur lequel tu l'entraînes. J'ai relu les fiches le 13 décembre 2026, voici ce qu'elles disent.",
    },
    {
      type: "table",
      caption: "Modèles de base pour un LoRA produit, fiches relues le 13 décembre 2026",
      headers: ["Modèle", "Où l'entraîner", "Licence", "Matériel ou prix"],
      rows: [
        ["FLUX.2 klein base 4B", "En local (AI Toolkit) ou en ligne", "Apache 2.0, sorties utilisables commercialement", "Carte de 12 Go selon Black Forest Labs, environ 13 Go selon la fiche Hugging Face"],
        ["FLUX 3 Image Klein base", "fal, entraîneur officiel", "Licence propre à lire avant usage commercial", "0,0043 $ par pas, 4,30 $ pour 1 000 pas"],
        ["FLUX.2 [dev]", "fal, entraîneur FLUX.2", "FLUX Non-Commercial (fiche Hugging Face)", "6,40 $ pour 1 000 pas"],
        ["FLUX.2 klein base 9B", "En local", "FLUX Non-Commercial", "Carte de 22 Go selon Black Forest Labs"],
      ],
    },
    {
      type: "p",
      text: "Mon choix pour une boutique qui démarre : **FLUX.2 klein base 4B**. La [fiche Hugging Face du modèle](" + HF_KLEIN_4B + ") affiche la licence Apache 2.0 et précise que les sorties peuvent servir à des fins commerciales. Black Forest Labs recommande d'ailleurs la version 4B à la plupart des gens pour son matériel plus léger, et ses modèles « base » pour l'entraînement.",
    },
    {
      type: "p",
      text: "Les licences FLUX Non-Commercial sont plus délicates. Celle de la version 9B autorise l'usage commercial des images générées, sous conditions, tout en interdisant l'usage du modèle à des fins commerciales ou de production. Les deux clauses cohabitent dans le même texte. Pour une boutique, je n'irais pas m'y frotter sans avis juridique, puisque la 4B évite la question.",
    },
    {
      type: "screenshot",
      src: `${IMG}-hf-licence.webp`,
      alt: "Fiche Hugging Face du modèle black-forest-labs/FLUX.2-klein-base-4B, avec en haut les étiquettes Image-to-Image, Diffusers, text-to-image, image-editing et License: apache-2.0, une grille d'images d'exemple et le panneau de droite indiquant 4B params",
      caption: "Fiche Hugging Face de FLUX.2-klein-base-4B, étiquette de licence apache-2.0 en haut à droite. Capture du 13 décembre 2026.",
      source: HF_KLEIN_4B,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "Pas de carte graphique ? L'entraîneur FLUX 3 Image Klein de fal se pilote depuis le navigateur : tu glisses tes photos ou un fichier .zip, tu remplis le mot déclencheur, tu lances. Sa page le présente comme un moyen d'apprendre au modèle « un sujet, un produit ou un style » et affiche une pastille Commercial use. Lis quand même la licence de FLUX 3 Image Klein sur la fiche du modèle chez Black Forest Labs, qui a ses propres conditions.",
    },
    {
      type: "screenshot",
      src: `${IMG}-fal-trainer.webp`,
      alt: "Page de l'entraîneur blackforestlabs/flux-3/klein/base/trainer sur fal : sous-titre Fine-tune FLUX 3 Image Klein with your own images to teach it a subject, a product or a style, pastilles Training et Commercial use, zone d'ajout d'images ou de fichier zip et champ Trigger Phrase",
      caption: "Entraîneur LoRA FLUX 3 Image Klein sur fal, onglet Playground. Capture du 13 décembre 2026.",
      source: FAL_KLEIN_TRAINER,
      capturedAt: CAPTURE,
      width: 1280,
      height: 800,
    },
    {
      type: "p",
      text: "En local, l'outil le plus simple à mes yeux reste [AI Toolkit](" + AI_TOOLKIT + "), sous licence MIT, avec une interface graphique. Sa page liste FLUX.2 klein base 4B et 9B, FLUX 3 Image Klein base et les modèles Qwen-Image parmi ceux qu'il sait entraîner. Si tu travailles déjà dans [ComfyUI](/blog/comfyui-workflow-nodal-debutant), le fichier .safetensors obtenu se charge comme n'importe quel LoRA.",
    },
    {
      type: "h2",
      id: "practical-workflow",
      text: "Entraîner un LoRA produit en 7 étapes",
    },
    {
      type: "p",
      text: "Pour rendre ça concret, prenons un exemple construit pour l'article : un petit moulin qui vend son huile d'olive en ligne, une bouteille ambrée de 50 cl avec une étiquette papier dessinée à la main. Le moulin veut 300 visuels pour son site, ses réseaux et deux marketplaces. Avec ce volume, et une étiquette qui doit rester lisible, le LoRA se justifie.",
    },
    {
      type: "ol",
      items: [
        "**Photographier le vrai produit.** 15 à 25 photos au smartphone suffisent si elles sont nettes. Face, trois quarts, profil, dos, dessus, puis quatre ou cinq gros plans de l'étiquette. Black Forest Labs conseille de varier les angles et les lumières et d'éviter les fonds répétitifs.",
        "**Nettoyer le jeu.** Écarte les photos floues et les quasi-doublons, recadre les bordures et les filigranes, comme le recommande fal. Le produit doit être entier sur la plupart des images.",
        "**Choisir un mot déclencheur.** Un mot qui ne veut rien dire pour le modèle, comme OLVBTL. Un mot réel (« bouteille ») le pousserait à mélanger ta bouteille avec toutes les bouteilles qu'il connaît.",
        "**Écrire les légendes.** Un fichier .txt par image, du même nom que la photo. La règle de Black Forest Labs : décrire tout ce qui est visible, sauf le concept à apprendre. Exemple : « photo of OLVBTL on a slate tile, lemons around, soft side light from the left, three-quarter view ».",
        "**Lancer trois entraînements.** Même jeu, trois durées : 500, 1 000 et 2 000 pas, en 1024 pixels. Black Forest Labs conseille une résolution plus haute si tu veux garder les détails fins, utile pour une étiquette.",
        "**Passer la grille de test.** Avec chaque version, génère les quatre mêmes images : packshot sur fond blanc, scène d'ambiance, gros plan de l'étiquette, produit tenu en main. Pose une vraie photo à côté et compare.",
        "**Produire et contrôler.** Garde la version qui respecte l'étiquette sans figer le produit dans une seule pose, produis par lots et zoome sur chaque étiquette avant publication.",
      ],
    },
    {
      type: "h3",
      id: "etape-photos",
      text: "Les photos d'entraînement décident de tout",
    },
    {
      type: "p",
      text: "Sur les étapes 1 et 2, ne lésine pas. Pose la bouteille sur une planche, puis sur du lin, une ardoise, une nappe, un rebord de fenêtre. Change d'heure. Les quatre fonds différents comptent plus que les vingt photos. Un fond identique sur tout le jeu, et ton LoRA ne saura plus sortir la bouteille de sa planche.",
    },
    {
      type: "h3",
      id: "etape-declencheur",
      text: "Le mot déclencheur et les légendes",
    },
    {
      type: "p",
      text: "Sur fal, chaque image peut avoir son fichier texte. Celles qui n'en ont pas reçoivent la phrase déclencheur, obligatoire dans ce cas selon la page de l'entraîneur. Je préfère écrire les légendes à la main : vingt lignes, dix minutes, et le fond reste une variable que tu pourras changer au prompt.",
    },
    {
      type: "h3",
      id: "etape-entrainement",
      text: "Les pas et le budget",
    },
    {
      type: "p",
      text: "L'entraîneur FLUX 3 Image Klein de fal accepte de 100 à 10 000 pas, 1 000 par défaut. Black Forest Labs donne 1 500 à 3 000 pas pour un personnage et 1 500 à 2 500 pour un style, sans chiffre pour un objet. Comme personne ne peut te dire à l'avance la bonne durée pour ta bouteille, tu la mesures avec trois versions et la même grille de test.",
    },
    {
      type: "p",
      text: "Côté argent, le guide de fal fait le calcul : le balayage 500, 1 000 et 2 000 pas sur Klein coûte 15,05 dollars. Un entraînement de 1 000 pas plus 1 000 images d'un mégapixel revient à 16,30 dollars sur l'endpoint LoRA distillé (0,012 dollar par mégapixel) et à 39,30 dollars sur l'endpoint base (0,035 dollar). Pour les 300 visuels du moulin, le poste entraînement plus génération se compte donc en dizaines de dollars. Le temps passé sur les photos de départ pèsera plus lourd que la facture.",
    },
    {
      type: "h3",
      id: "etape-test",
      text: "La grille de test",
    },
    {
      type: "p",
      text: "Les quatre prompts de test ne changent jamais d'une version à l'autre, la seed non plus. Tu regardes trois choses : l'étiquette (lettres, mise en page, couleurs), les proportions (le col, l'épaule de la bouteille, le bouchon) et la couleur de l'huile. Une version qui sort la bonne étiquette uniquement de face a trop appris la pose : prends la précédente. Pour écrire les scènes, tu peux partir de [mes prompts de photo produit](/blog/prompts-photo-produit).",
    },
    {
      type: "p",
      text: "> Pro Tip : garde quatre photos réelles du produit hors de l'entraînement. Elles te servent de témoin pour la grille de test : si le LoRA n'a jamais vu ces images et que tes visuels générés tiennent la comparaison côte à côte, il a bien appris le produit.",
    },
    {
      type: "h2",
      id: "trench-warfare",
      text: "Là où un LoRA produit déraille",
    },
    {
      type: "h3",
      id: "erreur-fond",
      text: "Le fond colle au produit",
    },
    {
      type: "p",
      text: "Tu demandes la bouteille sur une plage et elle arrive avec sa planche en chêne sous le pied. Toutes tes photos avaient été prises au même endroit, et les légendes ne parlaient pas du fond.",
    },
    {
      type: "p",
      text: "Fix concret : refais au moins la moitié des photos sur d'autres supports, décris le fond dans chaque légende et relance un entraînement. Corriger au prompt ne tiendra pas sur 300 images.",
    },
    {
      type: "h3",
      id: "erreur-etiquette",
      text: "L'étiquette est presque juste",
    },
    {
      type: "p",
      text: "De loin, c'est ta bouteille. À 200 %, une lettre a sauté, le millésime a changé ou la petite illustration a perdu un rameau. C'est le défaut le plus dangereux, parce qu'il passe la relecture rapide.",
    },
    {
      type: "p",
      text: "Fix concret : ajoute des gros plans nets de l'étiquette au jeu, entraîne en 1024 pixels au minimum, et contrôle chaque visuel au zoom. Pour les packshots principaux de la fiche, je garderais de vraies photos.",
    },
    {
      type: "h3",
      id: "erreur-surapprentissage",
      text: "Le produit ne sait plus bouger",
    },
    {
      type: "p",
      text: "La version à 2 000 pas sort une étiquette parfaite, mais toujours de face, toujours avec le même reflet, et refuse qu'on tienne la bouteille en main. Le LoRA a appris tes photos par cœur.",
    },
    {
      type: "p",
      text: "Fix concret : redescends à la version précédente de ton balayage. Si aucune ne convient, le problème vient du jeu : ajoute des angles manquants plutôt que des pas.",
    },
    {
      type: "h3",
      id: "erreur-trop-belle",
      text: "Le visuel est plus beau que le produit",
    },
    {
      type: "p",
      text: "Le LoRA a doré l'huile, allongé la bouteille, rendu le verre plus épais. Le client reçoit autre chose que ce qu'il a vu. L'[article L121-2 du Code de la consommation](" + CONSO_L121_2 + ") range parmi les pratiques commerciales trompeuses celles qui induisent en erreur sur les caractéristiques essentielles d'un produit.",
    },
    {
      type: "p",
      text: "Fix concret : sur chaque fiche, au moins une vraie photo, et chaque visuel généré comparé au produit réel pour la couleur, la contenance et les proportions. Un visuel qui ne ressemble pas au produit reste dans le dossier.",
    },
    {
      type: "h2",
      id: "par-ou-commencer",
      text: "Ce week-end, vingt photos",
    },
    {
      type: "p",
      text: "Prends ton produit le plus vendu, fais vingt photos sur quatre fonds différents, écris vingt légendes et lance un premier entraînement à 1 000 pas. Si ta grille de test tient face aux quatre photos témoins, tu as un outil pour tout ton catalogue. Sinon, tu sauras exactement quoi rephotographier. Et pour la suite, le même produit peut [passer en vidéo pour ta boutique](/blog/video-produit-ecommerce-ia).",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Des visuels qui ressemblent à ce que tu vends",
      text: "Dans ma formation IA gratuite, on travaille la direction artistique, les références et la cohérence d'un visuel à l'autre. Ce sont les mêmes réflexes qui font qu'un LoRA produit sort des images vendables.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "J'ai relu le 13 décembre 2026 la page de l'entraîneur FLUX 3 Image Klein et celle de l'entraîneur FLUX.2 sur fal, le guide de fal « How to Fine-Tune FLUX With an API » (Monsieur Jim Cai, 31 octobre 2026), les pages FLUX.2 [klein] Training et FLUX.2 Image Editing de la documentation de Black Forest Labs, les fiches Hugging Face de FLUX.2-klein-base-4B et 9B, la page GitHub d'AI Toolkit et l'article L121-2 du Code de la consommation. Les captures ont été prises le même jour.",
        "Aucun LoRA n'a été entraîné pour écrire cet article : le nombre de photos conseillé pour un objet (15 à 25) est mon avis, les entraîneurs ne donnent pas de chiffre propre aux produits. Le moulin à huile est un exemple construit. Je ne suis pas juriste : pour une licence ou une fiche produit sensible, fais vérifier.",
      ],
      teste: ["Lecture des pages d'entraîneurs, de documentation et de licence citées", "Lecture du guide de coûts de fal"],
      nonTeste: [
        "Entraînement réel d'un LoRA produit et qualité des rendus",
        "Fidélité comparée de FLUX.2 klein 4B et FLUX 3 Image Klein sur une étiquette",
        "Temps d'entraînement local sur une carte de 12 à 16 Go",
      ],
      sources: [
        { label: "fal, entraîneur FLUX 3 Image Klein LoRA", href: FAL_KLEIN_TRAINER },
        { label: "fal, entraîneur FLUX.2", href: FAL_FLUX2_TRAINER },
        { label: "fal, How to Fine-Tune FLUX With an API (31/10/2026)", href: FAL_GUIDE },
        { label: "Black Forest Labs, FLUX.2 [klein] Training", href: BFL_KLEIN_TRAINING },
        { label: "Black Forest Labs, FLUX.2 Image Editing", href: BFL_EDITING },
        { label: "Hugging Face, FLUX.2-klein-base-4B", href: HF_KLEIN_4B },
        { label: "Hugging Face, FLUX.2-klein-base-9B", href: HF_KLEIN_9B },
        { label: "GitHub, ostris/ai-toolkit", href: AI_TOOLKIT },
        { label: "Légifrance, article L121-2 du Code de la consommation", href: CONSO_L121_2 },
      ],
    },
    { type: "h2", id: "faq", text: "FAQ" },
    ...FAQ.flatMap((item, i) => [
      { type: "h3" as const, id: `faq-${i + 1}`, text: item.question },
      { type: "p" as const, text: item.answer },
    ]),
  ],
};

// <!-- PUBLICATION DATE: 2026-12-13 -->
