import assert from "node:assert/strict";
import test from "node:test";
import { buildSitemap, sitemapLastmod } from "./generate-sitemap.mjs";

const SITE = "https://manivasoftware.com.br";

const alternates = [
  { hreflang: "pt-BR", href: `${SITE}/deskawake` },
  { hreflang: "en", href: `${SITE}/deskawake/en` },
  { hreflang: "x-default", href: `${SITE}/deskawake` },
];

test("buildSitemap gera XML válido com exatamente as rotas passadas", () => {
  const xml = buildSitemap({
    routes: ["/", "/helpmed", "/deskawake", "/deskawake/en"],
    alternatesByRoute: {
      "/deskawake": alternates,
      "/deskawake/en": alternates,
    },
    lastmodByRoute: {
      "/": "2026-12-27",
      "/helpmed": "2026-12-11",
      "/deskawake": "2026-12-08",
      "/deskawake/en": null,
    },
  });

  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  assert.match(xml, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.equal((xml.match(/<url>/g) ?? []).length, 4);
  assert.ok(xml.includes(`<loc>${SITE}/</loc>`));
  assert.ok(xml.includes(`<loc>${SITE}/helpmed</loc>`));
  assert.ok(xml.includes(`<loc>${SITE}/deskawake</loc>`));
  assert.ok(xml.includes(`<loc>${SITE}/deskawake/en</loc>`));

  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
    (match) => match[1],
  );
  const deskawake = entries.find((entry) =>
    entry.includes(`<loc>${SITE}/deskawake</loc>`),
  );
  for (const alternate of alternates) {
    assert.ok(
      deskawake.includes(
        `<xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${alternate.href}" />`,
      ),
      alternate.hreflang,
    );
  }

  const helpmed = entries.find((entry) =>
    entry.includes(`<loc>${SITE}/helpmed</loc>`),
  );
  assert.ok(helpmed.includes("<lastmod>2026-12-11</lastmod>"));

  const home = entries.find((entry) => entry.includes(`<loc>${SITE}/</loc>`));
  assert.ok(home.includes("<lastmod>2026-12-27</lastmod>"));

  const en = entries.find((entry) =>
    entry.includes(`<loc>${SITE}/deskawake/en</loc>`),
  );
  assert.ok(!en.includes("<lastmod>"));

  assert.doesNotMatch(xml, /changefreq|priority/);
});

test("buildSitemap escapa caracteres XML", () => {
  const xml = buildSitemap({
    routes: ["/a&b<c>"],
    alternatesByRoute: {},
    lastmodByRoute: { "/a&b<c>": null },
  });
  assert.ok(xml.includes(`<loc>${SITE}/a&amp;b&lt;c&gt;</loc>`));
});

test("buildSitemap aceita entradas sem alternates ou lastmod", () => {
  const xml = buildSitemap({
    routes: ["/sobre"],
    alternatesByRoute: {},
    lastmodByRoute: {},
  });
  assert.equal((xml.match(/<url>/g) ?? []).length, 1);
  assert.ok(xml.includes(`<loc>${SITE}/sobre</loc>`));
  assert.ok(!xml.includes("<xhtml:link"));
  assert.ok(!xml.includes("<lastmod>"));
});

test("sitemapLastmod devolve YYYY-MM-DD do git log", () => {
  let received;
  const date = sitemapLastmod({
    route: "/helpmed",
    sourcePaths: ["data/helpmed.ts"],
    cwd: "/repo",
    execGit(command, args, options) {
      received = { command, args, options };
      return "2026-12-11\n";
    },
  });

  assert.equal(date, "2026-12-11");
  assert.equal(received.command, "git");
  assert.deepEqual(received.args, [
    "log",
    "-1",
    "--format=%cs",
    "--",
    "data/helpmed.ts",
  ]);
  assert.equal(received.options.cwd, "/repo");
  assert.equal(received.options.encoding, "utf8");
});

test("sitemapLastmod omite quando git falha, sem commit ou data inválida", () => {
  const failing = sitemapLastmod({
    route: "/",
    sourcePaths: ["index.html"],
    cwd: "/repo",
    execGit() {
      throw new Error("sem histórico");
    },
  });
  assert.equal(failing, null);

  for (const output of ["", "   \n", "not-a-date", "2026-13-99"]) {
    const result = sitemapLastmod({
      route: "/",
      sourcePaths: ["index.html"],
      cwd: "/repo",
      execGit: () => output,
    });
    assert.equal(result, null, JSON.stringify(output));
  }

  const noSources = sitemapLastmod({
    route: "/",
    sourcePaths: [],
    cwd: "/repo",
    execGit() {
      throw new Error("não deve chamar git sem paths");
    },
  });
  assert.equal(noSources, null);
});
