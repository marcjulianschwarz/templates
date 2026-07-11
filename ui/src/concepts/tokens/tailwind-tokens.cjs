// The token → Tailwind-utility mapping. This is the *contract* half of the
// tokens concept: it must match the `--…` variables declared in tokens.css.
// Spread it into your app's tailwind.config.js `theme.extend`:
//
//   const tokens = require("./src/ui/concepts/tokens/tailwind-tokens.cjs");
//   export default { theme: { extend: { ...tokens } } };
//
// Color utilities are namespaced with a `ui-` prefix (bg-ui-accent,
// text-ui-danger, border-ui-strong) so they never collide with Tailwind's
// built-in scales or a consuming app's config. Only *semantic* (Tier 2)
// tokens are exposed — the raw primitive scales (--ui-red-500, --ui-gray-100, …)
// are intentionally not utilities, so components consume roles, not the
// palette. Keep the names identical to ui; change only *values* in tokens.css.
module.exports = {
  colors: {
    // Surfaces — bg-ui-surface-*
    "ui-surface-base": "var(--ui-surface-base)",
    "ui-surface-raised": "var(--ui-surface-raised)",
    "ui-surface-sunken": "var(--ui-surface-sunken)",
    "ui-surface-hover": "var(--ui-surface-hover)",
    "ui-surface-active": "var(--ui-surface-active)",
    "ui-surface-disabled": "var(--ui-surface-disabled)",

    // Text — text-ui-*
    "ui-primary": "var(--ui-color-text-primary)",
    "ui-secondary": "var(--ui-color-text-secondary)",
    "ui-muted": "var(--ui-color-text-muted)",
    "ui-inverse": "var(--ui-color-text-inverse)",
    "ui-link": "var(--ui-color-text-link)",
    "ui-on-accent": "var(--ui-color-text-on-accent)",

    // Accent — bg-ui-accent / text-ui-accent / border-ui-accent
    "ui-accent": "var(--ui-color-accent)",
    "ui-accent-strong": "var(--ui-color-accent-strong)",
    "ui-accent-soft": "var(--ui-color-accent-soft)",

    // Status — foreground / soft bg / border / solid fill / on-fill text
    "ui-danger": "var(--ui-color-danger)",
    "ui-danger-bg": "var(--ui-color-danger-bg)",
    "ui-danger-border": "var(--ui-color-danger-border)",
    "ui-danger-solid": "var(--ui-color-danger-solid)",
    "ui-danger-on": "var(--ui-color-danger-on)",

    "ui-success": "var(--ui-color-success)",
    "ui-success-bg": "var(--ui-color-success-bg)",
    "ui-success-border": "var(--ui-color-success-border)",
    "ui-success-solid": "var(--ui-color-success-solid)",
    "ui-success-on": "var(--ui-color-success-on)",

    "ui-warning": "var(--ui-color-warning)",
    "ui-warning-bg": "var(--ui-color-warning-bg)",
    "ui-warning-border": "var(--ui-color-warning-border)",
    "ui-warning-solid": "var(--ui-color-warning-solid)",
    "ui-warning-on": "var(--ui-color-warning-on)",

    "ui-info": "var(--ui-color-info)",
    "ui-info-bg": "var(--ui-color-info-bg)",
    "ui-info-border": "var(--ui-color-info-border)",
    "ui-info-solid": "var(--ui-color-info-solid)",
    "ui-info-on": "var(--ui-color-info-on)",

    // Overlay — bg-ui-overlay (scrim behind modals/drawers)
    "ui-overlay": "var(--ui-color-overlay)",

    // Borders — border-ui-*
    "ui-border-subtle": "var(--ui-color-border-subtle)",
    "ui-border": "var(--ui-color-border)",
    "ui-border-strong": "var(--ui-color-border-strong)",
    "ui-border-focus": "var(--ui-color-border-focus)",
  },
  fontFamily: {
    "ui-sans": "var(--ui-font-sans)",
    "ui-mono": "var(--ui-font-mono)",
  },
  fontSize: {
    "ui-s": "var(--ui-font-size-s)",
    "ui-m": "var(--ui-font-size-m)",
    "ui-l": "var(--ui-font-size-l)",
    "ui-xl": "var(--ui-font-size-xl)",
  },
  fontWeight: {
    "ui-normal": "var(--ui-font-weight-normal)",
    "ui-medium": "var(--ui-font-weight-medium)",
    "ui-semibold": "var(--ui-font-weight-semibold)",
    "ui-bold": "var(--ui-font-weight-bold)",
  },
  lineHeight: {
    "ui-tight": "var(--ui-leading-tight)",
    "ui-snug": "var(--ui-leading-snug)",
    "ui-normal": "var(--ui-leading-normal)",
  },
  letterSpacing: {
    "ui-tight": "var(--ui-tracking-tight)",
    "ui-normal": "var(--ui-tracking-normal)",
    "ui-wide": "var(--ui-tracking-wide)",
  },
  spacing: {
    "ui-xs": "var(--ui-space-xs)",
    "ui-s": "var(--ui-space-s)",
    "ui-n": "var(--ui-space-n)",
    "ui-m": "var(--ui-space-m)",
    "ui-l": "var(--ui-space-l)",
    "ui-xl": "var(--ui-space-xl)",
  },
  borderRadius: {
    "ui-s": "var(--ui-border-radius-s)",
    "ui-n": "var(--ui-border-radius-n)",
  },
  // Themeable border widths. `border-ui` is the default control/card outline;
  // `border-ui-thick` for emphasis. Use these instead of Tailwind's fixed
  // `border` so a theme can go hairline, heavy, or borderless.
  borderWidth: {
    ui: "var(--ui-border-width)",
    "ui-thick": "var(--ui-border-width-thick)",
  },
  boxShadow: {
    "ui-normal": "var(--ui-shadow-normal)",
    "ui-high": "var(--ui-shadow-high)",
    "ui-focus": "var(--ui-focus-ring)",
  },
  transitionDuration: {
    "ui-fast": "var(--ui-duration-fast)",
    "ui-base": "var(--ui-duration-base)",
    "ui-spin": "var(--ui-duration-spin)",
    "ui-spin-fast": "var(--ui-duration-spin-fast)",
    "ui-spin-faster": "var(--ui-duration-spin-faster)",
  },
  transitionTimingFunction: {
    "ui-out": "var(--ui-ease-out)",
  },
};
