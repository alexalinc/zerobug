import { ISSUER_DEFAULTS, SERVICE_CATEGORIES } from "@/lib/services";
import { ALL_SERVICE_PAGES, getServiceHref } from "@/lib/service-pages";
import { CITIES, cityHubPath } from "@/lib/cities";
import { ALL_LOCAL_PAGES, LOCAL_KEYWORDS } from "@/lib/local-pages";
import { INTENT_PAGES } from "@/lib/intent-pages";
import { PORTFOLIO_ITEMS, PORTFOLIO_MORE } from "@/lib/portfolio";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://zerobug.ro";
}

export type SitemapEntry = {
  path: string;
  priority: number;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
};

/** Public marketing URLs included in sitemap.xml */
export function getSitemapEntries(): SitemapEntry[] {
  const staticPages: SitemapEntry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/servicii", priority: 0.9, changeFrequency: "weekly" },
    { path: "/servicii/oras", priority: 0.85, changeFrequency: "weekly" },
    { path: "/mentenanta", priority: 0.9, changeFrequency: "weekly" },
    { path: "/portofoliu", priority: 0.8, changeFrequency: "monthly" },
    { path: "/despre", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/termeni", priority: 0.3, changeFrequency: "yearly" },
    {
      path: "/politica-confidentialitate",
      priority: 0.3,
      changeFrequency: "yearly",
    },
  ];

  const categoryPages: SitemapEntry[] = SERVICE_CATEGORIES.map((c) => ({
    path: `/servicii/${c.slug}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
  }));

  const intentPages: SitemapEntry[] = INTENT_PAGES.map((p) => ({
    path: `/servicii/${p.slug}`,
    priority: 0.88,
    changeFrequency: "monthly" as const,
  }));

  const serviceSpokes: SitemapEntry[] = ALL_SERVICE_PAGES.map((p) => ({
    path: getServiceHref(p),
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const cityHubs: SitemapEntry[] = CITIES.map((c) => ({
    path: cityHubPath(c.slug),
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  const localSpokes: SitemapEntry[] = ALL_LOCAL_PAGES.map((p) => ({
    path: p.path,
    priority: 0.65,
    changeFrequency: "monthly" as const,
  }));

  const caseStudies: SitemapEntry[] = PORTFOLIO_ITEMS.map((p) => ({
    path: `/portofoliu/${p.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...intentPages,
    ...serviceSpokes,
    ...cityHubs,
    ...localSpokes,
    ...caseStudies,
  ];
}

/** Placeholders that must exist for a stored Convex llms template to be current. */
export const LLMS_REQUIRED_PLACEHOLDERS = [
  "{{SITE_URL}}",
  "{{SERVICE_LINKS}}",
  "{{INTENT_LINKS}}",
  "{{ALL_SERVICE_SPOKE_LINKS}}",
  "{{CITY_LINKS}}",
  "{{LOCAL_PAGE_LINKS}}",
  "{{CASE_STUDY_LINKS}}",
  "{{SITEMAP_URL_COUNT}}",
] as const;

export function isLlmsTemplateCurrent(template: string): boolean {
  return LLMS_REQUIRED_PLACEHOLDERS.every((p) => template.includes(p));
}

export const DEFAULT_ROBOTS_TXT = `User-agent: *
Allow: /

Disallow: /admin
Disallow: /api/
Disallow: /mentenanta/success

Sitemap: {{SITE_URL}}/sitemap.xml
`;

export const DEFAULT_LLMS_TXT = `# ZeroBug

> Agenție IT din România: web development, e-commerce, API & integrări / batch-uri, aplicații mobile, Google Ads tracking / analytics și mentenanță WordPress / WooCommerce.

ZeroBug (brand al ${ISSUER_DEFAULTS.companyName}) construiește și întreține produse digitale pentru companii din România — site-uri, magazine online, automatizări, tracking Ads și abonamente de mentenanță cu facturare lunară.

## Despre

- Brand: ${ISSUER_DEFAULTS.brandName}
- Companie: ${ISSUER_DEFAULTS.companyName}
- CUI: ${ISSUER_DEFAULTS.cui}
- Reg. Com.: ${ISSUER_DEFAULTS.regCom}
- Adresă: ${ISSUER_DEFAULTS.address}, România
- Telefon: ${ISSUER_DEFAULTS.phone}
- Email: ${ISSUER_DEFAULTS.email}
- Limbă site: română (ro-RO)
- Zona deservită: România (livrare remote; pagini locale pe orașe majore)
- Despre: {{SITE_URL}}/despre

## Ce oferim

- Creare website (prezentare, corporate, WordPress, Next.js, redesign)
- Creare / migrare / optimizare magazin online (WooCommerce, Shopify, custom)
- API & integrări (ERP/CRM, curieri, SmartBill, sync stocuri, batch-uri)
- Aplicații mobile (iOS, Android, Flutter)
- Google Ads conversion tracking, GA4, GTM, Enhanced Conversions, POAS
- Mentenanță WordPress / WooCommerce (update-uri, backup, securitate, support) — estimare: {{SITE_URL}}/mentenanta
- Capabilități adiționale: ${PORTFOLIO_MORE.join("; ")}

## Pagini principale

- Home: {{SITE_URL}}/
- Catalog servicii: {{SITE_URL}}/servicii
- Servicii pe oraș (index): {{SITE_URL}}/servicii/oras
- Mentenanță: {{SITE_URL}}/mentenanta
- Portofoliu: {{SITE_URL}}/portofoliu
- Despre: {{SITE_URL}}/despre
- Contact / ofertă: {{SITE_URL}}/contact
- Termeni și condiții: {{SITE_URL}}/termeni
- Politica de confidențialitate: {{SITE_URL}}/politica-confidentialitate

## Categorii servicii

{{SERVICE_LINKS}}

## Intent / money keywords (pagini umbrelă)

{{INTENT_LINKS}}

## Toate paginile de serviciu (spokes)

{{ALL_SERVICE_SPOKE_LINKS}}

## Orașe (hub-uri locale)

{{CITY_LINKS}}

## Keyword-uri locale acoperite

{{LOCAL_KEYWORD_LIST}}

## Pagini locale (serviciu × oraș)

{{LOCAL_PAGE_LINKS}}

## Case studies

{{CASE_STUDY_LINKS}}

## Contact

- Email: ${ISSUER_DEFAULTS.email}
- Telefon: ${ISSUER_DEFAULTS.phone}
- Formular: {{SITE_URL}}/contact
- Site: {{SITE_URL}}

## Pentru crawlere / agenți

- Sitemap ({{SITEMAP_URL_COUNT}} URL-uri publice indexabile): {{SITE_URL}}/sitemap.xml
- Robots: {{SITE_URL}}/robots.txt
- Acest fișier: {{SITE_URL}}/llms.txt
- Nu indexăm: /admin, /api/*, /mentenanta/success
`;

export function renderRobotsTxt(
  template: string,
  siteUrl = getSiteUrl(),
): string {
  return template.replaceAll("{{SITE_URL}}", siteUrl).trim() + "\n";
}

function truncate(text: string, max = 140): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trimEnd()}…`;
}

export function renderLlmsTxt(
  template: string,
  siteUrl = getSiteUrl(),
): string {
  const serviceLinks = SERVICE_CATEGORIES.map(
    (c) =>
      `- ${c.title}: ${siteUrl}/servicii/${c.slug}\n  ${truncate(c.description, 160)}`,
  ).join("\n");

  const intentLinks = INTENT_PAGES.map(
    (p) =>
      `- ${p.name}: ${siteUrl}/servicii/${p.slug}\n  ${truncate(p.seoDescription, 160)}`,
  ).join("\n");

  // Keep legacy placeholder working if an old custom template still uses it
  const legacySpokeSample = ALL_SERVICE_PAGES.filter(
    (p) => p.categorySlug === "web-development",
  )
    .slice(0, 8)
    .map((p) => `- ${p.name}: ${siteUrl}${getServiceHref(p)}`)
    .join("\n");

  const allSpokeLinks = SERVICE_CATEGORIES.map((cat) => {
    const spokes = ALL_SERVICE_PAGES.filter((p) => p.categorySlug === cat.slug);
    const lines = spokes
      .map((p) => `  - ${p.name}: ${siteUrl}${getServiceHref(p)}`)
      .join("\n");
    return `### ${cat.title} (${spokes.length})\n${lines}`;
  }).join("\n\n");

  const cityLinks = CITIES.map(
    (c) =>
      `- ${c.name} (județ ${c.county}): ${siteUrl}${cityHubPath(c.slug)}`,
  ).join("\n");

  const localKeywordList = LOCAL_KEYWORDS.map(
    (k) =>
      `- ${k.name} (slug: ${k.slug}) → național: ${siteUrl}${k.nationalPath ?? `/servicii/${k.slug}`}`,
  ).join("\n");

  const localPageLinks = CITIES.map((city) => {
    const pages = ALL_LOCAL_PAGES.filter((p) => p.citySlug === city.slug);
    const lines = pages
      .map((p) => `  - ${p.name}: ${siteUrl}${p.path}`)
      .join("\n");
    return `### ${city.name} (${pages.length})\n${lines}`;
  }).join("\n\n");

  const caseStudyLinks = PORTFOLIO_ITEMS.map(
    (p) =>
      `- ${p.title} (${p.category}): ${siteUrl}/portofoliu/${p.slug}\n  Live: ${p.url}\n  ${truncate(p.description, 180)}`,
  ).join("\n");

  const urlCount = String(getSitemapEntries().length);

  return (
    template
      .replaceAll("{{SITE_URL}}", siteUrl)
      .replaceAll("{{SERVICE_LINKS}}", serviceLinks)
      .replaceAll("{{SERVICE_SPOKE_LINKS}}", legacySpokeSample)
      .replaceAll("{{ALL_SERVICE_SPOKE_LINKS}}", allSpokeLinks)
      .replaceAll("{{INTENT_LINKS}}", intentLinks)
      .replaceAll("{{CITY_LINKS}}", cityLinks)
      .replaceAll("{{LOCAL_KEYWORD_LIST}}", localKeywordList)
      .replaceAll("{{LOCAL_PAGE_LINKS}}", localPageLinks)
      .replaceAll("{{CASE_STUDY_LINKS}}", caseStudyLinks)
      .replaceAll("{{SITEMAP_URL_COUNT}}", urlCount)
      .trim() + "\n"
  );
}

/** Seconds in one week — sitemap / robots / llms + Vercel cron (luni 03:00 UTC) */
export const SITEMAP_REVALIDATE_SECONDS = 60 * 60 * 24 * 7;
