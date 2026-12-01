"use client";

import { CheckCircle2, Copy, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import { queryToParams, runQuery } from "@/lib/data-table/query";
import {
  DEFAULT_QUERY,
  type BulkAction,
  type DataTableColumnDefinition,
  type DataTableQuery,
  type RowAction,
} from "@/lib/data-table/types";
import type { Locale } from "@/i18n/dictionaries";

interface OrderRow {
  id: string;
  code: string;
  customer: string;
  plant: string;
  status: "approved" | "review" | "delayed" | "draft";
  qty: number;
  amount: number;
  dueDate: string;
  priority: boolean;
  owner: string;
  children?: OrderRow[];
}

const STATUS_OPTIONS = [
  { value: "approved", label: "Approved", color: "#15803d" },
  { value: "review", label: "In Review", color: "#2456d6" },
  { value: "delayed", label: "Delayed", color: "#b91c1c" },
  { value: "draft", label: "Draft", color: "#78716c" },
] as const;

const STATUS_STYLES: Record<OrderRow["status"], string> = {
  approved: "bg-emerald-500/12 text-emerald-800 border-emerald-600/20",
  review: "bg-primary/10 text-primary border-primary/25",
  delayed: "bg-destructive/12 text-destructive border-destructive/25",
  draft: "bg-surface text-muted-foreground border-border",
};

const INITIAL_ORDERS: OrderRow[] = [
  {
    id: "ord-1",
    code: "PO-2026-0412",
    customer: "Amazonas Indústria",
    plant: "Manaus · PIM",
    status: "approved",
    qty: 420,
    amount: 48600,
    dueDate: "2026-12-08",
    priority: true,
    owner: "Ana Lima",
  },
  {
    id: "ord-2",
    code: "PO-2026-0413",
    customer: "Norte Logística",
    plant: "Manaus · Distrito II",
    status: "review",
    qty: 185,
    amount: 21450,
    dueDate: "2026-12-10",
    priority: true,
    owner: "Carlos Souza",
  },
  {
    id: "ord-3",
    code: "PO-2026-0414",
    customer: "Solimões Componentes",
    plant: "Manaus · PIM",
    status: "delayed",
    qty: 95,
    amount: 14200,
    dueDate: "2026-12-03",
    priority: true,
    owner: "Marina Costa",
  },
  {
    id: "ord-4",
    code: "PO-2026-0415",
    customer: "Rio Negro Embalagens",
    plant: "Belém · CD",
    status: "approved",
    qty: 640,
    amount: 72100,
    dueDate: "2026-12-14",
    priority: false,
    owner: "Ana Lima",
  },
  {
    id: "ord-5",
    code: "PO-2026-0416",
    customer: "Tambaqui Precision",
    plant: "Manaus · PIM",
    status: "draft",
    qty: 60,
    amount: 8900,
    dueDate: "2026-12-18",
    priority: false,
    owner: "Rafael Mendes",
  },
  {
    id: "ord-6",
    code: "PO-2026-0417",
    customer: "Vitória Régia Tech",
    plant: "São Paulo · Hub",
    status: "approved",
    qty: 310,
    amount: 39800,
    dueDate: "2026-12-11",
    priority: true,
    owner: "Carlos Souza",
  },
  {
    id: "ord-7",
    code: "PO-2026-0418",
    customer: "Juruá Plásticos",
    plant: "Manaus · Distrito II",
    status: "review",
    qty: 240,
    amount: 26700,
    dueDate: "2026-12-15",
    priority: false,
    owner: "Marina Costa",
  },
  {
    id: "ord-8",
    code: "PO-2026-0419",
    customer: "Tapajós Metalúrgica",
    plant: "Belém · CD",
    status: "delayed",
    qty: 130,
    amount: 19300,
    dueDate: "2026-12-04",
    priority: true,
    owner: "Ana Lima",
  },
  {
    id: "ord-9",
    code: "PO-2026-0420",
    customer: "Açaí Cold Chain",
    plant: "São Paulo · Hub",
    status: "approved",
    qty: 510,
    amount: 64500,
    dueDate: "2026-12-19",
    priority: false,
    owner: "Rafael Mendes",
  },
  {
    id: "ord-10",
    code: "PO-2026-0421",
    customer: "Curumim Eletrônica",
    plant: "Manaus · PIM",
    status: "review",
    qty: 275,
    amount: 33100,
    dueDate: "2026-12-22",
    priority: true,
    owner: "Carlos Souza",
  },
  {
    id: "ord-11",
    code: "PO-2026-0422",
    customer: "Boto Automation",
    plant: "Manaus · PIM",
    status: "approved",
    qty: 190,
    amount: 28400,
    dueDate: "2026-12-23",
    priority: false,
    owner: "Marina Costa",
  },
  {
    id: "ord-12",
    code: "PO-2026-0423",
    customer: "Uaru Industrial",
    plant: "Manaus · Distrito II",
    status: "draft",
    qty: 85,
    amount: 11200,
    dueDate: "2026-12-27",
    priority: false,
    owner: "Ana Lima",
  },
];

const TREE_ORDERS: OrderRow[] = [
  {
    ...INITIAL_ORDERS[0],
    children: [
      {
        id: "ord-1-a",
        code: "PO-2026-0412-A",
        customer: "Batch #1 — Main PCB",
        plant: "Manaus · PIM",
        status: "approved",
        qty: 240,
        amount: 28100,
        dueDate: "2026-12-06",
        priority: true,
        owner: "Ana Lima",
      },
      {
        id: "ord-1-b",
        code: "PO-2026-0412-B",
        customer: "Batch #2 — Enclosure",
        plant: "Manaus · PIM",
        status: "review",
        qty: 180,
        amount: 20500,
        dueDate: "2026-12-08",
        priority: false,
        owner: "Ana Lima",
      },
    ],
  },
  {
    ...INITIAL_ORDERS[1],
    children: [
      {
        id: "ord-2-a",
        code: "PO-2026-0413-A",
        customer: "Pallet #1 — North Gate",
        plant: "Manaus · Distrito II",
        status: "delayed",
        qty: 185,
        amount: 21450,
        dueDate: "2026-12-10",
        priority: true,
        owner: "Carlos Souza",
      },
    ],
  },
  INITIAL_ORDERS[3],
];

function StatusPill({ status }: { status: OrderRow["status"] }) {
  const opt = STATUS_OPTIONS.find((s) => s.value === status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11.5px] font-medium ${STATUS_STYLES[status]}`}
    >
      <span
        className="size-1.5 rounded-full"
        style={{ backgroundColor: opt?.color }}
      />
      {opt?.label ?? status}
    </span>
  );
}

const CORE_COLUMNS: DataTableColumnDefinition<OrderRow>[] = [
  {
    id: "code",
    header: "Order",
    pin: "left",
    width: 148,
    sortable: true,
    filterable: true,
    cell: ({ value }) => (
      <span className="font-mono text-[12.5px] font-medium text-foreground">
        {String(value)}
      </span>
    ),
  },
  {
    id: "customer",
    header: "Customer",
    width: 210,
    grow: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "status",
    header: "Status",
    kind: "select",
    options: STATUS_OPTIONS,
    width: 136,
    sortable: true,
    filterable: true,
    cell: ({ row }) => <StatusPill status={row.status} />,
  },
  {
    id: "qty",
    header: "Qty",
    kind: "number",
    align: "right",
    width: 96,
    sortable: true,
    filterable: true,
    cell: ({ value }) => (
      <span className="font-mono tabular-nums">{Number(value).toLocaleString()}</span>
    ),
  },
  {
    id: "amount",
    header: "Amount",
    kind: "number",
    align: "right",
    width: 128,
    sortable: true,
    filterable: true,
    cell: ({ value }) => (
      <span className="font-mono tabular-nums">
        ${Number(value).toLocaleString()}
      </span>
    ),
  },
  {
    id: "dueDate",
    header: "Due Date",
    kind: "date",
    width: 124,
    sortable: true,
    filterable: true,
  },
  {
    id: "priority",
    header: "Priority",
    kind: "boolean",
    align: "center",
    width: 96,
    sortable: true,
    filterable: true,
    cell: ({ value }) => (
      <span className="font-mono text-[11.5px] text-muted-foreground">
        {value ? "HIGH" : "—"}
      </span>
    ),
  },
  {
    id: "owner",
    header: "Owner",
    width: 140,
    sortable: true,
    filterable: true,
  },
];

const GROUPED_COLUMNS: DataTableColumnDefinition<OrderRow>[] = [
  {
    id: "plant",
    header: "Plant",
    width: 165,
    sortable: true,
    mergeRows: true,
  },
  {
    id: "order-info",
    header: "Order Details",
    children: [
      {
        id: "code",
        header: "Code",
        width: 140,
        sortable: true,
        cell: ({ value }) => (
          <span className="font-mono text-[12px]">{String(value)}</span>
        ),
      },
      {
        id: "customer",
        header: "Customer",
        width: 190,
        grow: true,
        sortable: true,
      },
    ],
  },
  {
    id: "metrics",
    header: "Metrics",
    children: [
      {
        id: "qty",
        header: "Qty",
        kind: "number",
        align: "right",
        width: 90,
        sortable: true,
      },
      {
        id: "amount",
        header: "Amount",
        kind: "number",
        align: "right",
        width: 115,
        sortable: true,
        cell: ({ value }) => (
          <span className="font-mono tabular-nums">
            ${Number(value).toLocaleString()}
          </span>
        ),
      },
    ],
  },
];

export function DataTableHeroDemo({
  locale = "en",
  compact = false,
}: {
  locale?: Locale;
  compact?: boolean;
}) {
  const [rows, setRows] = useState<OrderRow[]>(INITIAL_ORDERS);
  const dtLocale = locale === "pt" ? "pt-BR" : "en";

  const bulkActions: BulkAction<OrderRow>[] = [
    {
      id: "approve",
      label: locale === "pt" ? "Aprovar" : "Approve",
      icon: <CheckCircle2 className="size-3.5" />,
      onSelect: ({ ids }) => {
        setRows((prev) =>
          prev.map((row) =>
            ids.includes(row.id) ? { ...row, status: "approved" } : row,
          ),
        );
      },
    },
    {
      id: "delete",
      label: locale === "pt" ? "Remover" : "Delete",
      icon: <Trash2 className="size-3.5" />,
      tone: "destructive",
      confirm: ({ count }) => ({
        title:
          locale === "pt"
            ? `Remover ${count} pedidos?`
            : `Delete ${count} orders?`,
        description:
          locale === "pt"
            ? "Esta ação remove os registros da visualização atual."
            : "This removes the selected rows from the current demo state.",
        confirmLabel: locale === "pt" ? "Remover" : "Delete",
        cancelLabel: locale === "pt" ? "Cancelar" : "Cancel",
      }),
      onSelect: ({ ids }) => {
        setRows((prev) => prev.filter((row) => !ids.includes(row.id)));
      },
    },
  ];

  const rowActions: RowAction<OrderRow>[] = [
    {
      id: "duplicate",
      label: locale === "pt" ? "Duplicar" : "Duplicate",
      icon: <Copy className="size-3.5" />,
      onSelect: (row) => {
        const copy: OrderRow = {
          ...row,
          id: `${row.id}-${Date.now()}`,
          code: `${row.code}-COPY`,
        };
        setRows((prev) => [copy, ...prev]);
      },
    },
    {
      id: "delete",
      label: locale === "pt" ? "Excluir" : "Delete",
      icon: <Trash2 className="size-3.5" />,
      tone: "destructive",
      separatorBefore: true,
      confirm: (row) => ({
        title:
          locale === "pt" ? `Excluir ${row.code}?` : `Delete ${row.code}?`,
        confirmLabel: locale === "pt" ? "Excluir" : "Delete",
        cancelLabel: locale === "pt" ? "Cancelar" : "Cancel",
      }),
      onSelect: (row) => {
        setRows((prev) => prev.filter((r) => r.id !== row.id));
      },
    },
  ];

  return (
    <div className="w-full">
      <DataTable
        columns={CORE_COLUMNS}
        data={rows}
        getRowId={(r) => r.id}
        caption="Operational orders table"
        locale={dtLocale}
        selectable
        bulkActions={bulkActions}
        rowActions={rowActions}
        defaultQuery={{ pageSize: compact ? 6 : 8 }}
        pageSizeOptions={compact ? [6, 12] : [8, 12, 25]}
        maxHeight={compact ? "360px" : "440px"}
      />
    </div>
  );
}

export function DataTablePowerSearchDemo({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="w-full">
      <DataTable
        columns={CORE_COLUMNS.slice(0, 5)}
        data={INITIAL_ORDERS}
        getRowId={(r) => r.id}
        caption="PowerSearch table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        defaultQuery={{ search: "status:approved qty>200", pageSize: 5 }}
        pageSizeOptions={[5, 10]}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="300px"
      />
    </div>
  );
}

export function DataTableReorderDemo({ locale = "en" }: { locale?: Locale }) {
  const [rows, setRows] = useState<OrderRow[]>(INITIAL_ORDERS.slice(0, 5));

  return (
    <div className="w-full">
      <DataTable
        columns={CORE_COLUMNS.slice(0, 4)}
        data={rows}
        getRowId={(r) => r.id}
        caption="Reorderable rows table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        rowReordering={{
          onReorder: ({ reorderedRows }) => setRows(reorderedRows),
        }}
        pagination={false}
        powerSearch={false}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="none"
      />
    </div>
  );
}

export function DataTableTreeDemo({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="w-full">
      <DataTable
        columns={CORE_COLUMNS.slice(0, 5)}
        data={TREE_ORDERS}
        getRowId={(r) => r.id}
        caption="Expandable tree rows table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        getRowChildren={(row) => row.children ?? []}
        defaultExpanded
        pagination={false}
        powerSearch={false}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="none"
      />
    </div>
  );
}

export function DataTableGroupedDemo({ locale = "en" }: { locale?: Locale }) {
  const sortedByPlant = [...INITIAL_ORDERS.slice(0, 6)].sort((a, b) =>
    a.plant.localeCompare(b.plant),
  );

  return (
    <div className="w-full">
      <DataTable
        columns={GROUPED_COLUMNS}
        data={sortedByPlant}
        getRowId={(r) => r.id}
        caption="Grouped columns and merged rows table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        bordered
        mergeEqualRows={["plant"]}
        pagination={false}
        powerSearch={false}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="none"
      />
    </div>
  );
}

const SERVER_COLUMNS = CORE_COLUMNS.slice(0, 5);

export function DataTableServerModeDemo({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const [mode, setMode] = useState<"client" | "server">("server");
  const [query, setQuery] = useState<DataTableQuery>({
    ...DEFAULT_QUERY,
    pageSize: 5,
  });
  const [serverRows, setServerRows] = useState<OrderRow[]>(() =>
    INITIAL_ORDERS.slice(0, 5),
  );
  const [serverTotal, setServerTotal] = useState<number>(INITIAL_ORDERS.length);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  const serverSchemas = useMemo(
    () =>
      SERVER_COLUMNS.filter(
        (c): c is Exclude<DataTableColumnDefinition<OrderRow>, { children: readonly unknown[] }> =>
          !("children" in c),
      ),
    [],
  );

  const handleQueryChange = useCallback(
    (next: DataTableQuery) => {
      setQuery(next);
      if (mode !== "server") return;

      if (timerRef.current) window.clearTimeout(timerRef.current);
      setLoading(true);
      timerRef.current = window.setTimeout(() => {
        const result = runQuery(INITIAL_ORDERS, serverSchemas, next);
        setServerRows(result.pageRows);
        setServerTotal(result.total);
        setLoading(false);
      }, 350);
    },
    [mode, serverSchemas],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const qs = queryToParams(query, { ...DEFAULT_QUERY, pageSize: 5 }).toString();
  const endpoint = `/api/orders${qs ? `?${qs}` : ""}`;

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-border bg-surface/65 px-3 py-2">
        <div className="inline-flex items-center gap-1 rounded-sm border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode("client");
              setLoading(false);
            }}
            className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              mode === "client"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {locale === "pt" ? "Modo Client" : "Client Mode"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("server");
              handleQueryChange(query);
            }}
            className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              mode === "server"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {locale === "pt" ? "Modo Server (350ms)" : "Server Mode (350ms)"}
          </button>
        </div>

        <code className="truncate font-mono text-[11.5px] text-muted-foreground">
          {mode === "server"
            ? `GET ${endpoint}`
            : locale === "pt"
              ? "In-memory · runQuery() no navegador"
              : "In-memory · runQuery() in browser"}
        </code>
      </div>

      <DataTable
        columns={SERVER_COLUMNS}
        data={mode === "server" ? serverRows : INITIAL_ORDERS}
        getRowId={(r) => r.id}
        caption="Client and server mode table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        mode={mode}
        totalRows={mode === "server" ? serverTotal : undefined}
        loading={mode === "server" && loading}
        query={query}
        onQueryChange={handleQueryChange}
        pageSizeOptions={[5, 10]}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="300px"
      />
    </div>
  );
}

export function DataTableCustomLoaderDemo({
  locale = "en",
}: {
  locale?: Locale;
}) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] text-muted-foreground">
          {locale === "pt"
            ? "Alterne o estado loading para ver o loadingIndicator customizado:"
            : "Toggle the loading state to preview the custom loadingIndicator:"}
        </span>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => setLoading((prev) => !prev)}
        >
          <RefreshCw className="size-3.5" />
          <span>
            {loading
              ? locale === "pt"
                ? "Parar loader"
                : "Stop loading"
              : locale === "pt"
                ? "Simular carregamento"
                : "Simulate loading"}
          </span>
        </Button>
      </div>

      <DataTable
        columns={SERVER_COLUMNS}
        data={INITIAL_ORDERS.slice(0, 4)}
        getRowId={(r) => r.id}
        caption="Custom loader table"
        locale={locale === "pt" ? "pt-BR" : "en"}
        loading={loading}
        loadingIndicator={
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground shadow-sm">
            <Loader2 className="size-4 animate-spin text-primary" />
            <span>
              {locale === "pt" ? "Sincronizando pedidos…" : "Syncing orders…"}
            </span>
          </div>
        }
        pagination={false}
        powerSearch={false}
        columnsMenu={false}
        densityControl={false}
        exporter={false}
        maxHeight="none"
      />
    </div>
  );
}
