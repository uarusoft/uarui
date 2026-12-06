# UarUI

Thoughtfully designed React components built with **Tailwind CSS v4** and **Base UI** (`@base-ui/react`), ready to install directly into your codebase via the `shadcn` CLI.

- **Docs (English):** https://ui.uarusoft.com.br
- **Docs (Português):** https://ui.uarusoft.com.br/pt/
- **Design System Spec:** https://ui.uarusoft.com.br/DESIGN.md ([`DESIGN.md`](./DESIGN.md))
- **LLMs Index:** https://ui.uarusoft.com.br/llms.txt
- **Registry Namespace:** `@uarui`

## Quick Start

### 1. Add the `@uarui` registry to `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "@uarui": "https://ui.uarusoft.com.br/r/{name}.json"
  }
}
```

### 2. Install components

```bash
pnpm dlx shadcn@latest add @uarui/data-table
pnpm dlx shadcn@latest add @uarui/button
```

### 3. Optional: Install the UarUI theme tokens

```bash
pnpm dlx shadcn@latest add @uarui/theme
```

Then import `./tokens.css` right after Tailwind CSS v4 in your `globals.css`:

```css
@import "tailwindcss";
@import "./tokens.css";
```

## Flagship Component: `@uarui/data-table`

A production-grade operational Data Table built for real business workflows:

- **Client & Server Mode** (`mode="client" | "server"`) with URL serialization (`queryToParams` / `paramsToQuery`) and shared `runQuery()` engine
- **PowerSearch** with free-text + typed tokens (`status:approved qty>200 owner:"Ana Lima"`) and live autocomplete
- **Typed Column Filters**: `text`, `number` (including `between`), `select` (multi-select with color swatches), `date` (`day`/`month` + `between`), and `boolean`
- **Column Controls**: multi-sort (`Shift+click`), left/right pinning with scroll shadows, drag-to-resize, reordering, visibility menu, 1-level grouped headers, and jump-to-column highlight
- **Row Features**: row selection + animated Bulk Actions bar with `PopConfirm`, drag-and-drop row reordering (`@dnd-kit`), expandable tree rows (`getRowChildren`), native `rowSpan` equal-value merging (`mergeEqualRows`), density control, CSV/JSON export, `localStorage` persistence, custom `loadingIndicator`, and built-in i18n (`en`, `pt-BR`, `ko`)

## Available Components

| Item | Description | Install |
| --- | --- | --- |
| `data-table` | Full-featured operational Data Table | `shadcn@latest add @uarui/data-table` |
| `theme` | UarUI Tailwind CSS v4 tokens | `shadcn@latest add @uarui/theme` |
| `button` | Base UI Button + animated `ButtonArrow` | `shadcn@latest add @uarui/button` |
| `badge` | Polymorphic Base UI `useRender` badge | `shadcn@latest add @uarui/badge` |
| `card` | Composable editorial card | `shadcn@latest add @uarui/card` |
| `checkbox` | Tactile Base UI Checkbox | `shadcn@latest add @uarui/checkbox` |
| `collapsible` | Base UI Collapsible container | `shadcn@latest add @uarui/collapsible` |
| `dropdown-menu` | Base UI Menu with checkbox/radio/submenus | `shadcn@latest add @uarui/dropdown-menu` |
| `input` | 44px recessed paper input | `shadcn@latest add @uarui/input` |
| `input-group` | Composable input with inline addons | `shadcn@latest add @uarui/input-group` |
| `label` | Accessible native form label | `shadcn@latest add @uarui/label` |
| `navigation-menu` | Base UI Navigation Menu with hover underline | `shadcn@latest add @uarui/navigation-menu` |
| `pop-confirm` | Lightweight inline confirmation popover | `shadcn@latest add @uarui/pop-confirm` |
| `popover` | Base UI floating popover | `shadcn@latest add @uarui/popover` |
| `select` | Base UI dropdown select | `shadcn@latest add @uarui/select` |
| `sheet` | Base UI Dialog slide-over drawer | `shadcn@latest add @uarui/sheet` |
| `textarea` | Multi-line recessed paper textarea | `shadcn@latest add @uarui/textarea` |
| `time-picker` | Hybrid scroll-snap time picker (Popover + mobile Sheet) | `shadcn@latest add @uarui/time-picker` |

## Development

```bash
pnpm install
pnpm registry:build
pnpm dev:vinext
```

## License

MIT © [Uarusoft](https://uarusoft.com.br). Made with ❤️ in Brazil.
