<!--
  DeskAwakeBehaviorSection.vue — faixa 03 — Comportamento.

  Dois cards planos lado a lado: o que ele faz (acento `leaf`) e o que ele
  não faz (acento `clay`). A regra de ociosidade vs. tampa/suspensão manual
  aparece nas duas listas, sem ícones decorativos.
-->
<template>
  <Section variant="paper" class="desk-behavior" :aria-label="copy.label">
    <Container>
      <div class="desk-head">
        <div class="desk-head__main">
          <p class="t-label">{{ copy.label }}</p>
          <Typography type="heading" level="2" class="desk-head__title">
            {{ copy.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="desk-head__lead"
        >
          {{ copy.lead }}
        </Typography>
      </div>

      <div class="desk-behavior__grid">
        <Card accent="leaf">
          <template #header>
            <Typography type="heading" level="3">
              {{ copy.doesTitle }}
            </Typography>
          </template>
          <ul class="desk-behavior__list">
            <li v-for="item in copy.doesList" :key="item">{{ item }}</li>
          </ul>
        </Card>

        <Card accent="clay">
          <template #header>
            <Typography type="heading" level="3">
              {{ copy.doesNotTitle }}
            </Typography>
          </template>
          <ul class="desk-behavior__list">
            <li v-for="item in copy.doesNotList" :key="item">{{ item }}</li>
          </ul>
        </Card>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Card, Section, Typography } from "@ui";
import { computed } from "vue";
import { resolveDeskAwakeMessages } from "./messages.ts";

const props = defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});

const copy = computed(() => resolveDeskAwakeMessages(props.locale).behavior);
</script>

<style scoped>
.desk-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.desk-head__title {
  margin-top: 1rem;
  max-width: 28ch;
}
.desk-head__lead {
  max-width: 46ch;
}
@media (width >= 1024px) {
  .desk-head {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: end;
    gap: 1.5rem;
  }
  .desk-head__main {
    grid-column: span 6;
  }
  .desk-head__lead {
    grid-column: 7 / -1;
  }
}

.desk-behavior__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
@media (width >= 768px) {
  .desk-behavior__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.desk-behavior__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.desk-behavior__list li {
  padding-block: 0.75rem;
  border-top: 1px solid var(--color-line);
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-ink);
}
.desk-behavior__list li:first-child {
  border-top: 0;
  padding-top: 0;
}
.desk-behavior__list li:last-child {
  padding-bottom: 0;
}
</style>
