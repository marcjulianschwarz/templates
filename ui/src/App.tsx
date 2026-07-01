import { useState } from "react";
import { concepts } from "./concepts/registry";
import { Sidebar, SidebarItem } from "./concepts/sidebar/component";
import { CopyButton } from "./gallery/CopyButton";
import { Markdown } from "./gallery/Markdown";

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
          <p className="text-ui-s text-ui-secondary">
            No concepts yet. Add one under <code>src/concepts/</code>.
          </p>
        )}
      </Sidebar>

      {active && (
        <main className="flex flex-1 flex-col gap-ui-l p-ui-xl">
          <header>
            <h2 className="text-ui-xl">{active.title}</h2>
            {active.summary && (
              <p className="mt-ui-s text-fg-2">{active.summary}</p>
            )}
          </header>

          <section>
            <SectionLabel>Preview</SectionLabel>
            <div className="flex min-h-64 items-center justify-center rounded-ui-n border border-border-1 bg-bg-1-light p-ui-xl shadow-ui-normal">
              <active.Preview />
            </div>
          </section>

          <section>
            <SectionLabel>Description</SectionLabel>
            <div className="relative rounded-ui-n border border-border-1 bg-bg-1-light p-ui-l shadow-ui-normal">
              <div className="absolute right-ui-l top-ui-l">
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
      className="flex size-5 items-center justify-center text-ui-m font-ui-semibold leading-none"
      aria-hidden="true"
    >
      {title.trim().charAt(0).toUpperCase()}
    </span>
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
      className={`mb-ui-s text-ui-s font-ui-semibold uppercase tracking-ui-wide text-fg-2 ${className}`}
    >
      {children}
    </p>
  );
}
