<!--
  SegmentsSection.vue — os três pontos de partida.

  Faixa `paper-2` (`#servicos`), cabeçalho com label/h2/lead e três cards
  01/02/03. Cada card abre uma conversa de WhatsApp com a mensagem do
  segmento; os ids `#pessoas`, `#empresas` e `#projetos` alimentam o
  `RootDiagram` do hero.
-->
<template>
  <Section id="servicos" variant="surface" class="maniva-segments" aria-label="Serviços">
    <Container>
      <div class="section-head">
        <div class="section-head__main">
          <p class="t-label">01 — Serviços</p>
          <Typography type="heading" level="2" class="section-head__title">
            Três pontos de partida. Um jeito de trabalhar.
          </Typography>
        </div>
        <Typography type="body" level="lg" tone="secondary" class="section-head__lead">
          Escolha pelo problema que você tem hoje. Cada caminho abre uma conversa no
          WhatsApp com a mensagem certa.
        </Typography>
      </div>

      <div class="segments-grid">
        <SegmentCard
          v-for="(segment, index) in segments"
          :key="segment.id"
          :segment="segment"
          :index="index"
        />
      </div>

      <SectionRail
        class="segments-rail"
        :note="segmentsNote"
        next-href="#principio"
        next-label="↓ 02 — Princípio"
        mobile="note"
      />
    </Container>
  </Section>
</template>

<script lang="ts" setup>
import { Section, SectionRail, Typography } from "@ui";
import Container from "@layout/Container.vue";
import SegmentCard from "./SegmentCard.vue";
import { segments, segmentsNote } from "./content.js";
</script>

<style scoped>
.section-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.section-head__title {
  margin-top: 1rem;
  max-width: 32ch;
}
.section-head__lead {
  max-width: 46ch;
}
@media (width >= 1024px) {
  .section-head {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: end;
    gap: 1.5rem;
  }
  .section-head__main {
    grid-column: span 6;
  }
  .section-head__title {
    text-wrap: balance;
  }
  .section-head__lead {
    grid-column: 7 / -1;
  }
}

.segments-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
@media (width >= 768px) {
  .segments-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .segments-grid > :last-child {
    grid-column: 1 / -1;
  }
}
@media (width >= 1280px) {
  .segments-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .segments-grid > :last-child {
    grid-column: auto;
  }
}

@media (width >= 1024px) {
  .maniva-segments.maniva-layer {
    min-height: auto;
  }
  .segments-grid :deep(.maniva-card) {
    padding: 1.5rem;
  }
  .segments-rail {
    margin-top: clamp(2rem, 4vw, 3rem);
  }
}

@media (max-width: 639px) {
  .section-head {
    margin-bottom: 2rem;
  }
  .segments-grid {
    gap: 1.25rem;
  }
  /* No phone, o card compacto aperta um passo para caber em duas telas. */
  .segments-grid :deep(.maniva-card) {
    padding: 1.125rem;
  }
}

/* A seção de serviços ocupa duas telas no phone (--h: 2). */
@media (max-width: 639px) {
  .maniva-segments.maniva-layer {
    min-height: calc(2 * 100svh);
  }
}
</style>
