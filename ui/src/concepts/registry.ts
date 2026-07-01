import type { ComponentType } from "react";

/**
 * A UI concept = one folder under `src/concepts/<name>/` containing:
 *   - `preview.tsx`      default-exports a React component rendered in the preview
 *   - `description.md`   the hand-written write-up that the "Copy" button copies
 *   - `meta.ts`          (optional) exports `{ title, summary }` to override defaults
 *
 * Concepts are auto-discovered via `import.meta.glob` — drop in a folder and it
 * shows up. No central list to maintain.
 */

export interface Concept {
  /** slug derived from the folder name, e.g. "modal" */
  id: string;
  title: string;
  summary: string;
  /** semver for this concept, used by the registry CLI to track copies */
  version: string;
  /** the rendered preview component */
  Preview: ComponentType;
  /** raw markdown description, copyable verbatim */
  markdown: string;
}

/**
 * Per-concept metadata. Lives in `<concept>/meta.ts`. `version` is the one
 * field the registry CLI (`scripts/ui.mjs`) relies on: it's stamped into the
 * provenance header of every copied file so `ui diff` can tell what drifted.
 */
export interface Meta {
  title?: string;
  summary?: string;
  /** semver. Bump on every change you want apps to pick up. Defaults to 0.0.0. */
  version?: string;
}

// Eager glob so the registry is a plain synchronous array.
const previews = import.meta.glob("./*/preview.tsx", { eager: true }) as Record<
  string,
  { default: ComponentType }
>;
const descriptions = import.meta.glob("./*/description.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;
const metas = import.meta.glob("./*/meta.ts", { eager: true }) as Record<
  string,
  Meta
>;

function folderOf(path: string): string {
  // "./modal/preview.tsx" -> "modal"
  return path.split("/")[1];
}

function titleFromId(id: string): string {
  return id
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export const concepts: Concept[] = Object.entries(previews)
  .map(([path, mod]) => {
    const id = folderOf(path);
    const markdown = descriptions[`./${id}/description.md`] ?? "";
    const meta = metas[`./${id}/meta.ts`] ?? {};
    return {
      id,
      title: meta.title ?? titleFromId(id),
      summary: meta.summary ?? firstParagraph(markdown),
      version: meta.version ?? "0.0.0",
      Preview: mod.default,
      markdown,
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

function firstParagraph(md: string): string {
  const body = md
    .split("\n")
    .filter((line) => !line.startsWith("#") && line.trim() !== "")
    .join(" ");
  return body.slice(0, 140);
}
