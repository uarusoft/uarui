"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckboxStatus = "default" | "error" | "warning" | "success";

function Checkbox({
  className,
  status = "default",
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxPrimitive.Root.Props & { status?: CheckboxStatus }) {
  const effectiveStatus = status !== "default" ? status : undefined;
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-status={effectiveStatus}
      aria-invalid={effectiveAriaInvalid}
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-background outline-none cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-[var(--ease-out)] active:scale-[0.94] motion-reduce:transition-colors motion-reduce:active:scale-100 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive data-[status=error]:border-destructive data-[status=error]:focus-visible:border-destructive data-[status=error]:focus-visible:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:focus-visible:border-amber-600 data-[status=warning]:focus-visible:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:focus-visible:border-emerald-700 data-[status=success]:focus-visible:ring-emerald-600/20 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        keepMounted
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current scale-[0.9] opacity-0 transition-[transform,opacity] duration-[150ms] ease-[var(--ease-out)] data-checked:scale-100 data-checked:opacity-100 motion-reduce:scale-100 motion-reduce:transition-opacity [&>svg]:size-3"
      >
        <CheckIcon strokeWidth={2.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
