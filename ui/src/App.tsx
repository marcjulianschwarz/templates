import { useState } from "react";
import { concepts } from "./concepts/registry";
import { Sidebar, SidebarItem } from "./concepts/sidebar/component";
import { CopyButton } from "./gallery/CopyButton";
import { Markdown } from "./gallery/Markdown";
import { useTheme } from "./themes/ThemeProvider";

export default function App() {
  const [activeId, setActiveId] = useState(concepts[0]?.id ?? "");
  const [collapsed, setCollapsed] = useState(false);
  const active = concepts.find((c) => c.id === activeId) ?? concepts[0];

  return (
    <div className="flex min-h-screen text-fg-1">
      <Sidebar
        title="UI Concepts"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        footer={<ThemeSwitcher collapsed={collapsed} />}
      >
        {concepts.map((c) => (
          <SidebarItem
            key={c.id}
            icon={<InitialIcon title={c.title} />}
            active={c.id === active?.id}
            onClick={() => setActiveId(c.id)}
          >
            {c.title}
          </SidebarItem>
        ))}
        {concepts.length === 0 && (
          <p className="text-s text-ui-secondary">
            No concepts yet. Add one under <code>src/concepts/</code>.
          </p>
        )}
      </Sidebar>

      {active && (
        <main className="flex flex-1 flex-col gap-l p-xl">
          <header>
            <h2 className="text-xl">{active.title}</h2>
            {active.summary && (
              <p className="mt-s text-fg-2">{active.summary}</p>
            )}
          </header>

          <section>
            <SectionLabel>Preview</SectionLabel>
            <div className="flex min-h-64 items-center justify-center rounded-n border border-border-1 bg-bg-1-light p-xl shadow-normal">
              <active.Preview />
            </div>
          </section>

          <section>
            <SectionLabel>Description</SectionLabel>
            <div className="relative rounded-n border border-border-1 bg-bg-1-light p-l shadow-normal">
              <div className="absolute right-l top-l">
                <CopyButton text={active.markdown} />
              </div>
              <Markdown source={active.markdown} />
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

/** First letter of a concept title — icon fallback for the collapsed rail. */
function InitialIcon({ title }: { title: string }) {
  return (
    <span
      className="flex size-5 items-center justify-center text-m font-semibold leading-none"
      aria-hidden="true"
    >
      {title.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function ThemeSwitcher({ collapsed = false }: { collapsed?: boolean }) {
  const { themes, activeTheme, setActiveId } = useTheme();
  // Collapsed: the rail is too narrow for the full select + label, but a bare
  // <select> still works as a compact theme picker.
  return (
    <div>
      {!collapsed && (
        <p className="mb-s text-s font-semibold uppercase tracking-wide text-ui-secondary">
          Theme
        </p>
      )}
      <select
        value={activeTheme.id}
        onChange={(e) => setActiveId(e.target.value)}
        aria-label="Theme"
        title={collapsed ? "Theme" : undefined}
        className="w-full rounded-n border border-ui-border bg-ui-surface-raised px-s py-s text-m text-ui-primary"
      >
        {themes.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mb-s text-s font-semibold uppercase tracking-wide text-fg-2 ${className}`}
    >
      {children}
    </p>
  );
}
