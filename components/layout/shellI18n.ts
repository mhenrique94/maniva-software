/**
 * Textos e links localizados do shell global.
 *
 * O shell é compartilhado por `/`, `/deskawake` e `/deskawake/en`; apenas a
 * rota inglesa muda rótulos, mensagem do WhatsApp e textos institucionais,
 * preservando marca, razão social, CNPJ, número e e-mail.
 */

import type { DeskAwakeLocale } from "../../data/deskawake.ts";
// @ts-expect-error — módulo JS puro, testado com `node --test`
import { defaultMessage, waLink } from "./whatsapp.js";

/** Rotas do produto reutilizadas pelo shell. */
export const deskAwakePath = "/deskawake";
export const deskAwakeEnPath = "/deskawake/en";

export interface ShellCopy {
  skipToContent: string;
  headerCtaLabel: string;
  waMessage: string;
  footerCloseTitle: string;
  footerCloseLine: string;
  footerNavTitle: string;
  footerConnectionsTitle: string;
  footerTagline: string;
  remoteLine: string;
  primaryNavLabel: string;
  mobileMenuLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLabels: Record<string, string>;
  connectionDescriptions: Record<string, string>;
}

const shellCopy: Record<DeskAwakeLocale, ShellCopy> = {
  "pt-BR": {
    skipToContent: "Pular para o conteúdo",
    headerCtaLabel: "Falar no WhatsApp",
    waMessage: defaultMessage,
    footerCloseTitle: "Vamos tirar seu projeto do papel?",
    footerCloseLine: "Conte o que você precisa. A conversa começa no WhatsApp.",
    footerNavTitle: "Navegação",
    footerConnectionsTitle: "Conexões",
    footerTagline:
      "Sistemas com raízes sólidas para crescer com propósito.",
    remoteLine: "Atendimento remoto em todo o Brasil.",
    primaryNavLabel: "Navegação principal",
    mobileMenuLabel: "Menu de navegação",
    openMenuLabel: "Abrir menu",
    closeMenuLabel: "Fechar menu",
    navLabels: {
      inicio: "Início",
      solucoes: "Soluções",
      helpmed: "HelpMed",
      deskawake: "DeskAwake",
      metodo: "Como trabalhamos",
    },
    connectionDescriptions: {
      helpmed: "Plataforma de IA para pesquisa e síntese de literatura médica",
      deskawake:
        "Página do DeskAwake, utilitário Linux open-source da Maniva Software",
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
    footerConnectionsTitle: "Connections",
    footerTagline: "Systems with solid roots to grow with purpose.",
    remoteLine: "Remote service across Brazil.",
    primaryNavLabel: "Primary navigation",
    mobileMenuLabel: "Navigation menu",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    navLabels: {
      inicio: "Home",
      solucoes: "Solutions",
      helpmed: "HelpMed",
      deskawake: "DeskAwake",
      metodo: "How we work",
    },
    connectionDescriptions: {
      helpmed: "AI platform for medical literature research and synthesis",
      deskawake:
        "DeskAwake page, Maniva Software's open-source Linux utility",
      linkedin: "Maniva Software on LinkedIn",
    },
  },
};

/** Normaliza rota para comparação: sem query/hash e sem barra final. */
export function normalizeShellPathname(pathname?: string): string {
  const path = (pathname ?? "/").split(/[?#]/)[0];
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  const withoutTrailing = withLeading.replace(/\/+$/, "");
  return withoutTrailing || "/";
}

export function resolveShellLocale(pathname?: string): DeskAwakeLocale {
  const path = normalizeShellPathname(pathname);
  return path === deskAwakeEnPath ? "en" : "pt-BR";
}

export function isHomePath(pathname?: string): boolean {
  return normalizeShellPathname(pathname) === "/";
}

export function isDeskAwakePath(pathname?: string): boolean {
  const path = normalizeShellPathname(pathname);
  return path === deskAwakePath || path === deskAwakeEnPath;
}

export function getShellCopy(locale: DeskAwakeLocale): ShellCopy {
  return shellCopy[locale] ?? shellCopy["pt-BR"];
}

/**
 * Mantém o link pt-BR intacto e, em inglês, reescreve a mensagem `wa.me`
 * com o número canônico.
 */
export function getShellWaHref(
  locale: DeskAwakeLocale,
  baseHrefPt: string,
): string {
  return locale === "en"
    ? waLink(getShellCopy(locale).waMessage)
    : baseHrefPt;
}
