import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { contentPages } from "../data/contentPages.ts";
import { helpmedConfig } from "../data/helpmed.ts";
import { homeSeo, siteUrl } from "../data/site.ts";
import {
  getErrorPageMeta,
  getIndexableRoutes,
  getSitemapSourcePaths,
  resolvePageMeta,
} from "./pageSeo.ts";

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

test("getIndexableRoutes lista exatamente as 9 rotas canônicas", () => {
  assert.deepEqual([...getIndexableRoutes()], ROUTES);
});

test("metadados completos das 9 rotas indexáveis", () => {
  const metas = ROUTES.map((route) => resolvePageMeta(route));

  for (const [index, route] of ROUTES.entries()) {
    const meta = metas[index];
    assert.equal(meta.path, route);
    assert.ok(["pt-BR", "en"].includes(meta.lang), route);
    assert.ok(meta.title.length >= 50 && meta.title.length <= 60, route);
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      route,
    );
    assert.equal(
      meta.canonicalUrl,
      route === "/" ? `${siteUrl}/` : `${siteUrl}${route}`,
      route,
    );
    assert.match(meta.image, /^https:\/\/manivasoftware\.com\.br\/images\/og-.+\.png$/, route);
    assert.ok(meta.imageAlt.trim().length > 20, route);
    assert.ok(["pt_BR", "en_US"].includes(meta.ogLocale), route);
    assert.equal(meta.indexable, true, route);
    assert.equal(meta.robots, undefined, route);
    assert.ok(Array.isArray(meta.alternates), route);
  }

  for (const field of ["title", "description", "canonicalUrl", "image", "imageAlt"]) {
    const values = metas.map((meta) => meta[field]);
    assert.equal(new Set(values).size, metas.length, `${field} repetido`);
  }
});

test("metas derivam das fontes de dados", () => {
  const home = resolvePageMeta("/");
  assert.equal(home.title, homeSeo.title);
  assert.equal(home.description, homeSeo.description);
  assert.equal(home.image, homeSeo.image);
  assert.equal(home.imageAlt, homeSeo.imageAlt);
  assert.equal(home.ogLocale, "pt_BR");

  const helpmed = resolvePageMeta("/helpmed");
  assert.equal(helpmed.title, helpmedConfig.seo.title);
  assert.equal(helpmed.description, helpmedConfig.seo.description);
  assert.equal(helpmed.image, helpmedConfig.seo.ogImage);
  assert.equal(helpmed.imageAlt, helpmedConfig.seo.ogImageAlt);

  for (const page of contentPages) {
    const meta = resolvePageMeta(page.path);
    assert.equal(meta.title, page.title);
    assert.equal(meta.description, page.description);
    assert.equal(meta.image, page.image);
    assert.equal(meta.imageAlt, page.imageAlt);
    assert.equal(meta.lang, "pt-BR");
    assert.equal(meta.ogLocale, "pt_BR");
  }
});

test("resolvePageMeta ignora query, hash, barra final e aceita undefined como home", () => {
  assert.equal(resolvePageMeta("/helpmed/?utm=1#top").path, "/helpmed");
  assert.equal(resolvePageMeta(undefined).path, "/");
  assert.equal(resolvePageMeta("/sobre/").path, "/sobre");
});

test("DeskAwake: canonical auto-referente e hreflang recíproco", () => {
  const pt = resolvePageMeta("/deskawake");
  const en = resolvePageMeta("/deskawake/en");

  assert.equal(pt.lang, "pt-BR");
  assert.equal(pt.ogLocale, "pt_BR");
  assert.equal(pt.ogLocaleAlternate, "en_US");
  assert.equal(en.lang, "en");
  assert.equal(en.ogLocale, "en_US");
  assert.equal(en.ogLocaleAlternate, "pt_BR");

  const expectedAlternates = [
    { hreflang: "pt-BR", href: `${siteUrl}/deskawake` },
    { hreflang: "en", href: `${siteUrl}/deskawake/en` },
    { hreflang: "x-default", href: `${siteUrl}/deskawake` },
  ];
  assert.deepEqual(pt.alternates, expectedAlternates);
  assert.deepEqual(en.alternates, expectedAlternates);
  assert.equal(
    pt.alternates.find((alt) => alt.hreflang === "pt-BR").href,
    pt.canonicalUrl,
  );
  assert.equal(
    en.alternates.find((alt) => alt.hreflang === "en").href,
    en.canonicalUrl,
  );
});

test("página de erro: noindex, sem canonical e metadados próprios", () => {
  const error = getErrorPageMeta();
  const from404 = resolvePageMeta("/404");
  const fromUnknown = resolvePageMeta("/nao-existe");

  for (const meta of [error, from404, fromUnknown]) {
    assert.equal(meta.canonicalUrl, null);
    assert.equal(meta.indexable, false);
    assert.equal(meta.robots, "noindex, follow");
    assert.equal(meta.lang, "pt-BR");
    assert.equal(meta.ogLocale, "pt_BR");
    assert.deepEqual(meta.alternates, []);
    assert.equal(meta.preloadImage, undefined);
    assert.ok(meta.title.trim().length > 0);
    assert.ok(meta.description.trim().length > 0);
  }

  const indexable = ROUTES.map((route) => resolvePageMeta(route));
  assert.ok(!indexable.some((meta) => meta.title === error.title));
  assert.ok(!indexable.some((meta) => meta.description === error.description));
  assert.equal(from404.path, "/404");
  assert.equal(resolvePageMeta("/404.html").robots, "noindex, follow");
});

test("preloadImage existe apenas em /helpmed", () => {
  for (const route of ROUTES) {
    const meta = resolvePageMeta(route);
    if (route === "/helpmed") {
      assert.ok(meta.preloadImage);
      assert.ok(meta.preloadImage.href.length > 0);
      assert.ok(meta.preloadImage.imagesrcset.length > 0);
      assert.ok(meta.preloadImage.imagesizes.length > 0);
      assert.ok(meta.preloadImage.type.length > 0);
      assert.equal(meta.preloadImage.imagesizes, helpmedConfig.hero.screenshot.sizes);
    } else {
      assert.equal(meta.preloadImage, undefined, route);
    }
  }
});

test("getSitemapSourcePaths cobre as 9 rotas com arquivos existentes", () => {
  const sourcePaths = getSitemapSourcePaths();
  assert.deepEqual(Object.keys(sourcePaths).sort(), [...ROUTES].sort());
  for (const route of ROUTES) {
    assert.ok(sourcePaths[route].length > 0, route);
    for (const file of sourcePaths[route]) {
      const absolute = fileURLToPath(new URL(`../${file}`, import.meta.url));
      assert.ok(existsSync(absolute), `${route}: ${file} não existe`);
    }
  }
});
