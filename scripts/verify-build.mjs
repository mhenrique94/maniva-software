import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = "https://manivasoftware.com.br";

const REQUIRED_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "manifest.json",
  "favicon.ico",
];

const DESKAWAKE_PAGES = [
  {
    file: "deskawake.html",
    lang: "pt-BR",
    canonical: `${SITE_URL}/deskawake`,
    ogImage: `${SITE_URL}/images/og-deskawake.png`,
  },
  {
    file: "deskawake/en.html",
    lang: "en",
    canonical: `${SITE_URL}/deskawake/en`,
    ogImage: `${SITE_URL}/images/og-deskawake-en.png`,
  },
];

const DESKAWAKE_IMAGES = [
  "images/og-deskawake.png",
  "images/og-deskawake-en.png",
];

const DESKAWAKE_FILES = [
  ...DESKAWAKE_PAGES.map((page) => page.file),
  ...DESKAWAKE_IMAGES,
];

const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${SITE_URL}/deskawake` },
  { hreflang: "en", href: `${SITE_URL}/deskawake/en` },
  { hreflang: "x-default", href: `${SITE_URL}/deskawake` },
];

const HELPMED_PAGE = {
  file: "helpmed.html",
  lang: "pt-BR",
  canonical: `${SITE_URL}/helpmed`,
  ogImage: `${SITE_URL}/images/og-helpmed.png`,
};

const HELPMED_FILES = [HELPMED_PAGE.file, "images/og-helpmed.png"];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function countMatches(text, pattern) {
  return (text.match(pattern) ?? []).length;
}

function checkSeoPage(
  file,
  html,
  page,
  { alternates = [], schemaPatterns = [], schemaError } = {},
) {
  const errors = [];

  if (!new RegExp(`<html[^>]*\\blang="${page.lang}"`).test(html)) {
    errors.push(`${file} sem lang="${page.lang}"`);
  }

  const canonical = new RegExp(
    `<link rel="canonical" href="${escapeRegExp(page.canonical)}"`,
    "i",
  );
  if (!canonical.test(html)) {
    errors.push(`${file} sem canonical esperado (${page.canonical})`);
  }
  if (countMatches(html, /rel="canonical"/gi) !== 1) {
    errors.push(`${file} deve ter exatamente 1 canonical`);
  }

  const ogImage = new RegExp(
    `<meta property="og:image" content="${escapeRegExp(page.ogImage)}"`,
    "i",
  );
  if (!ogImage.test(html)) {
    errors.push(`${file} sem og:image dedicado (${page.ogImage})`);
  }
  if (countMatches(html, /property="og:image"/gi) !== 1) {
    errors.push(`${file} deve ter exatamente 1 og:image`);
  }

  for (const alternate of alternates) {
    const link = new RegExp(
      `<link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeRegExp(alternate.href)}"`,
      "i",
    );
    if (!link.test(html)) {
      errors.push(
        `${file} sem hreflang="${alternate.hreflang}" → ${alternate.href}`,
      );
    }
  }

  if (
    schemaPatterns.length > 0 &&
    !schemaPatterns.every((pattern) => pattern.test(html))
  ) {
    errors.push(schemaError);
  }

  return errors;
}

function checkDeskAwakePage(file, html) {
  const page = DESKAWAKE_PAGES.find((item) => item.file === file);
  if (!page) return [];

  return checkSeoPage(file, html, page, {
    alternates: DESKAWAKE_ALTERNATES,
    schemaPatterns: [/"@type"\s*:\s*"SoftwareApplication"/],
    schemaError: `${file} sem JSON-LD SoftwareApplication`,
  });
}

function checkHelpMedPage(file, html) {
  return checkSeoPage(file, html, HELPMED_PAGE, {
    schemaPatterns: [
      /"@type"\s*:\s*"SoftwareApplication"/,
      /"name"\s*:\s*"HelpMed"/,
    ],
    schemaError: `${file} sem JSON-LD SoftwareApplication do HelpMed`,
  });
}

function checkSitemap(sitemap) {
  const errors = [];

  if (!sitemap.includes("xmlns:xhtml")) {
    errors.push("sitemap.xml sem xmlns:xhtml");
  }

  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
    (match) => match[1],
  );

  const helpmedEntry = entries.find((item) =>
    item.includes(`<loc>${SITE_URL}/helpmed</loc>`),
  );
  if (!helpmedEntry) {
    errors.push("sitemap.xml sem a rota /helpmed");
  }

  for (const route of ["/deskawake", "/deskawake/en"]) {
    const loc = `${SITE_URL}${route}`;
    const entry = entries.find((item) => item.includes(`<loc>${loc}</loc>`));
    if (!entry) {
      errors.push(`sitemap.xml sem a rota ${route}`);
      continue;
    }
    for (const alternate of DESKAWAKE_ALTERNATES) {
      const link = new RegExp(
        `<xhtml:link[^>]*hreflang="${alternate.hreflang}"[^>]*href="${escapeRegExp(alternate.href)}"`,
        "i",
      );
      if (!link.test(entry)) {
        errors.push(
          `sitemap.xml (${route}) sem alternate hreflang="${alternate.hreflang}"`,
        );
      }
    }
  }

  return errors;
}

export function verifyBuild(distDir, gaMeasurementId) {
  const errors = [];

  if (!existsSync(distDir) || !statSync(distDir).isDirectory()) {
    return { errors: [`diretório de build não encontrado: ${distDir}`] };
  }

  for (const file of [
    ...REQUIRED_FILES,
    ...DESKAWAKE_FILES,
    ...HELPMED_FILES,
  ]) {
    const path = join(distDir, file);
    if (!existsSync(path)) {
      errors.push(`arquivo obrigatório ausente no build: ${file}`);
      continue;
    }
    if (file === "index.html" && readFileSync(path, "utf8").trim() === "") {
      errors.push("index.html está vazio");
    }
  }

  for (const page of DESKAWAKE_PAGES) {
    const path = join(distDir, page.file);
    if (!existsSync(path)) continue;
    errors.push(...checkDeskAwakePage(page.file, readFileSync(path, "utf8")));
  }

  const helpmedFilePath = join(distDir, HELPMED_PAGE.file);
  if (existsSync(helpmedFilePath)) {
    errors.push(
      ...checkHelpMedPage(
        HELPMED_PAGE.file,
        readFileSync(helpmedFilePath, "utf8"),
      ),
    );
  }

  const sitemapPath = join(distDir, "sitemap.xml");
  if (existsSync(sitemapPath)) {
    errors.push(...checkSitemap(readFileSync(sitemapPath, "utf8")));
  }

  if (gaMeasurementId) {
    const indexPath = join(distDir, "index.html");
    if (!existsSync(indexPath)) {
      return { errors };
    }
    const indexHtml = readFileSync(indexPath, "utf8");
    if (!indexHtml.includes(gaMeasurementId)) {
      errors.push(
        `GA4 measurement ID ${gaMeasurementId} não encontrado no index.html`,
      );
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
