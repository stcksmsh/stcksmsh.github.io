// Plain sitemap, no integration dependency. Lists every built route except unlisted
// projects, plus the listed projects' own sites.
import type { APIRoute } from "astro";
import { loadParts } from "../data/profile";
import { isListed } from "../lib/listing";

export const GET: APIRoute = async ({ site }) => {
  const parts = await loadParts().catch(() => []);
  const newest = parts.flatMap((p) => p.lastLog ?? []).sort((a, b) => b.valueOf() - a.valueOf())[0];
  // Address -> date of its newest build-log entry. Never the build time.
  const pages = new Map<string, Date | undefined>();
  const add = (path: string, date?: Date) => pages.set(new URL(path, site).href, date);
  add("/");
  add("/cv/");
  add("/projects/");
  add("/devlog/", newest);
  add("/music/");
  for (const p of parts.filter(isListed)) {
    add(`/projects/${p.slug}/`, p.lastLog);
    if (p.url) add(p.url);
  }
  const urls = [...pages]
    .map(([loc, date]) => `  <url><loc>${loc}</loc>${date ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : ""}</url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
