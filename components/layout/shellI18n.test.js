import test from "node:test";
import assert from "node:assert/strict";
import { whatsappE164 } from "./whatsapp.js";
import {
  getFooterContentNav,
  getShellCopy,
  getShellWaHref,
  isHelpMedPath,
  isSolutionPath,
  resolveShellLocale,
} from "./shellI18n.ts";

const locales = ["pt-BR", "en"];

function shapeOf(value) {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shapeOf(value[key])]),
    );
  }
  return typeof value;
}

function collectStrings(value, path = "", out = []) {
  if (typeof value === "string") {
    out.push({ path, value });
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      collectStrings(item, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

test("resolveShellLocale: só /deskawake/en é inglês", () => {
  assert.equal(resolveShellLocale("/deskawake/en"), "en");
  assert.equal(resolveShellLocale("/deskawake/en/"), "en");
  assert.equal(resolveShellLocale("/deskawake/en?x=1"), "en");
  assert.equal(resolveShellLocale("/deskawake"), "pt-BR");
  assert.equal(resolveShellLocale("/"), "pt-BR");
  assert.equal(resolveShellLocale("/404"), "pt-BR");
  assert.equal(resolveShellLocale(undefined), "pt-BR");
});

test("getShellCopy: paridade estrita e strings não vazias", () => {
  assert.deepEqual(shapeOf(getShellCopy("pt-BR")), shapeOf(getShellCopy("en")));

  for (const locale of locales) {
    const copy = getShellCopy(locale);
    for (const { path, value } of collectStrings(copy)) {
      assert.ok(value.trim().length > 0, `${locale}: string vazia em ${path}`);
    }
    assert.deepEqual(Object.keys(copy.navLabels).sort(), [
      "inicio",
      "metodo",
      "servicos",
      "solucoes",
    ]);
    assert.deepEqual(Object.keys(copy.connectionDescriptions), ["linkedin"]);
  }
});

test("getShellCopy: inglês traduz os rótulos visíveis", () => {
  const pt = getShellCopy("pt-BR");
  const en = getShellCopy("en");

  assert.equal(pt.skipToContent, "Pular para o conteúdo");
  assert.equal(en.skipToContent, "Skip to content");
  assert.equal(pt.navLabels.metodo, "Como trabalhamos");
  assert.equal(en.navLabels.metodo, "How we work");
  assert.equal(pt.navLabels.servicos, "Serviços");
  assert.equal(en.navLabels.servicos, "Services");
  assert.equal(pt.footerSolutionsTitle, "Soluções");
  assert.equal(en.footerSolutionsTitle, "Solutions");
  assert.equal(pt.solutionsMenuLabel, "Menu de soluções");
  assert.equal(en.solutionsMenuLabel, "Solutions menu");
  assert.notEqual(pt.waMessage, en.waMessage);
});

test("disclosure Soluções mantém os textos canônicos", () => {
  const pt = getShellCopy("pt-BR");
  const en = getShellCopy("en");
  assert.equal(pt.footerSolutionsTitle, "Soluções");
  assert.equal(en.footerSolutionsTitle, "Solutions");
  assert.equal(pt.solutionsMenuLabel, "Menu de soluções");
  assert.equal(en.solutionsMenuLabel, "Solutions menu");
  assert.equal(pt.navLabels.solucoes, "Soluções");
  assert.equal(en.navLabels.solucoes, "Solutions");
});

test("getFooterContentNav expõe links de conteúdo apenas em pt-BR", () => {
  const pt = getFooterContentNav("pt-BR");
  assert.ok(pt);
  assert.equal(pt.servicesTitle, "Serviços");
  assert.equal(pt.about.href, "/sobre");
  assert.equal(pt.caseHelpmed.href, "/cases/helpmed");
  assert.deepEqual(
    pt.services.map((item) => item.href),
    [
      "/servicos/criacao-de-sites",
      "/servicos/sistemas-sob-medida",
      "/servicos/ia-e-projetos-complexos",
    ],
  );
  assert.equal(getFooterContentNav("en"), null);
});

test("reexporta os helpers de soluções do domínio", () => {
  assert.equal(isHelpMedPath("/helpmed"), true);
  assert.equal(isHelpMedPath("/deskawake"), false);
  assert.equal(isSolutionPath("/helpmed"), true);
  assert.equal(isSolutionPath("/deskawake/en"), true);
  assert.equal(isSolutionPath("/"), false);
});

test("getShellWaHref: mantém o link pt-BR e localiza a mensagem em inglês", () => {
  const base = `https://wa.me/${whatsappE164}?text=Ol%C3%A1`;
  assert.equal(getShellWaHref("pt-BR", base), base);

  const en = getShellWaHref("en", base);
  assert.match(en, new RegExp(`^https://wa\\.me/${whatsappE164}\\?text=`));
  assert.notEqual(en, base);
  assert.match(decodeURIComponent(en), /project/i);
});
