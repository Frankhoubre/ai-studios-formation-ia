import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-22";
const HF_AFF = "https://higgsfield.ai/?fpr=frank70";
const HF_PRICING = "https://higgsfield.ai/pricing";
const HF_STUDIO = "https://higgsfield.ai/cinema-studio";
const KREA_HOME = "https://www.krea.ai/";
const KREA_PRICING = "https://www.krea.ai/pricing";

export const higgsfieldVsKrea: Article = {
  title: "Higgsfield vs Krea : quel studio IA choisir en 2026 ?",
  slug: "higgsfield-vs-krea",
  description:
    "Higgsfield ou Krea au 22 décembre 2026 : prix, gratuit, Krea 3, Cinema Studio 4.0, Seedance 2.6, Unlimited et mon conseil selon ton niveau.",
  excerpt:
    "Les deux empilent désormais les mêmes modèles de pointe. Ce qui les sépare vraiment : le gratuit, le temps réel, l'upscale 22K et le prix de Seedance 2.5.",
  category: "ia-video",
  tags: ["higgsfield", "krea", "comparatif", "video ia", "image ia", "seedance 2.5"],
  date: CAPTURE,
  updatedAt: CAPTURE,
  readingTime: 10,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/higgsfield-vs-krea.webp",
  imageAlt:
    "Captures officielles de Higgsfield Cinema Studio et de l'accueil de Krea AI côte à côte, prises le 22 décembre 2026",
  keywords: [
    "higgsfield vs krea",
    "krea vs higgsfield",
    "higgsfield ou krea",
    "comparatif higgsfield krea",
    "krea prix 2026",
  ],
  relatedSlugs: ["higgsfield-guide", "krea-ai-avis", "meilleures-plateformes-ia-tout-en-un"],
  affiliate: true,
  faq: [
    {
      question: "Higgsfield ou Krea : lequel choisir pour débuter gratuitement ?",
      answer:
        "Krea, sans hésiter : son offre Free donne 100 unités par jour sans carte bancaire, avec accès au temps réel pour comprendre la lumière et le cadrage. Chez Higgsfield, le palier gratuit n'inclut ni crédit régulier ni usage commercial.",
    },
    {
      question: "Combien coûtent Higgsfield et Krea en décembre 2026 ?",
      answer:
        "Au 22 décembre 2026 : Krea affiche Basic à 5 $/mois en annuel (9 $ mensuel, 5 000 unités), Pro à 21 $/mois en annuel (42 $ barré en promo -50 %, 20 000 unités) et Max à 42 $/mois en annuel (140 $ barré -70 %, 60 000 unités). Higgsfield affiche en Europe HT Starter à 19 €/mois (270 crédits), Plus à 30 €/mois en promo annuelle (59 € mensuel au renouvellement, 1 200 crédits) et Ultra à 45 €/mois en promo annuelle (129 € mensuel, 3 000 crédits).",
    },
    {
      question: "Le plan d'entrée de Higgsfield ou Krea suffit-il pour Seedance 2.5 ?",
      answer:
        "Non pour la plupart des projets vidéo réguliers. Higgsfield Starter limite l'accès à Seedance 2.0 Fast et Mini. Chez Krea, Basic annonce environ 16 vidéos Seedance 2.5 sur des modèles vidéo sélectionnés seulement ; tous les modèles vidéo s'ouvrent à partir de Pro.",
    },
    {
      question: "Les offres Unlimited fonctionnent-elles en MCP ou CLI ?",
      answer:
        "Pas chez Higgsfield : les générations Unlimited et gratuites sont explicitement exclues de MCP/CLI, Canvas et Supercomputer. Elles servent uniquement dans l'interface web.",
    },
    {
      question: "Lequel est meilleur pour l'image et la retouche ?",
      answer:
        "Krea a l'avantage grâce à son modèle Krea 3, son rendu temps réel, ses Nodes, l'entraînement LoRA (jusqu'à 2 000 images sur Max) et l'upscale jusqu'à 22K. Higgsfield brille plutôt côté vidéo et studios clés en main (Cinema Studio 4.0, Ads Studio, Anime Studio).",
    },
  ],
  content: [
    {
      type: "p",
      text: "Si tu veux **apprendre l'image, tester gratuitement tous les jours et garder la main sur le rendu** (temps réel, Nodes, LoRA, upscale 22K), prends **Krea**. Si tu veux **enchaîner des plans vidéo cinématographiques et des pubs courtes** dans des studios prêts à l'emploi (Cinema Studio 4.0, Ads Studio, Anime Studio), prends **[Higgsfield](https://higgsfield.ai/?fpr=frank70)** (lien affilié).",
    },
    {
      type: "p",
      text: "Au 22 décembre 2026, les deux plateformes vendent presque les mêmes modèles vedettes : Seedance 2.6, Kling 4.5, Nano Banana 3 et Seedream 5.0. J'ai relevé leurs deux pages officielles le même jour, sans me connecter et sans accepter les cookies, pour trancher sur les faits plutôt que sur les slogans de Noël.",
    },
    { type: "h2", id: "verdict", text: "Higgsfield vs Krea : mon choix en deux minutes" },
    {
      type: "verdict",
      title: "Mon verdict au 22 décembre 2026",
      pourQui:
        "Les créatifs visuels qui arbitrent entre un laboratoire image+vidéo à nodes (Krea) et un studio vidéo multi-modèles orienté pubs et plans cinéma (Higgsfield).",
      forts: [
        "Krea : 100 unités gratuites par jour, temps réel, Krea 3, Krea Nodes, LoRA et upscale 22K",
        "Krea : Pro à 21 $/mois en annuel (~65 vidéos Seedance 2.5 annoncées)",
        "Higgsfield : Cinema Studio 4.0, Ads Studio et Anime Studio clés en main",
        "Higgsfield : prix affichés en euros HT depuis la France et politique de remboursement publiée",
      ],
      faibles: [
        "Krea : tarification en dollars sans mention des taxes, packs d'unités expirant à 90 jours",
        "Higgsfield : Starter à 19 € HT limité à Seedance 2.0 Fast/Mini, renouvellements plus élevés (59 € Plus, 129 € Ultra)",
        "Higgsfield : Unlimited exclu de MCP/CLI, Canvas et Supercomputer",
      ],
      verdict:
        "Pour progresser sur la lumière, la composition et l'image fixe sans payer au départ, Krea gagne nettement. Pour sortir vite des séquences vidéo stylisées ou des tests pub, Higgsfield est plus direct.",
      lien: { label: "Tester Higgsfield (lien affilié)", href: HF_AFF, sponsored: true },
    },
    { type: "h2", id: "tarifs", text: "Prix et promos relevés le 22 décembre 2026" },
    {
      type: "p",
      text: "Fin décembre oblige, les deux sites affichent d'énormes pourcentages barrés. Regarde toujours deux chiffres : le **prix promo annuel** si tu es sûr de tenir 12 mois, et le **prix mensuel sans engagement** si tu veux tester un projet.",
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-krea-krea-tarifs.webp",
      alt: "Page tarifs officielle de Krea le 22 décembre 2026 : Free 0 dollar (100 unités/jour), Basic 5 dollars en annuel au lieu de 9, Pro 21 dollars au lieu de 42, Max 42 dollars au lieu de 140",
      caption: "La grille annuelle de Krea le 22 décembre 2026 (promo jusqu'à -70 % et 7 jours Unlimited Nano Banana 3 sur Pro et Max).",
      source: KREA_PRICING,
      capturedAt: CAPTURE,
      width: 1600,
      height: 1000,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-krea-higgsfield-tarifs.webp",
      alt: "Page tarifs officielle de Higgsfield le 22 décembre 2026 en affichage Europe HT : Starter 19 euros, Plus 30 euros en promo annuelle au lieu de 59, Ultra 45 euros en promo annuelle au lieu de 129",
      caption: "La grille annuelle de Higgsfield (Europe HT) le 22 décembre 2026, avec jusqu'à 14 jours Unlimited Anime Studio sur Ultra.",
      source: HF_PRICING,
      capturedAt: CAPTURE,
      width: 1600,
      height: 1000,
    },
    {
      type: "comparison",
      caption: "Higgsfield vs Krea : offres individuelles au 22 décembre 2026",
      headers: ["Critère", "Higgsfield (Europe HT)", "Krea (USD)"],
      rows: [
        ["Gratuit", "Très limité, sans usage commercial", "100 unités / jour, sans carte bancaire"],
        ["Entrée payante", "Starter 19 €/mois (270 cr, commercial inclus)", "Basic 5 $/mois annuel (9 $ mensuel, 5 000 unités)"],
        ["Palier principal", "Plus 59 €/mois (47 € 1er mois, 30 € annuel -50 %, 1 200 cr)", "Pro 21 $/mois annuel (-50 % sur 42 $ barré, 20 000 unités)"],
        ["Palier haut", "Ultra 129 €/mois (79 € 1er mois, 45 € annuel -65 %, 3 000 cr)", "Max 42 $/mois annuel (-70 % sur 140 $ barré, 60 000 unités)"],
        ["Volume Seedance 2.5", "35 cr (720p) ou 80 cr (1080p) les 5 s ; 15 clips 1080p sur Plus", "~16 vidéos (Basic), ~65 (Pro), ~196 (Max) annoncées"],
        ["Unlimited promo", "7 j (Plus) ou 14 j (Ultra) Anime Studio + modèles image", "7 j Nano Banana 3 et Kling Image 4.0 (Pro et Max)"],
        ["Spécificités", "Cinema Studio 4.0, Ads Studio, Anime Studio", "Temps réel, Krea 3, Krea Nodes, LoRA, upscale 22K"],
        ["Exclusions / limites", "Unlimited exclu de MCP/CLI, Canvas, Supercomputer", "Top-ups valides 90 jours (ex. 24K unités à 24,95 $)"],
      ],
      source: [
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Krea Pricing", href: KREA_PRICING },
      ],
      verifieLe: CAPTURE,
      note: "Krea affiche aussi Business à 96 $/mois en annuel (80k unités, jusqu'à 50 sièges, SOC 2, SAML SSO). Higgsfield précise les prix HT pour la France ; remboursement possible sous 7 jours avec 0 crédit consommé (frais jusqu'à 6 %, maj du 16 déc. 2026).",
    },
    { type: "h2", id: "interface", text: "Deux expériences de travail différentes" },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-krea-krea-accueil.webp",
      alt: "Écran d'accueil de Krea AI le 22 décembre 2026 montrant le menu Image, Video, Enhancer, Ad Studio, Edit, Motion et la bannière Krea + Claude Opus 5.6",
      caption: "Krea met en avant la boîte à outils créative complète (Image, Video, Enhancer, Motion) et ses connecteurs MCP.",
      source: KREA_HOME,
      capturedAt: CAPTURE,
      width: 1600,
      height: 1000,
    },
    {
      type: "screenshot",
      src: "/images/articles/higgsfield-vs-krea-higgsfield-studio.webp",
      alt: "Interface de Higgsfield Cinema Studio sur higgsfield.ai capturée le 22 décembre 2026 sans connexion",
      caption: "Higgsfield concentre l'expérience sur la caméra, les réglages de plan et le bouton de génération direct (80 crédits pour 5 s en 1080p sur Cinema Studio 4.0).",
      source: HF_STUDIO,
      capturedAt: CAPTURE,
      width: 1600,
      height: 1000,
    },
    {
      type: "p",
      text: "Sur **Krea**, tu progresses très vite sur l'œil : tu passes du dessin temps réel à l'upscale 22K, puis tu chaînes tes étapes dans Krea Nodes. Si tu veux créer un univers visuel cohérent en image fixe (photo produit, illustration, direction artistique), c'est une base solide.",
    },
    {
      type: "p",
      text: "Sur **Higgsfield**, l'approche est orientée résultat vidéo immédiat : tu ouvres Cinema Studio 4.0, Ads Studio ou Anime Studio et tu sors un plan cinématique ou une variation pub en quelques clics. Si tu veux revoir chaque coût unitaire en détail, relis aussi [notre guide complet des crédits Higgsfield](/blog/higgsfield-guide) et [notre avis détaillé sur Krea AI](/blog/krea-ai-avis).",
    },
    { type: "h2", id: "qui-choisir", text: "Le bon choix selon ton parcours" },
    {
      type: "ul",
      items: [
        "**Tu débutes avec un petit budget :** commence sur Krea gratuit (100 unités/jour) pour apprendre la lumière et le cadrage avant de payer quoi que ce soit.",
        "**Tu fais surtout de l'image, du branding, de l'upscale ou du LoRA :** Krea Pro (21 $/mois en annuel) offre beaucoup de levier.",
        "**Tu produis des pubs vidéo, des micro-dramas ou des plans cinématiques chaque semaine :** Higgsfield Plus (30 € HT/mois en promo annuelle, ou 47 € le 1er mois pour tester sans engagement).",
        "**Tu hésites encore entre 6 outils :** jette un œil au [panorama des plateformes IA tout-en-un](/blog/meilleures-plateformes-ia-tout-en-un).",
      ],
    },
    {
      type: "p",
      text: "Et si tu veux aller au-delà du plan isolé pour **écrire un scénario, bâtir un storyboard complet et garder tes personnages d'un bout à l'autre**, j'ai cofondé [ScreenWeaver](https://www.screenweaver.ai/fr) : l'éditeur de scénario est gratuit, et tu peux même y connecter tes crédits Higgsfield via OAuth sur les offres Auteur et Studio.",
    },
    {
      type: "cta",
      variant: "screenweaver",
      destination: "storyboard",
      title: "Passe du plan isolé à un film structuré",
      text: "Écris ton scénario gratuitement, valide le storyboard plan par plan et connecte tes crédits Higgsfield si tu as déjà un abonnement.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Relevé réalisé le 22 décembre 2026 dans Chrome (Playwright, cookies non essentiels refusés), sans compte ni achat, sur higgsfield.ai/pricing, higgsfield.ai/cinema-studio, krea.ai et krea.ai/pricing.",
        "Transparence : les liens vers Higgsfield sont des liens affiliés (sans surcoût pour toi) et je suis cofondateur de ScreenWeaver. Aucune génération lancée lors de ce relevé : pas de duel visuel subjectif sur un prompt commun.",
      ],
      teste: ["Grilles tarifaires officielles, remises affichées, modèles listés et captures publiques du 22/12/2026"],
      nonTeste: [
        "Qualité comparée d'un même prompt entre Krea et Higgsfield",
        "Temps d'attente exact en file Unlimited aux heures de pointe",
        "Consommation réelle en unités de chaque résolution chez Krea après connexion",
      ],
      sources: [
        { label: "Higgsfield Pricing", href: HF_PRICING },
        { label: "Higgsfield Cinema Studio", href: HF_STUDIO },
        { label: "Krea Accueil", href: KREA_HOME },
        { label: "Krea Pricing", href: KREA_PRICING },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-22 -->
