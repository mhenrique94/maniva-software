<!--
  DeskAwakeStage.vue — palco claro do produto.

  Abas `Interativo` + capturas configuradas, seletor de tema (`Escuro` ·
  `Claro`), clone da pílula e barra CLI com `aria-live`. A captura usa
  `<picture>` AVIF+WebP carregada sob demanda, com dimensões reservadas e
  fallback que devolve o visitante à demo interativa.
-->
<template>
  <div
    class="desk-stage"
    :style="{ '--cli-active': deskawakeWidgetPalette.cliActive }"
  >
    <div class="desk-stage__toolbar">
      <div class="stage-tabs" role="tablist">
        <button
          v-for="tab in tabs"
          :id="`stage-tab-${tab.id}`"
          :key="tab.id"
          type="button"
          role="tab"
          class="stage-tab"
          :aria-selected="active === tab.id"
          aria-controls="stage-panel"
          :tabindex="active === tab.id ? 0 : -1"
          @click="activate(tab.id)"
          @keydown.left.prevent="moveTab(-1)"
          @keydown.right.prevent="moveTab(1)"
          @keydown.home.prevent="moveTabEdge('first')"
          @keydown.end.prevent="moveTabEdge('last')"
        >
          {{ tabLabel(tab) }}
        </button>
      </div>

      <div
        v-if="active === 'interactive'"
        class="stage-theme"
        role="group"
        :aria-label="copy.themeLabel"
      >
        <span class="stage-theme__label">{{ copy.themeLabel }}</span>
        <template v-for="(option, index) in themes" :key="option.value">
          <span v-if="index > 0" class="stage-theme__dot" aria-hidden="true">·</span>
          <button
            type="button"
            class="stage-theme__option"
            :aria-pressed="theme === option.value"
            @click="setTheme(option.value)"
          >
            {{ option.label }}
          </button>
        </template>
      </div>
    </div>

    <div
      id="stage-panel"
      class="desk-stage__panel"
      role="tabpanel"
      :aria-labelledby="`stage-tab-${active}`"
      tabindex="0"
    >
      <template v-if="active === 'interactive'">
        <div class="stage-canvas" :style="{ background: themePalette.previewBg }">
          <DeskAwakePill
            :is-on="isOn"
            :theme="theme"
            :locale="locale"
            @toggle="toggle"
          />
        </div>
      </template>

      <figure v-else-if="screenshot" class="stage-shot">
        <div
          class="stage-shot__frame"
          :style="{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }"
        >
          <picture v-if="!activeFailed">
            <source :srcset="screenshot.avif" type="image/avif" />
            <img
              :src="screenshot.webp"
              :alt="shotCopy?.alt ?? ''"
              :width="screenshot.width"
              :height="screenshot.height"
              loading="lazy"
              decoding="async"
              @error="markFailed(screenshot.id)"
            />
          </picture>
          <div v-else class="stage-shot__fallback">
            <p class="stage-shot__fallback-title">
              {{ copy.screenshotFallbackTitle }}
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              @click="activate('interactive')"
            >
              {{ copy.screenshotFallbackAction }}
            </Button>
          </div>
        </div>
        <figcaption v-if="!activeFailed" class="stage-shot__caption">
          {{ shotCopy?.caption }}
        </figcaption>
      </figure>
    </div>

    <p class="stage-cli" aria-live="polite">
      <span class="stage-cli__prefix">{{ copy.cliPrefix }}</span>
      <span class="stage-cli__status" :class="{ 'is-on': isOn }">
        {{ formatCliStatus(isOn) }}
      </span>
    </p>
  </div>
</template>

<script setup lang="ts">
import { Button } from "@ui";
import { computed, ref } from "vue";
import { deskawakeConfig, type ScreenshotItem } from "../../data/deskawake.ts";
import DeskAwakePill from "./DeskAwakePill.vue";
import { resolveDeskAwakeMessages } from "./messages.ts";
import {
  deskawakeWidgetPalette,
  formatCliStatus,
  resolveActiveTab,
  resolveStageTabs,
  type StageTab,
  type StageTheme,
} from "./stageLogic.ts";

const props = defineProps({
  /** Idioma dos rótulos do palco. */
  locale: { type: String, default: "pt-BR" },
});

const tabs = resolveStageTabs(deskawakeConfig.screenshots);
const activeTab = ref("interactive");
const theme = ref<StageTheme>("dark");
const isOn = ref(false);
const failedScreenshots = ref<Record<string, boolean>>({});

const copy = computed(() => resolveDeskAwakeMessages(props.locale).stage);
const active = computed(() => resolveActiveTab(activeTab.value, tabs));
const themePalette = computed(() => deskawakeWidgetPalette[theme.value]);
const themes = computed(() => [
  { value: "dark" as StageTheme, label: copy.value.themes.dark },
  { value: "light" as StageTheme, label: copy.value.themes.light },
]);

const screenshot = computed<ScreenshotItem | null>(
  () =>
    deskawakeConfig.screenshots.find((item) => item.id === active.value) ??
    null,
);
const activeFailed = computed(() =>
  screenshot.value
    ? Boolean(failedScreenshots.value[screenshot.value.id])
    : false,
);
const shotCopy = computed(() => {
  if (!screenshot.value) return null;
  const messages = resolveDeskAwakeMessages(props.locale).screenshots;
  return {
    alt: messages[screenshot.value.altKey]?.alt ?? "",
    caption: messages[screenshot.value.captionKey]?.caption ?? "",
  };
});

function tabLabel(tab: StageTab): string {
  if (tab.kind === "interactive") return copy.value.tabs.interactive;
  return copy.value.tabs.screenshots[tab.labelKey] ?? tab.id;
}

function activate(id: string): void {
  activeTab.value = resolveActiveTab(id, tabs);
}

function moveTab(delta: number): void {
  const index = tabs.findIndex((tab) => tab.id === active.value);
  const next = tabs[(index + delta + tabs.length) % tabs.length];
  activate(next.id);
  requestAnimationFrame(() => {
    document.getElementById(`stage-tab-${next.id}`)?.focus();
  });
}

function moveTabEdge(edge: "first" | "last"): void {
  const next = edge === "first" ? tabs[0] : tabs[tabs.length - 1];
  activate(next.id);
  requestAnimationFrame(() => {
    document.getElementById(`stage-tab-${next.id}`)?.focus();
  });
}

function setTheme(next: StageTheme): void {
  theme.value = next;
}

function toggle(): void {
  isOn.value = !isOn.value;
}

function markFailed(id: string): void {
  failedScreenshots.value = { ...failedScreenshots.value, [id]: true };
}
</script>

<style scoped>
.desk-stage {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-frame);
  background: var(--color-paper-2);
  overflow: hidden;
}
.desk-stage__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  padding: 0.25rem 1rem 0;
  border-bottom: 1px solid var(--color-line);
}
.stage-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}
.stage-tab {
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--color-muted);
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;
  cursor: pointer;
}
.stage-tab[aria-selected="true"] {
  border-bottom-color: var(--color-leaf);
  color: var(--color-ink);
}
.stage-tab:hover {
  color: var(--color-ink);
}
.stage-tab:focus-visible,
.stage-theme__option:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}

.stage-theme {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}
.stage-theme__label {
  font-family: var(--font-ui);
  font-size: 0.75rem;
  line-height: 1.4;
  color: var(--color-muted);
}
.stage-theme__dot {
  color: var(--color-muted);
}
.stage-theme__option {
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-muted);
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.4;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.2rem;
  cursor: pointer;
}
.stage-theme__option[aria-pressed="true"] {
  color: var(--color-ink);
  text-decoration-color: currentColor;
}
.stage-theme__option:hover {
  color: var(--color-ink);
}

.desk-stage__panel {
  min-width: 0;
}
.stage-canvas {
  display: grid;
  place-items: center;
  min-height: 232px;
  padding: 1.5rem;
}

.stage-shot {
  margin: 0;
}
.stage-shot__frame {
  position: relative;
  width: 100%;
  background: var(--color-paper);
  overflow: hidden;
}
.stage-shot__frame picture,
.stage-shot__frame img {
  display: block;
  width: 100%;
  height: 100%;
}
.stage-shot__frame img {
  object-fit: cover;
}
.stage-shot__caption {
  padding: 0.75rem 1.125rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.4;
  color: var(--color-muted);
}
.stage-shot__fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem;
  text-align: center;
}
.stage-shot__fallback-title {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-muted);
}

.stage-cli {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  min-height: 2.75rem;
  align-items: center;
  padding: 0.375rem 1.125rem;
  background: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-bone);
}
.stage-cli__prefix {
  color: var(--color-muted-dark);
}
.stage-cli__status {
  color: var(--color-bone);
}
.stage-cli__status.is-on {
  color: var(--cli-active);
}

@media (prefers-reduced-motion: no-preference) {
  .stage-canvas {
    transition: background-color 160ms ease;
  }
}
</style>
