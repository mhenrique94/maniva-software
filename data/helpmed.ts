/**
 * Fonte única de conteúdo, mídia e SEO da página `/helpmed`.
 *
 * Só entram fatos verificáveis no produto e no repositório: busca em PubMed e
 * SciELO, síntese com classificação de evidência e fontes clicáveis,
 * diretrizes clínicas com grau de recomendação e operação em helpmed.app.
 * Sem métricas, depoimentos ou imagens de banco.
 */

import type { FaqItem } from "./site.ts";

export const siteUrl = "https://manivasoftware.com.br";
export const productUrl = "https://helpmed.app";
export const helpmedOgImage = `${siteUrl}/images/og-helpmed.png` as const;

export interface HelpMedScreenshot {
  avifSrcset: string;
  webpSrcset: string;
  fallbackSrc: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
}

export interface HelpMedFeatureCard {
  number: string;
  title: string;
  body: string;
  accent: "leaf" | "clay" | "ink";
}

export interface HelpMedPillar {
  number: string;
  title: string;
  body: string;
}

export type HelpMedFaqItem = FaqItem;

export interface HelpMedConfig {
  productUrl: "https://helpmed.app";
  seo: {
    title: string;
    description: string;
    schemaDescription: string;
    ogImage: typeof helpmedOgImage;
    ogImageAlt: string;
  };
  hero: {
    metaLine: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    stageMarkers: [string, string, string];
    screenshot: HelpMedScreenshot;
  };
  product: {
    label: string;
    title: string;
    lead: string;
    cards: [HelpMedFeatureCard, HelpMedFeatureCard, HelpMedFeatureCard];
  };
  engineering: {
    label: string;
    title: string;
    lead: string;
    pillars: [HelpMedPillar, HelpMedPillar, HelpMedPillar];
    primaryCta: string;
    servicesLinkLabel: string;
    servicesHref: "/#servicos";
  };
  responsibility: {
    label: string;
    title: string;
    lead: string;
    forWhomTitle: string;
    forWhomList: string[];
    limitsTitle: string;
    limitsList: string[];
    directLinkLabel: string;
  };
  faq: HelpMedFaqItem[];
}

export const helpmedConfig: HelpMedConfig = {
  productUrl,
  seo: {
    title: "HelpMed — pesquisa médica com IA | Maniva Software",
    description:
      "Plataforma de IA para pesquisa médica: busca em PubMed e SciELO, síntese com fontes clicáveis e diretrizes oficiais. Produto da Maniva em helpmed.app.",
    schemaDescription:
      "Plataforma de IA para pesquisa e síntese de literatura médica, com busca em PubMed e SciELO, classificação de evidência, fontes clicáveis e diretrizes clínicas oficiais.",
    ogImage: helpmedOgImage,
    ogImageAlt:
      "Card do HelpMed: pesquisa médica com IA, fontes em PubMed e SciELO e diretrizes clínicas",
  },
  hero: {
    metaLine: "HELPMED · PRODUTO EM PRODUÇÃO · HELPMED.APP",
    title: "HelpMed: literatura médica com evidência rastreável.",
    lead: "O HelpMed busca em PubMed e SciELO, sintetiza o que importa e mostra de onde veio cada afirmação. É produto da Maniva Software em operação em helpmed.app.",
    primaryCta: "Acessar helpmed.app",
    secondaryCta: "Construir uma solução assim",
    stageMarkers: [
      "PubMed · SciELO",
      "Diretrizes MS · Grau A",
      "Em produção em helpmed.app",
    ],
    screenshot: {
      avifSrcset:
        "/images/screenshot_pubmed-scielo-400.avif 400w, /images/screenshot_pubmed-scielo-800.avif 800w",
      webpSrcset:
        "/images/screenshot_pubmed-scielo-400.webp 400w, /images/screenshot_pubmed-scielo-800.webp 800w",
      fallbackSrc: "/images/screenshot_pubmed-scielo-800.webp",
      sizes: "(max-width: 1023px) 100vw, 628px",
      width: 800,
      height: 507,
      alt: "Interface do HelpMed com busca em PubMed e SciELO e síntese de artigos médicos",
    },
  },
  product: {
    label: "01 — O produto",
    title: "Um fluxo de pesquisa, não uma caixa-preta.",
    lead: "Cada etapa do HelpMed existe para encurtar a distância entre a pergunta clínica e a fonte que a responde.",
    cards: [
      {
        number: "01",
        title: "Busca em PubMed e SciELO",
        body: "Consulta as duas bases em um só fluxo, a partir dos termos da pergunta clínica.",
        accent: "leaf",
      },
      {
        number: "02",
        title: "Síntese com força de evidência e fontes",
        body: "A resposta classifica a evidência e mantém cada fonte clicável, para você conferir na origem.",
        accent: "clay",
      },
      {
        number: "03",
        title: "Diretrizes clínicas oficiais",
        body: "Organiza protocolos com grau e nível de recomendação, como os do Ministério da Saúde.",
        accent: "ink",
      },
    ],
  },
  engineering: {
    label: "02 — Engenharia e mercado",
    title: "IA aplicada a um domínio crítico. Em\u00a0operação contínua.",
    lead: "O HelpMed é o que a Maniva Software entrega quando o problema exige engenharia de verdade.",
    pillars: [
      {
        number: "01",
        title: "IA aplicada a domínio crítico",
        body: "Um produto de IA em produção na saúde, com as decisões de arquitetura que isso exige.",
      },
      {
        number: "02",
        title: "Rastreabilidade de citações",
        body: "Cada afirmação da síntese aponta para a fonte real que a sustenta, sem caixa-preta.",
      },
      {
        number: "03",
        title: "Produto comercial em operação",
        body: "Não é um protótipo de laboratório: é um produto próprio, no ar em helpmed.app.",
      },
    ],
    primaryCta: "Tenho um projeto desafiador",
    servicesLinkLabel: "Ver os serviços da Maniva Software",
    servicesHref: "/#servicos",
  },
  responsibility: {
    label: "03 — Uso e responsabilidade",
    title: "Feito para pesquisar. Não para substituir o julgamento clínico.",
    lead: "O HelpMed acelera a leitura da evidência. A decisão continua sendo de quem cuida do paciente.",
    forWhomTitle: "Para quem é",
    forWhomList: [
      "Profissionais de saúde que precisam revisar literatura com rapidez.",
      "Pesquisadores que querem a fonte de cada afirmação.",
      "Equipes que trabalham com diretrizes e protocolos clínicos.",
    ],
    limitsTitle: "Limites explícitos",
    limitsList: [
      "Não substitui avaliação clínica nem julgamento profissional.",
      "A síntese depende da qualidade e da disponibilidade das bases consultadas.",
      "Não é ferramenta de diagnóstico nem de prescrição.",
    ],
    directLinkLabel: "Acessar helpmed.app",
  },
  faq: [
    {
      question: "O que é o HelpMed?",
      answer:
        "É uma plataforma de IA para pesquisa e síntese de literatura médica, produto da Maniva Software em produção em helpmed.app.",
    },
    {
      question: "Quais fontes o HelpMed consulta?",
      answer:
        "O fluxo busca em PubMed e SciELO e organiza diretrizes clínicas oficiais, com grau e nível de recomendação.",
    },
    {
      question: "O HelpMed substitui o julgamento clínico?",
      answer:
        "Não. Ele acelera a leitura da evidência com fontes clicáveis, mas não é ferramenta de diagnóstico ou prescrição nem substitui a avaliação clínica.",
    },
  ],
};
