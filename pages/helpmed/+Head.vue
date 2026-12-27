<!--
  Head da página /helpmed.

  Página apenas pt-BR: canonical próprio e `og:locale` pt_BR. O canonical da
  home continua exclusivo de `pages/+Head.vue` (condicionado a `isHome`).
-->
<template>
  <link rel="canonical" :href="seo.canonicalUrl" />
  <meta property="og:locale" :content="seo.ogLocale" />
</template>

<script setup lang="ts">
import { getHelpMedSeo } from "../../utils/helpmedSeo.ts";

const seo = getHelpMedSeo();
</script>
