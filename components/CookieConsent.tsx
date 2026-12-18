"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  COOKIE_CONSENT_RESET_EVENT,
  readStoredConsent,
  writeConsent,
} from "@/lib/cookie-consent";

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsOptIn, setAnalyticsOptIn] = useState(false);

  const refreshOpen = useCallback(() => {
    setOpen(readStoredConsent() === null);
  }, []);

  useEffect(() => {
    // Mount gate volontaire : le consentement dépend de localStorage, on ne
    // peut donc le lire qu'après hydratation pour éviter un mismatch SSR.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    refreshOpen();
  }, [refreshOpen]);

  useEffect(() => {
    const onReset = () => {
      refreshOpen();
      setShowCustomize(false);
      setAnalyticsOptIn(false);
    };
    window.addEventListener(COOKIE_CONSENT_RESET_EVENT, onReset);
    return () =>
      window.removeEventListener(COOKIE_CONSENT_RESET_EVENT, onReset);
  }, [refreshOpen]);

  const close = useCallback((analytics: boolean) => {
    writeConsent(analytics);
    setOpen(false);
    setShowCustomize(false);
  }, []);

  if (!mounted || !open) return null;

  return (
    <div
      className="fixed inset-x-3 bottom-3 z-[100] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-[23rem]"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className="max-h-[80vh] overflow-y-auto rounded-2xl border border-white/14 bg-bg-secondary/95 p-3.5 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <h2
            id="cookie-consent-title"
            className="font-display text-[13.5px] font-semibold text-text"
          >
            Cookies
          </h2>
          <Link
            href="/politique-cookies"
            className="text-[12px] text-text-muted underline decoration-white/25 underline-offset-2 transition hover:text-text"
          >
            En savoir plus
          </Link>
        </div>
        <p
          id="cookie-consent-desc"
          className="mt-1 text-[12.5px] leading-snug text-text-muted"
        >
          Statistiques anonymes sans cookie publicitaire. Tu peux accepter ou
          refuser les traceurs optionnels.
        </p>

        {showCustomize ? (
          <div className="mt-3 rounded-xl border border-border-subtle bg-bg-primary/70 p-3">
            <ul className="space-y-2.5 text-[12.5px] text-text-soft">
              <li className="flex gap-2.5">
                <input
                  id="cookie-essential"
                  type="checkbox"
                  checked
                  disabled
                  className="mt-0.5 h-4 w-4 rounded border-border-subtle"
                />
                <label htmlFor="cookie-essential">
                  <span className="font-medium text-text">Nécessaires</span>
                  <span className="mt-0.5 block text-text-muted">
                    Préférences de consentement et fonctionnement technique.
                  </span>
                </label>
              </li>
              <li className="flex gap-2.5">
                <input
                  id="cookie-analytics"
                  type="checkbox"
                  checked={analyticsOptIn}
                  onChange={(e) => setAnalyticsOptIn(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border-subtle accent-brand"
                />
                <label htmlFor="cookie-analytics">
                  <span className="font-medium text-text">
                    Mesure d’audience optionnelle
                  </span>
                  <span className="mt-0.5 block text-text-muted">
                    Refusée par défaut.
                  </span>
                </label>
              </li>
            </ul>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => close(analyticsOptIn)}
                className="min-h-9 rounded-full bg-white px-3.5 text-xs font-semibold text-bg-primary transition hover:bg-zinc-200"
              >
                Enregistrer
              </button>
              <button
                type="button"
                onClick={() => setShowCustomize(false)}
                className="min-h-9 rounded-full border border-border-subtle px-3.5 text-xs font-medium text-text-soft transition hover:border-white/25 hover:text-text"
              >
                Retour
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => close(false)}
              className="min-h-9 flex-1 rounded-full border border-border-subtle px-3 text-xs font-medium text-text-soft transition hover:border-white/25 hover:text-text"
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => close(true)}
              className="min-h-9 flex-1 rounded-full bg-white px-3 text-xs font-semibold text-bg-primary transition hover:bg-zinc-200"
            >
              Accepter
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCustomize(true);
                setAnalyticsOptIn(false);
              }}
              className="min-h-9 px-2 text-[12px] font-medium text-text-muted transition hover:text-text"
            >
              Options
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
