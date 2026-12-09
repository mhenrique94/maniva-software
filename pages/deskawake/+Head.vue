<!--
  Head único das duas rotas do DeskAwake.

  É herdado por `/deskawake/en`; criar um segundo `+Head.vue` dentro de `en/`
  duplicaria `canonical`, `hreflang` e `og:locale`, porque `Head` é cumulativo
  no `vike-vue`.
-->
<template>
  <link rel="canonical" :href="seo.canonicalUrl" />
  <link
    v-for="alternate in seo.alternates"
    :key="alternate.hreflang"
    rel="alternate"
    :hreflang="alternate.hreflang"
    :href="alternate.href"
  />
  <meta property="og:locale" :content="seo.ogLocale" />
  <meta property="og:locale:alternate" :content="seo.ogLocaleAlternate" />
</template>

<script setup lang="ts">
import { usePageContext } from "vike-vue/usePageContext";
import { computed } from "vue";
import {
  getDeskAwakeSeo,
  resolveDeskAwakeLocale,
} from "../../utils/deskawakeSeo.ts";

const pageContext = usePageContext();
const seo = computed(() =>
  getDeskAwakeSeo(resolveDeskAwakeLocale(pageContext?.urlPathname)),
);
</script>
