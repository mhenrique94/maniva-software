<!--
  StatementMoment.vue — word-highlight acessível.

  O texto inteiro está no HTML (SSR): sem JS, todas as palavras ficam em
  tinta cheia. Com JS (`html.mo-js`, marcado antes do paint), as palavras
  ainda não alcançadas ficam em `muted` e voltam a `ink` conforme a seção
  cruza a tela. A palavra de acento (`raiz`) recebe `leaf`. Reduced motion:
  tudo em tinta.

  `tone="on-light"` (default) usa `ink`/`muted`/`leaf`; `tone="on-dark"`
  usa `bone`/`muted-dark`/`leaf-light` para a faixa `ink` da home.
-->
<template>
  <h2
    ref="headingRef"
    class="mo-wh__text"
    :class="tone === 'on-dark' ? 'mo-wh__text--dark' : 'mo-wh__text--light'"
  >
    <template v-for="(word, index) in words" :key="index">
      <span
        class="mo-wh__word"
        :class="{ 'is-on': index < activeCount }"
      ><strong v-if="word.accent" class="mo-wh__accent">{{ word.text }}</strong><template v-else>{{ word.text }}</template></span>{{ index < words.length - 1 ? " " : "" }}
    </template>
  </h2>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from "vue";
import { highlightCount } from "./statementMoment.js";

const props = defineProps({
  /** Texto completo do statement. */
  text: { type: String, required: true },
  /** Palavra que recebe a cor de folha. */
  accentWord: { type: String, default: null },
  /** Superfície de destino: `on-light` (paper) ou `on-dark` (ink). */
  tone: {
    type: String,
    default: "on-light",
    validator: (value: string) => ["on-light", "on-dark"].includes(value),
  },
});

/** Split determinístico: SSR e client renderizam os mesmos spans. */
const words = props.text
  .split(/\s+/)
  .filter(Boolean)
  .map((raw) => {
    const clean = raw.replace(/[^\p{L}\p{N}-]/gu, "").toLowerCase();
    return {
      text: raw,
      accent: Boolean(
        props.accentWord && clean === props.accentWord.toLowerCase(),
      ),
    };
  });

/** SSR entrega todas as palavras em tinta cheia (fallback sem JS). */
const activeCount = ref(words.length);
const headingRef = ref<HTMLElement | null>(null);

let frame = 0;

function update() {
  frame = 0;
  const el = headingRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  activeCount.value = highlightCount({
    top: rect.top,
    height: rect.height,
    viewportHeight: window.innerHeight,
    wordCount: words.length,
  });
}

function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(update);
}

onMounted(() => {
  const reduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  )?.matches;
  if (reduced) {
    activeCount.value = words.length;
    return;
  }
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<style scoped>
.mo-wh__text {
  max-width: 1100px;
  margin-top: 1.5rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.5rem, 4.5vw, 4.5rem);
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-wrap: pretty;
  color: var(--mo-wh-ink);
}

/* Cada tom troca a tríade usada pelo fallback, pelo word-highlight e pelo
   reduced motion, sem duplicar seletores. */
.mo-wh__text--light {
  --mo-wh-ink: var(--color-ink);
  --mo-wh-muted: var(--color-muted);
  --mo-wh-accent: var(--color-leaf);
}
.mo-wh__text--dark {
  --mo-wh-ink: var(--color-bone);
  --mo-wh-muted: var(--color-muted-dark);
  --mo-wh-accent: var(--color-leaf-light);
}

/* Fallback sem JS: tudo em tinta cheia. */
.mo-wh__word {
  color: var(--mo-wh-ink);
}

/* Com JS, o texto começa em muted e ganha tinta ao entrar. */
:global(html.mo-js .mo-wh__word) {
  color: var(--mo-wh-muted);
  transition: color 200ms linear;
}
:global(html.mo-js .mo-wh__word.is-on) {
  color: var(--mo-wh-ink);
}
/* A palavra de acento segue o estado da palavra que a contém. */
.mo-wh__accent {
  font-weight: 400;
  color: var(--mo-wh-accent);
}
:global(html.mo-js .mo-wh__word.is-on .mo-wh__accent) {
  color: var(--mo-wh-accent);
}
:global(html.mo-js .mo-wh__word:not(.is-on) .mo-wh__accent) {
  color: var(--mo-wh-muted);
}

@media (prefers-reduced-motion: reduce) {
  :global(html.mo-js .mo-wh__word) {
    color: var(--mo-wh-ink);
    transition: none;
  }
  :global(html.mo-js .mo-wh__accent) {
    color: var(--mo-wh-accent);
  }
}
</style>
