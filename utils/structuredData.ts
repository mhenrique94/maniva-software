/**
 * Structured data (JSON-LD) da Maniva Software em grafo único.
 *
 * `Organization` + `WebSite` em todas as rotas; `WebPage`/`AboutPage` nas
 * rotas indexáveis; `SoftwareApplication` nos produtos. Sem `FAQPage`,
 * `aggregateRating` ou `review`.
 */

import { deskawakeConfig } from "../data/deskawake.ts";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import { helpmedConfig } from "../data/helpmed.ts";
import {
  legalName,
  linkedinUrl,
  siteName,
  siteUrl,
  taxId,
} from "../data/site.ts";
import { normalizePathname } from "./pathname.ts";
import { resolvePageMeta } from "./pageSeo.ts";

export interface JsonLdGraph {
  "@context": "https://schema.org";
  "@graph": Array<Record<string, unknown>>;
}

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const helpmedId = `${siteUrl}/helpmed#software`;
const deskawakeId = `${siteUrl}/deskawake#software`;

function organizationNode(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteName,
    legalName,
    taxId,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/icons/icon-512x512.png`,
    },
    sameAs: [linkedinUrl],
    areaServed: "BR",
    description:
      "Sites, sistemas e produtos de IA sob medida. Engenharia de quem colocou o HelpMed em produção. Atendimento remoto em todo o Brasil.",
  };
}

function websiteNode(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteName,
    url: `${siteUrl}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": organizationId },
  };
}

function helpmedNode(): Record<string, unknown> {
  return {
    "@type": "SoftwareApplication",
    "@id": helpmedId,
    name: "HelpMed",
    applicationCategory: "ResearchApplication",
    operatingSystem: "Web",
    description: helpmedConfig.seo.schemaDescription,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    url: helpmedConfig.productUrl,
    mainEntityOfPage: `${siteUrl}/helpmed`,
    inLanguage: "pt-BR",
    screenshot: `${siteUrl}${helpmedConfig.hero.screenshot.fallbackSrc}`,
    featureList: helpmedConfig.product.cards.map((card) => card.title),
  };
}

function deskawakeNode(locale: "pt-BR" | "en"): Record<string, unknown> {
  const meta = resolvePageMeta(
    locale === "en" ? "/deskawake/en" : "/deskawake",
  );
  return {
    "@type": "SoftwareApplication",
    "@id": deskawakeId,
    name: "DeskAwake",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Linux",
    softwareVersion: deskawakeConfig.release.version,
    license: "https://opensource.org/license/mit",
    description: deskawakeMessages[locale].seo.schemaDescription,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    url: meta.canonicalUrl,
    downloadUrl: deskawakeConfig.release.debDownloadUrl,
    codeRepository: deskawakeConfig.release.repoUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    inLanguage: locale,
  };
}

export function getStructuredDataGraph(pathname?: string): JsonLdGraph {
  const route = normalizePathname(pathname);
  const meta = resolvePageMeta(route);
  const graph: Array<Record<string, unknown>> = [
    organizationNode(),
    websiteNode(),
  ];

  if (!meta.indexable || !meta.canonicalUrl) {
    return { "@context": "https://schema.org", "@graph": graph };
  }

  const aboutId =
    route === "/helpmed" || route === "/cases/helpmed"
      ? helpmedId
      : route === "/deskawake" || route === "/deskawake/en"
        ? deskawakeId
        : null;

  const pageNode: Record<string, unknown> = {
    "@type": route === "/sobre" ? "AboutPage" : "WebPage",
    "@id": `${meta.canonicalUrl}#webpage`,
    url: meta.canonicalUrl,
    name: meta.title,
    inLanguage: meta.lang,
    isPartOf: { "@id": websiteId },
  };
  if (aboutId) {
    pageNode.about = { "@id": aboutId };
  }
  graph.push(pageNode);

  if (route === "/helpmed") {
    graph.push(helpmedNode());
  }
  if (route === "/deskawake" || route === "/deskawake/en") {
    graph.push(deskawakeNode(route === "/deskawake/en" ? "en" : "pt-BR"));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
