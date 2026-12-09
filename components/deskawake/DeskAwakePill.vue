<!--
  DeskAwakePill.vue — clone único da pílula real do DeskAwake.

  Marca, nome, switch `OFF ↔ ON` e botão `≡` com popover espelhando o menu
  real do Plasmoid. Cores vêm da paleta do produto (temas Escuro/Claro),
  o switch é um `role="switch"` controlado pelo pai e o popover fecha por
  `Escape`, clique fora ou escolha de item.
-->
<template>
  <div
    ref="rootRef"
    class="desk-pill"
    :data-theme="theme"
    :style="paletteStyle"
  >
    <DeskAwakeMark class="desk-pill__mark" :size="27" />
    <span class="desk-pill__name">{{ copy.pill.appName }}</span>

    <button
      type="button"
      role="switch"
      class="desk-switch"
      :aria-checked="isOn"
      :aria-label="copy.pill.toggleLabel"
      @click="emit('toggle')"
    >
      <span class="desk-switch__knob" aria-hidden="true" />
    </button>

    <button
      ref="menuButtonRef"
      type="button"
      class="desk-pill__menu"
      :aria-label="copy.pill.menuLabel"
      aria-haspopup="menu"
      :aria-expanded="menuOpen"
      aria-controls="deskawake-popover"
      @click="toggleMenu"
    >
      <span class="desk-pill__hamburger" aria-hidden="true">
        <span /><span /><span />
      </span>
    </button>

    <div
      v-if="menuOpen"
      id="deskawake-popover"
      ref="popoverRef"
      class="desk-popover"
      role="menu"
      :aria-label="copy.pill.menuLabel"
    >
      <template v-for="item in menuItems" :key="item.id">
        <div
          v-if="item.separator"
          class="desk-popover__separator"
          role="separator"
        />
        <button
          type="button"
          class="desk-popover__item"
          role="menuitem"
          @click="choose(item.id)"
        >
          {{ item.label }}
        </button>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import DeskAwakeMark from "./DeskAwakeMark.vue";
import { resolveDeskAwakeMessages } from "./messages.ts";
import { deskawakeWidgetPalette, type StageTheme } from "./stageLogic.ts";

interface MenuItem {
  id: string;
  label: string;
  separator?: boolean;
}

const props = defineProps({
  /** Estado do switch controlado pelo palco. */
  isOn: { type: Boolean, default: false },
  /** Tema visual da pílula: dark | light. */
  theme: { type: String, default: "dark" },
  /** Idioma dos rótulos e do popover. */
  locale: { type: String, default: "pt-BR" },
});

const emit = defineEmits(["toggle"]);

const rootRef = ref<HTMLElement | null>(null);
const menuButtonRef = ref<HTMLElement | null>(null);
const popoverRef = ref<HTMLElement | null>(null);
const menuOpen = ref(false);

const copy = computed(() => resolveDeskAwakeMessages(props.locale).stage);
const palette = computed(
  () =>
    deskawakeWidgetPalette[props.theme as StageTheme] ??
    deskawakeWidgetPalette.dark,
);

const paletteStyle = computed(() => ({
  "--pill-surface": palette.value.pillBg,
  "--pill-ink": palette.value.text,
  "--switch-on": palette.value.switchOn,
  "--switch-off": palette.value.switchOff,
  "--pill-knob": palette.value.knob,
}));

const menuItems = computed<MenuItem[]>(() => [
  {
    id: "toggle",
    label: props.isOn ? copy.value.pill.stateOn : copy.value.pill.stateOff,
  },
  ...copy.value.pill.popoverItems.map((item) => ({
    ...item,
    separator: item.id === "configure",
  })),
]);

async function toggleMenu(): Promise<void> {
  if (menuOpen.value) {
    closeMenu();
    return;
  }
  menuOpen.value = true;
  await nextTick();
  popoverRef.value?.querySelector<HTMLElement>("[role='menuitem']")?.focus();
}

function closeMenu(restoreFocus = false): void {
  menuOpen.value = false;
  if (restoreFocus) menuButtonRef.value?.focus();
}

function choose(id: string): void {
  if (id === "toggle") emit("toggle");
  closeMenu(true);
}

function onPointerDown(event: PointerEvent): void {
  if (!menuOpen.value) return;
  const target = event.target as Node | null;
  if (rootRef.value && target && !rootRef.value.contains(target)) {
    closeMenu();
  }
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === "Escape" && menuOpen.value) {
    event.preventDefault();
    closeMenu(true);
  }
}

onMounted(() => {
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  document.removeEventListener("pointerdown", onPointerDown);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<style scoped>
.desk-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: 240px;
  height: 60px;
  padding-inline: 10px;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--pill-ink) 22%, transparent);
  border-radius: 15px;
  background: var(--pill-surface);
  color: var(--pill-ink);
  font-family: var(--font-ui);
}
.desk-pill__mark {
  flex: none;
  color: var(--pill-ink);
}
.desk-pill__name {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.desk-switch {
  position: relative;
  flex: none;
  margin-left: auto;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--switch-off);
  cursor: pointer;
}
.desk-switch[aria-checked="true"] {
  background: var(--switch-on);
}
.desk-switch__knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--pill-knob);
  transform: translateX(0);
}
.desk-switch[aria-checked="true"] .desk-switch__knob {
  transform: translateX(16px);
}
.desk-switch:focus-visible,
.desk-pill__menu:focus-visible {
  outline: 2px solid var(--pill-ink);
  outline-offset: 2px;
}

.desk-pill__menu {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--pill-ink);
  cursor: pointer;
}
.desk-pill__menu:hover {
  background: color-mix(in srgb, var(--pill-ink) 10%, transparent);
}
.desk-pill__hamburger {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 14px;
  height: 10px;
}
.desk-pill__hamburger span {
  display: block;
  width: 100%;
  height: 2px;
  border-radius: 1px;
  background: currentColor;
}

.desk-popover {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 20;
  min-width: 222px;
  padding: 4px;
  border: 1px solid color-mix(in srgb, var(--pill-ink) 24%, transparent);
  border-radius: 8px;
  background: var(--pill-surface);
  color: var(--pill-ink);
}
.desk-popover__item {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 36px;
  padding: 0 10px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: inherit;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}
.desk-popover__item:hover,
.desk-popover__item:focus-visible {
  background: color-mix(in srgb, var(--pill-ink) 12%, transparent);
  outline: none;
}
.desk-popover__separator {
  height: 1px;
  margin: 4px 6px;
  background: color-mix(in srgb, var(--pill-ink) 20%, transparent);
}

@media (prefers-reduced-motion: no-preference) {
  .desk-switch,
  .desk-switch__knob {
    transition:
      background-color 120ms ease,
      transform 120ms ease;
  }
}
@media (prefers-reduced-motion: reduce) {
  .desk-switch,
  .desk-switch__knob {
    transition: none;
  }
  .desk-switch[aria-checked="true"] .desk-switch__knob {
    transform: translateX(16px);
  }
}
</style>
