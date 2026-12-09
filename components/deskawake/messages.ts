/**
 * Resolução das mensagens do DeskAwake por locale.
 *
 * Os componentes recebem `locale` como string; aqui a chave inválida cai
 * silenciosamente no dicionário pt-BR, mantendo a página sempre renderizável.
 */

import type { DeskAwakeLocale } from "../../data/deskawake.ts";
import {
  type DeskAwakeMessages,
  deskawakeMessages,
} from "../../data/deskawake-i18n.ts";

export function resolveDeskAwakeMessages(locale?: string): DeskAwakeMessages {
  return (
    deskawakeMessages[locale as DeskAwakeLocale] ?? deskawakeMessages["pt-BR"]
  );
}
