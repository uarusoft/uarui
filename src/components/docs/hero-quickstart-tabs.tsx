"use client";

import { Bot, FileJson } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const REGISTRY_SNIPPET = `{
  "registries": {
    "@uarui": "https://ui.uarusoft.com.br/r/{name}.json"
  }
}`;

const AGENT_PROMPTS: Record<Locale, string> = {
  en: `Read https://ui.uarusoft.com.br/llms.txt and https://ui.uarusoft.com.br/DESIGN.md to discover the UarUI registry and design system.
1. Add "@uarui": "https://ui.uarusoft.com.br/r/{name}.json" under "registries" in my components.json.
2. Install components using the shadcn CLI, e.g.: pnpm dlx shadcn@latest add @uarui/data-table
3. Follow UarUI's DESIGN.md tokens and @base-ui/react conventions (use the render prop instead of asChild).`,
  pt: `Leia https://ui.uarusoft.com.br/llms.txt e https://ui.uarusoft.com.br/DESIGN.md para conhecer o registry e o design system do UarUI.
1. Adicione "@uarui": "https://ui.uarusoft.com.br/r/{name}.json" dentro de "registries" no meu components.json.
2. Instale os componentes pelo CLI do shadcn, ex.: pnpm dlx shadcn@latest add @uarui/data-table
3. Siga os tokens do DESIGN.md e as convenções de @base-ui/react (prop render no lugar de asChild).`,
};

export function HeroQuickstartTabs({ locale }: { locale: Locale }) {
  const copyDict = DICTIONARIES[locale].docs.component;
  const [tab, setTab] = useState<"registry" | "agent">("registry");
  const [promptExpanded, setPromptExpanded] = useState(false);

  const agentPrompt = AGENT_PROMPTS[locale];
  const activeValue = tab === "registry" ? REGISTRY_SNIPPET : agentPrompt;
  const viewPromptLabel = locale === "pt" ? "Ver prompt" : "View prompt";
  const hidePromptLabel = locale === "pt" ? "Ocultar" : "Hide";
  const helperText =
    tab === "registry"
      ? locale === "pt"
        ? "Adicione o UarUI no seu components.json do shadcn."
        : "Add UarUI to your shadcn components.json."
      : locale === "pt"
        ? "Copie este prompt e peça para o seu agente de IA configurar o UarUI."
        : "Copy this prompt and ask your AI agent to set up UarUI for you.";

  return (
    <div className="flex flex-col gap-2.5">
      <div className="overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <div
          role="tablist"
          aria-label="Quickstart"
          className="flex items-center gap-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === "registry"}
            onClick={() => setTab("registry")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer",
              tab === "registry"
                ? "bg-white/14 text-white"
                : "text-[#9d9b94] hover:text-white",
            )}
          >
            <FileJson className="size-3.5" aria-hidden="true" />
            <span>components.json</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={tab === "agent"}
            onClick={() => setTab("agent")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-sans text-[12px] font-medium transition-colors cursor-pointer",
              tab === "agent"
                ? "bg-white/14 text-white"
                : "text-[#9d9b94] hover:text-white",
            )}
          >
            <Bot className="size-3.5" aria-hidden="true" />
            <span>
              {locale === "pt" ? "Prompt para IA" : "AI Agent Prompt"}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {tab === "agent" && promptExpanded && (
            <button
              type="button"
              onClick={() => setPromptExpanded(false)}
              className="rounded-[5px] border border-white/12 bg-white/5 px-2.5 py-1 text-[11.5px] font-medium text-[#d3d2ce] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {hidePromptLabel}
            </button>
          )}
          <CopyButton
            value={activeValue}
            copyLabel={copyDict.copy}
            copiedLabel={copyDict.copied}
          />
        </div>
      </div>

      {tab === "registry" ? (
        <pre className="no-scrollbar overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#eceef0]">
          <code>{REGISTRY_SNIPPET}</code>
        </pre>
      ) : (
        <div className="relative">
          <pre
            className={cn(
              "no-scrollbar overflow-x-auto whitespace-pre-wrap px-4 py-3.5 font-mono text-[12.5px] leading-[1.65] text-[#eceef0]",
              !promptExpanded && "max-h-[96px] overflow-y-hidden select-none",
            )}
          >
            <code>{agentPrompt}</code>
          </pre>

          {!promptExpanded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#1a1b1f] via-[#1a1b1f]/80 to-[#1a1b1f]/35">
              <button
                type="button"
                onClick={() => setPromptExpanded(true)}
                className="rounded-full border border-white/15 bg-[#26251e] px-4 py-1.5 text-[12.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#313029] cursor-pointer"
              >
                {viewPromptLabel}
              </button>
            </div>
          )}
        </div>
      )}
      </div>

      <p className="text-center text-[13px] text-muted-foreground">
        {helperText}
      </p>
    </div>
  );
}
