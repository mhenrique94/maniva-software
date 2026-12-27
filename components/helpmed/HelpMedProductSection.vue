<!--
  HelpMedProductSection.vue — faixa 01 — O produto.

  Superfície Clínica Mineral `mineral-surface`, cabeçalho 6/6 e três cards
  planos numerados (`Card variant="mineral"`), com acento `leaf`, `clay` e
  `ink`. Conteúdo factual vindo de `data/helpmed.ts`.
-->
<template>
  <Section id="produto" variant="mineral-surface" class="helpmed-product" :aria-label="product.label">
    <Container>
      <HelpMedSectionHead
        :label="product.label"
        :title="product.title"
        :lead="product.lead"
      />

      <div class="helpmed-product__grid">
        <Card
          v-for="card in product.cards"
          :key="card.number"
          variant="mineral"
          :accent="card.accent"
        >
          <template #header>
            <div class="helpmed-card__head">
              <span class="helpmed-card__number">{{ card.number }}</span>
              <Typography type="heading" level="3">
                {{ card.title }}
              </Typography>
            </div>
          </template>
          <p class="helpmed-card__body">{{ card.body }}</p>
        </Card>
      </div>

      <SectionRail
        class="helpmed-product__rail"
        note="Fluxo de pesquisa · 3 etapas"
        next-href="#engenharia"
        next-label="↓ 02 — Engenharia e mercado"
      />
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Card, Section, SectionRail, Typography } from "@ui";
import { helpmedConfig } from "../../data/helpmed.ts";
import HelpMedSectionHead from "./HelpMedSectionHead.vue";

const product = helpmedConfig.product;
</script>

<style scoped>
.helpmed-product__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
@media (width >= 768px) {
  .helpmed-product__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .helpmed-product__grid > :last-child {
    grid-column: 1 / -1;
  }
}
@media (width >= 1280px) {
  .helpmed-product__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .helpmed-product__grid > :last-child {
    grid-column: auto;
  }
}

.helpmed-card__head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}
.helpmed-card__number {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-muted);
}
.helpmed-card__body {
  max-width: 42ch;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-muted);
}
@media (width >= 1024px) {
  .helpmed-product.maniva-layer {
    min-height: auto;
  }
  .helpmed-product__grid {
    padding-top: clamp(2.25rem, 4vw, 3.75rem);
  }
  .helpmed-product__rail {
    margin-top: clamp(2rem, 4vw, 3rem);
  }
}
</style>
