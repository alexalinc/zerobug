export type PortfolioRelatedLink = {
  label: string;
  href: string;
};

export type PortfolioItem = {
  slug: string;
  title: string;
  url: string;
  urlLabel: string;
  category: string;
  image: string;
  description: string;
  highlights: string[];
  /** SEO for /portofoliu/[slug] */
  seoTitle: string;
  seoDescription: string;
  challenge: string;
  solution: string;
  results: string[];
  relatedLinks: PortfolioRelatedLink[];
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: "spido",
    title: "Spido.ro",
    url: "https://spido.ro/",
    urlLabel: "spido.ro",
    category: "Platformă web · Asigurări",
    image: "/images/portfolio/spido.jpg",
    description:
      "Platformă RCA 100% online: calculator multi-pas, comparare oferte de la asigurători, plată online (inclusiv rate TBI Bank) și emitere poliță pe email — fără drumuri la ghișeu.",
    highlights: [
      "Flux 3 pași: vehicul → client → oferte",
      "Autofill după nr. înmatriculare / VIN",
      "Integrare asigurători & plăți",
    ],
    seoTitle: "Spido.ro — platformă RCA online | ZeroBug",
    seoDescription:
      "Case study Spido.ro: calculator RCA multi-pas, comparare oferte, plăți și emitere poliță. Platformă web custom livrată de ZeroBug.",
    challenge:
      "Vânzarea RCA trebuia să fie 100% online: date vehicul/client, oferte de la mai mulți asigurători, plată (inclusiv rate) și poliță pe email — fără birou fizic.",
    solution:
      "Am construit un flux multi-pas pe web, cu autofill după număr de înmatriculare/VIN, integrări asigurători și plăți, plus UX clar pe mobil pentru conversie.",
    results: [
      "Emitere poliță end-to-end fără ghișeu",
      "Flux pe 3 pași ușor de urmărit pe mobil",
      "Bază tehnică pentru noi produse de asigurare",
    ],
    relatedLinks: [
      { label: "Creare website", href: "/servicii/creare-website" },
      {
        label: "Website Next.js",
        href: "/servicii/web-development/website-next-js-react",
      },
      { label: "API & integrări", href: "/servicii/api-integrari" },
    ],
  },
  {
    slug: "profit-bid",
    title: "Profit Bid",
    url: "https://profit-bid.com/",
    urlLabel: "profit-bid.com",
    category: "SaaS · Ads & e-commerce",
    image: "/images/portfolio/profit-bid.jpg",
    description:
      "SaaS de profit-based bidding: conectează magazinul la Google Ads, Meta, TikTok și altele, calculează POAS real (COGS, taxe, VAT) și scalează doar campaniile profitabile.",
    highlights: [
      "POAS dashboard & product labels A/C/X",
      "Sync WooCommerce / Shopify → ad platforms",
      "Pixel first-party & upload conversii",
    ],
    seoTitle: "Profit Bid — POAS & profit tracking Ads | ZeroBug",
    seoDescription:
      "Case study Profit Bid: SaaS POAS, sync Woo/Shopify → Ads, conversii și label-uri pe profit. Tracking Google Ads livrat de ZeroBug.",
    challenge:
      "Magazinele optimizau pe ROAS, nu pe profit: fără COGS și taxe în loop, Ads scala campanii care arătau bine dar pierdeau bani.",
    solution:
      "Am livrat un SaaS care sincronizează catalogul, calculează POAS (revenue − ads − COGS − taxe) și împinge label-uri / conversii spre platformele de ads.",
    results: [
      "Decizii pe profit, nu doar pe revenue",
      "Integrare WooCommerce / Shopify",
      "Upload conversii și pixel first-party",
    ],
    relatedLinks: [
      { label: "Google Ads tracking", href: "/servicii/google-ads-tracking" },
      {
        label: "POAS tracking",
        href: "/servicii/google-ads-analytics/poas-tracking",
      },
      {
        label: "Optimizare magazin online",
        href: "/servicii/optimizare-magazin-online",
      },
    ],
  },
  {
    slug: "bijuteriairis",
    title: "Bijuteria Iris",
    url: "https://bijuteriairis.ro/",
    urlLabel: "bijuteriairis.ro",
    category: "E-commerce · WooCommerce",
    image: "/images/portfolio/bijuteriairis.jpg",
    description:
      "Magazin online pentru bijuterii, parfumuri și cadouri: catalog pe colecții, checkout, livrare rapidă și prezență digitală legată de magazinul fizic din Ineu.",
    highlights: [
      "Catalog & colecții (argint, parfumuri, ceasuri)",
      "Checkout & livrare RO",
      "Recenzii și UX orientat pe conversie",
    ],
    seoTitle: "Bijuteria Iris — magazin WooCommerce | ZeroBug",
    seoDescription:
      "Case study Bijuteria Iris: magazin WooCommerce cu catalog pe colecții, checkout și livrare RO. Creare magazin online ZeroBug.",
    challenge:
      "Brandul fizic din Ineu avea nevoie de un shop online clar pe colecții, cu checkout și livrare în România, fără să piardă identitatea magazinului.",
    solution:
      "Magazin WooCommerce pe colecții (bijuterii, parfumuri, ceasuri), UX pe conversie, plăți/livrări RO și legătură cu prezența fizică.",
    results: [
      "Catalog ușor de navigat pe mobil",
      "Checkout și livrare națională",
      "Bază pentru campanii și recenzii",
    ],
    relatedLinks: [
      { label: "Creare magazin online", href: "/servicii/creare-magazin-online" },
      {
        label: "Magazin WooCommerce",
        href: "/servicii/e-commerce/creare-magazin-woocommerce",
      },
      {
        label: "Mentenanță WordPress",
        href: "/servicii/mentenanta-wordpress",
      },
    ],
  },
  {
    slug: "mercana",
    title: "Mercana",
    url: "https://mercana.ro/",
    urlLabel: "mercana.ro",
    category: "E-commerce · Marketplace",
    image: "/images/portfolio/mercana.jpg",
    description:
      "Magazin online multi-categorie (beauty, casă, sport, copii) cu produsuri verificate, branduri și livrare națională — focus pe catalog și experiență de cumpărare.",
    highlights: [
      "Catalog multi-categorie",
      "Listări produs & branduri",
      "Checkout și livrare în RO",
    ],
    seoTitle: "Mercana — e-commerce multi-categorie | ZeroBug",
    seoDescription:
      "Case study Mercana: magazin online multi-categorie, branduri și livrare națională. Dezvoltare e-commerce ZeroBug.",
    challenge:
      "Un catalog larg (beauty, casă, sport, copii) trebuia să rămână ușor de căutat și de cumpărat, cu livrare în toată țara.",
    solution:
      "Structură multi-categorie, listări pe branduri, checkout și livrare RO — focus pe performanță și claritate pe mobil.",
    results: [
      "Navigare pe categorii și branduri",
      "Experiență de cumpărare coerentă pe volum mare de SKU",
      "Pregătit pentru scaling catalog",
    ],
    relatedLinks: [
      { label: "Creare magazin online", href: "/servicii/creare-magazin-online" },
      {
        label: "Optimizare magazin",
        href: "/servicii/optimizare-magazin-online",
      },
      { label: "E-commerce", href: "/servicii/e-commerce" },
    ],
  },
  {
    slug: "wootrack",
    title: "WooTrack App",
    url: "https://play.google.com/store/apps/details?id=com.zeropoint.wootrack&hl=en",
    urlLabel: "Google Play",
    category: "Aplicație mobilă · WooCommerce",
    image: "/images/portfolio/wootrack.jpg",
    description:
      "Aplicație Android pentru magazine WooCommerce: vânzări, comenzi, KPI-uri, notificări în timp real și integrare Google Ads / Merchant Center pentru profit (revenue − ads − COGS).",
    highlights: [
      "Dashboard vânzări & comenzi",
      "Push la comenzi noi",
      "Google Ads + GMC profit tracking",
    ],
    seoTitle: "WooTrack — app WooCommerce & profit Ads | ZeroBug",
    seoDescription:
      "Case study WooTrack: aplicație Android pentru magazine WooCommerce, KPI-uri, push și profit tracking Google Ads. ZeroBug.",
    challenge:
      "Ownerii de magazine Woo voiau KPI-uri și alerte pe telefon — plus vizibilitate pe profit după ads, nu doar pe revenue.",
    solution:
      "App Android legată de WooCommerce: dashboard vânzări/comenzi, push la comenzi noi și legătură cu Google Ads / Merchant Center pe profit.",
    results: [
      "Monitorizare magazin din buzunar",
      "Push în timp real la comenzi",
      "Bază pentru decizii pe profit ads",
    ],
    relatedLinks: [
      { label: "Aplicație mobilă", href: "/servicii/aplicatie-mobila" },
      {
        label: "Flutter cross-platform",
        href: "/servicii/aplicatii-mobile/aplicatii-flutter-cross-platform",
      },
      { label: "Google Ads tracking", href: "/servicii/google-ads-tracking" },
    ],
  },
  {
    slug: "clinicadronelor",
    title: "Clinica Dronelor",
    url: "https://clinicadronelor.ro/",
    urlLabel: "clinicadronelor.ro",
    category: "Website · Service DJI",
    image: "/images/portfolio/clinicadronelor.jpg",
    description:
      "Site de prezentare și lead-uri pentru service specializat DJI: formular reparații, flux curier gratuit, portofoliu lucrări, prețuri estimative și SEO local pe service drone.",
    highlights: [
      "Formular ofertă / ridicare curier",
      "Prezentare servicii & garanție",
      "Focus conversie lead-uri service",
    ],
    seoTitle: "Clinica Dronelor — website service DJI | ZeroBug",
    seoDescription:
      "Case study Clinica Dronelor: website de lead-uri pentru service DJI, formular reparații și SEO local. Creare website ZeroBug.",
    challenge:
      "Service-ul DJI avea nevoie de lead-uri online: formular clar, ridicare curier, dovezi de lucru și vizibilitate pe căutări locale.",
    solution:
      "Website de prezentare orientat pe conversie: formular ofertă, flux curier, portofoliu lucrări, prețuri estimative și bază SEO locală.",
    results: [
      "Canal de lead-uri fără dependență de social",
      "Mesaj clar pe service & garanție",
      "Structură pregătită pentru SEO local",
    ],
    relatedLinks: [
      { label: "Creare website", href: "/servicii/creare-website" },
      {
        label: "Website de prezentare",
        href: "/servicii/web-development/creare-website-de-prezentare",
      },
      { label: "Servicii pe oraș", href: "/servicii/oras" },
    ],
  },
];

export function getPortfolioItem(slug: string): PortfolioItem | undefined {
  return PORTFOLIO_ITEMS.find((p) => p.slug === slug);
}

export function getRelatedPortfolio(
  slug: string,
  limit = 3,
): PortfolioItem[] {
  return PORTFOLIO_ITEMS.filter((p) => p.slug !== slug).slice(0, limit);
}

export const PORTFOLIO_MORE = [
  "Scrappere & automatizări de date",
  "Implementări API (ERP, CRM, curieri, plăți)",
  "Soft-uri scanare & gestiune stoc e-commerce",
  "Tracking Google Ads / POAS / Merchant Center",
  "Integrări WooCommerce & Shopify custom",
];
