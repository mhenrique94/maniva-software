import { isHelpMedPath } from "../data/solutions.ts";
import {
  isDeskAwakePath,
  resolveDeskAwakeLocale,
} from "../utils/deskawakeSeo.ts";
import { ga4Snippet } from "../utils/ga4Snippet.ts";
import {
  getDeskAwakeSchema,
  getHelpMedSchema,
  getOrganizationSchema,
  getWebSiteSchema,
} from "../utils/structuredData.ts";

function jsonLd(data: unknown): string {
  // `<` vira escape unicode para nunca fechar o <script> por acidente.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

/**
 * Injeta no fim do `<head>`, antes do paint:
 * - a classe `mo-js` que liga o word-highlight do statement (o CSS sem ela é
 *   o fallback sem JS, com todas as palavras em tinta cheia);
 * - o snippet do GA4 (stub imediato; `gtag.js` só na primeira interação ou
 *   após 8 s);
 * - o JSON-LD da organização e do site em todas as rotas, o do HelpMed em
 *   `/helpmed` e, nas rotas do DeskAwake, o `SoftwareApplication` do produto
 *   no idioma da rota.
 *
 * `v-html`/`v-text` dentro de `<script>` não sobrevive ao SSR do Vue, por isso
 * o raw HTML aqui em vez de componente.
 */
export function headHtmlEnd(pageContext: { urlPathname?: string }): string {
  const gaId = import.meta.env.VITE_GA_ID || "G-9HV03VP5FL";
  const parts = [
    `<script>document.documentElement.classList.add("mo-js");</script>`,
    `<script>${ga4Snippet(gaId)}</script>`,
    jsonLd(getOrganizationSchema()),
    jsonLd(getWebSiteSchema()),
  ];
  if (isHelpMedPath(pageContext?.urlPathname)) {
    parts.push(jsonLd(getHelpMedSchema()));
  }
  if (isDeskAwakePath(pageContext?.urlPathname)) {
    parts.push(
      jsonLd(
        getDeskAwakeSchema(resolveDeskAwakeLocale(pageContext?.urlPathname)),
      ),
    );
  }
  return parts.join("\n");
}
