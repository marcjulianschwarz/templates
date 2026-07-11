#!/usr/bin/env node
// Registry CLI for the UI knowledge base.
//
//   ui list                       list every concept and its version
//   ui show <concept>             print a concept's description.md (the knowledge)
//   ui add <concept> [--into D]   copy a concept into an app, stamping provenance
//   ui diff <concept> [--into D]   show how an app's copy drifted from the source
//
// Concepts are copied, not installed (shadcn-style): you own the copy afterward.
// Every copied file gets a provenance header so you — and your agents — know it's
// a managed copy whose improvements belong back here. See README "Reusing in apps".
//
// Zero dependencies: plain Node, no build step. Run via `pnpm ui <cmd>`.

import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
} from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const __dirname = dirname(fileURLToPath(import.meta.url));
const UI_ROOT = resolve(__dirname, "..");
const CONCEPTS_DIR = join(UI_ROOT, "src", "concepts");
// Where copies land inside a consuming app, relative to its root.
const DEST_SUBPATH = join("src", "ui", "concepts");

// ---------------------------------------------------------------------------
// provenance
// ---------------------------------------------------------------------------

const MARKER = "@ui-source:";

// Per-style comment delimiters. CSS must use block comments — a `//` line is
// invalid CSS and breaks PostCSS; HTML/Markdown use `<!-- -->`.
const COMMENT_STYLE = {
  line: { open: "//", close: "" },
  block: { open: "/*", close: " */" },
  html: { open: "<!--", close: " -->" },
};

/** The header stamped onto every copied source file. */
function header(conceptId, version, style) {
  const { open: o, close: c } = COMMENT_STYLE[style] ?? COMMENT_STYLE.line;
  return [
    `${o} ${MARKER} concepts/${conceptId}@${version}${c}`,
    `${o} Managed copy. Edits here are local to this app.${c}`,
    `${o} Improvements belong back in the ui repo's concepts/${conceptId} — port${c}`,
    `${o} them there and bump the version. Do not treat this as throwaway code.${c}`,
    "",
  ].join("\n");
}

const STYLE_BY_EXT = {
  ".ts": "line",
  ".tsx": "line",
  ".js": "line",
  ".jsx": "line",
  ".mjs": "line",
  ".cjs": "line",
  ".css": "block",
  ".md": "html",
};

function extOf(file) {
  const i = file.lastIndexOf(".");
  return i === -1 ? "" : file.slice(i);
}

/** Read the `@ui-source: concepts/<id>@<version>` recorded in a copied file. */
function readProvenance(text) {
  const m = text.match(
    new RegExp(`${MARKER}\\s*concepts/([\\w-]+)@([\\d.]+)`)
  );
  return m ? { id: m[1], version: m[2] } : null;
}

/** Strip our header block back off so we compare/source only real content. */
function stripHeader(text) {
  if (!text.includes(MARKER)) return text;
  const lines = text.split("\n");
  let i = 0;
  while (i < lines.length && /(@ui-source:|Managed copy|Improvements belong|Do not treat)/.test(lines[i])) {
    i++;
  }
  if (i < lines.length && lines[i].trim() === "") i++; // the trailing blank line
  return lines.slice(i).join("\n");
}

/**
 * Make a concept file portable by rewriting in-repo-only dependencies that
 * won't resolve in a consuming app. Currently: `meta.ts` imports the `Meta`
 * type from the gallery's `../registry`; apps don't have that, so inline it.
 */
function portable(text) {
  return text.replace(
    /import type \{ Meta \} from "\.\.\/registry";/,
    "type Meta = { title?: string; summary?: string; version?: string };"
  );
}

// ---------------------------------------------------------------------------
// tokens: Tailwind v4 @theme generation
// ---------------------------------------------------------------------------

// The tokens concept ships its token→utility mapping as a v3 config
// (`tailwind-tokens.cjs`). Tailwind v4 ignores JS configs, so on `ui add tokens`
// we also generate a `theme.css` that re-exposes the same `ui-*` utilities via
// v4's `@theme`, derived from the same .cjs — one source of truth, two mechanisms.

// v3 theme category → v4 `@theme` variable namespace. Categories map cleanly to
// a `--<prefix>-*` namespace that produces the matching utilities.
const V4_THEME_NAMESPACE = {
  colors: "color",
  fontFamily: "font",
  fontSize: "text",
  fontWeight: "font-weight",
  lineHeight: "leading",
  letterSpacing: "tracking",
  spacing: "spacing",
  borderRadius: "radius",
  boxShadow: "shadow",
  transitionTimingFunction: "ease",
};

// Categories v4 has no `@theme` namespace for → emitted as explicit `@utility`
// rules instead. `[util, cssProp]` where the token key is appended to `util`.
const V4_UTILITY_CATEGORIES = {
  borderWidth: { prop: "border-width", name: (k) => (k === "ui" ? "border-ui" : `border-${k}`) },
  transitionDuration: { prop: "transition-duration", name: (k) => `duration-${k}` },
};

/** Build the v4 theme.css body from the tokens concept's .cjs contract. */
function generateV4Theme() {
  const cjs = join(CONCEPTS_DIR, "tokens", "tailwind-tokens.cjs");
  // Bust the require cache so repeat runs in one process see edits.
  delete require.cache[require.resolve(cjs)];
  const map = require(cjs);

  const themeLines = [];
  for (const [category, prefix] of Object.entries(V4_THEME_NAMESPACE)) {
    const entries = map[category];
    if (!entries) continue;
    themeLines.push(`  /* ${category} */`);
    for (const [key, value] of Object.entries(entries)) {
      themeLines.push(`  --${prefix}-${key}: ${value};`);
    }
    themeLines.push("");
  }
  // Drop the trailing blank line inside the @theme block.
  while (themeLines.at(-1) === "") themeLines.pop();

  const utilityBlocks = [];
  for (const [category, { prop, name }] of Object.entries(V4_UTILITY_CATEGORIES)) {
    const entries = map[category];
    if (!entries) continue;
    for (const [key, value] of Object.entries(entries)) {
      utilityBlocks.push(`@utility ${name(key)} {\n  ${prop}: ${value};\n}`);
    }
  }

  return [
    "/*",
    " * Tailwind v4 bridge for the `ui` token contract. Generated by `ui add tokens`",
    " * from `tokens/tailwind-tokens.cjs` — the same mapping the v3 config uses. It",
    " * re-exposes every `ui-*` utility via v4's `@theme`/`@utility`, pointing at the",
    " * CSS variables in `tokens.css`. Regenerated on re-add; edit the .cjs, not this.",
    " *",
    " * Self-contained: imports tokens.css (the primitive vars the @theme resolves",
    ' * against). Import this once, after `@import "tailwindcss";`.',
    " */",
    '@import "./tokens.css";',
    "",
    "@theme {",
    ...themeLines,
    "}",
    "",
    ...utilityBlocks,
    "",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// reading concepts
// ---------------------------------------------------------------------------

function listConceptIds() {
  return readdirSync(CONCEPTS_DIR).filter((name) =>
    statSync(join(CONCEPTS_DIR, name)).isDirectory()
  );
}

/** Pull `version` out of a concept's meta.ts without executing TS. */
function versionOf(conceptId) {
  const metaPath = join(CONCEPTS_DIR, conceptId, "meta.ts");
  if (!existsSync(metaPath)) return "0.0.0";
  const m = readFileSync(metaPath, "utf8").match(/version:\s*["']([\d.]+)["']/);
  return m ? m[1] : "0.0.0";
}

// Files that exist only for the in-repo gallery and must never be copied into
// an app (they import ../../primitives and ../../themes, which apps don't have).
const GALLERY_ONLY = new Set(["preview.tsx"]);

/** All copyable files of a concept (recursive), relative to its folder. */
function filesOf(conceptId) {
  const root = join(CONCEPTS_DIR, conceptId);
  const out = [];
  (function walk(dir) {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else {
        const rel = relative(root, full);
        if (!GALLERY_ONLY.has(rel)) out.push(rel);
      }
    }
  })(root);
  return out;
}

function requireConcept(conceptId) {
  if (!existsSync(join(CONCEPTS_DIR, conceptId))) {
    fail(
      `Unknown concept "${conceptId}".\nAvailable: ${listConceptIds().join(", ")}`
    );
  }
}

/**
 * The version recorded in an app's copy, read from a canonical file so the
 * answer doesn't depend on file iteration order. Prefers meta.ts (the file the
 * version originates from), then description.md, then any file with provenance.
 */
function copyVersionOf(conceptId, dstRoot) {
  const prefer = ["meta.ts", "description.md"];
  const files = [
    ...prefer,
    ...filesOf(conceptId).filter((f) => !prefer.includes(f)),
  ];
  for (const rel of files) {
    const p = join(dstRoot, rel);
    if (!existsSync(p)) continue;
    const v = readProvenance(readFileSync(p, "utf8"))?.version;
    if (v) return v;
  }
  return null;
}

/** Concept folders actually copied into an app (under src/ui/concepts/). */
function installedConcepts(destRoot) {
  const dir = join(destRoot, DEST_SUBPATH);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((name) =>
    statSync(join(dir, name)).isDirectory()
  );
}

const EXCEPTION_MARKER = "@ui-exception:";

/**
 * Compare a copied file against source, line by line. A copy line that differs
 * from source is a violation *unless* it carries an `@ui-exception:` marker.
 * Returns the line numbers (1-based, in the copy) of unsanctioned differences.
 */
function unsanctionedLines(srcText, copyText) {
  const src = srcText.split("\n");
  const copy = copyText.split("\n");
  const violations = [];
  const max = Math.max(src.length, copy.length);
  for (let i = 0; i < max; i++) {
    const a = src[i] ?? null;
    const b = copy[i] ?? null;
    if (a === b) continue;
    if (b !== null && b.includes(EXCEPTION_MARKER)) continue; // sanctioned
    violations.push({ line: i + 1, copy: b, source: a });
  }
  return violations;
}

// ---------------------------------------------------------------------------
// commands
// ---------------------------------------------------------------------------

/** First prose line of a description, for a one-line summary. */
function summaryOf(conceptId) {
  const md = join(CONCEPTS_DIR, conceptId, "description.md");
  if (!existsSync(md)) return "";
  for (const line of readFileSync(md, "utf8").split("\n")) {
    const t = line.trim();
    if (t && !t.startsWith("#") && !t.startsWith("-")) return t.slice(0, 100);
  }
  return "";
}

function cmdList(json) {
  const ids = listConceptIds().sort();
  if (json) {
    const rows = ids.map((id) => ({
      id,
      version: versionOf(id),
      summary: summaryOf(id),
    }));
    console.log(JSON.stringify(rows, null, 2));
    return;
  }
  const width = Math.max(...ids.map((id) => id.length));
  for (const id of ids) {
    console.log(`  ${id.padEnd(width)}  ${versionOf(id).padEnd(7)}  ${summaryOf(id)}`);
  }
}

function cmdShow(conceptId) {
  requireConcept(conceptId);
  const md = join(CONCEPTS_DIR, conceptId, "description.md");
  if (!existsSync(md)) fail(`Concept "${conceptId}" has no description.md`);
  process.stdout.write(readFileSync(md, "utf8"));
}

function cmdAdd(conceptId, destRoot) {
  requireConcept(conceptId);
  const version = versionOf(conceptId);
  const srcRoot = join(CONCEPTS_DIR, conceptId);
  const dstRoot = join(destRoot, DEST_SUBPATH, conceptId);

  for (const rel of filesOf(conceptId)) {
    const raw = portable(stripHeader(readFileSync(join(srcRoot, rel), "utf8")));
    const style = STYLE_BY_EXT[extOf(rel)] ?? "line";
    const body = header(conceptId, version, style) + raw;
    const dst = join(dstRoot, rel);
    mkdirSync(dirname(dst), { recursive: true });
    writeFileSync(dst, body);
    console.log(`  + ${relative(destRoot, dst)}`);
  }

  // The tokens concept also emits a Tailwind v4 `@theme` bridge so apps on v4
  // (which ignore the v3 tailwind-tokens.cjs) get the `ui-*` utilities.
  if (conceptId === "tokens") {
    const themePath = join(dstRoot, "theme.css");
    const body = header(conceptId, version, "block") + generateV4Theme();
    writeFileSync(themePath, body);
    console.log(`  + ${relative(destRoot, themePath)}  (v4 @theme)`);
  }

  console.log(`\nAdded ${conceptId}@${version} → ${relative(destRoot, dstRoot)}`);
}

function cmdDiff(conceptId, destRoot) {
  requireConcept(conceptId);
  const srcRoot = join(CONCEPTS_DIR, conceptId);
  const dstRoot = join(destRoot, DEST_SUBPATH, conceptId);
  if (!existsSync(dstRoot)) {
    fail(`No copy of "${conceptId}" found at ${relative(destRoot, dstRoot)}. Run: ui add ${conceptId}`);
  }

  const srcVersion = versionOf(conceptId);
  const copyVersion = copyVersionOf(conceptId, dstRoot);
  let drifted = 0;
  let behind = false;

  for (const rel of filesOf(conceptId)) {
    const srcText = portable(stripHeader(readFileSync(join(srcRoot, rel), "utf8")));
    const dstPath = join(dstRoot, rel);
    if (!existsSync(dstPath)) {
      console.log(`  ~ ${rel}  (new in source, missing in copy)`);
      drifted++;
      continue;
    }
    const dstRaw = readFileSync(dstPath, "utf8");
    if (stripHeader(dstRaw).trimEnd() !== srcText.trimEnd()) {
      console.log(`  ~ ${rel}  (content differs)`);
      drifted++;
    }
  }

  console.log("");
  if (copyVersion && copyVersion !== srcVersion) {
    behind = true;
    console.log(`Version: copy is at ${copyVersion}, source is at ${srcVersion}.`);
  } else {
    console.log(`Version: ${srcVersion} (in sync).`);
  }

  if (drifted === 0) {
    console.log("No content drift. ✅");
  } else {
    console.log(
      `\n${drifted} file(s) drifted. Decide the direction:\n` +
        `  • app improved it  → port the change back into ui's concepts/${conceptId}, bump version\n` +
        `  • ui improved it    → re-apply here (ui add ${conceptId} overwrites the copy)` +
        (behind ? "\n  • check the concept's ## Changelog before re-applying — version moved." : "")
    );
  }
}

/**
 * Overview of every concept copied into an app: its version vs. source, and
 * whether its content drifted. Answers "does anything need updating?".
 */
function cmdStatus(destRoot, json) {
  const ids = installedConcepts(destRoot).sort();
  if (ids.length === 0) {
    if (json) return console.log("[]");
    return console.log(
      `No concepts found under ${DEST_SUBPATH}. Add one: ui add <concept>`
    );
  }

  const rows = ids.map((id) => {
    const known = existsSync(join(CONCEPTS_DIR, id));
    const srcVersion = known ? versionOf(id) : null;
    const srcRoot = join(CONCEPTS_DIR, id);
    const dstRoot = join(destRoot, DEST_SUBPATH, id);

    let copyVersion = null;
    let drifted = false;
    if (known) {
      copyVersion = copyVersionOf(id, dstRoot);
      for (const rel of filesOf(id)) {
        const dstPath = join(dstRoot, rel);
        if (!existsSync(dstPath)) {
          drifted = true;
          continue;
        }
        const srcText = portable(stripHeader(readFileSync(join(srcRoot, rel), "utf8")));
        if (stripHeader(readFileSync(dstPath, "utf8")).trimEnd() !== srcText.trimEnd())
          drifted = true;
      }
    }

    let state;
    if (!known) state = "unknown"; // concept no longer exists in ui
    else if (copyVersion && copyVersion !== srcVersion) state = "outdated";
    else if (drifted) state = "drifted";
    else state = "ok";

    return { id, copyVersion, srcVersion, drifted, state };
  });

  if (json) return console.log(JSON.stringify(rows, null, 2));

  const ICON = { ok: "✅", outdated: "⬆️ ", drifted: "✱ ", unknown: "❓" };
  const width = Math.max(...ids.map((id) => id.length));
  for (const r of rows) {
    const ver =
      r.state === "unknown"
        ? `${r.copyVersion ?? "?"} (not in ui)`
        : r.state === "outdated"
          ? `${r.copyVersion ?? "?"} → ${r.srcVersion}`
          : r.srcVersion;
    const note =
      r.state === "drifted" ? "  content drift" : r.state === "outdated" ? "  update available" : "";
    console.log(`  ${ICON[r.state]} ${r.id.padEnd(width)}  ${ver}${note}`);
  }

  const outdated = rows.filter((r) => r.state === "outdated").length;
  const drifted = rows.filter((r) => r.state === "drifted").length;
  console.log("");
  if (outdated || drifted) {
    if (outdated) console.log(`${outdated} update(s) available — re-apply with: ui add <concept>`);
    if (drifted) console.log(`${drifted} drifted — inspect with: ui diff <concept>`);
  } else {
    console.log("Everything up to date. ✅");
  }
}

/**
 * Enforce that copies match source 1:1, except lines marked `@ui-exception:`.
 * Exits non-zero on any unsanctioned drift, so it can gate CI / pre-commit.
 */
function cmdCheck(conceptId, destRoot) {
  const ids = conceptId ? [conceptId] : installedConcepts(destRoot).sort();
  if (conceptId) requireConcept(conceptId);
  if (ids.length === 0) {
    console.log(`No concepts found under ${DEST_SUBPATH}. Nothing to check.`);
    return;
  }

  let totalViolations = 0;
  let sanctioned = 0;

  for (const id of ids) {
    if (!existsSync(join(CONCEPTS_DIR, id))) {
      console.log(`❓ ${id}: not present in ui — cannot verify.`);
      totalViolations++; // can't prove it's 1:1
      continue;
    }
    const srcRoot = join(CONCEPTS_DIR, id);
    const dstRoot = join(destRoot, DEST_SUBPATH, id);
    let conceptViolations = 0;

    for (const rel of filesOf(id)) {
      const srcText = portable(stripHeader(readFileSync(join(srcRoot, rel), "utf8"))).trimEnd();
      const dstPath = join(dstRoot, rel);
      if (!existsSync(dstPath)) {
        console.log(`  ✗ ${id}/${rel}  (missing in app — source has it)`);
        conceptViolations++;
        continue;
      }
      const copyText = stripHeader(readFileSync(dstPath, "utf8")).trimEnd();
      const bad = unsanctionedLines(srcText, copyText);
      sanctioned += countSanctioned(srcText, copyText);
      for (const v of bad) {
        console.log(`  ✗ ${id}/${rel}:${v.line}`);
        console.log(`      ui:  ${v.source === null ? "(no such line)" : v.source.trim()}`);
        console.log(`      app: ${v.copy === null ? "(line removed)" : v.copy.trim()}`);
      }
      conceptViolations += bad.length;
    }

    if (conceptViolations === 0) console.log(`  ✓ ${id}  matches ui 1:1`);
    totalViolations += conceptViolations;
  }

  console.log("");
  const exNote = sanctioned ? ` (${sanctioned} sanctioned exception${sanctioned === 1 ? "" : "s"} allowed)` : "";
  if (totalViolations === 0) {
    console.log(`All checked concepts match ui 1:1.${exNote} ✅`);
  } else {
    console.log(
      `${totalViolations} unsanctioned difference(s).${exNote}\n` +
        `Either re-apply (ui add <concept>) to restore 1:1, or mark the line with\n` +
        `a trailing \`${EXCEPTION_MARKER} <reason>\` comment if the deviation is intentional.`
    );
    process.exitCode = 1;
  }
}

/** Count copy lines that differ from source AND carry an exception marker. */
function countSanctioned(srcText, copyText) {
  const src = srcText.split("\n");
  const copy = copyText.split("\n");
  let n = 0;
  for (let i = 0; i < Math.max(src.length, copy.length); i++) {
    const b = copy[i] ?? null;
    if (b !== null && b !== (src[i] ?? null) && b.includes(EXCEPTION_MARKER)) n++;
  }
  return n;
}

// ---------------------------------------------------------------------------
// arg parsing
// ---------------------------------------------------------------------------

/** Remove a boolean flag from args if present, returning whether it was there. */
function pluck(args, flag) {
  const i = args.indexOf(flag);
  if (i === -1) return false;
  args.splice(i, 1);
  return true;
}

function parseDest(args) {
  const i = args.indexOf("--into");
  if (i === -1) return process.cwd();
  const dir = args[i + 1];
  if (!dir) fail("--into needs a directory");
  args.splice(i, 2);
  return resolve(dir);
}

function fail(msg) {
  console.error(`error: ${msg}`);
  process.exit(1);
}

const USAGE = `ui — registry CLI for the shared UI knowledge base

  pnpm ui list [--json]                 list concepts, versions and summaries
  pnpm ui show <concept>                print a concept's description.md
  pnpm ui add <concept> [--into DIR]    copy a concept into an app (stamps provenance)
  pnpm ui diff <concept> [--into DIR]   compare an app's copy against the source
  pnpm ui status [--into DIR] [--json]  which copied concepts are outdated/drifted
  pnpm ui check [concept] [--into DIR]  enforce copies match ui 1:1 (exits non-zero)

--into defaults to the current directory (run it from inside the consuming app).
A line ending in \`@ui-exception: <reason>\` is allowed to differ in \`check\`.`;

function main() {
  const argv = process.argv.slice(2);
  const cmd = argv.shift();
  const json = pluck(argv, "--json");
  const dest = parseDest(argv);
  const [concept] = argv;

  switch (cmd) {
    case "list":
      return cmdList(json);
    case "show":
      if (!concept) fail("usage: ui show <concept>");
      return cmdShow(concept);
    case "add":
      if (!concept) fail("usage: ui add <concept> [--into DIR]");
      return cmdAdd(concept, dest);
    case "diff":
      if (!concept) fail("usage: ui diff <concept> [--into DIR]");
      return cmdDiff(concept, dest);
    case "status":
    case "outdated":
      return cmdStatus(dest, json);
    case "check":
      return cmdCheck(concept, dest); // concept optional → checks all
    case "-h":
    case "--help":
    case undefined:
      return console.log(USAGE);
    default:
      fail(`unknown command "${cmd}"\n\n${USAGE}`);
  }
}

main();
