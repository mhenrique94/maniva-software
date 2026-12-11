/**
 * Structured data (JSON-LD) da Maniva Software.
 *
 * `Organization` descreve a empresa (marca, razão social, CNPJ, atuação
 * remota no Brasil); `SoftwareApplication` descreve o HelpMed e o DeskAwake
 * como produtos próprios; `WebSite` descreve a landing. Não há `FAQPage`:
 * não existe FAQ visível na página.
 */

import {
  deskawakeConfig,
  type DeskAwakeLocale,
} from "../data/deskawake.ts";
import { deskawakeMessages } from "../data/deskawake-i18n.ts";
import { helpmedConfig, siteUrl } from "../data/helpmed.ts";
import { helpmedPath } from "../data/solutions.ts";
import { getDeskAwakeSeo } from "./deskawakeSeo.ts";

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Maniva Software",
  legalName: "MANIVA SOFTWARE E TECNOLOGIA LTDA",
  taxId: "66.739.634/0001-79",
  url: "https://manivasoftware.com.br",
  sameAs: ["https://www.linkedin.com/company/maniva-software"],
  areaServed: "BR",
  description:
    "Sites, sistemas e produtos de IA sob medida. Engenharia de quem colocou o HelpMed em produção. Atendimento remoto em todo o Brasil.",
});

export const getHelpMedSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HelpMed",
  applicationCategory: "ResearchApplication",
  operatingSystem: "Web",
  description: helpmedConfig.seo.schemaDescription,
  author: {
    "@type": "Organization",
    name: "Maniva Software",
  },
  publisher: {
    "@type": "Organization",
    name: "Maniva Software",
  },
  url: helpmedConfig.productUrl,
  mainEntityOfPage: `${siteUrl}${helpmedPath}`,
  inLanguage: "pt-BR",
});

export const getWebSiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Maniva Software",
  url: "https://manivasoftware.com.br",
  inLanguage: "pt-BR",
});

export const getDeskAwakeSchema = (
  locale: DeskAwakeLocale,
): Record<string, unknown> => {
  const seo = getDeskAwakeSeo(locale);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "DeskAwake",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Linux",
    softwareVersion: deskawakeConfig.release.version,
    license: "https://opensource.org/license/mit",
    description: deskawakeMessages[locale].seo.schemaDescription,
    author: {
      "@type": "Organization",
      name: "Maniva Software",
    },
    publisher: {
      "@type": "Organization",
      name: "Maniva Software",
    },
    url: seo.canonicalUrl,
    inLanguage: locale,
  };
};
