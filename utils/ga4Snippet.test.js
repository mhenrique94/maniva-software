import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { ga4Snippet } from "./ga4Snippet.ts";

function createHarness({ appendThrows = false } = {}) {
  const listeners = new Map();
  const timers = new Map();
  let timerId = 0;
  const appended = [];
  const dataLayer = [];
  const window = {
    dataLayer,
    addEventListener(type, handler, options) {
      listeners.set(type, { handler, options });
    },
    removeEventListener(type, handler) {
      const current = listeners.get(type);
      if (current && current.handler === handler) {
        listeners.delete(type);
      }
    },
  };
  const document = {
    createElement(tag) {
      return { tag };
    },
    head: {
      appendChild(node) {
        if (appendThrows) throw new Error("bloqueado");
        appended.push(node);
      },
    },
    getElementsByTagName() {
      return [this.head];
    },
    documentElement: {},
  };
  const context = {
    window,
    document,
    setTimeout(callback, delay) {
      timerId += 1;
      timers.set(timerId, { callback, delay });
      return timerId;
    },
    clearTimeout(id) {
      timers.delete(id);
    },
  };
  return {
    context,
    listeners,
    timers,
    appended,
    dataLayer,
    run(code) {
      vm.runInNewContext(code, context);
    },
  };
}

test("stub dataLayer/gtag é imediato e não baixa gtag.js antes do gatilho", () => {
  const harness = createHarness();
  harness.run(ga4Snippet("G-TEST", { delayMs: 5000 }));

  assert.equal(harness.dataLayer.length, 2);
  assert.equal(harness.dataLayer[0][0], "js");
  assert.equal(harness.dataLayer[1][0], "config");
  assert.equal(harness.dataLayer[1][1], "G-TEST");
  assert.equal(typeof harness.context.window.gtag, "function");
  assert.equal(harness.appended.length, 0);
});

test("registra os quatro eventos com { once: true } e fallback com delayMs", () => {
  const harness = createHarness();
  harness.run(ga4Snippet("G-TEST", { delayMs: 1234 }));

  assert.deepEqual(
    [...harness.listeners.keys()].sort(),
    ["keydown", "pointerdown", "scroll", "touchstart"],
  );
  for (const entry of harness.listeners.values()) {
    assert.equal(entry.options.once, true);
  }
  assert.deepEqual(
    [...harness.timers.values()].map((timer) => timer.delay),
    [1234],
  );
});

test("delayMs padrão é 8000", () => {
  const harness = createHarness();
  harness.run(ga4Snippet("G-TEST"));
  assert.deepEqual(
    [...harness.timers.values()].map((timer) => timer.delay),
    [8000],
  );
});

test("primeira interação baixa gtag.js uma única vez e cancela o timer", () => {
  const harness = createHarness();
  harness.run(ga4Snippet("G-TEST", { delayMs: 8000 }));

  const pointer = harness.listeners.get("pointerdown").handler;
  pointer();
  assert.equal(harness.appended.length, 1);
  assert.equal(harness.appended[0].async, true);
  assert.match(
    harness.appended[0].src,
    /^https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-TEST$/,
  );
  assert.equal(harness.timers.size, 0);

  pointer();
  harness.listeners.get("keydown")?.handler();
  assert.equal(harness.appended.length, 1);
});

test("fallback por timeout dispara o download", () => {
  const harness = createHarness();
  harness.run(ga4Snippet("G-TEST", { delayMs: 10 }));
  const timer = [...harness.timers.values()][0];
  timer.callback();
  assert.equal(harness.appended.length, 1);
});

test("não lança erro se appendChild falhar", () => {
  const harness = createHarness({ appendThrows: true });
  harness.run(ga4Snippet("G-TEST", { delayMs: 10 }));
  assert.doesNotThrow(() => {
    harness.listeners.get("scroll").handler();
  });
});
