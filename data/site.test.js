import assert from "node:assert/strict";
import test from "node:test";
import {
  contactEmail,
  defaultOgImageAlt,
  homeSeo,
  legalName,
  linkedinUrl,
  siteName,
  siteUrl,
  taxId,
  whatsappDisplay,
} from "./site.ts";

test("identidade legal, contato e URL canônica", () => {
  assert.equal(siteUrl, "https://manivasoftware.com.br");
  assert.equal(siteName, "Maniva Software");
  assert.equal(legalName, "MANIVA SOFTWARE E TECNOLOGIA LTDA");
  assert.equal(taxId, "66.739.634/0001-79");
  assert.equal(contactEmail, "contato@manivasoftware.com.br");
  assert.equal(whatsappDisplay, "+55 15 93618-2755");
  assert.equal(
    linkedinUrl,
    "https://www.linkedin.com/company/maniva-software",
  );
});

test("homeSeo: limites, imagem dedicada, alt e locale", () => {
  assert.ok(homeSeo.title.length >= 50 && homeSeo.title.length <= 60);
  assert.ok(
    homeSeo.description.length >= 120 && homeSeo.description.length <= 160,
  );
  assert.equal(homeSeo.image, `${siteUrl}/images/og-maniva.png`);
  assert.ok(homeSeo.imageAlt.trim().length > 20);
  assert.equal(homeSeo.lang, "pt-BR");
  assert.equal(homeSeo.ogLocale, "pt_BR");
  assert.ok(defaultOgImageAlt.trim().length > 20);
});
