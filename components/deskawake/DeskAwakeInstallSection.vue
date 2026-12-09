<!--
  DeskAwakeInstallSection.vue — faixa 01 — Instalar.

  Cabeçalho 6/6 e cards planos numerados: `.deb` (acento `leaf`), instalação
  sem sudo com link para a tag (acento `ink`) e `SHA256SUMS`/Releases (acento
  `clay`). Flathub e KDE Store só aparecem quando o canal está publicado.
-->
<template>
  <Section variant="surface" class="desk-install" :aria-label="copy.label">
    <Container>
      <div class="desk-head">
        <div class="desk-head__main">
          <p class="t-label">{{ copy.label }}</p>
          <Typography type="heading" level="2" class="desk-head__title">
            {{ copy.title }}
          </Typography>
        </div>
        <Typography
          type="body"
          level="lg"
          tone="secondary"
          class="desk-head__lead"
        >
          {{ copy.lead }}
        </Typography>
      </div>

      <div class="desk-install__grid">
        <Card accent="leaf">
          <template #header>
            <div class="desk-card__head">
              <span class="desk-card__number">{{ copy.cards.deb.number }}</span>
              <Typography type="heading" level="3">
                {{ copy.cards.deb.title }}
              </Typography>
            </div>
          </template>
          <p class="desk-card__desc">{{ copy.cards.deb.description }}</p>
          <CommandSnippet
            class="desk-card__snippet"
            :command="deskawakeConfig.channels.deb.command"
            :copy-label="copy.cards.deb.copyLabel"
            :locale="locale"
          />
          <template #actions>
            <Button
              as="a"
              :href="deskawakeConfig.channels.deb.url"
              variant="primary"
              @click="
                trackDownload(
                  'deb',
                  locale,
                  deskawakeConfig.release.version,
                )
              "
            >
              {{ copy.cards.deb.cta }}
            </Button>
          </template>
        </Card>

        <Card accent="ink">
          <template #header>
            <div class="desk-card__head">
              <span class="desk-card__number">
                {{ copy.cards.installScript.number }}
              </span>
              <Typography type="heading" level="3">
                {{ copy.cards.installScript.title }}
              </Typography>
            </div>
          </template>
          <p class="desk-card__desc">
            {{ copy.cards.installScript.description }}
          </p>
          <CommandSnippet
            class="desk-card__snippet"
            :command="deskawakeConfig.release.installCommand"
            :copy-label="copy.cards.installScript.copyLabel"
            :locale="locale"
          />
          <template #actions>
            <a
              class="desk-link"
              :href="deskawakeConfig.release.installScriptUrl"
              target="_blank"
              rel="noopener"
            >
              {{ copy.cards.installScript.scriptLinkLabel }}
            </a>
          </template>
        </Card>

        <Card accent="clay">
          <template #header>
            <div class="desk-card__head">
              <span class="desk-card__number">
                {{ copy.cards.checksums.number }}
              </span>
              <Typography type="heading" level="3">
                {{ copy.cards.checksums.title }}
              </Typography>
            </div>
          </template>
          <p class="desk-card__desc">{{ copy.cards.checksums.description }}</p>
          <CommandSnippet
            class="desk-card__snippet"
            :command="deskawakeConfig.release.checksumCommand"
            :copy-label="copy.cards.checksums.copyLabel"
            :locale="locale"
          />
          <template #actions>
            <a
              class="desk-link"
              :href="deskawakeConfig.release.checksumsUrl"
              target="_blank"
              rel="noopener"
            >
              {{ copy.cards.checksums.checksumLinkLabel }}
            </a>
            <a
              class="desk-link"
              :href="deskawakeConfig.release.releasesUrl"
              target="_blank"
              rel="noopener"
            >
              {{ copy.cards.checksums.allReleasesLabel }}
            </a>
          </template>
        </Card>

        <Card
          v-for="store in storeCards"
          :key="store.key"
          :accent="store.accent"
        >
          <template #header>
            <Typography type="heading" level="3">
              {{ store.copy.title }}
            </Typography>
          </template>
          <p class="desk-card__desc">
            {{ store.copy.description }}
          </p>
          <p
            v-if="store.note"
            class="desk-card__note"
          >
            {{ store.note }}
          </p>
          <template #actions>
            <StoreBadge
              :store="store.key"
              :href="store.href"
              :alt="store.copy.badgeAlt"
              :locale="locale"
              :version="deskawakeConfig.release.version"
            />
          </template>
        </Card>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from "@layout/Container.vue";
import { Button, Card, Section, Typography } from "@ui";
import { trackDownload } from "@util/ctaActions.js";
import { resolveVisibleStoreChannels } from "@util/deskawakeChannels.ts";
import { computed } from "vue";
import { deskawakeConfig } from "../../data/deskawake.ts";
import CommandSnippet from "./CommandSnippet.vue";
import { resolveDeskAwakeMessages } from "./messages.ts";
import StoreBadge from "./StoreBadge.vue";

const props = defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});

const copy = computed(() => resolveDeskAwakeMessages(props.locale).install);
const visibleStores = resolveVisibleStoreChannels(deskawakeConfig.channels);
const storeCards = computed(() =>
  visibleStores.map((store) => ({
    ...store,
    accent: store.key === "flathub" ? "leaf" : "ink",
    copy: copy.value.cards[store.key],
    note:
      store.key === "kdeStore"
        ? copy.value.cards.kdeStore.coexistenceNote
        : null,
  })),
);
</script>

<style scoped>
.desk-head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}
.desk-head__title {
  margin-top: 1rem;
  max-width: 30ch;
}
.desk-head__lead {
  max-width: 46ch;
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

.desk-install__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
@media (width >= 768px) {
  .desk-install__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 1280px) {
  .desk-install__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.desk-card__head {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}
.desk-card__number {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--color-muted);
}
.desk-card__desc {
  max-width: 42ch;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--color-muted);
}
.desk-card__snippet {
  margin-top: 1.5rem;
}
.desk-install__grid :deep(.maniva-card-actions) {
  padding-top: 1.5rem;
}
.desk-card__note {
  margin-top: 0.75rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-muted);
}
.desk-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-leaf);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
.desk-link:hover {
  color: var(--color-leaf-hover);
}
.desk-link:focus-visible {
  outline: var(--focus-width) solid var(--focus-color);
  outline-offset: var(--focus-offset);
}
</style>
