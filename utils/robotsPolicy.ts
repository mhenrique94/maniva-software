/**
 * Política de bots versionada e permissiva.
 *
 * Busca, resposta e treinamento com IA liberados; sem `Disallow` e sem
 * `Content-Signal`.
 */

import { siteUrl } from "../data/site.ts";

export const CRAWLER_BOTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
  "GPTBot",
  "ClaudeBot",
  "CCBot",
] as const;

export function robotsPolicyText(): string {
  return `# Política de bots — Maniva Software (fonte única no repositório)
# Busca, resposta e treinamento com IA: liberados.
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}
