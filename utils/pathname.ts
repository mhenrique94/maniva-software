/**
 * Normalização de pathname compartilhada por rotas e SEO.
 *
 * Ignora query/hash e barras finais; caminho vazio vira `/` para manter a
 * comparação estável entre `""`, `"/"` e `"///"`.
 */

export function normalizePathname(urlPathname?: string): string {
  const path = (urlPathname ?? "/").split(/[?#]/)[0];
  return path.replace(/\/+$/, "") || "/";
}
