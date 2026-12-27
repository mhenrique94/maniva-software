import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { siteUrl } from "../data/site.ts";
import {
  getIndexableRoutes,
  getSitemapSourcePaths,
  resolvePageMeta,
} from "../utils/pageSeo.ts";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function absoluteUrl(route) {
  if (/^https?:\/\//i.test(route)) return route;
  const path = route.startsWith("/") ? route : `/${route}`;
  return `${siteUrl}${path}`;
}

export function buildSitemap({
  routes = [],
  alternatesByRoute = {},
  lastmodByRoute = {},
} = {}) {
  const entries = routes.map((route) => {
    const loc = absoluteUrl(route);
    const lines = [`  <url>`, `    <loc>${escapeXml(loc)}</loc>`];

    const lastmod = lastmodByRoute[route];
    if (lastmod) {
      lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
    }

    for (const alternate of alternatesByRoute[route] ?? []) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(alternate.href)}" />`,
      );
    }

    lines.push("  </url>");
    return lines.join("\n");
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function sitemapLastmod({
  route: _route,
  sourcePaths = [],
  cwd = process.cwd(),
  execGit = execFileSync,
} = {}) {
  if (!sourcePaths || sourcePaths.length === 0) return null;

  try {
    const output = execGit(
      "git",
      ["log", "-1", "--format=%cs", "--", ...sourcePaths],
      { cwd, encoding: "utf8" },
    );
    const date = String(output ?? "").trim();
    return isValidIsoDate(date) ? date : null;
  } catch {
    return null;
  }
}

function generateSitemap(distDir = "dist/client") {
  const routes = getIndexableRoutes();
  const sourcePaths = getSitemapSourcePaths();
  const alternatesByRoute = {};
  const lastmodByRoute = {};

  for (const route of routes) {
    alternatesByRoute[route] = resolvePageMeta(route).alternates;
    lastmodByRoute[route] = sitemapLastmod({
      route,
      sourcePaths: sourcePaths[route] ?? [],
      cwd: process.cwd(),
    });
  }

  const xml = buildSitemap({ routes, alternatesByRoute, lastmodByRoute });
  mkdirSync(distDir, { recursive: true });
  writeFileSync(join(distDir, "sitemap.xml"), xml, "utf8");
  return routes.length;
}

const invokedDirectly =
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (invokedDirectly) {
  const distDir = process.argv[2] ?? "dist/client";
  const count = generateSitemap(distDir);
  console.log(`✔ sitemap.xml gerado em ${distDir} (${count} rotas)`);
}
