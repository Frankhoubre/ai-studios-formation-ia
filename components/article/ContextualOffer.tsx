"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FORMATION_FREE_URL, ORG_LOGO } from "@/lib/constants";
import type { ContextualOffer, OfferAction } from "@/lib/contextual-offer";

function relFor(action: OfferAction): string {
  return action.sponsored ? "sponsored nofollow noopener" : "noopener noreferrer";
}

function ActionButton({
  action,
  primary,
  compact = false,
}: {
  action: OfferAction;
  primary: boolean;
  compact?: boolean;
}) {
  const size = compact
    ? "min-h-10 shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold"
    : "min-h-10 w-full rounded-full px-4 text-xs font-semibold";
  const tone = primary
    ? "bg-white text-bg-primary hover:bg-zinc-200"
    : "border border-white/25 bg-white/5 text-text hover:border-white/50 hover:bg-white/10";

  return (
    <a
      href={action.href}
      target="_blank"
      rel={relFor(action)}
      className={`inline-flex items-center justify-center transition ${size} ${tone}`}
    >
      {action.label}
    </a>
  );
}

/** Carte latérale collante visible dès le haut de l'article sur desktop. */
export function ContextualOfferSidebarCard({ offer }: { offer: ContextualOffer }) {
  return (
    <aside
      className="mb-6 rounded-2xl border border-white/15 bg-bg-secondary/90 p-5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]"
      aria-label={offer.kicker}
    >
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-bright" aria-hidden />
        {offer.kicker}
      </p>
      <p className="mt-2 text-sm font-semibold leading-snug text-text">
        {offer.title}
      </p>

      <div className="mt-4 space-y-3">
        <div>
          <ActionButton action={offer.primary} primary />
          <p className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-text-muted">
            <span className="truncate">{offer.primary.brand}</span>
            <span className="shrink-0">{offer.primary.disclosure}</span>
          </p>
        </div>

        {offer.secondary ? (
          <div className="border-t border-white/10 pt-3">
            <p className="mb-2 text-[11px] leading-snug text-text-soft">
              {offer.secondary.pitch}
            </p>
            <ActionButton action={offer.secondary} primary={false} />
            <p className="mt-1.5 text-right text-[11px] text-text-muted">
              {offer.secondary.disclosure}
            </p>
          </div>
        ) : null}
      </div>

      <p className="mt-4 border-t border-white/10 pt-3 text-center text-[11px] text-text-muted">
        <a
          href={FORMATION_FREE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-white/25 underline-offset-4 transition hover:text-text"
        >
          Formation IA gratuite →
        </a>
      </p>
    </aside>
  );
}

/**
 * Barre flottante (desktop + mobile) + mini-popup personnalisée non bloquante
 * pour les articles Higgsfield et ScreenWeaver.
 */
export function ContextualOfferFloat({ offer }: { offer: ContextualOffer }) {
  const dockKey = `ais-ctx-dock-dismissed:${offer.slug}`;
  const popupKey = `ais-ctx-popup-shown:${offer.slug}`;

  const [dockVisible, setDockVisible] = useState(false);
  const [dockDismissed, setDockDismissed] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupDone, setPopupDone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dockKey) === "1") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDockDismissed(true);
      }
      if (sessionStorage.getItem(popupKey) === "1") {
        setPopupDone(true);
      }
    } catch {
      /* ignore */
    }
  }, [dockKey, popupKey]);

  useEffect(() => {
    if (dockDismissed) return;
    let raf = 0;
    let footerInView = false;
    let maxRatio = 0;

    const getRatio = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      return scrollable > 0 ? doc.scrollTop / scrollable : 0;
    };

    const update = () => {
      const ratio = getRatio();
      if (ratio > maxRatio) maxRatio = ratio;
      setDockVisible(ratio > 0.14 && !footerInView);

      if (!popupDone && !footerInView && ratio >= 0.42) {
        setPopupDone(true);
        setPopupOpen(true);
        try {
          sessionStorage.setItem(popupKey, "1");
        } catch {
          /* ignore */
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const footer = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footer) {
      observer = new IntersectionObserver((entries) => {
        footerInView = entries.some((e) => e.isIntersecting);
        update();
      });
      observer.observe(footer);
    }

    const timer = window.setTimeout(() => {
      if (!popupDone && !footerInView && maxRatio >= 0.1) {
        setPopupDone(true);
        setPopupOpen(true);
        try {
          sessionStorage.setItem(popupKey, "1");
        } catch {
          /* ignore */
        }
      }
    }, 22_000);

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [dockDismissed, popupDone, popupKey]);

  useEffect(() => {
    if (!popupOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopupOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popupOpen]);

  const dismissDock = () => {
    setDockDismissed(true);
    setDockVisible(false);
    setPopupOpen(false);
    try {
      sessionStorage.setItem(dockKey, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div data-contextual-offer="1">
      {popupOpen && !dockDismissed ? (
        <aside
          role="dialog"
          aria-modal="false"
          aria-label={offer.popupTitle}
          className="fixed bottom-20 left-3 right-3 z-50 rounded-2xl border border-white/15 bg-bg-secondary/95 p-4 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.92)] backdrop-blur-xl sm:bottom-24 sm:left-auto sm:right-6 sm:w-[23rem] sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20 bg-bg-primary">
              <Image
                src={ORG_LOGO}
                alt="AI Studios"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-bright" aria-hidden />
                {offer.kicker}
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-text">
                {offer.popupTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Fermer la recommandation"
              className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition hover:text-text"
            >
              <span aria-hidden className="text-lg leading-none">×</span>
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-text-soft">
            {offer.popupIntro}
          </p>

          <div className="mt-3.5 space-y-2.5">
            <div className="rounded-xl border border-white/15 bg-bg-primary/70 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-text">{offer.primary.brand}</p>
                <span className="text-[10px] font-medium text-brand-bright">
                  {offer.primary.disclosure}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-text-soft">
                {offer.primary.pitch}
              </p>
              <div className="mt-2.5">
                <ActionButton action={offer.primary} primary />
              </div>
            </div>

            {offer.secondary ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-text">{offer.secondary.brand}</p>
                  <span className="text-[10px] text-text-muted">
                    {offer.secondary.disclosure}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-text-muted">
                  {offer.secondary.pitch}
                </p>
                <div className="mt-2.5">
                  <ActionButton action={offer.secondary} primary={false} />
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      ) : null}

      {!dockDismissed ? (
        <aside
          aria-label={offer.kicker}
          inert={!dockVisible}
          className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition duration-300 motion-reduce:transition-none ${
            dockVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-3xl items-center gap-2.5 rounded-2xl border border-white/15 bg-bg-secondary/95 px-3.5 py-2.5 shadow-[0_-10px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:gap-4 sm:px-5 sm:py-3">
            <div className="hidden min-w-0 flex-1 sm:block">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-bright">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-bright" aria-hidden />
                {offer.kicker}
                {offer.primary.sponsored ? (
                  <span className="font-normal normal-case tracking-normal text-text-muted">
                    · {offer.primary.disclosure}
                  </span>
                ) : null}
              </p>
              <p className="mt-0.5 truncate text-xs font-medium text-text">
                {offer.primary.pitch}
              </p>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
              <ActionButton action={offer.primary} primary compact />
              {offer.secondary ? (
                <ActionButton action={offer.secondary} primary={false} compact />
              ) : null}
            </div>

            <button
              type="button"
              onClick={dismissDock}
              aria-label="Fermer"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition hover:text-text"
            >
              <span aria-hidden className="text-lg leading-none">×</span>
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
