import test from "node:test";
import assert from "node:assert/strict";
import {
  company,
  quickLinks,
  resolveFooterContentLinks,
  resolveFooterSolutions,
  connections,
  resolveConnections,
  footerBaseline,
  remoteLine,
  footerLinkClasses,
} from "./footer.js";

test("company: marca, razão social e CNPJ corretos", () => {
  assert.equal(company.brand, "Maniva Software");
  assert.equal(company.legalName, "MANIVA SOFTWARE E TECNOLOGIA LTDA");
  assert.equal(company.cnpj, "66.739.634/0001-79");
  assert.equal(company.whatsapp, "+55 15 93618-2755");
  assert.equal(company.email, "contato@manivasoftware.com.br");
});

test("quickLinks: Início, Serviços e Como trabalhamos", () => {
  assert.deepEqual(
    quickLinks().map((l) => l.id),
    ["inicio", "servicos", "metodo"],
  );
  assert.deepEqual(
    quickLinks().map((l) => l.href),
    ["#inicio", "#servicos", "#metodo"],
  );
  assert.ok(quickLinks().every((l) => l.active === false));
});

test("quickLinks prefixa âncoras fora de / e localiza em inglês", () => {
  assert.deepEqual(
    quickLinks({ pathname: "/deskawake" }).map((l) => l.href),
    ["/#inicio", "/#servicos", "/#metodo"],
  );
  assert.deepEqual(
    quickLinks({ pathname: "/deskawake/en", locale: "en" }).map((l) => l.label),
    ["Home", "Services", "How we work"],
  );
});

test("resolveFooterContentLinks: Serviços, Sobre e Case HelpMed só em pt-BR", () => {
  const pt = resolveFooterContentLinks({
    pathname: "/servicos/criacao-de-sites",
  });
  assert.ok(pt);
  assert.equal(pt.servicesTitle, "Serviços");
  assert.equal(pt.about.label, "Sobre");
  assert.equal(pt.about.href, "/sobre");
  assert.equal(pt.caseHelpmed.label, "Case HelpMed");
  assert.equal(pt.caseHelpmed.href, "/cases/helpmed");
  assert.deepEqual(
    pt.services.map((item) => item.href),
    [
      "/servicos/criacao-de-sites",
      "/servicos/sistemas-sob-medida",
      "/servicos/ia-e-projetos-complexos",
    ],
  );
  assert.equal(pt.services[0].active, true);
  assert.equal(pt.services[1].active, false);

  const sobre = resolveFooterContentLinks({ pathname: "/sobre" });
  assert.equal(sobre.about.active, true);
  assert.equal(sobre.caseHelpmed.active, false);

  assert.equal(resolveFooterContentLinks({ locale: "en" }), null);
  assert.equal(
    resolveFooterContentLinks({
      locale: "en",
      pathname: "/deskawake/en",
    }),
    null,
  );
});

test("resolveFooterSolutions: HelpMed e DeskAwake internos", () => {
  const items = resolveFooterSolutions();

  assert.deepEqual(
    items.map((item) => item.id),
    ["helpmed", "deskawake"],
  );
  assert.deepEqual(
    items.map((item) => item.href),
    ["/helpmed", "/deskawake"],
  );
  assert.ok(items.every((item) => item.external === false));
  assert.ok(items.every((item) => item.description.length > 0));
  assert.ok(items.every((item) => item.active === false));
});

test("resolveFooterSolutions ativa pela rota e localiza o DeskAwake em inglês", () => {
  const helpmed = resolveFooterSolutions({ pathname: "/helpmed" });
  assert.equal(helpmed[0].active, true);
  assert.equal(helpmed[1].active, false);

  const deskawake = resolveFooterSolutions({ pathname: "/deskawake/en" });
  assert.equal(deskawake[1].active, true);

  const en = resolveFooterSolutions({ locale: "en" });
  assert.equal(en[1].href, "/deskawake/en");
  assert.match(en[0].description, /HelpMed/);
});

test("connections: apenas LinkedIn externo", () => {
  assert.deepEqual(
    connections.map((c) => c.label),
    ["LinkedIn"],
  );
  assert.equal(connections[0].external, true);
  assert.equal(
    connections[0].href,
    "https://www.linkedin.com/company/maniva-software",
  );
});

test("resolveConnections localiza a descrição sem mudar links/flags", () => {
  const pt = resolveConnections();
  const en = resolveConnections({ locale: "en" });

  assert.deepEqual(en.map((c) => c.href), pt.map((c) => c.href));
  assert.deepEqual(en.map((c) => c.external), pt.map((c) => c.external));
  assert.equal(pt[0].description, "Maniva Software no LinkedIn");
  assert.notEqual(en[0].description, pt[0].description);
});

test("footerBaseline: copyright + tagline", () => {
  assert.match(footerBaseline(2026), /© 2026 Maniva Software/);
  assert.match(footerBaseline(2026), /raízes sólidas para crescer com propósito/);
  assert.match(
    footerBaseline(2026, "en"),
    /solid roots to grow with purpose/,
  );
});

test("linha de atendimento remoto", () => {
  assert.equal(remoteLine, "Atendimento remoto em todo o Brasil.");
});

test("footerLinkClasses: transição suave de cor com reduced motion", () => {
  assert.ok(footerLinkClasses.includes("motion-safe:transition-colors"));
  assert.ok(footerLinkClasses.includes("motion-safe:duration-150"));
});
