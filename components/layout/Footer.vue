<!--
  Footer.vue — fechamento + rodapé do Arco Botânico F3.

  Faixa `root` com bloco de fechamento (h2, linha, CTA inverse e e-mail),
  três colunas (marca/legal, navegação, soluções acima de conexões) e base
  legal. O CNPJ e a razão social vivem aqui (CONTEXT.md), não como local de
  atendimento. `id="contato"` é o alvo do IntersectionObserver da barra
  mobile. Em `/deskawake/en`, textos e wa.me em inglês; HelpMed e DeskAwake
  são links internos (sem target/rel nem seta externa).
-->
<template>
  <footer id="contato" class="maniva-footer">
    <Container>
      <div class="maniva-footer__close">
        <Typography type="heading" level="2" tone="on-dark">
          {{ copy.footerCloseTitle }}
        </Typography>
        <p class="maniva-footer__close-line">
          {{ copy.footerCloseLine }}
        </p>
        <div class="maniva-footer__close-actions">
          <Button
            as="a"
            :href="closeHref"
            variant="inverse"
            leading-icon="whatsapp"
            target="_blank"
            rel="noopener"
            class="maniva-footer__cta"
            @click="trackCta('footer_cta', 'all')"
          >
            {{ copy.headerCtaLabel }}
          </Button>
          <a class="maniva-footer__email" :href="`mailto:${company.email}`">
            {{ company.email }}
          </a>
        </div>
      </div>

      <div class="maniva-footer__grid">
        <div class="maniva-footer__col">
          <div class="maniva-footer__brand">
            <LogoMark :size="32" />
            <span class="maniva-footer__wordmark">
              <span class="maniva-footer__name">Maniva</span>
              <span class="maniva-footer__software">Software</span>
            </span>
          </div>
          <p class="maniva-footer__legal">{{ company.legalName }}</p>
          <p class="maniva-footer__legal">CNPJ: {{ company.cnpj }}</p>
          <ul class="maniva-footer__contact">
            <li>
              <a :href="waHref" target="_blank" rel="noopener" :class="footerLinkClasses">
                <Icon name="whatsapp" :size="16" aria-hidden="true" />
                {{ company.whatsapp }}
              </a>
            </li>
            <li>
              <a :href="`mailto:${company.email}`" :class="footerLinkClasses">
                <Icon name="envelope" :size="16" aria-hidden="true" />
                {{ company.email }}
              </a>
            </li>
          </ul>
        </div>

        <div class="maniva-footer__col">
          <h3 class="maniva-footer__title">{{ copy.footerNavTitle }}</h3>
          <ul class="maniva-footer__links">
            <li v-for="link in quick" :key="link.id">
              <a :href="link.href" :class="footerLinkClasses">{{ link.label }}</a>
            </li>
            <template v-if="contentLinks">
              <li>
                <a
                  :href="contentLinks.about.href"
                  :aria-current="contentLinks.about.active ? 'page' : null"
                  :class="footerLinkClasses"
                >
                  {{ contentLinks.about.label }}
                </a>
              </li>
              <li>
                <a
                  :href="contentLinks.caseHelpmed.href"
                  :aria-current="contentLinks.caseHelpmed.active ? 'page' : null"
                  :class="footerLinkClasses"
                >
                  {{ contentLinks.caseHelpmed.label }}
                </a>
              </li>
            </template>
          </ul>
          <div v-if="contentLinks" class="maniva-footer__subgroup">
            <h4 class="maniva-footer__subtitle">{{ contentLinks.servicesTitle }}</h4>
            <ul class="maniva-footer__links">
              <li v-for="service in contentLinks.services" :key="service.id">
                <a
                  :href="service.href"
                  :aria-current="service.active ? 'page' : null"
                  :class="footerLinkClasses"
                >
                  {{ service.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="maniva-footer__col">
          <div class="maniva-footer__group">
            <h3 class="maniva-footer__title">{{ copy.footerSolutionsTitle }}</h3>
            <ul class="maniva-footer__links">
              <li v-for="solution in footerSolutions" :key="solution.id">
                <a
                  :href="solution.href"
                  :title="solution.description"
                  :aria-current="solution.active ? 'page' : null"
                  :class="footerLinkClasses"
                >
                  {{ solution.label }}
                </a>
              </li>
            </ul>
          </div>

          <div class="maniva-footer__group maniva-footer__group--connections">
            <h3 class="maniva-footer__title">{{ copy.footerConnectionsTitle }}</h3>
            <ul class="maniva-footer__links">
              <li v-for="conn in resolvedConnections" :key="conn.href">
                <a
                  :href="conn.href"
                  :target="conn.external ? '_blank' : null"
                  :rel="conn.external ? 'noopener' : null"
                  :title="conn.description"
                  :class="footerLinkClasses"
                >
                  {{ conn.label }}
                  <Icon
                    v-if="conn.external"
                    name="arrow-up-right"
                    :size="14"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="maniva-footer__base">
        <p>{{ baseline }}</p>
        <p>{{ copy.remoteLine }}</p>
      </div>
    </Container>
  </footer>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { usePageContext } from "vike-vue/usePageContext";
import { Icon, Typography, Button } from "@ui";
import Container from "@layout/Container.vue";
import LogoMark from "@layout/LogoMark.vue";
import {
  company,
  footerBaseline,
  footerLinkClasses,
  quickLinks,
  resolveConnections,
  resolveFooterContentLinks,
  resolveFooterSolutions,
} from "@layout/footer.js";
import { waLink } from "@layout/whatsapp.js";
import { ctaLink, trackCta } from "@util/ctaActions";
import {
  getShellCopy,
  getShellWaHref,
  resolveShellLocale,
} from "./shellI18n.ts";

const pageContext = usePageContext();
const pathname = computed(() => pageContext?.urlPathname ?? "/");
const locale = computed(() => resolveShellLocale(pathname.value));
const copy = computed(() => getShellCopy(locale.value));

const quick = computed(() =>
  quickLinks({ pathname: pathname.value, locale: locale.value }),
);
const footerSolutions = computed(() =>
  resolveFooterSolutions({ pathname: pathname.value, locale: locale.value }),
);
const contentLinks = computed(() =>
  resolveFooterContentLinks({ pathname: pathname.value, locale: locale.value }),
);
const resolvedConnections = computed(() =>
  resolveConnections({ locale: locale.value }),
);
const closeHref = computed(() =>
  getShellWaHref(locale.value, ctaLink("close")),
);
const waHref = computed(() => getShellWaHref(locale.value, waLink()));

const baseline = computed(() =>
  footerBaseline(new Date().getFullYear(), locale.value),
);
</script>

<style scoped>
.maniva-footer {
  background-color: var(--color-root);
  color: var(--color-bone);
  padding-block: clamp(5rem, 8vw, 7.5rem) 2rem;
}
@media (width >= 1024px) {
  .maniva-footer {
    min-height: 100svh;
    display: flex;
    align-items: center;
  }
  .maniva-footer > :deep(.maniva-container) {
    margin-block: auto;
  }
}

.maniva-footer__close {
  padding-bottom: clamp(3rem, 6vw, 5rem);
}
.maniva-footer__close-line {
  margin: 1.25rem 0 2rem;
  font-family: var(--font-ui);
  font-size: 1.125rem;
  line-height: 1.5;
  color: var(--color-root-muted);
  max-width: 52ch;
}
.maniva-footer__close-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.75rem;
}
.maniva-footer__cta:hover {
  background-color: var(--color-root-leaf);
}
.maniva-footer__cta:focus-visible {
  outline-color: var(--color-root-leaf);
}
.maniva-footer__email {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  color: var(--color-bone);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}
.maniva-footer__email:hover {
  color: var(--color-root-leaf);
}
.maniva-footer__email:focus-visible {
  outline: var(--focus-width) solid var(--color-root-leaf);
  outline-offset: var(--focus-offset);
}

.maniva-footer__grid {
  display: grid;
  gap: 2.5rem;
  padding-top: clamp(2.5rem, 5vw, 4rem);
}
@media (width >= 768px) {
  .maniva-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 1024px) {
  .maniva-footer__grid {
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 4rem;
  }
}
.maniva-footer__brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  color: var(--color-root-leaf);
}
.maniva-footer__wordmark {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  line-height: 1;
}
.maniva-footer__name {
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 400;
  color: var(--color-bone);
}
.maniva-footer__software {
  font-family: var(--font-ui);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-root-muted);
}
.maniva-footer__legal {
  margin: 0 0 0.375rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-root-muted);
}
.maniva-footer__title {
  margin: 0 0 1rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--color-root-muted);
}
.maniva-footer__subgroup {
  margin-top: 1.5rem;
}
.maniva-footer__subtitle {
  margin: 0 0 0.5rem;
  font-family: var(--font-ui);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--color-root-muted);
}
.maniva-footer__group--connections {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-root-line);
}
.maniva-footer__contact,
.maniva-footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.maniva-footer__contact {
  margin-top: 1rem;
}
.maniva-footer__contact a,
.maniva-footer__links a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  font-family: var(--font-ui);
  font-size: 0.9375rem;
  color: var(--color-bone);
  text-decoration: none;
}
.maniva-footer__contact a:hover,
.maniva-footer__links a:hover {
  color: var(--color-root-leaf);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}
.maniva-footer__links a[aria-current="page"] {
  color: var(--color-root-leaf);
}
/* O anel de foco aparece de uma vez (sem transição de outline-color). */
.maniva-footer__contact a,
.maniva-footer__links a,
.maniva-footer__email {
  transition-property: color, background-color, text-decoration-color;
}
.maniva-footer__contact a:focus-visible,
.maniva-footer__links a:focus-visible {
  outline: var(--focus-width) solid var(--color-root-leaf);
  outline-offset: var(--focus-offset);
}

.maniva-footer__base {
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-root-line);
}
.maniva-footer__base p {
  margin: 0 0 0.375rem;
  font-family: var(--font-ui);
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-root-muted);
}

/* No phone a barra de ação cobre a base: reserva o espaço do legal. */
@media (width <= 1023px) {
  .maniva-footer {
    padding-bottom: calc(80px + env(safe-area-inset-bottom));
  }
}
</style>
