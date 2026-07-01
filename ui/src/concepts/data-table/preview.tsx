import { useState } from "react";
import { DataTable, type Column, type SortState } from "./component";

interface Invoice {
  id: string;
  client: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
}

const rows: Invoice[] = [
  { id: "INV-001", client: "Acme Corp", amount: 1200, status: "paid" },
  { id: "INV-002", client: "Globex", amount: 480, status: "pending" },
  { id: "INV-003", client: "Initech", amount: 3200, status: "overdue" },
  { id: "INV-004", client: "Umbrella", amount: 950, status: "paid" },
];

const statusClass: Record<Invoice["status"], string> = {
  paid: "bg-ui-success-bg text-ui-success",
  pending: "bg-ui-info-bg text-ui-info",
  overdue: "bg-ui-danger-bg text-ui-danger",
};

const columns: Column<Invoice>[] = [
  {
    key: "id",
    header: "Invoice",
    cell: (r) => <span className="font-ui-mono text-ui-s">{r.id}</span>,
    sortValue: (r) => r.id,
  },
  {
    key: "client",
    header: "Client",
    cell: (r) => r.client,
    sortValue: (r) => r.client,
  },
  {
    key: "status",
    header: "Status",
    cell: (r) => (
      <span
        className={`inline-flex rounded-ui-s px-ui-s py-ui-xs text-ui-s font-ui-semibold capitalize ${statusClass[r.status]}`}
      >
        {r.status}
      </span>
    ),
    sortValue: (r) => r.status,
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    cell: (r) => `$${r.amount.toLocaleString()}`,
    sortValue: (r) => r.amount,
  },
];

/** Data Table concept — a controlled, sortable table driven by a column config. */
export default function DataTablePreview() {
  const [sort, setSort] = useState<SortState | null>({
    columnKey: "amount",
    direction: "desc",
  });
  return (
    <div className="w-full max-w-lg">
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(r) => r.id}
        sort={sort}
        onSortChange={setSort}
        caption="Click a column header to sort."
        onRowClick={(r) => alert(`Opening ${r.id}`)}
      />
    </div>
  );
}
