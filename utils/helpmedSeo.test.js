import test from "node:test";
import assert from "node:assert/strict";
import { helpmedConfig, siteUrl } from "../data/helpmed.ts";
import {
  getHelpMedPageMeta,
  getHelpMedSeo,
  helpmedPath,
  isHelpMedPath,
} from "./helpmedSeo.ts";

test("rota canônica e reconhecimento do path", () => {
  assert.equal(helpmedPath, "/helpmed");
  assert.equal(isHelpMedPath("/helpmed"), true);
  assert.equal(isHelpMedPath("/helpmed/"), true);
  assert.equal(isHelpMedPath("/helpmed?utm=1"), true);
  assert.equal(isHelpMedPath("/"), false);
  assert.equal(isHelpMedPath(undefined), false);
});

test("SEO pt-BR única: canonical, OG dedicado e locale", () => {
  const seo = getHelpMedSeo();
  assert.equal(seo.htmlLang, "pt-BR");
  assert.equal(seo.canonicalUrl, `${siteUrl}/helpmed`);
  assert.equal(seo.ogImage, `${siteUrl}/images/og-helpmed.png`);
  assert.equal(seo.ogImage, helpmedConfig.seo.ogImage);
  assert.equal(seo.ogImageAlt, helpmedConfig.seo.ogImageAlt);
  assert.ok(seo.ogImageAlt.trim().length > 0);
  assert.equal(seo.ogLocale, "pt_BR");
  assert.equal(seo.title, helpmedConfig.seo.title);
  assert.equal(seo.description, helpmedConfig.seo.description);
});

test("getHelpMedPageMeta alimenta o config do Vike", () => {
  assert.deepEqual(getHelpMedPageMeta(), {
    lang: "pt-BR",
    title: helpmedConfig.seo.title,
    description: helpmedConfig.seo.description,
    image: `${siteUrl}/images/og-helpmed.png`,
  });
});
