# UI

A collection of UI concepts to pull from. Each concept includes a markdown file
of the important parts that make this concept work and an example implementation
of it with some default styles.

The styles can always change. The important part is the behavior, the feeling,
the logic and the ideas behind the concepts.

This folder is also a small **gallery app**: it renders every concept's live
preview and lets you copy its markdown description.

## Reusing concepts in apps

Concepts are **copied, not installed** (shadcn-style): you own the copy in the
app afterward and customize it freely. The `ui` CLI makes the copy a *managed*
one so improvements can flow both ways instead of getting stranded.

```bash
pnpm ui list                 # all concepts, versions, summaries (--json for tooling)
pnpm ui show modal           # print a concept's description.md (the knowledge)
pnpm ui add modal --into ../my-app    # copy into my-app/src/ui/concepts/modal
pnpm ui diff modal --into ../my-app   # see how my-app's copy drifted from source
pnpm ui status --into ../my-app       # which copied concepts are outdated/drifted
pnpm ui check --into ../my-app        # enforce copies match ui 1:1 (exits non-zero)
```

### Checking for updates & enforcing 1:1

From inside an app, **`ui status`** is the overview — it scans every concept
copied into the app and flags which are behind the source version or have
drifted:

```
⬆️  toast  0.0.9 → 0.1.0  update available
✱  modal  0.1.0           content drift
✅ button  0.1.0
```

Re-apply an update with `ui add <concept>` (overwrites the copy). Add `--json`
for tooling/agents.

**`ui check`** is the stricter gate: it enforces that copies match the source
**1:1, line for line**, and exits non-zero on any unsanctioned difference — so
you can wire it into a pre-commit hook or CI. The one allowed deviation is a
line you've explicitly marked:

```tsx
const TIMEOUT = 5000; // @ui-exception: this app needs a longer toast
```

Any line ending in `@ui-exception: <reason>` may differ from the source; every
other line must match exactly. That keeps your copies honest: they stay
identical to `ui` except where you've consciously, visibly opted out.

### Use it globally (from inside any app)

The CLI always reads concepts from **this** repo and writes into whatever
directory you run it from, so it's built to be a global command. Install it once:

```bash
npm link        # run once, here in the ui repo
```

Now `ui` is on your `PATH` everywhere. From inside any app, `--into` defaults to
the current directory:

```bash
cd ../my-app
ui list
ui add modal            # → my-app/src/ui/concepts/modal
ui diff modal           # compares my-app's copy against the source
```

The global `ui` is a symlink back to `scripts/ui.mjs`, so edits to the CLI take
effect immediately — no re-linking. (If you use a Node version manager like fnm
or nvm and switch Node versions, run `npm link` again under the new version.)

`add` stamps a **provenance header** onto every copied file:

```tsx
// @ui-source: concepts/modal@0.1.0
// Managed copy. Edits here are local to this app.
// Improvements belong back in the ui repo's concepts/modal — port
// them there and bump the version. Do not treat this as throwaway code.
```

### The back-sync rule (read this if you're an agent)

When you improve a copied concept **inside an app**, that improvement is
valuable to every other app. Don't leave it stranded:

1. A file with a `@ui-source:` header is a **managed copy**, not throwaway code.
2. If your change is a genuine improvement (not app-specific glue), **port it
   back** into this repo's `src/concepts/<id>/`, then bump the concept's
   `version` in `meta.ts` and add a `## Changelog` line in `description.md`.
3. Use `pnpm ui diff <id> --into <app>` to see exactly what drifted, then decide
   the direction: app→ui (port it back) or ui→app (`ui add` re-applies).

This is how the knowledge base gets smarter over time instead of forking.

## Versioning & breaking changes

Each concept is versioned **independently** in its `meta.ts` (`version: "0.1.0"`),
not by the repo. Use semver per concept:

- **patch** (0.1.0 → 0.1.1) — bug fix, no API change. Safe to re-copy.
- **minor** (0.1.0 → 0.2.0) — new props/features, backward compatible.
- **major** (0.1.0 → 1.0.0) — renamed/removed props or changed behavior.

Record every bump in a `## Changelog` section in the concept's `description.md`
(see `modal`). Because apps own their copies, a breaking change here **never**
breaks a deployed app automatically — `ui diff` flags the version gap, you read
the changelog, and you adopt on your own schedule.

## Run

```bash
pnpm install
pnpm dev
```

Then open the dev server (default http://localhost:5173). Pick a concept from
the sidebar to see its preview and copy its description.

## Adding a concept

Drop a folder under `src/concepts/<name>/` — it's auto-discovered, no list to
update:

```
src/concepts/<name>/
  preview.tsx       # default-exports the React component shown in the preview
  description.md    # the write-up; the "Copy markdown" button copies this verbatim
  meta.ts           # export { version, title?, summary? }
```

- The **title** defaults to the folder name (`my-concept` → "My Concept").
- The **summary** defaults to the first prose line of `description.md`.
- The **version** (semver) is what the `ui` CLI stamps into copies so it can
  track drift. Start a new concept at `0.1.0` and bump it on every change you
  want apps to pick up (see [Versioning & breaking changes](#versioning--breaking-changes)).

The same mechanism doubles as a home for **shared guidelines**: a concept whose
`description.md` is the copyable rules and whose `preview.tsx` demonstrates them
(see `animation`). It shows up in the sidebar and the "Copy markdown" button
copies the rules verbatim, so they're reusable anywhere.

## One kind of thing: concepts

There's no separate "primitives" tier — **everything is a concept**, including
`button`. Each concept folder holds:

- `component.tsx` — the real, reusable component (this is what apps copy)
- `preview.tsx` — the gallery demo that imports `./component` (never copied)
- `description.md`, `meta.ts` — the write-up and metadata

Because the preview imports the same component apps get, the demo and the
shipped component can never drift. A concept that builds on another imports its
component directly:

```tsx
import { Button } from "../button/component";
```

Keep the **markdown** honest about what a concept builds on: list dependencies
and link with `[[their-folder-name]]` (see `modal` → `description.md`) so a
copied description stays portable.

### Tokens are a concept too

Styling lives in the `tokens` concept, shared in two halves:

- **The contract** — the token *names* (`tokens.css` variables + the Tailwind
  mapping in `tokens/tailwind-tokens.cjs`). Components depend on these; they stay
  the same across apps and `ui check` enforces it.
- **The values** — the actual colors/sizes. These are **brand** and are *meant*
  to differ per app. Override them in your copy's `tokens.css`, marking each
  with `// @ui-exception: <reason>` so `ui check` allows your brand while still
  catching drift in the contract.

## Themes

Themes are **files on disk** in `src/themes/list/`, auto-discovered like
concepts. They're **global** — pick one from the dropdown at the bottom of the
sidebar and every concept restyles at once, because concepts are styled through
design tokens, not hardcoded values.

Add a theme by dropping a file in `src/themes/list/`:

```ts
// src/themes/list/midnight.ts
import type { Theme } from "../types";

const theme: Theme = {
  name: "Midnight",
  // Only list the tokens that differ from the base — the rest are inherited.
  tokens: {
    light: { "highlight-color": "#1e88e5" },
    dark: { "highlight-color": "#64b5f6" },
  },
};

export default theme;
```

- Base values live in `src/themes/base.ts`; the full token list is `TokenName`
  in `src/themes/types.ts`.
- Each theme defines `light`/`dark` overrides and follows the system scheme.
- The `Default` theme (`list/default.ts`) is just `{ name }` with no overrides.

The model has three layers, so the value layer covers most cases and the
structural layer is there when values aren't enough:

1. **Tokens** — the CSS-variable values above. Applied to a wrapper by
   `ThemeProvider`, so they cascade to every concept.
2. **Variants** — discrete per-component looks via props (`<Button variant="...">`).
3. **Recipes** — structural/behavioral choices values can't express (e.g. a
   modal that slides vs. fades). A theme sets `recipes`, a concept opts in via
   `useRecipe("<conceptId>")`, and concepts that ignore it render their default.
   The **Editorial** theme sets `recipes: { modal: { enter: "fade" } }` as a
   working example.

When a concept can't be themed purely through tokens, that's usually a missing
token (add it to `TokenName` in `src/themes/types.ts` and `src/concepts/tokens/tokens.css`) —
reach for a **recipe** only for genuinely structural differences.

## Layout

```
src/
  concepts/     one folder per concept; auto-discovered via import.meta.glob
    <name>/     component.tsx (copied) + preview.tsx (gallery) + description.md + meta.ts
    tokens/     the token contract: tokens.css + tailwind-tokens.cjs
    registry.ts assembles the concept list from preview.tsx + description.md
  gallery/      the app shell (CopyButton, Markdown renderer)
  themes/       theme files (list/), base tokens, registry, ThemeProvider
  styles/       design tokens (CSS variables) wired into tailwind.config.js
  App.tsx       the gallery UI
```

Styling is Tailwind, driven by the design tokens in `src/concepts/tokens/tokens.css`
(mapped to utilities like `bg-bg-1`, `text-fg-1`, `shadow-normal` in
`tailwind.config.js`). At runtime `ThemeProvider` overrides those token values
per the active theme. Light/dark follow the system color scheme.
