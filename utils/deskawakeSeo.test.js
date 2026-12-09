import test from "node:test";
import assert from "node:assert/strict";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import { getDeskAwakeSeo, resolveDeskAwakeLocale } from "./deskawakeSeo.ts";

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
