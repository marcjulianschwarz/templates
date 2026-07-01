import type { TokenSet } from "./types";

// The base token values, lifted from styles/tokens.css. Every theme is layered
// on top of these — a theme file only specifies the tokens it changes.

const scale = {
  "font-sans":
    '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  "font-mono":
    'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
  "font-size-s": "0.8rem",
  "font-size-m": "1rem",
  "font-size-l": "1.2rem",
  "font-size-xl": "2rem",
  "space-xs": "0.2rem",
  "space-s": "0.5rem",
  "space-n": "0.8rem",
  "space-m": "1rem",
  "space-l": "2rem",
  "space-xl": "4rem",
  "border-radius-s": "0.3rem",
  "border-radius-n": "0.7rem",
  "duration-fast": "120ms",
  "duration-base": "180ms",
  "ease-out": "cubic-bezier(0.2, 0.7, 0.2, 1)",
} as const;

export const baseLight: TokenSet = {
  ...scale,
  "primary-background-color": "rgb(252, 252, 251)",
  "primary-background-color-light": "rgb(255, 255, 255)",
  "secondary-background-color": "rgb(243, 243, 242)",
  "hover-state-background-color": "rgb(232, 232, 230)",
  "active-state-background-color": "rgb(212, 212, 210)",
  "font-color-1": "rgb(28, 28, 30)",
  "font-color-2": "rgb(118, 118, 122)",
  "danger-font-color": "rgb(220, 70, 70)",
  "success-font-color": "rgb(46, 138, 74)",
  "warning-font-color": "rgb(180, 130, 20)",
  "border-color-1": "rgb(225, 225, 222)",
  "border-color-2": "rgb(180, 180, 178)",
  "highlight-color": "#6559ed",
  "highlight-color-soft": "rgba(101, 89, 237, 0.12)",
  "danger-background-color": "rgb(255, 224, 224)",
  "success-background-color": "rgb(225, 248, 218)",
  "shadow-normal": "0 1px 2px rgba(0, 0, 0, 0.04), 0 2px 8px rgba(0, 0, 0, 0.04)",
  "shadow-high": "0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.06)",
  "focus-ring": "0 0 0 3px var(--highlight-color-soft)",
};

export const baseDark: TokenSet = {
  ...scale,
  "primary-background-color": "rgb(22, 22, 23)",
  "primary-background-color-light": "rgb(30, 30, 32)",
  "secondary-background-color": "rgb(48, 48, 50)",
  "hover-state-background-color": "rgb(62, 62, 64)",
  "active-state-background-color": "rgb(86, 86, 88)",
  "font-color-1": "rgb(232, 232, 234)",
  "font-color-2": "rgb(140, 140, 144)",
  "danger-font-color": "rgb(238, 100, 100)",
  "success-font-color": "rgb(120, 208, 140)",
  "warning-font-color": "rgb(228, 188, 90)",
  "border-color-1": "rgb(58, 58, 60)",
  "border-color-2": "rgb(90, 90, 92)",
  "highlight-color": "#8079ff",
  "highlight-color-soft": "rgba(128, 121, 255, 0.18)",
  "danger-background-color": "rgb(104, 42, 42)",
  "success-background-color": "rgb(70, 118, 56)",
  "shadow-normal": "0 1px 2px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)",
  "shadow-high": "0 8px 24px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.4)",
  "focus-ring": "0 0 0 3px var(--highlight-color-soft)",
};
