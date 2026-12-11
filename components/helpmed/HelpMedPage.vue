<!--
  HelpMedPage.vue — orquestração das quatro faixas de /helpmed.

  Cadência Clínica Mineral C4: mineral → mineral-surface → ink → mineral,
  entre o Header (copa F3) e o Rodapé (raiz F3). Página apenas em pt-BR.
-->
<template>
  <HelpMedHero />
  <HelpMedProductSection />
  <HelpMedEngineeringSection />
  <HelpMedResponsibilitySection />
</template>

<script setup lang="ts">
import HelpMedEngineeringSection from "./HelpMedEngineeringSection.vue";
import HelpMedHero from "./HelpMedHero.vue";
import HelpMedProductSection from "./HelpMedProductSection.vue";
import HelpMedResponsibilitySection from "./HelpMedResponsibilitySection.vue";
</script>
