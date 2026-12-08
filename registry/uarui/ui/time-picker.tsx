"use client";

import { Clock3 } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type TimePickerFormat = "24h" | "12h";

export interface TimePickerLabels {
  hours: string;
  minutes: string;
  seconds: string;
  now: string;
  clear: string;
  done: string;
  showSeconds: string;
  hideSeconds: string;
  dialogTitle: string;
  openPicker: string;
}

const DEFAULT_LABELS: TimePickerLabels = {
  hours: "Hr",
  minutes: "Min",
  seconds: "Sec",
  now: "Now",
  clear: "Clear",
  done: "Done",
  showSeconds: "+ sec",
  hideSeconds: "Hide sec",
  dialogTitle: "Select time",
  openPicker: "Open time picker",
};

export interface TimePickerProps {
  /** Canonical 24-hour time string ("HH:MM" or "HH:MM:SS") or empty. */
  value?: string | null;
  /** Emits canonical 24-hour time string (or "" when cleared). */
  onChange?: (value: string) => void;
  /** Visual display format ("24h" or "12h"). Emitted values remain 24h. */
  format?: TimePickerFormat;
  /** Allows toggling a seconds column and segment inside the picker. */
  allowSeconds?: boolean;
  /** Always format non-empty emitted values as "HH:MM:SS". */
  includeSeconds?: boolean;
  /** Step interval in minutes for the minute scroll column. */
  minuteStep?: number;
  /** Placeholder when empty (e.g. "--:--" or a text status like "Unassigned"). */
  placeholder?: string;
  /** Optional IANA timezone used by the "Now" quick action. */
  timeZone?: string;
  /** Shows a clear button inside the picker footer when a value is set. */
  clearable?: boolean;
  status?: "default" | "error" | "warning" | "success";
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  labels?: Partial<TimePickerLabels>;
}

interface ParsedTime {
  hours: number;
  minutes: number;
  seconds: number;
}

type SegmentKind = "hour" | "minute" | "second";

const MOBILE_QUERY = "(max-width: 639px)";

function subscribeMedia(cb: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getIsMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function useIsMobile() {
  return React.useSyncExternalStore(
    subscribeMedia,
    getIsMobileSnapshot,
    () => false,
  );
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function parseTimeValue(raw?: string | null): ParsedTime | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3] ?? "0");
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    Number.isNaN(seconds) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59 ||
    seconds < 0 ||
    seconds > 59
  ) {
    return null;
  }
  return { hours, minutes, seconds };
}

function to12Hour(h24: number): { hour12: number; period: "AM" | "PM" } {
  const period = h24 >= 12 ? "PM" : "AM";
  const mod = h24 % 12;
  return { hour12: mod === 0 ? 12 : mod, period };
}

function to24Hour(hour12: number, period: "AM" | "PM"): number {
  const clamped = ((hour12 - 1 + 12) % 12) + 1;
  if (period === "AM") return clamped === 12 ? 0 : clamped;
  return clamped === 12 ? 12 : clamped + 12;
}

function formatEmitValue(
  time: ParsedTime,
  emitSeconds: boolean,
): string {
  return emitSeconds
    ? `${pad2(time.hours)}:${pad2(time.minutes)}:${pad2(time.seconds)}`
    : `${pad2(time.hours)}:${pad2(time.minutes)}`;
}

function formatDisplayTime(
  time: ParsedTime,
  format: TimePickerFormat,
  showSeconds: boolean,
): string {
  const secSuffix = showSeconds ? `:${pad2(time.seconds)}` : "";
  if (format === "12h") {
    const { hour12, period } = to12Hour(time.hours);
    return `${pad2(hour12)}:${pad2(time.minutes)}${secSuffix} ${period}`;
  }
  return `${pad2(time.hours)}:${pad2(time.minutes)}${secSuffix}`;
}

function getNowInTimeZone(timeZone?: string): ParsedTime {
  const now = new Date();
  if (!timeZone) {
    return {
      hours: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
    };
  }
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
    const getPart = (type: string) =>
      Number(parts.find((p) => p.type === type)?.value ?? "0");
    const h = getPart("hour") % 24;
    const m = getPart("minute") % 60;
    const s = getPart("second") % 60;
    return { hours: h, minutes: m, seconds: s };
  } catch {
    return {
      hours: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
    };
  }
}

interface TimeColumnProps {
  label: string;
  options: number[];
  selectedValue: number;
  onSelect: (value: number) => void;
  rowHeight: number;
  isOpen: boolean;
}

function TimeColumn({
  label,
  options,
  selectedValue,
  onSelect,
  rowHeight,
  isOpen,
}: TimeColumnProps) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const lockRef = React.useRef(false);
  const settleTimerRef = React.useRef<number | null>(null);
  const unlockTimerRef = React.useRef<number | null>(null);

  const visibleRows = 5;
  const containerHeight = visibleRows * rowHeight;
  const spacerHeight = 2 * rowHeight;

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt === selectedValue),
  );

  React.useLayoutEffect(() => {
    if (!isOpen) return;
    const el = scrollRef.current;
    if (!el) return;
    const targetTop = selectedIndex * rowHeight;
    lockRef.current = true;
    const applyScroll = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = targetTop;
      }
    };
    applyScroll();
    const raf = window.requestAnimationFrame(() => {
      applyScroll();
      window.requestAnimationFrame(applyScroll);
    });
    const recheck = window.setTimeout(applyScroll, 45);
    const id = window.setTimeout(() => {
      lockRef.current = false;
    }, 220);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(recheck);
      window.clearTimeout(id);
    };
  }, [isOpen, selectedIndex, rowHeight]);

  React.useEffect(() => {
    return () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    };
  }, []);

  function handleOptionClick(opt: number, idx: number) {
    const el = scrollRef.current;
    if (el) {
      lockRef.current = true;
      el.scrollTo({ top: idx * rowHeight, behavior: "smooth" });
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = window.setTimeout(() => {
        lockRef.current = false;
      }, 260);
    }
    onSelect(opt);
  }

  function handleScroll() {
    if (lockRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      if (!scrollRef.current || lockRef.current) return;
      const idx = Math.max(
        0,
        Math.min(
          options.length - 1,
          Math.round(scrollRef.current.scrollTop / rowHeight),
        ),
      );
      const nextVal = options[idx];
      if (nextVal !== undefined && nextVal !== selectedValue) {
        onSelect(nextVal);
      }
    }, 90);
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-mono text-[10.5px] font-medium tracking-[0.04em] uppercase text-muted-foreground">
        {label}
      </span>
      <div className="relative w-14 sm:w-[52px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 rounded-sm border border-primary/25 bg-primary/[0.06]"
          style={{ height: rowHeight }}
        />
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative z-20 snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ height: containerHeight }}
        >
          <div style={{ height: spacerHeight }} aria-hidden="true" />
          {options.map((opt, idx) => {
            const isSelected = opt === selectedValue;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleOptionClick(opt, idx)}
                style={{ height: rowHeight }}
                className={cn(
                  "flex w-full snap-center items-center justify-center rounded-sm font-mono text-[14px] transition-colors tabular-nums cursor-pointer",
                  isSelected
                    ? "font-semibold text-primary"
                    : "text-foreground/75 hover:bg-surface/70 hover:text-foreground",
                )}
              >
                {pad2(opt)}
              </button>
            );
          })}
          <div style={{ height: spacerHeight }} aria-hidden="true" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-6 bg-gradient-to-b from-popover to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-6 bg-gradient-to-t from-popover to-transparent"
        />
      </div>
    </div>
  );
}

interface TimePickerPanelProps {
  activeTime: ParsedTime;
  hasValue: boolean;
  format: TimePickerFormat;
  allowSeconds: boolean;
  showSecondsColumn: boolean;
  onToggleSeconds: () => void;
  minuteStep: number;
  clearable: boolean;
  isMobile: boolean;
  isOpen: boolean;
  labels: TimePickerLabels;
  onSelectTime: (next: ParsedTime, preserveSeconds?: boolean) => void;
  onNow: () => void;
  onClear: () => void;
  onDone: () => void;
}

function TimePickerPanel({
  activeTime,
  hasValue,
  format,
  allowSeconds,
  showSecondsColumn,
  onToggleSeconds,
  minuteStep,
  clearable,
  isMobile,
  isOpen,
  labels,
  onSelectTime,
  onNow,
  onClear,
  onDone,
}: TimePickerPanelProps) {
  const rowHeight = isMobile ? 44 : 36;
  const { hour12, period } = to12Hour(activeTime.hours);

  const hourOptions = React.useMemo(
    () =>
      format === "12h"
        ? Array.from({ length: 12 }, (_, i) => i + 1)
        : Array.from({ length: 24 }, (_, i) => i),
    [format],
  );

  const minuteOptions = React.useMemo(() => {
    const step = Math.max(1, Math.min(30, minuteStep));
    const list: number[] = [];
    for (let m = 0; m < 60; m += step) {
      list.push(m);
    }
    if (!list.includes(activeTime.minutes)) {
      list.push(activeTime.minutes);
      list.sort((a, b) => a - b);
    }
    return list;
  }, [minuteStep, activeTime.minutes]);

  const secondOptions = React.useMemo(
    () => Array.from({ length: 60 }, (_, i) => i),
    [],
  );

  const displayPreview = formatDisplayTime(
    activeTime,
    format,
    showSecondsColumn || activeTime.seconds !== 0,
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Header Preview + AM/PM + Seconds Toggle */}
      <div className="flex items-center justify-between gap-3 border-b border-border pb-2.5">
        <span className="font-mono text-[20px] font-medium tracking-[-0.03em] text-foreground tabular-nums">
          {displayPreview}
        </span>

        <div className="flex items-center gap-1.5">
          {format === "12h" ? (
            <div className="inline-flex rounded-sm border border-border bg-surface p-0.5">
              {(["AM", "PM"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() =>
                    onSelectTime({
                      ...activeTime,
                      hours: to24Hour(hour12, p),
                    })
                  }
                  className={cn(
                    "rounded-[6px] px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                    period === p
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          ) : null}

          {allowSeconds ? (
            <Button
              type="button"
              variant={showSecondsColumn ? "secondary" : "ghost"}
              size="xs"
              onClick={onToggleSeconds}
              className="h-7 px-2 font-mono text-[11px]"
            >
              {showSecondsColumn ? labels.hideSeconds : labels.showSeconds}
            </Button>
          ) : null}
        </div>
      </div>

      {/* Scroll-Snap Drum Columns */}
      <div className="flex items-center justify-center gap-2">
        <TimeColumn
          label={labels.hours}
          options={hourOptions}
          selectedValue={format === "12h" ? hour12 : activeTime.hours}
          onSelect={(val) => {
            const nextH24 =
              format === "12h" ? to24Hour(val, period) : val;
            onSelectTime({ ...activeTime, hours: nextH24 });
          }}
          rowHeight={rowHeight}
          isOpen={isOpen}
        />

        <span
          aria-hidden="true"
          className="pt-4 font-mono text-[18px] font-medium text-muted-foreground"
        >
          :
        </span>

        <TimeColumn
          label={labels.minutes}
          options={minuteOptions}
          selectedValue={activeTime.minutes}
          onSelect={(val) =>
            onSelectTime({ ...activeTime, minutes: val })
          }
          rowHeight={rowHeight}
          isOpen={isOpen}
        />

        {showSecondsColumn ? (
          <>
            <span
              aria-hidden="true"
              className="pt-4 font-mono text-[18px] font-medium text-muted-foreground"
            >
              :
            </span>
            <TimeColumn
              label={labels.seconds}
              options={secondOptions}
              selectedValue={activeTime.seconds}
              onSelect={(val) =>
                onSelectTime({ ...activeTime, seconds: val }, true)
              }
              rowHeight={rowHeight}
              isOpen={isOpen}
            />
          </>
        ) : null}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-2 border-t border-border pt-2.5">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onNow}
            className="text-primary hover:text-primary"
          >
            {labels.now}
          </Button>
          {clearable && hasValue ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onClear}
              className="text-muted-foreground"
            >
              {labels.clear}
            </Button>
          ) : null}
        </div>

        <Button type="button" size="sm" onClick={onDone} className="h-8 px-3.5 text-[13px]">
          {labels.done}
        </Button>
      </div>
    </div>
  );
}

function TimePicker({
  value,
  onChange,
  format = "24h",
  allowSeconds = false,
  includeSeconds = false,
  minuteStep = 1,
  placeholder = "--:--",
  timeZone,
  clearable = false,
  status = "default",
  "aria-invalid": ariaInvalid,
  id,
  name,
  disabled = false,
  required = false,
  className,
  labels: customLabels,
}: TimePickerProps) {
  const resolvedAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);
  const effectiveStatus =
    status !== "default"
      ? status
      : resolvedAriaInvalid === true || resolvedAriaInvalid === "true"
        ? "error"
        : "default";
  const dataStatus = effectiveStatus !== "default" ? effectiveStatus : undefined;
  const labels = React.useMemo(
    () => ({ ...DEFAULT_LABELS, ...customLabels }),
    [customLabels],
  );
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const [secondsExpanded, setSecondsExpanded] = React.useState(false);
  const [typingState, setTypingState] = React.useState<{
    segment: SegmentKind;
    raw: string;
  } | null>(null);
  const typingStateRef = React.useRef<{
    segment: SegmentKind;
    raw: string;
  } | null>(null);

  function updateTypingState(
    next:
      | { segment: SegmentKind; raw: string }
      | null
      | ((
          prev: { segment: SegmentKind; raw: string } | null,
        ) => { segment: SegmentKind; raw: string } | null),
  ) {
    const resolved =
      typeof next === "function" ? next(typingStateRef.current) : next;
    typingStateRef.current = resolved;
    setTypingState(resolved);
  }

  const hourRef = React.useRef<HTMLInputElement | null>(null);
  const minRef = React.useRef<HTMLInputElement | null>(null);
  const secRef = React.useRef<HTMLInputElement | null>(null);

  const parsed = React.useMemo(() => parseTimeValue(value), [value]);
  const latestTimeRef = React.useRef<ParsedTime | null>(parsed);
  React.useLayoutEffect(() => {
    latestTimeRef.current = parsed;
  }, [parsed]);

  const hasValue = parsed !== null;
  const activeTime: ParsedTime = parsed ?? { hours: 8, minutes: 0, seconds: 0 };

  const hasNonZeroSeconds = Boolean(parsed && parsed.seconds !== 0);
  const showSecondsInline =
    (includeSeconds && !allowSeconds) ||
    secondsExpanded ||
    hasNonZeroSeconds;
  const showSecondsColumn = allowSeconds
    ? secondsExpanded || hasNonZeroSeconds
    : includeSeconds;

  const isCustomTextPlaceholder =
    !hasValue && Boolean(placeholder) && !/^[-:\s]+$/.test(placeholder);

  function emitTime(next: ParsedTime, forceSeconds = false) {
    latestTimeRef.current = next;
    const emitSeconds =
      includeSeconds ||
      forceSeconds ||
      secondsExpanded ||
      next.seconds !== 0;
    onChange?.(formatEmitValue(next, emitSeconds));
  }

  function handleOpenChange(nextOpen: boolean) {
    if (disabled) return;
    setOpen(nextOpen);
  }

  function focusSegment(seg: SegmentKind) {
    if (seg === "hour") hourRef.current?.focus();
    else if (seg === "minute") minRef.current?.focus();
    else secRef.current?.focus();
  }

  function stepSegment(seg: SegmentKind, delta: 1 | -1) {
    const base = latestTimeRef.current ?? parsed ?? {
      hours: 8,
      minutes: 0,
      seconds: 0,
    };
    if (seg === "hour") {
      if (format === "12h") {
        const { hour12, period } = to12Hour(base.hours);
        const next12 = ((hour12 - 1 + delta + 12) % 12) + 1;
        emitTime({ ...base, hours: to24Hour(next12, period) });
      } else {
        const next24 = (base.hours + delta + 24) % 24;
        emitTime({ ...base, hours: next24 });
      }
      return;
    }
    if (seg === "minute") {
      const nextMin = (base.minutes + delta + 60) % 60;
      emitTime({ ...base, minutes: nextMin });
      return;
    }
    const nextSec = (base.seconds + delta + 60) % 60;
    emitTime({ ...base, seconds: nextSec }, true);
  }

  function commitSegmentNumber(seg: SegmentKind, num: number) {
    const base = latestTimeRef.current ?? parsed ?? {
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
    if (seg === "hour") {
      if (format === "12h") {
        const { period } = to12Hour(base.hours);
        const clamped = Math.max(1, Math.min(12, num));
        emitTime({ ...base, hours: to24Hour(clamped, period) });
      } else {
        const clamped = Math.max(0, Math.min(23, num));
        emitTime({ ...base, hours: clamped });
      }
      return;
    }
    if (seg === "minute") {
      emitTime({ ...base, minutes: Math.max(0, Math.min(59, num)) });
      return;
    }
    emitTime({ ...base, seconds: Math.max(0, Math.min(59, num)) }, true);
  }

  function handleSegmentKeyDown(
    seg: SegmentKind,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (disabled) return;
    if (e.ctrlKey || e.metaKey) return;

    if (e.altKey && e.key === "ArrowDown") {
      e.preventDefault();
      handleOpenChange(true);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      updateTypingState(null);
      stepSegment(seg, 1);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      updateTypingState(null);
      stepSegment(seg, -1);
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      updateTypingState(null);
      if (seg === "second") focusSegment("minute");
      else if (seg === "minute") focusSegment("hour");
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      updateTypingState(null);
      if (seg === "hour") focusSegment("minute");
      else if (seg === "minute" && showSecondsInline) focusSegment("second");
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      if (typingStateRef.current && typingStateRef.current.segment === seg) {
        updateTypingState(null);
        return;
      }
      if (seg === "second") focusSegment("minute");
      else if (seg === "minute") focusSegment("hour");
      return;
    }

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      const digit = Number(e.key);
      const prevRaw =
        typingStateRef.current && typingStateRef.current.segment === seg
          ? typingStateRef.current.raw
          : "";

      if (seg === "hour") {
        if (prevRaw === "") {
          const threshold = format === "12h" ? 2 : 3;
          if (digit >= threshold) {
            commitSegmentNumber("hour", digit);
            updateTypingState(null);
            queueMicrotask(() => focusSegment("minute"));
          } else {
            updateTypingState({ segment: "hour", raw: e.key });
          }
        } else {
          const twoDigits = Number(`${prevRaw}${e.key}`);
          if (format === "12h") {
            const finalVal =
              twoDigits >= 1 && twoDigits <= 12
                ? twoDigits
                : twoDigits === 0
                  ? 12
                  : Math.max(1, digit);
            commitSegmentNumber("hour", finalVal);
          } else {
            const finalVal = twoDigits <= 23 ? twoDigits : digit;
            commitSegmentNumber("hour", finalVal);
          }
          updateTypingState(null);
          queueMicrotask(() => focusSegment("minute"));
        }
        return;
      }

      if (prevRaw === "") {
        if (digit >= 6) {
          commitSegmentNumber(seg, digit);
          updateTypingState(null);
          if (seg === "minute" && showSecondsInline) {
            queueMicrotask(() => focusSegment("second"));
          }
        } else {
          updateTypingState({ segment: seg, raw: e.key });
        }
      } else {
        const twoDigits = Number(`${prevRaw}${e.key}`);
        commitSegmentNumber(seg, twoDigits);
        updateTypingState(null);
        if (seg === "minute" && showSecondsInline) {
          queueMicrotask(() => focusSegment("second"));
        }
      }
    }
  }

  function handleSegmentPaste(
    seg: SegmentKind,
    e: React.ClipboardEvent<HTMLInputElement>,
  ) {
    if (disabled) return;
    const text = e.clipboardData.getData("text");
    const digits = text.replace(/\D/g, "");
    if (!digits) return;
    e.preventDefault();
    const base = latestTimeRef.current ?? parsed ?? {
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
    if (digits.length >= 4) {
      const hh = Number(digits.slice(0, 2));
      const mm = Number(digits.slice(2, 4));
      const ss = digits.length >= 6 ? Number(digits.slice(4, 6)) : base.seconds;
      const hours24 =
        format === "12h"
          ? to24Hour(Math.max(1, Math.min(12, hh)), to12Hour(base.hours).period)
          : Math.min(23, hh);
      updateTypingState(null);
      emitTime(
        {
          hours: hours24,
          minutes: Math.min(59, mm),
          seconds: Math.min(59, ss),
        },
        digits.length >= 6,
      );
      return;
    }
    const val = Number(digits.slice(0, 2));
    updateTypingState(null);
    commitSegmentNumber(seg, val);
  }

  function handleSegmentBlur(seg: SegmentKind) {
    const current = typingStateRef.current;
    if (current && current.segment === seg && current.raw !== "") {
      commitSegmentNumber(seg, Number(current.raw));
    }
    updateTypingState((prev) => (prev?.segment === seg ? null : prev));
  }

  function handleTogglePeriod() {
    if (disabled) return;
    const base = parsed ?? { hours: 8, minutes: 0, seconds: 0 };
    const { hour12, period } = to12Hour(base.hours);
    const nextPeriod = period === "AM" ? "PM" : "AM";
    emitTime({ ...base, hours: to24Hour(hour12, nextPeriod) });
  }

  function getSegmentDisplay(seg: SegmentKind): string {
    if (typingState && typingState.segment === seg) {
      return typingState.raw;
    }
    if (!parsed) return "";
    if (seg === "hour") {
      return format === "12h"
        ? pad2(to12Hour(parsed.hours).hour12)
        : pad2(parsed.hours);
    }
    if (seg === "minute") return pad2(parsed.minutes);
    return pad2(parsed.seconds);
  }

  const periodDisplay = parsed ? to12Hour(parsed.hours).period : "AM";

  const fieldFrameClass = cn(
    "flex h-[44px] w-full min-w-0 items-center justify-between gap-1 rounded-sm border border-input bg-background px-2.5 text-foreground transition-colors duration-[180ms] ease-uaru hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-within:border-destructive aria-invalid:focus-within:ring-2 aria-invalid:focus-within:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:hover:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20",
    disabled && "cursor-not-allowed opacity-50 pointer-events-none",
    className,
  );

  const panelElement = (
    <TimePickerPanel
      activeTime={activeTime}
      hasValue={hasValue}
      format={format}
      allowSeconds={allowSeconds}
      showSecondsColumn={showSecondsColumn}
      onToggleSeconds={() => setSecondsExpanded((v) => !v)}
      minuteStep={minuteStep}
      clearable={clearable}
      isMobile={isMobile}
      isOpen={open}
      labels={labels}
      onSelectTime={(next, preserveSeconds) => emitTime(next, preserveSeconds)}
      onNow={() => {
        const now = getNowInTimeZone(timeZone);
        if (!includeSeconds && !showSecondsColumn) {
          emitTime({ ...now, seconds: 0 });
        } else {
          emitTime(now, true);
        }
      }}
      onClear={() => {
        onChange?.("");
        setOpen(false);
      }}
      onDone={() => {
        if (!hasValue) {
          emitTime(activeTime);
        }
        setOpen(false);
      }}
    />
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <div
          data-slot="time-picker"
          data-status={dataStatus}
          aria-invalid={resolvedAriaInvalid}
          className="w-full"
        >
          {name ? (
            <input
              type="hidden"
              name={name}
              value={value ?? ""}
              required={required}
            />
          ) : null}
          <SheetTrigger
            render={
              <button
                id={id}
                type="button"
                disabled={disabled}
                data-status={dataStatus}
                className={cn(
                  fieldFrameClass,
                  "text-left outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 data-[status=error]:focus-visible:border-destructive data-[status=error]:focus-visible:ring-destructive/20 data-[status=warning]:focus-visible:border-amber-600 data-[status=warning]:focus-visible:ring-amber-500/20 data-[status=success]:focus-visible:border-emerald-700 data-[status=success]:focus-visible:ring-emerald-600/20",
                )}
              />
            }
          >
            <span
              className={cn(
                "truncate font-mono text-[13.5px] tabular-nums",
                !hasValue && "text-muted-foreground/70",
              )}
            >
              {parsed
                ? formatDisplayTime(parsed, format, showSecondsInline)
                : placeholder}
            </span>
            <Clock3 className="size-4 shrink-0 text-muted-foreground" />
          </SheetTrigger>
        </div>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="z-[60] rounded-t-2xl border-t border-border p-4 pb-6"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-1 h-1 w-10 rounded-full bg-border"
          />
          <SheetTitle className="sr-only">{labels.dialogTitle}</SheetTitle>
          {panelElement}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <div
        data-slot="time-picker"
        data-status={dataStatus}
        aria-invalid={resolvedAriaInvalid}
        aria-disabled={disabled || undefined}
        className={fieldFrameClass}
      >
        {name ? (
          <input
            type="hidden"
            name={name}
            value={value ?? ""}
            required={required}
          />
        ) : null}

        {isCustomTextPlaceholder ? (
          <PopoverTrigger
            render={
              <button
                id={id}
                type="button"
                disabled={disabled}
                className="flex flex-1 items-center justify-between gap-2 text-left outline-none cursor-pointer"
              />
            }
          >
            <span className="truncate font-mono text-[13px] text-muted-foreground/80">
              {placeholder}
            </span>
            <Clock3 className="size-3.5 shrink-0 text-muted-foreground" />
          </PopoverTrigger>
        ) : (
          <>
            <div className="flex min-w-0 flex-1 items-center font-mono text-[13.5px] tabular-nums">
              <input
                ref={hourRef}
                id={id}
                type="text"
                readOnly
                role="spinbutton"
                inputMode="numeric"
                autoComplete="off"
                disabled={disabled}
                aria-label={labels.hours}
                aria-invalid={resolvedAriaInvalid}
                aria-valuemin={format === "12h" ? 1 : 0}
                aria-valuemax={format === "12h" ? 12 : 23}
                aria-valuenow={
                  parsed
                    ? format === "12h"
                      ? to12Hour(parsed.hours).hour12
                      : parsed.hours
                    : undefined
                }
                placeholder="--"
                value={getSegmentDisplay("hour")}
                onPaste={(e) => handleSegmentPaste("hour", e)}
                onKeyDown={(e) => handleSegmentKeyDown("hour", e)}
                onBlur={() => handleSegmentBlur("hour")}
                className="w-[2.2ch] cursor-default select-none rounded-[3px] bg-transparent text-center text-foreground caret-transparent outline-none placeholder:text-muted-foreground/60 focus:bg-primary/10 focus:text-primary"
              />
              <span
                aria-hidden="true"
                className="select-none text-muted-foreground"
              >
                :
              </span>
              <input
                ref={minRef}
                type="text"
                readOnly
                role="spinbutton"
                inputMode="numeric"
                autoComplete="off"
                disabled={disabled}
                aria-label={labels.minutes}
                aria-invalid={resolvedAriaInvalid}
                aria-valuemin={0}
                aria-valuemax={59}
                aria-valuenow={parsed ? parsed.minutes : undefined}
                placeholder="--"
                value={getSegmentDisplay("minute")}
                onPaste={(e) => handleSegmentPaste("minute", e)}
                onKeyDown={(e) => handleSegmentKeyDown("minute", e)}
                onBlur={() => handleSegmentBlur("minute")}
                className="w-[2.2ch] cursor-default select-none rounded-[3px] bg-transparent text-center text-foreground caret-transparent outline-none placeholder:text-muted-foreground/60 focus:bg-primary/10 focus:text-primary"
              />
              {showSecondsInline ? (
                <>
                  <span
                    aria-hidden="true"
                    className="select-none text-muted-foreground"
                  >
                    :
                  </span>
                  <input
                    ref={secRef}
                    type="text"
                    readOnly
                    role="spinbutton"
                    inputMode="numeric"
                    autoComplete="off"
                    disabled={disabled}
                    aria-label={labels.seconds}
                    aria-invalid={resolvedAriaInvalid}
                    aria-valuemin={0}
                    aria-valuemax={59}
                    aria-valuenow={parsed ? parsed.seconds : undefined}
                    placeholder="--"
                    value={getSegmentDisplay("second")}
                    onPaste={(e) => handleSegmentPaste("second", e)}
                    onKeyDown={(e) => handleSegmentKeyDown("second", e)}
                    onBlur={() => handleSegmentBlur("second")}
                    className="w-[2.2ch] cursor-default select-none rounded-[3px] bg-transparent text-center text-foreground caret-transparent outline-none placeholder:text-muted-foreground/60 focus:bg-primary/10 focus:text-primary"
                  />
                </>
              ) : null}

              {format === "12h" ? (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={handleTogglePeriod}
                  onKeyDown={(e) => {
                    if (
                      e.key === "ArrowUp" ||
                      e.key === "ArrowDown" ||
                      e.key === " "
                    ) {
                      e.preventDefault();
                      handleTogglePeriod();
                    } else if (e.key.toLowerCase() === "a") {
                      e.preventDefault();
                      const base = parsed ?? {
                        hours: 8,
                        minutes: 0,
                        seconds: 0,
                      };
                      const { hour12 } = to12Hour(base.hours);
                      emitTime({ ...base, hours: to24Hour(hour12, "AM") });
                    } else if (e.key.toLowerCase() === "p") {
                      e.preventDefault();
                      const base = parsed ?? {
                        hours: 8,
                        minutes: 0,
                        seconds: 0,
                      };
                      const { hour12 } = to12Hour(base.hours);
                      emitTime({ ...base, hours: to24Hour(hour12, "PM") });
                    }
                  }}
                  className={cn(
                    "ml-1 rounded-[3px] px-1 py-0.5 text-[11px] font-medium transition-colors hover:bg-surface cursor-pointer",
                    hasValue ? "text-foreground" : "text-muted-foreground/70",
                  )}
                >
                  {periodDisplay}
                </button>
              ) : null}
            </div>

            <PopoverTrigger
              render={
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={labels.openPicker}
                  className="inline-flex size-6 shrink-0 items-center justify-center rounded-[6px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground cursor-pointer"
                />
              }
            >
              <Clock3 className="size-3.5" />
            </PopoverTrigger>
          </>
        )}
      </div>
      <PopoverContent
        align="end"
        sideOffset={6}
        className="z-[60] w-auto min-w-[236px] p-3"
      >
        {panelElement}
      </PopoverContent>
    </Popover>
  );
}

export { TimePicker };
