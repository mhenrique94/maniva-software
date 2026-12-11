<!--
  HelpMedResponsibilitySection.vue — faixa 03 — Uso e responsabilidade.

  Superfície `mineral`, dois cards planos lado a lado: para quem é (acento
  `leaf`) e limites explícitos (acento `clay`). Fecha com link direto para o
  produto, cross-domain e sem legenda solta.
-->
<template>
  <Section variant="mineral" class="helpmed-resp" :aria-label="responsibility.label">
    <Container>
      <div class="helpmed-head">
        <div class="helpmed-head__main">
          <p class="t-label">{{ responsibility.label }}</p>
          <Typography type="heading" level="2" class="helpmed-head__title">
            {{ responsibility.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="helpmed-head__lead"
        >
          {{ responsibility.lead }}
        </Typography>
      </div>

      <div class="helpmed-resp__grid">
        <Card variant="mineral" accent="leaf">
          <template #header>
            <Typography type="heading" level="3">
              {{ responsibility.forWhomTitle }}
            </Typography>
          </template>
          <ul class="helpmed-resp__list">
            <li v-for="item in responsibility.forWhomList" :key="item">
              {{ item }}
            </li>
          </ul>
        </Card>

        <Card variant="mineral" accent="clay">
          <template #header>
            <Typography type="heading" level="3">
              {{ responsibility.limitsTitle }}
            </Typography>
          </template>
          <ul class="helpmed-resp__list">
            <li v-for="item in responsibility.limitsList" :key="item">
              {{ item }}
            </li>
          </ul>
        </Card>
      </div>

      <a
        class="helpmed-resp__link"
        :href="helpmedConfig.productUrl"
        target="_blank"
        rel="noopener"
      >
        {{ responsibility.directLinkLabel }}
        <Icon name="arrow-up-right" :size="14" aria-hidden="true" />
      </a>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Card, Icon, Section, Typography } from "@ui";
import { helpmedConfig } from "../../data/helpmed.ts";

const responsibility = helpmedConfig.responsibility;
</script>

<style scoped>
.helpmed-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.helpmed-head__title {
  margin-top: 1rem;
  max-width: 30ch;
}
.helpmed-head__lead {
  max-width: 46ch;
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
}

.helpmed-resp__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
@media (width >= 768px) {
  .helpmed-resp__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.helpmed-resp__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.helpmed-resp__list li {
  padding-block: 0.75rem;
  border-top: 1px solid var(--color-mineral-line);
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-ink);
}
.helpmed-resp__list li:first-child {
  border-top: 0;
  padding-top: 0;
}
.helpmed-resp__list li:last-child {
  padding-bottom: 0;
}

.helpmed-resp__link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  margin-top: 2rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.helpmed-resp__link:hover {
  color: var(--color-leaf-hover);
}
.helpmed-resp__link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
@media (prefers-reduced-motion: no-preference) {
  .helpmed-resp__link :deep(.maniva-icon) {
    transition: transform 150ms ease;
  }
  .helpmed-resp__link:hover :deep(.maniva-icon) {
    transform: translate(2px, -2px);
  }
}
</style>
