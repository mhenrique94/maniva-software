<!--
  CommandSnippet.vue — comando copiável.

  Bloco `<code>` em `font-mono` do sistema e botão de cópia que delega para
  `copyCommandText` (clipboard API com fallback de seleção manual). O
  resultado é anunciado em região `aria-live="polite"` sempre presente.
-->
<template>
  <div class="desk-cmd">
    <pre class="desk-cmd__line"><code ref="codeRef" class="desk-cmd__code">{{ command }}</code></pre>
    <button type="button" class="desk-cmd__copy" @click="copy">
      {{ copyLabel }}
    </button>
    <p class="desk-cmd__feedback" aria-live="polite">{{ feedback }}</p>
  </div>
</template>

<script setup lang="ts">
import { copyCommandText } from "@util/clipboard.ts";
import { computed, ref } from "vue";
import { resolveDeskAwakeMessages } from "./messages.ts";

type CopyStatus = "copied" | "manual" | "unavailable";

const props = defineProps({
  /** Comando exibido e copiado. */
  command: { type: String, required: true },
  /** Rótulo acessível do botão de cópia. */
  copyLabel: { type: String, required: true },
  /** Idioma do feedback de cópia. */
  locale: { type: String, default: "pt-BR" },
});

const codeRef = ref<HTMLElement | null>(null);
const status = ref<CopyStatus | null>(null);

const messages = computed(() => resolveDeskAwakeMessages(props.locale));
const feedback = computed(() =>
  status.value ? messages.value.clipboard[status.value] : "",
);

async function copy(): Promise<void> {
  const result = await copyCommandText({
    text: props.command,
    codeElement: codeRef.value,
  });
  status.value = result.status;
}
</script>

<style scoped>
.desk-cmd {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.375rem;
  padding: 0.75rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-frame);
  background: var(--color-paper);
}
.desk-cmd__line {
  margin: 0;
  width: 100%;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink);
}
.desk-cmd__code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.desk-cmd__copy {
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-leaf);
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3846;
  text-align: left;
  text-decoration: underline;
  text-underline-offset: 0.2rem;
  cursor: pointer;
}
.desk-cmd__copy:hover {
  color: var(--color-leaf-hover);
}
.desk-cmd__copy:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.desk-cmd__feedback {
  min-height: 1.5em;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-muted);
}
</style>
