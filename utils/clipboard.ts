/**
 * Cópia de comandos com fallback para seleção manual.
 *
 * Tenta `navigator.clipboard.writeText`; se a API não existir ou rejeitar,
 * seleciona o conteúdo do bloco `<code>` e devolve `manual`, sem lançar
 * exceção. Sem clipboard e sem elemento, devolve `unavailable`.
 */

export interface CopyResult {
  status: "copied" | "manual" | "unavailable";
  selected: boolean;
}

export interface CopyCommandOptions {
  text: string;
  codeElement?: HTMLElement | null;
  clipboard?: Pick<Clipboard, "writeText"> | null;
  documentRef?: Document;
  windowRef?: Window;
}

export async function copyCommandText(
  options: CopyCommandOptions,
): Promise<CopyResult> {
  const clipboard =
    options.clipboard !== undefined
      ? options.clipboard
      : typeof navigator === "undefined"
        ? null
        : navigator.clipboard;

  if (clipboard && typeof clipboard.writeText === "function") {
    try {
      await clipboard.writeText(options.text);
      return { status: "copied", selected: false };
    } catch {
      // Permissão negada ou contexto inseguro: cai para a seleção manual.
    }
  }

  if (options.codeElement && selectContents(options.codeElement, options)) {
    return { status: "manual", selected: true };
  }

  return { status: "unavailable", selected: false };
}

function selectContents(
  element: HTMLElement,
  options: CopyCommandOptions,
): boolean {
  try {
    const documentRef =
      element.ownerDocument ??
      options.documentRef ??
      (typeof document === "undefined" ? null : document);
    const windowRef =
      options.windowRef ??
      documentRef?.defaultView ??
      (typeof window === "undefined" ? null : window);
    const selection = windowRef?.getSelection?.();

    if (!documentRef || !selection) return false;

    const range = documentRef.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
    return true;
  } catch {
    return false;
  }
}
