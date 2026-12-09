import test from "node:test";
import assert from "node:assert/strict";
import {
  buildReleaseUrls,
  isValidHttpsUrl,
  resolveStoreChannel,
  resolveVisibleStoreChannels,
} from "./deskawakeChannels.ts";

const repoUrl = "https://github.com/mhenrique94/deskawake";

test("isValidHttpsUrl aceita apenas HTTPS válida", () => {
  assert.equal(isValidHttpsUrl("https://flathub.org/apps/x"), true);
  assert.equal(isValidHttpsUrl("https://store.kde.org/p/123"), true);
  assert.equal(isValidHttpsUrl("http://flathub.org/apps/x"), false);
  assert.equal(isValidHttpsUrl("flathub.org"), false);
  assert.equal(isValidHttpsUrl(""), false);
  assert.equal(isValidHttpsUrl(null), false);
  assert.equal(isValidHttpsUrl(undefined), false);
  assert.equal(isValidHttpsUrl(42), false);
  assert.equal(isValidHttpsUrl(" https://flathub.org/apps/x"), false);
});

test("buildReleaseUrls deriva todos os links da tag v0.2.0", () => {
  const urls = buildReleaseUrls({ repoUrl, version: "0.2.0" });
  assert.equal(urls.releasesUrl, `${repoUrl}/releases`);
  assert.equal(urls.latestReleaseUrl, `${repoUrl}/releases/latest`);
  assert.equal(urls.debFilename, "deskawake_0.2.0_all.deb");
  assert.equal(
    urls.debDownloadUrl,
    `${repoUrl}/releases/download/v0.2.0/deskawake_0.2.0_all.deb`,
  );
  assert.equal(
    urls.checksumsUrl,
    `${repoUrl}/releases/download/v0.2.0/SHA256SUMS`,
  );
  assert.equal(
    urls.installScriptUrl,
    `${repoUrl}/blob/v0.2.0/install.sh`,
  );
  assert.equal(urls.installCommand, "./install.sh");
  assert.equal(urls.checksumCommand, "sha256sum -c SHA256SUMS");
});

test("buildReleaseUrls normaliza barra final e prefixo v da versão", () => {
  const urls = buildReleaseUrls({ repoUrl: `${repoUrl}/`, version: "v0.2.0" });
  assert.equal(urls.debFilename, "deskawake_0.2.0_all.deb");
  assert.equal(urls.releasesUrl, `${repoUrl}/releases`);
  assert.equal(
    urls.debDownloadUrl,
    `${repoUrl}/releases/download/v0.2.0/deskawake_0.2.0_all.deb`,
  );
});

test("resolveStoreChannel publica só com URL HTTPS válida", () => {
  assert.deepEqual(
    resolveStoreChannel({
      url: "https://flathub.org/apps/br.com.manivasoftware.DeskAwake",
      fallbackUrl: `${repoUrl}/releases/latest`,
    }),
    {
      status: "available",
      href: "https://flathub.org/apps/br.com.manivasoftware.DeskAwake",
    },
  );
  assert.deepEqual(
    resolveStoreChannel({
      url: null,
      fallbackUrl: `${repoUrl}/releases/latest`,
    }),
    { status: "hidden", href: null },
  );
  assert.deepEqual(
    resolveStoreChannel({
      url: "http://insecure.example/store",
      fallbackUrl: `${repoUrl}/releases/latest`,
    }),
    { status: "hidden", href: null },
  );
});

test("resolveVisibleStoreChannels omite canais não publicados", () => {
  const fallbackUrl = `${repoUrl}/releases/latest`;
  assert.deepEqual(
    resolveVisibleStoreChannels({
      flathub: { url: null, fallbackUrl },
      kdeStore: { url: null, fallbackUrl },
    }),
    [],
  );

  const visible = resolveVisibleStoreChannels({
    flathub: { url: "https://flathub.org/apps/x", fallbackUrl },
    kdeStore: { url: "https://store.kde.org/p/123", fallbackUrl },
  });
  assert.deepEqual(visible, [
    { key: "flathub", href: "https://flathub.org/apps/x" },
    { key: "kdeStore", href: "https://store.kde.org/p/123" },
  ]);
});

test("resolveVisibleStoreChannels mantém apenas a loja publicada", () => {
  const fallbackUrl = `${repoUrl}/releases/latest`;

  assert.deepEqual(
    resolveVisibleStoreChannels({
      flathub: { url: "https://flathub.org/apps/x", fallbackUrl },
      kdeStore: { url: null, fallbackUrl },
    }),
    [{ key: "flathub", href: "https://flathub.org/apps/x" }],
  );

  assert.deepEqual(
    resolveVisibleStoreChannels({
      flathub: { url: null, fallbackUrl },
      kdeStore: { url: "https://store.kde.org/p/123", fallbackUrl },
    }),
    [{ key: "kdeStore", href: "https://store.kde.org/p/123" }],
  );
});
