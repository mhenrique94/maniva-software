import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  contactEmail,
  legalName,
  siteName,
  siteUrl,
  taxId,
} from "../data/site.ts";
import { robotsPolicyText } from "../utils/robotsPolicy.ts";

const REPO_ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITE_URL = siteUrl;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const HELPMED_ID = `${SITE_URL}/helpmed#software`;
const DESKAWAKE_ID = `${SITE_URL}/deskawake#software`;

const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${SITE_URL}/deskawake` },
  { hreflang: "en", href: `${SITE_URL}/deskawake/en` },
  { hreflang: "x-default", href: `${SITE_URL}/deskawake` },
];

const INDEXABLE_ROUTES = [
  {
    route: "/",
    file: "index.html",
    lang: "pt-BR",
    image: "images/og-maniva.png",
    ogLocale: "pt_BR",
    requireLocale: true,
  },
  {
    route: "/helpmed",
    file: "helpmed.html",
    lang: "pt-BR",
    image: "images/og-helpmed.png",
    ogLocale: "pt_BR",
    requireLocale: true,
    product: "helpmed",
  },
  {
    route: "/deskawake",
    file: "deskawake.html",
    lang: "pt-BR",
    image: "images/og-deskawake.png",
    ogLocale: "pt_BR",
    ogLocaleAlternate: "en_US",
    requireLocale: true,
    alternates: DESKAWAKE_ALTERNATES,
    product: "deskawake",
  },
  {
    route: "/deskawake/en",
    file: "deskawake/en.html",
    lang: "en",
    image: "images/og-deskawake-en.png",
    ogLocale: "en_US",
    ogLocaleAlternate: "pt_BR",
    requireLocale: true,
    alternates: DESKAWAKE_ALTERNATES,
    product: "deskawake",
  },
  {
    route: "/servicos/criacao-de-sites",
    file: "servicos/criacao-de-sites.html",
    lang: "pt-BR",
    image: "images/og-servicos-criacao-de-sites.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/servicos/sistemas-sob-medida",
    file: "servicos/sistemas-sob-medida.html",
    lang: "pt-BR",
    image: "images/og-servicos-sistemas-sob-medida.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/servicos/ia-e-projetos-complexos",
    file: "servicos/ia-e-projetos-complexos.html",
    lang: "pt-BR",
    image: "images/og-servicos-ia-e-projetos-complexos.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/sobre",
    file: "sobre.html",
    lang: "pt-BR",
    image: "images/og-sobre.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/cases/helpmed",
    file: "cases/helpmed.html",
    lang: "pt-BR",
    image: "images/og-cases-helpmed.png",
    ogLocale: "pt_BR",
  },
];

const OG_IMAGES = INDEXABLE_ROUTES.map((page) => page.image);

const REQUIRED_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "llms.txt",
  "sitemap.xml",
  "manifest.json",
  "favicon.ico",
  ...INDEXABLE_ROUTES.slice(1).map((page) => page.file),
  ...OG_IMAGES,
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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

function metaValues(metas, attr, key) {
  return metas
    .filter((meta) => meta[attr] === key)
    .map((meta) => decodeHtml(meta.content ?? "").trim());
}

function exactlyOne(file, field, values, errors) {
  if (values.length === 0) {
    errors.push(`${file}: ${field} ausente`);
    return null;
  }
  if (values.length > 1) {
    errors.push(`${file}: ${field} duplicado (${values.length})`);
    return null;
  }
  if (!values[0]) {
    errors.push(`${file}: ${field} vazio`);
    return null;
  }
  return values[0];
}

function canonicalFor(route) {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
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

function findForbiddenJsonLd(value, out = new Set()) {
  if (Array.isArray(value)) {
    for (const item of value) findForbiddenJsonLd(item, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key === "aggregateRating" || key === "review") out.add(key);
      if (key === "@type" && item === "FAQPage") out.add("FAQPage");
      findForbiddenJsonLd(item, out);
    }
  }
  return out;
}

function checkJsonLd({ file, route, html, canonical, isError }, errors) {
  const scripts = extractScripts(html, "application/ld+json");
  if (scripts.length === 0) {
    errors.push(`${file}: JSON-LD ausente`);
    return;
  }
  if (scripts.length > 1) {
    errors.push(
      `${file}: deve ter exatamente 1 JSON-LD (encontrado ${scripts.length})`,
    );
  }

  let data;
  try {
    data = JSON.parse(scripts[0]);
  } catch (error) {
    errors.push(`${file}: JSON-LD malformado (${error.message})`);
    return;
  }

  if (data?.["@context"] !== "https://schema.org") {
    errors.push(`${file}: JSON-LD com @context inválido`);
  }
  if (!data || !Array.isArray(data["@graph"])) {
    errors.push(`${file}: JSON-LD sem @graph`);
    return;
  }

  const graph = data["@graph"];

  for (const forbidden of findForbiddenJsonLd(data)) {
    errors.push(
      `${file}: JSON-LD contém campo/tipo proibido ${forbidden}`,
    );
  }

  for (const node of graph) {
    if (!node || typeof node !== "object") {
      errors.push(`${file}: nó JSON-LD inválido`);
      continue;
    }
    if (typeof node["@id"] !== "string" || !node["@id"]) {
      errors.push(
        `${file}: JSON-LD nó ${node["@type"] ?? "desconhecido"} sem @id`,
      );
    }
  }

  const organization = graph.find(
    (node) => node?.["@type"] === "Organization",
  );
  if (!organization) {
    errors.push(`${file}: JSON-LD sem Organization`);
  } else {
    if (organization["@id"] !== ORGANIZATION_ID) {
      errors.push(
        `${file}: Organization com @id esperado ${ORGANIZATION_ID}`,
      );
    }
    for (const field of ["logo", "legalName", "taxId", "sameAs"]) {
      const value = organization[field];
      const missing =
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);
      if (missing) {
        errors.push(
          `${file}: Organization sem campo obrigatório ${field}`,
        );
      }
    }
  }

  const website = graph.find((node) => node?.["@type"] === "WebSite");
  if (!website) {
    errors.push(`${file}: JSON-LD sem WebSite`);
  } else {
    if (website["@id"] !== WEBSITE_ID) {
      errors.push(`${file}: WebSite com @id esperado ${WEBSITE_ID}`);
    }
    if (website.publisher?.["@id"] !== ORGANIZATION_ID) {
      errors.push(
        `${file}: WebSite sem publisher @id da Organization`,
      );
    }
  }

  if (isError) {
    for (const node of graph) {
      if (!["Organization", "WebSite"].includes(node?.["@type"])) {
        errors.push(
          `${file}: página de erro contém ${node?.["@type"] ?? "nó"} no JSON-LD`,
        );
      }
    }
    return;
  }

  const expectedPageType = route === "/sobre" ? "AboutPage" : "WebPage";
  const pageNode =
    graph.find((node) => node?.["@type"] === expectedPageType) ??
    graph.find((node) =>
      ["WebPage", "AboutPage"].includes(node?.["@type"]),
    );
  if (!pageNode) {
    errors.push(`${file}: JSON-LD sem ${expectedPageType}`);
  } else {
    if (pageNode["@type"] !== expectedPageType) {
      errors.push(
        `${file}: JSON-LD deveria ser ${expectedPageType} (encontrado ${pageNode["@type"]})`,
      );
    }
    const expectedPageId = `${canonical}#webpage`;
    if (pageNode["@id"] !== expectedPageId) {
      errors.push(
        `${file}: ${expectedPageType} com @id esperado ${expectedPageId} (encontrado ${pageNode["@id"] ?? "ausente"})`,
      );
    }
    if (pageNode.isPartOf?.["@id"] !== WEBSITE_ID) {
      errors.push(
        `${file}: ${expectedPageType} sem isPartOf @id do WebSite`,
      );
    }
    const expectedAbout =
      route === "/helpmed" || route === "/cases/helpmed"
        ? HELPMED_ID
        : route === "/deskawake" || route === "/deskawake/en"
          ? DESKAWAKE_ID
          : null;
    if (expectedAbout && pageNode.about?.["@id"] !== expectedAbout) {
      errors.push(
        `${file}: ${expectedPageType} com about @id esperado ${expectedAbout}`,
      );
    }
  }

  if (
    route === "/helpmed" ||
    route === "/deskawake" ||
    route === "/deskawake/en"
  ) {
    const expectedApp = route === "/helpmed" ? "HelpMed" : "DeskAwake";
    const expectedId = expectedApp === "HelpMed" ? HELPMED_ID : DESKAWAKE_ID;
    const app = graph.find(
      (node) =>
        node?.["@type"] === "SoftwareApplication" &&
        node.name === expectedApp,
    );
    if (!app) {
      errors.push(`${file}: JSON-LD sem SoftwareApplication ${expectedApp}`);
    } else {
      if (app["@id"] !== expectedId) {
        errors.push(
          `${file}: SoftwareApplication ${expectedApp} com @id esperado ${expectedId}`,
        );
      }
      if (app.author?.["@id"] !== ORGANIZATION_ID) {
        errors.push(
          `${file}: SoftwareApplication ${expectedApp} sem author @id da Organization`,
        );
      }
      if (app.publisher?.["@id"] !== ORGANIZATION_ID) {
        errors.push(
          `${file}: SoftwareApplication ${expectedApp} sem publisher @id da Organization`,
        );
      }
      if (expectedApp === "HelpMed") {
        for (const field of ["screenshot", "featureList"]) {
          const value = app[field];
          if (
            !value ||
            (Array.isArray(value) && value.length === 0)
          ) {
            errors.push(
              `${file}: SoftwareApplication HelpMed sem campo obrigatório ${field}`,
            );
          }
        }
      } else {
        for (const field of ["downloadUrl", "codeRepository"]) {
          if (!app[field]) {
            errors.push(
              `${file}: SoftwareApplication DeskAwake sem campo obrigatório ${field}`,
            );
          }
        }
        if (
          app.offers?.price !== "0" ||
          app.offers?.priceCurrency !== "BRL"
        ) {
          errors.push(
            `${file}: SoftwareApplication DeskAwake sem campo obrigatório offers`,
          );
        }
      }
    }
  }
}

function checkIndexablePage(page, html, state, errors) {
  const { file, route } = page;

  if (!new RegExp(`<html[^>]*\\blang="${escapeRegExp(page.lang)}"`, "i").test(html)) {
    errors.push(`${file}: lang esperado "${page.lang}" ausente`);
  }

  const metas = parseTags(html, "meta");
  const links = parseTags(html, "link");
  const name = (key) => metaValues(metas, "name", key);
  const property = (key) => metaValues(metas, "property", key);

  const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(
    (match) => decodeHtml(match[1]).trim(),
  );
  let title = null;
  if (titles.length === 0) {
    errors.push(`${file}: title ausente`);
  } else if (titles.length > 1) {
    errors.push(`${file}: title duplicado (${titles.length})`);
  } else {
    title = titles[0];
    if (!title) {
      errors.push(`${file}: title vazio`);
    } else if (title.length < 50 || title.length > 60) {
      errors.push(
        `${file}: title fora do limite 50–60 (${title.length} caracteres)`,
      );
    }
    if (title) {
      const list = state.titles.get(title) ?? new Set();
      list.add(file);
      state.titles.set(title, list);
    }
  }

  const description = exactlyOne(
    file,
    "description",
    name("description"),
    errors,
  );
  if (description) {
    if (description.length < 120 || description.length > 160) {
      errors.push(
        `${file}: description fora do limite 120–160 (${description.length} caracteres)`,
      );
    }
    const list = state.descriptions.get(description) ?? new Set();
    list.add(file);
    state.descriptions.set(description, list);
  }

  const ogTitle = exactlyOne(file, "og:title", property("og:title"), errors);
  if (ogTitle && title && ogTitle !== title) {
    errors.push(`${file}: og:title diferente do title`);
  }

  const ogDescription = exactlyOne(
    file,
    "og:description",
    property("og:description"),
    errors,
  );
  if (ogDescription && description && ogDescription !== description) {
    errors.push(`${file}: og:description diferente da description`);
  }

  const expectedImage = `${SITE_URL}/${page.image}`;
  const ogImage = exactlyOne(file, "og:image", property("og:image"), errors);
  if (ogImage) {
    if (ogImage !== expectedImage) {
      errors.push(
        `${file}: og:image dedicado esperado ${expectedImage} (encontrado ${ogImage})`,
      );
    }
    const list = state.images.get(ogImage) ?? new Set();
    list.add(file);
    state.images.set(ogImage, list);
  }

  const ogImageAlt = exactlyOne(
    file,
    "og:image:alt",
    property("og:image:alt"),
    errors,
  );
  if (ogImageAlt) {
    const list = state.imageAlts.get(ogImageAlt) ?? new Set();
    list.add(file);
    state.imageAlts.set(ogImageAlt, list);
  }

  const ogSiteName = exactlyOne(
    file,
    "og:site_name",
    property("og:site_name"),
    errors,
  );
  if (ogSiteName && ogSiteName !== siteName) {
    errors.push(
      `${file}: og:site_name esperado "${siteName}" (encontrado "${ogSiteName}")`,
    );
  }

  const ogType = exactlyOne(file, "og:type", property("og:type"), errors);
  if (ogType && ogType !== "website") {
    errors.push(`${file}: og:type esperado "website"`);
  }

  const expectedCanonical = canonicalFor(route);
  const canonicalLinks = links.filter((link) => link.rel === "canonical");
  if (canonicalLinks.length !== 1) {
    errors.push(
      `${file}: deve ter exatamente 1 canonical (encontrado ${canonicalLinks.length})`,
    );
  } else if (canonicalLinks[0].href !== expectedCanonical) {
    errors.push(
      `${file}: canonical esperado ${expectedCanonical} (encontrado ${canonicalLinks[0].href ?? "ausente"})`,
    );
  }

  const ogUrl = exactlyOne(file, "og:url", property("og:url"), errors);
  if (ogUrl && ogUrl !== expectedCanonical) {
    errors.push(
      `${file}: og:url ${ogUrl} divergente do canonical ${expectedCanonical}`,
    );
  }

  if (page.requireLocale) {
    const ogLocale = exactlyOne(
      file,
      "og:locale",
      property("og:locale"),
      errors,
    );
    if (ogLocale && ogLocale !== page.ogLocale) {
      errors.push(
        `${file}: og:locale esperado ${page.ogLocale} (encontrado ${ogLocale})`,
      );
    }
    if (page.ogLocaleAlternate) {
      const alternate = exactlyOne(
        file,
        "og:locale:alternate",
        property("og:locale:alternate"),
        errors,
      );
      if (alternate && alternate !== page.ogLocaleAlternate) {
        errors.push(
          `${file}: og:locale:alternate esperado ${page.ogLocaleAlternate}`,
        );
      }
    }
  }

  const twitterCard = exactlyOne(
    file,
    "twitter:card",
    name("twitter:card"),
    errors,
  );
  if (twitterCard && twitterCard !== "summary_large_image") {
    errors.push(`${file}: twitter:card esperado summary_large_image`);
  }
  const twitterTitle = exactlyOne(
    file,
    "twitter:title",
    name("twitter:title"),
    errors,
  );
  if (twitterTitle && title && twitterTitle !== title) {
    errors.push(`${file}: twitter:title diferente do title`);
  }
  const twitterDescription = exactlyOne(
    file,
    "twitter:description",
    name("twitter:description"),
    errors,
  );
  if (twitterDescription && description && twitterDescription !== description) {
    errors.push(`${file}: twitter:description diferente da description`);
  }
  const twitterImage = exactlyOne(
    file,
    "twitter:image",
    name("twitter:image"),
    errors,
  );
  if (twitterImage && twitterImage !== expectedImage) {
    errors.push(`${file}: twitter:image diferente do og:image`);
  }

  if (page.alternates) {
    for (const alternate of page.alternates) {
      const found = links.some(
        (link) =>
          link.rel === "alternate" &&
          link.hreflang === alternate.hreflang &&
          link.href === alternate.href,
      );
      if (!found) {
        errors.push(
          `${file}: hreflang "${alternate.hreflang}" ausente ou não recíproco (${alternate.href})`,
        );
      }
    }
  }

  const h1Count = parseTags(html, "h1").length;
  if (h1Count !== 1) {
    errors.push(
      `${file}: deve ter exatamente 1 H1 (encontrado ${h1Count})`,
    );
  }

  checkJsonLd(
    { file, route, html, canonical: expectedCanonical, isError: false },
    errors,
  );
}

function checkErrorPage(html, state, errors) {
  const file = "404.html";
  if (!/<html[^>]*\blang="pt-BR"/i.test(html)) {
    errors.push(`${file}: lang esperado "pt-BR" ausente`);
  }

  const metas = parseTags(html, "meta");
  const links = parseTags(html, "link");
  const name = (key) => metaValues(metas, "name", key);

  const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(
    (match) => decodeHtml(match[1]).trim(),
  );
  let title = null;
  if (titles.length !== 1 || !titles[0]) {
    errors.push(`${file}: title próprio ausente`);
  } else {
    title = titles[0];
  }
  const description = exactlyOne(
    file,
    "description",
    name("description"),
    errors,
  );

  const robots = name("robots");
  if (
    robots.length !== 1 ||
    !robots[0].includes("noindex") ||
    !robots[0].includes("follow")
  ) {
    errors.push(`${file}: meta robots deve ser "noindex, follow"`);
  }

  if (links.some((link) => link.rel === "canonical")) {
    errors.push(`${file}: página de erro não deve ter canonical`);
  }

  const h1Count = parseTags(html, "h1").length;
  if (h1Count !== 1) {
    errors.push(
      `${file}: deve ter exatamente 1 H1 (encontrado ${h1Count})`,
    );
  }

  checkJsonLd(
    { file, route: "/404", html, canonical: null, isError: true },
    errors,
  );

  state.errorTitle = title;
  state.errorDescription = description;
}

function checkUniqueness(state, errors) {
  for (const [field, map] of [
    ["title", state.titles],
    ["description", state.descriptions],
    ["og:image", state.images],
    ["og:image:alt", state.imageAlts],
  ]) {
    for (const [value, files] of map) {
      if (files.size > 1) {
        errors.push(
          `${[...files].join(", ")}: ${field} repetido (${value.slice(0, 48)})`,
        );
      }
    }
  }

  if (state.errorTitle && state.titles.has(state.errorTitle)) {
    errors.push("404.html: title deve ser próprio");
  }
  if (
    state.errorDescription &&
    state.descriptions.has(state.errorDescription)
  ) {
    errors.push("404.html: description deve ser própria");
  }
}

function checkRobots(robots, errors) {
  if (robots.trim() !== robotsPolicyText().trim()) {
    errors.push(
      "robots.txt divergente da política versionada em public/robots.txt",
    );
  }
  if (/Disallow/i.test(robots)) {
    errors.push('robots.txt contém "Disallow"');
  }
  if (/Content-Signal/i.test(robots)) {
    errors.push('robots.txt contém "Content-Signal"');
  }
}

function checkLlms(llms, errors) {
  const required = [
    "# Maniva Software",
    legalName,
    taxId,
    contactEmail,
    `${SITE_URL}/`,
    `${SITE_URL}/helpmed`,
    `${SITE_URL}/deskawake`,
    `${SITE_URL}/sobre`,
  ];
  for (const term of required) {
    if (!llms.includes(term)) {
      errors.push(`llms.txt sem "${term}"`);
    }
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

function checkSitemap(sitemap, errors) {
  if (!sitemap.includes("xmlns:xhtml")) {
    errors.push("sitemap.xml sem xmlns:xhtml");
  }
  if (/changefreq|priority/i.test(sitemap)) {
    errors.push("sitemap.xml não deve conter changefreq/priority");
  }

  const blocks = [...sitemap.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)].map(
    (match) => match[1],
  );
  const byLoc = new Map();
  for (const block of blocks) {
    const locMatch = block.match(/<loc>([\s\S]*?)<\/loc>/i);
    const loc = locMatch ? decodeHtml(locMatch[1]).trim() : "";
    byLoc.set(loc, block);
    const lastmodMatch = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i);
    if (lastmodMatch) {
      const lastmod = decodeHtml(lastmodMatch[1]).trim();
      if (!isValidIsoDate(lastmod)) {
        errors.push(`sitemap.xml (${loc}) com lastmod inválido: ${lastmod}`);
      }
    }
  }

  const expectedLocs = new Map(
    INDEXABLE_ROUTES.map((page) => [
      canonicalFor(page.route),
      page.route,
    ]),
  );
  for (const [loc, route] of expectedLocs) {
    if (!byLoc.has(loc)) {
      errors.push(`sitemap.xml sem a rota ${route}`);
    }
  }
  for (const loc of byLoc.keys()) {
    if (!expectedLocs.has(loc)) {
      errors.push(`sitemap.xml contém rota inesperada ${loc}`);
    }
  }

  for (const route of ["/deskawake", "/deskawake/en"]) {
    const block = byLoc.get(`${SITE_URL}${route}`);
    if (!block) continue;
    const linkAttrs = [
      ...block.matchAll(/<xhtml:link\b([^>]*)>/gi),
    ].map((match) => parseAttributes(match[1]));
    for (const alternate of DESKAWAKE_ALTERNATES) {
      const found = linkAttrs.some(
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
}

function checkOgImages(distDir, errors) {
  for (const image of OG_IMAGES) {
    const path = join(distDir, image);
    if (!existsSync(path)) continue;
    const buffer = readFileSync(path);
    const isPng =
      buffer.length >= 24 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a &&
      buffer.toString("ascii", 12, 16) === "IHDR";
    if (!isPng) {
      errors.push(`${image}: não é PNG válido`);
      continue;
    }
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    if (width !== 1200 || height !== 630) {
      errors.push(
        `${image}: PNG deve ser 1200×630 (encontrado ${width}×${height})`,
      );
    }
  }
}

export function verifyBuild(distDir, gaMeasurementId, options = {}) {
  const errors = [];
  const repoRoot = options.repoRoot ?? REPO_ROOT;

  if (!existsSync(distDir) || !statSync(distDir).isDirectory()) {
    return { errors: [`diretório de build não encontrado: ${distDir}`] };
  }

  for (const file of REQUIRED_FILES) {
    const path = join(distDir, file);
    if (!existsSync(path)) {
      errors.push(`arquivo obrigatório ausente no build: ${file}`);
      continue;
    }
    if (file === "index.html" && readFileSync(path, "utf8").trim() === "") {
      errors.push("index.html está vazio");
    }
  }

  const state = {
    titles: new Map(),
    descriptions: new Map(),
    images: new Map(),
    imageAlts: new Map(),
    errorTitle: null,
    errorDescription: null,
  };

  for (const page of INDEXABLE_ROUTES) {
    const path = join(distDir, page.file);
    if (!existsSync(path)) continue;
    checkIndexablePage(page, readFileSync(path, "utf8"), state, errors);
  }

  const errorPath = join(distDir, "404.html");
  if (existsSync(errorPath)) {
    checkErrorPage(readFileSync(errorPath, "utf8"), state, errors);
  }

  checkUniqueness(state, errors);

  const robotsPath = join(distDir, "robots.txt");
  if (existsSync(robotsPath)) {
    checkRobots(readFileSync(robotsPath, "utf8"), errors);
  }

  const llmsPath = join(distDir, "llms.txt");
  if (existsSync(llmsPath)) {
    checkLlms(readFileSync(llmsPath, "utf8"), errors);
  }

  const sitemapPath = join(distDir, "sitemap.xml");
  if (existsSync(sitemapPath)) {
    checkSitemap(readFileSync(sitemapPath, "utf8"), errors);
  }

  checkOgImages(distDir, errors);

  if (existsSync(join(repoRoot, "public", "sitemap.xml"))) {
    errors.push("public/sitemap.xml ainda existe no repositório");
  }

  if (gaMeasurementId) {
    const indexPath = join(distDir, "index.html");
    if (existsSync(indexPath)) {
      const indexHtml = readFileSync(indexPath, "utf8");
      if (!indexHtml.includes(gaMeasurementId)) {
        errors.push(
          `GA4 measurement ID ${gaMeasurementId} não encontrado no index.html`,
        );
      }
    }
  }

  return { errors };
}

const invokedDirectly =
  process.argv[1] &&
  import.meta.url === new URL(`file://${process.argv[1]}`).href;

if (invokedDirectly) {
  const [distDir = "dist/client", gaId = process.env.VITE_GA_ID] =
    process.argv.slice(2);
  const { errors } = verifyBuild(distDir, gaId);
  if (errors.length > 0) {
    for (const error of errors) console.error(`✖ ${error}`);
    process.exit(1);
  }
  console.log(`✔ build válido: ${distDir}`);
}
