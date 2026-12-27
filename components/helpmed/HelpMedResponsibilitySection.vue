<!--
  HelpMedResponsibilitySection.vue — faixa 03 — Uso e responsabilidade.

  Superfície `mineral`, dois cards planos lado a lado: para quem é (acento
  `leaf`) e limites explícitos (acento `clay`). Fecha com link direto para o
  produto, cross-domain e sem legenda solta.
-->
<template>
  <Section id="responsabilidade" variant="mineral" class="helpmed-resp" :aria-label="responsibility.label">
    <Container>
      <HelpMedSectionHead
        :label="responsibility.label"
        :title="responsibility.title"
        :lead="responsibility.lead"
      />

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

      <SectionRail
        class="helpmed-resp__rail"
        note="Produto da Maniva Software"
        next-href="#contato"
        next-label="↓ Contato"
      />
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Card, Icon, Section, SectionRail, Typography } from "@ui";
import { helpmedConfig } from "../../data/helpmed.ts";
import HelpMedSectionHead from "./HelpMedSectionHead.vue";

const responsibility = helpmedConfig.responsibility;
</script>

<style scoped>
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
  gap: 0.375rem;
  min-height: 2.75rem;
  margin-top: 1.875rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.2rem;
}
.helpmed-resp__link:hover {
  color: var(--color-leaf-hover);
  text-decoration-color: currentColor;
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

@media (width >= 1024px) {
  .helpmed-resp.maniva-layer {
    min-height: auto;
  }
  .helpmed-resp__rail {
    margin-top: clamp(2rem, 4vw, 3rem);
  }
}
</style>
