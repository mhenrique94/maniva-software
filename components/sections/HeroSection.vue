<!--
  HeroSection.vue — "Raiz Firme".

  Split 6/6: proposta de valor à esquerda, diagrama de triagem à direita.
  A primeira tela é só o hero; a entrada é uma única animação (8px, 600ms),
  sempre gated por `prefers-reduced-motion`.
-->
<template>
  <Section id="inicio" variant="paper" class="maniva-hero" aria-label="Início">
    <Container class="hero-grid">
      <div class="hero-copy hero-text hero-enter">
        <p class="t-label">{{ hero.label }}</p>
        <Typography type="display" class="hero-title">
          {{ hero.title }}
        </Typography>
        <Typography type="body" level="lg" tone="secondary" class="hero-lead">
          {{ hero.lead }}
        </Typography>
        <div class="hero-actions">
          <Button
            as="a"
            :href="ctaLink('hero')"
            variant="primary"
            leading-icon="whatsapp"
            target="_blank"
            rel="noopener"
            data-hero-cta
            @click="trackCta('hero_primary_cta', 'all')"
          >
            {{ hero.primary }}
          </Button>
          <Button as="a" href="#servicos" variant="secondary">
            {{ hero.secondary }}
          </Button>
        </div>
        <a class="hero-proof" :href="hero.proofHref">
          {{ hero.proof }}
          <Icon name="arrow-right" :size="14" aria-hidden="true" />
        </a>
      </div>

      <RootDiagram class="hero-diagram" />

      <SectionRail
        class="hero-rail"
        note="manivasoftware.com.br"
        next-href="#servicos"
        next-label="↓ 01 — Serviços"
      />
    </Container>
  </Section>
</template>

<script lang="ts" setup>
import { Button, Icon, Section, SectionRail, Typography } from "@ui";
import Container from "@layout/Container.vue";
import RootDiagram from "./RootDiagram.vue";
import { hero } from "./content.js";
import { ctaLink, trackCta } from "@util/ctaActions";
</script>

<style scoped>
/* O hero vence o padding padrão da Section e ocupa exatamente 1 tela. */
.maniva-hero.maniva-layer {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  padding-block: 120px 64px;
}
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 4rem);
  align-items: start;
}
@media (width >= 1024px) {
  .hero-grid {
    flex: 1;
    min-height: 0;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    grid-template-rows: 1fr auto;
    column-gap: 1.5rem;
    row-gap: 0.375rem;
    align-items: stretch;
  }
  .hero-text {
    grid-column: span 6;
  }
  .hero-diagram {
    grid-column: span 6;
  }
  .hero-grid .hero-diagram {
    height: 100%;
    align-self: stretch;
  }
  .hero-rail {
    grid-column: 1 / -1;
  }
}
.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 36rem;
}
.hero-title {
  margin-top: 1.5rem;
}
.hero-lead {
  margin-top: 1.5rem;
  max-width: 42ch;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}
.hero-proof {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  margin-top: 1.5rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  color: var(--color-muted);
  text-decoration: none;
}
.hero-proof:hover {
  color: var(--color-ink);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.hero-proof:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
@media (prefers-reduced-motion: no-preference) {
  .hero-proof :deep(.maniva-icon) {
    transition: transform 150ms ease;
  }
  .hero-proof:hover :deep(.maniva-icon) {
    transform: translateX(3px);
  }
}
.hero-diagram {
  min-height: 0;
}

@media (max-width: 1023px) {
  .maniva-hero.maniva-layer {
    /* No tablet e no phone o hero continua sozinho na primeira tela. */
    min-height: 100svh;
    padding-block: 84px 36px;
  }
  .hero-lead {
    margin-top: 1.125rem;
  }
  .hero-actions {
    margin-top: 1.875rem;
  }
  .hero-proof {
    margin-top: 1.125rem;
  }
}

/* Entrada única do hero: as linhas sobem 8px (sem tocar a opacidade — o
   texto precisa estar pintado no primeiro frame para o LCP). */
@media (prefers-reduced-motion: no-preference) {
  .hero-enter {
    animation: hero-enter 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
@keyframes hero-enter {
  from {
    transform: translateY(8px);
  }
  to {
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hero-enter {
    animation: none;
  }
}
</style>
