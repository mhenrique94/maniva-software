import test from "node:test";
import assert from "node:assert/strict";
import {
  hexToRgb,
  relativeLuminance,
  contrastRatio,
  passesAa,
  passesAaa,
} from "./contrast.js";
import { colors } from "../../design/tokens/colors.js";
import { deskawakeWidgetPalette } from "../deskawake/stageLogic.ts";

test("hexToRgb normaliza #rgb e #rrggbb", () => {
  assert.deepEqual(hexToRgb("#abcdef"), [171, 205, 239]);
  assert.deepEqual(hexToRgb("#fff"), [255, 255, 255]);
  assert.deepEqual(hexToRgb("#000"), [0, 0, 0]);
});

test("hex inválido lança", () => {
  assert.throws(() => hexToRgb("ink"), /hex inválido/);
});

test("luminância de extremos", () => {
  assert.ok(relativeLuminance("#000000") < 0.0001);
  assert.ok(relativeLuminance("#ffffff") > 0.999);
});

test("contrastRatio de pares de referência", () => {
  assert.ok(Math.abs(contrastRatio("#ffffff", "#000000") - 21) < 0.001);
  assert.equal(contrastRatio("#000000", "#000000"), 1);
});

test("pares canônicos do sistema Raiz Firme", () => {
  assert.ok(passesAa(colors.ink, colors.paper));
  assert.ok(passesAaa(colors.ink, colors.paper));
  assert.ok(passesAa(colors.bone, colors.leaf));
  assert.ok(passesAa(colors["muted-dark"], colors.ink));
  assert.ok(passesAa(colors.clay, colors.paper));
});

test("texto principal com folga AAA e reserva de contraste", () => {
  assert.ok(contrastRatio(colors.ink, colors.paper) >= 12);
  assert.ok(contrastRatio(colors.bone, colors.ink) >= 12);
  assert.ok(contrastRatio(colors["leaf-light"], colors.ink) >= 4.5);
  assert.ok(contrastRatio(colors["leaf-hover"], colors.paper) >= 7);
});

for (const [name, theme] of [
  ["Escuro", deskawakeWidgetPalette.dark],
  ["Claro", deskawakeWidgetPalette.light],
]) {
  test(`tema ${name} do widget DeskAwake atende WCAG`, () => {
    assert.ok(contrastRatio(theme.pillBg, theme.previewBg) >= 3);
    assert.ok(contrastRatio(theme.text, theme.pillBg) >= 4.5);
    assert.ok(contrastRatio(theme.switchOn, theme.pillBg) >= 3);
    assert.ok(contrastRatio(theme.switchOff, theme.pillBg) >= 3);
    assert.ok(contrastRatio(theme.knob, theme.switchOn) >= 3);
    assert.ok(contrastRatio(theme.knob, theme.switchOff) >= 3);
  });
}

test("barra CLI do palco atende WCAG", () => {
  const palette = deskawakeWidgetPalette;
  assert.ok(contrastRatio(palette.cliText, palette.cliBg) >= 4.5);
  assert.ok(contrastRatio(palette.cliActive, palette.cliBg) >= 4.5);
});

test("Copa F3: Header e dropdown com contraste AAA/AA+", () => {
  assert.ok(contrastRatio(colors.ink, colors.canopy) >= 14);
  assert.ok(contrastRatio(colors["canopy-muted"], colors.canopy) >= 6.5);
  assert.ok(contrastRatio(colors.ink, colors["canopy-panel"]) >= 15);
  assert.ok(contrastRatio(colors["canopy-muted"], colors["canopy-panel"]) >= 7.0);
  assert.ok(contrastRatio(colors.bone, colors["canopy-leaf"]) >= 5.4);
  assert.ok(passesAa(colors.bone, colors["canopy-leaf"]));
  assert.ok(contrastRatio(colors.leaf, colors.canopy) >= 6.5);
});

test("Raiz F3: rodapé marrom com contraste AAA e foco inverso", () => {
  assert.ok(contrastRatio(colors.bone, colors.root) >= 11.8);
  assert.ok(contrastRatio(colors["root-muted"], colors.root) >= 8.8);
  assert.ok(contrastRatio(colors["root-leaf"], colors.root) >= 8.3);
  assert.ok(contrastRatio(colors.ink, colors["root-leaf"]) >= 7.0);
});

test("Clínica Mineral C4: superfícies de /helpmed com contraste AA+/AAA", () => {
  assert.ok(contrastRatio(colors.ink, colors.mineral) >= 14);
  assert.ok(contrastRatio(colors.ink, colors["mineral-surface"]) >= 14);
  assert.ok(contrastRatio(colors.muted, colors.mineral) >= 5.2);
  assert.ok(contrastRatio(colors.muted, colors["mineral-surface"]) >= 5.2);
  assert.ok(contrastRatio(colors.leaf, colors["mineral-stage"]) >= 6.5);
  assert.ok(contrastRatio(colors.bone, colors.leaf) >= 7.0);
});

test("Home 02 sobre ink: StatementMoment on-dark em AAA", () => {
  assert.ok(contrastRatio(colors.bone, colors.ink) >= 12);
  assert.ok(contrastRatio(colors["muted-dark"], colors.ink) >= 9.0);
  assert.ok(contrastRatio(colors["leaf-light"], colors.ink) >= 9.0);
});

test("texto e acentos sobre o palco claro atendem WCAG", () => {
  const stage = deskawakeWidgetPalette.stageBg;
  assert.ok(contrastRatio(colors.ink, stage) >= 7);
  assert.ok(contrastRatio(colors.muted, stage) >= 4.5);
  assert.ok(contrastRatio(colors.leaf, stage) >= 4.5);
  assert.ok(contrastRatio(colors.clay, stage) >= 4.5);
});
