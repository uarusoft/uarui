---
version: "alpha"
name: "UarUI"
description: "Thoughtfully designed React 19 + Tailwind CSS v4 + Base UI component library and shadcn/ui registry (@uarui) by Uarusoft, engineered for real operational software."
colors:
  primary: "#2456D6"
  on-primary: "#FFFFFF"
  background: "#FAFAF8"
  surface: "#F1F0EC"
  card: "#FFFFFF"
  on-surface: "#26251E"
  muted: "#5A5850"
  destructive: "#C0392B"
  on-destructive: "#FFFFFF"
  inverse: "#26251E"
  inverse-surface: "#313029"
  on-inverse: "#DFDEDB"
  inverse-muted: "#9E9D99"
  sky: "#C6D3DF"
  sky-surface: "#D6E0E9"
  sky-ink: "#25303A"
  sky-muted: "#4D5964"
  sky-accent: "#3F6A92"
  code-surface: "#1A1B1F"
  on-code: "#ECEEF0"
typography:
  display:
    fontFamily: "Albert Sans"
    fontSize: "64px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  h1:
    fontFamily: "Albert Sans"
    fontSize: "42px"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "Albert Sans"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Albert Sans"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: "Albert Sans"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: "Albert Sans"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Albert Sans"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: "Albert Sans"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.2
  mono-kicker:
    fontFamily: "DM Mono"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.06em"
  mono-code:
    fontFamily: "DM Mono"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
  mono-data:
    fontFamily: "DM Mono"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum"'
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "{spacing.lg}"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "{spacing.lg}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.on-destructive}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "{spacing.lg}"
  button-compact:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    height: "28px"
    padding: "{spacing.sm}"
  badge-default:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "{spacing.sm}"
  badge-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "32px"
    padding: "{spacing.md}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "{spacing.md}"
  input-compact:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "{spacing.sm}"
  checkbox:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: "16px"
  popover:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  data-table-shell:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
  data-table-cell-mono:
    backgroundColor: "{colors.card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.mono-data}"
    padding: "{spacing.sm}"
  code-block:
    backgroundColor: "{colors.code-surface}"
    textColor: "{colors.on-code}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  band-sky:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.sky-ink}"
    typography: "{typography.body-lg}"
    padding: "{spacing.section}"
  band-sky-card:
    backgroundColor: "{colors.sky-surface}"
    textColor: "{colors.sky-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  band-sky-accent:
    backgroundColor: "{colors.sky-accent}"
    textColor: "{colors.on-primary}"
    typography: "{typography.mono-kicker}"
    rounded: "{rounded.xs}"
    padding: "{spacing.xs}"
  band-inverse:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.on-inverse}"
    typography: "{typography.h2}"
    padding: "{spacing.2xl}"
  band-inverse-card:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-muted}"
    typography: "{typography.h3}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  hero-title:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    typography: "{typography.display}"
  page-title:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    typography: "{typography.h1}"
  muted-caption:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
---

## Overview

**UarUI** (`@uarui`) is the open-source React 19, Tailwind CSS v4, and **Base UI** (`@base-ui/react`) component library and official shadcn/ui registry created by [Uarusoft](https://uarusoft.com.br).

- **Documentation (English):** https://ui.uarusoft.com.br
- **Documentation (Português):** https://ui.uarusoft.com.br/pt/
- **Repository:** https://github.com/uarusoft/uarui
- **AI Agent Index:** https://ui.uarusoft.com.br/llms.txt
- **Registry Namespace:** `@uarui` (`https://ui.uarusoft.com.br/r/{name}.json`)

### Design Philosophy

UarUI is built for **real operational software** — internal portals, production dashboards, ERP workflows, and institutional pages that share one calm, legible visual language.

1. **Restraint over decoration**: Warm near-white paper (`#FAFAF8`), pure white cards (`#FFFFFF`), high-contrast warm charcoal ink (`#26251E`), and a single cobalt action accent (`#2456D6`).
2. **Tactile precision**: 1px translucent hairline borders (`color-mix` from `--p-ink`), concentric radii (`8px` controls, `6px` inner controls, `12px` popups/tables, `20px` editorial cards), and fast, interruptible CSS micro-transitions under 200ms.
3. **Base UI native**: Every interactive primitive is built on `@base-ui/react` using the `render` prop pattern — never Radix UI's `asChild`.

### Quick Setup (`components.json`)

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "registries": {
    "@uarui": "https://ui.uarusoft.com.br/r/{name}.json"
  }
}
```

Install any component directly via the shadcn CLI:

```bash
pnpm dlx shadcn@latest add @uarui/theme
pnpm dlx shadcn@latest add @uarui/data-table
pnpm dlx shadcn@latest add @uarui/button
```

## Colors

UarUI operates across **three tonal grounds** plus one dedicated dark code surface:

### 1. Light Paper Ground (Default Application & Docs Surface)

| Role | Token | Hex | CSS Variable | Usage |
| --- | --- | --- | --- | --- |
| Background | `colors.background` | `#FAFAF8` | `--p-bg` / `--background` | Page canvas, warm near-white paper |
| Card / Popover | `colors.card` | `#FFFFFF` | `--p-paper` / `--card` / `--popover` | Elevated cards, Data Table shell, popovers, dropdowns |
| Recessed Surface | `colors.surface` | `#F1F0EC` | `--p-surface` / `--secondary` / `--muted` | Active sidebar item, recessed form wells, secondary badges |
| Primary Ink | `colors.on-surface` | `#26251E` | `--p-ink` / `--foreground` | Headings, body copy, primary icons |
| Muted Ink | `colors.muted` | `#5A5850` | `--p-muted` / `--muted-foreground` | Descriptions, metadata, table pagination range, labels |
| Primary Action | `colors.primary` | `#2456D6` | `--p-accent` / `--primary` / `--ring` | Primary CTA buttons, active checkboxes, focus rings, active highlights |
| Destructive | `colors.destructive` | `#C0392B` | `--p-destructive` / `--destructive` | Delete actions, PopConfirm confirmations, error states |

### 2. Hairline Borders & Translucent Tints

Borders derive from `--p-ink` (`#26251E`) using `color-mix(in oklab, ...)` so they adapt naturally across light paper and cards:
- `--border`: `color-mix(in oklab, var(--p-ink) 10%, transparent)`
- `--border-strong`: `color-mix(in oklab, var(--p-ink) 18%, transparent)`
- `--input`: `color-mix(in oklab, var(--p-ink) 14%, transparent)`
- `--accent`: `color-mix(in oklab, var(--p-ink) 6%, transparent)`

> **Opaque Sticky Surface Rule**: For pinned/sticky table cells in a selected row, never use semi-transparent `bg-primary/10` (scrolling content will bleed through). Always use `bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))]`.

### 3. Sky & Inverse Accent Bands

- **Sky Ground (`#C6D3DF` / `#D6E0E9`)** paired with `sky-ink` (`#25303A`), `sky-muted` (`#4D5964`), and `sky-accent` (`#3F6A92`): Used for marketing showcase bands and closing footers.
- **Inverse Dark Band (`#26251E` / `#313029`)** paired with `on-inverse` (`#DFDEDB`) and `inverse-muted` (`#9E9D99`): Used for high-contrast roadmap or feature bands.
- **Code Surface (`#1A1B1F`)** paired with `on-code` (`#ECEEF0`): Used for CLI install bars, code blocks, and collapsible `View Code` panels.

## Typography

UarUI pairs **Albert Sans** (display and UI sans) with **DM Mono** (kickers, code, order IDs, and tabular metrics).

- **Display & Headings (`Albert Sans`, weight `500`)**: Tight negative tracking (`-0.035em` on hero display, `-0.03em` on `h1`, `-0.02em` on `h2`) and compact line-height (`1.05`–`1.25`). Avoid heavy `700` bold on large headings; `500` medium creates editorial calm.
- **Body & UI Controls (`Albert Sans`, weights `400` / `500`)**:
  - Marketing lead: `17px` / `1.55`
  - Standard prose & 44px controls: `15px` / `1.6`
  - Dense operational UI (Data Table cells, filters, pagination, popovers): `13px` / `1.5`
- **Monospace (`DM Mono`, weights `400` / `500`)**:
  - Section kickers: `12px`, uppercase, `+0.06em` letter-spacing.
  - Code blocks & CLI commands: `12.5px`–`13px`, line-height `1.65`.
  - Numeric table columns & counters: always pair with `tabular-nums` (`font-feature-settings: "tnum"`).

## Layout

- **Max container width**: `1360px` (`max-w-[1360px]`) with responsive horizontal padding (`px-5 sm:px-8`).
- **Documentation 3-column shell**:
  - Left navigation sidebar: `210px` (`sticky top-[96px]`, `hidden lg:block`), grouped into *Getting Started*, *Featured* (Data Table), and *Components*.
  - Center documentation column: `flex-1 min-w-0 max-w-[780px]`.
  - Right *On This Page* table of contents: `196px` (`sticky top-[96px]`, `hidden xl:block`) with active scroll-spy indicator.
- **Two intentional control density tiers**:
  1. **Marketing & Primary Form Controls (`44px` height)**: Default `Button`, `Input`, and primary CTAs.
  2. **Operational & Dense Controls (`28px`–`36px` height)**: Data Table toolbar (`36px` / `h-9`), pagination & filter popover inputs/selects (`32px` / `h-8`), and compact action buttons (`28px` / `size="xs"` / `size="icon-xs"`).

## Elevation & Depth

Depth is established primarily through **tonal layering and 1px hairline borders**, not heavy drop shadows:

1. **Level 0 — Canvas (`#FAFAF8`)**: Base page background.
2. **Level 1 — Cards & Tables (`#FFFFFF`)**: Crisp `1px solid var(--border)` border; no shadow (or at most `shadow-sm` on a featured interactive container).
3. **Level 2 — Floating Surfaces (`Popover`, `DropdownMenu`, `SelectContent`, `NavigationMenuPopup`)**: `#FFFFFF` background + `1px solid var(--border)` + `shadow-md`.
4. **Level 3 — Drawers (`Sheet`)**: `bg-background` slide-over panel with `shadow-lg` over a `bg-black/20 backdrop-blur-xs` backdrop.
5. **Pinned Table Columns**: Edge dividers (`1px solid var(--border)`) plus subtle directional scroll shadows (`10px 0 10px -10px`) activated only when scrolled (`data-scrolled-left="true"` / `data-scrolled-right="true"`).
6. **Scrollbars**:
   - Site-wide custom scrollbar: `10px` thin pill thumb with transparent track, subtle muted fill at rest, darker on hover, and `--primary` on active.
   - Data Table (`.dt-scroller`): invisible thumb at rest (`transparent`) that reveals cleanly on container hover.
   - Code blocks & horizontal chip rails (`.no-scrollbar`): hidden scrollbar for clean visual framing.

## Shapes

Corner radii follow **concentric geometry** so nested elements never clash visually:

- **`6px` (`rounded-xs` / `rounded-[6px]`)**: Inner buttons inside `36px` inputs (e.g., PowerSearch clear button), bulk bar count pill, checkbox (`5px`–`6px`), and compact toolbar buttons.
- **`8px` (`rounded-sm` / `--r-sm` / `--r-btn`)**: Standard for **all** interactive controls — `Button`, `Input`, `Textarea`, `SelectTrigger`, `InputGroup`, Data Table toolbar controls, `BulkBar`, `ColumnFilter` inputs, pagination buttons, and dropdown menu items.
- **`12px` (`rounded-md` / `--r-md`)**: Floating popups (`Popover`, `DropdownMenuContent`, `SelectContent`), code blocks, and the outer Data Table shell (`12px` outer with `4px` padding wraps `8px` menu items concentrically).
- **`20px` (`rounded-lg` / `--r-lg`)**: Editorial `Card` containers only. **Never apply `rounded-lg` to compact controls or toolbar buttons** — because `--r-lg` is `20px`, it turns `32px`–`36px` controls into pills.
- **`9999px` (`rounded-full`)**: `Badge` pills, status pills, filter chips, and `View Code` / `Expand` pill triggers.

## Components

All 29 registry items live under `@uarui/*` (`registry.json`) and are built on **`@base-ui/react`** + **Tailwind CSS v4** + **CVA**.

### Composition Rule (Base UI `render` prop)

Never use Radix's `asChild`. Always compose polymorphic elements using Base UI's `render` prop:

```tsx
// Button as Next.js Link
<Button render={<Link href="/docs" />} nativeButton={false} variant="outline">
  Open documentation
</Button>

// SheetTrigger with Button
<SheetTrigger render={<Button variant="outline" />}>Open Sheet</SheetTrigger>

// Badge as Link
<Badge variant="secondary" render={<Link href="/changelog" />}>
  Release notes
</Badge>
```

### Flagship Component: `@uarui/data-table`

A 15-file modular operational Data Table (`components/data-table/*` + `lib/data-table/*`) featuring:
- **Client & Server Parity**: `mode="client"` (default in-memory `runQuery()`) and `mode="server"` with `totalRows`, `loading`, `onQueryChange`, `queryToParams()`, and `paramsToQuery()`.
- **PowerSearch**: Built on `InputGroup` with free-text + typed tokens (`status:approved qty>200 owner:"Ana Lima"`), live autocomplete, and removable filter chips.
- **Typed Column Filters (`ColumnFilterEditor`)**: Uses UarUI `<Select>` (`h-8`), compact `<Input>` (`h-8`), `<Checkbox>`, boolean toggle buttons, and `size="xs"` Clear/Apply actions inside a `Popover`.
- **Column Controls**: Multi-column sort (`Shift+click`), left/right pinning, drag-to-resize, reordering, visibility menu, 1-level grouped headers (`children`), and horizontal jump-to-column with `.data-table-column-highlight` cobalt pulse.
- **Row Capabilities**: Multi-row selection + animated `BulkBar` with `PopConfirm`, drag-and-drop row reordering (`@dnd-kit`), expandable tree rows (`getRowChildren`), native `rowSpan` equal-value merging (`mergeEqualRows`), density (`compact` / `default` / `comfortable`), CSV/JSON export, `localStorage` persistence (`persistenceKey`), custom `loadingIndicator`, and built-in i18n (`en`, `pt-BR`, `ko`).

### Base UI Primitives (`@uarui/*`)

- **`@uarui/theme`**: Tailwind CSS v4 tokens (`tokens.css`).
- **`@uarui/button`**: Variants `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; sizes `default` (`44px`), `sm` (`36px`), `xs` (`28px`), `lg` (`48px`), `icon`, `icon-sm`, `icon-xs`; includes animated `ButtonArrow`.
- **`@uarui/badge`**: Polymorphic `useRender` pill (`default`, `secondary`, `outline`, `destructive`).
- **`@uarui/card`**: `20px` editorial container (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`).
- **`@uarui/checkbox`**: Base UI Checkbox with `keepMounted` indicator and tactile `150ms` check transition.
- **`@uarui/collapsible`**: Base UI Collapsible container.
- **`@uarui/combobox`**: Searchable combobox built on Base UI Combobox supporting single selection, multi-select chips, creatable tags, 44px/36px/32px density sizes, and validation states.
- **`@uarui/date-picker`**: Hybrid keyboard-segment and calendar date picker with native `Intl` (`Intl.DateTimeFormat` & `Intl.Locale`) `locale` and `formatOptions`, month/year views, active/highlighted/disabled date constraints, and responsive `Popover` (desktop) / bottom `Sheet` (mobile).
- **`@uarui/date-range-picker`**: Two-month range date picker built on `DateCalendar` with native `Intl.DateTimeFormat.prototype.formatRange` and `Intl.Locale` support, hover range preview, presets, min/max span constraints, and responsive `Popover` / `Sheet`.
- **`@uarui/dialog`**: Accessible modal dialog built on Base UI Dialog with `20px` editorial card framing, blurred backdrop, size presets (`sm`, `default`, `lg`, `xl`), and `220ms` scale/opacity transitions.
- **`@uarui/dropdown-menu`**: Base UI Menu (`Item`, `CheckboxItem`, `RadioItem`, `Sub`, `Separator`).
- **`@uarui/field`**: Accessible, form-library-agnostic `Field`, `FieldLabel`, `FieldDescription`, `FieldMessage`, `FieldError`, `FieldGroup`, `FieldSet`, and `FieldLegend` primitives built on Base UI Field/Fieldset with standardized `default`, `error`, `warning`, and `success` validation states shared across form controls.
- **`@uarui/file-upload`**: Composable file upload with Input and Dropzone variants, single and multiple modes, file validation, lifted context, and built-in determinate/indeterminate upload progress (`@base-ui/react/progress`) with animated completion feedback.
- **`@uarui/form`**: TanStack Form + Zod composition layer (`Form`, `FormField`, `FormMessage`, `FormSection`, `useFormField`) over UarUI `Field` with automatic Standard Schema error extraction and validation state mapping.
- **`@uarui/input` & `@uarui/textarea`**: Recessed paper form controls with cobalt focus ring (`ring-2 ring-ring/20`) and `default` / `error` / `warning` / `success` validation states.
- **`@uarui/input-group`**: Composable `h-9` input with inline-start/end `size-3.5` icon addons and `rounded-[6px]` action buttons.
- **`@uarui/label`**: Native accessible `<label>`.
- **`@uarui/navigation-menu`**: Base UI NavigationMenu with left-to-right `2px` underline and smooth popup viewport.
- **`@uarui/number-input`**: Accessible numeric input built on Base UI NumberField with `Intl` formatting, keyboard `spinbutton` stepping, `split`/`stacked`/`none` steppers, and pointer scrub.
- **`@uarui/popover` & `@uarui/pop-confirm`**: Trigger-anchored floating popover and lightweight destructive confirmation popover.
- **`@uarui/progress`**: Operational progress indicators built on Base UI Progress featuring linear bars, segmented quota meters, circular rings, and workflow step pipelines.
- **`@uarui/select`**: Base UI Select dropdown (`h-8` default, `h-7` small).
- **`@uarui/sheet`**: Base UI Dialog slide-over drawer (`left`, `right`, `top`, `bottom`).
- **`@uarui/sonner`**: Stacked toast notifications built on Base UI Toast & Progress with 6 corner positions, swipe-to-dismiss, customizable default cards, and indeterminate/determinate loading progress.
- **`@uarui/switch`**: Accessible toggle switch built on Base UI Switch with `default` and `sm` sizes, hairline thumb motion, async Promise loading state, and `default` / `error` / `warning` / `success` validation states.
- **`@uarui/textarea`**: Multi-line recessed paper textarea.
- **`@uarui/time-picker`**: Hybrid scroll-snap drum time picker with desktop keyboard segment entry (`spinbutton`), `24h`/`12h` formats, optional seconds, timezone-aware `Now`, and responsive `Popover` (desktop) / bottom `Sheet` (mobile).

### Motion & Accessibility

- **Curves**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrances/exits/UI toggles), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen movement), `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (drawers).
- **Durations**: Always under `300ms` (`150ms` checkbox/press, `160ms` popovers/menus/selects, `180ms`–`200ms` BulkBar swap and drawers).
- **Interruptibility**: Use CSS transitions on `transform` and `opacity` (never keyframes) for rapidly toggled UI like `Checkbox` and `BulkBar`.
- **Origin & Scale**: Trigger-anchored popups use `origin-(--transform-origin)` and enter from `scale-[0.96] opacity-0` (never `scale(0)`).
- **Reduced Motion**: Always provide `motion-reduce:` fallbacks that keep opacity/color feedback while dropping `transform` movement.

## Do's and Don'ts

- **Do** use `@base-ui/react` and the `render` prop for polymorphic triggers and link buttons (with `nativeButton={false}` on `Button` when rendering `<a>` or `<Link>`).
- **Do** use `rounded-sm` (`8px`) for buttons, inputs, selects, and table toolbar controls, and `rounded-md` (`12px`) for popovers, menus, code blocks, and the Data Table outer shell.
- **Do** use `tabular-nums` (`DM Mono` or `Albert Sans`) on numeric columns, counters, and pagination ranges.
- **Do** use opaque `color-mix(in oklab, var(--primary) 10%, var(--card))` for selected sticky table cells so scrolled text never bleeds through.
- **Do** match compact control heights (`h-8` / `size="xs"` / `size-3.5` icons) inside popovers, table toolbars, and pagination.
- **Don't** import `radix-ui` or pass `asChild` — UarUI is 100% Base UI.
- **Don't** apply `rounded-lg` (`20px`) to small buttons, inputs, or toolbar controls — reserve `rounded-lg` for editorial `Card` containers.
- **Don't** use native HTML `<select>` elements inside custom UI popovers — use `@uarui/select`.
- **Don't** animate from `scale(0)` or use `transition: all` — animate only `transform`, `opacity`, and color properties with `var(--ease-out)` under `300ms`.
- **Don't** use pure black (`#000000`) for text or surfaces — use `--p-ink` (`#26251E`) and `--code-surface` (`#1A1B1F`).
