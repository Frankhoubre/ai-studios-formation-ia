import { CtaLink } from "@/components/cta/CtaLink";
import { ctaHref } from "@/components/article/ArticleCta";
import {
  AUTHOR_NAME,
  FORMATIONS_CATALOGUE_URL,
  FORMATION_FREE_URL,
  SKOOL_COMMUNITY_URL,
} from "@/lib/constants";

type CategoryCopy = {
  title: string;
  text: string;
  inlineLead: string;
  inlineBody: string;
  sidebarSub: string;
  stickySub: string;
};

const DEFAULT_COPY: CategoryCopy = {
  title: "Tu veux la méthode complète, pas une astuce de plus ?",
  text: "Un article couvre un morceau du travail. Dans la formation gratuite AI Studios, je te montre comment je construis un workflow IA en entier, de l’idée à la vidéo finale.",
  inlineLead: "Tu veux voir la méthode en entier ?",
  inlineBody:
    "Je la déroule dans la formation gratuite AI Studios, de l’idée à la vidéo finale.",
  sidebarSub: "Mon workflow IA, de l’idée à la vidéo finale.",
  stickySub: "De l’idée à la vidéo finale",
};

const CATEGORY_COPY: Record<string, CategoryCopy> = {
  "ia-video": {
    title: "Passe de plans isolés à un vrai film IA cohérent",
    text: "Dans la formation gratuite AI Studios, je montre comment enchaîner écriture, génération d’images de référence, animation vidéo et montage sans perdre la continuité.",
    inlineLead: "Tu veux un workflow vidéo complet ?",
    inlineBody:
      "La formation gratuite AI Studios détaille chaque étape, du premier prompt au montage final.",
    sidebarSub: "Du premier plan jusqu’au montage vidéo IA.",
    stickySub: "Workflow complet vidéo IA",
  },
  "ia-image": {
    title: "Maîtrise la cohérence visuelle de tes images IA",
    text: "Un bon visuel seul ne suffit pas pour une série ou une pub. La formation gratuite AI Studios détaille comment garder personnages, lumières et cadrages cohérents.",
    inlineLead: "Besoin d’images cohérentes entre elles ?",
    inlineBody:
      "Je partage ma méthode complète dans la formation gratuite AI Studios.",
    sidebarSub: "Personnages, lumière et cohérence visuelle.",
    stickySub: "Cohérence visuelle & workflow IA",
  },
  prompting: {
    title: "Structure tes prompts comme un réalisateur",
    text: "Au lieu d’empiler des mots clés au hasard, découvre dans la formation gratuite AI Studios comment construire des prompts réutilisables et prévisibles.",
    inlineLead: "Tu veux une vraie structure de prompt ?",
    inlineBody:
      "Je la décortique étape par étape dans la formation gratuite AI Studios.",
    sidebarSub: "Prompts structurés et résultats prévisibles.",
    stickySub: "Méthode complète de prompting",
  },
  storytelling: {
    title: "Transforme ton scénario en film IA regardable",
    text: "De l’idée au découpage technique puis aux plans finaux, la formation gratuite AI Studios montre comment garder du rythme et de l’émotion avec l’IA.",
    inlineLead: "Tu veux relier écriture et génération ?",
    inlineBody:
      "Découvre tout le processus dans la formation gratuite AI Studios.",
    sidebarSub: "Du scénario au découpage puis aux plans vidéo.",
    stickySub: "Scénario, découpage et vidéo IA",
  },
  "workflow-creatif": {
    title: "Construis un pipeline créatif répétable",
    text: "Fini les tests éparpillés sur dix outils. Dans la formation gratuite AI Studios, je montre l’enchaînement concret que j’utilise pour produire plus vite et plus propre.",
    inlineLead: "Tu veux un pipeline clair de A à Z ?",
    inlineBody:
      "Je détaille tout mon système dans la formation gratuite AI Studios.",
    sidebarSub: "Pipeline concret de l’idée au rendu final.",
    stickySub: "Pipeline créatif IA de A à Z",
  },
  "business-creatif": {
    title: "Crée des vidéos IA prêtes pour tes clients ou ta marque",
    text: "Dans la formation gratuite AI Studios, je montre comment passer de l’expérimentation à une méthode fiable pour produire pubs, visuels et formats pro.",
    inlineLead: "Tu veux produire au niveau client ?",
    inlineBody:
      "Suis la méthode complète dans la formation gratuite AI Studios.",
    sidebarSub: "Produire des pubs et vidéos IA de niveau pro.",
    stickySub: "Vidéos & pubs IA niveau pro",
  },
  "actualites-ia": {
    title: "Ne te contente pas de suivre les sorties : produis avec",
    text: "Les modèles changent chaque mois, mais la méthode reste. La formation gratuite AI Studios te donne le socle pour exploiter chaque nouvel outil utilement.",
    inlineLead: "Tu veux une méthode qui dure ?",
    inlineBody:
      "La formation gratuite AI Studios couvre tout le workflow, quel que soit le modèle.",
    sidebarSub: "La méthode durable derrière les nouveaux modèles.",
    stickySub: "La méthode au-delà des nouveautés",
  },
};

export function getCategoryCopy(category?: string): CategoryCopy {
  if (!category) return DEFAULT_COPY;
  return CATEGORY_COPY[category] ?? DEFAULT_COPY;
}

const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-center text-[15px] font-semibold text-bg-primary transition hover:bg-zinc-200";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong px-6 py-3 text-center text-[15px] font-medium text-text transition hover:border-white/30 hover:bg-white/[0.06]";

/**
 * Bloc de fin (article, accueil, à propos) : un seul message, la formation
 * gratuite en action principale, la communauté Skool en second.
 */
export function FormationCta({
  placement,
  category,
  slug,
  title,
  text,
  headingLevel = 2,
  signed = false,
}: {
  placement: string;
  category?: string;
  slug?: string;
  title?: string;
  text?: string;
  headingLevel?: 2 | 3;
  /** Signature de l'auteur sous le texte (note de fin d'article). */
  signed?: boolean;
}) {
  const copy = getCategoryCopy(category);
  const resolvedTitle = title ?? copy.title;
  const resolvedText = text ?? copy.text;
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <section
      id="formation-gratuite"
      data-formation-cta
      aria-labelledby="formation-cta-title"
      className="relative scroll-mt-28 overflow-hidden rounded-2xl border border-border-strong/70 bg-gradient-to-br from-brand/15 via-bg-secondary to-bg-secondary p-6 sm:p-8 md:p-12"
    >
      <div className="relative max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
          Formation gratuite
        </p>
        <Heading
          id="formation-cta-title"
          className="font-display mt-2.5 text-2xl font-semibold leading-tight tracking-tight text-text md:text-3xl"
        >
          {resolvedTitle}
        </Heading>
        <p className="mt-4 leading-relaxed text-text-soft md:text-lg">
          {resolvedText}
        </p>
        {signed ? (
          <p className="mt-3 text-sm text-text-muted">
            {AUTHOR_NAME}, fondateur d’AI Studios
          </p>
        ) : null}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <CtaLink
            href={FORMATION_FREE_URL}
            placement={placement}
            slug={slug}
            className={primaryButton}
            data-button
          >
            Accéder à la formation gratuite
          </CtaLink>
          <CtaLink
            href={SKOOL_COMMUNITY_URL}
            placement={placement}
            slug={slug}
            target="skool"
            className={secondaryButton}
            data-button
          >
            Voir la communauté Skool
          </CtaLink>
        </div>
        <p className="mt-4 text-sm text-text-muted">
          Tu cherches une formation ciblée ou un pack complet ?{" "}
          <CtaLink
            href={FORMATIONS_CATALOGUE_URL}
            placement={placement}
            slug={slug}
            target="catalogue"
            className="font-medium text-brand-bright underline decoration-white/25 underline-offset-[3px] transition hover:text-text"
          >
            Voir le catalogue &amp; packs
          </CtaLink>
        </p>
      </div>
    </section>
  );
}

/** Note d'une ligne glissée au milieu d'un long article. */
export function FormationInlineNote({
  placement,
  category,
  slug,
}: {
  placement: string;
  category?: string;
  slug?: string;
}) {
  const copy = getCategoryCopy(category);
  return (
    <aside
      aria-label="Formation gratuite"
      className="my-10 flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-secondary px-5 py-4 text-[15px] leading-relaxed text-text-soft sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:text-base"
    >
      <p>
        <strong className="font-semibold text-text">{copy.inlineLead}</strong>{" "}
        {copy.inlineBody}
      </p>
      <CtaLink
        href={FORMATION_FREE_URL}
        placement={placement}
        slug={slug}
        data-button
        className="inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-full bg-white px-5 py-2 text-sm font-semibold text-bg-primary transition hover:bg-zinc-200 sm:self-center"
      >
        Voir la formation
      </CtaLink>
    </aside>
  );
}

/** Bandeau compact pour les pages de liste (blog, catégories). */
export function FormationBand({ placement }: { placement: string }) {
  return (
    <aside
      aria-label="Formation gratuite"
      className="flex flex-col gap-4 rounded-2xl border border-border-strong/70 bg-bg-secondary p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-10"
    >
      <div className="min-w-0">
        <p className="font-display text-lg font-semibold leading-snug tracking-tight text-text md:text-xl">
          Beaucoup de guides, et tu cherches le fil conducteur ?
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
          La formation gratuite AI Studios montre comment je construis un
          workflow IA en entier, de l’idée à la vidéo finale.
        </p>
      </div>
      <CtaLink
        href={FORMATION_FREE_URL}
        placement={placement}
        className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-center text-[15px] font-semibold text-bg-primary transition hover:bg-zinc-200"
      >
        Accéder à la formation gratuite
      </CtaLink>
    </aside>
  );
}

/** Carte étroite au-dessus du sommaire, sur grand écran. */
export function FormationSidebarCard({
  placement,
  category,
  slug,
}: {
  placement: string;
  category?: string;
  slug?: string;
}) {
  const copy = getCategoryCopy(category);
  return (
    <aside
      aria-label="Formation gratuite"
      className="mb-5 hidden rounded-2xl border border-border-subtle bg-bg-secondary p-5 lg:block"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
        Formation
      </p>
      <p className="font-display mt-2 text-base font-semibold leading-snug text-text">
        La méthode complète, gratuite
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        {copy.sidebarSub}
      </p>
      <CtaLink
        href={FORMATION_FREE_URL}
        placement={placement}
        slug={slug}
        className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-bg-primary transition hover:bg-zinc-200"
      >
        Voir la formation
      </CtaLink>
      <p className="mt-2.5 text-center">
        <CtaLink
          href={FORMATIONS_CATALOGUE_URL}
          placement={placement}
          slug={slug}
          target="catalogue"
          className="text-xs text-text-muted underline decoration-white/20 underline-offset-[3px] transition hover:text-text"
        >
          Catalogue &amp; packs →
        </CtaLink>
      </p>
    </aside>
  );
}

/** Passerelle compacte vers les outils du studio (Imaginode / ScreenWeaver). */
export function StudioToolsStrip({
  slug,
  category,
}: {
  slug: string;
  category: string;
}) {
  const isStory = category === "storytelling";
  const primary = isStory
    ? {
        variant: "screenweaver" as const,
        name: "ScreenWeaver",
        title: "Passe de ton scénario au storyboard IA",
        text: "Découpage technique, personnages cohérents et plans vidéo générés à partir de ton histoire.",
        label: "Découvrir ScreenWeaver",
        destination: "fr",
      }
    : {
        variant: "imaginode" as const,
        name: "Imaginode",
        title: "Teste et compare les modèles sur un seul canvas",
        text: "Enchaîne tes modèles d’image et de vidéo dans un canvas de nodes, sans jongler entre cinq abonnements.",
        label: "Essayer Imaginode",
        destination: "home",
      };

  return (
    <aside
      aria-label={primary.name}
      className="mt-10 flex flex-col gap-4 rounded-2xl border border-brand/25 bg-bg-secondary/90 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:p-6"
    >
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
          Outil du studio · {primary.name}
        </p>
        <p className="font-display mt-1 text-lg font-semibold leading-snug text-text">
          {primary.title}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
          {primary.text}
        </p>
      </div>
      <CtaLink
        href={ctaHref(
          { variant: primary.variant, destination: primary.destination },
          slug,
        )}
        placement="article-studio-tool"
        slug={slug}
        target={primary.variant}
        data-button
        className="inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-full border border-border-strong bg-white/[0.06] px-5 py-2 text-sm font-semibold text-text transition hover:border-brand-bright/50 hover:bg-white/[0.12] sm:self-center"
      >
        {primary.label}
      </CtaLink>
    </aside>
  );
}

/** Ligne discrète quand l'article se termine déjà par son propre bloc formation. */
export function SkoolNote({
  placement,
  slug,
}: {
  placement: string;
  slug?: string;
}) {
  return (
    <p className="mt-10 rounded-2xl border border-border-subtle bg-bg-secondary px-5 py-4 leading-relaxed text-text-soft">
      Pour échanger avec d’autres créateurs et poser tes questions,{" "}
      <CtaLink
        href={SKOOL_COMMUNITY_URL}
        placement={placement}
        slug={slug}
        target="skool"
        className="font-medium text-brand-bright underline decoration-white/25 underline-offset-[3px] transition hover:text-text"
      >
        la communauté AI Studios est sur Skool
      </CtaLink>
      .
    </p>
  );
}
