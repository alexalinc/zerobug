import type { ServiceFaq, ServiceProcessStep } from "@/lib/service-pages/types";

export type IntentPage = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  benefits: string[];
  includes: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  /** Links to national spokes / categories */
  ctaLinks: { label: string; href: string }[];
  categorySlug: string;
  image?: string;
  showMaintenanceCta?: boolean;
};

const PROCESS_BUILD: ServiceProcessStep[] = [
  {
    title: "Brief",
    body: "Clarificăm obiectivul, catalogul, canalele de vânzare și constrângerile.",
  },
  {
    title: "Recomandare platformă",
    body: "Woo, Shopify sau custom — pe baza volumului, echipei și bugetului.",
  },
  {
    title: "Build",
    body: "Design, catalog, checkout, plăți, livrări — pe etape cu preview.",
  },
  {
    title: "Lansare",
    body: "Go-live, tracking, handoff și opțiuni de mentenanță.",
  },
];

const PROCESS_WEBSITE: ServiceProcessStep[] = [
  {
    title: "Discovery",
    body: "Servicii, audiență, competitorii direcți și ce trebuie să convertească site-ul.",
  },
  {
    title: "Structură & mesaj",
    body: "Sitemap, wireframe și copy pe paginile care aduc lead-uri.",
  },
  {
    title: "Design & build",
    body: "UI pe brand, implementare WordPress sau Next.js, formular și CTA-uri.",
  },
  {
    title: "Go-live & SEO tehnic",
    body: "Redirect-uri dacă e redesign, meta, viteză, handoff și training scurt.",
  },
];

const PROCESS_MAINTENANCE: ServiceProcessStep[] = [
  {
    title: "Audit",
    body: "Starea site-ului, plugin-urile, backup-urile și riscurile de securitate.",
  },
  {
    title: "Plan",
    body: "Alegi pachetul de mentenanță potrivit pentru trafic și complexitate.",
  },
  {
    title: "Onboarding",
    body: "Accese, checklist de monitorizare și primul ciclu de update-uri.",
  },
  {
    title: "Operare",
    body: "Update-uri lunare, backup, intervenții și raport scurt.",
  },
];

const PROCESS_OPTIMIZE: ServiceProcessStep[] = [
  {
    title: "Audit",
    body: "Viteză, checkout, UX mobil și tracking — ce pierde comenzi acum.",
  },
  {
    title: "Priorități",
    body: "Lista scurtă pe impact: Core Web Vitals, fricțiune checkout, conversii.",
  },
  {
    title: "Implementare",
    body: "Fix-uri pe staging, teste pe fluxul real de comandă.",
  },
  {
    title: "Măsurare",
    body: "Before/after pe viteză și conversie; recomandări pentru Ads.",
  },
];

const PROCESS_INTEGRATION: ServiceProcessStep[] = [
  {
    title: "Mapare flux",
    body: "Comandă → stoc / factură / curier: ce trebuie automatizat și ce rămâne manual.",
  },
  {
    title: "Design API",
    body: "Endpoints, retry, erori, mapare TVA/produse și edge cases.",
  },
  {
    title: "Implementare",
    body: "Conector pe staging, loguri și alerte când sync-ul pică.",
  },
  {
    title: "Go-live",
    body: "Cutover controlat, documentație pentru contabil / operațiuni.",
  },
];

const PROCESS_MIGRATE: ServiceProcessStep[] = [
  {
    title: "Audit sursă",
    body: "Catalog, clienți, comenzi, URL-uri și plugin-uri critice pe magazinul actual.",
  },
  {
    title: "Plan migrare",
    body: "Mapare date, redirect-uri 301, fereastră de cutover și rollback.",
  },
  {
    title: "Import pe staging",
    body: "Produse, variante, clienți, istorice — smoke tests înainte de go-live.",
  },
  {
    title: "Cutover",
    body: "DNS / publish, verificare SEO și comenzi live în primele ore.",
  },
];

const PROCESS_TRACKING: ServiceProcessStep[] = [
  {
    title: "Audit tracking",
    body: "Tag-uri existente, consent mode, conversii dublate sau lipsă.",
  },
  {
    title: "Arhitectură",
    body: "GA4, GTM, Ads, Enhanced Conversions — ce rulează client vs server.",
  },
  {
    title: "Implementare",
    body: "Evenimente, teste pe preview GTM, documentație pentru media buyer.",
  },
  {
    title: "Validare",
    body: "DebugView, conversii de test, handoff și checklist de mentenanță.",
  },
];

const PROCESS_MOBILE: ServiceProcessStep[] = [
  {
    title: "Discovery",
    body: "Use-case (shop, loialitate, operațiuni), platforme și integrări obligatorii.",
  },
  {
    title: "UX & scope",
    body: "Fluxuri cheie, wireframe și ce e MVP vs faza 2.",
  },
  {
    title: "Build",
    body: "Flutter sau nativ, API, push, QA pe device-uri reale.",
  },
  {
    title: "Lansare stores",
    body: "App Store / Play, listing, monitoring crash și mentenanță.",
  },
];

/** National umbrella / money-keyword pages under /servicii/[slug] */
export const INTENT_PAGES: IntentPage[] = [
  {
    slug: "creare-magazin-online",
    name: "Creare magazin online",
    seoTitle: "Creare magazin online | ZeroBug",
    seoDescription:
      "Creare magazin online în România: WooCommerce, Shopify sau custom. Catalog, checkout, plăți, curieri. Ofertă pe etape de la ZeroBug.",
    h1: "Creare magazin online pentru afaceri din România",
    intro:
      "Vrei să vinzi online? Te ajutăm să alegi platforma potrivită și să lansezi un magazin care încasează: produse clare, checkout fluid, plăți și livrări. WooCommerce, Shopify sau build custom — pe obiectiv, nu pe modă. Lucrăm cu branduri D2C și retaileri din toată țara, cu ofertă pe etape și tracking pregătit pentru Ads.",
    benefits: [
      "Recomandare Woo vs Shopify vs custom, pe datele tale",
      "Checkout și fluxuri de comandă pe conversie",
      "Integrări RO: plăți, curieri, SmartBill",
      "Pregătit pentru Google Ads și Merchant Center",
      "Mentenanță și optimizare după lansare",
    ],
    includes: [
      "Discovery scurt (catalog, volum, echipă)",
      "Propunere platformă + scope",
      "Design pe brand",
      "Implementare magazin",
      "Plăți, shipping, email-uri de comandă",
      "Checklist go-live + tracking de bază",
    ],
    process: PROCESS_BUILD,
    faqs: [
      {
        question: "WooCommerce sau Shopify?",
        answer:
          "Shopify e rapid de operat și hostat. WooCommerce dă control maxim pe WordPress. Custom (Next.js) când ai fluxuri atipice. În ofertă alegem împreună.",
      },
      {
        question: "Cât costă un magazin online?",
        answer:
          "Depinde de catalog, design și integrări. Trimite un brief — îți dăm un interval realist pe etape, fără preț inventat pe site.",
      },
      {
        question: "Puteți migra magazinul existent?",
        answer:
          "Da — Shopify↔Woo, Magento/PrestaShop și altele. Planificăm redirect-uri SEO și cutover.",
      },
      {
        question: "Includeți facturare și curieri din România?",
        answer:
          "Da. Legăm plăți, curieri și SmartBill (sau echivalent) de fluxul de comenzi, ca operațiunile să nu rămână manuale.",
      },
    ],
    ctaLinks: [
      {
        label: "Magazin WooCommerce",
        href: "/servicii/e-commerce/creare-magazin-woocommerce",
      },
      {
        label: "Dezvoltare Shopify",
        href: "/servicii/e-commerce/dezvoltare-shopify",
      },
      {
        label: "Magazin Next.js",
        href: "/servicii/web-development/magazin-online-next-js-react",
      },
      {
        label: "Optimizare magazin",
        href: "/servicii/optimizare-magazin-online",
      },
      {
        label: "Migrare magazin",
        href: "/servicii/migrare-magazin-online",
      },
      {
        label: "Vezi pe oraș",
        href: "/servicii/oras",
      },
    ],
    categorySlug: "e-commerce",
    image: "/images/portfolio/bijuteriairis.jpg",
  },
  {
    slug: "creare-website",
    name: "Creare website",
    seoTitle: "Creare website | ZeroBug",
    seoDescription:
      "Creare website pentru firme din România: prezentare, corporate, WordPress sau Next.js. Design, SEO tehnic, ofertă pe etape.",
    h1: "Creare website pentru afaceri din România",
    intro:
      "Un website bun explică oferta și aduce lead-uri — nu e doar o broșură online. Construim site-uri de prezentare, corporate și landing-uri pe WordPress sau Next.js, cu structură pe conversie, performanță pe mobil și bază SEO tehnică. Poți edita singur conținutul sau lăsăm noi paginile pe release.",
    benefits: [
      "Structură pe conversie (servicii → dovezi → contact)",
      "Mobil-first și Core Web Vitals sănătoase",
      "SEO tehnic de bază: meta, headings, sitemap, viteză",
      "CMS când ai nevoie să editezi singur",
      "Formular și CTA-uri vizibile pe fiecare pagină cheie",
    ],
    includes: [
      "Sitemap + mesaj pe paginile principale",
      "Design pe brand (sau pe ghidul tău existent)",
      "Implementare WordPress sau Next.js",
      "Formulare / CTA / tracking de bază",
      "Go-live, redirect-uri dacă e cazul, handoff",
    ],
    process: PROCESS_WEBSITE,
    faqs: [
      {
        question: "WordPress sau Next.js?",
        answer:
          "WordPress pentru editare familiară și blog. Next.js pentru performanță, UI custom și landing-uri care trebuie să încarce rapid. Te ghidăm după obiectiv și cine editează site-ul.",
      },
      {
        question: "Cât durează un website de prezentare?",
        answer:
          "De obicei 2–4 săptămâni după brief și materiale (texte, logo, poze). Landing-urile simple pot fi mai rapide; corporate cu multe pagini ia mai mult.",
      },
      {
        question: "Faceți și redesign pe site-ul existent?",
        answer:
          "Da. Păstrăm URL-urile valoroase, migrăm conținutul și setăm redirect-uri 301 ca să nu pierzi semnalele SEO.",
      },
      {
        question: "Includeți SEO după lansare?",
        answer:
          "Livrăm SEO tehnic la go-live. Conținutul pe termen lung (articole, landing-uri pe keyword) e opțional, pe etape separate.",
      },
    ],
    ctaLinks: [
      {
        label: "Website de prezentare",
        href: "/servicii/web-development/creare-website-de-prezentare",
      },
      {
        label: "Website WordPress",
        href: "/servicii/web-development/website-wordpress",
      },
      {
        label: "Website Next.js",
        href: "/servicii/web-development/website-next-js-react",
      },
      {
        label: "Redesign website",
        href: "/servicii/web-development/redesign-website",
      },
      {
        label: "Mentenanță WordPress",
        href: "/servicii/mentenanta-wordpress",
      },
      { label: "Servicii pe oraș", href: "/servicii/oras" },
    ],
    categorySlug: "web-development",
    image: "/images/portfolio/spido.jpg",
    showMaintenanceCta: true,
  },
  {
    slug: "mentenanta-wordpress",
    name: "Mentenanță WordPress",
    seoTitle: "Mentenanță WordPress | ZeroBug",
    seoDescription:
      "Mentenanță WordPress și WooCommerce: update-uri, backup, securitate, support. Abonament lunar — estimare pe zerobug.ro/mentenanta.",
    h1: "Mentenanță WordPress & WooCommerce",
    intro:
      "Update-uri, backup, securitate și cineva care răspunde când e urgent. Oferim mentenanță lunară pentru site-uri și magazine WordPress din România — cost predictibil, fără surprize la fiecare patch. Poți începe cu un audit scurt, apoi treci pe abonament.",
    benefits: [
      "Cost lunar predictibil (de la 19,99 € + TVA)",
      "Update-uri controlate pe core, teme și plugin-uri",
      "Backup și monitorizare de bază",
      "Intervenții la incidente și cleanup malware când e nevoie",
      "Raport lunar scurt — știi ce s-a schimbat",
    ],
    includes: [
      "Update core / plugin-uri / teme",
      "Backup regulat",
      "Scan securitate de bază",
      "Raport lunar",
      "Ore support conform planului ales",
    ],
    process: PROCESS_MAINTENANCE,
    faqs: [
      {
        question: "Aveți și cleanup malware?",
        answer:
          "Da. Curățăm, securizăm, apoi trecem pe mentenanță ca să reducem riscul de recidivă.",
      },
      {
        question: "Merge și pe WooCommerce?",
        answer:
          "Da — magazinele Woo au nevoie de update-uri atente (checkout, plăți, plugin-uri). Planurile țin cont de complexitate și trafic.",
      },
      {
        question: "Cât de repede răspundeți la incidente?",
        answer:
          "SLA-ul depinde de plan. În ofertă / pe pagina de mentenanță vezi intervalele; urgențele de tip site down au prioritate.",
      },
      {
        question: "Pot estima prețul singur?",
        answer:
          "Da — pe /mentenanta completezi un chestionar scurt și vezi live un interval de preț înainte să trimiți cererea.",
      },
    ],
    ctaLinks: [
      { label: "Estimare mentenanță", href: "/mentenanta" },
      {
        label: "WordPress / WooCommerce",
        href: "/servicii/wordpress-woocommerce",
      },
      {
        label: "Creare website WordPress",
        href: "/servicii/web-development/website-wordpress",
      },
      {
        label: "Creare magazin WooCommerce",
        href: "/servicii/e-commerce/creare-magazin-woocommerce",
      },
      { label: "Pe oraș", href: "/servicii/oras" },
    ],
    categorySlug: "wordpress-woocommerce",
    image: "/images/portfolio/mercana.jpg",
    showMaintenanceCta: true,
  },
  {
    slug: "optimizare-magazin-online",
    name: "Optimizare magazin online",
    seoTitle: "Optimizare magazin online | ZeroBug",
    seoDescription:
      "Optimizare magazin online: viteză, checkout, conversie, tracking GA4/Ads. WooCommerce și Shopify.",
    h1: "Optimizare magazin online — viteză și conversie",
    intro:
      "Magazinul există, dar e lent, pierde comenzi în checkout sau Ads nu are date de încredere? Optimizăm performanța, UX-ul de cumpărare și măsurarea — pe WooCommerce, Shopify sau shop custom — ca organicul și Ads să aibă pe ce să lucreze.",
    benefits: [
      "Core Web Vitals și timp de încărcare pe mobil",
      "Checkout mai clar, mai puține abandonuri",
      "Tracking corect (GA4 / Ads) ca să optimizezi pe date reale",
      "Prioritizare pe impact, nu pe cosmetică",
      "Raport before/after ca să vezi ce s-a schimbat",
    ],
    includes: [
      "Audit tehnic + UX scurt pe fluxul de comandă",
      "Fix-uri de viteză (asset-uri, cache, query-uri grele)",
      "Îmbunătățiri checkout / mobile",
      "Verificare conversii și tag-uri",
      "Recomandări pentru următoarea iterație",
    ],
    process: PROCESS_OPTIMIZE,
    faqs: [
      {
        question: "Lucrați pe Woo și Shopify?",
        answer: "Da, pe ambele — plus magazine custom când e cazul.",
      },
      {
        question: "Trebuie rebuild complet?",
        answer:
          "Rareori. Începem cu audit și fixăm ce aduce cel mai mult: viteză, fricțiune checkout, tracking. Rebuild doar dacă platforma e un blocaj real.",
      },
      {
        question: "Ajută și campaniile Google Ads?",
        answer:
          "Da, indirect: un shop rapid + conversii măsurate corect face Ads mai eficient. Putem lega și un audit de tracking dedicat.",
      },
      {
        question: "Cât durează o optimizare?",
        answer:
          "Un sprint tipic e 1–3 săptămâni, în funcție de stack și de câte pagini/template-uri atingem.",
      },
    ],
    ctaLinks: [
      {
        label: "Optimizare e-commerce (detalii)",
        href: "/servicii/e-commerce/optimizare-magazin-online",
      },
      {
        label: "Google Ads tracking",
        href: "/servicii/google-ads-tracking",
      },
      {
        label: "Creare magazin online",
        href: "/servicii/creare-magazin-online",
      },
      {
        label: "Migrare magazin",
        href: "/servicii/migrare-magazin-online",
      },
    ],
    categorySlug: "e-commerce",
    image: "/images/portfolio/bijuteriairis.jpg",
  },
  {
    slug: "integrare-smartbill",
    name: "Integrare SmartBill",
    seoTitle: "Integrare SmartBill | ZeroBug",
    seoDescription:
      "Integrare SmartBill cu WooCommerce, Shopify sau ERP: facturi automate din comenzi. Pentru magazine din România.",
    h1: "Integrare SmartBill pentru magazine online",
    intro:
      "Facturile pleacă din comenzi, nu din copy-paste. Legăm SmartBill de WooCommerce, Shopify sau ERP ca contabilitatea să țină pasul cu volumul — mapare TVA, produse, clienți și retry când API-ul e lent.",
    benefits: [
      "Automatizare facturi din comenzi",
      "Mai puține erori umane pe TVA și date client",
      "Mapare produse / cotă TVA pe fluxul tău",
      "Loguri și handoff clar pentru contabil",
      "Potrivit Woo, Shopify sau sisteme custom via API",
    ],
    includes: [
      "Analiză flux comandă → factură",
      "Implementare API SmartBill",
      "Mapare produse / TVA / serii",
      "Teste pe staging",
      "Documentare pentru operațiuni și contabil",
    ],
    process: PROCESS_INTEGRATION,
    faqs: [
      {
        question: "Merge cu WooCommerce?",
        answer: "Da — și cu Shopify sau sisteme custom via API.",
      },
      {
        question: "Contabilul nostru folosește deja SmartBill — e ok?",
        answer:
          "Da. Lucrăm pe contul existent și mapăm exact ce așteaptă contabilitatea (serii, tipuri document, clienți).",
      },
      {
        question: "Facturăm automat și stornările?",
        answer:
          "Putem — depinde de regulile tale. În brief clarificăm ce documente se emit la anulare / retur.",
      },
      {
        question: "Aveți și alte integrări de facturare?",
        answer:
          "Da, pe zona API & integrări lucrăm și cu alte sisteme RO / ERP. Spune-ne stack-ul în ofertă.",
      },
    ],
    ctaLinks: [
      {
        label: "Integrare SmartBill (detalii)",
        href: "/servicii/api-integrari/integrare-smartbill",
      },
      { label: "Toate integrările API", href: "/servicii/api-integrari" },
      {
        label: "Creare magazin online",
        href: "/servicii/creare-magazin-online",
      },
      {
        label: "Magazin WooCommerce",
        href: "/servicii/e-commerce/creare-magazin-woocommerce",
      },
    ],
    categorySlug: "api-integrari",
    image: "/images/portfolio/wootrack.jpg",
  },
  {
    slug: "migrare-magazin-online",
    name: "Migrare magazin online",
    seoTitle: "Migrare magazin online | ZeroBug",
    seoDescription:
      "Migrare magazin online: Shopify↔WooCommerce, Magento, PrestaShop. Produse, clienți, SEO, cutover planificat.",
    h1: "Migrare magazin online fără pierderi de SEO",
    intro:
      "Schimbi platforma, nu pierzi catalogul, clienții sau pozițiile. Planificăm migrări Shopify↔Woo, Magento/PrestaShop și altele, cu mapare date, redirect-uri 301 și fereastră de cutover controlată — magazinul rămâne online pe staging până la go-live.",
    benefits: [
      "Migrare produse, variante, clienți și comenzi",
      "Redirect-uri 301 pe URL-urile indexate",
      "Staging înainte de go-live",
      "Smoke tests pe checkout în primele ore",
      "Plan de rollback dacă ceva nu e ok",
    ],
    includes: [
      "Audit magazin sursă",
      "Plan migrare + mapare URL",
      "Import date pe staging",
      "Redirect-uri și checklist SEO",
      "Cutover + suport post-lansare scurt",
    ],
    process: PROCESS_MIGRATE,
    faqs: [
      {
        question: "Shopify către Woo sau invers?",
        answer: "Ambele direcții — plus Magento/PrestaShop către Woo/Shopify.",
      },
      {
        question: "Magazinul rămâne online în timpul migrării?",
        answer:
          "Da, de regulă. Construim pe staging și facem cutover într-o fereastră agreată, ca downtime-ul să fie minim.",
      },
      {
        question: "Pierd pozițiile Google?",
        answer:
          "Nu dacă mapăm URL-urile și setăm 301 corect. Păstrăm și meta/headings esențiale unde e posibil.",
      },
      {
        question: "Migrați și review-urile / SEO-ul de produs?",
        answer:
          "Review-urile și conținutul de produs se pot muta când sursa le expune. Le includem în scope după audit.",
      },
    ],
    ctaLinks: [
      {
        label: "Migrare Shopify ↔ Woo",
        href: "/servicii/e-commerce/migrare-shopify-woocommerce",
      },
      { label: "E-commerce", href: "/servicii/e-commerce" },
      {
        label: "Creare magazin online",
        href: "/servicii/creare-magazin-online",
      },
      {
        label: "Optimizare magazin",
        href: "/servicii/optimizare-magazin-online",
      },
    ],
    categorySlug: "e-commerce",
    image: "/images/portfolio/bijuteriairis.jpg",
  },
  {
    slug: "google-ads-tracking",
    name: "Google Ads tracking",
    seoTitle: "Google Ads tracking | ZeroBug",
    seoDescription:
      "Google Ads conversion tracking, GA4, GTM, Enhanced Conversions, server-side. Măsurare corectă pentru e-commerce din România.",
    h1: "Google Ads tracking & conversii corecte",
    intro:
      "Dacă Ads „merge” dar nu știi ce vinde, tracking-ul e stricat. Configurăm conversii, GA4 și GTM — inclusiv Enhanced Conversions și server-side când merită — ca media buyer-ul să optimizeze pe date reale, nu pe estimări.",
    benefits: [
      "Conversii de încredere (fără dubluri sau găuri)",
      "GA4 + GTM curat, documentat",
      "Enhanced Conversions și consent mode configurate corect",
      "Bază pentru POAS / profit tracking când ai COGS",
      "Handoff clar către agenția de media",
    ],
    includes: [
      "Audit tracking existent",
      "Setup / reparare tag-uri și evenimente",
      "Teste pe preview GTM / DebugView",
      "Documentație evenimente pentru media buyer",
      "Opțional: server-side / POAS",
    ],
    process: PROCESS_TRACKING,
    faqs: [
      {
        question: "Faceți și POAS?",
        answer:
          "Da, când ai costuri de produs (COGS) — legăm tracking-ul de profit, nu doar de ROAS.",
      },
      {
        question: "Lucrați cu agenția noastră de Ads?",
        answer:
          "Da. Livrăm partea tehnică și colaborăm cu media buyer-ul ca optimizările să aibă date reale.",
      },
      {
        question: "Aveți nevoie de acces la Google Ads / GA4?",
        answer:
          "Da, pe roluri limitate (edit pe tag-uri / conversii). Nu cerem acces inutil pe billing.",
      },
      {
        question: "Merge pe WooCommerce și Shopify?",
        answer:
          "Da — plus shop-uri custom / Next.js. Stack-ul îl vedem în audit.",
      },
    ],
    ctaLinks: [
      {
        label: "Conversion tracking",
        href: "/servicii/google-ads-analytics/google-ads-conversion-tracking",
      },
      {
        label: "POAS tracking",
        href: "/servicii/google-ads-analytics/poas-tracking",
      },
      {
        label: "Google Ads & analytics",
        href: "/servicii/google-ads-analytics",
      },
      {
        label: "Optimizare magazin",
        href: "/servicii/optimizare-magazin-online",
      },
    ],
    categorySlug: "google-ads-analytics",
    image: "/images/portfolio/profit-bid.jpg",
  },
  {
    slug: "aplicatie-mobila",
    name: "Aplicație mobilă",
    seoTitle: "Aplicație mobilă | ZeroBug",
    seoDescription:
      "Aplicații mobile iOS, Android și Flutter: magazine, rezervări, loialitate. Dezvoltare pentru companii din România.",
    h1: "Aplicații mobile pentru business",
    intro:
      "iOS, Android sau Flutter — aplicații pentru magazine, rezervări, loialitate sau operațiuni interne. Scope clar pe MVP, UI pe brand, integrare cu shop/backend și mentenanță după lansarea în stores.",
    benefits: [
      "Flutter sau nativ, ales pe obiectiv și timeline",
      "Integrare cu magazin, ERP sau API propriu",
      "UX mobil clar, fără feature bloat în MVP",
      "Support la publicarea pe App Store / Google Play",
      "Mentenanță și iterații după lansare",
    ],
    includes: [
      "Discovery + scope MVP",
      "UI pe brand",
      "Build iOS + Android",
      "QA pe device-uri reale",
      "Lansare stores + handoff",
    ],
    process: PROCESS_MOBILE,
    faqs: [
      {
        question: "Flutter e suficient?",
        answer:
          "De cele mai multe ori da pentru MVP și produse business. Nativ când ai cerințe speciale de platformă (SDK-uri, performanță extremă).",
      },
      {
        question: "Puteți lega aplicația de WooCommerce?",
        answer:
          "Da — catalog, comenzi, push la comenzi noi. Am livrat și WooTrack pe acest tip de flux.",
      },
      {
        question: "Cât durează un MVP?",
        answer:
          "Depinde de numărul de ecrane și integrări. Un MVP clar poate fi pe ordine de câteva săptămâni–câteva luni; îți dăm un plan pe faze în ofertă.",
      },
      {
        question: "Ajutați și după lansare?",
        answer:
          "Da — bugfix, update-uri OS, feature-uri pe backlog și monitorizare crash.",
      },
    ],
    ctaLinks: [
      {
        label: "Flutter cross-platform",
        href: "/servicii/aplicatii-mobile/aplicatii-flutter-cross-platform",
      },
      { label: "Aplicații mobile", href: "/servicii/aplicatii-mobile" },
      {
        label: "Creare magazin online",
        href: "/servicii/creare-magazin-online",
      },
      { label: "Portofoliu", href: "/portofoliu" },
    ],
    categorySlug: "aplicatii-mobile",
    image: "/images/portfolio/spido.jpg",
  },
];

export function getIntentPage(slug: string): IntentPage | undefined {
  return INTENT_PAGES.find((p) => p.slug === slug);
}

export function isIntentSlug(slug: string): boolean {
  return INTENT_PAGES.some((p) => p.slug === slug);
}
