import { useEffect, useState } from "react";
// The default theme (tokens.css) is imported statically in main.tsx and owns
// @tailwind + the reset + base :root tokens. Each *alternate* theme is a
// variables-only CSS file scoped to :root[data-theme="<id>"]. Its <link> is
// loaded eagerly; activation is just setting data-theme on <html>, so the
// scoped rules win over the base :root regardless of load order. Pure CSS swap.
import "./concepts/tokens/tokens-ayu.css";
import "./concepts/tokens/tokens-forest.css";
import "./concepts/tokens/tokens-black.css";

const THEMES = [
  { id: "default", label: "Default" },
  { id: "ayu", label: "Ayu" },
  { id: "forest", label: "Forest" },
  { id: "black", label: "Black" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

/** Floating theme switcher — flips [data-theme] on <html> to swap token sets. */
export function CssThemeSwitcher() {
  const [active, setActive] = useState<ThemeId>("default");

  useEffect(() => {
    if (active === "default") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = active;
    }
  }, [active]);

  return (
    <div className="fixed bottom-ui-m right-ui-m z-50 flex gap-ui-xs rounded-ui-n border border-ui-border bg-ui-surface-raised p-ui-xs shadow-ui-high">
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => setActive(t.id)}
          className={`rounded-ui-s px-ui-s py-ui-xs text-ui-s font-ui-semibold transition-colors duration-ui-fast ${
            t.id === active
              ? "bg-ui-accent text-ui-on-accent"
              : "text-ui-secondary hover:bg-ui-surface-hover hover:text-ui-primary"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
