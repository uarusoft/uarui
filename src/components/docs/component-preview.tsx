"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { useForm } from "@tanstack/react-form";
import { ChevronDown, Mail, Plus, Search, UploadCloud, X } from "lucide-react";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { Badge } from "@registry/uarui/ui/badge";
import { Button, ButtonArrow } from "@registry/uarui/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@registry/uarui/ui/card";
import { Checkbox } from "@registry/uarui/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@registry/uarui/ui/collapsible";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxFilter,
} from "@registry/uarui/ui/combobox";
import {
  DatePicker,
  addDaysIso,
  isWeekend,
} from "@registry/uarui/ui/date-picker";
import {
  DateRangePicker,
  type DateRangePreset,
} from "@registry/uarui/ui/date-range-picker";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@registry/uarui/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@registry/uarui/ui/dropdown-menu";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldMessage,
  FieldSet,
} from "@registry/uarui/ui/field";
import {
  FileUploadClear,
  FileUploadDropzone,
  FileUploadError,
  FileUploadInput,
  FileUploadList,
  type FileUploadOnUploadHelpers,
  FileUploadRoot,
  FileUploadTrigger,
  formatFileSize,
  useFileUpload,
} from "@registry/uarui/ui/file-upload";
import {
  Form,
  FormField,
  FormMessage,
  FormSection,
  getFormErrorMessage,
  useFormField,
} from "@registry/uarui/ui/form";
import { Input } from "@registry/uarui/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@registry/uarui/ui/input-group";
import { Label } from "@registry/uarui/ui/label";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@registry/uarui/ui/navigation-menu";
import {
  NumberInput,
  NumberInputDecrement,
  NumberInputField,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputRoot,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@registry/uarui/ui/number-input";
import { PopConfirm } from "@registry/uarui/ui/pop-confirm";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@registry/uarui/ui/popover";
import {
  Progress,
  ProgressRing,
  ProgressSegmented,
  ProgressSteps,
  type ProgressStepItem,
} from "@registry/uarui/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@registry/uarui/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@registry/uarui/ui/sheet";
import {
  Toaster,
  ToastStatusIcon,
  createSonner,
  toast,
  type ToastPosition,
  type ToastType,
} from "@registry/uarui/ui/sonner";
import { Switch } from "@registry/uarui/ui/switch";
import { Textarea } from "@registry/uarui/ui/textarea";
import { TimePicker } from "@registry/uarui/ui/time-picker";
import { CopyButton } from "@/components/docs/copy-button";
import {
  DataTableCustomLoaderDemo,
  DataTableGroupedDemo,
  DataTableHeroDemo,
  DataTablePowerSearchDemo,
  DataTableReorderDemo,
  DataTableServerModeDemo,
  DataTableTreeDemo,
} from "@/components/docs/data-table-demos";
import { DICTIONARIES, type Locale } from "@/i18n/dictionaries";
import type { DemoId } from "@/lib/registry-catalog";
import { cn } from "@/lib/utils";

function TimePickerHeroDemo() {
  const [value, setValue] = useState("08:30");
  return (
    <div className="w-48">
      <TimePicker value={value} onChange={setValue} />
    </div>
  );
}

function TimePicker12hDemo() {
  const [value, setValue] = useState("14:45");
  return (
    <div className="w-52">
      <TimePicker value={value} onChange={setValue} format="12h" clearable />
    </div>
  );
}

function TimePickerSecondsDemo() {
  const [value, setValue] = useState("17:30:00");
  return (
    <div className="w-52">
      <TimePicker
        value={value}
        onChange={setValue}
        allowSeconds
        includeSeconds
      />
    </div>
  );
}

function SelectSizesDemo() {
  const items = {
    br: "Brazil",
    us: "United States",
    de: "Germany",
  };

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="select-size-default">Default (44px)</Label>
        <Select defaultValue="br" items={items}>
          <SelectTrigger id="select-size-default" size="default" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br">Brazil</SelectItem>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="select-size-sm">Small — sm (36px)</Label>
        <Select defaultValue="us" items={items}>
          <SelectTrigger id="select-size-sm" size="sm" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br">Brazil</SelectItem>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="select-size-xs">Compact — xs (32px)</Label>
        <Select defaultValue="de" items={items}>
          <SelectTrigger id="select-size-xs" size="xs" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br">Brazil</SelectItem>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function ProgressHeroDemo() {
  const [value, setValue] = useState(64);
  const isComplete = value >= 100;

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress
        value={value}
        tone={isComplete ? "success" : "default"}
        label="Syncing operational ledger"
        description={
          isComplete
            ? "All 420 records synchronized."
            : "Processing batch 3 of 5…"
        }
        showValue
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => setValue((prev) => Math.max(0, prev - 15))}
        >
          -15%
        </Button>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => setValue((prev) => Math.min(100, prev + 15))}
        >
          +15%
        </Button>
        <Button
          type="button"
          size="xs"
          onClick={() => setValue(100)}
        >
          Complete
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={() => setValue(25)}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

function ProgressSegmentedDemo() {
  const [batchPct, setBatchPct] = useState(60);

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="flex flex-col gap-2.5">
        <ProgressSegmented
          value={batchPct}
          segments={10}
          tone={batchPct >= 100 ? "success" : "default"}
          label="Batch import"
          valueLabel={`${Math.round(batchPct / 10)} / 10 chunks`}
        />
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={batchPct}
            aria-label="Batch import percentage"
            onChange={(e) => setBatchPct(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => setBatchPct((v) => (v >= 100 ? 0 : v + 20))}
          >
            Step
          </Button>
        </div>
      </div>

      <ProgressSegmented
        value={82}
        segments={12}
        tone="warning"
        size="sm"
        label="Storage quota"
        description="82 GB of 100 GB workspace capacity allocated."
        showValue
      />
    </div>
  );
}

function ProgressRingDemo() {
  const [progress, setProgress] = useState(74);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <ProgressRing size="sm" value={38} label="Queued" />
        <ProgressRing size="default" value={progress} label="Transfer" />
        <ProgressRing size="lg" value={100} tone="success" label="Verified" />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => setProgress((v) => Math.max(0, v - 20))}
        >
          -20%
        </Button>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => setProgress((v) => Math.min(100, v + 20))}
        >
          +20%
        </Button>
        <Button
          type="button"
          size="xs"
          onClick={() => setProgress((v) => (v >= 100 ? 35 : 100))}
        >
          {progress >= 100 ? "Reset" : "Complete"}
        </Button>
      </div>
    </div>
  );
}

const PROGRESS_PIPELINE_STEPS: ProgressStepItem[] = [
  { label: "Upload CSV", description: "4.2 MB received" },
  { label: "Validate schema", description: "1,280 rows checked" },
  { label: "Sync ledger", description: "Writing entries" },
  { label: "Publish", description: "Notify team" },
];

function ProgressStepsDemo() {
  const [currentStep, setCurrentStep] = useState(2);
  const [indeterminate, setIndeterminate] = useState(true);

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <ProgressSteps
        steps={PROGRESS_PIPELINE_STEPS}
        currentStep={currentStep}
        indeterminate={indeterminate}
        tone={
          currentStep >= PROGRESS_PIPELINE_STEPS.length ? "success" : "default"
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="xs"
          disabled={currentStep <= 0}
          onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
        >
          Prev step
        </Button>
        <Button
          type="button"
          variant="outline"
          size="xs"
          disabled={currentStep >= PROGRESS_PIPELINE_STEPS.length}
          onClick={() =>
            setCurrentStep((s) =>
              Math.min(PROGRESS_PIPELINE_STEPS.length, s + 1),
            )
          }
        >
          Next step
        </Button>
        <Button
          type="button"
          size="xs"
          variant={indeterminate ? "default" : "outline"}
          onClick={() => setIndeterminate((v) => !v)}
        >
          Toggle loading
        </Button>
      </div>
    </div>
  );
}

function ProgressIndeterminateDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Progress
        value={null}
        label="Indexing search tokens"
        description="Waiting for background worker…"
      />
      <ProgressSegmented
        value={null}
        segments={10}
        label="Reconciling partitions"
      />
      <div className="flex items-center gap-4 pt-1">
        <ProgressRing size="sm" value={null} label="Connecting" />
        <ProgressRing size="default" value={null} label="Syncing" />
      </div>
    </div>
  );
}

function SonnerHeroDemo() {
  return (
    <Button
      onClick={() =>
        toast.success("Deployment synced", {
          description: "Registry updated with 24 components.",
          action: {
            label: "Undo",
            onClick: () => toast.info("Reverted deployment"),
          },
        })
      }
    >
      Show toast
    </Button>
  );
}

function SonnerTypesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast("Event scheduled", { description: "Dec 8, 2026 at 09:00" })
        }
      >
        Default
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.success("Batch approved", {
            description: "42 rows committed.",
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.info("Sync running", { description: "2 queues active." })
        }
      >
        Info
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.warning("Low stock", {
            description: "SKU-104 below threshold.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.error("Export failed", { description: "Upstream timeout." })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast("Order archived", {
            description: "Moved PO-2026-0412 to archive.",
            action: {
              label: "Undo",
              onClick: () => toast.info("Restored PO-2026-0412"),
            },
          })
        }
      >
        With action
      </Button>
      <Button
        size="sm"
        onClick={() => {
          toast("Queued invoice #1041");
          toast.info("Validating tax rules");
          toast.success("Ledger synchronized");
        }}
      >
        Stack 3
      </Button>
    </div>
  );
}

const SONNER_POSITIONS: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

function SonnerPositionsDemo() {
  const [position, setPosition] = useState<ToastPosition>("top-right");
  const { toast: localToast, toastManager: localManager } = useMemo(
    () => createSonner(),
    [],
  );

  return (
    <>
      <Toaster manager={localManager} position={position} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SONNER_POSITIONS.map((pos) => (
          <Button
            key={pos}
            type="button"
            size="xs"
            variant={position === pos ? "default" : "outline"}
            onClick={() => {
              setPosition(pos);
              localToast(`Position: ${pos}`, {
                description: "Hover to expand or swipe to dismiss.",
              });
            }}
          >
            {pos}
          </Button>
        ))}
      </div>
    </>
  );
}

function SonnerLoadingDemo() {
  const timersRef = useRef<Set<ReturnType<typeof setInterval>>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) {
        clearInterval(timer);
      }
      timers.clear();
    };
  }, []);

  const runPromise = () => {
    void toast.promise(
      new Promise<void>((resolve) => setTimeout(resolve, 1800)),
      {
        loading: "Syncing orders…",
        success: "Orders synced",
        error: "Sync failed",
      },
    );
  };

  const runDeterminate = () => {
    const id = toast.loading("Uploading archive.zip", {
      description: "Preparing transfer…",
      progress: 0,
    });
    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + 10);
      if (pct >= 100) {
        clearInterval(timer);
        timersRef.current.delete(timer);
        toast.update(id, {
          type: "success",
          title: "Upload complete",
          description: "archive.zip · 4.2 MB",
          progress: 100,
        });
      } else {
        toast.progress(id, pct, {
          description: `Transferring ${pct}%…`,
        });
      }
    }, 110);
    timersRef.current.add(timer);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="sm" onClick={runPromise}>
        Indeterminate (Promise)
      </Button>
      <Button size="sm" onClick={runDeterminate}>
        Determinate (0–100%)
      </Button>
    </div>
  );
}

function SonnerCustomDemo() {
  const { toast: localToast, toastManager: localManager } = useMemo(
    () => createSonner(),
    [],
  );

  return (
    <>
      <Toaster
        manager={localManager}
        position="bottom-left"
        renderToast={(t) => (
          <div className="flex items-start gap-3 rounded-md border border-border bg-card p-3.5 shadow-md">
            <ToastStatusIcon type={(t.type as ToastType) ?? "info"} />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                System notice
              </p>
              <ToastPrimitive.Title className="text-[13.5px] font-medium text-foreground">
                {t.title}
              </ToastPrimitive.Title>
              {t.description != null && (
                <ToastPrimitive.Description className="text-[12.5px] text-muted-foreground">
                  {t.description}
                </ToastPrimitive.Description>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Close"
              className="size-6 -mr-1 -mt-0.5 shrink-0 rounded-[6px] text-muted-foreground hover:text-foreground"
              onClick={() => localToast.dismiss(t.id)}
            >
              <X className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        )}
      />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            localToast.info("Pipeline queued", {
              description: "3 jobs scheduled for worker-02.",
            })
          }
        >
          Custom default card
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() =>
            localToast.custom((t) => (
              <div className="flex items-center justify-between gap-3 rounded-md bg-[#26251e] px-4 py-3 text-[#dfdedb] shadow-lg">
                <span className="text-[13px] font-medium">
                  Release v0.4.0 live on edge
                </span>
                <button
                  type="button"
                  onClick={() => localToast.dismiss(t.id)}
                  className="cursor-pointer text-[12px] text-[#9e9d99] hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            ))
          }
        >
          One-off custom
        </Button>
      </div>
    </>
  );
}

function DatePickerHeroDemo() {
  const [date, setDate] = useState("2026-12-08");
  return (
    <div className="w-56">
      <DatePicker value={date} onChange={setDate} clearable />
    </div>
  );
}

function DatePickerActiveDatesDemo() {
  return (
    <div className="w-56">
      <DatePicker
        defaultValue="2026-12-10"
        activeDates={[
          "2026-12-09",
          "2026-12-10",
          "2026-12-14",
          "2026-12-15",
          "2026-12-18",
          "2026-12-22",
        ]}
        highlightedDates={["2026-12-10", "2026-12-18"]}
      />
    </div>
  );
}

function DatePickerConstraintsDemo() {
  return (
    <div className="w-56">
      <DatePicker
        defaultValue="2026-12-08"
        minDate="2026-12-01"
        maxDate="2026-12-31"
        disabledDates={isWeekend}
        format="yyyy-mm-dd"
      />
    </div>
  );
}

function DatePickerYearBirthDemo() {
  return (
    <div className="w-56">
      <DatePicker
        fromYear={1940}
        toYear={2026}
        defaultValue="1994-05-18"
        locale="pt-BR"
      />
    </div>
  );
}

const INTL_LOCALES = ["pt-BR", "en-US", "de-DE", "ko-KR", "ja-JP"] as const;

function DatePickerLocaleDemo() {
  const [locale, setLocale] = useState<(typeof INTL_LOCALES)[number]>("pt-BR");
  const [date, setDate] = useState("2026-12-08");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {INTL_LOCALES.map((code) => (
          <Button
            key={code}
            type="button"
            size="xs"
            variant={locale === code ? "default" : "outline"}
            onClick={() => setLocale(code)}
          >
            {code}
          </Button>
        ))}
      </div>
      <div className="w-56">
        <DatePicker value={date} onChange={setDate} locale={locale} />
      </div>
    </div>
  );
}

const DATE_RANGE_PRESETS: DateRangePreset[] = [
  {
    label: "Last 7 days",
    value: { from: addDaysIso("2026-12-08", -6), to: "2026-12-08" },
  },
  {
    label: "Next 14 days",
    value: { from: "2026-12-08", to: addDaysIso("2026-12-08", 13) },
  },
  {
    label: "December 2026",
    value: { from: "2026-12-01", to: "2026-12-31" },
  },
  {
    label: "Q4 2026",
    value: { from: "2026-10-01", to: "2026-12-31" },
  },
];

function InputCharacterCountDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-input-count-en">Headline</Label>
        <Input
          id="demo-input-count-en"
          characterCount
          maxLength={60}
          defaultValue="Quarterly operations sync"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="demo-input-count-pt">Título curto</Label>
        <Input
          id="demo-input-count-pt"
          characterCount
          maxLength={60}
          characterCountLabel="caracteres"
          defaultValue="Resumo operacional"
        />
      </div>
    </div>
  );
}

function InputStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-state-default" required>
          Default
        </Label>
        <Input id="demo-state-default" placeholder="Enter SKU code..." />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-state-error" required>
          Error
        </Label>
        <Input id="demo-state-error" status="error" defaultValue="PO-12" />
        <FieldMessage status="error">Must match PO-YYYY-NNNN.</FieldMessage>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-state-warning">Warning</Label>
        <Input
          id="demo-state-warning"
          status="warning"
          defaultValue="TEMP-01"
        />
        <FieldMessage status="warning">
          Temporary prefix expires in 7 days.
        </FieldMessage>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="demo-state-success">Success</Label>
        <Input
          id="demo-state-success"
          status="success"
          defaultValue="PO-2026-0412"
        />
        <FieldMessage status="success">Code verified in registry.</FieldMessage>
      </div>
    </div>
  );
}

function FieldHeroDemo() {
  return (
    <FieldGroup className="max-w-md rounded-lg border border-border bg-card p-6">
      <Field required status="error">
        <FieldLabel>Order reference</FieldLabel>
        <Input status="error" defaultValue="PO-12" />
        <FieldMessage>Must match format PO-YYYY-NNNN.</FieldMessage>
      </Field>

      <Field status="warning">
        <FieldLabel>Batch quantity</FieldLabel>
        <NumberInput status="warning" defaultValue={980} min={1} max={1000} />
        <FieldDescription>
          Threshold alert starts above 950 units.
        </FieldDescription>
        <FieldMessage>Approaching warehouse capacity limit.</FieldMessage>
      </Field>

      <Field status="success">
        <FieldLabel>Fulfillment region</FieldLabel>
        <Select
          defaultValue="br-sp"
          items={{
            "br-sp": "São Paulo (BR-SP)",
            "br-am": "Manaus (BR-AM)",
          }}
        >
          <SelectTrigger status="success">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
        <FieldMessage>Warehouse route verified.</FieldMessage>
      </Field>

      <Field>
        <FieldLabel>Target dispatch date</FieldLabel>
        <DatePicker defaultValue="2026-12-15" />
      </Field>
    </FieldGroup>
  );
}

function FieldFieldsetDemo() {
  return (
    <FieldSet className="max-w-md rounded-lg border border-border bg-card p-6">
      <FieldLegend>Notification preferences</FieldLegend>
      <FieldDescription>
        Configure where operational alerts are delivered.
      </FieldDescription>
      <FieldGroup>
        <Field required>
          <FieldLabel>Operations channel</FieldLabel>
          <Input defaultValue="#ops-dispatch" />
        </Field>
        <Field orientation="horizontal">
          <div className="flex flex-col gap-0.5">
            <FieldLabel>Auto-retry failed jobs</FieldLabel>
            <FieldDescription>
              Automatically re-queue transient upstream failures.
            </FieldDescription>
          </div>
          <Switch defaultChecked />
        </Field>
        <Field orientation="horizontal">
          <div className="flex flex-col gap-0.5">
            <FieldLabel>Instant Telegram alerts</FieldLabel>
            <FieldDescription>
              Notify on-call staff immediately when a batch fails.
            </FieldDescription>
          </div>
          <Checkbox defaultChecked />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

const FORM_OPERATIONAL_TAGS = [
  "dispatch",
  "fragile",
  "cold-chain",
  "express",
  "customs",
];

const DEMO_ORDER_SCHEMA = z.object({
  orderCode: z
    .string()
    .trim()
    .min(3, "Order code must be at least 3 characters.")
    .max(40, "Maximum 40 characters."),
  amount: z.number().min(10, "Minimum order value is R$ 10,00."),
  priority: z.string().min(1, "Select a priority level."),
  dueDate: z.string().min(1, "Select a delivery date."),
  tags: z.array(z.string()).min(1, "Select at least one operational tag."),
  notes: z.string().max(200, "Maximum 200 characters."),
  autoNotify: z.boolean(),
  confirmed: z.boolean().refine((v) => v === true, {
    message: "Confirm review before submitting.",
  }),
});

function FormHeroDemo() {
  const form = useForm({
    defaultValues: {
      orderCode: "PO-2026-0412",
      amount: 1250,
      priority: "normal",
      dueDate: "2026-12-15",
      tags: [] as string[],
      notes: "",
      autoNotify: true,
      confirmed: false,
    },
    validators: {
      onSubmit: DEMO_ORDER_SCHEMA,
    },
    onSubmit: ({ value }) => {
      toast.success(`Order ${value.orderCode} submitted`, {
        description: `Priority: ${value.priority} · Due ${value.dueDate} · Tags: ${value.tags.join(", ")} · Carrier notify: ${value.autoNotify ? "on" : "off"}`,
      });
    },
  });

  return (
    <Form
      form={form}
      className="w-full max-w-md rounded-lg border border-border bg-card p-6"
    >
      <FormSection
        title="Dispatch Order"
        description="Validated with TanStack Form + Zod Standard Schema."
      >
        <form.Field name="orderCode">
          {(field) => {
            const hasError = Boolean(
              getFormErrorMessage(field.state.meta.errors),
            );
            return (
              <FormField field={field} required>
                <FieldLabel>Order code</FieldLabel>
                <Input
                  characterCount
                  maxLength={40}
                  status={hasError ? "error" : "default"}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <FormMessage />
              </FormField>
            );
          }}
        </form.Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <form.Field name="amount">
            {(field) => {
              const hasError = Boolean(
                getFormErrorMessage(field.state.meta.errors),
              );
              return (
                <FormField field={field} required>
                  <FieldLabel>Budget</FieldLabel>
                  <NumberInput
                    min={0}
                    step={50}
                    locale="pt-BR"
                    format={{ style: "currency", currency: "BRL" }}
                    stepperLayout="stacked"
                    status={hasError ? "error" : "default"}
                    value={field.state.value}
                    onValueChange={(val) => field.handleChange(val ?? 0)}
                  />
                  <FormMessage />
                </FormField>
              );
            }}
          </form.Field>

          <form.Field name="priority">
            {(field) => {
              const hasError = Boolean(
                getFormErrorMessage(field.state.meta.errors),
              );
              return (
                <FormField field={field} required>
                  <FieldLabel>Priority</FieldLabel>
                  <Select
                    value={field.state.value}
                    items={{
                      normal: "Normal",
                      express: "Express",
                      critical: "Critical",
                    }}
                    onValueChange={(val) => field.handleChange(val ?? "")}
                  >
                    <SelectTrigger status={hasError ? "error" : "default"}>
                      <SelectValue placeholder="Choose priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="express">Express</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormField>
              );
            }}
          </form.Field>
        </div>

        <form.Field name="dueDate">
          {(field) => {
            const hasError = Boolean(
              getFormErrorMessage(field.state.meta.errors),
            );
            return (
              <FormField field={field} required>
                <FieldLabel>Delivery date</FieldLabel>
                <DatePicker
                  status={hasError ? "error" : "default"}
                  value={field.state.value}
                  onChange={(val) => field.handleChange(val)}
                />
                <FormMessage />
              </FormField>
            );
          }}
        </form.Field>

        <form.Field name="tags">
          {(field) => {
            const hasError = Boolean(
              getFormErrorMessage(field.state.meta.errors),
            );
            return (
              <FormField field={field} required>
                <FieldLabel>Operational tags</FieldLabel>
                <Combobox
                  multiple
                  items={FORM_OPERATIONAL_TAGS}
                  value={field.state.value}
                  onValueChange={(next) => field.handleChange(next)}
                >
                  <ComboboxChips status={hasError ? "error" : "default"}>
                    <ComboboxValue>
                      {(values: string[]) => (
                        <Fragment>
                          {values.map((value) => (
                            <ComboboxChip key={value}>{value}</ComboboxChip>
                          ))}
                          <ComboboxChipsInput
                            placeholder={
                              values.length === 0 ? "Assign tags..." : undefined
                            }
                          />
                        </Fragment>
                      )}
                    </ComboboxValue>
                  </ComboboxChips>
                  <ComboboxContent>
                    <ComboboxEmpty>No matching tags.</ComboboxEmpty>
                    <ComboboxList>
                      {(item: string) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
                <FormMessage />
              </FormField>
            );
          }}
        </form.Field>

        <form.Field name="notes">
          {(field) => {
            const hasError = Boolean(
              getFormErrorMessage(field.state.meta.errors),
            );
            return (
              <FormField field={field}>
                <FieldLabel>Handling notes</FieldLabel>
                <Textarea
                  autoResize={{ maxHeight: 160 }}
                  characterCount
                  characterCountLabel="caracteres"
                  maxLength={200}
                  status={hasError ? "error" : "default"}
                  placeholder="Optional dock or carrier instructions..."
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                <FormMessage />
              </FormField>
            );
          }}
        </form.Field>

        <form.Field name="autoNotify">
          {(field) => (
            <FormField field={field}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <FieldLabel>Notify carrier automatically</FieldLabel>
                  <FieldDescription>
                    Send dispatch status updates as soon as the order is queued.
                  </FieldDescription>
                </div>
                <Switch
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked)}
                />
              </div>
            </FormField>
          )}
        </form.Field>

        <form.Field name="confirmed">
          {(field) => {
            const hasError = Boolean(
              getFormErrorMessage(field.state.meta.errors),
            );
            return (
              <FormField field={field} required>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <FieldLabel>Confirm dispatch checklist</FieldLabel>
                    <FieldDescription>
                      Quantities and delivery window verified.
                    </FieldDescription>
                  </div>
                  <Checkbox
                    status={hasError ? "error" : "default"}
                    checked={field.state.value}
                    onCheckedChange={(checked) =>
                      field.handleChange(Boolean(checked))
                    }
                  />
                </div>
                <FormMessage />
              </FormField>
            );
          }}
        </form.Field>
      </FormSection>

      <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => form.reset()}
        >
          Reset
        </Button>
        <Button type="submit" size="sm">
          Submit order
        </Button>
      </div>
    </Form>
  );
}

const RESERVED_SKU_CODES = new Set(["ADMIN", "TEST", "UARUI-00"]);

function AsyncSkuInput({
  value,
  onBlur,
  onChange,
}: {
  value: string;
  onBlur: () => void;
  onChange: (next: string) => void;
}) {
  const { status, isValidating } = useFormField();

  return (
    <div className="flex flex-col gap-1.5">
      <Input
        status={status}
        value={value}
        onBlur={onBlur}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. OPS-204"
      />
      {isValidating && (
        <span className="font-mono text-[11.5px] text-primary">
          Checking registry availability…
        </span>
      )}
    </div>
  );
}

function FormAsyncValidationDemo() {
  const form = useForm({
    defaultValues: {
      code: "",
    },
  });

  return (
    <Form
      form={form}
      className="w-full max-w-sm rounded-lg border border-border bg-card p-6"
    >
      <form.Field
        name="code"
        validators={{
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value }) => {
            const trimmed = value.trim().toUpperCase();
            if (!trimmed) return undefined;
            await new Promise((resolve) => setTimeout(resolve, 450));
            if (RESERVED_SKU_CODES.has(trimmed)) {
              return `Code "${trimmed}" is already reserved.`;
            }
            return undefined;
          },
        }}
      >
        {(field) => {
          const val = field.state.value.trim();
          const warning =
            val.length > 0 && val.length < 4
              ? "Short codes (< 4 chars) require manual review."
              : undefined;

          return (
            <FormField
              field={field}
              required
              warning={warning}
              showSuccess={val.length >= 4}
              successMessage="Code is available"
            >
              <FieldLabel>SKU prefix</FieldLabel>
              <AsyncSkuInput
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(next) => field.handleChange(next)}
              />
              <FieldDescription>
                Try &ldquo;ADMIN&rdquo;, &ldquo;AB&rdquo;, or
                &ldquo;OPS-204&rdquo;.
              </FieldDescription>
              <FormMessage />
            </FormField>
          );
        }}
      </form.Field>
    </Form>
  );
}

function TextareaCharacterCountDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-surface p-6">
      <Label htmlFor="demo-textarea-count">Release notes</Label>
      <Textarea
        id="demo-textarea-count"
        maxLength={240}
        characterCount
        characterCountLabel="caracteres"
        defaultValue="Updated operational workflows with real-time validation and tabular counters."
      />
    </div>
  );
}

function TextareaAutoResizeDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-surface p-6">
      <Label htmlFor="demo-textarea-autoresize">Operational summary</Label>
      <Textarea
        id="demo-textarea-autoresize"
        autoResize={{ maxHeight: 220 }}
        maxLength={400}
        characterCount
        characterCountLabel="caracteres"
        defaultValue={
          "Line 1: Import nightly supplier batches.\nLine 2: Validate SKU quantities and tax codes.\nLine 3: Type or paste more lines to watch this field grow smoothly up to 220px."
        }
      />
    </div>
  );
}

function DateRangePickerHeroDemo() {
  return (
    <div className="w-72">
      <DateRangePicker
        defaultValue={{ from: "2026-12-08", to: "2026-12-18" }}
      />
    </div>
  );
}

function DateRangePickerPresetsDemo() {
  return (
    <div className="w-72">
      <DateRangePicker
        presets={DATE_RANGE_PRESETS}
        defaultValue={{ from: "2026-12-02", to: "2026-12-08" }}
      />
    </div>
  );
}

function DateRangePickerConstraintsDemo() {
  return (
    <div className="w-72">
      <DateRangePicker
        defaultValue={{ from: "2026-12-08", to: "2026-12-11" }}
        minDate="2026-12-01"
        maxDate="2027-01-31"
        disabledDates={isWeekend}
        minDays={3}
        maxDays={14}
      />
    </div>
  );
}

function DateRangePickerLocaleDemo() {
  const [locale, setLocale] = useState<(typeof INTL_LOCALES)[number]>("pt-BR");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {INTL_LOCALES.map((code) => (
          <Button
            key={code}
            type="button"
            size="xs"
            variant={locale === code ? "default" : "outline"}
            onClick={() => setLocale(code)}
          >
            {code}
          </Button>
        ))}
      </div>
      <div className="w-72">
        <DateRangePicker
          locale={locale}
          formatOptions={{ day: "2-digit", month: "short", year: "numeric" }}
          defaultValue={{ from: "2026-12-08", to: "2026-12-18" }}
        />
      </div>
    </div>
  );
}

function DialogHeroDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit workspace
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Workspace profile</DialogTitle>
          <DialogDescription>
            Update internal portal details for your operations team.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="demo-workspace-name">Workspace name</Label>
            <Input id="demo-workspace-name" defaultValue="Uarusoft Ops" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="demo-workspace-owner">Operations lead</Label>
            <Input id="demo-workspace-owner" defaultValue="Ana Lima" />
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="sm" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button size="sm" />}>Save changes</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DialogSizesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="outline" size="sm" />}>
            Size: {size}
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Dialog ({size})</DialogTitle>
              <DialogDescription>
                Uses max-width preset &ldquo;{size}&rdquo; with concentric card
                geometry.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              Place form fields, summaries, or review tables inside DialogBody.
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button size="sm" />}>Done</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

function DialogDestructiveDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" size="sm" />}>
        Delete production batch
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Delete batch #PO-2026-0412?</DialogTitle>
          <DialogDescription>
            This permanently removes 42 queued records and cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="sm" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button variant="destructive" size="sm" />}>
            Delete batch
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NumberInputHeroDemo() {
  return (
    <div className="w-44">
      <NumberInput defaultValue={12} min={0} max={100} aria-label="Quantity" />
    </div>
  );
}

function NumberInputCurrencyDemo() {
  return (
    <div className="w-52">
      <NumberInput
        defaultValue={1250}
        step={10}
        min={0}
        locale="pt-BR"
        format={{ style: "currency", currency: "BRL" }}
        stepperLayout="stacked"
        aria-label="Unit price"
      />
    </div>
  );
}

function NumberInputScrubDemo() {
  return (
    <NumberInputRoot defaultValue={240} min={0} max={1000} className="w-48">
      <NumberInputScrubArea>
        <label
          htmlFor="demo-scrub-amount"
          className="text-[13px] font-medium text-foreground cursor-ew-resize"
        >
          Batch weight (kg)
        </label>
        <NumberInputScrubAreaCursor />
      </NumberInputScrubArea>
      <NumberInputGroup>
        <NumberInputDecrement className="w-10 border-r" />
        <NumberInputField id="demo-scrub-amount" className="text-center" />
        <NumberInputIncrement className="w-10 border-l" />
      </NumberInputGroup>
    </NumberInputRoot>
  );
}

function NumberInputSizesDemo() {
  return (
    <div className="flex w-48 flex-col gap-3">
      <NumberInput
        size="default"
        defaultValue={10}
        aria-label="Default 44px"
      />
      <NumberInput size="sm" defaultValue={10} aria-label="Small 36px" />
      <NumberInput
        size="sm"
        stepperLayout="none"
        defaultValue={0.15}
        step={0.05}
        min={0}
        max={1}
        format={{ style: "percent" }}
        aria-label="Discount rate"
      />
    </div>
  );
}

function FileUploadHeroDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="demo-invoice-file">Invoice PDF</Label>
      <FileUploadRoot id="demo-invoice-file" accept=".pdf">
        <FileUploadInput placeholder="Choose a PDF file..." />
      </FileUploadRoot>
    </div>
  );
}

function FileUploadInputMultipleDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="demo-attachments">Attachments</Label>
      <FileUploadRoot
        id="demo-attachments"
        mode="multiple"
        value={files}
        onValueChange={setFiles}
        accept=".pdf,.csv,.png,.jpg"
        maxSize={5 * 1024 * 1024}
      >
        <FileUploadInput placeholder="Select attachments..." />
        <FileUploadError />
        <FileUploadList />
        <div className="mt-2 flex justify-end">
          <FileUploadClear />
        </div>
      </FileUploadRoot>
    </div>
  );
}

function FileUploadDropzoneSingleDemo() {
  return (
    <FileUploadRoot
      className="max-w-md"
      accept="image/*,.pdf"
      maxSize={2 * 1024 * 1024}
    >
      <FileUploadDropzone
        title="Drop your document here or click to browse"
        description="PDF or images · Up to 2 MB"
      />
      <FileUploadError />
    </FileUploadRoot>
  );
}

function FileUploadDropzoneMultipleDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <FileUploadRoot
      className="max-w-md"
      mode="multiple"
      value={files}
      onValueChange={setFiles}
      accept=".pdf,.xlsx,.csv"
      maxFiles={4}
      maxSize={5 * 1024 * 1024}
    >
      <FileUploadDropzone />
      <FileUploadError />
      <FileUploadList />
      <div className="mt-2 flex justify-end">
        <FileUploadClear />
      </div>
    </FileUploadRoot>
  );
}

function UploadSummaryFooter() {
  const { state, actions } = useFileUpload();
  const timersRef = useRef<Set<ReturnType<typeof setInterval>>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) {
        clearInterval(timer);
      }
      timers.clear();
    };
  }, []);

  const totalBytes = state.files.reduce(
    (sum, item) => sum + item.file.size,
    0,
  );
  const pendingItems = state.files.filter(
    (item) => item.status === "idle" || item.status === "error",
  );
  const isUploading = state.files.some((item) => item.status === "uploading");

  const handleUploadBatch = () => {
    if (pendingItems.length === 0 || isUploading) return;

    pendingItems.forEach((item, index) => {
      let pct = 0;
      const step = 10 + ((index * 3) % 7);
      actions.setFileState(item.id, { status: "uploading", progress: 0 });

      const timer = setInterval(() => {
        pct = Math.min(100, pct + step);
        if (pct >= 100) {
          clearInterval(timer);
          timersRef.current.delete(timer);
          actions.setFileState(item.id, { status: "success", progress: 100 });
        } else {
          actions.setFileState(item.id, { status: "uploading", progress: pct });
        }
      }, 90);

      timersRef.current.add(timer);
    });
  };

  return (
    <CardFooter className="justify-between gap-3">
      <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
        {state.files.length} {state.files.length === 1 ? "file" : "files"} ·{" "}
        {formatFileSize(totalBytes)}
      </span>
      <div className="flex items-center gap-2">
        <FileUploadClear />
        <Button
          size="sm"
          disabled={pendingItems.length === 0 || isUploading}
          onClick={handleUploadBatch}
        >
          {isUploading ? "Uploading…" : "Upload batch"}
        </Button>
      </div>
    </CardFooter>
  );
}

function FileUploadCustomCompositionDemo() {
  return (
    <FileUploadRoot
      className="max-w-md"
      mode="multiple"
      accept=".pdf,.csv,.xlsx"
      maxFiles={5}
      maxSize={10 * 1024 * 1024}
    >
      <Card>
        <CardHeader>
          <CardTitle>Import Invoices</CardTitle>
          <CardDescription>
            Drop spreadsheets or PDFs to queue them for processing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileUploadDropzone className="gap-3 py-5">
            <div className="flex size-10 items-center justify-center rounded-sm border border-border bg-card text-primary">
              <UploadCloud className="size-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[14px] font-medium text-foreground">
                Drag invoices here
              </span>
              <span className="text-[12.5px] text-muted-foreground">
                PDF, CSV, XLSX · Up to 10 MB each
              </span>
            </div>
            <FileUploadTrigger render={<Button variant="outline" size="sm" />}>
              Browse files
            </FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadError />
          <FileUploadList />
        </CardContent>
        <UploadSummaryFooter />
      </Card>
    </FileUploadRoot>
  );
}

function SimulateSampleTrigger({
  makeFiles,
  label = "Simulate upload",
}: {
  makeFiles: () => File[];
  label?: string;
}) {
  const { actions } = useFileUpload();

  return (
    <Button
      type="button"
      variant="outline"
      size="xs"
      onClick={() => actions.addFiles(makeFiles())}
    >
      {label}
    </Button>
  );
}

function FileUploadProgressDeterminateDemo() {
  const sampleCountRef = useRef(0);
  const timersRef = useRef<Set<ReturnType<typeof setInterval>>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) {
        clearInterval(timer);
      }
      timers.clear();
    };
  }, []);

  const handleUpload = (
    files: File[],
    { onProgress, onSuccess }: FileUploadOnUploadHelpers,
  ) => {
    files.forEach((file, index) => {
      let pct = 0;
      const step = 9 + ((index * 4) % 7);
      const timer = setInterval(() => {
        pct = Math.min(100, pct + step);
        onProgress(file, pct);
        if (pct >= 100) {
          clearInterval(timer);
          timersRef.current.delete(timer);
          onSuccess(file);
        }
      }, 85);
      timersRef.current.add(timer);
    });
  };

  return (
    <FileUploadRoot
      className="max-w-md"
      mode="multiple"
      accept=".pdf,.csv,.xlsx"
      maxFiles={4}
      onUpload={handleUpload}
    >
      <FileUploadDropzone />
      <FileUploadError />
      <FileUploadList />
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <SimulateSampleTrigger
          makeFiles={() => {
            sampleCountRef.current += 1;
            return [
              new File(
                ["order,qty\nPO-412,120\nPO-413,85"],
                `batch-${sampleCountRef.current}.csv`,
                { type: "text/csv" },
              ),
            ];
          }}
        />
        <FileUploadClear />
      </div>
    </FileUploadRoot>
  );
}

function FileUploadProgressIndeterminateDemo() {
  const sampleCountRef = useRef(0);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor="demo-report-upload">Quarterly report</Label>
      </div>
      <FileUploadRoot
        id="demo-report-upload"
        accept=".pdf"
        onUpload={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1800));
        }}
      >
        <FileUploadInput placeholder="Choose a report to upload..." />
        <FileUploadError />
        <div className="mt-2.5 flex justify-end">
          <SimulateSampleTrigger
            makeFiles={() => {
              sampleCountRef.current += 1;
              return [
                new File(
                  ["%PDF-1.4\n%Sample report"],
                  `quarterly-report-${sampleCountRef.current}.pdf`,
                  { type: "application/pdf" },
                ),
              ];
            }}
          />
        </div>
      </FileUploadRoot>
    </div>
  );
}

const COMBOBOX_FRAMEWORKS = [
  "Next.js",
  "Remix",
  "Astro",
  "SvelteKit",
  "Nuxt",
  "TanStack Start",
];

const COMBOBOX_STACK = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Base UI",
  "Next.js",
];

const COMBOBOX_INITIAL_TAGS = ["ops", "dispatch", "urgent", "billing"];

const COMBOBOX_REGIONS = ["us-east-1", "sa-east-1", "eu-west-1"];

function ComboboxHeroDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox items={COMBOBOX_FRAMEWORKS}>
        <ComboboxInput placeholder="Select a framework..." showClear />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

function ComboboxMultipleDemo() {
  return (
    <div className="w-full max-w-sm">
      <Combobox
        items={COMBOBOX_STACK}
        multiple
        defaultValue={["React", "TypeScript"]}
      >
        <ComboboxChips>
          <ComboboxValue>
            {(values: string[]) => (
              <Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder="Add technology..." />
              </Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>No technology found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

const COMBOBOX_CREATE_PREFIX = "__create__:";

function ComboboxCreatableDemo() {
  const [tags, setTags] = useState(COMBOBOX_INITIAL_TAGS);
  const [selected, setSelected] = useState<string[]>(["ops"]);
  const [query, setQuery] = useState("");
  const { contains } = useComboboxFilter({ multiple: true, value: selected });

  const trimmed = query.trim();
  const filtered = trimmed
    ? tags.filter((tag) => contains(tag, trimmed))
    : tags;
  const canCreate =
    trimmed.length > 0 &&
    !tags.some((tag) => tag.toLowerCase() === trimmed.toLowerCase());
  const createValue = `${COMBOBOX_CREATE_PREFIX}${trimmed}`;
  const items = canCreate ? [...filtered, createValue] : filtered;

  return (
    <div className="w-full max-w-sm">
      <Combobox
        multiple
        items={items}
        filter={null}
        value={selected}
        inputValue={query}
        onInputValueChange={setQuery}
        onValueChange={(next) => {
          const hasCreate = next.includes(createValue);
          const cleaned = next.filter(
            (v) => !v.startsWith(COMBOBOX_CREATE_PREFIX),
          );
          if (hasCreate && trimmed) {
            setTags((prev) =>
              prev.some((t) => t.toLowerCase() === trimmed.toLowerCase())
                ? prev
                : [...prev, trimmed],
            );
            setSelected(
              cleaned.includes(trimmed) ? cleaned : [...cleaned, trimmed],
            );
            setQuery("");
          } else {
            setSelected(cleaned);
          }
        }}
      >
        <ComboboxChips>
          <ComboboxValue>
            {(values: string[]) => (
              <Fragment>
                {values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput
                  placeholder={
                    values.length === 0 ? "Search or create tag..." : undefined
                  }
                />
              </Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>No matching tags.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => {
              const isCreate = item.startsWith(COMBOBOX_CREATE_PREFIX);
              const label = isCreate
                ? item.slice(COMBOBOX_CREATE_PREFIX.length)
                : item;
              return (
                <ComboboxItem key={item} value={item}>
                  {isCreate ? (
                    <>
                      <Plus
                        className="size-3.5 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span>Create &ldquo;{label}&rdquo;</span>
                    </>
                  ) : (
                    item
                  )}
                </ComboboxItem>
              );
            }}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

function SelectStatesDemo() {
  const items = {
    "br-sp": "São Paulo (BR-SP)",
    "br-am": "Manaus (BR-AM)",
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <Field required>
        <FieldLabel>Default</FieldLabel>
        <Select required items={items}>
          <SelectTrigger className="bg-card">
            <SelectValue placeholder="Select region..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
      </Field>

      <Field required status="error">
        <FieldLabel>Error</FieldLabel>
        <Select items={items}>
          <SelectTrigger status="error" className="bg-card">
            <SelectValue placeholder="Select region..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
        <FieldMessage>Select a fulfillment region.</FieldMessage>
      </Field>

      <Field status="warning">
        <FieldLabel>Warning</FieldLabel>
        <Select defaultValue="br-am" items={items}>
          <SelectTrigger status="warning" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
        <FieldMessage>Secondary route adds +2 days lead time.</FieldMessage>
      </Field>

      <Field status="success">
        <FieldLabel>Success</FieldLabel>
        <Select defaultValue="br-sp" items={items}>
          <SelectTrigger status="success" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
        <FieldMessage>Warehouse route verified.</FieldMessage>
      </Field>

      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <Select disabled defaultValue="br-sp" items={items}>
          <SelectTrigger className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}

function ComboboxSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label>Default (44px)</Label>
        <Combobox items={COMBOBOX_REGIONS} defaultValue="us-east-1">
          <ComboboxInput size="default" className="bg-card" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Small — sm (36px)</Label>
        <Combobox items={COMBOBOX_REGIONS} defaultValue="sa-east-1">
          <ComboboxInput size="sm" className="bg-card" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Compact — xs (32px)</Label>
        <Combobox items={COMBOBOX_REGIONS} defaultValue="eu-west-1">
          <ComboboxInput size="xs" className="bg-card" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Disabled</Label>
        <Combobox items={COMBOBOX_REGIONS} disabled defaultValue="sa-east-1">
          <ComboboxInput className="bg-card" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  );
}

function ComboboxStatesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <Field required>
        <FieldLabel>Default</FieldLabel>
        <Combobox required items={COMBOBOX_REGIONS}>
          <ComboboxInput className="bg-card" placeholder="Select region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>

      <Field required status="error">
        <FieldLabel>Error</FieldLabel>
        <Combobox items={COMBOBOX_REGIONS}>
          <ComboboxInput
            status="error"
            className="bg-card"
            placeholder="Required region..."
          />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldMessage>Select a valid dispatch region.</FieldMessage>
      </Field>

      <Field status="warning">
        <FieldLabel>Warning</FieldLabel>
        <Combobox items={COMBOBOX_REGIONS} defaultValue="eu-west-1">
          <ComboboxInput status="warning" className="bg-card" />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldMessage>Fallback region has higher latency.</FieldMessage>
      </Field>

      <Field status="success">
        <FieldLabel>Success</FieldLabel>
        <Combobox items={COMBOBOX_REGIONS} defaultValue="sa-east-1">
          <ComboboxInput status="success" className="bg-card" />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldMessage>Primary region verified.</FieldMessage>
      </Field>

      <Field required status="error">
        <FieldLabel>Multiple Chips (Error)</FieldLabel>
        <Combobox multiple items={COMBOBOX_INITIAL_TAGS} defaultValue={[]}>
          <ComboboxChips status="error" className="bg-card">
            <ComboboxValue>
              {(values: string[]) => (
                <Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    placeholder={
                      values.length === 0 ? "Assign tags..." : undefined
                    }
                  />
                </Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>No matching tags.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldMessage>Assign at least one operational tag.</FieldMessage>
      </Field>
    </div>
  );
}

function SwitchHeroDemo() {
  return (
    <Label className="cursor-pointer">
      <Switch defaultChecked />
      <span>Enable automated dispatch</span>
    </Label>
  );
}

function SwitchSizesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Label className="cursor-pointer">
        <Switch size="sm" defaultChecked />
        <span>Small (sm)</span>
      </Label>
      <Label className="cursor-pointer">
        <Switch size="default" defaultChecked />
        <span>Default</span>
      </Label>
      <Label className="cursor-not-allowed opacity-70">
        <Switch disabled defaultChecked />
        <span>Disabled</span>
      </Label>
    </div>
  );
}

function SwitchAsyncDemo() {
  const [synced, setSynced] = useState(true);
  const [lockError, setLockError] = useState<string | null>(null);

  return (
    <FieldGroup className="max-w-md rounded-lg border border-border bg-card p-6">
      <Field orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Live webhook sync</FieldLabel>
          <FieldDescription>
            Status: {synced ? "Active" : "Paused"} · Commits after server
            acknowledgement.
          </FieldDescription>
        </div>
        <Switch
          checked={synced}
          onCheckedChange={async (next) => {
            await new Promise((resolve) => setTimeout(resolve, 850));
            setSynced(next);
            toast.success(next ? "Webhook sync enabled" : "Webhook sync paused");
          }}
        />
      </Field>

      <Field orientation="horizontal" status={lockError ? "error" : "default"}>
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Strict schema lock</FieldLabel>
          <FieldDescription>
            Simulates a failing request so the switch reverts after loading.
          </FieldDescription>
          {lockError ? (
            <FieldMessage status="error">{lockError}</FieldMessage>
          ) : null}
        </div>
        <Switch
          size="sm"
          status={lockError ? "error" : "default"}
          defaultChecked={false}
          onCheckedChange={async () => {
            setLockError(null);
            await new Promise((resolve) => setTimeout(resolve, 850));
            setLockError("Unable to reach policy service. Reverted.");
            throw new Error("Simulated failure");
          }}
        />
      </Field>
    </FieldGroup>
  );
}

function SwitchStatesDemo() {
  return (
    <FieldGroup className="max-w-md rounded-lg border border-border bg-surface p-6">
      <Field required status="error" orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Audit trail</FieldLabel>
          <FieldMessage>Audit logging is required for production.</FieldMessage>
        </div>
        <Switch status="error" />
      </Field>

      <Field status="warning" orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Sandbox mode</FieldLabel>
          <FieldMessage>Orders will not be dispatched.</FieldMessage>
        </div>
        <Switch status="warning" defaultChecked />
      </Field>

      <Field status="success" orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Verified webhook</FieldLabel>
          <FieldMessage>Endpoint responding in 42ms.</FieldMessage>
        </div>
        <Switch status="success" defaultChecked />
      </Field>

      <Field disabled orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Maintenance lock</FieldLabel>
          <FieldDescription>Managed by workspace admin.</FieldDescription>
        </div>
        <Switch disabled defaultChecked />
      </Field>
    </FieldGroup>
  );
}

function LiveDemo({ demoId, locale }: { demoId: DemoId; locale: Locale }) {
  const [collapsibleOpen, setCollapsibleOpen] = useState(true);

  switch (demoId) {
    /* Data Table demos */
    case "data-table-hero":
      return <DataTableHeroDemo locale={locale} />;
    case "data-table-power-search":
      return <DataTablePowerSearchDemo locale={locale} />;
    case "data-table-reorder":
      return <DataTableReorderDemo locale={locale} />;
    case "data-table-tree":
      return <DataTableTreeDemo locale={locale} />;
    case "data-table-grouped":
      return <DataTableGroupedDemo locale={locale} />;
    case "data-table-server-mode":
      return <DataTableServerModeDemo locale={locale} />;
    case "data-table-custom-loader":
      return <DataTableCustomLoaderDemo locale={locale} />;

    /* Button demos */
    case "button-hero":
      return (
        <Button>
          <span>Get started</span>
          <ButtonArrow />
        </Button>
      );
    case "button-secondary":
      return <Button variant="secondary">Secondary</Button>;
    case "button-outline":
      return <Button variant="outline">Outline</Button>;
    case "button-ghost":
      return <Button variant="ghost">Ghost</Button>;
    case "button-destructive":
      return <Button variant="destructive">Delete workspace</Button>;
    case "button-link":
      return (
        <Button variant="link">
          <span>Learn more</span>
          <ButtonArrow />
        </Button>
      );
    case "button-sizes":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Email">
            <Mail className="size-4" />
          </Button>
        </div>
      );
    case "button-as-link":
      return (
        <Button
          render={<a href="#as-link" onClick={(e) => e.preventDefault()} />}
          nativeButton={false}
          variant="outline"
        >
          <span>Open documentation</span>
          <ButtonArrow />
        </Button>
      );

    /* Badge demos */
    case "badge-hero":
      return <Badge>New</Badge>;
    case "badge-secondary":
      return <Badge variant="secondary">UarUI · Open Source</Badge>;
    case "badge-outline":
      return <Badge variant="outline">v0.1.0</Badge>;
    case "badge-destructive":
      return <Badge variant="destructive">Deprecated</Badge>;
    case "badge-as-link":
      return (
        <Badge
          variant="secondary"
          render={<a href="#as-link" onClick={(e) => e.preventDefault()} />}
        >
          Release notes
        </Badge>
      );

    /* Card demos */
    case "card-hero":
      return (
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Operational Workspace</CardTitle>
            <CardDescription>
              Built around how your team works, without spreadsheet sprawl.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              42 entries verified automatically and 3 exceptions flagged for human
              review before saving.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm">
              <span>Review items</span>
              <ButtonArrow />
            </Button>
          </CardFooter>
        </Card>
      );
    case "card-form":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Invite teammate</CardTitle>
            <CardDescription>
              Grant access to the internal operations portal.
            </CardDescription>
          </CardHeader>
          <CardContent className="gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="card-email">Work email</Label>
              <Input
                id="card-email"
                type="email"
                placeholder="ana@company.com"
              />
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Send invite</Button>
          </CardFooter>
        </Card>
      );

    /* Navigation Menu demos */
    case "navigation-menu-hero":
      return (
        <div className="relative flex h-[220px] w-full items-start justify-center overflow-visible rounded-md border border-border bg-background p-4">
          <div className="relative flex h-[56px] w-full max-w-xl items-center border-b border-border px-4">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Engineering</NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[420px] p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <a
                        href="#preview"
                        onClick={(e) => e.preventDefault()}
                        className="rounded-sm border border-border bg-card p-3 transition-colors hover:border-border-strong"
                      >
                        <div className="text-[14px] font-medium text-foreground">
                          Internal Systems
                        </div>
                        <p className="mt-1 text-[12.5px] text-muted-foreground">
                          Tailored portals for real daily operations.
                        </p>
                      </a>
                      <a
                        href="#preview"
                        onClick={(e) => e.preventDefault()}
                        className="rounded-sm border border-border bg-card p-3 transition-colors hover:border-border-strong"
                      >
                        <div className="text-[14px] font-medium text-foreground">
                          Applied AI
                        </div>
                        <p className="mt-1 text-[12.5px] text-muted-foreground">
                          Practical automation with human-in-the-loop review.
                        </p>
                      </a>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#preview"
                    onClick={(e) => e.preventDefault()}
                  >
                    Architecture
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#preview"
                    onClick={(e) => e.preventDefault()}
                  >
                    Method
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>
      );

    /* Sheet demos */
    case "sheet-hero":
      return (
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            Open Sheet
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="border-b border-border">
              <SheetTitle>Workspace Settings</SheetTitle>
              <SheetDescription>
                Adjust preferences for your internal portal.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-4 p-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="sheet-name">Workspace name</Label>
                <Input id="sheet-name" defaultValue="Uarusoft Ops" />
              </div>
              <Button size="sm" className="w-fit">
                Save changes
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      );
    case "sheet-sides":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {(["left", "right", "top", "bottom"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger
                render={<Button variant="outline" size="sm" className="capitalize" />}
              >
                {side}
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle className="capitalize">{side} drawer</SheetTitle>
                  <SheetDescription>
                    Slides in smoothly from the {side} edge of the viewport.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          ))}
        </div>
      );

    /* Collapsible demos */
    case "collapsible-hero":
      return (
        <Collapsible
          open={collapsibleOpen}
          onOpenChange={setCollapsibleOpen}
          className="w-full max-w-sm space-y-2.5"
        >
          <div className="flex items-center justify-between rounded-sm border border-border bg-card px-4 py-2.5">
            <span className="text-[14px] font-medium text-foreground">
              3 active integrations
            </span>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Toggle" />
              }
            >
              <ChevronDown
                className={cn(
                  "size-4 transition-transform duration-[180ms] ease-uaru",
                  collapsibleOpen && "rotate-180",
                )}
              />
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="space-y-2">
            <div className="rounded-sm border border-border bg-card px-4 py-2.5 text-[13.5px] text-muted-foreground">
              Telegram alerts · Active
            </div>
            <div className="rounded-sm border border-border bg-card px-4 py-2.5 text-[13.5px] text-muted-foreground">
              XLSX &amp; XML importer · Active
            </div>
          </CollapsibleContent>
        </Collapsible>
      );

    /* Input demos */
    case "input-hero":
      return (
        <div className="w-full max-w-sm">
          <Input type="email" placeholder="you@company.com" />
        </div>
      );
    case "input-with-label":
      return (
        <div className="flex w-full max-w-sm flex-col gap-2 rounded-lg border border-border bg-surface p-6">
          <Label htmlFor="demo-email">Work email</Label>
          <Input id="demo-email" type="email" placeholder="you@company.com" />
        </div>
      );
    case "input-disabled":
      return (
        <div className="w-full max-w-sm">
          <Input disabled placeholder="Disabled input" />
        </div>
      );
    case "input-character-count":
      return <InputCharacterCountDemo />;
    case "input-states":
      return <InputStatesDemo />;

    /* Field demos */
    case "field-hero":
      return <FieldHeroDemo />;
    case "field-fieldset":
      return <FieldFieldsetDemo />;

    /* Form demos */
    case "form-hero":
      return <FormHeroDemo />;
    case "form-async-validation":
      return <FormAsyncValidationDemo />;

    /* Textarea demos */
    case "textarea-hero":
      return (
        <div className="w-full max-w-md">
          <Textarea placeholder="Tell us what slows your team down today..." />
        </div>
      );
    case "textarea-with-label":
      return (
        <div className="flex w-full max-w-md flex-col gap-2 rounded-lg border border-border bg-surface p-6">
          <Label htmlFor="demo-notes">Operational bottleneck</Label>
          <Textarea
            id="demo-notes"
            placeholder="Describe the workflow you want to automate..."
          />
        </div>
      );
    case "textarea-character-count":
      return <TextareaCharacterCountDemo />;
    case "textarea-auto-resize":
      return <TextareaAutoResizeDemo />;

    /* Label demos */
    case "label-hero":
      return (
        <div className="flex w-full max-w-sm flex-col gap-2 rounded-lg border border-border bg-surface p-6">
          <Label htmlFor="demo-company">Company name</Label>
          <Input id="demo-company" placeholder="Uarusoft" />
        </div>
      );

    /* Checkbox demos */
    case "checkbox-hero":
      return (
        <Label className="cursor-pointer">
          <Checkbox defaultChecked />
          <span>Enable automated Telegram alerts</span>
        </Label>
      );

    /* Select demos */
    case "select-hero":
      return (
        <div className="w-full max-w-60">
          <Select
            defaultValue="25"
            items={{ "10": "10 rows", "25": "25 rows", "50": "50 rows" }}
          >
            <SelectTrigger className="bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 rows</SelectItem>
              <SelectItem value="25">25 rows</SelectItem>
              <SelectItem value="50">50 rows</SelectItem>
            </SelectContent>
          </Select>
        </div>
      );
    case "select-sizes":
      return <SelectSizesDemo />;
    case "select-states":
      return <SelectStatesDemo />;

    /* Dropdown Menu demos */
    case "dropdown-menu-hero":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
            Actions
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Duplicate row</DropdownMenuItem>
            <DropdownMenuItem>Export CSV</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );

    /* Dialog demos */
    case "dialog-hero":
      return <DialogHeroDemo />;
    case "dialog-sizes":
      return <DialogSizesDemo />;
    case "dialog-destructive":
      return <DialogDestructiveDemo />;

    /* Combobox demos */
    case "combobox-hero":
      return <ComboboxHeroDemo />;
    case "combobox-multiple":
      return <ComboboxMultipleDemo />;
    case "combobox-creatable":
      return <ComboboxCreatableDemo />;
    case "combobox-sizes":
      return <ComboboxSizesDemo />;
    case "combobox-states":
      return <ComboboxStatesDemo />;

    /* Switch demos */
    case "switch-hero":
      return <SwitchHeroDemo />;
    case "switch-sizes":
      return <SwitchSizesDemo />;
    case "switch-async":
      return <SwitchAsyncDemo />;
    case "switch-states":
      return <SwitchStatesDemo />;

    /* Date Picker demos */
    case "date-picker-hero":
      return <DatePickerHeroDemo />;
    case "date-picker-active-dates":
      return <DatePickerActiveDatesDemo />;
    case "date-picker-constraints":
      return <DatePickerConstraintsDemo />;
    case "date-picker-year-birth":
      return <DatePickerYearBirthDemo />;
    case "date-picker-locale":
      return <DatePickerLocaleDemo />;

    /* Date Range Picker demos */
    case "date-range-picker-hero":
      return <DateRangePickerHeroDemo />;
    case "date-range-picker-presets":
      return <DateRangePickerPresetsDemo />;
    case "date-range-picker-constraints":
      return <DateRangePickerConstraintsDemo />;
    case "date-range-picker-locale":
      return <DateRangePickerLocaleDemo />;

    /* Number Input demos */
    case "number-input-hero":
      return <NumberInputHeroDemo />;
    case "number-input-currency":
      return <NumberInputCurrencyDemo />;
    case "number-input-scrub":
      return <NumberInputScrubDemo />;
    case "number-input-sizes":
      return <NumberInputSizesDemo />;

    /* File Upload demos */
    case "file-upload-hero":
      return <FileUploadHeroDemo />;
    case "file-upload-input-multiple":
      return <FileUploadInputMultipleDemo />;
    case "file-upload-dropzone-single":
      return <FileUploadDropzoneSingleDemo />;
    case "file-upload-dropzone-multiple":
      return <FileUploadDropzoneMultipleDemo />;
    case "file-upload-custom-composition":
      return <FileUploadCustomCompositionDemo />;
    case "file-upload-progress-determinate":
      return <FileUploadProgressDeterminateDemo />;
    case "file-upload-progress-indeterminate":
      return <FileUploadProgressIndeterminateDemo />;

    /* Popover demos */
    case "popover-hero":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            Filter options
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Column Filter</PopoverTitle>
              <PopoverDescription>
                Combine conditions to narrow down rows.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      );

    /* Input Group demos */
    case "input-group-hero":
      return (
        <InputGroup className="max-w-sm bg-card">
          <InputGroupAddon align="inline-start">
            <Search className="size-3.5" />
          </InputGroupAddon>
          <InputGroupInput placeholder="status:approved qty>100" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              className="size-6 rounded-[6px] text-muted-foreground hover:text-foreground"
              aria-label="Clear"
            >
              <X className="size-3.5" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      );

    /* PopConfirm demos */
    case "pop-confirm-hero":
      return (
        <PopConfirm
          trigger={
            <Button variant="destructive" size="sm">
              Delete order
            </Button>
          }
          title="Delete PO-2026-0412?"
          description="This action cannot be undone."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={() => {}}
        />
      );

    /* Time Picker demos */
    case "time-picker-hero":
      return <TimePickerHeroDemo />;
    case "time-picker-12h":
      return <TimePicker12hDemo />;
    case "time-picker-seconds":
      return <TimePickerSecondsDemo />;

    /* Sonner demos */
    case "sonner-hero":
      return <SonnerHeroDemo />;
    case "sonner-types":
      return <SonnerTypesDemo />;
    case "sonner-positions":
      return <SonnerPositionsDemo />;
    case "sonner-loading":
      return <SonnerLoadingDemo />;
    case "sonner-custom":
      return <SonnerCustomDemo />;

    /* Progress demos */
    case "progress-hero":
      return <ProgressHeroDemo />;
    case "progress-segmented":
      return <ProgressSegmentedDemo />;
    case "progress-ring":
      return <ProgressRingDemo />;
    case "progress-steps":
      return <ProgressStepsDemo />;
    case "progress-indeterminate":
      return <ProgressIndeterminateDemo />;
  }
}

export function ComponentPreview({
  demoId,
  code,
  locale,
}: {
  demoId: DemoId;
  code: string;
  locale: Locale;
}) {
  const dict = DICTIONARIES[locale].docs.component;
  const [expanded, setExpanded] = useState(false);
  const lines = code.trimEnd().split("\n");
  const visibleLines = expanded ? lines : lines.slice(0, 3);

  const isTableDemo = demoId.startsWith("data-table-");

  return (
    <div
      data-slot="component-preview"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <div
        data-slot="preview"
        className={cn(
          "flex min-h-[240px] items-center justify-center bg-background/45",
          isTableDemo ? "p-3 sm:p-5" : "p-6 sm:p-10",
        )}
      >
        <LiveDemo demoId={demoId} locale={locale} />
      </div>

      <div className="relative border-t border-border bg-[#1a1b1f] text-[#eceef0]">
        {expanded && (
          <div className="flex items-center justify-end gap-2 border-b border-white/10 px-3 py-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="rounded-[5px] border border-white/12 bg-white/5 px-2.5 py-1 text-[11.5px] font-medium text-[#d3d2ce] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {dict.hideCode}
            </button>
            <CopyButton
              value={code}
              copyLabel={dict.copy}
              copiedLabel={dict.copied}
            />
          </div>
        )}

        <pre
          className={cn(
            "overflow-x-auto no-scrollbar px-4 py-4 font-mono text-[12.5px] leading-[1.65] text-[#eceef0]",
            !expanded && "select-none",
          )}
        >
          <code>
            {visibleLines.map((line, i) => (
              <span key={i} className="block">
                <span
                  aria-hidden="true"
                  className="mr-5 inline-block w-4 select-none text-right text-[#6d6b66]"
                >
                  {i + 1}
                </span>
                <span>{line || " "}</span>
              </span>
            ))}
          </code>
        </pre>

        {!expanded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#1a1b1f] via-[#1a1b1f]/80 to-[#1a1b1f]/35">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="rounded-full border border-white/15 bg-[#26251e] px-4 py-1.5 text-[12.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#313029] cursor-pointer"
            >
              {dict.viewCode}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
