/**
 * Canais de distribuição do DeskAwake.
 *
 * Deriva os links reais da tag de release e decide a visibilidade dos canais
 * de loja: apenas URL HTTPS válida publica o badge; `null` ou URL inválida
 * mantém o card oculto, sem placeholders.
 */

export interface StoreChannelConfig {
  url: string | null;
  fallbackUrl: string;
  appId?: string;
  plasmoidId?: string;
}

export type ResolvedStoreChannel =
  | { status: "available"; href: string }
  | { status: "hidden"; href: null };

export interface ReleaseUrls {
  releasesUrl: string;
  latestReleaseUrl: string;
  debFilename: string;
  debDownloadUrl: string;
  checksumsUrl: string;
  installScriptUrl: string;
  installCommand: string;
  checksumCommand: string;
}

export function isValidHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length === 0 || value !== value.trim()) {
    return false;
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.length > 0;
  } catch {
    return false;
  }
}

export function buildReleaseUrls(input: {
  repoUrl: string;
  version: string;
}): ReleaseUrls {
  const repoUrl = input.repoUrl.replace(/\/+$/, "");
  const version = input.version.replace(/^v/, "");
  const tag = `v${version}`;
  const debFilename = `deskawake_${version}_all.deb`;

  return {
    releasesUrl: `${repoUrl}/releases`,
    latestReleaseUrl: `${repoUrl}/releases/latest`,
    debFilename,
    debDownloadUrl: `${repoUrl}/releases/download/${tag}/${debFilename}`,
    checksumsUrl: `${repoUrl}/releases/download/${tag}/SHA256SUMS`,
    installScriptUrl: `${repoUrl}/blob/${tag}/install.sh`,
    installCommand: "./install.sh",
    checksumCommand: "sha256sum -c SHA256SUMS",
  };
}

export function resolveStoreChannel(
  channel: StoreChannelConfig,
): ResolvedStoreChannel {
  if (isValidHttpsUrl(channel.url)) {
    return { status: "available", href: channel.url };
  }
  return { status: "hidden", href: null };
}

export function resolveVisibleStoreChannels(channels: {
  flathub: StoreChannelConfig;
  kdeStore: StoreChannelConfig;
}): Array<{ key: "flathub" | "kdeStore"; href: string }> {
  const visible: Array<{ key: "flathub" | "kdeStore"; href: string }> = [];

  for (const key of ["flathub", "kdeStore"] as const) {
    const resolved = resolveStoreChannel(channels[key]);
    if (resolved.status === "available") {
      visible.push({ key, href: resolved.href });
    }
  }

  return visible;
}
