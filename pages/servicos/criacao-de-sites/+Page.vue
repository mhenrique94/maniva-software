<template>
  <ContentPage :page="page" />
</template>

<script setup lang="ts">
import ContentPage from "../../../components/content/ContentPage.vue";
import { findContentPage } from "../../../data/contentPages.ts";

const page = findContentPage("servicos/criacao-de-sites");
if (!page) {
  throw new Error("Página de conteúdo não encontrada: servicos/criacao-de-sites");
}
</script>
