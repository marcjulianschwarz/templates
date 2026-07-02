# Button

The styling is token-driven and swappable.

- Variants to encode intent:
  - `default`
  - `primary`
  - `ghost` -> secondary/dismiss actions
  - `danger` -> destructive actions

- `leftIcon` / `rightIcon` slots
  - Icons sit in `shrink-0` wrappers, separated from the label by the existing `gap`. Icon-only works too (pass an icon + `aria-label`, no children).
- Tactile press
  - `active:translate-y-px` plus a shadow drop on press gives a physical "click" feeling. Transitions are fast (`duration-fast`) so it stays snappy.
- Hover lifts the button
- Disabled button can't be clicked and clearly reads as inert.
- It's a real `<button>` element. Spreads `ButtonHTMLAttributes`, so `onClick`, `type`, `aria-*`, etc. all pass through and keyboard/focus behavior is native.

## Why it feels good

The press-down + hover-lift pair gives every click physical feedback without animation that gets in the way. Because intent is carried by the variant, a UI built from these buttons stays legible: you can tell what's safe and what's destructive at a glance.

## Changelog

- 0.2.0 — Added `leftIcon` / `rightIcon` slots (supports icon-only with `aria-label`).
- 0.1.0 — Initial button with `default`/`primary`/`ghost`/`danger` variants and tactile press.
