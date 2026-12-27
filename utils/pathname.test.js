import test from "node:test";
import assert from "node:assert/strict";
import { normalizePathname } from "./pathname.ts";

test("normalizePathname ignora query, hash e barras finais", () => {
  assert.equal(normalizePathname(), "/");
  assert.equal(normalizePathname(""), "/");
  assert.equal(normalizePathname("/"), "/");
  assert.equal(normalizePathname("///"), "/");
  assert.equal(normalizePathname("/helpmed/"), "/helpmed");
  assert.equal(normalizePathname("/helpmed/?utm=1#top"), "/helpmed");
  assert.equal(normalizePathname("/deskawake/en/"), "/deskawake/en");
});
