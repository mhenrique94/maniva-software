/**
 * Detecção de idioma do DeskAwake.
 *
 * A rota define o idioma do HTML estático (`/deskawake` em pt-BR e
 * `/deskawake/en` em inglês). No cliente, quem ainda não escolheu um idioma
 * no seletor é levado uma única vez para a rota do idioma preferido do
 * navegador (`navigator.languages`, que reflete o `Accept-Language`). A
 * escolha explícita fica em `localStorage` e vence a detecção.
 */

import type { DeskAwakeLocale } from "../data/deskawake.ts";

export const DESKAWAKE_LOCALE_STORAGE_KEY = "deskawake.locale";

const SUPPORTED_LOCALES: readonly DeskAwakeLocale[] = ["pt-BR", "en"];

export function isDeskAwakeLocale(value?: string | null): value is DeskAwakeLocale {
  return SUPPORTED_LOCALES.includes(value as DeskAwakeLocale);
}

/**
 * Primeiro idioma suportado na lista do navegador; pt-BR quando nenhum casa.
 *
 * O padrão acompanha o `x-default` e o conteúdo principal da página.
 */
export function resolvePreferredDeskAwakeLocale(
  languages?: readonly string[],
): DeskAwakeLocale {
  for (const language of languages ?? []) {
    const normalized = language.toLowerCase();
    if (normalized === "pt" || normalized.startsWith("pt-")) {
      return "pt-BR";
    }
    if (normalized === "en" || normalized.startsWith("en-")) {
      return "en";
    }
  }
  return "pt-BR";
}

/**
 * Rota de destino do redirecionamento, ou `null` quando já está no idioma certo.
 *
 * A escolha explícita do seletor vence; sem ela, vale o idioma do navegador.
 */
export function pickDeskAwakeRedirectLocale(input: {
  currentLocale: DeskAwakeLocale;
  browserLanguages?: readonly string[];
  storedLocale?: string | null;
}): DeskAwakeLocale | null {
  const preferred = isDeskAwakeLocale(input.storedLocale)
    ? input.storedLocale
    : resolvePreferredDeskAwakeLocale(input.browserLanguages);

  return preferred === input.currentLocale ? null : preferred;
}

type LocaleStorage = Pick<Storage, "getItem" | "setItem">;

function resolveStorage(storage?: LocaleStorage): LocaleStorage | null {
  if (storage) {
    return storage;
  }
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Lê a escolha do seletor; `null` quando ausente ou bloqueada. */
export function readStoredDeskAwakeLocale(
  storage?: LocaleStorage,
): string | null {
  try {
    return resolveStorage(storage)?.getItem(DESKAWAKE_LOCALE_STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
}

/** Persiste a escolha do seletor; falha de storage não quebra a navegação. */
export function rememberDeskAwakeLocale(
  locale: DeskAwakeLocale,
  storage?: LocaleStorage,
): void {
  try {
    resolveStorage(storage)?.setItem(DESKAWAKE_LOCALE_STORAGE_KEY, locale);
  } catch {
    // Modo privado ou storage bloqueado: o link continua funcionando.
  }
}
