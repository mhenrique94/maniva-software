import test from "node:test";
import assert from "node:assert/strict";
import { navLinks, headerCta, resolveNav, spyTargets } from "./nav.js";

test("navLinks: cinco seções, quatro âncoras da home e DeskAwake", () => {
  assert.deepEqual(
    navLinks.map((l) => l.id),
    ["inicio", "solucoes", "helpmed", "deskawake", "metodo"],
  );
  for (const link of navLinks) {
    assert.ok(link.label.length > 0);
    if (link.id === "deskawake") {
      assert.equal(link.href, "/deskawake");
    } else {
      assert.ok(link.href.startsWith("#"), `href de ${link.id}`);
    }
  }
});

test("headerCta: 'Falar no WhatsApp' com a mensagem padrão", () => {
  assert.equal(headerCta.label, "Falar no WhatsApp");
  assert.match(headerCta.message, /projeto/);
});

test("resolveNav marca a seção atual na home", () => {
  assert.equal(resolveNav({ currentId: "helpmed" })[2].active, true);
  assert.equal(resolveNav({ currentId: "helpmed" }).filter((l) => l.active).length, 1);
  assert.ok(resolveNav({}).every((l) => !l.active));
  assert.equal(resolveNav({ currentId: "helpmed" })[3].active, false);
});

test("resolveNav ativa DeskAwake pela rota, sem scroll spy", () => {
  for (const pathname of ["/deskawake", "/deskawake/en", "/deskawake/en/"]) {
    const nav = resolveNav({ pathname, currentId: "metodo" });
    assert.equal(nav.filter((l) => l.active).length, 1, pathname);
    assert.equal(nav.find((l) => l.id === "deskawake").active, true, pathname);
    assert.equal(nav.find((l) => l.id === "metodo").active, false, pathname);
  }

  assert.equal(resolveNav({ pathname: "/" })[3].active, false);
});

test("resolveNav prefixa âncoras da home fora de /", () => {
  const nav = resolveNav({ pathname: "/deskawake" });
  assert.deepEqual(
    nav.filter((l) => l.id !== "deskawake").map((l) => l.href),
    ["/#inicio", "/#solucoes", "/#helpmed", "/#metodo"],
  );
  assert.equal(nav.find((l) => l.id === "deskawake").href, "/deskawake");

  assert.deepEqual(
    resolveNav({ pathname: "/" }).map((l) => l.href),
    ["#inicio", "#solucoes", "#helpmed", "/deskawake", "#metodo"],
  );
});

test("resolveNav localiza os rótulos em inglês", () => {
  const en = resolveNav({ pathname: "/deskawake/en", locale: "en" });
  assert.deepEqual(
    en.map((l) => l.label),
    ["Home", "Solutions", "HelpMed", "DeskAwake", "How we work"],
  );
});

test("spyTargets expõe apenas âncoras da home", () => {
  assert.deepEqual(spyTargets(), ["inicio", "solucoes", "helpmed", "metodo"]);
});
