import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { CRAWLER_BOTS, robotsPolicyText } from "./robotsPolicy.ts";

const robotsFile = fileURLToPath(new URL("../public/robots.txt", import.meta.url));

test("CRAWLER_BOTS cobre buscadores e crawlers de IA", () => {
  for (const bot of [
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Claude-SearchBot",
    "GPTBot",
    "ClaudeBot",
    "CCBot",
  ]) {
    assert.ok(CRAWLER_BOTS.includes(bot), bot);
  }
});

test("robotsPolicyText é permissiva e aponta o sitemap", () => {
  const text = robotsPolicyText();
  assert.match(text, /^User-agent: \*$/m);
  assert.match(text, /^Allow: \/$/m);
  assert.match(
    text,
    /^Sitemap: https:\/\/manivasoftware\.com\.br\/sitemap\.xml$/m,
  );
  assert.doesNotMatch(text, /Disallow/i);
  assert.doesNotMatch(text, /Content-Signal/i);
});

test("public/robots.txt é igual à política versionada", () => {
  assert.equal(readFileSync(robotsFile, "utf8"), robotsPolicyText());
});
