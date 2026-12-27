---
name: Raiz Firme — Maniva Software
description: Landing sóbria de engenharia, plana e de alto contraste, sobre um grid de 6px.
colors:
  paper: "#F4F0E6"
  paper-2: "#EAE3D4"
  ink: "#121A15"
  ink-2: "#1B261F"
  muted: "#56645B"
  muted-dark: "#B9C4BA"
  line: "#D5CEBE"
  line-dark: "#2E3A32"
  leaf: "#1E5B3B"
  leaf-hover: "#174A30"
  leaf-light: "#9CC7A8"
  clay: "#9A4E35"
  clay-dark: "#7A3E2A"
  bone: "#F4F0E6"
  canopy: "#E4EFE6"
  canopy-panel: "#F3F7F4"
  canopy-line: "#C3D4C7"
  canopy-muted: "#415447"
  canopy-leaf: "#266D48"
  root: "#30251F"
  root-line: "#4F3E34"
  root-muted: "#D4C8BE"
  root-leaf: "#A4D1B0"
  mineral: "#F8F7F4"
  mineral-surface: "#EDF1EE"
  mineral-stage: "#E7ECE8"
  mineral-line: "#CBD5CE"
typography:
  display:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(2.375rem, 4.2vw + 1rem, 4.5rem)"
    fontWeight: 400
    lineHeight: "1.02"
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(1.875rem, 2.4vw + 1.2rem, 3rem)"
    fontWeight: 400
    lineHeight: "1.08"
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.25rem, 0.6vw + 1.1rem, 1.5rem)"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.125rem, 0.4vw + 1.05rem, 1.25rem)"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0"
  body:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.625"
    letterSpacing: "0"
  label:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: "1.3846"
    letterSpacing: "0.01em"
rounded:
  card: "0"
  button: "2px"
  frame: "6px"
spacing:
  unit: "0.375rem"
  1: "0.375rem"
  2: "0.75rem"
  3: "1.125rem"
  4: "1.5rem"
  5: "1.875rem"
  6: "2.25rem"
  8: "3rem"
  10: "3.75rem"
components:
  button-primary:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    minHeight: "48px"
  button-primary-hover:
    backgroundColor: "{colors.leaf-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    border: "1px solid {colors.ink}"
    rounded: "{rounded.button}"
    minHeight: "48px"
  button-inverse:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    minHeight: "48px"
  button-canopy:
    backgroundColor: "{colors.canopy-leaf}"
    textColor: "{colors.bone}"
    rounded: "{rounded.button}"
    minHeight: "48px"
  card:
    backgroundColor: "{colors.paper}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.card}"
    padding: "24px"
    accentTop: "3px"
  card-mineral:
    backgroundColor: "{colors.mineral}"
    border: "1px solid {colors.mineral-line}"
    rounded: "{rounded.card}"
  section-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  section-surface:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
  section-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  section-mineral:
    backgroundColor: "{colors.mineral}"
    textColor: "{colors.ink}"
  section-mineral-surface:
    backgroundColor: "{colors.mineral-surface}"
    textColor: "{colors.ink}"
  header-canopy:
    backgroundColor: "{colors.canopy}"
    borderBottom: "1px solid {colors.canopy-line}"
    textColor: "{colors.canopy-muted}"
  dropdown-canopy:
    backgroundColor: "{colors.canopy-panel}"
    border: "1px solid {colors.canopy-line}"
    borderTop: "3px solid {colors.canopy-leaf}"
    rounded: "{rounded.card}"
  footer-root:
    backgroundColor: "{colors.root}"
    borderColor: "{colors.root-line}"
    textColor: "{colors.root-muted}"
    accentColor: "{colors.root-leaf}"
---

# Design System: Raiz Firme — Maniva Software

## Overview

**Creative North Star: "Raiz Firme" — botânica de engenharia.**

Uma prancha botânica desenhada por engenheiros: papel bone, tinta verde-escura,
folha profunda e argila; serifa editorial (Fraunces) para as ideias e grotesca
de UI (Figtree) para a interface; grid de 12 colunas, superfícies planas, fios de
1px e zero sombra. A organicidade está na estrutura e no desenho da raiz, não no
ornamento.

O conceito operacional é **a raiz é estrutura, não ornamento**: o tronco é a
proposta de valor no hero; os ramos são os três segmentos, cada um com seu
caminho de WhatsApp; o HelpMed é a raiz profunda, a prova que sustenta a
promessa (hoje com página própria em `/helpmed`); o corte transversal é a marca
(arcos concêntricos + haste).

O sistema define o **Arco Botânico F3** para o shell: copa verde-clara no topo
e raiz marrom profunda na base. O sistema rejeita duas estéticas: o artesanal terroso
(creme, mostarda e terracota, ondas, textura) e o SaaS genérico (azul
corporativo, gradiente, glassmorphism, dashboard fake). Ele quer parecer
engenharia de software premium: sóbrio, autoral, previsível e de alto contraste.

**Key Characteristics:**

- **Base 6px** — todo espaçamento e gap é múltiplo de `0.375rem`.
- **Plano de verdade** — sem sombra, gradiente, textura, blur ou clip-path.
  Profundidade é hierarquia tipográfica e mudança de superfície.
- **Uma ação preenchida** — `leaf` em superfícies claras, `bone` em escuras.
- **Duas vozes, papéis fixos** — Fraunces 400 em display/headline; Figtree
  400/500 no resto. Sem 600/700.
- **Contraste com folga** — texto principal ≥ 7:1; pares validados em teste.
- **Movimento com consentimento** — tudo gated por `prefers-reduced-motion`.
- **Cada seção em 1 tela** em 1440×900 (no phone, empilha).

## Colors

Papel bone e tinta verde-escura carregam a leitura; folha é ação; argila é
acento. O sistema também define o Arco Botânico F3 (tokens de copa e raiz para
o shell) e a variação Clínica Mineral C4 da página `/helpmed`. Não há cor fria
e a paleta antiga não existe.

### Arco Botânico F3 e Clínica Mineral C4

| Token | Hex | Papel | Superfície / uso |
|-------|-----|-------|------------------|
| `canopy` | `#E4EFE6` | Fundo da copa | Barra fixa do Header |
| `canopy-panel` | `#F3F7F4` | Fundo do menu | Dropdown desktop e menu mobile |
| `canopy-line` | `#C3D4C7` | Fios da copa | Borda do Header, dropdown e menu mobile |
| `canopy-muted` | `#415447` | Texto secundário | Links inativos, kickers e descrições do dropdown |
| `canopy-leaf` | `#266D48` | Ação da copa | CTA do Header, fio do dropdown e traço ativo |
| `root` | `#30251F` | Fundo da raiz | Rodapé em 3 colunas |
| `root-line` | `#4F3E34` | Fios da raiz | Separadores e fio do legal |
| `root-muted` | `#D4C8BE` | Texto secundário | Títulos de coluna, razão social, CNPJ e legal |
| `root-leaf` | `#A4D1B0` | Destaque da raiz | Hover, item ativo, foco inverso e LogoMark |
| `mineral` | `#F8F7F4` | Fundo C4 | Hero e faixa final de `/helpmed` |
| `mineral-surface` | `#EDF1EE` | Superfície C4 | Faixa `01 — O produto` |
| `mineral-stage` | `#E7ECE8` | Palco C4 | Moldura da captura real |
| `mineral-line` | `#CBD5CE` | Fios C4 | Borda do palco e divisórias dos marcadores |

Os pares de contraste F3/C4 (`#121A15`/`#E4EFE6`, `#415447`/`#F3F7F4`,
`#F4F0E6`/`#266D48`, `#F4F0E6`/`#30251F`, `#1E5B3B`/`#E7ECE8` e demais) são
validados em `components/ui/contrast.test.js`.

### Primary

- **Leaf** (#1E5B3B): ação principal. Preenche o botão `primary` e é a cor da
  palavra de acento no statement. Contraste 7,06:1 com `paper`; `bone` sobre
  `leaf` também 7,06:1.
- **Leaf Hover** (#174A30): hover da ação principal — escurece, nunca clareia.
- **Leaf Light** (#9CC7A8): acento sobre `ink` (9,41:1) e cor do anel de foco em
  superfícies escuras.

### Neutral

- **Paper** (#F4F0E6): fundo principal.
- **Paper 2** (#EAE3D4): única faixa de superfície clara (Serviços).
- **Ink** (#121A15): texto principal (15,58:1 sobre paper) e faixa escura
  (`02 — Princípio` da home); o Arco F3 define `root` (#30251F) para o
  rodapé.
- **Muted** (#56645B): texto secundário (5,48:1 sobre paper).
- **Muted Dark** (#B9C4BA): texto secundário sobre `ink` (9,85:1).
- **Line** (#D5CEBE): fios e bordas de card sobre paper.
- **Line Dark** (#2E3A32): fios sobre `ink`.
- **Bone** (#F4F0E6): texto sobre `ink` (15,58:1).

### Secondary

- **Clay** (#9A4E35): acento do segmento 2 (5,25:1 sobre paper).
- **Clay Dark** (#7A3E2A): hover/texto de acento (7,24:1 sobre paper).

### Named Rules

**The Ink Rule.** Texto de leitura é `ink` sobre `paper` ou `bone` sobre `ink`.
Nunca texto pequeno em `clay`, `leaf-light` ou `line`.

**The One Action Rule.** Só existe uma ação preenchida: `leaf` com texto `bone`
em superfícies claras; `bone` com texto `ink` em superfícies escuras. Links
contextuais são texto com seta e sublinhado no hover. Nada de dois botões
preenchidos no mesmo grupo.

**The No-Ornament Rule.** Sem sombra, gradiente, textura, clip-path, onda ou
blur.

**The Contrast Reserve Rule.** Todo par novo entra com ≥ 4,5:1 para texto normal
e ≥ 3:1 para texto grande/ícones; o texto principal busca ≥ 7:1.

## Typography

**Display Font:** Fraunces Variable (com Georgia, serif)
**Body Font:** Figtree (com system-ui, -apple-system, sans-serif)
**Label Font:** Figtree — não há família mono no sistema.

**Character:** *Prancha de engenharia.* A Fraunces traz o tom editorial das
ideias; a Figtree traz precisão de interface. Duas vozes, papéis fixos: nunca
troque as famílias de papel.

### Hierarchy

- **Display / h1** (Fraunces 400, `clamp(2.375rem, …, 4.5rem)`, 1.02, tracking
  −0.03em): hero. Um por página.
- **Headline / h2** (Fraunces 400, `clamp(1.875rem, …, 3rem)`, 1.08, tracking
  −0.02em): títulos de seção.
- **Title / h3** (Figtree 500, `clamp(1.25rem, …, 1.5rem)`, 1.2): cards e
  passos.
- **Lead** (Figtree 400, `clamp(1.125rem, …, 1.25rem)`, 1.5): subtítulos.
- **Body** (Figtree 400, 1rem/1.625): parágrafos e listas; medida 60–68ch.
- **Small** (Figtree 400, 0.875rem/1.5): apoio.
- **Label** (Figtree 500, 0.8125rem/1.3846, tracking 0.01em): labels de seção no
  formato `01 — SERVIÇOS`, em caixa alta (único uso de caixa alta fora do
  rodapé).

### Named Rules

**The Two Voices Rule.** Fraunces só em display/headline e no statement; Figtree
só em title/body/label/UI.

> **Pesos carregados:** Fraunces 400 (variável) e Figtree 400/500, self-hosted
> via `@fontsource`. Preload apenas da Fraunces: o LCP é o texto do h1.

## Layout

O layout vive sobre um **grid base 6px**: o tema define `--spacing: 0.375rem`.

- **Wrap:** `min(100% - 2 * gutter, 1280px)`, centrado. Gutters 24px (<640),
  48px (640–1023) e 80px (≥1024). Em 1440, conteúdo de x=80 a 1360.
- **Grid:** 12 colunas, gutter 24px. Split canônico 6/6 na home e 5/7 no Hero de
  `/helpmed` (texto à esquerda e visual à direita, topo alinhado — nunca
  espelhar).
- **Ritmo:** cada seção ocupa exatamente 1 tela em 1440×900 (`min-height:
  100svh`), padding superior 120px e inferior 64px; no phone, 96px/48px.
- **Separação:** só por mudança de superfície ou espaço. A home corre
  `Header #E4EFE6 → paper → paper-2 → ink → paper → Rodapé #30251F`;
  `/helpmed` corre `mineral → mineral-surface → ink → mineral`. Sem fios
  entre seções; fios de 1px só dentro de listas, cards e tabelas.
- **Responsivo:** 1024 é o limiar de navegação desktop e do split; abaixo disso
  tudo empilha com texto primeiro. Sem overflow horizontal em 320.

## Elevation & Depth

**Não há elevação.** O sistema é plano por contrato: nenhuma sombra, nenhum blur
estrutural, nenhum gradiente. Profundidade é criada por:

1. mudança de superfície (`paper` → `paper-2` → `ink`);
2. hierarquia tipográfica (Fraunces grande contra Figtree pequena);
3. fios de 1px (`line`/`line-dark`) delimitando cards e listas;
4. espaço em branco generoso.

Hover não levanta sombra: o card sobe 2px e escurece o fio; o botão sobe 1px e
afunda 1px no `:active`.

## Shapes

Raios são quase inexistentes: **card `0`**, **botão `2px`**, **frame do
screenshot `6px`**. Círculos só no símbolo da marca e nos nós do diagrama de
raiz. Nada de canto assimétrico, pílula ou onda.

## Components

### Button

- **Shape:** retângulo de 2px, altura mínima 48px, Figtree 500.
- **Primary:** `leaf` + `bone`; hover `leaf-hover`.
- **Secondary:** transparente, fio 1px `ink`, texto `ink`; hover inverte.
- **Inverse:** `bone` + `ink`, para fundo escuro.
- **Canopy:** `canopy-leaf` + `bone`, para o CTA do Header sobre a copa; hover
  `leaf`.
- **Hover / Focus:** `translateY(-1px)` no hover e `translateY(1px)` no active,
  ambos gated por reduced motion. Foco: anel 2px `leaf` com offset 2px; sobre
  `ink`, `leaf-light`.

### Card

- **Shape:** raio 0, fio 1px `line`, padding 24px (`compact`), 32px
  (`comfortable`) ou 40px (`loose`).
- **Variantes:** `plain` (`paper`), `surface` (`paper-2`) e `mineral`
  (`mineral` com fio `mineral-line`).
- **Acento:** fio superior de 3px — `leaf` (01), `clay` (02), `ink` (03).
- **Hover:** sobe 2px; o fio escurece para `ink` a 35%.

### Section

- **Variantes:** `paper`, `surface` (`paper-2`), `ink`, `mineral` (`#F8F7F4`)
  e `mineral-surface` (`#EDF1EE`).
- **Ritmo:** `min-height: 100svh`, `scroll-margin-top` do header.
- Sem clip-path, sem rizoma, sem variantes de vitalidade.

### Typography

API `type` + `level` + `tone` + `weight`. `type`: `display`, `heading`, `body`,
`caption`. `tone`: `primary`, `secondary`, `on-dark`, `accent`, `leaf`. O
elemento real (`h1`…`h6`/`p`) deriva de `type`, sem pular níveis.

### Header (Arco F3)

- **Superfície:** `canopy` (#E4EFE6), borda inferior `1px canopy-line`,
  fixo em 72px.
- **Desktop (≥1024px):** quatro itens em Figtree 0.875rem/500 `canopy-muted`
  (`Início`, `Serviços`, `Soluções ▾`, `Como trabalhamos`); hover/ativo em
  `ink` com traço inferior `2px canopy-leaf`. CTA "Falar no WhatsApp" em
  `canopy-leaf` com texto `bone`.
- **Disclosure `Soluções`:** `<button>` com `aria-expanded`/`aria-controls`
  (sem `aria-haspopup` nem `role="menu"`); abre ao hover (delay 150ms e ponte
  de 6px) ou ao clique fixado; `Esc` devolve o foco, clique fora, `focusout`
  e troca de rota fecham; setas percorrem os itens. Painel vertical em
  `canopy-panel` (#F3F7F4), borda `1px canopy-line`, fio superior `3px
  canopy-leaf`, raio 0 e sem sombra.
- **Mobile (<1024px):** burger de 48px; menu full-screen em `canopy-panel`
  com links grandes em Fraunces, CTA e e-mail; os produtos aparecem visíveis
  e indentados sob o rótulo `Soluções`. `aria-expanded`, `aria-controls`,
  Esc, foco no primeiro link e retorno ao burger.
- **Glifos:** o 6º glifo é `caret-down` (`PhCaretDown`, rótulo "Expandir
  menu"), registrado para o acionador `Soluções ▾` do Arco F3.

### Footer (Arco F3)

- **Superfície:** `root` (#30251F), fios `root-line` (#4F3E34), texto
  `root-muted` (#D4C8BE) e destaque/hover/ativo `root-leaf` (#A4D1B0).
- **3 colunas (`1.4fr 1fr 1fr`):** institucional (marca, razão social, CNPJ,
  WhatsApp e e-mail); `Navegação` (`Início`, `Serviços`, `Como trabalhamos`);
  `Soluções` (`HelpMed` → `/helpmed`, `DeskAwake` → `/deskawake`, links
  internos) empilhada acima de `Conexões` (`LinkedIn ↗`), separadas por fio
  `1px solid root-line`.

### Root Diagram (signature)

O único gesto desenhado da página: tronco, três ramos e raízes em SVG inline,
com três nós numerados. É decorativo (`aria-hidden`); a interface real são três
links de âncora para os cards de segmento. No desktop, desenho de 240px à
esquerda da lista; no phone, só a lista com fio vertical.

### Statement (signature)

Word-highlight acessível: o texto completo está no HTML. Sem JS, todas as
palavras em tinta cheia. Com JS, as palavras ainda não alcançadas ficam em
`muted` e ganham `ink` conforme a seção cruza a tela; a palavra `raiz` recebe
`leaf`. Reduced motion: tudo em tinta.

Na home, o `02 — Princípio` usa `tone="on-dark"`: `bone` (#F4F0E6),
`muted-dark` (#B9C4BA) e `leaf-light` (#9CC7A8) sobre `ink`, todos com
contraste ≥ 9:1 (AAA). O tom padrão `on-light` segue `ink`/`muted`/`leaf`.

### Mobile Action Bar (signature)

Barra fixa inferior no phone com o CTA de WhatsApp full-width. Aparece quando o
CTA do hero sai da viewport e some quando o rodapé (`#contato`) aparece. Respeita
`safe-area-inset-bottom`; o rodapé reserva o espaço para não cobrir o legal.

## Do's and Don'ts

### Do:

- **Do** expressar espaçamento e gaps em múltiplos da base 6px (`0.375rem`).
- **Do** usar raio 0 em cards, 2px em botões e 6px no frame do HelpMed.
- **Do** separar seções por superfície (`paper`, `paper-2`, `ink`) e espaço.
- **Do** usar `Typography` com `type` + `level` e `tone` semântico.
- **Do** manter todo CTA de WhatsApp como `<a href="https://wa.me/...">` real,
  com `target="_blank"` e `rel="noopener"`; o tracking é `@click` sem
  `preventDefault`.
- **Do** gatear todo movimento por `prefers-reduced-motion`.
- **Do** validar contraste ao introduzir qualquer par novo (AA como piso, AAA no
  texto principal).

### Don't:

- **Don't** introduzir sombra, gradiente, textura, blur ou clip-path.
- **Don't** arredondar cards ou botões "para suavizar": a forma é reta.
- **Don't** usar a paleta antiga (creme, mostarda e terracota): o marrom
  `root` (#30251F) do rodapé é a única exceção intencional do Arco F3.
- **Don't** trocar as famílias de papel: Fraunces não vai para body, Figtree não
  vai para display.
- **Don't** usar pesos 600/700 — não são carregados e quebram a hierarquia.
- **Don't** centralizar headings ou parágrafos acima de meia largura; o único
  centro é o símbolo da marca.
- **Don't** esconder CNPJ, razão social ou contato para "parecer maior".
- **Don't** inventar métricas, depoimentos, clientes ou fotos de banco de imagem.
