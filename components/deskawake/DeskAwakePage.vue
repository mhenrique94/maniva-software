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
import DeskAwakeBehaviorSection from "./DeskAwakeBehaviorSection.vue";
import DeskAwakeEngineeringSection from "./DeskAwakeEngineeringSection.vue";
import DeskAwakeHero from "./DeskAwakeHero.vue";
import DeskAwakeInstallSection from "./DeskAwakeInstallSection.vue";

defineProps({
  /** Idioma da página: pt-BR | en. */
  locale: { type: String, default: "pt-BR" },
});
</script>
