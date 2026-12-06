import ResponsiveHeroBanner from "@/components/ui/responsive-hero-banner";
import ClientFeedback from "@/components/ui/testimonial";
import {
  CategoryGrid,
  CtaBand,
  IntentTeaser,
  MaintenanceTeaser,
} from "@/components/marketing-sections";
import { PortfolioTeaser } from "@/components/portfolio-grid";
import { TechBentoGrid } from "@/components/tech-bento-grid";
import { StatsTicker } from "@/components/stats-ticker";
import { CodeThinking } from "@/components/code-thinking";
import { SecurityAttacksDemo } from "@/components/security-attacks-demo";
import { FAQ } from "@/components/ui/faq-tabs";
import { FAQ_CATEGORIES, FAQ_DATA, getAllFaqItems } from "@/lib/faq";
import {
  JsonLd,
  faqPageSchemaForPath,
  webPageSchema,
} from "@/components/json-ld";
import { PAGE_SEO, pageMetadata } from "@/lib/page-seo";

export const metadata = pageMetadata(PAGE_SEO.home);

export default function HomePage() {
  return (
    <main>
      <JsonLd
        data={[
          webPageSchema({
            path: PAGE_SEO.home.path,
            name: PAGE_SEO.home.title,
            description: PAGE_SEO.home.description,
          }),
          faqPageSchemaForPath("/", getAllFaqItems()),
        ]}
      />
      <ResponsiveHeroBanner />
      <StatsTicker />
      <TechBentoGrid />
      <CodeThinking />
      <SecurityAttacksDemo />
      <ClientFeedback />
      <PortfolioTeaser />
      <IntentTeaser />
      <CategoryGrid />
      <MaintenanceTeaser />
      <FAQ
        title="Răspunsuri clare, fără jargon inutil"
        subtitle="Întrebări frecvente"
        categories={FAQ_CATEGORIES}
        faqData={FAQ_DATA}
      />
      <CtaBand />
    </main>
  );
}
