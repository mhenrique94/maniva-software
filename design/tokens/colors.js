/**
 * Paleta "Raiz Firme" — tokens planos de cor.
 *
 * Fonte única de verdade das cores do Design System "Mandioca Rizomática"
 * (v2). O `theme.js` consome estes valores para gerar as variáveis `@theme`
 * do Tailwind v4. Os componentes também podem importar daqui para valores
 * programáticos (SVG, estilos dinâmicos).
 */

export const colors = {
  /** Papel bone — fundo principal. */
  paper: "#F4F0E6",
  /** Faixa de superfície clara (segmentos). */
  "paper-2": "#EAE3D4",
  /** Tinta verde-escura — texto principal e faixa escura. */
  ink: "#121A15",
  /** Tinta elevada — superfícies escuras secundárias. */
  "ink-2": "#1B261F",
  /** Texto secundário sobre papel. */
  muted: "#56645B",
  /** Texto secundário sobre tinta. */
  "muted-dark": "#B9C4BA",
  /** Fios e bordas sobre papel. */
  line: "#D5CEBE",
  /** Fios e bordas sobre tinta. */
  "line-dark": "#2E3A32",
  /** Folha — ação principal (WhatsApp). */
  leaf: "#1E5B3B",
  /** Folha profunda — hover da ação. */
  "leaf-hover": "#174A30",
  /** Folha clara — acento sobre tinta. */
  "leaf-light": "#9CC7A8",
  /** Argila — acento do segmento 2. */
  clay: "#9A4E35",
  /** Argila profunda — hover/texto de acento. */
  "clay-dark": "#7A3E2A",
  /** Texto sobre tinta. */
  bone: "#F4F0E6",
  /** Copa — fundo do Header do Arco Botânico F3. */
  canopy: "#E4EFE6",
  /** Copa — fundo do menu aberto (dropdown e menu mobile). */
  "canopy-panel": "#F3F7F4",
  /** Copa — fios da barra, do dropdown e do menu mobile. */
  "canopy-line": "#C3D4C7",
  /** Copa — texto secundário sobre a copa. */
  "canopy-muted": "#415447",
  /** Copa — ação principal e traço ativo do Header. */
  "canopy-leaf": "#266D48",
  /** Raiz — fundo do rodapé. */
  root: "#30251F",
  /** Raiz — fios do rodapé. */
  "root-line": "#4F3E34",
  /** Raiz — texto secundário sobre o rodapé. */
  "root-muted": "#D4C8BE",
  /** Raiz — destaque, hover e foco inverso sobre o rodapé. */
  "root-leaf": "#A4D1B0",
  /** Clínica Mineral C4 — fundo de `/helpmed`. */
  mineral: "#F8F7F4",
  /** Clínica Mineral C4 — superfície da faixa de produto. */
  "mineral-surface": "#EDF1EE",
  /** Clínica Mineral C4 — palco da captura no Hero. */
  "mineral-stage": "#E7ECE8",
  /** Clínica Mineral C4 — fios do palco e dos cards. */
  "mineral-line": "#CBD5CE",
};

/** Aliases semânticos de papel (role) para uso direto no código. */
export const roles = {
  bg: colors.paper,
  surface: colors["paper-2"],
  text: colors.ink,
  textMuted: colors.muted,
  action: colors.leaf,
  actionInk: colors.bone,
  accent: colors.clay,
  inverseBg: colors.ink,
  inverseText: colors.bone,
  inverseMuted: colors["muted-dark"],
};

/** Busca um hex pelo nome do token. Ex.: `hexFor("leaf-light")` → `#9CC7A8`. */
export function hexFor(name) {
  return colors[name];
}

export default colors;
