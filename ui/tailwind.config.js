// The token → utility mapping lives with the tokens concept so it's copyable
// and stays the single source of truth (the gallery and apps share it).
import tokens from "./src/concepts/tokens/tailwind-tokens.cjs";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Token contract (colors, type, spacing, radius, shadow, motion easings).
      ...tokens,
      // Concept-specific keyframes/animations stay here for now.
      keyframes: {
        "modal-slide": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "modal-fade": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        // Springy scale "pop" — the panel overshoots full size then settles.
        "modal-pop": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "backdrop-fade": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 90%": { transform: "translateX(-2px)" },
          "20%, 80%": { transform: "translateX(4px)" },
          "30%, 50%, 70%": { transform: "translateX(-6px)" },
          "40%, 60%": { transform: "translateX(6px)" },
        },
      },
      animation: {
        "modal-slide": "modal-slide var(--ui-duration-base) var(--ui-ease-out)",
        "modal-fade": "modal-fade var(--ui-duration-base) var(--ui-ease-out)",
        // Spring overshoot easing gives the "pop" its bounce.
        "modal-pop": "modal-pop 220ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        "backdrop-fade": "backdrop-fade 120ms ease",
        // Spinner speeds — driven by the --ui-duration-spin* tokens.
        "spin-fast": "spin var(--ui-duration-spin) linear infinite",
        "spin-extra-fast": "spin var(--ui-duration-spin-fast) linear infinite",
        "spin-ultra-fast": "spin var(--ui-duration-spin-faster) linear infinite",
        shake: "shake 0.45s cubic-bezier(0.36, 0.07, 0.19, 0.97)",
      },
    },
  },
  plugins: [],
};
