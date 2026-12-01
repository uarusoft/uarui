"use client";

import { useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const MANAGERS = [
  { id: "pnpm", prefix: "pnpm dlx shadcn@latest add" },
  { id: "npm", prefix: "npx shadcn@latest add" },
  { id: "yarn", prefix: "yarn dlx shadcn@latest add" },
  { id: "bun", prefix: "bunx --bun shadcn@latest add" },
] as const;

type ManagerId = (typeof MANAGERS)[number]["id"];

export function CliInstallTabs({
  item,
  locale,
}: {
  item: string;
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale].docs.component;
  const [manager, setManager] = useState<ManagerId>("pnpm");

  const activeManager =
    MANAGERS.find((m) => m.id === manager) ?? MANAGERS[0];
  const command = `${activeManager.prefix} @uarui/${item}`;

  return (
    <div className="overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <div className="flex items-center gap-1">
          {MANAGERS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setManager(m.id)}
              className={cn(
                "rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer",
                manager === m.id
                  ? "bg-white/14 text-white"
                  : "text-[#9d9b94] hover:text-white",
              )}
            >
              {m.id}
            </button>
          ))}
        </div>

        <CopyButton
          value={command}
          copyLabel={dict.copy}
          copiedLabel={dict.copied}
        />
      </div>

      <pre className="overflow-x-auto no-scrollbar px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#eceef0]">
        <code>{command}</code>
      </pre>
    </div>
  );
}
