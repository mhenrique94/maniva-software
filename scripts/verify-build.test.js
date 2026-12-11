import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { verifyBuild } from "./verify-build.mjs";

const SITE = "https://manivasoftware.com.br";

const alternates = [
  ["pt-BR", `${SITE}/deskawake`],
  ["en", `${SITE}/deskawake/en`],
  ["x-default", `${SITE}/deskawake`],
];

function alternateLinks() {
  return alternates
    .map(
      ([hreflang, href]) =>
        `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    )
    .join("\n");
}

function deskawakeHtml({ lang, canonical, image }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <link rel="canonical" href="${canonical}" />
${alternateLinks()}
    <meta property="og:image" content="${image}" />
    <script type="application/ld+json">{"@type":"SoftwareApplication"}</script>
  </head>
</html>`;
}

function helpmedHtml({
  lang = "pt-BR",
  canonical = `${SITE}/helpmed`,
  image = `${SITE}/images/og-helpmed.png`,
  schema = "SoftwareApplication",
  name = "HelpMed",
} = {}) {
  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <link rel="canonical" href="${canonical}" />
    <meta property="og:image" content="${image}" />
    <script type="application/ld+json">{"@type":"${schema}","name":"${name}"}</script>
  </head>
</html>`;
}

const ptHtml = deskawakeHtml({
  lang: "pt-BR",
  canonical: `${SITE}/deskawake`,
  image: `${SITE}/images/og-deskawake.png`,
});

const enHtml = deskawakeHtml({
  lang: "en",
  canonical: `${SITE}/deskawake/en`,
  image: `${SITE}/images/og-deskawake-en.png`,
});

function sitemapEntry(loc) {
  return `<url>
    <loc>${loc}</loc>
    ${alternates
      .map(
        ([hreflang, href]) =>
          `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
      )
      .join("\n    ")}
  </url>`;
}

const helpmedSitemapEntry = `<url><loc>${SITE}/helpmed</loc></url>`;

const completeSitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${sitemapEntry(`${SITE}/deskawake`)}
  ${sitemapEntry(`${SITE}/deskawake/en`)}
  ${helpmedSitemapEntry}
</urlset>`;

function makeDist(t, entries) {
  const root = mkdtempSync(join(tmpdir(), "verify-build-"));
  for (const [path, content] of Object.entries(entries)) {
    const file = join(root, path);
    mkdirSync(join(file, ".."), { recursive: true });
    writeFileSync(file, content ?? "<html></html>");
  }
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

function deskawakeDist(t, overrides = {}) {
  return makeDist(t, {
    "index.html": "<html></html>",
    "404.html": "",
    "robots.txt": "User-agent: *",
    "sitemap.xml": completeSitemap,
    "manifest.json": "{}",
    "favicon.ico": "",
    "deskawake.html": ptHtml,
    "deskawake/en.html": enHtml,
    "helpmed.html": helpmedHtml(),
    "images/og-deskawake.png": "png",
    "images/og-deskawake-en.png": "png",
    "images/og-helpmed.png": "png",
    ...overrides,
  });
}

test("build válido passa sem erros", (t) => {
  const dist = deskawakeDist(t, {
    "index.html": '<html><script src="/gtag.js?id=G-TEST"></script></html>',
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.deepEqual(result.errors, []);
});

test("index.html ausente é erro fatal", (t) => {
  const dist = makeDist(t, { "robots.txt": "User-agent: *" });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.some((e) => e.includes("index.html")));
});

test("arquivos estáticos obrigatórios ausentes viram erro", (t) => {
  const dist = makeDist(t, { "index.html": "<html></html>" });
  const result = verifyBuild(dist, "G-TEST");
  for (const file of [
    "404.html",
    "robots.txt",
    "sitemap.xml",
    "manifest.json",
    "favicon.ico",
  ]) {
    assert.ok(
      result.errors.some((e) => e.includes(file)),
      `esperado erro por ${file}`,
    );
  }
});

test("index.html vazio é erro", (t) => {
  const dist = makeDist(t, { "index.html": "  " });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.some((e) => e.includes("index.html")));
});

test("measurement ID ausente no HTML é erro", (t) => {
  const dist = deskawakeDist(t, {
    "index.html": "<html><script src='/gtag.js?id=G-WRONG'></script></html>",
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.some((e) => e.includes("G-TEST")));
});

test("diretório inexistente é erro", () => {
  const result = verifyBuild(
    join(tmpdir(), "verify-build-nao-existe-xyz"),
    "G-TEST",
  );
  assert.ok(result.errors.length > 0);
});

test("páginas e imagens do DeskAwake ausentes viram erro", (t) => {
  const dist = makeDist(t, {
    "index.html": "<html></html>",
    "404.html": "",
    "robots.txt": "",
    "sitemap.xml": completeSitemap,
    "manifest.json": "{}",
    "favicon.ico": "",
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const file of [
    "deskawake.html",
    "deskawake/en.html",
    "images/og-deskawake.png",
    "images/og-deskawake-en.png",
  ]) {
    assert.ok(
      result.errors.some((e) => e.includes(file)),
      `esperado erro por ${file}`,
    );
  }
});

test("metadados obrigatórios das páginas do DeskAwake", (t) => {
  const dist = deskawakeDist(t, {
    "deskawake.html": "<html></html>",
    "deskawake/en.html": "<html></html>",
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const expected of [
    'lang="pt-BR"',
    'lang="en"',
    "canonical",
    'hreflang="pt-BR"',
    'hreflang="en"',
    'hreflang="x-default"',
    "og:image dedicado",
    "SoftwareApplication",
  ]) {
    assert.ok(
      result.errors.some((e) => e.includes(expected)),
      `esperado erro por ${expected}`,
    );
  }
});

test("canonical e og:image não podem ser trocados entre as rotas", (t) => {
  const swappedPt = deskawakeHtml({
    lang: "en",
    canonical: `${SITE}/deskawake/en`,
    image: `${SITE}/images/og-deskawake-en.png`,
  });
  const swappedEn = deskawakeHtml({
    lang: "pt-BR",
    canonical: `${SITE}/deskawake`,
    image: `${SITE}/images/og-deskawake.png`,
  });
  const dist = deskawakeDist(t, {
    "deskawake.html": swappedPt,
    "deskawake/en.html": swappedEn,
  });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (e) =>
        e.includes("deskawake.html") && e.includes("canonical esperado"),
    ),
  );
  assert.ok(
    result.errors.some(
      (e) =>
        e.includes("deskawake/en.html") &&
        e.includes("canonical esperado"),
    ),
  );
  assert.ok(
    result.errors.some(
      (e) =>
        e.includes("deskawake.html") && e.includes("og:image dedicado"),
    ),
  );
});

test("sitemap precisa listar cada rota, não só a substring", (t) => {
  const sitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${sitemapEntry(`${SITE}/deskawake/en`)}
  </urlset>`;
  const dist = deskawakeDist(t, { "sitemap.xml": sitemap });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.includes("sitemap.xml sem a rota /deskawake"));
  assert.ok(!result.errors.includes("sitemap.xml sem a rota /deskawake/en"));
});

test("alternates do sitemap são exigidos em cada entrada", (t) => {
  const sitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
    <url><loc>${SITE}/deskawake</loc></url>
    ${sitemapEntry(`${SITE}/deskawake/en`)}
  </urlset>`;
  const dist = deskawakeDist(t, { "sitemap.xml": sitemap });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.includes(
      'sitemap.xml (/deskawake) sem alternate hreflang="pt-BR"',
    ),
  );
  assert.ok(
    !result.errors.some((e) => e.includes("(/deskawake/en) sem alternate")),
  );
});

test("página e imagem do HelpMed ausentes viram erro", (t) => {
  const dist = makeDist(t, {
    "index.html": "<html></html>",
    "404.html": "",
    "robots.txt": "",
    "sitemap.xml": completeSitemap,
    "manifest.json": "{}",
    "favicon.ico": "",
  });
  const result = verifyBuild(dist, "G-TEST");
  for (const file of ["helpmed.html", "images/og-helpmed.png"]) {
    assert.ok(
      result.errors.some((e) => e.includes(file)),
      `esperado erro por ${file}`,
    );
  }
});

test("metadados obrigatórios de /helpmed", (t) => {
  const dist = deskawakeDist(t, { "helpmed.html": "<html></html>" });
  const result = verifyBuild(dist, "G-TEST");
  for (const expected of [
    'lang="pt-BR"',
    "canonical",
    "og:image dedicado",
    "SoftwareApplication",
  ]) {
    assert.ok(
      result.errors.some((e) => e.includes(expected)),
      `esperado erro por ${expected}`,
    );
  }
});

test("helpmed.html não aceita canonical ou og:image de outra rota", (t) => {
  const swapped = helpmedHtml({
    canonical: `${SITE}/deskawake`,
    image: `${SITE}/images/og-deskawake.png`,
  });
  const dist = deskawakeDist(t, { "helpmed.html": swapped });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (e) => e.includes("helpmed.html") && e.includes("canonical esperado"),
    ),
  );
  assert.ok(
    result.errors.some(
      (e) => e.includes("helpmed.html") && e.includes("og:image dedicado"),
    ),
  );
});

test("helpmed.html exige o JSON-LD do HelpMed", (t) => {
  const wrong = helpmedHtml({ schema: "Organization", name: "Outra" });
  const dist = deskawakeDist(t, { "helpmed.html": wrong });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(
    result.errors.some(
      (e) => e.includes("helpmed.html") && e.includes("JSON-LD"),
    ),
  );
});

test("sitemap precisa listar /helpmed", (t) => {
  const sitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
    ${sitemapEntry(`${SITE}/deskawake`)}
    ${sitemapEntry(`${SITE}/deskawake/en`)}
  </urlset>`;
  const dist = deskawakeDist(t, { "sitemap.xml": sitemap });
  const result = verifyBuild(dist, "G-TEST");
  assert.ok(result.errors.includes("sitemap.xml sem a rota /helpmed"));
});
