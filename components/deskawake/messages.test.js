import assert from "node:assert/strict";
import test from "node:test";
import { deskawakeConfig } from "../../data/deskawake.ts";
import { resolveDeskAwakeMessages } from "./messages.ts";

const tag = `v${deskawakeConfig.release.version}`;

test("resolveDeskAwakeMessages devolve o dicionário do locale", () => {
  assert.equal(
    resolveDeskAwakeMessages("pt-BR").hero.primaryCta,
    `Baixar .deb (${tag})`,
  );
  assert.equal(
    resolveDeskAwakeMessages("en").hero.primaryCta,
    `Download .deb (${tag})`,
  );
});

test("locale desconhecido cai no dicionário pt-BR", () => {
  const fallback = resolveDeskAwakeMessages("fr");
  assert.equal(fallback, resolveDeskAwakeMessages("pt-BR"));
});

test("SEO e H1 de cada locale expõem limites, alt e produto", () => {
  for (const locale of ["pt-BR", "en"]) {
    const messages = resolveDeskAwakeMessages(locale);
    assert.ok(
      messages.seo.title.length >= 50 && messages.seo.title.length <= 60,
      `${locale}: ${messages.seo.title}`,
    );
    assert.ok(
      messages.seo.description.length >= 120 &&
        messages.seo.description.length <= 160,
      `${locale}: ${messages.seo.description}`,
    );
    assert.ok(messages.seo.ogImageAlt.trim().length > 20, locale);
    assert.match(messages.hero.title, /DeskAwake/, locale);
    assert.match(messages.hero.lead, /DeskAwake/, locale);
  }
});
