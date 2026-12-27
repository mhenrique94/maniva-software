/**
 * Textos e links localizados do shell global.
 *
 * O shell é compartilhado por `/`, `/helpmed`, `/deskawake` e `/deskawake/en`;
 * apenas a rota inglesa muda rótulos, mensagem do WhatsApp e textos
 * institucionais, preservando marca, razão social, CNPJ, número e e-mail.
 *
 * A lista de soluções (menu `Soluções` e rodapé) vive em `data/solutions.ts`;
 * aqui ficam apenas os rótulos do shell e os re-exports consumidos por
 * `Header.vue`, `Footer.vue` e `MobileActionBar.vue`.
 */

import type { SiteLocale } from "../../data/solutions.ts";
import { isHelpMedPath, isSolutionPath } from "../../data/solutions.ts";
import {
  deskawakePaths,
  isDeskAwakePath as isDeskAwakeRoute,
  resolveDeskAwakeLocale,
} from "../../utils/deskawakeRoutes.ts";
// @ts-expect-error — módulo JS puro, testado com `node --test`
import { defaultMessage, waLink } from "./whatsapp.js";

export { isHelpMedPath, isSolutionPath };

/** Rotas do produto reutilizadas pelo shell. */
export const deskAwakePath = deskawakePaths["pt-BR"];
export const deskAwakeEnPath = deskawakePaths.en;

export interface ShellCopy {
  skipToContent: string;
  headerCtaLabel: string;
  waMessage: string;
  footerCloseTitle: string;
  footerCloseLine: string;
  footerNavTitle: string;
  footerSolutionsTitle: string;
  footerConnectionsTitle: string;
  footerTagline: string;
  remoteLine: string;
  primaryNavLabel: string;
  mobileMenuLabel: string;
  solutionsMenuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLabels: Record<string, string>;
  connectionDescriptions: Record<string, string>;
}

const shellCopy: Record<SiteLocale, ShellCopy> = {
  "pt-BR": {
    skipToContent: "Pular para o conteúdo",
    headerCtaLabel: "Falar no WhatsApp",
    waMessage: defaultMessage,
    footerCloseTitle: "Vamos tirar seu projeto do papel?",
    footerCloseLine: "Conte o que você precisa. A conversa começa no WhatsApp.",
    footerNavTitle: "Navegação",
    footerSolutionsTitle: "Soluções",
    footerConnectionsTitle: "Conexões",
    footerTagline: "Sistemas com raízes sólidas para crescer com propósito.",
    remoteLine: "Atendimento remoto em todo o Brasil.",
    primaryNavLabel: "Navegação principal",
    mobileMenuLabel: "Menu de navegação",
    solutionsMenuLabel: "Menu de soluções",
    openMenuLabel: "Abrir menu",
    closeMenuLabel: "Fechar menu",
    navLabels: {
      inicio: "Início",
      servicos: "Serviços",
      solucoes: "Soluções",
      metodo: "Como trabalhamos",
    },
    connectionDescriptions: {
      linkedin: "Maniva Software no LinkedIn",
    },
  },
  en: {
    skipToContent: "Skip to content",
    headerCtaLabel: "Chat on WhatsApp",
    waMessage:
      "Hi! I found the Maniva website and I'd like to talk about my project.",
    footerCloseTitle: "Shall we get your project off the ground?",
    footerCloseLine:
      "Tell us what you need. The conversation starts on WhatsApp.",
    footerNavTitle: "Navigation",
    footerSolutionsTitle: "Solutions",
    footerConnectionsTitle: "Connections",
    footerTagline: "Systems with solid roots to grow with purpose.",
    remoteLine: "Remote service across Brazil.",
    primaryNavLabel: "Primary navigation",
    mobileMenuLabel: "Navigation menu",
    solutionsMenuLabel: "Solutions menu",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    navLabels: {
      inicio: "Home",
      servicos: "Services",
      solucoes: "Solutions",
      metodo: "How we work",
    },
    connectionDescriptions: {
      linkedin: "Maniva Software on LinkedIn",
    },
  },
};

export interface FooterContentNavItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterContentNav {
  about: FooterContentNavItem;
  caseHelpmed: FooterContentNavItem;
  servicesTitle: string;
  services: readonly FooterContentNavItem[];
}

/** Links de conteúdo das páginas novas: apenas pt-BR; o shell en fica intacto. */
const footerContentNavPt: FooterContentNav = {
  about: { id: "sobre", label: "Sobre", href: "/sobre" },
  caseHelpmed: {
    id: "case-helpmed",
    label: "Case HelpMed",
    href: "/cases/helpmed",
  },
  servicesTitle: "Serviços",
  services: [
    {
      id: "servico-criacao-de-sites",
      label: "Criação de sites",
      href: "/servicos/criacao-de-sites",
    },
    {
      id: "servico-sistemas-sob-medida",
      label: "Sistemas sob medida",
      href: "/servicos/sistemas-sob-medida",
    },
    {
      id: "servico-ia-e-projetos-complexos",
      label: "IA e projetos complexos",
      href: "/servicos/ia-e-projetos-complexos",
    },
  ],
};

export function getFooterContentNav(
  locale: SiteLocale,
): FooterContentNav | null {
  return locale === "en" ? null : footerContentNavPt;
}

/** Normaliza rota para comparação: sem query/hash e sem barra final. */
export function normalizeShellPathname(pathname?: string): string {
  const path = (pathname ?? "/").split(/[?#]/)[0];
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  const withoutTrailing = withLeading.replace(/\/+$/, "");
  return withoutTrailing || "/";
}

export function resolveShellLocale(pathname?: string): SiteLocale {
  return resolveDeskAwakeLocale(pathname);
}

export function isHomePath(pathname?: string): boolean {
  return normalizeShellPathname(pathname) === "/";
}

export function isDeskAwakePath(pathname?: string): boolean {
  return isDeskAwakeRoute(pathname);
}

export function getShellCopy(locale: SiteLocale): ShellCopy {
  return shellCopy[locale] ?? shellCopy["pt-BR"];
}

/**
 * Mantém o link pt-BR intacto e, em inglês, reescreve a mensagem `wa.me`
 * com o número canônico.
 */
export function getShellWaHref(
  locale: SiteLocale,
  baseHrefPt: string,
): string {
  return locale === "en" ? waLink(getShellCopy(locale).waMessage) : baseHrefPt;
}
