import * as Sentry from "@sentry/nextjs";
import { isLocalRequest } from "./lib/sentry-noise";

Sentry.init({
  dsn: "https://fe7d80a2b48fae0fedb5828614e8ef88@o4511874293694464.ingest.de.sentry.io/4512612412686416",
  enabled: process.env.NODE_ENV === "production",
  tracesSampleRate: 0.1,
  // Vie privée (RGPD) : ni IP ni identité des visiteurs, ni cookies, ni corps
  // de requêtes (formulaires, e-mails).
  dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
  // Un `next start` local (localhost) n'est pas la production.
  beforeSend: (event) => (isLocalRequest(event) ? null : event),
});
