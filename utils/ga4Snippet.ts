/**
 * Snippet inline do GA4 carregado de forma adiada.
 *
 * Inicializa `dataLayer`/`gtag` imediatamente (sem rede) para enfileirar
 * eventos de CTA; só baixa `gtag.js` na primeira interação ou, na ausência
 * dela, após `delayMs` (padrão 8000 ms).
 */

export interface Ga4SnippetOptions {
  delayMs?: number;
}

export function ga4Snippet(
  measurementId: string,
  options: Ga4SnippetOptions = {},
): string {
  const id = JSON.stringify(measurementId);
  const delayMs = Math.max(0, options.delayMs ?? 8000);

  return `(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ${id});

  var events = ["pointerdown", "keydown", "touchstart", "scroll"];
  var loaded = false;
  var timer = null;

  function cleanup() {
    for (var i = 0; i < events.length; i += 1) {
      window.removeEventListener(events[i], load);
    }
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    cleanup();
    try {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + ${id};
      var head = document.head || document.getElementsByTagName("head")[0] || document.documentElement;
      head.appendChild(s);
    } catch (error) {
      // Analytics bloqueado: a página continua funcionando.
    }
  }

  for (var i = 0; i < events.length; i += 1) {
    window.addEventListener(events[i], load, { once: true });
  }
  timer = setTimeout(load, ${delayMs});
})();`;
}
