<!--
  DeskAwakeHero.vue — abertura do produto.

  Split 6/6 em `paper`: metadados com seletor `PT · EN` real (link, funciona
  sem JS), `h1` Fraunces, subtítulo, CTAs `.deb` (sem `data-hero-cta`) e
  GitHub, nota de ociosidade e o palco interativo à direita.
-->
<template>
  <Section variant="paper" class="desk-hero" aria-label="DeskAwake">
    <Container class="desk-hero__grid">
      <div class="desk-hero__copy">
        <div class="desk-hero__meta">
          <p class="t-label">{{ copy.hero.metaLine }}</p>
          <nav class="desk-hero__lang" :aria-label="copy.hero.langSwitchLabel">
            <a
              :href="deskAwakePath"
              hreflang="pt-BR"
              lang="pt-BR"
              :aria-current="isPt ? 'page' : null"
              @click="rememberDeskAwakeLocale('pt-BR')"
            >
              PT
            </a>
            <span aria-hidden="true">·</span>
            <a
              :href="deskAwakeEnPath"
              hreflang="en"
              lang="en"
              :aria-current="isPt ? null : 'page'"
              @click="rememberDeskAwakeLocale('en')"
            >
              EN
            </a>
          </nav>
        </div>

        <Typography type="display" class="desk-hero__title">
          {{ copy.hero.title }}
        </Typography>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="desk-hero__lead"
        >
          {{ copy.hero.lead }}
        </Typography>

        <div class="desk-hero__actions">
          <Button
            as="a"
            :href="deskawakeConfig.release.debDownloadUrl"
            variant="primary"
            @click="trackDownload('deb', locale, deskawakeConfig.release.version)"
          >
            {{ copy.hero.primaryCta }}
          </Button>
          <Button
            as="a"
            :href="deskawakeConfig.release.repoUrl"
            variant="secondary"
            target="_blank"
            rel="noopener"
          >
            {{ copy.hero.secondaryCta }}
          </Button>
        </div>

        <p class="desk-hero__idle">{{ copy.hero.idleNote }}</p>
      </div>

      <DeskAwakeStage :locale="locale" class="desk-hero__stage" />
    </Container>
  </Section>
</template>

<script setup lang="ts">
import { deskAwakeEnPath, deskAwakePath } from "@layout";
import Container from "@layout/Container.vue";
import { Button, Section, Typography } from "@ui";
import { trackDownload } from "@util/ctaActions.js";
import { computed } from "vue";
import { deskawakeConfig } from "../../data/deskawake.ts";
import { rememberDeskAwakeLocale } from "../../utils/deskawakeLanguage.ts";
import DeskAwakeStage from "./DeskAwakeStage.vue";
import { resolveDeskAwakeMessages } from "./messages.ts";

const props = defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});

const copy = computed(() => resolveDeskAwakeMessages(props.locale));
const isPt = computed(() => props.locale !== "en");
</script>

<style scoped>
.desk-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 4rem);
  align-items: start;
}
@media (width >= 1024px) {
  .desk-hero__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.5rem;
  }
  .desk-hero__copy,
  .desk-hero__stage {
    grid-column: span 6;
  }
}
.desk-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 36rem;
}
.desk-hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
}
.desk-hero__lang {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.4;
}
.desk-hero__lang a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: var(--color-muted);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.2rem;
}
.desk-hero__lang a:hover,
.desk-hero__lang a[aria-current="page"] {
  color: var(--color-ink);
  text-decoration-color: currentColor;
}
.desk-hero__lang a:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
.desk-hero__lang span {
  color: var(--color-muted);
}
.desk-hero__title {
  margin-top: 1.5rem;
  max-width: 18ch;
}
.desk-hero__lead {
  margin-top: 1.5rem;
  max-width: 46ch;
}
.desk-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}
.desk-hero__idle {
  margin-top: 1.5rem;
  max-width: 44ch;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-muted);
}
.desk-hero__stage {
  min-width: 0;
  width: 100%;
}
</style>
