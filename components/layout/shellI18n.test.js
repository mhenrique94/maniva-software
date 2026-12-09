import test from "node:test";
import assert from "node:assert/strict";
import { whatsappE164 } from "./whatsapp.js";
import {
  getShellCopy,
  getShellWaHref,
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
      "deskawake",
      "helpmed",
      "inicio",
      "metodo",
      "solucoes",
    ]);
  }
});

test("getShellCopy: inglês traduz os rótulos visíveis", () => {
  const pt = getShellCopy("pt-BR");
  const en = getShellCopy("en");

  assert.equal(pt.skipToContent, "Pular para o conteúdo");
  assert.equal(en.skipToContent, "Skip to content");
  assert.equal(pt.navLabels.metodo, "Como trabalhamos");
  assert.equal(en.navLabels.metodo, "How we work");
  assert.notEqual(pt.waMessage, en.waMessage);
});

test("getShellWaHref: mantém o link pt-BR e localiza a mensagem em inglês", () => {
  const base = `https://wa.me/${whatsappE164}?text=Ol%C3%A1`;
  assert.equal(getShellWaHref("pt-BR", base), base);

  const en = getShellWaHref("en", base);
  assert.match(en, new RegExp(`^https://wa\\.me/${whatsappE164}\\?text=`));
  assert.notEqual(en, base);
  assert.match(decodeURIComponent(en), /project/i);
});
