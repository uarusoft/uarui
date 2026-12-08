"use client";

import { CalendarRange, X } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  DateCalendar,
  type DateConstraints,
  type DateDisplayFormat,
  type DateRangeValue,
  type FormatDisplayDateOptions,
  type WeekStartDay,
  clampIsoDate,
  formatDisplayDate,
  formatDisplayDateRange,
  getTodayIso,
  isIsoDateDisabled,
  parseIsoDate,
} from "@/components/ui/date-picker";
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

export interface DateRangePreset {
  label: string;
  value: DateRangeValue | (() => DateRangeValue);
}

export interface DateRangePickerLabels {
  startDate: string;
  endDate: string;
  selectEndDate: string;
  clear: string;
  apply: string;
  done: string;
  presets: string;
  openPicker: string;
  dialogTitle: string;
  daysCount: (count: number) => string;
}

const DEFAULT_LABELS: DateRangePickerLabels = {
  startDate: "Start date",
  endDate: "End date",
  selectEndDate: "Select end date",
  clear: "Clear",
  apply: "Apply",
  done: "Done",
  presets: "Presets",
  openPicker: "Open date range picker",
  dialogTitle: "Select date range",
  daysCount: (count: number) => (count === 1 ? "1 day" : `${count} days`),
};

export interface DateRangePickerProps extends DateConstraints {
  value?: DateRangeValue | null;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
  format?: DateDisplayFormat;
  formatOptions?: Intl.DateTimeFormatOptions;
  locale?: string;
  weekStartsOn?: WeekStartDay;
  highlightedDates?: readonly string[] | ReadonlySet<string>;
  fromYear?: number;
  toYear?: number;
  minDays?: number;
  maxDays?: number;
  numberOfMonths?: 1 | 2;
  presets?: DateRangePreset[];
  clearable?: boolean;
  placeholder?: string;
  status?: "default" | "error" | "warning" | "success";
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  labels?: Partial<DateRangePickerLabels>;
}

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

function normalizeRange(raw?: DateRangeValue | null): DateRangeValue {
  if (!raw) return { from: "", to: "" };
  const from = parseIsoDate(raw.from) ? raw.from : "";
  const to = parseIsoDate(raw.to) ? raw.to : "";
  if (from && to && from > to) {
    return { from: to, to: from };
  }
  return { from, to };
}

function daysBetweenIso(startIso: string, endIso: string): number {
  const a = parseIsoDate(startIso);
  const b = parseIsoDate(endIso);
  if (!a || !b) return 0;
  const msA = Date.UTC(a.year, a.month - 1, a.day);
  const msB = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((msB - msA) / 86_400_000);
}

function DateRangePicker({
  value,
  defaultValue,
  onChange,
  format,
  formatOptions,
  locale = "en-US",
  weekStartsOn,
  minDate,
  maxDate,
  activeDates,
  highlightedDates,
  disabledDates,
  fromYear = 1940,
  toYear = 2050,
  minDays,
  maxDays,
  numberOfMonths = 2,
  presets,
  clearable = true,
  placeholder = "Select date range",
  status = "default",
  "aria-invalid": ariaInvalid,
  id,
  name,
  disabled = false,
  required = false,
  className,
  labels: customLabels,
}: DateRangePickerProps) {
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
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = React.useState<DateRangeValue>(() =>
    normalizeRange(defaultValue),
  );
  const currentValue = React.useMemo(
    () => (isControlled ? normalizeRange(value) : internalValue),
    [isControlled, value, internalValue],
  );

  const hasFullValue = Boolean(currentValue.from && currentValue.to);
  const hasAnyValue = Boolean(currentValue.from || currentValue.to);

  const [open, setOpen] = React.useState(false);
  const [draftRange, setDraftRange] = React.useState<DateRangeValue>(currentValue);
  const [hoverDate, setHoverDate] = React.useState<string | null>(null);
  const [calendarMonth, setCalendarMonth] = React.useState<string>(() => {
    const baseIso =
      currentValue.from ||
      currentValue.to ||
      clampIsoDate(getTodayIso(), minDate, maxDate);
    const parsed = parseIsoDate(baseIso)!;
    const clampedYear = Math.max(fromYear, Math.min(toYear, parsed.year));
    return `${String(clampedYear).padStart(4, "0")}-${String(parsed.month).padStart(2, "0")}`;
  });

  function commitValue(next: DateRangeValue) {
    const normalized = normalizeRange(next);
    if (!isControlled) {
      setInternalValue(normalized);
    }
    onChange?.(normalized);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (disabled) return;
    if (nextOpen) {
      setDraftRange(currentValue);
      setHoverDate(null);
      const baseIso =
        currentValue.from ||
        currentValue.to ||
        clampIsoDate(getTodayIso(), minDate, maxDate);
      const parsed = parseIsoDate(baseIso);
      if (parsed) {
        const clampedYear = Math.max(fromYear, Math.min(toYear, parsed.year));
        setCalendarMonth(
          `${String(clampedYear).padStart(4, "0")}-${String(parsed.month).padStart(2, "0")}`,
        );
      }
    } else {
      setHoverDate(null);
    }
    setOpen(nextOpen);
  }

  function handleClear(e?: React.MouseEvent) {
    e?.stopPropagation();
    const empty: DateRangeValue = { from: "", to: "" };
    setDraftRange(empty);
    setHoverDate(null);
    commitValue(empty);
  }

  function handleDaySelect(clicked: string) {
    if (!draftRange.from || (draftRange.from && draftRange.to)) {
      setDraftRange({ from: clicked, to: "" });
      setHoverDate(null);
      return;
    }

    const start = clicked < draftRange.from ? clicked : draftRange.from;
    const end = clicked < draftRange.from ? draftRange.from : clicked;
    const span = daysBetweenIso(start, end) + 1;

    if (
      (minDays !== undefined && span < minDays) ||
      (maxDays !== undefined && span > maxDays)
    ) {
      return;
    }

    const nextRange: DateRangeValue = { from: start, to: end };
    setDraftRange(nextRange);
    setHoverDate(null);
    commitValue(nextRange);
  }

  const effectiveDisabledDates = React.useMemo(() => {
    const isPickingEnd = Boolean(draftRange.from && !draftRange.to);
    const hasSpanConstraint = minDays !== undefined || maxDays !== undefined;
    if (!isPickingEnd || !hasSpanConstraint) {
      return disabledDates;
    }
    const anchor = draftRange.from;
    return (iso: string) => {
      if (isIsoDateDisabled(iso, { disabledDates })) {
        return true;
      }
      const start = iso < anchor ? iso : anchor;
      const end = iso < anchor ? anchor : iso;
      const span = daysBetweenIso(start, end) + 1;
      if (minDays !== undefined && span < minDays) return true;
      if (maxDays !== undefined && span > maxDays) return true;
      return false;
    };
  }, [draftRange.from, draftRange.to, minDays, maxDays, disabledDates]);

  const resolvedPresets = React.useMemo(() => {
    if (!presets || presets.length === 0) return [];
    return presets.map((preset) => {
      const raw =
        typeof preset.value === "function" ? preset.value() : preset.value;
      return {
        label: preset.label,
        value: normalizeRange(raw),
      };
    });
  }, [presets]);

  function handlePresetSelect(presetVal: DateRangeValue) {
    if (!presetVal.from || !presetVal.to) return;
    setDraftRange(presetVal);
    setHoverDate(null);
    setCalendarMonth(presetVal.from.slice(0, 7));
    commitValue(presetVal);
  }

  const effectiveNumberOfMonths: 1 | 2 = isMobile ? 1 : numberOfMonths;

  const displayOptions = React.useMemo<FormatDisplayDateOptions>(
    () => ({ format, locale, formatOptions }),
    [format, locale, formatOptions],
  );

  const triggerText = hasFullValue
    ? formatDisplayDateRange(currentValue.from, currentValue.to, displayOptions)
    : currentValue.from
      ? `${formatDisplayDate(currentValue.from, displayOptions)} → …`
      : placeholder;

  const hiddenInputValue =
    currentValue.from && currentValue.to
      ? `${currentValue.from}/${currentValue.to}`
      : currentValue.from;

  const draftSpanCount =
    draftRange.from && draftRange.to
      ? daysBetweenIso(draftRange.from, draftRange.to) + 1
      : null;

  const summaryText =
    draftSpanCount !== null
      ? labels.daysCount(draftSpanCount)
      : draftRange.from
        ? labels.selectEndDate
        : "";

  const hasUncommittedFullDraft = Boolean(
    draftRange.from &&
      draftRange.to &&
      (draftRange.from !== currentValue.from || draftRange.to !== currentValue.to),
  );

  const fieldFrameClass = cn(
    "flex h-[44px] w-full min-w-0 items-center gap-1.5 rounded-sm border border-input bg-background px-3 text-foreground transition-colors duration-[180ms] ease-uaru hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-within:border-destructive aria-invalid:focus-within:ring-2 aria-invalid:focus-within:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:hover:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20",
    disabled && "pointer-events-none cursor-not-allowed opacity-50",
    className,
  );

  const panelElement = (
    <div className="flex flex-col gap-3">
      {/* Draft Range Header Readout */}
      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5 text-[12.5px]">
        <div className="flex min-w-0 items-center gap-1.5 font-mono tabular-nums">
          <span
            className={cn(
              "truncate",
              draftRange.from
                ? "font-medium text-foreground"
                : "text-muted-foreground",
            )}
          >
            {draftRange.from
              ? formatDisplayDate(draftRange.from, displayOptions)
              : labels.startDate}
          </span>
          <span aria-hidden="true" className="text-muted-foreground">
            →
          </span>
          <span
            className={cn(
              "truncate",
              draftRange.to
                ? "font-medium text-foreground"
                : draftRange.from
                  ? "font-medium text-primary"
                  : "text-muted-foreground",
            )}
          >
            {draftRange.to
              ? formatDisplayDate(draftRange.to, displayOptions)
              : draftRange.from
                ? labels.selectEndDate
                : labels.endDate}
          </span>
        </div>
      </div>

      {/* Presets + Calendar Body */}
      <div
        className={cn(
          "flex",
          isMobile ? "flex-col gap-2" : "flex-row items-start gap-3",
        )}
      >
        {resolvedPresets.length > 0 ? (
          isMobile ? (
            <div
              role="group"
              aria-label={labels.presets}
              className="no-scrollbar flex gap-1.5 overflow-x-auto pb-2"
            >
              {resolvedPresets.map((preset) => {
                const isActive =
                  Boolean(draftRange.from && draftRange.to) &&
                  draftRange.from === preset.value.from &&
                  draftRange.to === preset.value.to;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetSelect(preset.value)}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors",
                      isActive
                        ? "border-primary/30 bg-primary/[0.10] text-primary"
                        : "border-border bg-surface/60 text-foreground hover:bg-surface",
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              role="group"
              aria-label={labels.presets}
              className="flex min-w-[144px] flex-col gap-1 border-r border-border pr-3"
            >
              {resolvedPresets.map((preset) => {
                const isActive =
                  Boolean(draftRange.from && draftRange.to) &&
                  draftRange.from === preset.value.from &&
                  draftRange.to === preset.value.to;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetSelect(preset.value)}
                    className={cn(
                      "w-full cursor-pointer rounded-[6px] px-2.5 py-1.5 text-left text-[13px] font-medium transition-colors",
                      isActive
                        ? "bg-primary/[0.10] text-primary"
                        : "text-foreground hover:bg-surface",
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          )
        ) : null}

        <DateCalendar
          mode="range"
          selectedRange={draftRange}
          hoverDate={hoverDate}
          onHoverDateChange={setHoverDate}
          onSelect={handleDaySelect}
          month={calendarMonth}
          onMonthChange={setCalendarMonth}
          numberOfMonths={effectiveNumberOfMonths}
          locale={locale}
          weekStartsOn={weekStartsOn}
          minDate={minDate}
          maxDate={maxDate}
          activeDates={activeDates}
          highlightedDates={highlightedDates}
          disabledDates={effectiveDisabledDates}
          fromYear={fromYear}
          toYear={toYear}
          isMobile={isMobile}
          className="flex-1"
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-border pt-2.5">
        <span className="font-mono text-[12px] text-muted-foreground tabular-nums">
          {summaryText}
        </span>

        <div className="flex items-center gap-1.5">
          {clearable && (hasAnyValue || Boolean(draftRange.from)) ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => handleClear()}
              className="text-muted-foreground"
            >
              {labels.clear}
            </Button>
          ) : null}

          <Button
            type="button"
            size="xs"
            onClick={() => {
              if (hasUncommittedFullDraft) {
                commitValue(draftRange);
              }
              setOpen(false);
            }}
          >
            {hasUncommittedFullDraft ? labels.apply : labels.done}
          </Button>
        </div>
      </div>
    </div>
  );

  const triggerContent = (
    <>
      <CalendarRange className="size-4 shrink-0 text-muted-foreground" />
      <span
        className={cn(
          "truncate font-mono text-[13.5px] tabular-nums",
          !hasAnyValue && "text-muted-foreground/70",
        )}
      >
        {triggerText}
      </span>
    </>
  );

  const clearButton =
    clearable && hasAnyValue && !disabled ? (
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        aria-label={labels.clear}
        onClick={handleClear}
        className="size-6 shrink-0 rounded-[6px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      >
        <X className="size-3.5" />
      </Button>
    ) : null;

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <div
          data-slot="date-range-picker"
          data-status={dataStatus}
          aria-invalid={resolvedAriaInvalid}
          aria-disabled={disabled || undefined}
          className={fieldFrameClass}
        >
          {name ? (
            <input
              type="hidden"
              name={name}
              value={hiddenInputValue}
              required={required}
            />
          ) : null}
          <SheetTrigger
            render={
              <button
                id={id}
                type="button"
                disabled={disabled}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left outline-none"
              />
            }
          >
            {triggerContent}
          </SheetTrigger>
          {clearButton}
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
        data-slot="date-range-picker"
        data-status={dataStatus}
        aria-invalid={resolvedAriaInvalid}
        aria-disabled={disabled || undefined}
        className={fieldFrameClass}
      >
        {name ? (
          <input
            type="hidden"
            name={name}
            value={hiddenInputValue}
            required={required}
          />
        ) : null}
        <PopoverTrigger
          render={
            <button
              id={id}
              type="button"
              disabled={disabled}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left outline-none"
            />
          }
        >
          {triggerContent}
        </PopoverTrigger>
        {clearButton}
      </div>

      <PopoverContent
        align="start"
        sideOffset={6}
        className="z-[60] w-auto max-w-[calc(100vw-2rem)] p-3"
      >
        {panelElement}
      </PopoverContent>
    </Popover>
  );
}

export { DateRangePicker };
