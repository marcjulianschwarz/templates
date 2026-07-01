import { useState } from "react";
import {
  BarChart3,
  Bell,
  Cog,
  CreditCard,
  FileText,
  LogOut,
  Monitor,
  Store,
  Tv,
  Users,
} from "lucide-react";
import { Sidebar, SidebarItem, SidebarSection } from "./component";

// Deliberately more items than fit in the demo box, to show the nav scrolling.
const SECTIONS = [
  {
    title: "Workspace",
    items: [
      { id: "store", label: "Store", icon: <Store size={16} /> },
      { id: "dashboards", label: "Dashboards", icon: <Monitor size={16} /> },
      { id: "epapers", label: "Epapers", icon: <Tv size={16} /> },
      { id: "reports", label: "Reports", icon: <BarChart3 size={16} /> },
      { id: "docs", label: "Documents", icon: <FileText size={16} /> },
    ],
  },
  {
    title: "Admin",
    items: [
      { id: "members", label: "Members", icon: <Users size={16} /> },
      { id: "billing", label: "Billing", icon: <CreditCard size={16} /> },
      { id: "alerts", label: "Alerts", icon: <Bell size={16} /> },
      { id: "settings", label: "Settings", icon: <Cog size={16} /> },
    ],
  },
];

/**
 * Sidebar concept — app shell nav rail with grouped sections, a collapse
 * toggle (icon-only mode), and a footer. The rail is sticky, so it stays
 * pinned while the scrollable main content moves.
 */
export default function SidebarPreview() {
  const [active, setActive] = useState("dashboards");
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex h-72 w-full overflow-hidden rounded-ui-n border border-ui-border">
      <Sidebar
        title="wframe"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        // Fill the demo box instead of the viewport; the nav scrolls inside.
        className="!static !h-full"
        footer={
          <>
            {!collapsed && (
              <p className="mb-ui-s truncate text-ui-s text-ui-secondary">you@example.com</p>
            )}
            <SidebarItem icon={<LogOut size={16} />}>Sign out</SidebarItem>
          </>
        }
      >
        {SECTIONS.map((section) => (
          <SidebarSection key={section.title} title={section.title}>
            {section.items.map((it) => (
              <SidebarItem
                key={it.id}
                icon={it.icon}
                active={active === it.id}
                onClick={() => setActive(it.id)}
              >
                {it.label}
              </SidebarItem>
            ))}
          </SidebarSection>
        ))}
      </Sidebar>
      <main className="grid flex-1 place-items-center bg-ui-surface-base text-ui-secondary">
        <span className="text-ui-m">{active} content</span>
      </main>
    </div>
  );
}
