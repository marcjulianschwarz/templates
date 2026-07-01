# Input

A token-driven text field that bundles label, hint and error into one control.

- Composed field: optional `label`, `hint` and `error` render around a real `<input>`.
- States are visually distinct:
  - default: subtle border, sunken fill
  - hover: stronger border
  - focus: accent border + surface lifts from sunken to raised
  - error: danger border, danger-colored message replaces the hint
  - disabled: dimmed and inert
- Accessible by default:
  - `label` wired to the input via `htmlFor`/`id` (auto-generated with `useId`).
  - `aria-invalid` set on error, `aria-describedby` points at the hint or error text.
- It's a real `<input>`. Spreads `InputHTMLAttributes` and forwards a `ref`, so `value`, `onChange`, `type`, `name`, `aria-*` etc. all pass through natively.

## Why it feels good

The field carries its own label and message, so forms stay consistent without wrapper boilerplate. Focus lifting the surface from sunken to raised gives a clear "this is where you are" cue, and error state recolors the border and swaps the hint in place — no layout shift.
