/**
 * Conteúdo factual das páginas de serviço, Sobre e case HelpMed.
 *
 * Fonte única para as rotas de conteúdo: SEO, hero, seções, FAQ e links.
 * Fatos derivados do próprio repositório, sem clientes, métricas ou
 * depoimentos inventados.
 */

import type { FaqItem } from "./site.ts";
import { siteUrl } from "./site.ts";

export type ContentPageKind = "service" | "about" | "case";

export type ContentCtaKey =
  | "hero"
  | "segment1"
  | "segment2"
  | "segment3"
  | "helpmed"
  | "helpmedBuild"
  | "close";

export interface ContentCard {
  title: string;
  body: string;
}

export interface ContentSection {
  id?: string;
  label?: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: ContentCard[];
}

export type ContentFaqItem = FaqItem;

export interface ContentLink {
  label: string;
  href: string;
}

export interface ContentPageDef {
  slug: string;
  path: `/` | `/${string}`;
  kind: ContentPageKind;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  h1: string;
  definition: string;
  cta: { ctaKey: ContentCtaKey; label: string };
  sections: ContentSection[];
  faq?: ContentFaqItem[];
  faqTitle?: string;
  links?: ContentLink[];
  related: Array<ContentPageDef["path"] | "/helpmed" | "/deskawake" | "/">;
}

const methodCards: ContentCard[] = [
  {
    title: "Entendemos",
    body: "Mapeamos o problema e o contexto antes de falar em tecnologia.",
  },
  {
    title: "Projetamos",
    body: "Prototipamos o fluxo para você validar antes do código.",
  },
  {
    title: "Construímos",
    body: "Entregas semanais, com progresso visível e conversa direta.",
  },
  {
    title: "Entregamos",
    body: "Código documentado e suporte inicial. O sistema é seu.",
  },
];

export const contentPages: readonly ContentPageDef[] = [
  {
    slug: "servicos/criacao-de-sites",
    path: "/servicos/criacao-de-sites",
    kind: "service",
    title: "Criação de sites para pequenos negócios | Maniva Software",
    description:
      "Sites profissionais, rápidos e acessíveis para quem precisa de presença digital. O mesmo cuidado de engenharia que sustenta o HelpMed em produção.",
    image: `${siteUrl}/images/og-servicos-criacao-de-sites.png`,
    imageAlt:
      "Card da Maniva Software sobre criação de sites profissionais para pequenos negócios",
    eyebrow: "Serviços · Presença digital",
    h1: "Criação de sites profissionais para o seu negócio",
    definition:
      "A criação de sites da Maniva Software entrega presença digital clara, rápida e acessível para pessoas e pequenos negócios que precisam existir na internet.",
    cta: { ctaKey: "segment1", label: "Quero meu site profissional" },
    sections: [
      {
        id: "problema",
        label: "01 — Problema",
        title: "Seu negócio existe, mas ainda não aparece na internet.",
        paragraphs: [
          "Muita gente procura o seu serviço pelo Google e só encontra concorrentes ou nenhuma informação confiável. Sem um site próprio, o trabalho depende de indicação e de redes sociais que nem sempre explicam o que você faz.",
          "Um site profissional resolve isso com uma página direta: quem você atende, o que oferece e como entrar em contato.",
        ],
      },
      {
        id: "entrega",
        label: "02 — Entrega",
        title: "Um site pensado para carregar rápido e converter.",
        bullets: [
          "Estrutura de páginas definida com você antes do código.",
          "Design responsivo, legível no celular e no computador.",
          "Performance e acessibilidade como padrão, não como extra.",
          "Meta tags, sitemap e dados estruturados para busca orgânica.",
          "Formas de contato diretas, com WhatsApp e e-mail.",
        ],
      },
      {
        id: "como-funciona",
        label: "03 — Como funciona",
        title: "Do primeiro contato ao site no ar.",
        cards: methodCards,
      },
      {
        id: "limites",
        label: "04 — Limites",
        title: "O que você recebe e o que fica fora do escopo.",
        paragraphs: [
          "O projeto cobre o site institucional e as páginas combinadas. Conteúdo editorial recorrente, gestão de tráfego pago e campanhas de mídia não fazem parte do escopo.",
        ],
      },
    ],
    faq: [
      {
        question: "O que está incluído na criação de um site?",
        answer:
          "O site institucional com as páginas combinadas, design responsivo, performance, acessibilidade, metadados de SEO e formas de contato com WhatsApp e e-mail.",
      },
      {
        question: "Quanto tempo leva para o site ficar pronto?",
        answer:
          "O prazo depende do escopo e do conteúdo, mas o processo tem entregas semanais para você acompanhar cada etapa.",
      },
      {
        question: "Preciso contratar hospedagem e domínio separados?",
        answer:
          "O domínio e a hospedagem são definidos junto com você; o deploy pode seguir o mesmo padrão do site da Maniva, em Cloudflare Pages.",
      },
    ],
    faqTitle: "Perguntas frequentes sobre criação de sites",
    related: [
      "/servicos/sistemas-sob-medida",
      "/servicos/ia-e-projetos-complexos",
      "/",
    ],
  },
  {
    slug: "servicos/sistemas-sob-medida",
    path: "/servicos/sistemas-sob-medida",
    kind: "service",
    title: "Sistemas sob medida para empresas | Maniva Software",
    description:
      "Diagnóstico técnico, automação e arquitetura para empresas em crescimento. Entregas semanais, código documentado e conversa direta com quem desenvolve.",
    image: `${siteUrl}/images/og-servicos-sistemas-sob-medida.png`,
    imageAlt:
      "Card da Maniva Software sobre sistemas sob medida para empresas em crescimento",
    eyebrow: "Serviços · Operação",
    h1: "Sistemas sob medida para destravar a operação da sua empresa",
    definition:
      "A Maniva Software projeta e constrói sistemas sob medida para empresas cujo crescimento esbarra em processos manuais, sistemas legados ou retrabalho.",
    cta: { ctaKey: "segment2", label: "Diagnóstico técnico do meu sistema" },
    sections: [
      {
        id: "problema",
        label: "01 — Problema",
        title: "Seu sistema trava o crescimento da operação.",
        paragraphs: [
          "Quando a operação cresce, planilhas, processos manuais e um legado frágil viram gargalo. A equipe passa a gastar tempo corrigindo erro e retrabalho em vez de atender o cliente.",
          "Diagnóstico e arquitetura primeiro: o sistema precisa acompanhar o crescimento sem exigir refazer tudo a cada mudança.",
        ],
      },
      {
        id: "diagnostico",
        label: "02 — Diagnóstico",
        title: "Antes do código, entender onde está o gargalo.",
        bullets: [
          "Mapa dos gargalos técnicos e operacionais.",
          "Priorização do que gera erro e retrabalho.",
          "Plano de evolução incremental, sem refazer tudo do zero.",
          "Arquitetura que acompanha o crescimento da operação.",
        ],
      },
      {
        id: "como-funciona",
        label: "03 — Como funciona",
        title: "Um processo claro do diagnóstico à entrega.",
        cards: methodCards,
      },
      {
        id: "limites",
        label: "04 — Limites",
        title: "O que está no escopo.",
        paragraphs: [
          "O trabalho cobre o diagnóstico técnico, a automação dos processos combinados e a construção ou evolução do sistema. O código e a documentação ficam com a sua empresa.",
        ],
      },
    ],
    faq: [
      {
        question: "O que é um sistema sob medida?",
        answer:
          "É um software construído para o processo real da sua empresa, em vez de obrigar a operação a se adaptar a uma ferramenta pronta.",
      },
      {
        question: "Vocês trabalham com sistemas legados?",
        answer:
          "Sim. O diagnóstico mapeia o que está lento, manual ou frágil e define a evolução incremental, sem exigir uma reescrita completa de imediato.",
      },
      {
        question: "O código fica com a minha empresa?",
        answer:
          "Sim. Documentação e repositório ficam com você, conforme o método de entrega da Maniva Software.",
      },
    ],
    faqTitle: "Perguntas frequentes sobre sistemas sob medida",
    related: [
      "/servicos/criacao-de-sites",
      "/servicos/ia-e-projetos-complexos",
      "/helpmed",
    ],
  },
  {
    slug: "servicos/ia-e-projetos-complexos",
    path: "/servicos/ia-e-projetos-complexos",
    kind: "service",
    title: "IA e projetos complexos sob medida | Maniva Software",
    description:
      "IA aplicada a domínios específicos, processamento de documentos em escala e engenharia de ponta a ponta. Do problema real ao produto em operação, sem atalhos.",
    image: `${siteUrl}/images/og-servicos-ia-e-projetos-complexos.png`,
    imageAlt:
      "Card da Maniva Software sobre IA aplicada a domínios específicos e projetos complexos",
    eyebrow: "Serviços · Complexidade",
    h1: "IA e projetos de engenharia complexos sob medida",
    definition:
      "A Maniva Software aplica IA a domínios específicos e resolve projetos tecnicamente complexos, do processamento de dados em escala à operação contínua em produção.",
    cta: { ctaKey: "segment3", label: "Tenho um projeto desafiador" },
    sections: [
      {
        id: "problema",
        label: "01 — Problema",
        title: "O problema é tecnicamente complexo e o prazo é real.",
        paragraphs: [
          "Projetos ambiciosos raramente cabem em uma solução pronta. Exigem domínio do problema, decisões de arquitetura e acompanhamento de perto de quem projeta e desenvolve.",
        ],
      },
      {
        id: "frentes",
        label: "02 — Frentes de trabalho",
        title: "Capacidade especializada para o que não é trivial.",
        bullets: [
          "IA aplicada a um domínio específico, não a um protótipo.",
          "Processamento de dados e documentos em escala.",
          "Arquitetura e operação contínua em produção.",
          "Conversa direta com quem projeta e desenvolve.",
        ],
      },
      {
        id: "prova",
        label: "03 — Prova de engenharia",
        title: "O HelpMed em operação como referência real.",
        paragraphs: [
          "O HelpMed é um produto de IA da Maniva Software em produção em helpmed.app. Ele busca em PubMed e SciELO, sintetiza evidências com fontes clicáveis e organiza diretrizes clínicas oficiais, com rastreabilidade de citações.",
        ],
      },
      {
        id: "limites",
        label: "04 — Limites",
        title: "Sem promessas fora do escopo.",
        paragraphs: [
          "Um projeto complexo começa pelo entendimento do domínio e dos riscos. Quando o escopo ou os dados não sustentam uma solução de IA responsável, isso é dito antes do código.",
        ],
      },
    ],
    faq: [
      {
        question: "Que tipos de projeto de IA a Maniva Software atende?",
        answer:
          "IA aplicada a domínios específicos, processamento de dados e documentos em escala e projetos de alta complexidade técnica, como o HelpMed.",
      },
      {
        question: "Vocês entregam protótipos ou produtos em produção?",
        answer:
          "O foco é produto em operação contínua. O HelpMed está em produção em helpmed.app e segue como referência de engenharia.",
      },
      {
        question: "Como funciona o início de um projeto complexo?",
        answer:
          "Começa por uma conversa sobre o problema, os dados e os riscos. A partir disso, definimos escopo, etapas e entregas semanais.",
      },
    ],
    faqTitle: "Perguntas frequentes sobre IA e projetos complexos",
    related: ["/servicos/sistemas-sob-medida", "/cases/helpmed", "/helpmed"],
  },
  {
    slug: "sobre",
    path: "/sobre",
    kind: "about",
    title: "Sobre a Maniva Software: quem somos e como trabalhamos",
    description:
      "Maniva Software é uma empresa brasileira de desenvolvimento de software sob medida. Engenharia própria, atendimento remoto no Brasil e o HelpMed em produção.",
    image: `${siteUrl}/images/og-sobre.png`,
    imageAlt:
      "Card institucional da Maniva Software sobre a empresa e seu jeito de trabalhar",
    eyebrow: "Institucional",
    h1: "Sobre a Maniva Software",
    definition:
      "A Maniva Software é uma empresa brasileira de desenvolvimento de software sob medida, com engenharia própria e atendimento remoto em todo o Brasil.",
    cta: { ctaKey: "hero", label: "Falar no WhatsApp" },
    sections: [
      {
        id: "empresa",
        label: "01 — Empresa",
        title: "Software sob medida, com raiz firme.",
        paragraphs: [
          "A Maniva Software transforma necessidade digital em solução técnica: sites profissionais, sistemas sob medida e produtos de IA. O trabalho vai da fundação àquilo que aparece para o usuário.",
          "A sede fiscal está registrada no CNPJ e o atendimento é remoto em todo o Brasil, sem operação presencial.",
        ],
      },
      {
        id: "prova",
        label: "02 — Prova",
        title: "Produtos próprios em operação.",
        paragraphs: [
          "O HelpMed é uma plataforma de IA para pesquisa e síntese de literatura médica, em produção em helpmed.app e produto da própria Maniva Software.",
          "O DeskAwake é um utilitário Linux open-source, sob licença MIT, com widget GTK3, Plasmoid para KDE Plasma 6 e CLI.",
        ],
      },
      {
        id: "metodo",
        label: "03 — Método",
        title: "Um processo claro do primeiro contato à entrega.",
        cards: methodCards,
      },
      {
        id: "principios",
        label: "04 — Princípios",
        title: "Como decidimos o que construir.",
        bullets: [
          "Código é seu: documentação e repositório ficam com você.",
          "Performance como padrão: velocidade e acessibilidade desde o primeiro commit.",
          "Arquitetura pensada: construído para hoje, preparado para crescer.",
          "Prova sobre promessa: resultados concretos valem mais que claims.",
        ],
      },
    ],
    related: ["/servicos/criacao-de-sites", "/cases/helpmed", "/helpmed"],
  },
  {
    slug: "cases/helpmed",
    path: "/cases/helpmed",
    kind: "case",
    title: "Case HelpMed: IA em produção na saúde | Maniva Software",
    description:
      "Como o HelpMed foi construído: busca em PubMed e SciELO, síntese de evidências com fontes clínicas rastreáveis, diretrizes oficiais e operação em helpmed.app.",
    image: `${siteUrl}/images/og-cases-helpmed.png`,
    imageAlt:
      "Card do case de engenharia do HelpMed, produto de IA da Maniva Software em produção",
    eyebrow: "Case de engenharia",
    h1: "Case HelpMed: IA aplicada à literatura médica em produção",
    definition:
      "O HelpMed é uma plataforma de IA para pesquisa e síntese de literatura médica, em produção em helpmed.app, construída pela Maniva Software para um domínio crítico.",
    cta: { ctaKey: "helpmedBuild", label: "Construir uma solução assim" },
    sections: [
      {
        id: "contexto",
        label: "01 — Contexto",
        title: "A pergunta clínica exige evidência rastreável.",
        paragraphs: [
          "Profissionais de saúde precisam revisar literatura com rapidez sem perder a origem de cada afirmação. O HelpMed existe para encurtar a distância entre a pergunta clínica e a fonte que a responde.",
        ],
      },
      {
        id: "produto",
        label: "02 — Produto",
        title: "Um fluxo de pesquisa, não uma caixa-preta.",
        bullets: [
          "Busca em PubMed e SciELO em um só fluxo, a partir dos termos da pergunta clínica.",
          "Síntese com classificação de evidência e cada fonte clicável para conferir na origem.",
          "Diretrizes clínicas oficiais organizadas com grau e nível de recomendação.",
          "Produto em operação em helpmed.app.",
        ],
      },
      {
        id: "decisoes",
        label: "03 — Decisões de engenharia",
        title: "Rastreabilidade e limites explícitos.",
        paragraphs: [
          "Cada afirmação da síntese aponta para a fonte real que a sustenta. O produto não substitui avaliação clínica nem julgamento profissional, não é ferramenta de diagnóstico ou prescrição e depende da qualidade e disponibilidade das bases consultadas.",
          "O HelpMed opera em domínio crítico com essa responsabilidade explícita, como produto próprio da Maniva Software.",
        ],
      },
      {
        id: "site",
        label: "04 — Produto em produção",
        title: "Do problema ao produto no ar.",
        paragraphs: [
          "O HelpMed está disponível em helpmed.app e tem página dedicada na Maniva Software com o escopo, a engenharia e os limites de uso.",
        ],
      },
    ],
    links: [{ label: "Acessar helpmed.app", href: "https://helpmed.app" }],
    related: ["/helpmed", "/servicos/ia-e-projetos-complexos", "/sobre"],
  },
];

function normalizeSlug(value: string): string {
  return value.trim().replace(/^\/+|\/+$/g, "");
}

export function findContentPage(slugOrPath: string): ContentPageDef | null {
  const normalized = normalizeSlug(slugOrPath);
  return (
    contentPages.find(
      (page) => page.slug === normalized || normalizeSlug(page.path) === normalized,
    ) ?? null
  );
}
