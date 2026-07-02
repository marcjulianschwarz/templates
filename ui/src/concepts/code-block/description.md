# Code Block

A monospace code block with an optional copy button and optional lightweight syntax highlighting.

- Highlighting is opt-in
  - `highlight={false}` by default renders plain monospace; `highlight` turns on a small, dependency-free tokenizer.
- Dependency-free highlighter
  - A tiny tokenizer colors comments, strings, numbers and a JS/TS-ish keyword set using theme tokens (accent/success/info/muted), so colors reskin with the theme. Not a full parser — swap in Prism/Shiki behind the same props for real grammars.
- Icon copy button
  - `copyable` (default on) floats an icon-only button in the top-right; writes the raw code to the clipboard and flips to a "Copied" check for ~1.5s. Fails silently in insecure/blocked contexts.
- Optional language header
  - `language` shows an info label; the header only renders when `language` is set. The copy button is independent of it.
- Token-driven: surface, border, radius, mono font and spacing all pull from tokens.

## Why it feels good

Off by default, it's a clean monospace well; flip highlighting on and code becomes scannable without shipping a heavy grammar library. The copy button gives instant, obvious feedback, and every color tracks the active theme.

## Changelog

- 0.2.0 — Copy is now an icon-only button floated top-right; header renders only when `language` is set.
- 0.1.0 — Initial code block: optional token highlighting, copy button with copied state, optional language header.
