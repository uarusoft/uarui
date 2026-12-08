"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import * as React from "react";
import { cn } from "@/lib/utils";

/* ───────────────────────────────────────────────────────────────────────────
 * Types & Context
 * ─────────────────────────────────────────────────────────────────────────── */

export type ProgressTone = "default" | "success" | "warning" | "destructive";
export type ProgressSize = "xs" | "sm" | "default" | "lg";
export type ProgressRingSize = "sm" | "default" | "lg";

export interface ProgressStepItem {
  label: string;
  description?: string;
}

export interface ProgressContextValue {
  value: number | null;
  min: number;
  max: number;
  percentage: number | null;
  indeterminate: boolean;
  complete: boolean;
  tone: ProgressTone;
  size: ProgressSize;
}

export const ProgressContext =
  React.createContext<ProgressContextValue | null>(null);

export function useProgress(): ProgressContextValue {
  const context = React.use(ProgressContext);
  if (!context) {
    throw new Error(
      "useProgress must be used within a <ProgressRoot> or <Progress>.",
    );
  }
  return context;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Shared Styles & Helpers
 * ─────────────────────────────────────────────────────────────────────────── */

const TONE_BG_CLASSES: Record<ProgressTone, string> = {
  default: "bg-primary",
  success: "bg-emerald-600",
  warning: "bg-amber-500",
  destructive: "bg-destructive",
};

const TONE_TEXT_CLASSES: Record<ProgressTone, string> = {
  default: "text-primary",
  success: "text-emerald-700",
  warning: "text-amber-600",
  destructive: "text-destructive",
};

const TRACK_SIZE_CLASSES: Record<ProgressSize, string> = {
  xs: "h-[2px]",
  sm: "h-1",
  default: "h-2 border border-border/75",
  lg: "h-3 border border-border/75",
};

const SEGMENT_SIZE_CLASSES: Record<"sm" | "default" | "lg", string> = {
  sm: "h-1.5",
  default: "h-2.5",
  lg: "h-3.5",
};

const RING_PIXEL_SIZES: Record<ProgressRingSize, number> = {
  sm: 36,
  default: 56,
  lg: 80,
};

const RING_DEFAULT_STROKES: Record<ProgressRingSize, number> = {
  sm: 3,
  default: 4,
  lg: 5,
};

function resolveClassName<TState>(
  baseClassName: string,
  className: string | ((state: TState) => string | undefined) | undefined,
) {
  if (typeof className === "function") {
    return (state: TState) => cn(baseClassName, className(state));
  }
  return cn(baseClassName, className);
}

function ProgressCheckMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path
        d="M3.5 8.5 6.5 11.5 12.5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        className="uaru-progress-check-path"
      />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Composable Primitives
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ProgressRootProps extends ProgressPrimitive.Root.Props {
  tone?: ProgressTone;
  size?: ProgressSize;
}

export function ProgressRoot({
  value,
  min = 0,
  max = 100,
  tone = "default",
  size = "default",
  className,
  children,
  ...props
}: ProgressRootProps) {
  const indeterminate = value === null;
  const span = max - min;
  const percentage = indeterminate
    ? null
    : span <= 0
      ? value >= max
        ? 100
        : 0
      : Math.max(0, Math.min(100, ((value - min) / span) * 100));
  const complete = percentage !== null && percentage >= 100;

  const contextValue = React.useMemo<ProgressContextValue>(
    () => ({
      value,
      min,
      max,
      percentage,
      indeterminate,
      complete,
      tone,
      size,
    }),
    [complete, indeterminate, max, min, percentage, size, tone, value],
  );

  return (
    <ProgressContext value={contextValue}>
      <ProgressPrimitive.Root
        data-slot="progress"
        data-tone={tone}
        data-size={size}
        value={value}
        min={min}
        max={max}
        className={resolveClassName("flex w-full flex-col gap-2", className)}
        {...props}
      >
        {children}
      </ProgressPrimitive.Root>
    </ProgressContext>
  );
}

export function ProgressHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="progress-header"
      className={cn("flex items-baseline justify-between gap-3", className)}
      {...props}
    />
  );
}

export function ProgressLabel({
  className,
  ...props
}: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={resolveClassName(
        "text-[13.5px] leading-snug font-medium text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface ProgressValueProps
  extends Omit<ProgressPrimitive.Value.Props, "children"> {
  children?:
    | React.ReactNode
    | ((formattedValue: string | null, value: number | null) => React.ReactNode);
}

export function ProgressValue({
  className,
  children,
  ...props
}: ProgressValueProps) {
  const { percentage } = useProgress();
  const fallback = percentage !== null ? `${Math.round(percentage)}%` : "—";

  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={resolveClassName(
        "font-mono text-[12px] tabular-nums text-muted-foreground",
        className,
      )}
      {...props}
    >
      {typeof children === "function"
        ? children
        : () => (children !== undefined ? children : fallback)}
    </ProgressPrimitive.Value>
  );
}

export function ProgressDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="progress-description"
      className={cn("m-0 text-[12.5px] leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}

export function ProgressTrack({
  className,
  ...props
}: ProgressPrimitive.Track.Props) {
  const { size } = useProgress();

  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={resolveClassName(
        cn(
          "relative w-full overflow-hidden rounded-full bg-surface",
          TRACK_SIZE_CLASSES[size],
        ),
        className,
      )}
      {...props}
    />
  );
}

export function ProgressIndicator({
  className,
  style,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  const { percentage, indeterminate, tone } = useProgress();
  const ratio =
    percentage !== null ? Math.max(0, Math.min(1, percentage / 100)) : 0;

  if (indeterminate) {
    return (
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        style={style}
        className={resolveClassName(
          cn(
            "uaru-progress-indeterminate h-full w-[38%] rounded-full",
            TONE_BG_CLASSES[tone],
          ),
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      style={
        typeof style === "function"
          ? (state) => ({
              width: "100%",
              transform: `scaleX(${ratio})`,
              ...style(state),
            })
          : {
              width: "100%",
              transform: `scaleX(${ratio})`,
              ...style,
            }
      }
      className={resolveClassName(
        cn(
          "h-full origin-left rounded-full transition-transform duration-[180ms] ease-linear motion-reduce:transition-none",
          TONE_BG_CLASSES[tone],
        ),
        className,
      )}
      {...props}
    />
  );
}

export function ProgressCompleteIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const { complete } = useProgress();

  if (!complete) return null;

  return (
    <span
      role="status"
      aria-label="Complete"
      data-slot="progress-complete-icon"
      className={cn(
        "uaru-progress-status-enter inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700",
        className,
      )}
      {...props}
    >
      <ProgressCheckMark className="size-3" />
    </span>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Variant 1: Progress (Linear Editorial Bar)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ProgressProps extends ProgressRootProps {
  label?: React.ReactNode;
  description?: React.ReactNode;
  valueLabel?: React.ReactNode;
  showValue?: boolean;
}

export function Progress({
  label,
  description,
  valueLabel,
  showValue = false,
  children,
  ...props
}: ProgressProps) {
  if (children !== undefined) {
    return <ProgressRoot {...props}>{children}</ProgressRoot>;
  }

  const hasHeader =
    label !== undefined || valueLabel !== undefined || showValue;

  return (
    <ProgressRoot {...props}>
      {hasHeader && (
        <ProgressHeader>
          {label !== undefined ? <ProgressLabel>{label}</ProgressLabel> : <span />}
          <div className="flex items-center gap-1.5">
            {(valueLabel !== undefined || showValue) && (
              <ProgressValue>{valueLabel}</ProgressValue>
            )}
            <ProgressCompleteIcon />
          </div>
        </ProgressHeader>
      )}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
      {description !== undefined && (
        <ProgressDescription>{description}</ProgressDescription>
      )}
    </ProgressRoot>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Variant 2: ProgressSegmented (Operational Segmented Meter)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ProgressSegmentedProps
  extends Omit<ProgressPrimitive.Root.Props, "children"> {
  segments?: number;
  tone?: ProgressTone;
  size?: "sm" | "default" | "lg";
  label?: React.ReactNode;
  description?: React.ReactNode;
  valueLabel?: React.ReactNode;
  showValue?: boolean;
}

function ProgressSegmentedTrack({
  segments,
  size,
}: {
  segments: number;
  size: "sm" | "default" | "lg";
}) {
  const { percentage, indeterminate, tone } = useProgress();
  const count = Math.max(1, Math.floor(segments));
  const ratio =
    percentage !== null ? Math.max(0, Math.min(1, percentage / 100)) : 0;

  return (
    <div
      aria-hidden="true"
      data-slot="progress-segmented-track"
      className="flex w-full items-center gap-1"
    >
      {Array.from({ length: count }, (_, idx) => {
        if (indeterminate) {
          return (
            <div
              key={idx}
              className={cn(
                "flex-1 overflow-hidden rounded-[4px] border border-border/70 bg-surface",
                SEGMENT_SIZE_CLASSES[size],
              )}
            >
              <div
                style={{ animationDelay: `${idx * 70}ms` }}
                className={cn(
                  "uaru-progress-segment-pulse h-full w-full",
                  TONE_BG_CLASSES[tone],
                )}
              />
            </div>
          );
        }

        const cellStart = idx / count;
        const cellEnd = (idx + 1) / count;
        const cellRatio = Math.max(
          0,
          Math.min(1, (ratio - cellStart) / (cellEnd - cellStart)),
        );

        return (
          <div
            key={idx}
            className={cn(
              "flex-1 overflow-hidden rounded-[4px] border border-border/70 bg-surface",
              SEGMENT_SIZE_CLASSES[size],
            )}
          >
            <div
              style={{ transform: `scaleX(${cellRatio})` }}
              className={cn(
                "h-full w-full origin-left transition-transform duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-none",
                TONE_BG_CLASSES[tone],
              )}
            />
          </div>
        );
      })}
    </div>
  );
}

export function ProgressSegmented({
  segments = 10,
  tone = "default",
  size = "default",
  label,
  description,
  valueLabel,
  showValue = false,
  ...props
}: ProgressSegmentedProps) {
  const hasHeader =
    label !== undefined || valueLabel !== undefined || showValue;

  return (
    <ProgressRoot tone={tone} size={size} {...props}>
      {hasHeader && (
        <ProgressHeader>
          {label !== undefined ? <ProgressLabel>{label}</ProgressLabel> : <span />}
          <div className="flex items-center gap-1.5">
            {(valueLabel !== undefined || showValue) && (
              <ProgressValue>{valueLabel}</ProgressValue>
            )}
            <ProgressCompleteIcon />
          </div>
        </ProgressHeader>
      )}
      <ProgressSegmentedTrack segments={segments} size={size} />
      {description !== undefined && (
        <ProgressDescription>{description}</ProgressDescription>
      )}
    </ProgressRoot>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Variant 3: ProgressRing (Circular Architectural Ring)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ProgressRingProps
  extends Omit<ProgressPrimitive.Root.Props, "children"> {
  size?: ProgressRingSize;
  strokeWidth?: number;
  tone?: ProgressTone;
  label?: React.ReactNode;
  showValue?: boolean;
  children?: React.ReactNode;
}

function ProgressRingBody({
  ringSize,
  strokeWidth,
  showValue,
  children,
}: {
  ringSize: ProgressRingSize;
  strokeWidth?: number;
  showValue: boolean;
  children?: React.ReactNode;
}) {
  const { percentage, indeterminate, complete, tone } = useProgress();
  const pxSize = RING_PIXEL_SIZES[ringSize];
  const stroke = strokeWidth ?? RING_DEFAULT_STROKES[ringSize];
  const center = pxSize / 2;
  const radius = Math.max(1, (pxSize - stroke) / 2);

  return (
    <div
      data-slot="progress-ring"
      data-size={ringSize}
      style={{ width: pxSize, height: pxSize }}
      className="relative inline-flex shrink-0 items-center justify-center"
    >
      <svg
        width={pxSize}
        height={pxSize}
        viewBox={`0 0 ${pxSize} ${pxSize}`}
        aria-hidden="true"
        className="block"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-border-strong"
        />
        {indeterminate ? (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="28 72"
            className={cn(
              "uaru-progress-spin origin-center",
              TONE_TEXT_CLASSES[tone],
            )}
          />
        ) : (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - (percentage ?? 0)}
            className={cn(
              "origin-center -rotate-90 transition-[stroke-dashoffset] duration-[150ms] ease-linear motion-reduce:transition-none",
              TONE_TEXT_CLASSES[tone],
            )}
          />
        )}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {children !== undefined ? (
          children
        ) : complete ? (
          <span className="uaru-progress-status-enter inline-flex items-center justify-center text-emerald-700">
            <ProgressCheckMark
              className={
                ringSize === "sm"
                  ? "size-3.5"
                  : ringSize === "lg"
                    ? "size-6"
                    : "size-5"
              }
            />
          </span>
        ) : showValue && !indeterminate && percentage !== null ? (
          <span
            className={cn(
              "font-mono leading-none font-medium tabular-nums text-foreground",
              ringSize === "sm"
                ? "text-[10px]"
                : ringSize === "lg"
                  ? "text-[15px]"
                  : "text-[12px]",
            )}
          >
            {Math.round(percentage)}%
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function ProgressRing({
  size = "default",
  strokeWidth,
  tone = "default",
  label,
  showValue = true,
  children,
  className,
  ...props
}: ProgressRingProps) {
  return (
    <ProgressRoot
      tone={tone}
      className={resolveClassName(
        "inline-flex w-fit flex-row items-center gap-3",
        className,
      )}
      {...props}
    >
      <ProgressRingBody
        ringSize={size}
        strokeWidth={strokeWidth}
        showValue={showValue}
      >
        {children}
      </ProgressRingBody>
      {label !== undefined && <ProgressLabel>{label}</ProgressLabel>}
    </ProgressRoot>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Variant 4: ProgressSteps (Labeled Operational Workflow Pipeline)
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ProgressStepsProps
  extends Omit<
    ProgressPrimitive.Root.Props,
    "value" | "min" | "max" | "children"
  > {
  steps: readonly ProgressStepItem[];
  currentStep: number;
  indeterminate?: boolean;
  tone?: ProgressTone;
}

export function ProgressSteps({
  steps,
  currentStep,
  indeterminate = false,
  tone = "default",
  className,
  ...props
}: ProgressStepsProps) {
  const total = steps.length;
  const max = Math.max(1, total);
  const clampedCompleted = Math.max(0, Math.min(total, currentStep));
  const progressRatio = total <= 0 ? 0 : clampedCompleted / total;

  return (
    <ProgressPrimitive.Root
      data-slot="progress-steps"
      data-tone={tone}
      value={clampedCompleted}
      min={0}
      max={max}
      className={resolveClassName("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        data-slot="progress-steps-rail"
        className="relative h-[2px] w-full overflow-hidden rounded-full bg-surface"
      >
        <div
          style={{
            width: "100%",
            transform: `scaleX(${progressRatio})`,
          }}
          className={cn(
            "h-full origin-left rounded-full transition-transform duration-[220ms] ease-[var(--ease-out)] motion-reduce:transition-none",
            TONE_BG_CLASSES[tone],
          )}
        />
      </div>

      <ol
        role="list"
        style={{ "--step-count": max } as React.CSSProperties}
        className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-[repeat(var(--step-count),minmax(0,1fr))]"
      >
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;

          return (
            <li
              key={`${idx}-${step.label}`}
              data-slot="progress-step"
              data-state={
                isCompleted ? "complete" : isActive ? "active" : "upcoming"
              }
              aria-current={isActive ? "step" : undefined}
              className="flex items-start gap-2.5"
            >
              {isCompleted ? (
                <span className="uaru-progress-status-enter inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700">
                  <ProgressCheckMark className="size-3.5" />
                </span>
              ) : isActive ? (
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-primary bg-primary/[0.08] text-primary">
                  {indeterminate ? (
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className="size-3.5"
                    >
                      <circle
                        cx="10"
                        cy="10"
                        r="7.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className="text-primary/20"
                      />
                      <circle
                        cx="10"
                        cy="10"
                        r="7.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        pathLength="100"
                        strokeDasharray="28 72"
                        className="uaru-progress-spin origin-center text-primary"
                      />
                    </svg>
                  ) : (
                    <span className="font-mono text-[11.5px] font-medium tabular-nums">
                      {idx + 1}
                    </span>
                  )}
                </span>
              ) : (
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground">
                  <span className="font-mono text-[11.5px] font-medium tabular-nums">
                    {idx + 1}
                  </span>
                </span>
              )}

              <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">
                <span
                  className={cn(
                    "text-[13px] leading-snug font-medium",
                    isCompleted || isActive
                      ? "text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {step.label}
                </span>
                {step.description && (
                  <span className="text-[12px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </ProgressPrimitive.Root>
  );
}
