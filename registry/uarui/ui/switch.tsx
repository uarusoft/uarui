"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import * as React from "react";
import { cn } from "@/lib/utils";

export type SwitchSize = "default" | "sm";
export type SwitchStatus = "default" | "error" | "warning" | "success";

export type SwitchProps = Omit<
  SwitchPrimitive.Root.Props,
  "onCheckedChange"
> & {
  size?: SwitchSize;
  status?: SwitchStatus;
  /** Displays a compact spinner inside the thumb and blocks interaction while true. */
  loading?: boolean;
  /**
   * Called when the switch is toggled. When a Promise is returned, the switch
   * enters loading mode and only commits the next checked state (when uncontrolled)
   * after the Promise resolves; if it rejects, the previous state is preserved.
   */
  onCheckedChange?: (
    checked: boolean,
    eventDetails: SwitchPrimitive.Root.ChangeEventDetails,
  ) => void | Promise<unknown>;
};

function resolveClassName<State>(
  base: string,
  className?: string | ((state: State) => string | undefined),
): string | ((state: State) => string) {
  if (typeof className === "function") {
    return (state: State) => cn(base, className(state));
  }
  return cn(base, className);
}

function Switch({
  className,
  size = "default",
  status = "default",
  loading = false,
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  "aria-invalid": ariaInvalid,
  ...props
}: SwitchProps) {
  const isControlled = checked !== undefined;
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState(() =>
    Boolean(defaultChecked),
  );
  const [pendingLoading, setPendingLoading] = React.useState(false);
  const isMountedRef = React.useRef(true);

  React.useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const resolvedChecked = isControlled ? checked : uncontrolledChecked;
  const isLoading = Boolean(loading || pendingLoading);
  const effectiveStatus = status !== "default" ? status : undefined;
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  const handleCheckedChange = (
    nextChecked: boolean,
    eventDetails: SwitchPrimitive.Root.ChangeEventDetails,
  ) => {
    if (isLoading || disabled) return;

    const result = onCheckedChange?.(nextChecked, eventDetails);
    const isThenable =
      result !== null &&
      (typeof result === "object" || typeof result === "function") &&
      "then" in result &&
      typeof (result as PromiseLike<unknown>).then === "function";

    if (!isThenable) {
      if (!isControlled) {
        setUncontrolledChecked(nextChecked);
      }
      return;
    }

    setPendingLoading(true);
    Promise.resolve(result).then(
      () => {
        if (!isMountedRef.current) return;
        if (!isControlled) {
          setUncontrolledChecked(nextChecked);
        }
        setPendingLoading(false);
      },
      () => {
        if (!isMountedRef.current) return;
        setPendingLoading(false);
      },
    );
  };

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-status={effectiveStatus}
      data-loading={isLoading ? "" : undefined}
      aria-invalid={effectiveAriaInvalid}
      aria-busy={isLoading || undefined}
      checked={resolvedChecked}
      disabled={disabled || isLoading}
      onCheckedChange={handleCheckedChange}
      className={resolveClassName(
        cn(
          "group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent bg-border-strong p-[1px] transition-colors duration-[180ms] ease-uaru outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:bg-primary aria-invalid:ring-2 aria-invalid:ring-destructive/25 aria-invalid:data-checked:bg-destructive data-invalid:ring-2 data-invalid:ring-destructive/25 data-invalid:data-checked:bg-destructive data-[status=error]:ring-2 data-[status=error]:ring-destructive/25 data-[status=error]:data-checked:bg-destructive data-[status=warning]:ring-2 data-[status=warning]:ring-amber-500/25 data-[status=warning]:data-checked:bg-amber-500 data-[status=success]:data-checked:bg-emerald-600",
          isLoading
            ? "cursor-wait opacity-85"
            : "cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
          size === "sm" ? "h-5 w-9" : "h-6 w-11",
        ),
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none flex items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-none",
          !isLoading &&
            "group-active/switch:scale-[0.96] motion-reduce:group-active/switch:scale-100",
          size === "sm"
            ? "size-4 data-checked:translate-x-4"
            : "size-5 data-checked:translate-x-5",
        )}
      >
        {isLoading ? (
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={cn(
              "animate-spin text-primary motion-reduce:animate-pulse",
              size === "sm" ? "size-2.5" : "size-3",
            )}
          >
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="2.2"
            />
            <path
              d="M14 8a6 6 0 0 0-6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        ) : null}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
