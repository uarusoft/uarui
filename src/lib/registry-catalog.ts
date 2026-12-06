export type ComponentSlug =
  | "data-table"
  | "button"
  | "badge"
  | "card"
  | "checkbox"
  | "collapsible"
  | "dropdown-menu"
  | "input"
  | "input-group"
  | "label"
  | "navigation-menu"
  | "pop-confirm"
  | "popover"
  | "select"
  | "sheet"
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
  | "dropdown-menu-hero"
  | "input-hero"
  | "input-with-label"
  | "input-disabled"
  | "input-group-hero"
  | "label-hero"
  | "navigation-menu-hero"
  | "pop-confirm-hero"
  | "popover-hero"
  | "select-hero"
  | "sheet-hero"
  | "sheet-sides"
  | "textarea-hero"
  | "textarea-with-label"
  | "time-picker-hero"
  | "time-picker-12h"
  | "time-picker-seconds";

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
    slug: "navigation-menu",
    name: "Navigation Menu",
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
    slug: "sheet",
    name: "Sheet",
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
    slug: "collapsible",
    name: "Collapsible",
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
    slug: "input",
    name: "Input",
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
    ],
  },
  {
    slug: "textarea",
    name: "Textarea",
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
    ],
  },
  {
    slug: "label",
    name: "Label",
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
    slug: "checkbox",
    name: "Checkbox",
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
    slug: "select",
    name: "Select",
    description: {
      en: "Accessible dropdown select control built on Base UI Select.",
      pt: "Seletor dropdown acessível construído sobre Base UI Select.",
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
    <Select defaultValue="25">
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="10">10 rows</SelectItem>
        <SelectItem value="25">25 rows</SelectItem>
        <SelectItem value="50">50 rows</SelectItem>
      </SelectContent>
    </Select>
  )
}`,
    usageImports: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"`,
    usageJsx: `<Select defaultValue="25">
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="10">10</SelectItem>
    <SelectItem value="25">25</SelectItem>
  </SelectContent>
</Select>`,
    baseUiDocsUrl: "https://base-ui.com/react/components/select#api-reference",
    examples: [],
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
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
    slug: "popover",
    name: "Popover",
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
    slug: "input-group",
    name: "Input Group",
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
    slug: "pop-confirm",
    name: "PopConfirm",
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
    slug: "time-picker",
    name: "Time Picker",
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
  },
];

export function getComponentMeta(slug: string): ComponentMeta | undefined {
  return COMPONENT_CATALOG.find((item) => item.slug === slug);
}
