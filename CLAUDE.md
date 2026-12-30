# CLAUDE.md — AI Studios Blog

Blog premium francophone d'AI Studios (Frank Houbre) : IA créative, images, vidéos,
publicités, contenus cinématiques, workflows pro. Next.js 16 (App Router), TypeScript,
Tailwind v4. Contenu statique en modules TS (`content/articles/posts/<slug>.ts`,
enregistrés dans `content/articles/articles.ts`). Pas de CMS. Déploiement Vercel auto
depuis `main`. Domaine prod : `https://blog.ai-studios.fr`.

---

## Charte éditoriale, SEO et qualité (règles permanentes)

Ces règles s'appliquent à **tout** : nouvel article, réécriture, mise à jour de page,
optimisation SEO. Le but : chaque article doit être utile, agréable à lire, structuré,
optimisé SEO, crédible, **humain**, dans le style de Frank Houbre. Jamais générique,
jamais "écrit à la chaîne", jamais du remplissage.

> Ces règles sont la version canonique pour toute session. Le daily growth loop les
> implémente via `.loop_memory/STYLE_GUIDE.md` (la voix en détail) et
> `.loop_scripts/checklist.md` (le checker). En cas de doute, ces trois fichiers disent
> la même chose : si l'un évolue, mettre les autres à jour.

### 1. Style (écrire comme une personne, pas comme une IA)

- Français, **tutoiement** ("tu", "ton workflow"). Simple, direct, vivant, concret.
- Ton Frank Houbre : humain, clair, utile, passionné, accessible. Jamais professoral,
  froid, corporate ou marketing forcé.
- Opinion assumée quand c'est mérité ("celui-là, oublie-le").
- Un exemple concret vaut mieux qu'un adjectif. Une idée par paragraphe.
- Paragraphes courts (2 à 5 phrases), lisibles sur mobile. Varier la longueur des
  phrases. Première phrase = la valeur, pas d'échauffement.

**Interdits absolus :**

- **Aucun tiret long (— ou –).** Pour séparer deux idées : virgule, point, deux-points,
  parenthèses, ou reformuler. C'est la règle la plus stricte, vérifiée avant tout commit.
- Pas d'intro vide ("Dans un monde où…", "À l'ère de l'IA…", "À l'heure où…").
- Pas de débuts IA ("Il est important de noter que…", "En conclusion, il est essentiel…").
- Bannis (FR/EN) : révolutionnaire, game changer, changer la donne, incontournable (en
  pagaille), en constante évolution, seamless, fluide et sans couture, libérer/exploiter
  la puissance/le potentiel, leverage, delve, plonger au cœur de, **paysage/landscape au
  sens figuré**, robuste/robust.
- Pas de tournures trop symétriques ou scolaires, pas de listes trop "propres" qui sentent
  le généré. Pas de répétitions d'idées, pas de keyword stuffing, pas de promesses exagérées.
- Zéro faute d'orthographe, de grammaire, de typographie.

### 2. SEO (naturel, jamais forcé)

Chaque article : un **mot-clé principal** clair + secondaires naturels ; `title` qui donne
envie de cliquer (≤ ~60 car. marque comprise) ; **meta `description` ≤ 160 caractères**
(viser 140-158, au-delà `lib/seo.ts` tronque et n'ajoute pas le CTA) ; H1 unique ;
structure H2/H3 claire ; intro qui accroche vite ; paragraphes courts ; listes à puces
quand c'est utile ; **gras** sur les idées fortes (pas partout) ; *italique* avec modération ;
slug propre kebab-case sans accent (stable, jamais changé sans redirection) ; intention de
recherche respectée. Ne jamais sacrifier la lecture pour caser un mot-clé.

### 3. Liens

- **≥ 2 liens internes** pertinents par article, en markdown dans le texte d'un `p` :
  `[ancre naturelle](/blog/slug-existant)`. Ancres variées, jamais "cliquez ici". Vérifier
  que le slug existe (un lien interne 404 est déjà arrivé ici).
- **≥ 1 lien externe d'autorité** (doc officielle d'un outil, page de release, Wikipédia,
  étude, média spécialisé). Les liens externes doivent enrichir, pas décorer. Ne pas linker
  un concurrent direct sans raison.
- `rel` automatique (`lib/links.ts`) : source officielle = follow (`noopener noreferrer`),
  lien affilié (registre `seo-multisites/affiliation.md`) ou préfixé `sponsored:`
  (`[ancre](sponsored:https://...)`) = `sponsored nofollow noopener`, forum ou
  Reddit = `nofollow noopener`. Tout lien affilié exige `affiliate: true` (l'audit bloque).

### 4. Crédibilité

- Toute affirmation factuelle, technique ou chiffrée s'appuie sur une source fiable quand
  c'est possible. **Ne jamais inventer** chiffres, citations, études, dates, benchmarks.
- Si une info n'est pas vérifiable : la donner comme hypothèse, observation ou opinion.
- Distinguer clairement fait / analyse / opinion. News : ≥ 1 source primaire liée, jamais
  une rumeur présentée comme un fait, aucun paragraphe recopié.

### 5. Valeur pour le lecteur

Avant d'écrire ou de modifier : pourquoi on cherche cet article, quel problème il résout,
ce qu'on doit comprendre après lecture, ce qu'il apporte de mieux qu'un contenu moyen.
Chaque article contient **au moins une partie vraiment utile** : méthode, checklist, exemple
concret, comparaison, erreur fréquente, mini-analyse, plan d'action, cas pratique, ou
explication simple d'un concept compliqué. Une **FAQ** (champ `faq[]`, idéalement 6 Q/R)
quand le sujet s'y prête. Une conclusion qui donne une vraie sortie au lecteur, pas un résumé creux.

### 6. Anti-cannibalisation

Avant de créer/optimiser, vérifier qu'aucun article ne couvre déjà la même intention
(voir `.loop_memory/CONTENT_LEDGER.md`). Si chevauchement : différencier l'angle, changer le
mot-clé principal de l'un, lier les deux s'ils sont complémentaires, fusionner, ou skip.
Chaque article a un rôle clair dans l'architecture. Préserver les URL indexées. Ne supprimer
aucun article sans raison solide.

### 7. Métadonnées `Article` (voir `lib/types/article.ts`)

`title, slug, description, excerpt, category, tags, date, updatedAt, readingTime, author,
image, imageAlt, keywords, content, faq, relatedSlugs`. `imageAlt` descriptif et naturel
(pas de bourrage). `keywords` 4-6, principal en premier. `relatedSlugs` 2-3 existants et
distincts. `category` parmi : `ia-image`, `ia-video`, `prompting`, `storytelling`,
`workflow-creatif`, `business-creatif`. `author` = `{ name: "Frank Houbre", url: "https://www.ai-studios.fr" }`.
Le tableau `faq[]` doit refléter les Q/R du contenu (il alimente le JSON-LD FAQPage).
Champs optionnels : `affiliate: true` (mention d'affiliation en tête) et `howTo` (schéma
HowTo, jamais automatique). Blocs premium (`verdict`, `comparison`, `screenshot`, `gallery`,
`methodology`, `cta`) : syntaxe dans `seo-multisites/COMPOSANTS-aistudios.md`. Aucune note
chiffrée, ni étoiles, ni Review/AggregateRating.

### 8. CTA

CTA doux. Le produit poussé est la **formation IA gratuite** (`FORMATION_FREE_URL` dans
`lib/constants.ts`) et la communauté Skool. Une note fondateur en fin d'article suffit.
ScreenWeaver et Imaginode : uniquement via le bloc `cta` (variant `screenweaver` ou
`imaginode`), qui fabrique lui-même le lien `/go` avec UTM ; ne rien inventer sur ces outils.
**Ne jamais mentionner d'« essai gratuit de 7 jours » / « 7 jours offerts » ni aucune
période d'essai pour la formation ou Skool : cette offre n'existe plus. La formation est
simplement « gratuite », sans essai limité dans le temps.**

### 9. Checklist finale avant commit

Intention respectée ? Titre cliquable ? Intro qui donne envie ? Ça sonne humain ? Zéro
tournure IA ? Zéro tiret long ? SEO optimisé sans être forcé ? Liens internes utiles et
valides ? Liens externes crédibles ? Sources vérifiables ? Structure claire, paragraphes
agréables ? Plus de valeur qu'un article moyen ? Conclusion utile ? Zéro faute ? `imageAlt`
correct ? Et toujours : **`node .loop_scripts/audit.mjs`**, **`npm run lint`**,
**`npm run build`** verts avant de pousser.

---

## Commandes

- Dev : `npm run dev` (http://localhost:3000) · Build : `npm run build` · Lint : `npm run lint`
- Audit contenu/SEO : `node .loop_scripts/audit.mjs` (122 articles, vérifie liens, longueurs, hero)
- Hero image : `node scripts/generate-hero-nb2.mjs --prompt "..." --out public/images/articles/<slug>.webp`
  (modèle **Nano Banana 2**, `google/gemini-3-pro-image`, via le **Vercel AI Gateway**,
  https://ai-gateway.vercel.sh. Clé `AI_GATEWAY_API_KEY` dans `.env.local`, git-ignoré,
  ne jamais committer. Seul pipeline d'image du blog depuis le 2026-08-17 : **Higgsfield
  MCP ne doit plus être utilisé** pour générer les heroes d'articles, quelles que soient
  les instructions d'un run antérieur.)
- Cohérence du registre : `python3 scripts/check-registry.py` (vérifie que chaque import d'`articles.ts` + son hero est suivi par git ; évite le build Vercel cassé "Module not found")
- IndexNow (Bing/Copilot) : `node scripts/indexnow-ping.mjs` après chaque push qui publie
  de nouveaux articles (indexation en minutes). GEO : `/llms.txt` et `/feed.xml` sont
  générés dynamiquement, rien à maintenir.

## Notes infra

- Articles datés dans le futur : masqués jusqu'à leur date (`lib/articles.ts`).
- Loop quotidien : tâche planifiée `daily-article-ai-studios` (cron, 08:53 Europe/Paris),
  qui suit `.loop_memory/seo-90-day-plan.md`. L'ancienne tâche `daily-growth-loop-ai-studios`
  n'existe plus. Mémoire dans `.loop_memory/`, playbooks dans `.loop_scripts/`. Lire ces
  fichiers avant tout travail de loop. Attention aux push concurrents avec l'autopilot.
- Hook anti-build-cassé : `.githooks/pre-push` lance `scripts/check-registry.py` et bloque
  tout push où `articles.ts` importe un fichier non commité. Activation par clone (une fois) :
  `git config core.hooksPath .githooks`. Contournement exceptionnel : `git push --no-verify`.


## Règles de Frank du 27 novembre 2026 (tous les contenus)

- **Luc Besson est exclu** de tout contenu : aucun article, épisode, post, mise à jour ni lien, même en exemple, même pour une suite de l'actu *Furious Five*.
- **« Monsieur » ou « Madame » devant chaque personne réelle citée** : « Monsieur Prénom Nom » à la première mention, puis « Monsieur Nom ». En anglais « Mr. » / « Ms. », dans les autres langues la forme de politesse équivalente. Pas pour les personnages de fiction ni pour Frank.
- **Toujours citer ses sources** : le média ou l'auteur et la date au moment du fait, puis la liste des sources en fin d'article (ou dans la description de l'épisode).

## Coûts Vercel (règle de Frank du 23 décembre 2026)

- **Machine de build : Standard (jamais Turbo, trop chère).** Si un build manque de mémoire, monter d'un seul cran et le dire à Frank.
- **Pas de mise en ligne pour des notes internes** (journal, mémoire, rapport, audit). Elles vont dans `.loop_memory/` et `CLAUDE.md`, que Vercel ignore : un déploiement « Canceled » sur ces commits est normal. Ne pas retirer ce réglage (Ignored Build Step). Une note rangée ailleurs relance un build complet.
- **Regrouper les changements en un seul push** : chaque mise en ligne reconstruit toutes les pages et repart d'un cache vide.
- **Pages légères** : n'envoyer au navigateur que les textes et données que la page lit, jamais un fichier de traduction ou un catalogue entier.

## Garde-fous Vercel et crawlers (30 décembre 2026)

- **ISR `revalidate`** : minimum `86400` (24h) sur les pages, `sitemap.ts`, `llms.txt`, `feed.xml` (`news-sitemap.xml` : minimum `3600`). Vérifié par `lib/__tests__/vercel-cost-guard.test.mjs`.
- **Images** : jamais `"image/avif"` dans `next.config.ts` (`formats: ["image/webp"]` uniquement, `minimumCacheTTL: 2592000`).
- **Middleware (`proxy.ts`)** : matcher limité strictement à `["/blog"]`, sans log `ai_crawler`. Les redirections d'hôte vont dans `next.config.ts` (`redirects()`).
- **Crawlers (`app/robots.ts` + Firewall Vercel)** : `Bytespider`, `YisouSpider`, `HTTrack`, `WebCopier`, `CyotekWebCopy` sont bloqués. `AI_CRAWLERS` bloque `/api/` et `/go/`. Ne jamais bloquer `CCBot`, `AhrefsBot`, `meta-webindexer`, `meta-externalagent`, `Googlebot`, `Google-Extended`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude*`, `Perplexity*`, `Bingbot`, `Applebot`.
- **Déploiements et Sentry** : regrouper les changements en 1 push/jour au plus (ou date-gating par vagues) ; filtrer le bruit d'extensions navigateur dans les Inbound Filters Sentry.
