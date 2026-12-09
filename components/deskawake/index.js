/**
 * Barrel dos componentes da página do DeskAwake.
 *
 * A orquestração vive em `DeskAwakePage.vue`; cada faixa recebe `locale` e
 * resolve o próprio dicionário. Os seams puros (`stageLogic`, mensagens e
 * estágios do widget) ficam fora dos SFCs e são testados com `node --test`.
 */

export { default as CommandSnippet } from "./CommandSnippet.vue";
export { default as DeskAwakeBehaviorSection } from "./DeskAwakeBehaviorSection.vue";
export { default as DeskAwakeEngineeringSection } from "./DeskAwakeEngineeringSection.vue";
export { default as DeskAwakeHero } from "./DeskAwakeHero.vue";
export { default as DeskAwakeInstallSection } from "./DeskAwakeInstallSection.vue";
export { default as DeskAwakeMark } from "./DeskAwakeMark.vue";
export { default as DeskAwakePage } from "./DeskAwakePage.vue";
export { default as DeskAwakePill } from "./DeskAwakePill.vue";
export { default as DeskAwakeStage } from "./DeskAwakeStage.vue";
export { resolveDeskAwakeMessages } from "./messages.ts";
export { default as StoreBadge } from "./StoreBadge.vue";
export {
  deskawakeWidgetPalette,
  formatCliStatus,
  resolveActiveTab,
  resolveStageTabs,
} from "./stageLogic.ts";
