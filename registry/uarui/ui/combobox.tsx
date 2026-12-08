"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Searchable combobox built on `@base-ui/react/combobox`.
 *
 * Supports three primary patterns:
 *
 * 1. **Searchable single select**
 * ```tsx
 * <Combobox items={frameworks}>
 *   <ComboboxInput placeholder="Select framework..." showClear />
 *   <ComboboxContent>
 *     <ComboboxEmpty>No framework found.</ComboboxEmpty>
 *     <ComboboxList>
 *       {(item) => (
 *         <ComboboxItem key={item} value={item}>
 *           {item}
 *         </ComboboxItem>
 *       )}
 *     </ComboboxList>
 *   </ComboboxContent>
 * </Combobox>
 * ```
 *
 * 2. **Multiple select with chips**
 * ```tsx
 * <Combobox items={roles} multiple>
 *   <ComboboxChips>
 *     <ComboboxValue>
 *       {(selected: string[]) => (
 *         <>
 *           {selected.map((item) => (
 *             <ComboboxChip key={item}>{item}</ComboboxChip>
 *           ))}
 *           <ComboboxChipsInput
 *             placeholder={selected.length === 0 ? "Assign roles..." : undefined}
 *           />
 *         </>
 *       )}
 *     </ComboboxValue>
 *   </ComboboxChips>
 *   <ComboboxContent>
 *     <ComboboxEmpty>No matching roles.</ComboboxEmpty>
 *     <ComboboxList>
 *       {(item) => (
 *         <ComboboxItem key={item} value={item}>
 *           {item}
 *         </ComboboxItem>
 *       )}
 *     </ComboboxList>
 *   </ComboboxContent>
 * </Combobox>
 * ```
 *
 * 3. **Creatable tags** (controlled `inputValue`; render a `"Create"` item when the query has no exact match)
 * ```tsx
 * const [tags, setTags] = useState(["Ops", "Billing", "Urgent"]);
 * const [selected, setSelected] = useState<string[]>([]);
 * const [query, setQuery] = useState("");
 * const { contains } = useComboboxFilter({ multiple: true, value: selected });
 * const trimmed = query.trim();
 * const filtered = tags.filter((tag) => contains(tag, trimmed));
 * const canCreate =
 *   trimmed.length > 0 &&
 *   !tags.some((tag) => tag.toLowerCase() === trimmed.toLowerCase());
 * const createValue = `__create__:${trimmed}`;
 *
 * <Combobox
 *   multiple
 *   items={canCreate ? [...filtered, createValue] : filtered}
 *   filter={null}
 *   value={selected}
 *   inputValue={query}
 *   onInputValueChange={setQuery}
 *   onValueChange={(next) => {
 *     const hasCreate = next.includes(createValue);
 *     const cleaned = next.filter((v) => v !== createValue);
 *     if (hasCreate) {
 *       setTags((prev) => [...prev, trimmed]);
 *       setSelected([...cleaned, trimmed]);
 *       setQuery("");
 *     } else {
 *       setSelected(cleaned);
 *     }
 *   }}
 * >
 *   ...
 * </Combobox>
 * ```
 */

/* ───────────────────────────────────────────────────────────────────────────
 * Types & Shared Styles
 * ─────────────────────────────────────────────────────────────────────────── */

export type ComboboxSize = "default" | "sm" | "xs";
export type ComboboxFieldStatus = "default" | "error" | "warning" | "success";

const COMBOBOX_INPUT_SIZE_CLASSES: Record<ComboboxSize, string> = {
  default: "h-[44px] px-3.5 text-[15px]",
  sm: "h-9 px-3 text-[14px]",
  xs: "h-8 px-2.5 text-[13px]",
};

const COMBOBOX_CHIPS_SIZE_CLASSES: Record<ComboboxSize, string> = {
  default: "min-h-[44px] text-[15px]",
  sm: "min-h-9 text-[14px]",
  xs: "min-h-8 text-[13px]",
};

const COMBOBOX_CONTROL_STATUS_CLASSES =
  "border border-input bg-background text-foreground transition-colors duration-[180ms] ease-uaru outline-none hover:border-border-strong focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-invalid:border-destructive data-invalid:ring-2 data-invalid:ring-destructive/20 data-invalid:focus-within:border-destructive data-invalid:focus-within:ring-2 data-invalid:focus-within:ring-destructive/20 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-2 has-[[aria-invalid=true]]:ring-destructive/20 has-[[aria-invalid=true]]:focus-within:border-destructive has-[[aria-invalid=true]]:focus-within:ring-2 has-[[aria-invalid=true]]:focus-within:ring-destructive/20 has-[[data-invalid]]:border-destructive has-[[data-invalid]]:ring-2 has-[[data-invalid]]:ring-destructive/20 has-[[data-invalid]]:focus-within:border-destructive has-[[data-invalid]]:focus-within:ring-2 has-[[data-invalid]]:focus-within:ring-destructive/20 data-[status=error]:border-destructive data-[status=error]:hover:border-destructive data-[status=error]:focus-within:border-destructive data-[status=error]:focus-within:ring-2 data-[status=error]:focus-within:ring-destructive/20 data-[status=warning]:border-amber-500/80 data-[status=warning]:hover:border-amber-600 data-[status=warning]:focus-within:border-amber-600 data-[status=warning]:focus-within:ring-2 data-[status=warning]:focus-within:ring-amber-500/20 data-[status=success]:border-emerald-600/70 data-[status=success]:hover:border-emerald-700 data-[status=success]:focus-within:border-emerald-700 data-[status=success]:focus-within:ring-2 data-[status=success]:focus-within:ring-emerald-600/20 data-disabled:cursor-not-allowed data-disabled:opacity-50 has-disabled:cursor-not-allowed has-disabled:opacity-50";

function resolveClassName<TState>(
  baseClassName: string,
  className: string | ((state: TState) => string | undefined) | undefined,
) {
  if (typeof className === "function") {
    return (state: TState) => cn(baseClassName, className(state));
  }
  return cn(baseClassName, className);
}

/* ───────────────────────────────────────────────────────────────────────────
 * Anchor Context (bridges ComboboxChips <-> ComboboxContent automatically)
 * ─────────────────────────────────────────────────────────────────────────── */

interface ComboboxAnchorContextValue {
  anchorEl: HTMLDivElement | null;
  setAnchorEl: React.Dispatch<React.SetStateAction<HTMLDivElement | null>>;
}

const ComboboxAnchorContext =
  React.createContext<ComboboxAnchorContextValue | null>(null);

/* ───────────────────────────────────────────────────────────────────────────
 * Root & Value
 * ─────────────────────────────────────────────────────────────────────────── */

function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>(props: ComboboxPrimitive.Root.Props<Value, Multiple, Item>) {
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);
  const anchorContext = React.useMemo(
    () => ({ anchorEl, setAnchorEl }),
    [anchorEl],
  );

  return (
    <ComboboxAnchorContext value={anchorContext}>
      <ComboboxPrimitive.Root {...props} />
    </ComboboxAnchorContext>
  );
}

const ComboboxValue = ComboboxPrimitive.Value;
const ComboboxCollection = ComboboxPrimitive.Collection;
const useComboboxFilter = ComboboxPrimitive.useFilter;

/* ───────────────────────────────────────────────────────────────────────────
 * Input & Trigger
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ComboboxInputProps
  extends Omit<ComboboxPrimitive.Input.Props, "size" | "className"> {
  size?: ComboboxSize;
  status?: ComboboxFieldStatus;
  showTrigger?: boolean;
  showClear?: boolean;
  className?: string;
}

function ComboboxInput({
  size = "default",
  status = "default",
  showTrigger = true,
  showClear = false,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxInputProps) {
  const effectiveStatus = status !== "default" ? status : undefined;
  const isInvalid =
    ariaInvalid === true || ariaInvalid === "true" || status === "error";
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      data-size={size}
      data-status={effectiveStatus}
      data-invalid={isInvalid ? "" : undefined}
      className={cn(
        "flex w-full min-w-0 items-center gap-1.5 rounded-sm",
        COMBOBOX_CONTROL_STATUS_CLASSES,
        COMBOBOX_INPUT_SIZE_CLASSES[size],
        className,
      )}
    >
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        aria-invalid={effectiveAriaInvalid}
        className="h-full min-w-0 flex-1 bg-transparent text-inherit outline-none placeholder:text-muted-foreground/70 disabled:cursor-not-allowed"
        {...props}
      />
      {showClear && (
        <ComboboxPrimitive.Clear
          data-slot="combobox-clear"
          aria-label="Clear selection"
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              className="size-6 shrink-0 rounded-[6px] text-muted-foreground hover:text-foreground"
            />
          }
        >
          <XIcon className="size-3.5" aria-hidden="true" />
        </ComboboxPrimitive.Clear>
      )}
      {showTrigger && (
        <ComboboxPrimitive.Trigger
          data-slot="combobox-trigger"
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              className="-mr-1 size-6 shrink-0 rounded-[6px] text-muted-foreground hover:text-foreground [&[data-popup-open]>svg]:rotate-180"
            />
          }
        >
          <ChevronDownIcon
            className="pointer-events-none size-4 shrink-0 transition-transform duration-[180ms] ease-uaru motion-reduce:transition-none"
            aria-hidden="true"
          />
        </ComboboxPrimitive.Trigger>
      )}
    </ComboboxPrimitive.InputGroup>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Multiple Chips
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ComboboxChipsProps
  extends Omit<ComboboxPrimitive.Chips.Props, "className"> {
  size?: ComboboxSize;
  status?: ComboboxFieldStatus;
  className?: string;
}

function ComboboxChips({
  size = "default",
  status = "default",
  className,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxChipsProps) {
  const anchorCtx = React.use(ComboboxAnchorContext);
  const effectiveStatus = status !== "default" ? status : undefined;
  const isInvalid =
    ariaInvalid === true || ariaInvalid === "true" || status === "error";
  const effectiveAriaInvalid =
    ariaInvalid ?? (status === "error" ? true : undefined);

  const setChipsRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      anchorCtx?.setAnchorEl(node);
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [anchorCtx, ref],
  );

  return (
    <ComboboxPrimitive.Chips
      ref={setChipsRef}
      data-slot="combobox-chips"
      data-size={size}
      data-status={effectiveStatus}
      data-invalid={isInvalid ? "" : undefined}
      aria-invalid={effectiveAriaInvalid}
      className={cn(
        "flex w-full min-w-0 flex-wrap items-center gap-1.5 rounded-sm px-2 py-1.5",
        COMBOBOX_CONTROL_STATUS_CLASSES,
        COMBOBOX_CHIPS_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}

export interface ComboboxChipProps
  extends Omit<ComboboxPrimitive.Chip.Props, "className"> {
  removeLabel?: string;
  className?: string;
}

function ComboboxChip({
  removeLabel = "Remove",
  className,
  children,
  ...props
}: ComboboxChipProps) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex h-7 items-center gap-1 rounded-[6px] border border-border bg-surface pl-2 pr-1 text-[13px] text-foreground outline-none data-highlighted:bg-accent data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ComboboxPrimitive.ChipRemove
        data-slot="combobox-chip-remove"
        aria-label={removeLabel}
        className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-muted-foreground transition-colors duration-[150ms] ease-uaru hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
      >
        <XIcon className="size-3" aria-hidden="true" />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
}

export type ComboboxChipsInputProps = Omit<
  ComboboxPrimitive.Input.Props,
  "size" | "className"
> & {
  className?: string;
};

function ComboboxChipsInput({ className, ...props }: ComboboxChipsInputProps) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chips-input"
      className={cn(
        "h-7 min-w-24 flex-1 bg-transparent px-1 text-[14px] text-foreground outline-none placeholder:text-muted-foreground/70 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * Popup & List Content
 * ─────────────────────────────────────────────────────────────────────────── */

export interface ComboboxContentProps
  extends Omit<ComboboxPrimitive.Popup.Props, "className">,
    Pick<
      ComboboxPrimitive.Positioner.Props,
      "side" | "sideOffset" | "align" | "alignOffset" | "anchor"
    > {
  className?: string;
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  anchor,
  children,
  ...props
}: ComboboxContentProps) {
  const anchorCtx = React.use(ComboboxAnchorContext);

  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor ?? anchorCtx?.anchorEl}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            "relative isolate z-50 flex max-h-[min(var(--available-height),20rem)] min-w-[max(8rem,var(--anchor-width))] origin-(--transform-origin) flex-col overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md transition-[opacity,transform] duration-[160ms] ease-[var(--ease-out)] data-ending-style:scale-[0.96] data-ending-style:opacity-0 data-starting-style:scale-[0.96] data-starting-style:opacity-0 motion-reduce:transition-opacity motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100",
            className,
          )}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={resolveClassName(
        "overflow-y-auto scroll-py-1 p-1 empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={resolveClassName(
        "relative flex w-full cursor-pointer items-center gap-1.5 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2 truncate">
        {children}
      </span>
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none size-3.5" aria-hidden="true" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={resolveClassName(
        "px-3 py-6 text-center text-[13px] text-muted-foreground empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={resolveClassName("py-0.5", className)}
      {...props}
    />
  );
}

function ComboboxGroupLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-group-label"
      className={resolveClassName(
        "px-2 py-1.5 text-[11.5px] font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={resolveClassName(
        "pointer-events-none -mx-1 my-1 h-px bg-border",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxStatus({
  className,
  ...props
}: ComboboxPrimitive.Status.Props) {
  return (
    <ComboboxPrimitive.Status
      data-slot="combobox-status"
      className={resolveClassName(
        "px-2.5 py-2 text-[12.5px] text-muted-foreground empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

export {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxValue,
  useComboboxFilter,
};
