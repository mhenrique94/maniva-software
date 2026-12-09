<!--
  DeskAwakePage.vue — orquestração das faixas do produto.

  Cadência `paper → paper-2 → ink → paper`: hero, instalação, engenharia e
  comportamento. O idioma desce como prop para todas as faixas.
-->
<template>
  <DeskAwakeHero :locale="locale" />
  <DeskAwakeInstallSection :locale="locale" />
  <DeskAwakeEngineeringSection :locale="locale" />
  <DeskAwakeBehaviorSection :locale="locale" />
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import type { DeskAwakeLocale } from "../../data/deskawake.ts";
import {
  pickDeskAwakeRedirectLocale,
  readStoredDeskAwakeLocale,
} from "../../utils/deskawakeLanguage.ts";
import { deskawakePaths } from "../../utils/deskawakeRoutes.ts";
import DeskAwakeBehaviorSection from "./DeskAwakeBehaviorSection.vue";
import DeskAwakeEngineeringSection from "./DeskAwakeEngineeringSection.vue";
import DeskAwakeHero from "./DeskAwakeHero.vue";
import DeskAwakeInstallSection from "./DeskAwakeInstallSection.vue";

const props = defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});

/**
 * Detecção de idioma no cliente: sem escolha explícita no seletor, visita à
 * rota do idioma errado é levada uma vez para o idioma do navegador.
 */
onMounted(() => {
  const currentLocale: DeskAwakeLocale =
    props.locale === "en" ? "en" : "pt-BR";
  const target = pickDeskAwakeRedirectLocale({
    currentLocale,
    browserLanguages: window.navigator.languages,
    storedLocale: readStoredDeskAwakeLocale(),
  });

  if (target) {
    window.location.replace(deskawakePaths[target]);
  }
});
</script>
