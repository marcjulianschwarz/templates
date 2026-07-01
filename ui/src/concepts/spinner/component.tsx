import { Loader2 } from "lucide-react";

export type SpinnerSize = "s" | "m" | "l";
export type SpinnerSpeed = "fast" | "extra-fast" | "ultra-fast";

const sizeClass: Record<SpinnerSize, string> = {
  s: "h-4 w-4",
  m: "h-6 w-6",
  l: "h-9 w-9",
};

const speedClass: Record<SpinnerSpeed, string> = {
  fast: "animate-spin-fast",
  "extra-fast": "animate-spin-extra-fast",
  "ultra-fast": "animate-spin-ultra-fast",
};

export interface SpinnerProps {
  size?: SpinnerSize;
  speed?: SpinnerSpeed;
  className?: string;
}

/**
 * A fast, token-colored loading indicator. Wraps lucide's Loader2. Speed is
 * configurable (fast/extra-fast/ultra-fast) — all faster than Tailwind's 1s
 * default, because a slow spinner reads as broken. Defaults to the accent
 * color; pass a `text-*` class to recolor (e.g. text-ui-on-accent on a button).
 */
export function Spinner({
  size = "m",
  speed = "fast",
  className = "",
}: SpinnerProps) {
  return (
    <Loader2
      role="status"
      aria-label="Loading"
      className={`text-ui-accent ${speedClass[speed]} ${sizeClass[size]} ${className}`}
    />
  );
}
