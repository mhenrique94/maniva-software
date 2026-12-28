/**
 * Dados institucionais do rodapé — coluna institucional, links de navegação,
 * soluções e conexões. Consumido por `Footer.vue`.
 *
 * Fonte canônica: CONTEXT.md "Identidade & marca". A sede fiscal não é local
 * de atendimento; o rodapé institucional é o lugar da razão social e do CNPJ.
 * As soluções (HelpMed e DeskAwake) vêm de `data/solutions.ts`, a mesma fonte
 * do menu `Soluções` do Header.
 */

import { resolveSolutions } from "../../data/solutions.ts";
import {
  contactEmail,
  legalName,
  siteName,
  taxId,
  whatsappDisplay,
} from "../../data/site.ts";
import { navLinks } from "./nav.js";
import {
  getFooterContentNav,
  getShellCopy,
  isHomePath,
  normalizeShellPathname,
} from "./shellI18n.ts";

/** Coluna 1 — Institucional. */
export const company = {
  brand: siteName,
  legalName,
  cnpj: taxId,
  whatsapp: whatsappDisplay,
  email: contactEmail,
};

/** Coluna 2 — Links de navegação da home. */
export function quickLinks({
  links = navLinks,
  pathname = "/",
  locale = "pt-BR",
} = {}) {
  const copy = getShellCopy(locale);
  const onHome = isHomePath(pathname);

  return links
    .filter((link) => link.href?.startsWith("#"))
    .map((link) => ({
      ...link,
      label: copy.navLabels[link.id] ?? link.label,
      href: onHome ? link.href : `/${link.href}`,
      active: false,
    }));
}

/**
 * Links de conteúdo pt-BR da coluna Navegação: Sobre, Case HelpMed e o grupo
 * Serviços. Em inglês não existem (retorna `null`).
 */
export function resolveFooterContentLinks({
  locale = "pt-BR",
  pathname = "/",
} = {}) {
  const nav = getFooterContentNav(locale);
  if (!nav) return null;

  const current = normalizeShellPathname(pathname);
  const withActive = (item) => ({
    ...item,
    active: current === item.href,
  });

  return {
    about: withActive(nav.about),
    caseHelpmed: withActive(nav.caseHelpmed),
    servicesTitle: nav.servicesTitle,
    services: nav.services.map(withActive),
  };
}

/**
 * Coluna 3 — Soluções: HelpMed e DeskAwake como links internos, com estado
 * `active` pela rota atual.
 */
export function resolveFooterSolutions({
  locale = "pt-BR",
  pathname = "/",
} = {}) {
  return resolveSolutions({ locale, pathname }).map((solution) => ({
    id: solution.id,
    label: solution.label,
    href: solution.href,
    external: false,
    description: solution.description,
    active: solution.active,
  }));
}

/** Coluna 3 — Conexões: apenas LinkedIn externo. */
export const connections = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/maniva-software",
    external: true,
    description: "Maniva Software no LinkedIn",
  },
];

const connectionKeys = {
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
  resolveFooterContentLinks,
  resolveFooterSolutions,
  connections,
  resolveConnections,
  remoteLine,
  footerBaseline,
  footerLinkClasses,
};
