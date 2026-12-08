export type ComponentSlug =
  | "data-table"
  | "badge"
  | "button"
  | "card"
  | "checkbox"
  | "collapsible"
  | "combobox"
  | "date-picker"
  | "date-range-picker"
  | "dialog"
  | "dropdown-menu"
  | "field"
  | "file-upload"
  | "form"
  | "input"
  | "input-group"
  | "label"
  | "navigation-menu"
  | "number-input"
  | "pop-confirm"
  | "popover"
  | "progress"
  | "select"
  | "sheet"
  | "sonner"
  | "switch"
  | "textarea"
  | "time-picker";

export type DemoId =
  | "data-table-hero"
  | "data-table-power-search"
  | "data-table-reorder"
  | "data-table-tree"
  | "data-table-grouped"
  | "data-table-server-mode"
  | "data-table-custom-loader"
  | "button-hero"
  | "button-secondary"
  | "button-outline"
  | "button-ghost"
  | "button-destructive"
  | "button-link"
  | "button-sizes"
  | "button-as-link"
  | "badge-hero"
  | "badge-secondary"
  | "badge-outline"
  | "badge-destructive"
  | "badge-as-link"
  | "card-hero"
  | "card-form"
  | "checkbox-hero"
  | "collapsible-hero"
  | "combobox-hero"
  | "combobox-multiple"
  | "combobox-creatable"
  | "combobox-sizes"
  | "combobox-states"
  | "date-picker-hero"
  | "date-picker-active-dates"
  | "date-picker-constraints"
  | "date-picker-year-birth"
  | "date-picker-locale"
  | "date-range-picker-hero"
  | "date-range-picker-presets"
  | "date-range-picker-constraints"
  | "date-range-picker-locale"
  | "dialog-hero"
  | "dialog-sizes"
  | "dialog-destructive"
  | "dropdown-menu-hero"
  | "field-hero"
  | "field-fieldset"
  | "file-upload-hero"
  | "file-upload-input-multiple"
  | "file-upload-dropzone-single"
  | "file-upload-dropzone-multiple"
  | "file-upload-custom-composition"
  | "file-upload-progress-determinate"
  | "file-upload-progress-indeterminate"
  | "form-hero"
  | "form-async-validation"
  | "input-hero"
  | "input-with-label"
  | "input-disabled"
  | "input-character-count"
  | "input-states"
  | "input-group-hero"
  | "label-hero"
  | "navigation-menu-hero"
  | "number-input-hero"
  | "number-input-currency"
  | "number-input-scrub"
  | "number-input-sizes"
  | "pop-confirm-hero"
  | "popover-hero"
  | "progress-hero"
  | "progress-segmented"
  | "progress-ring"
  | "progress-steps"
  | "progress-indeterminate"
  | "select-hero"
  | "select-sizes"
  | "select-states"
  | "sheet-hero"
  | "sheet-sides"
  | "sonner-hero"
  | "sonner-types"
  | "sonner-positions"
  | "sonner-loading"
  | "sonner-custom"
  | "switch-hero"
  | "switch-sizes"
  | "switch-async"
  | "switch-states"
  | "textarea-hero"
  | "textarea-with-label"
  | "textarea-character-count"
  | "textarea-auto-resize"
  | "time-picker-hero"
  | "time-picker-12h"
  | "time-picker-seconds";

export type ComponentCategory =
  | "actionsDisplay"
  | "formsInputs"
  | "dateTime"
  | "overlaysMenus"
  | "feedbackStatus";

export const COMPONENT_CATEGORY_ORDER: readonly ComponentCategory[] = [
  "actionsDisplay",
  "formsInputs",
  "dateTime",
  "overlaysMenus",
  "feedbackStatus",
];

export interface ComponentExample {
  id: string;
  title: {
    en: string;
    pt: string;
  };
  description: {
    en: string;
    pt: string;
  };
  demoId: DemoId;
  code: string;
}

export interface ComponentMeta {
  slug: ComponentSlug;
  name: string;
  featured?: boolean;
  category?: ComponentCategory;
  description: {
    en: string;
    pt: string;
  };
  dependencies: string[];
  heroDemoId: DemoId;
  heroCode: string;
  usageImports: string;
  usageJsx: string;
  examples: ComponentExample[];
  baseUiDocsUrl?: string;
}

export const COMPONENT_CATALOG: readonly ComponentMeta[] = [
  {
    slug: "data-table",
    name: "Data Table",
    featured: true,
    description: {
      en: "Production-grade operational Data Table with PowerSearch, typed column filters, multi-sort, column pinning, resizing, reordering, grouping, row selection & bulk actions, drag-and-drop row reordering, tree rows, CSV/JSON export, persistence, client & server modes, and built-in i18n.",
      pt: "Data Table operacional completa com PowerSearch, filtros tipados por coluna, ordenação múltipla, fixação/redimensionamento/reordenação/agrupamento de colunas, seleção e ações em lote, drag-and-drop de linhas, árvore expansível, exportação CSV/JSON, persistência, modos client e server, e i18n integrado.",
    },
    dependencies: [
      "@base-ui/react",
      "@dnd-kit/core",
      "@dnd-kit/sortable",
      "@dnd-kit/utilities",
      "lucide-react",
    ],
    heroDemoId: "data-table-hero",
    heroCode: `import { DataTable } from "@/components/data-table/data-table"
import type { DataTableColumnDefinition } from "@/lib/data-table/types"

const columns: DataTableColumnDefinition<Order>[] = [
  { id: "code", header: "Order", pin: "left", width: 148, sortable: true },
  { id: "customer", header: "Customer", grow: true, sortable: true },
  { id: "status", header: "Status", kind: "select", options: STATUS_OPTIONS },
  { id: "qty", header: "Qty", kind: "number", align: "right", sortable: true },
  { id: "dueDate", header: "Due Date", kind: "date", sortable: true },
  { id: "priority", header: "Priority", kind: "boolean", align: "center" },
]

export function OrdersTable({ data }: { data: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      getRowId={(row) => row.id}
      caption="Operational orders"
      selectable
      bulkActions={bulkActions}
      rowActions={rowActions}
    />
  )
}`,
    usageImports: `import { DataTable } from "@/components/data-table/data-table"
import type { DataTableColumnDefinition } from "@/lib/data-table/types"`,
    usageJsx: `<DataTable
  columns={columns}
  data={rows}
  getRowId={(row) => row.id}
  caption="Orders"
/>`,
    examples: [
      {
        id: "power-search",
        title: {
          en: "PowerSearch & Typed Filters",
          pt: "PowerSearch & Filtros Tipados",
        },
        description: {
          en: "Combine free-text search with structured column tokens like status:approved, qty>200, or owner:\"Ana Lima\". Autocomplete suggests columns and values as you type.",
          pt: "Combine busca livre com tokens estruturados como status:approved, qty>200 ou owner:\"Ana Lima\". O autocomplete sugere colunas e valores enquanto você digita.",
        },
        demoId: "data-table-power-search",
        code: `<DataTable
  columns={columns}
  data={rows}
  getRowId={(r) => r.id}
  caption="Orders"
  defaultQuery={{ search: "status:approved qty>200" }}
/>`,
      },
      {
        id: "row-reordering",
        title: {
          en: "Drag-and-Drop Row Reordering",
          pt: "Reordenação de Linhas (Drag & Drop)",
        },
        description: {
          en: "Pass rowReordering={{ onReorder }} to enable keyboard-accessible drag-and-drop sorting powered by @dnd-kit.",
          pt: "Passe rowReordering={{ onReorder }} para habilitar arrastar e soltar linhas com suporte a teclado via @dnd-kit.",
        },
        demoId: "data-table-reorder",
        code: `<DataTable
  columns={columns}
  data={rows}
  getRowId={(r) => r.id}
  caption="Prioritized queue"
  rowReordering={{
    onReorder: ({ reorderedRows }) => setRows(reorderedRows),
  }}
/>`,
      },
      {
        id: "tree-rows",
        title: {
          en: "Expandable Tree Rows",
          pt: "Linhas em Árvore Expansível",
        },
        description: {
          en: "Provide getRowChildren to render nested sub-rows under any parent row with expand/collapse controls.",
          pt: "Forneça getRowChildren para renderizar sublinhas aninhadas sob qualquer linha pai com controle de expansão.",
        },
        demoId: "data-table-tree",
        code: `<DataTable
  columns={columns}
  data={orders}
  getRowId={(r) => r.id}
  caption="Orders with batches"
  getRowChildren={(row) => row.children ?? []}
  defaultExpanded
/>`,
      },
      {
        id: "grouped-columns",
        title: {
          en: "Grouped Headers & Row Merging",
          pt: "Colunas Agrupadas & Mesclagem de Linhas",
        },
        description: {
          en: "Group related columns with children headers and enable bordered + mergeEqualRows to merge adjacent equal values using native rowSpan.",
          pt: "Agrupe colunas relacionadas com headers pai e ative bordered + mergeEqualRows para mesclar valores adjacentes iguais usando rowSpan nativo.",
        },
        demoId: "data-table-grouped",
        code: `<DataTable
  columns={groupedColumns}
  data={rows}
  getRowId={(r) => r.id}
  caption="Orders by plant"
  bordered
  mergeEqualRows={["plant"]}
/>`,
      },
      {
        id: "client-and-server-mode",
        title: {
          en: "Client & Server Mode",
          pt: "Modo Client & Server",
        },
        description: {
          en: "In client mode (default), DataTable runs filtering, sorting, and pagination in memory. Switch to mode=\"server\" with totalRows, loading, and onQueryChange to fetch pages from your API using queryToParams / paramsToQuery — and reuse the exact same runQuery() engine on the server.",
          pt: "No modo client (padrão), a DataTable filtra, ordena e pagina em memória. Troque para mode=\"server\" com totalRows, loading e onQueryChange para buscar páginas na sua API usando queryToParams / paramsToQuery — reutilizando o mesmo motor runQuery() no servidor.",
        },
        demoId: "data-table-server-mode",
        code: `import { DataTable } from "@/components/data-table/data-table"
import { queryToParams } from "@/lib/data-table/query"
import { DEFAULT_QUERY, type DataTableQuery } from "@/lib/data-table/types"

// Client side:
const [query, setQuery] = useState<DataTableQuery>(DEFAULT_QUERY)
const url = \`/api/orders?\${queryToParams(query).toString()}\`

<DataTable
  mode="server"
  columns={columns}
  data={pageRows}
  totalRows={total}
  loading={isLoading}
  query={query}
  onQueryChange={(next) => setQuery(next)}
  getRowId={(r) => r.id}
  caption="Orders"
/>

// Server route (Next.js / Worker):
// const query = paramsToQuery(new URL(request.url).searchParams)
// const { pageRows, total } = runQuery(allRows, columnSchemas, query)`,
      },
      {
        id: "custom-loader",
        title: {
          en: "Custom Loader",
          pt: "Customizando o Loader",
        },
        description: {
          en: "Pass any React node to loadingIndicator to replace the default spinner overlay with your own branded loader or status pill.",
          pt: "Passe qualquer elemento React em loadingIndicator para substituir o spinner padrão pelo seu próprio loader, marca animada ou pill de status.",
        },
        demoId: "data-table-custom-loader",
        code: `import { Loader2 } from "lucide-react"
import { DataTable } from "@/components/data-table/data-table"

<DataTable
  columns={columns}
  data={rows}
  getRowId={(r) => r.id}
  caption="Orders"
  loading={isFetching}
  loadingIndicator={
    <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground shadow-sm">
      <Loader2 className="size-4 animate-spin text-primary" />
      <span>Syncing orders…</span>
    </div>
  }
/>`,
      },
    ],
  },
  {
    slug: "button",
    name: "Button",
    category: "actionsDisplay",
    description: {
      en: "Tactile 44px button built on Base UI with cobalt primary, outline, secondary, ghost, destructive, and link variants plus an animated ButtonArrow.",
      pt: "Botão tátil de 44px construído sobre Base UI com variantes primária cobalto, outline, secundária, ghost, destrutiva e link, além da seta animada ButtonArrow.",
    },
    dependencies: ["@base-ui/react", "class-variance-authority"],
    heroDemoId: "button-hero",
    heroCode: `import { Button, ButtonArrow } from "@/components/ui/button"

export function ButtonDemo() {
  return (
    <Button>
      <span>Get started</span>
      <ButtonArrow />
    </Button>
  )
}`,
    usageImports: `import { Button, ButtonArrow } from "@/components/ui/button"`,
    usageJsx: `<Button variant="outline">Button</Button>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/button#api-reference",
    examples: [
      {
        id: "secondary",
        title: { en: "Secondary", pt: "Secundário" },
        description: {
          en: "Use variant=\"secondary\" for a recessed paper action with a crisp border.",
          pt: "Use variant=\"secondary\" para uma ação secundária em papel com borda nítida.",
        },
        demoId: "button-secondary",
        code: `import { Button } from "@/components/ui/button"

export function ButtonSecondary() {
  return <Button variant="secondary">Secondary</Button>
}`,
      },
      {
        id: "outline",
        title: { en: "Outline", pt: "Outline" },
        description: {
          en: "Use variant=\"outline\" for bordered actions over paper or surface backgrounds.",
          pt: "Use variant=\"outline\" para ações com borda sobre fundos de papel ou superfície.",
        },
        demoId: "button-outline",
        code: `import { Button } from "@/components/ui/button"

export function ButtonOutline() {
  return <Button variant="outline">Outline</Button>
}`,
      },
      {
        id: "ghost",
        title: { en: "Ghost", pt: "Ghost" },
        description: {
          en: "Use variant=\"ghost\" for subtle toolbar or header actions.",
          pt: "Use variant=\"ghost\" para ações discretas em barras de ferramentas ou cabeçalhos.",
        },
        demoId: "button-ghost",
        code: `import { Button } from "@/components/ui/button"

export function ButtonGhost() {
  return <Button variant="ghost">Ghost</Button>
}`,
      },
      {
        id: "destructive",
        title: { en: "Destructive", pt: "Destrutivo" },
        description: {
          en: "Use variant=\"destructive\" for irreversible or high-risk actions.",
          pt: "Use variant=\"destructive\" para ações irreversíveis ou de alto risco.",
        },
        demoId: "button-destructive",
        code: `import { Button } from "@/components/ui/button"

export function ButtonDestructive() {
  return <Button variant="destructive">Delete workspace</Button>
}`,
      },
      {
        id: "link",
        title: { en: "Link", pt: "Link" },
        description: {
          en: "Use variant=\"link\" paired with ButtonArrow for inline navigation actions.",
          pt: "Use variant=\"link\" combinado com ButtonArrow para links de navegação com micro-movimento.",
        },
        demoId: "button-link",
        code: `import { Button, ButtonArrow } from "@/components/ui/button"

export function ButtonLink() {
  return (
    <Button variant="link">
      <span>Learn more</span>
      <ButtonArrow />
    </Button>
  )
}`,
      },
      {
        id: "sizes",
        title: { en: "Sizes", pt: "Tamanhos" },
        description: {
          en: "Choose between sm, default (44px), lg, icon, and icon-sm.",
          pt: "Escolha entre sm, default (44px), lg, icon e icon-sm.",
        },
        demoId: "button-sizes",
        code: `import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" variant="outline" aria-label="Email">
        <Mail className="size-4" />
      </Button>
    </div>
  )
}`,
      },
      {
        id: "as-link",
        title: { en: "As Link", pt: "Como Link" },
        description: {
          en: "Use the Base UI render prop with nativeButton={false} to render a link styled as a button.",
          pt: "Use a prop render do Base UI com nativeButton={false} para renderizar um link com visual de botão.",
        },
        demoId: "button-as-link",
        code: `import Link from "next/link"
import { Button, ButtonArrow } from "@/components/ui/button"

export function ButtonAsLink() {
  return (
    <Button
      render={<Link href="/docs" />}
      nativeButton={false}
      variant="outline"
    >
      <span>Open documentation</span>
      <ButtonArrow />
    </Button>
  )
}`,
      },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "actionsDisplay",
    description: {
      en: "Compact pill badge built on Base UI useRender for status labels, kickers, and metadata tags.",
      pt: "Badge em formato pílula construído sobre useRender do Base UI para status, kickers e metadados.",
    },
    dependencies: ["@base-ui/react", "class-variance-authority"],
    heroDemoId: "badge-hero",
    heroCode: `import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return <Badge>New</Badge>
}`,
    usageImports: `import { Badge } from "@/components/ui/badge"`,
    usageJsx: `<Badge variant="secondary">Badge</Badge>`,
    examples: [
      {
        id: "secondary",
        title: { en: "Secondary", pt: "Secundário" },
        description: {
          en: "Use variant=\"secondary\" for editorial kickers and announcement pills.",
          pt: "Use variant=\"secondary\" para kickers editoriais e pílulas de anúncio.",
        },
        demoId: "badge-secondary",
        code: `import { Badge } from "@/components/ui/badge"

export function BadgeSecondary() {
  return <Badge variant="secondary">UarUI · Open Source</Badge>
}`,
      },
      {
        id: "outline",
        title: { en: "Outline", pt: "Outline" },
        description: {
          en: "Use variant=\"outline\" for version tags and lightweight labels.",
          pt: "Use variant=\"outline\" para tags de versão e rótulos leves.",
        },
        demoId: "badge-outline",
        code: `import { Badge } from "@/components/ui/badge"

export function BadgeOutline() {
  return <Badge variant="outline">v0.1.0</Badge>
}`,
      },
      {
        id: "destructive",
        title: { en: "Destructive", pt: "Destrutivo" },
        description: {
          en: "Use variant=\"destructive\" for error states or deprecation notices.",
          pt: "Use variant=\"destructive\" para estados de erro ou avisos de descontinuação.",
        },
        demoId: "badge-destructive",
        code: `import { Badge } from "@/components/ui/badge"

export function BadgeDestructive() {
  return <Badge variant="destructive">Deprecated</Badge>
}`,
      },
      {
        id: "as-link",
        title: { en: "As Link", pt: "Como Link" },
        description: {
          en: "Pass a link element to the render prop to make a badge navigable.",
          pt: "Passe um elemento de link na prop render para tornar o badge clicável.",
        },
        demoId: "badge-as-link",
        code: `import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export function BadgeAsLink() {
  return (
    <Badge variant="secondary" render={<Link href="/changelog" />}>
      Release notes
    </Badge>
  )
}`,
      },
    ],
  },
  {
    slug: "card",
    name: "Card",
    category: "actionsDisplay",
    description: {
      en: "Editorial 20px-radius container with crisp hairline border and composable slots.",
      pt: "Card editorial com raio de 20px, borda hairline precisa e slots composáveis.",
    },
    dependencies: [],
    heroDemoId: "card-hero",
    heroCode: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button, ButtonArrow } from "@/components/ui/button"

export function CardDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Operational Workspace</CardTitle>
        <CardDescription>
          Built around how your team works, without spreadsheet sprawl.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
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
  )
}`,
    usageImports: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"`,
    usageJsx: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>`,
    examples: [
      {
        id: "with-form",
        title: { en: "With Form", pt: "Com Formulário" },
        description: {
          en: "Combine Card with Label, Input, and Button for clean dialog-like forms.",
          pt: "Combine Card com Label, Input e Button para formulários enxutos.",
        },
        demoId: "card-form",
        code: `import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function CardWithForm() {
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
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" placeholder="ana@company.com" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">Cancel</Button>
        <Button size="sm">Send invite</Button>
      </CardFooter>
    </Card>
  )
}`,
      },
    ],
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "actionsDisplay",
    description: {
      en: "Accessible expandable container built on Base UI Collapsible.",
      pt: "Contêiner expansível acessível baseado em Base UI Collapsible.",
    },
    dependencies: ["@base-ui/react"],
    heroDemoId: "collapsible-hero",
    heroCode: `import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function CollapsibleDemo() {
  const [open, setOpen] = useState(true)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2.5">
      <div className="flex items-center justify-between rounded-sm border border-border bg-card px-4 py-2.5">
        <span className="text-sm font-medium">3 active integrations</span>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
          <ChevronDown className="size-4" />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-sm border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground">
          Telegram alerts · Active
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}`,
    usageImports: `import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"`,
    usageJsx: `<Collapsible>
  <CollapsibleTrigger>Toggle details</CollapsibleTrigger>
  <CollapsibleContent>
    Hidden details revealed smoothly on demand.
  </CollapsibleContent>
</Collapsible>`,
    baseUiDocsUrl:
      "https://base-ui.com/react/components/collapsible#api-reference",
    examples: [],
  },
  {
    slug: "field",
    name: "Field",
    category: "formsInputs",
    description: {
      en: "Accessible, form-library-agnostic field primitives built on Base UI Field and Fieldset with required indicator and default, error, warning, and success states.",
      pt: "Primitivos de campo acessíveis e independentes de biblioteca baseados em Base UI Field e Fieldset, com indicador de obrigatório e estados padrão, erro, aviso e sucesso.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "field-hero",
    heroCode: `import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldMessage,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NumberInput } from "@/components/ui/number-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function FieldDemo() {
  return (
    <FieldGroup className="max-w-md">
      <Field required status="error">
        <FieldLabel>Order reference</FieldLabel>
        <Input status="error" defaultValue="PO-12" />
        <FieldMessage>Must match format PO-YYYY-NNNN.</FieldMessage>
      </Field>

      <Field status="warning">
        <FieldLabel>Batch quantity</FieldLabel>
        <NumberInput status="warning" defaultValue={980} min={1} max={1000} />
        <FieldDescription>Threshold alert starts above 950 units.</FieldDescription>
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
  )
}`,
    usageImports: `import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldMessage,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"`,
    usageJsx: `<Field required status="error">
  <FieldLabel>Work email</FieldLabel>
  <Input status="error" placeholder="ana@company.com" />
  <FieldMessage>Enter a valid corporate email address.</FieldMessage>
</Field>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/field#api-reference",
    examples: [
      {
        id: "fieldset",
        title: {
          en: "FieldSet, Legend & Horizontal Orientation",
          pt: "FieldSet, Legenda & Orientação Horizontal",
        },
        description: {
          en: "Group related controls semantically with FieldSet, FieldLegend, and FieldGroup, and switch to orientation=\"horizontal\" for Switch and Checkbox rows.",
          pt: "Agrupe controles relacionados semanticamente com FieldSet, FieldLegend e FieldGroup, e use orientation=\"horizontal\" para linhas com Switch e Checkbox.",
        },
        demoId: "field-fieldset",
        code: `import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export function FieldFieldset() {
  return (
    <FieldSet className="max-w-md">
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
  )
}`,
      },
    ],
  },
  {
    slug: "form",
    name: "Form",
    category: "formsInputs",
    description: {
      en: "TanStack Form + Zod composition layer over UarUI Field with automatic validation state mapping, Standard Schema error extraction, and FieldSet sections.",
      pt: "Camada de composição TanStack Form + Zod sobre UarUI Field com mapeamento automático de estados de validação, extração de erros Standard Schema e seções FieldSet.",
    },
    dependencies: ["@tanstack/react-form", "zod"],
    heroDemoId: "form-hero",
    heroCode: `import { useForm } from "@tanstack/react-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox"
import { DatePicker } from "@/components/ui/date-picker"
import {
  FieldDescription,
  FieldLabel,
  Form,
  FormField,
  FormMessage,
  FormSection,
  getFormErrorMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { NumberInput } from "@/components/ui/number-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "@/components/ui/sonner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const orderSchema = z.object({
  orderCode: z.string().trim().min(3, "Order code must be at least 3 characters.").max(40),
  amount: z.number().min(10, "Minimum order value is R$ 10,00."),
  priority: z.string().min(1, "Select a priority level."),
  dueDate: z.string().min(1, "Select a delivery date."),
  tags: z.array(z.string()).min(1, "Select at least one operational tag."),
  notes: z.string().max(200),
  autoNotify: z.boolean(),
  confirmed: z.boolean().refine((v) => v === true, {
    message: "Confirm review before submitting.",
  }),
})

export function OrderFormDemo() {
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
    validators: { onSubmit: orderSchema },
    onSubmit: ({ value }) => {
      toast.success(\`Order \${value.orderCode} submitted\`, {
        description: \`Priority: \${value.priority} · Due \${value.dueDate}\`,
      })
    },
  })

  return (
    <Form form={form} className="max-w-md">
      <FormSection
        title="Dispatch Order"
        description="Validated with TanStack Form + Zod Standard Schema."
      >
        <form.Field name="orderCode">
          {(field) => (
            <FormField field={field} required>
              <FieldLabel>Order code</FieldLabel>
              <Input
                characterCount
                maxLength={40}
                status={getFormErrorMessage(field.state.meta.errors) ? "error" : "default"}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
              <FormMessage />
            </FormField>
          )}
        </form.Field>
        {/* Additional fields: NumberInput, Select, DatePicker, Combobox (tags), Textarea, Switch, Checkbox */}
      </FormSection>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button type="submit" size="sm">Submit order</Button>
      </div>
    </Form>
  )
}`,
    usageImports: `import { useForm } from "@tanstack/react-form"
import { z } from "zod"
import {
  FieldLabel,
  Form,
  FormField,
  FormMessage,
} from "@/components/ui/form"`,
    usageJsx: `<Form form={form}>
  <form.Field name="email">
    {(field) => (
      <FormField field={field} required>
        <FieldLabel>Work email</FieldLabel>
        <Input
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
        />
        <FormMessage />
      </FormField>
    )}
  </form.Field>
</Form>`,
    examples: [
      {
        id: "async-validation",
        title: {
          en: "Async Validation, Warnings & Live Success",
          pt: "Validação Assíncrona, Avisos & Sucesso ao Vivo",
        },
        description: {
          en: "Combine TanStack Form onChangeAsyncDebounceMs with FormField warning and showSuccess props to surface live checking, reserved-code errors, warning thresholds, and verified success states.",
          pt: "Combine onChangeAsyncDebounceMs do TanStack Form com as props warning e showSuccess do FormField para exibir checagem em tempo real, erros, avisos e estado de sucesso.",
        },
        demoId: "form-async-validation",
        code: `import { useForm } from "@tanstack/react-form"
import {
  FieldDescription,
  FieldLabel,
  Form,
  FormField,
  FormMessage,
  useFormField,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const RESERVED = new Set(["ADMIN", "TEST", "UARUI-00"])

function AsyncCodeInput({
  value,
  onBlur,
  onChange,
}: {
  value: string
  onBlur: () => void
  onChange: (next: string) => void
}) {
  const { status } = useFormField()
  return (
    <Input
      status={status}
      value={value}
      onBlur={onBlur}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g. OPS-204"
    />
  )
}

export function FormAsyncValidation() {
  const form = useForm({ defaultValues: { code: "" } })

  return (
    <Form form={form} className="max-w-sm">
      <form.Field
        name="code"
        validators={{
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value }) => {
            await new Promise((r) => setTimeout(r, 450))
            if (RESERVED.has(value.trim().toUpperCase())) {
              return "This code is reserved."
            }
            return undefined
          },
        }}
      >
        {(field) => {
          const val = field.state.value.trim()
          return (
            <FormField
              field={field}
              required
              warning={
                val.length > 0 && val.length < 4
                  ? "Short codes (< 4 chars) require manual review."
                  : undefined
              }
              showSuccess={val.length >= 4}
              successMessage="Code is available"
            >
              <FieldLabel>SKU prefix</FieldLabel>
              <AsyncCodeInput
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(v) => field.handleChange(v)}
              />
              <FieldDescription>
                Try &ldquo;ADMIN&rdquo;, &ldquo;AB&rdquo;, or &ldquo;OPS-204&rdquo;.
              </FieldDescription>
              <FormMessage />
            </FormField>
          )
        }}
      </form.Field>
    </Form>
  )
}`,
      },
    ],
  },
  {
    slug: "label",
    name: "Label",
    category: "formsInputs",
    description: {
      en: "Accessible native form control label.",
      pt: "Rótulo acessível nativo de formulário.",
    },
    dependencies: [],
    heroDemoId: "label-hero",
    heroCode: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LabelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="company">Company name</Label>
      <Input id="company" placeholder="Uarusoft" />
    </div>
  )
}`,
    usageImports: `import { Label } from "@/components/ui/label"`,
    usageJsx: `<Label htmlFor="email">Your email address</Label>`,
    examples: [],
  },
  {
    slug: "input",
    name: "Input",
    category: "formsInputs",
    description: {
      en: "44px recessed paper input field with crisp hairline border and cobalt focus ring.",
      pt: "Campo de entrada de 44px em papel rebaixado com borda precisa e anel de foco cobalto.",
    },
    dependencies: [],
    heroDemoId: "input-hero",
    heroCode: `import { Input } from "@/components/ui/input"

export function InputDemo() {
  return <Input type="email" placeholder="you@company.com" />
}`,
    usageImports: `import { Input } from "@/components/ui/input"`,
    usageJsx: `<Input type="email" placeholder="Email" />`,
    examples: [
      {
        id: "with-label",
        title: { en: "With Label", pt: "Com Label" },
        description: {
          en: "Pair Input with Label inside a surface container for recessed form fields.",
          pt: "Combine Input com Label dentro de uma superfície para campos de formulário rebaixados.",
        },
        demoId: "input-with-label",
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputWithLabel() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="email">Work email</Label>
      <Input id="email" type="email" placeholder="you@company.com" />
    </div>
  )
}`,
      },
      {
        id: "disabled",
        title: { en: "Disabled", pt: "Desabilitado" },
        description: {
          en: "Pass the disabled attribute to prevent editing.",
          pt: "Passe o atributo disabled para impedir edição.",
        },
        demoId: "input-disabled",
        code: `import { Input } from "@/components/ui/input"

export function InputDisabled() {
  return <Input disabled placeholder="Disabled input" />
}`,
      },
      {
        id: "character-count",
        title: { en: "Character Count", pt: "Contador de Caracteres" },
        description: {
          en: "Enable characterCount alongside maxLength for an accessible live counter, and customize the unit suffix with characterCountLabel (\"char.\" or \"caracteres\").",
          pt: "Ative characterCount junto com maxLength para exibir um contador acessível em tempo real, personalizando o sufixo via characterCountLabel (\"char.\" ou \"caracteres\").",
        },
        demoId: "input-character-count",
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputCharacterCount() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="headline">Headline</Label>
        <Input
          id="headline"
          characterCount
          maxLength={60}
          defaultValue="Quarterly operations sync"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="titulo">Título curto</Label>
        <Input
          id="titulo"
          characterCount
          maxLength={60}
          characterCountLabel="caracteres"
          defaultValue="Resumo operacional"
        />
      </div>
    </div>
  )
}`,
      },
      {
        id: "states",
        title: { en: "Validation States", pt: "Estados de Validação" },
        description: {
          en: "Pass status=\"error\", status=\"warning\", or status=\"success\" alongside Label required and FieldMessage for consistent visual feedback.",
          pt: "Passe status=\"error\", status=\"warning\" ou status=\"success\" junto de Label required e FieldMessage para feedback visual consistente.",
        },
        demoId: "input-states",
        code: `import { FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="state-default" required>Default</Label>
        <Input id="state-default" placeholder="Enter SKU code..." />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="state-error" required>Error</Label>
        <Input id="state-error" status="error" defaultValue="PO-12" />
        <FieldMessage status="error">Must match PO-YYYY-NNNN.</FieldMessage>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="state-warning">Warning</Label>
        <Input id="state-warning" status="warning" defaultValue="TEMP-01" />
        <FieldMessage status="warning">Temporary prefix expires in 7 days.</FieldMessage>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="state-success">Success</Label>
        <Input id="state-success" status="success" defaultValue="PO-2026-0412" />
        <FieldMessage status="success">Code verified in registry.</FieldMessage>
      </div>
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "input-group",
    name: "Input Group",
    category: "formsInputs",
    description: {
      en: "Composable input wrapper with inline start/end icon addons and action buttons — powers Data Table PowerSearch.",
      pt: "Wrapper composável de input com ícones inline e botões de ação — base do PowerSearch da Data Table.",
    },
    dependencies: ["class-variance-authority"],
    heroDemoId: "input-group-hero",
    heroCode: `import { Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm bg-card">
      <InputGroupAddon align="inline-start">
        <Search className="size-3.5" />
      </InputGroupAddon>
      <InputGroupInput placeholder="status:approved qty>100" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Clear">
          <X className="size-3.5" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}`,
    usageImports: `import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"`,
    usageJsx: `<InputGroup>
  <InputGroupAddon><Search className="size-3.5" /></InputGroupAddon>
  <InputGroupInput placeholder="Search..." />
</InputGroup>`,
    examples: [],
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "formsInputs",
    description: {
      en: "Multi-line recessed paper textarea matching UarUI form inputs.",
      pt: "Área de texto multi-linha em papel rebaixado alinhada aos inputs do UarUI.",
    },
    dependencies: [],
    heroDemoId: "textarea-hero",
    heroCode: `import { Textarea } from "@/components/ui/textarea"

export function TextareaDemo() {
  return (
    <Textarea placeholder="Tell us what slows your team down today..." />
  )
}`,
    usageImports: `import { Textarea } from "@/components/ui/textarea"`,
    usageJsx: `<Textarea placeholder="Type your message here." />`,
    examples: [
      {
        id: "with-label",
        title: { en: "With Label", pt: "Com Label" },
        description: {
          en: "Pair Textarea with Label for accessible multi-line fields.",
          pt: "Combine Textarea com Label para campos multi-linha acessíveis.",
        },
        demoId: "textarea-with-label",
        code: `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function TextareaWithLabel() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="notes">Operational bottleneck</Label>
      <Textarea
        id="notes"
        placeholder="Describe the workflow you want to automate..."
      />
    </div>
  )
}`,
      },
      {
        id: "character-count",
        title: { en: "Character Count", pt: "Contador de Caracteres" },
        description: {
          en: "Pass characterCount and maxLength to render an integrated footer counter inside the recessed border, customizable via characterCountLabel.",
          pt: "Passe characterCount e maxLength para exibir o contador integrado no rodapé do campo, personalizável com characterCountLabel.",
        },
        demoId: "textarea-character-count",
        code: `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function TextareaCharacterCount() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="release-notes">Release notes</Label>
      <Textarea
        id="release-notes"
        maxLength={240}
        characterCount
        characterCountLabel="caracteres"
        placeholder="Summarize changes for this release..."
      />
    </div>
  )
}`,
      },
      {
        id: "auto-resize",
        title: { en: "Auto Resize", pt: "Redimensionamento Automático" },
        description: {
          en: "Pass autoResize or autoResize={{ maxHeight }} to automatically grow with content up to a capped scrollable height, optionally paired with characterCount.",
          pt: "Passe autoResize ou autoResize={{ maxHeight }} para expandir automaticamente conforme o conteúdo até um limite com rolagem, podendo combinar com characterCount.",
        },
        demoId: "textarea-auto-resize",
        code: `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function TextareaAutoResize() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="summary">Operational summary</Label>
      <Textarea
        id="summary"
        autoResize={{ maxHeight: 220 }}
        maxLength={400}
        characterCount
        characterCountLabel="caracteres"
        placeholder="Type or paste multiple lines..."
      />
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "number-input",
    name: "Number Input",
    category: "formsInputs",
    description: {
      en: "Accessible numeric input built on Base UI NumberField with Intl formatting, keyboard spinbutton stepping, split/stacked/none steppers, and pointer scrub.",
      pt: "Campo numérico acessível construído sobre Base UI NumberField com formatação Intl, incremento por teclado (spinbutton), steppers split/stacked/none e ajuste por arrasto (scrub).",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "number-input-hero",
    heroCode: `import { NumberInput } from "@/components/ui/number-input"

export function NumberInputDemo() {
  return (
    <div className="w-44">
      <NumberInput defaultValue={12} min={0} max={100} aria-label="Quantity" />
    </div>
  )
}`,
    usageImports: `import { NumberInput } from "@/components/ui/number-input"`,
    usageJsx: `<NumberInput defaultValue={10} min={0} max={100} />`,
    baseUiDocsUrl:
      "https://base-ui.com/react/components/number-field#api-reference",
    examples: [
      {
        id: "currency",
        title: {
          en: "Locale & Currency Formatting",
          pt: "Formatação Localizada & Moeda",
        },
        description: {
          en: "Pass Intl.NumberFormatOptions to format alongside locale and stepperLayout=\"stacked\" for financial inputs.",
          pt: "Passe opções Intl.NumberFormatOptions em format junto de locale e stepperLayout=\"stacked\" para campos financeiros.",
        },
        demoId: "number-input-currency",
        code: `import { NumberInput } from "@/components/ui/number-input"

export function NumberInputCurrency() {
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
  )
}`,
      },
      {
        id: "scrub",
        title: {
          en: "Scrub Area & Custom Composition",
          pt: "Área de Arrasto (Scrub) & Composição",
        },
        description: {
          en: "Compose NumberInputRoot, NumberInputScrubArea, and NumberInputScrubAreaCursor so dragging the label horizontally adjusts the number.",
          pt: "Componha NumberInputRoot, NumberInputScrubArea e NumberInputScrubAreaCursor para ajustar o valor arrastando o rótulo horizontalmente.",
        },
        demoId: "number-input-scrub",
        code: `import {
  NumberInputDecrement,
  NumberInputField,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputRoot,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/components/ui/number-input"

export function NumberInputScrub() {
  return (
    <NumberInputRoot defaultValue={240} min={0} max={1000} className="w-48">
      <NumberInputScrubArea>
        <label
          htmlFor="scrub-amount"
          className="text-[13px] font-medium text-foreground cursor-ew-resize"
        >
          Batch weight (kg)
        </label>
        <NumberInputScrubAreaCursor />
      </NumberInputScrubArea>
      <NumberInputGroup>
        <NumberInputDecrement className="w-10 border-r" />
        <NumberInputField id="scrub-amount" className="text-center" />
        <NumberInputIncrement className="w-10 border-l" />
      </NumberInputGroup>
    </NumberInputRoot>
  )
}`,
      },
      {
        id: "sizes",
        title: {
          en: "Density Sizes & Percentage",
          pt: "Tamanhos de Densidade & Porcentagem",
        },
        description: {
          en: "Compare 44px default vs 36px sm density tiers, and use stepperLayout=\"none\" with percentage formatting.",
          pt: "Compare os tamanhos default (44px) e sm (36px), e use stepperLayout=\"none\" com formatação de porcentagem.",
        },
        demoId: "number-input-sizes",
        code: `import { NumberInput } from "@/components/ui/number-input"

export function NumberInputSizes() {
  return (
    <div className="flex w-48 flex-col gap-3">
      <NumberInput
        size="default"
        defaultValue={10}
        aria-label="Default 44px"
      />
      <NumberInput
        size="sm"
        defaultValue={10}
        aria-label="Small 36px"
      />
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
  )
}`,
      },
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "formsInputs",
    description: {
      en: "Accessible checkbox control built on Base UI Checkbox.",
      pt: "Controle de seleção acessível construído sobre Base UI Checkbox.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "checkbox-hero",
    heroCode: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function CheckboxDemo() {
  return (
    <Label className="cursor-pointer">
      <Checkbox defaultChecked />
      <span>Enable automated Telegram alerts</span>
    </Label>
  )
}`,
    usageImports: `import { Checkbox } from "@/components/ui/checkbox"`,
    usageJsx: `<Checkbox defaultChecked />`,
    baseUiDocsUrl:
      "https://base-ui.com/react/components/checkbox#api-reference",
    examples: [],
  },
  {
    slug: "switch",
    name: "Switch",
    category: "formsInputs",
    description: {
      en: "Accessible toggle switch control built on Base UI Switch with sm and default sizes.",
      pt: "Controle de alternância acessível construído sobre Base UI Switch com tamanhos sm e default.",
    },
    dependencies: ["@base-ui/react"],
    heroDemoId: "switch-hero",
    heroCode: `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function SwitchDemo() {
  return (
    <Label className="cursor-pointer">
      <Switch defaultChecked />
      <span>Enable automated dispatch</span>
    </Label>
  )
}`,
    usageImports: `import { Switch } from "@/components/ui/switch"`,
    usageJsx: `<Switch defaultChecked />`,
    baseUiDocsUrl: "https://base-ui.com/react/components/switch#api-reference",
    examples: [
      {
        id: "sizes",
        title: { en: "Sizes", pt: "Tamanhos" },
        description: {
          en: "Available in sm and default track sizes, plus disabled state.",
          pt: "Disponível nos tamanhos sm e default, além do estado desabilitado.",
        },
        demoId: "switch-sizes",
        code: `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function SwitchSizes() {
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
  )
}`,
      },
      {
        id: "async",
        title: { en: "Async Loading & Rollback", pt: "Modo Assíncrono & Rollback" },
        description: {
          en: "Return a Promise from onCheckedChange (or pass loading) to show a compact spinner inside the thumb and commit the next state only when it resolves.",
          pt: "Retorne uma Promise em onCheckedChange (ou passe loading) para exibir um spinner no thumb e assumir o novo estado apenas após a resolução.",
        },
        demoId: "switch-async",
        code: `import { useState } from "react"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export function SwitchAsync() {
  const [synced, setSynced] = useState(true)
  const [error, setError] = useState<string | null>(null)

  return (
    <FieldGroup className="max-w-md">
      <Field orientation="horizontal">
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Live webhook sync</FieldLabel>
          <FieldDescription>
            Status: {synced ? "Active" : "Paused"}
          </FieldDescription>
        </div>
        <Switch
          checked={synced}
          onCheckedChange={async (next) => {
            await new Promise((r) => setTimeout(r, 850))
            setSynced(next)
          }}
        />
      </Field>

      <Field orientation="horizontal" status={error ? "error" : "default"}>
        <div className="flex flex-col gap-0.5">
          <FieldLabel>Strict schema lock</FieldLabel>
          <FieldDescription>Reverts automatically if the request rejects.</FieldDescription>
          {error ? <FieldMessage status="error">{error}</FieldMessage> : null}
        </div>
        <Switch
          size="sm"
          status={error ? "error" : "default"}
          defaultChecked={false}
          onCheckedChange={async () => {
            setError(null)
            await new Promise((r) => setTimeout(r, 850))
            setError("Unable to reach policy service. Reverted.")
            throw new Error("Simulated failure")
          }}
        />
      </Field>
    </FieldGroup>
  )
}`,
      },
      {
        id: "states",
        title: { en: "Validation States", pt: "Estados de Validação" },
        description: {
          en: "Combine Switch with Field and status=\"error\", \"warning\", \"success\", or disabled.",
          pt: "Combine Switch com Field e status=\"error\", \"warning\", \"success\" ou disabled.",
        },
        demoId: "switch-states",
        code: `import { Field, FieldDescription, FieldGroup, FieldLabel, FieldMessage } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

export function SwitchStates() {
  return (
    <FieldGroup className="max-w-md">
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
  )
}`,
      },
    ],
  },
  {
    slug: "select",
    name: "Select",
    category: "formsInputs",
    description: {
      en: "Accessible dropdown select built on Base UI Select with a standardized 44px default height matching UarUI inputs, plus sm (36px) and xs (32px) sizes.",
      pt: "Seletor dropdown acessível construído sobre Base UI Select com altura padrão de 44px alinhada aos inputs do UarUI e tamanhos sm (36px) e xs (32px).",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "select-hero",
    heroCode: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SelectDemo() {
  return (
    <div className="w-full max-w-60">
      <Select
        defaultValue="25"
        items={{ "10": "10 rows", "25": "25 rows", "50": "50 rows" }}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10">10 rows</SelectItem>
          <SelectItem value="25">25 rows</SelectItem>
          <SelectItem value="50">50 rows</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
    usageImports: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"`,
    usageJsx: `<Select defaultValue="25" items={{ "10": "10", "25": "25" }}>
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="10">10</SelectItem>
    <SelectItem value="25">25</SelectItem>
  </SelectContent>
</Select>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/select#api-reference",
    examples: [
      {
        id: "sizes",
        title: { en: "Sizes", pt: "Tamanhos" },
        description: {
          en: "Use size=\"default\" (44px) for primary forms, size=\"sm\" (36px) for dense toolbars, and size=\"xs\" (32px) for compact filter popovers or pagination.",
          pt: "Use size=\"default\" (44px) em formulários principais, size=\"sm\" (36px) em barras de ferramentas e size=\"xs\" (32px) em filtros compactos ou paginação.",
        },
        demoId: "select-sizes",
        code: `import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const COUNTRIES = {
  br: "Brazil",
  us: "United States",
  de: "Germany",
}

export function SelectSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="size-default">Default (44px)</Label>
        <Select defaultValue="br" items={COUNTRIES}>
          <SelectTrigger id="size-default" size="default">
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
        <Label htmlFor="size-sm">Small — sm (36px)</Label>
        <Select defaultValue="us" items={COUNTRIES}>
          <SelectTrigger id="size-sm" size="sm">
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
        <Label htmlFor="size-xs">Compact — xs (32px)</Label>
        <Select defaultValue="de" items={COUNTRIES}>
          <SelectTrigger id="size-xs" size="xs">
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
  )
}`,
      },
      {
        id: "states",
        title: { en: "Validation States", pt: "Estados de Validação" },
        description: {
          en: "Pair SelectTrigger status=\"error\", \"warning\", \"success\" or Field required/disabled with FieldMessage.",
          pt: "Combine SelectTrigger com status=\"error\", \"warning\", \"success\" ou Field required/disabled junto a FieldMessage.",
        },
        demoId: "select-states",
        code: `import { Field, FieldLabel, FieldMessage } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const REGIONS = { "br-sp": "São Paulo (BR-SP)", "br-am": "Manaus (BR-AM)" }

export function SelectStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field required>
        <FieldLabel>Default</FieldLabel>
        <Select required items={REGIONS}>
          <SelectTrigger><SelectValue placeholder="Select region..." /></SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field required status="error">
        <FieldLabel>Error</FieldLabel>
        <Select items={REGIONS}>
          <SelectTrigger status="error"><SelectValue placeholder="Select region..." /></SelectTrigger>
          <SelectContent>
            <SelectItem value="br-sp">São Paulo (BR-SP)</SelectItem>
            <SelectItem value="br-am">Manaus (BR-AM)</SelectItem>
          </SelectContent>
        </Select>
        <FieldMessage>Select a fulfillment region.</FieldMessage>
      </Field>
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "formsInputs",
    description: {
      en: "Searchable single and multi-select combobox built on Base UI Combobox with chips, creatable tags, and default/sm/xs sizes.",
      pt: "Combobox pesquisável de seleção única e múltipla construído sobre Base UI Combobox com chips, tags criáveis e tamanhos default/sm/xs.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "combobox-hero",
    heroCode: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const FRAMEWORKS = [
  "Next.js",
  "Remix",
  "Astro",
  "SvelteKit",
  "Nuxt",
  "TanStack Start",
]

export function ComboboxDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox items={FRAMEWORKS}>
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
  )
}`,
    usageImports: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"`,
    usageJsx: `<Combobox items={["Next.js", "Remix", "Astro"]}>
  <ComboboxInput placeholder="Select a framework..." />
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
</Combobox>`,
    baseUiDocsUrl:
      "https://base-ui.com/react/components/combobox#api-reference",
    examples: [
      {
        id: "multiple-chips",
        title: { en: "Multiple & Chips", pt: "Múltiplo & Chips" },
        description: {
          en: "Use multiple with ComboboxChips, ComboboxChip, and ComboboxChipsInput for multi-value selection.",
          pt: "Use multiple com ComboboxChips, ComboboxChip e ComboboxChipsInput para seleção múltipla.",
        },
        demoId: "combobox-multiple",
        code: `import { Fragment } from "react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox"

const STACK = ["React", "TypeScript", "Tailwind CSS", "Base UI", "Next.js"]

export function ComboboxMultiple() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={STACK} multiple defaultValue={["React", "TypeScript"]}>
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
  )
}`,
      },
      {
        id: "creatable-tags",
        title: { en: "Creatable Tags", pt: "Tags Criáveis" },
        description: {
          en: "Allow users to create new tags inline when the typed query does not match an existing option.",
          pt: "Permita que usuários criem novas tags inline quando o texto digitado não corresponder a uma opção existente.",
        },
        demoId: "combobox-creatable",
        code: `import { Fragment, useState } from "react"
import { Plus } from "lucide-react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxFilter,
} from "@/components/ui/combobox"

const INITIAL_TAGS = ["ops", "dispatch", "urgent", "billing"]
const CREATE_PREFIX = "__create__:"

export function ComboboxCreatable() {
  const [tags, setTags] = useState(INITIAL_TAGS)
  const [selected, setSelected] = useState<string[]>(["ops"])
  const [query, setQuery] = useState("")
  const { contains } = useComboboxFilter({ multiple: true, value: selected })

  const trimmed = query.trim()
  const filtered = trimmed
    ? tags.filter((tag) => contains(tag, trimmed))
    : tags
  const canCreate =
    trimmed.length > 0 &&
    !tags.some((tag) => tag.toLowerCase() === trimmed.toLowerCase())
  const createValue = \`\${CREATE_PREFIX}\${trimmed}\`
  const items = canCreate ? [...filtered, createValue] : filtered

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
          const hasCreate = next.includes(createValue)
          const cleaned = next.filter((v) => !v.startsWith(CREATE_PREFIX))
          if (hasCreate && trimmed) {
            setTags((prev) =>
              prev.some((t) => t.toLowerCase() === trimmed.toLowerCase())
                ? prev
                : [...prev, trimmed],
            )
            setSelected(
              cleaned.includes(trimmed) ? cleaned : [...cleaned, trimmed],
            )
            setQuery("")
          } else {
            setSelected(cleaned)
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
              const isCreate = item.startsWith(CREATE_PREFIX)
              const label = isCreate ? item.slice(CREATE_PREFIX.length) : item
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
              )
            }}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}`,
      },
      {
        id: "sizes",
        title: { en: "Sizes", pt: "Tamanhos" },
        description: {
          en: "Compare default (44px), sm (36px), and xs (32px) density sizes alongside disabled state.",
          pt: "Compare os tamanhos default (44px), sm (36px) e xs (32px) junto ao estado desabilitado.",
        },
        demoId: "combobox-sizes",
        code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Label } from "@/components/ui/label"

const REGIONS = ["us-east-1", "sa-east-1", "eu-west-1"]

export function ComboboxSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label>Default (44px)</Label>
        <Combobox items={REGIONS} defaultValue="us-east-1">
          <ComboboxInput size="default" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Small — sm (36px)</Label>
        <Combobox items={REGIONS} defaultValue="sa-east-1">
          <ComboboxInput size="sm" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Compact — xs (32px)</Label>
        <Combobox items={REGIONS} defaultValue="eu-west-1">
          <ComboboxInput size="xs" placeholder="Region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  )
}`,
      },
      {
        id: "states",
        title: { en: "Validation States", pt: "Estados de Validação" },
        description: {
          en: "Use status=\"error\", \"warning\", \"success\" or required on ComboboxInput and ComboboxChips with Field and FieldMessage.",
          pt: "Use status=\"error\", \"warning\", \"success\" ou required em ComboboxInput e ComboboxChips junto a Field e FieldMessage.",
        },
        demoId: "combobox-states",
        code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Field, FieldLabel, FieldMessage } from "@/components/ui/field"

const REGIONS = ["us-east-1", "sa-east-1", "eu-west-1"]

export function ComboboxStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field required status="error">
        <FieldLabel>Error</FieldLabel>
        <Combobox items={REGIONS}>
          <ComboboxInput status="error" placeholder="Required region..." />
          <ComboboxContent>
            <ComboboxEmpty>No region found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldMessage>Select a valid dispatch region.</FieldMessage>
      </Field>
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "file-upload",
    name: "File Upload",
    category: "formsInputs",
    description: {
      en: "Composable file upload primitive with 44px Input and dashed Dropzone variants, single and multiple modes, file validation, and lifted context powered by Base UI.",
      pt: "Componente composável de upload de arquivos com variantes Input de 44px e Dropzone tracejada, modos único e múltiplo, validação de arquivos e contexto compartilhado sobre Base UI.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "file-upload-hero",
    heroCode: `import {
  FileUploadInput,
  FileUploadRoot,
} from "@/components/ui/file-upload"
import { Label } from "@/components/ui/label"

export function FileUploadDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="invoice-file">Invoice PDF</Label>
      <FileUploadRoot id="invoice-file" accept=".pdf">
        <FileUploadInput placeholder="Choose a PDF file..." />
      </FileUploadRoot>
    </div>
  )
}`,
    usageImports: `import {
  FileUploadClear,
  FileUploadDropzone,
  FileUploadError,
  FileUploadInput,
  FileUploadItemProgress,
  FileUploadItemStatus,
  FileUploadList,
  FileUploadRoot,
} from "@/components/ui/file-upload"`,
    usageJsx: `<FileUploadRoot mode="multiple" accept="image/*,.pdf" maxSize={5 * 1024 * 1024}>
  <FileUploadDropzone />
  <FileUploadError />
  <FileUploadList />
  <FileUploadClear />
</FileUploadRoot>`,
    examples: [
      {
        id: "input-multiple",
        title: {
          en: "Input — Multiple mode",
          pt: "Input — Modo múltiplo",
        },
        description: {
          en: "Switch mode=\"multiple\" to select several files, display them below with name, size, and individual remove buttons, plus a Clear all action.",
          pt: "Use mode=\"multiple\" para selecionar vários arquivos, listando nome, tamanho, remoção individual e ação de limpar tudo.",
        },
        demoId: "file-upload-input-multiple",
        code: `import {
  FileUploadClear,
  FileUploadError,
  FileUploadInput,
  FileUploadList,
  FileUploadRoot,
} from "@/components/ui/file-upload"
import { Label } from "@/components/ui/label"

export function FileUploadInputMultiple() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="attachments">Attachments</Label>
      <FileUploadRoot
        id="attachments"
        mode="multiple"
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
  )
}`,
      },
      {
        id: "dropzone-single",
        title: {
          en: "Dropzone — Single mode",
          pt: "Dropzone — Modo único",
        },
        description: {
          en: "Dashed drag-and-drop surface with accept and maxSize validation. Selecting a file previews it in-place with quick replace or clear controls.",
          pt: "Área tracejada de arrastar e soltar com validação de accept e maxSize. Ao selecionar um arquivo, a prévia aparece no próprio local com troca rápida ou remoção.",
        },
        demoId: "file-upload-dropzone-single",
        code: `import {
  FileUploadDropzone,
  FileUploadError,
  FileUploadRoot,
} from "@/components/ui/file-upload"

export function FileUploadDropzoneSingle() {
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
  )
}`,
      },
      {
        id: "dropzone-multiple",
        title: {
          en: "Dropzone — Multiple mode",
          pt: "Dropzone — Modo múltiplo",
        },
        description: {
          en: "Accept multiple files with maxFiles and maxSize constraints, rendering an interactive file list and clear action below the dropzone.",
          pt: "Aceite múltiplos arquivos com limites de maxFiles e maxSize, exibindo a lista interativa e o botão de limpar abaixo da dropzone.",
        },
        demoId: "file-upload-dropzone-multiple",
        code: `import {
  FileUploadClear,
  FileUploadDropzone,
  FileUploadError,
  FileUploadList,
  FileUploadRoot,
} from "@/components/ui/file-upload"

export function FileUploadDropzoneMultiple() {
  return (
    <FileUploadRoot
      className="max-w-md"
      mode="multiple"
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
  )
}`,
      },
      {
        id: "custom-composition",
        title: {
          en: "Custom Composition & Lifted State",
          pt: "Composição Customizada & Estado Elevado",
        },
        description: {
          en: "Wrap a Card with FileUploadRoot to lift upload context across siblings — combining custom Dropzone children, FileUploadTrigger, and useFileUpload() in CardFooter.",
          pt: "Envolva um Card com FileUploadRoot para compartilhar o contexto entre irmãos — combinando filhos customizados na Dropzone, FileUploadTrigger e useFileUpload() no CardFooter.",
        },
        demoId: "file-upload-custom-composition",
        code: `import { UploadCloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  FileUploadClear,
  FileUploadDropzone,
  FileUploadError,
  FileUploadList,
  FileUploadRoot,
  FileUploadTrigger,
  formatFileSize,
  useFileUpload,
} from "@/components/ui/file-upload"

function UploadSummaryFooter() {
  const { state } = useFileUpload()
  const totalBytes = state.files.reduce(
    (sum, item) => sum + item.file.size,
    0,
  )

  return (
    <CardFooter className="justify-between gap-3">
      <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
        {state.files.length} {state.files.length === 1 ? "file" : "files"} ·{" "}
        {formatFileSize(totalBytes)}
      </span>
      <div className="flex items-center gap-2">
        <FileUploadClear />
        <Button size="sm" disabled={state.files.length === 0}>
          Upload batch
        </Button>
      </div>
    </CardFooter>
  )
}

export function FileUploadCustomComposition() {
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
  )
}`,
      },
      {
        id: "progress-determinate",
        title: {
          en: "Determinate Upload Progress",
          pt: "Progresso Determinado",
        },
        description: {
          en: "Pass an onUpload handler and report per-file percentages via onProgress(file, pct) to render a real 0–100% circular ring, 2px hairline bar, tabular-nums percentage, and an animated completion checkmark.",
          pt: "Passe um handler onUpload e reporte porcentagens por arquivo via onProgress(file, pct) para exibir anel circular de 0–100%, barra hairline de 2px, porcentagem tabular-nums e checkmark animado ao concluir.",
        },
        demoId: "file-upload-progress-determinate",
        code: `import {
  FileUploadClear,
  FileUploadDropzone,
  FileUploadError,
  FileUploadList,
  FileUploadRoot,
  type FileUploadOnUploadHelpers,
} from "@/components/ui/file-upload"

async function handleUpload(
  files: File[],
  { onProgress, onSuccess }: FileUploadOnUploadHelpers,
) {
  await Promise.all(
    files.map(
      (file) =>
        new Promise<void>((resolve) => {
          let pct = 0
          const timer = setInterval(() => {
            pct = Math.min(100, pct + 12)
            onProgress(file, pct)
            if (pct >= 100) {
              clearInterval(timer)
              onSuccess(file)
              resolve()
            }
          }, 90)
        }),
    ),
  )
}

export function FileUploadDeterminateProgress() {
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
      <div className="mt-2 flex justify-end">
        <FileUploadClear />
      </div>
    </FileUploadRoot>
  )
}`,
      },
      {
        id: "progress-indeterminate",
        title: {
          en: "Indeterminate Async Progress",
          pt: "Progresso Assíncrono Indeterminado",
        },
        description: {
          en: "Return an async promise from onUpload without calling onProgress to display an indeterminate arc spinner and sweeping hairline bar that smoothly resolve into a completion checkmark.",
          pt: "Retorne uma promise assíncrona em onUpload sem chamar onProgress para exibir o spinner em arco indeterminado e a barra deslizante até a conclusão animada.",
        },
        demoId: "file-upload-progress-indeterminate",
        code: `import {
  FileUploadError,
  FileUploadInput,
  FileUploadRoot,
} from "@/components/ui/file-upload"
import { Label } from "@/components/ui/label"

export function FileUploadIndeterminateProgress() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="report-upload">Quarterly report</Label>
      <FileUploadRoot
        id="report-upload"
        accept=".pdf"
        onUpload={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1800))
        }}
      >
        <FileUploadInput placeholder="Choose a report to upload..." />
        <FileUploadError />
      </FileUploadRoot>
    </div>
  )
}`,
      },
    ],
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    category: "dateTime",
    description: {
      en: "Hybrid keyboard-segment and calendar date picker with month/year views, active, highlighted, and disabled date constraints, and responsive Popover (desktop) / Bottom Sheet (mobile).",
      pt: "Seletor de data híbrido com digitação por segmento e calendário, visualizações de mês/ano, restrições de datas ativas, destacadas e desabilitadas, e Popover (desktop) / Bottom Sheet (mobile).",
    },
    dependencies: ["lucide-react"],
    heroDemoId: "date-picker-hero",
    heroCode: `import { useState } from "react"
import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerDemo() {
  const [date, setDate] = useState("2026-12-08")

  return (
    <div className="w-56">
      <DatePicker value={date} onChange={setDate} clearable />
    </div>
  )
}`,
    usageImports: `import { DatePicker } from "@/components/ui/date-picker"`,
    usageJsx: `<DatePicker value={date} onChange={setDate} />`,
    examples: [
      {
        id: "active-dates",
        title: {
          en: "Active & Highlighted Dates",
          pt: "Datas Ativas & Destacadas",
        },
        description: {
          en: "Restrict selectable days to an allowlist with activeDates and add subtle indicator dots with highlightedDates.",
          pt: "Restrinja os dias selecionáveis a uma lista permitida com activeDates e adicione marcadores sutis com highlightedDates.",
        },
        demoId: "date-picker-active-dates",
        code: `import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerActiveDates() {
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
  )
}`,
      },
      {
        id: "constraints",
        title: {
          en: "Min/Max Bounds & Disabled Weekends",
          pt: "Limites Min/Max & Fins de Semana Desabilitados",
        },
        description: {
          en: "Combine minDate, maxDate, disabledDates={isWeekend}, and format=\"yyyy-mm-dd\" for operational scheduling.",
          pt: "Combine minDate, maxDate, disabledDates={isWeekend} e format=\"yyyy-mm-dd\" para agendamentos operacionais.",
        },
        demoId: "date-picker-constraints",
        code: `import { DatePicker, isWeekend } from "@/components/ui/date-picker"

export function DatePickerConstraints() {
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
  )
}`,
      },
      {
        id: "year-birth",
        title: {
          en: "Month & Year Navigation",
          pt: "Navegação de Mês & Ano",
        },
        description: {
          en: "Configure wide year bounds with fromYear and toYear for birth dates or historical records using localized month and weekday names.",
          pt: "Configure amplos intervalos de anos com fromYear e toYear para datas de nascimento ou registros históricos com localização nativa.",
        },
        demoId: "date-picker-year-birth",
        code: `import { DatePicker } from "@/components/ui/date-picker"

export function DatePickerBirthDate() {
  return (
    <div className="w-56">
      <DatePicker
        fromYear={1940}
        toYear={2026}
        defaultValue="1994-05-18"
        locale="pt-BR"
      />
    </div>
  )
}`,
      },
      {
        id: "locale",
        title: {
          en: "Locale & Intl Formatting",
          pt: "Locale e Formatação via Intl",
        },
        description: {
          en: "Passing locale automatically derives segment order, separators, month and weekday names, and first day of week via native Intl.DateTimeFormat and Intl.Locale (pt-BR, en-US, de-DE, ko-KR, ja-JP).",
          pt: "Ao passar locale, a ordem dos segmentos, separadores, nomes de meses/dias e primeiro dia da semana são derivados automaticamente via Intl.DateTimeFormat e Intl.Locale nativos (pt-BR, en-US, de-DE, ko-KR, ja-JP).",
        },
        demoId: "date-picker-locale",
        code: `import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"

const LOCALES = ["pt-BR", "en-US", "de-DE", "ko-KR", "ja-JP"] as const

export function DatePickerLocale() {
  const [locale, setLocale] = useState<(typeof LOCALES)[number]>("pt-BR")
  const [date, setDate] = useState("2026-12-08")

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap gap-1.5">
        {LOCALES.map((code) => (
          <Button
            key={code}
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
  )
}`,
      },
    ],
  },
  {
    slug: "date-range-picker",
    name: "Date Range Picker",
    category: "dateTime",
    description: {
      en: "Two-month range date picker built on DateCalendar with hover range preview, quick presets, active and min/max span constraints, and responsive Popover / Bottom Sheet.",
      pt: "Seletor de intervalo de datas de dois meses baseado em DateCalendar com prévia ao passar o mouse, presets rápidos, limites de duração min/max e Popover / Bottom Sheet responsivo.",
    },
    dependencies: ["lucide-react"],
    heroDemoId: "date-range-picker-hero",
    heroCode: `import { DateRangePicker } from "@/components/ui/date-range-picker"

export function DateRangePickerDemo() {
  return (
    <div className="w-72">
      <DateRangePicker
        defaultValue={{ from: "2026-12-08", to: "2026-12-18" }}
      />
    </div>
  )
}`,
    usageImports: `import {
  DateRangePicker,
  type DateRangeValue,
} from "@/components/ui/date-range-picker"`,
    usageJsx: `<DateRangePicker value={range} onChange={setRange} />`,
    examples: [
      {
        id: "presets",
        title: {
          en: "With Quick Presets",
          pt: "Com Presets Rápidos",
        },
        description: {
          en: "Pass presets to display quick-select period shortcuts alongside the two-month calendar.",
          pt: "Passe presets para exibir atalhos de períodos ao lado do calendário de dois meses.",
        },
        demoId: "date-range-picker-presets",
        code: `import { addDaysIso } from "@/components/ui/date-picker"
import {
  DateRangePicker,
  type DateRangePreset,
} from "@/components/ui/date-range-picker"

const PRESETS: DateRangePreset[] = [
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
]

export function DateRangePickerPresets() {
  return (
    <div className="w-72">
      <DateRangePicker
        presets={PRESETS}
        defaultValue={{ from: "2026-12-02", to: "2026-12-08" }}
      />
    </div>
  )
}`,
      },
      {
        id: "constraints",
        title: {
          en: "Span & Weekend Constraints",
          pt: "Limites de Duração & Fins de Semana",
        },
        description: {
          en: "Enforce minDays, maxDays, minDate, maxDate, and disabledDates={isWeekend} to validate booking or reporting windows.",
          pt: "Aplique minDays, maxDays, minDate, maxDate e disabledDates={isWeekend} para validar janelas de reserva ou relatórios.",
        },
        demoId: "date-range-picker-constraints",
        code: `import { isWeekend } from "@/components/ui/date-picker"
import { DateRangePicker } from "@/components/ui/date-range-picker"

export function DateRangePickerConstraints() {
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
  )
}`,
      },
      {
        id: "locale",
        title: {
          en: "Locale & Intl Range Formatting",
          pt: "Locale e Intervalos via Intl",
        },
        description: {
          en: "Combine locale and formatOptions to drive Intl.DateTimeFormat.prototype.formatRange, weekday start via Intl.Locale, and localized calendar month names automatically (pt-BR, en-US, de-DE, ko-KR, ja-JP).",
          pt: "Combine locale e formatOptions para usar Intl.DateTimeFormat.prototype.formatRange, início da semana via Intl.Locale e nomes de meses localizados automaticamente (pt-BR, en-US, de-DE, ko-KR, ja-JP).",
        },
        demoId: "date-range-picker-locale",
        code: `import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DateRangePicker } from "@/components/ui/date-range-picker"

const LOCALES = ["pt-BR", "en-US", "de-DE", "ko-KR", "ja-JP"] as const

export function DateRangePickerLocale() {
  const [locale, setLocale] = useState<(typeof LOCALES)[number]>("pt-BR")

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap gap-1.5">
        {LOCALES.map((code) => (
          <Button
            key={code}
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
  )
}`,
      },
    ],
  },
  {
    slug: "time-picker",
    name: "Time Picker",
    category: "dateTime",
    description: {
      en: "Hybrid interactive time picker combining direct segment keyboard entry on desktop with scroll-snap columns inside a Popover (desktop) or Bottom Sheet (mobile), 24h/12h format, and optional seconds.",
      pt: "Seletor de horário híbrido que combina digitação direta por segmento no desktop com colunas roláveis (scroll-snap) em Popover (desktop) ou Bottom Sheet (mobile), formatos 24h/12h e segundos opcionais.",
    },
    dependencies: ["lucide-react"],
    heroDemoId: "time-picker-hero",
    heroCode: `import { useState } from "react"
import { TimePicker } from "@/components/ui/time-picker"

export function TimePickerDemo() {
  const [time, setTime] = useState("08:30")

  return (
    <div className="w-48">
      <TimePicker value={time} onChange={setTime} />
    </div>
  )
}`,
    usageImports: `import { TimePicker } from "@/components/ui/time-picker"`,
    usageJsx: `<TimePicker value={time} onChange={setTime} />`,
    examples: [
      {
        id: "12h",
        title: {
          en: "12-hour AM/PM format",
          pt: "Formato 12 horas (AM/PM)",
        },
        description: {
          en: "Displays an inline AM/PM toggle and 1–12 hour drum column while keeping emitted values in canonical 24-hour format.",
          pt: "Exibe alternância AM/PM e coluna de 1–12h mantendo o valor emitido sempre no padrão canônico 24h.",
        },
        demoId: "time-picker-12h",
        code: `<TimePicker
  value={time}
  onChange={setTime}
  format="12h"
  clearable
/>`,
      },
      {
        id: "seconds",
        title: {
          en: "Optional seconds",
          pt: "Segundos opcionais",
        },
        description: {
          en: "Expand seconds inside the picker with allowSeconds, or lock output to HH:MM:SS with includeSeconds.",
          pt: "Permite expandir a coluna e o segmento de segundos com allowSeconds, emitindo HH:MM:SS via includeSeconds.",
        },
        demoId: "time-picker-seconds",
        code: `<TimePicker
  value={time}
  onChange={setTime}
  allowSeconds
  includeSeconds
/>`,
      },
    ],
  },  {
    slug: "dialog",
    name: "Dialog",
    category: "overlaysMenus",
    description: {
      en: "Accessible modal dialog built on Base UI Dialog with UarUI card framing, blurred backdrop, size presets, and subtle scale/opacity transitions.",
      pt: "Modal de diálogo acessível construído sobre Base UI Dialog com moldura de card UarUI, backdrop desfocado, tamanhos predefinidos e transições sutis de escala e opacidade.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "dialog-hero",
    heroCode: `import { Button } from "@/components/ui/button"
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
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function DialogDemo() {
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
            <Label htmlFor="workspace-name">Workspace name</Label>
            <Input id="workspace-name" defaultValue="Uarusoft Ops" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="workspace-owner">Operations lead</Label>
            <Input id="workspace-owner" defaultValue="Ana Lima" />
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" size="sm" />}>
            Cancel
          </DialogClose>
          <Button size="sm">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    usageImports: `import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"`,
    usageJsx: `<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm action</DialogTitle>
      <DialogDescription>Review details before continuing.</DialogDescription>
    </DialogHeader>
    <DialogBody>Modal content</DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" size="sm" />}>
        Cancel
      </DialogClose>
      <Button size="sm">Continue</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/dialog#api-reference",
    examples: [
      {
        id: "sizes",
        title: {
          en: "Size Presets",
          pt: "Tamanhos Predefinidos",
        },
        description: {
          en: "Choose sm, default, lg, or xl on DialogContent to match compact confirmations or multi-column forms.",
          pt: "Escolha sm, default, lg ou xl em DialogContent para confirmações compactas ou formulários amplos.",
        },
        demoId: "dialog-sizes",
        code: `import { Button } from "@/components/ui/button"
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
} from "@/components/ui/dialog"

export function DialogSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="outline" size="sm" />}>
            Size: {size}
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Dialog ({size})</DialogTitle>
              <DialogDescription>
                Uses max-width preset "{size}" with concentric card geometry.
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
  )
}`,
      },
      {
        id: "destructive",
        title: {
          en: "Destructive Confirmation",
          pt: "Confirmação Destrutiva",
        },
        description: {
          en: "Pair size=\"sm\" with a destructive Button inside DialogFooter for high-impact confirmations.",
          pt: "Combine size=\"sm\" com um Button destrutivo no DialogFooter para confirmações de alto impacto.",
        },
        demoId: "dialog-destructive",
        code: `import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function DialogDestructive() {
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
  )
}`,
      },
    ],
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "overlaysMenus",
    description: {
      en: "Accessible slide-over drawer built on Base UI Dialog for mobile navigation and contextual side panels.",
      pt: "Drawer lateral acessível baseado em Base UI Dialog para navegação mobile e painéis contextuais.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "sheet-hero",
    heroCode: `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetDemo() {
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
            <Label htmlFor="name">Workspace name</Label>
            <Input id="name" defaultValue="Uarusoft Ops" />
          </div>
          <Button size="sm" className="w-fit">Save changes</Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}`,
    usageImports: `import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"`,
    usageJsx: `<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>
        Make changes to your workspace settings.
      </SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/dialog#api-reference",
    examples: [
      {
        id: "side",
        title: { en: "Side", pt: "Posição (Side)" },
        description: {
          en: "Use the side prop on SheetContent to open from left, right, top, or bottom.",
          pt: "Use a prop side em SheetContent para abrir pela esquerda, direita, topo ou base.",
        },
        demoId: "sheet-sides",
        code: `import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SheetSide() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Open left
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>
            Slides in smoothly from the left edge.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`,
      },
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    category: "overlaysMenus",
    description: {
      en: "Floating contextual panel built on Base UI Popover.",
      pt: "Painel flutuante contextual construído sobre Base UI Popover.",
    },
    dependencies: ["@base-ui/react"],
    heroDemoId: "popover-hero",
    heroCode: `import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export function PopoverDemo() {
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
  )
}`,
    usageImports: `import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"`,
    usageJsx: `<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Place content for the popover here.</PopoverContent>
</Popover>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/popover#api-reference",
    examples: [],
  },
  {
    slug: "pop-confirm",
    name: "PopConfirm",
    category: "overlaysMenus",
    description: {
      en: "Lightweight inline confirmation popover for destructive actions without opening a full modal.",
      pt: "Confirmação inline leve em popover para ações destrutivas sem precisar abrir um modal inteiro.",
    },
    dependencies: ["@base-ui/react"],
    heroDemoId: "pop-confirm-hero",
    heroCode: `import { Button } from "@/components/ui/button"
import { PopConfirm } from "@/components/ui/pop-confirm"

export function PopConfirmDemo() {
  return (
    <PopConfirm
      trigger={<Button variant="destructive" size="sm">Delete order</Button>}
      title="Delete PO-2026-0412?"
      description="This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      onConfirm={() => {}}
    />
  )
}`,
    usageImports: `import { PopConfirm } from "@/components/ui/pop-confirm"`,
    usageJsx: `<PopConfirm
  trigger={<Button variant="destructive">Delete</Button>}
  title="Are you sure?"
  onConfirm={handleDelete}
/>`,
    examples: [],
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    category: "overlaysMenus",
    description: {
      en: "Accessible action and context menu built on Base UI Menu with checkbox, radio, and submenu items.",
      pt: "Menu de ações acessível sobre Base UI Menu com suporte a itens checkbox, radio e submenus.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "dropdown-menu-hero",
    heroCode: `import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DropdownMenuDemo() {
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
  )
}`,
    usageImports: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"`,
    usageJsx: `<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/menu#api-reference",
    examples: [],
  },
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    category: "overlaysMenus",
    description: {
      en: "Accessible navigation menu built on Base UI with left-to-right 2px hover underline, rotating chevron, and smooth popup transitions.",
      pt: "Menu de navegação acessível sobre Base UI com sublinhado animado de 2px, chevron rotativo e transições suaves de popup.",
    },
    dependencies: ["@base-ui/react", "class-variance-authority", "lucide-react"],
    heroDemoId: "navigation-menu-hero",
    heroCode: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Engineering</NavigationMenuTrigger>
          <NavigationMenuContent className="w-[420px] p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <NavigationMenuLink href="#systems">
                Internal Systems
              </NavigationMenuLink>
              <NavigationMenuLink href="#ai">
                Applied AI
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#architecture">
            Architecture
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
    usageImports: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"`,
    usageJsx: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    baseUiDocsUrl:
      "https://base-ui.com/react/components/navigation-menu#api-reference",
    examples: [],
  },
  {
    slug: "sonner",
    name: "Sonner",
    category: "feedbackStatus",
    description: {
      en: "Stacked toast notifications built on Base UI Toast & Progress with 6 corner positions, swipe-to-dismiss, customizable default cards, and indeterminate or determinate loading progress.",
      pt: "Notificações toast empilháveis construídas sobre Base UI Toast & Progress com 6 posições de canto, swipe-to-dismiss, cards padrão customizáveis e progresso indeterminado ou determinado.",
    },
    dependencies: ["@base-ui/react", "lucide-react"],
    heroDemoId: "sonner-hero",
    heroCode: `import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/sonner"

export function SonnerDemo() {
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
  )
}`,
    usageImports: `import { Toaster, toast } from "@/components/ui/sonner"`,
    usageJsx: `// 1. Mount <Toaster /> once in app/layout.tsx
<body>
  {children}
  <Toaster />
</body>

// 2. Trigger from anywhere
toast("Order #PO-0412 saved")`,
    baseUiDocsUrl: "https://base-ui.com/react/components/toast#api-reference",
    examples: [
      {
        id: "types",
        title: {
          en: "Types & Stacked Notifications",
          pt: "Tipos & Notificações Empilhadas",
        },
        description: {
          en: "Trigger default, success, info, warning, error, and action toasts, or queue multiple notifications to inspect the expandable stack.",
          pt: "Dispare toasts padrão, sucesso, info, aviso, erro e com ação, ou empilhe várias notificações para testar a expansão ao passar o mouse.",
        },
        demoId: "sonner-types",
        code: `import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/sonner"

export function SonnerTypes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast("Event scheduled", { description: "Dec 8, 2026 at 09:00" })}
      >
        Default
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.success("Batch approved", { description: "42 rows committed." })}
      >
        Success
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.info("Sync running", { description: "2 queues active." })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.warning("Low stock", { description: "SKU-104 below threshold." })}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.error("Export failed", { description: "Upstream timeout." })}
      >
        Error
      </Button>
      <Button
        size="sm"
        onClick={() => {
          toast("Queued invoice #1041")
          toast.info("Validating tax rules")
          toast.success("Ledger synchronized")
        }}
      >
        Stack 3
      </Button>
    </div>
  )
}`,
      },
      {
        id: "positions",
        title: {
          en: "Positions (6 Corners)",
          pt: "Posições (6 Cantos)",
        },
        description: {
          en: "Place the Toaster viewport at top-left, top-center, top-right, bottom-left, bottom-center, or bottom-right with directional swipe-to-dismiss.",
          pt: "Posicione o Toaster em qualquer um dos 6 cantos/centros com gesto direcional de arrastar para dispensar.",
        },
        demoId: "sonner-positions",
        code: `import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Toaster,
  createSonner,
  type ToastPosition,
} from "@/components/ui/sonner"

const POSITIONS: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
]

export function SonnerPositions() {
  const [position, setPosition] = useState<ToastPosition>("top-right")
  const { toast, toastManager } = useMemo(() => createSonner(), [])

  return (
    <>
      <Toaster manager={toastManager} position={position} />
      <div className="grid grid-cols-3 gap-2">
        {POSITIONS.map((pos) => (
          <Button
            key={pos}
            size="xs"
            variant={position === pos ? "default" : "outline"}
            onClick={() => {
              setPosition(pos)
              toast(\`Position: \${pos}\`, {
                description: "Hover to expand or swipe to dismiss.",
              })
            }}
          >
            {pos}
          </Button>
        ))}
      </div>
    </>
  )
}`,
      },
      {
        id: "loading",
        title: {
          en: "Loading & Determinate Progress",
          pt: "Carregamento & Progresso Determinado",
        },
        description: {
          en: "Use toast.promise for indeterminate async states or toast.loading + toast.progress(id, pct) to drive a real 0–100% ring and 2px hairline bar that resolve into an animated checkmark.",
          pt: "Use toast.promise para estados assíncronos indeterminados ou toast.loading + toast.progress(id, pct) para conduzir o anel de 0–100% e a barra hairline até o checkmark animado.",
        },
        demoId: "sonner-loading",
        code: `import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/sonner"

export function SonnerLoading() {
  const runPromise = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
      loading: "Syncing orders…",
      success: "Orders synced",
      error: "Sync failed",
    })
  }

  const runDeterminate = () => {
    const id = toast.loading("Uploading archive.zip", {
      description: "Preparing transfer…",
      progress: 0,
    })
    let pct = 0
    const timer = setInterval(() => {
      pct = Math.min(100, pct + 10)
      if (pct >= 100) {
        clearInterval(timer)
        toast.update(id, {
          type: "success",
          title: "Upload complete",
          description: "archive.zip · 4.2 MB",
          progress: 100,
        })
      } else {
        toast.progress(id, pct, { description: \`Transferring \${pct}%…\` })
      }
    }, 110)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="sm" onClick={runPromise}>
        Indeterminate (Promise)
      </Button>
      <Button size="sm" onClick={runDeterminate}>
        Determinate (0–100%)
      </Button>
    </div>
  )
}`,
      },
      {
        id: "custom-default",
        title: {
          en: "Customizing Default & One-off Toasts",
          pt: "Customizando Cards Padrão & Avulsos",
        },
        description: {
          en: "Pass renderToast or toastOptions on <Toaster /> to customize the default notification layout globally, or call toast.custom(...) for one-off surfaces.",
          pt: "Passe renderToast ou toastOptions em <Toaster /> para personalizar o layout padrão globalmente, ou use toast.custom(...) para notificações exclusivas.",
        },
        demoId: "sonner-custom",
        code: `import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { X } from "lucide-react"
import { useMemo } from "react"
import { Button } from "@/components/ui/button"
import {
  Toaster,
  ToastStatusIcon,
  createSonner,
} from "@/components/ui/sonner"

export function SonnerCustom() {
  const { toast, toastManager } = useMemo(() => createSonner(), [])

  return (
    <>
      <Toaster
        manager={toastManager}
        position="bottom-left"
        renderToast={(t) => (
          <div className="flex items-start gap-3 rounded-md border border-border bg-card p-3.5 shadow-md">
            <ToastStatusIcon type={(t.type as "info") ?? "info"} />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                System notice
              </p>
              <ToastPrimitive.Title className="text-[13.5px] font-medium text-foreground">
                {t.title}
              </ToastPrimitive.Title>
              {t.description && (
                <ToastPrimitive.Description className="text-[12.5px] text-muted-foreground">
                  {t.description}
                </ToastPrimitive.Description>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Close"
              onClick={() => toast.dismiss(t.id)}
            >
              <X className="size-3.5" />
            </Button>
          </div>
        )}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast.info("Pipeline queued", {
              description: "3 jobs scheduled for worker-02.",
            })
          }
        >
          Custom default card
        </Button>
        <Button
          size="sm"
          onClick={() =>
            toast.custom((t) => (
              <div className="flex items-center justify-between gap-3 rounded-md bg-[#26251e] px-4 py-3 text-[#dfdedb] shadow-lg">
                <span className="text-[13px] font-medium">
                  Release v0.4.0 live on edge
                </span>
                <button
                  type="button"
                  onClick={() => toast.dismiss(t.id)}
                  className="text-[12px] text-[#9e9d99] hover:text-white cursor-pointer"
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
  )
}`,
      },
    ],
  },
  {
    slug: "progress",
    name: "Progress",
    category: "feedbackStatus",
    description: {
      en: "Operational progress indicators built on Base UI Progress featuring linear bars, segmented quota meters, circular rings, and workflow step pipelines.",
      pt: "Indicadores de progresso operacionais sobre Base UI Progress com barras lineares, medidores segmentados de cota, anéis circulares e pipelines de etapas.",
    },
    dependencies: ["@base-ui/react"],
    heroDemoId: "progress-hero",
    heroCode: `import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  const [value, setValue] = useState(64)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress
        value={value}
        tone={value >= 100 ? "success" : "default"}
        label="Syncing operational ledger"
        description={
          value >= 100 ? "All 420 records synchronized." : "Processing batch 3 of 5…"
        }
        showValue
      />
      <div className="flex gap-1.5">
        <Button variant="outline" size="xs" onClick={() => setValue((v) => Math.max(0, v - 15))}>
          -15%
        </Button>
        <Button variant="outline" size="xs" onClick={() => setValue((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
        <Button size="xs" onClick={() => setValue(100)}>
          Complete
        </Button>
      </div>
    </div>
  )
}`,
    usageImports: `import {
  Progress,
  ProgressRing,
  ProgressSegmented,
  ProgressSteps,
} from "@/components/ui/progress"`,
    usageJsx: `<Progress value={64} label="Uploading batch" showValue />`,
    baseUiDocsUrl: "https://base-ui.com/react/components/progress#api-reference",
    examples: [
      {
        id: "segmented",
        title: {
          en: "Segmented Quota Meter",
          pt: "Medidor Segmentado de Cota",
        },
        description: {
          en: "Display discrete chunks for batch imports or workspace storage quotas with semantic warning and success tones.",
          pt: "Exiba blocos discretos para importações em lote ou cotas de armazenamento com tons semânticos de alerta e sucesso.",
        },
        demoId: "progress-segmented",
        code: `import { ProgressSegmented } from "@/components/ui/progress"

export function ProgressSegmentedDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <ProgressSegmented
        value={60}
        segments={10}
        label="Batch import"
        valueLabel="6 / 10 chunks"
      />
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
  )
}`,
      },
      {
        id: "ring",
        title: {
          en: "Circular Rings",
          pt: "Anéis Circulares",
        },
        description: {
          en: "Compact SVG progress rings in sm, default, and lg sizes with tabular-nums percentage labels and an animated completion checkmark at 100%.",
          pt: "Anéis SVG compactos nos tamanhos sm, default e lg com porcentagens tabular-nums e checkmark animado ao atingir 100%.",
        },
        demoId: "progress-ring",
        code: `import { ProgressRing } from "@/components/ui/progress"

export function ProgressRingDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <ProgressRing size="sm" value={38} label="Queued" />
      <ProgressRing size="default" value={74} label="Transfer" />
      <ProgressRing size="lg" value={100} tone="success" label="Verified" />
    </div>
  )
}`,
      },
      {
        id: "steps",
        title: {
          en: "Workflow Steps Pipeline",
          pt: "Pipeline de Etapas",
        },
        description: {
          en: "Track multi-stage operational pipelines with a continuous progress rail, active spinning indicator, and completed emerald checkmarks.",
          pt: "Acompanhe fluxos multi-etapas com trilha contínua, indicador giratório ativo e checkmarks esmeralda nas etapas concluídas.",
        },
        demoId: "progress-steps",
        code: `import { ProgressSteps, type ProgressStepItem } from "@/components/ui/progress"

const STEPS: ProgressStepItem[] = [
  { label: "Upload CSV", description: "4.2 MB received" },
  { label: "Validate schema", description: "1,280 rows checked" },
  { label: "Sync ledger", description: "Writing entries" },
  { label: "Publish", description: "Notify team" },
]

export function ProgressStepsDemo() {
  return <ProgressSteps steps={STEPS} currentStep={2} indeterminate />
}`,
      },
      {
        id: "indeterminate",
        title: {
          en: "Indeterminate States",
          pt: "Estados Indeterminados",
        },
        description: {
          en: "Pass value={null} to Progress, ProgressSegmented, or ProgressRing when total duration or size is unknown.",
          pt: "Passe value={null} em Progress, ProgressSegmented ou ProgressRing quando a duração ou tamanho total for desconhecido.",
        },
        demoId: "progress-indeterminate",
        code: `import {
  Progress,
  ProgressRing,
  ProgressSegmented,
} from "@/components/ui/progress"

export function ProgressIndeterminate() {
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
      <div className="flex items-center gap-4">
        <ProgressRing size="sm" value={null} label="Connecting" />
        <ProgressRing size="default" value={null} label="Syncing" />
      </div>
    </div>
  )
}`,
      },
    ],
  },

];

export function getComponentMeta(slug: string): ComponentMeta | undefined {
  return COMPONENT_CATALOG.find((item) => item.slug === slug);
}
