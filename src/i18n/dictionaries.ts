export type Locale = "en" | "pt";

export function localePrefix(locale: Locale): string {
  return locale === "pt" ? "/pt" : "";
}

export function withLocale(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "pt") {
    return normalized === "/" ? "/pt/" : `/pt${normalized}`;
  }
  return normalized;
}

export const DICTIONARIES = {
  en: {
    nav: {
      docs: "Docs",
      dataTable: "Data Table",
      components: "Components",
      theming: "Theming",
      github: "GitHub",
      switchLabel: "PT",
      switchTitle: "Switch to Portuguese (Brazil)",
    },
    home: {
      badgeLead: "UarUI",
      badgeSub: "Thoughtfully crafted React components",
      title: "Thoughtfully designed components for real software.",
      lead: "An open-source component library crafted by Uarusoft with React, Tailwind CSS v4, and Base UI — ready to install directly into your codebase via the shadcn CLI.",
      primaryCta: "Browse Components",
      secondaryCta: "Get Started",
      installEyebrow: "Zero-config GitHub Registry",
      installTitle: "Copy, paste, or install via CLI.",
      installLead:
        "No runtime package lock-in. Every component is distributed directly from GitHub as clean TypeScript + Tailwind v4 source.",
      showcaseEyebrow: "Base Primitives",
      showcaseTitle: "Designed with restraint and crisp contrast.",
      showcaseLead:
        "Crisp warm white paper (#fafaf8), high-contrast ink (#26251e), cobalt actions (#2456d6), and sky surfaces (#c6d3df).",
      showcaseCards: {
        buttonsTitle: "Button & Badge",
        buttonsDesc: "44px tactile controls with smooth arrow micro-motion.",
        formTitle: "Recessed Form Controls",
        formDesc: "Calm paper inputs inside a soft surface container.",
        formLabel: "Work email",
        formPlaceholder: "team@company.com",
        formCta: "Continue",
        indexTitle: "Component Index",
        indexDesc: "Every item is installable individually via the shadcn CLI.",
      },
      featuredEyebrow: "Flagship Component",
      featuredTitle: "Data Table built for real operations.",
      featuredLead:
        "PowerSearch with typed tokens, multi-column sorting, pinning, resizing, column reordering & grouping, drag-and-drop rows, expandable trees, bulk actions, CSV/JSON export, and client/server query parity — all in one Base UI registry item.",
      featuredCta: "Explore Data Table Docs",
      featuredPills: [
        "PowerSearch",
        "Typed Filters",
        "Pin & Resize",
        "DnD Rows",
        "Tree Rows",
        "CSV / JSON Export",
        "Client & Server Mode",
      ],
      roadmapEyebrow: "What's Next",
      roadmapTitle: "Built to grow beyond primitives.",
      roadmapItems: [
        {
          tag: "LIVE NOW",
          title: "Flagship Data Table",
          description:
            "Full operational table with PowerSearch, typed filters, pinning, resizing, DnD rows, tree rows, bulk actions, and server parity.",
        },
        {
          tag: "LIVE NOW",
          title: "Theme & Base UI Primitives",
          description:
            "Tokens, Button, Badge, Card, Navigation Menu, Sheet, Collapsible, Input, Textarea, Label, Checkbox, Popover, Select, Dropdown Menu.",
        },
        {
          tag: "NEXT",
          title: "Scroll & Motion Blocks",
          description:
            "Generic Pinned Chapters (scroll-sticky storytelling), Code Diff, Terminal Run, and Flow Diagram.",
        },
      ],
    },
    docs: {
      sidebar: {
        gettingStarted: "Getting Started",
        featured: "Featured",
        featuredBadge: "NEW",
        introduction: "Introduction",
        theming: "Tokens & Theming",
        components: "Components",
        onThisPage: "On This Page",
        groups: {
          actionsDisplay: "Actions & Display",
          formsInputs: "Forms & Inputs",
          dateTime: "Date & Time",
          overlaysMenus: "Overlays & Menus",
          feedbackStatus: "Feedback & Status",
        },
      },
      intro: {
        eyebrow: "Getting Started",
        title: "Installation",
        lead: "UarUI is a public shadcn/ui registry. Add @uarui to your components.json once and install any component directly via the shadcn CLI.",
        registryTitle: "1. Add the @uarui registry",
        registryBody:
          "Add the @uarui entry to your components.json file:",
        installTitle: "2. Install components",
        installBody:
          "Run the shadcn CLI to add any UarUI component directly to your project:",
        themeTitle: "3. Install the UarUI theme tokens",
        themeBody:
          "Import the UarUI tokens file into your globals.css right after Tailwind CSS v4:",
      },
      theming: {
        eyebrow: "Design System",
        title: "Tokens & Theming",
        lead: "One coherent palette across marketing pages, internal tools, and operational dashboards. Zero visual clutter, crisp 1px hairlines, and high legibility.",
        paletteTitle: "Color Palette",
        typographyTitle: "Typography",
        sansDesc:
          "Weights 400, 500, 600, 700 — geometric clarity with warm proportions.",
        monoDesc:
          "Weights 400, 500 — kickers, timestamps, code, and status badges.",
        radiiTitle: "Radii & Motion",
      },
      component: {
        preview: "Preview",
        code: "Code",
        viewCode: "View Code",
        hideCode: "Hide Code",
        installation: "Installation",
        commandTab: "Command",
        manualTab: "Manual",
        manualStepDeps: "Install the following dependencies:",
        manualStepCopy: "Copy and paste the following code into your project.",
        manualStepImports:
          "Update the import paths to match your project setup.",
        expand: "Expand",
        collapse: "Collapse",
        usage: "Usage",
        apiReference: "API Reference",
        apiReferencePrefix: "See the ",
        apiReferenceLink: "Base UI",
        apiReferenceSuffix: " documentation for more information.",
        copy: "Copy",
        copied: "Copied",
        previous: "Previous",
        next: "Next",
      },
    },
    footer: {
      slogan: "Made with ❤️ in Brazil",
      openSource: "Open source under MIT License.",
      docs: "Documentation",
      components: "Components",
      github: "GitHub",
    },
  },
  pt: {
    nav: {
      docs: "Docs",
      dataTable: "Data Table",
      components: "Componentes",
      theming: "Tema & Tokens",
      github: "GitHub",
      switchLabel: "EN",
      switchTitle: "Mudar para Inglês",
    },
    home: {
      badgeLead: "UarUI",
      badgeSub: "Componentes bem pensados e desenhados",
      title: "Componentes bem pensados para software de verdade.",
      lead: "Uma biblioteca de componentes open source desenhada pela Uarusoft com React, Tailwind CSS v4 e Base UI — pronta para instalar direto no seu projeto pelo CLI do shadcn.",
      primaryCta: "Explorar Componentes",
      secondaryCta: "Começar Agora",
      installEyebrow: "GitHub Registry sem configuração",
      installTitle: "Copie, cole ou instale pelo CLI.",
      installLead:
        "Sem dependência opaca em runtime. Cada componente vai direto do GitHub para o seu projeto em TypeScript + Tailwind v4 limpo.",
      showcaseEyebrow: "Primitivos Base",
      showcaseTitle: "Desenhado com sobriedade e alto contraste.",
      showcaseLead:
        "Papel branco suave (#fafaf8), tinta de alto contraste (#26251e), ações cobalto (#2456d6) e superfícies azul-gelo (#c6d3df).",
      showcaseCards: {
        buttonsTitle: "Button & Badge",
        buttonsDesc: "Controles táteis de 44px com micro-movimento na seta.",
        formTitle: "Controles de Formulário",
        formDesc: "Inputs limpos em papel dentro de uma superfície suave.",
        formLabel: "E-mail corporativo",
        formPlaceholder: "time@empresa.com.br",
        formCta: "Continuar",
        indexTitle: "Índice de Componentes",
        indexDesc: "Cada item pode ser instalado individualmente pelo CLI do shadcn.",
      },
      featuredEyebrow: "Componente em Destaque",
      featuredTitle: "Data Table feita para operações reais.",
      featuredLead:
        "PowerSearch com tokens tipados, ordenação múltipla, fixação, redimensionamento, reordenação e agrupamento de colunas, drag-and-drop de linhas, árvore expansível, ações em lote, exportação CSV/JSON e modos client/server — tudo em um único item do registry Base UI.",
      featuredCta: "Ver Documentação da Data Table",
      featuredPills: [
        "PowerSearch",
        "Filtros Tipados",
        "Fixar & Redimensionar",
        "DnD de Linhas",
        "Árvore Expansível",
        "Exportar CSV / JSON",
        "Modo Client & Server",
      ],
      roadmapEyebrow: "Próximos Passos",
      roadmapTitle: "Pensado para ir além dos primitivos.",
      roadmapItems: [
        {
          tag: "DISPONÍVEL",
          title: "Data Table em Destaque",
          description:
            "Tabela operacional completa com PowerSearch, filtros tipados, fixação, redimensionamento, DnD de linhas, árvore, ações em lote e modo server.",
        },
        {
          tag: "DISPONÍVEL",
          title: "Tema & Primitivos Base UI",
          description:
            "Tokens, Button, Badge, Card, Navigation Menu, Sheet, Collapsible, Input, Textarea, Label, Checkbox, Popover, Select e Dropdown Menu.",
        },
        {
          tag: "EM BREVE",
          title: "Blocos de Scroll & Motion",
          description:
            "Pinned Chapters genérico (interação com scroll sticky), Code Diff, Terminal Run e Flow Diagram.",
        },
      ],
    },
    docs: {
      sidebar: {
        gettingStarted: "Primeiros Passos",
        featured: "Destaque",
        featuredBadge: "NOVO",
        introduction: "Introdução",
        theming: "Tokens & Tema",
        components: "Componentes",
        onThisPage: "Nesta Página",
        groups: {
          actionsDisplay: "Ações e Exibição",
          formsInputs: "Formulários e Entradas",
          dateTime: "Data e Hora",
          overlaysMenus: "Modais, Painéis e Menus",
          feedbackStatus: "Feedback e Status",
        },
      },
      intro: {
        eyebrow: "Primeiros Passos",
        title: "Instalação",
        lead: "O UarUI é um registry público do shadcn/ui. Adicione @uarui ao seu components.json uma única vez e instale qualquer componente direto pelo CLI do shadcn.",
        registryTitle: "1. Adicione o registry @uarui",
        registryBody:
          "Adicione a entrada @uarui no seu arquivo components.json:",
        installTitle: "2. Instale os componentes",
        installBody:
          "Rode o CLI do shadcn para adicionar qualquer componente do UarUI direto no seu projeto:",
        themeTitle: "3. Instale os tokens de tema do UarUI",
        themeBody:
          "Importe o arquivo de tokens do UarUI no seu globals.css logo após o Tailwind CSS v4:",
      },
      theming: {
        eyebrow: "Design System",
        title: "Tokens & Tema",
        lead: "Uma paleta coerente para sites institucionais, sistemas internos e painéis operacionais. Zero ruído visual, linhas de 1px precisas e alta legibilidade.",
        paletteTitle: "Paleta de Cores",
        typographyTitle: "Tipografia",
        sansDesc:
          "Pesos 400, 500, 600, 700 — clareza geométrica com proporções equilibradas.",
        monoDesc:
          "Pesos 400, 500 — kickers, timestamps, código e badges de status.",
        radiiTitle: "Raios & Motion",
      },
      component: {
        preview: "Preview",
        code: "Código",
        viewCode: "Ver Código",
        hideCode: "Ocultar Código",
        installation: "Instalação",
        commandTab: "Comando",
        manualTab: "Manual",
        manualStepDeps: "Instale as dependências abaixo:",
        manualStepCopy: "Copie e cole o código abaixo no seu projeto.",
        manualStepImports:
          "Atualize os caminhos de importação conforme a estrutura do seu projeto.",
        expand: "Expandir",
        collapse: "Recolher",
        usage: "Uso",
        apiReference: "Referência da API",
        apiReferencePrefix: "Consulte a documentação do ",
        apiReferenceLink: "Base UI",
        apiReferenceSuffix: " para ver todas as props e detalhes.",
        copy: "Copiar",
        copied: "Copiado",
        previous: "Anterior",
        next: "Próximo",
      },
    },
    footer: {
      slogan: "Desenvolvido com ❤️ em Manaus",
      openSource: "Open source sob licença MIT.",
      docs: "Documentação",
      components: "Componentes",
      github: "GitHub",
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARIES)[Locale];
