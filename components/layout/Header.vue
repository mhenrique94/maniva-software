<!--
  Header.vue — navegação do Arco Botânico F3.

  Copa verde fixa de 72px sobre `canopy`, fio inferior `canopy-line`, marca
  com símbolo "Corte" + wordmark. Quatro itens (`Início`, `Serviços`,
  `Soluções ▾`, `Como trabalhamos`), sendo `Soluções` um disclosure WAI-ARIA
  (`hover` + clique + teclado + `Esc` + clique fora) que resolve os produtos
  pela fonte única `data/solutions.ts`; CTA de WhatsApp na variante `canopy`.
  No phone, menu full-screen `canopy-panel` com os produtos já visíveis e
  indentados sob `Soluções`. Em `/deskawake/en`, rótulos e wa.me em inglês.
  Sem blur e sem sombra.
-->
<template>
  <header class="maniva-header">
    <div class="maniva-header__inner">
      <a
        :href="brandHref"
        class="maniva-brand"
        @click="onAnchor"
      >
        <LogoMark :size="28" />
        <span class="maniva-brand__wordmark">
          <span class="maniva-brand__name">Maniva</span>
          <span class="maniva-brand__software">Software</span>
        </span>
      </a>

      <nav class="maniva-nav" :aria-label="copy.primaryNavLabel">
        <ul>
          <li v-for="item in resolvedNav" :key="item.id">
            <div
              v-if="item.type === 'menu'"
              :ref="setSolutionsRoot"
              class="maniva-nav__menu"
              @mouseenter="openSolutionsHover"
              @mouseleave="scheduleSolutionsHoverClose"
              @keydown.esc.prevent.stop="closeSolutions({ restoreFocus: true })"
              @focusout="onSolutionsFocusOut"
            >
              <button
                :ref="setSolutionsButton"
                type="button"
                class="maniva-nav__link maniva-nav__trigger"
                :class="{ 'maniva-nav__link--active': item.active }"
                :aria-expanded="solutionsOpen ? 'true' : 'false'"
                :aria-controls="solutionsPanelId"
                @click="toggleSolutions"
                @keydown.down.prevent="onSolutionsArrow('first')"
                @keydown.up.prevent="onSolutionsArrow('last')"
              >
                {{ item.label }}
                <Icon
                  name="caret-down"
                  :size="14"
                  class="maniva-nav__caret"
                  aria-hidden="true"
                />
              </button>

              <div
                v-show="solutionsOpen"
                :id="solutionsPanelId"
                class="maniva-nav__dropdown"
                role="group"
                :aria-label="copy.solutionsMenuLabel"
                @keydown.down.prevent="moveSolutionsFocus(1)"
                @keydown.up.prevent="moveSolutionsFocus(-1)"
              >
                <div class="maniva-nav__panel">
                  <a
                    v-for="child in item.children"
                    :key="child.id"
                    :href="child.href"
                    class="maniva-nav__panel-link"
                    :aria-current="child.active ? 'page' : null"
                    :title="child.description"
                  >
                    <span class="maniva-nav__panel-kicker">
                      {{ child.kicker }}
                    </span>
                    <span class="maniva-nav__panel-name">
                      {{ child.label }}
                      <Icon name="arrow-right" :size="14" aria-hidden="true" />
                    </span>
                    <span class="maniva-nav__panel-summary">
                      {{ child.summary }}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <a
              v-else
              :href="item.href"
              class="maniva-nav__link"
              :class="{ 'maniva-nav__link--active': item.active }"
              :aria-current="currentNavId === item.id ? currentNavValue : null"
              @click="onAnchor"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>

      <Button
        as="a"
        :href="ctaHref"
        variant="canopy"
        size="sm"
        leading-icon="whatsapp"
        target="_blank"
        rel="noopener"
        class="maniva-header__cta"
        @click="trackCta('header_cta', 'all')"
      >
        {{ copy.headerCtaLabel }}
      </Button>

      <button
        ref="burgerRef"
        type="button"
        class="maniva-burger"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="maniva-menu-panel"
        :aria-label="menuOpen ? copy.closeMenuLabel : copy.openMenuLabel"
        @click="toggleMenu"
      >
        <span class="maniva-burger__bar" aria-hidden="true" />
        <span class="maniva-burger__bar" aria-hidden="true" />
      </button>
    </div>

    <Transition name="maniva-menu">
      <div
        v-if="menuOpen"
        id="maniva-menu-panel"
        ref="menuRef"
        class="maniva-menu-panel"
        tabindex="-1"
      >
        <nav class="maniva-menu-panel__nav" :aria-label="copy.mobileMenuLabel">
          <template v-for="item in resolvedNav" :key="item.id">
            <div
              v-if="item.type === 'menu'"
              class="maniva-menu-panel__group"
              role="group"
              :aria-label="copy.solutionsMenuLabel"
            >
              <p class="maniva-menu-panel__group-label">{{ item.label }}</p>
              <a
                v-for="child in item.children"
                :key="child.id"
                :href="child.href"
                class="maniva-menu-panel__link maniva-menu-panel__link--child"
                :aria-current="child.active ? 'page' : null"
                :title="child.description"
                @click="onAnchor"
              >
                <span class="maniva-menu-panel__child-label">{{ child.label }}</span>
                <span class="maniva-menu-panel__summary">{{ child.summary }}</span>
              </a>
            </div>
            <a
              v-else
              :href="item.href"
              class="maniva-menu-panel__link"
              :aria-current="currentNavId === item.id ? currentNavValue : null"
              @click="onAnchor"
            >
              {{ item.label }}
            </a>
          </template>
        </nav>
        <div class="maniva-menu-panel__foot">
          <Button
            as="a"
            :href="ctaHref"
            variant="primary"
            full
            leading-icon="whatsapp"
            target="_blank"
            rel="noopener"
            @click="trackCta('header_cta', 'all')"
          >
            {{ copy.headerCtaLabel }}
          </Button>
          <a class="maniva-menu-panel__email" :href="`mailto:${company.email}`">
            {{ company.email }}
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { Button, Icon } from "@ui";
import LogoMark from "@layout/LogoMark.vue";
import { company } from "@layout/footer.js";
import { headerCta, navLinks, resolveNav, spyTargets } from "@layout/nav.js";
import { waLink } from "@layout/whatsapp.js";
import { trackCta } from "@util/ctaActions";
import { anchorIdOf } from "@util/scroll.js";
import { DEFAULT_HEADER_HEIGHT } from "../../composables/scrollSpyLogic.js";
import { useScrollSpy } from "../../composables/useScrollSpy.ts";
import {
  getShellCopy,
  getShellWaHref,
  isHomePath,
  resolveShellLocale,
} from "./shellI18n.ts";

const pageContext = usePageContext();
const pathname = computed(() => pageContext?.urlPathname ?? "/");
const locale = computed(() => resolveShellLocale(pathname.value));
const copy = computed(() => getShellCopy(locale.value));
const onHome = computed(() => isHomePath(pathname.value));
const brandHref = computed(() => (onHome.value ? "#inicio" : "/"));

/* Posição de rolagem: só alimenta o estado visual do header. */
const menuOpen = ref(false);
const burgerRef = ref<HTMLButtonElement | null>(null);
const menuRef = ref<HTMLElement | null>(null);
/** `aria-current` de clique só após ação (sem ruído em scroll passivo). */
const ariaCurrentId = ref<string | null>(null);

const ctaHref = computed(() =>
  getShellWaHref(locale.value, waLink(headerCta.message)),
);

function headerHeight() {
  const el = document.querySelector(".maniva-header");
  return el ? el.getBoundingClientRect().height : DEFAULT_HEADER_HEIGHT;
}

const { activeId, forceActive, release } = useScrollSpy(spyTargets(navLinks), {
  headerHeight,
  enabled: onHome,
});

const resolvedNav = computed(() =>
  resolveNav({
    links: navLinks,
    currentId: activeId.value,
    pathname: pathname.value,
    locale: locale.value,
  }),
);

const currentNavId = computed(() => ariaCurrentId.value);
const currentNavValue = "location";

/* ---------------------------------------------------------------------------
 * Disclosure `Soluções` (desktop): hover + clique fixado (`pinned`), fecha
 * com Escape, clique fora, `focusout` para fora do grupo e troca de rota.
 * ------------------------------------------------------------------------ */
const solutionsHoverOpen = ref(false);
const solutionsPinnedOpen = ref(false);
const solutionsOpen = computed(
  () => solutionsHoverOpen.value || solutionsPinnedOpen.value,
);
const solutionsRootRef = ref<HTMLElement | null>(null);
const solutionsButtonRef = ref<HTMLButtonElement | null>(null);
const solutionsPanelId = "maniva-solutions-panel";
let solutionsHoverTimer: ReturnType<typeof setTimeout> | null = null;

/* Function refs: o disclosure vive dentro de `v-for` (ref simples vira array). */
function setSolutionsRoot(el: unknown) {
  solutionsRootRef.value = el instanceof HTMLElement ? el : null;
}

function setSolutionsButton(el: unknown) {
  solutionsButtonRef.value = el instanceof HTMLButtonElement ? el : null;
}

function cancelSolutionsHoverClose() {
  if (solutionsHoverTimer) {
    clearTimeout(solutionsHoverTimer);
    solutionsHoverTimer = null;
  }
}

function openSolutionsHover() {
  cancelSolutionsHoverClose();
  solutionsHoverOpen.value = true;
}

function scheduleSolutionsHoverClose() {
  cancelSolutionsHoverClose();
  solutionsHoverTimer = setTimeout(() => {
    solutionsHoverOpen.value = false;
  }, 150);
}

function closeSolutions({ restoreFocus = false } = {}) {
  cancelSolutionsHoverClose();
  solutionsHoverOpen.value = false;
  solutionsPinnedOpen.value = false;
  if (restoreFocus) solutionsButtonRef.value?.focus();
}

function toggleSolutions() {
  cancelSolutionsHoverClose();
  if (solutionsPinnedOpen.value) {
    closeSolutions();
    return;
  }
  solutionsPinnedOpen.value = true;
}

function solutionsLinks(): HTMLAnchorElement[] {
  const root = solutionsRootRef.value;
  if (!root) return [];
  return Array.from(root.querySelectorAll<HTMLAnchorElement>("a"));
}

function focusSolutionsLink(direction: "first" | "last") {
  const links = solutionsLinks();
  if (links.length === 0) return;
  (direction === "first" ? links[0] : links[links.length - 1]).focus();
}

function onSolutionsArrow(direction: "first" | "last") {
  cancelSolutionsHoverClose();
  solutionsPinnedOpen.value = true;
  void nextTick(() => focusSolutionsLink(direction));
}

function moveSolutionsFocus(step: 1 | -1) {
  const links = solutionsLinks();
  if (links.length === 0) return;
  const index = links.indexOf(document.activeElement as HTMLAnchorElement);
  if (index === -1) {
    links[0].focus();
    return;
  }
  const next = (index + step + links.length) % links.length;
  links[next].focus();
}

function onSolutionsFocusOut(event: FocusEvent) {
  if (!solutionsOpen.value) return;
  const next = event.relatedTarget as Node | null;
  if (!next || !solutionsRootRef.value?.contains(next)) {
    closeSolutions();
  }
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!solutionsOpen.value) return;
  const root = solutionsRootRef.value;
  if (root && !root.contains(event.target as Node)) {
    closeSolutions();
  }
}

/* ---------------------------------------------------------------------------
 * Navegação por âncoras com scroll spy.
 * ------------------------------------------------------------------------ */
const SCROLL_END_FALLBACK_MS = 3000;

function prefersReducedMotion() {
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
  );
}

/** `scrollend` (Baseline set/2025) ou timeout de 3s como rede de segurança. */
function waitScrollEnd(signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if ("onscrollend" in window) {
      window.addEventListener("scrollend", () => resolve(), {
        once: true,
        signal,
      });
    }
    const timer = setTimeout(() => resolve(), SCROLL_END_FALLBACK_MS);
    signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
  });
}

/** Foco pós-scroll: novo clique cancela pendência (scrollend é `once`). */
let abortFocus: AbortController | null = null;

async function moveFocusToSection(id: string) {
  const signal = new AbortController();
  abortFocus = signal;
  await waitScrollEnd(signal.signal);
  if (signal.signal.aborted) return;
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
}

let clickCount = 0;

/**
 * Correção pós-scrollend: se o alvo se moveu durante a animação
 * (imagens async, fontes, lazy sections), re-snapa suavemente usando a mesma
 * fonte de verdade do hash nativo (scroll-margin-top).
 */
function correctScrollPosition(target: HTMLElement, behavior: ScrollBehavior) {
  const headerBottom = headerHeight();
  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const expected = targetTop - headerBottom;
  if (Math.abs(window.scrollY - expected) > 0.5) {
    window.scrollTo({ top: expected, behavior });
  }
}

/** Clique em âncora: força a seção ativa e move o foco para ela. */
async function onAnchor(event: Event) {
  const href = (event.currentTarget as HTMLAnchorElement).getAttribute("href");
  const id = anchorIdOf(href);
  if (!id) return;
  event.preventDefault();
  if (menuOpen.value) closeMenu();
  if (solutionsOpen.value) closeSolutions();
  forceActive(id);
  ariaCurrentId.value = id;
  if (typeof history.replaceState === "function") {
    history.replaceState(null, "", href);
  }
  const behavior = prefersReducedMotion() ? "instant" : "smooth";
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior, block: "start" });
  const seq = ++clickCount;
  await moveFocusToSection(id);
  if (seq === clickCount && target) {
    correctScrollPosition(target, behavior);
    release();
  }
}

function menuFocusables(): HTMLElement[] {
  const root = menuRef.value;
  if (!root) return [];
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.getClientRects().length > 0);
}

async function closeMenu({ restoreFocus = false } = {}) {
  menuOpen.value = false;
  if (restoreFocus) {
    await nextTick();
    burgerRef.value?.focus();
  }
}

async function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  if (menuOpen.value) {
    await nextTick();
    const first = menuFocusables()[0];
    if (first) first.focus();
    else menuRef.value?.focus();
  }
}

function onGlobalKey(event: KeyboardEvent) {
  if (!menuOpen.value) return;
  if (event.key === "Escape") {
    void closeMenu({ restoreFocus: true });
    return;
  }
  if (event.key !== "Tab") return;

  const root = menuRef.value;
  if (!root) return;
  const focusables = menuFocusables();
  if (focusables.length === 0) {
    event.preventDefault();
    root.focus();
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (
    !active ||
    !root.contains(active) ||
    !focusables.includes(active)
  ) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }
  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("keydown", onGlobalKey);
  document.addEventListener("pointerdown", onDocumentPointerDown);
}

/**
 * Publica a altura real do header em `--maniva-header-height` para o
 * `scroll-margin-top` das seções.
 */
function syncHeaderScrollOffset() {
  document.documentElement.style.setProperty(
    "--maniva-header-height",
    `${Math.ceil(headerHeight())}px`,
  );
}

let headerObserver: ResizeObserver | null = null;
if (typeof document !== "undefined") {
  onMounted(() => {
    syncHeaderScrollOffset();
    const el = document.querySelector(".maniva-header");
    if (typeof ResizeObserver !== "undefined" && el) {
      headerObserver = new ResizeObserver(syncHeaderScrollOffset);
      headerObserver.observe(el);
    }
  });
  onUnmounted(() => {
    headerObserver?.disconnect();
    headerObserver = null;
  });
}

onUnmounted(() => {
  cancelSolutionsHoverClose();
  if (typeof document !== "undefined") {
    document.removeEventListener("keydown", onGlobalKey);
    document.removeEventListener("pointerdown", onDocumentPointerDown);
  }
  if (abortFocus) abortFocus.abort();
});

/* Navegação client-side: fecha os menus ao trocar de rota. */
watch(pathname, () => {
  if (menuOpen.value) void closeMenu();
  closeSolutions();
});
</script>

<style scoped>
.maniva-header {
  position: fixed;
  inset-inline: 0;
  top: 0;
  z-index: 50;
  height: 4.5rem;
  background-color: var(--color-canopy);
  border-bottom: 1px solid var(--color-canopy-line);
}
.maniva-header__inner {
  width: min(100% - 3rem, 1280px);
  height: 100%;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}
@media (min-width: 640px) {
  .maniva-header__inner {
    width: min(100% - 6rem, 1280px);
  }
}
@media (min-width: 1024px) {
  .maniva-header__inner {
    width: min(100% - 10rem, 1280px);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
  }
}
@media (1024px <= width < 1200px) {
  .maniva-header__inner {
    grid-template-columns: auto 1fr auto;
  }
}

.maniva-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex: none;
  min-height: 2.75rem;
  color: var(--color-ink);
  text-decoration: none;
}
.maniva-brand:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.maniva-brand__wordmark {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  line-height: 1;
}
.maniva-brand__name {
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 400;
  letter-spacing: -0.01em;
}
.maniva-brand__software {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-canopy-muted);
}

.maniva-nav {
  display: none;
}
.maniva-nav ul {
  display: flex;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}
.maniva-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.375rem 0.75rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-canopy-muted);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 150ms ease;
}
.maniva-nav__link:hover {
  color: var(--color-ink);
  box-shadow: inset 0 -2px 0 var(--color-canopy-leaf);
}
.maniva-nav__link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.maniva-nav__link--active {
  color: var(--color-ink);
  box-shadow: inset 0 -2px 0 var(--color-canopy-leaf);
}
.maniva-nav__caret {
  margin-inline-start: 0.375rem;
  transition: transform 150ms ease;
}
.maniva-nav__trigger[aria-expanded="true"] .maniva-nav__caret {
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: reduce) {
  .maniva-nav__caret {
    transition: none;
  }
}

/* Disclosure desktop: painel vertical plano sob a copa. */
.maniva-nav__menu {
  position: relative;
  display: inline-flex;
}
.maniva-nav__dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  z-index: 51;
  padding-top: 6px;
  transform: translateX(-50%);
}
.maniva-nav__panel {
  display: flex;
  flex-direction: column;
  min-width: 19rem;
  background-color: var(--color-canopy-panel);
  border: 1px solid var(--color-canopy-line);
  border-top: 3px solid var(--color-canopy-leaf);
  border-radius: 0;
}
.maniva-nav__panel-link {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 0.75rem;
  padding: 0.75rem 1.125rem;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--color-canopy-line);
  transition: background-color 150ms ease;
}
.maniva-nav__panel-link:last-child {
  border-bottom: none;
}
.maniva-nav__panel-link:hover {
  background-color: var(--color-canopy);
}
.maniva-nav__panel-link:hover .maniva-nav__panel-name {
  color: var(--color-canopy-leaf);
}
.maniva-nav__panel-link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: calc(-1 * var(--focus-width));
}
.maniva-nav__panel-kicker {
  grid-column: 1;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--color-canopy-muted);
}
.maniva-nav__panel-name {
  grid-column: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-ui);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.2;
  transition: color 150ms ease;
}
.maniva-nav__panel-summary {
  grid-column: 1 / -1;
  margin-top: 0.375rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.4;
  color: var(--color-canopy-muted);
}
@media (prefers-reduced-motion: reduce) {
  .maniva-nav__panel-link,
  .maniva-nav__panel-name {
    transition: none;
  }
}

.maniva-header__cta {
  display: none;
}

.maniva-burger {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 48px;
  height: 48px;
  margin-inline-start: auto;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  color: var(--color-ink);
}
.maniva-burger:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.maniva-burger__bar {
  width: 24px;
  height: 1.5px;
  background: currentColor;
}
@media (prefers-reduced-motion: no-preference) {
  .maniva-burger__bar {
    transition: transform 150ms ease;
  }
}
@media (prefers-reduced-motion: reduce) {
  .maniva-burger__bar {
    transition: none;
  }
}
.maniva-burger[aria-expanded="true"] .maniva-burger__bar:first-child {
  transform: translateY(3.75px) rotate(45deg);
}
.maniva-burger[aria-expanded="true"] .maniva-burger__bar:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

@media (width >= 1024px) {
  .maniva-brand {
    grid-column: 1;
    justify-self: start;
  }
  .maniva-nav {
    display: flex;
    grid-column: 2;
    justify-self: center;
    align-self: stretch;
    align-items: center;
  }
  .maniva-nav ul {
    height: 100%;
  }
  .maniva-nav li {
    display: flex;
  }
  .maniva-nav__link {
    height: 100%;
  }
  .maniva-header__cta {
    display: inline-flex;
    grid-column: 3;
    justify-self: end;
  }
  .maniva-burger {
    display: none;
  }
}

/* Menu full-screen: links grandes, produtos indentados, CTA e contato. */
.maniva-menu-panel {
  position: fixed;
  inset: 4.5rem 0 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 2rem 1.5rem calc(2rem + env(safe-area-inset-bottom));
  background-color: var(--color-canopy-panel);
  overflow-y: auto;
  overscroll-behavior: contain;
}
.maniva-menu-panel__nav {
  display: flex;
  flex-direction: column;
  margin-block: auto;
}
.maniva-menu-panel__link {
  display: flex;
  align-items: center;
  min-height: 3.5rem;
  padding-block: 0.5rem;
  font-family: var(--font-display);
  font-size: 1.75rem;
  line-height: 1.1;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--color-canopy-line);
}
.maniva-menu-panel__link[aria-current="location"] {
  color: var(--color-canopy-leaf);
}
.maniva-menu-panel__link[aria-current="page"] {
  color: var(--color-canopy-leaf);
}
.maniva-menu-panel__link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.maniva-menu-panel__group {
  display: flex;
  flex-direction: column;
}
.maniva-menu-panel__group-label {
  margin: 0;
  padding-block: 1.125rem 0.375rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--color-canopy-muted);
}
.maniva-menu-panel__link--child {
  min-height: 3rem;
  padding-inline-start: 1.5rem;
  font-size: 1.5rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  text-align: center;
}
.maniva-menu-panel__summary {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--color-canopy-muted);
}
.maniva-menu-panel__foot {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 2rem;
}
.maniva-menu-panel__email {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  color: var(--color-canopy-muted);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}

@media (prefers-reduced-motion: no-preference) {
  .maniva-menu-enter-active,
  .maniva-menu-leave-active {
    transition: opacity 180ms ease;
  }
  .maniva-menu-enter-from,
  .maniva-menu-leave-to {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .maniva-menu-enter-active,
  .maniva-menu-leave-active {
    transition: none;
  }
}
@media (width >= 1024px) {
  .maniva-menu-panel {
    display: none;
  }
}
</style>
