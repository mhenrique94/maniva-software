import assert from "node:assert/strict";
import test from "node:test";
import {
  DESKAWAKE_LOCALE_STORAGE_KEY,
  pickDeskAwakeRedirectLocale,
  readStoredDeskAwakeLocale,
  rememberDeskAwakeLocale,
  resolvePreferredDeskAwakeLocale,
} from "./deskawakeLanguage.ts";

test("resolvePreferredDeskAwakeLocale lê o idioma do navegador", () => {
  assert.equal(resolvePreferredDeskAwakeLocale(["en-US", "en"]), "en");
  assert.equal(resolvePreferredDeskAwakeLocale(["pt-BR", "en"]), "pt-BR");
  assert.equal(resolvePreferredDeskAwakeLocale(["es-ES", "en-GB"]), "en");
  assert.equal(resolvePreferredDeskAwakeLocale(["fr-FR"]), "pt-BR");
  assert.equal(resolvePreferredDeskAwakeLocale(undefined), "pt-BR");
  assert.equal(resolvePreferredDeskAwakeLocale([]), "pt-BR");
});

test("pickDeskAwakeRedirectLocale redireciona uma vez, sem laço", () => {
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "pt-BR",
      browserLanguages: ["en-US", "en"],
    }),
    "en",
  );
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "en",
      browserLanguages: ["pt-BR", "pt"],
    }),
    "pt-BR",
  );
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "en",
      browserLanguages: ["en-US"],
    }),
    null,
  );
});

test("pickDeskAwakeRedirectLocale respeita a escolha explícita", () => {
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "pt-BR",
      browserLanguages: ["pt-BR"],
      storedLocale: "en",
    }),
    "en",
  );
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "en",
      browserLanguages: ["en-US"],
      storedLocale: "pt-BR",
    }),
    "pt-BR",
  );
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "pt-BR",
      browserLanguages: ["en-US"],
      storedLocale: "pt-BR",
    }),
    null,
  );
});

test("pickDeskAwakeRedirectLocale ignora escolha inválida", () => {
  assert.equal(
    pickDeskAwakeRedirectLocale({
      currentLocale: "pt-BR",
      browserLanguages: ["en-US"],
      storedLocale: "es",
    }),
    "en",
  );
});

test("rememberDeskAwakeLocale grava a escolha e readStoredDeskAwakeLocale lê", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };

  rememberDeskAwakeLocale("en", storage);
  assert.equal(values.get(DESKAWAKE_LOCALE_STORAGE_KEY), "en");
  assert.equal(readStoredDeskAwakeLocale(storage), "en");
  assert.equal(readStoredDeskAwakeLocale(), null);
});

test("readStoredDeskAwakeLocale sobrevive a storage indisponível", () => {
  const broken = {
    getItem() {
      throw new Error("bloqueado");
    },
    setItem() {
      throw new Error("bloqueado");
    },
  };

  assert.equal(readStoredDeskAwakeLocale(broken), null);
  assert.doesNotThrow(() => rememberDeskAwakeLocale("pt-BR", broken));
});
