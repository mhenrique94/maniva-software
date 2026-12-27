import test from "node:test";
import assert from "node:assert/strict";
import {
  getDeskAwakeSchema,
  getHelpMedSchema,
  getOrganizationSchema,
  getWebSiteSchema,
} from "./structuredData.ts";

test("Organization", () => {
  const org = getOrganizationSchema();
  assert.equal(org["@type"], "Organization");
  assert.equal(org.name, "Maniva Software");
  assert.equal(org.legalName, "MANIVA SOFTWARE E TECNOLOGIA LTDA");
  assert.equal(org.taxId, "66.739.634/0001-79");
  assert.equal(org.areaServed, "BR");
  assert.equal(org.url, "https://manivasoftware.com.br");
  assert.ok(org.description.length > 40);
  assert.ok(org.sameAs.includes("https://www.linkedin.com/company/maniva-software"));
});

test("HelpMed", () => {
  const help = getHelpMedSchema();
  assert.equal(help["@type"], "SoftwareApplication");
  assert.equal(help.name, "HelpMed");
  assert.equal(help.author.name, "Maniva Software");
  assert.equal(help.publisher.name, "Maniva Software");
  assert.equal(help.url, "https://helpmed.app");
  assert.equal(help.inLanguage, "pt-BR");
  assert.equal(
    help.mainEntityOfPage,
    "https://manivasoftware.com.br/helpmed",
  );
  assert.match(help.description, /PubMed/);
  assert.match(help.description, /SciELO/);
});

test("WebSite", () => {
  const site = getWebSiteSchema();
  assert.equal(site["@type"], "WebSite");
  assert.equal(site.name, "Maniva Software");
  assert.equal(site.url, "https://manivasoftware.com.br");
  assert.equal(site.inLanguage, "pt-BR");
});

test("DeskAwake pt-BR", () => {
  const app = getDeskAwakeSchema("pt-BR");
  assert.equal(app["@type"], "SoftwareApplication");
  assert.equal(app.name, "DeskAwake");
  assert.equal(app.applicationCategory, "UtilitiesApplication");
  assert.equal(app.operatingSystem, "Linux");
  assert.equal(app.softwareVersion, "0.3.0");
  assert.equal(app.license, "https://opensource.org/license/mit");
  assert.equal(app.author.name, "Maniva Software");
  assert.equal(app.publisher.name, "Maniva Software");
  assert.equal(app.url, "https://manivasoftware.com.br/deskawake");
  assert.equal(app.inLanguage, "pt-BR");
  assert.ok(app.description.length > 40);
});

test("DeskAwake en", () => {
  const app = getDeskAwakeSchema("en");
  assert.equal(app.url, "https://manivasoftware.com.br/deskawake/en");
  assert.equal(app.inLanguage, "en");
  const pt = getDeskAwakeSchema("pt-BR");
  assert.notEqual(app.description, pt.description);
});
