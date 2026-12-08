"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaStatus = "default" | "error" | "warning" | "success";

export interface CharacterCountOptions {
  /** Text shown after the count (e.g. "char.", "caracteres"). Pass "" for numbers only. Defaults to "char.". */
  label?: string;
  /** Optional max count for "count/max" display. Defaults to the native `maxLength` prop when omitted. */
  max?: number;
  /** Optional full custom formatter. */
  format?: (count: number, max?: number) => React.ReactNode;
}

export interface TextareaAutoResizeOptions {
  /** Optional maximum height in pixels before vertical scrolling begins. */
  maxHeight?: number;
}

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  characterCount?: boolean | CharacterCountOptions;
  characterCountLabel?: string;
  autoResize?: boolean | TextareaAutoResizeOptions;
  status?: TextareaStatus;
}

const TEXTAREA_BASE_CLASS =
  "flex min-h-[112px] w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-[15px] leading-[1.5] text-foreground transition-colors duration-[180ms] ease-uaru outline-none placeholder:text-muted-foreground/70 hover:border-border-strong focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:focus-visible:border-destructive data-[status=error]:focus-visible:ring-2 data-[status=error]:focus-visible:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-visible:border-amber-600 data-[status=warning]:focus-visible:ring-2 data-[status=warning]:focus-visible:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-visible:border-emerald-700 data-[status=success]:focus-visible:ring-2 data-[status=success]:focus-visible:ring-emerald-600/20 disabled:cursor-not-allowed disabled:opacity-50";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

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

function TextareaEnhanced({
  className,
  characterCount,
  characterCountLabel,
  autoResize,
  status = "default",
  value,
  defaultValue,
  maxLength,
  onChange,
  ref,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const counterId = React.useId();
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [uncontrolledCount, setUncontrolledCount] = React.useState(() =>
    defaultValue !== undefined ? String(defaultValue).length : 0,
  );

  const hasCounter = Boolean(characterCount);
  const autoResizeEnabled = Boolean(autoResize);
  const maxHeight =
    typeof autoResize === "object" ? autoResize.maxHeight : undefined;
  const effectiveStatus = status !== "default" ? status : undefined;
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  const setMergedRef = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      textareaRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  const syncHeight = React.useCallback(
    (el: HTMLTextAreaElement | null) => {
      if (!el || !autoResizeEnabled) return;
      el.style.height = "auto";
      const scrollH = el.scrollHeight;
      const nextH =
        maxHeight !== undefined ? Math.min(scrollH, maxHeight) : scrollH;
      el.style.height = `${nextH}px`;
      el.style.overflowY =
        maxHeight !== undefined && scrollH > maxHeight ? "auto" : "hidden";
    },
    [autoResizeEnabled, maxHeight],
  );

  useIsomorphicLayoutEffect(() => {
    syncHeight(textareaRef.current);
  }, [autoResizeEnabled, maxHeight, syncHeight, value]);

  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el || !autoResizeEnabled || typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(() => {
      syncHeight(el);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [autoResizeEnabled, syncHeight]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined && hasCounter) {
      setUncontrolledCount(e.target.value.length);
    }
    syncHeight(e.currentTarget);
    onChange?.(e);
  };

  if (!hasCounter) {
    return (
      <textarea
        ref={setMergedRef}
        data-slot="textarea"
        data-status={effectiveStatus}
        aria-invalid={effectiveAriaInvalid}
        aria-describedby={ariaDescribedBy}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={handleChange}
        className={cn(
          TEXTAREA_BASE_CLASS,
          autoResizeEnabled ? "resize-none" : "resize-y",
          className,
        )}
        {...props}
      />
    );
  }

  const count =
    value !== undefined ? String(value ?? "").length : uncontrolledCount;
  const { content, toneClass } = formatCharacterCount(
    count,
    characterCount as true | CharacterCountOptions,
    characterCountLabel,
    maxLength,
  );
  const describedBy =
    [ariaDescribedBy, counterId].filter(Boolean).join(" ") || undefined;

  return (
    <div
      data-slot="textarea-field"
      data-status={effectiveStatus}
      className="w-full rounded-sm border border-input bg-background transition-colors duration-[180ms] ease-uaru hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 has-aria-invalid:border-destructive has-aria-invalid:ring-2 has-aria-invalid:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20 has-disabled:cursor-not-allowed has-disabled:opacity-50"
    >
      <textarea
        ref={setMergedRef}
        data-slot="textarea"
        aria-invalid={effectiveAriaInvalid}
        aria-describedby={describedBy}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={handleChange}
        className={cn(
          "block min-h-[92px] w-full border-0 bg-transparent px-3.5 pt-2.5 pb-1 text-[15px] leading-[1.5] text-foreground outline-none placeholder:text-muted-foreground/70 disabled:cursor-not-allowed",
          autoResizeEnabled ? "resize-none" : "resize-y",
          className,
        )}
        {...props}
      />
      <div className="flex justify-end px-3 pt-1 pb-2 select-none">
        <span
          id={counterId}
          data-slot="textarea-character-count"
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

function Textarea({
  className,
  characterCount,
  characterCountLabel,
  autoResize,
  status = "default",
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  if (!characterCount && !autoResize) {
    const effectiveStatus = status !== "default" ? status : undefined;
    const effectiveAriaInvalid =
      ariaInvalid ?? (status === "error" ? true : undefined);

    return (
      <textarea
        data-slot="textarea"
        data-status={effectiveStatus}
        aria-invalid={effectiveAriaInvalid}
        className={cn(TEXTAREA_BASE_CLASS, className)}
        {...props}
      />
    );
  }

  return (
    <TextareaEnhanced
      className={className}
      characterCount={characterCount}
      characterCountLabel={characterCountLabel}
      autoResize={autoResize}
      status={status}
      aria-invalid={ariaInvalid}
      {...props}
    />
  );
}

export { Textarea };
