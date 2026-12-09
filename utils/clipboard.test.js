import test from "node:test";
import assert from "node:assert/strict";
import { copyCommandText } from "./clipboard.ts";

function codeElementFixture() {
  const ranges = [];
  const element = { textContent: "sha256sum -c SHA256SUMS" };
  const documentRef = {
    createRange: () => ({
      selectNodeContents(target) {
        this.target = target;
      },
    }),
    defaultView: {
      getSelection: () => ({
        removeAllRanges() {},
        addRange(range) {
          ranges.push(range);
        },
      }),
    },
  };
  element.ownerDocument = documentRef;
  return { element, ranges };
}

test("copia via clipboard.writeText", async () => {
  let written = null;
  const result = await copyCommandText({
    text: "deskawake status",
    clipboard: {
      writeText: async (text) => {
        written = text;
      },
    },
  });

  assert.deepEqual(result, { status: "copied", selected: false });
  assert.equal(written, "deskawake status");
});

test("rejeição do clipboard seleciona o comando para cópia manual", async () => {
  const { element, ranges } = codeElementFixture();
  const result = await copyCommandText({
    text: "sha256sum -c SHA256SUMS",
    codeElement: element,
    clipboard: {
      writeText: async () => {
        throw new Error("permission denied");
      },
    },
  });

  assert.deepEqual(result, { status: "manual", selected: true });
  assert.equal(ranges.length, 1);
  assert.equal(ranges[0].target, element);
});

test("API de clipboard ausente seleciona o comando para cópia manual", async () => {
  const { element, ranges } = codeElementFixture();
  const result = await copyCommandText({
    text: "sha256sum -c SHA256SUMS",
    codeElement: element,
    clipboard: null,
  });

  assert.deepEqual(result, { status: "manual", selected: true });
  assert.equal(ranges.length, 1);
  assert.equal(ranges[0].target, element);
});

test("clipboard ausente sem elemento vira unavailable", async () => {
  const result = await copyCommandText({
    text: "deskawake status",
    clipboard: null,
  });
  assert.deepEqual(result, { status: "unavailable", selected: false });
});

test("nunca lança quando a seleção manual não é possível", async () => {
  const element = { textContent: "deskawake status" };
  const result = await copyCommandText({
    text: "deskawake status",
    codeElement: element,
    clipboard: null,
  });
  assert.deepEqual(result, { status: "unavailable", selected: false });
});
