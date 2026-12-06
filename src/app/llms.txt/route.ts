import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@convex/_generated/api";
import {
  DEFAULT_LLMS_TXT,
  getSiteUrl,
  renderLlmsTxt,
} from "@/lib/seo";

/** Align with weekly Vercel cron + sitemap (7 days). */
export const revalidate = 604800;

async function loadLlmsTemplate(): Promise<string> {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) return DEFAULT_LLMS_TXT;
  try {
    const client = new ConvexHttpClient(url);
    const doc = await client.query(api.seo.get, {});
    const stored = doc?.llmsTxt?.trim();
    if (!stored) return DEFAULT_LLMS_TXT;
    // Upgrade stale Convex templates (pre case-studies / incomplete placeholders)
    if (!stored.includes("{{CASE_STUDY_LINKS}}")) {
      return DEFAULT_LLMS_TXT;
    }
    return stored;
  } catch {
    return DEFAULT_LLMS_TXT;
  }
}

export async function GET() {
  const body = renderLlmsTxt(await loadLlmsTemplate(), getSiteUrl());
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=604800, s-maxage=604800",
    },
  });
}
