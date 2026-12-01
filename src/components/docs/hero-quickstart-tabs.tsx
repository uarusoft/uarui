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
  en: `Read https://ui.uarusoft.com.br/llms.txt to discover the UarUI registry.
1. Add "@uarui": "https://ui.uarusoft.com.br/r/{name}.json" under "registries" in my components.json.
2. Install components using the shadcn CLI, e.g.: pnpm dlx shadcn@latest add @uarui/data-table
3. Remember UarUI primitives are built on @base-ui/react (use the render prop instead of asChild).`,
  pt: `Leia https://ui.uarusoft.com.br/llms.txt para conhecer o registry do UarUI.
1. Adicione "@uarui": "https://ui.uarusoft.com.br/r/{name}.json" dentro de "registries" no meu components.json.
2. Instale os componentes pelo CLI do shadcn, ex.: pnpm dlx shadcn@latest add @uarui/data-table
3. Lembre-se que os primitivos do UarUI usam @base-ui/react (prop render no lugar de asChild).`,
};

export function HeroQuickstartTabs({ locale }: { locale: Locale }) {
  const copyDict = DICTIONARIES[locale].docs.component;
  const [tab, setTab] = useState<"registry" | "agent">("registry");

  const agentPrompt = AGENT_PROMPTS[locale];
  const activeValue = tab === "registry" ? REGISTRY_SNIPPET : agentPrompt;

  return (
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

        <CopyButton
          value={activeValue}
          copyLabel={copyDict.copy}
          copiedLabel={copyDict.copied}
        />
      </div>

      {tab === "registry" ? (
        <pre className="no-scrollbar overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#eceef0]">
          <code>{REGISTRY_SNIPPET}</code>
        </pre>
      ) : (
        <pre className="no-scrollbar overflow-x-auto whitespace-pre-wrap px-4 py-3.5 font-mono text-[12.5px] leading-[1.65] text-[#eceef0]">
          <code>{agentPrompt}</code>
        </pre>
      )}
    </div>
  );
}
