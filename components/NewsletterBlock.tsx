import { CtaLink } from "@/components/cta/CtaLink";
import { FORMATION_FREE_URL, SKOOL_COMMUNITY_URL } from "@/lib/constants";

export function NewsletterBlock() {
  return (
    <aside className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 md:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
        Passer à la pratique
      </p>
      <p className="font-display mt-2 text-xl font-semibold tracking-tight text-text">
        Rejoindre AI Studios
      </p>
      <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
        Ce blog montre les méthodes, article par article. Pour les suivre dans
        l’ordre, commence par la formation gratuite. Pour échanger avec
        d’autres créateurs, la communauté est sur Skool.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <CtaLink
          href={FORMATION_FREE_URL}
          placement="home-join"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-2.5 text-center text-sm font-semibold text-bg-primary transition hover:bg-zinc-200"
        >
          Voir la formation gratuite
        </CtaLink>
        <CtaLink
          href={SKOOL_COMMUNITY_URL}
          placement="home-join"
          target="skool"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-center text-sm font-medium text-text-soft transition hover:border-white/30 hover:text-text"
        >
          Communauté Skool
        </CtaLink>
      </div>
    </aside>
  );
}
