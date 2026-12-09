/**
 * Rotas públicas do DeskAwake e resolução de locale.
 *
 * Módulo mínimo (sem config nem dicionário) para o shell global e o head
 * resolverem rota/idioma sem arrastar o conteúdo do produto para o bundle
 * da home.
 */

import type { DeskAwakeLocale } from "../data/deskawake.ts";

export const deskawakePaths: Record<DeskAwakeLocale, string> = {
  "pt-BR": "/deskawake",
  en: "/deskawake/en",
};

function normalizePathname(urlPathname?: string): string {
  return (urlPathname ?? "/").split(/[?#]/)[0].replace(/\/+$/, "");
}

export function resolveDeskAwakeLocale(urlPathname?: string): DeskAwakeLocale {
  const pathname = normalizePathname(urlPathname);
  return pathname === deskawakePaths.en ? "en" : "pt-BR";
}

/** Verdadeiro apenas em `/deskawake` e `/deskawake/en` (ignora query/hash). */
export function isDeskAwakePath(urlPathname?: string): boolean {
  const pathname = normalizePathname(urlPathname);
  return pathname === deskawakePaths["pt-BR"] || pathname === deskawakePaths.en;
}
