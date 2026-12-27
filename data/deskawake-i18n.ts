/**
 * Dicionário bilíngue do DeskAwake.
 *
 * `pt-BR` e `en` têm paridade estrita de chaves: todo texto visível, rótulo
 * acessível, item real do popover `≡`, alt, legenda e metadado SEO existe nos
 * dois idiomas.
 */

import { deskawakeConfig } from "./deskawake.ts";
import type { DeskAwakeLocale } from "./deskawake.ts";

const version = deskawakeConfig.release.version;
const tag = `v${version}`;

export interface DeskAwakeMessages {
  seo: {
    title: string;
    description: string;
    schemaDescription: string;
    ogImageAlt: string;
  };
  hero: {
    metaLine: string;
    langSwitchLabel: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    idleNote: string;
  };
  stage: {
    tabs: {
      interactive: string;
      screenshots: Record<string, string>;
    };
    themeLabel: string;
    themes: { dark: string; light: string };
    pill: {
      appName: string;
      toggleLabel: string;
      menuLabel: string;
      /** Rótulo da ação quando o widget está desligado ("Ativar"). */
      stateOff: string;
      /** Rótulo da ação quando o widget está ligado ("Desativar"). */
      stateOn: string;
      /** Itens estáticos do popover; o toggle é renderizado a partir de stateOn/stateOff. */
      popoverItems: Array<{ id: string; label: string }>;
    };
    cliPrefix: string;
    cliStatusOff: string;
    cliStatusOn: string;
    screenshotFallbackTitle: string;
    screenshotFallbackAction: string;
  };
  install: {
    label: string;
    title: string;
    lead: string;
    cards: {
      deb: {
        number: string;
        title: string;
        description: string;
        cta: string;
        copyLabel: string;
      };
      installScript: {
        number: string;
        title: string;
        description: string;
        scriptLinkLabel: string;
        copyLabel: string;
      };
      checksums: {
        number: string;
        title: string;
        description: string;
        checksumLinkLabel: string;
        allReleasesLabel: string;
        copyLabel: string;
      };
      flathub: {
        title: string;
        description: string;
        badgeAlt: string;
      };
      kdeStore: {
        title: string;
        description: string;
        coexistenceNote: string;
        badgeAlt: string;
      };
    };
  };
  engineering: {
    label: string;
    title: string;
    lead: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
    githubCta: string;
    homeLink: string;
  };
  behavior: {
    label: string;
    title: string;
    lead: string;
    doesTitle: string;
    doesList: string[];
    doesNotTitle: string;
    doesNotList: string[];
  };
  clipboard: {
    copied: string;
    manual: string;
    unavailable: string;
  };
  screenshots: Record<
    string,
    {
      alt: string;
      caption: string;
    }
  >;
}

export const deskawakeMessages: Record<DeskAwakeLocale, DeskAwakeMessages> = {
  "pt-BR": {
    seo: {
      title: "DeskAwake — tela acesa no Linux sem janela | Maniva Software",
      description:
        "Utilitário Linux open-source que inibe apenas a ociosidade. Widget GTK3, Plasmoid Plasma 6 e CLI. Instale pelo .deb, pelo install.sh ou verifique o SHA256SUMS.",
      schemaDescription:
        "Utilitário Linux open-source, licença MIT, que mantém a tela acesa inibindo apenas a ociosidade, com widget GTK3, Plasmoid para KDE Plasma 6 e CLI.",
      ogImageAlt:
        "Card do DeskAwake: utilitário Linux open-source que mantém a tela acesa sem janela",
    },
    hero: {
      metaLine: `DeskAwake · Open source · MIT · ${tag}`,
      langSwitchLabel: "Mudar para inglês",
      title: "DeskAwake mantém sua tela acesa. Sem ocupar uma janela.",
      lead: "DeskAwake é um utilitário Linux open-source para Linux Mint MATE (X11) e KDE Plasma 6 (Wayland): um widget de bandeja, um daemon D-Bus e uma CLI. Ele inibe apenas a ociosidade — fechar a tampa e suspender manualmente continuam funcionando.",
      primaryCta: `Baixar .deb (${tag})`,
      secondaryCta: "Ver no GitHub",
      idleNote:
        "Inibe apenas a ociosidade. A tampa e a suspensão manual continuam como você configurou.",
    },
    stage: {
      tabs: {
        interactive: "Interativo",
        screenshots: {
          "plasma-on": "Plasma 6 · ligado",
          "plasma-off": "Plasma 6 · desligado",
        },
      },
      themeLabel: "Tema do widget",
      themes: { dark: "Escuro", light: "Claro" },
      pill: {
        appName: "DeskAwake",
        toggleLabel: "Ligar ou desligar o DeskAwake",
        menuLabel: "Abrir menu do DeskAwake",
        stateOff: "Ativar",
        stateOn: "Desativar",
        popoverItems: [
          { id: "open-instructions", label: "Abrir instruções" },
          { id: "start-with-system", label: "Iniciar com o sistema" },
          { id: "quit", label: "Sair" },
          { id: "configure", label: "Configurar o DeskAwake…" },
          { id: "remove", label: "Remover o DeskAwake" },
        ],
      },
      cliPrefix: "$ deskawake status",
      cliStatusOff: "off",
      cliStatusOn: "on (idle inhibited)",
      screenshotFallbackTitle: "Não foi possível carregar a captura.",
      screenshotFallbackAction: "Voltar para o demo interativo",
    },
    install: {
      label: "01 — Instalar",
      title: "Três caminhos, todos reais.",
      lead: "Comece pelo pacote .deb ou instale no seu perfil sem sudo. Verifique a integridade antes de executar qualquer coisa.",
      cards: {
        deb: {
          number: "01",
          title: ".deb (Recomendado)",
          description:
            "Para Debian, Ubuntu, Linux Mint e Kubuntu. Instala daemon, CLI, widget GTK e Plasmoid.",
          cta: `Baixar .deb (${tag})`,
          copyLabel: "Copiar comando de instalação",
        },
        installScript: {
          number: "02",
          title: "Instalação sem sudo",
          description:
            `Instala no perfil do usuário, sem gravar fora do HOME. Script legível na tag ${tag}.`,
          scriptLinkLabel: `Ver install.sh na tag ${tag}`,
          copyLabel: "Copiar comando do install.sh",
        },
        checksums: {
          number: "03",
          title: "Integridade & Releases",
          description:
            "Baixe o .deb e o SHA256SUMS no mesmo diretório e confira antes de instalar.",
          checksumLinkLabel: "Baixar SHA256SUMS",
          allReleasesLabel: "Ver todos os releases",
          copyLabel: "Copiar comando de verificação",
        },
        flathub: {
          title: "Flathub",
          description: "Instalação sandbox com atualizações pela loja.",
          badgeAlt: "Baixar no Flathub",
        },
        kdeStore: {
          title: "KDE Store",
          description: "Para atualizar o Plasmoid isoladamente.",
          coexistenceNote:
            "O .deb e o install.sh já instalam o Plasmoid. Use a KDE Store apenas se você usa o daemon via Flatpak ou quer atualizar o Plasmoid separado.",
          badgeAlt: "Obter na KDE Store",
        },
      },
    },
    engineering: {
      label: "02 — Engenharia",
      title: "Um utilitário pequeno, sem atalhos.",
      lead: "Daemon, widget e CLI compartilham um contrato D-Bus. A inibição sobe em cadeia e para quando não há mais suporte.",
      pillars: [
        {
          title: "Daemon + contrato D-Bus",
          body: "Um serviço único, br.com.manivasoftware.DeskAwake, coordena widget GTK3, Plasmoid Plasma 6 e CLI. O estado vive em um lugar só.",
        },
        {
          title: "Cadeia de inibição",
          body: "Nativa (fdo → mate → gsm, com backstop systemd-inhibit --what=idle) e Flatpak (Portal org.freedesktop.portal.Inhibit, flag 8, e login1).",
        },
        {
          title: "Qualidade & empacotamento",
          body: "Máquina de estados off/on/error, testes unitários e de integração em D-Bus isolado, .deb sem maintainer scripts, licença MIT e i18n PT-BR/EN.",
        },
      ],
      githubCta: "Ver no GitHub",
      homeLink: "Voltar para a Maniva Software",
    },
    behavior: {
      label: "03 — Comportamento",
      title: "O que ele faz — e o que ele não faz.",
      lead: "A regra é curta: inibe a ociosidade. Nada de sequestrar o gerenciamento de energia da sua sessão.",
      doesTitle: "O que ele faz",
      doesList: [
        "Inibe apenas a ociosidade enquanto está ligado.",
        "Começa sempre desligado; o autostart é opt-in.",
        "Expõe estado e controle por D-Bus e pela CLI deskawake.",
        "Roda 100% local, sob licença MIT.",
      ],
      doesNotTitle: "O que ele não faz",
      doesNotList: [
        "Não impede fechar a tampa.",
        "Não bloqueia systemctl suspend nem a suspensão manual.",
        "Não instala serviço de sistema nem auto-update.",
        "Não envia telemetria.",
      ],
    },
    clipboard: {
      copied: "Comando copiado.",
      manual: "Selecionamos o comando para você copiar manualmente.",
      unavailable: "Não foi possível copiar. Selecione o comando manualmente.",
    },
    screenshots: {
      "plasma-on": {
        alt: "Pílula do DeskAwake no KDE Plasma 6 com a tela ativa e o switch ligado.",
        caption: "Plasmoid no Plasma 6 — ligado.",
      },
      "plasma-off": {
        alt: "Pílula do DeskAwake no KDE Plasma 6 com o switch desligado.",
        caption: "Plasmoid no Plasma 6 — desligado.",
      },
    },
  },
  en: {
    seo: {
      title: "DeskAwake — keep screen awake on Linux | Maniva Software",
      description:
        "Open-source Linux utility that inhibits idle only. GTK3 widget, Plasma 6 Plasmoid and CLI. Install from .deb, install.sh or verify SHA256SUMS.",
      schemaDescription:
        "Open-source Linux utility, MIT licensed, that keeps the screen awake by inhibiting idle only, with a GTK3 widget, KDE Plasma 6 Plasmoid and CLI.",
      ogImageAlt:
        "DeskAwake card: open-source Linux utility that keeps the screen awake without a window",
    },
    hero: {
      metaLine: `DeskAwake · Open source · MIT · ${tag}`,
      langSwitchLabel: "Switch to Portuguese",
      title: "DeskAwake keeps your screen awake. Without taking a window.",
      lead: "DeskAwake is an open-source Linux utility for Linux Mint MATE (X11) and KDE Plasma 6 (Wayland): a tray widget, a D-Bus daemon and a CLI. It inhibits idle only — closing the lid and manual suspend keep working.",
      primaryCta: `Download .deb (${tag})`,
      secondaryCta: "View on GitHub",
      idleNote:
        "Inhibits idle only. Lid close and manual suspend stay exactly as you configured them.",
    },
    stage: {
      tabs: {
        interactive: "Interactive",
        screenshots: {
          "plasma-on": "Plasma 6 · on",
          "plasma-off": "Plasma 6 · off",
        },
      },
      themeLabel: "Widget theme",
      themes: { dark: "Dark", light: "Light" },
      pill: {
        appName: "DeskAwake",
        toggleLabel: "Toggle DeskAwake",
        menuLabel: "Open DeskAwake menu",
        stateOff: "Turn on",
        stateOn: "Turn off",
        popoverItems: [
          { id: "open-instructions", label: "Open instructions" },
          { id: "start-with-system", label: "Start with the system" },
          { id: "quit", label: "Quit" },
          { id: "configure", label: "Configure DeskAwake…" },
          { id: "remove", label: "Remove DeskAwake" },
        ],
      },
      cliPrefix: "$ deskawake status",
      cliStatusOff: "off",
      cliStatusOn: "on (idle inhibited)",
      screenshotFallbackTitle: "Could not load the screenshot.",
      screenshotFallbackAction: "Back to the interactive demo",
    },
    install: {
      label: "01 — Install",
      title: "Three real paths. No placeholders.",
      lead: "Start with the .deb or install into your profile without sudo. Verify integrity before running anything.",
      cards: {
        deb: {
          number: "01",
          title: ".deb (Recommended)",
          description:
            "For Debian, Ubuntu, Linux Mint and Kubuntu. Installs the daemon, CLI, GTK widget and Plasmoid.",
          cta: `Download .deb (${tag})`,
          copyLabel: "Copy install command",
        },
        installScript: {
          number: "02",
          title: "Install without sudo",
          description:
            `Installs into your user profile, writing only under HOME. Readable script on tag ${tag}.`,
          scriptLinkLabel: `View install.sh on tag ${tag}`,
          copyLabel: "Copy install.sh command",
        },
        checksums: {
          number: "03",
          title: "Integrity & releases",
          description:
            "Download the .deb and SHA256SUMS into the same directory, then verify before installing.",
          checksumLinkLabel: "Download SHA256SUMS",
          allReleasesLabel: "View all releases",
          copyLabel: "Copy verification command",
        },
        flathub: {
          title: "Flathub",
          description: "Sandboxed install with store updates.",
          badgeAlt: "Download on Flathub",
        },
        kdeStore: {
          title: "KDE Store",
          description: "Update the Plasmoid on its own.",
          coexistenceNote:
            "The .deb and install.sh already install the Plasmoid. Use the KDE Store only if you run the daemon via Flatpak or want to update the Plasmoid separately.",
          badgeAlt: "Get it on KDE Store",
        },
      },
    },
    engineering: {
      label: "02 — Engineering",
      title: "A small utility, no shortcuts.",
      lead: "Daemon, widget and CLI share one D-Bus contract. Inhibition climbs a fallback chain and stops when nothing supports it.",
      pillars: [
        {
          title: "Daemon + D-Bus contract",
          body: "A single service, br.com.manivasoftware.DeskAwake, coordinates the GTK3 widget, the Plasma 6 Plasmoid and the CLI. State lives in one place.",
        },
        {
          title: "Inhibition chain",
          body: "Native (fdo → mate → gsm, with a systemd-inhibit --what=idle backstop) and Flatpak (org.freedesktop.portal.Inhibit portal, flag 8, and login1).",
        },
        {
          title: "Quality & packaging",
          body: "off/on/error state machine, unit and integration tests in an isolated D-Bus, .deb without maintainer scripts, MIT license and PT-BR/EN i18n.",
        },
      ],
      githubCta: "View on GitHub",
      homeLink: "Back to Maniva Software",
    },
    behavior: {
      label: "03 — Behavior",
      title: "What it does — and what it doesn't.",
      lead: "The rule is short: inhibit idle. It never hijacks your session's power management.",
      doesTitle: "What it does",
      doesList: [
        "Inhibits idle only while it is on.",
        "Always starts off; autostart is opt-in.",
        "Exposes state and control over D-Bus and the deskawake CLI.",
        "Runs 100% locally, under the MIT license.",
      ],
      doesNotTitle: "What it doesn't do",
      doesNotList: [
        "Does not stop you from closing the lid.",
        "Does not block systemctl suspend or manual suspend.",
        "Does not install a system service or auto-update.",
        "Does not send telemetry.",
      ],
    },
    clipboard: {
      copied: "Command copied.",
      manual: "We selected the command for you to copy manually.",
      unavailable: "Could not copy. Select the command manually.",
    },
    screenshots: {
      "plasma-on": {
        alt: "DeskAwake pill on KDE Plasma 6 with the screen active and the switch on.",
        caption: "Plasmoid on Plasma 6 — on.",
      },
      "plasma-off": {
        alt: "DeskAwake pill on KDE Plasma 6 with the switch off.",
        caption: "Plasmoid on Plasma 6 — off.",
      },
    },
  },
};
