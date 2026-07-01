import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ResolvedTheme, TokenSet } from "./types";
import { themes, DEFAULT_THEME_ID } from "./registry";

type Scheme = "light" | "dark";

interface ThemeContextValue {
  themes: ResolvedTheme[];
  activeTheme: ResolvedTheme;
  scheme: Scheme;
  setActiveId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function useSystemScheme(): Scheme {
  const [scheme, setScheme] = useState<Scheme>(() =>
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) =>
      setScheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return scheme;
}

function tokensToStyle(tokens: TokenSet): Record<string, string> {
  const style: Record<string, string> = {};
  for (const [name, value] of Object.entries(tokens)) {
    style[`--${name}`] = value;
  }
  return style;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState(DEFAULT_THEME_ID);
  const scheme = useSystemScheme();

  const activeTheme = useMemo(
    () => themes.find((t) => t.id === activeId) ?? themes[0],
    [activeId],
  );

  const style = tokensToStyle(activeTheme.tokens[scheme]);

  const value: ThemeContextValue = {
    themes,
    activeTheme,
    scheme,
    setActiveId,
  };

  return (
    <ThemeContext.Provider value={value}>
      {/* Token variables are scoped to this wrapper, so the whole app —
          every concept and primitive — restyles when the theme changes. */}
      <div style={style} className="contents">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}

/**
 * Read a concept's recipe (the reserved structural layer). A concept calls
 * `useRecipe("modal")` and reads e.g. `recipe.enter`. Falls back to {} so
 * concepts without a recipe just render their default.
 */
export function useRecipe(conceptId: string): Record<string, string> {
  const { activeTheme } = useTheme();
  return activeTheme.recipes[conceptId] ?? {};
}
