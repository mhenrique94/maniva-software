import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  contactEmail,
  legalName,
  siteUrl,
  taxId,
} from "../data/site.ts";
import { getIndexableRoutes } from "../utils/pageSeo.ts";
import {
  CRAWLER_BOTS,
  robotsPolicyText,
} from "../utils/robotsPolicy.ts";

const BOT_PATHS = [
  "/",
  "/helpmed",
  "/deskawake",
  "/deskawake/en",
  "/sobre",
  "/llms.txt",
  "/robots.txt",
  "/sitemap.xml",
];
const BOT_HTML_PATHS = new Set([
  "/",
  "/helpmed",
  "/deskawake",
  "/deskawake/en",
  "/sobre",
]);
const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${siteUrl}/deskawake` },
  { hreflang: "en", href: `${siteUrl}/deskawake/en` },
  { hreflang: "x-default", href: `${siteUrl}/deskawake` },
];

function getHeader(response, name) {
  const headers = response?.headers;
  if (!headers) return null;
  if (typeof headers.get === "function") return headers.get(name);
  const key = Object.keys(headers).find(
    (item) => item.toLowerCase() === name.toLowerCase(),
  );
  return key ? String(headers[key]) : null;
}

function decodeHtml(value) {
  return String(value)
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function parseAttributes(raw) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*"([^"]*)"/g;
  for (;;) {
    const match = re.exec(raw);
    if (!match) break;
    attrs[match[1].toLowerCase()] = match[2];
  }
  return attrs;
}

function parseTags(html, tagName) {
  const tags = [];
  const re = new RegExp(`<${tagName}\\b([^>]*)>`, "gi");
  for (;;) {
    const match = re.exec(html);
    if (!match) break;
    tags.push(parseAttributes(match[1]));
  }
  return tags;
}

function metaContents(metas, attr, key) {
  return metas
    .filter((meta) => meta[attr] === key)
    .map((meta) => decodeHtml(meta.content ?? "").trim());
}

function extractScripts(html, type) {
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

function jsonLdIssues(html) {
  const scripts = extractScripts(html, "application/ld+json");
  if (scripts.length === 0) return ["JSON-LD ausente"];
  const issues = [];
  for (const raw of scripts) {
    try {
      const data = JSON.parse(raw);
      if (
        !data ||
        typeof data !== "object" ||
        !Array.isArray(data["@graph"])
      ) {
        issues.push("JSON-LD sem @graph");
      }
    } catch {
      issues.push("JSON-LD malformado");
    }
  }
  return issues;
}

function canonicalFor(route) {
  return route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`;
}

function canonicalLink(html) {
  const links = parseTags(html, "link");
  return links.find((link) =>
    (link.rel ?? "").split(/\s+/).includes("canonical"),
  );
}

function hasExpectedLang(path, html) {
  const match = html.match(/<html\b([^>]*)>/i);
  if (!match) return false;
  const attrs = parseAttributes(match[1]);
  return attrs.lang === (path === "/deskawake/en" ? "en" : "pt-BR");
}

function hasTitle(html) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return Boolean(match && decodeHtml(match[1]).trim());
}

function checkMainHtml(path, html, errors) {
  if (!hasExpectedLang(path, html)) {
    const expected = path === "/deskawake/en" ? "en" : "pt-BR";
    errors.push(`${path}: HTML sem lang="${expected}"`);
  }

  const expectedCanonical = canonicalFor(path);
  const canonical = canonicalLink(html);
  if (!canonical || canonical.href !== expectedCanonical) {
    errors.push(
      `${path}: canonical esperado ${expectedCanonical} ausente ou divergente`,
    );
  }

  if (!hasTitle(html)) {
    errors.push(`${path}: HTML sem title`);
  }

  if (!/<main\b/i.test(html) || !/<h1\b/i.test(html)) {
    errors.push(`${path}: HTML sem conteúdo principal`);
  }

  for (const issue of jsonLdIssues(html)) {
    errors.push(`${path}: ${issue}`);
  }

  if (html.includes("/cdn-cgi/challenge-platform")) {
    errors.push(`${path}: HTML contém /cdn-cgi/challenge-platform`);
  }

  if (!html.includes("static.cloudflareinsights.com")) {
    errors.push(
      `${path}: beacon do Cloudflare Web Analytics (static.cloudflareinsights.com) ausente`,
    );
  }

  if (!/\bdataLayer\b/.test(html)) {
    errors.push(`${path}: HTML sem stub dataLayer do GA4`);
  }

  if (
    /<script\b[^>]*\bsrc\s*=\s*["'][^"']*googletagmanager\.com\/gtag\/js/i.test(
      html,
    )
  ) {
    errors.push(`${path}: HTML carrega gtag/js de forma imediata`);
  }

  if (path === "/helpmed" && !html.includes("https://helpmed.app")) {
    errors.push(`${path}: HTML sem referência a https://helpmed.app`);
  }
}

function checkBotHtml(bot, path, html, errors) {
  const label = `[${bot}] ${path}`;

  if (!hasExpectedLang(path, html)) {
    const expected = path === "/deskawake/en" ? "en" : "pt-BR";
    errors.push(`${label}: HTML sem lang="${expected}"`);
  }

  const expectedCanonical = canonicalFor(path);
  const canonical = canonicalLink(html);
  if (!canonical || canonical.href !== expectedCanonical) {
    errors.push(`${label}: HTML sem canonical esperado`);
  }

  if (!hasTitle(html)) {
    errors.push(`${label}: HTML sem title`);
  }

  if (!/<main\b/i.test(html) || !/<h1\b/i.test(html)) {
    errors.push(`${label}: HTML sem conteúdo`);
  }

  for (const issue of jsonLdIssues(html)) {
    errors.push(`${label}: ${issue}`);
  }

  if (html.includes("/cdn-cgi/challenge-platform")) {
    errors.push(`${label}: HTML contém /cdn-cgi/challenge-platform`);
  }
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

function sitemapIssues(sitemap) {
  const errors = [];
  if (!sitemap.includes("xmlns:xhtml")) {
    errors.push("sitemap.xml sem xmlns:xhtml");
  }
  if (/changefreq|priority/i.test(sitemap)) {
    errors.push("sitemap.xml não deve conter changefreq/priority");
  }

  const blocks = [
    ...sitemap.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi),
  ].map((match) => match[1]);
  const byLoc = new Map();
  for (const block of blocks) {
    const locMatch = block.match(/<loc>([\s\S]*?)<\/loc>/i);
    const loc = locMatch ? decodeHtml(locMatch[1]).trim() : "";
    byLoc.set(loc, block);
    const lastmodMatch = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i);
    if (lastmodMatch) {
      const lastmod = decodeHtml(lastmodMatch[1]).trim();
      if (!isValidIsoDate(lastmod)) {
        errors.push(
          `sitemap.xml (${loc}) com lastmod inválido: ${lastmod}`,
        );
      }
    }
  }

  const routes = getIndexableRoutes();
  const expected = new Map(
    routes.map((route) => [canonicalFor(route), route]),
  );
  for (const [loc, route] of expected) {
    if (!byLoc.has(loc)) {
      errors.push(`sitemap.xml sem a rota ${route}`);
    }
  }
  for (const loc of byLoc.keys()) {
    if (!expected.has(loc)) {
      errors.push(`sitemap.xml contém rota inesperada ${loc}`);
    }
  }

  for (const route of ["/deskawake", "/deskawake/en"]) {
    const block = byLoc.get(canonicalFor(route));
    if (!block) continue;
    const links = [...block.matchAll(/<xhtml:link\b([^>]*)>/gi)].map(
      (match) => parseAttributes(match[1]),
    );
    for (const alternate of DESKAWAKE_ALTERNATES) {
      const found = links.some(
        (attrs) =>
          attrs.rel === "alternate" &&
          attrs.hreflang === alternate.hreflang &&
          attrs.href === alternate.href,
      );
      if (!found) {
        errors.push(
          `sitemap.xml (${route}) sem alternate hreflang="${alternate.hreflang}"`,
        );
      }
    }
  }

  return errors;
}

async function requestPath(baseUrl, path, fetchImpl, headers) {
  const base = baseUrl.replace(/\/+$/, "");
  const url = `${base}${path === "/" ? "/" : path}`;
  try {
    const response = await fetchImpl(url, {
      redirect: "manual",
      ...(headers ? { headers } : {}),
    });
    const text = await response.text();
    return {
      url,
      status: response.status,
      headers: response.headers,
      text,
    };
  } catch (error) {
    return {
      url,
      status: null,
      headers: null,
      text: "",
      error,
    };
  }
}

export async function verifyProduction({
  baseUrl = siteUrl,
  fetchImpl = globalThis.fetch,
} = {}) {
  const errors = [];
  const checks = {
    baseUrl,
    routes: {},
    missingRoutes: {},
    nonIndexable: {},
    headers: {},
    cache: { assets: {}, images: {} },
    bots: {},
  };

  let homeHtml = "";
  let homeResponse = null;

  for (const route of getIndexableRoutes()) {
    const response = await requestPath(baseUrl, route, fetchImpl);
    checks.routes[route] = { status: response.status };
    if (response.error) {
      errors.push(
        `${route}: falha na requisição (${response.error.message})`,
      );
      continue;
    }
    if (response.status !== 200) {
      errors.push(
        `${route}: status esperado 200 (encontrado ${response.status})`,
      );
    }
    checks.routes[route] = {
      status: response.status,
      bytes: response.text.length,
    };
    checkMainHtml(route, response.text, errors);
    if (route === "/") {
      homeHtml = response.text;
      homeResponse = response;
    }
  }

  if (homeResponse) {
    const hsts = getHeader(homeResponse, "strict-transport-security");
    checks.headers["strict-transport-security"] = hsts;
    if (
      !hsts ||
      !/max-age=31536000/i.test(hsts) ||
      !/includeSubDomains/i.test(hsts)
    ) {
      errors.push(
        `/: Strict-Transport-Security ausente ou divergente (${hsts ?? "ausente"})`,
      );
    }

    const nosniff = getHeader(homeResponse, "x-content-type-options");
    checks.headers["x-content-type-options"] = nosniff;
    if (nosniff?.trim().toLowerCase() !== "nosniff") {
      errors.push(
        "/: X-Content-Type-Options nosniff ausente ou divergente",
      );
    }

    const referrerPolicy = getHeader(homeResponse, "referrer-policy");
    checks.headers["referrer-policy"] = referrerPolicy;
    if (
      referrerPolicy?.trim().toLowerCase() !==
      "strict-origin-when-cross-origin"
    ) {
      errors.push(
        "/: Referrer-Policy strict-origin-when-cross-origin ausente ou divergente",
      );
    }
  }

  const assetMatch = homeHtml.match(
    /(?:href|src)="(\/assets\/[^"?#]+)"/i,
  );
  if (assetMatch) {
    const assetPath = assetMatch[1];
    const response = await requestPath(baseUrl, assetPath, fetchImpl);
    if (response.error) {
      errors.push(
        `${assetPath}: falha na requisição (${response.error.message})`,
      );
    } else {
      if (response.status !== 200) {
        errors.push(
          `${assetPath}: status esperado 200 (encontrado ${response.status})`,
        );
      }
      const cacheControl = getHeader(response, "cache-control");
      const expected = "public, max-age=31536000, immutable";
      if (
        (cacheControl ?? "").trim().toLowerCase() !== expected
      ) {
        errors.push(
          `${assetPath}: Cache-Control esperado "${expected}" (encontrado ${cacheControl ?? "ausente"})`,
        );
      }
      checks.cache.assets = {
        path: assetPath,
        cacheControl,
      };
    }
  } else {
    errors.push(
      "/: nenhum asset /assets/* encontrado no HTML para validar cache",
    );
  }

  for (const assetPath of [
    "/images/og-maniva.png",
    "/favicon.svg",
    "/favicon.ico",
  ]) {
    const response = await requestPath(baseUrl, assetPath, fetchImpl);
    checks.cache.images[assetPath] = { status: response.status };
    if (response.error) {
      errors.push(
        `${assetPath}: falha na requisição (${response.error.message})`,
      );
      continue;
    }
    if (response.status !== 200) {
      errors.push(
        `${assetPath}: status esperado 200 (encontrado ${response.status})`,
      );
    }
    const cacheControl = getHeader(response, "cache-control");
    checks.cache.images[assetPath].cacheControl = cacheControl;
    if (!cacheControl || !/max-age=604800/i.test(cacheControl)) {
      errors.push(
        `${assetPath}: Cache-Control deve incluir max-age=604800 (encontrado ${cacheControl ?? "ausente"})`,
      );
    }
  }

  for (const path of [
    "/nao-existe",
    "/deskawake/xx",
    "/servicos/inexistente",
  ]) {
    const response = await requestPath(baseUrl, path, fetchImpl);
    checks.missingRoutes[path] = response.status;
    if (response.error) {
      errors.push(
        `${path}: falha na requisição (${response.error.message})`,
      );
      continue;
    }
    if (response.status !== 404) {
      errors.push(
        `${path}: status esperado 404 (encontrado ${response.status})`,
      );
    }
  }

  for (const path of ["/404", "/404.html"]) {
    const response = await requestPath(baseUrl, path, fetchImpl);
    checks.nonIndexable[path] = response.status;
    if (response.error) {
      errors.push(
        `${path}: falha na requisição (${response.error.message})`,
      );
      continue;
    }
    const metas = parseTags(response.text, "meta");
    const robots = metaContents(metas, "name", "robots");
    const hasNoindex = robots.some(
      (value) => /noindex/i.test(value) && /follow/i.test(value),
    );
    if (!hasNoindex) {
      errors.push(
        `${path}: página de erro deve ter meta robots "noindex, follow"`,
      );
    }
    const canonical = canonicalLink(response.text);
    if (canonical) {
      errors.push(`${path}: página de erro não deve ter canonical`);
    }
  }

  {
    const response = await requestPath(baseUrl, "/robots.txt", fetchImpl);
    let ok = true;
    if (response.error) {
      errors.push(
        `/robots.txt: falha na requisição (${response.error.message})`,
      );
      ok = false;
    } else {
      if (response.status !== 200) {
        errors.push(
          `/robots.txt: status esperado 200 (encontrado ${response.status})`,
        );
        ok = false;
      }
      const body = response.text;
      if (body.trim() !== robotsPolicyText().trim()) {
        errors.push(
          "robots.txt divergente da política versionada em public/robots.txt",
        );
        ok = false;
      }
      if (/Disallow/i.test(body)) {
        errors.push('robots.txt contém "Disallow"');
        ok = false;
      }
      if (/Content-Signal/i.test(body)) {
        errors.push('robots.txt contém "Content-Signal"');
        ok = false;
      }
      for (const required of [
        "User-agent: *",
        "Allow: /",
        `Sitemap: ${siteUrl}/sitemap.xml`,
      ]) {
        if (!body.includes(required)) {
          errors.push(`robots.txt sem "${required}"`);
          ok = false;
        }
      }
    }
    checks.robots = { ok, status: response.status };
  }

  {
    const response = await requestPath(baseUrl, "/llms.txt", fetchImpl);
    let ok = true;
    if (response.error) {
      errors.push(
        `/llms.txt: falha na requisição (${response.error.message})`,
      );
      ok = false;
    } else {
      if (response.status !== 200) {
        errors.push(
          `/llms.txt: status esperado 200 (encontrado ${response.status})`,
        );
        ok = false;
      }
      const contentType = getHeader(response, "content-type");
      if (
        contentType &&
        !contentType.toLowerCase().includes("text/plain")
      ) {
        errors.push(
          `/llms.txt: content-type esperado text/plain (encontrado ${contentType})`,
        );
        ok = false;
      }
      for (const term of [
        "# Maniva Software",
        legalName,
        taxId,
        contactEmail,
        `${siteUrl}/`,
        `${siteUrl}/helpmed`,
        `${siteUrl}/deskawake`,
        `${siteUrl}/sobre`,
      ]) {
        if (!response.text.includes(term)) {
          errors.push(`llms.txt sem "${term}"`);
          ok = false;
        }
      }
    }
    checks.llms = { ok, status: response.status };
  }

  {
    const response = await requestPath(baseUrl, "/sitemap.xml", fetchImpl);
    let ok = true;
    if (response.error) {
      errors.push(
        `/sitemap.xml: falha na requisição (${response.error.message})`,
      );
      ok = false;
    } else {
      if (response.status !== 200) {
        errors.push(
          `/sitemap.xml: status esperado 200 (encontrado ${response.status})`,
        );
        ok = false;
      }
      const issues = sitemapIssues(response.text);
      if (issues.length > 0) {
        errors.push(...issues);
        ok = false;
      }
    }
    checks.sitemap = { ok, status: response.status };
  }

  for (const bot of CRAWLER_BOTS) {
    const statuses = {};
    for (const path of BOT_PATHS) {
      const response = await requestPath(baseUrl, path, fetchImpl, {
        "user-agent": bot,
      });
      statuses[path] = response.status;
      const label = `[${bot}] ${path}`;
      if (response.error) {
        errors.push(
          `${label}: falha na requisição (${response.error.message})`,
        );
        continue;
      }
      if (response.status !== 200) {
        errors.push(
          `${label}: status esperado 200 (encontrado ${response.status})`,
        );
      }
      const mitigated = getHeader(response, "cf-mitigated");
      if (mitigated?.toLowerCase().includes("challenge")) {
        errors.push(
          `${label}: desafio do Cloudflare (cf-mitigated: ${mitigated})`,
        );
      }
      if (BOT_HTML_PATHS.has(path)) {
        checkBotHtml(bot, path, response.text, errors);
      } else if (!response.text.trim()) {
        errors.push(`${label}: corpo vazio`);
      }
    }
    checks.bots[bot] = statuses;
  }

  checks.errorCount = errors.length;
  return { errors, checks };
}

const invokedDirectly =
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (invokedDirectly) {
  const baseUrl = process.env.SITE_URL || siteUrl;
  const { errors, checks } = await verifyProduction({ baseUrl });
  for (const error of errors) console.error(`✖ ${error}`);
  console.log(JSON.stringify(checks, null, 2));
  if (errors.length > 0) {
    process.exit(1);
  }
  console.log(`✔ produção válida: ${baseUrl}`);
}
