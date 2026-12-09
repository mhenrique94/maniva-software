import test from "node:test";
import assert from "node:assert/strict";
import { deskawakeConfig } from "../../data/deskawake.ts";
import {
  deskawakeWidgetPalette,
  formatCliStatus,
  resolveActiveTab,
  resolveStageTabs,
} from "./stageLogic.ts";

const screenshot = {
  id: "sample",
  avif: "/images/sample.avif",
  webp: "/images/sample.webp",
  width: 1920,
  height: 1200,
  tabKey: "sample",
  altKey: "sample",
  captionKey: "sample",
};

test("resolveStageTabs sempre inclui a aba interativa primeiro", () => {
  assert.deepEqual(resolveStageTabs([]), [
    { id: "interactive", labelKey: "interactive", kind: "interactive" },
  ]);
});

test("resolveStageTabs omite capturas não configuradas e inclui as reais", () => {
  const tabs = resolveStageTabs([screenshot]);
  assert.deepEqual(tabs, [
    { id: "interactive", labelKey: "interactive", kind: "interactive" },
    { id: "sample", labelKey: "sample", kind: "screenshot" },
  ]);

  const configured = resolveStageTabs(deskawakeConfig.screenshots);
  assert.equal(configured.length, 3);
  assert.deepEqual(
    configured.slice(1).map((tab) => tab.id),
    ["plasma-on", "plasma-off"],
  );
});

test("resolveActiveTab cai para interactive quando a aba não existe", () => {
  const tabs = resolveStageTabs([screenshot]);
  assert.equal(resolveActiveTab("sample", tabs), "sample");
  assert.equal(resolveActiveTab("missing", tabs), "interactive");
  assert.equal(resolveActiveTab("", []), "interactive");
});

test("formatCliStatus espelha a saída real da CLI", () => {
  assert.equal(formatCliStatus(false), "off");
  assert.equal(formatCliStatus(true), "on (idle inhibited)");
});

test("paleta do widget espelha os temas Escuro e Claro com guarda WCAG", () => {
  assert.equal(deskawakeWidgetPalette.stageBg, "#EAE3D4");
  assert.equal(deskawakeWidgetPalette.dark.pillBg, "#22272D");
  assert.equal(deskawakeWidgetPalette.light.pillBg, "#F0F3F5");
  assert.equal(deskawakeWidgetPalette.light.text, "#20252B");
  assert.equal(deskawakeWidgetPalette.light.switchOn, "#1E5B3B");
  assert.equal(deskawakeWidgetPalette.light.switchOff, "#6B7780");
  assert.equal(deskawakeWidgetPalette.light.knob, "#FFFFFF");
  assert.equal(deskawakeWidgetPalette.cliBg, "#121A15");
});
