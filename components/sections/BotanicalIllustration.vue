<!--
  BotanicalIllustration.vue — ilustrações botânicas decorativas.

  Renderiza inline os SVGs de `assets/illustrations/` (fonte única) e herda
  a cor com `currentColor`. Não define tamanho próprio: cada consumidor
  controla dimensões e posição pelo CSS scoped.
-->
<template>
  <span class="maniva-illustration" aria-hidden="true" v-html="svgSource" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import crown from "../../assets/illustrations/maniva-crown.svg?raw";
import trunk from "../../assets/illustrations/maniva-trunk.svg?raw";
import roots from "../../assets/illustrations/maniva-roots.svg?raw";
import rhizome from "../../assets/illustrations/maniva-rhizome-horizontal.svg?raw";

type IllustrationName = "crown" | "trunk" | "roots" | "rhizome";

const props = defineProps<{
  name: IllustrationName;
}>();

const sources: Record<IllustrationName, string> = {
  crown,
  trunk,
  roots,
  rhizome,
};

const svgSource = computed(() => sources[props.name]);
</script>

<style scoped>
.maniva-illustration {
  display: inline-flex;
  color: var(--color-leaf);
}
</style>
