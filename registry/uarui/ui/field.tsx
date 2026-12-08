"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { CheckCircle2, CircleAlert, TriangleAlert } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

/* ───────────────────────────────────────────────────────────────────────────
 * Types & Context
 * ─────────────────────────────────────────────────────────────────────────── */

export type FieldStatus = "default" | "error" | "warning" | "success";
export type FieldOrientation = "vertical" | "horizontal";

export interface FieldContextValue {
  status: FieldStatus;
  required: boolean;
  orientation: FieldOrientation;
}

const DEFAULT_FIELD_CONTEXT: FieldContextValue = {
  status: "default",
  required: false,
  orientation: "vertical",
};

export const FieldContext = React.createContext<FieldContextValue | null>(null);
const FieldSetContext = React.createContext(false);

export function useFieldContext(): FieldContextValue {
  const context = React.use(FieldContext);
  return context ?? DEFAULT_FIELD_CONTEXT;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Helpers
 * ─────────────────────────────────────────────────────────────────────────── */

function resolveClassName<TState>(
  baseClassName: string,
  className: string | ((state: TState) => string | undefined) | undefined,
) {
  if (typeof className === "function") {
    return (state: TState) => cn(baseClassName, className(state));
  }
  return cn(baseClassName, className);
}

function resolveStaticClassName<TState>(
  className: string | ((state: TState) => string | undefined) | undefined,
): string | undefined {
  return typeof className === "string" ? className : undefined;
}

function resolveStaticStyle<TState>(
  style:
    | React.CSSProperties
    | ((state: TState) => React.CSSProperties | undefined)
    | undefined,
): React.CSSProperties | undefined {
  return typeof style === "function" ? undefined : style;
}

function omitFallbackProps<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Omit<T, K> {
  const clone = { ...obj };
  for (const key of keys) {
    delete clone[key];
  }
  return clone;
}

const MESSAGE_TEXT_CLASSES: Record<FieldStatus, string> = {
  default: "text-muted-foreground",
  error: "text-destructive",
  warning: "text-amber-600",
  success: "text-emerald-700",
};

function renderStatusIcon(status: FieldStatus) {
  switch (status) {
    case "error":
      return (
        <CircleAlert
          aria-hidden="true"
          className="mt-[1.5px] size-3.5 shrink-0 text-destructive"
        />
      );
    case "warning":
      return (
        <TriangleAlert
          aria-hidden="true"
          className="mt-[1.5px] size-3.5 shrink-0 text-amber-600"
        />
      );
    case "success":
      return (
        <CheckCircle2
          aria-hidden="true"
          className="mt-[1.5px] size-3.5 shrink-0 text-emerald-700"
        />
      );
    default:
      return null;
  }
}

/* ───────────────────────────────────────────────────────────────────────────
 * Field Primitives
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FieldProps extends FieldPrimitive.Root.Props {
  status?: FieldStatus;
  required?: boolean;
  orientation?: FieldOrientation;
}

export function Field({
  status = "default",
  required = false,
  orientation = "vertical",
  invalid,
  className,
  children,
  ...props
}: FieldProps) {
  const contextValue = React.useMemo<FieldContextValue>(
    () => ({ status, required, orientation }),
    [orientation, required, status],
  );

  return (
    <FieldPrimitive.Root
      data-slot="field"
      data-status={status !== "default" ? status : undefined}
      data-orientation={orientation}
      invalid={invalid ?? (status === "error" ? true : undefined)}
      className={resolveClassName(
        orientation === "horizontal"
          ? "group/field flex w-full items-start justify-between gap-3"
          : "group/field flex w-full flex-col gap-1.5",
        className,
      )}
      {...props}
    >
      <FieldContext value={contextValue}>{children}</FieldContext>
    </FieldPrimitive.Root>
  );
}

export interface FieldLabelProps extends FieldPrimitive.Label.Props {
  required?: boolean;
}

export function FieldLabel({
  required,
  className,
  children,
  ...props
}: FieldLabelProps) {
  const fieldContext = React.use(FieldContext);
  const isRequired = required ?? fieldContext?.required ?? false;

  const labelContent = (
    <>
      {children}
      {isRequired ? (
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      ) : null}
    </>
  );

  if (fieldContext !== null) {
    return (
      <FieldPrimitive.Label
        data-slot="field-label"
        className={resolveClassName(
          "inline-flex items-center gap-1.5 text-[14px] leading-none font-medium text-foreground select-none group-data-disabled/field:cursor-not-allowed group-data-disabled/field:opacity-50",
          className,
        )}
        {...props}
      >
        {labelContent}
      </FieldPrimitive.Label>
    );
  }

  const { style, ...rest } = omitFallbackProps(props, [
    "render",
    "nativeLabel",
  ]);

  return (
    <label
      data-slot="field-label"
      className={cn(
        "inline-flex items-center gap-1.5 text-[14px] leading-none font-medium text-foreground select-none",
        resolveStaticClassName(className),
      )}
      style={resolveStaticStyle(style)}
      {...(rest as React.ComponentProps<"label">)}
    >
      {labelContent}
    </label>
  );
}

export type FieldDescriptionProps = FieldPrimitive.Description.Props;

export function FieldDescription({
  className,
  ...props
}: FieldDescriptionProps) {
  const hasFieldRoot = React.use(FieldContext) !== null;

  if (hasFieldRoot) {
    return (
      <FieldPrimitive.Description
        data-slot="field-description"
        className={resolveClassName(
          "text-[12.5px] leading-relaxed text-muted-foreground",
          className,
        )}
        {...props}
      />
    );
  }

  const { style, ...rest } = omitFallbackProps(props, ["render"]);

  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-[12.5px] leading-relaxed text-muted-foreground",
        resolveStaticClassName(className),
      )}
      style={resolveStaticStyle(style)}
      {...(rest as React.ComponentProps<"p">)}
    />
  );
}

export interface FieldMessageProps extends React.ComponentProps<"p"> {
  status?: FieldStatus;
}

export function FieldMessage({
  status,
  className,
  children,
  ...props
}: FieldMessageProps) {
  const context = useFieldContext();
  const effectiveStatus = status ?? context.status;

  if (!children) {
    return null;
  }

  return (
    <p
      data-slot="field-message"
      data-status={effectiveStatus}
      role={
        effectiveStatus === "error"
          ? "alert"
          : effectiveStatus === "warning" || effectiveStatus === "success"
            ? "status"
            : undefined
      }
      className={cn(
        "flex items-start gap-1.5 text-[12.5px] leading-snug",
        MESSAGE_TEXT_CLASSES[effectiveStatus],
        className,
      )}
      {...props}
    >
      {renderStatusIcon(effectiveStatus)}
      <span>{children}</span>
    </p>
  );
}

export type FieldErrorProps = FieldPrimitive.Error.Props;

export function FieldError({
  className,
  children,
  ...props
}: FieldErrorProps) {
  const fieldContext = React.use(FieldContext);
  const hasChildren =
    children !== undefined && children !== null && children !== false;

  if (fieldContext !== null) {
    return (
      <FieldPrimitive.Error
        data-slot="field-error"
        className={resolveClassName(
          "flex items-start gap-1.5 text-[12.5px] leading-snug text-destructive",
          className,
        )}
        {...props}
      >
        {hasChildren ? (
          <>
            <CircleAlert
              aria-hidden="true"
              className="mt-[1.5px] size-3.5 shrink-0 text-destructive"
            />
            <span>{children}</span>
          </>
        ) : undefined}
      </FieldPrimitive.Error>
    );
  }

  if (!hasChildren) {
    return null;
  }

  const { style, ...rest } = omitFallbackProps(props, ["render", "match"]);

  return (
    <div
      data-slot="field-error"
      role="alert"
      className={cn(
        "flex items-start gap-1.5 text-[12.5px] leading-snug text-destructive",
        resolveStaticClassName(className),
      )}
      style={resolveStaticStyle(style)}
      {...(rest as React.ComponentProps<"div">)}
    >
      <CircleAlert
        aria-hidden="true"
        className="mt-[1.5px] size-3.5 shrink-0 text-destructive"
      />
      <span>{children}</span>
    </div>
  );
}

export type FieldGroupProps = React.ComponentProps<"div">;

export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <div
      data-slot="field-group"
      className={cn("flex w-full flex-col gap-5", className)}
      {...props}
    />
  );
}

export type FieldSetProps = FieldsetPrimitive.Root.Props;

export function FieldSet({ className, children, ...props }: FieldSetProps) {
  return (
    <FieldsetPrimitive.Root
      data-slot="field-set"
      className={resolveClassName(
        "m-0 flex w-full flex-col gap-4 border-0 p-0",
        className,
      )}
      {...props}
    >
      <FieldSetContext value={true}>{children}</FieldSetContext>
    </FieldsetPrimitive.Root>
  );
}

export type FieldLegendProps = FieldsetPrimitive.Legend.Props;

export function FieldLegend({ className, ...props }: FieldLegendProps) {
  const hasFieldSetRoot = React.use(FieldSetContext);

  if (hasFieldSetRoot) {
    return (
      <FieldsetPrimitive.Legend
        data-slot="field-legend"
        className={resolveClassName(
          "text-[15px] leading-snug font-medium tracking-[-0.01em] text-foreground",
          className,
        )}
        {...props}
      />
    );
  }

  const { style, ...rest } = omitFallbackProps(props, ["render"]);

  return (
    <legend
      data-slot="field-legend"
      className={cn(
        "text-[15px] leading-snug font-medium tracking-[-0.01em] text-foreground",
        resolveStaticClassName(className),
      )}
      style={resolveStaticStyle(style)}
      {...(rest as React.ComponentProps<"legend">)}
    />
  );
}
