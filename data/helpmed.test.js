import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { helpmedConfig, siteUrl } from "./helpmed.ts";

const publicFile = (path) =>
  fileURLToPath(new URL(`../public${path}`, import.meta.url));

test("identidade, produto e SEO do HelpMed", () => {
  assert.equal(siteUrl, "https://manivasoftware.com.br");
  assert.equal(helpmedConfig.productUrl, "https://helpmed.app");
  assert.equal(helpmedConfig.seo.ogImage, `${siteUrl}/images/og-helpmed.png`);
  assert.match(helpmedConfig.seo.title, /HelpMed/);
  assert.match(helpmedConfig.seo.description, /PubMed/);
  assert.match(helpmedConfig.seo.description, /SciELO/);
  assert.match(helpmedConfig.seo.schemaDescription, /PubMed/);
  assert.match(helpmedConfig.seo.schemaDescription, /SciELO/);
});

test("SEO do HelpMed dentro dos limites e com ogImageAlt", () => {
  const { seo } = helpmedConfig;
  assert.ok(seo.title.length >= 50 && seo.title.length <= 60, seo.title);
  assert.ok(
    seo.description.length >= 120 && seo.description.length <= 160,
    seo.description,
  );
  assert.ok(seo.ogImageAlt.trim().length > 20);
  assert.match(seo.ogImageAlt, /HelpMed/);
});

test("FAQ do HelpMed: três itens factuais sem placeholder", () => {
  const { faq } = helpmedConfig;
  assert.equal(faq.length, 3);
  for (const item of faq) {
    assert.ok(item.question.trim().length > 0);
    assert.ok(item.answer.trim().length > 0);
  }
  const serialized = JSON.stringify(faq);
  assert.match(serialized, /PubMed|SciELO/);
  assert.match(serialized, /julgamento|diagnóstico|prescrição/);
  for (const item of faq) {
    for (const value of [item.question, item.answer]) {
      for (const placeholder of ["TODO", "Lorem", "[", "Cliente X"]) {
        assert.ok(!value.includes(placeholder), placeholder);
      }
    }
  }
});

test("hero: metadados, CTAs e palco com três marcadores", () => {
  const { hero } = helpmedConfig;
  assert.match(hero.metaLine, /HELPMED/);
  assert.match(hero.metaLine, /PRODUÇÃO/);
  assert.match(hero.metaLine, /HELPMED\.APP/);
  assert.ok(hero.title.length > 20);
  assert.match(hero.title, /HelpMed/);
  assert.match(hero.lead, /HelpMed/);
  assert.match(hero.lead, /PubMed/);
  assert.match(hero.lead, /SciELO/);
  assert.equal(hero.primaryCta, "Acessar helpmed.app");
  assert.equal(hero.secondaryCta, "Construir uma solução assim");
  assert.deepEqual(hero.stageMarkers, [
    "PubMed · SciELO",
    "Diretrizes MS · Grau A",
    "Em produção em helpmed.app",
  ]);
});

test("captura real: AVIF/WebP 400/800 e proporção 800×507", () => {
  const { screenshot } = helpmedConfig.hero;
  assert.match(screenshot.avifSrcset, /screenshot_pubmed-scielo-400\.avif 400w/);
  assert.match(screenshot.avifSrcset, /screenshot_pubmed-scielo-800\.avif 800w/);
  assert.match(screenshot.webpSrcset, /screenshot_pubmed-scielo-400\.webp 400w/);
  assert.match(screenshot.webpSrcset, /screenshot_pubmed-scielo-800\.webp 800w/);
  assert.equal(
    screenshot.fallbackSrc,
    "/images/screenshot_pubmed-scielo-800.webp",
  );
  assert.equal(screenshot.width, 800);
  assert.equal(screenshot.height, 507);
  assert.match(screenshot.alt, /PubMed/);
  assert.match(screenshot.alt, /SciELO/);

  for (const file of [
    "/images/screenshot_pubmed-scielo-400.avif",
    "/images/screenshot_pubmed-scielo-400.webp",
    "/images/screenshot_pubmed-scielo-800.avif",
    "/images/screenshot_pubmed-scielo-800.webp",
  ]) {
    assert.equal(existsSync(publicFile(file)), true, file);
  }
});

test("01 — O produto: três cards com acentos leaf, clay e ink", () => {
  const { product } = helpmedConfig;
  assert.equal(product.label, "01 — O produto");
  assert.equal(product.cards.length, 3);
  assert.deepEqual(
    product.cards.map((card) => card.number),
    ["01", "02", "03"],
  );
  assert.deepEqual(
    product.cards.map((card) => card.accent),
    ["leaf", "clay", "ink"],
  );
  assert.match(product.cards[0].title, /PubMed/);
  assert.match(product.cards[0].title, /SciELO/);
  assert.match(product.cards[1].title, /evidência/);
  assert.match(product.cards[1].title, /fontes/);
  assert.match(product.cards[2].title, /Diretrizes/);
  assert.match(product.cards[2].body, /Ministério da Saúde/);
});

test("02 — Engenharia e mercado: três pilares e CTA comercial", () => {
  const { engineering } = helpmedConfig;
  assert.equal(engineering.label, "02 — Engenharia e mercado");
  assert.equal(engineering.pillars.length, 3);
  assert.equal(engineering.primaryCta, "Tenho um projeto desafiador");
  assert.equal(
    engineering.servicesLinkLabel,
    "Ver os serviços da Maniva Software",
  );
  assert.equal(engineering.servicesHref, "/#servicos");
  for (const pillar of engineering.pillars) {
    assert.ok(pillar.number.length > 0);
    assert.ok(pillar.title.length > 0);
    assert.ok(pillar.body.length > 0);
  }
});

test("03 — Uso e responsabilidade: para quem é e limites explícitos", () => {
  const { responsibility } = helpmedConfig;
  assert.equal(responsibility.label, "03 — Uso e responsabilidade");
  assert.ok(responsibility.forWhomTitle.length > 0);
  assert.ok(responsibility.forWhomList.length >= 3);
  assert.ok(responsibility.limitsTitle.length > 0);
  assert.ok(responsibility.limitsList.length >= 3);
  assert.match(responsibility.directLinkLabel, /helpmed\.app/);
});

test("fatos verificáveis, sem métricas ou depoimentos inventados", () => {
  const serialized = JSON.stringify(helpmedConfig);
  for (const fact of [
    "PubMed",
    "SciELO",
    "diretrizes",
    "helpmed.app",
    "evidência",
  ]) {
    assert.match(serialized, new RegExp(fact, "i"), fact);
  }
  assert.ok(!/\d+%/.test(serialized), "métrica percentual inventada");
  assert.ok(!/depoimento|clientes|usuários ativos/i.test(serialized));
});
