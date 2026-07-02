# Expander

A single collapsible disclosure: a header row that toggles a region of content.

- Controlled or uncontrolled
  - `defaultOpen` for the simple case; pass `open` + `onOpenChange` to drive it externally.
- Height animates without measuring
  - Uses a `grid-template-rows: 0fr → 1fr` transition, so it collapses/expands smoothly at any content height — no `ResizeObserver` or fixed max-height.
- Chevron rotates to signal state
  - A single `ChevronDown` rotates 180° when open, tied to the same duration token.
- Accessible
  - Trigger is a real `<button>` with `aria-expanded` / `aria-controls`; the panel is a `role="region"` labelled by the trigger.
- `disabled` reads as inert and can't toggle.
- Token-driven: borders, surfaces, radius, and motion all pull from tokens, so it reskins with the theme.

## Why it feels good

The rotating chevron plus a smooth, jump-free height animation makes state changes legible and calm. Because it needs no height measurement, it stays reliable with dynamic content.

## Changelog

- 0.1.0 — Initial expander: controlled/uncontrolled, grid-rows height animation, rotating chevron, `disabled`.
