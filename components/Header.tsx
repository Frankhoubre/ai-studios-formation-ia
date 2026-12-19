"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CtaLink } from "@/components/cta/CtaLink";
import { categories } from "@/lib/categories";
import {
  FORMATIONS_CATALOGUE_URL,
  FORMATION_FREE_URL,
  MAIN_SITE_URL,
  SKOOL_COMMUNITY_URL,
} from "@/lib/constants";

const navCategories = categories.filter((c) =>
  ["ia-video", "ia-image", "prompting", "actualites-ia"].includes(c.slug),
);

const linkBase =
  "inline-flex min-h-10 items-center rounded-lg px-3 text-[13.5px] font-medium transition hover:bg-white/[0.06] hover:text-text";

const mobileLinkBase =
  "flex min-h-12 items-center rounded-xl border px-4 py-3 text-[15px] font-medium transition hover:border-white/20 hover:bg-white/[0.05] hover:text-text";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/blog") return pathname === "/blog";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function linkClass(href: string) {
    return `${linkBase} ${
      isActive(href) ? "bg-white/[0.08] text-text" : "text-text-muted"
    }`;
  }

  function mobileLinkClass(href: string) {
    return `${mobileLinkBase} ${
      isActive(href)
        ? "border-white/20 bg-white/[0.08] text-text"
        : "border-border-subtle bg-bg-secondary text-text-soft"
    }`;
  }

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 md:px-6 md:py-3">
        <Link
          href="/"
          className="font-display inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-[16px] font-semibold tracking-tight text-text sm:text-[17px]"
          onClick={closeMenu}
        >
          <span>AI Studios</span>
          <span className="rounded-md border border-white/12 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-bright">
            Blog
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Navigation principale"
        >
          <Link
            href="/blog"
            prefetch={false}
            className={linkClass("/blog")}
            aria-current={isActive("/blog") ? "page" : undefined}
          >
            Tous les guides
          </Link>
          {navCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              prefetch={false}
              className={linkClass(`/categories/${c.slug}`)}
              aria-current={
                isActive(`/categories/${c.slug}`) ? "page" : undefined
              }
            >
              {c.name}
            </Link>
          ))}
          <CtaLink
            href={SKOOL_COMMUNITY_URL}
            placement="header-nav"
            target="skool"
            className={`${linkBase} text-text-muted`}
          >
            Skool
          </CtaLink>
        </nav>

        <div className="flex items-center gap-2">
          <CtaLink
            href={FORMATION_FREE_URL}
            placement="header"
            className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-white px-3.5 text-[13px] font-semibold text-bg-primary transition hover:bg-zinc-200 sm:min-h-10 sm:px-4 sm:text-[13.5px]"
          >
            Formation gratuite
          </CtaLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-bg-secondary text-text transition hover:border-white/20 hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-brand-bright/70 focus:ring-offset-2 focus:ring-offset-bg-primary lg:hidden"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">
              {isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            </span>
            <span className="relative h-3.5 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 rounded-full bg-current transition ${isMenuOpen ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[6px] h-[1.5px] w-4 rounded-full bg-current transition ${isMenuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-4 rounded-full bg-current transition ${isMenuOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`${isMenuOpen ? "grid" : "hidden"} gap-2 border-t border-border-subtle bg-bg-primary px-4 pb-4 pt-3 lg:hidden`}
        aria-label="Navigation mobile"
      >
        <Link
          href="/blog"
          prefetch={false}
          className={mobileLinkClass("/blog")}
          aria-current={isActive("/blog") ? "page" : undefined}
          onClick={closeMenu}
        >
          Tous les guides
        </Link>
        {navCategories.map((c) => (
          <Link
            key={c.slug}
            href={`/categories/${c.slug}`}
            prefetch={false}
            className={mobileLinkClass(`/categories/${c.slug}`)}
            aria-current={
              isActive(`/categories/${c.slug}`) ? "page" : undefined
            }
            onClick={closeMenu}
          >
            {c.name}
          </Link>
        ))}
        <a
          href={MAIN_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${mobileLinkBase} border-border-subtle bg-bg-secondary text-text-soft`}
          onClick={closeMenu}
        >
          Site principal AI Studios
        </a>
        <a
          href={SKOOL_COMMUNITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${mobileLinkBase} border-border-subtle bg-bg-secondary text-text-soft`}
          onClick={closeMenu}
        >
          Communauté Skool
        </a>
        <CtaLink
          href={FORMATIONS_CATALOGUE_URL}
          placement="mobile-menu"
          target="catalogue"
          className={`${mobileLinkBase} border-border-subtle bg-bg-secondary text-text-soft`}
        >
          Catalogue &amp; Packs IA
        </CtaLink>
        <a
          href={FORMATION_FREE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-3 text-[15px] font-semibold text-bg-primary transition hover:bg-zinc-200"
          onClick={closeMenu}
        >
          Accéder à la formation gratuite
        </a>
      </nav>
    </header>
  );
}
