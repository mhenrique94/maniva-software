<!--
  HelpMedPage.vue — orquestração das quatro faixas de /helpmed.

  Cadência Clínica Mineral C4: mineral → mineral-surface → ink → mineral,
  entre o Header e o Rodapé globais. Página apenas em pt-BR.
-->
<template>
  <HelpMedHero />
  <HelpMedProductSection />
  <HelpMedEngineeringSection />
  <HelpMedResponsibilitySection />
  <FaqBlock :items="helpmedConfig.faq" title="Perguntas frequentes sobre o HelpMed" />
</template>

<script setup lang="ts">
import FaqBlock from "../content/FaqBlock.vue";
import { helpmedConfig } from "../../data/helpmed.ts";
import HelpMedEngineeringSection from "./HelpMedEngineeringSection.vue";
import HelpMedHero from "./HelpMedHero.vue";
import HelpMedProductSection from "./HelpMedProductSection.vue";
import HelpMedResponsibilitySection from "./HelpMedResponsibilitySection.vue";
</script>
