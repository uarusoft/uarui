"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type InputStatus = "default" | "error" | "warning" | "success";

export interface CharacterCountOptions {
  /** Text shown after the count (e.g. "char.", "caracteres"). Pass "" for numbers only. Defaults to "char.". */
  label?: string;
  /** Optional max count for "count/max" display. Defaults to the native `maxLength` prop when omitted. */
  max?: number;
  /** Optional full custom formatter. */
  format?: (count: number, max?: number) => React.ReactNode;
}

export interface InputProps extends React.ComponentProps<"input"> {
  characterCount?: boolean | CharacterCountOptions;
  characterCountLabel?: string;
  status?: InputStatus;
}

const INPUT_BASE_CLASS =
  "flex h-[44px] w-full min-w-0 rounded-sm border border-input bg-background px-3.5 py-2 text-[15px] text-foreground transition-colors duration-[180ms] ease-uaru outline-none placeholder:text-muted-foreground/70 hover:border-border-strong focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:focus-visible:border-destructive data-[status=error]:focus-visible:ring-2 data-[status=error]:focus-visible:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-visible:border-amber-600 data-[status=warning]:focus-visible:ring-2 data-[status=warning]:focus-visible:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-visible:border-emerald-700 data-[status=success]:focus-visible:ring-2 data-[status=success]:focus-visible:ring-emerald-600/20 disabled:cursor-not-allowed disabled:opacity-50";

function formatCharacterCount(
  count: number,
  characterCount: boolean | CharacterCountOptions,
  characterCountLabel?: string,
  maxLength?: number,
) {
  const effectiveMax =
    (typeof characterCount === "object" ? characterCount.max : undefined) ??
    maxLength;
  const unitLabel =
    characterCountLabel ??
    (typeof characterCount === "object" && characterCount.label !== undefined
      ? characterCount.label
      : "char.");

  const content =
    typeof characterCount === "object" && characterCount.format
      ? characterCount.format(count, effectiveMax)
      : (effectiveMax !== undefined
          ? `${count}/${effectiveMax}`
          : String(count)) + (unitLabel ? ` ${unitLabel}` : "");

  const toneClass =
    effectiveMax !== undefined && effectiveMax > 0
      ? count >= effectiveMax
        ? "text-destructive"
        : count / effectiveMax >= 0.9
          ? "text-amber-600"
          : "text-muted-foreground"
      : "text-muted-foreground";

  return { content, toneClass };
}

function InputWithCount({
  className,
  type,
  characterCount,
  characterCountLabel,
  status = "default",
  value,
  defaultValue,
  maxLength,
  onChange,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps & {
  characterCount: true | CharacterCountOptions;
}) {
  const counterId = React.useId();
  const [uncontrolledCount, setUncontrolledCount] = React.useState(() =>
    defaultValue !== undefined ? String(defaultValue).length : 0,
  );

  const count =
    value !== undefined ? String(value ?? "").length : uncontrolledCount;
  const { content, toneClass } = formatCharacterCount(
    count,
    characterCount,
    characterCountLabel,
    maxLength,
  );
  const describedBy =
    [ariaDescribedBy, counterId].filter(Boolean).join(" ") || undefined;
  const effectiveStatus = status !== "default" ? status : undefined;
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <div data-slot="input-field" className="flex w-full flex-col">
      <input
        type={type}
        data-slot="input"
        data-status={effectiveStatus}
        aria-invalid={effectiveAriaInvalid}
        aria-describedby={describedBy}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={(e) => {
          if (value === undefined) {
            setUncontrolledCount(e.target.value.length);
          }
          onChange?.(e);
        }}
        className={cn(INPUT_BASE_CLASS, className)}
        {...props}
      />
      <div className="mt-1.5 flex justify-end select-none">
        <span
          id={counterId}
          data-slot="input-character-count"
          className={cn(
            "font-mono text-[11.5px] leading-none tabular-nums transition-colors duration-[180ms] ease-uaru",
            toneClass,
          )}
        >
          {content}
        </span>
      </div>
    </div>
  );
}

function Input({
  className,
  type,
  characterCount,
  characterCountLabel,
  status = "default",
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  if (!characterCount) {
    const effectiveStatus = status !== "default" ? status : undefined;
    const effectiveAriaInvalid =
      ariaInvalid ?? (status === "error" ? true : undefined);

    return (
      <input
        type={type}
        data-slot="input"
        data-status={effectiveStatus}
        aria-invalid={effectiveAriaInvalid}
        className={cn(INPUT_BASE_CLASS, className)}
        {...props}
      />
    );
  }

  return (
    <InputWithCount
      type={type}
      className={className}
      characterCount={characterCount}
      characterCountLabel={characterCountLabel}
      status={status}
      aria-invalid={ariaInvalid}
      {...props}
    />
  );
}

export { Input };
