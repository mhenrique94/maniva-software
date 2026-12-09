/**
 * Configuração central do DeskAwake.
 *
 * Fonte única de versão, links de release, canais de loja, paleta do widget
 * e capturas reais. Os links derivam da tag `v0.3.0`; Flathub e KDE Store
 * ficam ocultos enquanto a URL for `null`.
 */

import {
  buildReleaseUrls,
  type StoreChannelConfig,
} from "../utils/deskawakeChannels.ts";

export type DeskAwakeLocale = "pt-BR" | "en";

export interface ReleaseInfo {
  version: string;
  license: "MIT";
  appId: string;
  repoUrl: string;
  releasesUrl: string;
  latestReleaseUrl: string;
  debFilename: string;
  debDownloadUrl: string;
  checksumsUrl: string;
  installScriptUrl: string;
  installCommand: string;
  checksumCommand: string;
}

export interface ScreenshotItem {
  id: string;
  avif: string;
  webp: string;
  width: number;
  height: number;
  tabKey: string;
  altKey: string;
  captionKey: string;
}

export interface WidgetThemePalette {
  stageBg: string;
  dark: {
    previewBg: string;
    pillBg: string;
    text: string;
    switchOn: string;
    switchOff: string;
    knob: string;
  };
  light: {
    previewBg: string;
    pillBg: string;
    text: string;
    switchOn: string;
    switchOff: string;
    knob: string;
  };
  cliBg: string;
  cliText: string;
  cliActive: string;
}

export interface DeskAwakeConfig {
  release: ReleaseInfo;
  seo: {
    ogImages: Record<DeskAwakeLocale, string>;
  };
  channels: {
    deb: { enabled: true; url: string; command: string };
    flathub: StoreChannelConfig;
    kdeStore: StoreChannelConfig;
  };
  palette: WidgetThemePalette;
  screenshots: ScreenshotItem[];
}

const siteUrl = "https://manivasoftware.com.br";
const repoUrl = "https://github.com/mhenrique94/deskawake";
const version = "0.3.0";
const releaseUrls = buildReleaseUrls({ repoUrl, version });

export { siteUrl };

/**
 * Paleta do clone da pílula. Os hexes do widget são um snapshot fiel do app
 * real e ficam encapsulados aqui (`paper-2` no palco, `paper` no preview
 * escuro, `ink` na CLI); não acompanham rebranding dos tokens globais.
 * No tema Claro, os controles originais (`#80D9A4` / `#929DA5`) ficam abaixo
 * de 3:1 sobre `#F0F3F5`; os fallbacks `#1E5B3B` / `#6B7780` e o pino
 * `#FFFFFF` mantêm WCAG AA e 1.4.11.
 */
export const deskawakePalette: WidgetThemePalette = {
  stageBg: "#EAE3D4",
  dark: {
    previewBg: "#F4F0E6",
    pillBg: "#22272D",
    text: "#F0F3F5",
    switchOn: "#80D9A4",
    switchOff: "#929DA5",
    knob: "#20252B",
  },
  light: {
    previewBg: "#384452",
    pillBg: "#F0F3F5",
    text: "#20252B",
    switchOn: "#1E5B3B",
    switchOff: "#6B7780",
    knob: "#FFFFFF",
  },
  cliBg: "#121A15",
  cliText: "#F0F3F5",
  cliActive: "#80D9A4",
};

export const deskawakeConfig = {
  release: {
    version,
    license: "MIT",
    appId: "br.com.manivasoftware.DeskAwake",
    repoUrl,
    ...releaseUrls,
  },
  seo: {
    ogImages: {
      "pt-BR": `${siteUrl}/images/og-deskawake.png`,
      en: `${siteUrl}/images/og-deskawake-en.png`,
    },
  },
  channels: {
    deb: {
      enabled: true,
      url: releaseUrls.debDownloadUrl,
      command: `sudo apt install ./${releaseUrls.debFilename}`,
    },
    flathub: {
      url: null,
      appId: "br.com.manivasoftware.DeskAwake",
      fallbackUrl: releaseUrls.latestReleaseUrl,
    },
    kdeStore: {
      url: null,
      plasmoidId: "br.com.manivasoftware.deskawake",
      fallbackUrl: releaseUrls.latestReleaseUrl,
    },
  },
  palette: deskawakePalette,
  screenshots: [
    {
      id: "plasma-on",
      avif: "/images/deskawake/plasma-on.avif",
      webp: "/images/deskawake/plasma-on.webp",
      width: 1920,
      height: 1200,
      tabKey: "plasma-on",
      altKey: "plasma-on",
      captionKey: "plasma-on",
    },
    {
      id: "plasma-off",
      avif: "/images/deskawake/plasma-off.avif",
      webp: "/images/deskawake/plasma-off.webp",
      width: 1920,
      height: 1200,
      tabKey: "plasma-off",
      altKey: "plasma-off",
      captionKey: "plasma-off",
    },
  ],
} satisfies DeskAwakeConfig;
