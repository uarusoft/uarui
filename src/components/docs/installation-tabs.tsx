"use client";

import { useState } from "react";
import { CliInstallTabs } from "@/components/docs/cli-install-tabs";
import { CodeBlock } from "@/components/docs/code-block";
import { CopyButton } from "@/components/docs/copy-button";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";
import type { SourceFileEntry } from "@/lib/registry-source";
import { cn } from "@/lib/utils";

const PM_INSTALL = [
  { id: "pnpm", prefix: "pnpm add" },
  { id: "npm", prefix: "npm install" },
  { id: "yarn", prefix: "yarn add" },
  { id: "bun", prefix: "bun add" },
] as const;

type PmId = (typeof PM_INSTALL)[number]["id"];

export function InstallationTabs({
  slug,
  dependencies,
  files,
  locale,
}: {
  slug: string;
  dependencies: string[];
  files: SourceFileEntry[];
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale].docs.component;
  const [tab, setTab] = useState<"command" | "manual">("command");
  const [pm, setPm] = useState<PmId>("pnpm");
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const activePm = PM_INSTALL.find((m) => m.id === pm) ?? PM_INSTALL[0];
  const depCommand =
    dependencies.length > 0
      ? `${activePm.prefix} ${dependencies.join(" ")}`
      : null;

  const copyStep = depCommand ? 2 : 1;
  const importStep = depCommand ? 3 : 2;
  const activeFile = files[activeFileIndex] ?? files[0];

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label={dict.installation}
        className="flex items-center gap-5 border-b border-border"
      >
        <button
          role="tab"
          type="button"
          aria-selected={tab === "command"}
          onClick={() => setTab("command")}
          className={cn(
            "-mb-px border-b-2 pb-2.5 text-[14px] font-medium transition-colors cursor-pointer",
            tab === "command"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {dict.commandTab}
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={tab === "manual"}
          onClick={() => setTab("manual")}
          className={cn(
            "-mb-px border-b-2 pb-2.5 text-[14px] font-medium transition-colors cursor-pointer",
            tab === "manual"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {dict.manualTab}
        </button>
      </div>

      {tab === "command" ? (
        <CliInstallTabs item={slug} locale={locale} />
      ) : (
        <div className="relative ml-3 flex flex-col gap-7 border-l border-border pl-7 pt-1 pb-2">
          {depCommand && (
            <div className="relative flex flex-col gap-3">
              <span className="absolute -left-[41px] top-0 flex size-7 items-center justify-center rounded-full border border-border bg-surface font-mono text-[12px] font-medium text-foreground">
                1
              </span>
              <h3 className="pt-0.5 text-[15px] font-medium text-foreground">
                {dict.manualStepDeps}
              </h3>
              <div className="overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
                  <div className="flex items-center gap-1">
                    {PM_INSTALL.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPm(m.id)}
                        className={cn(
                          "rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer",
                          pm === m.id
                            ? "bg-white/14 text-white"
                            : "text-[#9d9b94] hover:text-white",
                        )}
                      >
                        {m.id}
                      </button>
                    ))}
                  </div>
                  <CopyButton
                    value={depCommand}
                    copyLabel={dict.copy}
                    copiedLabel={dict.copied}
                  />
                </div>
                <pre className="overflow-x-auto no-scrollbar px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#eceef0]">
                  <code>{depCommand}</code>
                </pre>
              </div>
            </div>
          )}

          <div className="relative flex flex-col gap-3">
            <span className="absolute -left-[41px] top-0 flex size-7 items-center justify-center rounded-full border border-border bg-surface font-mono text-[12px] font-medium text-foreground">
              {copyStep}
            </span>
            <h3 className="pt-0.5 text-[15px] font-medium text-foreground">
              {dict.manualStepCopy}
            </h3>

            {files.length > 1 && (
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
                {files.map((file, idx) => {
                  const shortName = file.path.split("/").pop() ?? file.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setActiveFileIndex(idx)}
                      className={cn(
                        "shrink-0 rounded-sm border px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer",
                        idx === activeFileIndex
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground",
                      )}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>
            )}

            {activeFile && (
              <CodeBlock
                key={activeFile.path}
                code={activeFile.code}
                filename={activeFile.path}
                copyLabel={dict.copy}
                copiedLabel={dict.copied}
                expandLabel={dict.expand}
                collapseLabel={dict.collapse}
                collapsible
              />
            )}
          </div>

          <div className="relative flex flex-col gap-1">
            <span className="absolute -left-[41px] top-0 flex size-7 items-center justify-center rounded-full border border-border bg-surface font-mono text-[12px] font-medium text-foreground">
              {importStep}
            </span>
            <h3 className="pt-0.5 text-[15px] font-medium text-foreground">
              {dict.manualStepImports}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
