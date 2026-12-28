/**
 * Identidade, contato e metadados canônicos da Maniva Software.
 *
 * Fonte única para marca, razão social, CNPJ, contato e SEO da home.
 */

export const siteUrl = "https://manivasoftware.com.br";
export const siteName = "Maniva Software";
export const legalName = "MANIVA SOFTWARE E TECNOLOGIA LTDA";
export const taxId = "66.739.634/0001-79";
export const contactEmail = "contato@manivasoftware.com.br";
export const whatsappDisplay = "+55 15 93618-2755";
export const linkedinUrl = "https://www.linkedin.com/company/maniva-software";

export interface SiteHomeSeo {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  lang: "pt-BR";
  ogLocale: "pt_BR";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const defaultOgImageAlt =
  "Maniva Software — sites, sistemas e produtos de IA sob medida";

export const homeSeo: SiteHomeSeo = {
  title: "Maniva Software | Software sob medida para o seu negócio",
  description:
    "Sites, sistemas e produtos de IA sob medida. Engenharia de quem colocou o HelpMed em produção. Atendimento remoto em todo o Brasil.",
  image: `${siteUrl}/images/og-maniva.png`,
  imageAlt: defaultOgImageAlt,
  lang: "pt-BR",
  ogLocale: "pt_BR",
};

export const homeFaq: readonly FaqItem[] = [
  {
    question: "O que a Maniva Software faz?",
    answer:
      "A Maniva Software desenvolve sites, sistemas sob medida e produtos de IA para pessoas, pequenos negócios, empresas em crescimento e projetos complexos.",
  },
  {
    question: "O atendimento é presencial ou remoto?",
    answer:
      "O atendimento é remoto em todo o Brasil. A conversa começa pelo WhatsApp e o projeto é conduzido com entregas semanais e acompanhamento direto.",
  },
  {
    question: "Como começo um projeto com a Maniva Software?",
    answer:
      "Fale pelo WhatsApp contando o que você precisa. A partir disso, entendemos o problema e definimos o próximo passo antes de falar em tecnologia.",
  },
];
