import * as Sentry from "@sentry/nextjs";
import { NOISE_PATTERNS, isNoiseEvent } from "./lib/sentry-noise";

Sentry.init({
  dsn: "https://fe7d80a2b48fae0fedb5828614e8ef88@o4511874293694464.ingest.de.sentry.io/4512612412686416",
  // Seulement en production : le quota gratuit est partagé entre tous les sites.
  enabled: process.env.NODE_ENV === "production",
  // 10 % des navigations tracées.
  tracesSampleRate: 0.1,
  // Vie privée (RGPD) : ni IP ni identité des visiteurs, ni cookies, ni corps
  // de requêtes (formulaires, e-mails).
  dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
  // Limite les rapports aux erreurs issues du domaine du blog.
  allowUrls: [/^https:\/\/blog\.ai-studios\.fr\//],
  // Bruit tiers (extensions, robots) : voir lib/sentry-noise.ts.
  ignoreErrors: NOISE_PATTERNS,
  beforeSend: (event) => (isNoiseEvent(event) ? null : event),
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
