import type { Theme } from "../types";

// Warm, serif, sharp corners, flat shadows. Only the tokens that differ from
// the base are listed — everything else is inherited.
const theme: Theme = {
  name: "Editorial",
  tokens: {
    light: {
      "border-radius-s": "0.15rem",
      "border-radius-n": "0.2rem",
      "font-sans": 'Georgia, "Times New Roman", serif',
      "primary-background-color": "rgb(250, 247, 240)",
      "primary-background-color-light": "rgb(255, 253, 248)",
      "secondary-background-color": "rgb(242, 238, 229)",
      "hover-state-background-color": "rgb(234, 229, 218)",
      "active-state-background-color": "rgb(220, 214, 200)",
      "font-color-1": "rgb(38, 34, 28)",
      "font-color-2": "rgb(124, 116, 102)",
      "border-color-1": "rgb(224, 217, 203)",
      "border-color-2": "rgb(180, 170, 150)",
      "highlight-color": "#b5430f",
      "highlight-color-soft": "rgba(181, 67, 15, 0.12)",
      "shadow-normal": "0 1px 0 rgba(0, 0, 0, 0.06)",
      "shadow-high": "0 2px 0 rgba(0, 0, 0, 0.08)",
    },
    dark: {
      "border-radius-s": "0.15rem",
      "border-radius-n": "0.2rem",
      "font-sans": 'Georgia, "Times New Roman", serif',
      "primary-background-color": "rgb(26, 23, 20)",
      "primary-background-color-light": "rgb(33, 29, 25)",
      "secondary-background-color": "rgb(46, 41, 35)",
      "highlight-color": "#e0762f",
      "highlight-color-soft": "rgba(224, 118, 47, 0.18)",
      "shadow-normal": "0 1px 0 rgba(0, 0, 0, 0.4)",
      "shadow-high": "0 2px 0 rgba(0, 0, 0, 0.5)",
    },
  },
  // Reserved structural layer: this theme prefers a fade-in modal with its
  // title and actions in separated bars.
  recipes: { modal: { enter: "fade", layout: "bar" } },
};

export default theme;
