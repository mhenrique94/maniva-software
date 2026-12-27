<!--
  SectionRail.vue — legenda de base das faixas da Home e de /helpmed.

  Fio de 1px, nota opcional à esquerda e âncora real da próxima seção à
  direita. No desktop fecha a faixa; abaixo de 1024px fica oculta ou mostra
  só a nota (exceção de Serviços, que preserva a nota no telefone).
-->
<template>
  <div :class="classes">
    <p v-if="note" class="section-rail__note">{{ note }}</p>
    <a class="section-rail__next" :href="nextHref">{{ nextLabel }}</a>
  </div>
</template>

<script setup lang="ts">
import { sectionRailClasses } from "@ui/sectionRail.js";

const props = withDefaults(
  defineProps<{
    /** Nota à esquerda (opcional). */
    note?: string;
    /** Destino real da âncora. */
    nextHref: string;
    /** Rótulo da âncora, incluindo a seta. */
    nextLabel: string;
    /** Comportamento abaixo de 1024px: oculta ou só a nota. */
    mobile?: "hidden" | "note";
    /** Superfície de destino: clara ou escura. */
    tone?: "light" | "dark";
  }>(),
  {
    note: "",
    mobile: "hidden",
    tone: "light",
  },
);

const classes = sectionRailClasses({
  tone: props.tone,
  mobile: props.mobile,
}).classes;
</script>

<style scoped>
.section-rail {
  display: none;
}

@media (width < 1024px) {
  .section-rail--mobile-note {
    display: block;
  }
  .section-rail--mobile-note .section-rail__note {
    margin-top: 2rem;
    font-family: var(--font-ui);
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-muted);
  }
  .section-rail--mobile-note .section-rail__next {
    display: none;
  }
}

@media (width < 640px) {
  .section-rail--mobile-note .section-rail__note {
    margin-top: 1.5rem;
  }
}

@media (width >= 1024px) {
  .section-rail {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1.5rem;
    border-top: 1px solid var(--color-line);
    padding-top: 0.75rem;
  }
  .section-rail--dark {
    border-top-color: var(--color-line-dark);
  }
  .section-rail__note {
    font-family: var(--font-ui);
    font-size: 0.8125rem;
    line-height: 1.5;
    color: var(--color-muted);
  }
  .section-rail--dark .section-rail__note {
    color: var(--color-muted-dark);
  }
  .section-rail__next {
    margin-inline-start: auto;
    font-family: var(--font-ui);
    font-size: 0.8125rem;
    line-height: 1.5;
    font-weight: 500;
    color: var(--color-leaf);
    text-decoration: none;
  }
  .section-rail--dark .section-rail__next {
    color: var(--color-leaf-light);
  }
  .section-rail__next:hover {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
  .section-rail__next:focus-visible {
    outline: var(--focus-width) solid var(--focus-color);
    outline-offset: var(--focus-offset);
  }
  .section-rail--dark .section-rail__next:focus-visible {
    outline-color: var(--focus-inverse-color);
  }
}
</style>
