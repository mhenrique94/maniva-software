import test from "node:test";
import assert from "node:assert/strict";
import {
  company,
  quickLinks,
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

test("quickLinks: navegação exceto Início, sem duplicar DeskAwake", () => {
  assert.deepEqual(
    quickLinks().map((l) => l.id),
    ["solucoes", "helpmed", "metodo"],
  );
  assert.deepEqual(
    quickLinks().map((l) => l.href),
    ["#solucoes", "#helpmed", "#metodo"],
  );
  assert.ok(quickLinks().every((l) => l.active === false));
});

test("quickLinks prefixa âncoras fora de / e localiza em inglês", () => {
  assert.deepEqual(
    quickLinks({ pathname: "/deskawake" }).map((l) => l.href),
    ["/#solucoes", "/#helpmed", "/#metodo"],
  );
  assert.deepEqual(
    quickLinks({ pathname: "/deskawake/en", locale: "en" }).map((l) => l.label),
    ["Solutions", "HelpMed", "How we work"],
  );
});

test("connections: HelpMed, DeskAwake interno e LinkedIn externo", () => {
  assert.deepEqual(
    connections.map((c) => c.label),
    ["HelpMed.app", "DeskAwake", "LinkedIn"],
  );
  assert.equal(connections[0].href, "https://helpmed.app");
  assert.equal(connections[0].external, true);
  assert.equal(connections[1].href, "/deskawake");
  assert.equal(connections[1].external, false);
  assert.equal(connections[2].external, true);
});

test("resolveConnections localiza descrições sem mudar links/flags", () => {
  const pt = resolveConnections();
  const en = resolveConnections({ locale: "en" });

  assert.deepEqual(en.map((c) => c.href), pt.map((c) => c.href));
  assert.deepEqual(en.map((c) => c.external), pt.map((c) => c.external));
  assert.notEqual(en[0].description, pt[0].description);
  assert.match(en[1].description, /DeskAwake/);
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
