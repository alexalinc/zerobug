import { v } from "convex/values";
import { mutation, query, internalMutation } from "./_generated/server";
import { requireAdminSession, requireBridgeSecret } from "./lib/adminGate";

const DEFAULT_ROBOTS = `User-agent: *
Allow: /

Disallow: /admin
Disallow: /api/
Disallow: /mentenanta/success

Sitemap: {{SITE_URL}}/sitemap.xml
`;

/** Keep placeholders in sync with src/lib/seo.ts DEFAULT_LLMS_TXT */
const DEFAULT_LLMS = `# ZeroBug

> Agenție IT din România: web development, e-commerce, API & integrări / batch-uri, aplicații mobile, Google Ads tracking / analytics și mentenanță WordPress / WooCommerce.

ZeroBug (brand al SC AXP GLOBAL RETAIL SRL) construiește și întreține produse digitale pentru companii din România — site-uri, magazine online, automatizări, tracking Ads și abonamente de mentenanță cu facturare lunară.

## Despre

- Brand: ZeroBug
- Companie: SC AXP GLOBAL RETAIL SRL
- CUI: RO48715417
- Reg. Com.: J2023001304021
- Adresă: Str. Principala nr. 1290, România
- Telefon: 0773319554
- Email: contact@zerobug.ro
- Limbă site: română (ro-RO)
- Zona deservită: România (livrare remote; pagini locale pe orașe majore)
- Despre: {{SITE_URL}}/despre

## Ce oferim

- Creare website (prezentare, corporate, WordPress, Next.js, redesign)
- Creare / migrare / optimizare magazin online (WooCommerce, Shopify, custom)
- API & integrări (ERP/CRM, curieri, SmartBill, sync stocuri, batch-uri)
- Aplicații mobile (iOS, Android, Flutter)
- Google Ads conversion tracking, GA4, GTM, Enhanced Conversions, POAS
- Mentenanță WordPress / WooCommerce — estimare: {{SITE_URL}}/mentenanta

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

- Email: contact@zerobug.ro
- Telefon: 0773319554
- Formular: {{SITE_URL}}/contact
- Site: {{SITE_URL}}

## Pentru crawlere / agenți

- Sitemap ({{SITEMAP_URL_COUNT}} URL-uri publice indexabile): {{SITE_URL}}/sitemap.xml
- Robots: {{SITE_URL}}/robots.txt
- Acest fișier: {{SITE_URL}}/llms.txt
- Nu indexăm: /admin, /api/*, /mentenanta/success
`;

const seoDoc = v.object({
  _id: v.optional(v.id("seoSettings")),
  robotsTxt: v.string(),
  llmsTxt: v.string(),
  sitemapLastGeneratedAt: v.optional(v.number()),
  updatedAt: v.number(),
});

export const get = query({
  args: {},
  returns: seoDoc,
  handler: async (ctx) => {
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    if (!existing) {
      return {
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        sitemapLastGeneratedAt: undefined,
        updatedAt: 0,
      };
    }
    return {
      _id: existing._id,
      robotsTxt: existing.robotsTxt,
      llmsTxt: existing.llmsTxt,
      sitemapLastGeneratedAt: existing.sitemapLastGeneratedAt,
      updatedAt: existing.updatedAt,
    };
  },
});

export const upsert = mutation({
  args: {
    sessionToken: v.string(),
    robotsTxt: v.string(),
    llmsTxt: v.string(),
  },
  returns: v.id("seoSettings"),
  handler: async (ctx, args) => {
    await requireAdminSession(args.sessionToken);
    if (args.robotsTxt.length > 50_000 || args.llmsTxt.length > 100_000) {
      throw new Error("Conținut SEO prea mare");
    }
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    const now = Date.now();
    if (existing) {
      await ctx.db.patch(existing._id, {
        robotsTxt: args.robotsTxt,
        llmsTxt: args.llmsTxt,
        updatedAt: now,
      });
      return existing._id;
    }
    return await ctx.db.insert("seoSettings", {
      key: "main",
      robotsTxt: args.robotsTxt,
      llmsTxt: args.llmsTxt,
      updatedAt: now,
    });
  },
});

export const markSitemapGenerated = mutation({
  args: { sessionToken: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdminSession(args.sessionToken);
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    const now = Date.now();
    if (existing) {
      await ctx.db.patch(existing._id, {
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    } else {
      await ctx.db.insert("seoSettings", {
        key: "main",
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    }
    return null;
  },
});

/**
 * Cron-only path: writes fixed templates (no arbitrary content from caller).
 * Auth via CRON_SECRET — never accept robots/llms body over the bridge.
 */
export const resetDefaultsFromCron = mutation({
  args: { bridgeSecret: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    requireBridgeSecret(args.bridgeSecret, "CRON_SECRET");
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    const now = Date.now();
    if (existing) {
      await ctx.db.patch(existing._id, {
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    } else {
      await ctx.db.insert("seoSettings", {
        key: "main",
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    }
    return null;
  },
});

export const markSitemapGeneratedInternal = internalMutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    const now = Date.now();
    if (existing) {
      await ctx.db.patch(existing._id, {
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    } else {
      await ctx.db.insert("seoSettings", {
        key: "main",
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        sitemapLastGeneratedAt: now,
        updatedAt: now,
      });
    }
    return null;
  },
});

export const seedDefaults = mutation({
  args: { sessionToken: v.string() },
  returns: v.null(),
  handler: async (ctx, args) => {
    await requireAdminSession(args.sessionToken);
    const existing = await ctx.db
      .query("seoSettings")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    if (!existing) {
      await ctx.db.insert("seoSettings", {
        key: "main",
        robotsTxt: DEFAULT_ROBOTS,
        llmsTxt: DEFAULT_LLMS,
        updatedAt: Date.now(),
      });
    }
    return null;
  },
});
