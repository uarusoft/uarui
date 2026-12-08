"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import {
  ChevronDown,
  ChevronUp,
  Minus,
  MoveHorizontal,
  Plus,
} from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

export type NumberInputSize = "default" | "sm";
export type NumberInputStepperLayout = "split" | "stacked" | "none";
export type NumberInputStatus = "default" | "error" | "warning" | "success";

interface NumberInputSizeContextValue {
  size: NumberInputSize;
  stepperLayout?: NumberInputStepperLayout;
  status: NumberInputStatus;
}

const NumberInputSizeContext =
  React.createContext<NumberInputSizeContextValue>({
    size: "default",
    status: "default",
  });

function resolveClassName<State>(
  base: string,
  className?: string | ((state: State) => string | undefined),
): string | ((state: State) => string) {
  if (typeof className === "function") {
    return (state: State) => cn(base, className(state));
  }
  return cn(base, className);
}

export interface NumberInputRootProps extends NumberFieldPrimitive.Root.Props {
  size?: NumberInputSize;
  stepperLayout?: NumberInputStepperLayout;
  status?: NumberInputStatus;
}

function NumberInputRoot({
  size = "default",
  stepperLayout,
  status = "default",
  allowWheelScrub = false,
  className,
  ...props
}: NumberInputRootProps) {
  const contextValue = React.useMemo<NumberInputSizeContextValue>(
    () => ({ size, stepperLayout, status }),
    [size, stepperLayout, status],
  );

  return (
    <NumberInputSizeContext value={contextValue}>
      <NumberFieldPrimitive.Root
        data-slot="number-input"
        data-size={size}
        data-status={status !== "default" ? status : undefined}
        allowWheelScrub={allowWheelScrub}
        className={resolveClassName("flex flex-col gap-1.5", className)}
        {...props}
      />
    </NumberInputSizeContext>
  );
}

function NumberInputScrubArea({
  className,
  ...props
}: NumberFieldPrimitive.ScrubArea.Props) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-input-scrub-area"
      className={resolveClassName(
        "inline-flex items-center gap-1.5 cursor-ew-resize select-none",
        className,
      )}
      {...props}
    />
  );
}

function NumberInputScrubAreaCursor({
  className,
  children,
  ...props
}: NumberFieldPrimitive.ScrubAreaCursor.Props) {
  return (
    <NumberFieldPrimitive.ScrubAreaCursor
      data-slot="number-input-scrub-area-cursor"
      className={resolveClassName("z-50 pointer-events-none", className)}
      {...props}
    >
      {children ?? (
        <MoveHorizontal
          className="size-4 text-foreground drop-shadow-xs"
          aria-hidden="true"
        />
      )}
    </NumberFieldPrimitive.ScrubAreaCursor>
  );
}

function NumberInputGroup({
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberFieldPrimitive.Group.Props) {
  const { size, status } = React.use(NumberInputSizeContext);
  const resolvedAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <NumberFieldPrimitive.Group
      data-slot="number-input-group"
      data-size={size}
      data-status={status !== "default" ? status : undefined}
      aria-invalid={resolvedAriaInvalid}
      className={resolveClassName(
        cn(
          "inline-flex w-full min-w-0 items-stretch overflow-hidden rounded-sm border border-input bg-background text-foreground transition-[border-color,box-shadow] duration-[180ms] ease-uaru hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:border-destructive data-invalid:ring-2 data-invalid:ring-destructive/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-2 has-[[aria-invalid=true]]:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:hover:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20",
          size === "sm" ? "h-9" : "h-[44px]",
        ),
        className,
      )}
      {...props}
    />
  );
}

function NumberInputField({
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberFieldPrimitive.Input.Props) {
  const { status } = React.use(NumberInputSizeContext);
  const resolvedAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <NumberFieldPrimitive.Input
      data-slot="number-input-field"
      aria-invalid={resolvedAriaInvalid}
      className={resolveClassName(
        "min-w-0 flex-1 bg-transparent px-3 font-mono text-[14px] tabular-nums text-foreground outline-none placeholder:text-muted-foreground/70 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

const stepperButtonClasses =
  "inline-flex shrink-0 items-center justify-center border-border bg-transparent text-muted-foreground transition-[background-color,color,transform] duration-[150ms] ease-[var(--ease-out)] hover:bg-surface hover:text-foreground active:scale-[0.95] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40 data-disabled:pointer-events-none data-disabled:opacity-40 cursor-pointer";

function NumberInputDecrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Decrement.Props) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-input-decrement"
      className={resolveClassName(stepperButtonClasses, className)}
      {...props}
    >
      {children ?? <Minus className="size-3.5" aria-hidden="true" />}
    </NumberFieldPrimitive.Decrement>
  );
}

function NumberInputIncrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Increment.Props) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-input-increment"
      className={resolveClassName(stepperButtonClasses, className)}
      {...props}
    >
      {children ?? <Plus className="size-3.5" aria-hidden="true" />}
    </NumberFieldPrimitive.Increment>
  );
}

export interface NumberInputProps
  extends Omit<NumberFieldPrimitive.Root.Props, "children"> {
  size?: NumberInputSize;
  stepperLayout?: NumberInputStepperLayout;
  status?: NumberInputStatus;
  placeholder?: string;
  inputClassName?: string;
  decrementLabel?: string;
  incrementLabel?: string;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
}

function NumberInput({
  size = "default",
  stepperLayout = "split",
  status = "default",
  placeholder,
  inputClassName,
  decrementLabel,
  incrementLabel,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberInputProps) {
  const splitButtonWidth = size === "sm" ? "w-8" : "w-10";
  const stackedColumnWidth = size === "sm" ? "w-7" : "w-8";
  const resolvedAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <NumberInputRoot
      size={size}
      stepperLayout={stepperLayout}
      status={status}
      {...props}
    >
      <NumberInputGroup aria-invalid={resolvedAriaInvalid}>
        {stepperLayout === "split" && (
          <NumberInputDecrement
            className={cn("border-r", splitButtonWidth)}
            {...(decrementLabel !== undefined
              ? { "aria-label": decrementLabel }
              : undefined)}
          />
        )}

        <NumberInputField
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-invalid={resolvedAriaInvalid}
          className={cn(
            stepperLayout === "split" && "text-center",
            inputClassName,
          )}
        />

        {stepperLayout === "split" && (
          <NumberInputIncrement
            className={cn("border-l", splitButtonWidth)}
            {...(incrementLabel !== undefined
              ? { "aria-label": incrementLabel }
              : undefined)}
          />
        )}

        {stepperLayout === "stacked" && (
          <div
            className={cn(
              "flex shrink-0 flex-col border-l border-border divide-y divide-border",
              stackedColumnWidth,
            )}
          >
            <NumberInputIncrement
              className="flex-1 w-full"
              {...(incrementLabel !== undefined
                ? { "aria-label": incrementLabel }
                : undefined)}
            >
              <ChevronUp className="size-3" aria-hidden="true" />
            </NumberInputIncrement>
            <NumberInputDecrement
              className="flex-1 w-full"
              {...(decrementLabel !== undefined
                ? { "aria-label": decrementLabel }
                : undefined)}
            >
              <ChevronDown className="size-3" aria-hidden="true" />
            </NumberInputDecrement>
          </div>
        )}
      </NumberInputGroup>
    </NumberInputRoot>
  );
}

export {
  NumberInput,
  NumberInputDecrement,
  NumberInputField,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputRoot,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
};
