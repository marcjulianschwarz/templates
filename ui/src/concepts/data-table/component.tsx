import { useMemo, type ReactNode } from "react";

/** Sort direction for a column, or `null` when the table is unsorted. */
export type SortDirection = "asc" | "desc";

export interface SortState {
  /** key of the sorted column */
  columnKey: string;
  direction: SortDirection;
}

export interface Column<Row> {
  /** stable identifier, also used as the React key for the column */
  key: string;
  /** header label */
  header: ReactNode;
  /** cell renderer; receives the whole row */
  cell: (row: Row) => ReactNode;
  /** when set, the header becomes a sort toggle keyed on this accessor */
  sortValue?: (row: Row) => string | number;
  /** horizontal alignment for header + cells. Defaults to "left". */
  align?: "left" | "right" | "center";
  /** extra classes applied to every cell (and header) in this column */
  className?: string;
}

interface DataTableProps<Row> {
  columns: Column<Row>[];
  rows: Row[];
  /** stable key per row, used for React reconciliation */
  rowKey: (row: Row) => string | number;
  /** current sort, owned by the caller (controlled by design) */
  sort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  /** rendered in place of the body when there are no rows */
  empty?: ReactNode;
  /** invoked when a row is activated (click / Enter); makes rows interactive */
  onRowClick?: (row: Row) => void;
  caption?: ReactNode;
  className?: string;
}

const alignClass = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
} as const;

/**
 * Cycle a column's sort: unsorted → asc → desc → unsorted. Keeping this pure
 * lets the caller own the `SortState` and drive sorting from the URL or store.
 */
function nextSort(current: SortState | null, columnKey: string): SortState | null {
  if (!current || current.columnKey !== columnKey) {
    return { columnKey, direction: "asc" };
  }
  if (current.direction === "asc") return { columnKey, direction: "desc" };
  return null;
}

export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  sort = null,
  onSortChange,
  empty = "No data.",
  onRowClick,
  caption,
  className = "",
}: DataTableProps<Row>) {
  // Sort a shallow copy so the caller's `rows` array is never mutated. When no
  // column is sorted (or the sorted column has no accessor) the original order
  // is preserved.
  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((c) => c.key === sort.columnKey);
    if (!column?.sortValue) return rows;
    const accessor = column.sortValue;
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = accessor(a);
      const bv = accessor(b);
      if (av < bv) return -1 * factor;
      if (av > bv) return 1 * factor;
      return 0;
    });
  }, [rows, columns, sort]);

  function toggleSort(column: Column<Row>) {
    if (!column.sortValue || !onSortChange) return;
    onSortChange(nextSort(sort, column.key));
  }

  return (
    <div
      className={`overflow-x-auto rounded-ui-n border border-ui-border ${className}`}
    >
      <table className="w-full border-collapse text-ui-m text-ui-primary">
        {caption && (
          <caption className="px-ui-m py-ui-s text-left text-ui-s text-ui-muted">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="border-b border-ui-border bg-ui-surface-sunken">
            {columns.map((column) => {
              const sortable = Boolean(column.sortValue);
              const active = sort?.columnKey === column.key;
              const ariaSort = !active
                ? "none"
                : sort?.direction === "asc"
                  ? "ascending"
                  : "descending";
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={sortable ? ariaSort : undefined}
                  className={`px-ui-m py-ui-s font-ui-semibold text-ui-s text-ui-secondary ${
                    alignClass[column.align ?? "left"]
                  } ${column.className ?? ""}`}
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column)}
                      className="inline-flex items-center gap-ui-xs font-ui-semibold transition-colors duration-ui-fast ease-ui-out hover:text-ui-primary focus:outline-none focus-visible:text-ui-primary"
                    >
                      {column.header}
                      <SortGlyph
                        active={active}
                        direction={active ? sort?.direction : undefined}
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-ui-m py-ui-l text-center text-ui-m text-ui-muted"
              >
                {empty}
              </td>
            </tr>
          ) : (
            sortedRows.map((row) => {
              const interactive = Boolean(onRowClick);
              return (
                <tr
                  key={rowKey(row)}
                  onClick={interactive ? () => onRowClick?.(row) : undefined}
                  tabIndex={interactive ? 0 : undefined}
                  onKeyDown={
                    interactive
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick?.(row);
                          }
                        }
                      : undefined
                  }
                  className={`border-b border-ui-border-subtle last:border-b-0 transition-colors duration-ui-fast ease-ui-out ${
                    interactive
                      ? "cursor-pointer hover:bg-ui-surface-hover focus:outline-none focus-visible:bg-ui-surface-hover"
                      : ""
                  }`}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-ui-m py-ui-s ${
                        alignClass[column.align ?? "left"]
                      } ${column.className ?? ""}`}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

/** A small caret that reflects the current sort, dimmed when inactive. */
function SortGlyph({
  active,
  direction,
}: {
  active: boolean;
  direction?: SortDirection;
}) {
  return (
    <span
      aria-hidden="true"
      className={`text-ui-s leading-none transition-opacity duration-ui-fast ease-ui-out ${
        active ? "opacity-100 text-ui-accent" : "opacity-30"
      }`}
    >
      {active && direction === "desc" ? "▼" : "▲"}
    </span>
  );
}
