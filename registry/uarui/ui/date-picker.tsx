"use client";

import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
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

export type DateDisplayFormat = "dd/mm/yyyy" | "mm/dd/yyyy" | "yyyy-mm-dd";

export type DateCalendarSelectionMode = "single" | "range";

export type WeekStartDay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type DateSegmentKind = "day" | "month" | "year";

export interface LocaleDatePattern {
  order: [DateSegmentKind, DateSegmentKind, DateSegmentKind];
  separators: [string, string];
}

export interface FormatDisplayDateOptions {
  format?: DateDisplayFormat;
  locale?: string;
  formatOptions?: Intl.DateTimeFormatOptions;
}

export interface DateRangeValue {
  from: string;
  to: string;
}

export interface ParsedIsoDate {
  year: number;
  month: number;
  day: number;
}

export interface DatePickerLabels {
  day: string;
  month: string;
  year: string;
  today: string;
  clear: string;
  done: string;
  previousMonth: string;
  nextMonth: string;
  previousYears: string;
  nextYears: string;
  selectMonth: string;
  selectYear: string;
  openPicker: string;
  dialogTitle: string;
}

const DEFAULT_LABELS: DatePickerLabels = {
  day: "Day",
  month: "Month",
  year: "Year",
  today: "Today",
  clear: "Clear",
  done: "Done",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  previousYears: "Previous years",
  nextYears: "Next years",
  selectMonth: "Select month",
  selectYear: "Select year",
  openPicker: "Open date picker",
  dialogTitle: "Select date",
};

export interface DateConstraints {
  minDate?: string;
  maxDate?: string;
  activeDates?: readonly string[] | ReadonlySet<string>;
  disabledDates?:
    | readonly string[]
    | ReadonlySet<string>
    | ((iso: string) => boolean);
}

export interface DateCalendarProps extends DateConstraints {
  mode?: DateCalendarSelectionMode;
  selected?: string | null;
  selectedRange?: DateRangeValue | null;
  hoverDate?: string | null;
  onHoverDateChange?: (iso: string | null) => void;
  onSelect?: (iso: string) => void;
  month?: string;
  defaultMonth?: string;
  onMonthChange?: (ym: string) => void;
  numberOfMonths?: 1 | 2;
  locale?: string;
  weekStartsOn?: WeekStartDay;
  highlightedDates?: readonly string[] | ReadonlySet<string>;
  fromYear?: number;
  toYear?: number;
  isMobile?: boolean;
  labels?: Partial<DatePickerLabels>;
  className?: string;
}

export interface DatePickerProps extends DateConstraints {
  value?: string | null;
  defaultValue?: string;
  onChange?: (value: string) => void;
  format?: DateDisplayFormat;
  formatOptions?: Intl.DateTimeFormatOptions;
  locale?: string;
  weekStartsOn?: WeekStartDay;
  highlightedDates?: readonly string[] | ReadonlySet<string>;
  fromYear?: number;
  toYear?: number;
  placeholder?: string;
  clearable?: boolean;
  status?: "default" | "error" | "warning" | "success";
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  labels?: Partial<DatePickerLabels>;
}

type CalendarView = "days" | "months" | "years";

interface YearMonth {
  year: number;
  month: number;
}

interface DraftDateParts {
  year: number | null;
  month: number | null;
  day: number | null;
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

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function pad4(n: number): string {
  return String(n).padStart(4, "0");
}

export function getDaysInMonth(year: number, month: number): number {
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const lengths = [
    31,
    isLeap ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  return lengths[month - 1] ?? 31;
}

export function parseIsoDate(raw?: string | null): ParsedIsoDate | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day) ||
    year < 1 ||
    year > 9999 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > getDaysInMonth(year, month)
  ) {
    return null;
  }
  return { year, month, day };
}

export function formatIsoDate(parts: ParsedIsoDate): string {
  return `${pad4(parts.year)}-${pad2(parts.month)}-${pad2(parts.day)}`;
}

interface LocaleWeekInfo {
  firstDay?: number;
}

interface IntlLocaleWithWeekInfo {
  getWeekInfo?: () => LocaleWeekInfo;
  weekInfo?: LocaleWeekInfo;
}

function cleanPatternSeparator(raw: string): string {
  const cleaned = raw.replace(/[\u200e\u200f]/g, "").trim();
  return cleaned || "/";
}

function capitalizeLocaleFirst(str: string, locale: string): string {
  if (!str) return str;
  try {
    return str.charAt(0).toLocaleUpperCase(locale) + str.slice(1);
  } catch {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}

export function getLocaleDatePattern(locale: string): LocaleDatePattern {
  const fallback: LocaleDatePattern = {
    order: ["day", "month", "year"],
    separators: ["/", "/"],
  };
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "UTC",
    }).formatToParts(new Date(Date.UTC(2026, 11, 25)));

    const order: DateSegmentKind[] = [];
    const betweenLiterals: string[] = [];
    let bufferAfterPrev = "";

    for (const part of parts) {
      if (part.type === "day" || part.type === "month" || part.type === "year") {
        if (order.length > 0) {
          betweenLiterals.push(cleanPatternSeparator(bufferAfterPrev));
        }
        if (!order.includes(part.type)) {
          order.push(part.type);
        }
        bufferAfterPrev = "";
      } else if (part.type === "literal") {
        bufferAfterPrev += part.value;
      }
    }

    if (order.length === 3 && betweenLiterals.length >= 2) {
      return {
        order: [order[0], order[1], order[2]],
        separators: [betweenLiterals[0], betweenLiterals[1]],
      };
    }
  } catch {
    // Fallback when locale is invalid.
  }
  return fallback;
}

export function getLocaleWeekStartsOn(locale: string): WeekStartDay {
  try {
    const loc = new Intl.Locale(locale) as Intl.Locale & IntlLocaleWithWeekInfo;
    const info =
      typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    const firstDay = info?.firstDay;
    if (typeof firstDay === "number" && firstDay >= 1 && firstDay <= 7) {
      return (firstDay === 7 ? 0 : firstDay) as WeekStartDay;
    }
  } catch {
    // Fallback to Sunday when Intl.Locale or weekInfo is unsupported/invalid.
  }
  return 0;
}

export function formatDisplayDate(
  iso: string,
  formatOrOptions?: DateDisplayFormat | FormatDisplayDateOptions,
): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return "";

  const opts: FormatDisplayDateOptions =
    typeof formatOrOptions === "string"
      ? { format: formatOrOptions }
      : (formatOrOptions ?? {});

  if (opts.format) {
    const dd = pad2(parsed.day);
    const mm = pad2(parsed.month);
    const yyyy = pad4(parsed.year);
    if (opts.format === "mm/dd/yyyy") return `${mm}/${dd}/${yyyy}`;
    if (opts.format === "yyyy-mm-dd") return `${yyyy}-${mm}-${dd}`;
    return `${dd}/${mm}/${yyyy}`;
  }

  try {
    return new Intl.DateTimeFormat(opts.locale ?? "en-US", {
      timeZone: "UTC",
      ...(opts.formatOptions ?? {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }),
    }).format(new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)));
  } catch {
    return formatIsoDate(parsed);
  }
}

export function formatDisplayDateRange(
  from: string,
  to: string,
  options?: FormatDisplayDateOptions,
): string {
  const parsedFrom = parseIsoDate(from);
  const parsedTo = parseIsoDate(to);
  if (!parsedFrom && !parsedTo) return "";
  if (parsedFrom && !parsedTo) return formatDisplayDate(from, options);
  if (!parsedFrom && parsedTo) return formatDisplayDate(to, options);

  if (parsedFrom && parsedTo && options?.formatOptions && !options.format) {
    try {
      const dtf = new Intl.DateTimeFormat(options.locale ?? "en-US", {
        timeZone: "UTC",
        ...options.formatOptions,
      });
      if (typeof dtf.formatRange === "function") {
        return dtf.formatRange(
          new Date(Date.UTC(parsedFrom.year, parsedFrom.month - 1, parsedFrom.day)),
          new Date(Date.UTC(parsedTo.year, parsedTo.month - 1, parsedTo.day)),
        );
      }
    } catch {
      // Fallback to arrow-joined display dates.
    }
  }

  return `${formatDisplayDate(from, options)} → ${formatDisplayDate(to, options)}`;
}

export function getTodayIso(timeZone?: string): string {
  const now = new Date();
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(now);
      const getPart = (type: string) =>
        Number(parts.find((p) => p.type === type)?.value ?? "0");
      const year = getPart("year");
      const month = getPart("month");
      const day = getPart("day");
      if (year >= 1 && month >= 1 && month <= 12 && day >= 1) {
        return formatIsoDate({ year, month, day });
      }
    } catch {
      // Fallback to local calendar date when timezone is invalid.
    }
  }
  return formatIsoDate({
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  });
}

export function addDaysIso(iso: string, deltaDays: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;
  let { year, month, day } = parsed;
  day += deltaDays;
  while (day > getDaysInMonth(year, month)) {
    day -= getDaysInMonth(year, month);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  while (day < 1) {
    month -= 1;
    if (month < 1) {
      month = 12;
      year -= 1;
    }
    day += getDaysInMonth(year, month);
  }
  return formatIsoDate({ year, month, day });
}

export function addMonthsParts(
  year: number,
  month: number,
  deltaMonths: number,
): YearMonth {
  const total = year * 12 + (month - 1) + deltaMonths;
  const nextYear = Math.floor(total / 12);
  const nextMonth = (((total % 12) + 12) % 12) + 1;
  return { year: nextYear, month: nextMonth };
}

function getWeekdayUtc(year: number, month: number, day: number): number {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function isWeekend(iso: string): boolean {
  const parsed = parseIsoDate(iso);
  if (!parsed) return false;
  const dow = getWeekdayUtc(parsed.year, parsed.month, parsed.day);
  return dow === 0 || dow === 6;
}

export function clampIsoDate(
  iso: string,
  minDate?: string,
  maxDate?: string,
): string {
  if (!parseIsoDate(iso)) return iso;
  let result = iso;
  if (minDate && parseIsoDate(minDate) && result < minDate) {
    result = minDate;
  }
  if (maxDate && parseIsoDate(maxDate) && result > maxDate) {
    result = maxDate;
  }
  return result;
}

export function isIsoDateDisabled(
  iso: string,
  constraints?: DateConstraints,
): boolean {
  if (!parseIsoDate(iso)) return true;
  if (!constraints) return false;
  const { minDate, maxDate, activeDates, disabledDates } = constraints;
  if (minDate && parseIsoDate(minDate) && iso < minDate) return true;
  if (maxDate && parseIsoDate(maxDate) && iso > maxDate) return true;
  if (activeDates !== undefined) {
    const isActive =
      activeDates instanceof Set
        ? activeDates.has(iso)
        : (activeDates as readonly string[]).includes(iso);
    if (!isActive) return true;
  }
  if (disabledDates !== undefined) {
    if (typeof disabledDates === "function") {
      if (disabledDates(iso)) return true;
    } else if (disabledDates instanceof Set) {
      if (disabledDates.has(iso)) return true;
    } else if ((disabledDates as readonly string[]).includes(iso)) {
      return true;
    }
  }
  return false;
}

function parseYearMonth(ym?: string | null): YearMonth | null {
  if (!ym) return null;
  const match = /^(\d{4})-(\d{2})$/.exec(ym.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    year < 1 ||
    year > 9999 ||
    month < 1 ||
    month > 12
  ) {
    return null;
  }
  return { year, month };
}

function formatYearMonth(ym: YearMonth): string {
  return `${pad4(ym.year)}-${pad2(ym.month)}`;
}

function clampYearMonth(
  ym: YearMonth,
  fromYear: number,
  toYear: number,
): YearMonth {
  if (ym.year < fromYear) return { year: fromYear, month: 1 };
  if (ym.year > toYear) return { year: toYear, month: 12 };
  return ym;
}

function toLookupSet(
  input?: readonly string[] | ReadonlySet<string>,
): ReadonlySet<string> | undefined {
  if (input === undefined) return undefined;
  return input instanceof Set ? input : new Set(input);
}

interface CalendarDayCell {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
}

function buildMonthGrid(
  year: number,
  month: number,
  weekStartsOn: WeekStartDay,
): CalendarDayCell[] {
  const firstDow = getWeekdayUtc(year, month, 1);
  const leading = (firstDow - weekStartsOn + 7) % 7;
  const prev = addMonthsParts(year, month, -1);
  const prevDays = getDaysInMonth(prev.year, prev.month);
  const daysInMonth = getDaysInMonth(year, month);
  const next = addMonthsParts(year, month, 1);

  const cells: CalendarDayCell[] = [];

  for (let i = leading - 1; i >= 0; i--) {
    const day = prevDays - i;
    cells.push({
      iso: formatIsoDate({ year: prev.year, month: prev.month, day }),
      day,
      inCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      iso: formatIsoDate({ year, month, day }),
      day,
      inCurrentMonth: true,
    });
  }

  let nextDay = 1;
  while (cells.length < 42) {
    cells.push({
      iso: formatIsoDate({ year: next.year, month: next.month, day: nextDay }),
      day: nextDay,
      inCurrentMonth: false,
    });
    nextDay += 1;
  }

  return cells;
}

function DateCalendar({
  mode = "single",
  selected,
  selectedRange,
  hoverDate,
  onHoverDateChange,
  onSelect,
  month,
  defaultMonth,
  onMonthChange,
  numberOfMonths = 1,
  locale = "en-US",
  weekStartsOn,
  minDate,
  maxDate,
  activeDates,
  highlightedDates,
  disabledDates,
  fromYear = 1940,
  toYear = 2050,
  isMobile = false,
  labels: customLabels,
  className,
}: DateCalendarProps) {
  const labels = React.useMemo(
    () => ({ ...DEFAULT_LABELS, ...customLabels }),
    [customLabels],
  );

  const todayIso = React.useMemo(() => getTodayIso(), []);
  const activeSet = React.useMemo(() => toLookupSet(activeDates), [activeDates]);
  const highlightedSet = React.useMemo(
    () => toLookupSet(highlightedDates),
    [highlightedDates],
  );
  const disabledSet = React.useMemo(
    () =>
      typeof disabledDates === "function"
        ? undefined
        : toLookupSet(disabledDates),
    [disabledDates],
  );
  const disabledFn =
    typeof disabledDates === "function" ? disabledDates : undefined;

  const isControlledMonth = month !== undefined;
  const [internalMonth, setInternalMonth] = React.useState<YearMonth>(() => {
    const initial =
      parseYearMonth(defaultMonth) ??
      (mode === "single" && parseIsoDate(selected)
        ? parseYearMonth(selected!.slice(0, 7))
        : null) ??
      (mode === "range" && parseIsoDate(selectedRange?.from)
        ? parseYearMonth(selectedRange!.from.slice(0, 7))
        : null) ??
      (mode === "range" && parseIsoDate(selectedRange?.to)
        ? parseYearMonth(selectedRange!.to.slice(0, 7))
        : null) ??
      parseYearMonth(clampIsoDate(getTodayIso(), minDate, maxDate).slice(0, 7))!;
    return clampYearMonth(initial, fromYear, toYear);
  });

  const visibleMonth = React.useMemo(() => {
    const parsed = isControlledMonth ? parseYearMonth(month) : null;
    return clampYearMonth(parsed ?? internalMonth, fromYear, toYear);
  }, [isControlledMonth, month, internalMonth, fromYear, toYear]);

  function setVisibleMonth(next: YearMonth) {
    const clamped = clampYearMonth(next, fromYear, toYear);
    if (!isControlledMonth) {
      setInternalMonth(clamped);
    }
    onMonthChange?.(formatYearMonth(clamped));
  }

  const [view, setView] = React.useState<CalendarView>("days");
  const [editingPaneIndex, setEditingPaneIndex] = React.useState<number>(0);
  const [decadeStart, setDecadeStart] = React.useState<number>(() => {
    return Math.floor((visibleMonth.year - fromYear) / 12) * 12 + fromYear;
  });

  const [focusedIso, setFocusedIso] = React.useState<string | null>(null);
  const gridContainerRef = React.useRef<HTMLDivElement | null>(null);
  const pendingFocusIsoRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    const target = pendingFocusIsoRef.current;
    if (!target) return;
    pendingFocusIsoRef.current = null;
    const btn = gridContainerRef.current?.querySelector<HTMLButtonElement>(
      `button[data-date="${target}"]`,
    );
    btn?.focus();
  });

  const checkDisabled = React.useCallback(
    (iso: string) =>
      isIsoDateDisabled(iso, {
        minDate,
        maxDate,
        activeDates: activeSet,
        disabledDates: disabledFn ?? disabledSet,
      }),
    [minDate, maxDate, activeSet, disabledFn, disabledSet],
  );

  const effectiveWeekStartsOn = React.useMemo<WeekStartDay>(
    () => weekStartsOn ?? getLocaleWeekStartsOn(locale),
    [weekStartsOn, locale],
  );

  const monthNamesFull = React.useMemo(() => {
    try {
      const fmt = new Intl.DateTimeFormat(locale, {
        month: "long",
        timeZone: "UTC",
      });
      return Array.from({ length: 12 }, (_, idx) =>
        capitalizeLocaleFirst(
          fmt.format(new Date(Date.UTC(2024, idx, 15))),
          locale,
        ),
      );
    } catch {
      return [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
    }
  }, [locale]);

  const monthNamesShort = React.useMemo(() => {
    try {
      const fmt = new Intl.DateTimeFormat(locale, {
        month: "short",
        timeZone: "UTC",
      });
      return Array.from({ length: 12 }, (_, idx) =>
        capitalizeLocaleFirst(
          fmt.format(new Date(Date.UTC(2024, idx, 15))).replace(/\.$/, ""),
          locale,
        ),
      );
    } catch {
      return [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
    }
  }, [locale]);

  const weekdayLabels = React.useMemo(() => {
    const order = Array.from(
      { length: 7 },
      (_, i) => ((effectiveWeekStartsOn + i) % 7) as WeekStartDay,
    );
    try {
      const fmt = new Intl.DateTimeFormat(locale, {
        weekday: "short",
        timeZone: "UTC",
      });
      return order.map((dow) =>
        capitalizeLocaleFirst(
          fmt
            .format(new Date(Date.UTC(2024, 0, 7 + dow)))
            .replace(/\.$/, "")
            .slice(0, 3),
          locale,
        ),
      );
    } catch {
      const fallback = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      return order.map((dow) => fallback[dow]);
    }
  }, [locale, effectiveWeekStartsOn]);

  const dayAriaFormatter = React.useMemo(() => {
    try {
      return new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
    } catch {
      return null;
    }
  }, [locale]);

  const panes = React.useMemo(() => {
    const list: YearMonth[] = [visibleMonth];
    if (numberOfMonths === 2) {
      list.push(addMonthsParts(visibleMonth.year, visibleMonth.month, 1));
    }
    return list;
  }, [visibleMonth, numberOfMonths]);

  const editingMonth = panes[editingPaneIndex] ?? visibleMonth;

  const canGoPrevMonth =
    visibleMonth.year > fromYear ||
    (visibleMonth.year === fromYear && visibleMonth.month > 1);

  const lastPane = panes[panes.length - 1];
  const canGoNextMonth =
    lastPane.year < toYear ||
    (lastPane.year === toYear && lastPane.month < 12);

  const normalizedRange = React.useMemo(() => {
    if (mode !== "range" || !selectedRange) {
      return { start: null as string | null, end: null as string | null, isPreview: false };
    }
    const rawFrom = parseIsoDate(selectedRange.from) ? selectedRange.from : null;
    const rawTo = parseIsoDate(selectedRange.to) ? selectedRange.to : null;
    if (rawFrom && rawTo) {
      return rawFrom <= rawTo
        ? { start: rawFrom, end: rawTo, isPreview: false }
        : { start: rawTo, end: rawFrom, isPreview: false };
    }
    if (rawFrom && !rawTo) {
      if (hoverDate && parseIsoDate(hoverDate) && hoverDate !== rawFrom) {
        return rawFrom <= hoverDate
          ? { start: rawFrom, end: hoverDate, isPreview: true }
          : { start: hoverDate, end: rawFrom, isPreview: true };
      }
      return { start: rawFrom, end: null, isPreview: false };
    }
    return { start: null, end: null, isPreview: false };
  }, [mode, selectedRange, hoverDate]);

  const visibleMonthKeys = React.useMemo(
    () => new Set(panes.map((p) => formatYearMonth(p))),
    [panes],
  );

  const rovingIso = React.useMemo(() => {
    if (focusedIso && visibleMonthKeys.has(focusedIso.slice(0, 7))) {
      return focusedIso;
    }
    if (
      mode === "single" &&
      selected &&
      parseIsoDate(selected) &&
      visibleMonthKeys.has(selected.slice(0, 7))
    ) {
      return selected;
    }
    if (
      mode === "range" &&
      selectedRange?.from &&
      parseIsoDate(selectedRange.from) &&
      visibleMonthKeys.has(selectedRange.from.slice(0, 7))
    ) {
      return selectedRange.from;
    }
    if (visibleMonthKeys.has(todayIso.slice(0, 7))) {
      return todayIso;
    }
    return formatIsoDate({
      year: visibleMonth.year,
      month: visibleMonth.month,
      day: 1,
    });
  }, [
    focusedIso,
    visibleMonthKeys,
    mode,
    selected,
    selectedRange,
    todayIso,
    visibleMonth,
  ]);

  function handleDayKeyDown(
    iso: string,
    e: React.KeyboardEvent<HTMLButtonElement>,
  ) {
    let nextIso: string | null = null;
    const parsed = parseIsoDate(iso);
    if (!parsed) return;

    if (e.key === "ArrowLeft") {
      nextIso = addDaysIso(iso, -1);
    } else if (e.key === "ArrowRight") {
      nextIso = addDaysIso(iso, 1);
    } else if (e.key === "ArrowUp") {
      nextIso = addDaysIso(iso, -7);
    } else if (e.key === "ArrowDown") {
      nextIso = addDaysIso(iso, 7);
    } else if (e.key === "Home") {
      const dow = getWeekdayUtc(parsed.year, parsed.month, parsed.day);
      const offset = (dow - effectiveWeekStartsOn + 7) % 7;
      nextIso = addDaysIso(iso, -offset);
    } else if (e.key === "End") {
      const dow = getWeekdayUtc(parsed.year, parsed.month, parsed.day);
      const offset = (dow - effectiveWeekStartsOn + 7) % 7;
      nextIso = addDaysIso(iso, 6 - offset);
    } else if (e.key === "PageUp") {
      const target = addMonthsParts(
        parsed.year,
        parsed.month,
        e.shiftKey ? -12 : -1,
      );
      const clampedDay = Math.min(
        parsed.day,
        getDaysInMonth(target.year, target.month),
      );
      nextIso = formatIsoDate({
        year: target.year,
        month: target.month,
        day: clampedDay,
      });
    } else if (e.key === "PageDown") {
      const target = addMonthsParts(
        parsed.year,
        parsed.month,
        e.shiftKey ? 12 : 1,
      );
      const clampedDay = Math.min(
        parsed.day,
        getDaysInMonth(target.year, target.month),
      );
      nextIso = formatIsoDate({
        year: target.year,
        month: target.month,
        day: clampedDay,
      });
    }

    if (!nextIso) return;
    e.preventDefault();

    const nextParsed = parseIsoDate(nextIso);
    if (!nextParsed) return;
    if (nextParsed.year < fromYear || nextParsed.year > toYear) return;

    const nextYm = formatYearMonth({
      year: nextParsed.year,
      month: nextParsed.month,
    });
    if (!visibleMonthKeys.has(nextYm)) {
      const firstKey = formatYearMonth(visibleMonth);
      if (numberOfMonths === 2 && nextYm > firstKey) {
        setVisibleMonth(addMonthsParts(nextParsed.year, nextParsed.month, -1));
      } else {
        setVisibleMonth({ year: nextParsed.year, month: nextParsed.month });
      }
    }

    setFocusedIso(nextIso);
    pendingFocusIsoRef.current = nextIso;
  }

  function openMonthsView(paneIdx: number) {
    setEditingPaneIndex(paneIdx);
    setView((prev) => (prev === "months" && editingPaneIndex === paneIdx ? "days" : "months"));
  }

  function openYearsView(paneIdx: number) {
    const target = panes[paneIdx] ?? visibleMonth;
    setEditingPaneIndex(paneIdx);
    setDecadeStart(
      Math.floor((target.year - fromYear) / 12) * 12 + fromYear,
    );
    setView((prev) => (prev === "years" && editingPaneIndex === paneIdx ? "days" : "years"));
  }

  function isMonthOutOfRange(year: number, monthNum: number): boolean {
    const startIso = formatIsoDate({ year, month: monthNum, day: 1 });
    const endIso = formatIsoDate({
      year,
      month: monthNum,
      day: getDaysInMonth(year, monthNum),
    });
    if (minDate && parseIsoDate(minDate) && endIso < minDate) return true;
    if (maxDate && parseIsoDate(maxDate) && startIso > maxDate) return true;
    return false;
  }

  function isYearOutOfRange(year: number): boolean {
    if (year < fromYear || year > toYear) return true;
    if (minDate && parseIsoDate(minDate)) {
      const minYear = parseIsoDate(minDate)!.year;
      if (year < minYear) return true;
    }
    if (maxDate && parseIsoDate(maxDate)) {
      const maxYear = parseIsoDate(maxDate)!.year;
      if (year > maxYear) return true;
    }
    return false;
  }

  const cellSizeClass = isMobile ? "size-9" : "size-8";

  if (view === "months") {
    const canPrevYear = editingMonth.year > fromYear;
    const canNextYear = editingMonth.year < toYear;

    return (
      <div
        data-slot="date-calendar"
        className={cn("flex w-full min-w-[232px] flex-col gap-2.5", className)}
      >
        <div className="flex items-center justify-between gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canPrevYear}
            aria-label={labels.previousYears}
            onClick={() =>
              setVisibleMonth(
                addMonthsParts(visibleMonth.year, visibleMonth.month, -12),
              )
            }
          >
            <ChevronLeft className="size-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => {
              setDecadeStart(
                Math.floor((editingMonth.year - fromYear) / 12) * 12 + fromYear,
              );
              setView("years");
            }}
            aria-label={labels.selectYear}
            className="rounded-[6px] px-2 py-1 font-mono text-[13px] font-medium text-foreground tabular-nums transition-colors hover:bg-surface cursor-pointer"
          >
            {editingMonth.year}
          </button>

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canNextYear}
            aria-label={labels.nextYears}
            onClick={() =>
              setVisibleMonth(
                addMonthsParts(visibleMonth.year, visibleMonth.month, 12),
              )
            }
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {monthNamesShort.map((label, idx) => {
            const monthNum = idx + 1;
            const isActive = monthNum === editingMonth.month;
            const disabled = isMonthOutOfRange(editingMonth.year, monthNum);
            return (
              <button
                key={monthNum}
                type="button"
                disabled={disabled}
                onClick={() => {
                  const target = addMonthsParts(
                    editingMonth.year,
                    monthNum,
                    -editingPaneIndex,
                  );
                  setVisibleMonth(target);
                  setView("days");
                }}
                className={cn(
                  "h-9 rounded-[6px] px-2 text-[13px] font-medium transition-[background-color,color,transform] duration-[150ms] ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100 cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-surface",
                  disabled &&
                    "pointer-events-none cursor-not-allowed text-muted-foreground/35",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (view === "years") {
    const years = Array.from({ length: 12 }, (_, idx) => decadeStart + idx);
    const canPrevDecade = decadeStart > fromYear;
    const canNextDecade = decadeStart + 11 < toYear;
    const visibleStart = Math.max(fromYear, decadeStart);
    const visibleEnd = Math.min(toYear, decadeStart + 11);

    return (
      <div
        data-slot="date-calendar"
        className={cn("flex w-full min-w-[232px] flex-col gap-2.5", className)}
      >
        <div className="flex items-center justify-between gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canPrevDecade}
            aria-label={labels.previousYears}
            onClick={() => setDecadeStart((d) => Math.max(fromYear, d - 12))}
          >
            <ChevronLeft className="size-3.5" />
          </Button>

          <button
            type="button"
            onClick={() => setView("days")}
            className="rounded-[6px] px-2 py-1 font-mono text-[12.5px] font-medium text-foreground tabular-nums transition-colors hover:bg-surface cursor-pointer"
          >
            {visibleStart} – {visibleEnd}
          </button>

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            disabled={!canNextDecade}
            aria-label={labels.nextYears}
            onClick={() => setDecadeStart((d) => d + 12)}
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {years.map((yr) => {
            const isActive = yr === editingMonth.year;
            const disabled = isYearOutOfRange(yr);
            return (
              <button
                key={yr}
                type="button"
                disabled={disabled}
                onClick={() => {
                  const target = addMonthsParts(
                    yr,
                    editingMonth.month,
                    -editingPaneIndex,
                  );
                  setVisibleMonth(target);
                  setView("days");
                }}
                className={cn(
                  "h-9 rounded-[6px] px-2 font-mono text-[13px] tabular-nums font-medium transition-[background-color,color,transform] duration-[150ms] ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100 cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-surface",
                  disabled &&
                    "pointer-events-none cursor-not-allowed text-muted-foreground/35",
                )}
              >
                {yr}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={gridContainerRef}
      data-slot="date-calendar"
      className={cn(
        "grid",
        numberOfMonths === 2 ? "grid-cols-1 sm:grid-cols-2 gap-4" : "grid-cols-1",
        className,
      )}
    >
      {panes.map((pane, paneIdx) => {
        const cells = buildMonthGrid(pane.year, pane.month, effectiveWeekStartsOn);
        const showLeftNav = paneIdx === 0;
        const showRightNav = paneIdx === panes.length - 1;

        return (
          <div key={`${pane.year}-${pane.month}`} className="flex flex-col gap-2">
            {/* Header */}
            <div className="flex items-center justify-between gap-1">
              {showLeftNav ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  disabled={!canGoPrevMonth}
                  aria-label={labels.previousMonth}
                  onClick={() =>
                    setVisibleMonth(
                      addMonthsParts(visibleMonth.year, visibleMonth.month, -1),
                    )
                  }
                >
                  <ChevronLeft className="size-3.5" />
                </Button>
              ) : (
                <span aria-hidden="true" className="size-7 shrink-0" />
              )}

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  aria-label={labels.selectMonth}
                  onClick={() => openMonthsView(paneIdx)}
                  className="rounded-[6px] px-1.5 py-1 text-[13px] font-medium text-foreground transition-colors hover:bg-surface cursor-pointer"
                >
                  {monthNamesFull[pane.month - 1]}
                </button>
                <button
                  type="button"
                  aria-label={labels.selectYear}
                  onClick={() => openYearsView(paneIdx)}
                  className="rounded-[6px] px-1.5 py-1 font-mono text-[13px] font-medium text-muted-foreground tabular-nums transition-colors hover:bg-surface hover:text-foreground cursor-pointer"
                >
                  {pane.year}
                </button>
              </div>

              {showRightNav ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  disabled={!canGoNextMonth}
                  aria-label={labels.nextMonth}
                  onClick={() =>
                    setVisibleMonth(
                      addMonthsParts(visibleMonth.year, visibleMonth.month, 1),
                    )
                  }
                >
                  <ChevronRight className="size-3.5" />
                </Button>
              ) : (
                <span aria-hidden="true" className="size-7 shrink-0" />
              )}
            </div>

            {/* Weekday Header */}
            <div
              role="row"
              className="grid grid-cols-7 items-center text-center"
            >
              {weekdayLabels.map((wd, idx) => (
                <div
                  key={idx}
                  role="columnheader"
                  className={cn(
                    "flex items-center justify-center font-mono text-[10.5px] font-medium tracking-[0.04em] uppercase text-muted-foreground",
                    isMobile ? "h-7" : "h-6",
                  )}
                >
                  {wd}
                </div>
              ))}
            </div>

            {/* Day Grid (always 42 cells for steady height) */}
            <div
              role="grid"
              aria-label={`${monthNamesFull[pane.month - 1]} ${pane.year}`}
              onMouseLeave={() => {
                if (mode === "range") onHoverDateChange?.(null);
              }}
              className="grid grid-cols-7 gap-y-0.5"
            >
              {cells.map((cell) => {
                const disabled = checkDisabled(cell.iso);
                const isToday = cell.iso === todayIso;
                const isHighlighted = Boolean(
                  cell.inCurrentMonth && highlightedSet?.has(cell.iso),
                );
                const isOutside = !cell.inCurrentMonth;

                const isSingleSelected =
                  mode === "single" &&
                  !isOutside &&
                  Boolean(selected && cell.iso === selected);

                const { start: rangeStart, end: rangeEnd, isPreview } =
                  normalizedRange;
                const isRangeStart =
                  mode === "range" &&
                  !isOutside &&
                  Boolean(rangeStart && cell.iso === rangeStart);
                const isRangeEnd =
                  mode === "range" &&
                  !isOutside &&
                  Boolean(rangeEnd && cell.iso === rangeEnd);
                const isRangeMiddle =
                  mode === "range" &&
                  !isOutside &&
                  Boolean(
                    rangeStart &&
                      rangeEnd &&
                      cell.iso > rangeStart &&
                      cell.iso < rangeEnd,
                  );

                const isEndpointSelected =
                  isSingleSelected ||
                  (isRangeStart && (!isPreview || cell.iso === selectedRange?.from)) ||
                  (isRangeEnd && (!isPreview || cell.iso === selectedRange?.from));

                const isPreviewEndpoint =
                  isPreview &&
                  ((isRangeStart && cell.iso !== selectedRange?.from) ||
                    (isRangeEnd && cell.iso !== selectedRange?.from));

                const hasRangeBand =
                  !isOutside &&
                  Boolean(rangeStart && rangeEnd && rangeStart !== rangeEnd) &&
                  (isRangeStart || isRangeEnd || isRangeMiddle);

                const isTabTarget = !isOutside && cell.iso === rovingIso;
                const cellDateParts = parseIsoDate(cell.iso);
                const cellAriaLabel =
                  dayAriaFormatter && cellDateParts
                    ? dayAriaFormatter.format(
                        new Date(
                          Date.UTC(
                            cellDateParts.year,
                            cellDateParts.month - 1,
                            cellDateParts.day,
                          ),
                        ),
                      )
                    : cell.iso;

                return (
                  <div
                    key={cell.iso}
                    role="gridcell"
                    aria-selected={isEndpointSelected || isRangeMiddle || undefined}
                    className={cn(
                      "flex items-center justify-center",
                      hasRangeBand && "bg-primary/[0.10]",
                      isRangeStart &&
                        rangeEnd &&
                        rangeStart !== rangeEnd &&
                        "rounded-l-[6px]",
                      isRangeEnd &&
                        rangeStart &&
                        rangeStart !== rangeEnd &&
                        "rounded-r-[6px]",
                    )}
                  >
                    <button
                      type="button"
                      data-date={cell.inCurrentMonth ? cell.iso : undefined}
                      tabIndex={isTabTarget ? 0 : -1}
                      disabled={disabled}
                      aria-label={cellAriaLabel}
                      aria-current={isToday ? "date" : undefined}
                      onClick={() => {
                        if (disabled) return;
                        setFocusedIso(cell.iso);
                        if (isOutside && numberOfMonths === 1) {
                          const p = parseIsoDate(cell.iso);
                          if (p) {
                            setVisibleMonth({ year: p.year, month: p.month });
                          }
                        }
                        onSelect?.(cell.iso);
                      }}
                      onMouseEnter={() => {
                        if (mode === "range" && !disabled) {
                          onHoverDateChange?.(cell.iso);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (cell.inCurrentMonth) {
                          handleDayKeyDown(cell.iso, e);
                        }
                      }}
                      className={cn(
                        "relative flex flex-col items-center justify-center rounded-[6px] font-mono text-[12.5px] tabular-nums transition-[background-color,color,transform] duration-[150ms] ease-[var(--ease-out)] outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.95] motion-reduce:active:scale-100 cursor-pointer",
                        cellSizeClass,
                        isOutside && "text-muted-foreground/45 hover:bg-surface/60",
                        !isOutside &&
                          !isEndpointSelected &&
                          !isRangeMiddle &&
                          !isPreviewEndpoint &&
                          "text-foreground hover:bg-surface",
                        !isOutside &&
                          activeSet !== undefined &&
                          !disabled &&
                          !isEndpointSelected &&
                          "font-medium",
                        isToday &&
                          !isEndpointSelected &&
                          !isOutside &&
                          "font-semibold text-primary ring-1 ring-inset ring-primary/35",
                        isRangeMiddle &&
                          "rounded-none bg-transparent text-foreground hover:bg-primary/[0.12]",
                        isPreviewEndpoint &&
                          "bg-primary/20 text-foreground font-medium",
                        isEndpointSelected &&
                          "bg-primary text-primary-foreground font-medium hover:bg-primary",
                        disabled &&
                          "pointer-events-none cursor-not-allowed text-muted-foreground/35",
                      )}
                    >
                      <span className="leading-none">{cell.day}</span>
                      {isHighlighted ? (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute bottom-[3px] size-1 rounded-full",
                            isEndpointSelected
                              ? "bg-primary-foreground"
                              : "bg-primary",
                          )}
                        />
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function resolvePattern(
  format: DateDisplayFormat | undefined,
  locale: string,
): LocaleDatePattern {
  if (format === "mm/dd/yyyy") {
    return { order: ["month", "day", "year"], separators: ["/", "/"] };
  }
  if (format === "yyyy-mm-dd") {
    return { order: ["year", "month", "day"], separators: ["-", "-"] };
  }
  if (format === "dd/mm/yyyy") {
    return { order: ["day", "month", "year"], separators: ["/", "/"] };
  }
  return getLocaleDatePattern(locale);
}

function formatPatternPlaceholder(pattern: LocaleDatePattern): string {
  const tokenMap: Record<DateSegmentKind, string> = {
    day: "dd",
    month: "mm",
    year: "yyyy",
  };
  return `${tokenMap[pattern.order[0]]}${pattern.separators[0]}${tokenMap[pattern.order[1]]}${pattern.separators[1]}${tokenMap[pattern.order[2]]}`;
}

function parsePastedDate(
  text: string,
  order: readonly [DateSegmentKind, DateSegmentKind, DateSegmentKind],
): ParsedIsoDate | null {
  const trimmed = text.trim().replace(/\.$/, "");
  if (!trimmed) return null;

  const isoDirect = parseIsoDate(trimmed);
  if (isoDirect) return isoDirect;

  const sepMatch = /^(\d{1,4})\s*[/.\-]\s*(\d{1,2})\s*[/.\-]\s*(\d{1,4})$/.exec(
    trimmed,
  );
  if (sepMatch) {
    const a = Number(sepMatch[1]);
    const b = Number(sepMatch[2]);
    const c = Number(sepMatch[3]);
    if (sepMatch[1].length === 4) {
      let month = order[1] === "day" && order[2] === "month" ? c : b;
      let day = order[1] === "day" && order[2] === "month" ? b : c;
      if (month > 12 && day <= 12) {
        [month, day] = [day, month];
      }
      return parseIsoDate(formatIsoDate({ year: a, month, day }));
    }
    if (sepMatch[3].length === 4) {
      let month = order[0] === "month" ? a : b;
      let day = order[0] === "month" ? b : a;
      if (month > 12 && day <= 12) {
        [month, day] = [day, month];
      }
      return parseIsoDate(formatIsoDate({ year: c, month, day }));
    }
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 8) {
    if (order[0] === "year" || Number(digits.slice(0, 4)) >= 1900) {
      const y = Number(digits.slice(0, 4));
      const p1 = Number(digits.slice(4, 6));
      const p2 = Number(digits.slice(6, 8));
      const month = order[1] === "day" && order[2] === "month" ? p2 : p1;
      const day = order[1] === "day" && order[2] === "month" ? p1 : p2;
      const parsed = parseIsoDate(formatIsoDate({ year: y, month, day }));
      if (parsed) return parsed;
    }
    const p1 = Number(digits.slice(0, 2));
    const p2 = Number(digits.slice(2, 4));
    const y = Number(digits.slice(4, 8));
    const month = order[0] === "month" ? p1 : p2;
    const day = order[0] === "month" ? p2 : p1;
    return parseIsoDate(formatIsoDate({ year: y, month, day }));
  }

  return null;
}

function DatePicker({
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
  placeholder,
  clearable = false,
  status = "default",
  "aria-invalid": ariaInvalid,
  id,
  name,
  disabled = false,
  required = false,
  className,
  labels: customLabels,
}: DatePickerProps) {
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

  const [internalValue, setInternalValue] = React.useState<string>(() =>
    defaultValue && parseIsoDate(defaultValue) ? defaultValue : "",
  );
  const currentValue = isControlled ? (value ?? "") : internalValue;
  const parsed = React.useMemo(
    () => parseIsoDate(currentValue),
    [currentValue],
  );
  const hasValue = parsed !== null;

  const [open, setOpen] = React.useState(false);
  const [calendarMonth, setCalendarMonth] = React.useState<string>(() => {
    const base =
      parsed ??
      parseIsoDate(clampIsoDate(getTodayIso(), minDate, maxDate))!;
    return formatYearMonth({
      year: Math.max(fromYear, Math.min(toYear, base.year)),
      month: base.month,
    });
  });

  const [draftParts, setDraftParts] = React.useState<DraftDateParts>({
    year: null,
    month: null,
    day: null,
  });
  const draftPartsRef = React.useRef<DraftDateParts>(draftParts);

  const [typingState, setTypingState] = React.useState<{
    segment: DateSegmentKind;
    raw: string;
  } | null>(null);
  const typingStateRef = React.useRef<{
    segment: DateSegmentKind;
    raw: string;
  } | null>(null);

  const dayRef = React.useRef<HTMLInputElement | null>(null);
  const monthRef = React.useRef<HTMLInputElement | null>(null);
  const yearRef = React.useRef<HTMLInputElement | null>(null);

  const constraints = React.useMemo<DateConstraints>(
    () => ({ minDate, maxDate, activeDates, disabledDates }),
    [minDate, maxDate, activeDates, disabledDates],
  );

  const todayIso = React.useMemo(() => getTodayIso(), []);
  const isTodayDisabled = React.useMemo(
    () => isIsoDateDisabled(todayIso, constraints),
    [todayIso, constraints],
  );

  const pattern = React.useMemo(
    () => resolvePattern(format, locale),
    [format, locale],
  );
  const { order, separators } = pattern;

  const activeParts: DraftDateParts = parsed
    ? { year: parsed.year, month: parsed.month, day: parsed.day }
    : draftParts;

  const hasDraft =
    !hasValue &&
    (draftParts.day !== null ||
      draftParts.month !== null ||
      draftParts.year !== null);

  const isCustomTextPlaceholder =
    !hasValue &&
    !hasDraft &&
    Boolean(placeholder) &&
    !/^[-/.\sydm]+$/i.test(placeholder ?? "");

  function updateTypingState(
    next:
      | { segment: DateSegmentKind; raw: string }
      | null
      | ((
          prev: { segment: DateSegmentKind; raw: string } | null,
        ) => { segment: DateSegmentKind; raw: string } | null),
  ) {
    const resolved =
      typeof next === "function" ? next(typingStateRef.current) : next;
    typingStateRef.current = resolved;
    setTypingState(resolved);
  }

  function updateDraftParts(next: DraftDateParts) {
    draftPartsRef.current = next;
    setDraftParts(next);
  }

  function commitValue(nextIso: string) {
    if (!isControlled) {
      setInternalValue(nextIso);
    }
    onChange?.(nextIso);
    const nextParsed = parseIsoDate(nextIso);
    if (nextParsed) {
      updateDraftParts({ year: null, month: null, day: null });
      setCalendarMonth(
        formatYearMonth({
          year: Math.max(fromYear, Math.min(toYear, nextParsed.year)),
          month: nextParsed.month,
        }),
      );
    }
  }

  function commitParts(next: DraftDateParts) {
    updateDraftParts(next);
    if (next.year === null || next.month === null || next.day === null) {
      if (hasValue) {
        commitValue("");
      }
      return;
    }
    const clampedYear = Math.max(fromYear, Math.min(toYear, next.year));
    const clampedMonth = Math.max(1, Math.min(12, next.month));
    const maxDay = getDaysInMonth(clampedYear, clampedMonth);
    const clampedDay = Math.max(1, Math.min(maxDay, next.day));
    let iso = formatIsoDate({
      year: clampedYear,
      month: clampedMonth,
      day: clampedDay,
    });
    iso = clampIsoDate(iso, minDate, maxDate);
    if (isIsoDateDisabled(iso, constraints)) {
      return;
    }
    commitValue(iso);
  }

  function focusSegment(seg: DateSegmentKind) {
    if (seg === "day") dayRef.current?.focus();
    else if (seg === "month") monthRef.current?.focus();
    else yearRef.current?.focus();
  }

  function moveAdjacentSegment(seg: DateSegmentKind, dir: -1 | 1) {
    const idx = order.indexOf(seg);
    const target = order[idx + dir];
    if (target) focusSegment(target);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (disabled) return;
    if (nextOpen) {
      const base =
        parsed ??
        parseIsoDate(clampIsoDate(getTodayIso(), minDate, maxDate))!;
      setCalendarMonth(
        formatYearMonth({
          year: Math.max(fromYear, Math.min(toYear, base.year)),
          month: base.month,
        }),
      );
    }
    setOpen(nextOpen);
  }

  function getBasePartsForStep(): ParsedIsoDate {
    if (parsed) return parsed;
    const draft = draftPartsRef.current;
    const fallback = parseIsoDate(clampIsoDate(todayIso, minDate, maxDate))!;
    const y = draft.year ?? fallback.year;
    const m = draft.month ?? fallback.month;
    const d = Math.min(draft.day ?? fallback.day, getDaysInMonth(y, m));
    return { year: y, month: m, day: d };
  }

  function stepSegment(seg: DateSegmentKind, delta: 1 | -1) {
    const base = getBasePartsForStep();
    if (seg === "day") {
      const maxD = getDaysInMonth(base.year, base.month);
      const nextDay = ((base.day - 1 + delta + maxD) % maxD) + 1;
      commitParts({ ...base, day: nextDay });
      return;
    }
    if (seg === "month") {
      const nextMonth = ((base.month - 1 + delta + 12) % 12) + 1;
      const maxD = getDaysInMonth(base.year, nextMonth);
      commitParts({
        year: base.year,
        month: nextMonth,
        day: Math.min(base.day, maxD),
      });
      return;
    }
    const nextYear = Math.max(fromYear, Math.min(toYear, base.year + delta));
    const maxD = getDaysInMonth(nextYear, base.month);
    commitParts({
      year: nextYear,
      month: base.month,
      day: Math.min(base.day, maxD),
    });
  }

  function commitSegmentNumber(seg: DateSegmentKind, num: number) {
    const current = parsed
      ? { year: parsed.year, month: parsed.month, day: parsed.day }
      : { ...draftPartsRef.current };

    if (seg === "day") {
      const maxD =
        current.year !== null && current.month !== null
          ? getDaysInMonth(current.year, current.month)
          : 31;
      commitParts({ ...current, day: Math.max(1, Math.min(maxD, num)) });
      return;
    }
    if (seg === "month") {
      const clampedM = Math.max(1, Math.min(12, num));
      const clampedD =
        current.year !== null && current.day !== null
          ? Math.min(current.day, getDaysInMonth(current.year, clampedM))
          : current.day;
      commitParts({ ...current, month: clampedM, day: clampedD });
      return;
    }
    const expanded = num < 100 ? 2000 + num : num;
    const clampedY = Math.max(fromYear, Math.min(toYear, expanded));
    const clampedD =
      current.month !== null && current.day !== null
        ? Math.min(current.day, getDaysInMonth(clampedY, current.month))
        : current.day;
    commitParts({ ...current, year: clampedY, day: clampedD });
  }

  function handleSegmentKeyDown(
    seg: DateSegmentKind,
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
      moveAdjacentSegment(seg, -1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      updateTypingState(null);
      moveAdjacentSegment(seg, 1);
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      if (typingStateRef.current && typingStateRef.current.segment === seg) {
        if (seg === "year" && typingStateRef.current.raw.length > 1 && e.key === "Backspace") {
          updateTypingState({
            segment: "year",
            raw: typingStateRef.current.raw.slice(0, -1),
          });
        } else {
          updateTypingState(null);
        }
        return;
      }
      const base: DraftDateParts = parsed
        ? { year: parsed.year, month: parsed.month, day: parsed.day }
        : { ...draftPartsRef.current };
      if (base[seg] !== null) {
        commitParts({ ...base, [seg]: null });
        return;
      }
      if (e.key === "Backspace") {
        moveAdjacentSegment(seg, -1);
      }
      return;
    }

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      const digit = Number(e.key);
      const prevRaw =
        typingStateRef.current && typingStateRef.current.segment === seg
          ? typingStateRef.current.raw
          : "";

      if (seg === "day") {
        const active = parsed ?? draftPartsRef.current;
        const maxD =
          active.year !== null && active.month !== null
            ? getDaysInMonth(active.year, active.month)
            : 31;
        if (prevRaw === "") {
          if (digit >= 4) {
            commitSegmentNumber("day", digit);
            updateTypingState(null);
            queueMicrotask(() => moveAdjacentSegment("day", 1));
          } else {
            updateTypingState({ segment: "day", raw: e.key });
          }
        } else {
          const twoDigits = Number(`${prevRaw}${e.key}`);
          const finalVal =
            twoDigits >= 1 && twoDigits <= maxD
              ? twoDigits
              : twoDigits === 0
                ? 1
                : Math.max(1, digit);
          commitSegmentNumber("day", finalVal);
          updateTypingState(null);
          queueMicrotask(() => moveAdjacentSegment("day", 1));
        }
        return;
      }

      if (seg === "month") {
        if (prevRaw === "") {
          if (digit >= 2) {
            commitSegmentNumber("month", digit);
            updateTypingState(null);
            queueMicrotask(() => moveAdjacentSegment("month", 1));
          } else {
            updateTypingState({ segment: "month", raw: e.key });
          }
        } else {
          const twoDigits = Number(`${prevRaw}${e.key}`);
          const finalVal =
            twoDigits >= 1 && twoDigits <= 12
              ? twoDigits
              : twoDigits === 0
                ? 1
                : Math.max(1, digit);
          commitSegmentNumber("month", finalVal);
          updateTypingState(null);
          queueMicrotask(() => moveAdjacentSegment("month", 1));
        }
        return;
      }

      // Year (4 digits)
      const nextRaw = `${prevRaw}${e.key}`.slice(0, 4);
      if (nextRaw.length < 4) {
        updateTypingState({ segment: "year", raw: nextRaw });
      } else {
        commitSegmentNumber("year", Number(nextRaw));
        updateTypingState(null);
        queueMicrotask(() => moveAdjacentSegment("year", 1));
      }
    }
  }

  function handleSegmentPaste(
    seg: DateSegmentKind,
    e: React.ClipboardEvent<HTMLInputElement>,
  ) {
    if (disabled) return;
    const text = e.clipboardData.getData("text");
    const pasted = parsePastedDate(text, order);
    if (pasted) {
      e.preventDefault();
      updateTypingState(null);
      commitParts(pasted);
      return;
    }
    const digits = text.replace(/\D/g, "");
    if (!digits) return;
    e.preventDefault();
    updateTypingState(null);
    if (seg === "year") {
      commitSegmentNumber("year", Number(digits.slice(0, 4)));
    } else {
      commitSegmentNumber(seg, Number(digits.slice(0, 2)));
    }
  }

  function handleSegmentBlur(seg: DateSegmentKind) {
    const current = typingStateRef.current;
    if (current && current.segment === seg && current.raw !== "") {
      commitSegmentNumber(seg, Number(current.raw));
    }
    updateTypingState((prev) => (prev?.segment === seg ? null : prev));
  }

  function getSegmentDisplay(seg: DateSegmentKind): string {
    if (typingState && typingState.segment === seg) {
      return typingState.raw;
    }
    const val = activeParts[seg];
    if (val === null) return "";
    return seg === "year" ? pad4(val) : pad2(val);
  }

  function handleClear() {
    updateTypingState(null);
    updateDraftParts({ year: null, month: null, day: null });
    commitValue("");
    setOpen(false);
  }

  const fieldFrameClass = cn(
    "flex h-[44px] w-full min-w-0 items-center justify-between gap-1 rounded-sm border border-input bg-background px-2.5 text-foreground transition-colors duration-[180ms] ease-uaru hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-within:border-destructive aria-invalid:focus-within:ring-2 aria-invalid:focus-within:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:hover:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20",
    disabled && "pointer-events-none cursor-not-allowed opacity-50",
    className,
  );

  const panelElement = (
    <div className="flex flex-col gap-3">
      <DateCalendar
        mode="single"
        selected={hasValue ? currentValue : null}
        month={calendarMonth}
        onMonthChange={setCalendarMonth}
        onSelect={(iso) => {
          updateTypingState(null);
          commitValue(iso);
          if (!isMobile) {
            setOpen(false);
          }
        }}
        locale={locale}
        weekStartsOn={weekStartsOn}
        minDate={minDate}
        maxDate={maxDate}
        activeDates={activeDates}
        highlightedDates={highlightedDates}
        disabledDates={disabledDates}
        fromYear={fromYear}
        toYear={toYear}
        isMobile={isMobile}
        labels={labels}
      />

      <div className="flex items-center justify-between gap-2 border-t border-border pt-2.5">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={isTodayDisabled}
            onClick={() => {
              updateTypingState(null);
              commitValue(todayIso);
              if (!isMobile) {
                setOpen(false);
              }
            }}
            className="text-primary hover:text-primary"
          >
            {labels.today}
          </Button>
          {clearable && hasValue ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={handleClear}
              className="text-muted-foreground"
            >
              {labels.clear}
            </Button>
          ) : null}
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => setOpen(false)}
          className="h-8 px-3.5 text-[13px]"
        >
          {labels.done}
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <div
          data-slot="date-picker"
          data-status={dataStatus}
          aria-invalid={resolvedAriaInvalid}
          className="w-full"
        >
          {name ? (
            <input
              type="hidden"
              name={name}
              value={currentValue}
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
                  "cursor-pointer text-left outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 data-[status=error]:focus-visible:border-destructive data-[status=error]:focus-visible:ring-destructive/20 data-[status=warning]:focus-visible:border-amber-600 data-[status=warning]:focus-visible:ring-amber-500/20 data-[status=success]:focus-visible:border-emerald-700 data-[status=success]:focus-visible:ring-emerald-600/20",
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
              {hasValue
                ? formatDisplayDate(currentValue, {
                    format,
                    locale,
                    formatOptions,
                  })
                : (placeholder ?? formatPatternPlaceholder(pattern))}
            </span>
            <Calendar className="size-4 shrink-0 text-muted-foreground" />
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

  const maxDayForAria =
    activeParts.year !== null && activeParts.month !== null
      ? getDaysInMonth(activeParts.year, activeParts.month)
      : 31;

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <div
        data-slot="date-picker"
        data-status={dataStatus}
        aria-invalid={resolvedAriaInvalid}
        aria-disabled={disabled || undefined}
        className={fieldFrameClass}
        onClick={(e) => {
          if (e.target === e.currentTarget && !isCustomTextPlaceholder) {
            focusSegment(order[0]);
          }
        }}
      >
        {name ? (
          <input
            type="hidden"
            name={name}
            value={currentValue}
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
                className="flex flex-1 cursor-pointer items-center justify-between gap-2 text-left outline-none"
              />
            }
          >
            <span className="truncate font-mono text-[13px] text-muted-foreground/80">
              {placeholder}
            </span>
            <Calendar className="size-3.5 shrink-0 text-muted-foreground" />
          </PopoverTrigger>
        ) : (
          <>
            <div className="flex min-w-0 flex-1 items-center font-mono text-[13.5px] tabular-nums">
              {order.map((seg, idx) => {
                const segRef =
                  seg === "day" ? dayRef : seg === "month" ? monthRef : yearRef;
                const ariaLabel =
                  seg === "day"
                    ? labels.day
                    : seg === "month"
                      ? labels.month
                      : labels.year;
                const minVal = seg === "year" ? fromYear : 1;
                const maxVal =
                  seg === "year"
                    ? toYear
                    : seg === "month"
                      ? 12
                      : maxDayForAria;
                const segPlaceholder =
                  seg === "day" ? "dd" : seg === "month" ? "mm" : "yyyy";

                return (
                  <React.Fragment key={seg}>
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="select-none text-muted-foreground"
                      >
                        {separators[idx - 1]}
                      </span>
                    ) : null}
                    <input
                      ref={segRef}
                      id={idx === 0 ? id : undefined}
                      type="text"
                      readOnly
                      role="spinbutton"
                      inputMode="numeric"
                      autoComplete="off"
                      disabled={disabled}
                      aria-label={ariaLabel}
                      aria-invalid={resolvedAriaInvalid}
                      aria-valuemin={minVal}
                      aria-valuemax={maxVal}
                      aria-valuenow={activeParts[seg] ?? undefined}
                      placeholder={segPlaceholder}
                      value={getSegmentDisplay(seg)}
                      onPaste={(e) => handleSegmentPaste(seg, e)}
                      onKeyDown={(e) => handleSegmentKeyDown(seg, e)}
                      onBlur={() => handleSegmentBlur(seg)}
                      className={cn(
                        "cursor-default select-none rounded-[3px] bg-transparent text-center text-foreground caret-transparent outline-none placeholder:text-muted-foreground/60 focus:bg-primary/10 focus:text-primary",
                        seg === "year" ? "w-[4.2ch]" : "w-[2.4ch]",
                      )}
                    />
                  </React.Fragment>
                );
              })}
            </div>

            <PopoverTrigger
              render={
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={labels.openPicker}
                  className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                />
              }
            >
              <Calendar className="size-3.5" />
            </PopoverTrigger>
          </>
        )}
      </div>
      <PopoverContent
        align="end"
        sideOffset={6}
        className="z-[60] w-auto max-w-[calc(100vw-2rem)] p-3"
      >
        {panelElement}
      </PopoverContent>
    </Popover>
  );
}

export { DateCalendar, DatePicker };
