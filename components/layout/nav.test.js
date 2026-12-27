import test from "node:test";
import assert from "node:assert/strict";
import { navLinks, headerCta, resolveNav, spyTargets } from "./nav.js";

test("navLinks: quatro itens, com Soluções como menu", () => {
  assert.deepEqual(
    navLinks.map((l) => l.id),
    ["inicio", "servicos", "solucoes", "metodo"],
  );
  for (const link of navLinks) {
    assert.ok(link.label.length > 0);
    assert.ok(["link", "menu"].includes(link.type));
    if (link.type === "menu") {
      assert.equal(link.href, null);
    } else {
      assert.ok(link.href.startsWith("#"), `href de ${link.id}`);
    }
  }
  assert.equal(navLinks.find((l) => l.id === "solucoes").type, "menu");
});

test("headerCta: 'Falar no WhatsApp' com a mensagem padrão", () => {
  assert.equal(headerCta.label, "Falar no WhatsApp");
  assert.match(headerCta.message, /projeto/);
});

test("resolveNav resolve os filhos de Soluções pela fonte única", () => {
  const nav = resolveNav();
  const solucoes = nav.find((l) => l.id === "solucoes");

  assert.equal(solucoes.type, "menu");
  assert.deepEqual(
    solucoes.children.map((child) => child.id),
    ["helpmed", "deskawake"],
  );
  assert.deepEqual(
    solucoes.children.map((child) => child.href),
    ["/helpmed", "/deskawake"],
  );
  assert.equal(nav.find((l) => l.id === "inicio").children, undefined);
});

test("resolveNav marca a seção atual na home", () => {
  assert.equal(resolveNav({ currentId: "servicos" })[1].active, true);
  assert.equal(
    resolveNav({ currentId: "servicos" }).filter((l) => l.active).length,
    1,
  );
  assert.ok(resolveNav({}).every((l) => !l.active));
});

test("resolveNav ativa Soluções pela rota, sem scroll spy", () => {
  for (const pathname of ["/helpmed", "/deskawake", "/deskawake/en/"]) {
    const nav = resolveNav({ pathname, currentId: "metodo" });
    const solucoes = nav.find((l) => l.id === "solucoes");
    assert.equal(solucoes.active, true, pathname);
    assert.equal(nav.filter((l) => l.active).length, 1, pathname);
    assert.equal(nav.find((l) => l.id === "metodo").active, false, pathname);
  }

  assert.equal(resolveNav({ pathname: "/" })[2].active, false);
});

test("resolveNav ativa o filho correspondente à rota", () => {
  const helpmed = resolveNav({ pathname: "/helpmed" });
  assert.equal(helpmed[2].children[0].active, true);
  assert.equal(helpmed[2].children[1].active, false);

  const en = resolveNav({ pathname: "/deskawake/en", locale: "en" });
  assert.equal(en[2].children[1].active, true);
  assert.equal(en[2].children[1].href, "/deskawake/en");
});

test("resolveNav ativa Serviços nas páginas de serviço sem alterar âncoras", () => {
  for (const pathname of [
    "/servicos/criacao-de-sites",
    "/servicos/sistemas-sob-medida",
    "/servicos/ia-e-projetos-complexos",
  ]) {
    const nav = resolveNav({ pathname });
    const servicos = nav.find((l) => l.id === "servicos");
    assert.equal(servicos.active, true, pathname);
    assert.equal(servicos.href, "/#servicos", pathname);
    assert.equal(nav.filter((l) => l.active).length, 1, pathname);
    assert.equal(nav.find((l) => l.id === "solucoes").active, false, pathname);
    assert.equal(nav.find((l) => l.id === "inicio").active, false, pathname);
    assert.equal(nav.find((l) => l.id === "metodo").active, false, pathname);
  }

  assert.equal(
    resolveNav({ pathname: "/sobre" }).find((l) => l.id === "servicos").active,
    false,
  );
  assert.equal(
    resolveNav({ pathname: "/" }).find((l) => l.id === "servicos").active,
    false,
  );
  const solucoes = resolveNav({ pathname: "/servicos/criacao-de-sites" }).find(
    (l) => l.id === "solucoes",
  );
  assert.deepEqual(
    solucoes.children.map((child) => child.id),
    ["helpmed", "deskawake"],
  );
});

test("resolveNav prefixa âncoras da home fora de /", () => {
  const nav = resolveNav({ pathname: "/deskawake" });
  assert.deepEqual(
    nav.filter((l) => l.type === "link").map((l) => l.href),
    ["/#inicio", "/#servicos", "/#metodo"],
  );
  assert.equal(nav.find((l) => l.id === "solucoes").href, null);

  assert.deepEqual(
    resolveNav({ pathname: "/" }).map((l) => l.href),
    ["#inicio", "#servicos", null, "#metodo"],
  );
});

test("resolveNav localiza os rótulos em inglês", () => {
  const en = resolveNav({ pathname: "/deskawake/en", locale: "en" });
  assert.deepEqual(
    en.map((l) => l.label),
    ["Home", "Services", "Solutions", "How we work"],
  );
  assert.deepEqual(
    en.find((l) => l.id === "solucoes").children.map((c) => c.kicker),
    ["AI · Health", "Linux · MIT"],
  );
});

test("spyTargets expõe apenas âncoras da home", () => {
  assert.deepEqual(spyTargets(), ["inicio", "servicos", "metodo"]);
});
