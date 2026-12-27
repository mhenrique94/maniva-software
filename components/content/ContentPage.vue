<!--
  ContentPage.vue — template compartilhado das páginas de serviço, Sobre e
  case. Hero com definição + CTA, seções factuais, FAQ opcional e links
  relacionados. Todo o conteúdo funciona sem JavaScript.
-->
<template>
  <Section variant="paper" class="content-page" :aria-label="page.eyebrow">
    <Container>
      <div class="content-page__hero">
        <p class="t-label">{{ page.eyebrow }}</p>
        <Typography type="display" class="content-page__title">
          {{ page.h1 }}
        </Typography>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="content-page__definition"
        >
          {{ page.definition }}
        </Typography>

        <div class="content-page__actions">
          <Button
            as="a"
            :href="ctaLink(page.cta.ctaKey)"
            variant="primary"
            leading-icon="whatsapp"
            target="_blank"
            rel="noopener"
            @click="trackCta(`content_${page.cta.ctaKey}`, page.kind)"
          >
            {{ page.cta.label }}
          </Button>
          <a
            v-for="link in page.links ?? []"
            :key="link.href"
            class="content-page__external"
            :href="link.href"
            target="_blank"
            rel="noopener"
          >
            {{ link.label }}
            <Icon name="arrow-up-right" :size="14" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="content-page__sections">
        <section
          v-for="section in page.sections"
          :id="section.id"
          :key="section.title"
          class="content-page__section"
        >
          <div class="content-page__section-head">
            <p v-if="section.label" class="t-label">{{ section.label }}</p>
            <Typography type="heading" level="2" class="content-page__section-title">
              {{ section.title }}
            </Typography>
            <Typography
              v-if="section.lead"
              type="body"
              level="lg"
              tone="secondary"
              class="content-page__section-lead"
            >
              {{ section.lead }}
            </Typography>
          </div>

          <div class="content-page__section-body">
            <p
              v-for="paragraph in section.paragraphs ?? []"
              :key="paragraph"
              class="content-page__paragraph"
            >
              {{ paragraph }}
            </p>

            <ul v-if="section.bullets?.length" class="content-page__bullets">
              <li v-for="bullet in section.bullets" :key="bullet">
                {{ bullet }}
              </li>
            </ul>

            <div v-if="section.cards?.length" class="content-page__cards">
              <Card
                v-for="card in section.cards"
                :key="card.title"
                variant="plain"
                density="compact"
              >
                <template #header>
                  <Typography type="heading" level="3">
                    {{ card.title }}
                  </Typography>
                </template>
                <p class="content-page__card-body">{{ card.body }}</p>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Container>
  </Section>

  <FaqBlock
    v-if="page.faq"
    :items="page.faq"
    :title="`Perguntas frequentes sobre ${page.eyebrow.replace(/^Serviços · /, '').toLowerCase()}`"
  />

  <Section
    v-if="page.related.length > 0"
    variant="paper"
    class="content-page__related"
    aria-label="Páginas relacionadas"
  >
    <Container>
      <Typography type="heading" level="2" class="content-page__related-title">
        Continue por aqui
      </Typography>
      <ul class="content-page__related-list">
        <li v-for="href in page.related" :key="href">
          <a class="content-page__related-link" :href="href">
            {{ relatedLabel(href) }}
            <Icon name="arrow-right" :size="14" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Card, Icon, Section, Typography } from "@ui";
import { ctaLink, trackCta } from "@util/ctaActions";
import type { ContentPageDef } from "../../data/contentPages.ts";
import FaqBlock from "./FaqBlock.vue";

defineProps<{
  page: ContentPageDef;
}>();

const relatedLabels: Record<string, string> = {
  "/": "Página inicial",
  "/helpmed": "HelpMed",
  "/deskawake": "DeskAwake",
  "/deskawake/en": "DeskAwake (English)",
  "/servicos/criacao-de-sites": "Criação de sites",
  "/servicos/sistemas-sob-medida": "Sistemas sob medida",
  "/servicos/ia-e-projetos-complexos": "IA e projetos complexos",
  "/sobre": "Sobre a Maniva Software",
  "/cases/helpmed": "Case HelpMed",
};

function relatedLabel(href: string): string {
  return relatedLabels[href] ?? href;
}
</script>

<style scoped>
.content-page.maniva-layer {
  min-height: auto;
}
.content-page__hero {
  max-width: 46rem;
  padding-bottom: clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid var(--color-line);
}
.content-page__title {
  margin-top: 1.25rem;
  max-width: 20ch;
}
.content-page__definition {
  margin-top: 1.5rem;
  max-width: 46ch;
}
.content-page__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.75rem;
  margin-top: 2rem;
}
.content-page__external {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.content-page__external:hover {
  color: var(--color-leaf-hover);
}
.content-page__external:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}

.content-page__sections {
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 6vw, 4.5rem);
  padding-top: clamp(3rem, 6vw, 4.5rem);
}
.content-page__section {
  display: grid;
  gap: 1.5rem;
  scroll-margin-top: var(--maniva-header-height, 4.5rem);
}
.content-page__section-title {
  margin-top: 0.75rem;
  max-width: 30ch;
}
.content-page__section-lead {
  margin-top: 1rem;
  max-width: 46ch;
}
.content-page__section-body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 58rem;
}
.content-page__paragraph {
  max-width: 62ch;
  font-family: var(--font-ui);
  font-size: 1rem;
  line-height: 1.625;
  color: var(--color-ink);
}
.content-page__bullets {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  list-style: none;
  max-width: 62ch;
}
.content-page__bullets li {
  position: relative;
  padding-left: 1.25rem;
  font-family: var(--font-ui);
  font-size: 1rem;
  line-height: 1.625;
  color: var(--color-ink);
}
.content-page__bullets li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.85em;
  width: 0.5rem;
  height: 1px;
  background: var(--color-leaf);
}
.content-page__cards {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
@media (width >= 768px) {
  .content-page__cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 1024px) {
  .content-page__section {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 1.5rem;
    align-items: start;
  }
  .content-page__section-head {
    position: sticky;
    top: calc(var(--maniva-header-height, 4.5rem) + 1.5rem);
  }
}
.content-page__card-body {
  max-width: 42ch;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-muted);
}

.content-page__related.maniva-layer {
  min-height: auto;
  padding-top: 0;
}
.content-page__related-title {
  margin-top: 0;
}
.content-page__related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
}
.content-page__related-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.content-page__related-link:hover {
  color: var(--color-leaf-hover);
}
.content-page__related-link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
@media (prefers-reduced-motion: no-preference) {
  .content-page__related-link :deep(.maniva-icon),
  .content-page__external :deep(.maniva-icon) {
    transition: transform 150ms ease;
  }
  .content-page__related-link:hover :deep(.maniva-icon) {
    transform: translateX(3px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .content-page__related-link :deep(.maniva-icon),
  .content-page__external :deep(.maniva-icon) {
    transition: none;
  }
}
</style>
