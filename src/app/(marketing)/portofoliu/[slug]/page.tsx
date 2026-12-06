import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPortfolioItem,
  getRelatedPortfolio,
  PORTFOLIO_ITEMS,
} from "@/lib/portfolio";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import {
  JsonLd,
  SITE_URL,
  breadcrumbSchema,
  webPageSchemaWithImage,
} from "@/components/json-ld";
import { pageMetadata } from "@/lib/page-seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioItem(slug);
  if (!item) return { title: "Proiect" };
  return pageMetadata({
    title: item.seoTitle,
    description: item.seoDescription,
    path: `/portofoliu/${item.slug}`,
    image: item.image,
    imageAlt: item.title,
    type: "article",
  });
}

export default async function PortfolioCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = getPortfolioItem(slug);
  if (!item) notFound();

  const path = `/portofoliu/${item.slug}`;
  const related = getRelatedPortfolio(item.slug, 3);

  return (
    <main className="bg-zinc-950 text-white">
      <JsonLd
        data={[
          webPageSchemaWithImage({
            path,
            name: item.seoTitle,
            description: item.seoDescription,
            image: item.image,
            type: "WebPage",
          }),
          breadcrumbSchema([
            { name: "Acasă", path: "/" },
            { name: "Portofoliu", path: "/portofoliu" },
            { name: item.title, path },
          ]),
          {
            "@type": "CreativeWork",
            "@id": `${SITE_URL}${path}/#creativework`,
            name: item.title,
            description: item.description,
            url: `${SITE_URL}${path}`,
            image: item.image.startsWith("http")
              ? item.image
              : `${SITE_URL}${item.image}`,
            creator: { "@id": `${SITE_URL}/#organization` },
            about: item.category,
          },
        ]}
      />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#22c55e33,transparent_55%)] opacity-40" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-[1.15fr_0.85fr] md:py-14">
          <div>
            <Link
              href="/portofoliu"
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              ← Portofoliu
            </Link>
            <p className="mt-5 text-sm font-medium text-[color:var(--brand)]">
              {item.category}
            </p>
            <TextGenerateEffect
              as="h1"
              words={item.title}
              className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl"
              duration={0.4}
            />
            <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
              {item.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-xl bg-[color:var(--brand)] px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-[color:var(--brand-soft)]"
              >
                Deschide {item.urlLabel}
              </a>
              <Link
                href="/contact"
                className="inline-flex rounded-xl border border-white/15 px-5 py-2.5 text-sm text-zinc-200 hover:border-white/30"
              >
                Proiect similar
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-12 md:py-16">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold md:text-2xl">Provocarea</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {item.challenge}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold md:text-2xl">Soluția</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {item.solution}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold md:text-2xl">Rezultate</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {item.results.map((r) => (
              <li
                key={r}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300"
              >
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold md:text-2xl">Highlights</h2>
          <ul className="mt-6 space-y-2">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-zinc-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--brand)]" />
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold md:text-2xl">
            Servicii legate
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {item.relatedLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-2xl border border-white/10 bg-zinc-900/40 px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-[color:var(--brand)]/40 hover:text-white"
              >
                {l.label} →
              </Link>
            ))}
          </div>
        </section>

        {related.length > 0 ? (
          <section>
            <h2 className="text-xl font-semibold md:text-2xl">
              Alte proiecte
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/portofoliu/${r.slug}`}
                  className="rounded-2xl border border-white/10 bg-zinc-900/40 px-4 py-3 text-sm hover:border-[color:var(--brand)]/40"
                >
                  <p className="font-medium text-white">{r.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">{r.category}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className="rounded-2xl border border-white/10 bg-[color:var(--brand)]/5 p-6">
          <h2 className="text-lg font-semibold">Vrei ceva similar?</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Spune-ne obiectivul — revenim cu o ofertă pe etape.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex rounded-xl bg-[color:var(--brand)] px-5 py-2.5 text-sm font-medium text-zinc-950"
          >
            Cere ofertă
          </Link>
        </section>
      </div>
    </main>
  );
}
