"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type {
  ToastManager,
  ToastManagerAddOptions,
  ToastManagerUpdateOptions,
} from "@base-ui/react/toast";
import { CircleAlert, Info, TriangleAlert, X } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ───────────────────────────────────────────────────────────────────────────
 * Types
 * ─────────────────────────────────────────────────────────────────────────── */

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastType =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "loading";

export interface ToastActionConfig {
  label: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface ToastData {
  progress?: number | null;
  icon?: React.ReactNode;
  action?: ToastActionConfig;
  cancel?: ToastActionConfig;
  closeButton?: boolean;
  className?: string;
  renderCustom?: (
    toast: ToastPrimitive.Root.ToastObject<ToastData>,
  ) => React.ReactNode;
}

export interface ToastOptions {
  id?: string;
  description?: React.ReactNode;
  type?: ToastType;
  timeout?: number;
  priority?: "low" | "high";
  progress?: number | null;
  icon?: React.ReactNode;
  action?: ToastActionConfig;
  cancel?: ToastActionConfig;
  closeButton?: boolean;
  className?: string;
  onClose?: () => void;
  onRemove?: () => void;
}

export type ToastIcons = Partial<
  Record<Exclude<ToastType, "default">, React.ReactNode>
>;

export interface ToasterDefaultOptions {
  timeout?: number;
  closeButton?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  actionClassName?: string;
  cancelClassName?: string;
  icons?: ToastIcons;
}

export interface ToastPromiseMessages<Value> {
  loading: React.ReactNode | (ToastOptions & { title: React.ReactNode });
  success:
    | React.ReactNode
    | (ToastOptions & { title: React.ReactNode })
    | ((
        result: Value,
      ) => React.ReactNode | (ToastOptions & { title: React.ReactNode }));
  error:
    | React.ReactNode
    | (ToastOptions & { title: React.ReactNode })
    | ((
        error: unknown,
      ) => React.ReactNode | (ToastOptions & { title: React.ReactNode }));
}

export interface ToasterProps {
  position?: ToastPosition;
  limit?: number;
  timeout?: number;
  manager?: ToastManager<ToastData>;
  toastOptions?: ToasterDefaultOptions;
  renderToast?: (
    toast: ToastPrimitive.Root.ToastObject<ToastData>,
  ) => React.ReactNode;
  className?: string;
}

export interface SonnerToastFn {
  (title: React.ReactNode, options?: ToastOptions): string;
  success: (title: React.ReactNode, options?: ToastOptions) => string;
  info: (title: React.ReactNode, options?: ToastOptions) => string;
  warning: (title: React.ReactNode, options?: ToastOptions) => string;
  error: (title: React.ReactNode, options?: ToastOptions) => string;
  loading: (title: React.ReactNode, options?: ToastOptions) => string;
  progress: (
    id: string,
    progress: number | null,
    updates?: Partial<ToastOptions> & { title?: React.ReactNode },
  ) => void;
  promise: <Value>(
    promise: Promise<Value>,
    messages: ToastPromiseMessages<Value>,
  ) => Promise<Value>;
  custom: (
    renderCustom: (
      toast: ToastPrimitive.Root.ToastObject<ToastData>,
    ) => React.ReactNode,
    options?: ToastOptions,
  ) => string;
  update: (
    id: string,
    updates: Partial<ToastOptions> & { title?: React.ReactNode },
  ) => void;
  dismiss: (id?: string) => void;
}

export interface SonnerController {
  toast: SonnerToastFn;
  toastManager: ToastManager<ToastData>;
}

/* ───────────────────────────────────────────────────────────────────────────
 * Helpers & Manager Factory
 * ─────────────────────────────────────────────────────────────────────────── */

const DEFAULT_DISMISS_TIMEOUT = 4500;

function clampProgress(progress: number | null | undefined): number | null {
  if (progress === null || progress === undefined || Number.isNaN(progress)) {
    return null;
  }
  return Math.max(0, Math.min(100, progress));
}

function normalizeToastType(type: string | undefined): ToastType {
  switch (type) {
    case "success":
    case "info":
    case "warning":
    case "error":
    case "loading":
      return type;
    default:
      return "default";
  }
}

function buildToastData(options?: ToastOptions): ToastData {
  const data: ToastData = {};
  if (options?.progress !== undefined) {
    data.progress = clampProgress(options.progress);
  }
  if (options?.icon !== undefined) data.icon = options.icon;
  if (options?.action !== undefined) data.action = options.action;
  if (options?.cancel !== undefined) data.cancel = options.cancel;
  if (options?.closeButton !== undefined) {
    data.closeButton = options.closeButton;
  }
  if (options?.className !== undefined) data.className = options.className;
  return data;
}

function mergeToastData(
  prevData: ToastData | undefined,
  updates: Partial<ToastOptions>,
  progressOverride?: number | null,
): ToastData {
  const next: ToastData = { ...prevData };
  if (progressOverride !== undefined) {
    next.progress = clampProgress(progressOverride);
  } else if (updates.progress !== undefined) {
    next.progress = clampProgress(updates.progress);
  }
  if (updates.icon !== undefined) next.icon = updates.icon;
  if (updates.action !== undefined) next.action = updates.action;
  if (updates.cancel !== undefined) next.cancel = updates.cancel;
  if (updates.closeButton !== undefined) next.closeButton = updates.closeButton;
  if (updates.className !== undefined) next.className = updates.className;
  return next;
}

function toAddOptions(
  title: React.ReactNode,
  options?: ToastOptions,
  forcedType?: ToastType,
): ToastManagerAddOptions<ToastData> {
  const resolvedType = forcedType ?? options?.type ?? "default";
  const resolvedTimeout =
    options?.timeout !== undefined
      ? options.timeout
      : resolvedType === "loading"
        ? 0
        : undefined;

  const data = buildToastData(options);
  if (resolvedType === "loading" && data.progress === undefined) {
    data.progress = null;
  }

  return {
    id: options?.id,
    title,
    description: options?.description,
    type: resolvedType,
    timeout: resolvedTimeout,
    priority: options?.priority,
    onClose: options?.onClose,
    onRemove: options?.onRemove,
    data,
  };
}

function isToastMessageObject(
  value: unknown,
): value is ToastOptions & { title: React.ReactNode } {
  return (
    typeof value === "object" &&
    value !== null &&
    !React.isValidElement(value) &&
    "title" in value
  );
}

function toPromiseUpdateOptions(
  entry: React.ReactNode | (ToastOptions & { title: React.ReactNode }),
  forcedType: "loading" | "success" | "error",
  defaultTimeout: number,
): ToastManagerUpdateOptions<ToastData> {
  if (isToastMessageObject(entry)) {
    const { title, ...rest } = entry;
    const data = buildToastData(rest);
    if (forcedType === "loading" && data.progress === undefined) {
      data.progress = null;
    }
    return {
      title,
      description: rest.description,
      type: forcedType,
      timeout: rest.timeout ?? defaultTimeout,
      priority: rest.priority,
      onClose: rest.onClose,
      onRemove: rest.onRemove,
      data,
    };
  }

  return {
    title: entry,
    description: undefined,
    type: forcedType,
    timeout: defaultTimeout,
    data: forcedType === "loading" ? { progress: null } : {},
  };
}

export function createSonner(): SonnerController {
  const manager = ToastPrimitive.createToastManager<ToastData>();

  const toast = ((title: React.ReactNode, options?: ToastOptions) =>
    manager.add(toAddOptions(title, options))) as SonnerToastFn;

  toast.success = (title, options) =>
    manager.add(toAddOptions(title, options, "success"));

  toast.info = (title, options) =>
    manager.add(toAddOptions(title, options, "info"));

  toast.warning = (title, options) =>
    manager.add(toAddOptions(title, options, "warning"));

  toast.error = (title, options) =>
    manager.add(toAddOptions(title, options, "error"));

  toast.loading = (title, options) =>
    manager.add(toAddOptions(title, options, "loading"));

  toast.progress = (id, progress, updates = {}) => {
    manager.update<ToastData>(id, (prev) => {
      const nextType = updates.type ?? "loading";
      const nextTimeout =
        updates.timeout !== undefined
          ? updates.timeout
          : nextType !== "loading"
            ? DEFAULT_DISMISS_TIMEOUT
            : (prev.timeout ?? 0);

      return {
        ...(updates.title !== undefined && { title: updates.title }),
        ...(updates.description !== undefined && {
          description: updates.description,
        }),
        type: nextType,
        timeout: nextTimeout,
        ...(updates.priority !== undefined && { priority: updates.priority }),
        ...(updates.onClose !== undefined && { onClose: updates.onClose }),
        ...(updates.onRemove !== undefined && { onRemove: updates.onRemove }),
        data: mergeToastData(prev.data, updates, progress),
      };
    });
  };

  toast.promise = (promiseValue, messages) =>
    manager.promise(promiseValue, {
      loading: toPromiseUpdateOptions(messages.loading, "loading", 0),
      success: (result) =>
        toPromiseUpdateOptions(
          typeof messages.success === "function"
            ? messages.success(result)
            : messages.success,
          "success",
          DEFAULT_DISMISS_TIMEOUT,
        ),
      error: (err) =>
        toPromiseUpdateOptions(
          typeof messages.error === "function"
            ? messages.error(err)
            : messages.error,
          "error",
          DEFAULT_DISMISS_TIMEOUT,
        ),
    });

  toast.custom = (renderCustom, options) => {
    const base = toAddOptions(undefined, options);
    return manager.add({
      ...base,
      data: {
        ...base.data,
        renderCustom,
      },
    });
  };

  toast.update = (id, updates) => {
    manager.update<ToastData>(id, (prev) => {
      const nextType = updates.type ?? prev.type;
      let nextTimeout = updates.timeout;
      if (nextTimeout === undefined) {
        if (prev.type === "loading" && nextType !== "loading") {
          nextTimeout = DEFAULT_DISMISS_TIMEOUT;
        } else if (prev.type !== "loading" && nextType === "loading") {
          nextTimeout = 0;
        }
      }

      return {
        ...(updates.title !== undefined && { title: updates.title }),
        ...(updates.description !== undefined && {
          description: updates.description,
        }),
        type: nextType,
        ...(nextTimeout !== undefined && { timeout: nextTimeout }),
        ...(updates.priority !== undefined && { priority: updates.priority }),
        ...(updates.onClose !== undefined && { onClose: updates.onClose }),
        ...(updates.onRemove !== undefined && { onRemove: updates.onRemove }),
        data: mergeToastData(prev.data, updates),
      };
    });
  };

  toast.dismiss = (id) => {
    manager.close(id);
  };

  return { toast, toastManager: manager };
}

export const { toast, toastManager } = createSonner();

/* ───────────────────────────────────────────────────────────────────────────
 * UI Components
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ToastStatusIconProps extends React.ComponentProps<"span"> {
  type: ToastType;
  progress?: number | null;
}

export function ToastStatusIcon({
  type,
  progress = null,
  className,
  ...props
}: ToastStatusIconProps) {
  if (type === "default") return null;

  if (type === "loading") {
    if (typeof progress === "number") {
      const clamped = clampProgress(progress) ?? 0;
      return (
        <span
          role="status"
          aria-label={`Loading ${Math.round(clamped)}%`}
          data-slot="toast-status-icon"
          data-type="loading"
          className={cn(
            "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center",
            className,
          )}
          {...props}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
            <circle
              cx="10"
              cy="10"
              r="7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-border-strong"
            />
            <circle
              cx="10"
              cy="10"
              r="7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - clamped}
              className="origin-center -rotate-90 text-primary transition-[stroke-dashoffset] duration-[150ms] ease-linear motion-reduce:transition-none"
            />
          </svg>
        </span>
      );
    }

    return (
      <span
        role="status"
        aria-label="Loading"
        data-slot="toast-status-icon"
        data-type="loading"
        className={cn(
          "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center",
          className,
        )}
        {...props}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4">
          <circle
            cx="10"
            cy="10"
            r="7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-border-strong"
          />
          <circle
            cx="10"
            cy="10"
            r="7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="28 72"
            className="uaru-toast-spin origin-center text-primary"
          />
        </svg>
      </span>
    );
  }

  if (type === "success") {
    return (
      <span
        role="status"
        aria-label="Success"
        data-slot="toast-status-icon"
        data-type="success"
        className={cn(
          "uaru-toast-status-enter inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-700",
          className,
        )}
        {...props}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            className="uaru-toast-check-path"
          />
        </svg>
      </span>
    );
  }

  if (type === "info") {
    return (
      <span
        role="status"
        aria-label="Info"
        data-slot="toast-status-icon"
        data-type="info"
        className={cn(
          "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center text-primary",
          className,
        )}
        {...props}
      >
        <Info className="size-4" aria-hidden="true" />
      </span>
    );
  }

  if (type === "warning") {
    return (
      <span
        role="status"
        aria-label="Warning"
        data-slot="toast-status-icon"
        data-type="warning"
        className={cn(
          "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center text-amber-600",
          className,
        )}
        {...props}
      >
        <TriangleAlert className="size-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      role="status"
      aria-label="Error"
      data-slot="toast-status-icon"
      data-type="error"
      className={cn(
        "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center text-destructive",
        className,
      )}
      {...props}
    >
      <CircleAlert className="size-4" aria-hidden="true" />
    </span>
  );
}

export interface ToastProgressProps
  extends Omit<
    React.ComponentProps<typeof ProgressPrimitive.Root>,
    "value" | "className"
  > {
  type: ToastType;
  progress?: number | null;
  className?: string;
}

export function ToastProgress({
  type,
  progress = null,
  className,
  "aria-label": ariaLabel,
  ...props
}: ToastProgressProps) {
  if (type !== "loading" && type !== "success") return null;

  const progressValue = type === "success" ? 100 : clampProgress(progress);

  return (
    <ProgressPrimitive.Root
      value={progressValue}
      aria-label={ariaLabel ?? "Toast progress"}
      data-slot="toast-progress"
      data-type={type}
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 transition-opacity duration-[220ms] delay-[160ms] ease-[var(--ease-out)]",
        type === "success" ? "opacity-0" : "opacity-100",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Track className="relative h-[2px] w-full overflow-hidden bg-primary/10">
        <ProgressPrimitive.Indicator
          style={
            typeof progressValue === "number"
              ? {
                  width: "100%",
                  transform: `scaleX(${Math.max(0, Math.min(1, progressValue / 100))})`,
                }
              : undefined
          }
          className={cn(
            typeof progressValue === "number"
              ? "h-full origin-left bg-primary transition-transform duration-[150ms] ease-linear motion-reduce:transition-none"
              : "uaru-toast-indeterminate h-full w-[38%] rounded-full bg-primary",
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export interface ToastCardProps {
  toast: ToastPrimitive.Root.ToastObject<ToastData>;
  toastOptions?: ToasterDefaultOptions;
}

export function ToastCard({ toast: toastObj, toastOptions }: ToastCardProps) {
  const { close } = ToastPrimitive.useToastManager();
  const type = normalizeToastType(toastObj.type);
  const progress = toastObj.data?.progress ?? null;
  const action = toastObj.data?.action;
  const cancel = toastObj.data?.cancel;
  const showCloseButton =
    toastObj.data?.closeButton ?? toastOptions?.closeButton ?? true;

  const customIcon =
    toastObj.data?.icon !== undefined
      ? toastObj.data.icon
      : type !== "default"
        ? toastOptions?.icons?.[type]
        : undefined;

  return (
    <div
      data-slot="toast-card"
      data-type={type}
      className={cn(
        "relative flex w-full items-start gap-3 overflow-hidden rounded-md border border-border bg-card p-3.5 text-card-foreground shadow-md data-[type=error]:border-destructive/25",
        toastOptions?.className,
        toastObj.data?.className,
      )}
    >
      {customIcon !== undefined ? (
        customIcon !== null &&
        customIcon !== false && (
          <span className="mt-0.5 shrink-0">{customIcon}</span>
        )
      ) : (
        <ToastStatusIcon type={type} progress={progress} />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {toastObj.title != null && (
          <div className="flex items-baseline justify-between gap-2">
            <ToastPrimitive.Title
              data-slot="toast-title"
              className={cn(
                "text-[13.5px] leading-snug font-medium text-foreground",
                toastOptions?.titleClassName,
              )}
            >
              {toastObj.title}
            </ToastPrimitive.Title>
            {type === "loading" && typeof progress === "number" && (
              <span className="shrink-0 font-mono text-[11.5px] tabular-nums text-primary">
                {Math.round(clampProgress(progress) ?? 0)}%
              </span>
            )}
          </div>
        )}

        {toastObj.description != null && (
          <ToastPrimitive.Description
            data-slot="toast-description"
            className={cn(
              "text-[12.5px] leading-relaxed text-muted-foreground",
              toastOptions?.descriptionClassName,
            )}
          >
            {toastObj.description}
          </ToastPrimitive.Description>
        )}

        {(cancel || action) && (
          <div className="mt-1.5 flex items-center gap-1.5">
            {cancel && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                data-slot="toast-cancel"
                className={toastOptions?.cancelClassName}
                onClick={(e) => {
                  cancel.onClick(e);
                  if (!e.defaultPrevented) {
                    close(toastObj.id);
                  }
                }}
              >
                {cancel.label}
              </Button>
            )}
            {action && (
              <Button
                type="button"
                variant="outline"
                size="xs"
                data-slot="toast-action"
                className={toastOptions?.actionClassName}
                onClick={(e) => {
                  action.onClick(e);
                  if (!e.defaultPrevented) {
                    close(toastObj.id);
                  }
                }}
              >
                {action.label}
              </Button>
            )}
          </div>
        )}
      </div>

      {showCloseButton && (
        <ToastPrimitive.Close
          data-slot="toast-close"
          aria-label="Close notification"
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              className="size-6 -mr-1 -mt-0.5 shrink-0 rounded-[6px] text-muted-foreground hover:text-foreground"
            />
          }
        >
          <X className="size-3.5" aria-hidden="true" />
        </ToastPrimitive.Close>
      )}

      <ToastProgress type={type} progress={progress} />
    </div>
  );
}

const VIEWPORT_POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "fixed top-4 left-4 sm:top-6 sm:left-6",
  "top-center": "fixed top-4 left-1/2 -translate-x-1/2 sm:top-6",
  "top-right": "fixed top-4 right-4 sm:top-6 sm:right-6",
  "bottom-left": "fixed bottom-4 left-4 sm:bottom-6 sm:left-6",
  "bottom-center": "fixed bottom-4 left-1/2 -translate-x-1/2 sm:bottom-6",
  "bottom-right": "fixed bottom-4 right-4 sm:bottom-6 sm:right-6",
};

const SWIPE_DIRECTIONS: Record<
  ToastPosition,
  ("up" | "down" | "left" | "right")[]
> = {
  "top-left": ["up", "left"],
  "top-center": ["up"],
  "top-right": ["up", "right"],
  "bottom-left": ["down", "left"],
  "bottom-center": ["down"],
  "bottom-right": ["down", "right"],
};

function ToastList({
  position,
  toastOptions,
  renderToast,
}: {
  position: ToastPosition;
  toastOptions?: ToasterDefaultOptions;
  renderToast?: (
    toast: ToastPrimitive.Root.ToastObject<ToastData>,
  ) => React.ReactNode;
}) {
  const { toasts } = ToastPrimitive.useToastManager<ToastData>();
  const placement = position.startsWith("top") ? "top" : "bottom";
  const swipeDirection = SWIPE_DIRECTIONS[position];

  return (
    <>
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          toast={t}
          swipeDirection={swipeDirection}
          data-placement={placement}
          className="uaru-toast-root"
        >
          <ToastPrimitive.Content className="uaru-toast-content">
            {t.data?.renderCustom
              ? t.data.renderCustom(t)
              : renderToast
                ? renderToast(t)
                : <ToastCard toast={t} toastOptions={toastOptions} />}
          </ToastPrimitive.Content>
        </ToastPrimitive.Root>
      ))}
    </>
  );
}

export function Toaster({
  position = "bottom-right",
  limit = 4,
  timeout,
  manager = toastManager,
  toastOptions,
  renderToast,
  className,
}: ToasterProps) {
  const resolvedTimeout =
    timeout ?? toastOptions?.timeout ?? DEFAULT_DISMISS_TIMEOUT;

  return (
    <ToastPrimitive.Provider
      timeout={resolvedTimeout}
      limit={limit}
      toastManager={manager}
    >
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          data-slot="toaster"
          data-position={position}
          className={cn(
            "z-50 flex w-[calc(100%-2rem)] max-w-[380px] flex-col outline-none",
            VIEWPORT_POSITION_CLASSES[position],
            className,
          )}
        >
          <ToastList
            position={position}
            toastOptions={toastOptions}
            renderToast={renderToast}
          />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
