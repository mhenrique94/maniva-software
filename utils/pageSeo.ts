/**
 * Resolvedor único de metadados SEO por rota.
 *
 * Reúne home, produtos, páginas de conteúdo e a página de erro; alimenta o
 * head global, o JSON-LD, o sitemap e as verificações de build/produção.
 */

import { contentPages } from "../data/contentPages.ts";
import { helpmedConfig } from "../data/helpmed.ts";
import {
  defaultOgImageAlt,
  homeSeo,
  siteUrl,
} from "../data/site.ts";
import { getContentPageMeta } from "./contentSeo.ts";
import { getDeskAwakeSeo } from "./deskawakeSeo.ts";
import { getHelpMedSeo } from "./helpmedSeo.ts";
import { normalizePathname } from "./pathname.ts";

export interface SeoAlternate {
  hreflang: "pt-BR" | "en" | "x-default";
  href: string;
}

export interface SeoPreloadImage {
  href: string;
  imagesrcset: string;
  imagesizes: string;
  type: string;
}

export interface PageMeta {
  path: string;
  lang: "pt-BR" | "en";
  title: string;
  description: string;
  canonicalUrl: string | null;
  image: string;
  imageAlt: string;
  ogLocale: "pt_BR" | "en_US";
  ogLocaleAlternate?: "pt_BR" | "en_US";
  alternates: SeoAlternate[];
  indexable: boolean;
  robots?: string;
  preloadImage?: SeoPreloadImage;
}

const ERROR_PATH = "/404";
const ERROR_TITLE = "Página não encontrada — erro 404 | Maniva Software";
const ERROR_DESCRIPTION =
  "A página que você procura não existe ou foi movida. Volte ao início ou fale com a Maniva Software para encontrar o que precisa.";

function helpmedPreload(): SeoPreloadImage {
  const screenshot = helpmedConfig.hero.screenshot;
  return {
    href: "/images/screenshot_pubmed-scielo-800.avif",
    imagesrcset: screenshot.avifSrcset,
    imagesizes: screenshot.sizes,
    type: "image/avif",
  };
}

function routeMeta(route: string): PageMeta | null {
  if (route === "/") {
    return {
      path: "/",
      lang: homeSeo.lang,
      title: homeSeo.title,
      description: homeSeo.description,
      canonicalUrl: `${siteUrl}/`,
      image: homeSeo.image,
      imageAlt: homeSeo.imageAlt,
      ogLocale: homeSeo.ogLocale,
      alternates: [],
      indexable: true,
    };
  }

  if (route === "/helpmed") {
    const seo = getHelpMedSeo();
    return {
      path: route,
      lang: seo.htmlLang,
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      image: seo.ogImage,
      imageAlt: seo.ogImageAlt,
      ogLocale: seo.ogLocale,
      alternates: [],
      indexable: true,
      preloadImage: helpmedPreload(),
    };
  }

  if (route === "/deskawake" || route === "/deskawake/en") {
    const locale = route === "/deskawake/en" ? "en" : "pt-BR";
    const seo = getDeskAwakeSeo(locale);
    return {
      path: route,
      lang: seo.htmlLang,
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      image: seo.ogImage,
      imageAlt: seo.ogImageAlt,
      ogLocale: seo.ogLocale,
      ogLocaleAlternate: seo.ogLocaleAlternate,
      alternates: seo.alternates,
      indexable: true,
    };
  }

  const contentPage = contentPages.find((page) => page.path === route);
  if (contentPage) {
    const meta = getContentPageMeta(contentPage.slug);
    return {
      path: route,
      lang: meta.lang,
      title: meta.title,
      description: meta.description,
      canonicalUrl: `${siteUrl}${route}`,
      image: meta.image,
      imageAlt: contentPage.imageAlt,
      ogLocale: "pt_BR",
      alternates: [],
      indexable: true,
    };
  }

  return null;
}

export function getErrorPageMeta(): PageMeta {
  return {
    path: ERROR_PATH,
    lang: "pt-BR",
    title: ERROR_TITLE,
    description: ERROR_DESCRIPTION,
    canonicalUrl: null,
    image: homeSeo.image,
    imageAlt: defaultOgImageAlt,
    ogLocale: "pt_BR",
    alternates: [],
    indexable: false,
    robots: "noindex, follow",
  };
}

/**
 * Resolve os metadados da rota; rota desconhecida ou `/404` recebe o
 * metadado de erro (`noindex, follow`, sem canonical).
 */
export function resolvePageMeta(pathname?: string): PageMeta {
  const route = normalizePathname(pathname);

  if (route === ERROR_PATH || route === "/404.html") {
    return getErrorPageMeta();
  }

  const meta = routeMeta(route);
  if (meta) return meta;

  return { ...getErrorPageMeta(), path: route };
}

/** Lista de paths canônicos indexáveis, incluindo as páginas de conteúdo. */
export function getIndexableRoutes(): readonly string[] {
  return [
    "/",
    "/helpmed",
    "/deskawake",
    "/deskawake/en",
    ...contentPages.map((page) => page.path),
  ];
}

/** Mapa path → arquivos de origem usados para o `lastmod` do sitemap. */
export function getSitemapSourcePaths(): Record<string, readonly string[]> {
  return {
    "/": [
      "pages/index/+Page.vue",
      "components/sections/content.js",
      "components/sections/HeroSection.vue",
      "components/sections/SegmentsSection.vue",
      "components/sections/SegmentCard.vue",
      "components/sections/StatementSection.vue",
      "components/sections/MethodologySection.vue",
      "components/content/FaqBlock.vue",
      "data/site.ts",
    ],
    "/helpmed": [
      "pages/helpmed/+Page.vue",
      "pages/helpmed/+config.ts",
      "components/helpmed/HelpMedPage.vue",
      "components/helpmed/HelpMedHero.vue",
      "components/helpmed/HelpMedEngineeringSection.vue",
      "components/content/FaqBlock.vue",
      "data/helpmed.ts",
    ],
    "/deskawake": [
      "pages/deskawake/+Page.vue",
      "pages/deskawake/+config.ts",
      "components/deskawake/DeskAwakePage.vue",
      "components/deskawake/DeskAwakeHero.vue",
      "data/deskawake.ts",
      "data/deskawake-i18n.ts",
    ],
    "/deskawake/en": [
      "pages/deskawake/en/+Page.vue",
      "pages/deskawake/en/+config.ts",
      "components/deskawake/DeskAwakePage.vue",
      "components/deskawake/DeskAwakeHero.vue",
      "data/deskawake.ts",
      "data/deskawake-i18n.ts",
    ],
    "/servicos/criacao-de-sites": [
      "pages/servicos/criacao-de-sites/+Page.vue",
      "pages/servicos/criacao-de-sites/+config.ts",
      "components/content/ContentPage.vue",
      "components/content/FaqBlock.vue",
      "data/contentPages.ts",
      "data/site.ts",
    ],
    "/servicos/sistemas-sob-medida": [
      "pages/servicos/sistemas-sob-medida/+Page.vue",
      "pages/servicos/sistemas-sob-medida/+config.ts",
      "components/content/ContentPage.vue",
      "components/content/FaqBlock.vue",
      "data/contentPages.ts",
      "data/site.ts",
    ],
    "/servicos/ia-e-projetos-complexos": [
      "pages/servicos/ia-e-projetos-complexos/+Page.vue",
      "pages/servicos/ia-e-projetos-complexos/+config.ts",
      "components/content/ContentPage.vue",
      "components/content/FaqBlock.vue",
      "data/contentPages.ts",
      "data/site.ts",
    ],
    "/sobre": [
      "pages/sobre/+Page.vue",
      "pages/sobre/+config.ts",
      "components/content/ContentPage.vue",
      "data/contentPages.ts",
      "data/site.ts",
    ],
    "/cases/helpmed": [
      "pages/cases/helpmed/+Page.vue",
      "pages/cases/helpmed/+config.ts",
      "components/content/ContentPage.vue",
      "data/contentPages.ts",
      "data/helpmed.ts",
    ],
  };
}
