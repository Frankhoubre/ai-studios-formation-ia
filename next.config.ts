import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  /** Evite d inferer une racine parente a cause d un pnpm-lock hors repo (dev local). */
  turbopack: { root: projectRoot },
  images: {
    /** Sert de l'AVIF/WebP redimensionne aux navigateurs compatibles. */
    formats: ["image/avif", "image/webp"],
  },
};

export default withSentryConfig(nextConfig, {
  org: "businessdynamite",
  project: "ai-studios-blog",
  // Source maps envoyées à Sentry seulement si SENTRY_AUTH_TOKEN est défini.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,
  silent: !process.env.CI,
});
