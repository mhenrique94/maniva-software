<!--
  SegmentCard.vue — um dos três pontos de partida.

  O elemento raiz carrega o `id` do segmento para as âncoras do diagrama do
  hero funcionarem. O CTA é um link `wa.me` real com a mensagem do segmento;
  o tracking é um `@click` que não bloqueia a navegação.
-->
<template>
  <article :id="segment.id" class="segment-card">
    <Card variant="plain" density="compact" :accent="segment.accent">
      <div class="segment-card__top">
        <p class="t-label">{{ segment.number }} · {{ segment.kicker }}</p>
        <BotanicalIllustration
          :name="illustrationFor(index)"
          class="segment-card__art"
        />
      </div>
      <Typography type="heading" level="3" class="segment-card__title">
        {{ segment.title }}
      </Typography>
      <p class="segment-card__pain">{{ segment.pain }}</p>
      <ul class="segment-card__list">
        <li v-for="item in segment.outcomes" :key="item">{{ item }}</li>
      </ul>
      <div class="segment-card__actions">
        <a
          class="segment-card__cta"
          :href="ctaLink(segment.ctaKey)"
          target="_blank"
          rel="noopener"
          @click="trackCta(`segment_${index + 1}`, segment.audience)"
        >
          {{ segment.cta }}
          <Icon name="arrow-right" :size="16" aria-hidden="true" />
        </a>
        <a
          class="segment-card__service"
          :href="segment.serviceHref"
          @click="trackCta(`service_${index + 1}`, segment.audience)"
        >
          Ver serviço
          <Icon name="arrow-right" :size="14" aria-hidden="true" />
        </a>
      </div>
    </Card>
  </article>
</template>

<script lang="ts" setup>
import { Card, Icon, Typography } from "@ui";
import { ctaLink, trackCta } from "@util/ctaActions";
import BotanicalIllustration from "./BotanicalIllustration.vue";

const illustrations = ["crown", "trunk", "roots"] as const;

function illustrationFor(index: number) {
  return illustrations[index] ?? "crown";
}

defineProps({
  /** Item de `content.js` (`segments`). */
  segment: { type: Object, required: true },
  /** Posição 0–2 (usada no nome do evento de tracking). */
  index: { type: Number, required: true },
});
</script>

<style scoped>
.segment-card {
  scroll-margin-top: var(--maniva-header-height, 4.5rem);
  height: 100%;
}
.segment-card :deep(.maniva-card-body) {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.segment-card__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
}
.segment-card__art {
  flex: none;
  height: 4.25rem;
}
.segment-card__art :deep(svg) {
  display: block;
  height: 100%;
  width: auto;
}
.segment-card__title {
  margin-top: 0.75rem;
}
.segment-card__pain {
  margin-top: 1rem;
  font-family: var(--font-ui);
  font-size: 1rem;
  line-height: 1.5;
  color: var(--color-ink);
}
.segment-card__list {
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}
.segment-card__list li {
  position: relative;
  padding-left: 1rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--color-muted);
}
.segment-card__list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.6em;
  width: 0.375rem;
  height: 1px;
  background: var(--color-ink);
}
.segment-card__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  margin-top: auto;
  padding-top: 1.5rem;
}
.segment-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 3rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: none;
}
.segment-card__service {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-muted);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.segment-card__cta svg,
.segment-card__service svg {
  transition: transform 150ms ease;
}
.segment-card__cta:hover {
  color: var(--color-leaf-hover);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}
.segment-card__service:hover {
  color: var(--color-ink);
}
.segment-card__cta:hover svg,
.segment-card__service:hover svg {
  transform: translateX(3px);
}
.segment-card__cta:focus-visible,
.segment-card__service:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
@media (prefers-reduced-motion: reduce) {
  .segment-card__cta svg,
  .segment-card__service svg {
    transition: none;
  }
  .segment-card__cta:hover svg,
  .segment-card__service:hover svg {
    transform: none;
  }
}
@media (width >= 1024px) {
  .segment-card__art {
    height: 5.625rem;
  }
  .segment-card__pain {
    font-size: 0.875rem;
  }
  .segment-card__list li {
    font-size: 0.8125rem;
  }
}
</style>
