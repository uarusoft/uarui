"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type InputGroupStatus = "default" | "error" | "warning" | "success";

function InputGroup({
  className,
  status = "default",
  ...props
}: React.ComponentProps<"div"> & { status?: InputGroupStatus }) {
  const effectiveStatus = status !== "default" ? status : undefined;

  return (
    <div
      data-slot="input-group"
      data-status={effectiveStatus}
      role="group"
      className={cn(
        "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-sm border border-input bg-background transition-colors outline-none has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/20 data-[status=error]:border-destructive data-[status=error]:has-[[data-slot=input-group-control]:focus-visible]:border-destructive data-[status=error]:has-[[data-slot=input-group-control]:focus-visible]:ring-2 data-[status=error]:has-[[data-slot=input-group-control]:focus-visible]:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:has-[[data-slot=input-group-control]:focus-visible]:border-amber-600 data-[status=warning]:has-[[data-slot=input-group-control]:focus-visible]:ring-2 data-[status=warning]:has-[[data-slot=input-group-control]:focus-visible]:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:has-[[data-slot=input-group-control]:focus-visible]:border-emerald-700 data-[status=success]:has-[[data-slot=input-group-control]:focus-visible]:ring-2 data-[status=success]:has-[[data-slot=input-group-control]:focus-visible]:ring-emerald-600/20",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-muted-foreground select-none [&>svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-2.5",
        "inline-end": "order-last pr-1.5",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      className={cn("shadow-none", className)}
      {...props}
    />
  );
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "h-full flex-1 rounded-none border-0 bg-transparent px-2.5 py-0 text-[13.5px] shadow-none ring-0 focus-visible:ring-0",
        className,
      )}
      {...props}
    />
  );
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput };
