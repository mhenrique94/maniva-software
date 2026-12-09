import test from "node:test";
import assert from "node:assert/strict";
import { deskawakeConfig } from "./deskawake.ts";

test("config do .deb aponta para o arquivo e o comando apt reais", () => {
  const { release, channels } = deskawakeConfig;
  assert.equal(channels.deb.enabled, true);
  assert.equal(channels.deb.url, release.debDownloadUrl);
  assert.equal(
    channels.deb.command,
    `sudo apt install ./${release.debFilename}`,
  );
  assert.equal(release.debFilename, "deskawake_0.2.0_all.deb");
});

test("release deriva os links da tag v0.2.0", () => {
  const { release } = deskawakeConfig;
  assert.equal(release.version, "0.2.0");
  assert.equal(release.license, "MIT");
  assert.equal(release.appId, "br.com.manivasoftware.DeskAwake");
  assert.match(release.debDownloadUrl, /releases\/download\/v0\.2\.0\//);
  assert.match(release.checksumsUrl, /releases\/download\/v0\.2\.0\/SHA256SUMS$/);
  assert.match(release.installScriptUrl, /blob\/v0\.2\.0\/install\.sh$/);
});

test("lojas não publicadas continuam ocultas", () => {
  assert.equal(deskawakeConfig.channels.flathub.url, null);
  assert.equal(deskawakeConfig.channels.kdeStore.url, null);
});

test("capturas configuradas apontam para os assets reais", () => {
  assert.deepEqual(
    deskawakeConfig.screenshots.map((shot) => shot.id),
    ["plasma-on", "plasma-off"],
  );
  for (const shot of deskawakeConfig.screenshots) {
    assert.equal(shot.width, 1920);
    assert.equal(shot.height, 1200);
    assert.match(shot.avif, /^\/images\/deskawake\/plasma-.+\.avif$/);
    assert.match(shot.webp, /^\/images\/deskawake\/plasma-.+\.webp$/);
  }
});
