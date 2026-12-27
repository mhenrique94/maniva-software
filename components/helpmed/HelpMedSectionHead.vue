<!--
  HelpMedSectionHead.vue — cabeçalho 6/6 das faixas de /helpmed.

  Label, título e lead em duas colunas no desktop (texto à esquerda, lead à
  direita), com tom claro ou `on-dark` para a faixa `ink`. Centraliza o grid e
  o espaçamento para as três seções de conteúdo da página.
-->
<template>
  <div class="helpmed-head" :class="{ 'helpmed-head--stack': layout === 'stack' }">
    <div class="helpmed-head__main">
      <p
        class="t-label"
        :class="{ 'helpmed-head__label--on-dark': tone === 'dark' }"
      >
        {{ label }}
      </p>
      <Typography
        type="heading"
        level="2"
        :tone="tone === 'dark' ? 'on-dark' : 'primary'"
        class="helpmed-head__title"
        :style="{ maxWidth: titleWidth }"
      >
        {{ title }}
      </Typography>
    </div>
    <Typography
      type="body"
      level="lg"
      :tone="tone === 'dark' ? 'on-dark' : 'secondary'"
      class="helpmed-head__lead"
      :class="{ 'helpmed-head__lead--on-dark': tone === 'dark' }"
      :style="{ maxWidth: leadWidth }"
    >
      {{ lead }}
    </Typography>
  </div>
</template>

<script setup lang="ts">
import { Typography } from "@ui";

withDefaults(
  defineProps<{
    label: string;
    title: string;
    lead: string;
    tone?: "light" | "dark";
    titleWidth?: string;
    leadWidth?: string;
    layout?: "split" | "stack";
  }>(),
  {
    tone: "light",
    titleWidth: "30ch",
    leadWidth: "46ch",
    layout: "split",
  },
);
</script>

<style scoped>
.helpmed-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.25rem, 4vw, 3.75rem);
}
.helpmed-head__title {
  margin-top: 1.125rem;
}
.helpmed-head__label--on-dark,
.helpmed-head__lead--on-dark {
  color: var(--color-muted-dark);
}
@media (width >= 1024px) {
  .helpmed-head {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: end;
    gap: 1.5rem;
  }
  .helpmed-head__main {
    grid-column: span 6;
  }
  .helpmed-head__lead {
    grid-column: 7 / -1;
  }
  .helpmed-head--stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    margin-bottom: 0;
  }
  .helpmed-head--stack .helpmed-head__lead {
    margin-top: clamp(2rem, 3vw, 2.75rem);
  }
}
</style>
