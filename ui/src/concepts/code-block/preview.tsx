import { useState } from "react";
import { CodeBlock } from "./component";

const SAMPLE = `// Fetch a user and greet them
import { getUser } from "./api";

async function greet(id) {
  const user = await getUser(id);
  if (!user) return "unknown";
  return \`Hello, \${user.name}!\`; // template string
}

const count = 42;`;

/** CodeBlock concept — monospace code with optional highlighting + copy. */
export default function CodeBlockPreview() {
  const [highlight, setHighlight] = useState(true);
  const [copyable, setCopyable] = useState(true);
  const [header, setHeader] = useState(true);

  return (
    <div className="flex flex-col gap-ui-m">
      <div className="flex flex-wrap items-center gap-ui-xs">
        <Toggle on={highlight} onClick={() => setHighlight((v) => !v)}>
          Highlight
        </Toggle>
        <Toggle on={copyable} onClick={() => setCopyable((v) => !v)}>
          Copy button
        </Toggle>
        <Toggle on={header} onClick={() => setHeader((v) => !v)}>
          Language header
        </Toggle>
      </div>

      <CodeBlock
        code={SAMPLE}
        language={header ? "typescript" : undefined}
        highlight={highlight}
        copyable={copyable}
      />
    </div>
  );
}

function Toggle({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-ui-s border px-ui-s py-ui-xs text-ui-s font-ui-semibold transition-colors duration-ui-fast ${
        on
          ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
          : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
      }`}
    >
      {children}
    </button>
  );
}
