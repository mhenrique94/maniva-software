/**
 * Navegação global — quatro itens: três seções da home e o menu `Soluções`.
 * Âncoras (`#inicio`, ...) são resolvidas contra a home; fora de `/` viram
 * `/#...`. `Soluções` ativa pela rota (`/helpmed`, `/deskawake*`) e resolve
 * os filhos pela fonte única `data/solutions.ts`, sem participar do scroll spy.
 */

import { resolveSolutions } from "../../data/solutions.ts";
import {
  getShellCopy,
  isHomePath,
  isSolutionPath,
  normalizeShellPathname,
} from "./shellI18n.ts";
import { defaultMessage } from "./whatsapp.js";

function isServicePath(pathname) {
  const normalized = normalizeShellPathname(pathname);
  return normalized === "/servicos" || normalized.startsWith("/servicos/");
}

/** Itens do topo: três âncoras da home + menu de soluções. */
export const navLinks = [
  { id: "inicio", label: "Início", href: "#inicio", type: "link" },
  { id: "servicos", label: "Serviços", href: "#servicos", type: "link" },
  { id: "solucoes", label: "Soluções", href: null, type: "menu" },
  { id: "metodo", label: "Como trabalhamos", href: "#metodo", type: "link" },
];

/** CTA do header (WhatsApp contextual). */
export const headerCta = {
  label: "Falar no WhatsApp",
  message: defaultMessage,
};

/**
 * Resolve a navegação para a rota e o idioma atuais.
 * @param {{links?: typeof navLinks; currentId?: string|null; pathname?: string; locale?: "pt-BR"|"en"}} [options]
 * @returns {{id: string, label: string, href: string|null, type: "link"|"menu", active: boolean, children?: import("../../data/solutions.ts").ResolvedSolution[]}[]}
 */
export function resolveNav({
  links = navLinks,
  currentId = null,
  pathname = "/",
  locale = "pt-BR",
} = {}) {
  const copy = getShellCopy(locale);
  const onHome = isHomePath(pathname);

  return links.map((link) => {
    const label = copy.navLabels[link.id] ?? link.label;

    if (link.type === "menu") {
      return {
        ...link,
        label,
        active: isSolutionPath(pathname),
        children: resolveSolutions({ locale, pathname }),
      };
    }

    const isAnchor = link.href.startsWith("#");
    return {
      ...link,
      label,
      href: isAnchor && !onHome ? `/${link.href}` : link.href,
      active:
        (onHome && link.id === currentId) ||
        (link.id === "servicos" && isServicePath(pathname)),
    };
  });
}

/**
 * Seções a observar do scroll spy (apenas âncoras da home).
 * @param {typeof navLinks} [links]
 * @returns {string[]}
 */
export function spyTargets(links = navLinks) {
  return links
    .filter((link) => link.href?.startsWith("#"))
    .map((link) => link.id)
    .filter(Boolean);
}

export default { navLinks, headerCta, resolveNav, spyTargets };
