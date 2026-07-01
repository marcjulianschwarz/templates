# Data Table

A token-driven table that renders rows through a typed column config and sorts
on the column you click. `DataTable` owns layout and sort wiring; you own the
data and the active `sort`.

```tsx
interface Invoice {
  id: string;
  client: string;
  amount: number;
}

const columns: Column<Invoice>[] = [
  { key: "id", header: "Invoice", cell: (r) => r.id, sortValue: (r) => r.id },
  { key: "client", header: "Client", cell: (r) => r.client },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    cell: (r) => `$${r.amount}`,
    sortValue: (r) => r.amount,
  },
];

const [sort, setSort] = useState<SortState | null>(null);

<DataTable
  columns={columns}
  rows={rows}
  rowKey={(r) => r.id}
  sort={sort}
  onSortChange={setSort}
/>;
```

- **Config-driven columns** — each `Column` carries its `header`, a `cell`
  renderer, and an optional `sortValue` accessor. Cells render anything (badges,
  links, monospace ids), so the table never has to know about your data shape.
- **Controlled by design** — you own the `sort` state, so sorting can come from
  the URL, be restored from storage, or stay uncontrolled by simply not passing
  `onSortChange`. The component never mutates your `rows` array — it sorts a
  copy.
- **Three-state sort** — clicking a sortable header cycles unsorted → ascending
  → descending → unsorted, with an accent caret marking the active column.
- **Optional row actions** — pass `onRowClick` to make rows interactive; they
  gain hover/focus styling, `tabIndex`, and Enter/Space activation. Omit it and
  rows are plain, non-interactive.
- **Empty state** — render a custom `empty` node (or the default) spanning the
  full width when there are no rows.
- **Accessible** — real `<table>` semantics with `scope="col"` headers and
  `aria-sort` reflecting the active column for screen readers.

## Why it feels good

Tables drown in configuration the moment you reach for a library. This one keeps
the surface tiny: a column array and your rows. Because sort is controlled and
the cell renderer is just a function, the same component covers a read-only
summary, a sortable dashboard, or a clickable list that drills into detail — no
internal state to fight, no `rows` mutated behind your back.

## Changelog

- **0.1.0** — initial version.
