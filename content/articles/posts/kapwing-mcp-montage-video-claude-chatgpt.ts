import type { Article } from "@/lib/types/article";

const CAPTURE = "2026-12-09";
const IMG = "/images/articles/kapwing-mcp-montage-video-claude-chatgpt";
const KAP = "https://www.kapwing.com/mcp";
const NI = "https://www.netinfluencer.com/kapwing-connects-its-video-editor-to-claude-and-chatgpt-giving-creators-the-final-edit/";

export const kapwingMcpMontageVideoClaudeChatgpt: Article = {
  title: "Kapwing dans Claude et ChatGPT : l'IA monte, tu finis",
  slug: "kapwing-mcp-montage-video-claude-chatgpt",
  description:
    "Kapwing branche son éditeur vidéo à Claude et ChatGPT : l'agent sous-titre, traduit et double, toi tu finis le montage. Comment ça marche, et ce que ça coûte.",
  excerpt:
    "Avec son connecteur MCP, Kapwing laisse Claude ou ChatGPT importer tes rushs, sous-titrer, traduire et doubler tes vidéos, puis te rend la main pour les retouches. Le fonctionnement, le prix en crédits, et comment t'en servir sans perdre le contrôle.",
  category: "business-creatif",
  tags: ["Actualités IA", "kapwing", "mcp", "montage vidéo", "doublage ia"],
  date: "2026-12-09",
  updatedAt: "2026-12-09",
  news: true,
  publishedTime: "10:00",
  readingTime: 5,
  author: { name: "Frank Houbre", url: "https://www.ai-studios.fr" },
  image: "/images/articles/kapwing-mcp-montage-video-claude-chatgpt.webp",
  imageAlt:
    "Un créateur vidéo à son bureau devant un écran large partagé en deux : une conversation avec un assistant IA à gauche, une timeline de montage avec des clips et des sous-titres à droite, un anneau lumineux en arrière-plan",
  keywords: ["kapwing mcp", "kapwing claude", "kapwing chatgpt", "montage vidéo ia", "doublage vidéo ia"],
  relatedSlugs: ["instagram-edits-mac-mcp-agents-ia", "doublage-traduction-video-ia", "sous-titres-automatiques-ia-video"],
  faq: [
    {
      question: "Qu'est-ce que le MCP de Kapwing ?",
      answer:
        "Un connecteur qui relie Claude ou ChatGPT à ton compte Kapwing, via le Model Context Protocol. Ton agent peut importer des vidéos, sous-titrer, traduire, doubler et récupérer tes exports.",
    },
    {
      question: "Est-ce gratuit ?",
      answer:
        "Le connecteur marche sur tous les plans Kapwing, gratuit compris, sans frais en plus. Mais chaque action consomme les crédits de ton plan, et le compte gratuit n'en a que 10, selon Net Influencer.",
    },
    {
      question: "Que permettent 10 crédits ?",
      answer:
        "Environ 10 minutes de transcription, 5 minutes de traduction ou 30 secondes de doublage, selon les chiffres donnés par Kapwing à Net Influencer le 7 décembre 2026.",
    },
    {
      question: "Comment l'installer dans Claude ?",
      answer:
        "Dans Réglages puis Connecteurs, ajoute un connecteur personnalisé nommé Kapwing avec l'adresse https://www.kapwing.com/mcp, puis connecte-toi à ton compte Kapwing. Même principe dans ChatGPT.",
    },
    {
      question: "Mes vidéos servent-elles à entraîner l'IA ?",
      answer:
        "Kapwing écrit sur sa page MCP qu'il ne partage pas tes données et ne les utilise pas pour entraîner des modèles d'IA. L'accès se fait par ton propre compte, projet par projet.",
    },
    {
      question: "Faut-il encore monter soi-même ?",
      answer:
        "Oui, et c'est voulu. L'agent livre un premier jet dans ton espace Kapwing, et tu fais les retouches dans l'éditeur avant d'exporter.",
    },
  ],
  content: [
    {
      type: "p",
      text: "**Kapwing a branché son éditeur vidéo sur Claude et ChatGPT : tu demandes à l'agent d'importer tes rushs, de sous-titrer, de traduire ou de doubler, et le projet arrive dans ton espace Kapwing pour les retouches.** Net Influencer a raconté les coulisses de ce connecteur le 7 décembre 2026, avec un chiffre qui m'a surpris : 65 % de ceux qui l'ont utilisé en un mois n'avaient jamais touché à Kapwing.",
    },
    {
      type: "p",
      text: "Je m'appuie sur [l'article de Net Influencer du 7 décembre 2026](" + NI + ") et sur [la page officielle du MCP de Kapwing](" + KAP + "), lus le 9 décembre. Les chiffres d'usage viennent de Kapwing, cités par Net Influencer.",
    },
    { type: "h2", id: "quoi", text: "Ce que fait le connecteur" },
    {
      type: "screenshot",
      src: `${IMG}-officiel.webp`,
      alt: "Page officielle Kapwing MCP : Your video workspace, inside any AI agent, avec les boutons Add to Claude et Add to ChatGPT et l'adresse du connecteur https://www.kapwing.com/mcp",
      caption: "La page officielle du MCP de Kapwing, capturée le 9 décembre 2026.",
      source: KAP,
      capturedAt: CAPTURE,
      width: 1280,
      height: 666,
    },
    {
      type: "p",
      text: "Le MCP (Model Context Protocol) est la prise qui permet à un assistant IA d'utiliser un logiciel à ta place. Celui de Kapwing donne à Claude ou ChatGPT l'accès à tes projets. Selon la page officielle, l'agent peut :",
    },
    {
      type: "ul",
      items: [
        "**Importer** un fichier, un lien ou un dossier dans ton espace Kapwing.",
        "**Sous-titrer** une vidéo, puis **traduire** les sous-titres.",
        "**Doubler** une vidéo dans une autre langue, et créer des clones de voix.",
        "**Monter** : assembler des rushs, caler des plans de coupe (B-roll), générer des vidéos ou des images.",
        "**Récupérer** ton dernier export sans ouvrir Kapwing.",
      ],
    },
    {
      type: "p",
      text: "Côté sécurité, Kapwing passe par une connexion OAuth à ton propre compte : pas de clé d'API à gérer, et l'agent ne voit que les projets auxquels tu as déjà accès. Kapwing écrit aussi qu'il n'utilise pas tes données pour entraîner des modèles d'IA. Si tu veux comprendre comment ces connecteurs changent le montage, j'en parlais déjà dans [mon article sur Edits pour Mac et son MCP](/blog/instagram-edits-mac-mcp-agents-ia).",
    },
    { type: "h2", id: "pourquoi", text: "Pourquoi Kapwing garde la main sur la finition" },
    {
      type: "screenshot",
      src: `${IMG}-netinfluencer.webp`,
      alt: "Article de Net Influencer du 7 décembre 2026 : Kapwing Connects Its Video Editor to Claude and ChatGPT, Giving Creators the Final Edit, avec l'image d'une vidéo doublée prête",
      caption: "Net Influencer, 7 décembre 2026, capturé le 9 décembre 2026.",
      source: NI,
      capturedAt: CAPTURE,
      width: 710,
      height: 720,
    },
    {
      type: "p",
      text: "L'histoire de départ est parlante. Pendant un appel, une personne qui utilise Kapwing a montré à Madame Katherine Mayer, cheffe de produit chez Kapwing, comment elle avait fait monter une vidéo par Claude, avec titres et sous-titres. Problème : une fois sortie de Claude, la vidéo ne se modifiait plus. Le connecteur répond à ça : l'agent fait le premier jet, et tout reste modifiable dans l'éditeur.",
    },
    {
      type: "p",
      text: "« L'atout le plus précieux de Kapwing à l'ère des agents IA, c'est l'interface de montage, l'outil qui permet de faire ces retouches une fois qu'on a un premier jet », explique Madame Mayer à Net Influencer. Elle cite une enquête d'Adobe de mai 2026 : 57 % des créateurs disent que ce que sort l'IA demande en général des retouches moyennes ou importantes avant publication.",
    },
    {
      type: "screenshot",
      src: `${IMG}-schema.webp`,
      alt: "Schéma en trois cartes : l'agent fait le premier jet, import, sous-titres, traduction et doublage depuis Claude ou ChatGPT ; toi, tu fais la version finale dans l'éditeur Kapwing ; le coût, les crédits du plan, dont 10 crédits sur le compte gratuit",
      caption: "Le partage des rôles avec le MCP de Kapwing. Schéma AI Studios.",
      source: KAP,
      capturedAt: CAPTURE,
      width: 1600,
      height: 628,
    },
    { type: "h2", id: "chiffres", text: "Les chiffres : un public nouveau, des crédits comptés" },
    {
      type: "ul",
      items: [
        "**1 812 utilisateurs** du connecteur entre le 26 octobre et le 25 novembre, dont **1 181 (65 %)** qui n'avaient jamais utilisé Kapwing, selon l'entreprise.",
        "**Une personne sur cinq** n'a même jamais visité le site de Kapwing. Pour Madame Mayer, le MCP devient « une vraie nouvelle porte d'entrée ».",
        "**Pas de frais en plus**, mais chaque action puise dans les crédits du plan. Le compte gratuit en a **10** : de quoi faire 10 minutes de transcription, 5 minutes de traduction ou environ 30 secondes de doublage.",
      ],
    },
    {
      type: "p",
      text: "Ce dernier point compte. Kapwing prévient lui-même sur sa page que le MCP peut vider tes crédits plus vite que prévu. Le doublage est le plus gourmand : derrière une seule demande, Kapwing transcrit, identifie les voix, génère la voix traduite et recale le timing, parce qu'une phrase traduite n'a presque jamais la même durée que l'originale.",
    },
    { type: "h2", id: "a-faire", text: "Comment t'en servir sans perdre le contrôle" },
    {
      type: "ul",
      items: [
        "**Délègue le répétitif, pas le récit.** Sous-titres, traduction, import de rushs : parfait pour l'agent. Le choix des plans et le rythme restent ton travail.",
        "**Teste le doublage sur 30 secondes.** C'est ce que permet le compte gratuit. Écoute avant de lancer une vidéo entière, et lis mon guide sur [le doublage et la traduction de vidéos par IA](/blog/doublage-traduction-video-ia) pour les pièges de synchro.",
        "**Vise la bonne langue, pas seulement la bonne traduction.** Madame Mayer conseille d'adapter au public visé : une pub en espagnol d'Espagne marche moins bien au Mexique. Kapwing a aussi un glossaire de marque pour garder tes noms de produits tels quels.",
        "**Relis chaque sous-titre.** Un agent rapide fait aussi des erreurs rapides. Mon article sur [les sous-titres automatiques par IA](/blog/sous-titres-automatiques-ia-video) liste ce qu'il faut vérifier.",
        "**Demande où en sont tes crédits.** Kapwing suggère de demander directement à l'agent combien il t'en reste.",
      ],
    },
    { type: "h2", id: "limites", text: "Ce qu'on ne sait pas" },
    {
      type: "p",
      text: "Les chiffres d'usage viennent de Kapwing, sans vérification indépendante, et portent sur un seul mois. On ne sait pas combien de ces nouveaux utilisateurs passent ensuite à un plan payant. Kapwing n'a pas non plus d'API classique pour les développeurs, précise sa page : le MCP est pour l'instant la seule porte d'accès automatisée. Enfin, je n'ai pas encore testé le connecteur sur un vrai projet : je te dirai ce qu'il vaut en usage réel.",
    },
    {
      type: "cta",
      variant: "formation",
      title: "Apprends à piloter les agents IA sans perdre ta patte",
      text: "Ma formation IA gratuite te montre comment confier le répétitif à l'IA et garder la main sur le récit, du script au montage final.",
    },
    {
      type: "methodology",
      date: CAPTURE,
      text: [
        "Article écrit le 9 décembre 2026 à partir de l'article de Net Influencer du 7 décembre et de la page officielle du MCP de Kapwing, lus le 9 décembre.",
        "Les chiffres d'usage (1 812 utilisateurs, 65 % de nouveaux) et le contenu de l'offre gratuite viennent de Kapwing, cités par Net Influencer. L'enquête d'Adobe est citée telle que rapportée par Net Influencer.",
      ],
      teste: ["La lecture de l'article de Net Influencer et de la page officielle du MCP de Kapwing"],
      nonTeste: ["Le connecteur lui-même, que je n'ai pas encore utilisé sur un projet", "Les chiffres d'usage, qui viennent de l'entreprise"],
      sources: [
        { label: "Net Influencer (Monsieur Dragomir Stojkov), « Kapwing Connects Its Video Editor To Claude And ChatGPT, Giving Creators The Final Edit », 07/12/2026", href: NI },
        { label: "Kapwing, page officielle « Kapwing MCP », consultée le 09/12/2026", href: KAP },
      ],
    },
  ],
};

// <!-- PUBLICATION DATE: 2026-12-09 -->
