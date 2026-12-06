import { INTENT_PAGES, type IntentPage } from "@/lib/intent-pages";
import type { ServicePage } from "@/lib/service-pages";

/**
 * Maps a national service spoke slug → money-intent umbrella slug.
 * Used so spokes and locals can deep-link the commercial intent pages.
 */
const SPOKE_TO_INTENT: Record<string, string> = {
  "creare-magazin-woocommerce": "creare-magazin-online",
  "creare-magazin-online-woocommerce": "creare-magazin-online",
  "dezvoltare-shopify": "creare-magazin-online",
  "magazin-online-next-js-react": "creare-magazin-online",
  "optimizare-magazin-online": "optimizare-magazin-online",
  "migrare-shopify-woocommerce": "migrare-magazin-online",
  "creare-website-de-prezentare": "creare-website",
  "website-wordpress": "creare-website",
  "website-next-js-react": "creare-website",
  "redesign-website": "creare-website",
  "wordpress-maintenance": "mentenanta-wordpress",
  "integrare-smartbill": "integrare-smartbill",
  "google-ads-conversion-tracking": "google-ads-tracking",
  "poas-tracking": "google-ads-tracking",
  "aplicatii-flutter-cross-platform": "aplicatie-mobila",
};

/** Local money-keyword slug → national intent slug (when one exists). */
export const LOCAL_TO_INTENT: Record<string, string> = {
  "creare-magazin-online": "creare-magazin-online",
  "creare-magazin-woocommerce": "creare-magazin-online",
  "creare-magazin-shopify": "creare-magazin-online",
  "creare-website": "creare-website",
  "creare-website-wordpress": "creare-website",
  "redesign-website": "creare-website",
  "mentenanta-wordpress": "mentenanta-wordpress",
  "optimizare-magazin-online": "optimizare-magazin-online",
  "integrare-smartbill": "integrare-smartbill",
  "google-ads-tracking": "google-ads-tracking",
  "aplicatie-mobila": "aplicatie-mobila",
  "migrare-magazin-online": "migrare-magazin-online",
};

export function getIntentBySlug(slug: string): IntentPage | undefined {
  return INTENT_PAGES.find((p) => p.slug === slug);
}

export function getIntentForSpoke(
  page: Pick<ServicePage, "slug" | "categorySlug">,
): IntentPage | undefined {
  const bySlug = SPOKE_TO_INTENT[page.slug];
  if (bySlug) return getIntentBySlug(bySlug);
  return undefined;
}

export function getIntentForLocalKeyword(
  keywordSlug: string,
): IntentPage | undefined {
  const intentSlug = LOCAL_TO_INTENT[keywordSlug];
  return intentSlug ? getIntentBySlug(intentSlug) : undefined;
}

export function getSiblingIntents(slug: string, limit = 4): IntentPage[] {
  return INTENT_PAGES.filter((p) => p.slug !== slug).slice(0, limit);
}

export function getIntentsForCategory(categorySlug: string): IntentPage[] {
  return INTENT_PAGES.filter((p) => p.categorySlug === categorySlug);
}

export function intentHref(slug: string) {
  return `/servicii/${slug}`;
}
