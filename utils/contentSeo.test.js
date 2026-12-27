import assert from "node:assert/strict";
import test from "node:test";
import { contentPages } from "../data/contentPages.ts";
import { getContentPageMeta } from "./contentSeo.ts";

test("getContentPageMeta devolve lang, title, description e image por slug", () => {
  for (const page of contentPages) {
    assert.deepEqual(getContentPageMeta(page.slug), {
      lang: "pt-BR",
      title: page.title,
      description: page.description,
      image: page.image,
    });
  }
});

test("getContentPageMeta lança erro para slug desconhecido", () => {
  assert.throws(() => getContentPageMeta("servicos/inexistente"));
});
