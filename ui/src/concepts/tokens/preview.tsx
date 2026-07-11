/**
 * Gallery demo for the design tokens. Reads *every* `--*` custom property off
 * the live `:root` at runtime (so it never drifts from `tokens.css`), then
 * renders each token the way you'd actually want to judge it: colors as large
 * swatches, type sizes as real text, spacing as sized blocks, radius/shadow on
 * real boxes, motion as a moving sample. The real artifact is `tokens.css`
 * (+ the Tailwind mapping); this is just a live, visual mirror of it.
 */
import { useEffect, useState } from "react";

type Token = { name: string; value: string };

const STATUSES = ["danger", "success", "warning", "info"] as const;

/** Pull all custom properties declared on document styles, resolved. */
function readTokens(): Token[] {
  const names = new Set<string>();
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // cross-origin sheet — skip
    }
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText.includes(":root")) {
        for (const prop of Array.from(rule.style)) {
          if (prop.startsWith("--")) names.add(prop);
        }
      }
    }
  }
  const root = getComputedStyle(document.documentElement);
  return Array.from(names).map((name) => ({
    name,
    value: root.getPropertyValue(name).trim(),
  }));
}

function isColor(value: string): boolean {
  if (!value) return false;
  const probe = new Option().style;
  probe.color = "";
  probe.color = value;
  return probe.color !== "";
}

function useTokens(): Token[] {
  const [tokens, setTokens] = useState<Token[]>([]);
  useEffect(() => {
    const update = () => setTokens(readTokens());
    update();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return tokens;
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-ui-s">
      <h3 className="text-ui-s font-ui-semibold uppercase tracking-ui-wide text-ui-secondary">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Strip the leading `--ui-` and an optional category prefix for a short label. */
function shortName(name: string, prefix?: string): string {
  let n = name.replace(/^--(ui-)?/, "");
  if (prefix && n.startsWith(prefix)) n = n.slice(prefix.length);
  n = n.replace(/^-/, ""); // drop a dash left behind by the prefix
  return n || "base"; // the bare group token (e.g. --ui-color-success)
}

function ColorSwatch({ token, prefix }: { token: Token; prefix?: string }) {
  // Text/on-fill tokens render as a sample glyph (a plain fill would hide
  // light/inverse text against the page); everything else is a fill.
  const isText =
    token.name.startsWith("--ui-color-text") || /-on$/.test(token.name);
  // Tokens meant to sit on a colored/dark fill need that fill as a backdrop,
  // or they vanish (e.g. white `on-accent` on a white surface).
  const onAccent = /on-accent$/.test(token.name);
  const onInverse = /text-inverse$/.test(token.name);
  const textBg = onAccent
    ? "var(--ui-color-accent)"
    : onInverse
      ? "var(--ui-color-text-primary)"
      : "var(--ui-surface-raised)";
  return (
    <div className="flex w-24 flex-col gap-ui-xs">
      <div
        className="flex h-10 items-center justify-center rounded-ui-n"
        style={{
          border: "1px solid var(--ui-color-border)",
          background: isText ? textBg : `var(${token.name})`,
          color: isText ? `var(${token.name})` : undefined,
        }}
      >
        {isText && <span className="text-ui-l font-ui-semibold">Aa</span>}
      </div>
      <code
        className="truncate text-ui-s"
        style={{ color: "var(--ui-color-text-primary)" }}
      >
        {shortName(token.name, prefix)}
      </code>
    </div>
  );
}

export default function TokensPreview() {
  const tokens = useTokens();

  const colors = tokens.filter((t) => isColor(t.value));

  // Split colors into primitive scales (--<scale>-<step>) and everything else.
  const SCALES = ["brand", "red", "green", "blue", "yellow", "orange", "gray"];
  const scaleOf = (name: string) =>
    SCALES.find((s) => new RegExp(`^--ui-${s}-\\d`).test(name));
  const scaleGroups = SCALES.map((scale) => ({
    scale,
    tokens: colors
      .filter((t) => scaleOf(t.name) === scale)
      .sort(
        (a, b) => Number(a.name.match(/\d+/)?.[0]) - Number(b.name.match(/\d+/)?.[0]),
      ),
  })).filter((g) => g.tokens.length > 0);
  const semanticColors = colors.filter((t) => !scaleOf(t.name));

  // Group the semantic colors by role. `prefix` is stripped from each
  // swatch caption so only the distinguishing suffix shows (e.g. inside
  // "Success", --ui-color-success-bg → "bg").
  const SEMANTIC_GROUPS: {
    label: string;
    prefix: string;
    match: (n: string) => boolean;
  }[] = [
    { label: "Surfaces", prefix: "surface-", match: (n) => n.startsWith("--ui-surface-") },
    { label: "Text", prefix: "color-text-", match: (n) => n.startsWith("--ui-color-text") },
    { label: "Accent", prefix: "color-accent", match: (n) => n.startsWith("--ui-color-accent") },
    { label: "Danger", prefix: "color-danger", match: (n) => /^--ui-color-danger/.test(n) },
    { label: "Success", prefix: "color-success", match: (n) => /^--ui-color-success/.test(n) },
    { label: "Warning", prefix: "color-warning", match: (n) => /^--ui-color-warning/.test(n) },
    { label: "Info", prefix: "color-info", match: (n) => /^--ui-color-info/.test(n) },
    {
      label: "Border",
      prefix: "color-border",
      match: (n) => /^--ui-color-border/.test(n) && !/-on$/.test(n),
    },
  ];
  const semanticGroups = SEMANTIC_GROUPS.map((g) => ({
    label: g.label,
    prefix: g.prefix,
    tokens: semanticColors.filter((t) => g.match(t.name)),
  })).filter((g) => g.tokens.length > 0);
  // Anything not caught by a group above.
  const matchedSemantic = new Set(
    semanticGroups.flatMap((g) => g.tokens.map((t) => t.name)),
  );
  const otherSemantic = semanticColors.filter((t) => !matchedSemantic.has(t.name));
  if (otherSemantic.length > 0) {
    semanticGroups.push({ label: "Other", prefix: "color-", tokens: otherSemantic });
  }
  const fontSizes = tokens.filter((t) => t.name.startsWith("--ui-font-size-"));
  const fontWeights = tokens.filter((t) => t.name.startsWith("--ui-font-weight-"));
  const fonts = tokens.filter(
    (t) =>
      t.name.startsWith("--ui-font-") &&
      !t.name.startsWith("--ui-font-size-") &&
      !t.name.startsWith("--ui-font-weight-"),
  );
  const leadings = tokens.filter((t) => t.name.startsWith("--ui-leading-"));
  const trackings = tokens.filter((t) => t.name.startsWith("--ui-tracking-"));
  const spaces = tokens.filter((t) => t.name.startsWith("--ui-space-"));
  const radii = tokens.filter((t) => t.name.startsWith("--ui-border-radius-"));
  const borderWidths = tokens.filter((t) =>
    t.name.startsWith("--ui-border-width"),
  );
  const shadows = tokens.filter((t) => t.name.startsWith("--ui-shadow-"));
  const durations = tokens.filter((t) => t.name.startsWith("--ui-duration-"));
  const eases = tokens.filter((t) => t.name.startsWith("--ui-ease-"));
  const focusRing = tokens.find((t) => t.name === "--ui-focus-ring");

  // Everything we didn't render in a dedicated block.
  const shownColorNames = new Set(colors.map((c) => c.name));
  const categorized = new Set(
    [
      ...fontSizes,
      ...fontWeights,
      ...fonts,
      ...leadings,
      ...trackings,
      ...spaces,
      ...radii,
      ...borderWidths,
      ...shadows,
      ...durations,
      ...eases,
      ...(focusRing ? [focusRing] : []),
    ].map((t) => t.name),
  );
  const rest = tokens.filter(
    (t) => !shownColorNames.has(t.name) && !categorized.has(t.name),
  );

  return (
    <div className="flex flex-col gap-ui-xl">
      <Section title="Color scales">
        <div className="flex flex-col gap-ui-m">
          {scaleGroups.map((g) => (
            <div key={g.scale} className="flex flex-col gap-ui-xs">
              <code className="text-ui-s text-ui-secondary">{g.scale}</code>
              <div className="flex flex-wrap gap-ui-xs">
                {g.tokens.map((t) => (
                  <div key={t.name} className="flex w-16 flex-col gap-ui-xs">
                    <div
                      className="h-10 rounded-ui-n border border-ui-border"
                      style={{ background: `var(${t.name})` }}
                    />
                    <code className="text-center text-ui-s text-ui-secondary">
                      {t.name.match(/\d+/)?.[0]}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Semantic colors">
        <div className="flex flex-col gap-ui-m">
          {semanticGroups.map((g) => (
            <div key={g.label} className="flex flex-col gap-ui-xs">
              <code
                className="text-ui-s"
                style={{ color: "var(--ui-color-text-secondary)" }}
              >
                {g.label}
              </code>
              <div className="flex flex-wrap gap-ui-s">
                {g.tokens.map((t) => (
                  <ColorSwatch key={t.name} token={t} prefix={g.prefix} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Status in context">
        <div className="flex flex-col gap-ui-s">
          {STATUSES.filter((s) =>
            tokens.some((t) => t.name === `--ui-color-${s}`),
          ).map((s) => (
            <div key={s} className="flex flex-wrap items-center gap-ui-m">
              <code
                className="w-20 shrink-0 text-ui-s"
                style={{ color: "var(--ui-color-text-secondary)" }}
              >
                {s}
              </code>

              {/* Soft callout: bg + border + base text */}
              <div
                className="rounded-ui-n px-ui-m py-ui-s text-ui-s"
                style={{
                  background: `var(--ui-color-${s}-bg)`,
                  border: `1px solid var(--ui-color-${s}-border)`,
                  color: `var(--ui-color-${s})`,
                }}
              >
                Soft callout — bg · border · text
              </div>

              {/* Solid badge: solid fill + on text */}
              <span
                className="rounded-ui-s px-ui-s py-ui-xs text-ui-s font-ui-semibold"
                style={{
                  background: `var(--ui-color-${s}-solid)`,
                  color: `var(--ui-color-${s}-on)`,
                }}
              >
                Solid
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Font sizes">
        <div className="flex flex-col gap-ui-s">
          {fontSizes.map((t) => (
            <div key={t.name} className="flex items-baseline gap-ui-m">
              <code className="w-28 shrink-0 text-ui-s text-ui-secondary">
                {shortName(t.name, "font-size-")} · {t.value}
              </code>
              <span className="text-ui-primary" style={{ fontSize: `var(${t.name})` }}>
                The quick brown fox
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Font families">
        <div className="flex flex-col gap-ui-s">
          {fonts.map((t) => (
            <div key={t.name} className="flex items-baseline gap-ui-m">
              <code className="w-28 shrink-0 text-ui-s text-ui-secondary">
                {shortName(t.name, "font-")}
              </code>
              <span
                className="text-ui-l text-ui-primary"
                style={{ fontFamily: `var(${t.name})` }}
              >
                The quick brown fox 1234
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Font weights">
        <div className="flex flex-col gap-ui-s">
          {fontWeights.map((t) => (
            <div key={t.name} className="flex items-baseline gap-ui-m">
              <code className="w-28 shrink-0 text-ui-s text-ui-secondary">
                {shortName(t.name, "font-weight-")} · {t.value}
              </code>
              <span
                className="text-ui-l text-ui-primary"
                style={{ fontWeight: `var(${t.name})` }}
              >
                The quick brown fox
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Line heights">
        <div className="flex flex-wrap gap-ui-l">
          {leadings.map((t) => (
            <div key={t.name} className="flex flex-col gap-ui-xs">
              <p
                className="w-40 text-ui-s text-ui-primary"
                style={{ lineHeight: `var(${t.name})` }}
              >
                The quick brown fox jumps over the lazy dog near the riverbank.
              </p>
              <code className="text-ui-s text-ui-secondary">
                {shortName(t.name, "leading-")} · {t.value}
              </code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Letter spacing">
        <div className="flex flex-col gap-ui-s">
          {trackings.map((t) => (
            <div key={t.name} className="flex items-baseline gap-ui-m">
              <code className="w-28 shrink-0 text-ui-s text-ui-secondary">
                {shortName(t.name, "tracking-")} · {t.value}
              </code>
              <span
                className="text-ui-l text-ui-primary"
                style={{ letterSpacing: `var(${t.name})` }}
              >
                The quick brown fox
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Spacing">
        <div className="flex flex-wrap items-end gap-ui-l">
          {spaces.map((t) => (
            <div key={t.name} className="flex flex-col items-center gap-ui-xs">
              <div
                className="bg-ui-accent"
                style={{ width: `var(${t.name})`, height: `var(${t.name})` }}
              />
              <code className="text-ui-s text-ui-secondary">
                {shortName(t.name, "space-")}
              </code>
              <code className="text-ui-s text-ui-secondary">{t.value}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radius">
        <div className="flex flex-wrap gap-ui-l">
          {radii.map((t) => (
            <div key={t.name} className="flex flex-col gap-ui-xs">
              <div
                className="h-16 w-24 border border-ui-border bg-ui-surface-sunken"
                style={{ borderRadius: `var(${t.name})` }}
              />
              <code className="text-ui-s text-ui-secondary">
                {shortName(t.name, "border-radius-")} · {t.value}
              </code>
            </div>
          ))}
        </div>
      </Section>

      {borderWidths.length > 0 && (
        <Section title="Border width">
          <div className="flex flex-wrap gap-ui-l">
            {borderWidths.map((t) => (
              <div key={t.name} className="flex flex-col gap-ui-xs">
                <div
                  className="h-16 w-24 bg-ui-surface-sunken"
                  style={{
                    borderStyle: "solid",
                    borderColor: "var(--ui-color-border-strong)",
                    borderWidth: `var(${t.name})`,
                  }}
                />
                <code className="text-ui-s text-ui-secondary">
                  {shortName(t.name, "border-width-") || "base"} · {t.value}
                </code>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title="Shadow">
        <div className="flex flex-wrap gap-ui-l py-ui-s">
          {shadows.map((t) => (
            <div key={t.name} className="flex flex-col gap-ui-xs">
              <div
                className="h-16 w-28 rounded-ui-n bg-ui-surface-raised"
                style={{ boxShadow: `var(${t.name})` }}
              />
              <code className="text-ui-s text-ui-secondary">
                {shortName(t.name, "shadow-")}
              </code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Motion">
        <div className="flex flex-wrap gap-ui-l">
          {/* Durations: bar slides over each duration on hover. */}
          {durations.map((t) => (
            <div key={t.name} className="flex flex-col gap-ui-xs">
              <div
                className="group h-8 w-40 overflow-hidden rounded-ui-s"
                style={{ background: "var(--ui-surface-sunken)" }}
              >
                <div
                  className="h-full w-1/4 transition-transform group-hover:translate-x-[300%]"
                  style={{
                    background: "var(--ui-color-accent)",
                    transitionDuration: `var(${t.name})`,
                    transitionTimingFunction: "var(--ui-ease-ui-out)",
                  }}
                />
              </div>
              <code
                className="text-ui-s"
                style={{ color: "var(--ui-color-text-secondary)" }}
              >
                {shortName(t.name, "duration-")} · {t.value} (hover)
              </code>
            </div>
          ))}
          {/* Easings: bar slides with each curve (fixed slow duration). */}
          {eases.map((t) => (
            <div key={t.name} className="flex flex-col gap-ui-xs">
              <div
                className="group h-8 w-40 overflow-hidden rounded-ui-s"
                style={{ background: "var(--ui-surface-sunken)" }}
              >
                <div
                  className="h-full w-1/4 transition-transform duration-700 group-hover:translate-x-[300%]"
                  style={{
                    background: "var(--ui-color-accent)",
                    transitionTimingFunction: `var(${t.name})`,
                  }}
                />
              </div>
              <code
                className="text-ui-s"
                style={{ color: "var(--ui-color-text-secondary)" }}
              >
                {shortName(t.name, "ease-")} (hover)
              </code>
            </div>
          ))}
        </div>
      </Section>

      {focusRing && (
        <Section title="Focus ring">
          <div className="flex flex-wrap items-center gap-ui-l py-ui-s">
            <div
              className="rounded-ui-n px-ui-m py-ui-s text-ui-s"
              style={{
                background: "var(--ui-surface-raised)",
                border: "1px solid var(--ui-color-border)",
                boxShadow: "var(--ui-focus-ring)",
                color: "var(--ui-color-text-primary)",
              }}
            >
              :focus-visible
            </div>
            <code
              className="text-ui-s"
              style={{ color: "var(--ui-color-text-secondary)" }}
            >
              focus-ring · {focusRing.value}
            </code>
          </div>
        </Section>
      )}

      {rest.length > 0 && (
        <Section title="Other">
          <div className="flex flex-col gap-ui-xs">
            {rest.map((t) => (
              <div key={t.name} className="flex items-baseline gap-ui-m">
                <code className="w-48 shrink-0 text-ui-s text-ui-primary">
                  {shortName(t.name)}
                </code>
                <code className="truncate text-ui-s text-ui-secondary">{t.value}</code>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
