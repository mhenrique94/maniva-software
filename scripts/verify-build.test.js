import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { robotsPolicyText } from "../utils/robotsPolicy.ts";
import { verifyBuild } from "./verify-build.mjs";

const SITE = "https://manivasoftware.com.br";
const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const HELPMED_ID = `${SITE}/helpmed#software`;
const DESKAWAKE_ID = `${SITE}/deskawake#software`;

const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${SITE}/deskawake` },
  { hreflang: "en", href: `${SITE}/deskawake/en` },
  { hreflang: "x-default", href: `${SITE}/deskawake` },
];

const routes = [
  {
    route: "/",
    file: "index.html",
    lang: "pt-BR",
    label: "Home",
    image: "images/og-maniva.png",
    ogLocale: "pt_BR",
    requireLocale: true,
  },
  {
    route: "/helpmed",
    file: "helpmed.html",
    lang: "pt-BR",
    label: "HelpMed",
    image: "images/og-helpmed.png",
    ogLocale: "pt_BR",
    requireLocale: true,
    product: "helpmed",
  },
  {
    route: "/deskawake",
    file: "deskawake.html",
    lang: "pt-BR",
    label: "DeskAwake PT",
    image: "images/og-deskawake.png",
    ogLocale: "pt_BR",
    ogLocaleAlt: "en_US",
    requireLocale: true,
    alternates: true,
    product: "deskawake",
  },
  {
    route: "/deskawake/en",
    file: "deskawake/en.html",
    lang: "en",
    label: "DeskAwake EN",
    image: "images/og-deskawake-en.png",
    ogLocale: "en_US",
    ogLocaleAlt: "pt_BR",
    requireLocale: true,
    alternates: true,
    product: "deskawake",
  },
  {
    route: "/servicos/criacao-de-sites",
    file: "servicos/criacao-de-sites.html",
    lang: "pt-BR",
    label: "Criação de sites",
    image: "images/og-servicos-criacao-de-sites.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/servicos/sistemas-sob-medida",
    file: "servicos/sistemas-sob-medida.html",
    lang: "pt-BR",
    label: "Sistemas sob medida",
    image: "images/og-servicos-sistemas-sob-medida.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/servicos/ia-e-projetos-complexos",
    file: "servicos/ia-e-projetos-complexos.html",
    lang: "pt-BR",
    label: "IA e projetos complexos",
    image: "images/og-servicos-ia-e-projetos-complexos.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/sobre",
    file: "sobre.html",
    lang: "pt-BR",
    label: "Sobre",
    image: "images/og-sobre.png",
    ogLocale: "pt_BR",
  },
  {
    route: "/cases/helpmed",
    file: "cases/helpmed.html",
    lang: "pt-BR",
    label: "Case HelpMed",
    image: "images/og-cases-helpmed.png",
    ogLocale: "pt_BR",
  },
];

const ERR_TITLE = "Página não encontrada — erro 404 | Maniva Software";
const ERR_DESC =
  "A página que você procura não existe ou foi movida. Volte ao início ou fale com a Maniva Software para encontrar o que precisa.";
const ERR_IMAGE = `${SITE}/images/og-maniva.png`;

function titleFor(page, index) {
  return `Título ${index} para ${page.label} - Maniva Software`.padEnd(55, ".");
}

function descFor(page, index) {
  return `Descrição ${index} da página ${page.label} com informações factuais e únicas para a verificação de build.`.padEnd(
    135,
    ".",
  );
}

function altFor(page, index) {
  return `Alt único da página ${page.label} número ${index} para compartilhamento`;
}

function canonicalFor(page) {
  return page.route === "/" ? `${SITE}/` : `${SITE}${page.route}`;
}

function encode(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function graphFor(page, index = 0) {
  const canonical = canonicalFor(page);
  const graph = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Maniva Software",
      legalName: "MANIVA SOFTWARE E TECNOLOGIA LTDA",
      taxId: "66.739.634/0001-79",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/images/icons/icon-512x512.png`,
      },
      sameAs: ["https://www.linkedin.com/company/maniva-software"],
      areaServed: "BR",
      description: "Sites, sistemas e produtos de IA sob medida.",
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Maniva Software",
      url: `${SITE}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": ORG_ID },
    },
  ];

  if (page.isError) {
    return { "@context": "https://schema.org", "@graph": graph };
  }

  const pageNode = {
    "@type": page.route === "/sobre" ? "AboutPage" : "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: titleFor(page, index),
    inLanguage: page.lang,
    isPartOf: { "@id": WEBSITE_ID },
  };
  if (page.product === "helpmed" || page.route === "/cases/helpmed") {
    pageNode.about = { "@id": HELPMED_ID };
  }
  if (page.product === "deskawake") {
    pageNode.about = { "@id": DESKAWAKE_ID };
  }
  graph.push(pageNode);

  if (page.product === "helpmed") {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": HELPMED_ID,
      name: "HelpMed",
      applicationCategory: "ResearchApplication",
      operatingSystem: "Web",
      description: "Plataforma de IA para pesquisa médica.",
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      url: "https://helpmed.app",
      mainEntityOfPage: `${SITE}/helpmed`,
      inLanguage: "pt-BR",
      screenshot: `${SITE}/images/screenshot_pubmed-scielo-800.webp`,
      featureList: ["Busca em PubMed e SciELO", "Síntese com fontes", "Diretrizes"],
    });
  }
  if (page.product === "deskawake") {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": DESKAWAKE_ID,
      name: "DeskAwake",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Linux",
      softwareVersion: "0.3.0",
      license: "https://opensource.org/license/mit",
      description: "Utilitário Linux open-source.",
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      url: canonical,
      downloadUrl:
        "https://github.com/mhenrique94/deskawake/releases/download/v0.3.0/deskawake_0.3.0_all.deb",
      codeRepository: "https://github.com/mhenrique94/deskawake",
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      inLanguage: page.lang,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function metaTag(attr, key, content) {
  return `<meta ${attr}="${key}" content="${encode(content)}">`;
}

function pageHtml(page, index, options = {}) {
  const title = options.title ?? titleFor(page, index);
  const description = options.description ?? descFor(page, index);
  const canonical = options.canonical ?? canonicalFor(page);
  const ogUrl = options.ogUrl ?? canonical;
  const image = options.image ?? `${SITE}/${page.image}`;
  const imageAlt = options.imageAlt ?? altFor(page, index);
  const lang = options.lang ?? page.lang;
  const omit = new Set(options.omit ?? []);
  const metas = [`<meta charset="UTF-8" />`];

  if (!omit.has("description")) {
    metas.push(
      metaTag("name", "description", description),
    );
  }
  if (!omit.has("og:title")) metas.push(metaTag("property", "og:title", title));
  if (!omit.has("og:description")) {
    metas.push(metaTag("property", "og:description", description));
  }
  if (!omit.has("og:image")) metas.push(metaTag("property", "og:image", image));
  if (!omit.has("og:image:alt")) {
    metas.push(metaTag("property", "og:image:alt", imageAlt));
  }
  if (!omit.has("og:site_name")) {
    metas.push(metaTag("property", "og:site_name", "Maniva Software"));
  }
  if (!omit.has("og:type")) metas.push(metaTag("property", "og:type", "website"));
  if (!omit.has("og:url")) metas.push(metaTag("property", "og:url", ogUrl));
  if (!omit.has("og:locale")) {
    metas.push(metaTag("property", "og:locale", page.ogLocale));
  }
  if (page.ogLocaleAlt && !omit.has("og:locale:alternate")) {
    metas.push(
      metaTag("property", "og:locale:alternate", page.ogLocaleAlt),
    );
  }
  if (!omit.has("twitter:card")) {
    metas.push(metaTag("name", "twitter:card", "summary_large_image"));
  }
  if (!omit.has("twitter:title")) {
    metas.push(metaTag("name", "twitter:title", title));
  }
  if (!omit.has("twitter:description")) {
    metas.push(metaTag("name", "twitter:description", description));
  }
  if (!omit.has("twitter:image")) {
    metas.push(metaTag("name", "twitter:image", image));
  }

  const links = [];
  if (!omit.has("canonical")) {
    links.push(`<link rel="canonical" href="${canonical}" />`);
  }
  if (page.alternates && !omit.has("alternates")) {
    for (const alternate of DESKAWAKE_ALTERNATES) {
      links.push(
        `<link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}" />`,
      );
    }
  }

  let jsonLd = "";
  if (options.jsonLd !== false) {
    const value =
      options.jsonLd === undefined ? graphFor(page, index) : options.jsonLd;
    const raw =
      typeof value === "string" ? value : JSON.stringify(value);
    jsonLd = `<script type="application/ld+json">${raw}</script>`;
  }

  const h1Count = options.h1Count ?? 1;
  const h1 = Array.from(
    { length: h1Count },
    (_, i) => `<h1>${encode(page.label)}${i > 0 ? ` ${i + 1}` : ""}</h1>`,
  ).join("");

  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    ${metas.join("\n    ")}
    ${links.join("\n    ")}
    ${jsonLd}
    <title>${encode(title)}</title>
  </head>
  <body>${h1}</body>
</html>`;
}

function errorHtml(options = {}) {
  const title = options.title ?? ERR_TITLE;
  const description = options.description ?? ERR_DESC;
  const robots = options.robots ?? "noindex, follow";
  const canonical = options.canonical
    ? `<link rel="canonical" href="${options.canonical}" />`
    : "";
  const jsonLdValue =
    options.jsonLd === undefined
      ? graphFor({ isError: true }, 0)
      : options.jsonLd;
  const jsonLd =
    jsonLdValue === false
      ? ""
      : `<script type="application/ld+json">${
          typeof jsonLdValue === "string"
            ? jsonLdValue
            : JSON.stringify(jsonLdValue)
        }</script>`;
  return `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <title>${encode(title)}</title>
    <meta name="description" content="${encode(description)}">
    ${robots ? `<meta name="robots" content="${robots}">` : ""}
    ${canonical}
    <meta property="og:image" content="${ERR_IMAGE}">
    <meta property="og:image:alt" content="Alt da página de erro">
    <meta property="og:site_name" content="Maniva Software">
    ${jsonLd}
  </head>
  <body><h1>Página não encontrada</h1></body>
</html>`;
}

function sitemapXml(list = routes, options = {}) {
  const entries = list.map((page) => {
    const loc = canonicalFor(page);
    const lines = [`<loc>${loc}</loc>`];
    const lastmod =
      options.lastmods && Object.hasOwn(options.lastmods, page.route)
        ? options.lastmods[page.route]
        : null;
    if (lastmod !== null) {
      lines.push(`<lastmod>${lastmod}</lastmod>`);
    }
    if (
      page.alternates &&
      options.omitAlternatesFor !== page.route &&
      !options.omitAlternates
    ) {
      for (const alternate of DESKAWAKE_ALTERNATES) {
        lines.push(
          `<xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}" />`,
        );
      }
    }
    return `<url>${lines.join("")}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${entries.join("\n  ")}
</urlset>`;
}

const LLMS = `# Maniva Software

Maniva Software é uma empresa brasileira de desenvolvimento de software sob medida.
Razão social: MANIVA SOFTWARE E TECNOLOGIA LTDA
CNPJ: 66.739.634/0001-79
Contato: contato@manivasoftware.com.br
Links: ${SITE}/ ${SITE}/helpmed ${SITE}/deskawake ${SITE}/sobre
`;

function pngHeader(width = 1200, height = 630) {
  const buffer = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buffer, 0);
  buffer.writeUInt32BE(13, 8);
  buffer.write("IHDR", 12, "ascii");
  buffer.writeUInt32BE(width, 16);
  buffer.writeUInt32BE(height, 20);
  return buffer;
}

function defaultEntries() {
  const entries = {
    "404.html": errorHtml(),
    "robots.txt": robotsPolicyText(),
    "llms.txt": LLMS,
    "sitemap.xml": sitemapXml(routes, {
      lastmods: { "/helpmed": "2026-12-11", "/sobre": null },
    }),
    "manifest.json": "{}",
    "favicon.ico": "",
  };
  for (const [index, page] of routes.entries()) {
    entries[page.file] = pageHtml(page, index);
    entries[page.image] = pngHeader();
  }
  entries["index.html"] = entries["index.html"].replace(
    "</head>",
    '<script src="/gtag.js?id=G-TEST"></script></head>',
  );
  return entries;
}

function makeDist(t, overrides = {}) {
  const root = mkdtempSync(join(tmpdir(), "verify-build-"));
  const entries = { ...defaultEntries(), ...overrides };
  for (const [path, content] of Object.entries(entries)) {
    if (content === null || content === undefined) continue;
    const file = join(root, path);
    mkdirSync(join(file, ".."), { recursive: true });
    writeFileSync(file, content);
  }
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

function htmlFor(file, options = {}) {
  const index = routes.findIndex((page) => page.file === file);
  assert.ok(index >= 0, file);
  return pageHtml(routes[index], index, options);
}

function graphOf(file) {
  const pageIndex = routes.findIndex((page) => page.file === file);
  return JSON.parse(JSON.stringify(graphFor(routes[pageIndex], pageIndex)));
}

test("build válido passa sem erros", (t) => {
  const dist = makeDist(t);
  const result = verifyBuild(dist, "G-TEST");
  assert.deepEqual(result.errors, []);
});

test("diretório inexistente é erro", () => {
  const result = verifyBuild(
    join(tmpdir(), "verify-build-nao-existe-xyz"),
    "G-TEST",
  );
  assert.ok(result.errors.length > 0);
});

test("arquivos estáticos e novas páginas obrigatórios", (t) => {
  const dist = makeDist(t, {
    "404.html": null,
    "robots.txt": null,
    "llms.txt": null,
    "sitemap.xml": null,
    "manifest.json": null,
    "favicon.ico": null,
    "servicos/criacao-de-sites.html": null,
    "servicos/sistemas-sob-medida.html": null,
    "servicos/ia-e-projetos-complexos.html": null,
    "sobre.html": null,
    "cases/helpmed.html": null,
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const file of [
    "404.html",
    "robots.txt",
    "llms.txt",
    "sitemap.xml",
    "manifest.json",
    "favicon.ico",
    "servicos/criacao-de-sites.html",
    "servicos/sistemas-sob-medida.html",
    "servicos/ia-e-projetos-complexos.html",
    "sobre.html",
    "cases/helpmed.html",
  ]) {
    assert.ok(
      result.errors.some((error) => error.includes(file)),
      `esperado erro por ${file}`,
    );
  }
});

test("index.html vazio e GA ausente são erros", (t) => {
  const dist = makeDist(t, {
    "index.html": "<html><body><h1>Home</h1></body></html>",
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.some((error) => error.includes("G-TEST")));
  assert.ok(result.errors.some((error) => error.includes("index.html")));

  const empty = makeDist(t, { "index.html": "  " });
  assert.ok(
    verifyBuild(empty, "G-TEST").errors.some((error) =>
      error.includes("index.html"),
    ),
  );
});

test("metadados sociais obrigatórios ausentes viram erro", (t) => {
  const dist = makeDist(t, {
    "helpmed.html": htmlFor("helpmed.html", {
      omit: [
        "og:image:alt",
        "og:site_name",
        "twitter:card",
        "twitter:title",
        "twitter:description",
        "twitter:image",
      ],
    }),
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const field of [
    "og:image:alt",
    "og:site_name",
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image",
  ]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes("helpmed.html") && error.includes(field),
      ),
      field,
    );
  }
});

test("title/description fora dos limites ou repetidos viram erro", (t) => {
  const sameTitle = "Título repetido válido com cinquenta e cinco caracteres...";
  const dist = makeDist(t, {
    "sobre.html": htmlFor("sobre.html", {
      title: "Título curto",
      description: "Descrição curta",
    }),
    "index.html": htmlFor("index.html", { title: sameTitle }),
    "cases/helpmed.html": htmlFor("cases/helpmed.html", { title: sameTitle }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("sobre.html") &&
        error.includes("title") &&
        error.includes("limite"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("sobre.html") &&
        error.includes("description") &&
        error.includes("limite"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("title") && error.includes("repetido"),
    ),
  );
});

test("canonical e og:url divergentes viram erro", (t) => {
  const dist = makeDist(t, {
    "helpmed.html": htmlFor("helpmed.html", {
      ogUrl: `${SITE}/deskawake`,
    }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("helpmed.html") && error.includes("canonical"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("helpmed.html") && error.includes("og:url"),
    ),
  );
});

test("lang incorreto e hreflang não recíproco viram erro", (t) => {
  const dist = makeDist(t, {
    "deskawake/en.html": htmlFor("deskawake/en.html", {
      lang: "pt-BR",
      omit: ["alternates"],
    }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("deskawake/en.html") && error.includes("lang"),
    ),
  );
  for (const hreflang of ["pt-BR", "en", "x-default"]) {
    assert.ok(
      result.errors.some(
        (error) =>
          error.includes("deskawake/en.html") &&
          error.includes("hreflang") &&
          error.includes(hreflang),
      ),
      hreflang,
    );
  }
});

test("H1 ausente ou duplicado vira erro", (t) => {
  const dist = makeDist(t, {
    "sobre.html": htmlFor("sobre.html", { h1Count: 0 }),
    "helpmed.html": htmlFor("helpmed.html", { h1Count: 2 }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) => error.includes("sobre.html") && error.includes("H1"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("helpmed.html") && error.includes("H1"),
    ),
  );
});

test("JSON-LD malformado, sem @graph ou sem @id vira erro com arquivo/campo", (t) => {
  const noId = graphOf("helpmed.html");
  delete noId["@graph"][0]["@id"];
  const dist = makeDist(t, {
    "index.html": htmlFor("index.html", { jsonLd: "{quebrado" }),
    "sobre.html": htmlFor("sobre.html", {
      jsonLd: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization" }),
    }),
    "helpmed.html": htmlFor("helpmed.html", { jsonLd: noId }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("index.html") && error.includes("JSON-LD"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("sobre.html") && error.includes("@graph"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("helpmed.html") &&
        error.includes("@id") &&
        error.includes("Organization"),
    ),
  );
});

test("JSON-LD sem campo obrigatório do grafo vira erro com arquivo/campo", (t) => {
  const noLogo = graphOf("index.html");
  delete noLogo["@graph"][0].logo;
  const noOffers = graphOf("deskawake.html");
  delete noOffers["@graph"].find((node) => node["@type"] === "SoftwareApplication")
    .offers;
  const noFeature = graphOf("helpmed.html");
  delete noFeature["@graph"].find(
    (node) => node["@type"] === "SoftwareApplication",
  ).featureList;
  const badWebPageId = graphOf("sobre.html");
  badWebPageId["@graph"][2]["@id"] = `${SITE}/outra#webpage`;
  const noWebsiteLang = graphOf("cases/helpmed.html");
  delete noWebsiteLang["@graph"][1].inLanguage;
  const noPageName = graphOf("servicos/criacao-de-sites.html");
  delete noPageName["@graph"][2].name;
  const noOrgUrl = graphOf("servicos/sistemas-sob-medida.html");
  delete noOrgUrl["@graph"][0].url;

  const dist = makeDist(t, {
    "index.html": htmlFor("index.html", { jsonLd: noLogo }),
    "deskawake.html": htmlFor("deskawake.html", { jsonLd: noOffers }),
    "helpmed.html": htmlFor("helpmed.html", { jsonLd: noFeature }),
    "sobre.html": htmlFor("sobre.html", { jsonLd: badWebPageId }),
    "cases/helpmed.html": htmlFor("cases/helpmed.html", {
      jsonLd: noWebsiteLang,
    }),
    "servicos/criacao-de-sites.html": htmlFor(
      "servicos/criacao-de-sites.html",
      { jsonLd: noPageName },
    ),
    "servicos/sistemas-sob-medida.html": htmlFor(
      "servicos/sistemas-sob-medida.html",
      { jsonLd: noOrgUrl },
    ),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) => error.includes("index.html") && error.includes("logo"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("deskawake.html") && error.includes("offers"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("helpmed.html") && error.includes("featureList"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("sobre.html") &&
        error.includes("@id") &&
        error.includes("AboutPage"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("cases/helpmed.html") &&
        error.includes("WebSite") &&
        error.includes("inLanguage"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("servicos/criacao-de-sites.html") &&
        error.includes("WebPage") &&
        error.includes("name"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("servicos/sistemas-sob-medida.html") &&
        error.includes("Organization") &&
        error.includes("url"),
    ),
  );
});

test("JSON-LD com aggregateRating, review ou FAQPage é proibido", (t) => {
  const rating = graphOf("index.html");
  rating["@graph"][0].aggregateRating = { "@type": "AggregateRating" };
  const review = graphOf("deskawake.html");
  review["@graph"][0].review = [{ "@type": "Review" }];
  const faq = graphOf("helpmed.html");
  faq["@graph"].push({ "@type": "FAQPage", "@id": `${SITE}/#faq` });

  const dist = makeDist(t, {
    "index.html": htmlFor("index.html", { jsonLd: rating }),
    "deskawake.html": htmlFor("deskawake.html", { jsonLd: review }),
    "helpmed.html": htmlFor("helpmed.html", { jsonLd: faq }),
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const [file, token] of [
    ["index.html", "aggregateRating"],
    ["deskawake.html", "review"],
    ["helpmed.html", "FAQPage"],
  ]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes(file) && error.includes(token),
      ),
      `${file} ${token}`,
    );
  }
});

test("404 exige noindex, follow, sem canonical e metadados próprios", (t) => {
  const dist = makeDist(t, {
    "404.html": errorHtml({
      robots: "",
      canonical: `${SITE}/404`,
      title: titleFor(routes[0], 0),
      description: descFor(routes[0], 0),
    }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) => error.includes("404.html") && error.includes("noindex"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("404.html") && error.includes("canonical"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("404.html") && error.includes("title"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("404.html") && error.includes("description"),
    ),
  );
});

test("404 com JSON-LD além de Organization/WebSite vira erro", (t) => {
  const graph = graphFor({ isError: true }, 0);
  graph["@graph"].push({
    "@type": "WebPage",
    "@id": `${SITE}/404#webpage`,
  });
  const dist = makeDist(t, {
    "404.html": errorHtml({ jsonLd: graph }),
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) => error.includes("404.html") && error.includes("WebPage"),
    ),
  );
});

test("robots.txt ausente/divergente ou com Disallow/Content-Signal vira erro", (t) => {
  const dist = makeDist(t, {
    "robots.txt": "User-agent: *\nDisallow: /\nContent-Signal: ai-train=no\n",
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) => error.includes("robots.txt") && error.includes("política"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("robots.txt") && error.includes("Disallow"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("robots.txt") && error.includes("Content-Signal"),
    ),
  );
});

test("llms.txt incompleto ou ausente vira erro", (t) => {
  const result = verifyBuild(
    makeDist(t, { "llms.txt": "# Maniva Software" }),
    "G-TEST",
  );
  for (const token of [
    "MANIVA SOFTWARE E TECNOLOGIA LTDA",
    "66.739.634/0001-79",
    "contato@manivasoftware.com.br",
    `${SITE}/helpmed`,
  ]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes("llms.txt") && error.includes(token),
      ),
      token,
    );
  }
});

test("sitemap com conjunto exato de rotas, hreflang, lastmod e proibições", (t) => {
  const missing = makeDist(t, {
    "sitemap.xml": sitemapXml(routes.filter((page) => page.route !== "/sobre")),
  });
  assert.ok(
    verifyBuild(missing, "G-TEST").errors.some(
      (error) => error.includes("sitemap.xml") && error.includes("/sobre"),
    ),
  );

  const extra = makeDist(t, {
    "sitemap.xml": sitemapXml([
      ...routes,
      { route: "/extra", lang: "pt-BR", label: "Extra", image: "x" },
    ]),
  });
  assert.ok(
    verifyBuild(extra, "G-TEST").errors.some(
      (error) => error.includes("sitemap.xml") && error.includes("/extra"),
    ),
  );

  const noAlternate = makeDist(t, {
    "sitemap.xml": sitemapXml(routes, { omitAlternatesFor: "/deskawake" }),
  });
  assert.ok(
    verifyBuild(noAlternate, "G-TEST").errors.some(
      (error) =>
        error.includes("sitemap.xml") &&
        error.includes("/deskawake") &&
        error.includes("hreflang"),
    ),
  );

  const badLastmod = makeDist(t, {
    "sitemap.xml": sitemapXml(routes, {
      lastmods: { "/helpmed": "11/12/2026" },
    }),
  });
  assert.ok(
    verifyBuild(badLastmod, "G-TEST").errors.some(
      (error) =>
        error.includes("sitemap.xml") && error.includes("/helpmed"),
    ),
  );

  const forbidden = makeDist(t, {
    "sitemap.xml": sitemapXml(routes).replace(
      "</url>",
      "<changefreq>monthly</changefreq><priority>1.0</priority></url>",
    ),
  });
  assert.ok(
    verifyBuild(forbidden, "G-TEST").errors.some(
      (error) =>
        error.includes("sitemap.xml") &&
        (error.includes("changefreq") || error.includes("priority")),
    ),
  );
});

test("9 imagens OG PNG 1200×630 validadas por IHDR", (t) => {
  const dist = makeDist(t, {
    "images/og-sobre.png": pngHeader(1200, 600),
    "images/og-maniva.png": "não é png",
    "images/og-helpmed.png": null,
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("images/og-sobre.png") && error.includes("1200×630"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("images/og-maniva.png") && error.includes("PNG"),
    ),
  );
  assert.ok(
    result.errors.some((error) => error.includes("images/og-helpmed.png")),
  );
});

test("public/sitemap.xml ainda no repositório vira erro", (t) => {
  const dist = makeDist(t);
  const repoRoot = mkdtempSync(join(tmpdir(), "verify-build-repo-"));
  mkdirSync(join(repoRoot, "public"));
  writeFileSync(join(repoRoot, "public", "sitemap.xml"), sitemapXml());
  t.after(() => rmSync(repoRoot, { recursive: true, force: true }));

  const result = verifyBuild(dist, "G-TEST", { repoRoot });
  assert.ok(
    result.errors.some((error) => error.includes("public/sitemap.xml")),
  );
});
