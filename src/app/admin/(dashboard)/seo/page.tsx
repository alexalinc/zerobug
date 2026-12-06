"use client";

import {
  useAdminSessionToken,
  withAdminToken,
} from "@/components/admin-session-provider";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  DEFAULT_LLMS_TXT,
  DEFAULT_ROBOTS_TXT,
  getSitemapEntries,
  getSiteUrl,
  renderLlmsTxt,
  renderRobotsTxt,
} from "@/lib/seo";
import { ExternalLink, RefreshCw } from "lucide-react";

export default function SeoAdminPage() {
  const token = useAdminSessionToken();
  const seo = useQuery(api.seo.get);
  const upsert = useMutation(api.seo.upsert);
  const seed = useMutation(api.seo.seedDefaults);

  const [robotsTxt, setRobotsTxt] = useState(DEFAULT_ROBOTS_TXT);
  const [llmsTxt, setLlmsTxt] = useState(DEFAULT_LLMS_TXT);
  const [saving, setSaving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const siteUrl = useMemo(() => getSiteUrl(), []);

  const entries = useMemo(() => getSitemapEntries(), []);

  useEffect(() => {
    if (!token) return;
    void seed({ sessionToken: token }).catch(() => undefined);
  }, [seed, token]);

  useEffect(() => {
    if (seo) {
      setRobotsTxt(seo.robotsTxt || DEFAULT_ROBOTS_TXT);
      setLlmsTxt(seo.llmsTxt || DEFAULT_LLMS_TXT);
    }
  }, [seo]);

  const robotsPreview = renderRobotsTxt(robotsTxt, siteUrl);
  const llmsPreview = renderLlmsTxt(llmsTxt, siteUrl);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await upsert({ sessionToken: token, robotsTxt, llmsTxt });
      setSaved(true);
      setMessage("robots.txt și llms.txt salvate.");
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Salvarea a eșuat");
    } finally {
      setSaving(false);
    }
  }

  async function onRegenerate() {
    setRegenerating(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/seo/revalidate", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        urlCount?: number;
        robotsTxt?: string;
        llmsTxt?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Regenerarea a eșuat");
      }
      if (data.robotsTxt) setRobotsTxt(data.robotsTxt);
      if (data.llmsTxt) setLlmsTxt(data.llmsTxt);
      setMessage(
        `Regenerat: sitemap (${data.urlCount ?? entries.length} URL-uri), robots.txt și llms.txt — din catalogul curent al site-ului.`,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Regenerarea a eșuat");
    } finally {
      setRegenerating(false);
    }
  }

  const lastGen = seo?.sitemapLastGeneratedAt
    ? new Date(seo.sitemapLastGeneratedAt).toLocaleString("ro-RO")
    : "Încă nu a fost regenerat manual";

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            SEO
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Sitemap (regenerare săptămânală), robots.txt și llms.txt pentru
            crawlere.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={regenerating}
          onClick={() => void onRegenerate()}
          title="Resetează robots + llms la template-ul din cod și invalidează cache-ul sitemap/robots/llms"
          className="w-full sm:w-auto"
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${regenerating ? "animate-spin" : ""}`}
          />
          {regenerating
            ? "Se regenerează…"
            : "Regenerează tot (sitemap + robots + llms)"}
        </Button>
      </div>

      {message ? (
        <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-3">
        <SeoLinkCard
          title="sitemap.xml"
          href={`${siteUrl}/sitemap.xml`}
          hint={`${entries.length} URL-uri · cron luni 03:00 UTC`}
        />
        <SeoLinkCard
          title="robots.txt"
          href={`${siteUrl}/robots.txt`}
          hint="Editabil · revalidate săptămânal"
        />
        <SeoLinkCard
          title="llms.txt"
          href={`${siteUrl}/llms.txt`}
          hint="Crawlere / LLM · revalidate săptămânal"
        />
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-white">Sitemap</p>
            <p className="mt-1 text-xs text-zinc-500">
              Ultima regenerare: {lastGen}. Butonul de mai sus rescrie robots.txt
              și llms.txt din catalogul live (categorii, intent, orașe, spokes,
              case studies) și invalidează cache-ul pentru sitemap / robots /
              llms. Cron automat: luni 03:00 UTC (toate trei).
            </p>
          </div>
        </div>
        <div className="max-h-56 overflow-auto rounded-xl border border-white/10 bg-zinc-950/60 p-3 font-mono text-[11px] text-zinc-400">
          {entries.map((e) => (
            <p key={e.path}>
              {siteUrl}
              {e.path === "/" ? "" : e.path}{" "}
              <span className="text-zinc-600">
                · {e.changeFrequency} · p{e.priority}
              </span>
            </p>
          ))}
        </div>
      </div>

      <form onSubmit={onSave} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
            <Label>robots.txt</Label>
            <p className="text-[11px] text-zinc-500">
              Folosește {"{{SITE_URL}}"} — se înlocuiește automat.
            </p>
            <textarea
              value={robotsTxt}
              onChange={(e) => setRobotsTxt(e.target.value)}
              rows={12}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-200 outline-none focus:border-[color:var(--brand)]/40"
            />
            <p className="text-[11px] font-medium text-zinc-500">Preview</p>
            <pre className="max-h-40 overflow-auto rounded-xl border border-white/10 bg-zinc-950/80 p-3 text-[11px] text-zinc-400 whitespace-pre-wrap">
              {robotsPreview}
            </pre>
          </div>

          <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
            <Label>llms.txt</Label>
            <p className="text-[11px] text-zinc-500">
              Placeholders: {"{{SITE_URL}}"}, {"{{SERVICE_LINKS}}"},{" "}
              {"{{SERVICE_SPOKE_LINKS}}"}, {"{{INTENT_LINKS}}"},{" "}
              {"{{CITY_LINKS}}"}.
            </p>
            <textarea
              value={llmsTxt}
              onChange={(e) => setLlmsTxt(e.target.value)}
              rows={12}
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-200 outline-none focus:border-[color:var(--brand)]/40"
            />
            <p className="text-[11px] font-medium text-zinc-500">Preview</p>
            <pre className="max-h-40 overflow-auto rounded-xl border border-white/10 bg-zinc-950/80 p-3 text-[11px] text-zinc-400 whitespace-pre-wrap">
              {llmsPreview}
            </pre>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? "Se salvează…" : "Salvează robots + llms"}
          </Button>
          {saved ? (
            <span className="text-sm text-emerald-400">Salvat.</span>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function SeoLinkCard({
  title,
  href,
  hint,
}: {
  title: string;
  href: string;
  hint: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-colors hover:border-[color:var(--brand)]/30"
    >
      <p className="flex items-center gap-2 text-sm font-medium text-white">
        {title}
        <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
      </p>
      <p className="mt-1 text-xs text-zinc-500">{hint}</p>
    </a>
  );
}
