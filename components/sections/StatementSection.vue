<!--
  StatementSection.vue — a pausa conceitual entre os serviços e o método.

  Faixa `ink`, label 02 — Princípio e o statement em tamanho de momento.
  Sem CTA. O `StatementMoment` recebe `tone="on-dark"` para manter o
  contraste em `bone`/`muted-dark`/`leaf-light` sobre a superfície escura.
-->
<template>
  <Section id="principio" variant="ink" class="maniva-statement" aria-label="Princípio">
    <Container class="statement-inner">
      <p class="t-label statement-label">{{ statement.label }}</p>
      <StatementMoment
        :text="statement.text"
        :accent-word="statement.accentWord"
        tone="on-dark"
        class="statement-moment"
      />
      <SectionRail
        class="statement-rail"
        tone="dark"
        next-href="#metodo"
        next-label="↓ 03 — Método"
      />
    </Container>
  </Section>
</template>

<script lang="ts" setup>
import { Section, SectionRail } from "@ui";
import Container from "@layout/Container.vue";
import StatementMoment from "./StatementMoment.vue";
import { statement } from "./content.js";
</script>

<style scoped>
.statement-label {
  color: var(--color-muted-dark);
}

@media (width >= 1024px) {
  .maniva-statement.maniva-layer {
    min-height: 100svh;
    display: flex;
    flex-direction: column;
  }
  .statement-inner {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .statement-inner .statement-moment {
    margin-block: auto;
  }
}

/* No phone, o princípio também ocupa uma tela inteira (pausa entre provas). */
@media (max-width: 1023px) {
  .maniva-statement.maniva-layer {
    min-height: 100svh;
    display: flex;
    align-items: center;
    padding-block: 6rem 4rem;
  }
}
</style>
