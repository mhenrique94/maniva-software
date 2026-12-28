/**
 * Metadados SEO do DeskAwake por idioma.
 *
 * A rota decide o locale e, a partir dele, o canonical, os pares `hreflang`
 * (`pt-BR`, `en`, `x-default`), o `og:locale` e a imagem Open Graph dedicada.
 */

import {
  type DeskAwakeLocale,
  deskawakeConfig,
  siteUrl,
} from "../data/deskawake.ts";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import { deskawakePaths } from "./deskawakeRoutes.ts";

export {
  deskawakePaths,
  isDeskAwakePath,
  resolveDeskAwakeLocale,
} from "./deskawakeRoutes.ts";

export interface DeskAwakeSeo {
  locale: DeskAwakeLocale;
  htmlLang: "pt-BR" | "en";
  canonicalUrl: string;
  ogImage: string;
  ogImageAlt: string;
  ogLocale: "pt_BR" | "en_US";
  ogLocaleAlternate: "en_US" | "pt_BR";
  alternates: Array<{
    hreflang: "pt-BR" | "en" | "x-default";
    href: string;
  }>;
  title: string;
  description: string;
}

export function getDeskAwakeSeo(locale: DeskAwakeLocale): DeskAwakeSeo {
  const messages = deskawakeMessages[locale];
  const canonicalUrl = `${siteUrl}${deskawakePaths[locale]}`;

  return {
    locale,
    htmlLang: locale,
    canonicalUrl,
    ogImage: deskawakeConfig.seo.ogImages[locale],
    ogImageAlt: messages.seo.ogImageAlt,
    ogLocale: locale === "pt-BR" ? "pt_BR" : "en_US",
    ogLocaleAlternate: locale === "pt-BR" ? "en_US" : "pt_BR",
    alternates: [
      { hreflang: "pt-BR", href: `${siteUrl}${deskawakePaths["pt-BR"]}` },
      { hreflang: "en", href: `${siteUrl}${deskawakePaths.en}` },
      { hreflang: "x-default", href: `${siteUrl}${deskawakePaths["pt-BR"]}` },
    ],
    title: messages.seo.title,
    description: messages.seo.description,
  };
}

export interface DeskAwakePageMeta {
  lang: DeskAwakeSeo["htmlLang"];
  title: string;
  description: string;
  image: string;
}

/** Config do Vike (lang/title/description/image) derivada do SEO do locale. */
export function getDeskAwakePageMeta(
  locale: DeskAwakeLocale,
): DeskAwakePageMeta {
  const seo = getDeskAwakeSeo(locale);
  return {
    lang: seo.htmlLang,
    title: seo.title,
    description: seo.description,
    image: seo.ogImage,
  };
}
