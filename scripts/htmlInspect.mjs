import { siteUrl } from "../data/site.ts";

export const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${siteUrl}/deskawake` },
  { hreflang: "en", href: `${siteUrl}/deskawake/en` },
  { hreflang: "x-default", href: `${siteUrl}/deskawake` },
];

export function canonicalFor(route) {
  return route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
}

export function decodeHtml(value) {
  return String(value)
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export function parseAttributes(raw) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*"([^"]*)"/g;
  for (;;) {
    const match = re.exec(raw);
    if (!match) break;
    attrs[match[1].toLowerCase()] = match[2];
  }
  return attrs;
}

export function parseTags(html, tagName) {
  const tags = [];
  const re = new RegExp(`<${tagName}\\b([^>]*)>`, "gi");
  for (;;) {
    const match = re.exec(html);
    if (!match) break;
    tags.push(parseAttributes(match[1]));
  }
  return tags;
}

export function metaValues(metas, attr, key) {
  return metas
    .filter((meta) => meta[attr] === key)
    .map((meta) => decodeHtml(meta.content ?? "").trim());
}

export function extractScripts(html, type) {
  const scripts = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (;;) {
    const match = re.exec(html);
    if (!match) break;
    const attrs = parseAttributes(match[1]);
    if ((attrs.type ?? "").toLowerCase() === type) {
      scripts.push(match[2]);
    }
  }
  return scripts;
}

export function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
