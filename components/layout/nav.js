/**
 * Navegação da landing — quatro seções da home, DeskAwake e o CTA do header.
 * Âncoras (`#inicio`, ...) são resolvidas contra a home; fora de `/` viram
 * `/#...`. O item DeskAwake ativa pela rota e não participa do scroll spy.
 */

import {
  deskAwakePath,
  getShellCopy,
  isDeskAwakePath,
  isHomePath,
} from "./shellI18n.ts";
import { defaultMessage } from "./whatsapp.js";

/** Seções alvo do scroll spy + navegação + rota DeskAwake. */
export const navLinks = [
  { id: "inicio", label: "Início", href: "#inicio" },
  { id: "solucoes", label: "Soluções", href: "#solucoes" },
  { id: "helpmed", label: "HelpMed", href: "#helpmed" },
  { id: "deskawake", label: "DeskAwake", href: deskAwakePath },
  { id: "metodo", label: "Como trabalhamos", href: "#metodo" },
];

/** CTA do header (WhatsApp contextual). */
export const headerCta = {
  label: "Falar no WhatsApp",
  message: defaultMessage,
};

/**
 * Resolve a navegação para a rota e o idioma atuais.
 * @param {{links?: typeof navLinks; currentId?: string|null; pathname?: string; locale?: "pt-BR"|"en"}} [options]
 * @returns {{id: string, label: string, href: string, active: boolean}[]}
 */
export function resolveNav({
  links = navLinks,
  currentId = null,
  pathname = "/",
  locale = "pt-BR",
} = {}) {
  const copy = getShellCopy(locale);
  const onHome = isHomePath(pathname);
  const onDeskAwake = isDeskAwakePath(pathname);

  return links.map((link) => {
    const isAnchor = link.href.startsWith("#");
    const active =
      link.id === "deskawake"
        ? onDeskAwake
        : onHome && link.id === currentId;

    return {
      ...link,
      label: copy.navLabels[link.id] ?? link.label,
      href: isAnchor && !onHome ? `/${link.href}` : link.href,
      active,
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
    .filter((link) => link.href.startsWith("#"))
    .map((link) => link.id)
    .filter(Boolean);
}

export default { navLinks, headerCta, resolveNav, spyTargets };
