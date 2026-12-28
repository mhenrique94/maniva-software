<!--
  HelpMedEngineeringSection.vue — faixa 02 — Engenharia e mercado.

  Única faixa `ink` de /helpmed: pilares reais do que o produto comprova sobre
  a Maniva Software, CTA principal `inverse` de WhatsApp comercial e link
  interno de volta aos serviços.
-->
<template>
  <Section id="engenharia" variant="ink" class="helpmed-eng" :aria-label="engineering.label">
    <Container class="helpmed-eng__inner">
      <HelpMedSectionHead
        tone="dark"
        layout="stack"
        class="helpmed-eng__head"
        :label="engineering.label"
        :title="engineering.title"
        :lead="engineering.lead"
        title-width="28ch"
        lead-width="48ch"
      />

      <ol class="helpmed-eng__pillars">
        <li
          v-for="pillar in engineering.pillars"
          :key="pillar.title"
          class="helpmed-eng__pillar"
        >
          <span class="helpmed-eng__number" aria-hidden="true">
            {{ pillar.number }}
          </span>
          <Typography
            type="heading"
            level="3"
            tone="on-dark"
            class="helpmed-eng__pillar-title"
          >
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
        <a class="helpmed-eng__services" href="/cases/helpmed">
          Ver o case de engenharia do HelpMed
          <Icon name="arrow-right" :size="14" aria-hidden="true" />
        </a>
      </div>

      <SectionRail
        class="helpmed-eng__rail"
        tone="dark"
        note="Dossiê técnico · 3 provas"
        next-href="#responsabilidade"
        next-label="↓ 03 — Uso e responsabilidade"
      />
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Icon, Section, SectionRail, Typography } from "@ui";
import { ctaLink, trackCta } from "@util/ctaActions";
import { helpmedConfig } from "../../data/helpmed.ts";
import HelpMedSectionHead from "./HelpMedSectionHead.vue";

const engineering = helpmedConfig.engineering;
</script>

<style scoped>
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
  padding-top: 1.125rem;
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
  gap: 0.75rem 1.875rem;
  margin-top: clamp(2.25rem, 4vw, 3.75rem);
}
.helpmed-eng__services {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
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

@media (width >= 1024px) {
  .helpmed-eng.maniva-layer {
    min-height: auto;
  }
  .helpmed-eng__inner {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas:
      "head pillars"
      "actions pillars"
      "rail rail";
    column-gap: 1.5rem;
    row-gap: 3rem;
    align-items: start;
  }
  .helpmed-eng__head {
    grid-area: head;
  }
  .helpmed-eng__pillars {
    grid-area: pillars;
    grid-template-columns: minmax(0, 1fr);
    row-gap: 2.5rem;
  }
  .helpmed-eng__pillar {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: baseline;
    column-gap: 0.75rem;
  }
  .helpmed-eng__pillar:first-child {
    padding-top: 0;
    border-top: 0;
  }
  .helpmed-eng__pillar + .helpmed-eng__pillar {
    border-top: 1px solid var(--color-line-dark);
  }
  .helpmed-eng__number {
    grid-column: 1;
    grid-row: 1;
    margin-bottom: 0;
    font-size: 0.875rem;
  }
  .helpmed-eng__pillar-title {
    grid-column: 2;
    grid-row: 1;
  }
  .helpmed-eng__body {
    grid-column: 2;
    grid-row: 2;
    align-self: start;
    margin-top: 1.5rem;
  }
  .helpmed-eng__actions {
    grid-area: actions;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 0;
  }
  .helpmed-eng__rail {
    grid-area: rail;
    margin-top: 1rem;
  }
}
</style>
