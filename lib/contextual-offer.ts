import type { ArticleBlock } from "@/lib/types/article";

export type OfferAction = {
  id: "higgsfield" | "screenweaver";
  brand: string;
  label: string;
  pitch: string;
  disclosure: string;
  href: string;
  sponsored: boolean;
};

export type ContextualOffer = {
  mode: "higgsfield" | "screenweaver";
  slug: string;
  kicker: string;
  title: string;
  popupTitle: string;
  popupIntro: string;
  primary: OfferAction;
  secondary?: OfferAction;
};

const HIGGSFIELD_URL = "https://higgsfield.ai/?fpr=frank70";

function safeGoSlug(slug: string): string {
  return slug.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 80) || "article";
}

/**
 * Résout la recommandation contextuelle (Higgsfield et/ou ScreenWeaver) pour un article.
 * Retourne null si l'article ne concerne ni Higgsfield ni ScreenWeaver/storyboard/scénario.
 */
export function resolveContextualOffer({
  slug,
  blocks,
}: {
  slug: string;
  blocks: ArticleBlock[];
}): ContextualOffer | null {
  const serialized = JSON.stringify(blocks);
  const slugIsHiggsfield = /higgsfield/i.test(slug);
  const slugIsScreenWeaverTopic =
    /screenweaver|storyboard|scenario|scénario/i.test(slug);
  const slugIsComparison = /vs-|plateformes|meilleurs-outils|guide|avis/i.test(slug);

  const hasHiggsfield =
    slugIsHiggsfield ||
    /higgsfield\.ai|goto\.higgsfield\.ai/i.test(serialized);
  const hasScreenWeaver =
    slugIsScreenWeaverTopic ||
    /screenweaver\.ai|"variant":"screenweaver"/i.test(serialized);

  if (!hasHiggsfield && !hasScreenWeaver) return null;

  const hfAction: OfferAction = {
    id: "higgsfield",
    brand: "Higgsfield",
    label: "Tester Higgsfield",
    pitch: "Cinema Studio 4.0 · Seedance 2.6 · Kling 4.5",
    disclosure: "Lien affilié · sans surcoût",
    href: HIGGSFIELD_URL,
    sponsored: true,
  };

  const swAction: OfferAction = {
    id: "screenweaver",
    brand: "ScreenWeaver",
    label: "ScreenWeaver (Gratuit)",
    pitch: "Film complet : scénario gratuit + storyboard lié",
    disclosure: "Cofondé par Frank",
    href: `https://www.screenweaver.ai/go/bl-fr-a/${safeGoSlug(slug)}`,
    sponsored: false,
  };

  const includeSwWithHf = hasScreenWeaver || slugIsComparison;

  if (slugIsHiggsfield || (!hasScreenWeaver && hasHiggsfield)) {
    return {
      mode: "higgsfield",
      slug,
      kicker: "Conseil de Frank",
      title: "Clips rapides ou film scénarisé ?",
      popupTitle: "Quel outil lancer maintenant ?",
      popupIntro: "Pour choisir vite selon le projet que tu construis :",
      primary: hfAction,
      secondary: includeSwWithHf ? swAction : undefined,
    };
  }

  return {
    mode: "screenweaver",
    slug,
    kicker: "Conseil de Frank",
    title: "Construire ton film depuis le scénario",
    popupTitle: "Quel outil lancer maintenant ?",
    popupIntro: "Pour structurer un film complet ou générer des clips vite :",
    primary: {
      ...swAction,
      label: "Essayer ScreenWeaver",
      pitch: "Scénario gratuit à vie · Storyboard IA · Vidéo",
    },
    secondary: hasHiggsfield ? hfAction : undefined,
  };
}
