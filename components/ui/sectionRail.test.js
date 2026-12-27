import test from "node:test";
import assert from "node:assert/strict";
import { sectionRailClasses } from "./sectionRail.js";

test("sectionRailClasses aplica tom claro e mobile oculto por padrão", () => {
  assert.deepEqual(sectionRailClasses().classes, [
    "section-rail",
    "section-rail--light",
    "section-rail--mobile-hidden",
  ]);
});

test("sectionRailClasses aplica tom escuro e modo note", () => {
  assert.deepEqual(
    sectionRailClasses({ tone: "dark", mobile: "note" }).classes,
    ["section-rail", "section-rail--dark", "section-rail--mobile-note"],
  );
});

test("valores desconhecidos caem nos padrões seguros", () => {
  assert.deepEqual(
    sectionRailClasses({ tone: "bogus", mobile: "bogus" }).classes,
    ["section-rail", "section-rail--light", "section-rail--mobile-hidden"],
  );
});
