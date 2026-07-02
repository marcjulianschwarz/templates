# File Upload

A drag-and-drop upload area with a browse button inside.

- Drag, drop, or click
  - Drag files over the zone to highlight it; drop to add them. The whole zone is also clickable, and there's an explicit **Browse files** button inside for discoverability.
- Emits `File[]`
  - `onFiles` receives a plain array (from drop or the picker); the parent owns the list/UI. No internal file state to fight.
- Native passthrough
  - `accept` and `multiple` map straight to a visually-hidden `<input type="file">`, so filtering and multi-select are the platform's, not reimplemented.
- Re-pick the same file
  - The input value resets after each change, so choosing the same file twice still fires.
- `hasFiles` prop
  - When files already exist, the default copy switches to "Drag & drop to add more" / "Add more files" so the zone reads right after the first upload. Overridden by an explicit `label`.
- Accessible
  - `role="button"` + `tabIndex` make the zone keyboard-operable (Enter/Space open the picker); the real input stays in the DOM for form/AT compatibility. `disabled` reads as inert.
- Token-driven: border, dashed outline, accent drag state, surfaces and spacing all pull from tokens.

## Why it feels good

Two obvious paths — drag-drop for power users, a clear button for everyone else — with an accent-colored highlight that confirms the drop target the instant you drag over it.

## Changelog

- 0.2.0 — Added `hasFiles` to switch the default label/button copy to an "add more" phrasing once files exist.
- 0.1.3 — Added visual hierarchy: icon now sits in a rounded tile (fills accent on drag), primary-weight label, muted hint — three distinct tiers instead of a flat gray stack.
- 0.1.2 — More breathing room between the icon, label and button.
- 0.1.1 — Toned down to match library density: hairline dashed border (was 2px), tighter padding, calmer muted/secondary label and smaller icon.
- 0.1.0 — Initial upload area: drag-and-drop + browse button, `onFiles` callback, `accept`/`multiple` passthrough, drag highlight, keyboard + disabled support.
