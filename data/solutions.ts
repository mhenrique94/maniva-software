/**
 * Registro único de soluções — fonte de verdade do menu `Soluções` e da
 * coluna `Soluções` do rodapé.
 *
 * Módulo leve, consumido pelo shell em todas as rotas: importa apenas as
 * rotas do DeskAwake, nunca o conteúdo completo de um produto. Adicionar uma
 * solução nova é adicionar uma entrada aqui.
 */

import {
  deskawakePaths,
  isDeskAwakePath,
} from "../utils/deskawakeRoutes.ts";

export type SiteLocale = "pt-BR" | "en";
export type SolutionId = "helpmed" | "deskawake";

export interface SolutionEntry {
  id: SolutionId;
  label: string;
  kicker: Record<SiteLocale, string>;
  summary: Record<SiteLocale, string>;
  description: Record<SiteLocale, string>;
  resolveHref: (locale: SiteLocale) => string;
  matchPath: (pathname?: string) => boolean;
}

export interface ResolvedSolution {
  id: SolutionId;
  label: string;
  kicker: string;
  summary: string;
  description: string;
  href: string;
  active: boolean;
}

export const helpmedPath = "/helpmed";

function normalizePathname(urlPathname?: string): string {
  const path = (urlPathname ?? "/").split(/[?#]/)[0];
  return path.replace(/\/+$/, "") || "/";
}

/** Verdadeiro apenas em `/helpmed` (ignora barra final, query e hash). */
export function isHelpMedPath(pathname?: string): boolean {
  return normalizePathname(pathname) === helpmedPath;
}

export const solutions: readonly SolutionEntry[] = [
  {
    id: "helpmed",
    label: "HelpMed",
    kicker: {
      "pt-BR": "IA · Saúde",
      en: "AI · Health",
    },
    summary: {
      "pt-BR": "Pesquisa médica com IA, em produção.",
      en: "AI medical research, in production.",
    },
    description: {
      "pt-BR":
        "Página do HelpMed, plataforma de IA para pesquisa e síntese de literatura médica",
      en: "HelpMed page, the AI platform for medical literature research and synthesis",
    },
    resolveHref: () => helpmedPath,
    matchPath: isHelpMedPath,
  },
  {
    id: "deskawake",
    label: "DeskAwake",
    kicker: {
      "pt-BR": "Linux · MIT",
      en: "Linux · MIT",
    },
    summary: {
      "pt-BR": "Tela acesa no Linux, sem janela.",
      en: "Screen awake on Linux, without a window.",
    },
    description: {
      "pt-BR":
        "Página do DeskAwake, utilitário Linux open-source da Maniva Software",
      en: "DeskAwake page, Maniva Software's open-source Linux utility",
    },
    resolveHref: (locale) =>
      locale === "en" ? deskawakePaths.en : deskawakePaths["pt-BR"],
    matchPath: isDeskAwakePath,
  },
];

/** Verdadeiro em qualquer rota de solução (`/helpmed` ou `/deskawake*`). */
export function isSolutionPath(pathname?: string): boolean {
  return solutions.some((solution) => solution.matchPath(pathname));
}

/** Entrada do registro correspondente à rota, ou `null`. */
export function findSolutionByPath(
  pathname?: string,
): SolutionEntry | null {
  return solutions.find((solution) => solution.matchPath(pathname)) ?? null;
}

/**
 * Resolve os itens para o idioma e a rota atuais, com `href` e `active`.
 */
export function resolveSolutions({
  locale = "pt-BR",
  pathname = "/",
}: {
  locale?: SiteLocale;
  pathname?: string;
} = {}): ResolvedSolution[] {
  return solutions.map((solution) => ({
    id: solution.id,
    label: solution.label,
    kicker: solution.kicker[locale] ?? solution.kicker["pt-BR"],
    summary: solution.summary[locale] ?? solution.summary["pt-BR"],
    description:
      solution.description[locale] ?? solution.description["pt-BR"],
    href: solution.resolveHref(locale),
    active: solution.matchPath(pathname),
  }));
}

export default { helpmedPath, solutions, isHelpMedPath, isSolutionPath };
