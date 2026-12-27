<!--
  MethodologySection.vue — processo claro e diferenciais.

  Faixa `paper`, timeline de quatro passos: no desktop, rizoma horizontal
  conectando os quatro nós numerados; no mobile, fio e nós vazados em CSS.
  Três diferenciais como coda e legenda de base com âncora para contato.
-->
<template>
  <Section id="metodo" variant="paper" class="maniva-method" aria-label="Como trabalhamos">
    <Container class="method-inner">
      <div class="section-head">
        <div class="section-head__main">
          <p class="t-label">{{ method.label }}</p>
          <Typography type="heading" level="2" class="section-head__title">
            {{ method.title }}
          </Typography>
        </div>
        <Typography type="body" level="lg" tone="secondary" class="section-head__lead">
          {{ method.lead }}
        </Typography>
      </div>

      <div class="method-timeline">
        <BotanicalIllustration name="rhizome" class="method-rhizome" />
        <ol class="method-steps">
          <li v-for="(step, i) in method.steps" :key="step.title" class="method-step">
            <span class="method-step__num" aria-hidden="true">
              <span class="method-step__num-text">{{ String(i + 1).padStart(2, "0") }}</span>
            </span>
            <div class="method-step__body">
              <Typography type="heading" level="3" class="method-step__title">
                {{ step.title }}
              </Typography>
              <p class="method-step__desc">{{ step.desc }}</p>
            </div>
          </li>
        </ol>
      </div>

      <div class="method-diffs">
        <div v-for="diff in method.differentiators" :key="diff.title" class="method-diff">
          <Typography type="heading" level="4" class="method-diff__title">
            {{ diff.title }}
          </Typography>
          <p class="method-diff__desc">{{ diff.desc }}</p>
        </div>
      </div>

      <SectionRail class="method-rail" next-href="#contato" next-label="↓ Contato" />
    </Container>
  </Section>
</template>

<script lang="ts" setup>
import { Section, SectionRail, Typography } from "@ui";
import Container from "@layout/Container.vue";
import BotanicalIllustration from "./BotanicalIllustration.vue";
import { method } from "./content.js";
</script>

<style scoped>
.section-head {
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.section-head__title {
  margin-top: 1rem;
  max-width: 40ch;
}
.section-head__lead {
  margin-top: 1.25rem;
  max-width: 52ch;
}

.method-steps {
  --method-row-gap: 2rem;
  /* Meio da caixa de linha efetiva do título no mobile (o h3 herda o body). */
  --method-node-center: calc(var(--text-body) * var(--text-body--line-height) / 2);
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--method-row-gap);
}
.method-step {
  position: relative;
  padding-left: 3.25rem;
}
/* Fio de cada passo até o centro do próximo nó da mesma coluna. */
.method-step::before {
  content: "";
  position: absolute;
  left: calc(0.875rem - 0.5px);
  width: 1px;
  background: var(--color-line);
  top: var(--method-node-center);
  bottom: calc(-1 * (var(--method-row-gap) + var(--method-node-center)));
}
.method-step__num {
  position: absolute;
  left: calc(0.875rem - 0.375rem);
  top: calc(var(--method-node-center) - 0.375rem);
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  border: 1.25px solid var(--color-leaf);
  background: var(--color-paper);
}
.method-step__num-text {
  display: none;
}
.method-rhizome {
  display: none;
}
.method-step__desc {
  margin-top: 0.5rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-muted);
  max-width: 28ch;
}

@media (max-width: 767px) {
  .method-step:last-child::before {
    display: none;
  }
}
@media (min-width: 768px) {
  .method-steps {
    --method-row-gap: 2.5rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 1.5rem;
    row-gap: var(--method-row-gap);
  }
}
/* No tablet (2 colunas), cada coluna conecta 1→3 e 2→4. */
@media (min-width: 768px) and (max-width: 1023px) {
  .method-step:nth-last-child(-n + 2)::before {
    display: none;
  }
}

.method-diffs {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  margin-top: clamp(3rem, 6vw, 5rem);
}
@media (min-width: 768px) {
  .method-diffs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}
.method-diff {
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-line);
}
.method-diff__desc {
  margin-top: 0.5rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-muted);
  max-width: 32ch;
}

@media (width >= 1024px) {
  .maniva-method.maniva-layer {
    min-height: 100svh;
    display: flex;
    flex-direction: column;
  }
  .method-inner {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .section-head {
    display: grid;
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
    margin-top: 0;
  }

  /* Rizoma horizontal: viewBox 1280×210; constantes derivadas dele. */
  .method-timeline {
    position: relative;
    flex: 1;
    container-type: inline-size;
  }
  .method-rhizome {
    display: block;
    position: absolute;
    inset-inline: 0;
    top: 0;
    width: 100%;
    pointer-events: none;
  }
  .method-rhizome :deep(svg) {
    display: block;
    width: 100%;
    height: auto;
  }
  .method-steps {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 1.875%;
    row-gap: 0;
    align-content: start;
    position: relative;
  }
  .method-step {
    padding-left: 0;
  }
  .method-step::before {
    display: none;
  }
  .method-step__num {
    left: 0;
    top: calc(1.71875cqw - 1.375rem);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.75rem;
    height: 2.75rem;
    border: 1px solid var(--color-ink);
    background: var(--color-paper);
    color: var(--color-ink);
    font-family: var(--font-ui);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1;
  }
  .method-step__num-text {
    display: inline;
  }
  .method-step__body {
    margin-top: calc(16.40625cqw + 2px);
  }
  .method-step__title {
    font-size: 1.375rem;
    line-height: 1.2;
  }
  .method-step__desc {
    font-size: 0.9375rem;
  }

  .method-diffs {
    margin-top: clamp(2rem, 3vw, 2.5rem);
  }
  .method-diff {
    padding-top: 1.125rem;
  }
  .method-diff__title {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--color-muted);
  }
  .method-diff__desc {
    font-size: 0.8125rem;
  }
  .method-rail {
    margin-top: clamp(2rem, 3vw, 2.5rem);
  }
}
</style>
