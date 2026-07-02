# Popover

A trigger that pops out an arbitrary, self-sizing panel right where you click. Like a dropdown menu, but the content is anything — forms, filters, pickers, profile cards — not a fixed list of rows.

- Holds any content
  - `PopoverContent` renders its children as-is; no item/row API to fight.
- Self-sizing
  - Width is intrinsic (`w-max`) so it hugs the content, capped at `min(90vw, 24rem)`. Pin an exact size with `className` (e.g. `w-72`).
- Alignment
  - `align="start" | "center" | "end"` positions the panel against the trigger edge.
- Controlled or uncontrolled
  - `defaultOpen` for simple use; pass `open` + `onOpenChange` to drive it.
- Dismissal built in
  - Closes on Escape and outside pointer-down. Focus moves into the panel on open and returns to the trigger on close.
- Accessible
  - Trigger is a real `<button>` with `aria-haspopup="dialog"` / `aria-expanded` / `aria-controls`; the panel is `role="dialog"`.
- Token-driven: border, surface, radius, shadow, spacing and the pop animation all come from tokens, so it reskins with the theme.

## Why it feels good

It opens exactly where you click and is only as big as it needs to be, so options feel local and unobtrusive. Because the body is free-form, one primitive covers menus, mini-forms and rich cards without bespoke components.

## Changelog

- 0.1.0 — Initial popover: composable trigger/content, self-sizing panel, start/center/end align, controlled/uncontrolled, Escape + outside-click dismissal.
