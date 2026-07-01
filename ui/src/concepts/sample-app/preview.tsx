import { useState } from "react";
import { Button } from "../button/component";
import { Input } from "../input/component";
import { Tabs, TabList, Tab, TabPanel } from "../tabs/component";
import { Modal } from "../modal/component";
import { DataTable, type Column, type SortState } from "../data-table/component";

interface Invoice {
  id: string;
  client: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
}

const invoices: Invoice[] = [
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
  { key: "client", header: "Client", cell: (r) => r.client, sortValue: (r) => r.client },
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

/**
 * Sample App — a settings/billing panel that composes many concepts at once
 * (Tabs, Input, Button, DataTable, Modal) to show them working together in a
 * realistic layout rather than in isolation.
 */
export default function SampleAppPreview() {
  const [tab, setTab] = useState("account");
  const [sort, setSort] = useState<SortState | null>({
    columnKey: "amount",
    direction: "desc",
  });
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-ui-n border border-ui-border bg-ui-surface-raised shadow-ui-normal">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-ui-border px-ui-l py-ui-m">
        <div className="flex flex-col">
          <h2 className="text-ui-l font-ui-semibold text-ui-primary">Settings</h2>
          <span className="text-ui-s text-ui-secondary">
            Manage your account and billing.
          </span>
        </div>
        <Button variant="primary">Save changes</Button>
      </header>

      <div className="px-ui-l py-ui-m">
        <Tabs value={tab} onValueChange={setTab}>
          <TabList aria-label="Settings sections">
            <Tab value="account">Account</Tab>
            <Tab value="billing">Billing</Tab>
            <Tab value="danger">Danger zone</Tab>
          </TabList>

          <TabPanel value="account">
            <form className="flex flex-col gap-ui-m py-ui-s">
              <div className="grid grid-cols-2 gap-ui-m">
                <Input label="First name" defaultValue="Ada" />
                <Input label="Last name" defaultValue="Lovelace" />
              </div>
              <Input
                label="Email"
                type="email"
                defaultValue="ada@example.com"
                hint="Used for sign-in and notifications."
              />
              <Input
                label="Company"
                placeholder="Acme Corp"
                hint="Shown on your invoices."
              />
              <div className="flex justify-end gap-ui-s">
                <Button variant="ghost">Reset</Button>
                <Button variant="primary">Update profile</Button>
              </div>
            </form>
          </TabPanel>

          <TabPanel value="billing">
            <div className="flex flex-col gap-ui-m py-ui-s">
              <div className="flex items-center justify-between">
                <span className="text-ui-s text-ui-secondary">
                  Recent invoices
                </span>
                <Button>Download all</Button>
              </div>
              <DataTable
                columns={columns}
                rows={invoices}
                rowKey={(r) => r.id}
                sort={sort}
                onSortChange={setSort}
              />
            </div>
          </TabPanel>

          <TabPanel value="danger">
            <div className="flex flex-col gap-ui-m py-ui-s">
              <div className="flex flex-col gap-ui-xs rounded-ui-n border border-ui-danger-border bg-ui-danger-bg px-ui-m py-ui-s">
                <span className="font-ui-semibold text-ui-danger">
                  Delete this workspace
                </span>
                <span className="text-ui-s text-ui-secondary">
                  Once deleted, all projects and data are permanently removed.
                </span>
              </div>
              <div className="flex justify-end">
                <Button variant="danger" onClick={() => setConfirmDelete(true)}>
                  Delete workspace
                </Button>
              </div>
            </div>
          </TabPanel>
        </Tabs>
      </div>

      {confirmDelete && (
        <Modal
          layout="plain"
          enter="pop"
          width="sm"
          title="Delete workspace?"
          onClose={() => setConfirmDelete(false)}
          actions={
            <>
              <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setConfirmDelete(false)}>
                Delete
              </Button>
            </>
          }
        >
          <p className="text-ui-secondary">
            This action cannot be undone. The workspace and all its data will be
            permanently removed.
          </p>
        </Modal>
      )}
    </div>
  );
}
