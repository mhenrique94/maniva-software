<!-- https://vike.dev/Head -->

<template>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://www.googletagmanager.com" />
  <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
  <link rel="manifest" href="/manifest.json" />
  <meta name="theme-color" content="#E4EFE6" />
  <link rel="apple-touch-icon" href="/images/icons/icon-192x192.png" />

  <link v-if="meta.canonicalUrl" rel="canonical" :href="meta.canonicalUrl" />
  <link
    v-for="alternate in meta.alternates"
    :key="alternate.hreflang"
    rel="alternate"
    :hreflang="alternate.hreflang"
    :href="alternate.href"
  />
  <meta v-if="meta.robots" name="robots" :content="meta.robots" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" :content="siteName" />
  <meta property="og:locale" :content="meta.ogLocale" />
  <meta
    v-if="meta.ogLocaleAlternate"
    property="og:locale:alternate"
    :content="meta.ogLocaleAlternate"
  />
  <meta v-if="meta.canonicalUrl" property="og:url" :content="meta.canonicalUrl" />
  <meta property="og:image:alt" :content="meta.imageAlt" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="page-type" content="service" />
  <meta name="site-kind" content="other" />
  <meta name="twitter:title" :content="meta.title" />
  <meta name="twitter:description" :content="meta.description" />
  <meta name="twitter:image" :content="meta.image" />

  <link
    v-if="meta.preloadImage"
    rel="preload"
    as="image"
    :href="meta.preloadImage.href"
    :imagesrcset="meta.preloadImage.imagesrcset"
    :imagesizes="meta.preloadImage.imagesizes"
    :type="meta.preloadImage.type"
  />

  <template v-if="stylesheetsInline">
    <style v-for="[href, css] in stylesheetsInline" :key="href" v-html="css"></style>
  </template>
</template>

<script setup lang="ts">
import { usePageContext } from "vike-vue/usePageContext";
import { computed } from "vue";
import { siteName } from "../data/site.ts";
import { resolvePageMeta } from "../utils/pageSeo.ts";
import "../assets/css/input.css";

const pageContext = usePageContext();
const stylesheetsInline = pageContext?.stylesheetsInline;
const meta = computed(() => resolvePageMeta(pageContext?.urlPathname));
</script>
