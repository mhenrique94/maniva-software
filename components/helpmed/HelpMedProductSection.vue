<!--
  HelpMedProductSection.vue — faixa 01 — O produto.

  Superfície Clínica Mineral `mineral-surface`, cabeçalho 6/6 e três cards
  planos numerados (`Card variant="mineral"`), com acento `leaf`, `clay` e
  `ink`. Conteúdo factual vindo de `data/helpmed.ts`.
-->
<template>
  <Section variant="mineral-surface" class="helpmed-product" :aria-label="product.label">
    <Container>
      <div class="helpmed-head">
        <div class="helpmed-head__main">
          <p class="t-label">{{ product.label }}</p>
          <Typography type="heading" level="2" class="helpmed-head__title">
            {{ product.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="helpmed-head__lead"
        >
          {{ product.lead }}
        </Typography>
      </div>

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
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Card, Section, Typography } from "@ui";
import { helpmedConfig } from "../../data/helpmed.ts";

const product = helpmedConfig.product;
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
</style>
