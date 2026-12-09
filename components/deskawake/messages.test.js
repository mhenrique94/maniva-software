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
