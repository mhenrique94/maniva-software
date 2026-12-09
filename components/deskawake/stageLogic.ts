/**
 * Lógica pura do palco do DeskAwake.
 *
 * Resolve as abas (interativa + capturas configuradas), valida a aba ativa e
 * formata a saída real de `deskawake status`. A paleta reexporta a config
 * central para os componentes do palco.
 */

import {
  deskawakeConfig,
  type ScreenshotItem,
  type WidgetThemePalette,
} from "../../data/deskawake.ts";

export type StageTheme = "dark" | "light";

export interface StageTab {
  id: string;
  labelKey: string;
  kind: "interactive" | "screenshot";
}

export const deskawakeWidgetPalette: WidgetThemePalette =
  deskawakeConfig.palette;

export function resolveStageTabs(screenshots: ScreenshotItem[]): StageTab[] {
  return [
    { id: "interactive", labelKey: "interactive", kind: "interactive" },
    ...screenshots.map(
      (screenshot): StageTab => ({
        id: screenshot.id,
        labelKey: screenshot.tabKey,
        kind: "screenshot",
      }),
    ),
  ];
}

export function resolveActiveTab(
  requestedTab: string,
  tabs: StageTab[],
): string {
  return tabs.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "interactive";
}

export function formatCliStatus(isOn: boolean): string {
  return isOn ? "on (idle inhibited)" : "off";
}
