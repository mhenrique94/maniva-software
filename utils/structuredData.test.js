import assert from "node:assert/strict";
import test from "node:test";
import { deskawakeConfig } from "../data/deskawake.ts";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import { helpmedConfig } from "../data/helpmed.ts";
import { linkedinUrl, siteUrl } from "../data/site.ts";
import { getIndexableRoutes, resolvePageMeta } from "./pageSeo.ts";
import { getStructuredDataGraph } from "./structuredData.ts";

const ORGANIZATION_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;
const HELPMED_ID = `${siteUrl}/helpmed#software`;
const DESKAWAKE_ID = `${siteUrl}/deskawake#software`;

function graphOf(pathname) {
  const data = getStructuredDataGraph(pathname);
  assert.equal(data["@context"], "https://schema.org");
  assert.ok(Array.isArray(data["@graph"]));
  return data["@graph"];
}

function nodeByType(graph, type) {
  return graph.find((node) => node["@type"] === type);
}

function collectKeysAndValues(value, out = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectKeysAndValues(item, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      out.push(key);
      collectKeysAndValues(item, out);
    }
    return out;
  }
  if (typeof value === "string") out.push(value);
  return out;
}

test("Organization com logo, legalName, taxId e sameAs", () => {
  const graph = graphOf("/");
  const org = nodeByType(graph, "Organization");
  assert.equal(org["@id"], ORGANIZATION_ID);
  assert.equal(org.name, "Maniva Software");
  assert.equal(org.legalName, "MANIVA SOFTWARE E TECNOLOGIA LTDA");
  assert.equal(org.taxId, "66.739.634/0001-79");
  assert.equal(org.url, `${siteUrl}/`);
  assert.equal(org.areaServed, "BR");
  assert.ok(org.description.length > 40);
  assert.deepEqual(org.logo, {
    "@type": "ImageObject",
    url: `${siteUrl}/images/icons/icon-512x512.png`,
  });
  assert.deepEqual(org.sameAs, [linkedinUrl]);
});

test("WebSite referencia Organization pelo @id", () => {
  const graph = graphOf("/");
  const site = nodeByType(graph, "WebSite");
  assert.equal(site["@id"], WEBSITE_ID);
  assert.equal(site.name, "Maniva Software");
  assert.equal(site.url, `${siteUrl}/`);
  assert.equal(site.inLanguage, "pt-BR");
  assert.deepEqual(site.publisher, { "@id": ORGANIZATION_ID });
});

test("WebPage/AboutPage nas 9 rotas com @id estável", () => {
  for (const route of getIndexableRoutes()) {
    const graph = graphOf(route);
    const meta = resolvePageMeta(route);
    const type = route === "/sobre" ? "AboutPage" : "WebPage";
    const page = nodeByType(graph, type);
    assert.ok(page, `${route}: ${type}`);
    assert.equal(page["@id"], `${meta.canonicalUrl}#webpage`, route);
    assert.equal(page.url, meta.canonicalUrl, route);
    assert.equal(page.name, meta.title, route);
    assert.equal(page.inLanguage, meta.lang, route);
    assert.deepEqual(page.isPartOf, { "@id": WEBSITE_ID }, route);

    const ids = graph.map((node) => node["@id"]);
    assert.equal(new Set(ids).size, ids.length, `${route}: @id duplicado`);
    assert.ok(ids.includes(ORGANIZATION_ID), route);
    assert.ok(ids.includes(WEBSITE_ID), route);
  }
});

test("HelpMed SoftwareApplication em /helpmed com campos factuais", () => {
  const graph = graphOf("/helpmed");
  const help = nodeByType(graph, "SoftwareApplication");
  assert.ok(help);
  assert.equal(help["@id"], HELPMED_ID);
  assert.equal(help.name, "HelpMed");
  assert.equal(help.applicationCategory, "ResearchApplication");
  assert.equal(help.operatingSystem, "Web");
  assert.equal(help.description, helpmedConfig.seo.schemaDescription);
  assert.equal(help.url, helpmedConfig.productUrl);
  assert.equal(help.mainEntityOfPage, `${siteUrl}/helpmed`);
  assert.equal(help.inLanguage, "pt-BR");
  assert.deepEqual(help.author, { "@id": ORGANIZATION_ID });
  assert.deepEqual(help.publisher, { "@id": ORGANIZATION_ID });
  assert.equal(
    help.screenshot,
    `${siteUrl}${helpmedConfig.hero.screenshot.fallbackSrc}`,
  );
  assert.deepEqual(
    help.featureList,
    helpmedConfig.product.cards.map((card) => card.title),
  );

  const page = nodeByType(graph, "WebPage");
  assert.deepEqual(page.about, { "@id": HELPMED_ID });
});

test("DeskAwake SoftwareApplication por locale com oferta gratuita", () => {
  for (const [route, locale] of [
    ["/deskawake", "pt-BR"],
    ["/deskawake/en", "en"],
  ]) {
    const graph = graphOf(route);
    const app = nodeByType(graph, "SoftwareApplication");
    assert.ok(app, route);
    assert.equal(app["@id"], DESKAWAKE_ID, route);
    assert.equal(app.name, "DeskAwake");
    assert.equal(app.applicationCategory, "UtilitiesApplication");
    assert.equal(app.operatingSystem, "Linux");
    assert.equal(app.softwareVersion, deskawakeConfig.release.version);
    assert.equal(app.license, "https://opensource.org/license/mit");
    assert.equal(app.description, deskawakeMessages[locale].seo.schemaDescription);
    assert.deepEqual(app.author, { "@id": ORGANIZATION_ID });
    assert.deepEqual(app.publisher, { "@id": ORGANIZATION_ID });
    assert.equal(app.downloadUrl, deskawakeConfig.release.debDownloadUrl);
    assert.equal(app.codeRepository, deskawakeConfig.release.repoUrl);
    assert.deepEqual(app.offers, {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    });
    assert.equal(app.inLanguage, locale);
    assert.equal(app.url, resolvePageMeta(route).canonicalUrl);

    const page = nodeByType(graph, "WebPage");
    assert.deepEqual(page.about, { "@id": DESKAWAKE_ID });
  }
});

test("/cases/helpmed aponta para o HelpMed e não inclui outro produto", () => {
  const graph = graphOf("/cases/helpmed");
  const page = nodeByType(graph, "WebPage");
  assert.deepEqual(page.about, { "@id": HELPMED_ID });
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["Organization", "WebSite", "WebPage"],
  );
});

test("página de erro recebe apenas Organization e WebSite", () => {
  for (const pathname of ["/404", "/404.html", "/nao-existe"]) {
    const graph = graphOf(pathname);
    assert.deepEqual(
      graph.map((node) => node["@type"]),
      ["Organization", "WebSite"],
      pathname,
    );
  }
});

test("sem aggregateRating, review ou FAQPage em nenhuma rota", () => {
  const paths = [...getIndexableRoutes(), "/404", "/nao-existe"];
  for (const pathname of paths) {
    const tokens = collectKeysAndValues(getStructuredDataGraph(pathname));
    for (const forbidden of ["aggregateRating", "review", "FAQPage"]) {
      assert.ok(!tokens.includes(forbidden), `${pathname}: ${forbidden}`);
    }
  }
});
