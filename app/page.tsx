import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { CTASection } from "@/components/CTASection";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { getAllArticles } from "@/lib/articles";
import { categories } from "@/lib/categories";
import { formatFrenchDate, formatFrenchTypography } from "@/lib/utils";
import { CtaLink } from "@/components/cta/CtaLink";
import {
  AUTHOR_NAME,
  FORMATIONS_CATALOGUE_URL,
  FORMATION_FREE_URL,
} from "@/lib/constants";
import {
  buildArticleItemListJsonLd,
  buildBlogJsonLd,
  buildCollectionPageJsonLd,
  buildFormationServiceJsonLd,
  buildMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
} from "@/lib/seo";

export const revalidate = 86400;

const homeDescription = DEFAULT_DESCRIPTION;

export const metadata = buildMetadata({
  absoluteTitle: DEFAULT_TITLE,
  description: homeDescription,
  path: "/",
  appendCta: false,
});

export default function HomePage() {
  const articles = getAllArticles();
  // Le plus récent ouvre la page ("À la une"), les six suivants forment la grille.
  const lead = articles[0];
  const latest = articles.slice(1, 7);
  // Pages piliers : les 3 guides complets reçoivent le maillage le plus fort
  // du site (home > piliers > clusters). Fallback sur les fondamentaux tant
  // qu'un pilier n'est pas encore publié (date future).
  const starters = [
    articles.find((a) => a.slug === "video-ia-guide-complet") ??
      articles.find((a) => a.slug === "formation-ia-video"),
    articles.find((a) => a.slug === "image-ia-guide-complet") ??
      articles.find((a) => a.slug === "prompt-image-ia-cinema"),
    articles.find((a) => a.slug === "prompt-ia-guide-complet") ??
      articles.find((a) => a.slug === "creer-film-ia"),
  ].filter(Boolean);
  const pageJsonLd = buildCollectionPageJsonLd({
    name: "AI Studios Blog",
    description: homeDescription,
    path: "/",
  });
  const blogJsonLd = buildBlogJsonLd({ description: homeDescription });
  const formationServiceLd = buildFormationServiceJsonLd();
  const latestJsonLd = buildArticleItemListJsonLd({
    articles: lead ? [lead, ...latest] : latest,
    name: "Derniers guides IA créative",
    path: "/",
  });

  return (
    <div>
      <SEOJsonLd
        data={[blogJsonLd, formationServiceLd, pageJsonLd, latestJsonLd]}
      />
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-7 md:px-6 md:pb-20 md:pt-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary/90 px-3 py-1 text-[12px] font-medium text-text-soft">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-bright"
                />
                <span>Studio éditorial</span>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <span className="text-text-muted">{articles.length} guides</span>
              </div>

              <h1 className="font-display mt-4 text-[1.95rem] font-semibold leading-[1.08] tracking-[-0.025em] text-text sm:text-4xl md:mt-5 md:text-5xl lg:text-[3.35rem] lg:leading-[1.05]">
                Apprendre l’IA créative pour créer des images, vidéos et films
                qui{" "}
                <span className="font-editorial font-normal italic tracking-normal text-accent-rose">
                  marquent vraiment
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-text-soft sm:text-lg md:mt-5 md:leading-relaxed">
                Des guides de terrain pour dépasser le rendu IA plastique et
                construire de vrais workflows{"\u00A0"}: prompts, image, vidéo,
                storyboard, montage, son et narration.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center md:mt-8">
                <CtaLink
                  href={FORMATION_FREE_URL}
                  placement="home-hero"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-bg-primary transition hover:bg-zinc-200"
                >
                  Accéder à la formation gratuite
                </CtaLink>
                <Link
                  href="/blog"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong bg-bg-secondary/70 px-6 py-3 text-[15px] font-medium text-text transition hover:border-white/30 hover:bg-white/[0.06]"
                >
                  Lire les guides
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border-subtle pt-5 text-[13px] leading-relaxed text-text-muted md:mt-8">
                <span>
                  Écrit par{" "}
                  <Link
                    href="/a-propos"
                    className="font-medium text-text underline decoration-white/25 underline-offset-[3px] transition hover:text-brand-bright"
                  >
                    {AUTHOR_NAME}
                  </Link>
                  , fondateur d’AI Studios et réalisateur de{" "}
                  <strong className="font-medium text-text-soft">
                    VOIDBORN
                  </strong>{" "}
                  (primé en festivals).
                </span>
              </div>
            </div>

            {lead ? (
              <article className="group relative overflow-hidden rounded-2xl border border-border-strong/70 bg-bg-secondary transition duration-300 hover:border-white/25">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[27rem]">
                  <Image
                    src={lead.image}
                    alt={lead.imageAlt}
                    fill
                    preload
                    fetchPriority="high"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 1023px) 100vw, 560px"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-black/10"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-text backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand-bright"
                    />
                    À la une
                  </p>
                  <h2 className="font-display mt-3 text-xl font-semibold leading-snug tracking-tight text-text sm:text-2xl">
                    <Link
                      href={`/blog/${lead.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {formatFrenchTypography(lead.title)}
                    </Link>
                  </h2>
                  <p className="mt-2 text-[13px] text-text-soft">
                    <time dateTime={lead.date}>
                      {formatFrenchDate(lead.date)}
                    </time>{" "}
                    · {lead.readingTime} min de lecture
                  </p>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-bg-primary py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Formation gratuite
              </p>
              <h2 className="font-display mt-2 text-lg font-semibold text-text">
                La méthode complète en 3 vidéos
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-muted">
                De l’idée écrite au storyboard puis au montage réel de Lost Garden.
              </p>
              <CtaLink
                href={FORMATION_FREE_URL}
                placement="home-offers"
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-bg-primary transition hover:bg-zinc-200"
              >
                Accéder gratuitement
              </CtaLink>
            </div>
            <div className="flex flex-col rounded-2xl border border-brand/35 bg-bg-secondary p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Catalogue &amp; packs
              </p>
              <h2 className="font-display mt-2 text-lg font-semibold text-text">
                Studio Filmmaking IA
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-muted">
                Formations à l’unité, Packs Cursus complets et Club Cinéma IA.
              </p>
              <CtaLink
                href={FORMATIONS_CATALOGUE_URL}
                placement="home-offers"
                target="catalogue"
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-border-strong bg-white/[0.06] px-4 py-2 text-sm font-semibold text-text transition hover:border-white/30 hover:bg-white/[0.12]"
              >
                Voir le catalogue →
              </CtaLink>
            </div>
            <div className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Outil du studio
              </p>
              <h2 className="font-display mt-2 text-lg font-semibold text-text">
                Imaginode · Canvas IA
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-muted">
                Comparez les modèles d’image, vidéo et voix sur un seul canvas à nodes.
              </p>
              <CtaLink
                href="https://imaginode.ai/go/bl-home-a/aistudios-home"
                placement="home-offers"
                target="imaginode"
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-border-strong bg-white/[0.06] px-4 py-2 text-sm font-semibold text-text transition hover:border-white/30 hover:bg-white/[0.12]"
              >
                Essayer Imaginode →
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-secondary/45 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Fondamentaux
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-text md:text-3xl">
                Commencer ici
              </h2>
              <p className="mt-2 max-w-xl text-[15px] text-text-muted">
                Trois guides complets pour cadrer ton apprentissage sans te
                perdre dans les outils.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center text-sm font-medium text-text-soft transition hover:text-text"
            >
              Tous les articles →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-3">
            {starters.map((a) =>
              a ? (
                <ArticleCard key={a.slug} article={a} headingLevel={3} />
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
            Par thématique
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-text md:text-3xl">
            Catégories
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-text-muted">
            Choisis une piste claire, pas une overdose de contenus mélangés.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((c) => {
              const count = articles.filter((a) => a.category === c.slug).length;
              return (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="group flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary/75 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-bg-elevated md:p-6"
                >
                  <span className="text-[12px] font-medium text-text-muted">
                    {count}{" "}
                    {c.slug === "actualites-ia" ? "actualités" : "guides"}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold tracking-tight text-text transition group-hover:text-brand-bright sm:text-xl">
                    {c.name}
                  </h3>
                  <p className="mt-2.5 hidden flex-1 text-sm leading-relaxed text-text-muted sm:block">
                    {c.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-text-soft transition group-hover:text-text"
                  >
                    Explorer
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              );
            })}
            <Link
              href="/blog"
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-brand/20 via-bg-secondary to-bg-secondary p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand-bright/50 md:p-6"
            >
              <span className="text-[12px] font-medium text-text-soft">
                {articles.length} articles
              </span>
              <span>
                <span className="font-display mt-2 block text-lg font-semibold tracking-tight text-text sm:text-xl">
                  Tout le blog
                </span>
                <span className="mt-2.5 hidden text-sm leading-relaxed text-text-soft sm:block">
                  Tous les guides et actualités, du plus récent au plus ancien.
                </span>
              </span>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text"
              >
                Parcourir
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        id="articles"
        className="border-t border-border-subtle py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Publications récentes
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-text md:text-3xl">
                Derniers articles
              </h2>
              <p className="mt-2 text-[15px] text-text-muted">
                Guides longs, utiles, écrits pour des créateurs exigeants.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center text-sm font-medium text-text-soft transition hover:text-text"
            >
              Voir le blog →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} headingLevel={3} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-bg-secondary/45 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                Approche éditoriale
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-text md:text-3xl">
                Pourquoi AI Studios
              </h2>
              <p className="mt-4 leading-relaxed text-text-soft">
                AI Studios, c’est une formation et une communauté pour créateurs
                qui veulent maîtriser l’IA image et vidéo avec une méthode, pas
                avec des prompts magiques. Ici, on parle workflows, narration,
                cohérence, livrables et critères de qualité. Pas de discours
                creux, pas de promesse miracle. Du terrain, des erreurs
                assumées, des corrections.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-text-muted">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bright"
                  />
                  Des guides pensés pour passer de la démo au projet livrable.
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bright"
                  />
                  Une voix de praticien : tests, échecs, itérations réelles.
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-bright"
                  />
                  Un positionnement clair : moins de plastique, plus de sens.
                </li>
              </ul>
            </div>
            <NewsletterBlock />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <CTASection placement="home-end" />
        </div>
      </section>
    </div>
  );
}
