import type { Theme, ResolvedTheme } from "./types";
import { baseLight, baseDark } from "./base";

/**
 * Themes are just files: drop a `*.ts` in `themes/list/` that default-exports a
 * `Theme`, and it's auto-discovered here. A theme only specifies the tokens it
 * overrides; the rest fall back to the base.
 */
const modules = import.meta.glob("./list/*.ts", { eager: true }) as Record<
  string,
  { default: Theme }
>;

function idFromPath(path: string): string {
  // "./list/editorial.ts" -> "editorial"
  return path.split("/").pop()!.replace(/\.ts$/, "");
}

function resolve(id: string, theme: Theme): ResolvedTheme {
  return {
    id,
    name: theme.name,
    tokens: {
      light: { ...baseLight, ...theme.tokens?.light },
      dark: { ...baseDark, ...theme.tokens?.dark },
    },
    recipes: theme.recipes ?? {},
  };
}

export const themes: ResolvedTheme[] = Object.entries(modules)
  .map(([path, mod]) => resolve(idFromPath(path), mod.default))
  .sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_THEME_ID = themes[0]?.id ?? "default";
