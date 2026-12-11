<!--
  HelpMedHero.vue — abertura da página /helpmed.

  Split assimétrico 5/7 em Clínica Mineral C4: texto à esquerda e palco da
  captura real à direita. O palco emoldura o screenshot do PubMed/SciELO com
  uma barra interna de marcadores objetivos; nenhuma legenda solta abaixo da
  imagem. Entrada única de 8px, sem tocar a opacidade (preserva o LCP).
-->
<template>
  <Section variant="mineral" class="helpmed-hero" aria-label="HelpMed">
    <Container class="helpmed-hero__grid">
      <div class="helpmed-hero__copy hero-enter">
        <p class="t-label">{{ hero.metaLine }}</p>
        <Typography type="display" class="helpmed-hero__title">
          {{ hero.title }}
        </Typography>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="helpmed-hero__lead"
        >
          {{ hero.lead }}
        </Typography>

        <div class="helpmed-hero__actions">
          <Button
            as="a"
            :href="helpmedConfig.productUrl"
            variant="primary"
            trailing-icon="arrow-up-right"
            target="_blank"
            rel="noopener"
          >
            {{ hero.primaryCta }}
          </Button>
          <Button
            as="a"
            :href="ctaLink('helpmedBuild')"
            variant="secondary"
            leading-icon="whatsapp"
            target="_blank"
            rel="noopener"
            @click="trackCta('helpmed_hero_build_cta', 'ambitious_projects')"
          >
            {{ hero.secondaryCta }}
          </Button>
        </div>
      </div>

      <figure class="helpmed-hero__stage">
        <a
          class="helpmed-stage__link"
          :href="helpmedConfig.productUrl"
          target="_blank"
          rel="noopener"
        >
          <picture>
            <source
              :srcset="screenshot.avifSrcset"
              :sizes="screenshot.sizes"
              type="image/avif"
            />
            <img
              :src="screenshot.fallbackSrc"
              :srcset="screenshot.webpSrcset"
              :sizes="screenshot.sizes"
              :width="screenshot.width"
              :height="screenshot.height"
              :alt="screenshot.alt"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
        </a>
        <figcaption class="helpmed-stage__caption">
          <ul class="helpmed-stage__markers">
            <li v-for="marker in hero.stageMarkers" :key="marker">
              {{ marker }}
            </li>
          </ul>
        </figcaption>
      </figure>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Section, Typography } from "@ui";
import { ctaLink, trackCta } from "@util/ctaActions";
import { helpmedConfig } from "../../data/helpmed.ts";

const hero = helpmedConfig.hero;
const screenshot = hero.screenshot;
</script>

<style scoped>
.helpmed-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2.25rem, 5vw, 3.75rem);
  align-items: start;
}
@media (width >= 1024px) {
  .helpmed-hero__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.5rem;
  }
  .helpmed-hero__copy {
    grid-column: span 5;
  }
  .helpmed-hero__stage {
    grid-column: span 7;
  }
}

.helpmed-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 34rem;
}
.helpmed-hero__title {
  margin-top: 1.5rem;
  max-width: 16ch;
}
.helpmed-hero__lead {
  margin-top: 1.5rem;
  max-width: 44ch;
}
.helpmed-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}

.helpmed-hero__stage {
  margin: 0;
  min-width: 0;
  padding: clamp(0.75rem, 1.5vw, 1.5rem);
  background-color: var(--color-mineral-stage);
  border: 1px solid var(--color-mineral-line);
  border-radius: var(--radius-frame);
}
.helpmed-stage__link {
  display: block;
  overflow: hidden;
  background-color: var(--color-mineral);
  border: 1px solid var(--color-mineral-line);
}
.helpmed-stage__link img {
  display: block;
  width: 100%;
  height: auto;
}
@media (prefers-reduced-motion: no-preference) {
  .helpmed-stage__link img {
    transition: transform 240ms ease;
  }
  .helpmed-stage__link:hover img {
    transform: scale(1.02);
  }
}
.helpmed-stage__link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}

.helpmed-stage__caption {
  margin: 0;
}
.helpmed-stage__markers {
  list-style: none;
  margin: 1.125rem 0 0;
  padding: 0;
  border-top: 1px solid var(--color-mineral-line);
}
.helpmed-stage__markers li {
  padding-block: 0.375rem;
  font-family: var(--font-ui);
  font-size: var(--text-label);
  line-height: var(--text-label--line-height);
  letter-spacing: var(--text-label--letter-spacing);
  color: var(--color-leaf);
}
.helpmed-stage__markers li + li {
  border-top: 1px solid var(--color-mineral-line);
}
@media (width >= 768px) {
  .helpmed-stage__markers {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .helpmed-stage__markers li {
    padding: 0.75rem 0.75rem 0;
  }
  .helpmed-stage__markers li:first-child {
    padding-left: 0;
  }
  .helpmed-stage__markers li + li {
    border-top: 0;
    border-left: 1px solid var(--color-mineral-line);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-enter {
    animation: helpmed-hero-enter 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
@keyframes helpmed-hero-enter {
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
  .helpmed-stage__link img {
    transition: none;
  }
  .helpmed-stage__link:hover img {
    transform: none;
  }
}
</style>
