import test from "node:test";
import assert from "node:assert/strict";
import { deskawakeMessages } from "./deskawake-i18n.ts";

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
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      collectStrings(item, `${path}[${index}]`, out);
    });
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      collectStrings(item, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

test("pt-BR e en têm paridade estrita de chaves e arrays", () => {
  assert.deepEqual(shapeOf(deskawakeMessages["pt-BR"]), shapeOf(deskawakeMessages.en));
});

test("nenhuma string de tradução está vazia", () => {
  for (const locale of locales) {
    for (const { path, value } of collectStrings(deskawakeMessages[locale])) {
      assert.ok(value.trim().length > 0, `${locale}: string vazia em ${path}`);
    }
  }
});

test("regra de ociosidade explícita nos dois idiomas", () => {
  const pt = JSON.stringify(deskawakeMessages["pt-BR"]);
  const en = JSON.stringify(deskawakeMessages.en);

  for (const term of ["ociosidade", "tampa", "suspensão manual"]) {
    assert.ok(pt.includes(term), `pt-BR não menciona "${term}"`);
  }
  for (const term of ["idle", "lid", "manual suspend"]) {
    assert.ok(en.includes(term), `en não menciona "${term}"`);
  }
});

test("popover ≡ espelha os itens reais do DeskAwake", () => {
  const staticItems = [
    "open-instructions",
    "start-with-system",
    "quit",
    "configure",
    "remove",
  ];

  for (const locale of locales) {
    const pill = deskawakeMessages[locale].stage.pill;
    assert.deepEqual(
      [...pill.popoverItems.map((item) => item.id)].sort(),
      [...staticItems].sort(),
      locale,
    );
    for (const item of pill.popoverItems) {
      assert.ok(item.label.trim().length > 0, `${locale}:${item.id}`);
    }
    // O toggle dinâmico é o primeiro item real do menu: ativa quando off,
    // desativa quando on.
    assert.ok(pill.stateOff.trim().length > 0, `${locale}: stateOff`);
    assert.ok(pill.stateOn.trim().length > 0, `${locale}: stateOn`);
    assert.notEqual(pill.stateOff, pill.stateOn);
  }
});

test("KDE Store sempre explica a coexistência do Plasmoid", () => {
  for (const locale of locales) {
    assert.match(
      deskawakeMessages[locale].install.cards.kdeStore.coexistenceNote,
      /Plasmoid/i,
    );
  }
});

test("SEO bilíngue dentro dos limites, com ogImageAlt único por locale", () => {
  for (const locale of locales) {
    const { seo } = deskawakeMessages[locale];
    assert.ok(
      seo.title.length >= 50 && seo.title.length <= 60,
      `${locale}: ${seo.title}`,
    );
    assert.ok(
      seo.description.length >= 120 && seo.description.length <= 160,
      `${locale}: ${seo.description}`,
    );
    assert.ok(seo.ogImageAlt.trim().length > 20, locale);
  }
  assert.notEqual(
    deskawakeMessages["pt-BR"].seo.ogImageAlt,
    deskawakeMessages.en.seo.ogImageAlt,
  );
});

test("H1 e lead definem o DeskAwake nos dois idiomas", () => {
  for (const locale of locales) {
    const { hero } = deskawakeMessages[locale];
    assert.match(hero.title, /DeskAwake/, locale);
    assert.match(hero.lead, /DeskAwake/, locale);
    assert.match(hero.lead, /Linux/, locale);
  }
});

test("capturas têm alt e legenda em ambos os idiomas", () => {
  for (const locale of locales) {
    for (const key of ["plasma-on", "plasma-off"]) {
      const shot = deskawakeMessages[locale].screenshots[key];
      assert.ok(shot, `${locale}: captura ${key} ausente`);
      assert.ok(shot.alt.trim().length > 20, `${locale}:${key}: alt`);
      assert.ok(shot.caption.trim().length > 5, `${locale}:${key}: caption`);
    }
  }
});
