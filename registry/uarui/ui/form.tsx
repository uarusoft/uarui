"use client";

import * as React from "react";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldMessage,
  FieldSet,
  type FieldOrientation,
  type FieldStatus,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

/* ───────────────────────────────────────────────────────────────────────────
 * Types & Error Extraction
 * ─────────────────────────────────────────────────────────────────────────── */

/**
 * Structural subset of TanStack Form's `FieldApi` used by `FormField`.
 * Avoids invariant generic constraints when passing `form.Field` callbacks
 * across different field value types.
 */
export interface TanStackFieldLike {
  name: string;
  state: {
    meta: {
      errors: readonly unknown[];
      isTouched: boolean;
      isDirty: boolean;
      isValidating?: boolean;
    };
  };
}

function extractErrorMessage(error: unknown): string | undefined {
  if (typeof error === "string") {
    const trimmed = error.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  if (Array.isArray(error)) {
    for (const item of error) {
      const message = extractErrorMessage(item);
      if (message) return message;
    }
    return undefined;
  }
  if (
    error !== null &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message: unknown }).message === "string"
  ) {
    const trimmed = (error as { message: string }).message.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  return undefined;
}

/**
 * Extracts the first human-readable message from TanStack Form `meta.errors`,
 * supporting plain strings, Standard Schema / Zod issue objects, and nested arrays.
 */
export function getFormErrorMessage(
  errors: readonly unknown[],
): string | undefined {
  for (const error of errors) {
    const message = extractErrorMessage(error);
    if (message) return message;
  }
  return undefined;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Context
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FormFieldStateContextValue {
  name: string;
  status: FieldStatus;
  errorMessage?: string;
  warning?: React.ReactNode;
  successMessage?: React.ReactNode;
  isTouched: boolean;
  isDirty: boolean;
  isValidating: boolean;
  isInvalid: boolean;
}

export const FormFieldStateContext =
  React.createContext<FormFieldStateContextValue | null>(null);

export function useFormField(): FormFieldStateContextValue {
  const context = React.use(FormFieldStateContext);
  if (!context) {
    throw new Error("useFormField must be used within a <FormField>.");
  }
  return context;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Form Components
 * ─────────────────────────────────────────────────────────────────────────── */

export interface FormProps
  extends Omit<React.ComponentProps<"form">, "onSubmit"> {
  form?: { handleSubmit: () => void | Promise<void> };
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

export function Form({
  form,
  onSubmit,
  className,
  ...props
}: FormProps) {
  return (
    <form
      data-slot="form"
      noValidate
      onSubmit={(e) => {
        onSubmit?.(e);
        if (!e.defaultPrevented && form) {
          e.preventDefault();
          e.stopPropagation();
          void form.handleSubmit();
        }
      }}
      className={cn("flex w-full flex-col gap-5", className)}
      {...props}
    />
  );
}

export interface FormFieldProps {
  field: TanStackFieldLike;
  required?: boolean;
  warning?: React.ReactNode;
  successMessage?: React.ReactNode;
  showSuccess?: boolean;
  status?: FieldStatus;
  orientation?: FieldOrientation;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function FormField({
  field,
  required,
  warning,
  successMessage,
  showSuccess,
  status,
  orientation,
  disabled,
  className,
  children,
}: FormFieldProps) {
  const { errors, isTouched, isDirty } = field.state.meta;
  const isValidating = Boolean(field.state.meta.isValidating);
  const errorMessage = getFormErrorMessage(errors);

  const effectiveStatus: FieldStatus =
    status ??
    (errorMessage
      ? "error"
      : warning
        ? "warning"
        : successMessage ||
            (showSuccess && (isTouched || isDirty) && !isValidating)
          ? "success"
          : "default");

  const isInvalid = effectiveStatus === "error";

  const contextValue = React.useMemo<FormFieldStateContextValue>(
    () => ({
      name: field.name,
      status: effectiveStatus,
      errorMessage,
      warning,
      successMessage,
      isTouched,
      isDirty,
      isValidating,
      isInvalid,
    }),
    [
      errorMessage,
      effectiveStatus,
      field.name,
      isDirty,
      isInvalid,
      isTouched,
      isValidating,
      successMessage,
      warning,
    ],
  );

  return (
    <Field
      name={field.name}
      status={effectiveStatus}
      required={required}
      orientation={orientation}
      disabled={disabled}
      dirty={isDirty}
      touched={isTouched}
      className={className}
    >
      <FormFieldStateContext value={contextValue}>
        {children}
      </FormFieldStateContext>
    </Field>
  );
}

export type FormMessageProps = React.ComponentProps<typeof FieldMessage>;

export function FormMessage({
  status,
  className,
  children,
  ...props
}: FormMessageProps) {
  const {
    status: fieldStatus,
    errorMessage,
    warning,
    successMessage,
  } = useFormField();

  const effectiveStatus = status ?? fieldStatus;
  const resolvedChildren =
    children ??
    (effectiveStatus === "error"
      ? errorMessage
      : effectiveStatus === "warning"
        ? warning
        : effectiveStatus === "success"
          ? successMessage
          : null);

  return (
    <FieldMessage status={effectiveStatus} className={className} {...props}>
      {resolvedChildren}
    </FieldMessage>
  );
}

export interface FormSectionProps
  extends Omit<React.ComponentProps<typeof FieldSet>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}

export function FormSection({
  title,
  description,
  className,
  children,
  ...props
}: FormSectionProps) {
  return (
    <FieldSet data-slot="form-section" className={className} {...props}>
      {title || description ? (
        <div className="flex flex-col gap-1">
          {title ? <FieldLegend>{title}</FieldLegend> : null}
          {description ? (
            <p
              data-slot="form-section-description"
              className="text-[12.5px] leading-relaxed text-muted-foreground"
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      <FieldGroup>{children}</FieldGroup>
    </FieldSet>
  );
}

export {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldMessage,
  FieldSet,
  type FieldOrientation,
  type FieldStatus,
};
