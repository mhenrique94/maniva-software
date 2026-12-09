/**
 * Metadados SEO do DeskAwake por idioma.
 *
 * A rota decide o locale e, a partir dele, o canonical, os pares `hreflang`
 * (`pt-BR`, `en`, `x-default`), o `og:locale` e a imagem Open Graph dedicada.
 */

import { deskawakeConfig, siteUrl, type DeskAwakeLocale } from "../data/deskawake.ts";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";

const paths: Record<DeskAwakeLocale, string> = {
  "pt-BR": "/deskawake",
  en: "/deskawake/en",
};

export interface DeskAwakeSeo {
  locale: DeskAwakeLocale;
  htmlLang: "pt-BR" | "en";
  canonicalUrl: string;
  ogImage: string;
  ogLocale: "pt_BR" | "en_US";
  ogLocaleAlternate: "en_US" | "pt_BR";
  alternates: Array<{
    hreflang: "pt-BR" | "en" | "x-default";
    href: string;
  }>;
  title: string;
  description: string;
}

export function resolveDeskAwakeLocale(urlPathname?: string): DeskAwakeLocale {
  const pathname = (urlPathname ?? "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return pathname === paths.en ? "en" : "pt-BR";
}

export function getDeskAwakeSeo(locale: DeskAwakeLocale): DeskAwakeSeo {
  const messages = deskawakeMessages[locale];
  const canonicalUrl = `${siteUrl}${paths[locale]}`;

  return {
    locale,
    htmlLang: locale,
    canonicalUrl,
    ogImage: deskawakeConfig.seo.ogImages[locale],
    ogLocale: locale === "pt-BR" ? "pt_BR" : "en_US",
    ogLocaleAlternate: locale === "pt-BR" ? "en_US" : "pt_BR",
    alternates: [
      { hreflang: "pt-BR", href: `${siteUrl}${paths["pt-BR"]}` },
      { hreflang: "en", href: `${siteUrl}${paths.en}` },
      { hreflang: "x-default", href: `${siteUrl}${paths["pt-BR"]}` },
    ],
    title: messages.seo.title,
    description: messages.seo.description,
  };
}
