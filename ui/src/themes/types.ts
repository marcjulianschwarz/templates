/**
 * Three-layer theme model.
 *
 *   1. tokens   — value layer. A flat map of CSS-variable values (color, radius,
 *                 shadow, spacing, motion). Setting these on a wrapper element
 *                 restyles EVERY concept at once, because concepts are
 *                 styled through these variables. Implemented today.
 *
 *   2. variants — discrete per-component looks, expressed as component props
 *                 (e.g. <Button variant="..."/>). Lives in the components, not here.
 *
 *   3. recipes  — RESERVED. Structural/behavioral choices a theme can express that
 *                 values can't (e.g. modal "slide" vs "fade", switch vs checkbox).
 *                 A concept MAY read its recipe via `useRecipe(conceptId)`; concepts
 *                 that ignore it render normally. Optional, so themes stay simple.
 */

/** Keys of a token set. Mirrors the CSS variables in styles/tokens.css. */
export type TokenName =
  // backgrounds
  | "primary-background-color"
  | "primary-background-color-light"
  | "secondary-background-color"
  | "hover-state-background-color"
  | "active-state-background-color"
  // foreground / text
  | "font-color-1"
  | "font-color-2"
  | "danger-font-color"
  | "success-font-color"
  | "warning-font-color"
  // borders
  | "border-color-1"
  | "border-color-2"
  // accents
  | "highlight-color"
  | "highlight-color-soft"
  | "danger-background-color"
  | "success-background-color"
  // typography
  | "font-sans"
  | "font-mono"
  | "font-size-s"
  | "font-size-m"
  | "font-size-l"
  | "font-size-xl"
  // spacing
  | "space-xs"
  | "space-s"
  | "space-n"
  | "space-m"
  | "space-l"
  | "space-xl"
  // radii
  | "border-radius-s"
  | "border-radius-n"
  // elevation
  | "shadow-normal"
  | "shadow-high"
  // motion
  | "duration-fast"
  | "duration-base"
  | "ease-out"
  | "focus-ring";

export type TokenSet = Record<TokenName, string>;

/** A recipe is a free-form map of slot -> choice, namespaced per concept. */
export type Recipes = Record<string, Record<string, string>>;

export interface Theme {
  name: string;
  /**
   * Token overrides, layered on the base theme. Specify only what differs —
   * anything omitted falls back to the base (see themes/base.ts). Both schemes
   * are optional; omit `dark` to reuse the base dark values.
   */
  tokens?: {
    light?: Partial<TokenSet>;
    dark?: Partial<TokenSet>;
  };
  /** Reserved structural layer. Optional — most themes won't set it. */
  recipes?: Recipes;
}

/** A fully-resolved theme (base merged with overrides). Used at runtime. */
export interface ResolvedTheme {
  id: string;
  name: string;
  tokens: { light: TokenSet; dark: TokenSet };
  recipes: Recipes;
}
