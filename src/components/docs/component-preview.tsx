"use client";

import { ChevronDown, Mail, Search, X } from "lucide-react";
import { useState } from "react";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@registry/uarui/ui/dropdown-menu";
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
        <Select defaultValue="25">
          <SelectTrigger className="w-40 bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10 rows</SelectItem>
            <SelectItem value="25">25 rows</SelectItem>
            <SelectItem value="50">50 rows</SelectItem>
          </SelectContent>
        </Select>
      );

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
