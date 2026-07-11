# Textarea

A token-driven multiline text field that bundles label, hint and error into one control.

- Composed field: optional `label`, `hint` and `error` render around a real `<textarea>`.
- States are visually distinct:
  - default: subtle border, sunken fill
  - hover: stronger border
  - focus: accent border + surface lifts from sunken to raised
  - error: danger border, danger-colored message replaces the hint
  - disabled: dimmed and inert
- Sized for multiline: defaults to `rows={4}`, a comfortable `min-height`, and `resize-y` so users can grow it vertically without breaking layout.
- Accessible by default:
  - `label` wired to the textarea via `htmlFor`/`id` (auto-generated with `useId`).
  - `aria-invalid` set on error, `aria-describedby` points at the hint or error text.
- It's a real `<textarea>`. Spreads `TextareaHTMLAttributes` and forwards a `ref`, so `value`, `onChange`, `rows`, `name`, `maxLength` etc. all pass through natively.

## Why it feels good

Mirrors the Input control so forms stay consistent between single- and multi-line fields. `resize-y` only lets it grow vertically, keeping the form's horizontal rhythm intact, and error state recolors the border and swaps the hint in place — no layout shift.
