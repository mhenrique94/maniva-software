/**
 * Metadados SEO da página `/helpmed`.
 *
 * Página apenas em pt-BR: canonical único, `og:locale` pt_BR e imagem Open
 * Graph dedicada. A rota e o reconhecimento de path vêm do registro único de
 * soluções.
 */

import { helpmedConfig, siteUrl } from "../data/helpmed.ts";
import { helpmedPath, isHelpMedPath } from "../data/solutions.ts";

export { helpmedPath, isHelpMedPath } from "../data/solutions.ts";

export interface HelpMedSeo {
  htmlLang: "pt-BR";
  canonicalUrl: string;
  ogImage: string;
  ogLocale: "pt_BR";
  title: string;
  description: string;
}

export function getHelpMedSeo(): HelpMedSeo {
  return {
    htmlLang: "pt-BR",
    canonicalUrl: `${siteUrl}${helpmedPath}`,
    ogImage: helpmedConfig.seo.ogImage,
    ogLocale: "pt_BR",
    title: helpmedConfig.seo.title,
    description: helpmedConfig.seo.description,
  };
}

export interface HelpMedPageMeta {
  lang: "pt-BR";
  title: string;
  description: string;
  image: string;
}

/** Config do Vike (lang/title/description/image) da página. */
export function getHelpMedPageMeta(): HelpMedPageMeta {
  const seo = getHelpMedSeo();
  return {
    lang: seo.htmlLang,
    title: seo.title,
    description: seo.description,
    image: seo.ogImage,
  };
}
