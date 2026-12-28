/**
 * Copy e dados da landing "Raiz Firme" — fonte única de conteúdo.
 *
 * Uma ideia por frase; substantivos concretos; verbo no presente. As
 * mensagens de WhatsApp espelham `utils/ctaActions.js` por `ctaKey`.
 */

/** Hero — o que é vendido, para quem e a prova. */
export const hero = {
  label: "Engenharia de software · Atendimento remoto no Brasil",
  title: "Software sob medida para o seu negócio.",
  lead: "A Maniva Software desenvolve sites, sistemas e produtos de IA sob medida, com a mesma engenharia que colocou o HelpMed em produção.",
  primary: "Falar no WhatsApp",
  secondary: "Ver serviços",
  proof: "Produto próprio em produção: helpmed.app",
  proofHref: "/helpmed",
};

/** Três pontos de partida — cada um com seu CTA contextual. */
export const segments = [
  {
    id: "pessoas",
    number: "01",
    kicker: "Presença digital",
    title: "Pessoas e pequenos negócios",
    pain: "Seu negócio ainda não tem site ou o atual não funciona.",
    outcomes: [
      "Apareça no Google quando procurarem você.",
      "Mostre seu trabalho com um portfólio que passa confiança.",
      "Receba contatos sem expor seu número pessoal.",
    ],
    cta: "Quero meu site profissional",
    ctaKey: "segment1",
    serviceHref: "/servicos/criacao-de-sites",
    audience: "small_business",
    message:
      "Olá! Vi o site da Maniva e quero um site profissional simples e eficiente.",
    accent: "leaf",
  },
  {
    id: "empresas",
    number: "02",
    kicker: "Operação",
    title: "Empresas em crescimento",
    pain: "Seu sistema trava o crescimento da operação.",
    outcomes: [
      "Diagnóstico do que está lento, manual ou frágil.",
      "Automação dos processos que geram erro e retrabalho.",
      "Arquitetura que acompanha o crescimento, sem refazer tudo.",
    ],
    cta: "Diagnóstico técnico do meu sistema",
    ctaKey: "segment2",
    serviceHref: "/servicos/sistemas-sob-medida",
    audience: "growing_business",
    message:
      "Olá! Vi o site da Maniva e preciso de diagnóstico técnico do nosso sistema atual.",
    accent: "clay",
  },
  {
    id: "projetos",
    number: "03",
    kicker: "Complexidade",
    title: "Projetos ambiciosos",
    pain: "O problema é tecnicamente complexo e o prazo é real.",
    outcomes: [
      "IA aplicada a um domínio específico, não a um protótipo.",
      "Processamento de dados e documentos em escala.",
      "Conversa direta com quem projeta e desenvolve.",
    ],
    cta: "Tenho um projeto desafiador",
    ctaKey: "segment3",
    serviceHref: "/servicos/ia-e-projetos-complexos",
    audience: "ambitious_projects",
    message:
      "Olá! Vi o site da Maniva e tenho um projeto tecnicamente desafiador para conversar.",
    accent: "ink",
  },
];

/** Nota de rodapé da seção de serviços. */
export const segmentsNote =
  "Todos os caminhos começam com uma conversa. Sem formulário, sem intermediário.";

/** Mapa do diagrama de raiz: mesmo dado dos segmentos, forma de link. */
export const rootMap = segments.map((segment) => ({
  id: segment.id,
  number: segment.number,
  label: segment.kicker,
  sub: segment.title,
  href: `#${segment.id}`,
}));

/** Statement — a pausa conceitual entre os serviços e o método. */
export const statement = {
  label: "02 — Princípio",
  text: "Software não é um projeto que termina. É raiz que sustenta a operação: firme no presente, ramificada para o que vem. A gente projeta a fundação, não só a parte que aparece.",
  accentWord: "raiz",
};

/** Método — processo claro e diferenciais. */
export const method = {
  label: "03 — Método",
  title: "Sem surpresas. Um processo claro do primeiro contato à entrega.",
  lead: "Quatro etapas, entregas semanais e conversa direta com quem desenvolve.",
  steps: [
    {
      title: "Entendemos",
      desc: "Mapeamos o problema e o contexto antes de falar em tecnologia.",
    },
    {
      title: "Projetamos",
      desc: "Prototipamos o fluxo para você validar antes do código.",
    },
    {
      title: "Construímos",
      desc: "Entregas semanais, com progresso visível e conversa direta.",
    },
    {
      title: "Entregamos",
      desc: "Código documentado e suporte inicial. O sistema é seu.",
    },
  ],
  differentiators: [
    {
      title: "Código é seu",
      desc: "Documentação e repositório ficam com você.",
    },
    {
      title: "Performance como padrão",
      desc: "Velocidade e acessibilidade desde o primeiro commit.",
    },
    {
      title: "Arquitetura pensada",
      desc: "Construído para hoje, preparado para crescer.",
    },
  ],
};

/** Fechamento — o próximo passo. */
export const footerClose = {
  title: "Vamos tirar seu projeto do papel?",
  line: "Conte o que você precisa. A conversa começa no WhatsApp.",
  cta: "Falar no WhatsApp",
};
