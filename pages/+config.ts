import type { Config } from "vike/types";
import vikeVue from "vike-vue/config";
import { homeSeo } from "../data/site.ts";

// Default config (can be overridden by pages)
// https://vike.dev/config

const config: Config = {
  // https://vike.dev/head-tags
  lang: homeSeo.lang,
  title: homeSeo.title,
  description: homeSeo.description,
  image: homeSeo.image,

  // Atributos do <html> (lidos pelo vike)
  htmlAttributes: {
    "data-type": "service",
    "data-radius": "sharp",
    "data-buttons": "solid",
  },

  // https://vike.dev/pre-rendering (SSG)
  prerender: {
    keepDistServer: true,
    // Cloudflare Pages serve /deskawake a partir de deskawake.html (200),
    // em vez de redirecionar /deskawake para /deskawake/ (308).
    noExtraDir: true,
  },

  extends: [vikeVue],
};

export default config;
