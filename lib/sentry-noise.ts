import type { ErrorEvent } from "@sentry/nextjs";

// Bruit tiers que Sentry ne doit pas remonter : des erreurs nées hors de nos
// bundles (extensions de navigateur, robots), sur lesquelles le site n'a
// aucune prise. Chaque motif est ancré de bout en bout : un message qui porte
// plus de contexte passe toujours.
//
// AI-STUDIOS-BLOG-1 (21/12/2026) : « Invalid call to runtime.sendMessage().
// Tab not found. » sur Safari iOS. C'est l'API runtime des extensions Safari
// (WebExtensions) : une extension installée chez le visiteur parle à un
// onglet qui n'existe plus. Le blog n'appelle jamais runtime.sendMessage.
//
// AI-STUDIOS-BLOG-2 (27/12/2026) : « Cannot read properties of undefined
// (reading 'M_ID') » sur Edge Windows, rejet de promesse non géré dont toute
// la pile vient de app:///executors/200.js. Ce fichier n'est pas un bundle du
// blog (Next sert ses chunks sous /_next/static/), et M_ID n'existe nulle part
// dans le code : c'est un script injecté par une extension ou un outil tiers.
export const NOISE_PATTERNS: RegExp[] = [
  /^(?:Error: )?Invalid call to runtime\.sendMessage\(\)\. Tab not found\.?$/,
  /^(?:TypeError: )?Cannot read properties of undefined \(reading 'M_ID'\)$/,
];

export function isNoiseMessage(message: string | undefined | null): boolean {
  if (!message) return false;
  const text = message.trim();
  return NOISE_PATTERNS.some((pattern) => pattern.test(text));
}

// À brancher dans beforeSend : écarte l'événement si une de ses exceptions,
// ou son message, correspond à un motif de bruit.
export function isNoiseEvent(event: Pick<ErrorEvent, "exception" | "message">): boolean {
  const values = event.exception?.values ?? [];
  if (values.some((value) => isNoiseMessage(value.value))) return true;
  return isNoiseMessage(event.message);
}

// Un `next start` local (localhost) tourne avec NODE_ENV="production" mais
// ne concerne pas le site public. Branché dans beforeSend de
// sentry.server.config.ts et sentry.edge.config.ts.
const LOCAL_HOST = /^(localhost|127(\.\d{1,3}){3}|0\.0\.0\.0|\[::1\]|[\w-]+\.local)$/i;

type LocalEvent = { request?: { url?: string } };

export function isLocalRequest(event: LocalEvent): boolean {
  const url = event.request?.url;
  if (typeof url !== "string" || url === "") return false;
  try {
    return LOCAL_HOST.test(new URL(url).hostname);
  } catch {
    return false;
  }
}
