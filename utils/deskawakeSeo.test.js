import assert from "node:assert/strict";
import test from "node:test";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import {
  getDeskAwakePageMeta,
  getDeskAwakeSeo,
  isDeskAwakePath,
  resolveDeskAwakeLocale,
} from "./deskawakeSeo.ts";

const site = "https://manivasoftware.com.br";

test("resolveDeskAwakeLocale decide pela rota", () => {
  assert.equal(resolveDeskAwakeLocale("/deskawake"), "pt-BR");
  assert.equal(resolveDeskAwakeLocale("/deskawake/"), "pt-BR");
  assert.equal(resolveDeskAwakeLocale("/deskawake/en"), "en");
  assert.equal(resolveDeskAwakeLocale("/deskawake/en/"), "en");
  assert.equal(resolveDeskAwakeLocale("/"), "pt-BR");
  assert.equal(resolveDeskAwakeLocale(undefined), "pt-BR");
});

test("SEO pt-BR tem canonical, hreflang e OG dedicado", () => {
  const seo = getDeskAwakeSeo("pt-BR");
  assert.equal(seo.locale, "pt-BR");
  assert.equal(seo.htmlLang, "pt-BR");
  assert.equal(seo.canonicalUrl, `${site}/deskawake`);
  assert.equal(seo.ogImage, `${site}/images/og-deskawake.png`);
  assert.equal(seo.ogImageAlt, deskawakeMessages["pt-BR"].seo.ogImageAlt);
  assert.ok(seo.ogImageAlt.trim().length > 0);
  assert.equal(seo.ogLocale, "pt_BR");
  assert.equal(seo.ogLocaleAlternate, "en_US");
  assert.deepEqual(seo.alternates, [
    { hreflang: "pt-BR", href: `${site}/deskawake` },
    { hreflang: "en", href: `${site}/deskawake/en` },
    { hreflang: "x-default", href: `${site}/deskawake` },
  ]);
  assert.equal(seo.title, deskawakeMessages["pt-BR"].seo.title);
  assert.equal(seo.description, deskawakeMessages["pt-BR"].seo.description);
});

test("SEO en tem canonical, hreflang e OG dedicado", () => {
  const seo = getDeskAwakeSeo("en");
  assert.equal(seo.locale, "en");
  assert.equal(seo.htmlLang, "en");
  assert.equal(seo.canonicalUrl, `${site}/deskawake/en`);
  assert.equal(seo.ogImage, `${site}/images/og-deskawake-en.png`);
  assert.equal(seo.ogImageAlt, deskawakeMessages.en.seo.ogImageAlt);
  assert.notEqual(seo.ogImageAlt, getDeskAwakeSeo("pt-BR").ogImageAlt);
  assert.equal(seo.ogLocale, "en_US");
  assert.equal(seo.ogLocaleAlternate, "pt_BR");
  assert.deepEqual(seo.alternates, [
    { hreflang: "pt-BR", href: `${site}/deskawake` },
    { hreflang: "en", href: `${site}/deskawake/en` },
    { hreflang: "x-default", href: `${site}/deskawake` },
  ]);
  assert.equal(seo.title, deskawakeMessages.en.seo.title);
  assert.equal(seo.description, deskawakeMessages.en.seo.description);
});

test("isDeskAwakePath reconhece apenas as duas rotas do produto", () => {
  assert.equal(isDeskAwakePath("/deskawake"), true);
  assert.equal(isDeskAwakePath("/deskawake/"), true);
  assert.equal(isDeskAwakePath("/deskawake?utm=1"), true);
  assert.equal(isDeskAwakePath("/deskawake/en"), true);
  assert.equal(isDeskAwakePath("/deskawake/en/"), true);
  assert.equal(isDeskAwakePath("/deskawake/en#top"), true);
  assert.equal(isDeskAwakePath("/"), false);
  assert.equal(isDeskAwakePath(undefined), false);
  assert.equal(isDeskAwakePath("/404.html"), false);
  assert.equal(isDeskAwakePath("/deskawake/en/extra"), false);
  assert.equal(isDeskAwakePath("/deskawake2"), false);
});

test("getDeskAwakePageMeta alimenta o config do Vike por locale", () => {
  const pt = getDeskAwakePageMeta("pt-BR");
  assert.deepEqual(pt, {
    lang: "pt-BR",
    title: deskawakeMessages["pt-BR"].seo.title,
    description: deskawakeMessages["pt-BR"].seo.description,
    image: `${site}/images/og-deskawake.png`,
  });

  const en = getDeskAwakePageMeta("en");
  assert.equal(en.lang, "en");
  assert.equal(en.title, deskawakeMessages.en.seo.title);
  assert.equal(en.image, `${site}/images/og-deskawake-en.png`);
  assert.notEqual(en.title, pt.title);
});
