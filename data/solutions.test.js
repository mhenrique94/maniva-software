import test from "node:test";
import assert from "node:assert/strict";
import {
  findSolutionByPath,
  helpmedPath,
  isHelpMedPath,
  isSolutionPath,
  resolveSolutions,
  solutions,
} from "./solutions.ts";

test("registro único: HelpMed e DeskAwake", () => {
  assert.deepEqual(
    solutions.map((solution) => solution.id),
    ["helpmed", "deskawake"],
  );
  for (const solution of solutions) {
    assert.ok(solution.label.length > 0, solution.id);
    assert.ok(solution.kicker["pt-BR"].length > 0, solution.id);
    assert.ok(solution.kicker.en.length > 0, solution.id);
    assert.ok(solution.summary["pt-BR"].length > 0, solution.id);
    assert.ok(solution.summary.en.length > 0, solution.id);
    assert.ok(solution.description["pt-BR"].length > 0, solution.id);
    assert.ok(solution.description.en.length > 0, solution.id);
    assert.equal(typeof solution.resolveHref, "function", solution.id);
    assert.equal(typeof solution.matchPath, "function", solution.id);
  }
});

test("helpmedPath e kickers canônicos", () => {
  assert.equal(helpmedPath, "/helpmed");
  const helpmed = solutions.find((solution) => solution.id === "helpmed");
  const deskawake = solutions.find((solution) => solution.id === "deskawake");
  assert.equal(helpmed.kicker["pt-BR"], "IA · Saúde");
  assert.equal(helpmed.kicker.en, "AI · Health");
  assert.equal(deskawake.kicker["pt-BR"], "Linux · MIT");
  assert.equal(deskawake.kicker.en, "Linux · MIT");
});

test("isHelpMedPath ignora barra final, query e hash", () => {
  assert.equal(isHelpMedPath("/helpmed"), true);
  assert.equal(isHelpMedPath("/helpmed/"), true);
  assert.equal(isHelpMedPath("/helpmed?utm=1"), true);
  assert.equal(isHelpMedPath("/helpmed/#top"), true);
  assert.equal(isHelpMedPath("/"), false);
  assert.equal(isHelpMedPath(undefined), false);
  assert.equal(isHelpMedPath("/helpmed/extra"), false);
  assert.equal(isHelpMedPath("/helpmed2"), false);
});

test("isSolutionPath cobre as rotas das duas soluções", () => {
  for (const pathname of [
    "/helpmed",
    "/helpmed/",
    "/deskawake",
    "/deskawake/en",
    "/deskawake/en/",
  ]) {
    assert.equal(isSolutionPath(pathname), true, pathname);
  }
  for (const pathname of ["/", "/404", "/deskawake/en/extra", undefined]) {
    assert.equal(isSolutionPath(pathname), false, String(pathname));
  }
});

test("findSolutionByPath devolve a entrada da rota", () => {
  assert.equal(findSolutionByPath("/helpmed")?.id, "helpmed");
  assert.equal(findSolutionByPath("/helpmed/")?.id, "helpmed");
  assert.equal(findSolutionByPath("/deskawake/en")?.id, "deskawake");
  assert.equal(findSolutionByPath("/deskawake")?.id, "deskawake");
  assert.equal(findSolutionByPath("/"), null);
  assert.equal(findSolutionByPath("/404"), null);
});

test("resolveSolutions localiza hrefs e marca a rota ativa", () => {
  const home = resolveSolutions({ locale: "pt-BR", pathname: "/" });
  assert.deepEqual(
    home.map((solution) => solution.href),
    ["/helpmed", "/deskawake"],
  );
  assert.ok(home.every((solution) => solution.active === false));

  const en = resolveSolutions({ locale: "en", pathname: "/deskawake/en" });
  assert.deepEqual(
    en.map((solution) => solution.href),
    ["/helpmed", "/deskawake/en"],
  );
  assert.deepEqual(
    en.map((solution) => solution.active),
    [false, true],
  );

  const helpmed = resolveSolutions({
    locale: "pt-BR",
    pathname: "/helpmed?utm=1",
  });
  assert.equal(helpmed.find((solution) => solution.id === "helpmed").active, true);
  assert.equal(helpmed.find((solution) => solution.id === "deskawake").active, false);
});

test("resolveSolutions usa pt-BR e home como padrão", () => {
  const resolved = resolveSolutions();
  assert.deepEqual(
    resolved.map((solution) => solution.label),
    ["HelpMed", "DeskAwake"],
  );
  assert.ok(resolved.every((solution) => solution.active === false));
  assert.equal(resolved[0].kicker, "IA · Saúde");
});
