<!--
  FaqBlock.vue — perguntas frequentes visíveis na página.

  Usa `details`/`summary` nativos: funcionam sem JavaScript e são operáveis
  por teclado. Não emite JSON-LD `FAQPage`.
-->
<template>
  <Section
    v-if="items.length > 0"
    :id="id"
    variant="surface"
    class="faq-block"
    :aria-label="title"
  >
    <Container>
      <div class="faq-block__head">
        <p class="t-label">Perguntas frequentes</p>
        <Typography type="heading" level="2" class="faq-block__title">
          {{ title }}
        </Typography>
      </div>

      <div class="faq-block__list">
        <details
          v-for="item in items"
          :key="item.question"
          class="faq-block__item"
        >
          <summary class="faq-block__question">
            <span>{{ item.question }}</span>
            <Icon
              name="caret-down"
              :size="18"
              aria-hidden="true"
              class="faq-block__icon"
            />
          </summary>
          <Typography
            type="body"
            level="base"
            tone="secondary"
            class="faq-block__answer"
          >
            {{ item.answer }}
          </Typography>
        </details>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Icon, Section, Typography } from "@ui";

withDefaults(
  defineProps<{
    items: ReadonlyArray<{ question: string; answer: string }>;
    title?: string;
    id?: string;
  }>(),
  {
    title: "Perguntas frequentes",
    id: undefined,
  },
);
</script>

<style scoped>
.faq-block.maniva-layer {
  min-height: auto;
}
.faq-block__head {
  margin-bottom: clamp(2rem, 4vw, 3rem);
}
.faq-block__title {
  margin-top: 0.75rem;
  max-width: 28ch;
}
.faq-block__list {
  max-width: 52rem;
  border-top: 1px solid var(--color-line);
}
.faq-block__item {
  border-bottom: 1px solid var(--color-line);
}
.faq-block__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 3.5rem;
  padding-block: 1rem;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-ui);
  font-size: 1.0625rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-ink);
}
.faq-block__question::-webkit-details-marker {
  display: none;
}
.faq-block__question:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.faq-block__icon {
  flex: none;
  color: var(--color-muted);
}
.faq-block__item[open] .faq-block__icon {
  transform: rotate(180deg);
}
@media (prefers-reduced-motion: no-preference) {
  .faq-block__icon {
    transition: transform 150ms ease;
  }
}
.faq-block__answer {
  max-width: 64ch;
  padding-bottom: 1.25rem;
}
</style>
