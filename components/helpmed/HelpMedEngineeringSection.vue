<!--
  HelpMedEngineeringSection.vue — faixa 02 — Engenharia e mercado.

  Única faixa `ink` de /helpmed: pilares reais do que o produto comprova sobre
  a Maniva Software, CTA principal `inverse` de WhatsApp comercial e link
  interno de volta aos serviços.
-->
<template>
  <Section variant="ink" class="helpmed-eng" :aria-label="engineering.label">
    <Container>
      <div class="helpmed-head">
        <div class="helpmed-head__main">
          <p class="t-label helpmed-eng__label">{{ engineering.label }}</p>
          <Typography
            type="heading"
            level="2"
            tone="on-dark"
            class="helpmed-head__title"
          >
            {{ engineering.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="on-dark"
          class="helpmed-head__lead helpmed-eng__lead"
        >
          {{ engineering.lead }}
        </Typography>
      </div>

      <ol class="helpmed-eng__pillars">
        <li
          v-for="pillar in engineering.pillars"
          :key="pillar.title"
          class="helpmed-eng__pillar"
        >
          <span class="helpmed-eng__number" aria-hidden="true">
            {{ pillar.number }}
          </span>
          <Typography type="heading" level="3" tone="on-dark">
            {{ pillar.title }}
          </Typography>
          <p class="helpmed-eng__body">{{ pillar.body }}</p>
        </li>
      </ol>

      <div class="helpmed-eng__actions">
        <Button
          as="a"
          :href="ctaLink('helpmed')"
          variant="inverse"
          leading-icon="whatsapp"
          target="_blank"
          rel="noopener"
          @click="trackCta('helpmed_showcase_cta', 'ambitious_projects')"
        >
          {{ engineering.primaryCta }}
        </Button>
        <a class="helpmed-eng__services" :href="engineering.servicesHref">
          {{ engineering.servicesLinkLabel }}
          <Icon name="arrow-right" :size="14" aria-hidden="true" />
        </a>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Icon, Section, Typography } from "@ui";
import { ctaLink, trackCta } from "@util/ctaActions";
import { helpmedConfig } from "../../data/helpmed.ts";

const engineering = helpmedConfig.engineering;
</script>

<style scoped>
.helpmed-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.helpmed-head__title {
  margin-top: 1rem;
  max-width: 28ch;
}
.helpmed-head__lead {
  max-width: 48ch;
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
.helpmed-eng__label,
.helpmed-eng__lead {
  color: var(--color-muted-dark);
}

.helpmed-eng__pillars {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
@media (width >= 768px) {
  .helpmed-eng__pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.25rem 1.5rem;
  }
}
@media (width >= 1280px) {
  .helpmed-eng__pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}
.helpmed-eng__pillar {
  padding-top: 1rem;
  border-top: 1px solid var(--color-line-dark);
}
.helpmed-eng__number {
  display: block;
  margin-bottom: 0.75rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-muted-dark);
}
.helpmed-eng__body {
  margin-top: 0.75rem;
  max-width: 38ch;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-muted-dark);
}
.helpmed-eng__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 2rem;
  margin-top: clamp(2.5rem, 4vw, 3.5rem);
}
.helpmed-eng__services {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-bone);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.25rem;
}
.helpmed-eng__services:hover {
  color: var(--color-leaf-light);
  text-decoration-color: currentColor;
}
.helpmed-eng__services:focus-visible {
  outline: var(--focus-width) solid var(--focus-inverse-color);
  outline-offset: var(--focus-offset);
}
@media (prefers-reduced-motion: no-preference) {
  .helpmed-eng__services :deep(.maniva-icon) {
    transition: transform 150ms ease;
  }
  .helpmed-eng__services:hover :deep(.maniva-icon) {
    transform: translateX(3px);
  }
}
</style>
