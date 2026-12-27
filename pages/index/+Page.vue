<template>
  <HeroSection />
  <SegmentsSection />
  <StatementSection />
  <MethodologySection />
  <FaqBlock :items="homeFaq" title="Perguntas frequentes" />

  <Head />
</template>

<script setup lang="ts">
import HeroSection from "../../components/sections/HeroSection.vue";
import SegmentsSection from "../../components/sections/SegmentsSection.vue";
import StatementSection from "../../components/sections/StatementSection.vue";
import FaqBlock from "../../components/content/FaqBlock.vue";
import { defineAsyncComponent } from "vue";
import { Head } from "vike-vue/Head";
import { homeFaq } from "../../data/site.ts";

const MethodologySection = defineAsyncComponent(
  () => import("../../components/sections/MethodologySection.vue"),
);
</script>
