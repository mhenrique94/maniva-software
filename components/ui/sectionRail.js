/**
 * Lógica pura da SectionRail "Raiz Firme". Fio de 1px, nota opcional e
 * âncora real; tons claro/escuro e comportamento mobile `hidden`/`note`.
 */

export const railTones = ["light", "dark"];
export const railMobileModes = ["hidden", "note"];

/**
 * Classes da legenda de base.
 * @param {{tone?: "light" | "dark"; mobile?: "hidden" | "note"}} [options]
 * @returns {{classes: string[]}}
 */
export function sectionRailClasses({
  tone = "light",
  mobile = "hidden",
} = {}) {
  const resolvedTone = railTones.includes(tone) ? tone : "light";
  const resolvedMobile = railMobileModes.includes(mobile) ? mobile : "hidden";
  return {
    classes: [
      "section-rail",
      `section-rail--${resolvedTone}`,
      `section-rail--mobile-${resolvedMobile}`,
    ],
  };
}

export default { railTones, railMobileModes, sectionRailClasses };
