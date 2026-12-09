/**
 * Dados institucionais do rodapé — coluna institucional, links de navegação
 * e conexões. Consumido por `Footer.vue`.
 *
 * Fonte canônica: CONTEXT.md "Identidade & marca". A sede fiscal não é local
 * de atendimento; o rodapé institucional é o lugar da razão social e do CNPJ.
 */

import { navLinks } from "./nav.js";
import {
  deskAwakePath,
  getShellCopy,
  isHomePath,
} from "./shellI18n.ts";

/** Coluna 1 — Institucional. */
export const company = {
  brand: "Maniva Software",
  legalName: "MANIVA SOFTWARE E TECNOLOGIA LTDA",
  cnpj: "66.739.634/0001-79",
  whatsapp: "+55 15 93618-2755",
  email: "contato@manivasoftware.com.br",
};

/**
 * Coluna 2 — Links de navegação da home (exceto Início).
 * DeskAwake fica apenas em Conexões, sem duplicação.
 */
export function quickLinks({
  links = navLinks,
  pathname = "/",
  locale = "pt-BR",
} = {}) {
  const copy = getShellCopy(locale);
  const onHome = isHomePath(pathname);

  return links
    .filter((link) => link.href.startsWith("#") && link.id !== "inicio")
    .map((link) => ({
      ...link,
      label: copy.navLabels[link.id] ?? link.label,
      href: onHome ? link.href : `/${link.href}`,
      active: false,
    }));
}

/** Coluna 3 — Conexões: HelpMed, DeskAwake interno e LinkedIn. */
export const connections = [
  {
    label: "HelpMed.app",
    href: "https://helpmed.app",
    external: true,
    description:
      "Plataforma de IA para pesquisa e síntese de literatura médica",
  },
  {
    label: "DeskAwake",
    href: deskAwakePath,
    external: false,
    description:
      "Página do DeskAwake, utilitário Linux open-source da Maniva Software",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/maniva-software",
    external: true,
    description: "Maniva Software no LinkedIn",
  },
];

const connectionKeys = {
  "https://helpmed.app": "helpmed",
  [deskAwakePath]: "deskawake",
  "https://www.linkedin.com/company/maniva-software": "linkedin",
};

/** Localiza as descrições das conexões sem alterar links ou flags. */
export function resolveConnections({ items = connections, locale = "pt-BR" } = {}) {
  const { connectionDescriptions } = getShellCopy(locale);

  return items.map((item) => ({
    ...item,
    description:
      connectionDescriptions[connectionKeys[item.href]] ?? item.description,
  }));
}

/** Linha de atuação (contrato CONTEXT.md: remoto, sem cidade de operação). */
export const remoteLine = "Atendimento remoto em todo o Brasil.";

/** Base do rodapé: © ano + tagline canônica no idioma atual. */
export function footerBaseline(
  year = new Date().getFullYear(),
  locale = "pt-BR",
) {
  return `© ${year} Maniva Software · ${getShellCopy(locale).footerTagline}`;
}

/** Classes utilitárias para links do footer (reduced motion). */
export const footerLinkClasses = [
  "motion-safe:transition-colors",
  "motion-safe:duration-150",
  "motion-safe:ease-in-out",
];

export default {
  company,
  quickLinks,
  connections,
  resolveConnections,
  remoteLine,
  footerBaseline,
  footerLinkClasses,
};
