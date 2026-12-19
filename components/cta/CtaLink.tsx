"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";

export type CtaTarget = "formation" | "skool" | "imaginode" | "screenweaver" | "catalogue";

function withUtm(href: string, placement: string, slug?: string): string {
  try {
    const url = new URL(href);
    if (!url.searchParams.has("utm_source")) {
      url.searchParams.set("utm_source", "blog-aistudios");
      url.searchParams.set("utm_medium", "cta");
      url.searchParams.set("utm_campaign", placement);
      if (slug) {
        url.searchParams.set("utm_content", slug.slice(0, 80));
      }
    }
    return url.toString();
  } catch {
    return href;
  }
}

/**
 * Lien de CTA sortant. `rel="noopener"` sans `noreferrer` : le site d'arrivée
 * voit que le visiteur vient du blog. Chaque clic envoie un événement
 * `cta_click` (emplacement, cible, page) à Vercel Analytics, sans cookie.
 */
export function CtaLink({
  href,
  placement,
  slug,
  target = "formation",
  className,
  children,
  ...rest
}: {
  href: string;
  /** Emplacement dans la page : "article-end", "sticky", "header"… */
  placement: string;
  slug?: string;
  target?: CtaTarget;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "data-button"?: boolean;
}) {
  const trackedHref = withUtm(href, placement, slug);
  return (
    <a
      href={trackedHref}
      target="_blank"
      rel="noopener"
      data-cta={placement}
      className={className}
      onClick={() => {
        try {
          track("cta_click", {
            placement,
            target,
            path: window.location.pathname,
          });
        } catch {
          /* la mesure ne doit jamais bloquer le clic */
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
