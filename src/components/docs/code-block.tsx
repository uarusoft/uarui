"use client";

import { useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";

export function CodeBlock({
  code,
  filename,
  copyLabel,
  copiedLabel,
  expandLabel = "Expand",
  collapseLabel = "Collapse",
  collapsible = false,
  collapsedHeight = "max-h-[260px]",
  showLineNumbers = true,
  className,
}: {
  code: string;
  filename?: string;
  copyLabel: string;
  copiedLabel: string;
  expandLabel?: string;
  collapseLabel?: string;
  collapsible?: boolean;
  collapsedHeight?: string;
  showLineNumbers?: boolean;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(!collapsible);
  const lines = code.trimEnd().split("\n");

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md border border-border bg-[#1a1b1f] text-[#eceef0]",
        className,
      )}
    >
      {filename ? (
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2 font-mono text-[12px] text-[#9d9b94]">
          <span className="truncate">{filename}</span>
          <div className="flex items-center gap-2">
            {collapsible && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="rounded-[5px] border border-white/12 bg-white/5 px-2.5 py-1 font-sans text-[11.5px] font-medium text-[#d3d2ce] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {expanded ? collapseLabel : expandLabel}
              </button>
            )}
            <CopyButton
              value={code}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
            />
          </div>
        </div>
      ) : (
        <div className="absolute top-2.5 right-2.5 z-10">
          <CopyButton
            value={code}
            copyLabel={copyLabel}
            copiedLabel={copiedLabel}
          />
        </div>
      )}

      <div
        className={cn(
          "relative overflow-x-auto no-scrollbar",
          collapsible && !expanded && cn(collapsedHeight, "overflow-y-hidden"),
        )}
      >
        <pre className="p-4 pr-20 font-mono text-[12.5px] leading-[1.65] text-[#eceef0]">
          <code>
            {showLineNumbers
              ? lines.map((line, i) => (
                  <span key={i} className="block">
                    <span
                      aria-hidden="true"
                      className="mr-5 inline-block w-5 select-none text-right text-[#6d6b66]"
                    >
                      {i + 1}
                    </span>
                    <span>{line || " "}</span>
                  </span>
                ))
              : code}
          </code>
        </pre>

        {collapsible && !expanded && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-[#1a1b1f] via-[#1a1b1f]/85 to-transparent pt-16 pb-4">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="rounded-full border border-white/15 bg-[#26251e] px-4 py-1.5 font-sans text-[12.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#313029] cursor-pointer"
            >
              {expandLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
