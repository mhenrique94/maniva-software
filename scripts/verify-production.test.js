import assert from "node:assert/strict";
import test from "node:test";
import { CRAWLER_BOTS, robotsPolicyText } from "../utils/robotsPolicy.ts";
import { verifyProduction } from "./verify-production.mjs";

const SITE = "https://manivasoftware.com.br";
const ROUTES = [
  "/",
  "/helpmed",
  "/deskawake",
  "/deskawake/en",
  "/servicos/criacao-de-sites",
  "/servicos/sistemas-sob-medida",
  "/servicos/ia-e-projetos-complexos",
  "/sobre",
  "/cases/helpmed",
];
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
const DESKAWAKE_ALTERNATES = [
  { hreflang: "pt-BR", href: `${SITE}/deskawake` },
  { hreflang: "en", href: `${SITE}/deskawake/en` },
  { hreflang: "x-default", href: `${SITE}/deskawake` },
];
const LLMS = `# Maniva Software

Maniva Software é uma empresa brasileira de desenvolvimento de software sob medida.
Razão social: MANIVA SOFTWARE E TECNOLOGIA LTDA
CNPJ: 66.739.634/0001-79
Contato: contato@manivasoftware.com.br
Links: ${SITE}/ ${SITE}/helpmed ${SITE}/deskawake ${SITE}/sobre
`;

const HTML_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "cache-control": "public, max-age=0, must-revalidate",
};
const ASSET_HEADERS = {
  "content-type": "application/javascript",
  "cache-control": "public, max-age=31536000, immutable",
};
const IMAGE_HEADERS = {
  "content-type": "image/png",
  "cache-control": "public, max-age=604800",
};
const TEXT_HEADERS = { "content-type": "text/plain; charset=utf-8" };
const XML_HEADERS = { "content-type": "application/xml; charset=utf-8" };

function canonicalFor(path) {
  return path === "/" ? `${SITE}/` : `${SITE}${path}`;
}

function pageHtml(path) {
  const lang = path === "/deskawake/en" ? "en" : "pt-BR";
  const canonical = canonicalFor(path);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITE}/#organization` },
      { "@type": "WebSite", "@id": `${SITE}/#website` },
    ],
  });
  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <title>Página ${path} | Maniva Software</title>
    <meta name="description" content="Descrição da página ${path}.">
    <link rel="canonical" href="${canonical}">
    ${path === "/deskawake" || path === "/deskawake/en" ? DESKAWAKE_ALTERNATES.map((alternate) => `<link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}">`).join("\n    ") : ""}
    <meta property="og:title" content="Página ${path} | Maniva Software">
    <meta property="og:image:alt" content="Alt da página ${path}">
    <meta property="og:site_name" content="Maniva Software">
    <script type="application/ld+json">${jsonLd}</script>
    <script src="/assets/app.js"></script>
    <script defer src="https://static.cloudflareinsights.com/beacon.min.js"></script>
    <script>window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };</script>
    <script>var ga = "https://www.googletagmanager.com/gtag/js?id=G-9HV03VP5FL";</script>
  </head>
  <body>
    <main id="conteudo">
      <h1>Página ${path}</h1>
      <p>Conteúdo real da página ${path} para verificação de produção.</p>
      ${path === "/helpmed" ? '<a href="https://helpmed.app">Acessar helpmed.app</a>' : ""}
    </main>
  </body>
</html>`;
}

function errorHtml() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <title>Página não encontrada | Maniva Software</title>
    <meta name="description" content="A página não existe.">
    <meta name="robots" content="noindex, follow">
  </head>
  <body><main><h1>Página não encontrada</h1></main></body>
</html>`;
}

function sitemapXml(list = ROUTES, { omitAlternatesFor = null } = {}) {
  const entries = list.map((route) => {
    const loc = canonicalFor(route);
    const lines = [`<loc>${loc}</loc>`, "<lastmod>2026-12-27</lastmod>"];
    if (route.startsWith("/deskawake") && route !== omitAlternatesFor) {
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

function defaultResponses() {
  const map = {};
  for (const route of ROUTES) {
    map[route] = { status: 200, headers: { ...HTML_HEADERS }, body: pageHtml(route) };
  }
  map["/assets/app.js"] = {
    status: 200,
    headers: { ...ASSET_HEADERS },
    body: "console.log(1);",
  };
  for (const asset of ["/images/og-maniva.png", "/favicon.svg", "/favicon.ico"]) {
    map[asset] = {
      status: 200,
      headers: { ...IMAGE_HEADERS },
      body: "asset",
    };
  }
  map["/robots.txt"] = {
    status: 200,
    headers: { ...TEXT_HEADERS },
    body: robotsPolicyText(),
  };
  map["/llms.txt"] = {
    status: 200,
    headers: { ...TEXT_HEADERS },
    body: LLMS,
  };
  map["/sitemap.xml"] = {
    status: 200,
    headers: { ...XML_HEADERS },
    body: sitemapXml(),
  };
  for (const missing of [
    "/nao-existe",
    "/deskawake/xx",
    "/servicos/inexistente",
  ]) {
    map[missing] = {
      status: 404,
      headers: { ...HTML_HEADERS },
      body: errorHtml(),
    };
  }
  map["/404"] = { status: 200, headers: { ...HTML_HEADERS }, body: errorHtml() };
  map["/404.html"] = {
    status: 200,
    headers: { ...HTML_HEADERS },
    body: errorHtml(),
  };
  return map;
}

function baseResponse(path) {
  return defaultResponses()[path];
}

function createFetch(overrides = {}, { onRequest } = {}) {
  return async (url, init = {}) => {
    const path = new URL(url).pathname;
    const headers = init.headers ?? {};
    const userAgent =
      headers["user-agent"] ?? headers["User-Agent"] ?? "";
    if (onRequest) onRequest({ path, url, init, userAgent });

    const key = `${userAgent}|${path}`;
    const base = defaultResponses();
    let entry = overrides[key] ?? overrides[path] ?? base[path];
    if (typeof entry === "function") {
      entry = entry(base[path] ?? { status: 404, headers: {}, body: "" });
    }
    if (!entry) {
      entry = {
        status: 404,
        headers: { "content-type": "text/plain" },
        body: "not found",
      };
    }
    return new Response(entry.body ?? "", {
      status: entry.status ?? 200,
      headers: entry.headers ?? {},
    });
  };
}

async function verify(overrides = {}, options = {}) {
  const result = await verifyProduction({
    baseUrl: SITE,
    fetchImpl: createFetch(overrides, options),
  });
  return result;
}

test("produção válida passa sem erros e retorna evidências de checks", async () => {
  const requests = [];
  const result = await verify({}, { onRequest: (req) => requests.push(req) });

  assert.deepEqual(result.errors, []);
  assert.equal(result.checks.routes["/"].status, 200);
  assert.equal(result.checks.routes["/helpmed"].status, 200);
  assert.equal(result.checks.headers["strict-transport-security"], "max-age=31536000; includeSubDomains");
  assert.ok(result.checks.cache.assets.path.startsWith("/assets/"));
  assert.ok(result.checks.robots.ok);
  assert.ok(result.checks.llms.ok);
  assert.ok(result.checks.sitemap.ok);

  for (const bot of CRAWLER_BOTS) {
    for (const path of BOT_PATHS) {
      const request = requests.find(
        (item) => item.userAgent === bot && item.path === path,
      );
      assert.ok(request, `${bot} ${path}`);
      assert.equal(request.init.redirect, "manual", `${bot} ${path}`);
    }
    assert.equal(result.checks.bots[bot]["/"], 200);
  }

  const homeRequest = requests.find(
    (item) => item.userAgent === "" && item.path === "/",
  );
  assert.ok(homeRequest.init.headers.accept.includes("text/html"));
});

test("status diferente de 200 nas 9 rotas vira erro", async () => {
  const result = await verify({
    "/helpmed": { status: 500, headers: HTML_HEADERS, body: "erro" },
    "/deskawake/en": { status: 301, headers: { location: "/deskawake" }, body: "" },
  });
  assert.ok(
    result.errors.some(
      (error) => error.includes("/helpmed") && error.includes("200"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("/deskawake/en") && error.includes("200"),
    ),
  );
});

test("canonical, lang, JSON-LD e conteúdo ausentes viram erro", async () => {
  const result = await verify({
    "/": (base) => ({
      ...base,
      body: base.body.replace(/<link rel="canonical"[^>]*>/, ""),
    }),
    "/helpmed": (base) => ({
      ...base,
      body: base.body.replace('lang="pt-BR"', 'data-lang="pt-BR"'),
    }),
    "/deskawake": (base) => ({
      ...base,
      body: base.body.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        "",
      ),
    }),
    "/sobre": (base) => ({
      ...base,
      body: base.body.replace(/<main[\s\S]*?<\/main>/, ""),
    }),
  });

  assert.ok(
    result.errors.some(
      (error) => error.includes("/") && error.includes("canonical"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("/helpmed") && error.includes("lang"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("/deskawake") && error.includes("JSON-LD"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("/sobre") && error.includes("conteúdo"),
    ),
  );
});

test("rotas inexistentes precisam de 404 e /404 e /404.html não podem ser indexáveis", async () => {
  const result = await verify({
    "/nao-existe": {
      status: 200,
      headers: HTML_HEADERS,
      body: pageHtml("/"),
    },
    "/deskawake/xx": {
      status: 301,
      headers: { location: "/deskawake" },
      body: "",
    },
    "/servicos/inexistente": {
      status: 200,
      headers: HTML_HEADERS,
      body: pageHtml("/"),
    },
    "/Deskawake": {
      status: 200,
      headers: HTML_HEADERS,
      body: pageHtml("/"),
    },
    "/404": { status: 200, headers: HTML_HEADERS, body: pageHtml("/404") },
    "/404.html": {
      status: 200,
      headers: HTML_HEADERS,
      body: pageHtml("/404.html"),
    },
  });

  for (const path of [
    "/nao-existe",
    "/deskawake/xx",
    "/servicos/inexistente",
    "/Deskawake",
  ]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes(path) && error.includes("404"),
      ),
      path,
    );
  }
  for (const path of ["/404", "/404.html"]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes(path) && error.includes("noindex"),
      ),
      path,
    );
    assert.ok(
      result.errors.some(
        (error) => error.includes(path) && error.includes("canonical"),
      ),
      path,
    );
  }
});

test("/404.html redirecionando para /404 é aceito; para home vira erro", async () => {
  const redirected = await verify({
    "/404.html": {
      status: 308,
      headers: { location: "/404" },
      body: "",
    },
  });
  assert.deepEqual(redirected.errors, []);

  const toHome = await verify({
    "/404.html": {
      status: 308,
      headers: { location: "/" },
      body: "",
    },
  });
  assert.ok(
    toHome.errors.some(
      (error) =>
        error.includes("/404.html") && error.includes("redirecionamento"),
    ),
  );
});

test("headers de segurança ausentes viram erro", async () => {
  const result = await verify({
    "/": (base) => {
      const headers = { ...base.headers };
      delete headers["strict-transport-security"];
      delete headers["x-content-type-options"];
      delete headers["referrer-policy"];
      return { ...base, headers };
    },
  });
  for (const header of [
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "Referrer-Policy",
  ]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes("/") && error.includes(header),
      ),
      header,
    );
  }
});

test("cache de assets, imagens e favicons é validado", async () => {
  const result = await verify({
    "/assets/app.js": {
      status: 200,
      headers: { "content-type": "application/javascript", "cache-control": "public, max-age=14400" },
      body: "console.log(1);",
    },
    "/images/og-maniva.png": {
      status: 200,
      headers: { "content-type": "image/png", "cache-control": "public, max-age=3600" },
      body: "asset",
    },
    "/favicon.svg": {
      status: 200,
      headers: { "content-type": "image/svg+xml" },
      body: "<svg></svg>",
    },
  });
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("/assets/app.js") &&
        error.includes("public, max-age=31536000, immutable"),
    ),
  );
  for (const path of ["/images/og-maniva.png", "/favicon.svg"]) {
    assert.ok(
      result.errors.some(
        (error) => error.includes(path) && error.includes("max-age=604800"),
      ),
      path,
    );
  }
});

test("robots.txt divergente, com Disallow ou Content-Signal vira erro", async () => {
  const result = await verify({
    "/robots.txt": {
      status: 200,
      headers: TEXT_HEADERS,
      body: "User-agent: *\nDisallow: /\nContent-Signal: ai-train=no\n",
    },
  });
  for (const token of ["robots.txt", "política", "Disallow", "Content-Signal"]) {
    assert.ok(
      result.errors.some((error) => error.includes(token)),
      token,
    );
  }
});

test("llms.txt ausente ou sem links vira erro", async () => {
  const result = await verify({
    "/llms.txt": {
      status: 200,
      headers: TEXT_HEADERS,
      body: "# Maniva Software",
    },
  });
  for (const token of [
    "llms.txt",
    "MANIVA SOFTWARE E TECNOLOGIA LTDA",
    "66.739.634/0001-79",
    "contato@manivasoftware.com.br",
    `${SITE}/helpmed`,
    `${SITE}/sobre`,
  ]) {
    assert.ok(
      result.errors.some((error) => error.includes(token)),
      token,
    );
  }

  const noContentType = await verify({
    "/llms.txt": {
      status: 200,
      headers: { "content-type": "application/octet-stream" },
      body: LLMS,
    },
  });
  assert.ok(
    noContentType.errors.some(
      (error) =>
        error.includes("/llms.txt") && error.includes("content-type"),
    ),
  );
});

test("sitemap.xml divergente vira erro", async () => {
  const missing = await verify({
    "/sitemap.xml": {
      status: 200,
      headers: XML_HEADERS,
      body: sitemapXml(ROUTES.filter((route) => route !== "/sobre")),
    },
  });
  assert.ok(
    missing.errors.some(
      (error) => error.includes("sitemap.xml") && error.includes("/sobre"),
    ),
  );

  const noAlternate = await verify({
    "/sitemap.xml": {
      status: 200,
      headers: XML_HEADERS,
      body: sitemapXml(ROUTES, { omitAlternatesFor: "/deskawake" }),
    },
  });
  assert.ok(
    noAlternate.errors.some(
      (error) =>
        error.includes("sitemap.xml") &&
        error.includes("/deskawake") &&
        error.includes("hreflang"),
    ),
  );

  const forbidden = await verify({
    "/sitemap.xml": {
      status: 200,
      headers: XML_HEADERS,
      body: sitemapXml().replace(
        "</url>",
        "<changefreq>monthly</changefreq><priority>1.0</priority></url>",
      ),
    },
  });
  assert.ok(
    forbidden.errors.some(
      (error) =>
        error.includes("sitemap.xml") &&
        (error.includes("changefreq") || error.includes("priority")),
    ),
  );
});

test("HTML com challenge, sem beacon, sem stub ou com gtag imediato vira erro", async () => {
  const result = await verify({
    "/helpmed": (base) => ({
      ...base,
      body: base.body.replace(
        "<head>",
        '<head><script src="/cdn-cgi/challenge-platform/scripts/jsd/main.js"></script>',
      ),
    }),
    "/deskawake": (base) => ({
      ...base,
      body: base.body.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com[^>]*><\/script>/, ""),
    }),
    "/sobre": (base) => ({
      ...base,
      body: base.body.replace(/dataLayer/g, "dataLayerX"),
    }),
    "/": (base) => ({
      ...base,
      body: base.body.replace(
        "<head>",
        '<head><script async src="https://www.googletagmanager.com/gtag/js?id=G-X"></script>',
      ),
    }),
  });

  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("/helpmed") &&
        error.includes("/cdn-cgi/challenge-platform"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("/deskawake") &&
        error.includes("static.cloudflareinsights.com"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) => error.includes("/sobre") && error.includes("dataLayer"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("/") &&
        /gtag\/js/i.test(error),
    ),
  );
});

test("DeskAwake sem hreflang recíproco no HTML vira erro", async () => {
  const result = await verify({
    "/deskawake/en": (base) => ({
      ...base,
      body: base.body.replace(
        /<link rel="alternate"[^>]*>/g,
        "",
      ),
    }),
  });
  for (const hreflang of ["pt-BR", "en", "x-default"]) {
    assert.ok(
      result.errors.some(
        (error) =>
          error.includes("/deskawake/en") &&
          error.includes("hreflang") &&
          error.includes(hreflang),
      ),
      hreflang,
    );
  }
});

test("/helpmed precisa referenciar https://helpmed.app", async () => {
  const result = await verify({
    "/helpmed": (base) => ({
      ...base,
      body: base.body.replace(/https:\/\/helpmed\.app/g, "https://exemplo.app"),
    }),
  });
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("/helpmed") && error.includes("helpmed.app"),
    ),
  );
});

test("smoke de UA falha quando um bot recebe erro, challenge, redirect ou HTML incompleto", async () => {
  const result = await verify({
    "Googlebot|/helpmed": {
      status: 403,
      headers: HTML_HEADERS,
      body: "blocked",
    },
    "OAI-SearchBot|/deskawake": (base) => ({
      ...base,
      headers: { ...base.headers, "cf-mitigated": "challenge" },
    }),
    "GPTBot|/": {
      status: 302,
      headers: { location: "https://challenge.example" },
      body: "",
    },
    "PerplexityBot|/sobre": (base) => ({
      ...base,
      body: base.body.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        "",
      ),
    }),
    "ClaudeBot|/deskawake/en": {
      status: 200,
      headers: HTML_HEADERS,
      body: "<html><head></head><body><h1>Incompleto</h1></body></html>",
    },
  });

  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("Googlebot") &&
        error.includes("/helpmed") &&
        error.includes("200"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("OAI-SearchBot") &&
        error.includes("/deskawake") &&
        error.includes("challenge"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("GPTBot") &&
        error.includes("/") &&
        error.includes("200"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("PerplexityBot") &&
        error.includes("/sobre") &&
        error.includes("JSON-LD"),
    ),
  );
  assert.ok(
    result.errors.some(
      (error) =>
        error.includes("ClaudeBot") &&
        error.includes("/deskawake/en"),
    ),
  );
});
