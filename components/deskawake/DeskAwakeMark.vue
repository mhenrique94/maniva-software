<!--
  DeskAwakeMark.vue — símbolo do produto.

  Traço herdado de `deskawake.svg` (22×22), em `currentColor`: dois arcos
  abertos e um pino central. Decorativo por padrão; `label` o promove a
  imagem acessível.
-->
<template>
  <svg
    class="desk-mark"
    :width="size"
    :height="size"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
    >
      <path d="M 15.2394,17.7844 A 8.0 8.0 0 0 1 4.2156,6.7606" />
      <path d="M 6.7606,4.2156 A 8.0 8.0 0 0 1 17.7844,15.2394" />
    </g>
    <circle cx="11" cy="11" r="1.45" fill="currentColor" />
  </svg>
</template>

<script setup lang="ts">
defineProps({
  /** Lado do símbolo, em px ou unidade CSS. */
  size: { type: [Number, String], default: 22 },
});
</script>
