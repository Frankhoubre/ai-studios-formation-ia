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
export const NOISE_PATTERNS: RegExp[] = [
  /^(?:Error: )?Invalid call to runtime\.sendMessage\(\)\. Tab not found\.?$/,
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
