<!--
  DeskAwakeEngineeringSection.vue — faixa 02 — Engenharia.

  Única faixa `ink` de conteúdo: três pilares técnicos com fio superior,
  label em `muted-dark`, CTA `inverse` para o GitHub e retorno à home.
-->
<template>
  <Section variant="ink" class="desk-eng" :aria-label="copy.label">
    <Container>
      <div class="desk-head">
        <div class="desk-head__main">
          <p class="t-label desk-eng__label">{{ copy.label }}</p>
          <Typography
            type="heading"
            level="2"
            tone="on-dark"
            class="desk-head__title"
          >
            {{ copy.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="on-dark"
          class="desk-head__lead desk-eng__lead"
        >
          {{ copy.lead }}
        </Typography>
      </div>

      <ol class="desk-eng__pillars">
        <li
          v-for="(pillar, index) in copy.pillars"
          :key="pillar.title"
          class="desk-eng__pillar"
        >
          <span class="desk-eng__number" aria-hidden="true">
            {{ String(index + 1).padStart(2, "0") }}
          </span>
          <Typography type="heading" level="3" tone="on-dark">
            {{ pillar.title }}
          </Typography>
          <p class="desk-eng__body">{{ pillar.body }}</p>
        </li>
      </ol>

      <div class="desk-eng__actions">
        <Button
          as="a"
          :href="deskawakeConfig.release.repoUrl"
          variant="inverse"
          target="_blank"
          rel="noopener"
        >
          {{ copy.githubCta }}
        </Button>
        <a class="desk-eng__home" href="/">{{ copy.homeLink }}</a>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Section, Typography } from "@ui";
import { computed } from "vue";
import { deskawakeConfig } from "../../data/deskawake.ts";
import { resolveDeskAwakeMessages } from "./messages.ts";

const props = defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});

const copy = computed(() => resolveDeskAwakeMessages(props.locale).engineering);
</script>

<style scoped>
.desk-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.desk-head__title {
  margin-top: 1rem;
  max-width: 26ch;
}
.desk-head__lead {
  max-width: 48ch;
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
.desk-eng__label,
.desk-eng__lead {
  color: var(--color-muted-dark);
}

.desk-eng__pillars {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
@media (width >= 768px) {
  .desk-eng__pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.25rem 1.5rem;
  }
}
@media (width >= 1280px) {
  .desk-eng__pillars {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}
.desk-eng__pillar {
  padding-top: 1rem;
  border-top: 1px solid var(--color-line-dark);
}
.desk-eng__number {
  display: block;
  margin-bottom: 0.75rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-muted-dark);
}
.desk-eng__body {
  margin-top: 0.75rem;
  max-width: 38ch;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-muted-dark);
}
.desk-eng__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 2rem;
  margin-top: clamp(2.5rem, 4vw, 3.5rem);
}
.desk-eng__home {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-bone);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.25rem;
}
.desk-eng__home:hover {
  color: var(--color-leaf-light);
  text-decoration-color: currentColor;
}
.desk-eng__home:focus-visible {
  outline: var(--focus-width) solid var(--focus-inverse-color);
  outline-offset: var(--focus-offset);
}
</style>
