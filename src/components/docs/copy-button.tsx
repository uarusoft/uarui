"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  className,
}: {
  value: string;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-[6px] border border-white/12 bg-white/8 px-2.5 font-mono text-[11px] text-[#dfdedb] transition-colors hover:bg-white/14 cursor-pointer",
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="size-3 text-emerald-400" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="size-3" />
          <span>{copyLabel}</span>
        </>
      )}
    </button>
  );
}
