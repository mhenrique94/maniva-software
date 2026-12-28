/**
 * Metadados SEO das páginas de conteúdo (serviços, Sobre e case HelpMed).
 */

import { findContentPage } from "../data/contentPages.ts";

export interface ContentPageMeta {
  lang: "pt-BR";
  title: string;
  description: string;
  image: string;
}

export function getContentPageMeta(slug: string): ContentPageMeta {
  const page = findContentPage(slug);
  if (!page) {
    throw new Error(`Página de conteúdo desconhecida: ${slug}`);
  }
  return {
    lang: "pt-BR",
    title: page.title,
    description: page.description,
    image: page.image,
  };
}
