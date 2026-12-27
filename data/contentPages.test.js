import assert from "node:assert/strict";
import test from "node:test";
import { ctaMessages } from "../utils/ctaActions.js";
import { contentPages, findContentPage } from "./contentPages.ts";

const EXPECTED_PATHS = [
  "/servicos/criacao-de-sites",
  "/servicos/sistemas-sob-medida",
  "/servicos/ia-e-projetos-complexos",
  "/sobre",
  "/cases/helpmed",
];

const VALID_RELATED = new Set([
  ...EXPECTED_PATHS,
  "/helpmed",
  "/deskawake",
  "/deskawake/en",
  "/",
]);

function collectStrings(value, out = []) {
  if (typeof value === "string") {
    out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const item of Object.values(value)) collectStrings(item, out);
  }
  return out;
}

test("exatamente as 5 páginas novas com paths canônicos", () => {
  assert.deepEqual(
    contentPages.map((page) => page.path),
    EXPECTED_PATHS,
  );
  for (const page of contentPages) {
    assert.match(page.slug, /^[a-z0-9/-]+$/);
    assert.equal(page.path, `/${page.slug}`);
    assert.ok(["service", "about", "case"].includes(page.kind));
  }
  assert.equal(
    contentPages.find((page) => page.path === "/sobre").kind,
    "about",
  );
  assert.equal(
    contentPages.find((page) => page.path === "/cases/helpmed").kind,
    "case",
  );
});

test("titles e descriptions únicos dentro dos limites", () => {
  const titles = contentPages.map((page) => page.title);
  const descriptions = contentPages.map((page) => page.description);
  assert.equal(new Set(titles).size, contentPages.length);
  assert.equal(new Set(descriptions).size, contentPages.length);
  for (const page of contentPages) {
    assert.ok(
      page.title.length >= 50 && page.title.length <= 60,
      `${page.path}: title ${page.title.length}`,
    );
    assert.ok(
      page.description.length >= 120 && page.description.length <= 160,
      `${page.path}: description ${page.description.length}`,
    );
  }
});

test("OG images absolutas, dedicadas e com alt único", () => {
  const images = contentPages.map((page) => page.image);
  const alts = contentPages.map((page) => page.imageAlt);
  assert.equal(new Set(images).size, contentPages.length);
  assert.equal(new Set(alts).size, contentPages.length);
  for (const page of contentPages) {
    assert.match(
      page.image,
      /^https:\/\/manivasoftware\.com\.br\/images\/og-[a-z0-9-]+\.png$/,
      page.path,
    );
    assert.ok(page.imageAlt.trim().length > 20, page.path);
  }
});

test("hero, CTA, seções e hierarquia de conteúdo", () => {
  for (const page of contentPages) {
    assert.ok(page.eyebrow.trim().length > 0, page.path);
    assert.ok(page.h1.trim().length > 0, page.path);
    assert.ok(page.definition.trim().length > 20, page.path);
    assert.ok(page.cta.label.trim().length > 0, page.path);
    assert.ok(
      Object.hasOwn(ctaMessages, page.cta.ctaKey),
      `${page.path}: ctaKey ${page.cta.ctaKey}`,
    );
    assert.ok(page.sections.length >= 2, page.path);
    for (const section of page.sections) {
      assert.ok(section.title.trim().length > 0, page.path);
      const hasBody =
        (section.paragraphs?.length ?? 0) > 0 ||
        (section.bullets?.length ?? 0) > 0 ||
        (section.cards?.length ?? 0) > 0;
      assert.ok(hasBody, `${page.path}: seção sem corpo (${section.title})`);
    }
  }
});

test("FAQ apenas nas três páginas de serviço, com 3 itens", () => {
  for (const page of contentPages) {
    if (page.kind === "service") {
      assert.equal(page.faq?.length, 3, page.path);
      for (const item of page.faq) {
        assert.ok(item.question.trim().length > 0, page.path);
        assert.ok(item.answer.trim().length > 0, page.path);
      }
    } else {
      assert.equal(page.faq, undefined, page.path);
    }
  }
});

test("related aponta para paths internos válidos e não aponta para si", () => {
  for (const page of contentPages) {
    assert.ok(page.related.length > 0, page.path);
    for (const href of page.related) {
      assert.ok(VALID_RELATED.has(href), `${page.path} → ${href}`);
      assert.notEqual(href, page.path, page.path);
    }
  }
});

test("findContentPage aceita slug e path e retorna null para desconhecido", () => {
  for (const page of contentPages) {
    assert.equal(findContentPage(page.slug), page);
    assert.equal(findContentPage(page.path), page);
  }
  assert.equal(findContentPage("servicos/inexistente"), null);
  assert.equal(findContentPage("/nao-existe"), null);
});

test("conteúdo sem placeholders", () => {
  const strings = collectStrings(contentPages);
  for (const value of strings) {
    for (const placeholder of ["TODO", "Lorem", "[", "Cliente X"]) {
      assert.ok(!value.includes(placeholder), `${placeholder} em: ${value}`);
    }
  }
});
