"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-btn border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-[background-color,color,border-color,text-decoration-color,transform] duration-[180ms] ease-uaru outline-none select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-[color-mix(in_oklab,var(--p-action)_86%,var(--p-ink))]",
        outline:
          "border-border-strong bg-transparent text-foreground hover:bg-[color-mix(in_oklab,var(--p-bg)_94%,var(--p-ink))] hover:border-[color-mix(in_oklab,var(--p-ink)_35%,transparent)]",
        secondary:
          "border-border-strong bg-background text-foreground hover:bg-[color-mix(in_oklab,var(--p-bg)_94%,var(--p-ink))] hover:border-[color-mix(in_oklab,var(--p-ink)_35%,transparent)]",
        ghost: "bg-transparent text-foreground hover:bg-accent",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "rounded-none bg-transparent px-2 text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-current",
      },
      size: {
        default: "h-[44px] px-6 text-[15px] leading-none",
        xs: "h-7 px-2.5 text-[12.5px] leading-none",
        sm: "h-[36px] px-4 text-[14px] leading-none",
        lg: "h-[48px] px-6 text-[16px] leading-none",
        icon: "size-[44px] p-0",
        "icon-sm": "size-[36px] p-0",
        "icon-xs": "size-7 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function ButtonArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={cn(
        "size-3 -mr-0.5 shrink-0 transition-transform duration-[180ms] ease-uaru group-hover/button:translate-x-[3px]",
        className,
      )}
    >
      <path
        d="M1.5 6h8.5M6.5 2.5 10 6l-3.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, ButtonArrow, buttonVariants };
